import sys,re,html
for f in sys.argv[1:]:
    s=open(f,encoding='utf8',errors='replace').read();s=re.sub(r'(?is)<(script|style).*?</\1>',' ',s);s=re.sub(r'(?i)<(br|/p|/div|/li|/h\d)[^>]*>','\n',s);s=html.unescape(re.sub(r'<[^>]+>','',s))
    L=[re.sub(r'\s+',' ',x).strip() for x in s.split('\n')];print('=====',f);print('\n'.join(x for x in L if len(x)>45)[:7000])
