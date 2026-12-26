// shared helpers for grammar notes
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), WORK = path.join(ROOT, 'work', 'grammar');
fs.mkdirSync(WORK, { recursive: true });
function paperFile(id) {
  let f = path.join(ROOT, 'papers', id + '.js');
  if (!fs.existsSync(f)) f = path.join(ROOT, 'papers', id.replace(/^(jn-\d+)-en-/, '$1-') + '.js');
  return f;
}
function loadPaper(id) {
  const file = paperFile(id);
  const src = fs.readFileSync(file, 'utf8');
  const ctx = { window: {}, console }; vm.createContext(ctx); vm.runInContext(src, ctx);
  const G = ctx.window.JINAN_PAPERS ? 'JINAN_PAPERS' : 'EXAM_PAPERS';
  const L = ctx.window[G];
  if (!L || L.length !== 1 || L[0].id !== id || (ctx.window.JINAN_PAPERS && ctx.window.EXAM_PAPERS)) throw new Error('unexpected paper file shape for ' + id);
  return { file, src, global: G, paper: JSON.parse(JSON.stringify(L[0])) };
}
const cleanEn = (en) => String(en || '').replace(/\[\[\d+\|([^\]]+?)\]\]/g, '$1').replace(/<\/?u>/gi, '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
const markEn = (en) => String(en || '').replace(/\[\[(\d+)\|([^\]]+?)\]\]/g, '⟦$1:$2⟧').replace(/<\/?u>/gi, '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
// the sentences the page shows in 逐句翻译 (items with en), indexed per section in display order
function sentences(paper) {
  const out = [];
  for (const sec of paper.sections || []) {
    if (!Array.isArray(sec.translation)) continue;
    let i = 0;
    sec.translation.forEach((it, raw) => { if (it && it.en) { out.push({ sec: sec.id, title: sec.title || '', type: sec.type || '', i, raw, en: cleanEn(it.en), marked: markEn(it.en), zh: it.zh || '', heading: !!it.heading }); i++; } });
  }
  return out;
}
module.exports = { ROOT, WORK, paperFile, loadPaper, cleanEn, markEn, sentences };
