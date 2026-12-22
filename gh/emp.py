import sys,os
sys.path.insert(0,'/home/user/tutorialwebsite/tools/tts')
os.environ['HF_HUB_OFFLINE']='1'
from kokoro import KPipeline
p=KPipeline(lang_code='a',repo_id='hexgrad/Kokoro-82M',model=False)
L="Now, listen to this one."
for w in ('car.','officer.','tells.','book.','cars.'):
    ps,t=p.g2p(L+" "+w);print(repr(w),repr(ps),[(x.text,x.phonemes,x.whitespace) for x in t][5:])
