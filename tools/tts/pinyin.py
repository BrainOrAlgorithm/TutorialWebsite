"""Pinyin syllables -> misaki (Kokoro, American) phonemes, read the way an English speaker says a Chinese name."""
import re

INITIALS = [("zh", "ʤ"), ("ch", "ʧ"), ("sh", "ʃ"), ("b", "b"), ("p", "p"), ("m", "m"), ("f", "f"), ("d", "d"),
            ("t", "t"), ("n", "n"), ("l", "l"), ("g", "ɡ"), ("k", "k"), ("h", "h"), ("j", "ʤ"), ("q", "ʧ"),
            ("x", "ʃ"), ("r", "ɹ"), ("z", "dz"), ("c", "ts"), ("s", "s"), ("y", "j"), ("w", "w")]
# final -> (phonemes, index where the stressed vowel starts)
FINALS = {
    "a": "ɑ", "o": "ɔ", "e": "ʌ", "i": "i", "u": "u", "v": "ju", "ai": "I", "ei": "A", "ao": "W", "ou": "O",
    "an": "ɑn", "en": "ən", "ang": "ɑŋ", "eng": "əŋ", "ong": "ʊŋ", "er": "ɑɹ",
    "ia": "jɑ", "ie": "jɛ", "iao": "jW", "iu": "jO", "ian": "jɛn", "in": "in", "iang": "jɑŋ", "ing": "iŋ", "iong": "jʊŋ",
    "ua": "wɑ", "uo": "wɔ", "uai": "wI", "ui": "wA", "uan": "wɑn", "un": "wən", "uang": "wɑŋ", "ueng": "wəŋ",
    "ue": "wɛ", "ve": "wɛ", "van": "wɛn", "vn": "jun",
}
# y/w spellings
YW = {"yi": "ji", "ya": "jɑ", "ye": "jɛ", "yao": "jW", "you": "jO", "yan": "jɛn", "yin": "jin", "yang": "jɑŋ",
      "ying": "jiŋ", "yong": "jʊŋ", "yu": "ju", "yue": "jwɛ", "yuan": "jwɛn", "yun": "jun",
      "wu": "wu", "wa": "wɑ", "wo": "wɔ", "wai": "wI", "wei": "wA", "wan": "wɑn", "wen": "wən", "wang": "wɑŋ", "weng": "wəŋ"}
VOWELS = set("ɑɔʌiuIAWOəɛæʊɜ")
# every syllable that exists in Mandarin (initial -> finals): "Kevin", "Mia", "Louise" are not made of these
VALID = {k: set(v.split()) for k, v in {
    "": "a e ai ei ao ou an en ang er",
    "b": "a o ai ei ao an en ang eng i ie iao ian in ing u",
    "p": "a o ai ei ao ou an en ang eng i ie iao ian in ing u",
    "m": "a o e ai ei ao ou an en ang eng i ie iao iu ian in ing u",
    "f": "a o ei ou an en ang eng u",
    "d": "a e ai ei ao ou an en ang eng ong i ie iao iu ian ing u uo ui uan un",
    "t": "a e ai ao ou an ang eng ong i ie iao ian ing u uo ui uan un",
    "n": "a e ai ei ao ou an en ang eng ong i ie iao iu ian in iang ing u uo uan v ve",
    "l": "a e ai ei ao ou an ang eng ong i ia ie iao iu ian in iang ing u uo uan un v ve",
    "g": "a e ai ei ao ou an en ang eng ong u ua uo uai ui uan un uang",
    "k": "a e ai ao ou an en ang eng ong u ua uo uai ui uan un uang",
    "h": "a e ai ei ao ou an en ang eng ong u ua uo uai ui uan un uang",
    "j": "i ia ie iao iu ian in iang ing iong u ue uan un",
    "q": "i ia ie iao iu ian in iang ing iong u ue uan un",
    "x": "i ia ie iao iu ian in iang ing iong u ue uan un",
    "zh": "a e i ai ei ao ou an en ang eng ong u ua uo uai ui uan un uang",
    "ch": "a e i ai ao ou an en ang eng ong u ua uo uai ui uan un uang",
    "sh": "a e i ai ei ao ou an en ang eng u ua uo uai ui uan un uang",
    "r": "e i ao ou an en ang eng ong u uo ui uan un",
    "z": "a e i ai ei ao ou an en ang eng ong u uo ui uan un",
    "c": "a e i ai ao ou an en ang eng ong u uo ui uan un",
    "s": "a e i ai ao ou an en ang eng ong u uo ui uan un",
}.items()}
# Western / other names that happen to be spelled with real pinyin syllables: read as English
NOT_PINYIN = set("""linda luke julie heidi annie katie lesa neha maman mina lila maren anika karina rica kakeya wadongo bodi
menlo amanda dana luca alia timo sheibani juliane""".split())
# Chinese words written in lower case in the papers (a lower-case word is otherwise never read as pinyin)
LOWER_PINYIN = set("""guzheng erhu suona ruan qixianqin qilin zongzi jiaozi jianzi baduanjin cuju loumajiao xianhan wenpan
zi fu wang ceng kuaiban mantou pindou pingshu xiangsheng xiao tongcao tongtuo dizi baozi ren""".split())
# pinyin with tone marks, as written in the papers
TONED = set("chī nǐ fàn míng miàn bāo wǒ hǎo tiān jiàn".split())
# dictionary has no entry and the fallback guesses these wrong: say them the way people do
SAY = {
    "alejo": "əlˈAhO", "aston": "ˈæstən", "alxa": "ˈɑlʃɑ", "antoine": "æntwˈɑn", "csikszentmihalyi": "ʧˌiksɛntmihˈIi",
    "mihaly": "mˈihI", "gros": "ɡɹˈO", "gulayier": "ɡulˈɑjiəɹ", "hogendoorn": "hˈOɡəndˌɔɹn", "hinze": "hˈɪnzə",
    "ivana": "ɪvˈɑnə", "kakeya": "kɑkˈAjə", "khoomei": "hˈumA", "lesa": "lˈisə", "maman": "mɑmˈɑn", "mauro": "mˈWɹO",
    "neha": "nˈAhɑ", "oroqen": "ˌɔɹOʧˈɛn", "qomolangma": "ʧˌOmOlˈɑŋmə", "saint-exupéry": "sˌæntˌɛɡzupɛɹˈi",
    "steinberger": "stˈInbɜɹɡəɹ", "thiago": "tiˈɑɡO", "vitale": "vɪtˈɑli", "voisot": "vwɑzˈO", "loic": "lOˈik",
    "humblot": "ʌmblˈO", "wilde": "wˈIld", "zajonc": "zˈIəns", "friederike": "fɹˌidəɹˈikə", "aoyus": "ˌWjˈuz", "macao": "məkˈW",
    "sisyphe": "sˈɪsəfi", "nicobo": "nˈikObˌO", "zxmoto": "zˌiˌɛksmˈOTO", "fisu": "fˈisu", "puc": "pˈʌk",
    "self-centredness": "sˌɛlfsˈɛntəɹdnəs",
}

def _final_after(ini, fin):
    if fin == "i" and ini in ("zh", "ch", "sh", "r"):
        return "ɜɹ"
    if fin == "i" and ini in ("z", "c", "s"):
        return "ə"
    if ini in ("j", "q", "x"):
        fin = {"u": "v", "ue": "ve", "uan": "van", "un": "vn"}.get(fin, fin)
    return FINALS.get(fin)

def syllable(s):
    s = s.lower()
    if s in YW:
        ps = YW[s]
    else:
        ini = ""
        for a, _ in INITIALS:
            if s.startswith(a):
                ini = a
                break
        fin = s[len(ini):]
        if fin not in VALID.get(ini, ()):
            return None
        f = _final_after(ini, fin)
        if f is None:
            return None
        ps = dict(INITIALS).get(ini, "") + f
    # primary stress before the first vowel symbol
    for i, ch in enumerate(ps):
        if ch in VOWELS:
            return ps[:i] + "ˈ" + ps[i:]
    return None

def split_syllables(word):
    """Greedy longest-match split of a pinyin word (no tones). Returns list or None."""
    if "'" in word:
        parts = [split_syllables(x) for x in word.split("'") if x]
        return None if any(p is None for p in parts) else sum(parts, [])
    w = word.lower()
    out = []
    i = 0
    while i < len(w):
        for L in range(min(6, len(w) - i), 0, -1):
            piece = w[i:i + L]
            if out and piece[0] in "aoe":       # a syllable that starts with a/o/e needs an apostrophe (Xi'an): "Mia", "Tue" are not pinyin
                continue
            if syllable(piece) is not None:
                # avoid swallowing the next syllable's initial vowel-less tail (e.g. "xian" vs "xi'an")
                rest = w[i + L:]
                if rest and rest[0] in "aeiouv" and L > 1 and piece[-1] in "ng":
                    if syllable(w[i:i + L - 1]) is not None and (L - 1) > 0:
                        piece = w[i:i + L - 1]
                        L -= 1
                out.append(piece)
                i += L
                break
        else:
            return None
    return out

def _split_any(w, first=True):
    """Any split into real syllables, longest first (used when the greedy split runs into a dead end)."""
    if not w:
        return []
    if not first and w[0] in "aoe":
        return None
    for L in range(min(6, len(w)), 0, -1):
        if syllable(w[:L]) is not None:
            rest = _split_any(w[L:], False)
            if rest is not None:
                return [w[:L]] + rest
    return None

def pinyin_phonemes(word):
    if word.lower() in NOT_PINYIN:
        return None
    syl = split_syllables(word) or (_split_any(word.lower()) if "'" not in word else None)
    if not syl or len(syl) > 3:
        return None
    ps = [syllable(s) for s in syl]
    if any(p is None for p in ps):
        return None
    # secondary stress on all but the last syllable (names are said evenly, last one strongest)
    ps = [p.replace("ˈ", "ˌ") for p in ps[:-1]] + [ps[-1]]
    return "".join(ps)

SURNAMES = set("""li wang zhang liu chen yang zhao huang zhou wu xu sun hu zhu gao lin he guo ma luo liang song zheng xie han
tang feng yu dong xiao cheng cao yuan deng fu shen zeng peng lu su jiang cai jia ding wei ye pan du dai xia zhong tian ren
fan fang shi yao tan liao zou xiong jin hao kong bai cui kang mao qiu qin gu hou shao meng long wan duan lei qian yin
yan mei hua ming ling lei jun hong""".split())

if __name__ == "__main__":
    for n in ["Li", "Hua", "Wang", "Fang", "Zhang", "Wei", "Xiaoming", "Quancheng", "Daming", "Jinan", "Qingdao", "Xi'an", "Zhou", "Yuan", "Xue", "Lü", "Nüwa", "Chen", "Shi", "Zi"]:
        print(n, split_syllables(n.replace("ü", "v")), pinyin_phonemes(n.replace("ü", "v")))
