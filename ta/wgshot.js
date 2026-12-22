const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('http://127.0.0.1:8123/index.html');
for(const id of ['jn-9-eng-b-licheng-ym1-2026','jn-9-zhongkao-eng-2025']){await p.evaluate(id=>window.QuanchengExamEngine.openPaper(id),id);await p.waitForTimeout(700);await p.evaluate(()=>[...document.querySelectorAll('[data-toggle-essay]')].forEach(x=>x.click()));await p.waitForTimeout(900);
const t=await p.evaluate(()=>{const s=document.querySelector('.writing-guide').closest('section[id^="sec_"],article[id^="sec_"],[id^="sec_"]');return {sec:s&&s.id,hand:s?s.querySelectorAll('.x-hand').length:-1,score:(document.querySelector('.writing-guide').innerText.match(/评分标准[\s\S]{0,60}/)||[''])[0]}});console.log(id,JSON.stringify(t));
if(id.includes('licheng')){const e=await p.$('.writing-guide');await e.scrollIntoViewIfNeeded();const bx=await e.boundingBox();await p.screenshot({path:__dirname+'/wg.png',clip:{x:bx.x,y:Math.max(0,bx.y),width:bx.width,height:900}})}}
console.log('错误',errs.length,errs[0]||'');await b.close()})()
