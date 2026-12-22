import subprocess,numpy as np,matplotlib,glob;matplotlib.use('Agg');import matplotlib.pyplot as plt
L=[('final/audio/s/jn-9-eng-b-jiyang-mock2-2026/a4a903fd.opus',.2,1.6),('final/audio/w/sink-sank~487ce37e.opus',0,1.6),('final/audio/s/jn-9-eng-b-shizhong-ym2-2026/013ff2fc.opus',0,1.2)]
fig,ax=plt.subplots(3,1,figsize=(14,10))
for a,(f,s,e) in zip(ax,L):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','1','-ar','24000','-'],capture_output=True).stdout,np.float32)
    a.specgram(x+1e-7*np.random.randn(len(x)),NFFT=256,noverlap=200,Fs=24000,vmin=-130,vmax=-40,cmap='magma');a.set_xlim(s,e);a.set_xticks(np.arange(s,e,.1));a.set_title(f[-20:],fontsize=8)
plt.tight_layout();plt.savefig('sp4.png',dpi=65)
