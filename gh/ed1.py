T='/home/user/tutorialwebsite/tools/tts/'
def sub(f,prs):
    s=open(T+f).read()
    for a,b in prs:
        assert s.count(a)==1,(f,s.count(a),a[:70]); s=s.replace(a,b)
    open(T+f,'w').write(s)
sub('gen_audio.py',[
('''    A clip that did not pass the listening check with seed 0 uses seed number n (alt_seeds.json)."""
''','''    A clip that did not pass the listening check with seed 0 uses seed number n (alt_seeds.json); "L<n>": seed n and another lead-in, see synth_lead()."""
'''),
('''    lead_n = len(phonemize(LEAD))

    def word_tokens''','''    LEAD2 = "This is the next one."                # for a word that does not come out right after LEAD
    lead_n = len(phonemize(LEAD))

    def word_tokens'''),
('''    def synth_word(toks, speed, seed):
''','''    def synth_lead(toks, lead, speed, seed):
        """alt "L<n>". A few short sentences have a trace of noise at the beginning or the end with every seed ("Good morning, everyone(z)."); read after a lead-in they are clean."""
        head = phonemize(lead); head[-1].whitespace = " "
        return synth_word(head + toks, speed, seed, len(head))

    def synth_word(toks, speed, seed, lead_n=lead_n):
'''),
('''            a = synth_word(all_w, SPEED_WORD, clip_seed("w", key))
''','''            lead = str(ALT.get("w:" + key, "")).startswith("L")
            a = synth_lead(toks_w, LEAD2, SPEED_WORD, clip_seed("w", key)) if lead else synth_word(all_w, SPEED_WORD, clip_seed("w", key))
'''),
('''            a = synth_word(all_s, SPEED_SENT, clip_seed("s", key)) if one else synth_tokens(toks_s, SPEED_SENT, clip_seed("s", key))
''','''            if str(ALT.get("s:" + key, "")).startswith("L"): a = synth_lead(toks_s, LEAD2 if one else LEAD, SPEED_SENT, clip_seed("s", key))
            else: a = synth_word(all_s, SPEED_SENT, clip_seed("s", key)) if one else synth_tokens(toks_s, SPEED_SENT, clip_seed("s", key))
'''),
])
sub('phones.py',[
('''@torch.inference_mode()
def logp(path):
''','''CARRIER = os.path.join(HERE, "carrier_next_word.f32"); LEAD_PS = "nˈɛkst wˈɜɹd "
@torch.inference_mode()
def logp(path, lead=False):
'''),
('''    x = np.concatenate([np.zeros(1600, np.float32), x, np.zeros(1600, np.float32)]); x =''','''    if lead: x = np.concatenate([np.fromfile(CARRIER, np.float32), np.zeros(3200, np.float32), x])
    x = np.concatenate([np.zeros(1600, np.float32), x, np.zeros(1600, np.float32)]); x ='''),
('''def compare(path, ps):
    l = logp(path); m = model(); inv = m["i"]; bl = m["v"]["<pad>"]; t = expected(ps); n = len(t); T = len(l); a = l.argmax(1); heard = []; q = -1
    for k in a:
        if k != q and k != bl: heard.append(inv[k])
        q = k
    if not n or T < 2 * n: return T, " ".join(heard), [["short"]], []
''','''def compare(path, ps, lead=False):
    """lead=True, for a word on its own: the model hesitates about the vowel of a single word ("shell" as "shall"), so "Next word" is put in front of it and then left out of the result."""
    l = logp(path, lead); m = model(); inv = m["i"]; bl = m["v"]["<pad>"]; t = expected(LEAD_PS + ps if lead else ps); n = len(t); T = len(l); a = l.argmax(1); heard = []; q = -1
    for f, k in enumerate(a):
        if k != q and k != bl: heard.append((f, inv[k]))
        q = k
    if not n or T < 2 * n: return T, " ".join(x for _, x in heard), [["short"]], []
'''),
('''        q = a[f]
    return T, " ".join(heard), weak, extra
''','''        q = a[f]
    if lead:
        c = len(expected(LEAD_PS)) - 1; heard = [x for x in heard if x[0] > peaks[c] + 1]; weak = [[x[0] - 2, *x[1:]] for x in weak if x[0] > 1]
        extra = [[x[0] - 2, *x[1:]] if x[0] > 1 else [-1, -1, *x[2:]] for x in extra if x[0] > 1 or x[:2] == [t[c][0], t[c][1]]]
    return T, " ".join(x for _, x in heard), weak, extra
'''),
('''    for i in json.load(open(os.path.join(REC, pid + ".items.json"), encoding="utf-8"))["items"]:
''','''    for i in json.load(open(os.path.join(REC, pid + ".items.json"), encoding="utf-8"))["items"]:
        one = i["kind"] == "w" or len(i["text"].split()) == 1
'''),
('''*compare(p, i["ps"])])''','''*compare(p, i["ps"], one)])'''),
])
sub('listen.py',[
('''  声音：开头结尾要安静，没有爆音、长停顿，长度正常。不过关的换 1～N 号种子（默认 3）重录，第一个过关的采用，记在 alt_seeds。
''','''  声音：开头结尾要安静，没有爆音、长停顿，长度正常。不过关的换 1～N 号种子（默认 3）重录，再不行就用另一句引子录（L0～L3），第一个过关的采用，记在 alt_seeds。
'''),
('''def sound(path, word, text):
''','''def sound(path, word, text, ps):
'''),
('''    if word and (j - i) <= 5 and 3 <= k - j < 60: m["blip"] = round(float((k - j) * 0.01), 2)         # a short sound on its own before the word
    letters = len(re.sub(r"[^A-Za-z0-9]", "", text)); per =''','''    if word and (j - i) <= 5 and 3 <= k - j < 60:                                                         # a short sound on its own before the word
        f = np.abs(np.fft.rfft(a[max(0, i - 4) * 240:k * 240])) ** 2; low = f[:int(len(f) * 500 / 12000)].sum() / f.sum()
        if not (re.match(r"\\W*[bdɡʤ]", ps) and low > 0.8): m["blip"] = round(float((k - j) * 0.01), 2)       # the soft hum before b, d, g is part of the sound
    letters = max(len(re.sub(r"[^A-Za-z0-9]", "", text)), sum(len(phon.symbols(x)) for x in ps.split())); per ='''),
('''m, bad = sound(path, word, it["text"])''','''m, bad = sound(path, word, it["text"], it["ps"])'''),
('''phon.compare(path, it["ps"]); df''','''phon.compare(path, it["ps"], word); df'''),
('''for n in range(1, SEEDS + 1):
    todo = [k for k, r in res.items() if not r["ok"]]
''','''for n in [*range(1, SEEDS + 1), "L0", "L1", "L2", "L3"]:
    todo = [k for k, r in res.items() if not r["ok"] and (r["by"] != "phones" or r["bad"] or n in (1, 2, 3)) and (n in range(1, SEEDS + 1) or len(r["ps"]) < 400)]
'''),
])
