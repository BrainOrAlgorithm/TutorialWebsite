B='/home/user/tw-site/'
p=B+'tools/check_analysis.js'; s=open(p,encoding='utf8').read()
a='''.test(strip(String(q.stem)).replace(/[*_]/g, "")); // 选“不正确”的题'''; assert s.count(a)==1
s=s.replace(a,'''.test(String(q.stem).replace(/<\\/?[a-zA-Z][^>]*>/g, "").replace(/[*_“”]/g, "")); // 选“不正确”的题''')
a=r'''(?:的|的一项|的一组)?(?:是|有|为)?[（(\s　]*[)）]?\s*[。.]?\s*$/'''; assert s.count(a)==1
s=s.replace(a,r'''(?:的|的一项|的一组)?(?:是|有|为)?[（(\s　)）。.：:]*$/'''); open(p,'w',encoding='utf8').write(s)
p=B+'analysis/jn-9-math-a-zhangqiu-mid-2026.js'; s=open(p,encoding='utf8').read()
a='''  end: [4,"$\\\\therefore CM=AD$ 不一定成立"],\n'''; assert s.count(a)==1,s.count(a)
o=[('A','true',r'一定正确。由作图得 $\triangle BGH\cong\triangle AEF$，对应角相等，所以 $\angle NBC=\angle A$。'),
('B','true',r'一定正确。$\triangle CBM\sim\triangle CAD$，由 $\dfrac{BC}{AC}=\dfrac{CM}{CD}$ 得 $BC\cdot CD=AC\cdot CM$。'),
('C','false',r'不一定正确。没有条件能推出 $CM=AD$；当 $\triangle ABC$ 是等边三角形时，$CM>AD$，两条线段不相等。'),
('D','true',r'一定正确。由外角的关系得 $\angle BDM=\angle BMD$，等角对等边，所以 $BM=BD$。')]
t='  options: ['+','.join('{"key":"%s","correct":%s,"reason":"%s"}'%(k,v,r.replace('\\','\\\\')) for k,v,r in o)+'],\n'
s=s.replace(a,a+t); open(p,'w',encoding='utf8').write(s)
