p='/tmp/claude-0/s/505180673132/scratchpad/ta/gfill.js'; s=open(p,encoding='utf-8').read()
s=s.replace("const go = process.argv[2] === 'go';","const go = process.argv[2] === 'go';\nconst HAND = fs.existsSync(__dirname + '/hand.json') ? JSON.parse(fs.readFileSync(__dirname + '/hand.json', 'utf8')) : {};")
s=s.replace("for (const q of s.questions) {\n      const k","const gv = {}; for (const q of s.questions) { const g = String(q.stem).match(/_{3,}\\s*(\\([^)]+\\))/); gv[q.num || q.id] = g ? ' ' + g[1] : ''; }\n    for (const q of s.questions) {\n      const k")
s=s.replace("`(${j}) ______`));","`(${j}) ______${gv[j] || ''}`));")
s=s.replace("`（${j}）______`) + zh","`（${j}）______${gv[j] || ''}`) + zh")
s=s.replace("const bad = cuts","const H = (HAND[id] || {})[k]; if (H) for (const [a, b] of H) { if (zh.split(a).length !== 2) console.log('手填对不上', k, a); zh = zh.replace(a, b); }\n      zh = zh.replace(/(______ \\([A-Za-z -]+\\))(?=[\\u4e00-\\u9fff])/g, '$1 ');\n      const bad = !H && cuts")
s=s.replace("  if (go) {","  for (const s of X.P.sections) for (const q of s.questions || []) { const z = (HAND[id] || {})['q' + (q.num || q.id)]; if (z) { q.stemZh = z; n++; } }\n  if (go) {")
open(p,'w',encoding='utf-8').write(s)
import json
H={
"jn-9-zhongkao-eng-2025":{"71":[["2004 年","______ 2004 年"]],"72":[["2004 年","（71）______ 2004 年"]],"75":[["和世界各地的","和世界各地（around ______ world）的"]],
 "q76":"A：学校几点开始上课？\nB：______。","q77":"A：______？\nB：六个。我爱我的大家庭。","q78":"A：陈洁在哪里？\nB：在音乐教室。______。","q79":"A：埃里克是怎么到剧院的？\nB：______。","q80":"A：______？\nB：是的。它们棒极了！"},
"jn-9-eng-a-lixia-fin-2026":{"71":[["互相学习","互相学习（learn ______ each other）"]],
 "q76":"A：______？\nB：是的。不过现在她的头发是短的。","q77":"A：毕业典礼我应该穿什么？\nB：______。","q78":"A：看！______。\nB：说到保持学校干净，他真是很负责。","q79":"A：______？\nB：它们一定是玛丽的。她现在正在找自己的。","q80":"A：______？\nB：木头。它们在我们的日常生活中很常见。"},
"jn-9-eng-b-licheng-ym1-2026":{"q76":"A：汤姆，你怎么了？\nB：______。","q77":"A：昨天天气怎么样？\nB：______。所以，我在雨中开心地玩。","q78":"A：______？\nB：它一定是莉莉的。她真的很喜欢运动。","q79":"A：你哥哥（或弟弟）最喜欢的科目是什么？\nB：______。","q80":"A：______？\nB：是的。我去年去了那里。"},
"jn-9-eng-b-gaoxin-ym1-2026":{"67":[["在田里干活","在田里（in ______ fields）干活"]],"73":[["特别擅长画马","特别擅长（be good ______）画马"]],
 "q76":"A：这是什么？\nB：______。","q77":"A：你上周末做了什么？\nB：______。","q78":"A：______？\nB：因为她觉得它们很可爱。","q79":"A：莉莉，昨晚八点你为什么没接我的电话？\nB：______。","q80":"A：______？\nB：是的。他去年去那里参观过。"}}
json.dump(H,open('/tmp/claude-0/s/505180673132/scratchpad/ta/hand.json','w'),ensure_ascii=False,indent=1)
