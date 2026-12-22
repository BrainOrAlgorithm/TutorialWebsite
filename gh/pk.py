"""round 2 list: what is still not right after the second phoneme check -> all/r2.json [[kind,key,[reasons]]] ; prints the new ones"""
import json,glob,gzip,collections,sys,re
sys.path.insert(0,'/home/user/tutorialwebsite/tools/tts');import phones as P
D=sys.argv[1] if len(sys.argv)>1 else 'ph2'
F='final/';R=collections.OrderedDict();ap={(a[1],a[2]) for a in json.load(open('all/approve.json'))};n=0;U=0;info={}
for f in sorted(glob.glob(F+'rec/*.listen.json')):
    d=json.load(open(f));u=d['id'];p=F+f'{D}/{u}.ph.json.gz'
    try: q={(k[0],k[1]):k for k in json.load(gzip.open(p))['clips']}
    except FileNotFoundError: print('no result yet',u);continue
    U+=1;it={(i['kind'],i['key']):i for i in json.load(open(F+f'rec/{u}.items.json'))['items']}
    for c in d['clips']:
        k=(c['kind'],c['key']);x=q[k];i=it[k];n+=1;df=P.differences(i['ps'],x[4],x[5],said=x[3]);r=set()
        if x[6]: r.add('hiss')
        if df: r.add('phones')
        if not c['ok'] and k not in ap: r.add('left')
        if r: R.setdefault(k,set()).update(r);info[k]=(i['text'],i['ps'],x[3],[tuple(y) for y in df],[tuple(y) for y in x[6]],c['asr'][-1],k in ap)
print('units',U,'clips',n,'flagged',len(R),collections.Counter(r for v in R.values() for r in v))
json.dump([[*k,sorted(v),*info[k]] for k,v in R.items()],open('all/r2.json','w'),ensure_ascii=False)
