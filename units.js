// 把要录的内容分成小份：每套试卷的句子一份（S），全站不重复的单词按 240 个一份（W-001…）。输出 units/ 和 order.txt（大的先录）
const fs = require('fs'), path = require('path'), cp = require('child_process');
const [T, OUT] = process.argv.slice(2), H = __dirname; fs.mkdirSync(OUT, { recursive: true });
const slug = (w) => w.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const W = new Map(), S = [];
for (const id of fs.readFileSync(path.join(H, 'all.txt'), 'utf8').split('\n').filter(Boolean)) {
  const d = JSON.parse(cp.execFileSync('node', [path.join(T, 'extract.js'), id], { maxBuffer: 1e9 }));
  if (d.sentences.length) S.push([id, d.sentences.reduce((a, x) => a + x.en.length, 0)]);
  d.words.forEach((w) => W.set(w.w + '|' + w.pos, w));
}
const by = new Map(); [...W.values()].forEach((w) => { const k = slug(w.w); by.has(k) ? by.get(k).push(w) : by.set(k, [w]); });
const U = []; let cur = [];
[...by.keys()].sort().forEach((k) => { cur.push(...by.get(k)); if (cur.length >= 240) { U.push(cur); cur = []; } }); if (cur.length) U.push(cur);
U.forEach((u, i) => { const id = 'W-' + String(i + 1).padStart(3, '0'); fs.writeFileSync(path.join(OUT, id + '.js'), 'window.JINAN_PAPERS = ' + JSON.stringify([{ id, title: id, sections: [{ id: 'w', translation: [{ en: '', words: u }] }] }]) + ';\n'); });
const order = [...S.map(([id, n]) => ['S:' + id, n]), ...U.map((u, i) => ['W-' + String(i + 1).padStart(3, '0'), u.length * 60])].sort((a, b) => b[1] - a[1]);
fs.writeFileSync(path.join(OUT, 'order.txt'), order.map((x) => x[0]).join('\n') + '\n');
console.log(`${S.length} sentence units, ${U.length} word units, ${W.size} word entries, ${S.reduce((a, x) => a + x[1], 0)} letters`);
