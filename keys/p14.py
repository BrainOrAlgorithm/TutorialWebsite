import re
B='/home/user/tw-site/'
p=B+'papers/jn-9-math-b-gaoxin-ym2-2026.js'; s=open(p,encoding='utf8').read()
a='"q": "(7 - x)² + (6 - x)² + (5 - x)² + (6 - x)²"'; assert s.count(a)==1; s=s.replace(a,a.replace(' - x)',' - x̄)')); open(p,'w',encoding='utf8').write(s)
p=B+'analysis/jn-9-cn-b-huaiyin-ym1-2026.js'; s=open(p,encoding='utf8').read()
i=s.index('"17": { answer: "B"'); j=s.index('"18": {',i); q=s[i:j]
m=re.search(r'at: \[\[3, "正好相反"\]\]',q); assert m; q=q.replace(m.group(0),'at: [["B", "正好相反"]]')
m=re.search(r'at: \[\[1, "观点有四个"\], \[2, "对应的观点是"\]\]',q); assert m; q=q.replace(m.group(0),'at: [[1, "观点有四个"], ["A", "对应的观点是"]]')
k=q.index('    { title: "看 A、C、D：都能支撑"'); e=q.index('  summary:',k); blk=q[k:e]
W=re.findall(r'"([ABCD]) 项(不?适合)。([^"]*)"',blk); assert [w[0] for w in W]==['A','C','D','B'],W
d={w[0]:(w[1],w[2]) for w in W}
d['C']=(d['C'][0],d['C'][1].replace('就是愿意吸收新东西','“兼收并蓄”是把不同的东西都吸收进来，就是愿意吸收新东西')); d['D']=(d['D'][0],d['D'][1]+'“守正”是守住正确的东西。')
opts=',\n'.join('    { key: "%s", correct: %s, reason: "%s。%s" }'%(x,'false' if x=='B' else 'true','能支撑' if x!='B' else '最不适合',d[x][1]) for x in 'ABCD')
q=q[:k].rstrip().rstrip(',')+' ],\n  options: [\n'+opts+'],\n'+q[e:]
s=s[:i]+q+s[j:]; open(p,'w',encoding='utf8').write(s); print(q)
