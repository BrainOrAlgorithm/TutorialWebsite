B='/home/user/tw-site/papers/'
def ed(f,L):
    s=open(B+f,encoding='utf8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a); s=s.replace(a,b)
    open(B+f,'w',encoding='utf8').write(s)
ed('jn-9-yuying-u4-2026.js',[('获得了全世界的______','引起了全世界的______'),('来表达她最好的______','来表达自己最美好的______')])
ed('jn-9-yuying-u8-2026.js',[('有一件名为 Shevegen Sands 的______','有一幅名叫《Shevegen Sands》的______')])
ed('jn-9-yuying-u3-2026.js',[('你需要用这些信息去做点什么。','你需要对这些信息做点什么。'),('更多的书回来时，第一页上都带着______。','越来越多的书回到书角时，第一页上都多了一条______。')])
ed('jn-9-yijia-2026.js',[('"D": "（两者中的）另一个"','"D": "（两者中的）另一个；（一定范围里）其余的"')])
