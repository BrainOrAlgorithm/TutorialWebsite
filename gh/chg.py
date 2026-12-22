"""which clips change with the new rules -> all/changed.json"""
import json,re
def ps_of(items): return {i['key']:(i['text'],i['ps']) for i in items}
S=ps_of(json.load(open('all/alls.items.json'))['items']);W=ps_of(json.load(open('all/allw.items.json'))['items'])
ch=[];L=open('all/dry_s.txt').read().split('CHANGED S ')[1:]
for b in L:
    key,text=[x.strip() for x in b.split('\n')[0].split(' | ',1)];new=b.split('\n   new: ')[1].split('\n')[0]
    if key in S and (S[key][0].strip()!=text or S[key][1]!=new): ch.append(('s',key,text,S[key][1],new))
for l in open('all/dry_w.txt'):
    if l.startswith('CHANGED W '):
        key,text,p=l[10:].rstrip('\n').split(' | ',2);old,new=p.split(' -> ') if ' -> ' in p else ('',p)
        if key not in W or W[key]!=(text,new): ch.append(('w',key,text,W.get(key,('',''))[1],new))
u={}
for c in ch: u[c[:2]]=c
json.dump(list(u.values()),open('all/changed.json','w'),ensure_ascii=False,indent=0)
import collections
print(len(L),collections.Counter(k[0] for k in u))
def norm(p): return re.sub('fˈOTˌO','fˈOTO',p.replace('tᵊn','tn'))
o=[c for c in u.values() if norm(c[4])!=norm(c[3]) and c[0]=='s']
print(len(o),'sentences beyond tn / photo')
for c in o: print(c[2][:90],'|',c[3][:60],'->',c[4][:60])
