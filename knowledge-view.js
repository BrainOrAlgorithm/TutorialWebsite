/**
 * 泉城题库 · 所有知识点（#/knowledge）
 * 双视图系统：
 * 1) 按年级时间线（七上 → 七下 → 八上 → 八下 → 九上 → 九下 → 济南中考冲刺）：一条竖线阶梯式向上，逐步攀升
 * 2) 按中考考频概率与复习优先级（从高到低排序）：基于本站全部真实济南中考真题 + 各区一模/二模/三模卷实时统计出题概率与复习优先级（P0~P3）
 * 每阶均配：核心定理公式 + 济南中考考频剖析 + 避坑提醒 + 2 道分步精讲例题 + 本站 5,048+ 道济南真题一键直刷与原卷定位。
 */
(function () {
  "use strict";
  const D = window.QCData, E = window.QuanchengExamEngine, UI = window.QCUI, C = window.QCCore;
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const loadLS = (k, f) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? f : v; } catch { return f; } };
  const saveLS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  const KEY_DONE = "quancheng_kn_done_v1";
  const STAGES = [
    { id: "g7a", short: "七上", name: "第 1 阶 · 七年级上学期", sub: "北师大版 6 章核心 · 奠基起跑：从算术迈向有理数、整式代数与空间几何", color: "#2563eb", soft: "#eff6ff" },
    { id: "g7b", short: "七下", name: "第 2 阶 · 七年级下学期", sub: "北师大版 6 章核心 · 能力跃迁：整式乘除公式与全等/轴对称几何证明启蒙", color: "#0891b2", soft: "#ecfeff" },
    { id: "g8a", short: "八上", name: "第 3 阶 · 八年级上学期", sub: "北师大版 7 章核心 · 数形结合：勾股定理、实数根式、坐标系与一次函数", color: "#059669", soft: "#ecfdf5" },
    { id: "g8b", short: "八下", name: "第 4 阶 · 八年级下学期", sub: "北师大版 6 章核心 · 变形攻坚：不等式、旋转对称、因式分解、分式与平行四边形", color: "#d97706", soft: "#fffbeb" },
    { id: "g9a", short: "九上", name: "第 5 阶 · 九年级上学期", sub: "北师大版核心主力 · 中考主战场：特殊平行四边形、一元二次方程、相似与反比例", color: "#ea580c", soft: "#fff7ed" },
    { id: "g9b", short: "九下", name: "第 6 阶 · 九年级下学期", sub: "北师大版终极三章 · 压轴封神：锐角三角函数、二次函数压轴与圆综合", color: "#7c3aed", soft: "#f5f3ff" },
    { id: "zk",  short: "中考冲刺", name: "第 7 阶 · 济南中考综合压轴总复习", sub: "贯通初中三年高频专题：尺规作图、方程函数建模应用与规律新定义拓展", color: "#dc2626", soft: "#fef2f2" }
  ];
  const STAGE_MAP = new Map(STAGES.map((s) => [s.id, s]));

  const PRIORITIES = [
    { id: "p0", code: "P0", short: "P0 必抢满分", name: "P0 · 必抢满分级（中考/模考主考概率 ≥ 80%）", sub: "几乎套套必考的济南中考铁打核心，一轮复习必须最先吃透、确保零失分", color: "#dc2626", soft: "#fef2f2" },
    { id: "p1", code: "P1", short: "P1 核心拉分", name: "P1 · 核心拉分级（中考/模考主考概率 50%–79%）", sub: "高频主干考点与中档/压轴大题常客，是冲刺重点高中最关键的提分抓手", color: "#ea580c", soft: "#fff7ed" },
    { id: "p2", code: "P2", short: "P2 稳拿常考", name: "P2 · 稳拿常考级（中考/模考主考概率 20%–49%）", sub: "周期性轮考与中档稳分模块，二轮专项查漏补缺性价比极高", color: "#2563eb", soft: "#eff6ff" },
    { id: "p3", code: "P3", short: "P3 衔接基石", name: "P3 · 衔接基石级（独立主考 < 20% · 多融合进大题）", sub: "七八年级同步期中期末必考基石，中考时常作为底层工具渗透于几何与函数压轴题中", color: "#059669", soft: "#ecfdf5" }
  ];
  const PRIO_MAP = new Map(PRIORITIES.map((p) => [p.id, p]));
  const COMING_SUBS = ["物理", "英语", "语文", "化学", "历史", "道法"];

  let dataJob = null, LADDER = null, BANK = null, rootEl = null, bound = false;
  let topicRowsMap = new Map();
  let topicStatsMap = new Map();
  let sampleMeta = { zkTotal: 0, mockTotal: 0, examTotal: 0, mathPapersTotal: 0, mathQTotal: 0 };
  const doneSet = new Set(loadLS(KEY_DONE, []));

  const S = {
    subject: "数学",
    mode: "timeline", // "timeline" | "priority"
    stage: "",
    prio: "",
    gradeFilter: "",  // used in priority mode: "" | "七年级" | "八年级" | "九年级"
    q: "",
    onlyTodo: false,
    openIds: new Set(["m01"]),
    bankOpen: new Set(),
    bankFilter: {}, // stepId -> { grade: '', kind: '', level: '' }
    bankLimit: {},
    hideSol: new Set()
  };

  function isZKPaper(p) {
    if (!p) return false;
    const s = `${p.term || ""} ${p.examType || ""} ${p.id || ""}`;
    const t = `${p.term || ""} ${p.title || ""}`;
    return /中考真题|zhongkao|\bzk\b/i.test(s) && !/模/.test(t);
  }
  function isMockPaper(p) {
    if (!p || isZKPaper(p)) return false;
    const s = `${p.term || ""} ${p.examType || ""} ${p.id || ""} ${p.title || ""}`;
    if (/期中|期末|月考|学情自测|开学|摸底|周测|单元|贯通/.test(s)) return false;
    if (/-a-/.test(p.id || "")) return false;
    return /一模|二模|三模|mock|ym[123]|中考模拟|学考.*模拟/i.test(s);
  }

  function renderMathHTML(str) {
    const raw = C && C.typo ? C.typo(str == null ? "" : String(str), "数学") : String(str ?? "");
    const tokens = [];
    const masked = raw.replace(/\$\$[\s\S]+?\$\$|\$[^$]+?\$/g, (part) => {
      const idx = tokens.length;
      if (/^\$\$[\s\S]+\$\$$/.test(part)) {
        const tex = part.slice(2, -2);
        tokens.push(`<span class="mx mx-display" data-tex="${esc(tex)}">${esc(tex)}</span>`);
      } else {
        const tex = part.slice(1, -1);
        tokens.push(`<span class="mx" data-tex="${esc(tex)}">${esc(tex)}</span>`);
      }
      return `\u0001KM${idx}\u0002`;
    });
    return esc(masked)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>")
      .replace(/\u0001KM(\d+)\u0002/g, (_, i) => tokens[Number(i)] || "");
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const sc = document.createElement("script");
      sc.src = src;
      sc.onload = () => resolve();
      sc.onerror = () => reject(new Error("failed to load " + src));
      document.head.appendChild(sc);
    });
  }

  async function ensureLoaded() {
    if (LADDER && BANK) return;
    if (!dataJob) {
      const v = (window.QC_INDEX && window.QC_INDEX.built) || "1";
      dataJob = Promise.all([
        window.QC_MATH_LADDER ? Promise.resolve() : loadScript(`data/math-ladder.js?v=${encodeURIComponent(v)}`),
        D.bank().catch(() => null)
      ]).then(([, bk]) => {
        LADDER = window.QC_MATH_LADDER || { steps: [] };
        BANK = bk || window.QC_BANK || { r: [], p: [], t: [] };
        buildTopicRowsAndStats();
      }).catch((err) => {
        dataJob = null;
        throw err;
      });
    }
    await dataJob;
  }

  function buildTopicRowsAndStats() {
    topicRowsMap = new Map();
    topicStatsMap = new Map();
    const allIndexPapers = (window.QC_INDEX && window.QC_INDEX.papers) || [];
    const mathPapers = allIndexPapers.filter((p) => p.subject === "数学");
    const zkSetAll = new Set(mathPapers.filter(isZKPaper).map((p) => p.id));
    const mockSetAll = new Set(mathPapers.filter(isMockPaper).map((p) => p.id));
    const examTotal = zkSetAll.size + mockSetAll.size;

    const rawStats = new Map();
    let mathQTotal = 0;

    if (BANK && Array.isArray(BANK.r)) {
      for (let i = 0; i < BANK.r.length; i++) {
        const r = BANK.r[i];
        const pid = BANK.p[r[0]];
        const p = D.get(pid);
        if (!p || p.subject !== "数学") continue;
        const t = BANK.t[r[3]];
        if (!t) continue;
        mathQTotal++;
        const isZk = zkSetAll.has(pid);
        const isMk = mockSetAll.has(pid);

        let arr = topicRowsMap.get(t);
        if (!arr) { arr = []; topicRowsMap.set(t, arr); }
        arr.push({
          paperId: pid,
          secId: r[1],
          num: r[2],
          isSubj: Boolean(r[4]),
          isZk,
          isMock: isMk,
          isExam: isZk || isMk,
          grade: p.grade || "",
          district: p.district || "",
          year: String(p.year || ""),
          title: p.shortTitle || p.title || pid,
          term: p.term || p.examType || ""
        });

        let st = rawStats.get(t);
        if (!st) { st = { zkHits: new Set(), mockHits: new Set(), zkQ: 0, mockQ: 0, allQ: 0, subjQ: 0 }; rawStats.set(t, st); }
        st.allQ++;
        if (r[4]) st.subjQ++;
        if (isZk) { st.zkHits.add(pid); st.zkQ++; }
        else if (isMk) { st.mockHits.add(pid); st.mockQ++; }
      }
    }

    topicRowsMap.forEach((arr) => {
      arr.sort((a, b) => (b.isZk - a.isZk) || (b.isMock - a.isMock) || (Number(b.year || 0) - Number(a.year || 0)) || a.paperId.localeCompare(b.paperId) || (parseInt(a.num, 10) || 0) - (parseInt(b.num, 10) || 0));
    });

    sampleMeta = {
      zkTotal: zkSetAll.size,
      mockTotal: mockSetAll.size,
      examTotal,
      mathPapersTotal: mathPapers.length,
      mathQTotal
    };

    const steps = (LADDER && LADDER.steps) || [];
    steps.forEach((step) => {
      const s = rawStats.get(step.bankTopic) || { zkHits: new Set(), mockHits: new Set(), zkQ: 0, mockQ: 0, allQ: 0, subjQ: 0 };
      const zkHitCount = s.zkHits.size;
      const mockHitCount = s.mockHits.size;
      const examHitCount = zkHitCount + mockHitCount;
      const prob = examTotal ? Math.round((examHitCount / examTotal) * 100) : 0;
      const avgPerExam = examTotal ? +((s.zkQ + s.mockQ) / examTotal).toFixed(2) : 0;
      const prioId = prob >= 80 ? "p0" : prob >= 50 ? "p1" : prob >= 20 ? "p2" : "p3";
      const subjPct = s.allQ ? Math.round((s.subjQ / s.allQ) * 100) : 0;
      topicStatsMap.set(step.bankTopic, {
        zkHits: zkHitCount,
        mockHits: mockHitCount,
        examHits: examHitCount,
        examTotal,
        prob,
        avgPerExam,
        allQ: s.allQ,
        examQ: s.zkQ + s.mockQ,
        subjPct,
        prioId,
        prio: PRIO_MAP.get(prioId)
      });
    });

    // Assign exact rank 1..38 by empirical exam probability -> avg questions per exam -> total bank questions
    const ranked = [...steps].sort((a, b) => {
      const sa = topicStatsMap.get(a.bankTopic), sb = topicStatsMap.get(b.bankTopic);
      return (sb.prob - sa.prob) || (sb.zkHits - sa.zkHits) || (sb.avgPerExam - sa.avgPerExam) || (sb.allQ - sa.allQ);
    });
    ranked.forEach((st, idx) => {
      const info = topicStatsMap.get(st.bankTopic);
      if (info) info.rank = idx + 1;
    });
  }

  function getStats(st) {
    return topicStatsMap.get(st.bankTopic) || { zkHits: 0, mockHits: 0, examHits: 0, examTotal: sampleMeta.examTotal, prob: 0, avgPerExam: 0, allQ: 0, examQ: 0, subjPct: 0, prioId: "p3", prio: PRIO_MAP.get("p3"), rank: 38 };
  }

  function getWrongTopicCount(topic) {
    if (!E || !E.getWrongBook) return 0;
    const wb = E.getWrongBook();
    let n = 0;
    for (const w of wb) {
      if (!w.ok && w.subject === "数学" && (w.topic === topic || w.knowledgePoint === topic)) n++;
    }
    return n;
  }

  function filterSteps() {
    const all = (LADDER && LADDER.steps) || [];
    const kw = S.q.trim().toLowerCase();
    const list = all.filter((st) => {
      const info = getStats(st);
      if (S.mode === "timeline" && S.stage && st.stage !== S.stage) return false;
      if (S.mode === "priority") {
        if (S.prio && info.prioId !== S.prio) return false;
        if (S.gradeFilter && st.grade !== S.gradeFilter) return false;
      }
      if (S.onlyTodo && doneSet.has(st.id)) return false;
      if (!kw) return true;
      const hay = [
        st.title, st.chapter, st.bankTopic, st.summary, st.jinanFocus, st.prereq, st.nextLink, info.prio.short,
        ...(st.formulas || []),
        ...(st.pitfalls || []),
        ...((st.concepts || []).map((c) => `${c.name} ${c.detail}`)),
        ...((st.examples || []).map((ex) => `${ex.tag} ${ex.stem} ${ex.idea} ${ex.takeaway}`))
      ].join(" ").toLowerCase();
      return hay.includes(kw);
    });
    if (S.mode === "priority") {
      list.sort((a, b) => getStats(a).rank - getStats(b).rank);
    } else {
      list.sort((a, b) => a.step - b.step);
    }
    return list;
  }

  function filteredBankRows(st) {
    const all = topicRowsMap.get(st.bankTopic) || [];
    const f = S.bankFilter[st.id] || { grade: "", kind: "", level: "" };
    return all.filter((r) => {
      if (f.level === "exam" && !r.isExam) return false;
      if (f.grade && r.grade !== f.grade) return false;
      if (f.kind === "obj" && r.isSubj) return false;
      if (f.kind === "subj" && !r.isSubj) return false;
      return true;
    });
  }

  function renderBankDrawer(st) {
    const all = topicRowsMap.get(st.bankTopic) || [];
    const f = S.bankFilter[st.id] || { grade: "", kind: "", level: "" };
    const rows = filteredBankRows(st);
    const limit = S.bankLimit[st.id] || 12;
    const shown = rows.slice(0, limit);
    const gCounts = { "七年级": 0, "八年级": 0, "九年级": 0 };
    let examCnt = 0;
    all.forEach((r) => {
      if (r.grade in gCounts) gCounts[r.grade]++;
      if (r.isExam) examCnt++;
    });
    const objCnt = all.filter((r) => !r.isSubj).length;
    const subjCnt = all.length - objCnt;

    return `<div class="kn-bank-box" data-bank-box="${esc(st.id)}">
      <div class="kn-bank-bar">
        <div class="kn-bank-filters">
          ${examCnt ? `<div class="kn-fgrp">
            <span>来源</span>
            <button type="button" class="${!f.level ? "on" : ""}" data-kn-bf="${esc(st.id)}" data-bf-k="level" data-bf-v="">全站(${all.length})</button>
            <button type="button" class="${f.level === "exam" ? "on" : ""}" data-kn-bf="${esc(st.id)}" data-bf-k="level" data-bf-v="exam">仅中考/一二模(${examCnt})</button>
          </div>` : ""}
          <div class="kn-fgrp">
            <span>年级</span>
            <button type="button" class="${!f.grade ? "on" : ""}" data-kn-bf="${esc(st.id)}" data-bf-k="grade" data-bf-v="">全部</button>
            ${["七年级", "八年级", "九年级"].filter((g) => gCounts[g] > 0).map((g) => `<button type="button" class="${f.grade === g ? "on" : ""}" data-kn-bf="${esc(st.id)}" data-bf-k="grade" data-bf-v="${esc(g)}">${g.replace("年级", "")}(${gCounts[g]})</button>`).join("")}
          </div>
          <div class="kn-fgrp">
            <span>题型</span>
            <button type="button" class="${!f.kind ? "on" : ""}" data-kn-bf="${esc(st.id)}" data-bf-k="kind" data-bf-v="">全部</button>
            ${objCnt ? `<button type="button" class="${f.kind === "obj" ? "on" : ""}" data-kn-bf="${esc(st.id)}" data-bf-k="kind" data-bf-v="obj">选填(${objCnt})</button>` : ""}
            ${subjCnt ? `<button type="button" class="${f.kind === "subj" ? "on" : ""}" data-kn-bf="${esc(st.id)}" data-bf-k="kind" data-bf-v="subj">解答(${subjCnt})</button>` : ""}
          </div>
        </div>
        ${rows.length ? `<button type="button" class="btn btn-primary btn-sm" data-kn-drill-filtered="${esc(st.id)}">按当前筛选抽 ${Math.min(10, rows.length)} 题开刷 →</button>` : ""}
      </div>
      ${rows.length ? `<div class="kn-q-list">${shown.map((r) => `
        <a class="kn-q-row" href="#/p/${encodeURIComponent(r.paperId)}/${encodeURIComponent(r.secId)}/${encodeURIComponent(r.num)}">
          <span class="kn-q-meta">
            ${r.isZk ? `<b class="is-zk">中考</b>` : (r.isMock ? `<b class="is-mk">模考</b>` : `<b>${esc(r.year || "济南")}</b>`)}
            <em>${esc(r.district || r.grade)}</em>
          </span>
          <span class="kn-q-title">${esc(r.title)}</span>
          <span class="kn-q-no">第 ${esc(r.num)} 题</span>
          <span class="kn-q-kind ${r.isSubj ? "is-subj" : ""}">${r.isSubj ? "解答" : "选填"}</span>
          <span class="kn-q-go">看原题 ↗</span>
        </a>`).join("")}</div>
        ${rows.length > limit ? `<div class="kn-bank-more"><button type="button" class="btn btn-sm" data-kn-more="${esc(st.id)}">再展开 20 道（还有 ${rows.length - limit} 道）</button></div>` : ""}`
        : `<div class="kn-bank-empty">当前筛选组合下暂无真题，点上方「全部」可查看本知识点全部 ${all.length} 道济南真题。</div>`}
    </div>`;
  }

  function renderStepCard(st, accentMeta) {
    const isOpen = S.openIds.has(st.id);
    const isDone = doneSet.has(st.id);
    const rows = topicRowsMap.get(st.bankTopic) || [];
    const totalQ = rows.length;
    const wrongN = getWrongTopicCount(st.bankTopic);
    const bankOpened = S.bankOpen.has(st.id);
    const stepStr = String(st.step).padStart(2, "0");
    const info = getStats(st);
    const stageMeta = STAGE_MAP.get(st.stage) || STAGES[0];
    const prio = info.prio;
    const isPrioMode = S.mode === "priority";
    const dotLabel = isDone ? "✓" : (isPrioMode ? `#${info.rank}` : stepStr);

    return `<article class="kn-node ${isOpen ? "is-open" : ""} ${isDone ? "is-done" : ""}" id="kn-${esc(st.id)}" style="--st-c:${accentMeta.color};--st-soft:${accentMeta.soft}">
      <div class="kn-rail" aria-hidden="true">
        <span class="kn-dot">${dotLabel}</span>
      </div>
      <div class="kn-card">
        <div class="kn-card-head" data-kn-toggle="${esc(st.id)}" role="button" tabindex="0" aria-expanded="${isOpen}">
          <div class="kn-head-main">
            <div class="kn-badges">
              <span class="kn-prio-pill is-${esc(info.prioId)}">${esc(prio.short)}</span>
              <span class="kn-step-pill" style="--pill-c:${stageMeta.color}">${esc(stageMeta.short)} · 第 ${stepStr} 阶</span>
              <span class="kn-chap">${esc(st.chapter)}</span>
              <span class="kn-rank-pill">中考热榜第 ${info.rank} 位</span>
            </div>
            <h3 class="kn-title">${esc(st.title)}</h3>
            <p class="kn-sum">${renderMathHTML(st.summary)}</p>
          </div>
          <div class="kn-head-side">
            <span class="kn-qcnt" title="泉城题库实配济南本地真题数"><b>${totalQ}</b> 道真题</span>
            ${wrongN ? `<span class="kn-wrong-pill">错题 ${wrongN}</span>` : ""}
            <button type="button" class="kn-done-btn ${isDone ? "on" : ""}" data-kn-done="${esc(st.id)}" title="${isDone ? "取消已学完标记" : "标记本阶梯已掌握"}">${isDone ? "✓ 已掌握" : "○ 打卡"}</button>
            <span class="kn-chev" aria-hidden="true">${isOpen ? "收起 ▴" : "精讲与例题 ▾"}</span>
          </div>
        </div>

        <div class="kn-prob-strip is-${esc(info.prioId)}">
          <div class="kn-prob-meter">
            <span class="kn-prob-lbl">济南中考/模考主考概率</span>
            <div class="kn-prob-track" role="progressbar" aria-valuenow="${info.prob}" aria-valuemin="0" aria-valuemax="100">
              <i style="width:${Math.max(info.prob, 2)}%"></i>
            </div>
            <strong class="kn-prob-pct">${info.prob}%</strong>
          </div>
          <div class="kn-prob-facts">
            <span>济南中考命中 <b>${info.zkHits}/${sampleMeta.zkTotal}</b> 套</span>
            <span>一二三模命中 <b>${info.mockHits}/${sampleMeta.mockTotal}</b> 套</span>
            <span>套均 <b>${info.avgPerExam}</b> 题</span>
            <span>中考/模考原题 <b>${info.examQ}</b> 道</span>
          </div>
        </div>

        <div class="kn-bridge">
          <span><b>前置基石：</b>${renderMathHTML(st.prereq)}</span>
          <span class="kn-bridge-arr" aria-hidden="true">→</span>
          <span><b>向上进阶：</b>${renderMathHTML(st.nextLink)}</span>
        </div>

        <div class="kn-quick-bar">
          <div class="kn-quick-acts">
            <button type="button" class="btn btn-primary btn-sm" data-kn-drill="${esc(st.id)}" data-kn-size="10" ${totalQ ? "" : "disabled"}>直接刷 10 道本知识点真题 →</button>
            ${info.examQ ? `<button type="button" class="btn btn-sm" data-kn-drill-exam="${esc(st.id)}" data-kn-size="10">专刷中考/模考真题(${info.examQ})</button>` : `<button type="button" class="btn btn-sm" data-kn-drill="${esc(st.id)}" data-kn-size="5" ${totalQ ? "" : "disabled"}>速刷 5 题</button>`}
            <button type="button" class="btn btn-sm ${bankOpened ? "is-active" : ""}" data-kn-bank="${esc(st.id)}" ${totalQ ? "" : "disabled"}>${bankOpened ? "收起真题列表" : `看题库全部 ${totalQ} 道真题 ▾`}</button>
            <a class="btn btn-sm" href="#/zujuan?s=${encodeURIComponent("数学")}&tp=${encodeURIComponent(st.bankTopic)}">去智能组卷 ↗</a>
          </div>
          ${!isOpen ? `<button type="button" class="kn-expand-link" data-kn-toggle="${esc(st.id)}">展开详细精讲 ＋ ${(st.examples || []).length} 道例题拆解 ▾</button>` : ""}
        </div>

        ${bankOpened ? renderBankDrawer(st) : ""}

        ${isOpen ? `<div class="kn-body">
          <div class="kn-sec">
            <h4><span class="kn-sec-no">01</span>核心知识体系与定理精讲</h4>
            <div class="kn-concepts">
              ${(st.concepts || []).map((c) => `<div class="kn-c-item"><b>${renderMathHTML(c.name)}</b><p>${renderMathHTML(c.detail)}</p></div>`).join("")}
            </div>
          </div>

          ${(st.formulas && st.formulas.length) ? `<div class="kn-sec">
            <h4><span class="kn-sec-no">02</span>必背核心公式、判定与实用口诀</h4>
            <ul class="kn-formulas">${st.formulas.map((f) => `<li>${renderMathHTML(f)}</li>`).join("")}</ul>
          </div>` : ""}

          <div class="kn-sec kn-dual">
            <div class="kn-box is-jn">
              <h4><span class="kn-sec-no">03</span>济南中考与区统考高频考法</h4>
              <p>${renderMathHTML(st.jinanFocus)}</p>
            </div>
            <div class="kn-box is-pit">
              <h4><span class="kn-sec-no">04</span>高频扣分陷阱与避坑提醒</h4>
              <ul>${(st.pitfalls || []).map((p) => `<li>${renderMathHTML(p)}</li>`).join("")}</ul>
            </div>
          </div>

          <div class="kn-sec">
            <h4><span class="kn-sec-no">05</span>典型例题分步精讲（共 ${(st.examples || []).length} 道 · 按济南中考采分点规范书写）</h4>
            <div class="kn-examples">
              ${(st.examples || []).map((ex, idx) => {
                const k = `${st.id}_${idx}`;
                const hidden = S.hideSol.has(k);
                return `<div class="kn-ex">
                  <div class="kn-ex-h">
                    <span class="kn-ex-tag">例题 ${idx + 1} · ${esc(ex.tag || "典型例题")}</span>
                    <button type="button" class="kn-ex-tog" data-kn-sol="${esc(k)}">${hidden ? "展开破题思路与规范解答 ▾" : "先藏起解析自己练 ▴"}</button>
                  </div>
                  <div class="kn-ex-stem">${renderMathHTML(ex.stem)}</div>
                  ${hidden ? `<div class="kn-ex-hidden">已隐藏解析——先在草稿纸上独立尝试，再点击右上角「展开破题思路与规范解答」核对！</div>` : `
                  <div class="kn-ex-sol">
                    <div class="kn-ex-idea"><b>【破题思路】</b>${renderMathHTML(ex.idea)}</div>
                    <ol class="kn-ex-steps">${(ex.steps || []).map((step) => `<li>${renderMathHTML(step)}</li>`).join("")}</ol>
                    <div class="kn-ex-ans"><b>【标准答案】</b><span>${renderMathHTML(ex.answer)}</span></div>
                    <div class="kn-ex-tip"><b>【方法提炼】</b>${renderMathHTML(ex.takeaway)}</div>
                  </div>`}
                </div>`;
              }).join("")}
            </div>
          </div>
        </div>` : ""}
      </div>
    </article>`;
  }

  function renderAll() {
    if (!rootEl || !LADDER) return;
    const allSteps = LADDER.steps || [];
    const shownSteps = filterSteps();
    const doneCnt = allSteps.filter((st) => doneSet.has(st.id)).length;
    const pct = allSteps.length ? Math.round((doneCnt / allSteps.length) * 100) : 0;
    const totalExamples = allSteps.reduce((acc, st) => acc + (st.examples || []).length, 0);
    const isPrioMode = S.mode === "priority";

    let grouped = [];
    if (isPrioMode) {
      grouped = PRIORITIES.map((pr) => {
        const list = shownSteps.filter((st) => getStats(st).prioId === pr.id);
        const allIn = allSteps.filter((st) => getStats(st).prioId === pr.id);
        const qSum = allIn.reduce((acc, st) => acc + ((topicRowsMap.get(st.bankTopic) || []).length), 0);
        const dSum = allIn.filter((st) => doneSet.has(st.id)).length;
        return { meta: pr, list, allCount: allIn.length, qSum, dSum };
      }).filter((g) => g.list.length > 0);
    } else {
      grouped = STAGES.map((stage) => {
        const list = shownSteps.filter((st) => st.stage === stage.id);
        const allIn = allSteps.filter((st) => st.stage === stage.id);
        const qSum = allIn.reduce((acc, st) => acc + ((topicRowsMap.get(st.bankTopic) || []).length), 0);
        const dSum = allIn.filter((st) => doneSet.has(st.id)).length;
        return { meta: stage, list, allCount: allIn.length, qSum, dSum };
      }).filter((g) => g.list.length > 0);
    }

    const allOpened = shownSteps.length > 0 && shownSteps.every((st) => S.openIds.has(st.id));

    rootEl.innerHTML = `
      <div class="kn-hero panel">
        <div class="kn-hero-top">
          <div>
            <div class="kn-kicker">泉城题库 · 实证大数据知识图谱</div>
            <h1>所有知识点 · 阶梯精讲与中考概率剖析</h1>
            <p>严格对标<b>济南北师大版教材进度</b>，并基于本站收录的 <b>${sampleMeta.zkTotal} 套济南中考真题 ＋ ${sampleMeta.mockTotal} 套济南各区一二三模真题（共 ${sampleMeta.examTotal} 套大考卷 / ${sampleMeta.mathQTotal} 道数学真题）</b>实时统计每个知识点的<b>中考出题概率与复习优先级（P0–P3）</b>，支持「按年级时间线」与「按中考概率从高到低」双视图一键切换！</p>
          </div>
          <div class="kn-prog-card">
            <div class="kn-prog-top"><span>数学 38 阶掌握进度</span><b>${doneCnt} / ${allSteps.length} 阶（${pct}%）</b></div>
            <div class="kn-prog-bar"><i style="width:${pct}%"></i></div>
            <div class="kn-prog-stats">
              <div><b>${sampleMeta.examTotal}</b><span>中考/模考样本</span></div>
              <div><b>${totalExamples}</b><span>分步精讲例题</span></div>
              <div><b>${sampleMeta.mathQTotal}</b><span>直连济南真题</span></div>
            </div>
          </div>
        </div>

        <div class="kn-sub-bar" role="tablist" aria-label="学科选择">
          <button type="button" class="kn-sub on" aria-selected="true">数学 <i>38 阶已全通</i></button>
          ${COMING_SUBS.map((sub) => `<button type="button" class="kn-sub is-soon" data-kn-soon="${esc(sub)}">${esc(sub)} <i>陆续精编</i></button>`).join("")}
        </div>
      </div>

      <div class="kn-toolbar">
        <div class="kn-mode-row">
          <div class="kn-mode-seg" role="tablist" aria-label="知识点划分与排序方式">
            <button type="button" class="${!isPrioMode ? "on" : ""}" data-kn-mode="timeline" aria-selected="${!isPrioMode}">📈 按年级时间线（七上 → 中考阶梯）</button>
            <button type="button" class="${isPrioMode ? "on" : ""}" data-kn-mode="priority" aria-selected="${isPrioMode}">🔥 按中考概率与优先级（从高到低）</button>
          </div>
          <span class="kn-sample-note">实证口径：基于站内 ${sampleMeta.zkTotal} 套济南中考 ＋ ${sampleMeta.mockTotal} 套一二三模「独立主考点」真实命中率（底层运算/勾股等工具考点亦会高频融合于压轴大题）</span>
        </div>

        ${!isPrioMode ? `<div class="kn-stage-pills" role="group" aria-label="按学期阶梯筛选">
          <button type="button" class="kn-sp ${!S.stage ? "on" : ""}" data-kn-stage="">全部 ${allSteps.length} 阶</button>
          ${STAGES.map((st) => {
            const cnt = allSteps.filter((x) => x.stage === st.id).length;
            return `<button type="button" class="kn-sp ${S.stage === st.id ? "on" : ""}" data-kn-stage="${esc(st.id)}" style="--sp-c:${st.color}"><i></i>${esc(st.short)}<span>${cnt}</span></button>`;
          }).join("")}
        </div>` : `<div class="kn-stage-pills" role="group" aria-label="按复习优先级与年级筛选">
          <button type="button" class="kn-sp ${!S.prio ? "on" : ""}" data-kn-prio="">全部优先级(${allSteps.length})</button>
          ${PRIORITIES.map((pr) => {
            const cnt = allSteps.filter((x) => getStats(x).prioId === pr.id).length;
            return `<button type="button" class="kn-sp ${S.prio === pr.id ? "on" : ""}" data-kn-prio="${esc(pr.id)}" style="--sp-c:${pr.color}"><i></i>${esc(pr.short)}<span>${cnt}</span></button>`;
          }).join("")}
          <span class="kn-pill-sep" aria-hidden="true">|</span>
          <button type="button" class="kn-sp ${!S.gradeFilter ? "on" : ""}" data-kn-gf="">全年级</button>
          ${["七年级", "八年级", "九年级"].map((g) => `<button type="button" class="kn-sp ${S.gradeFilter === g ? "on" : ""}" data-kn-gf="${esc(g)}">只看${g}</button>`).join("")}
        </div>`}

        <div class="kn-search-row">
          <input type="search" id="knSearch" class="kn-search" value="${esc(S.q)}" placeholder="搜知识点、公式、模型或优先级（如：P0、将军饮马、铅垂高、韦达定理、垂径定理）" />
          <label class="kn-chk"><input type="checkbox" id="knOnlyTodo" ${S.onlyTodo ? "checked" : ""} /> 只看未掌握</label>
          <button type="button" class="btn btn-sm" id="knToggleAll">${allOpened ? "全部收起" : "展开全部精讲"}</button>
        </div>
      </div>

      ${grouped.length ? `<div class="kn-ladder">${grouped.map((g) => `
        <section class="kn-stage-sec" data-stage="${esc(g.meta.id)}" style="--st-c:${g.meta.color};--st-soft:${g.meta.soft}">
          <header class="kn-stage-hd">
            <div class="kn-stage-badge">${esc(g.meta.code || g.meta.short)}</div>
            <div class="kn-stage-info">
              <h2>${esc(g.meta.name)}</h2>
              <p>${esc(g.meta.sub)}</p>
            </div>
            <div class="kn-stage-stat">
              <span>已掌握 <b>${g.dSum}/${g.allCount}</b> 阶</span>
              <span>实配 <b>${g.qSum}</b> 道济南真题</span>
            </div>
          </header>
          <div class="kn-timeline">
            ${g.list.map((st) => renderStepCard(st, g.meta)).join("")}
          </div>
        </section>`).join("")}</div>`
        : `<div class="empty"><h3>没有找到匹配的数学知识点</h3><p>换个关键词或筛选条件，查看全部 38 个初中数学知识点。</p><button type="button" class="btn btn-primary" id="knReset">重置筛选查看全部 38 阶</button></div>`}
    `;

    if (E && E.typesetMath) {
      requestAnimationFrame(() => E.typesetMath(rootEl));
    }
  }

  function bindEvents() {
    if (bound) return;
    bound = true;

    document.addEventListener("input", (ev) => {
      if (!rootEl || !rootEl.contains(ev.target)) return;
      if (ev.target.id === "knSearch") {
        S.q = ev.target.value;
        if (S.q.trim()) filterSteps().slice(0, 6).forEach((st) => S.openIds.add(st.id));
        renderAll();
        const inp = rootEl.querySelector("#knSearch");
        if (inp) { inp.focus(); try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch {} }
      }
    });

    document.addEventListener("change", (ev) => {
      if (!rootEl || !rootEl.contains(ev.target)) return;
      if (ev.target.id === "knOnlyTodo") {
        S.onlyTodo = ev.target.checked;
        renderAll();
      }
    });

    document.addEventListener("click", (ev) => {
      if (!rootEl || !rootEl.contains(ev.target)) return;

      const soonBtn = ev.target.closest("[data-kn-soon]");
      if (soonBtn) {
        UI.toast(`首期已优先完成「初中数学」七上至中考全 38 阶精讲与概率剖析，「${soonBtn.dataset.knSoon}」将按同等标准陆续上线`);
        return;
      }

      const modeBtn = ev.target.closest("[data-kn-mode]");
      if (modeBtn) {
        S.mode = modeBtn.dataset.knMode === "priority" ? "priority" : "timeline";
        const first = filterSteps()[0];
        if (first) S.openIds.add(first.id);
        renderAll();
        return;
      }

      const stageBtn = ev.target.closest("[data-kn-stage]");
      if (stageBtn) {
        S.stage = stageBtn.dataset.knStage || "";
        const first = filterSteps()[0];
        if (first) S.openIds.add(first.id);
        renderAll();
        return;
      }

      const prioBtn = ev.target.closest("[data-kn-prio]");
      if (prioBtn) {
        S.prio = prioBtn.dataset.knPrio || "";
        const first = filterSteps()[0];
        if (first) S.openIds.add(first.id);
        renderAll();
        return;
      }

      const gfBtn = ev.target.closest("[data-kn-gf]");
      if (gfBtn) {
        S.gradeFilter = gfBtn.dataset.knGf || "";
        renderAll();
        return;
      }

      if (ev.target.closest("#knReset")) {
        S.stage = ""; S.prio = ""; S.gradeFilter = ""; S.q = ""; S.onlyTodo = false;
        renderAll();
        return;
      }

      if (ev.target.closest("#knToggleAll")) {
        const shown = filterSteps();
        const allOpen = shown.length > 0 && shown.every((st) => S.openIds.has(st.id));
        if (allOpen) shown.forEach((st) => S.openIds.delete(st.id));
        else shown.forEach((st) => S.openIds.add(st.id));
        renderAll();
        return;
      }

      const doneBtn = ev.target.closest("[data-kn-done]");
      if (doneBtn) {
        ev.stopPropagation();
        const id = doneBtn.dataset.knDone;
        if (doneSet.has(id)) { doneSet.delete(id); UI.toast("已取消该知识点掌握标记"); }
        else { doneSet.add(id); UI.toast("打卡成功！继续向下一阶梯攀升"); }
        saveLS(KEY_DONE, [...doneSet]);
        renderAll();
        return;
      }

      const solBtn = ev.target.closest("[data-kn-sol]");
      if (solBtn) {
        const k = solBtn.dataset.knSol;
        if (S.hideSol.has(k)) S.hideSol.delete(k); else S.hideSol.add(k);
        renderAll();
        return;
      }

      const bankBtn = ev.target.closest("[data-kn-bank]");
      if (bankBtn) {
        const id = bankBtn.dataset.knBank;
        if (S.bankOpen.has(id)) S.bankOpen.delete(id); else S.bankOpen.add(id);
        renderAll();
        return;
      }

      const bfBtn = ev.target.closest("[data-kn-bf]");
      if (bfBtn) {
        const id = bfBtn.dataset.knBf, k = bfBtn.dataset.bfK, v = bfBtn.dataset.bfV;
        S.bankFilter[id] = Object.assign({ grade: "", kind: "", level: "" }, S.bankFilter[id], { [k]: v });
        S.bankLimit[id] = 12;
        renderAll();
        return;
      }

      const moreBtn = ev.target.closest("[data-kn-more]");
      if (moreBtn) {
        const id = moreBtn.dataset.knMore;
        S.bankLimit[id] = (S.bankLimit[id] || 12) + 20;
        renderAll();
        return;
      }

      const drillExam = ev.target.closest("[data-kn-drill-exam]");
      if (drillExam) {
        const id = drillExam.dataset.knDrillExam;
        const size = Number(drillExam.dataset.knSize) || 10;
        const st = (LADDER.steps || []).find((x) => x.id === id);
        if (!st) return;
        const rows = (topicRowsMap.get(st.bankTopic) || []).filter((r) => r.isExam);
        if (!rows.length) { UI.toast("该考点暂无独立中考/模考真题，可点击左侧刷全站真题"); return; }
        if (window.QCPractice && window.QCPractice.startCustom) {
          window.QCPractice.startCustom(`${st.bankTopic}（济南中考/一二模精选）`, rows, size);
        }
        return;
      }

      const drillFiltered = ev.target.closest("[data-kn-drill-filtered]");
      if (drillFiltered) {
        const id = drillFiltered.dataset.knDrillFiltered;
        const st = (LADDER.steps || []).find((x) => x.id === id);
        if (!st) return;
        const rows = filteredBankRows(st);
        if (!rows.length) { UI.toast("当前筛选下暂无真题"); return; }
        const f = S.bankFilter[id] || {};
        const tag = [f.level === "exam" ? "中考/模考" : "", f.grade, f.kind === "obj" ? "选填" : f.kind === "subj" ? "解答" : ""].filter(Boolean).join("·");
        const title = `${st.bankTopic}${tag ? `（${tag}）` : ""}专项真题`;
        if (window.QCPractice && window.QCPractice.startCustom) {
          window.QCPractice.startCustom(title, rows, 10);
        } else if (window.QCPractice && window.QCPractice.start) {
          window.QCPractice.start({ subject: "数学", grade: f.grade || st.grade, topic: st.bankTopic, size: 10 });
        }
        return;
      }

      const drillBtn = ev.target.closest("[data-kn-drill]");
      if (drillBtn) {
        const id = drillBtn.dataset.knDrill;
        const size = Number(drillBtn.dataset.knSize) || 10;
        const st = (LADDER.steps || []).find((x) => x.id === id);
        if (!st) return;
        const rows = topicRowsMap.get(st.bankTopic) || [];
        if (window.QCPractice && window.QCPractice.startCustom && rows.length) {
          window.QCPractice.startCustom(`${st.bankTopic}（全站济南真题精选）`, rows, size);
        } else if (window.QCPractice && window.QCPractice.start) {
          window.QCPractice.start({ subject: "数学", grade: "", topic: st.bankTopic, size });
        }
        return;
      }

      const tog = ev.target.closest("[data-kn-toggle]");
      if (tog) {
        const id = tog.dataset.knToggle;
        if (S.openIds.has(id)) S.openIds.delete(id); else S.openIds.add(id);
        renderAll();
      }
    });

    document.addEventListener("keydown", (ev) => {
      if ((ev.key === "Enter" || ev.key === " ") && rootEl && rootEl.contains(ev.target)) {
        const tog = ev.target.closest("[data-kn-toggle]");
        if (tog && !ev.target.closest("button,a,input")) {
          ev.preventDefault();
          const id = tog.dataset.knToggle;
          if (S.openIds.has(id)) S.openIds.delete(id); else S.openIds.add(id);
          renderAll();
        }
      }
    });
  }

  async function render(el, subPath, queryStr) {
    rootEl = el;
    bindEvents();
    let targetId = "";
    if (queryStr) {
      const p = new URLSearchParams(queryStr);
      if (p.has("mode") && ["timeline", "priority"].includes(p.get("mode"))) S.mode = p.get("mode");
      if (p.has("stage")) S.stage = p.get("stage") || "";
      if (p.has("prio")) S.prio = p.get("prio") || "";
      if (p.has("q")) S.q = p.get("q") || "";
      if (p.has("step")) targetId = p.get("step") || "";
    }
    if (subPath && /^m\d+$/i.test(subPath.split("/").pop())) {
      targetId = subPath.split("/").pop().toLowerCase();
    }
    if (targetId) {
      S.stage = ""; S.prio = "";
      S.openIds.add(targetId);
    }
    if (!LADDER || !BANK) {
      el.innerHTML = `<div class="page-t"><div><h1>所有知识点</h1><p>正在加载初中数学七上至中考全 38 阶精讲图谱与中考概率统计…</p></div></div><div class="x-load"><i></i></div>`;
      try { await ensureLoaded(); } catch {
        el.innerHTML = `<div class="page-t"><h1>所有知识点</h1></div><div class="empty"><h3>知识图谱未能加载出来</h3><p>请检查网络连接后重试。</p><button type="button" class="btn btn-primary" onclick="location.reload()">重新加载</button></div>`;
        return;
      }
    }
    if (rootEl !== el) return;
    renderAll();
    document.title = "所有知识点 · 初中数学阶梯与中考概率 - 泉城题库";
    if (targetId) {
      requestAnimationFrame(() => {
        const node = rootEl.querySelector(`#kn-${CSS.escape(targetId)}`);
        if (node) node.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  window.QCKnowledge = { render, ensureLoaded };
})();
