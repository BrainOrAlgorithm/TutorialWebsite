const fs=require('fs'),vm=require('vm');const go=process.argv[2]==='go';let n=0;const ids=[];
for(const f of fs.readdirSync('papers').filter(f=>f.endsWith('.js'))){const src=fs.readFileSync('papers/'+f,'utf8');const w={JINAN_PAPERS:[],EXAM_PAPERS:[]};w.window=w;vm.runInNewContext(src,w);const all=[...w.JINAN_PAPERS,...w.EXAM_PAPERS];if(all.length!==1||all[0].subject==='英语')continue;const P=all[0];let out=src,c=0;
for(const s of P.sections)for(const q of s.questions||[]){const o=q.options||[];const re=/^((?:[A-D][.．、]\s*)?)(?:见原卷图|实验图|电路图|图案|图)\s*([A-D])\s*(（.*）)?$/;const T=o.map(x=>typeof x==='object'?x.text:x);if(!T.length||!T.every(t=>re.test(t))||!T.some(t=>/（|见原卷|实验图|电路图/.test(t)))continue;
 for(const t of T){const m=t.match(re),v=m[1]+'图 '+m[2];const a=JSON.stringify(t),b=JSON.stringify(v);const k=out.split(a).length-1;if(k!==1)console.log('  次数',k,P.id,q.num||q.id,t);out=out.split(a).join(b);}c++;console.log(P.id,q.num||q.id,T.join(' ‖ ').slice(0,90));}
if(c){n+=c;ids.push(P.id);if(go)fs.writeFileSync('papers/'+f,out);}}
console.log(n,'题');console.log(ids.join(' '));
