from mk import *
seen=collections.defaultdict(dict)
for (w,ki,s,a),v in D.items():
    for k,t,p,h,ok in v: seen[(w,s,a)][k]=(t,p,h,ok)
tot=collections.Counter()
for i in json.load(open('all/alls.items.json'))['items']+json.load(open('all/allw.items.json'))['items']:
    for x in i['ps'].split(): tot[x]+=1
for k,v in sorted(seen.items(),key=lambda x:-len(x[1])):
    if len(v)<2: break
    t=list(v.values());print(len(v),tot[k[0]],*k,'| bad',sum(not q[3] for q in t),'|',' ~ '.join(q[0][:40] for q in t[:3]))
print(len(seen))
