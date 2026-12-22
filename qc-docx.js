/* 把试卷内容做成真正的 .docx（Word、WPS、手机都能打开）：配图放进文件里，公式用 Word 自己的公式格式。
 * 用法：QCDocx.save(html, 文件名)。html 用页面同一套渲染结果，只认下面 CLS 里的类名和常见标签：
 *   .pic（data-w 为显示宽度，内容是 <svg> 或 <img>）、[data-tex]（公式）、.opts（data-cols 每行几个选项）、.grid（作文格，data-rows） */
(function () {
  "use strict";
  const esc = (s) => String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const PW = 9640, INK = "1F2937";          // 正文宽度（A4 减去左右页边距，单位 1/20 磅）
  const KAI = "楷体", HEI = "黑体", SONG = "宋体", FANG = "仿宋";

  // ---------- 文字的样子 ----------
  const TAG = { STRONG: { b: 1 }, B: { b: 1 }, TH: { b: 1 }, EM: { i: 1 }, I: { i: 1 }, VAR: { i: 1 }, U: { u: "single" }, SUB: { va: "subscript" }, SUP: { va: "superscript" }, MARK: { shd: "FFF0B8" } };
  const SPAN = { "qc-dot": { em: "dot" }, "qc-wavy": { u: "wave" }, "qc-udouble": { u: "double" }, "qc-kai": { f: KAI }, "qc-song": { f: SONG }, "qc-hei": { f: HEI, b: 1 }, "qc-fang": { f: FANG }, "qc-qbox": { box: 1 }, "ms-pick": { b: 1, c: "15803D" }, "alt-ans-note": { c: "64748B" }, "en-gl": { c: "64748B" }, "en-ar": { i: 0, c: "1D4ED8" }, kn: { i: 0, b: 1, c: "1D4ED8" }, kg: { shd: "", u: "single" }, ke: { shd: "", b: 1, c: "047857" }, "ms-crux": { b: 1, c: "C2410C" }, "ms-src": { c: "64748B" }, "en-ty": { b: 1, c: "1D4ED8" }, c1: { shd: "FFE7A3" }, c2: { shd: "CFE4FF" }, c3: { shd: "FFD9DD" }, c4: { shd: "E3D8FB" }, c5: { shd: "FFD8B3" }, c6: { shd: "C4ECEC" }, l1: { u: "single", uc: "E0A800" }, l2: { u: "single", uc: "3F7FDB" }, l3: { u: "single", uc: "E0667F" }, l4: { u: "single", uc: "8D68DD" }, l5: { u: "single", uc: "E58A3A" }, l6: { u: "single", uc: "2FA3A3" }, "en-fill": { b: 1, u: "single", c: "047857" }, "ev-n": { b: 1, c: "92400E", va: "superscript" }, big: { b: 1, sz: 22 }, lab: { b: 1, c: "1D4ED8" }, ans: { b: 1, c: "047857" }, bad: { c: "B91C1C" }, dim: { c: "64748B" }, tag: { c: "92400E" }, "wg-wrong": { c: "B91C1C" }, "wg-right": { c: "047857" } };
  const rPr = (r) => `<w:rPr>${r.f ? `<w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="${r.f}"/>` : ""}${r.b ? "<w:b/>" : ""}${r.i ? "<w:i/>" : ""}${r.c ? `<w:color w:val="${r.c}"/>` : ""}${r.sz ? `<w:sz w:val="${r.sz}"/><w:szCs w:val="${r.sz}"/>` : ""}${r.hl ? `<w:highlight w:val="${r.hl}"/>` : ""}${r.u ? `<w:u w:val="${r.u}"${r.uc ? ` w:color="${r.uc}"` : ""}/>` : ""}${r.box ? '<w:bdr w:val="single" w:sz="4" w:space="0" w:color="auto"/>' : ""}${r.shd ? `<w:shd w:val="clear" w:color="auto" w:fill="${r.shd}"/>` : ""}${r.va ? `<w:vertAlign w:val="${r.va}"/>` : ""}${r.em ? `<w:em w:val="${r.em}"/>` : ""}</w:rPr>`;
  const run = (t, r) => (t ? ((t = t.replace(/ʼ/g, "’").replace(/（[ \u3000]+）/g, "（\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0）")), `<w:r>${rPr(r)}<w:t xml:space="preserve">${esc(t)}</w:t></w:r>`) : "");

  // ---------- 段落的样子 ----------
  const border = (k, c, sz, sp) => `<w:${k} w:val="single" w:sz="${sz || 6}" w:space="${sp === undefined ? 4 : sp}" w:color="${c}"/>`;
  const pPr = (p) => `<w:pPr>${p.keep ? "<w:keepNext/>" : ""}${p.bd ? `<w:pBdr>${p.bd}</w:pBdr>` : ""}${p.shd ? `<w:shd w:val="clear" w:color="auto" w:fill="${p.shd}"/>` : ""}${p.tabs ? `<w:tabs>${p.tabs.map((x) => `<w:tab w:val="left" w:pos="${x}"/>`).join("")}</w:tabs>` : ""}<w:spacing w:before="${p.sb || 0}" w:after="${p.sa || 0}" w:line="${p.line || 320}" w:lineRule="${p.exact ? "exact" : "auto"}"/>${p.ind || p.hang ? `<w:ind w:left="${(p.ind || 0) + (p.hang || 0)}"${p.hang ? ` w:hanging="${p.hang}"` : ""}/>` : ""}${p.jc ? `<w:jc w:val="${p.jc}"/>` : ""}</w:pPr>`;
  const para = (runs, p) => `<w:p>${pPr(p)}${runs}</w:p>`;
  const boxed = (c) => ["top", "left", "bottom", "right"].map((k) => border(k, c, 6, 5)).join("");
  // 类名 → [段落, 文字]
  const CLS = {
    "secret-mark": [{}, { c: "64748B", sz: 18 }], "sub-meta": [{ jc: "center" }, { c: "475569", sz: 19 }], "student-line": [{ jc: "center", sb: 60, sa: 160, bd: border("bottom", INK, 10, 6) }, {}],
    "sec-block": [{}, {}], inst: [{ sa: 60, keep: 1 }, { c: "475569", sz: 20 }], passage: [{ sa: 40 }, {}], "opt-bank": [{ bd: boxed("94A3B8"), sb: 60, sa: 60 }, {}], "q-item": [{}, {}], "q-stem": [{ sb: 100 }, {}],
    "ans-block": [{ line: 300 }, { sz: 20 }], "ans-title": [{}, { b: 1, c: "047857" }], sub: [{ ind: 480 }, {}], wline: [{ bd: border("bottom", "94A3B8", 4, 1) + border("between", "94A3B8", 4, 1), line: 500, exact: 1 }, {}],
    "trans-doc-box": [{ line: 300 }, { sz: 20 }], "trans-doc-title": [{ sb: 60 }, { b: 1, c: "1D4ED8" }], "trans-zh": [{}, { c: "475569" }], "trans-words": [{ sa: 60 }, { c: "92400E", sz: 18 }],
    "guide-box": [{ line: 310 }, { sz: 20 }], "handout-doc-box": [{ line: 300 }, { sz: 20 }], "handout-doc-title": [{ sb: 60 }, { b: 1, c: "92400E" }],
    "qc-box": [{ bd: boxed(INK), sb: 60, sa: 60 }, { f: KAI }], "qc-dbox": [{ bd: boxed("64748B"), sb: 60, sa: 60 }, { f: KAI }], "qc-center": [{ jc: "center" }, {}], "qc-right": [{ jc: "right" }, { sz: 19 }], "qc-note": [{ line: 290 }, { f: FANG, sz: 19 }], "footer-note": [{ jc: "center", sb: 200 }, { c: "94A3B8", sz: 17 }], kai: [{}, { f: KAI }], row: [{ hang: 980 }, {}], cont: [{ hang: 0, ind: 980 }, {}], ev: [{ hang: 0, ind: 980, sb: 20 }, { sz: 21 }], evz: [{ hang: 0, ind: 980, sa: 70 }, { c: "475569" }], optc: [{ hang: 0, ind: 1420 }, {}], so: [{ hang: 0, ind: 980 }, { b: 1 }], opt: [{ hang: 1420, tabs: [980] }, {}], work: [{ ind: 1180 }, {}], quote: [{ ind: 300 }, { f: KAI }], note: [{ ind: 300 }, { c: "475569" }], pt: [{ jc: "center", sb: 80, sa: 60 }, { f: HEI, b: 1, sz: 24 }], "wg-sub": [{ sb: 80, keep: 1 }, { b: 1 }], "doc-tag": [{ jc: "center", sa: 100 }, { b: 1, c: "047857", sz: 20 }], "trans-gram": [{}, { c: "6D28D9", sz: 18 }], essay: [{ line: 340 }, { f: KAI, sz: 21 }], blank: [{ line: 480 }, {}]
  };
  // 左边带一条色线的整块（解析、翻译、讲义）：[线的颜色, 底色]
  const PANEL = { "ans-block": ["059669", "F1F8F5"], "trans-doc-box": ["2563EB", "F3F7FD"], "handout-doc-box": ["D97706", "FDF8F0"], "guide-box": ["2563EB", ""] };
  const TAGP = { H1: [{ jc: "center", sa: 60 }, { f: HEI, b: 1, sz: 32 }], H2: [{ sb: 240, sa: 80, keep: 1 }, { f: HEI, b: 1, sz: 24 }], H3: [{ sb: 100, keep: 1 }, { f: HEI, b: 1, sz: 21 }], LI: [{ ind: 200, hang: 200 }, {}] };

  // ---------- 公式：KaTeX → MathML → Word 公式 ----------
  let SZ = 21;
  const mt = (t, plain) => (t ? `<m:r><m:rPr>${plain === "text" ? "<m:nor/>" : plain ? '<m:sty m:val="p"/>' : ""}</m:rPr><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math" w:eastAsia="${SONG}"/><w:sz w:val="${SZ}"/><w:szCs w:val="${SZ}"/></w:rPr><m:t xml:space="preserve">${esc(t)}</m:t></m:r>` : "");
  function omml(n) {
    if (n.nodeType === 3) return "";
    const K = [...n.children], all = () => seq(K), t = n.textContent.replace(/[\u2061-\u2064\u200b]/g, ""), e = (x) => `<m:e>${x ? omml(x) : ""}</m:e>`, part = (k, x) => `<m:${k}>${omml(x)}</m:${k}>`;
    switch (n.localName) {
      case "annotation": case "mphantom": return "";
      case "mi": return mt(t, n.getAttribute("mathvariant") === "normal" && !/^[\u0370-\u03ff∞]$/.test(t) || t.length > 1 || /[\u4e00-\u9fff]/.test(t) ? "text" : /^[\u0370-\u03ff∞]$/.test(t));
      case "mtext": return mt(t.replace(/\u00a0/g, " "), "text");
      case "mn": case "mo": return mt(t.replace(/\u00a0/g, " ").replace(/∣/g, "|"), true);
      case "mspace": return parseFloat(n.getAttribute("width")) > 0.2 ? mt(" ", true) : "";
      case "mfrac": return `<m:f>${part("num", K[0])}${part("den", K[1])}</m:f>`;
      case "msup": if (/^[∘°]$/.test(K[1].textContent.trim())) return omml(K[0]) + mt("°", true); return `<m:sSup>${e(K[0])}${part("sup", K[1])}</m:sSup>`;
      case "msub": return `<m:sSub>${e(K[0])}${part("sub", K[1])}</m:sSub>`;
      case "msubsup": return `<m:sSubSup>${e(K[0])}${part("sub", K[1])}${part("sup", K[2])}</m:sSubSup>`;
      case "msqrt": return `<m:rad><m:radPr><m:degHide m:val="1"/></m:radPr><m:deg/><m:e>${all()}</m:e></m:rad>`;
      case "mroot": return `<m:rad>${part("deg", K[1])}${e(K[0])}</m:rad>`;
      case "mover": return /^[‾¯_―]$/.test(K[1].textContent.trim()) ? `<m:bar><m:barPr><m:pos m:val="top"/></m:barPr>${e(K[0])}</m:bar>` : `<m:limUpp>${e(K[0])}${part("lim", K[1])}</m:limUpp>`;
      case "munder": return `<m:limLow>${e(K[0])}${part("lim", K[1])}</m:limLow>`;
      case "mtable": { const rows = K.map((r) => [...r.children]), c = Math.max(...rows.map((r) => r.length)); return `<m:m><m:mPr><m:mcs><m:mc><m:mcPr><m:count m:val="${c}"/><m:mcJc m:val="left"/></m:mcPr></m:mc></m:mcs></m:mPr>${rows.map((r) => `<m:mr>${r.map((x) => `<m:e>${seq([...x.children])}</m:e>`).join("")}</m:mr>`).join("")}</m:m>`; }
      default: return all();
    }
  }
  const bar = (x) => x.localName === "mo" && /^[|∣]$/.test(x.textContent.trim());
  const seq = (K) => { let o = ""; for (let i = 0; i < K.length; i++) { if (bar(K[i])) { const j = K.findIndex((x, k) => k > i + 1 && bar(x)); if (j > 0) { o += `<m:d><m:dPr><m:begChr m:val="|"/><m:endChr m:val="|"/></m:dPr><m:e>${seq(K.slice(i + 1, j))}</m:e></m:d>`; i = j; continue; } } if (K[i].localName === "mo" && K[i].textContent.trim() === "{" && K[i + 1] && /mtable/.test(K[i + 1].outerHTML.slice(0, 40))) { o += `<m:d><m:dPr><m:begChr m:val="{"/><m:endChr m:val=""/></m:dPr><m:e>${omml(K[i + 1])}</m:e></m:d>`; i++; } else o += omml(K[i]); } return o; };
  function formula(tex) {
    try {
      const h = window.katex.renderToString(tex, { output: "mathml", throwOnError: true, strict: "ignore", macros: { "\\cong": "\\mathrel{\\text{≌}}", "\\sim": "\\mathrel{\\text{∽}}" } });
      const d = new DOMParser().parseFromString(h, "text/html").querySelector("math");
      const body = d.querySelector("mrow") ? d.querySelector("mrow").textContent.replace(/[\s\u200b\u2061-\u2064]/g, "") : "";
      if (/^[=≠≈<>≤≥+−×÷±·]$/.test(body)) return run(body, {}); // 只有一个运算符（夹在汉字中间）：当普通文字写
      const edge = (re) => (re.test(body) ? mt("\u200b", "text") : ""), tail = edge(/[=≠≈<>≤≥+−×÷±·]$/);
      const lead = edge(/^[=≠≈<>≤≥×÷·]/); // 以运算符开头或结尾的一行：垫一个零宽字符，别的软件打开也不会把等号认成别的符号
      return `<m:oMath>${lead}${omml(d)}${tail}</m:oMath>`;
    } catch { return run(tex, {}); }
  }

  // 公式在标了颜色的词句里，底色和字色跟着走
  const tint = (x, r) => (r.shd || r.c === "047857" ? x.replace(/(<w:rFonts w:ascii="Cambria Math"[^>]*\/>)(<w:sz [^>]*\/><w:szCs [^>]*\/>)/g, `$1${r.c ? `<w:color w:val="${r.c}"/>` : ""}$2${r.shd ? `<w:shd w:val="clear" w:color="auto" w:fill="${r.shd}"/>` : ""}`) : x);

  // ---------- 图片 ----------
  const toURL = (b) => new Promise((r) => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); });
  const load = (src) => new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = j; i.src = src; });
  const seen = new Map();
  async function picture(el, st) {
    const w = +el.dataset.w || 260, key = el.innerHTML;
    if (!seen.has(key)) seen.set(key, (async () => {
      let src, W, H; const im = el.querySelector("img"), sv = el.querySelector("svg");
      if (sv) {
        for (const x of sv.querySelectorAll("image")) { const u = x.getAttribute("href") || x.getAttribute("xlink:href"); if (u && !u.startsWith("data:")) x.setAttribute("href", await toURL(await (await fetch(u)).blob())); }
        const vb = (sv.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number); W = vb[2] || parseFloat(sv.getAttribute("width")) || 360; H = vb[3] || parseFloat(sv.getAttribute("height")) || 230;
        sv.setAttribute("xmlns", "http://www.w3.org/2000/svg"); sv.setAttribute("width", W); sv.setAttribute("height", H);
        src = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(sv)], { type: "image/svg+xml" }));
      } else src = im.getAttribute("src");
      const i = await load(src); if (!sv) { W = i.naturalWidth; H = i.naturalHeight; }
      const s = Math.min(sv ? 9 : 1, (w * 2.6) / W), c = document.createElement("canvas"); c.width = Math.max(1, Math.round(W * s)); c.height = Math.max(1, Math.round(H * s));
      const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = "high"; x.drawImage(i, 0, 0, c.width, c.height); if (sv) URL.revokeObjectURL(src);
      const blob = (t, q) => new Promise((r) => c.toBlob(r, t, q)), png = await blob("image/png"), jpg = await blob("image/jpeg", 0.9), b = !sv && jpg.size < png.size * 0.6 ? jpg : png;
      st.media.push({ name: `image${st.media.length + 1}.${b === jpg ? "jpg" : "png"}`, data: new Uint8Array(await b.arrayBuffer()) });
      return { id: `rImg${st.media.length}`, r: H / W };
    })());
    const p = await seen.get(key), h0 = w * p.r, k = h0 > 620 ? 620 / h0 : 1, cx = Math.round(w * k * 9525), cy = Math.round(h0 * k * 9525), n = ++st.pic;
    return `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${n}" name="图${n}"/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="${n}" name="图${n}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="${p.id}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
  }

  // ---------- 网页内容 → 段落、表格 ----------
  const BLOCK = /^(P|DIV|TABLE|UL|OL|LI|H1|H2|H3|SECTION|HR)$/;
  async function inline(n, r, st) {
    if (n.nodeType === 3) return run(n.data.replace(/[\n\r]+/g, ""), r);
    if (n.nodeType !== 1) return "";
    SZ = r.sz || 21;
    if (n.dataset && n.dataset.tex !== undefined) return tint(formula(n.dataset.tex), r);
    if (n.classList.contains("fr")) return tint(`<m:oMath><m:f><m:num>${mt(n.children[0].textContent, true)}</m:num><m:den>${mt(n.children[1].textContent, true)}</m:den></m:f></m:oMath>`, r);
    if (n.classList.contains("tab")) return "<w:r><w:tab/></w:r>";
    if (n.classList.contains("pic")) { try { return await picture(n, st); } catch { return run("（配图没有加载出来）", { c: "B91C1C" }); } }
    let q = { ...r, ...(TAG[n.tagName] || {}) }; if (n.dataset.p) q.shd = "FFF8E1"; if (n.dataset.c && /^[0-9a-f]{6}$/i.test(n.dataset.c)) q.c = n.dataset.c; if (n.classList.contains("en-fill")) q.shd = ""; n.classList.forEach((c) => { if (SPAN[c]) q = { ...q, ...SPAN[c] }; });
    let o = ""; for (const c of n.childNodes) o += await inline(c, q, st); return o;
  }
  async function blocks(el, p, r, st) {
    const out = []; let runs = "", any = false, first = true;
    const flush = (force) => { if (runs || force) { out.push(para(runs, runs ? (first ? p : { ...p, sb: 0, ind: (p.ind || 0) + (p.hang || 0), hang: 0 }) : { ...p, sb: 0, line: 160 })); first = false; } runs = ""; any = false; };
    const walk = async (n, rr) => {
      if (n.nodeType === 3) { const t = n.data.replace(/[\n\r]+\s*/g, ""); if (t.trim() || (any && t)) { runs += run(t, rr); any = true; } return; }
      if (n.nodeType !== 1) return;
      if (n.tagName === "BR") return flush(true);
      if (n.tagName === "HR") return;
      if (!BLOCK.test(n.tagName)) {
        if (n.querySelector("p,div,table,ul,br") && !n.classList.contains("pic") && n.dataset.tex === undefined) { let q = { ...rr, ...(TAG[n.tagName] || {}) }; n.classList.forEach((c) => { if (SPAN[c]) q = { ...q, ...SPAN[c] }; }); for (const c of n.childNodes) await walk(c, q); return; }
        runs += await inline(n, rr, st); any = true; return;
      }
      flush();
      if (n.classList.contains("opts")) return void out.push(await options(n, p, rr, st));
      if (n.classList.contains("grid")) return void out.push(grid(+n.dataset.rows || 30));
      if (n.tagName === "TABLE") return void out.push(await table(n, p, rr, st));
      let P = { ...p, sb: 0, sa: p.bd ? 0 : p.sa }, R = { ...rr }; const use = (d) => { if (d) { P = { ...P, ...d[0], ind: (p.ind || 0) + (d[0].ind || 0) }; R = { ...R, ...d[1] }; } };
      use(TAGP[n.tagName]); n.classList.forEach((c) => use(CLS[c])); if (n.dataset.jc) P.jc = n.dataset.jc;
      if (n.dataset.keep) P.keep = 1;
      const inner = await blocks(n, P, R, st), box = [...n.classList].map((c) => PANEL[c]).find(Boolean);
      if (box && inner) return void out.push(panel(inner, box));
      out.push(inner || (n.tagName === "P" ? para("", P) : "")); first = false;
    };
    for (const c of [...el.childNodes]) await walk(c, r);
    flush(); return out.join("");
  }
  // 把网页里精讲、作文指导的结构改写成一行一段：左边是标签，右边是内容
  const mkDim = (root, t) => { const x = root.ownerDocument.createElement("span"); x.className = "dim"; x.textContent = t; return x; };
  function simplify(root) {
    root.querySelectorAll(".en-ansx").forEach((x) => { x.prepend("　"); const z = x.querySelector(".en-gl"); if (z) z.before("　"); });
    root.querySelectorAll(".en-ty").forEach((x) => x.after("　"));
    root.querySelectorAll(".en-pr").forEach((p) => { p.querySelectorAll("small").forEach((x) => x.replaceWith(mkDim(root, `（${x.textContent}）`))); const b = p.querySelector(":scope > b"); if (b) { b.before("  "); b.after("  "); } });
    root.querySelectorAll(".st-also small, .st-mine > span").forEach((x) => x.before("　"));
    root.querySelectorAll(".x-ana .tr-word").forEach((w) => { w.querySelectorAll(":scope > b, :scope > i").forEach((x) => x.after(" ")); if (w.nextElementSibling) w.after("　　"); });
    root.querySelectorAll(".passage mark").forEach((x) => { x.dataset.p = "1"; });
    const D = root.ownerDocument, all = (q, e) => [...(e || root).querySelectorAll(q)], mk = (h, c, tag) => { const x = D.createElement(tag || "p"); if (c) x.className = c; x.innerHTML = h; return x; }, TAB = '<i class="tab"></i>';
    all("figure").forEach((f) => { const g = f.querySelector(".x-fig-in, .ms-fig-svg") || f, m = g.querySelector("svg, img"), cap = f.querySelector("figcaption"); if (!m) return f.remove(); const o = mk("", "", "div"), pic = mk("", "pic", "span"), q = mk(""); pic.dataset.w = String(Math.min(400, parseInt(f.style.getPropertyValue("--fw"), 10) || 330)); pic.append(m); q.dataset.jc = "center"; q.append(pic); o.append(q); if (cap) { const L = all(".ms-legend li", cap).map((x) => { const w = x.querySelector(".ms-swatch"), k = w && w.style.getPropertyValue("--c").trim(); return `<span data-c="${(k || "#64748b").replace("#", "")}">■</span> ${x.lastElementChild.innerHTML}`; }).join("　"), t = cap.querySelector("p"); [L, t ? t.innerHTML : ""].filter(Boolean).forEach((h) => { const c = mk(`<span class="dim">${h}</span>`); c.dataset.jc = "center"; o.append(c); }); } f.replaceWith(o); });
    all("button, .sr, .say-btn").forEach((x) => x.remove()); all(".kn").forEach((x) => { x.textContent += " "; }); all(".ms-to, .x-ansb").forEach((x) => x.before("　")); all(".ms-crux").forEach((x) => { x.textContent = "　【关键一步】"; }); all(".ms-pick").forEach((x) => { x.textContent = "【选它】"; }); all(".ms-src").forEach((x) => { x.textContent = `（${x.textContent}）`; });
    all("i.cn-fen").forEach((x) => x.replaceWith(mk(`（${x.textContent}）`, "dim", "span")));
    // 每一块变成 [类名, 内容] 的列表
    const items = (e) => {
      const out = []; let buf = []; const flush = () => { const h = buf.map((x) => (x.nodeType === 3 ? esc(x.data) : x.outerHTML)).join("").trim(); if (h) out.push(["row", h]); buf = []; };
      for (const n of [...e.childNodes]) {
        const c = n.nodeType === 1 ? n.classList : null;
        if (!c || !/^(P|DIV|UL|OL|DL|TABLE|H5)$/.test(n.tagName) && !c.contains("cn-pt")) { if (n.nodeType !== 8) buf.push(n); continue; }
        flush();
        if (c.contains("cn-pt")) out.push(["row", n.innerHTML]);
        else if (n.tagName === "DL") [...n.children].forEach((d) => { const t = d.querySelector("dt"), v = d.querySelector("dd"); out.push(["row", `${t ? `<b>${t.innerHTML}</b>　` : ""}${v ? v.innerHTML : ""}`]); });
        else if (c.contains("ms-keys")) [...n.children].forEach((li) => out.push(["row", li.innerHTML]));
        else if (c.contains("ms-steps")) [...n.children].forEach((li) => { const no = li.querySelector(".ms-no"), b = li.lastElementChild; [...b.childNodes].forEach((x) => { if (x.nodeType !== 1) { if (x.nodeType === 3 && x.data.trim()) out.push(["work", esc(x.data)]); return; } if (x.tagName === "H5") out.push(["row", `<b>${no ? `${no.textContent}. ` : ""}${x.innerHTML}</b>`]); else if (x.classList.contains("ms-why")) { const k = x.querySelector("span"); if (k) { k.className = "tag"; k.textContent += "　"; } out.push(["work", x.innerHTML]); } else if (/^(DIV|TABLE|UL)$/.test(x.tagName) && x.querySelector("table, p") || x.tagName === "TABLE") out.push(["", x.outerHTML]); else out.push(["work", x.innerHTML]); }); });
        else if (c.contains("en-ev")) { // 依据句：第几段第几句 → 英文 → 中文
          const b = n.querySelector(".en-loc b"), x = n.querySelector(".en-loc > span"); out.push(["loc", `<b class="lab">${b.innerHTML}</b>${x ? `　<span class="dim">${x.innerHTML}</span>` : ""}`]); out.push(["ev", n.querySelector(".en-s").innerHTML]); const z = n.querySelector(".en-zh"); if (z) out.push(["evz", z.innerHTML]); }
        else if (c.contains("en-so")) out.push(["so", n.innerHTML]);
        else if (c.contains("ms-opts") && n.querySelector(".cz-w, .en-op")) [...n.children].forEach((li) => { // 英语逐项看：第一行是选项，下面依次是理由、用法、例句
          const [k, , t] = li.children, ok = li.classList.contains("ok"), h = t.querySelector(".cz-w, .en-op"), zh = h && h.querySelector(":scope > span:last-child"), w = h && h.firstElementChild, em = h && h.querySelector("em");
          out.push(["opt", `<b>${k.innerHTML}</b> <span class="${ok ? "ans" : "bad"}">${ok ? "✓" : "✗"}</span>${TAB}${h ? `<b class="big">${w.innerHTML}</b>${em ? `　<span class="dim">${em.innerHTML}</span>` : ""}${zh && zh !== w ? `　${zh.outerHTML}` : ""}` : t.innerHTML}`]);
          if (h) [...t.children].forEach((x) => { if (x === h) return; const lab = x.querySelector(":scope > b"); if (x.classList.contains("cz-u") && lab) out.push(["optc", `<span class="lab">${lab.textContent}</span>　${x.lastElementChild.innerHTML.replace(/<br>/g, "　")}`]); else out.push(["optc", x.innerHTML]); }); });
        else if (c.contains("ms-opts")) [...n.children].forEach((li) => { const [k, , t] = li.children, ok = li.classList.contains("ok"); out.push(["opt", `<b>${k.innerHTML}</b> <span class="${ok ? "ans" : "bad"}">${ok ? "✓" : "✗"}</span>${TAB}${t.innerHTML}`]); });
        else if (/^(UL|OL)$/.test(n.tagName)) [...n.children].forEach((li, i) => out.push(["row", `${n.children.length > 1 ? (n.tagName === "OL" ? `${i + 1}. ` : "· ") : ""}${li.innerHTML}`]));
        else if (n.tagName === "TABLE" || n.querySelector("table, .pic")) out.push(["", n.outerHTML]);
        else if (n.tagName === "DIV" && n.children.length && [...n.children].every((x) => /^(P|DIV|UL|OL|DL)$/.test(x.tagName))) out.push(...items(n));
        else out.push(["row", n.innerHTML]);
      }
      flush(); return out;
    };
    const put = (el, lab, cls, list) => { let first = true; const f = D.createDocumentFragment(); (list.length ? list : [["row", ""]]).forEach(([c, h]) => { if (!c) { if (first) { const y = mk(`<span class="${cls}">${lab}</span>`, "row"); y.dataset.keep = "1"; f.append(y); } first = false; const d = mk(h, "", "div"); f.append(d); return; } if (/^(ev|evz|so|optc)$/.test(c) && !first) { f.append(mk(h, c)); return; } if (c === "loc") { const y = mk(first ? `<span class="${cls}">${lab}</span>${TAB}${h}` : h, first ? "row" : "row cont"); y.dataset.keep = "1"; f.append(y); first = false; return; } const head = first ? `<span class="${cls}">${lab}</span>` : ""; f.append(mk(c === "work" && !first ? h : c === "row" && !first ? h : `${head}${TAB}${h}`, c === "work" && first ? "row" : c === "row" && !first ? "row cont" : c)); first = false; }); el.replaceWith(f); };
    all(".x-ana").forEach((a) => {
      all(".x-ans", a).forEach((x) => { const k = x.firstElementChild.textContent; x.firstElementChild.remove(); if (x.children.length === 1 && x.firstElementChild.tagName === "STRONG") x.innerHTML = x.firstElementChild.innerHTML; put(x, k, "ans", items(x)); });
      all(".x-ansfig", a).forEach((x) => { const b = x.querySelector(".x-lab"); if (b) b.replaceWith(mk(`<span class="lab">${b.textContent}</span>`, "row")); });
      a.className = "ans-block";
    });
    all(".x-step").forEach((x) => { const k = x.querySelector(".x-lab"); put(x, k ? k.textContent : "", /is-trap/.test(x.className) ? "tag" : "lab", items(x.lastElementChild)); });
    // 作文指导
    all("h4.wg-h").forEach((h) => { const n = h.querySelector(".wg-no"); if (n) n.textContent = /\d/.test(n.textContent) ? `${n.textContent}. ` : ""; h.replaceWith(mk(h.innerHTML, "", "h3")); });
    all("q, .cn-kv dd > span, .cn-ol div > span, .wg-quote, .wg-write").forEach((x) => { const q = x.tagName === "Q" || /wg-(quote|write)/.test(x.className); x.replaceWith(mk(q && x.tagName === "Q" ? `“${x.innerHTML}”` : x.innerHTML, q ? "quote" : "note", "div")); });
    all(".wg-purpose, .wg-step-why, .wg-pit-why, .wg-vnote").forEach((x) => { x.className = "note"; });
    all(".wg-step-title, .wg-mark-k").forEach((x) => { x.innerHTML = `<b>${x.innerHTML}</b>`; });
    all("dl").forEach((d) => { [...d.children].forEach((v) => { const t = v.querySelector("dt"), b = v.querySelector("dd"); if (b) v.innerHTML = `<b>${t ? t.innerHTML : ""}</b>　${b.innerHTML}`; }); d.replaceWith(mk(d.innerHTML, "", "div")); });
    all("ol > li, ul > li").forEach((li) => { const L = li.parentNode, i = [...L.children].indexOf(li), t = L.tagName === "OL" ? `${i + 1}. ` : L.children.length > 1 ? "· " : "", f = li.firstElementChild; if (t) (f && f.tagName === "DIV" && li.firstChild === f ? f : li).prepend(t); });
    all("li > b + div").forEach((d) => d.replaceWith("　", ...d.childNodes));
  }
  async function options(el, p, r, st) {
    const cols = +el.dataset.cols || 1, left = 360 + (p.ind || 0), step = Math.floor((PW - left) / cols), items = [...el.children]; let o = "";
    for (let i = 0; i < items.length; i += cols) {
      const row = []; for (const x of items.slice(i, i + cols)) row.push((await Promise.all([...x.childNodes].map((c) => inline(c, r, st)))).join(""));
      o += para(row.join("<w:r><w:tab/></w:r>"), cols > 1 ? { ind: left, tabs: Array.from({ length: cols - 1 }, (_, k) => left + step * (k + 1)) } : { ind: left, hang: 320 });
    }
    return o;
  }
  const cell = (body, w, o = {}) => `<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/>${o.shd ? `<w:shd w:val="clear" w:color="auto" w:fill="${o.shd}"/>` : ""}${o.top ? "" : '<w:vAlign w:val="center"/>'}</w:tcPr>${body || para("", {})}</w:tc>`;
  const tbl = (rows, W, line, h) => `<w:tbl><w:tblPr><w:tblW w:w="${W.reduce((a, b) => a + b, 0)}" w:type="dxa"/><w:jc w:val="center"/>${line ? `<w:tblBorders>${["top", "left", "bottom", "right", "insideH", "insideV"].map((k) => border(k, line, 4, 0)).join("")}</w:tblBorders>` : ""}<w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="70" w:type="dxa"/><w:right w:w="70" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${W.map((w) => `<w:gridCol w:w="${w}"/>`).join("")}</w:tblGrid>${rows.map((r) => `<w:tr><w:trPr><w:cantSplit/>${h ? `<w:trHeight w:val="${h}" w:hRule="exact"/>` : ""}</w:trPr>${r}</w:tr>`).join("")}</w:tbl>${para("", { line: 120 })}`;
  async function table(el, p, r, st) {
    const rows = [...el.rows], n = Math.max(1, ...rows.map((x) => x.cells.length)), len = Array(n).fill(4);
    // 有配图的格子至少和图一样宽（1 像素 = 15，字宽按 230 算）
    rows.forEach((x) => [...x.cells].forEach((c, i) => { const g = [...c.querySelectorAll(".pic")], t = g.reduce((a, y) => a - y.textContent.length, c.textContent.length); len[i] = Math.max(len[i], Math.min(34, t + 2), ...g.map((y) => Math.ceil(((+y.dataset.w || 260) * 15 + 260) / 230))); }));
    const sum = len.reduce((a, b) => a + b, 0), full = Math.min(PW - 200, el.classList.contains("score-tbl") ? PW - 200 : sum * 230), fix = (el.dataset.cols || "").split(",").map(Number), W = fix.length === n && fix.every((x) => x > 0) ? fix.map((x) => Math.round((x / fix.reduce((a, b) => a + b, 0)) * full)) : len.map((x) => Math.round((x / sum) * full)), out = [];
    for (const x of rows) { let o = ""; for (let i = 0; i < n; i++) { const c = x.cells[i], th = c && c.tagName === "TH"; o += cell(c ? await blocks(c, { jc: c.textContent.length > 22 ? "left" : "center", line: 290 }, { ...r, sz: 20, ...(th ? { b: 1 } : {}) }, st) : "", W[i], { shd: th ? "F1F5F9" : "" }); } out.push(o); }
    return tbl(out, W, "64748B");
  }
  const panel = (body, [c, fill]) => `<w:tbl><w:tblPr><w:tblW w:w="${PW - 160}" w:type="dxa"/><w:tblInd w:w="120" w:type="dxa"/><w:tblBorders>${border("left", c, 18, 0)}</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="50" w:type="dxa"/><w:left w:w="150" w:type="dxa"/><w:bottom w:w="50" w:type="dxa"/><w:right w:w="90" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid><w:gridCol w:w="${PW - 160}"/></w:tblGrid><w:tr>${cell(/<\/w:tbl>$/.test(body) ? body + para("", { line: 120 }) : body, PW - 160, { shd: fill, top: 1 })}</w:tr></w:tbl>${para("", { line: 120 })}`;
  // 作文格：每行 20 格，两行之间留批改的窄行
  function grid(rows) { const w = 470, one = Array(20).fill(w), z = para("", { line: 200 }); return Array.from({ length: rows }, () => tbl([one.map((x) => cell(z, x)).join("")], one, "94A3B8", w)).join(""); }

  // ---------- 打包 ----------
  const CRC = (() => { const t = []; for (let i = 0; i < 256; i++) { let c = i; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[i] = c >>> 0; } return t; })();
  const crc = (b) => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  async function zip(files) {
    const parts = [], dir = []; let at = 0; const enc = new TextEncoder();
    for (const f of files) {
      const raw = typeof f.data === "string" ? enc.encode(f.data) : f.data, name = enc.encode(f.name); let d = raw, m = 0;
      if (typeof f.data === "string" && window.CompressionStream) { try { d = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer()); m = 8; } catch { d = raw; m = 0; } }
      const h = new DataView(new ArrayBuffer(26)); [[0, 20, 2], [2, 0x0800, 2], [4, m, 2], [6, 0, 2], [8, 0x5a21, 2], [10, crc(raw), 4], [14, d.length, 4], [18, raw.length, 4], [22, name.length, 2], [24, 0, 2]].forEach(([o, v, s]) => (s === 2 ? h.setUint16(o, v, true) : h.setUint32(o, v, true)));
      const H = new Uint8Array(h.buffer), tail = new DataView(new ArrayBuffer(14)); tail.setUint32(10, at, true);
      parts.push(new Uint8Array([0x50, 0x4b, 3, 4]), H, name, d); dir.push(new Uint8Array([0x50, 0x4b, 1, 2, 20, 0]), H, new Uint8Array(tail.buffer), name); at += 30 + name.length + d.length;
    }
    const size = dir.reduce((a, b) => a + b.length, 0), end = new DataView(new ArrayBuffer(22)); end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, size, true); end.setUint32(16, at, true);
    return new Blob([...parts, ...dir, new Uint8Array(end.buffer)], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
  }
  const NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"', X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', OD = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", PK = "http://schemas.openxmlformats.org/package/2006";
  async function content(html) {
    seen.clear(); const st = { media: [], pic: 0 }, d = new DOMParser().parseFromString(`<div id="r">${html}</div>`, "text/html").getElementById("r");
    simplify(d);
    return { body: await blocks(d, {}, {}, st), st };
  }
  async function build(html, title, kind) {
    const { body, st } = await content(html), fld = (k) => `<w:r><w:rPr><w:sz w:val="17"/></w:rPr><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:rPr><w:sz w:val="17"/></w:rPr><w:instrText xml:space="preserve"> ${k} </w:instrText></w:r><w:r><w:rPr><w:sz w:val="17"/></w:rPr><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:rPr><w:sz w:val="17"/></w:rPr><w:t>1</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r>`, g = { c: "64748B", sz: 17 };
    return zip([
      { name: "[Content_Types].xml", data: `${X}<Types xmlns="${PK}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpg" ContentType="image/jpeg"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/header1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/><Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>` },
      { name: "_rels/.rels", data: `${X}<Relationships xmlns="${PK}/relationships"><Relationship Id="rId1" Type="${OD}/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="${PK}/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>` },
      { name: "docProps/core.xml", data: `${X}<cp:coreProperties xmlns:cp="${PK}/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>${esc(title)}</dc:title><dc:creator>泉城题库</dc:creator></cp:coreProperties>` },
      { name: "word/document.xml", data: `${X}<w:document ${NS}><w:body>${body}<w:sectPr><w:headerReference w:type="default" r:id="rHead"/><w:footerReference w:type="default" r:id="rFoot"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1240" w:right="1133" w:bottom="1020" w:left="1133" w:header="600" w:footer="560" w:gutter="0"/></w:sectPr></w:body></w:document>` },
      { name: "word/styles.xml", data: `${X}<w:styles ${NS}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="${SONG}" w:cs="Times New Roman"/><w:sz w:val="21"/><w:szCs w:val="21"/><w:lang w:val="en-US" w:eastAsia="zh-CN"/></w:rPr></w:rPrDefault><w:pPrDefault/></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style></w:styles>` },
      { name: "word/header1.xml", data: `${X}<w:hdr ${NS}>${para(run(title, { c: "475569", sz: 17 }) + (kind ? `<w:r><w:tab/></w:r>${run(kind, { c: "047857", sz: 17, b: 1 })}` : ""), { bd: border("bottom", "CBD5E1", 4, 4) }).replace("<w:spacing", `<w:tabs><w:tab w:val="right" w:pos="${PW}"/></w:tabs><w:spacing`)}</w:hdr>` },
      { name: "word/footer1.xml", data: `${X}<w:ftr ${NS}>${para(run("第 ", g) + fld("PAGE") + run(" 页，共 ", g) + fld("NUMPAGES") + run(" 页", g), { jc: "center" })}</w:ftr>` },
      { name: "word/_rels/document.xml.rels", data: `${X}<Relationships xmlns="${PK}/relationships"><Relationship Id="rSty" Type="${OD}/styles" Target="styles.xml"/><Relationship Id="rHead" Type="${OD}/header" Target="header1.xml"/><Relationship Id="rFoot" Type="${OD}/footer" Target="footer1.xml"/>${st.media.map((m, i) => `<Relationship Id="rImg${i + 1}" Type="${OD}/image" Target="media/${m.name}"/>`).join("")}</Relationships>` },
      ...st.media.map((m) => ({ name: `word/media/${m.name}`, data: m.data }))
    ]);
  }
  async function save(html, title, kind) {
    const b = await build(html, title, kind), a = document.createElement("a"), u = URL.createObjectURL(b);
    a.href = u; a.download = `${title.replace(/[\\/:*?"<>|]/g, " ")}${kind ? `（${kind}）` : ""}.docx`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
  }
  window.QCDocx = { build, save, content, NS };
})();
