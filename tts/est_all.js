const fs=require('fs'),path=require('path'),vm=require('vm');const {execFileSync}=require('child_process');
const ROOT='/home/user/tutorialwebsite';
const files=fs.readdirSync(ROOT+'/papers').filter(f=>f.endsWith('.js'));
let tot={papers:0,sent:0,sentChars:0,words:new Set()};const per=[];
for(const f of files){
  const ctx={window:{},console};vm.createContext(ctx);
  try{vm.runInContext(fs.readFileSync(path.join(ROOT,'papers',f),'utf8'),ctx);}catch(e){continue;}
  const lists=[ctx.window.JINAN_PAPERS,ctx.window.EXAM_PAPERS].filter(Boolean);
  for(const L of lists){for(const p of (Array.isArray(L)?L:Object.values(L))){ if(!p||!p.id) continue;
    if(!/eng|-en-|english/i.test(p.id+' '+(p.subject||'')+' '+(p.title||''))) continue;
    let out; try{out=JSON.parse(execFileSync('node',[__dirname+'/extract.js',p.id,path.join(ROOT,'papers',f)],{maxBuffer:1e8,stdio:['ignore','pipe','ignore']}).toString());}catch(e){continue;}
    // extract.js looks for papers/<id>.js; skip if mismatch
    tot.papers++; tot.sent+=out.sentences.length; const ch=out.sentences.reduce((a,s)=>a+s.en.length,0); tot.sentChars+=ch;
    out.words.forEach(w=>tot.words.add(w.w.toLowerCase().replace(/[^a-z0-9]+/g,'-')));
    per.push([p.id,out.sentences.length,ch,out.words.length]);
  }}
}
console.log(JSON.stringify({papers:tot.papers,sent:tot.sent,sentChars:tot.sentChars,uniqueWords:tot.words.size},null,0));
fs.writeFileSync(__dirname+'/est/per.json',JSON.stringify(per));
