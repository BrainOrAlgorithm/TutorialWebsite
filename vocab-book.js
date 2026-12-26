/**
 * 泉城题库 · 科学抗遗忘单词本引擎
 * 1) 艾宾浩斯 6 阶抗遗忘记忆曲线（新词 → 12h → 1天 → 3天 → 7天 → 15天 → 永久掌握），每词独立记忆能量条
 * 2) 5 大科学记词模式：智能抗遗忘闯关（按阶梯自适应切换题型 + 错词当轮回炉）、听音闪卡速记、四选一急速测验、语境拼写默写（逐字母红绿纠错）、随身磨耳朵自动连播
 * 3) 词法与真题用法拆解：直连全站 9,723 条济南真题词库，自动提取真实高频搭配、同族派生词、词根词缀提示与个人助记笔记
 * 4) 支持做题页一键「+」与划词收藏、手动联想加词、一键导入济南高频核心词包，以及完整版/默写版 Word 导出
 * 所有数据存于本地浏览器 localStorage（与「我的 → 导出备份」无缝兼容），零后端依赖。
 */
(function () {
  "use strict";

  const STORE_KEY = "quancheng_vocab_v1";
  const DEFAULT_BOOK = { id: "default", name: "我的单词本" };
  const PRESET_NAMES = ["七年级单词本", "八年级单词本", "九年级单词本", "中考核心词", "阅读生词", "作文好词好句"];

  // 6 阶艾宾浩斯抗遗忘间隔（小时）：0=待首学, 1=12h, 2=1d, 3=3d, 4=7d, 5=15d, 6=永久毕业
  const SRS_HOURS = [0, 12, 24, 72, 168, 360, 720];
  const STAGE_NAMES = ["待首学", "初识 · 12h复查", "巩固 · 1天复查", "强化 · 3天复查", "牢记 · 7天复查", "稳固 · 15天复查", "永久掌握"];

  // 纯矢量图标（零系统 Emoji）
  const ICO = {
    spark: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2.5L4.5 13.5h6.5L10 21.5 19.5 10.5H13z"/></svg>',
    card: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M3.5 10h17"/></svg>',
    quiz: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.3 9.4a2.8 2.8 0 0 1 5.3.9c0 1.8-2.6 2.2-2.6 3.9"/><circle cx="12" cy="17.2" r=".7" fill="currentColor"/></svg>',
    spell: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
    ear: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="6.5" rx="1.8"/><rect x="17" y="13" width="4" height="6.5" rx="1.8"/></svg>',
    sound: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    pack: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7.5L12 3l8 4.5v9L12 21l-8-4.5z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>',
    note: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M7 5.5v13l11-6.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
    trace: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6"/><path d="M10 14L20 4"/><path d="M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5"/></svg>'
  };

  // 济南中考精选核心词包（供一键导入体验科学抗遗忘记词）
  const CORE_PACKS = {
    polysemy: {
      name: "济南中考熟词生义 20 词",
      desc: "阅读理解与完形最易失分的「熟词新义」高频陷阱",
      words: [
        { w: "address", pos: "v.", zh: "解决；处理；发表演说（熟义：地址）", ex: { en: "We must take action to address the air pollution problem.", zh: "我们必须采取行动解决空气污染问题。" } },
        { w: "stand", pos: "v.", zh: "忍受；承受；经得起（熟义：站立）", ex: { en: "I can't stand waiting in such a long line.", zh: "我无法忍受排这么长的队。" } },
        { w: "novel", pos: "adj.", zh: "新颖的；新奇的（熟义：小说）", ex: { en: "The student came up with a novel way to recycle rainwater.", zh: "这名学生想出了一个回收雨水的新颖办法。" } },
        { w: "still", pos: "adj.", zh: "静止的；不动的；平静的（熟义：仍然）", ex: { en: "Please keep still while I take a photo of you.", zh: "我给你拍照时请保持不动。" } },
        { w: "develop", pos: "v.", zh: "养成（习惯）；患（病）；冲洗胶卷（熟义：发展）", ex: { en: "It is important for teenagers to develop good reading habits.", zh: "青少年养成良好的阅读习惯非常重要。" } },
        { w: "cover", pos: "v.", zh: "报道；行走（一段路程）；足以支付（熟义：覆盖）", ex: { en: "The reporters were sent to cover the international sports meeting.", zh: "记者们被派去报道这场国际运动会。" } },
        { w: "present", pos: "v.", zh: "呈现；颁发；展示（熟义：礼物/现在）", ex: { en: "The headmaster will present the prizes to the winners tomorrow.", zh: "校长明天将为获奖者颁发奖品。" } },
        { w: "spare", pos: "v.", zh: "抽出（时间）；省出；免去（熟义：空闲的）", ex: { en: "Could you spare five minutes to check my English composition?", zh: "你能抽出五分钟帮我检查一下英语作文吗？" } },
        { w: "treat", pos: "v.", zh: "款待；治疗；把……看作（熟义：对待）", ex: { en: "My uncle treated us to a big dinner after the exam.", zh: "考完试后我叔叔请我们吃了一顿大餐。" } },
        { w: "run", pos: "v.", zh: "经营；管理；运转；流淌（熟义：跑步）", ex: { en: "Her grandparents have run a small bookstore for twenty years.", zh: "她的祖父母经营一家小书店已经二十年了。" } },
        { w: "raise", pos: "v.", zh: "筹集；抚养；提出（问题）（熟义：举起）", ex: { en: "Our class held a charity sale to raise money for rural schools.", zh: "我们班举办了义卖活动，为乡村学校筹款。" } },
        { w: "course", pos: "n.", zh: "进程；航线；一道菜（熟义：课程）", ex: { en: "The main course was roast duck served with fresh vegetables.", zh: "主菜是配着新鲜蔬菜的烤鸭。" } },
        { w: "save", pos: "v.", zh: "节省；储蓄；免去（麻烦）（熟义：拯救）", ex: { en: "Booking tickets online can save you a lot of time.", zh: "网上订票能为你节省大量时间。" } },
        { w: "fine", pos: "v.", zh: "对……处以罚款（熟义：好的/晴朗的）", ex: { en: "Drivers who break traffic rules will be fined heavily.", zh: "违反交通规则的司机将被处以重罚。" } },
        { w: "fair", pos: "n.", zh: "集市；展销会；游乐场（熟义：公平的）", ex: { en: "Thousands of visitors came to the science fair in Jinan.", zh: "数千名参观者来到了济南科技展。" } },
        { w: "match", pos: "v.", zh: "相配；匹敌；比得上（熟义：比赛/火柴）", ex: { en: "The blue scarf matches your white coat very well.", zh: "这条蓝色围巾和你的白外套非常相配。" } },
        { w: "note", pos: "v.", zh: "注意到；特别指出（熟义：笔记/纸币）", ex: { en: "The scientist noted that small daily steps lead to big changes.", zh: "这位科学家指出，每天一小步会带来巨大的改变。" } },
        { w: "mean", pos: "adj.", zh: "吝啬的；刻薄的（熟义：意思是）", ex: { en: "It is mean to laugh at classmates when they make mistakes.", zh: "嘲笑犯错的同学是很刻薄的。" } },
        { w: "free", pos: "v.", zh: "释放；使摆脱（熟义：自由的/免费的）", ex: { en: "Volunteers worked together to free the trapped bird.", zh: "志愿者们齐心协力放飞了那只被困的小鸟。" } },
        { w: "drop", pos: "v.", zh: "放弃；顺便拜访；下降（熟义：掉落）", ex: { en: "The temperature will drop below zero tonight.", zh: "今晚气温将降到零度以下。" } }
      ]
    },
    core: {
      name: "济南阅读完形高频 20 词",
      desc: "历年济南各区期中、期末、一二模与中考高频实词",
      words: [
        { w: "achieve", pos: "v.", zh: "实现；达到；取得（成就）", ex: { en: "With steady effort, you will achieve your goal.", zh: "凭借持续努力，你一定会实现目标。" } },
        { w: "encourage", pos: "v.", zh: "鼓励；激励", ex: { en: "Teachers always encourage us to ask questions in class.", zh: "老师们总是鼓励我们在课堂上提问。" } },
        { w: "challenge", pos: "n.", zh: "挑战；艰巨任务", ex: { en: "Every challenge is a chance to become stronger.", zh: "每一次挑战都是变得更强的机会。" } },
        { w: "experience", pos: "n.", zh: "经历（可数）；经验（不可数）", ex: { en: "Volunteering at the museum was an unforgettable experience.", zh: "在博物馆做志愿者是一次难忘的经历。" } },
        { w: "influence", pos: "v.", zh: "影响；对……起作用", ex: { en: "Good friends can positively influence our daily habits.", zh: "好朋友能对我们的日常习惯产生积极影响。" } },
        { w: "patient", pos: "adj.", zh: "有耐心的；n. 病人", ex: { en: "Be patient with yourself when learning a new skill.", zh: "学习新技能时要对自己有耐心。" } },
        { w: "discover", pos: "v.", zh: "发现；发觉", ex: { en: "Reading helps us discover a wider world beyond textbooks.", zh: "阅读帮助我们发现课本之外更广阔的世界。" } },
        { w: "confident", pos: "adj.", zh: "自信的；有把握的", ex: { en: "Practicing aloud made her more confident before the speech.", zh: "大声练习让她在演讲前更加自信。" } },
        { w: "valuable", pos: "adj.", zh: "有价值的；宝贵的", ex: { en: "Thank you for giving me such valuable advice.", zh: "谢谢你给我如此宝贵的建议。" } },
        { w: "creative", pos: "adj.", zh: "有创造力的；创新的", ex: { en: "The art club invites students to share creative works.", zh: "美术社团邀请同学们分享创意作品。" } },
        { w: "improve", pos: "v.", zh: "提高；改善；改进", ex: { en: "Reviewing mistakes regularly helps improve exam scores.", zh: "定期复盘错题有助于提高考试成绩。" } },
        { w: "protect", pos: "v.", zh: "保护；防护", ex: { en: "Everyone plays a role in protecting the environment.", zh: "每个人在保护环境中都扮演着重要角色。" } },
        { w: "manage", pos: "v.", zh: "设法做到；管理", ex: { en: "He managed to finish the math project ahead of time.", zh: "他设法提前完成了数学项目。" } },
        { w: "support", pos: "v.", zh: "支持；鼓励；支撑", ex: { en: "My family always support my dream of becoming an engineer.", zh: "我的家人一直支持我成为工程师的梦想。" } },
        { w: "respect", pos: "v.", zh: "尊重；敬重", ex: { en: "We should respect different cultures and traditions.", zh: "我们应当尊重不同的文化与传统。" } },
        { w: "spread", pos: "v.", zh: "传播；展开；蔓延", ex: { en: "Young people use short videos to spread traditional Chinese culture.", zh: "年轻人用短视频传播中华传统文化。" } },
        { w: "avoid", pos: "v.", zh: "避免；避开（后接 doing）", ex: { en: "Read the questions carefully to avoid careless mistakes.", zh: "仔细读题以避免粗心犯错。" } },
        { w: "provide", pos: "v.", zh: "提供；供应", ex: { en: "The school library provides quiet spaces for self-study.", zh: "学校图书馆为自习提供了安静的空间。" } },
        { w: "depend", pos: "v.", zh: "依靠；取决于（depend on）", ex: { en: "Whether we go for a picnic depends on the weather.", zh: "我们是否去野餐取决于天气。" } },
        { w: "effort", pos: "n.", zh: "努力；尽力（make an effort）", ex: { en: "No matter how hard it looks, every effort counts.", zh: "无论看起来多难，每一份努力都算数。" } }
      ]
    },
    phrases: {
      name: "济南作文与情景运用短语 20 组",
      desc: "看图写话、阅读填空与书面表达高分必背核心短语",
      words: [
        { w: "make a difference", pos: "phr.", zh: "产生影响；起重要作用", ex: { en: "Small acts of kindness can make a big difference.", zh: "小小的善举能带来巨大的改变。" } },
        { w: "pay attention to", pos: "phr.", zh: "注意；关注（后接名词/doing）", ex: { en: "Please pay attention to the spelling of key words.", zh: "请注意关键词的拼写。" } },
        { w: "look forward to", pos: "phr.", zh: "期待；盼望（后接名词/doing）", ex: { en: "I am looking forward to hearing from you soon.", zh: "我期待尽快收到你的来信。" } },
        { w: "take pride in", pos: "phr.", zh: "为……感到自豪（= be proud of）", ex: { en: "We all take pride in the rapid development of Jinan.", zh: "我们都为济南的快速发展感到自豪。" } },
        { w: "give up", pos: "phr.", zh: "放弃（后接 doing）", ex: { en: "Never give up trying even when you face difficulties.", zh: "即使面对困难也绝不要放弃尝试。" } },
        { w: "in addition", pos: "phr.", zh: "此外；另外（作文高分衔接词）", ex: { en: "In addition, taking regular exercise keeps our mind sharp.", zh: "此外，规律锻炼能让我们的头脑保持敏锐。" } },
        { w: "as a result", pos: "phr.", zh: "因此；结果", ex: { en: "He reviewed his notes every night; as a result, he passed easily.", zh: "他每晚复习笔记，因此轻松通过了考试。" } },
        { w: "deal with", pos: "phr.", zh: "处理；应对（与 how 连用）", ex: { en: "Learning how to deal with stress is an important life skill.", zh: "学会如何应对压力是一项重要的人生技能。" } },
        { w: "play a role in", pos: "phr.", zh: "在……中发挥作用", ex: { en: "Technology plays an important role in modern education.", zh: "科技在现代教育中发挥着重要作用。" } },
        { w: "come up with", pos: "phr.", zh: "想出；提出（主意/计划）", ex: { en: "Our group came up with a clever plan for the science project.", zh: "我们小组为科学项目想出了一个巧妙的方案。" } },
        { w: "take part in", pos: "phr.", zh: "参加（活动/比赛）", ex: { en: "More than two hundred students took part in the marathon.", zh: "超过两百名学生参加了这场马拉松比赛。" } },
        { w: "get along with", pos: "phr.", zh: "与……和睦相处", ex: { en: "Honesty helps us get along well with our classmates.", zh: "诚实帮助我们与同学和睦相处。" } },
        { w: "in order to", pos: "phr.", zh: "为了（后接动词原形）", ex: { en: "She got up early in order to catch the first bus.", zh: "为了赶上头班公交车，她起得很早。" } },
        { w: "be used to", pos: "phr.", zh: "习惯于（后接名词/doing）", ex: { en: "I am used to reviewing new words for ten minutes every morning.", zh: "我习惯每天早上花十分钟复习生词。" } },
        { w: "set up", pos: "phr.", zh: "建立；创办；设立", ex: { en: "The community set up a reading corner for children.", zh: "社区为孩子们设立了一个阅读角。" } },
        { w: "turn out", pos: "phr.", zh: "结果是；原来是", ex: { en: "The rainy morning turned out to be a sunny afternoon.", zh: "下雨的早晨到了下午竟然放晴了。" } },
        { w: "be responsible for", pos: "phr.", zh: "对……负责", ex: { en: "Every student should be responsible for keeping the classroom clean.", zh: "每位同学都应为保持教室整洁负责。" } },
        { w: "instead of", pos: "phr.", zh: "代替；而不是（后接名词/doing）", ex: { en: "Let's ride bikes to the park instead of taking a car.", zh: "我们骑自行车去公园吧，别坐汽车了。" } },
        { w: "cheer up", pos: "phr.", zh: "使振作起来；高兴起来", ex: { en: "Her warm smile cheered me up immediately.", zh: "她温暖的微笑立刻让我振作了起来。" } },
        { w: "stick to", pos: "phr.", zh: "坚持（计划/习惯，后接名词/doing）", ex: { en: "If you stick to practicing daily, your English will soar.", zh: "如果你坚持每天练习，你的英语水平一定会突飞猛进。" } }
      ]
    }
  };

  // ==================== 存储与记忆模型迁移 ====================
  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function normalizeEntry(e) {
    if (!e || typeof e !== "object") return e;
    if (!Array.isArray(e.examples)) e.examples = [];
    if (typeof e.stage !== "number" || Number.isNaN(e.stage)) {
      e.stage = e.status === "known" ? 6 : (Number(e.right) > 0 ? Math.min(3, Number(e.right)) : 0);
    }
    e.stage = Math.max(0, Math.min(6, Math.round(e.stage)));
    if (e.stage >= 6) e.status = "known";
    else if (e.status === "known") { e.stage = 6; }
    if (typeof e.nextReviewAt !== "number") {
      if (e.stage >= 6) e.nextReviewAt = 0;
      else if (e.stage === 0) e.nextReviewAt = Number(e.addedAt) || Date.now();
      else e.nextReviewAt = (Number(e.lastReview) || Number(e.addedAt) || Date.now()) + SRS_HOURS[e.stage] * 3600e3;
    }
    if (typeof e.lapses !== "number") e.lapses = Number(e.wrong) || 0;
    if (typeof e.note !== "string") e.note = "";
    return e;
  }

  function loadStore() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch (e) { s = null; }
    if (!s || typeof s !== "object") s = {};
    if (!Array.isArray(s.books) || !s.books.length) s.books = [{ ...DEFAULT_BOOK, createdAt: Date.now() }];
    if (!Array.isArray(s.entries)) s.entries = [];
    s.entries.forEach(normalizeEntry);
    if (!s.lastBook || !s.books.some((b) => b.id === s.lastBook)) s.lastBook = s.books[0].id;
    if (!s.stats || typeof s.stats !== "object") s.stats = { todayKey: todayStr(), todayCount: 0, goal: 20, totalReviews: 0, streak: 0, lastActiveDay: "" };
    if (s.stats.todayKey !== todayStr()) { s.stats.todayKey = todayStr(); s.stats.todayCount = 0; }
    if (!s.prefs || typeof s.prefs !== "object") s.prefs = { autoSpeak: true, listenLoop: 2, listenRate: 0.9 };
    return s;
  }
  let store = loadStore();
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { toast("浏览器存储空间不足，单词本未能保存"); }
    updateBadges();
  }
  window.addEventListener("storage", (e) => {
    if (e.key === STORE_KEY) { store = loadStore(); updateBadges(); if (isViewVisible()) render(); }
  });

  function bumpReviewStat() {
    const tk = todayStr();
    if (store.stats.todayKey !== tk) { store.stats.todayKey = tk; store.stats.todayCount = 0; }
    store.stats.todayCount = (store.stats.todayCount || 0) + 1;
    store.stats.totalReviews = (store.stats.totalReviews || 0) + 1;
    if (store.stats.lastActiveDay !== tk) {
      const y = new Date(); y.setDate(y.getDate() - 1);
      const yk = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, "0")}-${String(y.getDate()).padStart(2, "0")}`;
      store.stats.streak = store.stats.lastActiveDay === yk ? (store.stats.streak || 0) + 1 : 1;
      store.stats.lastActiveDay = tk;
    }
  }

  const ui = { bookId: "all", filter: "all", search: "", sort: "due", addOpen: false, packsOpen: false, exportOpen: false, addQ: "", addPos: "", addZh: "", addEx: "", addPicked: false };

  // ==================== 记忆状态判断 ====================
  function isDue(e) {
    if (!e || e.stage >= 6 || e.status === "known") return false;
    return Date.now() >= (e.nextReviewAt || 0);
  }
  function isNew(e) { return !e.stage && e.status !== "known"; }
  function dueLabel(e) {
    if (e.stage >= 6 || e.status === "known") return { cls: "is-ok", text: "永久掌握 · 已毕业" };
    if (e.stage === 0) return { cls: "is-new", text: "待首学 · 第 0/6 阶" };
    const diffH = (e.nextReviewAt - Date.now()) / 3600e3;
    if (diffH <= 0) return { cls: "is-due", text: `今日到期必复 · 第 ${e.stage}/6 阶` };
    if (diffH < 24) return { cls: "is-wait", text: `${Math.max(1, Math.ceil(diffH))} 小时后复查 · 第 ${e.stage}/6 阶` };
    return { cls: "is-wait", text: `${Math.ceil(diffH / 24)} 天后复查 · 第 ${e.stage}/6 阶` };
  }
  function stageBarsHTML(stage) {
    const s = Math.max(0, Math.min(6, Number(stage) || 0));
    let h = `<span class="vb-bars" title="记忆强度：第 ${s}/6 阶（${STAGE_NAMES[s]}）" aria-label="记忆强度第 ${s} 阶">`;
    for (let i = 1; i <= 6; i++) h += `<i class="${i <= s ? (s >= 6 ? "is-ok" : "is-on") : ""}"></i>`;
    return h + "</span>";
  }

  // ==================== 工具 ====================
  function esc(str) {
    return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function normKey(w) {
    return String(w || "").toLowerCase().replace(/[’‘ʼ]/g, "'").replace(/\s+/g, " ").replace(/^[\s"'(]+|[\s"'.,!?;:)]+$/g, "").trim();
  }
  function uid() { return "v" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function bridge() { return window.QuanchengBridge || null; }
  function toast(msg) { window.QCUI.toast(msg); }
  function bookById(id) { return store.books.find((b) => b.id === id) || null; }
  function papers() { return window.JINAN_PAPERS || []; }
  function paperById(id) { return papers().find((p) => p.id === id) || null; }
  function shortSecTitle(t) {
    return String(t || "").replace(/（[^）]*）/g, "").replace(/\([^)]*\)/g, "").replace(/\s*·\s*$/, "").trim();
  }
  function cleanEn(en) {
    return String(en || "").replace(/\[\[\d+\|([^\]]+?)\]\]/g, "$1").replace(/<\/?u>/gi, "").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
  }

  const STOP = new Set(["be", "do", "sth", "sb", "one's", "oneself", "the", "a", "an", "to", "of", "in", "on", "at", "for", "with", "and", "or", "sth.", "sb."]);
  const noLead = (x) => String(x || "").replace(/^\s*(?:[•·●▪]\s*|\d{1,2}\s*[.．、]\s*(?=[A-Za-z"“\u4e00-\u9fff]))/, "");
  function highlight(sentence, w) {
    sentence = String(sentence || "").replace(/'/g, "’");
    const text = esc(sentence);
    const word = String(w || "").trim();
    if (!word) return text;
    const exact = new RegExp("(^|[^A-Za-z])(" + word.replace(/'/g, "’").replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![A-Za-z])", "i");
    if (exact.test(sentence)) return text.replace(exact, "$1<mark>$2</mark>");
    const src = String(sentence || "");
    const S = []; const reTok = /[A-Za-z][A-Za-z'’-]*/g; let mt;
    while ((mt = reTok.exec(src))) S.push({ t: mt[0].toLowerCase().replace(/’/g, "'"), s: mt.index, e: mt.index + mt[0].length });
    const P = word.toLowerCase().split(/\s+/).map((t) => t.replace(/[^a-z'-]/g, "")).filter(Boolean);
    const HOLE = /^(sb|sth|somebody|something|one's|oneself|doing|do)$/;
    const tokMatch = (tok, p) => tok === p || lemmas(tok).includes(p) || (p.length > 4 && tok.startsWith(p.slice(0, -1)));
    for (let i = 0; P.length && i < S.length; i++) {
      if (HOLE.test(P[0]) || !tokMatch(S[i].t, P[0])) continue;
      let j = i, ok = true;
      for (let k = 1; k < P.length && ok; k++) {
        if (HOLE.test(P[k])) continue;
        let found = -1;
        for (let n = j + 1; n <= Math.min(S.length - 1, j + 3); n++) if (tokMatch(S[n].t, P[k])) { found = n; break; }
        if (found < 0) ok = false; else j = found;
      }
      if (ok) return esc(src.slice(0, S[i].s)) + "<mark>" + esc(src.slice(S[i].s, S[j].e)) + "</mark>" + esc(src.slice(S[j].e));
    }
    const toks = word.split(/\s+/).map((t) => t.replace(/[^A-Za-z'-]/g, "")).filter((t) => t.length > 1 && !STOP.has(t.toLowerCase()));
    let out = text;
    toks.forEach((t) => {
      const stem = t.length > 4 ? t.slice(0, t.length - (/(e|y)$/i.test(t) ? 1 : 0)) : t;
      const re = new RegExp("(^|[^A-Za-z>])(" + stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[A-Za-z]*)", "i");
      out = out.replace(re, "$1<mark>$2</mark>");
    });
    return out;
  }

  function blankSentence(sentence, w) {
    const h = highlight(noLead(sentence), w);
    if (h.includes("<mark>")) return h.replace(/<mark>[\s\S]*?<\/mark>/g, '<span class="vb-sp-blank">________</span>');
    return esc(noLead(sentence));
  }

  function highlightZh(zh, mean) {
    const f = window.QCEn ? window.QCEn.zhOf(mean, String(zh || "")) : "", k = f ? zh.indexOf(f) : -1;
    return k < 0 ? esc(zh) : `${esc(zh.slice(0, k))}<mark>${esc(f)}</mark>${esc(zh.slice(k + f.length))}`;
  }
  const matched = (en, w) => [...highlight(en, w).matchAll(/<mark>(.*?)<\/mark>/g)].map((m) => m[1].replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&"));

  // ==================== 词典（9,723 条济南真题词汇）& 真题原卷溯源索引（168 套英语真题） ====================
  let dict = null;
  let dictArr = null;
  let dictJob = null;
  let srcJob = null;
  const insightCache = new Map();
  const provCache = new Map();

  function ensureDict() {
    return dictJob || (dictJob = new Promise((ok) => {
      if (window.QC_DICT) {
        buildDictIndex();
        ok();
        return;
      }
      const sc = document.createElement("script");
      sc.src = "data/dict.js?v=" + ((window.QC_INDEX || {}).built || "1");
      sc.onload = () => { buildDictIndex(); ok(); };
      sc.onerror = () => { dictJob = null; ok(); };
      document.head.appendChild(sc);
    }));
  }
  function ensureSources() {
    return srcJob || (srcJob = new Promise((ok) => {
      if (window.QC_WORD_SOURCES) { ok(); return; }
      const sc = document.createElement("script");
      sc.src = "data/word-sources.js?v=10";
      sc.onload = () => { provCache.clear(); ok(); };
      sc.onerror = () => { srcJob = null; ok(); };
      document.head.appendChild(sc);
    }));
  }

  // 解析单条真题溯源列表：优先展示用户「收藏原卷」，自动补足全站 168 套济南英语真题出处（最多 3 套）
  function getProvenanceList(entry) {
    if (!entry) return [];
    const out = [];
    const seenPid = new Set();
    (entry.examples || []).forEach((x) => {
      if (!x || !x.paperId) return;
      const p = paperById(x.paperId);
      if (!p) return;
      const key = `${p.id}|${x.secId || ""}`;
      if (seenPid.has(key)) return;
      seenPid.add(key);
      out.push({
        paperId: p.id,
        paperTitle: x.paperTitle || p.shortTitle || p.title,
        secId: x.secId || "",
        secTitle: x.secTitle || "",
        en: x.en || "",
        zh: x.zh || "",
        q: x.q || "",
        mine: true
      });
    });

    const ws = window.QC_WORD_SOURCES;
    if (ws && ws.m && ws.t && out.length < 3) {
      let cached = provCache.get(entry.key);
      if (!cached) {
        cached = [];
        const keys = lemmas(entry.w);
        const usedIdx = new Set();
        for (const k of keys) {
          const arr = ws.m[k];
          if (!arr) continue;
          for (const si of arr) {
            if (usedIdx.has(si)) continue;
            usedIdx.add(si);
            const rec = ws.t[si];
            if (!rec) continue;
            const pid = ws.p[rec[0]];
            const p = paperById(pid);
            if (!p) continue;
            cached.push({
              paperId: pid,
              paperTitle: p.shortTitle || p.title,
              secId: rec[1] || "",
              secTitle: ws.s[rec[2]] || "",
              en: rec[3] || "",
              zh: rec[4] || "",
              q: "",
              mine: false
            });
            if (cached.length >= 4) break;
          }
          if (cached.length >= 4) break;
        }
        provCache.set(entry.key, cached);
      }
      for (const item of cached) {
        if (out.length >= 3) break;
        if (out.some((u) => u.paperId === item.paperId)) continue;
        out.push(item);
      }
    }
    return out;
  }

  function resolveRealPaperSource(paper, sec, qNum) {
    if (!paper) return null;
    if (!paper.virtual && paperById(paper.id)) {
      return { paperId: paper.id, paperTitle: paper.shortTitle || paper.title, secId: (sec && sec.id) || "", secTitle: shortSecTitle(sec && sec.title), q: qNum || "" };
    }
    if (sec && sec.fromPaper && paperById(sec.fromPaper.paperId)) {
      const fp = sec.fromPaper;
      const qHit = qNum ? (sec.questions || []).find((q) => String(q.num) === String(qNum) && q.from) : null;
      return { paperId: fp.paperId, paperTitle: fp.title, secId: fp.secId, secTitle: shortSecTitle(fp.secTitle), q: qHit ? String(qHit.from.num || "") : "" };
    }
    const qHit = (sec && sec.questions || []).find((q) => (qNum ? String(q.num) === String(qNum) : true) && q.from && paperById(q.from.paperId));
    if (qHit && qHit.from) {
      return { paperId: qHit.from.paperId, paperTitle: qHit.from.title, secId: qHit.from.secId, secTitle: shortSecTitle(qHit.from.secTitle), q: String(qHit.from.num || "") };
    }
    return { paperId: "", paperTitle: paper.shortTitle || paper.title, secId: (sec && sec.id) || "", secTitle: shortSecTitle(sec && sec.title), q: qNum || "" };
  }
  function buildDictIndex() {
    if (dict) return;
    dict = new Map();
    dictArr = [];
    Object.entries(window.QC_DICT || {}).forEach(([k, v]) => {
      const obj = { k, w: v[0] || k, pos: v[1] || "", zh: v[2] || "" };
      dict.set(k, obj);
      if (obj.zh && /^[a-zA-Z]/.test(obj.w) && !/\.\.\.|…/.test(obj.w)) dictArr.push(obj);
    });
  }

  const IRREG = { went: "go", gone: "go", fell: "fall", fallen: "fall", took: "take", taken: "take", made: "make", gave: "give", given: "give", saw: "see", seen: "see", ate: "eat", eaten: "eat", got: "get", came: "come", ran: "run", sat: "sit", stood: "stand", told: "tell", said: "say", found: "find", felt: "feel", kept: "keep", left: "leave", lost: "lose", met: "meet", paid: "pay", sent: "send", spent: "spend", thought: "think", taught: "teach", brought: "bring", bought: "buy", caught: "catch", built: "build", held: "hold", heard: "hear", knew: "know", known: "know", wrote: "write", written: "write", began: "begin", begun: "begin", broke: "break", broken: "break", chose: "choose", chosen: "choose", drove: "drive", flew: "fly", grew: "grow", hid: "hide", led: "lead", meant: "mean", rode: "ride", rose: "rise", sang: "sing", slept: "sleep", spoke: "speak", stole: "steal", swam: "swim", threw: "throw", understood: "understand", woke: "wake", won: "win", wore: "wear", better: "good", best: "good", worse: "bad", worst: "bad", children: "child", men: "man", women: "woman", feet: "foot", teeth: "tooth", mice: "mouse", was: "be", were: "be", is: "be", are: "be", been: "be", did: "do", does: "do", done: "do", had: "have", has: "have" };
  const IRREG_FORMS = {
    go: "go → went → gone", fall: "fall → fell → fallen", take: "take → took → taken", make: "make → made → made",
    give: "give → gave → given", see: "see → saw → seen", eat: "eat → ate → eaten", get: "get → got → got",
    come: "come → came → come", run: "run → ran → run", stand: "stand → stood → stood", tell: "tell → told → told",
    find: "find → found → found", feel: "feel → felt → felt", keep: "keep → kept → kept", leave: "leave → left → left",
    lose: "lose → lost → lost", meet: "meet → met → met", pay: "pay → paid → paid", send: "send → sent → sent",
    spend: "spend → spent → spent", think: "think → thought → thought", teach: "teach → taught → taught",
    bring: "bring → brought → brought", buy: "buy → bought → bought", catch: "catch → caught → caught",
    build: "build → built → built", hold: "hold → held → held", hear: "hear → heard → heard",
    know: "know → knew → known", write: "write → wrote → written", begin: "begin → began → begun",
    break: "break → broke → broken", choose: "choose → chose → chosen", drive: "drive → drove → driven",
    fly: "fly → flew → flown", grow: "grow → grew → grown", hide: "hide → hid → hidden", lead: "lead → led → led",
    mean: "mean → meant → meant", rise: "rise → rose → risen", speak: "speak → spoke → spoken",
    spread: "spread → spread → spread", throw: "throw → threw → thrown", understand: "understand → understood → understood",
    win: "win → won → won", wear: "wear → wore → worn", deal: "deal → dealt → dealt", stick: "stick → stuck → stuck"
  };

  function lemmas(w) {
    const k = normKey(w);
    const out = [k];
    if (IRREG[k]) out.push(IRREG[k]);
    if (/ies$/.test(k)) out.push(k.slice(0, -3) + "y");
    if (/ied$/.test(k)) out.push(k.slice(0, -3) + "y");
    if (/es$/.test(k)) out.push(k.slice(0, -2));
    if (/s$/.test(k)) out.push(k.slice(0, -1));
    if (/ed$/.test(k)) { out.push(k.slice(0, -2)); out.push(k.slice(0, -1)); if (/(.)\1ed$/.test(k)) out.push(k.slice(0, -3)); }
    if (/ing$/.test(k)) { out.push(k.slice(0, -3)); out.push(k.slice(0, -3) + "e"); if (/(.)\1ing$/.test(k)) out.push(k.slice(0, -4)); }
    if (/er$/.test(k)) out.push(k.slice(0, -2));
    if (/est$/.test(k)) out.push(k.slice(0, -3));
    if (/ly$/.test(k)) out.push(k.slice(0, -2));
    return Array.from(new Set(out.filter(Boolean)));
  }
  function lookup(w) {
    if (!dict) return null;
    for (const k of lemmas(w)) { const hit = dict.get(k); if (hit) return hit; }
    return null;
  }

  // 智能拆解：从 9,723 条济南真题词库实时提取真实高频搭配、同族词与词缀规律
  function getWordInsights(w) {
    const k = normKey(w);
    if (!k) return { phrases: [], family: [], morph: [] };
    if (insightCache.has(k)) return insightCache.get(k);
    const morph = [];
    const base = lemmas(k).find((x) => IRREG_FORMS[x]) || k;
    if (IRREG_FORMS[base]) morph.push(`不规则变化：${IRREG_FORMS[base]}`);

    const single = !k.includes(" ") && /^[a-z]+$/.test(k);
    if (single && k.length >= 5) {
      const PRE = [["un", "表否定“不/相反”"], ["dis", "表否定/分离"], ["im", "表否定“不”"], ["re", "表“再/重新”"], ["pre", "表“预先/在……前”"], ["mis", "表“错误地”"], ["inter", "表“在……之间/相互”"], ["over", "表“过度/在……上”"]];
      const SUF = [["tion", "名词后缀"], ["sion", "名词后缀"], ["ment", "名词后缀（动作/结果）"], ["ness", "名词后缀（性质/状态）"], ["ity", "名词后缀（抽象性质）"], ["able", "形容词后缀“可……的”"], ["ible", "形容词后缀“可……的”"], ["ful", "形容词后缀“充满……的”"], ["less", "形容词后缀“无……的”"], ["ous", "形容词后缀“具有……的”"], ["ive", "形容词后缀“有……倾向的”"], ["ly", "副词后缀“……地”"]];
      for (const [p, tip] of PRE) {
        if (k.startsWith(p) && k.length - p.length >= 3 && dict && dict.has(k.slice(p.length))) {
          morph.push(`前缀 ${p}-（${tip}）+ ${k.slice(p.length)}`);
          break;
        }
      }
      for (const [s, tip] of SUF) {
        if (k.endsWith(s) && k.length - s.length >= 3) {
          morph.push(`后缀 -${s}（${tip}）`);
          break;
        }
      }
    }

    const phrases = [];
    const family = [];
    const seenPhraseSig = new Set();
    if (dictArr && dictArr.length) {
      const core = single ? k : (k.split(" ").find((t) => t.length >= 4 && !STOP.has(t)) || "");
      if (core && core.length >= 3) {
        const reWhole = new RegExp(`(^|\\s)${core.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\s|$)`);
        const stem = core.length >= 5 ? core.replace(/(e|y|ing|ed|ly|tion|ment|ness|ful|less|able|ous|ive)$/, "") : core;
        for (let i = 0; i < dictArr.length; i++) {
          const it = dictArr[i];
          if (it.k === k) continue;
          if (it.k.includes(" ")) {
            if (phrases.length < 4 && reWhole.test(it.k) && it.k.length <= 32) {
              const normP = it.k.replace(/\./g, "").replace(/\b(sb|sth|somebody|something|one's|oneself)\b/g, "").replace(/\s+/g, " ").trim();
              const zhCore = it.zh.split(/[；;（(]/)[0].trim();
              const sig = `${normP}|${zhCore}`;
              if (!seenPhraseSig.has(sig) && !seenPhraseSig.has(`zh:${zhCore}`)) {
                seenPhraseSig.add(sig);
                seenPhraseSig.add(`zh:${zhCore}`);
                phrases.push(it);
              }
            }
          } else if (single && stem.length >= 4 && family.length < 4 && it.k.startsWith(stem) && Math.abs(it.k.length - core.length) <= 6) {
            family.push(it);
          }
          if (phrases.length >= 4 && (!single || family.length >= 4)) break;
        }
      }
    }
    const res = { phrases, family, morph };
    if (dictArr && dictArr.length) insightCache.set(k, res);
    return res;
  }

  function findExample(paperId, secId, w, hint) {
    const p = paperById(paperId);
    const sec = p && (p.sections || []).find((s) => s.id === secId);
    const items = (sec && Array.isArray(sec.translation)) ? sec.translation : [];
    const keys = lemmas(w);
    const hintN = normKey(hint || "");
    if (hintN) {
      const byHint = items.find((it) => normKey(cleanEn(it.en)).includes(hintN.slice(0, 50)));
      if (byHint) return byHint;
    }
    const k0 = normKey(w);
    let hit = items.find((it) => (it.words || []).some((x) => keys.includes(normKey(x.w))));
    if (hit) return hit;
    hit = items.find((it) => normKey(cleanEn(it.en)).includes(k0));
    if (hit) return hit;
    const first = k0.split(" ").find((t) => t.length > 2 && !STOP.has(t)) || k0;
    return items.find((it) => new RegExp("(^|[^a-z])" + first.replace(/[^a-z'-]/g, "").slice(0, Math.max(3, first.length - 2)), "i").test(cleanEn(it.en))) || null;
  }

  // ==================== 数据操作 ====================
  function entriesOf(bookId) { return bookId === "all" ? store.entries : store.entries.filter((e) => e.bookId === bookId); }
  function isSaved(w) { const k = normKey(w); return store.entries.some((e) => e.key === k); }
  function booksHaving(w) { const k = normKey(w); return store.entries.filter((e) => e.key === k).map((e) => e.bookId); }

  function addEntry(payload, bookId) {
    const k = normKey(payload.w);
    if (!k) return null;
    const ex = payload.ex || null;
    let e = store.entries.find((x) => x.key === k && x.bookId === bookId);
    if (e) {
      if (ex && ex.en && !e.examples.some((x) => normKey(x.en) === normKey(ex.en))) e.examples.push(ex);
      if (!e.zh && payload.zh) e.zh = payload.zh;
      if (!e.pos && payload.pos) e.pos = payload.pos;
    } else {
      const now = Date.now();
      e = normalizeEntry({
        id: uid(), bookId, key: k, w: String(payload.w).trim(), pos: payload.pos || "", zh: payload.zh || "",
        examples: ex ? [ex] : [], addedAt: now, status: "new", right: 0, wrong: 0, lastReview: 0,
        stage: 0, nextReviewAt: now, lapses: 0, note: ""
      });
      store.entries.unshift(e);
    }
    store.lastBook = bookId;
    save();
    return e;
  }
  function removeWord(w, bookId) {
    const k = normKey(w);
    store.entries = store.entries.filter((e) => !(e.key === k && (!bookId || e.bookId === bookId)));
    save();
  }
  function createBook(name) {
    const n = String(name || "").trim().slice(0, 20);
    if (!n) return null;
    const exist = store.books.find((b) => b.name === n);
    if (exist) return exist;
    const b = { id: "b" + Date.now().toString(36), name: n, createdAt: Date.now() };
    store.books.push(b);
    save();
    return b;
  }
  function suggestBook(paper) {
    const g = paper && paper.grade ? String(paper.grade) : "";
    const byGrade = g && store.books.find((b) => b.name.includes(g));
    if (byGrade) return byGrade.id;
    if (paper && paper.stage === "zhongkao") { const zk = store.books.find((b) => /中考/.test(b.name)); if (zk) return zk.id; }
    return store.lastBook;
  }
  function importCorePack(packKey) {
    const pack = CORE_PACKS[packKey];
    if (!pack) return;
    const targetBookId = ui.bookId === "all" ? store.books[0].id : ui.bookId;
    const targetBook = bookById(targetBookId) || store.books[0];
    let added = 0;
    pack.words.forEach((item) => {
      const k = normKey(item.w);
      if (store.entries.some((x) => x.key === k && x.bookId === targetBook.id)) return;
      addEntry({
        w: item.w, pos: item.pos, zh: item.zh,
        ex: item.ex ? { en: item.ex.en, zh: item.ex.zh, wzh: item.zh, paperTitle: pack.name, at: Date.now() } : null
      }, targetBook.id);
      added++;
    });
    ui.packsOpen = false;
    render();
    toast(added ? `已导入 ${added} 个核心词到《${targetBook.name}》，点击上方即可开始科学背词！` : `《${targetBook.name}》已包含该词包的全部词汇`);
  }

  // ==================== 页面上“已在单词本”的状态同步 ====================
  function syncButtons(w) {
    const k = normKey(w);
    document.querySelectorAll("[data-vb-add]").forEach((btn) => {
      if (normKey(btn.dataset.vbW) !== k) return;
      const saved = isSaved(btn.dataset.vbW);
      btn.classList.toggle("is-saved", saved);
      btn.textContent = saved ? "✓" : "+";
      btn.title = saved ? "已在单词本中（点击管理）" : "加入单词本";
    });
  }
  function updateBadges() {
    const n = store.entries.length;
    if (n !== updateBadges.n) { updateBadges.n = n; window.dispatchEvent(new Event("qc-vocab")); }
  }

  // ==================== 弹出菜单（选择单词本 / 管理 / 划词加入） ====================
  let pop = null;
  function closePop() { if (pop) { pop.remove(); pop = null; } }
  function placePop(node, rect) {
    document.body.appendChild(node);
    const w = node.offsetWidth, h = node.offsetHeight;
    let left = rect.left + window.scrollX;
    let top = rect.bottom + window.scrollY + 6;
    left = Math.max(8 + window.scrollX, Math.min(left, window.scrollX + document.documentElement.clientWidth - w - 8));
    if (rect.bottom + h + 12 > window.innerHeight) top = rect.top + window.scrollY - h - 6;
    node.style.left = left + "px";
    node.style.top = top + "px";
  }
  document.addEventListener("mousedown", (e) => { if (pop && !pop.contains(e.target) && !e.target.closest("[data-vb-add]") && !e.target.closest(".vb-sel-btn")) closePop(); }, true);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closePop(); closeReview(); const em = document.getElementById("vbExpModal"); if (em) em.remove(); } });

  function payloadFromButton(btn) {
    const eng = window.QuanchengExamEngine;
    const paper = eng && eng.getCurrentPaper ? eng.getCurrentPaper() : null;
    const secId = btn.dataset.vbSec || "";
    const sec = paper && (paper.sections || []).find((s) => s.id === secId);
    const realSrc = resolveRealPaperSource(paper, sec, btn.dataset.vbQ || "");
    let en = btn.dataset.vbEn || "", enzh = btn.dataset.vbEnzh || "";
    if (!en && paper) {
      const hit = findExample((realSrc && realSrc.paperId) || paper.id, (realSrc && realSrc.secId) || secId, btn.dataset.vbW);
      if (hit) { en = cleanEn(hit.en); enzh = hit.zh || ""; }
    }
    return {
      w: btn.dataset.vbW, pos: btn.dataset.vbPos || "", zh: btn.dataset.vbZh || "",
      ex: realSrc ? { en, zh: enzh, wzh: btn.dataset.vbZh || "", q: realSrc.q || "", paperId: realSrc.paperId, paperTitle: realSrc.paperTitle, secId: realSrc.secId, secTitle: realSrc.secTitle, at: Date.now() } : null,
      paper
    };
  }

  function bookMenuHTML(payload, title) {
    const sug = suggestBook(payload.paper);
    const have = new Set(booksHaving(payload.w));
    return `
      <div class="vb-pop-title">${esc(title)}</div>
      <div class="vb-pop-word"><b>${esc(payload.w)}</b>${payload.pos ? ` <i>${esc(payload.pos)}</i>` : ""} ${esc(payload.zh || "")}</div>
      <div class="vb-pop-books">
        ${store.books.map((b) => `<button type="button" class="vb-pop-book${b.id === sug ? " is-sug" : ""}${have.has(b.id) ? " is-in" : ""}" data-vb-pick="${esc(b.id)}">${have.has(b.id) ? "✓ " : ""}${esc(b.name)}</button>`).join("")}
      </div>
      <div class="vb-pop-new"><input type="text" maxlength="20" placeholder="新建单词本，如：八年级单词本" data-vb-newname /><button type="button" class="btn btn-primary btn-xs" data-vb-create>新建并加入</button></div>`;
  }

  function openBookMenu(anchorRect, payload, title, onDone) {
    closePop();
    pop = document.createElement("div");
    pop.className = "vb-pop";
    pop.innerHTML = bookMenuHTML(payload, title);
    pop.addEventListener("click", (e) => {
      const pick = e.target.closest("[data-vb-pick]");
      if (pick) {
        const b = bookById(pick.dataset.vbPick);
        if (b) { addEntry(payload, b.id); toast(`已加入《${b.name}》`); closePop(); onDone && onDone(); }
        return;
      }
      if (e.target.closest("[data-vb-create]")) {
        const inp = pop.querySelector("[data-vb-newname]");
        const b = createBook(inp && inp.value);
        if (!b) { toast("请先输入单词本名称"); inp && inp.focus(); return; }
        addEntry(payload, b.id); toast(`已新建《${b.name}》并加入`); closePop(); onDone && onDone();
      }
    });
    pop.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches("[data-vb-newname]")) { e.preventDefault(); pop.querySelector("[data-vb-create]").click(); } });
    placePop(pop, anchorRect);
  }

  function openSavedMenu(anchorRect, payload) {
    closePop();
    const ids = booksHaving(payload.w);
    pop = document.createElement("div");
    pop.className = "vb-pop";
    pop.innerHTML = `
      <div class="vb-pop-title">已在单词本中</div>
      <div class="vb-pop-word"><b>${esc(payload.w)}</b> ${esc(payload.zh || "")}</div>
      <div class="vb-pop-in">${ids.map((id) => { const b = bookById(id); return b ? `<span>《${esc(b.name)}》<button type="button" class="vb-pop-link" data-vb-remove="${esc(id)}">移出</button></span>` : ""; }).join("")}</div>
      <div class="vb-pop-actions">
        <button type="button" class="btn btn-xs" data-vb-also>也加入其他单词本</button>
        <button type="button" class="btn btn-xs" data-vb-goto>打开单词本</button>
      </div>`;
    pop.addEventListener("click", (e) => {
      const rm = e.target.closest("[data-vb-remove]");
      if (rm) { const b = bookById(rm.dataset.vbRemove); removeWord(payload.w, rm.dataset.vbRemove); toast(`已从《${b ? b.name : "单词本"}》移出`); syncButtons(payload.w); closePop(); return; }
      if (e.target.closest("[data-vb-also]")) { const r = pop.getBoundingClientRect(); openBookMenu(r, payload, "加入哪个单词本？", () => syncButtons(payload.w)); return; }
      if (e.target.closest("[data-vb-goto]")) { closePop(); openView(); }
    });
    placePop(pop, anchorRect);
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-vb-add]");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const payload = payloadFromButton(btn);
    const rect = btn.getBoundingClientRect();
    if (isSaved(payload.w)) { openSavedMenu(rect, payload); return; }
    if (store.books.length === 1) {
      const b = store.books[0];
      addEntry(payload, b.id);
      syncButtons(payload.w);
      toast(`已加入《${b.name}》`);
      return;
    }
    openBookMenu(rect, payload, "加入哪个单词本？", () => syncButtons(payload.w));
  }, true);

  // ==================== 划词加入 ====================
  let selBtn = null;
  function hideSelBtn() { if (selBtn) { selBtn.remove(); selBtn = null; } }
  const SENT_ABBR = /\b(?:Mr|Mrs|Ms|Dr|St|Prof|Jr|Sr|No|vs|etc|e\.g|i\.e|a\.m|p\.m)\.["”’)]*$/i;
  function rangeText(r) {
    const f = r.cloneContents();
    f.querySelectorAll("br").forEach((b) => b.replaceWith("\n"));
    f.querySelectorAll("p, div, li, h1, h2, h3, h4, h5, h6, tr").forEach((b) => b.append("\n"));
    return f.textContent;
  }
  function sentenceAround(range, node) {
    const block = node && (node.closest("p, li, td, .exam-q-stem, .mcq-opt-text, .option-bank-item, .exam-passage, div") || node);
    if (!block) return "";
    try {
      const pre = document.createRange(); pre.setStart(block, 0); pre.setEnd(range.startContainer, range.startOffset);
      const post = document.createRange(); post.setStart(range.endContainer, range.endOffset); post.setEnd(block, block.childNodes.length);
      const a = rangeText(pre), mid = range.toString(), z = rangeText(post);
      let start = 0;
      const reA = /[.!?。！？]["”’)]*(?=\s)|\n/g; let m;
      while ((m = reA.exec(a))) { const end = m.index + m[0].length; if (m[0] === "\n" || !SENT_ABBR.test(a.slice(0, end))) start = end; }
      let stop = z.length;
      const reZ = /[.!?。！？]["”’)]*(?=\s|$)|\n/g;
      while ((m = reZ.exec(z))) {
        if (m[0] === "\n") { stop = m.index; break; }
        const end = m.index + m[0].length;
        if (!SENT_ABBR.test(a + mid + z.slice(0, end))) { stop = end; break; }
      }
      return (a.slice(start) + mid + z.slice(0, stop)).replace(/\s+/g, " ").replace(/^[•·*\-–—]\s*/, "").trim();
    } catch (e) { return ""; }
  }
  function selectionPayload(range, text) {
    const eng = window.QuanchengExamEngine;
    const paper = eng && eng.getCurrentPaper ? eng.getCurrentPaper() : null;
    if (!paper) return null;
    const node = range.commonAncestorContainer.nodeType === 1 ? range.commonAncestorContainer : range.commonAncestorContainer.parentElement;
    const secEl = node && node.closest('[id^="sec_"]');
    const secId = secEl ? secEl.id.slice(4) : "";
    const sec = (paper.sections || []).find((s) => s.id === secId);
    let en = "", enzh = "", zh = "", pos = "";
    const trSent = node && node.closest(".tr-sent");
    if (trSent) {
      const enEl = trSent.querySelector(".tr-en"), zhEl = trSent.querySelector(".tr-zh");
      en = enEl ? enEl.textContent.replace(/\s+/g, " ").trim() : "";
      enzh = zhEl ? zhEl.textContent.trim() : "";
    } else {
      en = sentenceAround(range, node);
    }
    const realSrc = resolveRealPaperSource(paper, sec, "");
    const item = findExample((realSrc && realSrc.paperId) || paper.id, (realSrc && realSrc.secId) || secId, text, en);
    if (item) {
      const itemEn = cleanEn(item.en);
      if (!en || (en && normKey(itemEn).includes(normKey(en).slice(0, 40)))) en = itemEn;
      if (!enzh && normKey(cleanEn(item.en)).includes(normKey(en).slice(0, 40))) enzh = item.zh || "";
      const wd = (item.words || []).find((x) => lemmas(text).includes(normKey(x.w)));
      if (wd) { zh = wd.zh; pos = wd.pos || ""; }
    }
    if (!zh) { const d = lookup(text); if (d) { zh = d.zh; pos = pos || d.pos; } }
    return { w: text, pos, zh, ex: { en, zh: enzh, wzh: zh, q: (realSrc && realSrc.q) || "", paperId: (realSrc && realSrc.paperId) || "", paperTitle: (realSrc && realSrc.paperTitle) || paper.shortTitle || paper.title, secId: (realSrc && realSrc.secId) || secId, secTitle: (realSrc && realSrc.secTitle) || shortSecTitle(sec && sec.title), at: Date.now() }, paper };
  }
  function onSelectionEnd() {
    setTimeout(() => {
      const ws = document.getElementById("examWorkspace");
      const sel = window.getSelection();
      if (!ws || ws.classList.contains("hidden") || !sel || sel.isCollapsed || !sel.rangeCount) { hideSelBtn(); return; }
      const text = sel.toString().replace(/\s+/g, " ").trim().replace(/^[^A-Za-z]+|[^A-Za-z']+$/g, "");
      const range = sel.getRangeAt(0);
      if (!ws.contains(range.commonAncestorContainer) || !/^[A-Za-z][A-Za-z'’ -]{0,38}$/.test(text) || text.split(" ").length > 4) { hideSelBtn(); return; }
      const rect = range.getBoundingClientRect();
      hideSelBtn();
      selBtn = document.createElement("button");
      selBtn.type = "button";
      selBtn.className = "vb-sel-btn";
      selBtn.textContent = isSaved(text) ? "✓ 已在单词本" : "＋ 加入单词本";
      selBtn.style.left = (rect.left + window.scrollX + rect.width / 2) + "px";
      selBtn.style.top = (rect.top + window.scrollY - 40) + "px";
      selBtn.addEventListener("mousedown", (e) => e.preventDefault());
      ensureDict();
      selBtn.addEventListener("click", async (e) => {
        e.preventDefault();
        await ensureDict();
        const payload = selectionPayload(range, text);
        hideSelBtn();
        if (!payload) return;
        if (isSaved(payload.w)) { openSavedMenu(rect, payload); return; }
        openSelectionMenu(rect, payload);
      });
      document.body.appendChild(selBtn);
    }, 10);
  }
  function openSelectionMenu(rect, payload) {
    closePop();
    const sug = suggestBook(payload.paper);
    pop = document.createElement("div");
    pop.className = "vb-pop";
    pop.innerHTML = `
      <div class="vb-pop-title">加入单词本</div>
      <div class="vb-pop-word"><b>${esc(payload.w)}</b>${payload.pos ? ` <i>${esc(payload.pos)}</i>` : ""}</div>
      <label class="vb-pop-label">本页释义${payload.zh ? "" : "（站内词库未收录，可自己填写）"}</label>
      <input type="text" class="vb-pop-input" maxlength="60" value="${esc(payload.zh)}" placeholder="例如：摔倒；跌倒" data-vb-zhinput />
      ${payload.ex && payload.ex.en ? `<div class="vb-pop-ex">${highlight(noLead(payload.ex.en), payload.w)}${payload.ex.zh ? `<div class="vb-pop-exzh">${highlightZh(noLead(payload.ex.zh), payload.zh)}</div>` : ""}</div>` : ""}
      <label class="vb-pop-label">放进</label>
      <select class="vb-pop-select" data-vb-bookselect>${store.books.map((b) => `<option value="${esc(b.id)}"${b.id === sug ? " selected" : ""}>${esc(b.name)}</option>`).join("")}</select>
      <div class="vb-pop-actions"><button type="button" class="btn btn-primary btn-xs" data-vb-confirm>加入</button><button type="button" class="btn btn-xs" data-vb-cancel>取消</button></div>`;
    pop.addEventListener("click", (e) => {
      if (e.target.closest("[data-vb-cancel]")) { closePop(); return; }
      if (e.target.closest("[data-vb-confirm]")) {
        payload.zh = pop.querySelector("[data-vb-zhinput]").value.trim();
        if (payload.ex) payload.ex.wzh = payload.zh;
        const b = bookById(pop.querySelector("[data-vb-bookselect]").value) || store.books[0];
        addEntry(payload, b.id);
        syncButtons(payload.w);
        toast(`已加入《${b.name}》`);
        closePop();
        const s = window.getSelection(); if (s) s.removeAllRanges();
      }
    });
    placePop(pop, rect);
    const inp = pop.querySelector("[data-vb-zhinput]"); if (inp && !inp.value) inp.focus();
  }
  document.addEventListener("mouseup", (e) => { if (!e.target.closest(".vb-sel-btn") && !e.target.closest(".vb-pop")) onSelectionEnd(); });
  document.addEventListener("touchend", (e) => { if (!e.target.closest(".vb-sel-btn") && !e.target.closest(".vb-pop")) onSelectionEnd(); });
  window.addEventListener("scroll", (e) => { hideSelBtn(); if (pop && !(e.target && e.target.nodeType === 1 && pop.contains(e.target))) closePop(); }, true);

  // ==================== 发音 ====================
  function speak(text, rate) {
    try {
      if (!window.speechSynthesis) { toast("当前浏览器不支持朗读"); return; }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text || "").replace(/\bsth\.?/g, "something").replace(/\bsb\.?/g, "somebody"));
      u.lang = "en-US";
      u.rate = rate || store.prefs.listenRate || 0.9;
      window.speechSynthesis.speak(u);
    } catch (e) { /* ignore */ }
  }
  function playWordNow(e) {
    if (!e) return;
    if (window.QCAudio) window.QCAudio.playWord(e.w, e.pos);
    else speak(e.w);
  }

  // ==================== 单词本页面 ====================
  function viewEl() { return document.getElementById("vocabView"); }
  function sayWordHTML(e, cls) {
    const A = window.QCAudio;
    return A ? A.wordBtnHTML(e.w, e.pos, cls) : `<button type="button" class="say-btn ${cls || ""}" data-vb-speak="${esc(e.w)}" title="听发音">${ICO.sound}</button>`;
  }
  function saySentHTML(x) {
    const A = window.QCAudio;
    return A && x && x.en ? A.sentenceBtnHTML(x.en, x.paperId, "vb-say-s") : "";
  }
  function isViewVisible() { const v = viewEl(); return Boolean(v && !v.classList.contains("hidden")); }
  function openView() {
    const b = bridge();
    if (b && b.setView) b.setView("vocab");
  }

  function filteredEntries() {
    let list = entriesOf(ui.bookId).slice();
    if (ui.filter === "due") list = list.filter((e) => isDue(e) && e.stage > 0);
    else if (ui.filter === "new") list = list.filter((e) => isNew(e));
    else if (ui.filter === "todo") list = list.filter((e) => e.status !== "known");
    else if (ui.filter === "known") list = list.filter((e) => e.status === "known");
    const q = ui.search.trim().toLowerCase();
    if (q) list = list.filter((e) => e.key.includes(q) || String(e.zh || "").includes(q) || String(e.note || "").toLowerCase().includes(q) || e.examples.some((x) => String(x.paperTitle || "").toLowerCase().includes(q)));
    if (ui.sort === "alpha") list.sort((a, b) => a.key.localeCompare(b.key));
    else if (ui.sort === "wrong") list.sort((a, b) => ((b.lapses || b.wrong || 0) - (a.lapses || a.wrong || 0)) || (a.stage - b.stage) || (b.addedAt - a.addedAt));
    else if (ui.sort === "due") list.sort((a, b) => {
      const da = a.status === "known" ? 9e15 : (a.nextReviewAt || 0);
      const db = b.status === "known" ? 9e15 : (b.nextReviewAt || 0);
      return (da - db) || (a.stage - b.stage) || (b.addedAt - a.addedAt);
    });
    else list.sort((a, b) => b.addedAt - a.addedAt);
    return list;
  }

  function insightsHTML(e, compact) {
    const ins = getWordInsights(e.w);
    const hasIns = ins.phrases.length || ins.family.length || ins.morph.length;
    if (!hasIns && !e.note) return "";
    return `<div class="vb-ins${compact ? " is-compact" : ""}">
      ${ins.morph.length ? `<div class="vb-ins-row"><span class="vb-ins-k">词法速记</span><div class="vb-ins-v">${ins.morph.map((m) => `<span class="vb-chip is-morph">${esc(m)}</span>`).join("")}</div></div>` : ""}
      ${ins.phrases.length ? `<div class="vb-ins-row"><span class="vb-ins-k">真题搭配</span><div class="vb-ins-v">${ins.phrases.map((p) => `<span class="vb-chip"><b>${esc(p.w)}</b><i>${esc(p.zh.split(/[；;（(]/)[0])}</i></span>`).join("")}</div></div>` : ""}
      ${ins.family.length ? `<div class="vb-ins-row"><span class="vb-ins-k">同族词形</span><div class="vb-ins-v">${ins.family.map((f) => `<span class="vb-chip"><b>${esc(f.w)}</b>${f.pos ? `<em>${esc(f.pos)}</em>` : ""}<i>${esc(f.zh.split(/[；;（(]/)[0])}</i></span>`).join("")}</div></div>` : ""}
      ${e.note ? `<div class="vb-ins-row"><span class="vb-ins-k">我的助记</span><div class="vb-ins-v"><span class="vb-note-txt">${esc(e.note)}</span></div></div>` : ""}
    </div>`;
  }

  function traceAttrs(p, e, fromReview) {
    return `data-vb-open="${esc(p.paperId)}" data-vb-osec="${esc(p.secId || "")}" data-vb-oen="${esc(p.en || "")}" data-vb-oq="${esc(p.q || "")}" data-vb-ow="${esc(e.w)}" data-vb-oid="${esc(e.id)}"${fromReview ? ' data-vb-from-rv="1"' : ""}`;
  }

  function cardHTML(e) {
    const prov = getProvenanceList(e);
    const primaryProv = prov[0] || null;
    const savedEx = e.examples[0] || null;
    const displayEx = (savedEx && savedEx.en) ? savedEx : (primaryProv && primaryProv.en ? primaryProv : savedEx);
    const more = e.examples.slice(1).filter((x) => x && x.en);
    const st = dueLabel(e);

    const exHTML = (x) => `
      <div class="vb-ex">
        ${x.en ? `<div class="vb-ex-en">${highlight(noLead(x.en), e.w)}${saySentHTML(x)}</div>` : ""}
        ${x.zh ? `<div class="vb-ex-zh">${highlightZh(noLead(x.zh), x.wzh || e.zh)}</div>` : ""}
        ${x.wzh && x.wzh !== e.zh ? `<div class="vb-ex-wzh">本处释义：${esc(x.wzh)}</div>` : ""}
        ${x.paperId && paperById(x.paperId) && (!primaryProv || x.paperId !== primaryProv.paperId || x.secId !== primaryProv.secId)
          ? `<div class="vb-src"><span>来自：${esc(x.paperTitle || "")}${x.secTitle ? ` · ${esc(x.secTitle)}` : ""}</span><button type="button" class="vb-link" ${traceAttrs(x, e, false)}>${x.q ? `溯源第 ${esc(x.q)} 题 ↗` : "溯源至原卷 ↗"}</button></div>`
          : ""}
      </div>`;

    const traceBarHTML = primaryProv ? `<div class="vb-trace-bar">
      <div class="vb-tr-main">
        <span class="vb-tr-tag${primaryProv.mine ? " is-mine" : ""}">${primaryProv.mine ? "收藏原卷" : "真题出处"}</span>
        <span class="vb-tr-info"><b>${esc(primaryProv.paperTitle)}</b>${primaryProv.secTitle ? ` · ${esc(primaryProv.secTitle)}` : ""}${primaryProv.q ? ` · 第 ${esc(primaryProv.q)} 题` : ""}</span>
        <button type="button" class="btn btn-xs vb-tr-go" ${traceAttrs(primaryProv, e, false)}>${ICO.trace}溯源看原卷</button>
      </div>
      ${prov.length > 1 ? `<div class="vb-tr-more"><span>全站另见真题：</span>${prov.slice(1).map((p2) => `<button type="button" class="vb-tr-chip" ${traceAttrs(p2, e, false)}>${esc(p2.paperTitle)}${p2.secTitle ? ` · ${esc(p2.secTitle)}` : ""} ↗</button>`).join("")}</div>` : ""}
    </div>` : "";

    return `
      <article class="vb-card${e.status === "known" ? " is-known" : ""}" data-vb-id="${esc(e.id)}">
        <div class="vb-card-top">
          <div class="vb-word-line">
            ${primaryProv
              ? `<button type="button" class="vb-word is-traceable" ${traceAttrs(primaryProv, e, false)} title="点击直接溯源至原卷出处（${esc(primaryProv.paperTitle)}）">${esc(e.w)}</button>`
              : `<span class="vb-word">${esc(e.w)}</span>`}${e.pos ? `<span class="vb-pos">${esc(e.pos)}</span>` : ""}
            ${sayWordHTML(e, "vb-say-word")}
            <span class="vb-srs-pill ${st.cls}">${esc(st.text)}</span>
            ${stageBarsHTML(e.stage)}
            ${(e.lapses || e.wrong) > 0 && e.status !== "known" ? `<span class="vb-tag vb-tag-warn">遗忘 ${e.lapses || e.wrong} 次</span>` : ""}
          </div>
          <div class="vb-card-actions">
            <button type="button" class="btn btn-xs" data-vb-note="${esc(e.id)}" title="写助记口诀或易混词提醒">${ICO.note}${e.note ? "改助记" : "助记"}</button>
            <button type="button" class="btn btn-xs" data-vb-known="${esc(e.id)}">${e.status === "known" ? "重新加入复习" : "一键斩词"}</button>
            <select class="vb-move" data-vb-move="${esc(e.id)}" title="移到其他单词本">
              ${store.books.map((b) => `<option value="${esc(b.id)}"${b.id === e.bookId ? " selected" : ""}>${b.id === e.bookId ? "所在：" : "移到："}${esc(b.name)}</option>`).join("")}
            </select>
            <button type="button" class="vb-icon-btn vb-del" data-vb-del="${esc(e.id)}" title="从单词本删除" aria-label="删除 ${esc(e.w)}">${window.QuanchengExamEngine.ICO.x}</button>
          </div>
        </div>
        <div class="vb-mean"><span class="vb-mean-k">释义</span>${esc(e.zh || "（未填写释义）")}</div>
        ${displayEx ? exHTML(displayEx) : ""}
        ${traceBarHTML}
        ${insightsHTML(e, true)}
        ${more.length ? `<details class="vb-more"><summary>另见 ${more.length} 处收藏例句</summary>${more.map(exHTML).join("")}</details>` : ""}
      </article>`;
  }

  function addPanelHTML() {
    if (!ui.addOpen) return "";
    const q = ui.addQ.trim().toLowerCase();
    const sug = (!ui.addPicked && q.length >= 2 && dictArr)
      ? dictArr.filter((x) => x.k.startsWith(q)).slice(0, 6)
      : [];
    return `<section class="panel vb-add-box">
      <div class="vb-add-h">
        <div><h3>手动添加生词（自动联想 9,723 条济南真题词库）</h3><p>输入英文单词或短语，自动补全词性与济南常考释义，也可附一句自己想记的例句。</p></div>
        <button type="button" class="x-ic" data-vb-toggle-add aria-label="收起">${window.QuanchengExamEngine.ICO.x}</button>
      </div>
      <div class="vb-add-grid">
        <div class="vb-add-f">
          <input type="text" maxlength="50" placeholder="输入英文单词或短语，如：encourage / make a difference" value="${esc(ui.addQ)}" data-vb-add-w autocomplete="off" />
          ${sug.length ? `<div class="vb-add-sug">${sug.map((s) => `<button type="button" data-vb-pick-sug="${esc(s.w)}" data-vb-sug-pos="${esc(s.pos)}" data-vb-sug-zh="${esc(s.zh)}"><b>${esc(s.w)}</b><em>${esc(s.pos)}</em><span>${esc(s.zh)}</span></button>`).join("")}</div>` : ""}
        </div>
        <input type="text" maxlength="12" placeholder="词性（如 v. / phr.）" value="${esc(ui.addPos)}" data-vb-add-pos />
        <input type="text" maxlength="80" placeholder="中文释义（如：鼓励；激励）" value="${esc(ui.addZh)}" data-vb-add-zh />
        <input type="text" maxlength="180" placeholder="可选：例句（不填也可直接加入，系统会自动匹配真题高频搭配）" value="${esc(ui.addEx)}" data-vb-add-ex />
        <button type="button" class="btn btn-primary" data-vb-add-submit>加入当前单词本</button>
      </div>
    </section>`;
  }

  function packsPanelHTML() {
    if (!ui.packsOpen) return "";
    return `<section class="panel vb-packs-box">
      <div class="vb-add-h">
        <div><h3>一键导入济南中考核心词包</h3><p>每词自带真题语境双语例句与高清真人发音，导入后立刻可用 5 大抗遗忘模式高效背词。</p></div>
        <button type="button" class="x-ic" data-vb-toggle-packs aria-label="收起">${window.QuanchengExamEngine.ICO.x}</button>
      </div>
      <div class="vb-packs-grid">
        ${Object.entries(CORE_PACKS).map(([k, p]) => `<article class="vb-pack-card">
          <div class="vb-pk-top"><span class="qc-inline-tag">20 词精编</span><b>${esc(p.name)}</b></div>
          <p>${esc(p.desc)}</p>
          <div class="vb-pk-prev">${p.words.slice(0, 6).map((x) => `<span>${esc(x.w)}</span>`).join("")}<span>…</span></div>
          <button type="button" class="btn btn-primary btn-sm" data-vb-import-pack="${k}">一键导入到当前单词本 →</button>
        </article>`).join("")}
      </div>
    </section>`;
  }

  function memoryHubHTML(scope) {
    const dueReview = scope.filter((e) => isDue(e) && e.stage > 0);
    const freshNew = scope.filter((e) => isNew(e));
    const learning = scope.filter((e) => e.stage > 0 && e.stage < 6 && !isDue(e));
    const mastered = scope.filter((e) => e.stage >= 6 || e.status === "known");
    const dueTotal = dueReview.length + freshNew.length;
    const goal = store.stats.goal || 20;
    const doneToday = store.stats.todayCount || 0;
    const pct = Math.min(100, Math.round((doneToday / goal) * 100));
    const hasWords = scope.length > 0;

    return `<section class="panel vb-hub">
      <div class="vb-hub-top">
        <div class="vb-hub-lead">
          <div class="vb-hub-eyebrow">
            <span class="sc-stage-pill"><span class="sc-stage-dot"></span><b>艾宾浩斯 6 阶抗遗忘引擎</b><i>12h → 1天 → 3天 → 7天 → 15天 → 永久掌握</i></span>
            ${store.stats.streak > 0 ? `<span class="sc-pill">已连续背词 <b>${store.stats.streak}</b> 天</span>` : ""}
          </div>
          <h2>${dueTotal ? `今日科学抗遗忘：待攻克 <b>${dueTotal}</b> 词` : hasWords ? "今日到期生词已全部清零，记忆曲线非常稳固！" : "先收藏试卷生词或导入核心词包，开启 6 阶科学抗遗忘记词"}</h2>
          <p class="vb-hub-sub">${hasWords
            ? "按每词当前记忆阶梯自动分配「四选一识义 → 听音闪卡 → 原句拼写」；答错或遗忘的词当轮立即回炉重测，直到真正记住才过关。"
            : "做英语真题时点生词旁的「+」或划词收藏，也可以点下方「导入济南核心词包」立刻体验 5 大科学记词模式。"}</p>
        </div>

        <div class="vb-hub-kpis">
          <div class="is-due"><b>${dueReview.length}</b><span>到期必复</span></div>
          <div class="is-new"><b>${freshNew.length}</b><span>待首学新词</span></div>
          <div><b>${learning.length}</b><span>巩固周期中</span></div>
          <div class="is-ok"><b>${mastered.length}</b><span>永久掌握</span></div>
        </div>
      </div>

      <div class="vb-hub-prog">
        <div class="vb-hp-meta"><span>今日记词进度 <b>${doneToday}</b> / ${goal} 词次</span><span>${pct >= 100 ? "今日目标已达成！" : `还差 ${goal - doneToday} 词次完成今日目标`}</span></div>
        <div class="st-bar-track" style="width:100%"><i class="${pct >= 100 ? "is-ok" : ""}" style="width:${pct}%"></i></div>
      </div>

      <div class="vb-modes">
        <button type="button" class="vb-mode-btn is-pri" data-vb-start="smart"${!hasWords ? " disabled" : ""}>
          <span class="vb-m-ico">${ICO.spark}</span>
          <div><b>智能抗遗忘闯关</b><span>${dueTotal ? `优先攻克 ${Math.min(20, dueTotal)} 个到期/新词` : `全本巩固 ${Math.min(20, scope.length)} 词`} · 错词当轮回炉</span></div>
        </button>
        <button type="button" class="vb-mode-btn" data-vb-start="card"${!hasWords ? " disabled" : ""}>
          <span class="vb-m-ico">${ICO.card}</span>
          <div><b>听音闪卡速记</b><span>真人发音 + 济南原句 + 词族搭配</span></div>
        </button>
        <button type="button" class="vb-mode-btn" data-vb-start="quiz"${!hasWords ? " disabled" : ""}>
          <span class="vb-m-ico">${ICO.quiz}</span>
          <div><b>四选一急速测验</b><span>9,723 真题词库同词性干扰项</span></div>
        </button>
        <button type="button" class="vb-mode-btn" data-vb-start="spell"${!hasWords ? " disabled" : ""}>
          <span class="vb-m-ico">${ICO.spell}</span>
          <div><b>原句拼写默写</b><span>逐字母红绿纠错 · 攻克阅读填空</span></div>
        </button>
        <button type="button" class="vb-mode-btn" data-vb-start="listen"${!hasWords ? " disabled" : ""}>
          <span class="vb-m-ico">${ICO.ear}</span>
          <div><b>随身磨耳朵连播</b><span>单词 2 遍 + 原句自动连续播放</span></div>
        </button>
      </div>
    </section>`;
  }

  function render() {
    const root = viewEl();
    if (!root) return;
    ensureDict().then(() => {
      if (isViewVisible() && !render._dictRendered) { render._dictRendered = true; render(); }
    });
    ensureSources().then(() => {
      if (isViewVisible() && !render._srcRendered) { render._srcRendered = true; render(); }
    });
    if (!bookById(ui.bookId) && ui.bookId !== "all") ui.bookId = "all";
    const all = store.entries;
    const known = all.filter((e) => e.status === "known").length;
    const list = filteredEntries();
    const cur = ui.bookId === "all" ? null : bookById(ui.bookId);
    const scope = entriesOf(ui.bookId);
    const dueCnt = scope.filter((e) => isDue(e) && e.stage > 0).length;
    const newCnt = scope.filter((e) => isNew(e)).length;
    const todoCnt = scope.filter((e) => e.status !== "known").length;

    root.innerHTML = `
      <div class="page-t">
        <div>
          <h1>单词本 · 科学抗遗忘记词中心</h1>
          <p>${all.length ? `已收录 ${all.length} 个真题生词，永久掌握 ${known} 个。每个词自动跟踪 6 阶艾宾浩斯遗忘曲线，并匹配真题原句、高频搭配与同族派生词。` : "做英语真题时点生词旁的「+」或在原文划词即可收藏；也可一键导入济南中考核心词包，立即开始科学抗遗忘背词。"}</p>
        </div>
        <div class="acts">
          <button type="button" class="btn btn-primary" data-vb-toggle-add>${ICO.plus}添加生词</button>
          <button type="button" class="btn" data-vb-toggle-packs>${ICO.pack}导入核心词包</button>
          ${scope.length ? `<button type="button" class="btn" data-vb-export-menu>${window.QuanchengExamEngine.ICO.down}导出 Word</button>` : ""}
        </div>
      </div>

      ${memoryHubHTML(scope)}
      ${addPanelHTML()}
      ${packsPanelHTML()}

      <div class="vb-books">
        <button type="button" class="pill${ui.bookId === "all" ? " active" : ""}" data-vb-book="all">全部 <span class="vb-n">${all.length}</span></button>
        ${store.books.map((b) => `<button type="button" class="pill${ui.bookId === b.id ? " active" : ""}" data-vb-book="${esc(b.id)}">${esc(b.name)} <span class="vb-n">${entriesOf(b.id).length}</span></button>`).join("")}
        <button type="button" class="pill vb-new-pill" data-vb-newbook>新建单词本</button>
      </div>
      <div class="vb-newbook-row hidden" data-vb-newrow>
        <input type="text" maxlength="20" placeholder="单词本名称，如：八年级单词本" data-vb-newinput />
        <button type="button" class="btn btn-primary btn-sm" data-vb-newok>创建</button>
        <span class="vb-presets">${PRESET_NAMES.filter((n) => !store.books.some((b) => b.name === n)).map((n) => `<button type="button" class="vb-preset" data-vb-preset="${esc(n)}">${esc(n)}</button>`).join("")}</span>
      </div>

      <div class="vb-toolbar">
        <div class="vb-filters">
          <button type="button" class="pill${ui.filter === "all" ? " active" : ""}" data-vb-filter="all">全部 <span class="vb-n">${scope.length}</span></button>
          <button type="button" class="pill${ui.filter === "due" ? " active" : ""}" data-vb-filter="due">今日到期 <span class="vb-n">${dueCnt}</span></button>
          <button type="button" class="pill${ui.filter === "new" ? " active" : ""}" data-vb-filter="new">待首学 <span class="vb-n">${newCnt}</span></button>
          <button type="button" class="pill${ui.filter === "todo" ? " active" : ""}" data-vb-filter="todo">学习中 <span class="vb-n">${todoCnt}</span></button>
          <button type="button" class="pill${ui.filter === "known" ? " active" : ""}" data-vb-filter="known">已掌握 <span class="vb-n">${scope.length - todoCnt}</span></button>
        </div>
        <input type="search" class="vb-search" placeholder="搜索单词、释义、助记或试卷" value="${esc(ui.search)}" data-vb-search />
        <select class="vb-sort" data-vb-sort aria-label="排序方式">
          <option value="due"${ui.sort === "due" ? " selected" : ""}>急需复习在前</option>
          <option value="recent"${ui.sort === "recent" ? " selected" : ""}>最近加入</option>
          <option value="wrong"${ui.sort === "wrong" ? " selected" : ""}>遗忘次数最多</option>
          <option value="alpha"${ui.sort === "alpha" ? " selected" : ""}>按字母 A–Z</option>
        </select>
        ${cur ? `<span class="vb-book-tools"><button type="button" class="btn-link" data-vb-rename>重命名</button>${store.books.length > 1 ? `<button type="button" class="btn-link vb-danger" data-vb-delbook>删除此本</button>` : ""}</span>` : ""}
      </div>

      ${list.length ? `<div class="vb-list">${list.map(cardHTML).join("")}</div>` : `
        <div class="empty">
          ${all.length ? "<h3>当前筛选下没有单词</h3><p>切换上方状态标签，或清空搜索关键词试试。</p>" : `<h3>你的单词本还是空的</h3><p>可以一键导入下方精选的「济南中考高频核心词包」立刻开始背词，也可以去做英语真题随时收集生词。</p>
          <div class="vb-empty-acts">
            <button type="button" class="btn btn-primary" data-vb-import-pack="polysemy">一键导入：济南中考熟词生义 20 词</button>
            <button type="button" class="btn" data-vb-import-pack="core">导入：阅读完形高频 20 词</button>
            <a class="btn" href="#/?s=英语">去做英语真题 →</a>
          </div>`}
        </div>`}`;
  }

  // ==================== Word 导出（完整记忆表 & 自测默写卷） ====================
  function exportDoc(bookId, mode) {
    const list = entriesOf(bookId).slice().sort((a, b) => (a.stage - b.stage) || (b.addedAt - a.addedAt));
    const baseName = bookId === "all" ? "全部单词" : (bookById(bookId) || {}).name || "单词本";
    const name = mode === "dictation" ? `${baseName}-自测默写卷` : `${baseName}-完整记忆表`;
    const html = mode === "dictation"
      ? `<h1>${esc(baseName)}（考前自测默写卷）</h1><p class="sub-meta">共 ${list.length} 个单词 · 根据中文释义与真题挖空原句默写英文拼写</p><table class="score-tbl" data-cols="28,28,44"><tr><th>默写英文拼写</th><th>中文释义与词性</th><th>真题语境例句（挖空）</th></tr>${list.map((e, i) => {
          const x = e.examples[0] || {};
          const blankEx = x.en ? blankSentence(x.en, e.w).replace(/<span class="vb-sp-blank">________<\/span>/g, "______________") : "";
          return `<tr><td><p data-jc="left">${i + 1}. ___________________</p></td><td><p data-jc="left"><span class="dim">${esc(e.pos || "")}</span> ${esc(e.zh || "")}</p></td><td>${blankEx ? `<p data-jc="left">${blankEx}</p>` : ""}${x.zh ? `<p data-jc="left"><span class="dim">${esc(noLead(x.zh))}</span></p>` : ""}</td></tr>`;
        }).join("")}</table>`
      : `<h1>${esc(baseName)}（完整记忆表）</h1><p class="sub-meta">共 ${list.length} 个单词</p><table class="score-tbl" data-cols="24,24,52"><tr><th>单词与阶梯</th><th>释义与助记</th><th>真题例句</th></tr>${list.map((e, i) => {
          const x = e.examples[0] || {};
          return `<tr><td><p data-jc="left">${i + 1}. <b>${esc(e.w)}</b> <span class="dim">${esc(e.pos || "")}</span></p><p data-jc="left"><span class="dim">${esc(STAGE_NAMES[e.stage || 0])}</span></p></td><td><p data-jc="left">${esc(e.zh || "")}</p>${e.note ? `<p data-jc="left"><span class="dim">助记：${esc(e.note)}</span></p>` : ""}</td><td>${x.en ? `<p data-jc="left">${highlight(noLead(x.en), e.w).replace(/<(\/?)mark>/g, "<$1u>")}</p>` : ""}${x.zh ? `<p data-jc="left"><span class="dim">${highlightZh(noLead(x.zh), x.wzh || e.zh).replace(/<(\/?)mark>/g, "<$1u>")}</span></p>` : ""}${x.paperTitle ? `<p data-jc="left"><span class="dim">${esc(x.paperTitle)}</span></p>` : ""}</td></tr>`;
        }).join("")}</table>`;
    window.QuanchengExamEngine.loadDocx().then(() => window.QCDocx.save(html, name)).catch(() => toast("Word 没有生成出来，请检查网络后再试"));
  }

  function openExportPicker(bookId) {
    const old = document.getElementById("vbExpModal");
    if (old) old.remove();
    const m = document.createElement("div");
    m.id = "vbExpModal";
    m.className = "modal-backdrop";
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.innerHTML = `<div class="modal-card">
      <div class="modal-h"><div><h3>导出单词本 Word</h3><p>选择适合直接背诵或打印听写默写的排版版本。</p></div><button type="button" class="x-ic" data-ve-close aria-label="关闭">${window.QuanchengExamEngine.ICO.x}</button></div>
      <div class="exp">
        <button type="button" data-ve-go="full"><b>完整记忆表</b><span>含单词、词性、释义、个人助记与济南真题双语原句</span>${window.QuanchengExamEngine.ICO.down}</button>
        <button type="button" data-ve-go="dictation"><b>考前自测默写卷</b><span>隐藏英文拼写，保留中文释义与原句挖空，适合打印听写自测</span>${window.QuanchengExamEngine.ICO.down}</button>
      </div>
    </div>`;
    m.addEventListener("click", (e) => {
      if (e.target === m || e.target.closest("[data-ve-close]")) { m.remove(); return; }
      const go = e.target.closest("[data-ve-go]");
      if (go) { m.remove(); exportDoc(bookId, go.dataset.veGo); }
    });
    document.body.appendChild(m);
  }

  // ==================== 单词本页面事件 ====================
  document.addEventListener("click", (e) => {
    const root = viewEl();
    if (!root || !root.contains(e.target)) return;
    const t = e.target;
    const book = t.closest("[data-vb-book]");
    if (book) { ui.bookId = book.dataset.vbBook; render(); return; }
    const flt = t.closest("[data-vb-filter]");
    if (flt) { ui.filter = flt.dataset.vbFilter; render(); return; }
    if (t.closest("[data-vb-toggle-add]")) { ui.addOpen = !ui.addOpen; if (ui.addOpen) ui.packsOpen = false; render(); const inp = root.querySelector("[data-vb-add-w]"); if (inp) inp.focus(); return; }
    if (t.closest("[data-vb-toggle-packs]")) { ui.packsOpen = !ui.packsOpen; if (ui.packsOpen) ui.addOpen = false; render(); return; }
    const imp = t.closest("[data-vb-import-pack]");
    if (imp) { importCorePack(imp.dataset.vbImportPack); return; }
    const sug = t.closest("[data-vb-pick-sug]");
    if (sug) {
      ui.addQ = sug.dataset.vbPickSug || "";
      ui.addPos = sug.dataset.vbSugPos || "";
      ui.addZh = sug.dataset.vbSugZh || "";
      ui.addPicked = true;
      render();
      const inp = root.querySelector("[data-vb-add-zh]");
      if (inp) inp.focus();
      return;
    }
    if (t.closest("[data-vb-add-submit]")) {
      const w = ui.addQ.trim();
      if (!w) { toast("请先输入英文单词或短语"); return; }
      const targetBookId = ui.bookId === "all" ? store.books[0].id : ui.bookId;
      const d = lookup(w);
      const pos = ui.addPos.trim() || (d && d.pos) || "";
      const zh = ui.addZh.trim() || (d && d.zh) || "";
      const exTxt = ui.addEx.trim();
      addEntry({ w, pos, zh, ex: exTxt ? { en: exTxt, zh: "", wzh: zh, paperTitle: "手动录入", at: Date.now() } : null }, targetBookId);
      ui.addQ = ""; ui.addPos = ""; ui.addZh = ""; ui.addEx = "";
      render();
      toast(`已将「${w}」加入单词本`);
      const inp = root.querySelector("[data-vb-add-w]"); if (inp) inp.focus();
      return;
    }
    if (t.closest("[data-vb-newbook]")) { const row = root.querySelector("[data-vb-newrow]"); row.classList.toggle("hidden"); const i = row.querySelector("input"); if (i) i.focus(); return; }
    const preset = t.closest("[data-vb-preset]");
    if (preset) { const b = createBook(preset.dataset.vbPreset); if (b) { ui.bookId = b.id; toast(`已新建《${b.name}》`); render(); } return; }
    if (t.closest("[data-vb-newok]")) { const i = root.querySelector("[data-vb-newinput]"); const b = createBook(i && i.value); if (!b) { toast("请输入单词本名称"); return; } ui.bookId = b.id; toast(`已新建《${b.name}》`); render(); return; }
    if (t.closest("[data-vb-rename]")) {
      const b = bookById(ui.bookId); if (!b) return;
      window.QCUI.confirm({ title: "给单词本改个名字", input: b.name, ok: "保存" }).then((n) => { if (n && String(n).trim()) { b.name = String(n).trim().slice(0, 20); save(); render(); } });
      return;
    }
    if (t.closest("[data-vb-delbook]")) {
      const b = bookById(ui.bookId); if (!b) return;
      const n = entriesOf(b.id).length;
      window.QCUI.confirm({ title: `删除《${b.name}》？`, body: n ? `里面的 ${n} 个单词也会一起删除，不能恢复。` : "", ok: "删除", danger: true }).then((yes) => {
        if (!yes) return;
        store.books = store.books.filter((x) => x.id !== b.id);
        store.entries = store.entries.filter((x) => x.bookId !== b.id);
        if (store.lastBook === b.id) store.lastBook = store.books[0].id;
        ui.bookId = "all"; save(); render(); toast("单词本已删除");
      });
      return;
    }
    const noteBtn = t.closest("[data-vb-note]");
    if (noteBtn) {
      const en = store.entries.find((x) => x.id === noteBtn.dataset.vbNote);
      if (!en) return;
      window.QCUI.confirm({ title: `为「${en.w}」添加个人助记小贴士`, body: "写下谐音联想、易混词对比或老师强调的用法（留空可清除）", input: en.note || "", ok: "保存助记" }).then((val) => {
        if (val === false || val === null || val === undefined) return;
        en.note = String(val).trim().slice(0, 120);
        save(); render();
      });
      return;
    }
    const known = t.closest("[data-vb-known]");
    if (known) {
      const en = store.entries.find((x) => x.id === known.dataset.vbKnown);
      if (en) {
        if (en.status === "known") { en.status = "learning"; en.stage = 0; en.nextReviewAt = Date.now(); }
        else { en.status = "known"; en.stage = 6; en.nextReviewAt = 0; }
        save(); render();
      }
      return;
    }
    const del = t.closest("[data-vb-del]");
    if (del) { const en = store.entries.find((x) => x.id === del.dataset.vbDel); store.entries = store.entries.filter((x) => x.id !== del.dataset.vbDel); save(); render(); if (en) toast(`已删除 ${en.w}`); return; }
    const sp = t.closest("[data-vb-speak]");
    if (sp) { speak(sp.dataset.vbSpeak); return; }
    const op = t.closest("[data-vb-open]");
    if (op) {
      jumpToSourceFromEl(op);
      return;
    }
    const startBtn = t.closest("[data-vb-start]");
    if (startBtn) { openStudyStudio(ui.bookId, startBtn.dataset.vbStart); return; }
    if (t.closest("[data-vb-review]")) { openStudyStudio(ui.bookId, "smart"); return; }
    if (t.closest("[data-vb-export-menu]") || t.closest("[data-vb-export]")) { openExportPicker(ui.bookId); }
  });

  document.addEventListener("change", (e) => {
    const root = viewEl();
    if (!root || !root.contains(e.target)) return;
    const mv = e.target.closest("[data-vb-move]");
    if (mv) {
      const en = store.entries.find((x) => x.id === mv.dataset.vbMove);
      if (!en || en.bookId === mv.value) return;
      const dup = store.entries.find((x) => x.key === en.key && x.bookId === mv.value);
      if (dup) { en.examples.forEach((x) => { if (!dup.examples.some((y) => normKey(y.en) === normKey(x.en))) dup.examples.push(x); }); store.entries = store.entries.filter((x) => x.id !== en.id); }
      else en.bookId = mv.value;
      const b = bookById(mv.value); save(); render(); toast(`已移到《${b ? b.name : ""}》`);
      return;
    }
    if (e.target.matches("[data-vb-sort]")) { ui.sort = e.target.value; render(); }
  });

  document.addEventListener("input", (e) => {
    const root = viewEl();
    if (!root || !root.contains(e.target)) return;
    if (e.target.matches("[data-vb-search]")) {
      ui.search = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const inp = root.querySelector("[data-vb-search]");
      if (inp) { inp.focus(); try { inp.setSelectionRange(pos, pos); } catch (err) { /* ignore */ } }
      return;
    }
    if (e.target.matches("[data-vb-add-w]")) {
      ui.addQ = e.target.value;
      ui.addPicked = false;
      const pos = e.target.selectionStart;
      render();
      const inp = root.querySelector("[data-vb-add-w]");
      if (inp) { inp.focus(); try { inp.setSelectionRange(pos, pos); } catch (err) { /* ignore */ } }
      return;
    }
    if (e.target.matches("[data-vb-add-pos]")) { ui.addPos = e.target.value; return; }
    if (e.target.matches("[data-vb-add-zh]")) { ui.addZh = e.target.value; return; }
    if (e.target.matches("[data-vb-add-ex]")) { ui.addEx = e.target.value; }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches && e.target.matches("[data-vb-newinput]")) { const ok = viewEl() && viewEl().querySelector("[data-vb-newok]"); if (ok) ok.click(); }
    if (e.key === "Enter" && e.target.matches && e.target.matches("[data-vb-add-w],[data-vb-add-zh],[data-vb-add-ex]")) { const ok = viewEl() && viewEl().querySelector("[data-vb-add-submit]"); if (ok) { e.preventDefault(); ok.click(); } }
  });

  // ==================== 5 大科学记词沉浸式学习仓（#vbReview）& 双向溯源 ====================
  let rv = null;
  let pausedReview = null;
  let listenTimer = 0;

  function jumpToSourceFromEl(op) {
    const eng = window.QuanchengExamEngine;
    const pid = op.dataset.vbOpen || "";
    if (!paperById(pid)) { toast("这套试卷暂时不可用"); return; }
    const fromReview = op.dataset.vbFromRv === "1";
    if (fromReview && rv) {
      pausedReview = rv;
      closeReview(true);
    }
    if (eng && eng.openPaperAt) {
      eng.openPaperAt(pid, op.dataset.vbOsec || "", op.dataset.vbOen || "", {
        qNum: op.dataset.vbOq || "",
        word: op.dataset.vbOw || "",
        wordId: op.dataset.vbOid || "",
        fromVocab: true,
        fromReview
      });
    }
  }

  function returnFromTrace(ctx) {
    const c = ctx || {};
    if (c.fromReview && pausedReview) {
      rv = pausedReview;
      pausedReview = null;
      mountReviewModal();
      drawReview();
      if (rv.mode === "listen" && rv.listenPlaying) {
        const cur = currentItem();
        if (cur) startListenCycle(cur.entry);
      }
      return;
    }
    pausedReview = null;
    if (c.wordId) {
      const targetEntry = store.entries.find((x) => x.id === c.wordId);
      if (targetEntry) {
        if (ui.bookId !== "all" && targetEntry.bookId !== ui.bookId) ui.bookId = "all";
        if (ui.search && !filteredEntries().some((x) => x.id === c.wordId)) ui.search = "";
        if (ui.filter !== "all" && !filteredEntries().some((x) => x.id === c.wordId)) ui.filter = "all";
      }
    }
    render();
    if (c.wordId) {
      const centerWordCard = (flash) => {
        const card = document.querySelector(`#vocabView .vb-card[data-vb-id="${CSS.escape(c.wordId)}"]`);
        if (!card) return;
        const r = card.getBoundingClientRect();
        const y = Math.max(0, r.top + window.scrollY - Math.round((window.innerHeight - Math.min(r.height, window.innerHeight * 0.55)) / 2));
        window.scrollTo({ top: y, behavior: "instant" });
        if (flash) {
          card.classList.remove("vb-card-return");
          void card.offsetWidth;
          card.classList.add("vb-card-return");
          setTimeout(() => card.classList.remove("vb-card-return"), 3200);
        }
      };
      requestAnimationFrame(() => {
        centerWordCard(true);
        setTimeout(() => centerWordCard(false), 140);
      });
    }
  }

  function mountReviewModal() {
    closeReview(true);
    const m = document.createElement("div");
    m.className = "vb-review";
    m.id = "vbReview";
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.setAttribute("aria-label", "科学抗遗忘背单词");
    document.body.appendChild(m);
    document.body.classList.add("vb-review-open");
    m.addEventListener("click", onReviewClick);
    m.addEventListener("submit", onReviewSubmit);
  }

  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // 逐字母 LCS 精准纠错（兼容原型与例句变形，漏字母/多字母绝不连累后续正确字母）
  function diffSpellHTML(input, target, altForm) {
    const clean = (s) => String(s || "").trim().toLowerCase().replace(/[’‘ʼ]/g, "'").replace(/[.?!,;:]+$/g, "").replace(/\s+/g, " ");
    const aStr = clean(input), bStr = clean(target), altStr = altForm ? clean(altForm) : "";
    if (!aStr) return { ok: false, html: `<span class="mm-err">${esc(target)}</span>` };
    if (aStr === bStr) return { ok: true, html: `<span class="mm-ok">${esc(target)}</span>` };
    if (altStr && aStr === altStr) return { ok: true, html: `<span class="mm-ok">${esc(altForm)}</span> <small style="font-size:13px;color:var(--ink2)">（词典原型：${esc(target)}）</small>` };
    const a = [...aStr], b = [...bStr], m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
    let i = 0, j = 0, html = "";
    while (i < m || j < n) {
      if (i < m && j < n && a[i] === b[j]) { html += `<span class="mm-ok">${esc(b[j])}</span>`; i++; j++; }
      else if (i < m && j < n && dp[i + 1][j] === dp[i][j + 1]) { html += `<span class="mm-err" title="你写了 ${esc(a[i])}"><s>${esc(a[i])}</s>${esc(b[j])}</span>`; i++; j++; }
      else if (j < n && (i === m || dp[i][j + 1] >= dp[i + 1][j])) { html += `<span class="mm-err" title="漏写字母">${esc(b[j])}</span>`; j++; }
      else { html += `<span class="mm-err" title="多余字母"><s>${esc(a[i])}</s></span>`; i++; }
    }
    return { ok: false, html };
  }

  // 四选一干扰项生成（优先从 9,723 真题词库中抽取同词性高频释义）
  function buildQuizChoices(entry) {
    const cleanZh = (z) => String(z || "（无释义）").split("（熟义")[0].trim();
    const correctZh = cleanZh(entry.zh);
    const chosen = [{ zh: correctZh, ok: true }];
    const used = new Set([normKey(correctZh), entry.key]);

    const addFrom = (arr) => {
      for (let i = 0; i < arr.length && chosen.length < 4; i++) {
        const it = arr[i];
        const z = cleanZh(it.zh);
        if (!z || used.has(normKey(z)) || it.key === entry.key || it.k === entry.key) continue;
        used.add(normKey(z));
        chosen.push({ zh: z, ok: false });
      }
    };

    // 1) 同词性真题词库随机抽
    if (dictArr && dictArr.length) {
      const posPool = [];
      const anyPool = [];
      for (let tries = 0; tries < 90 && posPool.length < 10; tries++) {
        const cand = dictArr[Math.floor(Math.random() * dictArr.length)];
        if (!cand || !cand.zh || cand.k === entry.key) continue;
        if (entry.pos && cand.pos === entry.pos) posPool.push(cand);
        else anyPool.push(cand);
      }
      addFrom(posPool);
      addFrom(anyPool);
    }
    // 2) 回退到本单词本其他词
    if (chosen.length < 4) addFrom(shuffle(store.entries.slice()));
    // 3) 兜底常见释义
    const FALLBACK = ["坚持；持续", "保护；防护", "影响；改变", "提供；准备", "经验；经历", "挑战；困难"];
    while (chosen.length < 4) {
      const f = FALLBACK.find((x) => !used.has(normKey(x)));
      if (!f) break;
      used.add(normKey(f));
      chosen.push({ zh: f, ok: false });
    }
    return shuffle(chosen);
  }

  function taskModeFor(mode, entry) {
    if (mode !== "smart") return mode;
    const st = Number(entry.stage) || 0;
    if (st === 0) return "quiz";
    if (st <= 2) return "card";
    return "spell";
  }

  function stopListenTimer() {
    if (listenTimer) { clearTimeout(listenTimer); listenTimer = 0; }
    if (window.QCAudio) window.QCAudio.stop();
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
  }

  async function openStudyStudio(bookId, mode, onlyIds) {
    await Promise.all([ensureDict(), ensureSources()]);
    pausedReview = null;
    const scope = entriesOf(bookId);
    if (!scope.length) { toast("当前单词本里还没有单词，先添加或导入核心词包吧"); return; }

    let pool;
    if (onlyIds && onlyIds.length) {
      pool = scope.filter((e) => onlyIds.includes(e.id));
    } else if (mode === "listen") {
      const todo = scope.filter((e) => e.status !== "known");
      pool = todo.length ? todo : scope.slice();
    } else {
      const overdue = scope.filter((e) => isDue(e) && e.stage > 0).sort((a, b) => (a.nextReviewAt || 0) - (b.nextReviewAt || 0));
      const fresh = scope.filter((e) => isNew(e)).sort((a, b) => b.addedAt - a.addedAt);
      const upcoming = scope.filter((e) => e.status !== "known" && !isDue(e)).sort((a, b) => (a.nextReviewAt || 0) - (b.nextReviewAt || 0));
      pool = [...overdue, ...fresh];
      if (!pool.length) pool = upcoming.length ? upcoming : scope.slice();
      pool = pool.slice(0, 20);
    }
    if (!pool.length) { toast("没有可复习的单词"); return; }

    rv = {
      bookId,
      mode: mode || "smart",
      queue: pool.map((e) => ({ id: e.id, retry: 0 })),
      i: 0,
      show: false,
      blindAudio: false,
      choices: null,
      pickedIdx: -1,
      spellInp: "",
      spellHintLen: 0,
      spellRes: null,
      listenPlaying: mode === "listen",
      listenStep: "idle", // idle | word | reveal | sent
      firstPassOk: new Set(),
      missedIds: new Set(),
      requeuedCount: {},
      completed: 0,
      uniqueTotal: pool.length
    };

    mountReviewModal();
    prepareCurrentCard();
    drawReview();
  }

  function closeReview(keepState) {
    stopListenTimer();
    const m = document.getElementById("vbReview");
    if (m) m.remove();
    document.body.classList.remove("vb-review-open");
    if (!keepState) { rv = null; if (isViewVisible()) render(); }
  }

  function currentItem() {
    if (!rv || rv.i >= rv.queue.length) return null;
    const slot = rv.queue[rv.i];
    const entry = store.entries.find((x) => x.id === slot.id);
    if (!entry) return null;
    return { slot, entry, task: taskModeFor(rv.mode, entry) };
  }

  function prepareCurrentCard() {
    stopListenTimer();
    if (!rv || rv.i >= rv.queue.length) return;
    const cur = currentItem();
    if (!cur) { rv.i++; prepareCurrentCard(); return; }
    rv.show = false;
    rv.pickedIdx = -1;
    rv.spellInp = "";
    rv.spellHintLen = 0;
    rv.spellRes = null;
    rv.choices = cur.task === "quiz" ? buildQuizChoices(cur.entry) : null;
    if (cur.task === "listen") {
      if (rv.listenPlaying) startListenCycle(cur.entry);
    } else if (store.prefs.autoSpeak) {
      setTimeout(() => { if (rv && currentItem() && currentItem().entry.id === cur.entry.id) playWordNow(cur.entry); }, 180);
    }
  }

  function startListenCycle(entry) {
    stopListenTimer();
    if (!rv || !rv.listenPlaying || !entry) return;
    const loops = store.prefs.listenLoop || 2;
    const ex = entry.examples[0] || {};
    rv.show = false;
    rv.listenStep = "word";
    drawReview();

    const playOnce = (n) => {
      if (!rv || !rv.listenPlaying) return;
      playWordNow(entry);
      if (n < loops) {
        listenTimer = setTimeout(() => playOnce(n + 1), 1550);
      } else {
        listenTimer = setTimeout(() => {
          if (!rv || !rv.listenPlaying) return;
          rv.show = true;
          rv.listenStep = "reveal";
          drawReview();
          if (ex.en) {
            listenTimer = setTimeout(() => {
              if (!rv || !rv.listenPlaying) return;
              rv.listenStep = "sent";
              if (window.QCAudio && ex.paperId) window.QCAudio.playSentence(ex.en, ex.paperId);
              else speak(ex.en);
              listenTimer = setTimeout(() => {
                if (!rv || !rv.listenPlaying) return;
                rv.i = (rv.i + 1) % rv.queue.length;
                prepareCurrentCard();
                drawReview();
              }, Math.min(6200, Math.max(2800, ex.en.length * 68)));
            }, 900);
          } else {
            listenTimer = setTimeout(() => {
              if (!rv || !rv.listenPlaying) return;
              rv.i = (rv.i + 1) % rv.queue.length;
              prepareCurrentCard();
              drawReview();
            }, 2200);
          }
        }, 1600);
      }
    };
    playOnce(1);
  }

  function applyRating(entry, rating) {
    const now = Date.now();
    entry.lastReview = now;
    const slot = rv.queue[rv.i];
    const reqCnt = rv.requeuedCount[entry.id] || 0;

    if (rating === "again") {
      entry.stage = 0;
      entry.status = "learning";
      entry.wrong = (entry.wrong || 0) + 1;
      entry.lapses = (entry.lapses || 0) + 1;
      entry.nextReviewAt = now + 12 * 3600e3;
      rv.missedIds.add(entry.id);
      // 科学回炉机制：错词 2~3 张后立刻在当轮重测，最多回炉 3 次，强制形成短期记忆闭环！
      if (reqCnt < 3) {
        rv.requeuedCount[entry.id] = reqCnt + 1;
        const insertAt = Math.min(rv.queue.length, rv.i + 3);
        rv.queue.splice(insertAt, 0, { id: entry.id, retry: (slot.retry || 0) + 1 });
      }
    } else if (rating === "hard") {
      entry.stage = Math.max(1, (entry.stage || 0) - 1);
      entry.status = "learning";
      entry.nextReviewAt = now + 24 * 3600e3;
      rv.missedIds.add(entry.id);
      if (reqCnt < 1) {
        rv.requeuedCount[entry.id] = reqCnt + 1;
        rv.queue.push({ id: entry.id, retry: (slot.retry || 0) + 1 });
      }
    } else if (rating === "master") {
      entry.stage = 6;
      entry.status = "known";
      entry.right = (entry.right || 0) + 1;
      entry.nextReviewAt = 0;
      if (!rv.missedIds.has(entry.id)) rv.firstPassOk.add(entry.id);
    } else {
      // good
      entry.stage = Math.min(6, (entry.stage || 0) + 1);
      entry.right = (entry.right || 0) + 1;
      entry.status = entry.stage >= 6 ? "known" : "learning";
      entry.nextReviewAt = entry.stage >= 6 ? 0 : now + SRS_HOURS[entry.stage] * 3600e3;
      if (!rv.missedIds.has(entry.id)) rv.firstPassOk.add(entry.id);
    }

    bumpReviewStat();
    rv.completed++;
    save();
    rv.i++;
    prepareCurrentCard();
    drawReview();
  }

  function drawReview() {
    const m = document.getElementById("vbReview");
    if (!m || !rv) return;
    const book = rv.bookId === "all" ? "全部单词" : (bookById(rv.bookId) || {}).name || "单词本";
    const modeNames = { smart: "智能抗遗忘闯关", card: "听音闪卡速记", quiz: "四选一急速测验", spell: "语境拼写默写", listen: "随身磨耳朵连播" };

    if (rv.i >= rv.queue.length) {
      stopListenTimer();
      const firstOk = rv.firstPassOk.size;
      const missed = [...rv.missedIds];
      const acc = rv.uniqueTotal ? Math.round((firstOk / rv.uniqueTotal) * 100) : 100;
      m.innerHTML = `<div class="vb-rv-card is-done">
        <div class="vb-rv-top">
          <span>${esc(book)} · ${modeNames[rv.mode]}完成</span>
          <button type="button" class="vb-icon-btn" data-rv-close aria-label="关闭">${window.QuanchengExamEngine.ICO.x}</button>
        </div>
        <div class="vb-rv-done">
          <div class="vb-rv-big">${acc}%</div>
          <h3>本轮 ${rv.uniqueTotal} 个生词已全部通过闭环记忆！</h3>
          <p>一次过关 <b>${firstOk}</b> 词 · 回炉巩固 <b>${missed.length}</b> 词 · 今日累计复习 <b>${store.stats.todayCount}</b> 词次。所有词已按艾宾浩斯遗忘曲线排入下一次复查日程。</p>
          <div class="vb-rv-actions">
            ${missed.length ? `<button type="button" class="btn btn-primary" data-rv-spell-missed>用「拼写默写」再测这 ${missed.length} 个易忘词 →</button>` : `<button type="button" class="btn btn-primary" data-rv-next-batch>再来一轮新词 →</button>`}
            <button type="button" class="btn" data-rv-close>返回单词本</button>
          </div>
        </div>
      </div>`;
      return;
    }

    const cur = currentItem();
    if (!cur) return;
    const { slot, entry: e, task } = cur;
    const prov = getProvenanceList(e);
    const primaryProv = prov[0] || null;
    const x = (e.examples[0] && e.examples[0].en) ? e.examples[0] : (primaryProv || e.examples[0] || {});
    const rvTraceHTML = primaryProv
      ? `<div class="vb-rv-trace"><span>${primaryProv.mine ? "收藏原卷" : "真题出处"}：<b>${esc(primaryProv.paperTitle)}</b>${primaryProv.secTitle ? ` · ${esc(primaryProv.secTitle)}` : ""}</span><button type="button" class="btn btn-xs vb-tr-go" ${traceAttrs(primaryProv, e, true)}>${ICO.trace}溯源看原卷</button></div>`
      : "";
    const pct = Math.min(100, Math.round((rv.i / rv.queue.length) * 100));
    const taskLabel = { card: "听音闪卡", quiz: "四选一识义", spell: "语境拼写", listen: "磨耳朵连播" }[task];

    let bodyHTML = "";
    if (task === "card") {
      bodyHTML = `
        <div class="vb-rv-head">
          ${rv.blindAudio && !rv.show
            ? `<div class="vb-rv-blind"><button type="button" class="btn btn-primary" data-rv-replay>${ICO.sound}先听发音，在脑中拼出这个词</button></div>`
            : `<div class="vb-rv-word">${esc(e.w)} ${sayWordHTML(e, "vb-say-word vb-say-big")}</div>${e.pos ? `<div class="vb-rv-pos">${esc(e.pos)}</div>` : ""}`}
        </div>
        ${rv.show ? `
          <div class="vb-rv-mean">${esc(e.zh || "（未填写释义）")}</div>
          ${x.en ? `<div class="vb-rv-ex">${highlight(noLead(x.en), e.w)}${saySentHTML(x)}${x.zh ? `<div class="vb-ex-zh">${highlightZh(noLead(x.zh), x.wzh || e.zh)}</div>` : ""}</div>` : ""}
          ${insightsHTML(e, false)}
          ${rvTraceHTML}
          <div class="vb-rv-rate">
            <button type="button" class="btn vb-r-again" data-rv-rate="again"><b>不认识</b><small>马上回炉重考</small></button>
            <button type="button" class="btn vb-r-hard" data-rv-rate="hard"><b>有点模糊</b><small>本轮尾再测 · 1天</small></button>
            <button type="button" class="btn btn-primary vb-r-good" data-rv-rate="good"><b>彻底记住</b><small>${e.stage >= 5 ? "升至永久掌握" : `升第 ${e.stage + 1} 阶`}</small></button>
            <button type="button" class="btn vb-r-master" data-rv-rate="master" title="非常熟的词，直接永久毕业"><b>斩词</b><small>永久毕业</small></button>
          </div>` : `
          ${x.en ? `<div class="vb-rv-ex vb-rv-hint">${rv.blindAudio ? blankSentence(x.en, e.w) : highlight(noLead(x.en), e.w)}${saySentHTML(x)}</div>` : ""}
          <div class="vb-rv-actions">
            <button type="button" class="btn" data-rv-blind>${rv.blindAudio ? "显示单词" : "盲听模式"}</button>
            <button type="button" class="btn btn-primary" data-rv-show>翻转看释义与搭配（空格）</button>
          </div>`}`;
    } else if (task === "quiz") {
      const answered = rv.pickedIdx >= 0;
      const isRight = answered && rv.choices[rv.pickedIdx] && rv.choices[rv.pickedIdx].ok;
      bodyHTML = `
        <div class="vb-rv-head">
          <div class="vb-rv-word">${esc(e.w)} ${sayWordHTML(e, "vb-say-word vb-say-big")}</div>
          ${e.pos ? `<div class="vb-rv-pos">${esc(e.pos)}</div>` : ""}
        </div>
        ${x.en ? `<div class="vb-rv-ex vb-rv-hint">${highlight(noLead(x.en), e.w)}${saySentHTML(x)}${answered && x.zh ? `<div class="vb-ex-zh">${highlightZh(noLead(x.zh), x.wzh || e.zh)}</div>` : ""}</div>` : ""}
        <div class="vb-q-opts">
          ${(rv.choices || []).map((c, idx) => {
            let cls = "";
            if (answered) {
              if (c.ok) cls = " is-ok";
              else if (idx === rv.pickedIdx) cls = " is-bad";
            }
            return `<button type="button" class="vb-q-opt${cls}" data-rv-pick="${idx}"${answered ? " disabled" : ""}><em>${String.fromCharCode(65 + idx)}</em><span>${esc(c.zh)}</span></button>`;
          }).join("")}
        </div>
        ${answered ? `
          ${insightsHTML(e, false)}
          ${rvTraceHTML}
          <div class="vb-rv-actions">
            ${isRight
              ? `<button type="button" class="btn btn-primary" data-rv-rate="good">答对升阶，下一词 →（回车）</button><button type="button" class="btn" data-rv-rate="master">太熟了·直接斩词</button>`
              : `<button type="button" class="btn btn-primary" data-rv-rate="again">记住了，稍后当轮回炉重测 →（回车）</button>`}
          </div>` : `<div class="vb-rv-keys">按键盘 1 / 2 / 3 / 4 快速选释义 · R 重播发音</div>`}`;
    } else if (task === "spell") {
      const res = rv.spellRes;
      const cleanW = e.w.trim();
      const hintPreview = rv.spellHintLen > 0 ? `${cleanW.slice(0, rv.spellHintLen)}${"_".repeat(Math.max(0, cleanW.length - rv.spellHintLen))}` : "";
      bodyHTML = `
        <div class="vb-rv-head">
          <div class="vb-sp-zh">${e.pos ? `<em>${esc(e.pos)}</em>` : ""}<b>${esc(e.zh || "听发音拼写单词")}</b></div>
          <div class="vb-sp-meta">
            <button type="button" class="btn btn-sm" data-rv-replay>${ICO.sound}听发音（R）</button>
            <span>共 <b>${cleanW.replace(/\s+/g, "").length}</b> 个字母${cleanW.includes(" ") ? ` · ${cleanW.split(/\s+/).length} 个词` : ""}</span>
            ${hintPreview ? `<span class="vb-sp-hint-pill">提示：<code>${esc(hintPreview)}</code></span>` : ""}
          </div>
        </div>
        ${x.en ? `<div class="vb-rv-ex">${res ? highlight(noLead(x.en), e.w) : blankSentence(x.en, e.w)}${x.zh ? `<div class="vb-ex-zh">${esc(noLead(x.zh))}</div>` : ""}</div>` : ""}
        <form class="vb-sp-form" data-rv-spell-form>
          <input type="text" id="vbSpellInp" class="vb-sp-inp" value="${esc(rv.spellInp)}" placeholder="输入完整英文拼写（按回车核对）" autocomplete="off" autocapitalize="off" spellcheck="false"${res ? " readonly" : ""} />
          ${!res ? `<button type="submit" class="btn btn-primary">核对拼写</button><button type="button" class="btn" data-rv-hint>提示 1 字母</button><button type="button" class="btn" data-rv-giveup>看拼写</button>` : ""}
        </form>
        ${res ? `
          <div class="mm-diff-box ${res.ok ? "is-ok" : "is-bad"}" style="text-align:left">
            <div class="mm-diff-line"><span>${res.ok ? "拼写完全正确！" : `逐字母核对（标准拼写：<b>${esc(e.w)}</b>）：`}</span><div class="mm-diff-txt" style="font-family:var(--en)">${res.html}</div></div>
          </div>
          ${insightsHTML(e, false)}
          ${rvTraceHTML}
          <div class="vb-rv-actions">
            ${res.ok
              ? `<button type="button" class="btn btn-primary" data-rv-rate="${rv.spellHintLen >= 2 ? "hard" : "good"}">${rv.spellHintLen >= 2 ? "用了提示 · 巩固 1 天，下一词 →" : "拼写过关升阶，下一词 →（回车）"}</button>`
              : `<button type="button" class="btn btn-primary" data-rv-rate="again">记牢拼写，稍后当轮回炉再默 →（回车）</button>`}
          </div>` : ""}`;
    } else if (task === "listen") {
      bodyHTML = `
        <div class="vb-rv-head">
          <div class="vb-rv-word">${esc(e.w)} ${sayWordHTML(e, "vb-say-word vb-say-big")}</div>
          ${e.pos ? `<div class="vb-rv-pos">${esc(e.pos)}</div>` : ""}
        </div>
        <div class="vb-rv-mean${rv.show ? "" : " is-dim"}">${rv.show ? esc(e.zh || "（未填写释义）") : "正在朗读，请先在脑中回想词义…"}</div>
        ${x.en ? `<div class="vb-rv-ex">${highlight(noLead(x.en), e.w)}${saySentHTML(x)}${rv.show && x.zh ? `<div class="vb-ex-zh">${highlightZh(noLead(x.zh), x.wzh || e.zh)}</div>` : ""}</div>` : ""}
        ${rv.show ? insightsHTML(e, false) : ""}
        ${rv.show ? rvTraceHTML : ""}
        <div class="vb-ls-ctrl">
          <button type="button" class="btn" data-rv-ls-step="-1">← 上一词</button>
          <button type="button" class="btn btn-primary" data-rv-ls-toggle>${rv.listenPlaying ? `${ICO.pause}暂停连播` : `${ICO.play}继续连播`}</button>
          <button type="button" class="btn" data-rv-ls-step="1">下一词 →</button>
          <button type="button" class="btn btn-sm" data-rv-ls-loop>每词读 ${store.prefs.listenLoop || 2} 遍</button>
        </div>`;
    }

    m.innerHTML = `<div class="vb-rv-card">
      <div class="vb-rv-top">
        <div class="vb-rv-meta">
          <b>${esc(modeNames[rv.mode])}</b>
          <span>第 ${rv.i + 1} / ${rv.queue.length}</span>
          <span class="sc-pill">${esc(taskLabel)} · 第 ${e.stage}/6 阶</span>
          ${slot.retry ? '<span class="vb-srs-pill is-due">错词回炉巩固</span>' : ""}
        </div>
        <div class="vb-rv-top-r">
          <button type="button" class="btn btn-xs${store.prefs.autoSpeak ? " on" : ""}" data-rv-autospeak>${store.prefs.autoSpeak ? "自动发音：开" : "自动发音：关"}</button>
          <button type="button" class="vb-icon-btn" data-rv-close aria-label="关闭">${window.QuanchengExamEngine.ICO.x}</button>
        </div>
      </div>
      <div class="vb-rv-progress"><span style="width:${pct}%"></span></div>
      ${bodyHTML}
    </div>`;

    if (task === "spell" && !rv.spellRes) {
      const inp = m.querySelector("#vbSpellInp");
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    }
  }

  function onReviewSubmit(ev) {
    if (!ev.target || !ev.target.matches("[data-rv-spell-form]")) return;
    ev.preventDefault();
    const cur = currentItem();
    if (!cur || rv.spellRes) return;
    const inp = ev.target.querySelector("#vbSpellInp");
    rv.spellInp = inp ? inp.value : "";
    const ex = cur.entry.examples[0] || {};
    const inflected = ex.en ? (matched(noLead(ex.en), cur.entry.w)[0] || "") : "";
    rv.spellRes = diffSpellHTML(rv.spellInp, cur.entry.w, inflected);
    playWordNow(cur.entry);
    drawReview();
  }

  function onReviewClick(ev) {
    const t = ev.target;
    const op = t.closest("[data-vb-open]");
    if (op) { jumpToSourceFromEl(op); return; }
    if (t.closest("[data-rv-close]") || t.id === "vbReview") { pausedReview = null; closeReview(); return; }
    if (t.closest("[data-rv-autospeak]")) { store.prefs.autoSpeak = !store.prefs.autoSpeak; save(); drawReview(); return; }
    if (t.closest("[data-rv-replay]")) { const c = currentItem(); if (c) playWordNow(c.entry); return; }
    if (t.closest("[data-rv-blind]")) { rv.blindAudio = !rv.blindAudio; drawReview(); return; }
    if (t.closest("[data-rv-show]")) { rv.show = true; drawReview(); return; }
    const rate = t.closest("[data-rv-rate]");
    if (rate) { const c = currentItem(); if (c) applyRating(c.entry, rate.dataset.rvRate); return; }
    const pick = t.closest("[data-rv-pick]");
    if (pick && rv.pickedIdx < 0) {
      rv.pickedIdx = Number(pick.dataset.rvPick);
      const c = currentItem();
      if (c) playWordNow(c.entry);
      drawReview();
      return;
    }
    if (t.closest("[data-rv-hint]")) {
      const c = currentItem();
      if (c) {
        rv.spellHintLen = Math.min(c.entry.w.length, (rv.spellHintLen || 0) + 1);
        const inp = document.getElementById("vbSpellInp");
        if (inp) rv.spellInp = inp.value;
        drawReview();
      }
      return;
    }
    if (t.closest("[data-rv-giveup]")) {
      const c = currentItem();
      if (c) {
        rv.spellRes = { ok: false, html: `<span class="mm-err">${esc(c.entry.w)}</span>` };
        playWordNow(c.entry);
        drawReview();
      }
      return;
    }
    if (t.closest("[data-rv-ls-toggle]")) {
      rv.listenPlaying = !rv.listenPlaying;
      if (rv.listenPlaying) { const c = currentItem(); if (c) startListenCycle(c.entry); }
      else { stopListenTimer(); drawReview(); }
      return;
    }
    const lsStep = t.closest("[data-rv-ls-step]");
    if (lsStep) {
      const d = Number(lsStep.dataset.rvLsStep);
      rv.i = (rv.i + d + rv.queue.length) % rv.queue.length;
      prepareCurrentCard();
      drawReview();
      return;
    }
    if (t.closest("[data-rv-ls-loop]")) {
      store.prefs.listenLoop = (store.prefs.listenLoop || 2) === 2 ? 1 : 2;
      save();
      drawReview();
      return;
    }
    if (t.closest("[data-rv-spell-missed]")) { openStudyStudio(rv.bookId, "spell", [...rv.missedIds]); return; }
    if (t.closest("[data-rv-next-batch]")) { openStudyStudio(rv.bookId, rv.mode); }
  }

  document.addEventListener("keydown", (e) => {
    if (!rv || !document.getElementById("vbReview") || rv.i >= rv.queue.length) return;
    const cur = currentItem();
    if (!cur) return;
    const inInput = /INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || "");

    if (e.key.toLowerCase() === "r" && !inInput) { e.preventDefault(); playWordNow(cur.entry); return; }

    if (cur.task === "card" && !inInput) {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!rv.show) { rv.show = true; drawReview(); } }
      else if (rv.show && (e.key === "1" || e.key === "ArrowLeft")) { e.preventDefault(); applyRating(cur.entry, "again"); }
      else if (rv.show && (e.key === "2" || e.key === "ArrowDown")) { e.preventDefault(); applyRating(cur.entry, "hard"); }
      else if (rv.show && (e.key === "3" || e.key === "ArrowRight")) { e.preventDefault(); applyRating(cur.entry, "good"); }
      else if (rv.show && e.key === "4") { e.preventDefault(); applyRating(cur.entry, "master"); }
    } else if (cur.task === "quiz" && !inInput) {
      if (rv.pickedIdx < 0 && /^[1-4a-dA-D]$/.test(e.key)) {
        const idx = /^[1-4]$/.test(e.key) ? Number(e.key) - 1 : e.key.toLowerCase().charCodeAt(0) - 97;
        if (rv.choices && rv.choices[idx]) { e.preventDefault(); rv.pickedIdx = idx; playWordNow(cur.entry); drawReview(); }
      } else if (rv.pickedIdx >= 0 && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        const ok = rv.choices[rv.pickedIdx] && rv.choices[rv.pickedIdx].ok;
        applyRating(cur.entry, ok ? "good" : "again");
      }
    } else if (cur.task === "spell") {
      if (rv.spellRes && e.key === "Enter") {
        e.preventDefault();
        applyRating(cur.entry, rv.spellRes.ok ? (rv.spellHintLen >= 2 ? "hard" : "good") : "again");
      }
    }
  });

  // ==================== 对外接口 ====================
  window.QuanchengVocab = {
    matched,
    isSaved,
    render,
    count: () => store.entries.length,
    openView,
    lookup,
    openStudyStudio,
    returnFromTrace
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", updateBadges); else updateBadges();
})();
