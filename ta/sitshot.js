const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:1500}});await p.goto('http://127.0.0.1:8123/index.html');const id=process.argv[2];await p.evaluate(id=>window.QuanchengExamEngine.openPaper(id),id);await p.waitForTimeout(900);
await p.evaluate(()=>document.querySelector('[data-toggle-all-ana]').click());await p.waitForTimeout(900);
const e=await p.$('#sec_'+process.argv[3]);await e.scrollIntoViewIfNeeded();await p.waitForTimeout(500);const y=await e.evaluate(x=>x.getBoundingClientRect().top+scrollY);await p.evaluate(y=>scrollTo(0,y-60),y);await p.waitForTimeout(700);await p.screenshot({path:__dirname+'/sit.png'});await b.close()})()
