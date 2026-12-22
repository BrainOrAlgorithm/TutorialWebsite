// Usage: node tools/tts/extract.js <paperId> [paperFile]  -> JSON {id, sentences:[{sec,en,key}], words:[{w,pos}]}
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.env.QC_ROOT || path.resolve(__dirname, '..', '..');   // repository root (QC_ROOT: read papers/ and data/en/ from another checkout)
const id = process.argv[2];
const ctx = { window: {}, console };
vm.createContext(ctx);
let pfile = process.argv[3] || path.join(ROOT, 'papers', id + '.js');
if (!fs.existsSync(pfile)) { const alt = id.replace(/^(jn-\d+)-en-/, '$1-'); pfile = path.join(ROOT, 'papers', alt + '.js'); }
vm.runInContext(fs.readFileSync(pfile, 'utf8'), ctx);
const lists = [ctx.window.JINAN_PAPERS, ctx.window.EXAM_PAPERS].filter(Boolean);
let paper = null;
for (const L of lists) { const arr = Array.isArray(L) ? L : Object.values(L); paper = arr.find((p) => p && p.id === id) || paper; }
if (!paper) { console.error('paper not found'); process.exit(1); }
const cleanEn = (en) => String(en || '').replace(/\[\[\d+\|([^\]]+?)\]\]/g, '$1').replace(/<\/?u>/gi, '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
const splitVocab = (str) => { const t = String(str || '').trim();
  const m = t.match(/^(.*?)(?:\s+((?:n|v|vt|vi|adj|adv|prep|conj|pron|num|phr|art|int|aux)\.(?:\s*[&/]\s*(?:n|v|adj|adv)\.)?))?\s*([\u3000-\u9fff（(【].*)$/);
  if (!m || !/[A-Za-z]/.test(m[1] || '')) return null; return { w: m[1].trim(), pos: (m[2] || '').trim() }; };
const sentences = [], words = [], seenS = new Set(), seenW = new Set();
const addW = (w, pos) => { if (!w || !/[A-Za-z]/.test(w)) return; const k = w.toLowerCase().trim() + '|' + (pos || ''); if (seenW.has(k)) return; seenW.add(k); words.push({ w: w.trim(), pos: pos || '' }); };
(paper.sections || []).forEach((sec) => {
  (Array.isArray(sec.translation) ? sec.translation : []).forEach((it) => {
    const en = cleanEn(it && it.en); if (en && /[A-Za-z]/.test(en) && !seenS.has(en)) { seenS.add(en); sentences.push({ sec: sec.id, en }); }
    ((it && it.words) || []).forEach((x) => addW(x.w, x.pos));
  });
  const h = sec.handout || {}; (h.vocabulary || []).forEach((v) => { const sp = splitVocab(v); if (sp) addW(sp.w, sp.pos); });
  const g = sec.writingGuide; if (g && Array.isArray(g.keyVocab)) g.keyVocab.forEach((k) => addW(k.w, k.pos || ''));
});
// 完形填空的选项词和例句（data/en/<id>.js，写法见 tools/en_guide.md）：w: { A: [词性, 用法, 例句, 译文, 理由] }
const enFile = path.join(ROOT, 'data', 'en', id + '.js');
if (fs.existsSync(enFile)) {
  vm.runInContext(fs.readFileSync(enFile, 'utf8'), ctx); const D = (ctx.window.QC_EN || {})[id] || {};
  (paper.sections || []).forEach((sec) => (sec.questions || []).forEach((q) => {
    const no = String(q.num || (String(q.stem || '').match(/第\s*(\d+)\s*空/) || [])[1] || (String(q.id || '').match(/(\d+)$/) || [])[1]), W = (D[no] || {}).w || {};
    (q.options || []).forEach((o) => {
      const k = typeof o === 'object' ? o.key : String(o).trim()[0], t = (typeof o === 'object' ? o.text : String(o).replace(/^\s*[A-G]\s*[.．、:]?\s*/, '')).trim(), v = W[k]; if (!Array.isArray(v)) return;
      addW(t, v[0]); const en = cleanEn(v[2]); if (en && !seenS.has(en)) { seenS.add(en); sentences.push({ sec: sec.id, en }); }
    });
  }));
}
// 填词、看图写句子、汉译英的讲解（题目里的 sit）：答案句、也可以写的句子、要填的词、生词
(paper.sections || []).forEach((sec) => (sec.questions || []).forEach((q) => {
  const d = q.sit; if (!d) return; const addS = (x) => { const en = cleanEn(x); if (en && /[A-Za-z]/.test(en) && !seenS.has(en)) { seenS.add(en); sentences.push({ sec: sec.id, en }); } };
  addS(d.en || (d.parts || []).map((x) => x[0]).join(' ')); (d.also || []).forEach((x) => addS(x[0]));
  if (d.fill && !/^[A-G]$/.test(d.fill)) addW(d.fill, ''); (d.w || []).forEach((x) => addW(x[0], x[1]));
}));
process.stdout.write(JSON.stringify({ id, title: paper.title, sentences, words }, null, 1));
