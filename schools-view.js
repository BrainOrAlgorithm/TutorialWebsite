/**
 * 泉城题库 · 济南学府（初中学府全区全覆盖 · 3D 交互学府地图 · 高中学府二期预留）
 * 按需加载 data/schools.js（内含官方 12 区县精准地理矢量 + 全部初中学府档案），首页零增量开销。
 */
(function () {
  const D = window.QCData, E = window.QuanchengExamEngine, C = window.QCCore;
  const ADM = window.QCAdmission; // 怎么进这所初中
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
  // 只写能核实的行政事实，不写评价
  const DISTRICT_NOTE = {
    "高新区": "高新区是开发区，不是行政区，没有单独的边界；学校分布在历城区和历下区里，地图上只标出学校的位置。"
  };
  const DISTRICT_FALLBACK = { "起步区": ["天桥区", "济阳区", "济南市统考"], "南部山区": ["历城区", "济南市统考"] };

  const S = {
    stage: "junior", q: "", district: "", tier: "", nature: "", board: "", primary: "", onlyPapers: false,
    sort: "heat", n: PAGE, map3d: true, mapScope: "all", focusId: "", view: "list", cmp: []
  };
  const CMP_MAX = 3;
  const canBoard = (sc) => /寄宿/.test(sc.boarding || "");
  const hasPrimary = (sc) => /九年|十二年|十五年/.test(sc.system || "");
  let DATA = null, GEO = null, LIST = [], BY_ID = new Map(), PAPER_CACHE = new Map(), DIST_PAPERS = null;
  let bound = false, rootEl = null, curId = "", activeSub = "", hotId = "";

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
    if (acc === "exact") return '<span class="sc-acc is-exact">位置已核对</span>';
    if (acc === "area") return '<span class="sc-acc is-area">大概位置</span>';
    return '<span class="sc-acc">只知道在哪个区</span>';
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
      ...(sc.tags || []), ...(sc.honors || []), sc.summary, sc.boarding, hasPrimary(sc) ? "有小学部" : "只有初中"
    ].filter(Boolean).join(" ").toLowerCase();
  }

  function ingestData(raw) {
    DATA = raw || { schools: [] };
    GEO = DATA.geo || null;
    LIST = (DATA.schools || []).map((x) => {
      const o = Object.assign({}, x);
      o._hay = `${buildSearchHay(o)} ${ADM.hayOf(o.id)}`.toLowerCase();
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
    if (skip !== "board" && S.board && canBoard(sc) !== (S.board === "yes")) return false;
    if (skip !== "primary" && S.primary && hasPrimary(sc) !== (S.primary === "yes")) return false;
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

  // ==================== 学府地图 ====================
  // 画法：svg 的坐标就是屏幕像素，区县图形单独缩放。所以不管放大多少，字和圆点的大小都不变，手机上也看得清。
  const isZone = (name) => Boolean(GEO && (GEO.zones || []).some((z) => z.name === name));

  function unionBox(bs) {
    const x0 = Math.min(...bs.map((b) => b[0])), y0 = Math.min(...bs.map((b) => b[1]));
    return [x0, y0, Math.max(...bs.map((b) => b[0] + b[2])) - x0, Math.max(...bs.map((b) => b[1] + b[3])) - y0];
  }

  // 这次要看清楚的范围（地图单位）
  function mapBounds(o) {
    if (o.mini && o.focus) {
      const p = schoolPoint(o.focus), r = 44;
      if (p) return [p.x - r * 1.5, p.y - r, r * 3, r * 2];
    }
    if (o.district) {
      const d = GEO.districts.find((x) => x.name === o.district);
      if (d) return d.bbox;
      const ps = o.pool.filter((x) => x.district === o.district).map(schoolPoint).filter(Boolean);
      if (ps.length) return unionBox(ps.map((p) => [p.x - 9, p.y - 9, 18, 18]));
    }
    if (o.scope === "urban" && GEO.urbanBox) return GEO.urbanBox;
    return unionBox(GEO.districts.map((d) => d.bbox));
  }

  // 圆点太近时轻轻推开，保证每一个都点得到
  function spreadDots(dots, gap) {
    for (let t = 0; t < 40; t++) {
      let moved = false;
      for (let i = 0; i < dots.length; i++) for (let j = i + 1; j < dots.length; j++) {
        const a = dots[i], b = dots[j];
        let dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
        if (d >= gap) continue;
        if (d < 0.01) { dx = Math.cos(i * 2.4 + j); dy = Math.sin(i * 2.4 + j); d = 1; }
        const m = (gap - Math.min(d, gap)) / 2 + 0.05;
        a.x -= dx / d * m; a.y -= dy / d * m; b.x += dx / d * m; b.y += dy / d * m;
        moved = true;
      }
      if (!moved) break;
    }
  }

  const textW = (t, fs) => [...String(t)].reduce((n, c) => n + (c.charCodeAt(0) > 255 ? 1 : 0.58), 0) * fs;

  // 一个点（地图单位）在不在某个区里面
  let probe = null;
  function inShape(d, x, y) {
    if (!probe) probe = document.createElement("canvas").getContext("2d");
    if (!d._p) d._p = new Path2D(d.d);
    return probe.isPointInPath(d._p, x, y);
  }

  // o: { pool, match, counts, district, focus, scope, map3d, mini, distAttr, pinAttr, unit }
  function paintMap(box, o) {
    if (!box || !GEO) return;
    const W = box.clientWidth, H = box.clientHeight;
    if (!W || !H) return;
    const small = W < 460, sy = o.map3d ? 0.86 : 1, depth = o.map3d ? (o.mini ? 6 : small ? 7 : 10) : 0;
    const distAttr = o.distAttr || "data-map-dist", pinAttr = o.pinAttr || "data-map-pin";
    const active = o.mini ? (o.focus ? o.focus.district : "") : (o.district || "");
    const zoomed = Boolean(o.mini || o.district || o.scope === "urban");
    const b = mapBounds(o), pad = zoomed ? 30 : 14;
    const k = Math.min((W - pad * 2) / b[2], (H - pad * 2 - depth) / (b[3] * sy));
    const tx = W / 2 - (b[0] + b[2] / 2) * k, ty = (H - depth) / 2 - (b[1] + b[3] / 2) * k * sy;
    const X = (x) => x * k + tx, Y = (y) => y * k * sy + ty;
    const geo = `matrix(${k.toFixed(4)},0,0,${(k * sy).toFixed(4)},${tx.toFixed(2)},${ty.toFixed(2)})`;
    const inView = (x, y, m) => x > m && x < W - m && y > m && y < H - m;
    const zone = isZone(active);

    const path = (d, cls) => `<path class="${cls} d-${DIST_SLUG[d.name] || "lixia"}" d="${d.d}" vector-effect="non-scaling-stroke"/>`;
    const layer = (inner, dy, cls) => `<g class="${cls || ""}" transform="translate(0,${dy})"><g class="sm-geo" data-to="${geo}">${inner}</g></g>`;
    const cntOf = (n) => (o.counts || {})[n] || 0;
    const tops = GEO.districts.map((d) => {
      const dim = active && d.name !== active;
      const attrs = o.mini ? "" : ` ${distAttr}="${esc(d.name)}" tabindex="0" role="button" aria-label="${esc(d.name)}，${cntOf(d.name)} ${esc(o.unit || "所")}"`;
      return `<g class="sm-d${dim ? " is-dim" : ""}"${attrs}>${path(d, "sm-top")}</g>`;
    }).join("");
    const on = !zone && GEO.districts.find((d) => d.name === active);
    const lift = on && o.map3d ? 5 : 0;

    // 区名：全景时压在圆点上面；放大后垫在圆点下面，像水印
    const names = GEO.districts.concat(GEO.zones || []).map((d) => {
      const x = X(d.lx), z = isZone(d.name), isOn = d.name === active;
      const y = Y(d.ly) - (isOn ? lift : 0);
      const short = z ? d.name : d.name.replace(/[区县]$/, "");
      const at = o.mini ? "" : ` ${distAttr}="${esc(d.name)}"`;
      if (zoomed) return "";
      const fs = small ? 13 : 16, fs2 = small ? 11.5 : 12.5;
      if (z) {
        const t = `${short} ${cntOf(d.name)}`, w = textW(t, fs2) + 16, h = fs2 + 9;
        return `<g class="sm-zone d-gaoxin"${at} tabindex="0" role="button" aria-label="${esc(d.name)}，${cntOf(d.name)} ${esc(o.unit || "所")}"><rect x="${(x - w / 2).toFixed(1)}" y="${(y - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h}" rx="${h / 2}"/><text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${fs2}">${esc(t)}</text></g>`;
      }
      return `<g class="sm-name"${at}><text x="${x.toFixed(1)}" y="${(y - fs * 0.45).toFixed(1)}" font-size="${fs}"><tspan class="sm-nm">${esc(short)}</tspan><tspan class="sm-ct" x="${x.toFixed(1)}" dy="${(fs * 1.12).toFixed(1)}" font-size="${fs2}">${cntOf(d.name)} 所</tspan></text></g>`;
    }).join("");

    // 圆点
    const match = o.match || (() => true);
    let list = o.mini ? [o.focus] : o.pool.filter((x) => !o.district || x.district === o.district);
    if (!o.mini && !o.district && o.scope === "urban") list = list.filter((x) => URBAN_DISTRICTS.includes(x.district));
    const live = zoomed && !o.mini;
    const r = o.mini ? 6 : o.district ? (small ? 5 : 5.6) : zoomed ? (small ? 3.4 : 4.2) : (small ? 1.7 : 2.2);
    let dots = list.map((sc) => {
      const p = schoolPoint(sc);
      return p && { sc, x: X(p.x), y: Y(p.y) - (sc.district === active ? lift : 0), ok: match(sc) };
    }).filter(Boolean);
    if (live) spreadDots(dots.filter((d) => d.ok), r * 2 + 2);
    dots = dots.filter((d) => inView(d.x, d.y, 2));
    dots.sort((a, c) => a.ok - c.ok);

    // 学校名字：放得下就直接写在点旁边，互相压住的先不写，指到或点到再出现
    const fsN = 12, taken = dots.filter((d) => d.ok).map((d) => [d.x - r - 1, d.y - r - 1, d.x + r + 1, d.y + r + 1]);
    const hit = (q) => q[0] < 16 || q[1] < 14 || q[2] > W - 16 || q[3] > H - 14 || taken.some((t) => q[0] < t[2] && q[2] > t[0] && q[1] < t[3] && q[3] > t[1]);
    if (live) dots.filter((d) => d.ok).sort((a, c) => (c.sc.heat || 0) - (a.sc.heat || 0)).forEach((d) => {
      const w = textW(d.sc.shortName || d.sc.name, fsN), g = r + 4;
      const c = [[g, 0, "start"], [-g, 0, "end"], [0, -g - 5, "middle"], [0, g + 6, "middle"]].map(([dx, dy, a]) => {
        const x0 = a === "start" ? d.x + dx : a === "end" ? d.x + dx - w : d.x - w / 2;
        return { dx, dy, a, q: [x0 - 1, d.y + dy - fsN / 2 - 1, x0 + w + 1, d.y + dy + fsN / 2 + 1] };
      });
      const inBox = (q) => q[0] >= 4 && q[2] <= W - 4 && q[1] >= 4 && q[3] <= H - 4;
      const f = o.district ? c.find((z) => !hit(z.q)) : null;
      d.lab = f || c.find((z) => inBox(z.q)) || c[0];
      d.show = Boolean(f);
      if (f) taken.push(f.q);
    });
    // 放大后的区名像水印：在这个区露出来的地方找一块空地写，不压圆点，也不压校名
    const marks = !zoomed ? "" : GEO.districts.concat(GEO.zones || []).map((d) => {
      const isOn = d.name === active;
      if (isOn && !o.mini) return "";
      const z = isZone(d.name), t = z ? d.name : d.name.replace(/[区县]$/, ""), fs = o.mini ? 13 : small ? 15 : 18;
      const w = textW(t, fs) + fs * 0.3, ax = X(d.lx), ay = Y(d.ly) - (isOn ? lift : 0);
      const free = (x, y) => {
        const q = [x - w / 2 - 4, y - fs * 0.7, x + w / 2 + 4, y + fs * 0.7];
        if (q[0] < 26 || q[1] < 24 || q[2] > W - 26 || q[3] > H - 24) return false;
        if (taken.some((b) => q[0] < b[2] && q[2] > b[0] && q[1] < b[3] && q[3] > b[1])) return false;
        return z || [[q[0], q[1]], [q[2], q[1]], [q[0], q[3]], [q[2], q[3]], [x, y]].every(([a, c]) => inShape(d, (a - tx) / k, (c - ty) / (k * sy)));
      };
      if (o.mini && o.focus) {
        const f = dots[0];
        if (f) taken.push([f.x - 60, f.y - 42, f.x + 60, f.y + 42]);
      }
      let best = free(ax, ay) ? [ax, ay] : null;
      if (!best) {
        let bd = z ? 60 : Infinity;
        for (let y = 34; y < H - 24; y += 14) for (let x = 40; x < W - 30; x += 18) {
          const dd = Math.hypot(x - ax, y - ay);
          if (dd < bd && free(x, y)) { bd = dd; best = [x, y]; }
        }
      }
      if (!best && !o.district && !o.mini && !z) {
        // 主城六区那张图圆点太密：找压住圆点最少的地方，字小一点
        let least = Infinity;
        for (let y = 34; y < H - 24; y += 10) for (let x = 30; x < W - 30; x += 10) {
          if (![[x - 16, y - 8], [x + 16, y - 8], [x - 16, y + 8], [x + 16, y + 8]].every(([a, c]) => inShape(d, (a - tx) / k, (c - ty) / (k * sy)))) continue;
          const n = taken.filter((b) => x - 16 < b[2] && x + 16 > b[0] && y - 8 < b[3] && y + 8 > b[1]).length + Math.hypot(x - ax, y - ay) / 1000;
          if (n < least) { least = n; best = [x, y, 14]; }
        }
      }
      if (!best) return "";
      taken.push([best[0] - w / 2, best[1] - fs / 2, best[0] + w / 2, best[1] + fs / 2]);
      return `<text class="sm-wm d-${DIST_SLUG[d.name]}${active && !isOn ? " is-dim" : ""}"${o.mini ? "" : ` ${distAttr}="${esc(d.name)}"`} x="${best[0].toFixed(1)}" y="${best[1].toFixed(1)}" font-size="${best[2] || fs}">${esc(t)}</text>`;
    }).join("");

    const dotHTML = dots.map((d) => {
      const sc = d.sc, area = sc.coordAccuracy !== "exact", focus = o.focus && o.focus.id === sc.id;
      const nm = esc(sc.shortName || sc.name);
      if (focus) {
        const fs = 13, w = textW(sc.shortName || sc.name, fs) + 18, up = d.y > 52;
        const cx = Math.max(w / 2 + 4, Math.min(W - w / 2 - 4, d.x)), cy = up ? d.y - 27 : d.y + 27;
        return `<g class="sm-dot is-focus" ${pinAttr}="${esc(sc.id)}"><circle class="sm-pulse" cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="13"/><circle class="sm-c" cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="6.5"/><rect x="${(cx - w / 2).toFixed(1)}" y="${(cy - 12).toFixed(1)}" width="${w.toFixed(1)}" height="24" rx="7"/><text class="sm-call" x="${cx.toFixed(1)}" y="${cy.toFixed(1)}" font-size="${fs}">${nm}</text></g>`;
      }
      const c = `<circle class="sm-c" cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="${r}"/>`;
      if (!live || !d.ok) return `<g class="sm-dot is-still${area ? " is-area" : ""}${d.ok ? "" : " is-out"}" data-id="${esc(sc.id)}">${c}</g>`;
      const l = d.lab;
      return `<g class="sm-dot${area ? " is-area" : ""}${d.show ? " is-named" : ""}" ${pinAttr}="${esc(sc.id)}" tabindex="0" role="button" aria-label="${esc(sc.name)}${area ? "（大概位置）" : ""}">
        <circle class="sm-hit" cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="${Math.max(r + 3, 9)}"/>${c}
        <text class="sm-lb" x="${(d.x + l.dx).toFixed(1)}" y="${(d.y + l.dy).toFixed(1)}" text-anchor="${l.a}" font-size="${fsN}">${nm}</text></g>`;
    });
    if (o.focus) dotHTML.sort((a, c) => a.includes("is-focus") - c.includes("is-focus"));

    const river = GEO.river ? `<path class="sm-river" d="${GEO.river}" vector-effect="non-scaling-stroke"/>` : "";
    const rx = X(470), ry = Y(128);
    box.innerHTML = `<svg class="sm${zoomed ? " is-zoom" : ""}${o.map3d ? " is-3d" : ""}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="group" aria-label="${esc(o.label || "济南学校分布地图")}">
      ${o.map3d ? layer(GEO.districts.map((d) => path(d, "sm-shade")).join(""), depth + 4, "sm-shades") + layer(GEO.districts.map((d) => path(d, "sm-side")).join(""), depth) : ""}
      ${layer(tops, 0)}
      ${layer(river, 0, "sm-rivers")}
      ${on && !o.mini ? `${o.map3d ? layer(path(on, "sm-side"), 2) : ""}${layer(`<g class="sm-d is-on" ${distAttr}="${esc(on.name)}">${path(on, "sm-top")}</g>`, -lift)}` : ""}
      ${inView(rx, ry, 20) && !o.mini ? `<text class="sm-rv" x="${(rx + 8).toFixed(1)}" y="${(ry - 6).toFixed(1)}" font-size="${small ? 11 : 12}">黄河</text>` : ""}
      ${zoomed ? `<g class="sm-fade">${marks}${dotHTML.join("")}</g>` : `<g class="sm-fade">${dotHTML.join("")}${names}</g>`}
    </svg>`;
    // 从上一次的范围平滑放大过来
    const gs = box.querySelectorAll(".sm-geo"), from = box._geo;
    const still = !from || from === geo || box._w !== W || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    gs.forEach((g) => { g.style.transform = still ? geo : from; });
    if (!still) {
      box.firstElementChild.classList.add("is-moving");
      void box.offsetWidth;
      gs.forEach((g) => { g.style.transition = "transform .42s cubic-bezier(.22,.68,.28,1)"; g.style.transform = geo; });
    }
    box._geo = geo; box._w = W;
  }

  // 地图所在的格子大小变了就重画
  const MAPS = new Map();
  function mountMap(box, opts) {
    if (!box) return;
    MAPS.forEach((_, b) => { if (!b.isConnected) { if (RO) RO.unobserve(b); MAPS.delete(b); } });
    MAPS.set(box, opts);
    if (RO) RO.observe(box);
    paintMap(box, opts());
  }
  const RO = window.ResizeObserver ? new ResizeObserver((es) => es.forEach((e) => {
    const f = MAPS.get(e.target);
    if (f && e.target.isConnected && (e.target._w !== e.target.clientWidth)) paintMap(e.target, f());
  })) : null;

  // 选了区就看这个区；从卡片上点了某所学校，就看它所在的区（列表不跟着变）
  const mapDist = () => S.district || (S.focusId && BY_ID.get(S.focusId) ? BY_ID.get(S.focusId).district : "");

  function mapOpts() {
    const pool = stagePool(), counts = {};
    pool.forEach((x) => { if (pass(x, "district")) counts[x.district] = (counts[x.district] || 0) + 1; });
    return {
      pool, counts, match: (x) => pass(x, "district"), district: mapDist(), scope: S.mapScope, map3d: S.map3d,
      focus: S.focusId ? BY_ID.get(S.focusId) : null, unit: "所初中", label: "济南八个区的初中分布地图"
    };
  }

  function atlasInfoHTML() {
    const sc = S.focusId ? BY_ID.get(S.focusId) : null;
    if (sc) {
      return `<div class="sc-mi is-school">
        <div class="sc-mi-h"><h3><a href="#/schools/${esc(sc.id)}">${esc(sc.name)}</a></h3><button type="button" class="sc-spot-x" data-sc-unfocus aria-label="取消选中这所学校">${E.ICO.x}</button></div>
        <p>${[sc.nature, sc.system, sc.boarding].filter(Boolean).map(esc).join(" · ")}</p>
        <p class="sc-mi-ad">${coordBadge(sc.coordAccuracy)}<span>${esc(sc.address || sc.district)}</span></p>
        ${sc.placeNote ? `<p>${esc(sc.placeNote)}</p>` : ""}
        <div class="sc-spot-acts">
          <a class="btn btn-primary btn-sm" href="#/schools/${esc(sc.id)}">看学校档案</a>
          <a class="btn btn-sm" href="${esc(amapUrl(sc))}" target="_blank" rel="noopener noreferrer">高德地图 ↗</a>
          <a class="btn btn-sm" href="${esc(baiduMapUrl(sc))}" target="_blank" rel="noopener noreferrer">百度地图 ↗</a>
        </div>
      </div>`;
    }
    if (S.district) {
      const l = stagePool().filter((x) => x.district === S.district), dp = districtPapersOf(S.district);
      const n = (f) => l.filter(f).length;
      return `<div class="sc-mi">
        <div class="sc-mi-n">
          <span><b>${n((x) => x.nature === "公办")}</b>公办</span><span><b>${n((x) => x.nature === "民办")}</b>民办</span>
          <span><b>${n(canBoard)}</b>能寄宿</span><span><b>${n(hasPrimary)}</b>有小学部</span>
        </div>
        ${DISTRICT_NOTE[S.district] ? `<p>${esc(DISTRICT_NOTE[S.district])}</p>` : ""}
        <div class="sc-spot-acts"><a class="btn btn-sm" href="#/?d=${encodeURIComponent(dp.queryDist)}">做${esc(dp.label)}真题（${dp.papers.length} 套）</a></div>
      </div>`;
    }
    return `<div class="sc-mi"><p>${S.mapScope === "urban" ? "点一个圆点，看是哪所学校；点一个区，放大看这个区的全部学校。" : "点一个区，地图放大，列表也只留这个区的学校。"}</p></div>`;
  }

  function atlasPanelHTML() {
    if (!GEO) return "";
    const seg = (on, attr, t) => `<button type="button" class="${on ? "on" : ""}" aria-pressed="${on}" ${attr}>${t}</button>`;
    return `<aside class="sc-side" id="scAtlas" aria-label="济南初中地图"><div class="panel sc-mp">
      <div class="sc-mp-bar">
        ${mapDist()
    ? `<button type="button" class="sc-mp-back" data-map-scope="all">← 八个区</button><b>${esc(mapDist())}</b>`
    : `<div class="sc-view-seg" role="group" aria-label="地图范围">${seg(S.mapScope === "all", 'data-map-scope="all"', "八个区")}${seg(S.mapScope === "urban", 'data-map-scope="urban"', "主城六区")}</div>`}
        <div class="sc-view-seg" role="group" aria-label="地图样式">${seg(S.map3d, 'data-map-3d="1"', "立体")}${seg(!S.map3d, 'data-map-3d="0"', "平面")}</div>
      </div>
      <div class="sc-mp-box" id="scMapBox"></div>
      <div class="sc-mp-key"><span><i class="k-ok"></i>位置已核对</span><span><i class="k-area"></i>大概位置</span></div>
      <div id="scMapInfo">${atlasInfoHTML()}</div>
    </div></aside>`;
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
      <p>本栏目资料整理自济南市及各区县教体局公开学校名录、济南市教育招生考试院公开招生政策与学校公开简介，地图按区县行政区划绘制，力求严谨准确；没有核对到确切位置的学校，地图上用空心圆点标出大概位置。依据国家义务教育阶段相关规定，公办初中不对外公布官方“升学率百分比”，本站坚持不杜撰未经核实的数据；“综合关注度”综合反映公开检索热度、办学历史积淀、教育集团背景与家长社区关注度，<b>不代表教育主管部门官方排名或办学优劣评定</b>。每所学校各有办学特色与育人优势，择校与备考请结合当年官方划片公告与孩子个性特点综合考量。</p>
    </aside>`;
  }

  const ICO_PIN = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>';

  // plain：放在档案页、高中页里时，不带“地图”“对比”两个按钮
  function cardHTML(sc, plain) {
    const sp = schoolPapersOf(sc);
    const showShort = sc.shortName && sc.shortName !== sc.name && !sc.name.endsWith(sc.shortName);
    const isFocused = !plain && S.focusId === sc.id, inCmp = S.cmp.includes(sc.id);
    const meta = [sc.district, sc.nature, sc.system, sc.boarding].filter(Boolean);
    return `<article class="sc-card${isFocused ? " is-focused" : ""}" data-sc-card="${esc(sc.id)}">
      <div class="sc-card-top">
        <h3><a href="#/schools/${esc(sc.id)}">${esc(sc.name)}</a>${showShort ? `<small>${esc(sc.shortName)}</small>` : ""}</h3>
        <span class="sc-tier ${TIER_CLS[sc.tier] || "t5"}">${esc(sc.tier || "区域骨干")}</span>
      </div>
      <div class="sc-meta">${meta.map((m) => `<span>${esc(m)}</span>`).join("")}</div>
      ${sc.summary ? `<p class="sc-sum">${esc(sc.summary)}</p>` : ""}
      ${ADM.shortOf(sc.id) ? `<p class="sc-way"><b>怎么进</b>${esc(ADM.shortOf(sc.id))}</p>` : ""}
      <div class="sc-card-f">
        <span class="sc-hot" title="家长关注度，不是官方排名">关注度 <b>${esc(sc.heat || 70)}</b></span>
        ${sp.length ? `<span class="sc-pbadge is-school">本校真题 ${sp.length} 套</span>` : ""}
        ${plain ? "" : `<span class="sc-card-b">
          ${GEO ? `<button type="button" class="sc-loc-btn${isFocused ? " on" : ""}" data-sc-locate="${esc(sc.id)}" aria-label="在地图上看${esc(sc.shortName || sc.name)}">${ICO_PIN}地图</button>` : ""}
          <button type="button" class="sc-loc-btn${inCmp ? " on" : ""}" data-sc-cmp="${esc(sc.id)}" aria-pressed="${inCmp}">${inCmp ? "已选" : "对比"}</button>
        </span>`}
      </div>
    </article>`;
  }

  function filtersHTML() {
    const pool = stagePool();
    const has = { nature: (x, v) => x.nature === v, tier: (x, v) => x.tier === v, district: (x, v) => x.district === v, board: (x, v) => canBoard(x) === (v === "yes"), primary: (x, v) => hasPrimary(x) === (v === "yes") };
    const cnt = (k, v) => pool.filter((x) => pass(x, k) && has[k](x, v)).length;
    const btn = (k, v, label) => {
      const n = v ? cnt(k, v) : 0;
      return `<button type="button" class="${S[k] === v ? "on" : !v || n ? "" : "none"}" data-sf="${k}" data-sv="${esc(v)}" aria-pressed="${S[k] === v}">${esc(label)}${v ? ` <i>${n}</i>` : ""}</button>`;
    };
    const papers = pool.filter((x) => pass(x, "onlyPapers") && schoolPapersOf(x).length > 0).length;
    return `<div class="filters sc-filters" id="scFilters">
      <div class="frow"><span>区县</span><div class="fopts" role="group" aria-label="按区县筛选">
        ${btn("district", "", "全部")}${DISTRICTS.filter((d) => pool.some((x) => x.district === d)).map((d) => btn("district", d, d)).join("")}
      </div></div>
      <div class="frow"><span>条件</span><div class="fopts" role="group" aria-label="按学校条件筛选，可以同时选几个">
        ${btn("nature", "公办", "公办")}${btn("nature", "民办", "民办")}<em></em>${btn("board", "yes", "能寄宿")}${btn("board", "no", "只走读")}<em></em>${btn("primary", "yes", "有小学部")}${btn("primary", "no", "只有初中")}<em></em>
        <button type="button" class="${S.onlyPapers ? "on" : ""}" data-sc-onlyp aria-pressed="${S.onlyPapers}">有本校真题 <i>${papers}</i></button>
      </div></div>
      <div class="frow"><span>梯度</span><div class="fopts" role="group" aria-label="按梯度筛选">
        ${btn("tier", "", "全部")}${TIERS.map((t) => btn("tier", t, t)).join("")}
      </div></div>
    </div>`;
  }

  function listBodyHTML() {
    const list = filtered();
    const any = S.q.trim() || S.district || S.tier || S.nature || S.board || S.primary || S.onlyPapers;
    if (!list.length) {
      return `<div class="lhead"><span>没有符合条件的学校</span></div>
        <div class="empty"><h3>没有找到匹配的学校</h3><p>可以少选几个条件，或者换学校简称、区县、教育集团再搜。</p><button type="button" class="btn btn-primary" data-sc-reset>清空条件</button></div>`;
    }
    const shown = list.slice(0, S.n);
    let body = "";
    if (S.sort === "district" && !S.district) {
      const groups = [];
      shown.forEach((sc) => {
        if (!groups.length || groups[groups.length - 1].d !== sc.district) groups.push({ d: sc.district, l: [] });
        groups[groups.length - 1].l.push(sc);
      });
      body = groups.map((g) => `<div class="sc-group"><h2 class="month">${esc(g.d)} · ${list.filter((x) => x.district === g.d).length} 所</h2><div class="sc-grid">${g.l.map((x) => cardHTML(x)).join("")}</div></div>`).join("");
    } else {
      body = `<div class="sc-grid">${shown.map((x) => cardHTML(x)).join("")}</div>`;
    }
    const opt = (v, t) => `<option value="${v}"${S.sort === v ? " selected" : ""}>${t}</option>`;
    return `<div class="lhead">
        <span>共 <b>${list.length}</b> 所${any ? '<button type="button" class="btn-link" data-sc-reset>清空条件</button>' : ""}</span>
        <div class="sc-view-seg sc-vt" role="group" aria-label="列表或地图"><button type="button" class="${S.view === "list" ? "on" : ""}" data-sc-view="list">列表</button><button type="button" class="${S.view === "map" ? "on" : ""}" data-sc-view="map">地图</button></div>
        <select data-sc-sort aria-label="排序方式">${opt("heat", "关注度从高到低")}${opt("tier", "按梯度")}${opt("papers", "本校真题最多")}${opt("district", "按区县分组")}</select>
      </div>
      ${body}
      ${list.length > S.n ? `<div class="more"><button type="button" class="btn btn-lg" data-sc-more>再看 ${Math.min(PAGE, list.length - S.n)} 所（还剩 ${list.length - S.n} 所）</button></div>` : ""}`;
  }

  // ==================== 学校对比 ====================
  function cmpBarHTML() {
    if (!S.cmp.length) return "";
    return `<div class="sc-cmpbar" role="region" aria-label="已选的对比学校">
      <span class="sc-cmp-l">${S.cmp.map((id) => { const x = BY_ID.get(id); return `<button type="button" data-sc-cmp="${esc(id)}" aria-label="从对比里去掉${esc(x.shortName || x.name)}">${esc(x.shortName || x.name)}<i>×</i></button>`; }).join("")}</span>
      <button type="button" class="btn btn-primary btn-sm" data-sc-cmpgo ${S.cmp.length < 2 ? "disabled" : ""}>${S.cmp.length < 2 ? "再选一所" : `对比 ${S.cmp.length} 所`}</button>
    </div>`;
  }

  function cmpTableHTML() {
    const l = S.cmp.map((id) => BY_ID.get(id)).filter(Boolean);
    const rows = [
      ["区县", (x) => x.district], ["公办民办", (x) => x.nature], ["学制", (x) => x.system],
      ["小学部", (x) => (hasPrimary(x) ? "有" : "没有")], ["寄宿", (x) => x.boarding], ["教育集团", (x) => x.group],
      ["建校", (x) => x.founded], ["地址", (x) => x.address], ["怎么进", (x) => ADM.lineOf(x.id)],
      ["本校真题", (x) => { const n = schoolPapersOf(x).length; return n ? `${n} 套` : "暂无"; }], ["关注度", (x) => x.heat]
    ];
    return `<table class="sc-cmpt"><thead><tr><th scope="col"><span class="sr-only">项目</span></th>${l.map((x) => `<th scope="col"><a href="#/schools/${esc(x.id)}">${esc(x.shortName || x.name)}</a></th>`).join("")}</tr></thead>
      <tbody>${rows.map(([k, f]) => {
    const v = l.map((x) => String(f(x) || "未查到"));
    const diff = new Set(v).size > 1 && !["地址", "怎么进"].includes(k);
    return `<tr${diff ? ' class="is-diff"' : ""}><th scope="row">${k}</th>${v.map((t) => `<td>${esc(t)}</td>`).join("")}</tr>`;
  }).join("")}</tbody></table>`;
  }

  function toggleCmp(id) {
    if (S.cmp.includes(id)) S.cmp = S.cmp.filter((x) => x !== id);
    else {
      if (S.cmp.length >= CMP_MAX) S.cmp.shift();
      S.cmp.push(id);
    }
    rootEl.querySelector("#scCmp").innerHTML = cmpBarHTML();
    rootEl.querySelectorAll(".sc-card [data-sc-cmp]").forEach((b) => {
      const on = S.cmp.includes(b.dataset.scCmp);
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); b.textContent = on ? "已选" : "对比";
    });
  }

  function openCompare() {
    const d = document.createElement("dialog");
    d.className = "sc-cmpd";
    d.setAttribute("aria-label", "学校对比");
    d.innerHTML = `<div class="sc-cmpd-h"><h2>学校对比</h2><span>底色不同的行，是几所学校不一样的地方</span><button type="button" class="sc-spot-x" aria-label="关闭">${E.ICO.x}</button></div><div class="sc-cmpd-b">${cmpTableHTML()}</div>`;
    document.body.appendChild(d);
    const close = () => { window.removeEventListener("hashchange", close); if (d.open) d.close(); d.remove(); };
    d.addEventListener("click", (e) => { if (e.target === d || e.target.closest(".sc-spot-x")) close(); });
    d.addEventListener("close", close);
    window.addEventListener("hashchange", close);
    d.showModal();
  }

  function renderList(el) {
    const all = LIST.filter((x) => (x.stage || "junior") === "junior");
    const pub = all.filter((x) => x.nature === "公办").length;
    const ids = new Set();
    all.forEach((x) => schoolPapersOf(x).forEach((p) => ids.add(p.id)));
    const tabs = window.QCHighSchools ? window.QCHighSchools.topTabsHTML("junior") : "";
    el.innerHTML = `<div class="page-t sc-page-t">
        <div>
          <h1>济南初中学府</h1>
          <p>八个区共 <b>${all.length}</b> 所初中：公办 <b>${pub}</b> 所，民办 <b>${all.length - pub}</b> 所；能直接找到本校真题 <b>${ids.size}</b> 套。</p>
        </div>
        ${tabs}
      </div>
      <div class="sc-split" id="scSplit" data-view="${S.view}">
        <div class="sc-main">
      <div class="search sc-search">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
        <input type="search" id="scQ" value="${esc(S.q)}" placeholder="搜校名、小学、小区、路名，如：燕山 / 经十一路小学 / 领秀城" autocomplete="off" enterkeyhint="search" aria-label="搜索济南学校" />
        <button type="button" class="x-ic ${S.q ? "" : "hidden"}" data-sc-clearq aria-label="清空搜索">${E.ICO.x}</button>
      </div>
      ${filtersHTML()}
        <div id="scList">${listBodyHTML()}</div>
        </div>
        ${atlasPanelHTML()}
      </div>
      <div id="scCmp">${cmpBarHTML()}</div>
      ${disclaimerHTML()}`;
    mountMap(el.querySelector("#scMapBox"), mapOpts);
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

  const miniOpts = (sc) => ({ pool: [], focus: sc, mini: true, map3d: S.map3d, label: `${sc.name}的位置` });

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
      ["所在位置", `${sc.district}${sc.subArea ? ` · ${sc.subArea}` : ""}`],
      ["公办民办", sc.nature || "公办"],
      ["学制", `${sc.system || "初级中学"}${hasPrimary(sc) ? "（有小学部）" : ""}`],
      sc.boarding ? ["走读寄宿", sc.boarding] : null,
      sc.founded ? ["建校时间", sc.founded] : null,
      sc.group ? ["教育集团", sc.group] : null,
      (sc.campuses && sc.campuses.length > 1) ? ["校区", sc.campuses.join("、")] : null,
      sc.wechat ? ["公众号", sc.wechat] : null,
      url ? ["学校网站", `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(url.replace(/^https?:\/\//, "").replace(/\/$/, ""))} ↗</a>`, true] : null
    ].filter(Boolean);
    const more = [
      sc.features ? ["办学特色", `<p>${esc(sc.features)}</p>`] : null,
      (sc.honors && sc.honors.length) ? ["学校荣誉", `<div class="sc-honors">${sc.honors.map((h) => `<span>${esc(h)}</span>`).join("")}</div>`] : null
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
            ${(sc.aliases && sc.aliases.length) || (sc.shortName && sc.shortName !== sc.name) ? `<p class="sc-hero-alias">也叫：${esc([...new Set([sc.shortName, ...(sc.aliases || [])].filter((x) => x && x !== sc.name))].join("、"))}</p>` : ""}
            ${sc.summary ? `<p class="sc-hero-sum">${esc(sc.summary)}</p>` : ""}
            <div class="sc-hero-heat">
              <div class="sc-heat-row"><span class="sc-heat-val">家长关注度 <b>${esc(sc.heat || 70)}</b> / 100</span><small>不是官方排名</small></div>
              <div class="sc-heat-bar is-lg"><i style="width:${Math.max(0, Math.min(100, Number(sc.heat) || 70))}%"></i></div>
            </div>
            <div class="sc-hero-acts">
              ${sp.length ? `<a class="btn btn-primary" href="${qLinkSchool}">刷本校真题（${sp.length} 套）</a>` : ""}
              <a class="btn ${sp.length ? "" : "btn-primary"}" href="${qLinkDist}">刷${esc(dp.label)}真题（${dp.papers.length} 套）</a>
            </div>
          </div>
          ${GEO ? `<div class="sc-hero-map">
            <div class="sc-hero-map-bar">
              <span>${coordBadge(sc.coordAccuracy)}</span>
              <div class="sc-view-seg" role="group" aria-label="视角切换">
                <button type="button" class="${S.map3d ? "on" : ""}" data-map-3d="1">立体</button>
                <button type="button" class="${!S.map3d ? "on" : ""}" data-map-3d="0">平面</button>
              </div>
            </div>
            <div class="sc-mini-box" id="scMiniMap"></div>
            <div class="sc-hero-map-f">
              <p>${esc(sc.address || `济南市${sc.district}${sc.subArea ? ` · ${sc.subArea}` : ""}`)}</p>
              ${sc.placeNote ? `<p class="sc-hero-note">${esc(sc.placeNote)}</p>` : ""}
              <div class="sc-hero-map-links">
                <a class="btn btn-sm" href="${esc(amapUrl(sc))}" target="_blank" rel="noopener noreferrer">高德地图 ↗</a>
                <a class="btn btn-sm" href="${esc(baiduMapUrl(sc))}" target="_blank" rel="noopener noreferrer">百度地图 ↗</a>
              </div>
            </div>
          </div>` : ""}
        </div>
      </section>

      ${ADM.sectionHTML(sc)}
      <section class="panel sc-sec sc-file">
        <h2>学校档案</h2>
        <dl class="sc-kv">${facts.map(([k, v, raw]) => `<div><dt>${esc(k)}</dt><dd>${raw ? v : esc(v)}</dd></div>`).join("")}</dl>
        ${more.map(([k, v]) => `<div class="sc-file-r"><h3>${k}</h3>${v}</div>`).join("")}
      </section>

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
        <div class="sc-sec-top"><h2 class="sec-h">${esc(sc.district)}的其他初中</h2><a class="btn-link" href="#/schools?d=${encodeURIComponent(sc.district)}">查看${esc(sc.district)}全部学校 →</a></div>
        <div class="sc-grid">${siblings.map((x) => cardHTML(x, true)).join("")}</div>
      </section>` : ""}

      ${disclaimerHTML()}`;
    document.title = `${sc.name} - 济南学府 - 泉城题库`;
    mountMap(el.querySelector("#scMiniMap"), () => miniOpts(sc));
    if (window.QCHighSchools) {
      window.QCHighSchools.ensureLoaded().then(() => {
        const box = el.querySelector("#scJuniorBridge");
        if (box && curId === sc.id) box.innerHTML = window.QCHighSchools.juniorBridgeCardHTML(sc);
      }).catch(() => {});
    }
  }

  // 只换地图上方的按钮和下方的说明，地图本身留着，这样放大缩小是连着动的
  function refreshAtlas() {
    if (!rootEl || curId) return;
    const old = rootEl.querySelector("#scAtlas");
    if (!old) return;
    const t = document.createElement("div");
    t.innerHTML = atlasPanelHTML();
    old.querySelector(".sc-mp-bar").replaceWith(t.querySelector(".sc-mp-bar"));
    old.querySelector("#scMapInfo").replaceWith(t.querySelector("#scMapInfo"));
    paintMap(old.querySelector("#scMapBox"), mapOpts());
  }

  function refreshListOnly(keepFilters) {
    if (!rootEl || curId) return;
    refreshAtlas();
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

  function setView(v) {
    S.view = v;
    const sp = rootEl && rootEl.querySelector("#scSplit");
    if (!sp) return;
    sp.dataset.view = v;
    sp.querySelectorAll("[data-sc-view]").forEach((b) => b.classList.toggle("on", b.dataset.scView === v));
    if (v === "map") paintMap(sp.querySelector("#scMapBox"), mapOpts());
  }

  function focusSchoolOnAtlas(id, fromCard) {
    if (!BY_ID.has(id)) return;
    S.focusId = id;
    const phone = fromCard && matchMedia("(max-width: 1080px)").matches;
    if (phone) setView("map");
    refreshAtlas();
    rootEl.querySelectorAll("[data-sc-card]").forEach((c) => {
      const on = c.dataset.scCard === id, b = c.querySelector("[data-sc-locate]");
      c.classList.toggle("is-focused", on);
      if (b) b.classList.toggle("on", on);
    });
    const a = phone && rootEl.querySelector("#scList");
    if (a) a.scrollIntoView({ block: "start" });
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
        t = setTimeout(() => refreshListOnly(false), 120);
      }
    });
    // 键盘也能用地图；鼠标停在学校卡片上，地图上的圆点跟着亮
    document.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target.closest && e.target.closest(".sm [role=button]")) {
        e.preventDefault();
        e.target.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      }
    });
    document.addEventListener("mouseover", (e) => {
      if (!rootEl || curId || !e.target.closest) return;
      const c = e.target.closest("[data-sc-card]"), id = c ? c.dataset.scCard : "";
      if (id === hotId) return;
      hotId = id;
      rootEl.querySelectorAll(".sm-dot.is-hot").forEach((x) => x.classList.remove("is-hot"));
      const dot = id && rootEl.querySelector(`#scMapBox [data-map-pin="${CSS.escape(id)}"], #scMapBox [data-id="${CSS.escape(id)}"]`);
      if (dot) { dot.classList.add("is-hot"); if (dot.nextSibling) dot.parentNode.appendChild(dot); }
    });
    document.addEventListener("change", (e) => {
      if (e.target && e.target.matches("[data-sc-sort]")) {
        S.sort = e.target.value; S.n = PAGE;
        refreshListOnly(true);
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
        S.focusId === pinEl.dataset.mapPin ? (S.focusId = "", refreshListOnly(true)) : focusSchoolOnAtlas(pinEl.dataset.mapPin, false);
        return;
      }
      const distEl = e.target.closest("[data-map-dist]");
      if (distEl && !curId) {
        const dName = distEl.dataset.mapDist;
        if (dName === mapDist() && !distEl.closest("button")) return;
        S.district = S.district === dName ? "" : dName;
        S.focusId = "";
        S.n = PAGE;
        refreshListOnly(false);
        return;
      }
      const b = e.target.closest("button");
      if (!b) return;
      const d = b.dataset;
      if ("scStage" in d) { S.stage = d.scStage; S.n = PAGE; renderList(rootEl); return; }
      if ("map3d" in d) {
        S.map3d = d.map3d === "1";
        if (curId) {
          rootEl.querySelectorAll("[data-map-3d]").forEach((x) => x.classList.toggle("on", (x.dataset.map3d === "1") === S.map3d));
          paintMap(rootEl.querySelector("#scMiniMap"), miniOpts(BY_ID.get(curId)));
        } else refreshAtlas();
        return;
      }
      if ("mapScope" in d) {
        S.district = ""; S.focusId = ""; S.mapScope = d.mapScope; S.n = PAGE;
        refreshListOnly(false); return;
      }
      if ("scLocate" in d) {
        e.preventDefault(); e.stopPropagation();
        if (curId) { location.hash = `#/schools/${encodeURIComponent(d.scLocate)}`; return; }
        focusSchoolOnAtlas(d.scLocate, true); return;
      }
      if ("scUnfocus" in d) { S.focusId = ""; refreshListOnly(true); return; }
      if ("sf" in d) {
        S[d.sf] = S[d.sf] === d.sv ? "" : d.sv;
        if (d.sf === "district") S.focusId = "";
        S.n = PAGE;
        refreshListOnly(false); return;
      }
      if ("scOnlyp" in d) { S.onlyPapers = !S.onlyPapers; S.n = PAGE; refreshListOnly(false); return; }
      if ("scReset" in d) {
        Object.assign(S, { q: "", district: "", tier: "", nature: "", board: "", primary: "", onlyPapers: false, focusId: "", mapScope: "all", n: PAGE });
        const inp = rootEl.querySelector("#scQ"); if (inp) inp.value = "";
        const clr = rootEl.querySelector("[data-sc-clearq]"); if (clr) clr.classList.add("hidden");
        refreshListOnly(false); return;
      }
      if ("scClearq" in d) {
        S.q = ""; S.n = PAGE;
        const inp = rootEl.querySelector("#scQ"); if (inp) { inp.value = ""; inp.focus(); }
        b.classList.add("hidden"); refreshListOnly(false); return;
      }
      if ("scMore" in d) {
        const y = window.scrollY; S.n += PAGE; refreshListOnly(true);
        window.scrollTo({ top: y, behavior: "instant" }); return;
      }
      if ("scView" in d) { setView(d.scView); return; }
      if ("scCmp" in d) { toggleCmp(d.scCmp); return; }
      if ("scCmpgo" in d) { openCompare(); return; }
      if ("scRetry" in d) { render(rootEl, curId, ""); return; }
    });
  }

  async function render(el, subPath, queryStr) {
    rootEl = el;
    const rawSub = String(subPath || "").replace(/^\/+|\/+$/g, "");
    const isHS = rawSub === "hs" || rawSub.startsWith("hs/");
    const isPath = rawSub === "path";
    const isPolicy = rawSub === "policy";
    const isWay = rawSub === "ruxue";
    activeSub = isHS ? "hs" : (isPath ? "path" : (isPolicy ? "policy" : (isWay ? "ruxue" : "")));
    curId = (!isHS && !isPath && !isPolicy && !isWay) ? rawSub : "";
    bindEvents();
    if (!activeSub && queryStr) {
      const p = new URLSearchParams(queryStr);
      if (p.has("d")) { S.district = p.get("d") || ""; S.focusId = ""; }
      if (p.has("q")) S.q = p.get("q") || "";
      if (p.has("t")) S.tier = p.get("t") || "";
      if (p.has("n")) S.nature = p.get("n") || "";
      if (p.has("b")) S.board = p.get("b") || "";
      S.n = PAGE;
    }
    if (!DATA) {
      el.innerHTML = `<div class="page-t"><div><h1>济南学府</h1><p>正在加载学校资料和地图…</p></div></div><div class="x-load"><i></i></div>`;
      try {
        const [raw] = await Promise.all([D.schools(), ADM.ensureLoaded().catch(() => null)]);
        ingestData(raw);
      } catch (err) {
        el.innerHTML = `<div class="page-t"><h1>济南学府</h1></div><div class="empty"><h3>学府资料没有加载出来</h3><p>请检查网络连接后重试。</p><button type="button" class="btn btn-primary" data-sc-retry>重新加载</button></div>`;
        return;
      }
    }
    if (rootEl !== el) return;
    if (isWay && ADM.ready()) return ADM.render(el, queryStr);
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
    const [raw] = await Promise.all([D.schools(), ADM.ensureLoaded().catch(() => null)]);
    ingestData(raw);
    return DATA;
  }

  window.QCSchools = {
    render,
    _h: {
      ensureLoaded: ensureJuniorLoaded,
      setInactive: () => { activeSub = "ext"; },
      geo: () => GEO,
      schoolPoint,
      mountMap,
      paintMap,
      starsHTML,
      amapUrl,
      baiduMapUrl,
      coordBadge,
      safeUrl,
      juniorList: () => LIST.filter((x) => (x.stage || "junior") === "junior"),
      juniorById: (id) => BY_ID.get(id),
      byId: (id) => BY_ID.get(id),
      juniorCount: () => LIST.filter((x) => (x.stage || "junior") === "junior").length,
      juniorCardHTML: (x) => cardHTML(x, true)
    }
  };
})();
