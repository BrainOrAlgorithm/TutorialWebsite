import json,subprocess,time,sys,os
S='/tmp/claude-0/s/505180673132/scratchpad/gh/'
d=json.loads(subprocess.run(['node',S+'h/site/tools/tts/extract.js','jn-9-shizhong-ym1-2026'],capture_output=True,text=True).stdout)
s=d['sentences'][20:28];n=sum(len(x['en']) for x in s)
open(S+'b.js','w').write('window.JINAN_PAPERS='+json.dumps([{'id':'b','title':'b','sections':[{'id':'x','translation':[{'en':x['en'],'words':[]} for x in s]}]}]))
P='/home/user/tutorialwebsite/tools/tts/';A=['b','--paper-file',S+'b.js','--audio-root',S+'b/audio','--records-dir',S+'b/rec','--sentences-only']
for t in ('gen_audio.py','listen.py'):
    a=time.time();r=subprocess.run([P+'.venv/bin/python',P+t,*A],capture_output=True,text=True,env={**os.environ,'HF_HUB_OFFLINE':'1'});print(t,round(time.time()-a),'s for',len(s),'sentences',n,'letters',r.stdout.strip().split('\n')[-1][:100])
