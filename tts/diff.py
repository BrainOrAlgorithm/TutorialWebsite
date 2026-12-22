import json,glob,os,re
old=json.load(open('fast/_changes.json'))
if old and isinstance(old[0],dict): old=[]
oldnew={(c[0],c[1],c[2]):(c[5],c[6]) for c in old}
ch=[];unk={};ctx={}
W=['He','Buda','Ne','Te','Tou','Fa','Bang','Macao','Kong','Hong','Dao','Huan','Fei','Lai','Bei','Ping','Kui','Song','Tang','Sun','Bu','Hou','Do','Su','Ni','Sanmao','Lang','Bai','Long','Min','Fang','Ying','Ai','Ao','Gai','Shi']
for f in glob.glob('fast/*.json'):
    if os.path.basename(f).startswith('_'): continue
    d=json.load(open(f)); pid=os.path.basename(f)[:-5]
    items=d['items'] if isinstance(d,dict) else d
    for it in items:
        kind,key,*r=it; o=(r[0],r[1]);n=(r[2],r[3])
        if o!=n: ch.append((pid,kind,key,*o,*n))
    for u in (d.get('unknown') or []) if isinstance(d,dict) else []:
        k=json.dumps(u,ensure_ascii=False); unk[k]=unk.get(k,0)+1
print(len(ch),len({c[0] for c in ch}))
json.dump(ch,open('fast/_changes.json','w'),ensure_ascii=False)
diff=[c for c in ch if oldnew.get((c[0],c[1],c[2]))!=(c[5],c[6])]
print('new vs last',len(diff)); seen=set()
for c in diff:
    if c[5] in seen: continue
    seen.add(c[5]); print(c[1],'|',c[5][:120],'|',c[6][:150])
print('unknown',sorted(unk)[:100])
