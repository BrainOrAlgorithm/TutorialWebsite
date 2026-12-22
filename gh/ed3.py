T='/home/user/tutorialwebsite/tools/tts/'
def sub(f,prs):
    s=open(T+f).read()
    for a,b in prs:
        assert s.count(a)==1,(f,s.count(a),a[:70]); s=s.replace(a,b)
    open(T+f,'w').write(s)
sub('phones.py',[
('''_m = {}
def model():
''','''_m = {}; ALIGN = [None]                         # ALIGN: the last alignment, [(word, index, symbol)], seconds in the clip
def hiss(path, ps, floor=-38, step=4):
    """小杂音：停顿或句尾前面的音是元音、n、m、ŋ、l、r 时，声音停下来以后不应该再有“嘶”的一声（"everyone(z)."、"Mike(s), look"）。
    用刚刚 compare() 的对齐结果，返回 [(词的音标, 秒, 嘶声比最响处低多少 dB, 平时的嘶声)]。"""
    x = np.frombuffer(subprocess.run(["ffmpeg", "-nostdin", "-v", "quiet", "-i", path, "-f", "f32le", "-ac", "1", "-ar", "24000", "-"], capture_output=True).stdout, np.float32); n = (len(x) - 480) // 120; o = []
    if n < 20 or not ALIGN[0]: return o
    P = np.abs(np.fft.rfft(np.lib.stride_tricks.sliding_window_view(x, 480)[::120][:n] * np.hanning(480))) ** 2                                  # 20 ms windows, every 5 ms, 50 Hz bins
    lo = 10 * np.log10(P[:, 2:60].sum(1) + 1e-9); hi = 10 * np.log10(P[:, 80:220].sum(1) + 1e-9); top = lo.max(); lo -= top; hi -= top; ws = ps.split(); al = ALIGN[0]
    for i, (wi, _, sym, sec) in enumerate(al):
        nxt = al[i + 1] if i + 1 < len(al) else None
        if nxt and (nxt[0] == wi or not re.search(r"[.,!?;:…—]", "".join(ws[wi + 1:nxt[0]]))) or not (sym[0] in VOWEL or sym[-1] in "nmŋlɹ"): continue
        a = min(max(0, int((sec - 0.01) * 200)), n - 1); b = min(n, int(nxt[3] * 200)) if nxt else n; q = np.flatnonzero(np.maximum(lo, hi)[a:b] < -45)
        if not len(q): continue                                          # read on without a pause
        v = np.flatnonzero(lo[a:a + q[0]] > -22); e = a + (v[-1] if len(v) else 0); after = hi[e + 3:a + q[0] + 1]
        if not len(after): continue
        r = float(after.max()); ref = float(np.median(hi[max(0, e - 60):max(1, e - 10)]))
        if r > floor and r - ref > step: o.append((ws[wi], round((e + 3 + int(after.argmax())) / 200, 2), round(r, 1), round(ref, 1)))
    return o
def model():
'''),
('''    if lead:
        c = len(''','''    t0 = 0.0875 + (0.2 + os.path.getsize(CARRIER) / 64000 if lead else 0); ALIGN[0] = [(x[0] - 2 * lead, x[1], x[2], float(p) * 0.02 - t0) for x, p in zip(t, peaks) if x[0] >= 2 * lead]
    if lead:
        c = len('''),
('''    if not n or T < 2 * n: return''','''    ALIGN[0] = None
    if not n or T < 2 * n: return'''),
('''*compare(p, i["ps"], one)])''','''*compare(p, i["ps"], one), hiss(p, i["ps"])])'''),
('''sum(bool(c[4] or c[5]) for c in o)''','''sum(bool(c[4] or c[5] or c[6]) for c in o)'''),
('''[多出来的音素...]]]}
''','''[多出来的音素...],[停顿前的小杂音...]]]}
'''),
])
sub('listen.py',[
('''; few = phon.diff''','''; hs_ = phon.hiss(path, it["ps"]); few = phon.diff'''),
('''    if not ok and not df: by = "phones"
''','''    if hs_: bad = bad + ["hiss"]; m["hiss"] = hs_
    if not ok and not df: by = "phones"
'''),
('''长停顿，长度正常。''','''长停顿，停顿前面没有“嘶”的小杂音，长度正常。'''),
])
