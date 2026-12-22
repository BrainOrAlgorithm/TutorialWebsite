import json,re,sys,os
D='/tmp/claude-0/s/505180673132/scratchpad/'
T=json.load(open(D+'gh/rd/tokens.json'))
mode=sys.argv[1]
if mode=='unk':
    out=[]
    for l in open(D+'gh/rd/unknown.txt',encoding='utf8'):
        w=l.split(' x')[0]; out.append(w)
    print(len(out)); print(' ; '.join(out))
if mode=='read':
    BASE=set("to will would can could shall should may might must please don't can't couldn't won't cannot".split())
    HAVE=set("have has had haven't hasn't".split())
    seen=set()
    for l,t in T:
        w=[(x[0] or '') for x in t]; lo=[x.lower().replace('’',"'") for x in w]
        for i,x in enumerate(lo):
            if x=='read':
                p=t[i][1]; r='PAST' if 'ɛ' in p else 'base'
                j=i-1
                if j>=0 and lo[j] in BASE and r=='base': continue
                if j>=0 and lo[j] in HAVE and r=='PAST': continue
                if (l,i) in seen: continue
                seen.add((l,i)); print(r,'|',' '.join(w[max(0,i-9):i])+' <'+w[i]+'> '+' '.join(w[i+1:i+7]))
if mode=='het':
    W=sys.argv[2].split(',')
    for w0 in W:
        g={}
        for l,t in T:
            for i,x in enumerate(t):
                if (x[0] or '').lower().replace('’',"'")==w0:
                    g.setdefault(re.sub('[ˈˌ]','',x[1] or ''),[]).append(' '.join((y[0] or '') for y in t[max(0,i-3):i])+' <> '+' '.join((y[0] or '') for y in t[i+1:i+3]))
        for p,x in g.items(): print(f'## {w0} /{p}/ {len(x)}: '+' | '.join(dict.fromkeys(x)))
if mode=='find':
    for l,t in T:
        if re.search(sys.argv[2],l): print('-',l,'\n  ',' '.join(f"{x[0]}/{x[1]}" for x in t))
