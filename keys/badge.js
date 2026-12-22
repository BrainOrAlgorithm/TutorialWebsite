const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:900}});
await p.goto('http://127.0.0.1:8123/index.html#/p/jn-9-cn-b-licheng-ym1-2026');await p.waitForSelector('.x-q');
await p.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(e=>/看解析|全部解析|展开解析/.test(e.textContent));x&&x.click()});await p.waitForTimeout(1500);
const r=await p.evaluate(()=>[...document.querySelectorAll('.x-q *')].filter(e=>/^[1-9]$/.test(e.textContent.trim())&&!e.children.length&&e.getBoundingClientRect().width>60).slice(0,5).map(e=>({h:e.outerHTML,par:e.parentElement.outerHTML.slice(0,300),gp:e.parentElement.parentElement.className,d:getComputedStyle(e).display,w:e.getBoundingClientRect().width})));
console.log(JSON.stringify(r,null,1));await b.close()})()
