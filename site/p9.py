R='/home/user/tw-site/'
def ed(f,rs):
    s=open(R+f,encoding='utf8').read()
    for a,b in rs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf8').write(s)
ed('exam-engine.js',[('  function syncEvidence() {\n    if (!window.QCEn || !engineState.paper || engineState.paper.subject !== "英语") return;','''  // 语文：离这道题最近的文章排在前面（“现代文·主观题”用的是前一大题的文章）
  function cnBoxes(secs, k, get) {
    const L = secs.map((s, i) => ({ id: s.id, i })).filter((x) => x.i <= k && secs[x.i].type !== "writing").sort((a, b) => b.i - a.i).slice(0, 4);
    return L.map((x) => ({ id: x.id, el: get(x.id) })).filter((x) => x.el);
  }
  function syncQuotes(root) {
    const secs = engineState.paper.sections, get = (id) => root.querySelector(`[data-passage="${CSS.escape(id)}"] .exam-passage`), all = new Map();
    secs.forEach((sec, k) => root.querySelectorAll(`#sec_${CSS.escape(sec.id)} .x-ana`).forEach((ana) => {
      const hit = findQ(ana.closest(".x-q").id.replace("qcard_", ""));
      if (!ana._cn) ana._cn = window.QCCn.link(ana, cnBoxes(secs, k, get));
      ana._cn.forEach((q) => { if (!all.has(q.id)) all.set(q.id, new Map()); const m = all.get(q.id), o = m.get(q.key); if (o) { if (hit && !o.nums.includes(hit.q.num)) o.nums.push(hit.q.num); } else m.set(q.key, { ...q, nums: hit ? [hit.q.num] : [] }); });
    }));
    secs.forEach((sec) => { const el = get(sec.id); if (!el) return; const L = [...(all.get(sec.id) || new Map()).values()], sig = L.map((q) => q.key + q.nums + q.c).join(";") || "0"; if (el._ev === sig || (sig === "0" && !el._ev)) return; el._ev = sig; window.QCCn.paint(el, L); });
  }
  function syncEvidence() {
    if (window.QCCn && engineState.paper && engineState.paper.subject === "语文") { const r = document.getElementById("examWorkspace"); if (r) syncQuotes(r); return; }
    if (!window.QCEn || !engineState.paper || engineState.paper.subject !== "英语") return;'''),
('    const b = e.target.closest && e.target.closest(".en-go"); if (!b) return;\n    const [sid, ii] = b.dataset.evGo.split("|"), root = document.getElementById("examWorkspace");\n    const ms = ii','''    const b = e.target.closest && e.target.closest(".en-go, .cn-q"); if (!b) return;
    const root = document.getElementById("examWorkspace"), cn = b.dataset.cnGo, [sid, ii] = (cn || b.dataset.evGo).split("|");
    const ms = cn ? [...root.querySelectorAll(`[data-passage="${CSS.escape(sid)}"] mark.cn-m`)].filter((m) => m.dataset.k.split("\\n").includes(cn)) : ii'''),
('    if (!ms.length) { // 七选五','    if (!ms.length && cn) return;\n    if (!ms.length) { // 七选五'),
])
s=open(R+'index.html',encoding='utf8').read(); s=s.replace('<script src="qc-en.js?v=1"></script>','<script src="qc-en.js?v=1"></script>\n  <script src="qc-cn.js?v=1"></script>'); open(R+'index.html','w',encoding='utf8').write(s)
c=open(R+'site.css',encoding='utf8').read()
c+='''/* 语文：引文和原文同色 */
.cn-q { display: inline; padding: 1px 3px; border: 0; border-radius: 3px; background: var(--k0, var(--mark)); color: inherit; font: inherit; text-align: inherit; cursor: pointer; box-decoration-break: clone; -webkit-box-decoration-break: clone; } .cn-q:hover { text-decoration: underline; text-underline-offset: 4px; }
mark.cn-m { background: var(--k0, var(--mark)); color: inherit; border-radius: 3px; } .cn-q.c1, mark.cn-m.c1 { --k0: var(--c1); } .cn-q.c2, mark.cn-m.c2 { --k0: var(--c2); } .cn-q.c3, mark.cn-m.c3 { --k0: var(--c3); } .cn-q.c4, mark.cn-m.c4 { --k0: var(--c4); } .cn-q.c5, mark.cn-m.c5 { --k0: var(--c5); } .cn-q.c6, mark.cn-m.c6 { --k0: var(--c6); }
.cn-n { margin: 0 3px 0 1px; padding: 1px 5px; border-radius: 4px; background: var(--part); color: var(--card); font: 600 11px/1.4 var(--ui); vertical-align: 2px; } mark.cn-m.is-now { animation: enNow 1.4s ease; } @media (prefers-reduced-motion: reduce) { mark.cn-m.is-now { animation: none; } }
'''
open(R+'site.css','w',encoding='utf8').write(c)
