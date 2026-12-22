D='/home/user/tutorialwebsite/tools/tts/'
p=D+'gen_audio.py';s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:70],s.count(a));s=s.replace(a,b)
# --- sentences
r('''    s = re.sub(r"\\bShenzhou-(?=\\d)", "Shenzhou ", s)
''','''    s = re.sub(r"\\bShenzhou-(?=\\d)", "Shenzhou ", s)
    s = re.sub(r"\\s*·\\s*", ". ", re.sub(r"^\\s*·\\s*", "", s)) if "·" in s else s   # "Passage A · Title": a pause between the two
    s = re.sub(r"(?<=[A-Za-z])\\s*>\\s*(?=[A-Z])", ", ", s)                      # Home > China > Culture
    s = re.sub(r"\\bAI-(?=[a-z])", "AI ", s)                                   # AI-powered: both letters stressed
''')
# --- words
r('''    for a, b in PAIRS:
        s = re.sub(rf"^{a} ?''','''    s = re.sub(r"^['’]d like to do\\s*=\\s*(?=would like to do)", "", s)
    s = re.sub(r"^(?:\\.{2,}|…+)\\s*-(?=year-old)", "", s)
    s = re.sub(r"(?<=[A-Za-z.…])\\s*=\\s*(?=[A-Za-z])", ", ", s)                 # buy sb sth = buy sth for sb
    s = re.sub(r"\\bAI-(?=[a-z])", "AI ", s)
    for a, b in PAIRS:
        s = re.sub(rf"^{a} ?''')
# --- phonemes
r('''        for t in words:                                  # Ms without a dot: /mɪz/, not "M S"
''','''        for t in toks:                                   # cotton, forgotten: from "tn" the voice drops the n ("cot"); "tᵊn" is complete
            t.phonemes = re.sub(r"(?<=t)n(?=z?$)", "ᵊn", t.phonemes) if t.phonemes else t.phonemes
        for i, t in enumerate(toks):                     # Passage A, Plan A, "confuse A with B": the letter, not the article
            if t.text == "A" and ((i and toks[i - 1].text in LETTER_AFTER) or any(x.text == "B" for x in toks[i + 1:i + 5]) or (i == 0 and len(toks) > 1 and toks[1].text == ".")):
                t.phonemes = "ˈA"
        for t in words:                                  # Ms without a dot: /mɪz/, not "M S"
''')
r('''    LEAD = "Now, listen to this one."''','''    def alone(toks):
        """A word or phrase read on its own needs a stressed syllable: in "than." or "get up." the library stresses nothing (weak forms are for sentences)."""
        ws = [t for t in toks if t.phonemes and re.search(r"[A-Za-zæɑɔəɐʌɛɪʊ]", t.phonemes)]
        if not ws or any("ˈ" in t.phonemes for t in ws):
            return
        def hit(t):
            q = STRONG.get(t.phonemes, t.phonemes)
            t.phonemes = q if "ˈ" in q else q.replace("ˌ", "ˈ", 1) if "ˌ" in q else re.sub(r"([AIOWYiuæɑɔəɐʌɛɪʊɜ])", r"ˈ\\1", q, count=1)
        half = [t for t in ws if "ˌ" in t.phonemes and t.text != "I"]
        if len(ws) == 1: hit(ws[0])
        elif [t.text.lower() for t in ws[1:2]] == ["and"] and len(half) > 1: [hit(t) for t in half]   # ups and downs
        elif half: hit(half[-1])
        else: hit(next((t for t in reversed(ws) if t.text.lower() in ("get", "got", "been", "gone", "have")), ws[-1]))   # have to, get it; as for, be from

    LEAD = "Now, listen to this one."''')
r('''        toks = phonemize(LEAD + " " + text)
        return toks, toks[lead_n:]''','''        toks = phonemize(LEAD + " " + text)
        k = next((i for i, t in enumerate(toks[:lead_n]) if t.text == "one."), None)
        if k is not None:                          # "one. car.": spaCy sometimes takes "one." for an abbreviation, which would swallow the word
            head = phonemize(LEAD); head[-1].whitespace = toks[k].whitespace; toks = head + toks[k + 1:]
        return toks, toks[lead_n:]''')
r('''            ps = " ".join(t.phonemes or "" for t in toks_w)
''','''            alone(toks_w)
            ps = " ".join(t.phonemes or "" for t in toks_w)
            if not re.search(r"[A-Za-zæɑɔəɐʌɛɪʊ]", ps):
                raise RuntimeError(f"no phonemes for {w!r}")
''')
r('''ARTICLES = {"a", "an", "the"}
''','''ARTICLES = {"a", "an", "the"}
LETTER_AFTER = set("Passage Text Plan Part Group Class Section Level Option Vitamin Type Building".split())
STRONG = {"ðən": "ðˈæn", "ɐn": "ˈæn", "ɐ": "ˈA", "ðə": "ðˈʌ"}                  # forms used when the word stands alone
''')
open(p,'w',encoding='utf8').write(s)
p=D+'readings.py';s=open(p,encoding='utf8').read()
r('''    "coff": "sˌiˌ''','''    "photo": "fˈOTˌO", "photos": "fˈOTˌOz",                                    # "fˈOTO" loses its last vowel ("foe")
    "coff": "sˌiˌ''')
open(p,'w',encoding='utf8').write(s)
