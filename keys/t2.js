global.window = {}; require('/home/user/tw-site/qc-math.js'); const M = window.QCMath;
['化简 (m − 2) / m² ÷ (m − 2) / m 的结果是', '1 / m', '√3 cos30° − sin²45° + tan45° cos60°。', '60000 / [(1 + 25%)x] − 60000 / x = 3', '] × (√2026 + 1)；', '与函数 y = k/x (k ＞ 0，x ＞ 0)', '(4 − 2√5)cm', '2√37 m', 'S四边形CDFB = (1/2)CF · BD', '√2 m²', '5/6 h', '(1/2)m', '速度 5 m/s'].forEach((x) => console.log(JSON.stringify(M.split(x))));
const fs = require('fs'), vm = require('vm'), R = '/home/user/tw-site/papers/';
for (const f of fs.readdirSync(R).filter((f) => /math/.test(f))) {
  const c = { window: { JINAN_PAPERS: [] } }; vm.createContext(c); vm.runInContext(fs.readFileSync(R + f, 'utf8'), c);
  const go = (v, k) => {
    if (typeof v === 'string') {
      if (/svg|visual/.test(k)) return;
      const t = v.replace(/\$[^$]*\$/g, '').replace(/<[^>]+>/g, ''), a = (t.match(/\{/g) || []).length, b = (t.match(/\}/g) || []).length;
      if (a !== b) console.log(f, k, a, b, (t.match(/.{0,30}\{[^{}]{0,70}/) || [''])[0].replace(/\n/g, '⏎'));
    } else if (v && typeof v === 'object') Object.entries(v).forEach(([q, x]) => go(x, q));
  };
  go(c.window.JINAN_PAPERS, '');
}
