/* 语文精讲的原文对应：讲解里用引号引出的原文，自动在文章里找到，同色标出，点一下就过去看 */
(() => {
  "use strict";
  const KEEP = /[\u3400-\u9fffA-Za-z0-9]/, SKIP = "button, .pn, .cn-n, svg, script, style, .sr";
  const bare = (s) => [...String(s)].filter((c) => KEEP.test(c)).join("");
  function textMap(el) {
    const S = [], at = [], w = el.ownerDocument.createTreeWalker(el, 4); let n;
    while ((n = w.nextNode())) { if (n.parentElement.closest(SKIP)) continue; for (let i = 0; i < n.data.length; i++) if (KEEP.test(n.data[i])) { S.push(n.data[i]); at.push([n, i]); } }
    return { S: S.join(""), at };
  }
  const cut = (S) => S.replace(/加点字|波浪线|画线/g, (x) => "\u0000".repeat(x.length)); // 原卷格式说明不参与查找
  // 引号里的内容（跨标签也算），按省略号拆成几段，每段四个字以上才找
  function quotes(el) {
    const w = el.ownerDocument.createTreeWalker(el, 4), out = []; let n, open = null;
    while ((n = w.nextNode())) {
      if (n.parentElement.closest(".katex, svg, .cn-q, .x-ans")) continue;
      for (let i = 0; i < n.data.length; i++) {
        const c = n.data[i];
        if (c === "“") open = { n, i }; else if (c === "”" && open) { if (open.n === n) out.push([n, open.i + 1, i]); open = null; }
      }
    }
    return out;
  }
  const parts = (t) => t.split(/…+|\.{3,}/).map(bare).filter((x) => x.length > 3);
  // 去掉旧标记
  const clear = (el) => { el.querySelectorAll("mark.cn-m").forEach((m) => m.replaceWith(...m.childNodes)); el.querySelectorAll(".cn-n").forEach((x) => x.remove()); el.normalize(); };
  // boxes：[{ id, el }] 按离题目由近到远排好；把讲解里的引文变成可点的同色文字，返回 [{ id, key, text, c }]
  function link(ana, boxes) {
    const seen = new Map(), out = [], maps = boxes.map((b) => ({ id: b.id, S: cut(b.S || (b.S = textMap(b.el).S)) }));
    quotes(ana).reverse().forEach(([n, a, b]) => {
      const t = n.data.slice(a, b), P = parts(t); if (!P.length) return;
      const hit = maps.find((m) => P.every((p) => m.S.includes(p))); if (!hit) return;
      const k = `${hit.id}|${P.join("|")}`; if (!seen.has(k)) seen.set(k, { id: hit.id, P });
      const mid = n.splitText(a); mid.splitText(b - a); const q = n.ownerDocument.createElement("span"); q.setAttribute("role", "button"); q.tabIndex = 0; q.className = "cn-q"; q.dataset.cnGo = k; q.title = "在原文里看"; mid.replaceWith(q); q.append(mid);
    });
    let c = 0; ana.querySelectorAll(".cn-q").forEach((q) => { const s = seen.get(q.dataset.cnGo); if (!s.c) { s.c = (c++ % 6) + 1; out.push({ ...s, key: q.dataset.cnGo }); } q.classList.add("c" + s.c); });
    return out;
  }
  // want：[{ P, c, key, nums }]，在文章里标出来
  function paint(el, want) {
    clear(el); const D = el.ownerDocument; let done = 0;
    want.forEach((q) => q.P.forEach((p, pi) => {
      const M = textMap(el), k = cut(M.S).indexOf(p); if (k < 0) return; done++;
      const by = new Map(); for (let i = k; i < k + p.length; i++) { const [n, o] = M.at[i]; if (!by.has(n)) by.set(n, [o, o]); else by.get(n)[1] = o; }
      const L = [...by].reverse(); L.forEach(([n, [a, b]], j) => {
        if (n.parentElement.closest("mark.cn-m")) { n.parentElement.closest("mark.cn-m").dataset.k += "\n" + q.key; return; }
        const t = n.splitText(a); if (t.data.length > b - a + 1) t.splitText(b - a + 1);
        const m = D.createElement("mark"); m.className = `cn-m c${q.c}`; m.dataset.k = q.key; t.replaceWith(m); m.append(t);
        if (j === L.length - 1 && !pi) { const s = D.createElement("span"); s.className = "cn-n"; s.textContent = q.nums.join("、"); m.before(s); }
      });
    }));
    return done;
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.classList && e.target.classList.contains("cn-q")) e.target.click(); });
  window.QCCn = { link, paint, clear, quotes, textMap, bare };
})();
