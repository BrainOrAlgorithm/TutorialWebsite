p='/home/user/tw-site/papers/jn-9-eng-a-jiaxuan-mid-2026.js'; s=open(p,encoding='utf-8').read()
assert s.count('"第 54 空：她害怕自己根本完成不了。"')==1 and s.count('"zh": "她害怕自己根本完成不了。"')==1
s=s.replace('"第 54 空：她害怕自己根本完成不了。"','"第 54 空：她害怕自己根本不______完成。"').replace('"zh": "她害怕自己根本完成不了。"','"zh": "她害怕自己根本不能完成。"')
open(p,'w',encoding='utf-8').write(s)
p='/home/user/tw-site/data/en/jn-9-eng-a-jiaxuan-mid-2026.js'; s=open(p,encoding='utf-8').read()
s=s.replace('她害怕自己根本完成不了','她害怕自己根本不能完成').replace('害怕完成不了','害怕不能完成').replace('"根本完成不了"','"根本不能完成"')
assert '完成不了' not in s
i=s.index('"54": {'); j=s.index('"z": ""',i); assert j-i<20
s=s[:j]+'"z": "能"'+s[j+7:]
open(p,'w',encoding='utf-8').write(s)
