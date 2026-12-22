const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:900,height:1000}});const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.route(/data\/index\.js/,async r=>{const q=await r.fetch();let x=await q.text();x+=';QC_INDEX.papers.find(p=>p.id==="jn-9-zhongkao-cn-2026").ana="t1";';await r.fulfill({response:q,body:x})});
await p.goto('http://127.0.0.1:8123/#/p/jn-9-zhongkao-cn-2026');await p.waitForSelector('.x-q');await p.waitForTimeout(1200);
await p.evaluate(()=>document.querySelector('[data-toggle-all-ana]').click());await p.waitForTimeout(800);
await p.evaluate(()=>document.querySelectorAll('.x-tool').forEach(e=>{if(/逐句翻译/.test(e.textContent))e.click()}));await p.waitForTimeout(800);
const h=await p.evaluate(()=>{const e=document.querySelector('#examWorkspace');e.style.position='static';e.style.height='auto';e.style.overflow='visible';document.body.style.overflow='visible';document.documentElement.style.overflow='visible';
const t=document.querySelector('#examWorkspace').innerText;console.log(1);return {h:document.documentElement.scrollHeight,star:(t.match(/.{10}\*\*.{10}/g)||[])}});console.log(JSON.stringify(h));
await p.setViewportSize({width:900,height:h.h});await p.waitForTimeout(500);const o=process.argv[2];const n=Math.ceil(h.h/1900);for(let i=0;i<n;i++)await p.screenshot({path:`${o}_${i}.png`,clip:{x:0,y:i*1900,width:900,height:Math.min(1900,h.h-i*1900)}});console.log(n);await b.close()})()
