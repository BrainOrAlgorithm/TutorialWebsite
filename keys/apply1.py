import re
p='/home/user/tw-site/exam-engine.js'; s=open(p,encoding='utf8').read()
old='''  function renderMathSolutionHTML(q) {
    const s = q && q.solution;
    if (!s) return "";
    const cn = subjectNow() === "语文", T = cn ? renderRichText : renderMathText;'''
new='''  // 读题标色：solution.keys 里每个条件一种颜色，题干、读题、步骤里用到它的地方颜色和编号都一样
  // 标记先换成私用字符再排版，排完换成标签，不会打断公式：\\uE011～\\uE016 条件 1～6，\\uE010 所求，\\uE017 结果，\\uE01F 结束
  const KC = (n) => String.fromCharCode(0xe010 + n);
  const kPut = (t, x, n) => { const s = String(t == null ? "" : t), i = x ? s.indexOf(x) : -1; return i < 0 || s.includes(KC(n) + x) ? s : `${s.slice(0, i)}${KC(n)}${x}\\uE01F${s.slice(i + x.length)}`; };
  const kHTML = (h) => h.replace(/[\\uE010-\\uE017]/g, (c) => { const n = c.charCodeAt(0) - 0xe010; return n === 7 ? '<mark class="kx ke">' : `<mark class="kx ${n ? `c${n}` : "kg"}"><i class="kn">${n || "求"}</i>`; }).replace(/\\uE01F/g, "</mark>");
  const kList = (s) => { let n = 0; return ((s && s.keys) || []).map((k) => ({ ...k, n: k.goal ? 0 : Math.min(6, ++n) })); };
  function kSolution(s) {
    const K = kList(s); if (!K.length && !s.end) return s;
    const o = { ...s, steps: (s.steps || []).map((x) => ({ ...x, work: [].concat(x.work || []) })), options: (s.options || []).map((x) => ({ ...x })) };
    const at = ([w, x], n) => {
      if (w === "idea") o.idea = kPut(o.idea, x, n);
      else if (/^[A-H]$/.test(w)) { const p = o.options.find((y) => y.key === w); if (p) p.reason = kPut(p.reason, x, n); }
      else { const t = o.steps[w - 1]; if (!t) return; const i = t.work.findIndex((y) => String(y).includes(x)); if (i >= 0) t.work[i] = kPut(t.work[i], x, n); else if (String(t.why || "").includes(x)) t.why = kPut(t.why, x, n); else t.title = kPut(t.title, x, n); }
    };
    K.forEach((k) => (k.at || []).forEach((a) => at(a, k.n)));
    if (s.end) { const t = o.steps[s.end[0] - 1]; if (t) for (let i = t.work.length - 1; i >= 0; i--) if (String(t.work[i]).includes(s.end[1])) { const j = t.work[i].lastIndexOf(s.end[1]); t.work[i] = `${t.work[i].slice(0, j)}${KC(7)}${s.end[1]}\\uE01F${t.work[i].slice(j + s.end[1].length)}`; break; } }
    return o;
  }
  const kStem = (q, stem) => (q.solution && q.solution.keys ? kHTML(renderRichText(kList(q.solution).filter((k) => !k.src).reduce((t, k) => kPut(t, k.q, k.n), String(stem || "")))) : renderRichText(stem));

  function renderMathSolutionHTML(q) {
    if (!q || !q.solution) return "";
    const s = kSolution(q.solution);
    const cn = subjectNow() === "语文", T = (x) => kHTML((cn ? renderRichText : renderMathText)(x));
    const keys = kList(s).map((k) => `<li>${T(`${KC(k.n)}${k.q}\\uE01F`)}${k.src ? `<span class="ms-src">${escapeHTML(k.src)}</span>` : ""}<span class="ms-to">${k.goal ? "" : "→ "}${T(k.m)}</span></li>`).join("");'''
assert old in s; s=s.replace(old,new)
old='''        <h5>${T(st.title)}</h5>'''
assert old in s; s=s.replace(old,'''        <h5>${T(st.title)}${s.crux === i + 1 ? '<span class="ms-crux">关键一步</span>' : ""}</h5>''')
old='''        ${kn ? row(cn ? "考点" : "知识点"'''
assert old in s; s=s.replace(old,'''        ${keys ? row(cn ? "审题" : "读题", `<ul class="ms-keys">${keys}</ul>`) : ""}
'''+old)
old='''    const stem = renderRichText(fig ? stripPictureSpoiler(q.stem) : q.stem);'''
assert old in s; s=s.replace(old,'''    const stem = (open ? (x) => kStem(q, x) : renderRichText)(fig ? stripPictureSpoiler(q.stem) : q.stem);''')
old='''${renderRichText(pic ? stripPictureSpoiler(q.stem) : q.stem)}</p>${pic ? docPicP(v'''
assert old in s; s=s.replace(old,'''${(blank ? renderRichText : (x) => kStem(q, x))(pic ? stripPictureSpoiler(q.stem) : q.stem)}</p>${pic ? docPicP(v''')
# 选择题答案：字母后面跟上选项内容
old='''/^[A-G]+$/.test(String(q.solution.answer).trim()) ? escapeHTML(q.solution.answer) :'''
assert old in s; s=s.replace(old,'''/^[A-G]+$/.test(String(q.solution.answer).trim()) ? `${escapeHTML(q.solution.answer)}${ansBody(q)}` :''')
old='''  function renderAnswerPanel(sec, q, key, res) {'''
s=s.replace(old,'''  // 选择题的答案：选项内容不长时跟在字母后面，不用再翻回去找
  function ansBody(q) {
    const l = String(q.solution.answer).trim(), o = l.length === 1 && (q.options || []).find((x) => getOptionLetter(x) === l), b = o ? String(getOptionBody(o) || "").trim() : "";
    return b && !/<|\\[图|^（?见?图/.test(b) && b.replace(/\\\\[a-z]+|[${}\\\\]/g, "").length <= 22 ? `<span class="x-ansb">${renderRichText(b)}</span>` : "";
  }

'''+old,1)
open(p,'w',encoding='utf8').write(s)

p='/home/user/tw-site/site.css'; s=open(p,encoding='utf8').read()
s=s.rstrip('\n')+'''
/* 读题标色：同一个条件，在题干、读题、解答步骤里颜色和编号都一样 */
mark.kx { padding: 1px 4px 1px 2px; border-radius: 4px; background: var(--k0, none); color: inherit; box-decoration-break: clone; -webkit-box-decoration-break: clone; } mark.kx.c1 { --k0: var(--c1); } mark.kx.c2 { --k0: var(--c2); } mark.kx.c3 { --k0: var(--c3); } mark.kx.c4 { --k0: var(--c4); } mark.kx.c5 { --k0: var(--c5); } mark.kx.c6 { --k0: var(--c6); }
.kn { display: inline-grid; place-items: center; min-width: 16px; height: 16px; margin: 0 4px 0 1px; padding: 0 3px; border-radius: 5px; background: var(--ink); color: var(--card); font: 600 11px/1 var(--ui); vertical-align: 1.5px; } mark.kg { padding: 0 0 1px; background: none; border-bottom: 2px solid var(--brand); border-radius: 0; } mark.kg > .kn { background: var(--brand); color: var(--on-brand); }
.x-ana mark.ke { padding: 0 1px 2px; background: none; border-bottom: 2px solid var(--ok); border-radius: 0; color: var(--ok); font-weight: 600; }
.ms-keys { display: grid; gap: 9px; } .ms-src { margin-left: 6px; color: var(--ink2); font-size: .86em; } .ms-to { margin-left: 8px; } .ms-crux { display: inline-block; margin-left: 9px; padding: 3px 7px; border-radius: 5px; background: var(--part); color: var(--card); font: 600 12px/1.2 var(--ui); vertical-align: 1.5px; } .x-ansb { margin-left: 12px; }
'''
open(p,'w',encoding='utf8').write(s)

p='/home/user/tw-site/qc-docx.js'; s=open(p,encoding='utf8').read()
s=s.replace('''"en-ar": { i: 0, c: "1D4ED8" },''','''"en-ar": { i: 0, c: "1D4ED8" }, kn: { i: 0, b: 1, c: "1D4ED8" }, kg: { shd: "", u: "single" }, ke: { shd: "", b: 1, c: "047857" }, "ms-crux": { b: 1, c: "C2410C" }, "ms-src": { c: "64748B" },''',1)
s=s.replace('''if (n.dataset && n.dataset.tex !== undefined) return formula(n.dataset.tex);''','''if (n.dataset && n.dataset.tex !== undefined) return tint(formula(n.dataset.tex), r);''',1)
s=s.replace('''  // ---------- 图片 ----------''','''  // 公式在标了颜色的词句里，底色和字色跟着走
  const tint = (x, r) => (r.shd || r.c === "047857" ? x.replace(/(<w:rFonts w:ascii="Cambria Math"[^>]*\\/>)(<w:sz [^>]*\\/><w:szCs [^>]*\\/>)/g, `$1${r.c ? `<w:color w:val="${r.c}"/>` : ""}$2${r.shd ? `<w:shd w:val="clear" w:color="auto" w:fill="${r.shd}"/>` : ""}`) : x);

  // ---------- 图片 ----------''',1)
old='''        else if (c.contains("ms-steps"))'''
assert old in s
s=s.replace(old,'''        else if (c.contains("ms-keys")) [...n.children].forEach((li) => out.push(["row", li.innerHTML]));
'''+old,1)
s=s.replace('''    all("button, .sr, .say-btn").forEach((x) => x.remove());''','''    all("button, .sr, .say-btn").forEach((x) => x.remove()); all(".kn").forEach((x) => { x.textContent += " "; }); all(".ms-to, .x-ansb").forEach((x) => x.before("　")); all(".ms-crux").forEach((x) => { x.textContent = "　【关键一步】"; }); all(".ms-src").forEach((x) => { x.textContent = `（${x.textContent}）`; });''',1)
open(p,'w',encoding='utf8').write(s)
