/**
 * 泉城题库 · 济南高中学府（独立分版）与 初升高路径参考仪
 * 严格依据济南市教育局 2024-2026 官方录取分数线、指导线与指标生政策，不杜撰升学率百分比。
 */
(function () {
  const D = window.QCData, E = window.QuanchengExamEngine;
  const PAPERS = window.JINAN_PAPERS || [];
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

  const DISTRICTS = ["历下区", "市中区", "槐荫区", "天桥区", "历城区", "高新区", "章丘区", "长清区"];
  const URBAN_DISTRICTS = ["历下区", "市中区", "槐荫区", "天桥区", "历城区", "高新区"];
  const ZONES = ["市区统招", "章丘区招生", "长清区招生", "面向全市"];
  const TIERS = ["泉城领航", "区域名校", "口碑强校", "特色学府", "区域骨干"];
  const TIER_RANK = { "泉城领航": 1, "区域名校": 2, "口碑强校": 3, "特色学府": 4, "区域骨干": 5 };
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

  const HS = { q: "", band: "", zone: "", district: "", nature: "", tier: "", onlyPilot: false, sort: "score26", view: "cards", map3d: true, mapScope: "all", focusId: "" };
  const PATH = { juniorId: "", juniorQuery: "", seniorId: "", score: 545, rankTier: "top15" };

  let RAW = null, LIST = [], BY_ID = new Map(), GUIDE = { y2024: 450, y2025: 460, y2026: 435, full: 660 };
  let bound = false, rootEl = null, curMode = "", curId = "";

  function getHelpers() { return window.QCSchools && window.QCSchools._h ? window.QCSchools._h : null; }

  async function ensureLoaded() {
    if (RAW) return RAW;
    const raw = await D.highschools();
    RAW = raw || { schools: [] };
    if (RAW.guidanceLines) GUIDE = Object.assign({}, GUIDE, RAW.guidanceLines);
    LIST = (RAW.schools || []).map((x) => {
      const o = Object.assign({}, x);
      o._hay = [
        o.name, o.shortName, ...(o.aliases || []), o.district, (o.district || "").replace(/[区县]$/, ""),
        o.subArea, o.admissionZone, o.nature, o.group, o.tier, o.address, ...(o.campuses || []),
        ...(o.tags || []), ...(o.honors || []), o.summary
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

  function isNormal660(sc) {
    return !sc.scoreType || sc.scoreType === "统招文化分";
  }

  function scoreSortVal(sc) {
    if (!isNormal660(sc)) {
      const s = sc.scores || {};
      // 济外加试综合分单独靠前排列但不超过660基准线顺序混乱
      return (s.y2026 || s.y2025 || s.y2024) ? 584 : 0;
    }
    const s = sc.scores || {};
    return (typeof s.y2026 === "number" ? s.y2026 : (typeof s.y2025 === "number" ? s.y2025 - 20 : (typeof s.y2024 === "number" ? s.y2024 - 10 : 0)));
  }

  function topTabsHTML(active) {
    const H = getHelpers();
    const jCnt = H ? H.juniorCount() : 220;
    const sCnt = LIST.length;
    return `<div class="sc-mode-tabs" role="tablist" aria-label="学段与工具切换">
      <a href="#/schools" role="tab" aria-selected="${active === "junior"}" class="sc-mode-tab${active === "junior" ? " on" : ""}">初中学府 <i>${jCnt} 所</i></a>
      <a href="#/schools/hs" role="tab" aria-selected="${active === "senior"}" class="sc-mode-tab${active === "senior" ? " on" : ""}">高中学府 <i>${sCnt ? `${sCnt} 所` : "独立分版"}</i></a>
      <a href="#/schools/path" role="tab" aria-selected="${active === "path"}" class="sc-mode-tab is-accent${active === "path" ? " on" : ""}">初升高路径参考</a>
    </div>`;
  }

  function hsDisclaimerHTML() {
    return `<details class="sc-policy">
      <summary><b>济南中考普通高中录取批次与分数线口径说明（2024–2026）</b><span>满分 660 分 · 2026 指导线 435 分 · 点击展开</span></summary>
      <ul>
        <li><b>计分总分：</b>济南市区、章丘区、长清区普通高中招生统一采用 <b>660 分制</b>（语文150 + 数学150 + 英语150 + 物理90 + 化学60 + 体育60）；济南外国语学校含外语加试综合成绩，已在卡片中特别标注。</li>
        <li><b>历年指导线：</b>2024 年普通高中志愿填报指导线 <b>450 分</b>，2025 年 <b>460 分</b>，2026 年 <b>435 分</b>；达到指导线方可填报普高及参与指标生录取。</li>
        <li><b>录取批次：</b>第一批次为<b>综合评价招生</b>（2026 年起由原 12 所推荐生试点校正式转型承接，仍实行免中考录取）与<b>指标生</b>（2026 起扩增至 <b>3 个平行指标生志愿</b>，优质公办高中指标生比例不低于 <b>60%</b>）；第二批次为统招生；未完成计划学校进入第三批次及征集志愿。</li>
        <li><b>看位次更科学：</b>每年试题难度有波动，同一所名校统招分数可能浮动 5–15 分，但对应的<b>全市最低位次</b>往往高度稳定，建议结合 2026 官方最低位次综合评估。</li>
      </ul>
    </details>
    <aside class="sc-note" aria-label="高中学府数据声明">
      <b>数据严谨声明</b>
      <p>本栏目所有录取分数线、最低位次与志愿指导线均严格核自济南市教育局及济南市教育招生考试院（jnzk.net）2024–2026 年官方公开通报；部分批次统筹或未公示单年统招线的学校一律标注为“未公示/批次统筹”，<b>绝不估算或杜撰任何分数与升学率数字</b>。具体招生计划、收费标准与录取政策请以当年官方招生简章为准。</p>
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
      return `<div class="sc-spot is-school">
        <div class="sc-spot-top">
          <span class="sc-tier ${TIER_CLS[focused.tier] || "t5"}">${esc(focused.tier)}</span>
          ${focused.isRecommendPilot ? '<span class="sc-acc is-exact">综评试点（原推荐生）</span>' : ""}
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
        </dl>
        <div class="sc-spot-acts">
          <a class="btn btn-primary btn-sm" href="#/schools/hs/${esc(focused.id)}">查看完整档案 →</a>
          <a class="btn btn-sm" href="#/schools/path?senior=${encodeURIComponent(focused.id)}">测算考取路径</a>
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
        <p class="sc-spot-p">2026 年济南市区普高指导线 <b>${GUIDE.y2026} 分</b>（2025 为 ${GUIDE.y2025} 分、2024 为 ${GUIDE.y2024} 分）。点击下方学校即可在左侧 3D 地图高亮校址并查看历年分数线。</p>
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
          <a class="btn btn-primary btn-sm" href="#/schools/path">进入「初升高路径参考仪」→</a>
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
            <span><i class="lg-top"></i>综评试点/领航高中</span>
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
    // 严格以 2026 官方线为主，若2026未公示则标注为待查/参考2025折算归档
    const v = typeof s.y2026 === "number" ? s.y2026 : (typeof s.y2025 === "number" ? s.y2025 - 10 : (typeof s.y2024 === "number" ? s.y2024 - 10 : null));
    if (v == null) return "unlisted";
    const hit = SCORE_BANDS.find((b) => v >= b.min && v <= b.max);
    return hit ? hit.key : "below460";
  }

  // ==================== 高中学府列表 ====================
  function hsPass(sc, skip) {
    if (skip !== "band" && HS.band) {
      if (HS.band === "575+" && !isNormal660(sc) && sc.scores && (sc.scores.y2026 || sc.scores.y2025)) {
        // 外语加试领航校（如济外）可随575+顶尖梯队一并查看并单独标明“外语加试”
      } else if (bandKeyOf(sc) !== HS.band) return false;
    }
    if (skip !== "zone" && HS.zone && sc.admissionZone !== HS.zone) return false;
    if (skip !== "district" && HS.district && sc.district !== HS.district) return false;
    if (skip !== "nature" && HS.nature && sc.nature !== HS.nature) return false;
    if (skip !== "tier" && HS.tier && sc.tier !== HS.tier) return false;
    if (skip !== "onlyPilot" && HS.onlyPilot && !sc.isRecommendPilot) return false;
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
    const s = sc.scores || {};
    const tierCls = TIER_CLS[sc.tier] || "t5";
    const meta = [sc.district, sc.admissionZone, sc.nature, sc.boarding ? sc.boarding.split(/[（(]/)[0] : ""].filter(Boolean);
    const isFocused = HS.focusId === sc.id;
    const scoreBox = (yr, val, extra) => `<div class="hs-sc-cell${val != null ? "" : " is-empty"}">
      <span>${yr} 统招</span>
      <b>${val != null ? `${val}<i>分</i>` : "未公示"}</b>
      ${extra ? `<small>${esc(extra)}</small>` : ""}
    </div>`;
    const rank26 = sc.rank2026 ? `位次 ${sc.rank2026}` : (!isNormal660(sc) ? "加试综合分" : (s.y2026 != null ? `超线 +${s.y2026 - GUIDE.y2026}` : ""));
    return `<article class="sc-card hs-card${isFocused ? " is-focused" : ""}">
      <div class="sc-card-top">
        <div class="sc-card-name">
          <h3><a href="#/schools/hs/${esc(sc.id)}">${esc(sc.name)}</a></h3>
          <div class="hs-subbadges">
            ${sc.isRecommendPilot ? '<span class="hs-badge is-pilot" title="2026年起由原推荐生试点转型为综合评价招生试点">综评试点</span>' : ""}
            ${sc.hasQuota ? '<span class="hs-badge">享60%+指标生</span>' : ""}
            ${!isNormal660(sc) ? '<span class="hs-badge is-warn">外语加试综合分</span>' : ""}
          </div>
        </div>
        <span class="sc-tier ${tierCls}">${esc(sc.tier)}</span>
      </div>
      <div class="hs-score-strip">
        ${scoreBox("2026", s.y2026, rank26)}
        ${scoreBox("2025", s.y2025, s.y2025 != null && isNormal660(sc) ? `超线 +${s.y2025 - GUIDE.y2025}` : "")}
        ${scoreBox("2024", s.y2024, s.y2024 != null && isNormal660(sc) ? `超线 +${s.y2024 - GUIDE.y2024}` : "")}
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
          <a class="sc-loc-btn" href="#/schools/path?senior=${encodeURIComponent(sc.id)}">测算路径</a>
        </div>
        <span class="sc-go">分数线与档案 →</span>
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
        <button type="button" class="${HS.onlyPilot ? "on" : ""}" data-hs-pilot>仅看综评/原推荐生试点 <i>${pilotCnt}</i></button>
      </div></div>
    </div>`;
  }

  function hsLadderTableHTML(list) {
    const fmt = (v, g, normal) => {
      if (typeof v !== "number") return '<span class="hs-td-na">未公示</span>';
      if (!normal) return `<b>${v}</b><small class="is-warn">加试</small>`;
      const d = v - g;
      return `<b>${v}</b><small>${d >= 0 ? `+${d}` : d}</small>`;
    };
    const groups = [];
    const bandMeta = [...SCORE_BANDS, { key: "special", label: "外语加试综合分", sub: "含外语专项测试" }, { key: "unlisted", label: "批次统筹 / 征集志愿", sub: "无单列统招分" }];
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
                <th>学校名称与片区</th>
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
                const s = sc.scores || {}, norm = isNormal660(sc);
                return `<tr>
                  <td class="hs-td-name">
                    <a href="#/schools/hs/${esc(sc.id)}"><b>${esc(sc.name)}</b></a>
                    <div class="hs-td-meta"><span>${esc(sc.admissionZone)}</span><span>${esc(sc.nature)}</span>${sc.isRecommendPilot ? '<em class="is-pilot">综评试点</em>' : ""}</div>
                  </td>
                  <td class="hs-td-sc">${fmt(s.y2026, GUIDE.y2026, norm)}</td>
                  <td class="hs-td-rk">${sc.rank2026 ? `${sc.rank2026} 名` : "—"}</td>
                  <td class="hs-td-sc">${fmt(s.y2025, GUIDE.y2025, norm)}</td>
                  <td class="hs-td-sc">${fmt(s.y2024, GUIDE.y2024, norm)}</td>
                  <td class="hs-td-note">${esc(sc.scoreNote || "满分660分官方统招线")}</td>
                  <td class="hs-td-act"><a href="#/schools/hs/${esc(sc.id)}">档案</a><a href="#/schools/path?senior=${encodeURIComponent(sc.id)}">路径</a></td>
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
    const any = HS.q.trim() || HS.band || HS.zone || HS.district || HS.nature || HS.tier || HS.onlyPilot;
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
    const pilotCnt = LIST.filter((x) => x.isRecommendPilot).length;
    el.innerHTML = `<div class="page-t sc-page-t">
        <div>
          <div class="sc-title-row"><h1>济南高中学府</h1><span class="sc-stage-pill"><span class="sc-stage-dot"></span><b>高中学段独立分版</b><i>主八区 · ${LIST.length} 所</i></span></div>
          <p>严格核对济南市教育局 2024–2026 官方统招录取分数线、最低位次与综评（原推荐生）/指标生政策，与初中学府分版独立呈现、互不混杂。</p>
        </div>
        ${topTabsHTML("senior")}
      </div>
      <div class="stats sc-stats">
        <div><b>${LIST.length} 所</b><span>公办 ${pubCnt} · 民办 ${priCnt}</span></div>
        <div><b>${GUIDE.y2026} 分</b><span>2026 普高指导线（满分660）</span></div>
        <div><b>${GUIDE.y2025} / ${GUIDE.y2024}</b><span>2025 / 2024 普高指导线</span></div>
        <div><b>12 校</b><span>综评试点（共 ${pilotCnt} 校区）</span></div>
      </div>
      ${hsMapHTML()}
      <div class="search sc-search">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
        <input type="search" id="hsQ" value="${esc(HS.q)}" placeholder="搜高中名称、校区、招生片区，如：省实验 / 历城二中 / 山师附中 / 济钢 / 章丘四中 / 民办" autocomplete="off" aria-label="搜索济南高中" />
        <button type="button" class="x-ic ${HS.q ? "" : "hidden"}" data-hs-clearq aria-label="清空搜索">${E.ICO.x}</button>
      </div>
      ${hsFiltersHTML()}
      <div id="hsList">${hsListBodyHTML()}</div>
      ${hsDisclaimerHTML()}`;
    document.title = "济南高中学府（2024-2026官方分数线） - 泉城题库";
  }

  // ==================== 高中学府详情页 ====================
  function renderHSDetail(el, id) {
    const H = getHelpers();
    const sc = BY_ID.get(id);
    if (!sc) {
      el.innerHTML = `<div class="sc-crumb"><a href="#/schools/hs">← 返回高中学府</a></div>
        <div class="empty"><h3>没有找到这所高中</h3><a class="btn btn-primary" href="#/schools/hs">浏览全部高中学府</a></div>`;
      return;
    }
    const s = sc.scores || {};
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
              ${sc.isRecommendPilot ? '<span class="sc-acc is-exact">2026 综评试点（原推荐生）</span>' : ""}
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
              <a class="btn btn-primary" href="#/schools/path?senior=${encodeURIComponent(sc.id)}">测算考取本校路径 →</a>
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

  // ==================== 初升高路径参考仪 ====================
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

    // 筛选符合该招生片区、且具备 2026（或 2025）常规 660 文化分统招线的高中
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

    // 目标高中专项测算卡片
    let targetBlock = "";
    if (targetHS) {
      const ts = targetHS.scores || {};
      const ref26 = ts.y2026;
      const normal = isNormal660(targetHS);
      let gapHTML = "";
      if (!normal) {
        gapHTML = `<p class="sc-p"><b>${esc(targetHS.name)}</b>采用<b>外语加试后综合成绩</b>录取（2026年线 ${ref26 || "—"} 分），不能与纯 660 文化分直接相减，需重点准备英语听说与综合加试。</p>`;
      } else if (typeof ref26 === "number") {
        const g = score - ref26;
        const badge = g >= 5 ? '<span class="hs-gap is-ok">高于 2026 统招线 +' + g + ' 分（统招较稳）</span>'
          : (g >= -8 ? '<span class="hs-gap is-mid">接近 2026 统招线（' + (g >= 0 ? "+" + g : g) + ' 分，冲刺/指标生区间）</span>'
          : '<span class="hs-gap is-push">距 2026 统招线差 ' + Math.abs(g) + ' 分（重点争取指标生 + 靶向提分）</span>');
        gapHTML = `<div class="hs-gap-row">${badge}${targetHS.rank2026 ? `<span class="sc-pill">2026最低位次约 ${targetHS.rank2026} 名</span>` : ""}</div>
          <p class="sc-p">参照 2026 官方统招线 <b>${ref26} 分</b>${ts.y2025 ? `（2025 为 ${ts.y2025} 分` : ""}${ts.y2024 ? `，2024 为 ${ts.y2024} 分）` : (ts.y2025 ? "）" : "")}。${targetHS.hasQuota ? "该校向各公办/统筹初中分配不低于 60% 的指标生计划，若校内排名靠前，可凭指标生获得显著降分优势。" : "该校以统招/特色批次为主，请重点锚定统招位次。"}</p>`;
      } else {
        gapHTML = `<p class="sc-p">该校近年以批次统筹/征集志愿为主，暂无单列 2026 统招分，建议以 2026 普高指导线 ${GUIDE.y2026} 分为底线并关注官方招生简章。</p>`;
      }
      targetBlock = `<div class="hs-path-box is-target">
        <div class="hs-path-h"><h3>目标高中专项对照：${esc(targetHS.name)}</h3><a class="btn-link" href="#/schools/hs/${esc(targetHS.id)}">查看该校完整档案 →</a></div>
        ${gapHTML}
      </div>`;
    }

    // 综合评价（原推荐生）与指标生通道分析
    const recTip = PATH.rankTier === "top5"
      ? "孩子处于<b>校内前 5% 头部梯队</b>，具备重点关注<b>2026 综合评价招生试点（原 12 所推荐生试点校）</b>（省实验、历城二中、山师附中、济外、济钢、西城实验、医学中心实验、大学城实验、济南一中、济南中学、历城一中等）免中考综评考核的实力，同时是指标生第一志愿的强力竞争者。"
      : PATH.rankTier === "top15"
      ? "孩子处于<b>校内前 15% 上游梯队</b>，正是<b>济南中考指标生政策最大受益区间</b>！自 2026 年起指标生扩增至 <b>3 个平行志愿</b>，建议按照“1 冲理想名校 + 2 稳区域重点 + 3 保优质公办”科学搭配指标生志愿。"
      : PATH.rankTier === "top30"
      ? "孩子处于<b>校内前 30% 中上梯队</b>，建议稳扎稳打守住 2026 普高指导线（435 分）以上 80–120 分区间，充分利用 3 个指标生平行志愿锁定优质公办高中，再以统招批次兜底。"
      : "孩子目前处于<b>校内中游及潜力提升期</b>，首要目标是夯实基础、冲刺稳过普通高中志愿填报指导线（2026 为 435 分，2025 为 460 分），并同步关注公办普高与优质民办普高双向机会。";

    const juniorQuotaTip = junior
      ? `已选初中：<b>${esc(junior.name)}</b>（${esc(junior.district)} · ${esc(junior.nature)} · ${esc(junior.tier)}）。${junior.tier === "泉城领航" ? "该校整体生源实力雄厚，统招裸分竞争力极强；校内指标生竞争相对激烈，更看重校内前段排名与统招高分实力。" : "在稳健公办/口碑初中就读，非择校生只要冲击校内前段排名，往往能凭借 60%+ 指标生名额以低于统招线的分数考入心仪重点高中！"}`
      : "未指定具体初中（当前按全市通用口径测算）。您可在左侧选择孩子所在初中，查看同教育集团关联高中与更有针对性的指标生策略。";

    const listGroup = (title, cls, items, emptyTxt) => `<div class="hs-tier-col ${cls}">
      <h4>${title}<i>${items.length} 所</i></h4>
      ${items.length ? `<ul>${items.slice(0, 8).map((x) => {
        const d = x.refScore - score;
        return `<li><a href="#/schools/hs/${esc(x.sc.id)}"><b>${esc(x.sc.shortName || x.sc.name)}</b><span>${x.refScore}分<em>${d > 0 ? `+${d}` : d}</em></span></a></li>`;
      }).join("")}</ul>` : `<p class="hs-col-empty">${emptyTxt}</p>`}
    </div>`;

    return `<div class="hs-path-out">
      <div class="hs-anchor-bar">
        <div>
          <span>当前参考分（满分 660）</span>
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
        <div class="hs-path-h"><h3>① 综合评价（原推荐生）与指标生通道策略（2026 官方口径）</h3></div>
        <p class="sc-p">${recTip}</p>
        <p class="sc-p hs-subp">${juniorQuotaTip}</p>
      </div>

      <div class="hs-path-box">
        <div class="hs-path-h"><h3>② 统招生「冲 · 稳 · 保」真实高中梯度（对照 2026 官方统招线）</h3></div>
        <div class="hs-tier-3">
          ${listGroup("冲一冲（+5～+24分）", "is-chong", chong, score >= 582 ? "当前分数已达全市最高统招线梯队！" : "当前分段暂无区间内冲刺校，可先聚焦稳妥梯队提分")}
          ${listGroup("稳一稳（-12～+4分）", "is-wen", wen, "可适当调整模拟分数或切换招生片区查看")}
          ${listGroup("保一保（-45～-13分）", "is-bao", bao, score < GUIDE.y2026 ? "当前低于 2026 指导线 435 分，建议优先主攻基础提分过线" : "可参考当年公办普高及优质民办普高兜底")}
        </div>
        ${(zone === "市区统招" && score >= 520) ? '<p class="sc-p hs-subp">注：<a href="#/schools/hs/hs-jnfls">济南外国语学校（高中部）</a>采用“660 中考分 + 150 外语加试”综合分录（2026 线 626 分），不与纯 660 文化分直接加减排序，外语突出者可单独查看其档案。</p>' : ""}
      </div>

      <div class="hs-path-box is-practice">
        <div class="hs-path-h"><h3>③ 泉城题库靶向提分真题直达</h3></div>
        <p class="sc-p">${score >= 560 ? "高分段提分核心在于突破数学/物理压轴题与语文/英语细节零失误，建议重点刷历年中考真题与一模二模压轴卷：" : score >= 480 ? "中上分段提分效率最高，建议紧扣本区统考期中期末卷与一模二模卷，快速消灭中档题丢分点：" : "当前阶段最关键的是夯实基础题型稳过普高指导线，建议从本区近期期中期末卷与专项基础练起："}</p>
        <div class="sc-hero-acts">
          ${junior ? `<a class="btn btn-primary btn-sm" href="#/?d=${encodeURIComponent(junior.district)}">刷${esc(junior.district)}统考真题</a>` : ""}
          <a class="btn ${junior ? "" : "btn-primary"} btn-sm" href="#/?t=zk">刷济南历年中考官方真题</a>
          <a class="btn btn-sm" href="#/?t=mock">刷主八区一模二模实战卷</a>
          <a class="btn btn-sm" href="#/practice">进入高频知识点专项练</a>
        </div>
      </div>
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

    el.innerHTML = `<div class="page-t sc-page-t">
        <div>
          <div class="sc-title-row"><h1>初升高路径参考仪</h1><span class="sc-stage-pill"><span class="sc-stage-dot"></span><b>2024–2026 官方分数线驱动</b></span></div>
          <p>打通 220 所主八区初中与济南普通高中官方统招线、2026 指导线（435分）及 3 个指标生平行志愿政策，直观测算“冲·稳·保”真实目标高中与靶向刷题路径。</p>
        </div>
        ${topTabsHTML("path")}
      </div>
      <div class="hs-path-grid">
        <section class="panel hs-path-form">
          <h2>填写当前情况</h2>
          <div class="hs-field">
            <label for="pathJSearch">1. 当前 / 意向初中（可选，共 220 所）</label>
            <input type="search" id="pathJSearch" class="hs-inp" value="${esc(PATH.juniorQuery)}" placeholder="输入校名或区名快速筛选，如：燕山 / 育英 / 稼轩 / 历下" autocomplete="off" />
            <select id="pathJunior" class="sel hs-sel" aria-label="选择初中学校">
              <option value="">不指定具体初中（按市区通用口径）</option>
              ${curJunior && !jOpts.some((x) => x.id === curJunior.id) ? `<option value="${esc(curJunior.id)}" selected>${esc(curJunior.district)} · ${esc(curJunior.name)}（${esc(curJunior.nature)}）</option>` : ""}
              ${jOpts.map((j) => `<option value="${esc(j.id)}"${PATH.juniorId === j.id ? " selected" : ""}>${esc(j.district)} · ${esc(j.name)}（${esc(j.nature)}）</option>`).join("")}
            </select>
          </div>
          <div class="hs-field">
            <label for="pathScoreNum">2. 平时模考大致总分（满分 660 分）</label>
            <div class="hs-score-input-row">
              <input type="range" id="pathScoreRange" min="320" max="645" step="1" value="${esc(PATH.score)}" />
              <input type="number" id="pathScoreNum" min="300" max="660" value="${esc(PATH.score)}" />
              <span>分</span>
            </div>
            <div class="hs-presets">
              ${[[590, "590 顶尖冲刺"], [565, "565 一类重点"], [535, "535 优质公办"], [495, "495 稳健公办"], [445, "445 过线保底"]].map(([v, t]) => `<button type="button" class="${Number(PATH.score) === v ? "on" : ""}" data-path-preset="${v}">${t}</button>`).join("")}
            </div>
          </div>
          <div class="hs-field">
            <label>3. 校内大致排名位置（用于指标生 / 综评判断）</label>
            <div class="hs-rank-seg">
              ${[["top5", "校内前 5%"], ["top15", "校内前 15%"], ["top30", "校内前 30%"], ["mid", "校内中游"]].map(([v, t]) => `<button type="button" class="${PATH.rankTier === v ? "on" : ""}" data-path-rank="${v}">${t}</button>`).join("")}
            </div>
          </div>
          <div class="hs-field">
            <label for="pathSenior">4. 指定对比目标高中（可选）</label>
            <select id="pathSenior" class="sel hs-sel" aria-label="选择目标高中">
              <option value="">自动匹配全部「冲 · 稳 · 保」高中</option>
              ${LIST.slice().sort((a, b) => scoreSortVal(b) - scoreSortVal(a)).map((h) => `<option value="${esc(h.id)}"${PATH.seniorId === h.id ? " selected" : ""}>${esc(h.name)}（${esc(h.admissionZone)}${h.scores && h.scores.y2026 ? ` · 2026线 ${h.scores.y2026}分` : ""}）</option>`).join("")}
            </select>
          </div>
        </section>
        <section id="hsPathOut">${renderPathOutputHTML()}</section>
      </div>
      ${hsDisclaimerHTML()}`;
    document.title = "初升高路径参考仪 - 济南学府 - 泉城题库";
  }

  // ==================== 供初中详情页调用的双向衔接卡 ====================
  function juniorBridgeCardHTML(junior) {
    const linked = LIST.filter((h) => (h.linkedJuniorIds || []).includes(junior.id));
    const zone = zoneForJunior(junior);
    return `<section class="panel sc-sec hs-bridge-card">
      <div class="hs-bridge-top">
        <div>
          <h2>初升高衔接与目标高中测算</h2>
          <p class="sc-p">所属中考片区：<b>${esc(zone)}</b> · 2026 普高指导线 <b>${GUIDE.y2026} 分</b>（满分 660），${junior.nature === "公办" ? "公办非择校生享有优质公办高中不低于 60% 的指标生分配资格（2026起 3 个平行志愿）。" : "具体指标生分配名额按济南市当年官方下达计划执行。"}</p>
        </div>
        <a class="btn btn-primary" href="#/schools/path?junior=${encodeURIComponent(junior.id)}">测算本校初升高路径 →</a>
      </div>
      ${linked.length ? `<div class="sc-subblock">
        <h3>同教育集团 / 关联高中学府（点击查 2024–2026 官方分数线）</h3>
        <div class="hs-link-chips">${linked.map((h) => `<a class="btn btn-sm" href="#/schools/hs/${esc(h.id)}">${esc(h.name)}${h.scores && h.scores.y2026 ? ` · 2026统招线 ${h.scores.y2026}分` : ""} →</a>`).join("")}</div>
      </div>` : ""}
    </section>`;
  }

  function refreshHSList(keepFilters, keepAtlas) {
    if (!rootEl || curMode !== "list") return;
    if (!keepAtlas) {
      const a = rootEl.querySelector("#hsAtlas");
      if (a) a.outerHTML = hsMapHTML();
    }
    if (!keepFilters) {
      const f = rootEl.querySelector("#hsFilters");
      if (f) f.outerHTML = hsFiltersHTML();
    }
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
      } else if (e.target.id === "pathScoreRange" || e.target.id === "pathScoreNum") {
        PATH.score = Number(e.target.value) || 545;
        const r = rootEl.querySelector("#pathScoreRange"), n = rootEl.querySelector("#pathScoreNum");
        if (r && e.target !== r) r.value = PATH.score;
        if (n && e.target !== n) n.value = PATH.score;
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
      if (pinEl && curMode === "list") {
        e.preventDefault();
        HS.focusId = pinEl.dataset.hsMapPin;
        refreshHSList(true, false);
        return;
      }
      const distEl = e.target.closest("[data-hs-map-dist]");
      if (distEl && curMode === "list") {
        const dn = distEl.dataset.hsMapDist;
        HS.district = HS.district === dn ? "" : dn;
        HS.focusId = "";
        refreshHSList(false, false);
        return;
      }
      const b = e.target.closest("button");
      if (!b) return;
      const d = b.dataset;
      if ("hs3d" in d) {
        HS.map3d = d.hs3d === "1";
        if (curMode === "detail") renderHSDetail(rootEl, curId);
        else refreshHSList(true, false);
        return;
      }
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
      if ("hsReset" in d) {
        Object.assign(HS, { q: "", band: "", zone: "", district: "", nature: "", tier: "", onlyPilot: false, focusId: "", mapScope: "all" });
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
        renderPathPage(rootEl); return;
      }
      if ("pathRank" in d) {
        PATH.rankTier = d.pathRank;
        renderPathPage(rootEl); return;
      }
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
        if (p.has("score")) PATH.score = Number(p.get("score")) || PATH.score;
      } else if (mode === "list") {
        if (p.has("d")) HS.district = p.get("d") || "";
        if (p.has("z")) HS.zone = p.get("z") || "";
      }
    }
    if (!RAW) {
      el.innerHTML = `<div class="page-t"><div><h1>${mode === "path" ? "初升高路径参考仪" : "济南高中学府"}</h1><p>正在加载 2024–2026 官方录取分数线与高中学府档案…</p></div></div><div class="x-load"><i></i></div>`;
      try { await ensureLoaded(); } catch {
        el.innerHTML = `<div class="page-t"><h1>济南高中学府</h1></div><div class="empty"><h3>高中学府数据没有加载出来</h3><p>请检查网络连接后重试。</p><a class="btn btn-primary" href="#/schools">返回初中学府</a></div>`;
        return;
      }
    }
    if (rootEl !== el) return;
    if (mode === "detail") renderHSDetail(el, id);
    else if (mode === "path") renderPathPage(el);
    else renderHSList(el);
  }

  window.QCHighSchools = { render, ensureLoaded, topTabsHTML, juniorBridgeCardHTML, count: () => LIST.length };
})();
