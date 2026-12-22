p='/home/user/tw-site/exam-engine.js'; s=open(p,encoding='utf8').read()
i=s.index('  // 方程组里有分数时，把每行之间拉开'); j=s.index('  function typesetMath(root) {',i)
s=s[:i]+r'''  // 排公式之前：方程组里有分数时把行距拉开；很长的一串数、很长的方括号允许在逗号、加号处换行
  function roomy(x) {
    if (/\\begin\{(?:cases|aligned|array)/.test(x)) return /\\[dt]?frac/.test(x) ? x.replace(/\\\\(?!\[)/g, "\\\\[.6em]") : x;
    if (x.length < 32) return x;
    x = x.replace(/\\left([[(])((?:(?!\\left|\\right|frac).)*)\\right([\])])/g, (m, a, c, b) => (c.length > 30 ? `\\bigl${a}${c}\\bigr${b}` : m));
    let d = 0, o = "";
    for (let i = 0; i < x.length; i++) {
      const c = x[i], cmd = c === "\\" && /^\\(?:left|right|[a-zA-Z]+|.)/.exec(x.slice(i))[0];
      if (cmd) { if (cmd === "\\left") d++; else if (cmd === "\\right") d--; o += cmd; i += cmd.length - 1; continue; }
      if (/[{([]/.test(c)) d++; else if (/[})\]]/.test(c)) d--;
      o += c === "," && d === 0 ? ",\\allowbreak " : c;
    }
    return o;
  }
'''+s[j:]
open(p,'w',encoding='utf8').write(s)
