import re
D='/home/user/tw-site/'
def rep(f,prs):
    s=open(D+f,encoding='utf8').read()
    for a,b in prs:
        assert s.count(a)==1,(f,a[:40],s.count(a)); s=s.replace(a,b)
    open(D+f,'w',encoding='utf8').write(s)
rep('papers/jn-7-eng-b-huaiyin-fin-2026.js',[
 ("这一篇是按卷面露出的句子、答案和网上能查到的同一篇短文整理的，多余的 A 项是补写的。","这一篇是按卷面露出的句子和答案整理的，有些句子和原卷可能不一样，多余的 A 项是补写的。"),
 ("这一篇是按题目、答案和 China Daily 2025 年 5 月 16 日的报道补写的，","这一篇是按题目和答案补写的，")])
rep('papers/jn-8-eng-b-licheng-fin-2026.js',[("编者注：本篇改编自 2023 年四川眉山中考题，本站收录的文本在第 1 段和第 2 段之间缺了一段","编者注：短文的第 1 段和第 2 段之间缺了一段")])
rep('exam-engine.js',[('const metaBits = [paper.virtual ? "" : prov.sourceOrg, paper.virtual','const metaBits = [paper.virtual')])
rep('tools/build_pages.js',[('info = [p.sourceOrg, p.examDate','info = [p.examDate')])
rep('tools/build_index.js',[('"districts", "sourceOrg", "examDate"','"districts", "examDate"')])
rep('app.js',[('p.schoolYear, p.sourceOrg, p.examDate','p.schoolYear, p.examDate')])
