import json,re,collections
D='/tmp/claude-0/s/505180673132/scratchpad/tts/'
A={'AA':'ɑ','AE':'æ','AH':'ʌ','AO':'ɔ','AW':'W','AY':'I','B':'b','CH':'ʧ','D':'d','DH':'ð','EH':'ɛ','ER':'ɜɹ','EY':'A','F':'f','G':'ɡ','HH':'h','IH':'ɪ','IY':'i','JH':'ʤ','K':'k','L':'l','M':'m','N':'n','NG':'ŋ','OW':'O','OY':'Y','P':'p','R':'ɹ','S':'s','SH':'ʃ','T':'t','TH':'θ','UH':'ʊ','UW':'u','V':'v','W':'w','Y':'j','Z':'z','ZH':'ʒ'}
C=collections.defaultdict(set)
for l in open(D+'cmu/cmudict/data/cmudict.dict',encoding='utf-8'):
    l=l.split('#')[0].split()
    w=re.sub(r'\(\d+\)$','',l[0]); out=''
    for p in l[1:]:
        st=p[-1] if p[-1].isdigit() else ''; b=A[p.rstrip('012')]
        out+=('ˈ' if st=='1' else '')+(('ə' if b=='ʌ' else 'əɹ' if b=='ɜɹ' else b) if st=='0' else b)
    C[w].add(out)
def norm(p):
    p=p.replace('ˌ','').replace('T','t').replace('ᵊ','ə').replace('ᵻ','ɪ').replace('ɾ','t').replace('ʔ','t').replace('ɐ','ə')
    # stress marks sit before the vowel in both
    o='';st=False
    for ch in p:
        if ch=='ˈ': st=True; continue
        if ch in 'ɑæʌɔWIɛɜAɪiOYʊuəo': 
            v={'ɔ':'ɑ','ɜ':'ʌ','o':'O'}.get(ch,ch)
            if not st and v in 'əɪʌɛʊiu': v='ə'
            o+=('ˈ' if st else '')+v; st=False
        else: o+=ch
    o=o.replace('ʊɹ','ɑɹ').replace('Oɹ','ɑɹ').replace('ju','u').replace('jˈu','ˈu').replace('jə','ə').replace('hw','w')
    o=re.sub(r'(?<=[bdfɡklmnpstvzθðʃʒʧʤ])ə(?=[lnmɹ])','',o)   # syllabic consonants
    o=o.replace('ɹɹ','ɹ')
    return o
cnt=collections.Counter(); ex={}
for k in '0123':
    src=open(D+f'd_in{k}.txt').read().split('\n')
    out=[l for l in open(D+f'd_out{k}.txt').read().split('\n') if l.startswith('[')]
    for a,l in zip(src,out):
        for t,p,tag in json.loads(l):
            if t and re.search('[A-Za-z]',t): cnt[(t,p or '')]+=1; ex.setdefault((t,p or ''),a[:110])
bad=[];miss=[]
for (t,p),n in cnt.items():
    w=t.lower().replace('’',"'").strip("'")
    if w in C:
        cand={norm(x) for x in C[w]}
        if norm(p) not in cand: bad.append((t,p,'/'.join(sorted(C[w])),n))
    else: miss.append((t,p,n))
json.dump([bad,miss],open(D+'cmp.json','w'),ensure_ascii=False)
print(len(cnt),'token-readings',len(bad),'differ from CMUdict',len(miss),'not in CMUdict')
if __name__=='__main__':
    # drop single-syllable stress-only differences
    def ns(x): return norm(x).replace('ˈ','').replace('ʌ','ə')
    hard=[b for b in bad if ns(b[1]) not in {ns(c) for c in b[2].split('/')}]
    soft=[b for b in bad if b not in hard]
    print('HARD',len(hard)); print('\n'.join(f'{t} {p} <> {c} x{n} | {ex[(t,p)][:60]}' for t,p,c,n in sorted(hard,key=lambda b:b[0].lower())))
    json.dump(soft,open(D+'soft.json','w'),ensure_ascii=False); print('SOFT',len(soft))
