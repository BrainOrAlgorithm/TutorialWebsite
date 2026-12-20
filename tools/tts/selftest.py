"""自检（README §4）：确认本机环境能生成和原版“一模一样”的音频（逐字节相同）。

Usage: tools/tts/.venv/bin/python tools/tts/selftest.py
  1) checks Python / package / ffmpeg / LAME versions and the model files (sha256),
  2) generates the clips of selftest/paper.js into a temporary folder with gen_audio.py,
  3) compares the sha256 of every MP3 with selftest/expected.json.
Exit code 0 and "SELFTEST PASSED" = this machine reproduces the original audio bit for bit.
Do NOT "fix" a failure by rewriting expected.json: a failure means the environment differs (README §7).
"""
import glob, hashlib, json, os, platform, re, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
EXPECTED = os.path.join(HERE, "selftest", "expected.json")
PY = sys.executable
ok = True


def fail(msg):
    global ok
    ok = False
    print("  FAIL", msg)


print("1) environment")
if platform.machine() not in ("x86_64", "AMD64"):
    fail(f"CPU architecture is {platform.machine()}, must be x86_64 (README §2)")
cpu_flags = open("/proc/cpuinfo").read() if os.path.exists("/proc/cpuinfo") else ""
if cpu_flags and " avx2" not in cpu_flags:
    fail("CPU has no AVX2 (README §2)")
if not sys.version.startswith("3.12."):
    fail(f"Python {sys.version.split()[0]}, must be 3.12.x")
want = {}
for line in open(os.path.join(HERE, "requirements.lock.txt")):
    m = re.match(r"^([A-Za-z0-9_.-]+)==([^\s;]+)", line.strip())
    if m:
        want[m.group(1).lower().replace("_", "-")] = m.group(2)
from importlib import metadata
for name in ("torch", "kokoro", "misaki", "spacy", "numpy", "espeakng-loader", "phonemizer-fork", "huggingface-hub", "faster-whisper"):
    try:
        have = metadata.version(name)
    except metadata.PackageNotFoundError:
        fail(f"package {name} not installed"); continue
    if have != want.get(name):
        fail(f"package {name} {have}, lock file says {want.get(name)}")
try:
    if metadata.version("en-core-web-sm") != "3.7.1":
        fail("en_core_web_sm must be 3.7.1")
except metadata.PackageNotFoundError:
    fail("en_core_web_sm 3.7.1 not installed")
ff = subprocess.run(["ffmpeg", "-version"], capture_output=True, text=True).stdout.splitlines()
ffv = ff[0] if ff else "ffmpeg not found"
if "ffmpeg version 6.1.1-3ubuntu5 " not in ffv + " ":
    fail(f"{ffv!r}; expected ffmpeg 6.1.1-3ubuntu5 (Ubuntu 24.04 package 7:6.1.1-3ubuntu5)")
print("  python", sys.version.split()[0], "|", ffv[:40])

print("2) generate test clips (model files are downloaded on first run and checked by sha256)")
tmp = tempfile.mkdtemp(prefix="tts-selftest-")
aud, rec = os.path.join(tmp, "audio"), os.path.join(tmp, "records")
r = subprocess.run([PY, os.path.join(HERE, "gen_audio.py"), "tts-selftest", "--paper-file", os.path.join(HERE, "selftest", "paper.js"),
                    "--audio-root", aud, "--records-dir", rec], capture_output=True, text=True)
if r.returncode != 0:
    print(r.stdout[-2000:], r.stderr[-3000:])
    sys.exit("SELFTEST FAILED: gen_audio.py did not run")
got = {}
for p in sorted(glob.glob(os.path.join(aud, "**", "*.mp3"), recursive=True)):
    data = open(p, "rb").read()
    got[os.path.relpath(p, aud)] = hashlib.sha256(data).hexdigest()
    if b"LAME3.100" not in data:
        fail(f"{os.path.relpath(p, aud)}: MP3 not written by LAME 3.100")

if "--write-expected" in sys.argv:            # maintainers only, on the reference machine
    json.dump(got, open(EXPECTED, "w"), indent=1, sort_keys=True)
    print("wrote", EXPECTED, len(got), "clips"); sys.exit(0)

print("3) compare with selftest/expected.json")
exp = json.load(open(EXPECTED))
for k in sorted(set(exp) | set(got)):
    if exp.get(k) == got.get(k):
        print("  same ", k)
    else:
        fail(f"{k}: sha256 {got.get(k)} expected {exp.get(k)}")
print(f"  test output kept in {tmp}")
print("SELFTEST PASSED — this machine reproduces the original audio bit for bit" if ok else "SELFTEST FAILED — do not generate audio for the site on this machine (README §7)")
sys.exit(0 if ok else 1)
