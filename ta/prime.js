// 公式里的 ′（特殊撇号）有多少处
const fs=require('fs');let n=0;const F={};for(const d of ['analysis','papers','data/en']){for(const f of fs.readdirSync(d)){if(!f.endsWith('.js'))continue;const t=fs.readFileSync(d+'/'+f,'utf8');let c=0;for(const m of t.matchAll(/\$([^$\n]+)\$/g))if(/[′″]/.test(m[1]))c++;if(c){F[d+'/'+f]=c;n+=c}}}
console.log(n,Object.keys(F).length,Object.entries(F).slice(0,12));
