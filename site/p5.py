import re
R='/home/user/tw-site/'
s=open(R+'qc-en.js',encoding='utf8').read()
a=s.index('    const col = new Map(), id = (m) =>'); b=s.index('    const words = M.flatMap((m) => [{ f: m.f, c: m.c }')
s=s[:a]+'''    // 颜色：跨句子互相对应的词用同一种颜色；同一句里不同的词组一定用不同颜色
    const col = new Map(), usedAt = new Map(), pk = (w) => (typeof w === "string" ? w : ix.list.indexOf(w)), at = (w) => { const k = pk(w); if (!usedAt.has(k)) usedAt.set(k, new Set()); return usedAt.get(k); }, ck = (w, f) => pk(w) + "|" + f.toLowerCase();
    const fresh = (...w) => { for (let n = 1; n < 7; n++) if (![...usedAt.values()].some((v) => v.has(n))) return n; for (let n = 1; n < 7; n++) if (!w.some((x) => at(x).has(n))) return n; return 1; }, give = (w, f, c) => { col.set(ck(w, f), c); at(w).add(c); return c; };
    M.forEach((m) => { let c = col.get(ck(m.from, m.f)), e = col.get(ck(m.x, m.b)); const far = m.from !== m.x;
      if (!c && !e) { c = give(m.from, m.f, fresh(m.from, m.x)); e = give(m.x, m.b, far ? c : fresh(m.x)); }
      else if (!e) e = give(m.x, m.b, far && !at(m.x).has(c) ? c : fresh(m.x)); else if (!c) c = give(m.from, m.f, far && !at(m.from).has(e) ? e : fresh(m.from));
      m.c = c; m.e = e; });
'''+s[b:]
def r(x,y,n=1):
    global s
    assert s.count(x)==n,(s.count(x),x[:80]); s=s.replace(x,y)
r('{ f: m.f, c: m.c }, { f: m.b, c: m.c }]), say','{ f: m.f, c: m.c }, { f: m.b, c: m.e }]), say')
r('[{ f: m.b, c: m.c, z: m.bz }]','[{ f: m.b, c: m.e, z: m.bz }]')
r('${chip(m.b, m.c, m.x)}','${chip(m.b, m.e, m.x)}')
r('const out = [], M =','const out = [], M =',0) if 'const out = [], M =' not in s else None
# 对话：说“第几句话（谁）”，不说第几段
r('  function place(' if '  function place(' in s else '  const place = (ss, ix) => {','  const place = (ss, ix) => {\n    const turns = ix.list.filter((x) => !x.heading), who = (x) => (x.en.match(/^([A-Z][A-Za-z. ]{0,18}):/) || [])[1];\n    if (turns.length > 4 && turns.filter(who).length > turns.length * 0.7) { const n = turns.indexOf(ss[0]) + 1; if (n) return `对话第 ${n} 句${who(ss[0]) ? `（${who(ss[0])}）` : ""}`; }')
open(R+'qc-en.js','w',encoding='utf8').write(s)
c=open(R+'site.css',encoding='utf8').read()
c=c.replace('--c4: #e3d8fb; }','--c4: #e3d8fb; --c5: #ffd8b3; --c6: #c4ecec; }').replace('--c4: #463768; }','--c4: #463768; --c5: #6b4320; --c6: #1d4f50; }')
c=c.replace('.x-ana mark.c4 { background: var(--c4); }','.x-ana mark.c4 { background: var(--c4); } .x-ana mark.c5 { background: var(--c5); } .x-ana mark.c6 { background: var(--c6); }')
c=c.replace('.en-s mark.en-fill.c4 { background: var(--c4); }','.en-s mark.en-fill.c4 { background: var(--c4); } .en-s mark.en-fill.c5, .en-zh mark.en-fill.c5 { background: var(--c5); } .en-s mark.en-fill.c6, .en-zh mark.en-fill.c6 { background: var(--c6); }')
open(R+'site.css','w',encoding='utf8').write(c)
d=open(R+'qc-docx.js',encoding='utf8').read()
d=d.replace('c4: { shd: "E3D8FB" },','c4: { shd: "E3D8FB" }, c5: { shd: "FFD8B3" }, c6: { shd: "C4ECEC" },'); open(R+'qc-docx.js','w',encoding='utf8').write(d)
