export const meta = {
  name: 'analysis-zhongkao-batch2',
  description: '语文、物理中考真题逐题精讲：每套一人撰写，另一人独立重做并核对修正',
  phases: [{ title: 'Write', detail: '逐题撰写精讲' }, { title: 'Verify', detail: '独立重做、逐题核对并修正' }],
}
const PAPERS = [
  { id: 'jn-9-zhongkao-cn-2024', sub: '语文' },
  { id: 'jn-9-zhongkao-phy-2024', sub: '物理' },
  { id: 'jn-9-zhongkao-phy-2023', sub: '物理' },
  { id: 'jn-9-zhongkao-phy-2022', sub: '物理' },
]
const D = '/tmp/claude-0/s/505180673132/scratchpad/roll'
const REPORT = {
  type: 'object',
  properties: {
    questions: { type: 'integer', description: '写了或核对了多少题' },
    checkPassed: { type: 'boolean', description: 'check_analysis.js 是否通过' },
    doubtfulOfficial: { type: 'array', items: { type: 'object', properties: { num: { type: 'string' }, why: { type: 'string' } }, required: ['num', 'why'] } },
    changes: { type: 'array', items: { type: 'object', properties: { num: { type: 'string' }, was: { type: 'string' }, now: { type: 'string' } }, required: ['num', 'was', 'now'] } },
    unsure: { type: 'array', items: { type: 'string' } },
    essayTitle: { type: 'string' },
  },
  required: ['questions', 'checkPassed', 'doubtfulOfficial', 'unsure'],
}
return await pipeline(
  PAPERS,
  (p) => agent(`为济南${p.sub}试卷 ${p.id} 撰写逐题精讲。先完整阅读 ${D}/BRIEF.md 并严格照做，再读对应的${p.sub}样例文件，然后读原卷、看图、逐题独立解答，最后写出 /home/user/tw-site/analysis/${p.id}.js。覆盖全部题目，不能漏题。交回结构化结果。`,
    { label: `write:${p.id}`, phase: 'Write', schema: REPORT }),
  (r, p) => r && agent(`独立核对济南${p.sub}试卷 ${p.id} 的逐题精讲。先完整阅读 ${D}/VERIFY.md 和 ${D}/BRIEF.md 并严格照做。要核对的文件：/home/user/tw-site/analysis/${p.id}.js。先自己做题，再对照，发现问题直接改文件。交回结构化结果，changes 里写清每一处修改。`,
    { label: `verify:${p.id}`, phase: 'Verify', schema: REPORT }).then((v) => ({ id: p.id, write: r, verify: v })),
)