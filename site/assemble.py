import re
D='/tmp/claude-0/s/505180673132/scratchpad/site/'
L=open(D+'engine.before.js',encoding='utf-8').read()
R=lambda n: open(D+n,encoding='utf-8').read()
def cut(a,b,new=''):
    global L
    i=L.index(a); j=L.index(b,i+len(a)); L=L[:i]+new+L[j:]
def sub(a,b,n=1):
    global L
    assert L.count(a)>=1,(a[:80],L.count(a))
    if n==1: assert L.count(a)==1,(a[:80],L.count(a))
    L=L.replace(a,b)
q=R('q.js'); s=R('sec.js'); e=R('ev.js')
# ---- 头部 ----
cut('/**\n','(function () {','''/**
 * 泉城题库 · 做题引擎
 * 试卷页（左文右题、答题卡、计时与模拟考试）、批改与自评、逐题解析、逐句翻译、整篇连读、错题收集、Word 导出。
 * 每次操作只更新被点到的那一题，不重画整页。
 */
''')
sub('''    splitRatio: 52,''','''    splitRatio: 50,''')
sub('''    fontFamily: "sans", // sans | serif | kai
''','''    fontFamily: "sans", // 数理等科正文：sans | serif | kai
    enFontFamily: "serif", // 英语英文：serif | sans
''')
sub('''    openQuestionKeys: new Set(),
    transMode''','''    openQuestionKeys: new Set(),
    closedKeys: new Set(),
    selfMarks: {},
    mock: null,
    transMode''')
sub('''    mobileSheetOpen: false,
    exportPaperId: null,
    zoomSpotlight: null,''','''    exportPaperId: null,''')
cut('  function getBridge() {','  const { getPaperProvenance','''  const UI = window.QCUI;
  function getBridge() {
    return window.QuanchengBridge || { isPaperFav: () => false, toggleFavPaper: () => false, onExamClosed: () => {}, onProgressChanged: () => {}, onWrongBookChanged: () => {} };
  }
  // 模拟考试交卷前：不显示任何解析、翻译和答案
  const locked = () => Boolean(engineState.mock && !engineState.submitted);

''')
sub('  const { getPaperProvenance,','  const { typo: typoRaw, getPaperProvenance,')
sub('''  function escapeHTML(str) {''','''  let docMode = false; // 正在生成 Word 时为 true：公式保持一行，不用网页专用的分数与斜体
  const subjectNow = () => (engineState.paper && engineState.paper.subject) || "";
  const typo = (s, sub) => typoRaw(s, sub || subjectNow());

  // 数学、物理题干里的简单分数写成上下结构，变量与点名用数学斜体，与解析里的公式和印刷试卷保持一致
  const NOT_VAR = new Set(["SAS", "ASA", "AAS", "SSS", "HL", "SSA", "AAA", "SA", "AA", "PK", "AI", "APP", "NBA", "CBA", "VR", "GPS", "KTV", "ETC", "PC", "DNA", "PM", "AM", "AQI"]);
  function mathy(html) {
    const sub = subjectNow();
    if (docMode || (sub !== "数学" && sub !== "物理")) return html;
    return html.split(/(<[^>]+>|&[a-z#0-9]+;)/).map((t, i) => {
      if (i % 2 || !t) return t;
      if (sub === "数学") {
        t = t.replace(/(^|[^\\w√)\\]²³⁴°′π.\\/⁰¹⁻])(?:\\(([^()（）/\\u4e00-\\u9fff]{1,14})\\)|(\\d*√\\d+|\\d{1,4}[a-z]?|[a-zπ]))\\/(?:\\(([^()（）/\\u4e00-\\u9fff]{1,14})\\)|(√\\d+|\\d{1,4}))(?![\\w√(\\/²³⁴π]|\\.\\d)/g, (m, a, n1, n2, d1, d2) => (n2 && d2 && +n2 > 1900 && +d2 <= 31 ? m : `${a}\\u0001${n1 || n2}\\u0002${d1 || d2}\\u0003`));
      }
      if (sub === "数学") {
        t = t.replace(/(^|[^A-Za-z])([A-Z]{1,5}|[a-z])(?![A-Za-z])/g, (m, a, v, off, all) => {
          const rest = all.slice(off + m.length), before = all.slice(0, off + a.length);
          if (NOT_VAR.has(v)) return m;
          if (/^[A-H]$/.test(v) && (/(?:选|项|答案|答)[：:\\s]*$/.test(before) || /^\\s*(?:[.．、]|选?项|正确|错误|符合|不符|[：:])/.test(rest))) return m;
          if (/^[mgstlhkL]$/.test(v) && /\\d\\s?$/.test(before) && !/^\\s*[\\d²³+\\-−=×÷<>≤≥),，]/.test(rest)) return m;
          return `${a}\\u0004${v}\\u0005`;
        });
      }
      return t.replace(/\\u0001/g, '<span class="fr"><span>').replace(/\\u0002/g, "</span><span>").replace(/\\u0003/g, "</span></span>").replace(/\\u0004/g, '<var>').replace(/\\u0005/g, "</var>");
    }).join("");
  }

  function escapeHTML(str) {''')
sub('''    let safe = escapeHTML(str);
    safe = safe.replace(/&lt;u&gt;([\\s\\S]*?)&lt;\\/u&gt;/gi, "<u>$1</u>");
    safe = safe.replace(/&lt;dot''','''    return mathy(richText(str));
  }
  function richText(str) {
    let safe = escapeHTML(typo(str));
    safe = safe.replace(/&lt;u&gt;([\\s\\S]*?)&lt;\\/u&gt;/gi, "<u>$1</u>");
    safe = safe.replace(/&lt;dot''')
L=re.sub(r'<th style="[^"]*">\$\{h\}</th>','<th>${h}</th>',L); L=re.sub(r'<td style="[^"]*">\$\{c\}</td>','<td>${c}</td>',L)
L=L.replace('<div class="qc-md-table-wrap" style="overflow-x:auto;margin:10px 0;"><table class="qc-md-table" style="border-collapse:collapse;width:auto;min-width:60%;max-width:100%;font-size:0.92em;background:#ffffff;border:1.5px solid #94a3b8;">','<div class="qc-md-table-wrap"><table class="qc-md-table">')
assert 'border:1px solid #cbd5e1;background' not in L
# ---- 数学解析 ----
sub('''    const s = String(str == null ? "" : str);
    return s.split(''','''    const s = typo(str == null ? "" : str, subjectNow() || "数学");
    return s.split(''')
sub('''      return escapeHTML(part).replace(/\\*\\*([^*]+)\\*\\*/g, "<strong>$1</strong>").replace(/\\n/g, "<br>");''','''      return mathy(escapeHTML(part).replace(/\\*\\*([^*]+)\\*\\*/g, "<strong>$1</strong>").replace(/\\n/g, "<br>"));''')
cut('''  function renderMathSolutionHTML(q) {''','''  function qKey(''','''  function renderMathSolutionHTML(q) {
    const s = q && q.solution;
    if (!s) return "";
    const T = renderMathText;
    const list = (arr) => (Array.isArray(arr) ? arr : arr ? [arr] : []).filter(Boolean);
    const row = (k, body, cls) => (body ? `<div class="x-step ${cls || ""}"><b class="x-lab">${k}</b><div>${body}</div></div>` : "");
    const ul = (arr) => (list(arr).length === 1 ? `<p>${T(list(arr)[0])}</p>` : list(arr).length ? `<ul class="x-ul">${list(arr).map((x) => `<li>${T(x)}</li>`).join("")}</ul>` : "");
    const kn = list(s.knowledge).map((k) => `<div><dt>${T(k.name)}</dt><dd>${T(k.content)}</dd></div>`).join("");
    const figs = list(s.figures).map((f) => `
      <figure class="ms-fig">
        <button type="button" class="ms-fig-svg" data-zoom-sol="1" data-zoom-title="第 ${escapeHTML(q.num)} 题解题图" aria-label="放大查看解题图">${sanitizeSolutionSvg(f.svg)}</button>
        ${list(f.legend).length || f.caption ? `<figcaption>${list(f.legend).length ? `<ul class="ms-legend">${list(f.legend).map((l) => `<li><span class="ms-swatch ms-sw-${escapeHTML(l.style || "dash")}" style="--c:${escapeHTML(/^#[0-9a-f]{3,8}$/i.test(l.color || "") ? l.color : "#e11d48")}"></span><span>${T(l.label)}</span></li>`).join("")}</ul>` : ""}${f.caption ? `<p>${T(f.caption)}</p>` : ""}</figcaption>` : ""}
      </figure>`).join("");
    const opts = list(s.options).map((o) => `<li class="${o.correct ? "ok" : "bad"}"><b>${escapeHTML(o.key)}</b><i>${o.correct ? ICO.check : ICO.cross}<span class="sr">${o.correct ? "正确" : "错误"}</span></i><div>${T(o.reason)}</div></li>`).join("");
    const steps = list(s.steps).map((st, i) => `
      <li><b class="ms-no">${i + 1}</b><div>
        <h5>${T(st.title)}</h5>
        ${list(st.work).map((w) => `<div class="ms-line">${T(w)}</div>`).join("")}
        ${st.why ? `<p class="ms-why"><span>依据</span>${T(st.why)}</p>` : ""}
      </div></li>`).join("");
    return `
      <div class="math-sol">
        ${s.stemIssue ? row("题目说明", `<p>${T(s.stemIssue)}</p>`, "is-note") : ""}
        ${s.answerCheck === "official_wrong" && s.answerNote ? row("答案勘误", `<p>${T(s.answerNote)}</p>`, "is-note") : ""}
        ${kn ? row("知识点", `<dl class="ms-kn">${kn}</dl>`) : ""}
        ${row("思路", s.idea ? `<p>${T(s.idea)}</p>` : "")}
        ${figs ? row("图解", figs, "is-fig") : ""}
        ${opts ? row("逐项看", `<ul class="ms-opts">${opts}</ul>`) : ""}
        ${steps ? row("解答", `<ol class="ms-steps">${steps}</ol>`, "is-steps") : ""}
        ${row("检验", s.check ? `<p>${T(s.check)}</p>` : "")}
        ${row("评分", ul(s.scoring))}
        ${row("易错", ul(s.pitfalls), "is-trap")}
        ${row("方法", s.summary ? `<p>${T(s.summary)}</p>` : "", "is-kp")}
      </div>`;
  }

''')
sub('''    return `${mm}:${ss}`;''','''    const hh = Math.floor(s / 3600);
    return hh ? `${hh}:${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}:${ss}` : `${mm}:${ss}`;''')
sub('''  // ==================== 卷源出处档案 & 多格式套卷统一规范化引擎 ====================
''','')
zi=e.index('  // ==================== 看大图'); zoom=e[zi:]; ev=e[:zi]
cut('  // ==================== 聚光灯','  function svgToPngDataURL',zoom)
# ---- 进度与错题 ----
sub('''    if (!engineState.paper) return;
    const stats = computePaperStats''','''    if (!engineState.paper || engineState.paper.virtual) return;
    const stats = computePaperStats''')
sub('''      essays: engineState.essays,
''','''      essays: engineState.essays,
      selfMarks: engineState.selfMarks,
      mock: engineState.mock,
''')
sub('''      totalCount: stats.total,
''','''      totalCount: stats.total,
      gradableCount: stats.gradable,
''')
cut('  function recordWrongQuestions(','  function savePrefs() {','''  // 收错题：只收做了但没做对的题（空着的不算错题）；错题本里已有的题这次做对了，标成“已掌握”
  function recordWrongQuestions(paper, onlySecId, onlyNum) {
    const map = new Map(getWrongBook().map((it) => [it.id, it]));
    let added = 0, touched = false;
    (paper.sections || []).forEach((sec) => {
      if (sec.type === "writing" || (onlySecId && sec.id !== onlySecId)) return;
      (sec.questions || []).forEach((q) => {
        if (q.mode === "draw" || (onlyNum !== undefined && q.num !== onlyNum)) return;
        const userVal = String(engineState.answers[qKey(sec.id, q.num)] || "").trim();
        const res = evaluateQuestion(sec, q, userVal);
        if (res.pending || !res.answered) return;
        const f = q.from || { paperId: paper.id, secId: sec.id, num: q.num };
        const src = window.QCData.get(f.paperId) || paper;
        const id = `${f.paperId}::${f.secId}::${f.num}`, old = map.get(id);
        if (res.correct) { if (old && !old.ok) { old.ok = true; old.okAt = Date.now(); touched = true; } return; }
        map.set(id, {
          id, paperId: f.paperId, paperTitle: src.shortTitle || src.title, grade: src.grade, subject: src.subject, district: src.district, year: src.year,
          secId: f.secId, secTitle: getShortSectionTitle(q.from ? q.from.secTitle || sec.title : sec.title), secType: sec.type, qNum: f.num,
          stem: q.stem, options: q.options || [], answer: q.answer, analysis: q.analysis || "", keyPoint: [q.keyPoint, q.trap].filter(Boolean).join("\\n"),
          topic: window.QCTopics ? window.QCTopics.tagQuestion(src, sec, q).t : "",
          userWrongAnswer: userVal || (res.partial ? "自评：对了一部分" : "自评：没做对"),
          visualId: getQuestionVisualId(q.from ? src : paper, sec, q), optionVisuals: getOptionVisualMap(q.from ? src : paper, sec, q),
          wrongCount: old ? (old.wrongCount || 1) + 1 : 1, addedAt: Date.now(), ok: false
        });
        added += 1;
      });
    });
    if (added || touched) saveWrongBook([...map.values()].sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0)));
    return added;
  }

''')
# ---- 判题 ----
sub('''  function evaluateQuestion(sec, q, userVal) {
    const raw = String(userVal || "").trim();''','''  // ctx：导出其他试卷时传入该卷自己的 { paper, marks }；平时用当前打开的试卷
  function evaluateQuestion(sec, q, userVal, ctx) {
    const raw = String(userVal || "").trim();
    const paper = (ctx && ctx.paper) || engineState.paper;''')
sub('''    if (!raw) return { answered: false, correct: false, partial''','''    if (q._subj === undefined) q._subj = Boolean(paper && window.QCTopics && window.QCTopics.isSubjective(paper, sec, q));
    if (q._subj) {
      const m = ((ctx && ctx.marks) || engineState.selfMarks)[qKey(sec.id, q.num)], pts = q.points || 4;
      return { answered: Boolean(raw || m), self: true, pending: !m, correct: m === "right", partial: m === "half", partialPts: m === "right" ? pts : m === "half" ? Math.round(pts / 2) : 0, maxPts: pts, caseHint: false };
    }
    if (!raw) return { answered: false, correct: false, partial''')
sub('''engineState.paper && /英语|english/i.test(String(engineState.paper.subject || ""))''','''paper && /英语|english/i.test(String(paper.subject || ""))''')
cut('''  function formatDisplayAnswer(ansStr) {''','''  // 纯文本版''','''  function formatDisplayAnswer(ansStr) {
    const same = (x) => normalizeFillAnswer(x).replace(/\\s+/g, "").replace(/[，；、]/g, ",").replace(/[−–—]/g, "-").toLowerCase();
    const parts = String(ansStr || "").split("|").map((s) => s.trim()).filter(Boolean);
    if (parts.length <= 1) return renderRichText(parts[0] || "");
    const seen = new Set([same(parts[0])]);
    const alts = parts.slice(1).filter((x) => { const k = same(x); if (seen.has(k)) return false; seen.add(k); return true; });
    if (!alts.length || subjectNow() === "数学" || subjectNow() === "物理") return renderRichText(parts[0]);
    return `${renderRichText(parts[0])}<span class="alt-ans-note">也可以写：${alts.slice(0, MAX_SHOWN_ALT_ANSWERS).map((x) => renderRichText(x)).join("；")}${alts.length > MAX_SHOWN_ALT_ANSWERS ? ` 等 ${alts.length} 种` : ""}</span>`;
  }

''')
cut('''  function getSectionTypeLabel(type) {''','''  // 同义答案较多时''','')
# ---- 计时 ----
cut('''  function updateTimerDisplays() {''','''  function stopTimerHandle() {''','''  function timerText() {
    const m = engineState.mock && !engineState.submitted ? engineState.mock.min * 60 - engineState.elapsedSec : engineState.elapsedSec;
    return formatTimer(Math.max(0, m));
  }
  function updateTimerDisplays() {
    const left = locked() ? engineState.mock.min * 60 - engineState.elapsedSec : Infinity;
    document.querySelectorAll("[data-timer-text]").forEach((el) => { el.textContent = timerText(); });
    document.querySelectorAll(".x-time").forEach((b) => { b.classList.toggle("is-paused", !engineState.timerRunning && !engineState.submitted); b.classList.toggle("is-low", left <= 300); });
  }

  function startTimer() {
    stopTimerHandle();
    engineState.timerRunning = true;
    engineState.timerHandle = setInterval(() => {
      if (!engineState.paper || !engineState.timerRunning) return;
      engineState.elapsedSec += 1;
      updateTimerDisplays();
      if (locked()) {
        const left = engineState.mock.min * 60 - engineState.elapsedSec;
        if (left === 300) UI.toast("离交卷还有 5 分钟");
        if (left <= 0) { submitFullPaper(true); return; }
      }
      if (engineState.elapsedSec % 15 === 0) savePaperProgress();
    }, 1000);
    updateTimerDisplays();
  }

''')
cut('''  function resetTimer() {''','''  // ==================== 英文原文与范文语音朗读''','')
# ---- 朗读 ----
sub('''      btn.textContent = btn.dataset.speakLabel || "朗读";
      btn.classList.remove("active");''','''      btn.innerHTML = `${ICO.sound}${escapeHTML(btn.dataset.speakLabel || "朗读")}`;
      btn.classList.remove("on");''')
sub('''        btnEl.textContent = "⏹ 停止朗读";
        btnEl.classList.add("active");''','''        btnEl.innerHTML = `${ICO.pause}停止朗读`;
        btnEl.classList.add("on");''')
sub('// ==================== 逐句对照翻译（属于解析内容：与解析同样的登录解锁规则） ====================','// ==================== 逐句对照翻译 ====================')
sub('''    const mode = engineState.transMode[sec.id];
    if (mode''','''    if (locked()) return false;
    const mode = engineState.transMode[sec.id];
    if (mode''')
sub('''  function renderTransEnglish(str) {
    let safe = escapeHTML(str);''','''  function renderTransEnglish(str) {
    let safe = escapeHTML(typo(str, "英语"));''')
sub('''title="${tip}" aria-label="${tip}">${saved ? "✓" : "+"}</button>''','''title="${tip}" aria-label="${escapeHTML(word)}：${tip}">${saved ? "✓" : "+"}</button>''')
sub('''<span class="tr-g-part">${escapeHTML(p.part || "")}</span><span class="tr-g-note">${escapeHTML(p.note || "")}</span>''','''<span class="tr-g-part">${escapeHTML(typo(p.part || "", "英语"))}</span><span class="tr-g-note">${escapeHTML(typo(p.note || "", "英语"))}</span>''')
sub('''<summary>本篇语法汇总 · ${map.size} 类语法点，共 ${total} 处<span class="tr-gs-hint">点句子可跳回原句</span></summary>''','''<summary>本篇语法汇总<span class="tr-gs-hint">${map.size} 类，共 ${total} 处，点一下跳到原句</span></summary>''')
sub('''${item.zh ? `<div class="tr-zh">${escapeHTML(item.zh)}</div>` : ""}''','''${item.zh ? `<div class="tr-zh">${escapeHTML(typo(item.zh))}</div>` : ""}''')
sub('''    if (!isSectionUnlocked(secIdx) || !readAllItems(sec)) return "";''','''    if (locked() || !readAllItems(sec)) return "";''')
sub('''<button type="button" class="btn btn-outline btn-xs read-all-btn ${on ? "active" : ""}"''','''<button type="button" class="x-tool read-all-btn ${on ? "on" : ""}"''')
sub('''title="用本站录音从第一句连续读到最后一句，当前句在逐句翻译中高亮">${on ? "⏹ 停止连读" : label}</button>''','''title="从第一句连续读到最后一句，读到哪句亮哪句">${on ? `${ICO.pause}停止连读` : `${ICO.sound}${label}`}</button>''')
sub('''<button type="button" class="btn btn-outline btn-xs gram-toggle ${on ? "active" : ""}" data-toggle-gram="1" title="显示或隐藏每句下面的语法点">${on ? "语法点 ✓" : "语法点"}</button>''','''<button type="button" class="x-tool gram-toggle ${on ? "on" : ""}" data-toggle-gram="1" title="显示或隐藏每句下面的语法点">语法点</button>''')
sub('''      btn.textContent = on ? `⏹ 停止连读 ${ra.i + 1}/${ra.n}` : (btn.dataset.speakLabel || "整篇连读");
      btn.classList.toggle("active", Boolean(on));''','''      btn.innerHTML = on ? `${ICO.pause}停止连读 ${ra.i + 1}/${ra.n}` : `${ICO.sound}${escapeHTML(btn.dataset.speakLabel || "整篇连读")}`;
      btn.classList.toggle("on", Boolean(on));''')
cut('''  function renderTransToggleHTML(sec, secIdx, on) {''','''  // ==================== 渲染原文''','''  function renderTransToggleHTML(sec, secIdx, on) {
    if (!hasTranslation(sec) || sec.type === "writing" || locked()) return "";
    const spoiler = !on && sectionHasBlanks(sec) && !isSectionGraded(sec.id) && !engineState.showAllHandouts;
    return `<button type="button" class="x-tool tr-toggle ${on ? "on" : ""}" data-toggle-trans="${escapeHTML(sec.id)}">${on ? "只看原文" : spoiler ? "逐句翻译（含答案）" : "逐句翻译"}</button>`;
  }

''')
# ---- 原文 ----
i=L.index('  function renderPassageHTML('); j=L.index('  // ==================== 渲染单道题')
P=L[i:j]
P=P.replace('const imgTransOn = isSectionUnlocked(secIdx) && isTranslationOn(sec);','const imgTransOn = isTranslationOn(sec);')
P=P.replace('hasTranslation(sec) && isSectionUnlocked(secIdx) && isTranslationOn(sec)','hasTranslation(sec) && isTranslationOn(sec)')
P=P.replace('<span class="passage-bar-label">${imgTransOn ? "图中文字 · 逐句对照翻译" : "图片阅读材料"}</span>','<span class="passage-bar-label">${imgTransOn ? "图中文字对照" : "看图阅读"}</span>')
P=P.replace('本篇阅读材料为图片，请结合题目配图作答；点击「逐句翻译」可查看图中全部文字的中英对照。','这篇阅读材料是图片，看上面的图作答。做完后点“逐句翻译”，可以看图中全部文字的中英对照。')
P=P.replace('<span class="passage-bar-label">${transOn ? "原文 · 逐句对照翻译" : "原文精读材料"}</span>','<span class="passage-bar-label">${transOn ? "逐句对照" : isEn ? "原文" : "选文"}</span>')
a=P.index('${readAllBtnHTML(sec, secIdx) || `<button'); b=P.index('</button>`}',a)+len('</button>`}')
P=P[:a]+'''${readAllBtnHTML(sec, secIdx) || (isEn && !locked() ? `<button type="button" class="x-tool ${isSpeaking ? "on" : ""}" data-speak-key="${escapeHTML(speakKey)}" data-speak-passage="${escapeHTML(sec.id)}" data-speak-label="听原文">${isSpeaking ? `${ICO.pause}停止朗读` : `${ICO.sound}听原文`}</button>` : "")}'''+P[b:]
P=P.replace('''    const speakKey = `passage_${sec.id}`;''','''    const isEn = subjectNow() === "英语";
    const speakKey = `passage_${sec.id}`;''')
P=P.replace('<span class="blank-placeholder">______</span>','<span class="blank-placeholder"></span>')
P=P.replace('''        const res = evaluateQuestion(sec, q, userVal);
        cls +=''','''        const res = evaluateQuestion(sec, q, userVal);
        if (!res.pending) cls +=''')
P=P.replace('''<span class="blank-val">${escapeHTML(displayVal)}</span>''','''<span class="blank-val">${escapeHTML(typo(displayVal))}</span>''')
assert 'isSectionUnlocked' not in P and 'btn-outline' not in P
L=L[:i]+P+L[j:]
# ---- 单题 + 讲义 ----
q0=q.index('  // 无录音原文的听力题'); icons=q[:q.index('  // ==================== 题目')]
L=L.replace('  function qKey(secId, num) {',icons+'  function qKey(secId, num) {',1)
hi=s.index('  // 大题标题里')
cut('  // ==================== 渲染单道题','  // ==================== 渲染写作大题','  // ==================== 题目 ====================\n'+q[q0:]+s[:hi])
# ---- 写作 ----
i=L.index('  function renderWritingBodyHTML('); j=L.index('  // ==================== 渲染整个大题卡片')
L=L[:i]+'''  const essayCount = (t) => (subjectNow() === "语文" ? `${String(t || "").replace(/\\s+/g, "").length} 字` : `${countEnglishWords(t)} 词`);

  function renderWritingBodyHTML(sec, secIdx) {
    const essayText = engineState.essays[sec.id] || "";
    const cn = subjectNow() === "语文";
    const hasModel = Boolean(String(sec.modelEssay || "").trim() || sec.writingGuide);
    const show = !locked() && hasModel && (engineState.submitted || engineState.showAllHandouts || engineState.openEssaySections.has(sec.id));
    let model = "";
    if (show) {
      const speakKey = `essay_${sec.id}`, isSpeaking = engineState.speakingKey === speakKey;
      const trOn = hasTranslation(sec) && isTranslationOn(sec);
      model = `
          <div class="model-essay-card">
            <div class="passage-toolbar"><span class="passage-bar-label">参考范文${sec.writingGuide && sec.writingGuide.wordCount ? `<small>${escapeHTML(String(sec.writingGuide.wordCount))}</small>` : ""}</span>
              <div class="passage-bar-actions">${hasTranslation(sec) ? `<button type="button" class="x-tool tr-toggle ${trOn ? "on" : ""}" data-toggle-trans="${escapeHTML(sec.id)}">${trOn ? "只看英文" : "逐句翻译"}</button>` : ""}${trOn ? grammarToggleHTML(sec) : ""}${readAllBtnHTML(sec, 0) || (cn ? "" : `<button type="button" class="x-tool ${isSpeaking ? "on" : ""}" data-speak-key="${escapeHTML(speakKey)}" data-speak-essay="${escapeHTML(sec.id)}" data-speak-label="听范文">${isSpeaking ? `${ICO.pause}停止朗读` : `${ICO.sound}听范文`}</button>`)}</div></div>
            <div class="model-essay-body ${trOn ? "exam-passage-bilingual" : "exam-passage"}">${trOn ? renderTranslationHTML(sec) : renderRichText(sec.modelEssay || "")}</div>
          </div>
          ${renderWritingGuideHTML(sec)}`;
    }
    return `
      <div class="writing-workspace">
        <textarea class="x-area writing-textarea" rows="10" data-essay-sec="${escapeHTML(sec.id)}" aria-label="作文答题区" placeholder="在这里写作文，会自动保存草稿"${engineState.submitted ? "" : ""}>${escapeHTML(essayText)}</textarea>
        <div class="writing-actions"><span class="writing-word-count" id="wc_${escapeHTML(sec.id)}">${essayCount(essayText)}</span>${hasModel && !locked() && !engineState.submitted && !engineState.showAllHandouts ? `<button type="button" class="btn" data-toggle-essay="${escapeHTML(sec.id)}">${show ? "收起范文" : sec.writingGuide ? "看范文和写作思路" : "看参考范文"}</button>` : ""}</div>
        ${model}
      </div>`;
  }

'''+L[j:]
# ---- 整页、事件、打开关闭 ----
cut('  // ==================== 渲染整个大题卡片','  function refreshIfOpen() {',s[hi:]+ev)
sub('    if (engineState.paper) renderExamWorkspace();\n  }\n\n  function getCurrentPaper','    if (engineState.paper) keepPlace(firstVisibleCard(), renderExamWorkspace);\n  }\n\n  function getCurrentPaper')
sub('''  function openPaperAt(paperId, secId, sentenceEn) {
    openPaper(paperId);
    const paper = engineState.paper;
    if (!paper || paper.id !== paperId) return;''','''  async function openPaperAt(paperId, secId, sentenceEn) {
    if (!(await openPaper(paperId))) return;
    const paper = engineState.paper;
    if (!paper || paper.id !== paperId) return;''')
sub('''    if (sec && isSectionUnlocked(secIdx)) {''','''    if (sec) {''')
sub('''    const norm = (t) => String(t || "").replace(/\\s+/g, " ").trim().toLowerCase();
    setTimeout''','''    const norm = (t) => String(t || "").replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[—–]/g, "-").replace(/\\s*-+\\s*/g, "-").replace(/…/g, "...").replace(/\\s+/g, " ").trim().toLowerCase();
    setTimeout''')
# ---- 导出 ----
cut('  // ==================== 导出模式选择弹窗','  function closeExportModal() {','''  // ==================== 下载试卷 ====================
  function openExportModal(paperId) {
    const paper = window.QCData.get(paperId) || engineState.paper;
    if (!paper) return;
    engineState.exportPaperId = paper.id;
    const modal = document.getElementById("exportModal");
    const sub = document.getElementById("exportModalSubtitle");
    const wrongBtn = document.getElementById("exportWrongBtn");
    if (sub) sub.textContent = cleanPaperTitle(paper.title);
    if (wrongBtn) {
      const prog = loadPaperProgress(paper.id);
      wrongBtn.classList.toggle("hidden", !(prog && prog.submitted && prog.correctCount < (prog.gradableCount === undefined ? prog.totalCount : prog.gradableCount)));
    }
    modal.classList.remove("hidden");
    const first = modal.querySelector("[data-export-mode]"); if (first) first.focus({ preventScroll: true });
  }

''')
sub('''    getBridge().showToast(`正在将 ${idSet.size} 幅高清插图嵌入 Word 文档，请稍候...`);''','''    UI.toast(`正在生成 Word，共 ${idSet.size} 幅配图，请稍等`);''')
i=L.index('  async function downloadPaperWord('); j=L.index('    const visualIds = new Set();',i)
L=L[:i]+'''  async function downloadPaperWord(paperOrId, mode) {
    const pid = typeof paperOrId === "string" ? paperOrId : paperOrId && paperOrId.id;
    let paper = engineState.paper && engineState.paper.id === pid ? engineState.paper : null;
    if (!paper) { try { paper = await window.QCData.load(pid); } catch { UI.toast("试卷没有加载出来，请检查网络后再试"); return; } }
    const cur = engineState.paper && engineState.paper.id === paper.id;
    const saved = cur ? null : loadPaperProgress(paper.id);
    const answersMap = cur ? engineState.answers : (saved && saved.answers) || {};
    const marks = cur ? engineState.selfMarks : (saved && saved.selfMarks) || {};

'''+L[j:]
sub('''    const html = buildWordHTML(paper, mode, pngMap, answersMap);
    const suffix = mode === "wrong" ? "（个人错题巩固讲义版）" : mode === "full" ? "（含解析与名师讲义版）" : "（标准印刷原卷版）";''','''    docMode = true;
    let html = "";
    try { html = buildWordHTML(paper, mode, pngMap, answersMap, marks); } finally { docMode = false; }
    const suffix = mode === "wrong" ? "（错题）" : mode === "full" ? "（含答案解析）" : "（原卷）";''')
sub('''    getBridge().showToast(`已导出：${paper.shortTitle || paper.title}${suffix}.doc`);''','''    UI.toast(`已下载：${paper.shortTitle || paper.title}${suffix}`);''')
sub('''  function buildWordHTML(paper, mode, pngMap, answersMap) {''','''  function buildWordHTML(paper, mode, pngMap, answersMap, marks) {
    const ctx = { paper, marks: marks || {} };''')
sub('''qList = qList.filter((q) => !isAnswerPending(q) && !evaluateQuestion(sec, q, (answersMap || {})[qKey(sec.id, q.num)]).correct);''','''qList = qList.filter((q) => { const r = evaluateQuestion(sec, q, (answersMap || {})[qKey(sec.id, q.num)], ctx); return !r.pending && !r.correct; });''')
sub('''const modeLabel = isWrong ? "专属错题巩固讲义版" : isFull ? "完整答案解析与名师讲义版" : "标准印刷原卷版";''','''const modeLabel = isWrong ? "错题" : isFull ? "含答案解析" : "原卷";''')
sub('''${isWrong ? "泉城题库 · 个人错题精编巩固卷" : `绝密★启用前 · ${escapeHTML(prov.sourceOrg)} · ${escapeHTML(prov.examType)}`}''','''${isWrong ? "泉城题库 · 错题" : `${escapeHTML(prov.sourceOrg)} · ${escapeHTML(prov.examType)}`}''')
sub('''<p class="footer-note">由「泉城题库 · 济南中高考全科题库与名师讲义平台」出版级排版导出（BrainOrAlgorithm/TutorialWebsite）</p>''','''<p class="footer-note">泉城题库 · brainoralgorithm.github.io/TutorialWebsite</p>''')
sub('''${q.keyPoint && !isListeningNoScript(sec) ? `<p><strong>【核心考点】</strong>${renderRichText(q.keyPoint)}</p>` : ""}
              </div>''','''${docSolutionHTML(q)}
                ${q.keyPoint && !isListeningNoScript(sec) ? `<p><strong>【考点】</strong>${renderRichText(q.keyPoint)}</p>` : ""}
                ${q.trap && !isListeningNoScript(sec) ? `<p><strong>【易错】</strong>${renderRichText(q.trap)}</p>` : ""}
              </div>''')
sub('''${q.analysis && !isListeningNoScript(sec) ? `<p><strong>【逐题精析】''','''${q.analysis && !q.solution && !isListeningNoScript(sec) ? `<p><strong>【解析】''')
sub('★ 专属名师讲义：','本大题讲义：'); sub('核心考点精讲：','考点：'); sub('高频必背词块：','词块：'); sub('考场提分技巧：','技巧：'); L=L.replace('【满分参考范文】','【参考范文】').replace('【满分写作思路】','【写作思路】')
sub('''  function buildPrintGradeWordCSS() {''','''  // Word 里没有公式排版：把解答步骤中的 LaTeX 转成普通文字写法
  function texToText(t) {
    let s = String(t || "");
    const R = [[/\\\\d?frac\\{([^{}]*)\\}\\{([^{}]*)\\}/g, "($1)/($2)"], [/\\\\sqrt\\[3\\]\\{([^{}]*)\\}/g, "∛($1)"], [/\\\\sqrt\\{([^{}]*)\\}/g, "√($1)"], [/\\\\(?:text|mathrm|mathbf|operatorname|boxed|overline)\\{([^{}]*)\\}/g, "$1"], [/\\^\\{?\\\\circ\\}?/g, "°"]];
    for (let k = 0; k < 4; k++) R.forEach(([a, b]) => { s = s.replace(a, b); });
    const sup = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹", "-": "⁻", "+": "⁺", n: "ⁿ" };
    s = s.replace(/\\^\\{([\\d+\\-n]+)\\}|\\^([\\dn])/g, (m, a, b) => [...(a || b)].map((c) => sup[c]).join("")).replace(/_\\{?([\\w]+)\\}?/g, "$1").replace(/\\^\\{([^{}]*)\\}/g, "^($1)").replace(/\\^\\\\prime|\\\\prime/g, "′");
    const M = { times: "×", div: "÷", cdot: "·", pm: "±", mp: "∓", leq: "≤", le: "≤", leqslant: "≤", geq: "≥", ge: "≥", geqslant: "≥", neq: "≠", ne: "≠", approx: "≈", angle: "∠", triangle: "△", perp: "⊥", parallel: "∥", cong: "≌", sim: "∽", therefore: "∴", because: "∵", pi: "π", alpha: "α", beta: "β", theta: "θ", odot: "⊙", Rightarrow: "⇒", rightarrow: "→", to: "→", Leftrightarrow: "⇔", infty: "∞", Delta: "Δ", rho: "ρ", eta: "η", Omega: "Ω", ldots: "…", cdots: "…", dots: "…", quad: " ", qquad: "  ", sin: "sin", cos: "cos", tan: "tan" };
    return s.replace(/\\\\begin\\{[^}]*\\}(?:\\{[^}]*\\})?|\\\\end\\{[^}]*\\}|\\\\(?:left|right|displaystyle|big|Big)\\b/g, "").replace(/\\\\([A-Za-z]+)/g, (m, w) => (w in M ? M[w] : w)).replace(/\\\\\\\\/g, "；").replace(/\\\\[,;:!\\s]/g, " ").replace(/\\\\([{}%])/g, "$1").replace(/[{}&]/g, "").replace(/\\(([\\w√π²³.]+)\\)\\/\\(([\\w√π²³.]+)\\)/g, "$1/$2").replace(/√\\((\\w)\\)/g, "√$1").replace(/\\s+/g, " ").trim();
  }
  const docText = (t) => escapeHTML(String(t || "").replace(/\\$\\$([\\s\\S]+?)\\$\\$|\\$([^$]+?)\\$/g, (m, a, b) => texToText(a || b))).replace(/\\*\\*([^*]+)\\*\\*/g, "<strong>$1</strong>");
  function docSolutionHTML(q) {
    const s = q.solution;
    if (!s) return "";
    const arr = (v) => (Array.isArray(v) ? v : v ? [v] : []).filter(Boolean);
    return [
      arr(s.knowledge).length ? `<p><strong>【知识点】</strong>${arr(s.knowledge).map((k) => `${docText(k.name)}：${docText(k.content)}`).join("；")}</p>` : "",
      s.idea ? `<p><strong>【思路】</strong>${docText(s.idea)}</p>` : "",
      arr(s.options).map((o) => `<p>${escapeHTML(o.key)}（${o.correct ? "正确" : "错误"}）${docText(o.reason)}</p>`).join(""),
      arr(s.steps).length ? `<p><strong>【解答】</strong></p>${arr(s.steps).map((st, i) => `<p>${i + 1}. <strong>${docText(st.title)}</strong></p>${arr(st.work).map((w) => `<p style="margin-left:14pt;">${docText(w)}</p>`).join("")}${st.why ? `<p style="margin-left:14pt;color:#64748b;">依据：${docText(st.why)}</p>` : ""}`).join("")}` : "",
      arr(s.pitfalls).length ? `<p><strong>【易错】</strong>${arr(s.pitfalls).map(docText).join("；")}</p>` : ""
    ].join("");
  }

  function buildPrintGradeWordCSS() {''')
sub('''      .qc-dot { font-weight: bold;''','''      .qc-md-table { border-collapse: collapse; margin: 4pt 0; }
      .qc-md-table th, .qc-md-table td { border: 0.75pt solid #334155; padding: 3pt 7pt; text-align: center; }
      .alt-ans-note { color: #64748b; }
      .qc-dot { font-weight: bold;''')
# 错题本导出
sub('''    const list = Array.isArray(items) && items.length ? items : getWrongBook();
    if (!list.length) {
      getBridge().showToast("当前错题本为空，刷题交卷后会自动收录错题");
      return;
    }''','''    const list = Array.isArray(items) && items.length ? items : getWrongBook();
    if (!list.length) { UI.toast("错题本还是空的"); return; }
    // 配图存在各自的试卷里，先把用到的试卷加载进来
    await Promise.all([...new Set(list.map((it) => it.paperId))].map((id) => window.QCData.load(id).catch(() => null)));''')
sub('''    const itemsHTML = list.map((it, idx) => {''','''    docMode = true;
    const itemsHTML = list.map((it, idx) => {''')
sub('''          <div class="ans-block">
            <p class="wrong-tag">【曾错答案】${escapeHTML(it.userWrongAnswer || "未作答")}（累计出错 ${it.wrongCount || 1} 次）</p>''','''          <div class="ans-block">
            <p class="wrong-tag">【上次作答】${escapeHTML(it.userWrongAnswer || "未作答")}（错过 ${it.wrongCount || 1} 次）</p>''')
sub('''【逐题精析】</strong>${renderRichText(it.analysis)}''','''【解析】</strong>${renderRichText(it.analysis)}'''); sub('''【核心考点】</strong>${renderRichText(it.keyPoint)}''','''【考点】</strong>${renderRichText(it.keyPoint)}''')
sub('''      `;
    }).join("");

    const html = `
      <html''','''      `;
    }).join("");
    docMode = false;

    const html = `
      <html''')
i=L.index('  async function downloadWrongBookWord('); T=L[i:]
T=T.replace('''<body${paper.subject === "语文" ? ' class="doc-chinese"' : ""}>''','<body>',1).replace('<title>泉城题库 · 个人错题精编讲义</title>','<title>泉城题库 · 错题本</title>').replace('<p class="secret-mark">泉城题库 · 个人专属错题攻克手册</p>\n','').replace('<h1>个人高频错题精编讲义（共 ${list.length} 题）</h1>','<h1>错题本（共 ${list.length} 题）</h1>')
T=re.sub(r'\n\s*<p class="sub-meta">自动归集自[^\n]*','',T); T=re.sub(r'<p class="footer-note">由「泉城题库」导出[^\n]*</p>','<p class="footer-note">泉城题库 · brainoralgorithm.github.io/TutorialWebsite</p>',T)
T=T.replace('`泉城题库_个人错题精编讲义（共${list.length}题）.doc`','`错题本（${list.length} 题）.doc`').replace('getBridge().showToast(`已导出个人错题讲义（共 ${list.length} 题）`);','UI.toast(`已下载错题本，共 ${list.length} 题`);')
k=T.index('  // ==================== 全局弹窗监听')
T=T[:k]+'''  // ==================== 下载弹窗 ====================
  document.addEventListener("click", (e) => {
    if (!e.target || !e.target.closest) return;
    if (e.target.closest("#closeExportModal") || e.target.id === "exportModal") closeExportModal();
    const b = e.target.closest("[data-export-mode]");
    if (b) { closeExportModal(); downloadPaperWord(engineState.exportPaperId || engineState.paper, b.dataset.exportMode); }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeExportModal(); });

  document.documentElement.dataset.theme = engineState.prefs.theme || "light";
  window.QuanchengExamEngine = {
    getPaperProvenance, openPaper, openVirtual, closePaper, refreshIfOpen, getCurrentPaper, openPaperAt,
    downloadPaperWord, downloadWrongBookWord, openExportModal, getPaperMetaCounts, loadPaperProgress,
    getWrongBook, saveWrongBook, removeWrongItem, clearWrongBook, getIllustrationSVG, openZoomModal,
    renderRichText, cleanPaperTitle, ICO,
    getPrefs: () => engineState.prefs,
    setPref: (k, v) => { engineState.prefs[k] = v; savePrefs(); document.documentElement.dataset.theme = engineState.prefs.theme || "light"; }
  };
})();
'''
L=L[:i]+T
bad=[x for x in ['isSectionUnlocked','isLoggedIn','openAuthModal','data-exam-login','zoomSpotlight','mobileSheet','resetTimer','getSectionTypeLabel','isHandoutRevealed','getBridge().showToast'] if x in L]
print('leftover',bad, len(L.splitlines()))
open('exam-engine.js','w',encoding='utf-8').write(L)
