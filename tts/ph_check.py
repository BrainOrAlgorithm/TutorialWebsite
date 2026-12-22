import sys, json, re
sys.path.insert(0, "/home/user/tutorialwebsite/tools/tts")
import warnings; warnings.filterwarnings("ignore")
from kokoro import KPipeline
pipe = KPipeline(lang_code="a", model=False)
for line in sys.stdin:
    t = line.rstrip("\n")
    if not t: continue
    ps, toks = pipe.g2p(t)
    print(f"{t}\t{ps}")
