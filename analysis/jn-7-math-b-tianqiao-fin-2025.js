/* 2025年6月济南市天桥区七年级（下）期末数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-7-math-b-tianqiao-fin-2025"] = { q: {
"1": { answer: "A",
  knowledge: [{ name: "轴对称图形", content: "把一个图形沿一条直线对折，如果直线两旁的部分能完全重合，这个图形就叫轴对称图形，这条直线叫对称轴。判断一个图形是不是轴对称图形时用。" }],
  keys: [{ q: "轴对称图形", m: "要找的图形必须能沿某一条直线对折，对折后两边完全重合。", at: [[1, "对折后左右两边完全重合"]] }],
  idea: "在每个标识的正中间想象一条竖直的直线，沿这条直线对折，看左右两边能不能完全重合。",
  steps: [{ title: "把标识 A 左右对折", work: ["标识 A：沿正中间的竖直直线对折。", "上面一圈花边左右相同，中间的圆点和下面两根竖条也左右对称，对折后左右两边完全重合。", "所以标识 A 是轴对称图形。"], why: "标识 A 的左边和右边看上去一样，最有可能是轴对称图形，先检查它。" }],
  options: [
    { key: "A", correct: true, reason: "对称轴就是标识正中间的竖直直线。" },
    { key: "B", correct: false, reason: "右上角有一个圆点，左上角没有，左右对折后圆点没有东西可以重合，换别的方向对折也不能重合。" },
    { key: "C", correct: false, reason: "圆圈里的弯线和小圆圈左右两边不一样，换别的方向对折也不能重合。" },
    { key: "D", correct: false, reason: "外面一圈点大致对称，但是中间的图案左右两边形状不同，对折后不能重合，换别的方向对折也不能重合。" }],
  pitfalls: ["只看外圈就判断。标识 D 的外圈看着对称，里面的图案却不对称，整个图形就不是轴对称图形。"],
  summary: "判断轴对称图形：找一条直线对折，外圈和里面的图案都要完全重合才算。" },

"2": { answer: "C",
  knowledge: [{ name: "用科学记数法表示很小的数", content: "小于 1 的正数可以写成 $a\\times10^{-n}$，其中 $1\\le a<10$，$n$ 是正整数。$n$ 等于原数左起第一个不是 0 的数字前面所有 0 的个数（小数点前面的那个 0 也算）。" }],
  keys: [
    { q: "0.0000000062mm", m: "第一个不是 0 的数字是 6，数一数 6 前面一共有几个 0。", at: [[2, "6 前面一共有 9 个 0"]] },
    { q: "科学记数法", m: "乘号前面的数 $a$ 必须满足 $1\\le a<10$。", at: [[1, "$a=6.2$"]] }],
  idea: "先定乘号前面的数 $a$，再数 0 的个数定指数。",
  steps: [
    { title: "定乘号前面的数 a", work: ["原数里不是 0 的数字是 6 和 2。", "把小数点放在 6 的后面，得 $a=6.2$，满足 $1\\le a<10$。"], why: "科学记数法规定 $a$ 的整数部分只能有一位，而且这一位不能是 0。" },
    { title: "数 0 的个数，定指数", work: ["6 前面一共有 9 个 0（小数点前 1 个，小数点后 8 个）。", "所以指数是 $-9$，原数写成 $6.2\\times10^{-9}$ mm。"], why: "原数比 1 小，指数一定是负数。" }],
  crux: 2, end: [2, "$6.2\\times10^{-9}$"],
  options: [
    { key: "A", correct: false, reason: "乘号前面的 62 大于 10，不满足 $1\\le a<10$；而且 $62\\times10^{-8}=0.00000062$，和原数也不相等。" },
    { key: "B", correct: false, reason: "指数写成了正数，$6.2\\times10^{9}$ 是 62 亿，是一个很大的数。" },
    { key: "C", correct: true, reason: "$a=6.2$ 和指数 $-9$ 都对。" },
    { key: "D", correct: false, reason: "$0.62\\times10^{-8}$ 和原数大小相等，但是乘号前面的 0.62 小于 1，不满足 $1\\le a<10$，不是科学记数法。" }],
  check: "把 6.2 的小数点向左移动 9 位，得到 0.0000000062，和原数一样。",
  pitfalls: ["数 0 时漏掉小数点前面的那个 0，指数就会错写成 $-8$。"],
  summary: "很小的数写成科学记数法：第一个不是 0 的数字前面有几个 0，指数就是负几。" },

"3": { answer: "A",
  knowledge: [
    { name: "幂的乘方", content: "$(a^m)^n=a^{mn}$，底数不变，指数相乘。看到“幂外面再加一个指数”时用。" },
    { name: "同底数幂的除法", content: "$a^m\\div a^n=a^{m-n}$（$a\\ne0$），底数不变，指数相减。" },
    { name: "积的乘方", content: "$(ab)^n=a^nb^n$，括号里每个因数都要乘方。" }],
  keys: [
    { q: "(x³)² = x⁶", src: "选项 A", m: "这是幂的乘方，指数要相乘。", at: [[1, "$(x^3)^2=x^{3\\times2}=x^6$"]] },
    { q: "x⁶ ÷ x² = x³", src: "选项 B", m: "这是同底数幂相除，指数要相减，不是相除。", at: [["B", "指数应该相减"]] },
    { q: "(3x)² = 6x²", src: "选项 D", m: "这是积的乘方，括号里的 3 也要平方。", at: [["D", "3 也要平方"]] },
    { goal: true, q: "正确的是", m: "四个算式里只有一个算对了，逐个按法则算一遍。" }],
  idea: "先认出每个算式是哪一种运算，再用对应的法则算出结果，和选项写的结果比较。",
  steps: [{ title: "用幂的乘方算选项 A", work: ["$(x^3)^2=x^{3\\times2}=x^6$（幂的乘方，指数相乘）"], why: "$x^3$ 外面还有一个平方，这种形式就是幂的乘方。" }],
  options: [
    { key: "A", correct: true, reason: "算出来的结果和选项写的一样。" },
    { key: "B", correct: false, reason: "指数应该相减，$x^6\\div x^2=x^{6-2}=x^4$；选项用了 $6\\div2=3$，算错了。" },
    { key: "C", correct: false, reason: "$3x^3$ 和 $x^2$ 里 $x$ 的指数不同，不是同类项，不能合并。" },
    { key: "D", correct: false, reason: "3 也要平方，$(3x)^2=3^2x^2=9x^2$；选项把 3 的平方算成了 $3\\times2=6$。" }],
  check: "取 $x=2$：左边 $(2^3)^2=8^2=64$，右边 $2^6=64$，两边相等。",
  pitfalls: ["把“指数相减”记成“指数相除”，就会误选 B。"],
  summary: "幂的运算先认类型：乘方时指数相乘，相除时指数相减，不是同类项不能合并。" },

"4": { answer: "D",
  knowledge: [{ name: "三角形的三边关系", content: "三角形任意两边的和大于第三边，任意两边的差小于第三边。知道两边，求第三边的范围时用。" }],
  keys: [
    { q: "OA = 16m，OB = 12m", m: "$OA$、$OB$、$AB$ 是 $\\triangle OAB$ 的三条边，知道两条就能求第三条 $AB$ 的范围。", at: [[1, "$\\therefore 16-12<AB<16+12$"]] },
    { q: "不可能", m: "要选的是不在范围里的那个数。", at: [[1, "30 不在 4 和 28 之间"]] }],
  idea: "用三角形的三边关系求出 $AB$ 的范围，再看哪个选项不在范围里。",
  steps: [{ title: "求 AB 的范围", work: ["在 $\\triangle OAB$ 中，$OA=16$，$OB=12$。", "$\\therefore 16-12<AB<16+12$（三角形的三边关系）", "$\\therefore 4<AB<28$（单位：m）", "30 不在 4 和 28 之间，所以 $AB$ 不可能是 30m。"], why: "图中没有直角，不能算出 $AB$ 的准确长度，只能求范围，所以想到三边关系。" }],
  end: [1, "$\\therefore 4<AB<28$"],
  options: [
    { key: "A", correct: true, reason: "5 在 4 和 28 之间，$AB$ 可以是 5m。" },
    { key: "B", correct: true, reason: "15 在 4 和 28 之间，$AB$ 可以是 15m。" },
    { key: "C", correct: true, reason: "20 在 4 和 28 之间，$AB$ 可以是 20m。" },
    { key: "D", correct: false, reason: "$OA+OB=28$，比 30 小，这三条线段围不成三角形。" }],
  pitfalls: ["只想到“两边之和大于第三边”，写出 $AB<28$，漏了“两边之差小于第三边”，少写了 $AB>4$。", "没看到“不可能”，选了一个能做到的长度。"],
  summary: "知道三角形两边求第三边：两边之差＜第三边＜两边之和。" },

"5": { answer: "B",
  knowledge: [
    { name: "同一平面内两条直线的位置关系", content: "同一平面内，不重合的两条直线只有两种位置关系：相交和平行。垂直是相交的特殊情况。" },
    { name: "垂线与平行线的基本事实", content: "同一平面内，过一点有且只有一条直线与已知直线垂直；过直线外一点有且只有一条直线与这条直线平行。" },
    { name: "补角的性质", content: "同角或等角的补角相等。" }],
  keys: [
    { q: "平行、相交、垂直三种", m: "垂直就是交角为 $90^\\circ$ 的相交，不能和相交并列算成第三种。", at: [[1, "垂直是相交的一种"]] },
    { q: "平面内，过一点", m: "有“平面内”三个字，这句话才成立。", at: [[1, "有“平面内”这个条件"]] },
    { q: "过直线外一点", m: "点在直线外面，才能画出和这条直线平行的直线。", at: [[1, "点在直线外"]] },
    { q: "同角或等角", m: "同一个角或两个相等的角，各自用 $180^\\circ$ 去减，差相等。", at: [[1, "$180^\\circ$ 减去相等的角，差相等"]] },
    { goal: true, q: "其中正确的有", m: "数一数四句话里有几句是对的。" }],
  idea: "四句话逐句判断对错，最后数对的有几句。",
  steps: [
    { title: "逐句判断", work: ["① 错：垂直是相交的一种，所以位置关系只有平行和相交两种。", "② 对：有“平面内”这个条件，过一点只能画一条直线与已知直线垂直。", "③ 对：点在直线外，过这个点只能画一条直线与已知直线平行。", "④ 对：$180^\\circ$ 减去相等的角，差相等，所以补角相等。"], why: "四句话都是课本上的基本结论，要一个词一个词地和课本比，看有没有多了或少了条件。" },
    { title: "数正确的个数", work: ["正确的是 ②③④，一共 3 个。"], why: "题目问的是个数，不是序号。" }],
  crux: 1, end: [2, "一共 3 个"],
  options: [
    { key: "A", correct: false, reason: "把 ① 也算对了，没有注意到垂直属于相交。" },
    { key: "B", correct: true, reason: "正确的说法有 3 个。" },
    { key: "C", correct: false, reason: "把 ②③④ 中的某一句误判成了错的。" },
    { key: "D", correct: false, reason: "②③④ 都对，不止 1 个。" }],
  pitfalls: ["把“垂直”当成和“相交”并列的第三种位置关系，就会误选 A。"],
  summary: "判断说法对错，要盯住“平面内”“直线外”“有且只有”这些词，缺一个词结论就可能不成立。" },

"6": { answer: "C",
  knowledge: [{ name: "用频率估计概率", content: "实验次数很多时，事件发生的频率会稳定在一个数附近，可以用这个数估计事件的概率。" }],
  keys: [
    { q: "随着实验次数的增大", m: "要看表格右边次数多的几列，不看左边次数少的几列。", at: [[1, "抛掷 2000、3000、5000 次时"]] },
    { q: "精确到 0.01", m: "结果保留两位小数。", at: [[1, "精确到 0.01 都是 0.53"]] }],
  idea: "看表格里次数最多的几列，频率稳定在哪个数附近，概率就接近哪个数。",
  steps: [{ title: "看次数多时的频率", work: ["抛掷 2000、3000、5000 次时，“盖面朝上”的频率分别是 0.5280、0.5290、0.530。", "这三个数精确到 0.01 都是 0.53。", "所以“盖面朝上”的概率接近于 0.53。"], why: "次数越多，频率越稳定，越接近概率。" }],
  end: [1, "0.53"],
  options: [
    { key: "A", correct: false, reason: "0.56 是只抛 50 次时的频率，次数太少，不稳定。" },
    { key: "B", correct: false, reason: "0.54 是只抛 100 次时的频率，次数太少，不稳定。" },
    { key: "C", correct: true, reason: "次数很多时，频率稳定在 0.53 附近。" },
    { key: "D", correct: false, reason: "把瓶盖当成了硬币。瓶盖两面不一样，两面朝上的机会不一定相等。" }],
  pitfalls: ["把表格里所有频率加起来求平均数。概率要看次数多时频率稳定在哪里，不是求平均数。"],
  summary: "用频率估计概率：看实验次数最多的几列，再按要求取近似值。" },

"7": { answer: "C",
  knowledge: [{ name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方：$a^2+b^2=c^2$，其中 $c$ 是斜边。在直角三角形中知道两边、求第三边时用。" }],
  keys: [
    { q: "垂直于地面", m: "没倒的那一段木杆和地面成直角，图中的三角形是直角三角形。", at: [[1, "没倒的一段与地面垂直"]] },
    { q: "离地面 3m 处折断", m: "没倒的那一段长 3m，它是一条直角边，也是木杆的一部分。", at: [[1, "$\\therefore c^2=3^2+4^2=25$"], [2, "$3+5=8$"]] },
    { q: "距离木杆底端 4m", m: "地面上的这一段长 4m，是另一条直角边。", at: [[1, "$\\therefore c^2=3^2+4^2=25$"]] },
    { goal: true, q: "在折断前的高度", m: "折断前的高度等于没倒的一段加上倒下的一段。" }],
  idea: "先用勾股定理求倒下的那一段的长，再加上没倒的 3m。",
  steps: [
    { title: "求倒下的一段的长", work: ["设倒下的一段长 $c$ m，它是图中的斜边。", "$\\because$ 没倒的一段与地面垂直", "$\\therefore c^2=3^2+4^2=25$（勾股定理）", "$\\because 5^2=25$，$c>0$", "$\\therefore c=5$"], why: "有直角，又知道两条直角边，所以想到勾股定理。" },
    { title: "求折断前的高度", work: ["$3+5=8$（m）"], why: "木杆折成了两段，两段加起来才是原来的高度。" }],
  crux: 1, end: [2, "$3+5=8$"],
  options: [
    { key: "A", correct: false, reason: "5m 只是倒下的那一段，忘了加上没倒的 3m。" },
    { key: "B", correct: false, reason: "把两条直角边直接相加，$3+4=7$，没有求斜边。" },
    { key: "C", correct: true, reason: "两段木杆的和是 8m。" },
    { key: "D", correct: false, reason: "用 $5+4=9$，把地面上的 4m 当成了木杆的一段。" }],
  pitfalls: ["求出斜边 5 就选 A，没有看清问的是整根木杆原来的高度。"],
  summary: "折断问题：两条直角边求斜边，再加上没倒的一段。" },

"8": { answer: "B",
  knowledge: [
    { name: "平行线的性质", content: "两直线平行，内错角相等。有平行线、要把一个角换到另一个位置时用。" },
    { name: "三角形内角和定理", content: "三角形三个内角的和等于 $180^\\circ$。知道两个角求第三个角时用。" }],
  keys: [
    { q: "AB ∥ CD", m: "有平行线，$\\angle ABC$ 和 $\\angle BCD$ 是内错角，它们相等。", at: [[2, "$\\because AB\\parallel CD$"]] },
    { q: "∠ABE = 125°", m: "点 $E$、$B$、$C$ 在一条直线上，$\\angle ABE$ 和 $\\angle ABC$ 合成一个平角。", at: [[1, "$\\therefore\\angle ABC=180^\\circ-\\angle ABE=180^\\circ-125^\\circ=55^\\circ$"]] },
    { q: "∠ADC = 50°", m: "点 $O$ 在 $AD$ 上，所以 $\\angle ADC$ 就是 $\\triangle COD$ 里的 $\\angle ODC$。", at: [[3, "$\\therefore\\angle COD=180^\\circ-55^\\circ-50^\\circ=75^\\circ$"]] },
    { goal: true, q: "∠COD 的度数", m: "$\\angle COD$ 在 $\\triangle COD$ 里，先求出这个三角形的另外两个角。" }],
  idea: "$\\angle COD$ 在 $\\triangle COD$ 里，已经知道 $\\angle ADC$，只差 $\\angle BCD$。先由平角求 $\\angle ABC$，再由平行线换成 $\\angle BCD$。",
  steps: [
    { title: "由平角求 ∠ABC", work: ["$\\because$ 点 $E$、$B$、$C$ 在同一条直线上", "$\\therefore\\angle ABC=180^\\circ-\\angle ABE=180^\\circ-125^\\circ=55^\\circ$（平角的定义）"], why: "已知的 $\\angle ABE$ 在三角形外面，先把它换成三角形里面的角。" },
    { title: "由平行线求 ∠BCD", work: ["$\\because AB\\parallel CD$", "$\\therefore\\angle BCD=\\angle ABC=55^\\circ$（两直线平行，内错角相等）"], why: "$\\angle ABC$ 和 $\\angle BCD$ 分别在 $BC$ 的两旁，夹在 $AB$ 和 $CD$ 之间，是一对内错角。" },
    { title: "在 △COD 中求 ∠COD", work: ["$\\because$ 点 $O$ 在 $BC$ 上，也在 $AD$ 上", "$\\therefore$ 在 $\\triangle COD$ 中，$\\angle OCD=\\angle BCD=55^\\circ$，$\\angle ODC=\\angle ADC=50^\\circ$", "$\\therefore\\angle COD=180^\\circ-55^\\circ-50^\\circ=75^\\circ$（三角形内角和定理）"], why: "三角形里知道两个角，就能求第三个角。" }],
  crux: 2, end: [3, "$\\therefore\\angle COD=180^\\circ-55^\\circ-50^\\circ=75^\\circ$"],
  options: [
    { key: "A", correct: false, reason: "若是 $70^\\circ$，$\\triangle COD$ 三个角的和是 $55^\\circ+50^\\circ+70^\\circ=175^\\circ$，不是 $180^\\circ$。" },
    { key: "B", correct: true, reason: "三个角 $55^\\circ$、$50^\\circ$、$75^\\circ$ 的和正好是 $180^\\circ$。" },
    { key: "C", correct: false, reason: "若是 $60^\\circ$，$\\triangle COD$ 三个角的和是 $55^\\circ+50^\\circ+60^\\circ=165^\\circ$，不是 $180^\\circ$。" },
    { key: "D", correct: false, reason: "若是 $65^\\circ$，$\\triangle COD$ 三个角的和是 $55^\\circ+50^\\circ+65^\\circ=170^\\circ$，不是 $180^\\circ$。" }],
  pitfalls: ["把 $\\angle ABE$ 直接当成 $\\angle BCD$ 的内错角，写成 $\\angle BCD=125^\\circ$。$\\angle ABE$ 要先用平角换成 $\\angle ABC$。"],
  summary: "平行线遇到三角形：先用平行线把已知角换到三角形里，再用内角和求第三个角。" },

"9": { answer: "D",
  knowledge: [
    { name: "等边三角形的性质", content: "等边三角形三条边相等，三个角都是 $60^\\circ$。" },
    { name: "三角形的外角", content: "三角形的一个外角等于和它不相邻的两个内角的和。" },
    { name: "等角对等边", content: "一个三角形里有两个角相等，这两个角所对的边也相等。" }],
  keys: [
    { q: "∠MON = 30°", m: "等边三角形的 $60^\\circ$ 角减去 $\\angle MON$ 还是 $30^\\circ$，所以 $\\triangle OA_1B_1$ 里有两个 $30^\\circ$ 的角，是等腰三角形。", at: [[1, "$\\therefore\\angle OB_1A_1=60^\\circ-30^\\circ=30^\\circ$"], [2, "$\\angle OB_2A_2=60^\\circ-30^\\circ=30^\\circ$"]] },
    { q: "均为等边三角形", m: "每个三角形的角都是 $60^\\circ$，三条边都相等。", at: [[1, "$\\therefore\\angle B_1A_1A_2=60^\\circ$"], [2, "$\\therefore OA_2=OA_1+A_1A_2=2+2=4$"]] },
    { q: "OA₁ = 2", m: "第 1 个等边三角形的边长就等于 $OA_1$。", at: [[1, "$\\therefore A_1B_1=OA_1=2$"]] },
    { goal: true, q: "△A₆B₆A₇ 的边长", m: "这是第 6 个等边三角形，先找每个三角形的边长和前一个有什么关系。" }],
  idea: "先求第 1 个三角形的边长，再求第 2 个，看出边长每次变成原来的几倍，最后推到第 6 个。",
  steps: [
    { title: "求第 1 个等边三角形的边长", work: ["$\\because\\triangle A_1B_1A_2$ 是等边三角形", "$\\therefore\\angle B_1A_1A_2=60^\\circ$（等边三角形的每个角都是 $60^\\circ$）", "$\\because\\angle B_1A_1A_2$ 是 $\\triangle OA_1B_1$ 的外角", "$\\therefore\\angle OB_1A_1=60^\\circ-30^\\circ=30^\\circ$（三角形的外角等于不相邻的两个内角的和）", "$\\therefore\\angle OB_1A_1=\\angle MON$", "$\\therefore A_1B_1=OA_1=2$（等角对等边）"], why: "看到 $30^\\circ$ 和 $60^\\circ$，先算 $\\triangle OA_1B_1$ 里的第三个角，看有没有相等的角。" },
    { title: "求第 2 个等边三角形的边长", work: ["$\\because A_1A_2=A_1B_1=2$（等边三角形三边相等）", "$\\therefore OA_2=OA_1+A_1A_2=2+2=4$", "在 $\\triangle OA_2B_2$ 中，和第 1 步一样，$\\angle OB_2A_2=60^\\circ-30^\\circ=30^\\circ$。", "$\\therefore A_2B_2=OA_2=4$（等角对等边）"], why: "$\\triangle OA_2B_2$ 也有 $30^\\circ$ 角和 $60^\\circ$ 的外角，第 1 步的办法可以再用一次。" },
    { title: "找规律，推到第 6 个", work: ["$\\because A_2A_3=A_2B_2=4$（等边三角形三边相等）", "$\\therefore OA_3=OA_2+A_2A_3=4+4=8$，和前面一样，第 3 个三角形的边长 $A_3B_3=OA_3=8$。", "后一个三角形的边长总是前一个的 2 倍，所以边长依次是 $2$，$4$，$8$，$16$，$32$，$64$。", "$\\triangle A_6B_6A_7$ 是第 6 个，边长是 $2^6=64$。"], why: "每个三角形的边长都等于这个三角形左下角的顶点到 $O$ 的距离。这段距离再加上边长，就是下一个三角形的边长，所以每次都翻一倍。" }],
  crux: 1, end: [3, "$2^6=64$"],
  options: [
    { key: "A", correct: false, reason: "用了 $2\\times6=12$，当成每次增加 2，实际每次是乘 2。" },
    { key: "B", correct: false, reason: "16 是第 4 个三角形 $\\triangle A_4B_4A_5$ 的边长。" },
    { key: "C", correct: false, reason: "32 是第 5 个三角形 $\\triangle A_5B_5A_6$ 的边长，少翻了一倍。" },
    { key: "D", correct: true, reason: "第 6 个三角形的边长是 6 个 2 相乘。" }],
  pitfalls: ["序号数错：$\\triangle A_6B_6A_7$ 的第一个字母是 $A_6$，它是第 6 个，不是第 7 个。"],
  summary: "找规律的几何题：先认真算出前两个，再看后一个是前一个的几倍。" },

"10": { answer: "D",
  knowledge: [
    { name: "从图象读动点问题", content: "图象上的转折点，就是动点走到图形顶点的时刻。用“速度×时间”可以求出每条边的长。" },
    { name: "三角形面积", content: "三角形面积 $=\\dfrac12\\times$ 底 $\\times$ 高。本题以 $AB$ 为底，高是点 $E$ 到 $AB$ 的距离。" }],
  keys: [
    { q: "1 厘米/秒", m: "每秒走 1 厘米，所以走了几秒就是走了几厘米。", at: [[1, "$BC=1\\times2=2$"], [1, "$CD=1\\times(5-2)=3$"]] },
    { q: "B→C→D→A", m: "点 $E$ 先走 $BC$，再走 $CD$，最后走 $DA$，正好对应图象的上升、水平、下降三段。", at: [[1, "图②中 0～2 秒是上升段"], [2, "点 $E$ 在 $BC$ 上时"], [2, "点 $E$ 在 $DA$ 上时"]] },
    { q: "2，5，7", src: "题图②的横轴", m: "2、5、7 秒时，点 $E$ 分别走到 $C$、$D$、$A$。", at: [[1, "$CD=1\\times(5-2)=3$"], [2, "$AE=7-t$"]] },
    { q: "错误", m: "要选的是说错的那一项。", at: [[2, "“$t=6$ 秒”漏掉了 $t=1$ 秒"]] }],
  idea: "先从图②的转折点求出长方形的长和宽，判断 A、B、C；再求 $S=1.5$ 时的所有 $t$，判断 D。",
  steps: [
    { title: "由图象求长和宽", work: ["图②中 0～2 秒是上升段，点 $E$ 从 $B$ 走到 $C$，$BC=1\\times2=2$（厘米）。", "2～5 秒是水平段，点 $E$ 从 $C$ 走到 $D$，$CD=1\\times(5-2)=3$（厘米）。", "$\\because$ 四边形 $ABCD$ 是长方形", "$\\therefore AB=CD=3$（厘米）（长方形的对边相等）"], why: "$\\triangle ABE$ 的底 $AB$ 不变，点 $E$ 在 $CD$ 上时高也不变，所以面积不变的水平段就是在走 $CD$。" },
    { title: "求 S＝1.5 时的 t", work: ["$S=1.5$ 比最大面积 $\\dfrac12\\times3\\times2=3$ 小，所以点 $E$ 不在 $CD$ 上，只可能在 $BC$ 或 $DA$ 上。", "点 $E$ 在 $BC$ 上时，从 $B$ 出发走了 $t$ 秒，所以高 $BE=t$，$\\dfrac12\\times3\\times t=1.5$，解得 $t=1$。", "点 $E$ 在 $DA$ 上时，第 7 秒走到 $A$，还要走 $(7-t)$ 秒，所以高 $AE=7-t$，$\\dfrac12\\times3\\times(7-t)=1.5$，解得 $t=6$。", "所以 $S=1.5$ 时 $t=1$ 或 $t=6$，选项 D 只写“$t=6$ 秒”漏掉了 $t=1$ 秒。"], why: "图解中的红色虚线 $S=1.5$ 和图象有两个交点，说明有两个时刻面积都是 1.5。" }],
  crux: 2, end: [2, "$t=1$ 或 $t=6$"],
  options: [
    { key: "A", correct: true, reason: "$AB=CD$，$CD$ 由图象的水平段求出是 3 厘米，说法对。" },
    { key: "B", correct: true, reason: "周长是 $2\\times(3+2)=10$（厘米），说法对。" },
    { key: "C", correct: true, reason: "$t=3$ 在 2 和 5 之间，点 $E$ 在 $CD$ 上，高是 2 厘米，$S=\\dfrac12\\times3\\times2=3$（平方厘米），说法对。" },
    { key: "D", correct: false, reason: "只想到点 $E$ 在 $DA$ 上的情况，没有想到点 $E$ 在 $BC$ 上时面积也能是 1.5 平方厘米。" }],
  pitfalls: ["把 $t=6$ 代进去，面积确实是 1.5，就以为 D 对。要看有没有别的时刻面积也是 1.5。"],
  summary: "动点图象题：转折点求边长；已知面积求时间时，上升段和下降段都要算。",
  figures: [{ svg: "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50\" y1=\"185\" x2=\"385\" y2=\"185\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"388,185 379,181.5 379,188.5\" fill=\"#1f2937\"/><line x1=\"50\" y1=\"185\" x2=\"50\" y2=\"18\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"50,14 46.5,23 53.5,23\" fill=\"#1f2937\"/><line x1=\"50\" y1=\"185\" x2=\"134\" y2=\"47\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"134\" y1=\"47\" x2=\"260\" y2=\"47\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"260\" y1=\"47\" x2=\"344\" y2=\"185\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"50\" y1=\"47\" x2=\"134\" y2=\"47\" stroke=\"#1f2937\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><line x1=\"134\" y1=\"47\" x2=\"134\" y2=\"185\" stroke=\"#1f2937\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><line x1=\"260\" y1=\"47\" x2=\"260\" y2=\"185\" stroke=\"#1f2937\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><line x1=\"50\" y1=\"116\" x2=\"356.6\" y2=\"116\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"92\" y1=\"116\" x2=\"92\" y2=\"185\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"3 3\"/><line x1=\"302\" y1=\"116\" x2=\"302\" y2=\"185\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"3 3\"/><circle cx=\"92\" cy=\"116\" r=\"4\" fill=\"#2563eb\"/><circle cx=\"302\" cy=\"116\" r=\"4\" fill=\"#2563eb\"/><text x=\"92\" y=\"203\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#2563eb\">1</text><text x=\"134\" y=\"203\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">2</text><text x=\"260\" y=\"203\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">5</text><text x=\"302\" y=\"203\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#2563eb\">6</text><text x=\"344\" y=\"203\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">7</text><text x=\"38\" y=\"52\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">3</text><text x=\"33\" y=\"121\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">1.5</text><text x=\"40\" y=\"201\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">O</text><text x=\"388\" y=\"203\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">t</text><text x=\"34\" y=\"22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">S</text></svg>", caption: "S 与 t 的图象：S＝1.5 时对应两个时刻", legend: [{ color: "#e11d48", style: "dash", label: "S＝1.5 的水平线" }, { color: "#2563eb", style: "mark", label: "两个交点：t＝1 和 t＝6" }] }] },

"11": { answer: "$x^2+2x$",
  knowledge: [{ name: "单项式乘多项式", content: "用单项式去乘多项式的每一项，再把所得的积相加：$a(b+c)=ab+ac$。" }],
  keys: [{ q: "x(x + 2)", m: "括号外面的 $x$ 要分别乘括号里的 $x$ 和 $2$。", at: [[1, "$=x\\cdot x+x\\cdot2$"]] }],
  idea: "用括号外的 $x$ 分别乘括号里的两项，再相加。",
  steps: [{ title: "去括号", work: ["$x(x+2)$", "$=x\\cdot x+x\\cdot2$", "$=x^2+2x$"], why: "这是单项式乘多项式，每一项都要乘到。" }],
  end: [1, "$=x^2+2x$"],
  check: "取 $x=1$：原式 $=1\\times3=3$，结果 $1^2+2\\times1=3$，相等。",
  pitfalls: ["只乘第一项，漏乘后面的 2，写成 $x^2+2$。"],
  summary: "单项式乘多项式：括号外面的单项式要和括号里的每一项都乘一遍。" },

"12": { answer: "$\\dfrac{2}{3}$",
  knowledge: [{ name: "转盘的概率", content: "指针落在某个区域的概率 $=$ 这个区域的圆心角 $\\div360^\\circ$。" }],
  keys: [
    { q: "120°", src: "题图", m: "图中白色区域的圆心角是 $120^\\circ$，用 $360^\\circ$ 减去它就是灰色区域的圆心角。", at: [[1, "$360^\\circ-120^\\circ=240^\\circ$"]] },
    { q: "灰色区域", m: "求的是灰色区域的概率，不是标了 $120^\\circ$ 的白色区域。", at: [[1, "灰色区域的圆心角"]] }],
  idea: "先求灰色区域的圆心角，再除以 $360^\\circ$。",
  steps: [{ title: "求灰色区域占整个圆的几分之几", work: ["灰色区域的圆心角是 $360^\\circ-120^\\circ=240^\\circ$。", "落在灰色区域的概率 $=\\dfrac{240}{360}=\\dfrac{2}{3}$。"], why: "转盘停在每个位置的机会一样，区域占圆的几分之几，概率就是几分之几。" }],
  end: [1, "$=\\dfrac{240}{360}=\\dfrac{2}{3}$"],
  check: "白色区域的概率是 $\\dfrac{120}{360}=\\dfrac13$，两个概率相加等于 1。",
  pitfalls: ["直接用图上标的 $120^\\circ$ 去算，得到 $\\dfrac13$，这是白色区域的概率。"],
  summary: "转盘概率：先找所求区域的圆心角，再除以 $360^\\circ$。" },

"13": { answer: "$y=45-6x$",
  knowledge: [{ name: "用关系式表示变量之间的关系", content: "把一个变量用含另一个变量的式子写出来。本题的数量关系是：余油量 $=$ 原有油量 $-$ 用掉的油量。" }],
  keys: [
    { q: "油箱中有油 45 升", m: "这是开始时的油量，从 45 里往下减。", at: [[2, "$\\therefore y=45-6x$"]] },
    { q: "每小时耗油 6 升", m: "行驶 $x$ 小时，用掉 $x$ 个 6 升。", at: [[1, "$6x$"]] },
    { goal: true, q: "余油量 y（升）与行驶时间 x（小时）的关系式", m: "写成 $y=$ 含 $x$ 的式子。" }],
  idea: "先写出 $x$ 小时用掉多少升油，再从 45 升里减去。",
  steps: [
    { title: "求 x 小时用掉的油", work: ["每小时用 6 升，$x$ 小时用掉 $6x$ 升。"], why: "用掉的油和行驶时间有关，先用 $x$ 表示它。" },
    { title: "写余油量", work: ["余油量 $=$ 原有油量 $-$ 用掉的油量", "$\\therefore y=45-6x$"], why: "油越用越少，所以用减法。" }],
  crux: 1, end: [2, "$\\therefore y=45-6x$"],
  check: "行驶 1 小时，$y=45-6\\times1=39$；45 升用掉 6 升正好剩 39 升。",
  pitfalls: ["写成 $y=6x$，这是用掉的油量，不是剩下的油量。"],
  summary: "求剩余量：剩余 $=$ 原有 $-$ 每小时用量 $\\times$ 时间。" },

"14": { answer: "80",
  knowledge: [
    { name: "折叠的性质", content: "折叠前后的两个图形全等，对应角相等，对应边相等。" },
    { name: "三角形内角和定理", content: "三角形三个内角的和等于 $180^\\circ$。" }],
  keys: [
    { q: "点 B，C 均落在边 BC 上一点 G 处", m: "$\\angle B$ 折过去就是 $\\angle MGN$，$\\angle C$ 折过去就是 $\\angle EGF$。", at: [[1, "$\\therefore\\angle MGN=\\angle B$"], [1, "$\\therefore\\angle EGF=\\angle C$"], [3, "$\\because$ 点 $G$ 在边 $BC$ 上"]] },
    { q: "∠A = 80°", m: "由内角和能求出 $\\angle B+\\angle C$，不用分别求出这两个角。", at: [[2, "$\\therefore\\angle B+\\angle C=180^\\circ-80^\\circ=100^\\circ$"]] },
    { goal: true, q: "∠MGE", m: "在点 $G$ 处，$\\angle MGE$ 和 $\\angle MGN$、$\\angle EGF$ 合成一个平角。" }],
  idea: "点 $G$ 处有三个角合成平角。其中两个由折叠等于 $\\angle B$ 和 $\\angle C$，所以只要求出 $\\angle B+\\angle C$。",
  steps: [
    { title: "由折叠得到相等的角", work: ["$\\because$ 沿 $MN$ 折叠，点 $B$ 落在点 $G$ 处", "$\\therefore\\angle MGN=\\angle B$（折叠前后对应角相等）", "$\\because$ 沿 $EF$ 折叠，点 $C$ 落在点 $G$ 处", "$\\therefore\\angle EGF=\\angle C$（折叠前后对应角相等）"], why: "题目说了折叠，先找折过去以后重合的角。" },
    { title: "求 ∠B＋∠C", work: ["在 $\\triangle ABC$ 中，$\\angle A=80^\\circ$。", "$\\therefore\\angle B+\\angle C=180^\\circ-80^\\circ=100^\\circ$（三角形内角和定理）"], why: "单独求不出 $\\angle B$ 和 $\\angle C$，但是它们的和可以求。" },
    { title: "在点 G 处用平角", work: ["$\\because$ 点 $G$ 在边 $BC$ 上", "$\\therefore\\angle MGN+\\angle MGE+\\angle EGF=180^\\circ$（平角的定义）", "$\\because\\angle MGN=\\angle B$，$\\angle EGF=\\angle C$（第 1 步已证）", "$\\therefore\\angle MGE=180^\\circ-(\\angle B+\\angle C)=180^\\circ-100^\\circ=80^\\circ$"], why: "要求的 $\\angle MGE$ 就夹在两个折过来的角中间。" }],
  crux: 1, end: [3, "$\\therefore\\angle MGE=180^\\circ-(\\angle B+\\angle C)=180^\\circ-100^\\circ=80^\\circ$"],
  pitfalls: ["以为 $\\angle B=\\angle C=50^\\circ$。题目没有说 $AB=AC$，只能用 $\\angle B+\\angle C=100^\\circ$。"],
  summary: "折叠求角：折过去的角和原来的角相等，再用平角或内角和把几个角加在一起算。" },

"15": { answer: "①③④",
  knowledge: [
    { name: "线段垂直平分线的性质", content: "线段垂直平分线上的点到线段两个端点的距离相等。" },
    { name: "全等三角形的判定（SAS）", content: "两边和它们的夹角分别相等的两个三角形全等。全等后对应边相等、对应角相等。" },
    { name: "等腰三角形的性质", content: "等腰三角形两个底角相等（等边对等角）；顶角的平分线、底边上的高、底边上的中线重合（三线合一）。" }],
  keys: [
    { q: "∠ABC = 90°", m: "$AB\\perp BC$，把 $\\triangle ABE$ 沿 $AB$ 翻到左边，就得到一个等腰三角形。", at: [[1, "$\\because\\angle ABC=90^\\circ$"], [4, "$\\because\\angle ADE=\\angle ACB=90^\\circ-\\angle BAC$"]] },
    { q: "AC = AD", m: "这是一组现成的相等的边，可以用来证全等。", at: [[2, "$AC=AD$"], [5, "$\\because AC=AD$"]] },
    { q: "∠CAD = 2∠BAE", m: "题目给的是 2 倍角，要想办法作出一个等于 $2\\angle BAE$ 的角。", at: [[1, "$\\therefore\\angle FAE=2\\angle BAE=\\angle CAD$"], [4, "$\\because\\angle CAD=2\\angle BAE$"], [5, "$\\angle CAD=2x$"]] },
    { q: "若 CD ∥ AB", m: "这个条件只在判断 ④ 时才能用。", at: [[5, "$\\because CD\\parallel AB$"]] },
    { goal: true, q: "其中正确结论的序号", m: "四个结论逐个判断，把对的序号都写上。" }],
  idea: "延长 $CB$ 到点 $F$，使 $BF=BE$，作出等于 $2\\angle BAE$ 的角 $\\angle FAE$，再证 $\\triangle AFC\\cong\\triangle AED$。由全等判断 ① 和 ③，再用角的计算判断 ② 和 ④。",
  steps: [
    { title: "作辅助线，得到 2 倍角", work: ["延长 $CB$ 到点 $F$，使 $BF=BE$，连接 $AF$（图中红色虚线）。", "$\\because\\angle ABC=90^\\circ$，$BF=BE$", "$\\therefore AB$ 垂直平分 $FE$", "$\\therefore AF=AE$（线段垂直平分线的性质）", "$\\therefore\\angle FAB=\\angle BAE$（等腰三角形三线合一）", "$\\therefore\\angle FAE=2\\angle BAE=\\angle CAD$（已知 $\\angle CAD=2\\angle BAE$）"], why: "条件里有 $2\\angle BAE$，图上却只有一个 $\\angle BAE$。以 $AB$ 为对称轴翻折，就能拼出 2 倍角。" },
    { title: "证全等，判断 ①", work: ["$\\because\\angle FAE=\\angle CAD$", "$\\therefore\\angle FAE+\\angle EAC=\\angle CAD+\\angle EAC$（两边同时加 $\\angle EAC$）", "$\\therefore\\angle FAC=\\angle EAD$", "在 $\\triangle AFC$ 和 $\\triangle AED$ 中，$AF=AE$，$\\angle FAC=\\angle EAD$，$AC=AD$。", "$\\therefore\\triangle AFC\\cong\\triangle AED$（SAS）", "$\\therefore\\angle ACF=\\angle ADE$（全等三角形的对应角相等）", "$\\angle ACF$ 就是 $\\angle ACB$，所以 ① 正确。"], why: "已经有 $AF=AE$ 和 $AC=AD$ 两组边相等，只差它们的夹角。" },
    { title: "用全等的对应边判断 ③", work: ["$\\because\\triangle AFC\\cong\\triangle AED$（第 2 步已证）", "$\\therefore DE=FC$（全等三角形的对应边相等）", "$\\because FC=FB+BE+CE$，$FB=BE$", "$\\therefore DE=BE+BE+CE$", "$\\therefore DE-BE=BE+CE$，所以 ③ 正确。"], why: "③ 里的 $BE$、$CE$ 都在直线 $BC$ 上，把 $DE$ 换成直线 $BC$ 上的 $FC$ 就能比较。" },
    { title: "算交角，判断 ②", work: ["设 $AC$ 与 $DE$ 相交于点 $P$（图中已标出），$\\angle PAD$ 就是 $\\angle CAD$，$\\angle PDA$ 就是 $\\angle ADE$。", "在 $\\triangle APD$ 中，$\\angle APD=180^\\circ-\\angle CAD-\\angle ADE$（三角形内角和定理）", "$\\because\\angle CAD=2\\angle BAE$（已知）", "$\\because\\angle ADE=\\angle ACB=90^\\circ-\\angle BAC$（① 的结论；直角三角形两个锐角互余）", "$\\therefore\\angle APD=180^\\circ-2\\angle BAE-(90^\\circ-\\angle BAC)$", "$\\therefore\\angle APD=90^\\circ+\\angle BAC-2\\angle BAE$", "只有 $\\angle BAC=2\\angle BAE$ 时，$\\angle APD$ 才等于 $90^\\circ$。", "题目没有给出 $\\angle BAC=2\\angle BAE$，所以 ② 不一定成立，② 错误。"], why: "$AC\\perp DE$ 就是说交角等于 $90^\\circ$，所以把交角算出来看是不是一定等于 $90^\\circ$。" },
    { title: "加上 CD∥AB，判断 ④", work: ["设 $\\angle BAE=x$，则 $\\angle CAD=2x$。", "$\\because AC=AD$", "$\\therefore\\angle ACD=\\angle ADC=\\dfrac{180^\\circ-2x}{2}=90^\\circ-x$（等边对等角；三角形内角和定理）", "$\\because CD\\parallel AB$", "$\\therefore\\angle BAC=\\angle ACD=90^\\circ-x$（两直线平行，内错角相等）", "$\\therefore\\angle EAC=\\angle BAC-\\angle BAE=90^\\circ-x-x=90^\\circ-2x$", "$\\therefore\\angle EAD=\\angle EAC+\\angle CAD=90^\\circ-2x+2x=90^\\circ$", "$\\therefore AE\\perp AD$，所以 ④ 正确。"], why: "要证 $AE\\perp AD$，就要算 $\\angle EAD$。设一个角为 $x$，其余的角都用 $x$ 表示。" },
    { title: "写出结果", work: ["正确结论的序号是 ①③④。"], why: "② 不是一定成立，不能写进去。" }],
  crux: 1, end: [6, "①③④"],
  pitfalls: ["看图觉得 $AC$ 和 $DE$ 差不多垂直，就把 ② 也选上。没有证明出来的结论不能选。", "找不到 2 倍角就做不下去。看到 $2\\angle BAE$ 和直角边 $AB$，要想到沿 $AB$ 翻折。"],
  summary: "题目出现“一个角是另一个角的 2 倍”，又有直角，常把直角三角形沿直角边翻折，拼出 2 倍角后再找全等。",
  figures: [{ svg: "<svg viewBox=\"0 0 430 265\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"95,94.6 41,235 338,235\" fill=\"#e11d48\" fill-opacity=\"0.13\"/><polygon points=\"95,94.6 149,235 369.5,36\" fill=\"#2563eb\" fill-opacity=\"0.13\"/><line x1=\"95\" y1=\"235\" x2=\"338\" y2=\"235\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"95\" y1=\"94.6\" x2=\"95\" y2=\"235\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"95\" y1=\"94.6\" x2=\"149\" y2=\"235\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"95\" y1=\"94.6\" x2=\"338\" y2=\"235\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"95\" y1=\"94.6\" x2=\"369.5\" y2=\"36\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"369.5\" y1=\"36\" x2=\"149\" y2=\"235\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"369.5\" y1=\"36\" x2=\"338\" y2=\"235\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"95\" y1=\"94.6\" x2=\"41\" y2=\"235\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"41\" y1=\"235\" x2=\"95\" y2=\"235\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M103 235L103 227L95 227\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M85.7 118.9A26 26 0 0 0 104.3 118.9\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.8\"/><path d=\"M121 109.6A30 30 0 0 0 124.3 88.3\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.8\"/><text x=\"89\" y=\"86.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"95\" y=\"254\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"346\" y=\"253\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"149\" y=\"254\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">E</text><text x=\"381.5\" y=\"36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"35\" y=\"254\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">F</text><text x=\"222.8\" y=\"157\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">P</text></svg>", caption: "延长 CB 到 F，使 BF＝BE，则 △AFC≌△AED", legend: [{ color: "#e11d48", style: "dash", label: "辅助线 BF 和 AF" }, { color: "#e11d48", style: "fill", label: "△AFC" }, { color: "#2563eb", style: "fill", label: "△AED" }, { color: "#16a34a", style: "mark", label: "相等的角：∠FAE＝∠CAD" }] }] },

"16": { answer: "0",
  knowledge: [
    { name: "负整数指数幂", content: "$a^{-n}=\\dfrac{1}{a^n}$（$a\\ne0$）。指数是 $-1$ 时，结果就是这个数的倒数。" },
    { name: "零指数幂", content: "$a^0=1$（$a\\ne0$），任何不等于 0 的数的 0 次方都是 1。" },
    { name: "绝对值", content: "负数的绝对值是它的相反数，结果不会是负数。" }],
  keys: [
    { q: "−1²⁰²⁵", m: "指数只管 1，不管前面的负号，先算 $1^{2025}$，再加负号。", at: [[1, "$-1^{2025}=-1$"]] },
    { q: "(−1/2)⁻¹", m: "指数是 $-1$，就是求 $-\\dfrac12$ 的倒数。", at: [[1, "$\\left(-\\dfrac12\\right)^{-1}=-2$"]] },
    { q: "|−4|", m: "$-4$ 的绝对值是正数。", at: [[1, "$|-4|=4$"]] },
    { q: "(3.14 − π)⁰", m: "$3.14$ 和 $\\pi$ 不相等，底数不是 0，所以 0 次方等于 1。", at: [[1, "$(3.14-\\pi)^0=1$"]] },
    { q: "− (+2)", m: "减去 $+2$ 就是减 2。", at: [[1, "$-(+2)=-2$"]] }],
  idea: "先把五个部分分别算成一个数，再从左往右相加减。",
  steps: [
    { title: "分别算出每一部分", work: ["$-1^{2025}=-1$（1 的任何次方都是 1，再加前面的负号）", "$\\left(-\\dfrac12\\right)^{-1}=-2$（负整数指数幂，求倒数）", "$|-4|=4$（绝对值的定义）", "$(3.14-\\pi)^0=1$（零指数幂）", "$-(+2)=-2$（去括号）"], why: "五个部分用到的法则不同，分开算不容易错。" },
    { title: "合在一起计算", work: ["原式 $=-1+(-2)+4+1-2$", "$=-3+4+1-2$", "$=1+1-2$", "$=2-2$", "$=0$"], why: "只剩加减法，从左往右一步一步算。" }],
  crux: 1, end: [2, "$=0$"],
  check: "把正数和负数分开加：正数的和是 $4+1=5$，负数的和是 $-1-2-2=-5$，$5$ 与 $-5$ 的和是 0。",
  pitfalls: ["把 $\\left(-\\dfrac12\\right)^{-1}$ 算成 $\\dfrac12$ 或 $2$。负指数是求倒数，不会改变原来的负号。", "把 $(3.14-\\pi)^0$ 算成 0。不等于 0 的数的 0 次方是 1。"],
  summary: "这类混合运算：先把乘方、绝对值、零指数、负指数各算成一个数，再做加减。" },

"17": { answer: "化简得 $6x-9$；当 $x=2$ 时，原式 $=3$",
  knowledge: [
    { name: "平方差公式", content: "$(a+b)(a-b)=a^2-b^2$。两个括号里一项相同、一项相反时用。" },
    { name: "多项式除以单项式", content: "用多项式的每一项分别除以这个单项式，再把所得的商相加。" }],
  keys: [
    { q: "先化简，后求值", m: "要先把式子化到最简，再代入数，不能一开始就代。", at: [[3, "$=6x-9$"]] },
    { q: "(x + 3)(x − 3)", m: "一个加 3，一个减 3，符合平方差公式。", at: [[1, "$(x+3)(x-3)=x^2-3^2=x^2-9$"]] },
    { q: "− (x³ − 6x²) ÷ x", m: "除完以后有两项，前面是减号，去括号时两项都要变号。", at: [[2, "$\\therefore(x^3-6x^2)\\div x=x^2-6x$"], [3, "$=x^2-9-x^2+6x$"]] },
    { q: "x = 2", m: "代入化简后的式子。", at: [[4, "$=6\\times2-9=12-9=3$"]] }],
  idea: "先用平方差公式算乘法，再算除法，然后去括号、合并同类项，最后代入 $x=2$。",
  steps: [
    { title: "算乘法", work: ["$(x+3)(x-3)=x^2-3^2=x^2-9$（平方差公式）"], why: "两个括号里都有 $x$，一个是 $+3$，一个是 $-3$，正好能用平方差公式。" },
    { title: "算除法", work: ["$x^3\\div x=x^2$，$6x^2\\div x=6x$", "$\\therefore(x^3-6x^2)\\div x=x^2-6x$（多项式除以单项式）"], why: "先乘除后加减，所以减号后面的除法要先算完。" },
    { title: "去括号，合并同类项", work: ["原式 $=x^2-9-(x^2-6x)$", "$=x^2-9-x^2+6x$（去括号，括号前是减号，每一项都变号）", "$=6x-9$（$x^2$ 与 $-x^2$ 合并得 0）"], why: "除法的结果有两项，前面又是减号，所以要先加括号再去括号。" },
    { title: "代入求值", work: ["当 $x=2$ 时，原式 $=6\\times2-9=12-9=3$。"], why: "化简以后只剩 $6x-9$，代入计算很简单。" }],
  crux: 3, end: [4, "$=6\\times2-9=12-9=3$"],
  check: "把 $x=2$ 直接代入原式：$(2+3)\\times(2-3)=-5$，$(2^3-6\\times2^2)\\div2=(8-24)\\div2=-8$，$-5-(-8)=3$，结果一样。",
  pitfalls: ["去括号时只给第一项变号，写成 $x^2-9-x^2-6x$，结果就错成 $-6x-9$。"],
  summary: "化简求值：先乘除，减号后面的结果先加括号，再去括号变号，合并后才代入。" },

"18": { answer: "90；垂直的定义；对顶角相等；$\\angle4$；等量代换；$CD$；同位角相等，两直线平行",
  knowledge: [
    { name: "垂直的定义", content: "两条直线相交成 $90^\\circ$ 的角，就说这两条直线互相垂直。由垂直可以得到 $90^\\circ$ 的角。" },
    { name: "对顶角的性质", content: "两条直线相交，对顶角相等。" },
    { name: "平行线的判定", content: "同位角相等，两直线平行。要证两条直线平行时用。" }],
  keys: [
    { q: "GH ⊥ CD", m: "有垂直就有 $90^\\circ$ 的角，$\\angle CHG=90^\\circ$。", at: [[1, "$\\because GH\\perp CD$"]] },
    { q: "∠2 = 30°", m: "从 $\\angle CHG$ 里减去 $\\angle2$，剩下的就是 $\\angle3$。", at: [[1, "$\\therefore\\angle3=\\angle CHG-\\angle2=90^\\circ-30^\\circ=60^\\circ$"]] },
    { q: "∠1 = 60°", m: "只要证出 $\\angle4$ 也是 $60^\\circ$，就能得到 $\\angle1=\\angle4$。", at: [[3, "$\\because\\angle1=60^\\circ$，$\\angle4=60^\\circ$"]] },
    { goal: true, q: "求证：AB ∥ CD", m: "先证一对同位角相等。" }],
  idea: "先由垂直求出 $\\angle3$，再由对顶角得到 $\\angle4$，最后说明同位角 $\\angle1$ 和 $\\angle4$ 相等。",
  steps: [
    { title: "由垂直求 ∠3（第 1、2 空）", work: ["$\\because GH\\perp CD$（已知）", "$\\therefore\\angle CHG=90^\\circ$（垂直的定义）", "$\\because\\angle2=30^\\circ$（已知）", "$\\therefore\\angle3=\\angle CHG-\\angle2=90^\\circ-30^\\circ=60^\\circ$"], why: "图中 $\\angle CHG$ 由 $\\angle3$ 和 $\\angle2$ 拼成，知道总数和其中一个，就能求另一个。" },
    { title: "由对顶角求 ∠4（第 3 空）", work: ["$\\because$ 直线 $CD$ 与直线 $EF$ 相交于点 $H$", "$\\therefore\\angle4=\\angle3=60^\\circ$（对顶角相等）"], why: "$\\angle3$ 和 $\\angle4$ 在交点 $H$ 的两侧，一个在左下，一个在右上，是对顶角。" },
    { title: "证平行（第 4～7 空）", work: ["$\\because\\angle1=60^\\circ$，$\\angle4=60^\\circ$", "$\\therefore\\angle1=\\angle4$（等量代换）", "$\\therefore AB\\parallel CD$（同位角相等，两直线平行）"], why: "$\\angle1$ 在 $AB$ 上方、$EF$ 右侧，$\\angle4$ 在 $CD$ 上方、$EF$ 右侧，位置相同，是同位角。" }],
  crux: 2, end: [3, "$\\therefore AB\\parallel CD$"],
  pitfalls: ["最后一空写成“两直线平行，同位角相等”。这里是由角相等推出平行，要写“同位角相等，两直线平行”。"],
  summary: "证平行的填空题：角推平行用“判定”，平行推角用“性质”，看清哪个在前、哪个在后。" },

"19": { answer: "选 ①（选 ③ 也可以），理由见步骤：先证 $\\triangle ABC\\cong\\triangle DEF$，得 $BC=EF$，所以 $BE=CF$",
  knowledge: [
    { name: "平行线的性质", content: "两直线平行，同位角相等。" },
    { name: "全等三角形的判定（AAS、ASA）", content: "两角和其中一角的对边分别相等（AAS），或两角和它们的夹边分别相等（ASA），这两个三角形全等。" },
    { name: "全等三角形的性质", content: "全等三角形的对应边相等、对应角相等。" }],
  keys: [
    { q: "AB ∥ DE", m: "平行线给出一对相等的角：$\\angle B=\\angle DEF$。", at: [[1, "$\\because AB\\parallel DE$"]] },
    { q: "AB = DE", m: "这是一组对应边相等。", at: [[2, "$AB=DE$"]] },
    { q: "① AC ∥ DF", m: "又一组平行线，再给出一对相等的角：$\\angle ACB=\\angle F$。", at: [[1, "$\\because AC\\parallel DF$"]] },
    { q: "点 B，E，C，F 在一条直线上", m: "$BC$ 和 $EF$ 有一段公共部分 $EC$，相等的线段减去同一段，剩下的也相等。", at: [[3, "$\\therefore BC-EC=EF-EC$"]] },
    { goal: true, q: "BE = CF", m: "$BE$、$CF$ 分别是 $BC$、$EF$ 去掉 $EC$ 剩下的部分，所以先证 $BC=EF$。" }],
  idea: "选 ①。由两组平行线得到两对相等的角，加上 $AB=DE$，证 $\\triangle ABC\\cong\\triangle DEF$，得 $BC=EF$，再减去公共的 $EC$。",
  steps: [
    { title: "由两组平行线得两对角相等", work: ["选择 ① $AC\\parallel DF$。", "$\\because AB\\parallel DE$", "$\\therefore\\angle B=\\angle DEF$（两直线平行，同位角相等）", "$\\because AC\\parallel DF$", "$\\therefore\\angle ACB=\\angle F$（两直线平行，同位角相等）"], why: "已知和所选的条件都有平行，平行线的作用就是给出相等的角。" },
    { title: "证 △ABC≌△DEF", work: ["在 $\\triangle ABC$ 和 $\\triangle DEF$ 中：", "$\\angle B=\\angle DEF$，$\\angle ACB=\\angle F$，$AB=DE$", "$\\therefore\\triangle ABC\\cong\\triangle DEF$（AAS）"], why: "已经有两对角和一组边相等，$AB$ 是 $\\angle ACB$ 的对边，$DE$ 是 $\\angle F$ 的对边，正好用 AAS。" },
    { title: "由 BC＝EF 得 BE＝CF", work: ["$\\therefore BC=EF$（全等三角形的对应边相等）", "$\\therefore BC-EC=EF-EC$（等式两边同时减去 $EC$）", "$\\therefore BE=CF$"], why: "$BE$ 和 $CF$ 不是三角形的边，要用 $BC$、$EF$ 减去公共部分 $EC$ 得到。" },
    { title: "选 ③ 时怎样证全等", work: ["若选 ③ $\\angle A=\\angle D$，在 $\\triangle ABC$ 和 $\\triangle DEF$ 中：", "$\\angle A=\\angle D$，$AB=DE$，$\\angle B=\\angle DEF$", "$\\therefore\\triangle ABC\\cong\\triangle DEF$（ASA），后面和第 3 步相同。"], why: "考试时写出一种就可以，这一步是另一种选法。" }],
  crux: 2, end: [3, "$\\therefore BE=CF$"],
  pitfalls: ["选 ② $AC=DF$。这时相等的是两边和其中一边的对角（$\\angle B$ 是 $AC$ 的对角），两边和一边的对角相等不能证明全等。", "证完全等就直接写 $BE=CF$，漏掉“减去公共的 $EC$”这一步。"],
  summary: "要证的两条线段在同一直线上、又有公共部分时，先证较长的两条线段相等，再减去公共部分。" },

"20(1)": { answer: "$\\dfrac{1}{9}$；$\\dfrac{4}{9}$；$\\dfrac{2}{9}$",
  knowledge: [{ name: "等可能事件的概率", content: "所有结果出现的机会相同，一共有 $n$ 种结果，事件 $A$ 占其中 $m$ 种，那么 $P(A)=\\dfrac{m}{n}$。" }],
  keys: [
    { q: "获得一次翻奖牌的机会", m: "从 9 张牌里翻 1 张，每张被翻到的机会相同，一共有 9 种结果。", at: [[1, "一共有 9 张奖牌"]] },
    { q: "“谢谢惠顾”不得奖", m: "求不获奖的概率，就数“谢谢惠顾”有几张。", at: [[1, "“谢谢惠顾”有 2 张"]] },
    { q: "20 元有 4 张，100 元有 1 张", src: "数题图中的图 2", m: "各种奖品的张数就是概率的分子。", at: [[1, "100 元有 1 张"], [1, "20 元有 4 张"]] }],
  idea: "先数图 2 里每种奖品有几张，再分别除以总张数 9。",
  steps: [
    { title: "数每种奖牌的张数", work: ["一共有 9 张奖牌，每张被翻到的机会相同。", "图 2 中，100 元有 1 张，20 元有 4 张，“谢谢惠顾”有 2 张（10 元、50 元各 1 张）。"], why: "求概率要先知道一共有几种结果，所求的占几种。" },
    { title: "写出概率", work: ["$P(\\text{100 元})=\\dfrac{1}{9}$", "$P(\\text{20 元})=\\dfrac{4}{9}$", "$P(\\text{不获奖})=\\dfrac{2}{9}$"], why: "分母都是总张数 9，分子是这种奖牌的张数。" }],
  crux: 1, end: [2, "$P(\\text{不获奖})=\\dfrac{2}{9}$"],
  check: "100 元、20 元、“谢谢惠顾”、10 元、50 元的张数加起来是 $1+4+2+1+1=9$，正好是总张数，没有漏数。",
  pitfalls: ["漏数 20 元的牌。20 元在图 2 的右上、左中、右中、左下各有一张，共 4 张。"],
  summary: "翻牌求概率：先数总张数，再数所求的张数，相除。",
  figures: [{ svg: "<svg viewBox=\"0 0 360 196\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"14\" width=\"80\" height=\"56\" fill=\"#6b7280\" fill-opacity=\"0.18\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"100\" y=\"47\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">谢谢惠顾</text><rect x=\"140\" y=\"14\" width=\"80\" height=\"56\" fill=\"#ffffff\" fill-opacity=\"1\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"180\" y=\"47\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">10元</text><rect x=\"220\" y=\"14\" width=\"80\" height=\"56\" fill=\"#2563eb\" fill-opacity=\"0.18\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"260\" y=\"47\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">20元</text><rect x=\"60\" y=\"70\" width=\"80\" height=\"56\" fill=\"#2563eb\" fill-opacity=\"0.18\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"100\" y=\"103\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">20元</text><rect x=\"140\" y=\"70\" width=\"80\" height=\"56\" fill=\"#e11d48\" fill-opacity=\"0.18\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"180\" y=\"103\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">100元</text><rect x=\"220\" y=\"70\" width=\"80\" height=\"56\" fill=\"#2563eb\" fill-opacity=\"0.18\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"260\" y=\"103\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">20元</text><rect x=\"60\" y=\"126\" width=\"80\" height=\"56\" fill=\"#2563eb\" fill-opacity=\"0.18\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"100\" y=\"159\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">20元</text><rect x=\"140\" y=\"126\" width=\"80\" height=\"56\" fill=\"#16a34a\" fill-opacity=\"0.18\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"180\" y=\"159\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">50元</text><rect x=\"220\" y=\"126\" width=\"80\" height=\"56\" fill=\"#6b7280\" fill-opacity=\"0.18\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"260\" y=\"159\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">谢谢惠顾</text></svg>", caption: "图 2 的 9 张奖牌，按奖品分类涂色", legend: [{ color: "#e11d48", style: "fill", label: "100 元：1 张" }, { color: "#2563eb", style: "fill", label: "20 元：4 张" }, { color: "#6b7280", style: "fill", label: "谢谢惠顾：2 张" }, { color: "#16a34a", style: "fill", label: "50 元：1 张" }] }] },

"20(2)": { answer: "200 人",
  knowledge: [{ name: "用概率估计人数", content: "某种结果出现的次数大约等于总次数乘这种结果的概率。" }],
  keys: [
    { q: "1800 名顾客参与抽奖", m: "一共翻了 1800 次奖牌，这是总次数。", at: [[2, "$1800\\times\\dfrac19=200$"]] },
    { q: "抽到 50 元消费券", m: "先求翻到 50 元的概率。", at: [[1, "50 元的有 1 张"]] },
    { goal: true, q: "大约有多少人", m: "用总人数乘概率。" }],
  idea: "先求抽到 50 元的概率，再乘总人数 1800。",
  steps: [
    { title: "求抽到 50 元的概率", work: ["图 2 的 9 张奖牌中，50 元的有 1 张。", "$\\therefore P(\\text{50 元})=\\dfrac19$"], why: "要估计人数，先要知道每个人抽到 50 元的可能性有多大。" },
    { title: "估计人数", work: ["$1800\\times\\dfrac19=200$（人）", "答：抽到 50 元消费券的大约有 200 人。"], why: "平均每 9 个人里大约有 1 个人抽到 50 元，所以用总人数乘概率。" }],
  crux: 2, end: [2, "$1800\\times\\dfrac19=200$"],
  pitfalls: ["写成“一定有 200 人”。这是用概率估计的，只能说“大约有 200 人”。"],
  summary: "估计人数：总人数 $\\times$ 概率，结论里写上“大约”。" },

"21(1)": { answer: "$21.7$ 米",
  knowledge: [{ name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。知道斜边和一条直角边，求另一条直角边时，用斜边的平方减去直角边的平方。" }],
  keys: [
    { q: "BC 的长为 15 米", m: "$BC$ 是水平的，$AD$ 是竖直的，$BC$ 是直角三角形 $ABC$ 的一条直角边。", at: [[1, "$\\therefore AC^2=AB^2-BC^2=25^2-15^2=400$"]] },
    { q: "风筝线 AB 的长为 25 米", m: "$AB$ 对着直角 $\\angle ACB$，是斜边。", at: [[1, "$\\therefore AC^2=AB^2-BC^2=25^2-15^2=400$"]] },
    { q: "手到地面的距离为 1.7 米", m: "手和点 $C$ 一样高，所以 $CD=1.7$ 米。", at: [[2, "$\\therefore CD=1.7$"]] },
    { goal: true, q: "风筝离地面的垂直高度 AD", m: "$AD$ 分成 $AC$ 和 $CD$ 两段，分别求出来再相加。" }],
  idea: "$AD=AC+CD$。$CD$ 就是手到地面的距离，$AC$ 用勾股定理求。",
  steps: [
    { title: "在直角三角形 ABC 中求 AC", work: ["由图可知 $\\angle ACB=90^\\circ$。", "$\\therefore AC^2=AB^2-BC^2=25^2-15^2=400$（勾股定理）", "$\\because 20^2=400$，$AC>0$", "$\\therefore AC=20$（米）"], why: "图上 $C$ 处标了直角，又知道斜边 $AB$ 和直角边 $BC$，所以用勾股定理。" },
    { title: "加上手到地面的距离", work: ["$\\because BC$ 是水平的，手到地面的距离是 1.7 米", "$\\therefore CD=1.7$（米）", "$\\therefore AD=AC+CD=20+1.7=21.7$（米）", "答：风筝离地面的垂直高度 $AD$ 是 21.7 米。"], why: "$AC$ 只是风筝比手高出的部分，离地面的高度还要加上手的高度。" }],
  crux: 1, end: [2, "$\\therefore AD=AC+CD=20+1.7=21.7$"],
  pitfalls: ["求出 $AC=20$ 就当成最后答案，忘了加手到地面的 1.7 米。", "把 $AB$ 当成直角边，算成 $25^2+15^2$。$AB$ 对着直角，是斜边。"],
  summary: "实际问题里求高度：先在直角三角形中用勾股定理求出一段，再看要不要加上人的高度。" },

"21(2)": { answer: "回收 8 米的风筝线",
  knowledge: [{ name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。知道两条直角边，可以求斜边。" }],
  keys: [
    { q: "沿 AD 方向下降了 12 米", m: "风筝从点 $A$ 竖直向下移动 12 米，高出手的部分 $AC$ 少了 12 米。", at: [[1, "$\\therefore A'C=AC-AA'=20-12=8$"]] },
    { q: "BC 的长度保持不变", m: "$BC$ 还是 15 米，直角三角形的这条直角边没有变。", at: [[2, "$\\therefore A'B^2=A'C^2+BC^2=8^2+15^2=289$"]] },
    { q: "$AC=20$ 米，$AB=25$ 米", src: "第 (1) 问的结论和大题干", m: "$AC$ 用来求下降后的高度，$AB$ 是原来的线长。", at: [[1, "$\\therefore A'C=AC-AA'=20-12=8$"], [3, "$25-17=8$"]] },
    { goal: true, q: "要回收多少米的风筝线", m: "回收的长度等于原来的线长减去下降后的线长。" }],
  idea: "先求风筝下降后比手高多少，再用勾股定理求下降后的线长，最后用原来的 25 米去减。",
  steps: [
    { title: "求下降后风筝比手高多少", work: ["设风筝下降后在点 $A'$ 处（图中红点），$AA'=12$ 米。", "由第 (1) 问，$AC=20$ 米。", "$\\therefore A'C=AC-AA'=20-12=8$（米）"], why: "风筝沿竖直方向下降，变短的是竖直的直角边。" },
    { title: "求下降后的线长", work: ["在直角三角形 $A'BC$ 中，$\\angle A'CB=90^\\circ$，$BC=15$ 米。", "$\\therefore A'B^2=A'C^2+BC^2=8^2+15^2=289$（勾股定理）", "$\\because 17^2=289$，$A'B>0$", "$\\therefore A'B=17$（米）"], why: "下降后线拉直仍是斜边，两条直角边都知道了，可以求斜边。" },
    { title: "求回收的长度", work: ["$25-17=8$（米）", "答：要回收 8 米的风筝线。"], why: "线变短了多少，就要收回多少。" }],
  crux: 1, end: [3, "$25-17=8$"],
  pitfalls: ["以为风筝下降 12 米，线就收回 12 米。线是斜的，要分别求出前后两个线长再相减。"],
  summary: "一条直角边不变、另一条变化时，分别用勾股定理求前后两条斜边，再相减。",
  figures: [{ svg: "<svg viewBox=\"0 0 360 282\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"40\" y1=\"249.8\" x2=\"320\" y2=\"249.8\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"237.5\" y1=\"22\" x2=\"80\" y2=\"232\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"237.5\" y1=\"22\" x2=\"237.5\" y2=\"249.8\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"80\" y1=\"232\" x2=\"237.5\" y2=\"232\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"237.5\" y1=\"148\" x2=\"80\" y2=\"232\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M229.5 232L229.5 224L237.5 224\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M245.5 249.8L245.5 241.8L237.5 241.8\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><circle cx=\"237.5\" cy=\"148\" r=\"3\" fill=\"#e11d48\"/><text x=\"250.5\" y=\"24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"68\" y=\"237\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"251.5\" y=\"237\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"237.5\" y=\"268.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"253.5\" y=\"152\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">A′</text><text x=\"144.8\" y=\"121\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">25</text><text x=\"158.8\" y=\"227\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">15</text><text x=\"251.5\" y=\"90\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">12</text><text x=\"248.5\" y=\"195\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#2563eb\">8</text><text x=\"162.8\" y=\"182\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">17</text></svg>", caption: "风筝从 A 下降 12 米到 A′，线长由 25 米变成 17 米（单位：米）", legend: [{ color: "#e11d48", style: "dash", label: "下降后的风筝线 A′B" }, { color: "#2563eb", style: "mark", label: "A′C＝8 米" }] }] },

"22(1)": { answer: "画法：$A_1$、$B_1$、$C_1$ 分别在直线 $l$ 右侧 5 格、2 格、1 格处，与 $A$、$B$、$C$ 同高，顺次连接得 $\\triangle A_1B_1C_1$（见图解）",
  knowledge: [{ name: "轴对称的性质", content: "对称点的连线被对称轴垂直平分，也就是两个对称点在对称轴的两侧，到对称轴的距离相等。在网格里画对称图形时，数格子找对称点。" }],
  keys: [
    { q: "都在正方形的格点上", m: "点到直线 $l$ 的距离可以直接数格子。", at: [[1, "点 $A$ 在 $l$ 左侧 5 格"]] },
    { q: "关于直线 l 的对称图形", m: "每个点和它的对称点到 $l$ 的格数相同，而且在同一条横线上。", at: [[1, "在 $l$ 右侧 5 格处标 $A_1$"], [2, "得到 $\\triangle A_1B_1C_1$"]] }],
  idea: "先画出三个顶点的对称点，再把它们连成三角形。",
  steps: [
    { title: "数格子，找三个对称点", work: ["点 $A$ 在 $l$ 左侧 5 格，沿 $A$ 所在的横线，在 $l$ 右侧 5 格处标 $A_1$。", "点 $B$ 在 $l$ 左侧 2 格，沿 $B$ 所在的横线，在 $l$ 右侧 2 格处标 $B_1$。", "点 $C$ 在 $l$ 左侧 1 格，沿 $C$ 所在的横线，在 $l$ 右侧 1 格处标 $C_1$。"], why: "直线 $l$ 是竖直的，和 $l$ 垂直的方向就是网格的横线，所以沿横线数格子。" },
    { title: "顺次连接", work: ["用直尺连接 $A_1B_1$、$B_1C_1$、$C_1A_1$，得到 $\\triangle A_1B_1C_1$（图中红色三角形）。", "$\\triangle A_1B_1C_1$ 就是所求作的三角形。"], why: "三角形由三个顶点决定，顶点找对了，三角形就画对了。" }],
  crux: 1, end: [2, "$\\triangle A_1B_1C_1$ 就是所求作的三角形"],
  pitfalls: ["从图的边框数格子。要从直线 $l$ 开始数，左边几格，右边就几格。"],
  summary: "网格里画轴对称图形：每个顶点沿垂直于对称轴的方向数格子，在另一侧数出同样的格数，再连线。",
  figures: [{ svg: "<svg viewBox=\"0 0 360 318\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"42\" y1=\"306\" x2=\"42\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"65\" y1=\"306\" x2=\"65\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"88\" y1=\"306\" x2=\"88\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"111\" y1=\"306\" x2=\"111\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"134\" y1=\"306\" x2=\"134\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"157\" y1=\"306\" x2=\"157\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"180\" y1=\"306\" x2=\"180\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"203\" y1=\"306\" x2=\"203\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"226\" y1=\"306\" x2=\"226\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"249\" y1=\"306\" x2=\"249\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"272\" y1=\"306\" x2=\"272\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"295\" y1=\"306\" x2=\"295\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"318\" y1=\"306\" x2=\"318\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"306\" x2=\"318\" y2=\"306\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"283\" x2=\"318\" y2=\"283\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"260\" x2=\"318\" y2=\"260\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"237\" x2=\"318\" y2=\"237\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"214\" x2=\"318\" y2=\"214\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"191\" x2=\"318\" y2=\"191\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"168\" x2=\"318\" y2=\"168\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"145\" x2=\"318\" y2=\"145\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"122\" x2=\"318\" y2=\"122\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"99\" x2=\"318\" y2=\"99\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"76\" x2=\"318\" y2=\"76\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"53\" x2=\"318\" y2=\"53\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"30\" x2=\"318\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"180\" y1=\"13.9\" x2=\"180\" y2=\"306\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"190\" y=\"21.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">l</text><polygon points=\"65,191 134,237 157,76\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><text x=\"55\" y=\"189\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"138\" y=\"254\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"153\" y=\"69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><polygon points=\"295,191 226,237 203,76\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><line x1=\"65\" y1=\"191\" x2=\"295\" y2=\"191\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"134\" y1=\"237\" x2=\"226\" y2=\"237\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"157\" y1=\"76\" x2=\"203\" y2=\"76\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><text x=\"308\" y=\"189\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">A<tspan dy=\"4\" font-size=\"11\">1</tspan></text><text x=\"226\" y=\"254\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">B<tspan dy=\"4\" font-size=\"11\">1</tspan></text><text x=\"213\" y=\"69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">C<tspan dy=\"4\" font-size=\"11\">1</tspan></text></svg>", caption: "△ABC 关于直线 l 的对称图形 △A₁B₁C₁", legend: [{ color: "#e11d48", style: "solid", label: "所作的 △A₁B₁C₁" }, { color: "#2563eb", style: "dash", label: "对称点的连线，被 l 垂直平分" }] }] },

"22(2)": { answer: "$11.5$",
  knowledge: [{ name: "网格中求三角形面积（割补法）", content: "三角形的边是斜的、不好直接量底和高时，用一个长方形把它框住，用长方形的面积减去周围几个直角三角形的面积。" }],
  keys: [
    { q: "每个小正方形的边长为 1", m: "数几格，长度就是几。", at: [[1, "宽 4 格，高 7 格"], [2, "直角边是 5 和 4"]] },
    { goal: true, q: "△ABC 的面积", m: "三条边都是斜的，直接求底和高很难，要用长方形去减。" }],
  idea: "用一个长方形框住 $\\triangle ABC$，再减去三个角上的直角三角形。",
  steps: [
    { title: "画长方形，求它的面积", work: ["沿网格线画长方形 $MNQC$ 框住 $\\triangle ABC$（图中红色虚线），$M$ 是左上角的顶点，$N$ 是左下角的顶点，$Q$ 是右下角的顶点，$C$ 正好是右上角的顶点。", "长方形宽 4 格，高 7 格，面积是 $4\\times7=28$。"], why: "$\\triangle ABC$ 的三条边都不在网格线上，框住以后，周围多出来的都是直角边在网格线上的三角形。" },
    { title: "求周围三个直角三角形的面积", work: ["左上角 $\\triangle AMC$（蓝色）：直角边是 5 和 4，面积是 $\\dfrac12\\times5\\times4=10$。", "左下角 $\\triangle ANB$（绿色）：直角边是 2 和 3，面积是 $\\dfrac12\\times2\\times3=3$。", "右下角 $\\triangle BQC$（红色）：直角边是 1 和 7，面积是 $\\dfrac12\\times1\\times7=3.5$。"], why: "这三个三角形的直角边都能数格子得到。" },
    { title: "相减", work: ["$\\triangle ABC$ 的面积 $=28-10-3-3.5=11.5$。"], why: "长方形去掉三个角上的三角形，剩下的就是 $\\triangle ABC$。" }],
  crux: 1, end: [3, "$=28-10-3-3.5=11.5$"],
  pitfalls: ["算直角三角形面积时忘了乘 $\\dfrac12$，减得太多。"],
  summary: "网格中的斜三角形：长方形面积减去周围直角三角形的面积。",
  figures: [{ svg: "<svg viewBox=\"0 0 360 280\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"90\" y1=\"276\" x2=\"90\" y2=\"6\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"120\" y1=\"276\" x2=\"120\" y2=\"6\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"150\" y1=\"276\" x2=\"150\" y2=\"6\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"180\" y1=\"276\" x2=\"180\" y2=\"6\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"210\" y1=\"276\" x2=\"210\" y2=\"6\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"240\" y1=\"276\" x2=\"240\" y2=\"6\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"270\" y1=\"276\" x2=\"270\" y2=\"6\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"90\" y1=\"276\" x2=\"270\" y2=\"276\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"90\" y1=\"246\" x2=\"270\" y2=\"246\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"90\" y1=\"216\" x2=\"270\" y2=\"216\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"90\" y1=\"186\" x2=\"270\" y2=\"186\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"90\" y1=\"156\" x2=\"270\" y2=\"156\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"90\" y1=\"126\" x2=\"270\" y2=\"126\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"90\" y1=\"96\" x2=\"270\" y2=\"96\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"90\" y1=\"66\" x2=\"270\" y2=\"66\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"90\" y1=\"36\" x2=\"270\" y2=\"36\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"90\" y1=\"6\" x2=\"270\" y2=\"6\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"270\" y1=\"6\" x2=\"270\" y2=\"276\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"280\" y=\"18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">l</text><polygon points=\"120,36 120,186 240,36\" fill=\"#2563eb\" fill-opacity=\"0.16\"/><polygon points=\"120,246 120,186 210,246\" fill=\"#16a34a\" fill-opacity=\"0.18\"/><polygon points=\"240,246 210,246 240,36\" fill=\"#e11d48\" fill-opacity=\"0.14\"/><polygon points=\"120,186 210,246 240,36\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"120\" y1=\"36\" x2=\"120\" y2=\"246\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"120\" y1=\"246\" x2=\"240\" y2=\"246\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"240\" y1=\"246\" x2=\"240\" y2=\"36\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"240\" y1=\"36\" x2=\"120\" y2=\"36\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><text x=\"109\" y=\"191\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"210\" y=\"265\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"251\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"110\" y=\"33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">M</text><text x=\"110\" y=\"263\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">N</text><text x=\"252\" y=\"262\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">Q</text></svg>", caption: "用长方形 MNQC 框住 △ABC，减去三个角上的直角三角形", legend: [{ color: "#e11d48", style: "dash", label: "长方形 MNQC" }, { color: "#2563eb", style: "fill", label: "△AMC，面积 10" }, { color: "#16a34a", style: "fill", label: "△ANB，面积 3" }, { color: "#e11d48", style: "fill", label: "△BQC，面积 3.5" }] }] },

"22(3)": { answer: "连接 $AC_1$，与直线 $l$ 的交点就是点 $P$（见图解）",
  knowledge: [
    { name: "轴对称的性质", content: "对称轴上的任意一点到两个对称点的距离相等。" },
    { name: "两点之间，线段最短", content: "连接两点的所有线中，线段最短。求两条线段的和最小时，先把它们接成一条线段。" }],
  keys: [
    { q: "在直线 l 上求作一点 P", m: "点 $P$ 在对称轴 $l$ 上，所以 $PC=PC_1$。", at: [[1, "$\\therefore PC=PC_1$"]] },
    { q: "距离之和最小", m: "要让 $PA+PC$ 最小，想到“两点之间，线段最短”。", at: [[2, "两点之间，线段最短"]] },
    { q: "保留作图痕迹", m: "连接用的线段 $AC_1$ 不能擦掉。", at: [[2, "连接 $AC_1$"]] }],
  idea: "点 $A$ 和点 $C$ 在 $l$ 的同一侧，先用第 (1) 问画出的对称点 $C_1$ 代替 $C$，把点换到 $l$ 的另一侧，再连线段。",
  steps: [
    { title: "把 PC 换成 PC₁", work: ["先在 $l$ 上任意取一点 $P$，连接 $PA$、$PC$、$PC_1$。", "$\\because$ 点 $C$ 与点 $C_1$ 关于直线 $l$ 对称，点 $P$ 在 $l$ 上", "$\\therefore PC=PC_1$（轴对称的性质）", "$\\therefore PA+PC=PA+PC_1$"], why: "$A$、$C$ 在 $l$ 的同一侧，线段 $AC$ 和 $l$ 不相交，不能直接连线找点 $P$，所以要用另一侧的 $C_1$ 代替 $C$。" },
    { title: "连线段，定点 P", work: ["连接 $AC_1$（图中红色虚线），交直线 $l$ 于点 $P$。", "这时 $PA+PC_1=AC_1$，$PA+PC_1$ 最小（两点之间，线段最短），所以 $PA+PC$ 也最小。", "点 $P$ 就是所求作的点。"], why: "$A$ 和 $C_1$ 在 $l$ 的两侧，线段 $AC_1$ 一定和 $l$ 相交。" }],
  crux: 1, end: [2, "点 $P$ 就是所求作的点"],
  check: "也可以连接 $A_1C$，它和 $l$ 的交点是同一个点 $P$，因为线段 $AC_1$ 和线段 $A_1C$ 关于 $l$ 对称。",
  pitfalls: ["连接 $AC$ 并延长与 $l$ 相交，把这个交点当成 $P$。这个点到 $A$、$C$ 的距离之和不是最小的。"],
  summary: "两点在直线同侧，求距离之和最小：先作其中一个点的对称点，再连接另一个点，和直线的交点就是所求。",
  figures: [{ svg: "<svg viewBox=\"0 0 360 318\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"42\" y1=\"306\" x2=\"42\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"65\" y1=\"306\" x2=\"65\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"88\" y1=\"306\" x2=\"88\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"111\" y1=\"306\" x2=\"111\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"134\" y1=\"306\" x2=\"134\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"157\" y1=\"306\" x2=\"157\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"180\" y1=\"306\" x2=\"180\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"203\" y1=\"306\" x2=\"203\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"226\" y1=\"306\" x2=\"226\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"249\" y1=\"306\" x2=\"249\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"272\" y1=\"306\" x2=\"272\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"295\" y1=\"306\" x2=\"295\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"318\" y1=\"306\" x2=\"318\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"306\" x2=\"318\" y2=\"306\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"283\" x2=\"318\" y2=\"283\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"260\" x2=\"318\" y2=\"260\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"237\" x2=\"318\" y2=\"237\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"214\" x2=\"318\" y2=\"214\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"191\" x2=\"318\" y2=\"191\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"168\" x2=\"318\" y2=\"168\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"145\" x2=\"318\" y2=\"145\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"122\" x2=\"318\" y2=\"122\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"99\" x2=\"318\" y2=\"99\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"76\" x2=\"318\" y2=\"76\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"53\" x2=\"318\" y2=\"53\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"42\" y1=\"30\" x2=\"318\" y2=\"30\" stroke=\"#9ca3af\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/><line x1=\"180\" y1=\"13.9\" x2=\"180\" y2=\"306\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"190\" y=\"21.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">l</text><polygon points=\"65,191 134,237 157,76\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><text x=\"55\" y=\"189\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"138\" y=\"254\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"153\" y=\"69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><line x1=\"65\" y1=\"191\" x2=\"203\" y2=\"76\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"157\" y1=\"76\" x2=\"180\" y2=\"95.2\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><circle cx=\"203\" cy=\"76\" r=\"3\" fill=\"#e11d48\"/><text x=\"215\" y=\"69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">C<tspan dy=\"4\" font-size=\"11\">1</tspan></text><circle cx=\"180\" cy=\"95.2\" r=\"3.6\" fill=\"#e11d48\"/><text x=\"192\" y=\"110.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">P</text></svg>", caption: "连接 AC₁，与直线 l 的交点就是点 P", legend: [{ color: "#e11d48", style: "dash", label: "线段 AC₁" }, { color: "#2563eb", style: "solid", label: "PC，长度等于 PC₁" }] }] },

"23(1)": { answer: "时间",
  knowledge: [{ name: "自变量与因变量", content: "两个变量中，一个主动变化，另一个跟着变化。主动变化的叫自变量，跟着变化的叫因变量。图象中横轴一般表示自变量。" }],
  keys: [{ q: "所用的时间与出发地距离的关系", m: "两个变量是时间和距离，时间一变，距离就跟着变。", at: [[1, "距离随着时间的变化而变化"]] }],
  idea: "看横轴表示什么，横轴上的量就是自变量。",
  steps: [{ title: "看横轴", work: ["图中横轴表示时间，纵轴表示距出发地的距离。", "距离随着时间的变化而变化，所以自变量是时间。"], why: "自变量是主动变化的那个量。" }],
  end: [1, "自变量是时间"],
  pitfalls: ["写成“距离”。距离是跟着时间变化的，它是因变量。"],
  summary: "从图象找自变量：看横轴写的是什么。" },

"23(2)": { answer: "1500；4",
  knowledge: [{ name: "从图象读信息", content: "图象上的点，横坐标是时间，纵坐标是这个时刻距出发地的距离。水平的一段表示时间在走、距离不变，也就是停着不动。" }],
  keys: [
    { q: "派送点", src: "题图右上方的点", m: "派送点对应的纵坐标，就是出发地到派送点的距离。", at: [[1, "纵坐标是 1500"]] },
    { q: "停留了", m: "停留时距离不变，要找图象中水平的一段。", at: [[2, "水平的一段从第 8 分钟到第 12 分钟"]] }],
  idea: "第一空看终点的纵坐标，第二空看水平线段有多长时间。",
  steps: [
    { title: "看终点的高度", work: ["图象的最后一个点是派送点，纵坐标是 1500。", "所以出发地到派送点的距离是 1500 米。"], why: "纵轴表示的就是距出发地的距离。" },
    { title: "看水平的一段", work: ["水平的一段从第 8 分钟到第 12 分钟，距离一直是 600 米。", "$12-8=4$（分钟）", "所以小李在便利店停留了 4 分钟。"], why: "在便利店取包裹时人没有走，距离不变，图象是水平的。" }],
  crux: 2, end: [2, "$12-8=4$"],
  pitfalls: ["第二空写成 12。12 是离开便利店的时刻，停留的时间要用 12 减去到达便利店的时刻 8。"],
  summary: "读行程图象：高低看距离，水平段表示停留，停留时间用两个时刻相减。" },

"23(3)": { answer: "450",
  knowledge: [{ name: "速度公式", content: "速度 $=$ 路程 $\\div$ 时间。在行程图象里，每一段的路程等于两端纵坐标的差，时间等于两端横坐标的差。" }],
  keys: [
    { q: "整个送快递的过程中", m: "行驶的三段都要算，包括折回的那一段。", at: [[1, "折回便利店：$(1200-600)\\div(8-6)=300$"]] },
    { q: "最快速度", m: "三个速度比较大小，取最大的。", at: [[2, "$450>300>200$"]] }],
  idea: "分别算出三段行驶的速度，再比较大小。",
  steps: [
    { title: "算每一段的速度", work: ["出发到第 6 分钟：$1200\\div6=200$（米/分钟）", "折回便利店：$(1200-600)\\div(8-6)=300$（米/分钟）", "离开便利店到派送点：$(1500-600)\\div(14-12)=450$（米/分钟）"], why: "图象有三段倾斜的线段，表示小李行驶了三段，每段速度不同。" },
    { title: "比较大小", work: ["$450>300>200$", "所以最快速度是 450 米/分钟。"], why: "题目问的是最快速度，取三个数中最大的。" }],
  crux: 1, end: [2, "$450>300>200$"],
  check: "图象中最后一段最陡，说明这一段的速度最快，和计算结果一致。",
  pitfalls: ["算最后一段时用 $1500\\div14$。这一段是从 600 米走到 1500 米，只走了 900 米，用了 2 分钟。"],
  summary: "求每段速度：用这一段的距离差除以时间差，线段越陡，速度越快。" },

"23(4)": { answer: "$4.5$ 分钟或 $7$ 分钟或 $\\dfrac{38}{3}$ 分钟",
  knowledge: [{ name: "行程图象中的分段计算", content: "时间 $=$ 路程 $\\div$ 速度。同一个距离可能在几段上都出现，每一段都要算。" }],
  keys: [
    { q: "距离派送点 600 米", m: "图象的纵轴是距出发地的距离，要先换算：距派送点 600 米，就是距出发地 900 米。", at: [[1, "$1500-600=900$"]] },
    { q: "1500 米", src: "第 (2) 问的结论", m: "出发地到派送点一共 1500 米。", at: [[1, "$1500-600=900$"]] },
    { q: "200、300、450 米/分钟", src: "第 (3) 问算出的三段速度", m: "知道每段的速度，就能求出走到 900 米处用的时间。", at: [[2, "$900\\div200=4.5$"], [3, "$(1200-900)\\div300=1$"], [4, "$(900-600)\\div450=\\dfrac23$"]] },
    { goal: true, q: "小李所用时间", m: "从出发时开始算，所有符合的时刻都要写。" }],
  idea: "先换算成距出发地 900 米，再看图象在哪几段上经过 900 米，每段分别求时间。",
  steps: [
    { title: "换算成距出发地的距离", work: ["$1500-600=900$（米）", "就是求小李距出发地 900 米时的时间。", "图中红色虚线（900 米）与图象有 3 个交点，所以有 3 个答案。"], why: "图象的纵轴表示距出发地的距离，不是距派送点的距离。" },
    { title: "第一段：从出发地去 1200 米处", work: ["这一段的速度是 200 米/分钟。", "$900\\div200=4.5$（分钟）"], why: "从 0 米走到 1200 米，中间经过 900 米。" },
    { title: "第二段：从 1200 米处折回便利店", work: ["这一段从第 6 分钟开始，速度是 300 米/分钟。", "从 1200 米处退到 900 米处用的时间：$(1200-900)\\div300=1$（分钟）", "$6+1=7$（分钟）"], why: "从 1200 米回到 600 米，中间又经过 900 米。" },
    { title: "第三段：从便利店去派送点", work: ["这一段从第 12 分钟开始，速度是 450 米/分钟。", "从 600 米处走到 900 米处用的时间：$(900-600)\\div450=\\dfrac23$（分钟）", "$12+\\dfrac23=\\dfrac{38}{3}$（分钟）", "所以小李所用时间是 $4.5$ 分钟或 $7$ 分钟或 $\\dfrac{38}{3}$ 分钟。"], why: "从 600 米走到 1500 米，中间第三次经过 900 米。" }],
  crux: 1, end: [4, "$4.5$ 分钟或 $7$ 分钟或 $\\dfrac{38}{3}$ 分钟"],
  pitfalls: ["把 600 米当成距出发地的距离，直接看图写成 3 分钟或 8～12 分钟。题目说的是距派送点 600 米。", "只写一个答案。小李走过去、折回来、再走过去，三次经过同一个地方。"],
  summary: "已知距离求时间：在图象上画一条水平线，有几个交点就有几个答案。",
  figures: [{ svg: "<svg viewBox=\"20 0 460 250\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"62\" y1=\"222\" x2=\"412\" y2=\"222\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"416,222 407,218.5 407,225.5\" fill=\"#1f2937\"/><line x1=\"62\" y1=\"222\" x2=\"62\" y2=\"20\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"62,16 58.5,25 65.5,25\" fill=\"#1f2937\"/><line x1=\"62\" y1=\"222\" x2=\"206\" y2=\"72\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"206\" y1=\"72\" x2=\"254\" y2=\"147\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"254\" y1=\"147\" x2=\"350\" y2=\"147\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"350\" y1=\"147\" x2=\"398\" y2=\"34.5\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"62\" y1=\"109.5\" x2=\"412.4\" y2=\"109.5\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"170\" y1=\"109.5\" x2=\"170\" y2=\"222\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"3 3\"/><line x1=\"230\" y1=\"109.5\" x2=\"230\" y2=\"222\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"3 3\"/><line x1=\"366\" y1=\"109.5\" x2=\"366\" y2=\"222\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"3 3\"/><circle cx=\"170\" cy=\"109.5\" r=\"4\" fill=\"#2563eb\"/><circle cx=\"230\" cy=\"109.5\" r=\"4\" fill=\"#2563eb\"/><circle cx=\"366\" cy=\"109.5\" r=\"4\" fill=\"#2563eb\"/><text x=\"54\" y=\"152\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" text-anchor=\"end\" fill=\"#1f2937\">600</text><text x=\"54\" y=\"114.5\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" text-anchor=\"end\" fill=\"#e11d48\">900</text><text x=\"54\" y=\"77\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" text-anchor=\"end\" fill=\"#1f2937\">1200</text><text x=\"54\" y=\"39.5\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" text-anchor=\"end\" fill=\"#1f2937\">1500</text><text x=\"110\" y=\"239\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">2</text><text x=\"254\" y=\"239\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">8</text><text x=\"346\" y=\"239\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">12</text><text x=\"402\" y=\"239\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">14</text><text x=\"204\" y=\"239\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">6</text><text x=\"170\" y=\"239\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#2563eb\">①</text><text x=\"230\" y=\"239\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#2563eb\">②</text><text x=\"368\" y=\"239\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#2563eb\">③</text><text x=\"53\" y=\"236\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">0</text><text x=\"422\" y=\"227\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\" text-anchor=\"start\" fill=\"#1f2937\">时间/分钟</text><text x=\"70\" y=\"22\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"13\" text-anchor=\"start\" fill=\"#1f2937\">距出发地距离/米</text></svg>", caption: "距出发地 900 米的水平线与图象有 3 个交点", legend: [{ color: "#e11d48", style: "dash", label: "距出发地 900 米" }, { color: "#2563eb", style: "mark", label: "三个时刻：① 4.5，② 7，③ 38/3（分钟）" }] }] },

"24(1)": { answer: "20；25",
  knowledge: [
    { name: "三角形内角和定理", content: "三角形三个内角的和等于 $180^\\circ$；直角三角形的两个锐角互余。" },
    { name: "角平分线的定义", content: "角平分线把一个角分成两个相等的角，每个角是原来的一半。" }],
  keys: [
    { q: "AD 为 ∠BAC 的角平分线", m: "$\\angle BAD$ 是 $\\angle BAC$ 的一半。", at: [[1, "$\\angle BAD=\\dfrac12\\times80^\\circ=40^\\circ$"], [2, "$\\angle BAD=\\dfrac12\\times84^\\circ=42^\\circ$"]] },
    { q: "过点 F 向边 BC 作垂线，垂足为 E", m: "点 $F$ 与点 $A$ 重合时，$AE\\perp BC$，$\\triangle ABE$ 是直角三角形。", at: [[1, "$\\angle BAE=90^\\circ-70^\\circ=20^\\circ$"], [2, "$\\angle BAE=90^\\circ-73^\\circ=17^\\circ$"]] },
    { q: "点 F 运动到点 A 时", m: "这时 $\\angle DFE$ 就是 $\\angle DAE$，等于 $\\angle BAD$ 减去 $\\angle BAE$。", at: [[1, "$\\angle DFE=\\angle BAD-\\angle BAE=40^\\circ-20^\\circ=20^\\circ$"], [2, "$\\angle DFE=\\angle BAD-\\angle BAE=42^\\circ-17^\\circ=25^\\circ$"]] },
    { q: "$\\angle B=70^\\circ$，$\\angle C=30^\\circ$ 和 $\\angle B=73^\\circ$，$\\angle C=23^\\circ$", src: "题图中的表格", m: "$\\alpha$ 和 $\\beta$ 分别对应表格的第 2 列和第 4 列数据。", at: [[1, "$\\angle BAC=180^\\circ-70^\\circ-30^\\circ=80^\\circ$"], [2, "$\\angle BAC=180^\\circ-73^\\circ-23^\\circ=84^\\circ$"]] }],
  idea: "点 $F$ 和点 $A$ 重合，$\\angle DFE=\\angle BAD-\\angle BAE$。分别求出 $\\angle BAD$ 和 $\\angle BAE$，再相减。",
  steps: [
    { title: "求 α（∠B＝70°，∠C＝30°）", work: ["$\\angle BAC=180^\\circ-70^\\circ-30^\\circ=80^\\circ$（三角形内角和定理）", "$\\angle BAD=\\dfrac12\\times80^\\circ=40^\\circ$（角平分线的定义）", "$\\angle BAE=90^\\circ-70^\\circ=20^\\circ$（直角三角形的两个锐角互余）", "$\\angle DFE=\\angle BAD-\\angle BAE=40^\\circ-20^\\circ=20^\\circ$，所以 $\\alpha=20$。"], why: "图 1 中 $AE$ 在 $\\angle BAD$ 的内部，所以 $\\angle DFE$ 是两个角的差。" },
    { title: "求 β（∠B＝73°，∠C＝23°）", work: ["$\\angle BAC=180^\\circ-73^\\circ-23^\\circ=84^\\circ$（三角形内角和定理）", "$\\angle BAD=\\dfrac12\\times84^\\circ=42^\\circ$（角平分线的定义）", "$\\angle BAE=90^\\circ-73^\\circ=17^\\circ$（直角三角形的两个锐角互余）", "$\\angle DFE=\\angle BAD-\\angle BAE=42^\\circ-17^\\circ=25^\\circ$，所以 $\\beta=25$。"], why: "只是换了两个角的度数，办法和求 $\\alpha$ 一样。" }],
  crux: 1, end: [2, "$\\beta=25$"],
  check: "看表格的规律：$(70-10)\\div2=30$，$(60-30)\\div2=15$，$\\angle DFE$ 都是 $\\angle B$ 与 $\\angle C$ 差的一半。$(70-30)\\div2=20$，$(73-23)\\div2=25$，和算出的结果一致。",
  pitfalls: ["把 $\\angle BAE$ 当成 $\\angle DFE$，漏了用 $\\angle BAD$ 去减。"],
  summary: "三角形里高和角平分线的夹角：先求角平分线分出的角，再求高分出的角，两个角相减。" },

"24(2)": { answer: "$\\angle DFE=\\dfrac12(\\angle B-\\angle C)$",
  knowledge: [
    { name: "三角形的外角", content: "三角形的一个外角等于和它不相邻的两个内角的和。" },
    { name: "直角三角形的性质", content: "直角三角形的两个锐角互余，也就是和为 $90^\\circ$。" }],
  keys: [
    { q: "点 F 在线段 AD 上", m: "$\\angle FDE$ 和 $\\angle ADB$ 是同一个角。", at: [[2, "$\\angle FDE$ 就是 $\\angle ADB$"]] },
    { q: "AD 为 ∠BAC 的角平分线", src: "大题干", m: "$\\angle DAC$ 是 $\\angle BAC$ 的一半。", at: [[1, "$\\therefore\\angle DAC=\\dfrac12\\angle BAC=\\dfrac12(180^\\circ-\\angle B-\\angle C)$"]] },
    { q: "过点 F 向边 BC 作垂线", src: "大题干", m: "$\\triangle DEF$ 是直角三角形，$\\angle DFE$ 和 $\\angle FDE$ 互余。", at: [[2, "$\\because FE\\perp BC$"]] },
    { goal: true, q: "数量关系", m: "用 $\\angle B$、$\\angle C$ 表示 $\\angle DFE$。" }],
  idea: "$\\angle DFE$ 在直角三角形 $DEF$ 里，和 $\\angle FDE$ 互余。先用 $\\angle B$、$\\angle C$ 表示 $\\angle ADB$，再用 $90^\\circ$ 去减。",
  steps: [
    { title: "用 ∠B、∠C 表示 ∠ADB", work: ["$\\because AD$ 平分 $\\angle BAC$", "$\\therefore\\angle DAC=\\dfrac12\\angle BAC=\\dfrac12(180^\\circ-\\angle B-\\angle C)$（角平分线的定义；三角形内角和定理）", "$\\because\\angle ADB$ 是 $\\triangle ADC$ 的外角", "$\\therefore\\angle ADB=\\angle C+\\angle DAC$（三角形的外角等于不相邻的两个内角的和）", "$=\\angle C+90^\\circ-\\dfrac12\\angle B-\\dfrac12\\angle C$", "$=90^\\circ-\\dfrac12(\\angle B-\\angle C)$（$\\angle C-\\dfrac12\\angle C=\\dfrac12\\angle C$）"], why: "点 $F$ 在 $AD$ 上移动时，$\\angle ADB$ 不变，所以先求它。" },
    { title: "在直角三角形 DEF 中求 ∠DFE", work: ["$\\because FE\\perp BC$", "$\\therefore\\angle DFE=90^\\circ-\\angle FDE$（直角三角形的两个锐角互余）", "点 $F$ 在 $DA$ 上，点 $E$ 在 $DB$ 上，所以 $\\angle FDE$ 就是 $\\angle ADB$，代入第 1 步的结果：", "$\\angle DFE=90^\\circ-\\left[90^\\circ-\\dfrac12(\\angle B-\\angle C)\\right]$", "$\\therefore\\angle DFE=\\dfrac12(\\angle B-\\angle C)$"], why: "$\\angle DFE$ 所在的 $\\triangle DEF$ 有一个直角，知道一个锐角就能求另一个。" }],
  crux: 1, end: [2, "$\\therefore\\angle DFE=\\dfrac12(\\angle B-\\angle C)$"],
  check: "用第 (1) 问表格的第一组数据：$\\angle B=70^\\circ$，$\\angle C=10^\\circ$，$\\dfrac12\\times(70^\\circ-10^\\circ)=30^\\circ$，和表格中的 $30^\\circ$ 一致。",
  pitfalls: ["只写 $\\angle DFE=\\angle B-\\angle C$，漏掉了 $\\dfrac12$。", "写成 $\\dfrac12(\\angle C-\\angle B)$。题目说 $\\angle B>\\angle C$，要用大角减小角。"],
  summary: "角平分线遇到垂线：先求角平分线和底边的夹角，再用 $90^\\circ$ 去减。" },

"24(3)": { answer: "$\\angle DFE=\\dfrac12(\\angle B-\\angle C)$，证明见步骤",
  knowledge: [
    { name: "三角形的外角", content: "三角形的一个外角等于和它不相邻的两个内角的和。" },
    { name: "直角三角形的性质", content: "直角三角形的两个锐角互余。" },
    { name: "对顶角的性质", content: "对顶角相等。两条直线相交时，用它把一个角换到交点的另一侧。" }],
  keys: [
    { q: "点 F 在直线 AD 上", m: "直线向两端延伸，点 $F$ 可能在线段 $AD$ 上，也可能在 $DA$ 的延长线上或 $AD$ 的延长线上，要分情况。", at: [[2, "点 $F$ 在线段 $AD$ 上或在 $DA$ 的延长线上时"], [3, "点 $F$ 在 $AD$ 的延长线上时"]] },
    { q: "AD 为 ∠BAC 的角平分线", src: "大题干", m: "$\\angle DAC$ 是 $\\angle BAC$ 的一半。", at: [[1, "$\\because AD$ 平分 $\\angle BAC$"]] },
    { q: "过点 F 向边 BC 作垂线", src: "大题干", m: "$\\triangle DEF$ 总是直角三角形。", at: [[2, "$\\because FE\\perp BC$"], [3, "$\\because FE\\perp BC$"]] },
    { goal: true, q: "有什么样的数量关系", m: "看第 (2) 问的结论是不是还成立，并证明。" }],
  idea: "不管点 $F$ 在直线 $AD$ 的哪一段，$\\angle FDE$ 都等于 $\\angle ADB$。先求出 $\\angle ADB$，再分两种情况求 $\\angle DFE$。",
  steps: [
    { title: "用 ∠B、∠C 表示 ∠ADB", work: ["$\\because AD$ 平分 $\\angle BAC$", "$\\therefore\\angle DAC=\\dfrac12\\angle BAC=\\dfrac12(180^\\circ-\\angle B-\\angle C)$（角平分线的定义；三角形内角和定理）", "$\\because\\angle ADB$ 是 $\\triangle ADC$ 的外角", "$\\therefore\\angle ADB=\\angle C+\\angle DAC$（三角形的外角等于不相邻的两个内角的和）", "$=\\angle C+90^\\circ-\\dfrac12\\angle B-\\dfrac12\\angle C$", "$=90^\\circ-\\dfrac12(\\angle B-\\angle C)$（$\\angle C-\\dfrac12\\angle C=\\dfrac12\\angle C$）"], why: "$\\angle ADB$ 和点 $F$ 的位置没有关系，两种情况都能用。" },
    { title: "情况一：F 与 A 在 BC 的同侧", work: ["点 $F$ 在线段 $AD$ 上或在 $DA$ 的延长线上时（图甲画的是在 $DA$ 的延长线上），$\\angle FDE$ 就是 $\\angle ADB$。", "$\\because FE\\perp BC$", "$\\therefore\\angle DFE=90^\\circ-\\angle FDE=90^\\circ-\\angle ADB$（直角三角形的两个锐角互余）", "$=90^\\circ-\\left[90^\\circ-\\dfrac12(\\angle B-\\angle C)\\right]$", "$=\\dfrac12(\\angle B-\\angle C)$"], why: "点 $F$ 在 $BC$ 上方时，射线 $DF$ 和射线 $DA$ 是同一条射线。" },
    { title: "情况二：F 在 BC 的另一侧", work: ["点 $F$ 在 $AD$ 的延长线上时（图乙），$\\angle FDE$ 与 $\\angle ADB$ 是对顶角。", "$\\therefore\\angle FDE=\\angle ADB$（对顶角相等）", "$\\because FE\\perp BC$", "$\\therefore\\angle DFE=90^\\circ-\\angle FDE=90^\\circ-\\angle ADB$（直角三角形的两个锐角互余）", "$=90^\\circ-\\left[90^\\circ-\\dfrac12(\\angle B-\\angle C)\\right]$", "$=\\dfrac12(\\angle B-\\angle C)$"], why: "点 $F$ 到了 $BC$ 下方，$\\angle FDE$ 换了位置，用对顶角把它换回 $\\angle ADB$。" },
    { title: "写出结论", work: ["点 $F$ 在直线 $AD$ 上（不包括点 $A$、$D$）运动时，都有 $\\angle DFE=\\dfrac12(\\angle B-\\angle C)$。"], why: "两种情况的结果相同，可以合成一句话。" }],
  crux: 3, end: [4, "$\\angle DFE=\\dfrac12(\\angle B-\\angle C)$"],
  pitfalls: ["只证点 $F$ 在 $DA$ 延长线上的情况，漏掉点 $F$ 在 $AD$ 延长线上的情况。看到“直线 $AD$”就要想到两头都能延长。"],
  summary: "点从线段上移到直线上，要按点的位置分情况；找出不变的角（这里是 $\\angle ADB$），各种情况都从它出发。",
  figures: [{ svg: "<svg viewBox=\"0 0 460 280\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"93.3,165 54.1,36.2 54.1,165\" fill=\"#2563eb\" fill-opacity=\"0.15\"/><line x1=\"64.3\" y1=\"69.6\" x2=\"22\" y2=\"165\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"64.3\" y1=\"69.6\" x2=\"215.5\" y2=\"165\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"22\" y1=\"165\" x2=\"215.5\" y2=\"165\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"48.3\" y1=\"17.1\" x2=\"103.5\" y2=\"198.4\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"54.1\" y1=\"36.2\" x2=\"54.1\" y2=\"165\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M61.1 165L61.1 158L54.1 158\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><circle cx=\"54.1\" cy=\"36.2\" r=\"3\" fill=\"#e11d48\"/><text x=\"14\" y=\"179\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"220.5\" y=\"181\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"77.3\" y=\"71.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"66.1\" y=\"38.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">F</text><text x=\"54.1\" y=\"182\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">E</text><text x=\"84.3\" y=\"182\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><path d=\"M54.1 66.2A30 30 0 0 0 62.9 64.9\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.8\"/><text x=\"119\" y=\"270\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">图甲：F 在 DA 的延长线上</text><polygon points=\"321.3,165 342.2,233.7 342.2,165\" fill=\"#2563eb\" fill-opacity=\"0.15\"/><line x1=\"292.3\" y1=\"69.6\" x2=\"250\" y2=\"165\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"292.3\" y1=\"69.6\" x2=\"443.5\" y2=\"165\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"250\" y1=\"165\" x2=\"443.5\" y2=\"165\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"286.5\" y1=\"50.5\" x2=\"347.4\" y2=\"250.9\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"342.2\" y1=\"233.7\" x2=\"342.2\" y2=\"165\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M335.2 165L335.2 172L342.2 172\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><circle cx=\"342.2\" cy=\"233.7\" r=\"3\" fill=\"#e11d48\"/><text x=\"242\" y=\"179\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"448.5\" y=\"181\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"306.3\" y=\"71.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"355.2\" y=\"239.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">F</text><text x=\"349.2\" y=\"159\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\">E</text><text x=\"310.3\" y=\"182\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><path d=\"M342.2 211.7A22 22 0 0 0 335.8 212.6\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.8\"/><text x=\"347\" y=\"270\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">图乙：F 在 AD 的延长线上</text></svg>", caption: "点 F 在直线 AD 上的两种位置", legend: [{ color: "#e11d48", style: "dash", label: "垂线 FE" }, { color: "#2563eb", style: "fill", label: "直角三角形 DEF" }, { color: "#16a34a", style: "mark", label: "要求的 ∠DFE" }] }] },

"25(1)": { answer: "$\\triangle ACE\\cong\\triangle BCD$（SAS），证明见步骤",
  knowledge: [{ name: "全等三角形的判定（SAS）", content: "两边和它们的夹角分别相等的两个三角形全等。已经有两组边相等时，去找它们的夹角。" }],
  keys: [
    { q: "AC = BC", m: "一组对应边相等。", at: [[2, "$AC=BC$"]] },
    { q: "∠ACB = 90°", m: "$\\angle ACB$ 和 $\\angle DCE$ 都是 $90^\\circ$，两个角相等。", at: [[1, "$\\because\\angle ACB=90^\\circ$，$\\angle DCE=90^\\circ$"]] },
    { q: "∠DCE = 90°，CD = CE", m: "又一个直角和又一组对应边相等。", at: [[1, "$\\because\\angle ACB=90^\\circ$，$\\angle DCE=90^\\circ$"], [2, "$CE=CD$"]] },
    { goal: true, q: "求证：△ACE ≌ △BCD", m: "已经有两组边相等，只差夹角 $\\angle ACE$ 和 $\\angle BCD$ 相等。" }],
  idea: "两组边已经相等，再证夹角 $\\angle ACE=\\angle BCD$。这两个角都是 $90^\\circ$ 加上 $\\angle BCE$。",
  steps: [
    { title: "证夹角相等", work: ["$\\because\\angle ACB=90^\\circ$，$\\angle DCE=90^\\circ$", "$\\therefore\\angle ACB=\\angle DCE$", "$\\therefore\\angle ACB+\\angle BCE=\\angle DCE+\\angle BCE$（等式两边同时加 $\\angle BCE$）", "$\\therefore\\angle ACE=\\angle BCD$"], why: "$\\angle ACE$ 和 $\\angle BCD$ 有公共部分 $\\angle BCE$，各自去掉它以后都是直角。" },
    { title: "证全等", work: ["在 $\\triangle ACE$ 和 $\\triangle BCD$ 中：", "$AC=BC$，$\\angle ACE=\\angle BCD$，$CE=CD$", "$\\therefore\\triangle ACE\\cong\\triangle BCD$（SAS）"], why: "$\\angle ACE$ 是 $AC$ 和 $CE$ 的夹角，$\\angle BCD$ 是 $BC$ 和 $CD$ 的夹角，符合 SAS。" }],
  crux: 1, end: [2, "$\\therefore\\triangle ACE\\cong\\triangle BCD$"],
  pitfalls: ["直接写 $\\angle ACB=\\angle DCE$ 就用 SAS。这两个角不是 $\\triangle ACE$ 和 $\\triangle BCD$ 的内角，要加上 $\\angle BCE$ 才是。"],
  summary: "两个等腰直角三角形共用直角顶点：两个直角同时加上（或减去）公共角，得到相等的夹角，用 SAS 证全等。" },

"25(2)": { answer: "$AE^2+BE^2=2CE^2$，说明过程见步骤",
  knowledge: [
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。要证的式子里有线段的平方时，先找直角三角形。" },
    { name: "全等三角形的性质", content: "全等三角形的对应边相等、对应角相等。" },
    { name: "等腰直角三角形的角", content: "等腰直角三角形的两个底角都是 $45^\\circ$。" }],
  keys: [
    { q: "△ACE ≌ △BCD", src: "第 (1) 问的结论", m: "$AE$ 可以换成 $BD$，$\\angle A$ 可以换成 $\\angle CBD$。", at: [[1, "$\\because\\triangle ACE\\cong\\triangle BCD$"]] },
    { q: "AC = BC，∠ACB = 90°", src: "大题干", m: "$\\angle A$ 和 $\\angle ABC$ 都是 $45^\\circ$。", at: [[1, "$\\therefore\\angle A=\\angle ABC=45^\\circ$"]] },
    { q: "∠DCE = 90°，CD = CE", src: "大题干", m: "在 $\\triangle CED$ 中用勾股定理，$DE^2$ 就等于 $2CE^2$。", at: [[3, "$\\therefore DE^2=CD^2+CE^2=2CE^2$"]] },
    { q: "点 E 是 AB 延长线上一点", src: "大题干", m: "$A$、$B$、$E$ 三点在一条直线上，$\\angle ABD$ 和 $\\angle DBE$ 合成一个平角，由 $\\angle ABD=90^\\circ$ 就能得到 $\\angle DBE=90^\\circ$。", at: [[2, "点 $E$ 在 $AB$ 的延长线上"]] },
    { goal: true, q: "AE² + BE² = 2CE²", m: "左边是两个平方的和，右边 $2CE^2$ 就是 $DE^2$，要找一个以 $DE$ 为斜边的直角三角形。" }],
  idea: "把 $AE$ 换成 $BD$，证明 $\\angle DBE=90^\\circ$，在直角三角形 $DBE$ 中用勾股定理得到 $DE^2$，再在 $\\triangle CED$ 中把 $DE^2$ 换成 $2CE^2$。",
  steps: [
    { title: "由全等证 ∠ABD＝90°", work: ["$\\because AC=BC$，$\\angle ACB=90^\\circ$", "$\\therefore\\angle A=\\angle ABC=45^\\circ$（等边对等角；三角形内角和定理）", "$\\because\\triangle ACE\\cong\\triangle BCD$（第 (1) 问已证）", "$\\therefore BD=AE$，$\\angle CBD=\\angle A=45^\\circ$（全等三角形的对应边、对应角相等）", "$\\therefore\\angle ABD=\\angle ABC+\\angle CBD=45^\\circ+45^\\circ=90^\\circ$"], why: "$AE$ 和 $BE$ 在同一条直线上，不能组成直角三角形。换成 $BD$ 以后，$BD$ 和 $BE$ 就有机会组成直角三角形。" },
    { title: "在直角三角形 DBE 中用勾股定理", work: ["$\\because$ 点 $E$ 在 $AB$ 的延长线上", "$\\therefore\\angle DBE=180^\\circ-\\angle ABD=90^\\circ$（平角的定义）", "$\\therefore BD^2+BE^2=DE^2$（勾股定理）", "$\\because BD=AE$", "$\\therefore AE^2+BE^2=DE^2$"], why: "有了直角 $\\angle DBE$，就能把两个平方的和写成 $DE^2$。" },
    { title: "把 DE² 换成 2CE²", work: ["$\\because\\angle DCE=90^\\circ$，$CD=CE$", "$\\therefore DE^2=CD^2+CE^2=2CE^2$（勾股定理）", "$\\therefore AE^2+BE^2=2CE^2$（等量代换）"], why: "$DE$ 是直角三角形 $DBE$ 的斜边，也是等腰直角三角形 $CED$ 的斜边，所以 $DE^2$ 能把两个式子连起来。" }],
  crux: 1, end: [3, "$\\therefore AE^2+BE^2=2CE^2$"],
  pitfalls: ["看图就写 $BD\\perp AE$，没有证明。要先由全等得到 $\\angle CBD=45^\\circ$，再加上 $\\angle ABC=45^\\circ$。"],
  summary: "要证线段平方的和：用全等把线段换到同一个直角三角形里，再用勾股定理。" },

"25(3)": { answer: "$13$ 或 $9$ 或 $5$ 或 $1$",
  knowledge: [
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。" },
    { name: "等腰三角形三线合一", content: "等腰三角形底边上的中线，也是底边上的高。" },
    { name: "全等三角形的判定与性质", content: "两边和它们的夹角分别相等，两个三角形全等（SAS）；全等后对应边、对应角相等。" }],
  keys: [
    { q: "点 E 是直线 AB 上一点", m: "点 $E$ 可能在 $AB$ 的延长线上，也可能在 $BA$ 的延长线上，有两种位置。", at: [[2, "点 $E$ 有两种位置"]] },
    { q: "以 CE 为腰作等腰直角三角形 △CED", src: "大题干", m: "没有说点 $D$ 在直线 $CE$ 的哪一侧，两侧都能作，所以每个点 $E$ 对应两个点 $D$。", at: [[2, "点 $D$ 可以在直线 $CE$ 的任意一侧"]] },
    { q: "AC² = 2", m: "在等腰直角三角形 $ABC$ 中能求出 $AB=2$。", at: [[1, "$\\therefore AB^2=AC^2+BC^2=2+2=4$"]] },
    { q: "CD² = 5", m: "$CE=CD$，所以 $CE^2=5$，用来求点 $E$ 的位置。", at: [[2, "$\\because CE^2=CD^2=5$，$\\angle CME=90^\\circ$"]] },
    { goal: true, q: "AD² 的值", m: "点 $E$ 有两种位置，每种位置又有两个点 $D$，一共要算 4 次。" }],
  idea: "先求 $AB$，再求点 $E$ 到 $AB$ 中点的距离，得到两种位置的 $AE$ 和 $BE$。然后对每个点 $E$，按点 $D$ 的两种位置，用全等把 $BD$ 或 $AD$ 换成 $AE$ 或 $BE$。",
  steps: [
    { title: "求 AB 和高 CM", work: ["$\\because\\angle ACB=90^\\circ$，$BC=AC$，$AC^2=2$", "$\\therefore AB^2=AC^2+BC^2=2+2=4$（勾股定理）", "$\\therefore AB=2$", "取 $AB$ 的中点 $M$，连接 $CM$（图甲中绿色虚线），则 $AM=BM=1$。", "$\\because AC=BC$，$M$ 是 $AB$ 的中点", "$\\therefore CM\\perp AB$（等腰三角形三线合一）", "$\\therefore CM^2=AC^2-AM^2=2-1=1$（勾股定理）"], why: "点 $E$ 在直线 $AB$ 上，$CE$ 的长已知，作出点 $C$ 到 $AB$ 的垂线段，就能用勾股定理求点 $E$ 的位置。" },
    { title: "求 ME，确定 E 和 D 的位置", work: ["$\\because CE^2=CD^2=5$，$\\angle CME=90^\\circ$", "$\\therefore ME^2=CE^2-CM^2=5-1=4$（勾股定理）", "$\\therefore ME=2$，比 $AM=BM=1$ 长，所以点 $E$ 在线段 $AB$ 的外面，点 $E$ 有两种位置。", "点 $E$ 在 $AB$ 的延长线上：$AE=ME+AM=2+1=3$，$BE=ME-BM=2-1=1$。", "点 $E$ 在 $BA$ 的延长线上：$AE=ME-AM=2-1=1$，$BE=ME+BM=2+1=3$。", "点 $D$ 可以在直线 $CE$ 的任意一侧，所以一共有 4 种图形（图甲、图乙、图丙、图丁）。"], why: "题目说“直线 $AB$ 上一点”，又没有说点 $D$ 在哪一侧，两处都要分情况。" },
    { title: "图甲：E 在 AB 的延长线上，D 在 AB 上方", work: ["这就是第 (1)、(2) 问的图形，$\\triangle ACE\\cong\\triangle BCD$，$\\angle ABD=90^\\circ$。", "$\\therefore BD=AE=3$（全等三角形的对应边相等）", "$\\therefore AD^2=AB^2+BD^2=4+3^2=13$（勾股定理）"], why: "$AD$ 是直角三角形 $ABD$ 的斜边，两条直角边 $AB$、$BD$ 都知道。" },
    { title: "图乙：E 在 AB 的延长线上，D 在 AB 下方", work: ["$\\because\\angle ACD=\\angle ACB-\\angle BCD=90^\\circ-\\angle BCD$，$\\angle BCE=\\angle DCE-\\angle BCD=90^\\circ-\\angle BCD$", "$\\therefore\\angle ACD=\\angle BCE$", "又 $\\because AC=BC$，$CD=CE$", "$\\therefore\\triangle ACD\\cong\\triangle BCE$（SAS）", "$\\therefore AD=BE=1$（全等三角形的对应边相等）", "$\\therefore AD^2=1^2=1$"], why: "$AC=BC$、$CD=CE$ 仍然成立，这次 $AD$ 所在的 $\\triangle ACD$ 和 $\\triangle BCE$ 全等，可以直接求 $AD$。" },
    { title: "图丙：E 在 BA 的延长线上，D 在 AB 下方", work: ["$\\because\\angle ACE=\\angle DCE-\\angle ACD=90^\\circ-\\angle ACD$，$\\angle BCD=\\angle ACB-\\angle ACD=90^\\circ-\\angle ACD$", "$\\therefore\\angle ACE=\\angle BCD$", "又 $\\because AC=BC$，$CE=CD$", "$\\therefore\\triangle ACE\\cong\\triangle BCD$（SAS）", "$\\therefore BD=AE=1$，$\\angle CBD=\\angle CAE$（全等三角形的对应边、对应角相等）", "$\\because\\angle CAB=\\angle ABC=45^\\circ$（等腰直角三角形的底角是 $45^\\circ$）", "$\\therefore\\angle CAE=180^\\circ-45^\\circ=135^\\circ$（平角的定义）", "$\\therefore\\angle ABD=\\angle CBD-\\angle ABC=135^\\circ-45^\\circ=90^\\circ$", "$\\therefore AD^2=AB^2+BD^2=4+1^2=5$（勾股定理）"], why: "和图甲一样，证出 $\\angle ABD=90^\\circ$，再用勾股定理。图形变了，全等和直角要重新说明。" },
    { title: "图丁：E 在 BA 的延长线上，D 在 AB 上方", work: ["$\\because\\angle ACD=\\angle DCE+\\angle ACE=90^\\circ+\\angle ACE$，$\\angle BCE=\\angle ACB+\\angle ACE=90^\\circ+\\angle ACE$", "$\\therefore\\angle ACD=\\angle BCE$", "又 $\\because AC=BC$，$CD=CE$", "$\\therefore\\triangle ACD\\cong\\triangle BCE$（SAS）", "$\\therefore AD=BE=3$（全等三角形的对应边相等）", "$\\therefore AD^2=3^2=9$"], why: "和图乙一样，$AD$ 可以直接换成 $BE$。" },
    { title: "写出结果", work: ["$AD^2$ 的值是 $13$ 或 $9$ 或 $5$ 或 $1$。"], why: "4 种图形都符合题目的文字条件，4 个值都要写。" }],
  crux: 2, end: [7, "$13$ 或 $9$ 或 $5$ 或 $1$"],
  pitfalls: ["只按图 2 算出 13，漏掉点 $E$ 在 $BA$ 延长线上的情况。", "只想到点 $E$ 有两种位置，没想到点 $D$ 也有两种位置，只写出 13 和 5，漏掉 9 和 1。"],
  summary: "条件里只说“在直线上”“以某条线段为腰作三角形”，没有说在哪一侧，就要把每一侧都画出来分别计算。",
  stemIssue: "题目没有写明点 $D$ 在直线 $CE$ 的哪一侧，图 2 只画出了其中一种。按文字条件两侧都能作，所以有 4 个值；如果点 $D$ 只取图甲、图丙这样能使 $\\triangle ACE\\cong\\triangle BCD$ 的位置，就只有 13 和 5。",
  figures: [{ svg: "<svg viewBox=\"0 0 460 474\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"35,190 89,136 197,190\" fill=\"#e11d48\" fill-opacity=\"0.14\"/><polygon points=\"143,190 89,136 143,28\" fill=\"#2563eb\" fill-opacity=\"0.15\"/><line x1=\"35\" y1=\"190\" x2=\"197\" y2=\"190\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"35\" y1=\"190\" x2=\"89\" y2=\"136\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"89\" y1=\"136\" x2=\"143\" y2=\"190\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"89\" y1=\"136\" x2=\"197\" y2=\"190\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"89\" y1=\"136\" x2=\"143\" y2=\"28\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"143\" y1=\"28\" x2=\"197\" y2=\"190\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"143\" y1=\"190\" x2=\"143\" y2=\"28\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><path d=\"M136 190L136 183L143 183\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"89\" y1=\"136\" x2=\"89\" y2=\"190\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M95 190L95 184L89 184\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"89\" y=\"207\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#16a34a\">M</text><path d=\"M96.2 139.6L99.7 132.4L92.6 128.8\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"35\" y1=\"190\" x2=\"143\" y2=\"28\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><text x=\"27\" y=\"206\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"143\" y=\"207\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"79\" y=\"168\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"205\" y=\"206\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">E</text><text x=\"143\" y=\"21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"116\" y=\"228\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">图甲：AD²＝13</text><polygon points=\"363,130 309,76 417,130\" fill=\"#e11d48\" fill-opacity=\"0.14\"/><polygon points=\"255,130 309,76 255,184\" fill=\"#2563eb\" fill-opacity=\"0.15\"/><line x1=\"255\" y1=\"130\" x2=\"417\" y2=\"130\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"255\" y1=\"130\" x2=\"309\" y2=\"76\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"309\" y1=\"76\" x2=\"363\" y2=\"130\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"309\" y1=\"76\" x2=\"417\" y2=\"130\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"309\" y1=\"76\" x2=\"255\" y2=\"184\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"255\" y1=\"184\" x2=\"417\" y2=\"130\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><path d=\"M316.2 79.6L312.6 86.7L305.4 83.2\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"255\" y1=\"130\" x2=\"255\" y2=\"184\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><text x=\"245\" y=\"134\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"375\" y=\"126\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"309\" y=\"69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"426\" y=\"144\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">E</text><text x=\"246\" y=\"198\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"336\" y=\"228\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">图乙：AD²＝1</text><polygon points=\"89,365 143,311 35,365\" fill=\"#e11d48\" fill-opacity=\"0.14\"/><polygon points=\"197,365 143,311 197,419\" fill=\"#2563eb\" fill-opacity=\"0.15\"/><line x1=\"35\" y1=\"365\" x2=\"197\" y2=\"365\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"89\" y1=\"365\" x2=\"143\" y2=\"311\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"143\" y1=\"311\" x2=\"197\" y2=\"365\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"143\" y1=\"311\" x2=\"35\" y2=\"365\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"143\" y1=\"311\" x2=\"197\" y2=\"419\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"197\" y1=\"419\" x2=\"35\" y2=\"365\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"197\" y1=\"365\" x2=\"197\" y2=\"419\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><path d=\"M190 365L190 372L197 372\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M135.8 314.6L139.4 321.7L146.6 318.2\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"89\" y1=\"365\" x2=\"197\" y2=\"419\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><text x=\"77\" y=\"361\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"208\" y=\"369\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"143\" y=\"303\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"26\" y=\"379\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">E</text><text x=\"207\" y=\"433\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"116\" y=\"463\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">图丙：AD²＝5</text><polygon points=\"417,425 363,371 255,425\" fill=\"#e11d48\" fill-opacity=\"0.14\"/><polygon points=\"309,425 363,371 309,263\" fill=\"#2563eb\" fill-opacity=\"0.15\"/><line x1=\"255\" y1=\"425\" x2=\"417\" y2=\"425\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"309\" y1=\"425\" x2=\"363\" y2=\"371\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"363\" y1=\"371\" x2=\"417\" y2=\"425\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"363\" y1=\"371\" x2=\"255\" y2=\"425\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"363\" y1=\"371\" x2=\"309\" y2=\"263\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"309\" y1=\"263\" x2=\"255\" y2=\"425\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><path d=\"M355.8 374.6L352.3 367.4L359.4 363.8\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"309\" y1=\"425\" x2=\"309\" y2=\"263\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><text x=\"312\" y=\"442\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"425\" y=\"441\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"372\" y=\"365\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"247\" y=\"441\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">E</text><text x=\"309\" y=\"256\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"336\" y=\"463\" font-family=\"Times New Roman, SimSun, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">图丁：AD²＝9</text></svg>", caption: "点 E 有两种位置，每种位置对应两个点 D", legend: [{ color: "#2563eb", style: "dash", label: "要求的 AD" }, { color: "#e11d48", style: "fill", label: "全等的一对三角形中含点 E 的一个" }, { color: "#2563eb", style: "fill", label: "全等的一对三角形中含点 D 的一个" }, { color: "#16a34a", style: "dash", label: "AB 边上的高 CM" }] }] }
} };
