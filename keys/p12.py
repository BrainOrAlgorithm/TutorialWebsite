import re
B='/home/user/tw-site/'
def ed(p,L):
    s=open(B+p,encoding='utf8').read()
    for a,b in L:
        assert s.count(a)==1,(p,s.count(a),a); s=s.replace(a,b)
    open(B+p,'w',encoding='utf8').write(s)
ed('tools/check_analysis.js',[('不相符|不合理|不准确|不能/.test','不相符|不合理|不准确|不能|不可能|不适合/.test'),
 ('不能[^，。；]{0,24}|不当)','不能[^，。；]{0,24}|不可能[^，。；]{0,24}|不适合[^，。；]{0,30}|不当)'),
 ('.replace(/\\\\%/g, "*0.0','.replace(/(\\d+(?:\\.\\d+)?)\\\\%/g, "($1*0.01)").replace(/\\\\%/g, "*0.0')])
p=B+'analysis/jn-9-phy-b-tianqiao-ym1-2026.js'; s=open(p,encoding='utf8').read()
i=s.index('"5": { answer: "B"'); j=s.index('"6":',i); q=s[i:j]
q=q.replace('correct: false','correct: @').replace('correct: true','correct: false').replace('correct: @','correct: true')
q=q.replace('这种像能出现，不是“不可能出现”的像。','这种像能出现，所以不选。').replace('所以正立、缩小的像不可能出现。','所以正立、缩小的像不可能出现，选它。')
s=s[:i]+q+s[j:]; open(p,'w',encoding='utf8').write(s); print(q[-900:])
# 历下一模数学第 4 题：图 D 是五叶风车
p=B+'papers/jn-9-math-lixia-ym1-2026.js'; s=open(p,encoding='utf8').read()
assert s.count('图D（六叶风车）')==1; s=s.replace('图D（六叶风车）','图D（五叶风车）')
s,n=re.subn(r'\n\s*"stemIssue": "选项 D 的文字写作“六叶风车”[^"]*",','',s); assert n==1
a='A、D 绕中心旋转 180° 能重合，只是中心对称图形，不是轴对称图形；'; assert s.count(a)==1
s=s.replace(a,'A 绕中心旋转 180° 能重合，只是中心对称图形；D（五叶风车）既不是轴对称图形也不是中心对称图形；'); open(p,'w',encoding='utf8').write(s)
# 高新二模数学第 7 题：平均数符号
p=B+'papers/jn-9-math-b-gaoxin-ym2-2026.js'; s=open(p,encoding='utf8').read()
a='[(7 - x)² + (6 - x)² + (5 - x)² + (6 - x)²]'; assert s.count(a)==1; s=s.replace(a,'[(7 - x̄)² + (6 - x̄)² + (5 - x̄)² + (6 - x̄)²]')
s,n=re.subn(r'\n\s*"stemIssue": "算式中的“\$x\$”在原卷中是[^"]*",','',s); assert n==1; open(p,'w',encoding='utf8').write(s)
ed('exam-engine.js',[('(/(?:选|项|答案|答)[：:\\s]*$/.test(before)','(/(?:选|项|答案|答|图)[：:\\s]*$/.test(before)')])
ed('site.css',[('.x-ana mark.ke { padding: 0 1px 2px;','.kx:has(.mfrac), .kx:has(.fr) { display: inline-block; max-width: 100%; } .x-ana mark.ke { padding: 0 1px 2px;')])
s=open(B+'index.html',encoding='utf8').read(); s=s.replace('site.css?v=16','site.css?v=17').replace('exam-engine.js?v=111','exam-engine.js?v=112'); open(B+'index.html','w',encoding='utf8').write(s)
