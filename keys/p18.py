p='/home/user/tw-site/exam-engine.js'; s=open(p,encoding='utf8').read()
a='(1.21 / Math.max(over, 1.01) * 0.985)'; assert s.count(a)==1; s=s.replace(a,'(1.1 / Math.max(over, 1) * 0.985)'); open(p,'w',encoding='utf8').write(s)
