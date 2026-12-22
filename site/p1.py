import re
def ed(p,rs):
    p='/home/user/tw-site/'+p; s=open(p,encoding='utf8').read()
    for a,b in rs:
        assert s.count(a)==1,(p,s.count(a),a[:90]); s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)
s=open('/home/user/tw-site/qc-en.js',encoding='utf8').read()
m=re.search(r'\n  const place = \((\w+), (\w+)\) => \{?',s) or re.search(r'\n  (?:const|let) place\b',s)
col='''
  // 海报、通知这类分栏的材料：说“哪一栏第几句”，比数段落好找
  function column(ss, ix) {
    const inner = ix.list.filter((x, i) => i && x.heading); if (inner.length < 3 || !ss[0].no) return "";
    const at = ix.list.indexOf(ss[0]); let h = null, n = 0;
    for (let i = 0; i <= at; i++) { const x = ix.list[i]; if (x.heading) { h = i ? x : null; n = 0; } else n += x.end - x.no + 1; }
    const from = n - (ss[0].end - ss[0].no), to = from + ss.reduce((a, s) => a + s.end - s.no + 1, 0) - 1, name = h ? h.en.replace(/[【】\\[\\]]/g, "").replace(/\\s*[（(][^（）()]*[）)]\\s*/g, "").replace(/[:：.\\s]+$/, "") : "";
    return name.length > 40 ? "" : `${name ? `“${name}”一栏` : "开头"}第 ${from}${to > from ? `～${to}` : ""} 句`;
  }'''
assert m, 'no place'
s=s[:m.start()]+col+s[m.start():]
s=s.replace('<b>${place(ss, ix)}</b>','<b>${H.t(column(ss, ix) || place(ss, ix))}</b>'); assert 'column(ss, ix) ||' in s
a='if (!el.querySelector(".pn") && ix.paras > 2) {'; assert a in s
s=s.replace(a,'if (!el.querySelector(".pn") && ix.paras > 2 && ix.list.filter((x, i) => i && x.heading).length < 3) {')
open('/home/user/tw-site/qc-en.js','w',encoding='utf8').write(s)
ed('exam-engine.js',[
 ('      window.QCEn.paint(el, sec, want);\n    });','      el.classList.toggle("ev-quiet", /完形/.test(sec.title || "") && root.querySelectorAll(`#sec_${CSS.escape(sec.id)} .x-ana`).length > 2); // 完形几乎每句都有空，展开得多时只在点“在原文里看”时标出来\n      window.QCEn.paint(el, sec, want);\n    });'),
 ('const want = new Map(); arr1(sec.questions)','const want = new Map(); if (!/完形/.test(sec.title || "")) arr1(sec.questions)')])
ed('qc-docx.js',[('  function simplify(root) {\n','  function simplify(root) {\n    root.querySelectorAll(".en-ansx").forEach((x) => { x.prepend("　"); const z = x.querySelector(".en-gl"); if (z) z.before("　"); });\n    root.querySelectorAll(".en-ty").forEach((x) => x.after("　"));\n    root.querySelectorAll(".passage mark").forEach((x) => { x.dataset.p = "1"; });\n'),
 ('let q = { ...r, ...(TAG[n.tagName] || {}) }; if (n.dataset.c','let q = { ...r, ...(TAG[n.tagName] || {}) }; if (n.dataset.p) q.shd = "FFF8E1"; if (n.dataset.c')])
s=open('/home/user/tw-site/site.css',encoding='utf8').read()
s=s.replace('mark.en-m.is-now { animation','.ev-quiet mark.en-m:not(.is-now) { background: none; } .ev-quiet mark.en-m:not(.is-now)::before { display: none; } mark.en-m.is-now { animation',1)
open('/home/user/tw-site/site.css','w',encoding='utf8').write(s)
