import re
R='/home/user/tw-site/'
def ed(f,rs):
    s=open(R+f,encoding='utf8').read()
    for a,b in rs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf8').write(s)
ed('qc-en.js',[('  // 按 data/en 里的线索讲一道题。',r'''  // 释义在译文里对应的那几个字：先找原样，再去掉“的、地、使”，再找最长的相同部分（至少两个字、占释义六成）
  function zhOf(mean, zh) {
    const P = String(mean || "").replace(/（[^）]*）|\([^)]*\)|\[[^\]]*\]/g, "").split(/[；;，,、/／\s.…]+/).map((x) => x.replace(/[^\u4e00-\u9fff]/g, "")).filter((x) => x.length > 1);
    for (const p of P) if (zh.includes(p)) return p;
    for (const p of P) { const q = p.replace(/^(?:使|被|把|将)|(?:的|地|得|了|着)$/g, ""); if (q.length > 1 && zh.includes(q)) return q; }
    let best = ""; for (const p of P) for (let i = 0; i < p.length; i++) for (let j = p.length; j - i > Math.max(1, best.length); j--) if ((j - i) / p.length >= 0.6 && zh.includes(p.slice(i, j))) { best = p.slice(i, j); break; }
    return best;
  }
  // 按 data/en 里的线索讲一道题。'''),
('paint, used, norm, plain };','paint, used, norm, plain, tint, tintZh, zhOf };')])
ed('vocab-book.js',[('  // ==================== 词典（取自','''  // 译文里对应的中文画上和英文同样的线
  function highlightZh(zh, mean) {
    const f = window.QCEn ? window.QCEn.zhOf(mean, String(zh || "")) : "", k = f ? zh.indexOf(f) : -1;
    return k < 0 ? esc(zh) : `${esc(zh.slice(0, k))}<mark>${esc(f)}</mark>${esc(zh.slice(k + f.length))}`;
  }
  const matched = (en, w) => [...highlight(en, w).matchAll(/<mark>(.*?)<\\/mark>/g)].map((m) => m[1].replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&"));

  // ==================== 词典（取自'''),
('${x.zh ? `<div class="vb-ex-zh">${esc(x.zh)}</div>` : ""}\n        ${x.wzh','${x.zh ? `<div class="vb-ex-zh">${highlightZh(x.zh, x.wzh || e.zh)}</div>` : ""}\n        ${x.wzh'),
('${x.zh ? `<div class="vb-ex-zh">${esc(x.zh)}</div>` : ""}</div>` : ""}\n          ${x.paperTitle','${x.zh ? `<div class="vb-ex-zh">${highlightZh(x.zh, x.wzh || e.zh)}</div>` : ""}</div>` : ""}\n          ${x.paperTitle'),
('<div class="vb-pop-exzh">${esc(payload.ex.zh)}</div>','<div class="vb-pop-exzh">${highlightZh(payload.ex.zh, payload.zh)}</div>'),
('<p data-jc="left">${esc(x.en)}</p>','<p data-jc="left">${highlight(x.en, e.w).replace(/<(\\/?)mark>/g, "<$1u>")}</p>'),
('<span class="dim">${esc(x.zh)}</span></p>` : ""}${x.paperTitle','<span class="dim">${highlightZh(x.zh, x.wzh || e.zh).replace(/<(\\/?)mark>/g, "<$1u>")}</span></p>` : ""}${x.paperTitle'),
('  window.QuanchengVocab = {','  window.QuanchengVocab = {\n    matched,')])
ed('exam-engine.js',[('            : "";\n          return `\n            <div class="tr-sent','''            : "";
          // 生词在英文句子和中文译文里画上同一种颜色的线
          const E = window.QCEn, V = window.QuanchengVocab, pairs = E && V && V.matched ? (item.words || []).map((w, k) => ({ w, c: (k % 6) + 1, en: V.matched(item.en.replace(/\\[\\[\\d+\\|([^\\]]*)\\]\\]/g, "$1"), w.w), zh: item.zh ? E.zhOf(w.zh, item.zh) : "" })) : [];
          const enH = E ? E.tint(renderTransEnglish(item.en), pairs.flatMap((p) => p.en.map((f) => ({ f, c: p.c })))) : renderTransEnglish(item.en), zhT = typo(item.zh || "").replace(/\\*\\*/g, "");
          return `
            <div class="tr-sent'''),
('<div class="tr-en">${renderTransEnglish(item.en)}','<div class="tr-en">${enH}'),
('<div class="tr-zh">${escapeHTML(typo(item.zh)).replace(/\\*\\*/g, "")}</div>','<div class="tr-zh">${E ? E.tintZh(zhT, pairs.filter((p) => p.zh).map((p) => ({ f: p.zh, c: `c${p.c}` })), { t: escapeHTML }) : escapeHTML(zhT)}</div>'),
('item.words.map((w) => `<span class="tr-word"><b>${escapeHTML(w.w)}</b>','item.words.map((w, k) => `<span class="tr-word"><b class="c${(k % 6) + 1}">${escapeHTML(w.w)}</b>'),
('enZh = enOpt && q.optionsZh && q.optionsZh[String(q.answer).trim()];','enZh = enOpt && ((q.optionsZh || {})[String(q.answer).trim()] || ((sec.sharedOptions || []).find((o) => o && o.key === String(q.answer).trim()) || {}).zh);'),
('const kp = String(q.keyPoint || "").trim(),','const X = q.enx || {}, trap = X.e != null ? X.e : q.trap, kp = String(X.k || q.keyPoint || "").trim(),'),
('      q.trap && !kp.includes(q.trap) ? row("易错", `<p>${renderRichText(q.trap)}</p>`','      trap && !kp.includes(trap) ? row("易错", `<p>${renderRichText(trap)}</p>`'),
])
c=open(R+'site.css',encoding='utf8').read()
c+='''/* 生词：英文句子、中文译文、词条三处画同一种颜色的线 */
.tr-sent { --l: 2px solid; } .tr-sent :is(mark, b):is(.c1, .c2, .c3, .c4, .c5, .c6) { background: none; color: inherit; padding: 0; border-radius: 0; border-bottom: 2px solid var(--k); }
.tr-sent .c1 { --k: #e0a800; } .tr-sent .c2 { --k: #3f7fdb; } .tr-sent .c3 { --k: #e0667f; } .tr-sent .c4 { --k: #8d68dd; } .tr-sent .c5 { --k: #e58a3a; } .tr-sent .c6 { --k: #2fa3a3; }
.vb-ex mark, .vb-rv-ex mark, .vb-pop-ex mark { background: none; color: inherit; padding: 0; border-radius: 0; border-bottom: 2px solid var(--brand); }
'''.replace('.tr-sent { --l: 2px solid; } ','')
open(R+'site.css','w',encoding='utf8').write(c)
