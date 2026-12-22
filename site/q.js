  // ==================== 图标 ====================
  const svgI = (d, w) => `<svg class="i" viewBox="0 0 24 24" width="${w || 18}" height="${w || 18}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICO = {
    back: svgI('<path d="M15 5l-7 7 7 7"/>', 20),
    check: svgI('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 16),
    cross: svgI('<path d="M6 6l12 12M18 6L6 18"/>', 16),
    star: svgI('<path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.6 9.7l5.8-.8z"/>', 18),
    flag: svgI('<path d="M6 21V4m0 0h11l-2.4 4L17 12H6"/>', 15),
    sheet: svgI('<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>', 20),
    book: svgI('<path d="M12 6.5C10.4 5 8 4.5 4 4.5v13.6c4 0 6.4.6 8 2 1.6-1.4 4-2 8-2V4.5c-4 0-6.4.5-8 2zM12 6.5v13.6"/>', 20),
    down: svgI('<path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 20h14"/>', 18),
    text: svgI('<path d="M3 19L8.5 5h1L15 19M5 14.5h8M15.5 19l3-8h.8l2.7 8M16.7 16.5h4.300"/>', 20),
    clock: svgI('<circle cx="12" cy="12.5" r="7.5"/><path d="M12 8.5v4l2.6 1.6"/>', 16),
    pause: svgI('<path d="M9 6v12M15 6v12"/>', 15),
    play: svgI('<path d="M8 5.5v13l10.5-6.5z"/>', 15),
    zoom: svgI('<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5M10.5 8v5M8 10.5h5"/>', 15),
    chev: svgI('<path d="M7 10l5 5 5-5"/>', 15),
    sound: svgI('<path d="M5 9.5v5h3.200L13 18.5v-13L8.200 9.5zM16.5 9a4.200 4.200 0 010 6"/>', 16),
    x: svgI('<path d="M6 6l12 12M18 6L6 18"/>', 20)
  };

  // ==================== 题目 ====================
  // 无录音原文的听力题：只给原卷答案，不展示解析与讲义
  function isListeningNoScript(sec) {
    if (!sec) return false;
    const isListening = /听力/.test(String(sec.title || "")) || /listen/i.test(String(sec.id || ""));
    return isListening && !String(sec.passage || "").trim() && !sec.transcript;
  }

  function renderOptionZh(zhMap, letter) {
    const zh = zhMap && typeof zhMap === "object" ? zhMap[letter] : "";
    return zh ? `<span class="opt-zh">${escapeHTML(String(zh))}</span>` : "";
  }

  // 解析是否展开：手动收起 > 手动展开 > 全部展开 > 批改后只自动展开没做对的题。模拟考试交卷前一律不显示。
  function isAnaOpen(sec, key, res) {
    if (engineState.mock && !engineState.submitted) return false;
    if (engineState.closedKeys.has(key)) return false;
    if (engineState.openQuestionKeys.has(key) || engineState.showAllHandouts) return true;
    return isSectionGraded(sec.id) && !res.correct;
  }

  function figRatio(html) {
    const m = html.match(/<img[^>]*?width="(\d+)" height="(\d+)"/);
    if (m) return +m[1] / +m[2];
    const v = html.match(/viewBox="[\d.\s-]*?([\d.]+)\s+([\d.]+)"/);
    return v ? +v[1] / +v[2] : 0;
  }
  function figWidth(html, max) {
    const m = html.match(/<img[^>]*?width="(\d+)"/);
    return m ? Math.min(max, Math.max(120, Math.round(+m[1] / 1.6))) : max;
  }

  function renderFigure(id, title, kind) {
    const html = getIllustrationSVG(id);
    if (!html) return "";
    const r = figRatio(html);
    // 横长图放在题干下面占满宽度；方图、竖图放在题干右侧，和纸质试卷一致
    const wide = kind === "answer" || kind === "section" || !r || r >= 1.75;
    const w = figWidth(html, kind === "section" ? 760 : wide ? (r > 3 ? 760 : 600) : r < 0.8 ? 220 : 280);
    return `<figure class="x-fig ${wide ? "is-wide" : "is-side"}" style="--fw:${w}px" data-zoom-svg="${escapeHTML(id)}" data-zoom-title="${escapeHTML(title)}"><div class="x-fig-in">${html}</div><button type="button" class="x-fig-z" aria-label="放大查看配图">${ICO.zoom}</button></figure>`;
  }

  // 选项排成 4 / 2 / 1 列：按最长选项的显示宽度决定，绝不出现 3+1 的孤行
  function optCols(opts) {
    if (opts.length !== 4 && opts.length !== 2) return opts.length === 3 ? 3 : 1;
    const w = Math.max(...opts.map((o) => [...getOptionBody(o).replace(/<[^>]+>/g, "").replace(/\$/g, "")].reduce((n, c) => n + (c.charCodeAt(0) > 0x2e80 ? 1 : 0.55), 0)));
    return w <= 8.5 && opts.length === 4 ? 4 : w <= 20 ? 2 : 1;
  }

  // 解析正文：①②③ 开头的每一步单独成行，步骤名对齐在左侧
  function renderAnalysis(text) {
    const lines = String(text || "").split(/\n+/).map((x) => x.trim()).filter(Boolean);
    const blocks = [];
    lines.forEach((ln) => {
      const m = ln.match(/^([①-⑳])\s*(?:\*\*)?\s*([^：:*\n，。]{1,10}?)\s*(?:\*\*)?\s*[：:]\s*(?:\*\*)?\s*([\s\S]*)$/);
      const n = !m && ln.match(/^([①-⑳]|[（(]\d+[）)])\s*([\s\S]*)$/);
      if (m) blocks.push({ k: m[2], t: [m[3]] });
      else if (n && lines.length > 1) blocks.push({ no: n[1].replace("(", "（").replace(")", "）"), t: [n[2]] });
      else if (blocks.length && (blocks[blocks.length - 1].k || blocks[blocks.length - 1].no)) blocks[blocks.length - 1].t.push(ln);
      else blocks.push({ t: [ln] });
    });
    return blocks.map((b) => {
      const body = b.t.map((x) => `<p>${renderRichText(x)}</p>`).join("");
      return b.k ? `<div class="x-step"><b class="x-lab">${escapeHTML(b.k)}</b><div>${body}</div></div>`
        : b.no ? `<div class="x-step is-no"><b class="x-lab">${escapeHTML(b.no)}</b><div>${body}</div></div>` : `<div class="x-para">${body}</div>`;
    }).join("");
  }

  function renderControl(sec, q, key, userVal, res, showZh) {
    const graded = isSectionGraded(sec.id) && !res.pending;
    const optZh = showZh && q.optionsZh && typeof q.optionsZh === "object" ? q.optionsZh : null;
    const optVis = getOptionVisualMap(engineState.paper, sec, q);
    const opts = Array.isArray(q.options) ? q.options : [];
    const disabled = engineState.submitted ? " disabled" : "";

    if (q.mode === "draw" || res.self) {
      const mark = engineState.selfMarks[key];
      const seen = isAnaOpen(sec, key, res);
      const btn = (v, t) => `<button type="button" class="x-self-b is-${v} ${mark === v ? "on" : ""}" data-self="${escapeHTML(key)}" data-self-v="${v}">${t}</button>`;
      return `
        ${q.mode === "draw" ? "" : `<textarea class="x-area" rows="2" data-fill-q="${escapeHTML(key)}" placeholder="在草稿纸上写出过程，也可以把关键步骤或结果记在这里"${disabled}>${escapeHTML(userVal)}</textarea>`}
        ${engineState.mock && !engineState.submitted ? "" : seen || mark ? `<div class="x-self"><span>对照答案，给自己判一下：</span>${btn("right", "做对了")}${btn("half", "对了一部分")}${btn("wrong", "没做对")}</div>` : ""}`;
    }
    if (sec.type === "gap75") {
      const letters = (opts.length ? opts : ["A", "B", "C", "D", "E", "F", "G"]).map(getOptionLetter);
      const ans = getOptionLetter(q.answer);
      return `<div class="x-pills" role="radiogroup">${letters.map((l) => {
        const on = userVal === l;
        return `<button type="button" role="radio" aria-checked="${on}" class="x-pill ${on ? "on" : ""} ${graded ? (l === ans ? "ok" : on ? "bad" : "") : ""}" data-choose-q="${escapeHTML(key)}" data-choose-val="${escapeHTML(l)}"${disabled}>${escapeHTML(l)}</button>`;
      }).join("")}</div>`;
    }
    if (!opts.length) {
      const long = String(q.answer || "").split("|")[0].length > 24;
      return `<div class="x-fill"><input type="text" class="${graded ? (res.correct ? "ok" : "bad") : ""} ${long ? "is-long" : ""}" data-fill-q="${escapeHTML(key)}" value="${escapeHTML(userVal)}" placeholder="${escapeHTML(q.placeholder || "填写答案，按回车到下一题")}" autocomplete="off" autocapitalize="off" spellcheck="false"${disabled} />${graded && res.caseHint ? `<p class="x-hint">拼写正确，注意大小写：${escapeHTML(String(q.answer).split("|")[0])}</p>` : ""}</div>`;
    }
    const multi = sec.type === "multi_mcq";
    const picked = new Set(multi ? parseMultiLetters(userVal) : userVal ? [getOptionLetter(userVal)] : []);
    const right = new Set(multi ? parseMultiLetters(q.answer) : [getOptionLetter(q.answer)]);
    const cols = optVis ? (opts.length === 4 ? 4 : opts.length) : optCols(opts);
    return `
      ${multi ? `<p class="x-rule">多选题：至少选两项，全对满分，漏选得部分分，错选不得分</p>` : ""}
      <div class="x-opts c${cols} ${optVis ? "is-pic" : ""}" ${multi ? 'role="group"' : 'role="radiogroup"'}>${opts.map((o) => {
        const l = getOptionLetter(o), on = picked.has(l), ok = right.has(l);
        const st = graded ? (ok ? (on || !multi ? "ok" : "miss") : on ? "bad" : "") : "";
        const pic = optVis && optVis[l] ? getIllustrationSVG(optVis[l]) : "";
        return `<button type="button" ${multi ? "" : 'role="radio"'} aria-${multi ? "pressed" : "checked"}="${on}" class="x-opt ${on ? "on" : ""} ${st}" ${multi ? `data-toggle-multi-q="${escapeHTML(key)}"` : `data-choose-q="${escapeHTML(key)}"`} data-choose-val="${escapeHTML(l)}"${disabled}>
          <span class="x-dot ${multi ? "sq" : ""}">${st === "ok" || st === "miss" ? ICO.check : st === "bad" ? ICO.cross : escapeHTML(l)}</span><span class="x-opt-t">${st ? `<i class="x-opt-l">${escapeHTML(l)}.</i> ` : ""}${pic ? `<span class="x-opt-pic">${pic}</span>` : renderRichText(getOptionBody(o))}${st === "miss" ? '<em class="x-miss">漏选</em>' : ""}${renderOptionZh(optZh, l)}</span></button>`;
      }).join("")}</div>`;
  }

  function renderAnswerPanel(sec, q, key, res) {
    const listenOnly = isListeningNoScript(sec);
    const pend = isAnswerPending(q);
    const userVal = String(engineState.answers[key] || "").trim();
    const ansVis = getAnswerVisualId(engineState.paper, sec, q);
    const row = (k, body, cls) => `<div class="x-step ${cls || ""}"><b class="x-lab">${k}</b><div>${body}</div></div>`;
    const kp = String(q.keyPoint || "").trim(), core = String(q.core || "").trim();
    const vocab = q.handout && Array.isArray(q.handout.vocab) ? q.handout.vocab.filter(Boolean) : [];
    const more = listenOnly || q.solution ? "" : [
      kp && !String(q.analysis || "").includes(kp) ? row("考点", `<p>${renderRichText(kp)}</p>`, "is-kp") : "",
      core && core !== kp && !String(q.analysis || "").includes(core) ? row("讲解", `<p>${renderRichText(core)}</p>`) : "",
      q.trap && !kp.includes(q.trap) ? row("易错", `<p>${renderRichText(q.trap)}</p>`, "is-trap") : "",
      vocab.length && !hasTranslation(sec) ? row("积累", `<p class="x-voc">${vocab.map((v) => `<span>${renderRichText(String(v))}</span>`).join("")}</p>`) : ""
    ].join("");
    const wrongPick = isSectionGraded(sec.id) && !res.pending && !res.correct && !res.self && userVal;
    return `
      <div class="x-ana">
        <div class="x-ans"><span>${listenOnly ? "原卷答案" : "答案"}</span>${pend ? `<em>${listenOnly ? "原卷没有附听力答案" : "待补录"}</em>` : q.solution && q.solution.answer ? `<strong class="is-math">${renderMathText(q.solution.answer)}</strong>` : `<strong>${formatDisplayAnswer(q.answer)}</strong>`}${wrongPick ? `<i>你的答案：${escapeHTML(userVal)}</i>` : ""}</div>
        ${pend && !listenOnly ? '<p class="x-para">这道题的官方答案还没有补录，本题不计分，也不会进错题本。</p>' : ""}
        ${ansVis ? `<div class="x-ansfig"><b class="x-lab">参考作图</b>${renderFigure(ansVis, `第 ${q.num} 题 · 参考作图`, "answer")}</div>` : ""}
        ${q.solution && !listenOnly ? renderMathSolutionHTML(q) : ""}
        ${q.analysis && !listenOnly && !q.solution ? renderAnalysis(q.analysis) : ""}
        ${more}
      </div>`;
  }

  function renderQuestionCardHTML(sec, secIdx, q) {
    const key = qKey(sec.id, q.num);
    const userVal = engineState.answers[key] || "";
    const res = evaluateQuestion(sec, q, userVal);
    const graded = isSectionGraded(sec.id);
    const flagged = engineState.flags.has(key);
    if (engineState.submitted && engineState.wrongOnly && (res.correct || res.pending)) return "";
    const open = isAnaOpen(sec, key, res);
    const listenOnly = isListeningNoScript(sec);
    const hideAna = engineState.mock && !engineState.submitted;
    let st = "", badge = "";
    if (graded && q.mode !== "draw") {
      if (res.self && res.pending) badge = '<span class="x-st is-wait">看答案后自评</span>';
      else if (res.pending) badge = '<span class="x-st is-wait">答案待补录</span>';
      else if (res.correct) { st = "is-ok"; badge = `<span class="x-st is-ok">${ICO.check}正确</span>`; }
      else if (res.partial) { st = "is-part"; badge = `<span class="x-st is-part">${res.self ? "部分正确" : `漏选，得 ${res.partialPts} 分`}</span>`; }
      else if (res.answered) { st = "is-bad"; badge = `<span class="x-st is-bad">${ICO.cross}错误</span>`; }
      else { st = "is-none"; badge = '<span class="x-st is-none">未作答</span>'; }
    }
    const visId = getQuestionVisualId(engineState.paper, sec, q);
    const fig = visId ? renderFigure(visId, `第 ${q.num} 题配图`) : "";
    const side = fig.includes("is-side");
    const stem = renderRichText(fig ? stripPictureSpoiler(q.stem) : q.stem);
    const zh = open && q.stemZh ? `<div class="q-stem-zh">${renderRichText(q.stemZh)}</div>` : "";
    const src = q.from ? `<button type="button" class="x-from" data-goto-src="${escapeHTML(`${q.from.paperId}::${q.from.secId}::${q.from.num}`)}">${escapeHTML(q.from.title)} · 第 ${escapeHTML(String(q.from.num))} 题</button>` : "";
    return `
      <article class="exam-q-card x-q ${st} ${flagged ? "is-flag" : ""}" id="qcard_${escapeHTML(key)}" data-qcard-key="${escapeHTML(key)}">
        <div class="x-q-n">${escapeHTML(q.num)}</div>
        <div class="x-q-b">
          <div class="${side ? "x-side" : ""}">
            <div class="x-side-m"><div class="x-stem">${stem}${zh}</div>${side ? "" : fig}${renderControl(sec, q, key, userVal, res, open)}</div>
            ${side ? fig : ""}
          </div>
          <div class="x-q-f">
            ${hideAna ? "" : `<button type="button" class="x-link ${open ? "on" : ""}" data-toggle-q-ana="${escapeHTML(key)}" aria-expanded="${open}">${open ? `收起${listenOnly ? "答案" : "解析"}` : `查看${listenOnly ? "答案" : "解析"}`}${ICO.chev}</button>`}
            <button type="button" class="x-link is-q ${flagged ? "flag" : ""}" data-flag-q="${escapeHTML(key)}" aria-pressed="${flagged}">${ICO.flag}${flagged ? "已标记" : "标记"}</button>
            ${src}${badge}
          </div>
          ${open ? renderAnswerPanel(sec, q, key, res) : ""}
        </div>
      </article>`;
  }

