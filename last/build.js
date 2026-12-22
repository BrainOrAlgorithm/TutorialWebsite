// 用法 node build.js [write]：把 a.js、b.js 的大题和听力部分合成整卷；先检查，再写进 papers/
const fs=require('fs'),vm=require('vm');const D='/tmp/claude-0/s/505180673132/scratchpad/last/';const w={EXAM_PAPERS:[]};w.window=w;vm.runInNewContext(fs.readFileSync(D+'old.js','utf8'),w);const O=w.EXAM_PAPERS[0];
const flat=O.sections.flatMap(s=>s.questions);const L=O.sections[0];
const need=f=>{delete require.cache[D+f];return fs.existsSync(D+f)?require(D+f):[]};
const secs=[{id:'sec-listening',title:'第一部分 听力',subtitle:'共20小题，满分30分。录音没有收录，这一部分只给题目和答案。',type:'mcq',questions:L.questions.map(q=>({id:String(q.num),stem:q.text,options:q.options.map(o=>({key:o[0],text:o.slice(3)})),answer:q.answer,score:1.5}))},...need('a.js'),...need('b.js')];
const bad=[];const seen={};
for(const s of secs)for(const q of s.questions||[]){seen[q.id]=1;const o=flat.find(x=>String(x.num)===String(q.id));if(!o){bad.push('多出题 '+q.id);continue}
 if(o.type==='choice'){if(q.answer!==o.answer)bad.push(q.id+' 答案和原来不同');(o.options||[]).forEach((t,i)=>{const n=q.options&&q.options[i];if(!n||n.text!==t.slice(3)||n.key!==t[0])bad.push(q.id+' 选项和原来不同：'+t)})}
 else if(s.type!=='writing'&&String(q.answer).split('|')[0].trim()!==String(o.answer).split(' / ')[0].trim())bad.push(q.id+' 答案和原来不同：'+q.answer+' ≠ '+o.answer);
 if(s.id!=='sec-listening'&&s.type!=='gap75'&&!q.stemZh&&!(q.sit&&q.sit.stemZh))bad.push(q.id+' 缺 stemZh')}
for(const o of flat)if(!seen[o.num]&&o.num!==81)bad.push('缺第 '+o.num+' 题');
const plain=x=>String(x).replace(/\[\[\d+\|([^\]]*)\]\]/g,'$1').replace(/<[^>]+>|\*\*|&nbsp;/g,'').replace(/\s+/g,' ');
for(const s of secs){if(!s.translation||!s.passage||s.type==='writing')continue;const P=plain([].concat(s.passage).join(' ')).replace(/_{2,}\s*\d*\s*_*|\(\d+\)|_+/g,' ').replace(/[^a-z']+/gi,' ').toLowerCase().trim().split(' ');const T=plain(s.translation.map(t=>t.en).join(' ')).replace(/[^a-z']+/gi,' ').toLowerCase().trim().split(' ');const n=P.length,m=T.length;const miss=P.filter(x=>!T.includes(x));if(miss.length)bad.push(s.id+' 短文里有、逐句翻译里没有的词：'+[...new Set(miss)].slice(0,12).join(' '));s.translation.forEach((t,i)=>{if(!t.zh)bad.push(s.id+' 第'+(i+1)+'句没有译文');if(!t.words)bad.push(s.id+' 第'+(i+1)+'句缺 words')});console.log(s.id,'短文',n,'词，逐句',m,'词，',s.translation.length,'句')}
console.log(bad.length?'✗ '+bad.join('\n✗ '):'✓ 结构检查通过');
if(process.argv[2]==='write'&&!bad.length){const P={id:O.id,title:'2026年6月济南市槐荫区七年级下学期期末英语试题',shortTitle:'26.6槐荫七下期末英语',stage:'zhongkao',stageLabel:'济南中考 · 初中',grade:'七年级',term:'下册期末',subject:'英语',year:'2026',schoolYear:'2025-2026学年第二学期（2026.6）',district:'槐荫区',sourceOrg:'济南市槐荫区教研室',examDate:'2026年6月25日 · 七年级下学期期末',examType:'区期末统考',totalScore:150,duration:120,summary:'济南市槐荫区七年级下学期期末英语试题，题目、选项和答案都来自原卷。这套卷子收录时缺少短文原文，阅读、七选五、对话、完形和短文填空的短文是按题目和答案补写的，每一篇前面都有说明，和原卷文字不一样。听力没有录音，只给题目和答案。',sections:secs};
fs.writeFileSync('/home/user/tw-site/papers/'+O.id+'.js','// 2026年6月济南市槐荫区七年级下学期期末英语试题（题目、选项、答案来自原卷；短文按题目和答案补写，已在卷面注明）\nwindow.JINAN_PAPERS = window.JINAN_PAPERS || [];\nwindow.JINAN_PAPERS.push('+JSON.stringify(P,null,2)+');\n');console.log('已写')}
