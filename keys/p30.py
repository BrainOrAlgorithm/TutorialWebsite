f='/home/user/tw-site/qc-docx.js'; s=open(f).read()
a='W = len.map((x) => Math.round((x / sum) * full)), out = [];\n    for (const x of rows) { let o = "";'
assert s.count(a)==1
s=s.replace(a,'fix = (el.dataset.cols || "").split(",").map(Number), W = fix.length === n && fix.every((x) => x > 0) ? fix.map((x) => Math.round((x / fix.reduce((a, b) => a + b, 0)) * full)) : len.map((x) => Math.round((x / sum) * full)), out = [];\n    for (const x of rows) { let o = "";')
open(f,'w').write(s)
import re
f='/home/user/tw-site/index.html'; s=open(f).read()
s=s.replace('vocab-book.js?v=11','vocab-book.js?v=12').replace('exam-engine.js?v=115','exam-engine.js?v=116')
print(re.findall(r'data/index\.js\?v=\d+',s)); open(f,'w').write(s)
