const fs=require("fs"),vm=require("vm"),R="/home/user/tw-site/";
for(const f of fs.readdirSync(R+"papers").filter(f=>f.endsWith(".js"))){const c={window:{JINAN_PAPERS:[]},console};vm.createContext(c);try{vm.runInContext(fs.readFileSync(R+"papers/"+f,"utf8"),c)}catch(e){}
for(const p of c.window.JINAN_PAPERS){if(p.subject==="英语")continue;for(const s of p.sections||[])for(const q of s.questions||[]){for(const fld of ["stem","placeholder","hint","tip"]){const st=String(q[fld]||"");
 const re=/[（(【\[][^（）()【】\n]*(?:(?:填|写|输入|格式|带单位|单位|形式|标号|字母|答|例|选)[^（）()【】\n]*(?:如|例|格式)|^如|[（(]如)[^（）【】\n]*[）)】\]]/g;let m;while((m=re.exec(st)))console.log([p.id,q.num,fld,m[0].slice(0,140),"⇒ "+[].concat(q.answer||[]).join("|").slice(0,70)].join(" ¦ "))}
 for(const k of Object.keys(q))if(!["stem","answer","analysis","options","num","id","type","score","points","images","image","figure","svg"].includes(k))(global.K??={})[k]=(K[k]||0)+1}}}
console.log("FIELDS",JSON.stringify(global.K))
