import json,subprocess,os,re
R=json.load(open('/tmp/claude-0/s/505180673132/scratchpad/essay/r.json'));D='/tmp/claude-0/s/505180673132/scratchpad/essay/first/'
g=lambda *a:subprocess.run(['git',*a],capture_output=True,text=True,cwd='/home/user/tw-site').stdout
files={}
for f in os.listdir('papers'):
    if f.endswith('.js'):
        m=re.search(r'"?id"?\s*:\s*["\'](jn-[^"\']+)',open('papers/'+f,encoding='utf8').read());files[m.group(1)]=f
for i in sorted({r['id'] for r in R}):
    f=files.get(i)
    if not f:print('无',i);continue
    c=g('log','--diff-filter=A','--format=%h','--','papers/'+f).split()[-1]
    open(D+f,'w',encoding='utf8').write(g('show',c+':papers/'+f))
print(len(os.listdir(D)))
