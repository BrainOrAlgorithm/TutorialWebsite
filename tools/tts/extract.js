// Usage: node tools/tts/extract.js <paperId> [paperFile]  -> JSON {id, sentences:[{sec,en,key}], words:[{w,pos}]}
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..', '..');   // repository root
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
process.stdout.write(JSON.stringify({ id, title: paper.title, sentences, words }, null, 1));
