import json,glob,re
D='/root/.claude/projects/-home-user/6462584e-401b-551e-95b0-86ff09ff35fe/subagents/workflows/'
for f in sorted(glob.glob(D+'*/agent-*.jsonl')):
    for l in open(f):
        if '.bak' not in l: continue
        try: d=json.loads(l)
        except: continue
        c=(d.get('message') or {}).get('content')
        if not isinstance(c,list): continue
        for x in c:
            if x.get('type')=='tool_use' and '.bak' in json.dumps(x['input']): print(d.get('timestamp'),f.split('/')[-2],'CMD',json.dumps(x['input'],ensure_ascii=False)[:600])
            if x.get('type')=='tool_result' and '.bak' in json.dumps(x.get('content')): print(d.get('timestamp'),'OUT',json.dumps(x.get('content'),ensure_ascii=False)[:300])
