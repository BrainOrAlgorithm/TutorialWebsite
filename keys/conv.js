// 两套老格式语文卷 → 标准格式：文章单独成篇，翻译、默写拆成小题；最后核对题面的字一个不少
const fs = require('fs'), vm = require('vm'), R = '/home/user/tw-site/', KEEP = '/tmp/claude-0/s/505180673132/scratchpad/keys/old/';
fs.mkdirSync(KEEP, { recursive: true });
function load(id) { const k = KEEP + id + '.js'; if (!fs.existsSync(k)) fs.copyFileSync(R + 'papers/' + id + '.js', k); const w = { EXAM_PAPERS: [] }; w.window = w; vm.runInNewContext(fs.readFileSync(k, 'utf8'), w); return w.EXAM_PAPERS[0]; }
const lines = (t) => t.split('\n').map((x) => x.trim()).filter(Boolean);
const P = (x) => `<kai>    ${x}</kai>`, H = (x) => `<center><hei>${x.replace(/\*\*/g, '')}</hei></center>`, C = (x) => `<center><kai>${x}</kai></center>`, M = (x) => `<hei>${x.replace(/\*\*/g, '').replace(/：$/, '')}</hei>`;
const sup = (x) => x.replace(/(?!^)([①②③④⑤⑥⑦⑧])/g, '<sup>$1</sup>');
const swap = (s, L) => { for (const [a, b] of L) { const n = s.split(a).length - 1; if (n !== 1) throw new Error(`“${a}”出现 ${n} 次`); s = s.replace(a, b); } return s; };
function make(id, meta, build) {
  const p = load(id), Q = Object.fromEntries(p.sections.flatMap((s) => s.questions).map((q) => [q.id, q]));
  const stem = (k) => Q[k].prompt.split('\n').filter((x) => x.trim());
  const q = (k, num, st, o = {}) => ({ num, points: o.points || Q[k].score, ...(o.mode ? { mode: o.mode } : {}), ...(Q[k].visual || Q[k].visualId ? { visual: Q[k].visual || Q[k].visualId } : {}), stem: `（${o.points || Q[k].score}分）${st}`, ...(Q[k].options ? { options: o.options || Q[k].options } : {}), answer: o.answer || Q[k].answer, analysis: o.analysis || Q[k].explanation });
  const sections = build({ Q, q, stem }), last = sections.at(-1);
  const out = { id, ...meta, sections };
  const n = (s) => String(s).replace(/<[^>]+>/g, '').replace(/\*\*/g, '').replace(/[\s]/g, '');
  const now = n(sections.map((s) => [s.instruction, s.passageTitle, [].concat(s.passage || '').join(''), ...(s.questions || []).flatMap((x) => [x.stem, ...(x.options || [])])].join('')).join(''));
  const miss = []; for (const x of Object.values(Q)) for (const l of [...lines(x.prompt), ...(x.options || [])]) for (const seg of n(l).split(/[，。；：、！？“”（）()【】\[\]_]+/)) if (seg.length > 1 && !now.includes(seg)) miss.push(x.id + ' ' + seg);
  fs.writeFileSync(R + 'papers/' + id + '.js', `/** ${meta.title}（按原卷题序整理：文章单独成篇，翻译和默写按小题分列） */\nwindow.JINAN_PAPERS = window.JINAN_PAPERS || [];\nwindow.JINAN_PAPERS.push(${JSON.stringify(out, null, 2)});\n`);
  console.log(id, '小题', sections.flatMap((s) => s.questions || []).length, '没找到的字：', miss.join(' ¦ ') || '无');
}
const dict = (q, k, parts, ans, e) => parts.map((t, i) => q(k, `14(${i + 1})`, t, { points: ans[i].split('，').length > 1 ? 2 : 1, answer: ans[i].includes('，') ? `${ans[i]}|${ans[i].replace('，', ',')}` : ans[i], analysis: e }));

make('jn-9-chi-b-laiwu-mock1-2026', { title: '2026年济南市莱芜区九年级中考一模语文真题卷（2025-2026学年）', shortTitle: '2026莱芜九下语文一模', stage: 'zhongkao', stageLabel: '济南中考 · 初中', grade: '九年级', term: '中考一模', subject: '语文', year: '2026', schoolYear: '2025-2026学年第二学期', district: '莱芜区', examType: '一模', totalScore: 150, duration: 120, examTime: '120 分钟（满分 150 分）' }, ({ Q, q, stem }) => {
  const s1 = stem('q1'), a = s1.indexOf('【文段】'), body = s1.slice(a + 1, -1), wy = stem('q6'), poem = stem('q12'), t16 = stem('q16'), t19 = stem('q19'), t23 = stem('q23');
  const pas = swap(body.map(P).join('\n'), [['最真实的模样', '最真实的<dot>模</dot>样'], ['拾级而上', '<dot>拾级</dot>而上'], ['洋溢着', '<dot>洋溢</dot>着'], ['炽热的激情', '<dot>炽</dot>热的激情'], ['<u>', '<wavy>'], ['</u>', '</wavy>']]);
  const wen = wy.slice(1, -2).map((x) => sup(x)), zhu = wy.at(-2);
  const W = swap(wen.map(P).join('\n'), [['欲负而走', '欲<dot>负</dot>而走'], ['或言君仁', '<dot>或</dot>言君仁'], ['座殆尚在', '座<dot>殆</dot>尚在'], ['文侯微翟黄', '文侯<dot>微</dot>翟黄']]).split('\n').concat(`<kai>${zhu}</kai>`);
  const s9 = stem('q9'), s10 = stem('q10'), a10 = Q.q10.answer.split('\n'), d14 = Q.q14.prompt.split('\n').filter(Boolean);
  const T = d14.at(-1), cut = T.replace('。望洞庭', '。\n望洞庭').replace('；登楼远眺', '；\n登楼远眺').replace('；行至山径', '；\n行至山径').replace('；远望潼关', '；\n远望潼关').replace('；客居北固', '；\n客居北固').split('\n');
  if (cut.length !== 6) throw new Error('默写没切成 5 句');
  const nf = t16.slice(1, -1).map((x) => (/^\*\*材料/.test(x) ? M(x) : P(x))), it = t19.slice(1, -1);
  return [
    { id: 'sec1-lang-mcq', title: '一、积累与运用 · 字音字形与成语（第1–2题，6分）', type: 'mcq', instruction: `${s1[0]}\n${s1[1].replace(/\*\*/g, '')}。${s1[2]}（本大题共16分）`, passageTitle: '【文段】', passage: pas.split('\n'), questions: [q('q1', 1, '文段中加点词的读音和书写，<dot>不正确</dot>的一项是', { options: ['A. <dot>模</dot>（mó）样', 'B. <dot>拾级</dot>', 'C. <dot>洋溢</dot>', 'D. <dot>炽</dot>（chì）热'] }), q('q2', 2, stem('q2')[0].replace(/^2\. /, ''))] },
    { id: 'sec1-lang-sub', title: '一、积累与运用 · 病句修改、对话补写与图片表达（第3–5题，10分）', type: 'fill', instruction: '', questions: [
      q('q3', 3, stem('q3').map((x) => x.replace(/^3\. /, '')).join('\n')),
      q('q4', 4, [stem('q4')[0].replace(/\*\*/g, ''), stem('q4')[1].replace(/^4\. |（3分）$/g, ''), ...stem('q4').slice(2).map((x) => `<kai>${x}</kai>`)].join('\n'), { mode: 'draw' }),
      q('q5', 5, [stem('q5')[0].replace(/\*\*/g, ''), stem('q5')[1].replace(/^5\. /, ''), stem('q5')[2].replace(/（4分）$/, '').replace('右侧图片', '图片')].join('\n'), { mode: 'draw' })] },
    { id: 'sec2-wy-mcq', title: '二（一）文言文阅读 · 《吕氏春秋》选择（第6–8题，9分）', type: 'mcq', instruction: '（一）文言文阅读（完成 6～11 题，共 21 分）', passageTitle: '《吕氏春秋》（节选）', passage: W, questions: [6, 7, 8].map((n) => q('q' + n, n, stem('q' + n).at(-1).replace(/^\d\. /, '').replace('加点词语', '<dot>加点词语</dot>'))) },
    { id: 'sec2-wy-sub', title: '二（一）文言文 · 断句、翻译与内容理解（第9–11题，12分）', type: 'fill', instruction: '', questions: [
      q('q9', 9, `${s9[0].replace(/^9\. |（2分）$/g, '')}（请填写两个字母标号）\n<kai>${s9[1].replace(/\[([A-E])\]/g, '<qbox>$1</qbox>')}</kai>`),
      ...[1, 2].map((n) => q('q10', `10(${n})`, `${s10[0].replace(/^10\. |（6分）$/g, '')}\n<kai>${s10[n].replace(/^（\d）/, '')}</kai>`, { points: 3, mode: 'draw', answer: a10[n - 1].replace(/^（\d）/, '') })),
      q('q11', 11, stem('q11')[0].replace(/^11\. |（4分）$/g, ''), { mode: 'draw' })] },
    { id: 'sec2-poem-mcq', title: '二（二）古诗词阅读 · 宋·陆游《幽居初夏》（第12题，3分）', type: 'mcq', instruction: '（二）古诗词阅读（完成 12～13 题，共 7 分）', passageTitle: '《幽居初夏》【宋】陆游', passage: poem.slice(1, -1).map((x, i) => (i === 0 ? H(x) : /^【注释】/.test(x) ? `<kai>${x}</kai>` : C(sup(x)))), questions: [q('q12', 12, poem.at(-1).replace(/^12\. /, '').replace('不正确', '<dot>不正确</dot>'))] },
    { id: 'sec2-poem-dict', title: '二（二）诗歌赏析与（三）古诗文默写（第13–14题，12分）', type: 'fill', instruction: '', questions: [q('q13', 13, stem('q13')[0].replace(/^13\. |（4分）$/g, ''), { mode: 'draw' }), ...dict(q, 'q14', cut.slice(1).map((x, i) => (i === 0 ? `请你将空缺处的古诗文名句补充完整。\n${cut[0]}\n${x}` : x)), ['气蒸云梦泽', '芳草萋萋鹦鹉洲', '山重水复疑无路，柳暗花明又一村', '河流大野犹嫌束，山入潼关不解平', '海日生残夜，江春入旧年'], Q.q14.explanation)] },
    { id: 'sec3-classics-mcq', title: '三、名著阅读 · 人物哭泣情节辨析（第15(1)题，3分）', type: 'mcq', instruction: stem('q15_1')[0].replace(/^15\. /, '') + '（共7分）', questions: [q('q15_1', '15(1)', stem('q15_1')[1].replace(/^（1）|（3分）$/g, '').replace('不正确', '<dot>不正确</dot>'))] },
    { id: 'sec3-classics-sub', title: '三、名著阅读 · 《水浒传》《简·爱》人物探究（第15(2)题，4分）', type: 'fill', instruction: '', questions: [q('q15_2', '15(2)', stem('q15_2').map((x) => (/^材料/.test(x) ? `<kai>${x}</kai>` : x.replace(/^15\.（2）|（4分）$/g, ''))).join('\n'), { mode: 'draw' })] },
    { id: 'sec4-nf-mcq', title: '四（一）非连续性文本 · 中国机器人产业（第16–17题，6分）', type: 'mcq', instruction: '（一）非连续性文本阅读（完成 16～18 题，共 12 分）', passageTitle: '中国机器人产业材料三则', passage: nf, questions: [q('q16', 16, t16.at(-1).replace(/^16\. /, '').replace('不正确', '<dot>不正确</dot>')), q('q17', 17, stem('q17')[0].replace(/^17\. /, ''))] },
    { id: 'sec4-nf-sub', title: '四（一）非连续性文本 · 建议题（第18题，6分）', type: 'fill', instruction: '', questions: [q('q18', 18, stem('q18')[0].replace(/^18\. |（6分）$/g, ''), { mode: 'draw' })] },
    { id: 'sec4-lit-mcq', title: '四（二）文学类文本 · 薛成荣《于三鞭》选择（第19题，3分）', type: 'mcq', instruction: '（二）文学类文本阅读（完成 19～22 题，共 19 分）', passageTitle: '《于三鞭》（作者：薛成荣）', passage: it.map((x, i) => (i === 0 ? H(x) : i === 1 ? C(x) : P(x))), questions: [q('q19', 19, t19.at(-1).replace(/^19\. /, '').replace('不正确', '<dot>不正确</dot>'))] },
    { id: 'sec4-lit-sub', title: '四（二）《于三鞭》句子赏析、词语含义与叙述效果（第20–22题，16分）', type: 'fill', instruction: '', questions: [q('q20', 20, `${stem('q20')[0].replace(/^20\. |（4分）$/g, '')}\n<kai>${stem('q20')[1]}</kai>`, { mode: 'draw' }), q('q21', 21, stem('q21')[0].replace(/^21\. |（6分）$/g, ''), { mode: 'draw' }), q('q22', 22, stem('q22')[0].replace(/^22\. |（6分）$/g, ''), { mode: 'draw' })] },
    { id: 'sec5-writing', title: '五、写作（第23题，60分）', type: 'writing', points: 60, passage: [t23[0], `<kai>    ${t23[1]}</kai>`, ...t23.slice(2)].join('\n\n'), modelEssay: Q.q23.answer, handout: { title: '写作指导', corePoints: [Q.q23.explanation], vocabulary: [], tips: '' } }];
});

make('jn-9-chi-b-huaiyin-mock1-2025', { title: '2025年济南市槐荫区九年级中考一模语文真题卷（2024-2025学年）', shortTitle: '2025槐荫九下语文一模', stage: 'zhongkao', stageLabel: '济南中考 · 初中', grade: '九年级', term: '中考一模', subject: '语文', year: '2025', schoolYear: '2024-2025学年第二学期', district: '槐荫区', examType: '一模', totalScore: 150, duration: 120, examTime: '120 分钟（满分 150 分）' }, ({ Q, q, stem }) => {
  const s1 = stem('q1'), a = s1.indexOf('【文段】'), wy = stem('q6'), poem = stem('q12'), t17 = stem('q17'), t20 = stem('q20'), t24 = stem('q24'), s9 = stem('q9'), s10 = stem('q10'), a10 = Q.q10.answer.split('\n');
  const pas = swap(s1.slice(a + 1, -1).map(P).join('\n'), [['青年人只要把青春奋斗融入党和人民的事业中，青春的能力才能充分迸发。', '<wavy>青年人只要把青春奋斗融入党和人民的事业中，青春的能力才能充分迸发。</wavy>'], ['一曲曲____的', '一曲曲________的']]);
  const W = swap(wy.slice(1, -1).map((x) => (/^【注释】/.test(x) ? `<kai>${x}</kai>` : P(sup(x)))).join('\n'), [['皆坐守陋室蓬蒿没户而志常充然', '<u>皆坐守陋室蓬蒿没户而志常充然</u>']]).split('\n');
  const T = stem('q14').at(-1), cut = T.split(/(?=奋斗，是)/); if (cut.length !== 7) throw new Error('默写没切成 7 句 ' + cut.length);
  const s4 = stem('q4'), s5 = stem('q5'), s15 = stem('q15'), s21 = stem('q21');
  return [
    { id: 'sec1-lang-mcq', title: '一、积累与运用 · 字音字形、成语与病句（第1–3题，9分）', type: 'mcq', instruction: `${s1[0]}\n${s1[1]}\n（本大题共16分）`, passageTitle: '【文段】', passage: pas.split('\n'), questions: [1, 2, 3].map((n) => q('q' + n, n, stem('q' + n).at(-1).replace(/^\d\. /, '').replace('不正确', '<dot>不正确</dot>'), n === 1 ? { options: ['A. 千帆<dot>竞</dot>发', 'B. 演<dot>译</dot>', 'C. <dot>炽</dot>（chì）', 'D. <dot>谆</dot>（zhūn）'] } : {})) },
    { id: 'sec1-lang-sub', title: '一、积累与运用 · 语句补写与采访词（第4–5题，7分）', type: 'fill', instruction: '', questions: [q('q4', 4, `${s4[0].replace(/^4\. /, '')}\n<kai>${s4[1]}</kai>`, { mode: 'draw' }), q('q5', 5, `${s5[0].replace(/^5\. /, '')}\n<kai>${s5[1]}</kai>`, { mode: 'draw' })] },
    { id: 'sec2-wy-mcq', title: '二（一）文言文阅读 · 宋濂赠序二则选择（第6–8题，9分）', type: 'mcq', instruction: `${wy[0]}（共21分）`, passageTitle: '【甲】《送东阳马生序》 【乙】《送天台陈庭学序》（节选）', passage: W, questions: [6, 7, 8].map((n) => q('q' + n, n, stem('q' + n).at(-1).replace(/^\d\. /, '').replace('不正确', '<dot>不正确</dot>'))) },
    { id: 'sec2-wy-sub', title: '二（一）文言文 · 断句、翻译与比较（第9–11题，12分）', type: 'fill', instruction: '', questions: [
      q('q9', 9, `${s9[0].replace(/^9\. /, '')}（请填写两个字母标号）\n<kai>${s9[1].replace(/ ([A-E]) /g, ' <qbox>$1</qbox> ')}</kai>`),
      ...[1, 2].map((n) => q('q10', `10(${n})`, `${s10[0].replace(/^10\. /, '')}\n<kai>${s10[n].replace(/^（\d）/, '')}</kai>`, { points: 3, mode: 'draw', answer: a10[n - 1].replace(/^（\d）/, '') })), q('q11', 11, stem('q11')[0].replace(/^11\. /, ''), { mode: 'draw' })] },
    { id: 'sec2-poem-mcq', title: '二（二）诗歌阅读 · 元·张养浩《登泰山》（第12题，3分）', type: 'mcq', instruction: `${poem[0]}（共7分）`, passageTitle: '《登泰山》元·张养浩', passage: poem.slice(1, -1).map((x, i) => (i === 0 ? H(x) : /^【注释】/.test(x) ? `<kai>${x}</kai>` : C(sup(x)))), questions: [q('q12', 12, poem.at(-1).replace(/^12\. /, '').replace('不正确', '<dot>不正确</dot>'))] },
    { id: 'sec2-poem-dict', title: '二（二）诗歌比较与古诗文默写（第13–14题，12分）', type: 'fill', instruction: '', questions: [q('q13', 13, stem('q13')[0].replace(/^13\. /, ''), { mode: 'draw' }), ...dict(q, 'q14', cut.map((x, i) => (i === 0 ? `${stem('q14')[0].replace(/^14\. /, '')}\n${x}` : x)), ['山入潼关不解平', '酒酣胸胆尚开张', '松枝一何劲', '燕然未勒归无计', '长风破浪会有时', '老骥伏枥', '受任于败军之际，奉命于危难之间'], Q.q14.explanation)] },
    { id: 'sec3-classics', title: '三、名著阅读 · 《红星照耀中国》《西游记》（第15–16题，7分）', type: 'fill', instruction: '（本大题共7分）', questions: [q('q15', 15, [s15[0].replace(/^15\. /, '').replace('上方原卷表格', '表格'), ...s15.slice(1)].join('\n'), { mode: 'draw' }), q('q16', 16, stem('q16')[0].replace(/^16\. /, ''), { mode: 'draw' })] },
    { id: 'sec4-nf-mcq', title: '四（一）非连续性文本 · DeepSeek（第17–18题，6分）', type: 'mcq', instruction: `${t17[0]}（共12分）`, passageTitle: 'DeepSeek 材料三则', passage: t17.slice(1, -1).flatMap((x) => { const m = x.match(/^【(材料.)】(.*)$/); return m ? [`<hei>【${m[1]}】</hei>`, P(m[2])] : [P(x)]; }), questions: [q('q17', 17, t17.at(-1).replace(/^17\. /, '').replace('不正确', '<dot>不正确</dot>')), q('q18', 18, stem('q18')[0].replace(/^18\. /, ''))] },
    { id: 'sec4-nf-sub', title: '四（一）非连续性文本 · 影响分析（第19题，6分）', type: 'fill', instruction: '', questions: [q('q19', 19, stem('q19')[0].replace(/^19\. /, ''), { mode: 'draw' })] },
    { id: 'sec4-lit-mcq', title: '四（二）文学作品阅读 · 王瑛《最后一次巡逻》选择（第20题，3分）', type: 'mcq', instruction: `${t20[0]}（共19分）`, passageTitle: '《最后一次巡逻》（作者：王瑛）', passage: t20.slice(1, -1).map((x, i) => (i === 0 ? H(x) : P(x))), questions: [q('q20', 20, t20.at(-1).replace(/^20\. /, '').replace('不正确', '<dot>不正确</dot>'))] },
    { id: 'sec4-lit-sub', title: '四（二）《最后一次巡逻》脚本、心理与写法（第21–23题，16分）', type: 'fill', instruction: '', questions: [q('q21', 21, [s21[0].replace(/^21\. /, '').replace('上方原卷表格', '表格'), ...s21.slice(1)].join('\n'), { mode: 'draw' }), q('q22', 22, stem('q22')[0].replace(/^22\. /, ''), { mode: 'draw' }), q('q23', 23, stem('q23')[0].replace(/^23\. /, ''), { mode: 'draw' })] },
    { id: 'sec5-writing', title: '五、写作（第24题，60分）', type: 'writing', points: 60, passage: [`${t24[0]}（60分）`, `<kai>    ${t24[1]}</kai>`, ...t24.slice(2)].join('\n\n'), modelEssay: Q.q24.answer, handout: { title: '写作指导', corePoints: [Q.q24.explanation], vocabulary: [], tips: '' } }];
});
