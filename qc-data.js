/**
 * 泉城题库 · 试卷按需加载
 * 首页只有 data/index.js 里的卡片信息；打开、导出或练习某套试卷时，才加载它的题目（papers/）和配图（data/vis/）。
 */
(function () {
  const IDX = window.QC_INDEX || { papers: [], questions: 0, visuals: 0 };
  const byId = new Map(), pending = new Map();
  const early = window.JINAN_PAPERS || [];
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const MAP = (window.JINAN_PAPER_VISUAL_MAP = window.JINAN_PAPER_VISUAL_MAP || { sections: {}, questions: {}, options: {}, answers: {} });
  const list = (window.JINAN_PAPERS = IDX.papers.slice());
  list.forEach((p) => byId.set(p.id, p));
  let extra = 0;
  // 试卷文件用 window.JINAN_PAPERS.push(...) 登记：已在索引里的补进原卡片对象，索引里没有的按新试卷追加
  const take = (p) => {
    if (!p || !p.id) return;
    const stub = byId.get(p.id);
    if (!stub) { byId.set(p.id, p); Array.prototype.push.call(list, p); p._full = true; p._extra = true; extra++; return; }
    if (stub._full) return;
    Object.keys(p).forEach((k) => { if (!(k in stub)) stub[k] = p[k]; });
    stub._full = true;
  };
  list.push = function () { for (const p of arguments) take(p); return list.length; };
  early.forEach(take);

  function script(src) {
    return new Promise((ok, fail) => {
      const s = document.createElement("script");
      s.src = src; s.async = true; s.onload = () => { s.remove(); ok(); }; s.onerror = () => { s.remove(); fail(new Error("加载失败：" + src)); };
      document.head.appendChild(s);
    });
  }
  // analysis/<id>.js 里的精讲内容（解析、逐句翻译、作文指导）并进试卷对象，不改动试卷原文件
  function applyAna(p) {
    const a = (window.QC_ANA || {})[p.id];
    if (!a || p._ana) return;
    p._ana = true;
    (p.sections || []).forEach((s) => {
      const x = a.s && a.s[s.id];
      if (s.handout && !a.keepHandout) delete s.handout; // 逐题精讲已包含，旧讲义不再重复显示
      if (x) { Object.assign(s, x); if (x.essay) s.modelEssay = [x.essay.title, ...x.essay.paras.map((y) => y[0].replace(/\*\*/g, ""))].join("\n\n"); }
      (s.questions || []).forEach((q) => { const y = a.q && (a.q[`${s.id}|${q.num}`] || a.q[q.num]); if (y) q.solution = y; });
    });
  }
  // data/en/<id>.js：英语每道题的线索对应、选项讲解、完形的单词和例句
  // 旧讲解里的行话换成零基础也能懂的说法（新讲法的稿子本来就不写这些词）
  const PLAIN = [
    [/(没有(?:提|说|写|讲|建议|比较|出现|这|交代|涉及)[^。；\n，]*)，(?:属于|是|完全是|纯属)?[“]?无中生有[”]?/g, "$1"], [/只说([^，。；]{1,8}?)(?:是|属于)以偏概全/g, "只说$1，就只说了一部分"],
    [/原词、同义词或反义词复现/g, "同一个词、意思相近或相反的词"], [/原词(?:复现)?(?:或|与|和|、)同义(?:词)?复现/g, "相同或意思相近的词"], [/([两二三四多几\d])次原词复现/g, "同一个词出现$1次，"],
    [/同义或原词复现|原词或同义复现/g, "相同或意思相近的词"], [/同义(?:词)?复现/g, "换个说法再次出现"], [/多次(?:原词)?复现/g, "多次出现"], [/复现讲义/g, "词语重复讲义"], [/上文(?:原词)?复现/g, "上文出现过"],
    [/(与|和)([^，。；：\n与和]{2,60}?) ?原词复现/g, "$1$2 是同一个词"], [/(与|和)((?:前|后|上|下|段|选项)[^，。；：\n与和]{2,60}?) ?复现/g, "$1$2 是同一个词"],
    [/原词复现与代词衔接/g, "同一个词再次出现，代词接着上文"],
    [/原词、同根词或同义词复现/g, "相同的词、同一家族的词或意思相近的词"],
    [/原词复现(?:或|和)(?:简单)?同义(?:替换|转换)/g, "用原来的词，或者换一个意思相近的词"], [/同根复现/g, "是同一家族的词"],
    [/([A-Za-z’'ʼ”"）]) ?原词复现/g, "$1 再次出现"], [/(句|文|段|中|里)原词复现/g, "$1再次出现"], [/原词复现线索/g, "同一个词再次出现的线索"], [/原词复现/g, "同一个词再次出现"], [/复现(?= ?[A-Za-z“])/g, "又用了"], [/复现词/g, "再次出现的词"], [/复现型/g, "照搬型"], [/复现与指代/g, "词的重复和代词所指"], [/复现/g, "再次出现"],
    [/同义(?:替换|转换)为/g, "换了一种说法，变成"], [/(注意|找|抓|警惕|理解|掌握)同义(?:替换|转换)/g, "$1意思相同、说法不同的词"], [/同义(?:替换|转换)是/g, "意思相同、说法不同的词是"], [/的同义(?:替换|转换)/g, "的另一种说法"], [/同义(?:替换|转换)/g, "意思相同、说法不同"],
    [/首尾呼应/g, "开头和结尾互相对应"], [/承上启下/g, "连接上文和下文"],
    [/(?:属于|是)?张冠李戴(?:式|型|类)?的?(干扰项|选项|陷阱)/g, "是弄错了对象的$1"], [/([，—：])\s*(?:是|属于|都是|也是)?张冠李戴(?=[，。；、”（\n]|$)/g, "$1把甲的事说成了乙的事"], [/张冠李戴/g, "弄错对象"],
    [/(?:属于|是)([“”]?)以偏概全([“”]?)/g, "只说了一部分"], [/以偏概全/g, "只说了一部分"], [/(?:又|都|就)?(?:是|属于)([“]?)无中生有([”]?)/g, "原文没有说过"], [/无中生有/g, "原文没有说过"], [/偷换概念/g, "把一个东西换成了另一个"],
    [/合适的指代对象/g, "它能指的词"], [/ ?的指代对象/g, "所指的词"], [/指代对象/g, "所指的词"],
    [/可以回指的名词/g, "能被代词代替的名词"], [/回指词/g, "代替前文的词"], [/(要|能|可以|用来|用 [A-Za-z]+ )回指/g, "$1指"], [/回指/g, "指的是"],
  ];
  const plain = (t) => (typeof t === "string" && /复现|同义|呼应|承上|张冠|以偏|无中|偷换|指代对象|回指/.test(t) ? PLAIN.reduce((x, [re, to]) => x.replace(re, to), t) : t);
  function plainEn(p) {
    const deep = (v) => (typeof v === "string" ? plain(v) : Array.isArray(v) ? v.map(deep) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deep(x)])) : v);
    (p.sections || []).forEach((s) => { if (s.handout) s.handout = deep(s.handout); (s.questions || []).forEach((q) => { if (q.analysis) q.analysis = deep(q.analysis); }); });
  }
  // 讲解里只讲题：不写答案、图片是从哪里来的。题目原文（题干、文章、选项、译文）不动
  const NOSRC = [
    [/原?官方(?=参考|标准|给出|并列|评分|评价|阅卷|采分|扣分|示例|解答|解析|详解|印刷|作图|意见|范文|例文|作文|译文|全篇|细则|逐分|辅助|红线|步骤|满分|双色|双口径|样题|括号|规范|详细|推荐|计算题|听力|五档|一档|等级|原版|电子|\d+ ?[页分])/g, ""],
    [/官方答案|官答/g, "参考答案"], [/官方(?=亦|也|同样|同时|认可|接受|明确|规定)/g, "评分标准"],
    [/原卷(?: ?4K)? ?扫描(?:件|版|卷)|原扫描(?:件|版|卷)/g, "原卷"], [/(?:纯白底?|高清|清晰|超清|洁净)?(?:无|去)水印/g, ""],
  ];
  const nosrc = (t) => (/官方|官答|扫描|水印/.test(t) ? NOSRC.reduce((x, [re, to]) => x.replace(re, to), t) : t);
  const nosrcExam = (t) => (/官方评分|扫描/.test(t) ? t.replace(/官方(?=评分)/g, "").replace(NOSRC[3][0], "原卷") : t);
  const EXAM = /^(?:id|passage|passages|material|materials|text|stem|options|translation|stemZh|optionsZh|shortTitle|sourceOrg|src|en|zh|w)$/;
  function tidySource(p) {
    const deep = (v) => { if (typeof v === "string") return nosrc(v); if (!v || typeof v !== "object") return v; Object.keys(v).forEach((k) => { if (!EXAM.test(k)) v[k] = deep(v[k]); else if (typeof v[k] === "string") v[k] = nosrcExam(v[k]); }); return v; };
    deep(p.sections || []);
    // 讲解最后再写一遍“参考答案：……”，和上面的答案一样的就去掉
    const same = (x) => String(x || "").replace(/\*\*|\s|[。.]+$/g, "");
    (p.sections || []).forEach((x) => (x.questions || []).forEach((q) => { if (typeof q.analysis === "string") q.analysis = q.analysis.replace(/([\s\S]{12})\s*(?:\*\*)?参考答案(?:\*\*)?\s*[：:]\s*([^\n：:]{1,90}?)\s*[。.]?\s*$/, (m, h, b) => (same(b) === same(String(q.answer || "").split("|")[0]) ? h : m)); }));
    if (p.summary) p.summary = nosrc(p.summary); if (p.sourceNote) p.sourceNote = nosrc(p.sourceNote);
  }
  function applyEn(p) {
    const a = (window.QC_EN || {})[p.id]; if (!a) return;
    (p.sections || []).forEach((s) => {
      (s.questions || []).forEach((q) => { if (a[q.num] && (s.translation || []).length) q.enx = a[q.num]; });
      (s.translation || []).forEach((t, i) => (t.words || []).forEach((w) => { const z = (a.zw || {})[`${s.id}|${i + 1}|${w.w}`]; if (z != null) w.zx = z; }));
    });
  }
  function load(id) {
    const p = byId.get(id);
    if (!p) return Promise.reject(new Error("没有找到这套试卷"));
    if (p._full && (p._ready || p._extra)) { window.QCCore.normalizePaper(p); return Promise.resolve(p); }
    if (pending.has(id)) return pending.get(id);
    const job = Promise.all([p._full ? null : script(`${p.src}?v=${p.v}`), p.vis ? script(`data/vis/${id}.js?v=${p.v}`) : null, p.ana ? script(`analysis/${id}.js?v=${p.ana}`).catch(() => null) : null, p.en ? script(`data/en/${id}.js?v=${p.en}`).catch(() => null) : null])
      .then(() => { if (!p._full) throw new Error("试卷内容为空"); p._ready = true; applyAna(p); window.QCCore.normalizePaper(p); if (/英语/.test(p.subject || "")) plainEn(p); applyEn(p); tidySource(p); pending.delete(id); return p; })
      .catch((e) => { pending.delete(id); throw e; });
    pending.set(id, job);
    return job;
  }
  let bankJob = null, zujuanJob = null, memoJob = null, schoolsJob = null, hsJob = null, admJob = null;
  window.QCData = {
    index: IDX, load, get: (id) => byId.get(id),
    vis(ill, map) {
      Object.assign(window.JINAN_ILLUSTRATIONS, ill);
      Object.keys(map || {}).forEach((k) => { MAP[k] = Object.assign(MAP[k] || {}, map[k]); });
    },
    bank: () => bankJob || (bankJob = script(`data/bank.js?v=${IDX.built}-${IDX.papers.length}`).then(() => window.QC_BANK, (e) => { bankJob = null; throw e; })),
    zujuan: () => zujuanJob || (zujuanJob = script(`data/zujuan.js?v=${IDX.built}-${IDX.papers.length}-2`).then(() => window.QC_ZUJUAN, (e) => { zujuanJob = null; throw e; })),
    memorize: () => memoJob || (memoJob = script(`data/memorize.js?v=${IDX.built}-1`).then(() => window.QC_MEMORIZE, (e) => { memoJob = null; throw e; })),
    schools: () => schoolsJob || (schoolsJob = script(`data/schools.js?v=${IDX.built}-${IDX.papers.length}-3`).then(() => window.QC_SCHOOLS, (e) => { schoolsJob = null; throw e; })),
    admission: () => admJob || (admJob = script(`data/admission.js?v=${IDX.built}-${IDX.papers.length}-1`).then(() => window.QC_ADMISSION, (e) => { admJob = null; throw e; })),
    highschools: () => hsJob || (hsJob = script(`data/highschools.js?v=${IDX.built}-${IDX.papers.length}-5`).then(() => window.QC_HIGHSCHOOLS, (e) => { hsJob = null; throw e; })),
    // 直接用 <script> 引入、还没写进索引的新试卷：补加载总配图文件，保证照常可用
    ready: () => (extra ? ["illustrations-g7.js", "illustrations-g8.js", "illustrations-g9.js", "illustrations-phy9.js", "illustrations-zk-sit.js", "illustrations-hd-overrides.js"].reduce((j, f) => j.then(() => script(f)), Promise.resolve()).then(() => { list.forEach((p) => { if (p._extra) window.QCCore.normalizePaper(p); }); }).catch(() => {}) : Promise.resolve())
  };
})();
