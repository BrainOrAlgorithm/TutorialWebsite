/* 检查 analysis/*.js：题号是否齐全，选择题的对错判断是否与答案一致，文言译文是否与原文逐字相同。
   用法：node tools/check_analysis.js [试卷 id ...] */
const fs = require("fs"), path = require("path"), vm = require("vm"), ROOT = path.join(__dirname, "..");
const want = process.argv.slice(2), files = fs.readdirSync(path.join(ROOT, "analysis")).filter((f) => f.endsWith(".js") && (!want.length || want.includes(f.slice(0, -3))));
const strip = (t) => String(t).replace(/<sup>.*?<\/sup>/g, "").replace(/<[^>]+>/g, "").replace(/[\s\u3000①-⑳“”‘’'",，。：；、！？!?;:.…（）()《》\-—|]/g, "");
let bad = 0;
for (const f of files) {
  const id = f.slice(0, -3), ctx = { window: {} }; ctx.window.JINAN_PAPERS = []; vm.createContext(ctx);
  for (const p of [`papers/${id}.js`, `analysis/${f}`]) vm.runInContext(fs.readFileSync(path.join(ROOT, p), "utf8"), ctx);
  const P = ctx.window.JINAN_PAPERS.find((x) => x.id === id), A = ctx.window.QC_ANA[id], e = [], used = new Set();
  if (!P || !A) { console.log(id, "缺少试卷或精讲"); bad++; continue; }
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
    if (/绝杀|秒杀|满分模板|名师精析|雷达/.test(t)) e.push(`${q.num} 有口号式用语`);
  }));
  Object.keys(A.q).forEach((k) => { if (!used.has(k)) e.push(`多余的键 ${k}`); });
  Object.entries(A.s || {}).forEach(([sid, x]) => {
    const s = P.sections.find((y) => y.id === sid); if (!s) return e.push(`没有大题 ${sid}`);
    if (x.translation && s.passage) { const src = strip([].concat(s.passage).join("")); x.translation.forEach((t) => { if (!src.includes(strip(t.en))) e.push(`${sid} 原文对不上：${t.en.slice(0, 24)}`); }); }
    if (x.essay) { const n = x.essay.paras.map((y) => y[0]).join("").replace(/\*\*/g, "").length; if (n < 600) e.push(`范文只有 ${n} 字`); }
  });
  console.log(e.length ? `✗ ${id}\n  ${e.join("\n  ")}` : `✓ ${id}（${used.size} 题）`); bad += e.length;
}
process.exit(bad ? 1 : 0);
