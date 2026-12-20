"""重建 audio/manifest.js（README §9）：网站靠这份清单知道哪些单词/句子有自制发音。

Usage: tools/tts/.venv/bin/python tools/tts/build_manifest.py
Keeps every clip already listed in the current audio/manifest.js (published clips are never dropped) and adds
  - word clips listed in records/verified_words.txt, and
  - all sentence clips of every paper that has records/<paperId>.verify.json,
as long as the MP3 file exists. Only clips that passed verify.py are added.
"""
import json, os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
AUD = os.path.join(ROOT, "audio")
REC = os.path.join(HERE, "records")
MAN = os.path.join(AUD, "manifest.js")

w, s = set(), {}
if os.path.exists(MAN):                                   # what is already published
    txt = open(MAN, encoding="utf-8").read()
    old = json.loads(txt[txt.index("=") + 1:].strip().rstrip(";"))
    w |= set(old.get("w", "").split())
    for pid, keys in old.get("s", {}).items():
        s.setdefault(pid, set()).update(keys.split())
vw = os.path.join(REC, "verified_words.txt")
if os.path.exists(vw):                                    # newly verified word clips
    for line in open(vw):
        p = line.strip()
        if p and os.path.exists(os.path.join(ROOT, p)):
            w.add(os.path.basename(p)[:-4])
if os.path.isdir(REC):                                    # newly verified papers
    for f in os.listdir(REC):
        if f.endswith(".verify.json"):
            pid = f[:-len(".verify.json")]
            d = os.path.join(AUD, "s", pid)
            if os.path.isdir(d):
                s.setdefault(pid, set()).update(x[:-4] for x in os.listdir(d) if x.endswith(".mp3"))
w = {k for k in w if os.path.exists(os.path.join(AUD, "w", k + ".mp3"))}
s = {pid: {k for k in ks if os.path.exists(os.path.join(AUD, "s", pid, k + ".mp3"))} for pid, ks in s.items()}
data = {"w": " ".join(sorted(w)), "s": {pid: " ".join(sorted(ks)) for pid, ks in sorted(s.items()) if ks}}
js = "// 本站自制发音清单（由生成脚本自动写入，勿手改）\nwindow.QC_AUDIO = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n"
open(MAN, "w", encoding="utf-8").write(js)
print("manifest:", len(w), "words,", sum(len(v) for v in s.values()), "sentences in", len(data["s"]), "papers;", len(js), "bytes")
