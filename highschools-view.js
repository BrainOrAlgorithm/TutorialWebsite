/**
 * 泉城题库 · 济南高中学府（独立分版）与 初升高路径参考仪
 * 1) 严格核自济南市教育局 2024-2026 官方统招线、位次、2026免中考综合评价招生（原推荐生，12校1392名额）
 * 2) 严格核自教育部阳光高考平台保送生公示、中国科协五大学科奥赛官方公示、C9/985优质生源基地授牌及山东2024-2026高考控制线，绝不杜撰升学率%
 * 3) 内置济南中考660分制6科逐科诊断、分差拆解补分规划与全站716套真题精准配卷引擎
 */
(function () {
  const D = window.QCData, E = window.QuanchengExamEngine;
  const PAPERS = window.JINAN_PAPERS || [];
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const arr = (v) => (Array.isArray(v) ? v : []);

  const DISTRICTS = ["历下区", "市中区", "槐荫区", "天桥区", "历城区", "高新区", "章丘区", "长清区"];
  const ZONES = ["市区统招", "章丘区招生", "长清区招生", "面向全市"];
  const TIER_CLS = { "泉城领航": "t1", "区域名校": "t2", "口碑强校": "t3", "特色学府": "t4", "区域骨干": "t5" };
  const DIST_SLUG = {
    "历下区": "lixia", "市中区": "shizhong", "槐荫区": "huaiyin", "天桥区": "tianqiao",
    "历城区": "licheng", "高新区": "gaoxin", "章丘区": "zhangqiu", "长清区": "changqing"
  };
  const SCORE_BANDS = [
    { key: "575+", label: "575分以上", sub: "顶尖领航", min: 575, max: 660 },
    { key: "560-574", label: "560–574分", sub: "省市重高", min: 560, max: 574 },
    { key: "535-559", label: "535–559分", sub: "优质公办", min: 535, max: 559 },
    { key: "500-534", label: "500–534分", sub: "公办主力", min: 500, max: 534 },
    { key: "460-499", label: "460–499分", sub: "稳健公办", min: 460, max: 499 },
    { key: "below460", label: "459分及以下", sub: "过线及民办", min: 250, max: 459 }
  ];

  // 济南中考660分制6科元数据（官方计分公式：语150+数150+英150+物100*0.9四舍五入+化100*0.6四舍五入+体60）
  const SUB_META = [
    { key: "cn",   name: "语文", rawMax: 150, weight: 1.0, maxWeighted: 150, capMax: 138, gainCap: 18, elasticity: 0.72, paperSub: "语文", tip: "主攻古诗文默写与文言文实词零失分，现代文按题型套用答题规范，作文打磨2–3篇万能高分素材。" },
    { key: "math", name: "数学", rawMax: 150, weight: 1.0, maxWeighted: 150, capMax: 145, gainCap: 28, elasticity: 1.18, paperSub: "数学", tip: "先保选填前14题与基础解答题全对，再集中攻坚二次函数、圆与几何综合倒数两题的第一二问。" },
    { key: "en",   name: "英语", rawMax: 150, weight: 1.0, maxWeighted: 150, capMax: 145, gainCap: 26, elasticity: 1.15, paperSub: "英语", tip: "配合本站「单词本」高频复盘阅读完形生词，听力与阅读A/B篇追求零失分，写作背熟高级句型模板。" },
    { key: "phy",  name: "物理", rawMax: 100, weight: 0.9, maxWeighted: 90,  capMax: 96,  gainCap: 24, elasticity: 1.12, paperSub: "物理", tip: "济南物理卷面×0.9计入（提10分卷面=总分+9分！），重点突破力学压强浮力、电学动态电路与实验探究。" },
    { key: "chem", name: "化学", rawMax: 100, weight: 0.6, maxWeighted: 60,  capMax: 96,  gainCap: 24, elasticity: 1.25, paperSub: "化学", tip: "九年级新开学科周期短见效极快（卷面×0.6计入），紧抓化学方程式配平、酸碱盐框图推断与实验细节。" },
    { key: "pe",   name: "体育", rawMax: 60,  weight: 1.0, maxWeighted: 60,  capMax: 60,  gainCap: 15, elasticity: 1.60, paperSub: "",     tip: "体育满分60分按原始分直计总分，是性价比最高的“必拿分”！考前坚持长跑与选考项目规范达标训练。" }
  ];

  function calcTotalFromSubs(subs) {
    return (Number(subs.cn) || 0)
      + (Number(subs.math) || 0)
      + (Number(subs.en) || 0)
      + Math.round((Number(subs.phy) || 0) * 0.9)
      + Math.round((Number(subs.chem) || 0) * 0.6)
      + (Number(subs.pe) || 0);
  }

  function subsFromTotal(total) {
    const t = Math.max(300, Math.min(660, Math.round(Number(total) || 545)));
    const pe = t >= 520 ? 58 : (t >= 450 ? 56 : 54);
    const acad = Math.max(240, t - pe); // out of 600 weighted
    const r = Math.min(0.98, Math.max(0.42, acad / 600));
    const subs = {
      cn:   Math.min(150, Math.max(40, Math.round(150 * Math.min(0.92, r * 0.96)))),
      math: Math.min(150, Math.max(40, Math.round(150 * Math.min(0.97, r * 1.01)))),
      en:   Math.min(150, Math.max(40, Math.round(150 * Math.min(0.97, r * 1.02)))),
      phy:  Math.min(100, Math.max(30, Math.round(100 * Math.min(0.97, r * 1.00)))),
      chem: Math.min(100, Math.max(30, Math.round(100 * Math.min(0.97, r * 1.01)))),
      pe
    };
    // 微调语文/数学使6科折算总分精确等于t
    let diff = t - calcTotalFromSubs(subs);
    if (diff !== 0) {
      const nextCn = Math.min(150, Math.max(30, subs.cn + diff));
      subs.cn = nextCn;
      diff = t - calcTotalFromSubs(subs);
      if (diff !== 0) subs.math = Math.min(150, Math.max(30, subs.math + diff));
    }
    return subs;
  }

  const HS = { q: "", band: "", zone: "", district: "", nature: "", tier: "", onlyPilot: false, onlyGaokao: false, onlyBases: false, sort: "score26", view: "cards", map3d: true, mapScope: "all", focusId: "" };
  const PATH = { juniorId: "", juniorQuery: "", seniorId: "", score: 545, rankTier: "top15", subs: subsFromTotal(545) };

  let RAW = null, LIST = [], BY_ID = new Map();
  let GUIDE = { y2024: 450, y2025: 460, y2026: 435, full: 660 };
  let GK_LINES = { full: 750, y2026: { special: 525, specialRank: 146675, tier1: 442, tier1Rank: 355637, tier2: 150 }, y2025: { special: 521, tier1: 441, tier2: 150 }, y2024: { special: 521, tier1: 444, tier2: 150 }, note: "" };
  let ZP_INFO = null;
  let bound = false, rootEl = null, curMode = "", curId = "";

  function getHelpers() { return window.QCSchools && window.QCSchools._h ? window.QCSchools._h : null; }

  function hasC9or985Bases(sc) {
    const g = sc && sc.gaokao;
    return Boolean(g && (arr(g.c9Bases).length || arr(g.key985Bases).length || g.boyaOrTsinghua));
  }

  function hasGaokaoHighlight(sc) {
    const g = sc && sc.gaokao;
    return Boolean(g && (g.hasBaosong || g.hasOlympiad));
  }

  async function ensureLoaded() {
    if (RAW) return RAW;
    const raw = await D.highschools();
    RAW = raw || { schools: [] };
    if (RAW.guidanceLines) GUIDE = Object.assign({}, GUIDE, RAW.guidanceLines);
    if (RAW.shandongGaokaoLines) GK_LINES = Object.assign({}, GK_LINES, RAW.shandongGaokaoLines);
    if (RAW.zongping2026) ZP_INFO = RAW.zongping2026;
    LIST = (RAW.schools || []).map((x) => {
      const o = Object.assign({}, x);
      const gk = o.gaokao || {};
      o._hay = [
        o.name, o.shortName, ...arr(o.aliases), o.district, (o.district || "").replace(/[区县]$/, ""),
        o.subArea, o.admissionZone, o.nature, o.group, o.tier, o.address, ...arr(o.campuses),
        ...arr(o.tags), ...arr(o.honors), o.summary,
        gk.boyaOrTsinghua, ...arr(gk.c9Bases), ...arr(gk.key985Bases), ...arr(gk.otherKeyBases)
      ].filter(Boolean).join(" ").toLowerCase();
      return o;
    });
    BY_ID = new Map();
    LIST.forEach((x) => BY_ID.set(x.id, x));
    return RAW;
  }

  function latestScore(sc) {
    const s = sc.scores || {};
    if (typeof s.y2026 === "number") return { y: 2026, v: s.y2026, g: GUIDE.y2026 };
    if (typeof s.y2025 === "number") return { y: 2025, v: s.y2025, g: GUIDE.y2025 };
    if (typeof s.y2024 === "number") return { y: 2024, v: s.y2024, g: GUIDE.y2024 };
    return null;
  }

  function isNormal660(sc) { return !sc.scoreType || sc.scoreType === "统招文化分"; }

  function scoreSortVal(sc) {
    if (!isNormal660(sc)) {
      const s = sc.scores || {};
      return (s.y2026 || s.y2025 || s.y2024) ? 584 : 0;
    }
    const s = sc.scores || {};
    return (typeof s.y2026 === "number" ? s.y2026 : (typeof s.y2025 === "number" ? s.y2025 - 20 : (typeof s.y2024 === "number" ? s.y2024 - 10 : 0)));
  }

  function topTabsHTML(active) {
    const H = getHelpers();
    const jCnt = H ? H.juniorCount() : 220;
    const sCnt = LIST.length;
    return `<div class="sc-mode-tabs" role="tablist" aria-label="学段与升学工具切换">
      <a href="#/schools" role="tab" aria-selected="${active === "junior"}" class="sc-mode-tab${active === "junior" ? " on" : ""}">初中学府 <i>${jCnt} 所</i></a>
      <a href="#/schools/hs" role="tab" aria-selected="${active === "senior"}" class="sc-mode-tab${active === "senior" ? " on" : ""}">高中学府 <i>${sCnt ? `${sCnt} 所` : "独立分版"}</i></a>
      <a href="#/schools/path" role="tab" aria-selected="${active === "path"}" class="sc-mode-tab is-accent${active === "path" ? " on" : ""}">路径与提分</a>
      <a href="#/schools/policy" role="tab" aria-selected="${active === "policy"}" class="sc-mode-tab${active === "policy" ? " on" : ""}">初升高政策解读</a>
    </div>`;
  }

  function hsDisclaimerHTML() {
    const y26 = GK_LINES.y2026 || {}, y25 = GK_LINES.y2025 || {}, y24 = GK_LINES.y2024 || {};
    return `<details class="sc-policy">
      <summary><b>济南中考批次、2026 免中考综评与山东高考控制线口径说明（2024–2026）</b><span>中考满分 660 · 高考满分 750 · 点击展开</span></summary>
      <ul>
        <li><b>济南中考计分（满分 660）：</b>语文 150 + 数学 150 + 英语 150 + 物理（卷面 100×0.9 四舍五入，满分 90）+ 化学（卷面 100×0.6 四舍五入，满分 60）+ 体育 60；济南外国语学校另含 150 分外语自主测试综合成绩。</li>
        <li><b>济南历年普高指导线：</b>2024 年 <b>450 分</b>，2025 年 <b>460 分</b>，2026 年 <b>435 分</b>；第一批次含<b>综合评价招生试点（2026 年起由原 12 所推荐生转型，总计划由 841 人扩容至 1,392 人，5 月中旬笔试+面试录取即免中考）</b>与<b>指标生（2026 起 3 个平行志愿，优质公办不低于 60%）</b>。</li>
        <li><b>山东省普通高考官方控制线（满分 750，sdzk.cn）：</b>山东自 2020 年实行“3+3”新高考，已取消一本/二本/三本，改划特招线与一段线（本科线）——<b>2026 年特招线 ${y26.special || 525} 分（位次约 ${y26.specialRank ? y26.specialRank.toLocaleString() : "146,675"}）、一段线 ${y26.tier1 || 442} 分</b>；2025 年 ${y25.special || 521} / ${y25.tier1 || 441}；2024 年 ${y24.special || 521} / ${y24.tier1 || 444}（二段线均为 150 分）。</li>
        <li><b>为何不列各校 985/211 比率与“高考状元”？</b>教育部及山东省教育厅“三个严禁”明令禁止公布与炒作各校升学率、高考喜报与状元，省招考院亦不向高中批量提供录取去向。本站严格采用<b>教育部阳光高考保送生公示、中国科协五大学科奥赛官方公示、C9/985 高校优质生源基地授牌</b>三类 100% 真实可核数据。</li>
      </ul>
    </details>
    <aside class="sc-note" aria-label="高中学府数据声明">
      <b>数据严谨声明</b>
      <p>本栏目所有中考分数线、2026 最低位次、2026 综合评价招生名额（1,392 人）、阳光高考保送生记录、五大学科奥赛奖牌与 C9/985 优质生源基地授牌均严格核自官方公开渠道；未单列公示的数据一律留空或标注“批次统筹”，<b>绝不估算或杜撰任何分数与升学率百分比</b>。</p>
    </aside>`;
  }

  // ==================== 高中学府 3D 地图 ====================
  function hsMapHTML() {
    const H = getHelpers();
    const GEO = H ? H.geo() : null;
    if (!GEO) return "";
    const focused = HS.focusId ? BY_ID.get(HS.focusId) : null;
    const counts = {};
    LIST.forEach((x) => { counts[x.district] = (counts[x.district] || 0) + 1; });
    const activeDist = focused ? focused.district : (HS.district || "");
    const hasActive = Boolean(activeDist);
    const { vb, k } = H.computeViewBox(HS.district, focused, HS.mapScope);
    const fsLabel = Math.max(8.5, Math.min(20.5, 20.0 * k));
    const fsSub = Math.max(6.4, Math.min(14.2, 13.8 * k));
    const sw = Math.max(0.65, 1.55 * k);
    const pinR = Math.max(3.2, Math.min(6.0, 5.8 * k));
    const focusR = Math.max(4.6, Math.min(8.2, 7.8 * k));
    const extrudeDy = Math.max(5.5, Math.min(16, 15.5 * k));
    const extrudeDx = Math.max(2, Math.min(6, 5.2 * k));

    const pins = hsFiltered().filter((x) => x.lng != null && x.lat != null);
    if (focused && !pins.some((x) => x.id === focused.id)) pins.unshift(focused);

    const districtBlocks = (GEO.districts || []).map((d) => {
      const slug = DIST_SLUG[d.name] || "lixia";
      const isOn = activeDist === d.name;
      const isDim = hasActive && !isOn && !(activeDist === "高新区" && (d.name === "历城区" || d.name === "历下区"));
      const cnt = counts[d.name] || 0;
      return `<g class="sc-dblock d-${slug}${isOn ? " is-on" : ""}${isDim ? " is-dim" : ""}" data-hs-map-dist="${esc(d.name)}" tabindex="0" role="button" aria-label="${esc(d.name)}，${cnt} 所高中">
        <title>${esc(d.name)} · ${cnt} 所高中学府（点击筛选）</title>
        <path class="sc-dside" d="${d.d}" transform="translate(${(extrudeDx * 0.65).toFixed(1)},${(extrudeDy * 0.72).toFixed(1)})"/>
        <path class="sc-dpath" d="${d.d}" stroke-width="${(isOn ? sw * 1.55 : sw).toFixed(2)}"/>
      </g>`;
    }).join("");

    const extrudePaths = (GEO.districts || []).map((d) => `<path d="${d.d}"/>`).join("");
    const labels = (GEO.districts || []).map((d) => {
      const cnt = counts[d.name] || 0;
      const isOn = activeDist === d.name;
      const isDim = hasActive && !isOn;
      return `<g class="sc-dlabel${isOn ? " is-on" : ""}${isDim ? " is-dim" : ""}" data-hs-map-dist="${esc(d.name)}">
        <text class="sc-dname" x="${d.lx}" y="${d.ly}" font-size="${fsLabel.toFixed(1)}" stroke-width="${(fsLabel * 0.24).toFixed(1)}">${esc(d.name.replace(/[区县]$/, ""))}</text>
        ${cnt ? `<text class="sc-dcnt" x="${d.lx}" y="${(d.ly + fsLabel * 0.98).toFixed(1)}" font-size="${fsSub.toFixed(1)}" stroke-width="${(fsSub * 0.24).toFixed(1)}">${cnt} 所</text>` : ""}
      </g>`;
    }).join("");

    const zoneNodes = (GEO.zones || []).map((z) => {
      const cnt = counts[z.name] || 0;
      const isOn = activeDist === z.name;
      const pillW = Math.max(46, 6.2 * fsLabel), pillH = fsLabel * 1.62, rx = pillH / 2;
      return `<g class="sc-zone d-gaoxin${isOn ? " is-on" : ""}" data-hs-map-dist="${esc(z.name)}" tabindex="0" role="button">
        <rect class="sc-zone-shadow" x="${(z.lx - pillW / 2 + 1.5 * k).toFixed(1)}" y="${(z.ly - pillH / 2 + 3.2 * k).toFixed(1)}" width="${pillW.toFixed(1)}" height="${pillH.toFixed(1)}" rx="${rx.toFixed(1)}"/>
        <rect class="sc-zone-pill" x="${(z.lx - pillW / 2).toFixed(1)}" y="${(z.ly - pillH / 2).toFixed(1)}" width="${pillW.toFixed(1)}" height="${pillH.toFixed(1)}" rx="${rx.toFixed(1)}" stroke-width="${(sw * 1.15).toFixed(2)}"/>
        <text x="${z.lx}" y="${(z.ly + fsLabel * 0.08).toFixed(1)}" font-size="${(fsLabel * 0.82).toFixed(1)}">${esc(z.name)}${cnt ? ` ${cnt}所` : ""}</text>
      </g>`;
    }).join("");

    const pinNodes = pins.map((sc) => {
      const pt = H.schoolPoint(sc);
      if (!pt) return "";
      const isFocus = focused && focused.id === sc.id;
      const isTop = sc.isRecommendPilot || (sc.heat || 0) >= 92;
      if (isFocus) {
        const tagW = Math.max(48, (sc.shortName || sc.name).length * fsLabel * 0.72 + 14 * k);
        const tagH = fsLabel * 1.35;
        const ty = pt.y - focusR * 3.1 - tagH;
        return `<g class="sc-pin is-focus" data-hs-map-pin="${esc(sc.id)}">
          <circle class="sc-pulse" cx="${pt.x}" cy="${pt.y}" r="${(focusR * 2.6).toFixed(1)}" stroke-width="${(sw * 1.1).toFixed(2)}"/>
          <line x1="${pt.x}" y1="${pt.y}" x2="${pt.x}" y2="${(pt.y - focusR * 2.5).toFixed(1)}" stroke-width="${(sw * 1.5).toFixed(2)}"/>
          <circle class="sc-pin-head" cx="${pt.x}" cy="${(pt.y - focusR * 2.5).toFixed(1)}" r="${focusR.toFixed(1)}" stroke-width="${(sw * 1.2).toFixed(2)}"/>
          <circle class="sc-pin-dot" cx="${pt.x}" cy="${pt.y}" r="${(focusR * 0.55).toFixed(1)}"/>
          <g class="sc-callout">
            <rect x="${(pt.x - tagW / 2).toFixed(1)}" y="${ty.toFixed(1)}" width="${tagW.toFixed(1)}" height="${tagH.toFixed(1)}" rx="${(4.5 * k).toFixed(1)}" stroke-width="${(sw * 0.8).toFixed(2)}"/>
            <text x="${pt.x}" y="${(ty + tagH * 0.7).toFixed(1)}" font-size="${(fsLabel * 0.72).toFixed(1)}">${esc(sc.shortName || sc.name)}</text>
          </g>
        </g>`;
      }
      return `<g class="sc-pin${isTop ? " is-top" : ""}" data-hs-map-pin="${esc(sc.id)}" tabindex="0" role="button" aria-label="${esc(sc.name)}">
        <title>${esc(sc.name)}（${esc(sc.district)} · ${sc.scores && sc.scores.y2026 ? `2026统招线 ${sc.scores.y2026}分` : sc.tier}）点击定位</title>
        <circle class="sc-pin-core" cx="${pt.x}" cy="${pt.y}" r="${(isTop ? pinR * 1.1 : pinR * 0.86).toFixed(1)}" stroke-width="${(sw * 0.9).toFixed(2)}"/>
      </g>`;
    }).join("");

    const sideHTML = focused ? (() => {
      const s = focused.scores || {};
      const zp = focused.zongping2026;
      return `<div class="sc-spot is-school">
        <div class="sc-spot-top">
          <span class="sc-tier ${TIER_CLS[focused.tier] || "t5"}">${esc(focused.tier)}</span>
          ${focused.isRecommendPilot ? `<span class="sc-acc is-exact">免中考综评${zp && zp.quota2026 ? ` ${zp.quota2026}人` : "试点"}</span>` : ""}
          <button type="button" class="sc-spot-x" data-hs-unfocus aria-label="关闭定位">${E.ICO.x}</button>
        </div>
        <h3><a href="#/schools/hs/${esc(focused.id)}">${esc(focused.name)}</a></h3>
        <div class="hs-mini-scores">
          <div><span>2026统招</span><b>${s.y2026 != null ? `${s.y2026}分` : "未公示"}</b></div>
          <div><span>2025统招</span><b>${s.y2025 != null ? `${s.y2025}分` : "未公示"}</b></div>
          <div><span>2024统招</span><b>${s.y2024 != null ? `${s.y2024}分` : "未公示"}</b></div>
        </div>
        <dl class="sc-spot-kv">
          <div><dt>招生片区</dt><dd>${esc(focused.admissionZone)} · ${esc(focused.nature)}</dd></div>
          <div><dt>主校区址</dt><dd>${esc(focused.address || focused.district)}</dd></div>
          ${focused.rank2026 ? `<div><dt>2026位次</dt><dd>全市最低位次约 ${esc(focused.rank2026)} 名</dd></div>` : ""}
          ${focused.gaokao && focused.gaokao.boyaOrTsinghua ? `<div><dt>名校基地</dt><dd>${esc(focused.gaokao.boyaOrTsinghua)}</dd></div>` : ""}
        </dl>
        <div class="sc-spot-acts">
          <a class="btn btn-primary btn-sm" href="#/schools/hs/${esc(focused.id)}">查看完整档案 →</a>
          <a class="btn btn-sm" href="#/schools/path?senior=${encodeURIComponent(focused.id)}">测算提分路径</a>
          <a class="btn btn-sm" href="${esc(H.amapUrl(focused))}" target="_blank" rel="noopener noreferrer">高德 3D ↗</a>
        </div>
      </div>`;
    })() : (() => {
      const ranked = LIST.slice().filter((x) => !HS.district || x.district === HS.district).sort((a, b) => scoreSortVal(b) - scoreSortVal(a) || (b.heat || 0) - (a.heat || 0));
      return `<div class="sc-spot">
        <div class="sc-spot-top">
          <span class="sc-pill is-brand">${HS.district ? `${esc(HS.district)}高中学府` : "济南主八区 · 2026 官方分数线梯队"}</span>
          ${HS.district ? '<button type="button" class="btn-link sc-spot-back" data-hs-scope="all">返回全景</button>' : '<span class="sc-spot-meta">点击学校即可定位</span>'}
        </div>
        <h3>${HS.district ? `${esc(HS.district)}收录高中（${ranked.length} 所）` : "2026 统招分数线速览（满分 660）"}</h3>
        <p class="sc-spot-p">2026 普高指导线 <b>${GUIDE.y2026} 分</b>；免中考综评 12 校共 <b>${ZP_INFO ? ZP_INFO.totalQuota2026 : 1392}</b> 名额。点击学校即可在 3D 地图高亮校址。</p>
        <ul class="sc-top-list is-scroll">${ranked.map((sc, i) => {
          const ls = latestScore(sc);
          const scTxt = ls ? `${ls.y}线 ${ls.v}分${!isNormal660(sc) ? "(加试)" : ""}` : "批次统筹";
          return `<li><div class="sc-top-row">
            <a class="sc-top-link" href="#/schools/hs/${esc(sc.id)}">
              <span class="sc-top-no${i < 3 ? " is-top" : ""}">${i + 1}</span>
              <span class="sc-top-name"><b>${esc(sc.shortName || sc.name)}</b><small>${esc(sc.district)} · ${esc(sc.nature)} · ${esc(scTxt)}</small></span>
            </a>
            <button type="button" class="sc-top-pin" data-hs-locate="${esc(sc.id)}">定位</button>
          </div></li>`;
        }).join("")}</ul>
        <div class="sc-spot-acts">
          <a class="btn btn-primary btn-sm" href="#/schools/path">进入「初升高路径与分科提分仪」→</a>
        </div>
      </div>`;
    })();

    return `<section class="panel sc-atlas" id="hsAtlas" aria-label="济南高中学府3D分布地图">
      <div class="sc-atlas-bar">
        <div class="sc-atlas-tabs">
          <button type="button" class="sc-atab${!HS.district && HS.mapScope === "all" ? " on" : ""}" data-hs-scope="all">主八区全景</button>
          <button type="button" class="sc-atab${!HS.district && HS.mapScope === "urban" ? " on" : ""}" data-hs-scope="urban">主城六区放大</button>
          ${HS.district ? `<span class="sc-atab on">${esc(HS.district)} <button type="button" data-hs-scope="all" aria-label="退出聚焦">×</button></span>` : ""}
        </div>
        <div class="sc-atlas-tools">
          <div class="sc-view-seg" role="group" aria-label="视角切换">
            <button type="button" class="${HS.map3d ? "on" : ""}" data-hs-3d="1">3D 立体</button>
            <button type="button" class="${!HS.map3d ? "on" : ""}" data-hs-3d="0">平面俯视</button>
          </div>
        </div>
      </div>
      <div class="sc-atlas-body">
        <div class="sc-atlas-canvas">
          <div class="sc-map-stage${HS.map3d ? " is-3d" : ""}">
            <svg class="sc-map-svg" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="济南高中学府3D分布图">
              <g class="sc-map-shadow" transform="translate(${(extrudeDx * 1.65).toFixed(1)},${(extrudeDy * 1.45).toFixed(1)})">${extrudePaths}</g>
              <g class="sc-map-extrude" transform="translate(${extrudeDx.toFixed(1)},${extrudeDy.toFixed(1)})">${extrudePaths}</g>
              <g class="sc-map-base">${districtBlocks}</g>
              ${GEO.river ? `<path class="sc-river" d="${GEO.river}" stroke-width="${(sw * 2.2).toFixed(2)}"/><path class="sc-river-in" d="${GEO.river}" stroke-width="${(sw * 1.0).toFixed(2)}"/>` : ""}
              <g class="sc-map-labels">${labels}</g>
              <g class="sc-map-zones">${zoneNodes}</g>
              <g class="sc-map-pins">${pinNodes}</g>
            </svg>
          </div>
          <div class="sc-atlas-legend">
            <span><i class="lg-top"></i>综评免中考/领航校</span>
            <span><i class="lg-pin"></i>普通高中坐标</span>
            <span><i class="lg-river"></i>黄河水系</span>
          </div>
        </div>
        <div class="sc-atlas-side">${sideHTML}</div>
      </div>
    </section>`;
  }

  function bandKeyOf(sc) {
    if (!isNormal660(sc)) return "special";
    const s = sc.scores || {};
    const v = typeof s.y2026 === "number" ? s.y2026 : (typeof s.y2025 === "number" ? s.y2025 - 10 : (typeof s.y2024 === "number" ? s.y2024 - 10 : null));
    if (v == null) return "unlisted";
    const hit = SCORE_BANDS.find((b) => v >= b.min && v <= b.max);
    return hit ? hit.key : "below460";
  }

  // ==================== 高中学府列表 ====================
  function hsPass(sc, skip) {
    if (skip !== "band" && HS.band) {
      if (HS.band === "575+" && !isNormal660(sc) && sc.scores && (sc.scores.y2026 || sc.scores.y2025)) {
        // 济外810综合分领航校随575+梯队一并查看并单独标明外语加试
      } else if (bandKeyOf(sc) !== HS.band) return false;
    }
    if (skip !== "zone" && HS.zone && sc.admissionZone !== HS.zone) return false;
    if (skip !== "district" && HS.district && sc.district !== HS.district) return false;
    if (skip !== "nature" && HS.nature && sc.nature !== HS.nature) return false;
    if (skip !== "tier" && HS.tier && sc.tier !== HS.tier) return false;
    if (skip !== "onlyPilot" && HS.onlyPilot && !sc.isRecommendPilot) return false;
    if (skip !== "onlyGaokao" && HS.onlyGaokao && !hasGaokaoHighlight(sc)) return false;
    if (skip !== "onlyBases" && HS.onlyBases && !hasC9or985Bases(sc)) return false;
    if (HS.q.trim()) {
      const tks = HS.q.trim().toLowerCase().split(/[\s,，、+/]+/).filter(Boolean);
      if (!tks.every((t) => sc._hay.includes(t))) return false;
    }
    return true;
  }

  function hsFiltered() {
    return LIST.filter((x) => hsPass(x)).sort((a, b) => {
      if (HS.sort === "heat") return (b.heat || 0) - (a.heat || 0) || scoreSortVal(b) - scoreSortVal(a);
      if (HS.sort === "nature") return a.nature.localeCompare(b.nature, "zh") || scoreSortVal(b) - scoreSortVal(a);
      return scoreSortVal(b) - scoreSortVal(a) || (b.heat || 0) - (a.heat || 0) || a.name.localeCompare(b.name, "zh");
    });
  }

  function hsCardHTML(sc) {
    const H = getHelpers();
    const s = sc.scores || {}, gk = sc.gaokao || {}, zp = sc.zongping2026;
    const tierCls = TIER_CLS[sc.tier] || "t5";
    const meta = [sc.district, sc.admissionZone, sc.nature, sc.boarding ? sc.boarding.split(/[（(]/)[0] : ""].filter(Boolean);
    const isFocused = HS.focusId === sc.id;
    const scoreBox = (yr, val, extra) => `<div class="hs-sc-cell${val != null ? "" : " is-empty"}">
      <span>${yr} 统招</span>
      <b>${val != null ? `${val}<i>分</i>` : "未公示"}</b>
      ${extra ? `<small>${esc(extra)}</small>` : ""}
    </div>`;
    const rank26 = sc.rank2026 ? `位次 ${sc.rank2026}` : (!isNormal660(sc) ? "满分810·含150加试" : (s.y2026 != null ? `超线 +${s.y2026 - GUIDE.y2026}` : ""));
    const baseCnt = arr(gk.c9Bases).length + arr(gk.key985Bases).length;
    return `<article class="sc-card hs-card${isFocused ? " is-focused" : ""}">
      <div class="sc-card-top">
        <div class="sc-card-name">
          <h3><a href="#/schools/hs/${esc(sc.id)}">${esc(sc.name)}</a></h3>
          <div class="hs-subbadges">
            ${sc.isRecommendPilot ? `<span class="hs-badge is-pilot" title="2026年起由原推荐生转型，5月笔试+面试录取即免中考">免中考综评${zp && zp.quota2026 ? ` ${zp.quota2026}人` : "试点"}</span>` : ""}
            ${gk.hasBaosong ? '<span class="hs-badge is-gold">阳光高考保送</span>' : ""}
            ${gk.hasOlympiad ? '<span class="hs-badge is-gold">五大学科奥赛</span>' : ""}
            ${baseCnt > 0 ? `<span class="hs-badge">C9/985基地 ${baseCnt}校</span>` : ""}
            ${!isNormal660(sc) ? '<span class="hs-badge is-warn">满分810（660+150外语加试）</span>' : ""}
          </div>
        </div>
        <span class="sc-tier ${tierCls}">${esc(sc.tier)}</span>
      </div>
      <div class="hs-score-strip">
        ${scoreBox("2026", s.y2026, rank26)}
        ${scoreBox("2025", s.y2025, s.y2025 != null ? (isNormal660(sc) ? `超线 +${s.y2025 - GUIDE.y2025}` : "满分810·含加试") : "")}
        ${scoreBox("2024", s.y2024, s.y2024 != null ? (isNormal660(sc) ? `超线 +${s.y2024 - GUIDE.y2024}` : "满分810·含加试") : "")}
      </div>
      <div class="sc-heat-row">
        ${H ? H.starsHTML(sc.stars) : ""}
        <span class="sc-heat-val">关注度 <b>${esc(sc.heat)}</b></span>
        <span class="sc-meta">${meta.map((m) => `<span>${esc(m)}</span>`).join("")}</span>
      </div>
      ${sc.summary ? `<p class="sc-sum">${esc(sc.summary)}</p>` : ""}
      ${(sc.tags && sc.tags.length) ? `<div class="sc-tags">${sc.tags.slice(0, 4).map((t) => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
      <div class="sc-card-f">
        <div class="sc-pinfo">
          <button type="button" class="sc-loc-btn${isFocused ? " on" : ""}" data-hs-locate="${esc(sc.id)}">地图定位</button>
          <a class="sc-loc-btn" href="#/schools/path?senior=${encodeURIComponent(sc.id)}">测算提分</a>
        </div>
        <span class="sc-go">分数线与高考档案 →</span>
      </div>
    </article>`;
  }

  function hsFiltersHTML() {
    const cnt = (k, v) => LIST.reduce((n, x) => {
      if (!hsPass(x, k)) return n;
      if (k === "band") {
        if (v === "575+" && !isNormal660(x) && x.scores && (x.scores.y2026 || x.scores.y2025)) return n + 1;
        return n + (bandKeyOf(x) === v ? 1 : 0);
      }
      if (k === "zone") return n + (x.admissionZone === v ? 1 : 0);
      if (k === "district") return n + (x.district === v ? 1 : 0);
      if (k === "nature") return n + (x.nature === v ? 1 : 0);
      return n;
    }, 0);
    const btn = (k, v, label, n) => `<button type="button" class="${HS[k] === v ? "on" : n ? "" : "none"}" data-hf="${k}" data-hv="${esc(v)}">${esc(label)}${v ? ` <i>${n}</i>` : ""}</button>`;
    const pilotCnt = LIST.filter((x) => hsPass(x, "onlyPilot") && x.isRecommendPilot).length;
    const gkCnt = LIST.filter((x) => hsPass(x, "onlyGaokao") && hasGaokaoHighlight(x)).length;
    const baseCnt = LIST.filter((x) => hsPass(x, "onlyBases") && hasC9or985Bases(x)).length;
    return `<div class="filters sc-filters" id="hsFilters">
      <div class="frow"><span>分数段</span><div class="fopts" role="group" aria-label="按2026官方统招分数段筛选">
        ${btn("band", "", `全部分数段 (${LIST.filter((x) => hsPass(x, "band")).length})`, 1)}
        ${SCORE_BANDS.map((b) => btn("band", b.key, `${b.label}`, cnt("band", b.key))).join("")}
      </div></div>
      <div class="frow"><span>招生片区</span><div class="fopts">
        ${btn("zone", "", "全部片区", 1)}
        ${ZONES.filter((z) => LIST.some((x) => x.admissionZone === z)).map((z) => btn("zone", z, z, cnt("zone", z))).join("")}
      </div></div>
      <div class="frow"><span>所在区县</span><div class="fopts">
        ${btn("district", "", "全部区县", 1)}
        ${DISTRICTS.filter((d) => LIST.some((x) => x.district === d)).map((d) => btn("district", d, d, cnt("district", d))).join("")}
      </div></div>
      <div class="frow"><span>性质特色</span><div class="fopts">
        ${btn("nature", "", "公/民办全部", 1)}
        ${btn("nature", "公办", "公办普高", cnt("nature", "公办"))}
        ${btn("nature", "民办", "民办普高", cnt("nature", "民办"))}
        <button type="button" class="${HS.onlyPilot ? "on" : ""}" data-hs-pilot>免中考综评试点 <i>${pilotCnt}</i></button>
        <button type="button" class="${HS.onlyGaokao ? "on" : ""}" data-hs-gaokao>有奥赛/保送实证 <i>${gkCnt}</i></button>
        <button type="button" class="${HS.onlyBases ? "on" : ""}" data-hs-bases>C9/985生源基地 <i>${baseCnt}</i></button>
      </div></div>
    </div>`;
  }

  function hsLadderTableHTML(list) {
    const fmt = (v, g, normal) => {
      if (typeof v !== "number") return '<span class="hs-td-na">未公示</span>';
      if (!normal) return `<b>${v}</b><small class="is-warn">810满·含加试</small>`;
      const d = v - g;
      return `<b>${v}</b><small>${d >= 0 ? `+${d}` : d}</small>`;
    };
    const groups = [];
    const bandMeta = [...SCORE_BANDS, { key: "special", label: "外语加试综合分", sub: "含150分外语专项测试" }, { key: "unlisted", label: "批次统筹 / 征集志愿", sub: "无单列统招分" }];
    bandMeta.forEach((b) => {
      const items = list.filter((x) => bandKeyOf(x) === b.key);
      if (items.length) groups.push({ b, items });
    });
    return `<div class="hs-ladder-wrap">
      ${groups.map(({ b, items }) => `<section class="panel hs-band-sec">
        <div class="hs-band-h">
          <h3>${esc(b.label)}<span>${esc(b.sub)}</span></h3>
          <i>本分数段共 ${items.length} 所</i>
        </div>
        <div class="hs-tbl-scroll">
          <table class="hs-tbl">
            <thead>
              <tr>
                <th>学校名称与官方标签</th>
                <th>2026统招线<small>指导线435</small></th>
                <th>2026位次</th>
                <th>2025统招线<small>指导线460</small></th>
                <th>2024统招线<small>指导线450</small></th>
                <th>分校区 / 批次明细说明</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              ${items.map((sc) => {
                const s = sc.scores || {}, norm = isNormal660(sc), zp = sc.zongping2026, gk = sc.gaokao || {};
                const baseCnt = arr(gk.c9Bases).length + arr(gk.key985Bases).length;
                return `<tr>
                  <td class="hs-td-name">
                    <a href="#/schools/hs/${esc(sc.id)}"><b>${esc(sc.name)}</b></a>
                    <div class="hs-td-meta">
                      <span>${esc(sc.admissionZone)}</span>
                      <span>${esc(sc.nature)}</span>
                      ${sc.isRecommendPilot ? `<em class="is-pilot">免中考综评${zp && zp.quota2026 ? `${zp.quota2026}人` : ""}</em>` : ""}
                      ${gk.hasBaosong || gk.hasOlympiad ? '<em class="is-gold">奥赛/保送</em>' : ""}
                      ${baseCnt ? `<span>C9/985基地${baseCnt}校</span>` : ""}
                    </div>
                  </td>
                  <td class="hs-td-sc">${fmt(s.y2026, GUIDE.y2026, norm)}</td>
                  <td class="hs-td-rk">${sc.rank2026 ? `${sc.rank2026} 名` : "—"}</td>
                  <td class="hs-td-sc">${fmt(s.y2025, GUIDE.y2025, norm)}</td>
                  <td class="hs-td-sc">${fmt(s.y2024, GUIDE.y2024, norm)}</td>
                  <td class="hs-td-note">${esc(sc.scoreNote || "满分660分官方统招线")}</td>
                  <td class="hs-td-act"><a href="#/schools/hs/${esc(sc.id)}">档案</a><a href="#/schools/path?senior=${encodeURIComponent(sc.id)}">提分</a></td>
                </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>
      </section>`).join("")}
    </div>`;
  }

  function hsListBodyHTML() {
    const list = hsFiltered();
    const any = HS.q.trim() || HS.band || HS.zone || HS.district || HS.nature || HS.tier || HS.onlyPilot || HS.onlyGaokao || HS.onlyBases;
    if (!list.length) {
      return `<div class="lhead"><span>没有符合条件的高中</span></div><div class="empty"><h3>没有找到匹配的高中学府</h3><p>可以清空筛选条件，或更换分数段/招生片区试试。</p><button type="button" class="btn btn-primary" data-hs-reset>清空条件</button></div>`;
    }
    const bandLabel = HS.band ? (SCORE_BANDS.find((b) => b.key === HS.band)?.label || "") : "";
    return `<div class="lhead hs-lhead">
        <span>共 <b>${list.length}</b> 所普通高中${bandLabel ? ` · ${esc(bandLabel)}` : ""}${HS.zone ? ` · ${esc(HS.zone)}` : ""}${HS.district ? ` · ${esc(HS.district)}` : ""}${any ? '<button type="button" class="btn-link" data-hs-reset>清空条件</button>' : ""}</span>
        <div class="hs-lhead-r">
          <div class="sc-view-seg" role="group" aria-label="视图切换">
            <button type="button" class="${HS.view === "cards" ? "on" : ""}" data-hs-view="cards">卡片视图</button>
            <button type="button" class="${HS.view === "table" ? "on" : ""}" data-hs-view="table">分数段总表</button>
          </div>
          <select data-hs-sort aria-label="排序方式">
            <option value="score26"${HS.sort === "score26" ? " selected" : ""}>按 2026 统招线由高到低</option>
            <option value="heat"${HS.sort === "heat" ? " selected" : ""}>按综合关注度由高到低</option>
            <option value="nature"${HS.sort === "nature" ? " selected" : ""}>按公办/民办分组</option>
          </select>
        </div>
      </div>
      ${HS.view === "table" ? hsLadderTableHTML(list) : `<div class="sc-grid">${list.map(hsCardHTML).join("")}</div>`}`;
  }

  function renderHSList(el) {
    const pubCnt = LIST.filter((x) => x.nature === "公办").length;
    const priCnt = LIST.length - pubCnt;
    const baseSchools = LIST.filter(hasC9or985Bases).length;
    const gkSchools = LIST.filter(hasGaokaoHighlight).length;
    el.innerHTML = `<div class="page-t sc-page-t">
        <div>
          <div class="sc-title-row"><h1>济南高中学府</h1><span class="sc-stage-pill"><span class="sc-stage-dot"></span><b>高中学段独立分版</b><i>主八区 · ${LIST.length} 所</i></span></div>
          <p>严格核对 2024–2026 中考官方统招线、2026 免中考综评 1,392 名额、阳光高考保送生、五大学科奥赛及 C9/985 优质生源基地授牌。</p>
        </div>
        ${topTabsHTML("senior")}
      </div>
      <div class="stats sc-stats">
        <div><b>${LIST.length} 所</b><span>公办 ${pubCnt} · 民办 ${priCnt}</span></div>
        <div><b>${GUIDE.y2026} 分</b><span>2026 普高指导线（满分660）</span></div>
        <div><b>1,392 人</b><span>2026 免中考综评 12 校名额</span></div>
        <div><b>${baseSchools} / ${gkSchools} 所</b><span>C9/985基地 · 奥赛/保送实证</span></div>
      </div>
      ${hsMapHTML()}
      <div class="search sc-search">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
        <input type="search" id="hsQ" value="${esc(HS.q)}" placeholder="搜高中名称、校区、招生片区或生源基地高校，如：省实验 / 历城二中 / 清华 / 山东大学 / 章丘四中" autocomplete="off" aria-label="搜索济南高中" />
        <button type="button" class="x-ic ${HS.q ? "" : "hidden"}" data-hs-clearq aria-label="清空搜索">${E.ICO.x}</button>
      </div>
      ${hsFiltersHTML()}
      <div id="hsList">${hsListBodyHTML()}</div>
      ${hsDisclaimerHTML()}`;
    document.title = "济南高中学府（官方分数线与高考拔尖档案） - 泉城题库";
  }

  // ==================== 高中学府详情页：官方高考拔尖与名校通道面板 ====================
  function hsGaokaoPanelHTML(sc) {
    const gk = sc.gaokao || {};
    const c9 = arr(gk.c9Bases), k985 = arr(gk.key985Bases), oth = arr(gk.otherKeyBases);
    const bRecs = arr(gk.baosongRecords), oRecs = arr(gk.olympiadRecords), chs = arr(gk.specialChannels);
    const y26 = GK_LINES.y2026 || {}, y25 = GK_LINES.y2025 || {}, y24 = GK_LINES.y2024 || {};
    const hasBases = Boolean(gk.boyaOrTsinghua || c9.length || k985.length || oth.length);

    return `<section class="panel hs-gk-panel">
      <div class="hs-score-head">
        <div>
          <h2>官方可核高考拔尖档案与名校升学通道</h2>
          <p>遵循教育部及山东省“三个严禁”规定，不杜撰 985/211 比率与状元，仅呈现 100% 官方公示的保送生、五大学科奥赛与高校授牌生源基地。</p>
        </div>
        <span class="sc-acc is-exact">阳光高考 / 官网核验</span>
      </div>

      ${gk.boyaOrTsinghua ? `<div class="hs-gk-ribbon"><b>顶尖高校共育授牌</b><span>${esc(gk.boyaOrTsinghua)}</span></div>` : ""}

      ${hasBases ? `<div class="hs-gk-block">
        <h3>高校官方「优质生源基地」授牌核实</h3>
        <div class="hs-base-groups">
          ${c9.length ? `<div class="hs-base-row"><em>C9 联盟（${c9.length} 校）</em><div>${c9.map((u) => `<span class="hs-u-chip is-c9">${esc(u)}</span>`).join("")}</div></div>` : ""}
          ${k985.length ? `<div class="hs-base-row"><em>其他 985（${k985.length} 校）</em><div>${k985.map((u) => `<span class="hs-u-chip is-985">${esc(u)}</span>`).join("")}</div></div>` : ""}
          ${oth.length ? `<div class="hs-base-row"><em>211 / 重点特色</em><div>${oth.map((u) => `<span class="hs-u-chip">${esc(u)}</span>`).join("")}</div></div>` : ""}
        </div>
        ${gk.sourceRef ? `<p class="hs-gk-src">核实口径：${esc(gk.sourceRef)}</p>` : ""}
      </div>` : ""}

      ${bRecs.length ? `<div class="hs-gk-block">
        <h3>教育部「阳光高考」保送生官方公示实证</h3>
        ${gk.baosongSummary ? `<p class="sc-p hs-gk-lead">${esc(gk.baosongSummary)}</p>` : ""}
        <div class="hs-rec-list">
          ${bRecs.map((r) => `<div class="hs-rec-item">
            <div class="hs-rec-top"><b>${esc(r.year)} 年</b><span class="hs-badge is-gold">${esc(r.type || "官方保送")}</span><i>${esc(r.source || "教育部阳光高考平台")}</i></div>
            <p>${esc(r.detail)}</p>
          </div>`).join("")}
        </div>
      </div>` : (gk.baosongSummary ? `<div class="hs-gk-block"><h3>阳光高考保送生说明</h3><p class="sc-p">${esc(gk.baosongSummary)}</p></div>` : "")}

      ${oRecs.length ? `<div class="hs-gk-block">
        <h3>中国科协五大学科奥赛（数/理/化/生/信）官方获奖实证</h3>
        ${gk.olympiadSummary ? `<p class="sc-p hs-gk-lead">${esc(gk.olympiadSummary)}</p>` : ""}
        <div class="hs-rec-list">
          ${oRecs.map((r) => `<div class="hs-rec-item is-oly">
            <div class="hs-rec-top"><b>${esc(r.year)} 年</b><span class="hs-badge is-pilot">学科奥赛公示</span><i>${esc(r.source || "中国科协/学会官方公示")}</i></div>
            <p>${esc(r.detail)}</p>
          </div>`).join("")}
        </div>
      </div>` : (gk.olympiadSummary ? `<div class="hs-gk-block"><h3>五大学科奥赛说明</h3><p class="sc-p">${esc(gk.olympiadSummary)}</p></div>` : "")}

      <div class="hs-gk-block">
        <h3>多元升学通道与培养方向</h3>
        ${chs.length ? `<div class="sc-tags is-lg" style="margin-bottom:8px">${chs.map((c) => `<span>${esc(c)}</span>`).join("")}</div>` : ""}
        <p class="sc-p">${esc(gk.pathwayNote || "以山东省夏季普通高考（3+3新高考，满分750分）及多元特色通道为主，建议结合学校当年招生简章综合考察。")}</p>
      </div>

      <div class="hs-sdgk-bar" aria-label="山东省普通高考2024-2026官方控制线参考">
        <div class="hs-sdgk-t"><b>山东省普通高考官方控制线参考（满分 750 · sdzk.cn）</b><span>2020年起取消一本/二本，统一划特招线与一段线</span></div>
        <div class="hs-sdgk-grid">
          <div><span>2026 年</span><b>特招线 ${y26.special || 525} · 一段线 ${y26.tier1 || 442}</b></div>
          <div><span>2025 年</span><b>特招线 ${y25.special || 521} · 一段线 ${y25.tier1 || 441}</b></div>
          <div><span>2024 年</span><b>特招线 ${y24.special || 521} · 一段线 ${y24.tier1 || 444}</b></div>
        </div>
      </div>
    </section>`;
  }

  // ==================== 高中学府详情页 ====================
  // ==================== 济外 660 + 150 = 810 录取分数构成 & 150 分外语加试可视化思维导图 ====================
  function jnflsScoreMindmapHTML(compact) {
    return `<section class="panel fls-mm-sec" id="jnflsScoreMindmap">
      <div class="pol-sec-h">
        <div>
          <h2>一图看懂：为什么济外 2026 统招线高达 626 分？（660 中考 + 150 外语加试思维导图）</h2>
          <p>很多家长第一次看到济外 626 分都吓一跳——其实省实验（585 分）、历城二中（582 分）是<b>纯 660 分制</b>，而济外是<b>「660 中考 + 150 外语加试 = 满分 810 分」</b>，两把尺子刻度完全不同！</p>
        </div>
        <span class="sc-acc is-exact">满分 810 分 · 招生代码 012</span>
      </div>

      <div class="fls-mm-eq" aria-label="济外综合成绩合成公式">
        <div class="fls-eq-pill is-zk"><span>济南全市中考计分总分</span><strong>660 分</strong></div>
        <span class="fls-eq-op" aria-hidden="true">＋</span>
        <div class="fls-eq-pill is-add"><span>外语及学习能力自主测试</span><strong>150 分</strong></div>
        <span class="fls-eq-op" aria-hidden="true">＝</span>
        <div class="fls-eq-pill is-sum"><span>济外统招综合成绩</span><strong>810 分</strong></div>
      </div>

      <div class="fls-mm-tree">
        <div class="fls-mm-root">
          <span class="fls-mm-root-tag">济南外国语 · 代码 012</span>
          <h3>统招录取综合成绩</h3>
          <div class="fls-mm-root-score">满分 810 分</div>
          <div class="fls-mm-root-yrs">
            <div><span>2026线</span><b>626</b></div>
            <div><span>2025线</span><b>606</b></div>
            <div><span>2024线</span><b>590</b></div>
          </div>
          <small>官方按“中考总分 + 150 分自主测试”直接相加从高到低录取</small>
        </div>

        <svg class="fls-mm-svg" viewBox="0 0 44 200" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,100 C20,100 20,42 44,42" fill="none" stroke="var(--brand)" stroke-width="2.4" vector-effect="non-scaling-stroke" />
          <path d="M0,100 C20,100 20,148 44,148" fill="none" stroke="var(--ok)" stroke-width="2.4" vector-effect="non-scaling-stroke" />
          <circle cx="0" cy="100" r="3.2" fill="var(--brand)" />
          <circle cx="43" cy="42" r="3" fill="var(--brand)" />
          <circle cx="43" cy="148" r="3" fill="var(--ok)" />
        </svg>

        <div class="fls-mm-branches">
          <div class="fls-mm-br is-zk">
            <div class="fls-mm-br-h">
              <div><b>分支 ① · 济南全市中考文化课 + 体育</b><span>6 月中旬全市统考 · 原始折算总分</span></div>
              <span class="fls-mm-pt">满分 660 分</span>
            </div>
            <div class="fls-mm-leaves-6">
              <div class="fls-mm-leaf"><b>语文</b><strong>150</strong><span>原始分直计</span></div>
              <div class="fls-mm-leaf"><b>数学</b><strong>150</strong><span>原始分直计</span></div>
              <div class="fls-mm-leaf"><b>英语</b><strong>150</strong><span>含听力 30</span></div>
              <div class="fls-mm-leaf"><b>物理</b><strong>90</strong><span>100×0.9</span></div>
              <div class="fls-mm-leaf"><b>化学</b><strong>60</strong><span>100×0.6</span></div>
              <div class="fls-mm-leaf"><b>体育</b><strong>60</strong><span>原始分直计</span></div>
            </div>
            <p class="fls-mm-br-note">前置底线：中考总分须先达到当年全市普高指导线（2026 为 <b>${GUIDE.y2026} 分</b>），且综合素质评价及生物/地理/历史/道法等级、考查科目达校方要求。</p>
          </div>

          <div class="fls-mm-plus">＋ 两项成绩直接相加（构成满分 810 分的统招综合成绩）</div>

          <div class="fls-mm-br is-add">
            <div class="fls-mm-br-h">
              <div><b>分支 ② · 「外语及学习能力自主测试」（俗称 150 分外语加试）</b><span>7 月初济外自主组织 · 线下闭卷笔试</span></div>
              <span class="fls-mm-pt">满分 150 分</span>
            </div>
            <div class="fls-mm-leaves-4">
              <div class="fls-mm-node">
                <b>① 怎么考？何时何地？</b>
                <p><b>线下闭卷笔试</b>（无现场口语/面试），时长约 <b>2.5 小时</b>；一般安排在中考出分后、志愿填报前（参考 2026 日程：7 月 2 日 14:00–16:30，华山校区金舆大道 3399 号）。</p>
              </div>
              <div class="fls-mm-node">
                <b>② 具体考什么内容？</b>
                <p>重点考查<b>外语综合运用能力 + 综合学习与思维能力</b>——难度与广度显著高于普通中考英语，重深度阅读、语言迁移与逻辑推理（官方不对外公布固定细项分值占比）。</p>
              </div>
              <div class="fls-mm-node">
                <b>③ 为什么必须参加？</b>
                <p>它既是<b>“填报入场券”</b>也是<b>“拉分杠杆”</b>：报考济外统招（艺体特长生除外）均须参加，<b>达到学校划定的合格线</b>后才具备在第二批次填报济外志愿的资格！</p>
              </div>
              <div class="fls-mm-node">
                <b>④ 怎么报名 &amp; 别混淆！</b>
                <p>中考出分后（约 6 月底–7 月初）登录济外官网 <b>jnfls.jinan-edu.cn</b> 网上报名；注意与 5 月<b>免中考综评（113 人，语英 200+数理 240+面试 60）</b>及国际/多语项目加试区分（后者可兼报）。</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="fls-mm-bottom">
        <div class="fls-mm-scale">
          <h4>刻度条一眼对比：为什么济外 626 分 ≠ 比省实验（585 分）高 41 分？</h4>
          <div class="fls-sc-rows">
            <div class="fls-sc-row">
              <div class="fls-sc-lbl"><b>省实验 / 历城二中</b><span>纯 660 分制（无 150 加试）</span></div>
              <div class="fls-sc-track">
                <span class="fls-sc-seg is-zk" style="width:72.2%">省实验 585 / 660（历二 582）</span>
                <span class="fls-sc-cap" style="left:81.5%" title="普通高中满分 660 封顶线">660封顶</span>
                <span class="fls-sc-locked" style="left:81.5%;width:18.5%">无加试</span>
              </div>
              <div class="fls-sc-val"><b>585 / 660</b><small>占满分 88.6%</small></div>
            </div>
            <div class="fls-sc-row">
              <div class="fls-sc-lbl"><b>济南外国语（012）</b><span>810 分制（660 + 150 加试）</span></div>
              <div class="fls-sc-track">
                <span class="fls-sc-seg is-zk" style="width:66%">中考分（满分 660）</span>
                <span class="fls-sc-seg is-add" style="width:11.3%">+150加试</span>
              </div>
              <div class="fls-sc-val"><b>626 / 810</b><small>占满分 77.3%</small></div>
            </div>
          </div>
        </div>

        <div class="fls-mm-ex2">
          <div class="fls-mm-ex is-pass">
            <b><span class="qc-inline-tag is-ok">示例 A</span>靠 150 分外语加试拉分上岸（以 2026 年 626 分线举例）</b>
            <div class="fls-mm-ex-math"><span>中考 536 分</span><em>＋</em><span>外语加试 95 分</span><em>＝</em><strong>631 分 · 过线录取！</strong></div>
            <p>中考 536 分在纯 660 分制里属于主城中上公办水平，但凭过硬的外语与综合学习能力在 150 分自主测试中拿下 95 分，直接跨过 626 分统招线！</p>
          </div>
          <div class="fls-mm-ex">
            <b><span class="qc-inline-tag">示例 B</span>只靠中考裸分高、加试发挥弱反而不够线</b>
            <div class="fls-mm-ex-math"><span>中考 555 分</span><em>＋</em><span>外语加试 65 分</span><em>＝</em><strong>620 分 · 未达 626 线</strong></div>
            <p>150 分自主测试属高难度拔高选拔卷（多数合格考生得分落在中段而非人人 130+），中考裸分打底，150 分加试决定入场资格与最终成败！<small>（以上 A/B 为拆解换算逻辑的举例，非官方固定单科切分）</small></p>
          </div>
        </div>

        <div class="fls-trio-wrap">
          <div class="fls-trio-h">
            <div>
              <h4>彻底分清！济外初升高其实有「3 场完全不同的考试」（别把 150 分笔试、60 分面试、5 月综评混为一谈）</h4>
              <p>网上很多攻略把不同通道的考试揉成了一锅，极易误导备考甚至<b>报错志愿</b>。下面按 2024–2026 济外官方招生简章逐项拆透，一眼看明每场考试到底是什么：</p>
            </div>
            <span class="sc-acc is-exact">2024–2026 官方简章核实</span>
          </div>

          <div class="fls-exam-3">
            <article class="fls-ex-card is-pub">
              <div class="fls-ex-top">
                <span class="fls-ex-badge">通道 ① · 公办本部主力</span>
                <strong>满分 150 分</strong>
              </div>
              <h5>外语及学习能力自主测试</h5>
              <div class="fls-ex-sub">俗称「150 分公办外语加试」· 招生代码 012</div>
              <dl class="fls-ex-kv">
                <div><dt>考进哪里</dt><dd><b>济外公办普通高中部</b>（公办收费，拥有 <b>144 个教育部外语保送名额池</b>）。</dd></div>
                <div><dt>怎么考</dt><dd><b>纯线下闭卷笔试（无现场面试！）</b>，时长 <b>2.5 小时</b>；中考出分后 6 月底官网报名，约 <b>7 月 2 日 14:00–16:30</b> 华山校区笔试。</dd></div>
                <div><dt>怎么录取</dt><dd>须先达到校方划定的<b>测试合格线</b>才获志愿填报资格；按 <b>660 中考 + 150 测试 = 810 分</b> 从高到低录取（2026 线 626 分）。</dd></div>
                <div><dt>具体考什么</dt><dd><b>官方口径：</b>仅公布考查“外语及学习能力”、闭卷 150 分，<b>从未公开固定题型占比与原卷</b>。<br><b>历届考生回忆方向（仅供参考）：</b>大头为高于中考的<b>高一/3500词级英语综合卷</b>（外刊风长篇阅读、深层推断、语境完形与写作），穿插<b>“现学现用”的学习迁移与逻辑思维题</b>（并非网传的“全英文数理化五科联考”）。</dd></div>
              </dl>
            </article>

            <article class="fls-ex-card is-intl">
              <div class="fls-ex-top">
                <span class="fls-ex-badge">通道 ② · 国际/多语项目</span>
                <strong>满分 60 分</strong>
              </div>
              <h5>外语特色课程项目加试</h5>
              <div class="fls-ex-sub">网传「60 分英语面试」的真正出处 · 共招 260 人</div>
              <dl class="fls-ex-kv">
                <div><dt>考进哪里</dt><dd><b>A-Level / AP 国际课程（180 人）</b>与<b>多语卓越课程（80 人）</b>，面向全市（不含莱芜、钢城）招 260 人，属高学费留学/多语特色路径，<b>并非</b>普通公办高考/保送班。</dd></div>
                <div><dt>怎么考</dt><dd><b>现场英语面试，满分 60 分</b>（因大量课程采用全英文授课，重点面对面考查英语短文朗读、语音流利度与临场思辨问答）。</dd></div>
                <div><dt>门槛与录取</dt><dd>中考须达全市普高指导线，道法/历史/生物/地理/综评均达 <b>C 级（含）以上</b>、考查科目均“合格”，结合中考与面试成绩择优录取。</dd></div>
                <div><dt>一句话分清</dt><dd>网上常说的“济外加试要考 60 分英语面试、限时读文章答思辨题”，讲的就是<b>这条国际/多语项目通道</b>，千万别误当成公办 150 分笔试的一部分！</dd></div>
              </dl>
            </article>

            <article class="fls-ex-card is-zp">
              <div class="fls-ex-top">
                <span class="fls-ex-badge">通道 ③ · 免中考提前批</span>
                <strong>满分 500 分</strong>
              </div>
              <h5>5 月免中考综合评价招生</h5>
              <div class="fls-ex-sub">原「推荐生考试」· 2026 年公办本部计划 113 人</div>
              <dl class="fls-ex-kv">
                <div><dt>考进哪里</dt><dd><b>提前免中考直入济外公办普通高中部</b>（与 810 分统招学生同享公办本部学籍与 144 保送资格池）。</dd></div>
                <div><dt>怎么考</dt><dd><b>综合笔试 440 分</b>（语言素养卷 200 分 + 数理思维卷 240 分）<b>＋ 中英文面试 60 分 ＝ 500 分</b>，每年 <b>5 月中旬</b>考核。</dd></div>
                <div><dt>风险极低</dt><dd>考上直接免参加 6 月中考锁仓；没考上<b>完全不影响</b> 6 月照常参加中考、填报指标生 3 平行志愿或 7 月再考 150 分加试冲济外统招！</dd></div>
                <div><dt>一句话分清</dt><dd>网传把“语数英理化综合笔试 + 60 分面试”张冠李戴到 7 月外语加试头上，其实是把<b> 5 月免中考综评</b>的考核结构混进了 7 月加试。</dd></div>
              </dl>
            </article>
          </div>

          <div class="fls-warn-box" role="alert">
            <b>⚠️ 高危避坑红线：150 分公办笔试 &amp; 60 分特色面试「可以兼报，但存在优先录取互斥！」</b>
            <p>官方简章明确规定：考生可以同时兼报「150 分外语及学习能力自主测试（公办本部）」与「60 分外语特色课程项目加试（国际/多语项目）」，但<b>外语特色课程项目实行优先录取——一旦被 60 分特色项目录取，系统即锁定档案，不再享有任何其他普通高中（包括济外公办本部、省实验、历城二中等）的志愿填报资格！</b>因此：如果家庭并不打算走国际课程/高学费路线，只冲公办本部与 144 保送名额，请<b>务必只报「150 分公办笔试」（及 5 月综评）</b>，切勿随手勾选兼报 60 分特色项目。</p>
          </div>

          <div class="fls-prep-grid">
            <div class="fls-prep-it"><b>① 纯英语零门槛</b><p>上述 3 场考试均以英语（及对应文化/思维）为考核主体，<b>完全不要求初中会小语种</b>，只学过英语的孩子可放心冲刺。</p></div>
            <div class="fls-prep-it"><b>② 攻克 150 分公办笔试</b><p>刷透济南九年级一/二模后，直接用<b>高一阅读理解/完形 + PET/FCE 外刊风长篇</b>练 2.5 小时快读深读，并加练陌生规则“即学即做”迁移题。</p></div>
            <div class="fls-prep-it"><b>③ 攻克 60 分特色面试</b><p>仅意向国际/多语项目的考生需重点准备：每天练 2 分钟英文短文速览朗读，及“观点 + 2 论据 + 总结”即兴英文思辨表达。</p></div>
            <div class="fls-prep-it"><b>④ 实战真题对标</b><p>配合本站<b>济外本校月考/贯通班真题</b>与<b>济南历年一/二模及免中考综评演练</b>，提前适应济外偏活、偏快、重思维的命题风格。</p></div>
          </div>
        </div>
      </div>
      ${compact ? `<div class="sc-hero-acts" style="margin-top:12px"><a class="btn btn-primary btn-sm" href="#/schools/hs/hs-jnfls">查看济外公办高中部 2024–2026 完整分数线与高考档案 →</a></div>` : ""}
    </section>`;
  }

  // ==================== 济外 144 外语保送与英语/小语种全解（公办高中/三箭分校/集团初中共用） ====================
  function jnflsPolicyCardHTML(mode) {
    const m = mode || "hs-main";
    const meta = {
      "hs-main": {
        title: "一分钟彻底看懂：济外 144 个外语保送名额 & 英语和小语种到底什么关系？",
        sub: "很多家长以为“必须初中会小语种才能进济外保送”，其实完全相反！下面用一张 4 阶段对照表 + 真实例子一次讲透：",
        ctx: ""
      },
      "hs-sanjian": {
        title: "济外体系 144 外语保送与小语种政策全解（含三箭分校学籍界定）",
        sub: "家长考察济外三箭分校时最容易混淆“本部保送资格”与“分校学籍”，下面先划清边界，再把济外体系全部外语政策讲透：",
        ctx: "<b>重要学籍界定提醒（防踩坑）：</b>济南外国语学校三箭分校（高中部）与济外公办本部同驻华山校区、实行“五统一”办学，主打普通国内高考、德/日等多语种及 AP/A-Level 国际课程；但按教育部与学校《学生保送推荐实施办法》，<b>144 个外语类保送推荐名额严格绑定公办本部「济南外国语学校」正式高中学籍与完整就读经历（且须明确无出国留学意向）</b>，不可将民办分校或国际课程班直接等同于本部保送资格，具体以当年官方简章为准。欢迎同时对照 <a href=\"#/schools/hs/hs-jnfls\">济南外国语学校（公办高中部）档案 →</a>。"
      },
      "junior-core": {
        title: "初中提前看懂：济外高中 144 个免高考外语保送名额 & 英语/小语种全解",
        sub: "很多小学、初中家长冲着“济外 144 个名校保送名额”而来，提前摸清初中 → 高中 → 大学 4 个阶段的真实政策，6 年规划不走弯路：",
        ctx: "<b>重要初高衔接提醒：</b>考入济外初中部（或三箭分校初中部）<b>不等于自动直升济外高中，也不等于自动保送大学！</b>初三仍须通过 5 月免中考综合评价招生（2026 年 113 人）或 6 月“660 中考 + 150 外语加试”考入<b>济外公办高中部</b>并注册公办本部学籍，高三全科综合排进全年级前 144 名才能获得教育部保送推荐资格。"
      },
      "junior-group": {
        title: "济外教育集团延伸必读：济外高中 144 外语保送与小语种政策全解",
        sub: "本校归属济南外国语学校教育集团，共享外语特色教研生态；初三毕业时可凭全市免中考综评或中考+外语加试报考济外公办高中部：",
        ctx: "<b>济外教育集团说明：</b>本校为济外教育集团公办成员校，与其他济南市区初中享有同等的济外公办高中部报考通道（5 月综评 113 人或 6 月 660 中考 + 150 外语加试）。下面把济外高中的 144 保送名额、英语与小语种关系一次讲透，方便提前规划："
      }
    }[m] || {
      title: "一分钟彻底看懂：济外 144 个外语保送名额 & 英语和小语种到底什么关系？",
      sub: "用一张 4 阶段对照表 + 真实案例把济外外语保送与小语种政策彻底讲透：",
      ctx: ""
    };

    const showFootLinks = m !== "hs-main";
    return `<section class="panel pol-sec is-highlight" id="jnflsBaosongGuide">
        <div class="pol-sec-h">
          <div>
            <h2>${meta.title}</h2>
            <p>${meta.sub}</p>
          </div>
          <span class="sc-acc is-exact">教育部全国 16 校 · 山东唯一</span>
        </div>

        ${meta.ctx ? `<div class="jnfls-ctx-banner">${meta.ctx}</div>` : ""}

        <div class="fls-tbl-box">
          <div class="fls-tbl-cap">
            <h3>一张表全看懂：从初中到大学，英语和小语种到底什么关系？</h3>
            <span>2024–2026 教育部最新政策口径</span>
          </div>
          <table class="fls-stage-tbl">
            <thead>
              <tr><th>成长阶段</th><th>英语 vs 小语种的关系（大白话直白对照）</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><span class="fls-st-pill">阶段 1</span><span class="fls-st-title">初中考济外</span></td>
                <td><b>只考英语 + 文化/数理思维，完全不要求会小语种！</b>无论 5 月免中考综评（2026 年 113 人：语言卷 200 + 数理思维卷 240 + 中英文面试 60），还是 6 月统招（660 中考分 + 150 外语加试，2026 线 626 分），初中只学过英语的孩子完全零门槛。</td>
              </tr>
              <tr>
                <td><span class="fls-st-pill">阶段 2</span><span class="fls-st-title">高中在济外学什么</span></td>
                <td><b>两条路任选，全零基础起步，两条路都能抢校内前 144 保送名额！</b><br>• <b>路子 A（绝大多数学生）：高中主修英语</b> + 常规语数物化生政史地文化课（外语小班化、听说领先），高三照样凭英语去考清北/985 大学保送。<br>• <b>路子 B（复语 / 小语种项目）：高中从零基础学德、法、日、俄、西班牙语</b>（通常兼修英语），校内保送排位有对应语种分类折算细则，保送大学对应语种具先发优势，也可用小语种替代英语参加高考或对接多国留学。</td>
              </tr>
              <tr>
                <td><span class="fls-st-pill">阶段 3</span><span class="fls-st-title">高三大学保送考什么</span></td>
                <td><b>不是只考英语！</b>排进校内前 144 名拿到保送资格后，高三寒假（12–1 月）赴各高校参加自主校测——清华、北大、复旦、浙大等顶尖名校普遍考<b>「语文 + 数学 + 高阶英语（或对应小语种）笔试 + 外语综合面试」</b>（不考物理化学，但对高阶语言和数理逻辑要求极高）。</td>
              </tr>
              <tr>
                <td><span class="fls-st-pill">阶段 4</span><span class="fls-st-title">大学读什么专业</span></td>
                <td><b>2024 起教育部新政以“非英语小语种”为主，且严禁转专业！</b>除<b>北京外国语大学、上海外国语大学、外交学院 3 校</b>仍保留少量英语类保送外，清华、北大、浙大、复旦等其余 985/C9 综合名校一律安排至<b>小语种专业</b>（德/法/日/俄/西/阿/葡语等；高中只学英语的“零起点”保送生，大一由大学从字母零基础教起）。保送生<b>本科入校严禁转出非外语专业</b>（不可跳去计算机、金融、医学等；可选“小语种+法学/经管/国际政治”双学位或考研跨考）。</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="pol-compare-2">
          <div class="pol-mini is-new">
            <b>① 高中两年半怎么拿到 144 个保送资格？（破除“进校就保送”误区）</b>
            <p>• <b>不等于人人保送：</b>教育部每年核定给济外高中部的推荐限额为 <b>144 人</b>（2023–2026 连续四年稳定）。学校严格按《学生保送推荐实施办法》，将高一到高三上历次全科质量检测（语数外及等级考赋分折算）与外语单科成绩量化排名，<b>仅全年级前 144 名</b>入围并在省招考院、教育部阳光高考平台全网公示。<br>• <b>无出国留学意向：</b>按实施办法规定，有明确出国留学意向者不具备保送推荐资格（国际课程班走海外升学路径）。</p>
          </div>
          <div class="pol-mini">
            <b>② 为什么大学保送要求以“小语种”为主？未来出路怎么样？</b>
            <p>• <b>国家战略导向：</b>2024 年起教育部推动外语保送向“非通用语种 + 复合型涉外人才”转型，因此清北、华五等综合 985 不再面向外语保送生投放纯英语专业。<br>• <b>复合出路多元：</b>虽本科不能转出外语学院，但许多 985 专门开设<b>“小语种 + 法学 / 国际政治 / 经济管理 / 新闻传播 / 数据”双学位与辅修项目</b>，本科毕业保研或跨考涉外法治、国际贸易、外交与国关同样极具竞争力。</p>
          </div>
        </div>

        <div class="pol-story">
          <h3><span class="qc-inline-tag">真实案例</span>「小雨」在济外 3 年是怎么免高考保送 985 的？</h3>
          <p class="sc-p">假设初三女生<b>小雨</b>初中只学过英语、从未碰过任何小语种，凭 660 中考分 + 150 外语加试考进济外公办高中部，高中选择主修英语：</p>
          <div class="pol-steps-4">
            <div class="pol-st"><span>第 1 步 · 高一至高三上</span><b>全科量化抢校内前 144 名</b><p>小雨语数外与选考科目全程保持年级顶尖，高三上期末总积分排进<b>全年级前 144 名</b>，正式拿到教育部公示的外语类保送资格。</p></div>
            <div class="pol-st"><span>第 2 步 · 高三寒假（12–1 月）</span><b>凭语数英去名校考笔面试</b><p>小雨以“零起点小语种”考生身份同时报考北大、浙大、北理等校，凭过硬的<b>语文 + 数学 + 高阶英语笔试 + 外语面试</b>迎战名校自主校测。</p></div>
            <div class="pol-st is-win"><span>第 3 步 · 高三 2–3 月</span><b>提前免高考上岸 985！</b><p>小雨通过浙江大学小语种考核并确认拟录取，<b>直接免参加 6 月高考</b>，提前半年手握 985 通知书！万一理想校未过，也可保底其他录取校或照常高考。</p></div>
            <div class="pol-st"><span>第 4 步 · 大学入学后</span><b>大一零起点学小语种</b><p>进入浙大后大一从字母表零基础系统学习小语种（严禁转出非外语专业），并辅修涉外法治/国际经贸双学位，为保研与高端就业铺路。</p></div>
          </div>
        </div>

        <div class="pol-rules-box">
          <h4>家长必核 3 条关键口径（看懂数据 + 选准路线不踩坑）</h4>
          <ul>
            <li><b>为什么 2026 数据写“144 名额里：清北 9 人、C9 55 人、985 131 人”？（不是加起来超 144！）</b>这是<b>层层包含关系（985 包含 C9、C9 包含清北）</b>——144 名保送生中，<b>131 人拿到 985 录取</b>，其中 <b>55 人进入最顶尖的 C9 联盟</b>，其中最拔尖的 <b>9 人进入清华、北大</b>！另“211 录取 202 人次”是因为一名学子可同时通过多校考核、手握多份预录取通知书再择一确认。</li>
            <li><b>学籍与资格硬红线：</b>保送资格严格要求<b>具有公办「济南外国语学校」正式高中学籍、本校完整高中就读经历、且明确无出国留学意向</b>；民办三箭分校及国际课程班与本部保送学籍不可直接混为一谈，一切以当年教育部与学校官方《学生保送推荐实施办法》为准。</li>
            <li><b>最适合哪类学生？</b>英语/语言语感出色、文化课全面且<b>真心接受本科读小语种专业（或走“小语种+双学位/考研复合路线”）</b>的优秀学生；若孩子目标明确只想本科直读计算机、电子信息、临床医学等纯理工/医科专业，进济外走常规高考或选择省实验、历城二中等校往往更契合。</li>
          </ul>
        </div>

        ${showFootLinks ? `<div class="sc-hero-acts" style="margin-top:14px">
          <a class="btn btn-primary btn-sm" href="#/schools/hs/hs-jnfls">查看济外公办高中部完整档案（2024–2026 分数线与历年保送实证） →</a>
          <a class="btn btn-sm" href="#/zongping?target=hs-jnfls">测算济外 2026 免中考综评（113 人）通过把握 →</a>
          <a class="btn btn-sm" href="#/schools/policy">看济南初升高全部 5 条通道白话图解 →</a>
        </div>` : ""}
      </section>`;
  }

  function renderHSDetail(el, id) {
    const H = getHelpers();
    const sc = BY_ID.get(id);
    if (!sc) {
      el.innerHTML = `<div class="sc-crumb"><a href="#/schools/hs">← 返回高中学府</a></div>
        <div class="empty"><h3>没有找到这所高中</h3><a class="btn btn-primary" href="#/schools/hs">浏览全部高中学府</a></div>`;
      return;
    }
    const s = sc.scores || {}, zp = sc.zongping2026;
    const tierCls = TIER_CLS[sc.tier] || "t5";
    const url = H ? H.safeUrl(sc.website) : "";
    const linkedJuniors = H ? (sc.linkedJuniorIds || []).map((jid) => H.juniorById(jid)).filter(Boolean) : [];

    const scoreRows = [
      { y: "2026年", v: s.y2026, g: GUIDE.y2026, rank: sc.rank2026 },
      { y: "2025年", v: s.y2025, g: GUIDE.y2025, rank: null },
      { y: "2024年", v: s.y2024, g: GUIDE.y2024, rank: null }
    ];

    const facts = [
      ["招生片区", `${sc.admissionZone}（校区位于${sc.district}）`],
      ["办学性质", `${sc.nature} · ${sc.system || "高级中学"}`],
      sc.group ? ["教育集团", sc.group] : null,
      sc.founded ? ["建校历史", sc.founded] : null,
      sc.boarding ? ["走读 / 寄宿", sc.boarding] : null,
      sc.tuition ? ["学费参考", sc.tuition] : null,
      sc.address ? ["主校区址", sc.address] : null,
      (sc.campuses && sc.campuses.length) ? ["主要校区", sc.campuses.join("；")] : null,
      sc.wechat ? ["官方公众号", sc.wechat] : null,
      url ? ["官方网站", `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(url.replace(/^https?:\/\//, ""))} ↗</a>`, true] : null
    ].filter(Boolean);

    const miniMap = H ? H.mapSVGHTML({ district: sc.district, focusSchool: sc, scope: "all", map3d: HS.map3d, onlyFocus: true }) : "";

    el.innerHTML = `<nav class="sc-crumb" aria-label="面包屑">
        <a href="#/schools/hs">← 返回高中学府</a>
        <span>/</span>
        <a href="#/schools/hs">${esc(sc.admissionZone)}</a>
        <span>/</span>
        <span>${esc(sc.name)}</span>
      </nav>
      <section class="panel sc-hero">
        <div class="sc-hero-grid">
          <div class="sc-hero-main">
            <div class="sc-hero-badges">
              <span class="sc-tier ${tierCls}">${esc(sc.tier)}</span>
              <span class="sc-pill">${esc(sc.admissionZone)}</span>
              <span class="sc-pill">${esc(sc.nature)}</span>
              ${sc.isRecommendPilot ? `<span class="sc-acc is-exact">2026 免中考综评试点${zp && zp.quota2026 ? `（${zp.quota2026}人）` : ""}</span>` : ""}
            </div>
            <h1>${esc(sc.name)}</h1>
            ${(sc.aliases && sc.aliases.length) ? `<p class="sc-hero-alias">常用简称 / 校区：${esc(sc.aliases.join("、"))}</p>` : ""}
            <div class="sc-hero-heat">
              <div class="sc-heat-row">
                ${H ? H.starsHTML(sc.stars) : ""}
                <span class="sc-heat-val">家长关注度 <b>${esc(sc.heat)}</b> / 100</span>
              </div>
              <div class="sc-heat-bar is-lg"><i style="width:${Math.max(25, Math.min(100, Number(sc.heat) || 75))}%"></i></div>
              <small>${esc(sc.scoreNote || "以下录取分数线均核自济南市教育局官方公布数据（满分660分）")}</small>
            </div>
            ${(sc.tags && sc.tags.length) ? `<div class="sc-tags is-lg">${sc.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
            <div class="sc-hero-acts">
              <a class="btn btn-primary" href="#/schools/path?senior=${encodeURIComponent(sc.id)}">按6科分差测算考取规划 →</a>
              <a class="btn" href="#/?t=zk">刷济南历年中考真题</a>
              <a class="btn" href="#/?t=mock">刷一模二模实战卷</a>
            </div>
          </div>
          ${miniMap ? `<div class="sc-hero-map">
            <div class="sc-hero-map-bar">
              <span>${H.coordBadge(sc.coordAccuracy)}</span>
              <div class="sc-view-seg" role="group" aria-label="视角切换">
                <button type="button" class="${HS.map3d ? "on" : ""}" data-hs-3d="1">3D</button>
                <button type="button" class="${!HS.map3d ? "on" : ""}" data-hs-3d="0">平面</button>
              </div>
            </div>
            ${miniMap}
            <div class="sc-hero-map-f">
              <p>${esc(sc.address || `济南市${sc.district}`)}</p>
              <div class="sc-hero-map-links">
                <a class="btn btn-sm" href="${esc(H.amapUrl(sc))}" target="_blank" rel="noopener noreferrer">高德 3D 实景 ↗</a>
                <a class="btn btn-sm" href="${esc(H.baiduMapUrl(sc))}" target="_blank" rel="noopener noreferrer">百度地图 ↗</a>
              </div>
            </div>
          </div>` : ""}
        </div>
      </section>

      <section class="panel hs-score-panel">
        <div class="hs-score-head">
          <div>
            <h2>2024–2026 官方统招录取分数线与指导线对比</h2>
            <p>${esc(sc.scoreNote || "满分 660 分，柱条长度直观呈现相对当年普高指导线的分差位置。")}</p>
          </div>
          <span class="sc-acc is-exact">官方公示数据</span>
        </div>
        <div class="hs-bars">
          ${scoreRows.map((r) => {
            const hasV = typeof r.v === "number";
            const normal = isNormal660(sc);
            const maxRef = !normal ? 720 : 620;
            const minRef = !normal ? 480 : 300;
            const pct = hasV ? Math.max(12, Math.min(100, Math.round(((r.v - minRef) / (maxRef - minRef)) * 100))) : 0;
            const gPct = Math.max(8, Math.min(95, Math.round(((r.g - minRef) / (maxRef - minRef)) * 100)));
            const diff = hasV && normal ? r.v - r.g : null;
            return `<div class="hs-bar-row">
              <div class="hs-bar-yr"><b>${r.y}</b><span>${normal ? `指导线 ${r.g}` : "满分 810"}</span></div>
              <div class="hs-bar-track">
                ${normal ? `<i class="hs-bar-guide" style="left:${gPct}%" title="${r.y}普高指导线 ${r.g}分"></i>` : ""}
                ${hasV ? `<u class="hs-bar-fill" style="width:${pct}%"></u>` : '<span class="hs-bar-none">当年未单列统招线 / 批次统筹</span>'}
              </div>
              <div class="hs-bar-val">
                ${hasV ? `<b>${r.v} 分</b>${diff != null ? `<small>${diff >= 0 ? `超指导线 +${diff}` : `指导线 ${diff}`}</small>` : (!normal ? "<small>含150分外语加试</small>" : "")}${r.rank ? `<small>位次 ${r.rank}</small>` : ""}` : "<span>—</span>"}
              </div>
            </div>`;
          }).join("")}
        </div>
      </section>

      ${sc.id === "hs-jnfls" ? jnflsScoreMindmapHTML(false) : ""}

      ${zp ? `<section class="panel hs-zp-card">
        <div class="hs-score-head">
          <div>
            <h2>免中考提前直升通道：2026 综合评价招生试点（原推荐生）</h2>
            <p>自 2026 年起原推荐生全面转型为综合评价招生，通过 5 月中旬笔试+面试拟录取即可<b>免参加 6 月中考直接升学</b>。</p>
          </div>
          ${zp.quota2026 ? `<span class="hs-zp-num">2026 计划 <b>${zp.quota2026}</b> 人</span>` : '<span class="sc-acc is-exact">集团统筹招录</span>'}
        </div>
        <dl class="sc-kv hs-zp-kv">
          <div><dt>计划与范围</dt><dd>${esc(zp.scope)}</dd></div>
          <div><dt>报考门槛</dt><dd>${esc(zp.threshold)}</dd></div>
          <div><dt>考核方式</dt><dd>${esc(zp.examFormat || "5月中旬笔试+面试（录取即免中考）")}</dd></div>
          ${zp.writtenSubjects ? `<div><dt>笔试内容</dt><dd>${esc(zp.writtenSubjects)}</dd></div>` : ""}
          ${zp.interviewFormat ? `<div><dt>面试形式</dt><dd>${esc(zp.interviewFormat)}</dd></div>` : ""}
        </dl>
        <div style="margin-top:12px"><a class="btn btn-primary btn-sm" href="#/zongping?target=${encodeURIComponent(sc.id)}">测算本校推荐生/综评通过把握与备考方案 →</a></div>
      </section>` : ""}

      ${sc.id === "hs-jnfls" ? jnflsPolicyCardHTML("hs-main") : (sc.id === "hs-lc-jiwai-sanjian" ? `${jnflsScoreMindmapHTML(true)}${jnflsPolicyCardHTML("hs-sanjian")}` : "")}

      ${hsGaokaoPanelHTML(sc)}

      <div class="sc-detail-grid">
        <section class="panel sc-sec">
          <h2>基础档案</h2>
          <dl class="sc-kv">${facts.map(([k, v, raw]) => `<div><dt>${esc(k)}</dt><dd>${raw ? v : esc(v)}</dd></div>`).join("")}</dl>
        </section>
        <section class="panel sc-sec">
          <h2>学校概况与荣誉</h2>
          <p class="sc-p">${esc(sc.summary)}</p>
          ${(sc.honors && sc.honors.length) ? `<div class="sc-subblock"><h3>公开荣誉与资质</h3><div class="sc-honors">${sc.honors.map((h) => `<span>${esc(h)}</span>`).join("")}</div></div>` : ""}
        </section>
        <section class="panel sc-sec">
          <h2>招生方式与指标生 / 综评（原推荐生）政策</h2>
          ${sc.admission ? `<div class="sc-subblock"><h3>招生途径</h3><p class="sc-p">${esc(sc.admission)}</p></div>` : ""}
          ${sc.quotaNote ? `<div class="sc-subblock"><h3>指标生与特色班说明</h3><p class="sc-p">${esc(sc.quotaNote)}</p></div>` : ""}
        </section>
        <section class="panel sc-sec">
          <h2>办学特色与适配画像</h2>
          ${sc.features ? `<div class="sc-subblock"><h3>教学特色与优势</h3><p class="sc-p">${esc(sc.features)}</p></div>` : ""}
          ${sc.fitFor ? `<div class="sc-subblock"><h3>适合哪类学生</h3><p class="sc-p sc-fit">${esc(sc.fitFor)}</p></div>` : ""}
        </section>
      </div>

      ${linkedJuniors.length ? `<section class="sc-papers-sec">
        <div class="sc-sec-top"><h2 class="sec-h">同教育集团 / 密切关联初中学府<small>${linkedJuniors.length} 所</small></h2><a class="btn-link" href="#/schools">浏览全部 220 所初中 →</a></div>
        <div class="sc-grid">${linkedJuniors.map((j) => H.juniorCardHTML(j)).join("")}</div>
      </section>` : ""}

      ${hsDisclaimerHTML()}`;
    document.title = `${sc.name} - 济南高中学府 - 泉城题库`;
  }

  // ==================== 6 科分差补足规划 & 全站 716 套真题精准配卷引擎 ====================
  function paperDistricts(p) {
    return (Array.isArray(p.districts) && p.districts.length ? p.districts : String(p.district || "").split(/[\/、&·，,]+/)).map((d) => String(d).trim()).filter(Boolean);
  }
  function paperMonth(p) {
    const m = `${p.examDate || ""} ${p.title || ""}`.match(/(20\d\d)\s*[年.\-/]\s*(\d{1,2})(?!\d)/);
    if (m && +m[2] >= 1 && +m[2] <= 12) return +m[1] * 100 + +m[2];
    return (+p.year || 2000) * 100 + 6;
  }
  function paperTypeTag(p) {
    const s = `${p.title || ""} ${p.shortTitle || ""} ${p.examType || ""} ${p.term || ""}`;
    if (/中考真题|中考.{0,6}官方真题|年济南(?:市)?中考/.test(s) && !/[一二三]模|模拟|适应/.test(s)) return "zk";
    if (/[一二三]模|模拟|适应性|复习诊断/.test(s)) return "mock";
    if (/期末/.test(s)) return "final";
    if (/期中/.test(s)) return "mid";
    return "other";
  }

  function pickRealPapersForSubject(subjectName, rate, district) {
    if (!subjectName || !PAPERS.length) return { papers: [], stageLabel: "", filterUrl: `#/?s=${encodeURIComponent(subjectName)}` };
    const pool = PAPERS.filter((p) => p.subject === subjectName && (p.grade === "九年级" || p.grade === "八年级"));
    const stage = rate < 0.70 ? "base" : (rate < 0.85 ? "mid" : "top");
    const stageLabel = stage === "base" ? "基础补漏 · 优先期中/期末统考卷" : (stage === "mid" ? "中档提分 · 优先一模/二模与期末卷" : "压轴冲顶 · 优先中考真题与主城一二模");
    const scored = pool.map((p) => {
      const tp = paperTypeTag(p);
      const ds = paperDistricts(p);
      let w = 0;
      if (p.grade === "九年级") w += 60;
      else w += 15;
      if (district && ds.includes(district)) w += 35;
      else if (ds.includes("历下区") || ds.includes("市中区") || ds.includes("历城区") || ds.includes("济南市统考") || ds.includes("济南市")) w += 12;
      if (stage === "base") {
        if (tp === "mid" || tp === "final") w += 42;
        else if (tp === "mock") w += 16;
      } else if (stage === "mid") {
        if (tp === "mock") w += 45;
        else if (tp === "final") w += 30;
        else if (tp === "zk") w += 20;
      } else {
        if (tp === "zk") w += 52;
        else if (tp === "mock") w += 42;
      }
      if ((p.f || "").includes("s")) w += 10; // 有分步精讲优先
      return { p, w, mo: paperMonth(p) };
    }).sort((a, b) => b.w - a.w || b.mo - a.mo);

    const picked = scored.slice(0, 3).map((x) => x.p);
    const distCount = district ? pool.filter((p) => p.grade === "九年级" && paperDistricts(p).includes(district)).length : 0;
    const typeParam = stage === "top" ? "&t=zk" : (stage === "mid" ? "&t=mock" : "");
    const filterUrl = `#/?s=${encodeURIComponent(subjectName)}&g=${encodeURIComponent("九年级")}${distCount >= 2 ? `&d=${encodeURIComponent(district)}` : ""}${typeParam}`;
    return { papers: picked, stageLabel, filterUrl, stage };
  }

  function buildSubjectGapPlan(subs, curTotal, targetScore, targetName) {
    const rawGap = targetScore - curTotal;
    const needGain = rawGap > 0 ? rawGap : Math.min(12, Math.max(0, 625 - curTotal));
    const isStretch = rawGap <= 0;

    const rows = SUB_META.map((m) => {
      const curRaw = Math.max(0, Math.min(m.rawMax, Number(subs[m.key]) || 0));
      const curW = Math.round(curRaw * m.weight);
      const rate = curRaw / m.rawMax;
      const realisticCap = Math.min(m.rawMax, Math.max(curRaw, Math.min(m.capMax, curRaw + m.gainCap)));
      const headRoom = Math.max(0, realisticCap - curRaw);
      let status = "稳健优势", cls = "is-ok";
      if (m.key === "pe" && curRaw < 58) { status = "优先拿满"; cls = "is-hot"; }
      else if (rate < 0.70) { status = "短板主攻"; cls = "is-hot"; }
      else if (rate < 0.84) { status = "提分快车道"; cls = "is-mid"; }
      return { m, curRaw, curW, rate, realisticCap, headRoom, addRaw: 0, addW: 0, status, cls };
    });

    // 1. 迭代分配补分：先拿满体育至58-60（若缺口存在且体育<58），再按 (短板程度 * 弹性 * 折算权重) 逐分分配文化5科
    let remain = needGain;
    const peRow = rows.find((r) => r.m.key === "pe");
    if (remain > 0 && peRow && peRow.curRaw < 59) {
      const addPe = Math.min(remain, 59 - peRow.curRaw);
      peRow.addRaw += addPe;
      peRow.addW = Math.round((peRow.curRaw + peRow.addRaw) * peRow.m.weight) - peRow.curW;
      remain = needGain - rows.reduce((s, r) => s + r.addW, 0);
    }

    let guard = 0;
    while (remain > 0 && guard < 260) {
      guard++;
      let best = null, bestScore = -1;
      for (const r of rows) {
        if (r.m.key === "pe" && r.curRaw + r.addRaw >= 60) continue;
        if (r.curRaw + r.addRaw >= r.realisticCap) continue;
        const nowRate = (r.curRaw + r.addRaw) / r.m.rawMax;
        const urgency = Math.max(0.08, 1.02 - nowRate);
        const sc = urgency * r.m.elasticity * r.m.weight;
        if (sc > bestScore) { bestScore = sc; best = r; }
      }
      if (!best) break;
      best.addRaw += 1;
      best.addW = Math.round((best.curRaw + best.addRaw) * best.m.weight) - best.curW;
      remain = needGain - rows.reduce((s, r) => s + r.addW, 0);
    }

    const totalPlannedGain = rows.reduce((s, r) => s + r.addW, 0);
    const topAcademic = rows
      .filter((r) => r.m.paperSub)
      .slice()
      .sort((a, b) => b.addW - a.addW || a.rate - b.rate)
      .slice(0, 3);

    return { rows, topAcademic, rawGap, needGain, totalPlannedGain, targetScore, targetName, isStretch };
  }

  // ==================== 免中考：2026 综合评价招生（原推荐生）12 校 1,392 名额全览 ====================
  function renderZongpingGuideHTML(junior) {
    const pilots = LIST.filter((x) => x.zongping2026 && x.zongping2026.quota2026).sort((a, b) => b.zongping2026.quota2026 - a.zongping2026.quota2026);
    const total26 = ZP_INFO ? ZP_INFO.totalQuota2026 : 1392;
    const total25 = ZP_INFO ? ZP_INFO.totalQuota2025 : 841;
    const fitBadge = PATH.rankTier === "top5"
      ? '<span class="hs-gap is-ok">高度匹配：校内前 5% 是免中考综评的核心主力梯队，强烈建议 5 月全力冲刺！</span>'
      : PATH.rankTier === "top15"
      ? '<span class="hs-gap is-mid">值得冲刺：校内前 15% 且数理/语文/外语有单科亮点的考生，可精选 1 所匹配梯度试点校试水，未录取完全不影响 6 月中考！</span>'
      : '<span class="hs-gap is-push">建议以 6 月中考指标生 + 统招生为主战场，先通过上方 6 科提分规划把总分拉升至目标梯队。</span>';

    return `<div class="hs-path-box is-zongping" id="hsZongpingBox">
      <div class="hs-path-h">
        <h3>④ 免中考提前直升通道：2026 综合评价招生试点（原推荐生）</h3>
        <a class="btn btn-primary btn-sm" href="#/zongping?score=${encodeURIComponent(PATH.score)}">打开「推荐生」独立专属频道 →</a>
      </div>
      <p class="sc-p">${esc(ZP_INFO ? ZP_INFO.policySummary : "自2026年起济南市正式将原“推荐生”转型为「普通高中综合评价招生试点」，首批12所试点高中共招1392人（比2025年841人扩招65.5%），5月中旬笔试+面试录取后免参加6月中考。")}</p>
      <div class="hs-zp-stats">
        <div><span>2026 总名额</span><b>${total26} 人</b><small>较 2025 年 ${total25} 人 +65.5%</small></div>
        <div><span>测试窗口</span><b>5 月 16–17 日</b><small>中考前约 1 个月</small></div>
        <div><span>考核形式</span><b>笔试 + 面试</b><small>未录不影响 6 月中考</small></div>
      </div>
      <div class="hs-gap-row" style="margin-top:10px">${fitBadge}</div>
      <p class="sc-p hs-subp"><b>硬性门槛提醒：</b>${esc(ZP_INFO ? ZP_INFO.baseThreshold : "初中三年综合素质评价总评A级，考查科目均合格，生物/地理按各校当年简章执行。")}${junior && (junior.district === "历城区" || junior.district === "长清区") ? `（您所选初中位于<b>${esc(junior.district)}</b>，请重点关注${junior.district === "历城区" ? "历城二中定向 200 人及历城一中 140 人" : "大学城实验面向长清定向 90 人"}专属名额！）` : ""}</p>
      <div class="hs-tbl-scroll hs-zp-tbl-wrap">
        <table class="hs-tbl hs-zp-tbl">
          <thead>
            <tr>
              <th>2026 试点高中（共 12 校）</th>
              <th>免中考名额</th>
              <th>2026 招生范围与项目说明</th>
              <th>生物/地理与综评门槛</th>
            </tr>
          </thead>
          <tbody>
            ${pilots.map((sc) => {
              const z = sc.zongping2026;
              return `<tr>
                <td class="hs-td-name"><a href="#/schools/hs/${esc(sc.id)}"><b>${esc(sc.name)}</b></a><div class="hs-td-meta"><span>${esc(sc.district)}</span>${sc.scores && sc.scores.y2026 ? `<span>2026统招线 ${sc.scores.y2026}分</span>` : ""}</div></td>
                <td class="hs-td-sc"><b>${z.quota2026} 人</b></td>
                <td class="hs-td-note">${esc(z.scope)}</td>
                <td class="hs-td-note">${esc(z.threshold)}</td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>`;
  }

  // ==================== 初升高路径参考仪主输出 ====================
  function zoneForJunior(j) {
    if (!j) return "市区统招";
    if (j.district === "章丘区") return "章丘区招生";
    if (j.district === "长清区") return "长清区招生";
    return "市区统招";
  }

  function renderPathOutputHTML() {
    const H = getHelpers();
    const junior = PATH.juniorId && H ? H.juniorById(PATH.juniorId) : null;
    const targetHS = PATH.seniorId ? BY_ID.get(PATH.seniorId) : null;
    const score = Math.max(300, Math.min(660, Number(PATH.score) || 545));
    const zone = targetHS ? targetHS.admissionZone : zoneForJunior(junior);

    const zonePool = LIST.filter((x) => {
      if (!isNormal660(x)) return false;
      if (zone === "章丘区招生") return x.admissionZone === "章丘区招生" || x.admissionZone === "面向全市";
      if (zone === "长清区招生") return x.admissionZone === "长清区招生" || x.admissionZone === "市区统招" || x.admissionZone === "面向全市";
      return x.admissionZone === "市区统招" || x.admissionZone === "面向全市";
    }).map((x) => {
      const s = x.scores || {};
      const refScore = typeof s.y2026 === "number" ? s.y2026 : (typeof s.y2025 === "number" ? s.y2025 - 10 : null);
      const refYear = typeof s.y2026 === "number" ? 2026 : (typeof s.y2025 === "number" ? 2025 : null);
      return { sc: x, refScore, refYear };
    }).filter((x) => x.refScore != null).sort((a, b) => b.refScore - a.refScore);

    const chong = zonePool.filter((x) => x.refScore > score + 4 && x.refScore <= score + 24);
    const wen = zonePool.filter((x) => x.refScore >= score - 12 && x.refScore <= score + 4);
    const bao = zonePool.filter((x) => x.refScore < score - 12 && x.refScore >= Math.max(GUIDE.y2026 - 10, score - 45));

    const diffGuide = score - GUIDE.y2026;
    const linkedHighs = junior ? LIST.filter((h) => (h.linkedJuniorIds || []).includes(junior.id)) : [];

    // 确定分科提分规划的目标锚点
    let planTargetScore = score + 12, planTargetName = "冲击更高梯队（+12分）";
    if (targetHS && isNormal660(targetHS) && typeof (targetHS.scores && targetHS.scores.y2026) === "number") {
      planTargetScore = targetHS.scores.y2026;
      planTargetName = `${targetHS.shortName || targetHS.name}（2026统招线 ${planTargetScore}分）`;
    } else if (score < GUIDE.y2026) {
      planTargetScore = GUIDE.y2026 + 5;
      planTargetName = `稳过 2026 普高指导线（${GUIDE.y2026}分 + 5分安全垫）`;
    } else if (chong.length) {
      const pubChong = chong.filter((x) => x.sc.nature === "公办");
      const pick = (pubChong.length ? pubChong[pubChong.length - 1] : chong[chong.length - 1]);
      planTargetScore = pick.refScore;
      planTargetName = `${pick.sc.shortName || pick.sc.name}（2026统招线 ${pick.refScore}分）`;
    }
    const plan = buildSubjectGapPlan(PATH.subs, score, planTargetScore, planTargetName);

    let targetBlock = "";
    if (targetHS) {
      const ts = targetHS.scores || {}, ref26 = ts.y2026, normal = isNormal660(targetHS);
      let gapHTML = "";
      if (!normal) {
        gapHTML = `<p class="sc-p"><b>${esc(targetHS.name)}</b>采用<b>外语加试后综合成绩</b>录取（2026年线 ${ref26 || "—"} 分），不能与纯 660 文化分直接相减，需重点准备英语听说与综合加试。</p>`;
      } else if (typeof ref26 === "number") {
        const g = score - ref26;
        const badge = g >= 5 ? `<span class="hs-gap is-ok">高于 2026 统招线 +${g} 分（统招较稳）</span>`
          : (g >= -8 ? `<span class="hs-gap is-mid">接近 2026 统招线（${g >= 0 ? "+" + g : g} 分，冲刺/指标生区间）</span>`
          : `<span class="hs-gap is-push">距 2026 统招线差 ${Math.abs(g)} 分（下方已自动拆解各科补分方案！）</span>`);
        gapHTML = `<div class="hs-gap-row">${badge}${targetHS.rank2026 ? `<span class="sc-pill">2026最低位次约 ${targetHS.rank2026} 名</span>` : ""}${targetHS.zongping2026 && targetHS.zongping2026.quota2026 ? `<span class="sc-acc is-exact">2026免中考综评 ${targetHS.zongping2026.quota2026}人</span>` : ""}</div>
          <p class="sc-p">参照 2026 官方统招线 <b>${ref26} 分</b>${ts.y2025 ? `（2025 为 ${ts.y2025} 分` : ""}${ts.y2024 ? `，2024 为 ${ts.y2024} 分）` : (ts.y2025 ? "）" : "")}。${targetHS.hasQuota ? "该校向各初中分配不低于 60% 指标生计划，校内排名前段可享显著降分优势。" : "该校以统招/特色批次为主，请重点锚定统招位次。"}</p>`;
      } else {
        gapHTML = `<p class="sc-p">该校近年以批次统筹/征集志愿为主，暂无单列 2026 统招分，建议以 2026 普高指导线 ${GUIDE.y2026} 分为底线并关注官方招生简章。</p>`;
      }
      targetBlock = `<div class="hs-path-box is-target">
        <div class="hs-path-h"><h3>目标高中专项对照：${esc(targetHS.name)}</h3><a class="btn-link" href="#/schools/hs/${esc(targetHS.id)}">查看该校完整档案 →</a></div>
        ${gapHTML}
      </div>`;
    }

    const recTip = PATH.rankTier === "top5"
      ? "孩子处于<b>校内前 5% 头部梯队</b>，强烈建议关注下方<b>2026 综合评价招生试点（原 12 所推荐生，1,392 个免中考名额）</b>5 月提前笔试+面试，同时稳占指标生第一志愿优势。"
      : PATH.rankTier === "top15"
      ? "孩子处于<b>校内前 15% 上游梯队</b>，正是<b>济南中考指标生政策最大受益区间</b>！2026 起扩增至 <b>3 个平行指标生志愿</b>，建议按“1 冲理想名校 + 2 稳区域重点 + 3 保优质公办”科学梯度填报。"
      : PATH.rankTier === "top30"
      ? "孩子处于<b>校内前 30% 中上梯队</b>，建议稳扎稳打守住 2026 指导线（435 分）以上 80–120 分区间，用好 3 个指标生平行志愿锁定优质公办高中。"
      : "孩子目前处于<b>潜力提升期</b>，首要任务是按下方 6 科补分规划夯实基础、稳过普高指导线（2026 为 435 分），并同步关注公办普高与优质民办普高机会。";

    const juniorQuotaTip = junior
      ? `已选初中：<b>${esc(junior.name)}</b>（${esc(junior.district)} · ${esc(junior.nature)} · ${esc(junior.tier)}）。${junior.tier === "泉城领航" ? "该校整体生源雄厚，统招裸分竞争力极强；校内指标生竞争相对激烈，更看重前段排名与压轴题拿分。" : "在稳健公办/口碑初中就读，非择校生只要冲击校内前段排名，往往能凭借 60%+ 指标生名额以低于统招线的分数考入理想重点高中！"}`
      : "未指定具体初中（按全市通用口径测算）。在左侧选择孩子所在初中后，下方真题配卷会自动优先匹配本区统考真题！";

    const listGroup = (title, cls, items, emptyTxt) => `<div class="hs-tier-col ${cls}">
      <h4>${title}<i>${items.length} 所</i></h4>
      ${items.length ? `<ul>${items.slice(0, 8).map((x) => {
        const d = x.refScore - score;
        return `<li><a href="#/schools/hs/${esc(x.sc.id)}"><b>${esc(x.sc.shortName || x.sc.name)}</b><span>${x.refScore}分<em>${d > 0 ? `+${d}` : d}</em></span></a></li>`;
      }).join("")}</ul>` : `<p class="hs-col-empty">${emptyTxt}</p>`}
    </div>`;

    const distPref = junior ? junior.district : "";
    const topSubCards = plan.topAcademic.map((r, idx) => {
      const rec = pickRealPapersForSubject(r.m.paperSub, r.rate, distPref);
      const tgtRaw = r.curRaw + r.addRaw;
      return `<div class="hs-drill-card">
        <div class="hs-drill-h">
          <div>
            <span class="hs-drill-rank">主攻 ${idx + 1}</span>
            <b>${esc(r.m.name)}</b>
            <em class="hs-drill-gain">${r.curRaw} → ${tgtRaw} 分（卷面 +${r.addRaw}${r.m.weight < 1 ? `，折合总分 +${r.addW}` : ""}）</em>
          </div>
          <span class="hs-drill-stage">${esc(rec.stageLabel)}</span>
        </div>
        <p class="hs-drill-tip">${esc(r.m.tip)}</p>
        ${rec.papers.length ? `<ul class="hs-drill-papers">${rec.papers.map((p) => `<li><a href="#/p/${esc(p.id)}"><b>${esc(E.cleanPaperTitle(p.title))}</b><span>立即做题 →</span></a></li>`).join("")}</ul>` : ""}
        <div class="hs-drill-acts">
          <a class="btn btn-primary btn-sm" href="${rec.filterUrl}">刷${distPref ? esc(distPref) + "/" : ""}九年级${esc(r.m.name)}真题 →</a>
          <a class="btn btn-sm" href="#/practice?s=${encodeURIComponent(r.m.paperSub)}&g=${encodeURIComponent("九年级")}">进入${esc(r.m.name)}高频考点专项练</a>
        </div>
      </div>`;
    }).join("");

    const top1Name = plan.topAcademic[0] ? plan.topAcademic[0].m.name : "数学";
    const top2Name = plan.topAcademic[1] ? plan.topAcademic[1].m.name : "英语";
    const top3Name = plan.topAcademic[2] ? plan.topAcademic[2].m.name : "物理";

    return `<div class="hs-path-out">
      <div class="hs-anchor-bar">
        <div>
          <span>6 科精确折算总分（满分 660）</span>
          <strong>${score} 分</strong>
        </div>
        <div>
          <span>对比 2026 指导线（${GUIDE.y2026}分）</span>
          <b class="${diffGuide >= 0 ? "is-ok" : "is-bad"}">${diffGuide >= 0 ? `高于指导线 +${diffGuide} 分` : `低于指导线 ${diffGuide} 分`}</b>
        </div>
        <div>
          <span>适用招生片区</span>
          <b>${esc(zone)}</b>
        </div>
      </div>

      ${targetBlock}

      ${linkedHighs.length ? `<div class="hs-path-box is-group">
        <div class="hs-path-h"><h3>同教育集团关联高中（教研同频）</h3></div>
        <div class="hs-link-chips">${linkedHighs.map((h) => `<a class="btn btn-sm" href="#/schools/hs/${esc(h.id)}">${esc(h.name)}${h.scores && h.scores.y2026 ? `（2026线 ${h.scores.y2026}分）` : ""} →</a>`).join("")}</div>
      </div>` : ""}

      <div class="hs-path-box">
        <div class="hs-path-h"><h3>① 指标生与综评通道策略（2026 官方口径）</h3><a class="btn-link" href="#/schools/policy">看不懂“3个平行志愿”？点看白话图解 →</a></div>
        <p class="sc-p">${recTip}</p>
        <p class="sc-p hs-subp">${juniorQuotaTip}</p>
        <p class="sc-p hs-subp"><b>大白话速懂“指标生 3 个平行志愿”：</b>就是优质公办高中把 ≥60% 的名额分到各初中，只跟本校同学拼；2026 起从只能填 1 所改成可填 <b>A(冲) / B(稳) / C(保) 3 所学校</b>，电脑按本校分数从高到低依次查 A→B→C，A 满了自动看 B、B 满了看 C，大大降低滑档风险！<a href="#/schools/policy" style="color:var(--brand);font-weight:600"> 查看完整小明选校例子与全部批次解读 →</a></p>
      </div>

      <div class="hs-path-box">
        <div class="hs-path-h"><h3>② 统招生「冲 · 稳 · 保」真实高中梯度（对照 2026 官方统招线）</h3></div>
        <div class="hs-tier-3">
          ${listGroup("冲一冲（+5～+24分）", "is-chong", chong, score >= 582 ? "当前分数已达全市最高统招线梯队！" : "当前分段暂无区间内冲刺校，可先聚焦下方分科提分")}
          ${listGroup("稳一稳（-12～+4分）", "is-wen", wen, "可适当调整模拟分数或切换招生片区查看")}
          ${listGroup("保一保（-45～-13分）", "is-bao", bao, score < GUIDE.y2026 ? "当前低于 2026 指导线 435 分，先按下方规划主攻基础过线" : "可参考当年公办普高及优质民办普高兜底")}
        </div>
        ${(zone === "市区统招" && score >= 520) ? '<p class="sc-p hs-subp">注：<a href="#/schools/hs/hs-jnfls">济南外国语学校（高中部）</a>采用“660 中考分 + 150 外语自主测试 = 满分 810”综合分录（2026 线 626 分），不与纯 660 文化分直接比大小，<a href="#/schools/hs/hs-jnfls" style="color:var(--brand);font-weight:600">点击看 660+150=810 思维导图全解 →</a>。</p>' : ""}
      </div>

      <div class="hs-path-box is-practice" id="hsSubPlanBox">
        <div class="hs-path-h">
          <h3>③ 6 科短板诊断与补差提分规划（直连泉城 716 套真题）</h3>
          <span class="sc-acc is-exact">${plan.isStretch ? `已超线，按冲高 +${plan.totalPlannedGain} 分规划` : `目标分差 +${plan.rawGap} 分 · 规划补回 +${plan.totalPlannedGain} 分`}</span>
        </div>
        <p class="sc-p">当前锚定目标：<b>${esc(plan.targetName)}</b>。系统结合您左侧输入的 6 科成绩、各科剩余提分空间与济南中考折算权重（物理×0.9、化学×0.6），将分差拆解到每一科并从 <b>716 套全站真题</b> 中精准匹配落地练习卷：</p>

        <div class="hs-sub-diag">
          ${plan.rows.map((r) => {
            const pctNow = Math.round(r.rate * 100);
            const tgtRaw = r.curRaw + r.addRaw;
            const tgtPct = Math.round((tgtRaw / r.m.rawMax) * 100);
            return `<div class="hs-sd-item">
              <div class="hs-sd-top">
                <b>${esc(r.m.name)}</b>
                <span class="hs-sd-tag ${r.cls}">${esc(r.status)}</span>
              </div>
              <div class="hs-sd-num">
                <strong>${r.curRaw}<i>/${r.m.rawMax}</i></strong>
                ${r.addRaw > 0 ? `<em class="is-up">→ ${tgtRaw} (+${r.addW}总分)</em>` : '<em class="is-keep">稳守不失分</em>'}
              </div>
              <div class="hs-sd-bar">
                <i class="is-cur" style="width:${pctNow}%"></i>
                ${r.addRaw > 0 ? `<i class="is-tgt" style="left:${pctNow}%;width:${Math.max(2, tgtPct - pctNow)}%"></i>` : ""}
              </div>
              <small>${r.m.weight < 1 ? `折算 ${r.curW}/${r.m.maxWeighted} 分 · ` : ""}得分率 ${pctNow}%</small>
            </div>`;
          }).join("")}
        </div>
        ${(!plan.isStretch && plan.totalPlannedGain < plan.rawGap) ? `<p class="sc-p hs-subp">提示：当前距目标分差较大（${plan.rawGap} 分），单周期合理稳步提分上限约 <b>+${plan.totalPlannedGain} 分</b>，建议先分两阶段夯实主攻学科，同步关注指标生降分机会。</p>` : ""}

        <div class="hs-drill-list">${topSubCards}</div>

        <div class="hs-week-plan">
          <h4>可执行周度提分节奏（站内闭环刷题法）</h4>
          <div class="hs-week-grid">
            <div><b>周一至周四 · 晚间 40 分钟</b><p>围绕 <b>${esc(top1Name)}、${esc(top2Name)}</b> 在 <a href="#/practice?s=${encodeURIComponent(top1Name)}&g=${encodeURIComponent("九年级")}">专项练习</a> 每日精刷 1 组高频薄弱考点（10 题），英语配合 <a href="#/vocab">单词本</a> 每日背 15 个真题高频词。</p></div>
            <div><b>周五晚 + 周六 · 限时真题实战</b><p>从上方推荐清单中选 2 套 <b>${esc(top1Name)} / ${esc(top3Name)}</b> 真题按中考限时在线作答，提交后逐题看分步精讲，并将错题点红圈 ✕ 收入错题本。</p></div>
            <div><b>周日 · 错题清零 + 体育打卡</b><p>打开 <a href="#/wrong">错题本</a> 将本周错题全部“重做过关”，整理易错规律；同步坚持 30 分钟中考体育达标训练，守住 58–60 分满分红利。</p></div>
          </div>
        </div>
      </div>

      ${renderZongpingGuideHTML(junior)}
    </div>`;
  }

  function renderPathPage(el) {
    const H = getHelpers();
    const juniors = H ? H.juniorList() : [];
    const curJunior = PATH.juniorId && H ? H.juniorById(PATH.juniorId) : null;
    const jOpts = juniors.filter((j) => {
      if (!PATH.juniorQuery.trim()) return true;
      const q = PATH.juniorQuery.trim().toLowerCase();
      return j.name.toLowerCase().includes(q) || (j.shortName || "").toLowerCase().includes(q) || j.district.includes(q);
    }).slice(0, 60);

    const subInputs = SUB_META.map((m) => {
      const val = PATH.subs[m.key];
      const wVal = Math.round((Number(val) || 0) * m.weight);
      return `<label class="hs-sub-inp">
        <span><b>${m.name}</b><i>${m.weight < 1 ? `×${m.weight}=${wVal}` : `/${m.rawMax}`}</i></span>
        <input type="number" min="0" max="${m.rawMax}" value="${esc(val)}" data-path-sub="${m.key}" aria-label="${m.name}分数（满分${m.rawMax}）" />
      </label>`;
    }).join("");

    el.innerHTML = `<div class="page-t sc-page-t">
        <div>
          <div class="sc-title-row"><h1>初升高路径与分科提分仪</h1><span class="sc-stage-pill"><span class="sc-stage-dot"></span><b>660分制6科诊断 · 716套真题直连</b></span></div>
          <p>输入 6 科平时模考分数，精准折算 660 总分，实时匹配 2026 官方统招「冲·稳·保」高中、免中考综评 12 校 1,392 名额，并自动拆解分差配好全站真题练习规划。</p>
        </div>
        ${topTabsHTML("path")}
      </div>
      <div class="hs-path-grid">
        <section class="panel hs-path-form">
          <h2>填写当前情况</h2>
          <div class="hs-field">
            <label for="pathJSearch">1. 当前 / 意向初中（可选，共 220 所）</label>
            <input type="search" id="pathJSearch" class="hs-inp" value="${esc(PATH.juniorQuery)}" placeholder="搜校名或区名，如：燕山 / 育英 / 稼轩" autocomplete="off" />
            <select id="pathJunior" class="sel hs-sel" aria-label="选择初中学校">
              <option value="">不指定具体初中（按市区通用口径）</option>
              ${curJunior && !jOpts.some((x) => x.id === curJunior.id) ? `<option value="${esc(curJunior.id)}" selected>${esc(curJunior.district)} · ${esc(curJunior.name)}（${esc(curJunior.nature)}）</option>` : ""}
              ${jOpts.map((j) => `<option value="${esc(j.id)}"${PATH.juniorId === j.id ? " selected" : ""}>${esc(j.district)} · ${esc(j.name)}（${esc(j.nature)}）</option>`).join("")}
            </select>
          </div>
          <div class="hs-field">
            <label for="pathScoreNum">2. 输入 6 科成绩（自动精确折算 660 总分）</label>
            <div class="hs-sub-grid" id="hsSubGrid">${subInputs}</div>
            <div class="hs-score-input-row" style="margin-top:8px">
              <input type="range" id="pathScoreRange" min="320" max="645" step="1" value="${esc(PATH.score)}" aria-label="总分滑块" />
              <input type="number" id="pathScoreNum" min="300" max="660" value="${esc(PATH.score)}" aria-label="660折算总分" />
              <span>分</span>
            </div>
            <div class="hs-presets">
              ${[[590, "590 顶尖冲刺"], [565, "565 一类重点"], [535, "535 优质公办"], [495, "495 稳健公办"], [445, "445 过线保底"]].map(([v, t]) => `<button type="button" class="${Number(PATH.score) === v ? "on" : ""}" data-path-preset="${v}">${t}</button>`).join("")}
            </div>
          </div>
          <div class="hs-field">
            <label>3. 校内大致排名（用于指标生 / 免中考综评判断）</label>
            <div class="hs-rank-seg">
              ${[["top5", "校内前 5%"], ["top15", "校内前 15%"], ["top30", "校内前 30%"], ["mid", "校内中游"]].map(([v, t]) => `<button type="button" class="${PATH.rankTier === v ? "on" : ""}" data-path-rank="${v}">${t}</button>`).join("")}
            </div>
          </div>
          <div class="hs-field">
            <label for="pathSenior">4. 指定对比目标高中（可选）</label>
            <select id="pathSenior" class="sel hs-sel" aria-label="选择目标高中">
              <option value="">自动锁定最近冲刺高中并拆解分差</option>
              ${LIST.slice().sort((a, b) => scoreSortVal(b) - scoreSortVal(a)).map((h) => `<option value="${esc(h.id)}"${PATH.seniorId === h.id ? " selected" : ""}>${esc(h.name)}（${esc(h.admissionZone)}${h.scores && h.scores.y2026 ? ` · 2026线 ${h.scores.y2026}分` : ""}）</option>`).join("")}
            </select>
          </div>
        </section>
        <section id="hsPathOut">${renderPathOutputHTML()}</section>
      </div>
      ${hsDisclaimerHTML()}`;
    document.title = "初升高路径与分科提分仪 - 济南学府 - 泉城题库";
  }

  function syncSubInputsDOM() {
    if (!rootEl) return;
    SUB_META.forEach((m) => {
      const inp = rootEl.querySelector(`[data-path-sub="${m.key}"]`);
      if (!inp) return;
      if (document.activeElement !== inp) inp.value = PATH.subs[m.key];
      const lbl = inp.closest(".hs-sub-inp")?.querySelector("i");
      if (lbl && m.weight < 1) lbl.textContent = `×${m.weight}=${Math.round((Number(PATH.subs[m.key]) || 0) * m.weight)}`;
    });
  }

  // ==================== 济南初升高政策通透解读（大白话专版 #/schools/policy） ====================
  function renderPolicyPage(el) {
    const y26 = GK_LINES.y2026 || {}, y25 = GK_LINES.y2025 || {}, y24 = GK_LINES.y2024 || {};
    el.innerHTML = `<div class="page-t sc-page-t">
        <div>
          <div class="sc-title-row"><h1>济南初升高政策通透解读</h1><span class="sc-stage-pill"><span class="sc-stage-dot"></span><b>2026 官方大白话指南</b><i>零术语·一眼看懂</i></span></div>
          <p>用最直白的大白话，把济南初中升高中全部 5 条通道、660 分怎么算、小学科等级怎么卡人、2026「指标生 3 个平行志愿」怎么录、统招 7 平行志愿、免中考综评和全年时间表一次讲透。</p>
        </div>
        ${topTabsHTML("policy")}
      </div>

      <div class="stats sc-stats">
        <div><b>660 分</b><span>中考计分满分（语数英物化体）</span></div>
        <div><b>435 分</b><span>2026 普高指导线（过线方报普高）</span></div>
        <div><b>3 / 7 / 5</b><span>一批指标3 · 二批统招7 · 三批征集5</span></div>
        <div><b>1,392 人</b><span>2026 提前免中考综评 12 校名额</span></div>
      </div>

      <section class="panel pol-sec">
        <div class="pol-sec-h">
          <div>
            <h2>一、济南初中升高中，一共有哪 5 条路？（从早到晚按顺序走）</h2>
            <p>很多家长以为中考只有“考分报志愿”这一条路，其实济南初升高是<b>层层递进、前面没录上自动进下一关</b>的 5 关体系：</p>
          </div>
          <span class="sc-acc is-exact">2026 官方全通道</span>
        </div>
        <div class="pol-paths">
          <div class="pol-path-card is-zp">
            <span class="pol-step">第 1 关 · 5 月中旬（免中考）</span>
            <h3>综合评价招生试点（原“推荐生”）</h3>
            <p><b>最省心的“提前上岸”：</b>省实验、历城二中、山师附中等 12 所重点高中共 <b>1,392 个免中考名额</b>。5 月 11–12 日网报、5 月 16–17 日考笔试+面试，录取了就<b>不用参加 6 月中考直接上高中</b>；没考上<b>零损失</b>，照常参加 6 月中考！</p>
            <a class="btn-link" href="#/zongping">进入「推荐生·综评」专属频道（含 12 校考法与把握度测算） →</a>
          </div>
          <div class="pol-path-card">
            <span class="pol-step">第 2 关 · 7 月初（第一批次·提前/特长）</span>
            <h3>艺体特长生 & “3+4”对口贯通本科</h3>
            <p>有音乐、美术、体育等专业特长且通过 6 月底高中专业测试的考生，第一批次最多可填 <b>2 个艺体特长生志愿</b>（文化课分数线显著低于统招线）；另可填 <b>1 个“3+4”中职本科贯通志愿</b>（3 年中职 + 转段考核直升省内本科）。</p>
          </div>
          <div class="pol-path-card is-hot">
            <span class="pol-step">第 3 关 · 7 月上旬（第一批次·最大红利）</span>
            <h3>指标生「3 个平行志愿」（2026 重大新政！）</h3>
            <p><b>普通初中逆袭重点高中的王牌通道！</b>优质公办高中拿出 <b>≥60%</b> 的招生名额，直接分摊到每一所初中学校里，<b>只跟本校同学拼排名、不跟全市拼！</b>2026 年起从只能报 1 所升级为可报 <b>3 所平行志愿（A冲/B稳/C保）</b>，容错率大幅提升！</p>
          </div>
          <div class="pol-path-card">
            <span class="pol-step">第 4 关 · 7 月中下旬（第二批次·全市大排队）</span>
            <h3>统招生「7 个平行志愿」（公办 + 综合高中 + 民办）</h3>
            <p>指标生没录上、或不具备指标生资格的考生，凭 660 中考总分在全市统一排位！最多可一口气填 <b>7 个平行志愿</b>，市属公办普高、4 所公办综合高中（历城职专/理工/旅游/传媒）、民办普高（含普惠/非普惠学位）及职校可梯度兼报。</p>
          </div>
          <div class="pol-path-card">
            <span class="pol-step">第 5 关 · 7 月下旬（第三批次·最后兜底）</span>
            <h3>征集志愿「5 个平行志愿」（补录机会）</h3>
            <p>第二批次录完后，仍有剩余名额的公办普高、民办普高与职业院校会向全市公布缺额，未录取考生最多可填 <b>5 个平行志愿</b>进行补录，是压线考生的最后一次普高上车机会。</p>
          </div>
        </div>
      </section>

      <section class="panel pol-sec is-highlight" id="polQuota">
        <div class="pol-sec-h">
          <div>
            <h2>二、彻底讲透：什么是「指标生 3 个平行志愿」？（拿小明举例子，半分钟全懂！）</h2>
            <p>这是 2026 年济南中考最让家长容易迷糊、也最值钱的一项新变化——以前只能赌 1 所，现在能按“冲·稳·保”填 3 所。</p>
          </div>
          <span class="sc-acc is-exact">2026 新政核心解读</span>
        </div>

        <div class="pol-compare-2">
          <div class="pol-mini">
            <b>2025 年及以前（只能填 1 所 · 一票定生死）</b>
            <p>只能报 1 所高中当指标生。如果孩子本校排第 5 名，想冲省实验（本校只有 2 个名额），一旦前面有 2 个同学也报了省实验，孩子直接落榜、当场失去全部指标生红利，只能去第二批次跟全市硬拼裸分！</p>
          </div>
          <div class="pol-mini is-new">
            <b>2026 年起（改为 3 个平行志愿 · 两次兜底！）</b>
            <p>可以一口气填 <b>志愿 A（冲）、志愿 B（稳）、志愿 C（保）</b> 3 所高中！电脑严格执行 <b>「校内排位、分数优先、遵循志愿、一轮投档」</b>，高分先挑、A 满自动看 B、B 满自动看 C，极大避免高分滑档！</p>
          </div>
        </div>

        <div class="pol-story">
          <h3><span class="qc-inline-tag">真实案例</span>小明怎么靠「3 个平行志愿」稳稳上岸？</h3>
          <p class="sc-p">假设<b>小明</b>所在初中分到的指标生名额为：<b>省实验 2 个、山师附中 3 个、济钢高中 5 个</b>。中考出分后，小明在<b>本校排第 5 名</b>，他填的 3 个平行指标生志愿是：<b>A 省实验（冲）→ B 山师附中（稳）→ C 济钢（保）</b>。</p>
          <div class="pol-steps-4">
            <div class="pol-st"><span>第 1 步 · 分数优先</span><b>本校从高到低排队</b><p>本校第 1 名先选，第 2、3、4 名依次选完，再轮到第 5 名小明。<b>高分绝对优先！</b>哪怕小明的志愿 B 撞上本校第 6 名的志愿 A，电脑也先把名额给高分的小明！</p></div>
            <div class="pol-st"><span>第 2 步 · 先查志愿 A</span><b>省实验 2 个名额满了</b><p>轮到小明时，前 4 名里已有 2 人拿走了省实验名额。A 志愿没录上——<b>别慌，不会淘汰！</b>电脑立刻在同一秒自动去看他的志愿 B。</p></div>
            <div class="pol-st is-win"><span>第 3 步 · 再查志愿 B</span><b>山师附中还剩名额 → 录取！</b><p>前 4 名里只有 1 人报了山师附中，3 个名额还剩 2 个！电脑立刻把小明<b>正式录取到山师附中</b>，后面的志愿 C 自动作废。</p></div>
            <div class="pol-st"><span>第 4 步 · 万一全没录上</span><b>自动进第二批统招</b><p>假如极端情况 A、B、C 名额全满，小明也不会没学上——自动进入第二批次 <b>7 个平行统招志愿</b>，凭 660 中考裸分跟全市一起录！</p></div>
          </div>
        </div>

        <div class="pol-rules-box">
          <h4>谁有资格当“指标生”？必须同时满足 3 条硬要求：</h4>
          <ul>
            <li><b>学籍要求：</b>须为具有连续三年初中学籍的应届毕业生（往届生、初三非随父母工作调动转入的学生不享有指标生资格；济南 2015 年及以后入学的孩子已不再另设“择校生”标签）。</li>
            <li><b>分数底线：</b>中考计分总分必须达到当年<b>全市普通高中志愿填报指导线</b>（2026 年为 <b>${GUIDE.y2026} 分</b>，2025 为 ${GUIDE.y2025} 分，2024 为 ${GUIDE.y2024} 分）。</li>
            <li><b>等级底线：</b>综合素质评价总评及生物、地理、历史、道德与法治四科须达到目标高中公示等级（公办重点通常要求 <b>C 级及以上</b>），信息科技、实验操作、艺术、综合实践均须<b>合格</b>。</li>
          </ul>
        </div>
      </section>

      <section class="panel pol-sec">
        <div class="pol-sec-h">
          <div>
            <h2>三、济南中考 660 分到底怎么算？小学科不计分是不是就能摆烂？</h2>
            <p>千万别踩坑！济南中考实行<b>「分数 + 等级」双门槛</b>，660 分决定你能报哪一档，小学科等级决定你有没有进门资格！</p>
          </div>
        </div>
        <div class="pol-score-6">
          <div><b>语文</b><strong>150 分</strong><span>卷面原始分直计</span></div>
          <div><b>数学</b><strong>150 分</strong><span>卷面原始分直计</span></div>
          <div><b>英语</b><strong>150 分</strong><span>含听力 30 分直计</span></div>
          <div class="is-w"><b>物理</b><strong>90 分</strong><span>卷面 100×0.9 四舍五入</span></div>
          <div class="is-w"><b>化学</b><strong>60 分</strong><span>卷面 100×0.6 四舍五入</span></div>
          <div><b>体育</b><strong>60 分</strong><span>原始分直计·必拿高分</span></div>
        </div>
        <div class="pol-compare-2" style="margin-top:12px">
          <div class="pol-mini">
            <b><span class="qc-inline-tag is-warn">必看</span>为什么小学科（生、地、史、道法）绝对不能摆烂？</b>
            <p>① <b>报考普高硬门槛：</b>报考公办普高指标生和统招，生物、地理、历史、道法通常须达 <b>C 级及以上</b>，实验/信息/艺术须<b>合格</b>，有一科 D 或不合格就可能与重点高中无缘！<br>② <b>免中考综评生死线：</b>初二 6 月的生物、地理会考直接决定能否报免中考综评——省实验/历城二中/西城实验要<b>双 A</b>，大学城/济外/济钢/济南一中/历城一中要<b>一 A 一 B+</b>，山师附中要<b>单科 A</b>，济南中学要<b>双 B+</b>！</p>
          </div>
          <div class="pol-mini">
            <b><span class="qc-inline-tag">规则</span>同分怎么排位？历年普高指导线是多少？</b>
            <p><b>官方同分排序规则：</b>若两位考生中考总分相同，系统依次比较 <b>语文+数学总分 → 语文或数学单科最高分 → 英语 → 物理 → 化学 → 体育</b>，高者排前。<br><b>近三年普高指导线（过线方可报普高）：</b>2024 年 <b>${GUIDE.y2024} 分</b>、2025 年 <b>${GUIDE.y2025} 分</b>、2026 年 <b>${GUIDE.y2026} 分</b>。<br><b>特例提醒（外语保送名校）：</b><a href="#/schools/hs/hs-jnfls" style="color:var(--brand);font-weight:600">济南外国语学校</a>统招线为“660 中考分 + 150 外语加试”（满分 810），且拥有山东唯一 <b>144 个免高考外语保送名额</b>（高中学英语或零基础小语种均可抢前 144 名，2024 起除北外/上外/外交学院外主要保送大学小语种专业且不可转出，<a href="#/schools/hs/hs-jnfls" style="color:var(--brand);font-weight:600">点看详细例子与规则 →</a>）。</p>
          </div>
        </div>
      </section>

      <section class="panel pol-sec">
        <div class="pol-sec-h">
          <div>
            <h2>四、平行志愿怎么填不吃亏？主八区跨区与民办“普惠/非普惠”怎么区分？</h2>
            <p>搞懂这 3 个实操细节，填志愿时能比别人少走 90% 的弯路。</p>
          </div>
        </div>
        <div class="zp-intro-3">
          <div class="zp-intro-card">
            <b>① 二批 7 平行 & 三批 5 平行怎么排？</b>
            <p>无论第一批 3 平行、第二批 7 平行还是第三批 5 平行，铁律都是<b>「从高到低、梯度拉开」</b>：前 2 个志愿“冲一冲”（比自己位次略高 5–15 分），中间 3 个“稳一稳”（紧贴自己 2026 对应位次），最后 2 个“保一保”（低于自己 15–30 分稳妥兜底）。<b>切忌 7 个全填高于自己 20 分的校！</b></p>
          </div>
          <div class="zp-intro-card">
            <b>② 主八区招生片区与跨区规则</b>
            <p><b>历下、市中、槐荫、天桥、历城、高新</b>六区统一打通为「市区统招大池」，互报全部市属公办高中；<b>章丘、长清</b>以本区公办高中为主（其中章丘四中、长清一中、长清中学另单列面向市区招生计划；市直属的大学城实验面向市区 110 + 长清定向 90）；全部「面向全市」民办高中主八区考生均可报考。</p>
          </div>
          <div class="zp-intro-card">
            <b>③ 民办高中「普惠」与「非普惠」什么区别？</b>
            <p>2026 年济南多所民办高中单列两档计划：<b>普惠性学位</b>享受政府补贴、学费大幅降低（约 1.5 万/年左右），因此报考人数多、录取线明显更高；<b>非普惠学位</b>按民办市场学费收费，分数线相对更低。填志愿时务必看清招生代码对应的“普惠/非普惠”类别！</p>
          </div>
        </div>
      </section>

      <section class="panel pol-sec">
        <div class="pol-sec-h">
          <div>
            <h2>五、初二到初三全年升学关键时间轴（家长照表盯节点，不错过任何一次机会）</h2>
            <p>结合 2026 年济南市教育局官方日程整理，具体日期每年微调 1–3 天，请以当年正式公告为准。</p>
          </div>
        </div>
        <div class="pol-year-grid">
          <div class="pol-yr-card"><span>初二 · 6 月</span><b>生物、地理学业水平考试</b><p>决定免中考综评入场券！目标省实验/历城二中务必冲双 A，至少保一 A 一 B。</p></div>
          <div class="pol-yr-card"><span>初三 · 4 月</span><b>中考体育测试 + 一模</b><p>体育 60 分实地开考，务必拿满 58–60 分；区一模成绩是定位校内排名的首张晴雨表。</p></div>
          <div class="pol-yr-card is-accent"><span>初三 · 5 月 7–17 日</span><b>免中考综评（原推荐生）</b><p>5 月 7 日看简章 → 11–12 日网报（czxk.jnzk.net）→ 16–17 日笔面试 → 拟录取即免中考！</p></div>
          <div class="pol-yr-card"><span>初三 · 5 月底–6 月</span><b>二模 + 全市中考（6月中旬）</b><p>6 月中旬迎战语文、数学、英语、物理、化学及历史、道法全市统考；6 月底艺体特长测试。</p></div>
          <div class="pol-yr-card"><span>初三 · 7 月初</span><b>出分查位次 + 一批指标生</b><p>查 660 总分与全市一分一段位次；7 月 9–10 日填报第一批次（指标生 3 平行 + 特长生等）。</p></div>
          <div class="pol-yr-card"><span>初三 · 7 月中下旬</span><b>二批统招 7 平行 + 三批征集</b><p>7 月 19–20 日填第二批次 7 平行志愿；7 月下旬未录满学校开放第三批次 5 平行征集志愿。</p></div>
        </div>

        <div class="hs-sdgk-bar" style="margin-top:16px">
          <div class="hs-sdgk-t"><b>顺便看一眼 3 年后的高考口径：山东省新高考官方控制线（满分 750 · sdzk.cn）</b><span>2020年起取消一本/二本，统一划特招线与一段线</span></div>
          <div class="hs-sdgk-grid">
            <div><span>2026 年</span><b>特招线 ${y26.special || 525} · 一段线 ${y26.tier1 || 442}</b></div>
            <div><span>2025 年</span><b>特招线 ${y25.special || 521} · 一段线 ${y25.tier1 || 441}</b></div>
            <div><span>2024 年</span><b>特招线 ${y24.special || 521} · 一段线 ${y24.tier1 || 444}</b></div>
          </div>
        </div>

        <div class="sc-hero-acts" style="margin-top:16px">
          <a class="btn btn-primary" href="#/schools/path">去「路径与 6 科提分仪」实测分数与配卷 →</a>
          <a class="btn" href="#/zongping">去「推荐生·综评」独立频道测把握度 →</a>
          <a class="btn" href="#/schools/hs">查 58 所高中 2024–2026 官方分数线总表 →</a>
          <a class="btn" href="#/schools">查 220 所主八区初中学府 3D 地图 →</a>
        </div>
      </section>

      ${hsDisclaimerHTML()}`;
    document.title = "济南初升高政策通透解读（2026大白话指南） - 济南学府 - 泉城题库";
  }

  // ==================== 供初中详情页调用的双向衔接卡 ====================
  const FLS_CORE_JUNIORS = new Set(["lc-jiwai", "lc-jiwai-sanjian"]);
  const FLS_GROUP_JUNIORS = new Set(["jn-hy-yangguang100", "jn-hy-quanxin"]);

  function juniorBridgeCardHTML(junior) {
    const linked = LIST.filter((h) => (h.linkedJuniorIds || []).includes(junior.id));
    const zone = zoneForJunior(junior);
    const flsBlock = FLS_CORE_JUNIORS.has(junior.id)
      ? `${jnflsScoreMindmapHTML(true)}${jnflsPolicyCardHTML("junior-core")}`
      : (FLS_GROUP_JUNIORS.has(junior.id) ? `${jnflsScoreMindmapHTML(true)}${jnflsPolicyCardHTML("junior-group")}` : "");
    return `<section class="panel sc-sec hs-bridge-card">
      <div class="hs-bridge-top">
        <div>
          <h2>初升高衔接与目标高中测算</h2>
          <p class="sc-p">所属中考片区：<b>${esc(zone)}</b> · 2026 普高指导线 <b>${GUIDE.y2026} 分</b>（满分 660），${junior.nature === "公办" ? "公办非择校生享有优质公办高中不低于 60% 的指标生分配资格（2026起 3 个平行志愿），校内尖子生可冲刺 12 校 1,392 人免中考综合评价招生。" : "具体指标生及综评资格按济南市当年官方政策执行。"}</p>
        </div>
        <a class="btn btn-primary" href="#/schools/path?junior=${encodeURIComponent(junior.id)}">测算本校初升高与分科提分 →</a>
      </div>
      ${linked.length ? `<div class="sc-subblock">
        <h3>同教育集团 / 关联高中学府（点击查 2024–2026 官方分数线与高考档案）</h3>
        <div class="hs-link-chips">${linked.map((h) => `<a class="btn btn-sm" href="#/schools/hs/${esc(h.id)}">${esc(h.name)}${h.scores && h.scores.y2026 ? ` · 2026统招线 ${h.scores.y2026}分` : ""} →</a>`).join("")}</div>
      </div>` : ""}
    </section>${flsBlock}`;
  }

  function refreshHSList(keepFilters, keepAtlas) {
    if (!rootEl || curMode !== "list") return;
    if (!keepAtlas) { const a = rootEl.querySelector("#hsAtlas"); if (a) a.outerHTML = hsMapHTML(); }
    if (!keepFilters) { const f = rootEl.querySelector("#hsFilters"); if (f) f.outerHTML = hsFiltersHTML(); }
    const l = rootEl.querySelector("#hsList");
    if (l) l.innerHTML = hsListBodyHTML();
  }

  function bindEvents() {
    if (bound) return;
    bound = true;
    let qt = 0;
    document.addEventListener("input", (e) => {
      if (!rootEl || !rootEl.contains(e.target)) return;
      if (e.target.id === "hsQ") {
        HS.q = e.target.value;
        const clr = rootEl.querySelector("[data-hs-clearq]");
        if (clr) clr.classList.toggle("hidden", !HS.q);
        clearTimeout(qt);
        qt = setTimeout(() => refreshHSList(false, true), 120);
      } else if (e.target.dataset && "pathSub" in e.target.dataset) {
        const k = e.target.dataset.pathSub;
        const meta = SUB_META.find((x) => x.key === k);
        if (!meta) return;
        const v = Math.max(0, Math.min(meta.rawMax, Number(e.target.value) || 0));
        PATH.subs[k] = v;
        PATH.score = Math.max(300, Math.min(660, calcTotalFromSubs(PATH.subs)));
        const r = rootEl.querySelector("#pathScoreRange"), n = rootEl.querySelector("#pathScoreNum");
        if (r) r.value = PATH.score;
        if (n) n.value = PATH.score;
        syncSubInputsDOM();
        rootEl.querySelectorAll("[data-path-preset]").forEach((b) => b.classList.toggle("on", Number(b.dataset.pathPreset) === PATH.score));
        const out = rootEl.querySelector("#hsPathOut");
        if (out) out.innerHTML = renderPathOutputHTML();
      } else if (e.target.id === "pathScoreRange" || e.target.id === "pathScoreNum") {
        PATH.score = Math.max(300, Math.min(660, Number(e.target.value) || 545));
        PATH.subs = subsFromTotal(PATH.score);
        const r = rootEl.querySelector("#pathScoreRange"), n = rootEl.querySelector("#pathScoreNum");
        if (r && e.target !== r) r.value = PATH.score;
        if (n && e.target !== n) n.value = PATH.score;
        syncSubInputsDOM();
        rootEl.querySelectorAll("[data-path-preset]").forEach((b) => b.classList.toggle("on", Number(b.dataset.pathPreset) === PATH.score));
        const out = rootEl.querySelector("#hsPathOut");
        if (out) out.innerHTML = renderPathOutputHTML();
      } else if (e.target.id === "pathJSearch") {
        PATH.juniorQuery = e.target.value;
        clearTimeout(qt);
        qt = setTimeout(() => {
          const sel = rootEl.querySelector("#pathJunior");
          const H = getHelpers();
          if (!sel || !H) return;
          const q = PATH.juniorQuery.trim().toLowerCase();
          const curJ = PATH.juniorId ? H.juniorById(PATH.juniorId) : null;
          const opts = H.juniorList().filter((j) => !q || j.name.toLowerCase().includes(q) || (j.shortName || "").toLowerCase().includes(q) || j.district.includes(q)).slice(0, 60);
          sel.innerHTML = `<option value="">不指定具体初中（按市区通用口径）</option>`
            + (curJ && !opts.some((x) => x.id === curJ.id) ? `<option value="${esc(curJ.id)}" selected>${esc(curJ.district)} · ${esc(curJ.name)}（${esc(curJ.nature)}）</option>` : "")
            + opts.map((j) => `<option value="${esc(j.id)}"${PATH.juniorId === j.id ? " selected" : ""}>${esc(j.district)} · ${esc(j.name)}（${esc(j.nature)}）</option>`).join("");
        }, 120);
      }
    });

    document.addEventListener("change", (e) => {
      if (!rootEl || !rootEl.contains(e.target)) return;
      if (e.target.matches("[data-hs-sort]")) { HS.sort = e.target.value; refreshHSList(true, true); }
      else if (e.target.id === "pathJunior") {
        PATH.juniorId = e.target.value;
        const out = rootEl.querySelector("#hsPathOut");
        if (out) out.innerHTML = renderPathOutputHTML();
      } else if (e.target.id === "pathSenior") {
        PATH.seniorId = e.target.value;
        const out = rootEl.querySelector("#hsPathOut");
        if (out) out.innerHTML = renderPathOutputHTML();
      }
    });

    document.addEventListener("click", (e) => {
      if (!rootEl || !rootEl.contains(e.target)) return;
      const pinEl = e.target.closest("[data-hs-map-pin]");
      if (pinEl && curMode === "list") { e.preventDefault(); HS.focusId = pinEl.dataset.hsMapPin; refreshHSList(true, false); return; }
      const distEl = e.target.closest("[data-hs-map-dist]");
      if (distEl && curMode === "list") {
        const dn = distEl.dataset.hsMapDist;
        HS.district = HS.district === dn ? "" : dn;
        HS.focusId = "";
        refreshHSList(false, false); return;
      }
      const b = e.target.closest("button");
      if (!b) return;
      const d = b.dataset;
      if ("hs3d" in d) { HS.map3d = d.hs3d === "1"; if (curMode === "detail") renderHSDetail(rootEl, curId); else refreshHSList(true, false); return; }
      if ("hsScope" in d) { HS.district = ""; HS.focusId = ""; HS.mapScope = d.hsScope; refreshHSList(false, false); return; }
      if ("hsLocate" in d) {
        e.preventDefault(); e.stopPropagation();
        HS.focusId = d.hsLocate;
        const sc = BY_ID.get(HS.focusId);
        if (sc && HS.district && HS.district !== sc.district) HS.district = sc.district;
        refreshHSList(true, false);
        const a = rootEl.querySelector("#hsAtlas");
        if (a) a.scrollIntoView({ behavior: "smooth", block: "nearest" });
        return;
      }
      if ("hsUnfocus" in d) { HS.focusId = ""; refreshHSList(true, false); return; }
      if ("hsView" in d) { HS.view = d.hsView; refreshHSList(true, true); return; }
      if ("hf" in d) {
        HS[d.hf] = HS[d.hf] === d.hv ? "" : d.hv;
        if (d.hf === "district") HS.focusId = "";
        refreshHSList(false, d.hf !== "district" && d.hf !== "band" && d.hf !== "zone"); return;
      }
      if ("hsPilot" in d) { HS.onlyPilot = !HS.onlyPilot; refreshHSList(false, false); return; }
      if ("hsGaokao" in d) { HS.onlyGaokao = !HS.onlyGaokao; refreshHSList(false, false); return; }
      if ("hsBases" in d) { HS.onlyBases = !HS.onlyBases; refreshHSList(false, false); return; }
      if ("hsReset" in d) {
        Object.assign(HS, { q: "", band: "", zone: "", district: "", nature: "", tier: "", onlyPilot: false, onlyGaokao: false, onlyBases: false, focusId: "", mapScope: "all" });
        const inp = rootEl.querySelector("#hsQ"); if (inp) inp.value = "";
        const clr = rootEl.querySelector("[data-hs-clearq]"); if (clr) clr.classList.add("hidden");
        refreshHSList(false, false); return;
      }
      if ("hsClearq" in d) {
        HS.q = "";
        const inp = rootEl.querySelector("#hsQ"); if (inp) { inp.value = ""; inp.focus(); }
        b.classList.add("hidden"); refreshHSList(false, true); return;
      }
      if ("pathPreset" in d) {
        PATH.score = Number(d.pathPreset);
        PATH.subs = subsFromTotal(PATH.score);
        renderPathPage(rootEl); return;
      }
      if ("pathRank" in d) { PATH.rankTier = d.pathRank; renderPathPage(rootEl); return; }
    });
    document.addEventListener("keydown", (e) => {
      if (!rootEl || !rootEl.contains(e.target) || (e.key !== "Enter" && e.key !== " ")) return;
      const t = e.target.closest("[data-hs-map-dist],[data-hs-map-pin]");
      if (t) { e.preventDefault(); t.click(); }
    });
  }

  async function render(el, mode, id, queryStr) {
    rootEl = el; curMode = mode; curId = id || "";
    bindEvents();
    if (queryStr) {
      const p = new URLSearchParams(queryStr);
      if (mode === "path") {
        if (p.has("junior")) PATH.juniorId = p.get("junior") || "";
        if (p.has("senior")) PATH.seniorId = p.get("senior") || "";
        if (p.has("score")) {
          const sVal = Number(p.get("score"));
          if (sVal >= 300 && sVal <= 660) { PATH.score = sVal; PATH.subs = subsFromTotal(sVal); }
        }
      } else if (mode === "list") {
        if (p.has("d")) HS.district = p.get("d") || "";
        if (p.has("z")) HS.zone = p.get("z") || "";
      }
    }
    if (!RAW) {
      el.innerHTML = `<div class="page-t"><div><h1>${mode === "path" ? "初升高路径与分科提分仪" : "济南高中学府"}</h1><p>正在加载 2024–2026 官方录取分数线、高考拔尖档案与免中考综评数据…</p></div></div><div class="x-load"><i></i></div>`;
      try { await ensureLoaded(); } catch {
        el.innerHTML = `<div class="page-t"><h1>济南高中学府</h1></div><div class="empty"><h3>高中学府数据没有加载出来</h3><p>请检查网络连接后重试。</p><a class="btn btn-primary" href="#/schools">返回初中学府</a></div>`;
        return;
      }
    }
    if (rootEl !== el) return;
    if (mode === "detail") renderHSDetail(el, id);
    else if (mode === "path") renderPathPage(el);
    else if (mode === "policy") renderPolicyPage(el);
    else renderHSList(el);
  }

  window.QCHighSchools = { render, ensureLoaded, topTabsHTML, juniorBridgeCardHTML, jnflsScoreMindmapHTML, jnflsPolicyCardHTML, count: () => LIST.length };
})();
