"""第二遍听：1) 每一段新录音查音量、长度、破音、静音；2) 第一遍识别对不上的，换更强的 medium.en 模型再听一次。
Usage: second.py <paperId> <gen.log> <out.json>   out: {"clips":n,"flag":[...音量长度可疑...],"again":[...第二遍仍对不上...],"cleared":n}"""
import json, os, re, subprocess, sys
import numpy as np
pid, gl, out = sys.argv[1:4]; R = os.getcwd()
sys.argv = ["verify.py", pid]
src = open("tools/tts/verify.py").read(); ns = {"re": re, "np": np, "os": os, "subprocess": subprocess, "__file__": os.path.abspath("tools/tts/verify.py")}
exec(src[src.index("ONES = "):src.index("WHISPER_REPO")], ns)          # norm(), wer(), load16(): the same comparison as verify.py
new = [(l[0].lower(), l.split()[1]) for l in open(gl) if re.match(r"[WS] ", l)]
V = {(r["kind"], r["key"]): r for r in json.load(open(f"tools/tts/records/{pid}.verify.json"))}
f = lambda k, key: f"audio/w/{key}.mp3" if k == "w" else f"audio/s/{pid}/{key}.mp3"
flag, again, cleared = [], [], 0
for k, key in new:
    a = ns["load16"](f(k, key)); r = V.get((k, key)); n = len(re.sub(r"[^A-Za-z0-9]", "", r["text"])) if r else 0; d = len(a) / 16000; why = []
    if r is None: why.append("not verified")
    if len(a) == 0 or not np.isfinite(a).all(): why.append("cannot decode"); flag.append([k, key, r and r["text"], why]); continue
    pk = float(np.abs(a).max()); loud = np.abs(a) > pk * 0.02; i = np.flatnonzero(loud)
    if pk < 0.08: why.append(f"quiet {pk:.3f}")
    if (np.abs(a) >= 0.999).sum() > 20: why.append("clipped")
    if n and not (0.030 <= (d - 0.16) / max(n, 1) <= (0.35 if n < 8 else 0.16)): why.append(f"length {d:.2f}s for {n} letters")
    if len(i) and np.diff(i).max(initial=0) > 16000 * 1.3: why.append(f"pause {np.diff(i).max() / 16000:.2f}s")
    if why: flag.append([k, key, r and r["text"], why])
bad = [V[x] for x in new if x in V and V[x]["wer"] > 0]
if bad:
    from faster_whisper import WhisperModel
    from faster_whisper.utils import download_model
    m = WhisperModel(download_model("Systran/faster-whisper-medium.en", revision="a29b04bd15381511a9af671baec01072039215e3"), device="cpu", compute_type="int8", cpu_threads=2)
    car = np.fromfile("tools/tts/carrier_next_word.f32", np.float32)
    for r in bad:
        x = ns["load16"](f(r["kind"], r["key"]))
        if r["kind"] == "w": x = np.concatenate([car, np.zeros(6000, np.float32), x])
        segs, _ = m.transcribe(x, beam_size=5, language="en", condition_on_previous_text=False, vad_filter=False); h = " ".join(s.text.strip() for s in segs)
        hn = ns["norm"](h); hn = hn[2:] if r["kind"] == "w" and hn[:2] == ["next", "word"] else hn
        w = ns["wer"](ns["norm"](r["text"]), hn)
        if w > 0: again.append([r["kind"], r["key"], r["text"], r["asr"], h, round(float(w), 2)])
        else: cleared += 1
json.dump({"clips": len(new), "flag": flag, "again": again, "cleared": cleared}, open(out, "w"), ensure_ascii=False, indent=1)
print("clips", len(new), "flag", len(flag), "again", len(again), "cleared", cleared)
