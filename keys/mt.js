// 把全部数学卷里的算式跑一遍：能不能显示、算出来的值和原文是否相等、哪些没转、哪些有歧义
const fs = require('fs'), vm = require('vm'), R = '/home/user/tw-site/'; global.window = {}; vm.runInThisContext(fs.readFileSync(R + 'qc-math.js', 'utf8')); const katex = require(R + 'vendor/katex/katex.min.js'); const M = window.QCMath;
const val = {}; 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((c, i) => { val[c] = 1.37 + i * 0.731; });
const mul = (s) => s.replace(/([0-9.]|[A-Za-z]|\))\s*(?=[A-Za-z(])/g, '$1*').replace(/(\)|[A-Za-z])(?=[0-9])/g, '$1*');
const run = (s) => { try { const f = Function(...Object.keys(val), '$q', '$p', `"use strict";return (${s})`); return f(...Object.values(val), Math.sqrt, Math.PI); } catch { return undefined; } };
const S = '⁰¹²³⁴⁵⁶⁷⁸⁹';
function js(t) { // 原文 → JS
  if (/\/\/|[△∠°′'|又≈≠≤≥±:,=]|sin|cos|tan|Rt|_|[₀-₉]|∛/.test(t)) return null;
  t = t.replace(/[[{]/g, '(').replace(/[\]}]/g, ')').replace(/[−⁻]/g, (c) => (c === '−' ? '-' : c)).replace(/×|·/g, '*').replace(/÷/g, '/').replace(/π/g, '#');
  t = t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿᵐ]+/g, (x) => '^{' + [...x].map((c) => ({ '⁺': '+', '⁻': '-', 'ⁿ': 'n', 'ᵐ': 'm' }[c] || S.indexOf(c))).join('') + '}'); return t; }
function toJS(t) { // 含 ^{} √ 的算式 → 可计算；√ 只管后面一个数、字母或括号
  t = t.replace(/√(\d+(?:\.\d+)?|[a-zA-Z](?:\^\{[^}]*\})?)/g, '√($1)'); t = t.replace(/\s+/g, ' ');
  let o = '', i = 0; const pre = () => { const c = o.trimEnd().slice(-1); return c && /[0-9A-Za-z)#.]/.test(c) && !/ $/.test(o) || /[)#A-Za-z0-9]\s*$/.test(o); };
  while (i < t.length) { const c = t[i]; if (c === '^') { const j = t.indexOf('}', i); o += '**(' + t.slice(i + 2, j) + ')'; i = j + 1; continue; } if (/[A-Za-z(#√]/.test(c)) { if (pre()) o += '*'; o += c === '#' ? '$p' : c === '√' ? '$q' : c; if (c === '√') { i++; o += t[i]; } i++; continue; } if (/[0-9]/.test(c)) { if (/[)A-Za-z#]\s*$/.test(o)) o += '*'; const m = t.slice(i).match(/^\d+(\.\d+)?/)[0]; o += m; i += m.length; continue; } o += c; i++; }
  return o.replace(/(^|[(*/+-])\s*-([A-Za-z0-9.]+|\([^()]*\))\*\*/g, '$1 -1*$2**'); }
function texJS(x) { let t = x.replace(/\\left|\\right/g, '').replace(/\\cdot |\\times /g, '*').replace(/\\div /g, '/').replace(/\\pi /g, '#').replace(/\[/g, '(').replace(/\]/g, ')').replace(/\\\{/g, '(').replace(/\\\}/g, ')');
  for (let k = 0; k < 12; k++) t = t.replace(/\\sqrt\{((?:[^{}]|\^\{[^{}]*\})*)\}/g, '√($1)').replace(/\\d?frac\{((?:[^{}]|\^\{[^{}]*\})*)\}\{((?:[^{}]|\^\{[^{}]*\})*)\}/g, '((($1))/(($2)))'); return toJS(t); }
const G = { ok: 0, noeval: 0 }, bad = [], odd = new Map(), left = new Map(), all = new Map();
const str = (v, f) => { if (typeof v === 'string') f(v); else if (Array.isArray(v)) v.forEach((x) => str(x, f)); else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { if (!/^(svg|id|accept|image|src|visual)/.test(k)) str(x, f); }); };
for (const f of fs.readdirSync(R + 'papers').filter((f) => /math/.test(f))) { const c = { window: {} }; c.window.JINAN_PAPERS = []; vm.createContext(c); vm.runInContext(fs.readFileSync(R + 'papers/' + f, 'utf8'), c); const id = f.slice(0, -3);
  c.window.JINAN_PAPERS.forEach((p) => p.sections.forEach((s) => str(s, (t) => { t.split(/\$[^$]*\$|<[^>]+>|\n/).forEach((u) => { const u2 = u.replace(/(\d|[a-zA-Z)²]|\s)-(?=\s|\d|[a-zA-Z(√])/g, '$1−').replace(/&lt;|&gt;|&amp;|[<>&]/g, '；'); if (!/[/√∛]/.test(u2)) return;
    M.split(u2).forEach(([o, x]) => { if (x === undefined) { for (const m of o.matchAll(/.{0,10}[/√∛].{0,10}/g)) if (!/(?:千米|米|元|吨|分|时|天|人|件|个|次|只|克|升|km|m|cm|kg|g|L)[²³]?\s?\/\s?(?:h|s|小时|min|分|时|天|人|件|千克|kg|m|秒|度|升|L|吨|次|米|cm|个)/.test(m[0])) left.set(m[0], id); return; }
      if (all.has(o)) return; all.set(o, [x, id]); try { katex.renderToString(x, { throwOnError: true, strict: false }); } catch (e) { return bad.push(['显示不了', o, x]); }
      const a = js(o); if (a === null) return void G.noeval++; const v1 = run(toJS(a)), v2 = run(texJS(x)); if (v1 === undefined || v2 === undefined || Number.isNaN(v1)) { G.noeval++; return; } if (Math.abs(v1 - v2) > 1e-6 * Math.max(1, Math.abs(v1))) bad.push(['值不同', o, x, v1, v2, id]); else G.ok++; }); }); }))); }
console.log(`不同的算式 ${all.size}；数值核对相等 ${G.ok}；没法代数值 ${G.noeval}；有问题 ${bad.length}；没转的 ${left.size}`);
bad.slice(0, 25).forEach((b) => console.log(b.join(' ｜ '))); console.log('--- 没转的'); [...left].slice(0, +process.argv[2] || 70).forEach(([a, b]) => console.log(a, '｜', b)); fs.writeFileSync(__dirname + '/all.json', JSON.stringify([...all]));
