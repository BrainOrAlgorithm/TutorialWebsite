const fs = require('fs'), D = '/home/user/tw-site/data/en/jn-9-eng-a-jiaxuan-mid-2026.js';
const C = { 'C|emotional benefits': '情绪上的益处', 'C|in many ways': '在诸多方面', 'G|examined': '检验了', 'G|Scientists': '科学家们', 'G|old people': '老年人', 'B|preventing injury': '预防身体伤害', 'B|even': '甚至',
  'F|Students': '学生', 'F|20% better focus': '专注度提升了 20%', 'E|Music': '音乐', 'E|the universe': '宇宙', 'B|them': '它们', 'B|in your notebook': '笔记本里', 'C|watch English movies': '看英文电影', 'C|repeat': '跟读' };
const L = fs.readFileSync(D, 'utf8').split('\n'); let c = 0;
for (let i = 0; i < L.length; i++) {
  const m = L[i].match(/^\s*"([A-G]\|[^"]+)",$/); if (!m || !C[m[1]]) continue;
  for (let j = i + 1; j < i + 8; j++) { if (/^\s*\]/.test(L[j])) break; if (/^\s*"",$/.test(L[j])) { L[j] = L[j].replace('""', JSON.stringify(C[m[1]])); c++; break; } }
}
fs.writeFileSync(D, L.join('\n')); console.log('线索', c);
