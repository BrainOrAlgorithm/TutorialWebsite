"""try phoneme spellings for isolated words: expw.py file.json  [[label, expected text, ps], ...] -> two Whispers + phoneme model"""
import sys,os,json,re,subprocess,warnings;warnings.filterwarnings('ignore')
os.environ['HF_HUB_OFFLINE']='1';os.environ['ATEN_CPU_CAPABILITY']='avx2'
T='/home/user/tutorialwebsite/tools/tts/';sys.path.insert(0,T)
import numpy as np,torch;torch.set_num_threads(2)
import gen_audio as G, phones as P
from kokoro import KPipeline,KModel
from faster_whisper import WhisperModel
from faster_whisper.utils import download_model
SM=[] if os.environ.get("NOW") else [WhisperModel(download_model(a,revision=r),device='cpu',compute_type='int8',cpu_threads=2) for a,r in (("Systran/faster-whisper-small.en","d1d751a5f8271d482d14ca55d9e2deeebbae577f"),("Systran/faster-whisper-medium.en","a29b04bd15381511a9af671baec01072039215e3"))]
def asr(m,x): return ' '.join(s.text.strip() for s in m.transcribe(x,beam_size=5,language='en',condition_on_previous_text=False,vad_filter=False)[0])
CAR=np.concatenate([np.fromfile(T+'carrier_next_word.f32',np.float32),np.zeros(6000,np.float32)])
paths=G.model_paths()
import glob
model=KModel(repo_id='hexgrad/Kokoro-82M').eval();pipe=KPipeline(lang_code='a',repo_id='hexgrad/Kokoro-82M',model=model);pack=pipe.load_voice('af_heart')
LEAD="nˈW, lˈɪsᵊn tə ðɪs wˈʌn. "
D='/tmp/claude-0/s/505180673132/scratchpad/gh/ex/';os.makedirs(D,exist_ok=True)
def synth(ps,seed,word):
    torch.manual_seed(seed);a=KPipeline.infer(model,(LEAD if word else '')+ps,pack,0.95).audio.numpy()
    if not word: return a
    e=np.array([np.sqrt((a[i:i+240]**2).mean()) for i in range(0,len(a)-240,120)]);q=e<e.max()*0.01;best=(0,0);i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]: j+=1
            if i>120 and j<len(q)-3 and j-i>best[0]: best=(j-i,(i+j)//2)
            i=j
        else: i+=1
    return a[best[1]*120:]
for n,(lab,text,ps) in enumerate(json.load(open(sys.argv[1]))):
    word=not lab.startswith('S:')
    for sd in range(int(sys.argv[2]) if len(sys.argv)>2 else 2):
        a=synth(ps,1000+sd,word);f=D+re.sub(r'\W+','-',lab)+f'_{sd}.opus';G.encode(G.finish(a,(0.08,0.15)),f,48)
        x=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','quiet','-i',f,'-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout,np.float32)
        if word: x=np.concatenate([CAR,x])
        h=[re.sub(r'^\W*next word\b\W*','',asr(m,x),flags=re.I) for m in SM];r=P.compare(f,ps)
        print(f"{text:22} {ps:24} {sd} | {' / '.join(h)[:70]:40} | {r[1]:30} | {[(w[2],w[3],w[4][0] if len(w)>4 else '') for w in r[2] if w[3]<-2]} {r[3]}",flush=True)
