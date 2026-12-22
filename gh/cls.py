"""failed sentences that the phoneme model finds complete: explained by a name / number / spelling, or worth another try?"""
import json,re,difflib,collections,sys
sys.path.insert(0,'/home/user/tutorialwebsite/tools/tts')
src=open('/home/user/tutorialwebsite/tools/tts/verify.py').read();V={'re':re};exec(src[src.index("ONES = "):src.index("def load16")].replace('np.','__import__("numpy").'),V)
NUM=set('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million and point first second third th percent dollars dollar yuan rmb oh am pm a m p at to'.split())
SPELL={'mum','mums','mom','mama','mamas','mummy','grey','colour','colours','favourite','use','used','ok','okay','metres','metre','kilometres','centre','theatre','dot','www','com','per'}
def split(ref,hyp):
    a,b=V['norm'](ref),V['norm'](hyp);o=[]
    for t,i,j,k,l in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
        if t!='equal': o.append((a[i:j],b[k:l],i==0))
    return a,o
def why(ref,hyp):
    caps=set();ws=re.findall(r"[A-Za-z][A-Za-z'’\-]*",ref)
    for m in re.finditer(r"[A-Z][A-Za-z'’\-]*",ref):
        w=m.group(0).lower().replace('’',"'");caps|={w,w.replace("'s",''),*re.split(r"[-']",w)}
    low=set(re.findall(r"\b[a-z]+\b",ref));r=[]
    for x,y,first in split(ref,hyp)[1]:
        if x and all(w in NUM or w.isdigit() for w in x+y): continue
        if x and any(re.sub(r"'s$|s$",'',w) in caps or w in caps for w in x) and not all(w in low or w in COMMON for w in x): continue
        if x and any(w in SPELL for w in x) and len(x)<3: continue
        if ''.join(x)==''.join(y): continue
        r.append((' '.join(x),' '.join(y)))
    return r
COMMON=set()
import glob
c=collections.Counter()
for f in glob.glob('final/rec/*.items.json'):
    for i in json.load(open(f))['items']:
        if i['kind']=='s': c.update(re.findall(r"\b[a-z]+\b",i['en']))
COMMON={w for w,n in c.items() if n>=3 and len(w)>1}-{'zongzi','lei','cha','guzheng','erhu','cuju','qi','li','hanfu','suona'}
if __name__=='__main__':
    A=json.load(open('all/approve.json'));k=[];un=0
    for x in A:
        if x[1]!='s': continue
        rs=[why(x[3],h) for h in x[5]];r=min(rs,key=len)
        if r: k.append((x[2],x[3],r))
    print(len(k),'worth another try of',sum(x[1]=='s' for x in A))
    for q in k: print(q[1][:70],q[2])
