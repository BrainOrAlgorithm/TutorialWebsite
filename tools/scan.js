/* 打开试卷，把所有解析展开，找页面报错、加载失败的文件，和没有排好版的文字（$ 公式原文、** 、X_1、undefined、横向溢出）。
   node tools/scan.js <试卷 id …>    需要本机起着网站：python3 -m http.server 8123 */
const { chromium } = require("playwright"), BASE = process.env.BASE || "http://127.0.0.1:8123", ids = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(); let i = 0;
  await Promise.all([0, 1, 2, 3].map(async () => {
    while (i < ids.length) {
      const id = ids[i++], c = await b.newContext({ viewport: { width: 1200, height: 900 } }), p = await c.newPage(), er = [];
      p.on("pageerror", (e) => er.push(e.message)); p.on("response", (r) => r.status() >= 400 && er.push(`${r.status()} ${r.url()}`));
      try { await p.goto(`${BASE}/#/p/${id}`); await p.waitForSelector("[data-toggle-q-ana]", { timeout: 20000 }); } catch (e) { console.log("✗", id, "打不开", er.join(" | ")); await c.close(); continue; }
      const n = await p.evaluate(async () => { let n = 0; for (let k = 0; k < 400; k++) { const t = document.querySelector('[data-toggle-q-ana][aria-expanded="false"]'); if (!t) break; t.click(); n++; if (n % 8 === 0) await new Promise((r) => setTimeout(r, 40)); } return n; });
      await p.waitForTimeout(2500);
      const raw = await p.evaluate(() => {
        const w = document.createTreeWalker(document.body, 4), a = []; let n;
        while ((n = w.nextNode())) { if (n.parentElement.closest("script,style,.katex,.mx,svg")) continue; const m = n.data.match(/.{0,10}(?:\$[^$]{1,40}\$|\*\*|\\(?:d?frac|sqrt|angle|text)|[A-Za-zρηλΩ]_[A-Za-z0-9\u4e00-\u9fff]|undefined|\[object|NaN).{0,10}/g); if (m) a.push(...m); }
        if (document.documentElement.scrollWidth > innerWidth + 1) a.push("页面横向溢出"); return a;
      });
      console.log(er.length || raw.length ? "✗" : "✓", id, `展开 ${n} 题`, er.length ? "报错：" + [...new Set(er)].slice(0, 4).join(" | ") : "", raw.length ? "没排好：" + [...new Set(raw)].slice(0, 6).join(" | ") : ""); await c.close();
    }
  })); await b.close();
})();
