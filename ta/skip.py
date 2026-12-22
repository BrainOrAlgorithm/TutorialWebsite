p='/home/user/tw-site/qc-audio.js'; s=open(p,encoding='utf-8').read()
a="      const it = list[s.i];\n      if (s.opts.onIndex)"
assert s.count(a)==1
s=s.replace(a,"      const it = list[s.i];\n      if (it.skip) { next(); return; }\n      if (s.opts.onIndex)")
open(p,'w',encoding='utf-8').write(s)
import re
p='/home/user/tw-site/index.html'; s=open(p,encoding='utf-8').read()
print(re.findall(r'(?:qc-audio|paper-core|exam-engine)\.js\?v=[\w.]+',s))
