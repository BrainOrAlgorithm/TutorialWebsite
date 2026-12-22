"""List every reading a person should look at (README §5, step 4).  Whisper cannot find these mistakes: it compares with
the text after conversion, and it "hears" the right word even when the wrong sound was made.

Usage: tools/tts/.venv/bin/python tools/tts/check_readings.py <ids-file> [out_dir]        (one paper id per line; default out_dir: tools/tts/logs/readings)
  rewrites.txt   sentences / entries whose spoken text is not simply the printed text
  dictionary.txt words whose phonemes differ from the CMU Pronouncing Dictionary (needs: uv pip install cmudict)
  unknown.txt    words that are not in CMUdict (names, pinyin, new words), with their phonemes
  tokens.json    every text with its words and phonemes
  two_ways.txt   words read in more than one way, with the words around every occurrence
"""
import collections, glob, json, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
IDS = sys.argv[1]
OUT = os.path.abspath(sys.argv[2]) if len(sys.argv) > 2 else os.path.join(HERE, "logs", "readings")
os.makedirs(OUT, exist_ok=True)

def rules():                                          # the text rules of gen_audio.py, without loading the model
    src = open(os.path.join(HERE, "gen_audio.py"), encoding="utf-8").read().split("# " + "-" * 64 + " audio helpers")[0]
    argv, sys.argv = sys.argv, ["gen_audio.py", "none"]
    g = {"__file__": os.path.join(HERE, "gen_audio.py"), "__name__": "rules"}
    exec(compile(src, "gen_audio.py", "exec"), g); sys.argv = argv
    return g

g = rules(); S, W = {}, {}
for pid in open(IDS).read().split():                   # everything that is read aloud, taken from the papers themselves
    d = json.loads(subprocess.run(["node", os.path.join(HERE, "extract.js"), pid], capture_output=True, text=True, check=True).stdout)
    for i in d["sentences"]: S.setdefault(i["en"], g["speech_text_sentence"](i["en"]))
    for i in d["words"]: W.setdefault(i["w"], g["speech_text_word"](i["w"]))
plain = lambda x: re.sub(r"[^a-z0-9']+", " ", g["norm_sentence"](x).lower()).strip()
with open(os.path.join(OUT, "rewrites.txt"), "w", encoding="utf-8") as f:
    for a, b in list(S.items()) + list(W.items()):
        if plain(a) != plain(b): f.write(f"- {a}\n+ {b}\n")

# ---- phonemes of every token, four processes
lines = [x for x in dict.fromkeys(list(S.values()) + list(W.values())) if x.strip()]
parts = [lines[i::4] for i in range(4)]; env = {**os.environ, "PS_TEST": "tokens", "OMP_NUM_THREADS": "1"}
some = open(IDS).read().split()[0]
ps = [subprocess.Popen([sys.executable, os.path.join(HERE, "gen_audio.py"), some], stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                       stderr=subprocess.DEVNULL, text=True, env=env) for _ in parts]
import threading
res = [None] * 4
def run(k): res[k] = [json.loads(l) for l in ps[k].communicate("\n".join(parts[k]) + "\n")[0].split("\n") if l.startswith("[")]
th = [threading.Thread(target=run, args=(k,)) for k in range(4)]; [t.start() for t in th]; [t.join() for t in th]
assert all(len(r) == len(p) for r, p in zip(res, parts)), "token output is incomplete"
toks = [t for r in res for t in r]
json.dump([[l, T] for k in range(4) for l, T in zip(parts[k], res[k])], open(os.path.join(OUT, "tokens.json"), "w", encoding="utf-8"), ensure_ascii=False)

two = collections.defaultdict(lambda: collections.defaultdict(list)); count = collections.Counter(); example = {}
for T in toks:
    for i, (t, p, _) in enumerate(T):
        if not t or not re.search("[A-Za-z]", t): continue
        around = " ".join(x[0] for x in T[max(0, i - 4):i]) + f" <{t}> " + " ".join(x[0] for x in T[i + 1:i + 4])
        two[t.lower().replace("’", "'")][re.sub("[ˈˌ]", "", p or "").replace("ᵻ", "ɪ")].append(around)
        count[(t, p or "")] += 1; example.setdefault((t, p or ""), around)
with open(os.path.join(OUT, "two_ways.txt"), "w", encoding="utf-8") as f:
    weak = set("a the to and of in on at for from as or an i my your you we he she that this it is are was were be been have has had can could would should will".split())
    for w in sorted(two):
        if len(two[w]) > 1 and w not in weak:
            for p, x in two[w].items(): f.write(f"## {w} /{p}/ x{len(x)}\n" + "".join(f"   {c}\n" for c in x))

# ---- compare with CMUdict
try:
    import cmudict
    entries = cmudict.dict()
except ImportError:
    entries = {}; print("cmudict is not installed: dictionary.txt was not written")
A = dict(zip("AA AE AH AO AW AY B CH D DH EH ER EY F G HH IH IY JH K L M N NG OW OY P R S SH T TH UH UW V W Y Z ZH".split(),
             "ɑ æ ʌ ɔ W I b ʧ d ð ɛ ɜɹ A f ɡ h ɪ i ʤ k l m n ŋ O Y p ɹ s ʃ t θ ʊ u v w j z ʒ".split()))
def cmu(pron):
    o = ""
    for x in pron:
        b, st = A[x.rstrip("012")], x[-1]
        o += ("ˈ" if st == "1" else "") + (("ə" if b == "ʌ" else "əɹ" if b == "ɜɹ" else b) if st == "0" else b)
    return o
def norm(p):                                          # differences that are only notation or a weak vowel do not count
    for a, b in (("ˌ", ""), ("T", "t"), ("ᵊ", "ə"), ("ᵻ", "ɪ"), ("ɾ", "t"), ("ʔ", "t"), ("ɐ", "ə")): p = p.replace(a, b)
    o, st = "", False
    for ch in p:
        if ch == "ˈ": st = True; continue
        if ch in "ɑæʌɔWIɛɜAɪiOYʊuəo":
            v = {"ɔ": "ɑ", "ɜ": "ʌ", "o": "O"}.get(ch, ch)
            if not st and v in "əɪʌɛʊiu": v = "ə"
            o += v; st = False
        else: o += ch
    for a, b in (("ʊɹ", "ɑɹ"), ("Oɹ", "ɑɹ"), ("ju", "u"), ("jə", "ə"), ("hw", "w")): o = o.replace(a, b)
    return re.sub(r"(?<=[bdfɡklmnpstvzθðʃʒʧʤ])ə(?=[lnmɹ])", "", o).replace("ɹɹ", "ɹ").replace("ʌ", "ə")
if entries:
    n = 0
    with open(os.path.join(OUT, "dictionary.txt"), "w", encoding="utf-8") as f:
        for (t, p), c in sorted(count.items(), key=lambda x: x[0][0].lower()):
            w = t.lower().replace("’", "'").strip("'"); d = [cmu(x) for x in entries.get(w, [])]
            if d and norm(p) not in {norm(x) for x in d}: n += 1; f.write(f"{t} {p} | CMU: {' / '.join(d)} | x{c} | {example[(t, p)]}\n")
    print("dictionary.txt:", n, "words to look at")
    with open(os.path.join(OUT, "unknown.txt"), "w", encoding="utf-8") as f:
        for (t, p), c in sorted(count.items(), key=lambda x: x[0][0].lower()):
            if t.lower().replace("’", "'").strip("'") not in entries: f.write(f"{t} {p} x{c} | {example[(t, p)]}\n")
print("written to", OUT)
