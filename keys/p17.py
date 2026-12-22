B='/home/user/tw-site/'
p=B+'exam-engine.js'; s=open(p,encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
r('const ansVis = getAnswerVisualId(engineState.paper, sec, q);','const ansVis = subjectNow() === "数学" && q.solution && (q.solution.figures || []).length ? "" : getAnswerVisualId(engineState.paper, sec, q); // 精讲里有新画的图解，就不再放旧的参考图')
r('window.katex.render(el.getAttribute("data-tex") || "", el, {','window.katex.render(roomy(el.getAttribute("data-tex") || ""), el, {')
r('  function typesetMath(root) {','''  // 方程组里有分数时，把每行之间拉开，免得上下两个分数挨在一起
  const roomy = (x) => (/\\\\begin\\{(?:cases|aligned|array)/.test(x) && /\\\\[dt]?frac/.test(x) ? x.replace(/\\\\\\\\(?!\\[)/g, "\\\\\\\\[.6em]") : x);
  function typesetMath(root) {''')
r('''      if ([...k.querySelectorAll(".base")].some((x) => x.getBoundingClientRect().right > lim)) wide.push(k);
    });
    wide.forEach((k) => k.classList.add("is-wide"));''','''      let over = 0; k.querySelectorAll(".base").forEach((x) => { const r = x.getBoundingClientRect(); if (r.right > lim) over = Math.max(over, r.width / (lim - 2 - box.getBoundingClientRect().left)); });
      if (over) wide.push([k, over]);
    });
    // 只长一点点的，字缩小一点就放得下；长得多的才左右滑动
    wide.forEach(([k, over]) => (over < 1.22 ? (k.style.fontSize = (1.21 / Math.max(over, 1.01) * 0.985).toFixed(3) + "em") : k.classList.add("is-wide")));''')
r('''  function plainVars(t, sub) {
''','''  function plainVars(t, sub) {
      if (sub === "数学") t = t.replace(/([a-z])\\u0304/g, "\\u0010$1\\u0011"); // 平均数 x̄：横线要压在字母上，交给公式去画
''')
r('''.replace(/\\u0005/g, "</var>");''','''.replace(/\\u0005/g, "</var>").replace(/\\u0010(?:<var>)?([a-z])(?:<\\/var>)?\\u0011/g, '<span class="mx" data-tex="\\\\bar{$1}">$1\\u0304</span>');''')
open(p,'w',encoding='utf8').write(s)
i=open(B+'index.html',encoding='utf8').read(); i=i.replace('exam-engine.js?v=112','exam-engine.js?v=113'); open(B+'index.html','w',encoding='utf8').write(i)
