import sys;sys.argv=['x','0'];exec(open('hf2.py').read())
import collections
D=collections.defaultdict(list)
for r in {r[:2]:r for r in R}.values(): D[r[0],r[3]].append((r[7],r[1],r[9]))
for k in sorted(D):
    v=sorted(D[k],reverse=True)
    if len(v)>25 and k[1] in V: x=[a[0] for a in v];print(k,len(v),'med',np.median(x).round(1),'95%',np.percentile(x,95).round(1),[(a[0],a[1],a[2][:24]) for a in v[:4]])
