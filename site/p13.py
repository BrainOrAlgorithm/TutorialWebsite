import re,subprocess,json
R='/home/user/tw-site/papers/'
num=lambda f,s,rx: json.loads(subprocess.run(['node','-e','''
const fs=require("fs"),vm=require("vm");const [f,s,rx]=process.argv.slice(1);const w={};w.window=w;w.document={};vm.createContext(w);vm.runInContext(fs.readFileSync("/home/user/tw-site/papers/"+f+".js","utf8"),w);vm.runInContext(fs.readFileSync("/home/user/tw-site/paper-core.js","utf8"),w);const p=w.JINAN_PAPERS.at(-1);w.QCCore.normalizePaper(p);const q=p.sections.find(x=>x.id===s).questions.find(q=>new RegExp(rx).test(q.stem));console.log(JSON.stringify(q?q.num:null))''',f,s,rx],capture_output=True,text=True).stdout)
n1=num('jn-7-eng-b-lixia-mid-2026','sec-read-b','▲'); n2=num('jn-9-yuying-u4-2026','sec-read-a','▲'); n3=num('jn-9-eng-b-tianqiao-mock2-2026','sec-1-g2','▲'); print(n1,n2,n3)
J=[
('jn-7-homework-2026','Then here comes the question: ___△___','Then here comes the question: [[374|Should kids help with housework?]]','那么问题来了：△（此处为第 374 题，应填 B 项 Should kids help with housework? 孩子们应该帮忙做家务吗？）','那么问题来了：孩子们应该帮忙做家务吗？'),
('jn-7-eng-b-lixia-mid-2026','"Thank you, Zip! <u>　▲　</u>", Zoom gives Zip a warm hug.',f'"Thank you, Zip! [[{n1}|Your body is your power.]]", Zoom gives Zip a warm hug.','你的小巧身躯就是你的力量','你的身躯就是你的力量'),
('jn-8-en-quanjing-oct-2026','____________','[[24|“Extinct” Wildflower Found in Ecuador]]','（标题空缺，即第 24 题所选的标题：“灭绝”野花在厄瓜多尔被发现）','“灭绝”野花在厄瓜多尔被发现'),
('jn-8-eng-b-jiaxuan-mon-apr2026','Take Brazil for example.','[[32|Take Brazil for example.]]','以巴西为例。（此句为 ▲ 处所填内容，即第 32 题 B 项）','以巴西为例。'),
('jn-8-eng-b-licheng-fin-2026','________（第 37 题空格，填 B 项：Why is cooking in space so difficult?）','[[37|Why is cooking in space so difficult?]]','（此处为第 37 题空格，应填 B 项）为什么在太空中做饭这么难呢？','为什么在太空中做饭这么难呢？'),
('jn-8-eng-b-lixia-mid-apr2026','The team also works hard to pass on their skills to younger students.','[[37|The team also works hard to pass on their skills to younger students.]]','（★ 处填入第 37 题 B 项）这个团队','这个团队'),
('jn-8-eng-b-tianqiao-fin-2026','▲','[[23|Keep a diary!]]','▲（第 23 题所考的小标题，应为 A 项 Keep a diary!“写日记吧！”）','写日记吧！'),
('jn-8-eng-b-yuying-mid-2026','Talk to the doctor','[[24|Talk to the doctor]]','与医生交谈（此为流程图中 ▲ 处所填内容，即第 24 题 B 项）','与医生交谈'),
('jn-8-eng-b-yuying-mid-2026','Remember that conflict can never be solved by shouting.','[[32|Remember that conflict can never be solved by shouting.]]','来解决。（此句为 ▲ 处所填内容，即第 32 题 C 项）','来解决。'),
('jn-8-huaiyin-mid-2026','______',"[[38|It can also help you know what you're really good at.]]",'（此处为第 38 题的空格，所填句子及其译文见第 38 题解析。）','它还能帮助你了解自己真正擅长什么。'),
('jn-8-lixia-mid-2026','She began to learn skills and work hard.','[[29|She began to learn skills and work hard.]]','努力干活。（此句为 ▲ 处所填内容，即第 29 题 A 项）','努力干活。'),
('jn-8-shizhong-mid-2026','Weight is not the only reason.','[[38|Weight is not the only reason.]]','原因。（此句为 ▲ 处所填内容，即第 38 题 B 项）','原因。'),
('jn-8-zhangqiu-2026','▲ However, can these plants give water to us?','[[37|They will give us food and air.]] However, can these plants give water to us?','▲（此处应为 C 项：They will give us food and air. 它们会为我们提供食物和空气。）然而','它们会为我们提供食物和空气。然而'),
('jn-9-en-zhangqiu-oct-2026','Some schools explore other possibilities.','[[8|Some schools explore other possibilities.]]','可能性。（此句为 ▲ 处所填内容，即第 8 题 C 项）','可能性。'),
('jn-9-eng-b-licheng-mock2-2026','the team would ______.','the team would [[38|quickly check their condition and make changes]].','团队就会______（第 38 题空格，应填 B 项：迅速检查它们的状况并作出调整）。','团队就会迅速检查它们的状况并作出调整。'),
('jn-9-eng-b-tianqiao-mock1-apr2026','Small changes, big help!','[[24|Small changes, big help!]]','小改变，大帮助！（▲ 处的结尾标语，即第 24 题 D 项）','小改变，大帮助！'),
('jn-9-eng-b-tianqiao-mock2-2026','Typical characters are ▲, who was',f'Typical characters are [[{n3}|Cao Cao]], who was','典型人物有▲（第 32 题答案：曹操）——','典型人物有曹操——'),
('jn-9-eng-b-zhangqiu-mock2-2026','However, using OpenClaw is not as easy as talking to a chatbot.','[[39|However, using OpenClaw is not as easy as talking to a chatbot.]]','那么简单。（此句为第 39 题 C 项，填在本段开头的横线处）','那么简单。'),
('jn-9-yuying-u4-2026','Say "____▲____".',f'Say "[[{n2}|Hello, Carlos.]]"','你要说：“____▲____”。','你要说：“你好，Carlos。”'),
]
import os
for f,a,b,c,d in J:
    p=R+f+'.js'
    if not os.path.exists(p): p=R+re.sub(r'^(jn-\d+)-en-',r'\1-',f)+'.js'
    s=open(p,encoding='utf8').read(); q=lambda t: t.replace('"','\\"')
    k=[m.start() for m in re.finditer(re.escape(c),s)]
    if len(k)!=1: print('ZH',f,len(k),c[:30]); continue
    # 译文前面最近的英文
    done=False
    for v in (a,q(a)):
        i=s.rfind(v,0,k[0])
        if i>=0 and k[0]-i<len(v)+400:
            nb=b if v==a and '"' not in b else q(b)
            s=s[:i]+nb+s[i+len(v):]; s=s.replace(c,d,1); done=True; break
    if not done: print('EN',f,a[:40]); continue
    open(p,'w',encoding='utf8').write(s)
