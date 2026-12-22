// node q1.js <试卷> <大题> <题号> <输出图>：打开整题精讲，整题截图（电脑宽度）
const {chromium}=require('playwright');(async()=>{const [,,id,sec,num,out,wd]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:+wd||900,height:1200}});
await p.goto(`http://127.0.0.1:8123/index.html#/p/${id}/${sec}/${num}`);await p.waitForTimeout(3500);await p.evaluate(()=>{const t=document.querySelector('[data-toggle-all-ana]');if(t)t.click()});await p.waitForTimeout(2500);
const h=await p.evaluateHandle((n)=>[...document.querySelectorAll('[data-num],[id^=q-],.q-card,article')].find(e=>{const t=e.getAttribute('data-num');return t===n&&e.offsetHeight>200})||[...document.querySelectorAll('.question,.q-card,article,li')].find(e=>e.offsetHeight>200&&new RegExp('^\\s*'+n+'\\b').test(e.innerText)),num);
const e=h.asElement();if(!e){console.log('没找到');await p.screenshot({path:out})}else await e.screenshot({path:out});await b.close()})();
