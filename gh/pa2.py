from pa import *
C=load();L={}
for f in glob.glob(S+'final/rec/*.listen.json'):
    d=json.load(open(f))
    for c in d['clips']: L[(d['id'],c['kind'],c['key'])]=c
for id,it,k in C:
    if k[4] and k[4][0]==['short']:
        c=L[(id,k[0],k[1])];print(id,it['text'],it['ps'],'frames',k[2],'|',k[3],'| dur',c['dur'],c['ok'],c['asr'])
