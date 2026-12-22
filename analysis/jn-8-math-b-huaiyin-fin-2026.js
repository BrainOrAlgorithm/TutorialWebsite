/* 2026年6月济南市槐荫区八年级（下）期末数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-8-math-b-huaiyin-fin-2026"] = { q: {
"1": { answer: "A",
  keys: [
    { q: "一元二次方程", m: "这种方程要同时满足三条：等号两边都是整式，只含一个未知数，未知数的最高次数是 2。", at: [[1, "未知数的最高次数是 2"]] }],
  knowledge: [
    { name: "一元二次方程的定义", content: "等号两边都是整式，只含有一个未知数，并且未知数的最高次数是 2 的方程，叫做一元二次方程。判断一个方程是不是一元二次方程，就逐条对照这三点。" }],
  idea: "拿每个方程去对照三条标准，有一条不满足就排除。",
  steps: [
    { title: "对照 A 的三条标准", work: ["$x^2-2x+1=0$ 的两边都是整式。", "方程里只含有一个未知数 $x$。", "$x$ 的最高次数出现在 $x^2$ 里，所以未知数的最高次数是 2。", "三条都满足，A 是一元二次方程。"], why: "题目问的是方程的类型，只要对照定义，不用解方程。" }],
  options: [
    { key: "A", correct: true, reason: "定义里的三条都满足。" },
    { key: "B", correct: false, reason: "方程里有 $x$、$y$ 两个未知数，不满足“只含一个未知数”。" },
    { key: "C", correct: false, reason: "$\\dfrac{1}{y}$ 的分母里有未知数，不是整式；方程里还有 $x$、$y$ 两个未知数。" },
    { key: "D", correct: false, reason: "$2x^3$ 里 $x$ 的次数是 3，未知数的最高次数是 3，不是 2。" }],
  pitfalls: ["只看到 B 里 $xy$ 的次数是 2 就选 B，忘了数未知数的个数。"],
  summary: "判断一元二次方程，依次看三点：是不是整式方程，是不是只有一个未知数，最高次数是不是 2。" },
"2": { answer: "C",
  keys: [
    { q: "正六棱柱", m: "它有 6 个侧面，每个侧面都是长方形。", at: [[1, "6 个侧面都是长方形"]] },
    { q: "从正面看", m: "只画朝着我们的几个侧面，背后的侧面看不到。", at: [[1, "从正面看，能看到 3 个侧面"]] },
    { q: "箭头正对着一个侧面", src: "题图", m: "这个侧面在中间，左右两边各有一个斜着的侧面。", at: [[1, "正中间的侧面正对着我们"]] }],
  knowledge: [
    { name: "主视图", content: "从正面看物体得到的平面图形叫主视图。看得见的棱都要画成实线。" }],
  idea: "先数从正面能看到几个侧面，再比较这几个侧面看上去的宽窄。",
  steps: [
    { title: "数出能看到的侧面，再比宽窄", work: ["正六棱柱的 6 个侧面都是长方形。", "从正面看，能看到 3 个侧面：中间 1 个，左边 1 个，右边 1 个。", "正中间的侧面正对着我们，看到的是它的实际宽度。", "左、右两个侧面是斜着的，看上去比中间的侧面窄。", "所以看到的图形是 3 个并排的长方形，中间宽，两边窄，也就是图 C。"], why: "题图里的箭头标出了哪一面是正面，先找准正面，才知道能看到哪几个侧面。" }],
  options: [
    { key: "A", correct: false, reason: "只画了外框，漏掉了中间侧面左右两边的 2 条棱。" },
    { key: "B", correct: false, reason: "只画了 2 个侧面。只有一条棱正对着我们时才会看到这个图形，而题图里正对着我们的是一个侧面。" },
    { key: "C", correct: true, reason: "3 个长方形并排，中间宽，两边窄，2 条看得见的棱也画出来了。" },
    { key: "D", correct: false, reason: "正六边形是从上面往下看到的图形，不是从正面看到的。" }],
  pitfalls: ["看到“六棱柱”就选六边形 D，把从上面看和从正面看弄混了。"],
  summary: "画从正面看到的图形，先找准正面，再数能看到几个面，看得见的棱都要画出来。" },
"3": { answer: "D",
  keys: [
    { q: "(a + 1)/(a + 2) - 1/(a + 2)", m: "两个分式的分母都是 $a+2$，分母不变，直接把分子相减。", at: [[1, "$=\\dfrac{a+1-1}{a+2}$"]] }],
  knowledge: [
    { name: "同分母分式的加减", content: "$\\dfrac{A}{C}-\\dfrac{B}{C}=\\dfrac{A-B}{C}$：分母不变，把分子相加减。两个分式的分母相同时用。" }],
  idea: "分母相同，不用通分，只算分子。",
  steps: [
    { title: "分母不变，分子相减", work: ["$\\dfrac{a+1}{a+2}-\\dfrac{1}{a+2}$", "$=\\dfrac{a+1-1}{a+2}$（同分母分式相减，分母不变，分子相减）", "$=\\dfrac{a}{a+2}$（$1-1=0$，分子只剩 $a$）"], why: "两个分母一模一样，这提醒我们直接用同分母分式的减法。" }],
  options: [
    { key: "A", correct: false, reason: "分式的值等于 $1$，要求分子和分母相同。这里分子是 $a$，分母是 $a+2$，不相同。" },
    { key: "B", correct: false, reason: "把分子 $a+1-1$ 错算成了 $1$，漏掉了 $a$。" },
    { key: "C", correct: false, reason: "分母 $a+2$ 不能丢掉，分子也没有 $a\\times a$ 这样的乘法，得不到 $a^2$。" },
    { key: "D", correct: true, reason: "分子是 $a$，分母是 $a+2$，分子和分母没有公因式，已经是最简结果。" }],
  pitfalls: ["把 $\\dfrac{a}{a+2}$ 里的 $a$ 约掉。分母 $a+2$ 里的 $a$ 是加数，不是因数，不能约。"],
  summary: "同分母分式相加减，分母照抄，分子加减，最后看能不能约分。" },
"4": { answer: "B",
  keys: [
    { q: "在下午", m: "下午太阳越来越低，同一根旗杆的影子越来越长。", at: [[1, "旗杆的影子越来越长"]] },
    { q: "按时间顺序排列", m: "先测的写前面，后测的写后面，所以数要从小到大排。", at: [[1, "按时间先后，影子长度从小到大排列"]] }],
  knowledge: [
    { name: "太阳光下影子长短的变化", content: "一天里，上午影子由长变短，中午前后最短，下午影子由短变长。比较同一个物体在不同时刻的影长时用。" }],
  idea: "先想下午太阳的高低怎样变，再判断影子变长还是变短。",
  steps: [
    { title: "判断下午影子的变化", work: ["下午太阳的位置越来越低，旗杆的影子越来越长。", "按时间先后，影子长度从小到大排列：4m，5m，6m。"], why: "“下午”两个字决定了影子是变长还是变短，要先看清。" }],
  options: [
    { key: "A", correct: false, reason: "影子越来越短，这是上午的变化。" },
    { key: "B", correct: true, reason: "影子一次比一次长，和下午的变化相同。" },
    { key: "C", correct: false, reason: "影子先变长，后变短，下午不会这样变。" },
    { key: "D", correct: false, reason: "第三次的 4m 比前两次都短，下午影子不会变短。" }],
  pitfalls: ["没看清“下午”，按上午的变化选了 A。"],
  summary: "判断影子长短，先看是上午还是下午：上午变短，下午变长。" },
"5": { answer: "D",
  keys: [
    { q: "说法正确", m: "四句话里只有一句符合图形的性质，要逐句对照。", at: [[1, "是轴对称图形"], [1, "是中心对称图形"]] }],
  knowledge: [
    { name: "特殊四边形的性质", content: "平行四边形：对角线互相平分。矩形：四个角都是直角，对角线相等。菱形：四条边相等，对角线互相垂直。正方形同时具有矩形和菱形的全部性质。" },
    { name: "轴对称图形和中心对称图形", content: "沿一条直线对折后两边能重合的，是轴对称图形；绕一点转 $180^\\circ$ 后能和自己重合的，是中心对称图形。" }],
  idea: "把每句话里的图形和性质分开看，检查这个图形有没有这条性质。",
  steps: [
    { title: "检查 D 的两种对称", work: ["沿正方形的一条对角线对折，两边能完全重合，所以正方形是轴对称图形。", "正方形绕对角线的交点旋转 $180^\\circ$，能和自己重合，所以正方形是中心对称图形。", "D 的两句话都对。"], why: "D 说了两种对称，两种都成立才算对，所以要分开检查。" }],
  options: [
    { key: "A", correct: false, reason: "平行四边形的对角线只是互相平分，不一定相等。对角线相等是矩形的性质。" },
    { key: "B", correct: false, reason: "菱形的四条边相等，四个内角不一定是直角。四个内角都是直角是矩形的性质。" },
    { key: "C", correct: false, reason: "矩形的对角线相等，不一定互相垂直。对角线互相垂直是菱形的性质。" },
    { key: "D", correct: true, reason: "正方形有 4 条对称轴，对称中心是对角线的交点。" }],
  pitfalls: ["把矩形和菱形的对角线性质记反，误选 C。矩形的对角线相等，菱形的对角线垂直。"],
  summary: "判断四边形的说法，先认准图形的名字，再对照它的边、角、对角线、对称性。" },
"6": { answer: "A",
  keys: [
    { q: "x = 1 是一元二次方程 x² + ax - 10 = 0 的一个根", m: "把方程里的 $x$ 都换成 $1$，等式成立，就得到只含 $a$ 的方程。", at: [[1, "把 $x=1$ 代入 $x^2+ax-10=0$"]] },
    { goal: true, q: "a 的值", m: "解出代入后得到的关于 $a$ 的方程。" }],
  knowledge: [
    { name: "方程的根", content: "能使方程左右两边相等的未知数的值，叫做方程的根（也叫解）。已知一个根时，把它代回方程，等式一定成立。" }],
  idea: "把根代回方程，得到关于 $a$ 的一元一次方程，再解出 $a$。",
  steps: [
    { title: "代入根，解出 a", work: ["把 $x=1$ 代入 $x^2+ax-10=0$，得 $1^2+a\\times1-10=0$", "算乘方和乘法，得 $1+a-10=0$", "合并，得 $a-9=0$", "移项，得 $a=9$"], why: "看到“是方程的一个根”，就想到把这个数代回去。" }],
  end: [1, "$a=9$"],
  options: [
    { key: "A", correct: true, reason: "$a=9$ 时，方程是 $x^2+9x-10=0$，把 $x=1$ 代入，左边 $=1+9-10=0$，成立。" },
    { key: "B", correct: false, reason: "漏掉了 $x^2$ 代入后得到的 $1$，只解了 $a-10=0$。" },
    { key: "C", correct: false, reason: "把 $-9$ 移到等号右边时没有变号。" },
    { key: "D", correct: false, reason: "把 $1$ 移到等号右边时没有变号，算成了 $10+1$。" }],
  pitfalls: ["代入时漏掉 $x^2$ 这一项，或者移项忘记变号。"],
  summary: "已知方程的一个根求字母，就把根代入方程，解关于字母的新方程。" },
"7": { answer: "C",
  keys: [
    { q: "Rt△ABC", m: "$AB$ 是斜边，所以 $\\angle ACB=90^\\circ$，可以用勾股定理。", at: [[1, "$\\because$ 在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle ACB=90^\\circ$"]] },
    { q: "CD 是斜边 AB 上的中线", m: "斜边上的中线等于斜边的一半，所以只要知道 $AB$ 就能求 $CD$。", at: [[2, "$\\because CD$ 是斜边 $AB$ 上的中线"]] },
    { q: "AC = 6，BC = 8", m: "这是两条直角边的长，用来求斜边 $AB$。", at: [[1, "$=\\sqrt{6^2+8^2}$"]] },
    { goal: true, q: "CD 的长", m: "先求斜边 $AB$，再取一半。" }],
  knowledge: [
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。知道两条边，求第三条边时用。" },
    { name: "直角三角形斜边上的中线", content: "直角三角形斜边上的中线等于斜边的一半。题目里出现“直角三角形”和“斜边中点”时用。" }],
  idea: "先用勾股定理求斜边 $AB$，再用中线的性质求 $CD$。",
  steps: [
    { title: "求斜边 AB", work: ["$\\because$ 在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle ACB=90^\\circ$，$AC=6$，$BC=8$", "$\\therefore AB=\\sqrt{AC^2+BC^2}$（勾股定理）", "$=\\sqrt{6^2+8^2}$", "$=\\sqrt{100}=10$"], why: "中线 $CD$ 和斜边 $AB$ 有关，而 $AB$ 还不知道，所以先求 $AB$。" },
    { title: "求中线 CD", work: ["$\\because CD$ 是斜边 $AB$ 上的中线", "$\\therefore CD=\\dfrac{1}{2}AB$（直角三角形斜边上的中线等于斜边的一半）", "$=\\dfrac{1}{2}\\times10=5$"], why: "“直角三角形”和“斜边上的中线”同时出现，就用这条性质。" }],
  crux: 2, end: [2, "$=\\dfrac{1}{2}\\times10=5$"],
  options: [
    { key: "A", correct: false, reason: "$10$ 是斜边 $AB$ 的长，忘了取一半。" },
    { key: "B", correct: false, reason: "$8$ 是直角边 $BC$ 的长，不是 $CD$ 的长。" },
    { key: "C", correct: true, reason: "$CD$ 是斜边 $AB$ 的一半。" },
    { key: "D", correct: false, reason: "$4$ 是直角边 $BC$ 的一半，要取一半的是斜边 $AB$。" }],
  pitfalls: ["求出 $AB=10$ 就停下来选 A，忘了题目问的是 $CD$。"],
  summary: "直角三角形里求斜边上的中线，先求斜边，再除以 2。" },
"8": { answer: "B",
  keys: [
    { q: "四边形 ABCD 是正方形", m: "四个角都是 $90^\\circ$，四条边都相等。", at: [[1, "$\\therefore\\angle BCD=\\angle ABC=90^\\circ$"], [2, "$\\because BC=CD$（正方形的四条边相等）"]] },
    { q: "△CDE 是等边三角形", m: "三个角都是 $60^\\circ$，而且 $CE=CD$，能和正方形的边 $BC$ 联系起来。", at: [[1, "$\\therefore\\angle DCE=60^\\circ$"], [2, "$CE=CD$（等边三角形的三条边相等）"]] },
    { q: "点 E 在正方形的里面", src: "题图", m: "$CE$ 在 $\\angle BCD$ 的内部，所以 $\\angle BCE$ 用减法求。", at: [[1, "$\\angle BCE=\\angle BCD-\\angle DCE=90^\\circ-60^\\circ=30^\\circ$"]] },
    { goal: true, q: "∠ABE 的度数", m: "先求 $\\angle CBE$，再用 $90^\\circ$ 减。" }],
  knowledge: [
    { name: "正方形和等边三角形的性质", content: "正方形的四条边相等，四个角都是 $90^\\circ$；等边三角形的三条边相等，三个角都是 $60^\\circ$。" },
    { name: "等边对等角", content: "同一个三角形里，相等的两条边所对的两个角相等。知道等腰三角形的顶角，就能求底角。" }],
  idea: "正方形和等边三角形共用边 $CD$，由此得到 $BC=CE$。在等腰三角形 $BCE$ 里求出 $\\angle CBE$，再求 $\\angle ABE$。",
  steps: [
    { title: "求 ∠BCE", work: ["$\\because$ 四边形 $ABCD$ 是正方形", "$\\therefore\\angle BCD=\\angle ABC=90^\\circ$（正方形的四个角都是直角）", "$\\because\\triangle CDE$ 是等边三角形", "$\\therefore\\angle DCE=60^\\circ$（等边三角形的每个角都是 $60^\\circ$）", "$\\angle BCE=\\angle BCD-\\angle DCE=90^\\circ-60^\\circ=30^\\circ$（题图里 $CE$ 在 $\\angle BCD$ 的内部）"], why: "$\\angle BCE$ 是 $\\triangle BCE$ 的一个角，求出它，才能求这个三角形里的 $\\angle CBE$。" },
    { title: "求 ∠CBE", work: ["$\\because BC=CD$（正方形的四条边相等），$CE=CD$（等边三角形的三条边相等）", "$\\therefore BC=CE$（等量代换）", "$\\therefore\\angle CBE=\\angle CEB$（等边对等角）", "$\\therefore\\angle CBE=\\dfrac{180^\\circ-\\angle BCE}{2}=\\dfrac{180^\\circ-30^\\circ}{2}=75^\\circ$（三角形内角和是 $180^\\circ$）"], why: "$BC$ 和 $CE$ 都等于公共边 $CD$，所以 $\\triangle BCE$ 是等腰三角形。" },
    { title: "求 ∠ABE", work: ["$\\angle ABE=\\angle ABC-\\angle CBE=90^\\circ-75^\\circ=15^\\circ$"], why: "$BE$ 把直角 $\\angle ABC$ 分成 $\\angle ABE$ 和 $\\angle CBE$ 两部分。" }],
  crux: 2, end: [3, "$\\angle ABE=\\angle ABC-\\angle CBE=90^\\circ-75^\\circ=15^\\circ$"],
  options: [
    { key: "A", correct: false, reason: "如果 $\\angle ABE=10^\\circ$，那么 $\\angle CBE=80^\\circ$，$\\angle BCE$ 就要等于 $20^\\circ$，与 $30^\\circ$ 不符。" },
    { key: "B", correct: true, reason: "和第 3 步求出的度数相同。" },
    { key: "C", correct: false, reason: "如果 $\\angle ABE=20^\\circ$，那么 $\\angle CBE=70^\\circ$，$\\angle BCE$ 就要等于 $40^\\circ$，与 $30^\\circ$ 不符。" },
    { key: "D", correct: false, reason: "如果 $\\angle ABE=25^\\circ$，那么 $\\angle CBE=65^\\circ$，$\\angle BCE$ 就要等于 $50^\\circ$，与 $30^\\circ$ 不符。" }],
  pitfalls: ["没有发现 $BC=CE$，不知道 $\\triangle BCE$ 是等腰三角形，就求不出 $\\angle CBE$。"],
  summary: "正方形和等边三角形共用一条边时，先找相等的边，得到等腰三角形，再求角。" },
"9": { answer: "D",
  keys: [
    { q: "今年 1 月份的销量为 1000 辆", m: "这是增长的起点，写在式子最前面。", at: [[2, "2 月份的销量是 $1000(1+x)$ 辆"]] },
    { q: "3 月份的销量比 1 月份增加了 2000 辆", m: "“增加了”不是“增加到”，3 月份的销量要用 1 月份的销量再加 $2000$。", at: [[1, "3 月份的销量是 $(1000+2000)$ 辆"]] },
    { q: "每个月销量的平均增长率为 x", m: "每过一个月，就乘一次 $(1+x)$。", at: [[2, "3 月份的销量是 $1000(1+x)(1+x)=1000(1+x)^2$ 辆"]] },
    { goal: true, q: "下列方程正确的是", m: "把 3 月份的销量用两种办法表示出来，再用等号连起来。" }],
  knowledge: [
    { name: "平均增长率公式", content: "起始量是 $a$，每次的平均增长率是 $x$，增长 $n$ 次以后的量是 $a(1+x)^n$。1 月到 3 月增长 2 次，$n=2$。" }],
  idea: "3 月份的销量有两种表示办法：一种用“增加了 2000 辆”，一种用增长率。两种表示相等，就得到方程。",
  steps: [
    { title: "用“增加了”表示 3 月份的销量", work: ["3 月份的销量是 $(1000+2000)$ 辆。"], why: "“比 1 月份增加了 2000 辆”是在 1 月份的 1000 辆上再加 2000 辆。" },
    { title: "用增长率表示 3 月份的销量，列方程", work: ["2 月份的销量是 $1000(1+x)$ 辆。", "3 月份的销量是 $1000(1+x)(1+x)=1000(1+x)^2$ 辆。", "两种表示的是同一个量，所以 $1000(1+x)^2=1000+2000$。"], why: "从 1 月到 3 月过了两个月，要增长两次。" }],
  crux: 1, end: [2, "$1000(1+x)^2=1000+2000$"],
  options: [
    { key: "A", correct: false, reason: "右边的 $2000$ 是增加的量，不是 3 月份的销量，少加了 1 月份的 $1000$。" },
    { key: "B", correct: false, reason: "左边是 2 月份的销量，只增长了一次；右边也少加了 $1000$。" },
    { key: "C", correct: false, reason: "右边对，左边只增长了一次，是 2 月份的销量。" },
    { key: "D", correct: true, reason: "左边增长了两次，右边是 3 月份的销量。" }],
  pitfalls: ["把“增加了 2000 辆”看成“增加到 2000 辆”，误选 A。"],
  summary: "增长率问题先数增长几次，再看清是“增加了”还是“增加到”。" },
"10": { answer: "C",
  keys: [
    { q: "菱形 ABCD 中，∠A = 60°", m: "菱形的边 $AB=AD$，再加上 $60^\\circ$ 的角，$\\triangle ABD$ 就是等边三角形。", at: [[1, "$\\therefore\\triangle ABD$ 是等边三角形"], [2, "$\\because BC=DC$（菱形的四条边相等）"], [2, "$\\therefore\\angle BCD=\\angle A=60^\\circ$"]] },
    { q: "E、F 分别是 AB、AD 的中点", m: "等边三角形里，$DE$、$BF$ 是中线，也是高，还是角平分线。", at: [[1, "$\\because E$、$F$ 分别是 $AB$、$AD$ 的中点"], [4, "$AE=\\dfrac{1}{2}AB$（$E$ 是 $AB$ 的中点）"]] },
    { goal: true, q: "正确的结论有", m: "四个结论逐个判断，最后数正确的有几个。" }],
  knowledge: [
    { name: "等边三角形的判定", content: "有一个角是 $60^\\circ$ 的等腰三角形是等边三角形。菱形里有 $60^\\circ$ 的角时，常连对角线得到等边三角形。" },
    { name: "三线合一", content: "等腰三角形底边上的中线、底边上的高、顶角的平分线是同一条线。等边三角形的每条边都能当底边来用。" },
    { name: "含 $30^\\circ$ 角的直角三角形", content: "直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半。" }],
  idea: "先证明 $\\triangle ABD$ 是等边三角形，得到 $30^\\circ$ 的角。再用这些角逐个判断四个结论。",
  steps: [
    { title: "判断 ①", work: ["$\\because$ 四边形 $ABCD$ 是菱形，$\\therefore AB=AD$（菱形的四条边相等）", "$\\because\\angle A=60^\\circ$", "$\\therefore\\triangle ABD$ 是等边三角形（有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）", "$\\because E$、$F$ 分别是 $AB$、$AD$ 的中点", "$\\therefore DE$ 平分 $\\angle ADB$，$BF$ 平分 $\\angle ABD$（三线合一）", "$\\because\\angle ADB=\\angle ABD=60^\\circ$（等边三角形的每个角都是 $60^\\circ$）", "$\\therefore\\angle BDG=\\angle DBG=\\dfrac{1}{2}\\times60^\\circ=30^\\circ$（角平分线的定义）", "$\\therefore\\angle BGD=180^\\circ-30^\\circ-30^\\circ=120^\\circ$（$\\triangle BDG$ 的内角和是 $180^\\circ$）", "① 正确。"], why: "菱形加上 $60^\\circ$ 的角，就想到等边三角形；又有中点，就想到三线合一。" },
    { title: "判断 ②", work: ["$\\because\\angle BDG=\\angle DBG$，$\\therefore BG=DG$（等角对等边）", "$\\because BC=DC$（菱形的四条边相等），$CG=CG$（公共边）", "$\\therefore\\triangle CBG\\cong\\triangle CDG$（SSS）", "$\\therefore\\angle BCG=\\angle DCG$（全等三角形的对应角相等）", "$\\because$ 四边形 $ABCD$ 是菱形，$\\therefore\\angle BCD=\\angle A=60^\\circ$（菱形的对角相等）", "$\\therefore\\angle BCG=\\dfrac{1}{2}\\angle BCD=\\dfrac{1}{2}\\times60^\\circ=30^\\circ$（$CG$ 平分 $\\angle BCD$）", "$\\because BC=DC$，$\\angle BCD=60^\\circ$，$\\therefore\\triangle BCD$ 是等边三角形（有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）", "$\\therefore\\angle CBD=60^\\circ$（等边三角形的每个角都是 $60^\\circ$）", "$\\angle CBG=\\angle CBD+\\angle DBG=60^\\circ+30^\\circ=90^\\circ$", "在 $\\mathrm{Rt}\\triangle CBG$ 中，$30^\\circ$ 的 $\\angle BCG$ 所对的直角边是 $BG$，斜边是 $CG$", "$\\therefore CG=2BG$（直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半）", "$\\because BG=DG$，$\\therefore BG+DG=2BG=CG$（等量代换）", "② 正确。"], why: "要比较 $BG+DG$ 和 $CG$，先证明 $BG=DG$，问题就变成 $CG$ 是不是 $BG$ 的 2 倍，这要找 $30^\\circ$ 的直角三角形。" },
    { title: "判断 ③", work: ["$\\because F$ 是 $AD$ 的中点，$\\triangle ABD$ 是等边三角形，$\\therefore BF\\perp AD$（三线合一）", "$\\therefore\\triangle BDF$ 是直角三角形，$\\angle BFD=90^\\circ$，斜边是 $BD$。", "$\\because\\angle CBG=90^\\circ$，$\\therefore\\triangle CGB$ 是直角三角形，斜边是 $CG$。", "$\\because\\triangle BCD$ 是等边三角形，$\\therefore BD=BC$（等边三角形的三条边相等）", "$\\because CG>BC$（直角三角形的斜边大于直角边），$\\therefore CG>BD$（等量代换）", "两个直角三角形的斜边不相等，所以 $\\triangle BDF$ 和 $\\triangle CGB$ 不全等，③ 错误。"], why: "两个三角形的角分别相等，还不能说明全等，要再比较一组对应边。直角三角形先比斜边。" },
    { title: "判断 ④", work: ["$AE=\\dfrac{1}{2}AB$（$E$ 是 $AB$ 的中点）", "$\\because\\triangle ABD$ 是等边三角形，$\\therefore DE\\perp AB$（三线合一），$AD=AB$（三条边相等）", "$\\therefore DE=\\sqrt{AD^2-AE^2}$（勾股定理）", "$=\\sqrt{AB^2-\\left(\\dfrac{1}{2}AB\\right)^2}$（代入 $AD=AB$，$AE=\\dfrac{1}{2}AB$）", "$=\\sqrt{\\dfrac{3}{4}AB^2}=\\dfrac{\\sqrt{3}}{2}AB$", "$S_{\\triangle ABD}=\\dfrac{1}{2}AB\\cdot DE=\\dfrac{1}{2}AB\\cdot\\dfrac{\\sqrt{3}}{2}AB=\\dfrac{\\sqrt{3}}{4}AB^2$", "④ 正确。", "正确的结论是 ①②④，一共 3 个。"], why: "求三角形的面积要有底和高。底是 $AB$，高就是第 1 步里的中线 $DE$。" }],
  crux: 1, end: [4, "正确的结论是 ①②④，一共 3 个。"],
  options: [
    { key: "A", correct: false, reason: "①、②、④ 都成立，不止 1 个。" },
    { key: "B", correct: false, reason: "①、②、④ 里漏判了一个。最容易漏的是 ②，要先看出 $\\angle CBG=90^\\circ$。" },
    { key: "C", correct: true, reason: "①、②、④ 正确，③ 错误。" },
    { key: "D", correct: false, reason: "把 ③ 也当成正确的了。$\\triangle BDF$ 和 $\\triangle CGB$ 的角分别相等，但是斜边不相等。" }],
  pitfalls: ["看到 $\\triangle BDF$ 和 $\\triangle CGB$ 都有 $30^\\circ$、$60^\\circ$、$90^\\circ$ 的角，就认为它们全等。三个角分别相等不能判定全等，必须有边相等。"],
  summary: "菱形里有 $60^\\circ$ 的角，就先找等边三角形，再用 $30^\\circ$ 的角和三线合一逐个判断。" },
"11": { answer: "$x(x-2)$",
  keys: [
    { q: "因式分解", m: "要把式子写成几个整式相乘的形式。", at: [[1, "$=x(x-2)$"]] },
    { q: "x² - 2x", m: "两项都含有 $x$，$x$ 就是公因式。", at: [[1, "$x^2-2x=x\\cdot x-x\\cdot2$"]] }],
  knowledge: [
    { name: "提公因式法", content: "$ma+mb=m(a+b)$。多项式的每一项都含有同一个因式时，把这个因式提到括号外面。" }],
  idea: "先找两项共有的因式，再把它提到括号外面。",
  steps: [
    { title: "提出公因式 x", work: ["$x^2-2x=x\\cdot x-x\\cdot2$", "$=x(x-2)$（提出公因式 $x$）"], why: "$x^2$ 是 $x\\cdot x$，$2x$ 是 $x\\cdot2$，两项里都有 $x$。" }],
  end: [1, "$=x(x-2)$"],
  check: "把 $x(x-2)$ 乘开，得 $x^2-2x$，和原式相同。",
  pitfalls: ["写成 $x(x-2x)$。第二项 $2x$ 提出 $x$ 以后只剩 $2$。"],
  summary: "因式分解先看有没有公因式，有就先提出来。" },
"12": { answer: "中心",
  keys: [
    { q: "灯窗下", m: "手影是用灯照出来的，灯可以看成一个点光源。", at: [[1, "手影是灯光照在手上形成的影子"]] },
    { goal: true, q: "填“中心”或“平行”", m: "看光线是从一点散开的，还是互相平行的。" }],
  knowledge: [
    { name: "中心投影和平行投影", content: "从一个点发出的光线形成的投影叫中心投影，例如灯光、烛光下的影子；平行光线形成的投影叫平行投影，例如太阳光下的影子。" }],
  idea: "先看光从哪里来，再判断投影的种类。",
  steps: [
    { title: "看光源", work: ["手影是灯光照在手上形成的影子。", "灯光从一点向四周散开，形成的投影是中心投影。"], why: "两种投影的区别只在光线，所以先找光源。" }],
  pitfalls: ["把灯光和太阳光弄混。太阳离我们很远，太阳光可以看成平行光线，灯光不可以。"],
  summary: "判断投影看光源：灯光、烛光是中心投影，太阳光是平行投影。" },
"13": { answer: "6",
  keys: [
    { q: "内角和等于它的外角和的 2 倍", m: "内角和用边数表示，外角和是固定的 $360^\\circ$，由此可以列方程。", at: [[1, "$180(n-2)=360\\times2$"]] },
    { goal: true, q: "边数", m: "设边数为 $n$，解出 $n$。" }],
  knowledge: [
    { name: "多边形的内角和", content: "$n$ 边形的内角和是 $(n-2)\\times180^\\circ$。" },
    { name: "多边形的外角和", content: "任意多边形的外角和都是 $360^\\circ$，和边数没有关系。" }],
  idea: "设边数为 $n$，用内角和、外角和的公式列方程。",
  steps: [
    { title: "列方程，求边数", work: ["设这个多边形的边数为 $n$。它的内角和是 $180(n-2)$ 度，外角和是 $360$ 度。", "根据题意，得 $180(n-2)=360\\times2$", "两边都除以 $180$，得 $n-2=4$", "移项，得 $n=6$"], why: "题目给的是内角和与外角和的倍数关系，外角和已经知道，只有边数 $n$ 未知。" }],
  end: [1, "$n=6$"],
  check: "六边形的内角和是 $(6-2)\\times180^\\circ=720^\\circ$，$720^\\circ\\div360^\\circ=2$，正好是 2 倍。",
  pitfalls: ["把外角和错记成 $180^\\circ$，列成 $180(n-2)=180\\times2$，得到错误的 $n=4$。"],
  summary: "内角和与外角和的问题，设边数为 $n$，外角和永远用 $360^\\circ$，列方程求 $n$。" },
"14": { answer: "10",
  keys: [
    { q: "x₁，x₂ 是方程 x² - 4x + 3 = 0 的两个实数根", m: "不用解方程，就能得到两根的和与两根的积。", at: [[1, "$\\therefore x_1+x_2=-\\dfrac{-4}{1}=4$"], [1, "$x_1x_2=\\dfrac{3}{1}=3$"]] },
    { goal: true, q: "x₁² + x₂²", m: "把它变成只含“两根的和”与“两根的积”的式子。" }],
  knowledge: [
    { name: "一元二次方程根与系数的关系", content: "方程 $ax^2+bx+c=0$（$a\\neq0$）的两个根是 $x_1$、$x_2$，则 $x_1+x_2=-\\dfrac{b}{a}$，$x_1x_2=\\dfrac{c}{a}$。求含有两个根的式子的值时用。" },
    { name: "完全平方公式的变形", content: "$m^2+n^2=(m+n)^2-2mn$。知道两个数的和与积，求它们的平方和时用。" }],
  idea: "先求两根的和与积，再把 $x_1^2+x_2^2$ 用和与积表示，最后代入。",
  steps: [
    { title: "求两根的和与积", work: ["$\\because$ 方程 $x^2-4x+3=0$ 中，$a=1$，$b=-4$，$c=3$", "$\\therefore x_1+x_2=-\\dfrac{-4}{1}=4$，$x_1x_2=\\dfrac{3}{1}=3$（根与系数的关系）"], why: "要求的式子同时含有两个根，就想到根与系数的关系。" },
    { title: "变形后代入", work: ["$x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$（完全平方公式的变形）", "把 $x_1+x_2=4$，$x_1x_2=3$ 代入，得 $x_1^2+x_2^2=4^2-2\\times3$", "$=16-6=10$"], why: "$(x_1+x_2)^2$ 乘开后比 $x_1^2+x_2^2$ 多一个 $2x_1x_2$，所以要减去 $2x_1x_2$。" }],
  crux: 2, end: [2, "$=16-6=10$"],
  check: "把方程因式分解，得 $(x-1)(x-3)=0$，两个根是 $1$ 和 $3$，$1^2+3^2=10$。",
  pitfalls: ["直接写 $x_1^2+x_2^2=(x_1+x_2)^2=16$，漏减了 $2x_1x_2$。"],
  summary: "求两根的平方和，用“和的平方减去积的 2 倍”。" },
"15": { answer: "32",
  keys: [
    { q: "装有 8 个黄球和若干个白球", m: "设白球有 $x$ 个，总数就是 $(8+x)$ 个。", at: [[1, "口袋里一共有 $(8+x)$ 个球"]] },
    { q: "摸到黄球的频率稳定在 0.2 附近", m: "试验次数很多时，频率可以当作概率，所以摸到黄球的概率约是 $0.2$。", at: [[1, "$\\dfrac{8}{8+x}=0.2$"]] },
    { goal: true, q: "口袋中白球大约有", m: "求的是白球的个数，不是球的总数。" }],
  knowledge: [
    { name: "用频率估计概率", content: "大量重复试验时，事件发生的频率稳定在某个数附近，这个数就可以当作事件的概率。" },
    { name: "概率公式", content: "摸到黄球的概率 $=\\dfrac{\\text{黄球的个数}}{\\text{球的总个数}}$，每个球被摸到的可能性相同时用。" }],
  idea: "用频率 $0.2$ 当作摸到黄球的概率，再用概率公式列方程。",
  steps: [
    { title: "设未知数，列方程求解", work: ["设白球有 $x$ 个，则口袋里一共有 $(8+x)$ 个球。", "根据题意，得 $\\dfrac{8}{8+x}=0.2$", "两边都乘 $8+x$，得 $8=0.2(8+x)$", "两边都除以 $0.2$，得 $40=8+x$", "移项，得 $x=32$", "经检验，$x=32$ 时分母 $8+x=40\\neq0$，$x=32$ 是方程的解。"], why: "“稳定在 $0.2$ 附近”就是告诉我们摸到黄球的概率。" }],
  end: [1, "$x=32$"],
  check: "一共 $32+8=40$ 个球，黄球占 $8\\div40=0.2$，符合题意。",
  pitfalls: ["用 $8\\div0.2=40$ 算出总数就直接填 $40$，忘了减去 $8$ 个黄球。"],
  summary: "频率估计概率的题，用“黄球个数 ÷ 总个数 = 频率”列方程，最后看清问的是哪种球。" },
"16": { answer: "$\\dfrac{5}{3}$",
  keys: [
    { q: "将矩形纸片 ABCD 对折，使 AD 与 BC 重合，折痕为 GM", m: "$G$ 是 $AB$ 的中点，折痕 $GM$ 垂直于 $AB$。", at: [[1, "$\\therefore AG=BG$，$GM\\perp AB$"]] },
    { q: "使点 A、点 B 的对应点都落在折痕 GM 上", m: "折痕 $GE$、$GF$ 把两个直角平分，得到 $45^\\circ$ 的角。", at: [[1, "$\\therefore\\angle AGE=\\dfrac{1}{2}\\angle AGM=45^\\circ$"], [1, "$\\angle BGF=\\dfrac{1}{2}\\angle BGM=45^\\circ$"]] },
    { q: "沿 CH 折叠，点 B 的对应点为点 E", m: "折叠前后的线段相等，$CB$ 折到了 $CE$ 的位置，所以 $CE=CB$。", at: [[3, "$\\therefore CE=CB=x$"]] },
    { q: "将纸片沿 CI 折叠，点 D 的对应点 D₁ 落在 CE 上", m: "$CD_1=CD$，$ID_1=ID$，$\\angle CD_1I=\\angle D=90^\\circ$。", at: [[4, "$\\therefore CD_1=CD=4$，$\\angle CD_1I=\\angle D=90^\\circ$"], [5, "$ID_1=ID=3-y$"]] },
    { q: "AB = 4", m: "由它求出 $AG$、$EF$ 和 $CD$。", at: [[1, "$\\because AB=4$"], [2, "$\\therefore EF=AB=4$"], [4, "$CD=AB=4$"]] },
    { goal: true, q: "EI 的长", m: "把 $EI$ 放进直角三角形 $ED_1I$，用勾股定理列方程。" }],
  knowledge: [
    { name: "折叠的性质", content: "折叠前后能重合的线段相等，能重合的角相等。做折叠题，先把这些相等的线段和角都写出来。" },
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。折叠题里常设一条边为未知数，用它列方程。" }],
  idea: "先由 $45^\\circ$ 的角求出 $AE$、$BF$，再在 $\\mathrm{Rt}\\triangle EFC$ 里求出 $BC$，最后在 $\\mathrm{Rt}\\triangle ED_1I$ 里求 $EI$。",
  steps: [
    { title: "求 AE 和 BF", work: ["$\\because$ 对折后 $AD$ 与 $BC$ 重合，折痕为 $GM$", "$\\therefore AG=BG$，$GM\\perp AB$（折叠的性质）", "$\\because AB=4$，$\\therefore AG=BG=\\dfrac{1}{2}\\times4=2$", "$\\because GM\\perp AB$，$\\therefore\\angle AGM=\\angle BGM=90^\\circ$（垂直的定义）", "$\\because$ 沿 $GE$、$GF$ 折叠后，点 $A$、点 $B$ 的对应点都落在 $GM$ 上", "$\\therefore\\angle AGE=\\dfrac{1}{2}\\angle AGM=45^\\circ$，$\\angle BGF=\\dfrac{1}{2}\\angle BGM=45^\\circ$（折叠的性质）", "$\\because\\angle A=\\angle B=90^\\circ$（矩形的四个角都是直角）", "$\\therefore\\angle AEG=90^\\circ-45^\\circ=45^\\circ$，$\\angle BFG=90^\\circ-45^\\circ=45^\\circ$（直角三角形的两个锐角互余）", "$\\therefore AE=AG=2$，$BF=BG=2$（等角对等边）"], why: "点 $A$ 折到 $GM$ 上，说明折痕 $GE$ 平分 $\\angle AGM$，马上得到 $45^\\circ$ 的角。" },
    { title: "求 EF", work: ["$\\because AE\\parallel BF$（矩形的对边平行），$AE=BF=2$", "$\\therefore$ 四边形 $ABFE$ 是平行四边形（一组对边平行且相等的四边形是平行四边形）", "$\\because\\angle B=90^\\circ$，$\\therefore$ 四边形 $ABFE$ 是矩形（有一个角是直角的平行四边形是矩形）", "$\\therefore EF=AB=4$，$\\angle EFB=90^\\circ$（矩形的对边相等，四个角都是直角）", "$\\therefore\\angle EFC=180^\\circ-90^\\circ=90^\\circ$（平角的定义）"], why: "要用折叠得到的 $CE=CB$ 求 $BC$，就要找一个含有 $CE$ 的直角三角形，它就是 $\\triangle EFC$。" },
    { title: "求 BC", work: ["设 $BC=x$，则 $CF=BC-BF=x-2$。", "$\\because$ 沿 $CH$ 折叠后，点 $B$ 的对应点为点 $E$", "$\\therefore CE=CB=x$（折叠的性质）", "在 $\\mathrm{Rt}\\triangle EFC$ 中，$EF^2+CF^2=CE^2$（勾股定理）", "代入 $EF=4$，$CF=x-2$，$CE=x$，得 $4^2+(x-2)^2=x^2$", "去括号，得 $16+x^2-4x+4=x^2$", "移项，得 $16+4=x^2-x^2+4x$", "合并，得 $20=4x$", "系数化为 1，得 $x=5$，所以 $BC=CE=5$。"], why: "$\\mathrm{Rt}\\triangle EFC$ 的三条边都能用 $x$ 或已知数表示，用勾股定理就能列方程。" },
    { title: "求 ED 和 ED₁", work: ["$\\because AD=BC=5$，$CD=AB=4$（矩形的对边相等）", "$\\therefore ED=AD-AE=5-2=3$（线段的和差）", "$\\because$ 沿 $CI$ 折叠后，点 $D$ 的对应点 $D_1$ 落在 $CE$ 上", "$\\therefore CD_1=CD=4$，$\\angle CD_1I=\\angle D=90^\\circ$（折叠的性质）", "$\\therefore ED_1=CE-CD_1=5-4=1$（线段的和差）", "$\\therefore\\angle ED_1I=180^\\circ-90^\\circ=90^\\circ$（平角的定义）"], why: "$EI$ 在 $\\triangle ED_1I$ 里，先把这个三角形的直角和已知边找出来。" },
    { title: "求 EI", work: ["设 $EI=y$，则 $ID=ED-EI=3-y$。", "$ID_1=ID=3-y$（折叠的性质）", "在 $\\mathrm{Rt}\\triangle ED_1I$ 中，$ED_1^2+ID_1^2=EI^2$（勾股定理）", "代入 $ED_1=1$，$ID_1=3-y$，$EI=y$，得 $1^2+(3-y)^2=y^2$", "去括号，得 $1+9-6y+y^2=y^2$", "移项，得 $1+9=y^2-y^2+6y$", "合并，得 $10=6y$", "系数化为 1，得 $y=\\dfrac{5}{3}$，所以 $EI=\\dfrac{5}{3}$。"], why: "$EI$ 和 $ID_1$ 都含有 $y$，$ED_1$ 已经求出，再用一次勾股定理列方程。" }],
  crux: 3, end: [5, "$EI=\\dfrac{5}{3}$"],
  check: "$EI=\\dfrac{5}{3}$ 时，$ID_1=3-\\dfrac{5}{3}=\\dfrac{4}{3}$。$1^2+\\left(\\dfrac{4}{3}\\right)^2=\\dfrac{25}{9}$，$\\left(\\dfrac{5}{3}\\right)^2=\\dfrac{25}{9}$，两边相等。",
  pitfalls: ["把 $BC$ 当成已知数，或者从图上量。题目只给了 $AB=4$，$BC$ 要用 $CE=CB$ 列方程求。", "以为 $\\angle EID_1=90^\\circ$。直角是由 $\\angle D$ 折过来的，直角顶点是 $D_1$，斜边是 $EI$。"],
  summary: "折叠求线段：先写出折叠后相等的边和角，再把未知边放进直角三角形，用勾股定理列方程。" },
"17": { answer: "$3(x+y)(x-y)$",
  keys: [
    { q: "因式分解", m: "要分解到每个因式都不能再分为止。", at: [[2, "$=3(x+y)(x-y)$"]] },
    { q: "3x² - 3y²", m: "$3x^2$ 和 $3y^2$ 都含有因数 $3$，先提出 $3$，剩下的正好是平方差。", at: [[1, "$3x^2-3y^2=3(x^2-y^2)$"]] }],
  knowledge: [
    { name: "提公因式法", content: "$ma-mb=m(a-b)$。各项有相同的因式时，先提出来。" },
    { name: "平方差公式", content: "$a^2-b^2=(a+b)(a-b)$。两项都是平方，中间是减号时用。" }],
  idea: "先提公因式，再看括号里能不能用公式。",
  steps: [
    { title: "提出公因式 3", work: ["$3x^2-3y^2=3(x^2-y^2)$（提出公因式 $3$）"], why: "$3x^2$ 和 $3y^2$ 都含有因数 $3$，先提出来，括号里的式子才看得清。" },
    { title: "用平方差公式继续分解", work: ["$=3(x+y)(x-y)$（平方差公式）"], why: "括号里是 $x^2-y^2$，两个平方相减，还能继续分解。" }],
  crux: 2, end: [2, "$=3(x+y)(x-y)$"],
  check: "取 $x=2$，$y=1$：原式 $=3\\times4-3\\times1=9$，结果 $=3\\times(2+1)\\times(2-1)=9$，两边相等。",
  pitfalls: ["写到 $3(x^2-y^2)$ 就停下。括号里还能用平方差公式，没有分解完要扣分。"],
  summary: "因式分解先提公因式，再用公式，最后检查每个因式还能不能再分。" },
"18": { answer: "$x_1=1$，$x_2=-6$",
  keys: [
    { q: "x² + 5x - 6 = 0", m: "右边已经是 $0$，左边可以分解成两个一次式相乘。", at: [[1, "$(x+6)(x-1)=0$"]] },
    { goal: true, q: "解方程", m: "一元二次方程要写出两个根。" }],
  knowledge: [
    { name: "因式分解法解一元二次方程", content: "把方程化成 $(x-p)(x-q)=0$ 的形式，则 $x-p=0$ 或 $x-q=0$。右边是 $0$，左边能分解因式时用。" }],
  idea: "把左边分解成两个一次式相乘，再让每个一次式分别等于 $0$。",
  steps: [
    { title: "把左边分解因式", work: ["因为 $6\\times(-1)=-6$，$6+(-1)=5$，", "所以原方程化为 $(x+6)(x-1)=0$"], why: "要找两个数，乘积等于常数项 $-6$，和等于一次项系数 $5$，这两个数是 $6$ 和 $-1$。" },
    { title: "求出两个根", work: ["$x-1=0$ 或 $x+6=0$（两个数的乘积是 $0$，至少有一个数是 $0$）", "$x_1=1$，$x_2=-6$"], why: "变成两个一元一次方程，分别求解。" }],
  crux: 1, end: [2, "$x_1=1$，$x_2=-6$"],
  check: "把 $x=-6$ 代入左边，得 $36-30-6=0$；把 $x=1$ 代入左边，得 $1+5-6=0$。两个根都对。",
  pitfalls: ["由 $x+6=0$ 写成 $x=6$，忘了变号。"],
  summary: "右边是 $0$ 的一元二次方程，先试因式分解；分解不出来，再用公式法。" },
"19": { answer: "化简得 $\\dfrac{a}{a+1}$；当 $a=3$ 时，原式 $=\\dfrac{3}{4}$",
  keys: [
    { q: "a²/(a² + 2a + 1)", m: "分母 $a^2+2a+1$ 是完全平方式，可以写成 $(a+1)^2$。", at: [[1, "$=\\dfrac{a^2}{(a+1)^2}\\div\\dfrac{a}{a+1}$"]] },
    { q: "÷ a/(a + 1)", m: "除以一个分式，等于乘它的倒数。", at: [[1, "$=\\dfrac{a^2}{(a+1)^2}\\times\\dfrac{a+1}{a}$"]] },
    { q: "a = 3", m: "化简完再代入。", at: [[2, "当 $a=3$ 时"]] },
    { goal: true, q: "先化简，再求值", m: "先写出最简分式，再代入求值，两部分都要写。" }],
  knowledge: [
    { name: "分式的除法", content: "$\\dfrac{A}{B}\\div\\dfrac{C}{D}=\\dfrac{A}{B}\\times\\dfrac{D}{C}$：除以一个分式，等于乘它的倒数。" },
    { name: "完全平方公式", content: "$a^2+2ab+b^2=(a+b)^2$。分母是三项式时，先看能不能写成平方。" }],
  idea: "先把分母分解因式，把除法变成乘法，约分以后再代入 $a=3$。",
  steps: [
    { title: "化简", work: ["原式 $=\\dfrac{a^2}{(a+1)^2}\\div\\dfrac{a}{a+1}$（完全平方公式）", "$=\\dfrac{a^2}{(a+1)^2}\\times\\dfrac{a+1}{a}$（除以一个分式，等于乘它的倒数）", "$=\\dfrac{a}{a+1}$（约去公因式 $a$ 和 $a+1$）"], why: "分母分解成 $(a+1)^2$ 以后，才能看出它和另一个分式里的 $a+1$ 可以约分。" },
    { title: "代入求值", work: ["当 $a=3$ 时，原式 $=\\dfrac{3}{3+1}=\\dfrac{3}{4}$"], why: "化简后只需要代入一次，计算简单。" }],
  crux: 1, end: [2, "$=\\dfrac{3}{3+1}=\\dfrac{3}{4}$"],
  check: "把 $a=3$ 直接代入原来的式子：$\\dfrac{9}{16}\\div\\dfrac{3}{4}=\\dfrac{3}{4}$，结果相同。",
  pitfalls: ["除法变乘法时，只改了符号，忘了把 $\\dfrac{a}{a+1}$ 倒过来。"],
  summary: "分式化简求值：先分解因式，除法变乘法，约分，最后代入。" },
"20": { answer: "证明见步骤。结论：$DE=BF$",
  keys: [
    { q: "BD 是 □ABCD 的对角线", m: "平行四边形的对边 $AD$、$BC$ 平行且相等，能得到一组相等的边和一组相等的角。", at: [[1, "$\\therefore AD=BC$，$AD\\parallel BC$"]] },
    { q: "AE ⊥ BD 于点 E，CF ⊥ BD 于点 F", m: "两个垂直给出两个 $90^\\circ$ 的角。", at: [[2, "$\\because AE\\perp BD$，$CF\\perp BD$"]] },
    { goal: true, q: "求证：DE = BF", m: "$DE$ 在 $\\triangle ADE$ 里，$BF$ 在 $\\triangle CBF$ 里，证明这两个三角形全等。" }],
  knowledge: [
    { name: "平行四边形的性质", content: "平行四边形的对边平行且相等。" },
    { name: "全等三角形的判定（AAS）", content: "两个角和其中一个角的对边分别相等的两个三角形全等。证明两条线段相等，常先证明它们所在的三角形全等。" }],
  idea: "$DE$、$BF$ 分别在 $\\triangle ADE$ 和 $\\triangle CBF$ 里。找齐两组角和一组边，证明这两个三角形全等。",
  steps: [
    { title: "找一组相等的边和一组相等的角", work: ["$\\because$ 四边形 $ABCD$ 是平行四边形", "$\\therefore AD=BC$，$AD\\parallel BC$（平行四边形的对边平行且相等）", "$\\therefore\\angle ADE=\\angle CBF$（两直线平行，内错角相等；$AD$、$BC$ 被直线 $BD$ 所截）"], why: "$AD$ 和 $BC$ 正好是两个三角形的斜边，又是平行四边形的对边。" },
    { title: "由垂直得到相等的直角", work: ["$\\because AE\\perp BD$，$CF\\perp BD$", "$\\therefore\\angle AED=\\angle CFB=90^\\circ$（垂直的定义）"], why: "还差一组角，题目给的两个垂直正好用上。" },
    { title: "证明全等，得到结论", work: ["在 $\\triangle ADE$ 和 $\\triangle CBF$ 中，", "$\\angle AED=\\angle CFB$，$\\angle ADE=\\angle CBF$，$AD=CB$", "$\\therefore\\triangle ADE\\cong\\triangle CBF$（AAS）", "$\\therefore DE=BF$（全等三角形的对应边相等）"], why: "两组角和一组边已经找齐，符合 AAS。" }],
  crux: 1, end: [3, "$\\therefore DE=BF$"],
  pitfalls: ["写全等时字母顺序不对应，例如写成 $\\triangle ADE\\cong\\triangle BCF$。$A$ 对应 $C$，$D$ 对应 $B$，$E$ 对应 $F$。"],
  summary: "在平行四边形里证明线段相等，先找它们所在的两个三角形，再用对边平行且相等证明全等。" },
"21": { answer: "（1）$\\dfrac{1}{3}$；（2）$\\dfrac{1}{9}$",
  keys: [
    { q: "现有三场网络直播", m: "每个人都有 $A$、$B$、$C$ 三种选择。", at: [[1, "一共有 $A$、$B$、$C$ 这 3 种"], [2, "$3\\times3=9$"]] },
    { q: "随机选择", m: "每种选择的可能性相同，可以用概率公式。", at: [[1, "等可能的结果"], [2, "等可能的结果"]] },
    { q: "同时选择计算机视觉 B", m: "两个人都要选 $B$，表里只有 $(B,B)$ 符合。", at: [[2, "两人都选 $B$ 的结果只有 $(B,B)$ 这 1 种"]] },
    { goal: true, q: "请用列表或画树状图的方法", m: "解答时必须把表或树状图画出来，不能只写结果。" }],
  knowledge: [
    { name: "概率公式", content: "一共有 $n$ 种等可能的结果，其中事件 $M$ 包含 $m$ 种，那么 $P(M)=\\dfrac{m}{n}$。" },
    { name: "列表法", content: "一件事分两步完成（或由两个人各选一次）时，一个人的选择写在行，另一个人的选择写在列，就能不重复、不遗漏地列出全部结果。" }],
  idea: "第 (1) 问只有一个人选，直接用概率公式。第 (2) 问有两个人选，先列表写出全部结果，再数符合要求的结果。",
  steps: [
    { title: "第 (1) 问：欢欢一个人选", work: ["欢欢的选择一共有 $A$、$B$、$C$ 这 3 种等可能的结果，选 $A$ 的结果有 1 种。", "$P(\\text{选择 }A)=\\dfrac{1}{3}$（概率公式）"], why: "只选一次，不用列表。" },
    { title: "第 (2) 问：列表，再求概率", work: ["按图解的样子列表：每一行是欢欢的选择，每一列是乐乐的选择。", "一共有 $3\\times3=9$ 种等可能的结果。", "两人都选 $B$ 的结果只有 $(B,B)$ 这 1 种（表中红色的格子）。", "$P(\\text{两人都选择 }B)=\\dfrac{1}{9}$（概率公式）"], why: "两个人各选一次，结果是成对出现的，列表能把它们全部写出来。" }],
  crux: 2, end: [2, "$P(\\text{两人都选择 }B)=\\dfrac{1}{9}$"],
  figures: [{ svg: "<svg viewBox=\"0 0 400 216\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"200\" y=\"108\" width=\"90\" height=\"47\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><line x1=\"20\" y1=\"14\" x2=\"20\" y2=\"202\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"20\" y1=\"14\" x2=\"380\" y2=\"14\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"110\" y1=\"14\" x2=\"110\" y2=\"202\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"20\" y1=\"61\" x2=\"380\" y2=\"61\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"200\" y1=\"14\" x2=\"200\" y2=\"202\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"20\" y1=\"108\" x2=\"380\" y2=\"108\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"290\" y1=\"14\" x2=\"290\" y2=\"202\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"20\" y1=\"155\" x2=\"380\" y2=\"155\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"380\" y1=\"14\" x2=\"380\" y2=\"202\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"20\" y1=\"202\" x2=\"380\" y2=\"202\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"20\" y1=\"14\" x2=\"110\" y2=\"61\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"84\" y=\"32\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">乐乐</text><text x=\"45\" y=\"53\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">欢欢</text><text x=\"155.0\" y=\"43.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"65.0\" y=\"90.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"155.0\" y=\"90.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">(A, A)</text><text x=\"245.0\" y=\"90.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">(A, B)</text><text x=\"335.0\" y=\"90.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">(A, C)</text><text x=\"245.0\" y=\"43.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"65.0\" y=\"137.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"155.0\" y=\"137.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">(B, A)</text><text x=\"245.0\" y=\"137.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">(B, B)</text><text x=\"335.0\" y=\"137.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">(B, C)</text><text x=\"335.0\" y=\"43.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"65.0\" y=\"184.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"155.0\" y=\"184.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">(C, A)</text><text x=\"245.0\" y=\"184.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">(C, B)</text><text x=\"335.0\" y=\"184.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">(C, C)</text></svg>", caption: "第 (2) 问的表格：括号里前一个字母是欢欢的选择，后一个字母是乐乐的选择", legend: [{ color: "#e11d48", style: "fill", label: "两人都选 $B$，只有这 1 种" }] }],
  pitfalls: ["以为两个人不能选同一场，漏掉 $(A,A)$、$(B,B)$、$(C,C)$，只数出 6 种结果。两个人是各自选的，可以相同。"],
  summary: "两个人各选一次的概率题：列表写出全部结果，数出符合要求的结果，再相除。" },
"22": { answer: "证明见步骤。结论：四边形 $ABCD$ 是矩形",
  keys: [
    { q: "在 □ABCD 中", m: "对边 $AB$、$DC$ 平行且相等。", at: [[1, "$\\therefore AB=DC$（平行四边形的对边相等）"], [2, "$\\therefore AB\\parallel DC$（平行四边形的对边平行）"]] },
    { q: "M 是 AD 边的中点", m: "得到 $AM=DM$。", at: [[1, "$\\because M$ 是 $AD$ 的中点，$\\therefore AM=DM$"]] },
    { q: "MB = MC", m: "这是 $\\triangle ABM$ 和 $\\triangle DCM$ 的第三组相等的边。", at: [[1, "$AB=DC$，$AM=DM$，$MB=MC$"]] },
    { goal: true, q: "求证：四边形 ABCD 是矩形", m: "已经是平行四边形，只要再证明有一个角是直角。" }],
  knowledge: [
    { name: "矩形的判定", content: "有一个角是直角的平行四边形是矩形。已知平行四边形，要证明矩形时用。" },
    { name: "全等三角形的判定（SSS）", content: "三条边分别相等的两个三角形全等。" },
    { name: "平行线的性质", content: "两直线平行，同旁内角互补。" }],
  idea: "先用三组边证明 $\\triangle ABM\\cong\\triangle DCM$，得到 $\\angle A=\\angle D$。再由 $\\angle A$ 与 $\\angle D$ 互补，得到直角。",
  steps: [
    { title: "证明 △ABM ≌ △DCM", work: ["$\\because$ 四边形 $ABCD$ 是平行四边形", "$\\therefore AB=DC$（平行四边形的对边相等）", "$\\because M$ 是 $AD$ 的中点，$\\therefore AM=DM$（线段中点的定义）", "在 $\\triangle ABM$ 和 $\\triangle DCM$ 中，$AB=DC$，$AM=DM$，$MB=MC$", "$\\therefore\\triangle ABM\\cong\\triangle DCM$（SSS）", "$\\therefore\\angle A=\\angle D$（全等三角形的对应角相等）"], why: "题目给的都是边相等，想到用三组边证明全等。" },
    { title: "证明 ∠A 是直角", work: ["$\\because$ 四边形 $ABCD$ 是平行四边形", "$\\therefore AB\\parallel DC$（平行四边形的对边平行）", "$\\therefore\\angle A+\\angle D=180^\\circ$（两直线平行，同旁内角互补）", "$\\because\\angle A=\\angle D$，$\\therefore\\angle A=90^\\circ$（等量代换，$2\\angle A=180^\\circ$）"], why: "$\\angle A$ 和 $\\angle D$ 既相等又互补，每个角只能是 $90^\\circ$。" },
    { title: "得出结论", work: ["$\\because$ 四边形 $ABCD$ 是平行四边形，$\\angle A=90^\\circ$", "$\\therefore$ 四边形 $ABCD$ 是矩形（有一个角是直角的平行四边形是矩形）"], why: "已经有平行四边形，再加一个直角就够了。" }],
  crux: 2, end: [3, "$\\therefore$ 四边形 $ABCD$ 是矩形"],
  pitfalls: ["证出 $\\angle A=\\angle D$ 就直接写“是矩形”。还要用 $\\angle A+\\angle D=180^\\circ$ 求出 $90^\\circ$。", "看图里的角像直角，就把 $\\angle A=90^\\circ$ 当已知条件用。"],
  summary: "已知平行四边形要证明矩形，再证明一个角是直角，或者证明对角线相等。" },
"23": { answer: "（1）$28-x$；$200+20x$；（2）每顶头盔应降价 $8$ 元",
  keys: [
    { q: "进价为每顶 50 元，售价为每顶 78 元", m: "每顶的利润等于售价减去进价，降价后售价变成 $(78-x)$ 元。", at: [[1, "$78-x-50=28-x$"]] },
    { q: "平均每周可售出 200 顶", m: "这是不降价时的销售量，降价后在 $200$ 顶上增加。", at: [[1, "$200+20x$"]] },
    { q: "每降价 2 元，平均每周可多售出 40 顶", m: "每降价 1 元，多售出 $40\\div2=20$ 顶。", at: [[1, "$40\\div2=20$"]] },
    { q: "每顶售价高于 68 元", m: "解出两个 $x$ 以后，要用这句话舍去不合适的一个。", at: [[3, "$\\therefore78-x>68$"]] },
    { q: "平均每周获得 7200 元的销售利润", m: "每顶的利润乘销售量等于 $7200$，由此列方程。", at: [[2, "$(28-x)(200+20x)=7200$"]] },
    { goal: true, q: "每顶头盔应降价多少元", m: "求 $x$ 的值。" }],
  knowledge: [
    { name: "销售利润公式", content: "每件利润 $=$ 售价 $-$ 进价；总利润 $=$ 每件利润 $\\times$ 销售量。" },
    { name: "一元二次方程的实际应用", content: "解出两个根以后，要看每个根是否符合题目的实际要求，不符合的舍去。" }],
  idea: "先用 $x$ 表示降价后每顶的利润和销售量，再用总利润列方程，最后用“售价高于 68 元”选出合适的根。",
  steps: [
    { title: "第 (1) 问：表示利润和销售量", work: ["降价 $x$ 元后，每顶的售价是 $(78-x)$ 元。", "每顶的利润是 $78-x-50=28-x$（元）。", "每降价 1 元，多售出 $40\\div2=20$（顶）；降价 $x$ 元，多售出 $20x$ 顶。", "销售量是 $200+20x$（顶）。"], why: "题目给的是“每降价 2 元多售出 40 顶”，先换算成每降价 1 元的情况，再乘 $x$。" },
    { title: "第 (2) 问：列方程，解方程", work: ["根据“每顶的利润 $\\times$ 销售量 $=$ 总利润”，得 $(28-x)(200+20x)=7200$", "两边都除以 $20$，得 $(28-x)(10+x)=360$", "去括号，得 $280+28x-10x-x^2=360$", "把左边的项都移到右边，得 $0=x^2-28x+10x+360-280$", "合并，得 $x^2-18x+80=0$", "分解因式，得 $(x-8)(x-10)=0$", "$x_1=8$，$x_2=10$"], why: "知道总利润是 7200 元，而每顶的利润和销售量都已经用 $x$ 表示出来了。" },
    { title: "用售价的要求选根", work: ["$\\because$ 每顶售价高于 68 元，$\\therefore78-x>68$（降价后的售价是 $(78-x)$ 元）", "移项，得 $78-68>x$，也就是 $x<10$", "$x=10$ 不满足 $x<10$，舍去；$x=8$ 满足 $x<10$。", "答：每顶头盔应降价 $8$ 元。"], why: "“高于 68 元”不包括 68 元，降价 10 元时售价正好是 68 元，所以要舍去。" }],
  crux: 2, end: [3, "答：每顶头盔应降价 $8$ 元。"],
  check: "降价 8 元时，售价是 $78-8=70$ 元，高于 68 元；每顶利润 $70-50=20$ 元，销售量 $200+20\\times8=360$ 顶，总利润 $20\\times360=7200$ 元。",
  pitfalls: ["把销售量写成 $200+40x$。$40$ 顶是降价 2 元多售出的，降价 1 元只多售出 20 顶。", "两个根都写进答案，忘了题目要求售价高于 68 元。"],
  summary: "降价问题：用 $x$ 表示每件利润和销售量，相乘等于总利润，解出根后按题目的限制取舍。" },
"24": { answer: "（1）$(a-4)(a-6)$；（2）当 $a=-2$ 时，$N$ 有最小值 $-2026$，没有最大值；（3）$\\triangle ABC$ 的周长为 $12$",
  keys: [
    { q: "先加上然后再减去一次项系数一半的平方", m: "这是配方的做法，三个小题都用它。", at: [[1, "一次项系数 $-10$ 的一半是 $-5$，$(-5)^2=25$"], [2, "一次项系数 $4$ 的一半是 $2$，$2^2=4$"], [3, "$50=9+16+25$"]] },
    { q: "其中 a 为任意实数", m: "$a$ 可以取 $-2$，所以平方式能够等于 $0$，最小值取得到。", at: [[2, "当 $a=-2$ 时"]] },
    { q: "a² + b² + c² + 50 = 6a + 8b + 10c", m: "全部移到左边以后，正好能配成三个平方式，它们的和是 $0$。", at: [[3, "$a^2+b^2+c^2+50-6a-8b-10c=0$"]] },
    { goal: true, q: "求 △ABC 的周长", m: "先求出三条边 $a$、$b$、$c$，再相加。" }],
  knowledge: [
    { name: "配方法", content: "$x^2+px=\\left(x+\\dfrac{p}{2}\\right)^2-\\left(\\dfrac{p}{2}\\right)^2$。二次项系数是 1 时，先加上再减去一次项系数一半的平方。" },
    { name: "平方数的非负性", content: "任何实数的平方都大于或等于 $0$。求最值时，让平方式等于 $0$；几个平方数的和是 $0$ 时，每个平方数都是 $0$。" }],
  idea: "三个小题都先配方。第 (1) 问配方后用平方差公式，第 (2) 问看平方式最小是多少，第 (3) 问让三个平方式都等于 $0$。",
  steps: [
    { title: "第 (1) 问：配方后用平方差公式", work: ["一次项系数 $-10$ 的一半是 $-5$，$(-5)^2=25$。", "$a^2-10a+24=a^2-10a+25-25+24$（先加 $25$ 再减 $25$）", "$=(a-5)^2-1$（完全平方公式）", "$=(a-5-1)(a-5+1)$（平方差公式，$1=1^2$）", "$=(a-6)(a-4)$"], why: "材料里的例 1 就是这样做的，照着例 1 的顺序写。" },
    { title: "第 (2) 问：配方求最值", work: ["一次项系数 $4$ 的一半是 $2$，$2^2=4$。", "$N=a^2+4a-2022=a^2+4a+4-4-2022$（先加 $4$ 再减 $4$）", "$=(a+2)^2-2026$（完全平方公式）", "$\\because(a+2)^2\\ge0$（平方数是非负数）", "$\\therefore N\\ge-2026$（不等式两边都减去 $2026$）", "当 $a=-2$ 时，$(a+2)^2=0$，$N$ 有最小值 $-2026$。", "$(a+2)^2$ 可以无限增大，所以 $N$ 没有最大值。"], why: "配方以后只有 $(a+2)^2$ 会变化，它最小是 $0$，$N$ 的最小值就看得出来。" },
    { title: "第 (3) 问：配成三个平方式", work: ["移项，得 $a^2+b^2+c^2+50-6a-8b-10c=0$", "$6$、$8$、$10$ 的一半分别是 $3$、$4$、$5$，它们的平方是 $9$、$16$、$25$，正好 $50=9+16+25$。", "分组，得 $(a^2-6a+9)+(b^2-8b+16)+(c^2-10c+25)=0$", "配方，得 $(a-3)^2+(b-4)^2+(c-5)^2=0$（完全平方公式）"], why: "一个等式里有三个未知数，不能直接解，要用“几个平方数的和是 $0$”，所以把右边全部移到左边。" },
    { title: "第 (3) 问：求出三边和周长", work: ["$\\because(a-3)^2\\ge0$，$(b-4)^2\\ge0$，$(c-5)^2\\ge0$（平方数是非负数），它们的和是 $0$", "$\\therefore a-3=0$，$b-4=0$，$c-5=0$（几个非负数的和是 $0$，每个数都是 $0$）", "$\\therefore a=3$，$b=4$，$c=5$（分别移项）", "$\\because3+4>5$（较短的两边之和大于最长的边），$\\therefore$ 这三条线段能组成三角形", "$\\triangle ABC$ 的周长是 $3+4+5=12$。"], why: "三个平方数都不会是负数，加起来等于 $0$，只能每个都是 $0$。" }],
  crux: 3, end: [4, "$3+4+5=12$"],
  check: "把 $a=3$，$b=4$，$c=5$ 代入已知等式：左边 $=9+16+25+50=100$，右边 $=18+32+50=100$，两边相等。",
  pitfalls: ["第 (2) 问只加了 $4$，忘了再减去 $4$，得到错误的最小值 $-2022$。", "第 (2) 问只写出最小值，没写 $a$ 取多少时得到它。"],
  summary: "看到二次式求最值，或者一个等式里有几个未知数的平方，就先配方，再用平方数大于或等于 $0$。" },
"25": { answer: "（1）$t$；$|6-2t|$（$0<t\\le3$ 时是 $6-2t$，$3<t<6$ 时是 $2t-6$）；（2）$t=1$ 或 $t=3$；（3）$M(4,4)$，$ME+NE$ 的最小值为 $4\\sqrt{5}$",
  keys: [
    { q: "(0, 0)、(0, 4)、(6, 0)", m: "$OB=4$，$OD=6$，所以 $A(6,4)$，$AB$ 平行于 $x$ 轴。", at: [[1, "$\\therefore AB=OD=6$，$AD=OB=4$，$A(6,4)$"]] },
    { q: "点 M 从点 A 出发，沿 AB 方向在线段 AB 上匀速运动，速度为每秒 1 个单位长度", m: "$t$ 秒走 $t$ 个单位长度，方向向左。", at: [[1, "$AM=1\\times t=t$"], [2, "点 $M$ 的坐标是 $(6-t,4)$"]] },
    { q: "沿 OD 方向在 x 轴上匀速运动，速度为每秒 2 个单位长度", m: "$ON=2t$。点 $N$ 在 $x$ 轴上，可以走到点 $D$ 的右边。", at: [[1, "$ON=2\\times t=2t$"], [2, "点 $N$ 的坐标是 $(2t,0)$"]] },
    { q: "MN = 5", m: "$MN$ 是直角三角形的斜边，可以用勾股定理列方程。", at: [[3, "$\\because MN=5$，$MH=4$"]] },
    { q: "MN ∥ AD", m: "$AD$ 垂直于 $x$ 轴，所以 $MN$ 也垂直于 $x$ 轴，点 $M$、$N$ 的横坐标相等。", at: [[4, "$\\because MN\\parallel AD$"]] },
    { q: "ME + NE 的最小值", m: "点 $E$ 在 $y$ 轴上动，把点 $N$ 关于 $y$ 轴对称过去，折线就能拉直。", at: [[5, "$\\therefore ME+NE=ME+N'E$"]] }],
  knowledge: [
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。坐标系里求斜着的线段长，先向坐标轴作垂线，再用它。" },
    { name: "轴对称求最短路线", content: "两个点在一条直线的同侧，要在这条直线上找一点，使它到两个点的距离之和最小：作其中一个点关于这条直线的对称点，再连接对称点和另一个点，连线与直线的交点就是所求的点。" },
    { name: "两点之间，线段最短", content: "连接两点的所有线中，线段最短。" }],
  idea: "先用 $t$ 表示点 $M$、$N$ 的坐标。第 (2) 问过点 $M$ 作 $x$ 轴的垂线，用勾股定理列方程。第 (3) 问先由平行求出 $t$，再用对称把 $ME+NE$ 变成一条线段。",
  steps: [
    { title: "第 (1) 问：表示 AM 和 ND", work: ["$\\because$ 四边形 $ABOD$ 是矩形，$OB=4$，$OD=6$", "$\\therefore AB=OD=6$，$AD=OB=4$，$A(6,4)$（矩形的对边相等，四个角都是直角）", "$AM=1\\times t=t$（路程 $=$ 速度 $\\times$ 时间）", "$ON=2\\times t=2t$（路程 $=$ 速度 $\\times$ 时间）", "当 $0<t\\le3$ 时，点 $N$ 在线段 $OD$ 上，$ND=OD-ON=6-2t$。", "当 $3<t<6$ 时，点 $N$ 在点 $D$ 的右边，$ND=ON-OD=2t-6$。", "两种情况合起来写成 $ND=|6-2t|$。"], why: "点 $N$ 走完 $OD$ 要 $6\\div2=3$ 秒，而 $t$ 可以到 6 秒，所以要分点 $N$ 到达 $D$ 前、后两种情况。" },
    { title: "第 (2) 问：作垂线，表示 HN", work: ["$BM=AB-AM=6-t$，所以点 $M$ 的坐标是 $(6-t,4)$。", "$ON=2t$，所以点 $N$ 的坐标是 $(2t,0)$。", "过点 $M$ 作 $MH\\perp x$ 轴，垂足为 $H$（$t=1$、$t=3$ 两张图解里的红色虚线），则 $H(6-t,0)$，$MH=4$（点 $M$ 的纵坐标是 $4$）。", "点 $H$、$N$ 都在 $x$ 轴上，两点的距离等于横坐标之差的绝对值，所以 $HN=|(6-t)-2t|=|6-3t|$。"], why: "$MN$ 是斜着的线段，作垂线以后，$MN$ 就成了 $\\mathrm{Rt}\\triangle MHN$ 的斜边。" },
    { title: "第 (2) 问：用勾股定理求 t", work: ["$\\because MN=5$，$MH=4$，$\\angle MHN=90^\\circ$", "$\\therefore HN=\\sqrt{MN^2-MH^2}=\\sqrt{5^2-4^2}=3$（勾股定理）", "$\\therefore|6-3t|=3$（第 2 步已经得到 $HN=|6-3t|$）", "$6-3t=3$ 或 $6-3t=-3$（绝对值等于 $3$ 的数是 $3$ 和 $-3$）", "由 $6-3t=3$，得 $3t=3$，$t=1$。", "由 $6-3t=-3$，得 $3t=9$，$t=3$。", "$t=1$ 和 $t=3$ 都在 $0<t<6$ 的范围内，所以 $t=1$ 或 $t=3$。"], why: "$H$ 可能在 $N$ 的右边，也可能在 $N$ 的左边，所以有两个答案。" },
    { title: "第 (3) 问：由平行求 M 的坐标", work: ["$\\because$ 四边形 $ABOD$ 是矩形，$\\therefore AD\\perp x$ 轴（矩形的四个角都是直角）", "$\\because MN\\parallel AD$", "$\\therefore MN\\perp x$ 轴（两条平行线中的一条垂直于第三条直线，另一条也垂直于第三条直线）", "$\\therefore$ 点 $M$、$N$ 的横坐标相等，$6-t=2t$（垂直于 $x$ 轴的直线上，各点的横坐标相等）", "移项，得 $6=2t+t$", "合并，得 $6=3t$", "系数化为 1，得 $t=2$", "把 $t=2$ 代入 $M(6-t,4)$ 和 $N(2t,0)$，得 $M(4,4)$，$N(4,0)$。"], why: "点 $M$、$N$ 的坐标都用 $t$ 表示出来了，把平行变成“横坐标相等”，就能列方程。" },
    { title: "第 (3) 问：作对称点，求最小值", work: ["作点 $N(4,0)$ 关于 $y$ 轴的对称点 $N'(-4,0)$，连接 $MN'$（$t=2$ 那张图解里的红色虚线）。", "$\\because y$ 轴是线段 $NN'$ 的垂直平分线，点 $E$ 在 $y$ 轴上", "$\\therefore NE=N'E$（线段垂直平分线上的点到线段两端的距离相等）", "$\\therefore ME+NE=ME+N'E$（等量代换）", "$\\therefore ME+N'E\\ge MN'$（两点之间，线段最短）", "当点 $E$ 在线段 $MN'$ 上时，$ME+NE$ 最小，最小值是 $MN'$ 的长。", "$\\because MN\\perp x$ 轴（第 4 步已证明），$\\therefore\\angle MNN'=90^\\circ$（垂直的定义）", "$MN=4$（点 $M$ 的纵坐标是 $4$），$NN'=ON+ON'=4+4=8$（点 $N$、$N'$ 到原点的距离都是 $4$）", "$\\therefore MN'=\\sqrt{MN^2+NN'^2}=\\sqrt{4^2+8^2}=\\sqrt{80}=4\\sqrt{5}$（在 $\\mathrm{Rt}\\triangle MNN'$ 中用勾股定理）", "所以 $ME+NE$ 的最小值是 $4\\sqrt{5}$。"], why: "点 $M$、$N$ 都在 $y$ 轴的右边，$ME$、$NE$ 连成一条折线。把点 $N$ 换成对称点 $N'$，长度不变，折线就能变成直的。" }],
  crux: 5, end: [5, "$4\\sqrt{5}$"],
  figures: [
    { svg: "<svg viewBox=\"0 0 380 268\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"262,54 262,222 136,222\" fill=\"#2563eb\" fill-opacity=\"0.14\"/><line x1=\"31.0\" y1=\"222\" x2=\"362.8\" y2=\"222\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><polygon points=\"362.8,222 353.8,225.5 353.8,218.5\" fill=\"#1f2937\"/><line x1=\"52\" y1=\"247.2\" x2=\"52\" y2=\"16.2\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><polygon points=\"52,16.2 55.5,25.2 48.5,25.2\" fill=\"#1f2937\"/><line x1=\"52\" y1=\"54\" x2=\"304\" y2=\"54\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"304\" y1=\"54\" x2=\"304\" y2=\"222\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"358.8\" y=\"240\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"39\" y=\"26.2\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"41\" y=\"239\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"39\" y=\"59\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"316\" y=\"54\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><line x1=\"262\" y1=\"54\" x2=\"262\" y2=\"222\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"262\" y1=\"54\" x2=\"136\" y2=\"222\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M262.0 213.0L253.0 213.0L253.0 222.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><circle cx=\"262\" cy=\"54\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"136\" cy=\"222\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"262\" cy=\"222\" r=\"2.8\" fill=\"#e11d48\"/><text x=\"262\" y=\"45\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><text x=\"262\" y=\"241\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><text x=\"136\" y=\"241\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><text x=\"308\" y=\"241\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"272\" y=\"143\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#e11d48\">4</text><text x=\"189.0\" y=\"136\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#2563eb\">5</text><text x=\"199.0\" y=\"241\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\">3</text></svg>", caption: "第 (2) 问，$t=1$：点 $H$ 在点 $N$ 的右边，$HN=3$", legend: [{ color: "#e11d48", style: "dash", label: "新作的垂线 $MH$，长是 $4$" }, { color: "#2563eb", style: "dash", label: "$MN$，长是 $5$" }, { color: "#2563eb", style: "fill", label: "用勾股定理的 $\\mathrm{Rt}\\triangle MHN$" }] },
    { svg: "<svg viewBox=\"0 0 380 268\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"178,54 178,222 304,222\" fill=\"#2563eb\" fill-opacity=\"0.14\"/><line x1=\"31.0\" y1=\"222\" x2=\"362.8\" y2=\"222\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><polygon points=\"362.8,222 353.8,225.5 353.8,218.5\" fill=\"#1f2937\"/><line x1=\"52\" y1=\"247.2\" x2=\"52\" y2=\"16.2\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><polygon points=\"52,16.2 55.5,25.2 48.5,25.2\" fill=\"#1f2937\"/><line x1=\"52\" y1=\"54\" x2=\"304\" y2=\"54\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"304\" y1=\"54\" x2=\"304\" y2=\"222\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"358.8\" y=\"240\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"39\" y=\"26.2\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"41\" y=\"239\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"39\" y=\"59\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"316\" y=\"54\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><line x1=\"178\" y1=\"54\" x2=\"178\" y2=\"222\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"178\" y1=\"54\" x2=\"304\" y2=\"222\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M178.0 213.0L187.0 213.0L187.0 222.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><circle cx=\"178\" cy=\"54\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"304\" cy=\"222\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"178\" cy=\"222\" r=\"2.8\" fill=\"#e11d48\"/><text x=\"178\" y=\"45\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><text x=\"178\" y=\"241\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><text x=\"310\" y=\"241\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N(D)</text><text x=\"168\" y=\"143\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#e11d48\">4</text><text x=\"253.0\" y=\"136\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#2563eb\">5</text><text x=\"241.0\" y=\"241\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\">3</text></svg>", caption: "第 (2) 问，$t=3$：点 $H$ 在点 $N$ 的左边，$HN=3$，点 $N$ 正好和点 $D$ 重合", legend: [{ color: "#e11d48", style: "dash", label: "新作的垂线 $MH$，长是 $4$" }, { color: "#2563eb", style: "dash", label: "$MN$，长是 $5$" }, { color: "#2563eb", style: "fill", label: "用勾股定理的 $\\mathrm{Rt}\\triangle MHN$" }] },
    { svg: "<svg viewBox=\"0 0 440 236\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"322,58 322,190 58,190\" fill=\"#2563eb\" fill-opacity=\"0.14\"/><line x1=\"18.4\" y1=\"190\" x2=\"424.3\" y2=\"190\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><polygon points=\"424.3,190 415.3,193.5 415.3,186.5\" fill=\"#1f2937\"/><line x1=\"190\" y1=\"209.8\" x2=\"190\" y2=\"21.7\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><polygon points=\"190,21.7 193.5,30.7 186.5,30.7\" fill=\"#1f2937\"/><line x1=\"190\" y1=\"58\" x2=\"388\" y2=\"58\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"388\" y1=\"58\" x2=\"388\" y2=\"190\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"420.3\" y=\"208\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"177\" y=\"31.7\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"179\" y=\"207\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"177\" y=\"63\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"400\" y=\"58\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><line x1=\"58\" y1=\"190\" x2=\"322\" y2=\"58\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"322\" y1=\"58\" x2=\"322\" y2=\"190\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"190\" y1=\"124\" x2=\"322\" y2=\"190\" stroke=\"#16a34a\" stroke-width=\"1.8\"/><path d=\"M322.0 181.0L313.0 181.0L313.0 190.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><line x1=\"121.5\" y1=\"195.0\" x2=\"121.5\" y2=\"185.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"126.5\" y1=\"195.0\" x2=\"126.5\" y2=\"185.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"253.5\" y1=\"195.0\" x2=\"253.5\" y2=\"185.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"258.5\" y1=\"195.0\" x2=\"258.5\" y2=\"185.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><circle cx=\"322\" cy=\"58\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"322\" cy=\"190\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"190\" cy=\"124\" r=\"2.8\" fill=\"#1f2937\"/><circle cx=\"58\" cy=\"190\" r=\"2.8\" fill=\"#e11d48\"/><text x=\"322\" y=\"49\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><text x=\"322\" y=\"209\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><text x=\"58\" y=\"209\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N'</text><text x=\"181\" y=\"115\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"390\" y=\"209\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"333\" y=\"129\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#2563eb\">4</text><text x=\"124\" y=\"209\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\">4</text><text x=\"256\" y=\"209\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\">4</text></svg>", caption: "第 (3) 问，$t=2$：点 $E$ 在 $MN'$ 与 $y$ 轴的交点处时，$ME+NE$ 最小", legend: [{ color: "#e11d48", style: "dash", label: "$MN'$，它的长就是最小值" }, { color: "#16a34a", style: "solid", label: "$NE$，和 $N'E$ 相等" }, { color: "#2563eb", style: "dash", label: "$MN$，垂直于 $x$ 轴，长是 $4$" }, { color: "#2563eb", style: "fill", label: "用勾股定理的 $\\mathrm{Rt}\\triangle MNN'$" }] }],
  pitfalls: ["第 (1) 问只写 $ND=6-2t$。$t>3$ 时 $6-2t$ 是负数，不能表示长度。", "第 (2) 问只列 $6-3t=3$，漏掉 $6-3t=-3$，少一个答案 $t=3$。"],
  summary: "坐标系里的动点题：先用 $t$ 写出点的坐标；求斜线段的长就作垂线用勾股定理；求两条线段和的最小值就作对称点。" },
"26": { answer: "（1）$\\sqrt{5}$；$\\sqrt{10}$；（2）$AE=CE_1$，且 $AE\\perp CE_1$；（3）$BM=\\sqrt{13}$（如果点 $E$ 可以和点 $B$ 重合，还有 $BM=\\sqrt{5}$）",
  keys: [
    { q: "在正方形 ABCD 中，边长为 2", m: "四条边都是 $2$，四个角都是 $90^\\circ$。", at: [[1, "$\\therefore AB=BC=CD=DA=2$，$\\angle B=\\angle BCD=90^\\circ$"], [3, "$\\therefore AD=CD$，$\\angle ADC=90^\\circ$"]] },
    { q: "将线段 DE 绕点 D 逆时针旋转 90° 至 DE₁", m: "旋转不改变长度，所以 $DE_1=DE$，而且 $\\angle EDE_1=90^\\circ$。", at: [[2, "$\\therefore DE_1=DE=\\sqrt{5}$，$\\angle EDE_1=90^\\circ$"], [3, "$\\therefore DE=DE_1$，$\\angle EDE_1=90^\\circ$"], [5, "$\\because DE=DE_1$，$\\angle EDE_1=90^\\circ$"], [8, "$\\because DB$ 绕点 $D$ 逆时针旋转 $90^\\circ$ 得到 $DE_1$"]] },
    { q: "点 E 为线段 BC 中点", m: "$BE=EC=1$。", at: [[1, "$\\therefore BE=EC=\\dfrac{1}{2}BC=1$"]] },
    { q: "M 是 AE₁ 的中点", m: "有中点，又有平行线时，延长 $BM$ 造全等三角形；$BM$ 是直角三角形斜边上的中线时，$BM$ 等于斜边的一半。", at: [[7, "$AM=E_1M$（$M$ 是 $AE_1$ 的中点）"], [8, "$\\because M$ 是 $AE_1$ 的中点"]] },
    { q: "2AB = EE₁", m: "$EE_1=2\\times2=4$，由它求出 $DE$，再求出点 $E$ 的位置。", at: [[5, "$EE_1=2AB=2\\times2=4$"]] },
    { q: "点 E 在射线 BC 上", m: "点 $E$ 的位置没有画出来，要自己找全。", at: [[5, "点 $E$ 在射线 $BC$ 上，到点 $C$ 的距离是 $2$，有两个位置"]] }],
  knowledge: [
    { name: "旋转的性质", content: "旋转前后，对应线段相等，对应点与旋转中心连线所成的角等于旋转角。本题 $DE$ 绕点 $D$ 转 $90^\\circ$ 到 $DE_1$，连接 $EE_1$ 后，$\\triangle EDE_1$ 是等腰直角三角形。" },
    { name: "全等三角形的判定（SAS、AAS）", content: "SAS：两边和它们的夹角分别相等。AAS：两个角和其中一个角的对边分别相等。" },
    { name: "直角三角形斜边上的中线", content: "直角三角形斜边上的中线等于斜边的一半。" }],
  idea: "第 (1) 问用勾股定理。第 (2) 问证明 $\\triangle ADE\\cong\\triangle CDE_1$，同时得到相等的边和相等的角。第 (3) 问先由 $EE_1$ 求出点 $E$ 的位置，再延长 $BM$，把 $BM$ 放进直角三角形。",
  steps: [
    { title: "第 (1) 问：求 AE", work: ["$\\because$ 四边形 $ABCD$ 是边长为 $2$ 的正方形", "$\\therefore AB=BC=CD=DA=2$，$\\angle B=\\angle BCD=90^\\circ$（正方形的性质）", "$\\because$ 点 $E$ 是 $BC$ 的中点", "$\\therefore BE=EC=\\dfrac{1}{2}BC=1$（线段中点的定义）", "$\\therefore AE=\\sqrt{AB^2+BE^2}=\\sqrt{2^2+1^2}=\\sqrt{5}$（在 $\\mathrm{Rt}\\triangle ABE$ 中用勾股定理）"], why: "$AE$ 是 $\\mathrm{Rt}\\triangle ABE$ 的斜边，两条直角边都知道。" },
    { title: "第 (1) 问：求 EE₁", work: ["$DE=\\sqrt{DC^2+EC^2}=\\sqrt{2^2+1^2}=\\sqrt{5}$（在 $\\mathrm{Rt}\\triangle DCE$ 中用勾股定理）", "$\\because DE$ 绕点 $D$ 旋转 $90^\\circ$ 得到 $DE_1$", "$\\therefore DE_1=DE=\\sqrt{5}$，$\\angle EDE_1=90^\\circ$（旋转的性质）", "$\\therefore EE_1=\\sqrt{DE^2+DE_1^2}=\\sqrt{5+5}=\\sqrt{10}$（在 $\\mathrm{Rt}\\triangle EDE_1$ 中用勾股定理）"], why: "$EE_1$ 是等腰直角三角形 $EDE_1$ 的斜边，先求直角边 $DE$。" },
    { title: "第 (2) 问：证明全等，得到 AE = CE₁", work: ["猜想：$AE=CE_1$，$AE\\perp CE_1$。证明如下：", "$\\because$ 四边形 $ABCD$ 是正方形", "$\\therefore AD=CD$，$\\angle ADC=90^\\circ$（正方形的性质）", "$\\because DE$ 绕点 $D$ 旋转 $90^\\circ$ 得到 $DE_1$", "$\\therefore DE=DE_1$，$\\angle EDE_1=90^\\circ$（旋转的性质）", "$\\therefore\\angle ADC+\\angle CDE=\\angle EDE_1+\\angle CDE$（等式的性质，两边都加 $\\angle CDE$）", "即 $\\angle ADE=\\angle CDE_1$。", "在 $\\triangle ADE$ 和 $\\triangle CDE_1$ 中，$AD=CD$，$\\angle ADE=\\angle CDE_1$，$DE=DE_1$", "$\\therefore\\triangle ADE\\cong\\triangle CDE_1$（SAS）", "$\\therefore AE=CE_1$，$\\angle DAE=\\angle DCE_1$（全等三角形的对应边相等、对应角相等）"], why: "点 $D$ 处有两个 $90^\\circ$ 的角，它们都加上 $\\angle CDE$ 还是相等，这正好是 SAS 需要的夹角。" },
    { title: "第 (2) 问：证明 AE ⊥ CE₁", work: ["在 $\\triangle ADF$ 中，$\\angle DAF+\\angle AFD=180^\\circ-\\angle ADF=90^\\circ$（三角形内角和是 $180^\\circ$，$\\angle ADF=90^\\circ$）", "$\\because\\angle AFD=\\angle CFH$（对顶角相等），$\\angle DAF=\\angle FCH$（就是第 3 步的 $\\angle DAE=\\angle DCE_1$）", "$\\therefore\\angle FCH+\\angle CFH=90^\\circ$（等量代换）", "$\\therefore\\angle CHF=180^\\circ-90^\\circ=90^\\circ$（在 $\\triangle CFH$ 中，三角形内角和是 $180^\\circ$）", "$\\therefore AE\\perp CE_1$（垂直的定义）"], why: "$\\triangle ADF$ 和 $\\triangle CFH$ 有一组对顶角，又有一组相等的角，剩下的 $\\angle CHF$ 就和直角 $\\angle ADF$ 相等。" },
    { title: "第 (3) 问：求点 E 的位置", work: ["$EE_1=2AB=2\\times2=4$", "$\\because DE=DE_1$，$\\angle EDE_1=90^\\circ$（旋转的性质）", "$\\therefore DE^2+DE_1^2=2DE^2=EE_1^2=16$（勾股定理）", "两边都除以 $2$，得 $DE^2=8$", "$\\because$ 点 $E$ 在直线 $BC$ 上，$DC\\perp BC$，$\\therefore\\angle DCE=90^\\circ$", "$\\therefore CE=\\sqrt{DE^2-DC^2}=\\sqrt{8-2^2}=2$（$DC=2$，在 $\\mathrm{Rt}\\triangle DCE$ 中用勾股定理）", "点 $E$ 在射线 $BC$ 上，到点 $C$ 的距离是 $2$，有两个位置：在 $BC$ 的延长线上，或者和点 $B$ 重合。"], why: "$BM$ 的长要看点 $E$ 在哪里，而 $EE_1$ 已知，可以倒着求出 $DE$ 和 $CE$。" },
    { title: "第 (3) 问，E 在 BC 的延长线上：证明 AB ∥ EE₁", work: ["$\\because DC=CE=2$，$\\angle DCE=90^\\circ$", "$\\therefore\\angle DEC=45^\\circ$（等腰直角三角形的底角是 $45^\\circ$）", "$\\because DE=DE_1$，$\\angle EDE_1=90^\\circ$", "$\\therefore\\angle DEE_1=45^\\circ$（等腰直角三角形的底角是 $45^\\circ$）", "$\\therefore\\angle BEE_1=\\angle DEC+\\angle DEE_1=45^\\circ+45^\\circ=90^\\circ$（角的和差）", "$\\because\\angle ABE=90^\\circ$（正方形的角是直角）", "$\\therefore\\angle ABE+\\angle BEE_1=180^\\circ$（两个角都是 $90^\\circ$）", "$\\therefore AB\\parallel EE_1$（同旁内角互补，两直线平行）"], why: "$M$ 是 $AE_1$ 的中点，如果过 $A$、$E_1$ 的两条线 $AB$、$EE_1$ 平行，就能造出全等三角形。" },
    { title: "第 (3) 问，E 在 BC 的延长线上：延长 BM，求 BM", work: ["延长 $BM$，与 $EE_1$ 的延长线交于点 $N$（图解里 $BN$ 是红色虚线，$E_1N$ 是蓝色虚线）。", "$\\because AB\\parallel EE_1$，$\\therefore\\angle ABM=\\angle E_1NM$（两直线平行，内错角相等）", "$\\angle AMB=\\angle E_1MN$（对顶角相等），$AM=E_1M$（$M$ 是 $AE_1$ 的中点）", "$\\therefore\\triangle ABM\\cong\\triangle E_1NM$（AAS）", "$\\therefore E_1N=AB=2$，$BM=NM$（全等三角形的对应边相等）", "$EN=EE_1+E_1N=4+2=6$，$BE=BC+CE=2+2=4$", "$\\therefore BN=\\sqrt{BE^2+EN^2}=\\sqrt{4^2+6^2}=\\sqrt{52}=2\\sqrt{13}$（在 $\\mathrm{Rt}\\triangle BEN$ 中用勾股定理）", "$\\because BM=NM$，$\\therefore BM=\\dfrac{1}{2}BN=\\sqrt{13}$"], why: "看到中点和平行线，就把过中点的线段延长一倍，造出全等三角形，再把 $BN$ 放进直角三角形。" },
    { title: "第 (3) 问，E 和 B 重合：求 BM", work: ["这时 $DE$ 就是 $DB$，$EE_1$ 就是 $BE_1$，所以 $BE_1=EE_1=4$（第 5 步已求出 $EE_1=4$）。", "$\\because DB$ 绕点 $D$ 逆时针旋转 $90^\\circ$ 得到 $DE_1$，$\\therefore DB=DE_1$，$\\angle BDE_1=90^\\circ$（旋转的性质）", "$\\therefore\\angle DBE_1=45^\\circ$（等腰直角三角形的底角是 $45^\\circ$）", "$\\because\\angle DBC=45^\\circ$（正方形的对角线平分一组对角），点 $C$、$E_1$ 都在直线 $BD$ 的右下方（逆时针旋转，见图解）", "$\\therefore$ 点 $E_1$ 在射线 $BC$ 上（$\\angle DBE_1=\\angle DBC$，而且在 $BD$ 的同一侧）", "$\\therefore\\angle ABE_1=90^\\circ$（正方形的角是直角）", "$\\therefore AE_1=\\sqrt{AB^2+BE_1^2}=\\sqrt{2^2+4^2}=\\sqrt{20}=2\\sqrt{5}$（在 $\\mathrm{Rt}\\triangle ABE_1$ 中用勾股定理）", "$\\because M$ 是 $AE_1$ 的中点，$\\therefore BM=\\dfrac{1}{2}AE_1=\\sqrt{5}$（直角三角形斜边上的中线等于斜边的一半）"], why: "射线 $BC$ 包含端点 $B$，$BC$ 又正好等于 $2$，所以点 $E$ 和点 $B$ 重合时也满足 $CE=2$。" }],
  crux: 7, end: [7, "$\\therefore BM=\\dfrac{1}{2}BN=\\sqrt{13}$"],
  figures: [
    { svg: "<svg viewBox=\"0 0 360 346\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"88,220 88,312 180,174\" fill=\"#2563eb\" fill-opacity=\"0.14\"/><polygon points=\"272,128 272,36 180,174\" fill=\"#2563eb\" fill-opacity=\"0.14\"/><line x1=\"88\" y1=\"220\" x2=\"88\" y2=\"312\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"88\" y1=\"312\" x2=\"313.4\" y2=\"312\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"180\" y1=\"312\" x2=\"180\" y2=\"220\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"180\" y1=\"220\" x2=\"88\" y2=\"220\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"180\" y1=\"220\" x2=\"272\" y2=\"312\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"180\" y1=\"220\" x2=\"272\" y2=\"128\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"272\" y1=\"312\" x2=\"272\" y2=\"128\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"88\" y1=\"220\" x2=\"272\" y2=\"128\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"88\" y1=\"312\" x2=\"272\" y2=\"36\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"272\" y1=\"128\" x2=\"272\" y2=\"36\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M272.0 303.0L263.0 303.0L263.0 312.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M180.0 303.0L171.0 303.0L171.0 312.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"136.2\" y1=\"201.5\" x2=\"131.8\" y2=\"192.5\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"228.2\" y1=\"155.5\" x2=\"223.8\" y2=\"146.5\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><circle cx=\"180\" cy=\"174\" r=\"2.8\" fill=\"#e11d48\"/><circle cx=\"272\" cy=\"36\" r=\"2.8\" fill=\"#e11d48\"/><text x=\"76\" y=\"224\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"78\" y=\"328\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"180\" y=\"331\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"167\" y=\"234\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"274\" y=\"331\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"289\" y=\"134\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">1</tspan></text><text x=\"176\" y=\"162\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><text x=\"285\" y=\"38\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N</text><text x=\"77\" y=\"271\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\">2</text><text x=\"284\" y=\"87\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#2563eb\">2</text><text x=\"284\" y=\"225\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\">4</text><text x=\"134\" y=\"329\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\">2</text><text x=\"226\" y=\"329\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\">2</text></svg>", caption: "第 (3) 问，点 $E$ 在 $BC$ 的延长线上：延长 $BM$ 交 $EE_1$ 的延长线于点 $N$", legend: [{ color: "#e11d48", style: "dash", label: "延长 $BM$ 得到的 $BN$，$M$ 是 $BN$ 的中点" }, { color: "#2563eb", style: "dash", label: "$EE_1$ 的延长线，$E_1N=2$" }, { color: "#2563eb", style: "fill", label: "全等的两个三角形 $\\triangle ABM$ 和 $\\triangle E_1NM$" }, { color: "#16a34a", style: "mark", label: "$AM=E_1M$" }] },
    { svg: "<svg viewBox=\"0 0 380 196\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"70,36 70,152 302,152\" fill=\"#2563eb\" fill-opacity=\"0.14\"/><line x1=\"70\" y1=\"36\" x2=\"70\" y2=\"152\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"70\" y1=\"152\" x2=\"336.8\" y2=\"152\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"186\" y1=\"152\" x2=\"186\" y2=\"36\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"186\" y1=\"36\" x2=\"70\" y2=\"36\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"186\" y1=\"36\" x2=\"70\" y2=\"152\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"186\" y1=\"36\" x2=\"302\" y2=\"152\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"70\" y1=\"36\" x2=\"302\" y2=\"152\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"70\" y1=\"152\" x2=\"186\" y2=\"94\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M70.0 143.0L79.0 143.0L79.0 152.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"125.8\" y1=\"69.5\" x2=\"130.2\" y2=\"60.5\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"241.8\" y1=\"127.5\" x2=\"246.2\" y2=\"118.5\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><circle cx=\"186\" cy=\"94\" r=\"2.8\" fill=\"#e11d48\"/><text x=\"58\" y=\"40\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"56\" y=\"170\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B(E)</text><text x=\"186\" y=\"171\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"196\" y=\"31\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"306\" y=\"171\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">1</tspan></text><text x=\"201\" y=\"88\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><text x=\"59\" y=\"99\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\">2</text></svg>", caption: "第 (3) 问，点 $E$ 和点 $B$ 重合：$BM$ 是 $\\mathrm{Rt}\\triangle ABE_1$ 斜边上的中线", legend: [{ color: "#e11d48", style: "dash", label: "要求的 $BM$" }, { color: "#2563eb", style: "dash", label: "斜边 $AE_1$" }, { color: "#2563eb", style: "fill", label: "$\\mathrm{Rt}\\triangle ABE_1$" }, { color: "#16a34a", style: "mark", label: "$AM=E_1M$" }] }],
  pitfalls: ["第 (2) 问只写 $AE=CE_1$，漏写 $AE\\perp CE_1$。问两条线段有什么关系，长短和位置都要答。", "第 (2) 问证全等时，把 $\\angle ADC=\\angle EDE_1=90^\\circ$ 直接当成夹角。夹角是 $\\angle ADE$ 和 $\\angle CDE_1$，要先在两边都加上 $\\angle CDE$。"],
  summary: "正方形里把线段转 $90^\\circ$，先找边相等、夹角相等的两个三角形证明全等；遇到中点和平行线，就延长过中点的线段。",
  stemIssue: "第 (3) 问说“点 $E$ 在射线 $BC$ 上”，射线 $BC$ 包含端点 $B$，题目没有说明点 $E$ 能不能和点 $B$ 重合。不重合时只有 $BM=\\sqrt{13}$；允许重合时还有 $BM=\\sqrt{5}$。答题时把两种情况都写出来，并写清各自点 $E$ 的位置。" }
} };
