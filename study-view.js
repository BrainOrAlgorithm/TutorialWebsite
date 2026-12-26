/**
 * 泉城题库 · 冲刺打卡与薄弱诊断中心（#/study）
 * 1) 济南中考精准倒计时（按年级自动对齐 6月12–14日中考 & 八年级地生会考 + 全年官方里程碑时间轴 + 3日科目时间表）
 * 2) 每日一练打卡（基于全站 716 套 14,678 真题按日精准抽 5 题/情景运用，支持自动判题打卡、连续天数、7日周环、70天热力图、成就徽章与 Word 导出）
 * 3) 薄弱知识点诊断（融合历次判题记录与错题本，生成 9 学科多维能力雷达图 + 全考点掌握度矩阵 + 3 分钟快速摸底 + 一键按短板组卷直连 #/zujuan 与 #/do）
 * 首页仅调用 renderHomeStrip()（零懒加载开销，首页 0 KB 增量），点击进入 #/study 或启动今日一练时按需加载 data/zujuan.js。
 */
(function () {
  const E = window.QuanchengExamEngine, D = window.QCData, UI = window.QCUI, T = window.QCTopics;
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const loadLS = (k, f) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? f : v; } catch { return f; } };
  const saveLS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { UI.toast("浏览器存储空间不足，未能保存"); } };

  const KEY_CHECKIN = "quancheng_checkin_v1";
  const KEY_MASTERY = "quancheng_mastery_v1";
  const KEY_SCORES = "quancheng_score_history_v1";
  const KEY_MEMO = "quancheng_memo_v1";
  const KEY_CFG = "quancheng_study_cfg_v1";
  const KEY_SEEN = "quancheng_progress_seen_v1";
  const KEY_REWARD = "quancheng_progress_reward_v1";
  const KEY_USER = "quancheng_user_pref_v1";
  const KEY_PROG = "quancheng_paper_prog_v1_";

  const RANKS = [
    { lv: 1, name: "泉城启程", min: 0 },
    { lv: 2, name: "渐入佳境", min: 120 },
    { lv: 3, name: "稳扎稳打", min: 300 },
    { lv: 4, name: "破浪提分", min: 600 },
    { lv: 5, name: "考点收割者", min: 1000 },
    { lv: 6, name: "泉城尖子生", min: 1600 },
    { lv: 7, name: "冲刺领跑者", min: 2400 },
    { lv: 8, name: "泉城学霸王", min: 3600 }
  ];
  function getSeenMap() {
    const raw = loadLS(KEY_SEEN, null);
    return (raw && typeof raw === "object" && !Array.isArray(raw)) ? raw : {};
  }
  function getRewardState() {
    const raw = loadLS(KEY_REWARD, null);
    return Object.assign({ shields: 0, earnedMilestones: [], lastShareWeek: "", shareXp: 0, usedShieldDays: [] }, (raw && typeof raw === "object") ? raw : {});
  }
  function weekStamp(d) {
    const dt = d || new Date();
    const dow = (dt.getDay() + 6) % 7;
    return dateKeyOf(addDays(dt, -dow));
  }
  function computeRankAndRewards(ck) {
    const rw = getRewardState();
    const mastery = getMastery();
    let masteredAll = 0, totalCorrectAll = 0;
    Object.values(mastery).forEach((v) => {
      if (v && v.a > 0) {
        totalCorrectAll += (v.c || 0);
        if (((v.c + 0.5 * (v.p || 0)) / v.a) >= 0.82) masteredAll++;
      }
    });
    // 每满 7 天连打自动发放 1 张连签护盾
    const milestoneStep = Math.floor((ck.bestStreak || 0) / 7);
    let rwChanged = false;
    for (let k = 1; k <= milestoneStep; k++) {
      const mKey = `streak_${k * 7}`;
      if (!rw.earnedMilestones.includes(mKey)) {
        rw.earnedMilestones.push(mKey);
        rw.shields = (rw.shields || 0) + 1;
        rwChanged = true;
      }
    }
    if (rwChanged) saveLS(KEY_REWARD, rw);
    const xp = (ck.totalQs || 0) * 10 + totalCorrectAll * 5 + (ck.totalDays || 0) * 30 + masteredAll * 40 + (rw.shareXp || 0);
    let cur = RANKS[0], next = RANKS[1] || null;
    for (let i = 0; i < RANKS.length; i++) {
      if (xp >= RANKS[i].min) { cur = RANKS[i]; next = RANKS[i + 1] || null; }
    }
    const pct = next ? Math.max(4, Math.min(100, Math.round(((xp - cur.min) / (next.min - cur.min)) * 100))) : 100;
    const gap = next ? Math.max(0, next.min - xp) : 0;
    const yestKey = dateKeyOf(addDays(new Date(), -1));
    const dayBeforeKey = dateKeyOf(addDays(new Date(), -2));
    const daysObj = (getCheckin().days || {});
    const isDoneRec = (r) => Boolean(r && (r.checked || (r.qCount || 0) >= 5));
    const canRepairYesterday = !isDoneRec(daysObj[yestKey]) && isDoneRec(daysObj[dayBeforeKey]) && (rw.shields || 0) > 0;
    return { xp, rank: cur, nextRank: next, rankPct: pct, nextRankGap: gap, shields: rw.shields || 0, masteredAll, canRepairYesterday, yestKey };
  }
  function grantShareReward() {
    const rw = getRewardState();
    const wk = weekStamp(new Date());
    if (rw.lastShareWeek === wk) {
      UI.toast("本周朋友圈分享奖励已领取，继续加油打卡！");
      return false;
    }
    rw.lastShareWeek = wk;
    rw.shields = (rw.shields || 0) + 1;
    rw.shareXp = (rw.shareXp || 0) + 30;
    saveLS(KEY_REWARD, rw);
    UI.toast("分享奖励到账：连签护盾 +1、成长经验 +30 XP！");
    window.dispatchEvent(new CustomEvent("qc-study"));
    if (rootEl && itemsCache) renderAll();
    return true;
  }

  const SUBJECTS = ["数学", "英语", "物理", "化学", "语文", "历史", "道法", "地理", "生物"];
  const GRADES = ["七年级", "八年级", "九年级"];
  const WEEKDAYS = ["一", "二", "三", "四", "五", "六", "日"];

  // 9 学科核心能力模块定义（供 SVG 雷达图与掌握度矩阵归类）
  const MODULE_DEFS = {
    "数学": () => {
      const m = new Map();
      (T && T.MATH || []).forEach(([tp, g]) => { if (!m.has(g)) m.set(g, []); m.get(g).push(tp); });
      return [...m.entries()];
    },
    "物理": () => {
      const m = new Map();
      (T && T.PHYS || []).forEach(([tp, g]) => { if (!m.has(g)) m.set(g, []); m.get(g).push(tp); });
      if (!m.has("综合")) m.set("综合", []);
      if (!m.get("综合").includes("实验与综合")) m.get("综合").push("实验与综合");
      return [...m.entries()];
    },
    "化学": () => [
      ["物质与微观", ["物理变化与化学变化", "微粒、原子结构与元素周期表", "化学式、化合价与化学用语"]],
      ["常见物质", ["空气、氧气与燃烧灭火", "水、溶液与溶解度曲线", "碳和碳的氧化物", "金属材料、活动性与置换", "酸、碱、盐与复分解反应"]],
      ["变化与能源", ["质量守恒与化学方程式", "化学与生活、能源及新材料", "物质变化与综合应用"]],
      ["实验与推断", ["化学实验基本操作", "常见气体制取与实验探究", "物质鉴别、除杂与框图推断"]],
      ["定量计算", ["化学定量与图表计算"]]
    ],
    "英语": () => [
      ["阅读理解", ["阅读理解"]],
      ["完形填空", ["完形填空"]],
      ["七选五", ["还原选句（七选五）"]],
      ["阅读填空", ["阅读填空"]],
      ["情景运用", ["情景运用（看图写话）"]],
      ["交际与词汇", ["补全对话", "词汇与句子", "书面表达（作文）"]]
    ],
    "语文": () => [
      ["基础积累", ["字音字形与书写", "词语与病句", "文学与文化常识"]],
      ["古诗文默写", ["古诗文默写"]],
      ["文言与诗词", ["文言文阅读", "古诗词鉴赏"]],
      ["现代文阅读", ["现代文阅读"]],
      ["名著与写作", ["名著阅读", "综合性学习", "作文"]]
    ],
    "历史": () => [
      ["中国古代史", ["中国古代史"]],
      ["中国近代史", ["中国近代史"]],
      ["中国现代史", ["中国现代史", "中国近现代史综合"]],
      ["世界古代史", ["世界古代史"]],
      ["世界近现代", ["世界近代史", "世界现代史"]]
    ],
    "道法": () => [
      ["国情与发展", ["国情与高质量发展"]],
      ["民主与法治", ["民主、法治与宪政"]],
      ["文化与精神", ["中华文化与民族精神"]],
      ["科技与生态", ["科技、生态与创新"]],
      ["成长与国际", ["生命、道德与成长", "国际视野与人类命运"]]
    ],
    "地理": () => [
      ["地球与地图", ["地球与地图"]],
      ["世界地理", ["世界地理与国际合作"]],
      ["中国自然", ["中国疆域、自然与资源"]],
      ["中国经济区域", ["中国经济、农业与区域"]]
    ],
    "生物": () => [
      ["细胞与结构", ["生物体结构与细胞"]],
      ["绿色植物", ["生物圈中的绿色植物"]],
      ["人体与健康", ["人体生理与健康"]],
      ["遗传与生态", ["遗传变异与生态环境"]]
    ]
  };

  // SVG 图标（纯矢量，零系统 Emoji）
  const ICO = {
    clock: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/></svg>',
    flame: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c.5 3.6-2.5 5.3-2.5 8.5a3.5 3.5 0 0 0 7 0c0-2-.9-3.6-1.9-5 2.8 1.5 4.4 4.2 4.4 7.2A7 7 0 1 1 5 13.7C5 9.8 7.8 6.4 12 3z"/></svg>',
    radar: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 3 20.5 9.2 17.3 19.2 6.7 19.2 3.5 9.2"/><polygon points="12 7.5 16.5 10.8 14.8 16.2 9.2 16.2 7.5 10.8"/><circle cx="12" cy="12.5" r="1.4" fill="currentColor"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    award: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="5.5"/><path d="M8.8 13.8L7.5 21l4.5-2.3L16.5 21l-1.3-7.2"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2.5L4.5 13.5h6.5L10 21.5 19.5 10.5H13z"/></svg>',
    cal: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M8 2.5v4M16 2.5v4M3.5 9.5h17"/></svg>'
  };

  // ==================== 日期工具 ====================
  function dateKeyOf(d) {
    const dt = d || new Date();
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
  }
  function addDays(d, n) {
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
    return x;
  }
  function getUserPref() { return loadLS(KEY_USER, { grade: "", district: "" }); }
  function getCfg() {
    const u = getUserPref();
    const uGrade = (u.grade && GRADES.includes(u.grade)) ? u.grade : "";
    const saved = loadLS(KEY_CFG, {});
    return Object.assign({
      cdGrade: uGrade || "九年级", // 七年级 | 八年级 | 九年级（默认跟随「我的」年级设定）
      pinnedExamKey: "",           // 可点击任意行设为顶栏主倒计时，空则按年级智能选（七/八年级→最近大考，九年级→中考）
      customDate: "",
      dailySubject: "数学",
      dailyGrade: uGrade || "九年级",
      enDual: false, // false=1套看图写话5图; true=1阅读+1看图写话
      mixWeak: true,
      dailySalt: {} // { "YYYY-MM-DD|subject|grade": n }
    }, saved, (!saved.cdGradeManual && uGrade) ? { cdGrade: uGrade } : {});
  }
  function saveCfg(c) { saveLS(KEY_CFG, c); }
  function getCheckin() {
    const raw = loadLS(KEY_CHECKIN, null);
    return (raw && typeof raw === "object" && raw.days && typeof raw.days === "object") ? raw : { days: {} };
  }
  function getMastery() {
    const raw = loadLS(KEY_MASTERY, null);
    return (raw && typeof raw === "object" && !Array.isArray(raw)) ? raw : {};
  }

  // ==================== 分年级考试倒计时引擎（按距离从近到远纵向排列） ====================
  function computeCountdown(cfg) {
    const now = new Date();
    const yNow = now.getFullYear(), mNow = now.getMonth() + 1;
    // 当前所属学年（每年 8 月起进入新学年 ayStart–ayEnd）
    const ayStart = mNow >= 8 ? yNow : yNow - 1;
    const ayEnd = ayStart + 1;

    const grade = GRADES.includes(cfg.cdGrade) ? cfg.cdGrade : "九年级";
    const zkYear = grade === "七年级" ? ayEnd + 2 : grade === "八年级" ? ayEnd + 1 : ayEnd;

    const rawByGrade = {
      "七年级": [
        { key: "g7_mid1", name: "七年级上学期期中统考",       date: new Date(ayStart, 10, 12, 8, 30), dateText: `${ayStart}年11月中旬`, desc: "检验初一过渡期首轮同步基础与学习习惯", href: "#/?g=七年级&t=mid", tag: "阶段大考" },
        { key: "g7_fin1", name: "七年级上学期期末统考",       date: new Date(ayEnd, 0, 22, 8, 30),    dateText: `${ayEnd}年1月下旬`,     desc: "七上全区统考，全面检验语数英及政史地生基础", href: "#/?g=七年级&t=final", tag: "全区统考", important: true },
        { key: "g7_mid2", name: "七年级下学期期中统考",       date: new Date(ayEnd, 3, 22, 8, 30),    dateText: `${ayEnd}年4月下旬`,     desc: "七下半程阶段统考，检测几何入门与代数运算", href: "#/?g=七年级&t=mid", tag: "阶段大考" },
        { key: "g7_fin2", name: "七年级下学期期末统考",       date: new Date(ayEnd, 6, 4, 8, 30),     dateText: `${ayEnd}年7月上旬`,     desc: "初一学年收官统考，稳固基础迎接八年级物理新课", href: "#/?g=七年级&t=final", tag: "学年大考", important: true },
        { key: "g7_bg",   name: "八年级生物·地理中考会考",    date: new Date(ayEnd + 1, 5, 14, 14, 0), dateText: `${ayEnd + 1}年6月14日`, desc: "初二下提前开考，等级成绩直接记入济南中考", href: "#/?g=八年级&s=生物", tag: "中考等级考" },
        { key: "g7_zk",   name: `${zkYear} 年济南市中考`,     date: new Date(zkYear, 5, 12, 9, 0),    dateText: `${zkYear}年6月12–14日`, desc: "文化课 600 分 + 体育 60 分 = 满分 660 分（远景目标）", href: "#/?t=zk", tag: "中考目标" }
      ],
      "八年级": [
        { key: "g8_mid1", name: "八年级上学期期中统考",       date: new Date(ayStart, 10, 12, 8, 30), dateText: `${ayStart}年11月中旬`, desc: "物理学科首次大型全区统考，把握力学与光学起点", href: "#/?g=八年级&t=mid", tag: "阶段大考" },
        { key: "g8_fin1", name: "八年级上学期期末统考",       date: new Date(ayEnd, 0, 22, 8, 30),    dateText: `${ayEnd}年1月下旬`,     desc: "初二上全区大考，稳住数学几何与物理分化关键期", href: "#/?g=八年级&t=final", tag: "全区统考", important: true },
        { key: "g8_mid2", name: "八年级下学期期中统考",       date: new Date(ayEnd, 3, 22, 8, 30),    dateText: `${ayEnd}年4月下旬`,     desc: "八下力学压强浮力与英语核心语法阶段检验", href: "#/?g=八年级&t=mid", tag: "阶段大考" },
        { key: "g8_bg",   name: "八年级生物·地理学业水平会考", date: new Date(ayEnd, 5, 14, 14, 0),   dateText: `${ayEnd}年6月14日下午`, desc: "正式中考等级考，直接关系重点高中统招与综评门槛", href: "#/?g=八年级&s=地理", tag: "正式中考科目", important: true },
        { key: "g8_fin2", name: "八年级下学期期末统考",       date: new Date(ayEnd, 6, 4, 8, 30),     dateText: `${ayEnd}年7月上旬`,     desc: "升入初三前综合定级，衔接九年级化学与一轮复习", href: "#/?g=八年级&t=final", tag: "学年大考" },
        { key: "g8_zk",   name: `${zkYear} 年济南市中考`,     date: new Date(zkYear, 5, 12, 9, 0),    dateText: `${zkYear}年6月12–14日`, desc: "文化课 600 分 + 体育 60 分 = 满分 660 分（终极目标）", href: "#/?t=zk", tag: "中考目标" }
      ],
      "九年级": [
        { key: "g9_mid1", name: "九年级上学期期中统考",       date: new Date(ayStart, 10, 12, 8, 30), dateText: `${ayStart}年11月中旬`, desc: "化学首次全区期中大考 + 数理英一轮进度摸底", href: "#/?g=九年级&t=mid", tag: "阶段大考" },
        { key: "g9_fin1", name: "九年级上学期期末统考",       date: new Date(ayEnd, 0, 22, 8, 30),    dateText: `${ayEnd}年1月下旬`,     desc: "全区统考定校内排位，检验新课收官与一轮起跑线", href: "#/?g=九年级&t=final", tag: "全区统考", important: true },
        { key: "g9_m1",   name: "九年级各区一模统考",         date: new Date(ayEnd, 3, 20, 8, 30),    dateText: `${ayEnd}年4月中下旬`,   desc: "指标生排位最关键大考，紧贴当年济南中考命题风向", href: "#/?g=九年级&t=mock", tag: "核心模考", important: true },
        { key: "g9_zp",   name: "12 所重点高中免中考综合评价招生", date: new Date(ayEnd, 4, 16, 8, 30), dateText: `${ayEnd}年5月16–17日`, desc: "12 所省市重点 1,392 名额提前笔试面试免中考录取", href: "#/zongping", tag: "免中考通道", important: true },
        { key: "g9_m2",   name: "九年级各区二模统考",         date: new Date(ayEnd, 4, 26, 8, 30),    dateText: `${ayEnd}年5月下旬`,     desc: "考前最后一次全真模拟，精准清零薄弱知识点", href: "#/?g=九年级&t=mock", tag: "考前冲刺" },
        { key: "g9_zk",   name: `${zkYear} 年济南市中考正考`, date: new Date(zkYear, 5, 12, 9, 0),    dateText: `${zkYear}年6月12–14日`, desc: "文化课 600 分 + 体育 60 分 = 满分 660 分", href: "#/?t=zk", tag: "终极决战", important: true }
      ]
    };

    const exams = (rawByGrade[grade] || rawByGrade["九年级"]).map((m) => {
      const dLeft = Math.ceil((m.date.getTime() - now.getTime()) / 86400000);
      return Object.assign({}, m, { daysLeft: dLeft, isPast: dLeft < 0 });
    });

    // 严格按「离得最近 → 下一个 → 再下一个」升序排列，已过去的排到最后并弱化显示
    const upcoming = exams.filter((x) => !x.isPast).sort((a, b) => a.daysLeft - b.daysLeft);
    const past = exams.filter((x) => x.isPast).sort((a, b) => b.daysLeft - a.daysLeft);
    if (upcoming[0]) upcoming[0].isNearest = true;
    const orderedExams = [...upcoming, ...past];

    const zkExam = exams.find((x) => x.key.endsWith("_zk")) || exams[exams.length - 1];
    const bgExam = exams.find((x) => x.key.endsWith("_bg")) || null;
    const nearestExam = upcoming[0] || zkExam;

    // 顶部主倒计时规则：自定义日期 > 手动固定某场 > 七/八年级默认显示最近一场大考、九年级默认显示中考正考
    let primary = grade === "九年级" ? zkExam : nearestExam;
    let label = primary.name, subBadge = primary.dateText, targetDate = primary.date;
    if (cfg.customDate && /^\d{4}-\d{2}-\d{2}$/.test(cfg.customDate)) {
      const [yy, mm, dd] = cfg.customDate.split("-").map(Number);
      targetDate = new Date(yy, mm - 1, dd, 9, 0, 0);
      label = `${yy}年${mm}月${dd}日 自定义目标考试`;
      subBadge = "自定义备考日";
      primary = { key: "_custom", name: label, date: targetDate, dateText: subBadge, desc: "你手动设定的专属考试倒计时目标" };
    } else if (cfg.pinnedExamKey) {
      const hit = orderedExams.find((x) => x.key === cfg.pinnedExamKey && !x.isPast);
      if (hit) { primary = hit; label = hit.name; subBadge = hit.dateText; targetDate = hit.date; }
    }

    const diffMs = Math.max(0, targetDate.getTime() - now.getTime());
    const days = Math.floor(diffMs / 86400000);
    const hours = Math.floor((diffMs % 86400000) / 3600000);
    const mins = Math.floor((diffMs % 3600000) / 60000);
    const secs = Math.floor((diffMs % 60000) / 1000);

    return {
      grade, targetDate, targetYear: zkYear, zkDays: Math.max(0, zkExam.daysLeft), bgDays: bgExam ? Math.max(0, bgExam.daysLeft) : 0,
      label, subBadge, primary, nearestExam, days, hours, mins, secs,
      exams: orderedExams, upcomingCount: upcoming.length, nextMilestone: nearestExam
    };
  }

  // ==================== 打卡统计与热力图计算 ====================
  function computeCheckinStats() {
    const ck = getCheckin();
    const days = ck.days || {};
    const today = new Date();
    const todayKey = dateKeyOf(today);
    const todayRec = days[todayKey] || null;
    const isDone = (rec) => Boolean(rec && (rec.checked || (rec.qCount || 0) >= 5));

    // 当前连续打卡天数（若今天还没打卡但昨天打了，仍保留昨天延续的连击数并提示今日待续）
    let streak = 0;
    const todayChecked = isDone(todayRec);
    let cursor = todayChecked ? today : addDays(today, -1);
    while (isDone(days[dateKeyOf(cursor)])) {
      streak++;
      cursor = addDays(cursor, -1);
      if (streak > 400) break;
    }

    // 历史最长连续 & 累计统计
    const checkedKeys = Object.keys(days).filter((k) => isDone(days[k])).sort();
    let bestStreak = 0, run = 0, prevTs = 0;
    checkedKeys.forEach((k) => {
      const [yy, mm, dd] = k.split("-").map(Number);
      const ts = new Date(yy, mm - 1, dd).getTime();
      if (prevTs && Math.round((ts - prevTs) / 86400000) === 1) run++;
      else run = 1;
      if (run > bestStreak) bestStreak = run;
      prevTs = ts;
    });
    const totalDays = checkedKeys.length;
    const totalQs = Object.values(days).reduce((n, r) => n + (Number(r.qCount) || 0), 0);

    // 本周周一到周日 7 天
    const dow = (today.getDay() + 6) % 7; // Mon=0 .. Sun=6
    const mon = addDays(today, -dow);
    const week = [];
    for (let i = 0; i < 7; i++) {
      const dt = addDays(mon, i);
      const dk = dateKeyOf(dt);
      const r = days[dk] || null;
      week.push({ dk, label: WEEKDAYS[i], dayNum: dt.getDate(), isToday: dk === todayKey, isFuture: dt > today, done: isDone(r), qCount: (r && r.qCount) || 0 });
    }

    // 近 10 周（70 天）热力图，按周一对齐
    const startHeat = addDays(mon, -63);
    const heatCols = [];
    for (let w = 0; w < 10; w++) {
      const col = [];
      for (let d = 0; d < 7; d++) {
        const dt = addDays(startHeat, w * 7 + d);
        const dk = dateKeyOf(dt);
        const r = days[dk] || null;
        const qn = (r && r.qCount) || 0;
        const lv = dt > today ? -1 : qn >= 15 ? 3 : (qn >= 5 || isDone(r)) ? 2 : qn > 0 ? 1 : 0;
        col.push({ dk, label: `${dt.getMonth() + 1}月${dt.getDate()}日`, lv, isToday: dk === todayKey, rec: r });
      }
      heatCols.push(col);
    }

    return { todayKey, todayRec, todayChecked, streak, bestStreak, totalDays, totalQs, week, heatCols };
  }

  // ==================== 自动接收 exam-engine.js 的判题广播 ====================
  function onGradedEvent(e) {
    const detail = (e && e.detail) || {};
    const records = Array.isArray(detail.records) ? detail.records : [];
    const paper = detail.paper || {};
    const sub = paper.subject || (records[0] && records[0].subject) || "";
    const now = Date.now();
    const todayKey = dateKeyOf(new Date());

    // 1) 更新知识点掌握度（quancheng_mastery_v1）
    if (records.length) {
      const m = getMastery();
      records.forEach((r) => {
        if (!r.subject || !r.topic) return;
        const tp = normalizeTopicName(r.subject, r.topic);
        const k = `${r.subject}|${tp}`;
        const cur = m[k] || { a: 0, c: 0, p: 0, w: 0, recent: [], t: 0 };
        cur.a += 1;
        if (r.correct) cur.c += 1;
        else if (r.partial) cur.p += 1;
        else cur.w += 1;
        cur.recent = [...(cur.recent || []), r.correct ? 1 : r.partial ? 0.5 : 0].slice(-12);
        cur.t = now;
        m[k] = cur;
      });
      saveLS(KEY_MASTERY, m);
    }

    // 记录已刷过的题目键，用于《飞速进步》跨天轮换与全知识点覆盖不重复
    if (records.length && sub) {
      const sm = getSeenMap();
      const arr = Array.isArray(sm[sub]) ? sm[sub] : [];
      const set = new Set(arr);
      records.forEach((r) => {
        if (r && r.paperId && r.secId) {
          const bNum = String(r.qNum || "").match(/^\d+/)?.[0] || String(r.qNum || "");
          set.add(`${r.paperId}|${r.secId}|${bNum}`);
        }
      });
      sm[sub] = [...set].slice(-600);
      saveLS(KEY_SEEN, sm);
    }

    // 2) 更新今日刷题与每日打卡记录（quancheng_checkin_v1）
    const ck = getCheckin();
    const prevRec = ck.days[todayKey] || { qCount: 0, correct: 0, subjects: [], dailyDone: false, checked: false, updatedAt: 0 };
    const wasChecked = Boolean(prevRec.checked || prevRec.qCount >= 5);

    // 去重计数：同一天同一道原题反复核对不重复刷屏虚增题数
    const seenToday = new Set(prevRec.seenIds || []);
    let newlyCounted = 0, newlyCorrect = 0;
    records.forEach((r) => {
      if (!seenToday.has(r.id)) {
        seenToday.add(r.id);
        newlyCounted++;
        if (r.correct) newlyCorrect++;
      }
    });
    prevRec.qCount = (prevRec.qCount || 0) + newlyCounted;
    prevRec.correct = (prevRec.correct || 0) + newlyCorrect;
    prevRec.seenIds = [...seenToday].slice(-300);
    if (sub && !prevRec.subjects.includes(sub)) prevRec.subjects.push(sub);
    if (paper.dailyMeta && detail.isFullSubmit) {
      prevRec.dailyDone = true;
      prevRec.checked = true;
    }
    if (prevRec.qCount >= 5) prevRec.checked = true;
    prevRec.updatedAt = now;
    ck.days[todayKey] = prevRec;
    saveLS(KEY_CHECKIN, ck);

    const nowChecked = Boolean(prevRec.checked || prevRec.qCount >= 5);
    if (!wasChecked && nowChecked) {
      const st = computeCheckinStats();
      setTimeout(() => UI.toast(`今日飞速进步打卡成功！已连续进步 ${st.streak} 天（+30 XP）`), 350);
    }

    // 3) 交卷或交卷后主观题自评时，同步记录/更新成绩成长曲线（quancheng_score_history_v1）
    const selfSt = detail.selfPaperStats;
    if ((detail.isFullSubmit && records.length) || (selfSt && selfSt.gradable > 0)) {
      const okCnt = selfSt ? selfSt.correct : records.filter((r) => r.correct).length;
      const totCnt = selfSt ? selfSt.gradable : records.length;
      if (totCnt > 0) {
        const hist = loadLS(KEY_SCORES, []);
        const arr = Array.isArray(hist) ? hist : [];
        const pid = String(paper.id || "");
        const recObj = {
          at: now,
          date: todayKey,
          paperId: pid,
          title: E.cleanPaperTitle(paper.shortTitle || paper.title || "真题练习"),
          subject: sub || "综合",
          grade: paper.grade || "",
          ok: okCnt,
          tot: totCnt,
          acc: Math.round((okCnt / totCnt) * 100)
        };
        const existIdx = pid ? arr.findIndex((x) => x.paperId === pid && x.date === todayKey) : -1;
        if (existIdx >= 0) arr[existIdx] = recObj;
        else arr.push(recObj);
        saveLS(KEY_SCORES, arr.slice(-60));
        // 若正在接受好友 PK 挑战，立即结算 PK 胜负结果！
        if (S.pkChallenge && (!S.pkChallenge.subject || S.pkChallenge.subject === sub)) {
          S.pkChallenge.myAcc = recObj.acc;
          S.pkChallenge.finished = true;
          const diff = recObj.acc - S.pkChallenge.peerAcc;
          setTimeout(() => UI.toast(diff > 0 ? `PK 胜利！你以 ${recObj.acc}% 击败同桌的 ${S.pkChallenge.peerAcc}%！` : diff === 0 ? `PK 战平！双双拿下 ${recObj.acc}% 正确率！` : `PK 惜败（${recObj.acc}% vs ${S.pkChallenge.peerAcc}%），再冲一组赢回来！`), 520);
        }
      }
    }
    window.dispatchEvent(new CustomEvent("qc-study"));
  }
  window.addEventListener("qc-graded", onGradedEvent);
  window.addEventListener("qc-pref", (e) => {
    const d = (e && e.detail) || {};
    if (d.key === "grade") {
      const g = GRADES.includes(d.value) ? d.value : "";
      S.diagGrade = g;
      S.hotGrade = g;
      S.memoGrade = g;
      S.memoIdx = 0;
      S.gradeSynced = true;
      if (rootEl && itemsCache) renderAll();
    }
  });

  // ==================== 知识点规范化与薄弱诊断引擎 ====================
  function normalizeTopicName(subject, rawTopic) {
    const t = String(rawTopic || "").trim();
    if (!t) return "综合";
    if (subject === "英语") {
      if (/情景|情境|看图/.test(t)) return "情景运用（看图写话）";
      if (/^阅读\s*·/.test(t) || /阅读理解/.test(t)) return "阅读理解";
      if (/完形/.test(t)) return "完形填空";
      if (/七选五|还原/.test(t)) return "还原选句（七选五）";
      if (/阅读填空|语法填空/.test(t)) return "阅读填空";
      if (/补全对话|对话/.test(t)) return "补全对话";
      if (/作文|书面表达/.test(t)) return "书面表达（作文）";
      return "词汇与句子";
    }
    return t;
  }

  function getModulesFor(subject, bankCounts) {
    const fn = MODULE_DEFS[subject];
    const base = fn ? fn() : [];
    const used = new Set();
    const mods = [];
    base.forEach(([name, list]) => {
      const filtered = list.filter((tp) => !bankCounts || (bankCounts[tp] || 0) > 0 || list.length === 1);
      filtered.forEach((tp) => used.add(tp));
      if (filtered.length) mods.push({ name, topics: filtered });
    });
    if (bankCounts) {
      const rest = Object.keys(bankCounts).filter((tp) => bankCounts[tp] > 0 && !used.has(tp));
      if (rest.length) mods.push({ name: "其他专题", topics: rest });
    }
    return mods;
  }

  function computeSubjectDiagnosis(items, subject, grade) {
    const pool = (items || []).filter((x) => x.subject === subject && (!grade || x.grade === grade));
    const bankCounts = {};
    const byPSQ = new Map();
    pool.forEach((x) => {
      bankCounts[x.topic] = (bankCounts[x.topic] || 0) + 1;
      byPSQ.set(x.key, x.topic);
    });
    (items || []).forEach((x) => { if (x.subject === subject && !byPSQ.has(x.key)) byPSQ.set(x.key, x.topic); });

    const masteryMap = getMastery();
    const wrongBook = E.getWrongBook().filter((w) => w.subject === subject && (!grade || !w.grade || w.grade === grade));
    const wbByTopic = {};
    wrongBook.forEach((w) => {
      const bNum = String(w.qNum || "").match(/^\d+/)?.[0] || String(w.qNum || "");
      const exactTp = byPSQ.get(`${w.paperId}|${w.secId}|${bNum}`) || byPSQ.get(`${w.paperId}|${w.secId}|`);
      const tp = exactTp || normalizeTopicName(subject, w.topic || w.secTitle || "");
      if (!wbByTopic[tp]) wbByTopic[tp] = { active: 0, mastered: 0, totalWrongs: 0, items: [] };
      if (w.ok) wbByTopic[tp].mastered += 1;
      else wbByTopic[tp].active += 1;
      wbByTopic[tp].totalWrongs += (w.wrongCount || 1);
      wbByTopic[tp].items.push(w);
    });

    const modules = getModulesFor(subject, bankCounts);
    const topicRows = [];

    modules.forEach((mod) => {
      mod.topics.forEach((tp) => {
        const mk = `${subject}|${tp}`;
        const rec = masteryMap[mk] || null;
        const wb = wbByTopic[tp] || { active: 0, mastered: 0, totalWrongs: 0, items: [] };

        // 融合实时判题记录与历史错题本记录（保证老用户立即有精准诊断！）
        const attempts = (rec ? rec.a : 0) + (!rec && (wb.active + wb.mastered) > 0 ? (wb.active + wb.mastered) : 0);
        const correct = (rec ? rec.c : 0) + (!rec ? wb.mastered : 0);
        const partial = rec ? rec.p : 0;
        const wrong = (rec ? rec.w : 0) + (!rec ? wb.active : 0);

        let score = null;
        if (attempts > 0) {
          const baseAcc = ((correct + 0.5 * partial) / attempts) * 100;
          const recentArr = rec && rec.recent && rec.recent.length ? rec.recent : null;
          const recAcc = recentArr ? (recentArr.reduce((s, v) => s + v, 0) / recentArr.length) * 100 : baseAcc;
          const penalty = Math.min(28, wb.active * 9);
          score = Math.max(8, Math.min(100, Math.round(recAcc * 0.6 + baseAcc * 0.4 - penalty)));
        }

        const tier = attempts === 0
          ? "untested"
          : (score < 60 || wb.active >= 2)
          ? "weak"
          : (score < 83 || wb.active >= 1)
          ? "mid"
          : "strong";

        topicRows.push({
          topic: tp,
          module: mod.name,
          attempts,
          correct,
          partial,
          wrong,
          activeWrong: wb.active,
          masteredWrong: wb.mastered,
          accuracy: attempts > 0 ? Math.round(((correct + 0.5 * partial) / attempts) * 100) : null,
          score,
          tier,
          bankCount: bankCounts[tp] || 0,
          lastAt: rec ? rec.t : 0
        });
      });
    });

    // 模块维度聚合（供雷达图使用）
    const radarAxes = modules.map((mod) => {
      const rows = topicRows.filter((r) => r.module === mod.name);
      const tested = rows.filter((r) => r.attempts > 0);
      const totalAtt = tested.reduce((n, r) => n + r.attempts, 0);
      const avgScore = tested.length ? Math.round(tested.reduce((n, r) => n + r.score * r.attempts, 0) / Math.max(1, totalAtt)) : null;
      const activeWrong = rows.reduce((n, r) => n + r.activeWrong, 0);
      const bankCount = rows.reduce((n, r) => n + r.bankCount, 0);
      return { name: mod.name, score: avgScore, testedCount: tested.length, totalTopics: rows.length, attempts: totalAtt, activeWrong, bankCount };
    });

    const weakList = topicRows.filter((r) => r.tier === "weak").sort((a, b) => (a.score ?? 99) - (b.score ?? 99) || b.activeWrong - a.activeWrong);
    const midList = topicRows.filter((r) => r.tier === "mid").sort((a, b) => (a.score ?? 99) - (b.score ?? 99));
    const strongList = topicRows.filter((r) => r.tier === "strong").sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
    const untestedList = topicRows.filter((r) => r.tier === "untested").sort((a, b) => b.bankCount - a.bankCount);
    const activeWrongTotal = topicRows.reduce((n, r) => n + r.activeWrong, 0);
    const totalAttempts = topicRows.reduce((n, r) => n + r.attempts, 0);

    // 推荐优先突破 Top 5 考点：薄弱 → 波动 → 题库高频未测
    const priorityTopics = [...weakList, ...midList, ...untestedList].filter((r) => r.bankCount > 0).slice(0, 5);

    return { subject, grade, topicRows, radarAxes, weakList, midList, strongList, untestedList, activeWrongTotal, totalAttempts, priorityTopics };
  }

  // ==================== 《飞速进步》三层智能提分抽题算法（薄弱突破 + 高频必考 + 全知识点轮动扫盲） ====================
  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return h;
  }

  function computeCoverageStats(diag) {
    const valid = (diag && diag.topicRows || []).filter((r) => r.bankCount > 0);
    const totalTopics = valid.length;
    const coveredTopics = valid.filter((r) => r.attempts > 0).length;
    const masteredTopics = valid.filter((r) => r.tier === "strong").length;
    const weakTopics = valid.filter((r) => r.tier === "weak" || r.tier === "mid").length;
    const coveragePct = totalTopics ? Math.round((coveredTopics / totalTopics) * 100) : 0;
    const masteryPct = totalTopics ? Math.round((masteredTopics / totalTopics) * 100) : 0;
    return { totalTopics, coveredTopics, masteredTopics, weakTopics, coveragePct, masteryPct };
  }

  function pickDailyItems(items, cfg, dateKey) {
    const sub = cfg.dailySubject || "数学";
    const grade = cfg.dailyGrade || "九年级";
    const u = getUserPref();
    const saltKey = `${dateKey}|${sub}|${grade}`;
    const salt = Number((cfg.dailySalt && cfg.dailySalt[saltKey]) || 0);

    let pool = (items || []).filter((x) => x.subject === sub && (!grade || x.grade === grade) && x.qType !== "作文与书面表达");
    if (pool.length < 5) pool = (items || []).filter((x) => x.subject === sub && x.qType !== "作文与书面表达");
    if (!pool.length) return [];

    // 1) 实时统计本学科在济南历年真题中的真实高频考点权重
    const freqMap = new Map();
    pool.forEach((x) => freqMap.set(x.topic, (freqMap.get(x.topic) || 0) + 1));
    const maxFreq = Math.max(1, ...freqMap.values());
    const highFreqRanked = [...freqMap.entries()].sort((a, b) => b[1] - a[1]);
    const topHotSet = new Set(highFreqRanked.slice(0, Math.max(4, Math.ceil(highFreqRanked.length * 0.4))).map((e) => e[0]));

    // 2) 融合薄弱诊断 & 已刷题记录，避开近期已做题并按需全考点轮动
    const diag = computeSubjectDiagnosis(items, sub, grade);
    const weakRank = new Map();
    [...diag.weakList, ...diag.midList].forEach((r, idx) => weakRank.set(r.topic, 100 - (r.score ?? 50) + (r.activeWrong || 0) * 14 - idx * 2));
    const untestedSet = new Set(diag.untestedList.map((r) => r.topic));
    const strongSet = new Set(diag.strongList.map((r) => r.topic));
    const seenSet = new Set(getSeenMap()[sub] || []);

    const baseScore = (x) => {
      const h = (hashSeed(`${dateKey}|${salt}|${x.key}`) % 1000) / 1000;
      const freqBoost = ((freqMap.get(x.topic) || 1) / maxFreq) * 20;
      let w = h * 18 + freqBoost;
      if (!seenSet.has(x.key)) w += 26; // 强优先推送未做过的新真题，杜绝机械重复
      if (x.year >= 2025) w += 14;
      if (x.hasSol) w += 12;
      if (x.hasImg) w += 5;
      if (u.district && x.districts && x.districts.includes(u.district)) w += 10;
      if (strongSet.has(x.topic)) w -= 10; // 已完全掌握的降权，让位给待提分考点
      return w;
    };

    const decorate = (x, reason, reasonCls) => Object.assign({}, x, { pickReason: reason, pickCls: reasonCls });

    if (sub === "英语") {
      const sorted = pool.slice().sort((a, b) => {
        const wa = baseScore(a) + (cfg.mixWeak && weakRank.has(a.topic) ? 28 : 0);
        const wb = baseScore(b) + (cfg.mixWeak && weakRank.has(b.topic) ? 28 : 0);
        return wb - wa;
      });
      const sitPool = sorted.filter((x) => x.qType === "情景运用（看图写话）");
      const readPool = sorted.filter((x) => x.qType === "阅读理解" || x.qType === "完形填空" || x.qType === "七选五" || x.qType === "阅读填空");
      const picked = [];
      const tagOf = (x) => weakRank.has(x.topic) ? ["薄弱突破", "is-weak"] : untestedSet.has(x.topic) ? ["新考点扫盲", "is-cov"] : ["高频必考", "is-hot"];
      if (cfg.enDual && readPool.length) { const [r, c] = tagOf(readPool[0]); picked.push(decorate(readPool[0], r, c)); }
      if (sitPool.length) { const [r, c] = tagOf(sitPool[0]); picked.push(decorate(sitPool[0], r, c)); }
      else if (sorted.length && !picked.length) { const [r, c] = tagOf(sorted[0]); picked.push(decorate(sorted[0], r, c)); }
      return picked;
    }

    // 理科 & 文科 5 题黄金配比：
    // 槽位 1–2：薄弱点精准突破（未测过时自动切换高频核心）
    // 槽位 3–4：济南高频必考真题（含 1 道带图/解答大题提升）
    // 槽位 5：全知识点轮动扫盲（优先未测/覆盖率最低考点，确保长期刷出 100% 考点全覆盖）
    const picked = [];
    const usedTopics = new Set();
    const usedKeys = new Set();

    const pickBy = (pred, scorer, reason, reasonCls) => {
      const cands = pool.filter((x) => !usedKeys.has(x.key) && pred(x)).sort((a, b) => scorer(b) - scorer(a));
      const hit = cands.find((x) => !usedTopics.has(x.topic)) || cands[0];
      if (hit) {
        picked.push(decorate(hit, reason, reasonCls));
        usedKeys.add(hit.key);
        usedTopics.add(hit.topic);
        return true;
      }
      return false;
    };

    const weakScorer = (x) => baseScore(x) + (weakRank.get(x.topic) || 0) * 1.4;
    const hotScorer = (x) => baseScore(x) + ((freqMap.get(x.topic) || 1) / maxFreq) * 32;
    const covScorer = (x) => baseScore(x) + (untestedSet.has(x.topic) ? 40 : 0) + ((freqMap.get(x.topic) || 1) / maxFreq) * 18;

    // 1–2 槽位：薄弱突破
    if (cfg.mixWeak && weakRank.size > 0) {
      pickBy((x) => weakRank.has(x.topic) && !x.isSubj, weakScorer, "薄弱突破", "is-weak");
      if (weakRank.size >= 2) pickBy((x) => weakRank.has(x.topic), weakScorer, "薄弱突破", "is-weak");
    }
    // 补高频必考（含带图/核心题）
    while (picked.length < 3) {
      if (!pickBy((x) => topHotSet.has(x.topic) && !x.isSubj, hotScorer, "高频必考", "is-hot")) break;
    }
    // 第 4 槽位：高频综合提升大题（解答/实验/材料/阅读）
    if (picked.length < 4) {
      const okBig = pickBy((x) => (x.qType === "解答与计算" || x.qType === "实验与探究" || x.qType === "作图与实验" || x.qType === "材料分析与简答" || x.qType === "古诗文与名著" || x.qType === "现代文阅读"), (x) => hotScorer(x) + (cfg.mixWeak && weakRank.has(x.topic) ? 18 : 0), cfg.mixWeak && weakRank.size ? "拉分提升" : "高频必考", "is-hot");
      if (!okBig) pickBy(() => true, hotScorer, "高频必考", "is-hot");
    }
    // 第 5 槽位：新考点全覆盖扫盲（优先从未刷过的考点）
    if (picked.length < 5) {
      const okCov = pickBy((x) => untestedSet.has(x.topic), covScorer, "新考点扫盲", "is-cov");
      if (!okCov) pickBy(() => true, hotScorer, "高频必考", "is-hot");
    }
    while (picked.length < 5 && picked.length < pool.length) {
      if (!pickBy(() => true, baseScore, "高频必考", "is-hot")) break;
    }
    return picked;
  }

  // 按薄弱考点抽取靶向组卷题目
  function pickTargetedItems(items, subject, grade, topics, count) {
    let pool = (items || []).filter((x) => x.subject === subject && (!grade || x.grade === grade) && x.qType !== "作文与书面表达");
    if (pool.length < 5) pool = (items || []).filter((x) => x.subject === subject && x.qType !== "作文与书面表达");
    const tpList = (topics && topics.length) ? topics : [...new Set(pool.map((x) => x.topic))];
    const u = getUserPref();
    const score = (x) => Math.random() * 14 + (x.year >= 2025 ? 12 : 0) + (x.hasSol ? 14 : 0) + (x.hasImg ? 5 : 0) + (u.district && x.districts && x.districts.includes(u.district) ? 8 : 0);

    const buckets = new Map();
    tpList.forEach((tp) => {
      const arr = pool.filter((x) => x.topic === tp).sort((a, b) => score(b) - score(a));
      if (arr.length) buckets.set(tp, arr);
    });
    const picked = [], used = new Set();
    let round = 0;
    const limit = subject === "英语" ? Math.min(4, count || 3) : (count || 10);
    while (picked.length < limit && buckets.size && round < 20) {
      round++;
      let progressed = false;
      for (const [, arr] of buckets) {
        if (picked.length >= limit) break;
        while (arr.length) {
          const cand = arr.shift();
          if (!used.has(cand.key)) { used.add(cand.key); picked.push(cand); progressed = true; break; }
        }
      }
      if (!progressed) break;
    }
    return picked;
  }

  // ==================== SVG 雷达图渲染 ====================
  function renderRadarSVG(axes, activeMod) {
    const n = axes.length;
    if (n < 3) return "";
    const cx = 190, cy = 152, R = 104;
    const pt = (i, r) => {
      const ang = -Math.PI / 2 + (Math.PI * 2 * i) / n;
      return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
    };
    const poly = (vals) => vals.map((v, i) => pt(i, (v / 100) * R).map((c) => c.toFixed(1)).join(",")).join(" ");

    const rings = [20, 40, 60, 80, 100].map((lv) => `<polygon class="st-rad-ring" points="${poly(axes.map(() => lv))}" />`).join("");
    const spokes = axes.map((_, i) => {
      const [x, y] = pt(i, R);
      return `<line class="st-rad-spoke" x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" />`;
    }).join("");
    const goalPoly = `<polygon class="st-rad-goal" points="${poly(axes.map(() => 85))}" />`;

    const hasAny = axes.some((a) => a.score !== null);
    const valArr = axes.map((a) => (a.score === null ? 14 : Math.max(12, a.score)));
    const dataPoly = hasAny ? `<polygon class="st-rad-area" points="${poly(valArr)}" />` : "";
    const dots = hasAny ? axes.map((a, i) => {
      const [x, y] = pt(i, (valArr[i] / 100) * R);
      const cls = a.score === null ? "is-none" : a.score < 60 ? "is-weak" : a.score < 83 ? "is-mid" : "is-ok";
      return `<circle class="st-rad-dot ${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" data-st-mod="${esc(a.name)}" />`;
    }).join("") : "";

    const labels = axes.map((a, i) => {
      const [lx, ly] = pt(i, R + 24);
      const anchor = Math.abs(lx - cx) < 14 ? "middle" : lx > cx ? "start" : "end";
      const valTxt = a.score === null ? "待测" : `${a.score}%`;
      const isOn = activeMod === a.name;
      return `<g class="st-rad-lbl${isOn ? " on" : ""}" data-st-mod="${esc(a.name)}" role="button" tabindex="0">
        <text x="${lx.toFixed(1)}" y="${(ly - 4).toFixed(1)}" text-anchor="${anchor}" class="st-rl-n">${esc(a.name)}</text>
        <text x="${lx.toFixed(1)}" y="${(ly + 11).toFixed(1)}" text-anchor="${anchor}" class="st-rl-v${a.score !== null && a.score < 60 ? " is-weak" : ""}">${valTxt}</text>
      </g>`;
    }).join("");

    return `<svg viewBox="-26 0 432 308" class="st-radar-svg" role="img" aria-label="各模块掌握度能力雷达图">
      ${rings}${spokes}${goalPoly}${dataPoly}${dots}${labels}
    </svg>`;
  }

  // ==================== 首页精炼备考驾驶舱条（0 KB 懒加载开销！） ====================
  function renderHomeStrip() {
    const cfg = getCfg();
    const cd = computeCountdown(cfg);
    const ck = computeCheckinStats();
    const todoWrong = E.getWrongBook().filter((w) => !w.ok).length;
    const weakTopicsCnt = Object.entries(getMastery()).filter(([, v]) => v && v.a > 0 && ((v.c + 0.5 * v.p) / v.a) < 0.65).length;
    const diagBadge = todoWrong > 0
      ? `错题本 <b>${todoWrong}</b> 题待消灭${weakTopicsCnt ? ` · ${weakTopicsCnt} 考点偏弱` : ""}`
      : weakTopicsCnt > 0
      ? `识别到 <b>${weakTopicsCnt}</b> 个薄弱考点`
      : "9 科能力雷达 · 3 分钟快速摸底";

    return `<section class="st-home-strip" aria-label="泉城备考驾驶舱">
      <a class="st-hs-cell is-cd" href="#/study/countdown">
        <span class="st-hs-ico">${ICO.clock}</span>
        <div class="st-hs-body">
          <div class="st-hs-top"><span>距 ${cd.targetYear} 济南中考</span><em>${esc(cd.nextMilestone.name)} · ${cd.nextMilestone.daysLeft >= 0 ? `余 ${cd.nextMilestone.daysLeft} 天` : "进行中"}</em></div>
          <div class="st-hs-val"><b data-st-home-days>${cd.days}</b><span>天</span>${cd.grade === "八年级" && cd.bgDays > 0 ? `<i class="st-hs-sub">地生会考余 ${cd.bgDays} 天</i>` : ""}</div>
        </div>
      </a>
      <div class="st-hs-cell is-daily">
        <span class="st-hs-ico${ck.todayChecked ? " is-done" : ""}">${ICO.flame}</span>
        <div class="st-hs-body">
          <div class="st-hs-top"><span>飞速进步 · ${esc(cfg.dailySubject)}</span><em>${ck.streak > 0 ? `已连打 ${ck.streak} 天` : "开启第 1 天进步"}</em></div>
          <div class="st-hs-subrow">
            <span class="st-hs-stat${ck.todayChecked ? " is-ok" : ""}">${ck.todayChecked ? `今日已打卡（${ck.todayRec.qCount || 5} 题）` : "今日 5 道靶向提分题待刷"}</span>
            <button type="button" class="btn btn-primary btn-xs" data-st-quick-daily>${ck.todayChecked ? "今日加练 →" : "开始进步 →"}</button>
          </div>
        </div>
      </div>
      <a class="st-hs-cell is-diag" href="#/study/diagnosis">
        <span class="st-hs-ico">${ICO.radar}</span>
        <div class="st-hs-body">
          <div class="st-hs-top"><span>薄弱知识点诊断</span><em>智能组卷直连</em></div>
          <div class="st-hs-subrow">
            <span class="st-hs-stat">${diagBadge}</span>
            <span class="st-hs-go">诊断出卷 →</span>
          </div>
        </div>
      </a>
    </section>`;
  }

  // ==================== 「我的」页面嵌入式速览卡 ====================
  function renderMeSummary() {
    const ck = computeCheckinStats();
    const todoWrong = E.getWrongBook().filter((w) => !w.ok).length;
    return `<section class="panel st-me-card">
      <div class="st-me-head">
        <div>
          <h3>飞速进步与诊断档案 · 连续打卡 <b>${ck.streak} 天</b></h3>
          <p>${ck.todayChecked ? `今日已完成打卡（累计 ${ck.totalDays} 天 · 刷题 ${ck.totalQs} 题）` : `今日尚未打卡（历史最长连续 ${ck.bestStreak} 天）`} · 当前待消灭错题 ${todoWrong} 题</p>
        </div>
        <div class="st-me-acts">
          <a class="btn btn-primary btn-sm" href="#/study/daily">去飞速进步 →</a>
          <a class="btn btn-sm" href="#/study/diagnosis">薄弱知识点诊断</a>
          <a class="btn btn-sm" href="#/study/countdown">考试倒计时</a>
        </div>
      </div>
      <div class="st-week-mini">${ck.week.map((w) => `<div class="st-wd${w.done ? " is-done" : ""}${w.isToday ? " is-today" : ""}"><span>周${w.label}</span><i>${w.done ? ICO.check : w.dayNum}</i></div>`).join("")}</div>
    </section>`;
  }

  // ==================== 主页面状态 & 渲染（#/study） ====================
  let rootEl = null, bound = false, timerId = 0, itemsCache = null, memoCache = null;
  const S = {
    tab: "all", // all | daily | diagnosis | memorize | hot | countdown
    diagSubject: "数学",
    diagGrade: "",
    diagFilter: "all", // all | weak | wrong | untested
    activeMod: "",
    trendSub: "",
    trendSel: -1,
    hotSub: "数学",
    hotGrade: "",
    hotExam: "",
    memoSub: "cn", // cn | chem | phys | en
    memoFilter: "all", // all | todo | done
    memoGrade: "",
    memoIdx: 0,
    memoFlipped: false,
    memoResult: null,
    heatSelected: "",
    showSchedule: false,
    gradeSynced: false,
    pkChallenge: null
  };

  function stopClock() { if (timerId) { clearInterval(timerId); timerId = 0; } }
  function startClock() {
    stopClock();
    const tick = () => {
      if (!rootEl || !rootEl.querySelector("#stCdD")) { stopClock(); return; }
      const cd = computeCountdown(getCfg());
      const set = (id, v) => { const el = rootEl.querySelector(id); if (el) el.textContent = v; };
      set("#stCdD", String(cd.days));
      set("#stCdH", String(cd.hours).padStart(2, "0"));
      set("#stCdM", String(cd.mins).padStart(2, "0"));
      set("#stCdS", String(cd.secs).padStart(2, "0"));
    };
    tick();
    timerId = setInterval(tick, 1000);
  }

  function countdownSectionHTML(cfg) {
    const cd = computeCountdown(cfg);
    const u = getUserPref();
    const gDesc = {
      "七年级": `默认倒数最近一场七年级大考（${cd.nearestExam.name}），并同步推算 ${cd.targetYear} 年济南中考远景进度。`,
      "八年级": `默认倒数最近一场八年级大考（${cd.nearestExam.name}），重点盯紧 6 月 14 日生物/地理正式中考会考（余 ${cd.bgDays} 天）。`,
      "九年级": `顶部直显 ${cd.targetYear} 年济南中考正考倒计时；最近一场大考为「${cd.nearestExam.name}」（仅剩 ${cd.nearestExam.daysLeft} 天）。`
    };
    const noteText = (cfg.customDate && /^\d{4}-\d{2}-\d{2}$/.test(cfg.customDate))
      ? "当前正在为你倒数手动设定的自定义目标考试日，清空日期即可恢复按年级智能倒计时。"
      : (cfg.pinnedExamKey && cd.primary && cd.primary.key === cfg.pinnedExamKey)
      ? `已将「${cd.label}」固定为顶部主倒计时（${cd.primary.desc}）；再点一次「主倒计时中」即可恢复默认。`
      : (gDesc[cd.grade] || "");
    let seq = 0;

    return `<section class="panel st-cd-panel">
      <div class="st-cd-grade-bar">
        <div class="st-cd-gtabs-w">
          <div class="st-cd-gtabs" role="tablist" aria-label="按所在年级切换考试倒计时">
            ${GRADES.map((g) => `<button type="button" class="st-cd-gtab${cd.grade === g ? " on" : ""}" data-st-cdg="${g}">${g}${u.grade === g ? '<span class="st-cd-my"> · 我的</span>' : ""}</button>`).join("")}
          </div>
          ${u.grade !== cd.grade ? `<button type="button" class="btn-link st-set-grade-btn" data-st-set-my-grade="${esc(cd.grade)}">将${esc(cd.grade)}设为全站默认年级</button>` : ""}
        </div>
        <div class="st-cd-right-ctrl">
          <label class="st-date-pick"><span>自定义目标日</span><input type="date" value="${esc(cfg.customDate || "")}" data-st-cdate aria-label="自定义目标考试日期" /></label>
          <button type="button" class="btn-link" data-st-sched>${S.showSchedule ? "收起济南中考 3 日科目表" : "看济南中考 3 日科目表"}</button>
        </div>
      </div>

      <div class="st-cd-top">
        <div class="st-cd-lead">
          <div class="st-cd-eyebrow">
            <span class="sc-stage-pill"><span class="sc-stage-dot"></span><b>${esc(cd.label)}</b><i>${esc(cd.subBadge)}</i></span>
            ${cd.grade !== "九年级" ? `<span class="sc-pill">距 ${cd.targetYear} 济南中考余 <b>${cd.zkDays}</b> 天</span>` : (cd.primary && cd.nearestExam && cd.primary.key !== cd.nearestExam.key ? `<span class="sc-pill">最近一场：${esc(cd.nearestExam.name)} 余 <b>${cd.nearestExam.daysLeft}</b> 天</span>` : "")}
            ${cd.grade === "八年级" && cd.bgDays > 0 ? `<span class="sc-pill">地生会考余 <b>${cd.bgDays}</b> 天</span>` : ""}
          </div>
          <h2>距离「${esc(cd.label)}」还有</h2>
          <p class="st-cd-note">${esc(noteText)}</p>
        </div>
        <div class="st-cd-digits" aria-label="考试倒计时实时时钟">
          <div class="st-cd-box is-days"><b id="stCdD">${cd.days}</b><span>天</span></div>
          <div class="st-cd-box"><b id="stCdH">${String(cd.hours).padStart(2, "0")}</b><span>时</span></div>
          <div class="st-cd-box"><b id="stCdM">${String(cd.mins).padStart(2, "0")}</b><span>分</span></div>
          <div class="st-cd-box"><b id="stCdS">${String(cd.secs).padStart(2, "0")}</b><span>秒</span></div>
        </div>
      </div>

      ${S.showSchedule ? `<div class="st-sched-grid">
        <div><b>6 月 12 日（第一天）</b><span>上午 09:00–11:00 语文（150分）</span><span>下午 14:30–16:30 物理（90分）＋化学（60分）</span></div>
        <div><b>6 月 13 日（第二天）</b><span>上午 09:00–11:00 数学（150分）</span><span>下午 14:30–16:30 道德与法治＋历史（等级考）</span></div>
        <div><b>6 月 14 日（第三天）</b><span>上午 09:00–11:00 英语（150分，含听力30分）</span><span>下午 14:30–16:30 八年级 生物＋地理（初中学业水平会考）</span></div>
      </div>` : ""}

      <div class="st-cd-list-h">
        <h3>${esc(cd.grade)}重大考试日程清单（按距离从近到远排序）</h3>
        <span>共 ${cd.upcomingCount} 场即将到来的重要考试 · 点击任意一场可设为顶部主倒计时</span>
      </div>

      <div class="st-exam-rows">
        ${cd.exams.map((m) => {
          if (!m.isPast) seq++;
          const isPinned = cd.primary && cd.primary.key === m.key;
          const urgencyPct = m.isPast ? 100 : Math.max(8, Math.min(96, Math.round(100 - Math.min(365, m.daysLeft) / 3.65)));
          return `<div class="st-exam-row${m.isPast ? " is-past" : ""}${m.isNearest ? " is-nearest" : ""}${isPinned ? " is-pinned" : ""}">
            <div class="st-er-order">
              <span class="st-er-seq${m.isNearest ? " is-first" : ""}">${m.isPast ? "已过" : m.isNearest ? "最近一场" : `第 ${seq} 场`}</span>
              <em>${esc(m.dateText)}</em>
            </div>
            <div class="st-er-main">
              <div class="st-er-top">
                <b>${esc(m.name)}</b>
                <span class="sc-pill">${esc(m.tag)}</span>
                ${m.important && !m.isPast ? '<span class="sc-acc is-exact">核心大考</span>' : ""}
              </div>
              <p>${esc(m.desc)}</p>
              <div class="st-er-prog"><i style="width:${urgencyPct}%"></i></div>
            </div>
            <div class="st-er-right">
              <div class="st-er-days">${m.isPast ? "<span>本学年已考</span>" : `<b>${m.daysLeft}</b><span>天后</span>`}</div>
              <div class="st-er-acts">
                ${!m.isPast ? `<button type="button" class="btn btn-xs${isPinned ? " on" : ""}" data-st-pin="${esc(m.key)}">${isPinned ? "主倒计时中" : "设为主倒计时"}</button>` : ""}
                <a class="btn btn-xs btn-primary" href="${m.href}">刷历年真题 →</a>
              </div>
            </div>
          </div>`;
        }).join("")}
      </div>
    </section>`;
  }

  function dailySectionHTML(cfg, items) {
    const ck = computeCheckinStats();
    const rk = computeRankAndRewards(ck);
    const dailyList = pickDailyItems(items, cfg, ck.todayKey);
    const diag = computeSubjectDiagnosis(items, cfg.dailySubject, cfg.dailyGrade);
    const cov = computeCoverageStats(diag);
    const activeGrades = GRADES.filter((g) => items.some((x) => x.subject === cfg.dailySubject && x.grade === g));
    const u = getUserPref();
    const badges = [
      { ok: ck.totalDays >= 1, name: "起步破冰", desc: "完成首日飞速进步打卡" },
      { ok: ck.bestStreak >= 3, name: "三日成势", desc: "连续打卡满 3 天" },
      { ok: ck.bestStreak >= 7, name: "周冠护盾", desc: "连打 7 天赠 1 张连签护盾" },
      { ok: ck.totalQs >= 100 || ck.bestStreak >= 21 || cov.coveragePct >= 60, name: "泉城冲刺", desc: "刷满 100 题或考点覆盖 ≥60%" }
    ];
    const selDay = S.heatSelected || ck.todayKey;
    const selRec = (getCheckin().days || {})[selDay];
    const pk = S.pkChallenge;
    let pkBannerHTML = "";
    if (pk) {
      const done = pk.finished && pk.myAcc !== null;
      const diff = done ? (pk.myAcc - pk.peerAcc) : 0;
      const cls = !done ? "" : diff > 0 ? " is-win" : diff === 0 ? " is-draw" : " is-lose";
      pkBannerHTML = `<div class="st-pk-banner${cls}">
        <div class="st-pk-main">
          <span class="st-pk-tag">${done ? (diff > 0 ? "PK 胜利" : diff === 0 ? "旗鼓相当" : "PK 惜败") : "好友 PK 战帖"}</span>
          <div>
            <b>${done
              ? (diff > 0 ? `你以 ${pk.myAcc}% 击败同桌的 ${pk.peerAcc}%（高出 ${diff}%）！` : diff === 0 ? `你与同桌双双拿下 ${pk.myAcc}% 正确率，平分秋色！` : `本次 ${pk.myAcc}% 暂落后同桌 ${pk.peerAcc}%（仅差 ${Math.abs(diff)}%），再来一组反超！`)
              : `你的同桌刚在【${esc(pk.grade)}${esc(pk.subject)} · 飞速进步】拿下 ${pk.peerAcc}% 正确率（连打 ${pk.peerStreak} 天）！`}</b>
            <p>${done ? "一键生成「同桌 PK 挑战书」回发朋友圈或微信群，把战帖甩回去！" : "点击右侧立即接受挑战，做完今日靶向 5 题系统自动判定双人 PK 胜负。"}</p>
          </div>
        </div>
        <div class="st-pk-acts">
          ${done
            ? `<button type="button" class="btn btn-primary btn-sm" data-st-pk-counter>生成反击 PK 海报 →</button><button type="button" class="btn btn-sm" data-st-start-daily>再刷一组</button>`
            : `<button type="button" class="btn btn-primary btn-sm" data-st-start-daily>接受挑战 · 立即开刷 →</button>`}
          <button type="button" class="btn-link" data-st-pk-close>收起</button>
        </div>
      </div>`;
    }

    return `${pkBannerHTML}<section class="st-daily-grid">
      <article class="panel st-daily-main">
        <div class="pol-sec-h">
          <div>
            <h2>今日飞速进步 · ${esc(ck.todayKey)}</h2>
            <p>智能算法按 <b>薄弱突破 + 济南高频必考 + 全考点轮动扫盲</b> 精准配题${u.district ? `（优先 <b>${esc(u.district)}</b> 真题）` : ""}，让你每天肉眼可见地补齐短板、横扫全科知识点。</p>
          </div>
          <span class="sc-acc ${ck.todayChecked ? "is-exact" : "is-area"}">${ck.todayChecked ? "今日已打卡" : "今日待打卡"}</span>
        </div>

        <div class="st-cov-box">
          <div class="st-cov-top">
            <span><b>${esc(cfg.dailyGrade || "")}${esc(cfg.dailySubject)}</b> 核心知识点覆盖进度：已练 <b>${cov.coveredTopics} / ${cov.totalTopics}</b> 个（<b>${cov.coveragePct}%</b>）</span>
            <em>扎实掌握 ${cov.masteredTopics} 个${cov.weakTopics ? ` · 待突破薄弱点 ${cov.weakTopics} 个` : ""}</em>
          </div>
          <div class="st-cov-bar" role="progressbar" aria-valuenow="${cov.coveragePct}" aria-valuemin="0" aria-valuemax="100">
            <i class="is-cov" style="width:${cov.coveragePct}%"></i>
            <i class="is-ok" style="width:${cov.masteryPct}%"></i>
          </div>
        </div>

        <div class="filters st-inline-filters">
          <div class="frow"><span>学科</span><div class="fopts">${SUBJECTS.map((s) => `<button type="button" class="${cfg.dailySubject === s ? "on" : ""}" data-st-dsub="${esc(s)}">${esc(s)}</button>`).join("")}</div></div>
          <div class="frow"><span>年级</span><div class="fopts">${activeGrades.map((g) => `<button type="button" class="${cfg.dailyGrade === g ? "on" : ""}" data-st-dgrade="${esc(g)}">${esc(g)}</button>`).join("")}</div></div>
          <div class="frow"><span>算法</span><div class="fopts">
            <button type="button" class="${cfg.mixWeak ? "on" : ""}" data-st-mixweak>靶向优先薄弱点 + 高频全覆盖</button>
            ${cfg.dailySubject === "英语" ? `<button type="button" class="${!cfg.enDual ? "on" : ""}" data-st-endual="0">看图写话精练（5 图）</button><button type="button" class="${cfg.enDual ? "on" : ""}" data-st-endual="1">读写双拼（阅读 + 看图写话）</button>` : ""}
          </div></div>
        </div>

        <div class="st-pack-list">
          ${dailyList.length ? dailyList.map((it, idx) => `<div class="st-pack-row">
            <span class="st-pack-idx">${idx + 1}</span>
            <div class="st-pack-info">
              <div class="st-pack-tags">
                ${it.pickReason ? `<span class="st-pick-tag ${it.pickCls || ""}">${esc(it.pickReason)}</span>` : ""}
                <span class="qc-inline-tag">${esc(it.qType)}</span>
                <b>${esc(it.topic)}</b>
                ${it.hasImg ? '<span class="sc-acc is-area">含配图</span>' : ""}
                ${it.hasSol ? '<span class="sc-acc is-exact">含精讲</span>' : ""}
              </div>
              <small>${esc(it.paperTitle)}${it.qNum ? ` · 第 ${esc(it.qNum)} 题` : " · 整套真题"}</small>
            </div>
            <a class="btn-link" href="#/p/${esc(it.paperId)}/${esc(it.secId)}${it.origNum ? `/${encodeURIComponent(it.origNum)}` : ""}">看原卷 ↗</a>
          </div>`).join("") : '<div class="empty"><h3>该条件下暂无匹配题目</h3><p>切换学科或年级即可立即生成今日提分方案。</p></div>'}
        </div>

        <div class="st-daily-acts">
          <button type="button" class="btn btn-primary btn-lg" data-st-start-daily${!dailyList.length ? " disabled" : ""}>${ck.todayChecked ? "继续加练冲刺 →" : "开始今日飞速进步 →"}</button>
          <button type="button" class="btn" data-st-word-daily${!dailyList.length ? " disabled" : ""}>${E.ICO.down}下载今日 Word</button>
          <button type="button" class="btn" data-st-swap-daily>换一组提分题</button>
          ${!ck.todayChecked ? '<button type="button" class="btn-link" data-st-manual-ck>已完成纸质版 · 补录打卡</button>' : ""}
        </div>
      </article>

      <aside class="panel st-checkin-side">
        <div class="st-ck-head">
          <div>
            <h3>成长段位与打卡激励</h3>
            <span>每天做完今日 5 题自动点亮 · 每连打 7 天送连签护盾</span>
          </div>
          <span class="st-streak-pill">${ICO.flame}<b>${ck.streak}</b> 天连打</span>
        </div>

        <div class="st-rank-bar">
          <div class="st-rank-top">
            <span class="st-rank-badge">Lv.${rk.rank.lv} ${esc(rk.rank.name)}</span>
            <em><b>${rk.xp}</b> XP${rk.nextRank ? ` · 距 ${esc(rk.nextRank.name)} 差 ${rk.nextRankGap}` : " · 已登顶"}</em>
          </div>
          <div class="st-bar-track"><i class="is-ok" style="width:${rk.rankPct}%"></i></div>
          <div class="st-shield-row">
            <span>连签护盾：<b>${rk.shields}</b> 张（漏打 1 天可保连胜）</span>
            ${rk.canRepairYesterday ? '<button type="button" class="btn btn-xs btn-primary" data-st-use-shield>用护盾补签昨日</button>' : ""}
          </div>
        </div>

        <div class="st-ck-kpis">
          <div><b>${ck.totalDays}</b><span>累计打卡天</span></div>
          <div><b>${ck.bestStreak}</b><span>最长连续天</span></div>
          <div><b>${ck.totalQs}</b><span>累计提分题</span></div>
        </div>

        <div class="st-week-strip">
          ${ck.week.map((w) => `<div class="st-wd${w.done ? " is-done" : ""}${w.isToday ? " is-today" : ""}${w.isFuture ? " is-fut" : ""}">
            <span>周${w.label}</span>
            <i>${w.done ? ICO.check : w.dayNum}</i>
          </div>`).join("")}
        </div>

        <div class="st-heat-wrap">
          <div class="st-heat-h"><span>近 10 周飞速进步足迹（70 天）</span><div class="st-heat-leg">少 <i class="lv0"></i><i class="lv1"></i><i class="lv2"></i><i class="lv3"></i> 多</div></div>
          <div class="st-heat-grid" role="grid" aria-label="近 70 天打卡热力图">
            ${ck.heatCols.map((col) => `<div class="st-heat-col">${col.map((c) => c.lv < 0
              ? '<span class="st-hc is-fut"></span>'
              : `<button type="button" class="st-hc lv${c.lv}${c.isToday ? " is-today" : ""}${selDay === c.dk ? " is-sel" : ""}" data-st-hday="${c.dk}" title="${esc(c.dk)} · ${(c.rec && c.rec.qCount) || 0} 题" aria-label="${esc(c.label)}，${(c.rec && c.rec.qCount) || 0} 题"></button>`).join("")}</div>`).join("")}
          </div>
          <div class="st-heat-tip" id="stHeatTip">${selRec && (selRec.qCount || selRec.checked)
            ? `<b>${esc(selDay)}</b> · ${selRec.checked || selRec.qCount >= 5 ? "已打卡" : "部分练习"} · 完成 <b>${selRec.qCount || 0}</b> 题${selRec.qCount ? `（正确率 ${Math.round(((selRec.correct || 0) / selRec.qCount) * 100)}%）` : ""}${selRec.subjects && selRec.subjects.length ? ` · ${esc(selRec.subjects.join(" / "))}` : ""}`
            : `<b>${esc(selDay)}</b> · 当日暂无打卡记录`}</div>
        </div>

        <div class="st-badges">
          ${badges.map((b) => `<div class="st-badge${b.ok ? " is-on" : ""}">${ICO.award}<div><b>${esc(b.name)}</b><span>${esc(b.desc)}</span></div></div>`).join("")}
        </div>
        <button type="button" class="btn btn-primary btn-sm st-poster-cta" data-st-daily-poster>生成朋友圈炫耀海报（含扫码直达 · 领护盾）→</button>
      </aside>
    </section>`;
  }

  // ==================== 全科成绩成长趋势曲线 & 660 分动态定位 ====================
  function collectScoreHistory() {
    const raw = loadLS(KEY_SCORES, []);
    const list = Array.isArray(raw) ? raw.slice() : [];
    const seenAt = new Set(list.map((x) => `${x.date}|${x.title}`));
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith(KEY_PROG)) continue;
      const g = loadLS(k, null), p = D.get(k.slice(KEY_PROG.length));
      if (!p || !g || !g.submitted) continue;
      const tot = g.gradableCount === undefined ? (g.totalCount || 0) : g.gradableCount;
      if (!tot) continue;
      const dt = new Date(g.updatedAt || Date.now());
      const dk = dateKeyOf(dt);
      const t = E.cleanPaperTitle(p.shortTitle || p.title);
      if (seenAt.has(`${dk}|${t}`)) continue;
      list.push({ at: g.updatedAt || Date.now(), date: dk, title: t, subject: p.subject, grade: p.grade, ok: g.correctCount || 0, tot, acc: Math.round(((g.correctCount || 0) / tot) * 100) });
    }
    return list.sort((a, b) => a.at - b.at).slice(-24);
  }

  function trendSectionHTML() {
    const all = collectScoreHistory();
    const subs = [...new Set(all.map((x) => x.subject).filter(Boolean))];
    const list = S.trendSub ? all.filter((x) => x.subject === S.trendSub) : all;

    // 估算 660 分折算（有记录学科按近 5 次均分折算，其余按中性 75% 参考提示）
    const WEIGHTS = [["语文", 150], ["数学", 150], ["英语", 150], ["物理", 90], ["化学", 60]];
    let estTotal = 55; // 体育参考 55/60
    let measuredCount = 0;
    const estRows = WEIGHTS.map(([sub, full]) => {
      const subRecs = all.filter((x) => x.subject === sub).slice(-5);
      if (subRecs.length) {
        measuredCount++;
        const avg = subRecs.reduce((s, r) => s + r.acc, 0) / subRecs.length;
        const pts = Math.round((avg / 100) * full);
        estTotal += pts;
        return { sub, full, pts, real: true, avg: Math.round(avg) };
      }
      const fallbackPts = Math.round(full * 0.78);
      estTotal += fallbackPts;
      return { sub, full, pts: fallbackPts, real: false, avg: null };
    });

    let svgHTML = "";
    if (list.length >= 2) {
      const W = 640, H = 212, pl = 42, pr = 26, pt = 28, pb = 32;
      const iw = W - pl - pr, ih = H - pt - pb;
      const xOf = (i) => pl + (i / (list.length - 1)) * iw;
      const yOf = (v) => pt + ((100 - v) / 100) * ih;
      const pts = list.map((r, i) => [xOf(i), yOf(r.acc)]);
      const linePath = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
      const areaPath = `${linePath} L${pts[pts.length - 1][0].toFixed(1)},${(pt + ih).toFixed(1)} L${pts[0][0].toFixed(1)},${(pt + ih).toFixed(1)} Z`;
      const selIdx = S.trendSel >= 0 && S.trendSel < list.length ? S.trendSel : list.length - 1;
      const sameDayCount = {};
      const dayLabels = list.map((r) => {
        const d = r.date.slice(5);
        sameDayCount[d] = (sameDayCount[d] || 0) + 1;
        return { d, seq: sameDayCount[d] };
      });
      const xLblOf = (i) => (sameDayCount[dayLabels[i].d] > 1 ? `${dayLabels[i].d} #${dayLabels[i].seq}` : dayLabels[i].d);
      const selX = pts[selIdx][0], selY = pts[selIdx][1];
      const valAnchor = selIdx === 0 ? "start" : selIdx === list.length - 1 ? "end" : "middle";
      svgHTML = `<svg viewBox="0 0 ${W} ${H}" class="st-trend-svg" role="img" aria-label="历次练习正确率成长曲线">
        <defs><linearGradient id="stTrGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--brand)" stop-opacity="0.24"/><stop offset="100%" stop-color="var(--brand)" stop-opacity="0.01"/></linearGradient></defs>
        ${[0, 50, 85, 100].map((lv) => {
          const yy = yOf(lv).toFixed(1);
          return `<line x1="${pl}" y1="${yy}" x2="${W - pr}" y2="${yy}" class="${lv === 85 ? "st-tr-goal" : "st-tr-grid"}" /><text x="${pl - 6}" y="${Number(yy) + 4}" text-anchor="end" class="st-tr-ylbl">${lv}%</text>`;
        }).join("")}
        <path d="${areaPath}" fill="url(#stTrGrad)" />
        <path d="${linePath}" class="st-tr-line" />
        ${pts.map(([x, y], i) => `<g class="st-tr-pt${i === selIdx ? " on" : ""}" data-st-tpt="${i}" role="button" tabindex="0">
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i === selIdx ? 6 : 4.5}" class="st-tr-dot" />
          ${(i === 0 || i === list.length - 1 || i === selIdx) ? `<text x="${x.toFixed(1)}" y="${H - 8}" text-anchor="${i === 0 ? "start" : i === list.length - 1 ? "end" : "middle"}" class="st-tr-xlbl">${esc(xLblOf(i))}</text>` : ""}
        </g>`).join("")}
        <text x="${selX.toFixed(1)}" y="${Math.max(15, selY - 12).toFixed(1)}" text-anchor="${valAnchor}" class="st-tr-val">${list[selIdx].acc}%</text>
      </svg>`;
    }

    const selItem = list.length ? list[S.trendSel >= 0 && S.trendSel < list.length ? S.trendSel : list.length - 1] : null;
    const delta = list.length >= 2 ? list[list.length - 1].acc - list[0].acc : 0;

    return `<section class="panel st-trend-panel">
      <div class="pol-sec-h">
        <div>
          <h2>成绩成长趋势与 660 分动态定位</h2>
          <p>自动汇总你每次交卷的正确率轨迹（绿色虚线 = 85% 冲刺线），并实时折算模拟济南中考 660 分，直连高中梯队评估。</p>
        </div>
        ${subs.length ? `<div class="fopts"><button type="button" class="${!S.trendSub ? "on" : ""}" data-st-tsub="">全科综合</button>${subs.map((s) => `<button type="button" class="${S.trendSub === s ? "on" : ""}" data-st-tsub="${esc(s)}">${esc(s)}</button>`).join("")}</div>` : ""}
      </div>

      <div class="st-trend-grid">
        <div class="st-trend-chart-box">
          ${list.length >= 2 ? `${svgHTML}
            <div class="st-trend-tip">
              <span><b>${esc(selItem.date)}</b> · ${esc(selItem.subject)} · ${esc(selItem.title)} · 正确率 <b>${selItem.acc}%</b>（${selItem.ok}/${selItem.tot}）</span>
              <em class="${delta >= 0 ? "is-up" : "is-dn"}">${delta >= 0 ? `较首次 +${delta}%` : `较首次 ${delta}%`}</em>
            </div>` : `<div class="st-trend-empty">
            <b>${list.length === 1 ? `已记录第 1 次成绩（${esc(list[0].subject)} ${list[0].acc}%），再完成 1 次练习即可绘制成长曲线！` : "完成 2 次及以上在线交卷，这里会自动绘出你的提分成长曲线"}</b>
            <p>支持每日一练、套卷模考、薄弱点专练与智能组卷的所有交卷记录。</p>
          </div>`}
        </div>

        <div class="st-est-box">
          <div class="st-est-head">
            <span>动态模拟折算（含体育参考 55 分）</span>
            <b>${measuredCount ? estTotal : "--"}<small> / 660</small></b>
          </div>
          <div class="st-est-rows">
            ${estRows.map((r) => `<div class="st-est-r"><span>${esc(r.sub)}</span><i>${r.real ? `近测 ${r.avg}%` : "待测(按78%估)"}</i><b>${r.pts}/${r.full}</b></div>`).join("")}
          </div>
          <a class="btn btn-primary btn-sm" href="#/schools/path" style="width:100%">去初升高路径仪看能上哪所高中 →</a>
        </div>
      </div>
    </section>`;
  }

  // ==================== 口袋必背库（语文易错字挖空默写 + 理化方程式公式卡 + 英语句型熟词生义） ====================
  function getMemoState() { return loadLS(KEY_MEMO, {}); }
  function diffChineseHTML(input, target) {
    const a = [...String(input || "").replace(/[\s，。？！、；：“”‘’.,?!]/g, "")];
    const b = [...String(target || "").replace(/[\s，。？！、；：“”‘’.,?!]/g, "")];
    if (!a.length) return { ok: false, html: `<span class="mm-miss">${esc(b.join(""))}</span>` };
    if (a.join("") === b.join("")) return { ok: true, html: `<span class="mm-ok">${esc(b.join(""))}</span>` };
    // LCS 最长公共子序列逐字精准对齐：漏字/多字绝不连累后续正确字！
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    let i = 0, j = 0, html = "";
    while (i < m || j < n) {
      if (i < m && j < n && a[i] === b[j]) {
        html += `<span class="mm-ok">${esc(b[j])}</span>`; i++; j++;
      } else if (i < m && j < n && dp[i + 1][j] === dp[i][j + 1]) {
        html += `<span class="mm-err" title="你写了「${esc(a[i])}」"><s>${esc(a[i])}</s>${esc(b[j])}</span>`; i++; j++;
      } else if (j < n && (i === m || dp[i][j + 1] >= dp[i + 1][j])) {
        html += `<span class="mm-err" title="此处漏字">${esc(b[j])}</span>`; j++;
      } else {
        html += `<span class="mm-err" title="多写了「${esc(a[i])}」"><s>${esc(a[i])}</s></span>`; i++;
      }
    }
    return { ok: false, html };
  }

  function speakEnglish(text) {
    try {
      if (!window.speechSynthesis) { UI.toast("当前浏览器不支持语音朗读"); return; }
      window.speechSynthesis.cancel();
      const clean = String(text || "").replace(/[A-Z]:\s*/g, "").replace(/\/[^/]*$/g, "").trim();
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = "en-US"; u.rate = 0.92;
      window.speechSynthesis.speak(u);
    } catch { UI.toast("语音朗读未能启动"); }
  }

  function getFilteredMemoList() {
    const allList = (memoCache && memoCache[S.memoSub]) || [];
    const stMap = getMemoState();
    let list = S.memoSub === "cn" && S.memoGrade ? allList.filter((x) => x.grade === S.memoGrade) : allList;
    if (S.memoFilter === "todo") list = list.filter((x) => stMap[x.id] !== 1);
    else if (S.memoFilter === "done") list = list.filter((x) => stMap[x.id] === 1);
    return { allList, list, stMap };
  }

  function memorizeSectionHTML() {
    if (!memoCache) return `<section class="panel"><div class="x-load"><i></i><p>正在加载济南考前口袋必背库…</p></div></section>`;
    const tabs = [
      ["cn", "语文 · 古诗文默写", memoCache.cn.length],
      ["chem", "化学 · 方程式鉴别", memoCache.chem.length],
      ["phys", "物理 · 公式与实验", memoCache.phys.length],
      ["en", "英语 · 情景与生义", memoCache.en.length]
    ];
    const { allList, list, stMap } = getFilteredMemoList();
    const scopedAll = S.memoSub === "cn" && S.memoGrade ? allList.filter((x) => x.grade === S.memoGrade) : allList;
    const doneCnt = scopedAll.filter((x) => stMap[x.id] === 1).length;
    if (S.memoIdx >= list.length) S.memoIdx = Math.max(0, list.length - 1);
    const cur = list[S.memoIdx] || null;
    const pct = scopedAll.length ? Math.round((doneCnt / scopedAll.length) * 100) : 0;

    let stageHTML = "";
    if (!cur) {
      stageHTML = `<div class="empty"><h3>${S.memoFilter === "todo" ? "这一科必背卡片已全部掌握！" : "暂无卡片"}</h3><p>切换“全部”可随时复习，或切到下一科继续背诵。</p><button type="button" class="btn btn-primary" data-mm-flt="all">查看全部卡片</button></div>`;
    } else if (S.memoSub === "cn") {
      const res = S.memoResult && S.memoResult.id === cur.id ? S.memoResult : null;
      stageHTML = `<div class="mm-card is-cn">
        <div class="mm-c-top"><span class="qc-inline-tag">${esc(cur.grade)}</span><b>${esc(cur.title)} · ${esc(cur.author)}</b><em>第 ${S.memoIdx + 1} / ${list.length} 句${stMap[cur.id] === 1 ? " · 已掌握" : ""}</em></div>
        <div class="mm-prompt">${esc(cur.prompt)}</div>
        <form class="mm-cloze-form" data-mm-cn-form>
          <input type="text" id="mmCnInp" class="hs-inp" placeholder="输入空缺处的诗句（按回车立即核对错别字）" autocomplete="off" value="${res ? esc(res.raw) : ""}" />
          <button type="submit" class="btn btn-primary">核对错别字</button>
          <button type="button" class="btn" data-mm-reveal>看原句</button>
        </form>
        ${res ? `<div class="mm-diff-box ${res.ok ? "is-ok" : "is-bad"}">
          <div class="mm-diff-line">${res.ok ? "完全正确！" : "逐字校对（红字为错别字或漏字）："} <div class="mm-diff-txt">${res.html}</div></div>
          <p class="mm-tip"><b>济南高频易错提醒：</b>${esc(cur.tip)}</p>
        </div>` : ""}
        <div class="mm-c-foot">
          <button type="button" class="btn btn-sm" data-mm-step="-1"${S.memoIdx <= 0 ? " disabled" : ""}>← 上一句</button>
          <div class="mm-mark-grp">
            <button type="button" class="btn btn-sm ${stMap[cur.id] === 1 ? "on" : "btn-primary"}" data-mm-mark="1">${stMap[cur.id] === 1 ? "已记住（取消）" : "已背熟，标为掌握"}</button>
            <button type="button" class="btn btn-sm" data-mm-mark="0">还模糊，留在待背</button>
          </div>
          <button type="button" class="btn btn-sm" data-mm-step="1"${S.memoIdx >= list.length - 1 ? " disabled" : ""}>下一句 →</button>
        </div>
      </div>`;
    } else {
      const isEn = S.memoSub === "en";
      stageHTML = `<div class="mm-card${S.memoFlipped ? " is-flipped" : ""}">
        <div class="mm-c-top"><span class="qc-inline-tag">${esc(cur.mod)}</span><em>第 ${S.memoIdx + 1} / ${list.length} 张${stMap[cur.id] === 1 ? " · 已掌握" : ""}</em></div>
        <div class="mm-flip-stage" data-mm-flip role="button" tabindex="0" aria-label="点击翻转卡片查看答案">
          <div class="mm-q-face">
            <span class="mm-face-tag">先在心里回忆答案 · 点击卡片翻转</span>
            <div class="mm-q-txt${isEn ? " is-en" : ""}">${esc(cur.q)}</div>
          </div>
          ${S.memoFlipped ? `<div class="mm-a-face">
            <div class="mm-a-txt${isEn ? " is-en" : ""}">${esc(cur.a)}</div>
            <p class="mm-tip"><b>济南考纲 / 易错点：</b>${esc(cur.note)}</p>
          </div>` : '<button type="button" class="btn btn-primary btn-sm" data-mm-flip>翻转查看标准答案</button>'}
        </div>
        <div class="mm-c-foot">
          <button type="button" class="btn btn-sm" data-mm-step="-1"${S.memoIdx <= 0 ? " disabled" : ""}>← 上一张</button>
          <div class="mm-mark-grp">
            ${isEn ? `<button type="button" class="btn btn-sm" data-mm-speak="${esc(cur.a)}">朗读示范句</button>` : ""}
            <button type="button" class="btn btn-sm ${stMap[cur.id] === 1 ? "on" : "btn-primary"}" data-mm-mark="1">${stMap[cur.id] === 1 ? "已掌握" : "会了，记住了"}</button>
            <button type="button" class="btn btn-sm" data-mm-mark="0">模糊，再背一次</button>
          </div>
          <button type="button" class="btn btn-sm" data-mm-step="1"${S.memoIdx >= list.length - 1 ? " disabled" : ""}>下一张 →</button>
        </div>
      </div>`;
    }

    return `<section class="panel mm-panel">
      <div class="pol-sec-h">
        <div>
          <h2>考前口袋必背库（语文默写 / 化学方程式 / 物理公式 / 英语情景与生义）</h2>
          <p>专为碎片时间与考前冲刺打造：语文逐字标红易错字，理化英翻转卡片自测并记录掌握进度。</p>
        </div>
        <div class="mm-prog-pill"><span>当前已掌握 <b>${doneCnt} / ${scopedAll.length}</b>（${pct}%）</span><div class="st-bar-track" style="width:110px"><i class="is-ok" style="width:${pct}%"></i></div></div>
      </div>

      <div class="mm-sub-tabs" role="tablist" aria-label="选择口袋必背学科">
        ${tabs.map(([k, lb, n]) => `<button type="button" class="mm-sub-tab${S.memoSub === k ? " on" : ""}" data-mm-sub="${k}"><span>${esc(lb)}</span><i>${n}</i></button>`).join("")}
      </div>

      <div class="filters st-inline-filters">
        ${S.memoSub === "cn" ? `<div class="frow"><span>年级</span><div class="fopts">
          <button type="button" class="${!S.memoGrade ? "on" : ""}" data-mm-grade="">全部年级 ${allList.length}</button>
          ${GRADES.map((g) => `<button type="button" class="${S.memoGrade === g ? "on" : ""}" data-mm-grade="${g}">${g} ${allList.filter((x) => x.grade === g).length}</button>`).join("")}
        </div></div>` : ""}
        <div class="frow"><span>进度</span><div class="fopts">
          <button type="button" class="${S.memoFilter === "all" ? "on" : ""}" data-mm-flt="all">全部 ${scopedAll.length}</button>
          <button type="button" class="${S.memoFilter === "todo" ? "on" : ""}" data-mm-flt="todo">未掌握 ${scopedAll.length - doneCnt}</button>
          <button type="button" class="${S.memoFilter === "done" ? "on" : ""}" data-mm-flt="done">已掌握 ${doneCnt}</button>
        </div></div>
      </div>

      ${stageHTML}

      <div class="mm-index-strip">
        ${list.map((it, i) => `<button type="button" class="mm-idx-btn${i === S.memoIdx ? " on" : ""}${stMap[it.id] === 1 ? " is-ok" : ""}" data-mm-goto="${i}" title="${esc(it.title || it.q)}">${i + 1}</button>`).join("")}
      </div>
    </section>`;
  }

  // ==================== 济南高频考点热力榜 & 拉分压轴专场（全站 14,678 真题实时统计） ====================
  function hotTopicsSectionHTML(items) {
    const sub = S.hotSub;
    const activeGrades = GRADES.filter((g) => items.some((x) => x.subject === sub && x.grade === g));
    const pool = items.filter((x) => {
      if (x.subject !== sub) return false;
      if (S.hotGrade && x.grade !== S.hotGrade) return false;
      if (S.hotExam === "zk" && x.examType !== "zk" && x.examType !== "mock") return false;
      if (S.hotExam === "term" && x.examType !== "mid" && x.examType !== "final") return false;
      return true;
    });

    const totalPapers = new Set(pool.map((x) => x.paperId)).size || 1;
    const byTp = new Map();
    pool.forEach((x) => {
      let o = byTp.get(x.topic);
      if (!o) byTp.set(x.topic, (o = { topic: x.topic, n: 0, papers: new Set(), subj: 0, img: 0 }));
      o.n++; o.papers.add(x.paperId);
      if (x.isSubj) o.subj++;
      if (x.hasImg) o.img++;
    });

    const diag = computeSubjectDiagnosis(items, sub, S.hotGrade);
    const weakSet = new Set(diag.weakList.map((r) => r.topic));
    const ranked = [...byTp.values()].sort((a, b) => b.n - a.n).slice(0, 15);
    const maxN = (ranked[0] && ranked[0].n) || 1;

    // 5 大拉分压轴专场实时统计
    const finalPools = [
      { id: "math_final", sub: "数学", title: "数学压轴大题专场（二次函数 / 几何综合 / 动点）", desc: "精选历年济南各区第 23–27 题高频压轴解答真题", count: items.filter((x) => x.subject === "数学" && x.qType === "解答与计算" && (Number(x.qNum) >= 22 || /二次函数|相似|圆|规律|矩形/.test(x.topic))).length },
      { id: "phy_final",  sub: "物理", title: "物理压轴计算与实验探究专场", desc: "聚焦电功率、欧姆定律、压强浮力与高分实验探究", count: items.filter((x) => x.subject === "物理" && (x.qType === "解答与计算" || x.qType === "实验与探究")).length },
      { id: "chem_final", sub: "化学", title: "化学框图推断、实验与定量计算专场", desc: "直击济南化学 60 分非选择拉分核心题", count: items.filter((x) => x.subject === "化学" && (x.qType === "实验与探究" || x.qType === "解答与计算")).length },
      { id: "en_sit",     sub: "英语", title: "英语情景运用（看图写话）全真专场", desc: "涵盖 2022–2026 中考、一二三模及各区 170 套全图真题", count: items.filter((x) => x.subject === "英语" && x.qType === "情景运用（看图写话）").length },
      { id: "cn_read",    sub: "语文", title: "语文现代文阅读与古诗文赏析专场", desc: "精选济南历年高频现代文与文言文高分大题", count: items.filter((x) => x.subject === "语文" && (x.qType === "现代文阅读" || x.qType === "古诗文与名著")).length }
    ];

    return `<div class="st-stack">
      <section class="panel st-hot-panel">
        <div class="pol-sec-h">
          <div>
            <h2>济南历年真题高频考点榜 · ${esc(sub)}</h2>
            <p>基于全站 <b>${totalPapers}</b> 套济南真实试卷、<b>${pool.length.toLocaleString("en-US")}</b> 道真题实时统计出现频次，并自动交叉标出你的「高频 + 薄弱」最高性价比提分点。</p>
          </div>
          <span class="sc-acc is-exact">716 套济南真题大数据实时计算</span>
        </div>

        <div class="filters st-inline-filters">
          <div class="frow"><span>学科</span><div class="fopts">${SUBJECTS.map((s) => `<button type="button" class="${sub === s ? "on" : ""}" data-hot-sub="${esc(s)}">${esc(s)}</button>`).join("")}</div></div>
          <div class="frow"><span>范围</span><div class="fopts">
            <button type="button" class="${!S.hotGrade ? "on" : ""}" data-hot-grade="">全部年级</button>
            ${activeGrades.map((g) => `<button type="button" class="${S.hotGrade === g ? "on" : ""}" data-hot-grade="${esc(g)}">${esc(g)}</button>`).join("")}
            <span class="st-fsep"></span>
            <button type="button" class="${!S.hotExam ? "on" : ""}" data-hot-exam="">全部考型</button>
            <button type="button" class="${S.hotExam === "zk" ? "on" : ""}" data-hot-exam="zk">中考与一二模</button>
            <button type="button" class="${S.hotExam === "term" ? "on" : ""}" data-hot-exam="term">期中与期末</button>
          </div></div>
        </div>

        <div class="st-hot-list">
          ${ranked.map((r, i) => {
            const cov = Math.min(100, Math.round((r.papers.size / totalPapers) * 100));
            const subjPct = Math.round((r.subj / r.n) * 100);
            const isWeak = weakSet.has(r.topic);
            return `<div class="st-hot-row">
              <span class="st-hot-rk${i < 3 ? ` is-top${i + 1}` : ""}">${i + 1}</span>
              <div class="st-hot-info">
                <div class="st-hot-top">
                  <b>${esc(r.topic)}</b>
                  ${isWeak ? '<span class="st-err-pill">高频 + 薄弱 · 提分首选</span>' : ""}
                  <span class="sc-pill">试卷覆盖率 ${cov}%</span>
                  ${subjPct >= 25 ? `<span class="sc-pill">解答/大题占 ${subjPct}%</span>` : ""}
                </div>
                <div class="st-hot-bar-w">
                  <div class="st-bar-track"><i style="width:${Math.max(8, Math.round((r.n / maxN) * 100))}%"></i></div>
                  <span>共出现 <b>${r.n}</b> 次（${r.papers.size} 套卷 · ${r.img} 题带图）</span>
                </div>
              </div>
              <div class="st-mat-acts">
                <button type="button" class="btn btn-sm ${isWeak ? "btn-primary" : ""}" data-hot-drill="${esc(r.topic)}">刷 5 道母题</button>
                <a class="btn btn-sm" href="#/zujuan?s=${encodeURIComponent(sub)}&tp=${encodeURIComponent(r.topic)}">组卷 ↗</a>
              </div>
            </div>`;
          }).join("")}
        </div>
      </section>

      <section class="panel st-final-panel">
        <div class="pol-sec-h">
          <div>
            <h2>济南拉分压轴题专场（专攻高分瓶颈）</h2>
            <p>精准筛出各科最拉分的压轴大题、实验计算与看图写话，支持在线冲刺或直接导入试题篮导出 Word 打印。</p>
          </div>
        </div>
        <div class="st-final-grid">
          ${finalPools.map((fp) => `<article class="st-final-card">
            <div class="st-fc-top"><span class="qc-inline-tag">${esc(fp.sub)}</span><em>可用 ${fp.count.toLocaleString("en-US")} 题/套</em></div>
            <h3>${esc(fp.title)}</h3>
            <p>${esc(fp.desc)}</p>
            <div class="st-fc-acts">
              <button type="button" class="btn btn-primary btn-sm" data-final-do="${fp.id}">立即刷压轴 →</button>
              <button type="button" class="btn btn-sm" data-final-zj="${fp.id}">导入试题篮</button>
            </div>
          </article>`).join("")}
        </div>
      </section>
    </div>`;
  }

  function diagnosisSectionHTML(items) {
    const sub = S.diagSubject;
    const activeGrades = GRADES.filter((g) => items.some((x) => x.subject === sub && x.grade === g));
    const diag = computeSubjectDiagnosis(items, sub, S.diagGrade);
    const hasHistory = diag.totalAttempts > 0;

    let rows = diag.topicRows.slice();
    if (S.activeMod) rows = rows.filter((r) => r.module === S.activeMod);
    if (S.diagFilter === "weak") rows = rows.filter((r) => r.tier === "weak" || r.tier === "mid");
    else if (S.diagFilter === "wrong") rows = rows.filter((r) => r.activeWrong > 0);
    else if (S.diagFilter === "untested") rows = rows.filter((r) => r.tier === "untested");

    const order = { weak: 0, mid: 1, untested: 2, strong: 3 };
    rows.sort((a, b) => order[a.tier] - order[b.tier] || (a.score ?? 99) - (b.score ?? 99) || b.bankCount - a.bankCount);

    const tierLabel = { weak: "急需突破", mid: "巩固提升", strong: "掌握扎实", untested: "待摸底" };
    const tierCls = { weak: "is-bad", mid: "is-part", strong: "is-ok", untested: "is-none" };

    return `<section class="panel st-diag-panel">
      <div class="pol-sec-h">
        <div>
          <h2>薄弱知识点诊断 · ${esc(sub)}${S.diagGrade ? `（${esc(S.diagGrade)}）` : ""}</h2>
          <p>自动汇聚你在全站套卷、专项练习、每日一练与错题本中的每一道作答结果，实时定位薄弱模块并一键生成靶向提分卷。</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-st-quick-test>${ICO.bolt}3 分钟 5 题快速摸底诊断</button>
      </div>

      <div class="filters st-inline-filters">
        <div class="frow"><span>学科</span><div class="fopts">${SUBJECTS.map((s) => `<button type="button" class="${sub === s ? "on" : ""}" data-st-msub="${esc(s)}">${esc(s)}</button>`).join("")}</div></div>
        <div class="frow"><span>年级</span><div class="fopts">
          <button type="button" class="${!S.diagGrade ? "on" : ""}" data-st-mgrade="">全部年级</button>
          ${activeGrades.map((g) => `<button type="button" class="${S.diagGrade === g ? "on" : ""}" data-st-mgrade="${esc(g)}">${esc(g)}</button>`).join("")}
        </div></div>
      </div>

      <div class="st-diag-hero">
        <div class="st-radar-card">
          <div class="st-radar-h">
            <b>${esc(sub)}多维能力雷达</b>
            <span>虚线 = 85% 中考目标线 · 点击模块可筛考点</span>
          </div>
          ${renderRadarSVG(diag.radarAxes, S.activeMod)}
          ${S.activeMod ? `<div class="st-radar-foot">当前聚焦模块：<b>${esc(S.activeMod)}</b> <button type="button" class="btn-link" data-st-mod="">查看全部模块</button></div>` : ""}
        </div>

        <div class="st-rx-card">
          <div class="st-rx-kpis">
            <div class="is-bad"><b>${diag.weakList.length}</b><span>急需突破考点</span></div>
            <div class="is-part"><b>${diag.midList.length}</b><span>巩固提升考点</span></div>
            <div class="is-ok"><b>${diag.strongList.length}</b><span>掌握扎实考点</span></div>
            <div><b>${diag.activeWrongTotal}</b><span>错题本待消灭</span></div>
          </div>

          <div class="st-rx-body">
            <h3>${hasHistory ? "个性化靶向提分处方（优先突破 Top 5）" : `还没有${esc(sub)}作答数据？先用 5 题摸清强弱项！`}</h3>
            <p class="sc-p">${hasHistory
              ? `系统已分析你在${esc(sub)}累计 <b>${diag.totalAttempts}</b> 道已判真题${diag.activeWrongTotal ? `及 <b>${diag.activeWrongTotal}</b> 道待消灭错题` : ""}。建议优先攻克以下薄弱/高权重考点：`
              : `点击右侧「3 分钟 5 题快速摸底诊断」，系统会从${esc(sub)}各核心模块各抽 1 道济南高频真题；交卷后雷达图与靶向提分处方立刻点亮！也可以直接按下方高频考点一键组卷：`}</p>

            <div class="st-rx-tags">
              ${diag.priorityTopics.map((r) => `<span class="st-rx-tag ${tierCls[r.tier]}"><b>${esc(r.topic)}</b><i>${r.score !== null ? `${r.score}分` : `题库${r.bankCount}题`}</i></span>`).join("")}
            </div>

            <div class="st-rx-acts">
              <button type="button" class="btn btn-primary" data-st-weak-do>${hasHistory ? "针对薄弱点一键开刷（10 题） →" : "先测 5 题点亮诊断雷达 →"}</button>
              <button type="button" class="btn" data-st-weak-zj>导入智能组卷试题篮（调题 / 导 Word）</button>
            </div>
          </div>
        </div>
      </div>

      <div class="st-mat-bar">
        <div class="fopts" role="group" aria-label="按掌握状态筛选考点">
          <button type="button" class="${S.diagFilter === "all" ? "on" : ""}" data-st-mf="all">全部考点 <i>${diag.topicRows.length}</i></button>
          <button type="button" class="${S.diagFilter === "weak" ? "on" : ""}" data-st-mf="weak">急需突破与波动 <i>${diag.weakList.length + diag.midList.length}</i></button>
          <button type="button" class="${S.diagFilter === "wrong" ? "on" : ""}" data-st-mf="wrong">含待消灭错题 <i>${diag.topicRows.filter((r) => r.activeWrong > 0).length}</i></button>
          <button type="button" class="${S.diagFilter === "untested" ? "on" : ""}" data-st-mf="untested">待摸底 <i>${diag.untestedList.length}</i></button>
        </div>
        <span class="st-mat-cnt">共显示 <b>${rows.length}</b> 个课程知识点</span>
      </div>

      ${rows.length ? `<div class="st-mat-list">
        ${rows.map((r) => `<div class="st-mat-row">
          <div class="st-mat-info">
            <div class="st-mat-top">
              <span class="st-tier ${tierCls[r.tier]}">${tierLabel[r.tier]}</span>
              <b>${esc(r.topic)}</b>
              <span class="sc-pill">${esc(r.module)}</span>
              ${r.activeWrong > 0 ? `<span class="st-err-pill">错题本 ${r.activeWrong} 题待消灭</span>` : ""}
            </div>
            <div class="st-mat-bar-wrap">
              <div class="st-bar-track"><i class="${tierCls[r.tier]}" style="width:${r.score !== null ? r.score : 0}%"></i></div>
              <span class="st-mat-meta">${r.attempts > 0 ? `掌握度 <b>${r.score}%</b> · 已练 ${r.attempts} 题（正确率 ${r.accuracy}%）` : "尚未评测"} · 题库可用 ${r.bankCount} 题</span>
            </div>
          </div>
          <div class="st-mat-acts">
            <button type="button" class="btn btn-sm ${r.tier === "weak" ? "btn-primary" : ""}" data-st-drill="${esc(r.topic)}"${!r.bankCount ? " disabled" : ""}>刷 5 题</button>
            <a class="btn btn-sm" href="#/zujuan?s=${encodeURIComponent(sub)}&tp=${encodeURIComponent(r.topic)}">组卷精挑 ↗</a>
          </div>
        </div>`).join("")}
      </div>` : '<div class="empty"><h3>当前筛选下没有知识点</h3><p>切换状态标签即可查看全部课程考点。</p></div>'}
    </section>`;
  }

  function renderAll() {
    if (!rootEl || !itemsCache) return;
    const cfg = getCfg();
    const ck = computeCheckinStats();

    rootEl.innerHTML = `<div class="page-t sc-page-t">
        <div>
          <div class="sc-title-row"><h1>飞速进步 · 智能提分与薄弱诊断</h1><span class="sc-stage-pill"><span class="sc-stage-dot"></span><b>${ck.todayChecked ? "今日已打卡" : "今日 5 题待突破"}</b><i>连打 ${ck.streak} 天</i></span></div>
          <p>全年级九科智能提分引擎：精准靶向薄弱考点 + 济南中考高频考点全覆盖 + 每日打卡段位晋升与朋友圈扫码战报。</p>
        </div>
        <div class="sc-mode-tabs st-mode-tabs" role="tablist" aria-label="学习栏目切换">
          <button type="button" class="sc-mode-tab${S.tab === "all" ? " on" : ""}" data-st-tab="all">全部总览</button>
          <button type="button" class="sc-mode-tab${S.tab === "daily" ? " on" : ""}" data-st-tab="daily">飞速进步</button>
          <button type="button" class="sc-mode-tab${S.tab === "diagnosis" ? " on" : ""}" data-st-tab="diagnosis">薄弱诊断</button>
          <button type="button" class="sc-mode-tab${S.tab === "memorize" ? " on" : ""}" data-st-tab="memorize">口袋必背</button>
          <button type="button" class="sc-mode-tab${S.tab === "hot" ? " on" : ""}" data-st-tab="hot">高频压轴</button>
          <button type="button" class="sc-mode-tab${S.tab === "countdown" ? " on" : ""}" data-st-tab="countdown">考试倒计时</button>
        </div>
      </div>
      <div class="st-stack">
        ${(S.tab === "all" || S.tab === "daily") ? dailySectionHTML(cfg, itemsCache) : ""}
        ${(S.tab === "all" || S.tab === "diagnosis") ? diagnosisSectionHTML(itemsCache) : ""}
        ${(S.tab === "all" || S.tab === "diagnosis") ? trendSectionHTML() : ""}
        ${S.tab === "memorize" ? memorizeSectionHTML() : ""}
        ${S.tab === "hot" ? hotTopicsSectionHTML(itemsCache) : ""}
        ${(S.tab === "all" || S.tab === "countdown") ? countdownSectionHTML(cfg) : ""}
      </div>`;

    if (S.tab === "all" || S.tab === "countdown") startClock();
    else stopClock();
  }

  async function ensureMemoLoaded() {
    if (memoCache) return memoCache;
    memoCache = await D.memorize();
    return memoCache;
  }

  async function launchFinalZone(zoneId, toZujuan) {
    const items = itemsCache || (itemsCache = await window.QCZujuan.getItems());
    const map = {
      math_final: { sub: "数学", title: "济南数学拉分压轴大题专练", n: 5, pred: (x) => x.subject === "数学" && x.qType === "解答与计算" && (Number(x.qNum) >= 22 || /二次函数|相似|圆|规律|矩形/.test(x.topic)) },
      phy_final:  { sub: "物理", title: "济南物理实验与压轴计算专练", n: 5, pred: (x) => x.subject === "物理" && (x.qType === "解答与计算" || x.qType === "实验与探究") },
      chem_final: { sub: "化学", title: "济南化学框图推断与计算专练", n: 5, pred: (x) => x.subject === "化学" && (x.qType === "实验与探究" || x.qType === "解答与计算") },
      en_sit:     { sub: "英语", title: "济南英语情景运用（看图写话）全真专练", n: 2, pred: (x) => x.subject === "英语" && x.qType === "情景运用（看图写话）" },
      cn_read:    { sub: "语文", title: "济南语文现代文与古诗文高分专练", n: 3, pred: (x) => x.subject === "语文" && (x.qType === "现代文阅读" || x.qType === "古诗文与名著") }
    };
    const def = map[zoneId];
    if (!def) return;
    const pool = items.filter(def.pred).sort((a, b) => ((b.year >= 2025 ? 12 : 0) + (b.hasSol ? 10 : 0) + Math.random() * 20) - ((a.year >= 2025 ? 12 : 0) + (a.hasSol ? 10 : 0) + Math.random() * 20));
    const picked = pool.slice(0, def.n);
    if (!picked.length) { UI.toast("暂无可用压轴真题"); return; }
    if (toZujuan) {
      await window.QCZujuan.loadBasketAndOpen({ subject: def.sub, keys: picked.map((x) => x.key), title: def.title });
      UI.toast(`已将 ${picked.length} 道压轴真题导入智能组卷试题篮！`);
      return;
    }
    UI.toast(`正在组装《${def.title}》…`);
    const paper = await window.QCZujuan.buildPaperFromKeys(def.title, picked.map((x) => x.key), def.sub);
    if (paper) window.QCApp.openCustomPaper(paper);
  }

  // ==================== 快捷启动动作（供首页条与 #/study 共用） ====================
  async function launchDaily(mode) {
    UI.toast(mode === "word" ? "正在打包今日一练 Word 试卷…" : "正在加载今日精选真题…");
    const items = itemsCache || (itemsCache = await window.QCZujuan.getItems());
    const cfg = getCfg();
    const todayKey = dateKeyOf(new Date());
    const picked = pickDailyItems(items, cfg, todayKey);
    if (!picked.length) { UI.toast("当前学科/年级暂无可用真题，请切换学科再试"); return; }
    const title = `${todayKey} 飞速进步 · ${cfg.dailyGrade}${cfg.dailySubject}`;
    const paper = await window.QCZujuan.buildPaperFromKeys(title, picked.map((x) => x.key), cfg.dailySubject, {
      dailyMeta: { dateKey: todayKey, subject: cfg.dailySubject, grade: cfg.dailyGrade }
    });
    if (!paper) { UI.toast("今日一练组装失败，请稍后重试"); return; }
    if (mode === "word") E.openExportModal(paper);
    else if (window.QCApp && window.QCApp.openCustomPaper) window.QCApp.openCustomPaper(paper);
    else E.openVirtual(paper);
  }

  async function launchQuickDiagnostic() {
    UI.toast(`正在从 ${S.diagSubject} 各核心模块抽 5 题生成快速摸底卷…`);
    const items = itemsCache || (itemsCache = await window.QCZujuan.getItems());
    const diag = computeSubjectDiagnosis(items, S.diagSubject, S.diagGrade);
    // 每个模块抽 1 道高频代表题
    const picked = [];
    const used = new Set();
    let pool = items.filter((x) => x.subject === S.diagSubject && (!S.diagGrade || x.grade === S.diagGrade) && x.qType !== "作文与书面表达");
    if (pool.length < 5) pool = items.filter((x) => x.subject === S.diagSubject && x.qType !== "作文与书面表达");

    diag.radarAxes.forEach((ax) => {
      if (picked.length >= (S.diagSubject === "英语" ? 2 : 5)) return;
      const modTopics = new Set(diag.topicRows.filter((r) => r.module === ax.name).map((r) => r.topic));
      const cands = pool.filter((x) => modTopics.has(x.topic) && !used.has(x.key)).sort((a, b) => ((b.hasSol ? 10 : 0) + (b.year >= 2025 ? 8 : 0) + Math.random() * 10) - ((a.hasSol ? 10 : 0) + (a.year >= 2025 ? 8 : 0) + Math.random() * 10));
      if (cands.length) { picked.push(cands[0]); used.add(cands[0].key); }
    });
    while (picked.length < (S.diagSubject === "英语" ? 2 : 5) && pool.length > picked.length) {
      const rest = pool.find((x) => !used.has(x.key));
      if (!rest) break;
      picked.push(rest); used.add(rest.key);
    }
    if (!picked.length) { UI.toast("题库中暂无可用摸底真题"); return; }
    const paper = await window.QCZujuan.buildPaperFromKeys(`${S.diagGrade || "初中"}${S.diagSubject} · 5 题快速薄弱点摸底卷`, picked.map((x) => x.key), S.diagSubject);
    if (!paper) { UI.toast("摸底卷组装失败"); return; }
    window.QCApp.openCustomPaper(paper);
  }

  async function launchWeaknessPack(toZujuanBasket) {
    const items = itemsCache || (itemsCache = await window.QCZujuan.getItems());
    const diag = computeSubjectDiagnosis(items, S.diagSubject, S.diagGrade);
    if (!diag.totalAttempts && !toZujuanBasket) return launchQuickDiagnostic();
    const targetTopics = diag.priorityTopics.map((r) => r.topic);
    const picked = pickTargetedItems(items, S.diagSubject, S.diagGrade, targetTopics, 10);
    if (!picked.length) { UI.toast("当前条件下没有匹配到真题，请放宽年级再试"); return; }
    const title = `${S.diagGrade || "初中"}${S.diagSubject}·薄弱知识点靶向提分卷`;
    if (toZujuanBasket) {
      await window.QCZujuan.loadBasketAndOpen({ subject: S.diagSubject, keys: picked.map((x) => x.key), title, topics: targetTopics });
      UI.toast(`已将 ${picked.length} 道薄弱点真题导入智能组卷试题篮！`);
      return;
    }
    UI.toast(`正在组装 ${picked.length} 道薄弱点靶向真题…`);
    const paper = await window.QCZujuan.buildPaperFromKeys(title, picked.map((x) => x.key), S.diagSubject);
    if (!paper) { UI.toast("试卷组装失败"); return; }
    window.QCApp.openCustomPaper(paper);
  }

  async function launchTopicDrill(topic) {
    const items = itemsCache || (itemsCache = await window.QCZujuan.getItems());
    const picked = pickTargetedItems(items, S.diagSubject, S.diagGrade, [topic], S.diagSubject === "英语" ? 1 : 5);
    if (!picked.length) { UI.toast("该考点暂无可用真题"); return; }
    UI.toast(`正在抽取「${topic}」专项真题…`);
    const paper = await window.QCZujuan.buildPaperFromKeys(`${S.diagSubject}·${topic}靶向巩固`, picked.map((x) => x.key), S.diagSubject);
    if (!paper) { UI.toast("试卷组装失败"); return; }
    window.QCApp.openCustomPaper(paper);
  }

  function bindEvents() {
    if (bound) return;
    bound = true;

    document.addEventListener("change", (e) => {
      if (!e.target || !e.target.matches("[data-st-cdate]")) return;
      const cfg = getCfg();
      cfg.customDate = e.target.value || "";
      saveCfg(cfg);
      renderAll();
    });

    document.addEventListener("click", async (e) => {
      const quickBtn = e.target.closest("[data-st-quick-daily]");
      if (quickBtn) { await launchDaily("do"); return; }

      if (!rootEl || !rootEl.contains(e.target)) return;

      const modEl = e.target.closest("[data-st-mod]");
      if (modEl) {
        const m = modEl.dataset.stMod || "";
        S.activeMod = S.activeMod === m ? "" : m;
        renderAll();
        return;
      }
      const tptEl = e.target.closest("[data-st-tpt]");
      if (tptEl) { S.trendSel = Number(tptEl.dataset.stTpt); renderAll(); return; }
      const flipEl = e.target.closest("[data-mm-flip]");
      if (flipEl && !e.target.closest(".mm-c-foot")) { S.memoFlipped = !S.memoFlipped; renderAll(); return; }

      const b = e.target.closest("button");
      if (!b) return;
      const d = b.dataset;

      if ("stTab" in d) {
        S.tab = d.stTab;
        if (S.tab === "memorize" && !memoCache) { renderAll(); try { await ensureMemoLoaded(); } catch { UI.toast("口袋必背库加载失败"); } }
        renderAll(); return;
      }
      if ("stTsub" in d) { S.trendSub = d.stTsub; S.trendSel = -1; renderAll(); return; }
      if ("stUseShield" in d) {
        const ck = computeCheckinStats();
        const rk = computeRankAndRewards(ck);
        if (!rk.canRepairYesterday) { UI.toast("当前无需补签或护盾不足"); return; }
        const rw = getRewardState();
        rw.shields = Math.max(0, (rw.shields || 0) - 1);
        rw.usedShieldDays = [...(rw.usedShieldDays || []), rk.yestKey];
        saveLS(KEY_REWARD, rw);
        const ckObj = getCheckin();
        ckObj.days[rk.yestKey] = Object.assign({ qCount: 5, correct: 5, subjects: [getCfg().dailySubject], dailyDone: true }, ckObj.days[rk.yestKey] || {}, { checked: true, shielded: true, updatedAt: Date.now() });
        saveLS(KEY_CHECKIN, ckObj);
        const st2 = computeCheckinStats();
        UI.toast(`已消耗 1 张连签护盾补签昨日！成功保住 ${st2.streak} 天连打！`);
        window.dispatchEvent(new CustomEvent("qc-study"));
        renderAll();
        return;
      }
      if ("stDailyPoster" in d || "stPkCounter" in d) {
        if (!window.QCShare) return;
        const cfg = getCfg();
        const ck = computeCheckinStats();
        const rk = computeRankAndRewards(ck);
        const diag = computeSubjectDiagnosis(itemsCache || [], cfg.dailySubject, cfg.dailyGrade);
        const cov = computeCoverageStats(diag);
        const dailyList = pickDailyItems(itemsCache || [], cfg, ck.todayKey);
        const r = ck.todayRec || { qCount: dailyList.length || 5, correct: dailyList.length || 5, subjects: [cfg.dailySubject] };
        const qn = Math.max(1, r.qCount || 5);
        const cor = Math.min(qn, r.correct || qn);
        const fn = window.QCShare.openProgressPosterModal || window.QCShare.openPosterModal;
        fn({
          dateKey: ck.todayKey,
          title: `${ck.todayKey} 泉城飞速进步打卡战报`,
          subject: cfg.dailySubject,
          grade: cfg.dailyGrade,
          accuracy: (S.pkChallenge && S.pkChallenge.finished && "stPkCounter" in d) ? S.pkChallenge.myAcc : Math.round((cor / qn) * 100),
          todayQs: qn,
          todayCorrect: cor,
          correct: cor,
          gradable: qn,
          usedMin: Math.max(5, Math.round(qn * 2.5)),
          streak: ck.streak,
          bestStreak: ck.bestStreak,
          totalDays: ck.totalDays,
          totalQs: ck.totalQs,
          rankTitle: `Lv.${rk.rank.lv} ${rk.rank.name}`,
          xp: rk.xp,
          nextRankGap: rk.nextRankGap,
          coveragePct: cov.coveragePct,
          coveredTopics: cov.coveredTopics,
          totalTopics: cov.totalTopics,
          masteredTopics: cov.masteredTopics,
          todayTopics: dailyList.map((x) => x.topic),
          week: ck.week
        }, grantShareReward, "stPkCounter" in d ? "pk" : "progress");
        return;
      }
      if ("stPkClose" in d) { S.pkChallenge = null; renderAll(); return; }
      if ("mmSub" in d) { S.memoSub = d.mmSub; S.memoIdx = 0; S.memoFlipped = false; S.memoResult = null; renderAll(); return; }
      if ("mmGrade" in d) { S.memoGrade = d.mmGrade; S.memoIdx = 0; S.memoFlipped = false; S.memoResult = null; renderAll(); return; }
      if ("mmFlt" in d) { S.memoFilter = d.mmFlt; S.memoIdx = 0; S.memoFlipped = false; S.memoResult = null; renderAll(); return; }
      if ("mmStep" in d) { S.memoIdx = Math.max(0, S.memoIdx + Number(d.mmStep)); S.memoFlipped = false; S.memoResult = null; renderAll(); return; }
      if ("mmGoto" in d) { S.memoIdx = Number(d.mmGoto) || 0; S.memoFlipped = false; S.memoResult = null; renderAll(); return; }
      if ("mmSpeak" in d) { speakEnglish(d.mmSpeak); return; }
      if ("mmReveal" in d) {
        const { list: flt } = getFilteredMemoList();
        const cur = flt[S.memoIdx];
        if (cur) { S.memoResult = { id: cur.id, raw: "", ok: false, html: `<span class="mm-ok">${esc(cur.ans)}</span>` }; renderAll(); }
        return;
      }
      if ("mmMark" in d) {
        const { list: flt, stMap } = getFilteredMemoList();
        const cur = flt[S.memoIdx];
        if (cur) {
          const val = Number(d.mmMark);
          stMap[cur.id] = val === 1 && stMap[cur.id] === 1 ? 0 : val;
          saveLS(KEY_MEMO, stMap);
          if (val === 1 && S.memoIdx < flt.length - 1) S.memoIdx++;
          S.memoFlipped = false; S.memoResult = null;
          renderAll();
        }
        return;
      }
      if ("hotSub" in d) { S.hotSub = d.hotSub; S.hotGrade = ""; renderAll(); return; }
      if ("hotGrade" in d) { S.hotGrade = d.hotGrade; renderAll(); return; }
      if ("hotExam" in d) { S.hotExam = d.hotExam; renderAll(); return; }
      if ("hotDrill" in d) {
        const keepSub = S.diagSubject, keepG = S.diagGrade;
        S.diagSubject = S.hotSub; S.diagGrade = S.hotGrade;
        await launchTopicDrill(d.hotDrill);
        S.diagSubject = keepSub; S.diagGrade = keepG;
        return;
      }
      if ("finalDo" in d) { await launchFinalZone(d.finalDo, false); return; }
      if ("finalZj" in d) { await launchFinalZone(d.finalZj, true); return; }
      if ("stCdg" in d) {
        const cfg = getCfg();
        cfg.cdGrade = d.stCdg;
        cfg.cdGradeManual = true;
        cfg.pinnedExamKey = "";
        cfg.customDate = "";
        saveCfg(cfg);
        renderAll();
        return;
      }
      if ("stPin" in d) {
        const cfg = getCfg();
        cfg.pinnedExamKey = cfg.pinnedExamKey === d.stPin ? "" : d.stPin;
        cfg.customDate = "";
        saveCfg(cfg);
        renderAll();
        return;
      }
      if ("stSetMyGrade" in d) {
        const g = d.stSetMyGrade;
        if (GRADES.includes(g)) {
          const cfg = getCfg();
          cfg.cdGrade = g;
          cfg.cdGradeManual = false;
          cfg.pinnedExamKey = "";
          cfg.customDate = "";
          cfg.dailyGrade = g;
          saveCfg(cfg);
          if (window.QCApp && window.QCApp.setUserGrade) window.QCApp.setUserGrade(g);
          UI.toast(`已将全站默认年级设为「${g}」，首页、飞速进步与考试倒计时已同步`);
          renderAll();
        }
        return;
      }
      if ("stSched" in d) { S.showSchedule = !S.showSchedule; renderAll(); return; }
      if ("stDsub" in d) {
        const cfg = getCfg();
        const u = getUserPref();
        cfg.dailySubject = d.stDsub;
        if (u.grade && GRADES.includes(u.grade) && itemsCache && itemsCache.some((x) => x.subject === cfg.dailySubject && x.grade === u.grade)) {
          cfg.dailyGrade = u.grade;
        } else if (itemsCache && !itemsCache.some((x) => x.subject === cfg.dailySubject && x.grade === cfg.dailyGrade)) {
          const hit = GRADES.find((g) => itemsCache.some((x) => x.subject === cfg.dailySubject && x.grade === g));
          if (hit) cfg.dailyGrade = hit;
        }
        saveCfg(cfg);
        renderAll();
        return;
      }
      if ("stDgrade" in d) { const cfg = getCfg(); cfg.dailyGrade = d.stDgrade; saveCfg(cfg); renderAll(); return; }
      if ("stMixweak" in d) { const cfg = getCfg(); cfg.mixWeak = !cfg.mixWeak; saveCfg(cfg); renderAll(); return; }
      if ("stEndual" in d) { const cfg = getCfg(); cfg.enDual = d.stEndual === "1"; saveCfg(cfg); renderAll(); return; }
      if ("stSwapDaily" in d) {
        const cfg = getCfg();
        const k = `${dateKeyOf(new Date())}|${cfg.dailySubject}|${cfg.dailyGrade}`;
        cfg.dailySalt = cfg.dailySalt || {};
        cfg.dailySalt[k] = (Number(cfg.dailySalt[k]) || 0) + 1;
        saveCfg(cfg);
        renderAll();
        UI.toast("已为你刷新一套新的今日真题");
        return;
      }
      if ("stStartDaily" in d) { await launchDaily("do"); return; }
      if ("stWordDaily" in d) { await launchDaily("word"); return; }
      if ("stManualCk" in d) {
        const ck = getCheckin();
        const tk = dateKeyOf(new Date());
        const r = ck.days[tk] || { qCount: 0, correct: 0, subjects: [], dailyDone: false, checked: false };
        r.checked = true;
        r.dailyDone = true;
        if (r.qCount < 5) r.qCount = 5;
        const cfg = getCfg();
        if (!r.subjects.includes(cfg.dailySubject)) r.subjects.push(cfg.dailySubject);
        r.updatedAt = Date.now();
        ck.days[tk] = r;
        saveLS(KEY_CHECKIN, ck);
        const st = computeCheckinStats();
        UI.toast(`纸质完成补录打卡成功！已连续打卡 ${st.streak} 天`);
        window.dispatchEvent(new CustomEvent("qc-study"));
        renderAll();
        return;
      }
      if ("stHday" in d) { S.heatSelected = d.stHday; renderAll(); return; }
      if ("stMsub" in d) { S.diagSubject = d.stMsub; S.activeMod = ""; if (S.diagGrade && itemsCache && !itemsCache.some((x) => x.subject === S.diagSubject && x.grade === S.diagGrade)) S.diagGrade = ""; renderAll(); return; }
      if ("stMgrade" in d) { S.diagGrade = d.stMgrade; renderAll(); return; }
      if ("stMf" in d) { S.diagFilter = d.stMf; renderAll(); return; }
      if ("stQuickTest" in d) { await launchQuickDiagnostic(); return; }
      if ("stWeakDo" in d) { await launchWeaknessPack(false); return; }
      if ("stWeakZj" in d) { await launchWeaknessPack(true); return; }
      if ("stDrill" in d) { await launchTopicDrill(d.stDrill); return; }
    });
    document.addEventListener("keydown", (e) => {
      if (!rootEl || !rootEl.querySelector(".mm-panel") || S.tab !== "memorize") return;
      if (/INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || "")) return;
      if (e.key === " " && S.memoSub !== "cn") { e.preventDefault(); S.memoFlipped = !S.memoFlipped; renderAll(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); S.memoIdx = Math.max(0, S.memoIdx - 1); S.memoFlipped = false; S.memoResult = null; renderAll(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); S.memoIdx = S.memoIdx + 1; S.memoFlipped = false; S.memoResult = null; renderAll(); }
    });

    document.addEventListener("submit", (e) => {
      if (!e.target || !e.target.matches("[data-mm-cn-form]")) return;
      e.preventDefault();
      const inp = e.target.querySelector("#mmCnInp");
      const { list: flt, stMap } = getFilteredMemoList();
      const cur = flt[S.memoIdx];
      if (!cur) return;
      const raw = inp ? inp.value : "";
      const res = diffChineseHTML(raw, cur.ans);
      S.memoResult = { id: cur.id, raw, ok: res.ok, html: res.html };
      if (res.ok) { stMap[cur.id] = 1; saveLS(KEY_MEMO, stMap); }
      renderAll();
    });
  }

  async function render(el, subRoute, queryStr) {
    rootEl = el;
    bindEvents();
    const sr = String(subRoute || "").split("/")[0];
    if (["daily", "diagnosis", "memorize", "hot", "countdown", "all"].includes(sr)) S.tab = sr;
    else S.tab = "all";
    if (S.tab === "memorize" && !memoCache) ensureMemoLoaded().then(() => { if (rootEl === el) renderAll(); }).catch(() => {});

    const u = getUserPref();
    if (!S.gradeSynced && u.grade && GRADES.includes(u.grade)) {
      S.diagGrade = u.grade;
      S.hotGrade = u.grade;
      S.memoGrade = u.grade;
      S.gradeSynced = true;
    }

    if (queryStr) {
      const p = new URLSearchParams(queryStr);
      if (p.has("s") && SUBJECTS.includes(p.get("s"))) { S.diagSubject = p.get("s"); S.activeMod = ""; }
      if (p.has("g") && GRADES.includes(p.get("g"))) S.diagGrade = p.get("g");
      if (p.has("pk")) {
        const rawPk = String(p.get("pk") || "");
        const parts = rawPk.split("-").map((n) => parseInt(n, 10));
        if (parts.length >= 3 && !parts.some(Number.isNaN)) {
          const pkG = GRADES[parts[0]] || "九年级";
          const pkS = SUBJECTS[parts[1]] || "数学";
          const peerAcc = Math.max(0, Math.min(100, parts[2]));
          const peerStreak = Math.max(1, Math.min(999, parts[3] || 1));
          if (!S.pkChallenge || S.pkChallenge.raw !== rawPk) {
            S.pkChallenge = { raw: rawPk, grade: pkG, subject: pkS, peerAcc, peerStreak, myAcc: null, finished: false };
          }
          const cfg = getCfg();
          cfg.dailyGrade = pkG;
          cfg.dailySubject = pkS;
          saveCfg(cfg);
          S.tab = "daily";
        }
      }
    }

    if (!itemsCache) {
      el.innerHTML = `<div class="page-t"><div><h1>飞速进步 · 智能提分与薄弱诊断</h1><p>正在加载全站 9 学科济南真题索引…</p></div></div><div class="x-load"><i></i></div>`;
      try { itemsCache = await window.QCZujuan.getItems(); } catch {
        el.innerHTML = `<div class="page-t"><h1>飞速进步 · 智能提分与薄弱诊断</h1></div><div class="empty"><h3>真题索引没有加载出来</h3><p>请检查网络连接后重试。</p><button type="button" class="btn btn-primary" onclick="location.reload()">重新加载</button></div>`;
        return;
      }
    }
    if (S.diagGrade && !itemsCache.some((x) => x.subject === S.diagSubject && x.grade === S.diagGrade)) S.diagGrade = "";
    if (S.hotGrade && !itemsCache.some((x) => x.subject === S.hotSub && x.grade === S.hotGrade)) S.hotGrade = "";
    if (rootEl !== el) return;
    renderAll();
    document.title = "飞速进步 - 泉城题库";
  }

  bindEvents();
  window.QCStudy = { render, renderHomeStrip, renderMeSummary, computeCheckinStats, computeCountdown, launchDaily };
})();
