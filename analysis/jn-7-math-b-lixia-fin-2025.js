/* 2024~2025学年第二学期济南市历下区七年级（下）期末数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-7-math-b-lixia-fin-2025"] = { q: {
"1": { answer: "A",
  knowledge: [{ name: "立方根", content: "如果 $x^3=a$，那么 $x$ 叫作 $a$ 的立方根，记作 $\\sqrt[3]{a}$。每个数都只有一个立方根：正数的立方根是正数，负数的立方根是负数，$0$ 的立方根是 $0$。" }],
  keys: [
    { q: "8 的立方根", m: "要找一个数，这个数的三次方等于 $8$。", at: [[1, "$\\because 2^3=2\\times2\\times2=8$"]] }],
  idea: "求立方根就是倒着想三次方：哪个数的三次方是 $8$。",
  steps: [
    { title: "找出三次方等于 8 的数", work: ["$\\because 2^3=2\\times2\\times2=8$", "$\\therefore\\sqrt[3]{8}=2$（立方根的定义）"], why: "看到“立方根”，就去找三次方，不找平方。" }],
  end: [1, "$\\therefore\\sqrt[3]{8}=2$"],
  options: [
    { key: "A", correct: true, reason: "$2$ 的三次方等于 $8$。" },
    { key: "B", correct: false, reason: "$(-2)^3=-8$，所以 $-2$ 是 $-8$ 的立方根。" },
    { key: "C", correct: false, reason: "和平方根弄混了：正数有两个平方根，但每个数只有一个立方根。" },
    { key: "D", correct: false, reason: "$4^3=64$，所以 $4$ 是 $64$ 的立方根。" }],
  pitfalls: ["把立方根当成平方根，多写一个负的，错选 C。"],
  summary: "求立方根，就找三次方等于这个数的那个数，结果只有一个，符号和原数相同。" },

"2": { answer: "D",
  knowledge: [{ name: "轴对称图形", content: "一个图形沿一条直线对折，直线两旁的部分能够完全重合，这个图形叫轴对称图形，这条直线叫对称轴。判断时先找有没有这样的直线。" }],
  keys: [
    { q: "是轴对称图形", m: "要能找到一条直线，沿这条直线对折后两边完全重合。", at: [[1, "沿这条竖线对折，左右两边的花纹能完全重合"]] }],
  idea: "在每个图案中间想象一条直线，看对折后两边的花纹能不能重合。",
  steps: [
    { title: "找对称轴", work: ["如意云纹：过图案正中间画一条竖线，沿这条竖线对折，左右两边的花纹能完全重合。", "所以如意云纹是轴对称图形。"], why: "判断轴对称图形只看一件事：有没有一条直线能让两边对折后重合。" }],
  options: [
    { key: "A", correct: false, reason: "龙头、龙身和火焰左右不同，沿哪条直线对折都不能重合。" },
    { key: "B", correct: false, reason: "外面的圆圈能对折重合，但里面两条鱼一条头朝上、一条头朝下，对折后鱼不能重合。" },
    { key: "C", correct: false, reason: "圆环能对折重合，但环上的卷纹都朝同一个方向绕，对折后卷纹的方向相反，不能重合。" },
    { key: "D", correct: true, reason: "中间的竖线就是对称轴，左右两边的云纹相同。" }],
  pitfalls: ["只看外面的圆，不看里面的花纹，错选 C。", "把“旋转后能重合”当成“对折后能重合”，错选 B。"],
  summary: "判断轴对称图形，要让整个图案连同里面的花纹一起对折，全部重合才算。" },

"3": { answer: "B",
  knowledge: [{ name: "等可能事件的概率", content: "一共有 $n$ 种结果，每种结果的可能性相同，其中事件 $A$ 占 $m$ 种，那么 $P(A)=\\dfrac{m}{n}$。随机选一个字母、摸一个球都用这个公式。" }],
  keys: [
    { q: "单词“DeepSeek”", m: "数出一共有几个字母，相同的字母也要一个一个数进去。", at: [[1, "D、e、e、p、S、e、e、k，一共 $8$ 个字母"]] },
    { goal: true, q: "选到字母“e”的概率", m: "用字母 e 的个数除以字母的总个数。" }],
  idea: "先数总共有几个字母，再数字母 e 有几个，最后相除。",
  steps: [
    { title: "数字母，再相除", work: ["D、e、e、p、S、e、e、k，一共 $8$ 个字母，其中字母 e 有 $4$ 个。", "$P(\\text{选到字母 e})=\\dfrac{4}{8}=\\dfrac{1}{2}$"], why: "“随机选择一个字母”说明每个字母被选到的可能性相同，所以可以用个数的比求概率。" }],
  end: [1, "$P(\\text{选到字母 e})=\\dfrac{4}{8}=\\dfrac{1}{2}$"],
  options: [
    { key: "A", correct: false, reason: "只数了一组“ee”，另一组“ee”漏掉了，成了 $\\dfrac{2}{6}=\\dfrac{1}{3}$。" },
    { key: "B", correct: true, reason: "$8$ 个字母里有 $4$ 个 e，正好占一半。" },
    { key: "C", correct: false, reason: "字母总数漏数了一个，把 $8$ 个数成了 $7$ 个。" },
    { key: "D", correct: false, reason: "字母总数漏数了两个，成了 $\\dfrac{4}{6}=\\dfrac{2}{3}$。" }],
  pitfalls: ["重复的字母只数一次，总数和 e 的个数都会数错。"],
  summary: "求这类概率，先数一共有几个，再数符合要求的有几个，用符合要求的个数除以总个数。" },

"4": { answer: "C",
  knowledge: [
    { name: "平行线的性质", content: "两直线平行，同位角相等。知道两条直线平行，要把一个角“搬”到另一个位置时用。" },
    { name: "垂直的定义", content: "两条直线垂直，夹角是 $90^\\circ$。" }],
  keys: [
    { q: "含 30° 角的三角板", m: "看图，$30^\\circ$ 的角在点 $B$ 处，是三角板的边 $AB$ 与直尺上边缘的夹角。", at: [[1, "三角板中，$AB$ 与直尺上边缘的夹角是 $30^\\circ$"]] },
    { q: "AB ∥ CD", m: "两条平行线与直尺上边缘所成的同位角相等，能得到 $\\angle CDB$ 的度数。", at: [[1, "$\\because AB\\parallel CD$"]] },
    { q: "CD ⊥ DE", m: "$\\angle CDE=90^\\circ$。", at: [[2, "$\\because CD\\perp DE$"]] },
    { goal: true, q: "∠1 的度数", m: "$\\angle CDB$、$\\angle CDE$、$\\angle1$ 拼成一个平角，知道前两个角就能求 $\\angle1$。" }],
  idea: "先用平行线求出 $\\angle CDB$，再用平角 $180^\\circ$ 减去 $\\angle CDB$ 和 $\\angle CDE$。",
  steps: [
    { title: "用平行线求 ∠CDB", work: ["三角板中，$AB$ 与直尺上边缘的夹角是 $30^\\circ$", "$\\because AB\\parallel CD$", "$\\therefore\\angle CDB=30^\\circ$（两直线平行，同位角相等）"], why: "点 $B$、$D$ 都在直尺的上边缘上，直尺上边缘就是截 $AB$、$CD$ 的那条直线。" },
    { title: "用平角求 ∠1", work: ["$\\because CD\\perp DE$", "$\\therefore\\angle CDE=90^\\circ$（垂直的定义）", "$\\because\\angle CDB+\\angle CDE+\\angle1=180^\\circ$（平角的定义）", "$\\therefore\\angle1=180^\\circ-30^\\circ-90^\\circ=60^\\circ$"], why: "三个角的顶点都是 $D$，合起来正好是直尺上边缘这条直线，所以想到平角。" }],
  crux: 1, end: [2, "$\\therefore\\angle1=180^\\circ-30^\\circ-90^\\circ=60^\\circ$"],
  options: [
    { key: "A", correct: false, reason: "$30^\\circ$ 是 $\\angle CDB$ 的度数，不是 $\\angle1$ 的度数。" },
    { key: "B", correct: false, reason: "题中的三角板含 $30^\\circ$ 角，不是含 $45^\\circ$ 角的那一种。" },
    { key: "C", correct: true, reason: "平角减去 $\\angle CDB$ 和直角 $\\angle CDE$，剩下的就是 $\\angle1$。" },
    { key: "D", correct: false, reason: "$75^\\circ=30^\\circ+45^\\circ$，但题中没有 $45^\\circ$ 的角。" }],
  pitfalls: ["看到 $30^\\circ$ 就把 $\\angle1$ 当成同位角，错选 A。和三角板的 $30^\\circ$ 角是同位角的是 $\\angle CDB$。"],
  summary: "平行线加直角求角：先用平行线搬角，再用平角或直角作减法。" },

"5": { answer: "A",
  knowledge: [
    { name: "三角形全等的判定", content: "SAS（两边及夹角）、ASA（两角及夹边）、AAS（两角及其中一角的对边）、SSS（三边）都能证明全等。" },
    { name: "SSA 不能判定全等", content: "两边和其中一边的对角分别相等，不能证明两个三角形全等。用两边一角证全等时，角要夹在两条边中间。" }],
  keys: [
    { q: "AC 平分 ∠BAD", m: "得到一组等角：$\\angle BAC=\\angle DAC$。", at: [[1, "$\\because AC$ 平分 $\\angle BAD$"]] },
    { q: "连接 AC", m: "$AC$ 是 $\\triangle ABC$ 和 $\\triangle ADC$ 的公共边，这是一组相等的边。", at: [[1, "$AC=AC$（公共边）"]] },
    { q: "不能证明", m: "要选的是加上以后仍然证不出全等的那个条件。", at: [["A", "角不在两条边中间"]] }],
  idea: "先写出已经有的一组等角和一组等边，再把每个选项加进去，看能凑成 SAS、ASA、AAS 中的哪一个。",
  steps: [
    { title: "列出已有的条件", work: ["$\\because AC$ 平分 $\\angle BAD$", "$\\therefore\\angle BAC=\\angle DAC$（角平分线的定义）", "$AC=AC$（公共边）"], why: "已经有“一边一角”，再添一个条件就要凑成一个判定方法。" },
    { title: "看缺什么", work: ["再添一组角相等，就是 ASA 或 AAS，能证明全等。", "再添一组边相等，这组边必须是 $AB=AD$，这样 $\\angle BAC$、$\\angle DAC$ 才夹在两条边中间，是 SAS。", "添 $BC=CD$ 是 SSA，不能证明全等。"], why: "添边时最容易出错，要检查相等的角是不是夹在两组等边中间。" }],
  crux: 2,
  options: [
    { key: "A", correct: false, reason: "相等的边是 $BC=CD$ 和 $AC=AC$，而 $BC$、$CD$ 分别是等角 $\\angle BAC$、$\\angle DAC$ 的对边，角不在两条边中间，是 SSA，证不出全等。" },
    { key: "B", correct: true, reason: "$\\angle BAC=\\angle DAC$，$AC=AC$，$\\angle BCA=\\angle DCA$，边 $AC$ 夹在两个角中间，用 ASA。" },
    { key: "C", correct: true, reason: "$\\angle B=\\angle D$，$\\angle BAC=\\angle DAC$，$AC=AC$，边 $AC$ 是 $\\angle B$、$\\angle D$ 的对边，用 AAS。" },
    { key: "D", correct: true, reason: "$AB=AD$，$\\angle BAC=\\angle DAC$，$AC=AC$，角夹在两条边中间，用 SAS。" }],
  pitfalls: ["看到“两边一角”就说全等，没有检查角是不是夹角，会漏掉 SSA 这个陷阱。"],
  summary: "添条件证全等：已有一边一角时，添任意一组角都行；添边只能添夹住这个角的另一条边。" },

"6": { answer: "B",
  knowledge: [{ name: "估算算术平方根", content: "找两个相邻的完全平方数把被开方数夹在中间，再同时开平方。如 $4<5<9$，所以 $2<\\sqrt{5}<3$。" }],
  keys: [
    { q: "估算 (√5 - 1)/2 的取值范围", m: "先估 $\\sqrt5$，再减 $1$，最后除以 $2$，按这个顺序一步步算范围。", at: [[1, "$\\therefore 2<\\sqrt{5}<3$"], [2, "$\\therefore 1<\\sqrt{5}-1<2$"], [3, "$\\therefore\\dfrac{1}{2}<\\dfrac{\\sqrt{5}-1}{2}<1$"]] }],
  idea: "先确定 $\\sqrt5$ 在哪两个整数之间，再对这个范围做同样的减法和除法。",
  steps: [
    { title: "估算 √5", work: ["$\\because 4<5<9$", "$\\therefore 2<\\sqrt{5}<3$"], why: "$5$ 夹在完全平方数 $4$ 和 $9$ 中间，这两个数开平方后是整数。" },
    { title: "同时减 1", work: ["$\\therefore 1<\\sqrt{5}-1<2$"], why: "分子是 $\\sqrt5-1$，所以三个数都减 $1$。" },
    { title: "同时除以 2", work: ["$\\therefore\\dfrac{1}{2}<\\dfrac{\\sqrt{5}-1}{2}<1$"], why: "分母是 $2$，所以三个数都除以 $2$。" }],
  crux: 1, end: [3, "$\\therefore\\dfrac{1}{2}<\\dfrac{\\sqrt{5}-1}{2}<1$"],
  options: [
    { key: "A", correct: false, reason: "分子 $\\sqrt5-1$ 比 $1$ 大，除以 $2$ 后就比 $\\dfrac12$ 大，不会在 $0$ 到 $\\dfrac12$ 之间。" },
    { key: "B", correct: true, reason: "分子在 $1$ 和 $2$ 之间，除以 $2$ 后在 $\\dfrac12$ 和 $1$ 之间。" },
    { key: "C", correct: false, reason: "忘了除以 $2$：$\\sqrt5-1\\approx1.24$ 才在这个范围里。" },
    { key: "D", correct: false, reason: "分子 $\\sqrt5-1$ 比 $2$ 小，除以 $2$ 后比 $1$ 小，不会超过 $\\dfrac32$。" }],
  check: "取 $\\sqrt5\\approx2.236$，$(2.236-1)\\div2=0.618$，$0.618$ 在 $\\dfrac12$ 和 $1$ 之间。",
  pitfalls: ["只算到 $\\sqrt5-1$ 就去选，忘了除以 $2$，错选 C。"],
  summary: "估算带根号的式子：先夹住根号，再按式子的运算顺序对范围做同样的运算。" },

"7": { answer: "B",
  knowledge: [
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方：$a^2+b^2=c^2$。知道两条直角边求斜边时用。" },
    { name: "勾股定理的逆定理", content: "三角形三边满足 $a^2+b^2=c^2$，这个三角形就是直角三角形，边长为 $c$ 的边所对的角是直角。知道三边、要找直角时用。" }],
  keys: [
    { q: "∠ABC = 90°，AB = 9 m，BC = 12 m", m: "$\\triangle ABC$ 是直角三角形，能求面积，也能用勾股定理求 $AC$。", at: [[1, "$AC=\\sqrt{AB^2+BC^2}=\\sqrt{9^2+12^2}=\\sqrt{225}=15$"], [3, "$S_{\\triangle ABC}=\\dfrac12\\times9\\times12=54$"]] },
    { q: "CD = 8 m，AD = 17 m", m: "和 $AC$ 合在一起，$\\triangle ACD$ 的三边都知道了，可以检查有没有直角。", at: [[2, "$AC^2+CD^2=15^2+8^2=225+64=289$"], [2, "$AD^2=17^2=289$"]] },
    { goal: true, q: "这块菜地的面积", m: "四边形的面积等于 $\\triangle ABC$ 和 $\\triangle ACD$ 的面积之和。" }],
  idea: "连接 $AC$，把四边形分成两个三角形。先求 $AC$，再证明 $\\triangle ACD$ 也是直角三角形，最后把两个面积相加。",
  steps: [
    { title: "连接 AC，求 AC 的长", work: ["连接 $AC$（图中红色虚线）", "$\\because\\angle ABC=90^\\circ$", "$\\therefore$ 在 $\\mathrm{Rt}\\triangle ABC$ 中，由勾股定理得", "$AC=\\sqrt{AB^2+BC^2}=\\sqrt{9^2+12^2}=\\sqrt{225}=15$"], why: "这个四边形没有现成的面积公式，要分成三角形。连接 $AC$ 正好保住了 $\\angle ABC$ 这个直角。" },
    { title: "证明 ∠ACD 是直角", work: ["$AC^2+CD^2=15^2+8^2=225+64=289$", "$AD^2=17^2=289$", "$\\therefore AC^2+CD^2=AD^2$", "$\\therefore\\angle ACD=90^\\circ$（勾股定理的逆定理）"], why: "$\\triangle ACD$ 的三边 $15$、$8$、$17$ 都知道，求面积又需要高，所以检查有没有直角。" },
    { title: "两个面积相加", work: ["$S_{\\triangle ABC}=\\dfrac12\\times9\\times12=54$", "$S_{\\triangle ACD}=\\dfrac12\\times15\\times8=60$", "菜地的面积是 $54+60=114\\ (\\mathrm{m}^2)$"], why: "两个三角形都是直角三角形，面积等于两条直角边乘积的一半。" }],
  crux: 1, end: [3, "$54+60=114\\ (\\mathrm{m}^2)$"],
  options: [
    { key: "A", correct: false, reason: "$104-54=50$，但 $\\triangle ACD$ 的面积是 $60$，不是 $50$。" },
    { key: "B", correct: true, reason: "两个直角三角形的面积 $54$ 与 $60$ 的和是 $114$。" },
    { key: "C", correct: false, reason: "$118-54=64$，但 $\\triangle ACD$ 的面积是 $60$，不是 $64$。" },
    { key: "D", correct: false, reason: "$122-54=68$，$68=\\dfrac12\\times17\\times8$，是把斜边 $AD=17$ 当成了直角边。" }],
  figures: [{ svg: "<svg viewBox=\"0 0 380 232\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"30.0,201.0 258.0,30.0 349.2,151.6\" fill=\"#2563eb\" fill-opacity=\"0.15\"/><line x1=\"30.0\" y1=\"201.0\" x2=\"30.0\" y2=\"30.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"30.0\" y1=\"30.0\" x2=\"258.0\" y2=\"30.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"258.0\" y1=\"30.0\" x2=\"349.2\" y2=\"151.6\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"349.2\" y1=\"151.6\" x2=\"30.0\" y2=\"201.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"30.0\" y1=\"201.0\" x2=\"258.0\" y2=\"30.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M30.0 39.0 L39.0 39.0 L39.0 30.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><path d=\"M250.8 35.4 L256.2 42.6 L263.4 37.2\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><text x=\"16.0\" y=\"209.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"17.0\" y=\"26.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"266.0\" y=\"22.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"364.2\" y=\"157.6\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"17.0\" y=\"120.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">9</text><text x=\"144.0\" y=\"22.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">12</text><text x=\"317.6\" y=\"90.8\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">8</text><text x=\"193.6\" y=\"196.3\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">17</text><text x=\"140.0\" y=\"107.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\">15</text></svg>", caption: "连接 AC，四边形 ABCD 分成两个直角三角形", legend: [
    { color: "#e11d48", style: "dash", label: "连接的线段 AC，长 15；∠ACD 是直角" },
    { color: "#2563eb", style: "fill", label: "△ACD，三边长是 15、8、17" }] }],
  pitfalls: ["没有证明 $\\angle ACD=90^\\circ$ 就直接用 $\\dfrac12\\times AC\\times CD$，解答题里会扣分。", "把斜边 $AD=17$ 当成直角边求面积，错选 D。"],
  summary: "四边形有一个直角、又知道四条边时，连接直角所对的那条对角线，用勾股定理求出这条对角线，再用逆定理找第二个直角。" },

"8": { answer: "C",
  knowledge: [{ name: "看图象读信息", content: "横轴表示时间，纵轴表示潮水高度。图象从左往右下降，表示高度在变小；上升，表示高度在变大；最高的点对应最大高度。" }],
  keys: [
    { q: "退潮时，潮水高度不断下降", m: "适合赶海的第一个条件：图象在这一段要一直下降。", at: [[2, "$17{:}00$ 到 $19{:}00$，图象上升，是涨潮，不是退潮。"], ["D", "图象一直下降"]] },
    { q: "小于当日潮水最大高度的一半", m: "适合赶海的第二个条件：先从图上读出最大高度，再除以 $2$。", at: [[1, "最大高度的一半是 $4\\div2=2\\ (\\mathrm{m})$"], [2, "高度小于 $2\\ \\mathrm{m}$"], ["D", "高度都小于 $2\\ \\mathrm{m}$"]] },
    { q: "说法错误的是", m: "要找说错的那一项，说得对的不选。", at: [["C", "不是整段时间都适合赶海"]] }],
  idea: "先求出最大高度的一半，再看 C、D 两段时间里，图象是不是一直下降、高度是不是都小于最大高度的一半。",
  steps: [
    { title: "求最大高度的一半", work: ["图象最高点对应 $10{:}00$，高度是 $4\\ \\mathrm{m}$。", "最大高度的一半是 $4\\div2=2\\ (\\mathrm{m})$"], why: "“适合赶海”要和最大高度的一半比较，所以先把这个数算出来。" },
    { title: "检查 15:00 到 19:00", work: ["$15{:}00$ 到 $17{:}00$，图象下降，高度小于 $2\\ \\mathrm{m}$，适合赶海。", "$17{:}00$ 到 $19{:}00$，图象上升，是涨潮，不是退潮。", "所以 $15{:}00$ 到 $19{:}00$ 不是一直适合赶海。"], why: "两个条件“退潮”和“小于 $2\\ \\mathrm{m}$”要同时满足，缺一个都不行。" }],
  crux: 2,
  options: [
    { key: "A", correct: true, reason: "图象的最高点在 $10{:}00$ 处，对应的高度是 $4\\ \\mathrm{m}$。" },
    { key: "B", correct: true, reason: "图中的水平虚线同时经过图象上 $8{:}00$ 和 $12{:}00$ 对应的两个点，说明这两个时刻的高度相同。" },
    { key: "C", correct: false, reason: "$17{:}00$ 以后潮水又上涨了，$19{:}00$ 时高度还超过了 $2\\ \\mathrm{m}$，不是整段时间都适合赶海。" },
    { key: "D", correct: true, reason: "$2{:}00$ 到 $4{:}00$ 图象一直下降，高度都小于 $2\\ \\mathrm{m}$，两个条件都满足。" }],
  pitfalls: ["只看高度小于 $2\\ \\mathrm{m}$，忘了还要“退潮”，就看不出 C 错。"],
  summary: "图象题先把题目里的规定变成两件能在图上看的事：升还是降，比哪个高度低。" },

"9": { answer: "C",
  knowledge: [
    { name: "角平分线的性质", content: "角平分线上的点到这个角两边的距离相等。已知点到一边的距离，要求到另一边的距离时用。" },
    { name: "等腰三角形三线合一", content: "等腰三角形底边上的高也是底边上的中线。所以从顶点向底边作垂线，垂足就是底边的中点。" },
    { name: "勾股定理", content: "直角三角形中，直角边的平方等于斜边的平方减去另一条直角边的平方。" }],
  keys: [
    { q: "以点 A 为圆心，AC 的长为半径作弧交 AB 于点 D，再分别以点 C，D 为圆心，大于 (1/2)CD 的长为半径作弧，两弧交于点 P，作射线 AP", m: "这是作角平分线的步骤，说明 $AP$ 平分 $\\angle BAC$。", at: [[1, "由作图可知 $AP$ 平分 $\\angle BAC$"]] },
    { q: "EF ⊥ AC", m: "$EF$ 是点 $E$ 到 $AC$ 的距离。", at: [[1, "$\\because EF\\perp AC$，$EG\\perp AB$，$EF=4$"]] },
    { q: "AE = BE = 6", m: "$\\triangle ABE$ 是等腰三角形，$AB$ 是底边；作底边上的高就能用三线合一。", at: [[2, "$\\therefore AG=\\sqrt{AE^2-EG^2}=\\sqrt{6^2-4^2}=\\sqrt{20}=2\\sqrt5$"], [3, "$\\because AE=BE$，$EG\\perp AB$"]] },
    { goal: true, q: "AB 的长", m: "先求 $AB$ 的一半，再乘 $2$。" }],
  idea: "作 $EG\\perp AB$。先由角平分线得到 $EG$ 的长，再用勾股定理求 $AG$，最后由三线合一得 $AB=2AG$。",
  steps: [
    { title: "作 EG ⊥ AB，求 EG", work: ["过点 $E$ 作 $EG\\perp AB$，垂足为 $G$（图中红色虚线）", "由作图可知 $AP$ 平分 $\\angle BAC$，点 $E$ 在 $AP$ 上", "$\\because EF\\perp AC$，$EG\\perp AB$，$EF=4$", "$\\therefore EG=EF=4$（角平分线上的点到角两边的距离相等）"], why: "已经有点 $E$ 到 $AC$ 的距离，又知道 $AE$ 平分 $\\angle BAC$，就缺点 $E$ 到 $AB$ 的距离，所以作这条垂线。" },
    { title: "在 Rt△AEG 中求 AG", work: ["$\\because\\angle AGE=90^\\circ$，$AE=6$，$EG=4$", "$\\therefore AG=\\sqrt{AE^2-EG^2}=\\sqrt{6^2-4^2}=\\sqrt{20}=2\\sqrt5$（勾股定理）"], why: "$AG$ 是 $AB$ 的一部分，又在直角三角形里，知道另外两条边就能求。" },
    { title: "由 AG 求 AB", work: ["$\\because AE=BE$，$EG\\perp AB$", "$\\therefore AG=BG$（等腰三角形三线合一）", "$\\therefore AB=2AG=2\\times2\\sqrt5=4\\sqrt5$"], why: "$AE=BE$ 说明 $AB$ 是等腰三角形的底边，$EG$ 是底边上的高，垂足 $G$ 就是中点。" }],
  crux: 1, end: [3, "$\\therefore AB=2AG=2\\times2\\sqrt5=4\\sqrt5$"],
  options: [
    { key: "A", correct: false, reason: "$2\\sqrt5$ 只是 $AG$ 的长，忘了乘 $2$。" },
    { key: "B", correct: false, reason: "如果 $AB=4\\sqrt3$，那么 $AG=2\\sqrt3$，$AG^2+EG^2=12+16=28$，不等于 $AE^2=36$。" },
    { key: "C", correct: true, reason: "$AB$ 是 $AG$ 的 $2$ 倍，$AG=2\\sqrt5$。" },
    { key: "D", correct: false, reason: "如果 $AB=9$，那么 $AG=4.5$，$AG^2+EG^2=20.25+16=36.25$，不等于 $AE^2=36$。" }],
  figures: [{ svg: "<svg viewBox=\"0 0 400 250\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"232.0,35.1 132.0,124.6 212.0,214.0\" fill=\"#e11d48\" fill-opacity=\"0.15\"/><line x1=\"232.0\" y1=\"35.1\" x2=\"32.0\" y2=\"214.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"32.0\" y1=\"214.0\" x2=\"359.3\" y2=\"214.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"359.3\" y1=\"214.0\" x2=\"232.0\" y2=\"35.1\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"232.0\" y1=\"35.1\" x2=\"212.0\" y2=\"214.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"212.0\" y1=\"214.0\" x2=\"309.8\" y2=\"144.4\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"212.0\" y1=\"214.0\" x2=\"132.0\" y2=\"124.6\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M302.5 149.6 L307.7 157.0 L315.0 151.7\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><path d=\"M138.0 131.3 L131.3 137.3 L125.3 130.6\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><path d=\"M212.6 52.4 A26 26 0 0 0 229.1 60.9\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><path d=\"M228.7 64.9 A30 30 0 0 0 249.4 59.5\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"232.0\" y=\"26.1\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"19.0\" y=\"220.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"373.3\" y=\"220.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"212.0\" y=\"234.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"322.8\" y=\"142.4\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"122.0\" y=\"116.6\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text><text x=\"232.0\" y=\"128.6\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">6</text><text x=\"122.0\" y=\"231.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">6</text><text x=\"262.9\" y=\"196.2\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">4</text><text x=\"169.0\" y=\"185.3\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\">4</text></svg>", caption: "作 EG⊥AB（图中省去了作图用的弧和点 D、P）", legend: [
    { color: "#e11d48", style: "dash", label: "新作的垂线段 EG，EG = EF = 4" },
    { color: "#2563eb", style: "mark", label: "AE 平分 ∠BAC，两个角相等" },
    { color: "#e11d48", style: "fill", label: "Rt△AEG，用勾股定理求 AG" }] }],
  pitfalls: ["看不出这段尺规作图是在作角平分线，就用不上 $EF=4$。", "求出 $AG=2\\sqrt5$ 就停下，错选 A。"],
  summary: "见到角平分线和到一边的垂线段，就向另一边也作垂线，两条垂线段相等。" },

"10": { answer: "D",
  knowledge: [
    { name: "轴对称的性质", content: "点 $D$ 与 $D'$ 关于一条直线对称，那么这条直线上任意一点到 $D$、$D'$ 的距离相等。求折线最短时，用对称把折线“拉直”。" },
    { name: "两点之间线段最短", content: "连接两点的所有线中，线段最短。" },
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。" }],
  keys: [
    { q: "∠ABC = 30°", m: "作两次对称后，会出现三个 $30^\\circ$ 的角，合起来是直角。", at: [[3, "$\\therefore\\angle D'BG'=\\angle D'BC+\\angle ABC+\\angle G'BA=30^\\circ+30^\\circ+30^\\circ=90^\\circ$"]] },
    { q: "BD = 5，BG = 12", m: "对称后长度不变，$BD'=5$，$BG'=12$，正好是直角三角形的两条直角边。", at: [[3, "$BD'=BD=5$，$BG'=BG=12$"]] },
    { q: "E，F 分别是射线 BA，BC 上的动点", m: "点 $F$ 在 $BC$ 上动，就作 $D$ 关于 $BC$ 的对称点；点 $E$ 在 $BA$ 上动，就作 $G$ 关于 $BA$ 的对称点。", at: [[1, "$\\because$ 点 $F$ 在 $BC$ 上，点 $E$ 在 $BA$ 上"]] },
    { goal: true, q: "DF + EF + EG 的最小值", m: "把这三段变成从 $D'$ 到 $G'$ 的一条路线，路线变直时最短。" }],
  idea: "作两个对称点，把 $DF$ 换成 $D'F$，把 $EG$ 换成 $EG'$，三段就连成从 $D'$ 到 $G'$ 的折线。折线最短等于线段 $D'G'$，再用勾股定理求 $D'G'$。",
  steps: [
    { title: "作两个对称点", work: ["作点 $D$ 关于 $BC$ 的对称点 $D'$，作点 $G$ 关于 $BA$ 的对称点 $G'$（图中蓝色的点）", "$\\because$ 点 $F$ 在 $BC$ 上，点 $E$ 在 $BA$ 上", "$\\therefore DF=D'F$，$EG=EG'$（轴对称的性质）"], why: "$DF$、$EF$、$EG$ 来回折，不好比长短。用对称把 $DF$ 和 $EG$ 翻到外面，三段就能连成一条往前走的路线。" },
    { title: "折线变直时最短", work: ["$DF+EF+EG=D'F+EF+EG'$", "$\\because D'F+EF+EG'\\ge D'G'$（两点之间线段最短）", "$\\therefore DF+EF+EG$ 的最小值是 $D'G'$ 的长"], why: "点 $E$、$F$ 恰好都在线段 $D'G'$ 上时（图中红色虚线），路线是直的，取到最小值。" },
    { title: "证明直角，求 D'G'", work: ["连接 $BD'$，$BG'$（图中蓝色虚线）", "看图，点 $D$ 在射线 $BA$ 上，点 $G$ 在射线 $BC$ 上，所以 $\\angle DBC$、$\\angle GBA$ 都是 $\\angle ABC$，等于 $30^\\circ$", "由对称得 $\\angle D'BC=\\angle DBC=30^\\circ$，$\\angle G'BA=\\angle GBA=30^\\circ$", "$\\therefore\\angle D'BG'=\\angle D'BC+\\angle ABC+\\angle G'BA=30^\\circ+30^\\circ+30^\\circ=90^\\circ$", "$BD'=BD=5$，$BG'=BG=12$（轴对称的性质）", "$\\therefore D'G'=\\sqrt{5^2+12^2}=\\sqrt{169}=13$（勾股定理）"], why: "要求 $D'G'$，就看 $D'G'$ 在哪个三角形里。$\\triangle D'BG'$ 的两条边都知道，再求出夹角是 $90^\\circ$ 就能算。" }],
  crux: 1, end: [3, "$\\therefore D'G'=\\sqrt{5^2+12^2}=\\sqrt{169}=13$"],
  options: [
    { key: "A", correct: false, reason: "$D'G'$ 是直角三角形的斜边，一定比直角边 $BG'=12$ 长，不会是 $8$。" },
    { key: "B", correct: false, reason: "$9$ 比直角边 $BG'=12$ 短，不可能是斜边 $D'G'$ 的长。" },
    { key: "C", correct: false, reason: "$10$ 比直角边 $BG'=12$ 短，不可能是斜边 $D'G'$ 的长。" },
    { key: "D", correct: true, reason: "最小值等于直角三角形 $D'BG'$ 的斜边 $D'G'$，直角边是 $5$ 和 $12$。" }],
  figures: [{ svg: "<svg viewBox=\"0 0 410 390\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"28.0,304.0 140.6,369.0 184.0,33.8\" fill=\"#2563eb\" fill-opacity=\"0.12\"/><line x1=\"28.0\" y1=\"304.0\" x2=\"381.6\" y2=\"304.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"28.0\" y1=\"304.0\" x2=\"320.7\" y2=\"135.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"140.6\" y1=\"239.0\" x2=\"149.0\" y2=\"304.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"158.8\" y1=\"228.5\" x2=\"340.0\" y2=\"304.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"28.0\" y1=\"304.0\" x2=\"140.6\" y2=\"369.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"28.0\" y1=\"304.0\" x2=\"184.0\" y2=\"33.8\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"140.6\" y1=\"369.0\" x2=\"184.0\" y2=\"33.8\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M37.5 309.5 L43.0 300.0 L33.5 294.5\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><circle cx=\"140.6\" cy=\"239.0\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"340.0\" cy=\"304.0\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"158.8\" cy=\"228.5\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"149.0\" cy=\"304.0\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"140.6\" cy=\"369.0\" r=\"2.6\" fill=\"#2563eb\"/><circle cx=\"184.0\" cy=\"33.8\" r=\"2.6\" fill=\"#2563eb\"/><text x=\"15.0\" y=\"310.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"389.6\" y=\"322.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"332.7\" y=\"137.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"131.6\" y=\"231.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"173.8\" y=\"213.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"161.0\" y=\"321.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"340.0\" y=\"323.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><text x=\"144.6\" y=\"389.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">D'</text><text x=\"184.0\" y=\"24.8\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">G'</text><text x=\"78.3\" y=\"352.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#2563eb\">5</text><text x=\"92.0\" y=\"166.9\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#2563eb\">12</text></svg>", caption: "作对称点 D'、G'，路线变直时 DF+EF+EG 最小", legend: [
    { color: "#e11d48", style: "dash", label: "线段 D'G'，长度就是最小值；E、F 在这条线段上" },
    { color: "#2563eb", style: "dash", label: "BD' = 5，BG' = 12，∠D'BG' = 90°" }] }],
  pitfalls: ["只作一个对称点，还剩一处折着，路线拉不直。", "作反了对称轴：点 $D$ 连的是 $BC$ 上的 $F$，所以 $D$ 要关于 $BC$ 对称，不是关于 $BA$ 对称。"],
  summary: "两个动点、三段折线求最小值：两个定点分别关于与自己相连的动点所在直线作对称，再连接两个对称点。" },

"11": { answer: "$-\\sqrt3$",
  knowledge: [{ name: "平方根的性质", content: "正数有两个平方根，这两个平方根互为相反数。知道其中一个，另一个就是它的相反数。" }],
  keys: [
    { q: "正数 a 的两个平方根分别是 √3 和 m", m: "同一个正数的两个平方根互为相反数，所以 $\\sqrt3$ 与 $m$ 相加得 $0$。", at: [[1, "$\\because$ 正数的两个平方根互为相反数"]] }],
  idea: "$m$ 是 $\\sqrt3$ 的相反数，直接写出来。",
  steps: [
    { title: "求 √3 的相反数", work: ["$\\because$ 正数的两个平方根互为相反数", "$\\therefore\\sqrt3+m=0$", "$\\therefore m=-\\sqrt3$"], why: "题目说“两个平方根”，就想到这两个数一正一负。" }],
  end: [1, "$\\therefore m=-\\sqrt3$"],
  check: "$(\\sqrt3)^2=3$，$(-\\sqrt3)^2=3$，两个数的平方相等，都是 $a=3$ 的平方根。",
  pitfalls: ["求成 $a=3$ 填上去。题目问的是 $m$，不是 $a$。"],
  summary: "一个正数的两个平方根相加等于 $0$。" },

"12": { answer: "$55$",
  knowledge: [
    { name: "等边对等角", content: "等腰三角形中，两条相等的边所对的角相等。" },
    { name: "三角形内角和", content: "三角形三个内角的和是 $180^\\circ$。" }],
  keys: [
    { q: "AB = AC", m: "$AB$ 的对角是 $\\angle C$，$AC$ 的对角是 $\\angle B$，所以 $\\angle B=\\angle C$。", at: [[1, "$\\because AB=AC$"]] },
    { q: "∠A = 70°", m: "$\\angle A$ 是顶角，用 $180^\\circ$ 减去 $\\angle A$，就是两个底角的和。", at: [[2, "$\\therefore\\angle B=\\dfrac{180^\\circ-70^\\circ}{2}=55^\\circ$"]] }],
  idea: "先由等边得到两个底角相等，再用内角和求一个底角。",
  steps: [
    { title: "找相等的角", work: ["$\\because AB=AC$", "$\\therefore\\angle B=\\angle C$（等边对等角）"], why: "$\\angle A$ 夹在两条相等的边中间，是顶角，另外两个角就是底角。" },
    { title: "用内角和求 ∠B", work: ["$\\because\\angle A+\\angle B+\\angle C=180^\\circ$（三角形内角和）", "$\\therefore\\angle B=\\dfrac{180^\\circ-70^\\circ}{2}=55^\\circ$"], why: "两个底角的和是 $180^\\circ-70^\\circ$，平均分成两份就是 $\\angle B$。" }],
  crux: 1, end: [2, "$\\therefore\\angle B=\\dfrac{180^\\circ-70^\\circ}{2}=55^\\circ$"],
  pitfalls: ["把 $\\angle A$ 当成底角，填成 $70^\\circ$ 或 $40^\\circ$。先看清 $\\angle A$ 夹在 $AB$、$AC$ 中间，是顶角。"],
  summary: "已知等腰三角形的顶角求底角：$(180^\\circ-\\text{顶角})\\div2$。" },

"13": { answer: "$\\sqrt2-1$",
  knowledge: [
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。两条直角边都是 $1$ 时，斜边是 $\\sqrt2$。" },
    { name: "数轴上点的平移", content: "从一个点向右走 $d$ 个单位，表示的数加 $d$；向左走 $d$ 个单位，表示的数减 $d$。" }],
  keys: [
    { q: "点 A 表示的数为 -1", m: "点 $A$ 到原点的距离是 $1$，即 $OA=1$；最后也要从 $-1$ 出发去找点 $C$。", at: [[1, "$\\therefore OA=1$"], [2, "点 $C$ 表示的数为 $-1+\\sqrt2=\\sqrt2-1$"]] },
    { q: "OB ⊥ OA 于点 O，且 OB = OA", m: "$\\triangle AOB$ 是直角三角形，两条直角边相等，能求 $AB$。", at: [[1, "$\\because OB\\perp OA$，$OB=OA=1$"]] },
    { q: "以点 A 为圆心，AB 的长为半径作弧，交数轴于点 C", m: "同一段弧的半径相等，$AC=AB$。", at: [[2, "$\\because AC=AB$（同圆的半径相等）"]] }],
  idea: "先用勾股定理求出 $AB$，$AC$ 与 $AB$ 相等，再从点 $A$ 向右走 $AC$ 这么长，就到点 $C$。",
  steps: [
    { title: "求 AB 的长", work: ["$\\because$ 点 $A$ 表示的数为 $-1$", "$\\therefore OA=1$", "$\\because OB\\perp OA$，$OB=OA=1$", "$\\therefore AB=\\sqrt{OA^2+OB^2}=\\sqrt{1^2+1^2}=\\sqrt2$（勾股定理）"], why: "$AB$ 是弧的半径，知道半径才能确定点 $C$ 的位置。" },
    { title: "求点 C 表示的数", work: ["$\\because AC=AB$（同圆的半径相等）", "$\\therefore AC=\\sqrt2$", "$\\because$ 点 $C$ 在点 $A$ 的右边（看图）", "$\\therefore$ 点 $C$ 表示的数为 $-1+\\sqrt2=\\sqrt2-1$"], why: "圆心是点 $A$，不是原点，所以要从 $-1$ 开始向右加 $\\sqrt2$。" }],
  crux: 2, end: [2, "点 $C$ 表示的数为 $-1+\\sqrt2=\\sqrt2-1$"],
  check: "$\\sqrt2-1\\approx0.41$，在 $0$ 和 $1$ 之间，和图中点 $C$ 的位置相符。",
  pitfalls: ["直接填 $\\sqrt2$。$\\sqrt2$ 是 $AC$ 的长，圆心 $A$ 在 $-1$ 处，还要加上 $-1$。"],
  summary: "数轴上作弧找数：交点表示的数等于圆心表示的数加上（向右）或减去（向左）半径。" },

"14": { answer: "$S=75-5x$",
  knowledge: [{ name: "三角形的面积", content: "三角形的面积等于底乘高的一半。底变、高不变时，面积只跟着底变化。" }],
  keys: [
    { q: "线段 AD 是 △ABC 底边 BC 上的高", m: "点 $P$ 在 $BC$ 上，所以 $AD$ 也是 $\\triangle APC$ 的边 $PC$ 上的高。", at: [[2, "$\\because AD$ 也是 $\\triangle APC$ 的边 $PC$ 上的高"]] },
    { q: "BC = 15，AD = 10", m: "$BC$ 用来求 $PC$，$AD$ 就是高。", at: [[1, "$\\therefore PC=BC-BP=15-x$"], [2, "$\\therefore S=\\dfrac12\\cdot PC\\cdot AD=\\dfrac12\\times(15-x)\\times10$"]] },
    { q: "设 BP 的长为 x", m: "$BP$ 不是 $\\triangle APC$ 的边，要先用 $x$ 表示 $PC$。", at: [[1, "$\\because BP=x$，$BC=15$"]] },
    { goal: true, q: "S 与 x 之间的关系式", m: "写成 $S=$ 含 $x$ 的式子。" }],
  idea: "先用 $x$ 表示底 $PC$，再代入三角形的面积公式。",
  steps: [
    { title: "用 x 表示 PC", work: ["$\\because BP=x$，$BC=15$", "$\\therefore PC=BC-BP=15-x$"], why: "要求 $\\triangle APC$ 的面积，底是 $PC$，不是 $BP$。" },
    { title: "代入面积公式", work: ["$\\because AD$ 也是 $\\triangle APC$ 的边 $PC$ 上的高", "$\\therefore S=\\dfrac12\\cdot PC\\cdot AD=\\dfrac12\\times(15-x)\\times10$", "$\\therefore S=5(15-x)$", "$\\therefore S=75-5x$"], why: "点 $P$ 移动时，点 $A$ 到 $BC$ 的距离一直是 $10$，高不变。" }],
  crux: 1, end: [2, "$\\therefore S=75-5x$"],
  check: "点 $P$ 刚出发时 $x=0$，$S=75$，正好是 $\\triangle ABC$ 的面积 $\\dfrac12\\times15\\times10=75$。点 $P$ 向 $C$ 走，$x$ 变大，$S$ 变小，与图相符。",
  pitfalls: ["把 $BP=x$ 当成底，写成 $S=5x$，这是 $\\triangle ABP$ 的面积。"],
  summary: "动点求面积：先用 $x$ 表示要用的底，再找不变的高，代入面积公式。" },

"15": { answer: "$\\dfrac32$ 或 $3$",
  knowledge: [
    { name: "翻折的性质", content: "翻折前后的两个图形全等，对应边相等，对应角相等。" },
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。折叠题里常设一条边为 $x$，用勾股定理列方程。" }],
  keys: [
    { q: "长方形纸片 ABCD 中，AB = 3，BC = 4", m: "$\\angle B=90^\\circ$，能求出对角线 $AC$；$BC=4$ 用来表示 $MC$。", at: [[2, "$\\therefore AC=\\sqrt{3^2+4^2}=\\sqrt{25}=5$"], [2, "设 $BM=x$，则 $MN=x$，$MC=4-x$"], [4, "$\\because$ 点 $A$ 到直线 $CD$ 的距离是 $AD=BC=4$，而 $AN=3<4$"]] },
    { q: "将 △ABM 沿 AM 翻折，使点 B 落在点 N 处", m: "$AN=AB$，$MN=BM$，$\\angle ANM=\\angle B=90^\\circ$。", at: [[1, "$\\therefore AN=AB=3$，$MN=BM$，$\\angle ANM=\\angle B=90^\\circ$，$\\angle AMN=\\angle AMB$（翻折的性质）"]] },
    { q: "当 △MNC 为直角三角形时", m: "题目没有说哪个角是直角，三个角都要考虑。", at: [[2, "当 $\\angle MNC=90^\\circ$ 时"], [3, "当 $\\angle NMC=90^\\circ$ 时"], [4, "当 $\\angle MCN=90^\\circ$ 时"]] },
    { goal: true, q: "BM 的长", m: "答案可能不止一个，每种情况都要算出来。" }],
  idea: "先写出翻折得到的等边、等角，再分 $\\angle MNC$、$\\angle NMC$、$\\angle MCN$ 分别是直角这三种情况去求。",
  steps: [
    { title: "写出翻折得到的条件", work: ["$\\because\\triangle ABM$ 沿 $AM$ 翻折得到 $\\triangle ANM$", "$\\therefore AN=AB=3$，$MN=BM$，$\\angle ANM=\\angle B=90^\\circ$，$\\angle AMN=\\angle AMB$（翻折的性质）"], why: "后面三种情况都要用这些相等的边和角，先一次写清楚。" },
    { title: "情况一：∠MNC = 90°", work: ["当 $\\angle MNC=90^\\circ$ 时，$\\angle ANM+\\angle MNC=90^\\circ+90^\\circ=180^\\circ$", "$\\therefore$ 点 $A$、$N$、$C$ 在同一条直线上（平角的定义）", "$\\because\\angle B=90^\\circ$，$AB=3$，$BC=4$", "$\\therefore AC=\\sqrt{3^2+4^2}=\\sqrt{25}=5$", "$\\therefore NC=AC-AN=5-3=2$", "设 $BM=x$，则 $MN=x$，$MC=4-x$", "在 $\\mathrm{Rt}\\triangle MNC$ 中，$x^2+2^2=(4-x)^2$（勾股定理）", "去括号，得 $x^2+4=16-8x+x^2$", "移项，合并同类项，得 $8x=12$", "$\\therefore x=\\dfrac32$，即 $BM=\\dfrac32$"], why: "点 $N$ 处有两个直角，拼成平角，所以点 $N$ 落在对角线 $AC$ 上，$NC$ 就能求出来。" },
    { title: "情况二：∠NMC = 90°", work: ["当 $\\angle NMC=90^\\circ$ 时，$\\angle BMN=180^\\circ-90^\\circ=90^\\circ$", "$\\because\\angle AMB=\\angle AMN$", "$\\therefore\\angle AMB=\\dfrac12\\times90^\\circ=45^\\circ$", "$\\therefore\\angle BAM=90^\\circ-45^\\circ=45^\\circ$（直角三角形两锐角互余）", "$\\therefore BM=AB=3$（等角对等边）"], why: "$\\angle BMN$ 被折痕 $AM$ 平分，两半各 $45^\\circ$，$\\triangle ABM$ 就是等腰直角三角形。" },
    { title: "情况三：∠MCN = 90° 不可能", work: ["当 $\\angle MCN=90^\\circ$ 时，$NC\\perp BC$，长方形中 $CD\\perp BC$，所以点 $N$ 在直线 $CD$ 上", "$\\because$ 点 $A$ 到直线 $CD$ 的距离是 $AD=BC=4$，而 $AN=3<4$", "$\\therefore$ 点 $N$ 不可能在直线 $CD$ 上（垂线段最短）", "综上，$BM$ 的长为 $\\dfrac32$ 或 $3$"], why: "三个角都要查，点 $N$ 到点 $A$ 的距离总是 $3$，够不到直线 $CD$。" }],
  crux: 2, end: [4, "$BM$ 的长为 $\\dfrac32$ 或 $3$"],
  figures: [{ svg: "<svg viewBox=\"0 0 460 214\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"90.5,180.0 129.2,128.4 198.0,180.0\" fill=\"#2563eb\" fill-opacity=\"0.18\"/><line x1=\"26.0\" y1=\"51.0\" x2=\"198.0\" y2=\"51.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"198.0\" y1=\"51.0\" x2=\"198.0\" y2=\"180.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"90.5\" y1=\"180.0\" x2=\"198.0\" y2=\"180.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"26.0\" y1=\"51.0\" x2=\"26.0\" y2=\"180.0\" stroke=\"#1f2937\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"26.0\" y1=\"180.0\" x2=\"90.5\" y2=\"180.0\" stroke=\"#1f2937\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"26.0\" y1=\"51.0\" x2=\"90.5\" y2=\"180.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"90.5\" y1=\"180.0\" x2=\"129.2\" y2=\"128.4\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"129.2\" y1=\"128.4\" x2=\"198.0\" y2=\"180.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"26.0\" y1=\"51.0\" x2=\"129.2\" y2=\"128.4\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><text x=\"15.0\" y=\"53.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"15.0\" y=\"190.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"209.0\" y=\"190.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"209.0\" y=\"53.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"90.5\" y=\"198.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><path d=\"M123.8 135.6 L131.0 141.0 L136.4 133.8\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"140.2\" y=\"122.4\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><text x=\"86.6\" y=\"86.7\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\">3</text><text x=\"172.6\" y=\"151.2\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">2</text><text x=\"112\" y=\"24\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">情况一：∠MNC = 90°</text><polygon points=\"391.0,180.0 391.0,51.0 434.0,180.0\" fill=\"#2563eb\" fill-opacity=\"0.18\"/><line x1=\"262.0\" y1=\"51.0\" x2=\"434.0\" y2=\"51.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"434.0\" y1=\"51.0\" x2=\"434.0\" y2=\"180.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"391.0\" y1=\"180.0\" x2=\"434.0\" y2=\"180.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"262.0\" y1=\"51.0\" x2=\"262.0\" y2=\"180.0\" stroke=\"#1f2937\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"262.0\" y1=\"180.0\" x2=\"391.0\" y2=\"180.0\" stroke=\"#1f2937\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"262.0\" y1=\"51.0\" x2=\"391.0\" y2=\"180.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"391.0\" y1=\"180.0\" x2=\"391.0\" y2=\"51.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"391.0\" y1=\"51.0\" x2=\"434.0\" y2=\"180.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"251.0\" y=\"53.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"251.0\" y=\"190.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"445.0\" y=\"190.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"445.0\" y=\"53.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"391.0\" y=\"198.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><path d=\"M391.0 171.0 L400.0 171.0 L400.0 180.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"387.0\" y=\"43.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><path d=\"M376.9 165.9 A20 20 0 0 0 371.0 180.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><path d=\"M391.0 156.0 A24 24 0 0 0 374.0 163.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><text x=\"348\" y=\"24\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">情况二：∠NMC = 90°</text></svg>", caption: "△MNC 是直角三角形的两种情况", legend: [
    { color: "#2563eb", style: "fill", label: "直角三角形 MNC" },
    { color: "#e11d48", style: "solid", label: "情况一：AN = 3，点 A、N、C 在一条直线上" },
    { color: "#e11d48", style: "mark", label: "情况二：∠AMB = ∠AMN = 45°" }] }],
  pitfalls: ["只画出一种情况，漏掉另一个答案。", "情况一里默认点 $N$ 在 $AC$ 上却不说理由，要用两个直角拼成平角来说明。"],
  summary: "题目只说“是直角三角形”，没说哪个角是直角，就按三个顶点分别讨论。" },

"16": { answer: "（1）$\\sqrt3+3$；（2）$\\sqrt3+\\sqrt5$",
  knowledge: [
    { name: "二次根式的除法", content: "$\\dfrac{\\sqrt a}{\\sqrt b}=\\sqrt{\\dfrac ab}$（$a\\ge0$，$b>0$）。分子有两项时，每一项都要除以分母。" },
    { name: "化简与合并", content: "先把每个根式化成最简二次根式（根号里没有分母，也没有能开得尽方的因数，如 $4$、$9$），再把被开方数相同的合并，系数相加减，根号部分不变。" }],
  keys: [
    { q: "(√6 + √18) / √2", m: "分子有两项，两项都要除以 $\\sqrt2$。", at: [[1, "原式 $=\\dfrac{\\sqrt6}{\\sqrt2}+\\dfrac{\\sqrt{18}}{\\sqrt2}$"]] },
    { q: "(1/2)√12 + √20 - 5√(1/5)", m: "三个根式都不是最简的，先分别化简，再看哪些能合并。", at: [[2, "$\\dfrac12\\sqrt{12}=\\dfrac12\\times\\sqrt{4\\times3}=\\dfrac12\\times2\\sqrt3=\\sqrt3$"], [2, "$\\sqrt{20}=\\sqrt{4\\times5}=2\\sqrt5$"], [2, "$5\\sqrt{\\dfrac15}=5\\times\\sqrt{\\dfrac{5}{25}}=5\\times\\dfrac{\\sqrt5}{5}=\\sqrt5$"]] }],
  idea: "第 (1) 问把分子的两项分别除以 $\\sqrt2$。第 (2) 问先把每个根式化成最简，再合并。",
  steps: [
    { title: "第 (1) 问：分子每一项都除以 √2", work: ["原式 $=\\dfrac{\\sqrt6}{\\sqrt2}+\\dfrac{\\sqrt{18}}{\\sqrt2}$", "$=\\sqrt{\\dfrac62}+\\sqrt{\\dfrac{18}2}$", "$=\\sqrt3+\\sqrt9$", "$=\\sqrt3+3$"], why: "$6$ 和 $18$ 都能被 $2$ 整除，先除再开方，数字最小。" },
    { title: "第 (2) 问：先分别化简三个根式", work: ["$\\dfrac12\\sqrt{12}=\\dfrac12\\times\\sqrt{4\\times3}=\\dfrac12\\times2\\sqrt3=\\sqrt3$", "$\\sqrt{20}=\\sqrt{4\\times5}=2\\sqrt5$", "$5\\sqrt{\\dfrac15}=5\\times\\sqrt{\\dfrac{5}{25}}=5\\times\\dfrac{\\sqrt5}{5}=\\sqrt5$"], why: "没化简时被开方数是 $12$、$20$、$\\dfrac15$，看不出能不能合并，所以先化简。" },
    { title: "第 (2) 问：合并", work: ["原式 $=\\sqrt3+2\\sqrt5-\\sqrt5$", "$=\\sqrt3+\\sqrt5$"], why: "$2\\sqrt5$ 和 $\\sqrt5$ 的被开方数相同，能合并；$\\sqrt3$ 和 $\\sqrt5$ 的被开方数不同，不能合并。" }],
  crux: 2, end: [3, "$=\\sqrt3+\\sqrt5$"],
  check: "取近似值：$\\sqrt6\\approx2.449$，$\\sqrt{18}\\approx4.243$，$(2.449+4.243)\\div1.414\\approx4.73$，而 $\\sqrt3+3\\approx1.73+3=4.73$，第 (1) 问的结果相符。",
  pitfalls: ["第 (1) 问只用第一项除以 $\\sqrt2$，写成 $\\sqrt3+\\sqrt{18}$。", "把 $\\sqrt3+\\sqrt5$ 写成 $\\sqrt8$。被开方数不同的根式不能相加合并。"],
  summary: "二次根式加减：先化成最简，再合并被开方数相同的项。" },

"17": { answer: "$AB=DE$",
  knowledge: [
    { name: "平行线的性质", content: "两直线平行，内错角相等。" },
    { name: "SAS 判定全等", content: "两边和它们的夹角分别相等的两个三角形全等。全等三角形的对应边相等，可以用来证明两条线段相等。" }],
  keys: [
    { q: "AE ∥ BC", m: "$AC$ 截平行线 $AE$、$BC$，得到相等的内错角。点 $D$ 在 $AC$ 上，所以 $\\angle EAC$ 就是 $\\angle EAD$，$\\angle EAD=\\angle ACB$。", at: [[1, "$\\because AE\\parallel BC$"]] },
    { q: "AD = BC", m: "两个三角形的一组对应边。", at: [[2, "$AD=CB$（已知）"]] },
    { q: "AE = AC", m: "两个三角形的另一组对应边。", at: [[2, "$AE=CA$（已知）"]] },
    { goal: true, q: "判断 AB 与 DE 的数量关系", m: "$AB$ 在 $\\triangle ACB$ 中，$DE$ 在 $\\triangle EAD$ 中，证明这两个三角形全等。" }],
  idea: "$AB$ 和 $DE$ 分别在 $\\triangle ACB$ 和 $\\triangle EAD$ 里。已经有两组边相等，再用平行线证明夹角相等，就能用 SAS。",
  steps: [
    { title: "用平行线找相等的夹角", work: ["$\\because AE\\parallel BC$", "$\\therefore\\angle EAD=\\angle ACB$（两直线平行，内错角相等）"], why: "已知两组边相等，$\\angle EAD$ 夹在 $AE$、$AD$ 中间，$\\angle ACB$ 夹在 $CA$、$CB$ 中间，缺的正是这组夹角。" },
    { title: "证明两个三角形全等", work: ["在 $\\triangle EAD$ 和 $\\triangle ACB$ 中，", "$AE=CA$（已知）", "$\\angle EAD=\\angle ACB$（已证）", "$AD=CB$（已知）", "$\\therefore\\triangle EAD\\cong\\triangle ACB$（SAS）"], why: "对应的顶点要对齐：$E$ 对 $A$，$A$ 对 $C$，$D$ 对 $B$。" },
    { title: "得出结论", work: ["$\\because\\triangle EAD\\cong\\triangle ACB$", "$\\therefore DE=AB$（全等三角形的对应边相等）"], why: "$DE$ 和 $AB$ 分别是相等的角 $\\angle EAD$ 和 $\\angle ACB$ 的对边，是对应边。" }],
  crux: 1, end: [3, "$\\therefore DE=AB$"],
  pitfalls: ["把全等写成 $\\triangle ADE\\cong\\triangle ABC$，顶点对应错了，会得出错误的对应边。", "只写出 $AB=DE$ 不证明，题目要求“说明理由”，要写完整的证明。"],
  summary: "判断两条线段的数量关系：找到它们所在的两个三角形，证明全等。" },

"18": { answer: "（1）$ab=-2$；（2）$a^2+b^2=8$",
  knowledge: [
    { name: "平方差公式", content: "$(m+n)(m-n)=m^2-n^2$。两个因式一项相同、一项相反时用。" },
    { name: "完全平方公式的变形", content: "由 $(a+b)^2=a^2+2ab+b^2$，得 $a^2+b^2=(a+b)^2-2ab$。知道和与积，求平方和时用。" }],
  keys: [
    { q: "a = 1 + √3，b = 1 - √3", m: "$a$、$b$ 的第一项相同、第二项相反，相乘能用平方差公式，相加能消去 $\\sqrt3$。", at: [[1, "$ab=(1+\\sqrt3)(1-\\sqrt3)$"], [2, "$a+b=(1+\\sqrt3)+(1-\\sqrt3)=2$"]] },
    { goal: true, q: "求代数式 a² + b² 的值", m: "用 $a+b$ 和 $ab$ 表示 $a^2+b^2$，第 (1) 问的结果可以直接用。" }],
  idea: "第 (1) 问用平方差公式。第 (2) 问先求 $a+b$，再把 $a^2+b^2$ 变成 $(a+b)^2-2ab$。",
  steps: [
    { title: "第 (1) 问：用平方差公式求 ab", work: ["$ab=(1+\\sqrt3)(1-\\sqrt3)$", "$=1^2-(\\sqrt3)^2$", "$=1-3$", "$=-2$"], why: "$1+\\sqrt3$ 与 $1-\\sqrt3$ 只有中间的符号不同，正好是平方差公式的样子。" },
    { title: "第 (2) 问：先求 a + b", work: ["$a+b=(1+\\sqrt3)+(1-\\sqrt3)=2$"], why: "相加后 $\\sqrt3$ 消掉了，得到整数，后面计算更简单。" },
    { title: "第 (2) 问：用 a + b 和 ab 表示 a² + b²", work: ["$a^2+b^2=(a+b)^2-2ab$（完全平方公式变形）", "$=2^2-2\\times(-2)$", "$=4+4$", "$=8$"], why: "第 (1) 问已经有 $ab=-2$，把平方和变成“和的平方减积的 $2$ 倍”，就不用算带根号的平方。" }],
  crux: 3, end: [3, "$=8$"],
  check: "直接平方：$a^2=1+2\\sqrt3+3=4+2\\sqrt3$，$b^2=1-2\\sqrt3+3=4-2\\sqrt3$，相加得 $8$。",
  pitfalls: ["写成 $a^2+b^2=(a+b)^2$，漏掉 $-2ab$，得到 $4$。", "代入 $ab=-2$ 时丢了括号，把 $-2\\times(-2)$ 算成 $-4$，得到 $0$。"],
  summary: "两个数一个是 $m+\\sqrt n$、一个是 $m-\\sqrt n$ 时，先求和与积，再用公式变形求平方和。" },

"19": { answer: "（1）$\\dfrac{3}{10}$；（2）十位",
  knowledge: [{ name: "等可能事件的概率", content: "一共有 $n$ 种可能性相同的结果，事件 $A$ 包含 $m$ 种，那么 $P(A)=\\dfrac mn$。转盘的扇形面积相等时，转到每个扇形的可能性相同。" }],
  keys: [
    { q: "面积相等的十个扇形（数字 0～9）", m: "转出 $0$ 到 $9$ 每个数字的可能性都相同，一共 $10$ 种结果。", at: [[1, "转出的数字有 $0,1,2,3,4,5,6,7,8,9$，共 $10$ 种结果，每种结果的可能性相同。"]] },
    { q: "大于 6", m: "不包括 $6$ 本身，只数 $7$、$8$、$9$。", at: [[1, "大于 $6$ 的数字有 $7,8,9$，共 $3$ 种。"]] },
    { q: "转出较大的数就填入十位", m: "要判断 $6$ 算不算较大的数，就看下一次转出比 $6$ 大的可能性大，还是比 $6$ 小的可能性大。", at: [[2, "所以 $6$ 更可能是两次中较大的数，应填在十位。"]] }],
  idea: "第 (1) 问数出大于 $6$ 的数字有几个。第 (2) 问比较下一次“大于 $6$”和“小于 $6$”哪个可能性大。",
  steps: [
    { title: "第 (1) 问：求大于 6 的概率", work: ["转出的数字有 $0,1,2,3,4,5,6,7,8,9$，共 $10$ 种结果，每种结果的可能性相同。", "大于 $6$ 的数字有 $7,8,9$，共 $3$ 种。", "$\\therefore P(\\text{大于 }6)=\\dfrac{3}{10}$"], why: "第二次转动和第一次转出 $6$ 没有关系，十个数字都还可能转出。" },
    { title: "第 (2) 问：判断 6 放在哪一位", work: ["小于 $6$ 的数字有 $0,1,2,3,4,5$，共 $6$ 种。", "$\\therefore P(\\text{小于 }6)=\\dfrac{6}{10}=\\dfrac35$", "$\\because\\dfrac35>\\dfrac{3}{10}$", "所以 $6$ 更可能是两次中较大的数，应填在十位。"], why: "较大的数放十位更容易得到大的两位数，所以比较下一次转出的数字比 $6$ 大、比 $6$ 小的可能性。" }],
  crux: 2, end: [2, "应填在十位"],
  check: "第二次转出 $3$ 时，$6$ 放十位得 $63$，放个位得 $36$。第二次转出 $0$ 到 $5$ 中的任何一个，都是 $6$ 放十位得到的数更大。",
  pitfalls: ["把 $6$ 也算进“大于 $6$”，得到 $\\dfrac{4}{10}$。", "数总数时忘了数字 $0$，把 $10$ 种当成 $9$ 种。"],
  summary: "用概率作决定：分别求出两种情况的概率，按可能性大的那种情况来选。" },

"20": { answer: "$\\angle BAC=50^\\circ$",
  knowledge: [
    { name: "等边对等角", content: "同一个三角形中，相等的边所对的角相等。" },
    { name: "等腰三角形三线合一", content: "等腰三角形底边上的中线，也是底边上的高和顶角的平分线。" }],
  keys: [
    { q: "BE = AE", m: "在 $\\triangle ABE$ 中，两条边相等，所以 $\\angle BAE=\\angle ABE$。", at: [[1, "$\\because BE=AE$"]] },
    { q: "∠ABE = 25°", m: "代入等角，求出 $\\angle BAE$。", at: [[1, "$\\therefore\\angle BAE=\\angle ABE=25^\\circ$（等边对等角）"]] },
    { q: "AB = AC，点 D 为 BC 边的中点", m: "$AD$ 是等腰三角形底边上的中线，所以 $AD$ 平分 $\\angle BAC$。", at: [[2, "$\\because AB=AC$，点 $D$ 为 $BC$ 边的中点"]] },
    { goal: true, q: "求 ∠BAC 的度数", m: "$\\angle BAC$ 是 $\\angle BAD$ 的 $2$ 倍。" }],
  idea: "先在 $\\triangle ABE$ 中求出 $\\angle BAE$，再由三线合一知道 $\\angle BAC$ 是 $\\angle BAE$ 的 $2$ 倍。",
  steps: [
    { title: "求 ∠BAE", work: ["$\\because BE=AE$", "$\\therefore\\angle BAE=\\angle ABE=25^\\circ$（等边对等角）"], why: "已知角 $\\angle ABE$ 在 $\\triangle ABE$ 里，而 $BE=AE$ 说明这个三角形是等腰三角形。" },
    { title: "用三线合一求 ∠BAC", work: ["$\\because AB=AC$，点 $D$ 为 $BC$ 边的中点", "$\\therefore AD$ 平分 $\\angle BAC$（等腰三角形三线合一）", "$\\therefore\\angle BAC=2\\angle BAD$", "$\\because$ 点 $E$ 在 $AD$ 上", "$\\therefore\\angle BAD=\\angle BAE=25^\\circ$", "$\\therefore\\angle BAC=2\\times25^\\circ=50^\\circ$"], why: "看到“等腰”和“底边中点”同时出现，就想到三线合一。" }],
  crux: 2, end: [2, "$\\therefore\\angle BAC=2\\times25^\\circ=50^\\circ$"],
  check: "用内角和验：$\\angle BED=25^\\circ+25^\\circ=50^\\circ$（外角），$\\angle EBD=90^\\circ-50^\\circ=40^\\circ$（三线合一，$AD\\perp BC$），$\\angle ABC=25^\\circ+40^\\circ=65^\\circ$，$\\angle ACB=\\angle ABC=65^\\circ$，三个角的和是 $50^\\circ+65^\\circ+65^\\circ=180^\\circ$。",
  pitfalls: ["求出 $\\angle BAE=25^\\circ$ 就当成答案，忘了 $\\angle BAC$ 还要乘 $2$。", "只写“$AD$ 平分 $\\angle BAC$”，不写 $AB=AC$ 和中点这两个依据。"],
  summary: "等腰三角形里有底边中点，就用三线合一；有两条边相等的小三角形，就用等边对等角。" },

"21": { answer: "（1）在直线 $l$ 右侧，与点 $A$ 同一条横线、距 $l$ 为 $3$ 格处标出点 $A'$；（2）连接 $A'B$ 交直线 $l$ 于点 $P$，点 $P$ 即为所求；（3）$5$",
  knowledge: [
    { name: "作对称点", content: "对称点的连线被对称轴垂直平分，所以两个对称点到对称轴的距离相等，并且在对称轴的两侧。" },
    { name: "垂直平分线的性质", content: "线段垂直平分线上的点到线段两个端点的距离相等。反过来，到两个端点距离相等的点在垂直平分线上。" },
    { name: "两点之间线段最短", content: "连接两点的所有线中，线段最短。" }],
  keys: [
    { q: "每个小正方形的边长为 1", m: "数格子就是量长度：点 $A$ 到 $l$ 有 $3$ 格，点 $B$ 到 $l$ 有 $5$ 格，点 $A$ 比点 $B$ 高 $4$ 格。", at: [[1, "点 $A$ 在 $l$ 的左侧，到 $l$ 的距离是 $3$ 格"], [4, "点 $B$ 到 $l$ 的距离是 $5$ 格，所以 $QB=5$"]] },
    { q: "点 A 关于直线 l 的对称点 A'", m: "$l$ 是线段 $AA'$ 的垂直平分线，$l$ 上的点到 $A$、$A'$ 的距离相等。", at: [[2, "$\\therefore PA=PA'$（线段垂直平分线的性质）"]] },
    { q: "使得 PA + PB 的值最小", m: "$A$、$B$ 在 $l$ 的同侧，用 $PA'$ 代替 $PA$，折线就能拉直。", at: [[2, "$\\therefore PA+PB=PA'+PB\\ge A'B$（两点之间线段最短）"]] },
    { q: "点 Q 到点 A'，点 A，点 B 这三个点的距离均相等", m: "先用 $QA=QA'$ 确定点 $Q$ 在 $l$ 上，再在 $l$ 上找 $QA=QB$ 的点。", at: [[3, "$\\because QA=QA'$"], [4, "$\\therefore QA=QA'=QB$"]] }],
  idea: "第 (1) 问数格子。第 (2) 问连接 $A'B$。第 (3) 问先确定点 $Q$ 在直线 $l$ 上，再用勾股定理找出 $QA=QB$ 的位置。",
  steps: [
    { title: "第 (1) 问：数格子，标出 A'", work: ["点 $A$ 在 $l$ 的左侧，到 $l$ 的距离是 $3$ 格", "从 $l$ 沿点 $A$ 所在的横线向右数 $3$ 格，标出点 $A'$（图中蓝色的点）"], why: "对称点到对称轴的距离相等，$AA'$ 又和 $l$ 垂直，所以沿着同一条横线数格子。" },
    { title: "第 (2) 问：连接 A'B，找到点 P", work: ["连接 $A'B$（图中红色虚线），交直线 $l$ 于点 $P$，点 $P$ 即为所求", "理由：$\\because l$ 是线段 $AA'$ 的垂直平分线，点 $P$ 在 $l$ 上", "$\\therefore PA=PA'$（线段垂直平分线的性质）", "$\\therefore PA+PB=PA'+PB\\ge A'B$（两点之间线段最短）", "点 $P$ 在线段 $A'B$ 上时，$PA+PB$ 最小"], why: "点 $A$、$B$ 在 $l$ 的同一侧，把 $A$ 换成另一侧的 $A'$，$PA'$ 和 $PB$ 就能连成一条线段。" },
    { title: "第 (3) 问：确定点 Q 在 l 上", work: ["$\\because QA=QA'$", "$\\therefore$ 点 $Q$ 在 $AA'$ 的垂直平分线上，即点 $Q$ 在直线 $l$ 上"], why: "三个距离相等，先抓住关于 $l$ 对称的 $A$、$A'$，点 $Q$ 的范围就缩小到一条直线。" },
    { title: "第 (3) 问：在 l 上找点，求 QB", work: ["取点 $B$ 所在的横线与 $l$ 的交点为 $Q$（图中绿色的点）", "点 $B$ 到 $l$ 的距离是 $5$ 格，所以 $QB=5$", "点 $A$ 到 $l$ 的距离是 $3$ 格，点 $A$ 比点 $Q$ 高 $4$ 格", "$\\therefore QA=\\sqrt{3^2+4^2}=\\sqrt{25}=5$（勾股定理）", "$\\because$ 点 $Q$ 在 $l$ 上，$\\therefore QA'=QA=5$（线段垂直平分线的性质）", "$\\therefore QA=QA'=QB$，点 $Q$ 就是要找的点", "$\\therefore QB=5$"], why: "网格里 $3$、$4$、$5$ 是常见的直角三角形，点 $A$ 到 $l$ 有 $3$ 格、到点 $B$ 所在横线有 $4$ 格，所以先试这个格点。" }],
  crux: 2, end: [4, "$\\therefore QB=5$"],
  check: "设 $l$ 上的点 $Q$ 比点 $B$ 所在的横线高 $h$ 格，由勾股定理得 $QB^2=5^2+h^2$，$QA^2=3^2+(4-h)^2$。$QA=QB$ 时，$25+h^2=9+16-8h+h^2$，所以 $h=0$。符合条件的点 $Q$ 只有这一个。",
  figures: [{ svg: "<svg viewBox=\"0 0 407 269\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"8.0\" y1=\"8.0\" x2=\"8.0\" y2=\"261.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"31.0\" y1=\"8.0\" x2=\"31.0\" y2=\"261.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"54.0\" y1=\"8.0\" x2=\"54.0\" y2=\"261.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"77.0\" y1=\"8.0\" x2=\"77.0\" y2=\"261.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"100.0\" y1=\"8.0\" x2=\"100.0\" y2=\"261.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"123.0\" y1=\"8.0\" x2=\"123.0\" y2=\"261.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"146.0\" y1=\"8.0\" x2=\"146.0\" y2=\"261.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"169.0\" y1=\"8.0\" x2=\"169.0\" y2=\"261.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"192.0\" y1=\"8.0\" x2=\"192.0\" y2=\"261.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"215.0\" y1=\"8.0\" x2=\"215.0\" y2=\"261.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"238.0\" y1=\"8.0\" x2=\"238.0\" y2=\"261.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"261.0\" y1=\"8.0\" x2=\"261.0\" y2=\"261.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"284.0\" y1=\"8.0\" x2=\"284.0\" y2=\"261.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"307.0\" y1=\"8.0\" x2=\"307.0\" y2=\"261.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"330.0\" y1=\"8.0\" x2=\"330.0\" y2=\"261.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"353.0\" y1=\"8.0\" x2=\"353.0\" y2=\"261.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"376.0\" y1=\"8.0\" x2=\"376.0\" y2=\"261.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"399.0\" y1=\"8.0\" x2=\"399.0\" y2=\"261.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"8.0\" y1=\"261.0\" x2=\"399.0\" y2=\"261.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"8.0\" y1=\"238.0\" x2=\"399.0\" y2=\"238.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"8.0\" y1=\"215.0\" x2=\"399.0\" y2=\"215.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"8.0\" y1=\"192.0\" x2=\"399.0\" y2=\"192.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"8.0\" y1=\"169.0\" x2=\"399.0\" y2=\"169.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"8.0\" y1=\"146.0\" x2=\"399.0\" y2=\"146.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"8.0\" y1=\"123.0\" x2=\"399.0\" y2=\"123.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"8.0\" y1=\"100.0\" x2=\"399.0\" y2=\"100.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"8.0\" y1=\"77.0\" x2=\"399.0\" y2=\"77.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"8.0\" y1=\"54.0\" x2=\"399.0\" y2=\"54.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"8.0\" y1=\"31.0\" x2=\"399.0\" y2=\"31.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"8.0\" y1=\"8.0\" x2=\"399.0\" y2=\"8.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><line x1=\"215.0\" y1=\"8.0\" x2=\"215.0\" y2=\"261.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-dasharray=\"7 4\"/><line x1=\"146.0\" y1=\"100.0\" x2=\"100.0\" y2=\"192.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"146.0\" y1=\"100.0\" x2=\"284.0\" y2=\"100.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"284.0\" y1=\"100.0\" x2=\"100.0\" y2=\"192.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"215.0\" y1=\"134.5\" x2=\"146.0\" y2=\"100.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"215.0\" y1=\"192.0\" x2=\"100.0\" y2=\"192.0\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"215.0\" y1=\"192.0\" x2=\"146.0\" y2=\"100.0\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"215.0\" y1=\"192.0\" x2=\"284.0\" y2=\"100.0\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><circle cx=\"146.0\" cy=\"100.0\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"100.0\" cy=\"192.0\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"284.0\" cy=\"100.0\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"215.0\" cy=\"134.5\" r=\"3\" fill=\"#e11d48\"/><circle cx=\"215.0\" cy=\"192.0\" r=\"3\" fill=\"#16a34a\"/><text x=\"143.0\" y=\"91.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"87.0\" y=\"198.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"297.0\" y=\"94.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">A'</text><text x=\"228.0\" y=\"148.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><text x=\"227.0\" y=\"210.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">Q</text><text x=\"224.0\" y=\"36.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">l</text></svg>", caption: "对称点 A'、最短路线的点 P、到三点距离相等的点 Q", legend: [
    { color: "#2563eb", style: "dash", label: "AA' 与 l 垂直，A、A' 到 l 都是 3 格" },
    { color: "#e11d48", style: "dash", label: "第 (2) 问：连接 A'B 交 l 于点 P，PA = PA'" },
    { color: "#16a34a", style: "dash", label: "第 (3) 问：QA = QA' = QB = 5" }] }],
  pitfalls: ["第 (2) 问直接延长 $AB$ 交 $l$，这样得到的不是最短路线。", "第 (2) 问没有留下连接 $A'B$ 的线，题目要求保留作图痕迹，会扣分。"],
  summary: "同侧两点到直线上一点的距离和最小：作一个点的对称点，再连线。到几个点距离相等，就找垂直平分线。" },

"22": { answer: "（1）$y=0.2x+0.8$；（2）不能。扶梯 $AB=12.5$ 米，$70$ 辆购物车叠放总长 $14.8$ 米，$14.8>12.5$",
  knowledge: [
    { name: "由表格写关系式", content: "$x$ 每增加 $1$，$y$ 都增加同一个数 $k$，那么 $y=kx+b$。先由表格求 $k$，再代入一组数求 $b$。" },
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。" }],
  keys: [
    { q: "购物车数量每增加 1 辆，购物车列的车身总长变化情况相同", m: "每多一辆，总长增加的米数都一样，可以从表格里减出来。", at: [[1, "每增加 $1$ 辆，总长增加 $1.2-1.0=0.2$（米）"]] },
    { q: "上方表格", m: "$1$ 辆时总长 $1.0$ 米，后面每多一辆就加一次相同的长度。", at: [[1, "$x$ 辆比 $1$ 辆多 $(x-1)$ 辆"]] },
    { q: "竖直高度 AC = 3.5 米，水平宽度 BC = 12 米", m: "$AC$、$BC$ 是直角三角形的两条直角边，能求出扶梯长 $AB$。", at: [[2, "$AB=\\sqrt{AC^2+BC^2}=\\sqrt{3.5^2+12^2}=\\sqrt{156.25}=12.5$（米）"]] },
    { q: "车头与车尾需同时处于扶梯承载区域 AB 内", m: "购物车列的总长不能超过 $AB$ 的长。", at: [[3, "$\\because14.8>12.5$"]] },
    { q: "70 辆购物车", m: "把 $x=70$ 代入第 (1) 问的关系式，求出总长。", at: [[3, "当 $x=70$ 时，$y=0.2\\times70+0.8=14.8$（米）"]] }],
  idea: "第 (1) 问看每多一辆增加多少米。第 (2) 问分别求出扶梯长和 $70$ 辆车的总长，再比较大小。",
  steps: [
    { title: "第 (1) 问：写关系式", work: ["每增加 $1$ 辆，总长增加 $1.2-1.0=0.2$（米）", "$x$ 辆比 $1$ 辆多 $(x-1)$ 辆", "$\\therefore y=1.0+0.2(x-1)$", "去括号，得 $y=1.0+0.2x-0.2$", "$\\therefore y=0.2x+0.8$"], why: "表格里 $1.0$、$1.2$、$1.4$、$1.6$、$1.8$ 相邻两个数都差 $0.2$，所以从 $1$ 辆的长度开始往上加。" },
    { title: "第 (2) 问：求扶梯 AB 的长", work: ["在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$（图中的直角标记），由勾股定理得", "$AB=\\sqrt{AC^2+BC^2}=\\sqrt{3.5^2+12^2}=\\sqrt{156.25}=12.5$（米）"], why: "购物车停在斜着的扶梯上，要和 $AB$ 比，不是和 $BC$ 比。" },
    { title: "第 (2) 问：求 70 辆车的总长并比较", work: ["当 $x=70$ 时，$y=0.2\\times70+0.8=14.8$（米）", "$\\because14.8>12.5$", "$\\therefore$ 该超市员工不能通过一次转运将全部的购物车转运完毕"], why: "一次运完，就是 $70$ 辆叠成一列，这一列的总长要不超过 $12.5$ 米才行。" }],
  crux: 3, end: [3, "该超市员工不能通过一次转运将全部的购物车转运完毕"],
  check: "反过来算一次最多运几辆：$0.2x+0.8=12.5$，解得 $x=58.5$，所以一次最多运 $58$ 辆，不够 $70$ 辆。",
  pitfalls: ["把关系式写成 $y=0.2x+1$，代入 $x=1$ 得 $1.2$，和表格里的 $1.0$ 不符。", "只写“不能”，没有写出 $AB$ 和 $70$ 辆车的长度，题目要求通过计算说明理由。"],
  summary: "判断“能不能放下”：求出要放的长度和能放的长度，再比较大小。" },

"23": { answer: "能。$EG=65\\ \\mathrm{cm}$，机器人通过需要 $36+10+10=56\\ \\mathrm{cm}$，$65>56$，该型号的扫地机器人能顺利地从入口处进入活动区",
  knowledge: [{ name: "勾股定理求两点距离", content: "两点的连线是斜的时候，沿水平方向和竖直方向作直角三角形，求出两条直角边，再用勾股定理求斜边。" }],
  keys: [
    { q: "AD = 250 cm，AB = 200 cm", m: "房间的总长和总宽，用来减去柜子的尺寸。", at: [[1, "$EK=250-120-70=60$"], [1, "$GK=200-135-40=25$"]] },
    { q: "BF = 120 cm，BI = 40 cm", m: "点 $E$ 到 $AB$ 的距离是 $120\\ \\mathrm{cm}$，到 $BC$ 的距离是 $40\\ \\mathrm{cm}$。", at: [[1, "$EK=250-120-70=60$"], [1, "$GK=200-135-40=25$"]] },
    { q: "DH = 135 cm，DM = 70 cm", m: "点 $G$ 到 $AD$ 的距离是 $135\\ \\mathrm{cm}$，到 $CD$ 的距离是 $70\\ \\mathrm{cm}$。", at: [[1, "$EK=250-120-70=60$"], [1, "$GK=200-135-40=25$"]] },
    { q: "直径为 36 cm", m: "机器人本身占的宽度是直径，不是半径。", at: [[3, "机器人通过需要的宽度是 $36+10+10=56$"]] },
    { q: "距离点 E 和点 G 的安全距离均至少为 10 cm", m: "两边各要留 $10\\ \\mathrm{cm}$，一共加两个 $10$。", at: [[3, "机器人通过需要的宽度是 $36+10+10=56$"]] },
    { goal: true, q: "能否顺利地从入口处进入活动区", m: "机器人要从点 $E$ 和点 $G$ 中间穿过，比较 $EG$ 和需要的宽度。" }],
  idea: "机器人要从点 $E$、$G$ 之间穿过。先作直角三角形求 $EG$，再算机器人通过需要多宽，最后比较。",
  steps: [
    { title: "作直角三角形，求两条直角边", work: ["过点 $E$ 作 $EK\\perp MG$，交 $MG$ 的延长线于点 $K$（图中蓝色虚线）", "$EK$ 等于房间的长 $AD$ 减去 $BF$ 和 $DM$：", "$EK=250-120-70=60$（$\\mathrm{cm}$）", "$GK$ 等于房间的宽 $AB$ 减去 $DH$ 和 $BI$：", "$GK=200-135-40=25$（$\\mathrm{cm}$）"], why: "$EG$ 是斜的，图上没有标长度。题目给的都是横向、竖向的尺寸，所以作一个横竖两边的直角三角形。" },
    { title: "用勾股定理求 EG", work: ["连接 $EG$（图中红色虚线）", "在 $\\mathrm{Rt}\\triangle EKG$ 中，$\\angle K=90^\\circ$，由勾股定理得", "$EG=\\sqrt{EK^2+GK^2}=\\sqrt{60^2+25^2}=\\sqrt{4225}=65$（$\\mathrm{cm}$）"], why: "$EG$ 就是点 $E$ 和点 $G$ 之间通道的宽度。" },
    { title: "和需要的宽度比较", work: ["机器人通过需要的宽度是 $36+10+10=56$（$\\mathrm{cm}$）", "$\\because65>56$", "$\\therefore$ 该型号的扫地机器人能顺利地从入口处进入活动区"], why: "机器人边缘离点 $E$、点 $G$ 都至少 $10\\ \\mathrm{cm}$，所以直径要加上两个 $10\\ \\mathrm{cm}$。" }],
  crux: 1, end: [3, "该型号的扫地机器人能顺利地从入口处进入活动区"],
  check: "换一个角度：$65-36=29$（$\\mathrm{cm}$），平均分到两边，每边有 $14.5\\ \\mathrm{cm}$，比要求的 $10\\ \\mathrm{cm}$ 大。",
  figures: [{ svg: "<svg viewBox=\"0 0 440 352\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"40.0,316.0 210.4,316.0 210.4,259.2 40.0,259.2\" fill=\"#1f2937\" fill-opacity=\"0.1\"/><polygon points=\"295.6,223.7 395.0,223.7 395.0,32.0 295.6,32.0\" fill=\"#1f2937\" fill-opacity=\"0.1\"/><polygon points=\"210.4,259.2 295.6,223.7 295.6,259.2\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><line x1=\"40.0\" y1=\"316.0\" x2=\"40.0\" y2=\"32.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"40.0\" y1=\"32.0\" x2=\"395.0\" y2=\"32.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"395.0\" y1=\"32.0\" x2=\"395.0\" y2=\"316.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"395.0\" y1=\"316.0\" x2=\"40.0\" y2=\"316.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"40.0\" y1=\"259.2\" x2=\"210.4\" y2=\"259.2\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"210.4\" y1=\"259.2\" x2=\"210.4\" y2=\"316.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"295.6\" y1=\"32.0\" x2=\"295.6\" y2=\"223.7\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"295.6\" y1=\"223.7\" x2=\"395.0\" y2=\"223.7\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"210.4\" y1=\"259.2\" x2=\"295.6\" y2=\"223.7\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"210.4\" y1=\"259.2\" x2=\"295.6\" y2=\"259.2\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"295.6\" y1=\"223.7\" x2=\"295.6\" y2=\"259.2\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M287.6 259.2 L287.6 251.2 L295.6 251.2\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"27.0\" y=\"34.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"408.0\" y=\"34.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"408.0\" y=\"330.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"27.0\" y=\"330.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"210.4\" y=\"335.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"29.0\" y=\"265.2\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">I</text><text x=\"295.6\" y=\"24.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><text x=\"408.0\" y=\"229.7\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><text x=\"206.4\" y=\"251.2\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"285.6\" y=\"217.7\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><text x=\"307.6\" y=\"273.2\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">K</text><text x=\"253.0\" y=\"277.2\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#2563eb\">60</text><text x=\"310.6\" y=\"246.4\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#2563eb\">25</text><text x=\"247.0\" y=\"234.4\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\">65</text><text x=\"125.2\" y=\"292.6\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">衣柜</text><text x=\"345.3\" y=\"136.4\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">书柜</text><text x=\"153.6\" y=\"117.2\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">活动区</text></svg>", caption: "作 EK⊥MG，在 Rt△EKG 中求通道宽 EG（单位：cm）", legend: [
    { color: "#e11d48", style: "dash", label: "EG，点 E 和点 G 之间的通道宽，长 65" },
    { color: "#2563eb", style: "dash", label: "作的两条直角边 EK = 60，GK = 25" }] }],
  pitfalls: ["安全距离只加了一个 $10\\ \\mathrm{cm}$，算成 $46\\ \\mathrm{cm}$。两边都要留，一共 $20\\ \\mathrm{cm}$。", "拿 $EK=60$ 当通道宽。点 $E$、$G$ 不在同一条水平线上，要求的是斜着的 $EG$。"],
  summary: "判断能不能通过：先求最窄处的宽度，再算通过需要的宽度，最后比较。" },

"24": { answer: "（1）出发时间 $x$，小明到小石潭的距离 $y_1$；（2）$300$，$20$；（3）$400$，$9{:}26$",
  knowledge: [
    { name: "自变量与因变量", content: "先变化、主动变化的量是自变量，在横轴上；跟着变化的量是因变量，在纵轴上。" },
    { name: "路程、速度、时间", content: "$\\text{速度}=\\text{路程}\\div\\text{时间}$，$\\text{时间}=\\text{路程}\\div\\text{速度}$。图象上的水平线段表示到小石潭的距离没有变，人停着没走。" }],
  keys: [
    { q: "小明到小石潭的距离 y₁（m）与其出发时间 x（min）之间的关系", m: "时间在变，距离跟着时间变。", at: [[1, "时间 $x$ 变化，小明到小石潭的距离 $y_1$ 跟着变化"]] },
    { q: "图 2", m: "从图 2 读出：$8\\ \\mathrm{min}$ 时到花圃，$32\\ \\mathrm{min}$ 时到石塔。花圃离小石潭 $2400\\ \\mathrm{m}$，石塔离小石潭 $4000\\ \\mathrm{m}$。", at: [[2, "$2400\\div8=300$"], [3, "$32-4=28$"]] },
    { q: "以 400 m/min 的速度骑行至石塔", m: "用花圃到石塔的路程除以这个速度，得到这一段骑了几分钟。", at: [[3, "$1600\\div400=4$"]] },
    { q: "匀速往返行驶", m: "游览车的速度一直不变，用一次往返的总路程除以时间就能求出速度，再用速度求游览车到花圃的时间。", at: [[4, "$4000\\times2\\div20=400$"], [5, "$2400\\div400=6$"]] },
    { q: "出发时刻均为早上 9：00", m: "图 3 的 $x=0$ 对应 $9{:}00$，求出分钟数后加到 $9{:}00$ 上。", at: [[5, "$9{:}00$ 再过 $26\\ \\mathrm{min}$ 是 $9{:}26$"]] },
    { q: "从花圃上车前往石塔", m: "小红要等游览车再次往石塔方向开、经过花圃时才上车。", at: [[5, "游览车 $20\\ \\mathrm{min}$ 时回到小石潭，再开往花圃"]] }],
  idea: "第 (2) 问用小明到石塔的时刻倒推他离开花圃的时刻。第 (3) 问先求游览车的速度，再求游览车第二次往石塔方向经过花圃的时刻。",
  steps: [
    { title: "第 (1) 问：找自变量和因变量", work: ["时间 $x$ 变化，小明到小石潭的距离 $y_1$ 跟着变化", "$\\therefore$ 自变量是出发时间 $x$，因变量是小明到小石潭的距离 $y_1$"], why: "看图 2 的两条轴：横轴是自变量，纵轴是因变量。" },
    { title: "第 (2) 问：求小明第一段的速度", work: ["图 2 中，$8\\ \\mathrm{min}$ 时小明到小石潭的距离是 $2400\\ \\mathrm{m}$", "$2400\\div8=300$（$\\mathrm{m/min}$）"], why: "从小石潭到花圃对应图 2 的第一段上升的线，路程是 $2400\\ \\mathrm{m}$，时间是 $8\\ \\mathrm{min}$。" },
    { title: "第 (2) 问：求小明在花圃游玩的时间", work: ["花圃到石塔的路程是 $4000-2400=1600$（$\\mathrm{m}$）", "骑行这一段用的时间是 $1600\\div400=4$（$\\mathrm{min}$）", "$\\because$ 小明 $32\\ \\mathrm{min}$ 时到达石塔", "$\\therefore$ 离开花圃的时间是 $32-4=28$（$\\mathrm{min}$）", "$\\because$ 小明 $8\\ \\mathrm{min}$ 时到达花圃", "$\\therefore$ 游玩的时间是 $28-8=20$（$\\mathrm{min}$）"], why: "图 2 没有标出离开花圃的时刻，但知道到达石塔的时刻和这一段的速度，可以倒着推。" },
    { title: "第 (3) 问：求游览车的速度", work: ["图 3 中，游览车 $20\\ \\mathrm{min}$ 时第一次回到小石潭", "小石潭到石塔是 $4000\\ \\mathrm{m}$，一去一回走了两个 $4000\\ \\mathrm{m}$", "$4000\\times2\\div20=400$（$\\mathrm{m/min}$）"], why: "图 3 的虚线从 $0$ 升到 $4000$ 再降到 $0$，是一次往返，用了 $20\\ \\mathrm{min}$。" },
    { title: "第 (3) 问：求小红再次上车的时刻", work: ["游览车从小石潭到花圃用的时间是 $2400\\div400=6$（$\\mathrm{min}$）", "游览车 $20\\ \\mathrm{min}$ 时回到小石潭，再开往花圃", "$\\therefore$ 再次到花圃的时间是 $20+6=26$（$\\mathrm{min}$）", "$9{:}00$ 再过 $26\\ \\mathrm{min}$ 是 $9{:}26$"], why: "图 3 中小红那条水平线段的右端点（图解里右边的红点），表示小红离开花圃的时刻，这时游览车正往石塔方向开。" }],
  crux: 5, end: [5, "$9{:}00$ 再过 $26\\ \\mathrm{min}$ 是 $9{:}26$"],
  check: "$26\\ \\mathrm{min}$ 从花圃出发，到石塔还要 $1600\\div400=4$（$\\mathrm{min}$），$26+4=30$。游览车第二次到石塔的时间是 $10+20=30$（$\\mathrm{min}$），两个结果相同。",
  figures: [{ svg: "<svg viewBox=\"0 0 450 262\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"52.0\" y1=\"222.0\" x2=\"434.8\" y2=\"222.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"52.0\" y1=\"222.0\" x2=\"52.0\" y2=\"17.4\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><path d=\"M427.8 218.0 L434.8 222.0 L427.8 226.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><path d=\"M48.0 24.4 L52.0 17.4 L56.0 24.4\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"52.0\" y1=\"116.4\" x2=\"404.0\" y2=\"116.4\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"32.0\" y=\"121.4\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2400</text><line x1=\"52.0\" y1=\"46.0\" x2=\"404.0\" y2=\"46.0\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"32.0\" y=\"51.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4000</text><line x1=\"104.8\" y1=\"222.0\" x2=\"104.8\" y2=\"116.4\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><line x1=\"280.8\" y1=\"222.0\" x2=\"280.8\" y2=\"116.4\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><line x1=\"316.0\" y1=\"222.0\" x2=\"316.0\" y2=\"46.0\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><text x=\"104.8\" y=\"239.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">6</text><text x=\"140.0\" y=\"239.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">10</text><text x=\"228.0\" y=\"239.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">20</text><text x=\"280.8\" y=\"239.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">26</text><text x=\"316.0\" y=\"239.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">30</text><text x=\"404.0\" y=\"239.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">40</text><text x=\"42.0\" y=\"236.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">O</text><line x1=\"52.0\" y1=\"222.0\" x2=\"104.8\" y2=\"116.4\" stroke=\"#e11d48\" stroke-width=\"3.4\"/><line x1=\"104.8\" y1=\"116.4\" x2=\"280.8\" y2=\"116.4\" stroke=\"#e11d48\" stroke-width=\"3.4\"/><line x1=\"280.8\" y1=\"116.4\" x2=\"316.0\" y2=\"46.0\" stroke=\"#e11d48\" stroke-width=\"3.4\"/><line x1=\"52.0\" y1=\"222.0\" x2=\"140.0\" y2=\"46.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><line x1=\"140.0\" y1=\"46.0\" x2=\"228.0\" y2=\"222.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><line x1=\"228.0\" y1=\"222.0\" x2=\"316.0\" y2=\"46.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><line x1=\"316.0\" y1=\"46.0\" x2=\"404.0\" y2=\"222.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><circle cx=\"104.8\" cy=\"116.4\" r=\"3.6\" fill=\"#e11d48\"/><circle cx=\"280.8\" cy=\"116.4\" r=\"3.6\" fill=\"#e11d48\"/><text x=\"60\" y=\"14\" text-anchor=\"start\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">y₂ (m)</text><text x=\"422\" y=\"254\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">x (min)</text></svg>", caption: "图 3 的关键时刻：小红 6 min 到花圃，26 min 离开花圃", legend: [
    { color: "#e11d48", style: "solid", label: "小红；两个红点是到花圃和离开花圃的时刻" },
    { color: "#1f2937", style: "dash", label: "游览车，每 20 min 往返一次" }] }],
  pitfalls: ["把 $32-8=24$ 当成游玩时间，忘了减去骑到石塔的 $4\\ \\mathrm{min}$。", "游览车从石塔返回时也经过花圃，时间是 $14\\ \\mathrm{min}$，但这时车开往小石潭，不能去石塔，不能填 $9{:}14$。"],
  summary: "看图象解行程题：先弄清每一段线表示谁在做什么，再用路程、速度、时间的关系求没标出的时刻。",
  stemIssue: "题干“景区内有一班游览车于从小石潭发车”不通顺，“于”字后面像是漏印了发车时刻。第 (3) 问已说明游览车早上 9:00 出发，不影响解题。" },

"25": { answer: "（1）$45+\\dfrac14\\alpha$；（2）$PQ=QB$；（3）$\\sqrt{29}$",
  knowledge: [
    { name: "轴对称的性质", content: "点 $A$ 与点 $P$ 关于 $CM$ 对称，那么 $CM$ 垂直平分 $AP$，$CA=CP$。" },
    { name: "等腰三角形的角", content: "等边对等角。顶角是 $\\beta$ 时，每个底角是 $\\dfrac{180^\\circ-\\beta}{2}$。两个角相等时，它们所对的边也相等（等角对等边）。" },
    { name: "全等三角形", content: "用 SAS、AAS 证明全等后，对应边相等。要把分散的线段转到一起时用。" }],
  keys: [
    { q: "AB = AC，∠BAC = α", m: "两个底角相等，都是 $90^\\circ-\\dfrac12\\alpha$。", at: [[1, "$\\therefore\\angle ACB=\\angle ABC=\\dfrac{180^\\circ-\\alpha}{2}=90^\\circ-\\dfrac12\\alpha$（等边对等角）"], [4, "$AC=BA$（已知）"]] },
    { q: "作点 A 关于射线 CM 的对称点 P", m: "$CA=CP$，$CM\\perp AP$，$AH=PH$。三问都要用。", at: [[2, "$\\therefore CA=CP$（轴对称的性质）"], [5, "$\\therefore CM\\perp AP$，$PH=AH=2$，$CP=CA$（轴对称的性质）"]] },
    { q: "点 P 位于直线 BC 上", m: "这时 $\\angle ACP$ 就是 $\\angle ACB$。", at: [[2, "$\\because$ 点 $P$ 在直线 $BC$ 上"]] },
    { q: "∠AQC = α", m: "在 $\\triangle AQC$ 中求出 $\\angle QAC$，会发现 $QA=QC$。", at: [[3, "$\\because\\angle AQC=\\alpha$"]] },
    { q: "CP ⊥ AB", m: "多出一个直角，能证明 $\\angle PAB=\\angle ACH$。", at: [[5, "$\\because CP\\perp AB$"]] },
    { q: "AH = 2，BP = √5", m: "由 $AH$ 能求出 $AP$；$BP$ 是斜着的，要作垂线，把 $BP$ 放进直角三角形里用勾股定理。", at: [[5, "$\\therefore AP=AH+PH=4$"], [7, "$\\therefore PN=\\sqrt{BP^2-BN^2}=\\sqrt{5-4}=1$（勾股定理）"]] }],
  idea: "三问都从对称得到 $CA=CP$ 开始。第 (1) 问在等腰三角形 $CAP$ 中求底角。第 (2) 问证明 $QA=QC$ 和 $AP=BC$，再相减。第 (3) 问作 $BN\\perp AP$，用全等求出 $CH$，再在 $\\mathrm{Rt}\\triangle ACH$ 中求 $AC$。",
  steps: [
    { title: "第 (1) 问：求 ∠ACB", work: ["$\\because AB=AC$，$\\angle BAC=\\alpha$", "$\\therefore\\angle ACB=\\angle ABC=\\dfrac{180^\\circ-\\alpha}{2}=90^\\circ-\\dfrac12\\alpha$（等边对等角）"], why: "要求的 $\\angle APC$ 在 $\\triangle CAP$ 里，$\\triangle CAP$ 的顶角 $\\angle ACP$ 就是 $\\angle ACB$，所以先求 $\\angle ACB$。" },
    { title: "第 (1) 问：在等腰三角形 CAP 中求底角", work: ["$\\because$ 点 $A$、$P$ 关于 $CM$ 对称", "$\\therefore CA=CP$（轴对称的性质）", "$\\therefore\\angle APC=\\angle PAC$（等边对等角）", "$\\because$ 点 $P$ 在直线 $BC$ 上", "$\\therefore\\angle ACP=\\angle ACB=90^\\circ-\\dfrac12\\alpha$", "$\\therefore\\angle APC=\\dfrac{180^\\circ-\\left(90^\\circ-\\frac12\\alpha\\right)}{2}=45^\\circ+\\dfrac14\\alpha$"], why: "对称给出 $CA=CP$，$\\triangle CAP$ 是等腰三角形，知道顶角就能求底角。" },
    { title: "第 (2) 问：证明 QA = QC", work: ["由第 (1) 问的计算，$\\angle ACB=90^\\circ-\\dfrac12\\alpha$", "$\\because\\angle AQC=\\alpha$", "$\\therefore\\angle QAC=180^\\circ-\\alpha-\\left(90^\\circ-\\dfrac12\\alpha\\right)=90^\\circ-\\dfrac12\\alpha$（三角形内角和）", "$\\because$ 点 $B$ 在 $QC$ 上，$\\angle QCA$ 就是 $\\angle ACB$", "$\\therefore\\angle QAC=\\angle QCA$", "$\\therefore QA=QC$（等角对等边）"], why: "$PQ$ 在 $QA$ 上，$QB$ 在 $QC$ 上，所以先看 $QA$ 和 $QC$ 是否相等。" },
    { title: "第 (2) 问：证明 AP = BC，再相减", work: ["$\\because CA=CP$（轴对称的性质）", "$\\because$ 点 $P$ 在 $QA$ 上，$\\angle CAP$ 就是 $\\angle QAC$", "$\\therefore\\angle CPA=\\angle CAP=90^\\circ-\\dfrac12\\alpha$（等边对等角）", "$\\therefore\\angle ACP=180^\\circ-2\\left(90^\\circ-\\dfrac12\\alpha\\right)=\\alpha$（三角形内角和）", "$\\therefore\\angle ACP=\\angle BAC$", "在 $\\triangle ACP$ 和 $\\triangle BAC$ 中，", "$AC=BA$（已知）", "$\\angle ACP=\\angle BAC$（已证）", "$CP=AC$（已证）", "$\\therefore\\triangle ACP\\cong\\triangle BAC$（SAS）", "$\\therefore AP=BC$（全等三角形的对应边相等）", "$\\because PQ=QA-AP$，$QB=QC-BC$", "$\\therefore PQ=QB$"], why: "已经有 $QA=QC$，只要再减去相等的 $AP$ 和 $BC$，剩下的 $PQ$ 和 $QB$ 就相等。" },
    { title: "第 (3) 问：求 AP，找一组等角", work: ["$\\because$ 点 $A$、$P$ 关于 $CM$ 对称，$AH=2$", "$\\therefore CM\\perp AP$，$PH=AH=2$，$CP=CA$（轴对称的性质）", "$\\therefore AP=AH+PH=4$", "$\\therefore\\angle CAP=\\angle CPA$（等边对等角）", "在 $\\mathrm{Rt}\\triangle ACH$ 中，$\\angle ACH=90^\\circ-\\angle CAP$（直角三角形两锐角互余）", "$\\because CP\\perp AB$", "$\\therefore$ 在 $\\mathrm{Rt}\\triangle APE$ 中，$\\angle PAB=90^\\circ-\\angle CPA$（直角三角形两锐角互余）", "$\\therefore\\angle PAB=\\angle ACH$（等角的余角相等）"], why: "图中有两个直角 $\\angle AHC$ 和 $\\angle AEP$，又有 $\\angle CAP=\\angle CPA$，所以想到比较 $\\angle CAP$、$\\angle CPA$ 的余角。" },
    { title: "第 (3) 问：作 BN ⊥ AP，证明全等", work: ["过点 $B$ 作 $BN\\perp AP$，交 $AP$ 的延长线于点 $N$（图中红色虚线）", "在 $\\triangle ABN$ 和 $\\triangle CAH$ 中，", "$\\angle ANB=\\angle CHA=90^\\circ$", "$\\angle BAN=\\angle ACH$（已证，$\\angle BAN$ 就是 $\\angle PAB$）", "$AB=CA$（已知）", "$\\therefore\\triangle ABN\\cong\\triangle CAH$（AAS）", "$\\therefore BN=AH=2$，$AN=CH$（全等三角形的对应边相等）"], why: "$AB=CA$，又有一组等角，还差一个直角就能证明全等，所以从点 $B$ 向 $AP$ 作垂线。" },
    { title: "第 (3) 问：用两次勾股定理求 AC", work: ["在 $\\mathrm{Rt}\\triangle BPN$ 中，$BP=\\sqrt5$，$BN=2$", "$\\therefore PN=\\sqrt{BP^2-BN^2}=\\sqrt{5-4}=1$（勾股定理）", "$\\therefore AN=AP+PN=4+1=5$", "$\\therefore CH=AN=5$", "在 $\\mathrm{Rt}\\triangle ACH$ 中，$AC=\\sqrt{AH^2+CH^2}=\\sqrt{2^2+5^2}=\\sqrt{29}$（勾股定理）"], why: "$AC$ 在 $\\mathrm{Rt}\\triangle ACH$ 里，$AH=2$ 已知，只差 $CH$，而 $CH$ 等于 $AN$。" }],
  crux: 6, end: [7, "$AC=\\sqrt{AH^2+CH^2}=\\sqrt{2^2+5^2}=\\sqrt{29}$"],
  figures: [{ svg: "<svg viewBox=\"0 0 440 330\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"276.3,32.6 166.0,290.0 92.5,216.5\" fill=\"#e11d48\" fill-opacity=\"0.13\"/><polygon points=\"386.6,290.0 276.3,32.6 202.8,106.2\" fill=\"#2563eb\" fill-opacity=\"0.13\"/><line x1=\"0.7\" y1=\"290.0\" x2=\"404.8\" y2=\"290.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"276.3\" y1=\"32.6\" x2=\"5.9\" y2=\"303.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"276.3\" y1=\"32.6\" x2=\"166.0\" y2=\"290.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"276.3\" y1=\"32.6\" x2=\"386.6\" y2=\"290.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"386.6\" y1=\"290.0\" x2=\"129.2\" y2=\"179.7\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"166.0\" y1=\"290.0\" x2=\"129.2\" y2=\"179.7\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"386.6\" y1=\"290.0\" x2=\"173.4\" y2=\"76.7\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"166.0\" y1=\"290.0\" x2=\"92.5\" y2=\"216.5\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M98.9 222.9 L105.2 216.5 L98.9 210.1\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><path d=\"M209.2 112.6 L215.5 106.2 L209.2 99.8\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><path d=\"M207.6 213.3 L210.7 205.9 L203.4 202.7\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><path d=\"M255.1 53.8 A30 30 0 0 0 264.5 60.2\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><path d=\"M362.6 266.0 A34 34 0 0 1 373.2 258.7\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><text x=\"282.3\" y=\"23.6\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"170.0\" y=\"309.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"390.6\" y=\"309.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"117.2\" y=\"176.7\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><text x=\"188.8\" y=\"109.2\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><text x=\"20.9\" y=\"310.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text><text x=\"79.5\" y=\"214.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N</text><text x=\"210.2\" y=\"228.1\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"244.2\" y=\"131.6\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"163.4\" y=\"76.7\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text></svg>", caption: "第 (3) 问：作 BN⊥AP，△ABN 与 △CAH 全等", legend: [
    { color: "#e11d48", style: "dash", label: "新作的垂线段 BN，BN = AH = 2" },
    { color: "#e11d48", style: "fill", label: "△ABN" },
    { color: "#2563eb", style: "fill", label: "△CAH，和 △ABN 全等" },
    { color: "#16a34a", style: "mark", label: "相等的角：∠BAN = ∠ACH" }] }],
  pitfalls: ["第 (1) 问的横线后面已经印了“$^\\circ$”，只填 $45+\\dfrac14\\alpha$，不要再写度的符号。", "第 (3) 问用了第 (2) 问的条件 $\\angle AQC=\\alpha$。这个条件只在第 (2) 问成立，第 (3) 问不能用。"],
  summary: "遇到对称点，先写出相等的边和垂直；有一组等边和一组等角时，作垂线补一个直角，用 AAS 证全等。",
  stemIssue: "第 (3) 问只看文字条件，还有另一种图形也满足：从点 $B$ 向直线 $AP$ 作垂线，垂足 $N$ 落在线段 $AP$ 上，这时 $AN=4-1=3$，$AC=\\sqrt{2^2+3^2}=\\sqrt{13}$。题目指明“如图 3”，图 3 中 $\\angle APB$ 是钝角，垂足 $N$ 在 $AP$ 的延长线上，所以填 $\\sqrt{29}$。" }
} };
