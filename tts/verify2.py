"""Second opinion for clips flagged by verify.py: put a natural carrier ("Next word.") before the clip,
so the recogniser hears the word in context, then compare only what follows the carrier.
Usage: ttsenv/bin/python tts/verify2.py <pid>"""
import json, os, re, subprocess, sys, warnings
warnings.filterwarnings("ignore")
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = "/home/user/tutorialwebsite"
sys.path.insert(0, HERE)
_g = {'__file__': os.path.join(HERE, 'verify.py')}
exec(open(os.path.join(HERE, 'verify.py')).read().split('m = WhisperModel')[0], _g)
norm, wer, load16, items = _g['norm'], _g['wer'], _g['load16'], _g['items']
pid = sys.argv[1]
res = json.load(open(os.path.join(HERE, "out", pid + ".verify.json")))
bad = {}
for r in res:
    if r["wer"] > 0 and r["key"] not in bad: bad[r["key"]] = r
from kokoro import KPipeline
pipe = KPipeline(lang_code="a", repo_id="hexgrad/Kokoro-82M")
car = np.concatenate([g.audio.numpy() for g in pipe("Next word.", voice="af_heart", speed=0.95)])
import tempfile
def to16(a24):
    p = subprocess.run(["ffmpeg", "-v", "quiet", "-f", "f32le", "-ar", "24000", "-ac", "1", "-i", "-", "-f", "f32le", "-ar", "16000", "-ac", "1", "-"], input=a24.astype(np.float32).tobytes(), capture_output=True).stdout
    return np.frombuffer(p, np.float32)
car16 = to16(car)
from faster_whisper import WhisperModel
m = WhisperModel(os.environ.get("ASR_MODEL", "small.en"), device="cpu", compute_type="int8", cpu_threads=int(os.environ.get("ASR_THREADS", "2")))
out = []
for k, r in bad.items():
    kind = r["kind"]; f = os.path.join(ROOT, "audio", "w", k + ".mp3") if kind == "w" else None
    if kind != "w":
        f = os.path.join(ROOT, "audio", "s", pid, k + ".mp3")
        segs, _ = m.transcribe(load16(f), beam_size=5, language="en", condition_on_previous_text=False, vad_filter=False)
        hyp = " ".join(s.text.strip() for s in segs)
        txt = [i for i in items if i["kind"] == "s" and i["key"] == k][0]["text"]
        w2 = wer(norm(txt), norm(hyp))
        out.append({**r, "ctx": hyp, "wer2": round(w2, 3)})
        print(f'{"OK " if w2 == 0 else "s? "} {txt[:90]!r} -> {hyp[:120]!r}', flush=True); continue
    x = np.concatenate([car16, np.zeros(4000, np.float32), load16(f)])
    segs, _ = m.transcribe(x, beam_size=5, language="en", condition_on_previous_text=False, vad_filter=False)
    hyp = " ".join(s.text.strip() for s in segs)
    h = norm(hyp)
    if h[:2] == ["next", "word"]: h = h[2:]
    w2 = wer(norm(r["text"]), h)
    out.append({**r, "ctx": hyp, "wer2": round(w2, 3)})
    print(f'{"OK " if w2 == 0 else "BAD"} {r["text"]!r:28} alone: {r["asr"]!r:22} in context: {hyp!r}', flush=True)
json.dump(out, open(os.path.join(HERE, "out", pid + ".verify2.json"), "w"), ensure_ascii=False, indent=1)
