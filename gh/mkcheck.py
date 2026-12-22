import json,os,glob,hashlib,random,subprocess
R='/home/user/tutorialwebsite/';T=R+'tools/tts/records/'
old=set(subprocess.run(['git','-C',R,'ls-tree','-r','--name-only','origin/main','audio'],capture_output=True,text=True).stdout.split('\n'))
com=set(subprocess.run(['git','-C',R,'ls-tree','-r','--name-only','HEAD','audio'],capture_output=True,text=True).stdout.split('\n'))
random.seed(7);S=[];W=[]
for f in sorted(glob.glob(T+'*.items.json')):
    pid=os.path.basename(f)[:-11]
    if not os.path.exists(T+pid+'.verify.json') or pid=='jn-9-zhongkao-2026': continue
    for it in json.load(open(f))['items']:
        if it['file'] in old or it['file'] not in com: continue
        (S if it['kind']=='s' else W).append(it)
print(len(S),len(W))
rs=random.sample(S,40); rw={}
for it in random.sample(W,len(W)):
    if len(rw)==40: break
    if '_' in it['key'] or it['key'] not in rw: rw[it['key']]=it
# a few long sentences and part-of-speech words must be in the set
rs[:6]=sorted(S,key=lambda x:-len(x['text']))[:60:10]
hw=[w for w in W if '_' in w['key'] and '~' not in w['key']][:400:80]
for w in hw: rw[w['key']]=w
words=[{'w':w['w'],'pos':w['pos']} for w in rw.values()]
paper=[{'id':'gh-check','title':'GitHub check','sections':[{'id':'sec','translation':[{'en':s['en'],'words':[]} for s in rs]+[{'en':'','words':words}]}]}]
O='/tmp/claude-0/s/505180673132/scratchpad/gh/run/check/'
open(O+'paper.js','w').write('window.JINAN_PAPERS = '+json.dumps(paper,ensure_ascii=False,indent=1)+';\n')
exp={}
for it in rs: exp['s/gh-check/'+it['key']+'.mp3']=hashlib.sha256(open(R+it['file'],'rb').read()).hexdigest()
for k,it in rw.items(): exp['w/'+k+'.mp3']=hashlib.sha256(open(R+it['file'],'rb').read()).hexdigest()
json.dump(exp,open(O+'expected.json','w'),indent=1,sort_keys=True);print(len(rs),len(rw),len(exp),max(len(s['text']) for s in rs))
