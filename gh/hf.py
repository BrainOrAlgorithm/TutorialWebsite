"""end-of-sentence noise: sentences that end in a vowel, n, m, l, r must not end with hiss. usage: hf.py part nparts"""
import json,glob,sys,subprocess,os,re,numpy as np
p,n=int(sys.argv[1]),int(sys.argv[2]);new={}
for f in glob.glob('final/redo/R-*/*.listen.json'):
    for c in json.load(open(f))['clips']: new[c['kind'],c['key']]=(f"{os.path.dirname(f)}/{c['kind']}/{c['key']}.opus",c['ps'])
seen={}
for f in sorted(glob.glob('final/rec/*.listen.json')):
    d=json.load(open(f))
    for c in d['clips']:
        k=(c['kind'],c['key'])
        if k in seen: continue
        seen[k]=new.get(k) or (f"final/audio/w/{k[1]}.opus" if k[0]=='w' else f"final/audio/s/{d['id']}/{k[1]}.opus",c['ps']);seen[k]=(*seen[k],c['text'])
L=sorted(seen.items())[p::n];o=open(f'hf{p}.txt','w');win=np.hanning(480)
for (t,k),(f,ps,text) in L:
    q=re.sub(r"[^A-Za-zæɑɔəɐʌᵊᵻɜɪʊɛɡʤʧŋɹɾʃʒθðʔ]","",ps)
    if not q: continue
    x=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','quiet','-i',f,'-f','f32le','-ac','1','-ar','24000','-'],capture_output=True).stdout,np.float32)
    m=(len(x)-480)//120
    if m<20: o.write(f"{t} {k} SHORT\n");continue
    P=np.abs(np.fft.rfft(np.lib.stride_tricks.sliding_window_view(x,480)[::120][:m]*win))**2   # 20 ms windows every 5 ms, 50 Hz bins
    lo=10*np.log10(P[:,2:60].sum(1)+1e-9);hi=10*np.log10(P[:,80:220].sum(1)+1e-9);top=lo.max()  # 0.1-3 kHz and 4-11 kHz
    v=np.flatnonzero(lo>top-22);e=v[-1]                                                        # end of the last voiced stretch
    tail=hi[max(0,e-6):];b=int(tail.argmax());r=tail[b]-top                                      # hiss at the end, relative to the loudest voice
    ref=np.median(hi[max(0,e-60):max(1,e-10)])-top                                             # usual hiss level just before
    s=v[0];h=hi[:s+4];rs=h.max()-top
    o.write(f"{t} {k}\t{q[-1]}\t{q[0]}\t{r:.1f}\t{ref:.1f}\t{b*5}\t{rs:.1f}\t{len(q)}\t{text[:60]}\n")
o.close()
