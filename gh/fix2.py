D='/home/user/tutorialwebsite/tools/tts/'
def ed(f,L):
    s=open(D+f,encoding='utf8').read()
    for a,b in L:
        assert s.count(a)==1,(f,a[:70],s.count(a)); s=s.replace(a,b)
    open(D+f,'w',encoding='utf8').write(s)
ed('gen_audio.py',[
('''def speech_text_sentence(en):
    s = say_abbr(en)
''','''TONES = str.maketrans("āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ", "aaaaeeeeiiiioooouuuuvvvv")
def speech_text_sentence(en):
    s = re.sub(r"-{2,}", "–", en)                                             # 2:00 p.m. -- 5:00 p.m.
    s = re.sub(r"^\\s*\\d+\\.\\s*_{2,}\\s+(?=[A-Z].*\\.\\s*$)", "", s)               # "41. ______ Taking action ... families.": a whole sentence follows the blank
    s = re.sub(r"\\b1/70 of\\b", "one seventieth of", s)
    s = re.sub(r"\\bShenzhou-(?=\\d)", "Shenzhou ", s)
    s = re.sub(r"(?<=[a-z]{2})\\((?=[A-Za-z0-9]{2})", " (", s)                  # Liu Yuxi(772-842)
    s = re.sub(r"(\\d) mins?\\b\\.?", r"\\1 minutes", s)
    s = re.sub(r"\\bRd\\.(?=\\s+[A-Z])", "Road,", s)
    s = say_abbr(s)
'''),
('[•●▪◆★☆☁✓✔►▶■□◇※☑☐♡▲△⚠☀✕*]+", " ", s)','(?:[•●▪◆★☆☁☕✓✔►▶■□◇※☑☐♡▲△⚠☀✕*]|√(?!\\s*\\d))+", " ", s)'),
('''re.sub(r"\\ba\\(n\\)\\s+(?=([A-Za-z]))"''','''re.sub(r"\\ba ?\\((?:an|n)\\)\\s+(?=([A-Za-z]))"'''),
('''FULL_FORMS = {''','''PAIRS = [("for one thing", "for another"), ("on the one hand", "on the other hand"), ("at some times", "at other times"), ("some", "others"),
         ("one", "the other"), ("the more", "the more")]                      # one ... the other ...: only the fixed words are read
FULL_FORMS = {'''),
('''    if s.count("+") == 1:   ''','''    for a, b in PAIRS:
        s = re.sub(rf"^{a} ?(?:\\.{{2,}}|…+)\\s*,?\\s*{b}(?:\\s*(?:\\.{{2,}}|…+))?$", f"{a}, {b}", s)
    s = re.sub(r"\\bNo\\.\\s*(?=\\d)", "number ", s)
    s = re.sub(r"^cm\\.?$", "centimeter", s)
    if s.count("+") == 1:   '''),
('''re.search(r"\\.{2,}", w) and re.search(r"\\b(about|of|as|into|from|to|for|with|at|in|on|out of)$", s):''',
 '''re.search(r"\\.{2,}|…", w) and re.search(r"\\b(about|of|as|into|from|to|for|with|at|in|out of)$|^(?:spend|focus) .* on$", s):   # but: leave ... on, from ... on'''),
('''        pin = {id(t): pin_of(t.text) for t in words if cap(t) or t.text in LOWER_PINYIN}
''','''        pin = {id(t): pin_of(t.text) for t in words if cap(t) or t.text in LOWER_PINYIN}
        base = lambda t: re.sub(r"['’]s$", "", t.text.lower())
'''),
('''            if t.text.lower() in readings.NAMES: ''','''            if base(t) in readings.NAMES:                # Xu's'''),
('''        for t in words:                                  # Ms without''','''        for i, t in enumerate(toks):
            m = re.sub(r"[^a-z]", "", (t.text or "").lower().translate(TONES))
            if (t.text or "").lower() != (t.text or "").lower().translate(TONES) and (t.text or "") in TONED:   # nǐ hǎo, míng tiān jiàn
                t.phonemes = pinyin_phonemes(m); mark.add(id(t))
            if t.text == "No." and not re.match(r"\\d", (toks[i + 1].text or "") if i + 1 < len(toks) else ""):   # "No. We will go to a farm.": not "number"
                t.phonemes = "nˈO."; mark.add(id(t))
        for t in words:                                  # Ms without'''),
('from pinyin import pinyin_phonemes, SURNAMES, LOWER_PINYIN, SAY as SAY_NAMES','from pinyin import pinyin_phonemes, SURNAMES, LOWER_PINYIN, TONED, SAY as SAY_NAMES'),
])
ed('pinyin.py',[
('''menlo""".split())''','''menlo amanda dana luca alia timo sheibani juliane""".split())'''),
('''zi fu wang ceng""".split())''','''zi fu wang ceng kuaiban mantou pindou pingshu xiangsheng xiao tongcao tongtuo dizi baozi ren""".split())
# pinyin with tone marks, as written in the papers
TONED = set("chī nǐ fàn míng miàn bāo wǒ hǎo tiān jiàn".split())'''),
])
ed('readings.py',[
('''    "coff": "sˌiˌOˌɛfˈɛf", ''','''    "amanda": "əmˈændə", "dana": "dˈAnə", "luca": "lˈukə", "alia": "ˈɑliə", "timo": "tˈimO", "sheibani": "ʃAbˈɑni", "juliane": "ʤˌuliˈæn",
    "koepcke": "kˈɛpkə", "kail": "kˈAl", "paige": "pˈAʤ", "chenault": "ʃənˈO", "goghs": "ɡˈOz", "goines": "ɡˈYnz", "jaya": "ʤˈIə",
    "douglas": "dˈʌɡləs", "lucas": "lˈukəs", "maría": "məɹˈiə", "hofstadter": "hˈɔfstˌætəɹ", "contreras-franco": "kəntɹˌɛɹəsfɹˈæŋkO",
    "asics": "ˈæsɪks", "palmolive": "pˌɑmˈɑlɪv", "iimedia": "ˌIˌImˈidiə", "culturalshow": "kˈʌlʧəɹəlʃˌO", "ultraman": "ˈʌltɹəmˌæn",
    "affects": "əfˈɛkts", "disguise": "dɪsɡˈIz", "typed": "tˈIpt", "vera": "vˈɛɹə", "sooooo": "sˈO", "18th": "ˌAtˈinθ",
    "first-degree": "fˌɜɹstdəɡɹˈi", "third-degree": "θˌɜɹddəɡɹˈi", "luoyang": "lwˌɔjˈɑŋ", "yantai": "jˌɛntˈI", "lingling": "lˌiŋlˈiŋ",
    "xinjiang": "ʃˌinʤjˈɑŋ", "hutong": "hˌutˈʊŋ", "hutongs": "hˌutˈʊŋz",
    "coff": "sˌiˌOˌɛfˈɛf", '''),
('''record refresh refuse reuse".split()}''','''record refresh refuse reuse".split()}
DEFAULT["excuse"] = "n"'''),
('''    # read: past where''','''    ("FIRST *AID* FOR", "ˈAd"), ("*Live* Streaming", "lˈIv"), ("*live* streaming", "lˈIv"), ("listen to music, *use* earphones", "jˈuz"),
    ("the wind *read* your", "ɹˈid"), ("When we *read* about characters", "ɹˈid"),
    ("such hard things until I *read* If", "ɹˈɛd"), ("since I *read* that book", "ɹˈɛd"), ("when I *read* the end of the story", "ɹˈɛd"),
    ("I *read* a science book and a storybook", "ɹˈɛd"), ("We *read* the story of this idiom before", "ɹˈɛd"),
    ("I *read* a book about life at university", "ɹˈɛd"), ("I *read* three books during the winter", "ɹˈɛd"),
    # read: past where'''),
('''"then both all secretly carefully actually"''','''"then both all secretly carefully actually hardly recently"''') if False else ('''"then both all secretly carefully actually".split())''','''"then both all secretly carefully actually hardly recently".split())'''),
])
