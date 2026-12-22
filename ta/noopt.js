// 有选项的题，精讲里没有逐项理由的
const fs=require('fs'),vm=require('vm');for(const f of fs.readdirSync('papers')){if(!/math|phy|chem|chi|cn|his|bio|geo|pol/.test(f))continue;const w={JINAN_PAPERS:[]};w.window=w;vm.runInNewContext(fs.readFileSync('papers/'+f,'utf8'),w);
for(const P of w.JINAN_PAPERS){let A=null;const af='analysis/'+P.id+'.js';if(fs.existsSync(af)){const v={};v.window=v;vm.runInNewContext(fs.readFileSync(af,'utf8'),v);for(const o of Object.values(v))if(o&&typeof o==='object'&&o!==v){A=(o[P.id]||{}).q||A}}
for(const s of P.sections)for(const q of s.questions||[]){if(!(q.options||[]).length)continue;const x=A?(A[s.id+'|'+q.num]||A[q.num]):q.solution;if(x&&(!x.options||x.options.length!==q.options.length))console.log(P.id,q.num,(x.options||[]).length,q.options.length)}}}
