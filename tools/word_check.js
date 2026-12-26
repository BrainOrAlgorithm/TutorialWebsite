/* 像学生一样在网页上点“下载 Word”，存下来检查。需要本机起着网站：python3 -m http.server 8123
   node tools/word_check.js <试卷 id> <输出.docx> [full|blank]    full 原题＋精讲（默认），blank 空白卷
   再用 LibreOffice 转成 PDF 看版面：soffice --headless --convert-to pdf <输出.docx> */
process.env.LANG = process.env.LC_ALL = "C.UTF-8"; // 不然中文文件名会变成 download
const { chromium } = require("playwright"), fs = require("fs"), BASE = process.env.BASE || "http://127.0.0.1:8123", [, , id, out, mode = "full"] = process.argv;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 900 }, acceptDownloads: true }); p.on("pageerror", (e) => console.log("页面报错：", e.message));
  await p.goto(`${BASE}/#/p/${id}`); await p.waitForSelector("[data-open-export]:visible", { timeout: 20000 }); await p.waitForTimeout(1500); await p.locator("[data-open-export]:visible").first().click();
  const m = p.locator(`#exportModal [data-export-mode=${mode}]`); await m.waitFor(); const [d] = await Promise.all([p.waitForEvent("download", { timeout: 90000 }), m.click()]); await d.saveAs(out);
  console.log("文件名：", d.suggestedFilename(), "大小：", Math.round(fs.statSync(out).size / 1024), "KB"); await b.close();
})();
