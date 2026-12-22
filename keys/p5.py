p='/home/user/tw-site/tools/analysis_kit.js'; s=open(p,encoding='utf8').read()
a=r'<(?!\/?(?:u|sup|sub|kai)\b)[^>]+>'; assert s.count(a)==1
s=s.replace(a,r'<\/?(?!(?:u|sup|sub|kai)\b)[a-zA-Z][\w-]*(?:\s+[\w:-]+(?:="[^"]*")?)*\s*\/?>'); open(p,'w',encoding='utf8').write(s)
p='/home/user/tw-site/index.html'; s=open(p,encoding='utf8').read(); assert 'paper-core.js?v=12' in s
s=s.replace('paper-core.js?v=12','paper-core.js?v=13').replace('data/index.js?v=13','data/index.js?v=14'); open(p,'w',encoding='utf8').write(s)
