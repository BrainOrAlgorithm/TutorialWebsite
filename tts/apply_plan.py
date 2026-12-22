# delete the clips that must be renamed or redone (all are clips this project generated; list = plan.json + 3 misread published ones)
import json,os
R='/home/user/tutorialwebsite/'; P=json.load(open('/tmp/claude-0/s/505180673132/scratchpad/tts/plan.json'))
keys=set(P['orph'])|set(P['redo'])|set(P['pubfix'])|{'be-used-to-doing','be-used-to-doing-sth'}
n=0
for k in keys:
    for x in ('','_n','_v','_adj'):
        f=R+'audio/w/'+k+x+'.mp3'
        if os.path.exists(f) and (x=='' or k in P['orph'] or k in P['pubfix']): os.remove(f); n+=1
V=R+'tools/tts/records/verified_words.txt'; L=open(V).read().split('\n'); K=[l for l in L if l and os.path.exists(R+l)]
open(V,'w').write('\n'.join(dict.fromkeys(K))+'\n'); print('removed',n,'verified list',len(L),'->',len(K))
