p='/home/user/tw-site/qc-math.js'; s=open(p,encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
r('''.match(/ (?:cm|mm|km|dm|kg|mL|min|m|h|s|g|L)[²³]?$/); if (u) b -= u[0].length;''','''.match(/(?:[\\w)\\]²³] |[)\\]])(?:cm|mm|km|dm|kg|mL|min|m|h|s|g|L)[²³]?$/); if (u && !/^\\)[a-z]$/.test(u[0])) b -= u[0].length - 1;''')
r('''if (t.k === "fn") { p.i++; const y = atom(); if (!y) return null; n.x = `\\\\${t.v} ${y.x}`;''','''if (t.k === "fn") { p.i++; let e = ""; if (T[p.i] && T[p.i].k === "sup") e = `^{${[...T[p.i++].v].map((c) => SUP[c]).join("")}}`; const y = atom(); if (!y) return null; n.x = `\\\\${t.v}${e} ${y.x}`;''')
r('''|(['′°])|(\\|)''','''|(['′°%])|(\\|)''')
r('''"^{\\\\circ}" : "'"''','''"^{\\\\circ}" : t.v === "%" ? "\\\\%" : "'"''')
r('''|.'′°∠△_又''','''|.'′°%∠△_又''')
r('''        if (x === null) { // 整段''','''        if (x === null) { // 只有半边的括号：前半截或后半截单独认
          const w = part.slice(a, b), h = (w.match(/^[^()[\\]]*[)\\]]\\s*[×÷·+−=]?\\s*/) || [""])[0].length, e = (w.match(/\\s*[([][^()[\\]]*$/) || [""])[0].length;
          for (const [i, j] of [[h, 0], [0, e], [h, e]]) if (x === null && (i || j) && w.length - i - j > 2 && /[/√∛]/.test(w.slice(i, w.length - j)) && !/[/√∛]/.test(w.slice(0, i) + w.slice(w.length - j))) { const y = tex(w.slice(i, w.length - j)); if (y !== null) { x = y; a += i; b -= j; } }
        }
        if (x === null) { // 整段''')
open(p,'w',encoding='utf8').write(s)
