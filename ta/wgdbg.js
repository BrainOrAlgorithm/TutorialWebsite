const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1000}});const er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>{if(m.type()==='error')er.push(m.text())});await p.goto('http://127.0.0.1:8123/index.html');const id='jn-9-eng-b-licheng-ym1-2026';await p.evaluate(id=>window.QuanchengExamEngine.openPaper(id),id);await p.waitForTimeout(900);
await p.locator('[data-toggle-essay]').click();await p.waitForTimeout(1200);
console.log(await p.evaluate(()=>[document.getElementById('sec_sec-writing').innerHTML.length,!!document.querySelector('.writing-guide'),!!document.querySelector('.model-essay-card'),document.querySelectorAll('#sec_sec-writing .x-hand').length,(document.getElementById('sec_sec-writing').innerText.match(/评分标准[\s\S]{0,40}/)||[])[0]]),er);
const e=await p.$('.wg-notes >> nth=-1');if(e){await e.scrollIntoViewIfNeeded();await p.waitForTimeout(300);const y=await e.evaluate(x=>x.getBoundingClientRect().top+scrollY);await p.evaluate(y=>scrollTo(0,y-60),y);await p.waitForTimeout(400);await p.screenshot({path:__dirname+'/wg.png'})}
await b.close()})()
