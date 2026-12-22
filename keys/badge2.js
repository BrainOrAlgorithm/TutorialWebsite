// 所有标了色的卷子：编号 ①②③ 的小方块不能变形
const {chromium}=require('playwright');const fs=require('fs');const [,,part,parts]=process.argv;
const ids=fs.readdirSync('/home/user/tw-site/analysis').map(f=>f.replace('.js','')).filter((x,i)=>/keys/.test(fs.readFileSync('/home/user/tw-site/analysis/'+x+'.js','utf8'))&&i%+parts==+part);
(async()=>{const b=await chromium.launch();let bad=0,all=0;const p=await b.newPage({viewport:{width:390,height:900}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://127.0.0.1:8123/index.html');
for(const id of ids){await p.evaluate(async i=>{await window.QuanchengExamEngine.openPaper(i);document.querySelector('[data-toggle-all-ana]').click()},id);await p.waitForTimeout(700);
const r=await p.evaluate(()=>{const k=[...document.querySelectorAll('.kn')].filter(e=>e.offsetParent);return{n:k.length,bad:k.filter(e=>{const r=e.getBoundingClientRect();return r.width>30||r.height>30||r.width<8}).map(e=>e.closest('[data-qcard-key]')?.dataset.qcardKey+' '+e.parentElement.textContent.slice(0,20)).slice(0,4)}});all+=r.n;if(r.bad.length){bad++;console.log(id,r.bad.join(' | '))}}
console.log('part',part,'papers',ids.length,'badges',all,'bad papers',bad);await b.close()})()
