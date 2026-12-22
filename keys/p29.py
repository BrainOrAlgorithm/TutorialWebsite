import re
f='/home/user/tw-site/exam-engine.js'; s=open(f).read()
a='voc.map((v) => { const sp = vbSplitVocab(v); return'
assert s.count(a)==1
s=s.replace(a,'voc.map((v) => { const sp = vbSplitVocab(v); if (sp && !sp.pos) sp.pos = vbPosOf(sec, sp.w); return')
a='  // 逐句语法点（translation[*].grammar'
assert s.count(a)==1
s=s.replace(a,'''  // 讲义里的词没写词性时，用本卷逐句翻译里同一个词的词性
  function vbPosOf(sec, w) {
    const k = String(w || "").toLowerCase();
    for (const s of [sec].concat((engineState.paper && engineState.paper.sections) || [])) for (const t of (s && s.translation) || []) for (const x of t.words || []) if (x.pos && String(x.w || "").toLowerCase() === k) return x.pos;
    return "";
  }

'''+a)
open(f,'w').write(s)
f='/home/user/tw-site/vocab-book.js'; s=open(f).read()
a='  function highlight(sentence, w) {'
assert s.count(a)==1
s=s.replace(a,'''  // 例句开头残留的项目符号和序号（“• ”“2. ”）不显示
  const noLead = (x) => String(x || "").replace(/^\\s*(?:[•·●▪]\\s*|\\d{1,2}\\s*[.．、]\\s*(?=[A-Za-z"“\\u4e00-\\u9fff]))/, "");
'''+a)
n=0
for x,y in [('highlight(x.en, e.w)','highlight(noLead(x.en), e.w)'),('highlightZh(x.zh, x.wzh || e.zh)','highlightZh(noLead(x.zh), x.wzh || e.zh)'),('highlight(payload.ex.en, payload.w)','highlight(noLead(payload.ex.en), payload.w)'),('highlightZh(payload.ex.zh, payload.zh)','highlightZh(noLead(payload.ex.zh), payload.zh)')]:
    n+=s.count(x); s=s.replace(x,y)
print('replaced',n)
s=s.replace('<table class="score-tbl"><tr><th>单词</th>','<table class="score-tbl" data-cols="24,22,54"><tr><th>单词</th>')
assert 'data-cols="24,22,54"' in s
open(f,'w').write(s)
