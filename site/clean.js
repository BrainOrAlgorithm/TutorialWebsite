// node clean.js [write]
const fs=require("fs"),vm=require("vm"),R="/home/user/tw-site/";const W=process.argv[2]==="write";
const META=/解析|核对|核验|自检|自查|采分点|扣分点|得分点|教研室|双色|矢量|高清|超清|提交|点击|展开|草稿纸|分号|填入框|拆分为|拆解|便于|作图要点|作图步骤|参考作图|参考图|官方|赋分|认真作答|严谨作答|仔细分析|规范作答|规范完成|规范填写|规范的物理|规范作图|规范画|逐空|精准自测|^包含|综合填空|注意(?!事项)|逐项排查|结合.*作答|书写规范|答题区|系统|涵盖|^规范写出|规范物理术语|可参照上述|紧扣|请按题目括号|^运算过程|完成综合探究与计算|手写自评/;
function ins(t,s,p){const o=t;if(/分母数字被擦除缺失/.test(t))return "直接填写最简结果（第14题原卷扫描件缺了分母上的一个数字，解析里按不同情况给出结果）。";if(/^规范使用直尺、虚实线/.test(t))return "";if(p.subject==="英语")return t;
 if(p.subject==="语文"){ if(!s.passage&&/（第\d+题）|完成分析。$|完成情境应用题。$|多维度阐释/.test(t)&&/^(对照|结合|完成|再|规范)/.test(t))return "";
   return t}
 t=t.replace(/(?:济南|天桥区)?官方评分(?:标准|意见)：|评分意见：/g,"").replace(/综合填空|高频综合填空|规范填空/g,"填空").replace(/，请(?:准确|规范)[^。；]*/g,"").replace(/光学作图自测题/g,"光学作图题")
  .replace(/解答应写出必要的文字说明[^。；]*(?:（[^）]*）[^。；]*)*[。；]/g,"解答应写出必要的文字说明、主要公式和重要演算步骤，只写出最后答案的不能得分。").replace(/^（(全部选对[^）]*)）/,"$1");
 const parts=t.match(/(?:[（(][^（）()]*(?:[（(][^（）()]*[）)][^（）()]*)*[）)]|[^。！；!;（）()])+[。！；!;]?/g)||[];
 let r=parts.filter(x=>!META.test(x.replace(/[（(]注：[^）)]*[）)]/,""))).join("").trim();
 return r.replace(/；$/,"。").replace(/^[，。；！]+/,"")}
const title=(t)=>t.replace(/（原卷[^（）]*?第\s*\d+\s*[～~–-]\s*\d+\s*题，\s*/g,"（").replace(/（原卷非选择题部分，?/g,"（");
const out={i:new Map(),t:new Map(),s:[]};let files=0;
for(const f of fs.readdirSync(R+"papers").filter(f=>f.endsWith(".js"))){let src=fs.readFileSync(R+"papers/"+f,"utf8"),o=src;const c={window:{JINAN_PAPERS:[]},console};vm.createContext(c);try{vm.runInContext(src,c)}catch(e){continue}
 const rep=(key,a,b)=>{const A=JSON.stringify(a);const re1=[`${key}: ${A}`,`"${key}": ${A}`,`${key}:${A}`,`"${key}":${A}`].find(x=>src.includes(x));if(!re1){console.log("NOT FOUND",f,key,a.slice(0,50));return}src=src.split(re1).join(re1.replace(A,()=>JSON.stringify(b)))};
 for(const p of c.window.JINAN_PAPERS)for(const s of p.sections||[]){const a=String(s.instruction||"");if(a){const b=ins(a,s,p);if(a!==b){out.i.set(a,b);rep("instruction",a,b)}}
  const t=String(s.title||""),t2=title(t);if(t!==t2){out.t.set(t,t2);rep("title",t,t2)}}
 src=src.replace(/^[ \t]*"?placeholder"?: "(?:[^"\\]|\\.)*",?[ \t]*\r?\n/gm,"");
 if(src!==o){files++;const c2={window:{JINAN_PAPERS:[]},console};vm.createContext(c2);vm.runInContext(src,c2);const n=x=>x.window.JINAN_PAPERS.flatMap(p=>(p.sections||[]).flatMap(s=>(s.questions||[]).map(q=>{const y={...q};delete y.placeholder;return JSON.stringify(y)}))).join("\n");if(n(c)!==n(c2))console.log("QUESTIONS CHANGED",f);if(/placeholder/.test(src))console.log("left placeholder",f,src.match(/.{30}placeholder.{60}/)?.[0]);if(W)fs.writeFileSync(R+"papers/"+f,src)}}
if(process.argv[2]==="rest"){const S={};for(const f of fs.readdirSync(R+"papers").filter(f=>f.endsWith(".js"))){const c={window:{JINAN_PAPERS:[]},console};vm.createContext(c);try{vm.runInContext(fs.readFileSync(R+"papers/"+f,"utf8"),c)}catch(e){continue}for(const p of c.window.JINAN_PAPERS)if(!/语文|英语/.test(p.subject))for(const s of p.sections||[]){const b=ins(String(s.instruction||""),s,p);if(b)(S[b.replace(/\d+/g,"#")]??=[]).push(p.id+"/"+s.id)}}for(const [k,v] of Object.entries(S).sort((a,b)=>b[1].length-a[1].length))console.log(v.length,k,"←",v[0])}
console.log("files",files,"instructions",out.i.size,"titles",out.t.size);
for(const [a,b] of out.i)console.log("- "+a+"\n+ "+b);for(const [a,b] of [...out.t].slice(0,12))console.log("T- "+a+"\nT+ "+b);
