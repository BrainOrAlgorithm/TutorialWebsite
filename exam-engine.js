/**
 * 泉城题库 · 做题引擎
 * 试卷页（左文右题、答题卡、计时与模拟考试）、批改与自评、逐题解析、逐句翻译、整篇连读、错题收集、Word 导出。
 * 每次操作只更新被点到的那一题，不重画整页。
 */
(function () {
  const PROGRESS_PREFIX = "quancheng_paper_prog_v1_";
  const WRONG_BOOK_KEY = "quancheng_wrong_book_v1";
  const FAV_Q_KEY = "quancheng_fav_q_v1";
  const PREFS_KEY = "quancheng_exam_prefs_v1";
  const HISTORY_LOG_KEY = "quancheng_history_log_v1";

  function getHistoryLog() {
    const list = loadJSON(HISTORY_LOG_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function saveHistoryLog(list) {
    saveJSON(HISTORY_LOG_KEY, Array.isArray(list) ? list.slice(0, 500) : []);
  }

  function appendHistoryLog(entry) {
    if (!entry) return;
    const list = getHistoryLog();
    const row = Object.assign({
      id: `h_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      updatedAt: Date.now()
    }, entry);
    list.unshift(row);
    saveHistoryLog(list);
    return row;
  }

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
    pageWidth: "full", // full 铺满屏幕 | mid 居中（最宽 1360）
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
    openTranscripts: new Set(),
    collapsedHandouts: new Set(),
    peekedHandouts: new Set(),
    speakingKey: null,
    readAll: null,
    speechRate: 0.95,
    elapsedSec: 0,
    timerRunning: false,
    timerHandle: null,
    exportPaperId: null,
    vocabReturn: null,
    prefs: Object.assign({}, defaultPrefs, loadJSON(PREFS_KEY, {}))
  };

  const UI = window.QCUI;
  function getBridge() {
    return window.QuanchengBridge || { isPaperFav: () => false, toggleFavPaper: () => false, onExamClosed: () => {}, onProgressChanged: () => {}, onWrongBookChanged: () => {} };
  }
  // 模拟考试交卷前：不显示任何解析、翻译和答案
  const locked = () => Boolean(engineState.mock && !engineState.submitted);

  const { typo: typoRaw, getPaperProvenance, getSectionVisualId, getQuestionVisualId, getOptionVisualMap, getAnswerVisualId, getIllustrationSVG, getOptionLetter, getOptionBody, getPaperMetaCounts, getShortSectionTitle } = window.QCCore;

  let _subOverride = "";
  const subjectNow = () => _subOverride || (engineState.paper && engineState.paper.subject) || "";
  const typo = (s, sub) => typoRaw(s, sub || subjectNow());

  // 数学、物理题干里的简单分数写成上下结构，变量与点名用数学斜体，与解析里的公式和印刷试卷保持一致
  const NOT_VAR = new Set(["SAS", "ASA", "AAS", "SSS", "HL", "SSA", "AAA", "SA", "AA", "PK", "AI", "APP", "NBA", "CBA", "VR", "GPS", "KTV", "ETC", "PC", "DNA", "PM", "AM", "AQI"]);
  let optTalk = false; // 正在排选择题的讲解，而且题里没有用 A～D 给点命名
  function mathy(html) {
    const sub = subjectNow();
    if (sub !== "数学" && sub !== "物理") return html;
    if (sub === "数学") html = html.replace(/&#39;/g, "'").replace(/&lt;/g, "＜").replace(/&gt;/g, "＞"); // 带撇的字母 A′ 和后面的算式连在一起认
    return html.split(/(<[^>]+>|&[a-z#0-9]+;)/).map((t, i) => {
      if (i % 2 || !t) return t;
      if (sub === "数学") {
        if (/ \/\/ /.test(t)) t = t.replace(/([A-Za-z]) \/\/ (?=[A-Za-z])/g, "$1 ∥ ");
        // 带分数线、根号的算式排成课本上的样子（见 qc-math.js），其余文字照旧
        const L = window.QCMath ? window.QCMath.split(t) : [[t]];
        if (L.length > 1 || L[0].length > 1) return L.map(([o, x]) => (x ? `<span class="mx" data-tex="${x.trim().replace(/</g, "&lt;").replace(/>/g, "&gt;")}">${o}</span>` : plainVars(o, sub))).join("");
      }
      return plainVars(t, sub);
    }).join("").replace(/＜/g, "&lt;").replace(/＞/g, "&gt;");
  }
  // 原文里写成 R_A、ρ_水 的，下划线后面的是下标
  const SUBS = /(\u0004?)([A-Za-zρηΔλΩ]{1,3})(\u0005?)_\u0004?([浮合](?:[甲乙丙]|[a-z\d](?![A-Za-z0-9]))|醒后|睡前|乌龟|食用油|煤油|酱油|盐水|淡水|海水|黄河水|酒精|四边形|干木柴|小鸭|大鸭|铌合金|冬枣|樱桃|滑动|[甲乙丙丁铜铁铝水浮压总冰液汞额热吸放拉排人动盐地支煤]|max|min|[A-Z]{1,2}|[a-z]{1,2}|\d)\u0005?(?![A-Za-z0-9])/g;
  function plainVars(t, sub) {
      if (sub === "数学") t = t.replace(/([a-z])\u0304/g, "\u0010$1\u0011"); // 平均数 x̄：横线要压在字母上，交给公式去画
      if (sub === "数学") {
        t = t.replace(/(^|[^\w√)\]²³⁴°′π.\/⁰¹⁻])(?:\(([^()（）/\u4e00-\u9fff]{1,14})\)|(\d*√\d+|\d{1,4}[a-z]?[²³⁴]?|[a-zπ][²³⁴]?))\/(?:\(([^()（）/\u4e00-\u9fff]{1,14})\)|(√\d+|\d{1,4}))(?![\w√(\/²³⁴π]|\.\d)/g, (m, a, n1, n2, d1, d2) => (n2 && d2 && +n2 > 1900 && +d2 <= 31 ? m : `${a}\u0001${n1 || n2}\u0002${d1 || d2}\u0003`));
      }
      if (sub === "数学") {
        t = t.replace(/(^|[^A-Za-z])([A-Z]{1,5}|[a-z]|[abckmnt][xy]|xy|a[bcdmnt]|b[acmnt]|c[ab]|k[ab]|mn)(?![A-Za-z])/g, (m, a, v, off, all) => {
          const rest = all.slice(off + m.length), before = all.slice(0, off + a.length);
          if (NOT_VAR.has(v)) return m;
          if (/^(?:a[mnt]|[bm]y)$/.test(v) && !/[=+\-−–×<>＜＞≤≥≠^²³(（]\s*\d*$/.test(before) && !/^\s*[=+\-−–²³<>＜＞≤≥≠]/.test(rest)) return m; // kx、ab 这类字母相乘也排斜体；am、by 等像单词的，旁边有运算符号才算。cm、km 是单位，不在名单里
          if (optTalk && /^[A-D]$/.test(v)) return m;
          if (/^[A-H]$/.test(v) && (/(?:选|项|答案|答|图)[：:\s]*$/.test(before) || /^\s*(?:[.．、]|选?项|正确|错误|符合|不符|[：:])/.test(rest))) return m;
          if (/^[mgstlhkL]$/.test(v) && /\d\s?$/.test(before) && !/^\s*[\d²³+\-−=×÷<>≤≥),，]/.test(rest)) return m;
          return `${a}\u0004${v}\u0005`;
        });
      }
      if (sub === "数学") t = t.replace(/(^|[^\w\u0004])(?:\u0004)?S(?:\u0005)?_?(△|平行四边形|四边形|矩形|菱形|正方形|梯形|扇形|阴影|▱)(\u0004?[A-Z]{0,6}\u0005?)/g, (m, a, k, v) => `${a}\u0004S\u0005\u000e${k}${v}\u000f`); // 面积 S△ABC：右边是下标
      t = t.replace(SUBS, "$1$2$3\u000e$4\u000f");
      return t.replace(/\u000e/g, "<sub>").replace(/\u000f/g, "</sub>").replace(/\u0001/g, '<span class="fr"><span>').replace(/\u0002/g, "</span><span>").replace(/\u0003/g, "</span></span>").replace(/\u0004/g, '<var>').replace(/\u0005/g, "</var>").replace(/\u0010(?:<var>)?([a-z])(?:<\/var>)?\u0011/g, '<span class="mx" data-tex="\\bar{$1}">$1\u0304</span>');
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

  function renderRichText(str, sub) {
    if (sub) {
      const prev = _subOverride;
      _subOverride = sub;
      try { return renderRichText(str); } finally { _subOverride = prev; }
    }
    if (subjectNow() === "数学" && str != null && String(str).indexOf("$") !== -1) {
      const stash = [];
      const masked = String(str).replace(/\$\$[\s\S]+?\$\$|\$[^$\n]+?\$/g, (m) => {
        const isDisp = m.startsWith("$$") && m.endsWith("$$") && m.length > 4;
        const tex = (isDisp ? m.slice(2, -2) : m.slice(1, -1)).replace(/[\uE010-\uE01F]/g, "");
        const idx = stash.length;
        stash.push(`<span class="mx${isDisp ? " mx-display" : ""}" data-tex="${escapeHTML(tex)}">${escapeHTML(tex)}</span>`);
        return `\uE020${idx}\uE021`;
      });
      if (stash.length) {
        return mathy(richText(masked)).replace(/\uE020(\d+)\uE021/g, (_, i) => stash[+i]);
      }
    }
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
      return mathy(escapeHTML(part).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\*\*/g, "").replace(/&lt;(\/?su[bp])&gt;/g, "<$1>").replace(/\n/g, "<br>"));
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
  // 排公式之前：方程组里有分数时把行距拉开；很长的一串数、很长的方括号允许在逗号、加号处换行
  function roomy(x) {
    if (/\\begin\{(?:cases|aligned|array)/.test(x)) return /\\[dt]?frac/.test(x) ? x.replace(/\\\\(?!\[)/g, "\\\\[.6em]") : x;
    if (x.length < 32) return x;
    x = x.replace(/\\left([[(])((?:(?!\\left|\\right|frac).)*)\\right([\])])/g, (m, a, c, b) => (c.length > 30 ? `\\bigl${a}${c}\\bigr${b}` : m));
    let d = 0, o = "";
    for (let i = 0; i < x.length; i++) {
      const c = x[i], cmd = c === "\\" && /^\\(?:left|right|[a-zA-Z]+|.)/.exec(x.slice(i))[0];
      if (cmd) { if (cmd === "\\left") d++; else if (cmd === "\\right") d--; o += cmd; i += cmd.length - 1; continue; }
      if (/[{([]/.test(c)) d++; else if (/[})\]]/.test(c)) d--;
      o += c === "," && d === 0 ? ",\\allowbreak " : c;
    }
    return o;
  }
  function typesetMath(root) {
    const els = (root || document).querySelectorAll(".mx:not(.mx-done)");
    if (!els.length) return;
    loadKatex().then(() => {
      els.forEach((el) => {
        if (el.classList.contains("mx-done")) return;
        try {
          window.katex.render(roomy(el.getAttribute("data-tex") || ""), el, {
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
      let over = 0; k.querySelectorAll(".base").forEach((x) => { const r = x.getBoundingClientRect(); if (r.right > lim) over = Math.max(over, r.width / (lim - 2 - box.getBoundingClientRect().left)); });
      if (over) wide.push([k, over]);
    });
    // 只长一点点的，字缩小一点就放得下；长得多的才左右滑动
    wide.forEach(([k, over]) => (over < 1.22 ? (k.style.fontSize = (1.1 / Math.max(over, 1) * 0.985).toFixed(3) + "em") : k.classList.add("is-wide")));
  }
  // 公式字体到位后宽度会变，再量一次
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", () => markWide(document.querySelectorAll(".mx-done")));
  let mxFrame = 0;
  function scheduleTypeset() {
    if (mxFrame) return;
    mxFrame = requestAnimationFrame(() => { mxFrame = 0; typesetMath(document); syncEvidence(); });
  }
  // 英语：把已展开的精讲用到的依据句在原文里标出来，段落前标段号
  // 语文：离这道题最近的文章排在前面（“现代文·主观题”用的是前一大题的文章）
  function cnBoxes(secs, k, get) {
    const L = secs.map((s, i) => ({ id: s.id, i })).filter((x) => x.i <= k && secs[x.i].type !== "writing").sort((a, b) => b.i - a.i).slice(0, 4);
    return L.map((x) => ({ id: x.id, el: get(x.id) })).filter((x) => x.el);
  }
  function syncQuotes(root) {
    const secs = engineState.paper.sections, get = (id) => root.querySelector(`[data-passage="${CSS.escape(id)}"] .exam-passage`), all = new Map();
    secs.forEach((sec, k) => root.querySelectorAll(`#sec_${CSS.escape(sec.id)} .x-ana`).forEach((ana) => {
      const hit = findQ(ana.closest(".x-q").id.replace("qcard_", ""));
      if (!ana._cn) ana._cn = window.QCCn.link(ana, cnBoxes(secs, k, get));
      ana._cn.forEach((q) => { if (!all.has(q.id)) all.set(q.id, new Map()); const m = all.get(q.id), o = m.get(q.key); if (o) { if (hit && !o.nums.includes(hit.q.num)) o.nums.push(hit.q.num); } else m.set(q.key, { ...q, nums: hit ? [hit.q.num] : [] }); });
    }));
    secs.forEach((sec) => root.querySelectorAll(`[data-passage="${CSS.escape(sec.id)}"] .exam-passage`).forEach((el) => { const L = [...(all.get(sec.id) || new Map()).values()], sig = L.map((q) => q.key + q.nums + q.c).join(";") || "0"; if (el._ev === sig || (sig === "0" && !el._ev)) return; el._ev = sig; window.QCCn.paint(el, L); }));
  }
  function syncEvidence() {
    if (window.QCCn && engineState.paper && engineState.paper.subject === "语文") { const r = document.getElementById("examWorkspace"); if (r) syncQuotes(r); return; }
    if (!window.QCEn || !engineState.paper || engineState.paper.subject !== "英语") return;
    const root = document.getElementById("examWorkspace"); if (!root) return;
    engineState.paper.sections.forEach((sec) => {
      const el = root.querySelector(`[data-passage="${CSS.escape(sec.id)}"] .exam-passage`); if (!el || sec.type === "writing") return;
      const want = new Map();
      root.querySelectorAll(`#sec_${CSS.escape(sec.id)} .en-go`).forEach((b) => {
        const hit = findQ(b.closest(".x-q").id.replace("qcard_", ""));
        b.dataset.evGo.split("|")[1].split(",").forEach((i) => { if (!want.has(+i)) want.set(+i, new Set()); if (hit) want.get(+i).add(hit.q.num); });
      });
      const sig = [...want].map(([i, n]) => `${i}:${[...n]}`).join(";") || "0";
      if (el._ev === sig) return;
      el._ev = sig;
      el.classList.toggle("ev-quiet", /完形/.test(sec.title || "") && root.querySelectorAll(`#sec_${CSS.escape(sec.id)} .x-ana`).length > 2); // 完形几乎每句都有空，展开得多时只在点“在原文里看”时标出来
      window.QCEn.paint(el, sec, want);
    });
  }
  // “在原文里看”：滚到那一句并闪一下；离开了题目就给一个回来的按钮
  const backBtn = document.createElement("button");
  backBtn.type = "button"; backBtn.className = "en-back"; backBtn.textContent = "回到这道题"; backBtn.hidden = true;
  let backCard = null, backTimer = 0;
  backBtn.addEventListener("click", () => { backBtn.hidden = true; if (backCard && backCard.isConnected) window.scrollTo({ top: backCard.getBoundingClientRect().top + window.scrollY - 76, behavior: "smooth" }); });
  document.body.append(backBtn);
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest(".en-go, .cn-q"); if (!b) return;
    const root = document.getElementById("examWorkspace"), cn = b.dataset.cnGo, [sid, ii] = (cn || b.dataset.evGo).split("|");
    const near = b.closest(".exam-section-card"), pick = (A) => { const V = A.filter((m) => m.offsetParent), N = V.filter((m) => near && near.contains(m)); return N.length ? N : V.length ? V.filter((m) => m.closest("[data-passage]") === V[0].closest("[data-passage]")) : A; };
    const ms = pick(cn ? [...root.querySelectorAll(`[data-passage="${CSS.escape(sid)}"] mark.cn-m`)].filter((m) => m.dataset.k.split("\n").includes(cn)) : ii.split(",").flatMap((i) => [...root.querySelectorAll(`[data-passage="${CSS.escape(sid)}"] mark.en-m[data-s="${i}"]`)]));
    if (!ms.length && cn) return;
    if (!ms.length) { // 七选五：整句都是空格，原文里没有字可标，就跳到那个空
      const hit = findQ(b.closest(".x-q").id.replace("qcard_", "")), box = root.querySelector(`[data-passage="${CSS.escape(sid)}"]`), hole = hit && box && [...box.querySelectorAll("button, u, span, b, i")].find((x) => x.textContent.trim() === String(hit.q.num));
      if (hole) { backCard = b.closest(".x-q"); hole.scrollIntoView({ block: "center", behavior: "smooth" }); hole.classList.remove("q-highlight-flash"); void hole.offsetWidth; hole.classList.add("q-highlight-flash"); setTimeout(() => hole.classList.remove("q-highlight-flash"), 1600); } else UI.toast("原文里没有找到这一句");
      return;
    }
    const y = window.scrollY; backCard = b.closest(".x-q");
    ms[0].scrollIntoView({ block: "center", behavior: "smooth" });
    ms.forEach((m) => { m.classList.remove("is-now"); void m.offsetWidth; m.classList.add("is-now"); });
    clearTimeout(backTimer);
    backTimer = setTimeout(() => { ms.forEach((m) => m.classList.remove("is-now")); backBtn.hidden = Math.abs(window.scrollY - y) < 120; backTimer = setTimeout(() => { backBtn.hidden = true; }, 15000); }, 1400);
  });
  if (typeof MutationObserver !== "undefined") {
    new MutationObserver((muts) => {
      for (const m of muts) {
        for (const n of m.addedNodes) {
          if (n.nodeType === 1 && ((n.classList && n.classList.contains("mx")) || (n.classList && n.classList.contains("x-q")) || (n.querySelector && n.querySelector(".mx:not(.mx-done), .x-q, .exam-passage")) || (m.target.closest && m.target.closest("[data-passage]") && !n.matches(".en-m, .pn")))) {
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

  // 读题标色：solution.keys 里每个条件一种颜色，题干、读题、步骤里用到它的地方颜色和编号都一样
  // 标记先换成私用字符再排版，排完换成标签，不会打断公式：\uE011～\uE016 条件 1～6，\uE010 所求，\uE017 结果，\uE01F 结束
  const KC = (n) => String.fromCharCode(0xe010 + n);
  const kPut = (t, x, n) => { const s = String(t == null ? "" : t), i = x ? s.indexOf(x) : -1; return i < 0 || s.includes(KC(n) + x) ? s : `${s.slice(0, i)}${KC(n)}${x}\uE01F${s.slice(i + x.length)}`; };
  const kHTML = (h) => h.replace(/[\uE010-\uE017]/g, (c) => { const n = c.charCodeAt(0) - 0xe010; return n === 7 ? '<mark class="kx ke">' : `<mark class="kx ${n ? `c${n}` : "kg"}"><i class="kn">${n || "问"}</i>`; }).replace(/\uE01F/g, "</mark>");
  const kList = (s) => { let n = 0; return ((s && s.keys) || []).map((k) => ({ ...k, n: k.goal ? 0 : Math.min(6, ++n) })); };
  function kSolution(s) {
    const K = kList(s); if (!K.length && !s.end) return s;
    const o = { ...s, steps: (s.steps || []).map((x) => ({ ...x, work: [].concat(x.work || []) })), options: (s.options || []).map((x) => ({ ...x })) };
    const at = ([w, x], n) => {
      if (w === "idea") o.idea = kPut(o.idea, x, n);
      else if (/^[A-H]$/.test(w)) { const p = o.options.find((y) => y.key === w); if (p) p.reason = kPut(p.reason, x, n); }
      else { const t = o.steps[w - 1]; if (!t) return; const i = t.work.findIndex((y) => String(y).includes(x)); if (i >= 0) t.work[i] = kPut(t.work[i], x, n); else if (String(t.why || "").includes(x)) t.why = kPut(t.why, x, n); else t.title = kPut(t.title, x, n); }
    };
    K.forEach((k) => (k.at || []).forEach((a) => at(a, k.n)));
    if (s.end) { const t = o.steps[s.end[0] - 1]; if (t) for (let i = t.work.length - 1; i >= 0; i--) if (String(t.work[i]).includes(s.end[1])) { const j = t.work[i].lastIndexOf(s.end[1]); t.work[i] = `${t.work[i].slice(0, j)}${KC(7)}${s.end[1]}\uE01F${t.work[i].slice(j + s.end[1].length)}`; break; } }
    return o;
  }
  const kStem = (q, stem) => (q.solution && q.solution.keys ? kHTML(renderRichText(kList(q.solution).filter((k) => !k.src).reduce((t, k) => kPut(t, k.q, k.n), String(stem || "")))) : renderRichText(stem));

  function renderMathSolutionHTML(q) {
    if (!q || !q.solution) return "";
    const s = kSolution(q.solution);
    optTalk = subjectNow() === "数学" && (q.options || []).length > 1 && !/[A-Z]{2,}|(?:点|∠|△|边|角|圆|⊙|直线|线段)\s*[A-D]|(?:^|[^A-Za-z])[A-D](?=[,，、(（₁₂']|\s*[(（])/.test([q.stem, ...q.options.map((o) => getOptionBody(o))].join("\n").replace(/\\[a-zA-Z]+/g, " "));
    try {
    const cn = subjectNow() === "语文", T = (x) => kHTML((cn ? renderRichText : renderMathText)(x));
    const keys = kList(s).map((k) => `<li>${T(`${KC(k.n)}${k.q}\uE01F`)}${k.src ? `<span class="ms-src">${escapeHTML(k.src)}</span>` : ""}<span class="ms-to">${k.goal ? "" : "→ "}${T(k.m)}</span></li>`).join("");
    const list = (arr) => (Array.isArray(arr) ? arr : arr ? [arr] : []).filter(Boolean);
    const row = (k, body, cls) => (body ? `<div class="x-step ${cls || ""}"><b class="x-lab">${k}</b><div>${body}</div></div>` : "");
    const ul = (arr) => (list(arr).length === 1 ? `<p>${T(list(arr)[0])}</p>` : list(arr).length ? `<ul class="x-ul">${list(arr).map((x) => `<li>${T(x)}</li>`).join("")}</ul>` : "");
    const kn = list(s.knowledge).map((k) => `<div><dt>${T(k.name)}</dt><dd>${T(k.content)}</dd></div>`).join("");
    const figs = list(s.figures).map((f) => `
      <figure class="ms-fig">
        <button type="button" class="ms-fig-svg" data-zoom-sol="1" data-zoom-title="第 ${escapeHTML(q.num)} 题解题图" aria-label="放大查看解题图">${sanitizeSolutionSvg(f.svg)}</button>
        ${list(f.legend).length || f.caption ? `<figcaption>${list(f.legend).length ? `<ul class="ms-legend">${list(f.legend).map((l) => `<li><span class="ms-swatch ms-sw-${escapeHTML(l.style || "dash")}" style="--c:${escapeHTML(/^#[0-9a-f]{3,8}$/i.test(l.color || "") ? l.color : "#e11d48")}"></span><span>${T(l.label)}</span></li>`).join("")}</ul>` : ""}${f.caption ? `<p>${T(f.caption)}</p>` : ""}</figcaption>` : ""}
      </figure>`).join("");
    const picks = String(s.answer || "").match(/^\s*[A-H](?:\s*[、,，]?\s*[A-H])*(?![A-Za-z])/); // 要选的那一项旁边写“选它”：✓✗ 只说这一项讲得对不对
    const opts = list(s.options).map((o) => `<li class="${o.correct ? "ok" : "bad"}"><b>${escapeHTML(o.key)}</b><i>${o.correct ? ICO.check : ICO.cross}<span class="sr">${o.correct ? "正确" : "错误"}</span></i><div>${picks && picks[0].includes(o.key) ? '<span class="ms-pick">选它</span>' : ""}${T(o.reason)}</div></li>`).join("");
    const steps = list(s.steps).map((st, i) => `
      <li><b class="ms-no">${i + 1}</b><div>
        <h5>${T(st.title)}${s.crux === i + 1 ? '<span class="ms-crux">关键一步</span>' : ""}</h5>
        ${list(st.work).map((w) => `<div class="ms-line">${T(w)}</div>`).join("")}
        ${st.why ? `<p class="ms-why"><span>依据</span>${T(st.why)}</p>` : ""}
      </div></li>`).join("");
    return `
      <div class="math-sol">
        ${s.stemIssue ? row("题目说明", `<p>${T(s.stemIssue)}</p>`, "is-note") : ""}
        ${s.answerCheck === "official_wrong" && s.answerNote ? row("答案勘误", `<p>${T(s.answerNote)}</p>`, "is-note") : ""}
        ${keys ? row(cn ? "审题" : "读题", `<ul class="ms-keys">${keys}</ul>`) : ""}
        ${kn ? row(cn ? "考点" : "知识点", `<dl class="ms-kn">${kn}</dl>`) : ""}
        ${cn ? row("方法", s.summary ? `<p>${T(s.summary)}</p>` : "", "is-kp") : ""}
        ${row("思路", s.idea ? `<p>${T(s.idea)}</p>` : "")}
        ${figs ? row("图解", figs, "is-fig") : ""}
        ${(subjectNow() === "数学" ? (r) => r.reverse() : (r) => r)([
          opts ? row("逐项看", `<ul class="ms-opts">${opts}</ul>`) : "",
          steps ? row("解答", `<ol class="ms-steps">${steps}</ol>`, "is-steps") : ""]).join("")}
        ${row("检验", s.check ? `<p>${T(s.check)}</p>` : "")}
        ${row("评分", ul(s.scoring))}
        ${row("易错", ul(s.pitfalls), "is-trap")}
        ${cn ? "" : row("方法", s.summary ? `<p>${T(s.summary)}</p>` : "", "is-kp")}
      </div>`;
    } finally { optTalk = false; }
  }

  // ==================== 图标 ====================
  const svgI = (d, w) => `<svg class="i" viewBox="0 0 24 24" width="${w || 18}" height="${w || 18}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICO = {
    back: svgI('<path d="M15 5l-7 7 7 7"/>', 20),
    check: svgI('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 16),
    cross: svgI('<path d="M6 6l12 12M18 6L6 18"/>', 16),
    judgeOk: '<svg class="i" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.2 12.6l4.6 4.6L18.8 7.6"/></svg>',
    judgeBad: '<svg class="i" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.8 6.8l10.4 10.4M17.2 6.8L6.8 17.2"/></svg>',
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
    headphones: svgI('<path d="M4 13a8 8 0 0116 0"/><rect x="3" y="13" width="3.5" height="6" rx="1.5"/><rect x="17.5" y="13" width="3.5" height="6" rx="1.5"/>', 16),
    script: svgI('<path d="M6 4h9l4 4v12H6z"/><path d="M15 4v4h4M9 12h6M9 16h4"/>', 15),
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

  let _wrongActiveCache = null;
  let _favQIdCache = null;

  function getWrongBook() {
    const list = loadJSON(WRONG_BOOK_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function saveWrongBook(list) {
    _wrongActiveCache = null;
    saveJSON(WRONG_BOOK_KEY, list);
    getBridge().onWrongBookChanged();
  }

  function isIdInWrongBook(id) {
    if (!_wrongActiveCache) {
      _wrongActiveCache = new Set(getWrongBook().filter((it) => !it.ok).map((it) => it.id));
    }
    return _wrongActiveCache.has(id);
  }

  function removeWrongItem(id) {
    const next = getWrongBook().filter((item) => item.id !== id);
    saveWrongBook(next);
    const parts = String(id || "").split("::");
    if (parts.length >= 3) {
      const pid = parts[0], key = qKey(parts[1], parts.slice(2).join("::"));
      const saved = loadPaperProgress(pid);
      if (saved && saved.selfMarks && saved.selfMarks[key] === "wrong") {
        delete saved.selfMarks[key];
        saveJSON(getProgressStorageKey(pid), saved);
      }
      if (engineState.paper && engineState.paper.id === pid && engineState.selfMarks[key] === "wrong") {
        delete engineState.selfMarks[key];
      }
    }
  }

  function clearWrongBook() {
    saveWrongBook([]);
  }

  function getFavQuestions() {
    const list = loadJSON(FAV_Q_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function saveFavQuestions(list) {
    _favQIdCache = null;
    saveJSON(FAV_Q_KEY, list);
    window.dispatchEvent(new CustomEvent("qc-favq", { detail: { count: list.length } }));
  }

  function isIdFavQuestion(id) {
    if (!_favQIdCache) {
      _favQIdCache = new Set(getFavQuestions().map((it) => it.id));
    }
    return _favQIdCache.has(id);
  }

  function questionIdentity(paper, sec, q) {
    const f = q.from || { paperId: paper.id, secId: sec.id, num: q.num };
    const src = window.QCData.get(f.paperId) || paper;
    const id = `${f.paperId}::${f.secId}::${f.num}`;
    const topic = q._zjTopic || (window.QCTopics ? window.QCTopics.tagQuestion(src, sec, q).t : "");
    return { f, src, id, topic };
  }

  function buildQuestionSnapshot(paper, sec, q) {
    const { f, src, id, topic } = questionIdentity(paper, sec, q);
    return {
      id,
      paperId: f.paperId,
      paperTitle: src.shortTitle || src.title,
      grade: src.grade || paper.grade || "",
      subject: src.subject || paper.subject || "",
      district: src.district || "",
      year: src.year || "",
      secId: f.secId,
      secTitle: getShortSectionTitle(q.from ? q.from.secTitle || sec.title : sec.title),
      secType: sec.type,
      qNum: f.num,
      stem: q.stem,
      options: q.options || [],
      answer: q.answer,
      analysis: q.analysis || "",
      keyPoint: [q.keyPoint, q.trap].filter(Boolean).join("\n"),
      topic,
      visualId: getQuestionVisualId(q.from ? src : paper, sec, q),
      optionVisuals: getOptionVisualMap(q.from ? src : paper, sec, q)
    };
  }

  function isQuestionInWrongBook(paper, sec, q) {
    return isIdInWrongBook(questionIdentity(paper, sec, q).id);
  }

  function isFavQuestion(paper, sec, q) {
    return isIdFavQuestion(questionIdentity(paper, sec, q).id);
  }

  function toggleFavQuestion(paper, sec, q) {
    const list = getFavQuestions();
    const { id } = questionIdentity(paper, sec, q);
    const idx = list.findIndex((it) => it.id === id);
    if (idx >= 0) {
      list.splice(idx, 1);
      saveFavQuestions(list);
      UI.toast("已取消收藏本题");
      return false;
    }
    const snap = buildQuestionSnapshot(paper, sec, q);
    list.unshift(Object.assign(snap, { note: "", addedAt: Date.now() }));
    saveFavQuestions(list);
    UI.toast("已收藏本题，可在顶部「收藏」查看");
    return true;
  }

  function removeFavQuestion(id) {
    saveFavQuestions(getFavQuestions().filter((it) => it.id !== id));
  }

  function updateFavQuestionNote(id, note) {
    const list = getFavQuestions();
    const hit = list.find((it) => it.id === id);
    if (!hit) return;
    hit.note = String(note || "").trim();
    saveFavQuestions(list);
  }

  function clearFavQuestions() {
    saveFavQuestions([]);
  }

  // 手动点击红圈 ✕ 才收录错题本（严格遵循：交卷批改不自动塞题，只有主动点红圈 ✕ 才进错题本）
  const SRS_DAYS = [1, 3, 7, 15];
  function addManualWrong(paper, sec, q) {
    const list = getWrongBook();
    const map = new Map(list.map((it) => [it.id, it]));
    const now = Date.now();
    const snap = buildQuestionSnapshot(paper, sec, q);
    const old = map.get(snap.id);
    const userVal = String(engineState.answers[qKey(sec.id, q.num)] || "").trim();
    map.set(snap.id, Object.assign(snap, {
      userWrongAnswer: userVal || "手动标错",
      stage: 0,
      nextReviewAt: now + SRS_DAYS[0] * 86400000,
      wrongCount: !old ? 1 : (old.wrongCount || 1) + (!old.ok && now - (old.addedAt || 0) < 6 * 3600e3 ? 0 : 1),
      addedAt: now,
      ok: false,
      manualAdded: true
    }));
    saveWrongBook([...map.values()].sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0)));
    window.dispatchEvent(new CustomEvent("qc-graded", {
      detail: {
        paper,
        records: [{ id: snap.id, paperId: snap.paperId, secId: snap.secId, qNum: String(snap.qNum), subject: snap.subject, grade: snap.grade, topic: snap.topic, correct: false, partial: false }],
        isFullSubmit: false,
        onlySecId: sec.id,
        selfPaperStats: engineState.submitted ? computePaperStats(paper, engineState.answers) : null
      }
    }));
  }

  function addWrongFromSnapshot(snap) {
    if (!snap || !snap.id) return false;
    const map = new Map(getWrongBook().map((it) => [it.id, it]));
    const now = Date.now();
    const old = map.get(snap.id);
    if (old && !old.ok) {
      map.delete(snap.id);
      saveWrongBook([...map.values()].sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0)));
      return false;
    }
    map.set(snap.id, Object.assign({}, snap, {
      userWrongAnswer: (old && old.userWrongAnswer) || "从收藏题库加入",
      stage: 0,
      nextReviewAt: now + SRS_DAYS[0] * 86400000,
      wrongCount: old ? (old.wrongCount || 1) + 1 : 1,
      addedAt: now,
      ok: false,
      manualAdded: true
    }));
    saveWrongBook([...map.values()].sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0)));
    return true;
  }

  function resolveManualWrong(paper, sec, q, mode) {
    const { id, f, src, topic } = questionIdentity(paper, sec, q);
    const list = getWrongBook();
    const idx = list.findIndex((it) => it.id === id);
    const now = Date.now();
    let srsUp = 0, srsDone = 0;
    if (idx >= 0) {
      const old = list[idx];
      if (mode === "remove") {
        list.splice(idx, 1);
        saveWrongBook(list);
      } else if (mode === "right") {
        const recentUndo = !paper.srsReview && !old.ok && (old.wrongCount || 1) <= 1 && (now - (old.addedAt || 0) < 10 * 60 * 1000);
        if (recentUndo) {
          list.splice(idx, 1);
        } else if (!old.ok) {
          if (paper.srsReview) {
            const nextStage = (Number(old.stage) || 0) + 1;
            old.stage = Math.min(3, nextStage);
            old.lastReviewedAt = now;
            if (nextStage >= 3) { old.ok = true; old.okAt = now; old.nextReviewAt = 0; srsDone++; }
            else { old.nextReviewAt = now + SRS_DAYS[old.stage] * 86400000; srsUp++; }
          } else {
            old.stage = 3; old.ok = true; old.okAt = now; old.nextReviewAt = 0;
          }
        }
        saveWrongBook(list);
      }
    }
    if (srsDone || srsUp) {
      setTimeout(() => UI.toast(srsDone ? "抗遗忘通关毕业！" : "抗遗忘通关，已排入下一巩固周期"), 420);
    }
    if (mode === "right") {
      window.dispatchEvent(new CustomEvent("qc-graded", {
        detail: {
          paper,
          records: [{ id, paperId: f.paperId, secId: f.secId, qNum: String(f.num), subject: src.subject || paper.subject || "", grade: src.grade || paper.grade || "", topic, correct: true, partial: false }],
          isFullSubmit: false,
          onlySecId: sec.id,
          selfPaperStats: engineState.submitted ? computePaperStats(paper, engineState.answers) : null
        }
      }));
    }
  }

  // 交卷批改 / 核对本大题：仅统计判题广播（驱动薄弱诊断雷达、打卡与成绩走势）并在抗遗忘复习卷中推进已掌握进度，绝不自动向错题本塞入新错题！
  function recordWrongQuestions(paper, onlySecId, onlyNum, isFullSubmit, selfPaperStats) {
    const map = new Map(getWrongBook().map((it) => [it.id, it]));
    let touched = false, srsUp = 0, srsDone = 0;
    const now = Date.now();
    const graded = [];
    (paper.sections || []).forEach((sec) => {
      if (sec.type === "writing" || (onlySecId && sec.id !== onlySecId)) return;
      (sec.questions || []).forEach((q) => {
        if (onlyNum !== undefined && q.num !== onlyNum) return;
        const userVal = String(engineState.answers[qKey(sec.id, q.num)] || "").trim();
        const res = evaluateQuestion(sec, q, userVal);
        if (res.pending || !res.answered) return;
        const { f, src, id, topic } = questionIdentity(paper, sec, q);
        const old = map.get(id);
        graded.push({
          id,
          paperId: f.paperId,
          secId: f.secId,
          qNum: String(f.num),
          subject: src.subject || paper.subject || "",
          grade: src.grade || paper.grade || "",
          topic,
          correct: Boolean(res.correct),
          partial: Boolean(res.partial)
        });
        if (res.correct && old && !old.ok) {
          const curStage = Number(old.stage) || 0;
          const isSrsRun = Boolean(paper.srsReview);
          if (isSrsRun) {
            const nextStage = curStage + 1;
            old.stage = Math.min(3, nextStage);
            old.lastReviewedAt = now;
            if (nextStage >= 3) {
              old.ok = true;
              old.okAt = now;
              old.nextReviewAt = 0;
              srsDone++;
            } else {
              old.nextReviewAt = now + SRS_DAYS[old.stage] * 86400000;
              srsUp++;
            }
          } else {
            old.stage = 3;
            old.ok = true;
            old.okAt = now;
            old.nextReviewAt = 0;
          }
          touched = true;
        }
      });
    });
    if (touched) saveWrongBook([...map.values()].sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0)));
    if (srsDone || srsUp) {
      setTimeout(() => UI.toast(srsDone ? `抗遗忘毕业 ${srsDone} 题${srsUp ? `，另有 ${srsUp} 题进入下一巩固周期` : ""}！` : `抗遗忘通关 ${srsUp} 题，已自动排入下一次复习周期`), 550);
    }
    if (graded.length || isFullSubmit || (selfPaperStats && selfPaperStats.gradable > 0)) {
      window.dispatchEvent(new CustomEvent("qc-graded", { detail: { paper, records: graded, isFullSubmit: Boolean(isFullSubmit), onlySecId: onlySecId || "", selfPaperStats: selfPaperStats || null } }));
    }
    return 0;
  }

  function savePrefs() {
    saveJSON(PREFS_KEY, engineState.prefs);
  }

  // ==================== 判题与统计 ====================
  function normalizeFillAnswer(val) {
    return String(val || "")
      .trim()
      .replace(/[’‘ʼ]/g, "'")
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
    if (q._subj === undefined) q._subj = q.mode === "draw" || Boolean(paper && window.QCTopics && window.QCTopics.isSubjective(paper, sec, q));
    const marksMap = (ctx && ctx.marks) || engineState.selfMarks;
    const m = marksMap ? marksMap[qKey(sec.id, q.num)] : undefined;
    if (m === "right" || m === "wrong" || m === "half") {
      const pts = q.points || 4;
      return {
        answered: true,
        self: Boolean(q._subj),
        manual: true,
        pending: false,
        correct: m === "right",
        partial: m === "half",
        partialPts: m === "right" ? pts : m === "half" ? Math.round(pts / 2) : 0,
        maxPts: pts,
        caseHint: false
      };
    }
    if (isAnswerPending(q)) {
      return { answered: Boolean(raw), correct: false, pending: true, partial: false, partialPts: 0, maxPts: q.points || 4, caseHint: false };
    }
    if (q._subj) {
      return { answered: Boolean(raw), self: true, pending: true, correct: false, partial: false, partialPts: 0, maxPts: q.points || 4, caseHint: false };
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

  // 英语大题：交卷或核对以后，才显示文章大意和网站加的标题（做题时会透露答案）
  function gistOpen(sec) {
    return isSectionGraded(sec.id) || Boolean(engineState.showAllHandouts && !engineState.mock);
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

  // ==================== 真题听力音频播放器 ====================
  const LA_RATES = [0.75, 1, 1.15, 1.25];
  const LA = { url: "", resolved: "", audio: null, rate: 1, loading: false, playing: false, cur: 0, dur: 0, err: "" };

  function getSectionAudioUrl(sec) {
    if (!sec) return "";
    if (sec.audio) return String(sec.audio);
    const p = engineState.paper;
    if (p && p.listeningAudio && (/听力/.test(String(sec.title || "")) || /listen/i.test(String(sec.id || "")))) {
      return String(p.listeningAudio);
    }
    return "";
  }

  function fmtAudioTime(s) {
    if (!Number.isFinite(s) || s < 0) return "--:--";
    const t = Math.floor(s), m = Math.floor(t / 60), r = t % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function pauseListeningAudio() {
    if (LA.audio && !LA.audio.paused) {
      try { LA.audio.pause(); } catch { /* ignore */ }
    }
    LA.playing = false;
    syncListenBarUI();
  }

  function stopListeningAudio() {
    if (LA.audio) {
      try { LA.audio.pause(); LA.audio.removeAttribute("src"); LA.audio.load(); } catch { /* ignore */ }
      LA.audio = null;
    }
    LA.url = ""; LA.resolved = ""; LA.loading = false; LA.playing = false; LA.cur = 0; LA.dur = 0; LA.err = "";
    syncListenBarUI();
  }

  function syncListenBarUI() {
    document.querySelectorAll("#examWorkspace .x-listen-bar").forEach((bar) => {
      const url = bar.dataset.laUrl || "";
      const active = url && LA.url === url;
      const playBtn = bar.querySelector("[data-la-toggle]");
      const seek = bar.querySelector("[data-la-seek]");
      const timeEl = bar.querySelector(".x-la-time");
      const rateBtn = bar.querySelector("[data-la-rate]");
      const stEl = bar.querySelector(".x-la-status");
      const cur = active ? LA.cur : 0;
      const dur = active && LA.dur > 0 ? LA.dur : Number(bar.dataset.laDur) || 0;
      const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;
      bar.classList.toggle("is-playing", Boolean(active && LA.playing));
      bar.classList.toggle("is-loading", Boolean(active && LA.loading));
      if (playBtn) {
        const playing = Boolean(active && LA.playing);
        playBtn.innerHTML = playing ? ICO.pause : ICO.play;
        playBtn.setAttribute("aria-label", playing ? "暂停听力录音" : "播放听力录音");
        playBtn.title = playing ? "暂停" : "播放";
      }
      if (seek) {
        if (document.activeElement !== seek) seek.value = String(Math.round(pct * 10));
        seek.style.setProperty("--la-pct", `${pct.toFixed(2)}%`);
        seek.disabled = !active || !dur;
      }
      if (timeEl) {
        timeEl.textContent = `${fmtAudioTime(cur)} / ${dur > 0 ? fmtAudioTime(dur) : "--:--"}`;
      }
      if (rateBtn) {
        rateBtn.textContent = `${LA.rate.toFixed(LA.rate === 1 ? 1 : 2).replace(/0$/, "")}×`;
      }
      if (stEl) {
        if (active && LA.err) stEl.textContent = LA.err;
        else if (active && LA.loading) stEl.textContent = "正在加载录音…";
        else if (active && LA.playing) stEl.textContent = "正在播放原卷听力";
        else stEl.textContent = "原卷真实听力录音";
      }
    });
  }

  function ensureListeningAudio(url) {
    if (LA.audio && LA.url === url) return Promise.resolve(LA.audio);
    stopListeningAudio();
    LA.url = url;
    LA.loading = true;
    LA.err = "";
    syncListenBarUI();
    const resolve = window.QCAudio && window.QCAudio.resolveAudioUrl ? window.QCAudio.resolveAudioUrl(url) : Promise.resolve(url);
    return resolve.then((src) => {
      if (LA.url !== url) return null;
      const a = new Audio();
      a.preload = "auto";
      a.src = src;
      a.playbackRate = LA.rate;
      a.addEventListener("loadedmetadata", () => { if (LA.audio === a) { LA.dur = Number.isFinite(a.duration) ? a.duration : 0; LA.loading = false; syncListenBarUI(); } });
      a.addEventListener("canplay", () => { if (LA.audio === a) { LA.loading = false; syncListenBarUI(); } });
      a.addEventListener("timeupdate", () => { if (LA.audio === a) { LA.cur = a.currentTime || 0; if (!LA.dur && Number.isFinite(a.duration)) LA.dur = a.duration; syncListenBarUI(); } });
      a.addEventListener("play", () => { if (LA.audio === a) { LA.playing = true; LA.loading = false; LA.err = ""; syncListenBarUI(); } });
      a.addEventListener("pause", () => { if (LA.audio === a) { LA.playing = false; syncListenBarUI(); } });
      a.addEventListener("ended", () => { if (LA.audio === a) { LA.playing = false; LA.cur = LA.dur || a.currentTime || 0; syncListenBarUI(); } });
      a.addEventListener("error", () => { if (LA.audio === a) { LA.loading = false; LA.playing = false; LA.err = "录音加载失败，请检查网络后重试"; syncListenBarUI(); } });
      LA.audio = a;
      LA.resolved = src;
      return a;
    }).catch(() => {
      if (LA.url === url) { LA.loading = false; LA.playing = false; LA.err = "录音解码失败，请重试"; syncListenBarUI(); }
      return null;
    });
  }

  function toggleListeningPlay(url) {
    if (!url) return;
    if (LA.audio && LA.url === url && !LA.audio.paused) {
      pauseListeningAudio();
      return;
    }
    stopSpeech();
    if (window.QCAudio && window.QCAudio.stop) window.QCAudio.stop();
    ensureListeningAudio(url).then((a) => {
      if (!a || LA.url !== url) return;
      a.playbackRate = LA.rate;
      const p = a.play();
      if (p && p.catch) p.catch(() => { if (LA.audio === a) { LA.loading = false; LA.playing = false; LA.err = "浏览器拦截了播放，请再点一次"; syncListenBarUI(); } });
    });
  }

  function seekListening(val1000) {
    if (!LA.audio || !LA.dur) return;
    const target = Math.max(0, Math.min(LA.dur, (Number(val1000) / 1000) * LA.dur));
    try { LA.audio.currentTime = target; LA.cur = target; } catch { /* ignore */ }
    syncListenBarUI();
  }

  function nudgeListening(deltaSec) {
    if (!LA.audio) { UI.toast("请先点击播放听力录音"); return; }
    const dur = LA.dur || (Number.isFinite(LA.audio.duration) ? LA.audio.duration : 0);
    const next = Math.max(0, dur ? Math.min(dur, (LA.audio.currentTime || 0) + deltaSec) : (LA.audio.currentTime || 0) + deltaSec);
    try { LA.audio.currentTime = next; LA.cur = next; } catch { /* ignore */ }
    syncListenBarUI();
  }

  function cycleListeningRate() {
    const idx = LA_RATES.indexOf(LA.rate);
    LA.rate = LA_RATES[(idx + 1) % LA_RATES.length];
    if (LA.audio) LA.audio.playbackRate = LA.rate;
    syncListenBarUI();
    UI.toast(`听力倍速已切换为 ${LA.rate}×`);
  }

  function formatTranscriptHTML(raw) {
    const text = String(raw || "").trim();
    if (!text) return "";
    return text.split(/\n+/).map((line) => {
      const s = line.trim();
      if (!s) return "";
      if (/^第[一二三四五六]节/.test(s)) return `<h4 class="x-la-sh">${escapeHTML(s)}</h4>`;
      return `<p>${escapeHTML(s)}</p>`;
    }).filter(Boolean).join("");
  }

  function renderListeningPlayerHTML(sec) {
    const url = getSectionAudioUrl(sec);
    const hasScript = Boolean(sec && String(sec.transcript || "").trim());
    if (!url && !hasScript) return "";
    const showScriptBtn = hasScript && !locked();
    const scriptOpen = showScriptBtn && engineState.openTranscripts.has(sec.id);
    const durHint = Number(sec.audioDuration || (engineState.paper && engineState.paper.listeningDuration) || 0) || 0;
    return `
      <div class="x-listen-wrap">
        ${url ? `
        <div class="x-listen-bar" data-la-url="${escapeHTML(url)}" data-la-dur="${durHint}" role="region" aria-label="真题听力播放器">
          <button type="button" class="x-la-play" data-la-toggle="${escapeHTML(url)}" aria-label="播放听力录音" title="播放">${ICO.play}</button>
          <div class="x-la-nudge">
            <button type="button" class="x-la-btn" data-la-skip="-5" title="后退 5 秒" aria-label="后退 5 秒">-5s</button>
            <button type="button" class="x-la-btn" data-la-skip="5" title="前进 5 秒" aria-label="前进 5 秒">+5s</button>
          </div>
          <div class="x-la-mid">
            <div class="x-la-top">
              <span class="x-la-badge">${ICO.headphones}<span class="x-la-status">原卷真实听力录音</span></span>
              <span class="x-la-time">00:00 / ${durHint > 0 ? fmtAudioTime(durHint) : "--:--"}</span>
            </div>
            <input type="range" class="x-la-seek" data-la-seek="1" min="0" max="1000" step="1" value="0" aria-label="听力播放进度" />
          </div>
          <div class="x-la-r">
            <button type="button" class="x-la-btn x-la-rate" data-la-rate="1" title="切换倍速" aria-label="切换播放倍速">1.0×</button>
            ${showScriptBtn ? `<button type="button" class="x-la-btn x-la-script-btn ${scriptOpen ? "on" : ""}" data-la-script="${escapeHTML(sec.id)}">${ICO.script}<span>${scriptOpen ? "收起原文" : "听力原文"}</span></button>` : ""}
          </div>
        </div>` : (showScriptBtn ? `<div class="x-listen-bar is-script-only"><span class="x-la-badge">${ICO.script}<span>本节附原卷听力文字原文</span></span><button type="button" class="x-la-btn x-la-script-btn ${scriptOpen ? "on" : ""}" data-la-script="${escapeHTML(sec.id)}">${scriptOpen ? "收起听力原文" : "查看听力原文"}</button></div>` : "")}
        ${scriptOpen ? `<div class="x-listen-script">${formatTranscriptHTML(sec.transcript)}</div>` : ""}
      </div>`;
  }

  window.addEventListener("qc-audio-start", () => pauseListeningAudio());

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
      .replace(/<\/?[a-zA-Z][\w-]*(?:\s+[\w:-]+(?:="[^"]*")?)*\s*\/?>/g, " ")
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

  function vbBtnHTML(sec, w, pos, zh, en, enzh, find, qNum) {
    const word = String(w || "").trim();
    if (!word || !sec || subjectNow() === "语文") return "";
    const vb = window.QuanchengVocab;
    const saved = Boolean(vb && vb.isSaved && vb.isSaved(word));
    const tip = saved ? "已在单词本中（点击管理）" : "加入单词本";
    return `<button type="button" class="vb-add${saved ? " is-saved" : ""}" data-vb-add="1" data-vb-w="${escapeHTML(word)}" data-vb-pos="${escapeHTML(pos || "")}" data-vb-zh="${escapeHTML(zh || "")}" data-vb-en="${escapeHTML(vbCleanEn(en))}" data-vb-enzh="${escapeHTML(enzh || "")}" data-vb-sec="${escapeHTML(sec.id)}"${find ? ' data-vb-find="1"' : ""}${qNum ? ` data-vb-q="${escapeHTML(String(qNum))}"` : ""} title="${tip}" aria-label="${escapeHTML(word)}：${tip}">${saved ? "✓" : "+"}</button>`;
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

  // 讲义里的词没写词性时，用本卷逐句翻译里同一个词的词性
  function vbPosOf(sec, w) {
    const k = String(w || "").toLowerCase();
    for (const s of [sec].concat((engineState.paper && engineState.paper.sections) || [])) for (const t of (s && s.translation) || []) for (const x of t.words || []) if (x.pos && String(x.w || "").toLowerCase() === k) return x.pos;
    return "";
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

  // 生词在英文句子和中文译文里画上同一种颜色的线
  function wordLines(item) {
    const E = window.QCEn, V = window.QuanchengVocab, zhT = typo(item.zh || "").replace(/\*\*/g, ""), en = renderTransEnglish(item.en); if (!E || !V || !V.matched) return { en, zh: escapeHTML(zhT) };
    const P = (item.words || []).map((w, k) => ({ c: (k % 6) + 1, en: V.matched(item.en.replace(/\[\[\d+\|([^\]]*)\]\]/g, "$1"), w.w), zh: zhT ? (w.zx != null ? w.zx : E.zhOf(w.zh, zhT)) : "" }));
    return { en: E.tint(en, P.flatMap((p) => p.en.map((f) => ({ f, c: p.c })))), zh: E.tintZh(zhT, P.filter((p) => p.zh).map((p) => ({ f: p.zh, c: `c${p.c}` })), { t: escapeHTML }) };
  }
  const lineCls = (h) => h.replace(/<mark class="c(\d)">/g, '<u class="l$1">').replace(/<\/mark>/g, "</u>");

  function renderTranslationHTML(sec) {
    const paras = [];
    let idx = 0;
    const hide = sec.headTells && !gistOpen(sec);
    sec.translation.forEach((item) => {
      if (!item || !item.en) return;
      const entry = { item, i: idx++ };
      if (hide && item.heading && !entry.i) return;
      const last = paras[paras.length - 1];
      const p = item.para == null ? (last ? last.para : 0) : item.para;
      if (!last || last.para !== p) paras.push({ para: p, items: [entry] });
      else last.items.push(entry);
    });
    return paras.map((g) => `
      <div class="tr-para">
        ${g.items.map(({ item, i }) => {
          const words = Array.isArray(item.words) && item.words.length
            ? `<div class="tr-words">${item.words.map((w, k) => `<span class="tr-word"><b class="c${(k % 6) + 1}">${escapeHTML(w.w)}</b>${w.pos ? `<i>${escapeHTML(w.pos)}</i>` : ""}${escapeHTML(w.zh || "")}${sayWordHTML(w.w, w.pos)}${vbBtnHTML(sec, w.w, w.pos, w.zh, item.en, item.zh)}</span>`).join("")}</div>`
            : "";
          const L = wordLines(item);
          return `
            <div class="tr-sent${item.heading ? " tr-heading" : ""}" data-tr-sec="${escapeHTML(sec.id)}" data-tr-i="${i}">
              <div class="tr-en">${L.en}${saySentHTML(item.en)}</div>
              ${item.zh ? `<div class="tr-zh">${L.zh}</div>` : ""}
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
    if (items.length && list[0].heading && sec.headTells && !gistOpen(sec)) items[0].skip = true;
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

    let html = paras(renderRichText(gistOpen(sec) ? sec.passage : window.QCCore.plainPassage(sec)));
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
          <span class="passage-bar-label">${transOn ? "逐句对照" : sec.type === "writing" ? "题目" : isEn ? "原文" : subjectNow() === "语文" ? "选文" : "材料"}</span>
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

  function figMulti(html) {
    return (html.match(/<(?:img|svg)\b/gi) || []).length > 1 || /grid-template-columns|qc-fig-grid/i.test(html);
  }
  function figRatio(html) {
    if (figMulti(html)) return 2.4;
    const m = html.match(/<img[^>]*?width="(\d+)" height="(\d+)"/);
    if (m) return +m[1] / +m[2];
    const v = html.match(/viewBox="[\d.\s-]*?([\d.]+)\s+([\d.]+)"/);
    return v ? +v[1] / +v[2] : 0;
  }
  function figWidth(html, max) {
    if (figMulti(html)) {
      const mw = html.match(/max-width\s*:\s*(\d+)px/i);
      return mw ? Math.min(760, Math.max(460, +mw[1])) : Math.max(max, 680);
    }
    const m = html.match(/<img[^>]*?width="(\d+)"/);
    return m ? Math.min(max, Math.max(120, Math.round(+m[1] / 1.6))) : max;
  }

  // 网页上的配图宽度，单位是“几个字宽”（跟着正文字号一起变大变小）。
  // data-fk 是事先量好的：让图里的字和题目的字差不多大，不用点开就看得清（量法见 tools/figsize/README.md，build_index.js 写进配图）
  function figK(html, cap) {
    const m = !figMulti(html) && html.match(/data-fk="([\d.]+)"/);
    if (m) return Math.min(cap, /data-nt=/.test(html) && cap <= 26 ? +m[1] * 0.56 : +m[1]);   // 选项里没有字的图形不用那么大
    if (figMulti(html)) { const mw = html.match(/max-width\s*:\s*(\d+)px/i); return Math.min(cap, Math.max(27, (mw ? +mw[1] : 680) * 1.2 / 17)); }
    const r = figRatio(html) || 1.8;
    return Math.min(cap, (cap <= 26 ? 8.5 : 16) * Math.sqrt(r));
  }
  // 把图四周多余的白边裁掉再显示（data-cr 是上、右、下、左各占百分之几），图里的内容就能更大
  function figCrop(html) {
    const m = html.match(/^\s*<img\b[^>]*?data-cr="([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+)"/), z = m && html.match(/width="(\d+)" height="(\d+)"/);
    if (!z) return html;
    const [t, r, b, l] = m.slice(1).map((x) => +x / 100), cw = 1 - l - r, hw = z[2] / z[1] / cw, p = (x) => `${(x * 100).toFixed(2)}%`;
    return html.replace("<img", `<img style="width:${p(1 / cw)};max-width:none;margin:${p(-t * hw)} 0 ${p(-b * hw)} ${p(-l / cw)}"`);
  }
  // 几张图拼在一起的配图：每张按自己的合适宽度排，一行放得下就一行，放不下就排成几行，每行差不多宽；字的大小就都一样了
  function figLay(html, cap) {
    const t = document.createElement("template"); t.innerHTML = html;
    const root = t.content.firstElementChild, kids = root ? [...root.children] : [], med = (e) => (e.matches("img, svg") ? [e] : [...e.querySelectorAll("img, svg")].filter((x) => !x.parentElement.closest("svg")));
    if (kids.length < 2 || kids.some((e) => med(e).length !== 1 || e.textContent.replace(/\s+/g, "").length > (med(e)[0].matches("svg") ? 400 : 60) || e.querySelector("table") || figRatio(med(e)[0].outerHTML) > 6)) return null;   // 有表格、长段文字或时间轴的，位置有讲究，照原样
    const G = 1.4, W = kids.map((e) => { const m = med(e)[0], k = Number(m.dataset.fk) || 16 * Math.sqrt((Number(m.getAttribute("width")) || 3) / (Number(m.getAttribute("height")) || 2)); return Math.min(cap, k * (m.dataset.nt ? 0.8 : 0.92)); });
    let best = null;                                               // 分成几行：先试一行，超宽再加一行；同样行数取最宽的一行最窄的分法
    for (let r = 1; r <= kids.length && !best; r++) {
      const cut = (i, left) => { if (left === 1) { const w = W.slice(i).reduce((a, b) => a + b + G, -G); return { w, n: [W.length - i] }; } let b = null; for (let j = i + 1; j <= W.length - left + 1; j++) { const w = W.slice(i, j).reduce((x, y) => x + y + G, -G), z = cut(j, left - 1), m = Math.max(w, z.w); if (!b || m < b.w) b = { w: m, n: [j - i, ...z.n] }; } return b; };
      const c = cut(0, r); if (c.w <= cap || r === kids.length) best = c;
    }
    const cols = best.n.flatMap((n) => Array(n).fill(n));
    root.removeAttribute("style"); root.className = "x-lay";
    kids.forEach((e, i) => {
      const m = med(e)[0], k = W[i].toFixed(1);
      [e, m, ...e.querySelectorAll("div, figure")].forEach((x) => { if (x.contains(m)) ["flex", "width", "min-width", "max-width", "max-height", "height", "margin", "display", "grid-column"].forEach((p) => x.style.removeProperty(p)); });
      let box = e; if (e === m) { box = document.createElement("div"); e.replaceWith(box); box.append(e); }
      box.classList.add("x-lay-i"); box.style.setProperty("--k", k); box.style.setProperty("--c", cols[i]); if (W[i] > 12) box.classList.add("is-one");
    });
    return { html: root.outerHTML, k: Math.min(cap, best.w + 0.4) };
  }
  function renderFigure(id, title, kind, cls) {
    let html = getIllustrationSVG(id);
    if (!html) return "";
    const cap = kind === "section" ? 56 : kind === "answer" ? 40 : 50, lay = figMulti(html) ? figLay(html, cap) : null;
    const k = Math.round((lay ? lay.k : figK(html, cap)) * 10) / 10; if (lay) html = lay.html;
    return `<figure class="x-fig${k > 21 ? " is-lg" : ""}${cls ? " " + cls : ""}" style="--k:${k}" data-k="${k}" data-zoom-svg="${escapeHTML(id)}" data-zoom-title="${escapeHTML(title)}"><div class="x-fig-in${lay || /^\s*<(?:img|svg)/.test(html) ? "" : " is-doc"}">${figCrop(html)}</div><button type="button" class="x-fig-z" aria-label="放大查看配图">${ICO.zoom}<span>放大看</span></button></figure>`;
  }

  // 选项排成 4 / 2 / 1 列：按最长选项的显示宽度决定，绝不出现 3+1 的孤行
  function optCols(opts) {
    if (opts.length !== 4 && opts.length !== 2) return opts.length === 3 ? 3 : 1;
    const w = Math.max(...opts.map((o) => [...getOptionBody(o).replace(/<[^>]+>/g, "").replace(/\$/g, "")].reduce((n, c) => n + (c.charCodeAt(0) > 0x2e80 ? 1 : 0.55), 0)));
    return w <= 8.5 && opts.length === 4 ? 4 : w <= 20 ? 2 : 1;
  }

  // 网页上的选项按最长一项的宽度分档（单位：字），排几列由样式表按题目栏的实际宽度决定；Word 仍用上面的 optCols
  function optSize(opts) {
    const plain = (o) => String(getOptionBody(o) || "").replace(/<[^>]+>|\*\*|__/g, "").replace(/\\d?frac\s*\{((?:[^{}]|\{[^{}]*\})*)\}\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g, (m, a, b) => (a.length > b.length ? a : b)).replace(/\\(?:text|mathrm|mathbf)\s*/g, "").replace(/\\[a-zA-Z]+/g, "x").replace(/[${}^_\\]/g, "");
    const w = Math.max(...opts.map((o) => [...plain(o)].reduce((n, c) => n + (/[\u2014\u2015\u2026\u2160-\u217f\u2190-\u2bff\u2e80-\uffff]/.test(c) ? 1 : 0.52), 0)));
    return [2.5, 4, 6, 8.5, 12, 16, 20].find((x) => w <= x) || 99;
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
  const onlyDraw = (q) => { const t = String(q.stem || "").replace(/图画|画线(?:句|部分)|画面|书画|绘画|计划/g, ""); return q.mode === "draw" && !/语文|英语|历史/.test(subjectNow()) && /画|作图|作出|补全|补充完整|连接|连线|标出|描|尺规|示意图|电路图|光路|改接|在图/.test(t) && !/[（(][2２][)）]|②/.test(t) && (!/求证|证明|计算|求[^。；\n]{0,24}(?:长|度数|值|面积|高度|距离|概率)|S△/.test(t) || /尺规|作图|画出|补全|作出|描出|标出|画树状图/.test(t)); };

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
    const GEN_OPT_CAP = /^(?:[A-D]|(?:图|图示|标志|标识|图标|方案|模型|装置|实验装置|光路图|杠杆示意图|成像示意图|波形图|运动图像|指纹形状|轨迹|实验|电路图|示意图|截面图|卡通人物)\s*[A-D]|图\s*[A-D]\s*\S{1,4}|（?见?图[A-D]?）?|\[图\])$/i;
    const showPicCap = Boolean(optVis) && (subjectNow() === "物理" || subjectNow() === "化学" || subjectNow() === "历史" || subjectNow() === "道法");
    const optCaps = showPicCap ? opts.map((o) => { const b = String(getOptionBody(o) || "").trim(); return b && !GEN_OPT_CAP.test(b) ? b : ""; }) : [];
    const hasLongCap = optCaps.some((b) => b.replace(/<[^>]+>/g, "").length > 10);
    const cols = optVis ? (opts.length === 4 ? (hasLongCap ? 2 : 4) : opts.length) : optCols(opts);
    // 图片选项：几张图用同一个比例，按最宽的一张分档，四个一行放得下就一行，放不下就两个一行
    const picK = {};
    if (optVis) {
      const L = opts.map(getOptionLetter).filter((l) => optVis[l] && getIllustrationSVG(optVis[l])).map((l) => { const h = getIllustrationSVG(optVis[l]), m = h.match(/<img[^>]*?width="(\d+)"/); return { l, k: figK(h, 26), w: m && !figMulti(h) ? +m[1] * (1 - ((h.match(/data-cr="[\d.]+ ([\d.]+) [\d.]+ ([\d.]+)"/) || []).slice(1).reduce((n, x) => n + +x, 0) / 100)) : 0 }; });
      const s = L.filter((x) => x.w).map((x) => x.k / x.w).sort((a, b) => a - b)[Math.floor(L.length / 2)] || 0;
      L.forEach((x) => { picK[x.l] = Math.round(Math.min(26, Math.max(6, x.w && s ? s * x.w : x.k)) * 10) / 10; });
    }
    const pk = Math.max(0, ...Object.values(picK)), pic4 = optVis && (opts.length === 4 || opts.length === 2);
    const fit = pic4 ? `pf n${opts.length} p${[8, 11, 14, 18, 22].find((x) => pk <= x) || 26}` : !optVis && (opts.length === 4 || opts.length === 2) ? `fit n${opts.length} w${String(optSize(opts)).replace(".", "_")}` : `c${cols}`;
    return `
      ${multi ? `<p class="x-rule">多选题：至少选两项，全对满分，漏选得部分分，错选不得分</p>` : ""}
      <div class="x-opts ${fit} ${optVis ? "is-pic" : ""}" ${multi ? 'role="group"' : 'role="radiogroup"'}>${opts.map((o, idx) => {
        const l = getOptionLetter(o), on = picked.has(l), ok = right.has(l);
        const st = graded ? (ok ? (on || !multi ? "ok" : "miss") : on ? "bad" : "") : "";
        const pic = optVis && optVis[l] ? figCrop(getIllustrationSVG(optVis[l])) : "";
        const cap = showPicCap ? optCaps[idx] : "";
        return `<button type="button" ${multi ? "" : 'role="radio"'} aria-${multi ? "pressed" : "checked"}="${on}" class="x-opt ${on ? "on" : ""} ${st}" ${multi ? `data-toggle-multi-q="${escapeHTML(key)}"` : `data-choose-q="${escapeHTML(key)}"`} data-choose-val="${escapeHTML(l)}"${disabled}>
          <span class="x-dot ${multi ? "sq" : ""}">${st === "ok" || st === "miss" ? ICO.check : st === "bad" ? ICO.cross : escapeHTML(l)}</span><span class="x-opt-t">${st ? `<i class="x-opt-l">${escapeHTML(l)}.</i> ` : ""}${pic ? `<span class="x-opt-pic" style="--k:${picK[l] || 12}">${pic}</span>${cap ? `<span class="x-opt-cap">${renderRichText(cap)}</span>` : ""}` : renderRichText(getOptionBody(o))}${st === "miss" ? '<em class="x-miss">漏选</em>' : ""}${renderOptionZh(optZh, l)}</span></button>`;
      }).join("")}</div>`;
  }

  // 语文答案：一点一行，分值单独标出来
  function cnAnswer(t) {
    return String(t || "").split(/\n+/).map((x) => `<span class="cn-pt">${renderRichText(x).replace(/（(\d(?:\.\d)?\s*分)）/g, '<i class="cn-fen">$1</i>')}</span>`).join("");
  }

  // 选择题的答案：选项内容不长时跟在字母后面，不用再翻回去找
  function ansBody(sec, q) {
    if ((getOptionVisualMap(engineState.paper, sec, q) || {})[String(q.solution.answer).trim()]) return "";
    const l = String(q.solution.answer).trim(), o = l.length === 1 && (q.options || []).find((x) => getOptionLetter(x) === l), b = o ? String(getOptionBody(o) || "").trim() : "";
    return b && !/<|\[图|^（?见?图/.test(b) && b.replace(/\\[a-z]+|[${}\\]/g, "").length <= 22 ? `<span class="x-ansb">${renderRichText(b)}</span>` : "";
  }

  function renderAnswerPanel(sec, q, key, res) {
    const listenOnly = isListeningNoScript(sec);
    const pend = isAnswerPending(q);
    const userVal = String(engineState.answers[key] || "").trim();
    const ansVis = q.solution && (q.solution.figures || []).length ? "" : getAnswerVisualId(engineState.paper, sec, q); // 精讲里有新画的图解，就不再放旧的参考图
    const en = subjectNow() === "英语" && window.QCEn && q.analysis && !q.solution && !listenOnly && !pend;
    const enBank = en && sec.optionBank && sec.optionBank.length ? sec.optionBank : q.options || [], enOpt = en && /^[A-G]$/.test(String(q.answer || "").trim()) && enBank.find((o) => getOptionLetter(o) === String(q.answer).trim()), enZh = enOpt && ((q.optionsZh || {})[String(q.answer).trim()] || ((sec.sharedOptions || []).find((o) => o && o.key === String(q.answer).trim()) || {}).zh);
    const row = (k, body, cls) => `<div class="x-step ${cls || ""}"><b class="x-lab">${k}</b><div>${body}</div></div>`;
    const X = q.enx || {}, trap = X.e != null ? X.e : q.trap, kp = String(X.k || q.keyPoint || "").trim(), core = String(q.core || "").trim();
    const vocab = q.handout && Array.isArray(q.handout.vocab) ? q.handout.vocab.filter(Boolean) : [];
    const more = listenOnly || q.solution ? "" : [
      kp && !String(q.analysis || "").includes(kp) ? row("考点", `<p>${renderRichText(kp)}</p>`, "is-kp") : "",
      core && !q.enx && !(en && String(q.analysis).length > 160) && core !== kp && !String(q.analysis || "").includes(core) ? row("关键", `<p>${renderRichText(core)}</p>`) : "",
      trap && !kp.includes(trap) ? row("易错", `<p>${renderRichText(trap)}</p>`, "is-trap") : "",
      vocab.length && !q.enx && !hasTranslation(sec) ? row("积累", `<p class="x-voc">${vocab.map((v) => `<span>${renderRichText(String(v))}</span>`).join("")}</p>`) : ""
    ].join("");
    const wrongPick = isSectionGraded(sec.id) && !res.pending && !res.correct && !res.self && userVal;
    const enH = { sayWord: sayWordHTML, saySent: saySentHTML, vb: (w, pos, zh, en, enzh) => vbBtnHTML(sec, w, pos, zh, en, enzh, false, q.num), rich: renderRichText, t: (x) => escapeHTML(typo(x)) };
    if (q.sit && window.QCEn && !pend) return `<div class="x-ana">${window.QCEn.sit(q, enH, wrongPick ? userVal : "")}</div>`;
    return `
      <div class="x-ana">
        <div class="x-ans ${!listenOnly && !pend && (res.self || String((q.solution && q.solution.answer) || q.answer || "").split("|")[0].length > 36) ? "is-long" : ""}"><span>${listenOnly ? "原卷答案" : "答案"}</span>${pend ? `<em>${listenOnly ? "原卷没有附听力答案" : "待补录"}</em>` : q.solution && q.solution.answer ? `<strong class="is-math">${/^[A-G]+$/.test(String(q.solution.answer).trim()) ? `${escapeHTML(q.solution.answer)}${ansBody(sec, q)}` : subjectNow() === "语文" ? cnAnswer(q.solution.answer) : renderMathText(q.solution.answer)}</strong>` : `<strong>${formatDisplayAnswer(q.answer)}</strong>${enOpt && getOptionBody(enOpt) ? `<span class="en-ansx"><span lang="en">${renderRichText(getOptionBody(enOpt))}</span>${enZh ? `<span class="en-gl">${escapeHTML(typo(enZh))}</span>` : ""}</span>` : ""}`}${wrongPick ? `<i>你的答案：${escapeHTML(userVal)}</i>` : ""}</div>
        ${pend && !listenOnly ? '<p class="x-para">这道题的参考答案还没有补录，本题不计分，也不会进错题本。</p>' : ""}
        ${ansVis ? `<div class="x-ansfig"><b class="x-lab">参考作图</b>${renderFigure(ansVis, `第 ${q.num} 题 · 参考作图`, "answer")}</div>` : ""}
        ${q.solution && !listenOnly ? renderMathSolutionHTML(q) : ""}
        ${en ? window.QCEn.render(sec, q, { sayWord: sayWordHTML, saySent: saySentHTML, vb: (w, pos, zh, en, enzh) => vbBtnHTML(sec, w, pos, zh, en, enzh, false, q.num), zhShown: !/^__/.test(key) && isTranslationOn(sec), rich: renderRichText, t: (x) => escapeHTML(typo(x)), check: `${ICO.check}<span class="sr">正确</span>`, cross: `${ICO.cross}<span class="sr">错误</span>` }) : q.analysis && !listenOnly && !q.solution ? renderAnalysis(q.analysis, q.answer) : ""}
        ${more}
      </div>`;
  }

  function renderQuestionCardHTML(sec, secIdx, q, inGroup) {
    const key = qKey(sec.id, q.num);
    const userVal = engineState.answers[key] || "";
    const res = evaluateQuestion(sec, q, userVal);
    const graded = isSectionGraded(sec.id);
    const flagged = engineState.flags.has(key);
    if (engineState.submitted && engineState.wrongOnly && (res.correct || res.pending)) return "";
    const open = isAnaOpen(sec, key, res);
    const listenOnly = isListeningNoScript(sec);
    const hideAna = engineState.mock && !engineState.submitted;
    const mark = engineState.selfMarks[key];
    const inWrong = isQuestionInWrongBook(engineState.paper, sec, q);
    const isOkOn = mark === "right";
    const isBadOn = mark === "wrong" && inWrong;
    const isFavQ = isFavQuestion(engineState.paper, sec, q);
    let st = "", badge = "";
    if (isOkOn) {
      st = "is-ok";
      badge = `<span class="x-st is-ok">${ICO.check}已判对</span>`;
    } else if (isBadOn) {
      st = "is-bad";
      badge = `<span class="x-st is-bad">${ICO.cross}已入错题本</span>`;
    } else if (graded) {
      if (res.self && res.pending) badge = '<span class="x-st is-wait">看解析后点 ✓ / ✕ 自评</span>';
      else if (res.pending) badge = '<span class="x-st is-wait">答案待补录</span>';
      else if (res.correct) { st = "is-ok"; badge = `<span class="x-st is-ok">${ICO.check}正确</span>`; }
      else if (res.partial) { st = "is-part"; badge = `<span class="x-st is-part">${res.self ? "部分正确" : `漏选，得 ${res.partialPts} 分`}</span>`; }
      else if (res.answered) { st = "is-bad"; badge = `<span class="x-st is-bad">${ICO.cross}答错（点 ✕ 收错题）</span>`; }
      else { st = "is-none"; badge = '<span class="x-st is-none">未作答</span>'; }
    }
    const visId = getQuestionVisualId(engineState.paper, sec, q);
    const dup = Boolean(visId) && isSplitSec(sec) && commonFigs(sec).some((o) => o.ids.includes(visId));
    const secVis = getSectionVisualId(engineState.paper, sec), same = visId && secVis && getIllustrationSVG(secVis) === getIllustrationSVG(visId);   // 大题上面已经有这张图，小题里不再放一遍
    const fig = visId && !same ? renderFigure(visId, `第 ${q.num} 题配图`, "", dup ? "is-dup" : inGroup ? "is-grp" : "") : "";
    const write = q.mode === "draw" || res.self || q._subj;      // 写在纸上、自己判对错的题：不放作答框，把地方留给题目和图
    const raw = fig ? stripPictureSpoiler(q.stem) : q.stem;
    // 没有图的长题自己占一行时，左边条件、右边小问，一行字不会太长
    const cut = write && !open && !fig && !inGroup ? String(raw || "").search(/\n\s*[（(]\s*[1１]\s*[）)]/) : -1;
    const stem = cut > 40 ? `<div class="x-st2"><div>${renderRichText(raw.slice(0, cut))}</div><div>${renderRichText(raw.slice(cut + 1))}</div></div>` : (open ? (x) => kStem(q, x) : renderRichText)(raw);
    const zh = open && q.stemZh ? `<div class="q-stem-zh">${renderRichText(q.stemZh)}</div>` : "";
    const src = q.from ? `<button type="button" class="x-from" data-goto-src="${escapeHTML(`${q.from.paperId}::${q.from.secId}::${q.from.num}`)}">${escapeHTML(q.from.title)} · 第 ${escapeHTML(String(q.from.num))} 题</button>` : "";
    const judgeGrp = `<div class="x-judge-grp" role="group" aria-label="自主批改与收藏">
      ${hideAna ? "" : `<button type="button" class="x-jbtn is-ok-btn ${isOkOn ? "on" : ""}" data-judge-ok="${escapeHTML(key)}" aria-pressed="${isOkOn}" aria-label="标记第 ${escapeHTML(String(q.num))} 题做对了" title="${isOkOn ? "取消做对标记" : "标记为做对了"}">${ICO.judgeOk}</button><button type="button" class="x-jbtn is-bad-btn ${isBadOn ? "on" : ""}" data-judge-bad="${escapeHTML(key)}" aria-pressed="${isBadOn}" aria-label="标记第 ${escapeHTML(String(q.num))} 题做错了并收入错题本" title="${isBadOn ? "取消错题标记并移出错题本" : "标记为错题并收入错题本"}">${ICO.judgeBad}</button>`}
      <button type="button" class="x-jbtn is-fav-btn ${isFavQ ? "on" : ""}" data-fav-q="${escapeHTML(key)}" aria-pressed="${isFavQ}" aria-label="${isFavQ ? "取消收藏第" : "收藏第"} ${escapeHTML(String(q.num))} 题" title="${isFavQ ? "取消收藏本题" : "收藏本题到收藏题库"}">${ICO.star}<span class="x-jbtn-t">${isFavQ ? "已收藏" : "收藏"}</span></button>
    </div>`;
    const ctrl = write ? "" : renderControl(sec, q, key, userVal, res, open), ana = open ? renderAnswerPanel(sec, q, key, res) : "";
    // 选项（或填空框）至少要多宽才能和图并排，放不下时图排在上面；单位是字宽，按最长的选项算
    const need = ctrl.includes("is-pic") ? 99 : ({ 2.5: 11, 4: 14, 6: 14, 8.5: 14, 12: 17, 16: 21, 20: 25, 99: 30 })[(ctrl.match(/ w([\d_]+)/) || ["", "4"])[1].replace("_", ".")] || 16;
    // 宽屏排法：解析长的题展开后“左题右解”；只有一行答案的留在原来的半栏里
    const long = Boolean(ana) && (/<(?:svg|img|table)\b/.test(ana) || ana.replace(/<[^>]+>|\s+/g, "").length > 90);
    const foot = `<div class="x-q-f ${write ? "is-bar" : ""}">
            ${hideAna ? "" : `<button type="button" class="x-link ${open ? "on" : ""}" data-toggle-q-ana="${escapeHTML(key)}" aria-expanded="${open}">${open ? `收起${listenOnly ? "答案" : "解析"}` : `查看${listenOnly ? "答案" : "解析"}`}${ICO.chev}</button>`}
            ${write ? `<span class="x-tip">${hideAna ? "写在纸上，交卷后自己判" : open ? "对照解析，自己判" : "写在纸上，对照解析自己判"}</span>` : ""}
            ${judgeGrp}
            <button type="button" class="x-link is-q ${flagged ? "flag" : ""}" data-flag-q="${escapeHTML(key)}" aria-pressed="${flagged}">${ICO.flag}${flagged ? "已标记" : "标记"}</button>
            ${src}${badge}
          </div>`;
    return `
      <article class="exam-q-card x-q ${st} ${flagged ? "is-flag" : ""} ${write ? "is-write" : ""} ${long ? "is-open" : ""}" id="qcard_${escapeHTML(key)}" data-qcard-key="${escapeHTML(key)}">
        <div class="x-q-n">${escapeHTML(q.num).replace(/^(\d+)\s*([(（].+)$/, "$1<small>$2</small>")}</div>
        <div class="x-q-b">
          <div class="x-q-l">
            <div class="x-side">
              <div class="x-stem">${stem}${zh}</div>${fig}
              ${write ? "" : `<div class="x-side-m" style="--need:${need}">${ctrl}</div>`}
            </div>
            ${foot}
          </div>
          <div class="x-q-r">${ana}</div>
        </div>
      </article>`;
  }

  // 一道大题拆成几个小问、只有一张图的（如 23(1)、23(2)①）：几个小问排在左边，图停在右边，做哪一问都看得见
  const qBase = (q) => (String(q.num).match(/^\s*(\d+)\s*[(（.．]/) || [])[1] || "";
  function questionGroups(sec) {
    const out = [];
    (sec.questions || []).forEach((q) => { const b = qBase(q), g = out[out.length - 1]; if (b && g && g.b === b) g.qs.push(q); else out.push({ b, qs: [q] }); });
    out.forEach((g) => {
      if (g.qs.length < 2) return;
      const figs = new Map();
      g.qs.forEach((q) => { const id = getQuestionVisualId(engineState.paper, sec, q), h = id && getIllustrationSVG(id); if (h && !figs.has(h)) figs.set(h, id); });
      if (figs.size === 1) g.fig = [...figs.values()][0];
    });
    return out;
  }

  // ==================== 本大题讲义（只展示专门编写的讲义；由逐题考点汇总出来的不再重复显示） ====================
  function renderSectionHandoutHTML(sec) {
    const h = sec.handout;
    if (!h || h.auto || sec.writingGuide || (sec.questions || []).some((q) => q.enx || q.sit || q.solution) || isListeningNoScript(sec) || (engineState.mock && !engineState.submitted)) return "";
    const revealed = sec.type === "writing" || engineState.showAllHandouts || isSectionGraded(sec.id);
    const open = revealed ? !engineState.collapsedHandouts.has(sec.id) : engineState.peekedHandouts.has(sec.id);
    const core = (h.corePoints || []).filter(Boolean), voc = (h.vocabulary || []).filter(Boolean);
    if (!core.length && !voc.length && !h.tips) return "";
    return `
      <section class="x-hand ${open ? "open" : ""}">
        <button type="button" class="x-hand-h" data-toggle-handout="${escapeHTML(sec.id)}" aria-expanded="${open}"><b>本大题讲义</b><span>${open ? escapeHTML(typo(h.title || "")) : revealed ? "考点、词块与技巧" : "含解题提示，建议做完再看"}</span>${ICO.chev}</button>
        ${open ? `<div class="x-hand-b">
          ${core.length ? `<ul class="x-ul">${core.map((p) => `<li>${renderRichText(p)}</li>`).join("")}</ul>` : ""}
          ${voc.length ? `<div class="tr-words">${voc.map((v) => { const sp = vbSplitVocab(v); if (sp && !sp.pos) sp.pos = vbPosOf(sec, sp.w); return `<span class="tr-word">${sp ? `<b>${escapeHTML(sp.w)}</b>${sp.pos ? `<i>${escapeHTML(sp.pos)}</i>` : ""}${escapeHTML(sp.zh)}${sayWordHTML(sp.w, sp.pos)}${vbBtnHTML(sec, sp.w, sp.pos, sp.zh, "", "", true)}` : escapeHTML(v)}</span>`; }).join("")}</div>` : ""}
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
          ${wgList(t.score).length ? `<div class="wg-sub">评分标准</div><ul class="wg-notes">${wgList(t.score).map((n) => `<li>${wgText(n)}</li>`).join("")}</ul>` : ""}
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

  function renderWritingBodyHTML(sec, secIdx) {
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
    const canShow = hasModel && !locked() && !engineState.submitted && !engineState.showAllHandouts;
    const tip = locked() ? "写在作文纸上，交卷后对照范文" : hasModel ? "写在作文纸上，写完对照范文自己改" : "写在作文纸上";
    return { model: model ? `<div class="writing-workspace x-wr-m">${model}</div>` : "", write: `<div class="writing-workspace"><div class="x-q-f is-bar">${canShow ? `<button type="button" class="x-link ${show ? "on" : ""}" data-toggle-essay="${escapeHTML(sec.id)}" aria-expanded="${show}">${show ? "收起范文" : sec.writingGuide ? "看范文和写作思路" : "看参考范文"}${ICO.chev}</button>` : ""}<span class="x-tip">${tip}</span></div></div>` };
  }

  // 大题标题里“（本题共10小题，每小题4分……）”拆成副标题，标题只留“一、选择题”
  function splitSecTitle(sec) {
    const t = String((!gistOpen(sec) && sec.plainTitle) || sec.title || "");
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
    if (sec.type === "writing") return "";
    let a = 0, c = 0;
    qs.forEach((q) => { const r = evaluateQuestion(sec, q, engineState.answers[qKey(sec.id, q.num)]); if (r.answered) a++; if (r.correct) c++; });
    return isSectionGraded(sec.id) ? `答对 ${c}/${qs.length}` : `${a}/${qs.length}`;
  }

  // 本大题里有没有能自动批改的题（全是自评题时不显示“核对本大题”）
  const secHasAuto = (sec) => (sec.questions || []).some((q) => { const r = evaluateQuestion(sec, q, engineState.answers[qKey(sec.id, q.num)]); return !r.self && !isAnswerPending(q); });

  // 语文：主观题常常单独成一个大题，用的是前一个大题的文章。宽屏上把那篇文章放在左边陪着，做题不用往回翻
  const cnPlain = (s) => String(s || "").replace(/<[^>]+>|\*\*|\s+/g, "");
  const cnNo = (t) => { const m = cnPlain(t).match(/^([一二三四五六七])[、.．]?(?:[（(]([一二三四五])[）)])?/); return m ? [m[1], m[2] || ""] : ["", ""]; };
  function sharedHost(sec) {
    const p = engineState.paper, secs = p.sections;
    if (p.subject !== "语文" || p.virtual || sec.passage || sec.type === "writing" || !(sec.questions || []).length) return null;
    let i = secs.indexOf(sec) - 1; while (i >= 0 && !secs[i].passage) i--;
    const host = secs[i]; if (!host || host.type === "writing" || /默写/.test(host.title)) return null;
    const a = cnNo(host.title), b = cnNo(sec.title), text = cnPlain(host.passage), stems = sec.questions.map((q) => cnPlain(q.stem)).join("\n");
    if (a[0] && a[0] === b[0] && a[1] === b[1] && (a[1] || /画线|画波浪|文中|文段|选文|文章|原文|全文|本文|第[①-⑳一二三四五六七八九十\d]+段|材料[一二三四]/.test(stems))) return host;
    return [...stems.matchAll(/[“《]([^”》]{4,40})[”》]/g)].some((x) => text.includes(x[1].replace(/[。，；！？…]+$/, "").slice(0, 12))) ? host : null;
  }

  // 左文右题的大题里，几个小题用的是同一张图：电脑上把图放到左边和材料在一起，只出现一次；手机上仍跟着每个小题
  function commonFigs(sec) {
    const by = new Map();
    (sec.questions || []).forEach((q) => { const id = getQuestionVisualId(engineState.paper, sec, q), h = id && getIllustrationSVG(id); if (!h) return; const o = by.get(h); if (o) { o.ids.push(id); o.nums.push(q.num); } else by.set(h, { ids: [id], nums: [q.num] }); });
    return [...by.values()].filter((o) => o.nums.length > 1);
  }
  const isSplitSec = (sec) => Boolean(sec.passage && sec.type !== "writing" && (sec.questions || []).length > 1 && engineState.prefs.splitView);

  function renderSectionCardHTML(sec, secIdx) {
    const qs = sec.questions || [];
    const graded = isSectionGraded(sec.id);
    let body = "", wr = null;
    if (sec.type === "writing") {
      if (engineState.submitted && engineState.wrongOnly) return "";
      wr = renderWritingBodyHTML(sec, secIdx);
    } else {
      const split0 = isSplitSec(sec);
      const cards = (split0 ? qs.map((q) => ({ qs: [q] })) : questionGroups(sec)).map((g) => {
        const L = g.qs.map((q) => renderQuestionCardHTML(sec, secIdx, q, Boolean(g.fig))).filter(Boolean);
        if (!g.fig || !L.length) return L.join("");
        return `<div class="x-grp"><div class="x-grp-l">${L.join("")}</div><div class="x-grp-r">${renderFigure(g.fig, `第 ${g.b} 题配图`)}</div></div>`;
      }).filter(Boolean);
      if (engineState.submitted && engineState.wrongOnly && !cards.length) return "";
      body = `<div class="exam-questions-list">${cards.join("")}</div>`;
    }
    const visId = getSectionVisualId(engineState.paper, sec);
    const secFig = visId ? renderFigure(visId, `${getShortSectionTitle(sec.plainTitle || sec.title)} · 配图`, "section") : "";
    const passage = `<div data-passage="${escapeHTML(sec.id)}">${renderPassageHTML(sec, secIdx)}</div>`;
    const split = Boolean((sec.passage || (secFig && qs.length > 1)) && sec.type !== "writing" && qs.length) && engineState.prefs.splitView;
    const host = !split && !wr && engineState.prefs.splitView ? sharedHost(sec) : null, hi = host ? engineState.paper.sections.indexOf(host) : -1, hv = host && getSectionVisualId(engineState.paper, host);
    // 左栏里最宽的图有几个字宽：图大时左栏自动宽一点；右边小题自己也有大图的，两边一样宽
    const cf = isSplitSec(sec) ? commonFigs(sec).flatMap((o) => o.ids) : [], ownBig = qs.some((q) => { const id = getQuestionVisualId(engineState.paper, sec, q), h = id && !cf.includes(id) && getIllustrationSVG(id); return h && figK(h, 50) > 24; });
    const leftK = ownBig ? 0 : Math.max(0, ...[secFig, ...(isSplitSec(sec) ? commonFigs(sec).map((o) => renderFigure(o.ids[0], "", "section")) : [])].map((h) => Number((h.match(/data-k="([\d.]+)"/) || [0, 0])[1])));
    const hostHTML = host ? `<div class="exam-split-left"><p class="x-share">和上面“${escapeHTML(typo(getShortSectionTitle(host.plainTitle || host.title)))}”用的是同一篇</p>${hv ? renderFigure(hv, `${getShortSectionTitle(host.plainTitle || host.title)} · 配图`, "section") : ""}<div data-passage="${escapeHTML(host.id)}">${renderPassageHTML(host, hi)}</div>${secFig}</div>` : "";
    const t = splitSecTitle(sec);
    const idx = engineState.paper.sections.indexOf(sec), prev = engineState.paper.sections[idx - 1], next = engineState.paper.sections[idx + 1];
    const single = engineState.activeSectionId !== "all";
    return `
      <section class="exam-section-card ${split || host ? "is-split" : ""} ${host ? "is-share" : ""}" id="sec_${escapeHTML(sec.id)}" data-sec-id="${escapeHTML(sec.id)}">
        <header class="x-sec-h">
          <div><h2>${escapeHTML(typo(t.title))}</h2>${t.note || t.ins ? `<p>${t.note ? escapeHTML(typo(t.note)) : ""}${t.note && t.ins ? "<br>" : ""}${t.ins ? renderRichText(t.ins) : ""}</p>` : ""}</div>
          <div class="x-sec-r"><span data-sec-prog="${escapeHTML(sec.id)}">${secProgress(sec)}</span>${sec.type !== "writing" && secHasAuto(sec) && !engineState.submitted && !engineState.mock ? `<button type="button" class="btn btn-sm" data-check-sec="${escapeHTML(sec.id)}">${graded ? "继续作答" : "核对本大题"}</button>` : ""}</div>
        </header>
        ${renderListeningPlayerHTML(sec)}
        ${split || host ? `<div class="exam-split-grid" style="--sf:${leftK}">${host ? hostHTML : `<div class="exam-split-left">${secFig}${passage}${isSplitSec(sec) ? commonFigs(sec).map((o) => renderFigure(o.ids[0], `第 ${o.nums[0]}～${o.nums[o.nums.length - 1]} 题配图`, "section", "is-common")).join("") : ""}${renderOptionBank(sec)}</div>`}<div class="exam-split-resizer" data-split-resizer="1" role="separator" aria-orientation="vertical" aria-label="拖动调节左右宽度"><span class="split-resizer-tip"></span></div><div class="exam-split-right">${body}</div></div>` : wr ? `<div class="x-wr"><div class="x-wr-l">${passage}${secFig}</div>${wr.write}</div>${wr.model}` : `${secFig}${passage}${renderOptionBank(sec)}${body}`}
        ${renderSectionHandoutHTML(sec)}
        ${single ? `<nav class="x-secnav">${prev ? `<button type="button" class="btn" data-sec-tab="${escapeHTML(prev.id)}">上一题型</button>` : "<span></span>"}${next ? `<button type="button" class="btn btn-primary" data-sec-tab="${escapeHTML(next.id)}">下一题型：${escapeHTML(getShortSectionTitle(next.plainTitle || next.title))}</button>` : `<button type="button" class="btn btn-primary" data-sec-tab="all">回到全卷</button>`}</nav>` : ""}
      </section>`;
  }

  // ==================== 答题卡 ====================
  function renderAnswerSheetInnerHTML(paper, stats) {
    const sub = { 1: "①", 2: "②", 3: "③", 4: "④", 5: "⑤", 6: "⑥", 7: "⑦", 8: "⑧", 9: "⑨", 10: "⑩" };
    const groups = paper.sections.map((sec) => {
      const name = escapeHTML(getShortSectionTitle(sec.plainTitle || sec.title));
      if (sec.type === "writing") return `<div class="x-sg"><h4>${name}</h4><button type="button" class="x-sg-w" data-sheet-sec="${escapeHTML(sec.id)}">看作文题</button></div>`;
      const graded = isSectionGraded(sec.id);
      return `<div class="x-sg"><h4>${name}</h4><div class="x-sg-n ${(sec.questions || []).some((q) => /[(（]/.test(q.num) || String(q.num).length > 3) ? "is-wide" : ""}">${(sec.questions || []).map((q) => {
        const key = qKey(sec.id, q.num), r = evaluateQuestion(sec, q, engineState.answers[key]);
        const c = (graded || r.manual) && !r.pending ? (r.correct ? "ok" : r.partial ? "part" : r.answered ? "bad" : "none") : r.answered ? "on" : "";
        const n = String(q.num).replace(/\(([^)]+)\)/, (_, s) => sub[s] || "." + s);
        return `<button type="button" class="${c} ${engineState.flags.has(key) ? "flag" : ""}" data-sheet-jump="${escapeHTML(sec.id)}::${escapeHTML(key)}" aria-label="第 ${escapeHTML(q.num)} 题">${escapeHTML(n)}</button>`;
      }).join("")}</div></div>`;
    }).join("");
    const graded = engineState.submitted || engineState.checkedSections.size || Object.values(engineState.selfMarks).some(Boolean);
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
      <div class="x-disp-r only-w"><h4>页面宽度</h4><div class="x-seg"><button type="button" class="${p.pageWidth === "mid" ? "" : "on"}" data-pref-width="full">铺满屏幕</button><button type="button" class="${p.pageWidth === "mid" ? "on" : ""}" data-pref-width="mid">居中</button></div></div>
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
    if (!stats.gradable) return `<section class="x-report"><h2>已交卷，作答已保存</h2><p class="x-rep-s">${self ? `本卷的 ${self} 道题写在纸上，请对照解析，点每题下方的绿圈 ✓ 或红圈 ✕ 自己判（点红圈 ✕ 才会收入错题本）。` : "这套试卷的参考答案还没有补录，暂时不能批改。"}</p><div class="x-rep-a"><button type="button" class="btn btn-primary" data-toggle-all-ana="1">展开全部答案</button><button type="button" class="btn" data-exam-retry="1">清空重做</button></div></section>`;
    return `
      <section class="x-report">
        <div class="x-rep-top">
          <div class="x-ring" style="--p:${stats.accuracy}"><b>${stats.accuracy}<small>%</small></b><span>正确率</span></div>
          <div class="x-rep-t">
            <h2>${wrong ? `答对 ${stats.correct} 题${wrong - blank > 0 ? `，答错 ${wrong - blank} 题` : ""}` : self ? "交卷完成" : "全部答对"}</h2>
            <p class="x-rep-s">用时 ${used} 分钟${dur ? `（考试时间 ${dur} 分钟）` : ""}${blank > 0 ? `，${blank} 题没有在线作答` : ""}${self ? `，还有 ${self} 道写在纸上的题，请对照解析自己判` : ""}。交卷不会自动塞入错题本，需要收录的题请点击每题下方的红圈 ✕，好题可点小星星收藏。</p>
            <div class="x-rep-a">${wrong ? `<button type="button" class="btn btn-primary" data-wrong-only="1">${engineState.wrongOnly ? "查看全卷" : "只看错题"}</button>${paper.virtual ? "" : '<button type="button" class="btn" data-dl-wrong="1">下载错题 Word</button>'}` : ""}<button type="button" class="btn" data-export-poster="1">生成成绩战报图</button><button type="button" class="btn" data-exam-retry="1">清空重做</button></div>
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

  // 正文字号 = 自己选的字号 + 屏幕越宽加得越多（--fs-up 在 site.css 里），铺满以后一行不会太长
  const fsValue = () => `calc(${Math.min(22, Math.max(15, Number(engineState.prefs.fontSize) || 17))}px + var(--fs-up, 0px))`;
  function applyRootPrefs(root, paper) {
    root.dataset.subject = paper.subject || "";
    root.dataset.font = currentFont(paper);
    root.dataset.sheet = engineState.prefs.sheetCollapsed ? "collapsed" : "open";
    root.dataset.width = engineState.prefs.pageWidth === "mid" ? "mid" : "full";
    root.style.setProperty("--fs", fsValue());
    const sr = Number(engineState.prefs.splitRatio) || 50;       // 没拖动过就不写死，左边的图大时左栏自动宽一点
    if (sr === 50) root.style.removeProperty("--exam-split-left"); else root.style.setProperty("--exam-split-left", `${Math.min(66, Math.max(34, sr))}%`);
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
    const tabs = `<button type="button" class="${S.activeSectionId === "all" ? "on" : ""}" data-sec-tab="all">全卷</button>${paper.sections.map((sec) => `<button type="button" class="${S.activeSectionId === sec.id ? "on" : ""}" data-sec-tab="${escapeHTML(sec.id)}">${escapeHTML(getShortSectionTitle(sec.plainTitle || sec.title))}<i data-sec-prog="${escapeHTML(sec.id)}">${secProgress(sec)}</i></button>`).join("")}`;
    const time = `<button type="button" class="x-time" data-timer-toggle title="${S.mock && !S.submitted ? "模拟考试剩余时间" : "点击暂停或继续计时"}"${S.mock || S.submitted ? " disabled" : ""}>${ICO.clock}<span data-timer-text>${timerText()}</span></button>`;
    const metaBits = [paper.virtual ? "" : prov.examDate || `${prov.year} 年`, mins ? `${mins} 分钟` : "", paper.totalScore && !paper.virtual ? `满分 ${paper.totalScore} 分` : "", `${counts.qCount} 题${counts.writingCount ? ` + ${counts.writingCount} 篇作文` : ""}`].filter(Boolean);

    root.innerHTML = `
      <div class="x-bar"><div class="x-wrap">
        ${S.vocabReturn
          ? `<button type="button" class="vb-bar-ret" data-vb-return="1" title="${S.vocabReturn.fromReview ? "返回背单词继续当前词卡" : "返回单词本并定位到该单词"}">${ICO.back}<span>${S.vocabReturn.fromReview ? "返回背词" : "返回单词本"}「${escapeHTML(S.vocabReturn.word)}」</span></button>`
          : `<button type="button" class="x-ic" id="examBackBtn" aria-label="返回">${ICO.back}</button>`}
        <div class="x-bar-t"><b>${escapeHTML(paper.shortTitle || paper.title)}</b><span class="exam-sticky-prog">${progressText(stats)}</span></div>
        ${time}
        <div class="x-bar-r">
          <button type="button" class="btn" data-toggle-scratch="1" title="打开悬浮演算草稿板（支持在题图上直接画辅助线）"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>草稿纸</button>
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
        <button type="button" data-toggle-scratch="1"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg><span>草稿纸</span></button>
        ${S.mock && !S.submitted ? "" : `<button type="button" class="${S.showAllHandouts ? "on" : ""}" data-toggle-all-ana="1">${ICO.book}<span>${S.showAllHandouts ? "收起解析" : "解析"}</span></button>`}
        <button type="button" data-open-sheet="disp">${ICO.text}<span>显示</span></button>
        ${S.submitted ? '<button type="button" class="pri" data-exam-retry="1">重做</button>' : '<button type="button" class="pri" data-exam-submit="1">交卷</button>'}
      </div>
      <div class="x-drawer" data-drawer="sheet" hidden><div class="x-drawer-c"><div class="x-sheet-h"><h3>答题卡</h3><button type="button" class="x-ic" data-close-sheet="1" aria-label="关闭">${ICO.x}</button></div><div data-sheet>${sheet}</div></div></div>
      <div class="x-drawer" data-drawer="disp" hidden><div class="x-drawer-c"><div class="x-sheet-h"><h3>显示与下载</h3><button type="button" class="x-ic" data-close-sheet="1" aria-label="关闭">${ICO.x}</button></div>${disp}</div></div>`;
    bindExamWorkspaceEvents(root);
    watchLeft(root);
    if (S.readAll) updateReadAllUI();
    syncListenBarUI();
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
  // 宽屏一行两题时，哪些题自己占一行：两题一组固定不变；组里有一题展开了解析，或者最后剩一题，就占满一行，不留空格子。
  // 图大、半栏里放不开的题（is-fig）：占满一行，左边题干、选项、解析，右边是图，往下看解析时图一直在旁边。
  // 每次都先全部还原成一行两题再量高度，所以同样的内容、同样的宽度，结果一定一样，不会来回跳。
  function flowRows(card) {
    const list = card && card.querySelector(":scope > .exam-questions-list"); if (!list) return;
    const wide = card.clientWidth >= 1078, half = card.clientWidth / 2 - 96, cards = [...list.children].filter((c) => c.classList.contains("x-q"));
    const has = (c, k) => c.classList.contains(k), isW = (c) => has(c, "is-write"), y = window.scrollY, act = document.activeElement;
    const setRow = (c, on) => {
      if (has(c, "is-row") === on) return;
      c.classList.toggle("is-row", on);
      if (isW(c) || has(c, "is-fig")) return;
      const l = c.querySelector(".x-q-l"), rt = c.querySelector(".x-q-r"), m = c.querySelector(".x-side-m"), f = c.querySelector(".x-q-f");
      on ? rt.prepend(m, f) : (l.firstElementChild.append(m), l.append(f));
    };
    cards.forEach((c) => { setRow(c, false); c.classList.remove("is-fig"); });
    if (!wide) return;
    const h = (c, q) => { const e = c.querySelector(q); return e ? e.offsetHeight : 0; }, R = new Map(), row = new Set();
    cards.forEach((c) => {
      const g = c.querySelector(".x-side > .x-fig:not(.is-grp)"), fs = parseFloat(getComputedStyle(c.querySelector(".x-stem")).fontSize) || 17;
      R.set(c, { cell: h(c, ".x-q-l"), row: Math.max(h(c, ".x-stem") + (g ? g.offsetHeight + 12 : 0), h(c, ".x-side-m") + 44), big: Boolean(g && Number(g.dataset.k) * fs + (isW(c) ? 28 + 21 * fs : 0) > half * (isW(c) ? 1 : 1.04)) });
    });
    cards.filter(isW).forEach((c) => c.classList.add("is-row")); cards.filter(isW).forEach((c) => { R.get(c).row = h(c, ".x-q-l"); }); cards.filter(isW).forEach((c) => c.classList.remove("is-row"));
    cards.forEach((c) => c.classList.toggle("is-fig", R.get(c).big));
    // 一长一短并排会空出一大块（差 300 像素以上）：两题都占满一行
    const uneven = (a, b) => { const p = R.get(a), q = R.get(b); return Math.abs(p.cell - q.cell) > 300 && p.row + q.row < Math.max(p.cell, q.cell) + 190; };
    const run = [], op = (c) => has(c, "is-open");
    const flush = () => { for (let i = 0; i < run.length; i += 2) { const a = run[i], b = run[i + 1], un = b && !op(a) && !op(b) && uneven(a, b); if (!op(a) && (!b || op(b) || un)) row.add(a); if (b && !op(b) && (op(a) || un)) row.add(b); } run.length = 0; };
    const base = (c) => { const n = c.querySelector(".x-q-n"); return n && n.querySelector("small") ? n.firstChild.textContent.trim() : ""; };
    let last = "";
    [...list.children].forEach((c) => {
      if (!R.has(c)) { flush(); last = ""; return; }                                          // 题组：自己占一行
      const b = base(c); if (b && b !== last) flush(); last = b;                              // 一道大题的几个小问从新的一行开始
      if (R.get(c).big) { flush(); if (!op(c)) row.add(c); } else run.push(c);
    });
    flush();
    row.forEach((c) => setRow(c, true));
    if (act && act !== document.activeElement && card.contains(act)) act.focus({ preventScroll: true });
    if (window.scrollY !== y) window.scrollTo({ top: y, behavior: "instant" });
  }
  const cardRO = window.ResizeObserver ? new ResizeObserver((es) => es.forEach((e) => flowRows(e.target))) : null;
  const leftRO = window.ResizeObserver ? new ResizeObserver((es) => es.forEach((e) => { const n = e.target, h = `${Math.ceil(n.offsetHeight)}px`; n.style.setProperty("--lh", h); if (n.classList.contains("x-q-l")) n.closest(".x-q").style.setProperty("--ql", h); })) : null;
  const watchLeft = (box) => { if (!leftRO || !box) return; (box.matches(".exam-section-card") ? [box] : box.closest(".exam-section-card") ? [box.closest(".exam-section-card")] : [...box.querySelectorAll(".exam-section-card")]).forEach((c) => { flowRows(c); cardRO.observe(c); }); box.querySelectorAll(".x-q:is(.is-open:not(.is-fig), .is-row:not(.is-write):not(.is-fig)) :is(.x-q-l, .x-q-r), .model-essay-card, .x-wr-l").forEach((n) => leftRO.observe(n)); };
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
      node.outerHTML = renderQuestionCardHTML(hit.sec, hit.i, hit.q, Boolean(node.closest(".x-grp")));
      const now = document.getElementById(`qcard_${key}`); if (now) watchLeft(now.parentElement);
      if (!opt || opt.passage !== false) patchPassage(hit.sec, hit.i);
    });
    if (act) { const n = document.getElementById(`qcard_${key}`); const attr = act.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()); const f = n && [...n.querySelectorAll(`[data-${attr}]`)].find((b) => !val || b.dataset.chooseVal === val || b.dataset.selfV === val); if (f) f.focus({ preventScroll: true }); }
    patchChrome();
  }
  function patchPassage(sec, i) {
    const root = document.getElementById("examWorkspace");
    const boxes = [...root.querySelectorAll(`[data-passage="${CSS.escape(sec.id)}"]`)];
    if (boxes.length) { const html = renderPassageHTML(sec, i); boxes.forEach((box) => { if (box._h !== html) { box.innerHTML = html; box._h = html; } }); }
    const bank = root.querySelector(`[data-bank="${CSS.escape(sec.id)}"]`);
    if (bank) bank.outerHTML = renderOptionBank(sec);
  }
  function patchSection(secId, anchor) {
    const i = engineState.paper.sections.findIndex((s) => s.id === secId), node = document.getElementById(`sec_${secId}`);
    if (i < 0 || !node) { renderExamWorkspace(); return; }
    keepPlace(anchor || node, () => { node.outerHTML = renderSectionCardHTML(engineState.paper.sections[i], i); watchLeft(document.getElementById(`sec_${secId}`)); });
    syncListenBarUI();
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
    let left = 0;                                             // 写在纸上的题不算“没有作答”
    paper.sections.forEach((sec) => { if (sec.type !== "writing") (sec.questions || []).forEach((q) => { const r = evaluateQuestion(sec, q, engineState.answers[qKey(sec.id, q.num)]); if (!r.answered && !r.self) left++; }); });
    if (!auto && left > 0) {
      const ok = await UI.confirm({ title: `还有 ${left} 题没有作答`, body: "交卷后会立即核对答案并显示解析。交卷不会自动塞入错题本，需要收录的题请点击每题下方的红圈 ✕。", ok: "交卷批改", cancel: "继续作答" });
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
    pauseListeningAudio();
    recordWrongQuestions(paper, undefined, undefined, true);
    if (paper && paper.virtual) {
      const st = computePaperStats(paper, engineState.answers);
      const seenItem = new Set();
      const items = [];
      (paper.sections || []).forEach((sec) => {
        (sec.questions || []).forEach((q) => {
          const fr = q && q.from;
          if (!fr || !fr.paperId) return;
          const k = `${fr.paperId}|${fr.secId || ""}|${fr.num || ""}`;
          if (seenItem.has(k)) return;
          seenItem.add(k);
          if (items.length < 60) items.push({ paperId: fr.paperId, secId: fr.secId || "", num: fr.num || "" });
        });
      });
      appendHistoryLog({
        kind: "virtual",
        title: cleanPaperTitle(paper.title || "专项练习"),
        subject: paper.subject || "",
        grade: paper.grade || "",
        answeredCount: st.answered,
        totalCount: st.total,
        gradableCount: st.gradable,
        correctCount: st.correct,
        elapsedSec: engineState.elapsedSec || 0,
        submitted: true,
        updatedAt: Date.now(),
        items
      });
    }
    savePaperProgress();
    closeOverlays();
    renderExamWorkspace();
    window.scrollTo({ top: 0, behavior: "instant" });
    if (auto) UI.toast("考试时间到，已自动交卷");
  }

  async function retryFullPaper() {
    const has = Object.values(engineState.answers).some((v) => String(v || "").trim());
    if (has && !(await UI.confirm({ title: "清空本卷的作答，从头再做一遍？", body: "之前的作答记录会自动归档保存到「做题历史」，作文草稿和错题本也会保留。", ok: "清空重做", cancel: "取消", danger: true }))) return;
    if (engineState.paper && !engineState.paper.virtual) {
      const st = computePaperStats(engineState.paper, engineState.answers);
      if (st.answered > 0 || engineState.submitted) {
        const prev = loadPaperProgress(engineState.paper.id);
        appendHistoryLog({
          kind: "paper",
          archived: true,
          paperId: engineState.paper.id,
          answeredCount: st.answered,
          totalCount: st.total,
          gradableCount: st.gradable,
          correctCount: st.correct,
          elapsedSec: engineState.elapsedSec || 0,
          submitted: Boolean(engineState.submitted),
          updatedAt: (prev && prev.updatedAt) || Date.now()
        });
      }
    }
    stopSpeech();
    stopListeningAudio();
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
      toggleScratch: () => toggleScratchpad(),
      exportPoster: () => exportCurrentReportPoster(),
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
      prefWidth: (v) => { set.prefs.pageWidth = v === "mid" ? "mid" : "full"; savePrefs(); keepPlace(firstVisibleCard(), renderExamWorkspace); },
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
          recordWrongQuestions(set.paper, v);
          UI.toast("已核对本大题（需要收录错题的请点红圈 ✕）");
        }
        savePaperProgress();
        patchSection(v);
      },
      sheetJump: (v) => { const [s, k] = v.split("::"); jumpToQuestion(s, k); },
      sheetSec: (v) => jumpToQuestion(v, ""),
      secTab: (v) => { closeOverlays(); set.activeSectionId = v; renderExamWorkspace(); const t = root.querySelector(".x-tabs"); const on = t.querySelector(".on"); if (on) t.scrollLeft = on.offsetLeft - 40; if (window.scrollY > t.offsetTop - 60) scrollToEl(t); },
      flagQ: (v) => { set.flags.has(v) ? set.flags.delete(v) : set.flags.add(v); savePaperProgress(); patchQuestion(v, { passage: false }); },
      judgeOk: (v) => {
        const hit = findQ(v);
        if (!hit) return;
        const wasOk = set.selfMarks[v] === "right";
        if (wasOk) {
          delete set.selfMarks[v];
          UI.toast("已取消做对标记");
        } else {
          set.selfMarks[v] = "right";
          resolveManualWrong(set.paper, hit.sec, hit.q, "right");
          UI.toast("已标记为做对");
        }
        savePaperProgress();
        patchQuestion(v);
        const rep = root.querySelector(".x-report");
        if (rep) keepPlace(document.getElementById(`qcard_${v}`), () => { rep.outerHTML = renderReport(set.paper, computePaperStats(set.paper, set.answers)); });
      },
      judgeBad: (v) => {
        const hit = findQ(v);
        if (!hit) return;
        const wasBad = set.selfMarks[v] === "wrong" && isQuestionInWrongBook(set.paper, hit.sec, hit.q);
        if (wasBad) {
          delete set.selfMarks[v];
          resolveManualWrong(set.paper, hit.sec, hit.q, "remove");
          UI.toast("已取消错题标记并移出错题本");
        } else {
          set.selfMarks[v] = "wrong";
          addManualWrong(set.paper, hit.sec, hit.q);
          UI.toast("已标错并收入错题本");
        }
        savePaperProgress();
        patchQuestion(v);
        const rep = root.querySelector(".x-report");
        if (rep) keepPlace(document.getElementById(`qcard_${v}`), () => { rep.outerHTML = renderReport(set.paper, computePaperStats(set.paper, set.answers)); });
      },
      favQ: (v) => {
        const hit = findQ(v);
        if (!hit) return;
        toggleFavQuestion(set.paper, hit.sec, hit.q);
        patchQuestion(v, { passage: false });
      },
      toggleMultiQ: (v, b) => { const cur = new Set(parseMultiLetters(set.answers[v])), l = b.dataset.chooseVal; cur.has(l) ? cur.delete(l) : cur.add(l); set.answers[v] = [...cur].sort().join(""); afterAnswer(v); },
      chooseQ: (v, b) => { const l = b.dataset.chooseVal; set.answers[v] = set.answers[v] === l ? "" : l; afterAnswer(v); },
      self: (v, b) => {
        const hit = findQ(v);
        if (!hit) return;
        const nextV = set.selfMarks[v] === b.dataset.selfV ? undefined : b.dataset.selfV;
        if (nextV) set.selfMarks[v] = nextV; else delete set.selfMarks[v];
        set.openQuestionKeys.add(v); set.closedKeys.delete(v);
        if (nextV === "wrong") addManualWrong(set.paper, hit.sec, hit.q);
        else if (nextV === "right") resolveManualWrong(set.paper, hit.sec, hit.q, "right");
        else resolveManualWrong(set.paper, hit.sec, hit.q, "remove");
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
      laToggle: (v) => toggleListeningPlay(v),
      laSkip: (v) => nudgeListening(Number(v) || 0),
      laRate: () => cycleListeningRate(),
      laScript: (v) => { set.openTranscripts.has(v) ? set.openTranscripts.delete(v) : set.openTranscripts.add(v); patchSection(v); },
      zoomSol: (v, b) => openZoomModal("", b.dataset.zoomTitle, b, b.innerHTML),
      zoomSvg: (v, b) => openZoomModal(v, b.dataset.zoomTitle, b)
    };
    // data-xxx 属性名 → 动作；按最内层元素优先
    const names = Object.keys(actions), sel = names.map((n) => `[data-${n.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase())}]`).join(",");
    root.onclick = (e) => {
      if (e.target.closest("[data-vb-return]")) { returnToVocabNow(); return; }
      if (e.target.id === "examBackBtn" || e.target.closest("#examBackBtn")) {
        if (set.vocabReturn) { returnToVocabNow(); return; }
        getBridge().leaveExam ? getBridge().leaveExam() : closePaper();
        return;
      }
      if (e.target.classList.contains("x-drawer")) { closeOverlays(); return; }
      const b = e.target.closest(sel);
      if (!b || !root.contains(b)) { if (!e.target.closest(".x-pop")) root.querySelectorAll(".x-pop:not([hidden])").forEach(() => closeOverlays()); return; }
      const n = names.find((x) => x in b.dataset);
      if (b.disabled) return;
      if (n !== "pop" && !b.closest(".x-pop") && root.querySelector(".x-pop:not([hidden])")) closeOverlays();
      actions[n](b.dataset[n], b);
    };
    const setSize = (n) => { set.prefs.fontSize = Math.min(22, Math.max(15, n)); savePrefs(); keepPlace(firstVisibleCard(), () => { root.style.setProperty("--fs", fsValue()); }); root.querySelectorAll("[data-pref-range]").forEach((r) => { r.value = set.prefs.fontSize; }); };
    const syncDisplay = () => {
      applyRootPrefs(root, set.paper);
      root.querySelectorAll("[data-pref-theme]").forEach((b) => b.classList.toggle("on", b.dataset.prefTheme === (set.prefs.theme || "light")));
      root.querySelectorAll("[data-pref-family]").forEach((b) => b.classList.toggle("on", b.dataset.prefFamily === currentFont(set.paper)));
    };
    root.oninput = (e) => {
      const laSeek = e.target.closest("[data-la-seek]");
      if (laSeek) { seekListening(Number(laSeek.value)); return; }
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
    };
    root.onkeydown = (e) => {
      if (e.key === "Enter" && e.target.matches("input[data-fill-q]") && !e.isComposing) {
        e.preventDefault();
        const all = [...root.querySelectorAll("input[data-fill-q]")], nx = all[all.indexOf(e.target) + 1];
        if (nx) { nx.focus({ preventScroll: true }); nx.scrollIntoView({ behavior: "smooth", block: "center" }); } else e.target.blur();
      }
      if (e.key === "Escape") { if (SC.open) closeScratchpad(); closeOverlays(); }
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
    root.ondblclick = (e) => { if (e.target.closest("[data-split-resizer]")) { set.prefs.splitRatio = 50; savePrefs(); root.style.removeProperty("--exam-split-left"); } };
  }

  // ==================== 悬浮演算草稿板 & 战报图导出 ====================
  const SC = { open: false, color: "#1456c8", width: 2.5, eraser: false, solid: false, strokesByPaper: new Map(), cur: null, el: null, cv: null, ctx: null };
  function scratchKey() { return (engineState.paper && engineState.paper.id) || "_"; }
  function scratchStrokes() {
    const k = scratchKey();
    if (!SC.strokesByPaper.has(k)) SC.strokesByPaper.set(k, []);
    return SC.strokesByPaper.get(k);
  }
  function redrawScratch() {
    if (!SC.cv || !SC.ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const w = window.innerWidth, h = window.innerHeight;
    if (SC.cv.width !== Math.round(w * dpr) || SC.cv.height !== Math.round(h * dpr)) {
      SC.cv.width = Math.round(w * dpr); SC.cv.height = Math.round(h * dpr);
      SC.cv.style.width = w + "px"; SC.cv.style.height = h + "px";
    }
    const ctx = SC.ctx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    scratchStrokes().forEach((st) => {
      if (!st.pts.length) return;
      ctx.save();
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.lineWidth = st.w;
      if (st.er) { ctx.globalCompositeOperation = "destination-out"; ctx.strokeStyle = "rgba(0,0,0,1)"; }
      else { ctx.globalCompositeOperation = "source-over"; ctx.strokeStyle = st.c; }
      ctx.beginPath();
      ctx.moveTo(st.pts[0][0], st.pts[0][1]);
      for (let i = 1; i < st.pts.length; i++) ctx.lineTo(st.pts[i][0], st.pts[i][1]);
      if (st.pts.length === 1) ctx.lineTo(st.pts[0][0] + 0.1, st.pts[0][1] + 0.1);
      ctx.stroke();
      ctx.restore();
    });
  }
  function closeScratchpad() {
    SC.open = false;
    if (SC.el) SC.el.classList.add("hidden");
  }
  function toggleScratchpad() {
    if (SC.open) { closeScratchpad(); return; }
    SC.open = true;
    const isDark = document.documentElement.dataset.theme === "dark";
    const inkColor = isDark ? "#f1f5f9" : "#1b2130";
    if (!SC.el) {
      const el = document.createElement("div");
      el.id = "qcScratch";
      el.className = "qc-scratch";
      el.innerHTML = `<canvas class="qc-sc-cv"></canvas>
        <div class="qc-sc-bar" role="toolbar" aria-label="草稿板工具栏">
          <button type="button" class="qc-sc-dot on" data-sc-c="#2563eb" style="--dc:#2563eb" aria-label="蓝笔" title="蓝笔"></button>
          <button type="button" class="qc-sc-dot" data-sc-c="${inkColor}" data-sc-ink="1" style="--dc:${inkColor}" aria-label="主色笔" title="主色笔"></button>
          <button type="button" class="qc-sc-dot" data-sc-c="#dc2626" style="--dc:#dc2626" aria-label="红笔" title="红笔"></button>
          <span class="qc-sc-sep"></span>
          <button type="button" class="qc-sc-btn on" data-sc-w="2.5">细</button>
          <button type="button" class="qc-sc-btn" data-sc-w="5">中</button>
          <button type="button" class="qc-sc-btn" data-sc-er>橡皮</button>
          <span class="qc-sc-sep"></span>
          <button type="button" class="qc-sc-btn" data-sc-bg>白底网格</button>
          <button type="button" class="qc-sc-btn" data-sc-undo>撤销</button>
          <button type="button" class="qc-sc-btn" data-sc-clr>清空</button>
          <button type="button" class="btn btn-primary btn-xs" data-sc-close>收起草稿</button>
        </div>`;
      document.body.appendChild(el);
      SC.el = el;
      SC.cv = el.querySelector("canvas");
      SC.ctx = SC.cv.getContext("2d");

      SC.cv.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        SC.cv.setPointerCapture(e.pointerId);
        SC.cur = { c: SC.color, w: SC.eraser ? 18 : SC.width, er: SC.eraser, pts: [[e.clientX, e.clientY]] };
        scratchStrokes().push(SC.cur);
        redrawScratch();
      });
      SC.cv.addEventListener("pointermove", (e) => {
        if (!SC.cur) return;
        SC.cur.pts.push([e.clientX, e.clientY]);
        redrawScratch();
      });
      const endStroke = () => { SC.cur = null; };
      SC.cv.addEventListener("pointerup", endStroke);
      SC.cv.addEventListener("pointercancel", endStroke);

      el.querySelector(".qc-sc-bar").addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        const d = b.dataset;
        if ("scC" in d) {
          SC.color = d.scC; SC.eraser = false;
          el.querySelectorAll("[data-sc-c]").forEach((x) => x.classList.toggle("on", x === b));
          el.querySelector("[data-sc-er]").classList.remove("on");
        } else if ("scW" in d) {
          SC.width = Number(d.scW) || 2.5; SC.eraser = false;
          el.querySelectorAll("[data-sc-w]").forEach((x) => x.classList.toggle("on", x === b));
          el.querySelector("[data-sc-er]").classList.remove("on");
        } else if ("scEr" in d) {
          SC.eraser = !SC.eraser;
          b.classList.toggle("on", SC.eraser);
        } else if ("scBg" in d) {
          SC.solid = !SC.solid;
          el.classList.toggle("is-solid", SC.solid);
          b.classList.toggle("on", SC.solid);
          b.textContent = SC.solid ? "透明叠画" : "白底网格";
        } else if ("scUndo" in d) {
          scratchStrokes().pop();
          redrawScratch();
        } else if ("scClr" in d) {
          scratchStrokes().length = 0;
          redrawScratch();
        } else if ("scClose" in d) {
          closeScratchpad();
        }
      });
      window.addEventListener("resize", () => { if (SC.open) redrawScratch(); });
    }
    const inkBtn = SC.el.querySelector("[data-sc-ink]");
    if (inkBtn) { inkBtn.dataset.scC = inkColor; inkBtn.style.setProperty("--dc", inkColor); }
    SC.el.classList.remove("hidden");
    SC.el.classList.toggle("is-solid", SC.solid);
    redrawScratch();
  }

  function exportCurrentReportPoster() {
    if (!window.QCShare || !engineState.paper) { UI.toast("战报模块未加载"); return; }
    const paper = engineState.paper;
    const stats = computePaperStats(paper, engineState.answers);
    const T = window.QCTopics;
    const rows = new Map();
    paper.sections.forEach((sec) => {
      if (sec.type === "writing") return;
      (sec.questions || []).forEach((q) => {
        const r = evaluateQuestion(sec, q, engineState.answers[qKey(sec.id, q.num)]);
        if (r.pending) return;
        const t = q._zjTopic || (T ? T.tagQuestion(paper, sec, q).t : getShortSectionTitle(sec.title));
        const x = rows.get(t) || rows.set(t, { t, n: 0, ok: 0 }).get(t);
        x.n++; if (r.correct) x.ok++;
      });
    });
    const list = [...rows.values()].sort((a, b) => a.ok / a.n - b.ok / b.n || b.n - a.n);
    const weak = list.filter((x) => x.ok < x.n).slice(0, 3);
    const usedMin = Math.max(1, Math.round(engineState.elapsedSec / 60));
    const streak = window.QCStudy ? window.QCStudy.computeCheckinStats().streak : 0;
    window.QCShare.openPosterModal({
      title: cleanPaperTitle(paper.title),
      subject: paper.subject,
      grade: paper.grade,
      accuracy: stats.accuracy,
      correct: stats.correct,
      gradable: stats.gradable,
      usedMin,
      streak,
      bars: list,
      weak
    });
  }

  // ==================== 打开 / 关闭试卷 ====================
  function enterPaper(paper, targetSecId, targetQNum, saved) {
    closeScratchpad();
    stopSpeech();
    stopTimerHandle();
    const S = engineState;
    S.paper = paper;
    S.activeSectionId = "all";
    S.answers = saved && saved.answers ? { ...saved.answers } : {};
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

  function hideVocabReturnPill() {
    const p = document.getElementById("vbReturnPill");
    if (p) p.remove();
  }
  function returnToVocabNow() {
    const ctx = engineState.vocabReturn ? Object.assign({}, engineState.vocabReturn) : null;
    engineState.vocabReturn = null;
    hideVocabReturnPill();
    if (getBridge().returnToVocab) getBridge().returnToVocab(ctx);
    else { closePaper(); if (window.QuanchengVocab && window.QuanchengVocab.openView) window.QuanchengVocab.openView(); }
  }
  function showVocabReturnPill(ctx) {
    hideVocabReturnPill();
    if (!ctx || !ctx.word) return;
    const pill = document.createElement("div");
    pill.id = "vbReturnPill";
    pill.className = "vb-ret-pill";
    pill.setAttribute("role", "region");
    pill.setAttribute("aria-label", "返回单词本");
    pill.innerHTML = `<span class="vb-rp-txt"><span class="hide-m">正在</span>溯源 <b>${escapeHTML(ctx.word)}</b><span class="hide-m"> 的真题出处</span></span>
      <button type="button" class="btn btn-primary btn-xs" data-vb-rp-go>${ctx.fromReview ? "← 返回继续背词" : "← 返回单词本该词"}</button>
      <button type="button" class="vb-rp-x" data-vb-rp-x aria-label="留在本卷" title="留在本卷做题">${ICO.x}</button>`;
    pill.addEventListener("click", (e) => {
      if (e.target.closest("[data-vb-rp-go]")) { returnToVocabNow(); return; }
      if (e.target.closest("[data-vb-rp-x]")) { engineState.vocabReturn = null; hideVocabReturnPill(); const b = document.querySelector("#examWorkspace .vb-bar-ret"); if (b) b.outerHTML = `<button type="button" class="x-ic" id="examBackBtn" aria-label="返回">${ICO.back}</button>`; }
    });
    document.body.appendChild(pill);
  }

  function closePaper(silent) {
    openTicket++;
    engineState.vocabReturn = null;
    hideVocabReturnPill();
    closeScratchpad();
    closeZoomModal();
    stopSpeech();
    stopListeningAudio();
    engineState.openTranscripts.clear();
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

  // 单词本“溯源至原卷”：打开试卷 → 自动展开逐句翻译/范文/解析 → 精确滚动并高亮原句与目标词 → 显示一键返回原词浮条
  function markTargetWordInEl(el, word) {
    if (!el || !word) return;
    try {
      const rawW = String(word).trim();
      if (!rawW) return;
      const toks = rawW.split(/\s+/).filter((t) => t.length >= 2);
      const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const pat = toks.length > 1
        ? new RegExp(`(${escRe(rawW)}|${toks.map((t) => escRe(t.length > 4 ? t.slice(0, -1) : t) + "[a-z']*").join("\\s+(?:\\w+\\s+){0,2}")})`, "gi")
        : new RegExp(`(?<![A-Za-z])(${escRe(rawW.length > 4 ? rawW.slice(0, -1) : rawW)}[A-Za-z'’]*)(?![A-Za-z])`, "gi");
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const nodes = [];
      let nd;
      while ((nd = walker.nextNode())) {
        if (nd.nodeValue && pat.test(nd.nodeValue)) { pat.lastIndex = 0; nodes.push(nd); }
        pat.lastIndex = 0;
      }
      nodes.slice(0, 3).forEach((tn) => {
        const span = document.createElement("span");
        span.innerHTML = escapeHTML(tn.nodeValue).replace(pat, '<mark class="vb-trace-word">$1</mark>');
        tn.parentNode.replaceChild(span, tn);
      });
    } catch (e) { /* ignore regex edge cases */ }
  }

  async function openPaperAt(paperId, secId, sentenceEn, opts) {
    const o = (opts && typeof opts === "object") ? opts : {};
    const retCtx = o.fromVocab ? { word: o.word || "", wordId: o.wordId || "", fromReview: Boolean(o.fromReview) } : null;
    if (!(await openPaper(paperId))) return;
    const paper = engineState.paper;
    if (!paper || paper.id !== paperId) return;
    engineState.vocabReturn = retCtx;
    const secIdx = (paper.sections || []).findIndex((x) => x.id === secId);
    const sec = secIdx >= 0 ? paper.sections[secIdx] : null;
    if (sec) {
      if (sec.type === "writing") engineState.openEssaySections.add(sec.id);
      else if (hasTranslation(sec)) engineState.transMode[sec.id] = "on";
      else if (sec.handout) engineState.peekedHandouts.add(sec.id);
      if (o.qNum) engineState.openQuestionKeys.add(qKey(sec.id, o.qNum));
    }
    renderExamWorkspace();
    if (retCtx) showVocabReturnPill(retCtx);

    const norm = (t) => String(t || "").replace(/[’‘ʼ]/g, "'").replace(/[“”]/g, '"').replace(/[—–]/g, "-").replace(/\s*-+\s*/g, "-").replace(/…|\.{3}/g, "").replace(/\s+/g, " ").trim().toLowerCase();
    const wordRe = o.word ? new RegExp(`(?<![a-z])${String(o.word).trim().toLowerCase().slice(0, Math.max(3, String(o.word).trim().length - 1)).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i") : null;

    const alignToTrace = (doMark) => {
      const secEl = document.getElementById(`sec_${secId}`) || document.querySelector("#examWorkspace .exam-section-card");
      if (!secEl) return;
      let target = null;
      const want = norm(sentenceEn).slice(0, 42);
      // 1) 优先在逐句翻译 .tr-sent 中精确匹配原句
      if (want) {
        target = Array.from(secEl.querySelectorAll(".tr-sent")).find((n) => {
          const en = n.querySelector(".tr-en");
          return en && norm(en.textContent).includes(want);
        }) || null;
      }
      // 2) 若带题号，定位到该题卡片
      if (!target && o.qNum) {
        target = document.getElementById(`qcard_${qKey(secId, o.qNum)}`);
      }
      // 3) 按目标词在逐句翻译中匹配
      if (!target && wordRe) {
        target = Array.from(secEl.querySelectorAll(".tr-sent")).find((n) => {
          const en = n.querySelector(".tr-en");
          return en && wordRe.test(norm(en.textContent));
        }) || null;
      }
      // 4) 回退到原文段落或题干
      if (!target && (want || wordRe)) {
        target = Array.from(secEl.querySelectorAll(".exam-passage p, .x-stem, .model-essay-body p")).find((n) => {
          const nt = norm(n.textContent);
          return (want && nt.includes(want.slice(0, 26))) || (wordRe && wordRe.test(nt));
        }) || null;
      }
      if (!target) target = secEl;

      if (doMark) {
        target.classList.add("vb-trace-hit");
        if (o.word) markTargetWordInEl(target.querySelector(".tr-en") || target, o.word);
      }

      // 精确两级定位：左文右题分栏时先将大题滚到视口顶部，再将左侧内部滚动栏居中到目标句；否则直接将目标句精确居中到主视口
      const splitLeft = target.closest(".exam-split-left");
      const splitScrollable = splitLeft && splitLeft.scrollHeight > splitLeft.clientHeight + 8 && getComputedStyle(splitLeft).overflowY !== "visible";
      if (splitScrollable) {
        const secTop = Math.max(0, secEl.getBoundingClientRect().top + window.scrollY - 68);
        window.scrollTo({ top: secTop, behavior: "instant" });
        const tRect = target.getBoundingClientRect();
        const lRect = splitLeft.getBoundingClientRect();
        const nextInner = Math.max(0, splitLeft.scrollTop + (tRect.top - lRect.top) - Math.round((splitLeft.clientHeight - Math.min(tRect.height, splitLeft.clientHeight * 0.6)) / 2));
        splitLeft.scrollTop = nextInner;
      } else {
        const tRect = target.getBoundingClientRect();
        const topY = Math.max(0, tRect.top + window.scrollY - Math.round((window.innerHeight - Math.min(tRect.height, window.innerHeight * 0.55)) / 2));
        window.scrollTo({ top: topY, behavior: "instant" });
      }
    };

    requestAnimationFrame(() => {
      alignToTrace(true);
      setTimeout(() => alignToTrace(false), 180);
      setTimeout(() => alignToTrace(false), 420);
    });
  }

  // ==================== 下载试卷 ====================
  function openExportModal(paperId) {
    const isObj = paperId && typeof paperId === "object" && Array.isArray(paperId.sections);
    const paper = isObj ? paperId : (window.QCData.get(paperId) || engineState.paper);
    if (!paper) return;
    engineState.exportPaperId = paper.id;
    engineState.exportPaperObj = isObj ? paper : null;
    const modal = document.getElementById("exportModal");
    const sub = document.getElementById("exportModalSubtitle");
    const wrongBtn = document.getElementById("exportWrongBtn");
    if (sub) sub.textContent = cleanPaperTitle(paper.title);
    if (wrongBtn) {
      const prog = isObj ? null : loadPaperProgress(paper.id);
      wrongBtn.classList.toggle("hidden", !(prog && prog.submitted && prog.correctCount < (prog.gradableCount === undefined ? prog.totalCount : prog.gradableCount)));
    }
    modal.classList.remove("hidden");
    const first = modal.querySelector("[data-export-mode]"); if (first) first.focus({ preventScroll: true });
  }

  function closeExportModal() {
    const modal = document.getElementById("exportModal");
    if (modal) modal.classList.add("hidden");
  }

  // ==================== 下载 Word（真正的 .docx，由 qc-docx.js 打包） ====================
  let docxLoading = null;
  function loadDocx() {
    if (!docxLoading) docxLoading = new Promise((ok, no) => { const s = document.createElement("script"); s.src = "qc-docx.js?v=6"; s.onload = ok; s.onerror = () => { docxLoading = null; no(new Error("docx load failed")); }; document.head.append(s); });
    return Promise.all([docxLoading, loadKatex()]);
  }
  const docPic = (id, w) => {
    const h = String((id && getIllustrationSVG(id)) || "").trim();
    if (/^<div/.test(h)) { const d = document.createElement("template"); d.innerHTML = h; return [...d.content.querySelectorAll("img, svg")].map((m) => `<span class="pic" data-w="${Math.round(w / Math.min(3, d.content.querySelectorAll("img").length || 1) * (figRatio(m.outerHTML) > 2.5 ? 2 : 1))}">${m.outerHTML}</span>`).join(" "); }
    return h ? `<span class="pic" data-w="${Math.min(w, figWidth(h, w))}">${h}</span>` : "";
  };
  const docPicP = (id, w, keep) => { const h = docPic(id, w); return h ? `<p data-jc="center"${keep ? ' data-keep="1"' : ""}>${h}</p>` : ""; };
  // 配图宽度：跟着图本身的比例走，长图占满一行，方图小一些
  const docPicW = (id, wide) => { const r = figRatio(getIllustrationSVG(id) || ""); return wide || r >= 2.6 ? 560 : r >= 1.75 ? 400 : r >= 1 ? 270 : 190; };
  const arr1 = (v) => (Array.isArray(v) ? v : v ? [v] : []).filter(Boolean);

  function docOptions(sec, q, optVis, zh) {
    const opts = q.options || [];
    if (!opts.length || sec.type === "gap75") return "";
    if (optVis && opts.some((o) => optVis[getOptionLetter(o)])) {
      const n = opts.length > 2 ? 2 : opts.length, one = (o) => { const l = getOptionLetter(o); return `<td><p data-jc="center"><b>${escapeHTML(l)}</b></p>${docPicP(optVis[l], 230) || `<p>${renderRichText(getOptionBody(o))}</p>`}</td>`; };
      return `<table>${Array.from({ length: Math.ceil(opts.length / n) }, (_, i) => `<tr>${opts.slice(i * n, i * n + n).map(one).join("")}</tr>`).join("")}</table>`;
    }
    const c = zh ? optCols(opts.map((o) => { const l = getOptionLetter(o); return `${l}. ${getOptionBody(o)} ${zh[l] || ""}${zh[l] || ""}`; })) : optCols(opts);
    return `<div class="opts" data-cols="${c === 3 ? 3 : c}">${opts.map((o) => { const l = getOptionLetter(o), b = getOptionBody(o); return `<p>${escapeHTML(l)}. ${renderRichText(b)}${zh && zh[l] ? `　<span class="dim">${renderRichText(zh[l])}</span>` : ""}</p>`; }).join("")}</div>`;
  }

  // 答案和精讲直接用网页那一份，Word 里只换排版，内容不会比网页少
  function docAnswer(sec, q, extra) {
    return renderAnswerPanel(sec, q, `__doc_${sec.id}_${q.num}`, { self: false, pending: true }).replace('<div class="x-ana">', `<div class="x-ana">${extra || ""}`);
  }
  const docMine = (k, v, n) => `<div class="x-step is-trap"><b class="x-lab">${k}</b><div><p>${escapeHTML(v || "未作答")}${n ? `<span class="dim">（${n}）</span>` : ""}</p></div></div>`;

  // 英语：Word 的原文里也标出每题的依据句（底色 + 题号）和段号
  // Word 里的语文：讲解引到的原文在文章里标成浅黄色，前面的小数字是题号
  function docQuotes(sec, k, h) {
    const D = new DOMParser().parseFromString(`<body>${h}</body>`, "text/html"), el = D.querySelector(".passage"); if (!el) return h;
    const secs = engineState.paper.sections, by = new Map(), S = window.QCCn.textMap(el).S;
    for (let j = k; j < secs.length && (j === k || !secs[j].passage); j++) arr1(secs[j].questions).forEach((q) => { if (!q.solution) return; const a = D.createElement("div"); a.innerHTML = renderMathSolutionHTML(q); window.QCCn.link(a, [{ id: sec.id, S }]).forEach((x) => { const o = by.get(x.key); if (o) { if (!o.nums.includes(q.num)) o.nums.push(q.num); } else by.set(x.key, { ...x, nums: [q.num] }); }); });
    if (!by.size) return h;
    window.QCCn.paint(el, [...by.values()]);
    el.querySelectorAll("mark.cn-m").forEach((m) => { m.className = "en-m"; }); el.querySelectorAll(".cn-n").forEach((s) => { s.className = "ev-n"; });
    el.insertAdjacentHTML("beforebegin", '<p class="note">浅黄色的词句是精讲里引到的原文，前面的小数字是题号。</p>');
    return D.body.innerHTML;
  }
  function docEvidence(sec, h) {
    const D = new DOMParser().parseFromString(`<body>${h}</body>`, "text/html"), el = D.querySelector(".passage"); if (!el) return h;
    const want = new Map(); if (!/完形/.test(sec.title || "")) arr1(sec.questions).forEach((q) => { if (q.analysis) window.QCEn.used(sec, q).forEach((i) => { if (!want.has(i)) want.set(i, new Set()); want.get(i).add(q.num); }); });
    window.QCEn.paint(el, sec, want);
    el.querySelectorAll(".pn").forEach((x) => { x.className = "dim"; x.textContent += " "; });
    el.querySelectorAll("mark.en-m[data-n]").forEach((m) => { const s = D.createElement("span"); s.className = "ev-n"; s.textContent = m.dataset.n; m.before(s); });
    if (want.size) el.insertAdjacentHTML("beforebegin", '<p class="note">浅黄色的句子是答题依据，前面的小数字是题号。</p>');
    return D.body.innerHTML;
  }
  function docSection(paper, sec, mode, answersMap, ctx) {
    const isFull = mode === "full", isWrong = mode === "wrong", blank = mode === "blank";
    let qs = sec.questions || [];
    if (isWrong) {
      if (sec.type === "writing") return "";
      qs = qs.filter((q) => { const r = evaluateQuestion(sec, q, (answersMap || {})[qKey(sec.id, q.num)], ctx); return !r.pending && !r.correct; });
      if (!qs.length) return "";
    }
    const cn = paper.subject === "语文", sv = getSectionVisualId(paper, sec);
    let h = `<h2>${escapeHTML((!isFull && sec.plainTitle) || sec.title)}</h2>${sec.instruction ? `<p class="inst">${renderRichText(sec.instruction)}</p>` : ""}${docPicP(sv, 600)}`;
    if (sec.passage) h += `<div class="passage ${cn ? "kai" : ""}">${renderRichText(isFull ? sec.passage : window.QCCore.plainPassage(sec)).replace(/_{2,}(\d+)_{2,}/g, " <u>　$1　</u> ").replace(/(^|[\s>])(\d+)\.\s*_{3,}/g, "$1 <u>　$2　</u> ").replace(/\((\d+)\)\s*_{3,}/g, " <u>　$1　</u> ")}</div>`;
    if (sec.optionBank && sec.optionBank.length) h += `<div class="opt-bank">${sec.optionBank.map((o) => `<p>${renderRichText(o)}</p>`).join("")}</div>`;
    if (sec.type === "writing") {
      if (blank) h += cn ? '<div class="grid" data-rows="38"></div>' : '<p class="wline"></p>'.repeat(14);
      else {
        const e = sec.essay;
        if (e) h += `<h3>参考范文　${escapeHTML(e.title)}</h3>${e.paras.map(([t, n]) => `<p class="essay">　　${renderRichText(t)}</p>${n ? `<div class="x-ana"><div class="x-step"><b class="x-lab">点评</b><div><p>${renderRichText(n)}</p></div></div></div>` : ""}`).join("")}`;
        else if (sec.modelEssay) h += `<h3>参考范文</h3><p class="${cn ? "essay" : ""}">${renderRichText(sec.modelEssay)}</p>`;
        const g = isCnGuide(sec) ? renderCnGuideHTML(sec) : renderWritingGuideHTML(sec);
        if (g) h += `<h3>${cn ? "这篇作文怎么写" : "写作思路"}</h3><div class="guide-box">${g}</div>`;
      }
    } else h += qs.map((q) => {
      const v = getQuestionVisualId(paper, sec, q), pic = v && getIllustrationSVG(v), wide = q.wideVisual;
      const hasOpt = (q.options || []).length > 0, zhIn = isFull && paper.subject === "英语" && !(q.enx && hasOpt); // 选择题的精讲里已经有题目和选项的中文，不重复印
      let o = `<p class="q-stem"${pic || hasOpt ? ' data-keep="1"' : ""}><b>${escapeHTML(q.num)}.</b> ${(blank ? renderRichText : (x) => kStem(q, x))(pic ? stripPictureSpoiler(q.stem) : q.stem)}</p>${zhIn && q.stemZh ? `<p class="trans-zh"${pic || hasOpt ? ' data-keep="1"' : ""}>${renderRichText(q.stemZh).replace(/_{3,}/g, "______")}</p>` : ""}${pic ? docPicP(v, docPicW(v, wide), hasOpt) : ""}${docOptions(sec, q, getOptionVisualMap(paper, sec, q), zhIn && q.optionsZh)}`;
      if (blank && !(q.options || []).length && !/_{3,}|＿{2,}/.test(String(q.stem))) { const n = onlyDraw(q) ? 6 : q.mode === "draw" || q.mode === "self" || String(q.answer || "").length > 40 ? 6 : 1; o += (cn ? '<p class="wline"></p>' : '<p class="blank"></p>').repeat(n); }
      if (!blank) o += docAnswer(sec, q, isWrong ? docMine("你的作答", (answersMap || {})[qKey(sec.id, q.num)]) : "");
      return o;
    }).join("");
    if (isFull && sec.passage && window.QCEn && paper.subject === "英语") h = docEvidence(sec, h);
    if (isFull && sec.passage && window.QCCn && paper.subject === "语文" && sec.type !== "writing") h = docQuotes(sec, paper.sections.indexOf(sec), h);
    const tr = isFull ? arr1(sec.translation).filter((t) => t && t.en) : [];
    if (tr.length) h += `<h3>逐句翻译${tr.some((t) => arr1(t.grammar).length) ? "和语法点" : ""}</h3><div class="trans-doc-box">${tr.map((it) => { const L = wordLines(it); return `<p>${lineCls(L.en).replace(/<span class="tr-fill-num">(\d+)<\/span>/g, "($1) ").replace(/<span class="tr-fill">/g, "<u>").replace(/<\/span>/g, "</u>")}</p>${it.zh ? `<p class="trans-zh">${lineCls(L.zh)}</p>` : ""}${arr1(it.words).length ? `<p class="trans-words">${it.words.map((w, k) => `<u class="l${(k % 6) + 1}">${escapeHTML(w.w)}</u>${w.pos ? ` ${escapeHTML(w.pos)}` : ""} ${escapeHTML(w.zh || "")}`).join("；")}</p>` : ""}${arr1(it.grammar).map((g) => `<p class="trans-gram"><b>${escapeHTML(g.g)}</b>　${escapeHTML(g.part || "")}${g.note ? `：${renderRichText(g.note)}` : ""}</p>`).join("")}`; }).join("")}</div>`;
    const k = !blank && !sec.writingGuide && !qs.some((q) => q.solution) && !(paper.sections || []).some((x) => arr1(x.questions).some((q) => q.enx || q.sit)) && sec.handout;
    if (k) h += `<div class="handout-doc-box"><p class="handout-doc-title">本大题讲义　${escapeHTML(k.title)}</p>${arr1(k.corePoints).map((x) => `<p>· ${renderRichText(x)}</p>`).join("")}${arr1(k.vocabulary).length ? `<p><b>词块</b>　${k.vocabulary.map(escapeHTML).join("；")}</p>` : ""}${k.tips ? `<p><b>技巧</b>　${renderRichText(k.tips)}</p>` : ""}</div>`;
    return h;
  }

  const docKind = (paper, mode) => (mode === "blank" ? "原卷" : mode === "wrong" ? "错题" : (paper.sections || []).some((s) => (s.questions || []).some((q) => q.solution || q.enx)) ? "原题＋精讲" : "原题＋答案解析");
  function docPaper(paper, mode, answersMap, marks) {
    const blank = mode === "blank", secs = paper.sections || [], roman = secs.map((s, i) => (String(s.title || "").match(/^([一二三四五六七八九十]+)[、.]/) || [0, String(i + 1)])[1]);
    const uniq = roman.filter((x, i) => roman.indexOf(x) === i), info = [paper.duration ? `考试时间 ${paper.duration} 分钟` : "", paper.totalScore ? `满分 ${paper.totalScore} 分` : ""].filter(Boolean).join("　");
    const pv = getPaperProvenance(paper), line = [...new Set([pv.district, paper.year ? `${paper.year} 年` : "", paper.grade, paper.subject, pv.examType].filter(Boolean))].join("　·　");
    return `<h1>${escapeHTML(cleanPaperTitle(paper.title))}</h1><p class="sub-meta">${escapeHTML(line)}</p>${info ? `<p class="sub-meta">${info}</p>` : ""}${blank ? "" : `<p class="doc-tag">${docKind(paper, mode)}</p>`}${blank ? `<p class="student-line">学校 ______________　班级 __________　姓名 ______________　考号 ______________</p>${uniq.length > 1 && uniq.length <= 9 ? `<table class="score-tbl"><tr><th>题号</th>${uniq.map((r) => `<th>${escapeHTML(r)}</th>`).join("")}<th>总分</th></tr><tr><td>得分</td>${uniq.map(() => "<td></td>").join("")}<td></td></tr></table>` : ""}` : ""}${secs.map((s) => docSection(paper, s, mode, answersMap, { paper, marks: marks || {} })).join("")}<p class="footer-note">泉城题库　brainoralgorithm.github.io/TutorialWebsite</p>`;
  }

  // 用到的公式、斜体写法都跟着这套试卷的学科走
  function asPaper(paper, f) { const keep = engineState.paper; engineState.paper = paper; try { return f(); } finally { engineState.paper = keep; } }

  async function downloadPaperWord(paperOrId, mode) {
    const isObj = paperOrId && typeof paperOrId === "object" && Array.isArray(paperOrId.sections);
    const pid = typeof paperOrId === "string" ? paperOrId : paperOrId && paperOrId.id;
    UI.toast("正在生成 Word，请稍等");
    let paper = isObj ? paperOrId : (engineState.paper && engineState.paper.id === pid ? engineState.paper : null);
    try { if (!paper) paper = await window.QCData.load(pid); await loadDocx(); } catch { UI.toast("没有加载出来，请检查网络后再试"); return; }
    const cur = !isObj && engineState.paper && engineState.paper.id === paper.id, saved = (cur || isObj) ? null : loadPaperProgress(paper.id);
    const html = asPaper(paper, () => docPaper(paper, mode, cur ? engineState.answers : (saved && saved.answers) || {}, cur ? engineState.selfMarks : (saved && saved.selfMarks) || {}));
    const kind = docKind(paper, mode);
    try { await window.QCDocx.save(html, cleanPaperTitle(paper.title), kind); } catch { UI.toast("Word 没有生成出来，请再试一次"); return; }
    closeExportModal();
    UI.toast(`已下载：${paper.shortTitle || paper.title}（${kind}）`);
  }

  async function downloadWrongBookWord(items) {
    const src = Array.isArray(items) && items.length ? items : getWrongBook(), kinds = [...new Set(src.map((x) => x.subject || "其他"))], list = kinds.flatMap((s) => src.filter((x) => (x.subject || "其他") === s)); // 同一学科排在一起
    if (!list.length) { UI.toast("错题本还是空的"); return; }
    UI.toast("正在生成 Word，请稍等");
    const papers = {};
    await Promise.all([...new Set(list.map((it) => it.paperId))].map((id) => window.QCData.load(id).then((p) => { papers[id] = p; }).catch(() => null)));   // 配图和最新解析都在各自的试卷里
    try { await loadDocx(); } catch { UI.toast("没有加载出来，请检查网络后再试"); return; }
    const html = `<h1>错题本</h1><p class="sub-meta">共 ${list.length} 题${kinds.length > 1 ? "　" + kinds.map((s) => `${s} ${list.filter((x) => (x.subject || "其他") === s).length} 题`).join("　") : ""}</p>${list.map((it, i) => {
      const head = kinds.length > 1 && (!i || (list[i - 1].subject || "其他") !== (it.subject || "其他")) ? `<h2>${escapeHTML(it.subject || "其他")}</h2>` : "";
      const p = papers[it.paperId], sec = p && (p.sections || []).find((s) => s.id === it.secId || s.title === it.secTitle && (s.questions || []).some((q) => String(q.num) === String(it.qNum))), q = sec && (sec.questions || []).find((x) => String(x.num) === String(it.qNum));
      const S = sec || { type: it.secType }, Q = q || { num: it.qNum, stem: it.stem, options: it.options, answer: it.answer, analysis: it.analysis, keyPoint: it.keyPoint };
      return head + asPaper(p || engineState.paper || { subject: "", sections: [] }, () => `<p class="q-stem" data-keep="1"><b>${i + 1}.</b> <span class="dim">${escapeHTML(it.paperTitle)}　第 ${escapeHTML(it.qNum)} 题</span></p><p data-keep="1">${renderRichText(it.visualId ? stripPictureSpoiler(Q.stem) : Q.stem)}</p>${docPicP(it.visualId, it.visualId ? docPicW(it.visualId) : 260)}${docOptions(S, Q, it.optionVisuals)}${docAnswer(S, Q, docMine("上次作答", it.userWrongAnswer, `错过 ${it.wrongCount || 1} 次`))}`);
    }).join("")}<p class="footer-note">泉城题库　brainoralgorithm.github.io/TutorialWebsite</p>`;
    try { await window.QCDocx.save(html, `错题本（${list.length} 题）`); } catch { UI.toast("Word 没有生成出来，请再试一次"); return; }
    UI.toast(`已下载错题本，共 ${list.length} 题`);
  }

  async function downloadFavQuestionsWord(items) {
    const src = Array.isArray(items) && items.length ? items : getFavQuestions(), kinds = [...new Set(src.map((x) => x.subject || "其他"))], list = kinds.flatMap((s) => src.filter((x) => (x.subject || "其他") === s));
    if (!list.length) { UI.toast("收藏题库还是空的"); return; }
    UI.toast("正在生成 Word，请稍等");
    const papers = {};
    await Promise.all([...new Set(list.map((it) => it.paperId))].map((id) => window.QCData.load(id).then((p) => { papers[id] = p; }).catch(() => null)));
    try { await loadDocx(); } catch { UI.toast("没有加载出来，请检查网络后再试"); return; }
    const html = `<h1>收藏好题本</h1><p class="sub-meta">共 ${list.length} 题${kinds.length > 1 ? "　" + kinds.map((s) => `${s} ${list.filter((x) => (x.subject || "其他") === s).length} 题`).join("　") : ""}</p>${list.map((it, i) => {
      const head = kinds.length > 1 && (!i || (list[i - 1].subject || "其他") !== (it.subject || "其他")) ? `<h2>${escapeHTML(it.subject || "其他")}</h2>` : "";
      const p = papers[it.paperId], sec = p && (p.sections || []).find((s) => s.id === it.secId || s.title === it.secTitle && (s.questions || []).some((q) => String(q.num) === String(it.qNum))), q = sec && (sec.questions || []).find((x) => String(x.num) === String(it.qNum));
      const S = sec || { type: it.secType }, Q = q || { num: it.qNum, stem: it.stem, options: it.options, answer: it.answer, analysis: it.analysis, keyPoint: it.keyPoint };
      const noteRow = it.note ? `<div class="x-step"><b class="x-lab">我的笔记</b><div><p>${escapeHTML(it.note)}</p></div></div>` : "";
      return head + asPaper(p || engineState.paper || { subject: it.subject || "", sections: [] }, () => `<p class="q-stem" data-keep="1"><b>${i + 1}.</b> <span class="dim">${escapeHTML(it.paperTitle)}　第 ${escapeHTML(it.qNum)} 题</span></p><p data-keep="1">${renderRichText(it.visualId ? stripPictureSpoiler(Q.stem) : Q.stem)}</p>${docPicP(it.visualId, it.visualId ? docPicW(it.visualId) : 260)}${docOptions(S, Q, it.optionVisuals)}${docAnswer(S, Q, noteRow)}`);
    }).join("")}<p class="footer-note">泉城题库　brainoralgorithm.github.io/TutorialWebsite</p>`;
    try { await window.QCDocx.save(html, `收藏好题本（${list.length} 题）`); } catch { UI.toast("Word 没有生成出来，请再试一次"); return; }
    UI.toast(`已下载收藏好题本，共 ${list.length} 题`);
  }

  // ==================== 下载弹窗 ====================
  document.addEventListener("click", (e) => {
    if (!e.target || !e.target.closest) return;
    if (e.target.closest("#closeExportModal") || e.target.id === "exportModal") closeExportModal();
    const b = e.target.closest("[data-export-mode]");
    if (b) { const obj = engineState.exportPaperObj; engineState.exportPaperObj = null; closeExportModal(); downloadPaperWord(obj || engineState.exportPaperId || engineState.paper, b.dataset.exportMode); }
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
    renderAnswerFor, typesetMath,
    getPaperProvenance, openPaper, openVirtual, closePaper, refreshIfOpen, getCurrentPaper, openPaperAt,
    downloadPaperWord, downloadWrongBookWord, downloadFavQuestionsWord, loadDocx, loadKatex, wordHTML: (paper, mode) => asPaper(paper, () => docPaper(paper, mode, {}, {})), openExportModal, getPaperMetaCounts, loadPaperProgress,
    getWrongBook, saveWrongBook, removeWrongItem, clearWrongBook, isIdInWrongBook, addWrongFromSnapshot,
    getFavQuestions, saveFavQuestions, removeFavQuestion, updateFavQuestionNote, clearFavQuestions, isIdFavQuestion,
    getHistoryLog, saveHistoryLog, appendHistoryLog,
    getIllustrationSVG, openZoomModal,
    renderRichText, cleanPaperTitle, ICO,
    getPrefs: () => engineState.prefs,
    setPref: (k, v) => { engineState.prefs[k] = v; savePrefs(); document.documentElement.dataset.theme = engineState.prefs.theme || "light"; }
  };
})();
