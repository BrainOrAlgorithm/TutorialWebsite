/**
 * 泉城学库 · 在线交互刷题、逐题解析、专属名师讲义与 Word 试卷导出引擎
 * 支持题型：mcq（单选/语音/阅读/对话）、gap75（六选五/七选五/标题匹配）、
 *          cloze（完形填空联动原文空格）、fill（语法填空/情境运用/翻译）、writing（书面表达含词数统计与范文听读）
 */
(function () {
  const PROGRESS_PREFIX = "quancheng_paper_prog_v1_";

  const engineState = {
    paper: null,
    activeSectionId: "all",
    answers: {},         // key: `${sec.id}__${q.num}` -> string
    essays: {},          // key: sec.id -> string
    submitted: false,
    wrongOnly: false,
    showAllHandouts: false,
    openQuestionKeys: new Set(),
    openEssaySections: new Set(),
    collapsedHandouts: new Set(),
    speakingSectionId: null
  };

  function getBridge() {
    return window.QuanchengBridge || {
      getUser: () => null,
      openAuthModal: () => {},
      showToast: (msg) => console.log(msg),
      isPaperFav: () => false,
      toggleFavPaper: () => false,
      onExamClosed: () => {},
      onProgressChanged: () => {}
    };
  }

  function isLoggedIn() {
    return Boolean(getBridge().getUser());
  }

  function isSectionUnlocked(sectionIdx) {
    // 前两大题默认开放解析与名师讲义供立即体验；第3大题及以后需手机号登录免费解锁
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

  // 安全渲染含 <u>...</u> 下划线与 **加粗** 的题目/讲义文本
  function renderRichText(str) {
    let safe = escapeHTML(str);
    safe = safe.replace(/&lt;u&gt;([\s\S]*?)&lt;\/u&gt;/gi, "<u>$1</u>");
    safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    return safe.replace(/\n/g, "<br>");
  }

  function qKey(secId, num) {
    return `${secId}__${num}`;
  }

  function getSectionVisualId(paper, sec) {
    if (sec.visualId) return sec.visualId;
    const map = window.JINAN_PAPER_VISUAL_MAP && window.JINAN_PAPER_VISUAL_MAP.sections;
    return map ? map[`${paper.id}::${sec.id}`] || "" : "";
  }

  function getQuestionVisualId(paper, sec, q) {
    if (q.imageId) return q.imageId;
    const map = window.JINAN_PAPER_VISUAL_MAP && window.JINAN_PAPER_VISUAL_MAP.questions;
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
    if (heading) heading.textContent = title || "试题插图放大查看";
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

  function getProgressStorageKey(paperId) {
    return `${PROGRESS_PREFIX}${paperId}`;
  }

  function loadPaperProgress(paperId) {
    try {
      const raw = localStorage.getItem(getProgressStorageKey(paperId));
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function savePaperProgress() {
    if (!engineState.paper) return;
    const stats = computePaperStats(engineState.paper, engineState.answers);
    const payload = {
      answers: engineState.answers,
      essays: engineState.essays,
      submitted: engineState.submitted,
      answeredCount: stats.answered,
      totalCount: stats.total,
      correctCount: stats.correct,
      updatedAt: Date.now()
    };
    try {
      localStorage.setItem(getProgressStorageKey(engineState.paper.id), JSON.stringify(payload));
    } catch {
      // ignore quota error
    }
    getBridge().onProgressChanged();
  }

  function normalizeFillAnswer(val) {
    return String(val || "")
      .trim()
      .replace(/[’‘]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/\s+/g, " ")
      .replace(/[.?!。？！]+$/g, "")
      .trim();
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
    if (!raw) return { answered: false, correct: false, caseHint: false };

    if (sec.type === "fill") {
      const accepted = String(q.answer || "")
        .split("|")
        .map((s) => normalizeFillAnswer(s))
        .filter(Boolean);
      const userNorm = normalizeFillAnswer(raw);
      const exactMatch = accepted.some((ans) => ans === userNorm);
      if (exactMatch) return { answered: true, correct: true, caseHint: false };
      const ciMatch = accepted.some((ans) => ans.toLowerCase() === userNorm.toLowerCase());
      if (ciMatch) return { answered: true, correct: true, caseHint: true };
      return { answered: true, correct: false, caseHint: false };
    }

    const userLetter = getOptionLetter(raw);
    const ansLetter = getOptionLetter(q.answer);
    return { answered: true, correct: userLetter === ansLetter, caseHint: false };
  }

  function getPaperMetaCounts(paper) {
    let qCount = 0;
    let writingCount = 0;
    let handoutCount = 0;
    (paper.sections || []).forEach((sec) => {
      if (sec.type === "writing") {
        writingCount += 1;
      } else {
        qCount += (sec.questions || []).length;
      }
      if (sec.handout) handoutCount += 1;
    });
    return {
      sectionCount: (paper.sections || []).length,
      qCount,
      writingCount,
      handoutCount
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
    const parts = clean.split("·");
    return parts[0].trim();
  }

  function getSectionTypeLabel(type) {
    const map = {
      mcq: "单项选择",
      gap75: "还原选句 / 匹配",
      cloze: "完形填空",
      fill: "填空 / 表达",
      writing: "书面表达"
    };
    return map[type] || "综合题";
  }

  function formatDisplayAnswer(ansStr) {
    const parts = String(ansStr || "").split("|").map((s) => s.trim()).filter(Boolean);
    if (parts.length <= 1) return escapeHTML(ansStr || "");
    return `${escapeHTML(parts[0])} <span class="alt-ans-note">（同义可接受：${parts.slice(1).map(escapeHTML).join(" / ")}）</span>`;
  }

  // ==================== 朗读范文（Web Speech API） ====================
  function stopEssayAudio() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    engineState.speakingSectionId = null;
    document.querySelectorAll("[data-speak-essay]").forEach((btn) => {
      btn.textContent = "🔊 朗读范文";
      btn.classList.remove("active");
    });
  }

  function toggleSpeakEssay(secId, text, btnEl) {
    if (!("speechSynthesis" in window)) {
      getBridge().showToast("当前浏览器暂不支持语音朗读，建议使用 Chrome / Edge / Safari");
      return;
    }
    if (engineState.speakingSectionId === secId) {
      stopEssayAudio();
      return;
    }
    stopEssayAudio();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = 0.92;
    utter.onstart = () => {
      engineState.speakingSectionId = secId;
      if (btnEl) {
        btnEl.textContent = "⏹ 停止朗读";
        btnEl.classList.add("active");
      }
    };
    utter.onend = () => stopEssayAudio();
    utter.onerror = () => stopEssayAudio();
    window.speechSynthesis.speak(utter);
  }

  // ==================== 渲染交互式阅读/完形原文（含联动空格） ====================
  function renderPassageHTML(sec) {
    if (!sec.passage) return "";
    const qByNum = {};
    (sec.questions || []).forEach((q) => {
      qByNum[String(q.num)] = q;
    });

    let html = renderRichText(sec.passage);
    html = html.replace(/___(\d+)___/g, (_, numStr) => {
      const q = qByNum[numStr];
      if (!q) return `<span class="inline-blank">___${numStr}___</span>`;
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

      if (engineState.submitted) {
        const res = evaluateQuestion(sec, q, userVal);
        if (res.correct) cls += " is-correct";
        else cls += " is-wrong";
      }

      const content = displayVal
        ? `<span class="blank-num">${numStr}</span><span class="blank-val">${escapeHTML(displayVal)}</span>`
        : `<span class="blank-num">${numStr}</span><span class="blank-placeholder">______</span>`;

      return `<button type="button" class="${cls}" data-jump-q="${escapeHTML(key)}" title="点击跳转到第 ${numStr} 题">${content}</button>`;
    });

    return `<div class="exam-passage">${html}</div>`;
  }

  // ==================== 渲染单道题（含题下逐题解析与迷你考点讲义） ====================
  function renderQuestionCardHTML(sec, secIdx, q) {
    const key = qKey(sec.id, q.num);
    const userVal = engineState.answers[key] || "";
    const res = evaluateQuestion(sec, q, userVal);
    const unlocked = isSectionUnlocked(secIdx);
    const drawerVisible = engineState.submitted || engineState.showAllHandouts || engineState.openQuestionKeys.has(key);

    if (engineState.submitted && engineState.wrongOnly && res.correct) {
      return "";
    }

    let cardStateClass = "";
    let statusBadge = "";
    if (engineState.submitted) {
      if (res.correct) {
        cardStateClass = "q-graded-correct";
        statusBadge = `<span class="q-status-badge status-ok">✅ 回答正确</span>`;
      } else if (res.answered) {
        cardStateClass = "q-graded-wrong";
        statusBadge = `<span class="q-status-badge status-err">❌ 答错了</span>`;
      } else {
        cardStateClass = "q-graded-empty";
        statusBadge = `<span class="q-status-badge status-empty">⚪ 未作答</span>`;
      }
    } else if (res.answered) {
      cardStateClass = "q-answered";
    }

    // 交互答题控件
    let controlHTML = "";
    if (sec.type === "gap75") {
      const opts = q.options || ["A", "B", "C", "D", "E", "F", "G"];
      controlHTML = `
        <div class="gap-pills-row">
          ${opts.map((opt) => {
            const letter = getOptionLetter(opt);
            const selected = userVal === letter;
            let optCls = "gap-pill-btn";
            if (selected) optCls += " selected";
            if (engineState.submitted) {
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
      if (engineState.submitted) {
        inputCls += res.correct ? " input-correct" : " input-wrong";
      }
      controlHTML = `
        <div class="fill-input-wrap">
          <input
            type="text"
            class="${inputCls}"
            data-fill-q="${escapeHTML(key)}"
            value="${escapeHTML(userVal)}"
            placeholder="在此输入英文单词或完整句子..."
            autocomplete="off"
            spellcheck="false"
          />
          ${engineState.submitted && res.caseHint ? `<div class="case-hint">💡 提示：拼写正确，考试时请注意句首或专有名词大小写（参考：${escapeHTML(String(q.answer).split("|")[0])}）。</div>` : ""}
        </div>
      `;
    } else {
      // mcq 或 cloze
      const opts = q.options || [];
      const isCompact = opts.length === 4 && opts.every((o) => String(o).replace(/<[^>]+>/g, "").length <= 24);
      controlHTML = `
        <div class="mcq-options-grid ${isCompact ? "compact-4" : ""}">
          ${opts.map((opt) => {
            const letter = getOptionLetter(opt);
            const selected = getOptionLetter(userVal) === letter && Boolean(userVal);
            let optCls = "mcq-opt-btn";
            if (selected) optCls += " selected";
            if (engineState.submitted) {
              const ansLetter = getOptionLetter(q.answer);
              if (letter === ansLetter) optCls += " opt-correct";
              else if (selected) optCls += " opt-wrong";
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

    // 题下解析 + 专属小讲义抽屉
    let drawerHTML = "";
    if (drawerVisible) {
      if (unlocked) {
        drawerHTML = `
          <div class="q-analysis-drawer">
            <div class="q-ans-row">
              <span class="q-ans-label">参考答案</span>
              <span class="q-ans-val">${formatDisplayAnswer(q.answer)}</span>
            </div>
            ${q.analysis ? `
              <div class="q-detail-row">
                <span class="q-detail-tag tag-ana">📖 逐题解析</span>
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
            <span>🔒 手机号登录后免费查看本题逐题解析与核心考点讲义</span>
            <button type="button" class="btn btn-primary btn-xs" data-exam-login="1">立即登录解锁</button>
          </div>
        `;
      }
    }

    const visualId = getQuestionVisualId(engineState.paper, sec, q);
    const visualSVG = getIllustrationSVG(visualId);
    const displayStem = visualSVG ? stripPictureSpoiler(q.stem) : q.stem;

    if (visualSVG) {
      return `
        <div class="exam-q-card exam-q-has-pic ${cardStateClass}" id="qcard_${escapeHTML(key)}" data-qcard-key="${escapeHTML(key)}">
          <div class="exam-q-head">
            <div class="exam-q-stem-wrap">
              <span class="exam-q-num">${escapeHTML(q.num)}</span>
              <span class="pic-q-badge">🖼️ 看图情境题</span>
            </div>
            <div class="exam-q-head-right">
              ${statusBadge}
              <button type="button" class="btn-q-toggle ${drawerVisible ? "open" : ""}" data-toggle-q-ana="${escapeHTML(key)}">
                ${drawerVisible ? "收起解析" : "💡 解析与讲义"}
              </button>
            </div>
          </div>
          <div class="exam-q-pic-layout">
            <figure class="exam-q-figure" data-zoom-svg="${escapeHTML(visualId)}" data-zoom-title="第 ${escapeHTML(q.num)} 题情景配图（点击关闭返回作答）" title="点击放大查看高清插图">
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
          <div class="exam-q-head-right">
            ${statusBadge}
            <button type="button" class="btn-q-toggle ${drawerVisible ? "open" : ""}" data-toggle-q-ana="${escapeHTML(key)}">
              ${drawerVisible ? "收起解析" : "💡 解析与讲义"}
            </button>
          </div>
        </div>
        ${controlHTML}
        ${drawerHTML}
      </div>
    `;
  }

  // ==================== 渲染大题专属名师讲义卡片 ====================
  function renderSectionHandoutHTML(sec, secIdx) {
    if (!sec.handout) return "";
    const h = sec.handout;
    const unlocked = isSectionUnlocked(secIdx);
    const isCollapsed = engineState.collapsedHandouts.has(sec.id);

    let bodyHTML = "";
    if (!isCollapsed) {
      if (unlocked) {
        const coreList = (h.corePoints || [])
          .map((pt) => `<li>${renderRichText(pt)}</li>`)
          .join("");
        const vocabPills = (h.vocabulary || [])
          .map((v) => `<span class="handout-vocab-pill">${escapeHTML(v)}</span>`)
          .join("");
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
                <div class="handout-block-title">📚 本题高频词块与必背表达</div>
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
                <strong>手机号登录后免费解锁本大题《${escapeHTML(h.title)}》</strong>
                <p>包含核心考点精讲、必背高频词块表与考场提分避坑技巧，也可一键导出完整 Word 讲义版。</p>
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
        const isSpeaking = engineState.speakingSectionId === sec.id;
        modelHTML = `
          <div class="model-essay-card">
            <div class="model-essay-head">
              <span>✨ 满分参考范文（Model Essay）</span>
              <button type="button" class="btn btn-outline btn-xs ${isSpeaking ? "active" : ""}" data-speak-essay="${escapeHTML(sec.id)}">
                ${isSpeaking ? "⏹ 停止朗读" : "🔊 朗读范文"}
              </button>
            </div>
            <div class="model-essay-body">${renderRichText(sec.modelEssay || "")}</div>
          </div>
        `;
      } else {
        modelHTML = `
          <div class="q-analysis-drawer q-drawer-locked">
            <span>🔒 手机号登录后免费查看本题满分范文与英文范文在线朗读</span>
            <button type="button" class="btn btn-primary btn-xs" data-exam-login="1">立即登录解锁</button>
          </div>
        `;
      }
    }

    return `
      <div class="writing-workspace">
        <div class="writing-box-bar">
          <span class="writing-label">✍️ 在线作文答题纸（自动实时保存草稿）</span>
          <span class="writing-word-count" id="wc_${escapeHTML(sec.id)}">当前英文词数：<strong>${wordCount}</strong> 词</span>
        </div>
        <textarea
          class="writing-textarea"
          rows="9"
          data-essay-sec="${escapeHTML(sec.id)}"
          placeholder="在这里开始英文写作，写完后可对照下方高分范文与专属写作讲义自查润色..."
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

  // ==================== 渲染整个大题卡片 ====================
  function renderSectionCardHTML(sec, secIdx) {
    const qList = sec.questions || [];
    let secAnswered = 0;
    let secCorrect = 0;
    qList.forEach((q) => {
      const res = evaluateQuestion(sec, q, engineState.answers[qKey(sec.id, q.num)]);
      if (res.answered) secAnswered += 1;
      if (res.correct) secCorrect += 1;
    });

    // 若开启“只看错题”，且本大题全部答对（非作文），提示全对并折叠题目
    let questionsHTML = "";
    if (sec.type === "writing") {
      if (!engineState.wrongOnly) {
        questionsHTML = renderWritingBodyHTML(sec, secIdx);
      } else {
        return "";
      }
    } else {
      const renderedCards = qList.map((q) => renderQuestionCardHTML(sec, secIdx, q)).filter(Boolean);
      if (engineState.submitted && engineState.wrongOnly && renderedCards.length === 0) {
        return "";
      }
      questionsHTML = `<div class="exam-questions-list">${renderedCards.join("")}</div>`;
    }

    // 备选选项框（六选五 / 七选五 / 标题匹配）
    let optionBankHTML = "";
    if (sec.optionBank && sec.optionBank.length > 0) {
      const usedLetters = new Set();
      qList.forEach((q) => {
        const v = engineState.answers[qKey(sec.id, q.num)];
        if (v) usedLetters.add(getOptionLetter(v));
      });
      optionBankHTML = `
        <div class="option-bank-box">
          <div class="option-bank-title">📋 备选选项池（已选选项将自动标记）</div>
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

    const secProgressText = sec.type === "writing"
      ? (engineState.essays[sec.id] && engineState.essays[sec.id].trim() ? "已作答草稿" : "主观写作")
      : engineState.submitted
      ? `答对 ${secCorrect} / ${qList.length} 题`
      : `已答 ${secAnswered} / ${qList.length} 题`;

    const secVisualId = getSectionVisualId(engineState.paper, sec);
    const secVisualSVG = getIllustrationSVG(secVisualId);
    const secVisualHTML = secVisualSVG
      ? `
        <figure class="exam-sec-figure" data-zoom-svg="${escapeHTML(secVisualId)}" data-zoom-title="${escapeHTML(getShortSectionTitle(sec.title))} · 图表/示意图" title="点击放大查看高清图表">
          <div class="exam-sec-svg-wrap">${secVisualSVG}</div>
          <figcaption class="exam-q-figcaption">📊 配套还原图表 / 思维导图（点击可放大查看）</figcaption>
        </figure>
      `
      : "";

    return `
      <section class="exam-section-card" data-sec-id="${escapeHTML(sec.id)}">
        <div class="exam-section-header">
          <div class="exam-section-title-wrap">
            <span class="sec-type-badge">${getSectionTypeLabel(sec.type)}</span>
            <h3 class="exam-section-title">${escapeHTML(sec.title)}</h3>
          </div>
          <span class="exam-section-prog">${secProgressText}</span>
        </div>

        ${sec.instruction ? `<div class="exam-instruction">${renderRichText(sec.instruction)}</div>` : ""}
        ${secVisualHTML}
        ${renderPassageHTML(sec)}
        ${optionBankHTML}
        ${questionsHTML}
        ${renderSectionHandoutHTML(sec, secIdx)}
      </section>
    `;
  }

  // ==================== 渲染整个在线刷题工作台 ====================
  function renderExamWorkspace() {
    const root = document.getElementById("examWorkspace");
    const paper = engineState.paper;
    if (!root || !paper) return;

    const stats = computePaperStats(paper, engineState.answers);
    const counts = getPaperMetaCounts(paper);
    const isFav = getBridge().isPaperFav(paper.id);
    const logged = isLoggedIn();

    const sectionsToRender = paper.sections
      .map((sec, idx) => ({ sec, idx }))
      .filter(({ sec }) => engineState.activeSectionId === "all" || sec.id === engineState.activeSectionId);

    const renderedSectionsHTML = sectionsToRender
      .map(({ sec, idx }) => renderSectionCardHTML(sec, idx))
      .filter(Boolean)
      .join("");

    // 交卷成绩汇总卡
    let resultBannerHTML = "";
    if (engineState.submitted) {
      let comment = "继续加油，结合下方逐题解析与专属名师讲义把错题彻底吃透！";
      if (stats.accuracy >= 90) comment = "太棒了！成绩非常优秀，稳拿济南期末高分段，重点复盘细节防坑点！";
      else if (stats.accuracy >= 75) comment = "表现不错！基础扎实，重点查看错题下方的核心考点讲义就能再提一档！";
      else if (stats.accuracy >= 60) comment = "已经及格啦！建议点击“只看错题”，把每道错题的解析与词块背熟！";

      resultBannerHTML = `
        <div class="exam-result-banner">
          <div class="result-score-circle">
            <span class="result-pct">${stats.accuracy}%</span>
            <span class="result-sub">正确率</span>
          </div>
          <div class="result-info">
            <h3>自动批改完成：答对 <strong>${stats.correct}</strong> / ${stats.total} 题（错题/未答 ${stats.total - stats.correct} 题）</h3>
            <p>${comment}</p>
            <div class="result-actions">
              <button type="button" class="btn ${engineState.wrongOnly ? "btn-primary" : "btn-outline"} btn-sm" id="examWrongOnlyBtn">
                ${engineState.wrongOnly ? "📋 查看全部题目" : `❌ 只看错题 (${stats.total - stats.correct})`}
              </button>
              <button type="button" class="btn btn-outline btn-sm" id="examRetryBtn">🔄 清空重做本卷</button>
              <button type="button" class="btn btn-primary btn-sm" id="examBannerDownloadFullBtn">📘 导出解析讲义版 Word</button>
            </div>
          </div>
        </div>
      `;
    }

    // 大题快速跳转栏
    const tabsHTML = `
      <button type="button" class="sec-jump-pill ${engineState.activeSectionId === "all" ? "active" : ""}" data-sec-tab="all">
        全部大题 (${paper.sections.length})
      </button>
      ${paper.sections.map((sec) => {
        const qs = sec.questions || [];
        let done = 0;
        qs.forEach((q) => {
          if (String(engineState.answers[qKey(sec.id, q.num)] || "").trim()) done += 1;
        });
        const badge = sec.type === "writing" ? "作文" : `${done}/${qs.length}`;
        return `
          <button type="button" class="sec-jump-pill ${engineState.activeSectionId === sec.id ? "active" : ""}" data-sec-tab="${escapeHTML(sec.id)}">
            ${escapeHTML(getShortSectionTitle(sec.title))} <span class="sec-jump-cnt">${badge}</span>
          </button>
        `;
      }).join("")}
    `;

    root.innerHTML = `
      <!-- 吸顶操作工具栏 -->
      <div class="exam-sticky-bar">
        <div class="container exam-sticky-inner">
          <div class="exam-sticky-left">
            <button type="button" class="btn btn-outline btn-sm" id="examBackBtn">← 返回套卷</button>
            <div class="exam-sticky-title-box">
              <div class="exam-sticky-title">${escapeHTML(paper.shortTitle || paper.title)}</div>
              <div class="exam-sticky-prog">
                ${engineState.submitted
                  ? `已批改：答对 ${stats.correct}/${stats.total} 题（${stats.accuracy}%）`
                  : `在线作答进度：已答 ${stats.answered} / ${stats.total} 题`}
              </div>
            </div>
          </div>
          <div class="exam-sticky-actions">
            ${!engineState.submitted
              ? `<button type="button" class="btn btn-primary btn-sm" id="examSubmitBtn">✓ 交卷自动批改</button>`
              : `<button type="button" class="btn btn-outline btn-sm" id="examTopRetryBtn">🔄 重做</button>`}
            <button type="button" class="btn btn-outline btn-sm ${engineState.showAllHandouts ? "active" : ""}" id="examToggleAllBtn">
              ${engineState.showAllHandouts ? "🙈 收起解析" : "📘 展开全卷解析"}
            </button>
            <button type="button" class="btn btn-outline btn-sm" id="examDlBlankBtn">📄 下载原卷</button>
            <button type="button" class="btn btn-outline btn-sm" id="examDlFullBtn">📘 讲义版Word</button>
            <button type="button" class="btn btn-outline btn-sm hide-mobile" id="examPrintBtn">🖨️ 打印/PDF</button>
          </div>
        </div>
      </div>

      <div class="container exam-body-container">
        <!-- 试卷头部信息卡片 -->
        <header class="exam-paper-header">
          <div class="exam-paper-badges">
            <span class="tag tag-stage">${escapeHTML(paper.year)}真题</span>
            <span class="tag tag-grade">${escapeHTML(paper.grade)} · ${escapeHTML(paper.term)}</span>
            <span class="tag tag-subject">${escapeHTML(paper.subject)}</span>
            <span class="tag tag-district">${escapeHTML(paper.district)}</span>
          </div>
          <h1 class="exam-paper-title">${escapeHTML(paper.title)}</h1>
          <p class="exam-paper-summary">${escapeHTML(paper.summary)}</p>
          <div class="exam-paper-meta-row">
            <span>📋 共 ${counts.sectionCount} 大题 · ${counts.qCount} 道客观/填空题${counts.writingCount ? ` + ${counts.writingCount} 篇书面表达` : ""}</span>
            <span>🎓 配套 ${counts.handoutCount} 份专属名师讲义</span>
            <span>⏱️ ${escapeHTML(paper.examTime)}</span>
            <button type="button" class="btn btn-outline btn-xs" id="examFavPaperBtn">
              ${isFav ? "★ 已收藏本卷" : "☆ 收藏本卷"}
            </button>
          </div>
          ${!logged ? `
            <div class="exam-guest-tip">
              <span>💡 提示：全卷支持直接在线做题、自动批改及下载原卷；前两大题逐题解析与讲义已开放免费试看，</span>
              <button type="button" class="btn-link" data-exam-login="1">手机号登录后免费解锁全卷全部解析、讲义及讲义版Word下载 →</button>
            </div>
          ` : ""}
        </header>

        ${resultBannerHTML}

        <!-- 大题切换条 -->
        <nav class="exam-section-tabs" aria-label="大题导航">
          ${tabsHTML}
        </nav>

        <!-- 大题与专属讲义主内容区 -->
        <div class="exam-sections-wrap">
          ${renderedSectionsHTML || `
            <div class="empty-state">
              <div class="empty-icon">🎉</div>
              <h3>太棒了，当前视图下没有错题！</h3>
              <p>所有客观题与填空题均已全部答对，点击下方按钮可查看全卷讲义巩固知识点。</p>
              <button type="button" class="btn btn-primary" id="examShowAllAfterEmptyBtn">查看全部题目与讲义</button>
            </div>
          `}
        </div>

        <!-- 底部交卷与下载栏 -->
        <div class="exam-footer-actions">
          ${!engineState.submitted
            ? `<button type="button" class="btn btn-primary" id="examBottomSubmitBtn">✓ 提交试卷并查看逐题解析与得分</button>`
            : `<button type="button" class="btn btn-outline" id="examBottomRetryBtn">🔄 清空答题记录并重新刷题</button>`}
          <button type="button" class="btn btn-outline" id="examBottomDlBlankBtn">📄 下载纯题原卷 (.doc)</button>
          <button type="button" class="btn btn-outline" id="examBottomDlFullBtn">📘 下载含解析与讲义版 (.doc)</button>
          <button type="button" class="btn btn-outline" id="examBottomPrintBtn">🖨️ 打印 / 保存 PDF</button>
        </div>
      </div>
    `;

    bindExamWorkspaceEvents(root);
  }

  // ==================== 事件绑定 ====================
  function bindExamWorkspaceEvents(root) {
    const backBtn = root.querySelector("#examBackBtn");
    if (backBtn) backBtn.addEventListener("click", closePaper);

    const submitHandler = () => {
      engineState.submitted = true;
      engineState.showAllHandouts = true;
      savePaperProgress();
      renderExamWorkspace();
      window.scrollTo({ top: 0, behavior: "smooth" });
      const stats = computePaperStats(engineState.paper, engineState.answers);
      getBridge().showToast(`批改完成！答对 ${stats.correct}/${stats.total} 题，正确率 ${stats.accuracy}%`);
    };

    const retryHandler = () => {
      stopEssayAudio();
      engineState.answers = {};
      engineState.submitted = false;
      engineState.wrongOnly = false;
      engineState.openQuestionKeys.clear();
      savePaperProgress();
      renderExamWorkspace();
      window.scrollTo({ top: 0, behavior: "smooth" });
      getBridge().showToast("已清空客观与填空答案，可以重新刷题！");
    };

    const s1 = root.querySelector("#examSubmitBtn");
    const s2 = root.querySelector("#examBottomSubmitBtn");
    if (s1) s1.addEventListener("click", submitHandler);
    if (s2) s2.addEventListener("click", submitHandler);

    const r1 = root.querySelector("#examRetryBtn");
    const r2 = root.querySelector("#examTopRetryBtn");
    const r3 = root.querySelector("#examBottomRetryBtn");
    if (r1) r1.addEventListener("click", retryHandler);
    if (r2) r2.addEventListener("click", retryHandler);
    if (r3) r3.addEventListener("click", retryHandler);

    const toggleAllBtn = root.querySelector("#examToggleAllBtn");
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", () => {
        engineState.showAllHandouts = !engineState.showAllHandouts;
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

    const showAllEmpty = root.querySelector("#examShowAllAfterEmptyBtn");
    if (showAllEmpty) {
      showAllEmpty.addEventListener("click", () => {
        engineState.wrongOnly = false;
        renderExamWorkspace();
      });
    }

    const favBtn = root.querySelector("#examFavPaperBtn");
    if (favBtn) {
      favBtn.addEventListener("click", () => {
        getBridge().toggleFavPaper(engineState.paper.id);
        renderExamWorkspace();
      });
    }

    // 下载与打印按钮
    ["#examDlBlankBtn", "#examBottomDlBlankBtn"].forEach((sel) => {
      const btn = root.querySelector(sel);
      if (btn) btn.addEventListener("click", () => downloadPaperWord(engineState.paper, "blank"));
    });
    ["#examDlFullBtn", "#examBottomDlFullBtn", "#examBannerDownloadFullBtn"].forEach((sel) => {
      const btn = root.querySelector(sel);
      if (btn) btn.addEventListener("click", () => downloadPaperWord(engineState.paper, "full"));
    });
    ["#examPrintBtn", "#examBottomPrintBtn"].forEach((sel) => {
      const btn = root.querySelector(sel);
      if (btn) btn.addEventListener("click", () => window.print());
    });

    // 委托点击（选项、跳转空格、展开单题解析、展开/收起讲义、登录、大题标签、朗读范文）
    root.onclick = (e) => {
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

      const secTab = e.target.closest("[data-sec-tab]");
      if (secTab) {
        engineState.activeSectionId = secTab.dataset.secTab;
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
        if (engineState.openQuestionKeys.has(key)) {
          engineState.openQuestionKeys.delete(key);
        } else {
          engineState.openQuestionKeys.add(key);
        }
        renderExamWorkspace();
        return;
      }

      const jumpBlank = e.target.closest("[data-jump-q]");
      if (jumpBlank) {
        const key = jumpBlank.dataset.jumpQ;
        const card = document.getElementById(`qcard_${key}`);
        if (card) {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
          card.classList.add("q-highlight-flash");
          setTimeout(() => card.classList.remove("q-highlight-flash"), 900);
          const input = card.querySelector("input");
          if (input) input.focus();
        }
        return;
      }

      const handoutHeader = e.target.closest("[data-toggle-handout]");
      if (handoutHeader) {
        const secId = handoutHeader.dataset.toggleHandout;
        if (engineState.collapsedHandouts.has(secId)) {
          engineState.collapsedHandouts.delete(secId);
        } else {
          engineState.collapsedHandouts.add(secId);
        }
        renderExamWorkspace();
        return;
      }

      const toggleEssayBtn = e.target.closest("[data-toggle-essay]");
      if (toggleEssayBtn) {
        const secId = toggleEssayBtn.dataset.toggleEssay;
        if (engineState.openEssaySections.has(secId)) {
          engineState.openEssaySections.delete(secId);
        } else {
          engineState.openEssaySections.add(secId);
        }
        renderExamWorkspace();
        return;
      }

      const speakBtn = e.target.closest("[data-speak-essay]");
      if (speakBtn) {
        const secId = speakBtn.dataset.speakEssay;
        const sec = engineState.paper.sections.find((s) => s.id === secId);
        if (sec && sec.modelEssay) {
          toggleSpeakEssay(secId, sec.modelEssay, speakBtn);
        }
      }
    };

    // 委托输入（填空题 & 作文草稿，不重渲染以防丢失输入焦点）
    root.oninput = (e) => {
      const fillInput = e.target.closest("[data-fill-q]");
      if (fillInput) {
        const key = fillInput.dataset.fillQ;
        engineState.answers[key] = fillInput.value;
        savePaperProgress();
        // 同步更新原文里的对应填空芯片与顶部答题数
        const blankBtn = root.querySelector(`[data-jump-q="${CSS.escape(key)}"]`);
        if (blankBtn) {
          const val = fillInput.value.trim();
          const num = key.split("__")[1];
          blankBtn.classList.toggle("filled", Boolean(val));
          blankBtn.innerHTML = val
            ? `<span class="blank-num">${escapeHTML(num)}</span><span class="blank-val">${escapeHTML(val)}</span>`
            : `<span class="blank-num">${escapeHTML(num)}</span><span class="blank-placeholder">______</span>`;
        }
        const progEl = root.querySelector(".exam-sticky-prog");
        if (progEl && !engineState.submitted) {
          const stats = computePaperStats(engineState.paper, engineState.answers);
          progEl.textContent = `在线作答进度：已答 ${stats.answered} / ${stats.total} 题`;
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
  }

  // ==================== 打开 / 关闭试卷工作台 ====================
  function openPaper(paperId) {
    const papers = window.JINAN_PAPERS || [];
    const paper = papers.find((p) => p.id === paperId);
    if (!paper) return;

    stopEssayAudio();
    const saved = loadPaperProgress(paperId);
    engineState.paper = paper;
    engineState.activeSectionId = "all";
    engineState.answers = saved && saved.answers ? { ...saved.answers } : {};
    engineState.essays = saved && saved.essays ? { ...saved.essays } : {};
    engineState.submitted = Boolean(saved && saved.submitted);
    engineState.wrongOnly = false;
    engineState.showAllHandouts = engineState.submitted;
    engineState.openQuestionKeys = new Set();
    engineState.openEssaySections = new Set();
    engineState.collapsedHandouts = new Set();

    document.body.classList.add("exam-mode-active");
    const root = document.getElementById("examWorkspace");
    if (root) root.classList.remove("hidden");

    renderExamWorkspace();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function closePaper() {
    stopEssayAudio();
    engineState.paper = null;
    document.body.classList.remove("exam-mode-active");
    const root = document.getElementById("examWorkspace");
    if (root) {
      root.classList.add("hidden");
      root.innerHTML = "";
    }
    getBridge().onExamClosed();
  }

  function refreshIfOpen() {
    if (engineState.paper) {
      renderExamWorkspace();
    }
  }

  // ==================== Word (.doc) 一键导出引擎（含嵌入配图 PNG） ====================
  function buildWordHTML(paper, mode, pngMap) {
    const isFull = mode === "full";
    const docTitle = `${paper.title}（${isFull ? "含答案解析与名师讲义版" : "纯题原卷版"}）`;

    const sectionsHTML = (paper.sections || []).map((sec) => {
      let body = "";
      if (sec.instruction) {
        body += `<p class="inst">${renderRichText(sec.instruction)}</p>`;
      }
      const secVisId = getSectionVisualId(paper, sec);
      if (secVisId && pngMap[secVisId] && pngMap[secVisId].src) {
        body += `<p class="doc-img-wrap"><img src="${pngMap[secVisId].src}" width="460" alt="试题图表" /></p>`;
      }
      if (sec.passage) {
        const passageFormatted = renderRichText(sec.passage).replace(/___(\d+)___/g, " ____<u>&nbsp;$1&nbsp;</u>____ ");
        body += `<div class="passage">${passageFormatted}</div>`;
      }
      if (sec.optionBank && sec.optionBank.length) {
        body += `<div class="opt-bank">${sec.optionBank.map((o) => `<p>${renderRichText(o)}</p>`).join("")}</div>`;
      }

      if (sec.type === "writing") {
        if (!isFull) {
          body += `<div class="writing-lines">${"<p class='wline'>&nbsp;</p>".repeat(12)}</div>`;
        } else if (sec.modelEssay) {
          body += `
            <div class="ans-block">
              <p class="ans-title">【高分参考范文】</p>
              <p>${renderRichText(sec.modelEssay)}</p>
            </div>
          `;
        }
      } else {
        body += (sec.questions || []).map((q) => {
          const qVisId = getQuestionVisualId(paper, sec, q);
          const hasImg = Boolean(qVisId && pngMap[qVisId] && pngMap[qVisId].src);
          const cleanStem = hasImg ? stripPictureSpoiler(q.stem) : q.stem;
          let qHTML = `<div class="q-item">`;
          if (hasImg) {
            qHTML += `<p class="q-stem"><strong>${escapeHTML(q.num)}.</strong></p>`;
            qHTML += `<p class="doc-img-wrap"><img src="${pngMap[qVisId].src}" width="260" alt="第${escapeHTML(q.num)}题配图" /></p>`;
            qHTML += `<p class="q-stem">${renderRichText(cleanStem)}</p>`;
          } else {
            qHTML += `<p class="q-stem"><strong>${escapeHTML(q.num)}.</strong> ${renderRichText(cleanStem)}</p>`;
          }
          if (q.options && q.options.length && sec.type !== "gap75") {
            qHTML += `<p class="q-opts">${q.options.map((o) => `<span class="opt-span">${renderRichText(o)}</span>`).join("&nbsp;&nbsp;&nbsp;&nbsp;")}</p>`;
          } else if (sec.type === "fill" && !isFull) {
            qHTML += `<p class="fill-line">答：_______________________________________________________</p>`;
          }
          if (isFull) {
            const ansText = String(q.answer || "").split("|").join(" / ");
            qHTML += `
              <div class="ans-block">
                <p><strong>【参考答案】</strong>${escapeHTML(ansText)}</p>
                ${q.analysis ? `<p><strong>【逐题解析】</strong>${renderRichText(q.analysis)}</p>` : ""}
                ${q.keyPoint ? `<p><strong>【考点讲义】</strong>${renderRichText(q.keyPoint)}</p>` : ""}
              </div>
            `;
          }
          qHTML += `</div>`;
          return qHTML;
        }).join("");
      }

      if (isFull && sec.handout) {
        const h = sec.handout;
        body += `
          <div class="handout-doc-box">
            <p class="handout-doc-title">★ 专属名师讲义：${escapeHTML(h.title)}</p>
            ${(h.corePoints || []).length ? `<p><strong>核心考点精讲：</strong></p><ul>${h.corePoints.map((pt) => `<li>${renderRichText(pt)}</li>`).join("")}</ul>` : ""}
            ${(h.vocabulary || []).length ? `<p><strong>高频必背词块：</strong>${h.vocabulary.map(escapeHTML).join("；")}</p>` : ""}
            ${h.tips ? `<p><strong>考场避坑技巧：</strong>${renderRichText(h.tips)}</p>` : ""}
          </div>
        `;
      }

      return `
        <div class="sec-block">
          <h2>${escapeHTML(sec.title)}</h2>
          ${body}
        </div>
      `;
    }).join("");

    return `
      <html xmlns:o="urn:schemas-microsoft-com:office:office"
            xmlns:w="urn:schemas-microsoft-com:office:word"
            xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8" />
        <title>${escapeHTML(docTitle)}</title>
        <style>
          @page { size: A4; margin: 2cm 2cm; }
          body { font-family: "SimSun", "宋体", "Times New Roman", serif; font-size: 10.5pt; line-height: 1.65; color: #111827; }
          h1 { text-align: center; font-size: 15pt; margin-bottom: 6pt; font-family: "SimHei", "黑体", sans-serif; }
          .sub-meta { text-align: center; font-size: 9.5pt; color: #475569; margin-bottom: 10pt; }
          .student-line { text-align: center; font-size: 10pt; border-bottom: 1.5pt solid #1e293b; padding-bottom: 8pt; margin-bottom: 14pt; }
          h2 { font-size: 11.5pt; background: #f1f5f9; padding: 5pt 8pt; border-left: 3pt solid #0284c7; margin: 14pt 0 8pt; font-family: "SimHei", "黑体", sans-serif; }
          .inst { font-style: italic; color: #334155; margin: 4pt 0 8pt; }
          .doc-img-wrap { margin: 6pt 0 8pt; text-align: left; }
          .doc-img-wrap img { border: 1pt solid #cbd5e1; border-radius: 4pt; }
          .passage { border: 1pt solid #cbd5e1; background: #fafafa; padding: 8pt 10pt; margin: 6pt 0 10pt; }
          .opt-bank { border: 1pt dashed #64748b; padding: 6pt 10pt; margin: 6pt 0 10pt; }
          .opt-bank p { margin: 2pt 0; }
          .q-item { margin: 6pt 0 9pt; }
          .q-stem { margin: 2pt 0; }
          .q-opts { margin: 2pt 0 4pt 14pt; }
          .fill-line { margin: 4pt 0 6pt 14pt; color: #475569; }
          .wline { border-bottom: 0.75pt solid #94a3b8; height: 22pt; margin: 0; }
          .ans-block { background: #ecfdf5; border-left: 3pt solid #059669; padding: 6pt 9pt; margin: 5pt 0 8pt 12pt; font-size: 9.8pt; }
          .ans-block p { margin: 2pt 0; }
          .ans-title { font-weight: bold; color: #065f46; }
          .handout-doc-box { background: #fffbeb; border: 1pt solid #f59e0b; padding: 8pt 10pt; margin: 8pt 0 12pt; font-size: 9.8pt; }
          .handout-doc-title { font-weight: bold; color: #92400e; font-size: 10.5pt; margin: 0 0 4pt; }
          .handout-doc-box ul { margin: 3pt 0 5pt 16pt; padding: 0; }
          .handout-doc-box li { margin: 2pt 0; }
          .footer-note { text-align: center; font-size: 8.5pt; color: #64748b; margin-top: 18pt; border-top: 0.5pt solid #cbd5e1; padding-top: 6pt; }
        </style>
      </head>
      <body>
        <h1>${escapeHTML(paper.title)}</h1>
        <p class="sub-meta">${escapeHTML(paper.year)}年 · ${escapeHTML(paper.grade)} ${escapeHTML(paper.term)} · ${escapeHTML(paper.subject)} · ${escapeHTML(paper.district)} · ${escapeHTML(paper.examTime)}</p>
        <p class="student-line">学校：______________ &nbsp;&nbsp; 班级：__________ &nbsp;&nbsp; 姓名：__________ &nbsp;&nbsp; 得分：________</p>
        ${sectionsHTML}
        <p class="footer-note">由「泉城学库 · 济南中高考全科题库与专属讲义平台」整理导出（BrainOrAlgorithm/TutorialWebsite）</p>
      </body>
      </html>
    `;
  }

  async function downloadPaperWord(paperOrId, mode) {
    const paper = typeof paperOrId === "string"
      ? (window.JINAN_PAPERS || []).find((p) => p.id === paperOrId)
      : paperOrId;
    if (!paper) return;

    if (mode === "full" && !isLoggedIn()) {
      getBridge().showToast("请先使用手机号登录后下载「完整答案解析+名师讲义版」Word");
      getBridge().openAuthModal();
      return;
    }

    // 收集本卷所有需要嵌入 Word 的插图并批量转为高清 PNG Data URL
    const visualIds = new Set();
    (paper.sections || []).forEach((sec) => {
      const sv = getSectionVisualId(paper, sec);
      if (sv && getIllustrationSVG(sv)) visualIds.add(sv);
      (sec.questions || []).forEach((q) => {
        const qv = getQuestionVisualId(paper, sec, q);
        if (qv && getIllustrationSVG(qv)) visualIds.add(qv);
      });
    });

    const pngMap = {};
    if (visualIds.size > 0) {
      getBridge().showToast("正在生成含高清插图的 Word 文档，请稍候...");
      await Promise.all(
        Array.from(visualIds).map(async (id) => {
          pngMap[id] = await svgToPngDataURL(getIllustrationSVG(id));
        })
      );
    }

    const html = buildWordHTML(paper, mode, pngMap);
    const blob = new Blob(["\ufeff", html], { type: "application/msword;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const suffix = mode === "full" ? "（含答案解析与名师讲义版）" : "（纯题原卷版）";
    a.href = url;
    a.download = `${paper.title}${suffix}.doc`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 500);
    getBridge().showToast(`已开始下载：${paper.shortTitle || paper.title}${suffix}.doc`);
  }

  // 绑定图片放大预览弹窗关闭事件
  document.addEventListener("click", (e) => {
    if (e.target && (e.target.id === "closeImgZoomModal" || e.target.id === "imgZoomModal")) {
      closeZoomModal();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeZoomModal();
  });

  window.QuanchengExamEngine = {
    openPaper,
    closePaper,
    refreshIfOpen,
    downloadPaperWord,
    getPaperMetaCounts,
    loadPaperProgress
  };
})();