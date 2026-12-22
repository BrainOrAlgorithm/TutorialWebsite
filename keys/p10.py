import re
B='/home/user/tw-site/'
for f in ['data/en/jn-9-eng-b-changqing-mock2-2025.js','papers/jn-9-eng-b-changqing-mock2-2025.js']:
    s=open(B+f,encoding='utf8').read()
    n=[s.count('给别人给植物'),s.count('这位来自'),s.count('北京乃至全国人民')]
    s=s.replace('给别人给植物','帮别人给植物')
    for m in re.finditer(r'.{0,40}(?:41 ?岁(?:的)?男子|北京乃至全国人民).{0,40}',s): print(f[:6],s.count('\n',0,m.start())+1,m.group(0))
    s=s.replace('北京乃至全国人民','北京和北京以外的人们')
    open(B+f,'w',encoding='utf8').write(s); print(f,n)
p=B+'analysis/jn-9-cn-b-laiwu-ym2-2026.js'; s=open(p,encoding='utf8').read()
a='才知道是没有办法才说“算了”。"] },'; assert s.count(a)==1
s=s.replace(a,'才知道是没有办法才说“算了”。"],\n  stemIssue: "题干写的是“这首诗”，其实《南乡子》是词牌名，这首作品是南宋吴潜的一首词，是词不是诗。这个写法不影响选择。" },')
open(p,'w',encoding='utf8').write(s)
p=B+'exam-engine.js'; s=open(p,encoding='utf8').read()
a='([A-Z]{1,5}|[a-z])(?![A-Za-z])/g, (m, a, v, off, all) => {'; assert s.count(a)==1
s=s.replace(a,'([A-Z]{1,5}|[a-z]|[kabmnptc][xymnbc])(?![A-Za-z])/g, (m, a, v, off, all) => {')
a='''          if (NOT_VAR.has(v)) return m;'''; assert s.count(a)==1
s=s.replace(a,a+'''\n          if (v.length === 2 && /[a-z]/.test(v) && !/[=+\\-−–×<>＜＞≤≥≠^²³(（]\\s*\\d*$/.test(before) && !/^\\s*[=+\\-−–²³<>＜＞≤≥≠]/.test(rest)) return m; // kx、mn 这类字母相乘：旁边有运算符号才算''')
open(p,'w',encoding='utf8').write(s)
s=open(B+'index.html',encoding='utf8').read(); assert 'exam-engine.js?v=110' in s; s=s.replace('exam-engine.js?v=110','exam-engine.js?v=111'); open(B+'index.html','w',encoding='utf8').write(s)
