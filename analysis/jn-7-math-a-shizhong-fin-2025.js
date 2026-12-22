/* 2025年1月济南市市中区七年级（上）期末数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-7-math-a-shizhong-fin-2025"] = { q: {
"1": { answer: "C",
  keys: [
    { q: "−2025", m: "$-2025$ 是负数。正数和负数相乘得负数，得不到 $1$，所以负数的倒数一定是负数。", at: [[1, "负数乘负数得正数"]] },
    { goal: true, q: "倒数", m: "找一个数，让它和 $-2025$ 相乘等于 $1$。" }],
  knowledge: [{ name: "倒数", content: "乘积为 $1$ 的两个数互为倒数。求一个整数（$0$ 除外）的倒数：用 $1$ 作分子、这个整数作分母，正负号不变。" }],
  idea: "先定正负号，再把 $2025$ 写到分母上。",
  steps: [{ title: "找和 −2025 相乘等于 1 的数", work: ["$-2025\\times\\left(-\\dfrac{1}{2025}\\right)=1$（负数乘负数得正数，$2025$ 和 $\\dfrac{1}{2025}$ 约分得 $1$）", "$\\therefore -2025$ 的倒数是 $-\\dfrac{1}{2025}$（乘积为 $1$ 的两个数互为倒数）"], why: "题目问倒数，就看乘积是不是 $1$。" }],
  end: [1, "$-\\dfrac{1}{2025}$"],
  options: [
    { key: "A", correct: false, reason: "$-2025$ 就是原来的数。$-2025$ 乘 $-2025$ 是一个很大的正数，不等于 $1$。" },
    { key: "B", correct: false, reason: "$2025$ 是 $-2025$ 的相反数（只有正负号不同的两个数），不是倒数。" },
    { key: "C", correct: true, reason: "负号保留，$2025$ 写到了分母上，$-\\dfrac{1}{2025}$ 和 $-2025$ 相乘正好等于 $1$。" },
    { key: "D", correct: false, reason: "丢了负号。$-2025\\times\\dfrac{1}{2025}=-1$，不等于 $1$。" }],
  pitfalls: ["把“倒数”看成“相反数”，会错选 B。"],
  summary: "求倒数：正负号不变，分子和分母交换位置（整数看成分母是 $1$ 的分数）。" },

"2": { answer: "A",
  keys: [
    { q: "用一平面去截", m: "平面切到几何体的一个平的面，切口是直线段；切到弯曲的面，切口才可能是曲线。", at: [[1, "平面与平面相交，得到的是直线段"]] },
    { goal: true, q: "截面不可能是圆形", m: "注意“不可能”：只要有一种切法能切出圆，就排除。" }],
  knowledge: [{ name: "几何体的截面", content: "用一个平面去截几何体，切出来的面叫截面。只有平的面的几何体（棱柱、棱锥），截面都是多边形；有弯曲的面的几何体（球、圆柱、圆锥），截面可能是圆形。" }],
  idea: "圆的边是弯的，所以先看几何体有没有弯曲的面。一个弯曲的面都没有的，截面就不可能是圆。",
  steps: [{ title: "找出没有弯曲的面的几何体", work: ["A 是三棱柱，它的 $5$ 个面（$2$ 个三角形、$3$ 个四边形）全是平的", "平面与平面相交，得到的是直线段", "$\\therefore$ 三棱柱的截面都由直线段围成，是多边形，不可能是圆形（圆的边是曲线）"], why: "圆由曲线围成，曲线只能从弯曲的面上切出来。" }],
  end: [1, "不可能是圆形"],
  options: [
    { key: "A", correct: false, reason: "三棱柱没有弯曲的面，切不出圆形。" },
    { key: "B", correct: true, reason: "B 是球，从任何方向切，截面都是圆形。" },
    { key: "C", correct: true, reason: "C 是圆锥，用平行于底面的平面去切（不经过顶点），截面是圆形。" },
    { key: "D", correct: true, reason: "D 是圆柱，用平行于底面的平面去切，截面是圆形。" }],
  pitfalls: ["只想到竖着切圆柱得长方形、竖着切圆锥得三角形，就以为它们切不出圆，会错选 C 或 D。"],
  summary: "问截面能不能是圆，先看几何体有没有弯曲的面，再试平行于底面的切法。" },

"3": { answer: "B",
  keys: [
    { q: "数字 19800", m: "这是 $5$ 位整数，小数点原来在最后一个 $0$ 的右边。", at: [[1, "$19800$ 的小数点"]] },
    { goal: true, q: "用科学记数法表示", m: "写成 $a\\times10^n$，$a$ 要不小于 $1$ 且小于 $10$。" }],
  knowledge: [{ name: "科学记数法", content: "把大于 $10$ 的数写成 $a\\times10^n$ 的形式，其中 $1\\le a<10$，$n$ 是正整数。小数点向左移动几位，$n$ 就是几。" }],
  idea: "先把小数点移到第一个数字 $1$ 的后面，再数移动了几位。",
  steps: [{ title: "移动小数点，数位数", work: ["$19800$ 的小数点向左移动 $4$ 位，变成 $1.98$", "$\\therefore 19800=1.98\\times10^4$（科学记数法：小数点向左移动几位，$10$ 的指数就是几）"], why: "$a$ 必须满足 $1\\le a<10$，所以小数点只能放在数字 $1$ 和数字 $9$ 的中间，写成 $1.98$。" }],
  end: [1, "$\\therefore 19800=1.98\\times10^4$"],
  options: [
    { key: "A", correct: false, reason: "$19.8\\times10^3$ 的大小也是 $19800$，但 $19.8$ 大于 $10$，不符合 $1\\le a<10$ 的要求。" },
    { key: "B", correct: true, reason: "$1.98$ 在 $1$ 和 $10$ 之间，指数 $4$ 等于小数点移动的位数。" },
    { key: "C", correct: false, reason: "$0.198$ 小于 $1$，不符合要求；而且 $0.198\\times10^4=1980$，大小也不对。" },
    { key: "D", correct: false, reason: "指数少写了 $1$：$1.98\\times10^3=1980$，不是 $19800$。" }],
  pitfalls: ["只数末尾有 $2$ 个 $0$ 就把指数写成 $2$。指数要数小数点移动的位数，这里是 $4$ 位。"],
  summary: "大于 $10$ 的整数，$10$ 的指数等于整数的位数减 $1$。" },

"4": { answer: "A",
  keys: [
    { q: "适合进行普查", m: "普查要把每一个对象都查到，所以要同时满足两点：对象不太多，查的时候不损坏对象。", at: [[1, "人数不多"], [1, "不会造成损坏"]] },
    { goal: true, q: "以下调查中", m: "逐项看这两点是不是都满足。" }],
  knowledge: [{ name: "普查和抽样调查", content: "普查：对全部对象都调查，结果准确，适合对象少、容易查的情况。抽样调查：只调查一部分对象，适合对象很多，或者调查会损坏对象的情况。" }],
  idea: "每一项问两个问题：全部查一遍，数量受得了吗？查完以后，东西还能用吗？",
  steps: [{ title: "用两个问题检查 A 项", work: ["一所学校七年级的学生，人数不多，可以每个人都查", "检查视力不会造成损坏", "$\\therefore$ 调查某校七年级全体学生的视力情况，适合普查（对象少，查的时候又不损坏对象）"], why: "“全体学生”说明每个人都要查，范围又只有一个年级。" }],
  end: [1, "适合普查"],
  options: [
    { key: "A", correct: true, reason: "对象少，检查视力又没有破坏性。" },
    { key: "B", correct: false, reason: "测抗撞击能力要把汽车撞坏，全部测完就没有好车了，要用抽样调查。" },
    { key: "C", correct: false, reason: "测使用寿命要把白板笔一直用到不能写，全部测完就没有笔可卖了，要用抽样调查。" },
    { key: "D", correct: false, reason: "一个市的居民人数很多，全部查一遍太费人力和时间，要用抽样调查。" }],
  pitfalls: ["只看对象多不多，忘了有些调查会损坏对象，会错选 B 或 C。"],
  summary: "对象少又不会损坏的用普查；对象多，或者调查会损坏对象的用抽样调查。" },

"5": { answer: "C",
  keys: [
    { q: "两点之间，线段最短", m: "这句话比较的是长度，所以要找和“路程变短”有关的操作。", at: [[1, "路程变短"]] },
    { goal: true, q: "能体现基本事实", m: "逐项看它是为了让路程变短，还是为了让东西排成一条直线。" }],
  knowledge: [
    { name: "两点之间，线段最短", content: "连接两点的所有线中，线段最短。题目里出现“缩短路程”“走近路”时用它。" },
    { name: "两点确定一条直线", content: "经过两点有且只有一条直线。题目里出现“固定”“排成一条直线”时用它。" }],
  idea: "先分清两个基本事实：一个说长短，一个说位置。再给四个操作分类。",
  steps: [{ title: "找和长短有关的操作", work: ["弯路和直路的起点、终点相同，直路就是连接这两点的线段", "$\\therefore$ 把弯路改直，路程变短（两点之间，线段最短）"], why: "“缩短路程”说的就是长度变小。" }],
  end: [1, "把弯路改直，路程变短"],
  options: [
    { key: "A", correct: false, reason: "两颗钉子是两个点，木条被固定住不能转动，用的是“两点确定一条直线”。" },
    { key: "B", correct: false, reason: "两根木桩是两个点，树沿着它们确定的直线栽，用的是“两点确定一条直线”。" },
    { key: "C", correct: true, reason: "改直是为了少走路，和长短有关。" },
    { key: "D", correct: false, reason: "沿桌子的一边看，是让桌子排在同一条直线上，用的是“两点确定一条直线”。" }],
  pitfalls: ["看到“拉直线”就想到“线段最短”，会错选 B。B 项的目的是把树排齐，不是缩短距离。"],
  summary: "为了缩短距离，用“两点之间，线段最短”；为了固定或对齐，用“两点确定一条直线”。" },

"6": { answer: "B",
  keys: [
    { q: "xᵃ⁺³y 与 −5xyᵇ 是同类项", m: "同类项里 $x$ 的指数相等，$y$ 的指数也相等，能列出两个等式。没写指数的字母，指数是 $1$。", at: [[1, "$a+3=1$"], [1, "$b=1$"]] },
    { goal: true, q: "(a + b)²⁰²⁵ 的值", m: "先求出 $a$ 和 $b$，再代入。" }],
  knowledge: [
    { name: "同类项", content: "所含字母相同，并且相同字母的指数也相同的项，叫做同类项。" },
    { name: "$-1$ 的乘方", content: "$-1$ 的奇数次方等于 $-1$，$-1$ 的偶数次方等于 $1$。" }],
  idea: "先比较 $x$ 的指数求 $a$，再比较 $y$ 的指数求 $b$，最后代入算乘方。",
  steps: [
    { title: "比较指数，求 a 和 b", work: ["$x$ 的指数：第一个单项式是 $a+3$，第二个是 $1$", "$a+3=1$（同类项中相同字母的指数相同）", "$a=1-3$（移项）", "$a=-2$", "$y$ 的指数：第一个单项式是 $1$，第二个是 $b$", "$b=1$（同类项中相同字母的指数相同）"], why: "“同类项”三个字就是在告诉我们指数相等。" },
    { title: "代入求值", work: ["$(a+b)^{2025}=(-2+1)^{2025}=(-1)^{2025}$", "$(-1)^{2025}=-1$（$2025$ 是奇数，$-1$ 的奇数次方是 $-1$）"], why: "指数 $2025$ 很大，但底数是 $-1$，只要看指数是奇数还是偶数。" }],
  crux: 1, end: [2, "$(-1)^{2025}=-1$"],
  options: [
    { key: "A", correct: false, reason: "把 $-1$ 的奇数次方当成了偶数次方，才会得到 $1$。" },
    { key: "B", correct: true, reason: "底数是 $-1$，指数 $2025$ 是奇数。" },
    { key: "C", correct: false, reason: "只有 $a+b=0$ 时才会得到 $0$，这里 $a+b=-2+1=-1$。" },
    { key: "D", correct: false, reason: "由同类项能求出 $a=-2$、$b=1$，结果是确定的。" }],
  pitfalls: ["以为没写指数的 $x$、$y$ 指数是 $0$，会列错等式。$x$ 就是 $x^1$，$y$ 就是 $y^1$。"],
  summary: "见到同类项，就让相同字母的指数分别相等，列方程求字母的值。" },

"7": { answer: "D",
  keys: [
    { q: "∠HFG=∠ABC", m: "两个图用同样的半径画弧时，$\\angle ABC$ 张开多大，由左图中点 $D$ 和点 $E$ 的距离决定，所以要把 $DE$ 的长搬到右图。", at: [[1, "$DE$ 长为半径画弧 $MN$"]] },
    { q: "弧 MN 和前一条弧交于点 H", src: "题图", m: "点 $H$ 在弧 $MN$ 上，点 $H$ 到弧 $MN$ 圆心的距离就是半径。", at: [[1, "交于点 $H$"]] },
    { goal: true, q: "弧 MN 是", m: "要说清两件事：圆心是哪个点，半径是哪条线段的长。" }],
  knowledge: [{ name: "尺规作一个角等于已知角", content: "先以已知角的顶点为圆心画弧，与角的两边相交；再以新角的顶点为圆心、用同样的半径画弧；最后用圆规量出已知角的弧与两边两个交点之间的距离，在新图上画弧定出另一边。" }],
  idea: "按作图的先后顺序，把每条弧的圆心和半径说出来，就能认出弧 $MN$ 是哪一步画的。",
  steps: [{ title: "按顺序说出每条弧", work: ["① 以点 $B$ 为圆心画弧，交 $BA$ 于点 $D$，交 $BC$ 于点 $E$", "② 以点 $F$ 为圆心，$BE$ 长为半径画弧，交 $FP$ 于点 $G$", "③ 以点 $G$ 为圆心，$DE$ 长为半径画弧 $MN$，与第 ② 步的弧交于点 $H$", "④ 画射线 $FH$，就得到 $\\angle HFG=\\angle ABC$（$FG=BE$，$FH=BD$，$GH=DE$，两个角张开得一样大）"], why: "第 ② 步只保证角的两边截得一样长，角张开多大还没有定，所以第 ③ 步要量 $DE$。" }],
  end: [1, "以点 $G$ 为圆心，$DE$ 长为半径画弧 $MN$"],
  options: [
    { key: "A", correct: false, reason: "以 $F$ 为圆心、$BE$ 长为半径的弧，是经过点 $G$ 和点 $H$ 的那条长弧，不是弧 $MN$。" },
    { key: "B", correct: false, reason: "圆心错了。点 $H$ 到点 $F$ 的距离等于 $BE$，不等于 $DE$。" },
    { key: "C", correct: false, reason: "半径错了。图中 $BE$ 比 $DE$ 长，如果用 $BE$ 长作半径，$GH$ 就和 $DE$ 不一样长，画出的角和 $\\angle ABC$ 不相等。" },
    { key: "D", correct: true, reason: "圆心是 $G$，半径是 $DE$ 的长，和步骤里画弧 $MN$ 的第 ③ 步一致。" }],
  pitfalls: ["记得要量 $DE$，却把圆心记成角的顶点 $F$，会错选 B。"],
  summary: "作一个角等于已知角：新图上要画两条弧。第一条以角的顶点为圆心，半径和已知角上的弧相同；第二条以第一条弧与射线的交点为圆心，半径是已知角上两个交点间的距离。" },

"8": { answer: "B",
  keys: [
    { q: "每 4 人共乘一车，最终剩余 1 辆车", m: "有 $1$ 辆车空着没人坐，坐了人的车比总数少 $1$ 辆。", at: [[1, "$(x-1)$ 辆"]] },
    { q: "每 3 人共乘一车，最终剩余 9 个人无车可乘", m: "每辆车都坐满 $3$ 人，车外还有 $9$ 人，总人数要加上 $9$。", at: [[2, "$3x+9$"]] },
    { q: "设共有 x 辆车", m: "两种坐法的人数都用 $x$ 表示。", at: [[1, "共有 $x$ 辆车"], [2, "$x$ 辆车全部坐满"]] },
    { goal: true, q: "所列方程正确", m: "让两种坐法算出的总人数相等。" }],
  knowledge: [{ name: "列方程的方法", content: "找一个始终不变的量，用两种方法表示它，再用等号连起来。这类乘车问题中不变的是总人数和总车数。" }],
  idea: "先用第一种坐法表示总人数，再用第二种坐法表示总人数，最后写等号。",
  steps: [
    { title: "第一种坐法：每车 4 人", work: ["共有 $x$ 辆车，空 $1$ 辆，坐了人的车有 $(x-1)$ 辆", "总人数是 $4(x-1)$"], why: "“剩余 $1$ 辆车”剩的是车，所以要在车数上减 $1$。" },
    { title: "第二种坐法：每车 3 人", work: ["$x$ 辆车全部坐满，车上有 $3x$ 人，车外有 $9$ 人", "总人数是 $3x+9$"], why: "“剩余 $9$ 个人”剩的是人，所以要在人数上加 $9$。" },
    { title: "人数相等，列方程", work: ["$4(x-1)=3x+9$（两种坐法是同一批人，总人数不变）"] }],
  crux: 1, end: [3, "$4(x-1)=3x+9$"],
  options: [
    { key: "A", correct: false, reason: "$x+1$ 表示车还少 $1$ 辆，题目说的是多出 $1$ 辆空车。" },
    { key: "B", correct: true, reason: "左边是每车 $4$ 人时的总人数，右边是每车 $3$ 人时的总人数。" },
    { key: "C", correct: false, reason: "$4x+1$ 把“剩余 $1$ 辆车”当成了“剩余 $1$ 个人”。" },
    { key: "D", correct: false, reason: "左边把 $1$ 辆车当成了 $1$ 个人；右边的 $9$ 人坐不上车，也算在总人数里，应该加 $9$，不是减 $9$。" }],
  check: "解这个方程得 $x=13$。第一种坐法有 $4\\times(13-1)=48$ 人，第二种坐法有 $3\\times13+9=48$ 人，人数相同。",
  pitfalls: ["分不清剩的是车还是人：剩车，在车数上减；剩人，在人数上加。"],
  summary: "同一批人两种坐法，用两个式子表示总人数，再写成相等。" },

"9": { answer: "C",
  keys: [
    { q: "长为 25cm", m: "$AM$、$MN$、$BN$ 三段合起来是 $25$ cm，求出 $AM+BN$，就能求 $MN$。", at: [[1, "$MN=AB-(AM+BN)=25-(AM+BN)$"]] },
    { q: "任意取两点 M、N", m: "$M$、$N$ 的位置没有固定，折过来以后，$A'$ 可能在 $B'$ 的左边，也可能在 $B'$ 的右边，要分两种情况。", at: [[2, "$A'$ 在 $B'$ 的左边"], [3, "$A'$ 在 $B'$ 的右边"]] },
    { q: "分别将 AM、BN 沿点 M、N 折叠", m: "折叠前后长度不变，$M$ 是 $AA'$ 的中点，$N$ 是 $BB'$ 的中点。", at: [[1, "$AM=MA'$，$BN=NB'$"]] },
    { q: "A'B' = 5cm", m: "用它和绳长 $25$ cm 算出 $AA'+BB'$。", at: [[2, "$AA'+BB'=AB-A'B'=25-5=20$"], [3, "$AA'+BB'=AB+A'B'=25+5=30$"]] },
    { goal: true, q: "MN 的长", m: "两种情况各算一个答案。" }],
  knowledge: [{ name: "折叠与线段的中点", content: "把线段沿一点折叠，折叠前后的两段一样长，折叠的那个点就是中点。中点把线段分成相等的两段，每段是全长的一半。" }],
  idea: "先把 $MN$ 写成 $25$ 减去 $AM+BN$，再求 $AA'+BB'$，$AA'+BB'$ 的一半就是 $AM+BN$。$A'$ 和 $B'$ 谁在左边没有说，所以分两种情况算。",
  steps: [
    { title: "用折叠找相等的线段", work: ["$AM=MA'$，$BN=NB'$（折叠前后长度不变）", "$\\therefore AM=\\dfrac{1}{2}AA'$，$BN=\\dfrac{1}{2}BB'$（线段中点的定义）", "$\\therefore AM+BN=\\dfrac{1}{2}(AA'+BB')$（两个等式的左右两边分别相加）", "$MN=AB-(AM+BN)=25-(AM+BN)$（$AB$ 由 $AM$、$MN$、$BN$ 三段组成，$AB=25$ cm）"], why: "$M$、$N$ 的位置不知道，单独求 $AM$、$BN$ 求不出来，把 $AM+BN$ 当成一个整体来求。" },
    { title: "情况一：A' 在 B' 的左边（图解第一幅）", work: ["$A'$ 在 $B'$ 的左边时，$AA'$、$A'B'$、$B'B$ 三段正好拼成 $AB$", "$AA'+BB'=AB-A'B'=25-5=20$", "$AM+BN=\\dfrac{1}{2}\\times20=10$", "$MN=25-10=15$（cm）"], why: "这是题图画出来的情况。" },
    { title: "情况二：A' 在 B' 的右边（图解第二幅）", work: ["$A'$ 在 $B'$ 的右边时，$A'B'$ 这一段既在 $AA'$ 里，又在 $BB'$ 里，相加时算了两次", "$AA'+BB'=AB+A'B'=25+5=30$", "$AM+BN=\\dfrac{1}{2}\\times30=15$", "$MN=25-15=10$（cm）", "$\\therefore MN$ 的长为 $10$ cm 或 $15$ cm（综合两种情况）"], why: "题目只说 $A'B'=5$ cm，没有说谁在左边，折过来的两段可以重叠。" }],
  crux: 3, end: [3, "$\\therefore MN$ 的长为 $10$ cm 或 $15$ cm"],
  options: [
    { key: "A", correct: false, reason: "只算了 $A'$ 在 $B'$ 右边的情况，漏了 $15$ cm。" },
    { key: "B", correct: false, reason: "$25$ cm 是整条绳子 $AB$ 的长，$MN$ 只是绳子中间的一段。" },
    { key: "C", correct: true, reason: "两种情况都算到了。" },
    { key: "D", correct: false, reason: "$15$ cm 对，但 $25$ cm 是绳子全长，并且漏了 $10$ cm。" }],
  pitfalls: ["只看题图，以为折过来的两段一定不重叠，会漏掉 $10$ cm。"],
  summary: "题目说“任意”取点、又只给两点的距离时，要想一想两点的左右位置能不能交换，每种位置都算一次。",
  figures: [
    { svg: "<svg viewBox=\"0 0 420 172\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"30\" y1=\"70\" x2=\"87.6\" y2=\"70\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><line x1=\"303.6\" y1=\"70\" x2=\"390\" y2=\"70\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><line x1=\"87.6\" y1=\"70\" x2=\"303.6\" y2=\"70\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"87.6\" y1=\"64\" x2=\"145.2\" y2=\"64\" stroke=\"#2563eb\" stroke-width=\"3\"/><line x1=\"217.2\" y1=\"76\" x2=\"303.6\" y2=\"76\" stroke=\"#16a34a\" stroke-width=\"3\"/><line x1=\"30\" y1=\"60\" x2=\"30\" y2=\"80\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"87.6\" y1=\"60\" x2=\"87.6\" y2=\"80\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"145.2\" y1=\"60\" x2=\"145.2\" y2=\"80\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"217.2\" y1=\"60\" x2=\"217.2\" y2=\"80\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"303.6\" y1=\"60\" x2=\"303.6\" y2=\"80\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"390\" y1=\"60\" x2=\"390\" y2=\"80\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><path d=\"M34,52 Q87.6,12 141.2,50\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><polygon points=\"141.2,52 132.2,46.5 137.7,42\" fill=\"#2563eb\" stroke=\"none\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M386,52 Q303.6,12 221.2,50\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.4\"/><polygon points=\"221.2,52 230.2,46.5 224.7,42\" fill=\"#16a34a\" stroke=\"none\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><text x=\"30\" y=\"99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"87.6\" y=\"99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">M</text><text x=\"145.2\" y=\"99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A'</text><text x=\"217.2\" y=\"99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B'</text><text x=\"303.6\" y=\"99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">N</text><text x=\"390\" y=\"99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><line x1=\"145.2\" y1=\"114\" x2=\"217.2\" y2=\"114\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><line x1=\"145.2\" y1=\"109\" x2=\"145.2\" y2=\"119\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><line x1=\"217.2\" y1=\"109\" x2=\"217.2\" y2=\"119\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><text x=\"181.2\" y=\"131\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"middle\">5 cm</text><line x1=\"87.6\" y1=\"146\" x2=\"303.6\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"87.6\" y1=\"141\" x2=\"87.6\" y2=\"151\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"303.6\" y1=\"141\" x2=\"303.6\" y2=\"151\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"195.6\" y=\"163\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\"><tspan font-style=\"italic\">MN</tspan> = 15 cm</text></svg>", caption: "情况一：$A'$ 在 $B'$ 的左边，两段折过来以后不重叠，$MN=15$ cm。图中取 $AM=4$ cm 作例子。", legend: [{ color: "#2563eb", style: "solid", label: "$AM$ 折过来得到的 $MA'$" }, { color: "#16a34a", style: "solid", label: "$BN$ 折过来得到的 $NB'$" }, { color: "#e11d48", style: "mark", label: "$A'B'=5$ cm" }] },
    { svg: "<svg viewBox=\"0 0 420 172\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"30\" y1=\"70\" x2=\"130.8\" y2=\"70\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><line x1=\"274.8\" y1=\"70\" x2=\"390\" y2=\"70\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/><line x1=\"130.8\" y1=\"70\" x2=\"274.8\" y2=\"70\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"130.8\" y1=\"64\" x2=\"231.6\" y2=\"64\" stroke=\"#2563eb\" stroke-width=\"3\"/><line x1=\"159.6\" y1=\"76\" x2=\"274.8\" y2=\"76\" stroke=\"#16a34a\" stroke-width=\"3\"/><line x1=\"30\" y1=\"60\" x2=\"30\" y2=\"80\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"130.8\" y1=\"60\" x2=\"130.8\" y2=\"80\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"231.6\" y1=\"60\" x2=\"231.6\" y2=\"80\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"159.6\" y1=\"60\" x2=\"159.6\" y2=\"80\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"274.8\" y1=\"60\" x2=\"274.8\" y2=\"80\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"390\" y1=\"60\" x2=\"390\" y2=\"80\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><path d=\"M34,52 Q130.8,12 227.6,50\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><polygon points=\"227.6,52 218.6,46.5 224.1,42\" fill=\"#2563eb\" stroke=\"none\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M386,52 Q274.8,12 163.6,50\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.4\"/><polygon points=\"163.6,52 172.6,46.5 167.1,42\" fill=\"#16a34a\" stroke=\"none\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><text x=\"30\" y=\"99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"130.8\" y=\"99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">M</text><text x=\"231.6\" y=\"99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A'</text><text x=\"159.6\" y=\"99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B'</text><text x=\"274.8\" y=\"99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">N</text><text x=\"390\" y=\"99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><line x1=\"159.6\" y1=\"114\" x2=\"231.6\" y2=\"114\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><line x1=\"159.6\" y1=\"109\" x2=\"159.6\" y2=\"119\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><line x1=\"231.6\" y1=\"109\" x2=\"231.6\" y2=\"119\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><text x=\"195.6\" y=\"131\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"middle\">5 cm</text><line x1=\"130.8\" y1=\"146\" x2=\"274.8\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"130.8\" y1=\"141\" x2=\"130.8\" y2=\"151\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"274.8\" y1=\"141\" x2=\"274.8\" y2=\"151\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"202.8\" y=\"163\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\"><tspan font-style=\"italic\">MN</tspan> = 10 cm</text></svg>", caption: "情况二：$A'$ 在 $B'$ 的右边，两段折过来以后重叠了 $5$ cm，$MN=10$ cm。图中取 $AM=7$ cm 作例子。", legend: [{ color: "#2563eb", style: "solid", label: "$AM$ 折过来得到的 $MA'$" }, { color: "#16a34a", style: "solid", label: "$BN$ 折过来得到的 $NB'$" }, { color: "#e11d48", style: "mark", label: "重叠的一段 $A'B'=5$ cm" }] }] },

"10": { answer: "D",
  keys: [
    { q: "其余各数都等于该数“两肩”上的数之和", m: "上一行的每个数，都会加到下一行的两个数里，所以下一行的和是上一行的 $2$ 倍。", at: [[2, "每个数都在下一行用了 $2$ 次"]] },
    { q: "第 n 行的数字之和记为 S(n)", m: "先把图中前五行的和算出来，再找规律。", at: [[1, "$S(1)=1$"]] },
    { goal: true, q: "S(2025) 的末位数字", m: "只要个位上的数，不用算出整个数。" }],
  knowledge: [
    { name: "乘方", content: "$n$ 个相同的数 $a$ 相乘，记作 $a^n$。" },
    { name: "末位数字的循环", content: "$2^1$、$2^2$、$2^3$、$2^4$、… 的末位数字按 $2$、$4$、$8$、$6$ 的顺序，每 $4$ 个一循环。用指数除以 $4$，看余数就知道末位数字；没有余数时取循环里的最后一个。" }],
  idea: "先算前几行的和，找出 $S(n)$ 的公式，再看 $2$ 的乘方的末位数字怎样循环。",
  steps: [
    { title: "算出前五行的和", work: ["$S(1)=1$", "$S(2)=1+1=2$", "$S(3)=1+2+1=4$", "$S(4)=1+3+3+1=8$", "$S(5)=1+4+6+4+1=16$"], why: "找规律先算几个小的，图里正好给了五行。" },
    { title: "写出 S(n) 的公式", work: ["上一行的每个数都在下一行用了 $2$ 次：一次加给左下方的数，一次加给右下方的数（两端的 $1$ 看成 $0+1$ 和 $1+0$）", "所以从第 $2$ 行起，每一行的和是上一行的 $2$ 倍", "从第 $1$ 行到第 $n$ 行，一共乘了 $(n-1)$ 次 $2$", "$\\therefore S(n)=2^{n-1}$（第 $1$ 行的和是 $1$，乘 $(n-1)$ 个 $2$）", "$S(2025)=2^{2025-1}=2^{2024}$（把 $n=2025$ 代入）"], why: "$1$、$2$、$4$、$8$、$16$ 每次都乘 $2$，所以想到 $2$ 的乘方。" },
    { title: "看末位数字的循环", work: ["$2^1=2$，$2^2=4$，$2^3=8$，$2^4=16$，$2^5=32$，末位数字按 $2$、$4$、$8$、$6$ 每 $4$ 个一循环", "$2024\\div4=506$，没有余数", "$\\therefore 2^{2024}$ 的末位数字是 $6$（没有余数，取一个循环里的最后一个数）"], why: "$2^{2024}$ 太大，算不出来，但末位数字会循环。" }],
  crux: 2, end: [3, "$\\therefore 2^{2024}$ 的末位数字是 $6$"],
  options: [
    { key: "A", correct: false, reason: "把 $S(n)$ 当成 $2^n$，用 $2025$ 除以 $4$ 余 $1$，就会得到 $2$。第 $5$ 行的和是 $16$，等于 $2^4$，指数比行数少 $1$。" },
    { key: "B", correct: false, reason: "指数除以 $4$ 余 $2$ 时，末位数字才是 $4$。" },
    { key: "C", correct: false, reason: "指数除以 $4$ 余 $3$ 时，末位数字才是 $8$。" },
    { key: "D", correct: true, reason: "指数 $2024$ 能被 $4$ 整除，末位数字和 $2^4=16$ 的末位数字相同。" }],
  pitfalls: ["指数写成行数 $2025$，会错选 A。写完公式，用第 $1$ 行的和是 $1$ 检查一下。"],
  summary: "求很大的乘方的末位数字：先列出前几个的末位，找到几个一循环，再用指数除以循环的个数看余数。" },

"11": { answer: "0.4",
  keys: [
    { q: "(10±0.2)kg", m: "标准质量是 $10$ kg，最多重 $0.2$ kg，最多轻 $0.2$ kg。", at: [[1, "$10+0.2=10.2$"], [1, "$10-0.2=9.8$"]] },
    { goal: true, q: "最多相差", m: "用最重的一袋减去最轻的一袋。" }],
  knowledge: [{ name: "正负数表示误差", content: "$10\\pm0.2$ 表示：最大是 $10+0.2$，最小是 $10-0.2$，合格的质量都在这两个数之间（包括这两个数）。" }],
  idea: "先求最重和最轻各是多少，再相减。",
  steps: [{ title: "最重减最轻", work: ["最重的一袋：$10+0.2=10.2$（kg）", "最轻的一袋：$10-0.2=9.8$（kg）", "最多相差：$10.2-9.8=0.4$（kg）"], why: "相差最多，一定是一袋最重、另一袋最轻。" }],
  end: [1, "$10.2-9.8=0.4$"],
  pitfalls: ["直接填 $0.2$。$0.2$ kg 是一袋米和标准质量 $10$ kg 最多相差的数，不是两袋米相差的数。"],
  summary: "问最多相差多少，用最大值减最小值。" },

"12": { answer: "10",
  keys: [
    { q: "一个顶点出发可以作 7 条对角线", m: "一个顶点不能和自己连，也不能和左右相邻的两个顶点连对角线，所以对角线条数比顶点数少 $3$。", at: [[1, "$n-3=7$"]] },
    { goal: true, q: "多边形的边数", m: "边数和顶点数相等，设为 $n$，列方程求。" }],
  knowledge: [{ name: "从一个顶点出发的对角线", content: "对角线是连接多边形两个不相邻顶点的线段。从 $n$ 边形的一个顶点出发，可以作 $(n-3)$ 条对角线。" }],
  idea: "先数一个顶点能和几个顶点连对角线，再列方程。",
  steps: [{ title: "列方程求边数", work: ["设这个多边形有 $n$ 条边，那么它有 $n$ 个顶点", "从其中一个顶点 $A$ 出发：去掉 $A$ 自己和与 $A$ 相邻的 $2$ 个顶点，还剩 $(n-3)$ 个顶点", "$A$ 和剩下的每个顶点各连 $1$ 条对角线，一共 $(n-3)$ 条", "$n-3=7$（题目说可以作 $7$ 条）", "$n=7+3$（移项）", "$n=10$"], why: "$A$ 不能和自己连；$A$ 和相邻的 $2$ 个顶点连成的是边，不是对角线。所以一共减去 $3$。" }],
  end: [1, "$n=10$"],
  pitfalls: ["只去掉相邻的 $2$ 个顶点，忘了去掉顶点自己，列成 $n-2=7$，会错填 $9$。"],
  summary: "从一个顶点出发的对角线条数加 $3$，就是多边形的边数。" },

"13": { answer: "7",
  keys: [
    { q: "2x=4", m: "这个方程里没有 $k$，能直接求出 $x$。", at: [[1, "$2x=4$"]] },
    { q: "3x−k=−1", m: "把求出的 $x$ 代进来，就变成只含 $k$ 的方程。", at: [[2, "$3x-k=-1$"]] },
    { q: "解相同", m: "第一个方程的解，也能让第二个方程左右两边相等。", at: [[2, "两个方程的解相同"]] },
    { goal: true, q: "k 的值", m: "解关于 $k$ 的方程。" }],
  knowledge: [{ name: "方程的解", content: "能使方程左右两边相等的未知数的值，叫做方程的解。已知方程的解，可以把它代入方程。" }],
  idea: "先解没有 $k$ 的方程求出 $x$，再代入有 $k$ 的方程。",
  steps: [
    { title: "解第一个方程", work: ["$2x=4$", "$x=2$（两边都除以 $2$）"], why: "先做能直接解的那个方程。" },
    { title: "代入第二个方程，求 k", work: ["把 $x=2$ 代入 $3x-k=-1$（两个方程的解相同）", "$3\\times2-k=-1$", "$6-k=-1$", "$-k=-1-6$（移项）", "$-k=-7$", "$k=7$（两边都除以 $-1$）"] }],
  crux: 2, end: [2, "$k=7$"],
  pitfalls: ["做到 $-k=-7$ 就停下来，或者写成 $k=-7$。两边都要除以 $-1$，负号都变成正号。"],
  summary: "两个方程的解相同：先解只含 $x$ 的方程，再把求出的 $x$ 代入含 $k$ 的方程。" },

"14": { answer: "35",
  keys: [
    { q: "长方形纸片 ABCD", m: "长方形的角都是直角，所以 $\\angle BAD=90^\\circ$。", at: [[1, "$\\angle BAD=90^\\circ$"]] },
    { q: "沿 AE 折叠", m: "折叠前后的角能重合，$\\angle DAE$ 和 $\\angle EAD'$ 一样大。", at: [[2, "$\\angle DAE=\\angle EAD'$"]] },
    { q: "∠BAD'=20°", m: "从 $90^\\circ$ 里减去 $20^\\circ$，得到 $\\angle DAD'$。", at: [[1, "$\\angle DAD'=\\angle BAD-\\angle BAD'=90^\\circ-20^\\circ=70^\\circ$"]] },
    { goal: true, q: "∠EAD'", m: "折痕 $AE$ 把 $\\angle DAD'$ 分成相等的两个角，$\\angle EAD'$ 是其中一个。" }],
  knowledge: [{ name: "折叠的性质", content: "图形折叠后，折过去的部分和原来的部分能完全重合，对应的角相等，对应的线段也相等。边折叠前后的两个位置组成一个角，折痕平分这个角：$AD$ 折到 $AD'$，折痕 $AE$ 就平分 $\\angle DAD'$。" }],
  idea: "先用直角减去 $20^\\circ$，求出 $\\angle DAD'$，再除以 $2$。",
  steps: [
    { title: "求 ∠DAD' 的度数", work: ["$\\angle BAD=90^\\circ$（长方形的四个角都是直角）", "$\\angle DAD'=\\angle BAD-\\angle BAD'=90^\\circ-20^\\circ=70^\\circ$"], why: "已知角和要求的角都在 $\\angle BAD$ 里面，而 $\\angle BAD$ 是直角。" },
    { title: "用折叠平分 ∠DAD'", work: ["$\\angle DAE=\\angle EAD'$（折叠前后对应的角相等）", "$\\therefore \\angle EAD'=\\dfrac{1}{2}\\angle DAD'$（角平分线的定义）", "$\\angle EAD'=\\dfrac{1}{2}\\times70^\\circ=35^\\circ$"], why: "看到“折叠”，就去找折叠前后重合的角。" }],
  crux: 2, end: [2, "$\\angle EAD'=\\dfrac{1}{2}\\times70^\\circ=35^\\circ$"],
  pitfalls: ["算出 $\\angle DAD'=70^\\circ$ 就填 $70$，忘了折痕 $AE$ 把 $\\angle DAD'$ 分成两个相等的角。"],
  summary: "折叠求角：折痕两边的对应角相等，再和直角、平角这些已知的大角一起算。" },

"15": { answer: "38",
  keys: [
    { q: "杯子的高度是 10cm", m: "最下面的一个杯子占 $10$ cm。", at: [[2, "第 $1$ 个杯子高 $10$ cm"]] },
    { q: "两个以及三个这种杯子叠放时高度如图所示", m: "图中两个叠放高 $14$ cm，三个叠放高 $18$ cm，相减能知道每多一个杯子增高多少。", at: [[1, "$14-10=4$"], [1, "$18-14=4$"]] },
    { q: "8 个这种杯子", m: "除去第 $1$ 个，后面还有 $7$ 个，每多叠 $1$ 个，高度就增加一次。", at: [[2, "$8-1=7$（个）"]] },
    { goal: true, q: "叠放在一起高度", m: "第一个杯子的高度加上后面 $7$ 个增加的高度。" }],
  knowledge: [{ name: "叠放问题的规律", content: "叠放 $n$ 个同样的杯子，总高度等于第 $1$ 个的高度加上 $(n-1)$ 个“增加的高度”。" }],
  idea: "先求每多叠 $1$ 个杯子高度增加多少，再看 $8$ 个杯子要增加几次。",
  steps: [
    { title: "求每多 1 个杯子增加的高度", work: ["从 $1$ 个到 $2$ 个，增加 $14-10=4$（cm）", "从 $2$ 个到 $3$ 个，增加 $18-14=4$（cm）"], why: "叠上去的杯子只露出一部分，要看高度的变化，不能直接加 $10$。" },
    { title: "求 8 个杯子的总高度", work: ["第 $1$ 个杯子高 $10$ cm，后面还有 $8-1=7$（个）", "$10+4\\times7=10+28=38$（cm）"] }],
  crux: 1, end: [2, "$10+4\\times7=10+28=38$"],
  pitfalls: ["把增加的次数当成 $8$ 次，算成 $10+4\\times8=42$。第 $1$ 个杯子的高度已经算在 $10$ cm 里了。"],
  summary: "每次增加同样多的规律题：总数等于第一个加上增加量乘（个数减 $1$）。" },

"16": { answer: "$\\dfrac{8}{3}$ 或 $\\dfrac{10}{3}$",
  keys: [
    { q: "2<a<4", m: "$a>2$，说明第一个正方形的边长是 $2$；$a<4$，说明剩下的 $a-2$ 比 $2$ 小。", at: [[1, "$\\because a>2$"], [1, "$\\because a<4$"], [4, "都满足 $2<a<4$"]] },
    { q: "宽为 2", m: "第一次割出的最大正方形，边长就是短边 $2$。", at: [[1, "边长是 $2$"]] },
    { q: "分割出一个最大的正方形", m: "正方形要最大，边长就取当时那个长方形的短边。", at: [[1, "短边是 $a-2$"]] },
    { q: "恰好能把这个长方形分割成四个正方形且无剩余", m: "割掉两个正方形以后，剩下的长方形正好分成两个一样的正方形，长是宽的 $2$ 倍。", at: [[2, "长是宽的 $2$ 倍"]] },
    { goal: true, q: "a 的值", m: "割掉两个正方形后，剩下的长方形哪条边是长，题目没有说，要分两种情况列方程。" }],
  knowledge: [{ name: "长方形分成两个正方形", content: "一个长方形恰好能分成两个正方形时，这两个正方形的边长都等于长方形的宽，所以长方形的长是宽的 $2$ 倍。" }],
  idea: "先割两次，用 $a$ 表示剩下的长方形的两条边。剩下的长方形要分成两个正方形，长就是宽的 $2$ 倍，再分两种情况列方程。",
  steps: [
    { title: "割两次，表示剩下的长方形", work: ["$\\because a>2$，$\\therefore$ 第一个正方形的边长是 $2$（最大正方形的边长等于短边）", "剩下的长方形两条边是 $a-2$ 和 $2$", "$\\because a<4$，$\\therefore a-2<2$，短边是 $a-2$（$a$ 比 $4$ 小，$a-2$ 就比 $4-2=2$ 小）", "第二个正方形的边长是 $a-2$（最大正方形的边长等于短边）", "长为 $2$ 的那条边割去 $a-2$，还剩 $2-(a-2)=2-a+2=4-a$", "割掉第二个正方形后，剩下的长方形两条边是 $a-2$ 和 $4-a$"], why: "题目说了割法，就按顺序一步一步割，每次都先找短边。" },
    { title: "找剩下的长方形两条边的关系", work: ["一共割成 $4$ 个正方形，已经割了 $2$ 个，还要正好分成 $4-2=2$ 个", "$\\therefore$ 剩下的长方形长是宽的 $2$ 倍（长方形恰好分成两个正方形）"], why: "$a-2$ 和 $4-a$ 哪个长还不知道，所以下面分两种情况。" },
    { title: "情况一：4−a 是长（图解第一幅）", work: ["$4-a=2(a-2)$（长是宽的 $2$ 倍，宽是 $a-2$）", "$4-a=2a-4$（去括号）", "$-a-2a=-4-4$（移项）", "$-3a=-8$（合并同类项）", "$a=\\dfrac{8}{3}$（两边都除以 $-3$）"] },
    { title: "情况二：a−2 是长（图解第二幅）", work: ["$a-2=2(4-a)$（长是宽的 $2$ 倍，宽是 $4-a$）", "$a-2=8-2a$（去括号）", "$a+2a=8+2$（移项）", "$3a=10$（合并同类项）", "$a=\\dfrac{10}{3}$（两边都除以 $3$）", "$\\dfrac{8}{3}$ 和 $\\dfrac{10}{3}$ 都满足 $2<a<4$，所以 $a$ 的值为 $\\dfrac{8}{3}$ 或 $\\dfrac{10}{3}$"] }],
  crux: 2, end: [4, "$a$ 的值为 $\\dfrac{8}{3}$ 或 $\\dfrac{10}{3}$"],
  check: "$a=\\dfrac{8}{3}$ 时，四个正方形的边长是 $2$、$\\dfrac{2}{3}$、$\\dfrac{2}{3}$、$\\dfrac{2}{3}$，后三个上下叠起来高 $\\dfrac{2}{3}\\times3=2$，正好等于原长方形的宽 $2$。$a=\\dfrac{10}{3}$ 时，边长是 $2$、$\\dfrac{4}{3}$、$\\dfrac{2}{3}$、$\\dfrac{2}{3}$，第二个正方形和它下面的小正方形合起来高 $\\dfrac{4}{3}+\\dfrac{2}{3}=2$，也正好等于原长方形的宽 $2$。",
  pitfalls: ["只想到后三个正方形一样大，漏掉 $a=\\dfrac{10}{3}$。剩下的长方形可能竖着长，也可能横着长。"],
  summary: "按步骤分割的题：用字母表示每次剩下的两条边，分不清哪条边长时就分情况列方程。",
  figures: [
    { svg: "<svg viewBox=\"0 0 380 236\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"208,90 264,90 264,202 208,202\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40,34 264,34 264,202 40,202\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"208\" y1=\"34\" x2=\"208\" y2=\"202\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"208\" y1=\"90\" x2=\"264\" y2=\"90\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"208\" y1=\"146\" x2=\"264\" y2=\"146\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><text x=\"124\" y=\"124\" font-family=\"sans-serif\" font-size=\"17\" fill=\"#1f2937\" text-anchor=\"middle\">①</text><text x=\"236\" y=\"68\" font-family=\"sans-serif\" font-size=\"17\" fill=\"#1f2937\" text-anchor=\"middle\">②</text><text x=\"236\" y=\"124\" font-family=\"sans-serif\" font-size=\"17\" fill=\"#1f2937\" text-anchor=\"middle\">③</text><text x=\"236\" y=\"180\" font-family=\"sans-serif\" font-size=\"17\" fill=\"#1f2937\" text-anchor=\"middle\">④</text><text x=\"152\" y=\"22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">a</text><text x=\"26\" y=\"123\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">2</text><text x=\"124\" y=\"222\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">2</text><text x=\"236\" y=\"222\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\"><tspan font-style=\"italic\">a</tspan>−2</text><text x=\"272\" y=\"67\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"start\"><tspan font-style=\"italic\">a</tspan>−2</text><text x=\"272\" y=\"151\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#2563eb\" text-anchor=\"start\">4−<tspan font-style=\"italic\">a</tspan></text></svg>", caption: "情况一：剩下的长方形（蓝色）竖着长，$4-a$ 是 $a-2$ 的 $2$ 倍，$a=\\dfrac{8}{3}$。", legend: [{ color: "#e11d48", style: "dash", label: "分割线，①②③④ 是割出的先后顺序" }, { color: "#2563eb", style: "fill", label: "割掉 ①② 后剩下的长方形，分成 ③ 和 ④" }] },
    { svg: "<svg viewBox=\"0 0 380 236\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"208,146 320,146 320,202 208,202\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40,34 320,34 320,202 40,202\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"208\" y1=\"34\" x2=\"208\" y2=\"202\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"208\" y1=\"146\" x2=\"320\" y2=\"146\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"264\" y1=\"146\" x2=\"264\" y2=\"202\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><text x=\"124\" y=\"124\" font-family=\"sans-serif\" font-size=\"17\" fill=\"#1f2937\" text-anchor=\"middle\">①</text><text x=\"264\" y=\"96\" font-family=\"sans-serif\" font-size=\"17\" fill=\"#1f2937\" text-anchor=\"middle\">②</text><text x=\"236\" y=\"180\" font-family=\"sans-serif\" font-size=\"17\" fill=\"#1f2937\" text-anchor=\"middle\">③</text><text x=\"292\" y=\"180\" font-family=\"sans-serif\" font-size=\"17\" fill=\"#1f2937\" text-anchor=\"middle\">④</text><text x=\"180\" y=\"22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">a</text><text x=\"26\" y=\"123\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">2</text><text x=\"124\" y=\"222\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">2</text><text x=\"264\" y=\"222\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\"><tspan font-style=\"italic\">a</tspan>−2</text><text x=\"328\" y=\"95\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"start\"><tspan font-style=\"italic\">a</tspan>−2</text><text x=\"328\" y=\"179\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#2563eb\" text-anchor=\"start\">4−<tspan font-style=\"italic\">a</tspan></text></svg>", caption: "情况二：剩下的长方形（蓝色）横着长，$a-2$ 是 $4-a$ 的 $2$ 倍，$a=\\dfrac{10}{3}$。", legend: [{ color: "#e11d48", style: "dash", label: "分割线，①②③④ 是割出的先后顺序" }, { color: "#2563eb", style: "fill", label: "割掉 ①② 后剩下的长方形，分成 ③ 和 ④" }] }] },

"17(1)": { answer: "7",
  keys: [
    { q: "前排左边、中间各 1 层", src: "题图", m: "前排是靠近“正面”箭头的一排，一共 $2$ 个。", at: [[1, "前排：$1+1=2$（个）"]] },
    { q: "后排中间 3 层，右边 2 层", src: "题图", m: "上面的小正方体要靠下面的托住，所以被挡住的也要数进去。", at: [[1, "后排：$3+2=5$（个）"]] },
    { goal: true, q: "这个几何体由", m: "一排一排地数，再相加。" }],
  knowledge: [{ name: "数小正方体的个数", content: "按排（或按层）分开数，每个位置有几层就有几个小正方体，最后相加。看不见的、在下面托着的也要数。" }],
  idea: "分成前排和后排，数出每个位置的层数，再加起来。",
  steps: [{ title: "分前后两排数", work: ["前排：$1+1=2$（个），左边 $1$ 层，中间 $1$ 层", "后排：$3+2=5$（个），中间 $3$ 层，右边 $2$ 层", "一共：$2+5=7$（个）"], why: "后排中间最下面的 $1$ 个被前排挡住了，分排数才不会漏掉。" }],
  end: [1, "$2+5=7$"],
  check: "按层数：第一层 $4$ 个，第二层 $2$ 个，第三层 $1$ 个，$4+2+1=7$（个），结果相同。",
  pitfalls: ["只数看得见的小正方体，漏掉后排中间最下面被挡住的那一个，会错填 $6$。"],
  summary: "数小正方体：先分排，再数每个位置的层数，看不见的也要数。" },

"17(2)": { answer: "从左面看：有 2 列，左列 3 个正方形，右列 1 个正方形；从上面看：有 2 行，上行在中间、右边各 1 个正方形，下行在左边、中间各 1 个正方形（见图解）",
  keys: [
    { q: "从左面", m: "站在几何体的左边看，后排在左手边，前排在右手边。每列的高度取这一排最高的层数。", at: [[1, "后排在左手边，前排在右手边"]] },
    { q: "上面看", m: "从上往下看，每个位置不管有几层，都只看到 $1$ 个正方形。", at: [[2, "都只看到 $1$ 个正方形"]] },
    { goal: true, q: "形状图", m: "先定每列、每行有几个正方形，再画到方格里。" }],
  knowledge: [{ name: "从不同方向看物体", content: "从左面看：看到的列数等于前后的排数，每列的高度等于这一排里最高的层数。从上面看：看到的是每个位置上有没有小正方体，和层数没有关系。" }],
  idea: "用第 (1) 问数出的层数：前排左边、中间各 $1$ 层；后排中间 $3$ 层，右边 $2$ 层。先画从左面看到的，再画从上面看到的。",
  steps: [
    { title: "画从左面看到的形状", work: ["站在左边看，后排在左手边，前排在右手边", "后排最高 $3$ 层，所以左列画 $3$ 个正方形", "前排最高 $1$ 层，所以右列画 $1$ 个正方形，和左列最下面的正方形并排"], why: "站在左边看，同一排里靠右的小正方体会被靠左的挡住，所以每一排只看最高有几层。" },
    { title: "画从上面看到的形状", work: ["从上往下看，有小正方体的位置都只看到 $1$ 个正方形", "后排画在上面一行：中间、右边各 $1$ 个，左边空着", "前排画在下面一行：左边、中间各 $1$ 个，右边空着"], why: "离“正面”近的前排画在下面，离“正面”远的后排画在上面。" }],
  crux: 1, end: [2, "左边、中间各 $1$ 个，右边空着"],
  pitfalls: ["从左面看时把前排和后排画反，$3$ 个正方形的一列画到了右边。可以转动身体想一想：站在左边看，“正面”在右手边。", "从上面看时，把 $3$ 层画成 $3$ 个正方形。层数在从上面看的图里看不出来。"],
  summary: "从左面看，每排取最高的层数；从上面看，每个有小正方体的位置画 $1$ 个正方形。",
  figures: [{ svg: "<svg viewBox=\"0 0 420 176\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"20\" y1=\"16\" x2=\"20\" y2=\"118\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"54\" y1=\"16\" x2=\"54\" y2=\"118\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"88\" y1=\"16\" x2=\"88\" y2=\"118\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"122\" y1=\"16\" x2=\"122\" y2=\"118\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"156\" y1=\"16\" x2=\"156\" y2=\"118\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"20\" y1=\"16\" x2=\"156\" y2=\"16\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"20\" y1=\"50\" x2=\"156\" y2=\"50\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"20\" y1=\"84\" x2=\"156\" y2=\"84\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"20\" y1=\"118\" x2=\"156\" y2=\"118\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><polygon points=\"20,16 54,16 54,50 20,50\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><polygon points=\"20,50 54,50 54,84 20,84\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><polygon points=\"20,84 54,84 54,118 20,118\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><polygon points=\"54,84 88,84 88,118 54,118\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><line x1=\"236\" y1=\"16\" x2=\"236\" y2=\"118\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"270\" y1=\"16\" x2=\"270\" y2=\"118\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"304\" y1=\"16\" x2=\"304\" y2=\"118\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"338\" y1=\"16\" x2=\"338\" y2=\"118\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"372\" y1=\"16\" x2=\"372\" y2=\"118\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"236\" y1=\"16\" x2=\"372\" y2=\"16\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"236\" y1=\"50\" x2=\"372\" y2=\"50\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"236\" y1=\"84\" x2=\"372\" y2=\"84\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"236\" y1=\"118\" x2=\"372\" y2=\"118\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><polygon points=\"270,50 304,50 304,84 270,84\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><polygon points=\"304,50 338,50 338,84 304,84\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><polygon points=\"236,84 270,84 270,118 236,118\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><polygon points=\"270,84 304,84 304,118 270,118\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><text x=\"37\" y=\"134\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#2563eb\" text-anchor=\"middle\">后排</text><text x=\"71\" y=\"134\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#2563eb\" text-anchor=\"middle\">前排</text><text x=\"88\" y=\"162\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">从左面看</text><text x=\"230\" y=\"72\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#2563eb\" text-anchor=\"end\">后排</text><text x=\"230\" y=\"106\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#2563eb\" text-anchor=\"end\">前排</text><text x=\"304\" y=\"162\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">从上面看</text></svg>", caption: "蓝色正方形就是要画的形状，“前排”“后排”只是帮助对位置，答题时不用写。", legend: [{ color: "#2563eb", style: "fill", label: "要画的正方形" }] }] },

"18(1)": { answer: "3",
  keys: [
    { q: "− (−12)", m: "减去 $-12$，等于加上 $-12$ 的相反数 $12$。", at: [[1, "$=(-6)+(-1)+(+12)+(-2)$"]] },
    { q: "− (+2)", m: "减去 $+2$，等于加上 $+2$ 的相反数 $-2$。", at: [[1, "$=(-6)+(-1)+(+12)+(-2)$"]] },
    { goal: true, q: "计算", m: "先把减法都变成加法，再相加。" }],
  knowledge: [{ name: "有理数的减法法则", content: "减去一个数，等于加上这个数的相反数。加减混合的算式，先用这个法则全部变成加法。" }],
  idea: "先把两个减法变成加法，再把负数放在一起加，最后加正数。",
  steps: [
    { title: "把减法变成加法", work: ["$(-6)+(-1)-(-12)-(+2)$", "$=(-6)+(-1)+(+12)+(-2)$（减去一个数，等于加上这个数的相反数）"], why: "全变成加法以后，才能交换位置，把负数放在一起。" },
    { title: "负数先相加，再加正数", work: ["$=(-6)+(-1)+(-2)+12$（加法交换律）", "$=-9+12$（同号相加，符号不变，绝对值相加）", "$=3$（异号相加：$12$ 的绝对值大，结果是正数，$12-9=3$）"] }],
  crux: 1, end: [2, "$=3$"],
  pitfalls: ["把 $-(-12)$ 写成 $-12$，会算成 $-21$。两个负号连在一起，要变成加 $12$。"],
  summary: "有理数加减混合：先把减法变成加法，再把同号的数放在一起加。" },

"18(2)": { answer: "-33",
  keys: [
    { q: "(−3)²", m: "$2$ 次方表示 $2$ 个 $-3$ 相乘，结果是正数 $9$。乘方要最先算。", at: [[1, "$(-3)^2=(-3)\\times(-3)=9$"]] },
    { q: "− 15 ÷ (−5)", m: "除法要先于减法算。$15\\div(-5)$ 是 $-3$，前面还有一个减号。", at: [[2, "$15\\div(-5)=-3$"]] }],
  knowledge: [{ name: "有理数的混合运算顺序", content: "先算乘方，再算乘除，最后算加减；有括号的，先算括号里面的。" }],
  idea: "按运算顺序做：先算 $(-3)^2$，再算左边的乘法和右边的除法，最后相减。",
  steps: [
    { title: "先算乘方", work: ["$(-3)^2=(-3)\\times(-3)=9$", "$(-4)\\times(-3)^2-15\\div(-5)=(-4)\\times9-15\\div(-5)$"], why: "乘方的级别最高，不能先算 $(-4)\\times(-3)$。" },
    { title: "再算乘除", work: ["$(-4)\\times9=-36$（异号相乘得负）", "$15\\div(-5)=-3$（异号相除得负）", "原式 $=-36-(-3)$"] },
    { title: "最后算减法", work: ["$-36-(-3)=-36+3$（减去一个数，等于加上这个数的相反数）", "$-36+3=-33$（异号相加：$-36$ 的绝对值大，结果是负数，$36-3=33$）"] }],
  crux: 1, end: [3, "$-36+3=-33$"],
  pitfalls: ["最后一步写成 $-36-3=-39$。减去的是 $-3$，要变成加 $3$。", "把 $(-3)^2$ 算成 $-9$ 或 $-6$，后面全错。"],
  summary: "混合运算先看有没有乘方，再看乘除，最后加减，每一步都先定符号。" },

"19": { answer: "化简得 $x^2y$；当 $x=-2$，$y=1$ 时，值为 $4$",
  keys: [
    { q: "3(x²y − 2y²)", m: "括号外的 $3$ 要乘括号里的每一项。", at: [[1, "$3x^2y-6y^2$"]] },
    { q: "− (2x²y − 6y²)", m: "括号前面是减号，去掉括号后，里面每一项都要变号。", at: [[1, "$-2x^2y+6y^2$"]] },
    { q: "x=−2，y=1", m: "化简以后再代入。$x$ 是负数，代入时要加括号。", at: [[3, "$=(-2)^2\\times1$"]] },
    { goal: true, q: "先化简，再求值", m: "先去括号、合并同类项，最后才代入数字。" }],
  knowledge: [
    { name: "去括号", content: "括号前是“$+$”号，去掉括号后各项不变号；括号前是“$-$”号，去掉括号后各项都变号。括号前有数字，用这个数字乘括号里的每一项。" },
    { name: "合并同类项", content: "同类项的系数相加，字母和字母的指数不变。" }],
  idea: "先去括号，再合并同类项，化到最简，最后把 $x$、$y$ 的值代入。",
  steps: [
    { title: "去括号", work: ["第一个括号：$3(x^2y-2y^2)$ 去括号得 $3x^2y-6y^2$（$3$ 乘每一项）", "第二个括号：$-(2x^2y-6y^2)$ 去括号得 $-2x^2y+6y^2$（括号前是减号，每一项都变号）", "原式 $=3x^2y-6y^2-2x^2y+6y^2$"], why: "两个括号里有同类项，去掉括号才能合并。" },
    { title: "合并同类项", work: ["$=(3x^2y-2x^2y)+(-6y^2+6y^2)$（把同类项放在一起）", "$=x^2y$（$3-2=1$，系数 $1$ 不写；$-6+6=0$，这一项没有了）"] },
    { title: "代入求值", work: ["当 $x=-2$，$y=1$ 时", "原式 $=(-2)^2\\times1$", "$=4\\times1$", "$=4$"], why: "$(-2)^2$ 表示 $2$ 个 $-2$ 相乘，结果是正数 $4$。" }],
  crux: 1, end: [3, "$=4$"],
  check: "不化简，直接代入原来的式子：$x^2y=4$，$y^2=1$，$3\\times(4-2\\times1)-(2\\times4-6\\times1)=6-2=4$，结果相同。",
  pitfalls: ["去第二个括号时只把第一项变号，写成 $-2x^2y-6y^2$，$y^2$ 的项就消不掉了。", "代入时写成 $-2^2$，会算成 $-4$。负数的乘方要加括号。"],
  summary: "化简求值三步走：去括号、合并同类项、代入，负数代入要加括号。" },

"20(1)": { answer: "$x=-1$",
  keys: [
    { q: "5x + 10 = 3 − 2x", m: "左右两边都有含 $x$ 的项，要把含 $x$ 的项移到左边，数字移到右边。", at: [[1, "$5x+2x=3-10$"]] },
    { goal: true, q: "解方程", m: "一步步变成“$x=$ 一个数”。" }],
  knowledge: [{ name: "移项", content: "把方程中的某一项改变符号后，从等号的一边移到另一边，叫做移项。依据是等式两边加上（或减去）同一个数或式子，等式仍然成立。" }],
  idea: "先移项，再合并同类项，最后把 $x$ 的系数化为 $1$。",
  steps: [{ title: "移项、合并、系数化为 1", work: ["$5x+10=3-2x$", "$5x+2x=3-10$（移项：$-2x$ 移到左边变成 $+2x$，$+10$ 移到右边变成 $-10$）", "$7x=-7$（合并同类项）", "$x=-1$（两边都除以 $7$）"], why: "把含 $x$ 的项放在一边，数字放在另一边，才能合并。" }],
  end: [1, "$x=-1$"],
  check: "把 $x=-1$ 代入：左边 $5\\times(-1)+10=5$，右边 $3-2\\times(-1)=5$，左右相等。",
  pitfalls: ["移项忘了变号，写成 $5x-2x=3+10$，会得到错误的 $3x=13$。"],
  summary: "移项一定要变号，没有移动的项不变号。" },

"20(2)": { answer: "$x=5$",
  keys: [
    { q: "(2x − 1)/3", m: "分母是 $3$。去分母后，分子 $2x-1$ 要用括号括起来。", at: [[1, "$4(2x-1)-12=3(x+3)$"]] },
    { q: "− 1 =", m: "减去的 $1$ 没有分母，去分母时 $1$ 也要乘 $12$，变成 $12$。这一项最容易漏乘。", at: [[1, "$1$ 也要乘 $12$"]] },
    { q: "(x + 3)/4", m: "分母是 $4$。$3$ 和 $4$ 的最小公倍数是 $12$，所以两边都乘 $12$。", at: [[1, "$3$ 和 $4$ 的最小公倍数是 $12$"]] }],
  knowledge: [{ name: "解一元一次方程的步骤", content: "去分母（两边每一项都乘各分母的最小公倍数）、去括号、移项、合并同类项、系数化为 $1$。" }],
  idea: "先去分母，把方程变成没有分数的方程，再去括号、移项、合并。",
  steps: [
    { title: "去分母", work: ["$\\dfrac{2x-1}{3}-1=\\dfrac{x+3}{4}$", "$3$ 和 $4$ 的最小公倍数是 $12$，两边每一项都乘 $12$，$1$ 也要乘 $12$", "$4(2x-1)-12=3(x+3)$（$12\\div3=4$，$12\\div4=3$）"], why: "有分母不好算，先把分母去掉。" },
    { title: "去括号，解方程", work: ["$8x-4-12=3x+9$（去括号）", "$8x-3x=9+4+12$（移项）", "$5x=25$（合并同类项）", "$x=5$（两边都除以 $5$）"] }],
  crux: 1, end: [2, "$x=5$"],
  check: "把 $x=5$ 代入：左边 $\\dfrac{2\\times5-1}{3}-1=3-1=2$，右边 $\\dfrac{5+3}{4}=2$，左右相等。",
  pitfalls: ["去分母时漏乘没有分母的 $1$，写成 $4(2x-1)-1=3(x+3)$，后面全错。", "去括号时 $4$ 只乘 $2x$，忘了乘 $-1$。"],
  summary: "去分母要让每一项都乘最小公倍数，没有分母的项也不能漏，分子要加括号。" },

"21": { answer: "$AC=7$",
  keys: [
    { q: "D 是线段 AB 的中点", m: "中点把 $AB$ 分成相等的两段，求出 $DB$，乘 $2$ 就是 $AB$。", at: [[2, "$\\therefore AB=2DB$"]] },
    { q: "CD=5", m: "图中 $B$ 在 $D$ 和 $C$ 之间，$CD$ 由 $DB$ 和 $BC$ 两段组成。", at: [[1, "$\\therefore DB=CD-BC=5-3=2$"]] },
    { q: "BC=3", m: "先用 $CD$ 减去 $BC$ 求 $DB$，最后用 $AB$ 加上 $BC$ 求 $AC$。", at: [[1, "$\\therefore DB=CD-BC=5-3=2$"], [3, "$AC=AB+BC=4+3=7$"]] },
    { goal: true, q: "求 AC 的长", m: "$AC$ 由 $AB$ 和 $BC$ 两段组成，还缺 $AB$。" }],
  knowledge: [{ name: "线段的中点", content: "点 $D$ 是线段 $AB$ 的中点，那么 $AD=DB=\\dfrac{1}{2}AB$，也就是 $AB=2DB$。" }],
  idea: "先求 $DB$，再用中点求 $AB$，最后加上 $BC$。",
  steps: [
    { title: "求 DB", work: ["$\\because CD=5$，$BC=3$", "$\\therefore DB=CD-BC=5-3=2$（点 $B$ 在线段 $CD$ 上）"], why: "已知的 $CD$ 和 $BC$ 只差一段 $DB$。" },
    { title: "求 AB", work: ["$\\because D$ 是线段 $AB$ 的中点", "$\\therefore AB=2DB$（线段中点的定义）", "$AB=2\\times2=4$（把 $DB=2$ 代入）"], why: "看到“中点”，就想到一半变全长要乘 $2$。" },
    { title: "求 AC", work: ["$AC=AB+BC=4+3=7$（点 $B$ 在线段 $AC$ 上）"] }],
  crux: 1, end: [3, "$AC=AB+BC=4+3=7$"],
  check: "换一种加法：$AD=DB=2$，$AC=AD+CD=2+5=7$，结果相同。",
  pitfalls: ["把 $D$ 当成 $AC$ 的中点，算成 $AC=2\\times5=10$。题目说的是 $AB$ 的中点。"],
  summary: "求线段长：先看图，把要求的线段拆成几段，再用中点和已知长度逐段求出来。" },

"22(1)": { answer: "二；238",
  keys: [
    { q: "以 200 度为标准", m: "实际用电量等于 $200$ 加上表里的数。", at: [[2, "$200+38=238$"]] },
    { q: "超出 200 度记为正、低于 200 度记为负", m: "表里的数越大，用电越多。正数都比负数大，只要比较三个正数。", at: [[1, "$+38>+30>+25$"]] },
    { goal: true, q: "用电量最多", m: "找表里最大的数，再算实际的度数。" }],
  knowledge: [{ name: "用正负数表示和标准的差", content: "实际的数等于标准加上记录的数。记录的数是正数，表示比标准多；是负数，表示比标准少。" }],
  idea: "先在表里找最大的数，看最大的数是哪个月的，再用 $200$ 加上最大的数。",
  steps: [
    { title: "找最大的数", work: ["表里的正数有 $+38$（二月）、$+30$（五月）、$+25$（六月）", "$+38>+30>+25$，所以二月份用电最多"], why: "一月、三月、四月是负数，都比 $200$ 度少，不可能最多。" },
    { title: "算实际用电量", work: ["$200+38=238$（度）"] }],
  crux: 1, end: [2, "$200+38=238$"],
  pitfalls: ["看到 $-50$ 里的 $50$ 最大，就填一月份。$-50$ 表示比 $200$ 度少 $50$ 度，一月份用电最少。", "第二个空填 $38$。$38$ 只是超出的部分，还要加上 $200$。"],
  summary: "有标准量的题：实际数等于标准数加上记录的数。" },

"22(2)": { answer: "90",
  keys: [
    { q: "一月份记录为 −50", src: "第 (1) 问的用电量表", m: "一月份比 $200$ 度少 $50$ 度，能算出实际用电量。", at: [[1, "$200-50=150$"]] },
    { q: "不超过 200 度的部分，单价 0.6 元/度", src: "收费标准表", m: "$150$ 度没有超过 $200$ 度，全部按 $0.6$ 元一度算。", at: [[2, "$0.6\\times150=90$"]] },
    { goal: true, q: "一月份应交纳电费", m: "用电度数乘单价。" }],
  knowledge: [{ name: "阶梯收费", content: "把用电量分成几段，每一段按自己的单价收费，再把各段的钱相加。没有超过第一段时，只用第一段的单价。" }],
  idea: "先求一月份实际用了多少度，看有没有超过 $200$ 度，再选单价。",
  steps: [
    { title: "求一月份的用电量", work: ["$200-50=150$（度）"], why: "电费要用实际度数算，不能用表里的 $-50$。" },
    { title: "选单价，算电费", work: ["$150<200$，没有超过 $200$ 度，单价是 $0.6$ 元/度", "$0.6\\times150=90$（元）"] }],
  crux: 1, end: [2, "$0.6\\times150=90$"],
  pitfalls: ["用 $200$ 度去乘，算成 $0.6\\times200=120$。一月份实际只用了 $150$ 度。"],
  summary: "算阶梯电费，先求实际度数，再看实际度数在哪一段，用那一段的单价算。" },

"22(3)": { answer: "当 $0<x\\le200$ 时，应交电费 $0.6x$ 元；当 $x>200$ 时，应交电费 $(0.8x-40)$ 元",
  keys: [
    { q: "七月份用电量为 x 度", m: "$x$ 有没有超过 $200$ 不知道，要分两种情况写。", at: [[1, "$x$ 可能不超过 $200$，也可能超过 $200$"]] },
    { q: "不超过 200 度的部分 0.6 元/度，超过 200 度的部分 0.8 元/度", src: "第 (2) 问的收费标准表", m: "“部分”两个字很重要：超过 $200$ 度时，前 $200$ 度仍按 $0.6$ 元算，只有多出来的按 $0.8$ 元算。", at: [[1, "$0.6x$ 元"], [2, "$0.6\\times200=120$"], [2, "$0.8(x-200)$ 元"]] },
    { goal: true, q: "用含 x 的代数式表示", m: "每种情况写一个式子，并写清 $x$ 的范围。" }],
  knowledge: [{ name: "分段计费", content: "没有超过标准：总价等于单价乘数量。超过标准：总价等于标准内的钱加上超出部分的钱，超出部分的数量等于总数量减去标准量。" }],
  idea: "以 $200$ 度为界分成两种情况。超过 $200$ 度时，把电费分成前 $200$ 度和多出来的度数两段算。",
  steps: [
    { title: "情况一：没有超过 200 度", work: ["$x$ 可能不超过 $200$，也可能超过 $200$，分开写", "当 $0<x\\le200$ 时，每度都是 $0.6$ 元，电费是 $0.6x$ 元"], why: "收费标准在 $200$ 度的地方变了，所以在 $200$ 处分开。" },
    { title: "情况二：超过 200 度", work: ["当 $x>200$ 时，前 $200$ 度的电费：$0.6\\times200=120$（元）", "多出来的 $(x-200)$ 度的电费：$0.8(x-200)$ 元", "总电费：$120+0.8(x-200)$", "$=120+0.8x-160$（去括号，$0.8\\times200=160$）", "$=0.8x-40$（合并：$120-160=-40$）", "所以当 $x>200$ 时，电费是 $(0.8x-40)$ 元"] }],
  crux: 2, end: [2, "$(0.8x-40)$ 元"],
  check: "把分界处 $x=200$ 代入两个式子：$0.6\\times200=120$，$0.8\\times200-40=120$，两个式子的结果一样，能接上。",
  pitfalls: ["超过 $200$ 度时，把全部电量都按 $0.8$ 元算，写成 $0.8x$，多算了钱。", "只写一种情况，没有写 $x$ 的范围。"],
  summary: "分段计费写代数式：先按分界点分情况，超出时用“标准内的钱加超出部分的钱”。",
  figures: [{ svg: "<svg viewBox=\"0 0 420 150\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"20\" y=\"24\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"start\">情况一：0＜x≤200</text><polygon points=\"20,34 190,34 190,56 20,56\" fill=\"#16a34a\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><text x=\"105\" y=\"50\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\">x 度，每度 0.6 元</text><text x=\"20\" y=\"92\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"start\">情况二：x＞200</text><polygon points=\"20,102 230,102 230,124 20,124\" fill=\"#16a34a\" fill-opacity=\"0.16\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"230,102 400,102 400,124 230,124\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><text x=\"125\" y=\"118\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\">200 度，每度 0.6 元</text><text x=\"315\" y=\"118\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\">(x−200) 度，每度 0.8 元</text></svg>", caption: "超过 $200$ 度时，电费由绿色、红色两段相加。", legend: [{ color: "#16a34a", style: "fill", label: "每度 $0.6$ 元的部分" }, { color: "#e11d48", style: "fill", label: "每度 $0.8$ 元的部分" }] }] },

"23(1)": { answer: "100",
  keys: [
    { q: "选 D（排球）的有 12 人", src: "条形统计图", m: "$12$ 是选 D 的具体人数。", at: [[1, "$12\\div12\\%=100$"]] },
    { q: "D 占 12%", src: "扇形统计图", m: "同一个项目 D 既有人数又有百分比，用人数除以百分比就是总人数。", at: [[1, "$12\\div12\\%=100$"]] },
    { goal: true, q: "本次调查的学生人数", m: "找一个在两幅图里都有数据的项目。" }],
  knowledge: [{ name: "总数、部分和百分比", content: "部分的人数等于总人数乘百分比，所以总人数等于部分的人数除以这部分占的百分比。" }],
  idea: "两幅图里都有数据的只有 D，用 D 的人数除以 D 的百分比。",
  steps: [{ title: "用 D 的数据求总人数", work: ["$12\\div12\\%=100$（人），前一个 $12$ 是条形图中 D 的人数，$12\\%$ 是扇形图中 D 的百分比"], why: "扇形图里 A、B、C 都没有写百分比，只有 D 写了，所以从 D 入手。" }],
  end: [1, "$12\\div12\\%=100$"],
  pitfalls: ["把条形图里的三个数直接相加：$32+26+12=70$。条形图里还缺 B 的人数，$70$ 不是总人数。"],
  summary: "求调查总人数：找到条形图有人数、扇形图有百分比的同一个项目，用人数除以百分比。" },

"23(2)": { answer: "选择 B（乒乓球）的有 30 人；条形统计图补上高度为 30 的长方形（见图解）",
  keys: [
    { q: "本次调查的学生中选择 B（乒乓球）的人数", m: "四个项目的人数合起来是总人数，用总人数减去另外三项。", at: [[1, "$100-32-26-12=30$"]] },
    { q: "每位学生必须参加，且只能选择其中一个项目", src: "大题干", m: "每个人都选了，而且只算一次，所以四项人数相加正好是总人数。", at: [[1, "四项人数相加正好是 $100$"]] },
    { q: "A 有 32 人，C 有 26 人，D 有 12 人", src: "条形统计图", m: "这三个数都要从总人数里减去。", at: [[1, "$100-32-26-12=30$"]] },
    { goal: true, q: "把条形统计图补充完整", m: "在 B 的上方画一个高到 $30$ 的长方形。" }],
  knowledge: [{ name: "条形统计图", content: "每个长方形的高度表示这一项的人数，各项人数相加等于总人数。" }],
  idea: "先用减法求 B 的人数，再照着其他长方形的宽度画出来。",
  steps: [
    { title: "求选 B 的人数", work: ["第 (1) 问求出总人数是 $100$，四项人数相加正好是 $100$", "$100-32-26-12=30$（人）"], why: "只缺一项时，用总数减去其他各项。" },
    { title: "补全条形统计图", work: ["在 B 的上方画长方形，宽度和其他长方形一样，顶端对齐 $30$ 那条虚线，上面写 $30$（图解中红色的长方形）"] }],
  crux: 1, end: [1, "$100-32-26-12=30$"],
  pitfalls: ["只算出人数，忘了补图；或者补了图，没有在长方形上面写 $30$。"],
  summary: "补全条形图：总人数减去其他各项，画等宽的长方形并标上数。",
  figures: [{ svg: "<svg viewBox=\"0 0 400 246\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50\" y1=\"194\" x2=\"340\" y2=\"194\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"2 4\"/><line x1=\"50\" y1=\"168\" x2=\"340\" y2=\"168\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"2 4\"/><line x1=\"50\" y1=\"142\" x2=\"340\" y2=\"142\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"2 4\"/><line x1=\"50\" y1=\"116\" x2=\"340\" y2=\"116\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"2 4\"/><line x1=\"50\" y1=\"90\" x2=\"340\" y2=\"90\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"2 4\"/><line x1=\"50\" y1=\"64\" x2=\"340\" y2=\"64\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"2 4\"/><line x1=\"50\" y1=\"38\" x2=\"340\" y2=\"38\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"2 4\"/><text x=\"42\" y=\"225\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"end\">0</text><text x=\"42\" y=\"199\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"end\">5</text><text x=\"42\" y=\"173\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"end\">10</text><text x=\"42\" y=\"147\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"end\">15</text><text x=\"42\" y=\"121\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"end\">20</text><text x=\"42\" y=\"95\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"end\">25</text><text x=\"42\" y=\"69\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"end\">30</text><text x=\"42\" y=\"43\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"end\">35</text><polygon points=\"80,220 80,53.6 108,53.6 108,220\" fill=\"#fff\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><text x=\"94\" y=\"48.6\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">32</text><text x=\"94\" y=\"238\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><polygon points=\"148,220 148,64 176,64 176,220\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><text x=\"162\" y=\"59\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"middle\">30</text><text x=\"162\" y=\"238\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><polygon points=\"216,220 216,84.8 244,84.8 244,220\" fill=\"#fff\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><text x=\"230\" y=\"79.8\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">26</text><text x=\"230\" y=\"238\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><polygon points=\"284,220 284,157.6 312,157.6 312,220\" fill=\"#fff\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><text x=\"298\" y=\"152.6\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">12</text><text x=\"298\" y=\"238\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><line x1=\"50\" y1=\"220\" x2=\"50\" y2=\"16\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"50,8 46,18 54,18\" fill=\"#1f2937\" stroke=\"none\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"50\" y1=\"220\" x2=\"356\" y2=\"220\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"364,220 354,216 354,224\" fill=\"#1f2937\" stroke=\"none\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><text x=\"60\" y=\"16\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"start\">人数</text><text x=\"368\" y=\"236\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">项目</text></svg>", caption: "补全后的条形统计图。", legend: [{ color: "#e11d48", style: "fill", label: "补上的长方形：选 B 的 $30$ 人" }] }] },

"23(3)": { answer: "108",
  keys: [
    { q: "选 B 的有 30 人", src: "第 (2) 问的结论", m: "用 $30$ 除以总人数，得到 B 占的百分比。", at: [[1, "$30\\div100\\times100\\%=30\\%$"]] },
    { q: "调查总人数是 100", src: "第 (1) 问的结论", m: "求 B 占的百分比时，用 $30$ 除以 $100$，总人数 $100$ 是除数。", at: [[1, "$30\\div100\\times100\\%=30\\%$"]] },
    { goal: true, q: "B 对应的圆心角", m: "整个圆是 $360^\\circ$，B 占百分之几，圆心角就占 $360^\\circ$ 的百分之几。" }],
  knowledge: [{ name: "扇形的圆心角", content: "扇形统计图中，某一项的圆心角等于 $360^\\circ$ 乘这一项占的百分比。" }],
  idea: "先求 B 占的百分比，再乘 $360^\\circ$。",
  steps: [{ title: "先求百分比，再求圆心角", work: ["B 占的百分比：$30\\div100\\times100\\%=30\\%$", "B 的圆心角：$360^\\circ\\times30\\%=108^\\circ$"], why: "圆心角由百分比决定，所以先算百分比。" }],
  end: [1, "$360^\\circ\\times30\\%=108^\\circ$"],
  pitfalls: ["把百分比 $30\\%$ 直接当成 $30$ 度。百分比要乘 $360^\\circ$ 才是角度。"],
  summary: "求圆心角：先算这一项占总数的百分比，再乘 $360^\\circ$。" },

"23(4)": { answer: "估计全校选择篮球的人数是 520 人",
  keys: [
    { q: "共有 2000 名学生", m: "$2000$ 是全校人数，用 $2000$ 乘选篮球的百分比。", at: [[2, "$2000\\times26\\%=520$"]] },
    { q: "根据样本估计全校", m: "把调查的 $100$ 人中选篮球的百分比，当作全校选篮球的百分比。", at: [[2, "用样本的百分比估计全校的百分比"]] },
    { q: "选 C（篮球）的有 26 人", src: "条形统计图", m: "篮球是 C，不是 B。用 $26$ 除以调查总人数 $100$。", at: [[1, "$26\\div100\\times100\\%=26\\%$"]] },
    { goal: true, q: "选择篮球的人数是多少", m: "全校人数乘篮球的百分比。" }],
  knowledge: [{ name: "用样本估计总体", content: "从全体中抽出一部分来调查，这一部分叫样本。用样本中某一项的百分比乘总体的数量，就能估计总体中这一项的数量。" }],
  idea: "先求调查的 $100$ 人中选篮球的占百分之几，再乘全校 $2000$ 人。",
  steps: [
    { title: "求样本中选篮球的百分比", work: ["$26\\div100\\times100\\%=26\\%$（$100$ 是第 (1) 问求出的调查总人数）"], why: "全校没有逐个调查，只能用调查到的百分比来估计。" },
    { title: "估计全校人数", work: ["$2000\\times26\\%=520$（人）（用样本的百分比估计全校的百分比）", "答：估计全校选择篮球的人数是 $520$ 人。"] }],
  crux: 1, end: [2, "$2000\\times26\\%=520$"],
  pitfalls: ["看错项目，用 B（乒乓球）的 $30\\%$ 去乘，算成 $600$ 人。篮球是 C。"],
  summary: "用样本估计总体：总体的数量乘样本中这一项的百分比。" },

"24(1)": { answer: "5；2",
  keys: [
    { q: "A 答对 20 题，答错 0 题，得 100 分", src: "题中表格", m: "A 没有扣分，$100$ 分全是答对得来的，能直接求每题得几分。", at: [[1, "$100\\div20=5$"]] },
    { q: "B 答对 18 题，答错 2 题，得 86 分", src: "题中表格", m: "先算答对 $18$ 题该得多少分，比 $86$ 分多出来的就是答错 $2$ 题扣掉的。", at: [[2, "$5\\times18=90$"], [2, "$90-86=4$"], [2, "$4\\div2=2$"]] },
    { goal: true, q: "每答错一题扣", m: "先用 A 求答对得几分，再用 B 求答错扣几分。" }],
  knowledge: [{ name: "得分的计算", content: "总得分等于答对的题得到的分减去答错的题扣掉的分。" }],
  idea: "A 全部答对，先用 A 求每题得几分；再用 B 求答错一题扣几分。",
  steps: [
    { title: "用 A 求答对一题得几分", work: ["$100\\div20=5$（分）"], why: "A 答错 $0$ 题，只有得分没有扣分，最容易算。" },
    { title: "用 B 求答错一题扣几分", work: ["B 答对 $18$ 题，得到：$5\\times18=90$（分）", "B 最后得 $86$ 分，被扣掉：$90-86=4$（分）", "答错 $2$ 题，每题扣：$4\\div2=2$（分）"] }],
  crux: 1, end: [2, "$4\\div2=2$"],
  pitfalls: ["把 $100-86=14$ 当成扣的分，算成每题扣 $7$ 分。这 $14$ 分里还包括 B 少答对 $2$ 题没有得到的 $10$ 分。"],
  summary: "从表格求得分规则：先看全对的人求得分，再看有错的人求扣分。" },

"24(2)": { answer: "他答对了 15 道题",
  keys: [
    { q: "共设 20 道选择题", src: "大题干", m: "答对的题数和答错的题数相加是 $20$。", at: [[1, "$(20-x)$ 道"]] },
    { q: "每题必答", src: "大题干", m: "没有空着的题，不是答对就是答错。", at: [[1, "每题必答"]] },
    { q: "每答对一题得 5 分，每答错一题扣 2 分", src: "第 (1) 问的结论", m: "用 $5$ 分和 $2$ 分，把得分写成含 $x$ 的式子。", at: [[2, "$5x-2(20-x)=65$"]] },
    { q: "得分为 65 分", m: "答对得到的分减去答错扣掉的分等于 $65$，用这个等量关系列方程。", at: [[2, "$5x-2(20-x)=65$"]] },
    { goal: true, q: "答对了几道题", m: "设答对了 $x$ 道，列方程求 $x$。" }],
  knowledge: [{ name: "列一元一次方程解应用题", content: "设未知数，用未知数表示其他量，找等量关系列方程，解方程，最后写答。" }],
  idea: "设答对 $x$ 道，用 $x$ 表示答错的题数，再根据“答对得到的分减去答错扣掉的分等于 $65$”列方程。",
  steps: [
    { title: "设未知数", work: ["设参赛者 C 答对了 $x$ 道题", "每题必答，所以答错了 $(20-x)$ 道"], why: "题目问答对几道，就设答对的题数。" },
    { title: "列方程", work: ["答对得 $5x$ 分，答错扣 $2(20-x)$ 分", "$5x-2(20-x)=65$（答对得到的分减去答错扣掉的分等于总得分）"] },
    { title: "解方程", work: ["$5x-40+2x=65$（去括号）", "$5x+2x=65+40$（移项）", "$7x=105$（合并同类项）", "$x=15$（两边都除以 $7$）", "答：参赛者 C 答对了 $15$ 道题。"] }],
  crux: 2, end: [3, "$x=15$"],
  check: "答对 $15$ 道，答错 $20-15=5$ 道，得分 $5\\times15-2\\times5=65$（分），和题目一致。",
  pitfalls: ["去括号时把 $-2(20-x)$ 写成 $-40-2x$。括号里的 $-x$ 乘 $-2$，得 $+2x$。"],
  summary: "得分扣分问题：设答对 $x$ 道，答错就是总题数减 $x$，再用得分减扣分列方程。" },

"25(1)": { answer: "4；10",
  keys: [
    { q: "任意 3 个点都不在一条直线上", m: "每两个点画出的直线都不同，不会有两条重合。", at: [[1, "这些直线都不同"]] },
    { q: "经过每两点画一条直线", m: "一个点和其余每个点都能画一条直线。", at: [[1, "和其余 $4$ 个点各画 $1$ 条直线"]] },
    { q: "当点数为 5 时", m: "除去选定的点，还有 $4$ 个点。", at: [[1, "$5-1=4$（个）"], [2, "$5\\times4=20$"]] },
    { goal: true, q: "共有直线", m: "先求过一个点有几条，再求一共有几条，重复数的要去掉。" }],
  knowledge: [{ name: "数直线的条数", content: "先数过每个点有几条直线，再乘点的个数。每条直线上有 $2$ 个点，被数了 $2$ 次，所以要除以 $2$。" }],
  idea: "先数过一个点的直线，再乘点数，最后除以 $2$ 去掉重复。",
  steps: [
    { title: "数过一个点的直线", work: ["任选一个点，其余的点有 $5-1=4$（个）", "这个点和其余 $4$ 个点各画 $1$ 条直线，这些直线都不同，所以过任意一点的直线有 $4$ 条"], why: "从一个点开始数，不会乱。" },
    { title: "数一共有几条直线", work: ["共 $5$ 个点，过每个点有 $4$ 条直线，一共数了 $5\\times4=20$（条）", "每条直线经过 $2$ 个点，被数了 $2$ 次，实际有 $20\\div2=10$（条）"], why: "表中 $4$ 个点时写的是 $\\dfrac{3\\times4}{2}$，除以 $2$ 就是为了去掉重复。" }],
  crux: 2, end: [2, "$20\\div2=10$"],
  check: "一个一个点地数：第 $1$ 个点画 $4$ 条，第 $2$ 个点新画 $3$ 条，第 $3$ 个点新画 $2$ 条，第 $4$ 个点新画 $1$ 条，第 $5$ 个点已经和前面的点都连过了。$4+3+2+1=10$（条），结果相同。",
  pitfalls: ["忘了除以 $2$，第二个空错填 $20$。比如把其中两个点叫做 $A$、$B$，直线 $AB$ 在数过点 $A$ 的直线时数了一次，在数过点 $B$ 的直线时又数了一次。"],
  summary: "两两相连的问题：每个点连出的条数乘点数，再除以 $2$。" },

"25(2)": { answer: "$(n-1)$；$\\dfrac{n(n-1)}{2}$",
  keys: [
    { q: "当点数为 n 时", m: "把第 (1) 问里的 $5$ 换成 $n$，数法不变。", at: [[1, "其余的点有 $(n-1)$ 个"], [2, "$n$ 个点"]] },
    { goal: true, q: "用含 n 的代数式表示", m: "答案里要带字母 $n$。" }],
  knowledge: [{ name: "$n$ 个点两两连线的条数", content: "$n$ 个点中任意 $3$ 个点都不在一条直线上，经过每两点画一条直线，一共有 $\\dfrac{n(n-1)}{2}$ 条。" }],
  idea: "照着 $5$ 个点的数法，先写过一个点的条数，再乘 $n$，最后除以 $2$。",
  steps: [
    { title: "过任意一点的直线", work: ["除去选定的点，其余的点有 $(n-1)$ 个", "选定的点和其余每个点各画 $1$ 条直线，所以过任意一点的直线有 $(n-1)$ 条"], why: "$5$ 个点时是 $5-1$ 条，$n$ 个点时就是 $n-1$ 条。" },
    { title: "直线的总条数", work: ["共 $n$ 个点，过每个点有 $(n-1)$ 条直线，一共数了 $n(n-1)$ 条", "每条直线经过 $2$ 个点，被数了 $2$ 次，实际有 $\\dfrac{n(n-1)}{2}$ 条"] }],
  crux: 2, end: [2, "$\\dfrac{n(n-1)}{2}$"],
  check: "把 $n=4$ 代入：$\\dfrac{4\\times3}{2}=6$，和表中 $4$ 个点时的 $\\dfrac{3\\times4}{2}$ 一样。",
  pitfalls: ["第一个空写成 $n$。一个点不能和自己连线，要减去 $1$。"],
  summary: "用字母表示规律：把具体的数换成 $n$，再用一个小的数代入检查。" },

"25(3)": { answer: "① 一共进行 15 场比赛；② 共送出 30 件纪念品",
  keys: [
    { q: "共有 6 个班", m: "把每个班看成一个点，就是 $n=6$。", at: [[1, "$n=6$"]] },
    { q: "每两个班都要赛一场", m: "两个班赛一场，相当于两个点之间画一条直线，甲对乙和乙对甲是同一场。", at: [[1, "$\\dfrac{6\\times(6-1)}{2}=15$"]] },
    { q: "每两个班级之间互送一份纪念品", m: "注意“互送”：甲送乙一件，乙也送甲一件，每两个班之间有 $2$ 件。", at: [[2, "$15\\times2=30$"]] },
    { goal: true, q: "共进行了多少场比赛", m: "求比赛场数，再求纪念品件数。" }],
  knowledge: [{ name: "单循环和互送", content: "$n$ 个队单循环比赛，每两个队赛一场，共 $\\dfrac{n(n-1)}{2}$ 场。$n$ 个队互送礼物，每两个队之间有 $2$ 件，共 $n(n-1)$ 件。" }],
  idea: "把班级看成点，比赛看成直线，用第 (2) 问的式子求场数。互送时每两个班有 $2$ 件，所以再乘 $2$。",
  steps: [
    { title: "① 求比赛场数", work: ["每个班看成 $1$ 个点，每场比赛看成 $1$ 条直线，$n=6$", "$\\dfrac{6\\times(6-1)}{2}=15$（场）（把 $n=6$ 代入第 (2) 问的 $\\dfrac{n(n-1)}{2}$）", "答：全部比完共进行了 $15$ 场比赛。"], why: "“每两个班赛一场”和“每两点画一条直线”是同一种数法。" },
    { title: "② 求纪念品件数", work: ["$6$ 个班中，两个班组成一对，共有 $15$ 对（和比赛场数相同）", "每一对互送，有 $2$ 件，$15\\times2=30$（件）", "答：共送出 $30$ 件纪念品。"], why: "“互送”是两个方向，甲送乙、乙送甲是两件，不能只算一件。" }],
  crux: 1, end: [2, "$15\\times2=30$"],
  check: "换一种数法：每个班要送给另外 $5$ 个班，送出 $5$ 件，$6$ 个班共送出 $6\\times5=30$（件），结果相同。",
  pitfalls: ["第 ② 问也除以 $2$，错算成 $15$ 件。比赛两个班共用一场，要除以 $2$；互送是各送一件，不除以 $2$。"],
  summary: "两两之间只算一次的（比赛、握手、连线）除以 $2$；有来有往的（互送、互寄）不除以 $2$。" },

"26(1)": { answer: "45",
  keys: [
    { q: "∠AOB=150°", m: "$OD$ 和 $OB$ 重合时，$\\angle AOD$ 就是 $\\angle AOB$。", at: [[1, "$\\therefore \\angle AOD=\\angle AOB=150^\\circ$"]] },
    { q: "∠COD=30°", m: "从 $\\angle DOM$ 里减去 $30^\\circ$，就是 $\\angle COM$。", at: [[2, "$\\angle COM=\\angle DOM-\\angle COD=75^\\circ-30^\\circ=45^\\circ$"]] },
    { q: "OM 平分 ∠AOD", m: "$\\angle DOM$ 是 $\\angle AOD$ 的一半。", at: [[1, "$\\therefore \\angle DOM=\\dfrac{1}{2}\\angle AOD$"]] },
    { q: "OD 在射线 OB 上", m: "$OD$ 和 $OB$ 是同一条射线。", at: [[1, "$OD$ 和 $OB$ 重合"]] },
    { goal: true, q: "∠COM=", m: "先求大角 $\\angle DOM$，再减去 $\\angle COD$。" }],
  knowledge: [{ name: "角平分线", content: "从角的顶点出发，把这个角分成两个相等的角的射线，叫做这个角的平分线。每个小角是原来的角的一半。" }],
  idea: "先求 $\\angle AOD$，它的一半是 $\\angle DOM$，再减去三角尺的 $30^\\circ$。",
  steps: [
    { title: "求 ∠DOM", work: ["$\\because$ 射线 $OD$ 和 $OB$ 重合", "$\\therefore \\angle AOD=\\angle AOB=150^\\circ$", "$\\because OM$ 平分 $\\angle AOD$", "$\\therefore \\angle DOM=\\dfrac{1}{2}\\angle AOD$（角平分线的定义）", "$\\angle DOM=\\dfrac{1}{2}\\times150^\\circ=75^\\circ$"], why: "$OM$ 平分的是 $\\angle AOD$，所以先求 $\\angle AOD$。" },
    { title: "求 ∠COM", work: ["$\\angle COM=\\angle DOM-\\angle COD=75^\\circ-30^\\circ=45^\\circ$（$OC$ 在 $\\angle DOM$ 的内部）"] }],
  crux: 1, end: [2, "$\\angle COM=\\angle DOM-\\angle COD=75^\\circ-30^\\circ=45^\\circ$"],
  pitfalls: ["以为 $OM$ 平分 $\\angle AOC$，先算 $150^\\circ-30^\\circ=120^\\circ$ 再取一半，会错填 $60$。要看清 $OM$ 平分的是 $\\angle AOD$。"],
  summary: "求角：先找被平分的大角，取一半，再加上或减去已知的角。" },

"26(2)": { answer: "$\\angle BOD=10^\\circ$",
  keys: [
    { q: "∠AOB=150°", src: "大题干", m: "$\\angle AOD$ 等于 $150^\\circ$ 减去 $\\angle BOD$。", at: [[2, "$\\angle AOD=150^\\circ-x^\\circ$"]] },
    { q: "∠COD=30°", src: "大题干", m: "$\\angle BOC$ 比 $\\angle BOD$ 大 $30^\\circ$，$\\angle DOM$ 比 $\\angle COM$ 大 $30^\\circ$。", at: [[1, "$\\angle BOC=\\angle BOD+\\angle COD=x^\\circ+30^\\circ$"], [1, "$\\angle DOM=\\angle COM+\\angle COD=x^\\circ+30^\\circ+30^\\circ=x^\\circ+60^\\circ$"]] },
    { q: "OM 平分 ∠AOD", src: "大题干", m: "$\\angle AOD$ 是 $\\angle DOM$ 的 $2$ 倍，用来列方程。", at: [[2, "$\\therefore \\angle AOD=2\\angle DOM$"]] },
    { q: "OC 平分 ∠BOM", m: "$\\angle COM$ 和 $\\angle BOC$ 相等。", at: [[1, "$\\therefore \\angle COM=\\angle BOC=x^\\circ+30^\\circ$"]] },
    { goal: true, q: "求 ∠BOD 的度数", m: "设 $\\angle BOD=x^\\circ$，把其他角都用 $x$ 表示。" }],
  knowledge: [
    { name: "角平分线", content: "角平分线把一个角分成两个相等的角，每个小角是大角的一半，大角是小角的 $2$ 倍。" },
    { name: "用方程求角", content: "一个角都求不出来时，设要求的角为 $x^\\circ$，把其他角用 $x$ 表示，再用角的相等或倍数关系列方程。" }],
  idea: "设 $\\angle BOD=x^\\circ$。先用 $OC$ 平分 $\\angle BOM$ 表示出 $\\angle DOM$，再用 $OM$ 平分 $\\angle AOD$ 列方程。",
  steps: [
    { title: "设未知数，用 x 表示 ∠DOM", work: ["设 $\\angle BOD=x^\\circ$", "$\\angle BOC=\\angle BOD+\\angle COD=x^\\circ+30^\\circ$", "$\\because OC$ 平分 $\\angle BOM$", "$\\therefore \\angle COM=\\angle BOC=x^\\circ+30^\\circ$（角平分线的定义）", "$\\angle DOM=\\angle COM+\\angle COD=x^\\circ+30^\\circ+30^\\circ=x^\\circ+60^\\circ$"], why: "已知的度数只有 $150^\\circ$ 和 $30^\\circ$，直接算不出来，所以设未知数。" },
    { title: "用 OM 平分 ∠AOD 列方程", work: ["$\\angle AOD=150^\\circ-x^\\circ$（$\\angle AOB$ 减去 $\\angle BOD$）", "$\\because OM$ 平分 $\\angle AOD$", "$\\therefore \\angle AOD=2\\angle DOM$（角平分线的定义）", "$150-x=2(x+60)$"], why: "题目有两条角平分线，第一条已经用来表示角，第二条就用来列方程。" },
    { title: "解方程", work: ["$150-x=2x+120$（去括号）", "$-x-2x=120-150$（移项）", "$-3x=-30$（合并同类项）", "$x=10$（两边都除以 $-3$）", "$\\therefore \\angle BOD=10^\\circ$（开始时设 $\\angle BOD=x^\\circ$）"] }],
  crux: 2, end: [3, "$\\therefore \\angle BOD=10^\\circ$"],
  check: "当 $\\angle BOD=10^\\circ$ 时，$\\angle AOD=140^\\circ$，$\\angle DOM=70^\\circ$，$\\angle BOM=10^\\circ+70^\\circ=80^\\circ$，$\\angle BOC=10^\\circ+30^\\circ=40^\\circ$，正好是 $\\angle BOM$ 的一半。",
  pitfalls: ["把 $\\angle BOD$ 当成和 $\\angle COM$ 相等。$OC$ 平分的是 $\\angle BOM$，相等的是 $\\angle BOC$ 和 $\\angle COM$。"],
  summary: "图中有两条角平分线、又没有能直接算的角时，设要求的角为 $x^\\circ$，一条用来表示角，另一条用来列方程。" },

"26(3)": { answer: "$t=\\dfrac{10}{3}$ 或 $t=\\dfrac{54}{5}$",
  keys: [
    { q: "∠BOD=40°", m: "这是开始时的度数，三角尺转动后 $\\angle BOD$ 会变大。", at: [[1, "$\\angle BOD=40^\\circ+5^\\circ\\times t=(40+5t)^\\circ$"]] },
    { q: "每秒 5° 的速度", m: "$t$ 秒后 $OD$ 转了 $5t$ 度。", at: [[1, "$\\angle BOD=40^\\circ+5^\\circ\\times t=(40+5t)^\\circ$"]] },
    { q: "射线 ON 从 OB 处出发以每秒 10° 的速度", m: "$t$ 秒后 $\\angle BON$ 是 $10t$ 度。$ON$ 比 $OD$ 转得快，会追上 $OD$，再超过 $OD$。", at: [[1, "$\\angle BON=(10t)^\\circ$"], [2, "$10t=40+5t$"]] },
    { q: "当 ON 到达 OA 处时三角尺 COD 和射线 ON 都停止旋转", m: "$ON$ 最多转 $150^\\circ$，由此得到 $t$ 的范围，最后要检查答案在不在范围里。", at: [[1, "$150\\div10=15$"], [4, "$\\dfrac{54}{5}<15$"]] },
    { q: "∠AOM=2∠DON", m: "这是列方程用的等量关系。", at: [[3, "$\\dfrac{110-5t}{2}=2(40-5t)$"], [4, "$\\dfrac{110-5t}{2}=2(5t-40)$"]] },
    { q: "OM 平分 ∠AOD", src: "大题干", m: "转动时 $OM$ 也跟着变，$\\angle AOM$ 始终是 $\\angle AOD$ 的一半。", at: [[1, "$\\therefore \\angle AOM=\\dfrac{1}{2}\\angle AOD=\\left(\\dfrac{110-5t}{2}\\right)^\\circ$"]] },
    { goal: true, q: "求 t 的值", m: "$ON$ 在 $OD$ 的哪一侧没有说，两种情况都要算。" }],
  knowledge: [
    { name: "射线旋转问题", content: "射线转过的角度等于速度乘时间。先用 $t$ 表示每个角，再列方程。" },
    { name: "分类讨论", content: "一条射线会追上另一条时，追上之前和追上之后，两条射线的夹角要用不同的式子表示，用大的度数减小的度数。" }],
  idea: "先用 $t$ 表示 $\\angle AOM$。$ON$ 会追上 $OD$，追上之前和之后 $\\angle DON$ 的式子不同，所以分两种情况列方程。",
  steps: [
    { title: "用 t 表示各个角", work: ["$ON$ 从 $OB$ 转到 $OA$ 要转 $150^\\circ$，$150\\div10=15$（秒），所以 $t$ 最大是 $15$", "$t$ 秒后，$\\angle BOD=40^\\circ+5^\\circ\\times t=(40+5t)^\\circ$（开始时是 $40^\\circ$，每秒增加 $5^\\circ$）", "$\\angle BON=(10t)^\\circ$（从 $0^\\circ$ 开始，每秒增加 $10^\\circ$）", "$\\angle AOD=150^\\circ-(40+5t)^\\circ=(110-5t)^\\circ$（$\\angle AOB$ 减去 $\\angle BOD$）", "$\\because OM$ 平分 $\\angle AOD$", "$\\therefore \\angle AOM=\\dfrac{1}{2}\\angle AOD=\\left(\\dfrac{110-5t}{2}\\right)^\\circ$（角平分线的定义）"], why: "角都在变，用 $t$ 表示出来才能列方程。都从 $OB$ 开始量，不容易乱。" },
    { title: "求 ON 追上 OD 的时间", work: ["$ON$ 追上 $OD$ 时，$\\angle BON=\\angle BOD$", "$10t=40+5t$", "$10t-5t=40$（移项）", "$5t=40$（合并同类项）", "$t=8$（两边都除以 $5$）", "所以 $t<8$ 时 $ON$ 在 $\\angle BOD$ 的内部，$t>8$ 时 $ON$ 已经超过 $OD$", "$t=8$ 时，$\\angle DON=0^\\circ$，$\\angle AOM=\\left(\\dfrac{110-5\\times8}{2}\\right)^\\circ=35^\\circ$，不满足 $\\angle AOM=2\\angle DON$，所以只算 $t<8$ 和 $t>8$ 两种情况"], why: "$\\angle DON$ 要用大的度数减小的度数，先要知道 $\\angle BON$ 和 $\\angle BOD$ 什么时候谁大。" },
    { title: "情况一：t<8，ON 还没追上 OD（图解第一幅）", work: ["$\\angle DON=\\angle BOD-\\angle BON=(40+5t-10t)^\\circ=(40-5t)^\\circ$", "$\\dfrac{110-5t}{2}=2(40-5t)$（由 $\\angle AOM=2\\angle DON$）", "$110-5t=4(40-5t)$（去分母，两边都乘 $2$）", "$110-5t=160-20t$（去括号）", "$-5t+20t=160-110$（移项）", "$15t=50$（合并同类项）", "$t=\\dfrac{10}{3}$（两边都除以 $15$，再约分）", "$\\dfrac{10}{3}<8$，符合这种情况"] },
    { title: "情况二：t>8，ON 已经超过 OD（图解第二幅）", work: ["$\\angle DON=\\angle BON-\\angle BOD=(10t-40-5t)^\\circ=(5t-40)^\\circ$", "$\\dfrac{110-5t}{2}=2(5t-40)$（由 $\\angle AOM=2\\angle DON$）", "$110-5t=4(5t-40)$（去分母，两边都乘 $2$）", "$110-5t=20t-160$（去括号）", "$-5t-20t=-160-110$（移项）", "$-25t=-270$（合并同类项）", "$t=\\dfrac{54}{5}$（两边都除以 $-25$，再约分）", "$\\dfrac{54}{5}>8$，并且 $\\dfrac{54}{5}<15$，符合这种情况", "$\\therefore t$ 的值为 $\\dfrac{10}{3}$ 或 $\\dfrac{54}{5}$（综合两种情况）"] }],
  crux: 2, end: [4, "$\\therefore t$ 的值为 $\\dfrac{10}{3}$ 或 $\\dfrac{54}{5}$"],
  check: "$t=\\dfrac{54}{5}=10.8$ 时，$\\angle BOD=94^\\circ$，$\\angle AOD=56^\\circ$，$\\angle AOM=28^\\circ$，$\\angle BON=108^\\circ$，$\\angle DON=108^\\circ-94^\\circ=14^\\circ$，$28^\\circ$ 正好是 $14^\\circ$ 的 $2$ 倍。",
  pitfalls: ["只算 $ON$ 追上 $OD$ 之前的情况，漏掉 $t=\\dfrac{54}{5}$。", "以为 $\\angle AOM$ 不变。三角尺在转，$\\angle AOD$ 变小，$\\angle AOM$ 也跟着变小。"],
  summary: "旋转问题：从同一条射线开始，用 $t$ 表示每个角；有追及时，先求追上的时间，再分前后两种情况列方程，最后检查 $t$ 的范围。",
  figures: [
    { svg: "<svg viewBox=\"0 0 400 214\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M200,186 L189.9,143.2 A44,44 0 0 0 161.9,164 Z\" fill=\"#16a34a\" fill-opacity=\"0.18\" stroke=\"#16a34a\" stroke-width=\"1.4\"/><path d=\"M200,186 L243.4,157.4 A52,52 0 0 0 228.6,142.6 Z\" fill=\"#e11d48\" fill-opacity=\"0.18\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"186\" x2=\"360\" y2=\"186\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"200\" y1=\"186\" x2=\"70.1\" y2=\"111\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"200\" y1=\"186\" x2=\"166.3\" y2=\"43.9\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"200,186 205.6,89.2 261.5,92.4\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"200\" y1=\"186\" x2=\"322\" y2=\"105.8\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polyline points=\"205.1,98.2 214.1,98.7 214.6,89.7\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"372\" y=\"191\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"58.8\" y=\"109.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"163.3\" y=\"36.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">M</text><text x=\"332\" y=\"104.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">N</text><text x=\"268.7\" y=\"86.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"200\" y=\"205\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">O</text><text x=\"206.4\" y=\"81.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text></svg>", caption: "情况一：$t=\\dfrac{10}{3}$，$ON$ 还没有追上 $OD$。", legend: [{ color: "#e11d48", style: "dash", label: "射线 $ON$" }, { color: "#e11d48", style: "fill", label: "$\\angle DON$" }, { color: "#16a34a", style: "fill", label: "$\\angle AOM$，是 $\\angle DON$ 的 $2$ 倍" }] },
    { svg: "<svg viewBox=\"0 0 400 214\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M200,186 L176.7,148.7 A44,44 0 0 0 161.9,164 Z\" fill=\"#16a34a\" fill-opacity=\"0.18\" stroke=\"#16a34a\" stroke-width=\"1.4\"/><path d=\"M200,186 L196.4,134.1 A52,52 0 0 0 183.9,136.5 Z\" fill=\"#e11d48\" fill-opacity=\"0.18\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><line x1=\"200\" y1=\"186\" x2=\"360\" y2=\"186\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"200\" y1=\"186\" x2=\"70.1\" y2=\"111\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"200\" y1=\"186\" x2=\"122.6\" y2=\"62.2\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><polygon points=\"200,186 145.8,105.6 192.2,74.3\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"200\" y1=\"186\" x2=\"154.9\" y2=\"47.1\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polyline points=\"150.8,113 158.3,108 153.2,100.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"372\" y=\"191\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"58.8\" y=\"109.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"115.7\" y=\"56.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">M</text><text x=\"151.2\" y=\"40.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">N</text><text x=\"191.3\" y=\"66.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"200\" y=\"205\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">O</text><text x=\"134.2\" y=\"118.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text></svg>", caption: "情况二：$t=\\dfrac{54}{5}$，$ON$ 已经超过 $OD$。这时 $OM$ 和 $OC$ 只差 $2^\\circ$，两条线靠得很近。", legend: [{ color: "#e11d48", style: "dash", label: "射线 $ON$" }, { color: "#e11d48", style: "fill", label: "$\\angle DON$" }, { color: "#16a34a", style: "fill", label: "$\\angle AOM$，是 $\\angle DON$ 的 $2$ 倍" }] }] }
} };
