import re
R='/home/user/tw-site/'
p=R+'exam-engine.js'; s=open(p,encoding='utf-8').read()
a='["词数要求", t.wordLimit]\n'; assert s.count(a)==1
s=s.replace(a,'["词数要求", t.wordLimit], ["评分标准", t.score]\n')
a='if (!h || h.auto || isListeningNoScript(sec)'; assert s.count(a)==1
s=s.replace(a,'if (!h || h.auto || sec.writingGuide || isListeningNoScript(sec)')
a='!qs.some((q) => q.solution) && sec.handout;'; assert s.count(a)==1
s=s.replace(a,'!sec.writingGuide && !qs.some((q) => q.solution) && sec.handout;')
open(p,'w',encoding='utf-8').write(s)
p=R+'index.html'; t=open(p,encoding='utf-8').read(); t=t.replace('exam-engine.js?v=119','exam-engine.js?v=120'); open(p,'w',encoding='utf-8').write(t)
SC={
'jn-9-eng-b-licheng-ym1-2026':'满分 25 分，分五档。第一档 21–25 分：要点齐全，语法错误在 3 处以内，句子通顺、有变化，字数达标。第二档 16–20 分：要点基本齐全，语法错误 4–6 处。第三档 11–15 分：语法错误较多，但意思基本清楚。第四档 6–10 分和第五档 5 分以下：漏掉的要点多，或者影响理解。字迹潦草酌情扣 1–2 分；拼写错误每个扣 1 分，同一个词写错几次只扣一次。',
'jn-8-eng-b-zhangqiu-mid-2026':'满分 25 分，分五档。一档 21–25 分：要点齐全，能正确表达自己的看法，句子通顺、有变化，书写工整，语法错误在 3 处以内，字数符合要求。二档 16–20 分：要点基本齐全，句子通顺，书写工整，语法错误 4–6 处，字数符合要求。三档 11–15 分：要点基本齐全，句子还算通顺，语法错误较多，字数基本符合。四档 6–10 分：要点不全，句子不够通顺，语法错误较多，字数不足。五档 5 分以下：明显漏掉要点，或者写了无关内容，错误多到影响理解。字迹潦草酌情扣 1–2 分；拼写错误每个扣 1 分，同一个词写错几次只扣一次。'}
import json
for i,v in SC.items():
    p=R+'papers/'+i+'.js'; s=open(p,encoding='utf-8').read()
    m=re.search(r'\n(\s*)"wordLimit": ("(?:[^"\\]|\\.)*"),?',s); assert m and len(re.findall(r'"wordLimit"',s))==1,(i,)
    s=s[:m.end(2)]+',\n'+m.group(1).lstrip('\n')+'"score": '+json.dumps(v,ensure_ascii=False)+s[m.end(2):]
    open(p,'w',encoding='utf-8').write(s)
p=R+'papers/jn-9-zhongkao-eng-2025.js'; s=open(p,encoding='utf-8').read(); a='满分25分，词数100左右（含官方参考范文与讲义）'; print(s.count(a)); s=s.replace(a,'满分25分 · 词数100左右'); open(p,'w',encoding='utf-8').write(s)
