import sys;sys.argv=['x','0'];exec(open('hf2.py').read())
Q=[r for r in E if r[6]>=45]
import collections
print(len(E),'voiced endings;',len(Q),'with the hiss after the voice');s={r[:2]:r for r in Q}
for th in (-28,-30,-32,-34,-36,-38,-40): print(th,sum(r[4]>th for r in s.values()),sum(r[4]>th and r[4]-r[5]>4 for r in s.values()),sum(r[4]>th and r[4]-r[5]>8 for r in s.values()))
L=sorted(s.values(),key=lambda r:-r[4])
for r in L[:45]+L[45:400:8]: print(r[0],r[1],r[2],r[4],r[5],r[6],r[8],r[9])
