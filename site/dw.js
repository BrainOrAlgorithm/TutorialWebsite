const {chromium}=require('playwright');const O='/tmp/claude-0/s/505180673132/scratchpad/site/w5/';
(async()=>{const b=await chromium.launch();const c=await b.newContext({acceptDownloads:true,viewport:{width:1300,height:900}});const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://127.0.0.1:8123/index.html#/p/jn-9-zhongkao-phy-2025');await p.waitForSelector('.x-q');for(const x of (await p.$$('[data-choose-val="D"]')).slice(0,9))await x.click();await p.click('text=交卷批改');await p.click('.dlg .btn-primary');await p.waitForSelector('.x-report');
const get=async(f,n)=>{const [d]=await Promise.all([p.waitForEvent('download',{timeout:30000}),f()]);await d.saveAs(O+n+'.docx');console.log(d.suggestedFilename())};
await get(()=>p.evaluate(()=>QuanchengExamEngine.downloadPaperWord('jn-9-zhongkao-phy-2025','wrong')),'wrong');
await p.goto('http://127.0.0.1:8123/index.html#/wrong');await p.waitForTimeout(600);await get(()=>p.evaluate(()=>QuanchengExamEngine.downloadWrongBookWord()),'book');
await p.goto('http://127.0.0.1:8123/index.html#/p/jn-9-zhongkao-cn-2026');await p.waitForSelector('.x-q');await get(async()=>{await p.evaluate(()=>QuanchengExamEngine.openExportModal('jn-9-zhongkao-cn-2026'));await p.screenshot({path:O+'modal.png'});await p.click('[data-export-mode="blank"]')},'blank');await b.close()})()
