const fs=require('fs'),vm=require('vm');const B='/tmp/claude-0/s/505180673132/scratchpad/draw/';
const seen=new Set(fs.readFileSync(B+'list.txt','utf8').split('\n').map(l=>l.split('\t')[3]));const L=[];
for(const f of fs.readdirSync('data/vis')){const id=f.replace('.js','');if(!/en|mokao|sit|jn-[789]-(lixia|shizhong|huaiyin|licheng|tianqiao|gaoxin|zhangqiu|yuying|jiaxuan|homework)/.test(id)||/math|phy|chem|his|-cn|chi/.test(id))continue;const V={};const w={QCData:{vis(o){Object.assign(V,o)}}};w.window=w;vm.runInNewContext(fs.readFileSync('data/vis/'+f,'utf8'),w);
for(const k in V)for(const m of String(V[k]).matchAll(/src="([^"?]+)[^>]*?alt="([^"]*)/g)){if(seen.has(m[1]))continue;seen.add(m[1]);L.push([1001+L.length,id,k,m[1],m[2].slice(0,60)])}}
fs.writeFileSync(B+'rest.txt',L.map(x=>x.join('\t')).join('\n')+'\n');console.log(L.length)
