import re
B='/home/user/tw-site/'
def ed(p,L):
    s=open(B+p,encoding='utf8').read()
    for a,b in L:
        assert s.count(a)==1,(p,s.count(a),a); s=s.replace(a,b)
    open(B+p,'w',encoding='utf8').write(s)
ed('site.css',[('.ms-opts i { height: 1.88em;','.ms-opts li > i { height: 1.88em;'),('.ms-opts .ok i { color: var(--ok); }','.ms-opts .ok > i { color: var(--ok); }')])
s=open(B+'site.css',encoding='utf8').read(); s,n=re.subn(r'\.ms-opts \.bad i \{','.ms-opts .bad > i {',s); assert n==1; open(B+'site.css','w',encoding='utf8').write(s)
ed('qc-docx.js',[('''      const lead = /^\\s*(?:=|≠|≈|<|>|≤|≥)/.test(d.querySelector("mrow") ? d.querySelector("mrow").textContent : "") ? mt("\\u200b", "text") : "";''','''      const body = d.querySelector("mrow") ? d.querySelector("mrow").textContent.replace(/[\\s\\u200b\\u2061-\\u2064]/g, "") : "";
      if (/^[=≠≈<>≤≥+−×÷±·]$/.test(body)) return run(body, {}); // 只有一个运算符（夹在汉字中间）：当普通文字写
      const edge = (re) => (re.test(body) ? mt("\\u200b", "text") : ""), tail = edge(/[=≠≈<>≤≥+−×÷±·]$/);
      const lead = edge(/^[=≠≈<>≤≥×÷·]/);'''),
('return `<m:oMath>${lead}${omml(d)}</m:oMath>`;','return `<m:oMath>${lead}${omml(d)}${tail}</m:oMath>`;'),
('以等号开头的一行：前面垫一个零宽字符','以运算符开头或结尾的一行：垫一个零宽字符')])
s=open(B+'index.html',encoding='utf8').read(); print(re.findall(r'(?:site\.css|exam-engine\.js|qc-docx\.js|data/index\.js)\?v=\d+',s)); s=s.replace('site.css?v=15','site.css?v=16'); open(B+'index.html','w',encoding='utf8').write(s)
s=open(B+'exam-engine.js',encoding='utf8').read(); print(re.findall(r'qc-docx\.js\?v=\d+',s)); s=s.replace('qc-docx.js?v=3','qc-docx.js?v=4'); open(B+'exam-engine.js','w',encoding='utf8').write(s)
