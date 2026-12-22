// 检查英语逐题精讲：node tools/check_en.js [试卷 id …]　写法见 tools/en_guide.md
const fs = require("fs"), path = require("path"), vm = require("vm"), ROOT = path.resolve(__dirname, "..");
const ids = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(path.join(ROOT, "data/en")).map((f) => f.replace(/\.js$/, ""));
const POS = /^(n|v|vt|vi|adj|adv|prep|conj|pron|num|art|int|interj|det|aux|modal v|link v|(?:v|n|adj|adv|prep|conj) ?\.? ?phr|phr)\.(?: ?\/ ?(n|v|adj|adv|prep|conj|pron)\.)*$/;
const JARGON = /同义替换|原词复现|复现|总领|承上启下|无中生有|张冠李戴|偷换概念|语境|上义词|非谓语|指代对象|逻辑衔接|显然|不难看出|——|与文意不符|题干|官方答案|综上/g;
const SMALL = /^(?:it|its|they|them|their|this|that|these|those|he|him|his|she|her|we|us|our|you|your|i|me|my|so|but|and|or|too|also|do|does|did|to|of|a|an|the|as|if|is|are|was|were|be|been|both|either|all|one|there|here|very|much|even|just|still|then|when|while|because|however|though|although)$/i;
let fail = 0;
for (const id of ids) {
  const w = {}; w.window = w; w.document = {}; w.localStorage = { getItem() {}, setItem() {} }; vm.createContext(w); const E = [], W = [], run = (f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), w);
  run(fs.existsSync(path.join(ROOT, `papers/${id}.js`)) ? `papers/${id}.js` : `papers/${id.replace(/^(jn-\d+)-en-/, "$1-")}.js`); run("paper-core.js"); run("qc-en.js"); run(`data/en/${id}.js`);
  const P = w.JINAN_PAPERS.find((p) => p.id === id), D = w.QC_EN[id], ex = new Map(), secs = P.sections.filter((s) => (s.translation || []).length && (s.questions || []).length && s.type !== "writing"); let n = 0; w.QCCore.normalizePaper(P);
  const N = (s) => String(s || "").replace(/[’‘ʼ]/g, "'").replace(/[“”]/g, '"').replace(/<\/?u>|\*\*/g, "").replace(/\s+/g, " ").toLowerCase(), has = (s, x) => new RegExp("(?<![a-z])" + N(x).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![a-z])").test(N(s));
  const inZh = (z, f) => { const m = String(f).match(/^(.*)#(\d)$/); return m ? String(z || "").split(m[1]).length > +m[2] : String(z || "").includes(f); }, bare = (f) => String(f || "").replace(/#\d$/, "");
  const plain = (t) => t.en.replace(/\[\[\d+\|([^\]]*)\]\]/g, "$1"), known = new Set(["zw"]);
  const long = (t, e) => String(t || "").split(/[。！？；]/).forEach((x) => { const k = x.replace(/[A-Za-z’'ʼ ,.?!"“”\d（）]/g, "").length; if (k > 55) e(`句子太长（${k} 字）：${x.slice(0, 28)}…`); });
  for (const s of secs) {
    const T = s.translation, cloze = /完形/.test(s.title || ""), bank = s.optionBank && s.optionBank.length ? s.optionBank : null, bz = {}; (s.sharedOptions || []).forEach((o) => { if (o && o.key) bz[o.key] = o.zh; });
    let pn = 0, lp; const para = T.map((t) => { if (t.heading) return 0; if (t.para !== lp) { pn++; lp = t.para; } return pn; });
    s.questions.filter((q) => q.num != null).forEach((q) => {
      const no = String(q.num), d = D[no], e = (m) => E.push(`${no}：${m}`), bi = T.findIndex((t) => new RegExp(`\\[\\[${no}\\|`).test(t.en)); known.add(no); n++; if (!d) return e("没有写");
      const opts = (bank || q.options || []).map((o) => (typeof o === "object" ? [o.key, o.text] : [String(o).trim()[0], String(o).replace(/^\s*[A-G]\s*[.．、:]?\s*/, "")])), oz = (k) => (q.optionsZh || {})[k] || bz[k] || "", A = String(q.answer).trim(), ans = (opts.find((o) => o[0] === A) || [])[1] || A.split("|")[0];
      const src = (a) => { const k = a.indexOf("|"), p = k < 0 ? "" : a.slice(0, k), f = a.slice(k + 1); if (!p) return bi < 0 ? null : { f, en: plain(T[bi]), zh: T[bi].zh, at: bi }; if (p === "题目") return { f, en: q.stem, zh: q.stemZh, at: "题目" }; if (/^\d+$/.test(p)) return T[p - 1] ? { f, en: plain(T[p - 1]), zh: T[p - 1].zh, at: p - 1 } : null; const o = opts.find((x) => x[0] === p); return o ? { f, en: o[1], zh: oz(p), at: p } : null; };
      if (bi >= 0) { if (d.z === "") W.push(`${no}：z 是空的，译文里真的没有对应的字吗`); else if (!d.z) e("没有写 z（填进去的内容在译文里对应的字）"); else if (!inZh(T[bi].zh, d.z)) e(`z “${d.z}”不在本句译文里`); }
      if (!Array.isArray(d.m) || d.m.length < 1 || d.m.length > 4) e("线索要有 1～4 条");
      const spans = {}, span = (at, en, f) => { if (f === "____") return; const k = N(en).indexOf(N(f)); (spans[at] = spans[at] || []).push([k, k + N(f).length, f]); };
      (d.m || []).forEach((v, i) => {
        const [a, rel, k, b, t, az, bzh] = v, L = `线索${i + 1} `, x = T[k - 1], o = src(a); if (v.length !== 7) e(L + `要写满 7 项，现在 ${v.length} 项`); if (!x) return e(L + `没有第 ${k} 句`); if (!o) return e(L + `“${a}”的出处写错了`);
        if (o.f !== "____" && !has(o.en, o.f)) e(L + `“${o.f}”不在它的句子里`); if (!has(plain(x), b)) e(L + `“${b}”不在第 ${k} 句里`);
        if (az && !inZh(o.zh, az)) e(L + `中文“${az}”不在译文里：${o.zh}`); if (bzh && !inZh(x.zh, bzh)) e(L + `中文“${bzh}”不在第 ${k} 句译文里：${x.zh}`);
        if (!az && o.f !== "____" && o.zh && !SMALL.test(o.f)) W.push(`${no}：${L}“${o.f}”没有写对应的中文`); if (!bzh && !SMALL.test(b)) W.push(`${no}：${L}“${b}”没有写对应的中文`);
        span(o.at, o.en, o.f); span(k - 1, plain(x), b); if (!rel || rel.length > 8) e(L + "关系词要 2～8 个字"); if (String(t || "").length < 18) e(L + "说明太短"); long(t, e);
        if (bi >= 0) { const near = (g) => d.m.some((y) => y[2] - 1 === bi + g) || d.m.some((y) => String(y[0]).startsWith(`${bi + g + 1}|`)); if (/(^|[^再])上一句(?:话)?(?:说|里|的|用)/.test(t) && !near(-1)) e(L + "写了“上一句”，但线索不在上一句"); if (/(^|[^再])下一句(?:话)?(?:说|里|的|用|开头)/.test(t) && !near(1)) e(L + "写了“下一句”，但线索不在下一句"); if (k - 1 === bi && /^(?:上|下)一句/.test(t)) e(L + "线索在本句，却写了上一句或下一句"); }
        const pm = String(t).match(/第 ?(\d+) ?段/); if (pm && !d.m.some((y) => para[y[2] - 1] === +pm[1]) && para[bi] !== +pm[1] && !d.m.some((y) => para[parseInt(y[0], 10) - 1] === +pm[1])) e(L + `写了第 ${pm[1]} 段，线索在第 ${para[k - 1]} 段`);
      });
      Object.values(spans).forEach((l) => l.forEach((x, i) => l.slice(i + 1).forEach((y) => { if (x[2].toLowerCase() !== y[2].toLowerCase() && x[0] < y[1] && y[0] < x[1]) e(`“${x[2]}”和“${y[2]}”在同一句里重叠，颜色会混在一起`); })));
      if (!d.l || !/[。]$/.test(d.l)) e("结论没写，或没有以句号结尾"); else if (bi >= 0 && !bank && ans.length < 25 ? !has(d.l, ans) && !new RegExp(`选 ?${A}`).test(d.l) : /^[A-G]$/.test(A) && !new RegExp(`(?:选|填|是) ?${A}`).test(d.l)) e("结论里没有写出答案"); long(d.l, e);
      if (!cloze && (!d.ask || d.ask.length < 10)) e("没有写 ask"); if ((cloze || !opts.length) && (!d.r || d.r.length < 14)) e("词的作用和变形没写或太短"); long(d.r, e); long(d.ask, e);
      if (!d.k || d.k.length > 26) e("考点 k 没写或太长"); if (typeof d.e !== "string") e("易错 e 没写（没有就写空字符串）");
      opts.forEach(([k, word]) => {
        const v = (d.w || {})[k], L = `${k} ${cloze ? word : ""} `;
        if (!cloze) { if (typeof v !== "string" || v.length < 10) e(L + "没写为什么对或错"); else if (/^(?:原文|文中)?(?:没有提到|未提及|没有提及)。?$/.test(v)) e(L + "理由太笼统"); else if (N(v).startsWith(N(word)) && word.split(" ").length > 3) e(L + "不用把选项再抄一遍"); long(v, e); return; }
        if (!Array.isArray(v) || v.length !== 5 || v.some((x) => !x)) return e(L + "五项没写全");
        const [pos, use, en, zh, why] = v; if (!POS.test(pos)) e(L + `词性写法不对：${pos}`); if (!has(en, word.replace(/\s*\/.*$/, "").replace(/\.$/, ""))) e(L + "例句里没有这个词形"); if (!/^[A-Z"“].*[.!?]["”]?$/.test(en)) e(L + "例句的大小写或标点不对");
        const c = en.split(/\s+/).length; if (c < 5 || c > 18) e(L + `例句 ${c} 个词`); if (!/[\u4e00-\u9fff].*[。！？”]$/.test(zh)) e(L + "例句翻译不完整"); if ((zh.match(/\{[^{}]+\}/g) || []).length < 1) e(L + "例句翻译里没有用 {} 括出对应的中文"); if (ex.has(N(en))) e(L + "例句重复"); ex.set(N(en), 1); if (T.some((t) => N(plain(t)) === N(en))) e(L + "例句照抄了原文");
        if (why.length < 10) e(L + "理由太笼统"); if (!/[A-Za-z]/.test(use)) e(L + "用法没写"); long(why, e);
      });
    });
  }
  // 生词在译文里对应的字
  const zw = D.zw || {}; let miss = 0; secs.concat(P.sections.filter((s) => (s.translation || []).length && !secs.includes(s))).forEach((s) => s.translation.forEach((t, i) => (t.words || []).forEach((x) => { const k = `${s.id}|${i + 1}|${x.w}`; if (k in zw) { if (zw[k] && bare(zw[k]).length === 1 && !/#/.test(zw[k]) && String(t.zh).split(zw[k]).length > 2) E.push(`zw “${k}”：“${zw[k]}”在译文里出现好几次，写成 ${zw[k]}#几 说明是第几个`); if (zw[k] && !inZh(t.zh, zw[k])) E.push(`zw “${k}”：“${zw[k]}”不在译文里：${t.zh}`); } else if (t.zh && !w.QCEn.zhOf(x.zh, t.zh)) miss++; }))); if (miss) W.push(`zw：还有 ${miss} 个生词没有对上译文`);
  Object.keys(D).forEach((k) => { if (!known.has(k)) E.push(`多出来的题号：${k}`); });
  const txt = JSON.stringify(D, (k, v) => (k === "z" ? undefined : v)).match(JARGON); if (txt) E.push("不要用的说法：" + [...new Set(txt)].join("、"));
  console.log(`${E.length ? "✗" : "✓"} ${id}（${n} 题）`); E.forEach((x) => console.log("  " + x)); W.forEach((x) => console.log("  ？" + x)); if (E.length) fail = 1;
}
process.exit(fail);
