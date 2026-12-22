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
          const sec = set.paper.sections.find((s) => s.id === v), qs = (sec.questions || []).filter((q) => q.mode !== "draw");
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
    const ticket = ++openTicket;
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
    try {
      const paper = await window.QCData.load(paperId);
      if (ticket !== openTicket) return false;
      if (engineState.paper && engineState.paper !== paper) savePaperProgress();
      enterPaper(paper, targetSecId, targetQNum, loadPaperProgress(paperId));
      if (getBridge().onExamOpened) getBridge().onExamOpened(paper);
      return true;
    } catch (e) {
      if (ticket !== openTicket) return false;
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

