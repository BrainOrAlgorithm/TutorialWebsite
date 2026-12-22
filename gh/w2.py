exec(open('/tmp/claude-0/s/505180673132/scratchpad/gh/kk.py').read())
import json,random
part=int(sys.argv[1]);R=[r for q in range(4) for r in json.load(open(f'/tmp/claude-0/s/505180673132/scratchpad/gh/on{q}.json'))]
random.seed(5);loud=[r[0] for r in R if r[1]>-25 and '~' not in r[0] and '_' not in r[0]];ok=[r[0] for r in R if r[1]<-60 and '~' not in r[0] and '_' not in r[0]]
W=(['make-up','take-off']+random.sample(loud,24)+random.sample(ok,14))[part::2]
L=["Say the word.","Listen.","Now, listen to this one.","The word is this."]
def floor(a,te,ts):
    fr=240;c=int((te+ts)/2*24000);lo=max(0,c-3600);hi=min(len(a)-fr,c+3600);e=[(float(np.sqrt(np.mean(a[i:i+fr]**2))),i) for i in range(lo,hi,120)];mi=min(e);pk=max(float(np.sqrt(np.mean(a[i:i+fr]**2))) for i in range(mi[1],len(a)-fr,120))
    r=np.array([x[0] for x in e]);q=(r<pk*10**(-45/20)).sum()*5
    return round(20*np.log10(mi[0]/pk+1e-9)),int(q)
for w in W:
    t=w.replace('-',' ')+'.';print(w,[floor(*full(t,lead=l,key=w)[:3]) for l in L],flush=True)
