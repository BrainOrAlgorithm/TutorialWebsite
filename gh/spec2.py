import sys,numpy as np,matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
ks=sys.argv[2:];fig,ax=plt.subplots(len(ks),1,figsize=(11,1.7*len(ks)))
for a,k in zip(ax,ks):
    x=np.fromfile(f't2/{k}.f32',np.float32);a.specgram(x+1e-7*np.random.randn(len(x)),NFFT=256,noverlap=200,Fs=24000,vmin=-130,vmax=-40,cmap='magma');a.set_title(k,fontsize=8,pad=2);a.set_xticks(np.arange(0,1.2,0.1));a.tick_params(labelsize=6)
plt.tight_layout();plt.savefig(sys.argv[1],dpi=70)
