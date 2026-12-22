import re
B='/home/user/tw-site/'
T=r'<\/?[a-zA-Z][\w-]*(?:\s+[\w:-]+(?:="[^"]*")?)*\s*\/?>'
n=0
for f in ['tools/build_pages.js','tools/check_analysis.js','tools/check_papers.js','tools/analysis_kit.js','paper-core.js','exam-engine.js','qc-en.js']:
    s=open(B+f,encoding='utf8').read(); k=s.count('<[^>]+>')
    if f=='exam-engine.js':
        # 只改处理原始题面的地方；处理已经转义好的 HTML 的不用改
        k=0
        a='.replace(/<[^>]+>/g, " ")\n      .replace(/_{2,}'
        assert s.count(a)==1; s=s.replace(a,'.replace(/'+T+'/g, " ")\n      .replace(/_{2,}'); k=1
    elif f=='qc-en.js':
        k=0
    else: s=s.replace('<[^>]+>',T)
    if k: open(B+f,'w',encoding='utf8').write(s)
    print(f,k); n+=k
