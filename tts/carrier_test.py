import os, sys, subprocess, warnings, importlib.util
warnings.filterwarnings("ignore")
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = "/home/user/tutorialwebsite"
spec = importlib.util.spec_from_file_location("g", os.path.join(HERE, "gen_audio.py")); g = importlib.util.module_from_spec(spec); spec.loader.exec_module(g)
import torch; torch.set_num_threads(2)
from kokoro import KPipeline
pipe = KPipeline(lang_code="a", repo_id="hexgrad/Kokoro-82M"); pack = pipe.load_voice("af_heart")
from faster_whisper import WhisperModel
m = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=2)
car = np.concatenate([x.audio.numpy() for x in pipe("Next word.", voice="af_heart", speed=0.95)])
def to16(a):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "quiet", "-f", "f32le", "-ar", "24000", "-ac", "1", "-i", "-", "-f", "f32le", "-ar", "16000", "-ac", "1", "-"], input=a.astype(np.float32).tobytes(), capture_output=True).stdout, np.float32)
def hear(a, alone=False):
    x = to16(a if alone else np.concatenate([car, np.zeros(6000, np.float32), a]))
    segs, _ = m.transcribe(x, beam_size=5, language="en", condition_on_previous_text=False, vad_filter=False)
    return " ".join(s.text.strip() for s in segs)
SR = 24000
def carrier_word(w, lead="Say the word.", speed=0.95):
    res = list(pipe(f"{lead} {w}.", voice="af_heart", speed=speed))
    assert len(res) == 1, len(res)
    r = res[0]; a = r.audio.numpy(); toks = r.tokens
    # first token of the target word = first token after the lead's final "."
    lead_n = len(list(pipe.g2p(lead)[1]))
    t_end = toks[lead_n - 1].end_ts; t_start = toks[lead_n].start_ts
    cut = int(((t_end + t_start) / 2) * SR)
    # refine: lowest-energy 10 ms frame within ±120 ms of the cut
    fr = 240; lo = max(0, cut - 2880); hi = min(len(a) - fr, cut + 2880)
    e = [(np.sqrt(np.mean(a[i:i + fr] ** 2)), i) for i in range(lo, hi, 120)]
    cut = min(e)[1] + fr // 2
    return g.trim(a[cut:]), [(t.text, round(t.start_ts or 0, 2), round(t.end_ts or 0, 2)) for t in toks]
for w in sys.argv[1:]:
    a, tk = carrier_word(w)
    print(f"{w!r:12} ctx: {hear(a)!r:34} alone: {hear(a, True)!r:20} dur {len(a)/SR:.2f}s", flush=True)
    g.encode_mp3(a, f"/tmp/claude-0/s/505180673132/scratchpad/tts_test/cw_{w.replace(' ','_')}.mp3")
