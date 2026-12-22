# 现在的 MP3 设置和更高的设置比：和模型原始声音差多少
import os,sys,subprocess,json,random,numpy as np
for k,v in {"ATEN_CPU_CAPABILITY":"avx2","MKL_CBWR":"AVX2,STRICT","ONEDNN_MAX_CPU_ISA":"AVX2"}.items(): os.environ[k]=v
sys.path.insert(0,'/home/user/tutorialwebsite/tools/tts');import gen_audio as g
import torch;torch.set_num_threads(2)
from kokoro import KModel,KPipeline
mp=g.model_paths();m=KModel(repo_id=g.MODEL_REPO,config=mp["config.json"],model=mp["kokoro-v1_0.pth"]).eval();p=KPipeline(lang_code="a",repo_id=g.MODEL_REPO,model=m);pack=p.load_voice(mp["voices/af_heart.pt"])
T=["Since many poems tell stories, you can also learn a lot about Chinese culture.","She stops to share a sandwich with six friends.","Walking along the river, we felt the cool wind and watched the yellow water rushing east."]
def enc(a,q):
    pcm=(np.clip(a,-1,1)*32767).astype("<i2").tobytes()
    x=subprocess.run(["ffmpeg","-v","quiet","-f","s16le","-ar","24000","-ac","1","-i","-","-c:a","libmp3lame",*q,"-f","mp3","-"],input=pcm,capture_output=True).stdout
    y=np.frombuffer(subprocess.run(["ffmpeg","-v","quiet","-i","-","-f","f32le","-ac","1","-ar","24000","-"],input=x,capture_output=True).stdout,np.float32);return len(x),y
S=lambda x:np.abs(np.lib.stride_tricks.sliding_window_view(np.pad(x,(0,512)),512)[::256]*np.hanning(512))
def spec(x): 
    f=np.lib.stride_tricks.sliding_window_view(x,512)[::256]*np.hanning(512);return np.abs(np.fft.rfft(f))**2+1e-12
for t in T:
    torch.manual_seed(1);_,tk=p.g2p(t);a=np.concatenate([KPipeline.infer(m,ps,pack,0.95).audio.numpy() for _,ps,_ in p.en_tokenize(tk)]);a=g.trim(a,pad_s=(0.05,0.15))
    A=spec(a);act=A.sum(1)>A.sum(1).max()*1e-4;fr=np.fft.rfftfreq(512,1/24000)
    for n,q in [("V8 现在",["-q:a","8"]),("V4",["-q:a","4"]),("V2",["-q:a","2"]),("V0",["-q:a","0"])]:
        k,y=enc(a,q);c=np.fft.irfft(np.fft.rfft(y,1<<19)*np.conj(np.fft.rfft(a,1<<19)));d=int(np.argmax(c[:4000]));y=y[d:];y=np.pad(y,(0,max(0,len(a)-len(y))))[:len(a)] ;B=spec(y)
        e=spec(y-a);band=lambda lo,hi:10*np.log10((A[act][:,(fr>=lo)&(fr<hi)].sum())/(e[act][:,(fr>=lo)&(fr<hi)].sum()))
        lvl=lambda lo,hi:10*np.log10(B[act][:,(fr>=lo)&(fr<hi)].sum()/A[act][:,(fr>=lo)&(fr<hi)].sum())
        print(f"{n} {k*8/len(a)*24:.0f}kbps | 信噪比 0-4k {band(0,4000):.1f} 4-8k {band(4000,8000):.1f} 8-10k {band(8000,10000):.1f} 10-12k {band(10000,12001):.1f} dB | 电平差 8-10k {lvl(8000,10000):.2f} 10-12k {lvl(10000,12001):.2f}")
    print('峰值',round(float(np.abs(a).max()),3),'10-12k 占比 dB',round(10*np.log10(A[act][:,fr>=10000].sum()/A[act].sum()),1))
