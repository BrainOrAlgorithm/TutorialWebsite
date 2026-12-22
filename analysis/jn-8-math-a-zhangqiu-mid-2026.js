/* 2026年11月济南市章丘区八年级（上）期中数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-8-math-a-zhangqiu-mid-2026"] = { q: {
"1": { answer: "A",
  keys: [
    { q: "√9", src: "选项 B", m: "带根号的数不一定是无理数，$\\sqrt{9}$ 要先算出结果再判断。", at: [[1, "$\\sqrt{9}=3$"]] },
    { goal: true, q: "属于无理数", m: "要找的是无限不循环小数，也就是不能写成两个整数之比的数。" }],
  knowledge: [{ name: "无理数", content: "无限不循环小数叫做无理数。整数、分数、有限小数、无限循环小数都是有理数。判断带根号的数时，先化简，化简后根号还去不掉的才是无理数。" }],
  idea: "能化简的先化简，再看每个数是不是整数、有限小数或分数。都不是的那一个就是无理数。",
  steps: [
    { title: "逐个判断四个数", work: ["$\\sqrt{9}=3$，$3$ 是整数，所以 $\\sqrt{9}$ 是有理数。", "$3.1415$ 是有限小数，是有理数。", "$\\dfrac{22}{7}$ 是分数，是有理数。", "$2$ 不是哪个整数或分数的平方，$\\sqrt{2}$ 开不尽，是无限不循环小数，所以 $\\sqrt{2}$ 是无理数。"], why: "题目问“无理数”，只要按定义把四个数各归一类就行。" }],
  end: [1, "$\\sqrt{2}$ 是无理数"],
  options: [
    { key: "A", correct: true, reason: "$2$ 开平方开不尽，根号去不掉。" },
    { key: "B", correct: false, reason: "只看到根号就以为是无理数，没有先开方。" },
    { key: "C", correct: false, reason: "把 $3.1415$ 当成了 $\\pi$。$\\pi$ 是无限不循环小数，$3.1415$ 只有四位小数。" },
    { key: "D", correct: false, reason: "把 $\\dfrac{22}{7}$ 当成了 $\\pi$。$\\dfrac{22}{7}$ 只是 $\\pi$ 的近似值。" }],
  pitfalls: ["看到根号就选，会误选 B。先把 $\\sqrt{9}$ 化简再判断。"],
  summary: "判断无理数：先化简，再看它是不是开不尽的方根或含 $\\pi$ 的数。" },

"2": { answer: "C",
  keys: [
    { q: "第四象限", m: "第四象限的点，横坐标是正数，纵坐标是负数。", at: [[1, "第四象限"]] },
    { q: "到 x 轴，y 轴的距离分别为 2，6", m: "到 $x$ 轴的距离管纵坐标，到 $y$ 轴的距离管横坐标，不能对调。", at: [[2, "到 $x$ 轴的距离是 $2$"], [2, "到 $y$ 轴的距离是 $6$"]] },
    { goal: true, q: "点 P 的坐标", m: "先定两个坐标的正负，再定两个坐标的大小。" }],
  knowledge: [
    { name: "点到坐标轴的距离", content: "点 $(x,y)$ 到 $x$ 轴的距离是 $|y|$，到 $y$ 轴的距离是 $|x|$。已知距离求坐标时用。" },
    { name: "各象限内点的符号", content: "第一象限 $(+,+)$，第二象限 $(-,+)$，第三象限 $(-,-)$，第四象限 $(+,-)$。" }],
  idea: "先由象限定正负，再由距离定大小，合起来就是坐标。",
  steps: [
    { title: "由象限定正负", work: ["$\\because$ 点 $P$ 在第四象限，", "$\\therefore$ 点 $P$ 的横坐标是正数，纵坐标是负数（第四象限内点的符号是 $(+,-)$）。"], why: "距离只能告诉我们绝对值，正负要靠象限来定。" },
    { title: "由距离定大小", work: ["$\\because$ 点 $P$ 到 $x$ 轴的距离是 $2$，", "$\\therefore$ 纵坐标的绝对值是 $2$，纵坐标是 $-2$（纵坐标是负数）。", "$\\because$ 点 $P$ 到 $y$ 轴的距离是 $6$，", "$\\therefore$ 横坐标的绝对值是 $6$，横坐标是 $6$（横坐标是正数）。", "$\\therefore$ 点 $P$ 的坐标是 $(6,-2)$。"], why: "点到 $x$ 轴的距离是上下方向的距离，所以看纵坐标；点到 $y$ 轴的距离是左右方向的距离，所以看横坐标。" }],
  crux: 2, end: [2, "$(6,-2)$"],
  options: [
    { key: "A", correct: false, reason: "两个距离用反了，把到 $x$ 轴的距离 $2$ 当成了横坐标。" },
    { key: "B", correct: false, reason: "两个距离用反了，正负也反了，$(-2,6)$ 在第二象限。" },
    { key: "C", correct: true, reason: "横坐标是正数 $6$，纵坐标是负数 $-2$，正负和大小都对。" },
    { key: "D", correct: false, reason: "大小对，正负反了，$(-6,2)$ 在第二象限。" }],
  pitfalls: ["以为“到 $x$ 轴的距离”就是横坐标，会误选 A。到 $x$ 轴的距离是纵坐标的绝对值。"],
  summary: "由象限定符号，由距离定绝对值，到 $x$ 轴看纵坐标，到 $y$ 轴看横坐标。" },

"3": { answer: "D",
  keys: [
    { q: "是方程 2x - 3y - 5 = 1 的一组解", m: "是解就能代入：把 $x$ 换成 $m$，把 $y$ 换成 $n$，等式仍然成立。", at: [[1, "$2m-3n-5=1$"]] },
    { goal: true, q: "2m - 3n 的值", m: "不用分别求 $m$ 和 $n$，把 $2m-3n$ 当成一个整体来求。" }],
  knowledge: [{ name: "二元一次方程的解", content: "使二元一次方程左右两边相等的一组未知数的值，叫做这个方程的一组解。题目说“是解”，就把这组值代入方程。" }],
  idea: "把解代入方程，再把 $-5$ 移到右边，左边剩下的正好是 $2m-3n$。",
  steps: [
    { title: "代入方程", work: ["把 $x=m$，$y=n$ 代入 $2x-3y-5=1$，得 $2m-3n-5=1$（方程的解的定义）。"], why: "题目说这组值是方程的解，第一反应就是代入。" },
    { title: "移项求整体", work: ["移项，得 $2m-3n=1+5$（$-5$ 移到右边变成 $+5$）。", "$\\therefore 2m-3n=6$。"], why: "一个方程求不出 $m$ 和 $n$ 各是多少，但题目只要 $2m-3n$ 这个整体。" }],
  crux: 1, end: [2, "$\\therefore 2m-3n=6$"],
  options: [
    { key: "A", correct: false, reason: "如果 $2m-3n=3$，代回方程左边得 $3-5=-2$，不等于右边的 $1$。" },
    { key: "B", correct: false, reason: "把 $5$ 和 $1$ 相减了。$-5$ 移到右边变成 $+5$，应当相加。" },
    { key: "C", correct: false, reason: "直接把方程里的 $5$ 当成结果，漏掉了右边的 $1$。" },
    { key: "D", correct: true, reason: "$6-5=1$，正好等于方程右边。" }],
  pitfalls: ["$-5$ 移到右边忘了变号，算成 $1-5=-4$。"],
  summary: "已知方程的解，就代入；要求的式子能整体出现时，整体求值。" },

"4": { answer: "B",
  keys: [
    { q: "√20 - √5", src: "选项 B", m: "$\\sqrt{20}$ 还能化简，化简以后才看得出能不能和 $\\sqrt{5}$ 合并。", at: [[1, "$\\sqrt{20}=\\sqrt{4\\times5}=2\\sqrt{5}$"]] },
    { q: "√2 ÷ (1/√3) × √3", src: "选项 D", m: "只有乘除，要从左往右算；除以一个数等于乘它的倒数。", at: [[2, "$\\sqrt{2}\\div\\dfrac{1}{\\sqrt{3}}\\times\\sqrt{3}=\\sqrt{2}\\times\\sqrt{3}\\times\\sqrt{3}$"]] },
    { goal: true, q: "计算正确", m: "把每个等式的左边算出来，再和右边比较。" }],
  knowledge: [
    { name: "二次根式的加减", content: "先把每个根式化成最简二次根式，再把被开方数相同的合并：系数相加减，根号部分不变。被开方数不同的不能合并。" },
    { name: "二次根式的乘除", content: "$\\sqrt{a}\\times\\sqrt{b}=\\sqrt{ab}$（$a\\geqslant0$，$b\\geqslant0$），$\\sqrt{a}\\times\\sqrt{a}=a$（$a\\geqslant0$）。乘除混合从左往右依次算。" }],
  idea: "先算加减的 A、B、C 三项，再算乘除的 D 项，看哪个等式两边相等。",
  steps: [
    { title: "算 A、B、C 的左边", work: ["A：$3\\sqrt{6}-2\\sqrt{6}=(3-2)\\sqrt{6}=\\sqrt{6}$。", "B：$\\sqrt{20}=\\sqrt{4\\times5}=2\\sqrt{5}$，所以 $\\sqrt{20}-\\sqrt{5}=2\\sqrt{5}-\\sqrt{5}=\\sqrt{5}$。", "C：$\\sqrt{4}=2$，所以 $\\sqrt{3}+\\sqrt{4}=\\sqrt{3}+2$，不能再合并。"], why: "加减时只有被开方数相同才能合并，所以先把 $\\sqrt{20}$ 和 $\\sqrt{4}$ 化简。" },
    { title: "算 D 的左边", work: ["$\\sqrt{2}\\div\\dfrac{1}{\\sqrt{3}}\\times\\sqrt{3}=\\sqrt{2}\\times\\sqrt{3}\\times\\sqrt{3}$（除以 $\\dfrac{1}{\\sqrt{3}}$ 等于乘 $\\sqrt{3}$）", "$=\\sqrt{2}\\times3$（$\\sqrt{3}\\times\\sqrt{3}=3$）", "$=3\\sqrt{2}$"], why: "乘除是同一级运算，谁在左边先算谁。" }],
  crux: 1, end: [1, "$\\sqrt{20}-\\sqrt{5}=2\\sqrt{5}-\\sqrt{5}=\\sqrt{5}$"],
  options: [
    { key: "A", correct: false, reason: "只算了系数 $3-2=1$，把 $\\sqrt{6}$ 丢掉了。" },
    { key: "B", correct: true, reason: "化简后两个根式的被开方数都是 $5$，系数相减是 $2-1=1$。" },
    { key: "C", correct: false, reason: "把被开方数直接相加 $3+4=7$，加法没有这样的法则。" },
    { key: "D", correct: false, reason: "先算了后面的 $\\dfrac{1}{\\sqrt{3}}\\times\\sqrt{3}=1$，运算顺序错了。" }],
  pitfalls: ["看到 $\\dfrac{1}{\\sqrt{3}}\\times\\sqrt{3}$ 能约掉就先算它，会误以为 D 正确。"],
  summary: "根式加减先化简再合并，乘除混合从左往右算。" },

"5": { answer: "B",
  keys: [
    { q: "点 A 在 -1 处", src: "题图", m: "点 $A$ 是起点，点 $C$ 表示的数要从 $-1$ 开始往右数。", at: [[1, "$1-(-1)=2$"], [2, "$-1+\\sqrt{5}$"]] },
    { q: "竖直线段长为 1，垂足在 1 处，有直角标记", src: "题图", m: "有直角三角形，就能用勾股定理求斜边 $AB$。", at: [[1, "$\\therefore AB=\\sqrt{2^2+1^2}=\\sqrt{5}$"]] },
    { q: "AB 的长为半径画弧", m: "点 $C$ 在这条弧上，所以 $AC=AB$。", at: [[2, "$\\therefore AC=AB=\\sqrt{5}$"]] },
    { goal: true, q: "点 C 表示的数", m: "用点 $A$ 表示的数加上 $AC$ 的长。" }],
  knowledge: [
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。已知两条直角边求斜边时用。" },
    { name: "数轴上的点", content: "从表示 $a$ 的点向右走 $d$ 个单位，到达的点表示 $a+d$；向左走 $d$ 个单位，到达的点表示 $a-d$。" }],
  idea: "先用勾股定理求 $AB$，得到半径 $AC$。再从点 $A$ 表示的 $-1$ 往右走 $AC$ 这么长。",
  steps: [
    { title: "求 AB 的长", work: ["图中直角三角形的水平直角边从 $-1$ 到 $1$，长为 $1-(-1)=2$。", "竖直直角边长为 $1$。", "$\\therefore AB=\\sqrt{2^2+1^2}=\\sqrt{5}$（勾股定理）。"], why: "$AB$ 是斜着的线段，不能在数轴上直接数，图上又有直角标记，所以用勾股定理。" },
    { title: "从点 A 往右走到点 C", work: ["$\\because$ 点 $B$、点 $C$ 都在以 $A$ 为圆心的弧上，", "$\\therefore AC=AB=\\sqrt{5}$（同圆的半径相等）。", "点 $C$ 在点 $A$ 右边，所以点 $C$ 表示的数是 $-1+\\sqrt{5}$，即 $\\sqrt{5}-1$。"], why: "半径 $\\sqrt{5}$ 是从点 $A$ 量起的，不是从原点量起的，所以要从 $-1$ 开始加。" }],
  crux: 2, end: [2, "$\\sqrt{5}-1$"],
  options: [
    { key: "A", correct: false, reason: "把点 $A$ 表示的数当成了 $1$，从 $1$ 往右走。" },
    { key: "B", correct: true, reason: "从 $-1$ 往右走 $\\sqrt{5}$ 个单位。" },
    { key: "C", correct: false, reason: "这是从 $1$ 往左走 $\\sqrt{5}$ 个单位，起点和方向都错了。" },
    { key: "D", correct: false, reason: "这是从 $-1$ 往左走 $\\sqrt{5}$ 个单位，图中点 $C$ 在点 $A$ 右边。" }],
  check: "$\\sqrt{5}$ 在 $2$ 和 $3$ 之间，所以 $\\sqrt{5}-1$ 在 $1$ 和 $2$ 之间，和图中点 $C$ 的位置一致。",
  pitfalls: ["求出 $AC=\\sqrt{5}$ 就以为点 $C$ 表示 $\\sqrt{5}$，忘了起点是 $-1$ 不是 $0$。"],
  summary: "画弧找点：先用勾股定理求半径，再从圆心表示的数加上或减去半径。" },

"6": { answer: "A",
  keys: [
    { q: "k < 0", m: "$k$ 是负数，$y$ 随 $x$ 的增大而减小。", at: [[1, "$\\because k<0$"]] },
    { q: "A(-2, y₁) 和点 B(5, y₂)", m: "两个点的横坐标能比大小：$-2<5$。", at: [[2, "$\\because -2<5$"]] },
    { goal: true, q: "y₁ 与 y₂ 的大小关系", m: "不用求出 $y_1$ 和 $y_2$，用增减性比较。" }],
  knowledge: [{ name: "一次函数的增减性", content: "直线 $y=kx+b$：$k>0$ 时，$y$ 随 $x$ 的增大而增大；$k<0$ 时，$y$ 随 $x$ 的增大而减小。比较同一条直线上两点的纵坐标时用。" }],
  idea: "先由 $k$ 的正负说出增减性，再比较两个点的横坐标。",
  steps: [
    { title: "由 k 判断增减性", work: ["$\\because k<0$，", "$\\therefore y$ 随 $x$ 的增大而减小（一次函数的增减性）。"], why: "$k$ 和 $b$ 都不知道是多少，算不出 $y_1$、$y_2$，只能用 $k$ 的正负。" },
    { title: "比较横坐标", work: ["$\\because -2<5$，", "$\\therefore y_1>y_2$（横坐标小的点，纵坐标反而大）。"], why: "$y_1$ 对应横坐标 $-2$，$y_2$ 对应横坐标 $5$，比横坐标就能比纵坐标。" }],
  crux: 1, end: [2, "$\\therefore y_1>y_2$"],
  options: [
    { key: "A", correct: true, reason: "直线从左往右下降，左边的点 $A$ 更高。" },
    { key: "B", correct: false, reason: "$k\\neq0$ 时，这条直线上横坐标不同的两个点，纵坐标一定不同。" },
    { key: "C", correct: false, reason: "这是 $k>0$ 时的结果，没有看清 $k<0$。" },
    { key: "D", correct: false, reason: "$b$ 的值不知道没有关系，$b$ 不影响增减性。" }],
  check: "取 $k=-1$，$b=0$，直线是 $y=-x$。这时 $y_1=2$，$y_2=-5$，$2>-5$，和结论一致。",
  pitfalls: ["看到 $-2<5$ 就写 $y_1<y_2$，没有用 $k<0$，会误选 C。"],
  summary: "同一条直线上比较纵坐标：先看 $k$ 的正负，再比横坐标。" },

"7": { answer: "D",
  keys: [
    { q: "一张 A2 纸可裁成 2 张 A3 纸或 4 张 A4 纸", m: "反过来，$1$ 张 A3 纸要用 $\\dfrac{1}{2}$ 张 A2 纸，$1$ 张 A4 纸要用 $\\dfrac{1}{4}$ 张 A2 纸。", at: [[2, "$\\dfrac{1}{2}x$"], [2, "$\\dfrac{1}{4}y$"]] },
    { q: "将 100 张 A2 纸", m: "$100$ 是用掉的 A2 纸的总张数。", at: [[2, "$\\therefore\\dfrac{1}{2}x+\\dfrac{1}{4}y=100$"]] },
    { q: "两者共计 300 张", m: "“两者”是裁出来的 A3 纸和 A4 纸，$300$ 是 $x$ 与 $y$ 的和。", at: [[1, "$\\therefore x+y=300$"]] },
    { q: "A3 纸 x 张，A4 纸 y 张", m: "$x$、$y$ 是裁出来的小纸的张数，不是 A2 纸的张数。", at: [[1, "$\\therefore x+y=300$"]] },
    { goal: true, q: "可列方程组", m: "找出两个等量关系，各写成一个方程。" }],
  knowledge: [{ name: "列二元一次方程组", content: "两个未知数需要两个等量关系。先弄清每个字母表示什么，再把每个等量关系写成一个方程，方程两边的单位要一样。" }],
  idea: "一个等量关系是裁出来的总张数，另一个是用掉的 A2 纸的总张数。",
  steps: [
    { title: "按裁出的张数列方程", work: ["A3 纸 $x$ 张，A4 纸 $y$ 张，一共 $300$ 张。", "$\\therefore x+y=300$。"], why: "$x$、$y$ 和 $300$ 说的都是裁出来的纸，可以直接相加。" },
    { title: "按用掉的 A2 纸列方程", work: ["$1$ 张 A2 纸裁 $2$ 张 A3 纸，所以裁 $x$ 张 A3 纸要用 $\\dfrac{1}{2}x$ 张 A2 纸。", "$1$ 张 A2 纸裁 $4$ 张 A4 纸，所以裁 $y$ 张 A4 纸要用 $\\dfrac{1}{4}y$ 张 A2 纸。", "一共用掉 $100$ 张 A2 纸，$\\therefore\\dfrac{1}{2}x+\\dfrac{1}{4}y=100$。"], why: "$100$ 是 A2 纸的张数，要先把 $x$ 和 $y$ 换算成 A2 纸的张数才能相加。" }],
  crux: 2, end: [2, "$\\therefore\\dfrac{1}{2}x+\\dfrac{1}{4}y=100$"],
  options: [
    { key: "A", correct: false, reason: "把 $x$、$y$ 当成了 A2 纸的张数。题目设的是裁出来的 A3 纸和 A4 纸的张数。" },
    { key: "B", correct: false, reason: "第一个方程对。第二个方程把“除以 $2$、除以 $4$”写成了“乘 $2$、乘 $4$”。" },
    { key: "C", correct: false, reason: "两个总数 $100$ 和 $300$ 放反了。" },
    { key: "D", correct: true, reason: "裁出的总张数和用掉的 A2 纸总张数都写对了。" }],
  check: "解这个方程组得 $x=100$，$y=200$。$100$ 张 A3 纸用 $50$ 张 A2 纸，$200$ 张 A4 纸用 $50$ 张 A2 纸，正好用掉 $100$ 张。",
  pitfalls: ["看到“$2$ 张”“$4$ 张”就写 $2x+4y$，会误选 A 或 B。先想清楚 $x$ 张 A3 纸要用几张 A2 纸。"],
  summary: "列方程前先弄清字母表示什么，相加的量必须是同一种东西。" },

"8": { answer: "B",
  keys: [
    { q: "正比例函数 y = kbx", m: "正比例函数的图象一定过原点，所以过原点的那条直线是 $y=kbx$。这条直线从左往右是上升还是下降，看 $kb$ 的正负。", at: [[1, "过原点的直线是 $y=kbx$"]] },
    { q: "kb ≠ 0", m: "$b$ 不是 $0$，所以 $y=kx+b$ 的图象一定不过原点。", at: [[1, "$\\because kb\\neq0$"]] },
    { goal: true, q: "图象可能为", m: "看哪个图里，由两条直线分别得到的 $kb$ 的正负是一样的。" }],
  knowledge: [
    { name: "一次函数图象与 k、b", content: "直线 $y=kx+b$：从左往右上升，$k>0$；从左往右下降，$k<0$。与 $y$ 轴交在原点上方，$b>0$；交在原点下方，$b<0$。" },
    { name: "正比例函数的图象", content: "直线 $y=mx$（$m\\neq0$）过原点：$m>0$ 时从左往右上升，$m<0$ 时从左往右下降。" }],
  idea: "每个图都分两次看。先看不过原点的直线，得到 $k$、$b$ 的正负，算出 $kb$ 的正负；再看过原点的直线从左往右是上升还是下降，是不是和 $kb$ 的正负相符。",
  steps: [
    { title: "分清两条直线", work: ["$\\because kb\\neq0$，$\\therefore b\\neq0$，直线 $y=kx+b$ 不过原点。", "$\\therefore$ 过原点的直线是 $y=kbx$，不过原点的直线是 $y=kx+b$。"], why: "两条直线的式子里都有 $k$ 和 $b$，先认清谁是谁，才能比较。" },
    { title: "用两条直线分别判断 kb 的正负", work: ["图 B 中不过原点的直线从左往右下降，$\\therefore k<0$。", "这条直线与 $y$ 轴交在原点上方，$\\therefore b>0$。", "$\\therefore kb<0$（异号两数相乘得负），$y=kbx$ 的图象应当从左往右下降。", "图 B 中过原点的直线正好从左往右下降，两条直线相符。"], why: "两条直线用的是同一个 $k$ 和同一个 $b$，得到的 $kb$ 的正负必须一样。" }],
  crux: 2, end: [2, "两条直线相符"],
  options: [
    { key: "A", correct: false, reason: "不过原点的直线说明 $k<0$，$b>0$，$kb<0$；过原点的直线却是上升的，说明 $kb>0$，矛盾。" },
    { key: "B", correct: true, reason: "两条直线都说明 $kb<0$。" },
    { key: "C", correct: false, reason: "不过原点的直线说明 $k>0$，$b>0$，$kb>0$；过原点的直线却是下降的，说明 $kb<0$，矛盾。" },
    { key: "D", correct: false, reason: "不过原点的直线说明 $k>0$，$b<0$，$kb<0$；过原点的直线却是上升的，说明 $kb>0$，矛盾。" }],
  pitfalls: ["以为过原点的直线上升还是下降由 $k$ 决定。$y=kbx$ 上升还是下降由 $kb$ 决定，要先算 $kb$ 的正负。"],
  summary: "两个函数共用字母时，从一条直线读出字母的正负，再去检查另一条直线。" },

"9": { answer: "C",
  keys: [
    { q: "底面圆半径为 5.8/π 米", m: "由半径能算出底面圆的周长，再取一半，就是展开图上的水平距离。", at: [[1, "$\\dfrac{1}{2}\\times2\\pi\\times\\dfrac{5.8}{\\pi}=5.8$"]] },
    { q: "高为 12 米", m: "$12$ 是展开图上从 $A$ 到 $B$ 的竖直距离。", at: [[1, "竖直距离是 $12$ 米"], [3, "$AB'=\\sqrt{5^2+12^2}=\\sqrt{169}=13$"]] },
    { q: "绕圆柱体油罐半周", m: "只绕半圈，水平距离是周长的一半，不是整个周长。", at: [[1, "底面圆周长的一半"]] },
    { q: "长 0.8 米的水平操作台 CD", m: "$CD$ 已经走了水平方向的 $0.8$ 米，剩下的水平距离才由旋梯来走。", at: [[2, "$5.8-0.8=5$"], [3, "$13+0.8=13.8$"]] },
    { goal: true, q: "至少需这种材料长度", m: "求 $AC+CD+BD$ 的最小值，三段都要算。" }],
  knowledge: [
    { name: "圆柱侧面上的最短路线", content: "把圆柱侧面展开成长方形，曲面上的路线就变成平面上的路线，再用“两点之间，线段最短”。" },
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。" }],
  idea: "先把侧面展开，求出水平距离和竖直距离。再把旋梯 $BD$ 平移，和旋梯 $AC$ 接起来，求两段旋梯的最短总长，最后加上 $CD$。",
  steps: [
    { title: "展开侧面，求水平距离", work: ["从 $A$ 到 $B$ 绕半周，水平距离等于底面圆周长的一半：", "$\\dfrac{1}{2}\\times2\\pi\\times\\dfrac{5.8}{\\pi}=5.8$（米）。", "从 $A$ 到 $B$ 的竖直距离是 $12$ 米。"], why: "旋梯绕在曲面上不好量，展开成平面后才能用勾股定理。" },
    { title: "平移 BD，把两段旋梯接起来", work: ["把 $BD$ 向右平移 $0.8$ 米，点 $D$ 移到点 $C$，点 $B$ 移到点 $B'$（图中红色虚线 $B'C$）。", "$\\therefore BD=B'C$（平移不改变线段的长度）。", "$\\therefore AC+BD=AC+B'C\\geqslant AB'$（两点之间，线段最短）。", "从 $A$ 到 $B'$ 的水平距离是 $5.8-0.8=5$（米）。"], why: "$AC$ 和 $BD$ 中间隔着 $CD$，接不成一条线段。$CD$ 的长是固定的，把它拿掉，两段就能接上。" },
    { title: "求最短的总长", work: ["过 $B'$ 作展开图下边的垂线，垂足为 $H$（图中蓝色虚线），$AH=5$ 米（第 2 步求出的水平距离），$B'H=12$ 米（油罐的高）。", "$AB'=\\sqrt{5^2+12^2}=\\sqrt{169}=13$（米）（勾股定理）。", "加上操作台 $CD$：$13+0.8=13.8$（米）。"], why: "$C$ 在线段 $AB'$ 上时，$AC+B'C$ 正好等于 $AB'$，这时最短。" }],
  crux: 2, end: [3, "$13+0.8=13.8$"],
  options: [
    { key: "A", correct: false, reason: "用高 $12$ 直接加 $0.8$，没有算旋梯在水平方向走的距离。" },
    { key: "B", correct: false, reason: "$13$ 米只是两段旋梯 $AC$ 与 $BD$ 的长度和，漏了操作台 $CD$。" },
    { key: "C", correct: true, reason: "旋梯最短 $13$ 米，再加操作台 $0.8$ 米。" },
    { key: "D", correct: false, reason: "水平距离没有减去 $0.8$，用 $5.8$ 和 $12$ 去算斜边，再加 $0.8$，得到约 $14.1$。" }],
  pitfalls: ["求出 $13$ 就选 B，忘了操作台 $CD$ 也用这种材料。", "没有把 $CD$ 的 $0.8$ 米从水平距离里减掉，结果偏大。"],
  summary: "曲面上求最短：展开成平面；中间有固定长的一段时，先平移拿掉它，最后再加回来。",
  figures: [{ svg: "<svg viewBox=\"0 0 360 330\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"110,290 231.8,290 231.8,38 110,38\" fill=\"none\" stroke=\"#6b7280\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><polygon points=\"126.8,290 231.8,290 126.8,38\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"110\" y1=\"38\" x2=\"162.5\" y2=\"164\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"162.5\" y1=\"164\" x2=\"179.3\" y2=\"164\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"179.3\" y1=\"164\" x2=\"231.8\" y2=\"290\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"126.8\" y1=\"38\" x2=\"179.3\" y2=\"164\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"126.8\" y1=\"38\" x2=\"126.8\" y2=\"290\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polyline points=\"126.8,282 134.8,282 134.8,290\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/><circle cx=\"231.8\" cy=\"290\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"110\" cy=\"38\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"126.8\" cy=\"38\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"179.3\" cy=\"164\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"162.5\" cy=\"164\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"126.8\" cy=\"290\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"243.8\" y=\"296\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">A</text><text x=\"101\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">B</text><text x=\"136.8\" y=\"31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">B′</text><text x=\"191.3\" y=\"162\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">C</text><text x=\"151.5\" y=\"178\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">D</text><text x=\"126.8\" y=\"308\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#2563eb\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">H</text><text x=\"179.3\" y=\"308\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#2563eb\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">5 米</text><text x=\"131.8\" y=\"227\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"start\" fill=\"#2563eb\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">12 米</text><text x=\"172.9\" y=\"179\" font-family=\"sans-serif\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">0.8</text></svg>", caption: "油罐侧面的一半展开后，把 BD 向右平移 0.8 米", legend: [{ color: "#1f2937", style: "solid", label: "旋梯 $AC$、$BD$ 和操作台 $CD$" }, { color: "#e11d48", style: "dash", label: "$BD$ 平移后的 $B'C$，与 $AC$ 接成一条线段 $AB'$" }, { color: "#2563eb", style: "dash", label: "过 $B'$ 作的垂线 $B'H$" }] }] },

"10": { answer: "C",
  keys: [
    { q: "P₂(-1, -1)", m: "$P_2$ 是左下角的点，横坐标和纵坐标相等。", at: [[1, "$P_2(-1,-1)$"]] },
    { q: "P₆(-2, -2)", m: "$P_6$ 也在左下角，下标比 $P_2$ 的下标多 $4$，说明每 $4$ 个点转一圈。", at: [[1, "$P_6(-2,-2)$"]] },
    { goal: true, q: "P₂₀₂₆ 的坐标", m: "看 $2026$ 除以 $4$ 余几，找到和它同一个角的点。" }],
  knowledge: [{ name: "点的坐标规律", content: "点按固定顺序绕圈时，先看几个点转一圈，用下标（字母 $P$ 右下角的小数字）除以一圈的点数，由余数确定在哪个角上，由商确定是第几圈。" }],
  idea: "每 $4$ 个点转一圈。先用余数确定 $P_{2026}$ 在哪个角，再找这个角上的点的坐标和圈数的关系。",
  steps: [
    { title: "看下标除以 4 的余数", work: ["$2026\\div4=506\\cdots\\cdots2$，余数是 $2$。", "下标除以 $4$ 余 $2$ 的点有：$P_2(-1,-1)$，$P_6(-2,-2)$，$P_{10}(-3,-3)$，它们都在左下角。"], why: "从图上看，每过 $4$ 个点就回到同一个角，所以用下标除以 $4$。" },
    { title: "找坐标和下标的关系", work: ["$2=4\\times0+2$，坐标是 $(-1,-1)$。", "$6=4\\times1+2$，坐标是 $(-2,-2)$。", "$10=4\\times2+2$，坐标是 $(-3,-3)$。", "$\\therefore P_{4n+2}$ 的坐标是 $(-n-1,-n-1)$，其中 $n$ 是下标除以 $4$ 的商。"], why: "左下角的点每多转一圈，横坐标和纵坐标都减小 $1$，所以坐标和商有固定的关系。" },
    { title: "代入 n = 506", work: ["$2026=4\\times506+2$，$n=506$。", "$-n-1=-506-1=-507$。", "$\\therefore P_{2026}$ 的坐标是 $(-507,-507)$。"], why: "第 1 步已经求出商是 $506$，直接代入。" }],
  crux: 2, end: [3, "$(-507,-507)$"],
  options: [
    { key: "A", correct: false, reason: "这是 $P_{2024}$ 的坐标。$2024$ 能被 $4$ 整除，点在右上角。" },
    { key: "B", correct: false, reason: "这是 $P_{2025}$ 的坐标。$2025$ 除以 $4$ 余 $1$，点在左上方。" },
    { key: "C", correct: true, reason: "在左下角，横坐标和纵坐标都是 $-507$。" },
    { key: "D", correct: false, reason: "这是 $P_{2027}$ 的坐标。$2027$ 除以 $4$ 余 $3$，点在右下角。" }],
  pitfalls: ["把商 $506$ 直接当成坐标，写成 $(-506,-506)$。$P_2$ 的商是 $0$，坐标却是 $(-1,-1)$，所以要先把商加 $1$，再添上负号。"],
  summary: "绕圈找规律：除以一圈的个数，余数定位置，商定大小，再用前几个点核对。" },

"11": { answer: "$\\pm2$",
  keys: [
    { q: "(a - 3)² + √(b - 1) = 0", m: "一个数的平方不会是负数，算术平方根也不会是负数。两个相加得 $0$，只能每一个都是 $0$。", at: [[1, "$\\because(a-3)^2\\geqslant0$"], [1, "$\\sqrt{b-1}\\geqslant0$"]] },
    { goal: true, q: "a + b 的平方根", m: "问的是“平方根”，不是“算术平方根”，正数的平方根有两个。" }],
  knowledge: [
    { name: "非负数的和为 0", content: "几个非负数相加等于 $0$，每一个都等于 $0$。平方、算术平方根、绝对值都是非负数。" },
    { name: "平方根", content: "正数有两个平方根，它们互为相反数。$a$（$a>0$）的平方根写成 $\\pm\\sqrt{a}$。" }],
  idea: "先让两个非负数都等于 $0$，求出 $a$ 和 $b$，再求 $a+b$ 的平方根。",
  steps: [
    { title: "求 a 和 b", work: ["$\\because(a-3)^2\\geqslant0$，$\\sqrt{b-1}\\geqslant0$，且 $(a-3)^2+\\sqrt{b-1}=0$，", "$\\therefore a-3=0$，$b-1=0$（非负数的和为 $0$，每一个都为 $0$）。", "$\\therefore a=3$，$b=1$。"], why: "一个等式里有两个未知数，本来求不出来。看到一个平方与一个算术平方根相加等于 $0$，就想到非负数。" },
    { title: "求 a + b 的平方根", work: ["$a+b=3+1=4$。", "$\\because(\\pm2)^2=4$，", "$\\therefore a+b$ 的平方根是 $\\pm2$（平方根的定义）。"], why: "题目问平方根，要写正、负两个。" }],
  crux: 1, end: [2, "$\\pm2$"],
  pitfalls: ["只写 $2$。$2$ 是 $4$ 的算术平方根，$4$ 的平方根是 $\\pm2$。"],
  summary: "平方、根号、绝对值相加得 $0$，就让每一个都等于 $0$。" },

"12": { answer: "$15$",
  keys: [
    { q: "三个直角，边长 30m、20m、18m、11m", src: "题图", m: "把缺的那个角补上，就成了长方形，长方形的对边相等。", at: [[1, "三个角是直角"], [2, "$\\therefore AC=30-18=12$"], [2, "$\\therefore BC=20-11=9$"]] },
    { goal: true, q: "A，B 两点间的距离", m: "$AB$ 是斜着的，要放进一个直角三角形里当斜边。" }],
  knowledge: [
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。" },
    { name: "长方形的判断和性质", content: "四边形的内角和是 $360^\\circ$，三个角是直角时，第四个角也是直角。四个角都是直角的四边形是长方形，长方形的对边相等。" }],
  idea: "把过 $A$ 的水平线和过 $B$ 的竖直线延长，补成长方形。求出两条直角边，再用勾股定理求 $AB$。",
  steps: [
    { title: "补成长方形", work: ["把过点 $A$ 的水平线段向右延长，把过点 $B$ 的竖直线段向下延长，两条延长线相交于点 $C$（图中红色虚线）。", "$\\because$ 补成的四边形中，除了 $\\angle C$，另外三个角是直角（图上有直角标记），", "$\\therefore\\angle C=360^\\circ-3\\times90^\\circ=90^\\circ$（四边形的内角和是 $360^\\circ$）。", "$\\therefore$ 补成的四边形是长方形（四个角都是直角）。"], why: "图上给的都是水平和竖直的长度，$AB$ 却是斜的，所以要补出一个直角三角形。" },
    { title: "求两条直角边", work: ["长方形的下边长等于上边长 $30$ m，下边左边一段长 $18$ m，", "$\\therefore AC=30-18=12$（m）。", "长方形的右边长等于左边长 $20$ m，右边上面一段长 $11$ m，", "$\\therefore BC=20-11=9$（m）。"], why: "长方形对边相等，用整条边减去已知的一段，就得到剩下的一段。" },
    { title: "求 AB", work: ["在 $Rt\\triangle ABC$ 中，$\\angle C=90^\\circ$，", "$AB=\\sqrt{AC^2+BC^2}$（勾股定理）", "$=\\sqrt{12^2+9^2}=\\sqrt{225}=15$（m）。"], why: "两条直角边都有了，斜边用勾股定理求。" }],
  crux: 1, end: [3, "$=\\sqrt{12^2+9^2}=\\sqrt{225}=15$"],
  pitfalls: ["把 $18$ 和 $11$ 直接当成直角边。直角边是整条边减去 $18$、减去 $11$ 以后剩下的部分。"],
  summary: "求不能直接量的斜线段：补出直角，找两条直角边，用勾股定理。",
  figures: [{ svg: "<svg viewBox=\"0 0 400 290\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"212.8,250 328,250 328,163.6\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"212.8\" y1=\"250\" x2=\"40\" y2=\"250\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"40\" y1=\"250\" x2=\"40\" y2=\"58\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"40\" y1=\"58\" x2=\"328\" y2=\"58\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"328\" y1=\"58\" x2=\"328\" y2=\"163.6\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"212.8\" y1=\"250\" x2=\"328\" y2=\"250\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"328\" y1=\"163.6\" x2=\"328\" y2=\"250\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"212.8\" y1=\"250\" x2=\"328\" y2=\"163.6\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polyline points=\"40,66 48,66 48,58\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><polyline points=\"320,58 320,66 328,66\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><polyline points=\"40,242 48,242 48,250\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><polyline points=\"320,250 320,242 328,242\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><circle cx=\"212.8\" cy=\"250\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"328\" cy=\"163.6\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"328\" cy=\"250\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"212.8\" y=\"269\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">A</text><text x=\"342\" y=\"167.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">B</text><text x=\"340\" y=\"264\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">C</text><text x=\"184\" y=\"51\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">30 m</text><text x=\"46\" y=\"158\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"start\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">20 m</text><text x=\"126.4\" y=\"267\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">18 m</text><text x=\"322\" y=\"114.8\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">11 m</text><text x=\"275.2\" y=\"267\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">12 m</text><text x=\"334\" y=\"210.8\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"start\" fill=\"#e11d48\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">9 m</text><text x=\"262.4\" y=\"200.8\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#2563eb\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">15 m</text></svg>", caption: "延长两条边，补出直角三角形 ABC", legend: [{ color: "#e11d48", style: "dash", label: "补出的 $AC$、$BC$" }, { color: "#2563eb", style: "dash", label: "要求的 $AB$" }] }] },

"13": { answer: "$2\\sqrt{7}-5$",
  keys: [
    { q: "AB ∥ y 轴", m: "$AB$ 是竖直的线段，点 $A$ 和点 $B$ 的横坐标相等。", at: [[1, "$\\because AB\\parallel y$ 轴"]] },
    { q: "A(a - 3, 2a + 1)", m: "求出 $a$ 以后代入，就知道点 $A$ 的纵坐标。", at: [[2, "$2a+1=2\\times2+1=5$"]] },
    { q: "B(-1, 2√7)", m: "点 $B$ 的横坐标是 $-1$，用来列方程；纵坐标是 $2\\sqrt{7}$，用来求长度。", at: [[1, "$\\therefore a-3=-1$"], [3, "$\\therefore AB=2\\sqrt{7}-5$"]] },
    { goal: true, q: "线段 AB 的长度", m: "竖直线段的长，等于上面端点的纵坐标减去下面端点的纵坐标。" }],
  knowledge: [{ name: "平行于 y 轴的线段", content: "线段平行于 $y$ 轴时，两个端点的横坐标相等，长度等于两个端点纵坐标的差的绝对值。" }],
  idea: "先由横坐标相等求出 $a$，再求点 $A$ 的纵坐标，最后比较两个纵坐标的大小，用大的减小的。",
  steps: [
    { title: "求 a", work: ["$\\because AB\\parallel y$ 轴，", "$\\therefore a-3=-1$（平行于 $y$ 轴的直线上，各点的横坐标相等）。", "移项，得 $a=-1+3$。", "$\\therefore a=2$。"], why: "“平行于 $y$ 轴”马上想到横坐标相等，正好可以列出关于 $a$ 的方程。" },
    { title: "求点 A 的纵坐标", work: ["把 $a=2$ 代入 $2a+1$，得 $2a+1=2\\times2+1=5$。", "$\\therefore A(-1,5)$。"], why: "竖直线段的长度只和纵坐标有关，所以要把点 $A$ 的纵坐标算出来。" },
    { title: "求 AB 的长", work: ["$\\because2\\sqrt{7}=\\sqrt{28}$，$5=\\sqrt{25}$，$28>25$，", "$\\therefore2\\sqrt{7}>5$（被开方数大的，算术平方根也大）。", "$\\therefore AB=2\\sqrt{7}-5$（大的纵坐标减小的纵坐标）。"], why: "长度不能是负数，要先比较 $2\\sqrt{7}$ 和 $5$ 谁大。" }],
  crux: 1, end: [3, "$\\therefore AB=2\\sqrt{7}-5$"],
  pitfalls: ["写成 $5-2\\sqrt{7}$，这是一个负数，不能表示长度。", "把“平行于 $y$ 轴”用成纵坐标相等，列出错误的方程 $2a+1=2\\sqrt{7}$。"],
  summary: "平行于 $y$ 轴，横坐标相等，长度看纵坐标；平行于 $x$ 轴，纵坐标相等，长度看横坐标。" },

"14": { answer: "②③",
  keys: [
    { q: "x = 0 时 y = 1080", src: "题图", m: "刚出发时两车的距离就是甲、乙两地的距离。", at: [[1, "$1080\\div3=360$"], [2, "$1080\\div4.5=240$"]] },
    { q: "x = 3 时 y = 0", src: "题图", m: "两车之间没有距离，说明 $3$ h 时相遇。", at: [[1, "$1080\\div3=360$"]] },
    { q: "x = 4.5 处折线变平缓", src: "题图", m: "两车分开得变慢了，说明较快的动车已经到终点停下，只剩普通列车在走。", at: [[2, "$x=4.5$ 时，折线变平缓"]] },
    { q: "点 (a, 270)", src: "题图", m: "$a$ 在 $3$ 和 $4.5$ 之间，这时两车都在走，已经相遇过，相距 $270$ km。", at: [[5, "$270\\div360=0.75$"]] },
    { goal: true, q: "其中正确的是", m: "先求出两车的速度，再逐条判断。" }],
  knowledge: [
    { name: "看懂折线图", content: "先看横轴、纵轴各表示什么，再看起点、转折点、终点。每个转折点都表示运动情况发生了变化。" },
    { name: "相遇问题", content: "两车相向而行，路程和 $=$ 速度和 $\\times$ 时间。相遇后背向而行，也用速度和。" }],
  idea: "先由起点和相遇点求两车的速度和，再由转折点 $x=4.5$ 求动车的速度，两个相减得普通列车的速度。有了速度，逐条判断。",
  steps: [
    { title: "求两车的速度和", work: ["$x=0$ 时 $y=1080$，出发时两车相距 $1080$ km；$x=3$ 时 $y=0$，$3$ h 时两车相遇，", "$\\therefore$ 速度和是 $1080\\div3=360$（km/h）。"], why: "相遇时，两车走的路程加起来正好是全程，所以用全程除以时间就得到速度和。" },
    { title: "求两车各自的速度", work: ["$x=4.5$ 时，折线变平缓，说明动车到达终点乙地，动车 $4.5$ h 走了 $1080$ km。", "$\\therefore$ 动车的速度是 $1080\\div4.5=240$（km/h）。", "$\\therefore$ 普通列车的速度是 $360-240=120$（km/h）。"], why: "转折点说明有一辆车停了。动车快，先到的是动车。" },
    { title: "判断①", work: ["普通列车走完全程要 $1080\\div120=9$（h），不是 $8$ h，", "$\\therefore$ ①错误。"], why: "到达终点的时间等于全程除以普通列车的速度。" },
    { title: "判断②", work: ["动车到终点时是 $4.5$ h，普通列车走了 $120\\times4.5=540$（km）。", "普通列车离甲地还有 $1080-540=540$（km），", "$\\therefore$ ②正确。"], why: "“快车”就是动车。普通列车从乙地出发，全程减去普通列车走过的路程，才是普通列车到甲地的距离。" },
    { title: "判断③", work: ["相遇后两车背向而行，从相遇到相距 $270$ km 需要 $270\\div360=0.75$（h）。", "$\\therefore a=3+0.75=3.75$，③正确。", "$\\therefore$ 正确的是②③。"], why: "$a$ 小于 $4.5$，这时动车还没有到终点，两车都在走，所以用速度和。" }],
  crux: 2, end: [5, "$\\therefore$ 正确的是②③"],
  check: "从 $3$ h 到 $4.5$ h，两车背向走了 $1.5$ h，相距 $360\\times1.5=540$（km）。这时动车停在乙地，普通列车离乙地 $540$ km，正好是全程的一半，和②一致。",
  pitfalls: ["求 $a$ 时漏加相遇前的 $3$ h，写成 $a=0.75$。", "没有看懂 $x=4.5$ 处为什么转折，求不出动车的速度。"],
  summary: "两车距离的折线图：起点是全程，$y=0$ 是相遇，变平缓处是快车到终点。" },

"15": { answer: "$\\dfrac{3\\sqrt{2}}{2}$",
  keys: [
    { q: "y = -x + 6", m: "由它求出 $OA=OB=6$，还能知道 $\\angle OAB=45^\\circ$。", at: [[1, "$\\therefore A(6,0)$"], [2, "$\\therefore\\angle MAK=45^\\circ$"]] },
    { q: "M，N 分别是 OA，OB 的中点", m: "$OM=MA=3$，$ON=3$。", at: [[1, "$\\therefore M(3,0)$，$N(0,3)$"]] },
    { q: "P 是线段 AB 上一动点", m: "点 $P$ 在动，点 $Q$ 跟着动，要先找出点 $Q$ 在哪条线上动。", at: [[4, "点 $Q$ 总在直线 $OK$ 上"]] },
    { q: "等腰 Rt△MPQ", m: "以 $M$ 为直角顶点，所以 $MP=MQ$，$\\angle PMQ=90^\\circ$，能用来证全等。", at: [[3, "$MP=MQ$"], [3, "$\\because\\angle PMQ=90^\\circ$"]] },
    { goal: true, q: "NQ 的最小值", m: "点 $N$ 不动，点 $Q$ 在一条直线上动，最短的是垂线段。" }],
  knowledge: [
    { name: "全等三角形的判定（SAS）", content: "两边和它们的夹角分别相等的两个三角形全等。两个等腰直角三角形共用直角顶点时，常用它证全等。" },
    { name: "垂线段最短", content: "直线外一点与直线上各点连成的线段中，垂线段最短。定点到动点的最小值常用它。" },
    { name: "等腰直角三角形", content: "两条直角边相等，两个锐角都是 $45^\\circ$，斜边是直角边的 $\\sqrt{2}$ 倍。" }],
  idea: "点 $Q$ 随点 $P$ 动，先找点 $Q$ 走的路线。过点 $M$ 作垂线构造一对全等三角形，证明点 $Q$ 总在一条固定的直线上，再用垂线段最短。",
  steps: [
    { title: "求各点坐标", work: ["在 $y=-x+6$ 中，令 $y=0$，得 $x=6$，$\\therefore A(6,0)$。", "令 $x=0$，得 $y=6$，$\\therefore B(0,6)$。", "$\\because M$、$N$ 分别是 $OA$、$OB$ 的中点，", "$\\therefore M(3,0)$，$N(0,3)$，$OM=MA=3$，$ON=3$。"], why: "有直线的表达式，先把和坐标轴的交点求出来，后面的长度就都有了。" },
    { title: "过点 M 作垂线，构造等腰直角三角形", work: ["过点 $M$ 作 $MK\\perp OA$，交 $AB$ 于点 $K$（图中红色虚线）。", "点 $K$ 的横坐标是 $3$，代入 $y=-x+6$，得 $y=-3+6=3$，$\\therefore K(3,3)$，$MK=3$。", "$\\because MK=MA=3$，$\\angle AMK=90^\\circ$，", "$\\therefore\\angle MAK=45^\\circ$（等腰直角三角形的锐角是 $45^\\circ$）。"], why: "$\\triangle MPQ$ 是以 $M$ 为直角顶点的等腰直角三角形。再作一个也以 $M$ 为直角顶点的等腰直角三角形，就能得到全等。" },
    { title: "证明三角形全等", work: ["$\\because\\angle PMQ=90^\\circ$，$\\angle AMK=90^\\circ$，", "$\\therefore\\angle QMK=\\angle PMA$（点 $P$ 在 $A$、$K$ 之间时，两个直角同时减去 $\\angle PMK$；点 $P$ 在 $K$、$B$ 之间时，同时加上 $\\angle PMK$）。", "在 $\\triangle QMK$ 和 $\\triangle PMA$ 中，$MP=MQ$，$\\angle QMK=\\angle PMA$，$MK=MA$，", "$\\therefore\\triangle QMK\\cong\\triangle PMA$（SAS）。", "$\\therefore\\angle MKQ=\\angle MAP=45^\\circ$（全等三角形的对应角相等；$\\angle MAP$ 就是第 2 步的 $\\angle MAK$）。"], why: "点 $P$ 在动，但 $\\angle MAP$ 总是 $45^\\circ$。通过全等，把这个不变的角转到点 $Q$ 这边。" },
    { title: "找到点 Q 所在的直线", work: ["连接 $OK$（图中蓝色虚线）。", "$\\because OM=MK=3$，$\\angle OMK=90^\\circ$，", "$\\therefore\\angle MKO=45^\\circ$（等腰直角三角形的锐角是 $45^\\circ$）。", "$\\therefore\\angle MKQ=\\angle MKO$，且点 $Q$ 和点 $O$ 都在 $MK$ 的左侧，", "$\\therefore$ 点 $Q$ 总在直线 $OK$ 上。"], why: "从点 $K$ 出发，与 $KM$ 成 $45^\\circ$、又在 $KM$ 左侧的射线只有一条，点 $Q$ 和点 $O$ 都在这条射线上。点 $P$ 与点 $A$ 重合时没有 $\\triangle PMA$，这时点 $Q$ 就是点 $K$，也在直线 $OK$ 上。" },
    { title: "用垂线段最短求 NQ", work: ["当 $NQ\\perp OK$ 时，$NQ$ 最小（垂线段最短），这时的点 $Q$ 记为 $Q_0$（图中绿色虚线 $NQ_0$）。", "$\\because N(0,3)$，$K(3,3)$，$\\therefore NK\\parallel x$ 轴，$NK=3$，$\\angle ONK=90^\\circ$。", "$OK=\\sqrt{ON^2+NK^2}=\\sqrt{3^2+3^2}=3\\sqrt{2}$（勾股定理）。", "$\\dfrac{1}{2}\\cdot OK\\cdot NQ_0=\\dfrac{1}{2}\\cdot ON\\cdot NK$（$\\triangle ONK$ 的面积用两种方法表示）。", "$\\therefore NQ_0=\\dfrac{3\\times3}{3\\sqrt{2}}=\\dfrac{3}{\\sqrt{2}}=\\dfrac{3\\sqrt{2}}{2}$。"], why: "$ON$、$NK$、$OK$ 都知道，用面积求斜边上的高最快。" }],
  crux: 3, end: [5, "$\\therefore NQ_0=\\dfrac{3\\times3}{3\\sqrt{2}}=\\dfrac{3}{\\sqrt{2}}=\\dfrac{3\\sqrt{2}}{2}$"],
  check: "$\\triangle ONK$ 中 $ON=NK$，所以 $Q_0$ 是 $OK$ 的中点，坐标是 $(1.5,1.5)$。由全等得 $AP=KQ_0=\\dfrac{3\\sqrt{2}}{2}$，比 $AB=6\\sqrt{2}$ 短，点 $P$ 在线段 $AB$ 上，最小值取得到。",
  pitfalls: ["以为 $NQ$ 最小时 $P$ 在 $AB$ 的中点。这时点 $Q$ 与点 $O$ 重合，$NQ=3$，比 $\\dfrac{3\\sqrt{2}}{2}$ 大。"],
  summary: "动点带着动点走：用共顶点的等腰直角三角形证全等，找到动点所在的直线，再用垂线段最短。",
  figures: [{ svg: "<svg viewBox=\"0 0 380 350\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"39.6\" y1=\"300\" x2=\"336\" y2=\"300\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"70\" y1=\"330.4\" x2=\"70\" y2=\"37.8\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M341 300 l-9 -3.5 v7 z\" fill=\"#1f2937\"/><path d=\"M70 32.8 l-3.5 9 h7 z\" fill=\"#1f2937\"/><text x=\"336\" y=\"317\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">x</text><text x=\"83\" y=\"43.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">y</text><text x=\"61\" y=\"316\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">O</text><polygon points=\"138.4,231.6 184,300 184,186\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"252.4,254.4 184,300 298,300\" fill=\"#16a34a\" fill-opacity=\"0.18\" stroke=\"none\"/><line x1=\"47.2\" y1=\"49.2\" x2=\"320.8\" y2=\"322.8\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"184\" y1=\"300\" x2=\"252.4\" y2=\"254.4\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"252.4\" y1=\"254.4\" x2=\"138.4\" y2=\"231.6\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"138.4\" y1=\"231.6\" x2=\"184\" y2=\"300\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"70\" y1=\"186\" x2=\"138.4\" y2=\"231.6\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"184\" y1=\"300\" x2=\"184\" y2=\"186\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"70\" y1=\"300\" x2=\"184\" y2=\"186\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"70\" y1=\"186\" x2=\"127\" y2=\"243\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polyline points=\"179.6,293.3 186.2,288.9 190.7,295.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><polyline points=\"122.1,238.1 127,233.1 131.9,238.1\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.3\"/><polyline points=\"184,293 191,293 191,300\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><path d=\"M283.9 285.9 A20 20 0 0 0 278 300\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"1.6\"/><path d=\"M184 206 A20 20 0 0 1 169.9 200.1\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"1.6\"/><circle cx=\"298\" cy=\"300\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"70\" cy=\"72\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"184\" cy=\"300\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"70\" cy=\"186\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"252.4\" cy=\"254.4\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"138.4\" cy=\"231.6\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"184\" cy=\"186\" r=\"2.6\" fill=\"#e11d48\"/><circle cx=\"127\" cy=\"243\" r=\"2.6\" fill=\"#16a34a\"/><text x=\"291\" y=\"318\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">A</text><text x=\"58\" y=\"87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">B</text><text x=\"184\" y=\"318\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">M</text><text x=\"58\" y=\"191\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">N</text><text x=\"265.4\" y=\"254.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">P</text><text x=\"142.4\" y=\"221.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">Q</text><text x=\"195\" y=\"180\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">K</text><text x=\"123\" y=\"263\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#16a34a\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">Q₀</text></svg>", caption: "作 MK⊥OA，点 Q 总在直线 OK 上", legend: [{ color: "#e11d48", style: "dash", label: "作的垂线 $MK$" }, { color: "#2563eb", style: "dash", label: "点 $Q$ 所在的直线 $OK$" }, { color: "#16a34a", style: "dash", label: "最短的 $NQ$，即 $NQ_0\\perp OK$" }, { color: "#2563eb", style: "fill", label: "$\\triangle QMK$" }, { color: "#16a34a", style: "fill", label: "$\\triangle PMA$，与 $\\triangle QMK$ 全等" }, { color: "#7c3aed", style: "mark", label: "都是 $45^\\circ$ 的角" }] }] },

"16": { answer: "（1）$\\sqrt{2}$；（2）$-2\\sqrt{2}$",
  keys: [
    { q: "√6 × √(2/3) ÷ √2", m: "只有乘除，从左往右算，先把前两个根式乘起来。", at: [[1, "$\\sqrt{6}\\times\\sqrt{\\dfrac{2}{3}}\\div\\sqrt{2}$"]] },
    { q: "(√2 + √5)(√2 - √5)", m: "两数的和乘这两数的差，用平方差公式。", at: [[2, "$(\\sqrt{2}+\\sqrt{5})(\\sqrt{2}-\\sqrt{5})=(\\sqrt{2})^2-(\\sqrt{5})^2$"]] },
    { q: "(√2 - 1)²", m: "两数差的平方，用完全平方公式，展开后有三项。", at: [[3, "$(\\sqrt{2}-1)^2=(\\sqrt{2})^2-2\\times\\sqrt{2}\\times1+1^2$"]] },
    { goal: true, q: "计算", m: "结果要化成最简二次根式。" }],
  knowledge: [
    { name: "二次根式的乘除", content: "$\\sqrt{a}\\times\\sqrt{b}=\\sqrt{ab}$（$a\\geqslant0$，$b\\geqslant0$）；$\\sqrt{a}\\div\\sqrt{b}=\\sqrt{\\dfrac{a}{b}}$（$a\\geqslant0$，$b>0$）。" },
    { name: "乘法公式", content: "平方差公式 $(a+b)(a-b)=a^2-b^2$；完全平方公式 $(a-b)^2=a^2-2ab+b^2$。根式相乘符合这两种样子时直接用。" }],
  idea: "第 (1) 问从左往右算。第 (2) 问分成两块，前一块用平方差公式，后一块用完全平方公式，再相加。",
  steps: [
    { title: "第 (1) 问：从左往右算", work: ["$\\sqrt{6}\\times\\sqrt{\\dfrac{2}{3}}\\div\\sqrt{2}$", "$=\\sqrt{6\\times\\dfrac{2}{3}}\\div\\sqrt{2}$（二次根式的乘法法则）", "$=\\sqrt{4}\\div\\sqrt{2}$", "$=\\sqrt{2}$（$\\sqrt{4}\\div\\sqrt{2}=\\sqrt{4\\div2}$）"], why: "$6$ 和 $\\dfrac{2}{3}$ 相乘正好得 $4$，先乘会很简单。" },
    { title: "第 (2) 问：算前一块", work: ["$(\\sqrt{2}+\\sqrt{5})(\\sqrt{2}-\\sqrt{5})=(\\sqrt{2})^2-(\\sqrt{5})^2$（平方差公式）", "$=2-5$", "$=-3$"], why: "两个括号里只有中间的符号不同，正好是平方差公式的样子。" },
    { title: "第 (2) 问：算后一块", work: ["$(\\sqrt{2}-1)^2=(\\sqrt{2})^2-2\\times\\sqrt{2}\\times1+1^2$（完全平方公式）", "$=2-2\\sqrt{2}+1$", "$=3-2\\sqrt{2}$"], why: "括号外面是平方，里面是减法，用差的完全平方公式。" },
    { title: "第 (2) 问：两块相加", work: ["原式 $=-3+3-2\\sqrt{2}$", "$=-2\\sqrt{2}$"], why: "$-3$ 和 $3$ 互为相反数，相加得 $0$。" }],
  crux: 3, end: [4, "$=-2\\sqrt{2}$"],
  pitfalls: ["把 $(\\sqrt{2}-1)^2$ 写成 $2-1$，漏掉中间的 $-2\\sqrt{2}$。"],
  summary: "根式计算先看样子：能用乘法公式就用公式，只有乘除就从左往右算。" },

"17": { answer: "（1）$\\begin{cases}x=4\\\\y=1\\end{cases}$；（2）$\\begin{cases}x=3\\\\y=\\dfrac{1}{2}\\end{cases}$",
  keys: [
    { q: "x + y = 5 ①", m: "$x$ 的系数是 $1$，①$\\times2$ 后就是 $2x$，能和②里的 $2x$ 相减消去。", at: [[1, "①$\\times2$，得 $2x+2y=10$"]] },
    { q: "x/2 - (y + 1)/3 = 1 ①", m: "有分母，先两边同乘 $6$ 去掉分母，右边的 $1$ 也要乘。", at: [[3, "①$\\times6$，得 $3x-2(y+1)=6$"]] },
    { q: "3x + 2y = 10 ②", m: "$y$ 的系数是 $2$，和①整理后的 $-2y$ 互为相反数，相加就能消去 $y$。", at: [[4, "③$+$②，得 $6x=18$"]] },
    { goal: true, q: "解方程组", m: "每个方程组都要写出 $x$ 和 $y$ 两个值。" }],
  knowledge: [
    { name: "加减消元法", content: "两个方程中同一个未知数的系数相同就相减，互为相反数就相加，消去这个未知数，变成一元一次方程。系数不同时，先把方程两边同乘一个数。" },
    { name: "去分母", content: "方程两边同乘各分母的最小公倍数，每一项都要乘，分子是多项式时要加括号。" }],
  idea: "两个方程组都用加减消元法。第 (2) 问先把①去分母、整理，再消元。",
  steps: [
    { title: "第 (1) 问：消去 x，求 y", work: ["①$\\times2$，得 $2x+2y=10$ ③。", "②$-$③，得 $(2x+3y)-(2x+2y)=11-10$。", "$\\therefore y=1$。"], why: "②里 $x$ 的系数是 $2$，把①变成 $2x$ 开头，相减就没有 $x$ 了。" },
    { title: "第 (1) 问：代回求 x", work: ["把 $y=1$ 代入①，得 $x+1=5$。", "移项，得 $x=5-1$。", "$\\therefore x=4$。", "$\\therefore$ 方程组的解是 $\\begin{cases}x=4\\\\y=1\\end{cases}$。"], why: "①最简单，代回①算得快。" },
    { title: "第 (2) 问：整理①", work: ["①$\\times6$，得 $3x-2(y+1)=6$（等式的性质，$6$ 是 $2$ 和 $3$ 的最小公倍数）。", "去括号，得 $3x-2y-2=6$。", "移项，得 $3x-2y=6+2$。", "合并，得 $3x-2y=8$ ③。"], why: "①有分母，不能直接和②加减，先化成没有分母的样子。" },
    { title: "第 (2) 问：消去 y，求 x", work: ["③$+$②，得 $6x=18$。", "系数化为 $1$，得 $x=3$。"], why: "③里是 $-2y$，②里是 $+2y$，相加正好抵消。" },
    { title: "第 (2) 问：代回求 y", work: ["把 $x=3$ 代入②，得 $3\\times3+2y=10$，即 $9+2y=10$。", "移项，得 $2y=10-9$。", "合并，得 $2y=1$。", "系数化为 $1$，得 $y=\\dfrac{1}{2}$。", "$\\therefore$ 方程组的解是 $\\begin{cases}x=3\\\\y=\\dfrac{1}{2}\\end{cases}$。"], why: "②没有分母，代入②不容易算错。" }],
  crux: 3, end: [5, "$\\begin{cases}x=3\\\\y=\\dfrac{1}{2}\\end{cases}$"],
  check: "第 (1) 问代入没有用来回代的②：$2\\times4+3\\times1=11$，成立。第 (2) 问代入①：$\\dfrac{3}{2}-\\left(\\dfrac{1}{2}+1\\right)\\div3=\\dfrac{3}{2}-\\dfrac{1}{2}=1$，成立。",
  pitfalls: ["去分母时右边的 $1$ 忘了乘 $6$，写成 $3x-2(y+1)=1$。", "去括号时写成 $3x-2y+2=6$，括号前是 $-2$，括号里的 $1$ 也要乘 $-2$。"],
  summary: "先去分母、去括号，把方程整理整齐，再看哪个未知数的系数容易消掉。" },

"18": { answer: "（1）$a=10$，$b=-10$，$c=4$；（2）$2\\sqrt{6}$",
  keys: [
    { q: "2a + 5 的算术平方根是 5", m: "反过来，$2a+5$ 等于 $5$ 的平方。", at: [[1, "$\\therefore2a+5=5^2$"]] },
    { q: "4a + b - 3 的立方根是 3", m: "反过来，$4a+b-3$ 等于 $3$ 的立方。", at: [[2, "$\\therefore4a+b-3=3^3$"]] },
    { q: "c 是 √19 的整数部分", m: "看 $\\sqrt{19}$ 在哪两个相邻整数之间，较小的那个整数就是 $c$。", at: [[3, "$\\therefore c=4$"]] },
    { goal: true, q: "a - b + c 的算术平方根", m: "算术平方根只取一个非负的值，结果要化简。" }],
  knowledge: [
    { name: "算术平方根与立方根", content: "如果 $\\sqrt{m}=n$，那么 $m=n^2$（$n\\geqslant0$）；如果 $\\sqrt[3]{m}=n$，那么 $m=n^3$。已知方根求原来的数时用。" },
    { name: "无理数的整数部分", content: "找两个相邻的完全平方数，把被开方数夹在中间，较小的完全平方数的算术平方根就是整数部分。" }],
  idea: "按 $a$、$b$、$c$ 的顺序一个一个求，再代入 $a-b+c$ 求算术平方根。",
  steps: [
    { title: "第 (1) 问：求 a", work: ["$\\because2a+5$ 的算术平方根是 $5$，", "$\\therefore2a+5=5^2$，即 $2a+5=25$（算术平方根的定义）。", "移项、合并，得 $2a=20$。", "系数化为 $1$，得 $a=10$。"], why: "第一个条件里只有 $a$，从它入手。" },
    { title: "第 (1) 问：求 b", work: ["$\\because4a+b-3$ 的立方根是 $3$，", "$\\therefore4a+b-3=3^3$，即 $4a+b-3=27$（立方根的定义）。", "把 $a=10$ 代入，得 $40+b-3=27$。", "移项，得 $b=27-40+3$。", "$\\therefore b=-10$。"], why: "$a$ 已经求出来，这个条件里就只剩 $b$ 了。" },
    { title: "第 (1) 问：求 c", work: ["$\\because16<19<25$，", "$\\therefore\\sqrt{16}<\\sqrt{19}<\\sqrt{25}$，即 $4<\\sqrt{19}<5$（被开方数越大，算术平方根越大）。", "$\\therefore c=4$。"], why: "$\\sqrt{19}$ 开不尽，用两边最近的完全平方数 $16$ 和 $25$ 来夹。" },
    { title: "第 (2) 问：求算术平方根", work: ["$a-b+c=10-(-10)+4=24$。", "$\\sqrt{24}=\\sqrt{4\\times6}=2\\sqrt{6}$。", "$\\therefore a-b+c$ 的算术平方根是 $2\\sqrt{6}$。"], why: "$b$ 是负数，减去负数等于加上它的相反数，代入时要加括号。" }],
  crux: 1, end: [4, "$2\\sqrt{6}$"],
  pitfalls: ["把立方根当成平方根，写成 $4a+b-3=3^2$。", "代入 $b=-10$ 时不加括号，算成 $10-10+4=4$。"],
  summary: "已知平方根就平方，已知立方根就立方；求整数部分就用完全平方数去夹。" },

"19": { answer: "（1）$\\triangle A_1B_1C_1$ 见图解，$C_1(-1,-2)$；（2）$3\\sqrt{2}$；（3）$(2,0)$ 或 $(-2,0)$",
  keys: [
    { q: "关于 x 轴的对称图形", m: "关于 $x$ 轴对称的两个点，横坐标不变，纵坐标变成相反数。", at: [[1, "横坐标不变，纵坐标互为相反数"]] },
    { q: "A(-3, 4)，B(-4, 1)，C(-1, 2)", m: "三个顶点的坐标都知道，对称点的坐标可以直接写出来。", at: [[1, "$\\therefore A_1(-3,-4)$"], [2, "$B(-4,1)$"], [3, "$A(-3,4)$"]] },
    { q: "点 F 在 x 轴上", m: "$OF$ 在 $x$ 轴上，以 $OF$ 为底，高就是点 $A$ 到 $x$ 轴的距离。点 $F$ 可以在原点左边，也可以在原点右边。", at: [[3, "以 $OF$ 为底"], [3, "原点左边或右边"]] },
    { q: "S△AOF = 4", m: "由面积和高求出底 $OF$。", at: [[3, "$\\therefore\\dfrac{1}{2}\\times OF\\times4=4$"]] },
    { goal: true, q: "写出点 F 的坐标", src: "第 (3) 问", m: "有两个答案，都要写。" }],
  knowledge: [
    { name: "关于坐标轴对称的点", content: "关于 $x$ 轴对称：横坐标不变，纵坐标互为相反数。关于 $y$ 轴对称：纵坐标不变，横坐标互为相反数。" },
    { name: "勾股定理求两点间距离", content: "以两点的连线为斜边，沿网格线作直角三角形，两条直角边的长分别是横坐标的差和纵坐标的差的绝对值。" }],
  idea: "先写出三个对称点的坐标再画图。求 $BC_1$ 时沿网格线补一个直角三角形。求点 $F$ 时以 $OF$ 为底列面积式，最后分左右两种情况。",
  steps: [
    { title: "第 (1) 问：求对称点，画图", work: ["关于 $x$ 轴对称的点，横坐标不变，纵坐标互为相反数，", "$\\therefore A_1(-3,-4)$，$B_1(-4,-1)$，$C_1(-1,-2)$。", "在图中描出 $A_1$、$B_1$、$C_1$，依次连接，得到 $\\triangle A_1B_1C_1$（图中红色虚线三角形）。"], why: "画对称图形，只要先找到三个顶点的对称点。" },
    { title: "第 (2) 问：求 BC₁", work: ["过点 $B(-4,1)$ 作水平线，过点 $C_1(-1,-2)$ 作竖直线，相交于点 $G$（图中绿色虚线）。", "点 $G$ 的横坐标和 $C_1$ 相同，纵坐标和 $B$ 相同，$\\therefore G(-1,1)$。", "$BG=-1-(-4)=3$，$GC_1=1-(-2)=3$，$\\angle G=90^\\circ$。", "$\\therefore BC_1=\\sqrt{3^2+3^2}=\\sqrt{18}=3\\sqrt{2}$（勾股定理）。"], why: "$BC_1$ 是斜线段，格子数不出来，沿网格线补成直角三角形就能算。" },
    { title: "第 (3) 问：求点 F", work: ["以 $OF$ 为底，高是点 $A(-3,4)$ 到 $x$ 轴的距离 $4$。", "$\\therefore\\dfrac{1}{2}\\times OF\\times4=4$（三角形的面积公式）。", "化简左边，得 $2\\times OF=4$。", "两边同除以 $2$，得 $OF=2$。", "点 $F$ 可以在原点左边或右边，", "$\\therefore$ 点 $F$ 的坐标是 $(2,0)$ 或 $(-2,0)$。"], why: "$O$、$F$ 都在 $x$ 轴上，把 $OF$ 当底，高马上就能从点 $A$ 的纵坐标看出来。" }],
  crux: 3, end: [3, "$(2,0)$ 或 $(-2,0)$"],
  pitfalls: ["第 (3) 问只写 $(2,0)$，漏掉原点左边的 $(-2,0)$。", "第 (1) 问把横坐标变成相反数，画成了关于 $y$ 轴的对称图形。"],
  summary: "坐标系里：对称看哪个坐标变号，斜线段补直角三角形，轴上找点想左右两种情况。",
  figures: [
    { svg: "<svg viewBox=\"0 0 380 400\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"80\" y1=\"390\" x2=\"80\" y2=\"10\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"118\" y1=\"390\" x2=\"118\" y2=\"10\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"156\" y1=\"390\" x2=\"156\" y2=\"10\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"194\" y1=\"390\" x2=\"194\" y2=\"10\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"232\" y1=\"390\" x2=\"232\" y2=\"10\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"270\" y1=\"390\" x2=\"270\" y2=\"10\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"308\" y1=\"390\" x2=\"308\" y2=\"10\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"346\" y1=\"390\" x2=\"346\" y2=\"10\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"80\" y1=\"390\" x2=\"346\" y2=\"390\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"80\" y1=\"352\" x2=\"346\" y2=\"352\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"80\" y1=\"314\" x2=\"346\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"80\" y1=\"276\" x2=\"346\" y2=\"276\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"80\" y1=\"238\" x2=\"346\" y2=\"238\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"80\" y1=\"200\" x2=\"346\" y2=\"200\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"80\" y1=\"162\" x2=\"346\" y2=\"162\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"80\" y1=\"124\" x2=\"346\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"80\" y1=\"86\" x2=\"346\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"80\" y1=\"48\" x2=\"346\" y2=\"48\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"80\" y1=\"10\" x2=\"346\" y2=\"10\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"57.2\" y1=\"200\" x2=\"361.2\" y2=\"200\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"270\" y1=\"391.9\" x2=\"270\" y2=\"8.1\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M366.2 200 l-9 -3.5 v7 z\" fill=\"#1f2937\"/><path d=\"M270 3.1 l-3.5 9 h7 z\" fill=\"#1f2937\"/><text x=\"361.2\" y=\"217\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">x</text><text x=\"283\" y=\"14.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">y</text><text x=\"261\" y=\"216\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">O</text><polygon points=\"156,352 118,238 232,276\" fill=\"#e11d48\" fill-opacity=\"0.13\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polygon points=\"156,48 118,162 232,124\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"118,162 232,162 232,276\" fill=\"#2563eb\" fill-opacity=\"0.1\" stroke=\"none\"/><line x1=\"118\" y1=\"162\" x2=\"232\" y2=\"276\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"118\" y1=\"162\" x2=\"232\" y2=\"162\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"3 3\"/><line x1=\"232\" y1=\"162\" x2=\"232\" y2=\"276\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"3 3\"/><polyline points=\"224,162 224,170 232,170\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.3\"/><circle cx=\"156\" cy=\"48\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"118\" cy=\"162\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"232\" cy=\"124\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"156\" cy=\"352\" r=\"2.6\" fill=\"#e11d48\"/><circle cx=\"118\" cy=\"238\" r=\"2.6\" fill=\"#e11d48\"/><circle cx=\"232\" cy=\"276\" r=\"2.6\" fill=\"#e11d48\"/><circle cx=\"232\" cy=\"162\" r=\"2.6\" fill=\"#16a34a\"/><text x=\"146\" y=\"43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">A</text><text x=\"106\" y=\"166\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">B</text><text x=\"243\" y=\"120\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">C</text><text x=\"143\" y=\"366\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">A₁</text><text x=\"104\" y=\"242\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">B₁</text><text x=\"246\" y=\"288\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">C₁</text><text x=\"243\" y=\"159\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#16a34a\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">G</text><text x=\"186.4\" y=\"158\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#16a34a\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">3</text><text x=\"239\" y=\"226.8\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"start\" fill=\"#16a34a\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">3</text></svg>", caption: "第 (1)(2) 问：对称图形与 BC₁", legend: [{ color: "#e11d48", style: "dash", label: "$\\triangle A_1B_1C_1$" }, { color: "#2563eb", style: "dash", label: "$BC_1$" }, { color: "#16a34a", style: "dash", label: "沿网格线补的直角边 $BG$、$GC_1$" }] },
    { svg: "<svg viewBox=\"0 0 380 250\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"25\" y1=\"205\" x2=\"25\" y2=\"53\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"63\" y1=\"205\" x2=\"63\" y2=\"53\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"101\" y1=\"205\" x2=\"101\" y2=\"53\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"139\" y1=\"205\" x2=\"139\" y2=\"53\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"177\" y1=\"205\" x2=\"177\" y2=\"53\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"215\" y1=\"205\" x2=\"215\" y2=\"53\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"253\" y1=\"205\" x2=\"253\" y2=\"53\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"291\" y1=\"205\" x2=\"291\" y2=\"53\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"329\" y1=\"205\" x2=\"329\" y2=\"53\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"25\" y1=\"205\" x2=\"329\" y2=\"205\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"25\" y1=\"167\" x2=\"329\" y2=\"167\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"25\" y1=\"129\" x2=\"329\" y2=\"129\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"25\" y1=\"91\" x2=\"329\" y2=\"91\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"25\" y1=\"53\" x2=\"329\" y2=\"53\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"13.6\" y1=\"205\" x2=\"355.6\" y2=\"205\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"215\" y1=\"231.6\" x2=\"215\" y2=\"30.2\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M360.6 205 l-9 -3.5 v7 z\" fill=\"#1f2937\"/><path d=\"M215 25.2 l-3.5 9 h7 z\" fill=\"#1f2937\"/><text x=\"355.6\" y=\"222\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">x</text><text x=\"228\" y=\"36.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">y</text><text x=\"225\" y=\"222\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">O</text><polygon points=\"101,53 215,205 291,205\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"#2563eb\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polygon points=\"101,53 215,205 139,205\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><line x1=\"101\" y1=\"53\" x2=\"215\" y2=\"205\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"101\" y1=\"53\" x2=\"101\" y2=\"205\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"3 3\"/><polyline points=\"101,198 94,198 94,205\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.3\"/><circle cx=\"101\" cy=\"53\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"291\" cy=\"205\" r=\"2.6\" fill=\"#2563eb\"/><circle cx=\"139\" cy=\"205\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"90\" y=\"55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">A</text><text x=\"295\" y=\"223\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#2563eb\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">F₁(2,0)</text><text x=\"125\" y=\"223\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">F₂(-2,0)</text><text x=\"93\" y=\"134\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#16a34a\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">4</text></svg>", caption: "第 (3) 问：点 F 的两个位置", legend: [{ color: "#2563eb", style: "dash", label: "点 $F$ 在原点右边时的 $\\triangle AOF_1$" }, { color: "#e11d48", style: "dash", label: "点 $F$ 在原点左边时的 $\\triangle AOF_2$" }, { color: "#16a34a", style: "dash", label: "点 $A$ 到 $x$ 轴的距离，两个三角形的高都是它" }] }] },

"20": { answer: "（1）$\\because BC^2+CD^2=100=BD^2$，$\\therefore\\angle BCD=90^\\circ$；（2）$7200$ 元",
  keys: [
    { q: "BC = 8m，CD = 6m，BD = 10m", m: "$\\triangle BCD$ 的三边都知道，看两条短边的平方和是否等于长边的平方。", at: [[1, "$BC^2+CD^2=8^2+6^2=100$"], [3, "$\\therefore BE=\\dfrac{1}{2}BD=\\dfrac{1}{2}\\times10=5$"]] },
    { q: "AB = AD = 13m", m: "$\\triangle ABD$ 是等腰三角形，底边上的高也平分底边。", at: [[3, "$\\because AB=AD$"]] },
    { q: "阴影部分", m: "阴影是 $\\triangle ABD$ 挖去 $\\triangle BCD$ 剩下的部分，面积要相减。", at: [[4, "$=S_{\\triangle ABD}-S_{\\triangle BCD}=60-24=36$"]] },
    { q: "每种植 1m² 花卉需要花费 200 元", m: "总花费等于面积乘 $200$。", at: [[4, "$36\\times200=7200$"]] },
    { goal: true, q: "共需花费多少元", m: "先求阴影面积，再求钱数。" }],
  knowledge: [
    { name: "勾股定理的逆定理", content: "如果三角形的三边 $a$、$b$、$c$ 满足 $a^2+b^2=c^2$，那么边 $c$ 所对的角是直角。知道三边、要说明直角时用。" },
    { name: "等腰三角形三线合一", content: "等腰三角形顶角的平分线、底边上的中线、底边上的高互相重合。" }],
  idea: "第 (1) 问用三边的平方关系说明直角。第 (2) 问用大三角形 $ABD$ 的面积减去直角三角形 $BCD$ 的面积，再乘单价。",
  steps: [
    { title: "第 (1) 问：说明直角", work: ["$BC^2+CD^2=8^2+6^2=100$，", "$BD^2=10^2=100$，", "$\\therefore BC^2+CD^2=BD^2$。", "$\\therefore\\triangle BCD$ 是直角三角形，$\\angle BCD=90^\\circ$（勾股定理的逆定理）。"], why: "已知三条边要说明直角，就想到勾股定理的逆定理。$BD$ 最长，它所对的角是 $\\angle BCD$。" },
    { title: "第 (2) 问：求△BCD 的面积", work: ["$\\because\\angle BCD=90^\\circ$（第 (1) 问的结论），", "$\\therefore S_{\\triangle BCD}=\\dfrac{1}{2}\\cdot BC\\cdot CD=\\dfrac{1}{2}\\times8\\times6=24$（m²）。"], why: "有了直角，两条直角边就是底和高。" },
    { title: "第 (2) 问：求△ABD 的面积", work: ["过点 $A$ 作 $AE\\perp BD$，垂足为 $E$（图中红色虚线）。", "$\\because AB=AD$，$AE\\perp BD$，", "$\\therefore BE=\\dfrac{1}{2}BD=\\dfrac{1}{2}\\times10=5$（m）（等腰三角形三线合一）。", "在 $Rt\\triangle ABE$ 中，$AE=\\sqrt{AB^2-BE^2}=\\sqrt{13^2-5^2}=\\sqrt{144}=12$（m）（勾股定理）。", "$\\therefore S_{\\triangle ABD}=\\dfrac{1}{2}\\cdot BD\\cdot AE=\\dfrac{1}{2}\\times10\\times12=60$（m²）。"], why: "求 $\\triangle ABD$ 的面积缺一条高。看到 $AB=AD$，就作底边 $BD$ 上的高。" },
    { title: "第 (2) 问：求花费", work: ["阴影面积 $=S_{\\triangle ABD}-S_{\\triangle BCD}=60-24=36$（m²）。", "$36\\times200=7200$（元）。", "答：共需花费 $7200$ 元。"], why: "点 $C$ 在 $\\triangle ABD$ 的里面，所以是减，不是加。" }],
  crux: 3, end: [4, "$36\\times200=7200$"],
  pitfalls: ["把两个三角形的面积相加，算成 $84$ m²。看图，$\\triangle BCD$ 不是阴影，要减去。", "第 (1) 问先写“因为是直角三角形，所以 $8^2+6^2=10^2$”，把要说明的结论当成了条件。"],
  summary: "三边已知想逆定理；不规则图形的面积，用大图形减去空白部分。",
  figures: [{ svg: "<svg viewBox=\"0 0 360 360\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"180,44 65,320 212.2,209.6 295,320\" fill=\"#9ca3af\" fill-opacity=\"0.4\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"65\" y1=\"320\" x2=\"295\" y2=\"320\" stroke=\"#1f2937\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"180\" y1=\"44\" x2=\"180\" y2=\"320\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polyline points=\"180,312 188,312 188,320\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><polyline points=\"205.8,214.4 210.6,220.8 217,216\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"120.5\" y1=\"325\" x2=\"120.5\" y2=\"315\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"124.5\" y1=\"325\" x2=\"124.5\" y2=\"315\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"235.5\" y1=\"325\" x2=\"235.5\" y2=\"315\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"239.5\" y1=\"325\" x2=\"239.5\" y2=\"315\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><circle cx=\"180\" cy=\"44\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"65\" cy=\"320\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"212.2\" cy=\"209.6\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"295\" cy=\"320\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"180\" cy=\"320\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"180\" y=\"35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">A</text><text x=\"53\" y=\"326\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">B</text><text x=\"307\" y=\"326\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">D</text><text x=\"221.2\" y=\"201.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">C</text><text x=\"180\" y=\"340\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">E</text><text x=\"110.5\" y=\"182\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">13</text><text x=\"249.5\" y=\"182\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">13</text><text x=\"142\" y=\"282.2\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">8</text><text x=\"244.6\" y=\"272.8\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">6</text><text x=\"175\" y=\"140\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#e11d48\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">12</text><text x=\"117.9\" y=\"340\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#2563eb\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">5</text><text x=\"242.1\" y=\"340\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#2563eb\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">5</text></svg>", caption: "作 AE⊥BD，求△ABD 的高", legend: [{ color: "#e11d48", style: "dash", label: "作的高 $AE$" }, { color: "#2563eb", style: "mark", label: "$BE=ED=5$ m" }, { color: "#9ca3af", style: "fill", label: "要种花卉的阴影部分" }] }] },

"21": { answer: "（1）速度，续航里程；（2）图象见图解；（3）②③；（4）大约 $35<x<100$（$35$ 是从图象上估计的值）",
  keys: [
    { q: "续航里程与速度的关系", m: "速度是主动变化的量，续航里程跟着速度变化。", at: [[1, "续航里程随着速度的变化而变化"]] },
    { q: "速度（千米/小时）：10，20，30，40，60，80，100，120，140，160", m: "每个速度和下一行对应的续航里程配成一对，就是图象上的一个点。", at: [[2, "$(10,100)$"]] },
    { q: "60 千米/小时左右时", m: "在表里找续航里程最大的数，看它对应的速度。", at: [[3, "最大的是 $580$，对应的速度是 $60$"]] },
    { q: "保持在 500 千米以上", m: "在图象上找 $y=500$ 这条水平线，看曲线在它上方的一段。", at: [[4, "$y=500$"]] },
    { goal: true, q: "车速 x（千米/时）大致范围", m: "“大致”说明可以从图象上估计。" }],
  knowledge: [
    { name: "自变量与因变量", content: "一个量变化，另一个量随着它变化。主动变化的量是自变量，跟着变化的量是因变量。" },
    { name: "画函数图象", content: "三步：列表、描点、连线。用自变量的值作横坐标，因变量的值作纵坐标，按从左到右的顺序用平滑的曲线连接。" }],
  idea: "先分清谁跟着谁变，再描点连线。看图象的升降和最高点来判断说法，最后作 $y=500$ 的水平线读范围。",
  steps: [
    { title: "第 (1) 问：分清两个量", work: ["续航里程随着速度的变化而变化，", "$\\therefore$ 自变量是速度，因变量是续航里程。"], why: "科研团队先定好速度，再测续航里程，所以速度是主动变化的量。" },
    { title: "第 (2) 问：描点、连线", work: ["以速度为横坐标、续航里程为纵坐标，描出十个点：", "$(10,100)$，$(20,340)$，$(30,460)$，$(40,530)$，$(60,580)$，", "$(80,560)$，$(100,500)$，$(120,430)$，$(140,380)$，$(160,310)$。", "从左到右用平滑的曲线把这些点连起来（见图解中的黑色曲线）。"], why: "表里每一列的两个数就是一个点的坐标。" },
    { title: "第 (3) 问：逐条判断", work: ["①：$x$ 从 $10$ 增大到 $60$ 时，$y$ 从 $100$ 增大到 $580$，不是一直减小，①错误。", "②：表中续航里程最大的是 $580$，对应的速度是 $60$，②正确。", "③：速度从 $60$ 往两边变，越慢或越快，续航里程都变小，③正确。", "$\\therefore$ 正确的有②③。"], why: "图象先上升、后下降，最高点在 $x=60$ 附近，三条说法都看这个特点。" },
    { title: "第 (4) 问：读出范围", work: ["在图象上作水平线 $y=500$（图中红色虚线）。", "左边的交点在 $x=30$（$y=460$）和 $x=40$（$y=530$）之间，约为 $x=35$。", "右边的交点是表中的点 $(100,500)$，$x=100$。", "曲线在水平线上方的一段，$x$ 在 $35$ 和 $100$ 之间，", "$\\therefore$ 车速的大致范围是 $35<x<100$。"], why: "“$500$ 千米以上”就是 $y>500$，在图上就是曲线高于水平线的部分。$35$ 是从图上估计的，写成 $36$ 左右也可以。" }],
  crux: 4, end: [4, "$35<x<100$"],
  pitfalls: ["第 (4) 问只写 $x<100$，忘了车速太慢时续航里程也不到 $500$ 千米。", "用直尺把相邻的点连成折线。应当用平滑的曲线连接。"],
  summary: "看图象找范围：作一条水平线，找出交点，看曲线在上方还是下方。",
  figures: [{ svg: "<svg viewBox=\"0 0 460 330\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"42\" y1=\"290\" x2=\"42\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"65\" y1=\"290\" x2=\"65\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"88\" y1=\"290\" x2=\"88\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"111\" y1=\"290\" x2=\"111\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"134\" y1=\"290\" x2=\"134\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"157\" y1=\"290\" x2=\"157\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"180\" y1=\"290\" x2=\"180\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"203\" y1=\"290\" x2=\"203\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"226\" y1=\"290\" x2=\"226\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"249\" y1=\"290\" x2=\"249\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"272\" y1=\"290\" x2=\"272\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"295\" y1=\"290\" x2=\"295\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"318\" y1=\"290\" x2=\"318\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"341\" y1=\"290\" x2=\"341\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"364\" y1=\"290\" x2=\"364\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"387\" y1=\"290\" x2=\"387\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"410\" y1=\"290\" x2=\"410\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"433\" y1=\"290\" x2=\"433\" y2=\"20\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"42\" y1=\"254\" x2=\"437.6\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"42\" y1=\"218\" x2=\"437.6\" y2=\"218\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"42\" y1=\"182\" x2=\"437.6\" y2=\"182\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"42\" y1=\"146\" x2=\"437.6\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"42\" y1=\"110\" x2=\"437.6\" y2=\"110\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"42\" y1=\"74\" x2=\"437.6\" y2=\"74\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"42\" y1=\"38\" x2=\"437.6\" y2=\"38\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"42\" y1=\"290\" x2=\"444.5\" y2=\"290\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"42\" y1=\"290\" x2=\"42\" y2=\"20\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M449.5 290 l-9 -3.5 v7 z\" fill=\"#1f2937\"/><path d=\"M42 15 l-3.5 9 h7 z\" fill=\"#1f2937\"/><text x=\"444.5\" y=\"307\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">x</text><text x=\"55\" y=\"26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">y</text><text x=\"32\" y=\"304\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">O</text><text x=\"88\" y=\"304\" font-family=\"sans-serif\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">20</text><text x=\"134\" y=\"304\" font-family=\"sans-serif\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">40</text><text x=\"180\" y=\"304\" font-family=\"sans-serif\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">60</text><text x=\"226\" y=\"304\" font-family=\"sans-serif\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">80</text><text x=\"272\" y=\"304\" font-family=\"sans-serif\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">100</text><text x=\"318\" y=\"304\" font-family=\"sans-serif\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">120</text><text x=\"364\" y=\"304\" font-family=\"sans-serif\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">140</text><text x=\"410\" y=\"304\" font-family=\"sans-serif\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">160</text><text x=\"37\" y=\"258\" font-family=\"sans-serif\" font-size=\"11\" text-anchor=\"end\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">100</text><text x=\"37\" y=\"222\" font-family=\"sans-serif\" font-size=\"11\" text-anchor=\"end\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">200</text><text x=\"37\" y=\"186\" font-family=\"sans-serif\" font-size=\"11\" text-anchor=\"end\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">300</text><text x=\"37\" y=\"150\" font-family=\"sans-serif\" font-size=\"11\" text-anchor=\"end\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">400</text><text x=\"37\" y=\"114\" font-family=\"sans-serif\" font-size=\"11\" text-anchor=\"end\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">500</text><text x=\"37\" y=\"78\" font-family=\"sans-serif\" font-size=\"11\" text-anchor=\"end\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">600</text><text x=\"37\" y=\"42\" font-family=\"sans-serif\" font-size=\"11\" text-anchor=\"end\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">700</text><line x1=\"42\" y1=\"110\" x2=\"437.6\" y2=\"110\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"122.1\" y1=\"290\" x2=\"122.1\" y2=\"110\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"272\" y1=\"290\" x2=\"272\" y2=\"110\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polyline points=\"65,254 67.3,243.4 69.6,233 71.9,223.1 74.2,213.6 76.5,204.5 78.8,195.9 81.1,187.9 83.4,180.5 85.7,173.7 88,167.6 90.3,162 92.6,156.8 94.9,151.8 97.2,147.2 99.5,142.8 101.8,138.7 104.1,134.8 106.4,131.1 108.7,127.7 111,124.4 113.3,121.2 115.6,118.2 117.9,115.2 120.2,112.3 122.5,109.6 124.8,107 127.1,104.7 129.4,102.6 131.7,100.8 134,99.2 136.3,97.8 138.6,96.4 140.9,95.1 143.2,93.7 145.5,92.5 147.8,91.2 150.1,90 152.4,88.8 154.7,87.7 157,86.7 159.3,85.7 161.6,84.8 163.9,84 166.2,83.3 168.5,82.7 170.8,82.2 173.1,81.8 175.4,81.5 177.7,81.3 180,81.2 182.3,81.2 184.6,81.3 186.9,81.4 189.2,81.6 191.5,81.8 193.8,82.1 196.1,82.4 198.4,82.7 200.7,83.1 203,83.5 205.3,83.9 207.6,84.3 209.9,84.8 212.2,85.3 214.5,85.8 216.8,86.3 219.1,86.8 221.4,87.3 223.7,87.9 226,88.4 228.3,89 230.6,89.7 232.9,90.4 235.2,91.3 237.5,92.2 239.8,93.2 242.1,94.2 244.4,95.3 246.7,96.5 249,97.6 251.3,98.9 253.6,100.1 255.9,101.3 258.2,102.6 260.5,103.9 262.8,105.1 265.1,106.4 267.4,107.6 269.7,108.8 272,110 274.3,111.2 276.6,112.4 278.9,113.7 281.2,114.9 283.5,116.2 285.8,117.5 288.1,118.9 290.4,120.2 292.7,121.5 295,122.9 297.3,124.2 299.6,125.5 301.9,126.8 304.2,128.1 306.5,129.4 308.8,130.6 311.1,131.8 313.4,133 315.7,134.1 318,135.2 320.3,136.2 322.6,137.2 324.9,138.2 327.2,139.1 329.5,140 331.8,140.9 334.1,141.7 336.4,142.5 338.7,143.4 341,144.2 343.3,145 345.6,145.9 347.9,146.7 350.2,147.5 352.5,148.4 354.8,149.3 357.1,150.2 359.4,151.2 361.7,152.2 364,153.2 366.3,154.3 368.6,155.3 370.9,156.5 373.2,157.6 375.5,158.7 377.8,159.9 380.1,161.1 382.4,162.3 384.7,163.6 387,164.8 389.3,166.1 391.6,167.4 393.9,168.7 396.2,170 398.5,171.4 400.8,172.8 403.1,174.1 405.4,175.6 407.7,177 410,178.4\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/><circle cx=\"65\" cy=\"254\" r=\"3.2\" fill=\"#1f2937\"/><circle cx=\"88\" cy=\"167.6\" r=\"3.2\" fill=\"#1f2937\"/><circle cx=\"111\" cy=\"124.4\" r=\"3.2\" fill=\"#1f2937\"/><circle cx=\"134\" cy=\"99.2\" r=\"3.2\" fill=\"#1f2937\"/><circle cx=\"180\" cy=\"81.2\" r=\"3.2\" fill=\"#1f2937\"/><circle cx=\"226\" cy=\"88.4\" r=\"3.2\" fill=\"#1f2937\"/><circle cx=\"272\" cy=\"110\" r=\"3.2\" fill=\"#1f2937\"/><circle cx=\"318\" cy=\"135.2\" r=\"3.2\" fill=\"#1f2937\"/><circle cx=\"364\" cy=\"153.2\" r=\"3.2\" fill=\"#1f2937\"/><circle cx=\"410\" cy=\"178.4\" r=\"3.2\" fill=\"#1f2937\"/><text x=\"120.1\" y=\"318\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#2563eb\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">35</text><text x=\"272\" y=\"318\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#2563eb\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">100</text><text x=\"387\" y=\"104\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">y = 500</text></svg>", caption: "续航里程 y 与速度 x 的关系图象", legend: [{ color: "#1f2937", style: "solid", label: "描点后连成的平滑曲线" }, { color: "#e11d48", style: "dash", label: "水平线 $y=500$" }, { color: "#2563eb", style: "dash", label: "曲线与水平线交点的横坐标，约 $35$ 和 $100$" }] }] },

"22": { answer: "（1）$240$；（2）$2$，$160$；（3）甲出发 $0.5$ 小时或 $4.5$ 小时后",
  keys: [
    { q: "S乙 从 240 开始，3 小时降到 0；S甲 从 0 开始，6 小时升到 240", src: "题图", m: "$S$ 是离 $A$ 地的距离。乙从 $B$ 地出发，开始时的 $240$ 就是全程；还能求出两人的速度。", at: [[1, "$t=0$ 时，乙离 $A$ 地 $240$ km"], [2, "$240\\div6=40$"], [2, "$240\\div3=80$"]] },
    { q: "同时出发，匀速行驶", m: "两人相向而行，路程和等于速度和乘时间。", at: [[3, "$(40+80)t=240$"], [4, "$240-(40+80)t=180$"]] },
    { q: "各自到达终点后停止", m: "乙 $3$ 小时到 $A$ 地后就停在 $A$ 地，以后只有甲在走。", at: [[5, "乙 $3$ 小时到达 $A$ 地后停止"]] },
    { q: "此时距 B 地的距离", m: "图上的 $S$ 是离 $A$ 地的距离，这里问的是离 $B$ 地，要用全程去减。", at: [[3, "$240-80=160$"]] },
    { goal: true, q: "甲、乙两人相距 180km", m: "相遇前和相遇后都可能相距 $180$ km，要分情况。" }],
  knowledge: [
    { name: "相遇问题", content: "两人相向而行，相遇时两人走的路程和等于全程，即速度和 $\\times$ 时间 $=$ 全程。" },
    { name: "分类讨论", content: "两人的距离先变小，相遇后再变大，同一个距离可能出现两次。要按“相遇前、相遇后都在走、一人停下”分段考虑。" }],
  idea: "先从图上读出全程，求出两人的速度，再求相遇时间。第 (3) 问按相遇前、相遇后到乙停下、乙停下以后三段来列方程。",
  steps: [
    { title: "第 (1) 问：读出全程", work: ["$t=0$ 时，乙离 $A$ 地 $240$ km，这时乙在 $B$ 地，", "$\\therefore A$、$B$ 两地之间的路程为 $240$ km。"], why: "乙从 $B$ 地出发，出发时离 $A$ 地多远，两地就相距多远。" },
    { title: "求两人的速度", work: ["甲 $6$ 小时走完 $240$ km，速度是 $240\\div6=40$（km/h）。", "乙 $3$ 小时走完 $240$ km，速度是 $240\\div3=80$（km/h）。"], why: "后面两问都要用到速度，图上正好有两人走完全程的时间。" },
    { title: "第 (2) 问：求相遇", work: ["设经过 $t$ 小时两人相遇，则 $(40+80)t=240$。", "合并，得 $120t=240$。", "系数化为 $1$，得 $t=2$。", "这时甲离 $A$ 地 $40\\times2=80$（km），", "$\\therefore$ 相遇的地方离 $B$ 地 $240-80=160$（km）。"], why: "两人相向而行，相遇时合起来走完一个全程。" },
    { title: "第 (3) 问：相遇前相距 180 km", work: ["设甲出发 $t$ 小时后两人相距 $180$ km。", "相遇前，$240-(40+80)t=180$，即 $240-120t=180$。", "移项，得 $120t=240-180$。", "合并，得 $120t=60$。", "系数化为 $1$，得 $t=0.5$，$0.5<2$，符合相遇前的条件。"], why: "相遇前，两人的距离等于全程减去两人一共走的路程。" },
    { title: "第 (3) 问：相遇后相距 180 km", work: ["乙 $3$ 小时到达 $A$ 地后停止，这时甲离 $A$ 地 $40\\times3=120$（km），两人相距 $120$ km。", "从相遇到乙停下，两人的距离从 $0$ 逐渐增大到 $120$ km，$120<180$，所以这段时间里两人没有相距 $180$ km。", "$3$ 小时以后，乙在 $A$ 地不动，两人的距离就是甲离 $A$ 地的距离 $40t$，", "$\\therefore40t=180$。", "系数化为 $1$，得 $t=4.5$，$3<4.5<6$，符合条件。", "答：甲出发 $0.5$ 小时或 $4.5$ 小时后，两人相距 $180$ km。"], why: "乙停下以后速度变成 $0$，不能再用速度和，所以要先看乙停下时两人相距多远。" }],
  crux: 5, end: [5, "$t=4.5$"],
  pitfalls: ["相遇后一直用速度和，列成 $120t-240=180$，得 $t=3.5$。这时已经超过 $3$ 小时，乙早就停了。", "第 (2) 问写成 $80$ km。$80$ km 是离 $A$ 地的距离。"],
  summary: "两人相距多少的问题，按相遇前、相遇后、有人停下分段，每段的结果都要检查是否在这一段时间里。",
  figures: [{ svg: "<svg viewBox=\"0 0 420 290\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50\" y1=\"240\" x2=\"393.2\" y2=\"240\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"50\" y1=\"240\" x2=\"50\" y2=\"28\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398.2 240 l-9 -3.5 v7 z\" fill=\"#1f2937\"/><path d=\"M50 23 l-3.5 9 h7 z\" fill=\"#1f2937\"/><text x=\"393.2\" y=\"257\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">t/h</text><text x=\"74\" y=\"34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">S/km</text><text x=\"40\" y=\"254\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">O</text><line x1=\"50\" y1=\"48\" x2=\"362\" y2=\"48\" stroke=\"#6b7280\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"362\" y1=\"240\" x2=\"362\" y2=\"48\" stroke=\"#6b7280\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"50\" y1=\"240\" x2=\"362\" y2=\"48\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"50\" y1=\"48\" x2=\"206\" y2=\"240\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"206\" y1=\"240\" x2=\"362\" y2=\"240\" stroke=\"#1f2937\" stroke-width=\"3\"/><line x1=\"76\" y1=\"224\" x2=\"76\" y2=\"80\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"284\" y1=\"240\" x2=\"284\" y2=\"96\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><circle cx=\"76\" cy=\"224\" r=\"3\" fill=\"#e11d48\"/><circle cx=\"76\" cy=\"80\" r=\"3\" fill=\"#e11d48\"/><circle cx=\"284\" cy=\"240\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"284\" cy=\"96\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"154\" cy=\"176\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"206\" cy=\"240\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"362\" cy=\"48\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"45\" y=\"52\" font-family=\"sans-serif\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">240</text><text x=\"206\" y=\"257\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">3</text><text x=\"362\" y=\"257\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">6</text><text x=\"78\" y=\"257\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">0.5</text><text x=\"284\" y=\"257\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#2563eb\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">4.5</text><text x=\"154\" y=\"167\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">M</text><text x=\"214\" y=\"232\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">N</text><text x=\"374\" y=\"46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">P</text><text x=\"81\" y=\"160\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"start\" fill=\"#e11d48\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">180</text><text x=\"290\" y=\"172\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"start\" fill=\"#2563eb\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">180</text><text x=\"123.8\" y=\"117.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\"><tspan>S</tspan><tspan font-size=\"11\" dy=\"3\">乙</tspan></text><text x=\"300.4\" y=\"67.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\"><tspan>S</tspan><tspan font-size=\"11\" dy=\"3\">甲</tspan></text></svg>", caption: "两人相距 180 km 的两个时刻", legend: [{ color: "#e11d48", style: "dash", label: "相遇前，$t=0.5$：乙离 $A$ 地 $200$ km，甲离 $A$ 地 $20$ km，相距 $200-20=180$（km）" }, { color: "#2563eb", style: "dash", label: "乙停下以后，$t=4.5$，甲离 $A$ 地 $180$ km" }, { color: "#1f2937", style: "solid", label: "$3$ 小时以后横轴上的粗线：乙停在 $A$ 地" }] }] },

"23": { answer: "（1）$\\sqrt{10}-3$，$\\dfrac{3+\\sqrt{5}}{2}$；（2）$31$；（3）$\\dfrac{\\sqrt{2027}-1}{2}$",
  keys: [
    { q: "分子、分母同时乘“√3 - √2”", m: "这是示范的方法：分母是和，就乘差；分母是差，就乘和，用平方差公式去掉分母里的根号。", at: [[1, "分子、分母同乘 $\\sqrt{10}-3$"], [2, "分子、分母同乘 $3-2\\sqrt{2}$"], [4, "分子、分母同乘 $\\sqrt{3}-1$"]] },
    { q: "x = 1/(3 + 2√2)，y = 1/(3 - 2√2)", m: "先把 $x$、$y$ 化简，再代入，不要直接带着分母算。", at: [[2, "$\\therefore x=3-2\\sqrt{2}$"], [2, "$\\therefore y=3+2\\sqrt{2}$"]] },
    { q: "1/(√3 + 1) + 1/(√5 + √3)", m: "把 $1$ 看成 $\\sqrt{1}$，每个分母里两个被开方数都相差 $2$，化简后分母都是 $2$，前后能抵消。", at: [[4, "$\\dfrac{1}{\\sqrt{5}+\\sqrt{3}}=\\dfrac{\\sqrt{5}-\\sqrt{3}}{2}$"]] },
    { goal: true, q: "根据以上规律计算", m: "把每一项都化成两个数的差，再看哪些能抵消。" }],
  knowledge: [
    { name: "分母有理化", content: "分子、分母同乘一个式子，使分母里没有根号。分母是 $\\sqrt{a}+\\sqrt{b}$，就同乘 $\\sqrt{a}-\\sqrt{b}$，分母变成 $a-b$（$a\\neq b$）。" },
    { name: "平方差公式", content: "$(a+b)(a-b)=a^2-b^2$。两个根式的和与差相乘，结果没有根号。" }],
  idea: "三问都用同一个方法，把分母里的根号去掉。第 (2) 问先化简再代入，第 (3) 问化简后前后抵消。",
  steps: [
    { title: "第 (1) 问：去掉分母里的根号", work: ["$\\dfrac{1}{\\sqrt{10}+3}$ 的分子、分母同乘 $\\sqrt{10}-3$：", "$\\dfrac{\\sqrt{10}-3}{(\\sqrt{10}+3)(\\sqrt{10}-3)}=\\dfrac{\\sqrt{10}-3}{10-9}=\\sqrt{10}-3$（平方差公式）。", "$\\dfrac{2}{3-\\sqrt{5}}$ 的分子、分母同乘 $3+\\sqrt{5}$：", "$\\dfrac{2(3+\\sqrt{5})}{(3-\\sqrt{5})(3+\\sqrt{5})}=\\dfrac{2(3+\\sqrt{5})}{9-5}=\\dfrac{2(3+\\sqrt{5})}{4}=\\dfrac{3+\\sqrt{5}}{2}$（平方差公式）。"], why: "照着题目的示范，分母是加号就乘减号的式子，分母是减号就乘加号的式子。" },
    { title: "第 (2) 问：化简 x 和 y", work: ["$\\dfrac{1}{3+2\\sqrt{2}}$ 的分子、分母同乘 $3-2\\sqrt{2}$，分母变成 $3^2-(2\\sqrt{2})^2=9-8=1$，", "$\\therefore x=3-2\\sqrt{2}$。", "$\\dfrac{1}{3-2\\sqrt{2}}$ 的分子、分母同乘 $3+2\\sqrt{2}$，分母变成 $3^2-(2\\sqrt{2})^2=9-8=1$，", "$\\therefore y=3+2\\sqrt{2}$。"], why: "$x$、$y$ 的分母里有根号，直接代入很难算，先化简。" },
    { title: "第 (2) 问：代入求值", work: ["$x-y=(3-2\\sqrt{2})-(3+2\\sqrt{2})=-4\\sqrt{2}$。", "$xy=(3-2\\sqrt{2})(3+2\\sqrt{2})=9-8=1$（平方差公式）。", "$(x-y)^2=(-4\\sqrt{2})^2=16\\times2=32$。", "$\\therefore(x-y)^2-xy=32-1=31$。"], why: "要求的式子里只有 $x-y$ 和 $xy$，先把这两个整体算出来。" },
    { title: "第 (3) 问：把每一项化成差", work: ["$\\dfrac{1}{\\sqrt{3}+1}$ 的分子、分母同乘 $\\sqrt{3}-1$，得 $\\dfrac{1}{\\sqrt{3}+1}=\\dfrac{\\sqrt{3}-1}{3-1}=\\dfrac{\\sqrt{3}-1}{2}$。", "同样的方法，$\\dfrac{1}{\\sqrt{5}+\\sqrt{3}}=\\dfrac{\\sqrt{5}-\\sqrt{3}}{2}$（分母是 $5-3=2$）。", "最后一项 $\\dfrac{1}{\\sqrt{2027}+\\sqrt{2025}}=\\dfrac{\\sqrt{2027}-\\sqrt{2025}}{2}$（分母是 $2027-2025=2$）。"], why: "先算前两项，看出规律：每一项的分母都变成 $2$，分子是两个根式的差。" },
    { title: "第 (3) 问：相加抵消", work: ["原式 $=\\dfrac{\\sqrt{3}-1}{2}+\\dfrac{\\sqrt{5}-\\sqrt{3}}{2}+\\dfrac{\\sqrt{7}-\\sqrt{5}}{2}+\\cdots+\\dfrac{\\sqrt{2027}-\\sqrt{2025}}{2}$", "$=\\dfrac{1}{2}(\\sqrt{3}-1+\\sqrt{5}-\\sqrt{3}+\\sqrt{7}-\\sqrt{5}+\\cdots+\\sqrt{2027}-\\sqrt{2025})$", "$=\\dfrac{\\sqrt{2027}-1}{2}$（中间的 $\\sqrt{3}$、$\\sqrt{5}$、……、$\\sqrt{2025}$ 都是一加一减，抵消了）。"], why: "前一项的 $\\sqrt{3}$ 和后一项的 $-\\sqrt{3}$ 抵消，依次下去，只剩最后的 $\\sqrt{2027}$ 和最前面的 $-1$。" }],
  crux: 4, end: [5, "$=\\dfrac{\\sqrt{2027}-1}{2}$"],
  pitfalls: ["第 (3) 问忘了每一项的分母是 $2$，写成 $\\sqrt{2027}-1$。题目示范里的分母是 $1$，这里不是。", "化简 $\\dfrac{2}{3-\\sqrt{5}}$ 时，分母算成 $3-5$。$3$ 也要平方，应是 $9-5$。"],
  summary: "分母是根式的和或差，就乘差或和去掉根号；一长串相加，先化简每一项再抵消。" },

"24": { answer: "（1）$12.5$ 小时；（2）点 $A$ 到 $BC$ 的距离是 $240$ km，$240<250$，所以点 $A$ 会受到影响；（3）$3.5$ 小时",
  keys: [
    { q: "AB ⊥ AC", m: "$\\triangle ABC$ 是直角三角形，$BC$ 是斜边，可以用勾股定理。", at: [[1, "$\\because AB\\perp AC$"], [2, "$\\dfrac{1}{2}\\cdot BC\\cdot AD=\\dfrac{1}{2}\\cdot AB\\cdot AC$"]] },
    { q: "B 到 A，C 的距离之和是 AC 间距离的 3 倍", m: "这句话就是 $AB+BC=3AC$，能用一个未知数表示两条边。", at: [[1, "$AB+BC=3AC=3\\times300=900$"]] },
    { q: "移动速度为 40km/h", m: "时间等于路程除以速度。", at: [[1, "$500\\div40=12.5$"], [4, "$140\\div40=3.5$"]] },
    { q: "250km 为半径的圆形区域都会受到台风影响", m: "台风中心到点 $A$ 的距离不超过 $250$ km 时，点 $A$ 受影响。", at: [[2, "$\\because240<250$"], [3, "$AE=AF=250$"]] },
    { goal: true, q: "受台风影响的时间有多长", m: "求台风中心在离点 $A$ 不超过 $250$ km 的那一段路上走了多久。" }],
  knowledge: [
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。边长之间有和的关系时，设未知数列方程。" },
    { name: "垂线段最短", content: "直线外一点到直线上各点的线段中，垂线段最短。判断会不会受影响，就看垂线段的长。" },
    { name: "等腰三角形三线合一", content: "等腰三角形底边上的高也是底边上的中线。" }],
  idea: "第 (1) 问设 $AB$ 的长，用勾股定理列方程求 $BC$。第 (2) 问求点 $A$ 到 $BC$ 的垂线段，和 $250$ km 比较。第 (3) 问找出 $BC$ 上离点 $A$ 正好 $250$ km 的两个点，求它们之间的路程。",
  steps: [
    { title: "第 (1) 问：求 BC 和时间", work: ["$AB+BC=3AC=3\\times300=900$（km）。", "设 $AB=x$ km，则 $BC=(900-x)$ km。", "$\\because AB\\perp AC$，$\\therefore AB^2+AC^2=BC^2$（勾股定理）。", "代入，得 $x^2+300^2=(900-x)^2$。", "去括号，得 $x^2+90000=810000-1800x+x^2$（完全平方公式）。", "移项、合并，得 $1800x=720000$。", "系数化为 $1$，得 $x=400$。", "$\\therefore AB=400$ km，$BC=900-400=500$（km）。", "所需时间是 $500\\div40=12.5$（小时）。"], why: "只知道一条边 $AC$ 和另外两条边的和，又有直角，就设一条边，用勾股定理列方程。" },
    { title: "第 (2) 问：求点 A 到 BC 的距离", work: ["过点 $A$ 作 $AD\\perp BC$，垂足为 $D$（图中红色虚线）。", "$\\dfrac{1}{2}\\cdot BC\\cdot AD=\\dfrac{1}{2}\\cdot AB\\cdot AC$（同一个三角形的面积用两种方法表示）。", "$\\therefore AD=\\dfrac{AB\\cdot AC}{BC}=\\dfrac{400\\times300}{500}=240$（km）。", "$\\because240<250$，", "$\\therefore$ 观测点 $A$ 会受到台风的影响。"], why: "台风中心沿 $BC$ 走，离点 $A$ 最近时就在垂足 $D$。最近的距离都小于 $250$ km，就一定受影响。" },
    { title: "第 (3) 问：求受影响的路程", work: ["在 $BC$ 上取点 $E$、$F$，使 $AE=AF=250$ km（图中蓝色虚线），点 $E$ 靠近 $C$，点 $F$ 靠近 $B$。", "$EF$ 上的点到点 $A$ 的距离都不超过 $250$ km，所以台风中心从 $E$ 走到 $F$ 时，点 $A$ 受影响。", "在 $Rt\\triangle ADE$ 中，$ED=\\sqrt{AE^2-AD^2}=\\sqrt{250^2-240^2}=\\sqrt{4900}=70$（km）（勾股定理）。", "$\\because AE=AF$，$AD\\perp EF$，$\\therefore EF=2ED=2\\times70=140$（km）（等腰三角形三线合一）。"], why: "点 $A$ 刚开始受影响时和影响刚要结束时，台风中心离点 $A$ 都是 $250$ km，所以找这两个点。" },
    { title: "第 (3) 问：求时间", work: ["$140\\div40=3.5$（小时）。", "答：观测点 $A$ 受台风影响的时间是 $3.5$ 小时。"], why: "台风中心在 $EF$ 上匀速移动，用路程除以速度。" }],
  crux: 3, end: [4, "$140\\div40=3.5$"],
  check: "$CD=\\sqrt{300^2-240^2}=180$（km），$BD=500-180=320$（km），都比 $70$ km 长，所以 $E$、$F$ 两点都在线段 $BC$ 上，$140$ km 这段路台风中心都走到了。",
  pitfalls: ["第 (3) 问只算 $70\\div40$，漏了垂足 $D$ 另一边的 $70$ km。", "展开 $(900-x)^2$ 时漏掉 $-1800x$。"],
  summary: "受影响问题三步走：作垂线段，判断会不会受影响；在路线上找出到观测点的距离正好等于半径的两个点，求这两个点之间的路程；用路程除以速度得时间。",
  figures: [{ svg: "<svg viewBox=\"0 0 400 340\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"263.9,136.6 153,244.8 112.2,168.2\" fill=\"#2563eb\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"263.9,136.6 39.4,31.3 185,305\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"153\" y1=\"244.8\" x2=\"112.2\" y2=\"168.2\" stroke=\"#16a34a\" stroke-width=\"4\"/><line x1=\"263.9\" y1=\"136.6\" x2=\"132.6\" y2=\"206.5\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"263.9\" y1=\"136.6\" x2=\"153\" y2=\"244.8\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"263.9\" y1=\"136.6\" x2=\"112.2\" y2=\"168.2\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polyline points=\"139.6,202.7 135.9,195.7 128.8,199.4\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><polyline points=\"256.7,133.2 253.3,140.4 260.5,143.8\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><circle cx=\"263.9\" cy=\"136.6\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"39.4\" cy=\"31.3\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"185\" cy=\"305\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"132.6\" cy=\"206.5\" r=\"2.6\" fill=\"#e11d48\"/><circle cx=\"153\" cy=\"244.8\" r=\"2.6\" fill=\"#16a34a\"/><circle cx=\"112.2\" cy=\"168.2\" r=\"2.6\" fill=\"#16a34a\"/><text x=\"277.9\" y=\"141.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">A</text><text x=\"27.4\" y=\"33.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">B</text><text x=\"189\" y=\"325\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">C</text><text x=\"119.6\" y=\"214.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">D</text><text x=\"141\" y=\"252.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#16a34a\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">E</text><text x=\"100.2\" y=\"176.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#16a34a\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">F</text><text x=\"169\" y=\"178.5\" font-family=\"sans-serif\" font-size=\"12\" text-anchor=\"middle\" fill=\"#e11d48\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">240</text><text x=\"206.9\" y=\"211.1\" font-family=\"sans-serif\" font-size=\"12\" text-anchor=\"middle\" fill=\"#2563eb\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">250</text><text x=\"192.1\" y=\"146.4\" font-family=\"sans-serif\" font-size=\"12\" text-anchor=\"middle\" fill=\"#2563eb\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">250</text><text x=\"234.5\" y=\"232.8\" font-family=\"sans-serif\" font-size=\"12\" text-anchor=\"start\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">300</text><text x=\"157.6\" y=\"76\" font-family=\"sans-serif\" font-size=\"12\" text-anchor=\"start\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">400</text></svg>", caption: "台风中心从 E 走到 F 时，点 A 受影响（单位：km）", legend: [{ color: "#e11d48", style: "dash", label: "点 $A$ 到 $BC$ 的垂线段 $AD$" }, { color: "#2563eb", style: "dash", label: "$AE=AF=250$ km" }, { color: "#16a34a", style: "solid", label: "受影响的路程 $EF$" }] }] },

"25": { answer: "（1）$y=-\\dfrac{1}{2}x+3$；（2）存在，点 $P$ 的坐标为 $(-3,3)$ 或 $(0,6)$；（3）$n=3$",
  keys: [
    { q: "直线 l₁：y = x + 6", m: "由它能求出点 $A$、$B$ 的坐标，也能求点 $C$ 和点 $P$ 的坐标。", at: [[1, "$\\therefore B(0,6)$"], [1, "$a+6=4$"], [2, "$P(p,p+6)$"]] },
    { q: "经过线段 OB 的中点 D", m: "点 $D$ 的坐标是 $(0,3)$，直线 $l_2$ 上就有了 $C$、$D$ 两个点。", at: [[1, "$\\therefore D(0,3)$"]] },
    { q: "P 是射线 AB 上的一动点", m: "点 $P$ 从 $A$ 出发向右上方走，横坐标不小于 $-6$，点 $P$ 不会在 $x$ 轴下方。", at: [[2, "$p\\geqslant-6$"]] },
    { q: "S△PFC = 2S△PEC", m: "两个三角形的底 $PF$、$PE$ 在同一条竖直线上，高相等，所以面积是 $2$ 倍，底也是 $2$ 倍。", at: [[3, "$\\therefore PF=2PE$"]] },
    { q: "同时向右平移 n 个单位", m: "$A'$、$C'$ 的横坐标都加 $n$，纵坐标不变。", at: [[5, "$A'(n-6,0)$，$C'(n-2,4)$"]] },
    { goal: true, q: "A'B + C'B 最小时", m: "直线 $y=6$ 是过点 $B$ 的水平线。把 $C'$ 对称到这条直线的上方，得到点 $C''$，$A'$、$B$、$C''$ 在一条直线上时，$A'B+C'B$ 最小。" }],
  knowledge: [
    { name: "待定系数法", content: "设直线为 $y=kx+b$，把直线上两个点的坐标代入，解方程组求出 $k$ 和 $b$。" },
    { name: "等高三角形", content: "两个三角形的高相等时，面积的比等于底的比。" },
    { name: "轴对称求最短路线", content: "求两条线段的和的最小值时，把一个端点对称到直线的另一侧，对称点与另一个端点连成的线段的长就是最小值。" }],
  idea: "第 (1) 问求出 $C$、$D$ 的坐标，用待定系数法。第 (2) 问把面积关系变成 $PF=2PE$，按点 $P$ 在 $E$ 的上方或下方分两种情况。第 (3) 问作 $C'$ 的对称点，让 $A'$、$B$ 和这个对称点在一条直线上。",
  steps: [
    { title: "第 (1) 问：求直线 l₂", work: ["在 $y=x+6$ 中，令 $x=0$，得 $y=6$，$\\therefore B(0,6)$。", "$\\because D$ 是 $OB$ 的中点，$\\therefore D(0,3)$。", "把 $C(a,4)$ 代入 $y=x+6$，得 $a+6=4$，$\\therefore a=-2$，$C(-2,4)$。", "把 $D(0,3)$ 代入 $y=kx+b$，得 $b=3$。", "把 $C(-2,4)$ 代入 $y=kx+3$，得 $-2k+3=4$。", "移项、合并，得 $-2k=1$。", "系数化为 $1$，得 $k=-\\dfrac{1}{2}$。", "$\\therefore$ 直线 $l_2$ 的函数表达式是 $y=-\\dfrac{1}{2}x+3$。"], why: "求直线的表达式需要两个点，$C$ 和 $D$ 都在 $l_2$ 上，先求它们的坐标。" },
    { title: "第 (2) 问：表示各点坐标", work: ["在 $y=x+6$ 中，令 $y=0$，得 $x=-6$，$\\therefore A(-6,0)$。", "设 $P(p,p+6)$。点 $P$ 在射线 $AB$ 上，$\\therefore p\\geqslant-6$。", "$\\because PE\\parallel y$ 轴，$\\therefore$ 点 $E$、$F$ 的横坐标也是 $p$。", "$\\therefore E\\left(p,-\\dfrac{1}{2}p+3\\right)$，$F(p,0)$。", "$\\therefore PF=p+6$（$p\\geqslant-6$，所以 $p+6\\geqslant0$）。"], why: "点 $P$ 在动，用一个字母 $p$ 表示它的横坐标，其他点的坐标就都能写出来。" },
    { title: "第 (2) 问：把面积关系变成线段关系", work: ["$\\triangle PFC$ 以 $PF$ 为底，$\\triangle PEC$ 以 $PE$ 为底，", "两个三角形的高都是点 $C$ 到直线 $EF$ 的距离。", "$\\because S_{\\triangle PFC}=2S_{\\triangle PEC}$，", "$\\therefore PF=2PE$（高相等，面积的比等于底的比）。"], why: "$P$、$E$、$F$ 在同一条竖直线上，两个三角形又有公共顶点 $C$，正好等高。" },
    { title: "第 (2) 问：分两种情况求点 P", work: ["情况一：点 $P$ 在点 $E$ 下方，即 $p<-2$（图中红色部分）。", "$PE=\\left(-\\dfrac{1}{2}p+3\\right)-(p+6)=-\\dfrac{3}{2}p-3$。", "由 $PF=2PE$，得 $p+6=2\\left(-\\dfrac{3}{2}p-3\\right)$，即 $p+6=-3p-6$。", "移项、合并，得 $4p=-12$，$\\therefore p=-3$，$-3<-2$，符合条件。", "$p+6=-3+6=3$，$\\therefore P(-3,3)$。", "情况二：点 $P$ 在点 $E$ 上方，即 $p>-2$（图中蓝色部分）。", "$PE=(p+6)-\\left(-\\dfrac{1}{2}p+3\\right)=\\dfrac{3}{2}p+3$。", "由 $PF=2PE$，得 $p+6=2\\left(\\dfrac{3}{2}p+3\\right)$，即 $p+6=3p+6$。", "移项、合并，得 $-2p=0$，$\\therefore p=0$，$0>-2$，符合条件。", "$p+6=0+6=6$，$\\therefore P(0,6)$。", "$\\therefore$ 存在，点 $P$ 的坐标为 $(-3,3)$ 或 $(0,6)$。"], why: "两条直线在点 $C(-2,4)$ 相交。在点 $C$ 左边 $l_2$ 高，在点 $C$ 右边 $l_1$ 高，$PE$ 是上面的纵坐标减下面的纵坐标，所以要分开算。$p=-2$ 时，点 $P$、$E$、$C$ 重合，没有 $\\triangle PEC$，不用考虑。" },
    { title: "第 (3) 问：用对称找最小值", work: ["$A(-6,0)$、$C(-2,4)$ 向右平移 $n$ 个单位，得 $A'(n-6,0)$，$C'(n-2,4)$。", "过点 $B$ 作直线 $y=6$（图中绿色虚线），点 $C'$ 关于直线 $y=6$ 的对称点是 $C''(n-2,8)$，连接 $BC''$（图中蓝色虚线）。", "$\\therefore C'B=C''B$（点 $B$ 在对称轴上，到两个对称点的距离相等）。", "$\\therefore A'B+C'B=A'B+C''B\\geqslant A'C''$（两点之间，线段最短）。", "$A'$ 与 $C''$ 横坐标总相差 $4$，纵坐标总相差 $8$，所以 $A'C''$ 的长不随 $n$ 变化。", "$\\therefore$ 当 $A'$、$B$、$C''$ 三点在一条直线上时，$A'B+C'B$ 最小。"], why: "$A'$ 和 $C'$ 都在直线 $y=6$ 的下方，点 $B$ 不可能落在线段 $A'C'$ 上。把 $C'$ 对称到直线 $y=6$ 的上方，点 $B$ 就能落在线段 $A'C''$ 上，可以用“两点之间，线段最短”。" },
    { title: "第 (3) 问：求 n", work: ["设过 $A'$、$B$、$C''$ 的直线为 $y=mx+6$（过点 $B(0,6)$）。", "把 $A'(n-6,0)$ 代入，得 $m(n-6)+6=0$ ①。", "把 $C''(n-2,8)$ 代入，得 $m(n-2)+6=8$ ②。", "②$-$①，得 $m(n-2)-m(n-6)=8$。", "去括号，得 $mn-2m-mn+6m=8$。", "合并，得 $4m=8$，$\\therefore m=2$。", "把 $m=2$ 代入①，得 $2(n-6)+6=0$。", "去括号，得 $2n-12+6=0$。", "移项、合并，得 $2n=6$。", "$\\therefore n=3$。"], why: "三个点在一条直线上，就是三个点的坐标都满足这条直线的表达式。" }],
  crux: 3, end: [6, "$\\therefore n=3$"],
  check: "第 (2) 问：$P(-3,3)$ 时，$E(-3,4.5)$，$PE=4.5-3=1.5$，$PF=3$，正好 $2$ 倍。$P(0,6)$ 时，$E$ 就是点 $D(0,3)$，$PE=3$，$PF=6$，也正好 $2$ 倍。",
  pitfalls: ["第 (2) 问只算点 $P$ 在图 2 的位置，漏掉点 $P$ 在点 $C$ 右边的 $(0,6)$。", "第 (3) 问直接连接 $A'C'$，以为 $A'C'$ 的长就是最小值。点 $B$ 总在线段 $A'C'$ 的上方，$A'B+C'B$ 总比 $A'C'$ 长，取不到 $A'C'$ 的长。"],
  summary: "竖直线上的点用同一个横坐标表示；等高三角形比底；两条线段的和最小，用对称把它们拉直。",
  figures: [
    { svg: "<svg viewBox=\"0 0 420 330\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"19\" y1=\"275\" x2=\"408.2\" y2=\"275\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"215\" y1=\"303\" x2=\"215\" y2=\"42.6\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M413.2 275 l-9 -3.5 v7 z\" fill=\"#1f2937\"/><path d=\"M215 37.6 l-3.5 9 h7 z\" fill=\"#1f2937\"/><text x=\"408.2\" y=\"292\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">x</text><text x=\"228\" y=\"48.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">y</text><text x=\"224\" y=\"291\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">O</text><polygon points=\"131,191 131,275 159,163\" fill=\"#e11d48\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"215,107 215,275 159,163\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"19\" y1=\"303\" x2=\"271\" y2=\"51\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"19\" y1=\"93\" x2=\"394.2\" y2=\"280.6\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"131\" y1=\"90.2\" x2=\"131\" y2=\"297.4\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"159\" y1=\"163\" x2=\"131\" y2=\"275\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"159\" y1=\"163\" x2=\"215\" y2=\"275\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"215\" y1=\"275\" x2=\"215\" y2=\"107\" stroke=\"#2563eb\" stroke-width=\"2.4\"/><circle cx=\"47\" cy=\"275\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"159\" cy=\"163\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"215\" cy=\"191\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"215\" cy=\"107\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"131\" cy=\"191\" r=\"2.6\" fill=\"#e11d48\"/><circle cx=\"131\" cy=\"149\" r=\"2.6\" fill=\"#e11d48\"/><circle cx=\"131\" cy=\"275\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"43\" y=\"266\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">A</text><text x=\"163\" y=\"151\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">C</text><text x=\"227\" y=\"109\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"start\" fill=\"#2563eb\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">B(P₂)</text><text x=\"227\" y=\"188\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"start\" fill=\"#2563eb\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">D(E₂)</text><text x=\"233\" y=\"291\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"start\" fill=\"#2563eb\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">(F₂)</text><text x=\"118\" y=\"191\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">P₁</text><text x=\"144\" y=\"142\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">E₁</text><text x=\"119\" y=\"292\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">F₁</text><text x=\"283\" y=\"57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">l₁</text><text x=\"392.6\" y=\"267.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">l₂</text></svg>", caption: "第 (2) 问：点 P 的两个位置", legend: [{ color: "#e11d48", style: "dash", label: "情况一：点 $P_1(-3,3)$ 在 $E_1$ 下方，红色区域是 $\\triangle P_1F_1C$" }, { color: "#2563eb", style: "dash", label: "情况二：点 $P_2$ 与点 $B$ 重合，$E_2$ 与 $D$ 重合，$F_2$ 与 $O$ 重合，蓝色区域是 $\\triangle P_2F_2C$" }] },
    { svg: "<svg viewBox=\"0 0 380 350\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"32.2\" y1=\"305\" x2=\"354.2\" y2=\"305\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"245\" y1=\"330.2\" x2=\"245\" y2=\"41.8\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M359.2 305 l-9 -3.5 v7 z\" fill=\"#1f2937\"/><path d=\"M245 36.8 l-3.5 9 h7 z\" fill=\"#1f2937\"/><text x=\"354.2\" y=\"322\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">x</text><text x=\"258\" y=\"47.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">y</text><text x=\"254\" y=\"321\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">O</text><line x1=\"49\" y1=\"333\" x2=\"317.8\" y2=\"64.2\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"37.8\" y1=\"137\" x2=\"345.8\" y2=\"137\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"273\" y1=\"193\" x2=\"273\" y2=\"81\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"245\" y1=\"137\" x2=\"273\" y2=\"81\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"161\" y1=\"305\" x2=\"245\" y2=\"137\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"245\" y1=\"137\" x2=\"273\" y2=\"193\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"189\" y1=\"193\" x2=\"273\" y2=\"193\" stroke=\"#6b7280\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><line x1=\"278\" y1=\"165\" x2=\"268\" y2=\"165\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"278\" y1=\"109\" x2=\"268\" y2=\"109\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><polyline points=\"273,130 280,130 280,137\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><circle cx=\"77\" cy=\"305\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"189\" cy=\"193\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"245\" cy=\"137\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"161\" cy=\"305\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"273\" cy=\"193\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"273\" cy=\"81\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"73\" y=\"296\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">A</text><text x=\"179\" y=\"186\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">C</text><text x=\"233\" y=\"130\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">B</text><text x=\"165\" y=\"323\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">A′</text><text x=\"287\" y=\"201\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">C′</text><text x=\"288\" y=\"83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#e11d48\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">C″</text><text x=\"77\" y=\"130\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#16a34a\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">y = 6</text><text x=\"330.8\" y=\"66.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\" stroke=\"#fff\" stroke-width=\"3\" paint-order=\"stroke\">l₁</text></svg>", caption: "第 (3) 问：n = 3 时，A′、B、C″ 在一条直线上", legend: [{ color: "#16a34a", style: "dash", label: "过点 $B$ 的直线 $y=6$，是对称轴" }, { color: "#e11d48", style: "dash", label: "$C'$ 与它的对称点 $C''$" }, { color: "#2563eb", style: "dash", label: "$BC''$，和 $A'B$ 在一条直线上" }, { color: "#6b7280", style: "dash", label: "点 $C$ 向右平移到 $C'$" }] }] }
} };
