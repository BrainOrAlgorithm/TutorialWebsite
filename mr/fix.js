export const meta = {
  name: 'math-fix',
  description: '数学已有的精讲：按最严的清楚标准改一遍，并补上读题标色',
  phases: [{ title: '审改' }],
}
const D = '/tmp/claude-0/s/505180673132/scratchpad/mr', S = '/home/user/tw-site'
const REPORT = {
  type: 'object',
  properties: {
    questions: { type: 'integer' }, changed: { type: 'integer', description: '除 keys 外还改了讲解的题数' }, checkPassed: { type: 'boolean' },
    wrong: { type: 'array', items: { type: 'string' }, description: '原来讲错的（答案、算式、依据、图），每条：题号 + 错在哪 + 改成什么；没有就空' },
    unclear: { type: 'array', items: { type: 'string' }, description: '改得最多的 5 处不清楚的地方，每条一句话' },
    doubtfulOfficial: { type: 'array', items: { type: 'string' }, description: '题号 + 原卷题目、图或给定答案哪里可疑' },
    unsure: { type: 'array', items: { type: 'string' } },
  },
  required: ['questions', 'changed', 'checkPassed', 'wrong', 'unclear', 'doubtfulOfficial', 'unsure'],
}
const list = (typeof args === 'string' ? JSON.parse(args) : args) || []
return await parallel(list.map((p) => () => agent(`你是最严格的数学审稿人。济南${p.grade || '九年级'}数学试卷 ${p.id} 的逐题精讲已经写好，但写得早，还没有按现在的标准过一遍。把它改到一处错误都没有，而且基础最弱的学生也能一眼看懂。
第 1 步，一次并行读齐：写作要求 ${S}/tools/analysis_guide_math.md；${D}/${p.id}/review.txt（每题先是原题和给定答案，▶后面是现有精讲；太长就分几段并行读完）；图解 ${p.sol.map((n) => `${D}/${p.id}/sol_${n}.png`).join('、') || '（没有）'}${p.exam ? `；原卷配图 ${p.exam.map((n) => `/tmp/claude-0/s/505180673132/scratchpad/roll/${p.id}/fig_${n}.png`).join('、')}` : ''}。
${p.exam ? '　这套精讲现在一张图解都没有：照写作要求里“必须配图”的规定，给几何、函数压轴、动点、折叠、作图、统计等题补画 figures（先看原卷配图，位置和字母要和原图一致），画完按写作要求里的办法看一遍图再交。\n' : ''}第 2 步，逐题审：先自己做一遍（能算的用 python3 验），再看精讲。
　· 每道题都补 keys（读题标色）；步骤多于一步的写 crux；有算式结果的写 end。
　· 把自己当成什么都不懂的学生逐句读：指代不清、跳步、数字没有来历、术语没解释、图上说的线和字母找不到的，改写。
　· 重复的删掉：和步骤说同样话的选项理由改成只说这一项错在哪里、学生怎样会算成它；“对照选项”这种空步骤并掉；把步骤重抄一遍的 check、学生做不出来的 check（“用精确图验证”“程序验算”“取近似值作图”）改成学生能做的检验，验不出新东西就写 null 删掉；idea 不再复述 keys 里说过的条件。
　· 已经写得好的句子不动，不为改而改。
第 3 步，把所有修改写成一个文件 ${D}/${p.id}/patch.js：module.exports = { "题号": { 只写要改的字段 } }。题号照 review.txt 每题【】里的写法。steps 写成 { "3": { work: [...], why: "...", title: "..." } } 只改第 3 步（work 要给出这一步的完整数组），要增删步骤就写整个数组；options 写成 { "A": "新理由" }；字段写 null 表示删掉；keys 的 at 里引用的文字要和改后的步骤一字不差。图有错或文字压线，改 figures（整个数组）；图没问题就不写 figures。改过或新画的图都要看一遍：node ${D}/figs.js ${D}/${p.id}/patch.js ${D}/${p.id}/new.png，再读这张图，看字母压不压线、位置对不对、有没有出画布。
第 4 步，在 ${S} 运行：node tools/merge_solution.js ${p.id} ${D}/${p.id}/patch.js && node tools/check_analysis.js ${p.id}
　✗ 必须改到通过（改 patch.js 后重跑；增删过步骤的题，第二次合并时要写整个 steps 数组）；？是疑点，“算出来不相等”逐条看，答案写法和给定答案只是格式不同的不用管。
省着用：同一份资料只读一次；中途不写说明；不打开浏览器截图；只通过 patch.js 改这一套卷子，不 commit、不 push、不用 git stash，不启停服务，不删除任何文件，临时文件只放在 ${D}/${p.id}。
交回结构化结果。`, { label: `审改:${p.id}`, phase: '审改', schema: REPORT, agentType: 'jingjiang' }).then((r) => ({ id: p.id, ...r }))))
