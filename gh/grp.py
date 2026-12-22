"""group the clips that did not pass by: expected words -> heard words (second = medium model, and small)"""
import json,glob,re,sys,collections,difflib,os
S='/tmp/claude-0/s/505180673132/scratchpad/gh/'; T='/home/user/tutorialwebsite/tools/tts/'
import numpy as np
src=open(T+'verify.py').read();V={'re':re,'np':np};exec(src[src.index('ONES = '):src.index('def load16')],V)
L=[]
for f in sorted(glob.glob(S+'final/rec/*.listen.json')):
    d=json.load(open(f))
    for c in d['clips']:
        if not c['ok']: L.append((d['id'],c))
def diffs(ref,hyp):
    a,b=V['norm'](ref),V['norm'](hyp);o=[]
    for t,i,j,k,l in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
        if t!='equal' and ''.join(a[i:j])!=''.join(b[k:l]): o.append((' '.join(a[i:j]),' '.join(b[k:l])))
    return o
if __name__=='__main__':
    G=collections.defaultdict(list)
    for id,c in L:
        if c['kind']!='s': continue
        ds=[diffs(c['text'],h) for h in c['asr']]
        for e,h in ds[-1]:
            o=[x for y in ds[:-1] for x in y if x[0]==e]
            G[e].append((h,o[0][1] if o else '=ok=',id,c['key']))
        if not ds[-1]: G['<<none>>'].append((c['asr'][-1],str(c['bad']),id,c['key']))
    print(len(L),'clips',len(G),'groups')
    for e,v in sorted(G.items(),key=lambda x:(-len(x[1]),x[0])):
        m=collections.Counter(h for h,_,_,_ in v);s=collections.Counter(h for _,h,_,_ in v)
        print(f"{len(v)} [{e}] M:"+' ; '.join(f"{k}*{n}" if n>1 else k for k,n in m.most_common(6))+" S:"+' ; '.join(f"{k}*{n}" if n>1 else k for k,n in s.most_common(4)))
