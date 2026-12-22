import glob,subprocess,numpy as np,sys,json,os
from concurrent.futures import ThreadPoolExecutor
A='/home/user/tutorialwebsite/audio/w/'
def one(f):
    a=np.frombuffer(subprocess.run(["ffmpeg","-v","quiet","-i",f,"-f","f32le","-ac","1","-ar","24000","-"],capture_output=True).stdout,np.float32)
    n=len(a)//120;r=np.sqrt((a[:n*120].reshape(n,120)**2).mean(1))+1e-9;db=20*np.log10(r/r.max())   # 5ms frames, relative dB
    # 开头孤立的小声：前 40ms 内高于 -45dB，随后至少 25ms 低于 -50dB，再才是单词
    first=np.flatnonzero(db>-45);s0=int(first[0]) if len(first) else 0
    i=s0
    while i<n and db[i]>-48:i+=1
    j=i
    while j<n and db[j]<=-48:j+=1
    blip=(i-s0)*5; gap=(j-i)*5; blv=float(db[s0:i].max()) if i>s0 else -99
    # 结尾同样
    l=int(first[-1]);k=l
    while k>=0 and db[k]>-48:k-=1
    m=k
    while m>=0 and db[m]<=-48:m-=1
    return os.path.basename(f)[:-4],round(float(db[:4].max()),1),s0*5,blip,gap,round(blv,1),(l-k)*5,(k-m)*5,round(float(db[k+1:l+1].max()),1) if l>k else -99,round(len(a)/24000,2)
F=sorted(glob.glob(A+'*.mp3'));p=int(sys.argv[1]);F=F[p::4]
with ThreadPoolExecutor(2) as ex: R=list(ex.map(one,F))
json.dump(R,open(f'/tmp/claude-0/s/505180673132/scratchpad/gh/on{p}.json','w'))
