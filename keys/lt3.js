const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1200}});
for(const id of ['jn-9-math-a-gaoxin-dec-2026','jn-9-math-b-shizhong-ym2-2026']){await p.goto('http://127.0.0.1:8123/index.html#/p/'+id);await p.waitForTimeout(3500);const btn=p.getByText('显示全部解析').first();if(await btn.count())await btn.click();await p.waitForTimeout(2500);
for(let y=0;y<60;y++){await p.mouse.wheel(0,900);await p.waitForTimeout(60)}await p.waitForTimeout(1500);
const r=await p.evaluate(()=>[...document.querySelectorAll('[class*=legend],[class*=lgd],figcaption')].map(e=>({c:e.className,t:(e.innerText||'').replace(/\s+/g,' ').slice(0,200),raw:/\$/.test(e.textContent)})).filter(x=>x.t));console.log(id,r.length,'含未排版的$：',r.filter(x=>x.raw).length);r.filter(x=>/2,−3|效力|图象高过|加粗的一段/.test(x.t)).slice(0,6).forEach(x=>console.log('  ',x.c,x.t));}
await b.close()})();
