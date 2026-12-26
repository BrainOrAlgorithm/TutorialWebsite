// 看图写句子、汉译英的讲解：核对格式，写进试卷。node tools/en/sit_merge.js <json> [dry]（写法见 tools/sit_guide.md）   json: { "<卷 id>": { "<大题 id>|<题号>": {…} } }
const fs=require('fs');const {load}=require('./lib.js');const J=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),dry=process.argv[3]==='dry';let bad=0;const tidy=(t)=>String(t).replace(/([A-Za-z][?!.])。(?=\s*$|\n)/g,'$1').replace(/([A-Za-z][?!.])。\s*/g,'$1 ');
const N=(t)=>String(t).replace(/[‘’ʼ]/g,"'").replace(/[^A-Za-z0-9']+/g,' ').trim().toLowerCase();
const JARGON=/三单|须|黄金|满分|切勿|务必|秒|锁定|特殊疑问句|语境|同义替换|句式升级|高级|此时此刻/;
for(const id of Object.keys(J)){const X=load(id);const Q={};for(const s of X.P.sections)for(const q of s.questions||[])Q[`${s.id}|${q.num||q.id}`]=q;const err=(k,m)=>{bad++;console.log('✗',id,k,m)},ask=(k,m)=>console.log('？',id,k,m);
for(const k of Object.keys(J[id])){const d=J[id][k],q=Q[k];
 for(const f of ['see','ask','e','k'])if(d[f])d[f]=tidy(d[f]);for(const p of d.parts||[])p[2]=tidy(p[2]);for(const p of d.also||[])if(p[1])p[1]=tidy(p[1]);if(!q){err(k,'没有这道题');continue}
 for(const f of ['en','zh','ask','k'])if(!String(d[f]||'').trim())err(k,`缺 ${f}`);if(!Array.isArray(d.parts)||!d.parts.length){err(k,'缺 parts');continue}
 const acc=[].concat(q.accept||[],String(q.answer).split('|')).map(N);const blank=/_{3,}/.test(q.stem);
 if(d.fill===undefined&&!acc.includes(N(d.en))&&N(d.en).split(' ').length>N(q.answer).split(' ').length)err(k,'填词的题要写 fill');
 if(d.fill!==undefined){if(!acc.includes(N(d.fill)))err(k,`fill “${d.fill}” 不在官方答案里：${q.answer}`);
  const bare=(t)=>N(String(t).replace(/^\s*第\s*\d+\s*空[:：]/,'').replace(/^\s*\(?\d{1,3}[.)]\s*/,'').replace(/[（(]\s*Picture \d\s*[)）]/gi,'').replace(/[（(][^（）()]*[)）](?=\s|[.,?!，。]|$)/g,(m,i,a)=>/_{3,}\s*$/.test(a.slice(0,i))||/[\u4e00-\u9fff]/.test(m)?'':m).replace(/\/[^\/\s]{1,24}\//g,'').replace(/_{3,}/g,' '+d.fill+' '));
  const letter=/^[A-G]$/.test(d.fill);if(blank||letter){if(N(d.en)!==bare(q.stem))err(k,`en 和题目填好以后不一样：“${d.en}” 应为 “${bare(q.stem)}”`)}else if(N(d.en)!==bare(q.stem)&&!N(d.en).split(' ').includes(N(d.fill)))ask(k,`en 里没有 “${d.fill}”，也和题目不一样`);
  if(blank&&!(d.parts||[]).some(p=>N(p[0])===N(d.fill)))err(k,`“${d.fill}” 要单独作 parts 的一块`);
  if(!(d.w||[]).length)err(k,'填词的题要写 w')}
 else if(!acc.includes(N(d.en)))err(k,`en “${d.en}” 不在官方答案里：${[...new Set(String(q.answer).split('|'))].join(' | ')}`);
 let at=0;for(const [f,z,why] of d.parts){const i=d.en.indexOf(f,at);if(i<0)err(k,`“${f}” 没有按顺序出现在 en 里`);else{const gap=d.en.slice(at,i);if(/[A-Za-z0-9]/.test(gap))err(k,`en 里漏讲了 “${gap.trim()}”`);at=i+f.length}if(z){const m=z.match(/^(.*)#(\d)$/),b=m?m[1]:z;if(d.zh.split(b).length-1<(m?+m[2]:1))err(k,`“${z}” 不在 zh 里`)}if(!String(why||'').trim())err(k,`“${f}” 没写为什么`)}
 if(/[A-Za-z0-9]/.test(d.en.slice(at)))err(k,`en 末尾漏讲了 “${d.en.slice(at)}”`);
 {const used=[];for(const [f,z] of d.parts)if(z){const m=z.match(/^(.*)#(\d)$/),b=m?m[1]:z;let i=-1;for(let n=0;n<(m?+m[2]:1);n++)i=d.zh.indexOf(b,i+1);if(used.some(([x,y])=>i<y&&i+b.length>x))err(k,`“${z}” 和别的块在 zh 里重叠`);used.push([i,i+b.length])}}
 for(const [x] of d.also||[])if(!acc.includes(N(x)))ask(k,`also “${x}” 不在试卷认可的答案里，会被判错`);
 const pic=q.visual||q.imageId;if(pic&&!d.see)err(k,'有图，缺 see');
 const all=[d.see,d.ask,d.e,d.k,...d.parts.map(x=>x[2]),...(d.also||[]).map(x=>x[1])].join('\n');const j=all.match(JARGON);if(j)ask(k,`有不好懂的词“${j[0]}”`);if(/——/.test(all))ask(k,'有破折号');
 for(const w of d.w||[])if(!w[0]||!w[2])err(k,'生词缺内容');
 for(const x of d.accept||[])if(!/[A-Za-z]/.test(x)||/[\u4e00-\u9fff]/.test(x))err(k,`accept “${x}” 不是英文句子`);
 {const zq=String(q.stem).match(/汉译英[:：]\s*(.+)/);if(zq&&zq[1].trim()!==d.zh.trim())ask(k,`zh 和题目里的中文不一样：${zq[1]}`)}
 {const has=q.stemZh||/[\u4e00-\u9fff]{4}/.test(String(q.stem).replace(/[（(][^）)]*[）)]/g,''));if(!has&&!d.stemZh)err(k,'题目没有中文，要补 stemZh');if(d.stemZh){const c=t=>String(t).split(/_{3,}/).length,n=t=>String(t).split('\n').length;if(c(d.stemZh)!==c(q.stem))err(k,'stemZh 的空格数和题目不一样');if(n(d.stemZh)!==n(String(q.stem)))err(k,'stemZh 的换行和题目不一样')}}
 if(!dry){const {stemZh,accept,...r}=d;q.sit=r;if(stemZh&&!q.stemZh)q.stemZh=stemZh;if(accept){const o=[].concat(q.accept||[],String(q.answer).split('|')).map(N);const add=accept.filter(x=>!o.includes(N(x)));if(add.length)q.accept=[].concat(q.accept||[],add)}}}
 const all=Object.keys(Q).filter(k=>Q[k].visual&&!J[id][k]&&!Q[k].options);
 if(!dry&&!bad){const at=X.src.search(/window\.(?:JINAN|EXAM)_PAPERS\.push\(/);fs.writeFileSync(X.f,X.src.slice(0,at)+'window.JINAN_PAPERS.push('+JSON.stringify(X.P,null,2)+');\n')}}
console.log(bad?`✗ 共 ${bad} 处，没有写入`:dry?'✓ 格式都对':'✓ 已写进试卷');
