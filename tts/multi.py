import json,re,collections
D='/tmp/claude-0/s/505180673132/scratchpad/tts/'
R=collections.defaultdict(lambda: collections.defaultdict(list))
odd=[]
for k in '0123':
    src=open(D+f'd_in{k}.txt').read().split('\n'); out=[l for l in open(D+f'd_out{k}.txt').read().split('\n') if l.startswith('[')]
    for a,l in zip(src,out):
        T=json.loads(l)
        for i,(t,p,g) in enumerate(T):
            if not t or not re.search('[A-Za-z]',t): continue
            c=' '.join(x[0] for x in T[max(0,i-3):i])+' <'+t+'> '+' '.join(x[0] for x in T[i+1:i+4])
            R[t.lower().replace('’',"'")][re.sub('[ˈˌ]','',p or '').replace('ᵻ','ɪ')].append((c,p,k))
            if not p: odd.append((t,a[:80]))
print('EMPTY',odd)
HET=set()
skip=set('a the to and of in on at for from as or an i my your you we he she that this it is are was were be been have has had can could would should will'.split())
for t in sorted(R):
    v=R[t]
    if len(v)<2 or t in skip: continue
    print(f'## {t}: '+' | '.join(f'{p} x{len(x)}' for p,x in sorted(v.items(),key=lambda y:-len(y[1]))))
    for p,x in sorted(v.items(),key=lambda y:-len(y[1])):
        lim=40 if t in HET else 3
        print('   ',p,': ',' ; '.join(c for c,_,_ in x[:lim]))
