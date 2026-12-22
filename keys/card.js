// node card.js <试卷> <题号,…> <宽> <输出>：整张题卡（题干＋精讲）截图
const { chromium } = require('playwright'); const [, , id, ns, w, out] = process.argv;
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +w, height: 900 } }); p.on('pageerror', (e) => console.log('ERR', e.message));
  await p.goto('http://127.0.0.1:8123/index.html'); await p.evaluate(async (i) => { await window.QuanchengExamEngine.openPaper(i); document.querySelector('[data-toggle-all-ana]').click(); }, id); await p.waitForTimeout(1500);
  const want = ns.split(','); for (const n of want) { const h = await p.evaluateHandle((n) => [...document.querySelectorAll('.exam-q-card')].find((c) => c.dataset.qcardKey.endsWith('__' + n)), n); const el = h.asElement(); if (!el) { console.log('没有', n); continue; } await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(900); await el.screenshot({ path: `${__dirname}/${out}_${n.replace(/\W/g, '-')}.png` }); }
  await b.close(); })();
