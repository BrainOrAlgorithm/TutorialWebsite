/* 数学题面里的纯文字算式：带分数线 “/” 或根号 “√” 的，排成课本上那样的上下分数和根号。
   QCMath.split(文字) → [[文字] 或 [原文, TeX]]；认不准的写法（单位、日期、有歧义的）保持原样。 */
(() => {
  "use strict";
  const SUP = { "⁰": 0, "¹": 1, "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6, "⁷": 7, "⁸": 8, "⁹": 9, "⁺": "+", "⁻": "-", "ⁿ": "n", "ᵐ": "m" }, SUB = { "₀": 0, "₁": 1, "₂": 2, "₃": 3, "₄": 4, "₅": 5, "₆": 6, "₇": 7, "₈": 8, "₉": 9, "ₙ": "n" };
  const OP = { "+": "+", "-": "-", "−": "-", "×": "\\times ", "÷": "\\div ", "·": "\\cdot ", "=": "=", "≠": "\\ne ", "≈": "\\approx ", "≤": "\\le ", "≥": "\\ge ", "＜": "<", "＞": ">", "±": "\\pm ", ":": ":", ",": ",\\,", "⋅": "\\cdot " };
  const GREEK = { π: "\\pi ", α: "\\alpha ", β: "\\beta ", θ: "\\theta " }, MARK = { "△": "\\triangle ", "∠": "\\angle " };
  const RUN = /[0-9A-Za-zπαβθ√∛⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿᵐ₀-₉ₙ+\-−×÷·⋅=≠≈≤≥＜＞±:,()[\]{}|.'′°%∠△_又 \u00a0/]+/g;
  const WORD = /^(?:cm|mm|km|dm|kg|mg|mL|ml|min|kW|Pa|kPa|SAS|ASA|AAS|SSS|HL)(?![a-z])/, UNIT1 = /^[shgL]$/;
  const TOK = /^(?:(\d+(?:\.\d+)?)|([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿᵐ]+)|([₀-₉ₙ]+)|_(△?[A-Z]{1,3}|[a-z0-9])|(sin|cos|tan)(?![a-z])|(Rt)|([A-Za-zπαβθ])|([+\-−×÷·⋅=≠≈≤≥＜＞±:,])|(\/)|([√∛])|([([{])|([)\]}])|([△∠])|(['′°%])|(\|)|(又))/;
  const NAME = [0, "num", "sup", "sub", "low", "fn", "txt", "let", "op", "slash", "rad", "open", "close", "mark", "post", "bar", "mix"];

  function tokens(s) {
    const T = []; let i = 0, sp = false;
    while (i < s.length) {
      if (/[ \u00a0]/.test(s[i])) { sp = true; i++; continue; }
      const r = s.slice(i); if (WORD.test(r)) return null;
      const m = r.match(TOK); if (!m) return null;
      const k = m.findIndex((x, j) => j && x !== undefined); T.push({ k: NAME[k], v: m[k], sp }); i += m[0].length; sp = false;
    }
    return T;
  }
  // 一串记号 → 一串节点；a 为真的是能相乘、能做分子分母的“数”，op 是运算符
  function parse(T, p, close) {
    const N = [];
    const post = (n) => { while (T[p.i] && !T[p.i].sp && /^(sup|sub|low|post)$/.test(T[p.i].k)) { const t = T[p.i++]; if (t.k === "sub" && n.low) { n.x = n.x.replace(/\}$/, `_{${[...t.v].map((c) => SUB[c]).join("")}}}`); continue; } n.low = t.k === "low"; n.x += t.k === "sup" ? `^{${[...t.v].map((c) => SUP[c]).join("")}}` : t.k === "sub" ? `_{${[...t.v].map((c) => SUB[c]).join("")}}` : t.k === "low" ? `_{${t.v.replace("△", "\\triangle ")}}` : t.v === "°" ? "^{\\circ}" : t.v === "%" ? "\\%" : "'"; n.g = ""; n.p = true; } return n; };
    const atom = () => {
      const t = T[p.i]; if (!t) return null;
      const n = { a: true, sp: t.sp, x: "", k: t.k };
      if (t.k === "num" && T[p.i + 1] && T[p.i + 1].k === "mix") { const [, , c, d, e] = T.slice(p.i, p.i + 5); if (!c || !e || c.k !== "num" || d.k !== "slash" || e.k !== "num") return null; p.i += 5; n.x = `${t.v}\\dfrac{${c.v}}{${e.v}}`; n.k = "mixed"; return n; }
      if (t.k === "num") { p.i++; n.x = t.v; return post(n); }
      if (t.k === "bar") { let j = p.i + 1, d = 0; for (; j < T.length; j++) { if (T[j].k === "open") d++; else if (T[j].k === "close") d--; else if (T[j].k === "bar" && !d) break; } if (j >= T.length || j === p.i + 1) return null; const q = { i: 0, odd: false }, L = parse(T.slice(p.i + 1, j), q, ""); if (!L) return null; if (q.odd) p.odd = true; const b = join(L); p.i = j + 1; n.x = /frac/.test(b) ? `\\left|${b}\\right|` : `\\lvert ${b}\\rvert `; n.t = b.length < 30 || /frac/.test(b); return post(n); }
      if (t.k === "let") { p.i++; n.x = GREEK[t.v] || t.v; n.up = /[A-Z]/.test(t.v); n.v = t.v; const q = T[p.i]; if (/[SC]/.test(t.v) && q && q.k === "mark" && q.v === "△" && !q.sp) { n.x += `_{${atom().x}}`; n.k = "area"; return n; } return post(n); }
      if (t.k === "mark") { p.i++; n.x = MARK[t.v]; while (T[p.i] && !T[p.i].sp && T[p.i].k === "let" && /[A-Z]/.test(T[p.i].v)) n.x += T[p.i++].v; if (T[p.i] && !T[p.i].sp && T[p.i].k === "num" && t.v === "∠") n.x += T[p.i++].v; n.up = true; return post(n); }
      if (t.k === "open") { p.i++; const L = parse(T, p, { "(": ")", "[": "]", "{": "}" }[t.v]); if (!L) return null; const b = join(L), big = /frac/.test(b), o = t.v === "{" ? "\\{" : t.v, c = { "(": ")", "[": "]", "{": "\\}" }[t.v]; n.x = big ? `\\left${o}${b}\\right${c}` : `${o}${b}${c}`; n.g = b; n.t = b.length < 30 || big; n.one = L.length === 1 && L[0].k === "frac"; return post(n); }
      if (t.k === "rad") { p.i++; const q = T[p.i]; if (!q || q.sp) return null; const y = atom(); if (!y) return null; n.x = `\\sqrt${t.v === "∛" ? "[3]" : ""}{${y.g || y.x}}`; if (q.k === "let" && T[p.i] && !T[p.i].sp && /^(let|num|open)$/.test(T[p.i].k)) p.odd = true; return n; }
      if (t.k === "fn") { p.i++; let e = ""; if (T[p.i] && T[p.i].k === "sup") e = `^{${[...T[p.i++].v].map((c) => SUP[c]).join("")}}`; const y = atom(); if (!y) return null; n.x = `\\${t.v}${e} ${y.x}`; if (y.k === "let") while (T[p.i] && !T[p.i].sp && T[p.i].k === "let") n.x += T[p.i++].v; return n; }
      return null;
    };
    while (p.i < T.length) {
      const t = T[p.i];
      if (t.k === "close") { if (t.v !== close) return null; p.i++; return fold(N, p); }
      if (t.k === "op" || t.k === "txt") { p.i++; N.push({ x: t.k === "op" ? OP[t.v] : "\\text{Rt}", k: t.k, sp: t.sp }); continue; }
      if (t.k === "slash") { p.i++; N.push({ k: "slash", sp: t.sp }); continue; }
      const n = atom(); if (!n) return null; N.push(n);
    }
    return close ? null : fold(N, p);
  }
  function fold(N, p) {
    const out = [];
    for (let i = 0; i < N.length; i++) {
      if (N[i].k !== "slash") { out.push(N[i]); continue; }
      // 分子：紧挨着的一串，如 3x、2(x+1)、πab³
      const L = []; while (out.length && out[out.length - 1].a) { const y = out.pop(); L.unshift(y); if (y.sp) break; }
      const f = N[i + 1]; if (!L.length || !f || !f.a || L.some((y) => y.k === "frac")) return null;
      const R = [f]; let j = i + 2, nx = N[j];
      if (f.k === "let" && f.up || f.k === "mark" || f.k === "area") while (nx && nx.a && !nx.sp && (nx.up || nx.k === "mark")) { R.push(nx); nx = N[++j]; }
      if (nx && nx.a && !nx.sp && !(f.k === "open")) p.odd = true;                    // 1/2x 这类：分母到哪里为止说不准
      if (nx && nx.k === "slash") return null;
      if (f.k === "let" && !f.up && (UNIT1.test(f.v) || f.v === "m" && L.length === 1 && L[0].k === "let" && !/^[abn]$/.test(L[0].v || "") || f.v === "m" && L[L.length - 1].k === "let" && /[gst]/.test(L[L.length - 1].v || ""))) return null; // 单位：m/s、S/m²
      if (L.length === 1 && L[0].k === "num" && +L[0].x > 1990 && +L[0].x < 2035 && f.k === "num" && +f.x <= 12) return null;                     // 日期
      const side = (K) => (K.length === 1 && K[0].g ? K[0].g : K.map((y) => y.x).join("")).replace(/\\dfrac/g, "\\frac");
      out.push({ a: true, k: "frac", sp: L[0].sp, x: `\\dfrac{${side(L)}}{${side(R)}}` }); i = j - 1;
    }
    return out;
  }
  // 短的括号、绝对值整个包起来，换行时不会从中间断开
  const join = (L) => L.map((n, i) => { const q = L[i - 1]; return n.k === "open" && n.g && n.one && !(q && q.a && !n.sp) ? n.g : n.t ? `{${n.x}}` : n.x; }).join("");
  function tex(s, info) { const T = tokens(s); if (!T) return null; const p = { i: 0, odd: false }, L = parse(T, p, ""); if (info) info.odd = p.odd; return L && !p.odd ? join(L).replace(/^(?=[+=]|\\(?:times|div|cdot))/, "{}").replace(/([+\-=]|\\(?:times|div|cdot) )$/, "$1{}") : null; }

  // 认不准的一段再切小：先在没有配对的右括号处切，没有就按等号、逗号切
  function cut(w) {
    let d = 0;
    for (let i = 0; i < w.length; i++) { if (/[([{]/.test(w[i])) d++; else if (/[)\]}]/.test(w[i]) && --d < 0) { const k = w.slice(i).match(/^[)\]}]\s*[×÷·+−=]?\s*/)[0].length; return [w.slice(0, i), w.slice(i, i + k), ...(tex(w.slice(i + k)) === null ? cut(w.slice(i + k)) : [w.slice(i + k)])]; } }
    return w.split(/(\s*[,=:≈≠≤≥＜＞]\s*)/);
  }
  function split(text) {
    if (/\{[^{}]*[=≤≥＜＞][^{}]*[,;，；][^{}]*[=≤≥＜＞][^{}]*\}/.test(text)) { // { x + y = 5, x − y = 1 }：方程组、不等式组竖着写
      const o = []; let k = 0;
      for (const m of text.matchAll(/\{([^{}\u4e00-\u9fff]*)\}/g)) { const L = m[1].split(/[,;，；]/).map((x) => x.trim()).filter(Boolean), X = L.map((x) => { const g = x.match(/\s*([①②③④])$/), y = tex(g ? x.slice(0, g.index) : x); return y === null ? y : y + (g ? `\\quad \\text{${g[1]}}` : ""); }); if (L.length < 2 || L.some((x) => !/[=≤≥＜＞]/.test(x)) || X.some((x) => x === null)) continue; o.push(...split(text.slice(k, m.index)), [m[0], `\\begin{cases}${X.map((x) => x.trim()).join("\\\\[2pt]")}\\end{cases}`]); k = m.index + m[0].length; }
      if (k) return [...o, ...split(text.slice(k))].filter((x) => x[0]);
    }
    if (!/[/√∛]/.test(text)) return [[text]];
    const out = []; let at = 0; const put = (a, b) => { if (b > a) out.push([text.slice(a, b)]); };
    for (const m of text.matchAll(RUN)) {
      if (!/[/√∛]/.test(m[0])) continue;
      // 填空的横线把算式断开；段首的 (1)(2) 是题号，不进算式；两头的空格、标点留在外面
      let o = m.index;
      for (const part of m[0].split(/(_{2,})/)) {
        const s0 = o; o += part.length; if (!/[/√∛]/.test(part)) continue;
        let a = part.match(/^[ \u00a0,.:]*(?:[A-D]\. ?)?(?:\(\d{1,2}\)(?![²³⁴]|\s*[/×÷·+=])[ \u00a0]*)?[ \u00a0,.:]*/)[0].length, b = part.length - part.match(/[ \u00a0,.:]*$/)[0].length;
        if (/(?:边形|矩形|菱形|正方形|梯形|扇形|阴影)$/.test(text.slice(0, s0 + a)) && /[SC](?:平行)?(?:.边形|矩形|菱形|正方形|梯形|扇形|阴影)$/.test(text.slice(0, s0 + a))) a += part.slice(a).match(/^[A-Z]*\s*/)[0].length; // S四边形ABCD：字母是下标
        const u = part.slice(a, b).match(/(?:[\w)\]²³] |[)\]])(?:cm|mm|km|dm|kg|mL|min|m|h|s|g|L)[²³]?$/); if (u && !/^\)[a-z]$/.test(u[0])) b -= u[0].length - 1;
        let x = tex(part.slice(a, b));
        // 括号只有半边时（中文把算式隔开了），把多出来的半边留在外面再试
        if (x === null && /^[([]/.test(part.slice(a, b))) { const y = tex(part.slice(a + 1, b)); if (y !== null) { x = y; a++; } }
        if (x === null && /[)\]]$/.test(part.slice(a, b))) { const y = tex(part.slice(a, b - 1)); if (y !== null) { x = y; b--; } }
        if (x === null) { // 只有半边的括号：前半截或后半截单独认
          const w = part.slice(a, b), h = (w.match(/^[^()[\]]*[)\]]\s*[×÷·+−=]?\s*/) || [""])[0].length, e = (w.match(/\s*[([][^()[\]]*$/) || [""])[0].length;
          for (const [i, j] of [[h, 0], [0, e], [h, e]]) if (x === null && (i || j) && w.length - i - j > 2 && /[/√∛]/.test(w.slice(i, w.length - j)) && !/[/√∛]/.test(w.slice(0, i) + w.slice(w.length - j))) { const y = tex(w.slice(i, w.length - j)); if (y !== null) { x = y; a += i; b -= j; } }
        }
        if (x === null) { // 整段认不准，就按逗号、等号一小段一小段地认
          let q = a; for (const w of cut(part.slice(a, b))) { const c = q; q += w.length; const h = w.match(/^\s*/)[0].length, e = w.trimEnd().length; if (!/[/√∛]/.test(w)) continue; const y = tex(w.slice(h, e)); if (y === null) continue; put(at, s0 + c + h); out.push([w.slice(h, e), y]); at = s0 + c + e; }
          continue;
        }
        put(at, s0 + a); out.push([part.slice(a, b), x]); at = s0 + b;
      }
    }
    put(at, text.length); return out;
  }
  window.QCMath = { split, tex };
})();
