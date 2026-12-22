"""words whose number of syllables or consonants fits no CMUdict entry"""
import json,re,collections
C=collections.defaultdict(list)
for l in open('cm/cmudict/data/cmudict.dict',encoding='utf8'):
    w,*p=l.split('#')[0].split();C[re.sub(r'\(\d+\)$','',w)].append(p)
M={'ʤ':'JH','ʧ':'CH','ʃ':'SH','ʒ':'ZH','θ':'TH','ð':'DH','ŋ':'NG','ɹ':'R','j':'Y','ɡ':'G','T':'T','h':'HH'}
def cons(ps):
    return [M.get(c,c.upper()) for c in ps if c in 'bdfɡhjklmnpɹstvwzʤʧʃʒθðŋT']
def syl(ps): return len(re.findall('[AIOWYiuɑɔəɐʌᵊᵻɜɪʊæɛ]',ps.replace('ɜɹ','ɜ').replace('əɹ','ə')))
T=collections.defaultdict(collections.Counter);ex={}
for f in ('all/alls.items.json','all/allw.items.json'):
    for i in json.load(open(f))['items']:
        a=re.findall(r"[A-Za-z][A-Za-z'’]*",i['text']);b=[x for x in i['ps'].split() if re.search(r'[^\W\d_]',x)]
        if len(a)==len(b) and not re.search(r'\d|[A-Za-z]-[A-Za-z]|[A-Za-z]\.[A-Za-z]',i['text']):
            for x,y in zip(a,b): T[x.lower().replace('’',"'")][re.sub('[ˈˌ]','',y)]+=1;ex.setdefault((x.lower(),re.sub('[ˈˌ]','',y)),i['text'])
print(len(T),'words',sum(w not in C for w in T),'not in CMU')
n=0
for w in sorted(T):
    if w not in C: continue
    S={sum(x[-1].isdigit() for x in p) for p in C[w]};K=[[x for x in p if not x[-1].isdigit()] for p in C[w]]
    K=[[x for x in k if x not in('Y',)] for k in K]
    for ps,c in T[w].items():
        q=[x for x in cons(ps) if x!='Y']
        k2=[[x for x in k if x not in('R',)] for k in K];q2=[x for x in q if x!='R']
        bad=[]
        if syl(ps) not in S: bad.append('syl')
        if q2 not in k2: bad.append('cons')
        if bad: n+=1;print(w,ps,c,'/'.join(' '.join(p) for p in C[w][:2]),bad)
print(n)
