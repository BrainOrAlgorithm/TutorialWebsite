const S = [
[1, 'Hello, everyone!', '大家好！', ''],
[1, "I'm Fuxing.", '我是福星。', ''],
[1, 'Last weekend, I went to Baotu Spring Park in Jinan to do some research.', '上周末，我去济南的趵突泉公园做了一些调研。', 'spring|n.|泉；泉水;research|n.|调研；研究'],
[2, 'When I got there, I saw three streams of clean water coming out of the ground.', '到了那里，我看见三股干净的水从地下涌出来。', 'stream|n.|水流;come out of|phr.|从……出来;ground|n.|地面'],
[2, 'They looked like three white flowers!', '它们看起来像三朵白色的花！', 'look like|phr.|看起来像'],
[2, 'Then I talked with some visitors about the springs.', '然后我和一些游客聊了聊泉水。', 'talk with|phr.|和……交谈;visitor|n.|游客'],
[2, 'An old man told me that people here love to make tea with spring water.', '一位老爷爷告诉我，这里的人喜欢用泉水泡茶。', 'make tea|phr.|泡茶'],
[2, 'I tried a cup.', '我尝了一杯。', 'try|v.|尝试；尝'],
[2, 'It tasted fresh and a little sweet.', '味道清新，还有一点甜。', 'taste|v.|尝起来;fresh|adj.|清新的;sweet|adj.|甜的'],
[3, 'I was tired but excited.', '我很累，但是很兴奋。', 'excited|adj.|兴奋的'],
[3, 'I learned that spring water is an important part of life in Jinan.', '我了解到，泉水是济南人生活中重要的一部分。', 'important|adj.|重要的;part|n.|部分'],
[3, 'We should save water and keep the springs clean.', '我们应该节约用水，保持泉水干净。', 'save|v.|节约;keep … clean|phr.|保持……干净'],
[3, 'Come to Jinan and enjoy its fun life!', '来济南，享受这里有趣的生活吧！', 'enjoy|v.|享受;fun|adj.|有趣的'],
];
const e = i => S[i][1];
module.exports = { S, sec: { id: 'sec-writing', title: '第四部分 写作 · 第二节 书面表达（《济南趣生活》视频推选活动）', subtitle: '满分25分 · 词数100左右', type: 'writing',
passage: '假如你是福星，学校正在开展《**济南趣生活**》视频推选活动。上周末你去一个有趣的地方进行了调研。请你用英语写一篇短文，介绍你调研的经历、感受和收获。（100 词左右）',
writingGuide: {
task: { genre: '介绍自己的一次经历：先说去了哪里，再说做了什么，最后说感受和收获', audience: '看这段视频的人，也就是老师、同学和其他观众。要像在镜头前和大家说话一样', person: '讲自己的经历用 I（我）；说大家应该怎么做用 We（我们）；最后一句请大家来，直接用动词开头', tense: '讲上周末的事用一般过去时（went, got, saw, looked, talked, told, tried, tasted, was, learned）；说一直都是这样的事用一般现在时（love, is）；说应该怎么做用 should 加动词原形', wordLimit: '100 词左右。按 90 到 110 词写最稳妥', limit: [90, 110], given: [],
points: [
{ point: '打招呼，说自己是谁', quote: [e(0), e(1)] }, { point: '什么时候、去了哪里、去做什么', quote: e(2) }, { point: '经历①：看到了什么', quote: [e(3), e(4)] }, { point: '经历②：调研时问了谁、听到了什么', quote: [e(5), e(6)] }, { point: '经历③：自己试了什么', quote: [e(7), e(8)] }, { point: '感受', quote: e(9) }, { point: '收获：明白了什么、应该怎么做', quote: [e(10), e(11)] }, { point: '请大家来济南，扣住活动名字', quote: e(12) } ],
notes: ['题目要写三样：经历、感受、收获。少写一样，就少一部分内容分。', '“调研”就是去看、去问、去试。所以文章里一定要有“问了别人”这件事，只写玩了什么不够。', '题目说“一个有趣的地方”，只写一个地方就行，不要把几个地方都写上。', '写视频里说的话，开头要和大家打招呼，结尾要请大家来看看。', '可以换成你自己去过的地方，比如大明湖、山东博物馆、宽厚里。还是按“看到什么、问了谁、试了什么、有什么收获”的顺序写。'] },
outline: [
{ part: '第 1 段 · 开头（约 18 词）', content: '打招呼 1 句，说自己是谁 1 句，说什么时候去哪里做什么 1 句。', purpose: '让看视频的人马上知道你是谁、要讲什么事。' },
{ part: '第 2 段 · 经历（约 57 词）', content: '看到什么 2 句，问了谁、听到什么 2 句，自己试了什么 2 句。', purpose: '写清楚调研的过程。看、问、试都有了，经历就完整了。' },
{ part: '第 3 段 · 感受和收获（约 35 词）', content: '感受 1 句，明白了什么 1 句，应该怎么做 1 句，请大家来 1 句。', purpose: '写完题目要求的感受和收获，最后一句用上 fun life（有趣的生活），扣住活动的名字。' } ],
steps: [
{ title: '审题：圈出题目要求写的三样东西', detail: '题目里有四个要紧的词：有趣的地方、经历、感受、收获。先选一个地方，再想三个问题：我在那里做了什么？我觉得怎么样？我明白了什么？把三个问题的答案用中文写成几个词，再动笔。', why: '先想好要写什么，就不会漏掉要点，也不会写着写着跑到别的事上去。' },
{ title: '开头：打招呼，说自己是谁', detail: '这是视频里说的话，所以第一句用 Hello, everyone!（大家好！）。第二句用 I\'m 加名字，题目给的名字是福星，拼音写成 Fuxing，第一个字母大写，中间不分开。', write: [e(0), e(1)], why: '题目说的是视频活动。先打招呼，看的人就知道你在和他们说话。' },
{ title: '一句话说清时间、地点和目的', detail: 'Last weekend 是“上周末”，说明是过去的事，所以 go 要变成 went。went to 后面写地点。to do some research 是“为了做一些调研”，说明去那里的目的。research（调研）不能数，不加 s。', write: e(2), why: '时间、地点、做什么，一句话全写完了，后面就可以直接讲经历。' },
{ title: '写看到的东西，再打一个比方', detail: 'saw 是 see（看见）的过去式。see something doing 是“看见某物正在做什么”，所以写 coming（涌出）。第二句的 They（它们）指的是上一句的 three streams（三股水）。look like 是“看起来像”，把水比作白色的花。', write: [e(3), e(4)], why: '打了比方，看的人脑子里就有了画面。这比只写 It was beautiful（它很美）要具体。' },
{ title: '写调研：问了谁，听到了什么', detail: '用 Then（然后）接上一件事。talk with sb. about sth. 是“和某人谈某事”。下一句用 told me that（告诉我……）写听到的话，that 后面是一句完整的话。make tea with 是“用……泡茶”。这里说的是人们一直有的习惯，所以 love 用一般现在时。', write: [e(5), e(6)], why: '题目说的是“调研”，写了和别人谈话，才算真的做了调研。这是最容易漏掉的一点。' },
{ title: '写自己试了什么', detail: 'tried 是 try（尝试）的过去式，把 y 变成 i，再加 ed。a cup 就是“一杯茶”，上一句刚说过茶，不用再写一遍。taste 是“尝起来”，后面直接跟形容词 fresh（清新的）和 sweet（甜的）。a little 是“有一点”。', write: [e(7), e(8)], why: '自己亲口尝一尝，经历就更真实。这两句很短，读起来有变化，也不容易写错。' },
{ title: '写感受', detail: 'tired（累的）和 excited（兴奋的）意思不一样，中间用 but（但是）连起来。说人感到兴奋用 excited，不用 exciting。', write: e(9), why: '题目要求写感受。一句话写出两种心情，比只写 happy（高兴）更真实。' },
{ title: '写收获：明白了什么，应该怎么做', detail: '第一句用 I learned that（我了解到……），that 后面接一句完整的话。说的是一直都对的事，所以用 is。第二句用 should（应该）加动词原形 save、keep。keep the springs clean 是“保持泉水干净”，clean 放在最后。', write: [e(10), e(11)], why: '收获要从前面的经历里来。前面写了人们用泉水泡茶，这里再说泉水很重要，前后就连上了。' },
{ title: '结尾：请大家来，扣住活动名字', detail: '直接用动词 Come（来）和 enjoy（享受）开头，请大家做一件事。its（它的）指的是 Jinan（济南）的。fun life（有趣的生活）就是活动名字《济南趣生活》里的“趣生活”。', write: e(12), why: '最后一句回到活动的名字，文章有头有尾，也像一段完整的视频。' } ],
fullMarks: [
{ aspect: '要点写全了', detail: '经历写了看、问、试三件事，感受写了一句，收获写了两句，题目要求的都有。' },
{ aspect: '内容真实具体', detail: '写了三股水、老爷爷说的话、茶的味道。这些都是在趵突泉真能看到、听到、尝到的。' },
{ aspect: '语法没有错', detail: '讲上周末的事全部用过去式，说一直都对的事用一般现在时，没有混在一起。' },
{ aspect: '句子有变化', detail: '有短句 I tried a cup，也有用 When（当……时候）和 that 连起来的长句。读起来不单调。' },
{ aspect: '前后连得上', detail: '用 When I got there（到了那里）、Then（然后）按时间往下讲。They（它们）、It（它）指什么都很清楚。' },
{ aspect: '词数合适', detail: '全文 110 词，在 90 到 110 词之间。' } ],
pitfalls: [
{ wrong: 'Last weekend, I go to Baotu Spring Park.', right: 'Last weekend, I went to Baotu Spring Park.', why: 'Last weekend（上周末）是过去的时间，go 要变成 went。' },
{ wrong: 'I went there to do some researches.', right: 'I went there to do some research.', why: 'research（调研）是不能数的名词，后面不加 es。' },
{ wrong: 'An old man told to me that people here love tea.', right: 'An old man told me that people here love tea.', why: 'tell（告诉）后面直接跟人，中间不加 to。' },
{ wrong: 'It tasted freshly.', right: 'It tasted fresh.', why: 'taste（尝起来）后面用形容词，不用加 ly 的副词。' },
{ wrong: 'I was tired but exciting.', right: 'I was tired but excited.', why: '说人感到兴奋用 excited。exciting 说的是让人兴奋的事。' },
{ wrong: 'We should to save water.', right: 'We should save water.', why: 'should（应该）后面直接跟动词原形，中间不加 to。' },
{ wrong: '只写看到了什么、吃了什么，没有写问了谁。', right: e(5), why: '题目说的是“调研”。没有写问别人，就少了调研这件事。' } ],
keyVocab: [
['do some research', 'phr.', '做一些调研', 'do some research', '做了一些调研'], ['spring', 'n.', '泉；泉水', 'the springs', '泉水', 'spring 还有“春天”的意思'], ['stream', 'n.', '水流', 'three streams of clean water', '三股干净的水'], ['come out of', 'phr.', '从……出来', 'coming out of the ground', '从地下涌出来'], ['look like', 'phr.', '看起来像', 'looked like three white flowers', '看起来像三朵白色的花'], ['talk with sb. about sth.', 'phr.', '和某人谈某事', 'talked with some visitors about the springs', '和一些游客聊了聊泉水'], ['make tea', 'phr.', '泡茶', 'make tea with spring water', '用泉水泡茶'], ['taste', 'v.', '尝起来', 'tasted fresh', '味道清新'], ['a little', 'phr.', '有一点', 'a little sweet', '有一点甜'], ['excited', 'adj.', '兴奋的', 'tired but excited', '很累，但是很兴奋'], ['an important part of', 'phr.', '……重要的一部分', 'an important part of life', '生活中重要的一部分'], ['save water', 'phr.', '节约用水', 'save water', '节约用水'], ['keep … clean', 'phr.', '保持……干净', 'keep the springs clean', '保持泉水干净'] ].map(v => ({ w: v[0], pos: v[1], zh: v[2], ...(v[5] ? { note: v[5] } : {}), inEssay: v[3], inEssayZh: v[4] })),
keySentences: [
{ en: e(3), zh: S[3][2], pattern: 'When 句子, I saw + 东西 + 动词 -ing', note: 'saw 后面的东西正在做什么，动词加 ing。换一个说法：When I got there, I saw some children playing by the lake.（到了那里，我看见一些孩子在湖边玩。）' },
{ en: e(6), zh: S[6][2], pattern: '某人 + told me that + 一句完整的话', note: 'told 后面直接跟 me。换一个说法：A worker told me that the museum is free.（一位工作人员告诉我，这家博物馆是免费的。）' },
{ en: e(10), zh: S[10][2], pattern: 'I learned that + 一句完整的话', note: '写收获时最好用的句子。换一个说法：I learned that small things can bring great happiness.（我懂得了，小事也能带来大大的快乐。）' },
{ en: e(11), zh: S[11][2], pattern: 'We should + 动词原形 + and + 动词原形', note: 'save 和 keep 都跟在 should 后面，都用原形。换一个说法：We should pick up litter and keep the park clean.（我们应该捡起垃圾，保持公园干净。）' } ],
officialNote: '原卷只写了“略”，没有给范文。这一篇范文是本站按题目要求写的。',
wordCount: '全文 110 词' } } };
