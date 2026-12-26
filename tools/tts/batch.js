// 找出还没有录音的句子、单词、短语，分成小份，推到 claude/audio-run 分支；GitHub 的机器收到推送就自动开录。
// 用法：node tools/tts/batch.js            只看还缺多少，不推送
//       node tools/tts/batch.js --push     开录（前提：试卷和录音程序已经推到 main）
//       node tools/tts/batch.js --push --seeds 16    上一批有没过关的片段：再录一批，每段多试几个种子
//       node tools/tts/batch.js --again              上一批有机器中途断了：接着录没录完的份
//       后面可以写试卷 id，只处理这几套；不写就是全部英语卷。
// 说明见 README.md 第 8 节。看进度、收录音：node tools/tts/collect.js
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..', '..'), H = __dirname, push = process.argv.includes('--push'), again = process.argv.includes('--again'), SEEDS = +(process.argv[process.argv.indexOf('--seeds') + 1] || 8) || 8, want = process.argv.slice(2).filter((a) => /^[a-z]+-/.test(a));
const git = (args, cwd = ROOT) => cp.execFileSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 1 << 28 }).trim();
global.window = {}; require(path.join(ROOT, 'audio', 'manifest.js')); global.document = undefined;
const Q = window.QC_AUDIO, haveW = new Set(Q.w.split(' ')), haveS = (id) => new Set((Q.s[id] || '').split(' '));

// 文件名规则：和 gen_audio.py 的 word_key、qc-audio.js 的 wordKeys 完全相同
const norm = (s) => String(s).replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
const fnv8 = (s) => { let h = 0x811c9dc5; for (const b of Buffer.from(s, 'utf8')) h = Math.imul(h ^ b, 0x01000193) >>> 0; return h.toString(16).padStart(8, '0'); };
const slug = (w) => w.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
const key = (w) => { const n = norm(w); return /^[a-z0-9]+(?: [a-z0-9]+)*$/.test(n) ? slug(n) : slug(n) + '~' + fnv8(n); };
const cls = (p) => ({ n: 'n', v: 'v', vt: 'v', vi: 'v', adj: 'adj' })[String(p || '').toLowerCase().trim().replace(/\.$/, '')] || '';
// 一个单词名词、动词读音不同时是两个文件（record / record_v）。记录里有同一个“单词 + 词性”的，就是录过了
const known = new Set(), REC = path.join(H, 'records');
for (const f of fs.readdirSync(REC).filter((x) => x.endsWith('.items.json'))) for (const i of JSON.parse(fs.readFileSync(path.join(REC, f), 'utf8')).items) if (i.kind === 'w') known.add(i.w.toLowerCase() + '|' + i.pos);
const recorded = (w) => { const k = key(w.w), c = cls(w.pos); if (!haveW.has(k) && !(c && haveW.has(k + '_' + c))) return false;
  return !c || !/^[A-Za-z'-]+$/.test(w.w) || haveW.has(k + '_' + c) || known.has(w.w.toLowerCase() + '|' + w.pos); };

require(path.join(ROOT, 'data', 'index.js')); const ids = want.length ? want : window.QC_INDEX.papers.filter((p) => p.subject === '英语').map((p) => p.id).sort();
const run = (id) => new Promise((ok, no) => cp.execFile('node', [path.join(H, 'extract.js'), id], { maxBuffer: 1 << 28 }, (e, out) => e ? no(e) : ok(JSON.parse(out))));
// 上一批录完了没有：units/order.txt 里的每一份在 claude/audio-out 的 done/ 里都有
const state = () => { git(['fetch', '-q', 'origin', ...['main', 'claude/audio-run', 'claude/audio-out'].map((b) => `+refs/heads/${b}:refs/remotes/origin/${b}`)]); const has = new Set(git(['ls-tree', '-r', '--name-only', 'origin/claude/audio-run']).split('\n')), show = (x) => has.has(x) ? git(['show', 'origin/claude/audio-run:' + x]) : '';
  const units = show('units/order.txt').split('\n').filter(Boolean).map((x) => x.split('|')[0]), done = new Set(git(['ls-tree', '--name-only', 'origin/claude/audio-out', 'done/']).split('\n').map((x) => x.slice(5)));
  return { record: show('RECORD'), units, left: units.filter((u) => !done.has(u)) }; };
const commit = (T, msg) => { git(['add', '-A'], T); git(['commit', '-q', '-m', msg], T); git(['push', '-q', 'origin', 'HEAD:claude/audio-run'], T); };
(async () => {
  if (again) { const s = state(); if (!s.left.length) return console.log('上一批已经全部录完');
    const T = fs.mkdtempSync(path.join(os.tmpdir(), 'audio-run-')); git(['worktree', 'add', '-q', '--detach', T, 'origin/claude/audio-run']);
    try { fs.appendFileSync(path.join(T, 'RECORD'), `again ${new Date().toISOString()}\n`); commit(T, `接着录没录完的 ${s.left.length} 份`); console.log(`已推送，接着录 ${s.left.length} 份`); } finally { git(['worktree', 'remove', '--force', T]); } return; }
  const S = [], W = new Map(), none = [], papers = new Set(); let i = 0, ns = 0;
  const out = new Array(ids.length); await Promise.all([0, 1, 2, 3].map(async () => { while (i < ids.length) { const k = i++; out[k] = await run(ids[k]); } }));
  ids.forEach((id, k) => { const d = out[k], h = haveS(id); if (!d.sentences.length) none.push(id);
    const miss = d.sentences.filter((x) => !h.has(fnv8(norm(x.en))) && /[A-Za-z]{2}/.test(x.en)); if (miss.length) { S.push([id, miss]); ns += miss.length; papers.add(id); }
    d.words.forEach((w) => { if (!recorded(w)) { const u = w.w + '|' + w.pos; if (!W.has(u)) W.set(u, w); papers.add(id); } }); });
  if (process.argv.includes('--keys')) return console.log(JSON.stringify(S.flatMap(([id, m]) => m.map((x) => `audio/s/${id}/${fnv8(norm(x.en))}.opus`))));      // 给 collect.js 用
  console.log(`英语卷 ${ids.length} 套；缺录音：${S.length} 套的 ${ns} 句，单词和短语 ${W.size} 个`);
  if (none.length) console.log(`还没有逐句翻译（没有句子可录）：${none.length} 套\n  ${none.join(' ')}`);
  if (!push) return; if (!papers.size) return console.log('没有要录的');
  if (git(['status', '--short', 'papers', 'data/en', 'tools/tts'])) throw new Error('试卷或录音程序有没提交的改动，先提交、推到 main');
  const last = state(); if (last.left.length) throw new Error(`上一批还有 ${last.left.length} 份没录完（在跑就等它跑完；机器断了就用 --again）`); const sha = git(['rev-parse', 'HEAD']);
  try { git(['merge-base', '--is-ancestor', sha, 'origin/main']); } catch (e) { throw new Error('当前提交还没有推到 main'); }
  const N = 'N' + (+(last.record.match(/^N(\d+)/) || [0, 1])[1] + 1), T = fs.mkdtempSync(path.join(os.tmpdir(), 'audio-run-')), U = path.join(T, 'units');
  git(['worktree', 'add', '-q', '--detach', T, 'origin/claude/audio-run']);
  try {
    if (fs.existsSync(U)) git(['rm', '-r', '-q', 'units'], T); fs.mkdirSync(U, { recursive: true });
    const write = (unit, id, tr) => fs.writeFileSync(path.join(U, unit + '.js'), 'window.JINAN_PAPERS = ' + JSON.stringify([{ id, title: id, sections: [{ id: 'x', translation: tr }] }]) + ';\n');
    const order = S.map(([id, m]) => { write(`${N}-S-${id}`, id, m.map((x) => ({ en: x.en }))); return [`${N}-S-${id}|${id}`, m.reduce((a, x) => a + x.en.length, 0)]; });
    const by = new Map(); [...W.values()].forEach((w) => { const k = slug(w.w); by.has(k) ? by.get(k).push(w) : by.set(k, [w]); });       // 同名的词放在同一份里，两台机器不会同时写一个文件
    let cur = [], n = 0; const flush = () => { if (!cur.length) return; const u = `${N}-W-${String(++n).padStart(3, '0')}`; write(u, u, [{ en: '', words: cur }]); order.push([`${u}|${u}`, cur.length * 60]); cur = []; };
    [...by.keys()].sort().forEach((k) => { cur.push(...by.get(k)); if (cur.length >= 160) flush(); }); flush();
    fs.writeFileSync(path.join(U, 'order.txt'), order.sort((a, b) => b[1] - a[1]).map((x) => x[0]).join('\n') + '\n');
    fs.writeFileSync(path.join(U, 'env'), `SEEDS=${SEEDS}\n`); ids.forEach((id) => { if (haveS(id).size > 1 && !fs.existsSync(path.join(REC, id + '.items.json'))) papers.add(id); });      // 录过、但还没有朗读记录的，这次一起核对
    fs.writeFileSync(path.join(T, 'all.txt'), [...papers].sort().join('\n') + '\n');
    const env = fs.readFileSync(path.join(T, 'sources.env'), 'utf8').replace(/^(TTS_SHA|PAPERS_SHA)=.*$/gm, `$1=${sha}`); fs.writeFileSync(path.join(T, 'sources.env'), env);
    fs.writeFileSync(path.join(T, 'RECORD'), `${N} ${sha}\n`);
    commit(T, `${N}：录 ${S.length} 套试卷的 ${ns} 句、${W.size} 个单词和短语`);
    console.log(`${N} 已推送：${order.length} 份。GitHub → Actions → 录制发音 可以看到运行；进度：node tools/tts/collect.js`);
  } finally { git(['worktree', 'remove', '--force', T]); }
})().catch((e) => { console.error(String(e.message || e)); process.exit(1); });
