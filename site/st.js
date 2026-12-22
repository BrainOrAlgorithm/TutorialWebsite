const fs=require('fs'),vm=require('vm'),R='/home/user/tw-site/';const w={};w.window=w;w.document={};w.localStorage={getItem(){},setItem(){}};vm.createContext(w);vm.runInContext(fs.readFileSync(R+'paper-core.js','utf8'),w);const G=w.QCCore.getShortSectionTitle;let n=0,b=[];
for(const f of fs.readdirSync(R+'papers')){try{vm.runInContext(fs.readFileSync(R+'papers/'+f,'utf8'),w)}catch(e){}}
for(const p of [...(w.JINAN_PAPERS||[]),...(w.EXAM_PAPERS||[])])for(const s of p.sections||[]){const t=G(s.title);n++;const bal=[['【','】'],['《','》'],['“','”'],['（','）']].some(([a,c])=>t.split(a).length!==t.split(c).length);if(bal||/^[，。、；：）】》·\d]|[、，·（【《]$/.test(t)||t.length<2&&!/^[A-Z]$/.test(t))b.push(p.id+' | '+s.title+' → '+t)}
console.log(n,b.length);console.log(b.slice(0,20).join('\n'))
