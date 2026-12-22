// 所有“{ …，… }”写法的方程组/不等式组：题面里有没有排成竖着的大括号
const { chromium } = require('playwright'), fs = require('fs'); (async () => {
  const R = '/home/user/tw-site/papers/', ids = fs.readdirSync(R).filter((f) => /math/.test(f)).filter((f) => /"stem": "[^"]*\{ ?[^"}]*[=<>≤≥][^"}]*[，；,;][^"}]*\}/.test(fs.readFileSync(R + f, 'utf8'))).map((f) => f.replace('.js', ''));
  const b = await chromium.launch(), bad = []; let n = 0, k = 0;
  await Promise.all([0, 1].map(async () => { const p = await b.newPage(); await p.route(/\.(png|jpe?g|webp|woff2|mp3)(\?|$)/, (r) => r.abort()); await p.goto('http://127.0.0.1:8123/index.html');
    while (k < ids.length) { const id = ids[k++]; const r = await p.evaluate(async (i) => { await window.QuanchengExamEngine.openPaper(i); const out = []; for (const c of document.querySelectorAll('.exam-q-card')) { const s = c.querySelector('.exam-q-stem, .x-stem') || c; const t = s.innerText; if (!/\{ ?[^}]*[=<>≤≥][^}]*[，；,;][^}]*\}/.test(t)) continue; c.scrollIntoView(); for (let k = 0; k < 20 && !s.querySelector('.katex'); k++) await new Promise((r) => setTimeout(r, 50)); out.push([c.dataset.qcardKey.split('__').pop(), !!s.querySelector('.katex .mtable'), t.replace(/\s+/g, ' ').slice(0, 130)]); } return out; }, id);
      for (const x of r) { n++; if (!x[1]) bad.push(id + ' ' + x[0] + '  ' + x[2]); } } }));
  console.log(ids.length, '套', n, '题，没排成大括号', bad.length); console.log(bad.join('\n')); await b.close(); })();
