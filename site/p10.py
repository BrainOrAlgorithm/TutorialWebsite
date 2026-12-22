import re,glob
R='/home/user/tw-site/'
for f in glob.glob(R+'papers/*.js'):
    s=open(f,encoding='utf8').read(); o=s
    s=re.sub(r'<u>([^<]{1,8})</u>（加点字?）',r'<dot>\1</dot>',s); s=re.sub(r'([\u4e00-\u9fff])（加点字?）',r'<dot>\1</dot>',s); s=re.sub(r'<u>（波浪线）(.*?)</u>',r'<wavy>\1</wavy>',s)
    if s!=o: open(f,'w',encoding='utf8').write(s); print(f, s.count('<dot>'), s.count('<wavy>'))
def ed(f,rs):
    s=open(R+f,encoding='utf8').read()
    for a,b in rs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf8').write(s)
ed('qc-cn.js',[('createElement("button"); q.type = "button"; q.className = "cn-q";','createElement("span"); q.setAttribute("role", "button"); q.tabIndex = 0; q.className = "cn-q";'),
('  window.QCCn = {','  document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.classList && e.target.classList.contains("cn-q")) e.target.click(); });\n  window.QCCn = {')])
# Word：语文也标出引文
ed('exam-engine.js',[('  function docEvidence(sec, h) {','''  // Word 里的语文：讲解引到的原文在文章里标成浅黄色，前面的小数字是题号
  function docQuotes(sec, k, h) {
    const D = new DOMParser().parseFromString(`<body>${h}</body>`, "text/html"), el = D.querySelector(".passage"); if (!el) return h;
    const secs = engineState.paper.sections, by = new Map(), S = window.QCCn.textMap(el).S;
    for (let j = k; j < secs.length && (j === k || !secs[j].passage); j++) arr1(secs[j].questions).forEach((q) => { if (!q.solution) return; const a = D.createElement("div"); a.innerHTML = renderMathSolutionHTML(q); window.QCCn.link(a, [{ id: sec.id, S }]).forEach((x) => { const o = by.get(x.key); if (o) { if (!o.nums.includes(q.num)) o.nums.push(q.num); } else by.set(x.key, { ...x, nums: [q.num] }); }); });
    if (!by.size) return h;
    window.QCCn.paint(el, [...by.values()]);
    el.querySelectorAll("mark.cn-m").forEach((m) => { m.className = "en-m"; }); el.querySelectorAll(".cn-n").forEach((s) => { s.className = "ev-n"; });
    el.insertAdjacentHTML("beforebegin", '<p class="note">浅黄色的词句是精讲里引到的原文，前面的小数字是题号。</p>');
    return D.body.innerHTML;
  }
  function docEvidence(sec, h) {'''),
('    if (isFull && sec.passage && window.QCEn && paper.subject === "英语") h = docEvidence(sec, h);','    if (isFull && sec.passage && window.QCEn && paper.subject === "英语") h = docEvidence(sec, h);\n    if (isFull && sec.passage && window.QCCn && paper.subject === "语文" && sec.type !== "writing") h = docQuotes(sec, paper.sections.indexOf(sec), h);')])
