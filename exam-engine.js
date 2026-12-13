/**
 * 泉城学库 2.0 旗舰引擎 · Exam Studio Pro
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
    theme: "light", // light | paper | dark
    fontSize: 16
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
    openEssaySections: new Set(),
    collapsedHandouts: new Set(),
    speakingKey: null,
    speechRate: 0.95,
    elapsedSec: 0,
    timerRunning: false,
    timerHandle: null,
    mobileSheetOpen: false,
    exportPaperId: null,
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

  function renderRichText(str) {
    let safe = escapeHTML(str);
    safe = safe.replace(/&lt;u&gt;([\s\S]*?)&lt;\/u&gt;/gi, "<u>$1</u>");
    safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    return safe.replace(/\n/g, "<br>");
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
        if (sec.type === "sentence") sec.type = "fill";
        else if (sec.type === "seven_five") sec.type = "gap75";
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
              q.keyPoint = `${q.keyPoint} ｜ ⚠️ 避坑：${trapStr}`;
            } else if (validTrap && !q.keyPoint) {
              q.keyPoint = `⚠️ 避坑：${trapStr}`;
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

  function openZoomModal(visualId, title) {
    const svg = getIllustrationSVG(visualId);
    const modal = document.getElementById("imgZoomModal");
    const body = document.getElementById("imgZoomBody");
    const heading = document.getElementById("imgZoomTitle");
    if (!svg || !modal || !body) return;
    if (heading) heading.textContent = title || "试题插图高清放大查看";
    body.innerHTML = svg;
    modal.classList.remove("hidden");
  }

  function closeZoomModal() {
    const modal = document.getElementById("imgZoomModal");
    if (modal) modal.classList.add("hidden");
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
        if (q.mode === "draw") return;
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

  function evaluateQuestion(sec, q, userVal) {
    const raw = String(userVal || "").trim();
    if (q.mode === "draw") {
      return { answered: Boolean(raw), correct: true, isDrawing: true, caseHint: false };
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

    if (sec.type === "fill") {
      const accepted = String(q.answer || "")
        .split("|")
        .map((s) => normalizeFillAnswer(s))
        .filter(Boolean);
      const userNorm = normalizeFillAnswer(raw);
      const userCompact = userNorm.replace(/\s+/g, "").toLowerCase();
      if (accepted.some((ans) => ans === userNorm)) return { answered: true, correct: true, caseHint: false };
      if (accepted.some((ans) => ans.toLowerCase() === userNorm.toLowerCase())) return { answered: true, correct: true, caseHint: true };
      if (accepted.some((ans) => ans.replace(/\s+/g, "").toLowerCase() === userCompact)) return { answered: true, correct: true, caseHint: false };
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
    (paper.sections || []).forEach((sec) => {
      if (sec.type === "writing" || !sec.questions) return;
      sec.questions.forEach((q) => {
        if (q.mode === "draw") return;
        total += 1;
        const val = answersMap[qKey(sec.id, q.num)];
        const res = evaluateQuestion(sec, q, val);
        if (res.answered) {
          answered += 1;
          if (res.correct) correct += 1;
          else wrong += 1;
        }
      });
    });
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { total, answered, correct, wrong, accuracy };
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

  function formatDisplayAnswer(ansStr) {
    const parts = String(ansStr || "").split("|").map((s) => s.trim()).filter(Boolean);
    if (parts.length <= 1) return escapeHTML(ansStr || "");
    return `${escapeHTML(parts[0])} <span class="alt-ans-note">（同义可接受：${parts.slice(1).map(escapeHTML).join(" / ")}）</span>`;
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
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    engineState.speakingKey = null;
    document.querySelectorAll("[data-speak-key]").forEach((btn) => {
      btn.textContent = btn.dataset.speakLabel || "🔊 朗读";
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
    utter.onend = () => stopSpeech();
    utter.onerror = () => stopSpeech();
    window.speechSynthesis.speak(utter);
  }

  // ==================== 渲染原文（含语音听读工具条与联动空格） ====================
  function renderPassageHTML(sec) {
    if (!sec.passage) return "";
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
    return `
      <div class="exam-passage-shell">
        <div class="passage-toolbar">
          <span class="passage-bar-label">📖 原文精读材料</span>
          <div class="passage-bar-actions">
            <button
              type="button"
              class="btn btn-outline btn-xs ${isSpeaking ? "active" : ""}"
              data-speak-key="${escapeHTML(speakKey)}"
              data-speak-passage="${escapeHTML(sec.id)}"
              data-speak-label="🔊 听读原文"
            >${isSpeaking ? "⏹ 停止朗读" : "🔊 听读原文"}</button>
          </div>
        </div>
        <div class="exam-passage">${html}</div>
      </div>
    `;
  }

  // ==================== 渲染单道题（支持看图情景图 + 选项矢量结构图 + 疑难标记） ====================
  function renderQuestionCardHTML(sec, secIdx, q) {
    const key = qKey(sec.id, q.num);
    const userVal = engineState.answers[key] || "";
    const res = evaluateQuestion(sec, q, userVal);
    const secGraded = isSectionGraded(sec.id);
    const unlocked = isSectionUnlocked(secIdx);
    const flagged = engineState.flags.has(key);
    const drawerVisible = secGraded || engineState.showAllHandouts || engineState.openQuestionKeys.has(key);

    if (engineState.submitted && engineState.wrongOnly && res.correct) {
      return "";
    }

    let cardStateClass = "";
    let statusBadge = "";
    if (q.mode === "draw") {
      statusBadge = `<span class="q-status-badge status-draw">📐 作图自测</span>`;
    } else if (secGraded) {
      if (res.correct) {
        cardStateClass = "q-graded-correct";
        statusBadge = sec.type === "multi_mcq"
          ? `<span class="q-status-badge status-ok">✅ 全对 (+${res.maxPts}分)</span>`
          : `<span class="q-status-badge status-ok">✅ 正确</span>`;
      } else if (res.partial) {
        cardStateClass = "q-graded-partial";
        statusBadge = `<span class="q-status-badge status-partial">🟡 漏选 (+${res.partialPts}分)</span>`;
      } else if (res.answered) {
        cardStateClass = "q-graded-wrong";
        statusBadge = sec.type === "multi_mcq"
          ? `<span class="q-status-badge status-err">❌ 错选 (0分)</span>`
          : `<span class="q-status-badge status-err">❌ 错题</span>`;
      } else {
        cardStateClass = "q-graded-empty";
        statusBadge = `<span class="q-status-badge status-empty">⚪ 未答</span>`;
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
      controlHTML = `
        <div class="draw-q-box">
          <span class="draw-q-tip">✏️ 请先在草稿纸上规范完成电路作图/连线，完成后展开右侧解析核对官方标准作图与得分要点。</span>
          <button type="button" class="btn btn-outline btn-xs" data-toggle-q-ana="${escapeHTML(key)}">
            ${drawerVisible ? "收起官方作图" : "📐 核对官方参考作图"}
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
            if (secGraded) {
              const ansLetter = getOptionLetter(q.answer);
              if (letter === ansLetter) optCls += " opt-correct";
              else if (selected) optCls += " opt-wrong";
            }
            return `<button type="button" class="${optCls}" data-choose-q="${escapeHTML(key)}" data-choose-val="${escapeHTML(letter)}">${escapeHTML(letter)}</button>`;
          }).join("")}
        </div>
      `;
    } else if (sec.type === "fill") {
      let inputCls = "fill-answer-input";
      if (secGraded) {
        inputCls += res.correct ? " input-correct" : " input-wrong";
      }
      const placeholderText = q.placeholder || (isPhysics ? "输入物理答案（按 Enter 自动跳至下一空）..." : "输入英文答案（按 Enter 自动跳至下一空）...");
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
          ${secGraded && res.caseHint ? `<div class="case-hint">💡 拼写正确，考场请注意句首或专有名词大小写（参考：${escapeHTML(String(q.answer).split("|")[0])}）。</div>` : ""}
        </div>
      `;
    } else if (sec.type === "multi_mcq") {
      const opts = q.options || [];
      const userSet = new Set(parseMultiLetters(userVal));
      const ansSet = new Set(parseMultiLetters(q.answer));
      controlHTML = `
        <div class="multi-hint-row">
          <span class="multi-q-badge">☑ 多项选择</span>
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
            if (secGraded) {
              if (ansSet.has(letter) && selected) optCls += " opt-correct";
              else if (ansSet.has(letter) && !selected) {
                optCls += " opt-missed";
                missedTag = `<span class="missed-tag">漏选</span>`;
              } else if (!ansSet.has(letter) && selected) optCls += " opt-wrong";
            }
            return `
              <button type="button" class="${optCls}" data-toggle-multi-q="${escapeHTML(key)}" data-choose-val="${escapeHTML(letter)}">
                <span class="mcq-opt-dot is-multi">${selected ? "✓" : escapeHTML(letter)}</span>
                <span class="mcq-opt-text"><strong>${escapeHTML(letter)}.</strong> ${renderRichText(getOptionBody(opt))} ${missedTag}</span>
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
            if (secGraded) {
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
                <span class="mcq-opt-text">${renderRichText(getOptionBody(opt))}</span>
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
              <span class="q-ans-label">参考答案</span>
              <span class="q-ans-val">${formatDisplayAnswer(q.answer)}</span>
              ${secGraded && !res.correct && q.mode !== "draw" ? `<span class="q-wrongbook-chip">📌 已自动收录至错题本</span>` : ""}
            </div>
            ${ansVisSVG ? `
              <div class="q-answer-figure-wrap">
                <span class="q-detail-tag tag-ansfig">📐 官方参考作图</span>
                <figure class="q-answer-figure" data-zoom-svg="${escapeHTML(ansVisId)}" data-zoom-title="第 ${escapeHTML(q.num)} 题标准作图与辅助线解析" title="点击放大核对官方标准作图">
                  <div class="exam-q-svg-wrap">${ansVisSVG}</div>
                  <figcaption class="exam-q-figcaption">🔍 点击放大核对官方标准作图 / 辅助线解析</figcaption>
                </figure>
              </div>
            ` : ""}
            ${q.analysis ? `
              <div class="q-detail-row">
                <span class="q-detail-tag tag-ana">📖 逐题精析</span>
                <p class="q-detail-text">${renderRichText(q.analysis)}</p>
              </div>
            ` : ""}
            ${q.keyPoint ? `
              <div class="q-detail-row q-keypoint-row">
                <span class="q-detail-tag tag-kp">🎯 考点讲义</span>
                <p class="q-detail-text">${renderRichText(q.keyPoint)}</p>
              </div>
            ` : ""}
          </div>
        `;
      } else {
        drawerHTML = `
          <div class="q-analysis-drawer q-drawer-locked">
            <span>🔒 手机号免费登录后解锁本题逐题精析与核心考点讲义</span>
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
          ${drawerVisible ? "收起解析" : "💡 解析"}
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
              <div class="exam-q-stem">${renderRichText(displayStem)}</div>
            </div>
            ${headToolsHTML}
          </div>
          <figure class="exam-q-wide-figure" data-zoom-svg="${escapeHTML(visualId)}" data-zoom-title="第 ${escapeHTML(q.num)} 题高清图示" title="点击放大查看高清图示">
            <div class="exam-q-svg-wrap">${visualSVG}</div>
            <figcaption class="exam-q-figcaption">🔍 点击放大查看原卷高清图示</figcaption>
          </figure>
          ${controlHTML}
          ${drawerHTML}
        </div>
      `;
    }

    if (visualSVG) {
      const picBadgeLabel = isPhysics ? "📐 物理图示题" : sec.type === "fill" ? "🖼️ 看图情境题" : "🖼️ 配图试题";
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
              <figcaption class="exam-q-figcaption">🔍 点击放大查看配图</figcaption>
            </figure>
            <div class="exam-q-pic-right">
              <div class="exam-q-stem exam-q-dialogue-stem">${renderRichText(displayStem)}</div>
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
            <div class="exam-q-stem">${renderRichText(displayStem)}</div>
          </div>
          ${headToolsHTML}
        </div>
        ${controlHTML}
        ${drawerHTML}
      </div>
    `;
  }

  // ==================== 渲染大题专属名师讲义 ====================
  function renderSectionHandoutHTML(sec, secIdx) {
    if (!sec.handout) return "";
    const h = sec.handout;
    const unlocked = isSectionUnlocked(secIdx);
    const isCollapsed = engineState.collapsedHandouts.has(sec.id);

    let bodyHTML = "";
    if (!isCollapsed) {
      if (unlocked) {
        const coreList = (h.corePoints || []).map((pt) => `<li>${renderRichText(pt)}</li>`).join("");
        const vocabPills = (h.vocabulary || []).map((v) => `<span class="handout-vocab-pill">${escapeHTML(v)}</span>`).join("");
        bodyHTML = `
          <div class="handout-body">
            ${coreList ? `
              <div class="handout-block">
                <div class="handout-block-title">📌 核心考点与语法精讲</div>
                <ul class="handout-core-list">${coreList}</ul>
              </div>
            ` : ""}
            ${vocabPills ? `
              <div class="handout-block">
                <div class="handout-block-title">${engineState.paper && engineState.paper.subject === "物理" ? "📚 本题核心公式与物理关键词" : "📚 本题高频词块与必背表达"}</div>
                <div class="handout-vocab-grid">${vocabPills}</div>
              </div>
            ` : ""}
            ${h.tips ? `
              <div class="handout-tips-box">
                <span class="handout-tips-label">💡 考场提分与避坑技巧：</span>
                <span>${renderRichText(h.tips)}</span>
              </div>
            ` : ""}
          </div>
        `;
      } else {
        bodyHTML = `
          <div class="handout-locked-box">
            <div class="handout-locked-info">
              <span class="lock-mini">🔒</span>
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
            <span class="handout-badge">🎓 专属名师讲义</span>
            <h4 class="handout-title">${escapeHTML(h.title)}</h4>
          </div>
          <button type="button" class="handout-collapse-btn">
            ${isCollapsed ? "展开讲义 ▾" : "收起讲义 ▴"}
          </button>
        </div>
        ${bodyHTML}
      </div>
    `;
  }

  // ==================== 渲染写作大题 ====================
  function renderWritingBodyHTML(sec, secIdx) {
    const essayText = engineState.essays[sec.id] || "";
    const wordCount = countEnglishWords(essayText);
    const unlocked = isSectionUnlocked(secIdx);
    const showModel = engineState.submitted || engineState.showAllHandouts || engineState.openEssaySections.has(sec.id);

    let modelHTML = "";
    if (showModel) {
      if (unlocked) {
        const speakKey = `essay_${sec.id}`;
        const isSpeaking = engineState.speakingKey === speakKey;
        modelHTML = `
          <div class="model-essay-card">
            <div class="model-essay-head">
              <span>✨ 满分参考范文（Model Essay）</span>
              <button
                type="button"
                class="btn btn-outline btn-xs ${isSpeaking ? "active" : ""}"
                data-speak-key="${escapeHTML(speakKey)}"
                data-speak-essay="${escapeHTML(sec.id)}"
                data-speak-label="🔊 朗读范文"
              >${isSpeaking ? "⏹ 停止朗读" : "🔊 朗读范文"}</button>
            </div>
            <div class="model-essay-body">${renderRichText(sec.modelEssay || "")}</div>
          </div>
        `;
      } else {
        modelHTML = `
          <div class="q-analysis-drawer q-drawer-locked">
            <span>🔒 手机号登录后免费查看满分范文并支持在线听读</span>
            <button type="button" class="btn btn-primary btn-xs" data-exam-login="1">立即登录解锁</button>
          </div>
        `;
      }
    }

    return `
      <div class="writing-workspace">
        <div class="writing-box-bar">
          <span class="writing-label">✍️ 在线作文答题纸（实时自动保存草稿）</span>
          <span class="writing-word-count" id="wc_${escapeHTML(sec.id)}">当前英文词数：<strong>${wordCount}</strong> 词</span>
        </div>
        <textarea
          class="writing-textarea"
          rows="9"
          data-essay-sec="${escapeHTML(sec.id)}"
          placeholder="在这里开始英文写作，写完后可对照高分范文与写作讲义自查润色..."
        >${escapeHTML(essayText)}</textarea>
        <div class="writing-actions">
          <button type="button" class="btn btn-outline btn-sm" data-toggle-essay="${escapeHTML(sec.id)}">
            ${showModel ? "收起高分范文" : "✨ 查看高分范文与听读"}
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
      const usedLetters = new Set();
      qList.forEach((q) => {
        const v = engineState.answers[qKey(sec.id, q.num)];
        if (v) usedLetters.add(getOptionLetter(v));
      });
      optionBankHTML = `
        <div class="option-bank-box">
          <div class="option-bank-title">📋 备选选项池（已选选项自动标记）</div>
          <div class="option-bank-list">
            ${sec.optionBank.map((item) => {
              const letter = getOptionLetter(item);
              const used = usedLetters.has(letter);
              return `<div class="option-bank-item ${used ? "is-used" : ""}">${renderRichText(item)}${used ? `<span class="used-tag">已选</span>` : ""}</div>`;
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
          <figcaption class="exam-q-figcaption">📊 配套原卷图表 / 思维导图（点击放大查看）</figcaption>
        </figure>
      `
      : "";

    const passageHTML = renderPassageHTML(sec);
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
      ? `<button type="button" class="btn-sec-check ${secGraded ? "checked" : ""}" data-check-sec="${escapeHTML(sec.id)}">${secGraded ? "✅ 本题已核对" : "✓ 核对本大题"}</button>`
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
              ✍️ ${hasDraft ? "作文草稿已保存" : "前往书面表达"}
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
          <span class="sheet-timer-val">⏱ <strong data-timer-text>${formatTimer(engineState.elapsedSec)}</strong></span>
          <div class="sheet-timer-btns">
            <button type="button" class="mini-chip-btn" data-timer-toggle>${engineState.timerRunning ? "⏸ 暂停" : "▶ 继续"}</button>
            <button type="button" class="mini-chip-btn" data-timer-reset>归零</button>
          </div>
        </div>
      </div>

      <div class="sheet-prefs-bar">
        <button type="button" class="pref-chip ${engineState.prefs.splitView ? "active" : ""} hide-mobile-flex" data-pref-split title="阅读/完形开启左右双栏对照">
          ◫ ${engineState.prefs.splitView ? "左文右题" : "上下通栏"}
        </button>
        <button type="button" class="pref-chip ${engineState.prefs.theme === "paper" ? "active" : ""}" data-pref-theme="paper" title="切换护眼纸质背景">📜 护眼</button>
        <button type="button" class="pref-chip ${engineState.prefs.theme === "dark" ? "active" : ""}" data-pref-theme="dark" title="切换暗夜护眼模式">🌙 暗色</button>
        <div class="pref-font-group">
          <button type="button" class="pref-chip" data-pref-font="-1" title="缩小字号">A-</button>
          <button type="button" class="pref-chip" data-pref-font="1" title="放大字号">A+</button>
        </div>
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
          : `<button type="button" class="btn btn-outline btn-block btn-sm" data-exam-retry="1">🔄 清空重做本卷</button>`}
        <button type="button" class="btn btn-outline btn-block btn-sm" data-open-export="1">📥 导出 Word 试卷 / 讲义</button>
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

    // 应用护眼主题与自定义字号
    root.dataset.theme = engineState.prefs.theme || "light";
    root.style.setProperty("--exam-font-size", `${engineState.prefs.fontSize || 16}px`);

    const sectionsToRender = paper.sections
      .map((sec, idx) => ({ sec, idx }))
      .filter(({ sec }) => engineState.activeSectionId === "all" || sec.id === engineState.activeSectionId);

    const renderedSectionsHTML = sectionsToRender
      .map(({ sec, idx }) => renderSectionCardHTML(sec, idx))
      .filter(Boolean)
      .join("");

    let resultBannerHTML = "";
    if (engineState.submitted) {
      let comment = "错题已自动沉淀至【我的错题本】，建议逐题复盘名师讲义彻底吃透！";
      if (stats.accuracy >= 90) comment = "表现惊艳！稳居济南期末顶尖梯队，复查细节稳拿满分！";
      else if (stats.accuracy >= 75) comment = "基础扎实！重点复习错题下方的考点讲义即可快速冲刺高分段！";
      else if (stats.accuracy >= 60) comment = "已经达标！建议点击“只看错题”或导出专属错题 Word 讲义集中突破！";

      resultBannerHTML = `
        <div class="exam-result-banner">
          <div class="result-score-circle">
            <span class="result-pct">${stats.accuracy}%</span>
            <span class="result-sub">正确率</span>
          </div>
          <div class="result-info">
            <h3>自动批改完成：答对 <strong>${stats.correct}</strong> / ${stats.total} 题 · 用时 ${formatTimer(engineState.elapsedSec)}</h3>
            <p>${comment}</p>
            <div class="result-actions">
              <button type="button" class="btn ${engineState.wrongOnly ? "btn-primary" : "btn-outline"} btn-sm" id="examWrongOnlyBtn">
                ${engineState.wrongOnly ? "📋 查看全卷" : `❌ 只看错题 (${stats.total - stats.correct})`}
              </button>
              ${stats.total - stats.correct > 0 ? `<button type="button" class="btn btn-outline btn-sm" id="examDlWrongBtn">📝 导出错题巩固卷(.doc)</button>` : ""}
              <button type="button" class="btn btn-primary btn-sm" id="examBannerDownloadFullBtn">📘 导出全卷讲义版(.doc)</button>
              <button type="button" class="btn btn-outline btn-sm" id="examRetryBtn">🔄 清空重做</button>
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
                  ? `正确 ${stats.correct}/${stats.total}（${stats.accuracy}%）`
                  : `已答 ${stats.answered}/${stats.total} 题`}
                · ⏱ <span data-timer-text>${formatTimer(engineState.elapsedSec)}</span>
              </div>
            </div>
          </div>

          <div class="exam-sticky-actions hide-mobile">
            ${!engineState.submitted
              ? `<button type="button" class="btn btn-primary btn-sm" data-exam-submit="1">✓ 交卷批改</button>`
              : `<button type="button" class="btn btn-outline btn-sm" data-exam-retry="1">🔄 重做</button>`}
            <button type="button" class="btn btn-outline btn-sm ${engineState.showAllHandouts ? "active" : ""}" data-toggle-all-ana="1">
              ${engineState.showAllHandouts ? "🙈 收起全卷解析" : "📘 全卷解析讲义"}
            </button>
            <button type="button" class="btn btn-outline btn-sm" data-open-export="1">📥 导出 Word / PDF</button>
            <button type="button" class="btn btn-outline btn-sm" id="examTopFavBtn">${isFav ? "★ 已收藏" : "☆ 收藏"}</button>
          </div>

          <button type="button" class="btn btn-outline btn-xs show-mobile-only" data-open-sheet="1">
            📋 答题卡 ${stats.answered}/${stats.total}
          </button>
        </div>
      </div>

      <!-- 主工作区：左侧大题内容 + 右侧固定答题卡侧栏 -->
      <div class="exam-studio-wrap exam-studio-grid">
        <div class="exam-main-col">
          <header class="exam-paper-header">
            <div class="exam-paper-badges">
              <span class="tag tag-year">${escapeHTML(paper.year)}年真题</span>
              ${paper.schoolYear ? `<span class="tag tag-stage">${escapeHTML(paper.schoolYear)}</span>` : ""}
              <span class="tag tag-grade">${escapeHTML(paper.grade)} · ${escapeHTML(paper.term)}</span>
              <span class="tag tag-subject">${escapeHTML(paper.subject)}</span>
              <span class="tag tag-district">${escapeHTML(paper.district)}</span>
              ${counts.visualCount > 0 ? `<span class="tag tag-visual">🖼️ 含 ${counts.visualCount} 幅原卷插图</span>` : ""}
            </div>
            <h1 class="exam-paper-title">${escapeHTML(paper.title)}</h1>
            <div class="exam-provenance-banner" aria-label="真题卷源出处档案">
              <div class="prov-item"><span class="prov-k">📍 所属地区</span><strong>${escapeHTML(prov.district)}</strong></div>
              <div class="prov-item"><span class="prov-k">🏫 命题学校 / 教研室</span><strong>${escapeHTML(prov.sourceOrg)}</strong></div>
              <div class="prov-item"><span class="prov-k">📅 考试时间与类型</span><strong>${escapeHTML(prov.examDate)} · ${escapeHTML(prov.examType)}</strong></div>
              <div class="prov-item"><span class="prov-k">🗓️ 归属年份</span><strong>${escapeHTML(prov.year)}年</strong></div>
            </div>
            <p class="exam-paper-summary">${escapeHTML(paper.summary)}</p>
            <div class="exam-paper-meta-row">
              <span>📋 ${counts.sectionCount} 大题 · ${counts.qCount} 题${counts.writingCount ? ` + ${counts.writingCount} 作文` : ""}</span>
              <span>🎓 ${counts.handoutCount} 份专属讲义</span>
              <span>⏱️ ${escapeHTML(paper.examTime)}</span>
            </div>
            ${!logged ? `
              <div class="exam-guest-tip">
                <span>💡 全卷免费在线作答、自动批改、错题归集与原卷导出；前两大题解析与讲义已开放试看，</span>
                <button type="button" class="btn-link" data-exam-login="1">手机号免费登录解锁全卷讲义与讲义版 Word →</button>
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
                <div class="empty-icon">🎉</div>
                <h3>太棒了，当前视图下没有错题！</h3>
                <p>全部客观题与填空题均已答对，点击下方可查看全卷讲义进一步巩固。</p>
                <button type="button" class="btn btn-primary" id="examShowAllAfterEmptyBtn">查看全部题目与讲义</button>
              </div>
            `}
          </div>

          <div class="exam-footer-actions">
            ${!engineState.submitted
              ? `<button type="button" class="btn btn-primary" data-exam-submit="1">✓ 提交全卷并自动批改</button>`
              : `<button type="button" class="btn btn-outline" data-exam-retry="1">🔄 清空重做本卷</button>`}
            <button type="button" class="btn btn-outline" data-open-export="1">📥 导出印刷级 Word / PDF</button>
          </div>
        </div>

        <!-- 桌面端固定右侧答题卡面板 -->
        <aside class="exam-sheet-sidebar" aria-label="实时答题卡">
          <div class="sheet-sidebar-header">
            <span>📋 实时答题卡</span>
            <span class="sheet-sidebar-sub">点击题号秒定位</span>
          </div>
          ${sheetInnerHTML}
        </aside>
      </div>

      <!-- 手机端底部单手快捷悬浮工具栏 -->
      <div class="mobile-exam-dock">
        <button type="button" class="dock-btn" data-open-sheet="1">
          <span class="dock-ico">📋</span><span>答题卡</span>
        </button>
        <button type="button" class="dock-btn ${engineState.showAllHandouts ? "active" : ""}" data-toggle-all-ana="1">
          <span class="dock-ico">📘</span><span>${engineState.showAllHandouts ? "收起解析" : "全卷解析"}</span>
        </button>
        <button type="button" class="dock-btn" data-open-export="1">
          <span class="dock-ico">📥</span><span>导出Word</span>
        </button>
        ${!engineState.submitted
          ? `<button type="button" class="dock-btn dock-primary" data-exam-submit="1"><span class="dock-ico">✓</span><span>交卷批改</span></button>`
          : `<button type="button" class="dock-btn dock-primary" data-exam-retry="1"><span class="dock-ico">🔄</span><span>重新刷题</span></button>`}
      </div>

      <!-- 手机端底部滑出式答题卡抽屉 -->
      <div class="mobile-sheet-backdrop ${engineState.mobileSheetOpen ? "" : "hidden"}" id="mobileSheetBackdrop">
        <div class="mobile-sheet-drawer">
          <div class="mobile-sheet-head">
            <h3>📋 答题卡与护眼设置</h3>
            <button type="button" class="modal-close" data-close-sheet="1" aria-label="关闭">&times;</button>
          </div>
          <div class="mobile-sheet-body">
            ${sheetInnerHTML}
          </div>
        </div>
      </div>
    `;

    bindExamWorkspaceEvents(root);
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
    const extra = wrongAdded > 0 ? `，${wrongAdded} 道错题已自动加入错题本` : "，全对太棒了";
    getBridge().showToast(`批改完成！正确率 ${stats.accuracy}%（${stats.correct}/${stats.total}）${extra}`);
  }

  function retryFullPaper() {
    stopSpeech();
    engineState.answers = {};
    engineState.submitted = false;
    engineState.wrongOnly = false;
    engineState.checkedSections.clear();
    engineState.openQuestionKeys.clear();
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

      const zoomEl = e.target.closest("[data-zoom-svg]");
      if (zoomEl) {
        openZoomModal(zoomEl.dataset.zoomSvg, zoomEl.dataset.zoomTitle);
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

      const prefFont = e.target.closest("[data-pref-font]");
      if (prefFont) {
        const delta = Number(prefFont.dataset.prefFont) || 0;
        engineState.prefs.fontSize = Math.min(20, Math.max(14, (engineState.prefs.fontSize || 16) + delta));
        savePrefs();
        root.style.setProperty("--exam-font-size", `${engineState.prefs.fontSize}px`);
        getBridge().showToast(`正文字号已调整为 ${engineState.prefs.fontSize}px`);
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
          if (wrongAdded > 0) {
            getBridge().showToast(`本大题核对完成，${wrongAdded} 道错题已自动收录至错题本`);
          } else {
            getBridge().showToast("太棒了！本大题全部答对！");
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
        if (engineState.collapsedHandouts.has(secId)) engineState.collapsedHandouts.delete(secId);
        else engineState.collapsedHandouts.add(secId);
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
          progEl.innerHTML = `已答 ${stats.answered}/${stats.total} 题 · ⏱ <span data-timer-text>${formatTimer(engineState.elapsedSec)}</span>`;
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
          wcEl.innerHTML = `当前英文词数：<strong>${countEnglishWords(essayArea.value)}</strong> 词`;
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
    engineState.openEssaySections = new Set();
    engineState.collapsedHandouts = new Set();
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
        qList = qList.filter((q) => !evaluateQuestion(sec, q, (answersMap || {})[qKey(sec.id, q.num)]).correct);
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
            const ansText = String(q.answer || "").split("|").join(" / ");
            const uVal = (answersMap || {})[qKey(sec.id, q.num)];
            qHTML += `
              <div class="ans-block">
                ${isWrong ? `<p class="wrong-tag">【你的作答】${escapeHTML(uVal || "未作答")}</p>` : ""}
                <p><strong>【参考答案】</strong>${escapeHTML(ansText)}</p>
                ${hasAnsImg ? `<p class="doc-img-wrap" style="text-align:left;"><img src="${pngMap[ansVisId].src}" width="260" alt="第${escapeHTML(q.num)}题参考作图" /></p>` : ""}
                ${q.analysis ? `<p><strong>【逐题精析】</strong>${renderRichText(q.analysis)}</p>` : ""}
                ${q.keyPoint ? `<p><strong>【核心考点】</strong>${renderRichText(q.keyPoint)}</p>` : ""}
              </div>
            `;
          }
          qHTML += `</div>`;
          return qHTML;
        }).join("");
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
      <body>
        <p class="secret-mark">${isWrong ? "泉城学库 · 个人错题精编巩固卷" : `绝密★启用前 · ${escapeHTML(prov.sourceOrg)} · ${escapeHTML(prov.examType)}`}</p>
        <h1>${escapeHTML(paper.title)}</h1>
        <p class="sub-meta">📍 地区：${escapeHTML(prov.district)} ｜ 🏫 出处：${escapeHTML(prov.sourceOrg)} ｜ 📅 ${escapeHTML(prov.examDate)}（${escapeHTML(prov.year)}年）</p>
        <p class="sub-meta">${escapeHTML(paper.grade)} ${escapeHTML(paper.term)} · ${escapeHTML(paper.subject)} · ${escapeHTML(paper.examTime)}</p>
        <p class="student-line">学校：______________ &nbsp;&nbsp; 班级：__________ &nbsp;&nbsp; 姓名：__________ &nbsp;&nbsp; 考号：____________</p>
        ${scoreTableHTML}
        ${sectionsHTML}
        <p class="footer-note">由「泉城学库 · 济南中高考全科题库与名师讲义平台」出版级排版导出（BrainOrAlgorithm/TutorialWebsite）</p>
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
            <p><strong>【正确答案】</strong>${escapeHTML(String(it.answer || "").split("|").join(" / "))}</p>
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
        <title>泉城学库 · 个人错题精编讲义</title>
        <style>${buildPrintGradeWordCSS()}</style>
      </head>
      <body>
        <p class="secret-mark">泉城学库 · 个人专属错题攻克手册</p>
        <h1>个人高频错题精编讲义（共 ${list.length} 题）</h1>
        <p class="sub-meta">自动归集自济南市 2026 真题套卷 · 含原卷高清配图、逐题精析与核心考点</p>
        ${itemsHTML}
        <p class="footer-note">由「泉城学库」导出 · 坚持清零每一道错题，中高考必胜！</p>
      </body>
      </html>
    `;
    triggerDocDownload(html, `泉城学库_个人错题精编讲义（共${list.length}题）.doc`);
    getBridge().showToast(`已导出个人错题讲义（共 ${list.length} 题）`);
  }

  // ==================== 全局弹窗监听（图片放大 & Word导出选择） ====================
  document.addEventListener("click", (e) => {
    if (!e.target) return;
    if (e.target.id === "closeImgZoomModal" || e.target.id === "imgZoomModal") {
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