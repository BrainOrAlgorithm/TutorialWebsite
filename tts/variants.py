"""Try alternative renderings for words the context check flagged; keep the first one Whisper hears exactly.
Usage: ttsenv/bin/python tts/variants.py word1 word2 ..."""
import os, sys, re, subprocess, warnings, importlib.util
warnings.filterwarnings("ignore")
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = "/home/user/tutorialwebsite"
spec = importlib.util.spec_from_file_location("g", os.path.join(HERE, "gen_audio.py")); g = importlib.util.module_from_spec(spec); spec.loader.exec_module(g)
_g = {"__file__": os.path.join(HERE, "verify.py")}
sys.argv = [sys.argv[0], "jn-9-zhongkao-2026"] + sys.argv[1:]
exec(open(os.path.join(HERE, "verify.py")).read().split("m = WhisperModel")[0], _g)
norm, wer = _g["norm"], _g["wer"]
from kokoro import KPipeline
pipe = KPipeline(lang_code="a", repo_id="hexgrad/Kokoro-82M"); pack = pipe.load_voice("af_heart")
from faster_whisper import WhisperModel
m = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=3)
car = np.concatenate([x.audio.numpy() for x in pipe("Next word.", voice="af_heart", speed=0.95)])
def to16(a):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "quiet", "-f", "f32le", "-ar", "24000", "-ac", "1", "-i", "-", "-f", "f32le", "-ar", "16000", "-ac", "1", "-"], input=a.astype(np.float32).tobytes(), capture_output=True).stdout, np.float32)
def hear(a):
    x = to16(np.concatenate([car, np.zeros(6000, np.float32), a]))
    segs, _ = m.transcribe(x, beam_size=5, language="en", condition_on_previous_text=False, vad_filter=False)
    h = norm(" ".join(s.text.strip() for s in segs))
    return h[2:] if h[:2] == ["next", "word"] else h
for w in sys.argv[2:]:
    ps0 = " ".join(t.phonemes or "" for t in pipe.g2p(w + ".")[1])
    best = None
    for txt, sp in [(w + ".", 0.95), (w, 0.95), (w + "!", 0.95), (w + ".", 0.9), (w + ".", 1.0), (w, 0.9)]:
        _, toks = pipe.g2p(txt)
        a = np.concatenate([KPipeline.infer(pipe.model, ps[:510], pack, sp).audio.numpy() for gs, ps, tk in pipe.en_tokenize(toks) if ps])
        a = g.trim(a)
        h = hear(a); ok = h == norm(w)
        print(f"  {w!r:14} {txt!r:16} speed {sp}: heard {' '.join(h)!r} {'OK' if ok else ''}", flush=True)
        if ok and best is None:
            best = a; g.encode_mp3(a, os.path.join(ROOT, "audio", "w", g.word_slug(w) + ".mp3")); print("  -> saved", w, txt, sp, flush=True); break
    if best is None: print("  !! no variant passed for", w)
