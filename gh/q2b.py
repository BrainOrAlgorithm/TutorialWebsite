import subprocess,numpy as np,glob
from pesq import pesq
D='/tmp/claude-0/s/505180673132/scratchpad/gh/';ff=lambda a,**k:subprocess.run(["ffmpeg","-v","quiet","-y",*a],capture_output=True,**k).stdout
def dec(f,sr):return np.frombuffer(ff(["-i",f,"-f","f32le","-ac","1","-ar",str(sr),"-"]),np.float32)
R={}
for w in sorted(glob.glob(D+'raw*.npy')):
    a=np.load(w);pcm=(np.clip(a,-1,1)*32767).astype("<i2").tobytes();ff(["-f","s16le","-ar","24000","-ac","1","-i","-",D+"r.wav"],input=pcm);ref=dec(D+"r.wav",16000)
    for n,ext,q in [("MP3 V8 现在","mp3",["-c:a","libmp3lame","-q:a","8"]),("MP3 V6","mp3",["-c:a","libmp3lame","-q:a","6"]),("MP3 V4","mp3",["-c:a","libmp3lame","-q:a","4"]),("MP3 V2","mp3",["-c:a","libmp3lame","-q:a","2"]),("MP3 V0","mp3",["-c:a","libmp3lame","-q:a","0"]),("Opus 32","ogg",["-c:a","libopus","-b:a","32k"]),("Opus 40","ogg",["-c:a","libopus","-b:a","40k"]),("AAC 48","m4a",["-c:a","aac","-b:a","48k"])]:
        f=D+"x."+ext;ff(["-i",D+"r.wav",*q,f]);y=dec(f,16000);c=np.correlate(y[:16000],ref[1600:9600],"valid");d=int(np.argmax(c))-1600;y=y[max(d,0):] if d>=0 else np.pad(y,(-d,0));k=min(len(y),len(ref))
        import os;R.setdefault(n,[]).append((pesq(16000,ref[:k],y[:k],'wb'),os.path.getsize(f)*8/len(a)*24))
for n,v in R.items():print(f"{n:12s} PESQ 平均 {np.mean([x[0] for x in v]):.2f} 最低 {min(x[0] for x in v):.2f} | {np.mean([x[1] for x in v]):.0f} kbps")
