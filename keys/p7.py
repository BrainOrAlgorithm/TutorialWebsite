p='/home/user/tw-site/papers/jn-9-math-b-licheng-ym2-2026.js'; s=open(p,encoding='utf8').read()
a='• B：沿主对角线或旋转 180° 均不完全重合（注意左下灰子与右上灰子非中心对称位置）；'; assert s.count(a)==1
s=s.replace(a,'• B：绕中心旋转 180° 后与原图重合（是中心对称），但沿任何一条直线对折都不能重合（非轴对称）；'); open(p,'w',encoding='utf8').write(s)
