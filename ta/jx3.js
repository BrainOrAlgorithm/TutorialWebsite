const fs = require('fs'); const { load, missing } = require('./lib.js');
const X = load('jn-9-eng-a-jiaxuan-mid-2026');
const Z = {
  'sec-75/oA': '音乐帮助老年人感到快乐得多。', 'sec-75/oB': '音乐甚至在预防身体伤害方面展现出良好前景。', 'sec-75/oC': '音乐在诸多方面带来情绪上的益处。',
  'sec-75/oD': '医生常常播放轻柔的音乐，让病人放松。', 'sec-75/oE': '正如柏拉图所言：“音乐赋予宇宙以灵魂。”', 'sec-75/oF': '聆听古典乐曲的学生专注度提升了 20%。',
  'sec-75/oG': '科学家们检验了音乐是否能改善老年人的健康状况。',
  q46A: '怎么了？', q46B: '你好吗？', q46C: '你要去哪里？', q46D: '你在做什么？',
  q47A: '听到这个消息，我很难过。', q47B: '需要我帮忙吗？', q47C: '你应该放弃。', q47D: '我能为你做什么？',
  q48A: '你应该多读些书。', q48B: '为什么不把它们记在笔记本里呢？', q48C: '你可以听英文歌。', q48D: '问问你的老师怎么样？',
  q49A: '你最好别听。', q49B: '这对你来说太难了。', q49C: '你可以看英文电影并跟读。', q49D: '你应该说中文。',
  q50A: '不客气。', q50B: '没关系。', q50C: '没关系。', q50D: '没关系，别放在心上。',
};
let n = 0; for (const m of missing(X)) { const z = Z[m.k] || Z[m.k.split('/')[1]]; if (!z) { console.log('缺', m.k, m.en); continue; } m.set(z); n++; }
const at = X.src.search(/window\.(?:JINAN|EXAM)_PAPERS\.push\(/);
fs.writeFileSync(X.f, X.src.slice(0, at) + 'window.JINAN_PAPERS.push(' + JSON.stringify(X.P, null, 2) + ');\n');
console.log('补了', n);
// 线索里选项那一侧的中文
const C = { 'C|emotional benefits': '情绪上的益处', 'C|in many ways': '在诸多方面', 'G|examined': '检验了', 'G|Scientists': '科学家们', 'G|old people': '老年人', 'B|preventing injury': '预防身体伤害', 'B|even': '甚至',
  'F|Students': '学生', 'F|20% better focus': '专注度提升了 20%', 'E|Music': '音乐', 'E|the universe': '宇宙', 'B|them': '它们', 'B|in your notebook': '笔记本里', 'C|watch English movies': '看英文电影', 'C|repeat': '跟读' };
let d = fs.readFileSync(X.D, 'utf8'), c = 0;
d = d.split('\n').map((l) => { const m = l.match(/^(\s*\[\s*")([A-G]\|[^"]+)(",.*?, )""(, ".*)$/); if (m && C[m[2]]) { c++; return m[1] + m[2] + m[3] + JSON.stringify(C[m[2]]) + m[4]; } return l; }).join('\n');
if (c) fs.writeFileSync(X.D, d); console.log('线索', c);
