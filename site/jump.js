// 实测：错题 → 原卷那道题 → 返回；单词 → 原文/原题 → 返回；生词按钮齐不齐
const {chromium}=require('playwright');const O='/tmp/claude-0/s/505180673132/scratchpad/site/w5/';const B='http://127.0.0.1:8123/index.html';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});p.on('pageerror',e=>console.log('ERR',e.message));
const at=(sel)=>p.evaluate((s)=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return Math.round(r.top)},sel);
for(const [id,n] of [['jn-9-zhongkao-phy-2026',1],['jn-9-zhongkao-2026',22]]){await p.goto(B+'#/p/'+id);await p.waitForSelector('.x-q');
 await p.evaluate(()=>{const S=QuanchengExamEngine.getCurrentPaper().sections;let k=0;document.querySelectorAll('.x-q').forEach(q=>{const o=[...q.querySelectorAll('[data-choose-val]')];if(o.length&&k<30){o[0].click();k++}})});await p.waitForTimeout(500);
 await p.evaluate(()=>{const c=[...document.querySelectorAll('button')].filter(x=>/核对本大题/.test(x.textContent));c.slice(0,3).forEach(x=>x.click())});await p.waitForTimeout(500);
 for(let i=0;i<4;i++){const ok=await p.$('.modal .btn-primary, dialog .btn-primary, .ui-dlg .btn-primary');if(ok){await ok.click();await p.waitForTimeout(300)}}}
await p.goto(B+'#/wrong');await p.waitForTimeout(600);console.log('错题本',await p.evaluate(()=>[...document.querySelectorAll('.frow')].map(x=>x.innerText.replace(/\s+/g,' ')).join(' / ')+' || '+[...document.querySelectorAll('.sec-h')].map(x=>x.innerText).join(',')));
await p.screenshot({path:O+'wb.png'});
const L=await p.$$('.wb-a a.x-link');console.log('错题',L.length);
if(L.length){const t=L[L.length-1];const href=await t.getAttribute('href');await t.scrollIntoViewIfNeeded();const y0=await p.evaluate(()=>scrollY);await t.click();await p.waitForSelector('.x-q');await p.waitForTimeout(1500);const num=decodeURIComponent(href.split('/').pop());
console.log('回原卷',href,await p.evaluate(n=>{const q=[...document.querySelectorAll('.x-q')].map(e=>({n:e.querySelector('.x-q-n,.x-num,b')?.textContent.trim(),t:Math.round(e.getBoundingClientRect().top)})).filter(x=>x.t>-50&&x.t<700);return JSON.stringify(q.slice(0,3))},num));
await p.click('#examBackBtn');await p.waitForTimeout(900);console.log('返回到',await p.evaluate(()=>location.hash+' 位置 '+scrollY),'原位置',y0)}
await p.goto(B+'#/p/jn-9-zhongkao-2026');await p.waitForSelector('.x-q');await p.evaluate(()=>{const c=[...document.querySelectorAll('.exam-section-card')].find(s=>/完形/.test(s.innerText.slice(0,60)));c.querySelectorAll('.x-q')[1].querySelector('.x-q-f .x-link').click()});await p.waitForTimeout(600);
const add=async(sel,i)=>{await p.evaluate(([s,k])=>document.querySelectorAll(s)[k].click(),[sel,i]);await p.waitForTimeout(250);const pk=await p.$('[data-vb-pick]');if(pk)await pk.click();await p.waitForTimeout(250)};
await add('.cz .vb-add',0);await add('.tr-words .vb-add',3);
await p.goto(B+'#/vocab');await p.waitForTimeout(500);await p.screenshot({path:O+'vb.png'});console.log('单词本',await p.evaluate(()=>[...document.querySelectorAll('.vb-card')].map(x=>x.innerText.replace(/\s+/g,' ').slice(0,170)).join('\n   ')));
for(let i=0;i<2;i++){const l=(await p.$$('.vb-card .vb-link'))[i];const tx=await l.innerText();await l.click();await p.waitForTimeout(2200);console.log(tx,'→',await p.evaluate(()=>location.hash+' '+[...document.querySelectorAll('.q-highlight-flash,.tr-hit,.is-flash')].map(x=>x.innerText.slice(0,60).replace(/\s+/g,' '))+' | 视口内：'+[...document.querySelectorAll('.tr-sent,.x-q')].filter(e=>{const r=e.getBoundingClientRect();return r.top>40&&r.top<400}).map(e=>e.innerText.slice(0,40).replace(/\s+/g,' ')).slice(0,2).join(' / ')));await p.click('#examBackBtn');await p.waitForTimeout(800);console.log('  返回',await p.evaluate(()=>location.hash))}
await b.close()})()
