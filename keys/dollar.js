// stems / options that carry $…$ formulas (the stem renderer does not typeset them)
const fs = require('fs'), vm = require('vm'), D = '/home/user/tw-site/papers/';
const w = {}, c = vm.createContext({ window: w }); let n = 0;
for (const f of fs.readdirSync(D)) {
  w.JINAN_PAPERS = []; w.EXAM_PAPERS = [];
  vm.runInContext(fs.readFileSync(D + f, 'utf8'), c);
  for (const P of [].concat(w.JINAN_PAPERS, w.EXAM_PAPERS)) for (const s of P.sections || []) for (const q of s.questions || []) {
    const m = (q.stem + ' ' + JSON.stringify(q.options || '')).match(/\$[^$]{1,60}\$/);
    if (m) { n++; console.log(P.id, q.num, m[0]); }
  }
}
console.log('题干里有公式：', n);
