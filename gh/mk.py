"""lists: which clips must be recorded again -> all/redo.json {key: reasons}, all/approve.json; prints groups to judge by hand"""
import json,glob,gzip,re,collections,sys
sys.path.insert(0,'/home/user/tutorialwebsite/tools/tts');import phones as P
F='final/';ph={}
first=set(open('u1.txt').read().split())
for f in glob.glob(F+'ph/*.ph.json.gz'):
    u=f.split('/')[-1][:-11]
    if u in first: continue
    ph[u]=json.load(gzip.open(f))['clips']
for f in glob.glob('ph1/*.ph.json'):
    ph[f.split('/')[-1][:-8]]=json.load(open(f))['clips']
ch={(c[0],c[1]) for c in json.load(open('all/changed.json'))}
R=collections.defaultdict(set);A={};n=0;D=collections.defaultdict(list);units=0
for f in sorted(glob.glob(F+'rec/*.listen.json')):
    d=json.load(open(f));u=d['id'];it={(i['kind'],i['key']):i for i in json.load(open(F+f'rec/{u}.items.json'))['items']}
    if u not in ph: continue
    units+=1;q={(k[0],k[1]):k for k in ph[u]}
    for c in d['clips']:
        n+=1;k=(c['kind'],c['key']);x=q[k];i=it[k]
        df=P.differences(i["ps"],x[4],x[5],said=x[3]);fe=P.differences(i["ps"],x[4],x[5],-2.5 if not c["ok"] else -4,x[3])
        if c['bad'] and not(c['bad']==['length'] and c['ok']): R[k].add('sound:'+','.join(c['bad']))
        if df: R[k].add('phones')
        elif not c['ok'] and fe: R[k].add('heard+')
        elif not c['ok'] and not c['bad']: A[(u,)+k]=(i['text'],i['ps'],c['asr'],x[3])
        for w,ki,s,a,p in fe: D[(w,ki,s,a)].append((k,i['text'],p,x[3],c['ok']))
for k in ch: R[k].add('changed')
import cls
AL={(i['kind'],i['key']):i for f in ('all/alls.items.json','all/allw.items.json') for i in json.load(open(f))['items']}
for k,i in AL.items():
    if k[0]=='s' and len(i['text'].split())==1: R[k].add('one word')
for (u,t,key),v in list(A.items()):
    if t=='w': R[(t,key)].add('word not heard')
    elif min((cls.why(v[0],h) for h in v[2]),key=len): R[(t,key)].add('worth another try')
A={k:v for k,v in A.items() if k[1:] not in R}
if __name__=='__main__':
    print('units',units,'clips',n,'redo',len(R),collections.Counter(t.split(':')[0] for v in R.values() for t in v),'approve',len(A))
    json.dump([[*k,sorted(v)] for k,v in R.items()],open('all/redo.json','w'),ensure_ascii=False)
    json.dump([[*k,*v] for k,v in A.items()],open('all/approve.json','w'),ensure_ascii=False)
