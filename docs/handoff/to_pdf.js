/* 交接说明书.pdf：排成网页，用网站自己的字体，再由浏览器存成 PDF（需要本机 8123 端口开着网站） */
const fs = require("fs"), path = require("path"), { chromium } = require("playwright");
module.exports = async () => {
  const { B, inl, keyOf, OUT } = require("./build.js"), esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const I = (t) => inl(t).map((x) => { const s = x.c ? `<code>${esc(x.t)}</code>` : esc(x.t); return x.b ? `<b>${s}</b>` : s; }).join("");
  let h = 0; const toc = [], out = [];
  for (const b of B) {
    if (b.k === "h") { const id = "h" + ++h; if (b.n <= 2) toc.push([b.n, id, b.t]); out.push(`<h${b.n} id="${id}">${I(b.t)}</h${b.n}>`); }
    else if (b.k === "p") out.push(`<p>${I(b.t)}</p>`);
    else if (b.k === "quote") out.push(`<blockquote>${b.t.map((x) => `<p>${I(x)}</p>`).join("")}</blockquote>`);
    else if (b.k === "list") out.push(`<ul>${b.it.map((x) => `<li class="d${x.d}"><i>${x.no || "·"}</i><span>${I(x.t.replace(/^\[ \] /, "□ "))}</span></li>`).join("")}</ul>`);
    else if (b.k === "table") out.push(`<table><thead><tr>${b.r[0].map((c) => `<th>${I(c)}</th>`).join("")}</tr></thead><tbody>${b.r.slice(1).map((r) => `<tr>${r.map((c) => `<td>${I(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`);
    else if (b.k === "img") { const d = fs.readFileSync(path.join(OUT, "img", path.basename(b.f))), tall = d.readUInt32BE(20) > d.readUInt32BE(16); out.push(`<figure><img${tall ? ' class="tall"' : ""} src="data:image/png;base64,${fs.readFileSync(path.join(OUT, "img", path.basename(b.f))).toString("base64")}"><figcaption>${I(b.t)}</figcaption></figure>`); }
    else if (b.k === "code") out.push(`<div class="code">${b.t.map((l) => { const n = l.match(/^ */)[0].length, m = b.lang === "js" && keyOf(l); return `<div style="padding-left:${(n * 0.5 + 1.2).toFixed(1)}em;text-indent:-1.2em">${m ? esc(m[1].trimStart()) + `<b>${esc(m[2])}</b>` + esc(l.slice(m[1].length + m[2].length)) : esc(l.trimStart()) || "&nbsp;"}</div>`; }).join("")}</div>`);
  }
  const css = `@page{size:A4;margin:17mm 16mm 16mm}*{box-sizing:border-box;margin:0;padding:0}
body{font:10.5pt/1.72 "QC Inter","QC Punct","QC Sans","WenQuanYi Zen Hei",sans-serif;color:#1b2130;overflow-wrap:anywhere;line-break:strict;text-autospace:normal}
h1{font-size:19pt;line-height:1.35;font-weight:600;break-before:page;padding-bottom:7pt;border-bottom:2pt solid #1456c8;margin-bottom:12pt}h1:first-of-type{break-before:auto}
h2{font-size:14pt;line-height:1.4;font-weight:600;margin:18pt 0 7pt;color:#0f479f;break-after:avoid}h3{font-size:12pt;font-weight:600;margin:13pt 0 5pt;break-after:avoid}h4,h5,h6{font-size:10.5pt;font-weight:600;margin:10pt 0 4pt;break-after:avoid}
p{margin:5pt 0}b{font-weight:600}code{font:9pt/1.5 "JetBrains Mono","DejaVu Sans Mono","QC Inter","QC Punct","QC Sans","WenQuanYi Zen Hei",monospace;background:#eef1f6;border-radius:3px;padding:.5pt 3pt;box-decoration-break:clone;-webkit-box-decoration-break:clone}
ul{list-style:none;margin:5pt 0}li{display:flex;gap:6pt;margin:3pt 0}li>i{font-style:normal;flex:none;min-width:13pt;text-align:right;color:#1456c8;font-weight:600}li.d1{margin-left:20pt}li>span{min-width:0}
blockquote{margin:6pt 0;padding:6pt 12pt;border-left:3pt solid #0f7a55;background:#f3f9f6;border-radius:0 6px 6px 0}blockquote p{margin:2.5pt 0}
.code{margin:6pt 0 11pt;padding:8pt 10pt;background:#f6f8fb;border:.6pt solid #d3d8e1;border-radius:6px;font:8.6pt/1.62 "JetBrains Mono","DejaVu Sans Mono","QC Punct","QC Sans","WenQuanYi Zen Hei",monospace;box-decoration-break:clone;-webkit-box-decoration-break:clone}.code>div{white-space:pre-wrap}.code b{color:#1456c8;font-weight:600}
table{width:100%;border-collapse:collapse;margin:7pt 0 11pt;font-size:9.6pt;line-height:1.6}th,td{border:.6pt solid #d3d8e1;padding:4pt 7pt;text-align:left;vertical-align:top}th{background:#ecf2fd;font-weight:600}tr{break-inside:avoid}thead{display:table-header-group}
figure{margin:9pt 0 13pt;break-inside:avoid;text-align:center}figure img{max-width:100%;max-height:128mm;border:.6pt solid #d3d8e1;border-radius:6px}figure img.tall{max-height:178mm}figcaption{font-size:9.2pt;color:#475063;margin-top:4pt}
.cover{height:255mm;display:flex;flex-direction:column;justify-content:center;break-after:page}.cover h6{font-size:30pt;line-height:1.3;margin:0 0 10pt}.cover p{font-size:13pt;color:#475063}.toc{break-after:page}.toc h6{font-size:19pt;margin:0 0 10pt}.toc a{display:block;color:#1b2130;text-decoration:none;font-size:10.2pt;line-height:1.75;padding-left:18pt}.toc a.t1{font-weight:600;padding-left:0;margin-top:5pt;color:#0f479f}`;
  const html = `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8"><title>泉城题库 交接说明书</title><link rel="stylesheet" href="/assets/fonts/fonts.css"><style>${css}</style></head><body>
<div class="cover"><h6>泉城题库<br>交接说明书</h6><p>版面、数据、每一科每一种题型的做法和真实范例</p><p>2026 年 12 月 26 日</p></div><div class="toc"><h6>目录</h6>${toc.filter((x, i) => x[0] === 1 || i < toc.findIndex((y) => /^附录 A/.test(y[2]))).map(([n, id, t]) => `<a class="t${n}" href="#${id}">${I(t)}</a>`).join("")}</div>${out.join("\n")}</body></html>`;
  const b = await chromium.launch(), p = await b.newPage();
  await p.route("http://127.0.0.1:8123/handoff", (r) => r.fulfill({ contentType: "text/html; charset=utf-8", body: html })); await p.goto("http://127.0.0.1:8123/handoff", { waitUntil: "networkidle" }); await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: path.join(OUT, "交接说明书.pdf"), format: "A4", printBackground: true, preferCSSPageSize: true, outline: true, tagged: true, displayHeaderFooter: true, headerTemplate: "<span></span>", footerTemplate: `<div style="width:100%;text-align:center;font-size:8px;color:#6f7889"><span class="pageNumber"></span> / <span class="totalPages"></span></div>` });
  await b.close(); console.log("PDF", Math.round(fs.statSync(path.join(OUT, "交接说明书.pdf")).size / 1024), "KB");
};
