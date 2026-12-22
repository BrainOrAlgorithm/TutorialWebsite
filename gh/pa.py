"""analyse ph/*.ph.json.gz: which phonemes are clearly not what they should be. Groups by (phoneme word, position, what was heard)."""
import json,glob,gzip,re,sys,collections,math
S='/tmp/claude-0/s/505180673132/scratchpad/gh/'
V=set("AIOWYiuɑɔəɐʌᵊᵻɜɪʊæɛ")
isv=lambda s:s[0] in V
EV=re.compile(r'^[aeiouyæɑɔəɐʌᵻɜɪʊɛɚø]')
def load(root=S+'final/'):
    C=[]
    for f in sorted(glob.glob(root+'ph/*.ph.json.gz')):
        id=f.split('/')[-1][:-11];it={i['key']:i for i in json.load(open(root+f'rec/{id}.items.json'))['items']}
        for k in json.load(gzip.open(f))['clips']: C.append((id,it[k[1]],k))
    return C
def issues(it,k,thr=-3.0):
    """clear differences: a consonant or a stressed vowel that the model does not find (ln p < thr), or an extra sound"""
    ws=it['ps'].split();o=[]
    if k[4] and k[4][0]==['short']: return [('short',0,'','',-99)]
    for wi,ki,sym,p,*alt in k[4]:
        if p>=thr: continue
        w=ws[wi]; a=alt[0] if alt else ['',0]
        o.append((w,ki,sym,a[0] if a[1]>-1.6 else '-',p))
    for wi,ki,e,p in k[5]: o.append((ws[wi] if wi>=0 else '^',ki,'+',e,p))
    return o
