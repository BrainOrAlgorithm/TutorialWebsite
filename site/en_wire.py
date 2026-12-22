import re
R = '/home/user/tw-site/'
s = open(R + 'exam-engine.js', encoding='utf8').read()


def r(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:80])
    s = s.replace(a, b)


r('mxFrame = requestAnimationFrame(() => { mxFrame = 0; typesetMath(document); });',
  'mxFrame = requestAnimationFrame(() => { mxFrame = 0; typesetMath(document); syncEvidence(); });')
r('  if (typeof MutationObserver !== "undefined") {', '''  // 英语：把已展开的精讲用到的依据句在原文里标出来，段落前标段号
  function syncEvidence() {
    if (!window.QCEn || !engineState.paper || engineState.paper.subject !== "英语") return;
    const root = document.getElementById("examWorkspace"); if (!root) return;
    engineState.paper.sections.forEach((sec) => {
      const el = root.querySelector(`[data-passage="${CSS.escape(sec.id)}"] .exam-passage`); if (!el || sec.type === "writing") return;
      const want = new Map();
      root.querySelectorAll(`#sec_${CSS.escape(sec.id)} .en-go`).forEach((b) => {
        const hit = findQ(b.closest(".x-q").id.replace("qcard_", ""));
        b.dataset.evGo.split("|")[1].split(",").forEach((i) => { if (!want.has(+i)) want.set(+i, new Set()); if (hit) want.get(+i).add(hit.q.num); });
      });
      const sig = [...want].map(([i, n]) => `${i}:${[...n]}`).join(";") || "0";
      if (el._ev === sig) return;
      el._ev = sig;
      window.QCEn.paint(el, sec, want);
    });
  }
  // “在原文里看”：滚到那一句并闪一下；离开了题目就给一个回来的按钮
  const backBtn = document.createElement("button");
  backBtn.type = "button"; backBtn.className = "en-back"; backBtn.textContent = "回到这道题"; backBtn.hidden = true;
  let backCard = null, backTimer = 0;
  backBtn.addEventListener("click", () => { backBtn.hidden = true; if (backCard && backCard.isConnected) window.scrollTo({ top: backCard.getBoundingClientRect().top + window.scrollY - 76, behavior: "smooth" }); });
  document.body.append(backBtn);
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest(".en-go"); if (!b) return;
    const [sid, ii] = b.dataset.evGo.split("|"), root = document.getElementById("examWorkspace");
    const ms = ii.split(",").flatMap((i) => [...root.querySelectorAll(`[data-passage="${CSS.escape(sid)}"] mark.en-m[data-s="${i}"]`)]);
    if (!ms.length) { UI.toast("原文里没有找到这一句"); return; }
    const y = window.scrollY; backCard = b.closest(".x-q");
    ms[0].scrollIntoView({ block: "center", behavior: "smooth" });
    ms.forEach((m) => { m.classList.remove("is-now"); void m.offsetWidth; m.classList.add("is-now"); });
    clearTimeout(backTimer);
    backTimer = setTimeout(() => { ms.forEach((m) => m.classList.remove("is-now")); backBtn.hidden = Math.abs(window.scrollY - y) < 120; backTimer = setTimeout(() => { backBtn.hidden = true; }, 15000); }, 1400);
  });
  if (typeof MutationObserver !== "undefined") {''')
r('''    const wrongPick = isSectionGraded(sec.id)''', '''    const en = subjectNow() === "英语" && window.QCEn && q.analysis && !q.solution && !listenOnly && !pend;
    const enOpt = en && /^[A-G]$/.test(String(q.answer || "").trim()) && (q.options || []).find((o) => getOptionLetter(o) === String(q.answer).trim()), enZh = enOpt && q.optionsZh && q.optionsZh[String(q.answer).trim()];
    const wrongPick = isSectionGraded(sec.id)''')
r('''${q.analysis && !listenOnly && !q.solution ? renderAnalysis(q.analysis, q.answer) : ""}''',
  '''${en ? window.QCEn.render(sec, q, { rich: renderRichText, t: (x) => escapeHTML(typo(x)), check: `${ICO.check}<span class="sr">正确</span>`, cross: `${ICO.cross}<span class="sr">错误</span>` }) : q.analysis && !listenOnly && !q.solution ? renderAnalysis(q.analysis, q.answer) : ""}''')
r('<strong>${formatDisplayAnswer(q.answer)}</strong>', '<strong>${formatDisplayAnswer(q.answer)}</strong>${enOpt && getOptionBody(enOpt) ? `<span class="en-ansx"><span lang="en">${renderRichText(getOptionBody(enOpt))}</span>${enZh ? `<span class="en-gl">${escapeHTML(typo(enZh))}</span>` : ""}</span>` : ""}')
r('row("考点", `<p>${renderRichText(kp)}</p>`, "is-kp")', 'row(en ? "记住" : "考点", `<p>${renderRichText(kp)}</p>`, "is-kp")')
open(R + 'exam-engine.js', 'w', encoding='utf8').write(s)

h = open(R + 'index.html', encoding='utf8').read()
h = h.replace('  <script src="exam-engine.js?v=108">', '  <script src="qc-en.js?v=1"></script>\n  <script src="exam-engine.js?v=109">')
h = re.sub(r'site\.css\?v=\d+', 'site.css?v=14', h)
assert 'qc-en.js' in h
open(R + 'index.html', 'w', encoding='utf8').write(h)

css = open('/tmp/claude-0/s/505180673132/scratchpad/site/en.css', encoding='utf8').read()
c = open(R + 'site.css', encoding='utf8').read()
if '英语精讲：依据句' not in c:
    open(R + 'site.css', 'w', encoding='utf8').write(c.rstrip('\n') + '\n\n' + css)
print('ok')
