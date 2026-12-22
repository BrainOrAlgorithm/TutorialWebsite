import sys,time,importlib.util
sys.path.insert(0,'.')
from ph import *
import grp2 as g
t=time.time();n=0
for id,c in g.L:
    if c['kind']!='s' or not any(k in c['text'] for k in ('riding','AI-powered','photo on','Riding')): continue
    l=lp(f"final/audio/s/{id}/{c['key']}.opus");tot,r=align(l,c['ps']);n+=1
    print(c['text'][:80],'|',free(l));print('    ',' '.join(f"{a}{b}" + (f"({w})" if b<-1 else '') for a,b,w in r)); 
    if n>=8: break
print(round(time.time()-t,1),'s')
