export const meta = { name: 'last-paper', description: '最后一套：按题目和答案补写短文，再核对', phases: [{ title: '补写' }, { title: '核对' }] }
const D = '/tmp/claude-0/s/505180673132/scratchpad/last', S = '/home/user/tw-site', X = '/tmp/claude-0/s/505180673132/scratchpad'
const R = { type: 'object', properties: { done: { type: 'boolean' }, unsure: { type: 'array', items: { type: 'string' } }, fixed: { type: 'array', items: { type: 'string' } }, sources: { type: 'array', items: { type: 'string' }, description: '写真人真事时查证用的网页' } }, required: ['done', 'unsure'] }
const BASE = `背景：济南市槐荫区七年级下册期末英语试卷（2026 年 6 月）只收录了题目、选项和答案，短文原文没有收录。用户决定按题目和答案补写短文，前后要完全说得通。页面上会注明是补写的，不冒充原文。
先一次并行读齐：${D}/old.js（全部题目和答案，题干里已经露出的原句必须一字不差地用进短文）；${D}/ref.txt（同类试卷的数据格式范例，照这个结构写）；${X}/tr/guide.md（逐句翻译和生词的写法）。
短文的要求：
· 七年级下学期的难度：句子短，用词是课本范围内的，超出的词在后面加（中文）。英语要地道、没有任何语法错误。每篇 130～260 词，分段和题目里提到的段落对得上（例如 “paragraph 1”“the last paragraph”）。
· 每道题的答案都要能在短文里找到明确依据，而且只有官方答案对；其他三个选项在短文里要有能排除它的地方。不能把答案的原话整句照搬，要像真正的考题那样换一种说法，让学生想一步。
· 题目、选项、答案一个字都不改。
· 每个大题的 subtitle 写分值，后面加一句：短文原文没有收录，这一篇是按题目和答案补写的，和原卷文字不一样。
· translation 要逐句：每句 {para, en, zh, words:[{w,pos,zh}]}，小标题那句加 heading:true。译文绝对精准，不漏译不多译；en 和 passage 的文字完全一致（填空处写成 [[题号|答案]]）。生词每句 0～3 个。
· 每道题写 stemZh、optionsZh、knowledgePoint、analysis（2～4 句大白话：依据是哪一段哪一句，其他选项为什么不对）。译文不能暗示答案。不写“名师”“满分”“黄金”这类话，中文里不用破折号。
· 只写自己的输出文件，不改别的文件，不 commit，不删除文件，不启停服务。`
const [a, b] = await parallel([
  () => agent(`${BASE}
你负责阅读部分，写到 ${D}/a.js：module.exports = [ 大题对象… ]，依次是 sec-read-a、sec-read-b、sec-read-c、sec-read-d（type "mcq"）、sec-75（type "gap75"）。
· A 篇：旧文件里有残缺的短文，把省略号的地方补完整，已有的句子保留。第 21 题答案是 3 个故事，第 22 题要给第一个故事排序，配图保留（题目加 "visual": "jn-7-eng-b-huaiyin-fin-2026-q22"，先看图 ${S}/assets/exams/eng7b-hy-fin-2026/q22.jpg，从左到右是 ①②③④），短文必须和图一致。第 24 题的空写成 ___▲___。
· C 篇第 31 题问第 1 段画线的 they：在 passage 里用 <u>they</u> 标出，指代要清楚。第 33 题问第 2 段大意，第 34 题问最后一段。
· D 篇写的是真人李培生（黄山的环卫工、放绳工）。七选五写的是一位真实的幼儿园老师 Rao。写真人只能写题目里已有的内容和网上能查到的公开报道里的事实；引他说的话，要有报道里的原话作依据，翻成简单英语，不能替他编话。先用 WebSearch 查证（几次就够），来源写进 sources。查不到依据的细节就不写。搜索时不要带任何个人信息。
· 七选五：先写出 A～F 六个选项（答案是 41F 42C 43D 44B 45E，A 是多余的），放进 sharedOptions（每项 key、text、zh）。旧文件题干里露出的上下句要原样用上。题目的 stem 写“请选择填入第 41 空的最佳句子：”。
写完运行 node ${D}/build.js，把和你这几个大题有关的 ✗ 全改掉（缺别的大题不用管）。最后把每道题只看短文自己重做一遍，确认只有官方答案说得通。交回结构化结果。`, { label: '补写:阅读', phase: '补写', schema: R, agentType: 'general-purpose' }),
  () => agent(`${BASE}
另外再读：${S}/tools/sit_guide.md（看图写句子的讲解写法）、${S}/tools/sit_sample.json。
你负责语言运用和写作，写到 ${D}/b.js：module.exports = [ 大题对象… ]，依次是 sec-dialogue（46～50）、sec-cloze（51～65，type "cloze"）、sec-grammar-fill（66～75）、sec-situation（76～80）、sec-writing（81）。
· 补全对话：一段完整的电话对话，Lily 打电话。旧文件题干里露出的上下句都要用上，46～50 顺序不变，每个空只有官方答案接得上。
· 完形：讲母亲节给妈妈准备礼物、帮 Mrs Brown 收拾花园换来几枝花、结果被猫吃了的故事（题干里露出的句子都要原样用上，顺序按题号）。catnip 是猫薄荷，猫喜欢它，能解释猫为什么来。每个空都要只有官方答案合适。
· 短文填空：钢琴手被客人要求唱歌的故事（题干里露出的句子原样用上）。每个空只有官方答案能填。
· 看图写句子 76～80：每题写 stem（A、B 两句）、answer（多种都对的写法用 | 隔开，第一种和旧文件一致）、visual（"jn-7-eng-b-huaiyin-fin-2026-q76" 等）、stemZh、knowledgePoint、analysis、sit（按 sit_guide.md 写）。先看图 ${S}/assets/exams/eng7b-hy-fin-2026/q76.jpg 到 q80.jpg，"see" 只写图里真的有的。这几幅图是原来就有的，不用说明补画。这个大题的题目、答案来自原卷，subtitle 只写分值。
· 作文 81：题目来自原卷（旧文件里有中文要求），subtitle 只写分值。照范例写 modelEssay（100 词左右，去济南一个真实有趣的地方调研，有经历、感受、收获，内容真实合理）、translation、writingGuide（结构和范例一致，内容全部换成这一篇的）。
写完运行 node ${D}/build.js，把和你这几个大题有关的 ✗ 全改掉（缺别的大题不用管）。最后把每道题只看短文自己重做一遍，确认只有官方答案说得通。交回结构化结果。`, { label: '补写:语言运用和写作', phase: '补写', schema: R, agentType: 'general-purpose' }),
])
const v = await agent(`你是最严格的审稿人。${D}/a.js 和 ${D}/b.js 是一套七年级英语卷的大题数据：题目、选项、答案来自原卷（${D}/old.js），短文是按题目和答案补写的。它必须一处错误都没有。先并行读齐 a.js、b.js、old.js、${X}/ta/rule.md（译文核对标准）、${S}/tools/sit_guide.md，配图需要时看 ${S}/assets/exams/eng7b-hy-fin-2026/ 里的图。
逐项查，发现问题直接改 a.js、b.js：
1. 只看短文把每道题自己做一遍（先不看答案）。答案不是唯一的、依据不清楚的、其他选项也说得通的，改短文，不改题目、选项和答案。
2. 英语：语法、搭配、时态、冠词、单复数、标点、自然程度，是不是七年级能读的。前后情节有没有矛盾。
3. 译文：逐句对，漏译、多译、译错、指代不清、前后译法不一都改；译文不能暗示答案。生词的词性和本句意思要对。改了英文，passage 和 translation 要同时改。
4. 真人（李培生、Rao 老师）的事实和引用：下面是写的人查到的来源，抽查关键事实；没有依据的话删掉或改成题目里已有的内容。来源：${JSON.stringify([...(a?.sources || []), ...(b?.sources || [])])}
5. analysis、sit、writingGuide：说得对不对，最弱的学生能不能看懂；范文有没有错误，词数是不是 100 左右；writingGuide 里引用的句子和范文是不是一字不差。
改完运行 node ${D}/build.js，必须 ✓。不 commit，不删除文件。写的人拿不准的地方：${JSON.stringify([...(a?.unsure || []), ...(b?.unsure || [])])}
交回结构化结果，fixed 写清每处修改。`, { label: '核对', phase: '核对', schema: R, agentType: 'general-purpose' })
return { a, b, v }
