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
YW = {"yi": "i", "ya": "jɑ", "ye": "jɛ", "yao": "jW", "you": "jO", "yan": "jɛn", "yin": "in", "yang": "jɑŋ",
      "ying": "iŋ", "yong": "jʊŋ", "yu": "ju", "yue": "jwɛ", "yuan": "jwɛn", "yun": "jun",
      "wu": "wu", "wa": "wɑ", "wo": "wɔ", "wai": "wI", "wei": "wA", "wan": "wɑn", "wen": "wən", "wang": "wɑŋ", "weng": "wəŋ"}
VOWELS = set("ɑɔʌiuIAWOəɛæʊɜ")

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
        if not fin:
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

def pinyin_phonemes(word):
    syl = split_syllables(word)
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
