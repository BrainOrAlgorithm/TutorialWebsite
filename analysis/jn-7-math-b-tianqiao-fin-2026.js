/* 2026年济南市天桥区七年级（下）期末数学 · 逐题精讲 */
(function () {
(window.QC_ANA = window.QC_ANA || {})["jn-7-math-b-tianqiao-fin-2026"] = { q: {
"1": { answer: "B",
  knowledge: [{ name: "轴对称图形", content: "一个图形沿一条直线对折，直线两旁的部分能完全重合，这个图形就是轴对称图形，这条直线叫作对称轴。对称轴可以是横的、竖的，也可以是斜的。" }],
  keys: [{ q: "轴对称图形", m: "要能找到一条直线，沿这条直线对折后两边完全重合；这条直线可以是斜的。", at: [[1, "两边能完全重合"]] }],
  idea: "每个标志都试着找对称轴：先试竖线和横线，再试斜线。",
  steps: [{ title: "给 B 标志找对称轴", work: ["B 标志的外框是正六边形。连接正六边形左上角的顶点和右下角的顶点，得到一条斜线。", "沿这条斜线对折，两边能完全重合，所以 B 标志是轴对称图形。"], why: "B 标志左右对折、上下对折都不重合，这时还不能下结论，要再试斜线。" }],
  options: [
    { key: "A", correct: false, reason: "鲸鱼的头和尾不一样，背和肚子也不一样，沿哪条直线对折都不能重合。" },
    { key: "B", correct: true, reason: "有一条斜着的对称轴，过正六边形左上角和右下角的两个顶点。" },
    { key: "C", correct: false, reason: "这个标志绕中心转 $60^\\circ$ 能和自己重合，但花瓣都朝同一个方向绕，对折后绕的方向变反，不能重合。" },
    { key: "D", correct: false, reason: "中间的“N”左右对折或上下对折，斜线都会从“左上到右下”变成“左下到右上”；沿斜着的直线对折，两条竖线就不再是竖的。所以怎样对折都不能重合。" }],
  pitfalls: ["只试竖线和横线，就会把 B 标志误判成不是轴对称图形。", "把“转一转能重合”当成“对折能重合”，就会误选 C 或 D。"],
  summary: "判断轴对称图形，要把竖线、横线、斜线都试一遍，只要有一条能对折重合就是。" },

"2": { answer: "C",
  knowledge: [{ name: "用科学记数法表示小于 1 的正数", content: "写成 $a\\times10^{-n}$，其中 $1\\le a<10$，$n$ 是正整数。$n$ 等于小数点向右移动的位数。" }],
  keys: [{ q: "科学记数法", m: "乘号前面的数 $a$ 要大于或等于 $1$，并且小于 $10$。", at: [[1, "$a=2.2$"]] },
    { q: "0.000000022", m: "数小数点要向右移几位，就知道 $10$ 的指数是负几。", at: [[2, "0.000000022"]] }],
  idea: "先定乘号前面的数 $a$，再数小数点移动的位数。",
  steps: [
    { title: "定出乘号前面的数", work: ["把小数点移到第一个不是 0 的数字 2 的后面，得到 $a=2.2$。"], why: "$a$ 的整数部分只能有一位，而且不能是 0。" },
    { title: "数小数点移动的位数", work: ["从 0.000000022 变到 2.2，小数点向右移动了 $8$ 位。", "$\\therefore 0.000000022=2.2\\times10^{-8}$"], why: "小数点向右移 $8$ 位，数变大了，要乘 $10^{-8}$ 才能变回原来的数。" }],
  crux: 2, end: [2, "$\\therefore 0.000000022=2.2\\times10^{-8}$"],
  options: [
    { key: "A", correct: false, reason: "乘号前面的 $0.22$ 小于 $1$，不符合科学记数法的写法。" },
    { key: "B", correct: false, reason: "小数点只数了 $7$ 位，少数了一位。" },
    { key: "C", correct: true, reason: "$2.2$ 在 $1$ 和 $10$ 之间，指数 $-8$ 也对。" },
    { key: "D", correct: false, reason: "乘号前面的 $22$ 大于 $10$，不符合科学记数法的写法。" }],
  pitfalls: ["只数小数点后面 0 的个数（$7$ 个），忘了还要越过第一个 2，会误选 B。"],
  summary: "小于 1 的数：先把小数点移到第一个非 0 数字后面，移了几位，指数就是负几。" },

"3": { answer: "D",
  knowledge: [{ name: "幂的运算", content: "同底数幂相乘，指数相加：$a^m\\cdot a^n=a^{m+n}$；同底数幂相除，指数相减：$a^m\\div a^n=a^{m-n}$（$a\\ne0$）；积的乘方，每个因数都要乘方：$(ab)^n=a^nb^n$；幂的乘方，指数相乘：$(a^m)^n=a^{mn}$。" },
    { name: "合并同类项", content: "只把系数相加，字母和字母的指数不变。" }],
  keys: [{ q: "计算正确", m: "四个式子要各自算出正确结果，再和选项里写的结果比。", at: [["idea", "先分清是加法、除法、乘方还是乘法"]] }],
  idea: "每个式子先分清是加法、除法、乘方还是乘法，再用对应的法则。",
  steps: [{ title: "逐项算出正确结果", work: ["A：$m^5+m^5=2m^5$（合并同类项）", "B：$m^{16}\\div m^4=m^{16-4}=m^{12}$（同底数幂相除，指数相减）", "C：$(3m^3)^3=3^3\\cdot(m^3)^3=27m^9$（积的乘方、幂的乘方）", "D：$2m^2\\cdot m^2=2m^{2+2}=2m^4$（同底数幂相乘，指数相加）"], why: "四个选项用的法则各不相同，一项一项算最稳。" }],
  end: [1, "$2m^2\\cdot m^2=2m^{2+2}=2m^4$"],
  options: [
    { key: "A", correct: false, reason: "把加法当成乘法，指数相加成了 $10$；加法只加系数，指数不变。" },
    { key: "B", correct: false, reason: "把指数相除了，$16\\div4=4$；同底数幂相除，指数应该相减。" },
    { key: "C", correct: false, reason: "系数和指数都用了加法：$3+3=6$。系数应该是 $3^3=27$，指数应该相乘，$3\\times3=9$。" },
    { key: "D", correct: true, reason: "系数 $2$ 照写，指数相加得 $4$。" }],
  pitfalls: ["看到两个 $m^5$ 就把指数相加，忘了中间是加号。", "积的乘方漏掉系数，或者把 $3^3$ 算成 $3\\times3$。"],
  summary: "先看运算符号，再选法则：加法合并系数，乘法指数相加，除法指数相减，乘方指数相乘。" },

"4": { answer: "C",
  knowledge: [{ name: "事件的分类", content: "一定会发生的叫必然事件；一定不会发生的叫不可能事件；可能发生也可能不发生的叫随机事件。" }],
  keys: [{ q: "随机事件", m: "要找“可能发生，也可能不发生”的那一项。", at: [["C", "可能发生，也可能不发生"]] }],
  idea: "把每个成语说的事想清楚，再问一句：这件事一定会发生、一定不会发生，还是说不准。",
  steps: [{ title: "判断每件事会不会发生", work: ["旭日东升：太阳早晨从东方升起，一定发生，是必然事件。", "画饼充饥：画出来的饼不能填饱肚子，一定不发生，是不可能事件。", "守株待兔：守在树桩旁等兔子撞上来，说不准会不会发生，是随机事件。", "竹篮打水：竹篮有缝，打不上水，一定不发生，是不可能事件。"], why: "三类事件的区别只在“能不能事先确定结果”。" }],
  options: [
    { key: "A", correct: false, reason: "结果事先能确定：一定发生。" },
    { key: "B", correct: false, reason: "结果事先能确定：一定不发生。" },
    { key: "C", correct: true, reason: "兔子撞树的事可能发生，也可能不发生，事先不能确定。" },
    { key: "D", correct: false, reason: "结果事先能确定：一定不发生。" }],
  pitfalls: ["把“很难发生”当成“不可能发生”，会漏掉守株待兔。机会很小的事，仍然是随机事件。"],
  summary: "判断事件类型，只问一句：事先能不能确定它发生或不发生，不能确定的就是随机事件。" },

"5": { answer: "B",
  knowledge: [{ name: "三角形的三边关系", content: "三角形任意两边的和大于第三边。" }],
  keys: [{ q: "把其中一根小棒剪开", m: "剪开后两段的长度加起来，等于剪开前那一根的长度。", at: [[1, "剪开后两段的和，等于剪开前那根小棒的长度。"]] },
    { q: "能组成三角形", m: "剪出来的两段加起来，要比没剪的那一根长。", at: [[1, "剪开后两段的和，要大于没剪的那根小棒（三角形任意两边的和大于第三边）。"]] },
    { q: "乙比甲长", src: "题图", m: "比出哪根更长，就知道该剪哪根。", at: [[2, "从题图看出，乙比甲长"]] }],
  idea: "先弄清剪开的那根要满足什么条件，再看图比甲、乙的长短。",
  steps: [
    { title: "找出剪开的那根要满足的条件", work: ["剪开后两段的和，等于剪开前那根小棒的长度。", "剪开后两段的和，要大于没剪的那根小棒（三角形任意两边的和大于第三边）。", "所以剪开的那根，要比没剪的那根长。"], why: "三角形的三条边是“剪出来的两段”和“没剪的那根”，所以想到三边关系。" },
    { title: "看图比长短", work: ["从题图看出，乙比甲长，所以剪开的小棒是乙。", "例如把乙从正中间剪开，两段一样长，加起来比甲长，就能和甲组成三角形。"], why: "条件是“剪长的那根”，题图正好画出了谁长谁短。" }],
  crux: 1, end: [2, "剪开的小棒是乙"],
  options: [
    { key: "A", correct: false, reason: "剪甲，两段加起来只有甲那么长，比乙短，围不成三角形。" },
    { key: "B", correct: true, reason: "剪较长的乙，两段的和大于甲。" },
    { key: "C", correct: false, reason: "剪甲不行，所以不能说“甲或乙”都可以。" },
    { key: "D", correct: false, reason: "剪乙可以，所以不能说都不可以。" }],
  check: "取两个数试一试：设甲长 $8$，乙长 $10$。剪甲时，两段的和是 $8$，小于 $10$，不行；把乙剪成 $5$ 和 $5$，三边是 $5$、$5$、$8$，而 $5+5=10>8$，可以。",
  pitfalls: ["以为剪哪根都行，没有想到两段的和不会变长，会误选 C。"],
  summary: "把一根小棒剪成两段，再和另一根围三角形，要剪较长的那根。" },

"6": { answer: "D",
  knowledge: [{ name: "平行线的性质", content: "两直线平行，内错角相等。" }, { name: "平行于同一条直线的两条直线平行", content: "如果 $a\\parallel b$，$b\\parallel c$，那么 $a\\parallel c$。在折线的拐角处作平行线时常用。" }],
  keys: [{ q: "滑雪杖 AB 和滑雪板 DE 平行", m: "有平行线，就能把 $30^\\circ$ 和 $80^\\circ$ 用内错角搬到点 $C$ 处。", at: [[1, "$\\because AB\\parallel DE$（已知）"]] },
    { q: "滑雪杖 AB 与大腿 BC 的夹角为 30°", m: "也就是 $\\angle ABC=30^\\circ$。", at: [[2, "$\\therefore\\angle BCF=\\angle ABC=30^\\circ$"]] },
    { q: "小腿 CE 与滑雪板 DE 的夹角为 80°", m: "也就是 $\\angle CED=80^\\circ$。", at: [[3, "$\\therefore\\angle ECF=\\angle CED=80^\\circ$"]] },
    { goal: true, q: "大腿与小腿的夹角 ∠C 的度数", m: "也就是求 $\\angle BCE$，它由点 $C$ 处的两个角拼成。" }],
  idea: "过拐点 $C$ 作 $AB$ 的平行线，把 $\\angle BCE$ 分成两个角，每个角都用“内错角相等”求出来，再相加。",
  steps: [
    { title: "过点 C 作平行线", work: ["过点 $C$ 向右作 $CF\\parallel AB$（图中红色虚线）。", "$\\because AB\\parallel DE$（已知）", "$\\therefore CF\\parallel DE$（平行于同一条直线的两条直线平行）"], why: "$AB$ 和 $DE$ 之间没有一条直线同时与它们相交，内错角用不上，所以在拐点 $C$ 处添一条平行线。" },
    { title: "求 ∠BCF", work: ["$\\because CF\\parallel AB$", "$\\therefore\\angle BCF=\\angle ABC=30^\\circ$（两直线平行，内错角相等）"], why: "直线 $BC$ 同时与 $AB$、$CF$ 相交，正好形成一对内错角。" },
    { title: "求 ∠ECF", work: ["$\\because CF\\parallel DE$", "$\\therefore\\angle ECF=\\angle CED=80^\\circ$（两直线平行，内错角相等）"], why: "直线 $CE$ 同时与 $CF$、$DE$ 相交，也形成一对内错角。" },
    { title: "两个角相加", work: ["$\\angle BCE=\\angle BCF+\\angle ECF=30^\\circ+80^\\circ=110^\\circ$"], why: "$CF$ 在 $\\angle BCE$ 的内部，所以两个小角相加就是 $\\angle BCE$。" }],
  crux: 1, end: [4, "$\\angle BCE=\\angle BCF+\\angle ECF=30^\\circ+80^\\circ=110^\\circ$"],
  options: [
    { key: "A", correct: false, reason: "只看到 $80^\\circ$，漏加了 $30^\\circ$。" },
    { key: "B", correct: false, reason: "凭图估成了直角，没有计算。" },
    { key: "C", correct: false, reason: "用 $180^\\circ-80^\\circ$ 得到 $100^\\circ$，没有用到 $30^\\circ$。" },
    { key: "D", correct: true, reason: "$\\angle BCF$ 与 $\\angle ECF$ 的和。" }],
  figures: [
 {
  "svg": "<svg viewBox=\"0 0 380 235\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"60.0\" y1=\"35.0\" x2=\"250.0\" y2=\"35.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"250.0\" y1=\"35.0\" x2=\"150.4\" y2=\"92.5\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"150.4\" y1=\"92.5\" x2=\"170.4\" y2=\"205.8\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"205.8\" x2=\"170.4\" y2=\"205.8\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"150.4\" y1=\"92.5\" x2=\"325.0\" y2=\"92.5\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"6 4\"/><path d=\"M226.0 35.0A24 24 0 0 0 229.2 47.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><path d=\"M174.4 92.5A24 24 0 0 0 171.2 80.5\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><path d=\"M152.4 205.8A18 18 0 0 1 167.3 188.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><path d=\"M153.5 110.2A18 18 0 0 0 168.4 92.5\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><text x=\"47.0\" y=\"35.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"263.0\" y=\"35.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"136.4\" y=\"92.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"47.0\" y=\"205.8\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"183.4\" y=\"209.8\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"338.0\" y=\"92.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"204.0\" y=\"48.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" fill=\"#2563eb\">30°</text><text x=\"197.4\" y=\"80.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" fill=\"#2563eb\">30°</text><text x=\"139.4\" y=\"191.8\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" fill=\"#16a34a\">80°</text><text x=\"184.4\" y=\"108.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" fill=\"#16a34a\">80°</text></svg>",
  "caption": "过点 $C$ 作 $CF\\parallel AB$，$\\angle C$ 被分成 $30^\\circ$ 和 $80^\\circ$ 两个角",
  "legend": [
   {
    "color": "#e11d48",
    "style": "dash",
    "label": "新添的线 $CF$，$CF\\parallel AB\\parallel DE$"
   },
   {
    "color": "#2563eb",
    "style": "mark",
    "label": "相等的内错角 $\\angle ABC=\\angle BCF=30^\\circ$"
   },
   {
    "color": "#16a34a",
    "style": "mark",
    "label": "相等的内错角 $\\angle CED=\\angle ECF=80^\\circ$"
   }
  ]
 }
],
  pitfalls: ["把 $\\angle ABC$ 和 $\\angle BCE$ 直接当成内错角。$BC$ 和 $CE$ 不在一条直线上，要先作平行线。"],
  summary: "两条平行线之间有拐点，就过拐点作平行线，把拐角分成两个角来求。" },

"7": { answer: "A",
  knowledge: [{ name: "勾股定理", content: "直角三角形中，两条直角边的平方和等于斜边的平方：$a^2+b^2=c^2$，其中 $c$ 是斜边。已知两边求第三边时用。" }],
  keys: [{ q: "先垂直爬升 3 米", m: "竖直的一段是直角三角形的一条直角边，长 $3$ 米。", at: [[1, "$AC=3$ 米"]] },
    { q: "后水平飞行 4 米到达点 B 处", m: "水平的一段是另一条直角边，长 $4$ 米；竖直和水平互相垂直。", at: [[1, "$CB=4$ 米"]] },
    { goal: true, q: "点 A 与点 B 之间的距离", m: "求的是线段 $AB$ 的长，不是飞过的路程。" }],
  idea: "把 $A$、$B$ 和拐弯的地方连成直角三角形，用勾股定理求斜边 $AB$。",
  steps: [
    { title: "找出直角三角形", work: ["把无人机拐弯的地方记作点 $C$，连接 $AB$（图中红色虚线）。", "在 $\\triangle ABC$ 中，$\\angle ACB=90^\\circ$，$AC=3$ 米，$CB=4$ 米。"], why: "“垂直”和“水平”两个词说明 $AC\\perp CB$，所以想到直角三角形。" },
    { title: "用勾股定理求 AB", work: ["$AB^2=AC^2+CB^2=3^2+4^2=25$（勾股定理）", "$\\because 5^2=25$，$AB>0$", "$\\therefore AB=5$（米）"], why: "$\\angle ACB$ 是直角，它对的边 $AB$ 是斜边，所以 $AB^2$ 单独在一边。" }],
  crux: 1, end: [2, "$\\therefore AB=5$"],
  options: [
    { key: "A", correct: true, reason: "直角边是 $3$ 和 $4$，斜边是 $5$。" },
    { key: "B", correct: false, reason: "$3+4=7$ 是飞过的路程，不是 $A$、$B$ 之间的距离。" },
    { key: "C", correct: false, reason: "$8$ 比路程 $7$ 米还长；两点之间线段最短，$AB$ 不会超过 $7$ 米。" },
    { key: "D", correct: false, reason: "$9$ 也比路程 $7$ 米还长，不可能。" }],
  figures: [
 {
  "svg": "<svg viewBox=\"0 0 360 220\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"95.0,180.0 95.0,54.0 263.0,54.0\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"95.0\" y1=\"180.0\" x2=\"95.0\" y2=\"54.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"95.0\" y1=\"54.0\" x2=\"263.0\" y2=\"54.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"95.0\" y1=\"180.0\" x2=\"263.0\" y2=\"54.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"6 4\"/><path d=\"M95.0 63.0L104.0 63.0L104.0 54.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"44.6\" y1=\"180.0\" x2=\"305.0\" y2=\"180.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><text x=\"82.0\" y=\"170.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"82.0\" y=\"48.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"277.0\" y=\"50.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"82.0\" y=\"117.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" fill=\"#1f2937\">3</text><text x=\"179.0\" y=\"41.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" fill=\"#1f2937\">4</text><circle cx=\"95.0\" cy=\"180.0\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"263.0\" cy=\"54.0\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"95.0\" cy=\"54.0\" r=\"2.6\" fill=\"#1f2937\"/></svg>",
  "caption": "连接 $AB$，得到直角三角形 $ABC$",
  "legend": [
   {
    "color": "#e11d48",
    "style": "dash",
    "label": "新添的线 $AB$，就是要求的距离"
   },
   {
    "color": "#2563eb",
    "style": "fill",
    "label": "直角三角形 $ABC$，$\\angle C=90^\\circ$"
   }
  ]
 }
],
  pitfalls: ["把两段路程直接相加，得到 $7$ 米。"],
  summary: "先竖直走、再水平走，求起点到终点的距离，就用勾股定理求斜边。" },

"8": { answer: "A",
  knowledge: [{ name: "同位角、对顶角", content: "两条直线平行时，同位角才相等。对顶角一定相等，但相等的角不一定是对顶角。" },
    { name: "点到直线的距离、平行线", content: "直线外一点到这条直线的垂线段的长度，叫作点到直线的距离。在同一平面内，不相交的两条直线叫作平行线。过直线外一点，有且只有一条直线与已知直线平行。" }],
  keys: [{ q: "垂线段，叫做这个点到这条直线的距离", m: "距离是长度，是一个数；垂线段是图形，两者不能画等号。", at: [[1, "少了“的长度”"]] },
    { q: "过一点有且只有一条直线", m: "没说这个点在不在已知直线上，要分开想。", at: [[1, "少了“直线外”"]] },
    { q: "不相交的两条直线叫做平行线", m: "想一想两条直线不在同一平面内的情况。", at: [[1, "少了“在同一平面内”"]] },
    { q: "一组同旁内角的角平分线互相垂直", m: "两条平行线被截得的同旁内角加起来是 $180^\\circ$，各取一半再相加是 $90^\\circ$。", at: [[2, "$\\therefore\\angle1+\\angle2=180^\\circ$（两直线平行，同旁内角互补）"]] },
    { goal: true, q: "正确的个数", m: "数出说得对的有几个。" }],
  idea: "把每句话和课本原话对照，看有没有少关键词、有没有把话说反；第⑥句课本上没有原话，要自己推一遍。",
  steps: [
    { title: "判断①到⑤", work: ["① 错：少了“两直线平行”。两条直线不平行时，同位角不相等。", "② 错：例如等腰三角形的两个底角相等，但它们不是对顶角。", "③ 错：少了“的长度”。垂线段的长度才是距离。", "④ 错：少了“直线外”。点在已知直线上时，过这个点画不出平行线。", "⑤ 错：少了“在同一平面内”。例如教室里一条竖直的墙角线和一条不与它相交的水平的墙边线，不相交，也不平行。"], why: "①③④⑤都很像课本原话，错在少了几个字，所以要逐字对照。②是把“对顶角相等”倒过来说，倒过来就不一定对了。" },
    { title: "推一推⑥", work: ["设这组同旁内角是 $\\angle1$ 和 $\\angle2$。", "$\\because$ 两条直线平行", "$\\therefore\\angle1+\\angle2=180^\\circ$（两直线平行，同旁内角互补）", "两条角平分线与第三条直线围成一个三角形，这个三角形有两个内角是 $\\dfrac12\\angle1$ 和 $\\dfrac12\\angle2$（角平分线的定义）。", "$\\dfrac12\\angle1+\\dfrac12\\angle2=\\dfrac12\\times180^\\circ=90^\\circ$", "第三个内角是 $180^\\circ-90^\\circ=90^\\circ$（三角形内角和是 $180^\\circ$），所以两条角平分线互相垂直，⑥ 对。"], why: "要说明两条线垂直，就去求它们的夹角，看是不是 $90^\\circ$。" },
    { title: "数个数", work: ["说得对的只有⑥，共 $1$ 个。"], why: "题目问的是个数，不是序号。" }],
  crux: 2, end: [3, "共 $1$ 个"],
  options: [
    { key: "A", correct: true, reason: "六句话里只有⑥说得对。" },
    { key: "B", correct: false, reason: "多数了一个，常见的是把③也当成对的，没看出少了“的长度”。" },
    { key: "C", correct: false, reason: "多数了两个，常见的是把③和⑤当成对的，没有逐字对照。" },
    { key: "D", correct: false, reason: "多数了三个，常见的是把③④⑤都当成对的。" }],
  pitfalls: ["把“垂线段”当成“距离”。距离是一个长度，要写“垂线段的长度”。", "看到“过一点”就以为和课本一样，漏看“直线外”三个字。"],
  summary: "判断概念题，先找有没有少条件，再试着举一个反例。" },

"9": { answer: "B",
  knowledge: [{ name: "线段垂直平分线的性质", content: "线段垂直平分线上的点，到这条线段两个端点的距离相等。" }, { name: "等边对等角", content: "同一个三角形中，相等的两条边所对的角相等。" }, { name: "直角三角形的两个锐角互余", content: "直角三角形中，两个锐角的和是 $90^\\circ$。" }],
  keys: [{ q: "Rt△ABC", m: "题图中直角标在点 $B$ 处，所以 $\\angle ABC=90^\\circ$，另外两个角加起来是 $90^\\circ$。", at: [[3, "$\\because\\angle ABC=90^\\circ$"]] },
    { q: "大于 (1/2)BC 的长为半径画弧，两弧交于点 P，Q，作直线 PQ", m: "这是作线段垂直平分线的步骤，所以 $PQ$ 是 $BC$ 的垂直平分线。", at: [[1, "$\\because PQ$ 是 $BC$ 的垂直平分线，点 $E$ 在 $PQ$ 上"]] },
    { q: "∠EBD = 32°", m: "点 $D$ 在 $BC$ 上，所以 $\\angle EBC$ 就是 $\\angle EBD$，也是 $32^\\circ$。", at: [[2, "$\\therefore\\angle EBC=\\angle EBD=32^\\circ$"]] },
    { goal: true, q: "∠A 的度数", m: "先求出 $\\angle C$，再用 $90^\\circ$ 去减。" }],
  idea: "由作图知道 $EB=EC$，得到 $\\angle C=\\angle EBC$，再求 $\\angle A$。",
  steps: [
    { title: "由作图得到 EB=EC", work: ["$\\because PQ$ 是 $BC$ 的垂直平分线，点 $E$ 在 $PQ$ 上", "$\\therefore EB=EC$（线段垂直平分线上的点到线段两端的距离相等）"], why: "以 $B$、$C$ 为圆心画等半径的弧，再连两个交点，就是在作 $BC$ 的垂直平分线。" },
    { title: "求 ∠C", work: ["$\\because$ 点 $D$ 在 $BC$ 上，$\\angle EBD=32^\\circ$（已知）", "$\\therefore\\angle EBC=\\angle EBD=32^\\circ$", "在 $\\triangle EBC$ 中，$\\because EB=EC$", "$\\therefore\\angle C=\\angle EBC=32^\\circ$（等边对等角）"], why: "两条边相等，就能把已知的 $32^\\circ$ 换到 $\\angle C$ 上。" },
    { title: "求 ∠A", work: ["在 $\\triangle ABC$ 中，$\\because\\angle ABC=90^\\circ$", "$\\therefore\\angle A=90^\\circ-\\angle C=90^\\circ-32^\\circ=58^\\circ$（直角三角形的两个锐角互余）"], why: "$\\angle A$ 和 $\\angle C$ 是直角三角形 $ABC$ 的两个锐角。" }],
  crux: 1, end: [3, "$\\therefore\\angle A=90^\\circ-\\angle C=90^\\circ-32^\\circ=58^\\circ$"],
  options: [
    { key: "A", correct: false, reason: "看图估出来的，没有用到 $32^\\circ$。" },
    { key: "B", correct: true, reason: "$\\angle C=32^\\circ$，$\\angle A$ 与 $\\angle C$ 的和是 $90^\\circ$。" },
    { key: "C", correct: false, reason: "把 $\\triangle ABC$ 当成有 $30^\\circ$ 角的三角尺，题目没有这个条件。" },
    { key: "D", correct: false, reason: "把 $32^\\circ$ 乘 $2$ 得 $64^\\circ$，那是 $\\angle AEB$ 的度数，不是 $\\angle A$ 的度数。" }],
  pitfalls: ["认不出这是作垂直平分线，就得不到 $EB=EC$，题目做不下去。"],
  summary: "看到“两弧相交、连接交点”，先写垂直平分线，再写线段相等，然后换角。" },

"10": { answer: "A",
  knowledge: [{ name: "勾股定理", content: "直角三角形中，两条直角边的平方和等于斜边的平方。" }, { name: "完全平方公式", content: "$(a+b)^2=a^2+2ab+b^2$。知道 $a^2+b^2$ 和 $ab$，就能求出 $a+b$。" }],
  keys: [{ q: "BA = BC", m: "两段路一样长，全程的一半就是 $AB$。", at: [[1, "$\\because BA=BC$"]] },
    { q: "BD ⊥ AC", m: "$BD$ 是高，$\\triangle ABD$ 是直角三角形，面积和勾股定理都能用。", at: [[2, "$\\therefore\\dfrac12\\cdot AD\\cdot BD=11$"], [3, "$\\because BD\\perp AC$"]] },
    { q: "图象右端点的横坐标是 20", src: "题图 2", m: "动点从 $A$ 走到 $C$ 一共走了 $20$，所以 $AB+BC=20$。", at: [[1, "$AB+BC=20$"]] },
    { q: "图象最高点的纵坐标是 11", src: "题图 2", m: "$\\triangle AMD$ 的面积最大是 $11$，这时点 $M$ 在点 $B$ 处。", at: [[2, "面积最大，是 $11$"]] },
    { goal: true, q: "AD + BD 的值", m: "不用分别求 $AD$ 和 $BD$，求出它们的和就行。" }],
  idea: "从图 2 读出 $AB$ 的长和 $AD\\cdot BD$ 的值，用勾股定理得到 $AD^2+BD^2$，再用完全平方公式求 $AD+BD$。",
  steps: [
    { title: "由全程求 AB", work: ["点 $M$ 走完全程的路程是 $20$，所以 $AB+BC=20$。", "$\\because BA=BC$", "$\\therefore AB=20\\div2=10$"], why: "$x$ 表示走过的路程，图象最右边的 $x=20$ 就是走到点 $C$ 时的路程。" },
    { title: "由最大面积求 AD·BD", work: ["$\\triangle AMD$ 的底是 $AD$，高是点 $M$ 到 $AC$ 的距离。", "点 $M$ 到达点 $B$ 时，高最大，等于 $BD$，这时面积最大，是 $11$。", "$\\therefore\\dfrac12\\cdot AD\\cdot BD=11$", "$\\therefore AD\\cdot BD=22$"], why: "底 $AD$ 不变，面积只随高变化，所以图象最高点对应点 $M$ 离 $AC$ 最远的位置。" },
    { title: "用勾股定理求平方和", work: ["$\\because BD\\perp AC$", "$\\therefore AD^2+BD^2=AB^2=10^2=100$（勾股定理）"], why: "$AB$ 已经求出，它是直角三角形 $ABD$ 的斜边。" },
    { title: "用完全平方公式求和", work: ["$(AD+BD)^2=AD^2+BD^2+2AD\\cdot BD=100+2\\times22=144$", "$\\because 12^2=144$，$AD+BD>0$", "$\\therefore AD+BD=12$"], why: "手里有平方和 $100$ 与乘积 $22$，正好能拼成和的平方。" }],
  crux: 4, end: [4, "$\\therefore AD+BD=12$"],
  options: [
    { key: "A", correct: true, reason: "和的平方是 $144$，和是 $12$。" },
    { key: "B", correct: false, reason: "$14^2=196$，不等于第 4 步得到的 $144$。" },
    { key: "C", correct: false, reason: "$20$ 是 $AB+BC$，不是 $AD+BD$。" },
    { key: "D", correct: false, reason: "$22$ 是 $AD$ 与 $BD$ 的乘积，不是它们的和。" }],
  pitfalls: ["面积公式漏乘 $\\dfrac12$，写成 $AD\\cdot BD=11$，后面全错。", "把 $AD^2+BD^2$ 当成 $(AD+BD)^2$，漏掉 $2AD\\cdot BD$。"],
  summary: "动点图象题，先读终点和最高点；知道两数的平方和与乘积，就用完全平方公式求它们的和。" },

"11": { answer: "$a^2+3a$",
  knowledge: [{ name: "单项式乘多项式", content: "用单项式去乘多项式的每一项，再把所得的积相加：$m(a+b)=ma+mb$。" }],
  keys: [{ q: "a(a + 3)", m: "括号外的 $a$ 要和括号里的 $a$、$3$ 都乘一次。", at: [[1, "$a(a+3)=a\\cdot a+a\\cdot3$"]] }],
  idea: "把括号外的 $a$ 分别乘括号里的每一项。",
  steps: [{ title: "去括号", work: ["$a(a+3)=a\\cdot a+a\\cdot3$", "$=a^2+3a$"], why: "括号前面是乘法，用乘法分配律。" }],
  end: [1, "$=a^2+3a$"],
  pitfalls: ["只乘第一项，写成 $a^2+3$，漏乘了 $3$。"],
  summary: "单项式乘多项式，每一项都要乘到。" },

"12": { answer: "$\\dfrac13$",
  knowledge: [{ name: "用面积求概率", content: "小球停在每个位置的可能性相同时，停在某个区域的概率 $=$ 这个区域的面积 $\\div$ 总面积。" }],
  keys: [{ q: "随机的停留在某块方砖上", m: "停在每个位置的机会相同，所以概率就是面积的比。", at: [[2, "$P=\\dfrac{3}{9}=\\dfrac13$"]] },
    { q: "中间 1 块全黑，四个角的方砖各黑一半", src: "题图", m: "四个半块可以拼成 $2$ 整块。", at: [[1, "$1+4\\times\\dfrac12=3$"]] },
    { goal: true, q: "停留在阴影区域的概率", m: "求阴影面积占总面积的几分之几。" }],
  idea: "把阴影拼成整块的方砖，看占全部方砖的几分之几。",
  steps: [
    { title: "数阴影有几块方砖", work: ["设每块方砖的面积是 $1$，地板共有 $9$ 块方砖，总面积是 $9$。", "中间 $1$ 块全是阴影；四个角的方砖都被对角线分成两半，每块的阴影是 $\\dfrac12$。", "阴影面积：$1+4\\times\\dfrac12=3$"], why: "阴影有整块也有半块，换成同样大小的方砖才好比较。" },
    { title: "求概率", work: ["$P=\\dfrac{3}{9}=\\dfrac13$（$P$ 表示停留在阴影区域的概率）"], why: "机会相同，就用阴影面积除以总面积。" }],
  crux: 1, end: [2, "$P=\\dfrac{3}{9}=\\dfrac13$"],
  pitfalls: ["把四个角的半块当成整块，算成 $5$ 块，得到 $\\dfrac59$。"],
  summary: "方砖求概率：把阴影拼成整块，除以总块数，最后约分。" },

"13": { answer: "$\\pm20$",
  knowledge: [{ name: "完全平方式", content: "形如 $a^2+2ab+b^2$ 或 $a^2-2ab+b^2$ 的式子叫完全平方式。中间一项是首、尾两个底数乘积的 $2$ 倍，符号可以是正，也可以是负。" }],
  keys: [{ q: "4x² - mx + 25", m: "首项 $4x^2$ 是 $2x$ 的平方，末项 $25$ 是 $5$ 的平方。", at: [[1, "$4x^2=(2x)^2$，$25=5^2$"]] },
    { q: "完全平方式", m: "中间一项有正、负两种可能，所以 $m$ 有两个值。", at: [[2, "$\\therefore 4x^2-mx+25=(2x\\pm5)^2$"]] },
    { goal: true, q: "常数 m 的值", m: "比较 $x$ 前面的系数就能求出来。" }],
  idea: "先把首项和末项写成平方，再写出两种完全平方，比较中间一项。",
  steps: [
    { title: "找出首、尾的底数", work: ["$4x^2=(2x)^2$，$25=5^2$"], why: "完全平方式的首项和末项都是平方，先找出是谁的平方。" },
    { title: "写出完全平方", work: ["$\\because 4x^2-mx+25$ 是完全平方式", "$\\therefore 4x^2-mx+25=(2x\\pm5)^2$", "$(2x\\pm5)^2=4x^2\\pm20x+25$（完全平方公式，中间一项是 $2\\cdot2x\\cdot5=20x$）"], why: "两数和的平方、两数差的平方都是完全平方式，所以两种都要写。" },
    { title: "比较 x 的系数", work: ["$-m=\\pm20$", "$-m=20$ 时，$m=-20$；$-m=-20$ 时，$m=20$", "$\\therefore m=\\pm20$"], why: "左右两边是同一个式子，$x$ 前面的系数必须相同。" }],
  crux: 2, end: [3, "$\\therefore m=\\pm20$"],
  check: "把 $m$ 的值代回去：$m=20$ 时，$4x^2-20x+25=(2x-5)^2$；$m=-20$ 时，$4x^2+20x+25=(2x+5)^2$，两个都是完全平方。",
  pitfalls: ["只写 $m=20$，漏掉 $m=-20$。", "中间一项忘了乘 $2$，得到 $m=\\pm10$。"],
  summary: "已知首项和末项求完全平方式的中间项，中间项的系数有一正一负两个答案。" },

"14": { answer: "$1$",
  knowledge: [{ name: "中线平分三角形的面积", content: "三角形的一条中线，把三角形分成面积相等的两部分。因为这两部分的底相等，高相同。" }],
  keys: [{ q: "点 D，E，F 分别为 BC，AD，CE 的中点", m: "有一个中点，就有一条中线，就能把一个三角形的面积分成一半。", at: [[1, "$\\because$ 点 $D$ 是 $BC$ 的中点"], [2, "$\\because$ 点 $E$ 是 $AD$ 的中点"], [3, "$\\because$ 点 $F$ 是 $CE$ 的中点"]] },
    { q: "S△ABC = 4cm²", m: "从 $4$ 开始，一次一次取一半。", at: [[1, "$\\therefore S_{\\triangle ABD}=S_{\\triangle ACD}=\\dfrac12S_{\\triangle ABC}=\\dfrac12\\times4=2$"]] },
    { goal: true, q: "阴影部分的面积", m: "阴影部分是 $\\triangle BEF$。" }],
  idea: "从大三角形 $ABC$ 开始，按 $D$、$E$、$F$ 的顺序用中点，先求 $\\triangle BCE$ 的面积，再取一半。",
  steps: [
    { title: "用中点 D", work: ["$\\because$ 点 $D$ 是 $BC$ 的中点", "$\\therefore S_{\\triangle ABD}=S_{\\triangle ACD}=\\dfrac12S_{\\triangle ABC}=\\dfrac12\\times4=2$"], why: "$AD$ 是 $\\triangle ABC$ 的中线。" },
    { title: "用中点 E，求 △BCE 的面积", work: ["$\\because$ 点 $E$ 是 $AD$ 的中点", "$\\therefore S_{\\triangle BDE}=\\dfrac12S_{\\triangle ABD}=\\dfrac12\\times2=1$（$BE$ 是 $\\triangle ABD$ 的中线）", "$S_{\\triangle CDE}=\\dfrac12S_{\\triangle ACD}=\\dfrac12\\times2=1$（$CE$ 是 $\\triangle ACD$ 的中线）", "$\\therefore S_{\\triangle BCE}=S_{\\triangle BDE}+S_{\\triangle CDE}=1+1=2$"], why: "阴影 $\\triangle BEF$ 在 $\\triangle BCE$ 里面，所以先求 $\\triangle BCE$ 的面积。" },
    { title: "用中点 F，求阴影面积", work: ["$\\because$ 点 $F$ 是 $CE$ 的中点", "$\\therefore S_{\\triangle BEF}=\\dfrac12S_{\\triangle BCE}=\\dfrac12\\times2=1$（$\\text{cm}^2$）"], why: "$BF$ 是 $\\triangle BCE$ 的中线。" }],
  crux: 2, end: [3, "$\\therefore S_{\\triangle BEF}=\\dfrac12S_{\\triangle BCE}=\\dfrac12\\times2=1$"],
  pitfalls: ["看到三个中点，就连着取三次一半，得到 $0.5$。第 2 步要把 $\\triangle BDE$ 和 $\\triangle CDE$ 两块加起来。"],
  summary: "有中点求面积，就找中线，一次取一半；从已知面积的大三角形一步步推到阴影。" },

"15": { answer: "①②③④",
  knowledge: [{ name: "全等三角形的判定（SAS）和性质", content: "两边和它们的夹角分别相等的两个三角形全等。全等三角形的对应边相等，对应角相等。" }, { name: "三角形的外角", content: "三角形的一条边与另一条边的延长线组成的角，叫三角形的外角。三角形的一个外角，等于和它不相邻的两个内角的和。" }, { name: "等腰直角三角形", content: "两条直角边相等的直角三角形，两个锐角都是 $45^\\circ$。" }],
  keys: [{ q: "△ABC 和 △ADE 都是等腰三角形", m: "直角在点 $A$ 处，所以 $AB=AC$，$AD=AE$，这是两组相等的边。", at: [[1, "$AB=AC$，$\\angle BAD=\\angle CAE$，$AD=AE$"]] },
    { q: "∠BAC = ∠DAE = 90°", m: "两个直角都加上 $\\angle CAD$，得到一对相等的夹角。", at: [[1, "$\\because\\angle BAC=\\angle DAE=90^\\circ$"], [2, "$\\because\\angle BAC=90^\\circ$"]] },
    { q: "BD，CE 交于点 F", m: "点 $F$ 是两条线的交点，用来找对顶角、外角。", at: [[4, "$\\therefore\\angle AFB=\\angle DAF+\\angle ADB$"]] },
    { goal: true, q: "正确结论的序号", m: "四个结论都要判断，不能漏。" }],
  idea: "先证 $\\triangle BAD\\cong\\triangle CAE$，得到 $BD=CE$ 和两对相等的角；再用这些角依次判断③、②、④。",
  steps: [
    { title: "证全等，判断①", work: ["$\\because\\angle BAC=\\angle DAE=90^\\circ$", "$\\therefore\\angle BAC+\\angle CAD=\\angle DAE+\\angle CAD$，即 $\\angle BAD=\\angle CAE$", "在 $\\triangle BAD$ 和 $\\triangle CAE$ 中，$AB=AC$，$\\angle BAD=\\angle CAE$，$AD=AE$", "$\\therefore\\triangle BAD\\cong\\triangle CAE$（SAS）", "$\\therefore BD=CE$，$\\angle ABD=\\angle ACE$，$\\angle ADB=\\angle AEC$（全等三角形的对应边、对应角相等）", "所以①正确。"], why: "$BD$ 和 $CE$ 分别在 $\\triangle BAD$ 和 $\\triangle CAE$ 里，要证它们相等，就证这两个三角形全等。" },
    { title: "判断③ BF⊥CF", work: ["设 $BD$ 与 $AC$ 的交点为 $O$。", "$\\triangle ABO$ 和 $\\triangle FCO$ 中，$\\angle ABO=\\angle FCO$（第 1 步的 $\\angle ABD=\\angle ACE$），$\\angle AOB=\\angle FOC$（对顶角相等）", "$\\therefore\\angle CFO=\\angle BAO$（三角形内角和是 $180^\\circ$，两对角相等，第三对角也相等）", "$\\because\\angle BAC=90^\\circ$", "$\\therefore\\angle BFC=90^\\circ$，即 $BF\\perp CF$", "所以③正确。"], why: "已知点 $A$ 处是直角，想办法把这个直角搬到点 $F$ 处。" },
    { title: "判断② AF 平分∠BFE", work: ["在 $BD$ 上取点 $G$，使 $BG=CF$，连接 $AG$（图中红色虚线）。", "在 $\\triangle ABG$ 和 $\\triangle ACF$ 中，$AB=AC$，$\\angle ABG=\\angle ACF$（第 1 步的 $\\angle ABD=\\angle ACE$），$BG=CF$", "$\\therefore\\triangle ABG\\cong\\triangle ACF$（SAS）", "$\\therefore AG=AF$，$\\angle BAG=\\angle CAF$（全等三角形的对应边、对应角相等）", "$\\therefore\\angle GAF=\\angle GAC+\\angle CAF=\\angle GAC+\\angle BAG=\\angle BAC=90^\\circ$", "$\\therefore\\triangle AGF$ 是等腰直角三角形，$\\angle AFG=45^\\circ$。点 $G$ 在 $BF$ 上，所以 $\\angle AFB=\\angle AFG=45^\\circ$", "$\\because\\angle BFE=180^\\circ-\\angle BFC=180^\\circ-90^\\circ=90^\\circ$（点 $C$、$F$、$E$ 在一条直线上，平角的定义）", "$\\therefore\\angle AFE=90^\\circ-45^\\circ=45^\\circ=\\angle AFB$", "所以②正确。"], why: "已有 $AB=AC$ 和 $\\angle ABD=\\angle ACE$，再添一条相等的边 $BG=CF$，就能得到一对新的全等三角形。" },
    { title: "判断④ ∠DAF=∠DEF", work: ["$\\because\\angle AFB$ 是 $\\triangle AFD$ 的外角", "$\\therefore\\angle AFB=\\angle DAF+\\angle ADB$（三角形的外角等于和它不相邻的两个内角的和）", "$\\because\\angle AFB=45^\\circ$（第 3 步）", "$\\therefore\\angle DAF=45^\\circ-\\angle ADB$", "$\\because\\triangle ADE$ 是等腰直角三角形", "$\\therefore\\angle AED=45^\\circ$，$\\angle DEF=\\angle AED-\\angle AEC=45^\\circ-\\angle AEC$", "$\\because\\angle ADB=\\angle AEC$（第 1 步）", "$\\therefore\\angle DAF=\\angle DEF$", "所以④正确。"], why: "$\\angle DAF$ 和 $\\angle DEF$ 都能写成 $45^\\circ$ 减去一个角，而减去的两个角在第 1 步已经证明相等。" },
    { title: "写结论", work: ["正确结论的序号是①②③④。"], why: "四个结论都判断完，再一起写序号。" }],
  crux: 1, end: [5, "①②③④"],
  figures: [
 {
  "svg": "<svg viewBox=\"0 0 430 400\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"120.0,125.0 22.0,29.4 38.0,81.5\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"120.0,125.0 24.4,223.0 76.5,207.0\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"120.0\" y1=\"125.0\" x2=\"22.0\" y2=\"29.4\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"120.0\" y1=\"125.0\" x2=\"24.4\" y2=\"223.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"22.0\" y1=\"29.4\" x2=\"24.4\" y2=\"223.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"120.0\" y1=\"125.0\" x2=\"127.3\" y2=\"372.5\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"120.0\" y1=\"125.0\" x2=\"367.5\" y2=\"117.7\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"127.3\" y1=\"372.5\" x2=\"367.5\" y2=\"117.7\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"22.0\" y1=\"29.4\" x2=\"127.3\" y2=\"372.5\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"24.4\" y1=\"223.0\" x2=\"367.5\" y2=\"117.7\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"120.0\" y1=\"125.0\" x2=\"76.5\" y2=\"207.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"120.0\" y1=\"125.0\" x2=\"38.0\" y2=\"81.5\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"6 4\"/><path d=\"M74.2 199.4L66.5 201.7L68.9 209.4\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><path d=\"M70.7 187.9A20 20 0 0 1 85.9 189.3\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.6\"/><path d=\"M87.8 185.8A24 24 0 0 1 99.5 200.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.6\"/><text x=\"124.7\" y=\"112.9\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"16.9\" y=\"17.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"16.8\" y=\"233.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"124.4\" y=\"385.1\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"379.3\" y=\"112.3\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"69.0\" y=\"221.1\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"52.0\" y=\"101.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text><text x=\"54.8\" y=\"175.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><line x1=\"25.2\" y1=\"57.0\" x2=\"34.8\" y2=\"54.0\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"52.0\" y1=\"219.8\" x2=\"49.0\" y2=\"210.2\" stroke=\"#16a34a\" stroke-width=\"1.6\"/></svg>",
  "caption": "在 $BD$ 上取 $BG=CF$，连接 $AG$",
  "legend": [
   {
    "color": "#e11d48",
    "style": "dash",
    "label": "新添的线 $AG$"
   },
   {
    "color": "#2563eb",
    "style": "fill",
    "label": "$\\triangle ABG$，它和绿色三角形全等"
   },
   {
    "color": "#16a34a",
    "style": "fill",
    "label": "$\\triangle ACF$"
   },
   {
    "color": "#d97706",
    "style": "mark",
    "label": "$\\angle AFB=\\angle AFE=45^\\circ$"
   }
  ]
 }
],
  pitfalls: ["只证出①就去猜其余三个，容易漏掉④。四个结论要一个一个推。", "把 $\\angle BAD=\\angle CAE$ 写成都等于 $90^\\circ$。这两个角都是 $90^\\circ+\\angle CAD$，不是直角。"],
  summary: "两个等腰直角三角形共用直角顶点，先用 SAS 证 $\\triangle BAD$ 和 $\\triangle CAE$ 这一对三角形全等，再用相等的角推其他结论。" },

"16": { answer: "$0$",
  knowledge: [{ name: "零指数幂和负整数指数幂", content: "$a^0=1$（$a\\ne0$）；$a^{-p}=\\dfrac{1}{a^p}$（$a\\ne0$，$p$ 是正整数）。" }, { name: "$-1$ 的乘方", content: "$-1$ 的偶数次方是 $1$，奇数次方是 $-1$。" }],
  keys: [{ q: "(-1)²⁰²⁶", m: "$2026$ 是偶数，结果是 $1$。", at: [[1, "$(-1)^{2026}=1$"]] },
    { q: "|-3/4|", m: "负数的绝对值是它的相反数，去掉负号。", at: [[1, "$\\left|-\\dfrac34\\right|=\\dfrac34$"]] },
    { q: "(3.14 - π)⁰", m: "$3.14-\\pi$ 不等于 $0$，它的 $0$ 次方是 $1$。", at: [[1, "$(3.14-\\pi)^0=1$"]] },
    { q: "2⁻²", m: "负指数表示取倒数，不是负数。", at: [[1, "$2^{-2}=\\dfrac{1}{2^2}=\\dfrac14$"]] }],
  idea: "先把乘方、绝对值、零指数、负指数四部分各自算出来，再代回去做加减。",
  steps: [
    { title: "分别算出四个部分", work: ["$(-1)^{2026}=1$", "$\\left|-\\dfrac34\\right|=\\dfrac34$", "$(3.14-\\pi)^0=1$", "$2^{-2}=\\dfrac{1}{2^2}=\\dfrac14$"], why: "四个部分用的规则不同，分开算不容易错。" },
    { title: "代回原式计算", work: ["原式 $=1\\times\\dfrac34+1+\\dfrac14+(-2)$", "$=\\dfrac34+1+\\dfrac14-2$", "$=\\left(\\dfrac34+\\dfrac14\\right)+(1-2)$", "$=1-1$", "$=0$"], why: "$\\dfrac34$ 和 $\\dfrac14$ 加起来正好是 $1$，先把它们放在一起。" }],
  crux: 1, end: [2, "$=0$"],
  pitfalls: ["把 $2^{-2}$ 算成 $-4$ 或 $-\\dfrac14$。负指数是取倒数，结果仍是正数。", "把 $(3.14-\\pi)^0$ 算成 $0$，正确结果是 $1$。"],
  summary: "混合计算：先逐个算乘方、绝对值、零指数、负指数，再算乘除，最后算加减。" },

"17": { answer: "化简得 $\\dfrac12x-3y$；当 $x=-2$，$y=\\dfrac13$ 时，值为 $-2$",
  knowledge: [{ name: "完全平方公式", content: "$(a-b)^2=a^2-2ab+b^2$。" }, { name: "多项式除以单项式", content: "用多项式的每一项分别除以这个单项式，再把所得的商相加。" }],
  keys: [{ q: "先化简，后求值", m: "先把式子化到最简，再代入数字，不能一开始就代。", at: [[4, "$=\\dfrac12x-3y$"]] },
    { q: "(x - 2y)²", m: "用完全平方公式展开，结果有三项。", at: [[1, "$(x-2y)^2=x^2-4xy+4y^2$"]] },
    { q: "- 2y(x + 2y)", m: "$-2y$ 连同负号一起去乘括号里的两项。", at: [[2, "$-2y(x+2y)=-2xy-4y^2$"]] },
    { q: "x = -2，y = 1/3", m: "化简完再代入；$x$ 是负数，代入时加括号。", at: [[5, "当 $x=-2$，$y=\\dfrac13$ 时"]] }],
  idea: "先算中括号里面：展开、去括号、合并同类项；再除以 $2x$；最后代入数字。",
  steps: [
    { title: "展开完全平方", work: ["$(x-2y)^2=x^2-4xy+4y^2$"], why: "这是两数差的平方，直接套公式。" },
    { title: "去第二个括号", work: ["$-2y(x+2y)=-2xy-4y^2$"], why: "把负号和 $2y$ 看成一个整体去乘，不容易漏变号。" },
    { title: "合并中括号里的同类项", work: ["$x^2-4xy+4y^2-2xy-4y^2=x^2-6xy$"], why: "$4y^2$ 和 $-4y^2$ 抵消，$-4xy$ 和 $-2xy$ 合成 $-6xy$。" },
    { title: "除以 2x", work: ["原式 $=(x^2-6xy)\\div2x$", "$=x^2\\div2x-6xy\\div2x$", "$=\\dfrac12x-3y$"], why: "中括号里已经化简成两项，每一项都要除以 $2x$。" },
    { title: "代入求值", work: ["当 $x=-2$，$y=\\dfrac13$ 时", "原式 $=\\dfrac12\\times(-2)-3\\times\\dfrac13$", "$=-1-1$", "$=-2$"], why: "式子已经最简，代入后只剩两次乘法和一次减法。" }],
  crux: 2, end: [5, "$=-2$"],
  check: "把 $x=-2$，$y=\\dfrac13$ 直接代入原来的式子：$x-2y=-\\dfrac83$，它的平方是 $\\dfrac{64}{9}$；$x+2y=-\\dfrac43$，$2y(x+2y)=\\dfrac23\\times(-\\dfrac43)=-\\dfrac89$。中括号里是 $\\dfrac{64}{9}+\\dfrac89=8$，再除以 $2x=-4$，得 $-2$，结果相同。",
  pitfalls: ["去括号时把 $-2y\\cdot2y$ 写成 $+4y^2$，$y^2$ 的项就抵消不掉。", "把 $(x-2y)^2$ 写成 $x^2-4y^2$，漏掉中间一项 $-4xy$。"],
  summary: "化简求值：先乘方、再乘除、再合并，化到最简后代入，负数代入加括号。" },

"18": { answer: "① 两直线平行，内错角相等；② $\\angle GHD$；③ 同位角相等，两直线平行；④ $\\angle FNG$；⑤ $MG\\parallel FN$；⑥ 两直线平行，同旁内角互补；⑦ 同角的补角相等",
  knowledge: [{ name: "平行线的性质", content: "由平行得到角的关系：两直线平行，同位角相等，内错角相等，同旁内角互补。" }, { name: "平行线的判定", content: "由角的关系得到平行：同位角相等，两直线平行；内错角相等，两直线平行；同旁内角互补，两直线平行。" }, { name: "同角的补角相等", content: "如果两个角都与同一个角互补，那么这两个角相等。" }],
  keys: [{ q: "AB ∥ CD", m: "平行线被直线 $EP$ 所截，$\\angle AEF$ 和 $\\angle EPD$ 是内错角。", at: [[1, "$\\because AB\\parallel CD$（已知）"]] },
    { q: "∠AEF = ∠GHD", m: "把 $\\angle AEF$ 换成 $\\angle EPD$，得到一对相等的同位角。", at: [[2, "$\\because\\angle AEF=\\angle GHD$（已知）"]] },
    { q: "MG ∥ FN", m: "由它得到 $\\angle FNG$ 与 $\\angle G$ 互补。", at: [[4, "$\\because MG\\parallel FN$（已知，空⑤）"]] },
    { goal: true, q: "求证：∠EFN = ∠G", m: "说明这两个角都与 $\\angle FNG$ 互补。" }],
  idea: "先证 $EP\\parallel GH$，得到 $\\angle EFN$ 与 $\\angle FNG$ 互补；再由 $MG\\parallel FN$ 得到 $\\angle G$ 与 $\\angle FNG$ 互补，所以这两个角相等。",
  steps: [
    { title: "填①", work: ["$\\because AB\\parallel CD$（已知）", "$\\therefore\\angle AEF=\\angle EPD$（空①：两直线平行，内错角相等）"], why: "$\\angle AEF$ 和 $\\angle EPD$ 在 $AB$、$CD$ 之间，又在直线 $EP$ 的两侧，是内错角。" },
    { title: "填②③", work: ["$\\because\\angle AEF=\\angle GHD$（已知）", "$\\therefore\\angle EPD=\\angle GHD$（等量代换，空②填 $\\angle GHD$）", "$\\therefore EP\\parallel GH$（空③：同位角相等，两直线平行）"], why: "$\\angle EPD$ 和 $\\angle GHD$ 都在 $CD$ 的上方，又分别在 $EP$、$GH$ 的右侧，是同位角。" },
    { title: "填④", work: ["$\\because EP\\parallel GH$", "$\\therefore\\angle EFN+\\angle FNG=180^\\circ$（两直线平行，同旁内角互补，空④填 $\\angle FNG$）"], why: "$\\angle EFN$ 的顶点在 $EP$ 上，它的同旁内角的顶点应该在 $GH$ 上，就是点 $N$ 处的 $\\angle FNG$。" },
    { title: "填⑤⑥", work: ["$\\because MG\\parallel FN$（已知，空⑤）", "$\\therefore\\angle FNG+\\angle G=180^\\circ$（空⑥：两直线平行，同旁内角互补）"], why: "$\\angle FNG$ 和 $\\angle G$ 的公共边在 $GN$ 上，所以要用被 $GN$ 所截的平行线 $MG$ 和 $FN$。" },
    { title: "填⑦", work: ["$\\because\\angle EFN$ 和 $\\angle G$ 都与 $\\angle FNG$ 互补", "$\\therefore\\angle EFN=\\angle G$（空⑦：同角的补角相等）"], why: "前两步都出现了 $\\angle FNG$，它就是中间的“同一个角”。" }],
  crux: 2, end: [5, "$\\therefore\\angle EFN=\\angle G$"],
  pitfalls: ["把“性质”和“判定”写反。由平行推出角，写“两直线平行，……”；由角推出平行，写“……，两直线平行”。", "空⑦写成“等量代换”。这里用的是两个角都与 $\\angle FNG$ 互补，要写“同角的补角相等”。"],
  summary: "填推理依据，先看这一步是由平行推角，还是由角推平行，再写对应的定理。" },

"19": { answer: "选 ②（选 ① 也可以）",
  knowledge: [{ name: "三角形全等的判定", content: "SAS：两边和它们的夹角分别相等。ASA：两角和它们的夹边分别相等。AAS：两角和其中一角的对边分别相等。两边和其中一边的对角分别相等，不能判定全等。" }],
  keys: [{ q: "BF = CE", m: "两边都加上 $FC$，得到 $BC=EF$，这才是两个三角形的边。", at: [[1, "$\\because BF=CE$（已知）"]] },
    { q: "∠B = ∠E", m: "这是一组相等的角，它的一条边在 $BE$ 上。", at: [[2, "$\\angle B=\\angle E$（已知）"]] },
    { q: "选择一个作为条件（写序号），使结论成立", m: "只能选能证出全等的，选③证不出来。", at: [[2, "$AB=DE$（选的条件②）"]] }],
  idea: "先由 $BF=CE$ 得到 $BC=EF$。这样已经有一边一角，再选一个能凑成判定方法的条件。",
  steps: [
    { title: "先证 BC=EF", work: ["$\\because BF=CE$（已知）", "$\\therefore BF+FC=CE+FC$（等式两边加同一个量，等式仍成立）", "即 $BC=EF$"], why: "$BF$ 和 $CE$ 都不是 $\\triangle ABC$、$\\triangle DEF$ 的边，要先变成这两个三角形的边。" },
    { title: "选②，证明全等", work: ["在 $\\triangle ABC$ 和 $\\triangle DEF$ 中", "$AB=DE$（选的条件②）", "$\\angle B=\\angle E$（已知）", "$BC=EF$（第 1 步已证）", "$\\therefore\\triangle ABC\\cong\\triangle DEF$（SAS）"], why: "$\\angle B$ 的两条边是 $AB$ 和 $BC$，补上 $AB=DE$，正好是“两边和夹角”。" },
    { title: "看看另外两个条件", work: ["选①：$\\angle A=\\angle D$，$\\angle B=\\angle E$，$BC=EF$，可以用 AAS 证明 $\\triangle ABC\\cong\\triangle DEF$，所以选①也对。", "选③：$AC=DF$，$BC=EF$，$\\angle B=\\angle E$，其中 $\\angle B$ 是 $AC$ 的对角，不是 $AC$ 与 $BC$ 的夹角，不能判定全等，所以不能选③。"], why: "写答案只要选一个，但要知道哪个不能选。" }],
  crux: 1, end: [2, "$\\therefore\\triangle ABC\\cong\\triangle DEF$"],
  pitfalls: ["选③，用“两边和其中一边的对角”证全等，这不是判定方法。", "直接把 $BF=CE$ 写进全等的条件里。要先证出 $BC=EF$ 再用。"],
  summary: "补条件证全等：先把已知的边角整理成三角形自己的边和角，再对照 SAS、ASA、AAS、SSS 选。" },

"20": { answer: "（1）$a=0.11$，$b=33$；（2）$0.16$；（3）$320$ 次",
  knowledge: [{ name: "频率", content: "频率 $=$ 事件发生的次数 $\\div$ 试验的总次数。反过来，次数 $=$ 总次数 $\\times$ 频率。" }, { name: "用频率估计概率", content: "试验次数很多时，频率会稳定在一个数附近，这个数就是概率的估计值。" }],
  keys: [{ q: "抽到“闪电”的频率 m/n", m: "$m$ 是抽到“闪电”的次数，$n$ 是抽盲盒的次数，频率是 $m\\div n$。", at: [[1, "$a=11\\div100=0.11$"], [2, "$b=200\\times0.165=33$"]] },
    { q: "（精确到 0.01）", m: "概率的估计值保留两位小数。", at: [[3, "精确到 $0.01$"]] },
    { q: "2000 个盲盒全部抽完", m: "用总数乘概率的估计值，得到大约的次数。", at: [[4, "$2000\\times0.16=320$"]] }],
  idea: "用“频率 $=$ 次数 $\\div$ 总次数”填表；再看次数很多时频率稳定在哪里，把这个数当作概率去估计。",
  steps: [
    { title: "第 (1) 问：求 a", work: ["$n=100$ 时，$m=11$", "$a=11\\div100=0.11$"], why: "$a$ 在频率那一行，用次数除以总次数。" },
    { title: "第 (1) 问：求 b", work: ["$n=200$ 时，频率是 $0.165$", "$b=200\\times0.165=33$"], why: "$b$ 在次数那一行，用总次数乘频率。" },
    { title: "第 (2) 问：估计概率", work: ["$n=800$ 时频率是 $0.16$，$n=1000$ 时频率是 $0.161$，频率稳定在 $0.16$ 附近。", "精确到 $0.01$，概率的估计值是 $0.16$。"], why: "抽的次数越多，频率越稳定，所以看表格最右边的几个数。" },
    { title: "第 (3) 问：估计次数", work: ["$2000\\times0.16=320$（次）", "答：抽到“闪电”的次数大约是 $320$ 次。"], why: "知道总次数和概率的估计值，相乘就是大约的次数。" }],
  crux: 3, end: [4, "$2000\\times0.16=320$"],
  pitfalls: ["看到有 $4$ 匹马，就以为抽到“闪电”的概率是 $\\dfrac14=0.25$。题目没有说四种徽章的数量相同，要用表里的频率估计。", "用 $n=100$ 时的 $0.11$ 当概率。次数太少，频率还不稳定。"],
  summary: "频率题：填表用次数除以总次数；估计概率看次数最多的几组；估计数量用总数乘概率。",
  stemIssue: "表里有两格的频率和次数对不上：$n=150$、$m=20$ 时，$20\\div150\\approx0.133$，表里写的是 $0.14$；$n=500$、$m=79$ 时，$79\\div500=0.158$，表里写的是 $0.168$。这两格不影响本题三个小题的答案。" },

"21": { answer: "（1）绳子的总长度是 $18$ dm；（2）滑块 $B$ 向左滑动了 $9$ dm",
  knowledge: [{ name: "勾股定理", content: "直角三角形中，两条直角边的平方和等于斜边的平方。知道两边就能求第三边。" }],
  keys: [{ q: "一根不可伸缩的绳子绕过定滑轮 A，一端固定在滑块 B 上，另一端固定在物体 C 上", m: "绳子总长就是 $AB+AC$，滑动前后总长不变。", at: [[2, "绳子的总长度是 $AB+AC=10+8=18$（dm）"], [3, "$AB=18-1=17$（dm）"]] },
    { q: "AC = 8dm，BC = 6dm", m: "图 1 中 $\\angle ACB=90^\\circ$，这是两条直角边。", at: [[1, "$AB^2=AC^2+BC^2=8^2+6^2=100$（勾股定理）"]] },
    { q: "物体 C 升高 7dm", m: "图 2 中 $CD=7$ dm，物体 $C$ 到滑轮 $A$ 的绳子变短了 $7$ dm。", at: [[3, "$AC=AD-CD=8-7=1$（dm）"]] },
    { goal: true, q: "滑块 B 向左滑动的距离", m: "用滑动后滑块到点 $D$ 的距离，减去滑动前的 $6$ dm。" }],
  idea: "先求绳子总长。物体升高后，右边的绳子变短，左边的绳子就变长；求出新的 $AB$，再用勾股定理求新的水平距离，减去原来的 $6$ dm。",
  steps: [
    { title: "第 (1) 问：求图 1 中的 AB", work: ["在图 1 的 $\\triangle ABC$ 中，$\\angle ACB=90^\\circ$", "$AB^2=AC^2+BC^2=8^2+6^2=100$（勾股定理）", "$\\because 10^2=100$，$AB>0$", "$\\therefore AB=10$（dm）"], why: "“垂直距离”和“水平距离”互相垂直，所以 $\\triangle ABC$ 是直角三角形。" },
    { title: "第 (1) 问：求绳子总长", work: ["绳子的总长度是 $AB+AC=10+8=18$（dm）"], why: "绳子从滑块 $B$ 到滑轮 $A$，再到物体 $C$，由 $AB$ 和 $AC$ 两段组成。" },
    { title: "第 (2) 问：求图 2 中的 AB", work: ["图 2 中，点 $D$ 是物体 $C$ 原来的位置，点 $E$ 是滑块 $B$ 原来的位置，所以 $AD=8$ dm，$DE=6$ dm，$CD=7$ dm。", "$AC=AD-CD=8-7=1$（dm）", "$AB=18-1=17$（dm）"], why: "绳子不能伸缩，总长一直是 $18$ dm，所以用总长减去 $AC$。" },
    { title: "第 (2) 问：求 BD", work: ["在图 2 的 $\\triangle ABD$ 中，$\\angle ADB=90^\\circ$", "$BD^2=AB^2-AD^2=17^2-8^2=225$（勾股定理）", "$\\because 15^2=225$，$BD>0$", "$\\therefore BD=15$（dm）"], why: "滑块在水平轨道上，滑轮在点 $D$ 的正上方，所以 $\\triangle ABD$ 是直角三角形，斜边是 $AB$。" },
    { title: "第 (2) 问：求滑动的距离", work: ["$BE=BD-DE=15-6=9$（dm）", "答：滑块 $B$ 向左滑动了 $9$ dm。"], why: "滑块从点 $E$ 滑到点 $B$，滑动的距离就是 $BE$。" }],
  crux: 3, end: [5, "$BE=BD-DE=15-6=9$"],
  pitfalls: ["把 $BD=15$ 当成滑动的距离，忘了减去原来的 $6$ dm。", "求 $BD$ 时把直角边 $AD$ 写成 $1$。滑轮到轨道的高度一直是 $8$ dm，变成 $1$ dm 的是 $AC$。"],
  summary: "绳子绕滑轮的题，抓住“绳子总长不变”，滑动前后各用一次勾股定理。" },

"22": { answer: "（1）分别作出点 $A$、$B$、$C$ 关于直线 $l$ 的对称点 $A_1$、$B_1$、$C_1$，顺次连接，得到 $\\triangle A_1B_1C_1$；（2）连接 $AB_1$，与直线 $l$ 的交点就是点 $P$；（3）$\\triangle ABC$ 的面积是 $12$",
  knowledge: [{ name: "轴对称的性质", content: "对应点到对称轴的距离相等，对应点的连线被对称轴垂直平分。" }, { name: "两点之间，线段最短", content: "求“直线上一点到两点的距离之和最短”时，先把其中一点对称到直线的另一侧，再连成线段。" }],
  keys: [{ q: "关于直线 l 成轴对称", m: "对称点和原来的点在同一条横线上，到 $l$ 的格数相同，方向相反。", at: [[1, "点 $A$ 在 $l$ 左边 $3$ 格"]] },
    { q: "点 A，点 B 到它的距离之和最短", m: "要让 $PA+PB$ 最小，点 $A$ 和 $B$ 在 $l$ 的同侧，先把 $B$ 换成 $B_1$。", at: [[2, "$\\therefore PA+PB=PA+PB_1=AB_1$"]] },
    { q: "每个小正方形的边长为 1", m: "数格数就能知道线段的长。", at: [[3, "横边长 $4$，竖边长 $7$"]] },
    { goal: true, q: "求 △ABC 的面积", m: "三条边都是斜的，用长方形减去周围的三角形。" }],
  idea: "先数格子画出三个对称点；再用 $B$ 的对称点 $B_1$ 找点 $P$；最后用一个长方形框住 $\\triangle ABC$，减去周围三个直角三角形。",
  steps: [
    { title: "第 (1) 问：画对称图形", work: ["点 $A$ 在 $l$ 左边 $3$ 格，在同一横线上、$l$ 右边 $3$ 格处标出 $A_1$。", "点 $B$ 在 $l$ 左边 $6$ 格，在同一横线上、$l$ 右边 $6$ 格处标出 $B_1$。", "点 $C$ 在 $l$ 左边 $2$ 格，在同一横线上、$l$ 右边 $2$ 格处标出 $C_1$。", "顺次连接 $A_1$、$B_1$、$C_1$，$\\triangle A_1B_1C_1$ 就是要画的三角形（图中蓝色）。"], why: "三角形由三个顶点确定，画出三个顶点的对称点就够了。" },
    { title: "第 (2) 问：找点 P", work: ["连接 $AB_1$（图中红色虚线），与直线 $l$ 相交于点 $P$，点 $P$ 就是要求的点。点 $P$ 正好在格点上，比点 $A$ 低 $1$ 格。", "理由：$\\because$ 点 $B$ 与点 $B_1$ 关于直线 $l$ 对称，点 $P$ 在 $l$ 上", "$\\therefore PB=PB_1$（线段垂直平分线上的点到线段两端的距离相等）", "$\\therefore PA+PB=PA+PB_1=AB_1$", "在 $l$ 上换成别的点，从 $A$ 经过这个点到 $B_1$ 就是折线，比线段 $AB_1$ 长（两点之间，线段最短），所以点 $P$ 处的距离之和最短。"], why: "$A$、$B$ 在 $l$ 的同一侧，直接连 $AB$ 用不上，要把 $B$ 换到 $l$ 的另一侧。" },
    { title: "第 (3) 问：求长方形的面积", work: ["沿网格线画一个长方形，把 $\\triangle ABC$ 正好框住（图中绿色虚线），横边长 $4$，竖边长 $7$。", "长方形的面积是 $4\\times7=28$"], why: "$\\triangle ABC$ 的三条边都不在网格线上，底和高不好数，所以改用长方形去减。" },
    { title: "第 (3) 问：减去三个直角三角形", work: ["左上角的直角三角形，两条直角边是 $3$ 和 $3$，面积是 $\\dfrac12\\times3\\times3=4.5$", "左下角的直角三角形，两条直角边是 $4$ 和 $4$，面积是 $\\dfrac12\\times4\\times4=8$", "右侧的直角三角形，两条直角边是 $1$ 和 $7$，面积是 $\\dfrac12\\times1\\times7=3.5$", "$S_{\\triangle ABC}=28-4.5-8-3.5=12$"], why: "长方形里除了 $\\triangle ABC$，剩下的三块都是直角三角形，直角边都能数格子。" }],
  crux: 2, end: [4, "$S_{\\triangle ABC}=28-4.5-8-3.5=12$"],
  figures: [
 {
  "svg": "<svg viewBox=\"0 0 420 330\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"34.0\" y1=\"300.0\" x2=\"34.0\" y2=\"36.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"56.0\" y1=\"300.0\" x2=\"56.0\" y2=\"36.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"78.0\" y1=\"300.0\" x2=\"78.0\" y2=\"36.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"100.0\" y1=\"300.0\" x2=\"100.0\" y2=\"36.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"122.0\" y1=\"300.0\" x2=\"122.0\" y2=\"36.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"144.0\" y1=\"300.0\" x2=\"144.0\" y2=\"36.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"166.0\" y1=\"300.0\" x2=\"166.0\" y2=\"36.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"188.0\" y1=\"300.0\" x2=\"188.0\" y2=\"36.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"210.0\" y1=\"300.0\" x2=\"210.0\" y2=\"36.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"232.0\" y1=\"300.0\" x2=\"232.0\" y2=\"36.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"254.0\" y1=\"300.0\" x2=\"254.0\" y2=\"36.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"276.0\" y1=\"300.0\" x2=\"276.0\" y2=\"36.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"298.0\" y1=\"300.0\" x2=\"298.0\" y2=\"36.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"320.0\" y1=\"300.0\" x2=\"320.0\" y2=\"36.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"342.0\" y1=\"300.0\" x2=\"342.0\" y2=\"36.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"364.0\" y1=\"300.0\" x2=\"364.0\" y2=\"36.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"386.0\" y1=\"300.0\" x2=\"386.0\" y2=\"36.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"34.0\" y1=\"300.0\" x2=\"386.0\" y2=\"300.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"34.0\" y1=\"278.0\" x2=\"386.0\" y2=\"278.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"34.0\" y1=\"256.0\" x2=\"386.0\" y2=\"256.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"34.0\" y1=\"234.0\" x2=\"386.0\" y2=\"234.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"34.0\" y1=\"212.0\" x2=\"386.0\" y2=\"212.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"34.0\" y1=\"190.0\" x2=\"386.0\" y2=\"190.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"34.0\" y1=\"168.0\" x2=\"386.0\" y2=\"168.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"34.0\" y1=\"146.0\" x2=\"386.0\" y2=\"146.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"34.0\" y1=\"124.0\" x2=\"386.0\" y2=\"124.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"34.0\" y1=\"102.0\" x2=\"386.0\" y2=\"102.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"34.0\" y1=\"80.0\" x2=\"386.0\" y2=\"80.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"34.0\" y1=\"58.0\" x2=\"386.0\" y2=\"58.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><line x1=\"34.0\" y1=\"36.0\" x2=\"386.0\" y2=\"36.0\" stroke=\"#cbd5e1\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><polygon points=\"78.0,256.0 166.0,256.0 166.0,102.0 78.0,102.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><line x1=\"210.0\" y1=\"319.8\" x2=\"210.0\" y2=\"16.2\" stroke=\"#1f2937\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><text x=\"220.0\" y=\"18.2\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">l</text><polygon points=\"144.0,102.0 78.0,168.0 166.0,256.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"276.0,102.0 342.0,168.0 254.0,256.0\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><line x1=\"144.0\" y1=\"102.0\" x2=\"342.0\" y2=\"168.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"6 4\"/><circle cx=\"210.0\" cy=\"124.0\" r=\"3.6\" fill=\"#e11d48\"/><text x=\"144.0\" y=\"89.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"65.0\" y=\"168.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"176.0\" y=\"267.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"279.0\" y=\"89.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><text x=\"356.0\" y=\"168.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><text x=\"250.0\" y=\"268.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">C<tspan font-size=\"11\" dy=\"4\">1</tspan></text><text x=\"222.0\" y=\"112.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text></svg>",
  "caption": "三个小题的图画在一起",
  "legend": [
   {
    "color": "#2563eb",
    "style": "solid",
    "label": "第 (1) 问的 $\\triangle A_1B_1C_1$"
   },
   {
    "color": "#e11d48",
    "style": "dash",
    "label": "第 (2) 问的线段 $AB_1$，它和直线 $l$ 的交点是 $P$"
   },
   {
    "color": "#16a34a",
    "style": "dash",
    "label": "第 (3) 问用的长方形，横边长 $4$，竖边长 $7$"
   }
  ]
 }
],
  pitfalls: ["第 (2) 问延长 $AB$ 与 $l$ 相交，把交点当成 $P$，这个点到 $A$、$B$ 的距离之和不是最短。", "数直角边时数成了格点的个数，会多 $1$。要数格子的边数。"],
  summary: "同侧两点求距离之和最短，先作一个点的对称点，再连线；网格里求斜三角形的面积，用长方形减去周围的三角形。" },

"23": { answer: "（1）甲行驶的时间 $t$；甲、乙两人间的距离 $s$；（2）$240$；（3）出发 $2$ 小时后，甲、乙两人相遇；（4）甲的速度是 $40$ 千米/时，乙的速度是 $80$ 千米/时",
  knowledge: [{ name: "自变量和因变量", content: "主动变化的量是自变量，随着它变化的量是因变量。图象中，横轴表示自变量，纵轴表示因变量。" }, { name: "相遇问题", content: "两人相向而行，路程 $=$ 速度和 $\\times$ 相遇时间。" }],
  keys: [{ q: "同时出发", m: "从出发到相遇，两人用的时间一样，都是 $2$ 小时。", at: [[4, "甲、乙的速度和是 $240\\div2=120$（千米/时）"]] },
    { q: "各自到达终点后停止", m: "汽车快，先到终点停下；最后到终点的是甲。", at: [[3, "最后到达终点的是甲，甲用 $6$ 小时走完全程"]] },
    { q: "两人间的距离 s（km）", m: "$s$ 是两人之间的距离，$s=0$ 就是相遇。", at: [[2, "$s=0$"]] },
    { q: "图象过点 (0,240)、M(2,0)、P(6,240)", src: "题图", m: "出发时、相遇时、甲到终点时，都能从图上读出时间和距离。", at: [[1, "$t=0$ 时，$s=240$"], [2, "点 $M$ 的横坐标是 $2$，纵坐标是 $0$"], [3, "图象在 $t=6$ 时结束"]] },
    { goal: true, q: "求甲、乙各自的速度", m: "先求甲的速度，再用速度和求乙的速度。" }],
  idea: "先弄清图上三个点的意思：起点是出发，点 $M$ 是相遇，点 $P$ 是甲到终点。再用全程和时间求速度。",
  steps: [
    { title: "第 (1)(2) 问：看坐标轴和起点", work: ["横轴是 $t$，纵轴是 $s$，所以自变量是甲行驶的时间 $t$，因变量是甲、乙两人间的距离 $s$。", "$t=0$ 时，$s=240$，所以 $A$、$B$ 两地之间的路程是 $240$ 千米。"], why: "刚出发时甲在 $A$ 地，乙在 $B$ 地，两人的距离就是 $A$、$B$ 两地之间的路程。" },
    { title: "第 (3) 问：说出点 M 的意义", work: ["点 $M$ 的横坐标是 $2$，纵坐标是 $0$，也就是 $t=2$ 时，$s=0$。", "点 $M$ 表示：出发 $2$ 小时后，甲、乙两人相遇。"], why: "说点的实际意义，要把横坐标和纵坐标都翻译成题目里的话。" },
    { title: "第 (4) 问：求甲的速度", work: ["图象在 $t=6$ 时结束，这时两人都到了终点。", "汽车比电动车快，所以最后到达终点的是甲，甲用 $6$ 小时走完全程 $240$ 千米。", "甲的速度是 $240\\div6=40$（千米/时）"], why: "只要找到谁用几小时走完全程，就能求出谁的速度。" },
    { title: "第 (4) 问：求乙的速度", work: ["两人出发 $2$ 小时相遇，一共走了 $240$ 千米。", "甲、乙的速度和是 $240\\div2=120$（千米/时）", "乙的速度是 $120-40=80$（千米/时）"], why: "相遇时两人走的路程加起来正好是全程，所以能求出速度和。" }],
  crux: 3, end: [4, "乙的速度是 $120-40=80$"],
  check: "用点 $N$ 来验：乙走完全程要 $240\\div80=3$ 小时，和点 $N$ 的横坐标 $3$ 一样；这时甲走了 $40\\times3=120$ 千米，和点 $N$ 的纵坐标 $120$ 一样。",
  pitfalls: ["以为 $6$ 小时是乙用的时间，把两人的速度弄反。汽车更快，先到终点的是乙。", "第 (3) 问只写“相遇”，漏掉“出发 $2$ 小时后”。"],
  summary: "看两人距离的图象，先找起点、$s=0$ 的点、转折点和终点，说清每个点发生了什么，再求速度。" },

"24": { answer: "（1）$\\angle BGD=75^\\circ$；（2）$\\angle DEM=\\angle DPB+30^\\circ$；（3）$15^\\circ$、$45^\\circ$、$60^\\circ$、$105^\\circ$、$135^\\circ$、$150^\\circ$",
  knowledge: [{ name: "平行线的性质", content: "两直线平行，同位角相等，内错角相等，同旁内角互补。" }, { name: "三角形的内角和与外角", content: "三角形三个内角的和是 $180^\\circ$；三角形的一条边与另一条边的延长线组成的角，叫三角形的外角；三角形的一个外角，等于和它不相邻的两个内角的和。" }],
  keys: [{ q: "∠A = ∠B = 45°，∠D = 30°，∠E = 60°", m: "两个三角尺的角度是固定的，三个小题都要用。", at: [[1, "$\\because\\angle EAG=45^\\circ$，$\\angle AEG=60^\\circ$"], [3, "$\\therefore\\angle DEM=30^\\circ+\\angle DPB$"], [7, "$\\angle ACL=\\angle A=45^\\circ$"]] },
    { q: "点 E 在 AC 上，AB 与 DE 相交于点 G", m: "$A$、$E$、$G$ 三点围成一个三角形，里面有两个角已知。", at: [[1, "在 $\\triangle AEG$ 中"]] },
    { q: "使 AB ∥ MN", m: "用同位角把 $\\angle DEM$ 搬到 $AB$ 上。", at: [[2, "$\\because AB\\parallel MN$（已知）"]] },
    { q: "当点 A 在直线 EC 的下方", m: "$CA$ 在 $EC$ 下方转动，$\\angle ACE$ 在 $0^\\circ$ 和 $180^\\circ$ 之间；点 $B$ 在上方或下方都可以。", at: [[4, "点 $A$ 在直线 $EC$ 的下方，点 $B$ 的位置没有限制，三角尺 $ABC$ 可以翻面"]] },
    { q: "这两个三角尺一组边互相平行", m: "没说是哪一组边，所以要把能平行的都找出来。", at: [[4, "$CA\\parallel DE$，$CB\\parallel DE$，$AB\\parallel EF$，$AB\\parallel DF$，$AB\\parallel DE$"]] },
    { goal: true, q: "∠ACE 所有可能的度数", m: "一共有六个度数，不能漏。" }],
  idea: "第 (1) 问在 $\\triangle AEG$ 里求角。第 (2) 问用同位角和外角把两个角连起来。第 (3) 问先列出哪些边可能平行，再一种一种求 $\\angle ACE$。",
  steps: [
    { title: "第 (1) 问：求∠BGD", work: ["在 $\\triangle AEG$ 中，$\\because\\angle EAG=45^\\circ$，$\\angle AEG=60^\\circ$（分别是三角尺的 $\\angle A$ 和 $\\angle E$）", "$\\therefore\\angle AGE=180^\\circ-45^\\circ-60^\\circ=75^\\circ$（三角形内角和是 $180^\\circ$）", "$\\therefore\\angle BGD=\\angle AGE=75^\\circ$（对顶角相等）"], why: "$\\angle BGD$ 的对顶角 $\\angle AGE$ 在 $\\triangle AEG$ 里，而这个三角形的另外两个角都是三角尺的角。" },
    { title: "第 (2) 问：把∠DEM 搬到 AB 上", work: ["设 $DE$ 与 $AB$ 的交点为 $Q$（图中红色的点）。", "$\\because AB\\parallel MN$（已知）", "$\\therefore\\angle DQB=\\angle DEM$（两直线平行，同位角相等）"], why: "$\\angle DEM$ 的顶点在直线 $MN$ 上，$\\angle DPB$ 的顶点在直线 $AB$ 上，两个角离得远，先用平行线把 $\\angle DEM$ 搬到 $AB$ 上。" },
    { title: "第 (2) 问：用外角找关系", work: ["$\\because\\angle DQB$ 是 $\\triangle DQP$ 的外角", "$\\therefore\\angle DQB=\\angle D+\\angle DPQ$（三角形的外角等于和它不相邻的两个内角的和）", "$\\angle DPQ$ 就是 $\\angle DPB$，$\\angle D=30^\\circ$", "$\\therefore\\angle DEM=30^\\circ+\\angle DPB$，即 $\\angle DEM-\\angle DPB=30^\\circ$"], why: "$\\angle DQB$、$\\angle DPB$ 和 $\\angle D$ 都与 $\\triangle DQP$ 有关，用外角正好把它们写进一个等式。" },
    { title: "第 (3) 问：先列出可能平行的边", work: ["点 $F$ 与点 $C$ 重合，$CA$、$CB$ 与 $DF$、$EF$ 都经过点 $C$，相交的两条线不平行，所以 $CA$、$CB$ 只可能与 $DE$ 平行。", "$AB$ 不经过点 $C$，可能与 $EF$、$DF$、$DE$ 平行。", "所以要考虑五组：$CA\\parallel DE$，$CB\\parallel DE$，$AB\\parallel EF$，$AB\\parallel DF$，$AB\\parallel DE$。", "点 $A$ 在直线 $EC$ 的下方，点 $B$ 的位置没有限制，三角尺 $ABC$ 可以翻面，所以同一组平行可能有两种摆法。下面说的“摆法①”到“摆法⑥”，都画在图解里。"], why: "题目只说“一组边互相平行”，先把每一组列出来，才不会漏。" },
    { title: "第 (3) 问：CA 或 CB 与 DE 平行", work: ["$CA\\parallel DE$ 时（摆法③），$\\angle ACE=\\angle E=60^\\circ$（两直线平行，内错角相等）。", "$CB\\parallel DE$ 时（摆法⑥），$\\angle BCE=\\angle E=60^\\circ$（两直线平行，内错角相等）", "$\\therefore\\angle ACE=\\angle BCE+\\angle ACB=60^\\circ+90^\\circ=150^\\circ$", "这两种摆法把三角尺 $ABC$ 翻面，$CA$ 的位置都可以不动，所以 $\\angle ACE$ 的度数不变。"], why: "这两组平行线都被直线 $EC$ 所截，$60^\\circ$ 的 $\\angle E$ 可以搬到点 $C$ 处。" },
    { title: "第 (3) 问：AB 与 EF 或 DF 平行", work: ["$AB\\parallel EF$，点 $B$ 在点 $A$ 右边时（摆法②），$\\angle ACE=\\angle A=45^\\circ$（两直线平行，内错角相等）。", "$AB\\parallel EF$，点 $B$ 在点 $A$ 左边时（摆法⑤），$\\angle ACE=180^\\circ-\\angle A=180^\\circ-45^\\circ=135^\\circ$（两直线平行，同旁内角互补）。", "$AB\\parallel DF$ 时，$\\because\\angle F=90^\\circ$，$\\therefore DF\\perp$ 直线 $EC$，$\\therefore AB\\perp$ 直线 $EC$（垂直于两条平行线中的一条，也垂直于另一条），设垂足为 $H$。", "在直角三角形 $ACH$ 中，$\\angle ACH=90^\\circ-\\angle A=90^\\circ-45^\\circ=45^\\circ$（直角三角形的两个锐角互余）。", "点 $H$ 在射线 $CE$ 上时，$\\angle ACE=45^\\circ$；点 $H$ 在 $EC$ 的延长线上时，$\\angle ACE=180^\\circ-45^\\circ=135^\\circ$。$45^\\circ$ 和 $135^\\circ$ 在摆法②⑤里已经有了，所以图解里没有另画。"], why: "点 $B$ 在点 $A$ 的左边还是右边，$\\angle A$ 与 $\\angle ACE$ 的位置关系不同，所以要分开算。" },
    { title: "第 (3) 问：AB 与 DE 平行", work: ["过点 $C$ 向下作 $CL\\parallel DE$（摆法①④中的红色虚线）。", "$\\because AB\\parallel DE$，$\\therefore CL\\parallel AB$（平行于同一条直线的两条直线平行）", "$\\angle ECL=\\angle E=60^\\circ$，$\\angle ACL=\\angle A=45^\\circ$（两直线平行，内错角相等）", "$CA$ 在 $\\angle ECL$ 内部时（摆法①），$\\angle ACE=\\angle ECL-\\angle ACL=60^\\circ-45^\\circ=15^\\circ$", "$CA$ 在 $\\angle ECL$ 外部时（摆法④），$\\angle ACE=\\angle ECL+\\angle ACL=60^\\circ+45^\\circ=105^\\circ$"], why: "$AB$ 和 $DE$ 都不经过点 $C$，和第 6 题一样，过点 $C$ 添一条平行线来搬角。" },
    { title: "第 (3) 问：合起来写答案", work: ["$\\angle ACE$ 所有可能的度数是 $15^\\circ$、$45^\\circ$、$60^\\circ$、$105^\\circ$、$135^\\circ$、$150^\\circ$。"], why: "把重复的度数只写一次，从小到大排，方便检查有没有漏。" }],
  crux: 4, end: [8, "$15^\\circ$、$45^\\circ$、$60^\\circ$、$105^\\circ$、$135^\\circ$、$150^\\circ$"],
  figures: [
 {
  "svg": "<svg viewBox=\"0 0 420 250\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"115.8,30.8 133.3,130.0 199.0,130.0\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"25.0\" y1=\"215.0\" x2=\"382.0\" y2=\"215.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"280.0,130.0 110.0,130.0 195.0,215.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"115.8,30.8 148.2,215.0 219.9,154.9\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M128.2 215.0A20 20 0 0 1 144.8 195.3\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><path d=\"M117.3 130.0A16 16 0 0 1 130.5 114.2\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><path d=\"M181.0 130.0A18 18 0 0 1 187.4 116.2\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.6\"/><path d=\"M120.3 56.4A26 26 0 0 0 132.5 50.8\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><circle cx=\"133.3\" cy=\"130.0\" r=\"3.4\" fill=\"#e11d48\"/><text x=\"148.3\" y=\"141.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q</text><text x=\"210.0\" y=\"119.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><text x=\"293.0\" y=\"130.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"97.0\" y=\"130.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"198.0\" y=\"230.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"148.2\" y=\"230.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"102.8\" y=\"28.8\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"233.9\" y=\"157.9\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"21.0\" y=\"229.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><text x=\"386.0\" y=\"229.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text></svg>",
  "caption": "第 (2) 问：$DE$ 与 $AB$ 的交点记作 $Q$",
  "legend": [
   {
    "color": "#e11d48",
    "style": "mark",
    "label": "新取名的点 $Q$"
   },
   {
    "color": "#2563eb",
    "style": "mark",
    "label": "相等的同位角 $\\angle DEM=\\angle DQB$"
   },
   {
    "color": "#16a34a",
    "style": "fill",
    "label": "$\\triangle DQP$，$\\angle D=30^\\circ$"
   },
   {
    "color": "#d97706",
    "style": "mark",
    "label": "$\\angle DPB$"
   }
  ]
 },
 {
  "svg": "<svg viewBox=\"0 0 450 385\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"25.5,110.6 76.4,22.5 95.0,92.0\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"95.0,29.6 59.0,92.0 95.0,92.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"25.5\" y1=\"110.6\" x2=\"76.4\" y2=\"22.5\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"95.0\" y1=\"29.6\" x2=\"59.0\" y2=\"92.0\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"95.0\" y1=\"92.0\" x2=\"66.2\" y2=\"141.9\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"6 4\"/><text x=\"60.7\" y=\"151.4\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">L</text><path d=\"M68.0 92.0A27 27 0 0 0 68.9 99.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"16.7\" y=\"117.3\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A</text><text x=\"77.8\" y=\"11.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B</text><text x=\"97.8\" y=\"19.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">D</text><text x=\"49.0\" y=\"87.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">E</text><text x=\"106.6\" y=\"95.1\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">C</text><text x=\"75.0\" y=\"178.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" fill=\"#1f2937\">① ∠ACE = 15°</text><polygon points=\"186.8,130.2 263.2,130.2 225.0,92.0\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"225.0,29.6 189.0,92.0 225.0,92.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"186.8\" y1=\"130.2\" x2=\"263.2\" y2=\"130.2\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"189.0\" y1=\"92.0\" x2=\"225.0\" y2=\"92.0\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M212.0 92.0A13 13 0 0 0 215.8 101.2\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"176.7\" y=\"134.4\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A</text><text x=\"273.3\" y=\"134.4\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B</text><text x=\"227.8\" y=\"19.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">D</text><text x=\"179.5\" y=\"97.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">E</text><text x=\"236.1\" y=\"87.4\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">C</text><text x=\"225.0\" y=\"178.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" fill=\"#1f2937\">② ∠ACE = 45°</text><polygon points=\"348.0,138.8 421.8,119.0 375.0,92.0\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"375.0,29.6 339.0,92.0 375.0,92.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"375.0\" y1=\"92.0\" x2=\"348.0\" y2=\"138.8\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"375.0\" y1=\"29.6\" x2=\"339.0\" y2=\"92.0\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M362.0 92.0A13 13 0 0 0 368.5 103.3\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"339.3\" y=\"145.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A</text><text x=\"432.7\" y=\"120.4\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B</text><text x=\"377.8\" y=\"19.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">D</text><text x=\"329.5\" y=\"97.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">E</text><text x=\"385.4\" y=\"86.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">C</text><text x=\"375.0\" y=\"178.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" fill=\"#1f2937\">③ ∠ACE = 60°</text><polygon points=\"89.0,332.2 127.2,266.0 75.0,280.0\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"75.0,217.6 39.0,280.0 75.0,280.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"89.0\" y1=\"332.2\" x2=\"127.2\" y2=\"266.0\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"75.0\" y1=\"217.6\" x2=\"39.0\" y2=\"280.0\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"75.0\" y1=\"280.0\" x2=\"46.2\" y2=\"329.9\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"6 4\"/><text x=\"40.7\" y=\"339.4\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">L</text><path d=\"M62.0 280.0A13 13 0 0 0 78.4 292.6\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"87.5\" y=\"343.1\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A</text><text x=\"135.9\" y=\"259.3\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B</text><text x=\"77.8\" y=\"207.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">D</text><text x=\"29.5\" y=\"285.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">E</text><text x=\"66.5\" y=\"271.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">C</text><text x=\"75.0\" y=\"366.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" fill=\"#1f2937\">④ ∠ACE = 105°</text><polygon points=\"263.2,318.2 186.8,318.2 225.0,280.0\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"225.0,217.6 189.0,280.0 225.0,280.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"263.2\" y1=\"318.2\" x2=\"186.8\" y2=\"318.2\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"189.0\" y1=\"280.0\" x2=\"225.0\" y2=\"280.0\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M212.0 280.0A13 13 0 0 0 234.2 289.2\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"273.3\" y=\"322.4\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A</text><text x=\"176.7\" y=\"322.4\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B</text><text x=\"227.8\" y=\"207.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">D</text><text x=\"179.5\" y=\"285.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">E</text><text x=\"236.1\" y=\"275.4\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">C</text><text x=\"225.0\" y=\"366.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" fill=\"#1f2937\">⑤ ∠ACE = 135°</text><polygon points=\"421.8,307.0 348.0,326.8 375.0,280.0\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"375.0,217.6 339.0,280.0 375.0,280.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"375.0\" y1=\"280.0\" x2=\"348.0\" y2=\"326.8\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"375.0\" y1=\"217.6\" x2=\"339.0\" y2=\"280.0\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M362.0 280.0A13 13 0 0 0 386.3 286.5\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"432.7\" y=\"308.4\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A</text><text x=\"339.3\" y=\"333.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B</text><text x=\"377.8\" y=\"207.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">D</text><text x=\"329.5\" y=\"285.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">E</text><text x=\"385.4\" y=\"274.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">C</text><text x=\"375.0\" y=\"366.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" fill=\"#1f2937\">⑥ ∠ACE = 150°</text></svg>",
  "caption": "第 (3) 问：六种摆法（点 $F$ 与点 $C$ 重合，三角尺的大小只是示意）",
  "legend": [
   {
    "color": "#2563eb",
    "style": "solid",
    "label": "互相平行的一组边"
   },
   {
    "color": "#16a34a",
    "style": "fill",
    "label": "三角尺 $ABC$"
   },
   {
    "color": "#d97706",
    "style": "mark",
    "label": "要求的 $\\angle ACE$"
   },
   {
    "color": "#e11d48",
    "style": "dash",
    "label": "摆法①④中新添的线 $CL$，$CL\\parallel DE$"
   }
  ]
 }
],
  pitfalls: ["第 (3) 问只按题目里图④的样子转动三角尺，忘了可以翻面，会漏掉 $105^\\circ$。", "把 $90^\\circ$ 也写进答案。$\\angle ACE=90^\\circ$ 时，$CA$ 与 $DF$ 在同一条直线上，不是平行。"],
  summary: "三角尺转动求角：先列出哪两条边可能平行，再画出每一种摆法，用平行线的性质把三角尺的角搬到要求的角上。" },

"25": { answer: "（1）证得 $\\angle BDC=60^\\circ$；（2）① $\\angle BDC=120^\\circ$；② 不相同，$\\angle BDC=60^\\circ$",
  knowledge: [{ name: "全等三角形的判定（SAS）和性质", content: "两边和它们的夹角分别相等的两个三角形全等。全等三角形的对应角相等。" }, { name: "等边对等角", content: "同一个三角形中，相等的两条边所对的角相等。知道等腰三角形的一个底角，就能求出顶角。" }],
  keys: [{ q: "AB = AC", m: "这是要证全等的两个三角形里的第一组边。", at: [[1, "$AB=AC$（已知）"], [4, "$AB=AC$，$\\angle BAE=\\angle CAD$，$AE=AD$"], [6, "$AB=AC$，$\\angle BAE=\\angle CAD$，$AE=AD$"]] },
    { q: "在 BM 上取一点 E 使得 AE = AD", m: "这是第二组边；第 (2) 问也照这个办法取点 $E$。", at: [[1, "$AE=AD$（所取的点）"], [3, "在 $BD$ 上取一点 $E$，使 $AE=AD$"], [5, "在 $DB$ 的延长线上取一点 $E$，使 $AE=AD$"]] },
    { q: "∠ADB = 60°", m: "$AE=AD$，所以 $\\angle AED$ 也是 $60^\\circ$。", at: [[2, "$\\therefore\\angle AED=\\angle ADE=60^\\circ$"]] },
    { q: "∠ABC = ∠ADB = 30°", m: "$\\triangle ABC$ 和 $\\triangle AED$ 都是底角 $30^\\circ$ 的等腰三角形，顶角都是 $120^\\circ$。", at: [[3, "$\\therefore\\angle ACB=\\angle ABC=30^\\circ$"], [5, "$\\therefore\\angle AED=\\angle ADE=30^\\circ$"]] },
    { q: "当射线 BM 在 BC 下方时", m: "点 $E$ 的位置变了，跑到 $DB$ 的延长线上，角的加减也跟着变。", at: [[6, "$\\therefore\\angle BDC=\\angle ADB+\\angle ADC=30^\\circ+30^\\circ=60^\\circ$"]] },
    { goal: true, q: "∠BDC 的度数", m: "先求 $\\angle ADC$，再和 $\\angle ADB$ 相加或相减。" }],
  idea: "三个小题用同一个办法：取点 $E$ 使 $AE=AD$，证 $\\triangle BAE\\cong\\triangle CAD$，得到 $\\angle ADC=\\angle AEB$，再求 $\\angle BDC$。",
  steps: [
    { title: "第 (1) 问：证全等", work: ["（接“即 $\\angle BAE=\\angle CAD$”往下写）", "在 $\\triangle BAE$ 和 $\\triangle CAD$ 中", "$AB=AC$（已知）", "$\\angle BAE=\\angle CAD$（已证）", "$AE=AD$（所取的点）", "$\\therefore\\triangle BAE\\cong\\triangle CAD$（SAS）", "$\\therefore\\angle AEB=\\angle ADC$（全等三角形的对应角相等）"], why: "题目已经给出一组相等的角，它的两条边又分别相等，正好用 SAS。" },
    { title: "第 (1) 问：求∠BDC", work: ["$\\because AE=AD$，$\\angle ADB=60^\\circ$", "$\\therefore\\angle AED=\\angle ADE=60^\\circ$（等边对等角）", "$\\therefore\\angle AEB=180^\\circ-\\angle AED=180^\\circ-60^\\circ=120^\\circ$（平角的定义）", "$\\therefore\\angle ADC=\\angle AEB=120^\\circ$", "$\\therefore\\angle BDC=\\angle ADC-\\angle ADB=120^\\circ-60^\\circ=60^\\circ$"], why: "$DB$ 在 $\\angle ADC$ 的内部，所以用 $\\angle ADC$ 减去 $\\angle ADB$。" },
    { title: "第 (2) 问①：找相等的角", work: ["在 $BD$ 上取一点 $E$，使 $AE=AD$（图中红色虚线 $AE$）。", "$\\because AB=AC$，$\\angle ABC=30^\\circ$", "$\\therefore\\angle ACB=\\angle ABC=30^\\circ$（等边对等角）", "$\\therefore\\angle BAC=180^\\circ-30^\\circ-30^\\circ=120^\\circ$（三角形内角和是 $180^\\circ$）", "$\\because AE=AD$，$\\angle ADB=30^\\circ$", "$\\therefore\\angle AED=\\angle ADE=30^\\circ$（等边对等角）", "$\\therefore\\angle EAD=180^\\circ-30^\\circ-30^\\circ=120^\\circ$（三角形内角和是 $180^\\circ$）", "$\\therefore\\angle BAC-\\angle EAC=\\angle EAD-\\angle EAC$，即 $\\angle BAE=\\angle CAD$"], why: "题目写着“类比探究”，就照第 (1) 问的办法取点 $E$，只是 $60^\\circ$ 换成了 $30^\\circ$。" },
    { title: "第 (2) 问①：证全等，求∠BDC", work: ["在 $\\triangle BAE$ 和 $\\triangle CAD$ 中，$AB=AC$，$\\angle BAE=\\angle CAD$，$AE=AD$", "$\\therefore\\triangle BAE\\cong\\triangle CAD$（SAS）", "$\\therefore\\angle ADC=\\angle AEB=180^\\circ-\\angle AED=180^\\circ-30^\\circ=150^\\circ$（全等三角形的对应角相等，平角的定义）", "$\\therefore\\angle BDC=\\angle ADC-\\angle ADB=150^\\circ-30^\\circ=120^\\circ$"], why: "和第 (1) 问一样，$DB$ 在 $\\angle ADC$ 的内部，所以相减。" },
    { title: "第 (2) 问②：找相等的角", work: ["在 $DB$ 的延长线上取一点 $E$，使 $AE=AD$（图中红色虚线）。", "$\\because AE=AD$，$\\angle ADB=30^\\circ$", "$\\therefore\\angle AED=\\angle ADE=30^\\circ$（等边对等角）", "$\\therefore\\angle EAD=180^\\circ-30^\\circ-30^\\circ=120^\\circ$（三角形内角和是 $180^\\circ$）", "由①知 $\\angle BAC=120^\\circ$", "$\\therefore\\angle EAD-\\angle BAD=\\angle BAC-\\angle BAD$，即 $\\angle BAE=\\angle CAD$"], why: "$BM$ 在 $BC$ 下方时，$\\angle ABD$ 比 $\\angle ABC$ 大，超过 $30^\\circ$。如果点 $E$ 在线段 $BD$ 上，$\\angle AED=\\angle ABD+\\angle BAE$（三角形的外角等于和它不相邻的两个内角的和），比 $\\angle ABD$ 还大，不可能等于 $30^\\circ$。所以点 $E$ 要取在 $DB$ 的延长线上。" },
    { title: "第 (2) 问②：证全等，求∠BDC", work: ["在 $\\triangle BAE$ 和 $\\triangle CAD$ 中，$AB=AC$，$\\angle BAE=\\angle CAD$，$AE=AD$", "$\\therefore\\triangle BAE\\cong\\triangle CAD$（SAS）", "$\\therefore\\angle ADC=\\angle AEB$（全等三角形的对应角相等）", "$\\because$ 点 $B$ 在 $ED$ 上，$\\angle AEB$ 就是 $\\angle AED$", "$\\therefore\\angle ADC=\\angle AEB=30^\\circ$", "$\\therefore\\angle BDC=\\angle ADB+\\angle ADC=30^\\circ+30^\\circ=60^\\circ$", "答：$\\angle BDC$ 的度数与①中不相同，$\\angle BDC=60^\\circ$。"], why: "这时 $DA$ 在 $\\angle BDC$ 的内部，所以要把两个角相加，不能再相减。" }],
  crux: 5, end: [6, "$\\therefore\\angle BDC=\\angle ADB+\\angle ADC=30^\\circ+30^\\circ=60^\\circ$"],
  figures: [
 {
  "svg": "<svg viewBox=\"0 0 360 250\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"147.5,63.4 60.0,215.0 143.8,170.5\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"147.5,63.4 235.0,215.0 238.3,120.2\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"147.5\" y1=\"63.4\" x2=\"60.0\" y2=\"215.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"147.5\" y1=\"63.4\" x2=\"235.0\" y2=\"215.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"215.0\" x2=\"235.0\" y2=\"215.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"147.5\" y1=\"63.4\" x2=\"238.3\" y2=\"120.2\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"235.0\" y1=\"215.0\" x2=\"238.3\" y2=\"120.2\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"215.0\" x2=\"281.6\" y2=\"97.2\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"147.5\" y1=\"63.4\" x2=\"143.8\" y2=\"170.5\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"6 4\"/><path d=\"M219.7 108.5A22 22 0 0 0 218.9 130.5\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.6\"/><path d=\"M144.5 148.5A22 22 0 0 1 163.2 160.1\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.6\"/><text x=\"144.4\" y=\"50.8\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"250.2\" y=\"127.6\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"291.3\" y=\"92.0\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><text x=\"150.3\" y=\"182.8\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><text x=\"48.7\" y=\"221.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"244.0\" y=\"224.4\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text></svg>",
  "caption": "第 (1) 问：在 $BM$ 上取点 $E$，使 $AE=AD$",
  "legend": [
   {
    "color": "#e11d48",
    "style": "dash",
    "label": "新添的线 $AE$"
   },
   {
    "color": "#2563eb",
    "style": "fill",
    "label": "$\\triangle BAE$"
   },
   {
    "color": "#16a34a",
    "style": "fill",
    "label": "$\\triangle CAD$，它和 $\\triangle BAE$ 全等"
   },
   {
    "color": "#d97706",
    "style": "mark",
    "label": "$\\angle ADE=\\angle AED=60^\\circ$"
   }
  ]
 },
 {
  "svg": "<svg viewBox=\"0 0 420 220\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"192.2,90.0 45.0,175.0 135.1,149.2\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"192.2,90.0 339.4,175.0 272.0,109.9\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"192.2\" y1=\"90.0\" x2=\"45.0\" y2=\"175.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"192.2\" y1=\"90.0\" x2=\"339.4\" y2=\"175.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"45.0\" y1=\"175.0\" x2=\"339.4\" y2=\"175.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"192.2\" y1=\"90.0\" x2=\"272.0\" y2=\"109.9\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"339.4\" y1=\"175.0\" x2=\"272.0\" y2=\"109.9\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"45.0\" y1=\"175.0\" x2=\"317.8\" y2=\"96.8\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"192.2\" y1=\"90.0\" x2=\"135.1\" y2=\"149.2\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"6 4\"/><path d=\"M250.7 104.6A22 22 0 0 0 250.9 116.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.6\"/><path d=\"M150.4 133.3A22 22 0 0 1 156.2 143.1\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.6\"/><text x=\"190.4\" y=\"77.1\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"271.8\" y=\"95.9\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"328.4\" y=\"93.7\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><text x=\"138.9\" y=\"162.6\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><text x=\"32.4\" y=\"178.4\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"351.5\" y=\"179.9\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text></svg>",
  "caption": "第 (2) 问①：在 $BD$ 上取点 $E$，使 $AE=AD$",
  "legend": [
   {
    "color": "#e11d48",
    "style": "dash",
    "label": "新添的线 $AE$"
   },
   {
    "color": "#2563eb",
    "style": "fill",
    "label": "$\\triangle BAE$"
   },
   {
    "color": "#16a34a",
    "style": "fill",
    "label": "$\\triangle CAD$，它和 $\\triangle BAE$ 全等"
   },
   {
    "color": "#d97706",
    "style": "mark",
    "label": "$\\angle ADE=\\angle AED=30^\\circ$"
   }
  ]
 },
 {
  "svg": "<svg viewBox=\"0 0 430 260\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"238.3,47.5 130.0,110.0 60.1,88.6\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"238.3,47.5 346.5,110.0 362.9,181.2\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"238.3\" y1=\"47.5\" x2=\"130.0\" y2=\"110.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"238.3\" y1=\"47.5\" x2=\"346.5\" y2=\"110.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"130.0\" y1=\"110.0\" x2=\"346.5\" y2=\"110.0\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"238.3\" y1=\"47.5\" x2=\"362.9\" y2=\"181.2\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"346.5\" y1=\"110.0\" x2=\"362.9\" y2=\"181.2\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"130.0\" y1=\"110.0\" x2=\"396.4\" y2=\"191.5\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"130.0\" y1=\"110.0\" x2=\"60.1\" y2=\"88.6\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"6 4\"/><line x1=\"238.3\" y1=\"47.5\" x2=\"60.1\" y2=\"88.6\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"6 4\"/><path d=\"M347.9 165.1A22 22 0 0 0 341.9 174.8\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.6\"/><path d=\"M81.5 83.7A22 22 0 0 1 81.1 95.1\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.6\"/><text x=\"240.2\" y=\"34.6\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"358.9\" y=\"194.6\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"406.9\" y=\"194.7\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><text x=\"46.7\" y=\"84.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><text x=\"126.2\" y=\"122.4\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"357.0\" y=\"102.3\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text></svg>",
  "caption": "第 (2) 问②：在 $DB$ 的延长线上取点 $E$，使 $AE=AD$",
  "legend": [
   {
    "color": "#e11d48",
    "style": "dash",
    "label": "新添的线 $AE$ 和 $DB$ 的延长线 $BE$"
   },
   {
    "color": "#2563eb",
    "style": "fill",
    "label": "$\\triangle BAE$"
   },
   {
    "color": "#16a34a",
    "style": "fill",
    "label": "$\\triangle CAD$，它和 $\\triangle BAE$ 全等"
   },
   {
    "color": "#d97706",
    "style": "mark",
    "label": "$\\angle ADE=\\angle AED=30^\\circ$"
   }
  ]
 }
],
  pitfalls: ["第 (2) 问②照搬①的做法，把点 $E$ 取在线段 $BD$ 上，得到 $120^\\circ$。要先看图，点 $E$ 在 $DB$ 的延长线上。", "第 (2) 问②求出 $\\angle ADC=30^\\circ$ 后，仍然用减法。图 3 中 $DA$ 在 $DB$ 和 $DC$ 之间，要用加法。"],
  summary: "“类比探究”就照上一问的办法做：取同样的点，证同样的全等；图形变了，要重新看角是相加还是相减。" },
} };
})();
