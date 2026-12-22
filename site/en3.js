// 打开指定大题的第 n 题精讲并截图：[[试卷, 第几个题目卡片(按大题 id), 序号, 宽, 名字]]
const { chromium } = require('playwright');
const O = '/tmp/claude-0/s/505180673132/scratchpad/site/w5/';
(async () => {
  const b = await chromium.launch();
  await Promise.all(JSON.parse(process.argv[2]).map(async ([id, sec, n, w, name]) => {
    const p = await b.newPage({ viewport: { width: w, height: w < 600 ? 1500 : 1300 } });
    p.on('pageerror', (e) => console.log('ERR', id, e.message));
    await p.goto('http://127.0.0.1:8123/index.html#/p/' + id);
    await p.waitForSelector('.x-q');
    const key = await p.evaluate(([s, k]) => { const c = document.querySelectorAll('.exam-section-card')[s].querySelectorAll('.x-q')[k]; c.querySelector('.x-q-f .x-link').click(); return c.id; }, [sec, n]);
    await p.waitForTimeout(700);
    await p.evaluate((k) => { const e = document.getElementById(k); window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 80); }, key);
    await p.waitForTimeout(400);
    await p.screenshot({ path: O + name + '.png' });
    console.log(name, await p.evaluate((k) => `${document.querySelectorAll('mark.en-m').length} 处标记 ${document.querySelectorAll('.pn').length} 个段号 ${document.getElementById(k).innerText.length} 字`, key));
  }));
  await b.close();
})();
