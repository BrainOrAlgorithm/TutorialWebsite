"""Sort every clip whose Whisper transcript differs from its text into:
   homophone  - the transcript sounds exactly the same (same phonemes), e.g. meat/meet  -> fine
   REVIEW     - different sounds -> a human must check
Output: summary + REVIEW list."""
import json, os, re, sys, glob, warnings
warnings.filterwarnings("ignore")
from misaki import en
g2p = en.G2P(trf=False, british=False, fallback=None)
REC = "/home/user/tutorialwebsite/tools/tts/records"
def ph(t):
    t = re.sub(r"^\s*next word[\s,.:]*", "", t, flags=re.I)
    ps, _ = g2p(t)
    return re.sub(r"[ˈˌ\s,.!?;:\"'—–\-]", "", ps or "")
tot = hom = 0; rev = []
for f in sorted(glob.glob(REC + "/*.verify.json")):
    pid = os.path.basename(f)[:-12]
    for r in json.load(open(f)):
        if r["wer"] == 0: continue
        tot += 1
        a, b = ph(r["text"]), ph(r["asr"])
        if a and a == b: hom += 1
        else: rev.append(f'{pid}\t{r["kind"]}\t{r["key"]}\twer={r["wer"]}\t{r["text"]}\t|ASR: {r["asr"].strip()}')
print(f"flagged {tot}, same-sound (fine) {hom}, to review {len(rev)}")
print("\n".join(rev))
