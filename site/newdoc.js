  // ==================== 下载 Word（真正的 .docx，由 qc-docx.js 打包） ====================
  let docxLoading = null;
  function loadDocx() {
    if (!docxLoading) docxLoading = new Promise((ok, no) => { const s = document.createElement("script"); s.src = "qc-docx.js?v=1"; s.onload = ok; s.onerror = () => { docxLoading = null; no(new Error("docx load failed")); }; document.head.append(s); });
    return Promise.all([docxLoading, loadKatex()]);
  }
  const docPic = (id, w) => { const h = id && getIllustrationSVG(id); return h ? `<span class="pic" data-w="${w}">${h}</span>` : ""; };
  const docPicP = (id, w) => { const h = docPic(id, w); return h ? `<p data-jc="center">${h}</p>` : ""; };
  // 配图宽度：跟着图本身的比例走，长图占满一行，方图小一些
  const docPicW = (id, wide) => { const r = figRatio(getIllustrationSVG(id) || ""); return wide || r >= 2.6 ? 560 : r >= 1.75 ? 400 : r >= 1 ? 270 : 190; };
  const docText = (t) => renderMathText(t);
  const arr1 = (v) => (Array.isArray(v) ? v : v ? [v] : []).filter(Boolean);

  function docOptions(sec, q, optVis) {
    const opts = q.options || [];
    if (!opts.length || sec.type === "gap75") return "";
    if (optVis && opts.some((o) => optVis[getOptionLetter(o)])) {
      const n = opts.length > 2 ? 2 : opts.length, one = (o) => { const l = getOptionLetter(o); return `<td><p data-jc="center"><b>${escapeHTML(l)}</b></p>${docPicP(optVis[l], 230) || `<p>${renderRichText(getOptionBody(o))}</p>`}</td>`; };
      return `<table>${Array.from({ length: Math.ceil(opts.length / n) }, (_, i) => `<tr>${opts.slice(i * n, i * n + n).map(one).join("")}</tr>`).join("")}</table>`;
    }
    const c = optCols(opts);
    return `<div class="opts" data-cols="${c === 3 ? 3 : c}">${opts.map((o) => { const l = getOptionLetter(o), b = getOptionBody(o); return `<p>${escapeHTML(l)}. ${renderRichText(b)}</p>`; }).join("")}</div>`;
  }

  function docSolution(q) {
    const s = q.solution; if (!s) return "";
    const lab = (t) => `<span class="lab">${t}　</span>`;
    return [
      ...arr1(s.knowledge).map((k, i) => `<p>${i ? "" : lab("知识点")}<b>${docText(k.name)}</b>　${docText(k.content)}</p>`),
      s.idea ? `<p>${lab("思路")}${docText(s.idea)}</p>` : "",
      ...arr1(s.figures).map((f) => (f.svg ? `<p data-jc="center"><span class="pic" data-w="330">${f.svg}</span></p>${f.caption ? `<p data-jc="center"><span class="dim">${docText(f.caption)}</span></p>` : ""}` : "")),
      ...arr1(s.options).map((o, i) => `<p>${i ? "" : lab("逐项看")}<b>${escapeHTML(o.key)}</b> ${o.correct ? '<span class="ans">✓</span>' : '<span class="bad">✗</span>'} ${docText(o.reason)}</p>`),
      ...arr1(s.steps).map((st, i) => `<p>${i ? "" : lab("解答")}<b>${i + 1}. ${docText(st.title)}</b></p>${arr1(st.work).map((w) => `<p class="sub">${docText(w)}</p>`).join("")}${st.why ? `<p class="sub"><span class="dim">依据　</span>${docText(st.why)}</p>` : ""}`),
      arr1(s.scoring).length ? `<p>${lab("评分")}${arr1(s.scoring).map(docText).join("；")}</p>` : "",
      ...arr1(s.pitfalls).map((x, i) => `<p>${i ? "" : lab("易错")}${docText(x)}</p>`),
      s.summary ? `<p>${lab("方法")}${docText(s.summary)}</p>` : "",
      s.stemIssue ? `<p>${lab("题目说明")}${docText(s.stemIssue)}</p>` : ""
    ].join("");
  }

  function docAnswer(paper, sec, q, extra) {
    const s = q.solution, a = isAnswerPending(q) ? "官方答案待补录" : s && s.answer ? docText(s.answer) : docText(formatPlainAnswer(q.answer)), av = getAnswerVisualId(paper, sec, q), quiet = isListeningNoScript(sec);
    return `<div class="ans-block">${extra || ""}<p><span class="ans">答案　</span>${a}</p>${docPicP(av, 300)}${s ? docSolution(q) : `${q.analysis && !quiet ? `<p><span class="lab">解析　</span>${renderRichText(q.analysis)}</p>` : ""}${q.keyPoint && !quiet ? `<p><span class="lab">考点　</span>${renderRichText(q.keyPoint)}</p>` : ""}${q.trap && !quiet ? `<p><span class="lab">易错　</span>${renderRichText(q.trap)}</p>` : ""}`}</div>`;
  }

  function docSection(paper, sec, mode, answersMap, ctx) {
    const isFull = mode === "full", isWrong = mode === "wrong", blank = mode === "blank";
    let qs = sec.questions || [];
    if (isWrong) {
      if (sec.type === "writing") return "";
      qs = qs.filter((q) => { const r = evaluateQuestion(sec, q, (answersMap || {})[qKey(sec.id, q.num)], ctx); return !r.pending && !r.correct; });
      if (!qs.length) return "";
    }
    const cn = paper.subject === "语文", sv = getSectionVisualId(paper, sec);
    let h = `<h2>${escapeHTML(sec.title)}</h2>${sec.instruction ? `<p class="inst">${renderRichText(sec.instruction)}</p>` : ""}${docPicP(sv, 600)}`;
    if (sec.passage) h += `<div class="passage ${cn ? "kai" : ""}">${renderRichText(sec.passage).replace(/_{2,}(\d+)_{2,}/g, " <u>　$1　</u> ").replace(/(^|[\s>])(\d+)\.\s*_{3,}/g, "$1 <u>　$2　</u> ").replace(/\((\d+)\)\s*_{3,}/g, " <u>　$1　</u> ")}</div>`;
    if (sec.optionBank && sec.optionBank.length) h += `<div class="opt-bank">${sec.optionBank.map((o) => `<p>${renderRichText(o)}</p>`).join("")}</div>`;
    if (sec.type === "writing") {
      if (blank) h += cn ? '<div class="grid" data-rows="38"></div>' : '<p class="wline"></p>'.repeat(14);
      else {
        const e = sec.essay;
        if (e) h += `<h3>参考范文　${escapeHTML(e.title)}</h3>${e.paras.map(([t, n]) => `<p class="essay">　　${renderRichText(t)}</p>${n ? `<div class="ans-block"><p><span class="lab">点评　</span>${renderRichText(n)}</p></div>` : ""}`).join("")}`;
        else if (sec.modelEssay) h += `<h3>参考范文</h3><p class="${cn ? "essay" : ""}">${renderRichText(sec.modelEssay)}</p>`;
        h += renderWritingGuidePrintHTML(sec);
      }
    } else h += qs.map((q) => {
      const v = getQuestionVisualId(paper, sec, q), pic = v && getIllustrationSVG(v), wide = q.wideVisual;
      let o = `<p class="q-stem"><b>${escapeHTML(q.num)}.</b> ${renderRichText(pic ? stripPictureSpoiler(q.stem) : q.stem)}</p>${pic ? docPicP(v, docPicW(v, wide)) : ""}${docOptions(sec, q, getOptionVisualMap(paper, sec, q))}`;
      if (blank && !(q.options || []).length && !/_{3,}|＿{2,}/.test(String(q.stem))) { const n = onlyDraw(q) ? 6 : q.mode === "draw" || q.mode === "self" || String(q.answer || "").length > 40 ? 6 : 1; o += (cn ? '<p class="wline"></p>' : '<p class="blank"></p>').repeat(n); }
      if (!blank) o += docAnswer(paper, sec, q, isWrong ? `<p><span class="bad">你的作答　</span>${escapeHTML((answersMap || {})[qKey(sec.id, q.num)] || "未作答")}</p>` : "");
      return o;
    }).join("");
    const notice = isFull && arr1(sec.translation).filter((t) => t && t.en);
    if (notice && notice.length) h += `<div class="trans-doc-box"><p class="trans-doc-title">逐句翻译</p>${notice.map((it) => `<p>${renderTransEnglish(it.en).replace(/<span class="tr-fill-num">(\d+)<\/span>/g, "($1) ").replace(/<span class="tr-fill">/g, "<u>").replace(/<\/span>/g, "</u>")}</p>${it.zh ? `<p class="trans-zh">${escapeHTML(it.zh)}</p>` : ""}${arr1(it.words).length ? `<p class="trans-words">${it.words.map((w) => `${escapeHTML(w.w)}${w.pos ? ` ${escapeHTML(w.pos)}` : ""} ${escapeHTML(w.zh || "")}`).join("；")}</p>` : ""}`).join("")}</div>`;
    const k = !blank && !qs.some((q) => q.solution) && sec.handout;
    if (k) h += `<div class="handout-doc-box"><p class="handout-doc-title">本大题讲义　${escapeHTML(k.title)}</p>${arr1(k.corePoints).map((x) => `<p>· ${renderRichText(x)}</p>`).join("")}${arr1(k.vocabulary).length ? `<p><b>词块</b>　${k.vocabulary.map(escapeHTML).join("；")}</p>` : ""}${k.tips ? `<p><b>技巧</b>　${renderRichText(k.tips)}</p>` : ""}</div>`;
    return h;
  }

  function docPaper(paper, mode, answersMap, marks) {
    const blank = mode === "blank", secs = paper.sections || [], roman = secs.map((s, i) => (String(s.title || "").match(/^([一二三四五六七八九十]+)[、.]/) || [0, String(i + 1)])[1]);
    const uniq = roman.filter((x, i) => roman.indexOf(x) === i), info = [paper.duration ? `考试时间 ${paper.duration} 分钟` : "", paper.totalScore ? `满分 ${paper.totalScore} 分` : ""].filter(Boolean).join("　");
    return `<h1>${escapeHTML(cleanPaperTitle(paper.title))}</h1>${mode === "blank" ? "" : `<p class="sub-meta">${mode === "wrong" ? "错题" : "含答案和解析"}</p>`}${info ? `<p class="sub-meta">${info}</p>` : ""}${blank ? `<p class="student-line">学校 ______________　班级 __________　姓名 ______________　考号 ______________</p>${uniq.length > 1 && uniq.length <= 9 ? `<table class="score-tbl"><tr><th>题号</th>${uniq.map((r) => `<th>${escapeHTML(r)}</th>`).join("")}<th>总分</th></tr><tr><td>得分</td>${uniq.map(() => "<td></td>").join("")}<td></td></tr></table>` : ""}` : ""}${secs.map((s) => docSection(paper, s, mode, answersMap, { paper, marks: marks || {} })).join("")}<p class="footer-note">泉城题库　brainoralgorithm.github.io/TutorialWebsite</p>`;
  }

  // 用到的公式、斜体写法都跟着这套试卷的学科走
  function asPaper(paper, f) { const keep = engineState.paper; engineState.paper = paper; try { return f(); } finally { engineState.paper = keep; } }

  async function downloadPaperWord(paperOrId, mode) {
    const pid = typeof paperOrId === "string" ? paperOrId : paperOrId && paperOrId.id;
    UI.toast("正在生成 Word，请稍等");
    let paper = engineState.paper && engineState.paper.id === pid ? engineState.paper : null;
    try { if (!paper) paper = await window.QCData.load(pid); await loadDocx(); } catch { UI.toast("没有加载出来，请检查网络后再试"); return; }
    const cur = engineState.paper && engineState.paper.id === paper.id, saved = cur ? null : loadPaperProgress(paper.id);
    const html = asPaper(paper, () => docPaper(paper, mode, cur ? engineState.answers : (saved && saved.answers) || {}, cur ? engineState.selfMarks : (saved && saved.selfMarks) || {}));
    const suffix = mode === "wrong" ? "（错题）" : mode === "full" ? "（含答案解析）" : "（原卷）";
    try { await window.QCDocx.save(html, `${cleanPaperTitle(paper.title)}${suffix}`); } catch { UI.toast("Word 没有生成出来，请再试一次"); return; }
    closeExportModal();
    UI.toast(`已下载：${paper.shortTitle || paper.title}${suffix}`);
  }

  async function downloadWrongBookWord(items) {
    const list = Array.isArray(items) && items.length ? items : getWrongBook();
    if (!list.length) { UI.toast("错题本还是空的"); return; }
    UI.toast("正在生成 Word，请稍等");
    const papers = {};
    await Promise.all([...new Set(list.map((it) => it.paperId))].map((id) => window.QCData.load(id).then((p) => { papers[id] = p; }).catch(() => null)));   // 配图和最新解析都在各自的试卷里
    try { await loadDocx(); } catch { UI.toast("没有加载出来，请检查网络后再试"); return; }
    const html = `<h1>错题本</h1><p class="sub-meta">共 ${list.length} 题</p>${list.map((it, i) => {
      const p = papers[it.paperId], sec = p && (p.sections || []).find((s) => s.id === it.secId || s.title === it.secTitle && (s.questions || []).some((q) => String(q.num) === String(it.qNum))), q = sec && (sec.questions || []).find((x) => String(x.num) === String(it.qNum));
      const S = sec || { type: it.secType }, Q = q || { num: it.qNum, stem: it.stem, options: it.options, answer: it.answer, analysis: it.analysis, keyPoint: it.keyPoint }, P = p || { id: it.paperId, subject: "" };
      return asPaper(p || engineState.paper, () => `<p class="q-stem"><b>${i + 1}.</b> <span class="dim">${escapeHTML(it.paperTitle)}　第 ${escapeHTML(it.qNum)} 题</span></p><p>${renderRichText(it.visualId ? stripPictureSpoiler(Q.stem) : Q.stem)}</p>${docPicP(it.visualId, it.visualId ? docPicW(it.visualId) : 260)}${docOptions(S, Q, it.optionVisuals)}${docAnswer(P, S, Q, `<p><span class="bad">上次作答　</span>${escapeHTML(it.userWrongAnswer || "未作答")}<span class="dim">（错过 ${it.wrongCount || 1} 次）</span></p>`)}`);
    }).join("")}<p class="footer-note">泉城题库　brainoralgorithm.github.io/TutorialWebsite</p>`;
    try { await window.QCDocx.save(html, `错题本（${list.length} 题）`); } catch { UI.toast("Word 没有生成出来，请再试一次"); return; }
    UI.toast(`已下载错题本，共 ${list.length} 题`);
  }

