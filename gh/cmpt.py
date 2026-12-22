import json,sys
D='/tmp/claude-0/s/505180673132/scratchpad/gh/'
a=json.load(open(D+'rd1/tokens.json'));b=json.load(open(D+'rd/tokens.json'))
A={l:' '.join(f"{x[0]}/{x[1]}" for x in t) for l,t in a};B={l:' '.join(f"{x[0]}/{x[1]}" for x in t) for l,t in b}
print(len(A),len(B))
new=[l for l in B if l not in A];gone=[l for l in A if l not in B]
print('NEW texts',len(new));[print(' +',l[:160]) for l in new]
print('GONE',len(gone));[print(' -',l[:160]) for l in gone]
from collections import Counter
c=Counter()
for l in B:
    if l in A and A[l]!=B[l]:
        x=A[l].split(' ');y=B[l].split(' ')
        if len(x)==len(y):
            for p,q in zip(x,y):
                if p!=q:c[(p,q)]+=1
        else: print('LEN',l[:100])
for (p,q),n in sorted(c.items()): print(n,p,'->',q)
