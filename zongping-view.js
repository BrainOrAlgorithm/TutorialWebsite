/**
 * 泉城题库 · 济南推荐生 / 2026 综合评价招生（免中考通道）独立频道 (#/zongping)
 * 1) 严格核自济南市教育局 2026 综合评价招生政策（原推荐生全面转型，12 校共 1,392 个免中考名额）
 * 2) 12 所试点高中 3D 精准地图定位、热度/梯队排名与逐校官方简章考法明细（笔试/面试/门槛/划线口径）
 * 3) 个人资格自查 + 12 校把握度评估 + 按剩余备考时间动态定制补救方案与全站 716 套真题直连
 */
(function () {
  const E = window.QuanchengExamEngine;
  const PAPERS = window.JINAN_PAPERS || [];
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const arr = (v) => (Array.isArray(v) ? v : []);

  const DIST_SLUG = {
    "历下区": "lixia", "市中区": "shizhong", "槐荫区": "huaiyin", "天桥区": "tianqiao",
    "历城区": "licheng", "高新区": "gaoxin", "章丘区": "zhangqiu", "长清区": "changqing"
  };
  const TIER_CLS = { "泉城领航": "t1", "区域名校": "t2", "口碑强校": "t3", "特色学府": "t4", "区域骨干": "t5" };

  // 12 所试点高中免中考梯队归类（按 2026 统招线与关注度客观划分）
  function zpTierOf(sc) {
    const y26 = sc.scores && typeof sc.scores.y2026 === "number" ? sc.scores.y2026 : 0;
    if (sc.id === "hs-jnfls" || y26 >= 575) return { key: "t1", label: "第一梯队 · 顶尖领航", cls: "t1" };
    if (y26 >= 558) return { key: "t2", label: "第二梯队 · 省市重高", cls: "t2" };
    return { key: "t3", label: "第三梯队 · 优质名校", cls: "t3" };
  }

  const S = {
    juniorId: "", juniorQuery: "",
    moral: "A", // A | B
    bioGeo: "bothA", // bothA | bioA_geoB | geoA_bioB | bothB | bioA_geoC | geoA_bioC | bothC
    score: 565,
    rank: "top5", // top2 | top5 | top10 | top15 | top30
    timeLeft: "3to5m", // 1y+ | 6to8m | 3to5m | 30d
    strength: "stem", // stem | hum | lang | balanced
    targetId: "",
    tierFilter: "",
    districtFilter: "",
    map3d: true,
    mapScope: "all",
    focusId: ""
  };

  let HS_RAW = null, PILOTS = [], ALL_PILOT_CAMPUSES = [], POLICY = null, BY_ID = new Map();
  let bound = false, rootEl = null;

  function getH() { return window.QCSchools && window.QCSchools._h ? window.QCSchools._h : null; }

  async function ensureAllLoaded() {
    const H = getH();
    if (H && H.ensureLoaded) await H.ensureLoaded();
    if (window.QCHighSchools && window.QCHighSchools.ensureLoaded) {
      HS_RAW = await window.QCHighSchools.ensureLoaded();
    } else {
      HS_RAW = await window.QCData.highschools();
    }
    const all = (HS_RAW && HS_RAW.schools) || [];
    POLICY = (HS_RAW && HS_RAW.zongping2026) || {};
    ALL_PILOT_CAMPUSES = all.filter((x) => x.zongping2026 && (x.zongping2026.quota2026 || x.zongping2026.campusSubQuota2026)).sort((a, b) => {
      const sa = a.id === "hs-jnfls" ? 584 : ((a.scores && a.scores.y2026) || 0);
      const sb = b.id === "hs-jnfls" ? 584 : ((b.scores && b.scores.y2026) || 0);
      return sb - sa || (b.heat || 0) - (a.heat || 0);
    });
    PILOTS = ALL_PILOT_CAMPUSES.filter((x) => x.zongping2026 && x.zongping2026.quota2026);
    BY_ID = new Map();
    ALL_PILOT_CAMPUSES.forEach((x) => BY_ID.set(x.id, x));
  }

  // ==================== 资格与单校综合把握度科学模型（透明、不夸大、零伪造） ====================
  function evalSchoolFit(sc, junior) {
    const z = sc.zongping2026 || {};
    const req = z.bioGeoReq || "bothC";
    const y26 = sc.id === "hs-jnfls" ? 572 : ((sc.scores && typeof sc.scores.y2026 === "number") ? sc.scores.y2026 : 540);
    const refLine = y26; // 以 2026 统招线作硬实力底盘基准

    // 1. 综合素质评价硬门槛
    if (S.moral !== "A") {
      return {
        eligible: false, level: "block", label: "暂不达标（综评需 A）", probRange: "硬门槛未达",
        gap: Math.max(0, refLine - S.score), refLine, scoreVal: 0,
        why: "济南 12 所试点高中均明确要求初中三年综合素质评价总评达到 A 级，当前需先核实校内综评等级并专注 6 月中考指标生/统招。"
      };
    }

    // 2. 生物/地理等级硬门槛校验（100% 对照 2026 各校官方简章）
    let bioOk = true, bioNote = "";
    const reqAlt = z.bioGeoReqAlt || "";
    if (req === "bothA") {
      if (S.bioGeo !== "bothA") {
        bioOk = false;
        bioNote = sc.id === "hs-shengshiyan"
          ? "2026 简章要求生物地理双 A（仅山大联合“双高项目”对数理化生信突出特长生设弹性放宽机制）。"
          : "2026 官方简章要求生物、地理双 A，当前等级暂未达到该校硬门槛。";
      }
    } else if (req === "eitherA_or_B") {
      if (!["bothA", "bioA_geoB", "geoA_bioB"].includes(S.bioGeo)) {
        bioOk = false;
        bioNote = "2026 官方简章要求生物、地理至少一 A 一 B 及以上，当前等级暂未达该校硬门槛。";
      } else if (S.bioGeo !== "bothA") {
        bioNote = "符合该校 2026「生物地理一 A 一 B 及以上」硬门槛！";
      }
    } else if (req === "bioA_geoC" && reqAlt === "geoA_bioC") {
      if (["bothA", "bioA_geoB", "bioA_geoC"].includes(S.bioGeo)) {
        bioNote = S.bioGeo === "bothA" ? "双 A 通吃科学素养（41人）与人文社科（20人）双赛道！" : "符合山师附中「科学素养倾向（41人）」生物 A 门槛！";
      } else if (["geoA_bioB", "geoA_bioC"].includes(S.bioGeo)) {
        bioNote = "符合山师附中「人文社科倾向（20人）」地理 A 门槛！";
      } else {
        bioOk = false;
        bioNote = "山师附中科学方向需生物 A、人文方向需地理 A，当前等级暂未达任一赛道门槛。";
      }
    } else if (req === "bothB") {
      if (["bothA", "bioA_geoB", "geoA_bioB", "bothB"].includes(S.bioGeo)) {
        if (S.bioGeo === "bothB") bioNote = "全市唯一生物地理双 B 即可报考的免中考试点高中！";
      } else {
        bioOk = false;
        bioNote = "2026 官方简章要求生物、地理双 B 及以上，含 C 等级暂未达该校门槛。";
      }
    }

    if (!bioOk) {
      return {
        eligible: false, level: "block", label: sc.id === "hs-shengshiyan" && S.strength === "stem" ? "仅限特长弹性通道" : "生物地理门槛受限",
        probRange: sc.id === "hs-shengshiyan" && S.strength === "stem" ? "特长审核通道" : "等级暂未达标",
        gap: Math.max(0, refLine - S.score), refLine, scoreVal: 5,
        why: bioNote
      };
    }

    // 3. 综合实力把握度评分（结合 660 总分相对统招线、校内排名、名额体量、区县定向红利、学科优势）
    const scoreDiff = S.score - refLine;
    const rankBonus = { top2: 18, top5: 11, top10: 4, top15: -3, top30: -14 }[S.rank] || 0;
    const quotaBonus = (z.quota2026 || 0) >= 200 ? 7 : ((z.quota2026 || 0) >= 100 ? 4 : 0);
    let distBonus = 0, distNote = "";
    if (junior) {
      if (sc.id === "hs-licheng-erzhong-tangye" && junior.district === "历城区") { distBonus = 14; distNote = "享历城区/南山 200 人定向名额红利；"; }
      else if (sc.id === "hs-daxuecheng-shiyan" && junior.district === "长清区") { distBonus = 14; distNote = "享长清区 90 人定向名额红利；"; }
      else if (sc.id === "hs-licheng-yizhong" && junior.district === "历城区") { distBonus = 10; distNote = "历城区生源贴合度高（集团内70+非集团70）；"; }
    }
    let traitBonus = 0, traitNote = "";
    if (S.strength === "lang" && sc.id === "hs-jnfls") { traitBonus = 12; traitNote = "外语突出与济外综评方向高度契合；"; }
    else if (S.strength === "stem" && (sc.id === "hs-shengshiyan" || sc.id === "hs-licheng-erzhong-tangye" || sc.id === "hs-ssfz" || sc.id === "hs-xicheng-shiyan")) { traitBonus = 6; traitNote = "数理化优势契合强基/科学素养笔试；"; }
    else if (S.strength === "hum" && (sc.id === "hs-ssfz" || sc.id === "hs-jinan-yizhong")) { traitBonus = 6; traitNote = "人文写作优势契合人文方向考核；"; }

    const idx = 50 + scoreDiff * 1.45 + rankBonus + quotaBonus + distBonus + traitBonus;
    let level = "hard", label = "高难冲刺 · 练兵试水", probRange = "把握偏低（约 15%–35% 参考）";
    if (idx >= 74) { level = "high"; label = "高把握 · 强烈建议报"; probRange = "把握较大（约 65%–85% 参考）"; }
    else if (idx >= 54) { level = "mid"; label = "有机会 · 重点冲刺"; probRange = "中等把握（约 40%–65% 参考）"; }
    else if (idx < 34) { level = "hard"; label = "跨档挑战 · 建议稳选次档"; probRange = "偏低把握（约 10% 以下参考）"; }

    const gap = Math.max(0, refLine - S.score);
    const diffDesc = scoreDiff >= 0 ? `平时分高于该校 2026 统招线 +${scoreDiff} 分` : `距该校 2026 统招线还差 ${Math.abs(scoreDiff)} 分`;
    const why = `${bioNote ? bioNote + " " : ""}${distNote}${traitNote}${diffDesc}，2026 免中考名额 ${z.quota2026} 人。`;
    return { eligible: true, level, label, probRange, gap, refLine, scoreVal: Math.round(idx), why };
  }

  // ==================== 从全站 716 套真题中挑出推荐生/综评压轴拔高实战卷 ====================
  function pickZongpingPapers(strength, district) {
    const wantSubs = strength === "hum" ? ["语文", "英语", "数学"]
      : (strength === "lang" ? ["英语", "语文", "数学"] : ["数学", "物理", "化学", "英语"]);
    const picked = [];
    wantSubs.forEach((sub) => {
      const cands = PAPERS.filter((p) => p.subject === sub && p.grade === "九年级").map((p) => {
        const s = `${p.title || ""} ${p.examType || ""} ${p.term || ""}`;
        const ds = Array.isArray(p.districts) ? p.districts : String(p.district || "").split(/[\/、&·，,]+/);
        let w = 0;
        if (/中考真题|中考.{0,6}官方真题/.test(s) && !/[一二三]模|模拟/.test(s)) w += 65;
        else if (/[一二三]模|模拟/.test(s)) w += 55;
        else if (/期末/.test(s)) w += 30;
        if (district && ds.includes(district)) w += 25;
        else if (ds.includes("历下区") || ds.includes("市中区") || ds.includes("历城区") || ds.includes("济南市")) w += 15;
        if (/稼轩|育英|山大附|燕山|实验/.test(s)) w += 18;
        if ((p.f || "").includes("s")) w += 10;
        const m = `${p.examDate || ""} ${p.title || ""}`.match(/(20\d\d)\s*[年.\-/]\s*(\d{1,2})/);
        const mo = m ? (+m[1] * 100 + +m[2]) : ((+p.year || 2024) * 100 + 6);
        return { p, w, mo };
      }).sort((a, b) => b.w - a.w || b.mo - a.mo);
      if (cands[0]) picked.push({ sub, p: cands[0].p });
    });
    return picked.slice(0, 4);
  }

  // ==================== 12 所试点高中 3D 地图 ====================
  function zpMapHTML() {
    const H = getH();
    const GEO = H ? H.geo() : null;
    if (!GEO) return "";
    const focused = S.focusId ? BY_ID.get(S.focusId) : null;
    const counts = {};
    ALL_PILOT_CAMPUSES.forEach((x) => { counts[x.district] = (counts[x.district] || 0) + 1; });
    const activeDist = focused ? focused.district : (S.districtFilter || "");
    const hasActive = Boolean(activeDist);
    const { vb, k } = H.computeViewBox(S.districtFilter, focused, S.mapScope);
    const fsLabel = Math.max(8.5, Math.min(20.5, 20.0 * k));
    const fsSub = Math.max(6.4, Math.min(14.2, 13.8 * k));
    const sw = Math.max(0.65, 1.55 * k);
    const pinR = Math.max(3.6, Math.min(6.4, 6.2 * k));
    const focusR = Math.max(4.8, Math.min(8.4, 8.0 * k));
    const extrudeDy = Math.max(5.5, Math.min(16, 15.5 * k));
    const extrudeDx = Math.max(2, Math.min(6, 5.2 * k));

    const pins = ALL_PILOT_CAMPUSES.filter((x) => x.lng != null && x.lat != null && (!S.districtFilter || x.district === S.districtFilter));
    if (focused && !pins.some((x) => x.id === focused.id)) pins.unshift(focused);

    const districtBlocks = (GEO.districts || []).map((d) => {
      const slug = DIST_SLUG[d.name] || "lixia";
      const isOn = activeDist === d.name;
      const isDim = hasActive && !isOn;
      const cnt = counts[d.name] || 0;
      return `<g class="sc-dblock d-${slug}${isOn ? " is-on" : ""}${isDim ? " is-dim" : ""}" data-zp-map-dist="${esc(d.name)}" tabindex="0" role="button" aria-label="${esc(d.name)}，${cnt} 所试点校区">
        <title>${esc(d.name)} · ${cnt} 所综评免中考试点校区</title>
        <path class="sc-dside" d="${d.d}" transform="translate(${(extrudeDx * 0.65).toFixed(1)},${(extrudeDy * 0.72).toFixed(1)})"/>
        <path class="sc-dpath" d="${d.d}" stroke-width="${(isOn ? sw * 1.55 : sw).toFixed(2)}"/>
      </g>`;
    }).join("");
    const extrudePaths = (GEO.districts || []).map((d) => `<path d="${d.d}"/>`).join("");
    const labels = (GEO.districts || []).map((d) => {
      const cnt = counts[d.name] || 0;
      const isOn = activeDist === d.name;
      const isDim = hasActive && !isOn;
      return `<g class="sc-dlabel${isOn ? " is-on" : ""}${isDim ? " is-dim" : ""}" data-zp-map-dist="${esc(d.name)}">
        <text class="sc-dname" x="${d.lx}" y="${d.ly}" font-size="${fsLabel.toFixed(1)}" stroke-width="${(fsLabel * 0.24).toFixed(1)}">${esc(d.name.replace(/[区县]$/, ""))}</text>
        ${cnt ? `<text class="sc-dcnt" x="${d.lx}" y="${(d.ly + fsLabel * 0.98).toFixed(1)}" font-size="${fsSub.toFixed(1)}" stroke-width="${(fsSub * 0.24).toFixed(1)}">${cnt} 校</text>` : ""}
      </g>`;
    }).join("");

    const pinNodes = pins.map((sc) => {
      const pt = H.schoolPoint(sc);
      if (!pt) return "";
      const isFocus = focused && focused.id === sc.id;
      const zp = sc.zongping2026 || {};
      if (isFocus) {
        const tagW = Math.max(52, (sc.shortName || sc.name).length * fsLabel * 0.72 + 16 * k);
        const tagH = fsLabel * 1.35;
        const ty = pt.y - focusR * 3.1 - tagH;
        return `<g class="sc-pin is-focus" data-zp-map-pin="${esc(sc.id)}">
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
      return `<g class="sc-pin is-top" data-zp-map-pin="${esc(sc.id)}" tabindex="0" role="button" aria-label="${esc(sc.name)}">
        <title>${esc(sc.name)} · 2026 免中考综评 ${zp.quota2026 ? `${zp.quota2026}人` : "集团统筹"}（点击定位）</title>
        <circle class="sc-pin-core" cx="${pt.x}" cy="${pt.y}" r="${pinR.toFixed(1)}" stroke-width="${(sw * 0.95).toFixed(2)}"/>
      </g>`;
    }).join("");

    const sideHTML = focused ? (() => {
      const z = focused.zongping2026 || {}, s = focused.scores || {};
      return `<div class="sc-spot is-school">
        <div class="sc-spot-top">
          <span class="sc-tier ${TIER_CLS[focused.tier] || "t1"}">${esc(focused.tier)}</span>
          ${z.quota2026 ? `<span class="sc-acc is-exact">2026 免中考 ${z.quota2026} 人</span>` : `<span class="sc-acc is-exact">强基单列 ${z.campusSubQuota2026 || 70} 人（含在省实验 303 内）</span>`}
          <button type="button" class="sc-spot-x" data-zp-unfocus aria-label="关闭定位">${E.ICO.x}</button>
        </div>
        <h3><a href="#/schools/hs/${esc(focused.id)}">${esc(focused.name)}</a></h3>
        <dl class="sc-spot-kv">
          <div><dt>所在区址</dt><dd>${esc(focused.district)} · ${esc(focused.address)}</dd></div>
          <div><dt>招生范围</dt><dd>${esc(z.scope || "详见当年官方简章")}</dd></div>
          <div><dt>报考门槛</dt><dd>${esc(z.threshold || "综合素质评价A、考查科目合格")}</dd></div>
          <div><dt>2026统招</dt><dd>${s.y2026 ? `${s.y2026} 分${focused.rank2026 ? `（位次 ${focused.rank2026}）` : ""}` : "详见档案"}</dd></div>
        </dl>
        <div class="sc-spot-acts">
          <a class="btn btn-primary btn-sm" href="#/schools/hs/${esc(focused.id)}">完整高中档案 →</a>
          <button type="button" class="btn btn-sm" data-zp-pick-target="${esc(z.sharedParentId || focused.id)}">设为评估目标</button>
          <a class="btn btn-sm" href="${esc(H.amapUrl(focused))}" target="_blank" rel="noopener noreferrer">高德 3D ↗</a>
        </div>
      </div>`;
    })() : (() => {
      const sideList = ALL_PILOT_CAMPUSES.filter((x) => !S.districtFilter || x.district === S.districtFilter);
      const emptyMsg = S.districtFilter === "章丘区"
        ? "章丘区本区暂未纳入首批 12 所免中考综评试点（区内主要参加章丘区指标生与统招）；按济南市教育局规划，2027 年起将视试点成效向全市公办普高有序扩面。"
        : `${esc(S.districtFilter)}本区校址暂未单设试点高中，但本区应届初中生属济南市区学籍，可直接跨区报考全市 12 所试点高中（合计 1,302 个市区口径免中考名额）！`;
      return `<div class="sc-spot">
      <div class="sc-spot-top">
        <span class="sc-pill is-brand">${S.districtFilter ? `${esc(S.districtFilter)}试点校区（${sideList.length} 校）` : "12 所免中考试点校 · 热度与实力梯队"}</span>
        ${S.districtFilter ? '<button type="button" class="btn-link sc-spot-back" data-zp-scope="all">看全部12校</button>' : '<span class="sc-spot-meta">点「定位」看精确校址</span>'}
      </div>
      <h3>${S.districtFilter ? `${esc(S.districtFilter)}免中考综评试点校区` : "2026 综评 1,392 名额全景排行"}</h3>
      <p class="sc-spot-p">${sideList.length ? "所有 12 所试点（共 14 个招录校区）均为公办重点高中，按 2026 统招实力与关注度排序，点击即可在 3D 地图精准定位校址。" : emptyMsg}</p>
      ${sideList.length ? `<ul class="sc-top-list is-scroll">${sideList.map((sc, i) => {
        const z = sc.zongping2026 || {};
        const qTxt = z.quota2026 ? `免中考 ${z.quota2026}人` : `强基单列 ${z.campusSubQuota2026}人（含在省实验303内）`;
        return `<li><div class="sc-top-row">
          <a class="sc-top-link" href="#/schools/hs/${esc(sc.id)}">
            <span class="sc-top-no${i < 3 ? " is-top" : ""}">${i + 1}</span>
            <span class="sc-top-name"><b>${esc(sc.shortName || sc.name)}</b><small>${esc(sc.district)} · ${qTxt} · 热度 ${sc.heat}</small></span>
          </a>
          <button type="button" class="sc-top-pin" data-zp-locate="${esc(sc.id)}">定位</button>
        </div></li>`;
      }).join("")}</ul>` : '<div class="sc-spot-acts"><button type="button" class="btn btn-primary btn-sm" data-zp-scope="all">查看全市 12 所试点高中</button></div>'}
    </div>`;
    })();

    return `<section class="panel sc-atlas zp-sec" id="zpAtlas" aria-label="济南12所推荐生综评试点高中3D分布地图">
      <div class="sc-atlas-bar">
        <div class="sc-atlas-tabs">
          <button type="button" class="sc-atab${!S.districtFilter && S.mapScope === "all" ? " on" : ""}" data-zp-scope="all">主八区全景（12校14校区）</button>
          <button type="button" class="sc-atab${!S.districtFilter && S.mapScope === "urban" ? " on" : ""}" data-zp-scope="urban">主城六区放大</button>
          ${S.districtFilter ? `<span class="sc-atab on">${esc(S.districtFilter)} <button type="button" data-zp-scope="all" aria-label="退出区县筛选">×</button></span>` : ""}
        </div>
        <div class="sc-atlas-tools">
          <div class="sc-view-seg" role="group" aria-label="视角切换">
            <button type="button" class="${S.map3d ? "on" : ""}" data-zp-3d="1">3D 立体</button>
            <button type="button" class="${!S.map3d ? "on" : ""}" data-zp-3d="0">平面俯视</button>
          </div>
        </div>
      </div>
      <div class="sc-atlas-body">
        <div class="sc-atlas-canvas">
          <div class="sc-map-stage${S.map3d ? " is-3d" : ""}">
            <svg class="sc-map-svg" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="济南12所推荐生试点高中3D地图">
              <g class="sc-map-shadow" transform="translate(${(extrudeDx * 1.65).toFixed(1)},${(extrudeDy * 1.45).toFixed(1)})">${extrudePaths}</g>
              <g class="sc-map-extrude" transform="translate(${extrudeDx.toFixed(1)},${extrudeDy.toFixed(1)})">${extrudePaths}</g>
              <g class="sc-map-base">${districtBlocks}</g>
              ${GEO.river ? `<path class="sc-river" d="${GEO.river}" stroke-width="${(sw * 2.2).toFixed(2)}"/><path class="sc-river-in" d="${GEO.river}" stroke-width="${(sw * 1.0).toFixed(2)}"/>` : ""}
              <g class="sc-map-labels">${labels}</g>
              <g class="sc-map-pins">${pinNodes}</g>
            </svg>
          </div>
          <div class="sc-atlas-legend">
            <span><i class="lg-top"></i>2026 免中考综评试点校区</span>
            <span><i class="lg-river"></i>黄河水系</span>
          </div>
        </div>
        <div class="sc-atlas-side">${sideHTML}</div>
      </div>
    </section>`;
  }

  // ==================== 个人资格自查 + 12 校把握度评估 + 剩余时间补救规划 ====================
  function renderEvalOutHTML() {
    const H = getH();
    const junior = S.juniorId && H ? H.juniorById(S.juniorId) : null;
    const evals = PILOTS.map((sc) => ({ sc, r: evalSchoolFit(sc, junior) }));
    const eligibleList = evals.filter((x) => x.r.eligible);
    const highList = eligibleList.filter((x) => x.r.level === "high");
    const midList = eligibleList.filter((x) => x.r.level === "mid");

    // 选定补救规划目标校（用户手动选，或自动选最合适的冲刺/高把握校）
    const targetEntry = (S.targetId && evals.find((x) => x.sc.id === S.targetId))
      || midList[0] || highList[0] || eligibleList[0] || evals[0];
    const tSc = targetEntry.sc, tR = targetEntry.r, tZ = tSc.zongping2026 || {};

    // 按剩余备考时间动态定制学习强度与补救策略
    const timePlans = {
      "1y+": {
        title: "初一 / 初二超前布局期（1 年以上）",
        hours: "每日 45 分钟 + 周末 2 小时",
        drills: "每周 2 组拔尖专题 + 生物地理满分筑基",
        mocks: "每月 1 套区统考压轴卷",
        remedy: [
          "<b>首要守住入场券：</b>初二下学期 6 月的<b>生物、地理学考冲刺双 A</b> 是拿省实验、历城二中等顶尖试点校入场券的第一生命线，切忌轻视！",
          "<b>思维深度打底：</b>数学/物理在吃透课本后，开始用本站「专项练习」系统攻克几何综合、函数探究与力学实验压轴题。",
          "<b>综合素养积累：</b>保持初中三年综合素质评价 A 级，持续积累阅读面、科学实验与社团/科创经历，为初三 5 月面试攒足真实素材。"
        ]
      },
      "6to8m": {
        title: "初三上学期系统爬坡期（约 6–8 个月）",
        hours: "每日 1 小时 + 周末 3.5 小时",
        drills: "每周 3 组九年级压轴专项（30 题）",
        mocks: "每两周 1 套主城名校九上期中/期末卷",
        remedy: [
          `<b>分差补足目标：</b>当前距 <b>${esc(tSc.shortName || tSc.name)}</b> 主力实力参考线（${tR.refLine}分）${tR.gap > 0 ? `还差 <b>${tR.gap} 分</b>，按 6–8 个月折算每月稳提 ${Math.max(3, Math.ceil(tR.gap / 6))}–${Math.max(5, Math.ceil(tR.gap / 4))} 分完全有空间追平！` : "已站稳主力线之上，重心转向压轴难题与面试表达！"}`,
          "<b>双轨并进学习法：</b>周中主攻基础零失分（确保选填与中档题正确率 ≥ 95%），周末集中突破数学/物理倒数两题与英语高阶阅读完形。",
          "<b>校内排名爬坡：</b>用期中、期末、月考三次大考把校内位次稳定推入前 10% 以内，确保 5 月报名与校测心态底气十足。"
        ]
      },
      "3to5m": {
        title: "初三寒假 / 春季关键提分期（约 3–5 个月）",
        hours: "每日 1.5 小时 + 周末 4.5 小时",
        drills: "每周 4 组高频压轴专项 + 每日错题清零",
        mocks: "每周 1–2 套历下/市中/历城一模二模限时卷",
        remedy: [
          `<b>精准定向补救：</b>距离 5 月中旬综评校测仅剩 3–5 个月，${tR.gap > 0 ? `需高效追回 <b>${tR.gap} 分</b>：立刻停刷低效重复基础题，把 70% 精力砸在「数理压轴前两问 + 英语/语文稳定高分 + 错题重做」！` : "当前文化课底盘过硬，重点把 40% 时间投入综评笔试思维拓展题与面试实战演练！"}`,
          "<b>限时高强度拉练：</b>综评笔试题量大、节奏快，每周必须用本站「一模/二模/中考真题」做 90–120 分钟严格计时训练，练出高压下一次做对的能力。",
          "<b>提前 4 周启动面试训练：</b>每周与家长/同学模拟 1 次 3 分钟自我介绍 + 无领导小组讨论发言 + 学科追问，做到逻辑清晰、观点鲜明不背稿。"
        ]
      },
      "30d": {
        title: "考前最后一个月极限冲刺期（30 天内）",
        hours: "每日 2 小时精准复盘 + 考前模拟",
        drills: "只刷「错题本」+ 近 3 年中考/一二模压轴题",
        mocks: "每周 2 套定时实战 + 3 次模拟面试",
        remedy: [
          `<b>最后 30 天切忌贪多：</b>${tR.gap > 15 ? `距 ${esc(tSc.shortName || tSc.name)} 主力参考线尚有 ${tR.gap} 分缺口，建议同步评估<b>更匹配的次档试点校</b>（每生限报 1 校，选准梯队成功率翻倍！）并记住：未录取完全不影响 6 月中考！` : "保持巅峰手感，重点梳理数学/物理压轴题通用模型（如相似旋转、动态电路、实验误差分析），切忌钻偏怪超纲题。"}`,
          "<b>高频面试急救清单：</b>准备 1 份 2 分钟亮点自我介绍（聚焦学科热情与成长事例）、梳理近期 3 条科技/社会热点观点、演练无领导讨论中的“破冰/总结”角色。",
          "<b>考场节奏与心态：</b>综评笔试遇到陌生思维题先拿稳 70% 可得步骤分，面试大方自信、直视考官、条理分“第一、第二、第三”表达。"
        ]
      }
    };
    const tp = timePlans[S.timeLeft] || timePlans["3to5m"];
    const recPapers = pickZongpingPapers(S.strength, junior ? junior.district : "");

    // 资格大横幅
    let qualBanner = "";
    if (S.moral !== "A") {
      qualBanner = `<div class="hs-gap-row"><span class="hs-gap is-push">⚠️ 硬门槛受限：12 所试点校均要求综合素质评价总评 A 级，当前无法直接通过综评报名审核</span></div>
        <p class="sc-p">补救路径：如仍处初一/初二或初三上学期，请立即核实并积极争取补齐综合素质档案评价；若已定评为 B 级，请立即把 100% 精力转向 <b>6 月中考 3 个指标生平行志愿 + 统招生</b>（同样可冲刺顶尖名校！）。</p>`;
    } else if (S.bioGeo === "bothA") {
      qualBanner = `<div class="hs-gap-row"><span class="hs-gap is-ok">✅ 全校通吃：综合素质 A + 生物地理双 A，符合全部 12 所免中考试点高中硬门槛！</span></div>
        <p class="sc-p">您目前可从 12 所试点高中中<b>任选 1 所</b>报考（2026 每生限报 1 校）。当前模型评估：<b>${highList.length} 所高把握推荐</b> · <b>${midList.length} 所重点冲刺有机会</b>。</p>`;
    } else {
      const tipMap = {
        bioA_geoB: "您拥有<b>生物 A + 地理 B</b>，已满足 <b>8 所</b>试点校门槛（大学城实验、历城一中、济外、济南一中、山师附中科学方向、济钢、济南实验高中、济南中学），其中济钢与济南实验高中还可两校兼报！",
        geoA_bioB: "您拥有<b>地理 A + 生物 B</b>，已满足 <b>8 所</b>试点校门槛（大学城实验、历城一中、济外、济南一中、山师附中人文方向、济钢、济南实验高中、济南中学），切忌盲报双 A 门槛校！",
        bothB: "您拥有<b>生物 B + 地理 B</b>，可精准锁定全市唯一双 B 门槛试点校——<b>济南中学（唐冶 30 人 + 铁一 30 人）</b>！如尚在初二请全力冲刺会考双 A。",
        bioA_geoC: "您拥有<b>生物 A + 地理 C</b>，可精准锁定<b>山师附中「科学素养倾向（41 人）」</b>专属赛道！",
        geoA_bioC: "您拥有<b>地理 A + 生物 C</b>，可精准锁定<b>山师附中「人文社科倾向（20 人）」</b>专属赛道！",
        bothC: "当前生物/地理均无 A 且含 C 等级，暂未达 12 所试点校综评硬门槛；但完全不影响 <b>6 月中考 3 个指标生平行志愿与统招录取</b>，建议立刻切到「6 科提分仪」全力冲刺中考裸分！"
      };
      qualBanner = `<div class="hs-gap-row"><span class="hs-gap is-mid">${eligibleList.length ? `✅ 精准匹配：有 ${eligibleList.length} 所试点校符合您当前生物/地理等级门槛！` : "⚠️ 等级暂未达综评门槛，建议全力主攻 6 月中考指标生 + 统招"}</span></div>
        <p class="sc-p">${tipMap[S.bioGeo] || ""}</p>`;
    }

    return `<div class="hs-path-out">
      <div class="hs-path-box is-target">
        <div class="hs-path-h"><h3>① 个人资格硬门槛自查结论</h3><span class="sc-acc is-exact">2026 官方门槛核对</span></div>
        ${qualBanner}
      </div>

      <div class="hs-path-box">
        <div class="hs-path-h">
          <h3>② 12 所试点校逐校通过把握度评估（每生限报 1 校）</h3>
          <span class="sc-pill">基于 2026 名额·统招位次·等级·定向综合测算</span>
        </div>
        <p class="sc-p">透明说明：各校综评均为自主笔试+面试选拔、无全市统一分数线，下方把握区间系结合您输入的成绩、排名、等级与 2026 官方名额/统招位次生成的<b>客观备考参考（非官方承诺录取率）</b>。点击任意学校可设为下方补救规划目标：</p>
        <div class="zp-prob-grid">
          ${evals.map(({ sc, r }) => {
            const z = sc.zongping2026 || {};
            const isTgt = sc.id === tSc.id;
            return `<div class="zp-prob-card is-${r.level}${isTgt ? " is-focused" : ""}">
              <div class="zp-prob-top">
                <a href="#/schools/hs/${esc(sc.id)}">${esc(sc.shortName || sc.name)}</a>
                <span class="zp-prob-badge is-${r.level}">${esc(r.label)}</span>
              </div>
              <div class="zp-prob-meta">
                <span><b>${esc(r.probRange)}</b></span>
                <span>2026名额 ${z.quota2026}人</span>
                <span>统招参考 ${r.refLine}分</span>
              </div>
              <p class="zp-prob-why">${esc(r.why)}</p>
              <div style="margin-top:7px;display:flex;gap:6px;flex-wrap:wrap">
                <button type="button" class="sc-loc-btn${isTgt ? " on" : ""}" data-zp-pick-target="${esc(sc.id)}">${isTgt ? "✓ 当前规划目标" : "按本校定补救方案"}</button>
                <button type="button" class="sc-loc-btn" data-zp-locate="${esc(sc.id)}">地图位置</button>
              </div>
            </div>`;
          }).join("")}
        </div>
      </div>

      <div class="hs-path-box is-practice" id="zpRemedyBox">
        <div class="hs-path-h">
          <h3>③ 冲刺「${esc(tSc.shortName || tSc.name)}」专属补救与题库训练方案</h3>
          <span class="sc-acc is-exact">${esc(tp.title)}</span>
        </div>
        <div class="zp-intensity-3">
          <div><span>实力分差对照</span><b>${tR.gap > 0 ? `还差 ${tR.gap} 分` : `超主力线 +${S.score - tR.refLine} 分`}</b><small>对照 2026 统招线 ${tR.refLine} 分</small></div>
          <div><span>建议学习强度</span><b>${esc(tp.hours)}</b><small>${esc(tp.drills)}</small></div>
          <div><span>实战模考节奏</span><b>${esc(tp.mocks)}</b><small>目标校名额 ${tZ.quota2026 || "—"} 人</small></div>
        </div>
        <ul class="sc-p" style="display:grid;gap:7px;padding-left:18px;list-style:disc">
          ${tp.remedy.map((line) => `<li>${line}</li>`).join("")}
          ${tZ.prepAdvice ? `<li><b>${esc(tSc.shortName || tSc.name)}专属备考要点：</b>${esc(tZ.prepAdvice)}</li>` : ""}
        </ul>
        ${recPapers.length ? `<div style="margin-top:12px">
          <h4 style="font-size:14px;margin-bottom:8px;color:var(--ink)">泉城题库 716 套真题 · 推荐生笔试拔高实战卷直达</h4>
          <ul class="hs-drill-papers">${recPapers.map(({ sub, p }) => `<li><a href="#/p/${esc(p.id)}"><b>[${esc(sub)}] ${esc(E.cleanPaperTitle(p.title))}</b><span>限时刷压轴 →</span></a></li>`).join("")}</ul>
        </div>` : ""}
        <div class="sc-hero-acts" style="margin-top:12px">
          <a class="btn btn-primary btn-sm" href="#/practice?s=${encodeURIComponent(S.strength === "hum" ? "语文" : (S.strength === "lang" ? "英语" : "数学"))}&g=${encodeURIComponent("九年级")}">进入九年级压轴专项练 →</a>
          <a class="btn btn-sm" href="#/practice?s=${encodeURIComponent("物理")}&g=${encodeURIComponent("九年级")}">物理九年级专项练</a>
          <a class="btn btn-sm" href="#/schools/path?senior=${encodeURIComponent(tSc.id)}&score=${encodeURIComponent(S.score)}">切到 6 科精确拆解提分 →</a>
          <a class="btn btn-sm" href="#/wrong">错题本清零</a>
        </div>
      </div>
    </div>`;
  }

  // ==================== 12 所试点校逐校深度档案卡片 ====================
  function renderDossiersHTML() {
    const H = getH();
    const basePool = S.districtFilter ? ALL_PILOT_CAMPUSES : PILOTS;
    const list = basePool.filter((sc) => {
      if (S.tierFilter && zpTierOf(sc).key !== S.tierFilter) return false;
      if (S.districtFilter && sc.district !== S.districtFilter) return false;
      return true;
    });
    return `<section class="zp-sec" id="zpDossiers">
      <div class="zp-sec-h">
        <div>
          <h2>全部 12 所推荐生 / 综合评价试点高中深度档案（共 1,392 名额）</h2>
          <p>按 2026 实力梯队与关注度排序，逐校透明公开 2026 名额、报考门槛、笔试科目、面试形式、划线实录口径与备考建议。</p>
        </div>
        <div class="sc-view-seg" role="group" aria-label="按梯队筛选">
          <button type="button" class="${!S.tierFilter ? "on" : ""}" data-zp-tier="">全部 12 校</button>
          <button type="button" class="${S.tierFilter === "t1" ? "on" : ""}" data-zp-tier="t1">第一梯队</button>
          <button type="button" class="${S.tierFilter === "t2" ? "on" : ""}" data-zp-tier="t2">第二梯队</button>
          <button type="button" class="${S.tierFilter === "t3" ? "on" : ""}" data-zp-tier="t3">第三梯队</button>
        </div>
      </div>
      <div class="zp-dossier-grid">
        ${list.map((sc, idx) => {
          const z = sc.zongping2026 || {}, s = sc.scores || {}, t = zpTierOf(sc);
          const isFocus = S.focusId === sc.id;
          return `<article class="zp-school-card${isFocus ? " is-focused" : ""}">
            <div class="zp-sc-head">
              <div>
                <div class="hs-subbadges" style="margin-top:0;margin-bottom:5px">
                  <span class="sc-tier ${t.cls}">${esc(t.label)}</span>
                  <span class="hs-badge is-pilot">热度 #${idx + 1}（${sc.heat}分）</span>
                  <span class="hs-badge">${esc(sc.district)}</span>
                </div>
                <h3><a href="#/schools/hs/${esc(sc.id)}">${esc(sc.name)}</a></h3>
              </div>
              <span class="hs-zp-num">${z.quota2026 ? `<b>${z.quota2026}</b>人` : `强基<b>${z.campusSubQuota2026 || 70}</b>人`}</span>
            </div>
            <dl class="zp-sc-kv">
              <div><dt>招生范围</dt><dd>${esc(z.scope || "面向济南市区初中")}</dd></div>
              <div><dt>报考门槛</dt><dd>${esc(z.threshold || "综合素质评价A、考查科目合格")}</dd></div>
              <div><dt>笔试考法</dt><dd>${esc(z.writtenSubjects || "综合素养与核心学科思维拓展笔试（详见当年官方简章）")}</dd></div>
              <div><dt>面试形式</dt><dd>${esc(z.interviewFormat || "结构化面谈/综合素养评价（表达、逻辑、应变与学科潜质）")}</dd></div>
              ${z.evalWeight ? `<div><dt>成绩合成</dt><dd>${esc(z.evalWeight)}</dd></div>` : ""}
              <div><dt>划线与实录</dt><dd>${esc(z.cutoffNote || "校测自主划线，官方公示拟录取名单")}；2026 统招线参考：<b>${s.y2026 ? `${s.y2026} 分` : "见档案"}</b>${sc.rank2026 ? `（位次 ${sc.rank2026}）` : ""}</dd></div>
              <div><dt>校址位置</dt><dd>${esc(sc.address || sc.district)}</dd></div>
              ${z.prepAdvice ? `<div><dt>备考攻略</dt><dd>${esc(z.prepAdvice)}</dd></div>` : ""}
            </dl>
            ${arr(z.focusTraits).length ? `<div class="sc-tags">${arr(z.focusTraits).map((x) => `<span>${esc(x)}</span>`).join("")}</div>` : ""}
            ${sc.id === "hs-jnfls" ? `<div class="zp-fls-banner">
              <b>全国 16 校 · 山东唯一 144 外语类保送资格（2026 清北 9 / C9 55 / 985 131）</b>
              高中可主修英语或零基础选修德/法/日/俄/西小语种，两条路均可冲全年级前 144 名免高考保送；2024 起除北外/上外/外交外主要保送大学小语种专业且不可转专业。<a href="#/schools/hs/hs-jnfls">点看 4 阶段对照表与「小雨」保送全解 →</a>
            </div>` : ""}
            <div class="zp-sc-foot">
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                <button type="button" class="sc-loc-btn" data-zp-locate="${esc(sc.id)}">3D 地图定位</button>
                <button type="button" class="sc-loc-btn" data-zp-pick-target="${esc(z.sharedParentId || sc.id)}">测算本校把握</button>
                ${H ? `<a class="sc-loc-btn" href="${esc(H.amapUrl(sc))}" target="_blank" rel="noopener noreferrer">高德实景 ↗</a>` : ""}
              </div>
              <a class="btn-link" href="#/schools/hs/${esc(sc.id)}">完整高中与高考档案 →</a>
            </div>
          </article>`;
        }).join("")}
      </div>
    </section>`;
  }

  // ==================== 整页渲染 ====================
  function renderPage(el) {
    const H = getH();
    const juniors = H ? H.juniorList() : [];
    const curJunior = S.juniorId && H ? H.juniorById(S.juniorId) : null;
    const jOpts = juniors.filter((j) => {
      if (!S.juniorQuery.trim()) return true;
      const q = S.juniorQuery.trim().toLowerCase();
      return j.name.toLowerCase().includes(q) || (j.shortName || "").toLowerCase().includes(q) || j.district.includes(q);
    }).slice(0, 60);

    const timeline = arr(POLICY.timeline).length ? arr(POLICY.timeline) : [
      { step: "5 月上旬", title: "看简章与网上报名", detail: "12 所试点高中陆续发布当年综评简章，符合条件考生网上自主报名（每生限报 1 校）。" },
      { step: "5 月中旬", title: "资格初审与公示", detail: "核查初中三年综合素质评价 A、生物/地理等级及考查科目合格情况，打印校测准考证。" },
      { step: "5 月 16–17 日", title: "笔试 + 面试综合校测", detail: "各试点高中自主组织学科素养笔试与综合面试（部分校先笔试入围后面试）。" },
      { step: "5 月下旬", title: "拟录取公示·免中考", detail: "拟录取名单公示无异议即提前锁定高中学位，免参加 6 月中考；未录者照常参加中考。" }
    ];

    el.innerHTML = `<div class="page-t sc-page-t">
        <div>
          <div class="sc-title-row"><h1>济南推荐生 · 综合评价招生</h1><span class="sc-stage-pill"><span class="sc-stage-dot"></span><b>2026 免中考专属通道</b><i>12 校 · 1,392 名额</i></span></div>
          <p>一站看透济南原“推荐生”（2026 起正式转型为「综合评价招生试点」）的全部政策、12 校精确校址与考法、个人资格/把握度评估与泉城题库补救通关方案。</p>
        </div>
        <div class="sc-mode-tabs" aria-label="学府关联快捷跳转">
          <a href="#/schools" class="sc-mode-tab">初中学府 <i>220 所</i></a>
          <a href="#/schools/hs" class="sc-mode-tab">高中学府 <i>58 所</i></a>
          <a href="#/schools/path" class="sc-mode-tab is-accent">路径与提分</a>
          <a href="#/schools/policy" class="sc-mode-tab">初升高政策解读</a>
        </div>
      </div>

      <div class="stats sc-stats">
        <div><b>12 所</b><span>首批试点重点高中（14 校区）</span></div>
        <div><b>1,392 人</b><span>2026 免中考名额（+65.5%）</span></div>
        <div><b>5月16–17日</b><span>中考前约 1 个月笔试+面试</span></div>
        <div><b>0 风险</b><span>录取免中考 · 未录照常中考</span></div>
      </div>

      <section class="panel zp-sec">
        <div class="zp-sec-h">
          <div>
            <h2>一分钟彻底看懂：什么是推荐生 / 2026 综合评价招生？</h2>
            <p>${esc(POLICY.policySummary || "自2026年起济南正式取消原有推荐生制度，全面转型为普通高中综合评价招生试点，纳入自主招生统一管理，仍实行免中考提前录取。")}</p>
          </div>
          <span class="sc-acc is-exact">济南市教育局 2026 官方新政</span>
        </div>
        <div class="zp-intro-3">
          <div class="zp-intro-card"><b>① 到底是什么？</b><p>过去大家常说的<b>「推荐生（保送高中）」</b>，2026 年起官方正式更名并升级为<b>「综合评价招生试点」</b>。核心本质不变：在 6 月中考之前提前通过目标高中自主组织的笔试与面试，录取后<b>无需参加中考直接升入该高中</b>。</p></div>
          <div class="zp-intro-card"><b>② 核心作用与三大红利</b><p><b>省心免中考：</b>5 月底提前上岸，抢占初高衔接黄金暑假；<b>绝对零风险：</b>没考上完全不影响 6 月正常参加中考、指标生 3 平行志愿与统招（<a href="#/schools/policy" style="color:var(--brand);font-weight:600">什么是指标生 3 平行志愿？点看小明举例白话图解 →</a>）；<b>名额大扩容：</b>由 2025 年 841 人暴增至 <b>2026 年 1,392 人</b>！</p></div>
          <div class="zp-intro-card"><b>③ 报名规则与硬门槛</b><p><b>${esc(POLICY.maxApplyCount || "每名符合条件考生限报 1 所试点高中")}</b>。${esc(POLICY.registrationMode || "符合综合素质评价 A 级、考查科目合格及目标校生物/地理等级门槛的济南市应届初中毕业生均可按简章报名审核。")}选准匹配校比盲目冲高更关键！</p></div>
        </div>
        <div class="zp-timeline">
          ${timeline.map((t) => `<div class="zp-step"><span>${esc(t.step)}</span><b>${esc(t.title)}</b><p>${esc(t.detail)}</p></div>`).join("")}
        </div>
      </section>

      ${zpMapHTML()}

      <section class="zp-sec" id="zpEvalSec">
        <div class="zp-sec-h">
          <div>
            <h2>个人资格自查 · 12 校通过把握度评估与剩余时间补救方案</h2>
            <p>填选孩子当前成绩、等级、校内排名与剩余备考时间，立即评估合不合格、12 校把握梯队，并生成专属泉城题库刷题补救计划。</p>
          </div>
        </div>
        <div class="zp-eval-grid">
          <section class="panel hs-path-form">
            <h2>填写学生当前情况</h2>
            <div class="hs-field">
              <label for="zpJSearch">1. 所在初中（可选，识别历城/长清定向红利）</label>
              <input type="search" id="zpJSearch" class="hs-inp" value="${esc(S.juniorQuery)}" placeholder="搜校名或区名，如：稼轩 / 燕山 / 长清" autocomplete="off" />
              <select id="zpJunior" class="sel hs-sel" aria-label="选择所在初中">
                <option value="">不指定具体初中（按市区通用口径）</option>
                ${curJunior && !jOpts.some((x) => x.id === curJunior.id) ? `<option value="${esc(curJunior.id)}" selected>${esc(curJunior.district)} · ${esc(curJunior.name)}</option>` : ""}
                ${jOpts.map((j) => `<option value="${esc(j.id)}"${S.juniorId === j.id ? " selected" : ""}>${esc(j.district)} · ${esc(j.name)}</option>`).join("")}
              </select>
            </div>
            <div class="hs-field">
              <label>2. 初中三年综合素质评价总评</label>
              <div class="hs-rank-seg">
                <button type="button" class="${S.moral === "A" ? "on" : ""}" data-zp-moral="A">A 级（达硬门槛）</button>
                <button type="button" class="${S.moral === "B" ? "on" : ""}" data-zp-moral="B">B 级及以下</button>
              </div>
            </div>
            <div class="hs-field">
              <label>3. 初二生物 / 地理学考等级（精确核对 12 校简章）</label>
              <div class="hs-rank-seg">
                <button type="button" class="${S.bioGeo === "bothA" ? "on" : ""}" data-zp-biogeo="bothA">双 A（12校通吃）</button>
                <button type="button" class="${S.bioGeo === "bioA_geoB" ? "on" : ""}" data-zp-biogeo="bioA_geoB">生物A + 地理B</button>
                <button type="button" class="${S.bioGeo === "geoA_bioB" ? "on" : ""}" data-zp-biogeo="geoA_bioB">地理A + 生物B</button>
                <button type="button" class="${S.bioGeo === "bothB" ? "on" : ""}" data-zp-biogeo="bothB">生物B + 地理B</button>
                <button type="button" class="${S.bioGeo === "bioA_geoC" ? "on" : ""}" data-zp-biogeo="bioA_geoC">生物A + 地理C</button>
                <button type="button" class="${S.bioGeo === "geoA_bioC" ? "on" : ""}" data-zp-biogeo="geoA_bioC">地理A + 生物C</button>
                <button type="button" class="${S.bioGeo === "bothC" ? "on" : ""}" data-zp-biogeo="bothC">无A且含C</button>
              </div>
            </div>
            <div class="hs-field">
              <label for="zpScoreNum">4. 平时模考总分（满分 660 分）</label>
              <div class="hs-score-input-row">
                <input type="range" id="zpScoreRange" min="380" max="645" step="1" value="${esc(S.score)}" aria-label="模考总分滑块" />
                <input type="number" id="zpScoreNum" min="300" max="660" value="${esc(S.score)}" aria-label="模考总分" />
                <span>分</span>
              </div>
              <div class="hs-presets">
                ${[[590, "590 顶尖"], [570, "570 头部"], [550, "550 优秀"], [525, "525 冲刺"], [490, "490 潜力"]].map(([v, t]) => `<button type="button" class="${Number(S.score) === v ? "on" : ""}" data-zp-preset="${v}">${t}</button>`).join("")}
              </div>
            </div>
            <div class="hs-field">
              <label>5. 校内年级排名 & 单科突出优势</label>
              <div class="hs-rank-seg">
                ${[["top2", "前 2%"], ["top5", "前 5%"], ["top10", "前 10%"], ["top15", "前 15%"], ["top30", "前 30%及以下"]].map(([v, t]) => `<button type="button" class="${S.rank === v ? "on" : ""}" data-zp-rank="${v}">${t}</button>`).join("")}
              </div>
              <div class="hs-rank-seg" style="margin-top:4px">
                ${[["stem", "数理化拔尖"], ["hum", "人文语文强"], ["lang", "外语突出"], ["balanced", "均衡发展"]].map(([v, t]) => `<button type="button" class="${S.strength === v ? "on" : ""}" data-zp-strength="${v}">${t}</button>`).join("")}
              </div>
            </div>
            <div class="hs-field">
              <label>6. 距 5 月综评考试剩余备考时间</label>
              <div class="hs-rank-seg">
                ${[["1y+", "初一/初二（1年以上）"], ["6to8m", "初三上（6–8个月）"], ["3to5m", "寒假/春季（3–5个月）"], ["30d", "最后 30 天冲刺"]].map(([v, t]) => `<button type="button" class="${S.timeLeft === v ? "on" : ""}" data-zp-time="${v}">${t}</button>`).join("")}
              </div>
            </div>
          </section>
          <section id="zpEvalOut">${renderEvalOutHTML()}</section>
        </div>
      </section>

      <section class="panel zp-sec">
        <div class="zp-sec-h">
          <div>
            <h2>推荐生 / 综评校测到底考什么？与 6 月中考题有什么本质区别？</h2>
            <p>很多高分考生中考稳过但综评翻车，本质在于没搞清校测与中考的命题逻辑差异。</p>
          </div>
        </div>
        <div class="hs-tbl-scroll">
          <table class="zp-cmp-tbl">
            <thead>
              <tr><th>对比维度</th><th>6 月普通中考（全市统考）</th><th>5 月推荐生 / 综合评价校测（免中考）</th></tr>
            </thead>
            <tbody>
              <tr><td>命题主体</td><td>济南市教育局统一命题、统一阅卷</td><td>12 所试点高中<b>分别自主命题、自主阅卷</b>，风格各有侧重</td></tr>
              <tr><td>笔试科目</td><td>语150 + 数150 + 英150 + 物90 + 化60 + 体60（全科均衡）</td><td>聚焦核心主科（重点考<b>数学、物理、化学、语文、英语</b>；如山师附中分科学素养/人文社科方向，济外侧重外语与综合素养）</td></tr>
              <tr><td>题目难度与题型</td><td>约 70% 基础中档题 + 20% 提高题 + 10% 压轴题，重规范与零失误</td><td>基础送分题极少，<b>对标中考压轴题 + 约 20–30% 高中知识衔接/现学现用思维拓展题</b>，时间紧、重逻辑迁移与探究力</td></tr>
              <tr><td>面试环节</td><td>无面试</td><td><b>决定能否最终上岸的临门一脚！</b>涵盖无领导小组讨论、结构化问答、学科追问、英文即兴表达等</td></tr>
              <tr><td>录取划线口径</td><td>公布全市统一 660 分统招线与最低位次</td><td>${esc(POLICY.scorePolicyNote || "各校依据笔试+面试综合评价自主划线，官方仅公示拟录取名单，一般不对外公布统一笔试分数线。")}</td></tr>
            </tbody>
          </table>
        </div>
        <div class="zp-iv-grid">
          <div class="zp-iv-card"><b>面试高频考法 ①：2–3 分钟个人陈述与追问</b><p>切忌背诵千篇一律的模板！紧扣“我为什么适合贵校 + 一个真实的学科钻研/克服困难故事 + 高中规划”，考官常顺着你的简历现场深挖。</p></div>
          <div class="zp-iv-card"><b>面试高频考法 ②：无领导小组讨论（省实验/二中常见）</b><p>6–8 人围绕一道社会热点或开放性科学议题讨论 15–20 分钟。高分关键不是抢话压人，而是<b>推动讨论框架、倾听整合观点、清晰收尾总结</b>。</p></div>
          <div class="zp-iv-card"><b>面试高频考法 ③：学科思维现场快答</b><p>给一道生活物理现象、数学逻辑悖论或古诗文/时评短文，限时 3 分钟讲出思考路径——即使没立刻算完，只要<b>拆解逻辑严密</b>同样拿高分。</p></div>
          <div class="zp-iv-card"><b>面试高频考法 ④：英语口语与跨文化表达（济外/名校重点）</b><p>看图说话、英文热点观点陈述或师生全英文问答，平时坚持跟读本站英语真题听力与阅读文章，练就流畅自然的语感与清晰观点。</p></div>
        </div>
      </section>

      ${renderDossiersHTML()}

      <aside class="sc-note" style="margin-top:18px" aria-label="推荐生数据严谨声明">
        <b>数据严谨声明</b>
        <p>本频道 2026 年 12 所试点高中综合评价招生（原推荐生）1,392 名额、5 月 16–17 日测试窗口及各校报考门槛与笔面试说明均核自济南市教育局与各试点高中公开招生简章及主流官媒通报；个人通过把握度评估区间为结合官方名额、统招位次与等级硬门槛生成的备考决策参考，<b>并非官方承诺录取概率</b>。具体报名时间与细则请以每年 5 月上旬各校当年正式简章为准。</p>
      </aside>`;

    document.title = "济南推荐生 / 综合评价招生（免中考通道） - 泉城题库";
  }

  function refreshMapAndDossiers() {
    if (!rootEl) return;
    const a = rootEl.querySelector("#zpAtlas");
    if (a) a.outerHTML = zpMapHTML();
    const d = rootEl.querySelector("#zpDossiers");
    if (d) d.outerHTML = renderDossiersHTML();
  }

  function refreshEval() {
    if (!rootEl) return;
    const o = rootEl.querySelector("#zpEvalOut");
    if (o) o.innerHTML = renderEvalOutHTML();
  }

  function bindEvents() {
    if (bound) return;
    bound = true;
    let qt = 0;
    document.addEventListener("input", (e) => {
      if (!rootEl || !rootEl.contains(e.target)) return;
      if (e.target.id === "zpScoreRange" || e.target.id === "zpScoreNum") {
        S.score = Math.max(300, Math.min(660, Number(e.target.value) || 565));
        const r = rootEl.querySelector("#zpScoreRange"), n = rootEl.querySelector("#zpScoreNum");
        if (r && e.target !== r) r.value = S.score;
        if (n && e.target !== n) n.value = S.score;
        rootEl.querySelectorAll("[data-zp-preset]").forEach((b) => b.classList.toggle("on", Number(b.dataset.zpPreset) === S.score));
        refreshEval();
      } else if (e.target.id === "zpJSearch") {
        S.juniorQuery = e.target.value;
        clearTimeout(qt);
        qt = setTimeout(() => {
          const sel = rootEl.querySelector("#zpJunior"), H = getH();
          if (!sel || !H) return;
          const q = S.juniorQuery.trim().toLowerCase();
          const curJ = S.juniorId ? H.juniorById(S.juniorId) : null;
          const opts = H.juniorList().filter((j) => !q || j.name.toLowerCase().includes(q) || (j.shortName || "").toLowerCase().includes(q) || j.district.includes(q)).slice(0, 60);
          sel.innerHTML = `<option value="">不指定具体初中（按市区通用口径）</option>`
            + (curJ && !opts.some((x) => x.id === curJ.id) ? `<option value="${esc(curJ.id)}" selected>${esc(curJ.district)} · ${esc(curJ.name)}</option>` : "")
            + opts.map((j) => `<option value="${esc(j.id)}"${S.juniorId === j.id ? " selected" : ""}>${esc(j.district)} · ${esc(j.name)}</option>`).join("");
        }, 120);
      }
    });

    document.addEventListener("change", (e) => {
      if (!rootEl || !rootEl.contains(e.target)) return;
      if (e.target.id === "zpJunior") { S.juniorId = e.target.value; refreshEval(); }
    });

    document.addEventListener("click", (e) => {
      if (!rootEl || !rootEl.contains(e.target)) return;
      const pinEl = e.target.closest("[data-zp-map-pin]");
      if (pinEl) { e.preventDefault(); S.focusId = pinEl.dataset.zpMapPin; refreshMapAndDossiers(); return; }
      const distEl = e.target.closest("[data-zp-map-dist]");
      if (distEl) {
        const dn = distEl.dataset.zpMapDist;
        S.districtFilter = S.districtFilter === dn ? "" : dn;
        S.focusId = "";
        refreshMapAndDossiers(); return;
      }
      const b = e.target.closest("button");
      if (!b) return;
      const d = b.dataset;
      if ("zp3d" in d) { S.map3d = d.zp3d === "1"; refreshMapAndDossiers(); return; }
      if ("zpScope" in d) { S.districtFilter = ""; S.focusId = ""; S.mapScope = d.zpScope; refreshMapAndDossiers(); return; }
      if ("zpLocate" in d) {
        S.focusId = d.zpLocate;
        const sc = BY_ID.get(S.focusId);
        if (sc && S.districtFilter && S.districtFilter !== sc.district) S.districtFilter = sc.district;
        refreshMapAndDossiers();
        const a = rootEl.querySelector("#zpAtlas");
        if (a) a.scrollIntoView({ behavior: "smooth", block: "nearest" });
        return;
      }
      if ("zpUnfocus" in d) { S.focusId = ""; refreshMapAndDossiers(); return; }
      if ("zpTier" in d) { S.tierFilter = d.zpTier; refreshMapAndDossiers(); return; }
      if ("zpPickTarget" in d) {
        S.targetId = d.zpPickTarget;
        refreshEval();
        const bx = rootEl.querySelector("#zpRemedyBox");
        if (bx) bx.scrollIntoView({ behavior: "smooth", block: "nearest" });
        return;
      }
      if ("zpMoral" in d) { S.moral = d.zpMoral; renderPage(rootEl); return; }
      if ("zpBiogeo" in d) { S.bioGeo = d.zpBiogeo; renderPage(rootEl); return; }
      if ("zpPreset" in d) { S.score = Number(d.zpPreset); renderPage(rootEl); return; }
      if ("zpRank" in d) { S.rank = d.zpRank; renderPage(rootEl); return; }
      if ("zpStrength" in d) { S.strength = d.zpStrength; renderPage(rootEl); return; }
      if ("zpTime" in d) { S.timeLeft = d.zpTime; renderPage(rootEl); return; }
    });
    document.addEventListener("keydown", (e) => {
      if (!rootEl || !rootEl.contains(e.target) || (e.key !== "Enter" && e.key !== " ")) return;
      const t = e.target.closest("[data-zp-map-dist],[data-zp-map-pin]");
      if (t) { e.preventDefault(); t.click(); }
    });
  }

  async function render(el, queryStr) {
    rootEl = el;
    const H = getH();
    if (H && H.setInactive) H.setInactive();
    bindEvents();
    if (queryStr) {
      const p = new URLSearchParams(queryStr);
      if (p.has("junior")) S.juniorId = p.get("junior") || "";
      if (p.has("target")) S.targetId = p.get("target") || "";
      if (p.has("score")) S.score = Math.max(300, Math.min(660, Number(p.get("score")) || S.score));
    }
    if (!HS_RAW || !PILOTS.length) {
      el.innerHTML = `<div class="page-t"><div><h1>济南推荐生 · 综合评价招生</h1><p>正在加载 2026 年 12 所试点高中官方简章、3D 地图与通过把握度评估仪…</p></div></div><div class="x-load"><i></i></div>`;
      try { await ensureAllLoaded(); } catch {
        el.innerHTML = `<div class="page-t"><h1>济南推荐生 · 综合评价招生</h1></div><div class="empty"><h3>推荐生资料没有加载出来</h3><p>请检查网络连接后重试。</p><a class="btn btn-primary" href="#/schools/hs">前往高中学府</a></div>`;
        return;
      }
    }
    if (rootEl !== el) return;
    renderPage(el);
  }

  window.QCZongping = { render };
})();
