"""take the re-recorded clips (final/redo/R-*/) into final/audio and final/rec: merge.py [--write]
A new clip replaces the old one when its text or phonemes changed, or when it is better. The rest that is still not ok is printed for a look by hand."""
import json,glob,os,shutil,sys,collections
sys.path.insert(0,'/home/user/tutorialwebsite/tools/tts');import phones as P,mk
W='--write' in sys.argv;F='final/';new={};files={};alt={}
for f in sorted(glob.glob(F+'redo/'+(os.environ.get('RND') or 'R-*')+'/*.listen.json')):
    d=json.load(open(f));r=os.path.dirname(f);alt.update(d['alt'])
    for c in d['clips']: k=(c['kind'],c['key']);new[k]=c;files[k]=f"{r}/{c['kind']}/{c['key']}.opus"
want={tuple(x[:2]):x[2] for x in json.load(open('all/redo.json'))}
print('wanted',len(want),'recorded',len(new),'missing',len(set(want)-set(new)),'ok',sum(c['ok'] for c in new.values()),'other seed',len(alt))
n=0;left=[]
for f in sorted(glob.glob(F+'rec/*.listen.json')):
    d=json.load(open(f));u=d['id'];ch=False
    for i,c in enumerate(d['clips']):
        k=(c['kind'],c['key'])
        if k not in new: continue
        a=f"{F}audio/w/{k[1]}.opus" if k[0]=='w' else f"{F}audio/s/{u}/{k[1]}.opus"
        d['clips'][i]=new[k];d['alt'].pop(':'.join(k),None);n+=1;ch=True
        if ':'.join(k) in alt: d['alt'][':'.join(k)]=alt[':'.join(k)]
        if W: shutil.copyfile(files[k],a)
    if ch and W: json.dump(d,open(f,'w'),ensure_ascii=False,indent=0)
    if W and ch:
        g=f.replace('.listen.json','.items.json');it=json.load(open(g))
        for i in it['items']:
            k=(i['kind'],i['key'])
            if k in new: i['text'],i['ps']=new[k]['text'],new[k]['ps']
        json.dump(it,open(g,'w'),ensure_ascii=False,indent=1)
print('clips replaced',n)
for k,c in new.items():
    if not c['ok']: left.append(c)
print('left',len(left))
for c in left: print(c['kind'],c['key'],'|',c['text'][:80],'|',' / '.join(c['asr'])[-110:],'|',c['said'][-70:],'|',[tuple(x) for x in c['diff']],c['bad'])
