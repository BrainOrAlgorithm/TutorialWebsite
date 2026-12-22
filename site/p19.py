import re
R='/home/user/tw-site/papers/'
p=R+'jn-9-cn-tianqiao-2026.js'; s=open(p,encoding='utf8').read()
for w in '商埠 相映成趣 大相径庭 浮躁 入木三分 相敬如宾 蔚然成风 慰藉'.split():
    assert s.count(f'<u>{w}</u>')==1,w; s=s.replace(f'<u>{w}</u>',f'<dot>{w}</dot>')
open(p,'w',encoding='utf8').write(s)
p=R+'jn-8-cn-huaiyin-mid-2026.js'; s=open(p,encoding='utf8').read()
for w in ['漂碧','镌','辍','竟自']: s=s.replace(f'【{w}】',f'<dot>{w}</dot>')
s=s.replace('文段中加点字词（【】标示）的','文段中加点字词的').replace('句中加点词（【】标示）的','句中加点词的')
print([m.group(0) for m in re.finditer('.{12}摧枯拉朽.{12}',s)][:3])
i=s.find('摧枯拉朽'); 
if s[i-5:i]!='<dot>': s=s[:i]+'<dot>摧枯拉朽</dot>'+s[i+4:]
open(p,'w',encoding='utf8').write(s)
