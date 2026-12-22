import json,glob,re,difflib,collections
seen=collections.OrderedDict(); four=collections.OrderedDict()
def clean(en):
    en=re.sub(r"\[\[\d+\|([^\]]+?)\]\]",r"\1",en); en=re.sub(r"</?u>|\*\*","",en); return re.sub(r"\s+"," ",en).strip()
tok=lambda s: re.findall(r"[A-Za-z0-9.,:/%$€£¥°℃@~+×=&#_–—-]+|\S",s)
for f in sorted(glob.glob('tools/tts/records/*.items.json')):
    p=f.split('/')[-1][:-11]
    for i in json.load(open(f))['items']:
        if i['kind']!='s': continue
        a,b=tok(clean(i['en'])),tok(i['text'])
        sm=difflib.SequenceMatcher(None,a,b,autojunk=False)
        for op,i1,i2,j1,j2 in sm.get_opcodes():
            if op=='equal': continue
            x,y=' '.join(a[i1:i2]),' '.join(b[j1:j2])
            if not re.search(r'[0-9A-Za-z$€£¥°℃%@~+×=&#]',x+y): continue
            if x.strip('.,"\'')==y.strip('.,"\''): continue
            k=(x,y)
            if k not in seen: seen[k]=(p,i['key'],' '.join(a[max(0,i1-4):i1]),' '.join(a[i2:i2+3]))
        for m in re.finditer(r'(?<![\d.,])(\d{4,})(?![\d,]|\.\d)',i['text']):
            n=int(m.group(1)); 
            nxt=i['text'][m.end():m.end()+22]
            if not (1000<=n<=2099) or re.match(r' (?!and|to|in|at|by|on|for|the|was|were|is|when|after|with|as|of|but|he|she|it|they|from|had|who|or|a|an|because|until|there|we|I)\b[a-z-]+s\b',nxt):
                four.setdefault((m.group(1),nxt),(p,i['key'],i['text'][max(0,m.start()-22):m.start()]))
print(len(seen),'rewrites');
for (x,y),(p,k,l,r) in seen.items(): print(f'{l} [{x} => {y}] {r}')
print('\n=== plain numbers',len(four))
for (n,x),(p,k,l) in four.items(): print(p,k,'|',l+'<'+n+'>'+x)
