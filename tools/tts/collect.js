// 看录音进度；录完以后把过关的音频收进 audio/，更新清单、记录和版本号。
// 用法：node tools/tts/collect.js           只看进度，列出没过关的片段
//       node tools/tts/collect.js --take    收进网站仓库（只添加还没有的文件，已有的录音一段都不改），然后提交、发布
// 没过关的片段：先 node tools/tts/batch.js --push --seeds 16 再录一批；还不行的，听一遍，确认没读错的写进 approved.json，再 --take
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..', '..'), H = __dirname, take = process.argv.includes('--take'), OUT = 'origin/claude/audio-out', RUN = 'origin/claude/audio-run';
const git = (args, o = {}) => cp.execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 30, ...o });
git(['fetch', '-q', 'origin', ...['claude/audio-run', 'claude/audio-out'].map((b) => `+refs/heads/${b}:refs/remotes/origin/${b}`)]);
const tree = new Map(git(['ls-tree', '-r', OUT]).split('\n').filter(Boolean).map((l) => { const [a, f] = l.split('\t'); return [f.replace(/^"|"$/g, ''), a.split(' ')[2]]; }));
// 一次取出很多文件
const blobs = (files) => { const out = new Map(); if (!files.length) return out; const b = cp.execFileSync('git', ['cat-file', '--batch'], { cwd: ROOT, input: files.map((f) => tree.get(f)).join('\n') + '\n', maxBuffer: 1 << 30 });
  let p = 0; for (const f of files) { const e = b.indexOf(10, p), n = +b.toString('utf8', p, e).split(' ')[2]; out.set(f, b.subarray(e + 1, e + 1 + n)); p = e + 1 + n + 1; } return out; };
const units = git(['show', RUN + ':units/order.txt']).split('\n').filter(Boolean).map((x) => x.split('|')[0]), rec = git(['show', RUN + ':RECORD']).split('\n')[0];
const done = units.filter((u) => tree.has('done/' + u)), fail = units.filter((u) => tree.has('fail/' + u) && !tree.has('done/' + u));
console.log(`这一批 ${rec}\n录完 ${done.length} / ${units.length} 份${fail.length ? '；出错 ' + fail.length + ' 份：' + fail.join(' ') : ''}`);

const lf = [...tree.keys()].filter((f) => /^rec\/N\d+-.*\.listen\.json$/.test(f)).sort((a, b) => +a.match(/N(\d+)/)[1] - +b.match(/N(\d+)/)[1]), L = blobs(lf), clips = new Map(), alt = {};      // 同一段录过几批的，以最后一批为准
for (const f of lf) { const d = JSON.parse(L.get(f)); for (const c of d.clips) clips.set(c.kind === 'w' ? `audio/w/${c.key}.opus` : `audio/s/${d.id}/${c.key}.opus`, c); Object.assign(alt, d.alt); }
const approved = new Set(JSON.parse(fs.readFileSync(path.join(H, 'approved.json'), 'utf8'))), good = [], left = [];
// outdated.json：录好以后朗读规则改过的（原来按错的音标录的）。文本和音标都对得上旧的，就不收，batch.js 会把它们当成没录过，下一批重录
const OF = path.join(H, 'outdated.json'), old = fs.existsSync(OF) ? JSON.parse(fs.readFileSync(OF, 'utf8')) : {}, stale = (c) => old[c.text] !== undefined && old[c.text] === c.ps.replace(/\s/g, ''); let redo = 0;
for (const [f, c] of clips) { if (stale(c)) { redo++; continue; } (c.ok || approved.has(f) ? good : left).push(f); }
if (redo) console.log(`读法已经改过、要在下一批重录的：${redo} 段`);
global.window = {}; require(path.join(ROOT, 'audio', 'manifest.js')); const Q = window.QC_AUDIO, W = new Set(Q.w.split(' ')), S = new Map(Object.entries(Q.s).map(([k, v]) => [k, new Set(v.split(' '))]));
const listed = (f) => { const p = f.slice(0, -5).split('/'); return p[1] === 'w' ? W.has(p[2]) : (S.get(p[2]) || new Set()).has(p[3]); };
const open = left.filter((f) => !listed(f)); console.log(`录好并检查过 ${clips.size} 段：过关 ${good.length}，没过关 ${open.length}`);
if (open.length) { const t = open.map((f) => { const c = clips.get(f); return [f, c.text, c.ps, '听成：' + c.asr.join(' / '), '音素：' + JSON.stringify(c.diff), c.near, c.bad.join(',')].join(' | '); });
  fs.mkdirSync(path.join(ROOT, 'work'), { recursive: true }); fs.writeFileSync(path.join(ROOT, 'work', 'audio-left.txt'), t.join('\n') + '\n'); console.log('没过关的写在 work/audio-left.txt'); }
if (!take) process.exit(0);

// 录的时候还在、后来英文改掉了的句子不收：试卷里已经没有这一句
const need = new Set(JSON.parse(cp.execFileSync('node', [path.join(H, 'batch.js'), '--keys'], { encoding: 'utf8', maxBuffer: 1 << 28 }))), used = (f) => f.startsWith('audio/w/') || listed(f) || need.has(f), drop = good.filter((f) => !used(f)).length;
if (drop) { console.log(`英文已经改掉、不再需要的句子：${drop} 段，不收`); good.splice(0, good.length, ...good.filter(used)); }
const add = good.filter((f) => !fs.existsSync(path.join(ROOT, f)) && tree.has(f)); let n = 0;
for (let i = 0; i < add.length; i += 2000) for (const [f, b] of blobs(add.slice(i, i + 2000))) { if (b.length < 300) { console.log('文件太小，不收', f); continue; } fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), b); n++; }
for (const f of good) { if (!fs.existsSync(path.join(ROOT, f))) continue; const p = f.slice(0, -5).split('/'); if (p[1] === 'w') W.add(p[2]); else { if (!S.has(p[2])) S.set(p[2], new Set()); S.get(p[2]).add(p[3]); } }
const data = { x: 'opus', w: [...W].sort().join(' '), s: Object.fromEntries([...S].sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([k, v]) => [k, [...v].sort().join(' ')])) };
const M = path.join(ROOT, 'audio', 'manifest.js'), head = fs.readFileSync(M, 'utf8').split('\n')[0]; fs.writeFileSync(M, `${head}\nwindow.QC_AUDIO = ${JSON.stringify(data)};\n`);
// 用了几号种子：记下来，以后能逐字节重录
const AF = path.join(H, 'alt_seeds.json'), A = JSON.parse(fs.readFileSync(AF, 'utf8')); for (const f of add) { const c = clips.get(f), k = `${c.kind}:${c.key}`; if (alt[k] !== undefined && A[k] === undefined) A[k] = alt[k]; }
fs.writeFileSync(AF, '{\n' + Object.keys(A).sort().map((k) => `${JSON.stringify(k)}: ${JSON.stringify(A[k])}`).join(',\n') + '\n}\n');
// 每套试卷读了什么、怎么读的
const rf = git(['show', RUN + ':all.txt']).split('\n').filter(Boolean).map((id) => `records/${id}.items.json`), have = rf.filter((f) => tree.has(f)); for (const [f, b] of blobs(have)) fs.writeFileSync(path.join(H, f), b);
// 单词和短语录过哪些“词 + 词性”：batch.js 靠它知道不用重录（GitHub 上逐套核对那一步没跑完也不要紧）
const wf = [...tree.keys()].filter((f) => /^rec\/N\d+-W-.*\.items\.json$/.test(f)), byN = new Map(); for (const [f, b] of blobs(wf)) { const k = f.match(/N\d+/)[0]; byN.has(k) || byN.set(k, []); byN.get(k).push(...JSON.parse(b).items.filter((i) => i.kind === 'w' && listed(i.file))); }
for (const [k, items] of byN) fs.writeFileSync(path.join(H, 'records', k + '-words.items.json'), JSON.stringify({ id: k + '-words', items: items.map((i) => ({ kind: i.kind, w: i.w, pos: i.pos, key: i.key, text: i.text, file: i.file, ps: i.ps })).sort((x, y) => (x.key < y.key ? -1 : x.key > y.key ? 1 : 0)) }, null, 0) + '\n');
const I = path.join(ROOT, 'index.html'), html = fs.readFileSync(I, 'utf8'); let v = ''; if (n) fs.writeFileSync(I, html.replace(/(audio\/manifest\.js\?v=)(\d+)/, (m, a, b) => { v = +b + 1; return a + v; }));
console.log(`收进 ${n} 个音频文件；清单现在有 ${W.size} 个单词和短语、${[...S.values()].reduce((a, x) => a + x.size, 0)} 句；每套试卷的记录 ${have.length} / ${rf.length}${have.length < rf.length ? '（全部录完以后才会齐）' : ''}`);
console.log(`接着：node tools/tts/batch.js 看还缺不缺 → git add -A && git commit → bash tools/publish.sh "新录音上线" → bash tools/live.sh 'audio/manifest.js?v=${v || '?'}'`);
