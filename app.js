/**
 * 泉城题库 · 首页与各栏目
 * 试卷（筛选、搜索）、专项练习、错题本、单词本、我的（收藏、记录、设置、备份）。
 * 每个页面都有自己的网址（#/、#/practice、#/wrong、#/vocab、#/me、#/p/<试卷>/<大题>/<题号>），返回键和收藏网址都有效。
 */
(function () {
  const E = window.QuanchengExamEngine, D = window.QCData, UI = window.QCUI, T = window.QCTopics, C = window.QCCore;
  const PAPERS = window.JINAN_PAPERS;
  const KEY = { fav: "quancheng_fav_p_v2", user: "quancheng_user_pref_v1", old: "quancheng_user_v2", prog: "quancheng_paper_prog_v1_", wrong: "quancheng_wrong_book_v1", prefs: "quancheng_exam_prefs_v1", vocab: "quancheng_vocab_v1" };
  const PAGE = 40;
  const view = document.getElementById("view"), vocabView = document.getElementById("vocabView");
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const load = (k, f) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? f : v; } catch { return f; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { UI.toast("浏览器存储空间满了，这次没有保存上"); } };
  const svg = (d, w) => `<svg viewBox="0 0 24 24" width="${w || 22}" height="${w || 22}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const SEARCH = svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', 20);

  // ==================== 试卷信息 ====================
  const JR_GRADES = ["七年级", "八年级", "九年级"];
  const HS_GRADES = ["高一", "高二", "高三"];
  const GRADES = [...JR_GRADES, ...HS_GRADES];
  const matchGrade = (g, f) => !f || (f === "初中" ? JR_GRADES.includes(g) : f === "高中" ? HS_GRADES.includes(g) : g === f);
  const SUBJECTS = ["数学", "英语", "语文", "物理", "化学", "历史", "道法", "地理", "生物"];
  const TYPES = [["mid", "期中"], ["final", "期末"], ["mock", "一模二模"], ["zk", "中考真题"], ["other", "月考和单元"]];
  const DISTRICTS = ["历下区", "市中区", "槐荫区", "天桥区", "历城区", "高新区", "章丘区", "长清区", "莱芜区", "济阳区", "钢城区", "商河县", "平阴县", "济南市统考", "山东省实验中学"];
  const districtsOf = (p) => (Array.isArray(p.districts) && p.districts.length ? p.districts : String(p.district || "").split(/[\/、&·，,]+/)).map((d) => { const v = String(d).trim(); return v === "济南市" || v === "济南统考" ? "济南市统考" : v; }).filter(Boolean);
  function typeOf(p) {
    const s = `${p.title} ${p.shortTitle || ""} ${p.examType || ""} ${p.term || ""}`;
    if (/中考真题|中考.{0,6}官方真题|年济南(?:市)?中考|年济南市.{0,8}中考(?:真题|试)/.test(s) && !/[一二三]模|模拟|适应/.test(s)) return "zk";
    if (/[一二三]模|[一二三]诊|模拟|学业水平|适应性|中考|诊断/.test(s)) return "mock";
    if (/期末/.test(s)) return "final";
    if (/期中/.test(s)) return "mid";
    return "other";
  }
  // 考试时间：examDate / 标题里的年月
  function monthOf(p) {
    const m = `${p.examDate || ""} ${p.title}`.match(/(20\d\d)\s*[年.\-/]\s*(\d{1,2})(?!\d)/);
    if (m && +m[2] >= 1 && +m[2] <= 12) return +m[1] * 100 + +m[2];
    const y = +p.year || 2000, s = `${p.examDate || ""} ${p.term || ""} ${p.title}`;
    return y * 100 + (/中考真题/.test(s) ? 6 : /二模/.test(s) ? 5 : /一模/.test(s) ? 4 : /下.*期末|期末.*下/.test(s) ? 7 : /下.*期中|期中.*下/.test(s) ? 4 : /期末/.test(s) ? 1 : /期中/.test(s) ? 11 : 6);
  }
  // 列表标题：去掉年月（已按月份分组）和“真题卷”之类的尾巴，学期写全
  function rowTitle(p) {
    let t = E.cleanPaperTitle(p.title).replace(/^(?:20\d\d)\s*(?:年\s*\d{1,2}\s*月|[.]\d{1,2})\s*/, "").replace(/（上）|\(上\)/g, "上学期").replace(/（下）|\(下\)/g, "下学期").replace(/学期上册|上册学期/g, "上学期");
    t = t.replace(/^20\d\d\s*年?\s*(?=济南|.{2}[区县])/, "").replace(/[（(](?:20\d\d[-—]20\d\d\s*学年|20\d\d[.年]\d{1,2}(?:[.月]\d{0,2}日?)?|20\d\d)[）)]/g, "");
    t = t.replace(/(?:真题卷|试题卷|真题|试题|试卷)(?=（|$)/, "").replace(/^济南市(?=.{2,3}[区县])/, "").trim();
    return C.typo(t.length < 5 ? E.cleanPaperTitle(p.title) : t);
  }
  const meta = new Map();
  function info(p) {
    let m = meta.get(p.id);
    if (m) return m;
    const dm = monthOf(p), y = Math.floor(dm / 100), mo = dm % 100;
    m = { month: dm, type: typeOf(p), ds: districtsOf(p), title: rowTitle(p) };
    const g = p.grade, gi = GRADES.indexOf(g), num = ["7", "8", "9"][gi] || "", cn = ["七", "八", "九"][gi] || g, cz = ["初一", "初二", "初三"][gi] || g;
    const down = mo >= 2 && mo <= 7, term = down ? "下" : "上", yy = String(y).slice(2);
    const base = [p.title, p.shortTitle, p.schoolYear, p.examDate, p.examType, p.term, p.subject, p.subject === "道法" ? "道德与法治 政治" : "", (p.f || "").includes("l") ? "含听力 听力录音" : "", g, m.ds.join(" "), m.ds.map((d) => d.replace(/[区县]$/, "")).join(" "), cz, `${cn}${term}`, `${cz}${term}`, `${num}${term}`, `${g}${term}学期`, `${y}年${mo}月`, `${y}.${mo}`, `${yy}.${mo}`, `${y}.${String(mo).padStart(2, "0")}`, `${yy}.${String(mo).padStart(2, "0")}`, `${y}年`, (TYPES.find((t) => t[0] === m.type) || [])[1]].join(" ").toLowerCase();
    m.hay = base + " " + base.replace(/[\s·\-—_,，、。()（）\[\]【】]/g, "");
    meta.set(p.id, m);
    return m;
  }
  const WORDS = /历下|市中|槐荫|天桥|历城|高新|章丘|莱芜|商河|济阳|长清|钢城|平阴|育英|稼轩|省实验|山师附|东南片区|济南|[七八九]年级|[七八九][上下]|初[一二三][上下]?|高[一二三][上下]?|初中|高中|[上下]学期|[上下]册|英语|数学|物理|语文|化学|生物|地理|历史|道德与法治|道法|政治|含?听力(?:录音)?|期中|期末|[一二三]模|[一二三]诊|诊断|模拟|适应性|中考|高考|月考|统考|单元|u\d+|(?:20)?2\d\.\d{1,2}|20\d\d年?|\d{1,2}月/g;
  function matches(hay, kw) {
    const norm = kw.toLowerCase().replace(/([789])(?=年级|上|下)/g, (m) => ({ 7: "七", 8: "八", 9: "九" }[m])).replace(/初中|真题|试题|试卷|卷子/g, " ");
    return norm.split(/[\s,，、+/]+/).filter(Boolean).every((tk) => {
      if (hay.includes(tk)) return true;
      const c = tk.replace(/[\s·\-—_,，、。()（）\[\]【】]/g, "");
      if (c && hay.includes(c)) return true;
      const parts = c.match(WORDS);
      return Boolean(parts && parts.length && parts.join("").length >= c.replace(/[区县市的]/g, "").length - 1 && parts.every((x) => hay.includes(x)));
    });
  }

  // ==================== 状态 ====================
  const old = load(KEY.old, null);
  const me = Object.assign({ grade: (old && GRADES.includes(old.grade) && old.grade) || "", district: "" }, load(KEY.user, {}));
  let favs = new Set((load(KEY.fav, []) || []).map(String));
  const F = { q: "", grade: me.grade || "", subject: "", type: "", district: me.district || "", year: "", sort: "new", n: PAGE };
  const W = { subject: "", show: "todo", n: 30, open: new Set() };
  const FV = { tab: "q", subject: "", grade: "", q: "", n: 30, open: new Set() };
  const R = { subject: "数学", grade: me.grade || "九年级", size: 10 };
  const progOf = (id) => load(KEY.prog + id, null);
  const started = (g) => g && ((g.answeredCount || 0) > 0 || g.submitted);
  const pct = (g) => { const n = g.gradableCount === undefined ? g.totalCount : g.gradableCount; return n ? Math.round(((g.correctCount || 0) / n) * 100) : null; };

  // ==================== 试卷列表 ====================
  function status(p) {
    const g = progOf(p.id);
    if (!started(g)) return '<span class="st"></span>';
    if (g.submitted) { const v = pct(g); return v === null ? '<span class="st">已做完</span>' : `<span class="st"><b>${v}%</b>正确率</span>`; }
    return `<span class="st going"><b>${g.answeredCount}/${g.totalCount}</b>做到这里</span>`;
  }
  function row(p) {
    const m = info(p), [q, w] = p.n || [C.getPaperMetaCounts(p).qCount, 0], fav = favs.has(p.id), f = p.f || "";
    const isHs = HS_GRADES.includes(p.grade);
    const tags = [isHs ? { t: `高中 · ${p.grade}`, c: "tag-hs" } : null, f.includes("l") ? { t: "含听力", c: "tag-listen" } : null, f.includes("s") ? { t: p.subject === "语文" ? "逐题精讲" : "分步解答" } : null, f.includes("t") ? { t: "逐句翻译" } : null, f.includes("p") ? { t: "部分答案待补" } : null].filter(Boolean);
    return `<li class="prow s-${esc(p.subject)}"><span class="subj">${esc(p.subject)}</span>
      <div><h3><a href="#/p/${esc(p.id)}">${esc(m.title)}</a></h3>
        <p class="meta"><span>${q} 题${w ? "，含作文" : ""}</span>${p.duration ? `<span>${p.duration} 分钟</span>` : ""}${p.totalScore ? `<span>${p.totalScore} 分</span>` : ""}${tags.map((x) => `<em${x.c ? ` class="${x.c}"` : ""}>${x.t}</em>`).join("")}</p></div>
      <div class="pst">${status(p)}<button type="button" class="x-ic" data-dl="${esc(p.id)}" aria-label="下载《${esc(m.title)}》" title="下载 Word">${E.ICO.down}</button><button type="button" class="x-ic ${fav ? "fav" : ""}" data-fav="${esc(p.id)}" aria-pressed="${fav}" aria-label="${fav ? "取消收藏" : "收藏"}《${esc(m.title)}》" title="${fav ? "取消收藏" : "收藏"}">${E.ICO.star}</button></div></li>`;
  }
  const pass = (p, skip) => {
    const m = info(p);
    return (skip === "grade" || matchGrade(p.grade, F.grade)) && (skip === "subject" || !F.subject || p.subject === F.subject) && (skip === "type" || !F.type || m.type === F.type)
      && (skip === "district" || !F.district || m.ds.includes(F.district)) && (skip === "year" || !F.year || (F.year === "old" ? Math.floor(m.month / 100) < 2025 : Math.floor(m.month / 100) === +F.year)) && (!F.q.trim() || matches(m.hay, F.q.trim()));
  };
  function filtered() {
    const l = PAPERS.filter((p) => pass(p));
    const gi = (p) => GRADES.indexOf(p.grade), si = (p) => SUBJECTS.indexOf(p.subject);
    return l.sort((a, b) => (F.sort === "old" ? info(a).month - info(b).month : info(b).month - info(a).month) || gi(b) - gi(a) || si(a) - si(b) || info(a).title.localeCompare(info(b).title, "zh"));
  }
  function listHTML() {
    const list = filtered();
    if (!list.length) return `<div class="lhead"><span>没有符合条件的试卷</span></div><div class="empty"><h3>换个条件试试</h3><p>可以只留一两个条件，或者换个说法搜索，比如“历下 八下 物理”。</p><button type="button" class="btn btn-primary" data-reset>清空条件</button></div>`;
    const groups = [];
    list.slice(0, F.n).forEach((p) => { const m = info(p).month; if (!groups.length || groups[groups.length - 1].m !== m) groups.push({ m, l: [] }); groups[groups.length - 1].l.push(p); });
    const any = F.q.trim() || F.grade || F.subject || F.type || F.district || F.year;
    return `<div class="lhead"><span><b>${list.length}</b> 套试卷${any ? '<button type="button" class="btn-link" data-reset>清空条件</button>' : ""}</span><select data-sort aria-label="排序"><option value="new"${F.sort === "new" ? " selected" : ""}>最新在前</option><option value="old"${F.sort === "old" ? " selected" : ""}>最早在前</option></select></div>
      ${groups.map((g) => `<h2 class="month">${Math.floor(g.m / 100)} 年 ${g.m % 100} 月</h2><ul class="plist">${g.l.map(row).join("")}</ul>`).join("")}
      ${list.length > F.n ? `<div class="more"><button type="button" class="btn btn-lg" data-more>再看 ${Math.min(PAGE, list.length - F.n)} 套</button></div>` : ""}`;
  }
  function filterHTML() {
    const cnt = (k, v) => PAPERS.reduce((n, p) => { const m = info(p); if (!pass(p, k)) return n; const y = Math.floor(m.month / 100); return n + (k === "grade" ? matchGrade(p.grade, v) : k === "subject" ? p.subject === v : k === "type" ? m.type === v : k === "district" ? m.ds.includes(v) : v === "old" ? y < 2025 : y === +v); }, 0);
    const years = [...new Set(PAPERS.map((p) => Math.floor(info(p).month / 100)))].filter((y) => y >= 2025).sort((a, b) => b - a).map((y) => [String(y), String(y)]);
    const gBtn = (v, t, extraCls) => { const n = cnt("grade", v); return `<button type="button" class="${extraCls ? extraCls + " " : ""}${F.grade === v ? "on" : n ? "" : "none"}" data-f="grade" data-v="${esc(v)}" aria-pressed="${F.grade === v}" title="${n} 套">${esc(t)}</button>`; };
    const jrHas = JR_GRADES.filter((g) => PAPERS.some((p) => p.grade === g));
    const hsHas = HS_GRADES.filter((g) => PAPERS.some((p) => p.grade === g));
    const gradeRow = `<div class="frow"><span>年级</span><div class="fopts" role="group" aria-label="年级"><button type="button" class="${F.grade ? "" : "on"}" data-f="grade" data-v="">全部</button>${jrHas.length ? `${hsHas.length ? gBtn("初中", "初中", "f-stage") : ""}${jrHas.map((g) => gBtn(g, g)).join("")}` : ""}${hsHas.length ? `<span class="f-sep" aria-hidden="true"></span>${gBtn("高中", "高中", "f-stage is-hs")}${hsHas.map((g) => gBtn(g, g)).join("")}` : ""}</div></div>`;
    const rowF = (k, name, opts, ext) => `<div class="frow ${ext ? "ext" : ""}"><span>${name}</span><div class="fopts" role="group" aria-label="${name}"><button type="button" class="${F[k] ? "" : "on"}" data-f="${k}" data-v="">全部</button>${opts.map(([v, t]) => { const n = cnt(k, v); return `<button type="button" class="${F[k] === v ? "on" : n ? "" : "none"}" data-f="${k}" data-v="${esc(v)}" aria-pressed="${F[k] === v}" title="${n} 套">${esc(t)}</button>`; }).join("")}</div></div>`;
    const has = (arr, get) => arr.filter((v) => PAPERS.some((p) => get(p) === v || (Array.isArray(get(p)) && get(p).includes(v)))).map((v) => [v, v]);
    const ext = [F.type, F.district, F.year].filter(Boolean).length;
    return gradeRow + rowF("subject", "学科", has(SUBJECTS, (p) => p.subject)) + rowF("type", "考试", TYPES, 1) + rowF("district", "地区", has(DISTRICTS, (p) => info(p).ds).map(([v]) => [v, v.replace(/统考$/, "统考")]), 1) + rowF("year", "年份", [...years, ["old", "更早"]], 1)
      + `<button type="button" class="btn-link f-more only-m" data-fmore>${E.ICO.chev}考试、地区、年份${ext ? `（已选 ${ext}）` : ""}</button>`;
  }
  function going() {
    const l = [];
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith(KEY.prog)) { const p = D.get(k.slice(KEY.prog.length)), g = load(k, null); if (p && g && !g.submitted && g.answeredCount > 0) l.push([p, g]); } }
    return l.sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0)).slice(0, 3);
  }
  const pad2 = (n) => String(n).padStart(2, "0");
  const WEEK_ZH = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  function fmtShortTime(ts) {
    if (!ts) return "";
    const d = new Date(ts), now = new Date();
    const hm = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
    if (d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate()) return `今天 ${hm}`;
    const yest = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    if (d.getFullYear() === yest.getFullYear() && d.getMonth() === yest.getMonth() && d.getDate() === yest.getDate()) return `昨天 ${hm}`;
    return d.getFullYear() === now.getFullYear() ? `${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${hm}` : `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${hm}`;
  }
  function fmtFullDateTime(ts) {
    if (!ts) return "未记录时间";
    const d = new Date(ts);
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  }
  function dayKeyOf(ts) {
    if (!ts) return "0000-00-00";
    const d = new Date(ts);
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }
  function dayLabelOf(key) {
    if (key === "0000-00-00") return "更早记录（未记录具体时间）";
    const [y, m, dd] = key.split("-").map(Number);
    const d = new Date(y, m - 1, dd), now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffDays = Math.round((today - d) / 86400000);
    const prefix = diffDays === 0 ? "今天 · " : diffDays === 1 ? "昨天 · " : diffDays === 2 ? "前天 · " : "";
    return `${prefix}${y} 年 ${m} 月 ${dd} 日（${WEEK_ZH[d.getDay()]}）`;
  }
  function fmtRelHint(ts) {
    if (!ts) return "";
    const diff = Date.now() - ts;
    if (diff < 0) return "";
    if (diff < 60000) return "刚刚";
    if (diff < 3600000) return `${Math.floor(diff / 60000)} 分钟前`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)} 小时前`;
    return "";
  }
  function collectHistory() {
    const list = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith(KEY.prog)) continue;
      const pid = k.slice(KEY.prog.length), p = D.get(pid), g = load(k, null);
      if (!p || !started(g)) continue;
      const m = info(p);
      list.push({
        uid: `live:${pid}`,
        kind: "paper",
        archived: false,
        paperId: pid,
        paper: p,
        title: m.title,
        subject: p.subject || "",
        grade: p.grade || "",
        district: p.district || "",
        answeredCount: g.answeredCount || 0,
        totalCount: g.totalCount || (p.n ? p.n[0] : 0),
        gradableCount: g.gradableCount,
        correctCount: g.correctCount || 0,
        elapsedSec: g.elapsedSec || 0,
        submitted: Boolean(g.submitted),
        updatedAt: Number(g.updatedAt) || 0
      });
    }
    const logs = E.getHistoryLog ? E.getHistoryLog() : [];
    logs.forEach((it) => {
      if (!it) return;
      if (it.kind === "virtual") {
        list.push({
          uid: `log:${it.id}`,
          logId: it.id,
          kind: "virtual",
          archived: false,
          paperId: "",
          title: it.title || "专项练习",
          subject: it.subject || "",
          grade: it.grade || "",
          district: "",
          answeredCount: it.answeredCount || 0,
          totalCount: it.totalCount || 0,
          gradableCount: it.gradableCount,
          correctCount: it.correctCount || 0,
          elapsedSec: it.elapsedSec || 0,
          submitted: Boolean(it.submitted),
          updatedAt: Number(it.updatedAt) || 0,
          items: Array.isArray(it.items) ? it.items : []
        });
      } else if (it.paperId) {
        const p = D.get(it.paperId);
        if (!p) return;
        const m = info(p);
        list.push({
          uid: `log:${it.id}`,
          logId: it.id,
          kind: "paper",
          archived: true,
          paperId: it.paperId,
          paper: p,
          title: m.title,
          subject: p.subject || "",
          grade: p.grade || "",
          district: p.district || "",
          answeredCount: it.answeredCount || 0,
          totalCount: it.totalCount || (p.n ? p.n[0] : 0),
          gradableCount: it.gradableCount,
          correctCount: it.correctCount || 0,
          elapsedSec: it.elapsedSec || 0,
          submitted: Boolean(it.submitted),
          updatedAt: Number(it.updatedAt) || 0
        });
      }
    });
    return list.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  }
  const CLOCK_ICO = '<svg class="i" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3.2 2"/></svg>';
  function drawPapers() {
    const g = going();
    const histAll = collectHistory();
    const cards = g.length
      ? g.map(([p, x]) => {
          const tStr = fmtShortTime(x.updatedAt);
          const ratio = x.totalCount ? Math.min(100, Math.round((x.answeredCount / x.totalCount) * 100)) : 0;
          return `<a href="#/p/${esc(p.id)}"><b>${esc(info(p).title)}</b><div class="x-track"><i style="width:${ratio}%"></i></div><span>已答 ${x.answeredCount}/${x.totalCount}${tStr ? ` · ${esc(tStr)}` : ""}<em>继续</em></span></a>`;
        })
      : histAll.slice(0, 3).map((it) => {
          const tStr = fmtShortTime(it.updatedAt);
          const ratio = it.totalCount ? Math.min(100, Math.round((it.answeredCount / it.totalCount) * 100)) : 100;
          const acc = pct(it);
          const lbl = it.submitted ? (acc === null ? "已交卷" : `已交卷 · ${acc}%`) : `已答 ${it.answeredCount}/${it.totalCount}`;
          const href = it.kind === "paper" ? `#/p/${esc(it.paperId)}` : "#/history";
          return `<a href="${href}"><b>${esc(it.title)}</b><div class="x-track"><i style="width:${ratio}%"></i></div><span>${esc(lbl)}${tStr ? ` · ${esc(tStr)}` : ""}<em>${it.kind === "paper" ? (it.submitted ? "回顾" : "继续") : "查看"}</em></span></a>`;
        });
    const moreCard = `<a class="cont-more" href="#/history" aria-label="查看全部 ${histAll.length} 条做题历史">${CLOCK_ICO}<div><b>更多历史</b><span>全部 ${histAll.length} 条记录<em>查看 →</em></span></div></a>`;
    view.innerHTML = `<h1 class="sr">济南初中真题</h1>
      <div class="search">${SEARCH}<input type="search" id="q" value="${esc(F.q)}" placeholder="搜试卷，比如：历下 八下 物理 期中" autocomplete="off" enterkeyhint="search" aria-label="搜索试卷" /><button type="button" class="x-ic ${F.q ? "" : "hidden"}" data-clearq aria-label="清空搜索">${E.ICO.x}</button></div>
      <div class="filters" id="filters">${filterHTML()}</div>
      ${histAll.length ? `<section id="going"><div class="sec-h-row"><h2 class="sec-h">${g.length ? "接着做" : "最近做过"}<small>共 ${histAll.length} 条记录</small></h2><a class="sec-more-link" href="#/history">更多历史 →</a></div><div class="cont has-more cont-n-${cards.length}">${cards.join("")}${moreCard}</div></section>` : ""}
      <div id="list">${listHTML()}</div>`;
  }

  // ==================== 完整做题历史时间轴（#/history） ====================
  const H = { status: "", subject: "", q: "", sort: "new", n: 50 };
  function drawHistory() {
    const all = collectHistory();
    const goingCnt = all.filter((x) => !x.submitted && !x.archived).length;
    const doneCnt = all.filter((x) => x.submitted).length;
    const virtCnt = all.filter((x) => x.kind === "virtual").length;
    const totalAns = all.reduce((n, x) => n + (x.answeredCount || 0), 0);
    const subs = [...new Set(all.map((x) => x.subject).filter(Boolean))].sort((a, b) => {
      const ia = SUBJECTS.indexOf(a), ib = SUBJECTS.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
    const kw = H.q.trim().toLowerCase();
    const filtered = all.filter((it) => {
      if (H.status === "going" && (it.submitted || it.archived)) return false;
      if (H.status === "done" && !it.submitted) return false;
      if (H.status === "virtual" && it.kind !== "virtual") return false;
      if (H.subject && it.subject !== H.subject) return false;
      if (kw) {
        const hay = `${it.title} ${it.subject} ${it.grade} ${it.district} ${fmtFullDateTime(it.updatedAt)} ${dayLabelOf(dayKeyOf(it.updatedAt))}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
    if (H.sort === "old") filtered.sort((a, b) => (a.updatedAt || 0) - (b.updatedAt || 0));

    const shown = filtered.slice(0, H.n);
    const groups = [];
    shown.forEach((it) => {
      const dk = dayKeyOf(it.updatedAt);
      if (!groups.length || groups[groups.length - 1].key !== dk) groups.push({ key: dk, items: [] });
      groups[groups.length - 1].items.push(it);
    });
    const hasFilter = Boolean(H.status || H.subject || H.q.trim());

    const rowHTML = (it) => {
      const acc = pct(it);
      const ratio = it.totalCount ? Math.min(100, Math.round((it.answeredCount / it.totalCount) * 100)) : (it.submitted ? 100 : 0);
      const d = it.updatedAt ? new Date(it.updatedAt) : null;
      const hm = d ? `${pad2(d.getHours())}:${pad2(d.getMinutes())}` : "--:--";
      const rel = fmtRelHint(it.updatedAt);
      const min = it.elapsedSec ? Math.max(1, Math.round(it.elapsedSec / 60)) : 0;
      const dotCls = it.archived ? "is-arch" : it.submitted ? "is-done" : "is-going";
      const stBadge = it.kind === "virtual"
        ? `<span class="hist-st is-virt">专项练习${acc !== null ? ` · 正确率 ${acc}%` : ""}</span>`
        : it.archived
          ? `<span class="hist-st is-arch">${it.submitted ? `历史已交卷${acc !== null ? ` · ${acc}%` : ""}` : "历史重做前记录"}</span>`
          : it.submitted
            ? `<span class="hist-st is-done">已交卷${acc !== null ? ` · 正确率 ${acc}%` : ""}</span>`
            : `<span class="hist-st is-going">进行中 · ${ratio}%</span>`;
      const subjCls = it.subject ? ` s-${esc(it.subject)}` : "";
      const titleNode = it.kind === "paper"
        ? `<h3><a href="#/p/${esc(it.paperId)}">${esc(it.title)}</a></h3>`
        : `<h3><button type="button" class="hist-title-btn" data-h-replay="${esc(it.logId)}">${esc(it.title)}</button></h3>`;
      const primaryAct = it.kind === "paper"
        ? `<a class="btn btn-primary btn-sm" href="#/p/${esc(it.paperId)}">${it.archived ? "打开本卷 →" : it.submitted ? "查看解析 →" : "继续做题 →"}</a>`
        : `<button type="button" class="btn btn-primary btn-sm" data-h-replay="${esc(it.logId)}">再做这套题 →</button>`;
      const redoAct = it.kind === "paper"
        ? `<button type="button" class="btn btn-sm" data-h-redo="${esc(it.paperId)}">重新做一遍</button>`
        : "";
      const delAct = it.logId
        ? `<button type="button" class="x-ic hist-del" data-h-del="${esc(it.logId)}" title="删除此条历史记录" aria-label="删除此条历史记录">${E.ICO.x}</button>`
        : "";
      return `<li class="hist-item ${dotCls}${subjCls}">
        <div class="hist-time" title="${esc(fmtFullDateTime(it.updatedAt))}">
          <span class="hist-dot" aria-hidden="true"></span>
          <time>${hm}</time>
          ${rel ? `<em>${esc(rel)}</em>` : ""}
        </div>
        <div class="hist-card">
          <div class="hist-main">
            <div class="hist-badges">
              ${it.subject ? `<span class="hist-subj">${esc(it.subject)}</span>` : ""}
              ${it.grade ? `<span class="hist-meta-pill">${esc(it.grade)}</span>` : ""}
              ${it.district ? `<span class="hist-meta-pill">${esc(it.district)}</span>` : ""}
              ${stBadge}
            </div>
            ${titleNode}
            <div class="hist-prog-row">
              <div class="x-track"><i style="width:${ratio}%"></i></div>
              <span class="hist-prog-txt">已答 <b>${it.answeredCount}/${it.totalCount}</b> 题${min ? ` · 用时 ${min} 分钟` : ""} · ${esc(fmtFullDateTime(it.updatedAt))}</span>
            </div>
          </div>
          <div class="hist-acts">${primaryAct}${redoAct}${delAct}</div>
        </div>
      </li>`;
    };

    view.innerHTML = `<div class="page-t hist-head">
        <div>
          <a class="hist-back" href="#/">← 返回试卷首页</a>
          <h1>做题历史</h1>
          <p>按具体日期与时间竖向记录你做过的每一套试卷和专项练习，点击任意记录即可继续作答、查看解析或重新再做。</p>
        </div>
      </div>
      <div class="stats hist-stats">
        <div><b>${all.length}</b><span>全部做题记录</span></div>
        <div><b>${goingCnt}</b><span>进行中（待续）</span></div>
        <div><b>${doneCnt}</b><span>已完成交卷</span></div>
        <div><b>${totalAns.toLocaleString("en-US")}</b><span>累计答过题数</span></div>
      </div>
      ${all.length ? `
        <div class="hist-bar panel">
          <div class="hist-search-wrap">
            ${SEARCH}
            <input type="search" id="hSearch" value="${esc(H.q)}" placeholder="搜试卷名、学科、区县或日期（如：物理、历下、2026-12）" autocomplete="off" />
            <button type="button" class="x-ic ${H.q ? "" : "hidden"}" data-h-clearq aria-label="清空搜索">${E.ICO.x}</button>
          </div>
          <div class="hist-filters">
            <div class="fopts" role="group" aria-label="状态筛选">
              <button type="button" class="${!H.status ? "on" : ""}" data-h="status" data-v="">全部(${all.length})</button>
              <button type="button" class="${H.status === "going" ? "on" : ""}" data-h="status" data-v="going">进行中(${goingCnt})</button>
              <button type="button" class="${H.status === "done" ? "on" : ""}" data-h="status" data-v="done">已交卷(${doneCnt})</button>
              ${virtCnt ? `<button type="button" class="${H.status === "virtual" ? "on" : ""}" data-h="status" data-v="virtual">专项练习(${virtCnt})</button>` : ""}
            </div>
            ${subs.length > 1 ? `<div class="fopts" role="group" aria-label="学科筛选">
              <button type="button" class="${!H.subject ? "on" : ""}" data-h="subject" data-v="">全部学科</button>
              ${subs.map((s) => `<button type="button" class="${H.subject === s ? "on" : ""}" data-h="subject" data-v="${esc(s)}">${esc(s)}</button>`).join("")}
            </div>` : ""}
            <div class="hist-sort-box">
              <select data-h-sort aria-label="时间排序">
                <option value="new"${H.sort === "new" ? " selected" : ""}>最新时间在前</option>
                <option value="old"${H.sort === "old" ? " selected" : ""}>最早时间在前</option>
              </select>
            </div>
          </div>
        </div>
        ${groups.length ? `<div class="hist-timeline">${groups.map((g) => `
          <section class="hist-day">
            <div class="hist-day-hd"><h2>${esc(dayLabelOf(g.key))}</h2><span>${g.items.length} 条记录</span></div>
            <ol class="hist-list">${g.items.map(rowHTML).join("")}</ol>
          </section>`).join("")}</div>
          ${filtered.length > H.n ? `<div class="more"><button type="button" class="btn btn-lg" data-h-more>加载更多历史（还有 ${filtered.length - H.n} 条）</button></div>` : ""}`
        : `<div class="empty"><h3>没有符合条件的做题记录</h3><p>换个筛选条件或关键词试试。</p>${hasFilter ? '<button type="button" class="btn btn-primary" data-h-reset>查看全部历史</button>' : ""}</div>`}
      ` : `<div class="empty"><h3>还没有做题历史</h3><p>开始做任意一套济南真题或专项练习后，系统会自动按日期和时间记录你的每一步进度。</p><a class="btn btn-primary" href="#/">去挑一套真题开刷 →</a></div>`}`;
  }
  const refreshList = (filters) => { const l = $("#list"); if (!l) return; if (filters !== false) { const f = $("#filters"), pos = [...f.querySelectorAll(".fopts")].map((x) => x.scrollLeft); f.innerHTML = filterHTML(); f.querySelectorAll(".fopts").forEach((x, i) => { x.scrollLeft = pos[i]; }); } l.innerHTML = listHTML(); };

  // ==================== 专项练习 ====================
  let bank = null;
  async function drawPractice() {
    view.innerHTML = `<div class="page-t"><div><h1>专项练习</h1><p>题目都来自本站真题，随机抽取，优先出你没做过的。遇到错题点每题下方的红圈 ✕ 手动收入错题本，好题可点小星星收藏。</p></div></div><div id="pr"><div class="x-load"><i></i></div></div>`;
    if (!bank) { try { bank = await D.bank(); } catch { $("#pr").innerHTML = '<div class="empty"><h3>练习目录没有加载出来</h3><button type="button" class="btn btn-primary" data-retry-pr>重新加载</button></div>'; return; } }
    if (!$("#pr")) return;
    const units = {};
    const en = (s) => s === "英语";
    bank.r.forEach((r) => { const p = D.get(bank.p[r[0]]); if (p && p.subject === R.subject && p.grade === R.grade) units[bank.t[r[3]]] = (units[bank.t[r[3]]] || 0) + 1; });
    const subs = SUBJECTS.filter((s) => ["数学", "物理", "英语", "语文", "化学"].includes(s));
    const G = R.subject === "数学" ? T.MATH : R.subject === "物理" ? T.PHYS : null;
    const groups = [];
    if (G) G.forEach(([t, g]) => { if (!units[t]) return; let x = groups.find((y) => y.g === g); if (!x) groups.push((x = { g, l: [] })); x.l.push(t); });
    else groups.push({ g: "", l: Object.keys(units).sort((a, b) => units[b] - units[a]) });
    const seg = (k, arr) => `<div class="fopts">${arr.map(([v, t]) => `<button type="button" class="${String(R[k]) === String(v) ? "on" : ""}" data-r="${k}" data-v="${v}">${t}</button>`).join("")}</div>`;
    const prJr = JR_GRADES.filter((g) => PAPERS.some((p) => p.grade === g && p.subject === R.subject));
    const prHs = HS_GRADES.filter((g) => PAPERS.some((p) => p.grade === g && p.subject === R.subject));
    const prGradeHTML = `<div class="fopts">${prJr.map((g) => `<button type="button" class="${R.grade === g ? "on" : ""}" data-r="grade" data-v="${g}">${g}</button>`).join("")}${prHs.length ? `<span class="f-sep" aria-hidden="true"></span><span class="f-grp-tag is-hs">高中</span>${prHs.map((g) => `<button type="button" class="${R.grade === g ? "on" : ""}" data-r="grade" data-v="${g}">${g}</button>`).join("")}` : ""}</div>`;
    $("#pr").innerHTML = `<div class="filters">
        <div class="frow"><span>学科</span>${seg("subject", subs.map((s) => [s, s]))}</div>
        <div class="frow"><span>年级</span>${prGradeHTML}</div>
        ${en(R.subject) ? "" : `<div class="frow"><span>题数</span>${seg("size", [[5, "5 题"], [10, "10 题"], [20, "20 题"]])}</div>`}</div>
      ${groups.some((g) => g.l.length) ? `<div class="panel">${groups.map((g) => `<div class="tg">${g.g ? `<h3>${esc(g.g)}</h3>` : ""}<div class="topics">${g.l.map((t) => `<button type="button" data-topic="${esc(t)}">${esc(t)}<i>${units[t]} ${en(R.subject) ? "篇" : "题"}</i></button>`).join("")}</div></div>`).join("")}</div>` : '<div class="empty"><h3>这个年级暂时没有这一科的题</h3><p>换个年级看看。</p></div>'}`;
  }

  const baseNum = (n) => String(n).match(/^\d+/)?.[0] || String(n);
  // 把若干道题组成一份临时练习卷。want：[{ paperId, secId, num }]；num 为空表示整篇（英语阅读、完形等）
  async function buildVirtual(title, want, opt) {
    const ids = [...new Set(want.map((w) => w.paperId))];
    await Promise.all(ids.map((id) => D.load(id).catch(() => null)));
    const secs = [], loose = {}, used = new Set();
    let no = 0;
    const clone = (p, s, q) => {
      no += 1;
      const c = Object.assign({}, q, { num: String(no), from: { paperId: p.id, secId: s.id, num: q.num, title: p.shortTitle || p.title, secTitle: s.title } });
      const v = C.getQuestionVisualId(p, s, q), a = C.getAnswerVisualId(p, s, q), o = C.getOptionVisualMap(p, s, q);
      if (v) c.imageId = v; if (a) c.answerVisual = a; if (o) c._optionVisuals = o;
      return c;
    };
    want.forEach((w) => {
      const p = D.get(w.paperId), s = p && (p.sections || []).find((x) => x.id === w.secId);
      if (!s) return;
      const whole = s.passage || s.optionBank || C.getSectionVisualId(p, s) || w.num === "" || p.subject === "英语";
      const qs = (s.questions || []).filter((q) => q.mode !== "draw" && String(q.answer || "").trim());
      if (whole) {
        const k = `${p.id}|${s.id}`;
        if (used.has(k)) return; used.add(k);
        const pick = opt && opt.only ? qs.filter((q) => want.some((x) => x.paperId === p.id && x.secId === s.id && String(x.num) === String(q.num))) : qs;
        if (!pick.length) return;
        const map = {}, qq = pick.map((q) => { const c = clone(p, s, q); map[String(q.num)] = c.num; return c; });
        const re = (t) => (typeof t === "string" ? t.replace(/_{2,}(\d+)_{2,}/g, (m, n) => (map[n] ? `__${map[n]}__` : opt && opt.only ? "______" : m)).replace(/\((\d+)\)(\s*_{3,})/g, (m, n, r) => (map[n] ? `(${map[n]})${r}` : m)).replace(/(^|\s)(\d+)\.(\s*_{3,})/g, (m, a, n, r) => (map[n] ? `${a}${map[n]}.${r}` : m)) : t);
        secs.push(Object.assign({}, s, { id: `v${secs.length}`, title: C.getShortSectionTitle(s.title), instruction: "", questions: qq, passage: re(s.passage), visualId: C.getSectionVisualId(p, s) || undefined, translation: opt && opt.only && Object.keys(map).length < qs.length ? null : (s.translation || []).map((x) => Object.assign({}, x, { en: String(x.en || "").replace(/\[\[(\d+)\|/g, (m, n) => (map[n] ? `[[${map[n]}|` : m)) })), handout: null, fromPaper: { paperId: p.id, secId: s.id, title: p.shortTitle || p.title, secTitle: s.title } }));
        return;
      }
      // 理科大题的 (1)(2)(3) 小问要连着题干一起出
      const b = baseNum(w.num), fam = qs.filter((q) => baseNum(q.num) === b), k = `${p.id}|${s.id}|${b}`;
      if (used.has(k) || !fam.length) return; used.add(k);
      const type = T.isSubjective(p, s, fam[0]) ? "solve" : s.type;
      const box = (loose[type] = loose[type] || { type: s.type, l: [] });
      fam.forEach((q) => box.l.push([p, s, q]));
    });
    const NAME = { mcq: "选择题", multi_mcq: "多选题", fill: "填空题", solve: "解答题" };
    ["mcq", "multi_mcq", "fill", "solve", ...Object.keys(loose).filter((x) => !NAME[x])].forEach((t) => {
      if (!loose[t]) return;
      secs.push({ id: `v${secs.length}`, title: NAME[t] || "练习", type: loose[t].type, questions: loose[t].l.map(([p, s, q]) => clone(p, s, q)) });
    });
    if (!secs.length) return null;
    const first = D.get(want[0].paperId);
    return { id: "practice", virtual: true, title, shortTitle: title, subject: first.subject, grade: first.grade, sections: secs, _normalized: true };
  }
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let virtual = null;
  async function startPractice({ subject, grade, topic, exclude, size }) {
    try { bank = bank || (await D.bank()); } catch { UI.toast("练习目录没有加载出来，请检查网络"); return; }
    const all = bank.r.filter((r) => { const p = D.get(bank.p[r[0]]); return p && p.subject === subject && bank.t[r[3]] === topic && p.id !== exclude; });
    const same = all.filter((r) => D.get(bank.p[r[0]]).grade === grade);
    const pool = same.length >= 5 || subject === "英语" && same.length ? same : all;
    if (!pool.length) { UI.toast("题库里暂时没有同类题"); return; }
    const seen = new Set(load("quancheng_practice_seen_v1", []));
    const id = (r) => `${bank.p[r[0]]}|${r[1]}|${r[2]}`;
    const done = {}; const isDone = (r) => { const p = bank.p[r[0]]; if (!(p in done)) { const g = progOf(p); done[p] = Boolean(g && g.submitted); } return done[p] || seen.has(id(r)); };
    const fresh = shuffle(pool.filter((r) => !isDone(r))), rest = shuffle(pool.filter(isDone));
    const want = [...fresh, ...rest].slice(0, subject === "英语" ? (topic === "阅读理解" ? 2 : 1) : size || 10);
    save("quancheng_practice_seen_v1", [...new Set([...want.map(id), ...seen])].slice(0, 3000));
    const slow = setTimeout(() => UI.toast("正在抽题"), 600);
    virtual = await buildVirtual(topic, want.map((r) => ({ paperId: bank.p[r[0]], secId: r[1], num: r[2] })));
    clearTimeout(slow);
    if (!virtual) { UI.toast("题目没有加载出来，请检查网络后再试"); return; }
    if (location.hash === "#/do") E.openVirtual(virtual); else go("#/do");
  }
  async function startCustomPractice(title, rows, size) {
    if (!Array.isArray(rows) || !rows.length) { UI.toast("当前筛选下暂无真题"); return; }
    const seen = new Set(load("quancheng_practice_seen_v1", []));
    const keyOf = (r) => `${r.paperId}|${r.secId}|${r.num}`;
    const done = {};
    const isDone = (r) => {
      if (!(r.paperId in done)) { const g = progOf(r.paperId); done[r.paperId] = Boolean(g && g.submitted); }
      return done[r.paperId] || seen.has(keyOf(r));
    };
    const fresh = shuffle(rows.filter((r) => !isDone(r))), rest = shuffle(rows.filter(isDone));
    const want = [...fresh, ...rest].slice(0, size || 10);
    save("quancheng_practice_seen_v1", [...new Set([...want.map(keyOf), ...seen])].slice(0, 3000));
    const slow = setTimeout(() => UI.toast("正在抽题"), 600);
    virtual = await buildVirtual(title || "知识点专项真题", want.map((r) => ({ paperId: r.paperId, secId: r.secId, num: r.num })));
    clearTimeout(slow);
    if (!virtual) { UI.toast("题目没有加载出来，请检查网络后再试"); return; }
    if (location.hash === "#/do") E.openVirtual(virtual); else go("#/do");
  }
  window.QCPractice = { start: startPractice, startCustom: startCustomPractice };

  // ==================== 错题本（含艾宾浩斯遗忘曲线周期复习） ====================
  const SRS_DAYS = [1, 3, 7, 15];
  const subRank = (w) => { const i = SUBJECTS.indexOf(w.subject); return i < 0 ? 99 : i; };
  const srsDueAt = (w) => Number(w.nextReviewAt) || ((Number(w.addedAt) || Date.now()) + SRS_DAYS[Math.min(3, Number(w.stage) || 0)] * 86400000);
  const isSrsDue = (w) => !w.ok && Date.now() >= srsDueAt(w);
  const srsLabel = (w) => {
    if (w.ok) return '<span class="wb-srs is-ok">已彻底掌握</span>';
    const st = Math.min(3, Number(w.stage) || 0);
    const due = srsDueAt(w);
    const leftDays = Math.ceil((due - Date.now()) / 86400000);
    if (leftDays <= 0) return `<span class="wb-srs is-due">今日到期必复 · 第 ${st + 1}/3 轮</span>`;
    return `<span class="wb-srs">${leftDays} 天后巩固 · 第 ${st + 1}/3 轮</span>`;
  };
  // 按学科排在一起，同一学科里保持原来的先后
  const wrongList = () => E.getWrongBook().filter((w) => (!W.subject || w.subject === W.subject) && (W.show === "all" || (W.show === "due" ? isSrsDue(w) : (W.show === "ok") === Boolean(w.ok)))).map((w, i) => [w, i]).sort((a, b) => subRank(a[0]) - subRank(b[0]) || a[1] - b[1]).map((x) => x[0]);
  function drawWrong() {
    const all = E.getWrongBook(), todo = all.filter((w) => !w.ok), dueAll = all.filter(isSrsDue), list = wrongList();
    const subs = [...new Set(all.map((w) => w.subject).filter(Boolean))].sort((a, b) => SUBJECTS.indexOf(a) - SUBJECTS.indexOf(b));
    const shown = all.filter((w) => W.show === "all" || (W.show === "due" ? isSrsDue(w) : (W.show === "ok") === Boolean(w.ok))), part = list.slice(0, W.n);
    const groups = [...subs, ""].map((s) => { const g = part.filter((w) => (w.subject || "") === s); return g.length ? `${W.subject ? "" : `<h2 class="sec-h">${esc(s || "其他")}<small>${list.filter((w) => (w.subject || "") === s).length} 题</small></h2>`}<div class="plist">${g.map(wrongCard).join("")}</div>` : ""; }).join("");
    if (!all.length) { view.innerHTML = `<div class="page-t"><h1>错题本</h1><div class="acts"><a class="btn" href="#/study/diagnosis">薄弱知识点诊断 →</a></div></div><div class="empty"><h3>还没有错题</h3><p>做题时点击每道题下方的红圈 ✕，即可将真正需要攻克的错题手动收入错题本，并按艾宾浩斯遗忘曲线（1→3→7→15 天）定时提醒复习。交卷不会自动塞题。</p><a class="btn btn-primary" href="#/">去做试卷</a></div>`; return; }
    const srsBar = `<section class="panel wb-srs-bar">
      <div class="wb-srs-l">
        <div class="wb-srs-t"><b>艾宾浩斯抗遗忘复习计划</b><span>1 天 → 3 天 → 7 天 → 15 天（跨轮连对 3 次自动毕业）</span></div>
        <div class="wb-srs-stats">
          <span class="is-due">今日到期必复 <b>${dueAll.length}</b> 题</span>
          <span>巩固周期中 <b>${Math.max(0, todo.length - dueAll.length)}</b> 题</span>
          <span class="is-ok">已彻底毕业 <b>${all.length - todo.length}</b> 题</span>
        </div>
      </div>
      <div class="wb-srs-r">
        ${dueAll.length ? `<button type="button" class="btn btn-primary" data-w-srs>复习今日到期 ${Math.min(20, dueAll.length)} 题 →</button>` : `<button type="button" class="btn btn-primary" data-w-srs-all${!todo.length ? " disabled" : ""}>提前抗遗忘巩固 ${Math.min(15, todo.length)} 题 →</button>`}
      </div>
    </section>`;
    view.innerHTML = `<div class="page-t"><div><h1>错题本</h1><p>还有 ${todo.length} 题没掌握，已掌握 ${all.length - todo.length} 题。按艾宾浩斯周期复习连对 3 轮自动毕业，也可以直接点“标为已掌握”。</p></div>
        <div class="acts"><a class="btn" href="#/study/diagnosis${W.subject ? `?s=${encodeURIComponent(W.subject)}` : ""}">薄弱知识点诊断 →</a>${list.length ? `<button type="button" class="btn btn-primary" data-w-redo>重做${list.length > 20 ? "其中 20 题" : `这 ${list.length} 题`}</button><button type="button" class="btn" data-w-doc>${E.ICO.down}下载 Word</button>` : ""}</div></div>
      ${srsBar}
      <div class="filters"><div class="frow"><span>状态</span><div class="fopts">${[["todo", `没掌握 ${todo.length}`], ["due", `今日到期 ${dueAll.length}`], ["ok", `已掌握 ${all.length - todo.length}`], ["all", "全部"]].map(([v, t]) => `<button type="button" class="${W.show === v ? "on" : ""}" data-w="show" data-v="${v}">${t}</button>`).join("")}</div></div>
      ${subs.length ? `<div class="frow"><span>学科</span><div class="fopts"><button type="button" class="${W.subject ? "" : "on"}" data-w="subject" data-v="">全部 <i>${shown.length}</i></button>${subs.map((s) => `<button type="button" class="${W.subject === s ? "on" : ""}" data-w="subject" data-v="${esc(s)}">${esc(s)} <i>${shown.filter((w) => w.subject === s).length}</i></button>`).join("")}</div></div>` : ""}</div>
      ${list.length ? `${groups}${list.length > W.n ? '<div class="more"><button type="button" class="btn btn-lg" data-w-more>再看 30 题</button></div>' : ""}
      <div class="more"><button type="button" class="btn-link" data-w-clear>清空错题本</button></div>` : '<div class="empty"><h3>这里没有题</h3><p>换个状态或学科看看。</p></div>'}`;
    fillPics(list.slice(0, W.n));
    if (E.typesetMath) E.typesetMath(view);
  }
  function wrongCard(w) {
    const open = W.open.has(w.id), o = w.options || [];
    const rt = (t) => E.renderRichText(t, w.subject);
    return `<article class="wb" data-wid="${esc(w.id)}"><div class="wb-h" data-subject="${esc(w.subject || "")}"><b>${esc(w.subject || "")}${w.topic ? ` · ${esc(w.topic)}` : ""}</b><a href="#/p/${esc(w.paperId)}/${esc(w.secId)}/${encodeURIComponent(w.qNum)}">${esc(w.paperTitle || "")} 第 ${esc(w.qNum)} 题</a>${srsLabel(w)}${(w.wrongCount || 1) > 1 ? `<span>错过 ${w.wrongCount} 次</span>` : ""}</div>
      <div class="x-stem ${open ? "" : "clamp"}">${rt(w.stem || "")}</div><div class="wpic" data-pic="${esc(w.visualId || "")}"></div>
      ${o.length ? `<div class="wb-opts">${o.map((x) => `<span>${rt(x)}</span>`).join("")}</div>` : ""}
      ${open ? E.renderAnswerFor(w.paperId, w.secId, w.qNum) || `<div class="x-ana"><div class="x-ans"><span>答案</span><strong>${rt(String(w.answer || "").split("|")[0])}</strong></div>${w.analysis ? `<div class="x-para"><p>${rt(w.analysis)}</p></div>` : ""}</div>` : ""}
      ${open && w.userWrongAnswer ? `<p class="wb-mine">上次作答：${esc(w.userWrongAnswer)}</p>` : ""}
      <div class="wb-a"><button type="button" class="x-link ${open ? "on" : ""}" data-w-open="${esc(w.id)}">${open ? "收起解析" : "查看解析"}${E.ICO.chev}</button><a class="x-link" href="#/p/${esc(w.paperId)}/${esc(w.secId)}/${encodeURIComponent(w.qNum)}">回到原卷做这题</a><button type="button" class="x-link is-q" data-w-ok="${esc(w.id)}">${w.ok ? "改回没掌握" : "标为已掌握"}</button><button type="button" class="x-link is-q" data-w-del="${esc(w.id)}">移除</button></div></article>`;
  }
  const picW = (h) => { const m = h.match(/<img[^>]*?width="(\d+)"/); return m ? Math.min(420, Math.max(150, Math.round(+m[1] / 1.4))) : 360; };
  async function fillPics(items) {
    for (const w of items) {
      if (!w.visualId) continue;
      if (!E.getIllustrationSVG(w.visualId)) await D.load(w.paperId).catch(() => null);
      const box = document.querySelector(`[data-wid="${CSS.escape(w.id)}"] .wpic`);
      const h = E.getIllustrationSVG(w.visualId);
      if (box && h && !box.firstChild) box.innerHTML = `<div class="x-fig" style="width:min(100%,${picW(h)}px)" data-wzoom="${esc(w.visualId)}"><div class="x-fig-in">${h}</div></div>`;
    }
  }

  // ==================== 收藏题库（好题收藏 + 收藏的试卷） ====================
  const fmtFavDate = (ts) => {
    if (!ts) return "";
    const d = new Date(ts);
    return `${d.getMonth() + 1}月${d.getDate()}日收藏`;
  };
  const favQList = () => {
    const kw = FV.q.trim().toLowerCase();
    return E.getFavQuestions().filter((it) => {
      if (FV.subject && it.subject !== FV.subject) return false;
      if (FV.grade && it.grade !== FV.grade) return false;
      if (kw) {
        const hay = `${it.stem || ""} ${it.topic || ""} ${it.paperTitle || ""} ${it.subject || ""} ${it.grade || ""} ${it.note || ""} ${it.qNum || ""}`.toLowerCase();
        if (!kw.split(/\s+/).every((tk) => hay.includes(tk))) return false;
      }
      return true;
    }).map((it, i) => [it, i]).sort((a, b) => subRank(a[0]) - subRank(b[0]) || a[1] - b[1]).map((x) => x[0]);
  };
  function favCard(it) {
    const open = FV.open.has(it.id), o = it.options || [], ov = it.optionVisuals || null;
    const rt = (t) => E.renderRichText(t, it.subject);
    const inWrong = E.isIdInWrongBook(it.id);
    return `<article class="wb fv-card" data-fid="${esc(it.id)}">
      <div class="wb-h" data-subject="${esc(it.subject || "")}">
        <span class="fv-sub s-${esc(it.subject || "")}">${esc(it.subject || "其他")}${it.topic ? ` · ${esc(it.topic)}` : ""}</span>
        <a href="#/p/${esc(it.paperId)}/${esc(it.secId)}/${encodeURIComponent(it.qNum)}">${esc(it.paperTitle || "")} 第 ${esc(it.qNum)} 题</a>
        ${it.grade ? `<span>${esc(it.grade)}</span>` : ""}
        ${it.addedAt ? `<span class="fv-date">${fmtFavDate(it.addedAt)}</span>` : ""}
      </div>
      <div class="x-stem ${open ? "" : "clamp"}">${rt(it.stem || "")}</div>
      <div class="wpic" data-pic="${esc(it.visualId || "")}"></div>
      ${o.length ? `<div class="wb-opts">${o.map((x) => { const l = C.getOptionLetter(x), vid = ov && ov[l]; return `<span>${rt(x)}${vid ? `<span class="fv-opt-pic" data-opic="${esc(vid)}"></span>` : ""}</span>`; }).join("")}</div>` : ""}
      ${it.note ? `<div class="fv-note"><b>我的笔记</b><span>${esc(it.note)}</span></div>` : ""}
      ${open ? E.renderAnswerFor(it.paperId, it.secId, it.qNum) || `<div class="x-ana"><div class="x-ans"><span>答案</span><strong>${rt(String(it.answer || "").split("|")[0])}</strong></div>${it.analysis ? `<div class="x-para"><p>${rt(it.analysis)}</p></div>` : ""}</div>` : ""}
      <div class="wb-a">
        <button type="button" class="x-link ${open ? "on" : ""}" data-fv-open="${esc(it.id)}">${open ? "收起解析" : "查看解析"}${E.ICO.chev}</button>
        <a class="x-link" href="#/p/${esc(it.paperId)}/${esc(it.secId)}/${encodeURIComponent(it.qNum)}">回到原卷做这题</a>
        <button type="button" class="x-link is-q" data-fv-note="${esc(it.id)}">${it.note ? "改笔记" : "写笔记"}</button>
        <button type="button" class="x-link fv-wbtn ${inWrong ? "is-in" : ""}" data-fv-wrong="${esc(it.id)}">${inWrong ? "已在错题本" : "加入错题本"}</button>
        <button type="button" class="fv-star-btn" data-fv-unstar="${esc(it.id)}" title="点击取消收藏本题">${E.ICO.star}<span>已收藏</span></button>
      </div>
    </article>`;
  }
  async function fillFavPics(items) {
    for (const it of items) {
      const ov = it.optionVisuals && typeof it.optionVisuals === "object" ? it.optionVisuals : null;
      const needPaper = (it.visualId && !E.getIllustrationSVG(it.visualId)) || (ov && Object.values(ov).some((v) => v && !E.getIllustrationSVG(v)));
      if (needPaper) await D.load(it.paperId).catch(() => null);
      const card = document.querySelector(`[data-fid="${CSS.escape(it.id)}"]`);
      if (!card) continue;
      if (it.visualId) {
        const box = card.querySelector(".wpic");
        const h = E.getIllustrationSVG(it.visualId);
        if (box && h && !box.firstChild) box.innerHTML = `<div class="x-fig" style="width:min(100%,${picW(h)}px)" data-wzoom="${esc(it.visualId)}"><div class="x-fig-in">${h}</div></div>`;
      }
      if (ov) {
        card.querySelectorAll("[data-opic]").forEach((el) => {
          if (el.firstChild) return;
          const h = E.getIllustrationSVG(el.dataset.opic);
          if (h) el.innerHTML = `<span class="x-fig-in" data-wzoom="${esc(el.dataset.opic)}">${h}</span>`;
        });
      }
    }
  }
  function drawFav() {
    const allQ = E.getFavQuestions();
    const favPapers = [...favs].map(D.get).filter(Boolean).sort((a, b) => info(b).month - info(a).month);
    const list = favQList();
    const subs = [...new Set(allQ.map((x) => x.subject).filter(Boolean))].sort((a, b) => SUBJECTS.indexOf(a) - SUBJECTS.indexOf(b));
    const grades = [...new Set(allQ.map((x) => x.grade).filter(Boolean))].sort((a, b) => GRADES.indexOf(a) - GRADES.indexOf(b));
    const tabs = `<div class="fv-tabs" role="tablist">
      <button type="button" role="tab" aria-selected="${FV.tab === "q"}" class="${FV.tab === "q" ? "on" : ""}" data-fv-tab="q">${E.ICO.star}<span>收藏的好题</span><i>${allQ.length}</i></button>
      <button type="button" role="tab" aria-selected="${FV.tab === "p"}" class="${FV.tab === "p" ? "on" : ""}" data-fv-tab="p"><span>收藏的试卷</span><i>${favPapers.length}</i></button>
    </div>`;

    if (FV.tab === "p") {
      view.innerHTML = `<div class="page-t"><div><h1>收藏题库</h1><p>已收藏 ${allQ.length} 道好题 · ${favPapers.length} 套试卷。随时精刷高价值好题与常备真题卷。</p></div></div>
        ${tabs}
        ${favPapers.length ? `<ul class="plist">${favPapers.map(row).join("")}</ul>` : '<div class="empty"><h3>还没有收藏的试卷</h3><p>在试卷列表或做题页顶栏点星星，就能把整套试卷收藏在这里。</p><a class="btn btn-primary" href="#/">去浏览试卷</a></div>'}`;
      return;
    }

    if (!allQ.length) {
      view.innerHTML = `<div class="page-t"><div><h1>收藏题库</h1><p>已收藏 0 道好题${favPapers.length ? ` · ${favPapers.length} 套试卷` : ""}。好题与错题分开管理，考前精准刷高价值题。</p></div></div>
        ${tabs}
        <div class="empty"><h3>还没有收藏的好题</h3><p>在任意试卷的每道题下方，点击红圈 ✕ 旁边的空心小星星，小星星变黄即收入收藏题库。经典题、压轴题、巧解题都可以随时收藏下来反复回看。</p><a class="btn btn-primary" href="#/">去做试卷</a></div>`;
      return;
    }

    const part = list.slice(0, FV.n);
    const groups = [...subs, ""].map((s) => {
      const g = part.filter((it) => (it.subject || "") === s);
      return g.length ? `${FV.subject ? "" : `<h2 class="sec-h">${esc(s || "其他")}<small>${list.filter((it) => (it.subject || "") === s).length} 题</small></h2>`}<div class="plist">${g.map(favCard).join("")}</div>` : "";
    }).join("");

    view.innerHTML = `<div class="page-t"><div><h1>收藏题库</h1><p>已收藏 ${allQ.length} 道好题${favPapers.length ? ` · ${favPapers.length} 套试卷` : ""}。点每道题的“写笔记”可记下思路与方法，支持一键重做与导出 Word 讲义。</p></div>
        <div class="acts">${list.length ? `<button type="button" class="btn btn-primary" data-fv-redo>重做${list.length > 20 ? "其中 20 题" : `这 ${list.length} 题`}</button><button type="button" class="btn" data-fv-doc>${E.ICO.down}下载 Word</button>` : ""}</div></div>
      ${tabs}
      <div class="search fv-search">${SEARCH}<input type="search" id="fvSearch" value="${esc(FV.q)}" placeholder="搜收藏的好题，比如：二次函数、电路、完形、笔记关键词" autocomplete="off" aria-label="搜索收藏的好题" /><button type="button" class="x-ic ${FV.q ? "" : "hidden"}" data-fv-clearq aria-label="清空搜索">${E.ICO.x}</button></div>
      <div class="filters">
        ${subs.length ? `<div class="frow"><span>学科</span><div class="fopts"><button type="button" class="${FV.subject ? "" : "on"}" data-fv="subject" data-v="">全部 <i>${allQ.length}</i></button>${subs.map((s) => `<button type="button" class="${FV.subject === s ? "on" : ""}" data-fv="subject" data-v="${esc(s)}">${esc(s)} <i>${allQ.filter((x) => x.subject === s).length}</i></button>`).join("")}</div></div>` : ""}
        ${grades.length > 1 ? `<div class="frow"><span>年级</span><div class="fopts"><button type="button" class="${FV.grade ? "" : "on"}" data-fv="grade" data-v="">全部</button>${grades.map((g) => `<button type="button" class="${FV.grade === g ? "on" : ""}" data-fv="grade" data-v="${esc(g)}">${esc(g)} <i>${allQ.filter((x) => x.grade === g).length}</i></button>`).join("")}</div></div>` : ""}
      </div>
      ${list.length ? `${groups}${list.length > FV.n ? '<div class="more"><button type="button" class="btn btn-lg" data-fv-more>再看 30 题</button></div>' : ""}
      <div class="more"><button type="button" class="btn-link" data-fv-clear>清空收藏好题</button></div>` : '<div class="empty"><h3>没有符合条件的收藏题目</h3><p>换个关键词或学科看看。</p><button type="button" class="btn btn-primary" data-fv-reset>清空筛选</button></div>'}`;
    fillFavPics(part);
    if (E.typesetMath) E.typesetMath(view);
  }

  // ==================== 我的 ====================
  function drawMe() {
    const done = [], fv = [...favs].map(D.get).filter(Boolean);
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith(KEY.prog)) { const p = D.get(k.slice(KEY.prog.length)), g = load(k, null); if (p && started(g)) done.push([p, g]); } }
    done.sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0));
    const sub = done.filter((x) => x[1].submitted), ans = done.reduce((n, x) => n + (x[1].answeredCount || 0), 0);
    const cor = sub.reduce((n, x) => n + (x[1].correctCount || 0), 0), tot = sub.reduce((n, x) => n + (x[1].gradableCount === undefined ? x[1].totalCount || 0 : x[1].gradableCount), 0);
    const min = Math.round(done.reduce((n, x) => n + (x[1].elapsedSec || 0), 0) / 60), pf = E.getPrefs();
    const opt = (k, arr) => `<div class="fopts">${arr.map(([v, t]) => `<button type="button" class="${(me[k] || "") === v ? "on" : ""}" data-me="${k}" data-v="${esc(v)}">${esc(t)}</button>`).join("")}</div>`;
    view.innerHTML = `<div class="page-t"><h1>我的</h1></div>
      <div class="stats"><div><b>${sub.length}</b><span>做完的试卷</span></div><div><b>${ans.toLocaleString("en-US")}</b><span>答过的题</span></div><div><b>${tot ? Math.round((cor / tot) * 100) + "%" : "暂无"}</b><span>总正确率</span></div><div><b>${min >= 60 ? `${Math.floor(min / 60)} 小时 ${min % 60} 分` : `${min} 分钟`}</b><span>累计用时</span></div></div>
      ${window.QCStudy ? window.QCStudy.renderMeSummary() : ""}
      <h2 class="sec-h">收藏的试卷<small>${fv.length ? `${fv.length} 套` : ""} · <a href="#/fav">打开收藏题库（已藏 ${E.getFavQuestions().length} 道好题）→</a></small></h2>
      ${fv.length ? `<ul class="plist">${fv.map(row).join("")}</ul>` : '<div class="panel">还没有收藏。在试卷列表里点星星，就会出现在这里。</div>'}
      ${done.length ? `<h2 class="sec-h">最近做过<small>共 ${collectHistory().length} 条记录 · <a href="#/history">查看完整做题历史时间轴 →</a></small></h2><ul class="plist">${done.slice(0, 8).map((x) => row(x[0])).join("")}</ul>` : ""}
      <h2 class="sec-h" id="set">设置</h2><div class="panel">
        <div class="setr"><span>我的年级</span><div class="fopts"><button type="button" class="${!me.grade ? "on" : ""}" data-me="grade" data-v="">不限</button>${JR_GRADES.map((g) => `<button type="button" class="${me.grade === g ? "on" : ""}" data-me="grade" data-v="${g}">${g}</button>`).join("")}${(() => { const hs = HS_GRADES.filter((g) => PAPERS.some((p) => p.grade === g)); return hs.length ? `<span class="f-sep" aria-hidden="true"></span><span class="f-grp-tag is-hs">高中</span>${hs.map((g) => `<button type="button" class="${me.grade === g ? "on" : ""}" data-me="grade" data-v="${g}">${g}</button>`).join("")}` : ""; })()}</div></div>
        <div class="setr"><span>我的地区</span>${opt("district", [["", "不限"], ...DISTRICTS.filter((d) => PAPERS.some((p) => info(p).ds.includes(d))).map((d) => [d, d])])}</div>
        <div class="setr"><span>背景</span><div class="fopts">${[["light", "白色"], ["paper", "护眼"], ["dark", "夜间"]].map(([v, t]) => `<button type="button" class="${(pf.theme || "light") === v ? "on" : ""}" data-theme-set="${v}">${t}</button>`).join("")}</div></div>
        <div class="setr"><span>备份</span><div><button type="button" class="btn" data-backup>${E.ICO.down}导出备份</button><button type="button" class="btn" data-restore>导入备份</button><p>作答、错题、单词和收藏只存在这台设备的浏览器里，清理浏览器数据会丢失。换设备或清理前，先导出一份。</p></div></div></div>`;
  }
  const backupKeys = () => { const l = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith("quancheng_") && k !== KEY.old) l.push(k); } return l; };
  function backup() {
    const o = {}; backupKeys().forEach((k) => { o[k] = localStorage.getItem(k); });
    const a = document.createElement("a"), d = new Date();
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: "quancheng", v: 1, at: d.toISOString(), data: o })], { type: "application/json" }));
    a.download = `泉城题库备份-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}.json`;
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    UI.toast("备份已下载");
  }
  function restore() {
    const inp = document.createElement("input"); inp.type = "file"; inp.accept = ".json,application/json";
    inp.onchange = async () => {
      let b = null;
      try { b = JSON.parse(await inp.files[0].text()); } catch { /* 下面统一提示 */ }
      const ks = b && b.app === "quancheng" && b.data ? Object.keys(b.data).filter((k) => k.startsWith("quancheng_") && typeof b.data[k] === "string") : [];
      if (!ks.length) { UI.toast("这不是泉城题库的备份文件"); return; }
      const n = ks.filter((k) => k.startsWith(KEY.prog)).length;
      if (!(await UI.confirm({ title: "导入这份备份？", body: `备份时间 ${String(b.at || "").slice(0, 10)}，有 ${n} 套试卷的作答记录。同一套试卷，以及错题本、单词本和收藏，会换成备份里的内容。`, ok: "导入", cancel: "取消" }))) return;
      try { ks.forEach((k) => localStorage.setItem(k, b.data[k])); } catch { UI.toast("存储空间不够，没有全部导入"); return; }
      location.reload();
    };
    inp.click();
  }

  // ==================== 导航与网址 ====================
  const NAV = [
    ["#/", "试卷", "试卷", '<path d="M6 3.5h8.5L19 8v12.5H6zM14 3.5V8.5h5M9 12.5h7M9 16.5h5"/>'],
    ["#/knowledge", "所有知识点", "知识点", '<path d="M4 19h4v-4h4v-4h4V7h4M4 19V5"/>'],
    ["#/practice", "专项练习", "专项", '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".6"/>'],
    ["#/zujuan", "智能组卷", "组卷", '<path d="M9 5h10M9 10h10M9 15h6M5 5h.01M5 10h.01M5 15h.01M17 16v6M14 19h6"/>'],
    ["#/study", "飞速进步", "进步", '<path d="M4 17l5.5-5.5 3.5 3.5L20 7.5M14.5 7.5H20V13"/>'],
    ["#/schools", "济南学府", "学府", '<path d="M3 9.5L12 5l9 4.5-9 4.5-9-4.5zM6 11.5V17c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5.5"/>'],
    ["#/zongping", "推荐生", "推荐", '<circle cx="12" cy="9" r="5.2"/><path d="M9.2 13.5L7.8 21l4.2-2.2L16.2 21l-1.4-7.5"/>'],
    ["#/wrong", "错题本", "错题", '<path d="M5 4.5h14v15.5H5zM9.5 9.5l5 5M14.5 9.5l-5 5"/>'],
    ["#/fav", "收藏", "收藏", '<path d="M12 3.8l2.5 5.1 5.6.8-4.1 4 .96 5.6L12 16.6l-4.96 2.7.96-5.6-4.1-4 5.6-.8z"/>'],
    ["#/vocab", "单词本", "单词", '<path d="M6 4h12.5v13.5H7.5A1.5 1.5 0 0 0 6 19zM6 19a1.5 1.5 0 0 0 1.5 1.5h11v-3M10 8h5"/>'],
    ["#/me", "我的", "我的", '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c.8-3.8 3.700-5.700 7.5-5.700s6.700 1.900 7.5 5.700"/>']
  ];
  let base = "#/";
  function drawNav() {
    const w = E.getWrongBook().filter((x) => !x.ok).length, fq = E.getFavQuestions().length + favs.size, v = window.QuanchengVocab ? window.QuanchengVocab.count() : 0, z = window.QCZujuan ? window.QCZujuan.count() : 0;
    const activeBase = base === "#/history" ? "#/" : base;
    $("#nav").innerHTML = NAV.map(([h, t, mt, d]) => { const n = h === "#/wrong" ? w : h === "#/fav" ? fq : h === "#/vocab" ? v : h === "#/zujuan" ? z : 0; return `<a href="${h}" class="${activeBase === h ? "on" : ""}"${activeBase === h ? ' aria-current="page"' : ""}>${svg(d, 23)}<span class="nav-d">${t}</span><span class="nav-m">${mt}</span>${n ? `<i>${n > 999 ? "999+" : n}</i>` : ""}</a>`; }).join("");
    $("#prefChip").innerHTML = `${[me.grade, me.district].filter(Boolean).join(" · ") || "选年级和地区"}${E.ICO.chev}`;
  }
  const go = (h) => { if (location.hash === h) route(); else location.hash = h; };
  const scrollAt = {};
  let cur = null, internal = 0, pendingVocabReturn = null;
  function route() {
    const h = location.hash || "#/", parts = h.slice(2).split("?")[0].split("/").map((x) => { try { return decodeURIComponent(x); } catch { return x; } });
    if (cur && !cur.startsWith("#/p/") && cur !== "#/do") scrollAt[cur] = window.scrollY;
    const from = cur; cur = h;
    if (parts[0] === "p" && parts[1]) { E.openPaper(parts[1], parts[2] || "", parts[3]); return; }
    if (parts[0] === "share" && parts[1]) {
      if (E.getCurrentPaper() || document.body.classList.contains("exam-mode-active")) E.closePaper(true);
      view.classList.remove("hidden"); vocabView.classList.add("hidden");
      view.innerHTML = `<div class="page-t"><div><h1>正在打开分享试卷</h1><p>正在为您还原定制真题与原卷高清配图…</p></div></div><div class="x-load"><i></i></div>`;
      if (window.QCZujuan && window.QCZujuan.openSharedCode) window.QCZujuan.openSharedCode(parts.slice(1).join("/"));
      return;
    }
    if (parts[0] === "do") { if (virtual) { E.openVirtual(virtual); return; } history.replaceState(null, "", "#/practice"); cur = "#/practice"; parts[0] = "practice"; }
    if (E.getCurrentPaper() || document.body.classList.contains("exam-mode-active")) E.closePaper(true);
    base = { history: "#/history", knowledge: "#/knowledge", practice: "#/practice", zujuan: "#/zujuan", schools: "#/schools", zongping: "#/zongping", study: "#/study", wrong: "#/wrong", fav: "#/fav", vocab: "#/vocab", me: "#/me" }[parts[0]] || "#/";
    if (base === "#/" && h.includes("?")) { const q = new URLSearchParams(h.split("?")[1]); [["q", "q"], ["g", "grade"], ["s", "subject"], ["d", "district"], ["t", "type"], ["y", "year"]].forEach(([a, b]) => { F[b] = q.get(a) || ""; }); F.n = PAGE; }
    if (base === "#/practice" && h.includes("?")) { const q = new URLSearchParams(h.split("?")[1]); const qs = q.get("s"), qg = q.get("g"); if (qs && SUBJECTS.includes(qs)) R.subject = qs; if (qg && GRADES.includes(qg)) R.grade = qg; }
    const voc = base === "#/vocab";
    view.classList.toggle("hidden", voc); vocabView.classList.toggle("hidden", !voc);
    drawNav();
    ({ "#/": drawPapers, "#/history": drawHistory, "#/knowledge": () => window.QCKnowledge && window.QCKnowledge.render(view, parts.slice(1).join("/"), h.includes("?") ? h.split("?")[1] : ""), "#/practice": drawPractice, "#/zujuan": () => window.QCZujuan && window.QCZujuan.render(view, h.includes("?") ? h.split("?")[1] : ""), "#/schools": () => window.QCSchools && window.QCSchools.render(view, parts.slice(1).join("/"), h.includes("?") ? h.split("?")[1] : ""), "#/zongping": () => window.QCZongping && window.QCZongping.render(view, h.includes("?") ? h.split("?")[1] : ""), "#/study": () => window.QCStudy && window.QCStudy.render(view, parts.slice(1).join("/"), h.includes("?") ? h.split("?")[1] : ""), "#/wrong": drawWrong, "#/fav": drawFav, "#/me": drawMe, "#/vocab": () => window.QuanchengVocab.render() })[base]();
    const navHit = NAV.find((n) => n[0] === base);
    document.title = base === "#/" ? TITLE : base === "#/history" ? "做题历史 - 泉城题库" : navHit ? `${navHit[1]} - 泉城题库` : "备考冲刺与诊断 - 泉城题库";
    if (base === "#/vocab" && pendingVocabReturn) {
      const vr = pendingVocabReturn;
      pendingVocabReturn = null;
      requestAnimationFrame(() => { if (window.QuanchengVocab && window.QuanchengVocab.returnFromTrace) window.QuanchengVocab.returnFromTrace(vr); });
      return;
    }
    const y = from && (from.startsWith("#/p/") || from === "#/do" || (base === "#/schools" && !parts[1] && from.startsWith("#/schools/"))) ? scrollAt[h] || 0 : 0;
    requestAnimationFrame(() => window.scrollTo({ top: y, behavior: "instant" }));
  }
  const TITLE = document.title;
  window.addEventListener("hashchange", () => { internal++; route(); });

  window.QuanchengBridge = {
    isPaperFav: (id) => favs.has(String(id)),
    toggleFavPaper: (id) => { id = String(id); const on = !favs.has(id); on ? favs.add(id) : favs.delete(id); save(KEY.fav, [...favs]); drawNav(); UI.toast(on ? "已收藏试卷，在顶部「收藏」里可以找到" : "已取消收藏试卷"); return on; },
    showToast: UI.toast,
    setView: (v) => go(v === "vocab" ? "#/vocab" : "#/"),
    onExamOpened: (p) => { document.title = `${C.typo(E.cleanPaperTitle(p.title))} - 泉城题库`; const h = `#/p/${p.id}`; if (!p.virtual && location.hash !== h && !location.hash.startsWith(h + "/")) { history.pushState(null, "", h); cur = h; internal++; } },
    onExamClosed: () => {}, onProgressChanged: () => {}, onWrongBookChanged: () => drawNav(),
    returnToVocab: (ctx) => {
      internal = 0;
      pendingVocabReturn = ctx || {};
      if (E.getCurrentPaper() || document.body.classList.contains("exam-mode-active")) E.closePaper(true);
      if (location.hash === "#/vocab") route();
      else location.hash = "#/vocab";
    },
    leaveExam: () => { if (internal > 0) { internal = 0; const back = base; history.back(); setTimeout(() => { if (/^#\/(p\/|do)/.test(location.hash)) go(back); }, 250); } else go("#/"); }
  };

  // ==================== 操作 ====================
  let qT = 0, fvT = 0, hT = 0;
  document.addEventListener("input", (e) => {
    if (e.target.id === "q") { F.q = e.target.value; F.n = PAGE; $("[data-clearq]").classList.toggle("hidden", !F.q); clearTimeout(qT); qT = setTimeout(() => { refreshList(); const g = $("#going"); if (g) g.hidden = Boolean(F.q); }, 140); }
    if (e.target.id === "hSearch") {
      H.q = e.target.value; H.n = 50;
      const clr = $("[data-h-clearq]"); if (clr) clr.classList.toggle("hidden", !H.q);
      clearTimeout(hT);
      hT = setTimeout(() => {
        const pos = e.target.selectionStart;
        drawHistory();
        const inp = $("#hSearch");
        if (inp) { inp.focus({ preventScroll: true }); try { inp.setSelectionRange(pos, pos); } catch {} }
      }, 150);
    }
    if (e.target.id === "fvSearch") {
      FV.q = e.target.value; FV.n = 30;
      const clr = $("[data-fv-clearq]"); if (clr) clr.classList.toggle("hidden", !FV.q);
      clearTimeout(fvT);
      fvT = setTimeout(() => {
        const pos = e.target.selectionStart;
        drawFav();
        const inp = $("#fvSearch");
        if (inp) { inp.focus({ preventScroll: true }); try { inp.setSelectionRange(pos, pos); } catch {} }
      }, 160);
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.id === "q") e.target.blur(); if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && $("#q")) { e.preventDefault(); $("#q").focus(); } });
  document.addEventListener("change", (e) => {
    if (e.target.matches("[data-sort]")) { F.sort = e.target.value; F.n = PAGE; refreshList(false); }
    if (e.target.matches("[data-h-sort]")) { H.sort = e.target.value; H.n = 50; drawHistory(); }
  });
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("button, [data-wzoom]");
    if (!b || $("#examWorkspace").contains(b)) return;
    const d = b.dataset;
    if (b.id === "prefChip") { go("#/me"); requestAnimationFrame(() => requestAnimationFrame(() => $("#set") && $("#set").scrollIntoView({ block: "start" }))); return; }
    if ("dl" in d) return E.openExportModal(d.dl);
    if ("fav" in d) { const on = window.QuanchengBridge.toggleFavPaper(d.fav); b.classList.toggle("fav", on); b.setAttribute("aria-pressed", on); if (base === "#/fav" && FV.tab === "p") drawFav(); return; }
    if ("f" in d) { F[d.f] = F[d.f] === d.v ? "" : d.v; F.n = PAGE; return refreshList(); }
    if ("fmore" in d) return b.closest(".filters").classList.toggle("open");
    if ("reset" in d) { Object.assign(F, { q: "", grade: "", subject: "", type: "", district: "", year: "", n: PAGE }); $("#q").value = ""; $("[data-clearq]").classList.add("hidden"); return refreshList(); }
    if ("clearq" in d) { F.q = ""; $("#q").value = ""; b.classList.add("hidden"); refreshList(); return $("#q").focus(); }
    if ("h" in d) { H[d.h] = H[d.h] === d.v ? "" : d.v; H.n = 50; return drawHistory(); }
    if ("hReset" in d) { Object.assign(H, { status: "", subject: "", q: "", n: 50 }); return drawHistory(); }
    if ("hClearq" in d) { H.q = ""; H.n = 50; drawHistory(); const inp = $("#hSearch"); if (inp) inp.focus(); return; }
    if ("hMore" in d) { const y = window.scrollY; H.n += 50; drawHistory(); return window.scrollTo({ top: y, behavior: "instant" }); }
    if ("hRedo" in d) {
      const pid = d.hRedo, p = D.get(pid), g = progOf(pid);
      if (!p) return;
      if (g && started(g)) {
        const msg = g.submitted
          ? "你之前交卷的记录会自动归档保留在「做题历史」中，并为你开启全新作答。"
          : `这套卷子你已答 ${g.answeredCount}/${g.totalCount} 题，重做前会自动把当前进度归档保存到「做题历史」，不会丢失。`;
        if (!(await UI.confirm({ title: `重新做一遍《${info(p).title}》？`, body: msg, ok: "归档并重做", cancel: "取消" }))) return;
        if (E.appendHistoryLog) {
          E.appendHistoryLog({
            kind: "paper",
            archived: true,
            paperId: pid,
            answeredCount: g.answeredCount || 0,
            totalCount: g.totalCount || (p.n ? p.n[0] : 0),
            gradableCount: g.gradableCount,
            correctCount: g.correctCount || 0,
            elapsedSec: g.elapsedSec || 0,
            submitted: Boolean(g.submitted),
            updatedAt: g.updatedAt || Date.now()
          });
        }
        try { localStorage.removeItem(KEY.prog + pid); } catch {}
      }
      return go(`#/p/${encodeURIComponent(pid)}`);
    }
    if ("hReplay" in d) {
      const logs = E.getHistoryLog ? E.getHistoryLog() : [];
      const it = logs.find((x) => x && x.id === d.hReplay);
      if (!it || !Array.isArray(it.items) || !it.items.length) return UI.toast("这套临时练习没有保留题目清单");
      const slow = setTimeout(() => UI.toast("正在为你还原这套练习题"), 500);
      virtual = await buildVirtual(it.title || "专项练习重做", it.items, { only: true });
      clearTimeout(slow);
      if (!virtual) return UI.toast("题目加载失败，请检查网络后再试");
      return go("#/do");
    }
    if ("hDel" in d) {
      if (!(await UI.confirm({ title: "删除这条历史记录？", body: "删除后仅移除这条归档记录，不影响试卷当前进度和错题本。", ok: "删除", cancel: "取消", danger: true }))) return;
      const logs = (E.getHistoryLog ? E.getHistoryLog() : []).filter((x) => x && x.id !== d.hDel);
      if (E.saveHistoryLog) E.saveHistoryLog(logs);
      const y = window.scrollY; drawHistory(); window.scrollTo({ top: y, behavior: "instant" });
      return UI.toast("已删除该条历史记录");
    }
    if ("more" in d) { const y = window.scrollY; F.n += PAGE; refreshList(false); return window.scrollTo({ top: y, behavior: "instant" }); }
    if ("r" in d) { R[d.r] = d.r === "size" ? +d.v : d.v; if (d.r === "subject" && !PAPERS.some((p) => p.grade === R.grade && p.subject === R.subject)) R.grade = GRADES.find((g) => PAPERS.some((p) => p.grade === g && p.subject === R.subject)); return drawPractice(); }
    if ("retryPr" in d) return drawPractice();
    if ("topic" in d) return startPractice({ subject: R.subject, grade: R.grade, topic: d.topic, size: R.size });
    if ("w" in d) { W[d.w] = d.v; W.n = 30; return drawWrong(); }
    if ("wMore" in d) { W.n += 30; const y = window.scrollY; drawWrong(); return window.scrollTo({ top: y, behavior: "instant" }); }
    if ("wOpen" in d) { W.open.has(d.wOpen) ? W.open.delete(d.wOpen) : W.open.add(d.wOpen); const w = E.getWrongBook().find((x) => x.id === d.wOpen), c = b.closest(".wb"); if (w && W.open.has(d.wOpen)) await D.load(w.paperId).catch(() => null); if (w && c.isConnected) { c.outerHTML = wrongCard(w); fillPics([w]); if (E.typesetMath) E.typesetMath(view); } return; }
    if ("wOk" in d) { const l = E.getWrongBook(), w = l.find((x) => x.id === d.wOk); if (w) { w.ok = !w.ok; w.stage = w.ok ? 3 : 0; w.nextReviewAt = w.ok ? 0 : Date.now() + 86400000; E.saveWrongBook(l); const y = window.scrollY; drawWrong(); window.scrollTo({ top: y, behavior: "instant" }); } return; }
    if ("wDel" in d) { E.removeWrongItem(d.wDel); const y = window.scrollY; drawWrong(); return window.scrollTo({ top: y, behavior: "instant" }); }
    if ("wDoc" in d) return E.downloadWrongBookWord(wrongList());
    if ("wClear" in d) { if (await UI.confirm({ title: "清空错题本？", body: "所有错题记录都会删除，不能恢复。需要的话，先到“我的”里导出备份。", ok: "全部删除", cancel: "取消", danger: true })) { E.clearWrongBook(); drawWrong(); } return; }
    if ("wSrs" in d || "wSrsAll" in d) {
      const subFlt = (w) => !W.subject || w.subject === W.subject;
      const pool = "wSrs" in d ? E.getWrongBook().filter((w) => subFlt(w) && isSrsDue(w)) : E.getWrongBook().filter((w) => subFlt(w) && !w.ok);
      if (!pool.length) return UI.toast("当前学科没有待复习的错题");
      const l = pool.slice(0, "wSrs" in d ? 20 : 15), sub = l[0].subject, same = l.filter((w) => w.subject === sub);
      const slow = setTimeout(() => UI.toast("正在准备抗遗忘复习卷"), 600);
      virtual = await buildVirtual(`${sub}抗遗忘周期复习`, same.map((w) => ({ paperId: w.paperId, secId: w.secId, num: w.qNum })), { only: true });
      clearTimeout(slow);
      if (!virtual) return UI.toast("题目没有加载出来，请检查网络后再试");
      virtual.srsReview = true;
      return go("#/do");
    }
    if ("wRedo" in d) {
      const l = wrongList().slice(0, 20), sub = l[0].subject, same = l.filter((w) => w.subject === sub);
      const slow = setTimeout(() => UI.toast("正在准备题目"), 600);
      virtual = await buildVirtual(`${sub}错题重做`, same.map((w) => ({ paperId: w.paperId, secId: w.secId, num: w.qNum })), { only: true });
      clearTimeout(slow);
      if (!virtual) return UI.toast("这些题对应的试卷没有加载出来，请检查网络后再试");
      return go("#/do");
    }
    if ("fvTab" in d) { FV.tab = d.fvTab; return drawFav(); }
    if ("fv" in d) { FV[d.fv] = FV[d.fv] === d.v ? "" : d.v; FV.n = 30; return drawFav(); }
    if ("fvReset" in d) { Object.assign(FV, { subject: "", grade: "", q: "", n: 30 }); return drawFav(); }
    if ("fvClearq" in d) { FV.q = ""; FV.n = 30; drawFav(); const inp = $("#fvSearch"); if (inp) inp.focus(); return; }
    if ("fvMore" in d) { FV.n += 30; const y = window.scrollY; drawFav(); return window.scrollTo({ top: y, behavior: "instant" }); }
    if ("fvOpen" in d) {
      FV.open.has(d.fvOpen) ? FV.open.delete(d.fvOpen) : FV.open.add(d.fvOpen);
      const it = E.getFavQuestions().find((x) => x.id === d.fvOpen), c = b.closest(".fv-card");
      if (it && FV.open.has(d.fvOpen)) await D.load(it.paperId).catch(() => null);
      if (it && c && c.isConnected) { c.outerHTML = favCard(it); fillFavPics([it]); if (E.typesetMath) E.typesetMath(view); }
      return;
    }
    if ("fvNote" in d) {
      const it = E.getFavQuestions().find((x) => x.id === d.fvNote);
      if (!it) return;
      const val = await UI.prompt({ title: "好题笔记", body: `${it.paperTitle || ""} · 第 ${it.qNum} 题（留空可清除笔记）`, value: it.note || "", placeholder: "例如：动点最值经典模型，辅助线构造圆", ok: "保存笔记", cancel: "取消" });
      if (val === null) return;
      E.updateFavQuestionNote(it.id, val);
      const y = window.scrollY; drawFav(); window.scrollTo({ top: y, behavior: "instant" });
      UI.toast(val.trim() ? "笔记已保存" : "已清除笔记");
      return;
    }
    if ("fvWrong" in d) {
      const it = E.getFavQuestions().find((x) => x.id === d.fvWrong);
      if (!it) return;
      const added = E.addWrongFromSnapshot(it);
      UI.toast(added ? "已加入错题本" : "已从错题本移除");
      const c = b.closest(".fv-card");
      if (c && c.isConnected) { c.outerHTML = favCard(it); fillFavPics([it]); if (E.typesetMath) E.typesetMath(view); }
      return;
    }
    if ("fvUnstar" in d) {
      E.removeFavQuestion(d.fvUnstar);
      UI.toast("已取消收藏本题");
      const y = window.scrollY; drawFav(); return window.scrollTo({ top: y, behavior: "instant" });
    }
    if ("fvDoc" in d) return E.downloadFavQuestionsWord(favQList());
    if ("fvClear" in d) {
      if (await UI.confirm({ title: "清空全部收藏好题？", body: "所有收藏的题目和笔记都会删除，不能恢复。需要的话，先到“我的”里导出备份。", ok: "全部清空", cancel: "取消", danger: true })) {
        E.clearFavQuestions(); drawFav(); UI.toast("已清空收藏好题");
      }
      return;
    }
    if ("fvRedo" in d) {
      const l = favQList().slice(0, 20), sub = l[0].subject, same = l.filter((x) => x.subject === sub);
      if (same.length < l.length) UI.toast(`已按「${sub}」组卷（${same.length} 题），可先按学科筛选其他科`);
      const slow = setTimeout(() => UI.toast("正在准备收藏好题卷"), 600);
      virtual = await buildVirtual(`${sub}收藏好题精刷`, same.map((x) => ({ paperId: x.paperId, secId: x.secId, num: x.qNum })), { only: true });
      clearTimeout(slow);
      if (!virtual) return UI.toast("这些题对应的试卷没有加载出来，请检查网络后再试");
      return go("#/do");
    }
    if ("wzoom" in d) return E.openZoomModal(d.wzoom, "题目配图", b);
    if ("me" in d) { me[d.me] = d.v; save(KEY.user, me); F[d.me] = d.v; if (d.me === "grade") { if (d.v) R.grade = d.v; try { const sc = JSON.parse(localStorage.getItem("quancheng_study_cfg_v1") || "{}"); if (d.v && GRADES.slice(0, 3).includes(d.v)) { sc.cdGrade = d.v; sc.cdGradeManual = false; sc.pinnedExamKey = ""; sc.dailyGrade = d.v; } localStorage.setItem("quancheng_study_cfg_v1", JSON.stringify(sc)); } catch {} } window.dispatchEvent(new CustomEvent("qc-pref", { detail: { key: d.me, value: d.v } })); const y = window.scrollY; drawMe(); drawNav(); return window.scrollTo({ top: y, behavior: "instant" }); }
    if ("themeSet" in d) { E.setPref("theme", d.themeSet); const y = window.scrollY; drawMe(); return window.scrollTo({ top: y, behavior: "instant" }); }
    if ("backup" in d) return backup();
    if ("restore" in d) return restore();
  });
  window.QCApp = {
    openCustomPaper: (paper) => {
      virtual = paper;
      if (location.hash === "#/do") E.openVirtual(virtual);
      else go("#/do");
    },
    setUserGrade: (g) => {
      if (!GRADES.includes(g)) return;
      me.grade = g;
      save(KEY.user, me);
      F.grade = g;
      R.grade = g;
      drawNav();
      window.dispatchEvent(new CustomEvent("qc-pref", { detail: { key: "grade", value: g } }));
    }
  };
  // 单词本 / 试题篮 / 打卡 / 收藏状态变化时更新导航
  window.addEventListener("qc-vocab", drawNav);
  window.addEventListener("qc-zujuan", drawNav);
  window.addEventListener("qc-study", drawNav);
  window.addEventListener("qc-favq", drawNav);

  D.ready().then(route);
})();
