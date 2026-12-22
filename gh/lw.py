"""left words: phoneme check again with "Next word," in front (the model is unsure about a word standing alone)"""
import json,glob,sys,re,os,numpy as np,torch
T='/home/user/tutorialwebsite/tools/tts/';sys.path.insert(0,T);import phones as P,subprocess
CAR=np.concatenate([np.fromfile(T+'carrier_next_word.f32',np.float32),np.zeros(3200,np.float32)])
def ld(p): return np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','quiet','-i',p,'-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout,np.float32)
@torch.inference_mode()
def lp(path):
    x=np.concatenate([np.zeros(1600,np.float32),CAR,ld(path),np.zeros(1600,np.float32)]);x=(x-x.mean())/np.sqrt(x.var()+1e-7)
    return torch.log_softmax(P.model()['m'](torch.from_numpy(x)[None]).logits[0],-1).numpy()
P.logp=lp
for f in sorted(glob.glob('final/redo/R-*/*.listen.json')):
    for c in json.load(open(f))['clips']:
        one=c['kind']=='w' or len(c['text'].split())==1
        if c['ok'] or not one: continue
        p=f"{os.path.dirname(f)}/{c['kind']}/{c['key']}.opus";ps='nˈɛkst wˈɜɹd '+c['ps']
        _,said,weak,extra=P.compare(p,ps);d=[x for x in P.differences(ps,weak,extra,said=said)]
        print(c['key'],'|',c['ps'],'|',said,'|',[tuple(x) for x in d],'| was',[tuple(x) for x in c['diff']],c['bad'],flush=True)
