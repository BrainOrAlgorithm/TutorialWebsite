// node dump.js <paperId>  — every sentence that gets grammar notes: "sec#i | English (⟦n:answer⟧ = filled blank) | 中文"
const { loadPaper, sentences } = require('./common');
const id = process.argv[2];
const { paper } = loadPaper(id);
if (process.argv.includes('--json')) { process.stdout.write(JSON.stringify(sentences(paper).map((s) => ({ key: s.sec + '#' + s.i, en: s.en, heading: s.heading })))); process.exit(0); }
let cur = '';
console.log(`# ${paper.id} — ${paper.title}  (grade: ${paper.grade || paper.stageLabel || ''})`);
for (const s of sentences(paper)) {
  if (s.sec !== cur) { cur = s.sec; console.log(`\n## ${s.sec} — ${s.title} [${s.type}]`); }
  console.log(`${s.sec}#${s.i}${s.heading ? ' (heading)' : ''} | ${s.marked} | ${s.zh}`);
}
