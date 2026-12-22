import re
p='/home/user/tw-site/qc-en.js'; s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
r('  function render(sec, q, H) {','''  // 同色对应：把互相对应的英文词组涂成同一种颜色。g：[{ f: 词组, c: 颜色号 }]，h 是已经转好的网页文字
  const esc = (x) => x.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&");
  function tint(h, g) {
    const L = g.filter((x) => x.f && x.f !== "____").sort((a, b) => b.f.length - a.f.length); if (!L.length) return h;
    const fix = (x) => x.replace(/&/g, "&amp;").replace(/[’‘'ʼ]/g, "'"), pat = L.map((x) => esc(fix(x.f)).replace(/'/g, "[’‘'ʼ]").replace(/"/g, '["“”]').replace(/\\s+/g, "\\\\s+"));
    const re = new RegExp(`(?<![A-Za-z])(?:${pat.map((x) => `(${x})`).join("|")})(?![A-Za-z])`, "gi");
    let skip = 0;
    return h.split(/(<[^>]+>)/).map((x, i) => { if (i % 2) { if (/^<mark/.test(x)) skip++; else if (/^<\\/mark/.test(x)) skip--; return x; } return skip ? x : x.replace(re, (m, ...a) => { const k = a.findIndex((v) => typeof v === "string" && v === m); return `<mark class="c${L[Math.max(0, k)].c}">${m}</mark>`; }); }).join("");
  }
  // 阅读题：从“题干 A = 原文 B”“原文 A 对应 B 项 …”里找出成对的英文，给每一对一种颜色
  function pairs(t) {
    const g = [], re = /([A-Za-z][A-Za-z0-9’'ʼ$%,.\\- ]*?)[”"’]?\\s*(?:（[^（）]*）)?\\s*(?:=|＝|对应(?:的(?:就)?是)?|相当于|就是|也就是|即)\\s*(?:(?:题干|原文|选项|文中|题目)(?:中|里)?的?)?\\s*(?:[A-G]\\s*(?:项|选项)?(?:的|中的)?)?\\s*[“"‘]?([A-Za-z][A-Za-z0-9’'ʼ$%,.\\- ]*[A-Za-z0-9%])/g;
    const cut = (x) => x.trim().replace(/^[A-G]\\s+(?=[A-Z])/, "").replace(/[\\s,.\\-]+$/, ""); let m;
    while ((m = re.exec(t))) { const a = cut(m[1]), b = cut(m[2]); re.lastIndex = m.index + m[0].length - m[2].length; if (a.length < 3 || b.length < 3) continue; const old = g.find((x) => x.f.toLowerCase() === a.toLowerCase() || x.f.toLowerCase() === b.toLowerCase()), c = old ? old.c : new Set(g.map((x) => x.c)).size + 1; if (c > 4) break; [a, b].forEach((f) => { if (!g.some((x) => x.f.toLowerCase() === f.toLowerCase())) g.push({ f, c }); }); }
    return g;
  }
  function render(sec, q, H) {''')
# 卡片：有成对颜色时用颜色，没有时才用浅黄
r('''    const card = (ss, frags, note, zhIn, say) => {''','''    let G = [];
    const card = (ss, frags, note, zhIn, say, g) => {''')
r('''const body = en.includes("\\u0001") ? H.t(en).replace("\\u0001", '<mark class="en-fill">').replace("\\u0002", "</mark>") : mark(en, keys(en, frags, why), H);''','''const cs = g || G, has = cs.length && tint(H.t(en), cs) !== H.t(en), fc = (g || []).find((x) => x.f === "____");
      const body = en.includes("\\u0001") ? tint(H.t(en).replace("\\u0001", `<mark class="en-fill${fc ? ` c${fc.c}` : ""}">`).replace("\\u0002", "</mark>"), cs) : has ? tint(H.t(en), cs) : g ? H.t(en) : mark(en, keys(en, frags, why), H);''')
i=s.index('      out.length = 0;\n      out.push(row("填好后"'); j=s.index('      out.push(row("句中作用"')
s=s[:i]+'''      out.length = 0;
      // m：[这一句的词, 关系, 线索句序号, 线索句里的词, 说明]；同一个词同一种颜色
      const M = z0.m || [], col = new Map(), all = index(sec).all; M.forEach(([a]) => { if (!col.has(a)) col.set(a, (col.size % 4) + 1); });
      const inOwn = M.flatMap(([a, , n, b]) => [{ f: a, c: col.get(a) }, ...(all[n - 1] === bl.s ? [{ f: b, c: col.get(a) }] : [])]), words = M.flatMap(([a, , , b]) => [{ f: a, c: col.get(a) }, { f: b, c: col.get(a) }]);
      const TT = (t) => lines(t).map((x) => `<p>${tint(T(x), words)}</p>`).join("");
      out.push(row("填好后", card([bl.s], [], "", "", true, inOwn)));
      const spot = (x) => (x === bl.s ? "本句" : near(ix.list.indexOf(x)).replace(/^(?:前文|后文|同一段的.*)$/, "") || place([x], ix)), chip = (f, c, x) => `<span class="en-ch"><mark class="c${c}" lang="en">${f === "____" ? `第 ${H.t(String(bl.n))} 空` : H.t(f)}</mark><small>${spot(x)}</small></span>`;
      const seen = [...new Set(M.map((x) => all[x[2] - 1]).filter(Boolean))].sort((a, b) => (b === bl.s) - (a === bl.s));
      const link = seen.map((x) => { const mine = M.filter((y) => all[y[2] - 1] === x); return (x === bl.s ? "" : card([x], [], near(ix.list.indexOf(x)), "", false, mine.map((y) => ({ f: y[3], c: col.get(y[0]) })))) + mine.map(([a, rel, , b, t]) => `<div class="en-pair"><p class="en-pr">${chip(a, col.get(a), bl.s)}<b>${H.t(rel)}</b>${chip(b, col.get(a), x)}</p>${TT(t)}</div>`).join(""); }).join("");
      out.push(row("找线索", link + (z0.l ? `<p class="en-so">${tint(T(z0.l), words)}</p>` : ""), "is-ev"));
'''+s[j:]
r('''    const pos = get(/空格位置/);
    // 2 依据''','''    G = pairs(why.replace(/\\*\\*/g, ""));
    const pos = get(/空格位置/);
    // 2 依据''')
r('''const T = (t) => gloss(H.rich(t))''','''const T = (t) => tint(gloss(H.rich(t)), G)''') if 'const T = (t) => gloss(H.rich(t))' in s else r('T = (t) => gloss(H.rich(t))','T = (t) => tint(gloss(H.rich(t)), G)')
r('<span lang="en">${H.rich(o.en)}</span>','<span lang="en">${tint(H.rich(o.en), G)}</span>')
r('  const used = (sec, q) => {','''  const used = (sec, q) => { if (q.cz && blank(sec, q)) { const I = index(sec); return [...new Set([I.list.indexOf(blank(sec, q).s), ...(q.cz.m || []).map((x) => I.list.indexOf(I.all[x[2] - 1]))])].filter((i) => i >= 0); }''')
open(p,'w',encoding='utf8').write(s)
c=open('/home/user/tw-site/site.css',encoding='utf8').read()
c+='''/* 同色对应 */
:root { --c1: #ffe7a3; --c2: #cfe4ff; --c3: #ffd9dd; --c4: #e3d8fb; } :root[data-theme="dark"] { --c1: #5a4a14; --c2: #1f416b; --c3: #6a2f38; --c4: #463768; }
.x-ana mark[class^="c"] { padding: 1px 3px; margin: 0 -1px; border-radius: 4px; color: inherit; box-decoration-break: clone; -webkit-box-decoration-break: clone; } .x-ana mark.c1 { background: var(--c1); } .x-ana mark.c2 { background: var(--c2); } .x-ana mark.c3 { background: var(--c3); } .x-ana mark.c4 { background: var(--c4); }
.en-s mark.en-fill.c1 { background: var(--c1); } .en-s mark.en-fill.c2 { background: var(--c2); } .en-s mark.en-fill.c3 { background: var(--c3); } .en-s mark.en-fill.c4 { background: var(--c4); }
.en-pair { margin: 12px 0 4px; } .en-pair + .en-ev { margin-top: 18px; } .x-ana .en-pr { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 12px; margin-bottom: 3px; } .en-pr > b { font: 500 14px/1.7 var(--ui); color: var(--ink2); } .en-ch { display: inline-flex; flex-wrap: wrap; align-items: baseline; gap: 0 8px; } .en-ch mark { font: 600 calc(var(--fs, 17px))/1.65 var(--en); } .en-ch small { font: 400 13px/1.6 var(--ui); color: var(--ink3); }
'''
open('/home/user/tw-site/site.css','w',encoding='utf8').write(c)
