const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const fs=require('fs');const ids=fs.readdirSync('/home/user/tw-site/papers').map(f=>f.replace('.js',''));
for(const [n,o] of [['pc',{viewport:{width:1366,height:850}}],['phone',devices['iPhone 13']]]){const c=await b.newContext(o),p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>m.type()==='error'&&er.push(m.text()));p.on('response',r=>r.status()>=400&&er.push(r.status()+' '+r.url()));
await p.goto('http://127.0.0.1:8123/');await p.waitForTimeout(1500);await p.screenshot({path:`sm_${n}_home.png`});
for(const id of ['jn-9-zhongkao-2026','jn-9-eng-b-gaoxin-mock2-2026']){await p.goto('http://127.0.0.1:8123/?'+id+'#/p/'+id);await p.waitForTimeout(1500);await p.screenshot({path:`sm_${n}_${id}.png`})}
const w=await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);console.log(n,'errors',er.slice(0,5),w);await c.close()}await b.close()})()
