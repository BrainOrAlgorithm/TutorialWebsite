"""third judge: a phoneme recogniser (no language model, cannot "correct" spelling).
For a clip: force-align the intended phonemes (CTC), give every phoneme its score, and compare the intended reading with what Whisper heard."""
import json,os,re,sys,subprocess,glob
os.environ['HF_HUB_OFFLINE']='1'
import numpy as np, torch
torch.set_num_threads(int(os.environ.get('PH_T','2')))
from transformers import Wav2Vec2ForCTC
P=glob.glob(os.path.expanduser('~/.cache/huggingface/hub/models--facebook--wav2vec2-lv-60-espeak-cv-ft/snapshots/*/'))[0]
VOC=json.load(open(P+'vocab.json'));INV={v:k for k,v in VOC.items()};BL=VOC['<pad>']
M=Wav2Vec2ForCTC.from_pretrained(P).eval()
# Kokoro/misaki symbols -> groups of espeak symbols that count as the same sound
SAME={'A':['eɪ'],'I':['aɪ'],'O':['oʊ'],'W':['aʊ'],'Y':['ɔɪ'],'ʤ':['dʒ'],'ʧ':['tʃ'],'T':['ɾ','t','d'],'t':['t','ɾ','ʔ'],'d':['d','ɾ'],'ɹ':['ɹ'],'ɡ':['ɡ','g'],
 'i':['i','iː','ɪ' ],'u':['uː','u','ʊ'],'ɑ':['ɑː','ɑ','ɔ','ɔː','ʌ'],'ɔ':['ɔː','ɔ','ɑː','ɑ','oː'],'ə':['ə','ʌ','ᵻ','ɐ','ɪ','ɚ'],'ɐ':['ɐ','ə','ʌ','eɪ'],'ʌ':['ʌ','ə','ɐ'],'ᵊ':['ə','ᵻ','ɪ',''],'ᵻ':['ᵻ','ɪ','ə'],
 'ɜ':['ɜː','ɚ','ɜ'],'æ':['æ'],'ɛ':['ɛ'],'ɪ':['ɪ','ᵻ','i'],'ʊ':['ʊ','u'],'n':['n','n̩'],'l':['l','əl'],'j':['j',''],'h':['h',''],'ŋ':['ŋ'],'ʔ':['ʔ','t','']}
COMBO={'ɑɹ':['ɑːɹ'],'ɔɹ':['ɔːɹ','oːɹ'],'ɛɹ':['ɛɹ'],'ɪɹ':['ɪɹ'],'ʊɹ':['ʊɹ','ɔːɹ','oːɹ'],'əɹ':['ɚ'],'ɜɹ':['ɜː','ɚ'],'ᵊl':['əl','l'],'Iəɹ':['aɪɚ'],'Iə':['aɪə'],'iə':['iə']}
def toks(ps):
    s=re.sub(r"[ˈˌː\s.,!?;:—…“”\"'‘’()\-–]",'',ps);o=[];i=0
    while i<len(s):
        for L in (3,2):
            if s[i:i+L] in COMBO: o.append((s[i:i+L],[VOC[x] for x in COMBO[s[i:i+L]] if x in VOC]));i+=L;break
        else:
            c=s[i];o.append((c,[VOC[x] for x in SAME.get(c,[c]) if x in VOC]));i+=1
    return [(c,v) for c,v in o if v]
def load(p): 
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','quiet','-i',p,'-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout,np.float32)
    return x
@torch.inference_mode()
def lp(p):
    x=load(p); x=np.concatenate([np.zeros(1600,np.float32),x,np.zeros(1600,np.float32)]); x=(x-x.mean())/np.sqrt(x.var()+1e-7)
    return torch.log_softmax(M(torch.from_numpy(x)[None]).logits[0],-1).numpy()
def free(l):
    a=l.argmax(1);o=[];q=-1
    for k in a:
        if k!=q and k!=BL: o.append(INV[k])
        q=k
    return ' '.join(o)
def align(l,ps):
    """CTC Viterbi; -> (mean log-prob per frame total, [(symbol, best posterior of the phoneme, what the model prefers there)])"""
    t=toks(ps);N=len(t);Tn=len(l);S=2*N+1
    em=np.full((Tn,S),-1e9,np.float32);em[:,0::2]=l[:,[BL]]
    for i,(c,v) in enumerate(t): em[:,2*i+1]=l[:,v].max(1)
    d=np.full(S,-1e9);d[0]=em[0,0];d[1]=em[0,1];B=np.zeros((Tn,S),np.int8)
    for f in range(1,Tn):
        a=d;b=np.concatenate([[-1e9],d[:-1]]);c=np.concatenate([[-1e9,-1e9],d[:-2]]);c[0::2]=-1e9
        for i in range(1,N):
            if set(t[i][1])&set(t[i-1][1]): c[2*i+1]=-1e9
        q=np.stack([a,b,c]);k=q.argmax(0);B[f]=k;d=q[k,np.arange(S)]+em[f]
    s=S-1 if d[-1]>=d[-2] else S-2;tot=d[s];path=[s]
    for f in range(Tn-1,0,-1): s=s-B[f,s];path.append(s)
    path=path[::-1];r=[]
    for i,(c,v) in enumerate(t):
        fr=[f for f in range(Tn) if path[f]==2*i+1];j=max(fr,key=lambda f:em[f,2*i+1]);w=l[max(0,j-1):j+2].max(0);w=w.copy();w[BL]=-1e9
        r.append((c,round(float(em[j,2*i+1]),2),INV[int(w.argmax())]))
    return float(tot),r
