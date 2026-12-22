const fs=require('fs'),path=require('path');const {execFileSync}=require('child_process');
const ROOT='/home/user/tutorialwebsite';const per=JSON.parse(fs.readFileSync(__dirname+'/est/per.json'));
const files=fs.readdirSync(ROOT+'/papers');const all=new Map();let n=0;
for(const [id] of per){ let f=files.find(x=>x===id+'.js')||files.find(x=>x===id.replace(/^(jn-\d+)-en-/,'$1-')+'.js');
  const o=JSON.parse(execFileSync('node',[__dirname+'/extract.js',id,path.join(ROOT,'papers',f)],{maxBuffer:1e8}).toString());
  o.sentences.forEach(s=>{n++;const k=s.en.toLowerCase().replace(/\s+/g,' ');all.set(k,(all.get(k)||0)+1);});}
let ch=0;for(const k of all.keys())ch+=k.length;
console.log('total',n,'unique',all.size,'uniqueChars',ch);
