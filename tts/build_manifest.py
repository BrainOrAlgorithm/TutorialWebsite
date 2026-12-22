"""Scan /home/user/tutorialwebsite/audio and write audio/manifest.js (window.QC_AUDIO)."""
import os, json
A = "/home/user/tutorialwebsite/audio"
w = sorted(f[:-4] for f in os.listdir(os.path.join(A, "w")) if f.endswith(".mp3")) if os.path.isdir(os.path.join(A, "w")) else []
s = {}
sd = os.path.join(A, "s")
if os.path.isdir(sd):
    for pid in sorted(os.listdir(sd)):
        ks = sorted(f[:-4] for f in os.listdir(os.path.join(sd, pid)) if f.endswith(".mp3"))
        if ks:
            s[pid] = " ".join(ks)
js = "// 本站自制发音清单（由生成脚本自动写入，勿手改）\nwindow.QC_AUDIO = " + json.dumps({"w": " ".join(w), "s": s}, ensure_ascii=False, separators=(",", ":")) + ";\n"
open(os.path.join(A, "manifest.js"), "w").write(js)
print("manifest:", len(w), "words,", sum(len(v.split()) for v in s.values()), "sentences in", len(s), "papers;", len(js), "bytes")
