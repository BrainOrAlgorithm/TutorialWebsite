import json
p='gfill.js'; s=open(p,encoding='utf-8').read()
a="for (const t of s.translation || []) t.en = t.en.replace("
assert s.count(a)==1
s=s.replace(a,"for (const t of s.translation || []) t.en = t.en.replace(/\\*\\*(\\d+)\\.\\s*_{3,}\\*\\*(?:\\s*\\(([^)]+)\\))?/g, (m, k) => (ans[k] ? `[[${k}|${ans[k]}]]` : m)).replace(")
open(p,'w',encoding='utf-8').write(s)
h=json.load(open('hand.json'))
h['jn-9-eng-a-zhangqiu-fin-2026']={"73":[["同时，","（At ______ same time）同时，"]],"74":[["之间的实际距离，也","之间的实际距离，______也"]]}
json.dump(h,open('hand.json','w'),ensure_ascii=False,indent=1)
