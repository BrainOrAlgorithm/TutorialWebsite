/**
 * 泉城题库 · 做题引擎
 * 试卷页（左文右题、答题卡、计时与模拟考试）、批改与自评、逐题解析、逐句翻译、整篇连读、错题收集、Word 导出。
 * 每次操作只更新被点到的那一题，不重画整页。
 */
(function () {
  const PROGRESS_PREFIX = "quancheng_paper_prog_v1_";
  const WRONG_BOOK_KEY = "quancheng_wrong_book_v1";
  const PREFS_KEY = "quancheng_exam_prefs_v1";

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore storage quota
    }
  }

  const defaultPrefs = {
    splitView: true,
    splitRatio: 50,
    sheetCollapsed: false,
    theme: "light", // light | paper | dark
    fontSize: 17,
    fontFamily: "sans", // 数理等科正文：sans | serif | kai
    enFontFamily: "serif", // 英语英文：serif | sans
    cnFontFamily: "exam" // exam (1:1 语文原卷体: 题干宋体+选文楷体+标题黑体) | serif | kai | sans
  };

  const engineState = {
    paper: null,
    activeSectionId: "all",
    answers: {},
    essays: {},
    flags: new Set(),
    checkedSections: new Set(),
    submitted: false,
    wrongOnly: false,
    showAllHandouts: false,
    openQuestionKeys: new Set(),
    closedKeys: new Set(),
    selfMarks: {},
    mock: null,
    transMode: {},
    openEssaySections: new Set(),
    collapsedHandouts: new Set(),
    peekedHandouts: new Set(),
    speakingKey: null,
    readAll: null,
    speechRate: 0.95,
    elapsedSec: 0,
    timerRunning: false,
    timerHandle: null,
    exportPaperId: null,
    prefs: Object.assign({}, defaultPrefs, loadJSON(PREFS_KEY, {}))
  };

  const UI = window.QCUI;
  function getBridge() {
    return window.QuanchengBridge || { isPaperFav: () => false, toggleFavPaper: () => false, onExamClosed: () => {}, onProgressChanged: () => {}, onWrongBookChanged: () => {} };
  }
  // 模拟考试交卷前：不显示任何解析、翻译和答案
  const locked = () => Boolean(engineState.mock && !engineState.submitted);

  const { typo: typoRaw, getPaperProvenance, getSectionVisualId, getQuestionVisualId, getOptionVisualMap, getAnswerVisualId, getIllustrationSVG, getOptionLetter, getOptionBody, getPaperMetaCounts, getShortSectionTitle } = window.QCCore;

  let docMode = false; // 正在生成 Word 时为 true：公式保持一行，不用网页专用的分数与斜体
  const subjectNow = () => (engineState.paper && engineState.paper.subject) || "";
  const typo = (s, sub) => typoRaw(s, sub || subjectNow());

  // 数学、物理题干里的简单分数写成上下结构，变量与点名用数学斜体，与解析里的公式和印刷试卷保持一致
  const NOT_VAR = new Set(["SAS", "ASA", "AAS", "SSS", "HL", "SSA", "AAA", "SA", "AA", "PK", "AI", "APP", "NBA", "CBA", "VR", "GPS", "KTV", "ETC", "PC", "DNA", "PM", "AM", "AQI"]);
  function mathy(html) {
    const sub = subjectNow();
    if (docMode || (sub !== "数学" && sub !== "物理")) return html;
    return html.split(/(<[^>]+>|&[a-z#0-9]+;)/).map((t, i) => {
      if (i % 2 || !t) return t;
      if (sub === "数学") {
        t = t.replace(/(^|[^\w√)\]²³⁴°′π.\/⁰¹⁻])(?:\(([^()（）/\u4e00-\u9fff]{1,14})\)|(\d*√\d+|\d{1,4}[a-z]?|[a-zπ]))\/(?:\(([^()（）/\u4e00-\u9fff]{1,14})\)|(√\d+|\d{1,4}))(?![\w√(\/²³⁴π]|\.\d)/g, (m, a, n1, n2, d1, d2) => (n2 && d2 && +n2 > 1900 && +d2 <= 31 ? m : `${a}\u0001${n1 || n2}\u0002${d1 || d2}\u0003`));
      }
      if (sub === "数学") {
        t = t.replace(/(^|[^A-Za-z])([A-Z]{1,5}|[a-z])(?![A-Za-z])/g, (m, a, v, off, all) => {
          const rest = all.slice(off + m.length), before = all.slice(0, off + a.length);
          if (NOT_VAR.has(v)) return m;
          if (/^[A-H]$/.test(v) && (/(?:选|项|答案|答)[：:\s]*$/.test(before) || /^\s*(?:[.．、]|选?项|正确|错误|符合|不符|[：:])/.test(rest))) return m;
          if (/^[mgstlhkL]$/.test(v) && /\d\s?$/.test(before) && !/^\s*[\d²³+\-−=×÷<>≤≥),，]/.test(rest)) return m;
          return `${a}\u0004${v}\u0005`;
        });
      }
      return t.replace(/\u0001/g, '<span class="fr"><span>').replace(/\u0002/g, "</span><span>").replace(/\u0003/g, "</span></span>").replace(/\u0004/g, '<var>').replace(/\u0005/g, "</var>");
    }).join("");
  }

  function escapeHTML(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // 展示用标题：去掉宣传性括注与冗余“济南市”前缀（完整标题保留在 title 提示中）
  function cleanPaperTitle(raw) {
    let t = String(raw || "");
    t = t.replace(/[（(][^（）()]*(?:含|配图|插图|答案|超清|全彩|精析|讲义|高清)[^（）()]*[）)]/g, "");
    t = t.replace(/济南市(?=(?:历下|市中|槐荫|天桥|历城|长清|章丘|济阳|莱芜|钢城|高新|平阴|商河|南部山区))/g, "");
    return t.replace(/\s{2,}/g, " ").trim() || String(raw || "");
  }

  function renderRichText(str) {
    return mathy(richText(str));
  }
  function richText(str) {
    if (/(?:^|\n|>) {4}(?=[^\s])/.test(str) && subjectNow() === "语文") str = String(str).replace(/(^|\n|>) {4,}(?=[^\s])/g, "$1\u3000\u3000"); // 原卷的首行缩进
    let safe = escapeHTML(typo(str));
    safe = safe.replace(/&lt;u&gt;([\s\S]*?)&lt;\/u&gt;/gi, "<u>$1</u>");
    safe = safe.replace(/&lt;dot&gt;([\s\S]*?)&lt;\/dot&gt;/gi, '<span class="qc-dot">$1</span>');
    safe = safe.replace(/&lt;span\s+class=&quot;qc-dot&quot;&gt;([\s\S]*?)&lt;\/span&gt;/gi, '<span class="qc-dot">$1</span>');
    safe = safe.replace(/&lt;wavy&gt;([\s\S]*?)&lt;\/wavy&gt;/gi, '<span class="qc-wavy">$1</span>');
    safe = safe.replace(/&lt;span\s+class=&quot;qc-wavy&quot;&gt;([\s\S]*?)&lt;\/span&gt;/gi, '<span class="qc-wavy">$1</span>');
    safe = safe.replace(/&lt;udouble&gt;([\s\S]*?)&lt;\/udouble&gt;/gi, '<span class="qc-udouble">$1</span>');
    safe = safe.replace(/&lt;kai&gt;([\s\S]*?)&lt;\/kai&gt;/gi, '<span class="qc-kai">$1</span>');
    safe = safe.replace(/&lt;song&gt;([\s\S]*?)&lt;\/song&gt;/gi, '<span class="qc-song">$1</span>');
    safe = safe.replace(/&lt;hei&gt;([\s\S]*?)&lt;\/hei&gt;/gi, '<span class="qc-hei">$1</span>');
    safe = safe.replace(/&lt;fang&gt;([\s\S]*?)&lt;\/fang&gt;/gi, '<span class="qc-fang">$1</span>');
    safe = safe.replace(/&lt;qbox&gt;([\s\S]*?)&lt;\/qbox&gt;/gi, '<span class="qc-qbox">$1</span>');
    safe = safe.replace(/&lt;box&gt;([\s\S]*?)&lt;\/box&gt;/gi, '<div class="qc-box">$1</div>');
    safe = safe.replace(/&lt;dbox&gt;([\s\S]*?)&lt;\/dbox&gt;/gi, '<div class="qc-dbox">$1</div>');
    safe = safe.replace(/&lt;center&gt;([\s\S]*?)&lt;\/center&gt;/gi, '<div class="qc-center">$1</div>');
    safe = safe.replace(/&lt;right&gt;([\s\S]*?)&lt;\/right&gt;/gi, '<div class="qc-right">$1</div>');
    safe = safe.replace(/&lt;note&gt;([\s\S]*?)&lt;\/note&gt;/gi, '<div class="qc-note">$1</div>');
    safe = safe.replace(/&lt;(?:b|strong)&gt;([\s\S]*?)&lt;\/(?:b|strong)&gt;/gi, "<strong>$1</strong>");
    safe = safe.replace(/&lt;(?:i|em)&gt;([\s\S]*?)&lt;\/(?:i|em)&gt;/gi, "<em>$1</em>");
    safe = safe.replace(/&lt;mark&gt;([\s\S]*?)&lt;\/mark&gt;/gi, "<mark>$1</mark>");
    safe = safe.replace(/&lt;sup&gt;([\s\S]*?)&lt;\/sup&gt;/gi, "<sup>$1</sup>");
    safe = safe.replace(/&lt;sub&gt;([\s\S]*?)&lt;\/sub&gt;/gi, "<sub>$1</sub>");
    safe = safe.replace(/&lt;br\s*\/?&gt;/gi, "<br>");
    safe = safe.replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>").replace(/\*\*/g, "");
    // 将 Markdown 管道表格块原生渲染为出版级边框 HTML 表格
    if (safe.indexOf("|") !== -1) {
      const lines = safe.split("\n");
      const out = [];
      let i = 0;
      const isPipeRow = (ln) => /^\s*\|.+\|\s*$/.test(ln);
      const isSepRow = (ln) => /^\s*\|[\s:\-—–|]+\|\s*$/.test(ln) && /[-—–]/.test(ln);   // 标点美化会把 --- 变成破折号，两种都认
      const parseCells = (ln) => ln.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
      while (i < lines.length) {
        if (i + 1 < lines.length && isPipeRow(lines[i]) && isSepRow(lines[i + 1])) {
          const headers = parseCells(lines[i]);
          i += 2;
          const bodyRows = [];
          while (i < lines.length && isPipeRow(lines[i])) {
            bodyRows.push(parseCells(lines[i]));
            i++;
          }
          const ths = headers.map((h) => { const n = h.replace(/<[^>]+>/g, "").length; return `<th${n > 5 ? ' class="w"' : ' class="s"'}>${h}</th>`; }).join("");
          const trs = bodyRows.map((row) => `<tr>${row.map((c) => { const n = c.replace(/<[^>]+>/g, "").length; return `<td${n > 22 ? ' class="l"' : n <= 9 ? ' class="s"' : ""}>${c}</td>`; }).join("")}</tr>`).join("");
          out.push(`<div class="qc-md-table-wrap"><table class="qc-md-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`);
        } else {
          out.push(lines[i]);
          i++;
        }
      }
      // 保留非表格行间换行，表格块前后不插入多余 <br>
      let merged = "";
      for (let k = 0; k < out.length; k++) {
        const cur = out[k];
        const prev = k > 0 ? out[k - 1] : null;
        if (k > 0 && !cur.startsWith('<div class="qc-md-table-wrap"') && !(prev && prev.startsWith('<div class="qc-md-table-wrap"'))) {
          merged += "<br>";
        }
        merged += cur;
      }
      return merged
        .replace(/(?:<br>)*(<div class="qc-(?:box|dbox|center|right|note)">)/g, "$1")
        .replace(/(<\/div>)(?:<br>)+/g, "$1")
        .replace(/(<div class="qc-(?:box|dbox|center|right|note)">)(?:<br>)+/g, "$1")
        .replace(/(?:<br>)+(<\/div>)/g, "$1");
    }
    return safe
      .replace(/\n/g, "<br>")
      .replace(/(?:<br>)*(<div class="qc-(?:box|dbox|center|right|note)">)/g, "$1")
      .replace(/(<\/div>)(?:<br>)+/g, "$1")
      .replace(/(<div class="qc-(?:box|dbox|center|right|note)">)(?:<br>)+/g, "$1")
      .replace(/(?:<br>)+(<\/div>)/g, "$1");
  }

  // ==================== 数学逐题精解：KaTeX 公式 + 知识点 + 分步讲解 + 彩色辅助线图 ====================
  // 文本中的 $…$ / $$…$$ 先输出为占位 <span class="mx">，插入页面后由 typesetMath 按需加载 KaTeX 排版。
  function renderMathText(str) {
    const s = typo(str == null ? "" : str, subjectNow() || "数学");
    return s.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/).map((part) => {
      if (/^\$\$[\s\S]+\$\$$/.test(part)) {
        const tex = part.slice(2, -2);
        return `<span class="mx mx-display" data-tex="${escapeHTML(tex)}">${escapeHTML(tex)}</span>`;
      }
      if (/^\$[^$]+\$$/.test(part)) {
        const tex = part.slice(1, -1);
        return `<span class="mx" data-tex="${escapeHTML(tex)}">${escapeHTML(tex)}</span>`;
      }
      return mathy(escapeHTML(part).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\*\*/g, "").replace(/\n/g, "<br>"));
    }).join("");
  }

  const KATEX_MACROS = { "\\cong": "\\mathrel{\\text{≌}}", "\\sim": "\\mathrel{\\backsim}" };
  let katexLoading = null;
  function loadKatex() {
    if (window.katex) return Promise.resolve();
    if (katexLoading) return katexLoading;
    katexLoading = new Promise((resolve, reject) => {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "vendor/katex/katex.min.css?v=0.16.47";
      document.head.appendChild(link);
      const sc = document.createElement("script");
      sc.src = "vendor/katex/katex.min.js?v=0.16.47";
      sc.onload = () => resolve();
      sc.onerror = () => { katexLoading = null; reject(new Error("katex load failed")); };
      document.head.appendChild(sc);
    });
    return katexLoading;
  }
  function typesetMath(root) {
    const els = (root || document).querySelectorAll(".mx:not(.mx-done)");
    if (!els.length) return;
    loadKatex().then(() => {
      els.forEach((el) => {
        if (el.classList.contains("mx-done")) return;
        try {
          window.katex.render(el.getAttribute("data-tex") || "", el, {
            throwOnError: false, strict: "ignore", displayMode: el.classList.contains("mx-display"), macros: { ...KATEX_MACROS }
          });
        } catch (e) { /* 保留原始文本 */ }
        el.classList.add("mx-done");
        // 公式后面的标点跟着公式走，不会单独掉到下一行开头
        const nx = el.nextSibling, m = nx && nx.nodeType === 3 && nx.data.match(/^[，。：；、！？）”》,;:)]+/), bs = m && el.querySelectorAll(".katex-html > .base");
        if (bs && bs.length) { const t = document.createElement("span"); t.className = "mx-p"; t.textContent = m[0]; bs[bs.length - 1].appendChild(t); nx.data = nx.data.slice(m[0].length); }
      });
      markWide(els);
    }).catch(() => {});
  }
  // 一行放不下的长公式自己左右滑动，不把页面撑宽（先统一量，再统一改，避免反复排版）
  function markWide(els) {
    const wide = [];
    els.forEach((el) => {
      if (el.classList.contains("mx-display")) return;
      const k = el.querySelector(".katex:not(.is-wide)"), box = el.closest("p, dd, dt, li, h5, .ms-line, .x-stem, .x-opt-t, .x-ans, div");
      if (!k || !box) return;
      const lim = box.getBoundingClientRect().right + 1;
      if ([...k.querySelectorAll(".base")].some((x) => x.getBoundingClientRect().right > lim)) wide.push(k);
    });
    wide.forEach((k) => k.classList.add("is-wide"));
  }
  // 公式字体到位后宽度会变，再量一次
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", () => markWide(document.querySelectorAll(".mx-done")));
  let mxFrame = 0;
  function scheduleTypeset() {
    if (mxFrame) return;
    mxFrame = requestAnimationFrame(() => { mxFrame = 0; typesetMath(document); });
  }
  if (typeof MutationObserver !== "undefined") {
    new MutationObserver((muts) => {
      for (const m of muts) {
        for (const n of m.addedNodes) {
          if (n.nodeType === 1 && ((n.classList && n.classList.contains("mx")) || (n.querySelector && n.querySelector(".mx:not(.mx-done)")))) {
            scheduleTypeset();
            return;
          }
        }
      }
    }).observe(document.documentElement, { childList: true, subtree: true });
  }

  function sanitizeSolutionSvg(svg) {
    return String(svg || "")
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, "")
      .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*')/gi, "");
  }

  function renderMathSolutionHTML(q) {
    const s = q && q.solution;
    if (!s) return "";
    const cn = subjectNow() === "语文", T = cn ? renderRichText : renderMathText;
    const list = (arr) => (Array.isArray(arr) ? arr : arr ? [arr] : []).filter(Boolean);
    const row = (k, body, cls) => (body ? `<div class="x-step ${cls || ""}"><b class="x-lab">${k}</b><div>${body}</div></div>` : "");
    const ul = (arr) => (list(arr).length === 1 ? `<p>${T(list(arr)[0])}</p>` : list(arr).length ? `<ul class="x-ul">${list(arr).map((x) => `<li>${T(x)}</li>`).join("")}</ul>` : "");
    const kn = list(s.knowledge).map((k) => `<div><dt>${T(k.name)}</dt><dd>${T(k.content)}</dd></div>`).join("");
    const figs = list(s.figures).map((f) => `
      <figure class="ms-fig">
        <button type="button" class="ms-fig-svg" data-zoom-sol="1" data-zoom-title="第 ${escapeHTML(q.num)} 题解题图" aria-label="放大查看解题图">${sanitizeSolutionSvg(f.svg)}</button>
        ${list(f.legend).length || f.caption ? `<figcaption>${list(f.legend).length ? `<ul class="ms-legend">${list(f.legend).map((l) => `<li><span class="ms-swatch ms-sw-${escapeHTML(l.style || "dash")}" style="--c:${escapeHTML(/^#[0-9a-f]{3,8}$/i.test(l.color || "") ? l.color : "#e11d48")}"></span><span>${T(l.label)}</span></li>`).join("")}</ul>` : ""}${f.caption ? `<p>${T(f.caption)}</p>` : ""}</figcaption>` : ""}
      </figure>`).join("");
    const opts = list(s.options).map((o) => `<li class="${o.correct ? "ok" : "bad"}"><b>${escapeHTML(o.key)}</b><i>${o.correct ? ICO.check : ICO.cross}<span class="sr">${o.correct ? "正确" : "错误"}</span></i><div>${T(o.reason)}</div></li>`).join("");
    const steps = list(s.steps).map((st, i) => `
      <li><b class="ms-no">${i + 1}</b><div>
        <h5>${T(st.title)}</h5>
        ${list(st.work).map((w) => `<div class="ms-line">${T(w)}</div>`).join("")}
        ${st.why ? `<p class="ms-why"><span>依据</span>${T(st.why)}</p>` : ""}
      </div></li>`).join("");
    return `
      <div class="math-sol">
        ${s.stemIssue ? row("题目说明", `<p>${T(s.stemIssue)}</p>`, "is-note") : ""}
        ${s.answerCheck === "official_wrong" && s.answerNote ? row("答案勘误", `<p>${T(s.answerNote)}</p>`, "is-note") : ""}
        ${kn ? row(cn ? "考点" : "知识点", `<dl class="ms-kn">${kn}</dl>`) : ""}
        ${cn ? row("方法", s.summary ? `<p>${T(s.summary)}</p>` : "", "is-kp") : ""}
        ${row("思路", s.idea ? `<p>${T(s.idea)}</p>` : "")}
        ${figs ? row("图解", figs, "is-fig") : ""}
        ${opts ? row("逐项看", `<ul class="ms-opts">${opts}</ul>`) : ""}
        ${steps ? row("解答", `<ol class="ms-steps">${steps}</ol>`, "is-steps") : ""}
        ${row("检验", s.check ? `<p>${T(s.check)}</p>` : "")}
        ${row("评分", ul(s.scoring))}
        ${row("易错", ul(s.pitfalls), "is-trap")}
        ${cn ? "" : row("方法", s.summary ? `<p>${T(s.summary)}</p>` : "", "is-kp")}
      </div>`;
  }

  // ==================== 图标 ====================
  const svgI = (d, w) => `<svg class="i" viewBox="0 0 24 24" width="${w || 18}" height="${w || 18}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICO = {
    back: svgI('<path d="M15 5l-7 7 7 7"/>', 20),
    check: svgI('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 16),
    cross: svgI('<path d="M6 6l12 12M18 6L6 18"/>', 16),
    star: svgI('<path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.6 9.7l5.8-.8z"/>', 18),
    flag: svgI('<path d="M6 21V4m0 0h11l-2.4 4L17 12H6"/>', 15),
    sheet: svgI('<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>', 20),
    book: svgI('<path d="M12 6.5C10.4 5 8 4.5 4 4.5v13.6c4 0 6.4.6 8 2 1.6-1.4 4-2 8-2V4.5c-4 0-6.4.5-8 2zM12 6.5v13.6"/>', 20),
    down: svgI('<path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 20h14"/>', 18),
    text: svgI('<path d="M3 19L8.5 5h1L15 19M5 14.5h8M15.5 19l3-8h.8l2.7 8M16.7 16.5h4.300"/>', 20),
    clock: svgI('<circle cx="12" cy="12.5" r="7.5"/><path d="M12 8.5v4l2.6 1.6"/>', 16),
    pause: svgI('<path d="M9 6v12M15 6v12"/>', 15),
    play: svgI('<path d="M8 5.5v13l10.5-6.5z"/>', 15),
    zoom: svgI('<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5M10.5 8v5M8 10.5h5"/>', 15),
    chev: svgI('<path d="M7 10l5 5 5-5"/>', 15),
    sound: svgI('<path d="M5 9.5v5h3.200L13 18.5v-13L8.200 9.5zM16.5 9a4.200 4.200 0 010 6"/>', 16),
    x: svgI('<path d="M6 6l12 12M18 6L6 18"/>', 20)
  };

  function qKey(secId, num) {
    return `${secId}__${num}`;
  }

  function formatTimer(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    const hh = Math.floor(s / 3600);
    return hh ? `${hh}:${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}:${ss}` : `${mm}:${ss}`;
  }

  // ==================== 视觉配图 & 结构图映射 ====================
  function stripPictureSpoiler(stem) {
    return String(stem || "").replace(/^【图片情景：[^】]+】\s*/u, "");
  }

  // ==================== 看大图 ====================
  const Z = { s: 1, x: 0, y: 0, pts: new Map() };
  function zoomApply() { const el = document.querySelector("#imgZoom .z-in"); if (el) el.style.transform = `translate(${Z.x}px,${Z.y}px) scale(${Z.s})`; }
  function zoomBy(f) { Z.s = Math.min(6, Math.max(1, Z.s * f)); if (Z.s === 1) Z.x = Z.y = 0; zoomApply(); }
  function openZoomModal(visualId, title, trigger, raw) {
    const html = raw || getIllustrationSVG(visualId);
    if (!html) return;
    let box = document.getElementById("imgZoom");
    if (!box) {
      box = document.createElement("div");
      box.id = "imgZoom"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "查看大图");
      box.innerHTML = `<div class="z-bar"><b></b><button type="button" class="x-ic" data-z="out" aria-label="缩小">−</button><button type="button" class="x-ic" data-z="in" aria-label="放大">+</button><button type="button" class="x-ic" data-z="x" aria-label="关闭">${ICO.x}</button></div><div class="z-st"><div class="z-in"></div></div>`;
      document.body.appendChild(box);
      box.addEventListener("click", (e) => { const b = e.target.closest("[data-z]"); if (b) { b.dataset.z === "x" ? closeZoomModal() : zoomBy(b.dataset.z === "in" ? 1.4 : 1 / 1.4); return; } if (e.target.classList.contains("z-st") && !Z.moved) closeZoomModal(); });
      const st = box.querySelector(".z-st");
      st.addEventListener("wheel", (e) => { e.preventDefault(); zoomBy(e.deltaY < 0 ? 1.12 : 1 / 1.12); }, { passive: false });
      st.addEventListener("dblclick", () => { if (Z.s > 1) { Z.s = 1; Z.x = Z.y = 0; zoomApply(); } else zoomBy(2.2); });
      st.addEventListener("pointerdown", (e) => { Z.pts.set(e.pointerId, [e.clientX, e.clientY]); Z.moved = false; st.setPointerCapture(e.pointerId); });
      st.addEventListener("pointermove", (e) => {
        const p = Z.pts.get(e.pointerId); if (!p) return;
        if (Z.pts.size === 2) { const o = [...Z.pts.entries()].find(([id]) => id !== e.pointerId)[1]; const d0 = Math.hypot(p[0] - o[0], p[1] - o[1]), d1 = Math.hypot(e.clientX - o[0], e.clientY - o[1]); if (d0) zoomBy(d1 / d0); Z.moved = true; }
        else if (Z.s > 1) { Z.x += e.clientX - p[0]; Z.y += e.clientY - p[1]; zoomApply(); Z.moved = true; }
        Z.pts.set(e.pointerId, [e.clientX, e.clientY]);
      });
      ["pointerup", "pointercancel"].forEach((n) => st.addEventListener(n, (e) => Z.pts.delete(e.pointerId)));
    }
    box.querySelector(".z-bar b").textContent = title || "配图";
    box.querySelector(".z-in").innerHTML = html.replace(/loading="lazy"/g, "");
    Object.assign(Z, { s: 1, x: 0, y: 0, back: trigger || null }); zoomApply();
    box.hidden = false;
    document.body.classList.add("no-scroll");
    box.querySelector('[data-z="x"]').focus({ preventScroll: true });
  }
  function closeZoomModal() {
    const box = document.getElementById("imgZoom");
    if (!box || box.hidden) return;
    box.hidden = true;
    document.body.classList.remove("no-scroll");
    if (Z.back && Z.back.isConnected) { const f = Z.back.matches("button") ? Z.back : Z.back.querySelector("button"); if (f) f.focus({ preventScroll: true }); }
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeZoomModal(); });

  function svgToPngDataURL(svgStr) {
    return new Promise((resolve) => {
      try {
        const vbMatch = svgStr.match(/viewBox="0 0 (\d+) (\d+)"/);
        const origW = vbMatch ? Number(vbMatch[1]) : 360;
        const origH = vbMatch ? Number(vbMatch[2]) : 230;
        const scale = 2;
        const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const img = new Image();
        img.onload = () => {
          try {
            const canvas = document.createElement("canvas");
            canvas.width = origW * scale;
            canvas.height = origH * scale;
            const ctx = canvas.getContext("2d");
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            const pngUrl = canvas.toDataURL("image/png");
            URL.revokeObjectURL(url);
            resolve({ src: pngUrl, w: origW, h: origH });
          } catch {
            URL.revokeObjectURL(url);
            resolve({ src: "", w: origW, h: origH });
          }
        };
        img.onerror = () => {
          URL.revokeObjectURL(url);
          resolve({ src: "", w: origW, h: origH });
        };
        img.src = url;
      } catch {
        resolve({ src: "", w: 360, h: 230 });
      }
    });
  }

  // ==================== 进度 & 错题本存储 ====================
  function getProgressStorageKey(paperId) {
    return `${PROGRESS_PREFIX}${paperId}`;
  }

  function loadPaperProgress(paperId) {
    return loadJSON(getProgressStorageKey(paperId), null);
  }

  function savePaperProgress() {
    if (!engineState.paper || engineState.paper.virtual) return;
    const stats = computePaperStats(engineState.paper, engineState.answers);
    const payload = {
      answers: engineState.answers,
      essays: engineState.essays,
      selfMarks: engineState.selfMarks,
      mock: engineState.mock,
      flags: Array.from(engineState.flags),
      checkedSections: Array.from(engineState.checkedSections),
      elapsedSec: engineState.elapsedSec,
      submitted: engineState.submitted,
      answeredCount: stats.answered,
      totalCount: stats.total,
      gradableCount: stats.gradable,
      correctCount: stats.correct,
      updatedAt: Date.now()
    };
    saveJSON(getProgressStorageKey(engineState.paper.id), payload);
    getBridge().onProgressChanged();
  }

  function getWrongBook() {
    const list = loadJSON(WRONG_BOOK_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function saveWrongBook(list) {
    saveJSON(WRONG_BOOK_KEY, list);
    getBridge().onWrongBookChanged();
  }

  function removeWrongItem(id) {
    const next = getWrongBook().filter((item) => item.id !== id);
    saveWrongBook(next);
  }

  function clearWrongBook() {
    saveWrongBook([]);
  }

  // 收错题：只收做了但没做对的题（空着的不算错题）；错题本里已有的题这次做对了，标成“已掌握”
  function recordWrongQuestions(paper, onlySecId, onlyNum) {
    const map = new Map(getWrongBook().map((it) => [it.id, it]));
    let added = 0, touched = false;
    (paper.sections || []).forEach((sec) => {
      if (sec.type === "writing" || (onlySecId && sec.id !== onlySecId)) return;
      (sec.questions || []).forEach((q) => {
        if (onlyNum !== undefined && q.num !== onlyNum) return;
        const userVal = String(engineState.answers[qKey(sec.id, q.num)] || "").trim();
        const res = evaluateQuestion(sec, q, userVal);
        if (res.pending || !res.answered) return;
        const f = q.from || { paperId: paper.id, secId: sec.id, num: q.num };
        const src = window.QCData.get(f.paperId) || paper;
        const id = `${f.paperId}::${f.secId}::${f.num}`, old = map.get(id);
        if (res.correct) { if (old && !old.ok) { old.ok = true; old.okAt = Date.now(); touched = true; } return; }
        map.set(id, {
          id, paperId: f.paperId, paperTitle: src.shortTitle || src.title, grade: src.grade, subject: src.subject, district: src.district, year: src.year,
          secId: f.secId, secTitle: getShortSectionTitle(q.from ? q.from.secTitle || sec.title : sec.title), secType: sec.type, qNum: f.num,
          stem: q.stem, options: q.options || [], answer: q.answer, analysis: q.analysis || "", keyPoint: [q.keyPoint, q.trap].filter(Boolean).join("\n"),
          topic: window.QCTopics ? window.QCTopics.tagQuestion(src, sec, q).t : "",
          userWrongAnswer: userVal || (res.partial ? "自评：对了一部分" : "自评：没做对"),
          visualId: getQuestionVisualId(q.from ? src : paper, sec, q), optionVisuals: getOptionVisualMap(q.from ? src : paper, sec, q),
          // 先核对大题、再交卷，是同一次作答，不重复计数
          wrongCount: !old ? 1 : (old.wrongCount || 1) + (!old.ok && old.userWrongAnswer === (userVal || old.userWrongAnswer) && Date.now() - (old.addedAt || 0) < 6 * 3600e3 ? 0 : 1), addedAt: Date.now(), ok: false
        });
        added += 1;
      });
    });
    if (added || touched) saveWrongBook([...map.values()].sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0)));
    return added;
  }

  function savePrefs() {
    saveJSON(PREFS_KEY, engineState.prefs);
  }

  // ==================== 判题与统计 ====================
  function normalizeFillAnswer(val) {
    return String(val || "")
      .trim()
      .replace(/[’‘]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/℃/g, "°C")
      .replace(/（/g, "(")
      .replace(/）/g, ")")
      .replace(/\s+/g, " ")
      .replace(/[.?!。？！]+$/g, "")
      .trim();
  }

  function looseFillPunct(val) {
    return String(val || "")
      .toLowerCase()
      .replace(/[.。]/g, "")
      .replace(/[,，;；:：!！?？"“”、]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function parseMultiLetters(str) {
    const chars = String(str || "").toUpperCase().replace(/[^A-Z]/g, "").split("");
    return Array.from(new Set(chars)).sort();
  }

  // 原卷优先模式：暂未附官方答案的题目标记为「官方答案待补录」——可正常作答与导出原卷，但绝不误判对错、不进错题本
  function isAnswerPending(q) {
    if (!q) return false;
    if (q.answerPending) return true;
    return String(q.answer == null ? "" : q.answer).trim() === "";
  }

  // ctx：导出其他试卷时传入该卷自己的 { paper, marks }；平时用当前打开的试卷
  function evaluateQuestion(sec, q, userVal, ctx) {
    const raw = String(userVal || "").trim();
    const paper = (ctx && ctx.paper) || engineState.paper;
    if (isAnswerPending(q)) {
      return { answered: Boolean(raw), correct: false, pending: true, partial: false, partialPts: 0, maxPts: q.points || 4, caseHint: false };
    }
    if (q._subj === undefined) q._subj = q.mode === "draw" || Boolean(paper && window.QCTopics && window.QCTopics.isSubjective(paper, sec, q));
    if (q._subj) {
      const m = ((ctx && ctx.marks) || engineState.selfMarks)[qKey(sec.id, q.num)], pts = q.points || 4;
      return { answered: Boolean(raw || m), self: true, pending: !m, correct: m === "right", partial: m === "half", partialPts: m === "right" ? pts : m === "half" ? Math.round(pts / 2) : 0, maxPts: pts, caseHint: false };
    }
    if (!raw) return { answered: false, correct: false, partial: false, partialPts: 0, maxPts: q.points || 4, caseHint: false };

    if (sec.type === "multi_mcq") {
      const ansLetters = parseMultiLetters(q.answer);
      const userLetters = parseMultiLetters(raw);
      const maxPts = q.points || 4;
      if (!userLetters.length) return { answered: false, correct: false, partial: false, partialPts: 0, maxPts, caseHint: false };
      const ansSet = new Set(ansLetters);
      const hasWrong = userLetters.some((l) => !ansSet.has(l));
      const hitCount = userLetters.filter((l) => ansSet.has(l)).length;
      const exact = !hasWrong && hitCount === ansSet.size && ansSet.size > 0;
      const partial = !hasWrong && hitCount > 0 && hitCount < ansSet.size;
      const partialPts = exact ? maxPts : partial ? (hitCount >= 2 ? 3 : 2) : 0;
      return { answered: true, correct: exact, partial, hitCount, partialPts, maxPts, caseHint: false };
    }

    if (sec.type === "fill" || ((sec.type === "mcq" || sec.type === "cloze") && (!Array.isArray(q.options) || q.options.length === 0))) {
      const accepted = String(q.answer || "")
        .split("|")
        .map((s) => normalizeFillAnswer(s))
        .filter(Boolean);
      const userNorm = normalizeFillAnswer(raw);
      const userCompact = userNorm.replace(/\s+/g, "").toLowerCase();
      if (accepted.some((ans) => ans === userNorm)) return { answered: true, correct: true, caseHint: false };
      if (accepted.some((ans) => ans.toLowerCase() === userNorm.toLowerCase())) return { answered: true, correct: true, caseHint: true };
      if (accepted.some((ans) => ans.replace(/\s+/g, "").toLowerCase() === userCompact)) return { answered: true, correct: true, caseHint: false };
      // 句子型答案：忽略句中标点（逗号、句号、问号、引号等）的差异，撇号仍需一致（it's ≠ its）
      // 仅用于英语卷（数学/物理等数值答案中的小数点、冒号不可忽略）
      const isEnglishPaper = paper && /英语|english/i.test(String(paper.subject || ""));
      const userLoose = isEnglishPaper ? looseFillPunct(userNorm) : "";
      if (userLoose && accepted.some((ans) => looseFillPunct(ans) === userLoose)) return { answered: true, correct: true, caseHint: false };
      return { answered: true, correct: false, caseHint: false };
    }

    const userLetter = getOptionLetter(raw);
    const ansLetter = getOptionLetter(q.answer);
    return { answered: true, correct: userLetter === ansLetter, caseHint: false };
  }

  function isSectionGraded(secId) {
    return engineState.submitted || engineState.checkedSections.has(secId);
  }

  function computePaperStats(paper, answersMap) {
    let total = 0;
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    let pending = 0;
    (paper.sections || []).forEach((sec) => {
      if (sec.type === "writing" || !sec.questions) return;
      sec.questions.forEach((q) => {
        total += 1;
        const val = answersMap[qKey(sec.id, q.num)];
        const res = evaluateQuestion(sec, q, val);
        if (res.pending) pending += 1;
        if (res.answered) {
          answered += 1;
          if (res.pending) return;
          if (res.correct) correct += 1;
          else wrong += 1;
        }
      });
    });
    const gradable = total - pending;
    const accuracy = gradable > 0 ? Math.round((correct / gradable) * 100) : 0;
    return { total, answered, correct, wrong, accuracy, pending, gradable };
  }

  function countEnglishWords(text) {
    const cleaned = String(text || "").trim();
    if (!cleaned) return 0;
    const tokens = cleaned.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g);
    return tokens ? tokens.length : 0;
  }

  // 同义答案较多时（如情景运用整句的多种写法）只列出前 3 种，其余以“等 N 种写法”概括
  const MAX_SHOWN_ALT_ANSWERS = 3;

  function formatDisplayAnswer(ansStr) {
    const same = (x) => normalizeFillAnswer(x).replace(/\s+/g, "").replace(/[，；、]/g, ",").replace(/[−–—]/g, "-").toLowerCase();
    const parts = String(ansStr || "").split("|").map((s) => s.trim()).filter(Boolean);
    if (parts.length <= 1) return renderRichText(parts[0] || "");
    const seen = new Set([same(parts[0])]);
    const alts = parts.slice(1).filter((x) => { const k = same(x); if (seen.has(k)) return false; seen.add(k); return true; });
    if (!alts.length || subjectNow() === "数学" || subjectNow() === "物理") return renderRichText(parts[0]);
    return `${renderRichText(parts[0])}<span class="alt-ans-note">也可以写：${alts.slice(0, MAX_SHOWN_ALT_ANSWERS).map((x) => renderRichText(x)).join("；")}${alts.length > MAX_SHOWN_ALT_ANSWERS ? ` 等 ${alts.length} 种` : ""}</span>`;
  }

  // 纯文本版（Word 导出用）：同样只列前几种同义写法
  function formatPlainAnswer(ansStr) {
    const parts = String(ansStr || "").split("|").map((s) => s.trim()).filter(Boolean);
    if (parts.length <= 1 + MAX_SHOWN_ALT_ANSWERS) return parts.join(" / ");
    return `${parts.slice(0, 1 + MAX_SHOWN_ALT_ANSWERS).join(" / ")} 等（共 ${parts.length} 种写法均可）`;
  }

  // ==================== 专注计时器 ====================
  function timerText() {
    const m = engineState.mock && !engineState.submitted ? engineState.mock.min * 60 - engineState.elapsedSec : engineState.elapsedSec;
    return formatTimer(Math.max(0, m));
  }
  function updateTimerDisplays() {
    const left = locked() ? engineState.mock.min * 60 - engineState.elapsedSec : Infinity;
    document.querySelectorAll("[data-timer-text]").forEach((el) => { el.textContent = timerText(); });
    document.querySelectorAll(".x-time").forEach((b) => { b.classList.toggle("is-paused", !engineState.timerRunning && !engineState.submitted); b.classList.toggle("is-low", left <= 300); });
  }

  function startTimer() {
    stopTimerHandle();
    engineState.timerRunning = true;
    // 锁屏、切到别的应用时浏览器会停掉或放慢定时器，所以按真实时间算：
    // 模拟考照常走时；平时练习只计页面开着的时间
    let last = Date.now(), saved = engineState.elapsedSec;
    engineState.timerHandle = setInterval(() => {
      const now = Date.now(), gone = Math.floor((now - last) / 1000);
      if (!engineState.paper || !engineState.timerRunning) { last = now; return; }
      if (gone < 1) return;
      last += gone * 1000;
      const before = engineState.elapsedSec;
      engineState.elapsedSec += locked() ? gone : Math.min(gone, 2);
      updateTimerDisplays();
      if (locked()) {
        const end = engineState.mock.min * 60, left = end - engineState.elapsedSec;
        if (left <= 0) { engineState.elapsedSec = end; submitFullPaper(true); return; }
        if (left <= 300 && end - before > 300) UI.toast("离交卷还有 5 分钟");
      }
      if (engineState.elapsedSec - saved >= 15) { saved = engineState.elapsedSec; savePaperProgress(); }
    }, 1000);
    updateTimerDisplays();
  }

  function stopTimerHandle() {
    if (engineState.timerHandle) {
      clearInterval(engineState.timerHandle);
      engineState.timerHandle = null;
    }
  }

  function toggleTimer() {
    if (engineState.timerRunning) {
      engineState.timerRunning = false;
      stopTimerHandle();
      savePaperProgress();
      updateTimerDisplays();
    } else {
      startTimer();
    }
  }

  // ==================== 英文原文与范文语音朗读 ====================
  function stopSpeech() {
    engineState.readAll = null;
    if (window.QCAudio && window.QCAudio.sequenceActive && window.QCAudio.sequenceActive()) window.QCAudio.stopSequence();
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    engineState.speakingKey = null;
    document.querySelectorAll(".tr-sent.is-reading").forEach((el) => el.classList.remove("is-reading"));
    document.querySelectorAll("[data-speak-key]").forEach((btn) => {
      btn.innerHTML = `${ICO.sound}${escapeHTML(btn.dataset.speakLabel || "朗读")}`;
      btn.classList.remove("on");
    });
  }

  function toggleSpeakText(key, rawText, btnEl) {
    if (!("speechSynthesis" in window)) {
      UI.toast("当前浏览器暂不支持语音朗读，建议使用 Chrome / Edge / Safari");
      return;
    }
    if (engineState.speakingKey === key) {
      stopSpeech();
      return;
    }
    stopSpeech();
    const cleaned = String(rawText || "")
      .replace(/<[^>]+>/g, " ")
      .replace(/_{2,}\d+_{2,}/g, " blank ")
      .replace(/\b\d+\.\s*_{3,}/g, " blank ")
      .replace(/\(\d+\)\s*_{3,}/g, " blank ")
      .replace(/\*\*/g, "")
      .replace(/\s+/g, " ")
      .trim();
    if (!cleaned) return;

    const utter = new SpeechSynthesisUtterance(cleaned);
    utter.lang = engineState.paper && engineState.paper.subject === "英语" ? "en-US" : "zh-CN";
    utter.rate = engineState.speechRate || 0.95;
    utter.onstart = () => {
      engineState.speakingKey = key;
      if (btnEl) {
        btnEl.innerHTML = `${ICO.pause}停止朗读`;
        btnEl.classList.add("on");
      }
    };
    utter.onend = () => { if (engineState.speakingKey === key) stopSpeech(); };
    utter.onerror = () => { if (engineState.speakingKey === key) stopSpeech(); };
    window.speechSynthesis.speak(utter);
  }

  // ==================== 逐句对照翻译 ====================
  function hasTranslation(sec) {
    return Boolean(sec && Array.isArray(sec.translation) && sec.translation.length);
  }

  function sectionHasBlanks(sec) {
    if (sec.type === "cloze" || sec.type === "gap75" || sec.type === "fill") return true;
    // 补全对话等以选择题形式出现但正文带空的大题：译文里填好了所有空，同样要等核对后再自动展开
    return Array.isArray(sec.translation) && sec.translation.some((t) => /\[\[\d+\|/.test(String((t && t.en) || "")));
  }

  // 自动展开：点开本大题任一小题的解析 / 全卷解析 / 本大题已核对。
  // 有空的大题（完形、七选五、填空）在核对前不随单题解析自动展开，避免提前看到其它空的答案。
  function isTranslationOn(sec) {
    if (locked()) return false;
    const mode = engineState.transMode[sec.id];
    if (mode === "on") return true;
    if (mode === "off") return false;
    if (sec.type === "writing") return true; // 范文默认逐句对照（范文本身已需点开才显示）
    if (engineState.showAllHandouts || isSectionGraded(sec.id)) return true;
    if (sectionHasBlanks(sec)) return false;
    const prefix = `${sec.id}__`;
    for (const k of engineState.openQuestionKeys) {
      if (k.startsWith(prefix)) return true;
    }
    return false;
  }

  function renderTransEnglish(str) {
    let safe = escapeHTML(typo(str, subjectNow() === "语文" ? "语文" : "英语"));
    safe = safe.replace(/&lt;u&gt;([\s\S]*?)&lt;\/u&gt;/gi, "<u>$1</u>");
    safe = safe.replace(/\[\[(\d+)\|([^\]]+?)\]\]/g, '<span class="tr-fill"><span class="tr-fill-num">$1</span>$2</span>');
    safe = safe.replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>").replace(/\*\*/g, "");
    return safe;
  }

  // ==================== 单词本：每个生词旁的“加入单词本”按钮 ====================
  function vbCleanEn(en) {
    return String(en || "")
      .replace(/\[\[\d+\|([^\]]+?)\]\]/g, "$1")
      .replace(/<\/?u>/gi, "")
      .replace(/\*\*/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function vbBtnHTML(sec, w, pos, zh, en, enzh, find) {
    const word = String(w || "").trim();
    if (!word || !sec || subjectNow() === "语文") return "";
    const vb = window.QuanchengVocab;
    const saved = Boolean(vb && vb.isSaved && vb.isSaved(word));
    const tip = saved ? "已在单词本中（点击管理）" : "加入单词本";
    return `<button type="button" class="vb-add${saved ? " is-saved" : ""}" data-vb-add="1" data-vb-w="${escapeHTML(word)}" data-vb-pos="${escapeHTML(pos || "")}" data-vb-zh="${escapeHTML(zh || "")}" data-vb-en="${escapeHTML(vbCleanEn(en))}" data-vb-enzh="${escapeHTML(enzh || "")}" data-vb-sec="${escapeHTML(sec.id)}"${find ? ' data-vb-find="1"' : ""} title="${tip}" aria-label="${escapeHTML(word)}：${tip}">${saved ? "✓" : "+"}</button>`;
  }

  // “word 释义”式的讲义词条拆成英文与中文
  // 发音（本站录音优先，qc-audio.js）
  function sayWordHTML(w, pos) {
    const A = window.QCAudio;
    return A && A.wordUrl(w, pos) ? A.wordBtnHTML(w, pos, "say-chip") : "";
  }
  function saySentHTML(en) {
    const A = window.QCAudio;
    const pid = engineState.paper && engineState.paper.id;
    return A && pid && A.sentenceUrl(en, pid) ? A.sentenceBtnHTML(en, pid, "say-tr") : "";
  }

  function vbSplitVocab(str) {
    const t = String(str || "").trim();
    const m = t.match(/^(.*?)(?:\s+((?:n|v|vt|vi|adj|adv|prep|conj|pron|num|phr|art|int|aux)\.(?:\s*[&/]\s*(?:n|v|adj|adv)\.)?))?\s*([\u3000-\u9fff（(【].*)$/);
    if (!m || !/[A-Za-z]/.test(m[1] || "")) return null;
    return { w: m[1].trim(), pos: (m[2] || "").trim(), zh: (m[3] || "").trim() };
  }

  // 逐句语法点（translation[*].grammar：[{ g: "定语从句·where", part, note }]）
  function renderGrammarHTML(item) {
    const G = Array.isArray(item.grammar) ? item.grammar : [];
    if (!G.length) return "";
    return `<div class="tr-gram">${G.map((p) => {
      const parts = String(p.g || "").split("·");
      const name = parts[0].trim(), sub = parts.slice(1).join("·").trim();
      return `<div class="tr-g"><span class="tr-g-tag">${escapeHTML(name)}${sub ? `<em>${escapeHTML(sub)}</em>` : ""}</span><span class="tr-g-part">${escapeHTML(typo(p.part || "", "英语"))}</span><span class="tr-g-note">${escapeHTML(typo(p.note || "", "英语"))}</span></div>`;
    }).join("")}</div>`;
  }

  function renderGrammarSummaryHTML(sec) {
    const map = new Map();
    let idx = 0, total = 0;
    sec.translation.forEach((item) => {
      if (!item || !item.en) return;
      const i = idx++;
      (Array.isArray(item.grammar) ? item.grammar : []).forEach((p) => {
        const name = String(p.g || "").split("·")[0].trim();
        if (!name) return;
        if (!map.has(name)) map.set(name, []);
        map.get(name).push({ i, part: p.part || "" });
        total++;
      });
    });
    if (!map.size) return "";
    const rows = [...map.entries()].sort((a, b) => b[1].length - a[1].length);
    return `
      <details class="tr-gram-sum">
        <summary>本篇语法汇总<span class="tr-gs-hint">${map.size} 类，共 ${total} 处，点一下跳到原句</span></summary>
        <div class="tr-gs-list">${rows.map(([name, arr]) => `
          <div class="tr-gs-row"><span class="tr-g-tag">${escapeHTML(name)}</span><span class="tr-gs-count">${arr.length} 处</span>
            <span class="tr-gs-parts">${arr.map((x) => `<button type="button" class="tr-gs-jump" data-gram-jump="${escapeHTML(sec.id)}|${x.i}">${escapeHTML(x.part)}</button>`).join("")}</span></div>`).join("")}
        </div>
      </details>`;
  }

  function sectionHasGrammar(sec) {
    return hasTranslation(sec) && sec.translation.some((t) => t && Array.isArray(t.grammar) && t.grammar.length);
  }

  function renderTranslationHTML(sec) {
    const paras = [];
    let idx = 0;
    sec.translation.forEach((item) => {
      if (!item || !item.en) return;
      const entry = { item, i: idx++ };
      const last = paras[paras.length - 1];
      const p = item.para == null ? (last ? last.para : 0) : item.para;
      if (!last || last.para !== p) paras.push({ para: p, items: [entry] });
      else last.items.push(entry);
    });
    return paras.map((g) => `
      <div class="tr-para">
        ${g.items.map(({ item, i }) => {
          const words = Array.isArray(item.words) && item.words.length
            ? `<div class="tr-words">${item.words.map((w) => `<span class="tr-word"><b>${escapeHTML(w.w)}</b>${w.pos ? `<i>${escapeHTML(w.pos)}</i>` : ""}${escapeHTML(w.zh || "")}${sayWordHTML(w.w, w.pos)}${vbBtnHTML(sec, w.w, w.pos, w.zh, item.en, item.zh)}</span>`).join("")}</div>`
            : "";
          return `
            <div class="tr-sent${item.heading ? " tr-heading" : ""}" data-tr-sec="${escapeHTML(sec.id)}" data-tr-i="${i}">
              <div class="tr-en">${renderTransEnglish(item.en)}${saySentHTML(item.en)}</div>
              ${item.zh ? `<div class="tr-zh">${escapeHTML(typo(item.zh)).replace(/\*\*/g, "")}</div>` : ""}
              ${renderGrammarHTML(item)}
              ${words}
            </div>`;
        }).join("")}
      </div>`).join("") + renderGrammarSummaryHTML(sec);
  }

  // ==================== 整篇连读（本站录音逐句连续播放，当前句高亮） ====================
  function readAllItems(sec) {
    const A = window.QCAudio;
    const pid = engineState.paper && engineState.paper.id;
    if (!A || !A.playSequence || !pid || !hasTranslation(sec)) return null;
    const list = sec.translation.filter((t) => t && t.en);
    let recorded = 0;
    const items = list.map((t, k) => {
      const url = A.sentenceUrl(t.en, pid);
      if (url) recorded++;
      const nx = list[k + 1];
      const newPara = nx && nx.para != null && t.para != null && nx.para !== t.para;
      return { url, text: A.cleanEn(t.en), gap: t.heading || newPara ? 600 : 160 };
    });
    return recorded ? items : null;
  }

  function readAllBtnHTML(sec, secIdx) {
    if (locked() || !readAllItems(sec)) return "";
    const key = `readall_${sec.id}`;
    const spoiler = sec.type !== "writing" && sectionHasBlanks(sec) && !isSectionGraded(sec.id) && !engineState.showAllHandouts;
    const label = spoiler ? "整篇连读（含答案）" : "整篇连读";
    const on = engineState.speakingKey === key;
    return `<button type="button" class="x-tool read-all-btn ${on ? "on" : ""}" data-read-all="${escapeHTML(sec.id)}" data-speak-key="${escapeHTML(key)}" data-speak-label="${label}" title="从第一句连续读到最后一句，读到哪句亮哪句">${on ? `${ICO.pause}停止连读` : `${ICO.sound}${label}`}</button>`;
  }

  function grammarToggleHTML(sec) {
    if (!sectionHasGrammar(sec)) return "";
    const on = engineState.prefs.showGrammar !== false;
    return `<button type="button" class="x-tool gram-toggle ${on ? "on" : ""}" data-toggle-gram="1" title="显示或隐藏每句下面的语法点">语法点</button>`;
  }

  function inViewport(el) {
    const r = el.getBoundingClientRect();
    return r.bottom > 60 && r.top < (window.innerHeight || document.documentElement.clientHeight) - 40;
  }

  function updateReadAllUI(scroll) {
    const ra = engineState.readAll;
    document.querySelectorAll("[data-read-all]").forEach((btn) => {
      const on = ra && btn.dataset.speakKey === ra.key;
      btn.innerHTML = on ? `${ICO.pause}停止连读 ${ra.i + 1}/${ra.n}` : `${ICO.sound}${escapeHTML(btn.dataset.speakLabel || "整篇连读")}`;
      btn.classList.toggle("on", Boolean(on));
    });
    const prev = document.querySelector(".tr-sent.is-reading");
    const wasVisible = prev ? inViewport(prev) : false;
    document.querySelectorAll(".tr-sent.is-reading").forEach((el) => el.classList.remove("is-reading"));
    if (!ra) return;
    const el = [...document.querySelectorAll(".tr-sent[data-tr-i]")].find((x) => x.dataset.trSec === ra.secId && x.dataset.trI === String(ra.i));
    if (!el) return;
    el.classList.add("is-reading");
    if (scroll && (ra.i === 0 || wasVisible) && !inViewport(el)) el.scrollIntoView({ block: "center", behavior: "smooth" });
  }

  function startReadAll(secId, btn) {
    const sec = (engineState.paper && engineState.paper.sections || []).find((x) => x.id === secId);
    const key = btn.dataset.speakKey;
    if (engineState.speakingKey === key) { stopSpeech(); updateReadAllUI(); return; }
    stopSpeech();
    const items = sec && readAllItems(sec);
    if (!items) return;
    engineState.speakingKey = key;
    engineState.readAll = { key, secId, i: 0, n: items.length };
    updateReadAllUI(true);
    window.QCAudio.playSequence(items, {
      onIndex: (i, n) => {
        if (!engineState.readAll || engineState.readAll.key !== key) return;
        engineState.readAll.i = i; engineState.readAll.n = n;
        updateReadAllUI(true);
      },
      onStop: () => {
        if (!engineState.readAll || engineState.readAll.key !== key) return;
        engineState.readAll = null;
        if (engineState.speakingKey === key) engineState.speakingKey = null;
        updateReadAllUI();
      },
    });
  }

  function renderTransToggleHTML(sec, secIdx, on) {
    if (!hasTranslation(sec) || sec.type === "writing" || locked()) return "";
    const spoiler = !on && sectionHasBlanks(sec) && !isSectionGraded(sec.id) && !engineState.showAllHandouts;
    return `<button type="button" class="x-tool tr-toggle ${on ? "on" : ""}" data-toggle-trans="${escapeHTML(sec.id)}">${on ? "只看原文" : spoiler ? "逐句翻译（含答案）" : "逐句翻译"}</button>`;
  }

  // ==================== 渲染原文（含语音听读工具条与联动空格） ====================
  function renderPassageHTML(sec, secIdx) {
    if (!sec.passage) {
      // 阅读材料只有图片（海报、表格、流程图等）时，仍提供图中文字的逐句对照翻译
      if (sec.type === "writing" || !hasTranslation(sec)) return "";
      const imgTransOn = isTranslationOn(sec);
      return `
      <div class="exam-passage-shell${imgTransOn ? " is-bilingual" : ""}">
        <div class="passage-toolbar">
          <span class="passage-bar-label">${imgTransOn ? "图中文字对照" : "看图阅读"}</span>
          <div class="passage-bar-actions">
            ${renderTransToggleHTML(sec, secIdx, imgTransOn)}
            ${imgTransOn ? grammarToggleHTML(sec) : ""}
            ${readAllBtnHTML(sec, secIdx)}
          </div>
        </div>
        ${imgTransOn
          ? `<div class="exam-passage exam-passage-bilingual">${renderTranslationHTML(sec)}</div>`
          : `<div class="exam-passage passage-img-note">这篇阅读材料是图片，看上面的图作答。做完后点“逐句翻译”，可以看图中全部文字的中英对照。</div>`}
      </div>
    `;
    }
    const qByNum = {};
    (sec.questions || []).forEach((q) => {
      qByNum[String(q.num)] = q;
    });

    const secGraded = isSectionGraded(sec.id);
    function buildInlineBlankBtn(numStr, rawMatch) {
      const q = qByNum[numStr];
      if (!q) return rawMatch;
      const key = qKey(sec.id, q.num);
      const userVal = String(engineState.answers[key] || "").trim();
      let displayVal = "";
      let cls = "inline-blank";

      if (userVal) {
        cls += " filled";
        if (sec.type === "cloze" && q.options) {
          const pickedOpt = q.options.find((o) => getOptionLetter(o) === getOptionLetter(userVal));
          displayVal = pickedOpt ? getOptionBody(pickedOpt) : userVal;
        } else {
          displayVal = userVal;
        }
      }

      if (secGraded) {
        const res = evaluateQuestion(sec, q, userVal);
        if (!res.pending) cls += res.correct ? " is-correct" : " is-wrong";
      }

      const content = displayVal
        ? `<span class="blank-num">${numStr}</span><span class="blank-val">${escapeHTML(typo(displayVal))}</span>`
        : `<span class="blank-num">${numStr}</span><span class="blank-placeholder"></span>`;

      return `<button type="button" class="${cls}" data-jump-q="${escapeHTML(key)}" title="点击跳转到第 ${numStr} 题">${content}</button>`;
    }

    let html = paras(renderRichText(sec.passage));
    html = html.replace(/_{2,}(\d+)_{2,}/g, (m, numStr) => buildInlineBlankBtn(numStr, m));
    html = html.replace(/(^|[\s>])(\d+)\.\s*_{3,}/g, (m, lead, numStr) => `${lead}${buildInlineBlankBtn(numStr, m)}`);
    html = html.replace(/\((\d+)\)\s*_{3,}/g, (m, numStr) => buildInlineBlankBtn(numStr, m));

    const isEn = subjectNow() === "英语";
    const speakKey = `passage_${sec.id}`;
    const isSpeaking = engineState.speakingKey === speakKey;
    const transOn = sec.type !== "writing" && hasTranslation(sec) && isTranslationOn(sec);
    const pStyleCls = sec.passageStyle ? ` qc-pstyle-${escapeHTML(sec.passageStyle)}` : "";
    const bodyHTML = transOn
      ? `<div class="exam-passage exam-passage-bilingual${pStyleCls}">${renderTranslationHTML(sec)}</div>`
      : `<div class="exam-passage${pStyleCls}">${html}</div>`;
    return `
      <div class="exam-passage-shell${transOn ? " is-bilingual" : ""}">
        <div class="passage-toolbar">
          <span class="passage-bar-label">${transOn ? "逐句对照" : isEn ? "原文" : "选文"}</span>
          <div class="passage-bar-actions">
            ${renderTransToggleHTML(sec, secIdx, transOn)}
            ${transOn ? grammarToggleHTML(sec) : ""}
            ${readAllBtnHTML(sec, secIdx) || (isEn && !locked() ? `<button type="button" class="x-tool ${isSpeaking ? "on" : ""}" data-speak-key="${escapeHTML(speakKey)}" data-speak-passage="${escapeHTML(sec.id)}" data-speak-label="听原文">${isSpeaking ? `${ICO.pause}停止朗读` : `${ICO.sound}听原文`}</button>` : "")}
          </div>
        </div>
        ${bodyHTML}
      </div>
    `;
  }

  // 空行分段：语文按试卷习惯首行缩进两字，其他学科段间留小空隙
  function paras(html) {
    if (!/(?:<br\s*\/?>\s*){2,}/.test(html)) return html;
    const cn = subjectNow() === "语文" && !/<(?:center|kai|p|div|table)\b|class="qc-/.test(html);
    const l = html.split(/(?:<br\s*\/?>\s*){2,}/).filter((x) => x.trim());
    if (!cn) return l.join('<span class="pg"></span>');
    const t = l.length > 1 && l[0].replace(/<[^>]+>/g, "").length < 26 && !/[。！？；]$/.test(l[0]) ? `<p class="pt">${l.shift().replace(/<br\s*\/?>/g, "<br>")}</p>` : "";
    return t + l.map((x) => `<p class="pi">${x.replace(/^(?:\s|<br\s*\/?>)+/, "")}</p>`).join("");
  }

  // ==================== 题目 ====================
  // 无录音原文的听力题：只给原卷答案，不展示解析与讲义
  function isListeningNoScript(sec) {
    if (!sec) return false;
    const isListening = /听力/.test(String(sec.title || "")) || /listen/i.test(String(sec.id || ""));
    return isListening && !String(sec.passage || "").trim() && !sec.transcript;
  }

  function renderOptionZh(zhMap, letter) {
    const zh = zhMap && typeof zhMap === "object" ? zhMap[letter] : "";
    return zh ? `<span class="opt-zh">${escapeHTML(String(zh))}</span>` : "";
  }

  // 解析是否展开：手动收起 > 手动展开 > 全部展开 > 批改后只自动展开没做对的题。模拟考试交卷前一律不显示。
  function isAnaOpen(sec, key, res) {
    if (engineState.mock && !engineState.submitted) return false;
    if (engineState.closedKeys.has(key)) return false;
    if (engineState.openQuestionKeys.has(key) || engineState.showAllHandouts) return true;
    return isSectionGraded(sec.id) && !res.correct;
  }

  function figRatio(html) {
    const m = html.match(/<img[^>]*?width="(\d+)" height="(\d+)"/);
    if (m) return +m[1] / +m[2];
    const v = html.match(/viewBox="[\d.\s-]*?([\d.]+)\s+([\d.]+)"/);
    return v ? +v[1] / +v[2] : 0;
  }
  function figWidth(html, max) {
    const m = html.match(/<img[^>]*?width="(\d+)"/);
    return m ? Math.min(max, Math.max(120, Math.round(+m[1] / 1.6))) : max;
  }

  function renderFigure(id, title, kind) {
    const html = getIllustrationSVG(id);
    if (!html) return "";
    const r = figRatio(html);
    // 横长图放在题干下面占满宽度；方图、竖图放在题干右侧，和纸质试卷一致
    const wide = kind === "answer" || kind === "section" || !r || r >= 1.75;
    const w = figWidth(html, kind === "section" ? 760 : wide ? (r > 3 ? 760 : 600) : r < 0.8 ? 220 : 280);
    return `<figure class="x-fig ${wide ? "is-wide" : "is-side"}" style="--fw:${w}px" data-zoom-svg="${escapeHTML(id)}" data-zoom-title="${escapeHTML(title)}"><div class="x-fig-in">${html}</div><button type="button" class="x-fig-z" aria-label="放大查看配图">${ICO.zoom}</button></figure>`;
  }

  // 选项排成 4 / 2 / 1 列：按最长选项的显示宽度决定，绝不出现 3+1 的孤行
  function optCols(opts) {
    if (opts.length !== 4 && opts.length !== 2) return opts.length === 3 ? 3 : 1;
    const w = Math.max(...opts.map((o) => [...getOptionBody(o).replace(/<[^>]+>/g, "").replace(/\$/g, "")].reduce((n, c) => n + (c.charCodeAt(0) > 0x2e80 ? 1 : 0.55), 0)));
    return w <= 8.5 && opts.length === 4 ? 4 : w <= 20 ? 2 : 1;
  }

  // 解析正文：每一步单独成行、步骤名对齐在左侧；逐个选项的判断排成“逐项看”；短横线开头的排成列表
  const RE_STEP = /^(?:\*\*)?\s*([①-⑳])\s*(?:\*\*)?\s*([^：:*\n，。（(]{1,8}?)\s*(?:\*\*)?\s*[：:]\s*(?:\*\*)?\s*([\s\S]*)$/;
  const RE_NAME = /^(?:\*\*\s*([^*：:\n，。]{2,12}?)\s*[：:]?\s*\*\*\s*[：:]?|【([^】\n]{2,18})】\s*[：:]?|(官方答案|参考答案|评分标准|易错提醒|易错点|注意|点评|小结|总结|解析|分析|证明|解|答)\s*[：:])\s*([\s\S]+)$/;
  const RE_OPT = /^(?:[-•·]\s*)?(?:\*\*)?\s*([A-G])\s*(?:选?项)?\s*[（(]?\s*(正确|错误|符合题意|不符合题意|不正确|不符合|符合|对|错|[✓✔√✗✘×])\s*[）)]?\s*(?:\*\*)?\s*[：:，,。—-]*\s*(?:\*\*)?\s*([\s\S]*)$/;
  function renderAnalysis(text, answer) {
    const lines = String(text || "").replace(/(^|\n|[。；])\s*(?:\*\*)?(?:官方|参考)答案(?:\*\*)?[：:]\s*(?:\*\*)?([^\n]{1,60}?)(?:\*\*)?[。.]?\s*(?=\n|$)/g, (m, a, b) => (b.replace(/\s/g, "") === String(answer || "").split("|")[0].replace(/\s|[。.]$/g, "") ? a : m))
      // “A 错误：……；B 正确：……”写在一段里的，拆成每项一行
      .replace(/([；;。])\s*(?=(?:\*\*)?[A-G]\s*(?:选?项)?\s*(?:正确|错误|不正确|对|错)\s*(?:\*\*)?\s*[：:，,])/g, "$1\n").split(/\n+/).map((x) => x.trim()).filter(Boolean);
    const blocks = [], last = () => blocks[blocks.length - 1];
    lines.forEach((ln) => {
      if (/^\|.+\|$/.test(ln)) {                          // 表格的几行要连在一起才能画成表
        const t = last() && last().t;
        if (!t) return blocks.push({ t: [ln] });
        return typeof t[t.length - 1] === "string" && /\|$/.test(t[t.length - 1]) && /^\|/.test(t[t.length - 1]) ? void (t[t.length - 1] += "\n" + ln) : void t.push(ln);
      }
      const m = ln.match(RE_STEP);
      if (m) return blocks.push({ k: m[2], t: [m[3]] });
      const o = ln.match(RE_OPT);
      if (o) { if (!last() || !last().o) blocks.push({ o: [] }); return last().o.push([o[1], !/错|不|[✗✘×]/.test(o[2]), o[3]]); }
      const cap = ln.match(/^(?:\*\*)?【([^】\n]{2,14})】\s*[：:]?(?:\*\*)?$/);   // 单独成行的小标题
      if (cap) return /精析|详解|解析|答案/.test(cap[1]) ? undefined : void blocks.push({ k: cap[1], t: [] });
      const b = ln.match(/^[-•·]\s+([\s\S]*)$/);
      if (b) { if (!last() || last().o) blocks.push({ t: [] }); return last().t.push({ li: b[1] }); }
      const h = ln.match(RE_NAME);
      if (h) return blocks.push({ k: h[1] || h[2] || h[3], t: [h[4]] });
      const n = lines.length > 1 && ln.match(/^([①-⑳]|[（(]\d+[）)])\s*([\s\S]*)$/);
      if (n) return blocks.push({ no: n[1].replace("(", "（").replace(")", "）"), t: [n[2]] });
      if (blocks.length && (last().k || last().no)) return last().t.push(ln);
      blocks.push({ t: [ln] });
    });
    const body = (t) => t.map((x, i) => (x.li !== undefined ? `${i && t[i - 1].li !== undefined ? "" : '<ul class="x-ul">'}<li>${renderRichText(x.li)}</li>${t[i + 1] && t[i + 1].li !== undefined ? "" : "</ul>"}` : /^\|/.test(x) ? renderRichText(x) : `<p>${renderRichText(x)}</p>`)).join("");
    const mixed = blocks.some((b) => b.k || b.o);         // 有文字标签时，（1）（2）也用同样宽的标签列，左边对齐
    return blocks.filter((b) => b.o || b.t.length).map((b) => {
      if (b.o) return `<div class="x-step"><b class="x-lab">逐项看</b><div><ul class="ms-opts">${b.o.map(([l, ok, t]) => `<li class="${ok ? "ok" : "bad"}"><b>${l}</b><i>${ok ? ICO.check : ICO.cross}<span class="sr">${ok ? "正确" : "错误"}</span></i><div>${t ? renderRichText(t) : ok ? "正确" : "错误"}</div></li>`).join("")}</ul></div></div>`;
      if (b.k) return `<div class="x-step ${b.k.length > 4 ? "is-long" : ""} ${/易错|注意/.test(b.k) ? "is-trap" : ""}"><b class="x-lab">${escapeHTML(b.k)}</b><div>${body(b.t)}</div></div>`;
      if (b.no) return `<div class="x-step ${mixed ? "" : "is-no"}"><b class="x-lab">${escapeHTML(b.no)}</b><div>${body(b.t)}</div></div>`;
      return `<div class="x-para">${body(b.t)}</div>`;
    }).join("");
  }

  // 整道题就是作图（数据里的 mode: "draw" 也用在需要自己判分的计算题上，不能只看它）
  const onlyDraw = (q) => q.mode === "draw" && /画|作图|作出|补全|补充完整|连接|连线|标出|描|尺规|示意图|电路图|光路|改接|在图/.test(String(q.stem || "")) && !/[（(][2２][)）]|②/.test(String(q.stem || ""));

  // 输入框里的提示：只说格式（几个空、要不要单位），绝不能带出答案
  function fillHint(q) {
    const a = String([].concat(q.answer || "")[0]).split("|")[0], n = a.split(/[；;]/).filter((x) => x.trim()).length;
    if (n > 1) return /[（(][1-9１-９①-⑨][)）]/.test(a) ? "按小题顺序写，中间用分号隔开" : `${"零一二三四五六七八九十"[n] || n}个空，中间用分号隔开`.replace("二个", "两个");
    if (/^[-−]?[\d.]+(?:[×x*]10\S*)?\s*(?:[a-zA-ZΩ℃%°μ]|米|秒|千克|牛|焦|元|度|分)/.test(a) && !/_{2,}\s*(?:[a-zA-ZΩ℃%°μ]|米|秒|千克|牛|焦|元|度|分)/.test(String(q.stem || ""))) return "写出结果，带单位";
    return "填写答案，按回车到下一题";
  }

  function renderControl(sec, q, key, userVal, res, showZh) {
    const graded = isSectionGraded(sec.id) && !res.pending;
    const optZh = showZh && q.optionsZh && typeof q.optionsZh === "object" ? q.optionsZh : null;
    const optVis = getOptionVisualMap(engineState.paper, sec, q);
    const opts = Array.isArray(q.options) ? q.options : [];
    const disabled = engineState.submitted ? " disabled" : "";

    if (q.mode === "draw" || res.self) {
      const mark = engineState.selfMarks[key];
      const seen = isAnaOpen(sec, key, res);
      const btn = (v, t) => `<button type="button" class="x-self-b is-${v} ${mark === v ? "on" : ""}" data-self="${escapeHTML(key)}" data-self-v="${v}">${t}</button>`;
      return `
        ${onlyDraw(q) ? '<p class="x-hint">在草稿纸上作图，再打开解析对照参考图。</p>' : `<textarea class="x-area" rows="2" data-fill-q="${escapeHTML(key)}" placeholder="${/语文|英语/.test(subjectNow()) ? "把答案写在这里，会自动保存" : "在草稿纸上写出过程，也可以把关键步骤或结果记在这里"}"${disabled}>${escapeHTML(userVal)}</textarea>`}
        ${engineState.mock && !engineState.submitted ? "" : seen || mark ? `<div class="x-self"><span>对照答案，给自己判一下：</span>${btn("right", "做对了")}${btn("half", "对了一部分")}${btn("wrong", "没做对")}</div>` : ""}`;
    }
    if (sec.type === "gap75") {
      const letters = (opts.length ? opts : ["A", "B", "C", "D", "E", "F", "G"]).map(getOptionLetter);
      const ans = getOptionLetter(q.answer);
      return `<div class="x-pills" role="radiogroup">${letters.map((l) => {
        const on = userVal === l;
        return `<button type="button" role="radio" aria-checked="${on}" class="x-pill ${on ? "on" : ""} ${graded ? (l === ans ? "ok" : on ? "bad" : "") : ""}" data-choose-q="${escapeHTML(key)}" data-choose-val="${escapeHTML(l)}"${disabled}>${escapeHTML(l)}</button>`;
      }).join("")}</div>`;
    }
    if (!opts.length) {
      const long = String(q.answer || "").split("|")[0].length > 24;
      return `<div class="x-fill"><input type="text" class="${graded ? (res.correct ? "ok" : "bad") : ""} ${long ? "is-long" : ""}" data-fill-q="${escapeHTML(key)}" value="${escapeHTML(userVal)}" placeholder="${escapeHTML(fillHint(q))}" autocomplete="off" autocapitalize="off" spellcheck="false"${disabled} />${graded && res.caseHint ? `<p class="x-hint">拼写正确，注意大小写：${escapeHTML(String(q.answer).split("|")[0])}</p>` : ""}</div>`;
    }
    const multi = sec.type === "multi_mcq";
    const picked = new Set(multi ? parseMultiLetters(userVal) : userVal ? [getOptionLetter(userVal)] : []);
    const right = new Set(multi ? parseMultiLetters(q.answer) : [getOptionLetter(q.answer)]);
    const cols = optVis ? (opts.length === 4 ? 4 : opts.length) : optCols(opts);
    return `
      ${multi ? `<p class="x-rule">多选题：至少选两项，全对满分，漏选得部分分，错选不得分</p>` : ""}
      <div class="x-opts c${cols} ${optVis ? "is-pic" : ""}" ${multi ? 'role="group"' : 'role="radiogroup"'}>${opts.map((o) => {
        const l = getOptionLetter(o), on = picked.has(l), ok = right.has(l);
        const st = graded ? (ok ? (on || !multi ? "ok" : "miss") : on ? "bad" : "") : "";
        const pic = optVis && optVis[l] ? getIllustrationSVG(optVis[l]) : "";
        return `<button type="button" ${multi ? "" : 'role="radio"'} aria-${multi ? "pressed" : "checked"}="${on}" class="x-opt ${on ? "on" : ""} ${st}" ${multi ? `data-toggle-multi-q="${escapeHTML(key)}"` : `data-choose-q="${escapeHTML(key)}"`} data-choose-val="${escapeHTML(l)}"${disabled}>
          <span class="x-dot ${multi ? "sq" : ""}">${st === "ok" || st === "miss" ? ICO.check : st === "bad" ? ICO.cross : escapeHTML(l)}</span><span class="x-opt-t">${st ? `<i class="x-opt-l">${escapeHTML(l)}.</i> ` : ""}${pic ? `<span class="x-opt-pic">${pic}</span>` : renderRichText(getOptionBody(o))}${st === "miss" ? '<em class="x-miss">漏选</em>' : ""}${renderOptionZh(optZh, l)}</span></button>`;
      }).join("")}</div>`;
  }

  // 语文答案：一点一行，分值单独标出来
  function cnAnswer(t) {
    return String(t || "").split(/\n+/).map((x) => `<span class="cn-pt">${renderRichText(x).replace(/（(\d(?:\.\d)?\s*分)）/g, '<i class="cn-fen">$1</i>')}</span>`).join("");
  }

  function renderAnswerPanel(sec, q, key, res) {
    const listenOnly = isListeningNoScript(sec);
    const pend = isAnswerPending(q);
    const userVal = String(engineState.answers[key] || "").trim();
    const ansVis = getAnswerVisualId(engineState.paper, sec, q);
    const row = (k, body, cls) => `<div class="x-step ${cls || ""}"><b class="x-lab">${k}</b><div>${body}</div></div>`;
    const kp = String(q.keyPoint || "").trim(), core = String(q.core || "").trim();
    const vocab = q.handout && Array.isArray(q.handout.vocab) ? q.handout.vocab.filter(Boolean) : [];
    const more = listenOnly || q.solution ? "" : [
      kp && !String(q.analysis || "").includes(kp) ? row("考点", `<p>${renderRichText(kp)}</p>`, "is-kp") : "",
      core && core !== kp && !String(q.analysis || "").includes(core) ? row("讲解", `<p>${renderRichText(core)}</p>`) : "",
      q.trap && !kp.includes(q.trap) ? row("易错", `<p>${renderRichText(q.trap)}</p>`, "is-trap") : "",
      vocab.length && !hasTranslation(sec) ? row("积累", `<p class="x-voc">${vocab.map((v) => `<span>${renderRichText(String(v))}</span>`).join("")}</p>`) : ""
    ].join("");
    const wrongPick = isSectionGraded(sec.id) && !res.pending && !res.correct && !res.self && userVal;
    return `
      <div class="x-ana">
        <div class="x-ans ${!listenOnly && !pend && (res.self || String((q.solution && q.solution.answer) || q.answer || "").split("|")[0].length > 36) ? "is-long" : ""}"><span>${listenOnly ? "原卷答案" : "答案"}</span>${pend ? `<em>${listenOnly ? "原卷没有附听力答案" : "待补录"}</em>` : q.solution && q.solution.answer ? `<strong class="is-math">${/^[A-G]+$/.test(String(q.solution.answer).trim()) ? escapeHTML(q.solution.answer) : subjectNow() === "语文" ? cnAnswer(q.solution.answer) : renderMathText(q.solution.answer)}</strong>` : `<strong>${formatDisplayAnswer(q.answer)}</strong>`}${wrongPick ? `<i>你的答案：${escapeHTML(userVal)}</i>` : ""}</div>
        ${pend && !listenOnly ? '<p class="x-para">这道题的官方答案还没有补录，本题不计分，也不会进错题本。</p>' : ""}
        ${ansVis ? `<div class="x-ansfig"><b class="x-lab">参考作图</b>${renderFigure(ansVis, `第 ${q.num} 题 · 参考作图`, "answer")}</div>` : ""}
        ${q.solution && !listenOnly ? renderMathSolutionHTML(q) : ""}
        ${q.analysis && !listenOnly && !q.solution ? renderAnalysis(q.analysis, q.answer) : ""}
        ${more}
      </div>`;
  }

  function renderQuestionCardHTML(sec, secIdx, q) {
    const key = qKey(sec.id, q.num);
    const userVal = engineState.answers[key] || "";
    const res = evaluateQuestion(sec, q, userVal);
    const graded = isSectionGraded(sec.id);
    const flagged = engineState.flags.has(key);
    if (engineState.submitted && engineState.wrongOnly && (res.correct || res.pending)) return "";
    const open = isAnaOpen(sec, key, res);
    const listenOnly = isListeningNoScript(sec);
    const hideAna = engineState.mock && !engineState.submitted;
    let st = "", badge = "";
    if (graded) {
      if (res.self && res.pending) badge = '<span class="x-st is-wait">看答案后自评</span>';
      else if (res.pending) badge = '<span class="x-st is-wait">答案待补录</span>';
      else if (res.correct) { st = "is-ok"; badge = `<span class="x-st is-ok">${ICO.check}正确</span>`; }
      else if (res.partial) { st = "is-part"; badge = `<span class="x-st is-part">${res.self ? "部分正确" : `漏选，得 ${res.partialPts} 分`}</span>`; }
      else if (res.answered) { st = "is-bad"; badge = `<span class="x-st is-bad">${ICO.cross}错误</span>`; }
      else { st = "is-none"; badge = '<span class="x-st is-none">未作答</span>'; }
    }
    const visId = getQuestionVisualId(engineState.paper, sec, q);
    const fig = visId ? renderFigure(visId, `第 ${q.num} 题配图`) : "";
    const side = fig.includes("is-side");
    const stem = renderRichText(fig ? stripPictureSpoiler(q.stem) : q.stem);
    const zh = open && q.stemZh ? `<div class="q-stem-zh">${renderRichText(q.stemZh)}</div>` : "";
    const src = q.from ? `<button type="button" class="x-from" data-goto-src="${escapeHTML(`${q.from.paperId}::${q.from.secId}::${q.from.num}`)}">${escapeHTML(q.from.title)} · 第 ${escapeHTML(String(q.from.num))} 题</button>` : "";
    return `
      <article class="exam-q-card x-q ${st} ${flagged ? "is-flag" : ""}" id="qcard_${escapeHTML(key)}" data-qcard-key="${escapeHTML(key)}">
        <div class="x-q-n">${escapeHTML(q.num).replace(/^(\d+)\s*([(（].+)$/, "$1<small>$2</small>")}</div>
        <div class="x-q-b">
          <div class="${side ? "x-side" : ""}">
            <div class="x-side-m"><div class="x-stem">${stem}${zh}</div>${side ? "" : fig}${renderControl(sec, q, key, userVal, res, open)}</div>
            ${side ? fig : ""}
          </div>
          <div class="x-q-f">
            ${hideAna ? "" : `<button type="button" class="x-link ${open ? "on" : ""}" data-toggle-q-ana="${escapeHTML(key)}" aria-expanded="${open}">${open ? `收起${listenOnly ? "答案" : "解析"}` : `查看${listenOnly ? "答案" : "解析"}`}${ICO.chev}</button>`}
            <button type="button" class="x-link is-q ${flagged ? "flag" : ""}" data-flag-q="${escapeHTML(key)}" aria-pressed="${flagged}">${ICO.flag}${flagged ? "已标记" : "标记"}</button>
            ${src}${badge}
          </div>
          ${open ? renderAnswerPanel(sec, q, key, res) : ""}
        </div>
      </article>`;
  }

  // ==================== 本大题讲义（只展示专门编写的讲义；由逐题考点汇总出来的不再重复显示） ====================
  function renderSectionHandoutHTML(sec) {
    const h = sec.handout;
    if (!h || h.auto || isListeningNoScript(sec) || (engineState.mock && !engineState.submitted)) return "";
    const revealed = sec.type === "writing" || engineState.showAllHandouts || isSectionGraded(sec.id);
    const open = revealed ? !engineState.collapsedHandouts.has(sec.id) : engineState.peekedHandouts.has(sec.id);
    const core = (h.corePoints || []).filter(Boolean), voc = (h.vocabulary || []).filter(Boolean);
    if (!core.length && !voc.length && !h.tips) return "";
    return `
      <section class="x-hand ${open ? "open" : ""}">
        <button type="button" class="x-hand-h" data-toggle-handout="${escapeHTML(sec.id)}" aria-expanded="${open}"><b>本大题讲义</b><span>${open ? escapeHTML(typo(h.title || "")) : revealed ? "考点、词块与技巧" : "含解题提示，建议做完再看"}</span>${ICO.chev}</button>
        ${open ? `<div class="x-hand-b">
          ${core.length ? `<ul class="x-ul">${core.map((p) => `<li>${renderRichText(p)}</li>`).join("")}</ul>` : ""}
          ${voc.length ? `<div class="tr-words">${voc.map((v) => { const sp = vbSplitVocab(v); return `<span class="tr-word">${sp ? `<b>${escapeHTML(sp.w)}</b>${sp.pos ? `<i>${escapeHTML(sp.pos)}</i>` : ""}${escapeHTML(sp.zh)}${sayWordHTML(sp.w, sp.pos)}${vbBtnHTML(sec, sp.w, sp.pos, sp.zh, "", "", true)}` : escapeHTML(v)}</span>`; }).join("")}</div>` : ""}
          ${h.tips ? `<div class="x-step is-trap"><b class="x-lab">技巧</b><div><p>${renderRichText(h.tips)}</p></div></div>` : ""}
        </div>` : ""}
      </section>`;
  }

  // ==================== 渲染写作大题 ====================
  // ==================== 作文 · 满分写作思路（审题 → 提纲 → 逐步成文 → 满分理由 → 失分点 → 词汇句型） ====================
  function wgText(v) {
    return renderRichText(String(v == null ? "" : v));
  }

  function wgList(arr) {
    return (Array.isArray(arr) ? arr : []).filter((x) => x !== null && x !== undefined && x !== "");
  }

  // 范文中含有某段文字的那一句的中文翻译（词汇表“范文中的用法”一栏的后备中文）
  function wgSentenceItem(sec, frag) {
    const f = String(frag || "").replace(/\s+/g, " ").trim().toLowerCase();
    if (!f || !Array.isArray(sec.translation)) return null;
    return sec.translation.find((t) => t && t.en && vbCleanEn(t.en).toLowerCase().includes(f)) || null;
  }

  function wgSentenceZh(sec, frag) {
    const hit = wgSentenceItem(sec, frag);
    return hit && hit.zh ? hit.zh : "";
  }

  function renderWritingGuideHTML(sec) {
    const g = sec.writingGuide;
    if (!g || typeof g !== "object") return "";
    const blocks = [];
    const t = g.task || {};

    const facts = [
      ["文体", t.genre], ["写作对象", t.audience], ["人称", t.person], ["时态", t.tense], ["词数要求", t.wordLimit]
    ].filter((f) => f[1]);
    const points = wgList(t.points);
    const notes = wgList(t.notes);
    if (facts.length || points.length || notes.length) {
      blocks.push(`
        <section class="wg-block">
          <h4 class="wg-h"><span class="wg-no">1</span>审题：先弄清楚“写什么、写给谁、怎么写”</h4>
          ${facts.length ? `<dl class="wg-facts">${facts.map((f) => `<div><dt>${f[0]}</dt><dd>${wgText(f[1])}</dd></div>`).join("")}</dl>` : ""}
          ${points.length ? `
            <div class="wg-sub">要点清单（逐条落实到范文，一个都不能漏）</div>
            <ol class="wg-points">${points.map((p) => {
              const pt = typeof p === "string" ? { point: p } : p;
              const quotes = wgList(Array.isArray(pt.quote) ? pt.quote : [pt.quote]);
              return `<li><div class="wg-point">${wgText(pt.point)}</div>${quotes.length ? `<div class="wg-quote">${quotes.map((q) => `<div>${wgText(q)}</div>`).join("")}</div>` : ""}</li>`;
            }).join("")}</ol>` : ""}
          ${notes.length ? `<div class="wg-sub">特别注意</div><ul class="wg-notes">${notes.map((n) => `<li>${wgText(n)}</li>`).join("")}</ul>` : ""}
        </section>`);
    }

    const outline = wgList(g.outline);
    if (outline.length) {
      blocks.push(`
        <section class="wg-block">
          <h4 class="wg-h"><span class="wg-no">2</span>谋篇布局：全文提纲</h4>
          <ol class="wg-outline">${outline.map((o) => {
            const it = typeof o === "string" ? { content: o } : o;
            return `<li>${it.part ? `<b>${wgText(it.part)}</b>` : ""}${it.content ? `<div>${wgText(it.content)}</div>` : ""}${it.purpose ? `<div class="wg-purpose">${wgText(it.purpose)}</div>` : ""}</li>`;
          }).join("")}</ol>
        </section>`);
    }

    const steps = wgList(g.steps);
    if (steps.length) {
      blocks.push(`
        <section class="wg-block">
          <h4 class="wg-h"><span class="wg-no">3</span>一步一步写出来</h4>
          <div class="wg-steps">${steps.map((s, i) => {
            const st = typeof s === "string" ? { detail: s } : s;
            const writes = wgList(Array.isArray(st.write) ? st.write : (st.write ? [st.write] : []));
            return `
              <div class="wg-step">
                <div class="wg-step-title"><span class="wg-step-no">第 ${i + 1} 步</span>${wgText(st.title || "")}</div>
                ${st.detail ? `<div class="wg-step-detail">${wgText(st.detail)}</div>` : ""}
                ${writes.length ? `<div class="wg-write">${writes.map((w) => `<div>${wgText(w)}</div>`).join("")}</div>` : ""}
                ${st.why ? `<div class="wg-step-why"><b>为什么这样写：</b>${wgText(st.why)}</div>` : ""}
              </div>`;
          }).join("")}</div>
        </section>`);
    }

    const full = wgList(g.fullMarks);
    if (full.length) {
      blocks.push(`
        <section class="wg-block">
          <h4 class="wg-h"><span class="wg-no">4</span>为什么这篇能拿满分</h4>
          <div class="wg-marks">${full.map((m) => {
            const it = typeof m === "string" ? { detail: m } : m;
            return `<div class="wg-mark">${it.aspect ? `<div class="wg-mark-k">${wgText(it.aspect)}</div>` : ""}<div class="wg-mark-v">${wgText(it.detail || "")}</div></div>`;
          }).join("")}</div>
        </section>`);
    }

    const pits = wgList(g.pitfalls);
    if (pits.length) {
      blocks.push(`
        <section class="wg-block">
          <h4 class="wg-h"><span class="wg-no">5</span>常见失分点（对照自查）</h4>
          <ul class="wg-pits">${pits.map((p) => {
            if (typeof p === "string") return `<li>${wgText(p)}</li>`;
            return `<li>${p.wrong ? `<div class="wg-wrong">✗ ${wgText(p.wrong)}</div>` : ""}${p.right ? `<div class="wg-right">✓ ${wgText(p.right)}</div>` : ""}${p.why ? `<div class="wg-pit-why">${wgText(p.why)}</div>` : ""}</li>`;
          }).join("")}</ul>
        </section>`);
    }

    const vocab = wgList(g.keyVocab);
    if (vocab.length) {
      blocks.push(`
        <section class="wg-block">
          <h4 class="wg-h"><span class="wg-no">6</span>重点词汇与短语（范文原句中的用法）</h4>
          <div class="wg-table-wrap"><table class="wg-vocab">
            <thead><tr><th>词汇 / 短语</th><th>释义</th><th>范文中的用法</th></tr></thead>
            <tbody>${vocab.map((v) => {
              const it = typeof v === "string" ? { w: v } : v;
              const useZh = it.inEssayZh || wgSentenceZh(sec, it.inEssay);
              const exItem = wgSentenceItem(sec, it.inEssay);
              return `<tr><td><b>${escapeHTML(it.w || "")}</b>${it.pos ? ` <i>${escapeHTML(it.pos)}</i>` : ""}${sayWordHTML(it.w, it.pos)}${vbBtnHTML(sec, it.w, it.pos, it.zh, exItem ? exItem.en : (it.inEssay || ""), exItem ? exItem.zh : (it.inEssayZh || ""))}</td><td>${wgText(it.zh || "")}${it.note ? `<div class="wg-vnote">${wgText(it.note)}</div>` : ""}</td><td><div class="wg-use-en">${wgText(it.inEssay || "")}</div>${useZh ? `<div class="wg-use-zh">${wgText(useZh)}</div>` : ""}</td></tr>`;
            }).join("")}</tbody>
          </table></div>
        </section>`);
    }

    const sents = wgList(g.keySentences);
    if (sents.length) {
      blocks.push(`
        <section class="wg-block">
          <h4 class="wg-h"><span class="wg-no">7</span>亮点句型（可直接迁移到其他作文）</h4>
          <div class="wg-sents">${sents.map((s) => {
            const it = typeof s === "string" ? { en: s } : s;
            return `<div class="wg-sent"><div class="wg-sent-en">${wgText(it.en || "")}</div>${it.zh ? `<div class="wg-sent-zh">${wgText(it.zh)}</div>` : ""}${it.pattern ? `<div class="wg-sent-pat"><b>句型：</b>${wgText(it.pattern)}</div>` : ""}${it.note ? `<div class="wg-sent-note">${wgText(it.note)}</div>` : ""}</div>`;
          }).join("")}</div>
        </section>`);
    }

    if (g.officialNote) {
      blocks.push(`
        <section class="wg-block wg-official">
          <h4 class="wg-h"><span class="wg-no">i</span>关于本篇范文</h4>
          <div class="wg-step-detail">${wgText(g.officialNote)}</div>
        </section>`);
    }

    if (!blocks.length) return "";
    return `
      <div class="writing-guide-card">
        <div class="writing-guide-head">满分写作思路 · 一步一步拆解这篇范文</div>
        <div class="writing-guide-body">${blocks.join("")}</div>
      </div>`;
  }

  // ==================== 语文作文：范文旁批与写作指导 ====================
  function renderCnEssayHTML(sec, notes) {
    const e = sec.essay;
    return `<div class="cne ${notes ? "is-notes" : ""}"><p class="pt">${escapeHTML(e.title)}</p>${e.paras.map(([t, n]) => `<div class="cne-p"><p class="pi">${renderRichText(t)}</p>${notes && n ? `<p class="cne-n">${renderRichText(n)}</p>` : ""}</div>`).join("")}</div>`;
  }
  function renderCnGuideHTML(sec) {
    const g = sec.writingGuide, T = renderRichText;
    const row = (k, body) => (body ? `<div class="x-step"><b class="x-lab">${k}</b><div>${body}</div></div>` : "");
    const ps = (a) => (Array.isArray(a) ? a : a ? [a] : []);
    const ul = (a) => (ps(a).length > 1 ? `<ul class="x-ul">${ps(a).map((x) => `<li>${T(x)}</li>`).join("")}</ul>` : ps(a).length ? `<p>${T(ps(a)[0])}</p>` : "");
    const kv = (a, k, v) => ps(a).map((x) => `<div><dt>${T(x[k])}</dt><dd>${T(x[v])}${x.quote ? `<q>${T(x.quote)}</q>` : ""}${x.why ? `<span>${T(x.why)}</span>` : ""}</dd></div>`).join("");
    const block = (n, h, body) => `<section class="wg-block"><h4 class="wg-h"><span class="wg-no">${n}</span>${h}</h4>${body}</section>`;
    const t = g.task || {};
    let n = 0;
    return `<div class="writing-guide cn-guide">
      ${block(++n, "审题立意", row("材料", ul(t.meaning)) + row("题眼", ul(t.core)) + row("立意", ul(t.theme)) + row("易偏题", ul(t.traps)))}
      ${block(++n, "选材：这个题可以写什么", `<dl class="cn-kv">${kv(g.ideas, "title", "stuff")}</dl>${g.choice ? `<p class="cn-note">${T(g.choice)}</p>` : ""}`)}
      ${block(++n, "构思：全文怎么安排", `<ol class="cn-ol">${ps(g.outline).map((o) => `<li><b>${T(o.part)}</b><div>${T(o.content)}${o.purpose ? `<span>${T(o.purpose)}</span>` : ""}</div></li>`).join("")}</ol>`)}
      ${block(++n, "用到的写作方法", `<dl class="cn-kv">${kv(g.methods, "name", "effect")}</dl>`)}
      ${block(++n, "为什么能得满分", `<dl class="cn-kv">${kv(g.fullMarks, "aspect", "detail")}</dl>`)}
      ${ps(g.reuse).length ? block(++n, "这篇还能用在哪些题目", ul(g.reuse)) : ""}
      ${ps(g.pitfalls).length ? block(++n, "容易丢分的地方", ul(g.pitfalls)) : ""}
    </div>`;
  }
  const isCnGuide = (sec) => Boolean(sec.essay && sec.writingGuide && sec.writingGuide.ideas);

  function renderWritingGuidePrintHTML(sec) {
    const g = sec.writingGuide;
    if (!g || typeof g !== "object") return "";
    if (isCnGuide(sec)) {
      const t = g.task || {}, L = (a) => (Array.isArray(a) ? a : a ? [a] : []).map((x) => wgText(x)).join("；");
      const li = (a, f) => (a || []).map((x) => `<p>${f(x)}</p>`).join("");
      return `<div class="ans-block"><p class="ans-title">【写作指导】</p><p><strong>题眼：</strong>${L(t.core)}</p><p><strong>立意：</strong>${L(t.theme)}</p><p><strong>构思：</strong></p>${li(g.outline, (o) => `${wgText(o.part)}：${wgText(o.content)}`)}<p><strong>写作方法：</strong></p>${li(g.methods, (m) => `${wgText(m.name)}：${wgText(m.effect)}`)}<p><strong>为什么能得满分：</strong></p>${li(g.fullMarks, (m) => `${wgText(m.aspect)}：${wgText(m.detail)}`)}</div>`;
    }
    const t = g.task || {};
    let h = `<div class="ans-block"><p class="ans-title">【写作思路】</p>`;
    const facts = [["文体", t.genre], ["写作对象", t.audience], ["人称", t.person], ["时态", t.tense], ["词数", t.wordLimit]].filter((f) => f[1]);
    if (facts.length) h += `<p>${facts.map((f) => `<strong>${f[0]}：</strong>${wgText(f[1])}`).join("；")}</p>`;
    const pts = wgList(t.points);
    if (pts.length) h += `<p><strong>要点：</strong>${pts.map((p, i) => `${i + 1}. ${wgText(typeof p === "string" ? p : p.point)}`).join("　")}</p>`;
    const outline = wgList(g.outline);
    if (outline.length) h += `<p><strong>提纲：</strong>${outline.map((o) => wgText(typeof o === "string" ? o : `${o.part || ""}${o.part && o.content ? "：" : ""}${o.content || ""}`)).join(" → ")}</p>`;
    wgList(g.steps).forEach((st, i) => {
      const it = typeof st === "string" ? { detail: st } : st;
      h += `<p><strong>第 ${i + 1} 步 ${wgText(it.title || "")}</strong> ${wgText(it.detail || "")}</p>`;
    });
    const vocab = wgList(g.keyVocab);
    if (vocab.length) h += `<p><strong>重点词汇：</strong>${vocab.map((v) => typeof v === "string" ? escapeHTML(v) : `${escapeHTML(v.w || "")} ${escapeHTML(v.zh || "")}`).join("；")}</p>`;
    return h + `</div>`;
  }

  const essayCount = (t) => (subjectNow() === "语文" ? `${String(t || "").replace(/\s+/g, "").length} 字` : `${countEnglishWords(t)} 词`);

  function renderWritingBodyHTML(sec, secIdx) {
    const essayText = engineState.essays[sec.id] || "";
    const cn = subjectNow() === "语文";
    const hasModel = Boolean(String(sec.modelEssay || "").trim() || sec.writingGuide);
    const show = !locked() && hasModel && (engineState.submitted || engineState.showAllHandouts || engineState.openEssaySections.has(sec.id));
    let model = "";
    if (show) {
      const speakKey = `essay_${sec.id}`, isSpeaking = engineState.speakingKey === speakKey;
      const trOn = hasTranslation(sec) && isTranslationOn(sec);
      const noteOn = Boolean(sec.essay) && isTranslationOn(sec);
      model = `
          <div class="model-essay-card">
            <div class="passage-toolbar"><span class="passage-bar-label">参考范文${sec.writingGuide && sec.writingGuide.wordCount ? `<small>${escapeHTML(String(sec.writingGuide.wordCount))}</small>` : ""}</span>
              <div class="passage-bar-actions">${sec.essay ? `<button type="button" class="x-tool tr-toggle ${noteOn ? "on" : ""}" data-toggle-trans="${escapeHTML(sec.id)}">${noteOn ? "只看范文" : "看逐段点评"}</button>` : ""}${hasTranslation(sec) ? `<button type="button" class="x-tool tr-toggle ${trOn ? "on" : ""}" data-toggle-trans="${escapeHTML(sec.id)}">${trOn ? "只看英文" : "逐句翻译"}</button>` : ""}${trOn ? grammarToggleHTML(sec) : ""}${readAllBtnHTML(sec, 0) || (cn ? "" : `<button type="button" class="x-tool ${isSpeaking ? "on" : ""}" data-speak-key="${escapeHTML(speakKey)}" data-speak-essay="${escapeHTML(sec.id)}" data-speak-label="听范文">${isSpeaking ? `${ICO.pause}停止朗读` : `${ICO.sound}听范文`}</button>`)}</div></div>
            <div class="model-essay-body ${trOn ? "exam-passage-bilingual" : "exam-passage"}">${sec.essay ? renderCnEssayHTML(sec, noteOn) : trOn ? renderTranslationHTML(sec) : paras(renderRichText(sec.modelEssay || ""))}</div>
          </div>
          ${isCnGuide(sec) ? renderCnGuideHTML(sec) : renderWritingGuideHTML(sec)}`;
    }
    return `
      <div class="writing-workspace">
        <textarea class="x-area writing-textarea" rows="10" data-essay-sec="${escapeHTML(sec.id)}" aria-label="作文答题区" placeholder="在这里写作文，会自动保存草稿"${engineState.submitted ? "" : ""}>${escapeHTML(essayText)}</textarea>
        <div class="writing-actions"><span class="writing-word-count" id="wc_${escapeHTML(sec.id)}">${essayCount(essayText)}</span>${hasModel && !locked() && !engineState.submitted && !engineState.showAllHandouts ? `<button type="button" class="btn" data-toggle-essay="${escapeHTML(sec.id)}">${show ? "收起范文" : sec.writingGuide ? "看范文和写作思路" : "看参考范文"}</button>` : ""}</div>
        ${model}
      </div>`;
  }

  // 大题标题里“（本题共10小题，每小题4分……）”拆成副标题，标题只留“一、选择题”
  function splitSecTitle(sec) {
    const t = String(sec.title || "");
    const m = t.match(/^(.{2,40}?)\s*[（(]((?:[^（）()]|[（(][^（）()]*[）)])*(?:题|分|选|作答|步骤)(?:[^（）()]|[（(][^（）()]*[）)])*)[）)]\s*$/);
    const note = m ? m[2].replace(/^本(?:大)?题/, "").trim() : "";
    const ins = String(sec.instruction || "").trim();
    return { title: m ? m[1] : t, note: ins && note && ins.includes(note.slice(0, 10)) ? "" : note, ins };
  }

  function renderOptionBank(sec) {
    if (!sec.optionBank || !sec.optionBank.length) return "";
    const qs = sec.questions || [];
    const open = isSectionGraded(sec.id) || (engineState.showAllHandouts && !engineState.mock) || qs.some((q) => engineState.openQuestionKeys.has(qKey(sec.id, q.num)));
    let zh = null;
    if (open && Array.isArray(sec.sharedOptions)) sec.sharedOptions.forEach((o) => { if (o && o.key && o.zh) (zh = zh || {})[o.key] = o.zh; });
    const used = new Map();
    qs.forEach((q) => { const v = engineState.answers[qKey(sec.id, q.num)]; if (v) used.set(getOptionLetter(v), q.num); });
    return `<div class="x-bank" data-bank="${escapeHTML(sec.id)}">${sec.optionBank.map((o) => { const l = getOptionLetter(o); return `<div class="${used.has(l) ? "used" : ""}"><b>${escapeHTML(l)}</b><span>${renderRichText(getOptionBody(o))}${renderOptionZh(zh, l)}</span>${used.has(l) ? `<i>第 ${escapeHTML(String(used.get(l)))} 题</i>` : ""}</div>`; }).join("")}</div>`;
  }

  function secProgress(sec) {
    const qs = sec.questions || [];
    if (sec.type === "writing") return (engineState.essays[sec.id] || "").trim() ? "已写草稿" : "";
    let a = 0, c = 0;
    qs.forEach((q) => { const r = evaluateQuestion(sec, q, engineState.answers[qKey(sec.id, q.num)]); if (r.answered) a++; if (r.correct) c++; });
    return isSectionGraded(sec.id) ? `答对 ${c}/${qs.length}` : `${a}/${qs.length}`;
  }

  // 本大题里有没有能自动批改的题（全是自评题时不显示“核对本大题”）
  const secHasAuto = (sec) => (sec.questions || []).some((q) => { const r = evaluateQuestion(sec, q, engineState.answers[qKey(sec.id, q.num)]); return !r.self && !isAnswerPending(q); });

  function renderSectionCardHTML(sec, secIdx) {
    const qs = sec.questions || [];
    const graded = isSectionGraded(sec.id);
    let body = "";
    if (sec.type === "writing") {
      if (engineState.submitted && engineState.wrongOnly) return "";
      body = renderWritingBodyHTML(sec, secIdx);
    } else {
      const cards = qs.map((q) => renderQuestionCardHTML(sec, secIdx, q)).filter(Boolean);
      if (engineState.submitted && engineState.wrongOnly && !cards.length) return "";
      body = `<div class="exam-questions-list">${cards.join("")}</div>`;
    }
    const visId = getSectionVisualId(engineState.paper, sec);
    const secFig = visId ? renderFigure(visId, `${getShortSectionTitle(sec.title)} · 配图`, "section") : "";
    const passage = `<div data-passage="${escapeHTML(sec.id)}">${renderPassageHTML(sec, secIdx)}</div>`;
    const split = Boolean((sec.passage || (secFig && qs.length > 1)) && sec.type !== "writing" && qs.length) && engineState.prefs.splitView;
    const t = splitSecTitle(sec);
    const idx = engineState.paper.sections.indexOf(sec), prev = engineState.paper.sections[idx - 1], next = engineState.paper.sections[idx + 1];
    const single = engineState.activeSectionId !== "all";
    return `
      <section class="exam-section-card ${split ? "is-split" : ""}" id="sec_${escapeHTML(sec.id)}" data-sec-id="${escapeHTML(sec.id)}">
        <header class="x-sec-h">
          <div><h2>${escapeHTML(typo(t.title))}</h2>${t.note || t.ins ? `<p>${t.note ? escapeHTML(typo(t.note)) : ""}${t.note && t.ins ? "<br>" : ""}${t.ins ? renderRichText(t.ins) : ""}</p>` : ""}</div>
          <div class="x-sec-r"><span data-sec-prog="${escapeHTML(sec.id)}">${secProgress(sec)}</span>${sec.type !== "writing" && secHasAuto(sec) && !engineState.submitted && !engineState.mock ? `<button type="button" class="btn btn-sm" data-check-sec="${escapeHTML(sec.id)}">${graded ? "继续作答" : "核对本大题"}</button>` : ""}</div>
        </header>
        ${split ? `<div class="exam-split-grid"><div class="exam-split-left">${secFig}${passage}${renderOptionBank(sec)}</div><div class="exam-split-resizer" data-split-resizer="1" role="separator" aria-orientation="vertical" aria-label="拖动调节左右宽度"><span class="split-resizer-tip"></span></div><div class="exam-split-right">${body}</div></div>` : `${secFig}${passage}${renderOptionBank(sec)}${body}`}
        ${renderSectionHandoutHTML(sec)}
        ${single ? `<nav class="x-secnav">${prev ? `<button type="button" class="btn" data-sec-tab="${escapeHTML(prev.id)}">上一题型</button>` : "<span></span>"}${next ? `<button type="button" class="btn btn-primary" data-sec-tab="${escapeHTML(next.id)}">下一题型：${escapeHTML(getShortSectionTitle(next.title))}</button>` : `<button type="button" class="btn btn-primary" data-sec-tab="all">回到全卷</button>`}</nav>` : ""}
      </section>`;
  }

  // ==================== 答题卡 ====================
  function renderAnswerSheetInnerHTML(paper, stats) {
    const sub = { 1: "①", 2: "②", 3: "③", 4: "④", 5: "⑤", 6: "⑥" };
    const groups = paper.sections.map((sec) => {
      const name = escapeHTML(getShortSectionTitle(sec.title));
      if (sec.type === "writing") return `<div class="x-sg"><h4>${name}</h4><button type="button" class="x-sg-w ${(engineState.essays[sec.id] || "").trim() ? "on" : ""}" data-sheet-sec="${escapeHTML(sec.id)}">${(engineState.essays[sec.id] || "").trim() ? "已写草稿" : "去写作"}</button></div>`;
      const graded = isSectionGraded(sec.id);
      return `<div class="x-sg"><h4>${name}</h4><div class="x-sg-n ${(sec.questions || []).some((q) => /[(（]/.test(q.num) || String(q.num).length > 3) ? "is-wide" : ""}">${(sec.questions || []).map((q) => {
        const key = qKey(sec.id, q.num), r = evaluateQuestion(sec, q, engineState.answers[key]);
        const c = graded && !r.pending ? (r.correct ? "ok" : r.partial ? "part" : r.answered ? "bad" : "none") : r.answered ? "on" : "";
        const n = String(q.num).replace(/\(([^)]+)\)/, (_, s) => sub[s] || "." + s);
        return `<button type="button" class="${c} ${engineState.flags.has(key) ? "flag" : ""}" data-sheet-jump="${escapeHTML(sec.id)}::${escapeHTML(key)}" aria-label="第 ${escapeHTML(q.num)} 题">${escapeHTML(n)}</button>`;
      }).join("")}</div></div>`;
    }).join("");
    const graded = engineState.submitted || engineState.checkedSections.size;
    const pct = stats.total ? Math.round((stats.answered / stats.total) * 100) : 0;
    return `
      <div class="x-sheet-p"><span>已答 <b>${stats.answered}</b> / ${stats.total}</span>${engineState.flags.size ? `<span>标记 <b>${engineState.flags.size}</b></span>` : ""}</div>
      <div class="x-track"><i style="width:${pct}%"></i></div>
      <div class="x-sheet-g">${groups}</div>
      <div class="x-legend">${graded ? '<span class="ok">正确</span><span class="bad">错误</span><span class="none">未答</span>' : '<span class="on">已答</span><span>未答</span>'}<span class="flag">标记</span></div>`;
  }

  // ==================== 显示设置（字号 / 字体 / 背景 / 分栏）====================
  function renderDisplayPanel(paper) {
    const p = engineState.prefs, size = Math.min(22, Math.max(15, Number(p.fontSize) || 17));
    const fonts = paper.subject === "语文" ? [["exam", "试卷体"], ["serif", "宋体"], ["kai", "楷体"], ["sans", "黑体"]] : paper.subject === "英语" ? [["serif", "衬线体"], ["sans", "黑体"]] : [["sans", "黑体"], ["serif", "宋体"], ["kai", "楷体"]];
    const cur = currentFont(paper);
    const isFav = getBridge().isPaperFav(paper.id);
    return `
      <div class="x-disp-r"><h4>字号</h4><div class="x-size"><button type="button" data-pref-font="-1" aria-label="缩小字号">A</button><input type="range" min="15" max="22" step="1" value="${size}" data-pref-range aria-label="正文字号" /><button type="button" class="big" data-pref-font="1" aria-label="放大字号">A</button></div></div>
      <div class="x-disp-r"><h4>${paper.subject === "英语" ? "英文字体" : "正文字体"}</h4><div class="x-seg">${fonts.map(([v, t]) => `<button type="button" class="f-${v} ${cur === v ? "on" : ""}" data-pref-family="${v}">${t}</button>`).join("")}</div></div>
      <div class="x-disp-r"><h4>背景</h4><div class="x-seg x-themes">${[["light", "白色"], ["paper", "护眼"], ["dark", "夜间"]].map(([v, t]) => `<button type="button" class="t-${v} ${(p.theme || "light") === v ? "on" : ""}" data-pref-theme="${v}">${t}</button>`).join("")}</div></div>
      <div class="x-disp-r hide-m"><h4>阅读题布局</h4><div class="x-seg"><button type="button" class="${p.splitView ? "on" : ""}" data-pref-split="1">左文右题</button><button type="button" class="${p.splitView ? "" : "on"}" data-pref-split="0">上下排列</button></div></div>
      ${paper.virtual ? "" : `<div class="x-disp-a only-m"><button type="button" class="btn" data-open-export="1">${ICO.down}下载试卷</button><button type="button" class="btn" data-fav-paper="1">${ICO.star}${isFav ? "取消收藏" : "收藏试卷"}</button></div>`}`;
  }
  function currentFont(paper) {
    const p = engineState.prefs;
    if (paper.subject === "语文") return p.cnFontFamily || "exam";
    if (paper.subject === "英语") return p.enFontFamily || "serif";
    return p.fontFamily || "sans";
  }

  // ==================== 交卷后的报告 ====================
  function renderReport(paper, stats) {
    const T = window.QCTopics;
    const rows = new Map();
    let self = 0, blank = 0;
    paper.sections.forEach((sec) => {
      if (sec.type === "writing") return;
      (sec.questions || []).forEach((q) => {
        const r = evaluateQuestion(sec, q, engineState.answers[qKey(sec.id, q.num)]);
        if (r.self && r.pending) self++;
        if (r.pending) return;
        if (!r.answered) blank++;
        const t = T ? T.tagQuestion(paper, sec, q).t : getShortSectionTitle(sec.title);
        const x = rows.get(t) || rows.set(t, { t, n: 0, ok: 0, first: null }).get(t);
        x.n++; if (r.correct) x.ok++; else if (!x.first) x.first = `${sec.id}::${qKey(sec.id, q.num)}`;
      });
    });
    const list = [...rows.values()].sort((a, b) => a.ok / a.n - b.ok / b.n || b.n - a.n);
    const weak = list.filter((x) => x.ok < x.n).slice(0, 3);
    const wrong = stats.gradable - stats.correct;
    const dur = Number(paper.duration || paper.timeLimit) || Number((String(paper.examTime || "").match(/(\d+)\s*分钟/) || [])[1]) || 0;
    const used = Math.max(1, Math.round(engineState.elapsedSec / 60));
    const canDrill = (t) => !["听力", "作文"].includes(t);
    if (!stats.gradable) return `<section class="x-report"><h2>已交卷，作答已保存</h2><p class="x-rep-s">${self ? `本卷的 ${self} 道题需要对照答案自己判断。展开每题的解析后，点“做对了”或“没做对”，这里就会算出正确率。` : "这套试卷的官方答案还没有补录，暂时不能批改。"}</p><div class="x-rep-a"><button type="button" class="btn btn-primary" data-toggle-all-ana="1">展开全部答案</button><button type="button" class="btn" data-exam-retry="1">清空重做</button></div></section>`;
    return `
      <section class="x-report">
        <div class="x-rep-top">
          <div class="x-ring" style="--p:${stats.accuracy}"><b>${stats.accuracy}<small>%</small></b><span>正确率</span></div>
          <div class="x-rep-t">
            <h2>${wrong ? `答对 ${stats.correct} 题${wrong - blank > 0 ? `，答错 ${wrong - blank} 题` : ""}` : self ? "交卷完成" : "全部答对"}</h2>
            <p class="x-rep-s">用时 ${used} 分钟${dur ? `（考试时间 ${dur} 分钟）` : ""}${blank > 0 ? `，${blank} 题没有作答，按未得分计算` : ""}${self ? `，还有 ${self} 道解答题等你对照答案自评` : ""}。${wrong ? `${wrong - blank > 0 ? "答错的题已收进错题本，" : ""}下面已展开没做对的题的解析。` : ""}</p>
            <div class="x-rep-a">${wrong ? `<button type="button" class="btn btn-primary" data-wrong-only="1">${engineState.wrongOnly ? "查看全卷" : "只看错题"}</button>${paper.virtual ? "" : '<button type="button" class="btn" data-dl-wrong="1">下载错题 Word</button>'}` : ""}<button type="button" class="btn" data-exam-retry="1">清空重做</button></div>
          </div>
        </div>
        ${list.length > 1 ? `<div class="x-rep-g">
          <div><h3>${paper.subject === "英语" || paper.subject === "语文" ? "各题型得分" : "各知识点得分"}</h3><ul class="x-bars">${list.map((x) => `<li><span>${escapeHTML(x.t)}</span><i class="${x.ok === x.n ? "ok" : x.ok / x.n < 0.6 ? "low" : ""}"><u style="width:${Math.max(3, Math.round((x.ok / x.n) * 100))}%"></u></i><b>${x.ok}/${x.n}</b></li>`).join("")}</ul></div>
          ${weak.length ? `<div><h3>最该补的${weak.length > 1 ? ` ${weak.length} 项` : "一项"}</h3><ol class="x-weak">${weak.map((x) => `<li><div><b>${escapeHTML(x.t)}</b><span>${x.n} 题对了 ${x.ok} 题</span></div><div class="x-weak-a">${x.first ? `<button type="button" class="x-link" data-sheet-jump="${escapeHTML(x.first)}">看错题</button>` : ""}${canDrill(x.t) ? `<button type="button" class="btn btn-sm" data-drill="${escapeHTML(x.t)}">练同类题</button>` : ""}</div></li>`).join("")}</ol></div>` : ""}
        </div>` : ""}
      </section>`;
  }

  // ==================== 整页 ====================
  const paperMinutes = (paper) => Number(paper.duration || paper.timeLimit) || Number((String(paper.examTime || "").match(/(\d+)\s*分钟/) || [])[1]) || 0;

  function applyRootPrefs(root, paper) {
    root.dataset.subject = paper.subject || "";
    root.dataset.font = currentFont(paper);
    root.dataset.sheet = engineState.prefs.sheetCollapsed ? "collapsed" : "open";
    root.style.setProperty("--fs", `${Math.min(22, Math.max(15, Number(engineState.prefs.fontSize) || 17))}px`);
    root.style.setProperty("--exam-split-left", `${Math.min(66, Math.max(34, Number(engineState.prefs.splitRatio) || 50))}%`);
    root.classList.toggle("hide-gram", engineState.prefs.showGrammar === false);
    root.classList.toggle("is-mock", Boolean(engineState.mock && !engineState.submitted));
    document.documentElement.dataset.theme = engineState.prefs.theme || "light";
  }

  function progressText(stats) {
    if (engineState.submitted) return stats.gradable ? `答对 ${stats.correct}/${stats.gradable}` : `已答 ${stats.answered}/${stats.total}`;
    return `已答 ${stats.answered}/${stats.total}`;
  }

  function renderExamWorkspace() {
    const root = document.getElementById("examWorkspace");
    const paper = engineState.paper;
    if (!root || !paper) return;
    const stats = computePaperStats(paper, engineState.answers);
    const prov = getPaperProvenance(paper);
    const counts = getPaperMetaCounts(paper);
    const isFav = getBridge().isPaperFav(paper.id);
    const mins = paperMinutes(paper);
    const S = engineState;
    applyRootPrefs(root, paper);
    const shown = paper.sections.map((sec, idx) => ({ sec, idx })).filter(({ sec }) => S.activeSectionId === "all" || sec.id === S.activeSectionId);
    const secHTML = shown.map(({ sec, idx }) => renderSectionCardHTML(sec, idx)).filter(Boolean).join("");
    const sheet = renderAnswerSheetInnerHTML(paper, stats);
    const disp = renderDisplayPanel(paper);
    const tabs = `<button type="button" class="${S.activeSectionId === "all" ? "on" : ""}" data-sec-tab="all">全卷</button>${paper.sections.map((sec) => `<button type="button" class="${S.activeSectionId === sec.id ? "on" : ""}" data-sec-tab="${escapeHTML(sec.id)}">${escapeHTML(getShortSectionTitle(sec.title))}<i data-sec-prog="${escapeHTML(sec.id)}">${secProgress(sec)}</i></button>`).join("")}`;
    const time = `<button type="button" class="x-time" data-timer-toggle title="${S.mock && !S.submitted ? "模拟考试剩余时间" : "点击暂停或继续计时"}"${S.mock || S.submitted ? " disabled" : ""}>${ICO.clock}<span data-timer-text>${timerText()}</span></button>`;
    const metaBits = [paper.virtual ? "" : prov.sourceOrg, paper.virtual ? "" : prov.examDate || `${prov.year} 年`, mins ? `${mins} 分钟` : "", paper.totalScore && !paper.virtual ? `满分 ${paper.totalScore} 分` : "", `${counts.qCount} 题${counts.writingCount ? ` + ${counts.writingCount} 篇作文` : ""}`].filter(Boolean);

    root.innerHTML = `
      <div class="x-bar"><div class="x-wrap">
        <button type="button" class="x-ic" id="examBackBtn" aria-label="返回">${ICO.back}</button>
        <div class="x-bar-t"><b>${escapeHTML(paper.shortTitle || paper.title)}</b><span class="exam-sticky-prog">${progressText(stats)}</span></div>
        ${time}
        <div class="x-bar-r">
          ${S.mock && !S.submitted ? "" : `<button type="button" class="btn ${S.showAllHandouts ? "on" : ""}" data-toggle-all-ana="1">${S.showAllHandouts ? "收起全部解析" : "展开全部解析"}</button>`}
          <div class="x-pop-w"><button type="button" class="btn" data-pop="disp" aria-expanded="false">${ICO.text}显示</button><div class="x-pop" data-pop-box="disp" hidden>${disp}</div></div>
          ${paper.virtual ? "" : `<button type="button" class="btn" data-open-export="1">${ICO.down}下载</button><button type="button" class="x-ic ${isFav ? "fav" : ""}" data-fav-paper="1" aria-label="${isFav ? "取消收藏" : "收藏试卷"}" title="${isFav ? "取消收藏" : "收藏试卷"}">${ICO.star}</button>`}
          ${S.submitted ? '<button type="button" class="btn" data-exam-retry="1">重做</button>' : '<button type="button" class="btn btn-primary" data-exam-submit="1">交卷批改</button>'}
        </div>
      </div></div>
      <div class="x-wrap x-grid">
        <main class="x-main">
          <header class="x-head">
            <h1>${escapeHTML(typo(cleanPaperTitle(paper.title)))}</h1>
            <p>${metaBits.map((b) => `<span>${escapeHTML(b)}</span>`).join("")}</p>
            ${!S.submitted && !paper.virtual && mins && !S.mock && !stats.answered ? `<div class="x-mode"><button type="button" class="btn" data-start-mock="1">${ICO.clock}按考试时间模拟（${mins} 分钟）</button><span>倒计时，交卷前不显示解析。直接往下做就是普通练习，随时能看解析。</span></div>` : ""}
          </header>
          ${S.submitted ? renderReport(paper, stats) : ""}
          <nav class="x-tabs" aria-label="题型">${tabs}</nav>
          <div class="exam-sections-wrap">${secHTML || '<div class="empty"><h3>这里没有错题</h3><button type="button" class="btn btn-primary" data-wrong-only="1">查看全卷</button></div>'}</div>
          <footer class="x-end">${S.submitted ? '<button type="button" class="btn" data-scroll-top="1">回到成绩报告</button>' : `<button type="button" class="btn btn-primary btn-lg" data-exam-submit="1">交卷批改</button>`}</footer>
        </main>
        <aside class="x-side-sheet" aria-label="答题卡"><div class="x-sheet-h"><h3>答题卡</h3><button type="button" class="x-ic" data-toggle-sheet-rail="1" aria-label="收起答题卡">${ICO.x}</button></div><div data-sheet>${sheet}</div></aside>
        <button type="button" class="x-sheet-open btn" data-toggle-sheet-rail="1">${ICO.sheet}答题卡</button>
      </div>
      <div class="x-dock">
        <button type="button" data-open-sheet="sheet">${ICO.sheet}<span data-dock-prog>${stats.answered}/${stats.total}</span></button>
        ${S.mock && !S.submitted ? "" : `<button type="button" class="${S.showAllHandouts ? "on" : ""}" data-toggle-all-ana="1">${ICO.book}<span>${S.showAllHandouts ? "收起解析" : "全部解析"}</span></button>`}
        <button type="button" data-open-sheet="disp">${ICO.text}<span>显示</span></button>
        ${S.submitted ? '<button type="button" class="pri" data-exam-retry="1">重做</button>' : '<button type="button" class="pri" data-exam-submit="1">交卷批改</button>'}
      </div>
      <div class="x-drawer" data-drawer="sheet" hidden><div class="x-drawer-c"><div class="x-sheet-h"><h3>答题卡</h3><button type="button" class="x-ic" data-close-sheet="1" aria-label="关闭">${ICO.x}</button></div><div data-sheet>${sheet}</div></div></div>
      <div class="x-drawer" data-drawer="disp" hidden><div class="x-drawer-c"><div class="x-sheet-h"><h3>显示与下载</h3><button type="button" class="x-ic" data-close-sheet="1" aria-label="关闭">${ICO.x}</button></div>${disp}</div></div>`;
    bindExamWorkspaceEvents(root);
    if (S.readAll) updateReadAllUI();
  }

  // ==================== 局部更新：点哪题只更新哪题，不重画整页 ====================
  const findQ = (key) => {
    for (let i = 0; i < engineState.paper.sections.length; i++) {
      const sec = engineState.paper.sections[i];
      const q = (sec.questions || []).find((x) => qKey(sec.id, x.num) === key);
      if (q) return { sec, i, q };
    }
    return null;
  };
  // 更新时让用户正在看的那个元素保持在屏幕原来的位置
  function keepPlace(el, fn) {
    const host = el && (el.id ? el : el.closest("[id]"));
    const id = host && host.id !== "examWorkspace" ? host.id : "";
    const top = id ? host.getBoundingClientRect().top : 0;
    fn();
    const now = id && document.getElementById(id);
    if (now) { const d = now.getBoundingClientRect().top - top; if (Math.abs(d) > 1) window.scrollBy({ top: d, behavior: "instant" }); }
  }
  function firstVisibleCard() {
    return [...document.querySelectorAll("#examWorkspace .x-q")].find((c) => { const r = c.getBoundingClientRect(); return r.bottom > 120 && r.top < window.innerHeight; }) || null;
  }
  function patchChrome() {
    const root = document.getElementById("examWorkspace"), paper = engineState.paper;
    const stats = computePaperStats(paper, engineState.answers);
    const html = renderAnswerSheetInnerHTML(paper, stats);
    root.querySelectorAll("[data-sheet]").forEach((n) => { const g = n.querySelector(".x-sheet-g"), y = g ? g.scrollTop : 0; n.innerHTML = html; const g2 = n.querySelector(".x-sheet-g"); if (g2) g2.scrollTop = y; });
    root.querySelectorAll("[data-sec-prog]").forEach((n) => { const sec = paper.sections.find((s) => s.id === n.dataset.secProg); if (sec) n.textContent = secProgress(sec); });
    root.querySelectorAll(".exam-sticky-prog").forEach((n) => { n.textContent = progressText(stats); });
    root.querySelectorAll("[data-dock-prog]").forEach((n) => { n.textContent = `${stats.answered}/${stats.total}`; });
  }
  function patchQuestion(key, opt) {
    const hit = findQ(key), node = document.getElementById(`qcard_${key}`);
    if (!hit || !node) { renderExamWorkspace(); return; }
    const focusIn = node.contains(document.activeElement) ? document.activeElement : null;
    const val = focusIn && (focusIn.dataset.chooseVal || focusIn.dataset.selfV), act = focusIn && Object.keys(focusIn.dataset)[0];
    keepPlace(node, () => {
      node.outerHTML = renderQuestionCardHTML(hit.sec, hit.i, hit.q);
      if (!opt || opt.passage !== false) patchPassage(hit.sec, hit.i);
    });
    if (act) { const n = document.getElementById(`qcard_${key}`); const attr = act.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()); const f = n && [...n.querySelectorAll(`[data-${attr}]`)].find((b) => !val || b.dataset.chooseVal === val || b.dataset.selfV === val); if (f) f.focus({ preventScroll: true }); }
    patchChrome();
  }
  function patchPassage(sec, i) {
    const root = document.getElementById("examWorkspace");
    const box = root.querySelector(`[data-passage="${CSS.escape(sec.id)}"]`);
    if (box) { const html = renderPassageHTML(sec, i); if (box._h !== html) { box.innerHTML = html; box._h = html; } }
    const bank = root.querySelector(`[data-bank="${CSS.escape(sec.id)}"]`);
    if (bank) bank.outerHTML = renderOptionBank(sec);
  }
  function patchSection(secId, anchor) {
    const i = engineState.paper.sections.findIndex((s) => s.id === secId), node = document.getElementById(`sec_${secId}`);
    if (i < 0 || !node) { renderExamWorkspace(); return; }
    keepPlace(anchor || node, () => { node.outerHTML = renderSectionCardHTML(engineState.paper.sections[i], i); });
    patchChrome();
  }

  // ==================== 跳转与操作 ====================
  function scrollToEl(el, flash) {
    if (!el) return;
    const bar = document.querySelector("#examWorkspace .x-bar");
    const off = (bar ? bar.offsetHeight : 56) + 14;
    window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - off), behavior: "smooth" });
    if (flash) { el.classList.remove("q-highlight-flash"); void el.offsetWidth; el.classList.add("q-highlight-flash"); setTimeout(() => el.classList.remove("q-highlight-flash"), 1400); }
  }
  function closeOverlays() {
    document.querySelectorAll("#examWorkspace .x-drawer").forEach((d) => { d.hidden = true; });
    document.querySelectorAll("#examWorkspace .x-pop").forEach((d) => { d.hidden = true; });
    document.querySelectorAll("#examWorkspace [data-pop]").forEach((d) => d.setAttribute("aria-expanded", "false"));
    document.body.classList.remove("no-scroll");
  }
  function jumpToQuestion(secId, key) {
    closeOverlays();
    let need = engineState.activeSectionId !== "all" && engineState.activeSectionId !== secId;
    if (need) engineState.activeSectionId = secId;
    if (engineState.wrongOnly && key && !document.getElementById(`qcard_${key}`)) { engineState.wrongOnly = false; need = true; }
    if (need) renderExamWorkspace();
    requestAnimationFrame(() => {
      const card = (key && document.getElementById(`qcard_${key}`)) || document.getElementById(`sec_${secId}`);
      scrollToEl(card, Boolean(key));
      const input = key && card && window.matchMedia("(pointer:fine)").matches && card.querySelector("input:not([disabled])");
      if (input) input.focus({ preventScroll: true });
    });
  }

  async function submitFullPaper(auto) {
    const paper = engineState.paper;
    const before = computePaperStats(paper, engineState.answers);
    const left = before.total - before.answered;
    if (!auto && left > 0) {
      const ok = await UI.confirm({ title: `还有 ${left} 题没有作答`, body: "交卷后会立即批改并显示解析。没有作答的题按未得分计算，但不会放进错题本。", ok: "交卷批改", cancel: "继续作答" });
      if (!ok) return;
    }
    engineState.submitted = true;
    engineState.mock = null;
    engineState.showAllHandouts = false;
    engineState.closedKeys.clear();
    engineState.openQuestionKeys.clear();
    engineState.activeSectionId = "all";
    engineState.timerRunning = false;
    stopTimerHandle();
    stopSpeech();
    recordWrongQuestions(paper);
    savePaperProgress();
    closeOverlays();
    renderExamWorkspace();
    window.scrollTo({ top: 0, behavior: "instant" });
    if (auto) UI.toast("考试时间到，已自动交卷");
  }

  async function retryFullPaper() {
    const has = Object.values(engineState.answers).some((v) => String(v || "").trim());
    if (has && !(await UI.confirm({ title: "清空本卷的作答，从头再做一遍？", body: "已填的答案和用时会清空，作文草稿和错题本会保留。", ok: "清空重做", cancel: "取消", danger: true }))) return;
    stopSpeech();
    Object.assign(engineState, { answers: {}, selfMarks: {}, submitted: false, wrongOnly: false, mock: null, showAllHandouts: false, transMode: {}, elapsedSec: 0, activeSectionId: "all" });
    [engineState.checkedSections, engineState.openQuestionKeys, engineState.closedKeys, engineState.flags].forEach((x) => x.clear());
    savePaperProgress();
    renderExamWorkspace();
    startTimer();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function startMock() {
    engineState.mock = { min: paperMinutes(engineState.paper) };
    engineState.elapsedSec = 0;
    engineState.showAllHandouts = false;
    engineState.openQuestionKeys.clear();
    engineState.transMode = {};
    savePaperProgress();
    renderExamWorkspace();
    startTimer();
    UI.toast(`模拟考试开始，共 ${engineState.mock.min} 分钟，时间到会自动交卷`);
  }

  function afterAnswer(key) {
    savePaperProgress();
    patchQuestion(key);
  }

  function bindExamWorkspaceEvents(root) {
    const set = engineState;
    const actions = {
      startMock: () => startMock(),
      examSubmit: () => submitFullPaper(),
      examRetry: () => retryFullPaper(),
      scrollTop: () => window.scrollTo({ top: 0, behavior: "smooth" }),
      wrongOnly: () => { set.wrongOnly = !set.wrongOnly; renderExamWorkspace(); scrollToEl(root.querySelector(".x-tabs")); },
      dlWrong: () => downloadPaperWord(set.paper, "wrong"),
      drill: (v) => window.QCPractice && window.QCPractice.start({ subject: set.paper.subject, grade: set.paper.grade, topic: v.startsWith("阅读 · ") ? "阅读理解" : v, exclude: set.paper.id }),
      gotoSrc: (v) => { const [p, s, q] = v.split("::"); openPaper(p, s, q); },
      favPaper: () => { getBridge().toggleFavPaper(set.paper.id); const y = window.scrollY; renderExamWorkspace(); window.scrollTo({ top: y, behavior: "instant" }); },
      openExport: () => { closeOverlays(); openExportModal(set.paper.id); },
      closeSheet: () => closeOverlays(),
      openSheet: (v) => { root.querySelector(`[data-drawer="${v}"]`).hidden = false; document.body.classList.add("no-scroll"); },
      pop: (v, b) => { const box = root.querySelector(`[data-pop-box="${v}"]`), open = box.hidden; closeOverlays(); box.hidden = !open; b.setAttribute("aria-expanded", String(open)); },
      toggleAllAna: () => { set.showAllHandouts = !set.showAllHandouts; set.closedKeys.clear(); if (!set.showAllHandouts) set.openQuestionKeys.clear(); keepPlace(firstVisibleCard(), renderExamWorkspace); },
      timerToggle: () => toggleTimer(),
      toggleSheetRail: () => { set.prefs.sheetCollapsed = !set.prefs.sheetCollapsed; savePrefs(); keepPlace(firstVisibleCard(), () => applyRootPrefs(root, set.paper)); },
      prefSplit: (v) => { set.prefs.splitView = v === "1"; savePrefs(); keepPlace(firstVisibleCard(), renderExamWorkspace); },
      prefTheme: (v) => { set.prefs.theme = v; savePrefs(); syncDisplay(); },
      prefFamily: (v) => { const k = set.paper.subject === "语文" ? "cnFontFamily" : set.paper.subject === "英语" ? "enFontFamily" : "fontFamily"; set.prefs[k] = v; savePrefs(); syncDisplay(); },
      prefFont: (v) => setSize((Number(set.prefs.fontSize) || 17) + Number(v)),
      checkSec: (v, b) => {
        if (set.checkedSections.has(v)) set.checkedSections.delete(v);
        else {
          const sec = set.paper.sections.find((s) => s.id === v), qs = sec.questions || [];
          const done = qs.filter((q) => String(set.answers[qKey(v, q.num)] || "").trim() || set.selfMarks[qKey(v, q.num)]).length;
          if (!done) { UI.toast("这一大题还没有作答，先做几道再核对"); return; }
          set.checkedSections.add(v);
          const n = recordWrongQuestions(set.paper, v);
          UI.toast(n ? `已核对，${n} 道错题收进错题本` : "已核对");
        }
        savePaperProgress();
        patchSection(v);
      },
      sheetJump: (v) => { const [s, k] = v.split("::"); jumpToQuestion(s, k); },
      sheetSec: (v) => jumpToQuestion(v, ""),
      secTab: (v) => { closeOverlays(); set.activeSectionId = v; renderExamWorkspace(); const t = root.querySelector(".x-tabs"); const on = t.querySelector(".on"); if (on) t.scrollLeft = on.offsetLeft - 40; if (window.scrollY > t.offsetTop - 60) scrollToEl(t); },
      flagQ: (v) => { set.flags.has(v) ? set.flags.delete(v) : set.flags.add(v); savePaperProgress(); patchQuestion(v, { passage: false }); },
      toggleMultiQ: (v, b) => { const cur = new Set(parseMultiLetters(set.answers[v])), l = b.dataset.chooseVal; cur.has(l) ? cur.delete(l) : cur.add(l); set.answers[v] = [...cur].sort().join(""); afterAnswer(v); },
      chooseQ: (v, b) => { const l = b.dataset.chooseVal; set.answers[v] = set.answers[v] === l ? "" : l; afterAnswer(v); },
      self: (v, b) => {
        set.selfMarks[v] = set.selfMarks[v] === b.dataset.selfV ? undefined : b.dataset.selfV;
        const hit = findQ(v); set.openQuestionKeys.add(v); set.closedKeys.delete(v);
        if (set.selfMarks[v] && set.selfMarks[v] !== "right") recordWrongQuestions(set.paper, hit.sec.id, hit.q.num);
        afterAnswer(v);
        const rep = root.querySelector(".x-report"); if (rep) keepPlace(document.getElementById(`qcard_${v}`), () => { rep.outerHTML = renderReport(set.paper, computePaperStats(set.paper, set.answers)); });
      },
      toggleQAna: (v) => { const hit = findQ(v); if (!hit) return; const open = isAnaOpen(hit.sec, v, evaluateQuestion(hit.sec, hit.q, set.answers[v])); if (open) { set.closedKeys.add(v); set.openQuestionKeys.delete(v); } else { set.closedKeys.delete(v); set.openQuestionKeys.add(v); } patchQuestion(v); },
      readAll: (v, b) => startReadAll(v, b),
      toggleGram: () => { set.prefs.showGrammar = set.prefs.showGrammar === false; savePrefs(); root.classList.toggle("hide-gram", set.prefs.showGrammar === false); root.querySelectorAll("[data-toggle-gram]").forEach((b) => { b.classList.toggle("on", set.prefs.showGrammar !== false); }); },
      gramJump: (v) => { const [sid, si] = v.split("|"); const el = [...root.querySelectorAll(".tr-sent[data-tr-i]")].find((x) => x.dataset.trSec === sid && x.dataset.trI === si); if (el) { el.scrollIntoView({ block: "center", behavior: "smooth" }); el.classList.remove("vb-flash"); void el.offsetWidth; el.classList.add("vb-flash"); } },
      toggleTrans: (v) => { const i = set.paper.sections.findIndex((x) => x.id === v), sec = set.paper.sections[i]; if (!sec) return; set.transMode[v] = isTranslationOn(sec) ? "off" : "on"; sec.type === "writing" ? patchSection(v) : patchPassage(sec, i); },
      jumpQ: (v) => jumpToQuestion(v.slice(0, v.lastIndexOf("__")), v),
      toggleHandout: (v) => { const sec = set.paper.sections.find((x) => x.id === v); const revealed = sec.type === "writing" || set.showAllHandouts || isSectionGraded(v); const s = revealed ? set.collapsedHandouts : set.peekedHandouts; s.has(v) ? s.delete(v) : s.add(v); patchSection(v); },
      toggleEssay: (v) => { set.openEssaySections.has(v) ? set.openEssaySections.delete(v) : set.openEssaySections.add(v); patchSection(v); },
      speakPassage: (v, b) => { const s = set.paper.sections.find((x) => x.id === v); if (s && s.passage) toggleSpeakText(b.dataset.speakKey, s.passage, b); },
      speakEssay: (v, b) => { const s = set.paper.sections.find((x) => x.id === v); if (s && s.modelEssay) toggleSpeakText(b.dataset.speakKey, s.modelEssay, b); },
      zoomSol: (v, b) => openZoomModal("", b.dataset.zoomTitle, b, b.innerHTML),
      zoomSvg: (v, b) => openZoomModal(v, b.dataset.zoomTitle, b)
    };
    // data-xxx 属性名 → 动作；按最内层元素优先
    const names = Object.keys(actions), sel = names.map((n) => `[data-${n.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase())}]`).join(",");
    root.onclick = (e) => {
      if (e.target.id === "examBackBtn" || e.target.closest("#examBackBtn")) { getBridge().leaveExam ? getBridge().leaveExam() : closePaper(); return; }
      if (e.target.classList.contains("x-drawer")) { closeOverlays(); return; }
      const b = e.target.closest(sel);
      if (!b || !root.contains(b)) { if (!e.target.closest(".x-pop")) root.querySelectorAll(".x-pop:not([hidden])").forEach(() => closeOverlays()); return; }
      const n = names.find((x) => x in b.dataset);
      if (b.disabled) return;
      if (n !== "pop" && !b.closest(".x-pop") && root.querySelector(".x-pop:not([hidden])")) closeOverlays();
      actions[n](b.dataset[n], b);
    };
    const setSize = (n) => { set.prefs.fontSize = Math.min(22, Math.max(15, n)); savePrefs(); keepPlace(firstVisibleCard(), () => { root.style.setProperty("--fs", `${set.prefs.fontSize}px`); }); root.querySelectorAll("[data-pref-range]").forEach((r) => { r.value = set.prefs.fontSize; }); };
    const syncDisplay = () => {
      applyRootPrefs(root, set.paper);
      root.querySelectorAll("[data-pref-theme]").forEach((b) => b.classList.toggle("on", b.dataset.prefTheme === (set.prefs.theme || "light")));
      root.querySelectorAll("[data-pref-family]").forEach((b) => b.classList.toggle("on", b.dataset.prefFamily === currentFont(set.paper)));
    };
    root.oninput = (e) => {
      const range = e.target.closest("[data-pref-range]");
      if (range) { setSize(Number(range.value)); return; }
      const fill = e.target.closest("[data-fill-q]");
      if (fill) {
        const key = fill.dataset.fillQ;
        set.answers[key] = fill.value;
        const val = fill.value.trim();
        const blank = root.querySelector(`[data-jump-q="${CSS.escape(key)}"]`);
        if (blank) { blank.classList.toggle("filled", Boolean(val)); const v = blank.querySelector(".blank-val"); if (v) v.textContent = val; }
        clearTimeout(set._saveT);
        set._saveT = setTimeout(() => { if (set.paper) { savePaperProgress(); patchChrome(); } }, 350);
        return;
      }
      const essay = e.target.closest("[data-essay-sec]");
      if (essay) {
        const id = essay.dataset.essaySec;
        set.essays[id] = essay.value;
        const wc = document.getElementById(`wc_${id}`);
        if (wc) wc.textContent = essayCount(essay.value);
        clearTimeout(set._saveT);
        set._saveT = setTimeout(() => { if (set.paper) savePaperProgress(); }, 350);
      }
    };
    root.onkeydown = (e) => {
      if (e.key === "Enter" && e.target.matches("input[data-fill-q]") && !e.isComposing) {
        e.preventDefault();
        const all = [...root.querySelectorAll("input[data-fill-q]")], nx = all[all.indexOf(e.target) + 1];
        if (nx) { nx.focus({ preventScroll: true }); nx.scrollIntoView({ behavior: "smooth", block: "center" }); } else e.target.blur();
      }
      if (e.key === "Escape") closeOverlays();
    };
    root.onpointerdown = (e) => {
      const handle = e.target.closest("[data-split-resizer]");
      if (!handle || e.button !== 0) return;
      const grid = handle.closest(".exam-split-grid"), rect = grid.getBoundingClientRect();
      if (rect.width < 400) return;
      e.preventDefault();
      handle.classList.add("is-dragging"); document.body.classList.add("is-split-resizing");
      let ratio = Number(set.prefs.splitRatio) || 50;
      const tip = handle.querySelector(".split-resizer-tip");
      const move = (x) => { ratio = Math.round(Math.min(66, Math.max(34, ((x - rect.left) / rect.width) * 100)) * 10) / 10; root.style.setProperty("--exam-split-left", `${ratio}%`); if (tip) tip.textContent = `${Math.round(ratio)}%`; };
      const onMove = (ev) => move(ev.clientX);
      const onUp = () => { handle.classList.remove("is-dragging"); document.body.classList.remove("is-split-resizing"); window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); window.removeEventListener("pointercancel", onUp); set.prefs.splitRatio = ratio; savePrefs(); };
      window.addEventListener("pointermove", onMove); window.addEventListener("pointerup", onUp); window.addEventListener("pointercancel", onUp);
    };
    root.ondblclick = (e) => { if (e.target.closest("[data-split-resizer]")) { set.prefs.splitRatio = 50; savePrefs(); root.style.setProperty("--exam-split-left", "50%"); } };
  }

  // ==================== 打开 / 关闭试卷 ====================
  function enterPaper(paper, targetSecId, targetQNum, saved) {
    stopSpeech();
    stopTimerHandle();
    const S = engineState;
    S.paper = paper;
    S.activeSectionId = "all";
    S.answers = saved && saved.answers ? { ...saved.answers } : {};
    S.essays = saved && saved.essays ? { ...saved.essays } : {};
    S.selfMarks = saved && saved.selfMarks ? { ...saved.selfMarks } : {};
    S.flags = new Set((saved && saved.flags) || []);
    S.checkedSections = new Set((saved && saved.checkedSections) || []);
    S.elapsedSec = saved && typeof saved.elapsedSec === "number" ? saved.elapsedSec : 0;
    S.submitted = Boolean(saved && saved.submitted);
    S.mock = saved && saved.mock && !S.submitted ? saved.mock : null;
    Object.assign(S, { wrongOnly: false, showAllHandouts: false, openQuestionKeys: new Set(), closedKeys: new Set(), transMode: {}, openEssaySections: new Set(), collapsedHandouts: new Set(), peekedHandouts: new Set() });
    document.body.classList.add("exam-mode-active");
    document.getElementById("examWorkspace").classList.remove("hidden");
    renderExamWorkspace();
    if (!S.submitted) startTimer();
    if (targetSecId && targetQNum !== undefined && targetQNum !== null && targetQNum !== "") jumpToQuestion(targetSecId, qKey(targetSecId, targetQNum));
    else if (targetSecId) jumpToQuestion(targetSecId, "");
    else window.scrollTo({ top: 0, behavior: "instant" });
  }

  let openTicket = 0;
  async function openPaper(paperId, targetSecId, targetQNum) {
    const root = document.getElementById("examWorkspace");
    const stub = window.QCData.get(paperId);
    if (!stub) { UI.toast("没有找到这套试卷，可能已经改名或下架"); return false; }
    if (!(stub._full && (stub._ready || stub._extra))) {
      if (engineState.paper) closePaper(true);
      document.body.classList.add("exam-mode-active");
      root.classList.remove("hidden");
      root.innerHTML = `<div class="x-load"><i></i><p>正在打开「${escapeHTML(stub.shortTitle || stub.title)}」</p></div>`;
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    const ticket = ++openTicket; // 放在 closePaper 之后：关闭旧试卷会让更早的打开请求作废
    try {
      const paper = await window.QCData.load(paperId);
      if (ticket !== openTicket) return false;
      if (engineState.paper && engineState.paper !== paper) savePaperProgress();
      enterPaper(paper, targetSecId, targetQNum, loadPaperProgress(paperId));
      if (getBridge().onExamOpened) getBridge().onExamOpened(paper);
      return true;
    } catch (e) {
      if (ticket !== openTicket) return false;
      console.error(e);
      root.innerHTML = `<div class="x-load"><p>试卷没有加载出来，请检查网络。</p><button type="button" class="btn btn-primary" id="xRetry">重新加载</button> <button type="button" class="btn" id="xLeave">返回</button></div>`;
      root.querySelector("#xRetry").onclick = () => openPaper(paperId, targetSecId, targetQNum);
      root.querySelector("#xLeave").onclick = () => (getBridge().leaveExam ? getBridge().leaveExam() : closePaper());
      return false;
    }
  }
  // 临时组成的练习卷（按知识点练习、错题重做）：不保存进度，错题记回原试卷
  function openVirtual(paper) {
    openTicket++;
    if (engineState.paper) savePaperProgress();
    enterPaper(paper, "", null, null);
    if (getBridge().onExamOpened) getBridge().onExamOpened(paper);
  }

  function closePaper(silent) {
    openTicket++;
    closeZoomModal();
    stopSpeech();
    stopTimerHandle();
    engineState.timerRunning = false;
    if (engineState.paper) savePaperProgress();
    engineState.paper = null;
    document.body.classList.remove("exam-mode-active", "no-scroll");
    const root = document.getElementById("examWorkspace");
    if (root) { root.classList.add("hidden"); root.innerHTML = ""; }
    if (silent !== true) getBridge().onExamClosed();
  }

  document.addEventListener("visibilitychange", () => {
    if (!engineState.paper || engineState.submitted || engineState.mock) return;
    if (document.hidden) { engineState._wasRunning = engineState.timerRunning; if (engineState.timerRunning) { engineState.timerRunning = false; stopTimerHandle(); savePaperProgress(); } }
    else if (engineState._wasRunning) startTimer();
  });
  window.addEventListener("pagehide", () => { if (engineState.paper) savePaperProgress(); });

  function refreshIfOpen() {
    if (engineState.paper) keepPlace(firstVisibleCard(), renderExamWorkspace);
  }

  function getCurrentPaper() {
    return engineState.paper;
  }

  // 单词本“回到原文”：打开试卷 → 展开该大题的逐句翻译（作文则展开范文）→ 滚动并高亮例句
  async function openPaperAt(paperId, secId, sentenceEn) {
    if (!(await openPaper(paperId))) return;
    const paper = engineState.paper;
    if (!paper || paper.id !== paperId) return;
    const secIdx = (paper.sections || []).findIndex((x) => x.id === secId);
    const sec = secIdx >= 0 ? paper.sections[secIdx] : null;
    if (sec) {
      if (sec.type === "writing") engineState.openEssaySections.add(sec.id);
      else if (hasTranslation(sec)) engineState.transMode[sec.id] = "on";
      else if (sec.handout) engineState.peekedHandouts.add(sec.id);
      renderExamWorkspace();
    }
    const norm = (t) => String(t || "").replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[—–]/g, "-").replace(/\s*-+\s*/g, "-").replace(/…/g, "...").replace(/\s+/g, " ").trim().toLowerCase();
    setTimeout(() => {
      const secEl = document.getElementById(`sec_${secId}`);
      if (!secEl) return;
      let target = secEl;
      const want = norm(sentenceEn).slice(0, 48);
      if (want) {
        const hit = Array.from(secEl.querySelectorAll(".tr-sent")).find((n) => {
          const en = n.querySelector(".tr-en");
          return en && norm(en.textContent).includes(want);
        });
        if (hit) {
          target = hit;
          hit.classList.add("vb-flash");
          setTimeout(() => hit.classList.remove("vb-flash"), 3200);
        }
      }
      target.scrollIntoView({ block: "center", behavior: "smooth" });
    }, 120);
  }

  // ==================== 下载试卷 ====================
  function openExportModal(paperId) {
    const paper = window.QCData.get(paperId) || engineState.paper;
    if (!paper) return;
    engineState.exportPaperId = paper.id;
    const modal = document.getElementById("exportModal");
    const sub = document.getElementById("exportModalSubtitle");
    const wrongBtn = document.getElementById("exportWrongBtn");
    if (sub) sub.textContent = cleanPaperTitle(paper.title);
    if (wrongBtn) {
      const prog = loadPaperProgress(paper.id);
      wrongBtn.classList.toggle("hidden", !(prog && prog.submitted && prog.correctCount < (prog.gradableCount === undefined ? prog.totalCount : prog.gradableCount)));
    }
    modal.classList.remove("hidden");
    const first = modal.querySelector("[data-export-mode]"); if (first) first.focus({ preventScroll: true });
  }

  function closeExportModal() {
    const modal = document.getElementById("exportModal");
    if (modal) modal.classList.add("hidden");
  }

  // ==================== 印刷级 Word (.doc) 3模式导出引擎 ====================
  async function rasterizeVisualIds(idSet) {
    const pngMap = {};
    if (idSet.size === 0) return pngMap;
    UI.toast(`正在生成 Word，共 ${idSet.size} 幅配图，请稍等`);
    await Promise.all(
      Array.from(idSet).map(async (id) => {
        const svg = getIllustrationSVG(id);
        if (svg) pngMap[id] = await svgToPngDataURL(svg);
      })
    );
    return pngMap;
  }

  function buildOptionTableHTML(sec, q, optVisMap, pngMap) {
    const opts = q.options || [];
    if (!opts.length || sec.type === "gap75") return "";

    if (optVisMap) {
      const cells = opts.map((o) => {
        const letter = getOptionLetter(o);
        const visId = optVisMap[letter];
        const png = visId && pngMap[visId] && pngMap[visId].src ? pngMap[visId].src : "";
        return `<td style="width:${Math.floor(100 / opts.length)}%;text-align:center;vertical-align:top;padding:4pt;border:0.5pt solid #e2e8f0;">
          <div style="font-weight:bold;margin-bottom:3pt;">${escapeHTML(letter)}.</div>
          ${png ? `<img src="${png}" width="110" alt="选项${escapeHTML(letter)}" />` : escapeHTML(getOptionBody(o))}
        </td>`;
      }).join("");
      return `<table class="opt-tbl" cellspacing="0" cellpadding="0"><tr>${cells}</tr></table>`;
    }

    const shortAll = opts.length === 4 && opts.every((o) => String(o).replace(/<[^>]+>/g, "").length <= 20);
    if (shortAll) {
      return `<table class="opt-tbl" cellspacing="0" cellpadding="0"><tr>${opts.map((o) => `<td style="width:25%;padding:2pt 6pt 2pt 0;">${renderRichText(o)}</td>`).join("")}</tr></table>`;
    }
    const rows = [];
    for (let i = 0; i < opts.length; i += 2) {
      const left = opts[i] ? `<td style="width:50%;padding:2pt 8pt 2pt 0;vertical-align:top;">${renderRichText(opts[i])}</td>` : "<td></td>";
      const right = opts[i + 1] ? `<td style="width:50%;padding:2pt 0;vertical-align:top;">${renderRichText(opts[i + 1])}</td>` : "<td></td>";
      rows.push(`<tr>${left}${right}</tr>`);
    }
    return `<table class="opt-tbl" cellspacing="0" cellpadding="0">${rows.join("")}</table>`;
  }

  // Word 里没有公式排版：把解答步骤中的 LaTeX 转成普通文字写法
  function texToText(t) {
    let s = String(t || "");
    const R = [[/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, "($1)/($2)"], [/\\sqrt\[3\]\{([^{}]*)\}/g, "∛($1)"], [/\\sqrt\{([^{}]*)\}/g, "√($1)"], [/\\(?:text|mathrm|mathbf|operatorname|boxed|overline)\{([^{}]*)\}/g, "$1"], [/\^\{?\\circ\}?/g, "°"]];
    for (let k = 0; k < 4; k++) R.forEach(([a, b]) => { s = s.replace(a, b); });
    const sup = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹", "-": "⁻", "+": "⁺", n: "ⁿ" };
    s = s.replace(/\^\{([\d+\-n]+)\}|\^([\dn])/g, (m, a, b) => [...(a || b)].map((c) => sup[c]).join("")).replace(/_\{?([\w]+)\}?/g, "$1").replace(/\^\{([^{}]*)\}/g, "^($1)").replace(/\^\\prime|\\prime/g, "′");
    const M = { times: "×", div: "÷", cdot: "·", pm: "±", mp: "∓", leq: "≤", le: "≤", leqslant: "≤", geq: "≥", ge: "≥", geqslant: "≥", neq: "≠", ne: "≠", approx: "≈", angle: "∠", triangle: "△", perp: "⊥", parallel: "∥", cong: "≌", sim: "∽", therefore: "∴", because: "∵", pi: "π", alpha: "α", beta: "β", theta: "θ", odot: "⊙", Rightarrow: "⇒", rightarrow: "→", to: "→", Leftrightarrow: "⇔", infty: "∞", Delta: "Δ", rho: "ρ", eta: "η", Omega: "Ω", ldots: "…", cdots: "…", dots: "…", quad: " ", qquad: "  ", sin: "sin", cos: "cos", tan: "tan" };
    return s.replace(/\\begin\{[^}]*\}(?:\{[^}]*\})?|\\end\{[^}]*\}|\\(?:left|right|displaystyle|big|Big)\b/g, "").replace(/\\([A-Za-z]+)/g, (m, w) => (w in M ? M[w] : w)).replace(/\\\\/g, "；").replace(/\\[,;:!\s]/g, " ").replace(/\\([{}%])/g, "$1").replace(/[{}&]/g, "").replace(/\(([\w√π²³.]+)\)\/\(([\w√π²³.]+)\)/g, "$1/$2").replace(/√\((\w)\)/g, "√$1").replace(/\s+/g, " ").trim();
  }
  const docText = (t) => escapeHTML(String(t || "").replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (m, a, b) => texToText(a || b))).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  function docSolutionHTML(q) {
    const s = q.solution;
    if (!s) return "";
    const arr = (v) => (Array.isArray(v) ? v : v ? [v] : []).filter(Boolean);
    return [
      arr(s.knowledge).length ? `<p><strong>【知识点】</strong>${arr(s.knowledge).map((k) => `${docText(k.name)}：${docText(k.content)}`).join("；")}</p>` : "",
      s.idea ? `<p><strong>【思路】</strong>${docText(s.idea)}</p>` : "",
      arr(s.options).map((o) => `<p>${escapeHTML(o.key)}（${o.correct ? "正确" : "错误"}）${docText(o.reason)}</p>`).join(""),
      arr(s.steps).length ? `<p><strong>【解答】</strong></p>${arr(s.steps).map((st, i) => `<p>${i + 1}. <strong>${docText(st.title)}</strong></p>${arr(st.work).map((w) => `<p style="margin-left:14pt;">${docText(w)}</p>`).join("")}${st.why ? `<p style="margin-left:14pt;color:#64748b;">依据：${docText(st.why)}</p>` : ""}`).join("")}` : "",
      arr(s.pitfalls).length ? `<p><strong>【易错】</strong>${arr(s.pitfalls).map(docText).join("；")}</p>` : ""
    ].join("");
  }

  function buildPrintGradeWordCSS() {
    return `
      @page { size: A4; margin: 1.9cm 2.1cm; }
      body { font-family: "SimSun", "宋体", "Times New Roman", serif; font-size: 10.5pt; line-height: 1.68; color: #0f172a; }
      .qc-md-table { border-collapse: collapse; margin: 4pt 0; }
      .qc-md-table th, .qc-md-table td { border: 0.75pt solid #334155; padding: 3pt 7pt; text-align: center; }
      .alt-ans-note { color: #64748b; }
      .qc-dot { font-weight: bold; text-emphasis: filled dot; text-emphasis-position: under; border-bottom: 1.5pt dotted #0f172a; }
      .qc-wavy { text-decoration: underline wavy #0f172a; }
      .qc-udouble { text-decoration: underline double #0f172a; }
      .qc-kai { font-family: "KaiTi", "楷体", "KaiTi_GB2312", "STKaiti", serif; }
      .qc-song { font-family: "SimSun", "宋体", "NSimSun", serif; }
      .qc-hei { font-family: "SimHei", "黑体", "STHeiti", sans-serif; font-weight: bold; }
      .qc-fang { font-family: "FangSong", "仿宋", "FangSong_GB2312", serif; }
      .qc-qbox { display: inline-block; border: 0.9pt solid #0f172a; padding: 0 2.5pt; margin: 0 1.5pt; font-family: "Times New Roman", "SimSun", serif; font-size: 9.5pt; }
      .qc-box { border: 1pt solid #0f172a; background: #ffffff; padding: 7pt 10pt; margin: 6pt 0; font-family: "KaiTi", "楷体", "KaiTi_GB2312", serif; }
      .qc-dbox { border: 1pt dashed #0f172a; background: #ffffff; padding: 6pt 10pt; margin: 6pt 0; font-family: "KaiTi", "楷体", "KaiTi_GB2312", serif; }
      .qc-center { text-align: center; margin: 3pt 0; }
      .qc-right { text-align: right; margin: 3pt 0; font-size: 9.5pt; }
      .qc-note { font-family: "FangSong", "仿宋", "FangSong_GB2312", serif; font-size: 9.2pt; margin-top: 5pt; line-height: 1.55; }
      body.doc-chinese .passage { font-family: "KaiTi", "楷体", "KaiTi_GB2312", "STKaiti", serif; background: #ffffff; border: 0.9pt solid #1e293b; }
      body.doc-chinese .q-stem, body.doc-chinese .opt-tbl { font-family: "SimSun", "宋体", "Times New Roman", serif; }
      body.doc-chinese u { text-decoration: underline; color: #0f172a; }
      .top-seal { display: flex; justify-content: space-between; font-size: 9pt; color: #475569; margin-bottom: 4pt; }
      .secret-mark { font-family: "SimHei", "黑体", sans-serif; font-weight: bold; color: #1e293b; }
      h1 { text-align: center; font-size: 15.5pt; margin: 2pt 0 5pt; font-family: "SimHei", "黑体", sans-serif; letter-spacing: 0.5pt; }
      .sub-meta { text-align: center; font-size: 9.5pt; color: #334155; margin: 0 0 8pt; }
      .student-line { text-align: center; font-size: 10pt; border-bottom: 1.8pt solid #0f172a; padding-bottom: 7pt; margin: 0 0 10pt; }
      .score-tbl { width: 100%; border-collapse: collapse; margin: 0 0 12pt; font-size: 9pt; text-align: center; }
      .score-tbl th, .score-tbl td { border: 0.75pt solid #334155; padding: 3.5pt 4pt; }
      .score-tbl th { background: #f1f5f9; font-family: "SimHei", "黑体", sans-serif; }
      h2 { font-size: 11.2pt; background: #f1f5f9; padding: 5pt 9pt; border-left: 3.5pt solid #0284c7; margin: 14pt 0 8pt; font-family: "SimHei", "黑体", sans-serif; color: #0f172a; }
      .inst { font-style: italic; color: #334155; margin: 3pt 0 8pt; font-size: 9.8pt; }
      .doc-img-wrap { margin: 6pt 0 8pt; text-align: center; }
      .doc-img-wrap img { border: 0.8pt solid #cbd5e1; }
      .passage { border: 0.8pt solid #94a3b8; background: #fafafa; padding: 8pt 11pt; margin: 6pt 0 10pt; text-align: justify; }
      .opt-bank { border: 0.8pt dashed #64748b; padding: 6pt 10pt; margin: 6pt 0 10pt; background: #f8fafc; }
      .opt-bank p { margin: 2pt 0; }
      .q-item { margin: 6pt 0 9pt; page-break-inside: avoid; }
      .q-stem { margin: 2pt 0 3pt; }
      .opt-tbl { width: 100%; border-collapse: collapse; margin: 2pt 0 4pt 10pt; font-size: 10pt; }
      .pic-q-tbl { width: 100%; border-collapse: collapse; margin: 4pt 0 6pt; border: 0.6pt solid #e2e8f0; }
      .pic-q-tbl td { padding: 6pt 8pt; vertical-align: middle; }
      .fill-line { margin: 4pt 0 6pt 14pt; color: #334155; }
      .wline { border-bottom: 0.75pt solid #64748b; height: 22pt; margin: 0; }
      .ans-block { background: #ecfdf5; border-left: 3pt solid #059669; padding: 6pt 10pt; margin: 5pt 0 8pt 10pt; font-size: 9.6pt; }
      .ans-block p { margin: 2pt 0; }
      .ans-title { font-weight: bold; color: #065f46; }
      .wrong-tag { color: #b91c1c; font-weight: bold; }
      .trans-doc-box { border-left: 2pt solid #3aa86b; padding: 4pt 0 4pt 10pt; margin: 8pt 0 10pt; font-size: 10pt; }
      .trans-doc-title { font-weight: bold; margin: 0 0 4pt; }
      .trans-en { margin: 6pt 0 0; }
      .trans-zh { margin: 1pt 0 0; color: #444; }
      .trans-words { margin: 1pt 0 0; color: #666; font-size: 8.8pt; }
      .handout-doc-box { background: #fffbeb; border: 1pt solid #f59e0b; padding: 8pt 11pt; margin: 8pt 0 12pt; font-size: 9.6pt; page-break-inside: avoid; }
      .handout-doc-title { font-weight: bold; color: #92400e; font-size: 10.5pt; margin: 0 0 4pt; font-family: "SimHei", "黑体", sans-serif; }
      .handout-doc-box ul { margin: 3pt 0 5pt 16pt; padding: 0; }
      .handout-doc-box li { margin: 2pt 0; }
      .footer-note { text-align: center; font-size: 8.5pt; color: #64748b; margin-top: 18pt; border-top: 0.6pt solid #cbd5e1; padding-top: 6pt; }
    `;
  }

  function buildWordHTML(paper, mode, pngMap, answersMap, marks) {
    const ctx = { paper, marks: marks || {} };
    const isFull = mode === "full";
    const isWrong = mode === "wrong";
    const showAns = isFull || isWrong;
    const modeLabel = isWrong ? "错题" : isFull ? "含答案解析" : "原卷";
    const docTitle = `${paper.title}（${modeLabel}）`;

    // 卷头评分表（原卷版专属，尽显济南正规统考风范）
    const romanLabels = (paper.sections || []).map((s, i) => {
      const m = String(s.title || "").match(/^([一二三四五六七八九十]+)[、.]/);
      return m ? m[1] : String(i + 1);
    });
    const scoreTableHTML = !isWrong
      ? `
        <table class="score-tbl">
          <tr>
            <th style="width:52pt;">题号</th>
            ${romanLabels.map((r) => `<th>${escapeHTML(r)}</th>`).join("")}
            <th style="width:46pt;">总分</th>
          </tr>
          <tr>
            <td>得分</td>
            ${romanLabels.map(() => "<td>&nbsp;</td>").join("")}
            <td>&nbsp;</td>
          </tr>
        </table>
      `
      : "";

    const sectionsHTML = (paper.sections || []).map((sec) => {
      let qList = sec.questions || [];
      if (isWrong) {
        if (sec.type === "writing") return "";
        qList = qList.filter((q) => { const r = evaluateQuestion(sec, q, (answersMap || {})[qKey(sec.id, q.num)], ctx); return !r.pending && !r.correct; });
        if (qList.length === 0) return "";
      }

      let body = "";
      if (sec.instruction) body += `<p class="inst">${renderRichText(sec.instruction)}</p>`;

      const secVisId = getSectionVisualId(paper, sec);
      if (secVisId && pngMap[secVisId] && pngMap[secVisId].src) {
        body += `<p class="doc-img-wrap"><img src="${pngMap[secVisId].src}" width="470" alt="试题图表" /></p>`;
      }
      if (sec.passage) {
        const pf = renderRichText(sec.passage)
          .replace(/_{2,}(\d+)_{2,}/g, " ____<u>&nbsp;$1&nbsp;</u>____ ")
          .replace(/(^|[\s>])(\d+)\.\s*_{3,}/g, "$1 ____<u>&nbsp;$2&nbsp;</u>____ ")
          .replace(/\((\d+)\)\s*_{3,}/g, " ____<u>&nbsp;$1&nbsp;</u>____ ");
        body += `<div class="passage">${pf}</div>`;
      }
      if (sec.optionBank && sec.optionBank.length) {
        body += `<div class="opt-bank">${sec.optionBank.map((o) => `<p>${renderRichText(o)}</p>`).join("")}</div>`;
      }

      if (sec.type === "writing") {
        if (!isFull) {
          body += `<div>${"<p class='wline'>&nbsp;</p>".repeat(12)}</div>`;
        } else if (sec.modelEssay) {
          body += `<div class="ans-block"><p class="ans-title">【参考范文】</p><p>${renderRichText(sec.modelEssay)}</p></div>`;
          body += renderWritingGuidePrintHTML(sec);
        }
      } else {
        body += qList.map((q) => {
          const qVisId = getQuestionVisualId(paper, sec, q);
          const hasImg = Boolean(qVisId && pngMap[qVisId] && pngMap[qVisId].src);
          const ansVisId = getAnswerVisualId(paper, sec, q);
          const hasAnsImg = Boolean(ansVisId && pngMap[ansVisId] && pngMap[ansVisId].src);
          const optVisMap = getOptionVisualMap(paper, sec, q);
          const cleanStem = hasImg ? stripPictureSpoiler(q.stem) : q.stem;

          let qHTML = `<div class="q-item">`;
          if (hasImg && (q.wideVisual || optVisMap || (q.options && q.options.length) || q.mode === "draw")) {
            qHTML += `<p class="q-stem"><strong>${escapeHTML(q.num)}.</strong> ${renderRichText(cleanStem)}</p>`;
            qHTML += `<p class="doc-img-wrap"><img src="${pngMap[qVisId].src}" width="${q.wideVisual ? 440 : 260}" alt="第${escapeHTML(q.num)}题配图" /></p>`;
            qHTML += buildOptionTableHTML(sec, q, optVisMap, pngMap);
            if (sec.type === "fill" && q.mode !== "draw" && !showAns) {
              qHTML += `<p class="fill-line">答：_______________________________________________________</p>`;
            }
          } else if (hasImg) {
            qHTML += `
              <table class="pic-q-tbl">
                <tr>
                  <td style="width:195pt;text-align:center;">
                    <img src="${pngMap[qVisId].src}" width="185" alt="第${escapeHTML(q.num)}题配图" />
                  </td>
                  <td>
                    <p class="q-stem"><strong>${escapeHTML(q.num)}.</strong> ${renderRichText(cleanStem)}</p>
                    ${!showAns ? `<p class="fill-line" style="margin-left:0;">答：________________________________________</p>` : ""}
                  </td>
                </tr>
              </table>
            `;
          } else {
            qHTML += `<p class="q-stem"><strong>${escapeHTML(q.num)}.</strong> ${renderRichText(cleanStem)}</p>`;
            qHTML += buildOptionTableHTML(sec, q, optVisMap, pngMap);
            if (q.mode === "draw" && !showAns) {
              qHTML += `<div style="height:82pt;border:0.6pt dashed #94a3b8;margin:6pt 0 8pt 10pt;padding:4pt 8pt;color:#94a3b8;font-size:8.5pt;">作图区</div>`;
            } else if (sec.type === "fill" && !showAns) {
              qHTML += `<p class="fill-line">答：_______________________________________________________</p>`;
            }
          }

          if (showAns) {
            const ansText = isAnswerPending(q) ? "官方答案待补录" : formatPlainAnswer(q.answer);
            const uVal = (answersMap || {})[qKey(sec.id, q.num)];
            qHTML += `
              <div class="ans-block">
                ${isWrong ? `<p class="wrong-tag">【你的作答】${escapeHTML(uVal || "未作答")}</p>` : ""}
                <p><strong>【参考答案】</strong>${escapeHTML(ansText)}</p>
                ${hasAnsImg ? `<p class="doc-img-wrap" style="text-align:left;"><img src="${pngMap[ansVisId].src}" width="260" alt="第${escapeHTML(q.num)}题参考作图" /></p>` : ""}
                ${q.analysis && !q.solution && !isListeningNoScript(sec) ? `<p><strong>【解析】</strong>${renderRichText(q.analysis)}</p>` : ""}
                ${docSolutionHTML(q)}
                ${q.keyPoint && !isListeningNoScript(sec) ? `<p><strong>【考点】</strong>${renderRichText(q.keyPoint)}</p>` : ""}
                ${q.trap && !isListeningNoScript(sec) ? `<p><strong>【易错】</strong>${renderRichText(q.trap)}</p>` : ""}
              </div>
            `;
          }
          qHTML += `</div>`;
          return qHTML;
        }).join("");
      }

      if (isFull && hasTranslation(sec)) {
        body += `
          <div class="trans-doc-box">
            <p class="trans-doc-title">【逐句对照翻译】</p>
            ${sec.translation.filter((it) => it && it.en).map((it) => `
              <p class="trans-en">${renderTransEnglish(it.en).replace(/<span class="tr-fill-num">(\d+)<\/span>/g, "($1) ").replace(/<span class="tr-fill">/g, "<u>").replace(/<\/span>/g, "</u>")}</p>
              ${it.zh ? `<p class="trans-zh">${escapeHTML(it.zh)}</p>` : ""}
              ${Array.isArray(it.words) && it.words.length ? `<p class="trans-words">${it.words.map((w) => `${escapeHTML(w.w)}${w.pos ? ` ${escapeHTML(w.pos)}` : ""} ${escapeHTML(w.zh || "")}`).join("；")}</p>` : ""}
            `).join("")}
          </div>
        `;
      }

      if (showAns && sec.handout) {
        const h = sec.handout;
        body += `
          <div class="handout-doc-box">
            <p class="handout-doc-title">本大题讲义：${escapeHTML(h.title)}</p>
            ${(h.corePoints || []).length ? `<p><strong>考点：</strong></p><ul>${h.corePoints.map((pt) => `<li>${renderRichText(pt)}</li>`).join("")}</ul>` : ""}
            ${(h.vocabulary || []).length ? `<p><strong>词块：</strong>${h.vocabulary.map(escapeHTML).join("；")}</p>` : ""}
            ${h.tips ? `<p><strong>技巧：</strong>${renderRichText(h.tips)}</p>` : ""}
          </div>
        `;
      }

      return `<div class="sec-block"><h2>${escapeHTML(sec.title)}</h2>${body}</div>`;
    }).join("");

    const prov = getPaperProvenance(paper);
    return `
      <html xmlns:o="urn:schemas-microsoft-com:office:office"
            xmlns:w="urn:schemas-microsoft-com:office:word"
            xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8" />
        <title>${escapeHTML(docTitle)}</title>
        <style>${buildPrintGradeWordCSS()}</style>
      </head>
      <body${paper.subject === "语文" ? ' class="doc-chinese"' : ""}>
        <p class="secret-mark">${isWrong ? "泉城题库 · 错题" : `${escapeHTML(prov.sourceOrg)} · ${escapeHTML(prov.examType)}`}</p>
        <h1>${escapeHTML(paper.title)}</h1>
        <p class="sub-meta">地区：${escapeHTML(prov.district)} ｜ 出处：${escapeHTML(prov.sourceOrg)} ｜ ${escapeHTML(prov.examDate)}（${escapeHTML(prov.year)}年）</p>
        <p class="sub-meta">${escapeHTML(paper.grade)} ${escapeHTML(paper.term)} · ${escapeHTML(paper.subject)} · ${escapeHTML(paper.examTime)}</p>
        <p class="student-line">学校：______________ &nbsp;&nbsp; 班级：__________ &nbsp;&nbsp; 姓名：__________ &nbsp;&nbsp; 考号：____________</p>
        ${scoreTableHTML}
        ${sectionsHTML}
        <p class="footer-note">泉城题库 · brainoralgorithm.github.io/TutorialWebsite</p>
      </body>
      </html>
    `;
  }

  function triggerDocDownload(html, filename) {
    const blob = new Blob(["\ufeff", html], { type: "application/msword;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 500);
  }

  async function downloadPaperWord(paperOrId, mode) {
    const pid = typeof paperOrId === "string" ? paperOrId : paperOrId && paperOrId.id;
    let paper = engineState.paper && engineState.paper.id === pid ? engineState.paper : null;
    if (!paper) { try { paper = await window.QCData.load(pid); } catch { UI.toast("试卷没有加载出来，请检查网络后再试"); return; } }
    const cur = engineState.paper && engineState.paper.id === paper.id;
    const saved = cur ? null : loadPaperProgress(paper.id);
    const answersMap = cur ? engineState.answers : (saved && saved.answers) || {};
    const marks = cur ? engineState.selfMarks : (saved && saved.selfMarks) || {};

    const visualIds = new Set();
    (paper.sections || []).forEach((sec) => {
      const sv = getSectionVisualId(paper, sec);
      if (sv && getIllustrationSVG(sv)) visualIds.add(sv);
      (sec.questions || []).forEach((q) => {
        const qv = getQuestionVisualId(paper, sec, q);
        if (qv && getIllustrationSVG(qv)) visualIds.add(qv);
        if (mode === "full" || mode === "wrong") {
          const av = getAnswerVisualId(paper, sec, q);
          if (av && getIllustrationSVG(av)) visualIds.add(av);
        }
        const ov = getOptionVisualMap(paper, sec, q);
        if (ov) Object.values(ov).forEach((id) => { if (getIllustrationSVG(id)) visualIds.add(id); });
      });
    });

    const pngMap = await rasterizeVisualIds(visualIds);
    docMode = true;
    let html = "";
    try { html = buildWordHTML(paper, mode, pngMap, answersMap, marks); } finally { docMode = false; }
    const suffix = mode === "wrong" ? "（错题）" : mode === "full" ? "（含答案解析）" : "（原卷）";
    triggerDocDownload(html, `${paper.title}${suffix}.doc`);
    closeExportModal();
    UI.toast(`已下载：${paper.shortTitle || paper.title}${suffix}`);
  }

  async function downloadWrongBookWord(items) {
    const list = Array.isArray(items) && items.length ? items : getWrongBook();
    if (!list.length) { UI.toast("错题本还是空的"); return; }
    // 配图存在各自的试卷里，先把用到的试卷加载进来
    await Promise.all([...new Set(list.map((it) => it.paperId))].map((id) => window.QCData.load(id).catch(() => null)));
    const visualIds = new Set();
    list.forEach((it) => {
      if (it.visualId && getIllustrationSVG(it.visualId)) visualIds.add(it.visualId);
      if (it.optionVisuals) Object.values(it.optionVisuals).forEach((id) => { if (getIllustrationSVG(id)) visualIds.add(id); });
    });
    const pngMap = await rasterizeVisualIds(visualIds);

    docMode = true;
    const itemsHTML = list.map((it, idx) => {
      const hasImg = Boolean(it.visualId && pngMap[it.visualId] && pngMap[it.visualId].src);
      const cleanStem = hasImg ? stripPictureSpoiler(it.stem) : it.stem;
      return `
        <div class="q-item">
          <p class="q-stem"><strong>${idx + 1}.</strong> <span style="color:#0369a1;">[${escapeHTML(it.paperTitle)} · ${escapeHTML(it.secTitle)} · 第${escapeHTML(it.qNum)}题]</span></p>
          ${hasImg ? `<p class="doc-img-wrap" style="text-align:left;"><img src="${pngMap[it.visualId].src}" width="210" /></p>` : ""}
          <p class="q-stem">${renderRichText(cleanStem)}</p>
          ${it.options && it.options.length ? buildOptionTableHTML({ type: it.secType }, { options: it.options }, it.optionVisuals, pngMap) : ""}
          <div class="ans-block">
            <p class="wrong-tag">【上次作答】${escapeHTML(it.userWrongAnswer || "未作答")}（错过 ${it.wrongCount || 1} 次）</p>
            <p><strong>【正确答案】</strong>${escapeHTML(formatPlainAnswer(it.answer))}</p>
            ${it.analysis ? `<p><strong>【解析】</strong>${renderRichText(it.analysis)}</p>` : ""}
            ${it.keyPoint ? `<p><strong>【考点】</strong>${renderRichText(it.keyPoint)}</p>` : ""}
          </div>
        </div>
      `;
    }).join("");
    docMode = false;

    const html = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office"
            xmlns:w="urn:schemas-microsoft-com:office:word"
            xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8" />
        <title>泉城题库 · 错题本</title>
        <style>${buildPrintGradeWordCSS()}</style>
      </head>
      <body>
                <h1>错题本（共 ${list.length} 题）</h1>
        ${itemsHTML}
        <p class="footer-note">泉城题库 · brainoralgorithm.github.io/TutorialWebsite</p>
      </body>
      </html>
    `;
    triggerDocDownload(html, `错题本（${list.length} 题）.doc`);
    UI.toast(`已下载错题本，共 ${list.length} 题`);
  }

  // ==================== 下载弹窗 ====================
  document.addEventListener("click", (e) => {
    if (!e.target || !e.target.closest) return;
    if (e.target.closest("#closeExportModal") || e.target.id === "exportModal") closeExportModal();
    const b = e.target.closest("[data-export-mode]");
    if (b) { closeExportModal(); downloadPaperWord(engineState.exportPaperId || engineState.paper, b.dataset.exportMode); }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeExportModal(); });

  document.documentElement.dataset.theme = engineState.prefs.theme || "light";
  function renderAnswerFor(paperId, secId, num) {
    const p = window.QCData.get(paperId), sec = p && (p.sections || []).find((x) => x.id === secId), q = sec && (sec.questions || []).find((x) => String(x.num) === String(num));
    if (!q) return "";
    const keep = engineState.paper;
    engineState.paper = p;
    try { return renderAnswerPanel(sec, q, `__view_${secId}_${num}`, { self: false, pending: true }); } finally { engineState.paper = keep; }
  }

  window.QuanchengExamEngine = {
    renderAnswerFor,
    getPaperProvenance, openPaper, openVirtual, closePaper, refreshIfOpen, getCurrentPaper, openPaperAt,
    downloadPaperWord, downloadWrongBookWord, openExportModal, getPaperMetaCounts, loadPaperProgress,
    getWrongBook, saveWrongBook, removeWrongItem, clearWrongBook, getIllustrationSVG, openZoomModal,
    renderRichText, cleanPaperTitle, ICO,
    getPrefs: () => engineState.prefs,
    setPref: (k, v) => { engineState.prefs[k] = v; savePrefs(); document.documentElement.dataset.theme = engineState.prefs.theme || "light"; }
  };
})();
