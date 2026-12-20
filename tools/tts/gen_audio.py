"""泉城题库 · 自制英语发音生成脚本（单词 + 句子），详细说明见同目录 README.md。

Generate word + sentence audio for one paper with Kokoro-82M (voice af_heart, speed 0.95),
MP3 VBR q8, mono, 24 kHz.  Output is bit-for-bit reproducible: every clip is synthesised with
its own fixed random seed, a fixed thread count and CPU kernels capped at AVX2 (see README §6).

Usage (run from anywhere):
  tools/tts/.venv/bin/python tools/tts/gen_audio.py <paperId> [--words-only|--sentences-only]
         [--force] [--changed|--dry] [--paper-file F] [--audio-root DIR] [--records-dir DIR]
Writes <audio-root>/w/<slug>.mp3            (word clips, shared by all papers)
       <audio-root>/s/<paperId>/<fnv8>.mp3  (sentence clips, one folder per paper)
       <records-dir>/<paperId>.items.json   (exactly what was spoken for every clip: text + phonemes)
Existing MP3 files are never overwritten unless --force is given.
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
    """Each clip gets its own fixed random seed, derived from its file key (README §6)."""
    return int(fnv8(kind + ":" + key), 16)

def word_slug(w):
    k = w.lower().replace("’", "'").replace("‘", "'")
    k = re.sub(r"[^a-z0-9]+", "-", k).strip("-")
    return k[:80]

def pos_class(pos):
    p = (pos or "").lower().strip()
    if re.fullmatch(r"(n|v|vt|vi|adj|adv)\.?", p):
        return {"vt": "v", "vi": "v"}.get(p.rstrip("."), p.rstrip("."))
    return ""

# ---------------------------------------------------------------- text for speech
CJK = r"\u3000-\u303f\u3400-\u9fff\uff00-\uffef"
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty".split()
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
    if mm == 0:
        words = n2w(h) + ("" if ap else " o'clock")
    elif mm < 10:
        words = n2w(h) + " oh " + ONES[mm]
    else:
        words = n2w(h) + " " + n2w(mm)
    return words + (" " + ap if ap else "")
UNITS = {"km": "kilometers", "kg": "kilograms", "cm": "centimeters", "mm": "millimeters", "ml": "milliliters",
         "m": "meters", "g": "grams", "km/h": "kilometers per hour", "mph": "miles per hour"}
def numbers_units(s):
    s = re.sub(r"(\d)\s*(?:℃|°C)", r"\1 degrees Celsius", s)
    s = re.sub(r"(\d)\s*°F", r"\1 degrees Fahrenheit", s)
    s = re.sub(r"(\d)\s*°", r"\1 degrees", s)
    s = re.sub(r"\b(\d{1,2}):(\d{2})(?:\s*(a\.m\.|p\.m\.|am\b|pm\b))?", lambda m: clock(m), s)
    s = re.sub(r"(\d)\s*(km/h|km|kg|cm|mm|ml|mph|m|g)\b(?!\.\w)", lambda m: m.group(1) + " " + UNITS[m.group(2)], s)
    return s

def speech_text_sentence(en):
    s = en
    s = re.sub(r"\s*[（(][^()（）]*[" + CJK + r"][^()（）]*[)）]", "", s)   # (参与者) glosses
    s = re.sub(r"【([^】]*)】", r"\1.", s)
    s = re.sub(r"^\s*(?:[(（]?\d{1,2}[.)）、]|[\u2460-\u2473])\s*(?=[A-Za-z\"“])", "", s)   # list numbers "2. Sign up" read as "two sign up"
    s = re.sub(r"[•●▪◆★☆☁✓✔►▶■□◇※]+", " ", s)
    s = s.replace("｜", ". ").replace("|", ". ")
    s = re.sub(r"(\d)\s*[–—]\s*(\d)", r"\1 to \2", s)                   # 2–4 people
    s = re.sub(r"(a\.m\.|p\.m\.)\s*[–—-]\s*", r"\1 to ", s)
    s = numbers_units(s)
    s = re.sub(r"\s*[—–]\s*", ", ", s)
    s = s.replace("&", " and ")
    s = re.sub(r"[" + CJK + r"]+", " ", s)
    s = re.sub(r"_{2,}", " ", s)
    s = re.sub(r"\s+", " ", s).strip(" ,;")
    if s and s[-1] not in ".!?\"'":
        s += "."
    return s

ARTICLES = {"a", "an", "the"}
def speech_text_word(w):
    s = w.strip()
    s = re.sub(r"\s*\+\s*(n|v|adj|adv|doing|to do)\.?\s*$", "", s)              # call sb + n.
    s = re.sub(r"\bsb\.?\s*/\s*sth\.?", "somebody", s)
    s = re.sub(r"\bsth\.?\s*/\s*sb\.?", "something", s)
    s = re.sub(r"\bsb\.?'s\b|\bsb's\b", "somebody's", s)
    s = re.sub(r"\bsb\b\.?", "somebody", s)
    s = re.sub(r"\bsth\b\.?", "something", s)
    s = re.sub(r"\bdo\s+somebody\b", "do somebody", s)
    s = s.replace("…", "...")
    # "... " placeholders: after an article -> drop; at the end -> drop; elsewhere -> "something"
    toks = s.split()
    out = []
    for i, t in enumerate(toks):
        if re.fullmatch(r"\.{2,}\??", t):
            prev = out[-1].lower() if out else ""
            if i == len(toks) - 1 or prev in ARTICLES:
                if t.endswith("?") and out:
                    out[-1] += "?"
                continue
            out.append("something" + ("?" if t.endswith("?") else ""))
        else:
            out.append(t)
    s = " ".join(out)
    if "something" in s and re.search(r"\.{2,}", w) and re.search(r"\b(about|of|as|into|from|to|for|with|at|in|on|out of)$", s):
        s += " something"
    s = re.sub(r"[()（）]", "", s)
    if "/" in s:                                                              # alternatives: take the first
        s = re.split(r"\s*/\s*", s)[0] if not re.search(r"\w/\w", s) else re.sub(r"(\w+)/\w+", r"\1", s)
    s = numbers_units(s)
    s = re.sub(r"[" + CJK + r"]+", " ", s)
    s = re.sub(r"\s+", " ", s).strip(" ,;")
    if s and s[-1] not in ".!?":
        s += "."
    return s

# ---------------------------------------------------------------- audio helpers
def trim(a, thr_db=-45, pad_s=(0.06, 0.10)):
    if len(a) == 0:
        return a
    env = np.abs(a)
    thr = 10 ** (thr_db / 20) * max(env.max(), 1e-6)
    idx = np.where(env > thr)[0]
    if len(idx) == 0:
        return a
    s = max(0, idx[0] - int(pad_s[0] * SR))
    e = min(len(a), idx[-1] + int(pad_s[1] * SR))
    a = a[s:e].copy()
    f = int(0.008 * SR)                       # 8 ms fades, no clicks
    if len(a) > 2 * f:
        a[:f] *= np.linspace(0, 1, f)
        a[-f:] *= np.linspace(1, 0, f)
    return a

def encode_mp3(a, path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    pcm = (np.clip(a, -1, 1) * 32767).astype("<i2").tobytes()
    tmp = f"{path}.{os.getpid()}.part"           # write to a temp file, then rename: a half-written MP3 never exists
    subprocess.run(["ffmpeg", "-v", "quiet", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-",
                    "-c:a", "libmp3lame", "-q:a", "8", "-ar", str(SR), "-ac", "1",
                    "-map_metadata", "-1", "-id3v2_version", "0", "-write_id3v1", "0", "-f", "mp3", tmp],
                   input=pcm, check=True)
    os.replace(tmp, path)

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
    from pinyin import pinyin_phonemes, SURNAMES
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
        pin = {id(t): pinyin_phonemes(t.text.replace("’", "'")) for t in words if cap(t)}
        mark = set(id(t) for t in words if cap(t) and pin.get(id(t)) and bad(t))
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
            # Tang Dynasty
            if nxt is not None and adjacent(t, nxt) and nxt.text == "Dynasty":
                mark.add(id(t))
        for t in words:
            if id(t) in mark:
                t.phonemes = pin[id(t)]
        PHRASES = {("hong", "kong"): ("hˈɑŋ", "kˌɑŋ"), ("tai", "chi"): ("tˈI", "ʧˈi")}   # English forms, not pinyin
        for i, t in enumerate(words[:-1]):
            ph = PHRASES.get((t.text.lower(), words[i + 1].text.lower()))
            if ph and adjacent(t, words[i + 1]):
                t.phonemes, words[i + 1].phonemes = ph
                mark.add(id(t)); mark.add(id(words[i + 1]))
        for t in words:                                  # accept: clear /æk-/ so learners hear it apart from except /ɪk-/
            if re.fullmatch(r"(?i)accept(s|ed|ing|able|ance)?", t.text or "") and (t.phonemes or "").startswith("əks"):
                t.phonemes = "æ" + t.phonemes[1:]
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
    # So each word is read as the second sentence after a short lead-in, "Say the word. <word>.",
    # and cut out at the pause between the two sentences (located with the model's own phoneme timestamps).
    LEAD = "Say the word."
    lead_n = len(phonemize(LEAD))

    def word_tokens(text):
        toks = phonemize(LEAD + " " + text)
        return toks, toks[lead_n:]

    def synth_word(toks, speed, seed):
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
        fr = 240; lo = max(0, cut - 2880); hi = max(lo + 1, min(len(a) - fr, cut + 2880))
        e = [(float(np.sqrt(np.mean(a[i:i + fr] ** 2))), i) for i in range(lo, hi, 120)]
        cut = min(e)[1] + fr // 2
        return a[cut:]

    if os.environ.get("PS_TEST"):                   # debug: phonemes for lines on stdin
        for line in sys.stdin:
            line = line.strip()
            if line:
                print(line, "->", " ".join((t.phonemes or "") for t in phonemize(speech_text_sentence(line))))
        print("UNKNOWN:", sorted(set(unknown))); return
    items = []
    # ---- words (shared folder; heteronyms get a POS-specific file)
    if do_w:
        for wd in data["words"]:
            w, pos = wd["w"], wd["pos"]
            text = speech_text_word(w)
            if not re.search(r"[A-Za-z]", text):
                continue
            slug = word_slug(w)
            pc = pos_class(pos)
            all_w, toks_w = word_tokens(text)
            key = slug
            single = re.fullmatch(r"[A-Za-z'-]+\.", text) is not None
            if single and pc in ("n", "v", "adj"):
                carrier = {"n": "the ", "v": "to ", "adj": "very "}[pc]
                toks = phonemize(carrier + text)
                tgt = [t for t in toks if t.text.lower() == text.lower().strip(".")]
                head = [t for t in toks_w if t.text.lower() == text.lower().strip(".")]
                if tgt and head and tgt[-1].phonemes and tgt[-1].phonemes != head[0].phonemes:
                    head[0].phonemes = tgt[-1].phonemes
                    key = slug + "_" + pc
            ps = " ".join(t.phonemes or "" for t in toks_w)
            path = os.path.join(AUD, "w", key + ".mp3")
            items.append({"kind": "w", "w": w, "pos": pos, "key": key, "text": text, "ps": ps, "file": os.path.relpath(path, os.path.dirname(AUD))})
            if os.path.exists(path) and not force and (not changed_only or prev.get(items[-1]["file"]) == (text, ps)):
                continue
            if dry:
                print("CHANGED W", key, "|", text, "|", prev.get(items[-1]["file"], (None, None))[1], "->", ps, flush=True); continue
            a = synth_word(all_w, SPEED_WORD, clip_seed("w", key))
            encode_mp3(trim(a), path)
            print("W", key, "|", text, "|", ps, flush=True)
    # ---- sentences (per paper)
    if do_s:
        for st in data["sentences"]:
            en = st["en"]
            text = speech_text_sentence(en)
            if not re.search(r"[A-Za-z]{2,}", text):
                continue
            key = fnv8(norm_sentence(en))
            path = os.path.join(AUD, "s", pid, key + ".mp3")
            toks_s = phonemize(text)
            ps = " ".join((t.phonemes or "") for t in toks_s)
            items.append({"kind": "s", "sec": st["sec"], "en": en, "key": key, "text": text, "file": os.path.relpath(path, os.path.dirname(AUD)), "ps": ps})
            if os.path.exists(path) and not force and (not changed_only or prev.get(items[-1]["file"]) == (text, ps)):
                continue
            if dry:
                print("CHANGED S", key, "|", text, "\n   old:", prev.get(items[-1]["file"]), "\n   new:", ps, flush=True); continue
            a = synth_tokens(toks_s, SPEED_SENT, clip_seed("s", key))
            encode_mp3(trim(a, pad_s=(0.05, 0.15)), path)
            print("S", key, "|", text, flush=True)
    os.makedirs(RECORDS, exist_ok=True)
    print("UNKNOWN TOKENS:", sorted(set(unknown)))
    if dry:
        return
    json.dump({"id": pid, "unknown": sorted(set(unknown)), "items": items}, open(os.path.join(RECORDS, pid + ".items.json"), "w"), ensure_ascii=False, indent=1)
    print("DONE", pid, sum(1 for i in items if i["kind"] == "w"), "words", sum(1 for i in items if i["kind"] == "s"), "sentences")

if __name__ == "__main__":
    main()
