import json,sys
p=sys.argv[1];n=int(sys.argv[2]) if len(sys.argv)>2 else 0
d=json.load(open('/tmp/claude-0/-home-user/6462584e-401b-551e-95b0-86ff09ff35fe/tasks/'+p+'.output'))
r=d.get('result',d) if isinstance(d,dict) else d
if isinstance(r,str): r=json.loads(r)
for x in r[n:]:
    for k in('write','verify'):
        v=x.get(k) or x;print(x['id'],k,json.dumps({'d':v.get('doubtfulOfficial'),'u':v.get('unsure')},ensure_ascii=False)[:2500])
        if v is x: break
