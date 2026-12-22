import re,collections
D='/tmp/claude-0/s/505180673132/scratchpad/'
def key(l): a=l.split(' | ')[0]; return a
o={key(l) for l in open(D+'tts/readings_out/dictionary.txt',encoding='utf8')}
n=[l.rstrip() for l in open(D+'gh/rd/dictionary.txt',encoding='utf8')]
print('DICT new:'); 
for l in n:
    if key(l) not in o: print(l[:170])
def tw(p):
    r=collections.defaultdict(dict);k=None
    for l in open(p,encoding='utf8'):
        m=re.match(r'## (.*) /(.*)/ x(\d+)',l)
        if m: k=(m[1],m[2]); r[m[1]][m[2]]=[]
        elif k: r[k[0]][k[1]].append(l.strip())
    return r
a=tw(D+'tts/readings_out/two_ways.txt');b=tw(D+'gh/rd/two_ways.txt')
print('\nTWO-WAY new uses:',len(a),len(b))
for w in b:
    for p,x in b[w].items():
        old=set(a.get(w,{}).get(p,[])); nw=[c for c in dict.fromkeys(x) if c not in old]
        if nw: print(f'## {w} /{p}/ {len(x)}: '+' || '.join(nw[:(400 if w in ("read","lead","tear","tears","wind","use","minute","content","object","desert","bow","row","wound","house","estimate","live","separate","graduate","close","increase") else 0)]))
