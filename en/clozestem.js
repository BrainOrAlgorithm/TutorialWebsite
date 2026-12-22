// 完形题干只有题号的，换成整句：node clozestem.js <id…>（要先有译文和精讲 data/en）。同一句里别的空写成 (52)______，不泄露答案
const fs=require('fs'),vm=require('vm');const R='/home/user/tw-site/';const dry=process.argv[2]==='dry',ids=process.argv.slice(dry?3:2);
for(const id of ids){const f=R+'papers/'+id+'.js',src=fs.readFileSync(f,'utf8');const w={JINAN_PAPERS:[]};w.window=w;vm.runInNewContext(src,w);const P=w.JINAN_PAPERS[0];const D=R+'data/en/'+id+'.js';if(!fs.existsSync(D)){console.log(id,'还没有精讲');continue;}vm.runInNewContext(fs.readFileSync(D,'utf8'),w);const A=w.QC_EN[id];let n=0;const no=[];
  for(const s of P.sections){if(!(/cloze/.test(s.type+s.id)||/完形/.test(s.title))||!s.translation)continue;for(const q of s.questions||[]){const k=String(q.num||q.id);if(!dry&&!/^\d+\.?$/.test(String(q.stem||'').trim()))continue;const t=s.translation.find((t)=>t.en.includes(`[[${k}|`));if(!t){no.push(k);continue;}
      const gaps=[...t.en.matchAll(/\[\[(\d+)\|[^\]]*\]\]/g)].map((m)=>m[1]);const en=t.en.replace(/\[\[(\d+)\|[^\]]*\]\]/g,(m,g)=>g===k?'______':`(${g})______`);
      let z=t.zh;const cut=[];for(const g of gaps){const v=(A[g]||{}).z;if(!v){if(g===k)no.push(k+'(z空)');continue;}const m=v.match(/^(.*)#(\d)$/),b=m?m[1]:v;let i=-1;for(let j=0;j<(m?+m[2]:1);j++)i=z.indexOf(b,i+1);if(i<0){no.push(k+'('+g+'对不上)');continue;}cut.push([i,i+b.length,g]);}
      cut.sort((a,b)=>b[0]-a[0]).forEach(([a,b,g])=>{z=z.slice(0,a)+(g===k?'______':`(${g})______`)+z.slice(b);});
      if(dry){console.log(q.stem,'\n   ',en,'\n   ',z);continue;}q.stem=`第 ${k} 空：${en}`;q.stemZh=`第 ${k} 空：${z}`;n++;}}
  if(!dry&&n){fs.writeFileSync(f,src.slice(0,src.indexOf('window.JINAN_PAPERS.push('))+'window.JINAN_PAPERS.push('+JSON.stringify(P,null,2)+');\n');}console.log(id,'补了',n,'题',no.join(' '));}
