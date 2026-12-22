// 阅读填空：题目写成完整的一句（空格处留空），中文由那一句的译文挖空得来。node gfill.js dry|go <id…>
const fs = require('fs'); const { load } = require('./lib.js'); const go = process.argv[2] === 'go';
const HAND = fs.existsSync(__dirname + '/hand.json') ? JSON.parse(fs.readFileSync(__dirname + '/hand.json', 'utf8')) : {};
const nth = (s, z) => { const m = z.match(/^(.*?)#(\d+)$/); if (!m) return [z, s.indexOf(z)]; let i = -1; for (let k = 0; k < +m[2]; k++) i = s.indexOf(m[1], i + 1); return [m[1], i]; };
for (const id of process.argv.slice(3)) {
  const X = load(id); let n = 0;
  for (const s of X.P.sections) {
    if (!/fill/.test(s.id)) continue;
    const ans = {}; for (const q of s.questions) ans[q.num || q.id] = String(q.answer).split(/\s*[|/]\s*/)[0];
    for (const t of s.translation || []) t.en = t.en.replace(/\*\*(\d+)\.\s*_{3,}\*\*(?:\s*\(([^)]+)\))?/g, (m, k) => (ans[k] ? `[[${k}|${ans[k]}]]` : m)).replace(/\((\d+)\)\s*_{3,}(?:\s*\(([^)]+)\))?/g, (m, k) => (ans[k] ? `[[${k}|${ans[k]}]]` : m));
    const gv = {}; for (const q of s.questions) { const g = String(q.stem).match(/_{3,}\s*(\([^)]+\))/); gv[q.num || q.id] = g ? ' ' + g[1] : ''; }
    for (const q of s.questions) {
      const k = String(q.num || q.id), row = (s.translation || []).find((t) => t.en.includes(`[[${k}|`)); if (!row) { console.log('没找到', k); continue; }
      const g = String(q.stem).match(/_{3,}\s*(\([^)]+\))?/), given = g && g[1] ? ` ${g[1]}` : '';
      const en = row.en.replace(/\*\*/g, '').replace(/\[\[(\d+)\|[^\]]*\]\]/g, (m, j) => (j === k ? `______${given}` : `(${j}) ______${gv[j] || ''}`));
      const cuts = []; for (const [, j] of row.en.matchAll(/\[\[(\d+)\|/g)) { const z = (X.A[j] || {}).z || ''; if (!z) { cuts.push([-1, 0, j]); continue; } const [w, i] = nth(row.zh, z); cuts.push([i, w.length, j]); }
      let zh = row.zh; for (const [i, l, j] of cuts.filter((c) => c[0] >= 0).sort((a, b) => b[0] - a[0])) zh = zh.slice(0, i) + (j === k ? `______${given}` : `（${j}）______${gv[j] || ''}`) + zh.slice(i + l);
      const H = (HAND[id] || {})[k]; if (H) for (const [a, b] of H) { if (zh.split(a).length !== 2) console.log('手填对不上', k, a); zh = zh.replace(a, b); }
      zh = zh.replace(/(______ \([A-Za-z -]+\))(?=[\u4e00-\u9fff])/g, '$1 ');
      const bad = !H && cuts.some((c) => c[0] < 0) ? ' ←手填' : ''; console.log(k, `[${ans[k]}]`, en, '\n    ', zh, bad); q.stem = en; q.stemZh = zh; n++;
    }
  }
  for (const s of X.P.sections) for (const q of s.questions || []) { const z = (HAND[id] || {})['q' + (q.num || q.id)]; if (z) { q.stemZh = z; n++; } }
  if (go) { const at = X.src.search(/window\.(?:JINAN|EXAM)_PAPERS\.push\(/); fs.writeFileSync(X.f, X.src.slice(0, at) + 'window.JINAN_PAPERS.push(' + JSON.stringify(X.P, null, 2) + ');\n'); }
  console.log(id, n, go ? '已写' : '');
}
