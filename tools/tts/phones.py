"""第三道检查（README §5）：逐个音素核对。用只听音素、不认识单词的模型（wav2vec2），它不会像 Whisper 那样把读错的词“自动听对”。
Usage: phones.py <id> [--audio-root DIR] [--records-dir DIR] [--out DIR]
  读 <records-dir>/<id>.items.json 里每段应有的音标，和音频强制对齐，给每个音素打分。
  -> <out>/<id>.ph.json：{"clips":[[kind,key,帧数,模型听到的音素,[不太像的音素...],[多出来的音素...]]]}
     不太像的音素 = [第几个词,词里第几个音素,应有的音,得分(ln),[模型更偏向的音,得分]...]；得分 -0.7 以上的不记录（=没问题）。
     多出来的音素 = [在第几个词的第几个音素之后,多出的音,得分]。"""
import glob, json, os, re, subprocess, sys
os.environ.setdefault("HF_HUB_OFFLINE", "1")
import numpy as np, torch
HERE = os.path.dirname(os.path.abspath(__file__))
MODEL = ("facebook/wav2vec2-lv-60-espeak-cv-ft", "ae45363bf3413b374fecd9dc8bc1df0e24c3b7f4")
# 应有的音（Kokoro 的写法）-> 模型的写法里算同一个音的
SAME = {"A": ["eɪ"], "I": ["aɪ", "aɪɚ", "aɪə"], "O": ["oʊ"], "W": ["aʊ"], "Y": ["ɔɪ"], "ʤ": ["dʒ"], "ʧ": ["tʃ"], "T": ["ɾ", "t", "d"], "t": ["t", "ɾ", "ʔ"], "d": ["d", "ɾ"], "ɡ": ["ɡ"],
        "i": ["i", "iː", "ɪ"], "u": ["uː", "u", "ʊ"], "ɑ": ["ɑː", "ɔː", "ɔ"], "ɔ": ["ɔː", "ɔ", "ɑː", "oː"], "ə": ["ə", "ʌ", "ᵻ", "ɐ", "ɪ", "ɚ"], "ɐ": ["ɐ", "ə", "ʌ"], "ʌ": ["ʌ", "ə", "ɐ"],
        "ᵊ": ["ə", "ᵻ", "ɪ", "ʌ"], "ᵻ": ["ᵻ", "ɪ", "ə"], "ɜ": ["ɜː", "ɚ"], "ɪ": ["ɪ", "ᵻ", "i"], "ʊ": ["ʊ", "uː"], "l": ["l", "əl"], "ɹ": ["ɹ", "ɚ"],
        "ɑɹ": ["ɑːɹ"], "ɔɹ": ["ɔːɹ", "oːɹ", "ɚ"], "ʊɹ": ["ʊɹ", "ɔːɹ", "oːɹ", "ɚ"], "ɛɹ": ["ɛɹ"], "ɪɹ": ["ɪɹ"], "əɹ": ["ɚ"], "ɜɹ": ["ɜː", "ɚ"], "ᵊl": ["əl", "l"]}
VOWEL = set("AIOWYiuɑɔəɐʌᵊᵻɜɪʊæɛ")
_m = {}
def model():
    if not _m:
        from huggingface_hub import snapshot_download
        from transformers import Wav2Vec2ForCTC
        torch.set_num_threads(int(os.environ.get("PH_THREADS", "2")))
        p = snapshot_download(MODEL[0], revision=MODEL[1], allow_patterns=["config.json", "vocab.json", "pytorch_model.bin"])
        _m["v"] = json.load(open(os.path.join(p, "vocab.json"))); _m["i"] = {k: s for s, k in _m["v"].items()}; _m["m"] = Wav2Vec2ForCTC.from_pretrained(p).eval()
    return _m
def expected(ps):
    """[(word index, index in the word, symbol, [token ids])]"""
    v = model()["v"]; o = []; words = ps.split()
    for wi, w in enumerate(words):
        s = re.sub(r"[^A-Za-zæɑɔəɐʌᵊᵻɜɪʊɛɡʤʧŋɹɾʃʒθðʔ]", "", w); i = k = 0
        while i < len(s):
            t = s[i:i + 2]; nxt = s[i + 2:i + 3]
            if not (t in SAME and len(t) == 2 and not (t[1] == "ɹ" and nxt in VOWEL and nxt and t != "ɜɹ" and t != "əɹ")): t = s[i]
            ids = [v[x] for x in SAME.get(t, [t]) if x in v]
            if ids: o.append((wi, k, t, ids))
            k += 1; i += len(t)
    return o
@torch.inference_mode()
def logp(path):
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "quiet", "-i", path, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout, np.float32)
    x = np.concatenate([np.zeros(1600, np.float32), x, np.zeros(1600, np.float32)]); x = (x - x.mean()) / np.sqrt(x.var() + 1e-7)
    return torch.log_softmax(model()["m"](torch.from_numpy(x)[None]).logits[0], -1).numpy()
def compare(path, ps):
    l = logp(path); m = model(); inv = m["i"]; bl = m["v"]["<pad>"]; t = expected(ps); n = len(t); T = len(l); a = l.argmax(1); heard = []; q = -1
    for k in a:
        if k != q and k != bl: heard.append(inv[k])
        q = k
    if not n or T < 2 * n: return T, " ".join(heard), [["short"]], []
    S = 2 * n + 1; em = np.empty((T, S), np.float32); em[:, 0::2] = l[:, [bl]]
    for i, x in enumerate(t): em[:, 2 * i + 1] = l[:, x[3]].max(1)
    block = np.zeros(S, bool); block[0::2] = True; block[1] = True
    for i in range(1, n): block[2 * i + 1] = bool(set(t[i][3]) & set(t[i - 1][3]))
    d = np.full(S, -1e9); d[0], d[1] = em[0, 0], em[0, 1]; B = np.zeros((T, S), np.int8); ar = np.arange(S)
    for f in range(1, T):
        b = np.concatenate([[-1e9], d[:-1]]); c = np.concatenate([[-1e9, -1e9], d[:-2]]); c[block] = -1e9; c[1] = -1e9
        z = np.stack([d, b, c]); k = z.argmax(0); B[f] = k; d = z[k, ar] + em[f]
    s = S - 1 if d[-1] >= d[-2] else S - 2; path_ = [s]
    for f in range(T - 1, 0, -1): s = s - B[f, s]; path_.append(s)
    path_ = np.array(path_[::-1]); weak = []; peaks = np.zeros(n, int)
    for i, (wi, k, sym, ids) in enumerate(t):
        fr = np.flatnonzero(path_ == 2 * i + 1); j = fr[em[fr, 2 * i + 1].argmax()]; peaks[i] = j
        if em[j, 2 * i + 1] < -0.7:
            w = l[max(0, j - 1):j + 2].max(0).copy(); w[bl] = -99; w[ids] = -99; top = np.argsort(-w)[:3]
            weak.append([wi, k, sym, round(float(em[j, 2 * i + 1]), 1), *[[inv[int(x)], round(float(w[x]), 1)] for x in top if w[x] > -4]])
    extra = []; q = -1
    for f in range(T):
        if a[f] != bl and a[f] != q and l[f, a[f]] > -1.0:
            i = int(np.searchsorted(peaks, f, side="right")) - 1; near = [x for x in (i - 1, i, i + 1, i + 2) if 0 <= x < n]
            if not any(a[f] in t[x][3] and abs(int(peaks[x]) - f) <= 3 for x in near) and abs(int(peaks[max(i, 0)]) - f) > 1 and (i + 1 >= n or abs(int(peaks[i + 1]) - f) > 1):
                extra.append([t[i][0] if i >= 0 else -1, t[i][1] if i >= 0 else -1, inv[int(a[f])], round(float(l[f, a[f]]), 1)])
        q = a[f]
    return T, " ".join(heard), weak, extra
if __name__ == "__main__":
    arg = lambda k, d: os.path.abspath(sys.argv[sys.argv.index(k) + 1]) if k in sys.argv else d
    AUD = arg("--audio-root", os.path.abspath(os.path.join(HERE, "..", "..", "audio"))); REC = arg("--records-dir", os.path.join(HERE, "records")); OUT = arg("--out", REC); pid = sys.argv[1]; o = []; seen = set()
    for i in json.load(open(os.path.join(REC, pid + ".items.json"), encoding="utf-8"))["items"]:
        p = os.path.join(os.path.dirname(AUD), i["file"])
        if i["file"] in seen or not os.path.exists(p): continue
        seen.add(i["file"]); o.append([i["kind"], i["key"], *compare(p, i["ps"])])
    os.makedirs(OUT, exist_ok=True); json.dump({"id": pid, "clips": o}, open(os.path.join(OUT, pid + ".ph.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("PHONES", pid, len(o), "clips,", sum(bool(c[4] or c[5]) for c in o), "with something to look at")
