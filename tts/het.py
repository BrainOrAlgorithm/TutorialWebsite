import json,re,collections,sys
D='/tmp/claude-0/s/505180673132/scratchpad/tts/'
H=sys.argv[1].split(); wide=int(sys.argv[2]) if len(sys.argv)>2 else 4
R=collections.defaultdict(lambda: collections.defaultdict(list))
for k in '0123':
    src=open(D+f'd_in{k}.txt').read().split('\n'); out=[l for l in open(D+f'd_out{k}.txt').read().split('\n') if l.startswith('[')]
    for a,l in zip(src,out):
        T=json.loads(l)
        for i,(t,p,g) in enumerate(T):
            w=(t or '').lower()
            if w in H:
                c=' '.join(x[0] for x in T[max(0,i-wide):i])+' <'+t+'> '+' '.join(x[0] for x in T[i+1:i+wide])
                R[w][p].append(c)
for w in H:
    for p,x in R[w].items(): print(f'## {w} {p} x{len(x)}: '+' ; '.join(x))
