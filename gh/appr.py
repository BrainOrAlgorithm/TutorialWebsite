import json,glob
A={}
for u,kind,key,text,ps,*r in json.load(open('all/approve.json')): A.setdefault((kind,key),[]).append((text,ps))
re={}
for f in glob.glob('final/redo/R*/*.listen.json'):
    for c in json.load(open(f))['clips']: re[(c['kind'],c['key'])]=f.split('/')[-2]
ok=[];rest=[]
for f in sorted(glob.glob('final/rec/*.listen.json')):
    d=json.load(open(f))
    for c in d['clips']:
        if c['ok']: continue
        k=(c['kind'],c['key']);p=f"audio/w/{k[1]}.opus" if k[0]=='w' else f"audio/s/{d['id']}/{k[1]}.opus"
        if k in A and k not in re and (c['text'],c['ps']) in A[k]: ok.append(p)
        else: rest.append((p,re.get(k),c['text'][:90],k in A))
json.dump(sorted(set(ok)),open('all/approved_old.json','w'))
print(len(ok),len(rest))
for r in rest:
    if not r[1] or r[1][:2]!='R2': print(r)
