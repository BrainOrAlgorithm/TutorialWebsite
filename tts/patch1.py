import re
p='/home/user/tutorialwebsite/tools/tts/gen_audio.py'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
# ---------- word keys
rep('''    return k[:80]

def pos_class(pos):''','''    return k[:80]

def word_key(w):
    """File key of a word/phrase. Only plain lower-case words ("learn from") use the bare slug; anything else
    ("learn ... from ...", "How often?", "it's") adds a hash of the exact entry, so that two entries that are read
    differently can never share one file (README §9)."""
    n = norm_sentence(w)
    return word_slug(n) if re.fullmatch(r"[a-z0-9]+(?: [a-z0-9]+)*", n) else word_slug(n) + "~" + fnv8(n)

def pos_class(pos):''')
rep('            slug = word_slug(w)\n','            slug = word_key(w)\n')
# ---------- numbers
rep('TENS = "_ _ twenty thirty forty fifty".split()\ndef n2w(n):\n    if n < 20:','TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()\ndef n2w(n):\n    if n < 20:')
rep('''    if h > 23 or mm > 59:
        return m.group(0)
''','''    if h > 23 or mm > 59:
        return m.group(0)
    if h > 12 and not ap:                                                     # 14:00 -> two p.m.
        h, ap = h - 12, "p.m."
''')
rep('''UNITS = {"km":''','''def year_words(n):
    """960 -> nine sixty, 907 -> nine oh seven, 1279 -> twelve seventy-nine"""
    h, r = divmod(int(n), 100)
    return n2w(h) + (" hundred" if r == 0 else " oh " + ONES[r] if r < 10 else " " + n2w(r))
ORDINAL = {1: "st", 2: "nd", 3: "rd", 21: "st", 22: "nd", 23: "rd", 31: "st"}
MONTH_NAMES = "January February March April May June July August September October November December".split()
def say_date(m):                                                              # 2012-9-10 -> September 10th, 2012
    y, mo, d = (int(x) for x in m.groups())
    if not (1 <= mo <= 12 and 1 <= d <= 31):
        return m.group(0)
    return f"{MONTH_NAMES[mo - 1]} {d}{ORDINAL.get(d, 'th')}, {y}"
def say_life_years(m):                                                        # (960-1279), (701-762): years, not a phone number
    a, b = int(m.group(1)), int(m.group(2))
    return f"({year_words(a)} to {year_words(b)})" if 200 <= a < b < 2000 else m.group(0)
ROMAN = {"I": 1, "II": 2, "III": 3, "IV": 4, "V": 5, "VI": 6, "VII": 7, "VIII": 8, "IX": 9, "X": 10, "XI": 11, "XII": 12, "XIII": 13,
         "XIV": 14, "XV": 15, "XVI": 16, "XVII": 17, "XVIII": 18, "XIX": 19, "XX": 20, "XXI": 21, "XXII": 22, "XXIII": 23, "XXIV": 24, "XXV": 25}
UNITS = {"km":''')
rep('''r"(?i)(call|phone|tel|hotline|number|at)\\W*$"''','''r"(?i)(call|phone|tel|hotline|number|sign up|at)\\W*$"''')
rep('''    return i + ("." + d if d else "") + " yuan"''','''    return (f"{int(i):,}" if len(i) > 3 else i) + ("." + d if d else "") + " yuan"''')
# ---------- sentences
rep('''    s = re.sub(r"\\s*[（(][^()（）]*[" + CJK + r"][^()（）]*[)）]", "", s)   # (参与者) glosses
    s = SPECIAL_S.get(s.strip(), s)
    s = re.sub(r"【([^】]*)】", r"\\1.", s)
''','''    s = re.sub(r"[（(]([A-Z][A-Za-z]+(?: [A-Z][A-Za-z]+)*)[,，;；]?\\s*[" + CJK + r"]+[)）]", r"(\\1)", s)   # (BCI脑机接口): keep the English
    s = re.sub(r"\\s*[（(][^()（）]*[" + CJK + r"][^()（）]*[)）](?=([A-Za-z0-9])?)", lambda m: " " if m.group(1) else "", s)   # (参与者) glosses
    s = SPECIAL_S.get(s.strip(), s)
    s = re.sub(r"【([^】]*)】(?=(\\w)?)", lambda m: m.group(1) + (". " if m.group(2) else "."), s)
    s = re.sub(r"(\\d)\\s*[aA]\\.?[mM]\\b\\.?", r"\\1 a.m.", s)                       # 8 am, 10:00 AM, 9 A.M.
    s = re.sub(r"(\\d)\\s*[pP]\\.?[mM]\\b\\.?", r"\\1 p.m.", s)
    s = re.sub(r"\\b(JOIN|CONTACT|ABOUT|FOLLOW|CALL|HELP|VISIT|WITH) US\\b", lambda m: m.group(1).capitalize() + " us", s)   # not "U S"
    s = re.sub(r"\\b(Shenzhou|Tiangong|War|Chart|Part|Unit|Chapter|Type|Phase) ([IVX]+)\\b",
               lambda m: m.group(1) + " " + (n2w(ROMAN[m.group(2)]) if m.group(2) in ROMAN else m.group(2)), s)   # Shenzhou XXI
    s = re.sub(r"\\betc\\.(?=\\s+[A-Z])", "etcetera.", s)                      # keep the sentence break
    s = re.sub(r"\\bN[oO]\\.\\s*(?=\\d)", "number ", s)                          # No.3 High School
    s = re.sub(r"\\b((?:19|20)\\d\\d)-(\\d{1,2})-(\\d{1,2})\\b", say_date, s)
    s = re.sub(r"\\b(\\d{1,2})-(\\d{1,2})-(\\d{1,2})\\b", lambda m: " ".join(n2w(int(x)) for x in m.groups()), s)   # the 20-20-20 rule
    s = re.sub(r"\\((\\d{3,4})\\s*[-–—]\\s*(\\d{3,4})\\)", say_life_years, s)
    s = re.sub(r"\\b(\\d{3}) BC\\b", lambda m: year_words(m.group(1)) + " BC", s)
    s = re.sub(r"\\bAD (\\d{3})\\b", lambda m: "AD " + year_words(m.group(1)), s)
    s = re.sub(r"\\b(BC|AD)\\s*[-–—]\\s*(?=AD|\\d)", r"\\1 to ", s)
    s = re.sub(r"\\b\\d{3}(?:/\\d{3}){2,}\\b", lambda m: ", ".join(say_digits(x) for x in m.group(0).split("/")), s)   # 109/244/153
    s = re.sub(r"(\\d(?:st|nd|rd|th))\\s*[-–—]\\s*(?=\\d|[A-Z][a-z]+ \\d)", r"\\1 to ", s)   # August 17th - 20th
    s = re.sub(r"(\\d{1,2}:\\d\\d(?:\\s*[ap]\\.m\\.)?|\\d\\s*[ap]\\.m\\.)\\s*[-–—~]\\s*(?=\\d)", r"\\1 to ", s)   # 9:00 a.m.–12:00 p.m., 2:00 - 3:30 p.m.
    s = re.sub(r"\\b(\\d{1,2}):00 to (?=\\d{1,2}:\\d\\d\\s*[ap]\\.m\\.)", lambda m: n2w(int(m.group(1))) + " to ", s)   # ten to eleven thirty a.m.
''')
rep('''lambda m: say_digits(m.group(0)), s)     # 87652190
''','''lambda m: say_digits(m.group(0)), s)     # 87652190
    s = re.sub(r"(?<![\\d.,:\\-])0\\d{2,}(?![\\d-]|[.,:]\\d)", lambda m: say_digits(m.group(0)), s)   # "0531 Teen Maker"
''')
rep('''    s = re.sub(r"\\s+/\\s*|\\s*/\\s+", ", ", s)                                 # Magic show / Face painting
''','''    s = re.sub(r"(?<=[a-z])/(?=person\\b)", " per ", s)                       # 17.1 teaspoons/person
    s = re.sub(r"\\b(Sir)/(Madam)\\b", r"\\1 or \\2", s)
    s = re.sub(r"\\s+/\\s*|\\s*/\\s+", ", ", s)                                 # Magic show / Face painting
    s = re.sub(r"(?<=[A-Za-z])/(?=[A-Za-z])", ", ", s)                        # (read/clean)
''')
rep('''    s = numbers_units(s)
    s = re.sub(r"\\s*[—–]\\s*", ", ", s)
''','''    s = re.sub(r"(?<![\\w.)\\-–])[-−–](?=\\d)", "minus ", s)                   # -20°C
    s = numbers_units(s)
    s = re.sub(r"\\s*[—–]\\s*", ", ", s)
''')
# ---------- words
rep('''    s = re.sub(r"\\s*\\+\\s*(n|v|adj|adv|doing|to do)\\.?\\s*$", "", s)              # call sb + n.
''','''    if s.count("+") == 1:                                                     # "what a + adj. + n." keeps every slot
        s = re.sub(r"\\s*\\+\\s*(n|v|adj|adv|doing|to do)\\.?\\s*$", "", s)          # call sb + n.
    s = s.replace("…", "...")
    s = re.sub(r"(?<=[A-Za-z])\\.{2,}(?=[A-Za-z\\s]|$)", " ...", s)               # turn...into... -> turn ... into ...
    s = re.sub(r"(?<!\\.)\\.{2,}(?=[A-Za-z])", "... ", s)
''')
rep('''    s = re.sub(r"\\badj\\.", "adjective", s)
    s = re.sub(r"\\badv\\.", "adverb", s)
''','''    s = re.sub(r"\\badj\\b\\.?", "adjective", s)
    s = re.sub(r"\\badv\\b\\.?", "adverb", s)
''')
# ---------- debug: dump tokens
rep('''                print(line, "->", " ".join((t.phonemes or "") for t in phonemize(speech_text_sentence(line))))
''','''                if os.environ["PS_TEST"] == "tokens":               # input: finished speech text; output: every token
                    print(json.dumps([[t.text, t.phonemes, t.tag] for t in phonemize(line)], ensure_ascii=False)); continue
                print(line, "->", " ".join((t.phonemes or "") for t in phonemize(speech_text_sentence(line))))
''')
open(p,'w',encoding='utf-8').write(s)
