import glob,random,subprocess,numpy as np,sys
from concurrent.futures import ThreadPoolExecutor
A='/home/user/tutorialwebsite/audio/';random.seed(3)
def one(f):
    a=np.frombuffer(subprocess.run(["ffmpeg","-v","quiet","-i",f,"-f","f32le","-ac","1","-ar","24000","-"],capture_output=True).stdout,np.float32)
    n=len(a)//480;r=np.sqrt((a[:n*480].reshape(n,480)**2).mean(1))+1e-9;p=r.max();act=r>p*0.05
    return 20*np.log10(np.sqrt((r[act]**2).mean())),20*np.log10(np.abs(a).max()),20*np.log10(np.sort(r)[:max(1,n//20)].mean()),20*np.log10(np.abs(a[:480]).max()+1e-9),20*np.log10(np.abs(a[-480:]).max()+1e-9)
with ThreadPoolExecutor(3) as ex:
    for n,g in [('单词',glob.glob(A+'w/*.mp3')),('句子',glob.glob(A+'s/*/*.mp3'))]:
        X=np.array(list(ex.map(one,random.sample(g,300))));q=lambda i:' '.join(f'{v:.1f}' for v in np.percentile(X[:,i],[0,5,50,95,100]))
        print(n,'| 说话音量',q(0),'| 峰值',q(1),'| 最安静处',q(2),'| 开头20ms峰值',q(3),'| 结尾20ms',q(4))
