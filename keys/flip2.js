// 按检查程序报出的“标反了”自动翻正：node flip2.js <试卷…>（analysis/*.js 或 papers/*math*.js 里的 solution）
const fs = require('fs'), vm = require('vm'), { execFileSync, spawnSync } = require('child_process'), R = '/home/user/tw-site/', O = '/tmp/claude-0/s/505180673132/scratchpad/keys/flip/';
for (const id of process.argv.slice(2)) {
  const out = spawnSync('node', [`${R}tools/check_analysis.js`, id], { encoding: 'utf8' }), ns = [...(out.stdout + out.stderr).matchAll(/^\s*(\S+) ✓✗ 标反了/gm)].map((m) => m[1]); if (!ns.length) { console.log(id, '没有标反'); continue; }
  const f = `${R}analysis/${id}.js`;
  if (fs.existsSync(f)) {
    let t = fs.readFileSync(f, 'utf8');
    for (const n of ns) { const a = t.search(new RegExp(`(?:^|[\\n{,])\\s*"${n.replace(/[()]/g, '\\$&')}": ?\\{`)); if (a < 0) throw new Error(id + ' 找不到 ' + n); const rest = t.slice(a + 8), b0 = rest.search(/\n\s*"[^"\n]{1,24}": ?\{\s*(?:\/\*k|answer|"answer|keys|\n)/), b = b0 < 0 ? t.length : a + 8 + b0; let k = 0; const seg = t.slice(a, b).replace(/((?:"correct"|correct): ?)(true|false)/g, (m, p, v) => { k++; return p + (v !== 'true'); }); if (k !== 4) throw new Error(`${id} ${n} 翻了 ${k} 处`); t = t.slice(0, a) + seg + t.slice(b); }
    fs.writeFileSync(f, t);
  } else {
    const c = { window: { JINAN_PAPERS: [] } }; vm.createContext(c); vm.runInContext(fs.readFileSync(`${R}papers/${id}.js`, 'utf8'), c); const P = {};
    c.window.JINAN_PAPERS[0].sections.forEach((s) => (s.questions || []).forEach((q) => { if (ns.includes(String(q.num)) && q.solution) P[q.num] = { options: q.solution.options.map((o) => ({ ...o, correct: !o.correct })) }; }));
    fs.writeFileSync(`${O}${id}.js`, 'module.exports = ' + JSON.stringify(P)); console.log(execFileSync('node', [`${R}tools/merge_solution.js`, id, `${O}${id}.js`]).toString().trim());
  }
  const c = { window: { JINAN_PAPERS: [] } }; vm.createContext(c); vm.runInContext(fs.readFileSync(`${R}papers/${id}.js`, 'utf8'), c); if (fs.existsSync(f)) vm.runInContext(fs.readFileSync(f, 'utf8'), c); const A = c.window.QC_ANA && c.window.QC_ANA[id].q;
  c.window.JINAN_PAPERS[0].sections.forEach((s) => (s.questions || []).forEach((q) => { const x = (A && A[q.num]) || q.solution; if (ns.includes(String(q.num)) && x && x.options) console.log(`${id} ${q.num} 选 ${q.answer}｜${String(q.stem).replace(/<[^>]+>/g, '').slice(-26)}\n   ` + x.options.map((o) => `${o.key}${o.correct ? '✓' : '✗'} ${o.reason.slice(0, 46)}`).join('\n   ')); }));
}
