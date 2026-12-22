"""第三道检查（README §5）：逐个音素核对。用只听音素、不认识单词的模型（wav2vec2），它不会像 Whisper 那样把读错的词“自动听对”。
Usage: phones.py <id> [--audio-root DIR] [--records-dir DIR] [--out DIR]
  读 <records-dir>/<id>.items.json 里每段应有的音标，和音频强制对齐，给每个音素打分。
  -> <out>/<id>.ph.json：{"clips":[[kind,key,帧数,模型听到的音素,[不太像的音素...],[多出来的音素...],[停顿前的小杂音...]]]}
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
# 下面的表：哪些差别是正常的（弱读、连读、同一个音的不同写法），不算读错
DIPH = {'aɪ','eɪ','oʊ','aʊ','ɔɪ','aɪɚ','ɔː','ɑː','oːɹ','ɑːɹ'}
SCH = {'ə','ɪ','ᵻ','ɐ','ʌ','ɚ','ʊ','ɨ','ɛ','i','iː','əl','n̩','uː','ɜː'}
NEARV = {'ə':{'ɛ','ʌ','a','ɐ','æ'},'æ':{'ɛ','a','eə','æː','ɛː','ɐ'},'ɑ':{'ʌ','ɔ','a','ɑ','ɒ','ɐ','aː','ɑːɹ','aʊ','oʊ'},'ɔ':{'ɑ','ʌ','a','oʊ','ɒ','ɑːɹ','ɔːɹ','oː','o','aʊ','ɐ'},'ʌ':{'ɑː','a','ɑ','ɔ','ʊ','ɔː','ɜː','ɛ','æ'},'ɪ':{'iː','ə','ɛ','ʏ','ɨ','e','y'},'ɛ':{'æ','ɪ','eɪ','e','ɛɹ','ʌ','ə','eə'},'i':{'ɪ','ɨ','iə','iːː','e','eɪ','ᵻ'},'u':{'ʉ','ʊ','y','o','oʊ','uːɜ','ɯ','ə','yː'},'ʊ':{'ə','u','ʌ','ɔ','o','ɔː','oʊ','uː','ɜː','ɯ'},
 'A':{'ɛ','e','eː','ei','ɛɪ','iː','eɪɪ','ɪ','ej','æ','ei5'},'O':{'ɔː','o','oː','ou','əʊ','ʊ','aʊ','ɔ','ɑu5','ou5','uː','ɔːɹ','oːɹ','əl'},'I':{'a','ɑ','ai','ɑː','ai5','aː','æ','aɪɪ'},'W':{'æ','ɑː','a','au','ɑu5','aː','ɑːɹ','æʊ','ʌ','oʊ','au5','ɔː','aʊɚ'},'Y':{'oːɹ','oɪ','ɔːɹ','oi','ɔ','ɔː','oʊ','ʊɹ'},
 'ɜɹ':{'ɹ','ɔːɹ','ɛɹ','ʊɹ','ɜ','ʌ','ɑːɹ','ɚ','ə'},'ɜ':{'ɹ','ə','ʌ','ɚ','ɛ'},'əɹ':{'ɹ','ɜː'},'ɑɹ':{'ɑː','ɔːɹ','aː','aʊɚ','ɑ','ʌ','ɹ','a','oːɹ'},'ɔɹ':{'ɔː','oʊ','ɔ','o','oː','ɹ','ɑːɹ','ʊɹ'},'ɛɹ':{'ɛ','ɹ','æ','eə','eɪ','ɪɹ','ɛː','ɜː'},'ɪɹ':{'iː','ɪ','iə','ɹ','ɚ','ʊɹ','ɜː','ɛɹ','i'},'ʊɹ':{'ʊ','uː','ɹ','ɜː','oː'}}
NEARC = {'t':{'d','ɾ','ʔ','r','th','t.','ɖ','t̪','ʈ'},'T':{'d','ɾ','ʔ','r','t','th'},'d':{'t','ɾ','ð','ɖ','r','d̪','tʰ','d.'},'ð':{'d','θ','ɾ','l','n','z','v','d̪','s'},'θ':{'ð','f','s','t','t̪'},'z':{'s','ʒ','z.','s.','ʃ'},'s':{'z','ʃ','s.','ts','θ','sː','ɕ'},'v':{'f','β','ʋ','b','w','ð'},'f':{'v','θ','p'},'ŋ':{'n','ɲ','m'},'n':{'ŋ','m','ɲ','n.','ɾ','ɳ'},'ɡ':{'k','ɣ','g'},'k':{'ɡ','kh','x','q','k.'},'b':{'p','β','v'},'p':{'b','ph','f'},
 'ʤ':{'tʃ','d','ʒ','dʑ','ts.','tɕ','dʒː','dz'},'ʧ':{'ʃ','dʒ','tɕ','ts.h','t','ts.','tɕh','tʃh','tʃː'},'ʃ':{'s','ʒ','tʃ','s.','ɕ','ʂ'},'ʒ':{'dʒ','ʃ','z','z.'},'w':{'ʊ','uː','v','l','u','ʍ','hw'},'j':{'i','iː','ɪ','dʒ','ʝ','ʲ'},'l':{'əl','ɫ','w','oʊ','ʊ','ɹ','lː','ʎ','ɔː'},'ɹ':{'ɚ','r','w','ɾ','ɐ','ɻ','ə','ɜː'},'h':{'x','ç','ɦ',''},'m':{'n','ŋ','mː'}}
FUNC = set('tə ɐ ɐn ænd æz æt ʌv ɔɹ fɔɹ hi hɜɹ ju jʊɹ ðæt ðə ði ðɛɹ wɪð kæn hæv hæd hæz wʌz wɜɹ ɪz ɪt ɪn ɪf bi bɪn ɑɹ tʊ tu mi mI wi ðA ðəm ɛm fɹʌm ʌs kʊd wʊd'.split())
USUAL = {("ˈæskt", "k"), ("dˈu", "u"), ("ˌWəɹ", "əɹ"), ("ˌIl", "I"), ("ənvˈIɹənmᵊnt", "n"), ("ənvˈIɹənmᵊnts", "n")}      # everyday speech: "ast", d'you, our = are
PAIRS2 = {"ɑɹ", "ɔɹ", "ʊɹ", "ɛɹ", "ɪɹ", "əɹ", "ɜɹ", "ᵊl"}
def symbols(w):
    """[(symbol, stress mark in front of it)] in the same order as expected()"""
    s = re.sub(r"[^A-Za-zæɑɔəɐʌᵊᵻɜɪʊɛɡʤʧŋɹɾʃʒθðʔˈˌ]", "", w).replace("tt", "t"); c = re.sub("[ˈˌ]", "", s); marks = {}; n = i = 0; o = []
    for ch in s:
        if ch in "ˈˌ": marks[n] = ch
        else: n += 1
    while i < len(c):
        t = c[i:i + 2]; nx = c[i + 2:i + 3]
        if not (t in PAIRS2 and not (t[1] == "ɹ" and nx in VOWEL and nx and t not in ("ɜɹ", "əɹ"))): t = c[i]
        o.append((t, marks.get(i, ""))); i += len(t)
    return o
def matched(ps, said):
    """which phonemes are in the string the model wrote down by itself (best alignment of the two): {(word, index)}. "want to" has one t for two, which can push the forced alignment off by one sound."""
    e = [(wi, k, set(SAME.get(x, [x])), x) for wi, w in enumerate(ps.split()) for k, (x, _) in enumerate(symbols(w))]; h = said.split(); n, m = len(e), len(h)
    D = np.zeros((n + 1, m + 1)); D[:, 0] = np.arange(n + 1); D[0] = np.arange(m + 1)
    cost = lambda x, y: 0 if y in x[2] else 0.4 if y in NEARV.get(x[3], ()) or y in NEARC.get(x[3], ()) else 1.2 if (x[3][0] in VOWEL) == (y[0] in "aeiouyæɑɔəɐʌᵻɜɪʊɛɚø") else 2.5
    for i in range(1, n + 1):
        for j in range(1, m + 1): D[i, j] = min(D[i - 1, j] + 1, D[i, j - 1] + 1, D[i - 1, j - 1] + cost(e[i - 1], h[j - 1]))
    i, j, o = n, m, set()
    while i and j:
        c = cost(e[i - 1], h[j - 1])
        if abs(D[i, j] - D[i - 1, j - 1] - c) < 1e-6:
            if c == 0: o.add(e[i - 1][:2])
            i -= 1; j -= 1
        elif abs(D[i, j] - D[i - 1, j] - 1) < 1e-6: i -= 1
        else: j -= 1
    return o
def differences(ps, weak, extra, thr=-4.0, said=None):
    """真正的差别：该有的辅音或重读元音没听到，或者多出一个音。[(词的音标, 第几个音素, 应有的音, 听到的音, 得分)]"""
    ws = ps.split(); o = []; V = VOWEL; good = matched(ps, said) if said and any(x[0] != "short" and x[3] < thr for x in weak) else ()
    if weak and weak[0] == ["short"]: return [("short", 0, "", "", -99)]
    sy = [symbols(w) for w in ws]
    after = lambda wi, ki: sy[wi][ki + 1][0] if ki + 1 < len(sy[wi]) else next((x[0][0] for x in sy[wi + 1:] if x), None)
    before = lambda wi, ki: sy[wi][ki - 1][0] if ki else next((x[-1][0] for x in reversed(sy[:wi]) if x), None)
    for wi, ki, sym, p, *alt in weak:
        if p >= thr or (wi, ki) in good: continue
        w = ws[wi]; a = alt[0][0] if alt and alt[0][1] > -2.5 else "-"; al = [x[0] for x in alt if x[1] > -2.0]; nxt, prv = after(wi, ki), before(wi, ki); st = sy[wi][ki][1]
        if re.sub("[ˈˌ]", "", w) in FUNC and "ˈ" not in w: continue                           # to, of, and ...: weak forms
        if sym == "h" and nxt == "w" or (w, sym) in USUAL: continue                            # wh- as w; asked without its k
        if sym[0] in V:
            if st != "ˈ":
                if not any(x in DIPH and x[0] != (nxt or " ")[0] for x in al[:1]) or a in NEARV.get(sym, ()): continue
            elif any(x in NEARV.get(sym, ()) for x in al): continue
        else:
            if any(x in NEARC.get(sym, ()) for x in al): continue
            if sym in "tdT" and ((nxt and nxt[0] not in V) or (prv and prv[0] not in V)): continue   # last test, want to, twenty
            if sym == "h" and st == "" and p > -6: continue
            if sym in ("l", "j", "w", "ɹ") and (a in SCH or a in ("-", "ɔː")): continue
        o.append((w, ki, sym, a, p))
    for wi, ki, e, p in extra:
        if wi < 0: o.append(("^", 0, "+", e, p)); continue
        s, nx = sy[wi][ki][0], after(wi, ki); end = ki == len(sy[wi]) - 1; near = s + (nx or "")
        if e in ("ɹ", "ɚ", "ɜː") and ("ɹ" in near or "ɜ" in near) or e in ("w", "uː", "ʊ", "oʊ", "l", "əl") and re.search("[uOWʊwl]", near) or e in ("j", "i", "iː", "ɪ") and re.search("[iIAYjɪ]", near): continue
        if e in SCH and not (end and s[0] not in V and (nx is None or nx[0] not in V)): continue      # tips -> "tipsa" is wrong, a schwa between two consonants is not
        if e in ("p", "b", "k", "ɡ", "h") and not end or e in ("t", "d", "ɾ", "ʔ"): continue
        if any(e in T.get(x, ()) for T in (NEARC, NEARV) for x in (s, nx or "")): continue
        o.append((ws[wi], ki, "+", e, p))
    return o
_m = {}; ALIGN = [None]                         # ALIGN: the last alignment, [(word, index, symbol)], seconds in the clip
def hiss(path, ps, floor=-38, step=4):
    """小杂音：停顿或句尾前面的音是元音、n、m、ŋ、l、r 时，声音停下来以后不应该再有“嘶”的一声（"everyone(z)."、"Mike(s), look"）。
    用刚刚 compare() 的对齐结果，返回 [(词的音标, 秒, 嘶声比最响处低多少 dB, 平时的嘶声)]。"""
    x = np.frombuffer(subprocess.run(["ffmpeg", "-nostdin", "-v", "quiet", "-i", path, "-f", "f32le", "-ac", "1", "-ar", "24000", "-"], capture_output=True).stdout, np.float32); n = (len(x) - 480) // 120; o = []
    if n < 20 or not ALIGN[0]: return o
    P = np.abs(np.fft.rfft(np.lib.stride_tricks.sliding_window_view(x, 480)[::120][:n] * np.hanning(480))) ** 2                                  # 20 ms windows, every 5 ms, 50 Hz bins
    lo = 10 * np.log10(P[:, 2:60].sum(1) + 1e-9); hi = 10 * np.log10(P[:, 80:220].sum(1) + 1e-9); top = lo.max(); lo -= top; hi -= top; ws = ps.split(); al = ALIGN[0]
    for i, (wi, _, sym, sec) in enumerate(al):
        nxt = al[i + 1] if i + 1 < len(al) else None
        if nxt and (nxt[0] == wi or not re.search(r"[.,!?;:…—]", "".join(ws[wi + 1:nxt[0]]))) or not (sym[0] in VOWEL or sym[-1] in "nmŋlɹ"): continue
        a = min(max(0, int((sec - 0.01) * 200)), n - 1); b = min(n, int(nxt[3] * 200)) if nxt else n; q = np.flatnonzero(np.maximum(lo, hi)[a:b] < -45)
        if not len(q): continue                                          # read on without a pause
        v = np.flatnonzero(lo[a:a + q[0]] > -22); e = a + (v[-1] if len(v) else 0); after = hi[e + 3:a + q[0] + 1]
        if not len(after): continue
        r = float(after.max()); ref = float(np.median(hi[max(0, e - 60):max(1, e - 10)]))
        if r > floor and r - ref > step: o.append((ws[wi], round((e + 3 + int(after.argmax())) / 200, 2), round(r, 1), round(ref, 1)))
    return o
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
        s = re.sub(r"[^A-Za-zæɑɔəɐʌᵊᵻɜɪʊɛɡʤʧŋɹɾʃʒθðʔ]", "", w).replace("tt", "t"); i = k = 0
        while i < len(s):
            t = s[i:i + 2]; nxt = s[i + 2:i + 3]
            if not (t in SAME and len(t) == 2 and not (t[1] == "ɹ" and nxt in VOWEL and nxt and t != "ɜɹ" and t != "əɹ")): t = s[i]
            ids = [v[x] for x in SAME.get(t, [t]) if x in v]
            if ids: o.append((wi, k, t, ids))
            k += 1; i += len(t)
    return o
CARRIER = os.path.join(HERE, "carrier_next_word.f32"); LEAD_PS = "nˈɛkst wˈɜɹd "
@torch.inference_mode()
def logp(path, lead=False):
    x = np.frombuffer(subprocess.run(["ffmpeg", "-nostdin", "-v", "quiet", "-i", path, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout, np.float32)
    if lead: x = np.concatenate([np.fromfile(CARRIER, np.float32), np.zeros(3200, np.float32), x])
    x = np.concatenate([np.zeros(1600, np.float32), x, np.zeros(1600, np.float32)]); x = (x - x.mean()) / np.sqrt(x.var() + 1e-7)
    return torch.log_softmax(model()["m"](torch.from_numpy(x)[None]).logits[0], -1).numpy()
def compare(path, ps, lead=False):
    """lead=True, for a word on its own: the model hesitates about the vowel of a single word ("shell" as "shall"), so "Next word" is put in front of it and then left out of the result."""
    l = logp(path, lead); m = model(); inv = m["i"]; bl = m["v"]["<pad>"]; t = expected(LEAD_PS + ps if lead else ps); n = len(t); T = len(l); a = l.argmax(1); heard = []; q = -1
    for f, k in enumerate(a):
        if k != q and k != bl: heard.append((f, inv[k]))
        q = k
    ALIGN[0] = None
    if not n or T < 2 * n: return T, " ".join(x for _, x in heard), [["short"]], []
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
    t0 = 0.0875 + (0.2 + os.path.getsize(CARRIER) / 64000 if lead else 0); ALIGN[0] = [(x[0] - 2 * lead, x[1], x[2], float(p) * 0.02 - t0) for x, p in zip(t, peaks) if x[0] >= 2 * lead]
    if lead:
        c = len(expected(LEAD_PS)) - 1; heard = [x for x in heard if x[0] > peaks[c] + 1]; weak = [[x[0] - 2, *x[1:]] for x in weak if x[0] > 1]
        extra = [[x[0] - 2, *x[1:]] if x[0] > 1 else [-1, -1, *x[2:]] for x in extra if x[0] > 1 or x[:2] == [t[c][0], t[c][1]]]
    return T, " ".join(x for _, x in heard), weak, extra
if __name__ == "__main__":
    arg = lambda k, d: os.path.abspath(sys.argv[sys.argv.index(k) + 1]) if k in sys.argv else d
    AUD = arg("--audio-root", os.path.abspath(os.path.join(HERE, "..", "..", "audio"))); REC = arg("--records-dir", os.path.join(HERE, "records")); OUT = arg("--out", REC); pid = sys.argv[1]; o = []; seen = set()
    for i in json.load(open(os.path.join(REC, pid + ".items.json"), encoding="utf-8"))["items"]:
        one = i["kind"] == "w" or len(i["text"].split()) == 1
        p = os.path.join(os.path.dirname(AUD), i["file"])
        if i["file"] in seen or not os.path.exists(p): continue
        seen.add(i["file"]); o.append([i["kind"], i["key"], *compare(p, i["ps"], one), hiss(p, i["ps"])])
    os.makedirs(OUT, exist_ok=True); json.dump({"id": pid, "clips": o}, open(os.path.join(OUT, pid + ".ph.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("PHONES", pid, len(o), "clips,", sum(bool(c[4] or c[5] or c[6]) for c in o), "with something to look at")
