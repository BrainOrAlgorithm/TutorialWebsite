// 选择题每个选项的 ✓✗：选“不正确”的题，答案项应是 ✗，其余 ✓；选“正确”的题反过来
const fs = require('fs'), vm = require('vm'), R = '/home/user/tw-site/';
const neg = /不正确|错误的|有误|不恰当|不符合|不合理|不当|不可行|不相符|不能|不是|不属于|没有|不一致|不准确/;
const n = { ok: 0, bad: 0, mix: 0 };
for (const f of fs.readdirSync(R + 'papers')) {
  const c = { window: { JINAN_PAPERS: [], JINAN_ANALYSIS: {} } }; vm.createContext(c);
  try { vm.runInContext(fs.readFileSync(R + 'papers/' + f, 'utf8'), c); if (fs.existsSync(R + 'analysis/' + f)) vm.runInContext(fs.readFileSync(R + 'analysis/' + f, 'utf8'), c); } catch (e) { console.log(f, e.message); continue; }
  const id = f.slice(0, -3), store = Object.entries(c.window).find(([k, v]) => /ANALYSIS/i.test(k) && v && v[id]); const A = store ? store[1][id] : null;
  for (const p of c.window.JINAN_PAPERS) for (const s of p.sections) for (const q of s.questions || []) {
    const box = A && (A.questions || A); const sol = (box && (box[`${s.id}__${q.num}`] || box[`${s.id}|${q.num}`] || box[q.num])) || q.solution; if (!sol || !Array.isArray(sol.options)) continue;
    const ans = String(sol.answer || q.answer || '').replace(/[^A-D]/g, ''); if (ans.length !== 1) continue;
    const t = String(q.stem).replace(/<[^>]+>/g, ''), O = sol.options.filter((o) => o.label || o.key); const me = O.find((o) => (o.label || o.key) === ans); if (!me || typeof me.correct !== 'boolean') continue;
    const others = O.filter((o) => o !== me), same = others.every((o) => o.correct === !me.correct);
    const m = t.match(neg), want = m ? false : true;
    if (!same) { n.mix++; console.log('混', id, q.num, me.correct, others.map((o) => o.correct).join(), t.slice(-60)); } else if (me.correct !== want) { n.bad++; console.log('反', id, q.num, me.correct, (m || [''])[0], '｜', t.slice(-60).replace(/\n/g, ' '), '｜', String(me.why || '').slice(0, 40)); } else n.ok++;
  }
}
console.log(n);
