import os, sys, subprocess, warnings, importlib.util
warnings.filterwarnings("ignore")
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = "/home/user/tutorialwebsite"
spec = importlib.util.spec_from_file_location("g", os.path.join(HERE, "gen_audio.py")); g = importlib.util.module_from_spec(spec); spec.loader.exec_module(g)
from kokoro import KPipeline
pipe = KPipeline(lang_code="a", repo_id="hexgrad/Kokoro-82M"); pack = pipe.load_voice("af_heart")
from faster_whisper import WhisperModel
m = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=3)
car = np.concatenate([x.audio.numpy() for x in pipe("Next word.", voice="af_heart", speed=0.95)])
def to16(a):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "quiet", "-f", "f32le", "-ar", "24000", "-ac", "1", "-i", "-", "-f", "f32le", "-ar", "16000", "-ac", "1", "-"], input=a.astype(np.float32).tobytes(), capture_output=True).stdout, np.float32)
def hear(a, alone=False):
    x = to16(a if alone else np.concatenate([car, np.zeros(6000, np.float32), a]))
    segs, _ = m.transcribe(x, beam_size=5, language="en", condition_on_previous_text=False, vad_filter=False)
    return " ".join(s.text.strip() for s in segs)
word, out = sys.argv[1], sys.argv[2]
for ps in sys.argv[3:]:
    for sp in (0.95, 1.0, 1.05):
        a = g.trim(KPipeline.infer(pipe.model, ps, pack, sp).audio.numpy())
        h1, h2 = hear(a), hear(a, True)
        print(f"{ps!r:14} {sp}: ctx {h1!r:30} alone {h2!r}", flush=True)
        if os.environ.get("SAVE") == f"{ps}|{sp}":
            g.encode_mp3(a, os.path.join(ROOT, "audio", "w", out + ".mp3")); print("saved")
