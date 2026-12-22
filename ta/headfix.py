p='/home/user/tw-site/paper-core.js'; s=open(p,encoding='utf-8').read()
a='''    const h = String(sec.passage || "").match(HEAD);
    if (!h) return false;
'''
assert s.count(a)==1
s=s.replace(a,'''    const h = headOf(sec);
    if (!h) return false;
''')
a='''    const T = words(h[1]);
'''
assert s.count(a)==1
s=s.replace(a,'''    const T = words(h[1]);
    // 完形、填空：标题里有某一空的答案
    if (/完形|填空|填词/.test(sec.title || "") && (sec.questions || []).some((q) => {
      let a = String((q && q.answer) || "").split("|")[0].trim();
      if (/^[A-G]$/.test(a)) { const o = (q.options || []).find((x) => (typeof x === "object" ? x.key : String(x).trim()[0]) === a); a = o ? (typeof o === "object" ? o.text : String(o).slice(2)) : ""; }
      const w = [...words(a)]; return w.length > 0 && w.length < 4 && w.every((x) => T.has(x));
    })) return true;
''')
a='''  function headTells(sec) {
'''
s=s.replace(a,'''  function headOf(sec) {
    const p = String(sec.passage || ""), h = p.match(HEAD); if (h) return h;
    const t = sec.passageTitle && `**${sec.passageTitle}**`;
    return t && p.startsWith(t) ? [t, String(sec.passageTitle).replace(/^\\s*Cloze\\s*·\\s*/i, "")] : null;
  }
'''+a,1)
a='''(sec.headTells ? String(sec.passage).replace(HEAD, "") : sec.passage)'''
assert s.count(a)==1
s=s.replace(a,'''(sec.headTells ? String(sec.passage).slice(headOf(sec)[0].length).replace(/^\\s+/, "") : sec.passage)''')
open(p,'w',encoding='utf-8').write(s)
p='/home/user/tw-site/exam-engine.js'; s=open(p,encoding='utf-8').read()
a='''    sec.translation.forEach((item) => {
      if (!item || !item.en) return;
      const entry = { item, i: idx++ };
'''
assert s.count(a)==1
s=s.replace(a,'''    const hide = sec.headTells && !gistOpen(sec);
    sec.translation.forEach((item) => {
      if (!item || !item.en) return;
      const entry = { item, i: idx++ };
      if (hide && item.heading && !entry.i) return;
''')
a='''      return { url, text: A.cleanEn(t.en), gap: t.heading || newPara ? 600 : 160 };
    });
    return recorded ? items : null;'''
assert s.count(a)==1
s=s.replace(a,'''      return { url, text: A.cleanEn(t.en), gap: t.heading || newPara ? 600 : 160 };
    });
    if (items.length && list[0].heading && sec.headTells && !gistOpen(sec)) items[0].skip = true;
    return recorded ? items : null;''')
open(p,'w',encoding='utf-8').write(s)
