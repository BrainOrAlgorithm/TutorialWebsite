from mk import *
n=collections.Counter();b=collections.Counter();o=collections.Counter();ex=[]
for u,cl in ph.items():
    it={(i['kind'],i['key']):i for i in json.load(open(F+f'rec/{u}.items.json'))['items']};ok={(c['kind'],c['key']):c['ok'] for c in json.load(open(F+f'rec/{u}.listen.json'))['clips']}
    for x in cl:
        if x[0]!='s': continue
        i=it[(x[0],x[1])];k=min(6,len(i['text'].split()));n[k]+=1;df=P.differences(i['ps'],x[4],x[5]);b[k]+=bool(df);o[k]+=not ok[(x[0],x[1])]
        if k==1 and df or k==2 and df: ex.append((k,i['text'],x[3],ok[(x[0],x[1])]))
for k in sorted(n): print(k,n[k],'phones',b[k],round(b[k]/n[k]*100,1),'whisper',o[k],round(o[k]/n[k]*100,1))
for e in ex: print(*e)
