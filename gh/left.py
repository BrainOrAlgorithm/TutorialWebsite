import json,glob,collections
C=collections.Counter()
for f in sorted(glob.glob('final/redo/R2-*/*.listen.json')):
    d=json.load(open(f))
    for c in d['clips']:
        a=d['alt'].get(c['kind']+':'+c['key'],0);C[(str(a)[0]=='L','ok' if c['ok'] else 'left')]+=1
        if not c['ok']: print(c['kind'],c['key'],'seed',a,'|',c['text'][:80],'|',c['asr'][-1][-60:],'|',c['said'][-50:],'|',[tuple(x) for x in c['diff']],[tuple(x) for x in c.get('hiss',[])] or c['bad'])
print(C)
