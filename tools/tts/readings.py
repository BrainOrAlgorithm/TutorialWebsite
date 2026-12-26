"""Readings that the G2P library gets wrong, checked by hand against CMUdict and the papers (README §11-12).

SAY      one word, always read this way (a following 's is added automatically)
ALONE    the same, but only when the word is read on its own (word files), not inside a sentence
NAMES    surnames read as pinyin even when they stand alone ("Peng believes ...")
DEFAULT  which sense the bare word file has when an entry carries no part of speech ("refuse 拒绝" is the verb)
CONTEXT  one word in one sentence: (text with the word between * *, phonemes)
"""
import re

SAY = {
    "breathed": "bɹˈiðd", "catch": "kˈæʧ", "catches": "kˈæʧᵻz", "catching": "kˈæʧɪŋ", "dives": "dˈIvz", "massage": "məsˈɑʒ",
    "massaged": "məsˈɑʒd", "massaging": "məsˈɑʒɪŋ", "mobile": "mˈObᵊl", "mouths": "mˈWðz", "obstacle": "ˈɑbstəkᵊl",
    "obstacles": "ˈɑbstəkᵊlz", "installation": "ˌɪnstəlˈAʃən", "stomachs": "stˈʌməks", "wanting": "wˈɑntɪŋ", "immortal": "ɪmˈɔɹTᵊl",
    "bethune": "bəθjˈun", "isabelle": "ˈɪzəbˌɛl", "karen": "kˈɛɹən", "lena": "lˈinə", "mahoney": "məhˈOni", "maria": "məɹˈiə",
    "phyllis": "fˈɪlɪs", "provine": "pɹOvˈIn", "pulitzer": "pˈʊlɪtsəɹ", "dion": "dˈiˌɑn", "burnett": "bəɹnˈɛt", "rowling": "ɹˈOlɪŋ",
    "tali": "tˈɑli", "pucs": "pˈʌks", "babymassage": "bˌAbiməsˈɑʒ", "diyeasy": "dˌiˌIwˈIˈizi", "clubozcf": "klˈʌbˌOzˌisˌiˈɛf",
    "ginkgohill": "ɡˈɪŋkOhˌɪl", "elderlycenter": "ˈɛldəɹlisˌɛntəɹ",
    "fujian": "fˌuʤjˈɛn", "dalian": "dˌɑljˈɛn", "shenzhen": "ʃˌɛnʤˈɛn", "yaming": "jˌɑmˈiŋ", "daming": "dˌɑmˈiŋ", "daxing": "dˌɑʃˈiŋ",
    "puning": "pˌunˈiŋ", "anna": "ˈænə", "clara": "klˈɛɹə", "tours": "tˈʊɹz", "jarrod": "ʤˈæɹəd", "unnoticed": "ˌʌnnˈOTᵻst",
    "amanda": "əmˈændə", "dana": "dˈAnə", "luca": "lˈukə", "alia": "ˈɑliə", "timo": "tˈimO", "sheibani": "ʃAbˈɑni", "juliane": "ʤˌuliˈæn",
    "koepcke": "kˈɛpkə", "kail": "kˈAl", "paige": "pˈAʤ", "chenault": "ʃənˈO", "goghs": "ɡˈOz", "goines": "ɡˈYnz", "jaya": "ʤˈIə",
    "douglas": "dˈʌɡləs", "lucas": "lˈukəs", "maría": "məɹˈiə", "hofstadter": "hˈɔfstˌætəɹ", "contreras-franco": "kəntɹˌɛɹəsfɹˈæŋkO",
    "asics": "ˈæsɪks", "palmolive": "pˌɑmˈɑlɪv", "iimedia": "ˌIˌImˈidiə", "culturalshow": "kˈʌlʧəɹəlʃˌO", "ultraman": "ˈʌltɹəmˌæn",
    "affects": "əfˈɛkts", "disguise": "dɪsɡˈIz", "typed": "tˈIpt", "vera": "vˈɛɹə", "sooooo": "sˈO", "18th": "ˌAtˈinθ",
    "first-degree": "fˌɜɹstdəɡɹˈi", "third-degree": "θˌɜɹddəɡɹˈi", "luoyang": "lwˌɔjˈɑŋ", "yantai": "jˌɛntˈI", "lingling": "lˌiŋlˈiŋ",
    "xinjiang": "ʃˌinʤjˈɑŋ", "ren": "ɹˈən", "hutong": "hˌutˈʊŋ", "hutongs": "hˌutˈʊŋz",
    "dandelion": "dˈændəlˌIən", "dandelions": "dˈændəlˌIənz",
    "drawing": "dɹˈɔɪŋ", "drawings": "dɹˈɔɪŋz",                                # the dictionary glues ɔ + ɪ together ("droyng", one syllable)
    "athlete": "ˈæθlˌit", "athletes": "ˈæθlˌits", "athletic": "æθlˈɛTɪk", "athletics": "æθlˈɛTɪks", "simplest": "sˈɪmpləst", "toddler": "tˈɑdləɹ", "toddlers": "tˈɑdləɹz",
    "experiencing": "ɪkspˈɪɹiənsɪŋ", "ninety": "nˈInti", "deyang": "dəjˈɑŋ", "barry": "bˈæɹi", "carlos": "kˈɑɹlOs", "townsend": "tˈWnzənd", "westlake": "wˈɛstlˌAk", "birmingham": "bˈɜɹmɪŋəm",
    "photo": "fˈOTˌO", "photos": "fˈOTˌOz",                                    # "fˈOTO" loses its last vowel ("foe")
    "coff": "sˌiˌOˌɛfˈɛf",                                                    # initials of a festival, said letter by letter
    # second group of papers (2026-12-26): foreign names that look like pinyin, names the fallback guesses wrong, pinyin written in lower case
    "alana": "əlˈɑnə", "alina": "əlˈinə", "angela": "ˈænʤələ", "anita": "ənˈiTə", "ana": "ˈɑnə", "andi": "ˈændi", "cancun": "kænkˈun", "chan": "ʧˈæn", "denise": "dənˈis",
    "delene": "dəlˈin", "eiseman": "ˈIsmən", "eliza": "əlˈIzə", "juan": "wˈɑn", "kamila": "kəmˈilə", "lia": "lˈiə", "malala": "məlˈɑlə", "megan": "mˈAɡən", "mimi": "mˈimi",
    "mufasa": "mufˈɑsə", "natalie": "nˈæTəli", "pamela": "pˈæmələ", "rita": "ɹˈiTə", "ruben": "ɹˈubən", "sasha": "sˈɑʃə", "shigeru": "ʃˌiɡˈɛɹu", "temi": "tˈɛmi", "yuzuru": "jˈuzuɹˌu",
    "gianna": "ʤiˈɑnə", "moana": "mOˈɑnə", "yousafzai": "jˌusəfzˈI", "isao": "isˈW", "clerici": "klˈɛɹɪsi", "gilovich": "ɡˈɪləvɪʧ", "miailhe": "miˈI", "liivand": "lˈivænd",
    "guus": "ɡˈus", "guus'": "ɡˈusᵻz", "museo": "mjuzˈAO", "vacaciones": "vˌɑkɑsiˈOnAs", "ehab": "ihˈɑb", "sonian": "sˈOniən", "sonia": "sˈOnjə", "solveig": "sˈOlvAɡ",
    "mauritshuis": "mˈWɹɪtshˌWs", "hampden": "hˈæmdən", "negar": "nɛɡˈɑɹ", "roro": "ɹˈOɹO", "castronuovo": "kˌæstɹOnwˈOvO", "furano": "fuɹˈɑnO", "shimoyama": "ʃˌimOjˈɑmə",
    "sanno": "sˈɑnO", "saputra": "səpˈutɹə", "valorie": "vˈæləɹi", "turpan": "tˈʊɹpˌɑn", "nyingchi": "nˈiŋʧi", "uygur": "wˈiɡʊɹ", "jerusa": "ʤəɹˈusə", "rasha": "ɹˈɑʃə",
    "zambales": "zɑmbˈɑlAs", "cristales": "kɹɪstˈɑlAs", "cristales'": "kɹɪstˈɑlAs", "raden": "ɹˈɑdən", "cahya": "ʧˈɑjə", "zsolt": "ʒˈOlt", "oleifera": "Olˈɪfəɹə",
    "intrapersonal": "ˌɪntɹəpˈɜɹsənᵊl", "influencer": "ˈɪnflˌuənsəɹ", "deliveryman": "dᵻlˈɪvəɹimˌæn", "deliverymen": "dᵻlˈɪvəɹimˌɛn", "amusic": "Amjˈuzɪk", "amusics": "Amjˈuzɪks",
    "crooked": "kɹˈʊkᵻd", "raced": "ɹˈAst", "wholly": "hˈOli", "rebounded": "ɹᵻbˈWndᵻd", "rebound": "ɹᵻbˈWnd", "redraft": "ɹˌidɹˈæft", "constr": "kənstɹˈʌkʃən", "easy-to-use": "ˈizitəjˈuz", "government-issued": "ɡˈʌvəɹnməntˌɪʃud", "ecoco": "ikˈOkO",
    "mckinlock": "mᵻkˈɪnlɑk", "grlswirl": "ɡˈɜɹl swˈɜɹl", "nutri-grade": "njˈutɹiɡɹˌAd", "hannah": "hˈænə", "kids'": "kˈɪdz",
    "xiangqi": "ʃjˌɑŋʧˈi", "xizhimenwai": "ʃˌiʤˌɜɹmˌənwˈI", "xiaoyuansouti": "ʃjˌWjwˌɛnsˌOtˈi", "huabobo": "hwˌɑbˌɔbˈɔ", "huagudeng": "hwˌɑɡˌudˈəŋ", "guzi": "ɡˌudzˈə",
    "daxia": "dˌɑʃjˈɑ", "kuaizi": "kwˌIdzˈə", "youxuan": "jˌOʃwˈɛn", "tianmo": "tjˌɛnmˈɔ", "yuanbao": "jwˌɛnbˈW", "quyi": "ʧjˌujˈi", "hanfu": "hˌɑnfˈu", "hongbao": "hˌʊŋbˈW",
    "tangyuan": "tˌɑŋjwˈɛn", "shuai": "ʃwˈI", "guqin": "ɡˌuʧˈin", "zhongshan": "ʤˌʊŋʃˈɑn", "jiaxing": "ʤjˌɑʃˈiŋ", "liaoning": "ljˌWnˈiŋ", "nanning": "nˌɑnnˈiŋ",
    "dianping": "djˌɛnpˈiŋ", "xuelong": "ʃwˌɛlˈʊŋ", "dongfanghong": "dˌʊŋfˌɑŋhˈʊŋ",
    # names the phoneme check cannot catch (2026-12-26): the wrong sound was made exactly as asked for
    "beth": "bˈɛθ", "los": "lˌɔs", "angeles": "ˈænʤələs", "siegel": "sˈiɡᵊl", "jerome": "ʤəɹˈOm", "hwang": "hwˈɑŋ", "jama": "ʤˈæmə", "gould": "ɡˈuld", "eileen": "Ilˈin", "coleen": "kɑlˈin", "delphine": "dɛlfˈin", "dutkiewicz": "dˈʌtkəvɪʧ", "balanchine": "bˈælənʧˌin", "biscayne": "bɪskˈAn",
    "johannes": "jOhˈɑnəs", "karin": "kˈæɹɪn", "kiki": "kˈiki", "kitt": "kˈɪt", "lech": "lˈɛk", "louisa": "luˈizə", "luisa": "luˈisə", "magdalene": "mˈæɡdəlˌin", "martine": "mɑɹtˈin", "macdonald": "məkdˈɑnᵊld", "nicolas": "nˈɪkələs", "palacio": "pəlˈɑsiO", "reif": "ɹˈIf", "schulz": "ʃˈʊlts",
    "schrager": "ʃɹˈAɡəɹ", "staten": "stˈætᵊn", "takeuchi": "tˌɑkAˈuʧi", "tobin": "tˈObɪn", "triomphe": "tɹiˈɔmf", "suntory": "sˈʌntɔɹi", "wong": "wˈɔŋ", "zara": "zˈɑɹə", "subic": "sˈubɪk", "fallon": "fˈælən", "vinke": "vˈɪŋkə", "muntang": "mˈuntɑŋ", "goenarto": "ɡunˈɑɹtO", "danning": "dˌɑnnˈiŋ",
    "strangeworlds": "stɹˈAnʤwˌɜɹldz", "busabout": "bˈʌsəbˌWt", "honesly": "ˈɑnəsli", "sabalenka": "sˌæbəlˈɛŋkə", "balestier": "bˌælɪstˈɪɹ", "malee": "mɑlˈi", "xizang": "ʃˌidzˈɑŋ", "st.": "sˌAnt",
}
# a single word read on its own: a clear t instead of the quick American one (liter / leader sound the same otherwise)
ALONE = {"alternate": "ˈɔltəɹnˌAt", "export": "ɪkspˈɔɹt", "coating": "kˈOtɪŋ", "liter": "lˈitəɹ", "putting": "pˈʊttɪŋ", "petal": "pˈɛtᵊl", "seating": "sˈitɪŋ", "thinks": "θˈiŋks",
         "neither": "nˈiːðəɹ", "environmental": "ɪnvˌIɹᵊnmˈɛntᵊl", "four-thousandths": "fˌɔɹθˈWzəndθs", "tang-style": "tˈæŋ stˈIl", "perfume": "pˈɜɹfjˌum"}
NAMES = set("yi xu yue tan gui han jin peng tang yang yin fang luo".split())
DEFAULT = {w: "v" for w in "compress decrease impress invite overcharge recall record refresh refuse reject reuse".split()}
DEFAULT["excuse"] = "n"

CONTEXT = [
    # sentences that failed the sound check with 24 seeds: a small word was swallowed or blurred, so it is asked for more clearly
    ("How *shall* we get there", "ʃəl"), ("Kevin: Sure, I'd love to. When and where *shall* we meet", "ʃəl"), ("Students at *his* school", "hˈɪz"), ("got off at *his* stop", "hˈɪz"),
    ("Also, *intrapersonal* communication helps", "ˌɪntɹʌpˈɜɹsənᵊl"), ("Simon: *Neither* of them", "nˈiːðəɹ"), ("Whenever the *borrower* finishes", "bˈɑɹOəɹ"),
    ("turn my *ME* TEAM", "mˈi"), ("into a *WE* TEAM", "wˈi"), ("Tang *Jun.*", "ʤjˈun."), ("Excuse me, *Sir.* Could", "sˌɜɹ."),
    ("holiday comes to a *close*", "klˈOz"), ("*close* unneeded browser tabs", "klˈOz"),
    ("species *live* in", "lˈɪv"), ("*live* something lives", "lˈɪv"), ("live something *lives*", "lˈIvz"),
    ("their *content* quality", "kˈɑntɛnt"), ("*contrast* A with", "kəntɹˈæst"), ("group *projects* much more", "pɹˈɑʤˌɛkts"),
    ("fully *reuses* rainwater", "ɹijˈuzᵻz"), ("production *increases*,", "ɪnkɹˈisᵻz"), ("*increase* by.", "ɪnkɹˈis"),
    ("*graduate* from", "ɡɹˈæʤəwˌAt"), ("*separate* A from", "sˈɛpəɹˌAt"),
    ("the fish *used* to swim", "jˈuzd"),                                    # the energy (that) the fish used, in order to swim
    ("FIRST *AID* FOR", "ˈAd"), ("*Live* Streaming", "lˈIv"), ("*live* streaming", "lˈIv"), ("listen to music, *use* earphones", "jˈuz"),
    ("the wind *read* your", "ɹˈid"), ("When we *read* about characters", "ɹˈid"),
    ("such hard things until I *read* If", "ɹˈɛd"), ("since I *read* that book", "ɹˈɛd"), ("when I *read* the end of the story", "ɹˈɛd"),
    ("I *read* a science book and a storybook", "ɹˈɛd"), ("We *read* the story of this idiom before", "ɹˈɛd"),
    ("I *read* a book about life at university", "ɹˈɛd"), ("I *read* three books during the winter", "ɹˈɛd"),
    # read: past where the rule below cannot see it
    ("most kids *read* books to kill time", "ɹˈɛd"), ("until they all *read* the last one", "ɹˈɛd"), ("I *read* it twice", "ɹˈɛd"),
    ("I just *read* the article", "ɹˈɛd"), ("I *read* my speech draft", "ɹˈɛd"),
    ("Snow *forests* are", "fˈɔɹəsts "),                                    # the extra blank keeps the plural s apart from "are"
    # weak words that were heard as another word ("in a school bag", "in the shop", "what I or an")
    ("not in *his* schoolbag", "hˌɪz"), ("in *this* shop is fresh", "ðˌɪs"), ("what *a* or an", "ˈA"), ("what a or *an*", "ˈæn"),
    # second group of papers (2026-12-26)
    ("more attention and *project* confidence", "pɹəʤˈɛkt"), ("healthier school *lives*", "lˈIvz"), ("Healthier School *Lives*", "lˈIvz"), ("Better *Lives*:", "lˈIvz"),
    ("make some money later,\" *Fan* said", "fˈɑn"), ("make money later,\" *Fan* said", "fˈɑn"), ("a brave one,\" *Fan* said", "fˈɑn"), ("a man called *Ban* from", "bˈɑn"), ("the proverb \"*Ban* Men", "bˈɑn"),
    ("hoping to make children *read* more", "ɹˈid"), ("listening to someone else *read* and", "ɹˈid"), ("they *read* the message", "ɹˈɛd"), ("heat it up, and then *read* the cracks", "ɹˈid"),
    ("stored in molten salt and *used* to produce", "jˈuzd"), ("animals are kept and *used* to make money", "jˈuzd"), ("*use* smartphones or computers", "jˈuz"), ("*use* electronics before bed", "jˈuz"),
    ("Qu *Yuan*", "jwˈɛn"), ("*Yuan* said", "jwˈɛn"), ("lost in China, *Yuan* has", "jwˈɛn"), ("A volunteer named *Sun* has", "swˈən"),
    ("in the paintings, *Shen* decided", "ʃˈən"), ("*Jing* Jing eleven", "ʤˈiŋ"), ("Jing *Jing* eleven", "ʤˈiŋ"),
    ("*dan* bing", "dˈɑn"), ("*da* wan cha", "dˈɑ"), ("*Invite* friends", "ɪnvˈIt"), ("happiness that *objects* provide", "ˈɑbʤəkts"),
]

BE = set("am is are was were be been being 'm 're 's get gets got getting gotten".split())
HAVE = set("have has had 've haven't hasn't hadn't having".split())
BASE = set("to will would can could shall should may might must do does did 'll 'd let let's please cannot don't doesn't didn't won't "
           "can't couldn't wouldn't shouldn't n't help or and".split())
SKIP = set("often usually always sometimes never also just only even ever once almost easily still already not n't really quickly "
           "then both all secretly carefully actually hardly recently".split())
PAST = set("yesterday last ago once".split())
PLURAL = set("i we you they".split())
READ, READ_PAST = "ɹˈid", "ɹˈɛd"

def is_have(w): return w in HAVE or w.endswith("'ve")
def is_be(w): return w in BE or w.endswith(("'m", "'re")) or w in ("isn't", "aren't", "wasn't", "weren't")
def is_base(w): return w in BASE or w.endswith("'ll")

def fix_read(toks, i):
    """read: /riːd/ or /red/?  Decided from the words around it, not from the tagger (which mixes them up)."""
    low = [(t.text or "").lower().replace("’", "'") for t in toks]
    j = i - 1
    while j >= 0 and low[j] in SKIP:
        j -= 1
    if j < 0 or not re.search(r"[a-z]", low[j]):                              # "Read the menu.", "First, read ...", "(read, clean)"
        return READ
    x, y = low[j], low[j - 1] if j else ""
    z = j - 1
    while z >= 0 and low[z] in SKIP:
        z -= 1
    if is_have(x) or is_be(x):
        return READ_PAST                                                     # have read, can only be read
    if x in ("and", "or"):                                                   # joined to an earlier verb: same tense as that verb
        past = any(t.tag in ("VBD",) for t in toks[:j])
        first = next((t.tag for t in toks[:j] if t.tag in ("VBD", "MD", "VB", "VBP", "VBZ", "TO")), "")
        return READ_PAST if past and first == "VBD" and "to" not in low[max(0, j - 6):j] else READ
    if is_base(x):
        return READ
    if x in PLURAL or x in ("he", "she", "it"):
        aux = low[z] if z >= 0 else ""
        if is_have(aux):                                                      # have you (ever) read
            return READ_PAST
        if is_base(aux) and aux not in ("and", "or", "to", "please"):                      # did you read
            return READ
    if x in ("a", "an", "the", "good", "great"):                             # a good read
        return READ
    if x in ("he", "she", "it") or toks[j].tag in ("NN", "NNP"):             # he read (the present would be "reads")
        return READ_PAST
    if x in ("me", "them", "us", "him", "her"):                              # help them read
        return READ
    clause = [t for t in toks if t.tag == "VBD" and t is not toks[i]]
    return READ_PAST if (set(low) & PAST) or (clause and "when" not in low[:i] and "every" not in low[:i]) else READ

def fix_used(toks, i):
    """used to: /juːst/ for "used to do" and "be/get used to (doing) sth"; /juːzd/ for "be used to do" (a tool is used to ...)."""
    low = [(t.text or "").lower().replace("’", "'") for t in toks]
    if low[i] == "use":
        return "jˈus" if {"did", "didn't"} & set(low[max(0, i - 4):i]) or low[max(0, i - 3):i] == ["the", "word", "."] and low[i + 2:i + 3] == ["do"] else None
    j = i - 1
    while j >= 0 and low[j] in SKIP | {"n't", "widely", "first"}:
        j -= 1
    aft = toks[i + 2] if i + 2 < len(toks) else None
    base = aft is not None and aft.tag in ("VB", "VBP") and not low[i + 2].endswith("ing")
    if j >= 0 and is_be(low[j]) and base and not low[j].startswith("g"):
        return "jˈuzd"
    return "jˈust"

def apply(text, toks):
    """Yields (token, phonemes) for every token whose reading depends on its sentence."""
    low = [(t.text or "").lower() for t in toks]
    for i, t in enumerate(toks):
        if low[i] == "read" and (t.phonemes or "") in (READ, READ_PAST):
            yield t, fix_read(toks, i)
        elif low[i] in ("used", "use") and low[i + 1:i + 2] == ["to"]:
            p = fix_used(toks, i)
            if p:
                yield t, p
    for pat, ps in CONTEXT:
        a, w, b = pat.split("*")
        k = text.find(a + w + b)
        while k >= 0:
            n = len(re.findall(r"(?<![A-Za-z'’])" + re.escape(w) + r"(?![A-Za-z'’])", text[:k + len(a)], re.I))   # the n-th such word
            hit = [t for t, l in zip(toks, low) if l == w.lower()]
            if n < len(hit):
                yield hit[n], ps
            k = text.find(a + w + b, k + 1)
