import re
B='/home/user/tw-site/'
def ed(p,L):
    s=open(B+p,encoding='utf8').read()
    for a,b in L:
        assert s.count(a)==1,(p,s.count(a),a[:80]); s=s.replace(a,b)
    open(B+p,'w',encoding='utf8').write(s)
ed('exam-engine.js',[('''    const opts = list(s.options).map((o) => `<li class="${o.correct ? "ok" : "bad"}">''','''    const picks = String(s.answer || "").match(/^\\s*[A-H](?:\\s*[、,，]?\\s*[A-H])*(?![A-Za-z])/); // 要选的那一项旁边写“选它”：✓✗ 只说这一项讲得对不对
    const opts = list(s.options).map((o) => `<li class="${o.correct ? "ok" : "bad"}">'''),
 ('''"错误"}</span></i><div>${T(o.reason)}</div></li>`''','''"错误"}</span></i><div>${picks && picks[0].includes(o.key) ? '<span class="ms-pick">选它</span>' : ""}${T(o.reason)}</div></li>`''')])
ed('qc-docx.js',[('''all(".ms-crux").forEach((x) => { x.textContent = "　【关键一步】"; });''','''all(".ms-crux").forEach((x) => { x.textContent = "　【关键一步】"; }); all(".ms-pick").forEach((x) => { x.textContent = "【选它】"; });'''),
 ('''"alt-ans-note": {''','''"ms-pick": { b: 1, c: "15803D" }, "alt-ans-note": {''')])
s=open(B+'site.css',encoding='utf8').read(); s+='''/* 逐项看：要选的那一项 */
.ms-pick { display: inline-block; margin-right: 7px; padding: 3px 7px; border-radius: 5px; background: var(--ok); color: var(--card); font: 600 12px/1.2 var(--ui); vertical-align: .12em; }
'''; open(B+'site.css','w',encoding='utf8').write(s)
ed('tools/check_analysis.js',[('''        if (x.options.length !== q.options.length)''','''        const no = /(?:不正确|不恰当|错误|有误|不符合|不属于|不相符|不合理|不准确|不能[^，。；]{0,24}|不当)(?:的|的一项|的一组)?(?:是|有|为)?[（(\\s　]*[)）]?\\s*[。.]?\\s*$/.test(strip(String(q.stem)).replace(/[*_]/g, "")); // 选“不正确”的题：答案项写 ✗，说得对的几项写 ✓
        if (no && norm(q.answer) === pick(true)) e.push(`${q.num} ✓✗ 标反了：✓ 表示这一项说得对，本题要选的是说错的那一项`);
        if (x.options.length !== q.options.length)''')])
R='`correct` 只说这一项本身对不对：说得对（成立、做得到）写 `true`，说错了写 `false`。选“不正确”“错误”“不能……”的题，答案项是 `false`，其余是 `true`；要选哪一项，页面会自动标“选它”，理由里不用再写“符合题意”“不选”。'
for p in ['math','cn','phy']:
    f='tools/analysis_guide_%s.md'%p; s=open(B+f,encoding='utf8').read()
    i={'math':'`options` 选择题每项都写 `{key, correct, reason}`；','cn':'`options` 每个选项都写；','phy':'`options` 每个选项都写；'}[p]
    assert s.count(i)==1,(p,s.count(i)); s=s.replace(i,i+R); open(B+f,'w',encoding='utf8').write(s)
