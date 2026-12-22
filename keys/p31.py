f='/home/user/tw-site/paper-core.js'; s=open(f).read()
a='        if (!sec.optionBank && Array.isArray(sec.sharedOptions) && sec.sharedOptions.length > 0) {'
assert s.count(a)==1
s=s.replace(a,'''        if (paper.subject === "英语") { sec.plainTitle = plainTitle(sec.title); sec.headTells = headTells(sec); }

'''+a)
a='  function getShortSectionTitle(title) {'
assert s.count(a)==1
s=s.replace(a,'''  // 英语大题名后面的中文大意（“C篇（与众不同的猩猩学校）”）会提前透露文章内容：做题时只显示题型名
  function plainTitle(title) {
    const t = String(title || "");
    if (/听力|作文|书面表达第二节|第二节 书面/.test(t)) return t;
    const m = t.match(/^(.*?(?:完形填空(?:\\s*[A-E]\\s?篇)?|补全对话(?:\\s*·\\s*七选五)?|[五六七]选五|阅读填空|阅读填词|短文填空|选词填空|语法填空|词汇语法(?:填空|运用)|情[境景]运用|(?:标题|图文|信息)匹配|阅读还原(?:\\s*·\\s*[五六七]选五)?|[A-E]\\s?篇|第\\s?\\d\\s?篇))(.*)$/);
    if (!m || !m[2].trim()) return t;
    const note = (m[2].match(/（[^（）]*(?:\\d+\\s*(?:小)?题|每小题|\\d+\\s*分|适当|正确形式)[^（）]*）\\s*$/) || [""])[0].trim();
    return m[1] + (/[：:]|原卷|还原/.test(note) ? "" : note);
  }
  // 文章上方由网站加的标题（“C · A School with a Difference”）是不是等于标题题、主旨题的答案
  const HEAD = /^\\s*\\*\\*\\s*(?:(?:Passage\\s+)?[A-E](?:\\s?篇)?\\s*·\\s*)([^*\\n]+?)\\s*\\*\\*\\s*/;
  function headTells(sec) {
    const h = String(sec.passage || "").match(HEAD);
    if (!h) return false;
    const stop = new Set("a an the of to in on for and or is are be how what why it its with from by at as that this your their our".split(" "));
    const words = (x) => new Set(String(x || "").replace(/<[^>]+>|\\*\\*/g, "").toLowerCase().replace(/[^a-z ']+/g, " ").split(/\\s+/).filter((y) => y && !stop.has(y)).map((y) => y.replace(/(ing|ed|es|s)$/, "")));
    const T = words(h[1]);
    return (sec.questions || []).some((q) => {
      const st = String((q && q.stem) || "");
      if (/\\btitle\\b/i.test(st)) return true;
      if (!/main(?:ly)?\\b|purpose|mostly|talk about|about\\?/i.test(st)) return false;
      const sc = (q.options || []).map((o) => { const k = typeof o === "object" ? o.key : String(o).trim()[0], w = words(typeof o === "object" ? o.text : String(o).slice(2)); return [k, [...w].filter((x) => T.has(x)).length / Math.max(1, Math.min(T.size, w.size))]; });
      const a = sc.find((x) => x[0] === String(q.answer).trim());
      return Boolean(a && a[1] >= 0.5 && a[1] > Math.max(0, ...sc.filter((x) => x !== a).map((x) => x[1])));
    });
  }
  // 还没交卷时看到的原文
  const plainPassage = (sec) => (sec.headTells ? String(sec.passage).replace(HEAD, "") : sec.passage);

'''+a)
a='  root.QCCore = { typo,'
assert s.count(a)==1
s=s.replace(a,'  root.QCCore = { plainPassage, typo,')
open(f,'w').write(s)

f='/home/user/tw-site/exam-engine.js'; s=open(f).read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:60],s.count(a)); s=s.replace(a,b)
r('    const t = String(sec.title || "");\n    const m = t.match(/^(.{2,40}?)','    const t = String((!gistOpen(sec) && sec.plainTitle) || sec.title || "");\n    const m = t.match(/^(.{2,40}?)')
r('  function isSectionGraded(secId) {','''  // 英语大题：交卷或核对以后，才显示文章大意和网站加的标题（做题时会透露答案）
  function gistOpen(sec) {
    return isSectionGraded(sec.id) || Boolean(engineState.showAllHandouts && !engineState.mock);
  }

  function isSectionGraded(secId) {''')
r('    let html = paras(renderRichText(sec.passage));','    let html = paras(renderRichText(gistOpen(sec) ? sec.passage : window.QCCore.plainPassage(sec)));')
r('getShortSectionTitle(next.title)','getShortSectionTitle(next.plainTitle || next.title)')
r('${escapeHTML(getShortSectionTitle(sec.title))}<i data-sec-prog','${escapeHTML(getShortSectionTitle(sec.plainTitle || sec.title))}<i data-sec-prog')
r('      const name = escapeHTML(getShortSectionTitle(sec.title));','      const name = escapeHTML(getShortSectionTitle(sec.plainTitle || sec.title));')
r('`${getShortSectionTitle(sec.title)} · 配图`','`${getShortSectionTitle(sec.plainTitle || sec.title)} · 配图`')
r('    let h = `<h2>${escapeHTML(sec.title)}</h2>','    let h = `<h2>${escapeHTML((!isFull && sec.plainTitle) || sec.title)}</h2>')
r('${renderRichText(sec.passage).replace(/_{2,}(\\d+)_{2,}/g, " <u>','${renderRichText(isFull ? sec.passage : window.QCCore.plainPassage(sec)).replace(/_{2,}(\\d+)_{2,}/g, " <u>')
open(f,'w').write(s)
import re
f='/home/user/tw-site/index.html'; s=open(f).read(); m=re.search(r'paper-core\.js\?v=(\d+)',s); s=s.replace(m.group(0),'paper-core.js?v=%d'%(int(m.group(1))+1)); s=s.replace('exam-engine.js?v=117','exam-engine.js?v=118'); open(f,'w').write(s)
