"""过关检查（README §5）：每一段都要“听得对、听着干净”，不过关的自动换种子重录。
Usage: listen.py <id> [--paper-file F] [--audio-root DIR] [--records-dir DIR] [--sentences-only|--words-only] [--seeds N] [--leads N]
  gen_audio.py 生成之后运行。单词由 small.en 和 medium.en 两个模型各听一遍，两个都要对；句子先用 small.en，对不上的再用 medium.en。
  “对”= 文字相同、只差空格或缩写（wild flowers / wildflowers，you are / you're），或者音标完全相同（son / sun）。
  再逐个音素核对（phones.py，不认识单词，不会把读错的词“自动听对”）：该有的音一个不能少、不能多。
  声音：开头结尾要安静，没有爆音、长停顿，停顿前面没有“嘶”的小杂音，长度正常。不过关的换 1～N 号种子（默认 3）重录，再不行就用另一句引子录（L0～L3，--leads N 可以多试），第一个过关的采用，记在 alt_seeds。
  识别模型没听对、但逐个音素全部正确的（riding / writing，人名地名），by = "phones"：各个种子里没有更好的就算过关。
  -> <records-dir>/<id>.listen.json：{"clips":[{kind,key,text,ok,by,asr,near,...声音数据}], "alt":{"w:key":n}}；没过关的 ok=false，要人工看。"""
import json, os, re, shutil, subprocess, sys, tempfile, warnings
warnings.filterwarnings("ignore")
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import phones as phon
src = open(os.path.join(HERE, "verify.py")).read(); V = {"re": re, "np": np}
exec(src[src.index("ONES = "):src.index("def load16")], V)                          # n2w(), norm(), wer()
_arg = lambda n, d: os.path.abspath(sys.argv[sys.argv.index(n) + 1]) if n in sys.argv else d
AUD = _arg("--audio-root", os.path.abspath(os.path.join(HERE, "..", "..", "audio"))); ROOT = os.path.dirname(AUD)
REC = _arg("--records-dir", os.path.join(HERE, "records")); PF = _arg("--paper-file", None); pid = sys.argv[1]; _int = lambda n, d: int(sys.argv[sys.argv.index(n) + 1]) if n in sys.argv else d; SEEDS, LEADS = _int("--seeds", 3), _int("--leads", 4)
MODE = [a for a in ("--sentences-only", "--words-only") if a in sys.argv]
SMALL = ("Systran/faster-whisper-small.en", "d1d751a5f8271d482d14ca55d9e2deeebbae577f")
MEDIUM = ("Systran/faster-whisper-medium.en", "a29b04bd15381511a9af671baec01072039215e3")
from faster_whisper import WhisperModel
from faster_whisper.utils import download_model
from misaki import en as misaki_en, espeak
_m = {}
def asr(which, x):
    if which not in _m: _m[which] = WhisperModel(download_model(which[0], revision=which[1]), device="cpu", compute_type="int8", cpu_threads=2)
    segs, _ = _m[which].transcribe(x, beam_size=5, language="en", condition_on_previous_text=False, vad_filter=False)
    return " ".join(s.text.strip() for s in segs)
G2P = misaki_en.G2P(trf=False, british=False, fallback=espeak.EspeakFallback(british=False))
CON = [(r"\bcan't\b", "can not"), (r"\bcannot\b", "can not"), (r"\bwon't\b", "will not"), (r"n't\b", " not"), (r"'re\b", " are"), (r"'ll\b", " will"), (r"'ve\b", " have"), (r"\bi'm\b", "i am"),
       (r"\b(it|he|she|that|there|what|who|where|how|here|when)'s\b", r"\1 is"), (r"\blet's\b", "let us"), (r"\b(i|you|he|she|we|they|it)'d\b", r"\1 would"), (r"\bokay\b", "ok")]
def plain(t):
    t = t.lower().replace("’", "'")
    for a, b in CON: t = re.sub(a, b, t)
    return t
def phones(t):
    p = G2P(re.sub(r"\s+", " ", t))[0] or ""
    p = re.sub(r"[ˈˌː\s.,!?;:—…“”\"'‘’()\-]", "", p)
    for a, b in (("T", "t"), ("ɾ", "t"), ("ᵊ", ""), ("ᵻ", "ɪ"), ("ə", "ʌ"), ("ɜɹ", "ʌɹ"), ("ɚ", "ʌɹ"), ("ɔ", "ɑ")): p = p.replace(a, b)
    return p
def dist(a, b):
    d = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        q = d[0]; d[0] = i
        for j, y in enumerate(b, 1): q, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, q + (x != y))
    return d[-1]
def judge(ref, hyp, word):
    """(ok, near): near = share of phonemes that differ (0 = sounds the same)."""
    if word: hyp = re.sub(r"^\W*next word\b\W*", "", hyp, flags=re.I)
    a, b = V["norm"](ref), V["norm"](hyp)
    if a == b or "".join(a) == "".join(b): return True, 0.0
    if "".join(V["norm"](plain(ref))) == "".join(V["norm"](plain(hyp))): return True, 0.0
    pa, pb = phones(ref), phones(hyp); n = dist(pa, pb) / max(1, len(pa))
    return n == 0, round(n, 3)
def load(path, sr): return np.frombuffer(subprocess.run(["ffmpeg", "-nostdin", "-v", "quiet", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(sr), "-"], capture_output=True).stdout, np.float32)
CAR = np.concatenate([np.fromfile(os.path.join(HERE, "carrier_next_word.f32"), np.float32), np.zeros(6000, np.float32)])
db = lambda v: round(float(20 * np.log10(max(float(v), 1e-7))), 1)
def sound(path, word, text, ps):
    a = load(path, 24000)
    if len(a) < 2400 or not np.isfinite(a).all(): return {"dur": len(a) / 24000}, ["empty"]
    pk = np.abs(a).max(); n = len(a) // 240; r = np.sqrt((a[:n * 240].reshape(n, 240) ** 2).mean(1)) + 1e-9; act = r > r.max() * 0.05
    q = np.flatnonzero(r > r.max() * 10 ** (-45 / 20)); quiet = np.diff(q).max(initial=1) * 0.01
    d2 = np.abs(np.diff(a, 2)); w = np.convolve(d2, np.ones(480) / 480, "same") + 1e-4                # a click = one jump far above its surroundings
    m = {"dur": round(len(a) / 24000, 2), "peak": db(pk), "level": db(np.sqrt((r[act] ** 2).mean())), "head": db(np.abs(a[:960]).max() / pk), "tail": db(np.abs(a[-480:]).max() / pk),
         "floor": db(np.sort(r)[:max(1, n // 20)].mean()), "pause": round(float(quiet), 2), "click": round(float((d2 / w).max()), 1), "blip": 0}
    i = q[0]; j = i
    while j < n and r[j] > r.max() * 10 ** (-48 / 20): j += 1
    k = j
    while k < n and r[k] <= r.max() * 10 ** (-48 / 20): k += 1
    if word and (j - i) <= 5 and 3 <= k - j < 60:                                                         # a short sound on its own before the word
        f = np.abs(np.fft.rfft(a[max(0, i - 4) * 240:k * 240])) ** 2; low = f[:int(len(f) * 500 / 12000)].sum() / f.sum()
        if not (re.match(r"\W*[bdɡʤ]", ps) and low > 0.8): m["blip"] = round(float((k - j) * 0.01), 2)       # the soft hum before b, d, g is part of the sound
    letters = max(len(re.sub(r"[^A-Za-z0-9]", "", text)), sum(len(phon.symbols(x)) for x in ps.split())); per = (m["dur"] - (0.23 if word else 0.24)) / max(letters, 1); bad = []
    if m["head"] > -45: bad.append("head")
    if m["tail"] > -45: bad.append("tail")
    if m["floor"] > -60: bad.append("noise")
    if m["blip"]: bad.append("blip")
    if m["peak"] > -0.3: bad.append("clip")
    if m["pause"] > (0.6 if word else 1.2): bad.append("pause")
    if not 0.03 <= per <= (0.40 if letters < 6 else 0.20): bad.append("length")
    return m, bad
def check(it, root):
    path = os.path.join(root, it["file"]); word = it["kind"] == "w" or len(it["text"].split()) == 1; m, bad = sound(path, word, it["text"], it["ps"]); x = load(path, 16000)
    if word: x = np.concatenate([CAR, x])
    h = asr(SMALL, x); ok, near = judge(it["text"], h, word); hs, by = [h], "small" if ok else ""
    if word or not ok:
        h2 = asr(MEDIUM, x); ok2, near2 = judge(it["text"], h2, word); hs.append(h2)
        by = "both" if ok and ok2 else "medium" if ok2 else "small" if ok else ""; near = min(near, near2) if word else near2
        ok = (ok and ok2) if word else ok2
    _, said, weak, extra = phon.compare(path, it["ps"], word); df = phon.differences(it["ps"], weak, extra, said=said); hs_ = phon.hiss(path, it["ps"]); few = phon.differences(it["ps"], weak, extra, -2.5, said)
    if hs_: bad = bad + ["hiss"]; m["hiss"] = hs_
    if not ok and not df: by = "phones"
    return {"kind": it["kind"], "key": it["key"], "text": it["text"], "ps": it["ps"], "ok": bool(ok and not df and not bad), "heard": bool(ok), "by": by, "near": near, "asr": hs, "said": said, "diff": df,
            "weak": round(-sum(x[4] for x in few), 1), "bad": bad, **m}
items = {(i["kind"], i["key"]): i for i in json.load(open(os.path.join(REC, pid + ".items.json")))["items"] if os.path.exists(os.path.join(ROOT, i["file"]))}
items = {k: i for k, i in items.items() if not (MODE == ["--sentences-only"] and k[0] == "w") and not (MODE == ["--words-only"] and k[0] == "s")}
res = {k: check(i, ROOT) for k, i in items.items()}; alt = {}
rank = lambda r: (not r["bad"], r["ok"], not r["diff"], r["heard"], {"both": 2, "medium": 1, "small": 1}.get(r["by"], 0), -r["weak"], -r["near"])
first = sum(r["ok"] for r in res.values()); print(f"{pid}: {len(res)} clips, {first} pass at once", flush=True)
for n in [*range(1, SEEDS + 1), *(f"L{i}" for i in range(LEADS))]:
    todo = [k for k, r in res.items() if not r["ok"] and (r["by"] != "phones" or r["bad"] or n in (1, 2, 3) or LEADS > 4) and (n in range(1, SEEDS + 1) or len(r["ps"]) < 400)]
    if not todo: break
    t = tempfile.mkdtemp(); json.dump([f"{a}:{b}" for a, b in todo], open(t + "/only.json", "w")); json.dump({f"{a}:{b}": n for a, b in todo}, open(t + "/alt.json", "w"))
    subprocess.run([sys.executable, os.path.join(HERE, "gen_audio.py"), pid, "--only", t + "/only.json", "--alt", t + "/alt.json", "--audio-root", t + "/audio", "--records-dir", t + "/rec", *MODE, *(["--paper-file", PF] if PF else [])],
                   check=True, capture_output=True)
    for k in todo:
        r = check(items[k], t)
        if rank(r) > rank(res[k]):
            shutil.copyfile(os.path.join(t, items[k]["file"]), os.path.join(ROOT, items[k]["file"])); res[k] = r; alt[f"{k[0]}:{k[1]}"] = n
    print(f"  seed {n}: {len(todo)} tried, {sum(res[k]['ok'] for k in todo)} now pass", flush=True)
for r in res.values(): r["ok"] = r["ok"] or (r["by"] == "phones" and not r["bad"])
left = [r for r in res.values() if not r["ok"]]
json.dump({"id": pid, "clips": list(res.values()), "alt": alt}, open(os.path.join(REC, pid + ".listen.json"), "w"), ensure_ascii=False, indent=0)
print(f"LISTEN {pid}: clips {len(res)} first {first} other seed {len(alt)} left {len(left)}")
for r in left: print("LEFT", r["kind"], r["key"], "|", r["text"], "|", " / ".join(r["asr"]), "|", r["said"], "|", r["diff"], r["near"], r["bad"], flush=True)
