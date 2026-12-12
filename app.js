(function () {
  const STORAGE_USER_KEY = "quancheng_user_v2";
  const STORAGE_FAV_P_KEY = "quancheng_fav_p_v2";
  const STORAGE_FAV_Q_KEY = "quancheng_fav_q_v2";
  const STORAGE_FAV_TB_KEY = "quancheng_fav_tb_v2";

  const papers = window.JINAN_PAPERS || [];
  const questions = window.JINAN_QUESTIONS || [];
  const textbooks = window.JINAN_TEXTBOOKS || [];

  const state = {
    view: "papers", // papers | questions | textbooks | favorites
    search: "",
    // 套卷筛选状态
    pStage: "all",
    pGrade: "all",
    pSubject: "all",
    pYear: "all",
    pDistrict: "all",
    // 题库筛选状态
    qStage: "all",
    qGrade: "all",
    qSubject: "all",
    qYear: "all",
    qDistrict: "all",
    qDifficulty: "all",
    // 教材筛选状态
    tbStage: "all",
    tbGrade: "all",
    tbSubject: "all",
    tbTerm: "all",
    tbEdition: "all",
    // 用户与收藏
    user: loadJSON(STORAGE_USER_KEY, null),
    favPapers: loadJSON(STORAGE_FAV_P_KEY, []),
    favQuestions: loadJSON(STORAGE_FAV_Q_KEY, []),
    favTextbooks: loadJSON(STORAGE_FAV_TB_KEY, []),
    // 弹窗状态
    activeQuestionId: null,
    activeTextbookId: null,
    activeChapterIdx: 0,
    readerFontSize: 17,
    eyeCare: false,
    // 朗读音频状态
    isSpeaking: false,
    isPaused: false,
    htmlAudio: null,
    // 登录验证码
    generatedCode: null,
    codeCountdown: 0,
    countdownTimer: null
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    if (val === null) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, JSON.stringify(val));
    }
  }

  const el = {
    // 导航 & 视图
    navTabs: document.querySelectorAll(".nav-tab[data-view]"),
    mobileStageBtns: document.querySelectorAll(".mobile-stage-btn[data-view]"),
    brandHome: document.getElementById("brandHome"),
    papersView: document.getElementById("papersView"),
    questionsView: document.getElementById("questionsView"),
    textbooksView: document.getElementById("textbooksView"),
    favoritesView: document.getElementById("favoritesView"),
    favCountBadge: document.getElementById("favCountBadge"),
    mobileFavCount: document.getElementById("mobileFavCount"),
    statPapers: document.getElementById("statPapers"),
    statQuestions: document.getElementById("statQuestions"),
    statTextbooks: document.getElementById("statTextbooks"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    // 套卷元素
    pStageFilters: document.getElementById("pStageFilters"),
    pGradeFilters: document.getElementById("pGradeFilters"),
    pSubjectFilters: document.getElementById("pSubjectFilters"),
    pYearFilter: document.getElementById("pYearFilter"),
    pDistrictFilter: document.getElementById("pDistrictFilter"),
    pResultsCountText: document.getElementById("pResultsCountText"),
    pResetFiltersBtn: document.getElementById("pResetFiltersBtn"),
    paperGrid: document.getElementById("paperGrid"),
    pEmptyState: document.getElementById("pEmptyState"),
    pEmptyResetBtn: document.getElementById("pEmptyResetBtn"),
    // 用户
    authBtn: document.getElementById("authBtn"),
    userPill: document.getElementById("userPill"),
    userAvatar: document.getElementById("userAvatar"),
    userPhoneText: document.getElementById("userPhoneText"),
    logoutBtn: document.getElementById("logoutBtn"),
    // 题库元素
    qStageFilters: document.getElementById("qStageFilters"),
    qGradeFilters: document.getElementById("qGradeFilters"),
    qSubjectFilters: document.getElementById("qSubjectFilters"),
    yearFilter: document.getElementById("yearFilter"),
    districtFilter: document.getElementById("districtFilter"),
    difficultyFilter: document.getElementById("difficultyFilter"),
    resultsCountText: document.getElementById("resultsCountText"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    questionGrid: document.getElementById("questionGrid"),
    emptyState: document.getElementById("emptyState"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),
    // 教材元素
    tbStageFilters: document.getElementById("tbStageFilters"),
    tbGradeFilters: document.getElementById("tbGradeFilters"),
    tbSubjectFilters: document.getElementById("tbSubjectFilters"),
    tbTermFilter: document.getElementById("tbTermFilter"),
    tbEditionFilter: document.getElementById("tbEditionFilter"),
    tbResultsCountText: document.getElementById("tbResultsCountText"),
    tbResetFiltersBtn: document.getElementById("tbResetFiltersBtn"),
    textbookGrid: document.getElementById("textbookGrid"),
    tbEmptyState: document.getElementById("tbEmptyState"),
    tbEmptyResetBtn: document.getElementById("tbEmptyResetBtn"),
    // 收藏页
    favPaperGrid: document.getElementById("favPaperGrid"),
    favPCountText: document.getElementById("favPCountText"),
    favPEmpty: document.getElementById("favPEmpty"),
    favTextbookGrid: document.getElementById("favTextbookGrid"),
    favQuestionGrid: document.getElementById("favQuestionGrid"),
    favTbCountText: document.getElementById("favTbCountText"),
    favQCountText: document.getElementById("favQCountText"),
    favTbEmpty: document.getElementById("favTbEmpty"),
    favQEmpty: document.getElementById("favQEmpty"),
    // 题目弹窗
    questionModal: document.getElementById("questionModal"),
    closeQuestionModal: document.getElementById("closeQuestionModal"),
    modalDoneBtn: document.getElementById("modalDoneBtn"),
    modalBadges: document.getElementById("modalBadges"),
    modalTitle: document.getElementById("modalTitle"),
    modalMeta: document.getElementById("modalMeta"),
    modalContent: document.getElementById("modalContent"),
    modalOptions: document.getElementById("modalOptions"),
    answerLocked: document.getElementById("answerLocked"),
    answerUnlocked: document.getElementById("answerUnlocked"),
    unlockLoginBtn: document.getElementById("unlockLoginBtn"),
    modalAnswerText: document.getElementById("modalAnswerText"),
    modalAnalysisText: document.getElementById("modalAnalysisText"),
    modalFavBtn: document.getElementById("modalFavBtn"),
    // 教材阅读与听读弹窗
    textbookModal: document.getElementById("textbookModal"),
    closeTextbookModal: document.getElementById("closeTextbookModal"),
    tbModalTitle: document.getElementById("tbModalTitle"),
    tbModalSubtitle: document.getElementById("tbModalSubtitle"),
    tbFavBtn: document.getElementById("tbFavBtn"),
    readerChapterList: document.getElementById("readerChapterList"),
    readerMain: document.getElementById("readerMain"),
    audioPlayBtn: document.getElementById("audioPlayBtn"),
    audioPauseBtn: document.getElementById("audioPauseBtn"),
    audioStopBtn: document.getElementById("audioStopBtn"),
    audioDot: document.getElementById("audioDot"),
    audioStatusText: document.getElementById("audioStatusText"),
    audioSpeedSelect: document.getElementById("audioSpeedSelect"),
    fontDecBtn: document.getElementById("fontDecBtn"),
    fontIncBtn: document.getElementById("fontIncBtn"),
    eyeCareBtn: document.getElementById("eyeCareBtn"),
    chapterTitle: document.getElementById("chapterTitle"),
    chapterMeta: document.getElementById("chapterMeta"),
    chapterLocked: document.getElementById("chapterLocked"),
    chapterUnlockBtn: document.getElementById("chapterUnlockBtn"),
    chapterUnlockedArea: document.getElementById("chapterUnlockedArea"),
    chapterText: document.getElementById("chapterText"),
    chapterNotes: document.getElementById("chapterNotes"),
    // 登录弹窗
    authModal: document.getElementById("authModal"),
    closeAuthModal: document.getElementById("closeAuthModal"),
    authForm: document.getElementById("authForm"),
    phoneInput: document.getElementById("phoneInput"),
    phoneError: document.getElementById("phoneError"),
    codeInput: document.getElementById("codeInput"),
    codeError: document.getElementById("codeError"),
    codeHint: document.getElementById("codeHint"),
    sendCodeBtn: document.getElementById("sendCodeBtn"),
    gradeSelectInput: document.getElementById("gradeSelectInput"),
    nicknameInput: document.getElementById("nicknameInput"),
    toast: document.getElementById("toast")
  };

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.toast.classList.add("hidden"), 2600);
  }

  function maskPhone(phone) {
    return phone.replace(/^(\d{3})\d{4}(\d{4})$/, "$1****$2");
  }

  function updateFavCounts() {
    const total = state.favPapers.length + state.favQuestions.length + state.favTextbooks.length;
    el.favCountBadge.textContent = total;
    el.mobileFavCount.textContent = total;
  }

  function renderAuthUI() {
    if (state.user) {
      el.authBtn.classList.add("hidden");
      el.userPill.classList.remove("hidden");
      const baseName = state.user.nickname || maskPhone(state.user.phone);
      const label = state.user.grade ? `${baseName} · ${state.user.grade}` : baseName;
      el.userPhoneText.textContent = label;
      el.userAvatar.textContent = baseName.slice(0, 1);
    } else {
      el.authBtn.classList.remove("hidden");
      el.userPill.classList.add("hidden");
    }

    if (state.activeQuestionId) renderModalAnswerState(state.activeQuestionId);
    if (state.activeTextbookId) renderActiveChapter();
    if (window.QuanchengExamEngine) window.QuanchengExamEngine.refreshIfOpen();
  }

  function setUser(user) {
    state.user = user;
    saveJSON(STORAGE_USER_KEY, user);
    renderAuthUI();
  }

  // ==================== 视图切换 ====================
  function setView(view) {
    if (window.QuanchengExamEngine && document.body.classList.contains("exam-mode-active")) {
      window.QuanchengExamEngine.closePaper();
    }
    state.view = view;
    el.navTabs.forEach((b) => b.classList.toggle("active", b.dataset.view === view));
    el.mobileStageBtns.forEach((b) => b.classList.toggle("active", b.dataset.view === view));

    el.papersView.classList.toggle("hidden", view !== "papers");
    el.questionsView.classList.toggle("hidden", view !== "questions");
    el.textbooksView.classList.toggle("hidden", view !== "textbooks");
    el.favoritesView.classList.toggle("hidden", view !== "favorites");

    if (view === "papers") renderPapers();
    if (view === "questions") renderQuestions();
    if (view === "textbooks") renderTextbooks();
    if (view === "favorites") renderFavoritesView();
  }

  // 根据学段联动隐藏无关年级按钮
  function syncGradePillsVisibility(container, selectedStage, currentGrade, attrName, onResetGrade) {
    const pills = container.querySelectorAll(`[${attrName}]`);
    let activeStillVisible = currentGrade === "all";
    pills.forEach((pill) => {
      const gradeStage = pill.dataset.gradeStage;
      if (!gradeStage) return;
      const shouldHide = selectedStage !== "all" && gradeStage !== selectedStage;
      pill.classList.toggle("hidden", shouldHide);
      if (!shouldHide && pill.getAttribute(attrName) === currentGrade) {
        activeStillVisible = true;
      }
    });
    if (!activeStillVisible) {
      onResetGrade();
      pills.forEach((p) => p.classList.toggle("active", p.getAttribute(attrName) === "all"));
    }
  }

  // ==================== 真题套卷渲染 ====================
  function buildPaperCardHTML(p) {
    const isFav = state.favPapers.includes(p.id);
    const engine = window.QuanchengExamEngine;
    const counts = engine ? engine.getPaperMetaCounts(p) : { sectionCount: 0, qCount: 0, writingCount: 0, handoutCount: 0 };
    const prog = engine ? engine.loadPaperProgress(p.id) : null;

    let progBadge = "";
    if (prog && prog.submitted && prog.totalCount > 0) {
      const pct = Math.round((prog.correctCount / prog.totalCount) * 100);
      progBadge = `<span class="paper-prog-pill prog-done">✅ 已批改 · 正确率 ${pct}%</span>`;
    } else if (prog && prog.answeredCount > 0) {
      progBadge = `<span class="paper-prog-pill prog-doing">✏️ 进行中 · 已答 ${prog.answeredCount}/${prog.totalCount} 题</span>`;
    }

    return `
      <article class="paper-card" data-pid="${p.id}">
        <div class="paper-card-top">
          <div class="card-tags">
            <span class="tag tag-stage">${p.year}真题</span>
            <span class="tag tag-grade">${p.grade} · ${p.term}</span>
            <span class="tag tag-subject">${p.subject}</span>
            <span class="tag tag-district">${p.district}</span>
          </div>
          <button class="card-fav-btn ${isFav ? "active" : ""}" data-fav-p="${p.id}" title="收藏本套试卷">
            ${isFav ? "★" : "☆"}
          </button>
        </div>

        <h3 class="paper-card-title">${p.title}</h3>
        <p class="paper-card-summary">${p.summary}</p>

        <div class="paper-card-metrics">
          <span>📋 ${counts.sectionCount} 大题 · ${counts.qCount} 题${counts.writingCount ? ` + ${counts.writingCount} 作文` : ""}</span>
          <span>🎓 ${counts.handoutCount} 份专属讲义</span>
          <span>⏱️ ${p.examTime}</span>
        </div>

        ${progBadge ? `<div class="paper-prog-row">${progBadge}</div>` : ""}

        <div class="paper-card-actions">
          <button type="button" class="btn btn-primary btn-sm paper-open-btn" data-open-paper="${p.id}">
            ✏️ 在线刷题与讲义
          </button>
          <div class="paper-dl-group">
            <button type="button" class="btn btn-outline btn-xs" data-dl-blank="${p.id}" title="下载纯题原卷 Word (.doc)">
              📄 原卷
            </button>
            <button type="button" class="btn btn-outline btn-xs" data-dl-full="${p.id}" title="下载含答案解析与名师讲义版 Word (.doc)">
              📘 讲义版
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderPapers() {
    const list = papers.filter((p) => {
      if (state.pStage !== "all" && p.stage !== state.pStage) return false;
      if (state.pGrade !== "all" && p.grade !== state.pGrade) return false;
      if (state.pSubject !== "all" && p.subject !== state.pSubject) return false;
      if (state.pYear !== "all" && p.year !== state.pYear) return false;
      if (state.pDistrict !== "all" && p.district !== state.pDistrict) return false;
      if (state.search.trim()) {
        const kw = state.search.trim().toLowerCase();
        const secText = (p.sections || []).map((s) => `${s.title} ${s.handout ? s.handout.title : ""}`).join(" ");
        const hay = `${p.title} ${p.shortTitle} ${p.grade} ${p.term} ${p.subject} ${p.district} ${p.year} ${p.summary} ${secText}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    el.pResultsCountText.textContent = `共找到 ${list.length} 套完整真题与讲义（点击任意试卷即可网页在线作答、看解析讲义或下载 Word）`;
    const hasFilter =
      state.pStage !== "all" ||
      state.pGrade !== "all" ||
      state.pSubject !== "all" ||
      state.pYear !== "all" ||
      state.pDistrict !== "all" ||
      state.search.trim() !== "";
    el.pResetFiltersBtn.classList.toggle("hidden", !hasFilter);

    if (list.length === 0) {
      el.paperGrid.innerHTML = "";
      el.pEmptyState.classList.remove("hidden");
      return;
    }
    el.pEmptyState.classList.add("hidden");
    el.paperGrid.innerHTML = list.map(buildPaperCardHTML).join("");
  }

  function resetPaperFilters() {
    state.pStage = "all";
    state.pGrade = "all";
    state.pSubject = "all";
    state.pYear = "all";
    state.pDistrict = "all";
    state.search = "";
    el.searchInput.value = "";
    el.clearSearchBtn.classList.add("hidden");
    el.pYearFilter.value = "all";
    el.pDistrictFilter.value = "all";
    el.pStageFilters.querySelectorAll(".pill").forEach((p) => p.classList.toggle("active", p.dataset.pStage === "all"));
    el.pGradeFilters.querySelectorAll(".pill").forEach((p) => {
      p.classList.remove("hidden");
      p.classList.toggle("active", p.dataset.pGrade === "all");
    });
    el.pSubjectFilters.querySelectorAll(".pill").forEach((p) => p.classList.toggle("active", p.dataset.pSubject === "all"));
    renderPapers();
  }

  function toggleFavPaper(id) {
    if (!state.user) {
      showToast("请先使用手机号登录后再收藏真题套卷");
      openAuthModal();
      return false;
    }
    const idx = state.favPapers.indexOf(id);
    if (idx >= 0) {
      state.favPapers.splice(idx, 1);
      showToast("已取消收藏本套试卷");
    } else {
      state.favPapers.push(id);
      showToast("试卷已加入我的收藏");
    }
    saveJSON(STORAGE_FAV_P_KEY, state.favPapers);
    updateFavCounts();
    if (state.view === "papers") renderPapers();
    if (state.view === "favorites") renderFavoritesView();
    return state.favPapers.includes(id);
  }

  // ==================== 题目渲染 ====================
  function buildQuestionCardHTML(q) {
    const isFav = state.favQuestions.includes(q.id);
    return `
      <article class="question-card" data-qid="${q.id}">
        <div>
          <div class="card-top">
            <div class="card-tags">
              <span class="tag tag-grade">${q.grade}</span>
              <span class="tag tag-subject">${q.subject}</span>
              <span class="tag tag-diff-${q.difficulty}">${q.difficulty}</span>
            </div>
            <button class="card-fav-btn ${isFav ? "active" : ""}" data-fav-q="${q.id}" title="收藏试题">
              ${isFav ? "★" : "☆"}
            </button>
          </div>
          <h3 class="card-title">${q.title}</h3>
          <p class="card-excerpt">${q.content}</p>
        </div>
        <div class="card-footer">
          <span>${q.year} · ${q.district}</span>
          <span class="card-action">查看解析 →</span>
        </div>
      </article>
    `;
  }

  function renderQuestions() {
    const list = questions.filter((q) => {
      if (state.qStage !== "all" && q.stage !== state.qStage) return false;
      if (state.qGrade !== "all" && q.grade !== state.qGrade) return false;
      if (state.qSubject !== "all" && q.subject !== state.qSubject) return false;
      if (state.qYear !== "all" && q.year !== state.qYear) return false;
      if (state.qDistrict !== "all" && q.district !== state.qDistrict) return false;
      if (state.qDifficulty !== "all" && q.difficulty !== state.qDifficulty) return false;
      if (state.search.trim()) {
        const kw = state.search.trim().toLowerCase();
        const hay = `${q.title} ${q.content} ${q.grade} ${q.subject} ${q.district} ${q.knowledgePoint} ${q.year}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    el.resultsCountText.textContent = `共找到 ${list.length} 道精选试题`;
    const hasFilter =
      state.qStage !== "all" ||
      state.qGrade !== "all" ||
      state.qSubject !== "all" ||
      state.qYear !== "all" ||
      state.qDistrict !== "all" ||
      state.qDifficulty !== "all" ||
      state.search.trim() !== "";
    el.resetFiltersBtn.classList.toggle("hidden", !hasFilter);

    if (list.length === 0) {
      el.questionGrid.innerHTML = "";
      el.emptyState.classList.remove("hidden");
      return;
    }
    el.emptyState.classList.add("hidden");
    el.questionGrid.innerHTML = list.map(buildQuestionCardHTML).join("");
  }

  function resetQuestionFilters() {
    state.qStage = "all";
    state.qGrade = "all";
    state.qSubject = "all";
    state.qYear = "all";
    state.qDistrict = "all";
    state.qDifficulty = "all";
    state.search = "";
    el.searchInput.value = "";
    el.clearSearchBtn.classList.add("hidden");
    el.yearFilter.value = "all";
    el.districtFilter.value = "all";
    el.difficultyFilter.value = "all";
    el.qStageFilters.querySelectorAll(".pill").forEach((p) => p.classList.toggle("active", p.dataset.stage === "all"));
    el.qGradeFilters.querySelectorAll(".pill").forEach((p) => {
      p.classList.remove("hidden");
      p.classList.toggle("active", p.dataset.grade === "all");
    });
    el.qSubjectFilters.querySelectorAll(".pill").forEach((p) => p.classList.toggle("active", p.dataset.subject === "all"));
    renderQuestions();
  }

  // ==================== 电子教材渲染 ====================
  function buildTextbookCardHTML(tb) {
    const isFav = state.favTextbooks.includes(tb.id);
    return `
      <article class="textbook-card" data-tbid="${tb.id}">
        <div class="book-cover" data-color="${tb.color || "blue"}">
          <div class="book-cover-top">
            <span class="book-edition">${tb.edition}</span>
            <span class="book-audio-badge">🎧 支持在线听读</span>
          </div>
          <div class="book-cover-main">
            <div class="book-cover-grade">${tb.grade} · ${tb.term}</div>
            <div class="book-cover-subject">${tb.subject}</div>
          </div>
        </div>
        <div class="book-body">
          <div>
            <h3 class="book-title">${tb.title}</h3>
            <p class="book-meta">${tb.jinanNote} · 共 ${tb.chapters.length} 节示例课文</p>
          </div>
          <div class="book-actions">
            <button class="card-fav-btn ${isFav ? "active" : ""}" data-fav-tb="${tb.id}" title="加入书架">
              ${isFav ? "★ 已收藏" : "☆ 书架"}
            </button>
            <div class="book-action-group">
              <button class="btn btn-outline btn-xs" data-open-tb="${tb.id}">在线阅读</button>
              <button class="btn btn-primary btn-xs" data-listen-tb="${tb.id}">🎧 听读</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderTextbooks() {
    const list = textbooks.filter((tb) => {
      if (state.tbStage !== "all" && tb.stage !== state.tbStage) return false;
      if (state.tbGrade !== "all" && tb.grade !== state.tbGrade) return false;
      if (state.tbSubject !== "all" && tb.subject !== state.tbSubject) return false;
      if (state.tbTerm !== "all" && tb.term !== state.tbTerm) return false;
      if (state.tbEdition !== "all" && tb.edition !== state.tbEdition) return false;
      if (state.search.trim()) {
        const kw = state.search.trim().toLowerCase();
        const chText = tb.chapters.map((c) => `${c.unit} ${c.title}`).join(" ");
        const hay = `${tb.title} ${tb.grade} ${tb.term} ${tb.subject} ${tb.edition} ${tb.jinanNote} ${chText}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    el.tbResultsCountText.textContent = `共找到 ${list.length} 册同步电子教材（支持在线阅读与语音听读）`;
    const hasFilter =
      state.tbStage !== "all" ||
      state.tbGrade !== "all" ||
      state.tbSubject !== "all" ||
      state.tbTerm !== "all" ||
      state.tbEdition !== "all" ||
      state.search.trim() !== "";
    el.tbResetFiltersBtn.classList.toggle("hidden", !hasFilter);

    if (list.length === 0) {
      el.textbookGrid.innerHTML = "";
      el.tbEmptyState.classList.remove("hidden");
      return;
    }
    el.tbEmptyState.classList.add("hidden");
    el.textbookGrid.innerHTML = list.map(buildTextbookCardHTML).join("");
  }

  function resetTextbookFilters() {
    state.tbStage = "all";
    state.tbGrade = "all";
    state.tbSubject = "all";
    state.tbTerm = "all";
    state.tbEdition = "all";
    state.search = "";
    el.searchInput.value = "";
    el.clearSearchBtn.classList.add("hidden");
    el.tbTermFilter.value = "all";
    el.tbEditionFilter.value = "all";
    el.tbStageFilters.querySelectorAll(".pill").forEach((p) => p.classList.toggle("active", p.dataset.tbStage === "all"));
    el.tbGradeFilters.querySelectorAll(".pill").forEach((p) => {
      p.classList.remove("hidden");
      p.classList.toggle("active", p.dataset.tbGrade === "all");
    });
    el.tbSubjectFilters.querySelectorAll(".pill").forEach((p) => p.classList.toggle("active", p.dataset.tbSubject === "all"));
    renderTextbooks();
  }

  // ==================== 收藏页渲染 ====================
  function renderFavoritesView() {
    const favPs = papers.filter((p) => state.favPapers.includes(p.id));
    const favTbs = textbooks.filter((tb) => state.favTextbooks.includes(tb.id));
    const favQs = questions.filter((q) => state.favQuestions.includes(q.id));

    el.favPCountText.textContent = `${favPs.length} 套`;
    el.favTbCountText.textContent = `${favTbs.length} 册`;
    el.favQCountText.textContent = `${favQs.length} 题`;

    el.favPEmpty.classList.toggle("hidden", favPs.length > 0);
    el.favPaperGrid.innerHTML = favPs.map(buildPaperCardHTML).join("");

    el.favTbEmpty.classList.toggle("hidden", favTbs.length > 0);
    el.favTextbookGrid.innerHTML = favTbs.map(buildTextbookCardHTML).join("");

    el.favQEmpty.classList.toggle("hidden", favQs.length > 0);
    el.favQuestionGrid.innerHTML = favQs.map(buildQuestionCardHTML).join("");
  }

  // ==================== 收藏操作 ====================
  function toggleFavQuestion(id) {
    if (!state.user) {
      showToast("请先使用手机号登录后再收藏试题");
      openAuthModal();
      return;
    }
    const idx = state.favQuestions.indexOf(id);
    if (idx >= 0) {
      state.favQuestions.splice(idx, 1);
      showToast("已取消试题收藏");
    } else {
      state.favQuestions.push(id);
      showToast("试题收藏成功");
    }
    saveJSON(STORAGE_FAV_Q_KEY, state.favQuestions);
    updateFavCounts();
    if (state.view === "questions") renderQuestions();
    if (state.view === "favorites") renderFavoritesView();
    if (state.activeQuestionId === id) {
      el.modalFavBtn.textContent = state.favQuestions.includes(id) ? "★ 已收藏" : "☆ 收藏本题";
    }
  }

  function toggleFavTextbook(id) {
    if (!state.user) {
      showToast("请先使用手机号登录后再加入书架");
      openAuthModal();
      return;
    }
    const idx = state.favTextbooks.indexOf(id);
    if (idx >= 0) {
      state.favTextbooks.splice(idx, 1);
      showToast("已移出书架");
    } else {
      state.favTextbooks.push(id);
      showToast("已加入我的书架");
    }
    saveJSON(STORAGE_FAV_TB_KEY, state.favTextbooks);
    updateFavCounts();
    if (state.view === "textbooks") renderTextbooks();
    if (state.view === "favorites") renderFavoritesView();
    if (state.activeTextbookId === id) {
      el.tbFavBtn.textContent = state.favTextbooks.includes(id) ? "★ 已在书架" : "☆ 加入书架";
    }
  }

  // ==================== 题目详情弹窗 ====================
  function openQuestionModal(id) {
    const q = questions.find((item) => item.id === id);
    if (!q) return;
    state.activeQuestionId = id;

    el.modalBadges.innerHTML = `
      <span class="tag tag-stage">${q.stageLabel}</span>
      <span class="tag tag-grade">${q.grade}</span>
      <span class="tag tag-subject">${q.subject}</span>
      <span class="tag tag-diff-${q.difficulty}">${q.difficulty}</span>
    `;
    el.modalTitle.textContent = q.title;
    el.modalMeta.textContent = `${q.year}年 · ${q.district} · 考点：${q.knowledgePoint}`;
    el.modalContent.textContent = q.content;

    if (q.options && q.options.length > 0) {
      el.modalOptions.classList.remove("hidden");
      el.modalOptions.innerHTML = q.options.map((opt) => `<div class="option-item">${opt}</div>`).join("");
    } else {
      el.modalOptions.classList.add("hidden");
      el.modalOptions.innerHTML = "";
    }

    renderModalAnswerState(id);
    el.modalFavBtn.textContent = state.favQuestions.includes(id) ? "★ 已收藏" : "☆ 收藏本题";
    el.questionModal.classList.remove("hidden");
  }

  function renderModalAnswerState(id) {
    const q = questions.find((item) => item.id === id);
    if (!q) return;
    if (state.user) {
      el.answerLocked.classList.add("hidden");
      el.answerUnlocked.classList.remove("hidden");
      el.modalAnswerText.textContent = `参考答案：${q.answer}`;
      el.modalAnalysisText.textContent = q.analysis;
    } else {
      el.answerLocked.classList.remove("hidden");
      el.answerUnlocked.classList.add("hidden");
    }
  }

  // ==================== 电子教材阅读与在线听读 ====================
  function stopAudio() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (state.htmlAudio) {
      state.htmlAudio.pause();
      state.htmlAudio.currentTime = 0;
      state.htmlAudio = null;
    }
    state.isSpeaking = false;
    state.isPaused = false;
    updateAudioControlsUI("点击“在线听读”即可朗读当前课文");
  }

  function updateAudioControlsUI(statusText) {
    el.audioStatusText.textContent = statusText;
    el.audioDot.classList.toggle("playing", state.isSpeaking && !state.isPaused);
    el.audioPlayBtn.classList.toggle("hidden", state.isSpeaking && !state.isPaused);
    el.audioPlayBtn.textContent = state.isPaused ? "▶ 继续听读" : "▶ 在线听读";
    el.audioPauseBtn.classList.toggle("hidden", !state.isSpeaking || state.isPaused);
  }

  function playCurrentChapterAudio() {
    const tb = textbooks.find((b) => b.id === state.activeTextbookId);
    if (!tb) return;
    const ch = tb.chapters[state.activeChapterIdx];
    if (!ch) return;

    // 非第一章且未登录时提示登录
    if (state.activeChapterIdx > 0 && !state.user) {
      showToast("请先使用手机号登录解锁本节听读");
      openAuthModal();
      return;
    }

    const rate = parseFloat(el.audioSpeedSelect.value) || 1;

    // 1. 若教材章节已配置真声 MP3 音频，优先使用 HTML5 Audio 播放
    if (ch.audioUrl) {
      if (state.isPaused && state.htmlAudio) {
        state.htmlAudio.playbackRate = rate;
        state.htmlAudio.play();
        state.isPaused = false;
        state.isSpeaking = true;
        updateAudioControlsUI(`正在播放课文原声：${ch.title}`);
        return;
      }
      stopAudio();
      const audio = new Audio(ch.audioUrl);
      audio.playbackRate = rate;
      state.htmlAudio = audio;
      audio.onended = () => stopAudio();
      audio.onerror = () => {
        showToast("音频加载失败，已自动切换为 AI 语音朗读");
        speakWithTTS(ch, rate);
      };
      audio.play();
      state.isSpeaking = true;
      state.isPaused = false;
      updateAudioControlsUI(`正在播放课文原声：${ch.title}`);
      return;
    }

    // 2. 使用浏览器内置语音合成（Web Speech API）在线朗读
    if (state.isPaused && "speechSynthesis" in window) {
      window.speechSynthesis.resume();
      state.isPaused = false;
      updateAudioControlsUI(`正在朗读：${ch.title}（${rate}x）`);
      return;
    }
    speakWithTTS(ch, rate);
  }

  function speakWithTTS(ch, rate) {
    if (!("speechSynthesis" in window)) {
      showToast("当前浏览器暂不支持内置语音朗读，请更换 Chrome / Edge / Safari 浏览器");
      return;
    }
    stopAudio();
    const utter = new SpeechSynthesisUtterance(`${ch.title}。${ch.content}`);
    utter.lang = ch.lang || "zh-CN";
    utter.rate = rate;
    utter.onstart = () => {
      state.isSpeaking = true;
      state.isPaused = false;
      updateAudioControlsUI(`正在朗读：${ch.title}（${rate}x）`);
    };
    utter.onend = () => {
      state.isSpeaking = false;
      state.isPaused = false;
      updateAudioControlsUI("本课朗读已完成，可切换下一课继续学习");
    };
    utter.onerror = () => {
      state.isSpeaking = false;
      state.isPaused = false;
      updateAudioControlsUI("朗读已停止");
    };
    window.speechSynthesis.speak(utter);
  }

  function pauseAudio() {
    if (state.htmlAudio && !state.htmlAudio.paused) {
      state.htmlAudio.pause();
      state.isPaused = true;
      updateAudioControlsUI("已暂停播放");
      return;
    }
    if ("speechSynthesis" in window && state.isSpeaking) {
      window.speechSynthesis.pause();
      state.isPaused = true;
      updateAudioControlsUI("已暂停朗读");
    }
  }

  function openTextbookModal(id, autoListen) {
    const tb = textbooks.find((b) => b.id === id);
    if (!tb) return;
    stopAudio();
    state.activeTextbookId = id;
    state.activeChapterIdx = 0;

    el.tbModalTitle.textContent = tb.title;
    el.tbModalSubtitle.textContent = `${tb.grade} · ${tb.term} · ${tb.edition} · ${tb.jinanNote}`;
    el.tbFavBtn.textContent = state.favTextbooks.includes(id) ? "★ 已在书架" : "☆ 加入书架";

    renderChapterSidebar(tb);
    renderActiveChapter();
    el.textbookModal.classList.remove("hidden");

    if (autoListen) {
      setTimeout(() => playCurrentChapterAudio(), 150);
    }
  }

  function renderChapterSidebar(tb) {
    el.readerChapterList.innerHTML = tb.chapters
      .map((ch, idx) => {
        const isLocked = idx > 0 && !state.user;
        const badge = idx === 0
          ? `<span class="chapter-free-tag">试读/听</span>`
          : isLocked
          ? `<span class="chapter-lock-tag">🔒 需登录</span>`
          : `<span class="chapter-free-tag">已解锁</span>`;
        return `
          <button class="chapter-nav-item ${idx === state.activeChapterIdx ? "active" : ""}" data-ch-idx="${idx}">
            <div class="chapter-nav-top">
              <span>${ch.unit}</span>
              ${badge}
            </div>
            <div class="chapter-nav-title">${ch.title}</div>
          </button>
        `;
      })
      .join("");
  }

  function renderActiveChapter() {
    const tb = textbooks.find((b) => b.id === state.activeTextbookId);
    if (!tb) return;
    const ch = tb.chapters[state.activeChapterIdx];
    if (!ch) return;

    renderChapterSidebar(tb);
    el.chapterTitle.textContent = ch.title;
    el.chapterMeta.textContent = `${ch.unit} · 朗读语种：${ch.lang === "en-US" ? "英语（美式/标准）" : "中文普通话"}`;
    el.chapterText.style.fontSize = `${state.readerFontSize}px`;

    const isLocked = state.activeChapterIdx > 0 && !state.user;
    el.chapterLocked.classList.toggle("hidden", !isLocked);
    el.chapterUnlockedArea.classList.toggle("hidden", isLocked);

    if (!isLocked) {
      el.chapterText.textContent = ch.content;
      el.chapterNotes.textContent = ch.notes || "本课笔记整理中，欢迎后续补充。";
    }
  }

  // ==================== 手机号注册 / 登录 ====================
  function openAuthModal() {
    el.phoneError.classList.add("hidden");
    el.codeError.classList.add("hidden");
    el.authModal.classList.remove("hidden");
  }

  function closeAuthModal() {
    el.authModal.classList.add("hidden");
  }

  // ==================== 事件绑定 ====================
  el.navTabs.forEach((btn) => btn.addEventListener("click", () => setView(btn.dataset.view)));
  el.mobileStageBtns.forEach((btn) => btn.addEventListener("click", () => setView(btn.dataset.view)));
  el.brandHome.addEventListener("click", (e) => {
    e.preventDefault();
    setView("papers");
  });

  // 搜索框
  el.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    el.clearSearchBtn.classList.toggle("hidden", !state.search.trim());
    if (state.view === "papers") renderPapers();
    if (state.view === "questions") renderQuestions();
    if (state.view === "textbooks") renderTextbooks();
  });
  el.clearSearchBtn.addEventListener("click", () => {
    state.search = "";
    el.searchInput.value = "";
    el.clearSearchBtn.classList.add("hidden");
    if (state.view === "papers") renderPapers();
    if (state.view === "questions") renderQuestions();
    if (state.view === "textbooks") renderTextbooks();
  });

  // 套卷筛选事件
  el.pStageFilters.addEventListener("click", (e) => {
    const pill = e.target.closest(".pill");
    if (!pill) return;
    state.pStage = pill.dataset.pStage;
    el.pStageFilters.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    syncGradePillsVisibility(el.pGradeFilters, state.pStage, state.pGrade, "data-p-grade", () => {
      state.pGrade = "all";
    });
    renderPapers();
  });

  el.pGradeFilters.addEventListener("click", (e) => {
    const pill = e.target.closest(".pill");
    if (!pill) return;
    state.pGrade = pill.dataset.pGrade;
    el.pGradeFilters.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    renderPapers();
  });

  el.pSubjectFilters.addEventListener("click", (e) => {
    const pill = e.target.closest(".pill");
    if (!pill) return;
    state.pSubject = pill.dataset.pSubject;
    el.pSubjectFilters.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    renderPapers();
  });

  el.pYearFilter.addEventListener("change", (e) => { state.pYear = e.target.value; renderPapers(); });
  el.pDistrictFilter.addEventListener("change", (e) => { state.pDistrict = e.target.value; renderPapers(); });
  el.pResetFiltersBtn.addEventListener("click", resetPaperFilters);
  el.pEmptyResetBtn.addEventListener("click", resetPaperFilters);

  function handlePaperGridClick(e) {
    const favBtn = e.target.closest("[data-fav-p]");
    if (favBtn) {
      e.stopPropagation();
      toggleFavPaper(favBtn.dataset.favP);
      return;
    }
    const dlBlank = e.target.closest("[data-dl-blank]");
    if (dlBlank) {
      e.stopPropagation();
      if (window.QuanchengExamEngine) window.QuanchengExamEngine.downloadPaperWord(dlBlank.dataset.dlBlank, "blank");
      return;
    }
    const dlFull = e.target.closest("[data-dl-full]");
    if (dlFull) {
      e.stopPropagation();
      if (window.QuanchengExamEngine) window.QuanchengExamEngine.downloadPaperWord(dlFull.dataset.dlFull, "full");
      return;
    }
    const openBtn = e.target.closest("[data-open-paper]");
    if (openBtn) {
      e.stopPropagation();
      if (window.QuanchengExamEngine) window.QuanchengExamEngine.openPaper(openBtn.dataset.openPaper);
      return;
    }
    const card = e.target.closest("[data-pid]");
    if (card && window.QuanchengExamEngine) {
      window.QuanchengExamEngine.openPaper(card.dataset.pid);
    }
  }
  el.paperGrid.addEventListener("click", handlePaperGridClick);
  el.favPaperGrid.addEventListener("click", handlePaperGridClick);

  // 题库筛选事件
  el.qStageFilters.addEventListener("click", (e) => {
    const pill = e.target.closest(".pill");
    if (!pill) return;
    state.qStage = pill.dataset.stage;
    el.qStageFilters.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    syncGradePillsVisibility(el.qGradeFilters, state.qStage, state.qGrade, "data-grade", () => {
      state.qGrade = "all";
    });
    renderQuestions();
  });

  el.qGradeFilters.addEventListener("click", (e) => {
    const pill = e.target.closest(".pill");
    if (!pill) return;
    state.qGrade = pill.dataset.grade;
    el.qGradeFilters.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    renderQuestions();
  });

  el.qSubjectFilters.addEventListener("click", (e) => {
    const pill = e.target.closest(".pill");
    if (!pill) return;
    state.qSubject = pill.dataset.subject;
    el.qSubjectFilters.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    renderQuestions();
  });

  el.yearFilter.addEventListener("change", (e) => { state.qYear = e.target.value; renderQuestions(); });
  el.districtFilter.addEventListener("change", (e) => { state.qDistrict = e.target.value; renderQuestions(); });
  el.difficultyFilter.addEventListener("change", (e) => { state.qDifficulty = e.target.value; renderQuestions(); });
  el.resetFiltersBtn.addEventListener("click", resetQuestionFilters);
  el.emptyResetBtn.addEventListener("click", resetQuestionFilters);

  // 教材筛选事件
  el.tbStageFilters.addEventListener("click", (e) => {
    const pill = e.target.closest(".pill");
    if (!pill) return;
    state.tbStage = pill.dataset.tbStage;
    el.tbStageFilters.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    syncGradePillsVisibility(el.tbGradeFilters, state.tbStage, state.tbGrade, "data-tb-grade", () => {
      state.tbGrade = "all";
    });
    renderTextbooks();
  });

  el.tbGradeFilters.addEventListener("click", (e) => {
    const pill = e.target.closest(".pill");
    if (!pill) return;
    state.tbGrade = pill.dataset.tbGrade;
    el.tbGradeFilters.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    renderTextbooks();
  });

  el.tbSubjectFilters.addEventListener("click", (e) => {
    const pill = e.target.closest(".pill");
    if (!pill) return;
    state.tbSubject = pill.dataset.tbSubject;
    el.tbSubjectFilters.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    renderTextbooks();
  });

  el.tbTermFilter.addEventListener("change", (e) => { state.tbTerm = e.target.value; renderTextbooks(); });
  el.tbEditionFilter.addEventListener("change", (e) => { state.tbEdition = e.target.value; renderTextbooks(); });
  el.tbResetFiltersBtn.addEventListener("click", resetTextbookFilters);
  el.tbEmptyResetBtn.addEventListener("click", resetTextbookFilters);

  // 卡片委托点击（题库页 & 收藏页）
  function handleQuestionGridClick(e) {
    const favBtn = e.target.closest("[data-fav-q]");
    if (favBtn) {
      e.stopPropagation();
      toggleFavQuestion(favBtn.dataset.favQ);
      return;
    }
    const card = e.target.closest("[data-qid]");
    if (card) openQuestionModal(card.dataset.qid);
  }
  el.questionGrid.addEventListener("click", handleQuestionGridClick);
  el.favQuestionGrid.addEventListener("click", handleQuestionGridClick);

  function handleTextbookGridClick(e) {
    const favBtn = e.target.closest("[data-fav-tb]");
    if (favBtn) {
      e.stopPropagation();
      toggleFavTextbook(favBtn.dataset.favTb);
      return;
    }
    const listenBtn = e.target.closest("[data-listen-tb]");
    if (listenBtn) {
      e.stopPropagation();
      openTextbookModal(listenBtn.dataset.listenTb, true);
      return;
    }
    const openBtn = e.target.closest("[data-open-tb]");
    if (openBtn) {
      e.stopPropagation();
      openTextbookModal(openBtn.dataset.openTb, false);
      return;
    }
    const card = e.target.closest("[data-tbid]");
    if (card) openTextbookModal(card.dataset.tbid, false);
  }
  el.textbookGrid.addEventListener("click", handleTextbookGridClick);
  el.favTextbookGrid.addEventListener("click", handleTextbookGridClick);

  // 题目弹窗关闭
  el.closeQuestionModal.addEventListener("click", () => {
    el.questionModal.classList.add("hidden");
    state.activeQuestionId = null;
  });
  el.modalDoneBtn.addEventListener("click", () => {
    el.questionModal.classList.add("hidden");
    state.activeQuestionId = null;
  });
  el.modalFavBtn.addEventListener("click", () => {
    if (state.activeQuestionId) toggleFavQuestion(state.activeQuestionId);
  });
  el.unlockLoginBtn.addEventListener("click", openAuthModal);

  // 教材弹窗交互
  el.closeTextbookModal.addEventListener("click", () => {
    stopAudio();
    el.textbookModal.classList.add("hidden");
    state.activeTextbookId = null;
  });
  el.tbFavBtn.addEventListener("click", () => {
    if (state.activeTextbookId) toggleFavTextbook(state.activeTextbookId);
  });
  el.readerChapterList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-ch-idx]");
    if (!btn) return;
    stopAudio();
    state.activeChapterIdx = Number(btn.dataset.chIdx);
    renderActiveChapter();
  });
  el.chapterUnlockBtn.addEventListener("click", openAuthModal);

  el.audioPlayBtn.addEventListener("click", playCurrentChapterAudio);
  el.audioPauseBtn.addEventListener("click", pauseAudio);
  el.audioStopBtn.addEventListener("click", stopAudio);
  el.audioSpeedSelect.addEventListener("change", () => {
    if (state.isSpeaking && !state.isPaused) {
      playCurrentChapterAudio();
    }
  });
  el.fontDecBtn.addEventListener("click", () => {
    state.readerFontSize = Math.max(14, state.readerFontSize - 2);
    el.chapterText.style.fontSize = `${state.readerFontSize}px`;
  });
  el.fontIncBtn.addEventListener("click", () => {
    state.readerFontSize = Math.min(24, state.readerFontSize + 2);
    el.chapterText.style.fontSize = `${state.readerFontSize}px`;
  });
  el.eyeCareBtn.addEventListener("click", () => {
    state.eyeCare = !state.eyeCare;
    el.readerMain.classList.toggle("eyecare", state.eyeCare);
    el.eyeCareBtn.classList.toggle("active", state.eyeCare);
  });

  // 登录/登出事件
  el.authBtn.addEventListener("click", openAuthModal);
  el.closeAuthModal.addEventListener("click", closeAuthModal);
  el.logoutBtn.addEventListener("click", () => {
    stopAudio();
    setUser(null);
    showToast("已退出登录");
  });

  el.sendCodeBtn.addEventListener("click", () => {
    const phone = el.phoneInput.value.trim();
    if (!/^1[3-9]\d{9}$/.test(phone)) {
      el.phoneError.classList.remove("hidden");
      return;
    }
    el.phoneError.classList.add("hidden");

    const code = String(Math.floor(100000 + Math.random() * 900000));
    state.generatedCode = code;
    el.codeInput.value = code;
    el.codeHint.textContent = `演示验证码：${code}（已自动为您填入，正式上线后将通过短信下发）`;
    showToast(`验证码已发送并自动填入：${code}`);

    state.codeCountdown = 60;
    el.sendCodeBtn.disabled = true;
    el.sendCodeBtn.textContent = `${state.codeCountdown}s 后重发`;
    clearInterval(state.countdownTimer);
    state.countdownTimer = setInterval(() => {
      state.codeCountdown -= 1;
      if (state.codeCountdown <= 0) {
        clearInterval(state.countdownTimer);
        el.sendCodeBtn.disabled = false;
        el.sendCodeBtn.textContent = "获取验证码";
      } else {
        el.sendCodeBtn.textContent = `${state.codeCountdown}s 后重发`;
      }
    }, 1000);
  });

  el.authForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const phone = el.phoneInput.value.trim();
    const code = el.codeInput.value.trim();
    const nickname = el.nicknameInput.value.trim();
    const grade = el.gradeSelectInput.value;

    if (!/^1[3-9]\d{9}$/.test(phone)) {
      el.phoneError.classList.remove("hidden");
      return;
    }
    el.phoneError.classList.add("hidden");

    if (!state.generatedCode || code !== state.generatedCode) {
      el.codeError.classList.remove("hidden");
      return;
    }
    el.codeError.classList.add("hidden");

    setUser({ phone, nickname, grade, loginAt: Date.now() });
    closeAuthModal();
    showToast("登录成功，已解锁全部答案与电子教材！");
  });

  // 暴露桥接接口供 exam-engine.js 使用
  window.QuanchengBridge = {
    getUser: () => state.user,
    openAuthModal,
    showToast,
    isPaperFav: (id) => state.favPapers.includes(id),
    toggleFavPaper,
    onExamClosed: () => {
      if (state.view === "papers") renderPapers();
      if (state.view === "favorites") renderFavoritesView();
    },
    onProgressChanged: () => {
      if (state.view === "papers") renderPapers();
    }
  };

  // 初始化统计与首屏
  const paperTotalQ = papers.reduce((sum, p) => {
    const c = window.QuanchengExamEngine ? window.QuanchengExamEngine.getPaperMetaCounts(p) : { qCount: 0, writingCount: 0 };
    return sum + c.qCount + c.writingCount;
  }, 0);
  if (el.statPapers) el.statPapers.textContent = papers.length;
  el.statQuestions.textContent = questions.length + paperTotalQ;
  el.statTextbooks.textContent = textbooks.length;
  renderAuthUI();
  updateFavCounts();
  renderPapers();
})();
