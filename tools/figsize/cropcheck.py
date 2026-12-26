# 检查裁白边有没有裁掉笔画。用法（在仓库根目录）：python tools/figsize/cropcheck.py 0 1   “还有深色点的”必须是 0
import json,sys,numpy as np
from letters import load
D=json.load(open('tools/figsize.json')); part,parts=int(sys.argv[1]),int(sys.argv[2]); bad=[]; n=0
for i,(f,v) in enumerate(sorted(D.items())):
    if len(v)<9 or i%parts!=part: continue
    g=load(f); 
    if g is None: continue
    n+=1; H,W=g.shape; t,r,b,l=v[5:9]; m=np.ones((H,W),bool); m[t:H-b,l:W-r]=False
    bg=np.median(g[m]) if m.any() else 255; c=int(((g<bg-45)&m).sum())
    if c>3: bad.append((c,f,v[5:9],W,H,int(bg)))
bad.sort(reverse=True); print(n,'张裁过，裁掉的地方还有深色点的',len(bad)); [print(x) for x in bad[:12]]
