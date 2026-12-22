"""real differences between what should be said and what the phoneme model hears (natural weakening and spelling variants removed)"""
from pa import *
DIPH={'aɪ','eɪ','oʊ','aʊ','ɔɪ','aɪɚ','ɔː','ɑː','oːɹ','ɑːɹ'}
SCH={'ə','ɪ','ᵻ','ɐ','ʌ','ɚ','ʊ','ɨ','ɛ','i','iː','əl','n̩','uː','ɜː'}
NEARV={'æ':{'ɛ','a','eə','æː','ɛː','ɐ'},'ɑ':{'ʌ','ɔ','a','ɑ','ɒ','ɐ','aː','ɑːɹ','aʊ','oʊ'},'ɔ':{'ɑ','ʌ','a','oʊ','ɒ','ɑːɹ','ɔːɹ','oː','o','aʊ','ɐ'},'ʌ':{'ɑː','a','ɑ','ɔ','ʊ','ɔː','ɜː','ɛ','æ'},'ɪ':{'iː','ə','ɛ','ʏ','ɨ','e','y'},'ɛ':{'æ','ɪ','eɪ','e','ɛɹ','ʌ','ə','eə'},'i':{'ɪ','ɨ','iə','iːː','e','eɪ','ᵻ'},'u':{'ʉ','ʊ','y','o','oʊ','uːɜ','ɯ','ə','yː'},'ʊ':{'ə','u','ʌ','ɔ','o','ɔː','oʊ','uː','ɜː','ɯ'},
 'A':{'ɛ','e','eː','ei','ɛɪ','iː','eɪɪ','ɪ','ej','æ','ei5'},'O':{'ɔː','o','oː','ou','əʊ','ʊ','aʊ','ɔ','ɑu5','ou5','uː','ɔːɹ','oːɹ','əl'},'I':{'a','ɑ','ai','ɑː','ai5','aː','æ','aɪɪ'},'W':{'æ','ɑː','a','au','ɑu5','aː','ɑːɹ','æʊ','ʌ','oʊ','au5','ɔː','aʊɚ'},'Y':{'oːɹ','oɪ','ɔːɹ','oi','ɔ','ɔː','oʊ','ʊɹ'},
 'ɜɹ':{'ɹ','ɔːɹ','ɛɹ','ʊɹ','ɜ','ʌ','ɑːɹ','ɚ','ə'},'ɜ':{'ɹ','ə','ʌ','ɚ','ɛ'},'əɹ':{'ɹ','ɜː'},'ɑɹ':{'ɑː','ɔːɹ','aː','aʊɚ','ɑ','ʌ','ɹ','a','oːɹ'},'ɔɹ':{'ɔː','oʊ','ɔ','o','oː','ɹ','ɑːɹ','ʊɹ'},'ɛɹ':{'ɛ','ɹ','æ','eə','eɪ','ɪɹ','ɛː','ɜː'},'ɪɹ':{'iː','ɪ','iə','ɹ','ɚ','ʊɹ','ɜː','ɛɹ','i'},'ʊɹ':{'ʊ','uː','ɹ','ɜː','oː'}}
NEARC={'t':{'d','ɾ','ʔ','r','th','t.','ɖ','t̪','ʈ'},'T':{'d','ɾ','ʔ','r','t','th'},'d':{'t','ɾ','ð','ɖ','r','d̪','tʰ','d.'},'ð':{'d','θ','ɾ','l','n','z','v','d̪','s'},'θ':{'ð','f','s','t','t̪'},'z':{'s','ʒ','z.','s.','ʃ'},'s':{'z','ʃ','s.','ts','θ','sː','ɕ'},'v':{'f','β','ʋ','b','w','ð'},'f':{'v','θ','p'},'ŋ':{'n','ɲ','m'},'n':{'ŋ','m','ɲ','n.','ɾ','ɳ'},'ɡ':{'k','ɣ','g'},'k':{'ɡ','kh','x','q','k.'},'b':{'p','β','v'},'p':{'b','ph','f'},
 'ʤ':{'tʃ','d','ʒ','dʑ','ts.','tɕ','dʒː','dz'},'ʧ':{'ʃ','dʒ','tɕ','ts.h','t','ts.','tɕh','tʃh','tʃː'},'ʃ':{'s','ʒ','tʃ','s.','ɕ','ʂ'},'ʒ':{'dʒ','ʃ','z','z.'},'w':{'ʊ','uː','v','l','u','ʍ','hw'},'j':{'i','iː','ɪ','dʒ','ʝ','ʲ'},'l':{'əl','ɫ','w','oʊ','ʊ','ɹ','lː','ʎ','ɔː'},'ɹ':{'ɚ','r','w','ɾ','ɐ','ɻ','ə','ɜː'},'h':{'x','ç','ɦ',''},'m':{'n','ŋ','mː'}}
FUNC=set('tə ɐ ɐn ænd æz æt ʌv ɔɹ fɔɹ hi hɜɹ ju jʊɹ ðæt ðə ði ðɛɹ wɪð kæn hæv hæd hæz wʌz wɜɹ ɪz ɪt ɪn ɪf bi bɪn ɑɹ tʊ tu mi mI wi ðA ðəm ɛm fɹʌm ʌs kʊd wʊd'.split())
def syms(w):
    s=re.sub(r"[^A-Za-zæɑɔəɐʌᵊᵻɜɪʊɛɡʤʧŋɹɾʃʒθðʔˈˌ]","",w);o=[];i=0;st=''
    from_two=set(("ɑɹ","ɔɹ","ʊɹ","ɛɹ","ɪɹ","əɹ","ɜɹ","ᵊl"))
    c=re.sub('[ˈˌ]','',s);marks={};n=0
    for ch in s:
        if ch in 'ˈˌ': marks[n]=ch
        else: n+=1
    while i<len(c):
        t=c[i:i+2];nx=c[i+2:i+3]
        if not (t in from_two and not (t[1]=='ɹ' and nx in V and nx and t not in('ɜɹ','əɹ'))): t=c[i]
        o.append((t,marks.get(i,'')));i+=len(t)
    return o
def real(it,k,thr=-3.0):
    ws=it['ps'].split();o=[]
    if k[4] and k[4][0]==['short']: return [('short',0,'','',-99)]
    sy=[syms(w) for w in ws]
    for wi,ki,sym,p,*alt in k[4]:
        if p>=thr: continue
        w=ws[wi];a=alt[0][0] if alt and alt[0][1]>-2.5 else '-';al=[x[0] for x in alt if x[1]>-2.0]
        st=sy[wi][ki][1];nb=lambda d:(sy[wi][ki+d][0] if 0<=ki+d<len(sy[wi]) else None)
        nxt=nb(1) or next((sy[j][0][0] for j in range(wi+1,len(sy)) if sy[j]),None);prv=nb(-1) or next((sy[j][-1][0] for j in range(wi-1,-1,-1) if sy[j]),None)
        if re.sub('[ˈˌ]','',w) in FUNC and 'ˈ' not in w: continue
        if sym[0] in V:
            if st!='ˈ':
                if not any(x in DIPH and x[0]!=(nxt or ' ')[0] for x in al[:1]): continue
                if a in NEARV.get(sym,()): continue
            elif any(x in NEARV.get(sym,()) for x in al): continue
        else:
            if any(x in NEARC.get(sym,()) for x in al): continue
            if sym in 'tdT' and ((nxt and nxt[0] not in V) or (prv and prv[0] not in V)): continue         # last test, want to, twenty
            if sym=='h' and st=='' and p>-6 : continue
            if sym in ('l','j','w','ɹ') and a in SCH|{'-','ɔː'} : continue
        o.append((w,ki,sym,a,p))
    for wi,ki,e,p in k[5]:
        if wi<0: o.append(('^',0,'+',e,p));continue
        s=sy[wi][ki][0];nx=sy[wi][ki+1][0] if ki+1<len(sy[wi]) else next((sy[j][0][0] for j in range(wi+1,len(sy)) if sy[j]),None);end=ki==len(sy[wi])-1
        near=(s or '')+(nx or '')
        if e in('ɹ','ɚ','ɜː') and ('ɹ' in near or 'ɜ' in near): continue
        if e in('w','uː','ʊ','oʊ','l','əl') and re.search('[uOWʊwl]',near): continue
        if e in('j','i','iː','ɪ') and re.search('[iIAYjɪ]',near): continue
        if e in SCH and not (end and s[0] not in V and (nx is None or nx[0] not in V)) and not(ki==0 and False): continue
        if e in('t','d','p','b','k','ʔ','ɾ','ɡ','h') and not end: continue
        if e in('t','d','ɾ','ʔ') : continue
        if e in NEARC.get(s,()) or e in NEARC.get(nx or '',()): continue
        if e in NEARV.get(s,()) or e in NEARV.get(nx or '',()): continue
        o.append((ws[wi],ki,'+',e,p))
    return o
if __name__=='__main__':
    import collections
    C=load();thr=float(sys.argv[1]) if len(sys.argv)>1 else -4
    tot=collections.Counter();weak=collections.defaultdict(list);nc=0
    for id,it,k in C:
        for w in set(it['ps'].split()): tot[w]+=1
        r=real(it,k,thr);nc+=bool(r)
        for w,ki,sym,a,p in r: weak[(w,ki,sym,a)].append((it['text'][:60],p,k[3][:90]))
    print(len(C),'clips; with a real difference',nc,'; kinds',len(weak))
    for k,v in sorted(weak.items(),key=lambda x:(-len(x[1]),x[0])): print(len(v),tot[k[0]],*k,'|',v[0][0],'|',v[0][1],'|',v[0][2] if len(v[0][0])<30 else '')
