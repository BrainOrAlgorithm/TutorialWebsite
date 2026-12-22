p='/home/user/tutorialwebsite/tools/tts/gen_audio.py';s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:60],s.count(a));s=s.replace(a,b)
r('MP3 VBR q8, mono, 24 kHz.  Output is','Opus (words 48 kbps, sentences 32 kbps), mono, 24 kHz.  Output is')
r('[--force] [--changed|--dry] [--paper-file F] [--audio-root DIR] [--records-dir DIR]\nWrites <audio-root>/w/<slug>.mp3            (word clips, shared by all papers)\n       <audio-root>/s/<paperId>/<fnv8>.mp3  (sentence clips, one folder per paper)',
  '[--force] [--changed|--dry] [--paper-file F] [--audio-root DIR] [--records-dir DIR]\n         [--only F] [--alt F]\n  --only F: JSON list of "w:<key>" / "s:<key>": generate only these clips.  --alt F: JSON map {"w:<key>": n}, see alt_seeds.json.\nWrites <audio-root>/w/<slug>.opus            (word clips, shared by all papers)\n       <audio-root>/s/<paperId>/<fnv8>.opus  (sentence clips, one folder per paper)')
r('Existing MP3 files are never','Existing clips are never')
r('VOICE = "af_heart"\n','''ONLY = _arg("--only", None)
ALT_FILE = _arg("--alt", os.path.join(HERE, "alt_seeds.json"))
EXT = ".opus"
VOICE = "af_heart"
''')
r('''    """Each clip gets its own fixed random seed, derived from its file key (README §6)."""
    return int(fnv8(kind + ":" + key), 16)''','''    """Each clip gets its own fixed random seed, derived from its file key (README §6).
    A clip that did not pass the listening check with seed 0 uses seed number n (alt_seeds.json)."""
    n = ALT.get(kind + ":" + key, 0)
    return int(fnv8(kind + ":" + key + (f"#{n}" if n else "")), 16)''')
a=s.index('def trim(a, thr_db=-45');b=s.index('# ---------------------------------------------------------------- main')
s=s[:a]+'''LEVEL_DB, PEAK_DB = -22.0, -1.5                 # every clip gets the same speaking level (plain gain, no compression)

def finish(a, pad_s, thr_db=-45):
    """Cut the silence at both ends, put exactly pad_s seconds of silence there, set the speaking level."""
    env = np.abs(a)
    idx = np.where(env > 10 ** (thr_db / 20) * max(env.max(), 1e-6))[0] if len(a) else []
    if len(idx) == 0:
        raise RuntimeError("no sound")
    on, off = idx[0], idx[-1] + 1
    s, e = max(0, on - int(0.03 * SR)), min(len(a), off + int(0.10 * SR))    # keep the soft beginning and the natural ending
    x = a[s:e].astype(np.float64)
    fi, fo = min(on - s, int(0.008 * SR)), min(e - off, int(0.03 * SR))        # fades lie outside the word itself: no clicks, nothing lost
    if fi: x[:fi] *= np.linspace(0, 1, fi)
    if fo: x[-fo:] *= np.linspace(1, 0, fo)
    n = len(x) // 480
    rms = np.sqrt((x[:n * 480].reshape(n, 480) ** 2).mean(1)) if n else np.array([np.sqrt((x ** 2).mean())])
    level = np.sqrt((rms[rms > rms.max() * 0.05] ** 2).mean())
    x *= min(10 ** (LEVEL_DB / 20) / level, 10 ** (PEAK_DB / 20) / np.abs(x).max())
    pre, post = int(pad_s[0] * SR) - (on - s), int(pad_s[1] * SR) - (e - off)
    return np.concatenate([np.zeros(max(0, pre)), x, np.zeros(max(0, post))]).astype(np.float32)

def encode(a, path, kbps):
    """Opus: at 32-48 kbps hardly distinguishable from the model's own waveform (PESQ 4.45-4.55 of 4.64; the MP3 setting used before: 3.7)."""
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = f"{path}.{os.getpid()}.part"           # write to a temp file, then rename: a half-written clip never exists
    subprocess.run(["ffmpeg", "-v", "quiet", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
                    "-c:a", "libopus", "-b:a", f"{kbps}k", "-application", "audio", "-frame_duration", "20", "-page_duration", "2000000",
                    "-map_metadata", "-1", "-fflags", "+bitexact", "-flags:a", "+bitexact", "-f", "ogg", tmp],
                   input=a.astype("<f4").tobytes(), check=True)
    os.replace(tmp, path)

ALT = json.load(open(ALT_FILE)) if os.path.exists(ALT_FILE) else {}

'''+s[b:]
r('    LEAD = "Say the word."\n','    LEAD = "Now, listen to this one."              # leaves the longest clean pause before the word (2026-12-22 test: at least 145 ms)\n')
r('So each word is read as the second sentence after a short lead-in, "Say the word. <word>.",','So each word is read as the second sentence after a short lead-in, "Now, listen to this one. <word>.",')
r('lo = max(0, cut - 2880); hi = max(lo + 1, min(len(a) - fr, cut + 2880))','lo = max(0, cut - 3600); hi = max(lo + 1, min(len(a) - fr, cut + 3600))')
r('    items = []\n    # ---- words','    only = set(json.load(open(ONLY))) if ONLY else None\n    items = []\n    # ---- words')
r('key + ".mp3")','key + EXT)',2)
r('''"file": os.path.relpath(path, os.path.dirname(AUD))})
            if os.path''','''"file": os.path.relpath(path, os.path.dirname(AUD))})
            if only is not None and "w:" + key not in only:
                continue
            if os.path''')
r('''"file": os.path.relpath(path, os.path.dirname(AUD)), "ps": ps})
''','''"file": os.path.relpath(path, os.path.dirname(AUD)), "ps": ps})
            if only is not None and "s:" + key not in only:
                continue
''')
r('encode_mp3(trim(a), path)','encode(finish(a, (0.08, 0.15)), path, 48)')
r('encode_mp3(trim(a, pad_s=(0.05, 0.15)), path)','encode(finish(a, (0.06, 0.18)), path, 32)')
open(p,'w',encoding='utf8').write(s)
