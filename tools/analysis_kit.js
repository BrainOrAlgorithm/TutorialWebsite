/* 写精讲用的两个小工具，目的是少看、看准。需要本机起着网站（默认 http://127.0.0.1:8123，可用环境变量 BASE 改）。
   node tools/analysis_kit.js pack   <试卷 id> <输出目录>   原卷整理成纯文字 exam.txt（客观题不附答案），配图按题号拼成 fig_*.png
   node tools/analysis_kit.js review <试卷 id> <输出目录>   原题和精讲逐题并排成 review.txt，精讲里的图解拼成 sol_*.png；最后加 text 只出文字 */
const fs = require("fs"), path = require("path"), vm = require("vm"), { chromium } = require("playwright");
const ROOT = path.join(__dirname, ".."), BASE = process.env.BASE || "http://127.0.0.1:8123", [, , mode, id, out] = process.argv;
fs.mkdirSync(out, { recursive: true });
const ctx = { window: { JINAN_PAPERS: [] }, console }; vm.createContext(ctx);
for (const f of [`papers/${id}.js`, mode === "review" && fs.existsSync(path.join(ROOT, `analysis/${id}.js`)) ? `analysis/${id}.js` : ""]) if (f) vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx);
const P = ctx.window.JINAN_PAPERS.find((p) => p.id === id), A = (ctx.window.QC_ANA || {})[id] || { q: Object.fromEntries(P.sections.flatMap((s) => (s.questions || []).map((q) => [`${s.id}|${q.num}`, q.solution]))) };
const txt = (t) => String([].concat(t || "").join("\n")).replace(/<br\s*\/?>/g, "\n").replace(/<svg[\s\S]*?<\/svg>/g, "[图]").replace(/<img[^>]*>/g, "[图]").replace(/<\/?(?!(?:u|sup|sub|kai)\b)[a-zA-Z][\w-]*(?:\s+[\w:-]+(?:="[^"]*")?)*\s*\/?>/g, "").replace(/&nbsp;/g, " ").replace(/[ \t]{3,}/g, "  ").replace(/_{4,}/g, "____").replace(/\n{2,}/g, "\n").trim();
const opt = (o, i) => (typeof o === "string" ? txt(o) : `${o.key || o.label || o.letter || "ABCDEFGH"[i]}. ${txt(o.text || o.content || o.value || o.body || "")}`);
const nums = {}; P.sections.forEach((s) => (s.questions || []).forEach((q) => { nums[q.num] = (nums[q.num] || 0) + 1; }));
const keyOf = (s, q) => (nums[q.num] > 1 ? `${s.id}|${q.num}` : String(q.num));
const hard = (q) => (q.options || []).length || (String(q.answer || "").length <= 40 && q.mode !== "draw" && q.mode !== "self");

// 把页面里的图按题号贴在一起，超过一张的高度就换下一张
async function sheets(sel, name, width) {
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1200, height: 900 } })).newPage();
  await p.goto(`${BASE}/index.html`);
  await p.evaluate(async (i) => { const m = window.QCData.index.papers.find((x) => x.id === i); if (m && !m.ana) m.ana = String(Date.now()); await window.QuanchengExamEngine.openPaper(i); const t = document.querySelector("[data-toggle-all-ana]"); if (t) t.click(); }, id);
  await p.waitForTimeout(600);
  const n = await p.evaluate(async ([s, W]) => {
    const box = document.createElement("div"); box.style.cssText = `width:${W}px;display:flex;flex-wrap:wrap;gap:10px;align-items:flex-start;background:#fff;padding:6px`;
    document.querySelectorAll(s).forEach((e) => {
      const q = e.closest(".x-q"), o = e.closest(".x-opt"), sec = e.closest("[id^=sec_]");
      const c = document.createElement("div"); c.className = "cell"; c.style.cssText = "border:1px solid #bbb;padding:4px 6px;background:#fff";
      c.innerHTML = `<div style="font:700 17px sans-serif;color:#c00">${q ? "第" + (q.innerText.trim().match(/^[\d()（）①-⑳]+/) || ["?"])[0] + "题" : "大题 " + (sec ? sec.id : "")}${o ? " " + (o.innerText.trim()[0] || "") : ""}</div>`;
      const k = e.cloneNode(true); k.querySelectorAll("button").forEach((x) => x.remove()); k.querySelectorAll("img").forEach((x) => { x.loading = "eager"; });
      const r = e.getBoundingClientRect(); k.style.cssText = `width:${Math.max(150, Math.min(560, Math.round(r.width)))}px;margin:0;float:none;max-width:none`; c.append(k); box.append(c);
    });
    document.body.innerHTML = ""; document.body.style.cssText = "margin:0;background:#fff"; document.body.append(box);
    for (const x of box.querySelectorAll("img")) for (let t = 0; t < 4; t++) { try { await x.decode(); if (x.naturalWidth) break; } catch { const u = x.src; x.removeAttribute("src"); await new Promise((r) => setTimeout(r, 300)); x.src = u; } if (t === 3) x.alt = "图没有加载出来"; }
    const lost = [...box.querySelectorAll("img")].filter((x) => !x.naturalWidth).map((x) => x.closest(".cell").firstChild.textContent + " " + x.getAttribute("src"));
    return { n: box.children.length, lost };
  }, [sel, width]);
  if (n.lost.length) console.log("⚠ 这些图没有加载出来：\n  " + n.lost.join("\n  "));
  await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))); await p.waitForTimeout(900);
  const rows = await p.evaluate(() => { const m = {}; document.querySelectorAll(".cell").forEach((c) => { const t = c.offsetTop; m[t] = Math.max(m[t] || 0, t + c.offsetHeight); }); return Object.entries(m).map(([a, z]) => [+a, z]).sort((x, y) => x[0] - y[0]); });
  const files = []; let from = 0, end = 0;
  const cut = async () => { if (end <= from) return; const f = path.join(out, `${name}_${files.length + 1}.png`); await p.screenshot({ path: f, fullPage: true, clip: { x: 0, y: from, width: width + 14, height: end - from + 6 } }); files.push(f); };
  for (const [t, z] of rows) { if (z - from > 1500 && end > from) { await cut(); from = t - 4; } end = z; }
  await cut();
  // 图解里的文字：互相重叠、超出画布
  const bad = await p.evaluate(() => { const r = []; document.querySelectorAll(".cell").forEach((c) => c.querySelectorAll("svg").forEach((v) => { const V = v.getBoundingClientRect(), T = [...v.querySelectorAll("text")].map((t) => [t.textContent, t.getBoundingClientRect()]).filter((x) => x[0].trim()); T.forEach(([a, x], i) => { if (x.left < V.left - 2 || x.right > V.right + 2 || x.top < V.top - 3 || x.bottom > V.bottom + 3) r.push(`${c.firstChild.textContent} 文字“${a}”超出画布`); T.slice(i + 1).forEach(([b, y]) => { const w = Math.min(x.right, y.right) - Math.max(x.left, y.left), h = Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top); if (w > 3 && h > 5) r.push(`${c.firstChild.textContent} 文字“${a}”与“${b}”重叠`); }); }); })); return r; });
  await b.close(); return { n: n.n, files, bad };
}
(async () => {
  const L = [];
  if (mode === "pack") {
    L.push(`${P.title}　${P.subject}　键的写法见每题开头【】，照抄。题后没有“参考答案”的是客观题，请自己做出来，写完用 check_analysis.js 与官方答案比对。`);
    P.sections.forEach((s) => {
      L.push(`\n==== 大题 id=${s.id} ${txt(s.title)}`); if (s.instruction) L.push(txt(s.instruction)); if (s.passage) L.push(`〔选文〕\n${txt(s.passage)}`); if (s.optionBank) L.push(txt(s.optionBank));
      (s.questions || []).forEach((q) => {
        L.push(`【${keyOf(s, q)}】${txt(q.stem)}`); if ((q.options || []).length) L.push(q.options.map(opt).join("\n"));
        if (!hard(q)) L.push(`  参考答案：${txt(q.answer)}${/语文/.test(P.subject) && /分[)）]|给分|评分/.test(q.analysis || "") ? `\n  旧解析里的评分线索（不一定对）：${txt(q.analysis).slice(0, 380)}` : ""}`);
      });
    });
    const r = await sheets("#examWorkspace .x-fig:not(.x-ansfig .x-fig):not(.x-ana .x-fig), #examWorkspace .x-opt .x-opt-v, #examWorkspace .x-opt img", "fig", 1400);
    fs.writeFileSync(path.join(out, "exam.txt"), L.join("\n")); console.log(`exam.txt ${L.join("\n").length} 字；配图 ${r.n} 张，拼成 ${r.files.join(" ") || "0 张"}`);
  } else {
    const kn = (k) => (k || []).map((x) => `${x.name}｜${x.content}`).join("\n　　");
    P.sections.forEach((s) => {
      L.push(`\n==== ${s.id} ${txt(s.title)}`); if (s.passage) L.push(`〔选文〕\n${txt(s.passage)}`);
      (s.questions || []).forEach((q) => {
        const x = A.q[`${s.id}|${q.num}`] || A.q[keyOf(s, q)] || {}; L.push(`【${keyOf(s, q)}】${txt(q.stem)}`); if ((q.options || []).length) L.push(q.options.map(opt).join("\n"));
        L.push(`官方答案：${txt(q.answer)}`, `▶答案：${x.answer}`, `　知识点：${kn(x.knowledge)}`); (x.keys || []).forEach((k) => L.push(`　读题：${k.goal ? "〔问〕" : ""}${k.q}${k.src ? `（${k.src}）` : ""} → ${k.m}${(k.at || []).length ? `　@${JSON.stringify(k.at)}` : ""}`)); if (x.idea) L.push(`　思路：${x.idea}`);
        (x.options || []).forEach((o) => L.push(`　${o.key}${o.correct ? "✓" : "✗"} ${o.reason}`)); (x.steps || []).forEach((t, i) => L.push(`　步${i + 1} ${t.title}：${[].concat(t.work || []).join(" ‖ ")}${t.why ? `〔依据〕${t.why}` : ""}`));
        [["关键一步", x.crux], ["结果", x.end && x.end.join(" ")], ["检验", x.check], ["评分", x.scoring], ["易错", x.pitfalls], ["方法", x.summary], ["题目说明", x.stemIssue]].forEach(([k, v]) => { if (v && v.length) L.push(`　${k}：${[].concat(v).join(" ‖ ")}`); });
        (x.figures || []).forEach((f) => L.push(`　图解：${f.caption || ""}；${(f.legend || []).map((g) => g.label).join("；")}`));
      });
      const z = (A.s || {})[s.id]; if (!z) return;
      (z.translation || []).forEach((t) => L.push(`　译 ${t.en}\n　　→ ${t.zh}${(t.words || []).length ? `〔${t.words.map((w) => `${w.w}：${w.zh}`).join("；")}〕` : ""}`));
      if (z.essay) L.push(`\n范文《${z.essay.title}》`, ...z.essay.paras.map(([t, n], i) => `${i + 1}. ${t}\n　　〔点评〕${n || ""}`)); if (z.writingGuide) L.push(`写作指导：${JSON.stringify(z.writingGuide, null, 1).replace(/[{}[\]"]/g, "").replace(/\n\s*,?\s*\n/g, "\n")}`);
    });
    fs.writeFileSync(path.join(out, "review.txt"), L.join("\n")); if (process.argv[5] === "text") return console.log(`review.txt ${L.join("\n").length} 字`);
    const r = await sheets("#examWorkspace .ms-fig-svg", "sol", 1400);
    console.log(`review.txt ${L.join("\n").length} 字；图解 ${r.n} 张，拼成 ${r.files.join(" ") || "0 张"}`); r.bad.forEach((x) => console.log("  图解疑点", x));
  }
})();
