export const meta = {
  name: 'add-keys',
  description: '给已经写好的物理、语文精讲补上读题标色',
  phases: [{ title: '补标色' }],
}
const D = '/tmp/claude-0/s/505180673132/scratchpad/roll', S = '/home/user/tw-site'
const REPORT = { type: 'object', properties: { papers: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, questions: { type: 'integer' }, checkPassed: { type: 'boolean' } }, required: ['id', 'questions', 'checkPassed'] } }, problems: { type: 'array', items: { type: 'string' }, description: '补的时候发现原来的精讲有错或讲不清：试卷 + 题号 + 问题；没有就空' } }, required: ['papers', 'problems'] }
const list = (typeof args === 'string' ? JSON.parse(args) : args) || []
return await parallel(list.map((g) => () => agent(`给下面这些已经写好、核对过的${g.sub}精讲补上“${g.sub === '语文' ? '审题' : '读题'}标色”（keys、crux、end），别的内容不动：${g.ids.join('、')}。
先读一次 ${S}/tools/analysis_guide_${g.sub === '语文' ? 'cn' : 'phy'}.md 里“${g.sub === '语文' ? '审题' : '读题'}标色 keys”那一节（只读这一节）。然后逐套做：
1. 读 ${D}/<试卷 id>/review.txt（每题先是原题和官方答案，▶后面是现有精讲）。
2. 写 ${D}/<试卷 id>/keys.js：module.exports = { "题号": { keys: [...], crux: 2, end: [3, "…"] } }，每道题都写；题号照【】里的写法，at 和 end 引用的文字照抄现有步骤、选项理由里的原文，一字不差。${g.sub === '语文' ? '默写题、纯字音字形题只写 1 条最要紧的词就行；作文题不写。' : 'JS 字符串里反斜杠写两个。'}
3. 在 ${S} 运行 node tools/add_keys.js <试卷 id> ${D}/<试卷 id>/keys.js && node tools/check_analysis.js <试卷 id>，✗ 必须改到通过（改 keys.js 后重跑）。
要求：q 抓的是学生最容易看漏、又最要紧的词；m 说清“能推出什么、要我们做什么”，基础最弱的学生也能懂；at 只标真正用到的地方。发现原来的精讲讲错了，记进 problems，不要自己改。
省着用：资料只读一次，中途不写说明，不截图；不 commit、不 push、不用 git stash。交回结构化结果。`, { label: `标色:${g.ids[0]} 等 ${g.ids.length} 套`, phase: '补标色', schema: REPORT, agentType: 'jingjiang' })))
