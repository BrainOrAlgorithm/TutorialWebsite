import sys,glob,subprocess,numpy as np,json
import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
keys=sys.argv[2:];fig,ax=plt.subplots(len(keys),1,figsize=(13,2.1*len(keys)))
for a,k in zip(np.atleast_1d(ax),keys):
    f=(glob.glob(f'final/redo/R-*/?/{k}.opus')+glob.glob(f'final/audio/w/{k}.opus')+[k])[0]
    x=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','quiet','-i',f,'-f','f32le','-ac','1','-ar','24000','-'],capture_output=True).stdout,np.float32)
    a.specgram(x+1e-7*np.random.randn(len(x)),NFFT=256,noverlap=200,Fs=24000,vmin=-130,vmax=-40,cmap='magma');a.set_title(k+' '+f"{len(x)/24000:.2f}s",fontsize=8,pad=2);a.set_yticks([0,4000,8000]);a.tick_params(labelsize=6)
    a.set_xticks(np.arange(0,len(x)/24000,0.1))
plt.tight_layout();plt.savefig(sys.argv[1],dpi=75)
