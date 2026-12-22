import re
R='/home/user/tw-site/'
s=open(R+'qc-docx.js',encoding='utf8').read()
print(s.count('880'))
s=s.replace('880','980'); a='${r.u ? `<w:u w:val="${r.u}"/>` : ""}'; assert s.count(a)==1
s=s.replace(a,'${r.u ? `<w:u w:val="${r.u}"${r.uc ? ` w:color="${r.uc}"` : ""}/>` : ""}')
s=s.replace('c6: { shd: "C4ECEC" },','c6: { shd: "C4ECEC" }, '+', '.join(f'l{i+1}: {{ u: "single", uc: "{c}" }}' for i,c in enumerate(['E0A800','3F7FDB','E0667F','8D68DD','E58A3A','2FA3A3']))+',',1); assert 'l6: {' in s
open(R+'qc-docx.js','w',encoding='utf8').write(s)
s=open(R+'exam-engine.js',encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
i=s.index('          // 生词在英文句子和中文译文里画上同一种颜色的线'); j=s.index('          return `\n            <div class="tr-sent',i)
s=s[:i]+'          const L = wordLines(item);\n'+s[j:]
r('<div class="tr-en">${enH}','<div class="tr-en">${L.en}')
r('<div class="tr-zh">${E ? E.tintZh(zhT, pairs.filter((p) => p.zh).map((p) => ({ f: p.zh, c: `c${p.c}` })), { t: escapeHTML }) : escapeHTML(zhT)}</div>','<div class="tr-zh">${L.zh}</div>')
r('  function renderTranslationHTML(sec) {','''  // 生词在英文句子和中文译文里画上同一种颜色的线
  function wordLines(item) {
    const E = window.QCEn, V = window.QuanchengVocab, zhT = typo(item.zh || "").replace(/\\*\\*/g, ""), en = renderTransEnglish(item.en); if (!E || !V || !V.matched) return { en, zh: escapeHTML(zhT) };
    const P = (item.words || []).map((w, k) => ({ c: (k % 6) + 1, en: V.matched(item.en.replace(/\\[\\[\\d+\\|([^\\]]*)\\]\\]/g, "$1"), w.w), zh: zhT ? (w.zx != null ? w.zx : E.zhOf(w.zh, zhT)) : "" }));
    return { en: E.tint(en, P.flatMap((p) => p.en.map((f) => ({ f, c: p.c })))), zh: E.tintZh(zhT, P.filter((p) => p.zh).map((p) => ({ f: p.zh, c: `c${p.c}` })), { t: escapeHTML }) };
  }
  const lineCls = (h) => h.replace(/<mark class="c(\\d)">/g, '<mark class="l$1">');

  function renderTranslationHTML(sec) {''')
r('tr.map((it) => `<p>${renderTransEnglish(it.en).replace','tr.map((it) => { const L = wordLines(it); return `<p>${lineCls(L.en).replace')
r('.replace(/<span class="tr-fill">/g, "<u>").replace(/<\\/span>/g, "</u>")}</p>${it.zh ? `<p class="trans-zh">${escapeHTML(it.zh)}</p>` : ""}','.replace(/<span class="tr-fill">/g, "<u>").replace(/<\\/span>/g, "</u>")}</p>${it.zh ? `<p class="trans-zh">${lineCls(L.zh)}</p>` : ""}')
r('${it.words.map((w) => `${escapeHTML(w.w)}${w.pos ? ` ${escapeHTML(w.pos)}` : ""} ${escapeHTML(w.zh || "")}`).join("；")}</p>','${it.words.map((w, k) => `<mark class="l${(k % 6) + 1}">${escapeHTML(w.w)}</mark>${w.pos ? ` ${escapeHTML(w.pos)}` : ""} ${escapeHTML(w.zh || "")}`).join("；")}</p>')
r('</b>　${escapeHTML(g.part || "")}${g.note ? `：${renderRichText(g.note)}` : ""}</p>`).join("")}`).join("")}</div>`;','</b>　${escapeHTML(g.part || "")}${g.note ? `：${renderRichText(g.note)}` : ""}</p>`).join("")}`; }).join("")}</div>`;')
r('(s.questions || []).some((q) => q.solution)) ? "原题＋精讲"','(s.questions || []).some((q) => q.solution || q.enx)) ? "原题＋精讲"')
open(R+'exam-engine.js','w',encoding='utf8').write(s)
