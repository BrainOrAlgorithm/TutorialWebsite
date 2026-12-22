// 所有选择题题干末尾带否定意思的说法，看检查工具认不认
const fs=require('fs'),vm=require('vm'),R='/home/user/tw-site/';const src=fs.readFileSync(R+'tools/check_analysis.js','utf8');
const neg=eval(src.match(/const neg = (\/.*?\/)\.test/)[1]),no=eval(src.match(/const no = (\/.*\/)\.test\(strip/)[1]);const cnt={};
for(const f of fs.readdirSync(R+'papers')){const w={document:{},localStorage:{getItem(){}}};w.window=w;vm.createContext(w);try{vm.runInContext(fs.readFileSync(R+'papers/'+f,'utf8'),w)}catch{continue}
for(const p of w.JINAN_PAPERS||[])if(/数学|物理|化学|语文|历史|生物|地理/.test(p.subject||''))for(const s of p.sections||[])for(const q of s.questions||[]){if(!(q.options||[]).length)continue;const t=String(q.stem||'').replace(/<\/?[a-z][^>]*>/g,'').replace(/\*|\s/g,'');const e=t.slice(-26);if(/[不无非错误没未]/.test(e)&&!no.test(t))(cnt[p.subject]=cnt[p.subject]||[]).push((neg.test(t)?'n ':'- ')+e+' ‖'+p.id+' '+q.num)}}
for(const k in cnt){console.log('##',k,cnt[k].length);console.log(cnt[k].join('\n'))}
