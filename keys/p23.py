B='/home/user/tw-site/'
def ed(f,L):
    s=open(B+f,encoding='utf8').read()
    for a,b,n in L:
        assert s.count(a)==n,(f,s.count(a),a); s=s.replace(a,b)
    open(B+f,'w',encoding='utf8').write(s)
ed('papers/jn-9-huaiyin-2026.js',[('君子能与不同的想法和睦共处。','君子有不同的想法，也能和睦共处。',1)])
ed('papers/jn-9-shizhong-2026.js',[('你这些天在忙什么？','你这些天在做什么？',1),('"她可能会乱按按钮，','"她可能会按按钮，',1)])
ed('data/en/jn-9-en-shizhong-2026.js',[('你这些天在忙什么','你这些天在做什么',2)])
