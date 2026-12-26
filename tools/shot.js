/* 把一道题（解析展开）拍成图片，用来亲眼检查。需要本机起着网站：python3 -m http.server 8123
   node tools/shot.js <试卷 id> <题号|大题 id> <输出.png> [phone|宽度，如 1920] [dark|paper]
   题号写网页上显示的，如 24(1)②；写大题 id（如 sec-writing）就拍整个大题。 */
const { chromium, devices } = require("playwright"), BASE = process.env.BASE || "http://127.0.0.1:8123", [, , id, num, out, ...opt] = process.argv;
(async () => {
  const b = await chromium.launch(), errs = [];
  const c = await b.newContext(opt.includes("phone") ? { ...devices["iPhone 13"] } : { viewport: { width: Number(opt.find((x) => /^\d{3,4}$/.test(x))) || 1360, height: 900 } }), p = await c.newPage();
  p.on("pageerror", (e) => errs.push(e.message)); p.on("response", (r) => r.status() >= 400 && errs.push(`${r.status()} ${r.url()}`));
  const theme = opt.includes("dark") ? "dark" : opt.includes("paper") ? "paper" : ""; if (theme) await p.addInitScript((t) => { const go = () => document.documentElement && document.documentElement.setAttribute("data-theme", t); go(); document.addEventListener("DOMContentLoaded", go); setTimeout(go, 1500); }, theme);
  await p.goto(`${BASE}/#/p/${id}`); await p.waitForSelector("[data-qcard-key]", { timeout: 20000 });
  const box = await p.evaluateHandle(({ num }) => {
    const cards = [...document.querySelectorAll("[data-qcard-key]")], pick = cards.filter((x) => { const k = x.dataset.qcardKey; return k === num || k.split("__").pop() === num || k.endsWith(num) && !/[0-9A-Za-z]/.test(k[k.length - num.length - 1]) || x.querySelector(".x-q-n").textContent.trim().replace(/\s/g, "") === num; });
    if (pick.length) { const k = pick[0].dataset.qcardKey, t = pick[0].querySelector("[data-toggle-q-ana]"); if (t && t.getAttribute("aria-expanded") === "false") t.click(); return k; }
    const s = document.getElementById(num) || document.querySelector(`[id$="${num}"]`); if (s) s.querySelectorAll('[data-toggle-q-ana][aria-expanded="false"]').forEach((t) => t.click()); return s ? "#" + s.id : null;
  }, { num });
  const k = await box.jsonValue(); if (!k) { console.log("没找到，这份试卷有：" + (await p.evaluate(() => [...document.querySelectorAll("[data-qcard-key]")].map((x) => x.dataset.qcardKey).join(" ")))); return b.close(); }
  await p.evaluate(() => document.querySelectorAll("body *").forEach((e) => { const s = getComputedStyle(e).position; if (s === "fixed" || s === "sticky") e.style.setProperty("position", "static", "important"); })); await p.waitForTimeout(2500); const el = k[0] === "#" ? p.locator(`[id="${k.slice(1)}"]`) : p.locator(`[data-qcard-key="${k}"]`).first(); await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(500); await el.screenshot({ path: out });
  console.log(k, "→", out, errs.length ? "页面报错：" + errs.join(" | ") : "页面没有报错"); await b.close();
})();
