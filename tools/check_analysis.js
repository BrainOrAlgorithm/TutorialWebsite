/* 检查 analysis/*.js：题号是否齐全，选择题的对错判断是否与答案一致，文言译文是否与原文逐字相同；公式能否显示。
   “？”开头的是疑点，要逐条看：填空答案与官方写法不同、算式两边算出来不相等、算式没带单位、引号里的话在原卷里找不到、范文重复。
   用法：node tools/check_analysis.js [试卷 id ...] */
const fs = require("fs"), path = require("path"), vm = require("vm"), ROOT = path.join(__dirname, "..");
const want = process.argv.slice(2), has = new Set(fs.readdirSync(path.join(ROOT, "analysis")).filter((f) => f.endsWith(".js")));
// 数学早先的解答写在试卷文件的 solution 里，没有 analysis 文件，也一起查
const files = want.length ? want.map((x) => `${x}.js`) : [...has, ...fs.readdirSync(path.join(ROOT, "papers")).filter((f) => /-math-/.test(f) && !has.has(f) && /"solution": \{/.test(fs.readFileSync(path.join(ROOT, "papers", f), "utf8")))];
// 读题标色：每个条件的原话、每一处出现的位置都要对得上，而且不能把公式切断
const whole = (t, x) => { const i = t.indexOf(x); return i >= 0 && !((t.slice(0, i).match(/\$/g) || []).length % 2) && !((x.match(/\$/g) || []).length % 2); };
function keyErr(num, q, x, cn) {
  const e = [], K = x.keys || [], S = x.steps || [];
  if (!K.length) return e;
  if (K.filter((k) => !k.goal).length > 6) e.push(`${num} 条件超过 6 个`);
  K.forEach((k) => {
    if (!k.q || !k.m) return e.push(`${num} 读题里有一条缺 q 或 m`);
    if (!k.src && !whole(String(q.stem), k.q)) e.push(`${num} 题干里没有这句原话：${k.q}`);
    if (!cn && !k.goal && !(k.at || []).length) e.push(`${num} 条件“${k.q.slice(0, 20)}”没有写用在哪一步（at）`);
    (k.at || []).forEach(([w, t]) => {
      const T = w === "idea" ? [x.idea] : /^[A-H]$/.test(w) ? (x.options || []).filter((o) => o.key === w).map((o) => o.reason) : S[w - 1] ? [].concat(S[w - 1].work || [], S[w - 1].why || "", S[w - 1].title || "") : [];
      if (!t || !T.some((y) => whole(String(y || ""), t))) e.push(`${num} 第 ${w} 步里找不到：${t}`);
    });
  });
  if (!cn && S.length > 1 && !(x.crux >= 1 && x.crux <= S.length)) e.push(`${num} 没有写关键一步 crux`);
  if (x.end && !(S[x.end[0] - 1] && [].concat(S[x.end[0] - 1].work || []).some((y) => whole(String(y), x.end[1])))) e.push(`${num} 结果 end 找不到：${x.end[1]}`);
  return e;
}
const strip = (t) => String(t).replace(/<sup>.*?<\/sup>/g, "").replace(/<\/?[a-zA-Z][\w-]*(?:\s+[\w:-]+(?:="[^"]*")?)*\s*\/?>/g, "").replace(/[\s\u3000①-⑳“”‘’'",，。：；、！？!?;:.…（）()《》\-—|]/g, "");
const katex = require(path.join(ROOT, "vendor/katex/katex.min.js"));
// 把 $…$ 里只含数字的算式重算一遍；带字母的跳过
function value(t) {
  let x = t.replace(/\\(?:text|mathrm|rm)\s*\{[^{}]*\}(?:\^\{?-?\d\}?)?/g, "").replace(/\\[,;:! ]|\\quad|\s|~/g, "").replace(/\\(?:times|cdot)/g, "*").replace(/\\div/g, "/").replace(/\\left|\\right/g, "").replace(/\^\{?\\circ\}?/g, "").replace(/(\d+(?:\.\d+)?)\\%/g, "($1*0.01)").replace(/\\%/g, "*0.01");
  for (let i = 0; i < 4; i++) x = x.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, "(($1)/($2))");
  x = x.replace(/\^\{([^{}]*)\}/g, "**($1)").replace(/\^(\d)/g, "**$1").replace(/[（]/g, "(").replace(/[）]/g, ")").replace(/(\d|\))\(/g, "$1*(");
  if (!/^[\d.+\-*/()]+$/.test(x) || !/\d/.test(x)) return null;
  try { const v = Function(`"use strict";return (${x})`)(); return Number.isFinite(v) ? v : null; } catch { return null; }
}
const unit = (t) => (t.match(/\\(?:text|mathrm|rm)\s*\{[^{}]*\}(?:\^\{?-?\d\}?)?/g) || []).join("").replace(/\\(?:text|mathrm|rm)|[{}\s]|\\,/g, "");
const op = (t) => /times|div|frac|cdot/.test(t.replace(/\\times\s*10\s*\^\s*(?:\{[^{}]*\}|\d)/g, ""));   // 科学记数法里的 ×10ⁿ 不算运算
function sums(t) {
  const out = [];
  for (const m of t.matchAll(/\$([^$]+)\$/g)) {
    const parts = m[1].split(/=|\\approx/), ap = /approx/.test(m[1]), v = parts.map(value);
    for (let i = 1; i < v.length; i++) if (v[i] !== null && v[i - 1] !== null) {
      const d = Math.abs(v[i] - v[i - 1]), r = d / Math.max(Math.abs(v[i]), Math.abs(v[i - 1]), 1e-12), k = v[i] / v[i - 1];
      const scale = [1e3, 1e-3, 1e4, 1e-4, 1e6, 1e-6, 3.6, 1 / 3.6, 60, 1 / 60, 3600, 1 / 3600, 3.6e6, 1 / 3.6e6, 100, 0.01, 10, 0.1].some((q) => Math.abs(k / q - 1) < 0.02);
      if (r > (ap ? 0.03 : 0.002) && !(scale && !op(parts[i]) && !op(parts[i - 1]) && unit(parts[i]) !== unit(parts[i - 1]))) out.push(`算出来不相等：${m[1].slice(0, 90)}`);
    }
    if (v.some((x, i) => x !== null && op(parts[i])) && parts.length > 1 && !unit(m[1]) && !/\\%|circ/.test(m[1])) out.push(`算式没带单位：${m[1].slice(0, 70)}`);
  }
  return out;
}
let bad = 0;
const essays = {};
fs.readdirSync(path.join(ROOT, "analysis")).forEach((f) => { const t = fs.readFileSync(path.join(ROOT, "analysis", f), "utf8").match(/essay:\s*\{\s*title:\s*"([^"]+)"/); if (t) (essays[t[1]] = essays[t[1]] || []).push(f.slice(0, -3)); });
for (const f of files) {
  const id = f.slice(0, -3), ctx = { window: {} }; ctx.window.JINAN_PAPERS = []; vm.createContext(ctx);
  for (const p of [`papers/${id}.js`, has.has(f) ? `analysis/${f}` : ""]) if (p) vm.runInContext(fs.readFileSync(path.join(ROOT, p), "utf8"), ctx);
  const P = ctx.window.JINAN_PAPERS.find((x) => x.id === id), A = (ctx.window.QC_ANA || {})[id] || { q: Object.fromEntries(P.sections.flatMap((s) => (s.questions || []).filter((q) => q.solution).map((q) => [`${s.id}|${q.num}`, q.solution]))) }, e = [], w = [], used = new Set();
  if (!P || !A) { console.log(id, "缺少试卷或精讲"); bad++; continue; }
  const phy = /物理|化学/.test(P.subject), math = /数学/.test(P.subject), all = strip(P.sections.map((s) => [s.title, s.instruction, s.passage, s.optionBank, ...(s.questions || []).map((q) => [q.stem, (q.options || []).map((o) => (typeof o === "string" ? o : Object.values(o).join(""))), q.answer])]).flat(9).join("")).replace(/[*_<>\[\]]/g, "");
  P.sections.forEach((s) => (s.questions || []).forEach((q) => {
    const k = A.q[`${s.id}|${q.num}`] ? `${s.id}|${q.num}` : String(q.num), x = A.q[k];
    if (!x) return e.push(`缺第 ${q.num} 题`);
    e.push(...keyErr(q.num, q, x, /语文/.test(P.subject))); if (!(x.keys || []).length && !/语文/.test(P.subject)) w.push(`${q.num} 没有读题 keys`);
    if (used.has(k)) e.push(`题号重复 ${k}，请改用 "大题id|题号"`); used.add(k);
    if (!x.answer || !(x.knowledge || []).length) e.push(`${q.num} 缺答案或知识点`);
    if ((q.options || []).length) {
      const norm = (v) => (math ? (String(v).trim().match(/^[A-H]/) || [""])[0] : String(v).replace(/[^A-H]/g, "").split("").sort().join(""));
      if (norm(x.answer) !== norm(q.answer)) e.push(`${q.num} 答案 ${x.answer} ≠ ${q.answer}`);
      if (x.options) {
        const pick = (v) => x.options.filter((o) => o.correct === v).map((o) => o.key).sort().join("");
        const neg = /假命题|相差(?:较|最|很)大|不正确|不恰当|错误的|有误|不符合|不属于|不同的一项|没有语病以外|不相符|不合理|不准确|不能|不可能|不适合|无法|不一定|不成立|不匹配|不构成|(?<!但)不是|无关|不受|不做功|算错/.test(strip(String(q.stem)));
        const no = /(?:假命题|相差(?:较|最|很)大|不正确|不恰当|错误|有误|不符合|不属于|不相符|不合理|不准确|不能[^，。；]{0,24}|(?:不可能|不适合|无法|不属于|不符合)[^，。；]{0,30}|(?:不一定|不构成|不受|(?<!但)不是)[^，。；]{0,16}|不成立|不匹配|无关|不做功的过程|不当)(?:的|的一项|的一组)?(?:是|有|为)?[（(\s　)）。.：:]*$/.test(String(q.stem).replace(/<\/?[a-zA-Z][^>]*>/g, "").replace(/[*_“”]/g, "")); // 选“不正确”的题：答案项写 ✗，说得对的几项写 ✓
        if (no && !/个数|几个/.test(q.stem) && norm(q.answer) === pick(true)) e.push(`${q.num} ✓✗ 标反了：✓ 表示这一项说得对，本题要选的是说错的那一项`);
        if (x.options.length !== q.options.length) e.push(`${q.num} 选项数不符`);
        if (norm(q.answer) !== pick(true) && !(neg && norm(q.answer) === pick(false))) e.push(`${q.num} 逐项判断与答案不一致`);
      }
    }
    const t = JSON.stringify(x); if ((t.match(/\$/g) || []).length % 2) e.push(`${q.num} 公式 $ 不成对`);
    for (const m of t.replace(/\\\\/g, "\\").matchAll(/\$([^$]+)\$/g)) { if (/[′″]/.test(m[1])) e.push(`${q.num} 公式里的撇号请写成 '：${m[1].slice(0, 40)}`); try { katex.renderToString(m[1], { throwOnError: true, strict: false }); } catch (x) { e.push(`${q.num} 公式写错：${m[1].slice(0, 60)}`); } }
    if (!(q.options || []).length && String(q.answer || "").length <= 40 && !["draw", "self"].includes(q.mode)) { const n = (v) => strip(String(v).replace(/\\(?:text|mathrm)|\\,|[${}_^\\]/g, "").replace(/times/g, "×").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉⁻]/g, (c) => { const i = "⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉".indexOf(c); return i < 0 ? "" : String(i % 10); })).toLowerCase(), a = n(x.answer), b = String(q.answer).split("|").concat(q.accept || []).map(n).filter(Boolean); if (!b.some((y) => a === y || a.includes(y) || y.includes(a))) w.push(`${q.num} 答案“${x.answer}”，官方“${q.answer}”`); }
    if (math) sums(t.replace(/\\\\/g, "\\")).filter((y) => /不相等/.test(y)).forEach((y) => w.push(`${q.num} ${y}`));
    else if (phy) sums(t.replace(/\\\\/g, "\\")).forEach((y) => w.push(`${q.num} ${y}`));
    else for (const m of [x.idea, x.answer, ...(x.options || []).map((o) => o.reason), ...(x.steps || []).map((y) => [].concat(y.work, y.why || "").join(""))].join("\n").matchAll(/“([^”]{8,})”/g)) { const y = strip(m[1]).replace(/\*/g, ""); if (y.length > 7 && !m[1].split(/……|\.\.\./).every((z) => all.includes(strip(z).replace(/\*/g, "")))) w.push(`${q.num} 引文不在原卷里：“${m[1].slice(0, 36)}”`); }
    if ((x.knowledge || []).length > (math ? 4 : 2)) w.push(`${q.num} 知识点太多`);
    if ((x.options || []).some((o) => String(o.reason || "").length < 5)) w.push(`${q.num} 有选项理由太短`);
    if (/绝杀|秒杀|满分模板|名师精析|雷达(?:定位|扫描)?法/.test(t)) e.push(`${q.num} 有口号式用语`);
  }));
  Object.keys(A.q).forEach((k) => { if (!used.has(k)) e.push(`多余的键 ${k}`); });
  Object.entries(A.s || {}).forEach(([sid, x]) => {
    const s = P.sections.find((y) => y.id === sid); if (!s) return e.push(`没有大题 ${sid}`);
    if (x.translation && s.passage) { const src = strip([].concat(s.passage).join("")); x.translation.forEach((t) => { if (!src.includes(strip(t.en))) e.push(`${sid} 原文对不上：${t.en.slice(0, 24)}`); }); }
    if (x.essay) { const n = x.essay.paras.map((y) => y[0]).join("").replace(/\*\*/g, "").length; if (n < 600) e.push(`范文只有 ${n} 字`); if (n > 1050) w.push(`范文 ${n} 字，偏长`); if ((essays[x.essay.title] || []).length > 1) e.push(`范文题目和别的卷重复：${essays[x.essay.title]}`); const T = strip(x.essay.paras.map((y) => y[0]).join("")); ((x.writingGuide || {}).methods || []).forEach((y) => { if (y.quote && !y.quote.split("……").every((z) => T.includes(strip(z).replace(/\*/g, "")))) e.push(`写作方法里的引文和范文不一致：${y.quote.slice(0, 30)}`); }); }
  });
  console.log(e.length ? `✗ ${id}\n  ${e.join("\n  ")}` : `✓ ${id}（${used.size} 题）`); if (w.length) console.log(`  ？${w.join("\n  ？")}`); bad += e.length;
}
process.exit(bad ? 1 : 0);
