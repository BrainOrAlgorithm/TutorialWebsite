"""summary of every finished unit: what did not pass, and clips whose sound values stand out"""
import json,subprocess,sys,collections
G='/tmp/claude-0/s/505180673132/scratchpad/gh/out'
run=lambda *a:subprocess.run(['git','-C',G,*a],capture_output=True).stdout
run('fetch','-q','origin','claude/audio-out')
fs=[f for f in run('ls-tree','--name-only','FETCH_HEAD','rec/').decode().split() if f.endswith('.listen.json')]
C=[];alt=0
for f in fs:
    d=json.loads(run('show','FETCH_HEAD:'+f)); alt+=len(d['alt'])
    for c in d['clips']: c['id']=d['id']; C.append(c)
W=[c for c in C if c['kind']=='w'];S=[c for c in C if c['kind']=='s']
print(f"units {len(fs)} words {len(W)} sentences {len(S)} other seed {alt} not passed words {sum(not c['ok'] for c in W)} sentences {sum(not c['ok'] for c in S)}")
print('sound problems:',collections.Counter(b for c in C if not c['ok'] for b in c['bad']))
if 'left' in sys.argv:
    for c in C:
        if not c['ok']: print(c['kind'],c['id'],c['key'],'|',c['text'][:120],'|',' / '.join(c['asr'])[:200],'|',c['ps'][:60] if c['kind']=='w' else '','|',c['near'],c['bad'])
for k in ('head','tail','floor','level','peak','pause','click','dur'):
    v=sorted(c[k] for c in C if k in c)
    if v: print(k,'min',v[0],'1%',v[len(v)//100],'med',v[len(v)//2],'99%',v[-1-len(v)//100],'max',v[-1])
