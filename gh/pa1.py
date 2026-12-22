from pa import *
C=load();print(len(C),'clips')
import collections
tot=collections.Counter();weak=collections.defaultdict(list)
for id,it,k in C:
    ws=it['ps'].split()
    for w in set(ws): tot[w]+=1
    for w,ki,sym,a,p in issues(it,k,-4.0): weak[(w,ki,sym,a)].append((id,it['text'][:70],p,k[3][:80]))
print(sum(len(v) for v in weak.values()),'issues',len(weak),'kinds; clips with an issue',sum(bool(issues(it,k,-4.0)) for _,it,k in C))
for k,v in sorted(weak.items(),key=lambda x:-len(x[1]))[:150]: print(len(v),tot[k[0]],k,v[0][1:3])
