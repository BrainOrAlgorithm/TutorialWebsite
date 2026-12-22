p='/home/user/tw-site/exam-engine.js'; s=open(p,encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,a; s=s.replace(a,b)
r('|[kabmnptc][xymnbc])(?![A-Za-z])/g','|[abckmnt][xy]|xy|a[bcdmnt]|b[acmnt]|c[ab]|k[ab]|mn)(?![A-Za-z])/g')
r('if (v.length === 2 && /[a-z]/.test(v) &&','if (/^(?:a[mnt]|[bm]y)$/.test(v) &&')
r('// kx、mn 这类字母相乘：旁边有运算符号才算','// kx、ab 这类字母相乘也排斜体；am、by 等像单词的，旁边有运算符号才算。cm、km 是单位，不在名单里')
open(p,'w',encoding='utf8').write(s)
