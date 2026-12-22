"""逐字节对比：在这台机器上重录 check/paper.js 里的音频，和网站原版（参考机上录的）的 sha256 逐个比较。
Usage: python check.py <gen_audio.py>   exit 0 = 每一段都和原版一个字节不差。"""
import glob, hashlib, json, os, subprocess, sys, tempfile
H = os.path.dirname(os.path.abspath(__file__)); exp = json.load(open(H + "/expected.json")); t = tempfile.mkdtemp()
r = subprocess.run([sys.executable, sys.argv[1], "gh-check", "--paper-file", H + "/paper.js", "--audio-root", t + "/audio", "--records-dir", t + "/rec"], capture_output=True, text=True)
if r.returncode: print(r.stdout[-1500:], r.stderr[-3000:]); sys.exit(1)
got = {os.path.relpath(p, t + "/audio"): hashlib.sha256(open(p, "rb").read()).hexdigest() for p in glob.glob(t + "/audio/**/*.mp3", recursive=True)}
bad = [k for k in sorted(set(exp) | set(got)) if exp.get(k) != got.get(k)]
print(f"CHECK same {len(exp) - len([b for b in bad if b in exp])}/{len(exp)}, different or extra: {len(bad)}", bad[:10]); sys.exit(1 if bad else 0)
