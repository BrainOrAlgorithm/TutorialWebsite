import subprocess,numpy as np,matplotlib,glob;matplotlib.use('Agg');import matplotlib.pyplot as plt
ks='de9317c4 3b59a8da 7a4c743d 035b13b0'.split();fig,ax=plt.subplots(4,2,figsize=(14,10))
for r,k in enumerate(ks):
    f=glob.glob(f'final/redo/R3-*/s/{k}.opus')[0];x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','1','-ar','24000','-'],capture_output=True).stdout,np.float32)
    a=ax[r,0];a.specgram(x+1e-7*np.random.randn(len(x)),NFFT=256,noverlap=200,Fs=24000,vmin=-130,vmax=-40,cmap='magma');a.set_title(k,fontsize=8)
    e=np.array([np.sqrt(np.mean(x[i:i+240]**2)) for i in range(0,len(x)-240,120)]);ax[r,1].plot(np.arange(len(e))*.005,20*np.log10(e/e.max()+1e-6));ax[r,1].grid();ax[r,1].set_ylim(-80,0)
plt.tight_layout();plt.savefig('sp3.png',dpi=70)
