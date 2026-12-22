const fs=require('fs'),vm=require('vm');const [,,f,mode]=process.argv;
const ctx={window:{},console};ctx.window.window=ctx.window;vm.createContext(ctx);
const src=fs.readFileSync(f,'utf8');vm.runInContext(src,ctx);
const w=ctx.window;let out=[];const seen=new Set();
(function walk(o,p){if(!o||typeof o!=='object'||seen.has(o))return;seen.add(o);if(o.modelEssay){out.push([p,o]);}for(const k in o)walk(o[k],p+'.'+k)})(w,'w');
for(const [p,o] of out){console.log('==',p,o.id);const {modelEssay,translation,writingGuide,...rest}=o;
if(mode==='rest')console.log(JSON.stringify(rest).slice(0,2500));
console.log(modelEssay);console.log(JSON.stringify(translation));console.log(JSON.stringify(writingGuide))}
