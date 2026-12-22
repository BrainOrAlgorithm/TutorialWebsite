/* 把对数学精讲的修改并回 papers/<试卷 id>.js（数学的解答写在试卷文件里的 solution 字段）。
   用法：node tools/merge_solution.js <试卷 id> <修改.js>
   修改文件：module.exports = { "20(2)": { 要改的字段… }, … }
   steps 写成 { "3": {work, why, title} } 时只改第 3 步，写成数组时整组替换；options 写成 { "A": "新理由" } 时只改这一项；值写 null 表示删掉这个字段。 */
const fs = require("fs"), path = require("path"), vm = require("vm"), ROOT = path.join(__dirname, ".."), [, , id, file] = process.argv;
const f = path.join(ROOT, "papers", `${id}.js`), P = require(path.resolve(file));
let t = fs.readFileSync(f, "utf8"); const load = (x) => { const c = { window: {} }; c.window.JINAN_PAPERS = []; vm.createContext(c); vm.runInContext(x, c); return c.window.JINAN_PAPERS.find((p) => p.id === id); };
const paper = load(t), qs = paper.sections.flatMap((s) => (s.questions || []).map((q) => ({ s, q }))).filter((x) => x.q.solution);
// 按出现顺序找到每一个 solution 的大括号
const spans = []; for (let i = t.indexOf('"solution": {'); i >= 0; i = t.indexOf('"solution": {', i + 1)) { const a = t.indexOf("{", i); let d = 0, j = a, q = false; for (; j < t.length; j++) { const c = t[j]; if (q) { if (c === "\\") j++; else if (c === '"') q = false; } else if (c === '"') q = true; else if (c === "{") d++; else if (c === "}" && !--d) break; } spans.push([a, j + 1, i - t.lastIndexOf("\n", i) - 1]); i = j; }
if (spans.length !== qs.length) throw new Error(`解答数对不上：文件里 ${spans.length}，题目 ${qs.length}`);
const cnt = {}; qs.forEach((x) => { cnt[x.q.num] = (cnt[x.q.num] || 0) + 1; }); const used = new Set(); let n = 0;
for (let i = qs.length - 1; i >= 0; i--) {
  const { s, q } = qs[i], k = cnt[q.num] > 1 ? `${s.id}|${q.num}` : String(q.num), d = P[k]; if (!d) continue; used.add(k); n++;
  const o = JSON.parse(JSON.stringify(q.solution)); if (JSON.stringify(JSON.parse(t.slice(spans[i][0], spans[i][1]))) !== JSON.stringify(o)) throw new Error(`${k} 位置对不上`);
  for (const [a, v] of Object.entries(d)) {
    if (v === null) delete o[a];
    else if (a === "steps" && !Array.isArray(v)) Object.entries(v).forEach(([m, y]) => { if (!o.steps[m - 1]) throw new Error(`${k} 没有第 ${m} 步`); Object.assign(o.steps[m - 1], y); });
    else if (a === "options" && !Array.isArray(v)) Object.entries(v).forEach(([m, y]) => { const p = o.options.find((z) => z.key === m); if (!p) throw new Error(`${k} 没有选项 ${m}`); p.reason = y; });
    else o[a] = v;
  }
  t = t.slice(0, spans[i][0]) + JSON.stringify(o, null, 2).replace(/\n/g, `\n${" ".repeat(spans[i][2])}`) + t.slice(spans[i][1]);
}
const lost = Object.keys(P).filter((k) => !used.has(k)); if (lost.length) throw new Error(`没有这些题：${lost.join(" ")}`);
load(t); fs.writeFileSync(f, t); console.log(`${id}：改了 ${n} 道题`);
