const fs=require('fs'),vm=require('vm');const R='/home/user/tw-site/';
const core=(f)=>{const w={};w.window=w;w.document={};w.localStorage={getItem(){},setItem(){}};vm.createContext(w);vm.runInContext(fs.readFileSync(f,'utf8'),w);return w.QCCore;};
const A=core(__dirname+'/core.before.js'),B=core(R+'paper-core.js');let n=0,c=0;const ex=[],odd=[],seen=new Set();
const files=[...fs.readdirSync(R+'papers').map(f=>R+'papers/'+f),...fs.readdirSync(R+'data/en').map(f=>R+'data/en/'+f),...fs.readdirSync(R+'analysis').map(f=>R+'analysis/'+f)].filter(f=>f.endsWith('.js'));
for(const f of files){const w={JINAN_PAPERS:[],EXAM_PAPERS:[]};w.window=w;try{vm.runInNewContext(fs.readFileSync(f,'utf8'),w)}catch(e){console.log('ERR',f,e.message);continue}const sub=/math/.test(f)?'数学':/phy/.test(f)?'物理':/chem/.test(f)?'化学':'x';
const walk=(v,k)=>{if(typeof v==='string'){n++;if(!/["“”]/.test(v)||seen.has(v))return;seen.add(v);const a=A.typo(v,sub),b=B.typo(v,sub);if(a!==b){c++;ex.push([f.replace(R,''),k,a,b])}
 const m=b.match(/.{0,20}(?:[A-Za-z.!?,]“(?=\s|$)|(?:^|\s)”(?=[A-Za-z\u4e00-\u9fff])).{0,20}/);if(m)odd.push(f.replace(R,'')+' '+k+' '+m[0]);}
 else if(v&&typeof v==='object')for(const q in v)walk(v[q],q)};walk([w.JINAN_PAPERS,w.EXAM_PAPERS,w.QC_EN,w.QC_ANALYSIS,w.QC_SOLUTIONS,Object.keys(w).filter(k=>/QC/.test(k)).map(k=>w[k])],'');}
const D=(a,b)=>{let i=0;while(a[i]===b[i])i++;return a.slice(Math.max(0,i-25),i+15).replace(/\n/g,'⏎')+'  →  '+b.slice(Math.max(0,i-25),i+15).replace(/\n/g,'⏎')};
console.log('strings',n,'changed',c,'odd',odd.length);fs.writeFileSync(__dirname+'/qcmp.txt',ex.map(e=>e[0]+' '+e[1]+' | '+D(e[2],e[3])).join('\n')+'\n\nODD\n'+odd.join('\n'));
