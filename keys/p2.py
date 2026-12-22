p='/home/user/tw-site/qc-math.js'; s=open(p,encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
r('''for (const w of part.slice(a, b).split(/(\\s*[,=:≈≠≤≥＜＞]\\s*)/)) {''','''for (const w of cut(part.slice(a, b))) {''')
r('''  function split(text) {''','''  // 认不准的一段再切小：先在没有配对的右括号处切，没有就按等号、逗号切
  function cut(w) {
    let d = 0;
    for (let i = 0; i < w.length; i++) { if (/[([{]/.test(w[i])) d++; else if (/[)\\]}]/.test(w[i]) && --d < 0) { const k = w.slice(i).match(/^[)\\]}]\\s*[×÷·+−=]?\\s*/)[0].length; return [w.slice(0, i), w.slice(i, i + k), ...(tex(w.slice(i + k)) === null ? cut(w.slice(i + k)) : [w.slice(i + k)])]; } }
    return w.split(/(\\s*[,=:≈≠≤≥＜＞]\\s*)/);
  }
  function split(text) {''')
open(p,'w',encoding='utf8').write(s)
