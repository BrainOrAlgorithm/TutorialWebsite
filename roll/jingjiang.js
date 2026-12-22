export const meta = {
  name: 'jingjiang-batch',
  description: '逐题精讲：每套一人写、一人核对；资料先整理好，程序先查一遍',
  phases: [{ title: '写' }, { title: '核对' }],
}
const D = '/tmp/claude-0/s/505180673132/scratchpad/roll', S = '/home/user/tw-site'
const REPORT = {
  type: 'object',
  properties: {
    questions: { type: 'integer' }, checkPassed: { type: 'boolean' },
    doubtfulOfficial: { type: 'array', items: { type: 'string' }, description: '题号 + 官方答案或题目哪里可疑 + 理由' },
    fixed: { type: 'array', items: { type: 'string' }, description: '核对时改正的：题号 + 原来错在哪 + 改成什么，每条一句话' },
    unsure: { type: 'array', items: { type: 'string' }, description: '仍没有把握的，每条一句话' },
    essayTitle: { type: 'string' },
  },
  required: ['questions', 'checkPassed', 'doubtfulOfficial', 'unsure'],
}
const RULE = '省着用：同一份资料、同一张图只看一次；能一起看的在同一条消息里并行读；不要另外截整卷的图，不要翻其他卷子的精讲；中途不写说明。只改这一个精讲文件，不 commit、不 push、不用 git stash，不启停服务，不删除任何文件，临时文件只放在这套卷子的工作目录。'
const G = { 物理: 'phy', 化学: 'phy', 数学: 'math', 语文: 'cn', 历史: 'phy', 生物: 'phy', 地理: 'phy' }
// 这几科没有单独的写作要求，格式和清楚的标准照物理那份，科目特点写在这里
const NOTE = {
  化学: '写作要求按物理那份写的，格式和“清楚的标准”完全照用；化学特点：方程式要配平、写清条件和 ↑↓，用 $\\mathrm{…}$ 写化学式（下标、上标都对）；反应现象、物质颜色、仪器名称用课本说法；计算题按“设未知数 → 写方程式 → 找质量关系 → 列比例 → 求解 → 答”分步。',
  历史: '写作要求按物理那份写的，格式、keys 和“清楚的标准”照用；这一科没有公式：步骤写成“材料里的哪几个字 → 说明什么 → 对应课本哪段史实 → 得出答案”。年代、人物、条约内容、事件的先后和因果必须准确，写课本的定论，不评价。选项的理由写清这一项说的是哪件事、发生在什么时候、为什么不合题意（有的说法本身是对的，只是和材料不符：correct 写 true，理由里说明为什么不选）。材料题每一问写明从第几则材料的哪句话得到，答案分点。keys 的 q 抄材料里的关键词。不需要图解。',
  生物: '写作要求按物理那份写的，格式、keys 和“清楚的标准”照用；步骤写成“看图认结构（写明图中几号、在什么位置、是什么）→ 想它的功能或过程 → 得出答案”。结构名称、功能、过程用课本说法；实验题写清变量、对照、为什么这样做；遗传题写出遗传图解的每一步。图能看清就不用另画图解，只有遗传图解、血液循环路线这类不画讲不清的才画。',
  地理: '写作要求按物理那份写的，格式、keys 和“清楚的标准”照用；步骤写成“读图（图例、经纬度、方向、比例尺、等高线数值，写明看图上哪里）→ 联系课本知识 → 得出答案”。地名、山脉、河流、气候类型、省份必须准确；从图上读出来的写“图上……”，课本知识写“课本知识：……”。不需要另画图解，除非不画讲不清。',
}
const list = (typeof args === 'string' ? JSON.parse(args) : args) || []
return await pipeline(
  list,
  (p) => {
    const g = G[p.sub], w = `${D}/${p.id}`
    return agent(`为济南${p.grade || '九年级'}${p.sub}试卷 ${p.id} 写逐题精讲。
第 1 步，一次并行读齐：写作要求 ${S}/tools/analysis_guide_${g}.md；原卷 ${w}/exam.txt；配图 ${p.figs.length ? p.figs.map((n) => `${w}/fig_${n}.png`).join('、') : '（这套没有配图）'}。
${NOTE[p.sub] ? `科目说明：${NOTE[p.sub]}\n` : ''}第 2 步，逐题独立做出答案${p.sub === '数学' ? '（每个能算的结果都用 python3 的 sympy 或坐标法验一遍，验算脚本放在工作目录；图解的坐标也由脚本算出、由脚本生成 svg）' : '（电路逐根线看，读数看清分度值，计算验算一遍）'}，然后一次写成 ${S}/analysis/${p.id}.js，覆盖全部题目。
第 3 步，在 ${S} 运行：node tools/check_analysis.js ${p.id}; node tools/analysis_kit.js review ${p.id} ${w}
　✗ 必须改到通过；？是疑点，逐条判断：答案和官方不一致的，重新做一遍，弄清是谁错；官方确有问题时 answer 写官方答案，stemIssue 写明。
第 4 步，看生成的 ${w}/sol_*.png（有图解时），线、方向、文字有问题就改，改过的图再看一次。
${RULE}
交回结构化结果。`, { label: `写:${p.id}`, phase: '写', schema: REPORT, agentType: 'jingjiang' })
  },
  (r, p) => {
    if (!r) return null
    const g = G[p.sub], w = `${D}/${p.id}`
    return agent(`你是最严格的审稿人，核对济南${p.grade || '九年级'}${p.sub}试卷 ${p.id} 的逐题精讲 ${S}/analysis/${p.id}.js。它必须一处错误都没有，而且基础最弱的学生也能看懂。
第 1 步，在 ${S} 运行 node tools/check_analysis.js ${p.id}; node tools/analysis_kit.js review ${p.id} ${w}
第 2 步，一次并行读齐：写作要求 ${S}/tools/analysis_guide_${g}.md；${w}/review.txt（每题先是原题和官方答案，▶后面是精讲）；配图 ${p.figs.length ? p.figs.map((n) => `${w}/fig_${n}.png`).join('、') : '（没有）'}；第 1 步输出里列出的图解 sol_*.png。
${NOTE[p.sub] ? `科目说明：${NOTE[p.sub]}\n` : ''}第 3 步，逐题审：先只看题目自己做一遍，再看精讲。查这些：
　· 答案、计算、单位、方向、读数；每个选项的理由是不是针对这一项的原话，有没有说得比事实更满；前提有没有漏写。
　· 图解：电流方向从电源正极逐段走一遍，箭头、力臂、光路、标注和原图是否一致。
　· 读题标色 keys：抄的是不是题干里最要紧的词，m 有没有说清“能推出什么”，at 标的地方是不是真的用到了这个条件；关键一步 crux 选得对不对。
${p.sub === '数学' ? '　· 数学：每一步用 python3 验算；几何题在图上逐点核对位置和字母；有没有漏掉的情况、漏写的依据；方法有没有超出这个年级；同一个意思有没有重复说。' : p.sub !== '语文' ? '　· 知识点是不是最贴合这一题，有没有只给公式不解释；步骤是不是学生照着就能写出来。' : '　· 引文和原文是否一字不差，段落号对不对，字音字形、作者出处、典故、译文是否准确；主观题要点有没有遗漏、重复、答到题干已经排除的内容；译文、字词解释、答案前后是否一致。\n　· 作文：切不切题，时间、数字、位置、动作前后对不对得上，合不合常识；每条点评说的内容段落里是否真有；字数和提纲是否相符；文笔不够好就改写。'}
　· 把自己当成什么都不懂的学生，从头到尾再读一遍，按写作要求里“清楚的标准”逐句查：每个“它、他、这、那、其、前者、后者”能不能立刻知道指谁；有没有跳步；有没有没解释的术语；位置、图上的点说清没有。不清楚的一律改写。
第 4 步，把要改的地方集中成一个 python 脚本一次改完，再跑一遍第 1 步的命令；改过图解的再看一次图。
${RULE}
交回结构化结果，fixed 里写清每一处修改。`, { label: `核对:${p.id}`, phase: '核对', schema: REPORT, agentType: 'jingjiang' }).then((v) => ({ id: p.id, write: r, verify: v }))
  },
)
