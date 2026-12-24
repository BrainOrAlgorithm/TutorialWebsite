/**
 * 泉城题库 · 济南学府（初中学府全区全覆盖 · 3D 交互学府地图 · 高中学府二期预留）
 * 按需加载 data/schools.js（内含官方 12 区县精准地理矢量 + 全部初中学府档案），首页零增量开销。
 */
(function () {
  const D = window.QCData, E = window.QuanchengExamEngine, C = window.QCCore;
  const PAPERS = window.JINAN_PAPERS || [];
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const PAGE = 36;

  const DISTRICTS = ["历下区", "市中区", "槐荫区", "天桥区", "历城区", "高新区", "章丘区", "长清区"];
  const URBAN_DISTRICTS = ["历下区", "市中区", "槐荫区", "天桥区", "历城区", "高新区"];
  const OUTER_DISTRICTS = ["章丘区", "长清区"];
  const TIERS = ["泉城领航", "区域名校", "口碑强校", "特色学府", "区域骨干"];
  const TIER_RANK = { "泉城领航": 1, "区域名校": 2, "口碑强校": 3, "特色学府": 4, "区域骨干": 5 };
  const TIER_CLS = { "泉城领航": "t1", "区域名校": "t2", "口碑强校": "t3", "特色学府": "t4", "区域骨干": "t5" };
  const DIST_SLUG = {
    "历下区": "lixia", "市中区": "shizhong", "槐荫区": "huaiyin", "天桥区": "tianqiao",
    "历城区": "licheng", "高新区": "gaoxin", "章丘区": "zhangqiu", "长清区": "changqing"
  };
  const DISTRICT_PROFILES = {
    "历下区": {
      tagline: "高校附属与老牌名校云集，集团化高位均衡领跑泉城",
      desc: "依托山大附中、燕山中学、山师二附中、甸柳一中四大领航校，叠加德润、东方双语、辅仁、省实验初中等骨干集群，教育资源密度与综合素养培养水平居全市前列。",
      highlights: ["山大/山师高校附中引领", "集团化新建校起点高", "综合素质与学科并重"]
    },
    "市中区": {
      tagline: "百年传统强校底蕴深厚，育英与实验双核辐射南城",
      desc: "以育英中学、济南实验初级中学为双龙头，育秀、泉景、舜耕、育贤、十四中、二十七中等公办强校梯队扎实，南城片区九年一贯制新校体系成熟，指标生基数稳健。",
      highlights: ["育英/实验双核领航", "全区公办体系扎实均衡", "领秀城/兴隆新校口碑强"]
    },
    "槐荫区": {
      tagline: "传统名校稳健提质，西客站与医学中心新校加速崛起",
      desc: "以济微中学、十二中、阳光100、二十中、西城实验、槐荫中学为区域核心，近年在西客站与国际医学中心片区密集布局高标准九年一贯制新校，整体发展势头强劲。",
      highlights: ["济微/西城实验双翼带动", "西城新区配套扩容", "公办九年一贯制占比高"]
    },
    "天桥区": {
      tagline: "老牌口碑名校筑底，黄河南岸名校合作与新校焕新",
      desc: "由汇才学校、济南十三中、宝华中学、明湖中学、泺口实验组成坚实口碑阵营，叠加文澜中学公办寄宿特色及京师实验、五柳岛等2025年新校启用，生源回流明显。",
      highlights: ["汇才/十三中/泺口强口碑", "北师大等高起点合作新校", "公办寄宿特色选择"]
    },
    "历城区": {
      tagline: "稼轩与济外旗舰领衔，华山、唐冶、雪山新城强校成群",
      desc: "兼具济南稼轩学校、济南外国语学校、振声学校等全市顶尖强校，以及历城双语、华山中学、唐冶中学、历城五中/三中等高口碑公办名校，公办民办双轨选择极为丰富。",
      highlights: ["稼轩/济外全市顶尖标杆", "历城二中集团全面辐射", "华山/唐冶新城优质聚集"]
    },
    "高新区": {
      tagline: "海川与东城逸家双轮驱动，国家级功能区五街道三片布局",
      desc: "国家级高新技术产业开发区（非民政独立行政区，标准行政边界归属历城区为主、兼跨历下区），现由高新区管委会常态化代管舜华路（中心区）、孙村/巨野河（东区）、遥墙/临港（北区）5个街道。以海川中学、东城逸家初级中学、高新第一实验、瀚阳学校领跑。",
      highlights: ["代管舜华路/孙村/巨野河/遥墙/临港5街道", "海川/东城逸家强势领跑", "东区与北区新校全面提质"]
    },
    "章丘区": {
      tagline: "城乡全域梯度清晰，章丘双语与实验系公办民办并进",
      desc: "城区拥有章丘双语、章丘实验中学、第二实验中学、章丘四中初中部、东城实验、道通实验等区域强校，同时完整覆盖全区18个街镇公办骨干初中，衔接章丘四中与章丘中学。",
      highlights: ["双语/实验/四中初中强阵营", "公办民办特色互补", "全区18街镇完整覆盖"]
    },
    "长清区": {
      tagline: "大学城高校群深度赋能，老城强校与新城名校协同发展",
      desc: "老城区以长清实验中学、长清一初中为底蕴核心，大学城与崮云湖片区依托山师大等高校合作打造大学城实验初中、二初中、长清湖实验、华曜实验等高人气学府。",
      highlights: ["大学城高校资源赋能", "实验/一初中深厚积淀", "长清湖/华曜新校高关注"]
    }
  };
  const DISTRICT_FALLBACK = { "起步区": ["天桥区", "济阳区", "济南市统考"], "南部山区": ["历城区", "济南市统考"] };

  const S = {
    stage: "junior", q: "", district: "", tier: "", nature: "", onlyPapers: false,
    sort: "heat", n: PAGE, map3d: true, mapScope: "all", focusId: ""
  };
  let DATA = null, GEO = null, LIST = [], BY_ID = new Map(), PAPER_CACHE = new Map(), DIST_PAPERS = null;
  let bound = false, rootEl = null, curId = "", activeSub = "";

  const paperDs = (p) => (Array.isArray(p.districts) && p.districts.length ? p.districts : String(p.district || "").split(/[\/、&·，,]+/)).map((d) => {
    const v = String(d).trim();
    return v === "济南市" || v === "济南统考" ? "济南市统考" : v;
  }).filter(Boolean);

  function monthOf(p) {
    const m = `${p.examDate || ""} ${p.title || ""}`.match(/(20\d\d)\s*[年.\-/]\s*(\d{1,2})(?!\d)/);
    if (m && +m[2] >= 1 && +m[2] <= 12) return +m[1] * 100 + +m[2];
    return (+p.year || 2000) * 100 + 6;
  }

  function buildDistrictPaperMap() {
    if (DIST_PAPERS) return DIST_PAPERS;
    DIST_PAPERS = new Map();
    const sorted = PAPERS.slice().sort((a, b) => monthOf(b) - monthOf(a));
    sorted.forEach((p) => {
      paperDs(p).forEach((d) => {
        if (!DIST_PAPERS.has(d)) DIST_PAPERS.set(d, []);
        DIST_PAPERS.get(d).push(p);
      });
    });
    return DIST_PAPERS;
  }

  function schoolPapersOf(sc) {
    if (PAPER_CACHE.has(sc.id)) return PAPER_CACHE.get(sc.id);
    const kws = Array.isArray(sc.paperKeywords) ? sc.paperKeywords.filter(Boolean) : [];
    const ex = Array.isArray(sc.paperExclude) ? sc.paperExclude.filter(Boolean) : [];
    if (!kws.length) { PAPER_CACHE.set(sc.id, []); return []; }
    const hits = PAPERS.filter((p) => {
      const hay = `${p.title || ""} ${p.shortTitle || ""}`;
      if (ex.some((x) => hay.includes(x))) return false;
      const ds = paperDs(p);
      return kws.some((k) => {
        if (!hay.includes(k)) return false;
        return ds.includes(sc.district) || k.length >= 6 || sc.crossDistrictPapers;
      });
    }).sort((a, b) => monthOf(b) - monthOf(a));
    PAPER_CACHE.set(sc.id, hits);
    return hits;
  }

  function bestPaperQuery(sc, sp) {
    const kws = Array.isArray(sc.paperKeywords) ? sc.paperKeywords.filter(Boolean) : [];
    if (!kws.length || !sp.length) return sc.shortName || sc.name;
    const spIds = new Set(sp.map((p) => p.id));
    const cands = kws.slice();
    const stem = String(sc.shortName || "").replace(/（[^）]*）|\([^)]*\)|初级中学$|中学$|实验学校$|学校$|初中部$/g, "").trim();
    if (stem.length >= 2 && !cands.includes(stem)) {
      const allHits = PAPERS.filter((p) => `${p.title || ""} ${p.shortTitle || ""}`.includes(stem));
      if (allHits.length === sp.length && allHits.every((p) => spIds.has(p.id))) cands.unshift(stem);
    }
    let best = cands[0], bestN = -1;
    cands.forEach((k) => {
      const n = sp.filter((p) => `${p.title || ""} ${p.shortTitle || ""}`.includes(k)).length;
      if (n > bestN || (n === bestN && k.length < best.length)) { best = k; bestN = n; }
    });
    return best;
  }

  function districtPapersOf(dist) {
    const m = buildDistrictPaperMap();
    if (m.has(dist) && m.get(dist).length) return { papers: m.get(dist), label: dist, queryDist: dist };
    const fb = DISTRICT_FALLBACK[dist] || ["济南市统考"];
    for (const d of fb) {
      if (m.has(d) && m.get(d).length) return { papers: m.get(d), label: `${d}（关联片区）`, queryDist: d };
    }
    return { papers: m.get("济南市统考") || [], label: "济南市统考", queryDist: "济南市统考" };
  }

  function projPoint(lng, lat) {
    if (!GEO || !GEO.proj || lng == null || lat == null) return null;
    const p = GEO.proj;
    return [
      Math.round(((Number(lng) * p.cosLat - p.minX) * p.scale + p.pad) * 10) / 10,
      Math.round(((-Number(lat) - p.minY) * p.scale + p.pad) * 10) / 10
    ];
  }

  function schoolPoint(sc) {
    if (sc.lng != null && sc.lat != null) {
      const pt = projPoint(sc.lng, sc.lat);
      if (pt) return { x: pt[0], y: pt[1], lng: sc.lng, lat: sc.lat, acc: sc.coordAccuracy || "area" };
    }
    if (!GEO) return null;
    const dObj = (GEO.districts || []).find((x) => x.name === sc.district) || (GEO.zones || []).find((x) => x.name === sc.district);
    if (dObj) return { x: dObj.lx, y: dObj.ly, lng: dObj.lng, lat: dObj.lat, acc: "district" };
    return null;
  }

  function amapUrl(sc) {
    if (sc.coordAccuracy === "exact" && sc.lng != null && sc.lat != null) {
      return `https://uri.amap.com/marker?position=${encodeURIComponent(`${sc.lng},${sc.lat}`)}&name=${encodeURIComponent(sc.name)}&coordinate=gaode&callnative=0`;
    }
    return `https://ditu.amap.com/search?query=${encodeURIComponent(`济南市${sc.district}${sc.name}`)}`;
  }

  function baiduMapUrl(sc) {
    return `https://map.baidu.com/search/${encodeURIComponent(`济南市${sc.district}${sc.name}`)}/`;
  }

  function coordBadge(acc) {
    if (acc === "exact") return '<span class="sc-acc is-exact">校址精准定位</span>';
    if (acc === "area") return '<span class="sc-acc is-area">所在片区定位</span>';
    return '<span class="sc-acc">所属区县定位</span>';
  }

  function starsHTML(stars) {
    const v = Math.max(0, Math.min(5, Number(stars) || 0));
    const full = Math.floor(v), half = v - full >= 0.25 ? 1 : 0, empty = 5 - full - half;
    const sFull = '<svg viewBox="0 0 20 20" width="14" height="14" class="sc-st-f" aria-hidden="true"><path fill="currentColor" d="M10 1.6l2.55 5.17 5.7.83-4.12 4.02.97 5.68L10 14.62 4.9 17.3l.97-5.68L1.75 7.6l5.7-.83z"/></svg>';
    const sHalf = '<svg viewBox="0 0 20 20" width="14" height="14" class="sc-st-h" aria-hidden="true"><defs><linearGradient id="scHalf"><stop offset="50%" stop-color="currentColor"/><stop offset="50%" stop-color="var(--line2)"/></linearGradient></defs><path fill="url(#scHalf)" d="M10 1.6l2.55 5.17 5.7.83-4.12 4.02.97 5.68L10 14.62 4.9 17.3l.97-5.68L1.75 7.6l5.7-.83z"/></svg>';
    const sEmpty = '<svg viewBox="0 0 20 20" width="14" height="14" class="sc-st-e" aria-hidden="true"><path fill="currentColor" d="M10 1.6l2.55 5.17 5.7.83-4.12 4.02.97 5.68L10 14.62 4.9 17.3l.97-5.68L1.75 7.6l5.7-.83z"/></svg>';
    return `<span class="sc-stars" aria-label="${v} 星">${sFull.repeat(full)}${half ? sHalf : ""}${sEmpty.repeat(empty)}</span>`;
  }

  function cleanTitle(p) {
    return C && E ? C.typo(E.cleanPaperTitle(p.title)) : (p.title || "");
  }

  function safeUrl(u) {
    const s = String(u || "").trim();
    return /^https?:\/\/[^\s"'<>]+$/i.test(s) ? s : "";
  }

  function buildSearchHay(sc) {
    return [
      sc.name, sc.shortName, ...(sc.aliases || []), sc.district, (sc.district || "").replace(/[区县]$/, ""),
      sc.subArea, sc.nature, sc.system, sc.group, sc.tier, sc.address, ...(sc.campuses || []),
      ...(sc.tags || []), ...(sc.honors || []), sc.summary
    ].filter(Boolean).join(" ").toLowerCase();
  }

  function ingestData(raw) {
    DATA = raw || { schools: [] };
    GEO = DATA.geo || null;
    LIST = (DATA.schools || []).map((x) => {
      const o = Object.assign({}, x);
      o._hay = buildSearchHay(o);
      return o;
    });
    BY_ID = new Map();
    LIST.forEach((x) => BY_ID.set(x.id, x));
    PAPER_CACHE.clear();
  }

  function stagePool() {
    return LIST.filter((x) => (x.stage || "junior") === S.stage);
  }

  function pass(sc, skip) {
    if (skip !== "district" && S.district && sc.district !== S.district) return false;
    if (skip !== "tier" && S.tier && sc.tier !== S.tier) return false;
    if (skip !== "nature" && S.nature && sc.nature !== S.nature) return false;
    if (skip !== "onlyPapers" && S.onlyPapers && !schoolPapersOf(sc).length) return false;
    if (S.q.trim()) {
      const tokens = S.q.trim().toLowerCase().split(/[\s,，、+/]+/).filter(Boolean);
      if (!tokens.every((t) => sc._hay.includes(t))) return false;
    }
    return true;
  }

  function filtered() {
    const l = stagePool().filter((x) => pass(x));
    return l.sort((a, b) => {
      if (S.sort === "tier") {
        return (TIER_RANK[a.tier] || 9) - (TIER_RANK[b.tier] || 9) || (b.heat || 0) - (a.heat || 0) || a.name.localeCompare(b.name, "zh");
      }
      if (S.sort === "papers") {
        return schoolPapersOf(b).length - schoolPapersOf(a).length || (b.heat || 0) - (a.heat || 0) || a.name.localeCompare(b.name, "zh");
      }
      if (S.sort === "district") {
        return DISTRICTS.indexOf(a.district) - DISTRICTS.indexOf(b.district) || (b.heat || 0) - (a.heat || 0) || a.name.localeCompare(b.name, "zh");
      }
      return (b.heat || 0) - (a.heat || 0) || (TIER_RANK[a.tier] || 9) - (TIER_RANK[b.tier] || 9) || a.name.localeCompare(b.name, "zh");
    });
  }

  // ==================== 3D 济南学府交互地图 ====================
  function computeViewBox(focusDistrict, focusSchool, scope) {
    if (!GEO) return { vb: "0 0 800 875", k: 1 };
    const W = GEO.w || 800, H = GEO.h || 875.1;
    const fitBox = (b, padRatio, minW) => {
      const bw = Math.max(b[2], minW || 130), bh = Math.max(b[3], (minW || 130) * 0.85);
      const cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2;
      const rw = bw * (1 + padRatio * 2), rh = bh * (1 + padRatio * 2);
      const targetRatio = W / H;
      let vw = rw, vh = rh;
      if (vw / vh < targetRatio) vw = vh * targetRatio;
      else vh = vw / targetRatio;
      const x = Math.max(0, Math.min(W - vw, cx - vw / 2));
      const y = Math.max(0, Math.min(H - vh, cy - vh / 2));
      return { vb: `${x.toFixed(1)} ${y.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`, k: vw / W };
    };
    if (focusSchool) {
      const pt = schoolPoint(focusSchool);
      const dObj = (GEO.districts || []).find((x) => x.name === focusSchool.district) || (GEO.zones || []).find((x) => x.name === focusSchool.district);
      if (pt && dObj) {
        const bw = Math.min(Math.max(dObj.bbox[2], 125), 270);
        const bh = Math.min(Math.max(dObj.bbox[3], 115), 250);
        return fitBox([pt.x - bw / 2, pt.y - bh / 2, bw, bh], 0.22, 140);
      }
      if (dObj) return fitBox(dObj.bbox, 0.24, 150);
    }
    if (focusDistrict) {
      const dObj = (GEO.districts || []).find((x) => x.name === focusDistrict) || (GEO.zones || []).find((x) => x.name === focusDistrict);
      if (dObj) return fitBox(dObj.bbox, 0.22, 145);
    }
    if (scope === "urban" && GEO.urbanBox) {
      return fitBox(GEO.urbanBox, 0.14, 220);
    }
    return { vb: `0 0 ${W} ${H}`, k: 1 };
  }

  function mapSVGHTML(opts) {
    if (!GEO) return "";
    const pool = stagePool();
    const counts = {};
    pool.forEach((x) => { counts[x.district] = (counts[x.district] || 0) + 1; });
    const activeDist = opts.focusSchool ? opts.focusSchool.district : (opts.district || "");
    const hasActive = Boolean(activeDist);
    const { vb, k } = computeViewBox(opts.district, opts.focusSchool, opts.scope);
    const fsLabel = Math.max(8.5, Math.min(20.5, 20.0 * k));
    const fsSub = Math.max(6.4, Math.min(14.2, 13.8 * k));
    const sw = Math.max(0.65, 1.55 * k);
    const pinR = Math.max(2.9, Math.min(5.6, 5.4 * k));
    const focusR = Math.max(4.4, Math.min(8.0, 7.6 * k));

    // 决定地图上展示哪些学校标点
    let pins = [];
    if (opts.onlyFocus && opts.focusSchool) {
      pins = [opts.focusSchool];
    } else if (opts.district) {
      pins = pool.filter((x) => x.district === opts.district && (x.coordAccuracy === "exact" || x.coordAccuracy === "area")).sort((a, b) => (b.heat || 0) - (a.heat || 0)).slice(0, 28);
      if (opts.focusSchool && !pins.some((x) => x.id === opts.focusSchool.id)) pins.unshift(opts.focusSchool);
    } else if (opts.scope === "urban") {
      pins = pool.filter((x) => URBAN_DISTRICTS.includes(x.district) && (x.coordAccuracy === "exact" || x.coordAccuracy === "area")).sort((a, b) => (b.heat || 0) - (a.heat || 0)).slice(0, 24);
      if (opts.focusSchool && !pins.some((x) => x.id === opts.focusSchool.id)) pins.unshift(opts.focusSchool);
    } else {
      // 主八区全景：精选每区 1-2 所领航/代表名校，保持色彩与文字极致通透
      const seenDist = {};
      pins = pool.filter((x) => x.coordAccuracy === "exact").sort((a, b) => (b.heat || 0) - (a.heat || 0)).filter((x) => {
        seenDist[x.district] = (seenDist[x.district] || 0) + 1;
        return (x.heat || 0) >= 94 || seenDist[x.district] <= 2;
      }).slice(0, 22);
      if (opts.focusSchool && !pins.some((x) => x.id === opts.focusSchool.id)) pins.unshift(opts.focusSchool);
    }

    const extrudeDy = Math.max(5.5, Math.min(16, 15.5 * k));
    const extrudeDx = Math.max(2, Math.min(6, 5.2 * k));

    const districtBlocks = (GEO.districts || []).map((d) => {
      const slug = DIST_SLUG[d.name] || "lixia";
      const isOn = activeDist === d.name;
      const isDim = hasActive && !isOn && !(activeDist === "高新区" && (d.name === "历城区" || d.name === "历下区"));
      const cnt = counts[d.name] || 0;
      const cls = `sc-dblock d-${slug}${isOn ? " is-on" : ""}${isDim ? " is-dim" : ""}`;
      return `<g class="${cls}" data-map-dist="${esc(d.name)}" tabindex="0" role="button" aria-label="${esc(d.name)}，共 ${cnt} 所初中（点击查看区域特色与全部学校）">
        <title>${esc(d.name)} · ${cnt} 所初中学府（点击聚焦本区特色与学校）</title>
        <path class="sc-dside" d="${d.d}" transform="translate(${(extrudeDx * 0.65).toFixed(1)},${(extrudeDy * 0.72).toFixed(1)})"/>
        <path class="sc-dpath" d="${d.d}" stroke-width="${(isOn ? sw * 1.55 : sw).toFixed(2)}"/>
      </g>`;
    }).join("");

    const extrudePaths = (GEO.districts || []).map((d) => `<path d="${d.d}"/>`).join("");

    const labels = (GEO.districts || []).map((d) => {
      const cnt = counts[d.name] || 0;
      const isOn = activeDist === d.name;
      const isDim = hasActive && !isOn;
      const shortD = d.name.replace(/[区县]$/, "");
      return `<g class="sc-dlabel${isOn ? " is-on" : ""}${isDim ? " is-dim" : ""}" data-map-dist="${esc(d.name)}">
        <text class="sc-dname" x="${d.lx}" y="${d.ly}" font-size="${fsLabel.toFixed(1)}" stroke-width="${(fsLabel * 0.24).toFixed(1)}">${esc(shortD)}</text>
        ${!opts.onlyFocus && cnt ? `<text class="sc-dcnt" x="${d.lx}" y="${(d.ly + fsLabel * 0.98).toFixed(1)}" font-size="${fsSub.toFixed(1)}" stroke-width="${(fsSub * 0.24).toFixed(1)}">${cnt} 所</text>` : ""}
      </g>`;
    }).join("");

    const zoneNodes = (GEO.zones || []).map((z) => {
      const cnt = counts[z.name] || 0;
      const isOn = activeDist === z.name;
      const pillW = Math.max(46, (opts.onlyFocus ? 4.4 : 6.4) * fsLabel);
      const pillH = fsLabel * 1.62;
      const rx = pillH / 2;
      return `<g class="sc-zone d-gaoxin${isOn ? " is-on" : ""}" data-map-dist="${esc(z.name)}" tabindex="0" role="button" aria-label="${esc(z.name)}，共 ${cnt} 所初中">
        <title>${esc(z.name)} · ${cnt} 所初中学府（点击查看区域特色与学校）</title>
        <rect class="sc-zone-shadow" x="${(z.lx - pillW / 2 + 1.5 * k).toFixed(1)}" y="${(z.ly - pillH / 2 + 3.2 * k).toFixed(1)}" width="${pillW.toFixed(1)}" height="${pillH.toFixed(1)}" rx="${rx.toFixed(1)}"/>
        <rect class="sc-zone-pill" x="${(z.lx - pillW / 2).toFixed(1)}" y="${(z.ly - pillH / 2).toFixed(1)}" width="${pillW.toFixed(1)}" height="${pillH.toFixed(1)}" rx="${rx.toFixed(1)}" stroke-width="${(sw * 1.15).toFixed(2)}"/>
        <text x="${z.lx}" y="${(z.ly + fsLabel * 0.08).toFixed(1)}" font-size="${(fsLabel * 0.82).toFixed(1)}">${esc(z.name)}${!opts.onlyFocus && cnt ? ` ${cnt}所` : ""}</text>
      </g>`;
    }).join("");

    const pinNodes = pins.map((sc) => {
      const pt = schoolPoint(sc);
      if (!pt) return "";
      const isFocus = opts.focusSchool && opts.focusSchool.id === sc.id;
      const isTop = (sc.heat || 0) >= 92;
      if (isFocus) {
        const tagW = Math.max(46, (sc.shortName || sc.name).length * fsLabel * 0.72 + 14 * k);
        const tagH = fsLabel * 1.35;
        const ty = pt.y - focusR * 3.1 - tagH;
        return `<g class="sc-pin is-focus" data-map-pin="${esc(sc.id)}">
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
      const isArea = sc.coordAccuracy !== "exact";
      return `<g class="sc-pin${isTop ? " is-top" : ""}${isArea ? " is-area" : ""}" data-map-pin="${esc(sc.id)}" tabindex="0" role="button" aria-label="${esc(sc.name)}">
        <title>${esc(sc.name)}（${esc(sc.district)} · 热度 ${sc.heat} · ${isArea ? "片区定位" : "校址精准定位"}）点击定位</title>
        <circle class="sc-pin-core" cx="${pt.x}" cy="${pt.y}" r="${(isTop ? pinR * 1.12 : pinR * 0.86).toFixed(1)}" stroke-width="${(sw * 0.9).toFixed(2)}"/>
      </g>`;
    }).join("");

    return `<div class="sc-map-stage${opts.map3d ? " is-3d" : ""}">
      <svg class="sc-map-svg" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="济南市主八区初中学府3D彩色交互地图">
        <g class="sc-map-shadow" transform="translate(${(extrudeDx * 1.65).toFixed(1)},${(extrudeDy * 1.45).toFixed(1)})">${extrudePaths}</g>
        <g class="sc-map-extrude" transform="translate(${extrudeDx.toFixed(1)},${extrudeDy.toFixed(1)})">${extrudePaths}</g>
        <g class="sc-map-base">${districtBlocks}</g>
        ${GEO.river ? `<path class="sc-river" d="${GEO.river}" stroke-width="${(sw * 2.2).toFixed(2)}"/><path class="sc-river-in" d="${GEO.river}" stroke-width="${(sw * 1.0).toFixed(2)}"/>` : ""}
        <g class="sc-map-labels">${labels}</g>
        <g class="sc-map-zones">${zoneNodes}</g>
        <g class="sc-map-pins">${pinNodes}</g>
      </svg>
    </div>`;
  }

  function atlasSideHTML() {
    const pool = stagePool();
    const focused = S.focusId ? BY_ID.get(S.focusId) : null;
    if (focused) {
      const sp = schoolPapersOf(focused), dp = districtPapersOf(focused.district);
      const tierCls = TIER_CLS[focused.tier] || "t5";
      return `<div class="sc-spot is-school">
        <div class="sc-spot-top">
          <span class="sc-tier ${tierCls}">${esc(focused.tier || "区域骨干")}</span>
          ${coordBadge(focused.coordAccuracy)}
          <button type="button" class="sc-spot-x" data-sc-unfocus aria-label="关闭学校定位">${E.ICO.x}</button>
        </div>
        <h3><a href="#/schools/${esc(focused.id)}">${esc(focused.name)}</a></h3>
        <div class="sc-heat-row">${starsHTML(focused.stars)}<span class="sc-heat-val">热度 <b>${esc(focused.heat)}</b></span></div>
        <dl class="sc-spot-kv">
          <div><dt>所属片区</dt><dd>${esc(focused.district)}${focused.subArea ? ` · ${esc(focused.subArea)}` : ""}</dd></div>
          <div><dt>办学性质</dt><dd>${esc(focused.nature || "公办")} · ${esc(focused.system || "初级中学")}</dd></div>
          ${focused.address ? `<div><dt>校址位置</dt><dd>${esc(focused.address)}</dd></div>` : ""}
          ${focused.group ? `<div><dt>教育集团</dt><dd>${esc(focused.group)}</dd></div>` : ""}
        </dl>
        ${focused.summary ? `<p class="sc-spot-p">${esc(focused.summary)}</p>` : ""}
        <div class="sc-spot-acts">
          <a class="btn btn-primary btn-sm" href="#/schools/${esc(focused.id)}">查看完整档案 →</a>
          <a class="btn btn-sm" href="${esc(amapUrl(focused))}" target="_blank" rel="noopener noreferrer">高德 3D 实景 ↗</a>
          <a class="btn btn-sm" href="${esc(baiduMapUrl(focused))}" target="_blank" rel="noopener noreferrer">百度地图 ↗</a>
        </div>
        <div class="sc-spot-foot">
          ${sp.length ? `<a href="#/?q=${encodeURIComponent(bestPaperQuery(focused, sp))}">本校真题 ${sp.length} 套 →</a>` : ""}
          <a href="#/?d=${encodeURIComponent(dp.queryDist)}">${esc(dp.label)}真题 ${dp.papers.length} 套 →</a>
        </div>
      </div>`;
    }

    if (S.district) {
      const list = pool.filter((x) => x.district === S.district).sort((a, b) => (b.heat || 0) - (a.heat || 0));
      const pubCnt = list.filter((x) => x.nature === "公办").length;
      const priCnt = list.length - pubCnt;
      const dp = districtPapersOf(S.district);
      const prof = DISTRICT_PROFILES[S.district];
      const slug = DIST_SLUG[S.district] || "lixia";
      return `<div class="sc-spot is-dist">
        <div class="sc-spot-top">
          <span class="sc-pill sc-dpill d-${slug}">${esc(S.district)}</span>
          <span class="sc-spot-meta">共 ${list.length} 所 · 公办 ${pubCnt}${priCnt ? ` · 民办 ${priCnt}` : ""}</span>
          <button type="button" class="btn-link sc-spot-back" data-map-scope="all">返回全景</button>
        </div>
        <h3>${esc(prof ? prof.tagline : `${S.district}初中学府一览`)}</h3>
        ${prof ? `<p class="sc-spot-p">${esc(prof.desc)}</p>
        <div class="sc-tags">${prof.highlights.map((h) => `<span>${esc(h)}</span>`).join("")}</div>` : ""}
        <div class="sc-top-head"><b>本区全部 ${list.length} 所初中学府（按热度排序）</b><span>点击定位或进档案</span></div>
        <ul class="sc-top-list is-scroll">${list.map((sc, i) => `<li>
          <div class="sc-top-row">
            <a class="sc-top-link" href="#/schools/${esc(sc.id)}">
              <span class="sc-top-no${i < 3 ? " is-top" : ""}">${i + 1}</span>
              <span class="sc-top-name"><b>${esc(sc.shortName || sc.name)}</b><small>${esc(sc.tier)} · ${esc(sc.nature)} · 热度 ${sc.heat}</small></span>
            </a>
            <button type="button" class="sc-top-pin" data-sc-locate="${esc(sc.id)}" title="在3D地图上精准定位">定位</button>
          </div>
        </li>`).join("")}</ul>
        <div class="sc-spot-acts">
          <a class="btn btn-primary btn-sm" href="#/?d=${encodeURIComponent(dp.queryDist)}">刷${esc(dp.label)}真题（${dp.papers.length} 套）</a>
        </div>
      </div>`;
    }

    const cntOf = (d) => pool.filter((x) => x.district === d).length;
    const chip = (d) => `<button type="button" class="sc-dchip d-${DIST_SLUG[d] || "lixia"}" data-map-dist="${esc(d)}"><span class="sc-dswatch"></span><b>${esc(d.replace(/[区县]$/, ""))}</b><i>${cntOf(d)}所</i></button>`;
    return `<div class="sc-spot">
      <div class="sc-spot-top"><span class="sc-pill is-brand">济南主八区 · 分色立体地图</span><span class="sc-spot-meta">点地图区块即刻聚焦</span></div>
      <h3>点按任意区县，查看区域特色与全部初中</h3>
      <p class="sc-spot-p">左侧 3D 地图依据济南官方行政区划精准绘制，八大核心区采用通透柔和的分色区分。点击任意区县区块或下方色块，即刻查看该区教育特色、全部初中学校及 3D 校址定位。</p>
      <div class="sc-dgroup">
        <h4>主城六区</h4>
        <div class="sc-dchips">${URBAN_DISTRICTS.map(chip).join("")}</div>
      </div>
      <div class="sc-dgroup">
        <h4>东西翼两大重点区</h4>
        <div class="sc-dchips is-2">${OUTER_DISTRICTS.map(chip).join("")}</div>
      </div>
    </div>`;
  }

  function atlasPanelHTML() {
    if (!GEO) return "";
    const focused = S.focusId ? BY_ID.get(S.focusId) : null;
    return `<section class="panel sc-atlas" id="scAtlas" aria-label="济南市初中学府3D交互地图">
      <div class="sc-atlas-bar">
        <div class="sc-atlas-tabs">
          <button type="button" class="sc-atab${!S.district && S.mapScope === "all" ? " on" : ""}" data-map-scope="all">主八区全景</button>
          <button type="button" class="sc-atab${!S.district && S.mapScope === "urban" ? " on" : ""}" data-map-scope="urban">主城六区放大</button>
          ${S.district ? `<span class="sc-atab on">${esc(S.district)} <button type="button" data-map-scope="all" aria-label="退出区域聚焦">×</button></span>` : ""}
        </div>
        <div class="sc-atlas-tools">
          <div class="sc-view-seg" role="group" aria-label="地图视角切换">
            <button type="button" class="${S.map3d ? "on" : ""}" data-map-3d="1">3D 立体</button>
            <button type="button" class="${!S.map3d ? "on" : ""}" data-map-3d="0">平面俯视</button>
          </div>
        </div>
      </div>
      <div class="sc-atlas-body">
        <div class="sc-atlas-canvas">
          ${mapSVGHTML({ district: S.district, focusSchool: focused, scope: S.mapScope, map3d: S.map3d })}
          <div class="sc-atlas-legend">
            <span><i class="lg-top"></i>领航名校</span>
            <span><i class="lg-pin"></i>校址坐标</span>
            <span><i class="lg-zone"></i>功能片区</span>
            <span><i class="lg-river"></i>黄河水系</span>
          </div>
        </div>
        <div class="sc-atlas-side">${atlasSideHTML()}</div>
      </div>
    </section>`;
  }

  function disclaimerHTML() {
    return `<details class="sc-policy">
      <summary><b>济南中考指标生官方政策速览（2026 口径）</b><span>不低于 60% 指标分配 · 3 个平行志愿 · 点击展开</span></summary>
      <ul>
        <li><b>分配比例：</b>济南市优质公办普通高中年度招生计划中，指标生分配比例<b>不低于 60%</b>，按初中学校毕业人数及生源情况分配到各公办初中学校。</li>
        <li><b>志愿规则：</b>自 2026 年起，指标生志愿由 1 个扩增至<b>3 个平行志愿</b>，实行“定校定额、校内竞争”，同分压线全部录取。</li>
        <li><b>资格条件：</b>须为义务教育阶段非择校生（初中第三学年非正常调动转入及往届生不享指标资格），中考分数达到当年普通高中志愿填报指导线，且综合素质与小四门达 C 级及以上、考查科目合格。</li>
      </ul>
    </details>
    <aside class="sc-note" aria-label="数据说明">
      <b>客观说明与口径声明</b>
      <p>本栏目资料整理自济南市及各区县教体局公开学校名录、济南市教育招生考试院公开招生政策与学校公开简介，地图边界依据济南市官方行政区划精准矢量绘制，力求严谨准确。依据国家义务教育阶段相关规定，公办初中不对外公布官方“升学率百分比”，本站坚持不杜撰未经核实的数据；“综合关注度”综合反映公开检索热度、办学历史积淀、教育集团背景与家长社区关注度，<b>不代表教育主管部门官方排名或办学优劣评定</b>。每所学校各有办学特色与育人优势，择校与备考请结合当年官方划片公告与孩子个性特点综合考量。</p>
    </aside>`;
  }

  function cardHTML(sc) {
    const sp = schoolPapersOf(sc), dp = districtPapersOf(sc.district);
    const tierCls = TIER_CLS[sc.tier] || "t5";
    const meta = [sc.district, sc.nature, sc.system, sc.group].filter(Boolean);
    const tags = (sc.tags || []).slice(0, 4);
    const showShort = sc.shortName && sc.shortName !== sc.name && !sc.name.endsWith(sc.shortName);
    const isFocused = S.focusId === sc.id;
    return `<article class="sc-card${isFocused ? " is-focused" : ""}">
      <div class="sc-card-top">
        <div class="sc-card-name">
          <h3><a href="#/schools/${esc(sc.id)}">${esc(sc.name)}</a></h3>
          ${showShort ? `<span class="sc-alias">简称：${esc(sc.shortName)}</span>` : ""}
        </div>
        <span class="sc-tier ${tierCls}">${esc(sc.tier || "区域骨干")}</span>
      </div>
      <div class="sc-heat-row" title="家长综合关注度指数（非教育部门官方排名）">
        ${starsHTML(sc.stars)}
        <span class="sc-heat-val">热度 <b>${esc(sc.heat || 70)}</b></span>
        <span class="sc-heat-bar"><i style="width:${Math.max(25, Math.min(100, Number(sc.heat) || 70))}%"></i></span>
      </div>
      <div class="sc-meta">${meta.map((m) => `<span>${esc(m)}</span>`).join("")}</div>
      ${sc.summary ? `<p class="sc-sum">${esc(sc.summary)}</p>` : ""}
      ${tags.length ? `<div class="sc-tags">${tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
      <div class="sc-card-f">
        <div class="sc-pinfo">
          ${sp.length ? `<span class="sc-pbadge is-school">本校真题 ${sp.length} 套</span>` : `<span class="sc-pbadge">${esc(sc.district)}真题 ${dp.papers.length} 套</span>`}
          ${GEO ? `<button type="button" class="sc-loc-btn${isFocused ? " on" : ""}" data-sc-locate="${esc(sc.id)}" title="在3D地图上查看学校位置"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>地图定位</button>` : ""}
        </div>
        <span class="sc-go">查看档案 →</span>
      </div>
    </article>`;
  }

  function filtersHTML() {
    const pool = stagePool();
    const cnt = (k, v) => pool.reduce((n, x) => {
      if (!pass(x, k)) return n;
      if (k === "district") return n + (x.district === v ? 1 : 0);
      if (k === "tier") return n + (x.tier === v ? 1 : 0);
      if (k === "nature") return n + (x.nature === v ? 1 : 0);
      return n;
    }, 0);
    const activeDists = DISTRICTS.filter((d) => pool.some((x) => x.district === d));
    const allDistCnt = pool.filter((x) => pass(x, "district")).length;
    const allTierCnt = pool.filter((x) => pass(x, "tier")).length;
    const allNatCnt = pool.filter((x) => pass(x, "nature")).length;
    const paperSchoolCnt = pool.filter((x) => pass(x, "onlyPapers") && schoolPapersOf(x).length > 0).length;

    const btn = (k, v, label, n) => `<button type="button" class="${S[k] === v ? "on" : n ? "" : "none"}" data-sf="${k}" data-sv="${esc(v)}" aria-pressed="${S[k] === v}">${esc(label)}${v ? ` <i>${n}</i>` : ""}</button>`;
    return `<div class="filters sc-filters" id="scFilters">
      <div class="frow"><span>区县</span><div class="fopts" role="group" aria-label="按区县筛选">
        ${btn("district", "", `全部 (${allDistCnt})`, allDistCnt)}
        ${activeDists.map((d) => btn("district", d, d, cnt("district", d))).join("")}
      </div></div>
      <div class="frow"><span>梯度</span><div class="fopts" role="group" aria-label="按办学梯度筛选">
        ${btn("tier", "", "全部梯度", allTierCnt)}
        ${TIERS.map((t) => btn("tier", t, t, cnt("tier", t))).join("")}
      </div></div>
      <div class="frow"><span>性质</span><div class="fopts" role="group" aria-label="按办学性质筛选">
        ${btn("nature", "", "全部", allNatCnt)}
        ${btn("nature", "公办", "公办", cnt("nature", "公办"))}
        ${btn("nature", "民办", "民办", cnt("nature", "民办"))}
        <button type="button" class="${S.onlyPapers ? "on" : ""}" data-sc-onlyp aria-pressed="${S.onlyPapers}">仅看有本校真题 <i>${paperSchoolCnt}</i></button>
      </div></div>
    </div>`;
  }

  function listBodyHTML() {
    const list = filtered();
    const any = S.q.trim() || S.district || S.tier || S.nature || S.onlyPapers;
    if (!list.length) {
      return `<div class="lhead"><span>没有符合条件的学府</span></div>
        <div class="empty"><h3>没有找到匹配的学校</h3><p>可以减少筛选条件，或者换学校简称、所在区县、教育集团试试。</p><button type="button" class="btn btn-primary" data-sc-reset>清空条件</button></div>`;
    }
    const shown = list.slice(0, S.n);
    let body = "";
    if (S.sort === "district" && !S.district) {
      const groups = [];
      shown.forEach((sc) => {
        if (!groups.length || groups[groups.length - 1].d !== sc.district) groups.push({ d: sc.district, l: [] });
        groups[groups.length - 1].l.push(sc);
      });
      body = groups.map((g) => `<h2 class="month">${esc(g.d)} · ${list.filter((x) => x.district === g.d).length} 所</h2><div class="sc-grid">${g.l.map(cardHTML).join("")}</div>`).join("");
    } else {
      body = `<div class="sc-grid">${shown.map(cardHTML).join("")}</div>`;
    }
    return `<div class="lhead">
        <span>共 <b>${list.length}</b> 所初中学府${S.district ? ` · ${esc(S.district)}` : ""}${any ? '<button type="button" class="btn-link" data-sc-reset>清空条件</button>' : ""}</span>
        <select data-sc-sort aria-label="排序方式">
          <option value="heat"${S.sort === "heat" ? " selected" : ""}>综合热度由高到低</option>
          <option value="tier"${S.sort === "tier" ? " selected" : ""}>按办学梯度优先</option>
          <option value="papers"${S.sort === "papers" ? " selected" : ""}>本校真题最多</option>
          <option value="district"${S.sort === "district" ? " selected" : ""}>按区县分组查看</option>
        </select>
      </div>
      ${body}
      ${list.length > S.n ? `<div class="more"><button type="button" class="btn btn-lg" data-sc-more>再看 ${Math.min(PAGE, list.length - S.n)} 所（还剩 ${list.length - S.n} 所）</button></div>` : ""}`;
  }

  function renderList(el) {
    const juniorAll = LIST.filter((x) => (x.stage || "junior") === "junior");
    const seniorAll = LIST.filter((x) => x.stage === "senior");
    const distCount = new Set(juniorAll.map((x) => x.district)).size;
    const withOwnPapers = juniorAll.filter((x) => schoolPapersOf(x).length > 0).length;
    const ownPaperSet = new Set();
    juniorAll.forEach((x) => schoolPapersOf(x).forEach((p) => ownPaperSet.add(p.id)));

    const stageBadge = `<div class="sc-stage-pill" aria-label="当前学段">
      <span class="sc-stage-dot"></span>
      <b>初中学段专版</b>
      <i>济南主八区 · ${juniorAll.length} 所</i>
    </div>`;
    const modeTabs = window.QCHighSchools ? window.QCHighSchools.topTabsHTML("junior") : "";

    el.innerHTML = `<div class="page-t sc-page-t">
        <div>
          <div class="sc-title-row"><h1>济南初中学府</h1>${stageBadge}</div>
          <p>聚焦济南历下、市中、槐荫、天桥、历城、高新、章丘、长清 ${distCount} 大核心区全部初中学校（小学、高中独立分版），配官方精准 3D 区域地图，按综合关注度与办学梯度通透呈现。</p>
        </div>
        ${modeTabs}
      </div>
      <div class="stats sc-stats">
        <div><b>${juniorAll.length}</b><span>收录初中学府</span></div>
        <div><b>${distCount} / 8</b><span>济南主八区全覆盖</span></div>
        <div><b>${withOwnPapers} 所</b><span>含本校真题 ${ownPaperSet.size} 套</span></div>
        <div><b>${PAPERS.length} 套</b><span>全站济南真题联动</span></div>
      </div>
      ${atlasPanelHTML()}
      <div class="search sc-search">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
        <input type="search" id="scQ" value="${esc(S.q)}" placeholder="搜校名、简称、片区、教育集团或特色，如：燕山 / 稼轩 / 育英 / 民办 / 寄宿" autocomplete="off" enterkeyhint="search" aria-label="搜索济南学校" />
        <button type="button" class="x-ic ${S.q ? "" : "hidden"}" data-sc-clearq aria-label="清空搜索">${E.ICO.x}</button>
      </div>
      ${filtersHTML()}
      <div id="scList">${listBodyHTML()}</div>
      ${disclaimerHTML()}`;
  }

  function paperMiniRow(p) {
    const qCnt = (p.n && p.n[0]) || (C ? C.getPaperMetaCounts(p).qCount : 0);
    return `<li class="prow s-${esc(p.subject)}">
      <span class="subj">${esc(p.subject)}</span>
      <div>
        <h3><a href="#/p/${esc(p.id)}">${esc(cleanTitle(p))}</a></h3>
        <p class="meta"><span>${esc(p.grade || "")}</span><span>${qCnt} 题</span>${p.duration ? `<span>${p.duration} 分钟</span>` : ""}${p.totalScore ? `<span>${p.totalScore} 分</span>` : ""}</p>
      </div>
      <div class="pst"><a class="btn btn-sm" href="#/p/${esc(p.id)}">开始做题</a></div>
    </li>`;
  }

  function renderDetail(el, id) {
    const sc = BY_ID.get(id);
    if (!sc) {
      el.innerHTML = `<div class="sc-crumb"><a href="#/schools">← 返回济南学府</a></div>
        <div class="empty"><h3>没有找到这所学校</h3><p>学校档案可能已更新或链接有误，可以返回列表重新查找。</p><a class="btn btn-primary" href="#/schools">浏览全部济南学府</a></div>`;
      return;
    }
    const sp = schoolPapersOf(sc);
    const dp = districtPapersOf(sc.district);
    const tierCls = TIER_CLS[sc.tier] || "t5";
    const url = safeUrl(sc.website);
    const siblings = stagePool().filter((x) => x.district === sc.district && x.id !== sc.id).sort((a, b) => (b.heat || 0) - (a.heat || 0)).slice(0, 4);

    const facts = [
      ["所属区县", `${sc.district}${sc.subArea ? ` · ${sc.subArea}` : ""}`],
      ["办学性质", sc.nature || "公办"],
      ["办学学制", sc.system || "初级中学"],
      sc.group ? ["教育集团", sc.group] : null,
      sc.founded ? ["建校历史", sc.founded] : null,
      sc.boarding ? ["走读 / 寄宿", sc.boarding] : null,
      sc.address ? ["校区地址", sc.address] : null,
      (sc.campuses && sc.campuses.length) ? ["主要校区", sc.campuses.join("、")] : null,
      sc.wechat ? ["官方公众号", sc.wechat] : null,
      url ? ["官方网站", `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(url.replace(/^https?:\/\//, ""))} ↗</a>`, true] : null
    ].filter(Boolean);

    const qLinkSchool = sp.length ? `#/?q=${encodeURIComponent(bestPaperQuery(sc, sp))}` : "";
    const qLinkDist = `#/?d=${encodeURIComponent(dp.queryDist)}`;

    el.innerHTML = `<nav class="sc-crumb" aria-label="面包屑">
        <a href="#/schools">← 返回济南学府</a>
        <span>/</span>
        <a href="#/schools?d=${encodeURIComponent(sc.district)}">${esc(sc.district)}初中学府</a>
      </nav>
      <section class="panel sc-hero">
        <div class="sc-hero-grid">
          <div class="sc-hero-main">
            <div class="sc-hero-badges">
              <span class="sc-tier ${tierCls}">${esc(sc.tier || "区域骨干")}</span>
              <span class="sc-pill">${esc(sc.district)}</span>
              <span class="sc-pill">${esc(sc.nature || "公办")}</span>
              ${sc.system ? `<span class="sc-pill">${esc(sc.system)}</span>` : ""}
            </div>
            <h1>${esc(sc.name)}</h1>
            ${(sc.aliases && sc.aliases.length) || (sc.shortName && sc.shortName !== sc.name) ? `<p class="sc-hero-alias">常用简称 / 别称：${esc([...new Set([sc.shortName, ...(sc.aliases || [])].filter((x) => x && x !== sc.name))].join("、"))}</p>` : ""}
            <div class="sc-hero-heat">
              <div class="sc-heat-row">
                ${starsHTML(sc.stars)}
                <span class="sc-heat-val">家长综合关注度 <b>${esc(sc.heat || 70)}</b> / 100</span>
              </div>
              <div class="sc-heat-bar is-lg"><i style="width:${Math.max(25, Math.min(100, Number(sc.heat) || 70))}%"></i></div>
              <small>反映历史积淀、检索关注与社区口碑（非教育主管部门官方排名）</small>
            </div>
            ${(sc.tags && sc.tags.length) ? `<div class="sc-tags is-lg">${sc.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
            <div class="sc-hero-acts">
              ${sp.length ? `<a class="btn btn-primary" href="${qLinkSchool}">刷本校真题（${sp.length} 套）</a>` : ""}
              <a class="btn ${sp.length ? "" : "btn-primary"}" href="${qLinkDist}">刷${esc(dp.label)}真题（${dp.papers.length} 套）</a>
            </div>
          </div>
          ${GEO ? `<div class="sc-hero-map">
            <div class="sc-hero-map-bar">
              <span>${coordBadge(sc.coordAccuracy)}</span>
              <div class="sc-view-seg" role="group" aria-label="视角切换">
                <button type="button" class="${S.map3d ? "on" : ""}" data-map-3d="1">3D</button>
                <button type="button" class="${!S.map3d ? "on" : ""}" data-map-3d="0">平面</button>
              </div>
            </div>
            ${mapSVGHTML({ district: sc.district, focusSchool: sc, scope: "all", map3d: S.map3d, onlyFocus: true })}
            <div class="sc-hero-map-f">
              <p>${esc(sc.address || `济南市${sc.district}${sc.subArea ? ` · ${sc.subArea}` : ""}`)}</p>
              <div class="sc-hero-map-links">
                <a class="btn btn-sm" href="${esc(amapUrl(sc))}" target="_blank" rel="noopener noreferrer">高德 3D 实景 ↗</a>
                <a class="btn btn-sm" href="${esc(baiduMapUrl(sc))}" target="_blank" rel="noopener noreferrer">百度地图 ↗</a>
              </div>
            </div>
          </div>` : ""}
        </div>
      </section>

      <div class="sc-detail-grid">
        <section class="panel sc-sec">
          <h2>基础档案</h2>
          <dl class="sc-kv">${facts.map(([k, v, raw]) => `<div><dt>${esc(k)}</dt><dd>${raw ? v : esc(v)}</dd></div>`).join("")}</dl>
        </section>

        <section class="panel sc-sec">
          <h2>学校概况</h2>
          <p class="sc-p">${esc(sc.summary || "济南市正规全日制初中学校，坚持立德树人与五育并举，稳步提升教育教学质量。")}</p>
          ${(sc.honors && sc.honors.length) ? `<div class="sc-subblock"><h3>公开荣誉与资质</h3><div class="sc-honors">${sc.honors.map((h) => `<span>${esc(h)}</span>`).join("")}</div></div>` : ""}
        </section>

        <section class="panel sc-sec">
          <h2>招生方式与升学 / 指标生参考</h2>
          ${sc.admission ? `<div class="sc-subblock"><h3>招生途径</h3><p class="sc-p">${esc(sc.admission)}</p></div>` : ""}
          ${sc.quotaNote ? `<div class="sc-subblock"><h3>指标生与升学去向参考</h3><p class="sc-p">${esc(sc.quotaNote)}</p></div>` : ""}
        </section>

        <section class="panel sc-sec">
          <h2>教学特色与适配画像</h2>
          ${sc.features ? `<div class="sc-subblock"><h3>办学与教学特点</h3><p class="sc-p">${esc(sc.features)}</p></div>` : ""}
          ${sc.fitFor ? `<div class="sc-subblock"><h3>适合哪类学生</h3><p class="sc-p sc-fit">${esc(sc.fitFor)}</p></div>` : ""}
        </section>
      </div>

      <div id="scJuniorBridge"></div>

      ${sp.length ? `<section class="sc-papers-sec">
        <div class="sc-sec-top"><h2 class="sec-h">本校历年真题<small>${sp.length} 套</small></h2><a class="btn-link" href="${qLinkSchool}">在题库中筛选全部 →</a></div>
        <ul class="plist">${sp.slice(0, 8).map(paperMiniRow).join("")}</ul>
      </section>` : ""}

      ${dp.papers.length ? `<section class="sc-papers-sec">
        <div class="sc-sec-top"><h2 class="sec-h">${esc(dp.label)}统考与区级真题<small>${dp.papers.length} 套</small></h2><a class="btn-link" href="${qLinkDist}">查看本区全部 ${dp.papers.length} 套真题 →</a></div>
        <ul class="plist">${dp.papers.slice(0, 6).map(paperMiniRow).join("")}</ul>
      </section>` : ""}

      ${siblings.length ? `<section class="sc-papers-sec">
        <div class="sc-sec-top"><h2 class="sec-h">${esc(sc.district)}其他高关注度初中学府</h2><a class="btn-link" href="#/schools?d=${encodeURIComponent(sc.district)}">查看${esc(sc.district)}全部学校 →</a></div>
        <div class="sc-grid">${siblings.map(cardHTML).join("")}</div>
      </section>` : ""}

      ${disclaimerHTML()}`;
    document.title = `${sc.name} - 济南学府 - 泉城题库`;
    if (window.QCHighSchools) {
      window.QCHighSchools.ensureLoaded().then(() => {
        const box = el.querySelector("#scJuniorBridge");
        if (box && curId === sc.id) box.innerHTML = window.QCHighSchools.juniorBridgeCardHTML(sc);
      }).catch(() => {});
    }
  }

  function refreshAtlas() {
    if (!rootEl || curId) return;
    const old = rootEl.querySelector("#scAtlas");
    if (old) old.outerHTML = atlasPanelHTML();
  }

  function refreshListOnly(keepFilters, keepAtlas) {
    if (!rootEl || curId) return;
    if (!keepAtlas) refreshAtlas();
    if (!keepFilters) {
      const f = rootEl.querySelector("#scFilters");
      if (f) {
        const pos = [...f.querySelectorAll(".fopts")].map((x) => x.scrollLeft);
        f.outerHTML = filtersHTML();
        const nf = rootEl.querySelector("#scFilters");
        if (nf) nf.querySelectorAll(".fopts").forEach((x, i) => { x.scrollLeft = pos[i] || 0; });
      }
    }
    const l = rootEl.querySelector("#scList");
    if (l) l.innerHTML = listBodyHTML();
  }

  function focusSchoolOnAtlas(id, scrollAtlas) {
    const sc = BY_ID.get(id);
    if (!sc) return;
    S.focusId = id;
    if (S.district && S.district !== sc.district) S.district = sc.district;
    refreshAtlas();
    const l = rootEl && rootEl.querySelector("#scList");
    if (l) l.innerHTML = listBodyHTML();
    if (scrollAtlas) {
      const a = rootEl && rootEl.querySelector("#scAtlas");
      if (a) a.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function bindEvents() {
    if (bound) return;
    bound = true;
    let t = 0;
    document.addEventListener("input", (e) => {
      if (e.target && e.target.id === "scQ") {
        S.q = e.target.value; S.n = PAGE;
        const clr = rootEl && rootEl.querySelector("[data-sc-clearq]");
        if (clr) clr.classList.toggle("hidden", !S.q);
        clearTimeout(t);
        t = setTimeout(() => refreshListOnly(false, true), 120);
      }
    });
    document.addEventListener("change", (e) => {
      if (e.target && e.target.matches("[data-sc-sort]")) {
        S.sort = e.target.value; S.n = PAGE;
        refreshListOnly(true, true);
      }
    });
    document.addEventListener("click", (e) => {
      if (!rootEl || !rootEl.contains(e.target)) return;
      if (activeSub) {
        const locBtn = e.target.closest("button[data-sc-locate]");
        if (locBtn) {
          e.preventDefault(); e.stopPropagation();
          location.hash = `#/schools/${encodeURIComponent(locBtn.dataset.scLocate)}`;
        }
        return;
      }
      const pinEl = e.target.closest("[data-map-pin]");
      if (pinEl && !curId) {
        e.preventDefault();
        focusSchoolOnAtlas(pinEl.dataset.mapPin, false);
        return;
      }
      const distEl = e.target.closest("[data-map-dist]");
      if (distEl && !curId) {
        const dName = distEl.dataset.mapDist;
        S.district = S.district === dName ? "" : dName;
        S.focusId = "";
        S.n = PAGE;
        refreshListOnly(false, false);
        return;
      }
      const b = e.target.closest("button");
      if (!b) return;
      const d = b.dataset;
      if ("scStage" in d) { S.stage = d.scStage; S.n = PAGE; renderList(rootEl); return; }
      if ("map3d" in d) {
        S.map3d = d.map3d === "1";
        if (curId) renderDetail(rootEl, curId);
        else refreshAtlas();
        return;
      }
      if ("mapScope" in d) {
        S.district = ""; S.focusId = ""; S.mapScope = d.mapScope; S.n = PAGE;
        refreshListOnly(false, false); return;
      }
      if ("scLocate" in d) {
        e.preventDefault(); e.stopPropagation();
        if (curId) { location.hash = `#/schools/${encodeURIComponent(d.scLocate)}`; return; }
        focusSchoolOnAtlas(d.scLocate, true); return;
      }
      if ("scUnfocus" in d) { S.focusId = ""; refreshListOnly(true, false); return; }
      if ("sf" in d) {
        S[d.sf] = S[d.sf] === d.sv ? "" : d.sv;
        if (d.sf === "district") S.focusId = "";
        S.n = PAGE;
        refreshListOnly(false, d.sf !== "district"); return;
      }
      if ("scOnlyp" in d) { S.onlyPapers = !S.onlyPapers; S.n = PAGE; refreshListOnly(false, true); return; }
      if ("scReset" in d) {
        Object.assign(S, { q: "", district: "", tier: "", nature: "", onlyPapers: false, focusId: "", mapScope: "all", n: PAGE });
        const inp = rootEl.querySelector("#scQ"); if (inp) inp.value = "";
        const clr = rootEl.querySelector("[data-sc-clearq]"); if (clr) clr.classList.add("hidden");
        refreshListOnly(false, false); return;
      }
      if ("scClearq" in d) {
        S.q = ""; S.n = PAGE;
        const inp = rootEl.querySelector("#scQ"); if (inp) { inp.value = ""; inp.focus(); }
        b.classList.add("hidden"); refreshListOnly(false, true); return;
      }
      if ("scMore" in d) {
        const y = window.scrollY; S.n += PAGE; refreshListOnly(true, true);
        window.scrollTo({ top: y, behavior: "instant" }); return;
      }
      if ("scRetry" in d) { render(rootEl, curId, ""); return; }
    });
  }

  async function render(el, subPath, queryStr) {
    rootEl = el;
    const rawSub = String(subPath || "").replace(/^\/+|\/+$/g, "");
    const isHS = rawSub === "hs" || rawSub.startsWith("hs/");
    const isPath = rawSub === "path";
    const isPolicy = rawSub === "policy";
    activeSub = isHS ? "hs" : (isPath ? "path" : (isPolicy ? "policy" : ""));
    curId = (!isHS && !isPath && !isPolicy) ? rawSub : "";
    bindEvents();
    if (!isHS && !isPath && !isPolicy && queryStr) {
      const p = new URLSearchParams(queryStr);
      if (p.has("d")) { S.district = p.get("d") || ""; S.focusId = ""; }
      if (p.has("q")) S.q = p.get("q") || "";
      if (p.has("t")) S.tier = p.get("t") || "";
      if (p.has("n")) S.nature = p.get("n") || "";
      S.n = PAGE;
    }
    if (!DATA) {
      el.innerHTML = `<div class="page-t"><div><h1>济南学府</h1><p>正在加载济南主八区学府档案与 3D 区域地图…</p></div></div><div class="x-load"><i></i></div>`;
      try {
        const raw = await D.schools();
        ingestData(raw);
      } catch (err) {
        el.innerHTML = `<div class="page-t"><h1>济南学府</h1></div><div class="empty"><h3>学府资料没有加载出来</h3><p>请检查网络连接后重试。</p><button type="button" class="btn btn-primary" data-sc-retry>重新加载</button></div>`;
        return;
      }
    }
    if (rootEl !== el) return;
    if (isHS && window.QCHighSchools) {
      const hsId = rawSub.startsWith("hs/") ? rawSub.slice(3) : "";
      return window.QCHighSchools.render(el, hsId ? "detail" : "list", hsId, queryStr);
    }
    if (isPath && window.QCHighSchools) {
      return window.QCHighSchools.render(el, "path", "", queryStr);
    }
    if (isPolicy && window.QCHighSchools) {
      return window.QCHighSchools.render(el, "policy", "", queryStr);
    }
    if (curId) renderDetail(el, curId);
    else renderList(el);
  }

  async function ensureJuniorLoaded() {
    if (DATA) return DATA;
    const raw = await D.schools();
    ingestData(raw);
    return DATA;
  }

  window.QCSchools = {
    render,
    _h: {
      ensureLoaded: ensureJuniorLoaded,
      setInactive: () => { activeSub = "ext"; },
      geo: () => GEO,
      computeViewBox,
      schoolPoint,
      mapSVGHTML,
      starsHTML,
      amapUrl,
      baiduMapUrl,
      coordBadge,
      safeUrl,
      juniorList: () => LIST.filter((x) => (x.stage || "junior") === "junior"),
      juniorById: (id) => BY_ID.get(id),
      juniorCount: () => LIST.filter((x) => (x.stage || "junior") === "junior").length,
      juniorCardHTML: cardHTML
    }
  };
})();
