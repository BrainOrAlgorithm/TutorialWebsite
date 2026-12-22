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
      .then(() => { if (!p._full) throw new Error("试卷内容为空"); p._ready = true; applyAna(p); window.QCCore.normalizePaper(p); applyEn(p); pending.delete(id); return p; })
      .catch((e) => { pending.delete(id); throw e; });
    pending.set(id, job);
    return job;
  }
  let bankJob = null;
  window.QCData = {
    index: IDX, load, get: (id) => byId.get(id),
    vis(ill, map) {
      Object.assign(window.JINAN_ILLUSTRATIONS, ill);
      Object.keys(map || {}).forEach((k) => { MAP[k] = Object.assign(MAP[k] || {}, map[k]); });
    },
    bank: () => bankJob || (bankJob = script(`data/bank.js?v=${IDX.built}-${IDX.papers.length}`).then(() => window.QC_BANK, (e) => { bankJob = null; throw e; })),
    // 直接用 <script> 引入、还没写进索引的新试卷：补加载总配图文件，保证照常可用
    ready: () => (extra ? ["illustrations-g7.js", "illustrations-g8.js", "illustrations-g9.js", "illustrations-phy9.js", "illustrations-zk-sit.js", "illustrations-hd-overrides.js"].reduce((j, f) => j.then(() => script(f)), Promise.resolve()).then(() => { list.forEach((p) => { if (p._extra) window.QCCore.normalizePaper(p); }); }).catch(() => {}) : Promise.resolve())
  };
})();
