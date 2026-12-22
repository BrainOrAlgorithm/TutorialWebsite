R='/home/user/tw-site/'
p=R+'exam-engine.js'; s=open(p,encoding='utf-8').read()
a='q.solution || q.en || q.cloze)'; assert s.count(a)==1; s=s.replace(a,'q.solution || q.enx)')
a='if (!h || h.auto || sec.writingGuide || isListeningNoScript(sec)'; assert s.count(a)==1
s=s.replace(a,'if (!h || h.auto || sec.writingGuide || (sec.questions || []).some((q) => q.enx) || isListeningNoScript(sec)')
open(p,'w',encoding='utf-8').write(s)
for f in ['papers/jn-9-gaoxin-2026.js','data/en/jn-9-gaoxin-2026.js']:
    s=open(R+f,encoding='utf-8').read(); print(f,s.count('Dear You'))
    import re
    for m in re.finditer(r'.{12}Dear You.{8}',s): print('   ',m.group(0))
