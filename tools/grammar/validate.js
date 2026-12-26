// node validate.js <paperId>  — check work/grammar/<paperId>.json against the paper's sentences
const fs = require('fs'), path = require('path');
const { WORK, loadPaper, sentences } = require('./common');
const TERMS = new Set(require('./terms'));
const id = process.argv[2];
const { paper } = loadPaper(id);
const S = sentences(paper);
const byKey = new Map(S.map((s) => [s.sec + '#' + s.i, s]));
const data = JSON.parse(fs.readFileSync(path.join(WORK, id + '.json'), 'utf8'));
const errs = [], warns = [];
const CJK = /[\u4e00-\u9fff]/;
let points = 0, tagged = 0; const perSec = {};
for (const s of S) perSec[s.sec] = perSec[s.sec] || { n: 0, tagged: 0 }, perSec[s.sec].n++;
if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('top level must be an object {"sec#i": {...}}');
for (const [key, ent] of Object.entries(data)) {
  const s = byKey.get(key);
  if (!s) { errs.push(`${key}: no such sentence`); continue; }
  if (!ent || ent.en !== s.en) { errs.push(`${key}: "en" must equal the sentence exactly:\n   want: ${s.en}\n   got:  ${ent && ent.en}`); continue; }
  const pts = ent.points;
  if (!Array.isArray(pts) || !pts.length) { errs.push(`${key}: points must be a non-empty array (omit the sentence instead)`); continue; }
  if (pts.length > 3) errs.push(`${key}: at most 3 points per sentence`);
  if (s.heading) warns.push(`${key}: heading line has grammar notes`);
  const seen = new Set();
  pts.forEach((p, k) => {
    const where = `${key} point ${k + 1}`;
    if (!p || typeof p !== 'object') { errs.push(`${where}: not an object`); return; }
    const extra = Object.keys(p).filter((x) => !['g', 'part', 'note'].includes(x));
    if (extra.length) errs.push(`${where}: unknown fields ${extra}`);
    const g = String(p.g || ''); const base = g.split('·')[0].trim();
    if (!TERMS.has(base)) errs.push(`${where}: g "${g}" — the part before "·" must be one of terms.js`);
    if (g.includes('·') && g.split('·')[1].trim().length > 20) warns.push(`${where}: sub-label after "·" is long: ${g}`);
    const part = String(p.part || '');
    if (!part.trim()) errs.push(`${where}: empty part`);
    else {
      let pos = 0, ok = true;
      for (const piece of part.split('…').map((x) => x.trim()).filter(Boolean)) {
        const j = s.en.indexOf(piece, pos); if (j < 0) { ok = false; break; } pos = j + piece.length;
      }
      if (!ok) errs.push(`${where}: part "${part}" is not in the sentence (exact text; use … between separate pieces, in order)`);
    }
    const note = String(p.note || '');
    if (!CJK.test(note)) errs.push(`${where}: note must be Chinese`);
    if (note.length < 12) errs.push(`${where}: note too short`);
    if (note.length > 160) warns.push(`${where}: note is long (${note.length} chars)`);
    if (/\$|<[a-z]/i.test(note)) errs.push(`${where}: no $ or HTML in note`);
    const dk = base + '|' + part; if (seen.has(dk)) errs.push(`${where}: duplicate point`); seen.add(dk);
    points++;
  });
  tagged++; perSec[s.sec].tagged++;
}
const nonHead = S.filter((s) => !s.heading).length;
console.log(JSON.stringify({ id, sentences: S.length, tagged, points, coverage: +(tagged / Math.max(1, nonHead)).toFixed(2), errors: errs.length, warnings: warns.length }));
for (const [k, v] of Object.entries(perSec)) console.log(`  ${k}: ${v.tagged}/${v.n}`);
errs.forEach((e) => console.log('ERROR ' + e)); warns.forEach((w) => console.log('WARN  ' + w));
process.exitCode = errs.length ? 1 : 0;
