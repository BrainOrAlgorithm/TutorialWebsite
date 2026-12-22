import json,re
T=json.load(open('/tmp/claude-0/s/505180673132/scratchpad/gh/rd/tokens.json'))
W="wind winds winding tear tears lead leads bow bows row rows content contents object objects subject desert deserts minute refuse invalid dove sow wound wounds polish conduct conflict conflicts contract convert export exports import imports increase increases insult permit perfect project projects protest rebel reject research suspect transport upset estimate alternate moderate associate deliberate appropriate elaborate abuse house houses advocate attribute address combat compound detail discount finance impact offense update updates upgrade learned blessed aged beloved resume bass does record records present presents progress produce contrast decrease decreases excuse excuses separate separated close closes closer closest uses overall frequent extract survey transfer wicked ragged naked job concert contest defect essay exploit insert overlap segment mobile abstract absent accent arithmetic envelope rose live lives ally coordinate graduate graduates intimate duplicate animate articulate approximate initiate certificate mouth mouths lower number putting sewer august use used".split()
DET=set("a an the this that these those my your his her its our their some any no every each of in on at for with from by great good new more much less".split())
VB=set("to will would can could should may might must can't don't doesn't didn't won't please let's i you we they and".split())
from collections import defaultdict
for w0 in W:
    g=defaultdict(list)
    for l,t in T:
        lo=[(x[0] or '').lower().replace('’',"'") for x in t]
        for i,x in enumerate(t):
            if lo[i]==w0: g[re.sub('[ˈˌ]','',x[1] or '')].append((lo[i-1] if i else '',' '.join((y[0] or '') for y in t[max(0,i-3):i])+' <> '+' '.join((y[0] or '') for y in t[i+1:i+3])))
    if not g: continue
    tot={p:len(x) for p,x in g.items()}
    if len(g)==1 and w0 in "wind subject job number does research house houses address detail finance update upgrade overall survey essay concert impact object objects minute uses frequent".split(): 
        p,x=next(iter(g.items()))
        sus=[c for a,c in x if a in VB or a in("",)]
        print(f'# {w0} /{p}/ {len(x)} after verb-words: '+' | '.join(dict.fromkeys(sus))[:900]); continue
    for p,x in g.items():
        if len(x)>25:
            if w0 in("use","used","live","lives","uses"): 
                nounish=p in("jus",) or (w0=="lives" and "I" in p)
                sus=[c for a,c in x if ((a in VB) if nounish else (a in DET))]
            else:
                big=max(tot,key=tot.get)
                sus=[c for a,c in x if a in VB|{""}]+[c for a,c in x if a in DET][:6]
            print(f'## {w0} /{p}/ {len(x)} sample: '+' | '.join(dict.fromkeys(sus))[:1500])
        else: print(f'## {w0} /{p}/ {len(x)}: '+' | '.join(dict.fromkeys(c for a,c in x)))
