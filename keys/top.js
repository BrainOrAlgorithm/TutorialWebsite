// node top.js <试卷> <宽> <输出> <起> <高>：整页截图中的一段
const { chromium } = require('playwright'); const [, , id, w, out, y0, h] = process.argv;
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +w, height: 900 } }); p.on('pageerror', (e) => console.log('ERR', e.message));
  await p.goto('http://127.0.0.1:8123/index.html'); await p.evaluate(async (i) => { await window.QuanchengExamEngine.openPaper(i); }, id); await p.waitForTimeout(1200);
  const H = await p.evaluate(() => document.documentElement.scrollHeight); console.log('页高', H);
  await p.screenshot({ path: `${__dirname}/${out}.png`, fullPage: true, clip: { x: 0, y: +y0, width: +w, height: Math.min(+h, H - y0) } }); await b.close(); })();
