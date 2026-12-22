R='/home/user/tw-site/'
p=R+'qc-en.js'; s=open(p,encoding='utf-8').read()
a='  window.QCEn = { index,'; assert s.count(a)==1
fn='''  // 看图写句子、汉译英：q.sit = { see 图里有什么, ask 从对话想到什么, zh 整句中文, parts:[[英文块, 中文, 为什么这样写]], also:[[别的写法, 说明]], e 易错, k 考点, w:[[词, 词性, 中文]] }
  function sit(q, H) {
    const d = q.sit, T = H.rich, P = d.parts || [], row = (k, body, cls) => (body ? `<div class="x-step ${cls || ""}"><b class="x-lab">${k}</b><div>${body}</div></div>` : ""), ps = (t) => String(t || "").split("\\n").filter(Boolean).map((x) => `<p>${T(x)}</p>`).join("");
    let en = "", at = 0; const full = String(d.en || P.map((x) => x[0]).join(" "));
    P.forEach(([f], i) => { const k = full.indexOf(f, at); if (k < 0) return; en += H.t(full.slice(at, k)) + `<mark class="c${(i % 6) + 1}">${H.t(f)}</mark>`; at = k + f.length; }); en += H.t(full.slice(at));
    const zh = tintZh(d.zh, P.map(([, z], i) => ({ f: z, c: `c${(i % 6) + 1}` })), H), say = (x) => (H.saySent ? H.saySent(x) : "");
    return row("答案", `<p class="en-s st-a" lang="en">${en}${say(full)}</p><p class="en-zh">${zh}</p>${d.mine ? `<p class="st-mine">你的答案：${H.t(d.mine)}</p>` : ""}`, "is-sit")
      + row("看图", ps(d.see)) + row("想一想", ps(d.ask))
      + row("拼句子", `<ul class="st-parts">${P.map(([f, z, why], i) => `<li><p class="en-pr"><span class="en-ch"><mark class="c${(i % 6) + 1}" lang="en">${H.t(f)}</mark>${z ? `<small>${H.t(z.replace(/#\\d$/, ""))}</small>` : ""}</span></p>${ps(why)}</li>`).join("")}</ul>`)
      + row("也可以写", (d.also || []).map(([x, y]) => `<p class="st-also"><span lang="en">${H.t(x)}</span>${say(x)}${y ? `<small>${T(y)}</small>` : ""}</p>`).join(""))
      + row("易错", ps(d.e), "is-trap") + row("考点", ps(d.k), "is-kp")
      + row("生词", (d.w || []).length ? `<div class="tr-words">${d.w.map(([w, pos, z]) => `<span class="tr-word"><b lang="en">${H.t(w)}</b>${pos ? `<i>${H.t(pos)}</i>` : ""}${H.t(z)}${H.sayWord ? H.sayWord(w, pos) : ""}${H.vb ? H.vb(w, pos, z, full, d.zh) : ""}</span>`).join("")}</div>` : "");
  }
'''
s=s.replace(a,fn+a.replace('{ index,','{ sit, index,'))
open(p,'w',encoding='utf-8').write(s)
p=R+'exam-engine.js'; s=open(p,encoding='utf-8').read()
a='''    const wrongPick = isSectionGraded(sec.id) && !res.pending && !res.correct && !res.self && userVal;
    return `
      <div class="x-ana">'''
assert s.count(a)==1
b='''    const wrongPick = isSectionGraded(sec.id) && !res.pending && !res.correct && !res.self && userVal;
    const enH = { sayWord: sayWordHTML, saySent: saySentHTML, vb: (w, pos, zh, en, enzh) => vbBtnHTML(sec, w, pos, zh, en, enzh, false, q.num), rich: renderRichText, t: (x) => escapeHTML(typo(x)) };
    if (q.sit && window.QCEn && !pend) return `<div class="x-ana">${window.QCEn.sit(q, enH, wrongPick ? userVal : "")}</div>`;
    return `
      <div class="x-ana">'''
s=s.replace(a,b)
open(p,'w',encoding='utf-8').write(s)
p=R+'qc-en.js'; s=open(p,encoding='utf-8').read()
s=s.replace('function sit(q, H) {','function sit(q, H, mine) {').replace('${d.mine ? `<p class="st-mine">你的答案：${H.t(d.mine)}</p>` : ""}','${mine ? `<p class="st-mine">你的答案：<span lang="en">${H.t(mine)}</span></p>` : ""}')
open(p,'w',encoding='utf-8').write(s)
p=R+'site.css'; s=open(p,encoding='utf-8').read()
s=s.rstrip('\n')+'''
/* 看图写句子、汉译英的讲解 */
.x-ana .st-a { font-weight: 600; font-size: calc(var(--fs, 17px) + 2px); } .st-a mark[class^="c"] { padding: 2px 4px; } .st-parts { margin: 0; padding: 0; list-style: none; display: grid; gap: 12px; } .st-parts .en-pr { margin-bottom: 2px; } .st-parts .en-ch small { font-size: 14.5px; color: var(--ink2); } .x-ana .st-also { margin: 0 0 6px; } .st-also > span { font-family: var(--en); } .st-also small { margin-left: 10px; color: var(--ink3); font-size: 14px; } .x-ana .st-mine { margin-top: 8px; color: var(--bad, #b42318); font-size: 14.5px; }
'''
open(p,'w',encoding='utf-8').write(s)
p=R+'index.html'; s=open(p,encoding='utf-8').read()
import re
print(re.findall(r'(?:site\.css|qc-en\.js|exam-engine\.js)\?v=\d+',s))
s=s.replace('site.css?v=17','site.css?v=18').replace('exam-engine.js?v=121','exam-engine.js?v=122'); s=re.sub(r'qc-en\.js\?v=(\d+)',lambda m:'qc-en.js?v=%d'%(int(m.group(1))+1),s)
open(p,'w',encoding='utf-8').write(s)
