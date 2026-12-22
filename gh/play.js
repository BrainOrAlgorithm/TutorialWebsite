const {chromium}=require('playwright'),fs=require('fs');const A='/tmp/claude-0/s/505180673132/scratchpad/gh/t1a/audio/';
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const w=fs.readdirSync(A+'w').map(f=>f.slice(0,-5)),s=fs.readdirSync(A+'s/t1').map(f=>f.slice(0,-5));
for(const old of [false,true]){const p=await b.newPage();const er=[],req=[];p.on('pageerror',e=>er.push(e.message));p.on('request',r=>{if(/decoder|\.opus/.test(r.url()))req.push(r.url().split('/').pop())});
if(old)await p.addInitScript(()=>{const o=HTMLMediaElement.prototype.canPlayType;HTMLMediaElement.prototype.canPlayType=function(t){return /opus/.test(t)?'':o.call(this,t)}});
await p.route('**/audio/manifest.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.QC_AUDIO='+JSON.stringify({x:'opus',w:w.join(' '),s:{t1:s.join(' ')}})}));
await p.route('**/*.opus',r=>r.fulfill({contentType:'audio/ogg',body:fs.readFileSync(A+decodeURIComponent(r.request().url().split('/audio/')[1]))}));
await p.goto('http://127.0.0.1:8123/index.html');await p.waitForTimeout(1200);
const R=await p.evaluate(async([w,s])=>{const Q=window.QCAudio,out=[];let fb=0;if(window.speechSynthesis)window.speechSynthesis.speak=()=>{fb++};const P=HTMLMediaElement.prototype,op=P.play;P.play=function(){if(!/^data:/.test(this.src))this.addEventListener('ended',()=>out.push([this.src.slice(0,5),+this.duration.toFixed(2)]),{once:true});return op.call(this)};
const wait=(ms)=>new Promise(r=>setTimeout(r,ms));for(const x of w.slice(0,3)){Q.playWord(x.replace(/-/g,' '),'',null);await wait(1800)}
const t=["Many wild flowers grew near the old house.","We solved the problem together after class."];let stop=0,idx=[];Q.playSequence(t.map(x=>({url:Q.sentenceUrl(x,'t1'),text:x})),{onIndex:i=>idx.push(i),onStop:()=>stop++});await wait(9000);return{out,fb,stop,idx,u:Q.sentenceUrl(t[0],'t1')}},[w,s]);
console.log(old?'旧苹果（转码后播放）':'普通浏览器',JSON.stringify(R),'请求',req.length,req.slice(0,3),'错误',er)}await b.close()})()
