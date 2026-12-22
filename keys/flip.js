// 把 ✓✗ 标反的选择题翻过来：数学写进合并文件，莱芜二模语文直接改 analysis
const fs = require('fs'), vm = require('vm'), { execFileSync } = require('child_process'), R = '/home/user/tw-site/', O = '/tmp/claude-0/s/505180673132/scratchpad/keys/flip/';
fs.mkdirSync(O, { recursive: true });
const L = { 'jn-7-math-b-shizhong-mid-2026': [5], 'jn-8-math-a-huaiyin-fin-2026': [9], 'jn-8-math-a-huaiyin-mid-2025': [2, 7], 'jn-8-math-a-huaiyin-mid-2026': [3, 7], 'jn-8-math-a-licheng-mid-2025': [4], 'jn-8-math-a-lixia-fin-2026': [3], 'jn-8-math-a-shizhong-fin-2026': [5], 'jn-8-math-a-shizhong-mid-2026': [9], 'jn-8-math-a-tianqiao-fin-2026': [2], 'jn-8-math-b-lixia-fin-2026': [6], 'jn-8-math-b-zhangqiu-mid-2025': [1], 'jn-9-math-a-huaiyin-mid-2025': [5], 'jn-9-math-a-tianqiao-mid-2025': [7], 'jn-9-math-a-zhangqiu-mid-2025': [2], 'jn-9-math-b-gaoxin-ym2-2026': [7], 'jn-9-math-b-laiwu-mock1-2026': [6], 'jn-9-math-b-lixia-ym1-2025': [8], 'jn-9-math-b-tianqiao-ym1-2025': [9], 'jn-9-math-b-tianqiao-ym2-2026': [6], 'jn-9-math-b-zhangqiu-ym1-2025': [4], 'jn-9-math-b-zhangqiu-ym2-2025': [9], 'jn-9-math-lixia-mid-2026': [9], 'jn-9-math-lixia-ym2-2026': [7] };
for (const [id, ns] of Object.entries(L)) {
  const c = { window: { JINAN_PAPERS: [] } }; vm.createContext(c); vm.runInContext(fs.readFileSync(`${R}papers/${id}.js`, 'utf8'), c); const P = {};
  c.window.JINAN_PAPERS[0].sections.forEach((s) => (s.questions || []).forEach((q) => { if (ns.includes(+q.num) && q.solution && q.solution.options) { P[q.num] = { options: q.solution.options.map((o) => ({ ...o, correct: !o.correct })) }; console.log(`${id} ${q.num} 答案 ${q.answer}｜${String(q.stem).slice(-22)}\n   ` + P[q.num].options.map((o) => `${o.key}${o.correct ? '✓' : '✗'} ${o.reason.slice(0, 64)}`).join('\n   ')); } }));
  if (process.argv[2] === 'write') { fs.writeFileSync(`${O}${id}.js`, 'module.exports = ' + JSON.stringify(P)); console.log(execFileSync('node', [`${R}tools/merge_solution.js`, id, `${O}${id}.js`]).toString().trim()); }
}
if (process.argv[2] === 'write') {
  const f = `${R}analysis/jn-9-cn-b-laiwu-ym2-2026.js`; let t = fs.readFileSync(f, 'utf8'), k = 0;
  for (const n of ['1', '6', '7', '12', '15(1)', '16', '19']) { const a = t.indexOf(`\n"${n}": {`), b0 = t.slice(a + 5).search(/\n"[^"]+": \{/), b = b0 < 0 ? t.length : a + 5 + b0; if (a < 0) throw n; t = t.slice(0, a) + t.slice(a, b).replace(/correct: (true|false)/g, (m, v) => { k++; return `correct: ${v !== 'true'}`; }) + t.slice(b); }
  fs.writeFileSync(f, t); console.log('莱芜', k);
}
