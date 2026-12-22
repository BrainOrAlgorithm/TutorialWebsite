// every sentence with "read" + its Chinese (searched in the paper data next to the sentence)
const fs=require('fs'),D='/tmp/claude-0/s/505180673132/scratchpad/gh/rd/tokens.json',R='/home/user/tw-site/';const T=JSON.parse(fs.readFileSync(D));
const files=[];for(const d of ['papers','data/en'])for(const f of fs.readdirSync(R+d))if(/\.js$/.test(f))files.push(R+d+'/'+f);const all=files.map(f=>fs.readFileSync(f,'utf8')).join('\n');
const norm=s=>s.replace(/["“”\\]/g,'');
for(const [l,t] of T){const i=t.findIndex(x=>(x[0]||'').toLowerCase()==='read');if(i<0)continue;const base=!/ɛ/.test(t[i][1]);
 const core=l.replace(/^[^A-Za-z]+/,'').split(/["“”]/)[0].slice(0,60).replace(/ blank.*/,'');let k=-1,zh='';while((k=all.indexOf(core,k+1))>=0){const seg=all.slice(k+core.length,k+900);const m=seg.match(/"zh"\s*:\s*"([^"]{2,200})/)||seg.match(/"([^"]*[\u4e00-\u9fff][^"]*)"/);if(m){zh=m[1];if(/读|看|阅/.test(zh))break}}
 const past=/[读看念]了|[读看念]过|[读看]完|[读看]{[^}]*}了|曾|昨|上周/.test(zh);
 if(past===base)console.log(base?'BASE':'PAST','|',l.slice(0,150),'|',zh.slice(0,110))}
