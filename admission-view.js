/*
 * 怎么进这所初中：学校档案页里的“怎么进这所学校”，和单独的总页 #/schools/ruxue
 * 资料在 data/admission.js（由 tools/build_admission.js 从 docs/handoff/入学资料/ 生成，不要手改）
 */
(function () {
  "use strict";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let A = null, job = null, rootEl = null, bound = false;
  const G = { d: "", s: "", q: "" };

  // 结论的三种颜色：绿＝可以，橙＝有条件、不保证，红＝不行
  const V = { yes: ["可以", "is-yes"], part: ["有条件", "is-part"], no: ["不行", "is-no"], none: ["没有规定", "is-none"] };
  const chip = (v) => { const x = V[v] || V.none; return `<span class="rx-v ${x[1]}">${x[0]}</span>`; };

  // 家里的情况 → 用哪一条规定回答
  const CASES = [
    ["own", "本区户口，有自己的房", "孩子的户口落在自家住宅上，一家人也住在那里"],
    ["lease", "本区户口，没房，租房住", "孩子是本区户口，家里在济南市区没有房子"],
    ["grand", "户口落在老人的房子上", "房子是爷爷奶奶或姥姥姥爷的"],
    ["newhome", "买了新房，还没交房", "签了合同，但还没有住进去"],
    ["migrantHouse", "外地户口，在本区买了房", "孩子的户口没有迁过来"],
    ["migrant", "外地户口，租房住", "爸爸妈妈在济南工作或做生意"],
    ["outsider", "济南别的区的户口", "户口在另一个区"],
    ["transfer", "小学不在对口学校读", "已经在别的小学读书，想进这个区的初中"]
  ];
  const ASK = {
    own: "本区户口，有自己的房，怎么排？", house: "什么样的房子才算数？", lease: "租房能不能上？", grand: "老人的房子行不行？", slot: "一套房几年只能用一次？",
    when: "买房、落户有没有截止日期？", newhome: "新房还没交房，行不行？", migrantHouse: "外地户口，在本区买了房，行不行？", migrant: "外地户口，租房住，行不行？",
    outsider: "济南别的区的户口，行不行？", transfer: "小学不在对口学校读，怎么转进来？", favor: "哪些家庭有照顾？", docs: "要带什么材料？"
  };

  const ready = () => A;
  function ensureLoaded() {
    if (A) return Promise.resolve(A);
    if (!job) job = window.QCData.admission().then((x) => { A = x; A.primaries.forEach((p) => { p._h = `${p.n} ${p.z || ""}`.toLowerCase(); }); return A; }, (e) => { job = null; throw e; });
    return job;
  }

  const yearTag = (y) => (y && y !== A.year ? `<i class="rx-y">${y} 年的规定</i>` : "");
  const rule = (d, k) => ((A.districts[d] || {})[k]) || null;
  const primOf = (n, d) => A.primaries.find((p) => p.n === n && (!d || p.d === d)) || A.primaries.find((p) => p.n === n);

  function qa(d, k) {
    const r = rule(d, k);
    if (!r || !r.a) return "";
    return `<div class="rx-qa"><dt>${esc(ASK[k])}${r.v ? chip(r.v) : ""}</dt><dd>${esc(r.a)}${yearTag(r.y)}</dd></div>`;
  }

  // ---------- 对口小学和学区范围 ----------
  function primCard(n, d, o) {
    const p = primOf(n, d) || { n };
    const own = o && o.own;
    return `<li class="rx-p"><b>${esc(p.n)}</b>${o && o.note ? `<em>${esc(o.note)}</em>` : ""}
      ${p.z ? `<p>${esc(p.z)}</p>${yearTag(p.y)}` : `<p class="is-none">${own ? "学区范围请问学校招生办" : "这所小学的学区范围没有查到，请打电话问学校"}</p>`}</li>`;
  }

  // ---------- 学校档案页里的一块 ----------
  function sectionHTML(sc) {
    const a = A && A.schools[sc.id];
    if (!a) return "";
    const d = sc.district, feeder = a.ways.filter((w) => w.t === "feeder" || w.t === "direct"), zone = a.ways.filter((w) => w.t === "zone");
    const other = a.ways.filter((w) => !["feeder", "direct", "zone"].includes(w.t));
    const pub = sc.nature !== "民办";
    const prims = [];
    feeder.forEach((w) => (w.from || []).forEach((n) => { if (!prims.some((x) => x.n === n)) prims.push({ n, note: (w.notes || {})[n] || "" }); }));
    const D = A.districts[d] || {};
    const keys = ["own", "lease", "migrantHouse", "migrant", "house", "grand", "slot", "when", "newhome", "transfer", "outsider", "favor"];
    return `<section class="panel sc-sec rx" id="rx">
      <h2>怎么进这所学校</h2>
      <p class="rx-line">${esc(a.line)}</p>
      ${a.tight ? `<p class="rx-warn">${esc(a.tight)}</p>` : ""}
      ${zone.length ? `<h3>初中的招生范围</h3><ul class="rx-ps is-zone">${zone.map((w) => `<li class="rx-p"><p>${esc(w.zone)}</p>${w.note ? `<em>${esc(w.note)}</em>` : ""}${yearTag(w.y)}</li>`).join("")}</ul>` : ""}
      ${prims.length ? `<h3>对口小学和它们的学区${pub ? "<small>想靠买房进这所初中，房子要买在下面这些范围里</small>" : ""}</h3>
        <ul class="rx-ps${prims.length === 1 ? " is-one" : ""}">${prims.map((x) => primCard(x.n, d, { note: x.note })).join("")}</ul>` : ""}
      ${feeder.some((w) => w.note) ? feeder.filter((w) => w.note).map((w) => `<p class="rx-note">${esc(w.note)}</p>`).join("") : ""}
      ${other.length ? `<h3>${pub && (prims.length || zone.length) ? "其他的路" : "怎么报名"}</h3><dl class="rx-ways">${other.map((w) => `<div><dt>${esc(w.name || WAY[w.t] || "其他")}</dt><dd>${esc(w.note)}${yearTag(w.y)}</dd></div>`).join("")}</dl>` : ""}
      ${pub ? `<h3>买房、租房、户口：${esc(d)}的规定</h3><dl class="rx-qas">${keys.map((k) => qa(d, k)).join("")}</dl>` : ""}
      <p class="rx-foot">以上是 ${A.year} 年的规定，每年都可能变，报名和买房以前，先打电话问清楚。${a.phone ? `学校：<b>${esc(a.phone)}</b>` : ""}${D.phone && D.phone.a ? `${a.phone ? "；" : ""}${esc(d)}招生咨询：<b>${esc(D.phone.a)}</b>` : ""}　<a href="#/schools/ruxue?d=${encodeURIComponent(d)}">按我家的情况查 →</a></p>
    </section>`;
  }
  const WAY = { lottery: "电脑派位", test: "测评录取", staff: "职工子女、合作单位", migrant: "随迁子女", other: "其他" };

  // ---------- 总页 ----------
  function answerHTML() {
    if (!G.d) return `<p class="rx-tip">先选一个区。</p>`;
    const D = A.districts[G.d] || {};
    if (!G.s) return `<p class="rx-tip">${esc((D.how || {}).a || "")}</p><p class="rx-tip">再选一种你家的情况。</p>`;
    const r = D[G.s], c = CASES.find((x) => x[0] === G.s);
    const more = { own: ["house", "slot", "when"], lease: ["docs"], grand: ["house", "when"], newhome: ["transfer"], migrantHouse: ["migrant", "docs"], migrant: ["docs"], outsider: ["transfer"], transfer: [] }[G.s] || [];
    return `<div class="rx-ans"><h3>${esc(G.d)}：${esc(c[1])}${r && r.v ? chip(r.v) : ""}</h3>
      <p>${r && r.a ? esc(r.a) : "2026 年公开的文件里没有写这种情况，请打电话问区里。"}${r ? yearTag(r.y) : ""}</p>
      ${more.length ? `<dl class="rx-qas">${more.map((k) => qa(G.d, k)).join("")}</dl>` : ""}
      ${D.timeline && D.timeline.length ? `<h4>${A.year} 年的时间安排</h4><ol class="rx-time">${D.timeline.map((t) => `<li><b>${esc(t.t)}</b><span>${esc(t.what)}</span></li>`).join("")}</ol>` : ""}
      <p class="rx-foot">${D.phone && D.phone.a ? `${esc(G.d)}招生咨询：<b>${esc(D.phone.a)}</b>　` : ""}<a href="#/schools?d=${encodeURIComponent(G.d)}">看${esc(G.d)}的全部初中 →</a></p></div>`;
  }

  const mark = (t, ws) => ws.reduce((s, w) => (w ? s.split(esc(w)).join(`<mark>${esc(w)}</mark>`) : s), esc(t));
  function findHTML() {
    const ws = G.q.trim().split(/\s+/).filter(Boolean);
    if (!ws.length) return "";
    const l = A.primaries.filter((p) => ws.every((w) => p._h.includes(w.toLowerCase())) && (p.to || []).length);
    const zs = [];
    Object.keys(A.schools).forEach((id) => A.schools[id].ways.forEach((w) => { if (w.t === "zone" && ws.every((x) => (w.zone || "").includes(x))) zs.push([id, w]); }));
    if (!l.length && !zs.length) return `<p class="rx-tip">没有查到“${esc(G.q.trim())}”。换一个更短的词试试，比如只写小区的名字，或者路名。</p>`;
    const link = (id) => { const s = window.QCSchools._h.byId(id); return s ? `<a href="#/schools/${esc(id)}">${esc(s.name)}</a>` : ""; };
    const all = l.length + zs.length;
    return `<p class="rx-tip">查到 ${all} 条${all > 30 ? "，先显示 30 条，再多写几个字会更准" : ""}</p><ul class="rx-find">${zs.map(([id, w]) => `<li><div class="rx-find-h"><b>按住址划片</b><i>→</i>${link(id)}</div><p>${mark(w.zone, ws)}</p></li>`)
      .concat(l.map((p) => `<li><div class="rx-find-h"><b>${mark(p.n, ws)}</b><i>→</i>${p.to.map(link).join("、")}</div>${p.z ? `<p>${mark(p.z, ws)}</p>` : ""}</li>`)).slice(0, 30).join("")}</ul>`;
  }

  function privateHTML() {
    const l = (A.privates || []);
    if (!l.length) return "";
    const H = window.QCSchools._h;
    return `<section class="panel sc-sec rx"><h2>民办初中：不看房子，看报名和派位</h2>
      <p class="rx-line">民办初中不划学区，买房、租房都不影响。报名的人比名额多，就用电脑随机抽，不考试、不看成绩（济南外国语学校例外：先抽签，再参加测评）。</p>
      <div class="rx-tb"><table class="sc-cmpt"><thead><tr><th scope="col">学校</th><th scope="col">初一计划</th><th scope="col">面向社会抽签</th><th scope="col">一年学费</th><th scope="col">报名时间</th></tr></thead>
      <tbody>${l.map((x) => { const s = x.id && H.byId(x.id); return `<tr><th scope="row">${s ? `<a href="#/schools/${esc(x.id)}">${esc(x.n)}</a>` : esc(x.n)}</th><td>${esc(x.plan || "未查到")}</td><td>${esc(x.open || "未查到")}</td><td>${esc(x.fee || "未查到")}</td><td>${esc(x.time || "未查到")}</td></tr>`; }).join("")}</tbody></table></div></section>`;
  }

  function render(el, queryStr) {
    rootEl = el;
    const p = new URLSearchParams(queryStr || "");
    if (p.has("d")) G.d = p.get("d") || "";
    if (p.has("s")) G.s = p.get("s") || "";
    if (p.has("q")) G.q = p.get("q") || "";
    const icoX = window.QuanchengExamEngine.ICO.x;
    el.innerHTML = `<div class="page-t sc-page-t"><div><h1>怎么进初中</h1><p>济南大多数公办初中不看你家离初中多近，只看孩子在哪所<b>小学</b>毕业。</p></div>${window.QCHighSchools ? window.QCHighSchools.topTabsHTML("ruxue") : ""}</div>
      <section class="panel sc-sec rx"><h2>先弄懂这一条路</h2>
        <ol class="rx-steps">
          <li><b>房子和户口</b><span>孩子的户口、自家的住宅、住的地方，三样在同一个地址。</span></li>
          <li><b>对口的小学</b><span>地址在哪所小学的学区里，就上哪所小学。</span></li>
          <li><b>对口的初中</b><span>小学毕业，全年级一起升进对口的初中，不考试。</span></li>
        </ol>
        <p class="rx-note">所以买学区房，要看的是<b>小学的学区</b>，不是初中的地址。章丘区、长清区还有一些初中直接按住址划片，下面选到这两个区会写清楚。</p>
      </section>
      <section class="panel sc-sec rx"><h2>查对口：输入小学、小区或路名</h2>
        <div class="search sc-search"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
          <input type="search" id="rxQ" value="${esc(G.q)}" placeholder="比如：经十一路小学 / 领秀城 / 花园路" autocomplete="off" aria-label="输入小学、小区或路名" />
          <button type="button" class="x-ic ${G.q ? "" : "hidden"}" data-rx-clear aria-label="清空">${icoX}</button></div>
        <div id="rxFind">${findHTML()}</div>
      </section>
      <section class="panel sc-sec rx"><h2>按我家的情况查</h2>
        <div class="rx-pick"><span>哪个区</span><div class="rx-opts" role="group" aria-label="选区">${Object.keys(A.districts).map((d) => `<button type="button" class="${G.d === d ? "on" : ""}" aria-pressed="${G.d === d}" data-rx-d="${esc(d)}">${esc(d)}</button>`).join("")}</div></div>
        <div class="rx-pick"><span>哪种情况</span><div class="rx-opts is-case" role="group" aria-label="选家里的情况">${CASES.map((c) => `<button type="button" class="${G.s === c[0] ? "on" : ""}" aria-pressed="${G.s === c[0]}" data-rx-s="${c[0]}"><b>${esc(c[1])}</b><small>${esc(c[2])}</small></button>`).join("")}</div></div>
        <div id="rxAns" aria-live="polite">${answerHTML()}</div>
      </section>
      ${privateHTML()}
      <p class="sc-note">以上按 ${A.year} 年各区公布的招生规定整理。每年都可能变，买房、报名以前，一定先打电话问清楚当年的规定。</p>`;
    document.title = "怎么进初中（学区、买房、租房、民办） - 泉城题库";
    bind();
  }

  function pick() {
    rootEl.querySelectorAll("[data-rx-d]").forEach((b) => { const on = b.dataset.rxD === G.d; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    rootEl.querySelectorAll("[data-rx-s]").forEach((b) => { const on = b.dataset.rxS === G.s; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    rootEl.querySelector("#rxAns").innerHTML = answerHTML();
  }
  function bind() {
    if (bound) return;
    bound = true;
    let t = 0;
    document.addEventListener("input", (e) => {
      if (e.target.id !== "rxQ") return;
      G.q = e.target.value;
      rootEl.querySelector("[data-rx-clear]").classList.toggle("hidden", !G.q);
      clearTimeout(t);
      t = setTimeout(() => { const f = document.getElementById("rxFind"); if (f) f.innerHTML = findHTML(); }, 120);
    });
    document.addEventListener("click", (e) => {
      const b = e.target.closest && e.target.closest("[data-rx-d],[data-rx-s],[data-rx-clear]");
      if (!b || !rootEl || !rootEl.contains(b)) return;
      if ("rxClear" in b.dataset) { G.q = ""; const q = document.getElementById("rxQ"); q.value = ""; q.focus(); b.classList.add("hidden"); document.getElementById("rxFind").innerHTML = ""; return; }
      if (b.dataset.rxD) G.d = b.dataset.rxD; else G.s = b.dataset.rxS;
      pick();
    });
  }

  // 列表页用：一句话说明，和能被搜到的文字
  const lineOf = (id) => ((A && A.schools[id]) || {}).line || "";
  const shortOf = (id) => ((A && A.schools[id]) || {}).short || "";
  function hayOf(id) {
    const a = A && A.schools[id];
    if (!a) return "";
    return a.ways.map((w) => [w.zone, (w.from || []).map((n) => { const p = primOf(n); return `${n} ${p && p.z ? p.z : ""}`; }).join(" ")].join(" ")).join(" ");
  }

  window.QCAdmission = { ensureLoaded, ready, render, sectionHTML, lineOf, shortOf, hayOf };
})();
