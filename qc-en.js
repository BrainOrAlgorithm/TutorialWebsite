/* 英语精讲的整理：把解析文字拆成“依据句（第几段第几句，英文＋中文）→ 怎么推出 → 逐项看”。
 * 段落、句子位置由程序拿原文逐字比对得出，不靠解析里写的段号。页面和 Word 共用。 */
(function () {
  "use strict";
  const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const plain = (s) => String(s || "").replace(/\[\[\d*\|?([^\]]*)\]\]/g, "$1").replace(/\*\*/g, "").replace(/<[^>]+>/g, "").trim();
  const cache = new WeakMap();

  // 一段文字里有几个句子（Mr. a.m. U.S. 这类缩写后的点不算）
  const ABBR = /\b(?:Mr|Mrs|Ms|Dr|St|No|Prof|Jr|Sr|vs|etc|e\.g|i\.e|a\.m|p\.m|U\.S|U\.K|D\.C|[A-Z])\.$/i;
  function sentences(t) {
    const out = [], re = /[.!?…]+["”’')\]]*(?=\s+["“‘'(\[]*[A-Z0-9]|\s*$)/g; let m, at = 0;
    while ((m = re.exec(t))) { const cut = t.slice(at, re.lastIndex); if (ABBR.test(cut) && re.lastIndex < t.length && !/[ap]\.m\.$/i.test(cut)) continue; out.push(cut.trim()); at = re.lastIndex; }
    if (t.slice(at).trim()) out.push(t.slice(at).trim());
    return out.length ? out : [t];
  }
  // 整篇文章的句子表：每句属于第几段第几句，连同翻译。标题不算段，和考试的数法一致
  function index(sec) {
    if (cache.has(sec)) return cache.get(sec);
    let src = (sec.translation || []).filter((t) => t && t.en), own = false;
    if (!src.length) {                                       // 还没有逐句翻译的试卷：直接从原文分段分句
      own = true;
      String(sec.passage || "").replace(/<br\s*\/?>/gi, "\n").split(/\n+/).map((x) => plain(x)).filter((x) => /[A-Za-z]/.test(x)).forEach((x, n) => sentences(x).forEach((e) => src.push({ en: e, zh: "", para: n + 1, heading: !/[.!?…:"”)]$/.test(x) && x.length < 90 })));
    }
    const list = [], all = [], count = {}, num = new Map(); let S = "";
    src.forEach((t) => { if (!t.heading && !num.has(t.para)) num.set(t.para, num.size + 1); });
    src.forEach((t) => {
      const en = plain(t.en), n = norm(en); if (!n) { all.push(null); return; }
      const para = num.get(t.para) || 0, k = t.heading ? 0 : sentences(en).length, from = (count[para] || 0) + 1;
      if (k) count[para] = from + k - 1;
      list.push({ t, para, no: k ? from : 0, end: k ? from + k - 1 : 0, en, zh: plain(t.zh), a: S.length, b: S.length + n.length, heading: !k });
      all.push(list[list.length - 1]); S += n;
    });
    const o = { list, all, S, paras: num.size, count, own };
    cache.set(sec, o); return o;
  }
  // 一段引文落在哪几句
  function locate(ix, quote) {
    const hit = [];
    String(quote).split(/\s*(?:…+|\.{3,}|⋯+|______+)\s*/).forEach((f) => {
      const n = norm(plain(f)); if (n.length < 4) return;
      let from = 0, at = ix.S.indexOf(n); const all = [];
      while (at >= 0 && all.length < 6) { all.push(at); from = at + 1; at = ix.S.indexOf(n, from); }
      if (!all.length) return;
      // 同样的词出现多次时，取离前一处最近的一句；短词出现多次就不猜
      if (all.length > 1 && n.length < 14) return;
      const s = all[0]; ix.list.forEach((x) => { if (x.a < s + n.length && x.b > s) hit.push({ s: x, frag: plain(f) }); });
    });
    return hit;
  }
  // 海报、通知这类分栏的材料：说“哪一栏第几句”，比数段落好找
  function column(ss, ix) {
    const inner = ix.list.filter((x, i) => i && x.heading); if (inner.length < 3 || !ss[0].no) return "";
    const at = ix.list.indexOf(ss[0]); let h = null, n = 0;
    for (let i = 0; i <= at; i++) { const x = ix.list[i]; if (x.heading) { h = i ? x : null; n = 0; } else n += x.end - x.no + 1; }
    const from = n - (ss[0].end - ss[0].no), to = from + ss.reduce((a, s) => a + s.end - s.no + 1, 0) - 1, name = h ? h.en.replace(/[【】\[\]]/g, "").replace(/\s*[（(][^（）()]*[）)]\s*/g, "").replace(/[:：.\s]+$/, "") : "";
    return name.length > 40 ? "" : `${name ? `“${name}”一栏` : "开头"}第 ${from}${to > from ? `～${to}` : ""} 句`;
  }
  const place = (ss, ix) => {
    const turns = ix.list.filter((x) => !x.heading), who = (x) => (x.en.match(/^([A-Z][A-Za-z. ]{0,18}):/) || [])[1];
    if (turns.length > 4 && turns.filter(who).length > turns.length * 0.7) { const n = turns.indexOf(ss[0]) + 1; if (n) return `对话第 ${n} 句${who(ss[0]) ? `（${who(ss[0])}）` : ""}`; }
    const by = new Map(); ss.forEach((s) => { if (!by.has(s.para)) by.set(s.para, new Set()); for (let k = s.no; k && k <= s.end; k++) by.get(s.para).add(k); });
    return [...by].map(([p, set]) => {
      const n = [...set].sort((a, b) => a - b); if (!n.length) return "标题";
      const run = n.length > 1 && n[n.length - 1] - n[0] === n.length - 1 ? `${n[0]}～${n[n.length - 1]}` : n.join("、");
      return `${ix.paras > 1 ? `第 ${p} 段` : ""}${ix.count[p] <= 1 ? (ix.paras > 1 ? "" : "全文") : `第 ${run} 句`}`;
    }).join("、");
  };

  function split(text) {
    const out = [], re = /\*\*\s*(?:([①-⑨])\s*)?([^*\n：:]{1,8})\s*\*\*\s*[：:]?\s*|\*\*\s*([①-⑨])\s*([^*\n：:]{1,8})[：:]\s*\*\*\s*/g; let m, last = null, at = 0;
    const src = String(text || "").replace(/\r/g, "");
    while ((m = re.exec(src))) {
      const lineStart = m.index === 0 || src[m.index - 1] === "\n"; if (!lineStart) continue;
      if (last) last.t = src.slice(at, m.index).trim(); else if (m.index > 0 && src.slice(0, m.index).trim()) out.push({ k: "", t: src.slice(0, m.index).trim() });
      last = { k: (m[2] || m[4]).trim(), t: "" }; out.push(last); at = re.lastIndex;
    }
    if (last) last.t = src.slice(at).trim(); else if (src.trim()) out.push({ k: "", t: src.trim() });
    return out;
  }
  // “A 项……；B 项……；C、D 两项……” → 每条说的是哪几个选项、理由是什么
  function options(text, keys) {
    const src = String(text || "").trim(); if (!src) return null;
    const K = "[A-G]", re = new RegExp(`(^|[；;。，,：:、\\n）)]\\s*|——|\\s?(?:和|与|及|而|其他|其余)\\s?)((?:${K}\\s*项?\\s*(?:、|，|,|/|和|与|及|以及)\\s*)*${K})\\s*(?=项|[两三四]项|[（(]|[.．]\\s?|“|——|：|都|均|是|中|只|\\s(?=[A-Za-z“\\u4e00-\\u9fff0-9]))`, "g"), cut = []; let m;
    while ((m = re.exec(src))) { const k = m[2].match(/[A-G]/g); if (k.every((x) => keys.includes(x))) cut.push({ k: [...new Set(k)], at: m.index + m[1].length, join: /和|与|及|、/.test(m[1]) }); }
    if (!cut.length) return null;
    const rows = []; cut.forEach((c, i) => {
      const t = src.slice(c.at, i + 1 < cut.length ? cut[i + 1].at : src.length).trim(), prev = rows[rows.length - 1];
      if (prev && c.join && !/——|[。；]|不|没|未/.test(prev.t)) { prev.k = [...new Set([...prev.k, ...c.k])]; prev.t += t; prev.multi = true; } else rows.push({ k: c.k, t });
    });
    rows.forEach((r) => { r.t = r.t.replace(/[；;，,、\s]+$/, "").replace(/(?:——|，)?(?:而|和|与)$/, ""); if (!r.multi && r.k.length === 1) r.t = r.t.replace(/^[A-G]\s*(?:项)?\s*[.．：:]?\s*/, "").replace(/^——/, ""); });
    return { rows, pre: src.slice(0, cut[0].at).replace(/[：:，,；;\s]+$/, ""), has: new Set(rows.flatMap((r) => r.k)) };
  }

  // ==================== 一道题需要的材料 ====================
  const lead = (t) => t.replace(/（[^（）]*）/g, "").replace(/\*\*/g, "").replace(/(?:定位|原文|文章)?(?:在|到|见)?第\s*[\d①-⑨一二三四五六七八九十]+\s*(?:、|和|～|-|至)?\s*\d*\s*(?:自然)?段(?:\s*第\s*[一二三四五六七\d]+\s*(?:[～~、-]\s*\d+\s*)?句|首句|末句|开头|结尾|中间)?/g, "").replace(/^\s*第\s*\d+\s*(?:[～~、-]\s*\d+\s*)?句/, "").replace(/^[\s，。；、：:——=＝→]+|[\s，。；、：:——=＝]+$/g, "").trim();
  const bal = (t) => { let d = 0, o = ""; for (const c of t) { if (c === "（" || c === "(") d++; if (c === "）" || c === ")") { if (!d) continue; d--; } o += c; } return d ? o.replace(/[（(]([^（）()]*)$/, (m, x) => (x.trim() ? `，${x}` : "")) : o; };
  function blank(sec, q) {
    const n = (String(q.stem || "").match(/第\s*(\d+)\s*(?:空|处|题)/) || [])[1] || (String(q.num || q.id || "").match(/\d+/) || [])[0];
    if (!n) return null;
    const x = index(sec).list.find((v) => new RegExp(`\\[\\[${n}\\|`).test(v.t.en)); return x ? { s: x, n } : null;
  }
  // 依据句：按出现顺序，相邻的合成一张卡片
  function evidence(sec, q) {
    const seg = split(q.analysis), ix = index(sec), part = seg.filter((x) => /定位|线索/.test(x.k)), src = part.length ? part.map((x) => x.t).join("\n") : seg.length === 1 && !seg[0].k ? seg[0].t : "";
    const cards = []; let at = 0, tail = src; if (!ix.list.length || !src) return { cards, tail: "", src };
    for (const m of src.matchAll(/[“"`]([^”"`]*[A-Za-z][^”"`]*)[”"`]\s*(?:[（(]([^（）()]*(?:[（(][^（）()]*[）)][^（）()]*)*)[）)])?/g)) {
      const L = locate(ix, m[1]); if (!L.length) continue;
      const note = bal(lead(src.slice(at, m.index))); at = m.index + m[0].length; tail = src.slice(at);
      L.forEach((h, i) => {
        const c = cards.find((c) => c.ss.some((s) => s === h.s)), k = ix.list.indexOf(h.s);
        if (c) { c.frag.push(h.frag); if (!i && note) c.more.push(note); return; }
        const near = cards[cards.length - 1], prev = near && i > 0 && ix.list.indexOf(near.ss[near.ss.length - 1]) === k - 1 && near.ss[0].para === h.s.para;
        if (prev) { near.ss.push(h.s); near.frag.push(h.frag); } else cards.push({ ss: [h.s], frag: [h.frag], note: i ? "" : note, more: [], zh: m[2] || "" });
      });
    }
    return { cards, tail, src };
  }

  // ==================== 排版 ====================
  // 关键词：引文只引了半句时标出引的部分；整句都引了，就标推理里用到的那几个词
  function keys(en, frags, why) {
    const N = norm(en).length, out = [];
    frags.forEach((f) => { if (norm(f).length < N * 0.72) out.push(f); });
    if (!out.length) (String(why || "").match(/[A-Za-z][A-Za-z0-9’'%$.,\- ]*[A-Za-z0-9%]/g) || []).map((x) => x.trim()).filter((x) => x.length > 2 && !/^(?:the|and|not|but|for|are|was|his|her|its|you|they|this|that|with|have|has|had|of|to|in|on|at|is|it|he|she|we|be|or|as|an|so|if|do|did|mcq)$/i.test(x)).forEach((x) => { if (en.toLowerCase().includes(x.toLowerCase()) && norm(x).length < N * 0.6) out.push(x); });
    return [...new Set(out)].sort((a, b) => b.length - a.length).slice(0, 6);
  }
  function mark(en, ks, H) {
    const hit = []; const low = en.toLowerCase();
    ks.forEach((k) => { const p = k.toLowerCase().replace(/^[\s,.;:]+|[\s,.;:]+$/g, ""), a = low.indexOf(p); if (a < 0 || !p) return; const b = a + p.length; if (/[a-z]/.test(low[a - 1] || "") || /[a-z]/.test(low[b] || "") || hit.some((h) => a < h[1] && b > h[0])) return; hit.push([a, b]); });
    hit.sort((x, y) => x[0] - y[0]); let o = "", at = 0; hit.forEach(([a, b]) => { o += H.t(en.slice(at, a)) + `<mark>${H.t(en.slice(a, b))}</mark>`; at = b; }); return o + H.t(en.slice(at));
  }
  // 把一段话按分号、句号拆成短行（引号、括号里的不拆）
  function lines(t) {
    const out = []; let d = 0, b = "";
    for (const c of String(t || "").replace(/\s*\n\s*/g, "\n").trim()) { if (/[“（(《]/.test(c)) d++; if (/[”）)》]/.test(c)) d = Math.max(0, d - 1); if (c === "\n") { if (b.trim()) out.push(b.trim()); b = ""; d = 0; continue; } b += c; if (!d && /[；。！？]/.test(c)) { out.push(b.trim()); b = ""; } }
    if (b.trim()) out.push(b.trim());
    const r = []; out.forEach((x) => { const p = r[r.length - 1]; if (p && (p.length < 12 || x.length < 9)) r[r.length - 1] = p + x; else r.push(x); });
    return r.map((x) => x.replace(/；$/, "。"));
  }
  const clean = (t) => String(t || "").replace(/[，,。；]?\s*(?:所以|因此)?只有\s*[A-G]\s*(?:项)?(?:最)?(?:符合|正确|合适|恰当)[^。；]{0,12}[。.]?\s*$/, "。").replace(/(?:官方|参考|原卷)?答案\s*[：:]\s*[A-G]+\s*[。.！!]?/g, "").replace(/[，,。；]?\s*故(?:本题)?(?:选|答案[为是])\s*[A-G]\s*[。.]?/g, "。").replace(/。{2,}/g, "。").trim();
  // 英文后面括号里的中文翻译用浅色，英文和说明就不会糊在一起
  const gloss = (h) => h.replace(/([A-Za-z0-9.!?%’'”>])\s*（([^（）]*[\u4e00-\u9fff][^（）]*)）/g, '$1<span class="en-gl">（$2）</span>').replace(/→/g, '<i class="en-ar">→</i>');

  // 例句里把这个词标出来（词组允许中间隔着别的词形）
  function markWord(en, w, H) {
    const m = en.match(new RegExp("\\b" + String(w).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+") + "\\b", "i"));
    return m ? H.t(en.slice(0, m.index)) + `<u>${H.t(m[0])}</u>` + H.t(en.slice(m.index + m[0].length)) : H.t(en);
  }
  // 同色对应：把互相对应的英文词组涂成同一种颜色。g：[{ f: 词组, c: 颜色号 }]，h 是已经转好的网页文字
  const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function tint(h, g) {
    const L = g.filter((x) => x.f && x.f !== "____").sort((a, b) => b.f.length - a.f.length); if (!L.length) return h;
    const fix = (x) => x.replace(/&/g, "&amp;").replace(/[’‘'ʼ]/g, "'"), pat = L.map((x) => esc(fix(x.f)).replace(/'/g, "[’‘'ʼ]").replace(/"/g, '["“”]').replace(/\s+/g, "\\s+"));
    const re = new RegExp(`(?<![A-Za-z])(?:${pat.map((x) => `(${x})`).join("|")})(?![A-Za-z])`, "gi");
    let skip = 0;
    return h.split(/(<[^>]+>)/).map((x, i) => { if (i % 2) { if (/^<mark/.test(x)) skip++; else if (/^<\/mark/.test(x)) skip--; return x; } return skip ? x : x.replace(re, (m, ...a) => { const k = a.findIndex((v) => typeof v === "string" && v === m); return `<mark class="c${L[Math.max(0, k)].c}">${m}</mark>`; }); }).join("");
  }
  // 阅读题：从“题干 A = 原文 B”“原文 A 对应 B 项 …”里找出成对的英文，给每一对一种颜色
  function pairs(t) {
    const g = [], re = /([A-Za-z][A-Za-z0-9’'ʼ$%,.\- ]*?)[”"’]?\s*(?:（[^（）]*）)?\s*(?:=|＝|对应(?:的(?:就)?是)?|相当于|就是|也就是|即)\s*(?:(?:题干|原文|选项|文中|题目)(?:中|里)?的?)?\s*(?:[A-G](?![A-Za-z])\s*(?:项|选项)?(?:的|中的)?)?\s*[“"‘]?([A-Za-z][A-Za-z0-9’'ʼ$%,.\- ]*[A-Za-z0-9%])/g;
    const cut = (x) => x.trim().replace(/^[A-G]\s+(?=[A-Z])/, "").replace(/[\s,.\-]+$/, ""); let m;
    while ((m = re.exec(t))) { const a = cut(m[1]), b = cut(m[2]); re.lastIndex = m.index + m[0].length - m[2].length; if (a.length < 3 || b.length < 3) continue; const old = g.find((x) => x.f.toLowerCase() === a.toLowerCase() || x.f.toLowerCase() === b.toLowerCase()), c = old ? old.c : new Set(g.map((x) => x.c)).size + 1; if (c > 4) break; [a, b].forEach((f) => { if (!g.some((x) => x.f.toLowerCase() === f.toLowerCase())) g.push({ f, c }); }); }
    return g;
  }
  // 中文里对应的那几个字也涂上同样的颜色（或画上同样的线）；只标第一处
  function tintZh(z, g, H) {
    const hit = []; g.forEach(({ f, c }) => { if (!f) return; const nth = f.match(/^(.*)#(\d)$/); let k = -1; if (nth) { f = nth[1]; for (let i = 0; i < +nth[2]; i++) k = z.indexOf(f, k + 1); } else k = z.indexOf(f); if (k < 0 || hit.some((h) => k < h[1] && k + f.length > h[0])) return; hit.push([k, k + f.length, c]); });
    hit.sort((x, y) => x[0] - y[0]); let o = "", at = 0; hit.forEach(([x, y, c]) => { o += H.t(z.slice(at, x)) + `<mark class="${c}">${H.t(z.slice(x, y))}</mark>`; at = y; }); return o + H.t(z.slice(at));
  }
  // 释义在译文里对应的那几个字：先找原样，再去掉“的、地、使”，再找最长的相同部分（至少两个字、占释义六成）
  function zhOf(mean, zh) {
    const P = String(mean || "").replace(/（[^）]*）|\([^)]*\)|\[[^\]]*\]/g, "").split(/[；;，,、/／\s.…]+/).map((x) => x.replace(/[^\u4e00-\u9fff]/g, "")).filter((x) => x.length > 1);
    for (const p of P) if (zh.includes(p)) return p;
    for (const p of P) { const q = p.replace(/^(?:使|被|把|将)|(?:的|地|得|了|着)$/g, ""); if (q.length > 1 && zh.includes(q)) return q; }
    let best = ""; for (const p of P) for (let i = 0; i < p.length; i++) for (let j = p.length; j - i > Math.max(1, best.length); j--) if ((j - i) / p.length >= 0.6 && zh.includes(p.slice(i, j))) { best = p.slice(i, j); break; }
    return best;
  }
  // 按 data/en 里的线索讲一道题。m：[题目/选项/本句里的词, 关系, 线索句序号, 线索句里的词, 说明, 词的中文, 线索词的中文]
  function explain(sec, q, H, { ix, bl, opts, zh, ans, row, T, lines, place }) {
    const d = q.enx, all = ix.all, own = bl && bl.s, bi = own ? ix.list.indexOf(own) : -1, out = [], M = (d.m || []).map(([a, rel, n, b, t, az, bz]) => { const k = a.indexOf("|"), w = k < 0 ? "" : a.slice(0, k), f = a.slice(k + 1); return { f, rel, x: all[n - 1], b, t, az, bz, from: !w ? own : /^\d+$/.test(w) ? all[w - 1] : w }; }).filter((m) => m.x);
    // 颜色：跨句子互相对应的词用同一种颜色；同一句里不同的词组一定用不同颜色
    const col = new Map(), usedAt = new Map(), pk = (w) => (typeof w === "string" ? w : ix.list.indexOf(w)), at = (w) => { const k = pk(w); if (!usedAt.has(k)) usedAt.set(k, new Set()); return usedAt.get(k); }, ck = (w, f) => pk(w) + "|" + f.toLowerCase();
    const fresh = (...w) => { for (let n = 1; n < 7; n++) if (![...usedAt.values()].some((v) => v.has(n))) return n; for (let n = 1; n < 7; n++) if (!w.some((x) => at(x).has(n))) return n; return 1; }, give = (w, f, c) => { col.set(ck(w, f), c); at(w).add(c); return c; };
    M.forEach((m) => { let c = col.get(ck(m.from, m.f)), e = col.get(ck(m.x, m.b)); const far = m.from !== m.x;
      if (!c && !e) { c = give(m.from, m.f, fresh(m.from, m.x)); e = give(m.x, m.b, far ? c : fresh(m.x)); }
      else if (!e) e = give(m.x, m.b, far && !at(m.x).has(c) ? c : fresh(m.x)); else if (!c) c = give(m.from, m.f, far && !at(m.from).has(e) ? e : fresh(m.from));
      m.c = c; m.e = e; });
    const words = M.flatMap((m) => [{ f: m.f, c: m.c }, { f: m.b, c: m.e }]), say = (w, p) => (H.sayWord ? H.sayWord(w, p) : ""), TT = (t, cls) => lines(t || "").map((x) => `<p${cls ? ` class="${cls}"` : ""}>${tint(T(x), words)}</p>`).join("");
    const near = (x) => { const g = ix.list.indexOf(x) - bi; return x.heading ? "标题" : bi < 0 ? "" : g === -1 ? "上一句" : g === 1 ? "下一句" : ""; };
    const spot = (x) => (typeof x === "string" ? (x === "题目" ? "题目" : `${x} 选项`) : x === own ? "本句" : near(x) || place(x));
    const chip = (f, c, x) => `<span class="en-ch"><mark class="c${c}" lang="en">${f === "____" ? `第 ${H.t(String(bl ? bl.n : q.num))} 空` : H.t(f)}</mark><small>${H.t(spot(x))}</small></span>`;
    const card = (x, isOwn) => {
      const e = M.flatMap((m) => [...(m.from === x ? [{ f: m.f, c: m.c, z: m.az }] : []), ...(m.x === x ? [{ f: m.b, c: m.e, z: m.bz }] : [])]), hole = e.find((y) => y.f === "____"), n = near(x);
      const en = isOwn ? plain(x.t.en.replace(new RegExp(`\\[\\[${bl.n}\\|([^\\]]*)\\]\\]`), "\u0001$1\u0002")) : x.en, h = H.t(en).replace("\u0001", `<mark class="en-fill${hole ? ` c${hole.c}` : ""}">`).replace("\u0002", "</mark>");
      const zc = e.filter((y) => y.z).map((y) => ({ f: y.z, c: `c${y.c}` })); if (isOwn && d.z) zc.unshift({ f: d.z, c: `en-fill${hole ? ` c${hole.c}` : ""}` });
      return `<div class="en-ev"><div class="en-loc"><b>${H.t(place(x))}</b>${n && n !== "标题" ? `<span>${n}</span>` : ""}<button type="button" class="en-go" data-ev-go="${H.t(sec.id)}|${ix.list.indexOf(x)}">在原文里看</button>${H.saySent ? H.saySent(x.t.en) : ""}</div><p class="en-s" lang="en">${tint(h, e)}</p>${x.zh ? `<p class="en-zh">${tintZh(x.zh, zc, H)}</p>` : ""}</div>`;
    };
    // 1 题目 / 填好后的句子
    const inQ = (w) => M.filter((m) => m.from === w).map((m) => ({ f: m.f, c: m.c, z: m.az })), stemEn = /[A-Za-z]{2}/.test(q.stem || "") && !own;
    if (stemEn) out.push(row("题目", `<p class="en-s" lang="en">${tint(H.rich(q.stem), inQ("题目"))}</p>${q.stemZh ? `<p class="en-zh">${tintZh(q.stemZh.replace(/<\/?u>/g, ""), inQ("题目").map((y) => ({ f: y.z, c: `c${y.c}` })), H)}</p>` : ""}${TT(d.ask)}`));
    if (own) out.push(row("填好后", card(own, true) + TT(d.ask)));
    // 2 线索：一张卡片一句原文，下面逐条说明哪个词对应哪个词
    const seen = [...new Set(M.map((m) => m.x))].sort((a, b) => (b === own) - (a === own)), shown = new Set(own ? [own] : []);
    const link = seen.map((x) => { const pre = M.filter((m) => m.x === x && typeof m.from !== "string" && !shown.has(m.from) && m.from !== x).map((m) => m.from), c = [...new Set([...pre, x])].filter((y) => !shown.has(y)); c.forEach((y) => shown.add(y));
      return c.map((y) => card(y)).join("") + M.filter((m) => m.x === x).map((m) => `<div class="en-pair"><p class="en-pr">${chip(m.f, m.c, m.from)}<b>${H.t(m.rel)}</b>${chip(m.b, m.e, m.x)}</p>${TT(m.t)}</div>`).join(""); }).join("");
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
  function render(sec, q, H) {
    const seg = split(q.analysis), get = (re) => seg.filter((x) => re.test(x.k)).map((x) => x.t).join("\n"), T = (t) => tint(gloss(H.rich(t)), G), row = (k, body, cls) => (body ? `<div class="x-step ${cls || ""}"><b class="x-lab">${k}</b><div>${body}</div></div>` : ""), arrows = (x) => { const a = x.split(/\s*→\s*/); if (a.some((y) => (y.match(/[\u4e00-\u9fff]/g) || []).length < 4)) return [x]; return a.length > 2 || (a.length === 2 && x.length > 46) ? a.map((y, i) => (i ? `→ ${y}` : y)) : [x]; }, P = (t) => lines(t).map((x) => x.replace(/^\s*[：:]\s*/, "")).map((x) => arrows(x).map((y, i) => `<p${i ? ' class="en-next"' : ""}>${T(y)}</p>`).join("")).join("");
    const ix = index(sec), opts = (q.options || []).map((o) => (typeof o === "object" ? { k: o.key, en: o.text } : { k: String(o).trim()[0], en: String(o).replace(/^\s*[A-G]\s*[.．、:]?\s*/, "") })), zh = q.optionsZh || {}, ans = String(q.answer || "").trim();
    if (q.enx && sec.optionBank && sec.optionBank.length) { const z = {}; (sec.sharedOptions || []).forEach((o) => { if (o && o.key) z[o.key] = o.zh; }); opts.length = 0; sec.optionBank.forEach((o) => { const t = typeof o === "object" ? o.text : String(o), k = typeof o === "object" ? o.key : t.trim()[0]; opts.push({ k, en: String(t).replace(/^\s*[A-G]\s*[.．、:]?\s*/, ""), zh: z[k] || "" }); }); }
    const why = get(/推理|代入验证|得出答案/), ev = evidence(sec, q), bl = blank(sec, q), out = [];
    const z0 = q.enx;
    const short = (n) => n && n.length < 26 && /[\u4e00-\u9fff]/.test(n);
    const rest1 = (c) => P([short(c.note) ? "" : c.note, ...c.more].filter((x) => x && /[\u4e00-\u9fff]{4}/.test(x)).join("\n"));
    let G = [], zhG = null;
    const card = (ss, frags, note, zhIn, say, g) => {
      const en = ss.map((s) => (bl && ss.includes(bl.s) && s === bl.s ? bl.s.t.en.replace(new RegExp(`\\[\\[${bl.n}\\|([^\\]]*)\\]\\]`), "\u0001$1\u0002") : s.en)).map(plain).join(" "), z = String(ss.map((s) => s.zh).filter(Boolean).join("") || zhIn || "").replace(/<\/?(?:u|i|b|em|strong)>|\*\*/g, "");
      const cs = g || G, has = cs.length && tint(H.t(en), cs) !== H.t(en), fc = (g || []).find((x) => x.f === "____");
      const body = en.includes("\u0001") ? tint(H.t(en).replace("\u0001", `<mark class="en-fill${fc ? ` c${fc.c}` : ""}">`).replace("\u0002", "</mark>"), cs) : has ? tint(H.t(en), cs) : g ? H.t(en) : mark(en, keys(en, frags, why), H);
      return `<div class="en-ev"><div class="en-loc"><b>${H.t(column(ss, ix) || place(ss, ix))}</b>${note && note.length < 26 && /[\u4e00-\u9fff]/.test(note) ? `<span>${T(note)}</span>` : ""}<button type="button" class="en-go" data-ev-go="${H.t(sec.id)}|${ss.map((s) => ix.list.indexOf(s)).join(",")}">在原文里看</button>${say && H.saySent && ss.length === 1 ? H.saySent(ss[0].t.en) : ""}</div><p class="en-s" lang="en">${body}</p>${z ? `<p class="en-zh">${zhG ? tintZh(z, zhG(z), H) : H.t(z)}</p>` : ""}</div>`;
    };
    // 1 题目在问什么
    const ask = get(/^读题/).replace(/^题干\s*[：:]\s*/, ""), ty = (ask.match(/^([^。“”：]{2,10}题)[。：，]/) || [])[1], stemZh = H.zhShown || /[\u4e00-\u9fff]{4}/.test(q.stem || "") ? "" : q.stemZh;
    if (ask || stemZh) out.push(row("题目问", (() => { const body = P(ty ? ask.slice(ty.length + 1) : ask), tag = ty ? `<span class="en-ty">${H.t(ty)}</span>` : ""; return stemZh ? `<p class="en-ask">${tag}${H.t(stemZh.replace(/<\/?u>/g, ""))}</p>${body}` : body ? body.replace("<p>", `<p>${tag}`) : tag && `<p>${tag}</p>`; })()));
    if (z0) return explain(sec, q, H, { ix, bl, opts, zh, ans, row, T, lines, place: (x) => column([x], ix) || place([x], ix) });
    G = pairs(why.replace(/\*\*/g, ""));
    const say = new Map(); for (const m of String(q.analysis || "").matchAll(/([A-Za-z][A-Za-z0-9’'ʼ,\- ]*[A-Za-z0-9])[”"’]?\s*（([^（）]*[\u4e00-\u9fff][^（）]*)）/g)) { const k = m[1].trim().toLowerCase(); if (!say.has(k)) say.set(k, m[2]); }
    const lap = (a, b) => { a = a.toLowerCase(); b = b.toLowerCase(); return a.includes(b) || b.includes(a); };
    ev.cards.forEach((c) => { const en = c.ss.map((x) => plain(x.en)).join(" "), here = new Set(G.filter((g) => tint(H.t(en), [g]) !== H.t(en)).map((g) => g.c)); keys(en, c.frag, why).forEach((f) => { f = f.replace(/^[\s,.;:]+|[\s,.;:]+$/g, ""); if (!f || G.some((g) => lap(g.f, f))) return; let n = 1; while (n < 6 && (here.has(n) || G.some((g) => g.c === n))) n++; if (here.has(n)) for (n = 1; n < 6 && here.has(n);) n++; here.add(n); G.push({ f, c: n }); }); });
    zhG = (z) => G.map((g) => { const k = g.f.toLowerCase(), t = say.get(k) || [...say].filter(([x]) => x.length > 3 && (k.includes(x) || x.includes(k))).map((x) => x[1]).join("；"); return { f: t ? zhOf(t, z) : "", c: `c${g.c}` }; });
    const pos = get(/空格位置/);
    // 2 依据
    if (bl && !ev.cards.some((c) => c.ss.includes(bl.s))) out.push(row("原句", card([bl.s], [], "", "")));
    if (pos) out.push(row("空格", P(pos)));
    const loc = get(/定位|线索/);
    if (ev.cards.length) { const tail = ev.tail.replace(/^[\s。；，、]+/, ""); out.push(row("依据", ev.cards.map((c) => card(c.ss, c.frag, c.note, c.zh) + rest1(c)).join("") + (loc && /[\u4e00-\u9fff]{5}/.test(tail) ? P(tail.replace(/^——\s*/, "")) : ""), "is-ev")); }
    else if (loc) out.push(row("依据", P(loc)));
    // 3 其余各段
    const NAME = { 语境: "读上下文", 空格要求: "空格要什么", 句子结构: "句子结构", 判断形式: "判断形式" };
    seg.forEach((x) => { if (NAME[x.k]) out.push(row(NAME[x.k], P(x.t))); });
    const same = bl && norm(bl.s.en), chk = why.split("\n").filter((l) => !(same && norm(l).includes(same) && l.replace(/[“"][^”"]*[”"]|（[^（）]*）/g, "").replace(/[^\u4e00-\u9fff]/g, "").length < 12)).join("\n");
    const end = clean(get(/^结论/)), known = /^(?:读题|定位|线索|推理|排除|结论|空格位置|空格要求|语境|逐项辨析|代入验证|得出答案|句子结构|判断形式)/;
    const rest = seg.filter((x) => !known.test(x.k)), old = rest.length && !seg.some((x) => known.test(x.k));
    const con = end ? `<p class="en-so">${T(end)}</p>` : "";
    if (chk || end) out.push(row(ask || loc ? "怎么推出" : "怎么得出", P(clean(chk)) + con));
    // 4 逐个选项
    const src = get(/排除|逐项辨析/) || (old ? rest.map((x) => x.t).join("\n") : ""), O = opts.length && opts.length <= 5 && !/seven|gap75/.test(sec.type) ? options(src, opts.map((o) => o.k)) : null, full = O && opts.every((o) => o.k === ans || O.has.has(o.k));
    if (old && !(full && O.pre.length < 200)) out.push(row("讲解", rest.map((x) => `${x.k ? `<p><strong>${T(x.k)}</strong></p>` : ""}${P(clean(x.t))}`).join("")));
    else if (old && O.pre) out.push(row("讲解", P(clean(O.pre))));
    else rest.forEach((x) => out.push(row(x.k && x.k.length <= 6 ? T(x.k) : "说明", `${x.k && x.k.length > 6 ? `<p><strong>${T(x.k)}</strong></p>` : ""}${P(clean(x.t))}`)));
    if (O && (full || !old)) {
      const li = (o, ok, t) => `<li class="${ok ? "ok" : "bad"}"><b>${H.t(o.k)}</b><i>${ok ? H.check : H.cross}</i><div>${o.en ? `<p class="en-op"><span lang="en">${tint(H.rich(o.en), G)}</span>${zh[o.k] ? `<span class="en-gl">${H.t(zh[o.k])}</span>` : ""}</p>` : ""}${t ? `<p>${T(clean(t))}</p>` : ""}</div></li>`;
      out.push(row("逐项看", `${!old && O.pre && /[\u4e00-\u9fff]{4}/.test(O.pre) ? P(O.pre) : ""}<ul class="ms-opts">${opts.map((o) => { const r = O.rows.filter((r) => r.k.includes(o.k)), one = r.filter((r) => r.k[0] === o.k); return li(o, o.k === ans, one.map((r) => r.t).join("；") || (r.length ? `和 ${r[0].k[0]} 项一样，见上。` : "")); }).join("")}</ul>`));
    } else if (src && !old) out.push(row("排除", P(src)));
    return out.join("");
  }
  // ==================== 在原文里标出依据句和段号 ====================
  // el 是显示原文的元素；want：句子序号 → 用到它的题号。英文原文、逐句对照两种样子都能标
  const SKIP = ".tr-zh, .tr-words, .tr-gram, .tr-gram-sum, .tr-g, .pn, .say-btn, script, style";
  function textMap(el) {
    const S = [], at = [], w = el.ownerDocument.createTreeWalker(el, 4); let n;
    while ((n = w.nextNode())) { if (n.parentElement.closest(SKIP)) continue; const d = n.data; for (let i = 0; i < d.length; i++) if (/[a-z0-9]/i.test(d[i])) { S.push(d[i].toLowerCase()); at.push([n, i]); } }
    return { S: S.join(""), at };
  }
  function ranges(ix, M) {
    let cur = 0; return ix.list.map((x) => {
      const ps = String(x.t.en).replace(/\*\*|<[^>]+>/g, "").split(/\[\[\d*\|?[^\]]*\]\]|_{2,}\d*_*/).map(norm).filter((p) => p.length > 1); let a = -1, b = -1, c = cur;
      for (const p of ps) { const k = M.S.indexOf(p, c); if (k < 0 || (a >= 0 && k - b > 40)) { if (a < 0) return null; break; } if (a < 0) a = k; b = k + p.length; c = b; }
      if (a < 0) return null; if (a - cur < 1500) cur = b; return [a, b];
    });
  }
  function paint(el, sec, want) {
    const D = el.ownerDocument, ix = index(sec);
    el.querySelectorAll("mark.en-m").forEach((m) => m.replaceWith(...m.childNodes)); el.normalize();
    if (!el.querySelector(".pn") && ix.paras > 2 && ix.list.filter((x, i) => i && x.heading).length < 3) {
      const M = textMap(el), R = ranges(ix, M), first = []; let seen = 0;
      ix.list.forEach((x, i) => { if (!x.heading && x.no === 1 && x.para > seen) { seen = x.para; if (R[i]) first.push([R[i][0], x.para]); } });
      if (first.length === ix.paras) first.reverse().forEach(([a, n]) => { const [node, i] = M.at[a]; let k = i; while (k > 0 && /[^\sa-z0-9]/i.test(node.data[k - 1])) k--; if (/[①-⑳]\s*$/.test(node.data.slice(0, k + 1))) return; const t = node.splitText(k), b = D.createElement("span"); b.className = "pn"; b.textContent = String(n); t.before(b); });
    }
    if (!want.size) return 0;
    const M = textMap(el), R = ranges(ix, M); let done = 0;
    [...want.keys()].sort((a, b) => b - a).forEach((i) => {
      if (!R[i]) return; done++; const by = new Map();
      for (let k = R[i][0]; k < R[i][1]; k++) { const [n, o] = M.at[k]; if (n.parentElement.closest("button")) continue; if (!by.has(n)) by.set(n, [o, o]); else by.get(n)[1] = o; }
      const L = [...by]; L.reverse().forEach(([n, [a, b]], j) => {
        if (j === 0) while (/[^\sa-z0-9(\[_]/i.test(n.data[b + 1] || "")) b++;
        if (j === L.length - 1) while (a > 0 && /["“‘'(]/.test(n.data[a - 1])) a--;
        const t = n.splitText(a); if (t.data.length > b - a + 1) t.splitText(b - a + 1);
        const m = D.createElement("mark"); m.className = "en-m"; m.dataset.s = i; if (j === L.length - 1) m.dataset.n = [...want.get(i)].join("、"); t.replaceWith(m); m.append(t);
      });
    });
    return done;
  }
  // 一道题的依据用到哪几句（序号）
  const used = (sec, q) => { const I = index(sec); if (q.enx) { const b = blank(sec, q); return [...new Set([b && b.s, ...(q.enx.m || []).flatMap((x) => [I.all[x[2] - 1], /^\d+\|/.test(x[0]) ? I.all[parseInt(x[0], 10) - 1] : null])])].filter(Boolean).map((x) => I.list.indexOf(x)); } const ix = I, e = evidence(sec, q).cards.flatMap((c) => c.ss), b = blank(sec, q); if (b && !e.includes(b.s)) e.push(b.s); return e.map((x) => ix.list.indexOf(x)); };
  // 看图写句子、汉译英、单句填词：q.sit = { fill 填进去的词（只有填词的题有）, see 图里有什么, ask 从对话想到什么, zh 整句中文, parts:[[英文块, 中文, 为什么这样写]], also:[[别的写法, 说明]], e 易错, k 考点, w:[[词, 词性, 中文]] }
  function sit(q, H, mine) {
    const d = q.sit, T = (x) => H.rich(String(x || "").replace(/([A-Za-z])'(?=[A-Za-z])/g, "$1’")), P = d.parts || [], row = (k, body, cls) => (body ? `<div class="x-step ${cls || ""}"><b class="x-lab">${k}</b><div>${body}</div></div>` : ""), ps = (t) => String(t || "").split("\n").filter(Boolean).map((x) => `<p>${T(x)}</p>`).join("");
    let en = "", at = 0; const full = String(d.en || P.map((x) => x[0]).join(" "));
    P.forEach(([f], i) => { const k = full.indexOf(f, at); if (k < 0) return; en += H.t(full.slice(at, k)) + `<mark class="c${(i % 6) + 1}${d.fill && f === d.fill ? " is-fill" : ""}">${H.t(f)}</mark>`; at = k + f.length; }); en += H.t(full.slice(at));
    const zh = tintZh(d.zh, P.map(([, z], i) => ({ f: z, c: `c${(i % 6) + 1}` })), H), say = (x) => (H.saySent ? H.saySent(x) : "");
    return row("答案", `${d.fill ? `<p class="st-fill" lang="en">${H.t(d.fill)}${/^[A-G]$/.test(d.fill) || !H.sayWord ? "" : H.sayWord(d.fill, "")}</p>` : ""}<p class="en-s st-a" lang="en">${en}${say(full)}</p><p class="en-zh">${zh}</p>${mine ? `<p class="st-mine">你的答案：<span lang="en">${H.t(mine)}</span></p>` : ""}`, "is-sit")
      + row("看图", ps(d.see)) + row("想一想", ps(d.ask))
      + row(d.fill ? "读懂句子" : "拼句子", `<div class="st-parts">${P.map(([f, z, why], i) => `<div><p class="en-pr"><span class="en-ch"><mark class="c${(i % 6) + 1}" lang="en">${H.t(f)}</mark>${z ? `<small>${H.t(z.replace(/#\d$/, ""))}</small>` : ""}</span></p>${ps(why)}</div>`).join("")}</div>`)
      + row(d.fill ? "也可以填" : "也可以写", (d.also || []).map(([x, y]) => `<p class="st-also"><span lang="en">${H.t(x)}</span>${say(x)}${y ? `<small>${T(y)}</small>` : ""}</p>`).join(""))
      + row("易错", ps(d.e), "is-trap") + row("考点", ps(d.k), "is-kp")
      + row("生词", (d.w || []).length ? `<div class="tr-words">${d.w.map(([w, pos, z]) => `<span class="tr-word"><b lang="en">${H.t(w)}</b>${pos ? `<i>${H.t(pos)}</i>` : ""}${H.t(z)}${H.sayWord ? H.sayWord(w, pos) : ""}${H.vb ? H.vb(w, pos, z, full, d.zh) : ""}</span>`).join("")}</div>` : "");
  }
  window.QCEn = { sit, index, sentences, locate, place, split, options, evidence, blank, render, paint, used, norm, plain, tint, tintZh, zhOf };
})();
