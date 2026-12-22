p='/home/user/tw-site/qc-en.js'; s=open(p,encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
# 引文前的说明：短的放在卡片标题里，长的、合并进来的放在卡片下面，一个字都不丢
r('''        if (c) { c.frag.push(h.frag); return; }''','''        if (c) { c.frag.push(h.frag); if (!i && note) c.more.push(note); return; }''')
r('''if (prev) { near.ss.push(h.s); near.frag.push(h.frag); } else cards.push({ ss: [h.s], frag: [h.frag], note: i ? "" : note, zh: m[2] || "" });''','''if (prev) { near.ss.push(h.s); near.frag.push(h.frag); } else cards.push({ ss: [h.s], frag: [h.frag], note: i ? "" : note, more: [], zh: m[2] || "" });''')
r('''const note = lead(src.slice(at, m.index));''','''const note = bal(lead(src.slice(at, m.index)));''')
r('''  function blank(sec, q) {''','''  const bal = (t) => { let d = 0, o = ""; for (const c of t) { if (c === "（" || c === "(") d++; if (c === "）" || c === ")") { if (!d) continue; d--; } o += c; } return d ? o.replace(/[（(]([^（）()]*)$/, (m, x) => (x.trim() ? `，${x}` : "")) : o; };
  function blank(sec, q) {''')
r('''(?:自然)?段(?:第[一二三四五六七\\d]+句|首句|末句|开头|结尾|中间)?/g, "")''','''(?:自然)?段(?:\\s*第\\s*[一二三四五六七\\d]+\\s*(?:[～~、-]\\s*\\d+\\s*)?句|首句|末句|开头|结尾|中间)?/g, "").replace(/^\\s*第\\s*\\d+\\s*(?:[～~、-]\\s*\\d+\\s*)?句/, "")''')
r('''const card = (ss, frags, note, zhIn, say) => {''','''const short = (n) => n && n.length < 26 && /[\\u4e00-\\u9fff]/.test(n);
    const rest1 = (c) => P([short(c.note) ? "" : c.note, ...c.more].filter((x) => x && /[\\u4e00-\\u9fff]{4}/.test(x)).join("\\n"));
    const card = (ss, frags, note, zhIn, say) => {''')
r('''ev.cards.map((c) => card(c.ss, c.frag, c.note, c.zh)).join("")''','''ev.cards.map((c) => card(c.ss, c.frag, c.note, c.zh) + rest1(c)).join("")''')
r('''const a = x.split(/\\s*→\\s*/); return a.length > 2''','''const a = x.split(/\\s*→\\s*/); if (a.some((y) => !/[\\u4e00-\\u9fff].*[\\u4e00-\\u9fff]/.test(y))) return [x]; return a.length > 2''')
open(p,'w',encoding='utf8').write(s)
