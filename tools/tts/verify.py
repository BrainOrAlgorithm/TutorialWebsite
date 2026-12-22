"""Round-trip check (README §5): transcribe every generated clip with Whisper and compare it with the text.
Usage: tools/tts/.venv/bin/python tools/tts/verify.py <paperId> [--changed] [--audio-root DIR] [--records-dir DIR]
  --changed: listen only to clips written after this paper's last check; the other results are kept.
  -> <records-dir>/<paperId>.verify.json, prints every clip whose transcript differs (wer > 0) and a summary.
Word clips are shared by all papers, so each is verified only once (list: <records-dir>/verified_words.txt)."""
import json, os, re, subprocess, sys, warnings
warnings.filterwarnings("ignore")
import numpy as np
from faster_whisper import WhisperModel
HERE = os.path.dirname(os.path.abspath(__file__))
def _arg(name, default):
    return os.path.abspath(sys.argv[sys.argv.index(name) + 1]) if name in sys.argv else default
AUD = _arg("--audio-root", os.path.abspath(os.path.join(HERE, "..", "..", "audio")))
ROOT = os.path.dirname(AUD)                      # item "file" paths are relative to this folder
RECORDS = _arg("--records-dir", os.path.join(HERE, "records"))
pid = sys.argv[1]
items = json.load(open(os.path.join(RECORDS, pid + ".items.json")))["items"]
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
def n2w(n):
    if n < 20: return ONES[n]
    if n < 100: t, o = divmod(n, 10); return TENS[t] + ("" if o == 0 else " " + ONES[o])
    if n < 1000: h, r = divmod(n, 100); return ONES[h] + " hundred" + ("" if r == 0 else " " + n2w(r))
    if 1900 <= n <= 2099 and n % 100 != 0: return n2w(n // 100) + " " + n2w(n % 100) if n < 2000 or n >= 2010 else "two thousand " + n2w(n % 100)
    th, r = divmod(n, 1000); return n2w(th) + " thousand" + ("" if r == 0 else " " + n2w(r))
ORD = {"1st": "first", "2nd": "second", "3rd": "third"}
def norm(t):
    t = t.lower().replace("’", "'")
    t = re.sub(r"\b(\d+)(st|nd|rd|th)\b", lambda m: ORD.get(m.group(0), n2w(int(m.group(1))) + "th"), t)
    t = re.sub(r"(\d),(\d{3})", r"\1\2", t)
    t = re.sub(r"\d+", lambda m: n2w(int(m.group(0))) if len(m.group(0)) < 7 else m.group(0), t)
    t = t.replace("%", " percent").replace("&", " and ")
    t = re.sub(r"\b(mr|mrs|ms|dr|st|no)\.", lambda m: {"mr": "mister", "mrs": "missus", "ms": "miz", "dr": "doctor", "st": "street", "no": "number"}[m.group(1)], t)
    t = re.sub(r"\ba\.m\.|\bp\.m\.", lambda m: m.group(0).replace(".", ""), t)
    t = re.sub(r"[^a-z0-9' ]+", " ", t)
    t = re.sub(r"\b(\w+)'s\b", r"\1s", t).replace("'", "")
    return t.split()
def wer(ref, hyp):
    r, h = ref, hyp
    d = np.zeros((len(r) + 1, len(h) + 1), int); d[:, 0] = range(len(r) + 1); d[0, :] = range(len(h) + 1)
    for i in range(1, len(r) + 1):
        for j in range(1, len(h) + 1):
            d[i, j] = min(d[i - 1, j] + 1, d[i, j - 1] + 1, d[i - 1, j - 1] + (r[i - 1] != h[j - 1]))
    return d[len(r), len(h)] / max(1, len(r))
def load16(path):
    raw = subprocess.run(["ffmpeg", "-v", "quiet", "-i", path, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32)
WHISPER_REPO, WHISPER_REVISION = "Systran/faster-whisper-small.en", "d1d751a5f8271d482d14ca55d9e2deeebbae577f"
from faster_whisper.utils import download_model
m = WhisperModel(download_model(WHISPER_REPO, revision=WHISPER_REVISION), device="cpu", compute_type="int8",
                 cpu_threads=int(os.environ.get("ASR_THREADS", "2")))
res = []
CAR = os.path.join(HERE, "carrier_next_word.f32")       # "Next word." in the same voice, 16 kHz float32
car16 = np.fromfile(CAR, np.float32) if os.path.exists(CAR) else None
seen = set()
VW = os.path.join(RECORDS, "verified_words.txt")      # word clips are shared across papers: verify each only once
done_w = set(open(VW).read().split()) if os.path.exists(VW) else set()
if os.environ.get("VERIFY_ALL_WORDS"): done_w = set()
VJ = os.path.join(RECORDS, pid + ".verify.json")
changed = "--changed" in sys.argv and os.path.exists(VJ)
last = os.path.getmtime(VJ) if changed else 0
kept = {(r["kind"], r["key"]): r for r in json.load(open(VJ))} if changed else {}
for it in items:
    path = os.path.join(ROOT, it["file"])
    if not os.path.exists(path) or path in seen: continue
    fresh = changed and os.path.getmtime(path) > last
    if it["kind"] == "w" and it["file"] in done_w and not fresh:
        if (it["kind"], it["key"]) in kept and path not in seen: res.append(kept[(it["kind"], it["key"])]); seen.add(path)
        continue
    seen.add(path)
    if changed and not fresh and (it["kind"], it["key"]) in kept: res.append(kept[(it["kind"], it["key"])]); continue
    x = load16(path)
    if it["kind"] == "w" and car16 is not None:          # a lone word is ambiguous for any listener; give it a lead-in
        x = np.concatenate([car16, np.zeros(6000, np.float32), x])
    segs, _ = m.transcribe(x, beam_size=5, language="en", condition_on_previous_text=False, vad_filter=False)
    hyp = " ".join(s.text.strip() for s in segs)
    ref_n, hyp_n = norm(it["text"]), norm(hyp)
    if it["kind"] == "w" and car16 is not None and hyp_n[:2] == ["next", "word"]:
        hyp_n = hyp_n[2:]
    w = wer(ref_n, hyp_n)
    res.append({"kind": it["kind"], "key": it["key"], "text": it["text"], "asr": hyp, "wer": round(w, 3), "dur": round(len(load16(path)) / 16000, 2), "bytes": os.path.getsize(path)})
    if w > 0: print(f'{it["kind"]} wer={w:.2f} | {it["text"]} | ASR: {hyp}', flush=True)
json.dump(res, open(VJ, "w"), ensure_ascii=False, indent=1)
with open(VW, "a") as f:
    for r in res:
        if r["kind"] == "w" and "audio/w/" + r["key"] + ".mp3" not in done_w: f.write("audio/w/" + r["key"] + ".mp3\n")
for k in ("w", "s"):
    R = [r for r in res if r["kind"] == k]
    if R: print(k, "clips", len(R), "exact", sum(r["wer"] == 0 for r in R), "mean WER", round(sum(r["wer"] for r in R) / len(R), 3), "total KB", round(sum(r["bytes"] for r in R) / 1024), "total sec", round(sum(r["dur"] for r in R)))
