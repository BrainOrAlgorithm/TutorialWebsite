p='/home/user/tw-site/tools/build_index.js'; s=open(p,encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,a; s=s.replace(a,b)
r('''  const VM = ctx.JINAN_PAPER_VISUAL_MAP || {}, map = {}, ids = new Set();''','''  const VM = ctx.JINAN_PAPER_VISUAL_MAP || {}, map = {}, ids = new Set(), plainAlt = {}, ansIds = new Set();''')
r('''ids.add(C.getAnswerVisualId(p, s, q));''','''ids.add(C.getAnswerVisualId(p, s, q)); ansIds.add(C.getAnswerVisualId(p, s, q));''')
r('''Object.values(C.getOptionVisualMap(p, s, q) || {}).forEach((x) => ids.add(x));''','''Object.entries(C.getOptionVisualMap(p, s, q) || {}).forEach(([k, x]) => { ids.add(x); plainAlt[x] = `第${q.num}题选项${k}的图`; });
      plainAlt[C.getQuestionVisualId(p, s, q)] = plainAlt[C.getQuestionVisualId(p, s, q)] || `第${q.num}题的图`;''')
r('''if (h) ill[id] = fixImg(h); });''','''if (h) ill[id] = ansIds.has(id) ? fixImg(h) : hideAnswer(fixImg(h), plainAlt[id]); });''')
r('''  const ill = {};''','''  // 图片说明在图没加载出来时会显示给学生看：选项图只写“第几题选项几的图”，题图说明里说破对错的也换成中性的
  const hideAnswer = (h, t) => (t ? h.replace(/(alt|aria-label)="([^"]*)"/g, (m, a, v) => (/选项/.test(t) || /正确|错误|答案|(?:轴|中心|非|双重)对称图/.test(v) ? `${a}="${t}"` : m)) : h);
  const ill = {};''')
open(p,'w',encoding='utf8').write(s)
