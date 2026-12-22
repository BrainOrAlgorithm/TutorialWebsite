R='/home/user/tw-site/'
s=open(R+'qc-en.js',encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
r('(?:[A-G]\\s*(?:项|选项)?(?:的|中的)?)?\\s*[“"‘]?([A-Za-z]','(?:[A-G](?![A-Za-z])\\s*(?:项|选项)?(?:的|中的)?)?\\s*[“"‘]?([A-Za-z]')
# 旧讲解：每个关键片段一种颜色，中文里对应的字同色
r('    G = pairs(why.replace(/\\*\\*/g, ""));','''    G = pairs(why.replace(/\\*\\*/g, ""));
    const say = new Map(); for (const m of String(q.analysis || "").matchAll(/([A-Za-z][A-Za-z0-9’'ʼ,\\- ]*[A-Za-z0-9])[”"’]?\\s*（([^（）]*[\\u4e00-\\u9fff][^（）]*)）/g)) { const k = m[1].trim().toLowerCase(); if (!say.has(k)) say.set(k, m[2]); }
    const lap = (a, b) => { a = a.toLowerCase(); b = b.toLowerCase(); return a.includes(b) || b.includes(a); };
    ev.cards.forEach((c) => { const en = c.ss.map((x) => plain(x.en)).join(" "), here = new Set(G.filter((g) => tint(H.t(en), [g]) !== H.t(en)).map((g) => g.c)); keys(en, c.frag, why).forEach((f) => { f = f.replace(/^[\\s,.;:]+|[\\s,.;:]+$/g, ""); if (!f || G.some((g) => lap(g.f, f))) return; let n = 1; while (n < 6 && (here.has(n) || G.some((g) => g.c === n))) n++; if (here.has(n)) for (n = 1; n < 6 && here.has(n);) n++; here.add(n); G.push({ f, c: n }); }); });
    const zhG = (z) => G.map((g) => { const k = g.f.toLowerCase(), t = say.get(k) || [...say].filter(([x]) => x.length > 3 && (k.includes(x) || x.includes(k))).map((x) => x[1]).join("；"); return { f: t ? zhOf(t, z) : "", c: `c${g.c}` }; });''')
r('${z ? `<p class="en-zh">${H.t(z)}</p>` : ""}</div>`;\n    };','${z ? `<p class="en-zh">${zhG ? tintZh(z, zhG(z), H) : H.t(z)}</p>` : ""}</div>`;\n    };')
r('const zhG = (z) =>','zhG = (z) =>'); r('    let G = [];\n','    let G = [], zhG = null;\n')
open(R+'qc-en.js','w',encoding='utf8').write(s)
