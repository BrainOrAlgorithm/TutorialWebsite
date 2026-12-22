"""alt_seeds.json and approved.json for tools/tts from final/rec; every clip left that nobody looked at is printed"""
import json,glob,sys
T='/home/user/tutorialwebsite/tools/tts/';old=set(json.load(open('all/approved_old.json')));hand=set(json.load(open('all/approved_hand.json'))) if len(sys.argv)>1 else set()
alt={};ap=[];rest=[]
for f in sorted(glob.glob('final/rec/*.listen.json')):
    d=json.load(open(f))
    for k,v in d['alt'].items():
        if alt.get(k,v)!=v: print('CONFLICT',k,alt[k],v,d['id'])
        alt[k]=v
    for c in d['clips']:
        if c['ok']: continue
        p=f"audio/w/{c['key']}.opus" if c['kind']=='w' else f"audio/s/{d['id']}/{c['key']}.opus"
        if p in old or p in hand: ap.append(p)
        else: rest.append(p);print(p,'|',c['text'][:70],'|',c['said'][-40:],[tuple(x) for x in c['diff']],c['bad'])
print('alt',len(alt),'approved',len(ap),'rest',len(rest));json.dump(rest,open('all/rest.json','w'))
if len(sys.argv)>1 and not rest:
    json.dump(dict(sorted(alt.items())),open(T+'alt_seeds.json','w'),ensure_ascii=False,indent=0);json.dump(sorted(ap),open(T+'approved.json','w'),ensure_ascii=False,indent=0);print('written')
