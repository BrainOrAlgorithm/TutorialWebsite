// 试卷数据里到底有哪些标签；以及旧写法 <[^>]+> 会误删哪些正文
const fs = require('fs'), vm = require('vm'), R = '/home/user/tw-site/', N = {}, lost = [];
const RE = /<\/?[a-zA-Z][\w-]*(?:\s+[\w:-]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)*\s*\/?>/g;
for (const f of fs.readdirSync(R + 'papers')) { const c = { window: { JINAN_PAPERS: [] } }; vm.createContext(c); vm.runInContext(fs.readFileSync(R + 'papers/' + f, 'utf8'), c);
  const go = (v, k) => { if (typeof v === 'string') { if (/svg/i.test(k) || /^\s*<svg/.test(v)) return; for (const m of v.matchAll(RE)) { const n = m[0].match(/[a-zA-Z][\w-]*/)[0]; N[n] = (N[n] || 0) + 1; } const rest = v.replace(RE, ''); for (const m of rest.matchAll(/<[^>]+>/g)) if (/stem|passage|options|text|^\d+$|answer|instruction/.test(k)) lost.push([f, m[0].slice(0, 60).replace(/\n/g, '⏎')]); } else if (v && typeof v === 'object') Object.entries(v).forEach(([a, b]) => go(b, a)); };
  go(c.window.JINAN_PAPERS, ''); }
console.log(N); console.log('旧写法会误删', lost.length, '处，涉及卷', new Set(lost.map((x) => x[0])).size); lost.slice(0, 12).forEach((x) => console.log(x.join(' ｜ ')));
