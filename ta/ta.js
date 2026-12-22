export const meta = {
  name: 'english-translation-audit',
  description: '英语译文逐句核对：每套两个人各自独立查，第二个人裁定后写进试卷',
  phases: [{ title: '第一遍' }, { title: '第二遍和裁定' }],
}
const D = '/tmp/claude-0/s/505180673132/scratchpad/ta', S = '/home/user/tw-site'
const ONE = { type: 'object', properties: { count: { type: 'number' }, paperTypos: { type: 'array', items: { type: 'string' } }, unsure: { type: 'array', items: { type: 'string' } } }, required: ['count', 'paperTypos', 'unsure'] }
const TWO = { type: 'object', properties: {
  applied: { type: 'boolean' }, checkEn: { type: 'string', description: 'check_en 的结果；没有精讲写“没有精讲”' },
  onlyMine: { type: 'number', description: '自己查到、第一个人没查到、最后改了的条数' }, rejected: { type: 'array', items: { type: 'string' }, description: '第一个人提了、没有采用的：编号 + 理由，一句话' },
  followUps: { type: 'array', items: { type: 'string' }, description: '跟着改了哪些讲解' }, paperTypos: { type: 'array', items: { type: 'string' } }, unsure: { type: 'array', items: { type: 'string' } } },
  required: ['applied', 'checkEn', 'onlyMine', 'rejected', 'paperTypos', 'unsure'] }
const RULE = '省着用：同一份资料只读一次，能一起读的并行读；不翻别的试卷，不截图；中途不写说明。不 commit、不 push、不用 git stash，不启停服务，不删除任何文件（自己写的临时文件也留着）。'
const list = (typeof args === 'string' ? JSON.parse(args) : args) || []
return await pipeline(
  list,
  (p) => agent(`你是最严格的英语译审。逐句核对试卷 ${p.id} 的全部译文、生词、题目选项和例句，把错的找出来。
第 1 步，一次并行读：标准 ${D}/rule.md；清单 ${D}/${p.id}/view.txt（长的话分段读，要读完）。
第 2 步，每篇先通读英文弄懂，再一句一句、一个词一个词对着中文查，每一条都要查到，不能抽查。
第 3 步，用 Write 写 ${D}/${p.id}/a.json：真正有错的写改法，标着【待补】的全部补上译文，写法照标准最后两节；一处都没有就写 []。${p.note ? '\n另外：' + p.note : ''}
${RULE}
交回结构化结果。`, { label: `查:${p.id}`, phase: '第一遍', schema: ONE, agentType: 'jingjiang' }),
  (r, p) => agent(`你是最严格的英语译审，负责试卷 ${p.id} 译文的第二遍独立核对和最后裁定。
第 1 步，一次并行读：标准 ${D}/rule.md；清单 ${D}/${p.id}/view2.txt（只有句子、题目和选项，长的话分段读，要读完）。先不要看别人的意见。
第 2 步，每篇先只看中文，想一想：一个不懂英文的学生会读成什么意思、哪里会读糊涂；再对着英文看这个意思是不是英文说的，每一句都查。把自己查到的错记下来。
第 3 步，读 ${D}/${p.id}/a.json（第一个人查到的错；里面的生词和例句在清单里没有，可以用 grep 到 ${D}/${p.id}/view.txt 里看）。每一条都自己重新判断：真的错、改法也准，才采用；只是换个说法的不采用；改法不好的换成更好的；补译的每一条都对着英文查，要和同一句的译文用词一样。
第 4 步，把最后要改的（采用的加上自己查到的）写成 ${D}/${p.id}/fix.json，运行 node ${D}/apply.js ${p.id}，直到显示 ✓（✗ 是没有写入，改好再运行；显示 ✓ 以后不能再运行；一处都不用改就写 []，不用运行）。
第 5 步，如果有 ${S}/data/en/${p.id}.js：运行 cd ${S} && node tools/check_en.js ${p.id}，把因为译文改了而对不上的地方改掉；再用 grep 看讲解里有没有引用被改掉的旧译文，有就一起改成新的，讲解的意思也要跟着对。最后再运行一次，直到是 ✓。没有这个文件时，只用 grep 查作文指导（writingGuide）有没有引用被改掉的旧译文，有就用 Edit 一起改；各题旧的 analysis、handout 和语法说明马上会整套重写，不用查也不用改。${p.after ? '\n另外：' + p.after : ''}
${RULE}
交回结构化结果。`, { label: `裁定:${p.id}`, phase: '第二遍和裁定', schema: TWO, agentType: 'jingjiang' }).then((v) => ({ id: p.id, first: r, second: v })),
)
