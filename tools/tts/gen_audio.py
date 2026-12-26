"""泉城题库 · 自制英语发音生成脚本（单词 + 句子），详细说明见同目录 README.md。

Generate word + sentence audio for one paper with Kokoro-82M (voice af_heart, speed 0.95),
Opus (words 48 kbps, sentences 32 kbps), mono, 24 kHz.  Output is bit-for-bit reproducible: every clip is synthesised with
its own fixed random seed, a fixed thread count and CPU kernels capped at AVX2 (see README §6).

Usage (run from anywhere):
  tools/tts/.venv/bin/python tools/tts/gen_audio.py <paperId> [--words-only|--sentences-only]
         [--force] [--changed|--dry] [--paper-file F] [--audio-root DIR] [--records-dir DIR]
         [--only F] [--alt F]
  --only F: JSON list of "w:<key>" / "s:<key>": generate only these clips.  --alt F: JSON map {"w:<key>": n}, see alt_seeds.json.
Writes <audio-root>/w/<slug>.opus            (word clips, shared by all papers)
       <audio-root>/s/<paperId>/<fnv8>.opus  (sentence clips, one folder per paper)
       <records-dir>/<paperId>.items.json   (exactly what was spoken for every clip: text + phonemes)
Existing clips are never overwritten unless --force is given.
"""
import os, sys

# ---- determinism: must be set before numpy / torch are imported (README §6) ----
THREADS = 2
for _k, _v in {"ATEN_CPU_CAPABILITY": "avx2", "MKL_CBWR": "AVX2,STRICT", "ONEDNN_MAX_CPU_ISA": "AVX2",
               "OMP_NUM_THREADS": str(THREADS), "MKL_NUM_THREADS": str(THREADS)}.items():
    os.environ[_k] = _v

import hashlib, json, re, subprocess, warnings
warnings.filterwarnings("ignore")
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))          # repository root


def _arg(name, default):
    if name in sys.argv:
        i = sys.argv.index(name)
        return os.path.abspath(sys.argv[i + 1])
    return default


AUD = _arg("--audio-root", os.path.join(ROOT, "audio"))
RECORDS = _arg("--records-dir", os.path.join(HERE, "records"))
PAPER_FILE = _arg("--paper-file", None)
ONLY = _arg("--only", None)
ALT_FILE = _arg("--alt", os.path.join(HERE, "alt_seeds.json"))
EXT = ".opus"
VOICE = "af_heart"
SPEED_WORD = 0.95
SPEED_SENT = 0.95
SR = 24000

# ---- the exact model files (README §3). Downloaded once from Hugging Face, then checked byte for byte ----
MODEL_REPO = "hexgrad/Kokoro-82M"
MODEL_REVISION = "f3ff3571791e39611d31c381e3a41a3af07b4987"
MODEL_FILES = {
    "config.json": "5abb01e2403b072bf03d04fde160443e209d7a0dad49a423be15196b9b43c17f",
    "kokoro-v1_0.pth": "496dba118d1a58f5f3db2efc88dbdc216e0483fc89fe6e47ee1f2c53f18ad1e4",
    "voices/af_heart.pt": "0ab5709b8ffab19bfd849cd11d98f75b60af7733253ad0d67b12382a102cb4ff",
}


def sha256_file(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def model_paths():
    from huggingface_hub import hf_hub_download
    out = {}
    for name, want in MODEL_FILES.items():
        p = hf_hub_download(repo_id=MODEL_REPO, filename=name, revision=MODEL_REVISION)
        got = sha256_file(p)
        if got != want:
            sys.exit(f"MODEL FILE MISMATCH {name}: sha256 {got}, expected {want}")
        out[name] = p
    return out


# ---------------------------------------------------------------- keys (must match qc-audio.js)
def norm_sentence(en):
    s = re.sub(r"[’‘]", "'", en)
    s = re.sub(r"[“”]", '"', s)
    return re.sub(r"\s+", " ", s).strip()

def fnv8(s):
    h = 0x811C9DC5
    for b in s.encode("utf-8"):
        h ^= b
        h = (h * 0x01000193) & 0xFFFFFFFF
    return "%08x" % h

def clip_seed(kind, key):
    """Each clip gets its own fixed random seed, derived from its file key (README §6).
    A clip that did not pass the listening check with seed 0 uses seed number n (alt_seeds.json); "L<n>": seed n and another lead-in, see synth_lead();
    "<n>E<ms>": the same, and the sound is faded out from <ms> on, see fade_end()."""
    n = str(ALT.get(kind + ":" + key, 0)).split("E")[0]
    n = "" if n == "0" else n
    return int(fnv8(kind + ":" + key + (f"#{n}" if n else "")), 16)

def word_slug(w):
    k = w.lower().replace("’", "'").replace("‘", "'")
    k = re.sub(r"[^a-z0-9]+", "-", k).strip("-")
    return k[:80]

def word_key(w):
    """File key of a word/phrase. Only plain lower-case words ("learn from") use the bare slug; anything else
    ("learn ... from ...", "How often?", "it's") adds a hash of the exact entry, so that two entries that are read
    differently can never share one file (README §9)."""
    n = norm_sentence(w)
    return word_slug(n) if re.fullmatch(r"[a-z0-9]+(?: [a-z0-9]+)*", n) else word_slug(n) + "~" + fnv8(n)

def pos_class(pos):
    p = (pos or "").lower().strip()
    if re.fullmatch(r"(n|v|vt|vi|adj|adv)\.?", p):
        return {"vt": "v", "vi": "v"}.get(p.rstrip("."), p.rstrip("."))
    return ""

# ---------------------------------------------------------------- text for speech
CJK = r"\u3000-\u303f\u3400-\u9fff\uff00-\uffef"
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
def n2w(n):
    if n < 20:
        return ONES[n]
    t, o = divmod(n, 10)
    return TENS[t] + ("" if o == 0 else "-" + ONES[o])
def clock(m):
    h, mm, ap = int(m.group(1)), int(m.group(2)), (m.group(3) or "")
    ap = {"am": "a.m.", "pm": "p.m."}.get(ap.lower(), ap)
    if h > 23 or mm > 59:
        return m.group(0)
    if h > 12 and not ap:                                                     # 14:00 -> two p.m.
        h, ap = h - 12, "p.m."
    if mm == 0:
        words = n2w(h) + ("" if ap else " o'clock")
    elif mm < 10:
        words = n2w(h) + " oh " + ONES[mm]
    else:
        words = n2w(h) + " " + n2w(mm)
    return words + (" " + ap if ap else "")
def year_words(n):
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
UNITS = {"km": "kilometers", "kg": "kilograms", "cm": "centimeters", "mm": "millimeters", "ml": "milliliters",
         "m": "meters", "g": "grams", "km/h": "kilometers per hour", "mph": "miles per hour"}
def numbers_units(s):
    s = re.sub(r"(\d)\s*(?:℃|°C)", r"\1 degrees Celsius", s)
    s = re.sub(r"(\d)\s*°F", r"\1 degrees Fahrenheit", s)
    s = re.sub(r"(\d)\s*°", r"\1 degrees", s)
    s = re.sub(r"\b(\d{1,2}):(\d{2})(?:\s*(a\.m\.|p\.m\.|am\b|pm\b))?", lambda m: clock(m), s)
    s = re.sub(r"(\d)-(km|kg|cm|mm|ml|m|g)\b", lambda m: m.group(1) + "-" + UNITS[m.group(2)].rstrip("s"), s)   # a 6-km walk
    s = re.sub(r"(\d)\s*(km/h|km|kg|cm|mm|ml|mph|m|g)\b(?!\.\w)", lambda m: m.group(1) + " " + UNITS[m.group(2)], s)
    return s

DIGITS = "zero one two three four five six seven eight nine".split()
def say_digits(d):
    return " ".join(DIGITS[int(c)] for c in d)
GLUED = {"apsummercamp": "A P summer camp", "beijingzoo": "Beijing zoo", "beststories": "best stories", "centralparkzoo": "central park zoo", "childrentar": "children tar",
         "chinahighlights": "China highlights", "createyourownstory": "create your own story", "ew": "E W", "farmactivities": "farm activities",
         "funandlearn": "fun and learn", "happysmith": "happy smith", "healthylifeonline": "healthy life online", "highschools": "high schools", "hotrai": "hot rai", "kidsmvas": "kids M V A S",
         "lonelyisland": "lonely island", "lovebutterflies": "love butterflies", "mentalhealth": "mental health", "musicfest": "music fest", "railwaytrack": "railway track",
         "readingzone": "reading zone", "sccafe": "S C cafe", "storycompetition": "story competition", "streetfun": "street fun", "summercamp": "summer camp", "sunnyhospital": "sunny hospital",
         "sunshineclub": "sunshine club", "teenwritingcompetition": "teen writing competition", "volneeded": "vol needed", "wya": "W Y A", "wyaap": "W Y A A P", "xxx": "X X X",
         "yjsunshine": "Y J sunshine", "youthtravel": "youth travel", "yy": "Y Y"}        # names in addresses that are several words written as one
def say_address(m):
    """e-mail / web address, the way people say it: amy20@gmail.com.cn -> amy 20 at gmail dot com dot C N."""
    out, parts = [], re.split(r"([@.\-_])", m.group(0))
    for i, part in enumerate(parts):
        if part in ("@", ".", "-", "_"):
            out.append({"@": "at", ".": "dot", "-": "dash", "_": "underscore"}[part]); continue
        after_dot = i > 0 and parts[i - 1] == "." and "@" in parts[:i] or (i > 0 and parts[i - 1] == "." and parts[0].lower() == "www")
        for chunk in re.findall(r"\d+|[A-Za-z]+", part):
            if chunk.isdigit():
                out.append(say_digits(chunk) if len(chunk) >= 3 else chunk)
            elif after_dot and chunk.lower() not in ("com", "org", "net", "gov", "info") and len(chunk) <= 3:
                out.append(chunk.upper())                     # dot CN, dot EDU: said letter by letter
            else:
                out.append(GLUED.get(chunk.lower(), chunk))
    return " ".join(out)
def say_phone(m):
    g = m.group(0)
    before = m.string[max(0, m.start() - 24):m.start()]
    if sum(c.isdigit() for c in g) < 7 and not re.search(r"(?i)(call|phone|tel|hotline|number|sign up|at)\W*$", before):
        return g                                                              # 100-200 people: a range, not a phone number
    return ", ".join(say_digits(x) for x in g.split("-") if x)
def say_yuan(m):
    i, d = m.group(1).replace(",", ""), (m.group(2) or "").rstrip("0")
    return (f"{int(i):,}" if len(i) > 3 else i) + ("." + d if d else "") + " yuan"
PER = r"(person|people|day|night|hour|month|year|week|kg|ticket|time|piece|bottle|box|pair|set|class|lesson|family|room)\b"
HEADINGS = ["Welcome to China's Art Museum", "Flying kites", "Enjoying flowers", "Healthy school lunch", "A big farm", "No littering", "Say no to drawing",
            "Just look with your eyes", "No fire in forests", "Be a nice person"]     # headings that stand in one line with the first sentence of the paragraph
SPECIAL_S = {   # whole sentences no general rule can read well
    "Work out your Body Mass Index: BMI = Weight (kg) / Height (m)²":
        "Work out your Body Mass Index: BMI equals weight in kilograms divided by height in meters squared",
}

DAYS = {"Mon": "Monday", "Tue": "Tuesday", "Tues": "Tuesday", "Wed": "Wednesday", "Thu": "Thursday", "Thur": "Thursday",
        "Thurs": "Thursday", "Fri": "Friday", "Sat": "Saturday", "Sun": "Sunday"}
MONTHS = {"Jan": "January", "Feb": "February", "Mar": "March", "Apr": "April", "Jun": "June", "Jul": "July", "Aug": "August",
          "Sep": "September", "Sept": "September", "Oct": "October", "Nov": "November", "Dec": "December"}
def say_abbr(s):
    d = "|".join(sorted(DAYS, key=len, reverse=True)); mo = "|".join(sorted(MONTHS, key=len, reverse=True))
    s = re.sub(rf"\b({d})\.?(\s*(?:/|,|-|–|&|and|to)\s*)(?=(?:{d})\b)", lambda m: DAYS[m.group(1)] + (", " if m.group(2).strip() == "/" else m.group(2)), s)
    s = re.sub(rf"(?<=day)((?:\s*(?:,|-|–|&)|\s+(?:and|to))\s*)({d})\b\.?", lambda m: m.group(1).replace("-", " to ").replace("–", " to ") + DAYS[m.group(2)], s)
    s = re.sub(r"\b(Tue|Tues|Wed|Thu|Thur|Thurs|Fri)\b\.?", lambda m: DAYS[m.group(1)], s)
    s = re.sub(rf"\b({mo})\.?(?=\s*\d)", lambda m: MONTHS[m.group(1)], s)
    s = re.sub(rf"(?<=\d )({mo})\b\.?(?=\s*(?:\d|,|$))", lambda m: MONTHS[m.group(1)], s)
    s = re.sub(r"\bJr\.", "Junior", s)
    s = re.sub(r"\b(?:TEL|Tel)\b\.?(?=\s*[:：.]|\s+\d)", "Telephone", s)
    s = re.sub(r"\bN\$\s*([\d,.]*\d(?:\s*(?:million|billion|thousand))?)", r"\1 Namibian dollars", s)
    return s.replace("Guangdong-Hong Kong-Macao", "Guangdong Hong Kong Macao")

HINT_FORMS = {("him", "he"), ("his", "he"), ("her", "she"), ("me", "i"), ("us", "we"), ("them", "they"), ("are", "be"), ("is", "be"),
              ("am", "be"), ("was", "be"), ("were", "be"), ("better", "good"), ("went", "go")}
def drop_hint(m):                                                             # filled-in blank with its given word: writer (write) -> writer
    a, h = m.group(1).lower(), m.group(2)
    return m.group(1) if (a[:2] == h[:2] or (a, h) in HINT_FORMS) and h != "intrinsic" else m.group(0)

TONES = str.maketrans("āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ", "aaaaeeeeiiiioooouuuuvvvv")
def spell_out(s):
    """Ways of writing that need a word of their own before the general rules see them."""
    s = re.sub(r"\bhttps?://", "", s, flags=re.I)                                   # nobody says "h t t p s colon slash slash"
    s = re.sub(r"(?<![@\w.-])(?!JD\.com)((?:[A-Za-z][\w-]*\.)+(?:com|org|net|cn))((?:/[\w-]+)*)/?(?![\w@])",
               lambda m: re.sub(r"(?s).+", say_address, m.group(1)) + "".join(
                   " slash " + (say_digits(x) if x.isdigit() else GLUED.get(x.lower(), x)) for x in m.group(2).split("/")[1:]), s)   # wya.net/apsummercamp, maps.com
    s = re.sub(r"(?<=\s)@(\w+)\.com\b", r"at \1 dot com", s)                       # Email Health Talk @gmail.com
    s = re.sub(r"(WeChat[:：]\s*)([A-Za-z]+)(\d{4,})\b", lambda m: m.group(1) + (" ".join(m.group(2)) if m.group(2).isupper() else m.group(2)) + ", " + say_digits(m.group(3)), s)
    s = re.sub(r"\b(\d{3})-(\d{3})[×xX*]{3}(\d{2})\b", lambda m: ", ".join([say_digits(m.group(1)), say_digits(m.group(2)), "X X X", say_digits(m.group(3))]), s)   # 010-683×××74
    s = re.sub(r"\b1800 (\d{4}) (\d{4})\b", lambda m: ", ".join(say_digits(x) for x in ("1800", m.group(1), m.group(2))), s)
    s = re.sub(r"\((\d{3})\)\s*(?=\d{3}-\d{4}\b)", lambda m: say_digits(m.group(1)) + ", ", s)   # (480) 892-5874
    s = re.sub(r"(?<=[A-Za-z][:：] )\+?(\d{6})(?=;| ·|$)", lambda m: say_digits(m.group(1)), s)     # Phone: 458822;
    s = re.sub(r"\b(\d{3})\s*[-–—]\s*(\d{3}) BC\b", lambda m: year_words(m.group(1)) + " to " + year_words(m.group(2)) + " BC", s)   # (287-212 BC)
    d = "|".join(sorted(DAYS, key=len, reverse=True)); mo = "|".join(sorted(MONTHS, key=len, reverse=True)); full = "(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day"
    s = re.sub(rf"\b({d})\.?\s*—\s*({d})\b\.?", lambda m: DAYS[m.group(1)] + " to " + DAYS[m.group(2)] + ",", s)   # Mon.—Sat. 10 a.m.
    s = re.sub(rf"\b({full})\s*[-–—]\s*(?={full}\b)", r"\1 to ", s)                 # Monday—Friday
    s = re.sub(rf"(\d(?:st|nd|rd|th)) ({mo})\b\.?(?=\s*[-–—:])", lambda m: m.group(1) + " " + MONTHS[m.group(2)], s)
    s = re.sub(rf"(\d(?:st|nd|rd|th) (?:{'|'.join(MONTHS.values())}))\s*[-–—]\s*(?=\d)", r"\1 to ", s)   # 1st Apr. - 31st Oct.
    s = re.sub(r"\b((?:%s) \d{1,2}(?:st|nd|rd|th)?, (?:19|20)\d\d)\s*[-–—]{1,3}\s*(?=(?:%s) \d)" % (("|".join(MONTH_NAMES),) * 2), r"\1 to ", s)   # April 20th, 2024 --- May 20th, 2024
    s = re.sub(r"\b((?:%s) \d{1,2})\s*[-–—]\s*(?=(?:%s) \d)" % (("|".join(MONTH_NAMES),) * 2), r"\1 to ", s)       # July 11-July 13
    s = re.sub(r"(\d(?:\.\d+)?)\s*m\s*[-–—~]\s*(\d(?:\.\d+)?)\s*m\b", r"\1 to \2 meters", s)   # 1.1m—1.4m tall
    s = re.sub(r"(\d)\s*km/h\b", r"\1 kilometers per hour", s)
    s = re.sub(r"\b(1[3-9]|2[0-3]):(\d\d)(?=\s*p\.?m\b)", lambda m: f"{int(m.group(1)) - 12}:{m.group(2)}", s, flags=re.I)   # 17:00 p.m.
    s = re.sub(r"\b([ap])\. m\.", r"\1.m.", s)
    s = re.sub(r"(\d)\*(\d)", r"\1×\2", s)                                         # 4*100 relay
    s = re.sub(r"\b(XS|S|M|L|XL|XXL)\((\d\d)/(\d\d)\)", r"\1, \2 or \3", s)        # Sizes: S(38/40)
    s = re.sub(r"\b(Shenzhou|Chang'e|Xuelong|Dongfanghong)-([IVX]+|\d+)\b", lambda m: m.group(1) + " " + (n2w(ROMAN[m.group(2)]) if m.group(2) in ROMAN else m.group(2)), s)
    s = re.sub(r"\ban ?\(a\) ", "an ", s)                                           # an(a) exciting race
    s = s.replace("BMI = weight (kg) / [height (m)]²", "BMI equals weight in kilograms divided by height in meters squared")
    return s.replace("Li Dr. Green Ave.", "Li Drive, Green Avenue.")

def speech_text_sentence(en):
    s = spell_out(en)
    s = re.sub(r"-{2,}", "–", s)                                             # 2:00 p.m. -- 5:00 p.m.
    s = re.sub(r"^\s*\d+\.\s*_{2,}\s+(?=[A-Z].*\.\s*$)", "", s)               # "41. ______ Taking action ... families.": a whole sentence follows the blank
    s = re.sub(r"\b1/70 of\b", "one seventieth of", s)
    s = re.sub(r"\bShenzhou-(?=\d)", "Shenzhou ", s)
    s = re.sub(r"\s*·\s*", ". ", re.sub(r"^\s*·\s*", "", s)) if "·" in s else s   # "Passage A · Title": a pause between the two
    s = re.sub(r"(?<=[A-Za-z])\s*>\s*(?=[A-Z])", ", ", s)                      # Home > China > Culture
    s = re.sub(r"\bAI-(?=[a-z])", "AI ", s)                                   # AI-powered: both letters stressed
    s = re.sub(r"(?<=[a-z]{2})\((?=[A-Za-z0-9]{2})", " (", s)                  # Liu Yuxi(772-842)
    s = re.sub(r"(\d) mins?\b\.?", r"\1 minutes", s)
    s = re.sub(r"\bRd\.(?=\s+[A-Z])", "Road,", s)
    if "•" in s and re.search(r"[ap]\.m\. - (?=[A-Z])", s):                    # "WHEN: - May 7th • 5 p.m.—9 p.m. - June 5th • 9 a.m.": a list, the dash is not "to"
        s = re.sub(r"\s*•\s*", ", ", re.sub(r"([ap]\.m\.) - (?=[A-Z])", r"\1; ", s)).replace(": - ", ": ")
    s = re.sub(r"\bCO[2₂](?![\d₀-₉])", "C O two", s)                              # the formula, not "co two"
    s = s.replace("Gliese 581g", "Gliese five eighty-one G")                  # a planet, not grams
    s = re.sub(r"(\d) ins\b\.?(?= )", r"\1 inches.", s)
    s = re.sub(r"\b((?:[A-Za-z]-){3,}[A-Za-z])\. (?=[A-Z])", r"\1; ", s)      # N-i-c-e-l-y. Q-u-i-c-k-l-y.: a pause between the spelled words
    s = re.sub(r"\$(\d+);(?= \d)", lambda m: n2w(int(m.group(1))) + " dollars;", s)   # "$3; 6:00 p.m.": or "dollars" moves to the 6
    s = say_abbr(s)
    s = re.sub(r"[（(]([A-Z][A-Za-z]+(?: [A-Z][A-Za-z]+)*)[,，;；]?\s*[" + CJK + r"]+[)）]", r" (\1)", s)   # (BCI脑机接口): keep the English
    s = re.sub(r"\s*[（(][^()（）]*[" + CJK + r"][^()（）]*[)）](?=([A-Za-z0-9])?)", lambda m: " " if m.group(1) else "", s)   # (参与者) glosses
    s = SPECIAL_S.get(s.strip(), s)
    s = re.sub(r"\b([A-Za-z]+) \(([a-z]+)\)", drop_hint, s)
    s = re.sub(r"_{2,}\s*[▲△]?\s*_*|(?<=\w )[▲△](?=\s*[,.;!?])", " blank ", s)      # a blank left open in the text
    s = re.sub(r'"\s*blank\s*"', '"blank"', s)
    s = re.sub(r" blank (?=[,.;!?])", " blank", s)
    s = re.sub(r"【([^】]*)】(?=(\w)?)", lambda m: m.group(1) + (". " if m.group(2) else "."), s)
    s = re.sub(r"(\d)\s*[aA]\.?[mM]\b\.?", r"\1 a.m.", s)                       # 8 am, 10:00 AM, 9 A.M.
    s = re.sub(r"(\d)\s*[pP]\.?[mM]\b\.?", r"\1 p.m.", s)
    s = re.sub(r"\b(JOIN|CONTACT|ABOUT|FOLLOW|CALL|HELP|VISIT|WITH) US\b", lambda m: m.group(1).capitalize() + " us", s)   # not "U S"
    s = re.sub(r"\b(Shenzhou|Tiangong|War|Chart|Part|Unit|Chapter|Type|Phase) ([IVX]+)\b",
               lambda m: m.group(1) + " " + (n2w(ROMAN[m.group(2)]) if m.group(2) in ROMAN else m.group(2)), s)   # Shenzhou XXI
    s = re.sub(r"\b(Hall|Apprentice|Oracle) (I{1,3}|IV)(?=\s*[:.,])", lambda m: m.group(1) + " " + n2w(["I", "II", "III", "IV"].index(m.group(2)) + 1), s)   # Hall IV: hall four
    s = re.sub(r"(?<=[A-Za-z0-9]) (?=(?:Writer|Location|Class|Grade|Birthday|Dad): )", ". ", s)      # "Clay Art Location: ...", "PETER PAN Writer: ...": a pause between the two
    s = re.sub(r"^(" + "|".join(HEADINGS) + r") (?=[A-Z])", r"\1. ", s)
    s = re.sub(r"\bN[oO]\.\s*(?=\d)", "number ", s)                          # No.3 High School
    s = re.sub(r"\b((?:19|20)\d\d)-(\d{1,2})-(\d{1,2})\b", say_date, s)
    s = re.sub(r"\b(\d{1,2})-(\d{1,2})-(\d{1,2})\b", lambda m: " ".join(n2w(int(x)) for x in m.groups()), s)   # the 20-20-20 rule
    s = re.sub(r"\((\d{3,4})\s*[-–—]\s*(\d{3,4})\)", say_life_years, s)
    s = re.sub(r"\b(\d{3}) BC\b", lambda m: year_words(m.group(1)) + " BC", s)
    s = re.sub(r"\bAD (\d{3})\b", lambda m: "AD " + year_words(m.group(1)), s)
    s = re.sub(r"\b(BC|AD)\s*[-–—]\s*(?=AD|\d)", r"\1 to ", s)
    s = re.sub(r"\b\d{3}(?:/\d{3}){2,}\b", lambda m: ", ".join(say_digits(x) for x in m.group(0).split("/")), s)   # 109/244/153
    s = re.sub(r"(\d(?:st|nd|rd|th))\s*[-–—]\s*(?=\d|[A-Z][a-z]+ \d)", r"\1 to ", s)   # August 17th - 20th
    s = re.sub(r"(\d{1,2}:\d\d(?:\s*[ap]\.m\.)?|\d\s*[ap]\.m\.)\s*[-–—~]\s*(?=\d)", r"\1 to ", s)   # 9:00 a.m.–12:00 p.m., 2:00 - 3:30 p.m.
    s = re.sub(r"\b(\d{1,2}):00 to (?=\d{1,2}:\d\d\s*[ap]\.m\.)", lambda m: n2w(int(m.group(1))) + " to ", s)   # ten to eleven thirty a.m.
    s = re.sub(r"^\s*(?:[(（]?\d{1,2}[.)）、]|[\u2460-\u2473])\s*(?=[A-Za-z\"“])", "", s)   # list numbers "2. Sign up" read as "two sign up"
    s = re.sub(r"(?:[•●▪◆★☆☁☕✓✔►▶■□◇※☑☐♡▲△⚠☀✕*]|√(?!\s*\d))+", " ", s)                # bullets, boxes, *Title* stars
    s = re.sub(r"\[([^\]]*)\]", r"\1", s)
    s = s.replace("｜", ". ").replace("|", ". ")
    s = re.sub(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)*|\bwww\.[\w-]+(?:\.[\w-]+)+", say_address, s)   # before numbers: amy20@...
    s = re.sub(r"(?<![\d.,])(?!(?:1[5-9]|20)\d\d-(?:1[5-9]|20)\d\d\b)\d{3,4}(?:-\d{3,8}){1,2}(?![\d])", say_phone, s)   # 688-6629
    s = re.sub(r"(?<![\d.,])\d{7,}(?!\d|[.,]\d)", lambda m: say_digits(m.group(0)), s)     # 87652190
    s = re.sub(r"(?<![\d.,:\-])0\d{2,}(?![\d-]|[.,:]\d)", lambda m: say_digits(m.group(0)), s)   # "0531 Teen Maker"
    s = re.sub(r"[¥￥]\s*(\d[\d,]*)(?:\.(\d+))?", say_yuan, s)                # ¥25 -> 25 yuan (not "yen")
    s = re.sub(r"(?<=\d)\s*/\s*" + PER, r" per \1", s)
    s = re.sub(r"(?<=yuan)\s*/\s*" + PER, r" per \1", s)
    s = re.sub(r"(?<=[a-z])/(?=person\b)", " per ", s)                       # 17.1 teaspoons/person
    s = re.sub(r"\b(Sir)/(Madam)\b", r"\1 or \2", s)
    s = re.sub(r"\s+/\s*|\s*/\s+", ", ", s)                                 # Magic show / Face painting
    s = re.sub(r"(?<=[A-Za-z])/(?=[A-Za-z])", ", ", s)                        # (read/clean)
    s = re.sub(r"\s*~\s*", " to ", s)                                        # 10~17, 12°C~16°C
    s = re.sub(r"(?<![\d.-])(\d{1,4})-(\d{1,4})(?![\d-])", r"\1 to \2", s)   # May 1-5, 10-16 members
    s = re.sub(r"<\s*(?=\d)", "less than ", s)
    s = re.sub(r">\s*(?=\d)", "more than ", s)
    s = re.sub(r"≥\s*(?=\d)", "at least ", s)
    s = re.sub(r"≤\s*(?=\d)", "at most ", s)
    s = re.sub(r"(\d)\s*×\s*(\d)", r"\1 by \2", s)                          # 4×100-metre relay
    s = re.sub(r"#\s*(?=\d)", "number ", s)
    s = re.sub(r"(\d)\s*km²", r"\1 square kilometers", s)
    s = re.sub(r"(\d)\s*m²", r"\1 square meters", s)
    s = re.sub(r"\(\s*[↔↕←→↑↓]+\s*\)", "", s)
    s = re.sub(r"\s*[↔↕←→↑↓]+\s*", ", ", s)
    s = re.sub(r"\ba ?\((?:an|n)\)\s+(?=([A-Za-z]))", lambda m: "an " if m.group(1) in "aeiouAEIOU" else "a ", s)   # a(n) outgoing -> an outgoing
    s = re.sub(r"(\d)\s*[–—]\s*(\d)", r"\1 to \2", s)                   # 2–4 people
    s = re.sub(r"(a\.m\.|p\.m\.)\s*[–—-]\s*", r"\1 to ", s)
    s = re.sub(r"(?<![\w.)\-–])[-−–](?=\d)", "minus ", s)                   # -20°C
    s = numbers_units(s)
    s = re.sub(r"\s*[—–]\s*", ", ", s)
    s = s.replace("&", " and ")
    s = re.sub(r"[" + CJK + r"]+", " ", s)
    s = re.sub(r"_{2,}", " ", s)
    s = re.sub(r"^\s*\.\s+(?=[A-Za-z])", "", s)                              # 雨水 · rain water
    s = re.sub(r"(?<!\.m)([.!?:;])\s*,\s*", r"\1 ", s)
    s = re.sub(r"([ap]\.m\.)\.", r"\1", s)
    s = re.sub(r"(\b[ap]\.m\.|\betc\.)\s+(?=[A-Z])(?!(?:" + "|".join(list(DAYS.values()) + MONTH_NAMES) + r")\b)", r"\1 . ", s)   # sentence break after p.m.
    s = re.sub(r"(\b[ap]\.m\.)\s+(?=(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day(?: to [A-Z][a-z]+day)?:)", r"\1 . ", s)   # "... 4 p.m. Sunday: 10 a.m. ...": the next line of a timetable
    s = re.sub(r",(\s*,)+", ",", s)
    s = re.sub(r"\s+", " ", s).strip(" ,;")
    s = re.sub(r"(?<=[!?])\.(?=\s|$)", "", re.sub(r"\s*:\.?$", "", s))          # "Tips:" was heard as "tipsa"; "overweight?." from 【…?】
    if s and s[-1] not in ".!?\"'":
        s += "."
    return s

ARTICLES = {"a", "an", "the"}
LETTER_AFTER = set("Passage Text Plan Part Group Class Section Level Option Vitamin Type Building".split())
STRONG = {"ðən": "ðˈæn", "ɐn": "ˈæn", "ɐ": "ˈA", "ðə": "ðˈʌ"}                  # forms used when the word stands alone
GRAM = {"时间": "time", "形容词最高级": "superlative", "形容词比较级": "comparative", "宾语": "something", "名词": "noun", "复数名词": "plural noun", "介词短语": "prepositional phrase",
        "最高级": "superlative", "比较级": "comparative", "助动词": "auxiliary verb", "主语": "subject", "形容词": "adjective",
        "副词": "adverb", "动词": "verb", "动词原形": "base verb"}
QUESTION = re.compile(r"^((?:How (?:much|many|old|high|long|far|often|tall|big|heavy|soon|wide|deep))|(?:What (?:time|colou?r|day|size|kind)))\s*(?:\.{2,}|…+)\s*\?.*$", re.I)
PAIRS = [("for one thing", "for another"), ("for one thing", "for another thing"), ("on one hand", "on the other hand"), ("on the one hand", "on the other hand"), ("at some times", "at other times"), ("some", "others"),
         ("one", "the other"), ("the more", "the more")]                      # one ... the other ...: only the fixed words are read
FULL_FORMS = {"do it yourself", "telephone", "maximum", "have been to"}        # DIY (do it yourself): the bracket is a second way to say it
def speech_text_word(w):
    s = QUESTION.sub(r"\1?", w.strip())                                        # How much ...? -> How much?
    if re.match(r"Did (?:\.{2,}|…) use to", s):
        return "Did somebody use to do something?"
    if re.fullmatch(r"the more (?:\.{2,}|…)\s*, the (?:\.{2,}|…)", s):
        return "the more something, the something."
    if re.search(r"(?:\.{2,}|…|\?).*\s…{2,}$", s):                              # "How about ...? ……": the dots after the entry belong to its Chinese
        s = re.sub(r"\s…{2,}$", "", s)
    s = re.sub(r"^['’]d like to do\s*=\s*(?=would like to do)", "", s)
    s = re.sub(r"^(?:\.{2,}|…+)\s*-(?=year-old)", "", s)
    s = re.sub(r"(?<=[A-Za-z.…])\s*=\s*(?=[A-Za-z])", ", ", s)                 # buy sb sth = buy sth for sb
    s = re.sub(r"\bAI-(?=[a-z])", "AI ", s)
    for a, b in PAIRS:
        s = re.sub(rf"^{a} ?(?:\.{{2,}}|…+)\s*,?\s*{b}(?:\s*(?:\.{{2,}}|…+))?$", f"{a}, {b}", s)
    s = re.sub(r"\bNo\.\s*(?=\d)", "number ", s)
    s = re.sub(r"^cm\.?$", "centimeter", s)
    if s.count("+") == 1:                                                     # "what a + adj. + n." keeps every slot
        s = re.sub(r"\s*\+\s*(n|v|adj|adv|doing|to do)\.?\s*$", "", s)          # call sb + n.
    s = re.sub(r"\?\s*=\s*(?=[A-Z])", "? ", s)                                  # How do you like ...? = What do you think of ...?
    s = s.replace("…", "...")
    s = re.sub(r"(?<=[A-Za-z])\.{2,}(?=[A-Za-z\s]|$)", " ...", s)               # turn...into... -> turn ... into ...
    s = re.sub(r"(?<!\.)\.{2,}(?=[A-Za-z])", "... ", s)
    s = re.sub(r"\s*[↔→]\s*", ", ", s)                                        # dry ↔ wet
    s = re.sub(r"\bsp\b\.?", "somewhere", s)                                   # take sb to sp.
    s = re.sub(r"^m²\.?$", "square meter", s)
    if "+" not in s:                                                           # "68-year-old adj. 68岁的": drop the part-of-speech tail
        s = re.sub(r"^(.*?[A-Za-z]{2}.*?)\s+(?:n|v|vt|vi|adj|adv|prep|conj|pron|num)\.\s+\S.*$", r"\1", s)
    for zh in sorted(GRAM, key=len, reverse=True):                            # + 时间 + / + 比较级 ...: say the slot's name
        s = s.replace(zh, " " + GRAM[zh] + " ")
    s = re.sub(r"\badj\b\.?", "adjective", s)
    s = re.sub(r"\badv\b\.?", "adverb", s)
    s = re.sub(r"\bn\.", "noun", s)
    s = re.sub(r"\bv\.", "verb", s)
    s = re.sub(r"\s*\+\s*", ", ", s)                                           # find it + adj. + to do -> find it, adjective, to do
    s = re.sub(r"\s*/\s*(?=[A-Za-z'’])", " or ", s) if "/" in s else s        # "hamburger / burger", "a/an", "sb/sth": every form is read
    s = re.sub(r"^(\S+(?: \S+)?) or (\S+(?: \S+)?) or ", r"\1, \2 or ", s)      # fix, repair or mend
    s = re.sub(r"\bsb\.?'s\b|\bsb's\b", "somebody's", s)
    s = re.sub(r"\bsb\b\.?", "somebody", s)
    s = re.sub(r"\bsth\b\.?", "something", s)
    s = re.sub(r"\bdo\s+somebody\b", "do somebody", s)
    s = s.replace("…", "...")
    # "... " placeholders: after an article -> drop; at the end -> drop; elsewhere -> "something"
    s = re.sub(r"^(the [a-z]+) \.{2,}\s*, (the [a-z]+) \.{2,}$", r"\1, \2", s)   # the more ..., the better ... -> the more, the better
    toks = re.sub(r"\.{2,}\s*([,;:])", r"...\1", s).split()
    out = []
    for i, t in enumerate(toks):
        if re.fullmatch(r"\.{2,}[?,;:)]?", t):
            prev = out[-1].lower() if out else ""
            many = sum(bool(re.fullmatch(r"\.{2,}[!?,;:)]?", x)) for x in toks) > 1   # between ... and ... -> between something and something
            keep = many or " ".join(toks[max(0, i - 2):i]) in ("answer to", "happened to") or (   # the answer to something
                t.endswith("?") and prev in ("about", "of", "with", "like", "is", "was", "be", "do", "doing", "how's"))   # How about something? but: Why don't we?
            if (i == len(toks) - 1 and (not keep or prev == "there")) or prev in ARTICLES:
                if t.endswith("?") and out:
                    out[-1] += "?"
                continue
            out.append("something" + t.lstrip("."))
        else:
            out.append(t)
    s = " ".join(out)
    if "something" in s and re.search(r"\.{2,}|…", w) and re.search(r"\b(about|of|as|into|from|to|for|with|at|in|out of)$|^(?:spend|focus) .* on$", s):   # but: leave ... on, from ... on
        s += " something"
    s = re.sub(r"\s*[(（](=\s*)?([^()（）]*)[)）]", lambda m: (", " if m.group(1) or m.group(2) in FULL_FORMS else " ") + m.group(2), s).strip()
    s = numbers_units(s)
    s = re.sub(r"[" + CJK + r"]+", " ", s)
    s = re.sub(r"\s*\.{2,}\s*([!?])\s*$", r"\1", s)                             # n. ...!
    s = re.sub(r"\s*,(\s*,)+", ",", s)
    s = re.sub(r",\s*([.!?])", r"\1", s)
    s = re.sub(r"\s+", " ", s).strip(" ,;")
    if s and s[-1] not in ".!?":
        s += "."
    return s

# ---------------------------------------------------------------- audio helpers
LEVEL_DB, PEAK_DB = -22.0, -1.5                 # every clip gets the same speaking level (plain gain, no compression)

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

def fade_end(a, alt, pad):
    """alt "<n>E<ms>": a final n can end with an audible release ("learn(d)."); the finished clip is faded out within 20 ms from <ms> on, then pad seconds of silence."""
    m = re.search(r"E(\d+)$", str(alt))
    if not m: return a
    t, f = int(m[1]) * SR // 1000, SR // 50
    a = np.concatenate([a[:t + f], np.zeros(int(pad * SR), np.float32)]); a[t:t + f] *= np.linspace(1, 0, f, dtype=np.float32)
    return a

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

# ---------------------------------------------------------------- main
def main():
    pid = sys.argv[1]
    force = "--force" in sys.argv
    dry = "--dry" in sys.argv                       # with --changed: only list what would be regenerated
    changed_only = "--changed" in sys.argv or dry          # regenerate only clips whose TTS text or phonemes changed
    prev = {}
    prev_path = os.path.join(RECORDS, pid + ".items.json")
    if os.path.exists(prev_path):
        for it in json.load(open(prev_path))["items"]:
            prev[it["file"]] = (it.get("text"), it.get("ps"))
    do_w = "--sentences-only" not in sys.argv
    do_s = "--words-only" not in sys.argv
    cmd = ["node", os.path.join(HERE, "extract.js"), pid] + ([PAPER_FILE] if PAPER_FILE else [])
    data = json.loads(subprocess.run(cmd, capture_output=True, text=True, check=True).stdout)

    import torch
    torch.set_num_threads(THREADS)
    from kokoro import KModel, KPipeline
    mp = model_paths()
    kmodel = KModel(repo_id=MODEL_REPO, config=mp["config.json"], model=mp["kokoro-v1_0.pth"]).to("cpu").eval()
    pipe = KPipeline(lang_code="a", repo_id=MODEL_REPO, model=kmodel)
    pack = pipe.load_voice(mp["voices/" + VOICE + ".pt"])
    model = pipe.model

    sys.path.insert(0, HERE)
    import readings
    from pinyin import pinyin_phonemes, SURNAMES, LOWER_PINYIN, TONED, SAY as SAY_NAMES
    SAY = {**SAY_NAMES, **readings.SAY}
    TITLES = {"mr", "mrs", "ms", "miss", "dr"}
    unknown = []
    from misaki import en as misaki_en
    g0 = misaki_en.G2P(trf=False, british=False, unk="❓")     # lexicon only: tells us which tokens the fallback had to guess

    def g2p(text):
        ps, toks = pipe.g2p(text)
        return ps, toks

    def phonemize(text):
        _, toks = pipe.g2p(text)
        _, toks0 = g0(text)
        guessed = {t.text for t in toks0 if (t.phonemes is None) or ("❓" in (t.phonemes or ""))}
        words = [t for t in toks if re.fullmatch(r"[A-Za-z'’]+", t.text or "")]
        bad = lambda t: (t.phonemes is None) or ("❓" in (t.phonemes or "")) or (t.text in guessed)
        cap = lambda t: t.text[:1].isupper()
        def pin_of(w):                                   # Wang's -> pinyin(Wang) + z
            w = w.replace("’", "'")
            m = re.fullmatch(r"(.+)'s", w)
            p = pinyin_phonemes(m.group(1) if m else w)
            return (p + "z") if (p and m) else p
        pin = {id(t): pin_of(t.text) for t in words if cap(t) or t.text in LOWER_PINYIN}
        base = lambda t: re.sub(r"['’]s$", "", t.text.lower())
        mark = set(id(t) for t in words if pin.get(id(t)) and bad(t))      # unknown words that are pinyin: Wang's, guzheng, erhu
        pos_in = {id(t): k for k, t in enumerate(toks)}
        adjacent = lambda a, b: pos_in[id(b)] == pos_in[id(a)] + 1        # no punctuation between
        NOT_NAMES = {("hong", "kong"), ("tai", "chi")}
        for i, t in enumerate(words):
            prev = words[i - 1] if i else None
            nxt = words[i + 1] if i + 1 < len(words) else None
            if not (cap(t) and pin.get(id(t))):
                continue
            # Ms. Li / Mr. Wang: surname right after a title
            k = pos_in[id(t)]
            ptok = toks[k - 1] if k else None
            if ptok is not None and (ptok.text or "").lower().rstrip(".") in TITLES and t.text.lower() in SURNAMES:
                mark.add(id(t))
            # Wang Fang / Ma Long / Ming Xuan: surname + capitalised pinyin given name, side by side
            if (nxt is not None and adjacent(t, nxt) and cap(nxt) and pin.get(id(nxt)) and t.text.lower() in SURNAMES
                    and (t.text.lower(), nxt.text.lower()) not in NOT_NAMES):
                mark.add(id(t)); mark.add(id(nxt))
            if base(t) in readings.NAMES:                # Xu's        # Peng believes ..., Han and Tang clothes
                mark.add(id(t))
            # Tang Dynasty
            if nxt is not None and adjacent(t, nxt) and nxt.text == "Dynasty":
                mark.add(id(t))
        for t in words:
            if id(t) in mark:
                t.phonemes = pin[id(t)]
                if os.environ.get("PIN_LOG"):
                    print("PIN", t.text, pin[id(t)], file=sys.stderr)
        PHRASES = {("hong", "kong"): ("hˈɑŋ", "kˌɑŋ"), ("tai", "chi"): ("tˈI", "ʧˈi")}   # English forms, not pinyin
        for i, t in enumerate(words[:-1]):
            ph = PHRASES.get((t.text.lower(), words[i + 1].text.lower()))
            if ph and adjacent(t, words[i + 1]):
                t.phonemes, words[i + 1].phonemes = ph
                mark.add(id(t)); mark.add(id(words[i + 1]))
        for t in toks:                                   # names the fallback guesses wrong
            m = re.fullmatch(r"(.+?)(['’]s)?", t.text or "")
            if m and m.group(1).lower() in SAY:
                p = SAY[m.group(1).lower()]
                t.phonemes = p + ("" if not m.group(2) else "s" if p[-1] in "ptkfθ" else "z"); mark.add(id(t))
        low = [t.text.lower() for t in words]            # "Ni chi le ma?": a Chinese sentence in pinyin
        for i in range(len(words) - 3):
            if low[i:i + 4] == ["ni", "chi", "le", "ma"]:
                for t in words[i:i + 4]:
                    t.phonemes = pinyin_phonemes(t.text); mark.add(id(t))
        for t in toks:                                   # HOW TO USE, USERS, TOM'S: words in capitals, not initials
            if re.fullmatch(r"[A-Z]{4,}(?:['’]S)?|[A-Z]{3}['’]S", t.text or "") and id(t) not in mark:
                lo = [x for x in g0(t.text.lower())[1]]
                if len(lo) == 1 and lo[0].phonemes and "❓" not in lo[0].phonemes:
                    t.phonemes = lo[0].phonemes; mark.add(id(t))
        for i, t in enumerate(toks):
            m = re.sub(r"[^a-z]", "", (t.text or "").lower().translate(TONES))
            if (t.text or "").lower() != (t.text or "").lower().translate(TONES) and (t.text or "") in TONED:   # nǐ hǎo, míng tiān jiàn
                t.phonemes = pinyin_phonemes(m); mark.add(id(t))
            if t.text == "No." and not re.match(r"\d", (toks[i + 1].text or "") if i + 1 < len(toks) else ""):   # "No. We will go to a farm.": not "number"
                t.phonemes = "nˈO."; mark.add(id(t))
        for t in toks:                                   # cotton, forgotten: from "tn" the voice drops the n ("cot"); "tᵊn" is complete
            t.phonemes = re.sub(r"(?<=t)n(?=[zd]?$|li$)", "ᵊn", t.phonemes).replace("nˈIndi", "nˈInti") if t.phonemes else t.phonemes   # ninety: a clear t, not "nindy"
        for t in toks:                                   # P.E.: two separate letters, or it is heard as "P"
            t.phonemes = "pˌi ˈi" if t.phonemes == "pˌiˈi" else t.phonemes
        for i, t in enumerate(toks):                     # Passage A, Plan A, "confuse A with B": the letter, not the article
            if t.text == "A" and ((i and toks[i - 1].text in LETTER_AFTER) or any(x.text == "B" for x in toks[i + 1:i + 5]) or (i == 0 and len(toks) > 1 and toks[1].text == ".")):
                t.phonemes = "ˈA"
        for t in words:                                  # Ms without a dot: /mɪz/, not "M S"
            if t.text == "Ms":
                t.phonemes = "mˈɪz"; mark.add(id(t))
        for t in words:                                  # accept: clear /æk-/ so learners hear it apart from except /ɪk-/
            if re.fullmatch(r"(?i)accept(s|ed|ing|able|ance)?", t.text or "") and (t.phonemes or "").startswith("əks"):
                t.phonemes = "æ" + t.phonemes[1:]
        for t, p in readings.apply(text, toks):           # read, used to, close, live ...: depends on the sentence
            t.phonemes = p
        for t in toks:
            if bad(t) and id(t) not in mark and re.search(r"[A-Za-z0-9]", t.text or ""):
                unknown.append(f"{t.text}={t.phonemes}")
        return toks

    def synth_tokens(toks, speed, seed):
        torch.manual_seed(seed)
        parts = []
        for gs, ps, tks in pipe.en_tokenize(toks):
            if not ps:
                continue
            out = KPipeline.infer(model, ps[:510], pack, speed)
            parts.append(out.audio.numpy())
        return np.concatenate(parts) if parts else np.zeros(0, np.float32)

    def synth_text(text, speed, seed):
        return synth_tokens(phonemize(text), speed, seed)

    # Words: a word read entirely on its own comes out unnatural (edge breaths, "face"->"vase", "since"->"sinsa").
    # So each word is read as the second sentence after a short lead-in, "Now, listen to this one. <word>.",
    # and cut out at the pause between the two sentences (located with the model's own phoneme timestamps).
    def alone(toks):
        """A word or phrase read on its own needs a stressed syllable: in "than." or "get up." the library stresses nothing (weak forms are for sentences)."""
        ws = [t for t in toks if t.phonemes and re.search(r"[^\W\d_]", t.phonemes)]
        if not ws or any("ˈ" in t.phonemes for t in ws):
            return
        def hit(t):
            q = STRONG.get(t.phonemes, t.phonemes)
            t.phonemes = q if "ˈ" in q else q.replace("ˌ", "ˈ", 1) if "ˌ" in q else re.sub(r"([AIOWYiuæɑɔəɐʌɛɪʊɜ])", r"ˈ\1", q, count=1)
        half = [t for t in ws if "ˌ" in t.phonemes and t.text != "I"]
        if len(ws) == 1: hit(ws[0])
        elif [t.text.lower() for t in ws[1:2]] == ["and"] and len(half) > 1: [hit(t) for t in half]   # ups and downs
        elif half: hit(half[-1])
        else: hit(next((t for t in reversed(ws) if t.text.lower() in ("get", "got", "been", "gone", "have")), ws[-1]))   # have to, get it; as for, be from

    LEAD = "Now, listen to this one."              # leaves the longest clean pause before the word (2026-12-22 test: at least 145 ms)
    LEAD2 = "This is the next one."                # for a word that does not come out right after LEAD
    lead_n = len(phonemize(LEAD))

    def word_tokens(text):
        toks = phonemize(LEAD + " " + text)
        k = next((i for i, t in enumerate(toks[:lead_n]) if t.text == "one."), None)
        if k is not None:                          # "one. car.": spaCy sometimes takes "one." for an abbreviation, which would swallow the word
            head = phonemize(LEAD); head[-1].whitespace = toks[k].whitespace; toks = head + toks[k + 1:]
        return toks, toks[lead_n:]

    def synth_lead(toks, lead, speed, seed):
        """alt "L<n>". A few short sentences have a trace of noise at the beginning or the end with every seed ("Good morning, everyone(z)."); read after a lead-in they are clean."""
        head = phonemize(lead); head[-1].whitespace = " "
        return synth_word(head + toks, speed, seed, len(head))

    def synth_word(toks, speed, seed, lead_n=lead_n):
        torch.manual_seed(seed)
        chunks = [c for c in pipe.en_tokenize(toks) if c[1]]
        if len(chunks) != 1:
            raise RuntimeError("lead-in split into several chunks")
        gs, ps, tks = chunks[0]
        out = KPipeline.infer(model, ps[:510], pack, speed)
        KPipeline.join_timestamps(tks, out.pred_dur)
        a = out.audio.numpy()
        t_end = tks[lead_n - 1].end_ts; t_start = tks[lead_n].start_ts
        cut = int(((t_end + t_start) / 2) * SR)
        fr = 240; lo = max(0, cut - 3600); hi = max(lo + 1, min(len(a) - fr, cut + 3600))
        e = [(float(np.sqrt(np.mean(a[i:i + fr] ** 2))), i) for i in range(lo, hi, 120)]
        cut = min(e)[1] + fr // 2
        return a[cut:]

    if os.environ.get("PS_TEST"):                   # debug: phonemes for lines on stdin
        for line in sys.stdin:
            line = line.strip()
            if line:
                if os.environ["PS_TEST"] == "tokens":               # input: finished speech text; output: every token
                    print(json.dumps([[t.text, t.phonemes, t.tag] for t in phonemize(line)], ensure_ascii=False)); continue
                print(line, "->", " ".join((t.phonemes or "") for t in phonemize(speech_text_sentence(line))))
        print("UNKNOWN:", sorted(set(unknown))); return
    only = set(json.load(open(ONLY))) if ONLY else None
    items = []
    # ---- words (shared folder; heteronyms get a POS-specific file)
    if do_w:
        for wd in data["words"]:
            w, pos = wd["w"], wd["pos"]
            text = speech_text_word(w)
            if not re.search(r"[A-Za-z]", text):
                continue
            slug = word_key(w)
            pc = pos_class(pos)
            all_w, toks_w = word_tokens(text)
            key = slug
            single = re.fullmatch(r"[A-Za-z'-]+\.", text) is not None
            if single:
                bare = text.lower().strip(".")
                def sense(cls):                          # how the word is read as a noun / verb / adjective
                    x = [t for t in phonemize({"n": "the ", "v": "to ", "adj": "very "}[cls] + text) if t.text.lower() == bare]
                    return x[-1].phonemes if x else None
                head = [t for t in toks_w if t.text.lower() == bare]
                if head and bare in readings.DEFAULT:
                    head[0].phonemes = sense(readings.DEFAULT[bare])
                p = sense(pc) if head and pc in ("n", "v", "adj") else None
                if p and p != head[0].phonemes:
                    head[0].phonemes = p
                    key = slug + "_" + pc
            alone(toks_w)
            for t in toks_w:                             # "as something as something" is heard as "is something" when the second as is weak
                if t.phonemes == "æz" and "something as " in text: t.phonemes = "ˌæz"
            if single and head and bare in readings.ALONE:
                head[0].phonemes = readings.ALONE[bare]
            ps = " ".join(t.phonemes or "" for t in toks_w)
            if not re.search(r"[^\W\d_]", ps):
                raise RuntimeError(f"no phonemes for {w!r}")
            path = os.path.join(AUD, "w", key + EXT)
            items.append({"kind": "w", "w": w, "pos": pos, "key": key, "text": text, "ps": ps, "file": os.path.relpath(path, os.path.dirname(AUD))})
            if only is not None and "w:" + key not in only:
                continue
            if os.path.exists(path) and not force and (not changed_only or prev.get(items[-1]["file"]) == (text, ps)):
                continue
            if dry:
                print("CHANGED W", key, "|", text, "|", prev.get(items[-1]["file"], (None, None))[1], "->", ps, flush=True); continue
            lead = str(ALT.get("w:" + key, "")).startswith("L")
            a = synth_lead(toks_w, LEAD2, SPEED_WORD, clip_seed("w", key)) if lead else synth_word(all_w, SPEED_WORD, clip_seed("w", key))
            encode(fade_end(finish(a, (0.08, 0.15)), ALT.get("w:" + key), 0.15), path, 48)
            print("W", key, "|", text, "|", ps, flush=True)
    # ---- sentences (per paper)
    if do_s:
        for st in data["sentences"]:
            en = st["en"]
            text = speech_text_sentence(en)
            if not re.search(r"[A-Za-z]{2,}", text) or text.strip(" .") == "blank":
                continue
            key = fnv8(norm_sentence(en))
            path = os.path.join(AUD, "s", pid, key + EXT)
            one = len(text.split()) == 1                 # "Tips." alone is unsteady ("tepsa"): one word is recorded like the word files, after a lead-in
            all_s, toks_s = word_tokens(text) if one else (None, phonemize(text))
            if one: alone(toks_s)
            ps = " ".join((t.phonemes or "") for t in toks_s)
            items.append({"kind": "s", "sec": st["sec"], "en": en, "key": key, "text": text, "file": os.path.relpath(path, os.path.dirname(AUD)), "ps": ps})
            if only is not None and "s:" + key not in only:
                continue
            if os.path.exists(path) and not force and (not changed_only or prev.get(items[-1]["file"]) == (text, ps)):
                continue
            if dry:
                print("CHANGED S", key, "|", text, "\n   old:", prev.get(items[-1]["file"]), "\n   new:", ps, flush=True); continue
            if str(ALT.get("s:" + key, "")).startswith("L"): a = synth_lead(toks_s, LEAD2 if one else LEAD, SPEED_SENT, clip_seed("s", key))
            else: a = synth_word(all_s, SPEED_SENT, clip_seed("s", key)) if one else synth_tokens(toks_s, SPEED_SENT, clip_seed("s", key))
            encode(fade_end(finish(a, (0.06, 0.18)), ALT.get("s:" + key), 0.18), path, 32)
            print("S", key, "|", text, flush=True)
    os.makedirs(RECORDS, exist_ok=True)
    print("UNKNOWN TOKENS:", sorted(set(unknown)))
    if dry:
        return
    json.dump({"id": pid, "unknown": sorted(set(unknown)), "items": items}, open(os.path.join(RECORDS, pid + ".items.json"), "w"), ensure_ascii=False, indent=1)
    print("DONE", pid, sum(1 for i in items if i["kind"] == "w"), "words", sum(1 for i in items if i["kind"] == "s"), "sentences")

if __name__ == "__main__":
    main()
