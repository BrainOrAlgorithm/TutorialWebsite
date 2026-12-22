const fs=require('fs'),vm=require('vm'),D='/home/user/tw-site/data/vis/';const w={};w.window=w;w.document={createElement:()=>({style:{}}),head:{append(){}}};w.QCData={vis:(a,b)=>add(a,b),addVis:(a,b)=>add(a,b)};vm.createContext(w);let k={};const ex=[];
for(const f of fs.readdirSync(D)){try{vm.runInContext(fs.readFileSync(D+f,'utf8'),w)}catch(e){console.log(f,e.message)}}
const I=w.JINAN_ILLUSTRATIONS||{};for(const id in I){const h=String(I[id]).trim(),c=(h.match(/<(svg|img)\b/g)||[]).length,t=(h.match(/^<(\w+)/)||[])[1]+' n='+Math.min(c,3)+(h.includes('<image')?' image':'')+(/<foreignObject/i.test(h)?' FO':'');k[t]=(k[t]||0)+1;if(c!==1)ex.push(id+' '+h.length+' '+c)}
console.log(k,ex.length);console.log(ex.slice(0,40).join('\n'))
