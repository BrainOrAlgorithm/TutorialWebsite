(function () {
  const STORAGE_USER_KEY = "quancheng_user_v1";
  const STORAGE_FAV_KEY = "quancheng_favs_v1";

  const questions = window.JINAN_QUESTIONS || [];

  const state = {
    stage: "all", // all | zhongkao | gaokao | favorites
    subject: "all",
    year: "all",
    district: "all",
    difficulty: "all",
    search: "",
    user: loadUser(),
    favorites: loadFavorites(),
    activeQuestionId: null,
    generatedCode: null,
    codeCountdown: 0,
    countdownTimer: null
  };

  // DOM 元素
  const el = {
    statTotal: document.getElementById("statTotal"),
    questionGrid: document.getElementById("questionGrid"),
    emptyState: document.getElementById("emptyState"),
    resultsCountText: document.getElementById("resultsCountText"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    yearFilter: document.getElementById("yearFilter"),
    districtFilter: document.getElementById("districtFilter"),
    difficultyFilter: document.getElementById("difficultyFilter"),
    subjectFilters: document.getElementById("subjectFilters"),
    navTabs: document.querySelectorAll(".nav-tab[data-stage]"),
    mobileStageBtns: document.querySelectorAll(".mobile-stage-btn[data-stage]"),
    navFavoritesBtn: document.getElementById("navFavoritesBtn"),
    mobileFavBtn: document.getElementById("mobileFavBtn"),
    favCountBadge: document.getElementById("favCountBadge"),
    mobileFavCount: document.getElementById("mobileFavCount"),
    authBtn: document.getElementById("authBtn"),
    userPill: document.getElementById("userPill"),
    userAvatar: document.getElementById("userAvatar"),
    userPhoneText: document.getElementById("userPhoneText"),
    logoutBtn: document.getElementById("logoutBtn"),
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
    nicknameInput: document.getElementById("nicknameInput"),
    toast: document.getElementById("toast")
  };

  function loadUser() {
    try {
      const raw = localStorage.getItem(STORAGE_USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveUser(user) {
    state.user = user;
    if (user) {
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_USER_KEY);
    }
    renderAuthUI();
  }

  function loadFavorites() {
    try {
      const raw = localStorage.getItem(STORAGE_FAV_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveFavorites() {
    localStorage.setItem(STORAGE_FAV_KEY, JSON.stringify(state.favorites));
    updateFavCounts();
  }

  function updateFavCounts() {
    const count = state.favorites.length;
    el.favCountBadge.textContent = count;
    el.mobileFavCount.textContent = count;
  }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      el.toast.classList.add("hidden");
    }, 2600);
  }

  function maskPhone(phone) {
    return phone.replace(/^(\d{3})\d{4}(\d{4})$/, "$1****$2");
  }

  function renderAuthUI() {
    if (state.user) {
      el.authBtn.classList.add("hidden");
      el.userPill.classList.remove("hidden");
      const displayName = state.user.nickname || maskPhone(state.user.phone);
      el.userPhoneText.textContent = displayName;
      el.userAvatar.textContent = displayName.slice(0, 1);
    } else {
      el.authBtn.classList.remove("hidden");
      el.userPill.classList.add("hidden");
    }

    // 如果题目弹窗正开着，同步更新答案解锁状态
    if (state.activeQuestionId) {
      renderModalAnswerState(state.activeQuestionId);
    }
  }

  function getFilteredQuestions() {
    return questions.filter((q) => {
      if (state.stage === "favorites") {
        if (!state.favorites.includes(q.id)) return false;
      } else if (state.stage !== "all" && q.stage !== state.stage) {
        return false;
      }

      if (state.subject !== "all" && q.subject !== state.subject) return false;
      if (state.year !== "all" && q.year !== state.year) return false;
      if (state.district !== "all" && q.district !== state.district) return false;
      if (state.difficulty !== "all" && q.difficulty !== state.difficulty) return false;

      if (state.search.trim()) {
        const kw = state.search.trim().toLowerCase();
        const haystack = `${q.title} ${q.content} ${q.knowledgePoint} ${q.district} ${q.subject} ${q.year}`.toLowerCase();
        if (!haystack.includes(kw)) return false;
      }
      return true;
    });
  }

  function renderQuestions() {
    const list = getFilteredQuestions();
    el.statTotal.textContent = questions.length;
    el.resultsCountText.textContent = `共找到 ${list.length} 道精选试题`;

    const hasActiveFilters =
      state.stage !== "all" ||
      state.subject !== "all" ||
      state.year !== "all" ||
      state.district !== "all" ||
      state.difficulty !== "all" ||
      state.search.trim() !== "";
    el.resetFiltersBtn.classList.toggle("hidden", !hasActiveFilters);

    if (list.length === 0) {
      el.questionGrid.innerHTML = "";
      el.emptyState.classList.remove("hidden");
      return;
    }

    el.emptyState.classList.add("hidden");
    el.questionGrid.innerHTML = list
      .map((q) => {
        const isFav = state.favorites.includes(q.id);
        return `
          <article class="question-card" data-id="${q.id}">
            <div>
              <div class="card-top">
                <div class="card-tags">
                  <span class="tag tag-stage">${q.stageLabel}</span>
                  <span class="tag tag-subject">${q.subject}</span>
                  <span class="tag tag-diff-${q.difficulty}">${q.difficulty}</span>
                </div>
                <button class="card-fav-btn ${isFav ? "active" : ""}" data-fav-id="${q.id}" title="收藏">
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
      })
      .join("");
  }

  function openQuestionModal(id) {
    const q = questions.find((item) => item.id === id);
    if (!q) return;
    state.activeQuestionId = id;

    el.modalBadges.innerHTML = `
      <span class="tag tag-stage">${q.stageLabel}</span>
      <span class="tag tag-subject">${q.subject}</span>
      <span class="tag tag-diff-${q.difficulty}">${q.difficulty}</span>
    `;
    el.modalTitle.textContent = q.title;
    el.modalMeta.textContent = `${q.year}年 · ${q.district} · 考点：${q.knowledgePoint}`;
    el.modalContent.textContent = q.content;

    if (q.options && q.options.length > 0) {
      el.modalOptions.classList.remove("hidden");
      el.modalOptions.innerHTML = q.options
        .map((opt) => `<div class="option-item">${opt}</div>`)
        .join("");
    } else {
      el.modalOptions.classList.add("hidden");
      el.modalOptions.innerHTML = "";
    }

    renderModalAnswerState(id);
    updateModalFavButton(id);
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

  function updateModalFavButton(id) {
    const isFav = state.favorites.includes(id);
    el.modalFavBtn.textContent = isFav ? "★ 已收藏" : "☆ 收藏本题";
  }

  function toggleFavorite(id) {
    if (!state.user) {
      showToast("请先使用手机号登录后再收藏题目");
      openAuthModal();
      return;
    }
    const idx = state.favorites.indexOf(id);
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
      showToast("已取消收藏");
    } else {
      state.favorites.push(id);
      showToast("收藏成功");
    }
    saveFavorites();
    renderQuestions();
    if (state.activeQuestionId === id) {
      updateModalFavButton(id);
    }
  }

  function openAuthModal() {
    el.phoneError.classList.add("hidden");
    el.codeError.classList.add("hidden");
    el.authModal.classList.remove("hidden");
  }

  function closeAuthModal() {
    el.authModal.classList.add("hidden");
  }

  function setStage(stage) {
    state.stage = stage;
    el.navTabs.forEach((btn) => btn.classList.toggle("active", btn.dataset.stage === stage));
    el.navFavoritesBtn.classList.toggle("active", stage === "favorites");
    el.mobileStageBtns.forEach((btn) =>
      btn.classList.toggle("active", btn.dataset.stage === stage)
    );
    el.mobileFavBtn.classList.toggle("active", stage === "favorites");
    renderQuestions();
  }

  function resetAllFilters() {
    state.stage = "all";
    state.subject = "all";
    state.year = "all";
    state.district = "all";
    state.difficulty = "all";
    state.search = "";
    el.searchInput.value = "";
    el.clearSearchBtn.classList.add("hidden");
    el.yearFilter.value = "all";
    el.districtFilter.value = "all";
    el.difficultyFilter.value = "all";
    el.subjectFilters.querySelectorAll(".pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.subject === "all");
    });
    setStage("all");
  }

  // 事件绑定
  el.navTabs.forEach((btn) => {
    btn.addEventListener("click", () => setStage(btn.dataset.stage));
  });

  el.mobileStageBtns.forEach((btn) => {
    btn.addEventListener("click", () => setStage(btn.dataset.stage));
  });

  el.navFavoritesBtn.addEventListener("click", () => setStage("favorites"));
  el.mobileFavBtn.addEventListener("click", () => setStage("favorites"));

  el.subjectFilters.addEventListener("click", (e) => {
    const pill = e.target.closest(".pill");
    if (!pill) return;
    state.subject = pill.dataset.subject;
    el.subjectFilters.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    renderQuestions();
  });

  el.yearFilter.addEventListener("change", (e) => {
    state.year = e.target.value;
    renderQuestions();
  });

  el.districtFilter.addEventListener("change", (e) => {
    state.district = e.target.value;
    renderQuestions();
  });

  el.difficultyFilter.addEventListener("change", (e) => {
    state.difficulty = e.target.value;
    renderQuestions();
  });

  el.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    el.clearSearchBtn.classList.toggle("hidden", !state.search.trim());
    renderQuestions();
  });

  el.clearSearchBtn.addEventListener("click", () => {
    state.search = "";
    el.searchInput.value = "";
    el.clearSearchBtn.classList.add("hidden");
    renderQuestions();
  });

  el.resetFiltersBtn.addEventListener("click", resetAllFilters);
  el.emptyResetBtn.addEventListener("click", resetAllFilters);

  el.questionGrid.addEventListener("click", (e) => {
    const favBtn = e.target.closest("[data-fav-id]");
    if (favBtn) {
      e.stopPropagation();
      toggleFavorite(favBtn.dataset.favId);
      return;
    }
    const card = e.target.closest(".question-card");
    if (card) {
      openQuestionModal(card.dataset.id);
    }
  });

  el.closeQuestionModal.addEventListener("click", () => {
    el.questionModal.classList.add("hidden");
    state.activeQuestionId = null;
  });

  el.modalDoneBtn.addEventListener("click", () => {
    el.questionModal.classList.add("hidden");
    state.activeQuestionId = null;
  });

  el.modalFavBtn.addEventListener("click", () => {
    if (state.activeQuestionId) toggleFavorite(state.activeQuestionId);
  });

  el.unlockLoginBtn.addEventListener("click", openAuthModal);
  el.authBtn.addEventListener("click", openAuthModal);
  el.closeAuthModal.addEventListener("click", closeAuthModal);

  el.logoutBtn.addEventListener("click", () => {
    saveUser(null);
    showToast("已退出登录");
  });

  // 手机号验证码发送
  el.sendCodeBtn.addEventListener("click", () => {
    const phone = el.phoneInput.value.trim();
    if (!/^1[3-9]\d{9}$/.test(phone)) {
      el.phoneError.classList.remove("hidden");
      return;
    }
    el.phoneError.classList.add("hidden");

    const code = String(Math.floor(100000 + Math.random() * 900000));
    state.generatedCode = code;
    el.codeHint.textContent = `演示验证码：${code}（正式上线后将通过短信接口发送）`;
    showToast(`验证码已发送：${code}`);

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

  // 手机号登录/注册提交
  el.authForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const phone = el.phoneInput.value.trim();
    const code = el.codeInput.value.trim();
    const nickname = el.nicknameInput.value.trim();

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

    saveUser({ phone, nickname, loginAt: Date.now() });
    closeAuthModal();
    showToast("登录成功，已解锁全部答案与解析！");
  });

  // 初始化
  renderAuthUI();
  updateFavCounts();
  renderQuestions();
})();
