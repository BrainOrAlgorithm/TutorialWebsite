// node merge.js <paperId>  — write work/grammar/<paperId>.json into the paper file as translation[*].grammar (validate first)
const fs = require('fs'), path = require('path'), vm = require('vm');
const { WORK, loadPaper, cleanEn } = require('./common');
const id = process.argv[2];
const { file, src, global: G, paper } = loadPaper(id);
const data = JSON.parse(fs.readFileSync(path.join(WORK, id + '.json'), 'utf8'));
let n = 0;
for (const sec of paper.sections || []) {
  if (!Array.isArray(sec.translation)) continue;
  let i = 0;
  for (const it of sec.translation) {
    if (!it || !it.en) continue;
    delete it.grammar;
    const ent = data[sec.id + '#' + i];
    if (ent) {
      if (ent.en !== cleanEn(it.en)) throw new Error(`${sec.id}#${i}: sentence mismatch — run validate.js`);
      it.grammar = ent.points.map((p) => ({ g: p.g, part: p.part, note: p.note }));
      n++;
    }
    i++;
  }
}
const head = (src.match(/^(?:\/\/[^\n]*\n)+/) || [''])[0];
const out = head + `window.${G} = window.${G} || [];\nwindow.${G}.push(` + JSON.stringify(paper, null, 2) + ');\n';
const c2 = { window: {}, console }; vm.createContext(c2); vm.runInContext(out, c2);
if (JSON.stringify(c2.window[G][0]) !== JSON.stringify(paper)) throw new Error('round-trip mismatch');
fs.writeFileSync(file, out);
console.log(`merged grammar for ${n} sentences into ${path.basename(file)} (${(out.length / 1024).toFixed(0)} KB)`);
