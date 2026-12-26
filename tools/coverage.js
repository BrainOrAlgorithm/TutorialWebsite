/* 哪些试卷还没有精讲：node tools/coverage.js   （不改网站文件；重写 docs/handoff/待做清单.md）
   英语：data/en/<id>.js 里有逐题精讲算做完；其他科：每道题都有 solution 或 analysis/<id>.js 里的精讲算做完 */
const fs = require("fs"), path = require("path"), vm = require("vm"), ROOT = path.join(__dirname, ".."), rd = (f) => fs.readFileSync(path.join(ROOT, f), "utf8"), has = (f) => fs.existsSync(path.join(ROOT, f));
const run = (...fs_) => { const w = {}; w.window = w; vm.createContext(w); fs_.forEach((f) => vm.runInContext(rd(f), w)); return w; };
const audio = new Set(has("audio/s") ? fs.readdirSync(path.join(ROOT, "audio/s")) : []), T = {}, todo = [], look = [];
for (const m of run("data/index.js").QC_INDEX.papers) {
  const p = run(m.src).JINAN_PAPERS.find((x) => x.id === m.id), A = has(`analysis/${m.id}.js`) ? run(`analysis/${m.id}.js`).QC_ANA[m.id] : null, E = has(`data/en/${m.id}.js`) ? run(`data/en/${m.id}.js`).QC_EN[m.id] : null, en = m.subject === "英语";
  let n = 0, ok = 0, keys = 0; const S = p.sections || [], heard = (s) => /听力/.test(s.title || "") || /listen/i.test(s.id || "");
  for (const s of S) for (const q of s.questions || []) { if (heard(s)) continue; n++; const a = (A && A.q && (A.q[`${s.id}|${q.num}`] || A.q[q.num])) || q.solution; if ((E && E[q.num]) || q.sit || (a && (a.steps || a.options || a.idea))) ok++; if (a && a.keys) keys++; }
  const done = en ? !!(E && Object.keys(E).some((k) => /^\d/.test(k))) || S.every((s) => (s.questions || []).every((q) => q.sit)) : ok / n > 0.95, text = S.filter((s) => (s.passage || []).length), tr = text.filter((s) => (s.translation || []).length).length;
  const t = (T[m.subject] = T[m.subject] || { all: 0, done: 0 }); t.all++; if (done) t.done++;
  const type = /zhongkao/.test(m.id) || /中考/.test(m.examType || "") ? "中考" : (m.examType || "").replace(/（.*/, "");
  if (!done) todo.push({ id: m.id, sub: m.subject, g: m.grade, y: +m.year || 0, type, note: en ? [tr ? (tr < text.length ? `译文缺 ${text.length - tr} 篇` : "有译文") : "没有译文", audio.has(m.id) ? "" : "没有录音", S.some((s) => s.transcript) ? "有听力原文" : ""].filter(Boolean).join("，") : ok ? `已有 ${ok}/${n} 题` : "" });
  else if (!en && keys < n * 0.9) look.push(`${m.id}　读题标色 ${keys}/${n} 题`);
}
const G = ["九年级", "八年级", "七年级"], W = (x) => (x.type === "中考" ? 0 : /二模|三模/.test(x.type) ? 1 : /一模/.test(x.type) ? 2 : /期末/.test(x.type) ? 3 : /期中/.test(x.type) ? 4 : 5), subs = Object.keys(T).sort((a, b) => T[b].all - T[a].all), sum = (k) => subs.reduce((s, x) => s + T[x][k], 0);
const L = ["# 还没有精讲的试卷", "", "（`node tools/coverage.js` 自动生成，做完一批重新运行就会更新）", "", "| 科目 | 试卷 | 做完 | 还剩 |", "|---|---|---|---|", ...subs.map((s) => `| ${s} | ${T[s].all} | ${T[s].done} | ${T[s].all - T[s].done} |`), `| **合计** | **${sum("all")}** | **${sum("done")}** | **${sum("all") - sum("done")}** |`, "", "下面每组按建议的先后排：先中考，再二模、一模、期末、期中、月考；同类里新的在前。"];
for (const s of subs) for (const g of G) { const x = todo.filter((t) => t.sub === s && t.g === g).sort((a, b) => W(a) - W(b) || b.y - a.y || a.id.localeCompare(b.id)); if (x.length) L.push("", `## ${s} ${g}（${x.length} 套）`, "", "```text", ...x.map((t) => t.id + (t.note ? "　" + t.note : "")), "```"); }
const rest = todo.filter((t) => !G.includes(t.g)); if (rest.length) L.push("", "## 其他", "", "```text", ...rest.map((t) => t.id), "```");
if (look.length) L.push("", `## 有分步解答，但缺“读题标色”（${look.length} 套）`, "", "这些不是没做，是要照第 6 章补上 `keys`，顺便从头核对一遍。", "", "```text", ...look, "```");
fs.writeFileSync(path.join(ROOT, "docs/handoff/待做清单.md"), L.join("\n") + "\n"); console.log(L.slice(4, 6 + subs.length + 1).join("\n"));
