export const meta = {
  name: 'english-jingjiang',
  description: '英语逐题精讲：每套一人写、一人核对，程序先查一遍',
  phases: [{ title: '写' }, { title: '核对' }],
}
const D = '/tmp/claude-0/s/505180673132/scratchpad/en', S = '/home/user/tw-site'
const REPORT = {
  type: 'object',
  properties: {
    questions: { type: 'integer' }, checkPassed: { type: 'boolean' },
    doubtfulOfficial: { type: 'array', items: { type: 'string' }, description: '题号 + 官方答案、题目或译文哪里可疑 + 理由' },
    fixed: { type: 'array', items: { type: 'string' }, description: '核对时改正的：题号 + 原来错在哪 + 改成什么，每条一句话' },
    unsure: { type: 'array', items: { type: 'string' } },
  },
  required: ['questions', 'checkPassed', 'doubtfulOfficial', 'unsure'],
}
const RULE = '省着用：同一份资料只读一次，能一起读的并行读；不翻别的试卷，不截图；中途不写说明。不 commit、不 push、不用 git stash，不启停服务，不删除任何文件。'
const list = (typeof args === 'string' ? JSON.parse(args) : args) || []
return await pipeline(
  list,
  (p) => {
    const w = `${D}/${p.id}`
    return agent(`为英语试卷 ${p.id} 写逐题精讲${p.note ? `（${p.note}）` : ''}。
第 1 步，一次并行读齐：写法 ${S}/tools/en_guide.md；范本 ${S}/data/en/jn-9-zhongkao-2026.js；资料包 ${w}/pack.txt（文件大时用 offset 分段并行读完）。
第 2 步，每道题先自己做一遍，在全文里找到真正决定答案的词，再写。分三次用 Write 工具写，每个文件内容是 module.exports = { "题号": {…}, … };
　${w}/p1.js：阅读理解各篇；${w}/p2.js：七选五、补全对话、填词等；${w}/p3.js：完形填空，最后加 zw（资料包末尾列出的生词全部写上）。
第 3 步，运行 node ${D}/merge.js ${p.id}; cd ${S} && node tools/check_en.js ${p.id}
　✗ 必须全部改掉；？逐条看，译文里有对应的字就补上。改动写进 ${w}/fix1.js：module.exports = { "32.m.0.4": "新的说明", "32.w.A": "…", "zw|sec-a|3|word": "…" }（键是路径，值是新内容，null 表示删掉），再运行 node ${D}/merge.js ${p.id} fix 和检查，直到通过。
现有讲解只作参考，里面的话太简略、行话多，不要照抄。${RULE}
交回结构化结果。`, { label: `写:${p.id}`, phase: '写', schema: REPORT, agentType: 'jingjiang' })
  },
  (r, p) => {
    if (!r) return null
    const w = `${D}/${p.id}`
    return agent(`你是最严格的审稿人，核对英语试卷 ${p.id} 的逐题精讲。它必须一处错误都没有。
第 1 步，运行 node ${D}/view.js ${p.id} > ${w}/view.txt；一次并行读齐：写法 ${S}/tools/en_guide.md；稿子 ${w}/view.txt（文件大时用 offset 分段并行读完）。
第 2 步，逐题审。先遮住精讲自己做一遍，再把自己当成基础最弱、什么都不懂的初中生去读每一句，查这些：
　· 线索是不是真正决定答案的那几个词，有没有更关键的漏掉，有没有凑数的；两边的词意思是不是真的对应，中文对得准不准。
　· 每个“它、这、那、他们、it、this、they”读的人能不能立刻知道指哪个词；说的位置（上一句、下一句、第几段）对不对。
　· 有没有要读者自己补一步才能懂的地方；有没有行话；有没有说得比原文更满、和原文不符的话。
　· 错误选项的理由是不是针对这一项，原文实际怎么说写清了没有。
　· 完形：词性是不是填进本句时的词性；动词的时态、变形说得对不对；例句有没有语法错误、是不是地道英语、语境贴不贴这篇文章；例句译文准不准，{} 括出的字是不是正好对应这个词；四个词的意思有没有说错。
　· 考点、易错、生词对应（zw）有没有错。
第 3 步，把所有要改的写进 ${w}/fix2.js：module.exports = { "32.m.0.4": "新的说明", "32.w.A": "…", "51.w.B.2": "新例句", "zw|sec-a|3|word": "…" }（键是路径，值是新内容，null 表示删掉），运行 node ${D}/merge.js ${p.id} fix; cd ${S} && node tools/check_en.js ${p.id}，必须通过。
${RULE}
交回结构化结果，fixed 里写清每一处修改。`, { label: `核对:${p.id}`, phase: '核对', schema: REPORT, agentType: 'jingjiang' }).then((v) => ({ id: p.id, write: r, verify: v }))
  },
)
