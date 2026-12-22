const {chromium,devices}=require('playwright');const O='/tmp/claude-0/s/505180673132/scratchpad/site/';
(async()=>{const b=await chromium.launch();const errs=[];
const run=async(tag,opt,steps)=>{const c=await b.newContext(opt);c.setDefaultTimeout(6000);const p=await c.newPage();p.on('pageerror',e=>errs.push(tag+': '+e.message+' '+(e.stack||'').split('\n')[1]));p.on('console',m=>{if(m.type()==='error')errs.push(tag+' console: '+m.text())});p.on('requestfailed',r=>errs.push(tag+' fail '+r.url()));await steps(p).catch(e=>errs.push(tag+' STEP '+e.message.split('\n')[0]));await c.close()};
const U='http://127.0.0.1:8123/index.html';
await run('pc',{viewport:{width:1440,height:900}},async p=>{
 await p.goto(U);await p.waitForSelector('.prow');await p.waitForTimeout(500);await p.screenshot({path:O+'a_home.png'});
 for(const [id,n] of [['jn-9-math-shizhong-ym1-2026','math'],['jn-7-eng-b-huaiyin-mid-2026','eng']]){await p.goto(U+'#/p/'+id);await p.waitForSelector('.x-q');await p.waitForTimeout(900);await p.screenshot({path:O+'a_'+n+'.png'});}
});
await run('m',{...devices['iPhone 13']},async p=>{await p.goto(U);await p.waitForSelector('.prow');await p.waitForTimeout(500);await p.screenshot({path:O+'m_home.png'});await p.goto(U+'#/p/jn-7-eng-b-huaiyin-mid-2026');await p.waitForSelector('.x-q');await p.waitForTimeout(900);await p.screenshot({path:O+'m_eng.png'});});
await b.close();console.log(errs.length?errs.slice(0,15).join('\n'):'no errors');})();
