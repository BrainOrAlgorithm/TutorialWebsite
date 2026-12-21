/**
 * 泉城题库 2.0 旗舰引擎 · Exam Studio Pro
 * 功能：桌面端左文右题分栏阅读 + 实时答题卡侧栏 + 专注计时器 + 护眼纸质/暗夜主题 + 字号调节
 *       英文原文/范文听读 + 疑难标记 + 单大题即时核对 + 跨卷自动错题本 + 3模式印刷级 Word(.doc)导出（含2x高清PNG插图）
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
    splitRatio: 52,
    sheetCollapsed: false,
    theme: "light", // light | paper | dark
    fontSize: 17,
    fontFamily: "sans", // sans | serif | kai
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
    mobileSheetOpen: false,
    exportPaperId: null,
    zoomSpotlight: null,
    prefs: Object.assign({}, defaultPrefs, loadJSON(PREFS_KEY, {}))
  };

  function getBridge() {
    return window.QuanchengBridge || {
      getUser: () => null,
      openAuthModal: () => {},
      showToast: (msg) => console.log(msg),
      isPaperFav: () => false,
      toggleFavPaper: () => false,
      onExamClosed: () => {},
      onProgressChanged: () => {},
      onWrongBookChanged: () => {}
    };
  }

  function isLoggedIn() {
    return Boolean(getBridge().getUser());
  }

  function isSectionUnlocked(sectionIdx) {
    // 前两大题默认开放解析与名师讲义供立即体验；第3大题及以后手机号免费登录解锁
    return sectionIdx < 2 || isLoggedIn();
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
    let safe = escapeHTML(str);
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
    safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    // 将 Markdown 管道表格块原生渲染为出版级边框 HTML 表格
    if (safe.indexOf("|") !== -1) {
      const lines = safe.split("\n");
      const out = [];
      let i = 0;
      const isPipeRow = (ln) => /^\s*\|.+\|\s*$/.test(ln);
      const isSepRow = (ln) => /^\s*\|[\s:\-|]+\|\s*$/.test(ln) && /-/.test(ln);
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
          const ths = headers.map((h) => `<th style="border:1px solid #cbd5e1;background:#f8fafc;padding:6px 10px;text-align:center;font-weight:600;color:#0f172a;">${h}</th>`).join("");
          const trs = bodyRows.map((row) => `<tr>${row.map((c) => `<td style="border:1px solid #cbd5e1;padding:6px 10px;text-align:center;color:#1e293b;">${c}</td>`).join("")}</tr>`).join("");
          out.push(`<div class="qc-md-table-wrap" style="overflow-x:auto;margin:10px 0;"><table class="qc-md-table" style="border-collapse:collapse;width:auto;min-width:60%;max-width:100%;font-size:0.92em;background:#ffffff;border:1.5px solid #94a3b8;"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`);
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
    const s = String(str == null ? "" : str);
    return s.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/).map((part) => {
      if (/^\$\$[\s\S]+\$\$$/.test(part)) {
        const tex = part.slice(2, -2);
        return `<span class="mx mx-display" data-tex="${escapeHTML(tex)}">${escapeHTML(tex)}</span>`;
      }
      if (/^\$[^$]+\$$/.test(part)) {
        const tex = part.slice(1, -1);
        return `<span class="mx" data-tex="${escapeHTML(tex)}">${escapeHTML(tex)}</span>`;
      }
      return escapeHTML(part).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");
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
      });
    }).catch(() => {});
  }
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
    const T = renderMathText;
    const list = (arr) => (Array.isArray(arr) ? arr : []).filter(Boolean);
    const kn = list(s.knowledge).map((k) => `
      <li class="ms-kn"><span class="ms-kn-name">${T(k.name)}</span><span class="ms-kn-body">${T(k.content)}</span></li>`).join("");
    const figs = list(s.figures).map((f) => `
      <figure class="ms-fig">
        <div class="ms-fig-svg" data-zoom-sol data-zoom-title="第 ${escapeHTML(q.num)} 题解题图（可放大、拖动查看）" title="点击放大查看解题图">${sanitizeSolutionSvg(f.svg)}</div>
        ${list(f.legend).length ? `<ul class="ms-legend">${list(f.legend).map((l) => `
          <li><span class="ms-swatch ms-sw-${escapeHTML(l.style || "dash")}" style="--c:${escapeHTML(/^#[0-9a-f]{3,8}$/i.test(l.color || "") ? l.color : "#e11d48")}"></span><span>${T(l.label)}</span></li>`).join("")}
        </ul>` : ""}
        ${f.caption ? `<figcaption class="ms-fig-cap">${T(f.caption)}</figcaption>` : ""}
      </figure>`).join("");
    const opts = list(s.options).map((o) => `
      <li class="ms-opt ${o.correct ? "is-right" : "is-wrong"}">
        <span class="ms-opt-key">${escapeHTML(o.key)}</span>
        <span class="ms-opt-mark">${o.correct ? "✓ 正确" : "✗ 错误"}</span>
        <span class="ms-opt-why">${T(o.reason)}</span>
      </li>`).join("");
    const steps = list(s.steps).map((st, i) => `
      <li class="ms-step">
        <div class="ms-step-head"><span class="ms-step-no">${i + 1}</span><span class="ms-step-title">${T(st.title)}</span></div>
        <div class="ms-step-work">${list(st.work).map((w) => `<div class="ms-line">${T(w)}</div>`).join("")}</div>
        ${st.why ? `<div class="ms-step-why"><span class="ms-why-tag">为什么</span><span>${T(st.why)}</span></div>` : ""}
      </li>`).join("");
    const bullets = (arr) => `<ul class="ms-list">${list(arr).map((x) => `<li>${T(x)}</li>`).join("")}</ul>`;
    return `
      <div class="math-sol">
        ${s.stemIssue ? `<div class="ms-note ms-note-stem"><strong>题目说明：</strong>${T(s.stemIssue)}</div>` : ""}
        ${s.answerCheck === "official_wrong" && s.answerNote ? `<div class="ms-note ms-note-ans"><strong>答案勘误：</strong>${T(s.answerNote)}</div>` : ""}
        ${kn ? `<section class="ms-sec ms-sec-kn"><h5 class="ms-h"><span class="ms-h-ic">知</span>涉及知识点</h5><ol class="ms-kns">${kn}</ol></section>` : ""}
        ${s.idea ? `<section class="ms-sec ms-sec-idea"><h5 class="ms-h"><span class="ms-h-ic">思</span>解题思路</h5><p class="ms-p">${T(s.idea)}</p></section>` : ""}
        ${figs ? `<section class="ms-sec ms-sec-fig"><h5 class="ms-h"><span class="ms-h-ic">图</span>解题图（彩色为新添辅助线 / 标记）</h5>${figs}</section>` : ""}
        ${opts ? `<section class="ms-sec ms-sec-opts"><h5 class="ms-h"><span class="ms-h-ic">判</span>逐项判断</h5><ul class="ms-opts">${opts}</ul></section>` : ""}
        ${steps ? `<section class="ms-sec ms-sec-steps"><h5 class="ms-h"><span class="ms-h-ic">解</span>详细步骤</h5><ol class="ms-steps">${steps}</ol></section>` : ""}
        ${s.check ? `<section class="ms-sec ms-sec-check"><h5 class="ms-h"><span class="ms-h-ic">验</span>检验</h5><p class="ms-p">${T(s.check)}</p></section>` : ""}
        ${list(s.scoring).length ? `<section class="ms-sec ms-sec-score"><h5 class="ms-h"><span class="ms-h-ic">分</span>官方评分要点</h5>${bullets(s.scoring)}</section>` : ""}
        ${list(s.pitfalls).length ? `<section class="ms-sec ms-sec-pit"><h5 class="ms-h"><span class="ms-h-ic">!</span>易错点</h5>${bullets(s.pitfalls)}</section>` : ""}
        ${s.summary ? `<section class="ms-sec ms-sec-sum"><h5 class="ms-h"><span class="ms-h-ic">结</span>方法总结</h5><p class="ms-p">${T(s.summary)}</p></section>` : ""}
      </div>`;
  }

  function qKey(secId, num) {
    return `${secId}__${num}`;
  }

  function formatTimer(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  // ==================== 卷源出处档案 & 多格式套卷统一规范化引擎 ====================
  const PAPER_PROVENANCE_FALLBACK = {
    "jn-7-en-huaiyin-2026": { sourceOrg: "济南市槐荫区教研室", examDate: "2026年1月 · 七上期末统考", examType: "区统考期末" },
    "jn-7-en-tianqiao-2026": { sourceOrg: "济南市天桥区教研室", examDate: "2026年1月 · 七上期末统考", examType: "区统考期末" },
    "jn-7-en-tongkao-2026": { sourceOrg: "济南高新区教研室", examDate: "2026年1月 · 七上期末统考", examType: "区统考期末" },
    "jn-7-en-suyang-2026": { sourceOrg: "济南市章丘区教研室", examDate: "2026年1月 · 七上素养发展评估", examType: "区统考期末" },
    "jn-7-en-homework-2026": { sourceOrg: "济南市初中英语教研精选汇编", examDate: "2026年11月 · 七上专项作业精编", examType: "名校专项卷" },
    "jn-8-en-tianqiao-2026": { sourceOrg: "济南市天桥区教研室", examDate: "2026年1月 · 八上期末统考", examType: "区统考期末" },
    "jn-8-en-zhangqiu-2026": { sourceOrg: "济南市章丘区教研室", examDate: "2026年1月 · 八上期末统考", examType: "区统考期末" },
    "jn-8-en-tongkao-2026": { sourceOrg: "济南市东南片区联合教研组", examDate: "2026年1月 · 八上期末质量检测", examType: "片区统考期末" }
  };

  function getPaperProvenance(paper) {
    if (!paper) return { district: "济南市", sourceOrg: "济南教研真题", examDate: "", examType: "真题套卷", year: "2026" };
    const fb = PAPER_PROVENANCE_FALLBACK[paper.id] || {};
    const district = paper.district === "济南统考" ? "济南市统考" : (paper.district || "济南市统考");
    const year = String(paper.year || "2026");
    const sourceOrg = paper.sourceOrg || fb.sourceOrg || (district === "济南市统考" ? "济南市教育教学研究院" : `济南市${district}教研室`);
    const examDate = paper.examDate || fb.examDate || `${year}年 · ${paper.term || "学业检测"}`;
    const examType = paper.examType || fb.examType || (/中考/.test(paper.title || "") ? "中考真题" : /期中/.test(paper.term || paper.title || "") ? "期中真题" : /期末/.test(paper.term || paper.title || "") ? "期末真题" : "同步真题");
    return { district, sourceOrg, examDate, examType, year };
  }

  function normalizeAllPapers() {
    window.JINAN_PAPERS = window.JINAN_PAPERS || [];
    if (Array.isArray(window.JINAN_EXAMS) && window.JINAN_EXAMS.length) {
      const seenIds = new Set(window.JINAN_PAPERS.map((p) => p && p.id));
      window.JINAN_EXAMS.forEach((p) => {
        if (p && p.id && !seenIds.has(p.id)) {
          window.JINAN_PAPERS.push(p);
          seenIds.add(p.id);
        }
      });
    }

    window.JINAN_PAPERS.forEach((paper) => {
      if (!paper || paper._normalized) return;
      paper._normalized = true;

      if (paper.district === "济南统考") paper.district = "济南市统考";
      paper.year = String(paper.year || "2026");

      if (!paper.stage) {
        paper.stage = /^高/.test(paper.grade || "") ? "gaokao" : "zhongkao";
      }
      if (!paper.stageLabel) {
        paper.stageLabel = paper.stage === "gaokao" ? "济南高考 · 高中" : "济南中考 · 初中";
      }

      const prov = getPaperProvenance(paper);
      paper.district = prov.district;
      paper.sourceOrg = prov.sourceOrg;
      paper.examDate = prov.examDate;
      paper.examType = prov.examType;

      if (!paper.summary) {
        paper.summary = paper.sourceNote || "";
      }
      if (!paper.examTime) {
        if (paper.duration) {
          paper.examTime = `笔试 ${paper.duration} 分钟${paper.totalScore ? `（满分 ${paper.totalScore} 分）` : ""}`;
        } else if (paper.totalScore) {
          paper.examTime = `笔试满分 ${paper.totalScore} 分`;
        } else {
          paper.examTime = "标准笔试时间";
        }
      }
      if (!paper.shortTitle) {
        paper.shortTitle = `${paper.year}${paper.district}${paper.grade}${paper.subject}`;
      }

      (paper.sections || []).forEach((sec) => {
        if (!sec) return;
        if (sec.type === "sentence" || sec.type === "short" || sec.type === "blank") sec.type = "fill";
        else if (sec.type === "multi") sec.type = "multi_mcq";
        else if (sec.type === "seven_five" || sec.type === "gapfill") sec.type = "gap75";
        else if (sec.type === "essay") sec.type = "writing";
        else if (sec.type === "mcq" && (/完形/.test(sec.title || "") || /cloze/i.test(sec.id || ""))) {
          sec.type = "cloze";
        }

        if (!sec.instruction && sec.subtitle) {
          sec.instruction = sec.subtitle;
        }
        if (!sec.visualId && sec.passageVisual) {
          sec.visualId = sec.passageVisual;
        }

        if (Array.isArray(sec.passage)) {
          const joined = sec.passage.filter((p) => p !== null && p !== undefined && String(p).trim() !== "").join("\n\n");
          if (sec.passageTitle && joined && !joined.startsWith(sec.passageTitle) && !joined.startsWith(`**${sec.passageTitle}**`)) {
            sec.passage = `**${sec.passageTitle}**\n\n${joined}`;
          } else {
            sec.passage = joined;
          }
        }

        if (!sec.optionBank && Array.isArray(sec.sharedOptions) && sec.sharedOptions.length > 0) {
          sec.optionBank = sec.sharedOptions.map((o) => {
            if (typeof o === "string") return o;
            return `${o.key}. ${o.text || ""}`.trim();
          });
        }

        const qList = sec.questions || [];
        if (sec.type === "writing" && qList.length > 0) {
          const q0 = qList[0];
          if (!sec.passage && q0.stem) sec.passage = q0.stem;
          if (!sec.modelEssay) sec.modelEssay = q0.sampleAnswer || q0.answer || "";
          if (!sec.visualId && (q0.visual || q0.imageId)) sec.visualId = q0.visual || q0.imageId;
          if (!sec.handout && (q0.handout || q0.analysis || q0.knowledgePoint)) {
            const corePts = [];
            if (q0.analysis) corePts.push(q0.analysis);
            if (q0.handout && q0.handout.core && q0.handout.core !== q0.analysis) corePts.push(q0.handout.core);
            const trapText = q0.handout && q0.handout.trap && !/^无[。.]?$/.test(String(q0.handout.trap).trim()) ? q0.handout.trap : "";
            sec.handout = {
              title: `${q0.knowledgePoint || getShortSectionTitle(sec.title)} · 写作名师讲义`,
              corePoints: corePts,
              vocabulary: (q0.handout && Array.isArray(q0.handout.vocab)) ? q0.handout.vocab : [],
              tips: trapText
            };
          }
          return;
        }

        const secCorePoints = [];
        const secVocabSet = new Set();
        const secTraps = [];

        qList.forEach((q) => {
          if (!q) return;
          if (q.num === undefined || q.num === null || q.num === "") {
            q.num = q.id;
          }
          if (!q.imageId && q.visual) {
            q.imageId = q.visual;
          }
          if (!q.keyPoint && q.knowledgePoint) {
            q.keyPoint = q.knowledgePoint;
          }

          // 去除题干开头与题号徽章重复的编号（如 "21. "）
          if (typeof q.stem === "string" && q.num !== undefined && q.num !== null) {
            const escNum = String(q.num).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            const stripped = q.stem.replace(new RegExp(`^\\s*${escNum}\\s*[.、．:：]\\s*`), "").trim();
            if (stripped) {
              q.stem = stripped;
            } else if (/^\s*\d+\s*[.、．:：]?\s*$/.test(q.stem)) {
              q.stem = sec.type === "gap75"
                ? `请选择填入第 ${q.num} 空的最佳选项：`
                : sec.type === "cloze"
                ? `请选择填入第 ${q.num} 空的最佳词汇：`
                : `请完成第 ${q.num} 题：`;
            }
          }

          // 合并 accept 同义答案数组至 "|" 分隔字符串
          if (Array.isArray(q.accept) && q.accept.length > 0) {
            const merged = [];
            const seen = new Set();
            const pushAns = (s) => {
              const t = String(s || "").trim();
              if (t && !seen.has(t)) {
                seen.add(t);
                merged.push(t);
              }
            };
            String(q.answer || "").split("|").forEach(pushAns);
            q.accept.forEach(pushAns);
            q.answer = merged.join("|");
          }

          // 规范化对象选项 [{ key, text, visual }] -> "A. text" 并保留 _optionVisuals
          if (Array.isArray(q.options) && q.options.some((o) => o && typeof o === "object")) {
            const optVisuals = {};
            q.options = q.options.map((o) => {
              if (typeof o === "string") return o;
              const k = String(o.key || "").trim().toUpperCase();
              if (o.visual) optVisuals[k] = o.visual;
              return `${k}. ${o.text || ""}`.trim();
            });
            if (Object.keys(optVisuals).length > 0) {
              q._optionVisuals = optVisuals;
            }
          }

          // 还原选句 / 匹配题：按共享选项池长度生成精确字母按钮（5选5 / 6选5 / 7选5）
          if (sec.type === "gap75" && (!q.options || q.options.length === 0) && Array.isArray(sec.optionBank) && sec.optionBank.length > 0) {
            q.options = sec.optionBank.map((o) => getOptionLetter(o)).filter(Boolean);
          }

          // 汇集逐题 handout（core / trap / vocab）用于题下提示与大题讲义自动合成
          if (q.handout && typeof q.handout === "object") {
            const coreStr = String(q.handout.core || "").trim();
            const trapStr = String(q.handout.trap || "").trim();
            const validTrap = trapStr && !/^无[。.]?$/.test(trapStr);
            if (validTrap && q.keyPoint && !String(q.keyPoint).includes(trapStr)) {
              q.keyPoint = `${q.keyPoint} ｜ 避坑：${trapStr}`;
            } else if (validTrap && !q.keyPoint) {
              q.keyPoint = `避坑：${trapStr}`;
            }
            if (coreStr && secCorePoints.length < 7) {
              secCorePoints.push(`第${q.num}题 · ${coreStr}`);
            }
            if (validTrap && secTraps.length < 3) {
              secTraps.push(`第${q.num}题：${trapStr}`);
            }
            if (Array.isArray(q.handout.vocab)) {
              q.handout.vocab.forEach((v) => {
                const tv = String(v || "").trim();
                if (tv && secVocabSet.size < 16) secVocabSet.add(tv);
              });
            }
          }
        });

        // 若大题尚无独立 sec.handout，从逐题讲义自动聚合为规范名师讲义卡
        if (!sec.handout && (secCorePoints.length > 0 || secVocabSet.size > 0 || secTraps.length > 0)) {
          sec.handout = {
            title: `${getShortSectionTitle(sec.title)} · 核心考点与高频词块讲义`,
            corePoints: secCorePoints,
            vocabulary: Array.from(secVocabSet),
            tips: secTraps.join("；")
          };
        }
      });
    });
  }

  // ==================== 视觉配图 & 结构图映射 ====================
  function getSectionVisualId(paper, sec) {
    if (sec.visualId) return sec.visualId;
    if (sec.passageVisual) return sec.passageVisual;
    const map = window.JINAN_PAPER_VISUAL_MAP && window.JINAN_PAPER_VISUAL_MAP.sections;
    return map ? map[`${paper.id}::${sec.id}`] || "" : "";
  }

  function getQuestionVisualId(paper, sec, q) {
    if (q.imageId) return q.imageId;
    if (q.visual) return q.visual;
    const map = window.JINAN_PAPER_VISUAL_MAP && window.JINAN_PAPER_VISUAL_MAP.questions;
    return map ? map[`${paper.id}::${sec.id}::${q.num}`] || "" : "";
  }

  function getOptionVisualMap(paper, sec, q) {
    if (q && q._optionVisuals && Object.keys(q._optionVisuals).length > 0) return q._optionVisuals;
    const map = window.JINAN_PAPER_VISUAL_MAP && window.JINAN_PAPER_VISUAL_MAP.options;
    return map ? map[`${paper.id}::${sec.id}::${q.num}`] || null : null;
  }

  function getAnswerVisualId(paper, sec, q) {
    if (q.answerVisual) return q.answerVisual;
    const map = window.JINAN_PAPER_VISUAL_MAP && window.JINAN_PAPER_VISUAL_MAP.answers;
    return map ? map[`${paper.id}::${sec.id}::${q.num}`] || "" : "";
  }

  function getIllustrationSVG(id) {
    if (!id || !window.JINAN_ILLUSTRATIONS) return "";
    return window.JINAN_ILLUSTRATIONS[id] || "";
  }

  function stripPictureSpoiler(stem) {
    return String(stem || "").replace(/^【图片情景：[^】]+】\s*/u, "");
  }

  // ==================== 聚光灯 · 可拖拽悬浮对照看图引擎 ====================
  const zoomFloatState = {
    inited: false,
    scale: 1,
    baseWidth: 0
  };

  function updateZoomPctUI() {
    const pctBtn = document.getElementById("imgZoomPctBtn");
    if (pctBtn) pctBtn.textContent = `${Math.round(zoomFloatState.scale * 100)}%`;
  }

  window.__zoomStep = function (delta) {
    const body = document.getElementById("imgZoomBody");
    const el = body && body.firstElementChild;
    if (!el) return;
    if (delta === 0) {
      zoomFloatState.scale = 1;
      zoomFloatState.baseWidth = 0;
      body.classList.remove("is-zoomed");
      el.style.removeProperty("width");
      el.style.removeProperty("max-width");
      el.style.removeProperty("max-height");
      updateZoomPctUI();
      return;
    }
    if (!zoomFloatState.baseWidth) {
      const rect = el.getBoundingClientRect();
      zoomFloatState.baseWidth = Math.max(rect.width || 520, 260);
    }
    zoomFloatState.scale = Math.min(3, Math.max(0.5, +(zoomFloatState.scale + delta).toFixed(2)));
    body.classList.add("is-zoomed");
    el.style.setProperty("width", `${Math.round(zoomFloatState.baseWidth * zoomFloatState.scale)}px`, "important");
    el.style.setProperty("max-width", "none", "important");
    el.style.setProperty("max-height", "none", "important");
    updateZoomPctUI();
  };

  function clampFloatingPanel(panel) {
    if (!panel || panel.classList.contains("hidden")) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = panel.getBoundingClientRect();
    const minVisibleX = Math.min(160, rect.width);
    const minLeft = -(rect.width - minVisibleX);
    const maxLeft = vw - minVisibleX;
    const minTop = 8;
    const maxTop = Math.max(8, vh - 52);
    const nextLeft = Math.min(maxLeft, Math.max(minLeft, rect.left));
    const nextTop = Math.min(maxTop, Math.max(minTop, rect.top));
    panel.style.left = `${Math.round(nextLeft)}px`;
    panel.style.top = `${Math.round(nextTop)}px`;
  }

  function initFloatingZoomControls() {
    if (zoomFloatState.inited) return;
    const panel = document.getElementById("imgZoomModal");
    const header = document.getElementById("imgZoomDragHeader");
    const body = document.getElementById("imgZoomBody");
    const resizer = document.getElementById("imgZoomResizer");
    if (!panel || !header || !body) return;
    zoomFloatState.inited = true;

    const startPanelDrag = (e) => {
      if (e.button !== 0) return;
      if (e.target.closest("button")) return;
      e.preventDefault();
      const startX = e.clientX;
      const startY = e.clientY;
      const rect = panel.getBoundingClientRect();
      const origLeft = rect.left;
      const origTop = rect.top;
      panel.classList.add("is-dragging");
      document.body.classList.add("is-img-dragging");

      const onMove = (ev) => {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const curRect = panel.getBoundingClientRect();
        const minVisibleX = Math.min(160, curRect.width);
        const rawLeft = origLeft + (ev.clientX - startX);
        const rawTop = origTop + (ev.clientY - startY);
        const clampedLeft = Math.min(vw - minVisibleX, Math.max(-(curRect.width - minVisibleX), rawLeft));
        const clampedTop = Math.min(Math.max(8, vh - 52), Math.max(8, rawTop));
        panel.style.left = `${Math.round(clampedLeft)}px`;
        panel.style.top = `${Math.round(clampedTop)}px`;
      };

      const onUp = () => {
        panel.classList.remove("is-dragging");
        document.body.classList.remove("is-img-dragging");
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
      };

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    };

    header.addEventListener("pointerdown", startPanelDrag);

    // 未放大时按住图片本身亦可直接四周自由拖动浮窗；放大后拖动图片用于平移浏览细节
    body.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      if (!body.classList.contains("is-zoomed")) {
        startPanelDrag(e);
        return;
      }
      e.preventDefault();
      const startX = e.clientX;
      const startY = e.clientY;
      const startScrollL = body.scrollLeft;
      const startScrollT = body.scrollTop;
      body.classList.add("is-panning");
      const onMove = (ev) => {
        body.scrollLeft = startScrollL - (ev.clientX - startX);
        body.scrollTop = startScrollT - (ev.clientY - startY);
      };
      const onUp = () => {
        body.classList.remove("is-panning");
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    });

    // 右下角自由缩放浮窗宽高
    if (resizer) {
      resizer.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();
        const startX = e.clientX;
        const startY = e.clientY;
        const rect = panel.getBoundingClientRect();
        const bodyRect = body.getBoundingClientRect();
        const startW = rect.width;
        const startH = rect.height;
        panel.classList.add("is-resizing");

        const onMove = (ev) => {
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const nextW = Math.min(vw - 24, Math.max(320, Math.round(startW + (ev.clientX - startX))));
          const nextH = Math.min(vh - 24, Math.max(240, Math.round(startH + (ev.clientY - startY))));
          const bodyAvailH = Math.max(150, nextH - 84);
          panel.style.width = `${nextW}px`;
          panel.style.height = `${nextH}px`;
          body.style.maxHeight = "none";
          body.style.setProperty("--zoom-img-max-h", `${Math.max(140, bodyAvailH - 28)}px`);
          if (!body.classList.contains("is-zoomed")) {
            zoomFloatState.baseWidth = 0;
          }
        };

        const onUp = () => {
          panel.classList.remove("is-resizing");
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          window.removeEventListener("pointercancel", onUp);
        };

        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
        window.addEventListener("pointercancel", onUp);
      });
    }

    // 支持 Ctrl + 滚轮缩放图片
    body.addEventListener("wheel", (e) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      window.__zoomStep(e.deltaY < 0 ? 0.25 : -0.25);
    }, { passive: false });

    window.addEventListener("resize", () => clampFloatingPanel(panel));
  }

  function extractBaseQNum(qNumStr) {
    const m = String(qNumStr || "").trim().match(/^(\d+)/);
    return m ? m[1] : "";
  }

  function computeSpotlightTargets(triggerEl) {
    if (!triggerEl || !triggerEl.closest) return null;

    const qCard = triggerEl.closest(".exam-q-card[data-qcard-key]");
    if (qCard) {
      const fullKey = qCard.dataset.qcardKey || "";
      const sepIdx = fullKey.indexOf("__");
      const secId = sepIdx >= 0 ? fullKey.slice(0, sepIdx) : "";
      const qNum = sepIdx >= 0 ? fullKey.slice(sepIdx + 2) : "";
      const baseNum = extractBaseQNum(qNum);
      const keys = [fullKey];

      // 若属于含小题的综合大题（如 19(1)/19(2)/19(3)），自动将同一大题下全部关联小题一并清晰高亮
      const secEl = qCard.closest(".exam-section-card");
      if (secEl && baseNum) {
        const subRe = new RegExp(`^${baseNum}(?:\\s*[(\\[（①-⑩.\\-]|$)`);
        secEl.querySelectorAll(".exam-q-card[data-qcard-key]").forEach((card) => {
          const k = card.dataset.qcardKey || "";
          if (!k || keys.includes(k)) return;
          const idx = k.indexOf("__");
          const s = idx >= 0 ? k.slice(0, idx) : "";
          const n = idx >= 0 ? k.slice(idx + 2) : "";
          if (s === secId && subRe.test(String(n).trim())) {
            keys.push(k);
          }
        });
      }
      return { type: "qcards", keys, primaryKey: fullKey };
    }

    const secCard = triggerEl.closest(".exam-section-card[data-sec-id]");
    if (secCard) {
      return { type: "section", secId: secCard.dataset.secId };
    }

    const wbCard = triggerEl.closest(".wb-card");
    if (wbCard) {
      return { type: "element", el: wbCard };
    }

    const modalCard = triggerEl.closest("#questionModal .modal-card");
    if (modalCard) {
      return { type: "element", el: modalCard };
    }

    return null;
  }

  function applyZoomSpotlight() {
    document.querySelectorAll(".is-zoom-spotlight").forEach((el) => el.classList.remove("is-zoom-spotlight"));
    const modal = document.getElementById("imgZoomModal");
    const backdrop = document.getElementById("imgSpotlightBackdrop");
    if (!modal || modal.classList.contains("hidden")) {
      if (backdrop) backdrop.classList.add("hidden");
      document.body.classList.remove("img-spotlight-active");
      return null;
    }

    if (backdrop) backdrop.classList.remove("hidden");
    document.body.classList.add("img-spotlight-active");

    const sp = engineState.zoomSpotlight;
    if (!sp) return null;

    let primaryEl = null;
    if (sp.type === "qcards" && Array.isArray(sp.keys)) {
      sp.keys.forEach((k) => {
        const el = document.getElementById(`qcard_${k}`);
        if (el) {
          el.classList.add("is-zoom-spotlight");
          if (k === sp.primaryKey || !primaryEl) primaryEl = el;
        }
      });
    } else if (sp.type === "section" && sp.secId) {
      const el = document.getElementById(`sec_${sp.secId}`);
      if (el) {
        el.classList.add("is-zoom-spotlight");
        primaryEl = el;
      }
    } else if (sp.type === "element" && sp.el && document.body.contains(sp.el)) {
      sp.el.classList.add("is-zoom-spotlight");
      primaryEl = sp.el;
    }
    return primaryEl;
  }

  function clearZoomSpotlight() {
    engineState.zoomSpotlight = null;
    document.querySelectorAll(".is-zoom-spotlight").forEach((el) => el.classList.remove("is-zoom-spotlight"));
    const backdrop = document.getElementById("imgSpotlightBackdrop");
    if (backdrop) backdrop.classList.add("hidden");
    document.body.classList.remove("img-spotlight-active");
  }

  function positionFloatingZoomPanel(primaryEl) {
    const panel = document.getElementById("imgZoomModal");
    const body = document.getElementById("imgZoomBody");
    if (!panel || !body) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isMobile = vw <= 768;
    const panelW = isMobile ? Math.round(vw * 0.94) : Math.min(760, Math.max(480, Math.round(vw * 0.46)));
    const maxBodyH = isMobile ? Math.min(Math.round(vh * 0.42), 340) : Math.min(Math.round(vh * 0.46), 460);

    panel.style.width = `${panelW}px`;
    panel.style.height = "";
    body.style.height = "";
    body.style.maxHeight = `${maxBodyH}px`;
    body.style.removeProperty("--zoom-img-max-h");

    // 汇总全部高亮关联题目的可视包围框（例如 19(1)+19(2)+19(3)），优先在零遮挡的空位停靠
    const pad = isMobile ? 10 : 20;
    const rect = panel.getBoundingClientRect();
    const estH = Math.min(Math.max(rect.height || 340, 230), vh - pad * 2);

    let left = Math.round((vw - panelW) / 2);
    let top = Math.max(pad, Math.round(vh - estH - pad));

    const spotEls = Array.from(document.querySelectorAll(".is-zoom-spotlight"));
    const refEl = primaryEl || spotEls[0];

    if (refEl) {
      const pr = refEl.getBoundingClientRect();
      let unionTop = pr.top;
      let unionBottom = pr.bottom;
      let unionLeft = pr.left;
      let unionRight = pr.right;
      spotEls.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh) {
          unionTop = Math.min(unionTop, r.top);
          unionBottom = Math.max(unionBottom, r.bottom);
          unionLeft = Math.min(unionLeft, r.left);
          unionRight = Math.max(unionRight, r.right);
        }
      });

      const spaceBelowAll = vh - unionBottom;
      const spaceAboveAll = unionTop;
      const spaceRightAll = vw - unionRight;
      const spaceBelowPrimary = vh - pr.bottom;
      const spaceAbovePrimary = pr.top;

      if (spaceBelowAll >= estH + 20) {
        // 全部关联小题下方空间充足：零遮挡停靠在下方
        left = Math.min(vw - panelW - pad, Math.max(pad, Math.round(unionLeft + (unionRight - unionLeft - panelW) / 2)));
        top = Math.round(unionBottom + 14);
      } else if (spaceAboveAll >= estH + 20) {
        // 全部关联小题上方空间充足：零遮挡停靠在上方
        left = Math.min(vw - panelW - pad, Math.max(pad, Math.round(unionLeft + (unionRight - unionLeft - panelW) / 2)));
        top = Math.max(pad, Math.round(unionTop - estH - 14));
      } else if (!isMobile && spaceRightAll >= panelW + 24) {
        // 题目右侧有完整空位：零遮挡停靠右侧
        left = Math.min(vw - panelW - pad, Math.round(unionRight + 16));
        top = Math.min(vh - estH - pad, Math.max(pad, Math.round(unionTop)));
      } else if (spaceBelowPrimary >= Math.min(estH + 16, 260)) {
        // 至少完全避让当前点击的主小题题干，停靠于主小题正下方
        left = Math.min(vw - panelW - pad, Math.max(pad, Math.round(pr.left + (pr.width - panelW) / 2)));
        top = Math.min(vh - estH - pad, Math.round(pr.bottom + 14));
      } else if (spaceAbovePrimary >= Math.min(estH + 16, 260)) {
        left = Math.min(vw - panelW - pad, Math.max(pad, Math.round(pr.left + (pr.width - panelW) / 2)));
        top = Math.max(pad, Math.round(pr.top - estH - 14));
      } else {
        // 兜底：右下角停靠（覆盖在虚化的答题卡区域），方便随时拖拽到任意角落
        left = Math.max(pad, vw - panelW - pad);
        top = Math.max(pad, vh - estH - pad);
      }
    }

    panel.style.left = `${left}px`;
    panel.style.top = `${top}px`;
  }

  function openZoomModal(visualId, title, triggerEl, rawHTML) {
    const svg = rawHTML || getIllustrationSVG(visualId);
    const modal = document.getElementById("imgZoomModal");
    const body = document.getElementById("imgZoomBody");
    const heading = document.getElementById("imgZoomTitle");
    if (!svg || !modal || !body) return;

    initFloatingZoomControls();
    const wasAlreadyOpen = !modal.classList.contains("hidden");

    if (heading) heading.textContent = title || "试题插图高清放大查看";
    body.classList.remove("is-zoomed");
    body.innerHTML = svg;
    modal.classList.remove("hidden");

    engineState.zoomSpotlight = computeSpotlightTargets(triggerEl);
    const primaryEl = applyZoomSpotlight();

    window.__zoomStep(0);
    if (!wasAlreadyOpen) {
      positionFloatingZoomPanel(primaryEl);
      // 图片异步加载完成后再微调防越界
      const img = body.querySelector("img");
      if (img && !img.complete) {
        img.addEventListener("load", () => positionFloatingZoomPanel(primaryEl), { once: true });
      }
    }
  }

  function closeZoomModal() {
    const modal = document.getElementById("imgZoomModal");
    const body = document.getElementById("imgZoomBody");
    if (modal) modal.classList.add("hidden");
    if (body) body.classList.remove("is-zoomed");
    zoomFloatState.scale = 1;
    zoomFloatState.baseWidth = 0;
    updateZoomPctUI();
    clearZoomSpotlight();
  }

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
    if (!engineState.paper) return;
    const stats = computePaperStats(engineState.paper, engineState.answers);
    const payload = {
      answers: engineState.answers,
      essays: engineState.essays,
      flags: Array.from(engineState.flags),
      checkedSections: Array.from(engineState.checkedSections),
      elapsedSec: engineState.elapsedSec,
      submitted: engineState.submitted,
      answeredCount: stats.answered,
      totalCount: stats.total,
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

  function recordWrongQuestions(paper, onlySecId) {
    const list = getWrongBook();
    const map = new Map(list.map((it) => [it.id, it]));
    let added = 0;

    (paper.sections || []).forEach((sec) => {
      if (sec.type === "writing" || !sec.questions) return;
      if (onlySecId && sec.id !== onlySecId) return;
      sec.questions.forEach((q) => {
        if (q.mode === "draw" || isAnswerPending(q)) return;
        const key = qKey(sec.id, q.num);
        const userVal = String(engineState.answers[key] || "").trim();
        const res = evaluateQuestion(sec, q, userVal);
        const wid = `${paper.id}::${sec.id}::${q.num}`;
        if (!res.correct) {
          const existing = map.get(wid);
          map.set(wid, {
            id: wid,
            paperId: paper.id,
            paperTitle: paper.shortTitle || paper.title,
            grade: paper.grade,
            subject: paper.subject,
            district: paper.district,
            year: paper.year,
            secId: sec.id,
            secTitle: getShortSectionTitle(sec.title),
            secType: sec.type,
            qNum: q.num,
            stem: q.stem,
            options: q.options || [],
            answer: q.answer,
            analysis: q.analysis || "",
            keyPoint: q.keyPoint || "",
            userWrongAnswer: userVal || "（未作答）",
            visualId: getQuestionVisualId(paper, sec, q),
            optionVisuals: getOptionVisualMap(paper, sec, q),
            wrongCount: existing ? (existing.wrongCount || 1) + 1 : 1,
            addedAt: Date.now()
          });
          added += 1;
        }
      });
    });

    if (added > 0) {
      const sorted = Array.from(map.values()).sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
      saveWrongBook(sorted);
    }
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

  function getOptionLetter(optStr) {
    const m = String(optStr || "").trim().match(/^([A-Za-z])(?:\s*[.、:：]|\s|$)/);
    return m ? m[1].toUpperCase() : String(optStr || "").trim().toUpperCase();
  }

  function getOptionBody(optStr) {
    return String(optStr || "").trim().replace(/^[A-Za-z]\s*[.、:：]\s*/, "");
  }

  // 原卷优先模式：暂未附官方答案的题目标记为「官方答案待补录」——可正常作答与导出原卷，但绝不误判对错、不进错题本
  function isAnswerPending(q) {
    if (!q) return false;
    if (q.answerPending) return true;
    if (q.mode === "draw") return false;
    return String(q.answer == null ? "" : q.answer).trim() === "";
  }

  function evaluateQuestion(sec, q, userVal) {
    const raw = String(userVal || "").trim();
    if (q.mode === "draw") {
      return { answered: Boolean(raw), correct: true, isDrawing: true, caseHint: false };
    }
    if (isAnswerPending(q)) {
      return { answered: Boolean(raw), correct: false, pending: true, partial: false, partialPts: 0, maxPts: q.points || 4, caseHint: false };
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
      const isEnglishPaper = engineState.paper && /英语|english/i.test(String(engineState.paper.subject || ""));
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

  function getPaperMetaCounts(paper) {
    let qCount = 0;
    let writingCount = 0;
    let handoutCount = 0;
    const visualIds = new Set();

    (paper.sections || []).forEach((sec) => {
      const sv = getSectionVisualId(paper, sec);
      if (sv && getIllustrationSVG(sv)) visualIds.add(sv);
      if (sec.type === "writing") {
        writingCount += 1;
      } else {
        (sec.questions || []).forEach((q) => {
          qCount += 1;
          const qv = getQuestionVisualId(paper, sec, q);
          if (qv && getIllustrationSVG(qv)) visualIds.add(qv);
          const av = getAnswerVisualId(paper, sec, q);
          if (av && getIllustrationSVG(av)) visualIds.add(av);
          const ov = getOptionVisualMap(paper, sec, q);
          if (ov) Object.values(ov).forEach((id) => { if (getIllustrationSVG(id)) visualIds.add(id); });
        });
      }
      if (sec.handout) handoutCount += 1;
    });

    return {
      sectionCount: (paper.sections || []).length,
      qCount,
      writingCount,
      handoutCount,
      visualCount: visualIds.size
    };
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
        if (q.mode === "draw") return;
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

  function getShortSectionTitle(title) {
    const clean = String(title || "").replace(/（[^）]*）/g, "").trim();
    const parts = clean.split("·").map((s) => s.trim()).filter(Boolean);
    if (parts.length >= 2) {
      const tail = parts[parts.length - 1].replace(/^第[一二三四五六七八九十]+节\s*/, "").trim();
      if (tail) return tail;
    }
    return parts[0] || clean;
  }

  function getSectionTypeLabel(type) {
    const map = {
      mcq: "单项选择",
      multi_mcq: "多项选择",
      gap75: "还原选句 / 匹配",
      cloze: "完形填空",
      fill: "填空 / 计算表达",
      writing: "书面表达"
    };
    return map[type] || "综合题";
  }

  // 同义答案较多时（如情景运用整句的多种写法）只列出前 3 种，其余以“等 N 种写法”概括
  const MAX_SHOWN_ALT_ANSWERS = 3;

  function formatDisplayAnswer(ansStr) {
    const parts = String(ansStr || "").split("|").map((s) => s.trim()).filter(Boolean);
    if (parts.length <= 1) return escapeHTML(ansStr || "");
    const alts = parts.slice(1);
    const shown = alts.slice(0, MAX_SHOWN_ALT_ANSWERS).map(escapeHTML).join(" / ");
    const more = alts.length > MAX_SHOWN_ALT_ANSWERS ? ` 等，共 ${parts.length} 种写法均判对` : "";
    return `${escapeHTML(parts[0])} <span class="alt-ans-note">（同义可接受：${shown}${more}）</span>`;
  }

  // 纯文本版（Word 导出用）：同样只列前几种同义写法
  function formatPlainAnswer(ansStr) {
    const parts = String(ansStr || "").split("|").map((s) => s.trim()).filter(Boolean);
    if (parts.length <= 1 + MAX_SHOWN_ALT_ANSWERS) return parts.join(" / ");
    return `${parts.slice(0, 1 + MAX_SHOWN_ALT_ANSWERS).join(" / ")} 等（共 ${parts.length} 种写法均可）`;
  }

  // ==================== 专注计时器 ====================
  function updateTimerDisplays() {
    const text = formatTimer(engineState.elapsedSec);
    document.querySelectorAll("[data-timer-text]").forEach((el) => {
      el.textContent = text;
    });
    document.querySelectorAll("[data-timer-toggle]").forEach((btn) => {
      btn.textContent = engineState.timerRunning ? "⏸ 暂停" : "▶ 继续";
    });
  }

  function startTimer() {
    stopTimerHandle();
    engineState.timerRunning = true;
    engineState.timerHandle = setInterval(() => {
      if (!engineState.paper || !engineState.timerRunning) return;
      engineState.elapsedSec += 1;
      updateTimerDisplays();
      if (engineState.elapsedSec % 15 === 0) savePaperProgress();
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

  function resetTimer() {
    engineState.elapsedSec = 0;
    savePaperProgress();
    updateTimerDisplays();
    getBridge().showToast("计时器已归零");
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
      btn.textContent = btn.dataset.speakLabel || "朗读";
      btn.classList.remove("active");
    });
  }

  function toggleSpeakText(key, rawText, btnEl) {
    if (!("speechSynthesis" in window)) {
      getBridge().showToast("当前浏览器暂不支持语音朗读，建议使用 Chrome / Edge / Safari");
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
        btnEl.textContent = "⏹ 停止朗读";
        btnEl.classList.add("active");
      }
    };
    utter.onend = () => { if (engineState.speakingKey === key) stopSpeech(); };
    utter.onerror = () => { if (engineState.speakingKey === key) stopSpeech(); };
    window.speechSynthesis.speak(utter);
  }

  // ==================== 逐句对照翻译（属于解析内容：与解析同样的登录解锁规则） ====================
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
    let safe = escapeHTML(str);
    safe = safe.replace(/&lt;u&gt;([\s\S]*?)&lt;\/u&gt;/gi, "<u>$1</u>");
    safe = safe.replace(/\[\[(\d+)\|([^\]]+?)\]\]/g, '<span class="tr-fill"><span class="tr-fill-num">$1</span>$2</span>');
    safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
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
    if (!word || !sec) return "";
    const vb = window.QuanchengVocab;
    const saved = Boolean(vb && vb.isSaved && vb.isSaved(word));
    const tip = saved ? "已在单词本中（点击管理）" : "加入单词本";
    return `<button type="button" class="vb-add${saved ? " is-saved" : ""}" data-vb-add="1" data-vb-w="${escapeHTML(word)}" data-vb-pos="${escapeHTML(pos || "")}" data-vb-zh="${escapeHTML(zh || "")}" data-vb-en="${escapeHTML(vbCleanEn(en))}" data-vb-enzh="${escapeHTML(enzh || "")}" data-vb-sec="${escapeHTML(sec.id)}"${find ? ' data-vb-find="1"' : ""} title="${tip}" aria-label="${tip}">${saved ? "✓" : "+"}</button>`;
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
      return `<div class="tr-g"><span class="tr-g-tag">${escapeHTML(name)}${sub ? `<em>${escapeHTML(sub)}</em>` : ""}</span><span class="tr-g-part">${escapeHTML(p.part || "")}</span><span class="tr-g-note">${escapeHTML(p.note || "")}</span></div>`;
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
        <summary>本篇语法汇总 · ${map.size} 类语法点，共 ${total} 处<span class="tr-gs-hint">点句子可跳回原句</span></summary>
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
              ${item.zh ? `<div class="tr-zh">${escapeHTML(item.zh)}</div>` : ""}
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
    if (!isSectionUnlocked(secIdx) || !readAllItems(sec)) return "";
    const key = `readall_${sec.id}`;
    const spoiler = sec.type !== "writing" && sectionHasBlanks(sec) && !isSectionGraded(sec.id) && !engineState.showAllHandouts;
    const label = spoiler ? "整篇连读（含答案）" : "整篇连读";
    const on = engineState.speakingKey === key;
    return `<button type="button" class="btn btn-outline btn-xs read-all-btn ${on ? "active" : ""}" data-read-all="${escapeHTML(sec.id)}" data-speak-key="${escapeHTML(key)}" data-speak-label="${label}" title="用本站录音从第一句连续读到最后一句，当前句在逐句翻译中高亮">${on ? "⏹ 停止连读" : label}</button>`;
  }

  function grammarToggleHTML(sec) {
    if (!sectionHasGrammar(sec)) return "";
    const on = engineState.prefs.showGrammar !== false;
    return `<button type="button" class="btn btn-outline btn-xs gram-toggle ${on ? "active" : ""}" data-toggle-gram="1" title="显示或隐藏每句下面的语法点">${on ? "语法点 ✓" : "语法点"}</button>`;
  }

  function inViewport(el) {
    const r = el.getBoundingClientRect();
    return r.bottom > 60 && r.top < (window.innerHeight || document.documentElement.clientHeight) - 40;
  }

  function updateReadAllUI(scroll) {
    const ra = engineState.readAll;
    document.querySelectorAll("[data-read-all]").forEach((btn) => {
      const on = ra && btn.dataset.speakKey === ra.key;
      btn.textContent = on ? `⏹ 停止连读 ${ra.i + 1}/${ra.n}` : (btn.dataset.speakLabel || "整篇连读");
      btn.classList.toggle("active", Boolean(on));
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
    if (!hasTranslation(sec) || sec.type === "writing") return "";
    if (!isSectionUnlocked(secIdx)) {
      return `<button type="button" class="btn btn-outline btn-xs" data-exam-login="1" title="登录后查看逐句对照翻译与生词">逐句翻译 · 登录查看</button>`;
    }
    const spoiler = !on && sectionHasBlanks(sec) && !isSectionGraded(sec.id) && !engineState.showAllHandouts;
    const label = on ? "收起翻译" : spoiler ? "逐句翻译（含答案）" : "逐句翻译";
    return `<button type="button" class="btn btn-outline btn-xs tr-toggle ${on ? "active" : ""}" data-toggle-trans="${escapeHTML(sec.id)}">${label}</button>`;
  }

  // ==================== 渲染原文（含语音听读工具条与联动空格） ====================
  function renderPassageHTML(sec, secIdx) {
    if (!sec.passage) {
      // 阅读材料只有图片（海报、表格、流程图等）时，仍提供图中文字的逐句对照翻译
      if (sec.type === "writing" || !hasTranslation(sec)) return "";
      const imgTransOn = isSectionUnlocked(secIdx) && isTranslationOn(sec);
      return `
      <div class="exam-passage-shell${imgTransOn ? " is-bilingual" : ""}">
        <div class="passage-toolbar">
          <span class="passage-bar-label">${imgTransOn ? "图中文字 · 逐句对照翻译" : "图片阅读材料"}</span>
          <div class="passage-bar-actions">
            ${renderTransToggleHTML(sec, secIdx, imgTransOn)}
            ${imgTransOn ? grammarToggleHTML(sec) : ""}
            ${readAllBtnHTML(sec, secIdx)}
          </div>
        </div>
        ${imgTransOn
          ? `<div class="exam-passage exam-passage-bilingual">${renderTranslationHTML(sec)}</div>`
          : `<div class="exam-passage passage-img-note">本篇阅读材料为图片，请结合题目配图作答；点击「逐句翻译」可查看图中全部文字的中英对照。</div>`}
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
        cls += res.correct ? " is-correct" : " is-wrong";
      }

      const content = displayVal
        ? `<span class="blank-num">${numStr}</span><span class="blank-val">${escapeHTML(displayVal)}</span>`
        : `<span class="blank-num">${numStr}</span><span class="blank-placeholder">______</span>`;

      return `<button type="button" class="${cls}" data-jump-q="${escapeHTML(key)}" title="点击跳转到第 ${numStr} 题">${content}</button>`;
    }

    let html = renderRichText(sec.passage);
    html = html.replace(/_{2,}(\d+)_{2,}/g, (m, numStr) => buildInlineBlankBtn(numStr, m));
    html = html.replace(/(^|[\s>])(\d+)\.\s*_{3,}/g, (m, lead, numStr) => `${lead}${buildInlineBlankBtn(numStr, m)}`);
    html = html.replace(/\((\d+)\)\s*_{3,}/g, (m, numStr) => buildInlineBlankBtn(numStr, m));

    const speakKey = `passage_${sec.id}`;
    const isSpeaking = engineState.speakingKey === speakKey;
    const transOn = sec.type !== "writing" && hasTranslation(sec) && isSectionUnlocked(secIdx) && isTranslationOn(sec);
    const pStyleCls = sec.passageStyle ? ` qc-pstyle-${escapeHTML(sec.passageStyle)}` : "";
    const bodyHTML = transOn
      ? `<div class="exam-passage exam-passage-bilingual${pStyleCls}">${renderTranslationHTML(sec)}</div>`
      : `<div class="exam-passage${pStyleCls}">${html}</div>`;
    return `
      <div class="exam-passage-shell${transOn ? " is-bilingual" : ""}">
        <div class="passage-toolbar">
          <span class="passage-bar-label">${transOn ? "原文 · 逐句对照翻译" : "原文精读材料"}</span>
          <div class="passage-bar-actions">
            ${renderTransToggleHTML(sec, secIdx, transOn)}
            ${transOn ? grammarToggleHTML(sec) : ""}
            ${readAllBtnHTML(sec, secIdx) || `<button
              type="button"
              class="btn btn-outline btn-xs ${isSpeaking ? "active" : ""}"
              data-speak-key="${escapeHTML(speakKey)}"
              data-speak-passage="${escapeHTML(sec.id)}"
              data-speak-label="听读原文"
            >${isSpeaking ? "⏹ 停止朗读" : "听读原文"}</button>`}
          </div>
        </div>
        ${bodyHTML}
      </div>
    `;
  }

  // ==================== 渲染单道题（支持看图情景图 + 选项矢量结构图 + 疑难标记） ====================
  // 无录音原文的听力题：只给原卷答案，不展示解析与讲义
  function isListeningNoScript(sec) {
    if (!sec) return false;
    const isListening = /听力/.test(String(sec.title || "")) || /listen/i.test(String(sec.id || ""));
    return isListening && !String(sec.passage || "").trim() && !sec.transcript;
  }

  function renderOptionZh(zhMap, letter) {
    if (!zhMap || typeof zhMap !== "object") return "";
    const zh = zhMap[letter];
    return zh ? `<span class="opt-zh">${escapeHTML(String(zh))}</span>` : "";
  }

  function renderQuestionCardHTML(sec, secIdx, q) {
    const key = qKey(sec.id, q.num);
    const userVal = engineState.answers[key] || "";
    const res = evaluateQuestion(sec, q, userVal);
    const secGraded = isSectionGraded(sec.id);
    const unlocked = isSectionUnlocked(secIdx);
    const flagged = engineState.flags.has(key);
    const drawerVisible = secGraded || engineState.showAllHandouts || engineState.openQuestionKeys.has(key);
    // 打开解析后，题干和选项下方显示精准中文意思
    const showZh = drawerVisible && unlocked;
    const optZh = showZh && q.optionsZh && typeof q.optionsZh === "object" ? q.optionsZh : null;
    const stemZhHTML = showZh && q.stemZh ? `<div class="q-stem-zh">${renderRichText(q.stemZh)}</div>` : "";
    const listenOnly = isListeningNoScript(sec);

    if (engineState.submitted && engineState.wrongOnly && (res.correct || res.pending)) {
      return "";
    }

    let cardStateClass = "";
    let statusBadge = "";
    if (q.mode === "draw") {
      statusBadge = `<span class="q-status-badge status-draw">作图自测</span>`;
    } else if (secGraded && res.pending) {
      cardStateClass = res.answered ? "q-answered" : "";
      statusBadge = `<span class="q-status-badge status-pending">⏳ 官方答案待补录</span>`;
    } else if (secGraded) {
      if (res.correct) {
        cardStateClass = "q-graded-correct";
        statusBadge = sec.type === "multi_mcq"
          ? `<span class="q-status-badge status-ok">全对 (+${res.maxPts}分)</span>`
          : `<span class="q-status-badge status-ok">正确</span>`;
      } else if (res.partial) {
        cardStateClass = "q-graded-partial";
        statusBadge = `<span class="q-status-badge status-partial">漏选 (+${res.partialPts}分)</span>`;
      } else if (res.answered) {
        cardStateClass = "q-graded-wrong";
        statusBadge = sec.type === "multi_mcq"
          ? `<span class="q-status-badge status-err">错选 (0分)</span>`
          : `<span class="q-status-badge status-err">错题</span>`;
      } else {
        cardStateClass = "q-graded-empty";
        statusBadge = `<span class="q-status-badge status-empty">未答</span>`;
      }
    } else if (res.answered) {
      cardStateClass = "q-answered";
    }
    if (flagged) cardStateClass += " q-flagged";

    // 交互答题控件
    const optVisualMap = getOptionVisualMap(engineState.paper, sec, q);
    const isPhysics = engineState.paper && engineState.paper.subject === "物理";
    let controlHTML = "";

    if (q.mode === "draw") {
      const drawTip = isPhysics
        ? "请先在草稿纸上规范完成电路作图/连线，完成后展开右侧解析核对官方标准作图与得分要点。"
        : "本题为主观/作图题，请先在草稿纸上规范作答，完成后点击右侧按钮核对官方参考答案与得分要点。";
      const drawBtn = isPhysics
        ? (drawerVisible ? "收起官方作图" : "核对官方参考作图")
        : (drawerVisible ? "收起参考答案" : "核对参考答案与评分要点");
      controlHTML = `
        <div class="draw-q-box">
          <span class="draw-q-tip">${drawTip}</span>
          <button type="button" class="btn btn-outline btn-xs" data-toggle-q-ana="${escapeHTML(key)}">
            ${drawBtn}
          </button>
        </div>
      `;
    } else if (sec.type === "gap75") {
      const opts = q.options || ["A", "B", "C", "D", "E", "F", "G"];
      controlHTML = `
        <div class="gap-pills-row">
          ${opts.map((opt) => {
            const letter = getOptionLetter(opt);
            const selected = userVal === letter;
            let optCls = "gap-pill-btn";
            if (selected) optCls += " selected";
            if (secGraded && !res.pending) {
              const ansLetter = getOptionLetter(q.answer);
              if (letter === ansLetter) optCls += " opt-correct";
              else if (selected) optCls += " opt-wrong";
            }
            return `<button type="button" class="${optCls}" data-choose-q="${escapeHTML(key)}" data-choose-val="${escapeHTML(letter)}">${escapeHTML(letter)}</button>`;
          }).join("")}
        </div>
      `;
    } else if (sec.type === "fill" || ((sec.type === "mcq" || sec.type === "cloze") && (!Array.isArray(q.options) || q.options.length === 0))) {
      let inputCls = "fill-answer-input";
      if (secGraded && !res.pending) {
        inputCls += res.correct ? " input-correct" : " input-wrong";
      }
      const isEnglish = !engineState.paper || !engineState.paper.subject || /英语|English/i.test(engineState.paper.subject);
      const placeholderText = q.placeholder || (isPhysics ? "输入物理答案（按 Enter 自动跳至下一空）..." : (isEnglish ? "输入英文答案（按 Enter 自动跳至下一空）..." : "输入本题答案（按 Enter 自动跳至下一空）..."));
      controlHTML = `
        <div class="fill-input-wrap">
          <input
            type="text"
            class="${inputCls}"
            data-fill-q="${escapeHTML(key)}"
            value="${escapeHTML(userVal)}"
            placeholder="${escapeHTML(placeholderText)}"
            autocomplete="off"
            spellcheck="false"
          />
          ${secGraded && res.caseHint ? `<div class="case-hint">拼写正确，考场请注意句首或专有名词大小写（参考：${escapeHTML(String(q.answer).split("|")[0])}）。</div>` : ""}
        </div>
      `;
    } else if (sec.type === "multi_mcq") {
      const opts = q.options || [];
      const userSet = new Set(parseMultiLetters(userVal));
      const ansSet = new Set(parseMultiLetters(q.answer));
      controlHTML = `
        <div class="multi-hint-row">
          <span class="multi-q-badge">多项选择</span>
          <span class="multi-rule-text">至少选 2 项 · 全对得4分 · 漏选无错得2–3分 · 错选0分</span>
          ${userSet.size > 0 ? `<span class="multi-picked-pill">已选：${Array.from(userSet).sort().join("")}</span>` : ""}
        </div>
        <div class="mcq-options-grid">
          ${opts.map((opt) => {
            const letter = getOptionLetter(opt);
            const selected = userSet.has(letter);
            let optCls = "mcq-opt-btn mcq-multi-btn";
            let missedTag = "";
            if (selected) optCls += " selected";
            if (secGraded && !res.pending) {
              if (ansSet.has(letter) && selected) optCls += " opt-correct";
              else if (ansSet.has(letter) && !selected) {
                optCls += " opt-missed";
                missedTag = `<span class="missed-tag">漏选</span>`;
              } else if (!ansSet.has(letter) && selected) optCls += " opt-wrong";
            }
            return `
              <button type="button" class="${optCls}" data-toggle-multi-q="${escapeHTML(key)}" data-choose-val="${escapeHTML(letter)}">
                <span class="mcq-opt-dot is-multi">${selected ? "✓" : escapeHTML(letter)}</span>
                <span class="mcq-opt-text"><strong>${escapeHTML(letter)}.</strong> ${renderRichText(getOptionBody(opt))} ${missedTag}${renderOptionZh(optZh, letter)}</span>
              </button>
            `;
          }).join("")}
        </div>
      `;
    } else {
      const opts = q.options || [];
      const hasOptDiagrams = Boolean(optVisualMap);
      const isCompact = !hasOptDiagrams && opts.length === 4 && opts.every((o) => String(o).replace(/<[^>]+>/g, "").length <= 22);
      const gridCls = hasOptDiagrams
        ? `mcq-options-grid opt-diagram-grid cols-${Math.min(opts.length, 4)}`
        : `mcq-options-grid ${isCompact ? "compact-4" : ""}`;

      controlHTML = `
        <div class="${gridCls}">
          ${opts.map((opt) => {
            const letter = getOptionLetter(opt);
            const selected = getOptionLetter(userVal) === letter && Boolean(userVal);
            let optCls = hasOptDiagrams ? "mcq-opt-btn mcq-opt-diagram-btn" : "mcq-opt-btn";
            if (selected) optCls += " selected";
            if (secGraded && !res.pending) {
              const ansLetter = getOptionLetter(q.answer);
              if (letter === ansLetter) optCls += " opt-correct";
              else if (selected) optCls += " opt-wrong";
            }
            const optSvgId = optVisualMap ? optVisualMap[letter] : "";
            const optSvg = optSvgId ? getIllustrationSVG(optSvgId) : "";
            if (optSvg) {
              return `
                <button type="button" class="${optCls}" data-choose-q="${escapeHTML(key)}" data-choose-val="${escapeHTML(letter)}">
                  <span class="mcq-opt-dot">${escapeHTML(letter)}</span>
                  <div class="opt-svg-diagram">${optSvg}</div>
                </button>
              `;
            }
            return `
              <button type="button" class="${optCls}" data-choose-q="${escapeHTML(key)}" data-choose-val="${escapeHTML(letter)}">
                <span class="mcq-opt-dot">${escapeHTML(letter)}</span>
                <span class="mcq-opt-text">${renderRichText(getOptionBody(opt))}${renderOptionZh(optZh, letter)}</span>
              </button>
            `;
          }).join("")}
        </div>
      `;
    }

    // 题下解析与迷你考点讲义（支持官方作图答案 SVG！）
    const ansVisId = getAnswerVisualId(engineState.paper, sec, q);
    const ansVisSVG = getIllustrationSVG(ansVisId);
    let drawerHTML = "";
    if (drawerVisible) {
      if (unlocked) {
        drawerHTML = `
          <div class="q-analysis-drawer">
            <div class="q-ans-row">
              <span class="q-ans-label">${listenOnly ? "原卷答案" : "参考答案"}</span>
              ${res.pending
                ? `<span class="q-ans-val q-ans-pending">⏳ 官方答案待补录</span>`
                : (q.solution && q.solution.answer
                  ? `<span class="q-ans-val q-ans-math">${renderMathText(q.solution.answer)}</span>`
                  : `<span class="q-ans-val">${formatDisplayAnswer(q.answer)}</span>`)}
              ${secGraded && !res.correct && !res.pending && q.mode !== "draw" ? `<span class="q-wrongbook-chip">已自动收录至错题本</span>` : ""}
            </div>
            ${res.pending && listenOnly ? `
              <div class="q-detail-row q-pending-row">
                <span class="q-detail-tag tag-pending">说明</span>
                <p class="q-detail-text">原卷未附听力录音与听力答案，本题不计分、不计入错题本。</p>
              </div>
            ` : ""}
            ${res.pending && !listenOnly ? `
              <div class="q-detail-row q-pending-row">
                <span class="q-detail-tag tag-pending">说明</span>
                <p class="q-detail-text">本套试卷暂未附官方参考答案。为确保答案绝对准确，本题答案将经名师逐题精算核验后统一补录；当前可正常作答、保存进度与导出原卷，本题暂不计分、不计入错题本。</p>
              </div>
            ` : ""}
            ${ansVisSVG ? `
              <div class="q-answer-figure-wrap">
                <span class="q-detail-tag tag-ansfig">官方参考作图</span>
                <figure class="q-answer-figure" data-zoom-svg="${escapeHTML(ansVisId)}" data-zoom-title="第 ${escapeHTML(q.num)} 题标准作图与辅助线解析" title="点击放大核对官方标准作图">
                  <div class="exam-q-svg-wrap">${ansVisSVG}</div>
                  <figcaption class="exam-q-figcaption">点击放大核对官方标准作图 / 辅助线解析</figcaption>
                </figure>
              </div>
            ` : ""}
            ${q.solution && !listenOnly ? renderMathSolutionHTML(q) : ""}
            ${q.analysis && !listenOnly && !q.solution ? `
              <div class="q-detail-row">
                <span class="q-detail-tag tag-ana">逐题精析</span>
                <p class="q-detail-text">${renderRichText(q.analysis)}</p>
              </div>
            ` : ""}
            ${q.keyPoint && !listenOnly && !q.solution ? `
              <div class="q-detail-row q-keypoint-row">
                <span class="q-detail-tag tag-kp">考点讲义</span>
                <p class="q-detail-text">${renderRichText(q.keyPoint)}</p>
              </div>
            ` : ""}
          </div>
        `;
      } else {
        drawerHTML = `
          <div class="q-analysis-drawer q-drawer-locked">
            <span>手机号免费登录后解锁本题逐题精析与核心考点讲义</span>
            <button type="button" class="btn btn-primary btn-xs" data-exam-login="1">立即登录解锁</button>
          </div>
        `;
      }
    }

    const headToolsHTML = `
      <div class="exam-q-head-right">
        ${statusBadge}
        <button type="button" class="btn-q-flag ${flagged ? "active" : ""}" data-flag-q="${escapeHTML(key)}" title="${flagged ? "取消疑难标记" : "标记为疑难题以便复查"}">
          ${flagged ? "★ 存疑" : "☆ 标记"}
        </button>
        <button type="button" class="btn-q-toggle ${drawerVisible ? "open" : ""}" data-toggle-q-ana="${escapeHTML(key)}">
          ${listenOnly ? (drawerVisible ? "收起答案" : "答案") : (drawerVisible ? "收起解析" : "解析")}
        </button>
      </div>
    `;

    const visualId = getQuestionVisualId(engineState.paper, sec, q);
    const visualSVG = getIllustrationSVG(visualId);
    const displayStem = visualSVG ? stripPictureSpoiler(q.stem) : q.stem;

    if (visualSVG && (q.wideVisual || optVisualMap)) {
      return `
        <div class="exam-q-card exam-q-has-pic ${cardStateClass}" id="qcard_${escapeHTML(key)}" data-qcard-key="${escapeHTML(key)}">
          <div class="exam-q-head">
            <div class="exam-q-stem-wrap">
              <span class="exam-q-num">${escapeHTML(q.num)}</span>
              <div class="exam-q-stem">${renderRichText(displayStem)}${stemZhHTML}</div>
            </div>
            ${headToolsHTML}
          </div>
          <figure class="exam-q-wide-figure" data-zoom-svg="${escapeHTML(visualId)}" data-zoom-title="第 ${escapeHTML(q.num)} 题高清图示" title="点击放大查看高清图示">
            <div class="exam-q-svg-wrap">${visualSVG}</div>
            <figcaption class="exam-q-figcaption">点击放大查看原卷高清图示</figcaption>
          </figure>
          ${controlHTML}
          ${drawerHTML}
        </div>
      `;
    }

    if (visualSVG) {
      const picBadgeLabel = isPhysics ? "物理图示题" : sec.type === "fill" ? "看图情境题" : "配图试题";
      return `
        <div class="exam-q-card exam-q-has-pic ${cardStateClass}" id="qcard_${escapeHTML(key)}" data-qcard-key="${escapeHTML(key)}">
          <div class="exam-q-head">
            <div class="exam-q-stem-wrap">
              <span class="exam-q-num">${escapeHTML(q.num)}</span>
              <span class="pic-q-badge">${picBadgeLabel}</span>
            </div>
            ${headToolsHTML}
          </div>
          <div class="exam-q-pic-layout">
            <figure class="exam-q-figure" data-zoom-svg="${escapeHTML(visualId)}" data-zoom-title="第 ${escapeHTML(q.num)} 题高清配图" title="点击放大查看高清插图">
              <div class="exam-q-svg-wrap">${visualSVG}</div>
              <figcaption class="exam-q-figcaption">点击放大查看配图</figcaption>
            </figure>
            <div class="exam-q-pic-right">
              <div class="exam-q-stem exam-q-dialogue-stem">${renderRichText(displayStem)}${stemZhHTML}</div>
              ${controlHTML}
            </div>
          </div>
          ${drawerHTML}
        </div>
      `;
    }

    return `
      <div class="exam-q-card ${cardStateClass}" id="qcard_${escapeHTML(key)}" data-qcard-key="${escapeHTML(key)}">
        <div class="exam-q-head">
          <div class="exam-q-stem-wrap">
            <span class="exam-q-num">${escapeHTML(q.num)}</span>
            <div class="exam-q-stem">${renderRichText(displayStem)}${stemZhHTML}</div>
          </div>
          ${headToolsHTML}
        </div>
        ${controlHTML}
        ${drawerHTML}
      </div>
    `;
  }

  // ==================== 渲染大题专属名师讲义 ====================
  function isHandoutRevealed(sec) {
    return sec.type === "writing" || engineState.showAllHandouts || isSectionGraded(sec.id);
  }

  function renderSectionHandoutHTML(sec, secIdx) {
    if (!sec.handout || isListeningNoScript(sec)) return "";
    const h = sec.handout;
    const unlocked = isSectionUnlocked(secIdx);
    // 讲义含解题提示：作答中的大题默认收起，核对本大题 / 交卷 / 打开全卷解析后自动展开（写作讲义始终展开）。
    // peekedHandouts：判分前手动展开的大题；collapsedHandouts：判分后手动收起的大题。
    const handoutRevealed = isHandoutRevealed(sec);
    const isCollapsed = handoutRevealed ? engineState.collapsedHandouts.has(sec.id) : !engineState.peekedHandouts.has(sec.id);
    const earlyHint = isCollapsed && !handoutRevealed;
    // 讲义标题常点出文章主旨，收起状态下只显示通用标题
    const handoutTitle = earlyHint ? "本大题名师讲义" : (h.title || "本大题名师讲义");

    let bodyHTML = "";
    if (!isCollapsed) {
      if (unlocked) {
        const coreList = (h.corePoints || []).map((pt) => `<li>${renderRichText(pt)}</li>`).join("");
        const vocabPills = (h.vocabulary || []).map((v) => {
          const sp = vbSplitVocab(v);
          return `<span class="handout-vocab-pill">${escapeHTML(v)}${sp ? vbBtnHTML(sec, sp.w, sp.pos, sp.zh, "", "", true) : ""}</span>`;
        }).join("");
        bodyHTML = `
          <div class="handout-body">
            ${coreList ? `
              <div class="handout-block">
                <div class="handout-block-title">核心考点与语法精讲</div>
                <ul class="handout-core-list">${coreList}</ul>
              </div>
            ` : ""}
            ${vocabPills ? `
              <div class="handout-block">
                <div class="handout-block-title">${engineState.paper && engineState.paper.subject === "物理" ? "本题核心公式与物理关键词" : "本题高频词块与必背表达"}</div>
                <div class="handout-vocab-grid">${vocabPills}</div>
              </div>
            ` : ""}
            ${h.tips ? `
              <div class="handout-tips-box">
                <span class="handout-tips-label">考场提分与避坑技巧：</span>
                <span>${renderRichText(h.tips)}</span>
              </div>
            ` : ""}
          </div>
        `;
      } else {
        bodyHTML = `
          <div class="handout-locked-box">
            <div class="handout-locked-info">
              <span class="lock-mini"></span>
              <div>
                <strong>手机号登录后免费解锁《${escapeHTML(h.title)}》</strong>
                <p>含核心考点精讲、高频词块表与避坑指南，同时开放全卷名师讲义版 Word 导出。</p>
              </div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-exam-login="1">手机号登录解锁</button>
          </div>
        `;
      }
    }

    return `
      <div class="section-handout-card">
        <div class="handout-header" data-toggle-handout="${escapeHTML(sec.id)}">
          <div class="handout-header-left">
            <span class="handout-badge">专属名师讲义</span>
            <h4 class="handout-title">${escapeHTML(handoutTitle)}</h4>
          </div>
          <button type="button" class="handout-collapse-btn">
            ${earlyHint ? "含解题提示 · 核对后自动展开 ▾" : (isCollapsed ? "展开讲义 ▾" : "收起讲义 ▴")}
          </button>
        </div>
        ${bodyHTML}
      </div>
    `;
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

  function renderWritingGuidePrintHTML(sec) {
    const g = sec.writingGuide;
    if (!g || typeof g !== "object") return "";
    const t = g.task || {};
    let h = `<div class="ans-block"><p class="ans-title">【满分写作思路】</p>`;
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

  function renderWritingBodyHTML(sec, secIdx) {
    const essayText = engineState.essays[sec.id] || "";
    const isChineseEssay = engineState.paper && engineState.paper.subject === "语文";
    const wordCount = isChineseEssay ? essayText.replace(/\s+/g, "").length : countEnglishWords(essayText);
    const unlocked = isSectionUnlocked(secIdx);
    const showModel = engineState.submitted || engineState.showAllHandouts || engineState.openEssaySections.has(sec.id);

    let modelHTML = "";
    if (showModel) {
      if (unlocked) {
        const speakKey = `essay_${sec.id}`;
        const isSpeaking = engineState.speakingKey === speakKey;
        const essayTrOn = hasTranslation(sec) && isTranslationOn(sec);
        const essayTrBtn = hasTranslation(sec)
          ? `<button type="button" class="btn btn-outline btn-xs tr-toggle ${essayTrOn ? "active" : ""}" data-toggle-trans="${escapeHTML(sec.id)}">${essayTrOn ? "只看英文" : "逐句翻译"}</button>`
          : "";
        modelHTML = `
          <div class="model-essay-card">
            <div class="model-essay-head">
              <span>满分参考范文（Model Essay）${sec.writingGuide && sec.writingGuide.wordCount ? `<span class="model-essay-wc">${escapeHTML(String(sec.writingGuide.wordCount))}</span>` : ""}</span>
              <span class="model-essay-actions">${essayTrBtn}${essayTrOn ? grammarToggleHTML(sec) : ""}
              ${readAllBtnHTML(sec, 0) || `<button
                type="button"
                class="btn btn-outline btn-xs ${isSpeaking ? "active" : ""}"
                data-speak-key="${escapeHTML(speakKey)}"
                data-speak-essay="${escapeHTML(sec.id)}"
                data-speak-label="朗读范文"
              >${isSpeaking ? "⏹ 停止朗读" : "朗读范文"}</button>`}</span>
            </div>
            ${essayTrOn
              ? `<div class="model-essay-body exam-passage-bilingual">${renderTranslationHTML(sec)}</div>`
              : `<div class="model-essay-body">${renderRichText(sec.modelEssay || "")}</div>`}
          </div>
          ${renderWritingGuideHTML(sec)}
        `;
      } else {
        modelHTML = `
          <div class="q-analysis-drawer q-drawer-locked">
            <span>手机号登录后免费查看满分范文并支持在线听读</span>
            <button type="button" class="btn btn-primary btn-xs" data-exam-login="1">立即登录解锁</button>
          </div>
        `;
      }
    }

    return `
      <div class="writing-workspace">
        <div class="writing-box-bar">
          <span class="writing-label">在线作文答题纸（实时自动保存草稿）</span>
          <span class="writing-word-count" id="wc_${escapeHTML(sec.id)}">${isChineseEssay ? `当前字数：<strong>${wordCount}</strong> 字` : `当前英文词数：<strong>${wordCount}</strong> 词`}</span>
        </div>
        <textarea
          class="writing-textarea"
          rows="9"
          data-essay-sec="${escapeHTML(sec.id)}"
          placeholder="${isChineseEssay ? "在这里开始中文作文写作，写完后可对照高分范文与讲义自查润色..." : "在这里开始英文写作，写完后可对照高分范文与写作讲义自查润色..."}"
        >${escapeHTML(essayText)}</textarea>
        <div class="writing-actions">
          <button type="button" class="btn btn-outline btn-sm" data-toggle-essay="${escapeHTML(sec.id)}">
            ${showModel ? (sec.writingGuide ? "收起范文与写作思路" : "收起高分范文") : (sec.writingGuide ? "查看满分范文 · 写作思路 · 翻译" : "查看高分范文与听读")}
          </button>
        </div>
        ${modelHTML}
      </div>
    `;
  }

  // ==================== 渲染整个大题卡片（含桌面端左文右题分栏阅读！） ====================
  function renderSectionCardHTML(sec, secIdx) {
    const qList = sec.questions || [];
    let secAnswered = 0;
    let secCorrect = 0;
    qList.forEach((q) => {
      const res = evaluateQuestion(sec, q, engineState.answers[qKey(sec.id, q.num)]);
      if (res.answered) secAnswered += 1;
      if (res.correct) secCorrect += 1;
    });

    const secGraded = isSectionGraded(sec.id);

    let questionsHTML = "";
    if (sec.type === "writing") {
      if (engineState.submitted && engineState.wrongOnly) return "";
      questionsHTML = renderWritingBodyHTML(sec, secIdx);
    } else {
      const renderedCards = qList.map((q) => renderQuestionCardHTML(sec, secIdx, q)).filter(Boolean);
      if (engineState.submitted && engineState.wrongOnly && renderedCards.length === 0) return "";
      questionsHTML = `<div class="exam-questions-list">${renderedCards.join("")}</div>`;
    }

    let optionBankHTML = "";
    if (sec.optionBank && sec.optionBank.length > 0) {
      let bankZh = null;
      const bankAnaOpen = isSectionGraded(sec.id) || engineState.showAllHandouts
        || qList.some((q) => engineState.openQuestionKeys.has(qKey(sec.id, q.num)));
      if (bankAnaOpen && isSectionUnlocked(secIdx) && Array.isArray(sec.sharedOptions)) {
        sec.sharedOptions.forEach((o) => {
          if (o && typeof o === "object" && o.key && o.zh) {
            bankZh = bankZh || {};
            bankZh[o.key] = o.zh;
          }
        });
      }
      const usedLetters = new Set();
      qList.forEach((q) => {
        const v = engineState.answers[qKey(sec.id, q.num)];
        if (v) usedLetters.add(getOptionLetter(v));
      });
      optionBankHTML = `
        <div class="option-bank-box">
          <div class="option-bank-title">备选选项池（已选选项自动标记）</div>
          <div class="option-bank-list">
            ${sec.optionBank.map((item) => {
              const letter = getOptionLetter(item);
              const used = usedLetters.has(letter);
              return `<div class="option-bank-item ${used ? "is-used" : ""}">${renderRichText(item)}${used ? `<span class="used-tag">已选</span>` : ""}${renderOptionZh(bankZh, letter)}</div>`;
            }).join("")}
          </div>
        </div>
      `;
    }

    const secVisualId = getSectionVisualId(engineState.paper, sec);
    const secVisualSVG = getIllustrationSVG(secVisualId);
    const secVisualHTML = secVisualSVG
      ? `
        <figure class="exam-sec-figure" data-zoom-svg="${escapeHTML(secVisualId)}" data-zoom-title="${escapeHTML(getShortSectionTitle(sec.title))} · 高清配图" title="点击放大查看高清图表">
          <div class="exam-sec-svg-wrap">${secVisualSVG}</div>
          <figcaption class="exam-q-figcaption">配套原卷图表 · 思维导图（点击放大查看）</figcaption>
        </figure>
      `
      : "";

    const passageHTML = renderPassageHTML(sec, secIdx);
    const canSplit = Boolean(sec.passage && sec.type !== "writing" && qList.length > 0);
    const useSplit = canSplit && engineState.prefs.splitView;

    const mainContentHTML = useSplit
      ? `
        <div class="exam-split-grid">
          <div class="exam-split-left">
            ${secVisualHTML}
            ${passageHTML}
            ${optionBankHTML}
          </div>
          <div class="exam-split-resizer" data-split-resizer="1" role="separator" aria-orientation="vertical" aria-label="拖动调节左文与右题宽度" title="按住左右拖动自由调节宽度 · 双击还原默认比例">
            <span class="split-resizer-grip" aria-hidden="true"></span>
            <span class="split-resizer-tip" aria-hidden="true"></span>
          </div>
          <div class="exam-split-right">
            ${questionsHTML}
          </div>
        </div>
      `
      : `
        ${secVisualHTML}
        ${passageHTML}
        ${optionBankHTML}
        ${questionsHTML}
      `;

    const secProgressText = sec.type === "writing"
      ? (engineState.essays[sec.id] && engineState.essays[sec.id].trim() ? "已写草稿" : "主观写作")
      : secGraded
      ? `答对 ${secCorrect}/${qList.length}`
      : `已答 ${secAnswered}/${qList.length}`;

    const checkBtnHTML = sec.type !== "writing" && !engineState.submitted
      ? `<button type="button" class="btn-sec-check ${secGraded ? "checked" : ""}" data-check-sec="${escapeHTML(sec.id)}">${secGraded ? "本题已核对" : "✓ 核对本大题"}</button>`
      : "";

    return `
      <section class="exam-section-card ${useSplit ? "is-split-section" : ""}" id="sec_${escapeHTML(sec.id)}" data-sec-id="${escapeHTML(sec.id)}">
        <div class="exam-section-header">
          <div class="exam-section-title-wrap">
            <span class="sec-type-badge">${getSectionTypeLabel(sec.type)}</span>
            <h3 class="exam-section-title">${escapeHTML(sec.title)}</h3>
          </div>
          <div class="exam-section-header-right">
            <span class="exam-section-prog ${secGraded ? "prog-graded" : ""}">${secProgressText}</span>
            ${checkBtnHTML}
          </div>
        </div>

        ${sec.instruction ? `<div class="exam-instruction">${renderRichText(sec.instruction)}</div>` : ""}
        ${mainContentHTML}
        ${renderSectionHandoutHTML(sec, secIdx)}
      </section>
    `;
  }

  // ==================== 渲染实时答题卡矩阵（桌面侧栏 & 手机抽屉共用） ====================
  function renderAnswerSheetInnerHTML(paper, stats) {
    const pct = stats.total > 0 ? Math.round((stats.answered / stats.total) * 100) : 0;
    const flagCount = engineState.flags.size;

    const groupsHTML = (paper.sections || []).map((sec) => {
      if (sec.type === "writing") {
        const hasDraft = Boolean(engineState.essays[sec.id] && engineState.essays[sec.id].trim());
        return `
          <div class="sheet-group">
            <div class="sheet-group-title">${escapeHTML(getShortSectionTitle(sec.title))}</div>
            <button type="button" class="sheet-essay-btn ${hasDraft ? "answered" : ""}" data-sheet-sec="${escapeHTML(sec.id)}">
              ${hasDraft ? "作文草稿已保存" : "前往书面表达"}
            </button>
          </div>
        `;
      }
      const secGraded = isSectionGraded(sec.id);
      const btns = (sec.questions || []).map((q) => {
        const key = qKey(sec.id, q.num);
        const val = engineState.answers[key] || "";
        const res = evaluateQuestion(sec, q, val);
        const flagged = engineState.flags.has(key);
        let cls = "sheet-num-btn";
        if (q.mode === "draw") {
          cls += " is-draw";
        } else if (secGraded && res.pending) {
          cls += res.answered ? " is-answered is-pending" : " is-pending";
        } else if (secGraded) {
          cls += res.correct ? " is-ok" : res.partial ? " is-partial" : " is-err";
        } else if (res.answered) {
          cls += " is-answered";
        }
        if (flagged) cls += " is-flagged";
        const subMap = { "1": "①", "2": "②", "3": "③", "4": "④", "5": "⑤", "6": "⑥" };
        const shortNum = String(q.num).replace(/\(([^)]+)\)/, (_, s) => subMap[s] || "." + s);
        return `<button type="button" class="${cls}" data-sheet-jump="${escapeHTML(sec.id)}::${escapeHTML(key)}" title="第 ${escapeHTML(q.num)} 题">${escapeHTML(shortNum)}</button>`;
      }).join("");

      return `
        <div class="sheet-group">
          <div class="sheet-group-title">${escapeHTML(getShortSectionTitle(sec.title))}</div>
          <div class="sheet-num-grid">${btns}</div>
        </div>
      `;
    }).join("");

    return `
      <div class="sheet-progress-card">
        <div class="sheet-prog-top">
          <span>作答进度 <strong>${stats.answered}/${stats.total}</strong></span>
          <span class="sheet-pct">${pct}%</span>
        </div>
        <div class="sheet-prog-track"><div class="sheet-prog-fill" style="width:${pct}%"></div></div>
        <div class="sheet-timer-row">
          <span class="sheet-timer-val"><strong data-timer-text>${formatTimer(engineState.elapsedSec)}</strong></span>
          <div class="sheet-timer-btns">
            <button type="button" class="mini-chip-btn" data-timer-toggle>${engineState.timerRunning ? "⏸ 暂停" : "▶ 继续"}</button>
            <button type="button" class="mini-chip-btn" data-timer-reset>归零</button>
          </div>
        </div>
      </div>

      <div class="sheet-prefs-bar">
        <button type="button" class="pref-chip ${engineState.prefs.splitView ? "active" : ""} hide-mobile-flex" data-pref-split title="阅读、完形开启左右双栏对照">
          ◫ ${engineState.prefs.splitView ? "左文右题" : "上下通栏"}
        </button>
        <button type="button" class="pref-chip ${engineState.prefs.theme === "paper" ? "active" : ""}" data-pref-theme="paper" title="切换护眼纸质背景">护眼</button>
        <button type="button" class="pref-chip ${engineState.prefs.theme === "dark" ? "active" : ""}" data-pref-theme="dark" title="切换暗夜护眼模式">暗色</button>
        <div class="pref-font-group" role="group" aria-label="自由调节正文字号">
          <button type="button" class="pref-chip" data-pref-font="-1" title="缩小字号（最小 14px）">A-</button>
          <button type="button" class="pref-chip pref-font-val" data-pref-font-reset="1" title="点击还原默认 17px 字号" data-font-size-val>${Math.min(24, Math.max(14, Number(engineState.prefs.fontSize) || 17))}px</button>
          <button type="button" class="pref-chip" data-pref-font="1" title="放大字号（最大 24px）">A+</button>
        </div>
        ${paper.subject === "语文"
          ? `<div class="pref-family-group is-4col" role="group" aria-label="语文试卷字体切换">
              <button type="button" class="pref-chip ${(engineState.prefs.cnFontFamily || "exam") === "exam" ? "active" : ""}" data-pref-family="exam" title="1:1 语文原卷体（题干宋体 + 选文楷体 + 标题黑体）">原卷</button>
              <button type="button" class="pref-chip ${engineState.prefs.cnFontFamily === "serif" ? "active" : ""}" data-pref-family="serif" title="全卷宋体（经典印刷感）">宋体</button>
              <button type="button" class="pref-chip ${engineState.prefs.cnFontFamily === "kai" ? "active" : ""}" data-pref-family="kai" title="全卷楷体（温润阅读感）">楷体</button>
              <button type="button" class="pref-chip ${engineState.prefs.cnFontFamily === "sans" ? "active" : ""}" data-pref-family="sans" title="全卷清朗屏显黑体">黑体</button>
            </div>`
          : `<div class="pref-family-group" role="group" aria-label="正文字体切换">
              <button type="button" class="pref-chip ${(engineState.prefs.fontFamily || "sans") === "sans" ? "active" : ""}" data-pref-family="sans" title="MiSans 清朗屏显黑体">黑体</button>
              <button type="button" class="pref-chip ${engineState.prefs.fontFamily === "serif" ? "active" : ""}" data-pref-family="serif" title="思源宋体（真题印刷感）">宋体</button>
              <button type="button" class="pref-chip ${engineState.prefs.fontFamily === "kai" ? "active" : ""}" data-pref-family="kai" title="霞鹜文楷温润阅读体">文楷</button>
            </div>`}
      </div>

      <div class="sheet-legend">
        <span><i class="lg-dot lg-ans"></i>已答</span>
        <span><i class="lg-dot lg-ok"></i>正确</span>
        <span><i class="lg-dot lg-err"></i>错题</span>
        <span><i class="lg-dot lg-flag"></i>存疑(${flagCount})</span>
      </div>

      <div class="sheet-groups-scroll">${groupsHTML}</div>

      <div class="sheet-footer-btns">
        ${!engineState.submitted
          ? `<button type="button" class="btn btn-primary btn-block btn-sm" data-exam-submit="1">✓ 交卷自动批改</button>`
          : `<button type="button" class="btn btn-outline btn-block btn-sm" data-exam-retry="1">清空重做本卷</button>`}
        <button type="button" class="btn btn-outline btn-block btn-sm" data-open-export="1">导出 Word 试卷 · 讲义</button>
      </div>
    `;
  }

  // ==================== 渲染整个刷题工作台 ====================
  function renderExamWorkspace() {
    const root = document.getElementById("examWorkspace");
    const paper = engineState.paper;
    if (!root || !paper) return;

    const stats = computePaperStats(paper, engineState.answers);
    const counts = getPaperMetaCounts(paper);
    const prov = getPaperProvenance(paper);
    const isFav = getBridge().isPaperFav(paper.id);
    const logged = isLoggedIn();

    // 应用护眼主题、阅读字体、自由字号、宽屏答题卡状态与可拖拽分栏比例
    const curFontSize = Math.min(24, Math.max(14, Number(engineState.prefs.fontSize) || 17));
    const curSplitRatio = Math.min(68, Math.max(32, Number(engineState.prefs.splitRatio) || 52));
    root.dataset.theme = engineState.prefs.theme || "light";
    root.dataset.subject = paper.subject || "";
    root.dataset.font = paper.subject === "语文"
      ? (engineState.prefs.cnFontFamily || "exam")
      : (engineState.prefs.fontFamily || "sans");
    root.dataset.sheet = engineState.prefs.sheetCollapsed ? "collapsed" : "open";
    root.style.setProperty("--exam-font-size", `${curFontSize}px`);
    root.style.setProperty("--exam-split-left", `${curSplitRatio}%`);

    const sectionsToRender = paper.sections
      .map((sec, idx) => ({ sec, idx }))
      .filter(({ sec }) => engineState.activeSectionId === "all" || sec.id === engineState.activeSectionId);

    const renderedSectionsHTML = sectionsToRender
      .map(({ sec, idx }) => renderSectionCardHTML(sec, idx))
      .filter(Boolean)
      .join("");

    let resultBannerHTML = "";
    if (engineState.submitted && stats.gradable === 0) {
      resultBannerHTML = `
        <div class="exam-result-banner result-pending">
          <div class="result-score-circle">
            <span class="result-pct">${stats.answered}</span>
            <span class="result-sub">已作答</span>
          </div>
          <div class="result-info">
            <h3>已交卷保存：共作答 <strong>${stats.answered}</strong> / ${stats.total} 题 · 用时 ${formatTimer(engineState.elapsedSec)}</h3>
            <p>本套试卷暂未附官方参考答案，为确保绝对准确，答案将经名师逐题精算核验后统一补录。您的作答已保存，补录后可直接核对批改。</p>
            <div class="result-actions">
              <button type="button" class="btn btn-outline btn-sm" id="examRetryBtn">清空重做</button>
            </div>
          </div>
        </div>
      `;
    } else if (engineState.submitted) {
      let comment = "错题已自动沉淀至【我的错题本】，建议逐题复盘名师讲义彻底吃透！";
      if (stats.accuracy >= 90) comment = "表现惊艳！稳居济南期末顶尖梯队，复查细节稳拿满分！";
      else if (stats.accuracy >= 75) comment = "基础扎实！重点复习错题下方的考点讲义即可快速冲刺高分段！";
      else if (stats.accuracy >= 60) comment = "已经达标！建议点击“只看错题”或导出专属错题 Word 讲义集中突破！";
      if (stats.pending > 0) comment += `（另有 ${stats.pending} 题官方答案待补录，暂不计分。）`;
      const wrongTotal = stats.gradable - stats.correct;

      resultBannerHTML = `
        <div class="exam-result-banner">
          <div class="result-score-circle">
            <span class="result-pct">${stats.accuracy}%</span>
            <span class="result-sub">正确率</span>
          </div>
          <div class="result-info">
            <h3>自动批改完成：答对 <strong>${stats.correct}</strong> / ${stats.gradable} 题 · 用时 ${formatTimer(engineState.elapsedSec)}</h3>
            <p>${comment}</p>
            <div class="result-actions">
              <button type="button" class="btn ${engineState.wrongOnly ? "btn-primary" : "btn-outline"} btn-sm" id="examWrongOnlyBtn">
                ${engineState.wrongOnly ? "查看全卷" : `只看错题 (${wrongTotal})`}
              </button>
              ${wrongTotal > 0 ? `<button type="button" class="btn btn-outline btn-sm" id="examDlWrongBtn">导出错题巩固卷(.doc)</button>` : ""}
              <button type="button" class="btn btn-primary btn-sm" id="examBannerDownloadFullBtn">导出全卷讲义版(.doc)</button>
              <button type="button" class="btn btn-outline btn-sm" id="examRetryBtn">清空重做</button>
            </div>
          </div>
        </div>
      `;
    }

    const tabsHTML = `
      <button type="button" class="sec-jump-pill ${engineState.activeSectionId === "all" ? "active" : ""}" data-sec-tab="all">
        全卷 (${paper.sections.length}大题)
      </button>
      ${paper.sections.map((sec) => {
        const qs = sec.questions || [];
        let done = 0;
        qs.forEach((q) => {
          if (String(engineState.answers[qKey(sec.id, q.num)] || "").trim()) done += 1;
        });
        const badge = sec.type === "writing" ? "写作" : `${done}/${qs.length}`;
        return `
          <button type="button" class="sec-jump-pill ${engineState.activeSectionId === sec.id ? "active" : ""}" data-sec-tab="${escapeHTML(sec.id)}">
            ${escapeHTML(getShortSectionTitle(sec.title))} <span class="sec-jump-cnt">${badge}</span>
          </button>
        `;
      }).join("")}
    `;

    const sheetInnerHTML = renderAnswerSheetInnerHTML(paper, stats);

    root.innerHTML = `
      <!-- 顶部吸顶工作栏（桌面丰富 / 手机极简50px单行！） -->
      <div class="exam-sticky-bar">
        <div class="exam-studio-wrap exam-sticky-inner">
          <div class="exam-sticky-left">
            <button type="button" class="btn btn-outline btn-xs" id="examBackBtn">← 返回</button>
            <div class="exam-sticky-title-box">
              <div class="exam-sticky-title">${escapeHTML(paper.shortTitle || paper.title)}</div>
              <div class="exam-sticky-prog">
                ${engineState.submitted
                  ? (stats.gradable === 0
                    ? `已交卷 ${stats.answered}/${stats.total}（答案待补录）`
                    : `正确 ${stats.correct}/${stats.gradable}（${stats.accuracy}%）`)
                  : `已答 ${stats.answered}/${stats.total} 题`}
                · <span data-timer-text>${formatTimer(engineState.elapsedSec)}</span>
              </div>
            </div>
          </div>

          <div class="exam-sticky-actions hide-mobile">
            <div class="sticky-font-ctl" role="group" aria-label="快速调节字号">
              <button type="button" class="sticky-ctl-btn" data-pref-font="-1" title="缩小字号（最小 14px）">A-</button>
              <button type="button" class="sticky-ctl-val" data-pref-font-reset="1" title="点击还原默认 17px 字号" data-font-size-val>${curFontSize}px</button>
              <button type="button" class="sticky-ctl-btn" data-pref-font="1" title="放大字号（最大 24px）">A+</button>
            </div>
            <button type="button" class="btn btn-outline btn-sm ${engineState.prefs.sheetCollapsed ? "btn-sheet-expand" : ""}" data-toggle-sheet-rail="1" title="收起或展开右侧答题卡，自由切换宽幕视野">
              <span data-sheet-toggle-label>${engineState.prefs.sheetCollapsed ? "⇤ 展开答题卡" : "收起答题卡 ⇥"}</span>
            </button>
            ${!engineState.submitted
              ? `<button type="button" class="btn btn-primary btn-sm" data-exam-submit="1">✓ 交卷批改</button>`
              : `<button type="button" class="btn btn-outline btn-sm" data-exam-retry="1">重做</button>`}
            <button type="button" class="btn btn-outline btn-sm ${engineState.showAllHandouts ? "active" : ""}" data-toggle-all-ana="1">
              ${engineState.showAllHandouts ? "收起全卷解析" : "全卷解析讲义"}
            </button>
            <button type="button" class="btn btn-outline btn-sm" data-open-export="1">导出 Word · PDF</button>
            <button type="button" class="btn btn-outline btn-sm" id="examTopFavBtn">${isFav ? "★ 已收藏" : "☆ 收藏"}</button>
          </div>

          <button type="button" class="btn btn-outline btn-xs show-mobile-only" data-open-sheet="1">
            答题卡 ${stats.answered}/${stats.total}
          </button>
        </div>
      </div>

      <!-- 主工作区：左侧大题内容 + 右侧固定答题卡侧栏 -->
      <div class="exam-studio-wrap exam-studio-grid">
        <div class="exam-main-col">
          <header class="exam-paper-header">
            <div class="exam-paper-badges">
              <span class="tag tag-subject tag-subj-${escapeHTML(paper.subject)}">${escapeHTML(paper.subject)}</span>
              <span class="tag tag-grade">${escapeHTML(paper.grade)} · ${escapeHTML(paper.term)}</span>
              <span class="tag tag-district">${escapeHTML(paper.district)}</span>
              <span class="tag tag-year">${escapeHTML(paper.year)}</span>
            </div>
            <h1 class="exam-paper-title" title="${escapeHTML(paper.title)}">${escapeHTML(cleanPaperTitle(paper.title))}</h1>
            <div class="exam-meta-line">
              <span>${escapeHTML(prov.sourceOrg)}</span>
              <span class="meta-opt">${escapeHTML(prov.examDate || `${prov.year}年`)}</span>
              <span title="${escapeHTML(paper.examTime)}">${escapeHTML(String(paper.examTime || "").replace(/（[^）]*）/g, "").trim())}</span>
              <span>${counts.qCount} 题${counts.writingCount ? ` + ${counts.writingCount} 作文` : ""}</span>
              ${counts.handoutCount ? `<span class="meta-opt">${counts.handoutCount} 份讲义</span>` : ""}
              ${counts.visualCount > 0 ? `<span class="meta-opt">${counts.visualCount} 幅原卷插图</span>` : ""}
            </div>
            ${paper.summary ? `
              <details class="exam-summary-fold">
                <summary>试卷简介</summary>
                <p class="exam-paper-summary">${escapeHTML(paper.summary)}</p>
              </details>
            ` : ""}
            ${!logged ? `
              <div class="exam-guest-tip">
                <span>可免费作答、自动批改、导出原卷；前两大题的解析可直接查看。</span>
                <button type="button" class="btn-link" data-exam-login="1">登录后查看全部解析</button>
              </div>
            ` : ""}
          </header>

          ${resultBannerHTML}

          <nav class="exam-section-tabs" aria-label="大题导航">
            ${tabsHTML}
          </nav>

          <div class="exam-sections-wrap">
            ${renderedSectionsHTML || `
              <div class="empty-state">
                <div class="empty-icon"></div>
                <h3>太棒了，当前视图下没有错题！</h3>
                <p>全部客观题与填空题均已答对，点击下方可查看全卷讲义进一步巩固。</p>
                <button type="button" class="btn btn-primary" id="examShowAllAfterEmptyBtn">查看全部题目与讲义</button>
              </div>
            `}
          </div>

          <div class="exam-footer-actions">
            ${!engineState.submitted
              ? `<button type="button" class="btn btn-primary" data-exam-submit="1">✓ 提交全卷并自动批改</button>`
              : `<button type="button" class="btn btn-outline" data-exam-retry="1">清空重做本卷</button>`}
            <button type="button" class="btn btn-outline" data-open-export="1">导出印刷级 Word · PDF</button>
          </div>
        </div>

        <!-- 桌面端固定右侧答题卡面板 -->
        <aside class="exam-sheet-sidebar" aria-label="实时答题卡">
          <div class="sheet-sidebar-header">
            <span>实时答题卡</span>
            <button type="button" class="sheet-collapse-btn" data-toggle-sheet-rail="1" title="收起右侧答题卡，获得更宽阔的刷题视野">收起 ⇥</button>
          </div>
          ${sheetInnerHTML}
        </aside>
      </div>

      <!-- 手机端底部单手快捷悬浮工具栏 -->
      <div class="mobile-exam-dock">
        <button type="button" class="dock-btn" data-open-sheet="1">
          <span class="dock-ico"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg></span><span>答题卡</span>
        </button>
        <button type="button" class="dock-btn ${engineState.showAllHandouts ? "active" : ""}" data-toggle-all-ana="1">
          <span class="dock-ico"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/></svg></span><span>${engineState.showAllHandouts ? "收起解析" : "全卷解析"}</span>
        </button>
        <button type="button" class="dock-btn" data-open-export="1">
          <span class="dock-ico"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span><span>导出Word</span>
        </button>
        ${!engineState.submitted
          ? `<button type="button" class="dock-btn dock-primary" data-exam-submit="1"><span class="dock-ico">✓</span><span>交卷批改</span></button>`
          : `<button type="button" class="dock-btn dock-primary" data-exam-retry="1"><span class="dock-ico"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg></span><span>重新刷题</span></button>`}
      </div>

      <!-- 手机端底部滑出式答题卡抽屉 -->
      <div class="mobile-sheet-backdrop ${engineState.mobileSheetOpen ? "" : "hidden"}" id="mobileSheetBackdrop">
        <div class="mobile-sheet-drawer">
          <div class="mobile-sheet-head">
            <h3>答题卡与护眼设置</h3>
            <button type="button" class="modal-close" data-close-sheet="1" aria-label="关闭">&times;</button>
          </div>
          <div class="mobile-sheet-body">
            ${sheetInnerHTML}
          </div>
        </div>
      </div>
    `;

    bindExamWorkspaceEvents(root);
    if (engineState.zoomSpotlight) applyZoomSpotlight();
    root.classList.toggle("hide-gram", engineState.prefs.showGrammar === false);
    if (engineState.readAll) updateReadAllUI();
  }

  // ==================== 跳转与事件绑定 ====================
  function jumpToQuestion(secId, key) {
    engineState.mobileSheetOpen = false;
    if (engineState.activeSectionId !== "all" && engineState.activeSectionId !== secId) {
      engineState.activeSectionId = secId;
      renderExamWorkspace();
    } else {
      const bd = document.getElementById("mobileSheetBackdrop");
      if (bd) bd.classList.add("hidden");
    }
    setTimeout(() => {
      const card = document.getElementById(`qcard_${key}`) || document.getElementById(`sec_${secId}`);
      if (card) {
        card.scrollIntoView({ behavior: "smooth", block: "center" });
        card.classList.add("q-highlight-flash");
        setTimeout(() => card.classList.remove("q-highlight-flash"), 900);
        const input = card.querySelector("input");
        if (input) input.focus({ preventScroll: true });
      }
    }, 40);
  }

  function submitFullPaper() {
    engineState.submitted = true;
    engineState.showAllHandouts = true;
    engineState.mobileSheetOpen = false;
    engineState.timerRunning = false;
    stopTimerHandle();
    const wrongAdded = recordWrongQuestions(engineState.paper);
    savePaperProgress();
    renderExamWorkspace();
    window.scrollTo({ top: 0, behavior: "smooth" });
    const stats = computePaperStats(engineState.paper, engineState.answers);
    if (stats.gradable === 0) {
      getBridge().showToast(`已交卷并保存作答（${stats.answered}/${stats.total}）！本卷官方答案待补录，补录后可直接核对批改`);
      return;
    }
    const extra = wrongAdded > 0 ? `，${wrongAdded} 道错题已自动加入错题本` : "，全对太棒了";
    const pendingNote = stats.pending > 0 ? `（另有 ${stats.pending} 题官方答案待补录，暂不计分）` : "";
    getBridge().showToast(`批改完成！正确率 ${stats.accuracy}%（${stats.correct}/${stats.gradable}）${extra}${pendingNote}`);
  }

  function retryFullPaper() {
    stopSpeech();
    engineState.answers = {};
    engineState.submitted = false;
    engineState.wrongOnly = false;
    engineState.checkedSections.clear();
    engineState.openQuestionKeys.clear();
    engineState.transMode = {};
    engineState.mobileSheetOpen = false;
    engineState.elapsedSec = 0;
    savePaperProgress();
    renderExamWorkspace();
    startTimer();
    window.scrollTo({ top: 0, behavior: "smooth" });
    getBridge().showToast("已清空作答记录并重新开始计时");
  }

  function bindExamWorkspaceEvents(root) {
    const backBtn = root.querySelector("#examBackBtn");
    if (backBtn) backBtn.addEventListener("click", closePaper);

    const topFav = root.querySelector("#examTopFavBtn");
    if (topFav) {
      topFav.addEventListener("click", () => {
        getBridge().toggleFavPaper(engineState.paper.id);
        renderExamWorkspace();
      });
    }

    const wrongOnlyBtn = root.querySelector("#examWrongOnlyBtn");
    if (wrongOnlyBtn) {
      wrongOnlyBtn.addEventListener("click", () => {
        engineState.wrongOnly = !engineState.wrongOnly;
        renderExamWorkspace();
      });
    }

    const dlWrongBtn = root.querySelector("#examDlWrongBtn");
    if (dlWrongBtn) {
      dlWrongBtn.addEventListener("click", () => downloadPaperWord(engineState.paper, "wrong"));
    }

    const bannerFullBtn = root.querySelector("#examBannerDownloadFullBtn");
    if (bannerFullBtn) {
      bannerFullBtn.addEventListener("click", () => downloadPaperWord(engineState.paper, "full"));
    }

    const retryBtn = root.querySelector("#examRetryBtn");
    if (retryBtn) retryBtn.addEventListener("click", retryFullPaper);

    const showAllEmpty = root.querySelector("#examShowAllAfterEmptyBtn");
    if (showAllEmpty) {
      showAllEmpty.addEventListener("click", () => {
        engineState.wrongOnly = false;
        renderExamWorkspace();
      });
    }

    root.onclick = (e) => {
      if (e.target && e.target.id === "mobileSheetBackdrop") {
        engineState.mobileSheetOpen = false;
        e.target.classList.add("hidden");
        return;
      }

      const closeSheet = e.target.closest("[data-close-sheet]");
      if (closeSheet) {
        engineState.mobileSheetOpen = false;
        const bd = document.getElementById("mobileSheetBackdrop");
        if (bd) bd.classList.add("hidden");
        return;
      }

      const openSheet = e.target.closest("[data-open-sheet]");
      if (openSheet) {
        engineState.mobileSheetOpen = true;
        const bd = document.getElementById("mobileSheetBackdrop");
        if (bd) bd.classList.remove("hidden");
        return;
      }

      const openExport = e.target.closest("[data-open-export]");
      if (openExport) {
        engineState.mobileSheetOpen = false;
        const bd = document.getElementById("mobileSheetBackdrop");
        if (bd) bd.classList.add("hidden");
        openExportModal(engineState.paper.id);
        return;
      }

      const submitBtn = e.target.closest("[data-exam-submit]");
      if (submitBtn) {
        submitFullPaper();
        return;
      }

      const retryTrigger = e.target.closest("[data-exam-retry]");
      if (retryTrigger) {
        retryFullPaper();
        return;
      }

      const toggleAllAna = e.target.closest("[data-toggle-all-ana]");
      if (toggleAllAna) {
        engineState.showAllHandouts = !engineState.showAllHandouts;
        renderExamWorkspace();
        return;
      }

      const zoomSol = e.target.closest("[data-zoom-sol]");
      if (zoomSol) {
        openZoomModal("", zoomSol.dataset.zoomTitle, zoomSol, zoomSol.innerHTML);
        return;
      }

      const zoomEl = e.target.closest("[data-zoom-svg]");
      if (zoomEl) {
        openZoomModal(zoomEl.dataset.zoomSvg, zoomEl.dataset.zoomTitle, zoomEl);
        return;
      }

      const loginBtn = e.target.closest("[data-exam-login]");
      if (loginBtn) {
        getBridge().openAuthModal();
        return;
      }

      const timerToggle = e.target.closest("[data-timer-toggle]");
      if (timerToggle) {
        toggleTimer();
        return;
      }

      const timerReset = e.target.closest("[data-timer-reset]");
      if (timerReset) {
        resetTimer();
        return;
      }

      const prefSplit = e.target.closest("[data-pref-split]");
      if (prefSplit) {
        engineState.prefs.splitView = !engineState.prefs.splitView;
        savePrefs();
        renderExamWorkspace();
        return;
      }

      const prefTheme = e.target.closest("[data-pref-theme]");
      if (prefTheme) {
        const targetTheme = prefTheme.dataset.prefTheme;
        engineState.prefs.theme = engineState.prefs.theme === targetTheme ? "light" : targetTheme;
        savePrefs();
        renderExamWorkspace();
        return;
      }

      const prefFamily = e.target.closest("[data-pref-family]");
      if (prefFamily) {
        const fam = prefFamily.dataset.prefFamily || "sans";
        if (engineState.paper && engineState.paper.subject === "语文") {
          engineState.prefs.cnFontFamily = fam;
        } else {
          engineState.prefs.fontFamily = fam;
        }
        savePrefs();
        root.dataset.font = fam;
        root.querySelectorAll("[data-pref-family]").forEach((b) => {
          b.classList.toggle("active", b.dataset.prefFamily === fam);
        });
        const names = {
          exam: "1:1 语文原卷体（题干宋体 + 选文楷体 + 标题黑体）",
          sans: "清朗黑体",
          serif: "书香宋体（真题印刷感）",
          kai: "温润楷体（护眼教辅感）"
        };
        getBridge().showToast(`已切换至「${names[fam] || fam}」排版`);
        return;
      }

      const prefFontReset = e.target.closest("[data-pref-font-reset]");
      if (prefFontReset) {
        engineState.prefs.fontSize = 17;
        savePrefs();
        root.style.setProperty("--exam-font-size", "17px");
        root.querySelectorAll("[data-font-size-val]").forEach((el) => { el.textContent = "17px"; });
        getBridge().showToast("正文字号已还原为默认 17px");
        return;
      }

      const prefFont = e.target.closest("[data-pref-font]");
      if (prefFont) {
        const delta = Number(prefFont.dataset.prefFont) || 0;
        const cur = Number(engineState.prefs.fontSize) || 17;
        const next = Math.min(24, Math.max(14, cur + delta));
        engineState.prefs.fontSize = next;
        savePrefs();
        root.style.setProperty("--exam-font-size", `${next}px`);
        root.querySelectorAll("[data-font-size-val]").forEach((el) => { el.textContent = `${next}px`; });
        getBridge().showToast(`正文字号已调整为 ${next}px（支持 14–24px 自由缩放）`);
        return;
      }

      const toggleSheetRail = e.target.closest("[data-toggle-sheet-rail]");
      if (toggleSheetRail) {
        engineState.prefs.sheetCollapsed = !engineState.prefs.sheetCollapsed;
        savePrefs();
        root.dataset.sheet = engineState.prefs.sheetCollapsed ? "collapsed" : "open";
        root.querySelectorAll("[data-sheet-toggle-label]").forEach((el) => {
          el.textContent = engineState.prefs.sheetCollapsed ? "⇤ 展开答题卡" : "收起答题卡 ⇥";
        });
        root.querySelectorAll("[data-toggle-sheet-rail]").forEach((btn) => {
          if (btn.classList.contains("btn")) {
            btn.classList.toggle("btn-sheet-expand", engineState.prefs.sheetCollapsed);
          }
        });
        getBridge().showToast(engineState.prefs.sheetCollapsed ? "已收起答题卡，进入超宽沉浸刷题视野" : "已展开右侧实时答题卡");
        return;
      }

      const checkSecBtn = e.target.closest("[data-check-sec]");
      if (checkSecBtn) {
        const secId = checkSecBtn.dataset.checkSec;
        if (engineState.checkedSections.has(secId)) {
          engineState.checkedSections.delete(secId);
        } else {
          engineState.checkedSections.add(secId);
          const wrongAdded = recordWrongQuestions(engineState.paper, secId);
          const secObj = (engineState.paper.sections || []).find((s) => s.id === secId);
          const secQs = secObj && secObj.questions ? secObj.questions.filter((q) => q.mode !== "draw") : [];
          const secPending = secQs.filter((q) => isAnswerPending(q)).length;
          if (secQs.length > 0 && secPending === secQs.length) {
            getBridge().showToast("本大题官方答案待补录，作答已保存，补录后可直接核对");
          } else if (wrongAdded > 0) {
            getBridge().showToast(`本大题核对完成，${wrongAdded} 道错题已自动收录至错题本`);
          } else {
            getBridge().showToast(secPending > 0 ? `本大题已核对题目全部答对（${secPending} 题答案待补录）` : "太棒了！本大题全部答对！");
          }
        }
        savePaperProgress();
        renderExamWorkspace();
        return;
      }

      const sheetJump = e.target.closest("[data-sheet-jump]");
      if (sheetJump) {
        const [secId, key] = sheetJump.dataset.sheetJump.split("::");
        jumpToQuestion(secId, key);
        return;
      }

      const sheetSec = e.target.closest("[data-sheet-sec]");
      if (sheetSec) {
        const secId = sheetSec.dataset.sheetSec;
        jumpToQuestion(secId, "");
        return;
      }

      const secTab = e.target.closest("[data-sec-tab]");
      if (secTab) {
        engineState.activeSectionId = secTab.dataset.secTab;
        renderExamWorkspace();
        return;
      }

      const flagBtn = e.target.closest("[data-flag-q]");
      if (flagBtn) {
        const key = flagBtn.dataset.flagQ;
        if (engineState.flags.has(key)) engineState.flags.delete(key);
        else engineState.flags.add(key);
        savePaperProgress();
        renderExamWorkspace();
        return;
      }

      const multiBtn = e.target.closest("[data-toggle-multi-q]");
      if (multiBtn) {
        const key = multiBtn.dataset.toggleMultiQ;
        const letter = multiBtn.dataset.chooseVal;
        const cur = new Set(parseMultiLetters(engineState.answers[key]));
        if (cur.has(letter)) cur.delete(letter);
        else cur.add(letter);
        engineState.answers[key] = Array.from(cur).sort().join("");
        savePaperProgress();
        renderExamWorkspace();
        return;
      }

      const chooseBtn = e.target.closest("[data-choose-q]");
      if (chooseBtn) {
        const key = chooseBtn.dataset.chooseQ;
        const val = chooseBtn.dataset.chooseVal;
        engineState.answers[key] = val;
        savePaperProgress();
        renderExamWorkspace();
        return;
      }

      const readAllBtn = e.target.closest("[data-read-all]");
      if (readAllBtn) {
        startReadAll(readAllBtn.dataset.readAll, readAllBtn);
        return;
      }

      const gramToggle = e.target.closest("[data-toggle-gram]");
      if (gramToggle) {
        engineState.prefs.showGrammar = engineState.prefs.showGrammar === false;
        savePrefs();
        renderExamWorkspace();
        return;
      }

      const gramJump = e.target.closest("[data-gram-jump]");
      if (gramJump) {
        const [sid, si] = String(gramJump.dataset.gramJump).split("|");
        const el = [...root.querySelectorAll(".tr-sent[data-tr-i]")].find((x) => x.dataset.trSec === sid && x.dataset.trI === si);
        if (el) {
          el.scrollIntoView({ block: "center", behavior: "smooth" });
          el.classList.remove("vb-flash"); void el.offsetWidth; el.classList.add("vb-flash");
        }
        return;
      }

      const transBtn = e.target.closest("[data-toggle-trans]");
      if (transBtn) {
        const secId = transBtn.dataset.toggleTrans;
        const sec = (engineState.paper && engineState.paper.sections || []).find((x) => x.id === secId);
        if (sec) {
          engineState.transMode[secId] = isTranslationOn(sec) ? "off" : "on";
          renderExamWorkspace();
        }
        return;
      }

      const toggleQBtn = e.target.closest("[data-toggle-q-ana]");
      if (toggleQBtn) {
        const key = toggleQBtn.dataset.toggleQAna;
        if (engineState.openQuestionKeys.has(key)) engineState.openQuestionKeys.delete(key);
        else engineState.openQuestionKeys.add(key);
        renderExamWorkspace();
        return;
      }

      const jumpBlank = e.target.closest("[data-jump-q]");
      if (jumpBlank) {
        const key = jumpBlank.dataset.jumpQ;
        const secId = key.split("__")[0];
        jumpToQuestion(secId, key);
        return;
      }

      const handoutHeader = e.target.closest("[data-toggle-handout]");
      if (handoutHeader) {
        const secId = handoutHeader.dataset.toggleHandout;
        const hSec = ((engineState.paper && engineState.paper.sections) || []).find((x) => x && x.id === secId);
        const hSet = hSec && !isHandoutRevealed(hSec) ? engineState.peekedHandouts : engineState.collapsedHandouts;
        if (hSet.has(secId)) hSet.delete(secId);
        else hSet.add(secId);
        renderExamWorkspace();
        return;
      }

      const toggleEssayBtn = e.target.closest("[data-toggle-essay]");
      if (toggleEssayBtn) {
        const secId = toggleEssayBtn.dataset.toggleEssay;
        if (engineState.openEssaySections.has(secId)) engineState.openEssaySections.delete(secId);
        else engineState.openEssaySections.add(secId);
        renderExamWorkspace();
        return;
      }

      const speakPassageBtn = e.target.closest("[data-speak-passage]");
      if (speakPassageBtn) {
        const secId = speakPassageBtn.dataset.speakPassage;
        const sec = engineState.paper.sections.find((s) => s.id === secId);
        if (sec && sec.passage) {
          toggleSpeakText(speakPassageBtn.dataset.speakKey, sec.passage, speakPassageBtn);
        }
        return;
      }

      const speakEssayBtn = e.target.closest("[data-speak-essay]");
      if (speakEssayBtn) {
        const secId = speakEssayBtn.dataset.speakEssay;
        const sec = engineState.paper.sections.find((s) => s.id === secId);
        if (sec && sec.modelEssay) {
          toggleSpeakText(speakEssayBtn.dataset.speakKey, sec.modelEssay, speakEssayBtn);
        }
      }
    };

    root.oninput = (e) => {
      const fillInput = e.target.closest("[data-fill-q]");
      if (fillInput) {
        const key = fillInput.dataset.fillQ;
        engineState.answers[key] = fillInput.value;
        savePaperProgress();
        const val = fillInput.value.trim();
        const blankBtn = root.querySelector(`[data-jump-q="${CSS.escape(key)}"]`);
        if (blankBtn) {
          const num = key.split("__")[1];
          blankBtn.classList.toggle("filled", Boolean(val));
          blankBtn.innerHTML = val
            ? `<span class="blank-num">${escapeHTML(num)}</span><span class="blank-val">${escapeHTML(val)}</span>`
            : `<span class="blank-num">${escapeHTML(num)}</span><span class="blank-placeholder">______</span>`;
        }
        // 同步答题卡按钮与顶部计数，无需整页重绘
        const stats = computePaperStats(engineState.paper, engineState.answers);
        root.querySelectorAll(`[data-sheet-jump$="::${CSS.escape(key)}"]`).forEach((b) => {
          b.classList.toggle("is-answered", Boolean(val));
        });
        const progEl = root.querySelector(".exam-sticky-prog");
        if (progEl && !engineState.submitted) {
          progEl.innerHTML = `已答 ${stats.answered}/${stats.total} 题 · <span data-timer-text>${formatTimer(engineState.elapsedSec)}</span>`;
        }
        return;
      }

      const essayArea = e.target.closest("[data-essay-sec]");
      if (essayArea) {
        const secId = essayArea.dataset.essaySec;
        engineState.essays[secId] = essayArea.value;
        savePaperProgress();
        const wcEl = document.getElementById(`wc_${secId}`);
        if (wcEl) {
          const isCn = engineState.paper && engineState.paper.subject === "语文";
          wcEl.innerHTML = isCn
            ? `当前字数：<strong>${essayArea.value.replace(/\s+/g, "").length}</strong> 字`
            : `当前英文词数：<strong>${countEnglishWords(essayArea.value)}</strong> 词`;
        }
      }
    };

    // 填空题按 Enter 自动跳到下一道填空题
    root.onkeydown = (e) => {
      if (e.key === "Enter" && e.target && e.target.matches("[data-fill-q]")) {
        e.preventDefault();
        const inputs = Array.from(root.querySelectorAll("[data-fill-q]"));
        const idx = inputs.indexOf(e.target);
        if (idx >= 0 && idx + 1 < inputs.length) {
          inputs[idx + 1].focus();
          inputs[idx + 1].scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    };

    // 左文右题分栏自由拖拽调宽（32%–68% 实时 60fps 缩放，双击还原默认 52%）
    root.onpointerdown = (e) => {
      const handle = e.target.closest("[data-split-resizer]");
      if (!handle || e.button !== 0) return;
      const grid = handle.closest(".exam-split-grid");
      if (!grid) return;
      e.preventDefault();
      const rect = grid.getBoundingClientRect();
      if (rect.width < 400) return;

      handle.classList.add("is-dragging");
      document.body.classList.add("is-split-resizing");
      const tip = handle.querySelector(".split-resizer-tip");

      let latestRatio = Number(engineState.prefs.splitRatio) || 52;
      const updateFromX = (clientX) => {
        const rawPct = ((clientX - rect.left) / rect.width) * 100;
        const clamped = Math.round(Math.min(68, Math.max(32, rawPct)) * 10) / 10;
        latestRatio = clamped;
        root.style.setProperty("--exam-split-left", `${clamped}%`);
        if (tip) tip.textContent = `${Math.round(clamped)}% · ${Math.round(100 - clamped)}%`;
      };

      updateFromX(e.clientX);
      try { handle.setPointerCapture(e.pointerId); } catch {}

      const onMove = (ev) => updateFromX(ev.clientX);
      const onUp = () => {
        handle.classList.remove("is-dragging");
        document.body.classList.remove("is-split-resizing");
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
        engineState.prefs.splitRatio = latestRatio;
        savePrefs();
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    };

    root.ondblclick = (e) => {
      const handle = e.target.closest("[data-split-resizer]");
      if (!handle) return;
      engineState.prefs.splitRatio = 52;
      savePrefs();
      root.style.setProperty("--exam-split-left", "52%");
      getBridge().showToast("已还原左文右题默认宽度（52% · 48%）");
    };
  }

  // ==================== 打开 / 关闭工作台 ====================
  function openPaper(paperId, targetSecId, targetQNum) {
    const papers = window.JINAN_PAPERS || [];
    const paper = papers.find((p) => p.id === paperId);
    if (!paper) return;

    stopSpeech();
    stopTimerHandle();
    const saved = loadPaperProgress(paperId);
    engineState.paper = paper;
    engineState.activeSectionId = targetSecId || "all";
    engineState.answers = saved && saved.answers ? { ...saved.answers } : {};
    engineState.essays = saved && saved.essays ? { ...saved.essays } : {};
    engineState.flags = new Set(saved && Array.isArray(saved.flags) ? saved.flags : []);
    engineState.checkedSections = new Set(saved && Array.isArray(saved.checkedSections) ? saved.checkedSections : []);
    engineState.elapsedSec = saved && typeof saved.elapsedSec === "number" ? saved.elapsedSec : 0;
    engineState.submitted = Boolean(saved && saved.submitted);
    engineState.wrongOnly = false;
    engineState.showAllHandouts = engineState.submitted;
    engineState.openQuestionKeys = new Set();
    engineState.transMode = {};
    engineState.openEssaySections = new Set();
    engineState.collapsedHandouts = new Set();
    engineState.peekedHandouts = new Set();
    engineState.mobileSheetOpen = false;

    document.body.classList.add("exam-mode-active");
    const root = document.getElementById("examWorkspace");
    if (root) root.classList.remove("hidden");

    renderExamWorkspace();
    if (!engineState.submitted) startTimer();

    if (targetSecId && targetQNum !== undefined && targetQNum !== null) {
      jumpToQuestion(targetSecId, qKey(targetSecId, targetQNum));
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function closePaper() {
    closeZoomModal();
    stopSpeech();
    stopTimerHandle();
    engineState.timerRunning = false;
    if (engineState.paper) savePaperProgress();
    engineState.paper = null;
    engineState.mobileSheetOpen = false;
    document.body.classList.remove("exam-mode-active");
    const root = document.getElementById("examWorkspace");
    if (root) {
      root.classList.add("hidden");
      root.innerHTML = "";
    }
    getBridge().onExamClosed();
  }

  function refreshIfOpen() {
    if (engineState.paper) renderExamWorkspace();
  }

  function getCurrentPaper() {
    return engineState.paper;
  }

  // 单词本“回到原文”：打开试卷 → 展开该大题的逐句翻译（作文则展开范文）→ 滚动并高亮例句
  function openPaperAt(paperId, secId, sentenceEn) {
    openPaper(paperId);
    const paper = engineState.paper;
    if (!paper || paper.id !== paperId) return;
    const secIdx = (paper.sections || []).findIndex((x) => x.id === secId);
    const sec = secIdx >= 0 ? paper.sections[secIdx] : null;
    if (sec && isSectionUnlocked(secIdx)) {
      if (sec.type === "writing") engineState.openEssaySections.add(sec.id);
      else if (hasTranslation(sec)) engineState.transMode[sec.id] = "on";
      else if (sec.handout) engineState.peekedHandouts.add(sec.id);
      renderExamWorkspace();
    }
    const norm = (t) => String(t || "").replace(/\s+/g, " ").trim().toLowerCase();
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

  // ==================== 导出模式选择弹窗 ====================
  function openExportModal(paperId) {
    const paper = (window.JINAN_PAPERS || []).find((p) => p.id === paperId) || engineState.paper;
    if (!paper) return;
    engineState.exportPaperId = paper.id;
    const modal = document.getElementById("exportModal");
    const sub = document.getElementById("exportModalSubtitle");
    const wrongBtn = document.getElementById("exportWrongBtn");
    if (!modal) {
      downloadPaperWord(paper, "blank");
      return;
    }
    if (sub) sub.textContent = `${paper.title}（全部配图自动转高清 2x PNG 嵌入）`;
    if (wrongBtn) {
      const prog = loadPaperProgress(paper.id);
      const hasWrong = Boolean(prog && prog.submitted && prog.correctCount < prog.totalCount);
      wrongBtn.classList.toggle("hidden", !hasWrong);
    }
    modal.classList.remove("hidden");
  }

  function closeExportModal() {
    const modal = document.getElementById("exportModal");
    if (modal) modal.classList.add("hidden");
  }

  // ==================== 印刷级 Word (.doc) 3模式导出引擎 ====================
  async function rasterizeVisualIds(idSet) {
    const pngMap = {};
    if (idSet.size === 0) return pngMap;
    getBridge().showToast(`正在将 ${idSet.size} 幅高清插图嵌入 Word 文档，请稍候...`);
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

  function buildPrintGradeWordCSS() {
    return `
      @page { size: A4; margin: 1.9cm 2.1cm; }
      body { font-family: "SimSun", "宋体", "Times New Roman", serif; font-size: 10.5pt; line-height: 1.68; color: #0f172a; }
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

  function buildWordHTML(paper, mode, pngMap, answersMap) {
    const isFull = mode === "full";
    const isWrong = mode === "wrong";
    const showAns = isFull || isWrong;
    const modeLabel = isWrong ? "专属错题巩固讲义版" : isFull ? "完整答案解析与名师讲义版" : "标准印刷原卷版";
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
        qList = qList.filter((q) => !isAnswerPending(q) && !evaluateQuestion(sec, q, (answersMap || {})[qKey(sec.id, q.num)]).correct);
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
          body += `<div class="ans-block"><p class="ans-title">【满分参考范文】</p><p>${renderRichText(sec.modelEssay)}</p></div>`;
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
                ${q.analysis && !isListeningNoScript(sec) ? `<p><strong>【逐题精析】</strong>${renderRichText(q.analysis)}</p>` : ""}
                ${q.keyPoint && !isListeningNoScript(sec) ? `<p><strong>【核心考点】</strong>${renderRichText(q.keyPoint)}</p>` : ""}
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
            <p class="handout-doc-title">★ 专属名师讲义：${escapeHTML(h.title)}</p>
            ${(h.corePoints || []).length ? `<p><strong>核心考点精讲：</strong></p><ul>${h.corePoints.map((pt) => `<li>${renderRichText(pt)}</li>`).join("")}</ul>` : ""}
            ${(h.vocabulary || []).length ? `<p><strong>高频必背词块：</strong>${h.vocabulary.map(escapeHTML).join("；")}</p>` : ""}
            ${h.tips ? `<p><strong>考场提分技巧：</strong>${renderRichText(h.tips)}</p>` : ""}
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
        <p class="secret-mark">${isWrong ? "泉城题库 · 个人错题精编巩固卷" : `绝密★启用前 · ${escapeHTML(prov.sourceOrg)} · ${escapeHTML(prov.examType)}`}</p>
        <h1>${escapeHTML(paper.title)}</h1>
        <p class="sub-meta">地区：${escapeHTML(prov.district)} ｜ 出处：${escapeHTML(prov.sourceOrg)} ｜ ${escapeHTML(prov.examDate)}（${escapeHTML(prov.year)}年）</p>
        <p class="sub-meta">${escapeHTML(paper.grade)} ${escapeHTML(paper.term)} · ${escapeHTML(paper.subject)} · ${escapeHTML(paper.examTime)}</p>
        <p class="student-line">学校：______________ &nbsp;&nbsp; 班级：__________ &nbsp;&nbsp; 姓名：__________ &nbsp;&nbsp; 考号：____________</p>
        ${scoreTableHTML}
        ${sectionsHTML}
        <p class="footer-note">由「泉城题库 · 济南中高考全科题库与名师讲义平台」出版级排版导出（BrainOrAlgorithm/TutorialWebsite）</p>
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
    const paper = typeof paperOrId === "string"
      ? (window.JINAN_PAPERS || []).find((p) => p.id === paperOrId)
      : paperOrId;
    if (!paper) return;

    if (mode === "full" && !isLoggedIn()) {
      getBridge().showToast("请先使用手机号登录后导出「完整解析+名师讲义版」Word");
      getBridge().openAuthModal();
      return;
    }

    const saved = loadPaperProgress(paper.id);
    const answersMap = engineState.paper && engineState.paper.id === paper.id
      ? engineState.answers
      : (saved && saved.answers ? saved.answers : {});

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
    const html = buildWordHTML(paper, mode, pngMap, answersMap);
    const suffix = mode === "wrong" ? "（个人错题巩固讲义版）" : mode === "full" ? "（含解析与名师讲义版）" : "（标准印刷原卷版）";
    triggerDocDownload(html, `${paper.title}${suffix}.doc`);
    closeExportModal();
    getBridge().showToast(`已导出：${paper.shortTitle || paper.title}${suffix}.doc`);
  }

  async function downloadWrongBookWord(items) {
    const list = Array.isArray(items) && items.length ? items : getWrongBook();
    if (!list.length) {
      getBridge().showToast("当前错题本为空，刷题交卷后会自动收录错题");
      return;
    }
    const visualIds = new Set();
    list.forEach((it) => {
      if (it.visualId && getIllustrationSVG(it.visualId)) visualIds.add(it.visualId);
      if (it.optionVisuals) Object.values(it.optionVisuals).forEach((id) => { if (getIllustrationSVG(id)) visualIds.add(id); });
    });
    const pngMap = await rasterizeVisualIds(visualIds);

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
            <p class="wrong-tag">【曾错答案】${escapeHTML(it.userWrongAnswer || "未作答")}（累计出错 ${it.wrongCount || 1} 次）</p>
            <p><strong>【正确答案】</strong>${escapeHTML(formatPlainAnswer(it.answer))}</p>
            ${it.analysis ? `<p><strong>【逐题精析】</strong>${renderRichText(it.analysis)}</p>` : ""}
            ${it.keyPoint ? `<p><strong>【核心考点】</strong>${renderRichText(it.keyPoint)}</p>` : ""}
          </div>
        </div>
      `;
    }).join("");

    const html = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office"
            xmlns:w="urn:schemas-microsoft-com:office:word"
            xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8" />
        <title>泉城题库 · 个人错题精编讲义</title>
        <style>${buildPrintGradeWordCSS()}</style>
      </head>
      <body${paper.subject === "语文" ? ' class="doc-chinese"' : ""}>
        <p class="secret-mark">泉城题库 · 个人专属错题攻克手册</p>
        <h1>个人高频错题精编讲义（共 ${list.length} 题）</h1>
        <p class="sub-meta">自动归集自济南市 2026 真题套卷 · 含原卷高清配图、逐题精析与核心考点</p>
        ${itemsHTML}
        <p class="footer-note">由「泉城题库」导出 · 坚持清零每一道错题，中高考必胜！</p>
      </body>
      </html>
    `;
    triggerDocDownload(html, `泉城题库_个人错题精编讲义（共${list.length}题）.doc`);
    getBridge().showToast(`已导出个人错题讲义（共 ${list.length} 题）`);
  }

  // ==================== 全局弹窗监听（悬浮看图关闭 & Word导出选择） ====================
  document.addEventListener("click", (e) => {
    if (!e.target) return;
    if (e.target.closest && e.target.closest("#closeImgZoomModal")) {
      closeZoomModal();
    }
    if (e.target.id === "closeExportModal" || e.target.id === "exportModal") {
      closeExportModal();
    }
    const expAction = e.target.closest("[data-export-mode]");
    if (expAction) {
      const mode = expAction.dataset.exportMode;
      if (mode === "print") {
        closeExportModal();
        setTimeout(() => window.print(), 120);
      } else {
        downloadPaperWord(engineState.exportPaperId || engineState.paper, mode);
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeZoomModal();
      closeExportModal();
      if (engineState.mobileSheetOpen) {
        engineState.mobileSheetOpen = false;
        const bd = document.getElementById("mobileSheetBackdrop");
        if (bd) bd.classList.add("hidden");
      }
    }
  });

  // 自动规范化全部已加载套卷（兼容所有新老真题字段与卷源档案）
  normalizeAllPapers();

  window.QuanchengExamEngine = {
    normalizeAllPapers,
    getPaperProvenance,
    openPaper,
    closePaper,
    refreshIfOpen,
    getCurrentPaper,
    openPaperAt,
    downloadPaperWord,
    downloadWrongBookWord,
    openExportModal,
    getPaperMetaCounts,
    loadPaperProgress,
    getWrongBook,
    removeWrongItem,
    clearWrongBook,
    getIllustrationSVG,
    openZoomModal
  };
})();
