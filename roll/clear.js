export const meta = {
  name: 'clarity-review',
  description: '按“零基础也能一眼看懂”的标准，重读已完成的语文、物理精讲',
  phases: [{ title: '重读' }],
}
const D = '/tmp/claude-0/s/505180673132/scratchpad/roll', S = '/home/user/tw-site'
const R = { type: 'object', properties: { papers: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, checkPassed: { type: 'boolean' }, errors: { type: 'array', items: { type: 'string' }, description: '发现并改正的事实错误，每条一句话' }, clarity: { type: 'integer', description: '为了更清楚改写了几处' }, unsure: { type: 'array', items: { type: 'string' } } }, required: ['id', 'checkPassed', 'errors', 'clarity', 'unsure'] } } }, required: ['papers'] }
const G = (typeof args === 'string' ? JSON.parse(args) : args) || []
return await parallel(G.map((g) => () => agent(`你是最严格的审稿人。下面几套试卷的逐题精讲已经写完、核对过，现在按更高的标准重读：一点基础都没有、不愿意动脑子的学生，看每一句都不会问“谁？哪个？哪一段？为什么？”。
试卷：${g.ids.join('、')}
第 1 步，一次并行读齐：写作要求 ${S}/tools/analysis_guide_${g.sub}.md（重点是“清楚的标准”）；每套的 ${D}/<试卷 id>/review.txt（每题先是原题和官方答案，▶后面是精讲；文件大时分段并行读完）。
第 2 步，逐题逐句读，找出这些地方：
　· “它、他、这、那、其、此、前者、后者、两者、这里”读的人不能立刻确定指谁的，改成写出名字；
　· 跳了步、少了原因的，补上；没解释的术语，加上一句解释；
　· ${g.sub === 'cn' ? '判断没有写明依据是第几段（材料几、第几联）哪几个字的，补上位置并用引号引出原文关键词，必须和原文一字不差' : '图上的位置、哪个灯哪个电阻、哪一段图线没说清的，写清楚；公式里字母代表什么、数从哪里来没写的，补上'}；
　· 选项的理由没有对着这一项的原话说的，改到对着说；
　· 顺带发现的任何事实错误、错别字、前后不一致，一并改正。
　已经清楚的句子不要动，不要为了改而改，不要写长。答题用的 answer 只在有错时改。
第 3 步，每套写一个 python 脚本（放在 ${D}/<试卷 id>/clear.py），用“旧句子 → 新句子”的办法改 ${S}/analysis/<试卷 id>.js，每条旧句子必须正好出现一次，否则报出来再改对。然后在 ${S} 运行 node tools/check_analysis.js <试卷 id>，✗ 必须改到通过。
省着用：同一份资料只读一次，不截图，不翻其他试卷，中途不写说明；只改这几个精讲文件，不 commit、不 push、不用 git stash，不启停服务。
交回结构化结果。`, { label: `重读:${g.ids.length}套${g.sub === 'cn' ? '语文' : '物理'}`, phase: '重读', schema: R, agentType: 'jingjiang' })))
