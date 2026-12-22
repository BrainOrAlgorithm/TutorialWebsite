const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:900}});
for(const id of process.argv.slice(2)){await p.goto('http://127.0.0.1:8123/index.html#/p/'+id);await p.waitForSelector('[data-toggle-all-ana]',{timeout:20000}).catch(()=>{});await p.evaluate(()=>{const x=document.querySelector('[data-toggle-all-ana]');x&&x.click()});await p.waitForTimeout(2500);
const t=await p.evaluate(()=>document.body.innerText);console.log(id,t.length,(t.match(/.{0,18}(铁律|秒出|秒定|一秒|口诀|必杀|秒杀).{0,18}/g)||[]).slice(0,8))}
await b.close()})()
