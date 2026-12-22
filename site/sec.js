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
    const qs = (sec.questions || []).filter((q) => q.mode !== "draw");
    if (sec.type === "writing") return (engineState.essays[sec.id] || "").trim() ? "已写草稿" : "";
    let a = 0, c = 0;
    qs.forEach((q) => { const r = evaluateQuestion(sec, q, engineState.answers[qKey(sec.id, q.num)]); if (r.answered) a++; if (r.correct) c++; });
    return isSectionGraded(sec.id) ? `答对 ${c}/${qs.length}` : `${a}/${qs.length}`;
  }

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
          <div class="x-sec-r"><span data-sec-prog="${escapeHTML(sec.id)}">${secProgress(sec)}</span>${sec.type !== "writing" && !engineState.submitted && !engineState.mock ? `<button type="button" class="btn btn-sm" data-check-sec="${escapeHTML(sec.id)}">${graded ? "继续作答" : "核对本大题"}</button>` : ""}</div>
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
      return `<div class="x-sg"><h4>${name}</h4><div class="x-sg-n">${(sec.questions || []).map((q) => {
        const key = qKey(sec.id, q.num), r = evaluateQuestion(sec, q, engineState.answers[key]);
        const c = q.mode === "draw" ? "" : graded && !r.pending ? (r.correct ? "ok" : r.partial ? "part" : r.answered ? "bad" : "none") : r.answered ? "on" : "";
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
    let self = 0;
    paper.sections.forEach((sec) => {
      if (sec.type === "writing") return;
      (sec.questions || []).forEach((q) => {
        if (q.mode === "draw") return;
        const r = evaluateQuestion(sec, q, engineState.answers[qKey(sec.id, q.num)]);
        if (r.self && r.pending) self++;
        if (r.pending) return;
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
            <h2>${wrong ? `答对 ${stats.correct} 题，错了 ${wrong} 题` : "全部答对"}</h2>
            <p class="x-rep-s">用时 ${used} 分钟${dur ? `（考试时间 ${dur} 分钟）` : ""}${stats.total - stats.answered > 0 ? `，${stats.total - stats.answered} 题没有作答` : ""}${self ? `，还有 ${self} 道解答题等你对照答案自评` : ""}。${wrong ? "答错的题已收进错题本，下面只展开了没做对的题。" : ""}</p>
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

