import re,json
R='/home/user/tw-site/'
p=R+'exam-engine.js'; s=open(p,encoding='utf-8').read()
s=s.replace('["词数要求", t.wordLimit], ["评分标准", t.score]\n','["词数要求", t.wordLimit]\n')
a='''<div class="wg-sub">特别注意</div><ul class="wg-notes">${notes.map((n) => `<li>${wgText(n)}</li>`).join("")}</ul>` : ""}\n'''
assert s.count(a)==1
s=s.replace(a,a+'''          ${wgList(t.score).length ? `<div class="wg-sub">评分标准</div><ul class="wg-notes">${wgList(t.score).map((n) => `<li>${wgText(n)}</li>`).join("")}</ul>` : ""}\n''')
open(p,'w',encoding='utf-8').write(s)
SC={
'jn-9-eng-b-licheng-ym1-2026':['第一档（21–25 分）：要点齐全，语法错误在 3 处以内，句子通顺、有变化，字数达标。','第二档（16–20 分）：要点基本齐全，语法错误 4–6 处。','第三档（11–15 分）：语法错误较多，但意思基本清楚。','第四档（6–10 分）和第五档（5 分以下）：漏掉的要点多，或者影响理解。','另外：字迹潦草，酌情扣 1–2 分；拼写错误每个扣 1 分，同一个词写错几次只扣一次。'],
'jn-8-eng-b-zhangqiu-mid-2026':['第一档（21–25 分）：要点齐全，能正确表达自己的看法，句子通顺、有变化，书写工整，语法错误在 3 处以内，字数符合要求。','第二档（16–20 分）：要点基本齐全，句子通顺、有变化，书写工整，语法错误 4–6 处，字数符合要求。','第三档（11–15 分）：要点基本齐全，句子还算通顺，书写较工整，语法错误较多，字数基本符合。','第四档（6–10 分）：要点不全，句子不够通顺，语法错误较多，字数不足。','第五档（5 分以下）：明显漏掉要点，或者写了无关内容，错误多到影响理解。','另外：字迹潦草，酌情扣 1–2 分；拼写错误每个扣 1 分，同一个词写错几次只扣一次。']}
for i,v in SC.items():
    p=R+'papers/'+i+'.js'; s=open(p,encoding='utf-8').read()
    s,n=re.subn(r'"score": "满分 25 分，分五档(?:[^"\\]|\\.)*"',lambda m:'"score": '+json.dumps(v,ensure_ascii=False),s); assert n==1
    open(p,'w',encoding='utf-8').write(s)
