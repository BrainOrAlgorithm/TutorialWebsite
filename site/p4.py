import re
R='/home/user/tw-site/'
s=open(R+'qc-en.js',encoding='utf8').read()
i=s.index('    // 完形：整句 → 前后句的联系'); j=s.index('    G = pairs(why.replace(')
s=s[:i]+'''    if (z0) return explain(sec, q, H, { ix, bl, opts, zh, ans, row, T, lines, place: (x) => column([x], ix) || place([x], ix) });
'''+s[j:]
s=s.replace("const z0 = q.cz, bi = bl ? ix.list.indexOf(bl.s) : -1;","const z0 = q.enx;")
a='  function render(sec, q, H) {'
assert s.count(a)==1
new=r'''  // 中文里对应的那几个字也涂上同样的颜色（或画上同样的线）；只标第一处
  function tintZh(z, g, H) {
    const hit = []; g.forEach(({ f, c }) => { if (!f) return; const k = z.indexOf(f); if (k < 0 || hit.some((h) => k < h[1] && k + f.length > h[0])) return; hit.push([k, k + f.length, c]); });
    hit.sort((x, y) => x[0] - y[0]); let o = "", at = 0; hit.forEach(([x, y, c]) => { o += H.t(z.slice(at, x)) + `<mark class="${c}">${H.t(z.slice(x, y))}</mark>`; at = y; }); return o + H.t(z.slice(at));
  }
  // 按 data/en 里的线索讲一道题。m：[题目/选项/本句里的词, 关系, 线索句序号, 线索句里的词, 说明, 词的中文, 线索词的中文]
  function explain(sec, q, H, { ix, bl, opts, zh, ans, row, T, lines, place }) {
    const d = q.enx, all = ix.all, own = bl && bl.s, bi = own ? ix.list.indexOf(own) : -1, out = [], M = (d.m || []).map(([a, rel, n, b, t, az, bz]) => { const k = a.indexOf("|"), w = k < 0 ? "" : a.slice(0, k), f = a.slice(k + 1); return { f, rel, x: all[n - 1], b, t, az, bz, from: !w ? own : /^\d+$/.test(w) ? all[w - 1] : w }; }).filter((m) => m.x);
    const col = new Map(), id = (m) => (typeof m.from === "string" ? m.from : ix.list.indexOf(m.from)) + "|" + m.f.toLowerCase(); M.forEach((m) => { const k = id(m), k2 = ix.list.indexOf(m.x) + "|" + m.b.toLowerCase(), c = col.get(k) || col.get(k2) || (new Set(col.values()).size % 4) + 1; col.set(k, c); if (!col.has(k2)) col.set(k2, c); m.c = c; });
    const words = M.flatMap((m) => [{ f: m.f, c: m.c }, { f: m.b, c: m.c }]), say = (w, p) => (H.sayWord ? H.sayWord(w, p) : ""), TT = (t, cls) => lines(t || "").map((x) => `<p${cls ? ` class="${cls}"` : ""}>${tint(T(x), words)}</p>`).join("");
    const near = (x) => { const g = ix.list.indexOf(x) - bi; return x.heading ? "标题" : bi < 0 ? "" : g === -1 ? "上一句" : g === 1 ? "下一句" : ""; };
    const spot = (x) => (typeof x === "string" ? (x === "题目" ? "题目" : `${x} 选项`) : x === own ? "本句" : near(x) || place(x));
    const chip = (f, c, x) => `<span class="en-ch"><mark class="c${c}" lang="en">${f === "____" ? `第 ${H.t(String(bl ? bl.n : q.num))} 空` : H.t(f)}</mark><small>${H.t(spot(x))}</small></span>`;
    const card = (x, isOwn) => {
      const e = M.flatMap((m) => [...(m.from === x ? [{ f: m.f, c: m.c, z: m.az }] : []), ...(m.x === x ? [{ f: m.b, c: m.c, z: m.bz }] : [])]), hole = e.find((y) => y.f === "____"), n = near(x);
      const en = isOwn ? plain(x.t.en.replace(new RegExp(`\\[\\[${bl.n}\\|([^\\]]*)\\]\\]`), "\u0001$1\u0002")) : x.en, h = H.t(en).replace("\u0001", `<mark class="en-fill${hole ? ` c${hole.c}` : ""}">`).replace("\u0002", "</mark>");
      const zc = e.filter((y) => y.z).map((y) => ({ f: y.z, c: `c${y.c}` })); if (isOwn && d.z) zc.unshift({ f: d.z, c: `en-fill${hole ? ` c${hole.c}` : ""}` });
      return `<div class="en-ev"><div class="en-loc"><b>${H.t(place(x))}</b>${n && n !== "标题" ? `<span>${n}</span>` : ""}<button type="button" class="en-go" data-ev-go="${H.t(sec.id)}|${ix.list.indexOf(x)}">在原文里看</button>${H.saySent ? H.saySent(x.t.en) : ""}</div><p class="en-s" lang="en">${tint(h, e)}</p>${x.zh ? `<p class="en-zh">${tintZh(x.zh, zc, H)}</p>` : ""}</div>`;
    };
    // 1 题目 / 填好后的句子
    const inQ = (w) => M.filter((m) => m.from === w).map((m) => ({ f: m.f, c: m.c, z: m.az })), stemEn = /[A-Za-z]{2}/.test(q.stem || "") && !own;
    if (stemEn) out.push(row("题目", `<p class="en-s" lang="en">${tint(H.rich(q.stem), inQ("题目"))}</p>${q.stemZh ? `<p class="en-zh">${tintZh(q.stemZh, inQ("题目").map((y) => ({ f: y.z, c: `c${y.c}` })), H)}</p>` : ""}${TT(d.ask)}`));
    if (own) out.push(row("填好后", card(own, true) + TT(d.ask)));
    // 2 线索：一张卡片一句原文，下面逐条说明哪个词对应哪个词
    const seen = [...new Set(M.map((m) => m.x))].sort((a, b) => (b === own) - (a === own)), shown = new Set(own ? [own] : []);
    const link = seen.map((x) => { const pre = M.filter((m) => m.x === x && typeof m.from !== "string" && !shown.has(m.from) && m.from !== x).map((m) => m.from), c = [...new Set([...pre, x])].filter((y) => !shown.has(y)); c.forEach((y) => shown.add(y));
      return c.map((y) => card(y)).join("") + M.filter((m) => m.x === x).map((m) => `<div class="en-pair"><p class="en-pr">${chip(m.f, m.c, m.from)}<b>${H.t(m.rel)}</b>${chip(m.b, m.c, m.x)}</p>${TT(m.t)}</div>`).join(""); }).join("");
    out.push(row("找线索", link + (d.l ? `<p class="en-so">${tint(T(d.l), words)}</p>` : ""), "is-ev"));
    if (d.r) out.push(row(opts.length ? "句中作用" : "怎么填", TT(d.r)));
    // 3 选项
    const W = d.w || {}, li = (o, body) => `<li class="${o.k === ans ? "ok" : "bad"}"><b>${H.t(o.k)}</b><i>${o.k === ans ? H.check : H.cross}</i><div>${body}</div></li>`;
    const bank = opts.length ? opts : [];
    if (bank.length) out.push(row(Array.isArray(W[bank[0].k]) ? "四个词" : "逐项看", `<ul class="ms-opts${Array.isArray(W[bank[0].k]) ? " cz" : ""}">${bank.map((o) => {
      const w = W[o.k];
      if (Array.isArray(w)) { // 完形：词、发音、词性、意思、理由、用法、例句（中英文画同样的线）
        const ez = String(w[3] || "").split(/\{([^}]*)\}/).map((x, i) => (i % 2 ? `<u>${H.t(x)}</u>` : H.t(x))).join("");
        return li(o, `<p class="cz-w"><strong lang="en">${H.t(o.en)}</strong>${say(o.en, w[0])}${H.vb ? H.vb(o.en, w[0], zh[o.k], w[2], String(w[3] || "").replace(/[{}]/g, "")) : ""}<em>${H.t(w[0] || "")}</em><span>${H.t(zh[o.k] || "")}</span></p><p class="cz-y">${tint(T(w[4] || ""), words)}</p><p class="cz-u"><b>用法</b><span>${T(w[1] || "")}</span></p><p class="cz-u"><b>例句</b><span><span class="cz-e" lang="en">${markWord(w[2] || "", o.en, H)}</span>${H.saySent ? H.saySent(w[2]) : ""}<br><span class="cz-z">${ez}</span></span></p>`);
      }
      const g = inQ(o.k); return li(o, `<p class="en-op"><span lang="en">${tint(H.rich(o.en), g)}</span>${o.zh || zh[o.k] ? `<span class="en-gl">${tintZh(o.zh || zh[o.k], g.map((y) => ({ f: y.z, c: `c${y.c}` })), H)}</span>` : ""}</p>${w ? `<p>${tint(T(w), words)}</p>` : ""}`);
    }).join("")}</ul>`));
    return out.join("");
  }
'''
s=s.replace(a,new+a)
# 七选五：选项在大题的选项库里
s=s.replace('zh = q.optionsZh || {}, ans = String(q.answer || "").trim();','zh = q.optionsZh || {}, ans = String(q.answer || "").trim();\n    if (q.enx && sec.optionBank && sec.optionBank.length) { const z = {}; (sec.sharedOptions || []).forEach((o) => { if (o && o.key) z[o.key] = o.zh; }); opts.length = 0; sec.optionBank.forEach((o) => { const t = typeof o === "object" ? o.text : String(o), k = typeof o === "object" ? o.key : t.trim()[0]; opts.push({ k, en: String(t).replace(/^\\s*[A-G]\\s*[.．、:]?\\s*/, ""), zh: z[k] || "" }); }); }',1)
s=re.sub(r'  const used = \(sec, q\) => \{ if \(q\.cz.*?filter\(\(i\) => i >= 0\); \}','''  const used = (sec, q) => { const I = index(sec); if (q.enx) { const b = blank(sec, q); return [...new Set([b && b.s, ...(q.enx.m || []).flatMap((x) => [I.all[x[2] - 1], /^\\\\d+\\\\|/.test(x[0]) ? I.all[parseInt(x[0], 10) - 1] : null])])].filter(Boolean).map((x) => I.list.indexOf(x)); }''',s,flags=re.S)
s=s.replace('/^\\\\d+\\\\|/','/^\\d+\\|/')
s=s.replace(' const ix = index(sec), e = evidence(sec, q)',' const ix = I, e = evidence(sec, q)')
open(R+'qc-en.js','w',encoding='utf8').write(s)
# 载入：正文规范化以后再合并
p=R+'qc-data.js'; d=open(p,encoding='utf8').read()
d=re.sub(r'  // data/en/<id>\.js.*?\n  function applyEn\(p\) \{.*?\n  \}\n','''  // data/en/<id>.js：英语每道题的线索对应、选项讲解、完形的单词和例句
  function applyEn(p) {
    const a = (window.QC_EN || {})[p.id]; if (!a) return;
    (p.sections || []).forEach((s) => (s.questions || []).forEach((q) => { if (a[q.num] && (s.translation || []).length) q.enx = a[q.num]; }));
  }
''',d,flags=re.S)
d=d.replace('applyAna(p); applyEn(p); window.QCCore.normalizePaper(p);','applyAna(p); window.QCCore.normalizePaper(p); applyEn(p);'); assert 'normalizePaper(p); applyEn(p);' in d
open(p,'w',encoding='utf8').write(d)
c=open(R+'site.css',encoding='utf8').read()
if '.cz-z u' not in c:
    c+='.cz-z u { text-decoration-color: var(--brand); text-decoration-thickness: 1.5px; text-underline-offset: 4px; } .en-zh mark.en-fill { font-weight: 600; color: var(--ok); border-bottom: 1.5px solid currentColor; border-radius: 0; background: none; } .en-zh mark.en-fill.c1 { background: var(--c1); } .en-zh mark.en-fill.c2 { background: var(--c2); } .en-zh mark.en-fill.c3 { background: var(--c3); } .en-zh mark.en-fill.c4 { background: var(--c4); }\n'
open(R+'site.css','w',encoding='utf8').write(c)
