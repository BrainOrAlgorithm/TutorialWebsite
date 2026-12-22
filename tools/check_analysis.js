/* 检查 analysis/*.js：题号是否齐全，选择题的对错判断是否与答案一致，文言译文是否与原文逐字相同；公式能否显示。
   “？”开头的是疑点，要逐条看：填空答案与官方写法不同、算式两边算出来不相等、算式没带单位、引号里的话在原卷里找不到、范文重复。
   用法：node tools/check_analysis.js [试卷 id ...] */
const fs = require("fs"), path = require("path"), vm = require("vm"), ROOT = path.join(__dirname, "..");
const want = process.argv.slice(2), files = fs.readdirSync(path.join(ROOT, "analysis")).filter((f) => f.endsWith(".js") && (!want.length || want.includes(f.slice(0, -3))));
const strip = (t) => String(t).replace(/<sup>.*?<\/sup>/g, "").replace(/<[^>]+>/g, "").replace(/[\s\u3000①-⑳“”‘’'",，。：；、！？!?;:.…（）()《》\-—|]/g, "");
const katex = require(path.join(ROOT, "vendor/katex/katex.min.js"));
// 把 $…$ 里只含数字的算式重算一遍；带字母的跳过
function value(t) {
  let x = t.replace(/\\(?:text|mathrm|rm)\s*\{[^{}]*\}(?:\^\{?-?\d\}?)?/g, "").replace(/\\[,;:! ]|\\quad|\s|~/g, "").replace(/\\(?:times|cdot)/g, "*").replace(/\\div/g, "/").replace(/\\left|\\right/g, "").replace(/\^\{?\\circ\}?/g, "").replace(/\\%/g, "*0.01");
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
  for (const p of [`papers/${id}.js`, `analysis/${f}`]) vm.runInContext(fs.readFileSync(path.join(ROOT, p), "utf8"), ctx);
  const P = ctx.window.JINAN_PAPERS.find((x) => x.id === id), A = ctx.window.QC_ANA[id], e = [], w = [], used = new Set();
  if (!P || !A) { console.log(id, "缺少试卷或精讲"); bad++; continue; }
  const phy = /物理/.test(P.subject), all = strip(P.sections.map((s) => [s.title, s.instruction, s.passage, s.optionBank, ...(s.questions || []).map((q) => [q.stem, (q.options || []).map((o) => (typeof o === "string" ? o : Object.values(o).join(""))), q.answer])]).flat(9).join("")).replace(/[*_<>\[\]]/g, "");
  P.sections.forEach((s) => (s.questions || []).forEach((q) => {
    const k = A.q[`${s.id}|${q.num}`] ? `${s.id}|${q.num}` : String(q.num), x = A.q[k];
    if (!x) return e.push(`缺第 ${q.num} 题`);
    if (used.has(k)) e.push(`题号重复 ${k}，请改用 "大题id|题号"`); used.add(k);
    if (!x.answer || !(x.knowledge || []).length) e.push(`${q.num} 缺答案或知识点`);
    if ((q.options || []).length) {
      const norm = (v) => String(v).replace(/[^A-H]/g, "").split("").sort().join("");
      if (norm(x.answer) !== norm(q.answer)) e.push(`${q.num} 答案 ${x.answer} ≠ ${q.answer}`);
      if (x.options) {
        const pick = (v) => x.options.filter((o) => o.correct === v).map((o) => o.key).sort().join("");
        const neg = /不正确|不恰当|错误的|有误|不符合|不属于|不同的一项|没有语病以外|不相符|不合理|不准确|不能/.test(q.stem);
        if (x.options.length !== q.options.length) e.push(`${q.num} 选项数不符`);
        if (norm(q.answer) !== pick(true) && !(neg && norm(q.answer) === pick(false))) e.push(`${q.num} 逐项判断与答案不一致`);
      }
    }
    const t = JSON.stringify(x); if ((t.match(/\$/g) || []).length % 2) e.push(`${q.num} 公式 $ 不成对`);
    for (const m of t.replace(/\\\\/g, "\\").matchAll(/\$([^$]+)\$/g)) { try { katex.renderToString(m[1], { throwOnError: true, strict: false }); } catch (x) { e.push(`${q.num} 公式写错：${m[1].slice(0, 60)}`); } }
    if (!(q.options || []).length && String(q.answer || "").length <= 40 && !["draw", "self"].includes(q.mode)) { const n = (v) => strip(String(v).replace(/\\(?:text|mathrm)|\\,|[${}_^\\]/g, "").replace(/times/g, "×").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉⁻]/g, (c) => { const i = "⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉".indexOf(c); return i < 0 ? "" : String(i % 10); })).toLowerCase(), a = n(x.answer), b = String(q.answer).split("|").concat(q.accept || []).map(n).filter(Boolean); if (!b.some((y) => a === y || a.includes(y) || y.includes(a))) w.push(`${q.num} 答案“${x.answer}”，官方“${q.answer}”`); }
    if (phy) sums(t.replace(/\\\\/g, "\\")).forEach((y) => w.push(`${q.num} ${y}`));
    else for (const m of [x.idea, x.answer, ...(x.options || []).map((o) => o.reason), ...(x.steps || []).map((y) => [].concat(y.work, y.why || "").join(""))].join("\n").matchAll(/“([^”]{8,})”/g)) { const y = strip(m[1]).replace(/\*/g, ""); if (y.length > 7 && !m[1].split(/……|\.\.\./).every((z) => all.includes(strip(z).replace(/\*/g, "")))) w.push(`${q.num} 引文不在原卷里：“${m[1].slice(0, 36)}”`); }
    if ((x.knowledge || []).length > 2) w.push(`${q.num} 知识点超过 2 条`);
    if ((x.options || []).some((o) => String(o.reason || "").length < 5)) w.push(`${q.num} 有选项理由太短`);
    if (/绝杀|秒杀|满分模板|名师精析|雷达/.test(t)) e.push(`${q.num} 有口号式用语`);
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
