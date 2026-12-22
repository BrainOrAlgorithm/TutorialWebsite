export const meta = { name: 'probe-worker-size', description: '比较几种写手的固定开销', phases: [{ title: 'Probe' }] }
phase('Probe')
return await parallel(['general-purpose', 'claude', 'Plan'].map((t) => () => agent('运行 `echo ok`，然后只回答 ok。', { agentType: t, label: t, effort: 'low' })))
