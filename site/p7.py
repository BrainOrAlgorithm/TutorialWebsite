R='/home/user/tw-site/'
def ed(f,rs):
    s=open(f,encoding='utf8').read()
    for a,b in rs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(f,'w',encoding='utf8').write(s)
ed(R+'qc-data.js',[("(p.sections || []).forEach((s) => (s.questions || []).forEach((q) => { if (a[q.num] && (s.translation || []).length) q.enx = a[q.num]; }));","(p.sections || []).forEach((s) => {\n      (s.questions || []).forEach((q) => { if (a[q.num] && (s.translation || []).length) q.enx = a[q.num]; });\n      (s.translation || []).forEach((t, i) => (t.words || []).forEach((w) => { const z = (a.zw || {})[`${s.id}|${i + 1}|${w.w}`]; if (z != null) w.zx = z; }));\n    });")])
ed(R+'exam-engine.js',[('zh: item.zh ? E.zhOf(w.zh, item.zh) : ""','zh: item.zh ? (w.zx != null ? w.zx : E.zhOf(w.zh, item.zh)) : ""')])
s=open('/tmp/claude-0/s/505180673132/scratchpad/site/cz2.js',encoding='utf8').read()
s=s.replace("vm.runInContext(fs.readFileSync(R+'paper-core.js','utf8'),w);","vm.runInContext(fs.readFileSync(R+'paper-core.js','utf8'),w);vm.runInContext(fs.readFileSync(R+'qc-en.js','utf8'),w);")
s+='''
const L=[];for(const s of p.sections)(s.translation||[]).forEach((t,i)=>(t.words||[]).forEach(x=>{if(t.zh&&!w.QCEn.zhOf(x.zh,t.zh))L.push(`${s.id}|${i+1}|${x.w}　释义：${x.zh}　译文：${t.zh}`)}));console.log('\\n\\n######## 没有自动对上的生词（写进 zw，共 '+L.length+' 个）\\n'+L.join('\\n'));
'''
open('/tmp/claude-0/s/505180673132/scratchpad/site/cz2.js','w',encoding='utf8').write(s)
