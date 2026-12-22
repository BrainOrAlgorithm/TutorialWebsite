/* 2026年6月济南市市中区八年级（下）期末数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-8-math-b-shizhong-fin-2026"] = { q: {
"1": {
  answer: "D",
  knowledge: [
    { name: "中心对称图形", content: "把一个图形绕某一点旋转 $180^\\circ$，旋转后的图形能和原来的图形完全重合，这个图形就叫中心对称图形，这一点叫对称中心。" }
  ],
  keys: [
    { q: "中心对称图形", m: "要把整个图形旋转 $180^\\circ$ 来看，不是沿一条线对折来看。", at: [[1,"旋转 $180^\\circ$"]] }
  ],
  idea: "把每个图形旋转 $180^\\circ$，看转完以后和原来是不是一模一样。",
  steps: [
    { title: "把试卷倒过来看", work: ["把试卷倒过来，看到的就是图形旋转 $180^\\circ$ 以后的样子。","A、B、C 三个图形倒过来以后，原来最上面的那个角到了最下面，和原来不一样。","D 倒过来以后，和原来一模一样。"], why: "旋转 $180^\\circ$ 就是上下、左右同时颠倒，倒着看试卷最直接。" }
  ],
  options: [
    { key: "A", correct: false, reason: "两块三角板拼成一个三角形，底边在下面；旋转 $180^\\circ$ 后底边到了上面，不能重合。这个图形沿中间的公共边对折能重合，是轴对称图形，不是中心对称图形。" },
    { key: "B", correct: false, reason: "拼成的是一个较扁的等腰三角形，顶点在上面；旋转 $180^\\circ$ 后顶点在下面，不能重合。" },
    { key: "C", correct: false, reason: "拼成的四边形上面的角小、下面的角大；旋转 $180^\\circ$ 后小角到了下面，不能重合。" },
    { key: "D", correct: true, reason: "两块三角板一正一倒，拼成平行四边形。绕公共边的中点旋转 $180^\\circ$，左边的三角板正好转到右边三角板的位置。" }
  ],
  pitfalls: ["把“对折后重合”（轴对称）当成“中心对称”，会误选 A、B 或 C。"],
  summary: "判断中心对称图形，就把图倒过来看，和原来一样的才是。"
},
"2": {
  answer: "C",
  knowledge: [
    { name: "因式分解", content: "把一个多项式化成几个整式的乘积的形式，叫做因式分解。判断时看右边：最后一步必须是乘法，而且每个因式都是整式（分母里没有字母）。" }
  ],
  keys: [
    { q: "因式分解", m: "左边要是多项式，右边要是几个整式相乘。", at: [[1,"几个整式相乘"]] }
  ],
  idea: "只看每一项等号右边：是不是乘积，每个因式是不是整式。",
  steps: [
    { title: "检查 C 的右边", work: ["$x^2y-x=x(xy-1)$","右边是 $x$ 和 $xy-1$ 这两个整式相乘，符合“几个整式相乘”。"], why: "因式分解的结果必须是乘积，所以先看右边的最后一步运算。" }
  ],
  options: [
    { key: "A", correct: false, reason: "左边 $(x+4)(x-4)$ 是乘积，右边 $x^2-16$ 是相减的式子。这是把乘积乘开，叫整式乘法，方向反了。" },
    { key: "B", correct: false, reason: "右边 $x(x+2)+1$ 的最后一步是“$+1$”，是加法，不是乘积。" },
    { key: "C", correct: true, reason: "把右边乘回去：$x\\cdot xy-x\\cdot1=x^2y-x$，和左边相等，变形正确。" },
    { key: "D", correct: false, reason: "右边的 $\\dfrac{1}{x}$ 分母里有字母 $x$，$x+\\dfrac{1}{x}$ 不是整式。" }
  ],
  pitfalls: ["看到右边有括号就当成因式分解，会误选 B。B 的括号外面还加了 $1$，整个式子不是乘积。"],
  summary: "判断因式分解看两点：右边是乘积，每个因式都是整式。"
},
"3": {
  answer: "C",
  knowledge: [
    { name: "分式有意义的条件", content: "分母不能为 $0$。求字母的取值时，只要列出“分母 $\\neq0$”再解。" }
  ],
  keys: [
    { q: "有意义", m: "分母不能等于 $0$。", at: [[1,"$x-1\\neq0$"]] }
  ],
  idea: "分式的分母是 $x-1$，让 $x-1$ 不等于 $0$ 就行。",
  steps: [
    { title: "让分母不等于 $0$", work: ["$x-1\\neq0$（分母为 $0$ 时分式没有意义）","$x\\neq1$（两边都加上 $1$）"], why: "$0$ 不能作除数，所以只需要管分母，不用管分子 $3$。" }
  ],
  end: [1,"$x\\neq1$"],
  options: [
    { key: "A", correct: false, reason: "$x=1$ 时分母 $1-1=0$，分式恰好没有意义。" },
    { key: "B", correct: false, reason: "$x=-1$ 时分式有意义，但能取的数不只有 $-1$，像 $x=2$ 也可以。" },
    { key: "C", correct: true, reason: "除了 $1$ 以外的数代进去，分母都不是 $0$。" },
    { key: "D", correct: false, reason: "把 $x-1\\neq0$ 移项时符号弄错，就会得到 $x\\neq-1$。" }
  ],
  pitfalls: ["把“有意义”看成“分母等于 $0$”，会误选 A。"],
  summary: "分式有意义，就写“分母 $\\neq0$”，再解出字母。"
},
"4": {
  answer: "B",
  knowledge: [
    { name: "平行四边形的性质", content: "平行四边形的两组对边分别平行，对角相等。有平行线，就能找到相等或互补的角。" },
    { name: "平行线的性质", content: "两直线平行，同位角相等，同旁内角互补（两个角的和是 $180^\\circ$）。" }
  ],
  keys: [
    { q: "平行四边形 ABCD", m: "$AB\\parallel CD$，$AD\\parallel BC$，平行线能把 $\\angle1$ 和 $\\angle A$ 联系起来。", at: [[1,"$\\because AB\\parallel CD$"],[2,"$\\because AD\\parallel BC$"]] },
    { q: "∠1 = 55°", m: "$\\angle1$ 就是 $\\angle DCE$，$\\angle DCE$ 和 $\\angle B$ 是同位角，能求出 $\\angle B$。", at: [[1,"$\\therefore\\angle B=\\angle1=55^\\circ$"]] },
    { goal: true, q: "∠A 的度数", m: "$\\angle A$ 和 $\\angle B$ 是同旁内角，知道 $\\angle B$ 就能求出 $\\angle A$。" }
  ],
  idea: "先用 $\\angle1$ 求出 $\\angle B$，再用 $\\angle B$ 求出 $\\angle A$。",
  steps: [
    { title: "求 $\\angle B$", work: ["$\\because AB\\parallel CD$（平行四边形的对边平行）","$\\therefore\\angle B=\\angle1=55^\\circ$（两直线平行，同位角相等）"], why: "$\\angle1$ 和 $\\angle B$ 都有一条边在直线 $BE$ 上，另一条边 $CD$ 和 $BA$ 平行，正好是同位角。" },
    { title: "求 $\\angle A$", work: ["$\\because AD\\parallel BC$（平行四边形的对边平行）","$\\therefore\\angle A+\\angle B=180^\\circ$（两直线平行，同旁内角互补）","$\\therefore\\angle A=180^\\circ-55^\\circ=125^\\circ$"], why: "$\\angle A$ 和 $\\angle B$ 夹在平行线 $AD$、$BC$ 之间，在 $AB$ 的同一侧，所以加起来是 $180^\\circ$。" }
  ],
  crux: 1,
  end: [2,"$\\therefore\\angle A=180^\\circ-55^\\circ=125^\\circ$"],
  options: [
    { key: "A", correct: false, reason: "若 $\\angle A=135^\\circ$，则 $\\angle B=45^\\circ$，和 $\\angle1=55^\\circ$ 不相等。" },
    { key: "B", correct: true, reason: "$\\angle A=125^\\circ$ 时，$\\angle B=180^\\circ-125^\\circ=55^\\circ$，正好和 $\\angle1$ 相等。" },
    { key: "C", correct: false, reason: "若 $\\angle A=115^\\circ$，则 $\\angle B=65^\\circ$，和 $\\angle1=55^\\circ$ 不相等。把 $180-55$ 错算成 $115$ 就会选到这一项。" },
    { key: "D", correct: false, reason: "若 $\\angle A=105^\\circ$，则 $\\angle B=75^\\circ$，和 $\\angle1=55^\\circ$ 不相等。" }
  ],
  check: "换一条路：$\\angle BCD$ 和 $\\angle1$ 拼成平角，$\\angle BCD=180^\\circ-55^\\circ=125^\\circ$；$\\angle A$ 与 $\\angle BCD$ 是平行四边形的对角，也得 $\\angle A=125^\\circ$。",
  pitfalls: ["把 $\\angle A$ 当成和 $\\angle1$ 相等，得到 $55^\\circ$。和 $\\angle1$ 相等的是 $\\angle B$，不是 $\\angle A$。"],
  summary: "平行四边形里求角，用“对角相等、邻角互补”。"
},
"5": {
  answer: "D",
  knowledge: [
    { name: "方程的根", content: "能使方程左右两边相等的未知数的值，叫做方程的根。已知一个根，就把它代入方程，等式一定成立。" }
  ],
  keys: [
    { q: "一个根是 -1", m: "把 $x=-1$ 代入方程，左边等于 $0$，就得到只含 $m$ 的方程。", at: [[1,"$(-1)^2+m\\times(-1)+3=0$"]] },
    { goal: true, q: "m 的值", m: "解代入以后得到的那个方程，未知数是 $m$。" }
  ],
  idea: "把 $x=-1$ 代进去，解出 $m$。",
  steps: [
    { title: "代入 $x=-1$，解出 $m$", work: ["$(-1)^2+m\\times(-1)+3=0$（把 $x=-1$ 代入方程）","$1-m+3=0$（$(-1)^2=1$，$m\\times(-1)=-m$）","$4-m=0$（合并 $1+3$）","$m=4$（把 $-m$ 移到右边，得 $4=m$）"], why: "“$-1$ 是根”的意思就是 $x$ 取 $-1$ 时等式成立，所以可以直接代入。" }
  ],
  end: [1,"$m=4$"],
  options: [
    { key: "A", correct: false, reason: "$m=1$ 时，把 $x=-1$ 代入左边得 $1-1+3=3$，不等于 $0$。" },
    { key: "B", correct: false, reason: "$m=2$ 时，左边得 $1-2+3=2$，不等于 $0$。" },
    { key: "C", correct: false, reason: "$m=3$ 时，左边得 $1-3+3=1$，不等于 $0$。把 $(-1)^2$ 得到的 $1$ 漏掉，写成 $-m+3=0$，就会选到这一项。" },
    { key: "D", correct: true, reason: "$m=4$ 时，左边得 $1-4+3=0$，等式成立。" }
  ],
  pitfalls: ["把 $(-1)^2$ 算成 $-1$，会得到 $-1-m+3=0$，$m=2$，误选 B。代入负数时一定要加括号。"],
  summary: "已知方程的一个根，就把根代进方程。"
},
"6": {
  answer: "A",
  knowledge: [
    { name: "提公因式法", content: "各项都有的因式可以提到括号外面：$a^2b+ab^2=ab(a+b)$。已知 $a+b$ 和 $ab$ 的值，求这类式子时用。" },
    { name: "长方形的周长和面积", content: "长为 $a$、宽为 $b$ 的长方形，周长是 $2(a+b)$，面积是 $ab$。" }
  ],
  keys: [
    { q: "周长为 16", m: "周长是 $2(a+b)$，能求出 $a+b$。", at: [[1,"$2(a+b)=16$"]] },
    { q: "面积为 12", m: "面积就是 $ab$。", at: [[1,"$ab=12$"]] },
    { goal: true, q: "a²b + ab² 的值", m: "先分解成 $ab(a+b)$，就能用上面两个数。" }
  ],
  idea: "先求 $a+b$ 和 $ab$，再把 $a^2b+ab^2$ 分解因式，整体代入，不用求出 $a$、$b$ 各是多少。",
  steps: [
    { title: "写出 $a+b$ 和 $ab$ 的值", work: ["$2(a+b)=16$（长方形的周长公式）","$a+b=8$（两边都除以 $2$）","$ab=12$（长方形的面积公式）"], why: "要求的式子里有 $a$ 和 $b$，周长和面积正好给出 $a+b$ 与 $ab$。" },
    { title: "分解因式，再代入", work: ["$a^2b+ab^2=ab(a+b)$（提公因式 $ab$）","$=12\\times8$（$ab=12$，$a+b=8$）","$=96$"], why: "$a^2b$ 和 $ab^2$ 都含有 $ab$，提出 $ab$ 以后剩下的正好是 $a+b$。" }
  ],
  crux: 2,
  end: [2,"$=96$"],
  options: [
    { key: "A", correct: true, reason: "$ab$ 和 $a+b$ 都用对了。" },
    { key: "B", correct: false, reason: "$120=12\\times10$，要 $a+b=10$ 才行，可是周长 $16$ 的一半是 $8$。" },
    { key: "C", correct: false, reason: "$160=16\\times10$，$16$ 是周长，不是 $a+b$，也不是 $ab$。" },
    { key: "D", correct: false, reason: "$192=12\\times16$，把周长 $16$ 直接当成了 $a+b$，忘了除以 $2$。" }
  ],
  check: "长 $a=6$、宽 $b=2$ 时，周长是 $16$，面积是 $12$，代入得 $6^2\\times2+6\\times2^2=72+24=96$。",
  pitfalls: ["把周长 $16$ 当成 $a+b$，会误选 D。周长里有两个长和两个宽。"],
  summary: "已知 $a+b$ 和 $ab$，先把式子分解因式，再整体代入。"
},
"7": {
  answer: "A",
  knowledge: [
    { name: "分式方程的解", content: "先去分母化成整式方程再解。解出的 $x$ 还必须使原来的分母不为 $0$，否则是增根，要去掉。" }
  ],
  keys: [
    { q: "(2 - a) / (x - 3) + 5 / (x - 3) = 1", m: "分母是 $x-3$，所以 $x$ 不能等于 $3$。", at: [[1,"$(2-a)+5=x-3$"],[3,"$x-3\\neq0$"]] },
    { q: "解为正数", m: "解出来的 $x$ 要大于 $0$。", at: [[2,"$x>0$"]] },
    { goal: true, q: "a 的取值范围", m: "先用 $a$ 表示 $x$，再列出关于 $a$ 的条件。" }
  ],
  idea: "先把 $a$ 当作已知数，解出 $x$；再让 $x>0$，并且让分母不为 $0$。",
  steps: [
    { title: "解方程，用 $a$ 表示 $x$", work: ["$(2-a)+5=x-3$（去分母，两边都乘 $x-3$）","$7-a=x-3$（合并 $2+5$）","$x=10-a$（把 $-3$ 移到左边，$7+3=10$）"], why: "要说 $x$ 是正数，得先知道 $x$ 等于什么。" },
    { title: "用“解为正数”列不等式", work: ["$x>0$（解为正数）","$10-a>0$（把 $x=10-a$ 代入）","$a<10$（把 $-a$ 移到右边，得 $10>a$，也就是 $a<10$）"], why: "“正数”就是大于 $0$。" },
    { title: "去掉分母为 $0$ 的情况", work: ["$x-3\\neq0$（分母不能为 $0$）","$10-a\\neq3$（把 $x=10-a$ 代入）","$a\\neq7$（移项，$10-3=7$）","$\\therefore a<10$ 且 $a\\neq7$"], why: "去分母后的方程不管分母是不是 $0$，所以要自己把 $x=3$ 排除。" }
  ],
  crux: 3,
  end: [3,"$\\therefore a<10$ 且 $a\\neq7$"],
  options: [
    { key: "A", correct: true, reason: "$x>0$ 和 $x\\neq3$ 两个条件都考虑到了。" },
    { key: "B", correct: false, reason: "漏掉了 $a\\neq7$。当 $a=7$ 时 $x=3$，分母为 $0$，原方程无解。" },
    { key: "C", correct: false, reason: "范围写小了。例如 $a=1$ 时 $x=9$，是正数，也符合，可是 $1$ 不在 $a<0$ 里。" },
    { key: "D", correct: false, reason: "把“$x\\neq3$”错写成“$a\\neq3$”，而且 $a<0$ 也不对。$a=3$ 时 $x=7$，是符合要求的。" }
  ],
  pitfalls: ["只写 $x>0$，忘了 $x\\neq3$，会误选 B。"],
  summary: "分式方程的解有范围要求时，要列两个条件：解的范围，以及分母 $\\neq0$。"
},
"8": {
  answer: "B",
  knowledge: [
    { name: "三角形的中位线定理", content: "连接三角形两边中点的线段叫中位线。中位线平行于第三边，并且等于第三边的一半。题里有两个中点时常用。" },
    { name: "等边三角形的判定", content: "有一个角是 $60^\\circ$ 的等腰三角形是等边三角形，三条边都相等。" }
  ],
  keys: [
    { q: "AB = AD，∠A = 60°", m: "连接 $BD$ 后，$\\triangle ABD$ 是等边三角形。", at: [[2,"$\\because AB=AD$，$\\angle A=60^\\circ$"]] },
    { q: "BC = 4", m: "平行四边形的对边相等，$AD$ 也等于 $4$。", at: [[2,"$AD=BC=4$"]] },
    { q: "点 E，F 分别是 DP，BP 的中点", m: "$EF$ 连着两个中点，是 $\\triangle PBD$ 的中位线。", at: [[1,"$\\because E$、$F$ 分别是 $DP$、$BP$ 的中点"]] },
    { goal: true, q: "线段 EF 的长", m: "$EF$ 等于 $BD$ 的一半，所以要先求 $BD$。" }
  ],
  idea: "两个中点 $E$、$F$ 在 $\\triangle PBD$ 的两条边上，缺的是第三边 $BD$，所以连接 $BD$。先说明 $EF=\\dfrac{1}{2}BD$，再求 $BD$。",
  steps: [
    { title: "连接 $BD$，把 $EF$ 变成中位线", work: ["连接 $BD$（图中红色虚线）。","$\\because E$、$F$ 分别是 $DP$、$BP$ 的中点","$\\therefore EF$ 是 $\\triangle PBD$ 的中位线","$\\therefore EF=\\dfrac{1}{2}BD$（三角形的中位线等于第三边的一半）"], why: "看到两个中点就想中位线。$DP$ 和 $BP$ 都从点 $P$ 出发，另外两个端点是 $D$、$B$，连上 $BD$ 就有了三角形。" },
    { title: "求 $BD$", work: ["$AD=BC=4$（平行四边形的对边相等）","$\\because AB=AD$，$\\angle A=60^\\circ$","$\\therefore\\triangle ABD$ 是等边三角形（有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）","$\\therefore BD=AD=4$（等边三角形的三边相等）"], why: "两边相等，夹角又是 $60^\\circ$，这是等边三角形的条件。" },
    { title: "求 $EF$", work: ["$EF=\\dfrac{1}{2}BD=\\dfrac{1}{2}\\times4=2$"], why: "把第 2 步求出的 $BD=4$ 代入第 1 步的式子。" }
  ],
  crux: 1,
  end: [3,"$EF=\\dfrac{1}{2}BD=\\dfrac{1}{2}\\times4=2$"],
  options: [
    { key: "A", correct: false, reason: "$EF=2.5$ 需要 $BD=5$，而 $BD$ 是 $4$。" },
    { key: "B", correct: true, reason: "点 $P$ 在 $AB$ 上移动时 $BD$ 不变，所以 $EF$ 一直是 $2$。" },
    { key: "C", correct: false, reason: "$EF=1.5$ 需要 $BD=3$，而 $BD$ 是 $4$。" },
    { key: "D", correct: false, reason: "$4\\div2=2$，再除以一次 $2$ 才会得到 $1$。中位线等于第三边的一半，只除以一次 $2$。" }
  ],
  pitfalls: ["看到 $P$ 是“任意一点”就以为 $EF$ 的长会变。$EF$ 只和 $BD$ 有关，与 $P$ 的位置无关。"],
  summary: "一个图里有两个中点，就找以这两个中点为中位线的三角形，缺第三边就连上。",
  figures: [
    { svg: "<svg viewBox=\"0 0 380 250\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"111.0,210.0 240.0,210.0 140.0,36.8\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"40.0\" y1=\"210.0\" x2=\"240.0\" y2=\"210.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"240.0\" y1=\"210.0\" x2=\"340.0\" y2=\"36.8\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"340.0\" y1=\"36.8\" x2=\"140.0\" y2=\"36.8\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"140.0\" y1=\"36.8\" x2=\"40.0\" y2=\"210.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"140.0\" y1=\"36.8\" x2=\"111.0\" y2=\"210.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"240.0\" y1=\"210.0\" x2=\"140.0\" y2=\"36.8\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"125.5\" y1=\"123.4\" x2=\"175.5\" y2=\"210.0\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"28.0\" y=\"224.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">A</text><text x=\"246.0\" y=\"228.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">B</text><text x=\"352.0\" y=\"32.8\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">C</text><text x=\"134.0\" y=\"28.8\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">D</text><text x=\"111.0\" y=\"229.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">P</text><text x=\"112.5\" y=\"126.4\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">E</text><text x=\"175.5\" y=\"229.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">F</text></svg>", caption: "连接 $BD$，$EF$ 是 $\\triangle PBD$ 的中位线", legend: [{"color":"#e11d48","style":"dash","label":"新添的线段 $BD$"},{"color":"#2563eb","style":"solid","label":"中位线 $EF$"},{"color":"#e11d48","style":"fill","label":"要看的 $\\triangle PBD$"}] }
  ]
},
"9": {
  answer: "D",
  knowledge: [
    { name: "旋转的性质", content: "旋转前后的图形全等，对应边相等，对应角相等；每一对对应点与旋转中心连成的角都等于旋转角。" },
    { name: "等边对等角", content: "同一个三角形里，两条边相等，这两条边所对的角也相等。" }
  ],
  keys: [
    { q: "∠ABC = 90°", m: "直角三角形的两个锐角加起来是 $90^\\circ$。", at: [[1,"$\\because\\angle ABC=90^\\circ$"]] },
    { q: "绕点 B 顺时针旋转", m: "$BC'=BC$，$\\angle C'=\\angle ACB$，旋转角 $\\angle ABA'=\\angle CBC'$。", at: [[2,"$BC'=BC$"],[3,"$\\therefore\\angle ABA'=\\angle CBC'=80^\\circ$"]] },
    { q: "A'C' 经过点 C", m: "点 $C$ 在 $A'C'$ 上，所以 $B$、$C$、$C'$ 组成一个等腰三角形。", at: [[2,"$\\because$ 点 $C$ 在 $A'C'$ 上"]] },
    { q: "∠BAC = 40°", m: "能求出 $\\angle ACB$。", at: [[1,"$\\angle BAC=40^\\circ$"]] },
    { goal: true, q: "∠ABA' 的度数", m: "$\\angle ABA'$ 和 $\\angle CBC'$ 都是旋转角，度数相等，可以改求 $\\angle CBC'$。" }
  ],
  idea: "直接求 $\\angle ABA'$ 不方便。先求 $\\angle ACB$，再到 $\\triangle BCC'$ 里求 $\\angle CBC'$，最后由旋转角相等得到 $\\angle ABA'$。",
  steps: [
    { title: "求 $\\angle ACB$", work: ["$\\because\\angle ABC=90^\\circ$，$\\angle BAC=40^\\circ$","$\\therefore\\angle ACB=90^\\circ-40^\\circ=50^\\circ$（直角三角形的两个锐角互余）"], why: "旋转后 $\\angle ACB$ 变成 $\\angle C'$，所以先求 $\\angle ACB$。" },
    { title: "求 $\\angle CBC'$", work: ["$BC'=BC$，$\\angle A'C'B=\\angle ACB=50^\\circ$（旋转前后对应边相等、对应角相等）","$\\because$ 点 $C$ 在 $A'C'$ 上","$\\therefore\\angle CC'B=\\angle A'C'B=50^\\circ$（同一个角的两种写法）","$\\therefore\\angle BCC'=\\angle CC'B=50^\\circ$（$BC'=BC$，等边对等角）","$\\therefore\\angle CBC'=180^\\circ-50^\\circ-50^\\circ=80^\\circ$（三角形内角和是 $180^\\circ$）"], why: "$BC$ 转到 $BC'$，两条线段相等，它们和 $CC'$ 围成等腰三角形，知道一个底角就能求顶角。" },
    { title: "旋转角相等", work: ["$A$ 的对应点是 $A'$，$C$ 的对应点是 $C'$。","$\\therefore\\angle ABA'=\\angle CBC'=80^\\circ$（对应点与旋转中心连成的角都等于旋转角）"], why: "整个三角形转过同样的角度，$BA$ 转到 $BA'$ 和 $BC$ 转到 $BC'$ 转得一样多。" }
  ],
  crux: 2,
  end: [3,"$\\therefore\\angle ABA'=\\angle CBC'=80^\\circ$"],
  options: [
    { key: "A", correct: false, reason: "$50^\\circ$ 是 $\\angle ACB$ 的度数，不是旋转角。" },
    { key: "B", correct: false, reason: "若旋转角是 $60^\\circ$，则 $\\angle C'=(180^\\circ-60^\\circ)\\div2=60^\\circ$，和 $\\angle C'=50^\\circ$ 不符。" },
    { key: "C", correct: false, reason: "若旋转角是 $70^\\circ$，则 $\\angle C'=(180^\\circ-70^\\circ)\\div2=55^\\circ$，和 $\\angle C'=50^\\circ$ 不符。" },
    { key: "D", correct: true, reason: "旋转角是 $80^\\circ$ 时，$\\angle C'=(180^\\circ-80^\\circ)\\div2=50^\\circ$，正好相符。" }
  ],
  pitfalls: ["求出 $\\angle ACB=50^\\circ$ 就停下，误选 A。要求的是旋转角，还要到 $\\triangle BCC'$ 里再算一步。"],
  summary: "旋转题里，旋转中心和一对对应点组成等腰三角形，顶角就是旋转角。"
},
"10": {
  answer: "C",
  knowledge: [
    { name: "一元二次方程的根", content: "把根代入方程，等式成立。已知根时就代入，得到一个可以直接用的等式。" },
    { name: "根的判别式", content: "$ax^2+bx+c=0$（$a\\neq0$）中，$\\Delta=b^2-4ac$。$\\Delta<0$ 时方程没有实数根。" }
  ],
  keys: [
    { q: "cx² + bx + a = 0 是方程 ax² + bx + c = 0", m: "写“倒方程”就是把 $a$ 和 $c$ 交换位置，$b$ 不动，符号跟着数走。", at: [[1,"把 $a$ 和 $c$ 交换位置"]] },
    { q: "a ≠ c ≠ 0", m: "$a$、$c$ 都不等于 $0$，所以“倒方程”也是一元二次方程，方程的根也不会是 $0$。", at: [[3,"$c\\neq0$"],[4,"$\\because c\\neq0$"]] },
    { q: "没有实数根", m: "说明判别式小于 $0$。", at: [[3,"$\\Delta=(-3)^2-4ac=9-4ac<0$"]] },
    { q: "m³ + m² - 3m + 2026", m: "前三项都有 $m$，提出 $m$ 以后能整体代入。", at: [[5,"$m^3+m^2-3m=m(m^2+m-3)$"]] },
    { goal: true, q: "正确的有", m: "问的是正确结论的个数，五个结论要逐个判断。" }
  ],
  idea: "先弄懂“倒方程”的写法：交换 $a$ 和 $c$。再按这个写法逐个判断五个结论，最后数个数。",
  steps: [
    { title: "判断①", work: ["“倒方程”的写法：把 $a$ 和 $c$ 交换位置，$b$ 不变。","$-4x^2+3x+1=0$ 中，$a=-4$，$b=3$，$c=1$。","它的“倒方程”是 $x^2+3x-4=0$。","①写的是 $x^2-3x-4=0$，中间一项的符号不对，①错误。"], why: "$b$ 没有动，$3x$ 前面应当还是正号。" },
    { title: "判断②", work: ["$x^2+2x+c=0$ 的“倒方程”是 $cx^2+2x+1=0$。","$c\\times(-2)^2+2\\times(-2)+1=0$（把解 $x=-2$ 代入）","$4c-4+1=0$（$(-2)^2=4$，$2\\times(-2)=-4$）","$4c-3=0$（合并 $-4+1$）","$4c=3$（移项）","$c=\\dfrac{3}{4}$（两边都除以 $4$），②正确。"], why: "$x=-2$ 是“倒方程”的解，所以要代入“倒方程”，不是代入原方程。" },
    { title: "判断③", work: ["$ax^2-3x+c=0$ 没有实数根，所以 $\\Delta=(-3)^2-4ac=9-4ac<0$。","它的“倒方程”是 $cx^2-3x+a=0$，其中 $c\\neq0$。","“倒方程”的判别式是 $(-3)^2-4ca=9-4ac$。","两个判别式相同，都小于 $0$，所以“倒方程”也没有实数根，③正确。"], why: "有没有实数根只看判别式。交换 $a$ 和 $c$，乘积 $ac$ 不变。" },
    { title: "判断④", work: ["$at^2+bt+c=0$（把根 $x=t$ 代入原方程）","$\\because c\\neq0$，$\\therefore t\\neq0$（若 $t=0$，代入就得到 $c=0$，矛盾）","$a+\\dfrac{b}{t}+\\dfrac{c}{t^2}=0$（两边都除以 $t^2$）","$c\\left(\\dfrac{1}{t}\\right)^2+b\\cdot\\dfrac{1}{t}+a=0$（把 $\\dfrac{c}{t^2}$ 写成 $c\\left(\\dfrac{1}{t}\\right)^2$，再调换各项的顺序）","这说明 $x=\\dfrac{1}{t}$ 满足 $cx^2+bx+a=0$，④正确。"], why: "想让式子里出现 $\\dfrac{1}{t}$，就要两边除以 $t^2$，除之前先确认 $t$ 不是 $0$。" },
    { title: "判断⑤，再数个数", work: ["$-3x^2+x+1=0$ 的“倒方程”是 $x^2+x-3=0$。","$m^2+m-3=0$（把根 $x=m$ 代入“倒方程”）","$m^3+m^2-3m=m(m^2+m-3)$（提公因式 $m$）","$=m\\times0=0$（$m^2+m-3=0$）","$\\therefore m^3+m^2-3m+2026=0+2026=2026$，⑤正确。","正确的是②③④⑤，共 $4$ 个。"], why: "不用求出 $m$。提出 $m$ 以后，括号里正好是等于 $0$ 的式子。" }
  ],
  crux: 1,
  end: [5,"共 $4$ 个"],
  options: [
    { key: "A", correct: false, reason: "少数了 $2$ 个。③和④带字母，看着难就放弃，会只数到②⑤。" },
    { key: "B", correct: false, reason: "少数了 $1$ 个。④没有把等式两边除以 $t^2$，就容易以为④不对。" },
    { key: "C", correct: true, reason: "除了①的符号写错，其余四个都成立。" },
    { key: "D", correct: false, reason: "把①也算对了。①的“倒方程”中间一项应是 $+3x$，不是 $-3x$。" }
  ],
  pitfalls: ["②把 $x=-2$ 代入原方程，会得到 $4-4+c=0$，$c=0$，误以为②错，选成 B。要先写出“倒方程”再代入。","①只看到 $-4$ 和 $1$ 换了位置，没看到 $3x$ 变成了 $-3x$，会把①当成正确，误选 D。"],
  summary: "新定义题先按定义把式子写出来，再用学过的“代入根”和“判别式”逐个判断。"
},
"11": {
  answer: "$(x+3)(x-3)$",
  knowledge: [
    { name: "平方差公式", content: "$a^2-b^2=(a+b)(a-b)$。两项都是平方、中间是减号时用。" }
  ],
  keys: [
    { q: "x² - 9", m: "$9$ 就是 $3^2$，两个平方相减，能用平方差公式。", at: [[1,"$x^2-9=x^2-3^2$"]] }
  ],
  idea: "把 $9$ 写成 $3^2$，再用平方差公式。",
  steps: [
    { title: "用平方差公式", work: ["$x^2-9=x^2-3^2$（$9=3^2$）","$=(x+3)(x-3)$（平方差公式，$a$ 是 $x$，$b$ 是 $3$）"], why: "只有两项，没有公因式，又是相减，就想平方差公式。" }
  ],
  end: [1,"$=(x+3)(x-3)$"],
  pitfalls: ["写成 $(x-3)^2$。$(x-3)^2=x^2-6x+9$，和 $x^2-9$ 不一样。"],
  summary: "两个平方相减，写成“和”乘“差”。"
},
"12": {
  answer: "12",
  knowledge: [
    { name: "平行四边形是中心对称图形", content: "对角线的交点是对称中心。过这个交点的直线把图形分成的各块，绕交点旋转 $180^\\circ$ 后，相对的两块完全重合，面积相等。" }
  ],
  keys: [
    { q: "平行四边形 ABCD 的面积是 24", m: "对角线 $BD$ 把平行四边形分成面积相等的两半，每一半是 $12$。", at: [[2,"$S_{\\text{阴影}}=S_{\\triangle BCD}=\\dfrac{1}{2}\\times24=12$"]] },
    { q: "图中分割线均经过对角线 AC，BD 的交点", m: "绕交点旋转 $180^\\circ$，相对的两块三角形会重合，所以可以把阴影换位置。", at: [[1,"绕点 $O$ 旋转 $180^\\circ$"]] },
    { goal: true, q: "阴影部分的面积", m: "几块阴影分散在各处，要先拼到一起再求。" }
  ],
  idea: "把左上的两块阴影绕交点转到对面，所有阴影就拼成一个 $\\triangle BCD$，正好是平行四边形的一半。",
  steps: [
    { title: "把上面的两块阴影转到对面", work: ["设对角线的交点为 $O$。其余分割线与各边的交点这样标：$M$ 在 $AB$ 上，$N$ 在 $CD$ 上，$P$、$Q$ 在 $AD$ 上，$R$、$S$ 在 $BC$ 上（见图解）。","绕点 $O$ 旋转 $180^\\circ$，$\\triangle OAM$ 与 $\\triangle OCN$ 重合，$\\triangle OPQ$ 与 $\\triangle OSR$ 重合。","$\\therefore S_{\\triangle OAM}=S_{\\triangle OCN}$，$S_{\\triangle OPQ}=S_{\\triangle OSR}$（能重合的图形面积相等）"], why: "分割线都经过对称中心 $O$，转 $180^\\circ$ 后每条线都落回自己身上，相对的两块就换了位置。" },
    { title: "拼成一半，求面积", work: ["图中红色的 $\\triangle OAM$ 换到 $\\triangle OCN$，蓝色的 $\\triangle OPQ$ 换到 $\\triangle OSR$。","这两块和灰色的三块阴影合起来，正好是 $\\triangle BCD$。","$S_{\\text{阴影}}=S_{\\triangle BCD}=\\dfrac{1}{2}\\times24=12$（对角线 $BD$ 把平行四边形分成两个全等的三角形）"], why: "灰色的 $\\triangle ODN$、$\\triangle OBR$、$\\triangle OSC$ 之间的空缺，正好由换过来的两块填满。" }
  ],
  crux: 1,
  end: [2,"$S_{\\text{阴影}}=S_{\\triangle BCD}=\\dfrac{1}{2}\\times24=12$"],
  pitfalls: ["想把每块阴影的面积分别算出来。题目没有给每块的边长，算不出；要整体拼成一半。"],
  summary: "平行四边形里，过对角线交点的线分出的阴影，先旋转拼到一起，再看拼成的图形占平行四边形的几分之几。",
  figures: [
    { svg: "<svg viewBox=\"0 0 440 240\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"218.8,120.5 409.5,33.0 353.2,150.2\" fill=\"#6b7280\" fill-opacity=\"0.35\" stroke=\"none\"/><polygon points=\"218.8,120.5 28.0,208.0 123.2,208.0\" fill=\"#6b7280\" fill-opacity=\"0.35\" stroke=\"none\"/><polygon points=\"218.8,120.5 200.6,208.0 325.5,208.0\" fill=\"#6b7280\" fill-opacity=\"0.35\" stroke=\"none\"/><polygon points=\"218.8,120.5 112.0,33.0 84.3,90.8\" fill=\"#e11d48\" fill-opacity=\"0.45\" stroke=\"none\"/><polygon points=\"218.8,120.5 236.9,33.0 314.3,33.0\" fill=\"#2563eb\" fill-opacity=\"0.45\" stroke=\"none\"/><polygon points=\"218.8,120.5 325.5,208.0 353.2,150.2\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"218.8,120.5 200.6,208.0 123.2,208.0\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"112.0\" y1=\"33.0\" x2=\"28.0\" y2=\"208.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"28.0\" y1=\"208.0\" x2=\"325.5\" y2=\"208.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"325.5\" y1=\"208.0\" x2=\"409.5\" y2=\"33.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"409.5\" y1=\"33.0\" x2=\"112.0\" y2=\"33.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"112.0\" y1=\"33.0\" x2=\"325.5\" y2=\"208.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"28.0\" y1=\"208.0\" x2=\"409.5\" y2=\"33.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"84.3\" y1=\"90.8\" x2=\"353.2\" y2=\"150.2\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"236.9\" y1=\"33.0\" x2=\"200.6\" y2=\"208.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"314.3\" y1=\"33.0\" x2=\"123.2\" y2=\"208.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"104.0\" y=\"27.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">A</text><text x=\"16.0\" y=\"220.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">B</text><text x=\"333.5\" y=\"224.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">C</text><text x=\"419.5\" y=\"29.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">D</text><text x=\"70.3\" y=\"94.8\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">M</text><text x=\"367.2\" y=\"158.2\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">N</text><text x=\"236.9\" y=\"26.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">P</text><text x=\"314.3\" y=\"26.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">Q</text><text x=\"123.2\" y=\"227.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">R</text><text x=\"200.6\" y=\"227.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">S</text><text x=\"207.8\" y=\"104.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">O</text></svg>", caption: "上面的两块阴影绕点 $O$ 旋转 $180^\\circ$ 后，阴影拼成 $\\triangle BCD$", legend: [{"color":"#e11d48","style":"fill","label":"$\\triangle OAM$ 转到 $\\triangle OCN$（浅红）"},{"color":"#2563eb","style":"fill","label":"$\\triangle OPQ$ 转到 $\\triangle OSR$（浅蓝）"},{"color":"#6b7280","style":"fill","label":"不用移动的三块阴影"}] }
  ]
},
"13": {
  answer: "$-1$",
  knowledge: [
    { name: "解分式方程", content: "两边都乘最简公分母，化成整式方程；解完要检验，把解代入最简公分母，不等于 $0$ 才是原方程的解。" }
  ],
  keys: [
    { q: "值相等", m: "两个代数式中间写上等号，就是一个分式方程。", at: [[1,"$\\dfrac{2}{x-1}=\\dfrac{1}{2x+1}$"]] }
  ],
  idea: "先列出方程，再去分母求解，最后检验分母。",
  steps: [
    { title: "列方程并求解", work: ["$\\dfrac{2}{x-1}=\\dfrac{1}{2x+1}$（两个代数式的值相等）","$2(2x+1)=x-1$（去分母，两边都乘 $(x-1)(2x+1)$）","$4x+2=x-1$（去括号）","$4x-x=-1-2$（移项）","$3x=-3$（合并同类项）","$x=-1$（两边都除以 $3$）"], why: "两个分母 $x-1$ 和 $2x+1$ 没有公共的因式，所以最简公分母就是 $(x-1)(2x+1)$，两边都乘它，分母就都没有了。" },
    { title: "检验", work: ["当 $x=-1$ 时，$(x-1)(2x+1)=(-2)\\times(-1)=2\\neq0$。","$\\therefore x=-1$ 是原方程的解。"], why: "乘的式子里有 $x$，要确认它不等于 $0$。" }
  ],
  crux: 1,
  end: [1,"$x=-1$"],
  check: "把 $x=-1$ 代入两个代数式：$\\dfrac{2}{-1-1}=-1$，$\\dfrac{1}{2\\times(-1)+1}=-1$，两个值相等。",
  pitfalls: ["去分母时写成 $4x+1=x-1$，漏了用 $2$ 去乘括号里的 $1$，会错算成 $x=-\\dfrac{2}{3}$。"],
  summary: "“值相等”就列等式，解分式方程别忘检验。"
},
"14": {
  answer: "25",
  knowledge: [
    { name: "两点之间，线段最短", content: "求几段路加起来最短时，想办法把它们接成一条直的线段。" },
    { name: "平移的性质", content: "对应点连成的线段平行且相等。中间有一段长度固定的桥时，先平移，把桥的长度去掉。" },
    { name: "勾股定理", content: "直角三角形中，两条直角边的平方和等于斜边的平方。" }
  ],
  keys: [
    { q: "河宽 8 km", m: "桥垂直于河岸，所以桥 $PQ$ 的长固定是 $8$。", at: [[1,"$PQ=8$"],[1,"$AA'=8$"]] },
    { q: "A 点到河岸 l₁ 的垂直距离为 3 km", m: "平移以后，$A'$ 到 $l_2$ 的距离也是 $3$。", at: [[3,"$A'$ 到 $l_2$ 的距离是 $3$"]] },
    { q: "B 点到河岸 l₂ 的垂直距离为 5 km", m: "$A'$ 和 $B$ 在 $l_2$ 的两侧，求 $A'$ 和 $B$ 的竖直距离时，要把 $5$ 加上去。", at: [[3,"$BH=3+5=8$"]] },
    { q: "水平距离为 15 km", m: "这是直角三角形的一条直角边。", at: [[3,"$A'H=15$"]] },
    { goal: true, q: "最短路程", m: "路程是 $AP+PQ+QB$，三段都要算。" }
  ],
  idea: "桥长 $PQ$ 不变，只要让 $AP+QB$ 最短。$AP$ 和 $QB$ 被河隔开，先把点 $A$ 向河的方向平移 $8$ km，让两段接起来，再用勾股定理求长度。",
  steps: [
    { title: "把点 $A$ 平移一个河宽", work: ["$PQ=8$（桥垂直于河岸，桥长等于河宽）","把点 $A$ 沿垂直于河岸的方向，向河这边平移 $8$ km，得到点 $A'$，连接 $A'Q$（图中 $AA'$ 是红色虚线，$A'Q$ 是蓝色虚线）。","$AA'=8$，$AA'\\parallel PQ$（$AA'$ 和 $PQ$ 都垂直于河岸）","$\\therefore$ 四边形 $AA'QP$ 是平行四边形（一组对边平行且相等）","$\\therefore AP=A'Q$（平行四边形的对边相等）"], why: "桥把路隔成 $AP$ 和 $QB$ 两段。把 $AP$ 换成 $A'Q$，两段就都从点 $Q$ 出发，能接在一起。" },
    { title: "找 $AP+QB$ 的最小值", work: ["$AP+QB=A'Q+QB$（$AP=A'Q$）","$A'Q+QB\\geq A'B$（两点之间，线段最短）","$\\therefore$ 点 $Q$ 在线段 $A'B$ 上时，$AP+QB$ 最短，等于 $A'B$。"], why: "$A'$ 和 $B$ 是两个固定的点，中间拐弯的路总比直的线段长。" },
    { title: "用勾股定理求 $A'B$", work: ["过 $A'$ 作平行于河岸的线，过 $B$ 作垂直于河岸的线，两条线交于点 $H$（图中绿色虚线）。","$A'H=15$（两个垂足之间的水平距离）","$A'$ 到 $l_2$ 的距离是 $3$（$A$ 到 $l_1$ 的距离是 $3$；从 $A$ 到 $A'$、从 $l_1$ 到 $l_2$ 都是向对岸移动 $8$ km，所以距离不变）","$BH=3+5=8$（$B$ 到 $l_2$ 的距离是 $5$）","$A'B=\\sqrt{15^2+8^2}=\\sqrt{289}=17$（勾股定理）"], why: "$A'B$ 是斜的线段，要放进直角三角形里算。" },
    { title: "加上桥长", work: ["最短路程 $=A'B+PQ=17+8=25$（km）"], why: "要求的是全部路程，过桥的 $8$ km 也要走。" }
  ],
  crux: 1,
  end: [4,"最短路程 $=A'B+PQ=17+8=25$（km）"],
  pitfalls: ["只算到 $17$ 就填，忘了加桥长 $8$。","直接连接 $AB$ 求长度。桥必须垂直于河岸，沿直线 $AB$ 过不了河。"],
  summary: "造桥选址：先把一个点向河的方向平移一个河宽，再连线段，最后加上桥长。",
  figures: [
    { svg: "<svg viewBox=\"0 0 400 350\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"28\" y=\"132\" width=\"318\" height=\"136\" fill=\"#60a5fa\" fill-opacity=\"0.13\"/><line x1=\"28.0\" y1=\"268.0\" x2=\"345.9\" y2=\"268.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"28.0\" y1=\"132.0\" x2=\"345.9\" y2=\"132.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"62.0\" y1=\"319.0\" x2=\"157.6\" y2=\"268.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"157.6\" y1=\"268.0\" x2=\"157.6\" y2=\"132.0\" stroke=\"#1f2937\" stroke-width=\"2.4\"/><line x1=\"157.6\" y1=\"132.0\" x2=\"317.0\" y2=\"47.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"62.0\" y1=\"319.0\" x2=\"62.0\" y2=\"183.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"62.0\" y1=\"183.0\" x2=\"157.6\" y2=\"132.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"62.0\" y1=\"183.0\" x2=\"317.0\" y2=\"183.0\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"317.0\" y1=\"183.0\" x2=\"317.0\" y2=\"47.0\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polyline points=\"308.0,183.0 308.0,174.0 317.0,174.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.2\"/><circle cx=\"62.0\" cy=\"319.0\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"317.0\" cy=\"47.0\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"62.0\" cy=\"183.0\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"49.0\" y=\"325.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">A</text><text x=\"47.0\" y=\"188.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">A'</text><text x=\"317.0\" y=\"38.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">B</text><text x=\"151.6\" y=\"124.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">Q</text><text x=\"161.6\" y=\"287.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">P</text><text x=\"321.0\" y=\"201.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">H</text><text x=\"357.9\" y=\"273.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">l<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">1</tspan></text><text x=\"357.9\" y=\"137.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">l<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">2</tspan></text><text x=\"232.0\" y=\"200.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#16a34a\">15</text><text x=\"330.0\" y=\"104.8\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#16a34a\">8</text></svg>", caption: "把点 $A$ 平移 $8$ km 到 $A'$，$A'$、$Q$、$B$ 在一条直线上时路程最短", legend: [{"color":"#e11d48","style":"dash","label":"平移的路线 $AA'$，长 $8$ km"},{"color":"#2563eb","style":"dash","label":"$A'Q$，与 $AP$ 相等"},{"color":"#16a34a","style":"dash","label":"直角三角形的两条直角边 $A'H$、$BH$"}] }
  ]
},
"15": {
  answer: "$\\dfrac{8\\sqrt3}{3}$ 或 $16-8\\sqrt3$",
  knowledge: [
    { name: "翻折的性质", content: "翻折前后的图形全等，对应边相等，对应角相等；折痕是对应点连线的垂直平分线。" },
    { name: "等腰三角形要分类", content: "只说一个三角形是等腰三角形，没有说哪两边相等时，三种情况都要讨论。" },
    { name: "垂直平分线的判定", content: "到线段两个端点距离相等的点，在这条线段的垂直平分线上。" }
  ],
  keys: [
    { q: "AB = 8", m: "正方形的四条边都是 $8$。", at: [[1,"$AB'=AB=8$"],[4,"$DB'=DC=8$"]] },
    { q: "不与端点重合", m: "$E$ 不能在 $B$ 点，也不能在 $C$ 点，用来舍去不行的情况。", at: [[2,"点 $E$ 与点 $C$ 重合"]] },
    { q: "沿 AE 翻折", m: "$AB'=AB$，$EB'=EB$，$\\angle B'AE=\\angle BAE$。", at: [[1,"$EB'=EB$"],[3,"$\\therefore\\angle BAE=30^\\circ$"]] },
    { q: "△B'CD 为等腰三角形", m: "没说哪两边相等，要分三种情况。", at: [[1,"分三种情况"]] },
    { goal: true, q: "BE 的长", m: "设 $BE=x$，在直角三角形里用勾股定理列方程。" }
  ],
  idea: "$\\triangle B'CD$ 哪两边相等没有说，分 $CB'=CD$、$B'C=B'D$、$DB'=DC$ 三种情况。每种情况先弄清 $B'$ 在哪里，再设 $BE=x$ 用勾股定理求。",
  steps: [
    { title: "写出翻折得到的等量，分三种情况", work: ["$AB'=AB=8$，$EB'=EB$，$\\angle B'AE=\\angle BAE$（翻折的性质）","$\\triangle B'CD$ 是等腰三角形，分三种情况：$CB'=CD$，$B'C=B'D$，$DB'=DC$。"], why: "题目没有说谁是底边，只算一种会漏答案。" },
    { title: "情况一：$CB'=CD$，不成立", work: ["$CB'=CD=CB$（正方形的边相等），$AB'=AB$（第 1 步）","$\\therefore$ 点 $C$、$A$ 都在 $BB'$ 的垂直平分线上（到线段两端距离相等的点在垂直平分线上）","折痕 $AE$ 也是 $BB'$ 的垂直平分线（翻折的性质）","$\\therefore AE$ 和 $AC$ 是同一条直线（一条线段只有一条垂直平分线），点 $E$ 与点 $C$ 重合。","题目说 $E$ 不与端点重合，所以这种情况舍去。"], why: "$C$ 和 $A$ 到 $B$、$B'$ 的距离都相等，这让人想到垂直平分线。" },
    { title: "情况二：$B'C=B'D$", work: ["$\\because B'C=B'D$，$\\therefore$ 点 $B'$ 在 $CD$ 的垂直平分线上（到线段两端距离相等）","正方形中，$CD$ 的垂直平分线也是 $AB$ 的垂直平分线（图 1 中蓝色虚线）。","$\\therefore B'A=B'B$（垂直平分线上的点到线段两端距离相等）","又 $\\because AB'=AB$，$\\therefore\\triangle ABB'$ 是等边三角形（三边相等）","$\\therefore\\angle BAB'=60^\\circ$（等边三角形的每个角是 $60^\\circ$）","$\\therefore\\angle BAE=30^\\circ$（$\\angle B'AE=\\angle BAE$，各占一半）","设 $BE=x$，则 $AE=2x$（直角三角形中，$30^\\circ$ 角所对的直角边是斜边的一半）","$x^2+8^2=(2x)^2$（在 $\\text{Rt}\\triangle ABE$ 中用勾股定理）","$x^2+64=4x^2$（算出平方）","$3x^2=64$（移项、合并）","$x^2=\\dfrac{64}{3}$（两边都除以 $3$）","$x=\\dfrac{8}{\\sqrt3}=\\dfrac{8\\sqrt3}{3}$（$x>0$，只取正的平方根，再分母有理化）"], why: "把“到 $C$、$D$ 距离相等”换成“到 $A$、$B$ 距离相等”，就能和 $AB'=AB$ 合起来得到等边三角形。" },
    { title: "情况三：$DB'=DC$", work: ["$DB'=DC=8$，$AB'=8$，$AD=8$（正方形的边长是 $8$）","$\\therefore\\triangle AB'D$ 是等边三角形（三边相等）","过 $B'$ 作 $B'H\\perp AD$ 于点 $H$，延长 $HB'$ 交 $BC$ 于点 $K$（图 2 中红色虚线）。","$AH=\\dfrac{1}{2}AD=4$（等边三角形底边上的高平分底边）","$B'H=\\sqrt{8^2-4^2}=\\sqrt{48}=4\\sqrt3$（在 $\\text{Rt}\\triangle AB'H$ 中用勾股定理）","$\\because\\angle BAH=\\angle B=\\angle AHK=90^\\circ$，$\\therefore$ 四边形 $ABKH$ 是矩形（有三个角是直角的四边形是矩形）","$\\therefore BK=AH=4$，$HK=AB=8$（矩形的对边相等）","$B'K=HK-B'H=8-4\\sqrt3$","设 $BE=x$，则 $EB'=BE=x$（翻折的性质），$EK=BK-BE=4-x$。","$x^2=(4-x)^2+(8-4\\sqrt3)^2$（在 $\\text{Rt}\\triangle EB'K$ 中用勾股定理）","$x^2=16-8x+x^2+112-64\\sqrt3$（去括号，$(8-4\\sqrt3)^2=64-64\\sqrt3+48$）","$8x=128-64\\sqrt3$（移项、合并）","$x=16-8\\sqrt3$（两边都除以 $8$）"], why: "$B'$ 的位置由等边三角形定下来了，作垂线就能把 $B'$ 到各边的距离都算出来。" },
    { title: "写出结论", work: ["$\\dfrac{8\\sqrt3}{3}$ 和 $16-8\\sqrt3$ 都大于 $0$、小于 $8$，都符合。","$\\therefore BE=\\dfrac{8\\sqrt3}{3}$ 或 $BE=16-8\\sqrt3$"], why: "$E$ 在 $BC$ 上且不与端点重合，所以 $BE$ 要在 $0$ 和 $8$ 之间。" }
  ],
  crux: 3,
  end: [5,"$\\therefore BE=\\dfrac{8\\sqrt3}{3}$ 或 $BE=16-8\\sqrt3$"],
  pitfalls: ["照着题图只算一种情况，漏掉另一个答案。填空题里没说哪两边相等，都要分类。","情况一算出 $E$ 与 $C$ 重合，没有舍去，多写一个 $8$。"],
  summary: "等腰三角形没说腰和底，先分三种情况；每种情况先定点的位置，再设未知数用勾股定理。",
  figures: [
    { svg: "<svg viewBox=\"0 0 360 340\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"44.0,30.0 44.0,302.0 279.6,166.0\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"44.0\" y1=\"30.0\" x2=\"44.0\" y2=\"302.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"44.0\" y1=\"302.0\" x2=\"316.0\" y2=\"302.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"316.0\" y1=\"302.0\" x2=\"316.0\" y2=\"30.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"316.0\" y1=\"30.0\" x2=\"44.0\" y2=\"30.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"44.0\" y1=\"166.0\" x2=\"316.0\" y2=\"166.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"44.0\" y1=\"302.0\" x2=\"279.6\" y2=\"166.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"44.0\" y1=\"30.0\" x2=\"201.0\" y2=\"302.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"44.0\" y1=\"30.0\" x2=\"279.6\" y2=\"166.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"201.0\" y1=\"302.0\" x2=\"279.6\" y2=\"166.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"279.6\" y1=\"166.0\" x2=\"316.0\" y2=\"30.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"279.6\" y1=\"166.0\" x2=\"316.0\" y2=\"302.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"49.0\" y1=\"111.6\" x2=\"39.0\" y2=\"111.6\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"117.1\" y1=\"66.5\" x2=\"112.2\" y2=\"75.1\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"112.2\" y1=\"256.9\" x2=\"117.1\" y2=\"265.5\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><text x=\"34.0\" y=\"26.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">A</text><text x=\"34.0\" y=\"318.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">B</text><text x=\"326.0\" y=\"318.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">C</text><text x=\"326.0\" y=\"26.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">D</text><text x=\"201.0\" y=\"321.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">E</text><text x=\"270.6\" y=\"154.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">B'</text></svg>", caption: "图 1　情况二：$B'C=B'D$，$\\triangle ABB'$ 是等边三角形", legend: [{"color":"#2563eb","style":"dash","label":"$CD$ 的垂直平分线，也是 $AB$ 的垂直平分线"},{"color":"#e11d48","style":"dash","label":"连接 $BB'$"},{"color":"#e11d48","style":"mark","label":"$AB=AB'=BB'$"}] },
    { svg: "<svg viewBox=\"0 0 360 340\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"44.0,30.0 316.0,30.0 180.0,265.6\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"44.0\" y1=\"30.0\" x2=\"44.0\" y2=\"302.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"44.0\" y1=\"302.0\" x2=\"316.0\" y2=\"302.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"316.0\" y1=\"302.0\" x2=\"316.0\" y2=\"30.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"316.0\" y1=\"30.0\" x2=\"44.0\" y2=\"30.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"180.0\" y1=\"30.0\" x2=\"180.0\" y2=\"302.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polyline points=\"188.0,30.0 188.0,38.0 180.0,38.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><polyline points=\"188.0,302.0 188.0,294.0 180.0,294.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><line x1=\"44.0\" y1=\"30.0\" x2=\"116.9\" y2=\"302.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"44.0\" y1=\"30.0\" x2=\"180.0\" y2=\"265.6\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"116.9\" y1=\"302.0\" x2=\"180.0\" y2=\"265.6\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"180.0\" y1=\"265.6\" x2=\"316.0\" y2=\"30.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"180.0\" y1=\"265.6\" x2=\"316.0\" y2=\"302.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"139.2\" y1=\"25.0\" x2=\"139.2\" y2=\"35.0\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"95.9\" y1=\"110.0\" x2=\"87.3\" y2=\"114.9\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"272.7\" y1=\"114.9\" x2=\"264.1\" y2=\"110.0\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"34.0\" y=\"26.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">A</text><text x=\"34.0\" y=\"318.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">B</text><text x=\"326.0\" y=\"318.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">C</text><text x=\"326.0\" y=\"26.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">D</text><text x=\"116.9\" y=\"321.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">E</text><text x=\"196.0\" y=\"261.6\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">B'</text><text x=\"180.0\" y=\"23.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">H</text><text x=\"180.0\" y=\"321.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">K</text></svg>", caption: "图 2　情况三：$DB'=DC$，$\\triangle AB'D$ 是等边三角形", legend: [{"color":"#e11d48","style":"dash","label":"过 $B'$ 作的垂线 $HK$"},{"color":"#2563eb","style":"mark","label":"$AD=AB'=DB'$"},{"color":"#e11d48","style":"fill","label":"等边三角形 $AB'D$"}] }
  ]
},
"16": {
  answer: "（1）$x=3$；（2）$x_1=1+\\sqrt6$，$x_2=1-\\sqrt6$",
  knowledge: [
    { name: "解分式方程", content: "去分母，化成整式方程，解完后检验分母是不是为 $0$。" },
    { name: "配方法", content: "二次项系数是 $1$ 时，两边都加上“一次项系数一半的平方”，左边就成为完全平方，再开平方。" }
  ],
  keys: [
    { q: "1 / (x - 2) = (x - 1) / (2 - x) + 3", m: "$2-x$ 和 $x-2$ 只差一个负号，先变成同样的分母。", at: [[1,"$2-x=-(x-2)$"]] },
    { q: "x² - 2x - 5 = 0", m: "找不到两个整数相乘得 $-5$、相加得 $-2$，不能用十字相乘，用配方法。", at: [[3,"$x^2-2x=5$"]] },
    { goal: true, q: "解方程", m: "第（1）题是分式方程，必须检验；第（2）题是一元二次方程，有两个根。" }
  ],
  idea: "第（1）题先把分母统一成 $x-2$，再去分母。第（2）题用配方法。",
  steps: [
    { title: "第（1）题：去分母，求出 $x$", work: ["$2-x=-(x-2)$，所以原方程变为 $\\dfrac{1}{x-2}=-\\dfrac{x-1}{x-2}+3$。","$1=-(x-1)+3(x-2)$（去分母，每一项都乘 $x-2$，没有分母的 $3$ 也要乘）","$1=-x+1+3x-6$（去括号）","$1=2x-5$（合并同类项）","$2x=6$（移项，$1+5=6$）","$x=3$（两边都除以 $2$）"], why: "两个分母只差符号，提出负号以后，只要乘 $x-2$ 就能去掉所有分母。" },
    { title: "第（1）题：检验", work: ["当 $x=3$ 时，$x-2=3-2=1\\neq0$。","$\\therefore x=3$ 是原方程的解。"], why: "去分母时乘了含 $x$ 的式子，要确认它不为 $0$。" },
    { title: "第（2）题：配方", work: ["$x^2-2x=5$（把 $-5$ 移到右边）","$x^2-2x+1=5+1$（两边都加上一次项系数 $-2$ 的一半的平方，$(-1)^2=1$）","$(x-1)^2=6$（完全平方公式）"], why: "左边凑成一个平方，就可以直接开平方。" },
    { title: "第（2）题：开平方", work: ["$x-1=\\pm\\sqrt6$（正数有两个平方根）","$\\therefore x_1=1+\\sqrt6$，$x_2=1-\\sqrt6$"], why: "平方等于 $6$ 的数有两个，所以方程有两个根。" }
  ],
  crux: 1,
  end: [4,"$\\therefore x_1=1+\\sqrt6$，$x_2=1-\\sqrt6$"],
  check: "第（1）题把 $x=3$ 代回：左边 $\\dfrac{1}{3-2}=1$，右边 $\\dfrac{3-1}{2-3}+3=-2+3=1$，相等。第（2）题求出的两根之和是 $2$，两根之积是 $1-6=-5$；由根与系数的关系，$x^2-2x-5=0$ 的两根之和是 $2$，两根之积是 $-5$，相符。",
  pitfalls: ["第（1）题没看出 $2-x=-(x-2)$，去分母时漏掉负号，写成 $1=(x-1)+3(x-2)$，会算出 $x=2$，误以为原方程无解。","第（2）题只在左边加 $1$，右边忘了加，会得到 $(x-1)^2=5$。"],
  summary: "分式方程：统一分母，去分母，求解，检验。一元二次方程不好分解时，用配方法。"
},
"17": {
  answer: "$DE=DF$（由 $\\triangle ADE\\cong\\triangle CDF$ 得出）",
  knowledge: [
    { name: "菱形的性质", content: "菱形的四条边都相等，对角相等。" },
    { name: "边角边（SAS）", content: "两边和它们的夹角分别相等的两个三角形全等。证两条线段相等，常找这两条线段所在的两个三角形全等。" }
  ],
  keys: [
    { q: "菱形 ABCD", m: "四条边相等，$\\angle A=\\angle C$。", at: [[1,"$\\therefore AD=CD=AB=BC$，$\\angle A=\\angle C$"]] },
    { q: "E，F 分别是边 AB，BC 的中点", m: "$AE$ 是 $AB$ 的一半，$CF$ 是 $BC$ 的一半，所以 $AE=CF$。", at: [[2,"$\\therefore AE=\\dfrac{1}{2}AB$，$CF=\\dfrac{1}{2}BC$"]] },
    { goal: true, q: "DE = DF", m: "$DE$ 在 $\\triangle ADE$ 里，$DF$ 在 $\\triangle CDF$ 里，证这两个三角形全等。" }
  ],
  idea: "要证 $DE=DF$，就证 $\\triangle ADE\\cong\\triangle CDF$。先从菱形和中点里找出两组相等的边和一组相等的夹角。",
  steps: [
    { title: "由菱形得到相等的边和角", work: ["$\\because$ 四边形 $ABCD$ 是菱形","$\\therefore AD=CD=AB=BC$，$\\angle A=\\angle C$（菱形的四条边相等，对角相等）"], why: "$AD$ 和 $CD$、$\\angle A$ 和 $\\angle C$ 正好在要证全等的两个三角形里。" },
    { title: "由中点得到 $AE=CF$", work: ["$\\because E$、$F$ 分别是 $AB$、$BC$ 的中点","$\\therefore AE=\\dfrac{1}{2}AB$，$CF=\\dfrac{1}{2}BC$（中点的定义）","$\\because AB=BC$（第 1 步已得）","$\\therefore AE=CF$（相等线段的一半相等）"], why: "已经有一组边和一组角，还差夹这个角的另一组边。" },
    { title: "证全等，得到 $DE=DF$", work: ["在 $\\triangle ADE$ 和 $\\triangle CDF$ 中，","$\\begin{cases}AD=CD\\\\\\angle A=\\angle C\\\\AE=CF\\end{cases}$","$\\therefore\\triangle ADE\\cong\\triangle CDF$（SAS）","$\\therefore DE=DF$（全等三角形的对应边相等）"], why: "$\\angle A$ 夹在 $AD$、$AE$ 之间，$\\angle C$ 夹在 $CD$、$CF$ 之间，符合“边角边”。" }
  ],
  crux: 2,
  end: [3,"$\\therefore DE=DF$（全等三角形的对应边相等）"],
  pitfalls: ["直接写 $AE=CF$，不写“$AB=BC$，$E$、$F$ 是中点”，会因为缺少理由扣分。","全等的字母顺序写乱。$A$ 对 $C$，$D$ 对 $D$，$E$ 对 $F$，要写成 $\\triangle ADE\\cong\\triangle CDF$。"],
  summary: "证两条线段相等，先看它们分别在哪两个三角形里，再证这两个三角形全等。"
},
"18": {
  answer: "$\\dfrac{1}{m-1}$，当 $m=3$ 时，原式 $=\\dfrac{1}{2}$",
  knowledge: [
    { name: "分式的混合运算", content: "先算括号里的（通分），再把除法变成乘法（乘除式的倒数），分子分母能分解因式的先分解，再约分。" },
    { name: "完全平方公式", content: "$a^2-2ab+b^2=(a-b)^2$，用来把 $m^2-2m+1$ 写成 $(m-1)^2$。" }
  ],
  keys: [
    { q: "1 - 2 / (m + 1)", m: "把 $1$ 写成 $\\dfrac{m+1}{m+1}$ 才能相减。", at: [[1,"$1-\\dfrac{2}{m+1}=\\dfrac{m+1}{m+1}-\\dfrac{2}{m+1}$"]] },
    { q: "m² - 2m + 1", m: "是完全平方式，等于 $(m-1)^2$，能约分。", at: [[2,"$m^2-2m+1=(m-1)^2$"]] },
    { q: "m = 3", m: "化简完以后再代入，计算最少。", at: [[3,"$\\dfrac{1}{3-1}=\\dfrac{1}{2}$"]] },
    { goal: true, q: "先化简，再求值", m: "先把式子化到最简，再代入数，不能一上来就代。" }
  ],
  idea: "先算括号里的减法，再把除法变成乘法约分，最后代入求值。",
  steps: [
    { title: "算括号里的减法", work: ["$1-\\dfrac{2}{m+1}=\\dfrac{m+1}{m+1}-\\dfrac{2}{m+1}$（通分）","$=\\dfrac{m+1-2}{m+1}$（同分母相减，分母不变，分子相减）","$=\\dfrac{m-1}{m+1}$（合并 $1-2$）"], why: "有括号先算括号，分母统一后才能相减。" },
    { title: "除法变乘法，约分", work: ["$m^2-2m+1=(m-1)^2$（完全平方公式）","原式 $=\\dfrac{m-1}{m+1}\\div\\dfrac{(m-1)^2}{m+1}$","$=\\dfrac{m-1}{m+1}\\cdot\\dfrac{m+1}{(m-1)^2}$（除以一个分式，等于乘它的倒数）","$=\\dfrac{1}{m-1}$（约去 $m+1$ 和一个 $m-1$）"], why: "分解因式以后，相同的因式 $m-1$、$m+1$ 才看得出来，才能约分。" },
    { title: "代入 $m=3$", work: ["$\\dfrac{1}{3-1}=\\dfrac{1}{2}$（把 $m=3$ 代入 $\\dfrac{1}{m-1}$）"], why: "$m=3$ 时 $m+1$ 和 $m-1$ 都不为 $0$，可以代入。" }
  ],
  crux: 2,
  end: [3,"$\\dfrac{1}{3-1}=\\dfrac{1}{2}$"],
  check: "把 $m=3$ 直接代入原式：$1-\\dfrac{2}{4}=\\dfrac{1}{2}$，$\\dfrac{9-6+1}{4}=1$，$\\dfrac{1}{2}\\div1=\\dfrac{1}{2}$，结果一样。",
  pitfalls: ["把 $(m-1)$ 与 $(m-1)^2$ 全部约掉，得到 $1$。$(m-1)^2$ 里有两个 $m-1$，只能约掉一个。"],
  summary: "分式化简：括号通分，除变乘，分解因式，约分，最后代入。"
},
"19": {
  answer: "（1）$m\\leq\\dfrac{5}{4}$；（2）$m=0$",
  knowledge: [
    { name: "根的判别式", content: "$\\Delta=b^2-4ac$。方程有实数根，就是 $\\Delta\\geq0$（包括两个相等的根）。" },
    { name: "根与系数的关系", content: "$ax^2+bx+c=0$（$a\\neq0$）的两根是 $x_1$、$x_2$ 时，$x_1+x_2=-\\dfrac{b}{a}$，$x_1x_2=\\dfrac{c}{a}$。" }
  ],
  keys: [
    { q: "x² + (2m - 1)x + m² - 1 = 0", m: "$a=1$，$b=2m-1$，$c=m^2-1$，后面都要用。", at: [[1,"$a=1$，$b=2m-1$，$c=m^2-1$"],[2,"$x_1+x_2=-(2m-1)=1-2m$"]] },
    { q: "有实数根", m: "说明 $\\Delta\\geq0$，要带等号。第（2）问的 $m$ 也要符合这个范围。", at: [[1,"$\\Delta\\geq0$"],[3,"$m\\leq\\dfrac{5}{4}$"]] },
    { q: "(x₁ + 1)(x₂ + 1) = 1", m: "乘开以后出现 $x_1x_2$ 和 $x_1+x_2$，可以换成 $m$。", at: [[2,"$x_1x_2+(x_1+x_2)+1=1$"]] },
    { goal: true, q: "求实数 m 的值", m: "算出来的值还要和第（1）问的范围对照。" }
  ],
  idea: "第（1）问用判别式 $\\Delta\\geq0$ 求范围。第（2）问把已知等式乘开，换成关于 $m$ 的方程，解完用第（1）问的范围取舍。",
  steps: [
    { title: "第（1）问：用判别式求范围", work: ["$a=1$，$b=2m-1$，$c=m^2-1$","$\\Delta=(2m-1)^2-4(m^2-1)$（$\\Delta=b^2-4ac$）","$=4m^2-4m+1-4m^2+4$（去括号，$(2m-1)^2=4m^2-4m+1$）","$=5-4m$（合并同类项）","$\\because$ 方程有实数根，$\\therefore$ $\\Delta\\geq0$，即 $5-4m\\geq0$","$-4m\\geq-5$（移项）","$m\\leq\\dfrac{5}{4}$（两边都除以 $-4$，不等号方向改变）"], why: "“有实数根”没有说两个根不相等，所以判别式可以等于 $0$。" },
    { title: "第（2）问：换成关于 $m$ 的方程", work: ["$x_1+x_2=-(2m-1)=1-2m$（根与系数的关系）","$x_1x_2=m^2-1$（根与系数的关系）","$x_1x_2+(x_1+x_2)+1=1$（把 $(x_1+1)(x_2+1)=1$ 的左边乘开）","$(m^2-1)+(1-2m)+1=1$（代入上面两个式子）","$m^2-2m+1=1$（合并同类项）","$m^2-2m=0$（两边都减去 $1$）","$m(m-2)=0$（提公因式 $m$）","$m_1=0$，$m_2=2$（两个因式的积为 $0$，至少有一个是 $0$）"], why: "不用求出两个根。式子里只有两根的和与积，都能用 $m$ 表示。" },
    { title: "第（2）问：用范围取舍", work: ["由第（1）问，$m\\leq\\dfrac{5}{4}$。","$2>\\dfrac{5}{4}$，所以 $m=2$ 舍去；$0<\\dfrac{5}{4}$，符合。","$\\therefore m=0$"], why: "$m=2$ 时 $\\Delta=5-4\\times2=-3<0$，方程没有实数根，$x_1$、$x_2$ 就不存在。" }
  ],
  crux: 3,
  end: [3,"$\\therefore m=0$"],
  check: "$m=0$ 时方程是 $x^2-x-1=0$，两根的和是 $1$，积是 $-1$，$(x_1+1)(x_2+1)=-1+1+1=1$，成立。",
  pitfalls: ["第（2）问写 $m=0$ 或 $m=2$，忘了用第（1）问的范围舍去 $m=2$。","第（1）问两边除以 $-4$ 时，不等号方向没有改变，写成 $m\\geq\\dfrac{5}{4}$。"],
  summary: "含字母的一元二次方程，用根与系数的关系求出字母以后，一定要用 $\\Delta\\geq0$ 检查。"
},
"20": {
  answer: "（1）$\\triangle A_1B_1O_1$ 的顶点是 $A_1(-3,5)$、$B_1(0,2)$、$O_1(-4,2)$，顺次连接；（2）$2\\sqrt5$；（3）$\\triangle A_2B_2O_2$ 的顶点是 $A_2(3,-5)$、$B_2(0,-2)$、$O_2(4,-2)$，顺次连接",
  knowledge: [
    { name: "平移的坐标变化", content: "向左平移，横坐标减；向上平移，纵坐标加。先移动三个顶点，再连线。" },
    { name: "关于原点对称的点", content: "点 $(x,y)$ 关于原点的对称点是 $(-x,-y)$，横、纵坐标都变成相反数。" },
    { name: "平移的距离", content: "平移的距离等于任意一对对应点之间的线段长。" }
  ],
  keys: [
    { q: "A(1, 3)，B(4, 0)，O(0, 0)", m: "只要把这三个点移好，连起来就是整个三角形。", at: [[1,"$A(1,3)\\to A_1(1-4,\\ 3+2)$"]] },
    { q: "向左平移 4 个单位长度，再向上平移 2 个单位长度", m: "每个点的横坐标减 $4$，纵坐标加 $2$。", at: [[1,"横坐标减 $4$，纵坐标加 $2$"],[2,"$AC=4$，$A_1C=2$"]] },
    { q: "经过一次平移得到", m: "这次平移是沿 $A$ 到 $A_1$ 的方向直接走过去，距离就是 $AA_1$。", at: [[2,"平移的距离就是线段 $AA_1$ 的长"]] },
    { q: "关于点 O 成中心对称", m: "点 $O$ 是原点，横、纵坐标都变成相反数。", at: [[3,"横、纵坐标都变成相反数"]] }
  ],
  idea: "画图题都是先算三个顶点的新坐标，再描点、连线。平移距离用一对对应点和勾股定理求。",
  steps: [
    { title: "第（1）问：平移三个顶点", work: ["横坐标减 $4$，纵坐标加 $2$：","$A(1,3)\\to A_1(1-4,\\ 3+2)$，即 $A_1(-3,5)$","$B(4,0)\\to B_1(4-4,\\ 0+2)$，即 $B_1(0,2)$","$O(0,0)\\to O_1(0-4,\\ 0+2)$，即 $O_1(-4,2)$","描出这三个点，顺次连接，得到 $\\triangle A_1B_1O_1$（图中红色三角形）。"], why: "三角形由三个顶点决定，移动顶点就等于移动整个图形。" },
    { title: "第（2）问：求平移的距离", work: ["平移的距离就是线段 $AA_1$ 的长（对应点之间的距离）。","从 $A$ 水平向左走 $4$ 格到点 $C(-3,3)$，再向上走 $2$ 格到 $A_1$，所以 $AC=4$，$A_1C=2$。","$AA_1=\\sqrt{4^2+2^2}=\\sqrt{20}=2\\sqrt5$（在 $\\text{Rt}\\triangle ACA_1$ 中用勾股定理）"], why: "先左后上走的是两条直角边，一次平移走的是斜边。" },
    { title: "第（3）问：求对称点", work: ["点 $O$ 是原点，关于点 $O$ 对称时，横、纵坐标都变成相反数：","$A_1(-3,5)\\to A_2(3,-5)$","$B_1(0,2)\\to B_2(0,-2)$","$O_1(-4,2)\\to O_2(4,-2)$","描出这三个点，顺次连接，得到 $\\triangle A_2B_2O_2$（图中蓝色三角形）。"], why: "对称中心 $O$ 是每对对应点连线的中点，所以 $A_1$ 与 $A_2$ 在原点的两侧，距离相等。" }
  ],
  crux: 1,
  end: [2,"$AA_1=\\sqrt{4^2+2^2}=\\sqrt{20}=2\\sqrt5$"],
  pitfalls: ["第（2）问写成 $4+2=6$。$6$ 是先左后上走过的路，不是一次平移的距离。","第（3）问画成 $\\triangle ABO$ 关于 $O$ 的对称图形。题目要的是 $\\triangle A_1B_1O_1$ 的对称图形。"],
  summary: "画变换后的图形：算出每个顶点的新坐标，描点，再顺次连接。",
  figures: [
    { svg: "<svg viewBox=\"0 0 380 390\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"33.0\" y1=\"351.0\" x2=\"33.0\" y2=\"41.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"33.0\" y1=\"351.0\" x2=\"343.0\" y2=\"351.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"64.0\" y1=\"351.0\" x2=\"64.0\" y2=\"41.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"33.0\" y1=\"320.0\" x2=\"343.0\" y2=\"320.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"95.0\" y1=\"351.0\" x2=\"95.0\" y2=\"41.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"33.0\" y1=\"289.0\" x2=\"343.0\" y2=\"289.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"126.0\" y1=\"351.0\" x2=\"126.0\" y2=\"41.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"33.0\" y1=\"258.0\" x2=\"343.0\" y2=\"258.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"157.0\" y1=\"351.0\" x2=\"157.0\" y2=\"41.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"33.0\" y1=\"227.0\" x2=\"343.0\" y2=\"227.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"188.0\" y1=\"351.0\" x2=\"188.0\" y2=\"41.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"33.0\" y1=\"196.0\" x2=\"343.0\" y2=\"196.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"219.0\" y1=\"351.0\" x2=\"219.0\" y2=\"41.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"33.0\" y1=\"165.0\" x2=\"343.0\" y2=\"165.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"250.0\" y1=\"351.0\" x2=\"250.0\" y2=\"41.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"33.0\" y1=\"134.0\" x2=\"343.0\" y2=\"134.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"281.0\" y1=\"351.0\" x2=\"281.0\" y2=\"41.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"33.0\" y1=\"103.0\" x2=\"343.0\" y2=\"103.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"312.0\" y1=\"351.0\" x2=\"312.0\" y2=\"41.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"33.0\" y1=\"72.0\" x2=\"343.0\" y2=\"72.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"343.0\" y1=\"351.0\" x2=\"343.0\" y2=\"41.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"33.0\" y1=\"41.0\" x2=\"343.0\" y2=\"41.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"14.4\" y1=\"196.0\" x2=\"367.8\" y2=\"196.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"188.0\" y1=\"369.6\" x2=\"188.0\" y2=\"13.1\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M368.8 196.0 l-8 -3.5 v7 z\" fill=\"#1f2937\"/><path d=\"M188.0 12.1 l-3.5 8 h7 z\" fill=\"#1f2937\"/><text x=\"365.8\" y=\"214.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">x</text><text x=\"175.0\" y=\"21.1\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">y</text><polygon points=\"219.0,103.0 312.0,196.0 188.0,196.0\" fill=\"#1f2937\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"219.0,103.0 312.0,196.0 188.0,196.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><polygon points=\"95.0,41.0 188.0,134.0 64.0,134.0\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"95.0,41.0 188.0,134.0 64.0,134.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><polygon points=\"281.0,351.0 188.0,258.0 312.0,258.0\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"281.0,351.0 188.0,258.0 312.0,258.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><text x=\"229.0\" y=\"98.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">A</text><text x=\"314.0\" y=\"214.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">B</text><text x=\"178.0\" y=\"213.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">O</text><text x=\"93.0\" y=\"33.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#e11d48\" font-style=\"italic\">A<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">1</tspan></text><text x=\"199.0\" y=\"125.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#e11d48\" font-style=\"italic\">B<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">1</tspan></text><text x=\"54.0\" y=\"151.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#e11d48\" font-style=\"italic\">O<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">1</tspan></text><text x=\"285.0\" y=\"371.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#2563eb\" font-style=\"italic\">A<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">2</tspan></text><text x=\"173.0\" y=\"264.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#2563eb\" font-style=\"italic\">B<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">2</tspan></text><text x=\"326.0\" y=\"252.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#2563eb\" font-style=\"italic\">O<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">2</tspan></text></svg>", caption: "$\\triangle A_1B_1O_1$ 和 $\\triangle A_2B_2O_2$ 的位置", legend: [{"color":"#1f2937","style":"solid","label":"原来的 $\\triangle ABO$"},{"color":"#e11d48","style":"solid","label":"第（1）问的 $\\triangle A_1B_1O_1$"},{"color":"#2563eb","style":"solid","label":"第（3）问的 $\\triangle A_2B_2O_2$"}] }
  ]
},
"21": {
  answer: "（1）甲种图书单价 $60$ 元，乙种图书单价 $50$ 元；（2）共需要花费 $2160$ 元",
  knowledge: [
    { name: "列分式方程解应用题", content: "数量 $=$ 总价 $\\div$ 单价。设单价为未知数，用两种书的数量关系列方程，解完要检验。" }
  ],
  keys: [
    { q: "甲种图书总共花费 3600 元", m: "除以甲的单价，得到甲的本数。", at: [[1,"$\\dfrac{3600}{1.2x}$"]] },
    { q: "乙种图书总共花费 2000 元", m: "除以乙的单价，得到乙的本数。", at: [[1,"$\\dfrac{2000}{x}$"]] },
    { q: "甲种图书的单价是乙种图书单价的 1.2 倍", m: "设乙的单价是 $x$ 元，甲的单价就是 $1.2x$ 元。", at: [[1,"$1.2x$ 元"]] },
    { q: "甲种图书的数量比乙种图书多 20 本", m: "这是等量关系：甲的本数 $-$ 乙的本数 $=20$。", at: [[1,"$\\dfrac{3600}{1.2x}-\\dfrac{2000}{x}=20$"]] },
    { q: "全部按九折销售", m: "九折就是原价的 $0.9$ 倍，甲、乙两种都打折。", at: [[3,"$2400\\times0.9=2160$（元）"]] },
    { goal: true, q: "共需要花费多少元", m: "先算原价总和，再打九折。" }
  ],
  idea: "设乙的单价为 $x$ 元，用“总价 $\\div$ 单价”表示两种书的本数，再根据“多 $20$ 本”列方程。第（2）问用求出的单价算总价，再乘 $0.9$。",
  steps: [
    { title: "第（1）问：设未知数，列方程", work: ["设乙种图书的单价是 $x$ 元，则甲种图书的单价是 $1.2x$ 元。","甲种图书有 $\\dfrac{3600}{1.2x}$ 本，乙种图书有 $\\dfrac{2000}{x}$ 本（总价 $\\div$ 单价 $=$ 本数）。","$\\dfrac{3600}{1.2x}-\\dfrac{2000}{x}=20$（甲比乙多 $20$ 本）"], why: "甲的单价是用乙的单价说的，所以设乙的单价为 $x$ 更方便。" },
    { title: "第（1）问：解方程，检验", work: ["$\\dfrac{3000}{x}-\\dfrac{2000}{x}=20$（$3600\\div1.2=3000$）","$\\dfrac{1000}{x}=20$（同分母相减）","$20x=1000$（去分母，两边都乘 $x$）","$x=50$（两边都除以 $20$）","检验：$x=50$ 时，$1.2x=60\\neq0$，所以 $x=50$ 是原方程的解，也符合题意。","$1.2x=1.2\\times50=60$","答：甲种图书的单价是 $60$ 元，乙种图书的单价是 $50$ 元。"], why: "先把 $\\dfrac{3600}{1.2x}$ 约成 $\\dfrac{3000}{x}$，两个分母就一样了，计算简单。" },
    { title: "第（2）问：先算原价，再打九折", work: ["$60\\times15+50\\times30=900+1500=2400$（元）（甲 $15$ 本，乙 $30$ 本，按原价算）","$2400\\times0.9=2160$（元）（全部按九折）","答：共需要花费 $2160$ 元。"], why: "两种书的折扣相同，可以把原价加起来一起打折。" }
  ],
  crux: 1,
  end: [3,"$2400\\times0.9=2160$（元）"],
  check: "甲有 $3600\\div60=60$ 本，乙有 $2000\\div50=40$ 本，$60-40=20$ 本，符合题意。",
  pitfalls: ["解出方程后没有写检验。分式方程的应用题要检验，漏写会扣分。","把 $x=50$ 当成甲的单价。$x$ 设的是乙的单价，甲的单价还要乘 $1.2$。"],
  summary: "买东西的分式方程：设单价，用“总价 $\\div$ 单价”表示数量，再用数量关系列方程。"
},
"22": {
  answer: "（1）$(52-2x)$，$14\\leq x<26$；（2）$AB$ 的长度是 $16$ 米",
  knowledge: [
    { name: "用方程解面积问题", content: "先用未知数表示矩形的长和宽，再用“长 × 宽 = 面积”列一元二次方程。解出的值要符合实际限制。" }
  ],
  keys: [
    { q: "墙的最大可利用长度为 24 米", m: "靠墙的一边和 $BC$ 相等，所以 $BC$ 不能超过 $24$ 米。", at: [[2,"$52-2x\\leq24$"]] },
    { q: "用 50 米隔栏绳作为另三边", m: "绳子只围三边：左边、$BC$、右边。", at: [[1,"$(x-1)+BC+(x-1)=50$"]] },
    { q: "两边空出两个各为 1 米的出入口", m: "左右两边各有 $1$ 米不用绳子，每边只用 $(x-1)$ 米绳子。", at: [[1,"$(x-1)$ 米"]] },
    { q: "面积为 320 平方米", m: "$AB\\times BC=320$。", at: [[3,"$x(52-2x)=320$"]] },
    { goal: true, q: "AB 的长度多少米", m: "解出两个 $x$ 以后，要用第（1）问的范围挑选。" }
  ],
  idea: "先看绳子用在哪里，表示出 $BC$；再由墙长求出 $x$ 的范围。第（2）问用面积列方程，解完按范围取舍。",
  steps: [
    { title: "第（1）问：表示 $BC$", work: ["左边 $AB=x$ 米，其中 $1$ 米是出入口，用绳 $(x-1)$ 米；右边和 $AB$ 一样长，也用绳 $(x-1)$ 米。","$(x-1)+BC+(x-1)=50$（三边用的绳子一共 $50$ 米）","$BC=50-2(x-1)$（两个 $(x-1)$ 合成 $2(x-1)$，移到右边）","$BC=52-2x$（去括号、合并）"], why: "出入口不用绳子，但它是矩形边长的一部分，所以每边的绳子比 $x$ 少 $1$ 米。" },
    { title: "第（1）问：求 $x$ 的范围", work: ["$52-2x\\leq24$（$BC$ 不能比墙长）","$-2x\\leq-28$（移项）","$x\\geq14$（两边都除以 $-2$，不等号方向改变）","$52-2x>0$（$BC$ 的长是正数）","$-2x>-52$（移项）","$x<26$（两边都除以 $-2$，不等号方向改变）","$\\therefore14\\leq x<26$"], why: "$BC$ 有两头的限制：不能超过墙长 $24$ 米，也不能是 $0$ 或负数。" },
    { title: "第（2）问：列方程，求解，取舍", work: ["$x(52-2x)=320$（矩形的面积 $=AB\\times BC$）","$52x-2x^2=320$（去括号）","$-2x^2+52x-320=0$（把 $320$ 移到左边）","$x^2-26x+160=0$（两边都除以 $-2$）","$(x-10)(x-16)=0$（十字相乘，$(-10)\\times(-16)=160$，$(-10)+(-16)=-26$）","$x_1=10$，$x_2=16$","$x=10$ 不在 $14\\leq x<26$ 内，舍去。","答：$AB$ 的长度是 $16$ 米。"], why: "$x=10$ 时，$BC=52-20=32$ 米，比墙的 $24$ 米还长，围不成。" }
  ],
  crux: 1,
  end: [3,"$AB$ 的长度是 $16$ 米"],
  check: "$AB=16$ 时，$BC=52-32=20$ 米，不超过 $24$ 米；用绳 $15+20+15=50$ 米，面积 $16\\times20=320$ 平方米，都符合。",
  pitfalls: ["忘了出入口，写成 $BC=50-2x$。两个出入口共省下 $2$ 米绳子，应是 $52-2x$。","第（2）问两个解都写上，没有用墙长 $24$ 米舍去 $x=10$。"],
  summary: "靠墙围矩形：先看清绳子围哪几边、出入口在哪里，再列方程，最后用墙长检查答案。"
},
"23": {
  answer: "（1）$(x-1)^4$；（2）$(x+3)^4$；（3）$n_1=-1$，$n_2=-2$",
  knowledge: [
    { name: "换元法", content: "式子里反复出现同一部分时，用一个新字母代替这一部分，式子变短，做完以后再换回来。" },
    { name: "完全平方公式", content: "$a^2\\pm2ab+b^2=(a\\pm b)^2$。因式分解要分到不能再分为止。" },
    { name: "平方的非负性", content: "任何实数的平方都大于或等于 $0$，所以 $t^2+1$ 在 $t=0$ 时最小。" }
  ],
  keys: [
    { q: "结果均不彻底", m: "$(x^2-2x+1)^2$ 的括号里还能再分解。", at: [[1,"$x^2-2x+1=(x-1)^2$"]] },
    { q: "(x² + 6x + 2)(x² + 6x + 16) + 49", m: "两个括号都有 $x^2+6x$，后面的数 $2$ 和 $16$ 的平均数是 $9$，所以把 $x^2+6x+9$ 设成 $t$。", at: [[2,"设 $x^2+6x+9=t$"]] },
    { q: "(n² + 3n)(n² + 3n + 4) + 5", m: "两个括号都有 $n^2+3n$，后面的数 $0$ 和 $4$ 的平均数是 $2$，所以把 $n^2+3n+2$ 设成 $t$。", at: [[3,"设 $n^2+3n+2=t$"]] },
    { q: "取得最小值", m: "化成“平方 $+$ 常数”，平方等于 $0$ 时最小。", at: [[3,"$t^2\\geq0$"]] },
    { goal: true, q: "求 n 的值", m: "让平方里面的式子等于 $0$，解一元二次方程。" }
  ],
  idea: "第（1）问把例题的结果继续分解。第（2）（3）问用例题的“均值换元”：把两个括号里的式子相加，再除以 $2$，得到的式子设为 $t$。第（3）问化成 $t^2+1$ 以后，看 $t$ 是多少时最小。",
  steps: [
    { title: "第（1）问：继续分解", work: ["$x^2-2x+1=(x-1)^2$（完全平方公式）","$\\therefore(x^2-2x+1)^2=[(x-1)^2]^2=(x-1)^4$（幂的乘方，指数相乘）"], why: "因式分解要分到底，括号里的 $x^2-2x+1$ 还是完全平方式。" },
    { title: "第（2）问：均值换元", work: ["设 $x^2+6x+9=t$，则 $x^2+6x+2=t-7$，$x^2+6x+16=t+7$。","原式 $=(t-7)(t+7)+49$","$=t^2-49+49$（平方差公式）","$=t^2$","$=(x^2+6x+9)^2$（把 $t$ 换回来）","$=[(x+3)^2]^2=(x+3)^4$（完全平方公式）"], why: "$2$ 和 $16$ 的平均数是 $(2+16)\\div2=9$，设中间的式子为 $t$，两个括号就成了 $t-7$ 和 $t+7$，能用平方差公式。" },
    { title: "第（3）问：化成平方加常数，求最小值", work: ["设 $n^2+3n+2=t$，则 $n^2+3n=t-2$，$n^2+3n+4=t+2$。","原式 $=(t-2)(t+2)+5$","$=t^2-4+5=t^2+1$（平方差公式）","$\\because$ $t^2\\geq0$，$\\therefore t=0$ 时原式最小。","$n^2+3n+2=0$（把 $t$ 换回来）","$(n+1)(n+2)=0$（十字相乘，$1\\times2=2$，$1+2=3$）","$\\therefore n_1=-1$，$n_2=-2$"], why: "式子乘开以后有 $n^4$，直接看不出最小值。换成 $t^2+1$ 以后，只要平方最小就行。" }
  ],
  crux: 2,
  end: [3,"$\\therefore n_1=-1$，$n_2=-2$"],
  check: "把 $n=-1$ 代入：$n^2+3n=1-3=-2$，原式 $=(-2)\\times2+5=1$；$n=-2$ 时，$n^2+3n=4-6=-2$，原式也是 $1$。都等于最小值 $1$。",
  pitfalls: ["第（2）问只写到 $(x^2+6x+9)^2$ 就停，分解不彻底，会扣分。","第（3）问求出 $t=0$ 就当成 $n=0$。$t$ 是换元用的字母，要换回 $n$ 再解方程。"],
  summary: "两个括号里有相同部分时，设中间的式子为一个字母，用平方差公式化简，最后换回来并分解彻底。"
},
"24": {
  answer: "（1）$y=-\\dfrac{4}{3}x+4$；（2）点 $D$ 的坐标是 $\\left(-\\dfrac{3}{4},\\dfrac{1}{2}\\right)$ 或 $(0,-1)$；（3）$\\triangle AMN$ 的面积是定值 $27$",
  knowledge: [
    { name: "待定系数法", content: "设直线为 $y=kx+b$，把两个点的坐标代入，解出 $k$ 和 $b$。" },
    { name: "平行四边形与平移", content: "平行四边形 $CPDQ$ 中，从 $C$ 到 $P$ 的平移和从 $Q$ 到 $D$ 的平移相同，用来求第四个顶点的坐标。" },
    { name: "中点坐标", content: "线段中点的横坐标是两个端点横坐标的平均数，纵坐标也一样。" },
    { name: "两条直线平行", content: "两条直线平行时，它们的 $k$ 值相等。" }
  ],
  keys: [
    { q: "A 点坐标为 (3, 0)，B 点坐标为 (0, 4)", m: "代入 $y=kx+b$ 求直线；$C$ 是 $AB$ 的中点，也用这两个点求。", at: [[1,"$b=4$"],[2,"$C\\left(\\dfrac{3}{2},2\\right)$"]] },
    { q: "BP = 2OQ", m: "设 $OQ=m$，则 $BP=2m$，$P$、$Q$、$D$ 的坐标都能用 $m$ 表示。", at: [[2,"$BP=2m$"]] },
    { q: "其中一条坐标轴将平行四边形 CPDQ 的面积分成 1∶3 的两部分", m: "可能是 $y$ 轴，也可能是 $x$ 轴，要分两种情况；小的一块占总面积的 $\\dfrac{1}{4}$。", at: [[3,"$S_{\\triangle PDK}=\\dfrac{1}{4}S_{\\text{四边形}CPDQ}$"],[4,"$S_{\\triangle QDH}=\\dfrac{1}{4}S_{\\text{四边形}CPDQ}$"]] },
    { q: "点 F 的坐标为 (t, t² - 9)（-3 < t < 3）", m: "$t^2-9=(t+3)(t-3)$，两边能同时除以 $t-3$ 或 $t+3$；$-3<t<3$ 保证 $t-3$、$t+3$ 都不等于 $0$。", at: [[5,"$(t-3)k_1=t^2-9=(t+3)(t-3)$"],[5,"$t-3\\neq0$"],[6,"$(t+3)k_2=(t+3)(t-3)$"],[6,"$t+3\\neq0$"],[7,"$-3<t<3$"]] },
    { q: "AN ∥ EF", m: "两条直线的 $k$ 值相等，知道 $EF$ 就能写出 $AN$。", at: [[6,"$\\because AN\\parallel EF$"]] },
    { goal: true, q: "△AMN 的面积是否为定值", m: "用 $t$ 表示 $MN$，看 $t$ 能不能消掉。" }
  ],
  idea: "第（1）问代入两点求直线。第（2）问设 $OQ=m$，用 $m$ 表示各点；$y$ 轴过顶点 $P$，$x$ 轴过顶点 $Q$；要分成 $1:3$，就要 $y$ 轴过 $DQ$ 的中点，或者 $x$ 轴过 $PD$ 的中点。第（3）问用 $t$ 表示 $M$、$N$ 的坐标，算出 $MN$ 的长。",
  steps: [
    { title: "第（1）问：求直线 $AB$", work: ["设直线 $AB$ 的表达式为 $y=kx+b$（$k\\neq0$）。","$b=4$（把 $B(0,4)$ 代入）","$3k+4=0$（把 $A(3,0)$ 和 $b=4$ 代入）","$3k=-4$（移项）","$k=-\\dfrac{4}{3}$（两边都除以 $3$）","$\\therefore$ 直线 $AB$ 的表达式为 $y=-\\dfrac{4}{3}x+4$。"], why: "$B$ 在 $y$ 轴上，代入它可以直接得到 $b$。" },
    { title: "第（2）问：用 $m$ 表示各点的坐标", work: ["$C\\left(\\dfrac{3}{2},2\\right)$（$C$ 是 $AB$ 的中点，横坐标 $\\dfrac{3+0}{2}$，纵坐标 $\\dfrac{0+4}{2}$）","设 $OQ=m$，则 $BP=2m$，$OP=OB-BP=4-2m$。","$P$ 在线段 $OB$ 上，所以 $0\\leq m\\leq2$。$m=0$ 或 $m=2$ 时，对角线 $PQ$ 在坐标轴上，面积被分成 $1:1$，不合要求，所以 $0<m<2$。","$Q(m,0)$，$P(0,4-2m)$","从 $C$ 到 $P$：横坐标减 $\\dfrac{3}{2}$，纵坐标加 $(4-2m)-2=2-2m$。","从 $Q$ 到 $D$ 的平移与从 $C$ 到 $P$ 的平移相同（平行四边形 $CPDQ$ 中，$CP$ 与 $QD$ 平行且相等）","$\\therefore D\\left(m-\\dfrac{3}{2},\\ 2-2m\\right)$"], why: "$D$ 是随 $P$、$Q$ 动的点，先用一个字母把它的坐标写出来，后面才能列方程。" },
    { title: "第（2）问：情况一，$y$ 轴把面积分成 $1:3$", work: ["$y$ 轴经过顶点 $P$。$C$、$Q$ 都在 $y$ 轴右侧，要把平行四边形分成两块，点 $D$ 就要在 $y$ 轴左侧，所以 $y$ 轴与边 $DQ$ 相交，设交点为 $K$（见图解 1）。","连接 $PQ$（图解 1 中蓝色虚线），$S_{\\triangle PDQ}=\\dfrac{1}{2}S_{\\text{四边形}CPDQ}$（对角线把平行四边形分成全等的两半）","$\\triangle PDK$ 在 $\\triangle PDQ$ 里面，不到总面积的一半，是小的一块。","$\\therefore$ $S_{\\triangle PDK}=\\dfrac{1}{4}S_{\\text{四边形}CPDQ}$（小的一块占 $1+3=4$ 份中的 $1$ 份）","$\\therefore S_{\\triangle PDK}=\\dfrac{1}{2}S_{\\triangle PDQ}$（$\\dfrac{1}{4}$ 是 $\\dfrac{1}{2}$ 的一半）","$\\therefore DK=\\dfrac{1}{2}DQ$，$K$ 是 $DQ$ 的中点（两个三角形从 $P$ 作的高相同，面积的比等于底边的比）","$\\left(m-\\dfrac{3}{2}\\right)+m=0$（中点 $K$ 的横坐标是 $D$、$Q$ 横坐标的平均数；$K$ 在 $y$ 轴上，平均数是 $0$，所以 $D$、$Q$ 的横坐标之和为 $0$）","$m=\\dfrac{3}{4}$（$2m=\\dfrac{3}{2}$，两边都除以 $2$）","把 $m=\\dfrac{3}{4}$ 代入 $D$ 的坐标：$\\dfrac{3}{4}-\\dfrac{3}{2}=-\\dfrac{3}{4}$，$2-2\\times\\dfrac{3}{4}=\\dfrac{1}{2}$。","$\\therefore D\\left(-\\dfrac{3}{4},\\dfrac{1}{2}\\right)$"], why: "过顶点 $P$ 的线切下来的是三角形。先和“一半”比，就能看出交点是中点。" },
    { title: "第（2）问：情况二，$x$ 轴把面积分成 $1:3$", work: ["$x$ 轴经过顶点 $Q$。$C$、$P$ 都在 $x$ 轴上方，要把平行四边形分成两块，点 $D$ 就要在 $x$ 轴下方，所以 $x$ 轴与边 $PD$ 相交，设交点为 $H$（见图解 2）。","$\\triangle QDH$ 在 $\\triangle PDQ$ 里面，是小的一块。","$\\therefore$ $S_{\\triangle QDH}=\\dfrac{1}{4}S_{\\text{四边形}CPDQ}$，又 $S_{\\triangle PDQ}=\\dfrac{1}{2}S_{\\text{四边形}CPDQ}$（$PQ$ 是对角线，图解 2 中蓝色虚线）","$\\therefore S_{\\triangle QDH}=\\dfrac{1}{2}S_{\\triangle PDQ}$，$H$ 是 $PD$ 的中点（两个三角形从 $Q$ 作的高相同，面积的比等于底边的比）","$(4-2m)+(2-2m)=0$（中点 $H$ 的纵坐标是 $P$、$D$ 纵坐标的平均数；$H$ 在 $x$ 轴上，平均数是 $0$，所以 $P$、$D$ 的纵坐标之和为 $0$）","$m=\\dfrac{3}{2}$（$4m=6$，两边都除以 $4$）","把 $m=\\dfrac{3}{2}$ 代入 $D$ 的坐标：$\\dfrac{3}{2}-\\dfrac{3}{2}=0$，$2-2\\times\\dfrac{3}{2}=-1$。","$\\therefore D(0,-1)$","$\\dfrac{3}{4}$ 和 $\\dfrac{3}{2}$ 都在 $0<m<2$ 内，所以点 $D$ 的坐标是 $\\left(-\\dfrac{3}{4},\\dfrac{1}{2}\\right)$ 或 $(0,-1)$。"], why: "题目说“其中一条坐标轴”，没有说是哪一条，两条都要算。" },
    { title: "第（3）问：求点 $M$ 的坐标", work: ["设直线 $AF$ 的表达式为 $y=k_1x+b_1$。","$3k_1+b_1=0$（把 $A(3,0)$ 代入）","$tk_1+b_1=t^2-9$（把 $F(t,t^2-9)$ 代入）","$(t-3)k_1=t^2-9=(t+3)(t-3)$（用第二个式子减第一个式子，消去 $b_1$；右边用平方差公式）","$k_1=t+3$（$t<3$，$t-3\\neq0$，两边都除以 $t-3$）","$b_1=-3k_1=-3t-9$（由 $3k_1+b_1=0$ 移项，再代入 $k_1=t+3$）","$\\therefore M(0,-3t-9)$（$M$ 是直线 $AF$ 与 $y$ 轴的交点，纵坐标就是 $b_1$）"], why: "$\\triangle AMN$ 的边 $MN$ 在 $y$ 轴上，只要知道 $M$、$N$ 的纵坐标就能求 $MN$。" },
    { title: "第（3）问：求点 $N$ 的坐标", work: ["设直线 $EF$ 的表达式为 $y=k_2x+b_2$。","$-3k_2+b_2=0$（把 $E(-3,0)$ 代入）","$tk_2+b_2=t^2-9$（把 $F(t,t^2-9)$ 代入）","$(t+3)k_2=(t+3)(t-3)$（用第二个式子减第一个式子，消去 $b_2$；右边 $t^2-9$ 用平方差公式）","$k_2=t-3$（$t>-3$，$t+3\\neq0$，两边都除以 $t+3$）","$\\because AN\\parallel EF$，$\\therefore$ 设直线 $AN$ 的表达式为 $y=(t-3)x+b_3$（两直线平行，$k$ 值相等）","$3(t-3)+b_3=0$（把 $A(3,0)$ 代入）","$b_3=9-3t$（移项、去括号）","$\\therefore N(0,9-3t)$（$N$ 是直线 $AN$ 与 $y$ 轴的交点）"], why: "$AN$ 只知道一个点 $A$，还缺方向；平行正好说明它的方向和 $EF$ 一样。" },
    { title: "第（3）问：求面积", work: ["$MN=(9-3t)-(-3t-9)=18$（$-3<t<3$ 时，$9-3t>0$，$-3t-9<0$，所以 $N$ 在 $M$ 上方，用 $N$ 的纵坐标减 $M$ 的纵坐标）","$OA=3$，$OA\\perp MN$（$x$ 轴与 $y$ 轴垂直）","$S_{\\triangle AMN}=\\dfrac{1}{2}\\times MN\\times OA=\\dfrac{1}{2}\\times18\\times3=27$","$\\therefore\\triangle AMN$ 的面积是定值 $27$。"], why: "$-3t$ 和 $+3t$ 抵消了，$MN$ 与 $t$ 无关，所以面积不变。" }
  ],
  crux: 3,
  end: [7,"$S_{\\triangle AMN}=\\dfrac{1}{2}\\times MN\\times OA=\\dfrac{1}{2}\\times18\\times3=27$"],
  check: "第（3）问取 $t=0$ 试一试：$F(0,-9)$ 在 $y$ 轴上，$M$ 就是 $(0,-9)$，$N(0,9)$，$MN=18$，面积也是 $27$。",
  pitfalls: ["第（2）问只算 $y$ 轴一种情况，漏掉 $D(0,-1)$。","第（3）问取一个 $t$ 的值算出 $27$ 就下结论。这只说明一种情况，要用字母 $t$ 推出来才算证明。"],
  summary: "动点题先用一个字母表示所有点的坐标；求定值时，算到字母全部抵消为止。",
  figures: [
    { svg: "<svg viewBox=\"0 0 400 390\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"103.6\" y1=\"35.5\" x2=\"329.9\" y2=\"337.2\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><polygon points=\"116.0,145.0 69.5,269.0 116.0,284.5\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"23.0\" y1=\"300.0\" x2=\"382.6\" y2=\"300.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"116.0\" y1=\"349.6\" x2=\"116.0\" y2=\"5.5\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M383.6 300.0 l-8 -3.5 v7 z\" fill=\"#1f2937\"/><path d=\"M116.0 4.5 l-3.5 8 h7 z\" fill=\"#1f2937\"/><text x=\"380.6\" y=\"318.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">x</text><text x=\"103.0\" y=\"13.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">y</text><polygon points=\"209.0,176.0 116.0,145.0 69.5,269.0 162.5,300.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><line x1=\"116.0\" y1=\"145.0\" x2=\"162.5\" y2=\"300.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><circle cx=\"116.0\" cy=\"284.5\" r=\"2.6\" fill=\"#e11d48\"/><line x1=\"116.0\" y1=\"145.0\" x2=\"116.0\" y2=\"284.5\" stroke=\"#e11d48\" stroke-width=\"2.4\"/><text x=\"129.0\" y=\"50.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">B</text><text x=\"306.0\" y=\"291.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">A</text><text x=\"221.0\" y=\"173.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">C</text><text x=\"104.0\" y=\"145.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">P</text><text x=\"57.5\" y=\"275.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">D</text><text x=\"168.5\" y=\"318.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">Q</text><text x=\"130.0\" y=\"281.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">K</text><text x=\"106.0\" y=\"317.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">O</text></svg>", caption: "图解 1　情况一：$y$ 轴过 $DQ$ 的中点 $K$", legend: [{"color":"#e11d48","style":"fill","label":"$\\triangle PDK$，占总面积的 $\\dfrac{1}{4}$"},{"color":"#2563eb","style":"dash","label":"对角线 $PQ$"},{"color":"#e11d48","style":"solid","label":"$y$ 轴在平行四边形内的一段 $PK$"}] },
    { svg: "<svg viewBox=\"0 0 400 390\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"103.6\" y1=\"33.5\" x2=\"329.9\" y2=\"335.2\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><polygon points=\"209.0,298.0 116.0,360.0 116.0,298.0\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"47.8\" y1=\"298.0\" x2=\"382.6\" y2=\"298.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"116.0\" y1=\"384.8\" x2=\"116.0\" y2=\"12.8\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M383.6 298.0 l-8 -3.5 v7 z\" fill=\"#1f2937\"/><path d=\"M116.0 11.8 l-3.5 8 h7 z\" fill=\"#1f2937\"/><text x=\"380.6\" y=\"316.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">x</text><text x=\"103.0\" y=\"20.8\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">y</text><polygon points=\"209.0,174.0 116.0,236.0 116.0,360.0 209.0,298.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><line x1=\"116.0\" y1=\"236.0\" x2=\"209.0\" y2=\"298.0\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><circle cx=\"116.0\" cy=\"298.0\" r=\"2.6\" fill=\"#e11d48\"/><line x1=\"209.0\" y1=\"298.0\" x2=\"116.0\" y2=\"298.0\" stroke=\"#e11d48\" stroke-width=\"2.4\"/><text x=\"129.0\" y=\"48.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">B</text><text x=\"306.0\" y=\"289.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">A</text><text x=\"221.0\" y=\"171.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">C</text><text x=\"104.0\" y=\"236.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">P</text><text x=\"104.0\" y=\"368.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">D</text><text x=\"217.0\" y=\"316.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">Q</text><text x=\"94.0\" y=\"292.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">H(O)</text></svg>", caption: "图解 2　情况二：$x$ 轴过 $PD$ 的中点 $H$，此时 $H$ 就是原点 $O$", legend: [{"color":"#e11d48","style":"fill","label":"$\\triangle QDH$，占总面积的 $\\dfrac{1}{4}$"},{"color":"#2563eb","style":"dash","label":"对角线 $PQ$"},{"color":"#e11d48","style":"solid","label":"$x$ 轴在平行四边形内的一段 $QH$"}] },
    { svg: "<svg viewBox=\"0 0 360 400\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"224.0,146.0 170.0,362.0 170.0,38.0\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"53.0\" y1=\"146.0\" x2=\"314.0\" y2=\"146.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"170.0\" y1=\"385.4\" x2=\"170.0\" y2=\"9.2\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M315.0 146.0 l-8 -3.5 v7 z\" fill=\"#1f2937\"/><path d=\"M170.0 8.2 l-3.5 8 h7 z\" fill=\"#1f2937\"/><text x=\"312.0\" y=\"164.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">x</text><text x=\"157.0\" y=\"17.2\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">y</text><line x1=\"116.0\" y1=\"146.0\" x2=\"188.0\" y2=\"290.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"224.0\" y1=\"146.0\" x2=\"170.0\" y2=\"362.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"224.0\" y1=\"146.0\" x2=\"170.0\" y2=\"38.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"170.0\" y1=\"362.0\" x2=\"170.0\" y2=\"38.0\" stroke=\"#e11d48\" stroke-width=\"2.4\"/><line x1=\"170.0\" y1=\"146.0\" x2=\"224.0\" y2=\"146.0\" stroke=\"#2563eb\" stroke-width=\"2.4\"/><text x=\"108.0\" y=\"139.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">E</text><text x=\"234.0\" y=\"139.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">A</text><text x=\"202.0\" y=\"298.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">F</text><text x=\"157.0\" y=\"367.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">M</text><text x=\"158.0\" y=\"40.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">N</text><text x=\"160.0\" y=\"163.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">O</text></svg>", caption: "图解 3　第（3）问，画的是 $t=1$ 的情形", legend: [{"color":"#e11d48","style":"solid","label":"底边 $MN$，长 $18$"},{"color":"#2563eb","style":"solid","label":"高 $OA$，长 $3$"},{"color":"#e11d48","style":"fill","label":"要求面积的 $\\triangle AMN$"}] }
  ]
},
"25": {
  answer: "（1）$AC=EC$，$AC\\perp EC$；（2）点 $E$ 到直线 $AC$ 的距离是 $\\dfrac{16\\sqrt5}{5}$；（3）点 $M$ 是 $AE$ 的中点",
  knowledge: [
    { name: "等腰三角形三线合一", content: "等腰三角形底边上的高，也是底边上的中线和顶角的平分线。有等腰和垂直时用。" },
    { name: "等面积法", content: "同一个三角形用两条不同的底和高算面积，结果相等。求一条高的长度时用。" },
    { name: "角角边（AAS）", content: "两个角和其中一个角的对边分别相等的两个三角形全等。证中点时，常作平行线构造全等。" }
  ],
  keys: [
    { q: "矩形 ABCG 与矩形 CDEF 全等", m: "对应边相等，每个角都是 $90^\\circ$，对角线 $AC$ 和 $CE$ 相等。", at: [[1,"$\\angle B=\\angle D=90^\\circ$"],[2,"$\\angle CFE=90^\\circ$"],[4,"$\\angle CDE=\\angle AGC=90^\\circ$"]] },
    { q: "AB = CD = 4，BC = DE = 8", m: "用来证全等，也用来算对角线的长。", at: [[1,"$AB=CD$，$BC=DE$"],[3,"$AC=\\sqrt{4^2+8^2}=\\sqrt{80}=4\\sqrt5$"],[4,"$\\because CG=AB=4$，$CD=4$"],[5,"$DE=8$"]] },
    { q: "当点 A，F，E 在同一条直线上时", m: "$\\angle CFE=90^\\circ$ 就变成 $CF\\perp AE$，$CF$ 是 $\\triangle ACE$ 的高。", at: [[2,"$\\because A$、$F$、$E$ 在同一条直线上"]] },
    { q: "点 E 到直线 AC 的距离", m: "就是从 $E$ 向 $AC$ 作的垂线段的长，是 $\\triangle ACE$ 的另一条高。", at: [[3,"过点 $E$ 作 $EH\\perp AC$ 于点 $H$"]] },
    { goal: true, q: "证明点 M 是 AE 的中点", m: "证 $AM=EM$，要找分别含有 $AM$、$EM$ 的两个全等三角形。" }
  ],
  idea: "第（1）问证两个直角三角形全等。第（2）问先由等腰三角形得到 $AE$ 的长，再用等面积法求高。第（3）问过点 $A$ 作 $DE$ 的平行线，造出和 $\\triangle EDM$ 全等的三角形。",
  steps: [
    { title: "第（1）问：证 $AC=EC$，$AC\\perp EC$", work: ["在 $\\triangle ABC$ 和 $\\triangle CDE$ 中，$AB=CD$，$BC=DE$，$\\angle B=\\angle D=90^\\circ$（矩形的角是直角）","$\\therefore\\triangle ABC\\cong\\triangle CDE$（SAS）","$\\therefore AC=EC$，$\\angle ACB=\\angle CED$（全等三角形的对应边、对应角相等）","$\\because\\angle CED+\\angle ECD=90^\\circ$（直角三角形的两个锐角互余）","$\\therefore\\angle ACB+\\angle ECD=90^\\circ$（把 $\\angle CED$ 换成 $\\angle ACB$）","$\\therefore\\angle ACE=180^\\circ-90^\\circ=90^\\circ$（$B$、$C$、$D$ 在同一条直线上，三个角合成平角）","$\\therefore AC\\perp EC$（垂直的定义）"], why: "$AC$、$EC$ 分别是两个直角三角形的斜边，两条直角边又对应相等，先证全等。" },
    { title: "第（2）问：求 $AE$ 的长", work: ["$AC=EC$（旋转不改变线段的长，第（1）问得到的 $AC=EC$ 仍成立）","$\\angle CFE=90^\\circ$（矩形 $CDEF$ 的角是直角）","$\\because A$、$F$、$E$ 在同一条直线上，$\\therefore CF\\perp AE$","$\\therefore AF=EF$（等腰三角形底边上的高也是底边上的中线）","$\\because EF=CD=4$（矩形的对边相等），$\\therefore AE=2EF=8$"], why: "三点共线把矩形的直角变成了 $\\triangle ACE$ 底边上的高，又有两边相等，就想到三线合一。" },
    { title: "第（2）问：用等面积法求距离", work: ["过点 $E$ 作 $EH\\perp AC$ 于点 $H$（图解 1 中红色虚线），$EH$ 的长就是所求的距离。","$AC=\\sqrt{4^2+8^2}=\\sqrt{80}=4\\sqrt5$（在 $\\text{Rt}\\triangle ABC$ 中用勾股定理）","$CF=DE=8$（矩形的对边相等）","$\\dfrac{1}{2}AC\\cdot EH=\\dfrac{1}{2}AE\\cdot CF$（都是 $\\triangle ACE$ 的面积）","$4\\sqrt5\\cdot EH=8\\times8$（两边都乘 $2$，代入 $AC=4\\sqrt5$，$AE=8$，$CF=8$）","$EH=\\dfrac{64}{4\\sqrt5}=\\dfrac{16}{\\sqrt5}=\\dfrac{16\\sqrt5}{5}$（两边都除以 $4\\sqrt5$，再分母有理化）"], why: "$\\triangle ACE$ 的底 $AE$ 和高 $CF$ 都知道，面积就知道；换成以 $AC$ 为底，就能求出 $EH$。" },
    { title: "第（3）问：作平行线，找相等的角", work: ["过点 $A$ 作 $AH\\parallel DE$，交 $DM$ 的延长线于点 $H$（图解 2 中红色虚线，这里的 $H$ 与第（2）问的 $H$ 无关）。","$\\because CG=AB=4$，$CD=4$，$\\therefore CG=CD$","$\\therefore\\angle CDG=\\angle CGD$（等边对等角，图解 2 中绿色的角）","$\\angle CDE=\\angle AGC=90^\\circ$（矩形的角是直角）","$\\therefore\\angle EDM=90^\\circ-\\angle CDG$（$\\angle CDE$ 由 $\\angle CDG$ 和 $\\angle EDM$ 组成）","$\\angle AGH=180^\\circ-90^\\circ-\\angle CGD=90^\\circ-\\angle CGD$（$D$、$G$、$H$ 在同一条直线上，$\\angle AGH$、$\\angle AGC$、$\\angle CGD$ 合成平角）","$\\therefore\\angle EDM=\\angle AGH$（等角的余角相等）"], why: "要证 $M$ 是中点，就在 $A$ 这边造一个三角形和 $\\triangle EDM$ 全等。作平行线能带来相等的角。" },
    { title: "第（3）问：证全等", work: ["$\\because AH\\parallel DE$，$\\therefore\\angle H=\\angle EDM$（两直线平行，内错角相等）","$\\therefore\\angle H=\\angle AGH$（都等于 $\\angle EDM$）","$\\therefore AH=AG$（等角对等边）","$\\because AG=BC=8$，$DE=8$，$\\therefore AH=DE$","在 $\\triangle AHM$ 和 $\\triangle EDM$ 中，","$\\begin{cases}\\angle H=\\angle EDM\\\\\\angle AMH=\\angle EMD\\\\AH=ED\\end{cases}$（$\\angle AMH$ 与 $\\angle EMD$ 是对顶角）","$\\therefore\\triangle AHM\\cong\\triangle EDM$（AAS）","$\\therefore AM=EM$（全等三角形的对应边相等）","$\\therefore$ 点 $M$ 是 $AE$ 的中点。"], why: "两个三角形已经有两组角相等，还差一组边。$AH$ 是新作的线，要先通过等腰 $\\triangle AGH$ 把它换成 $AG$。" }
  ],
  crux: 4,
  end: [5,"点 $M$ 是 $AE$ 的中点"],
  check: "第（2）问用勾股定理再验一次。在 $\\text{Rt}\\triangle AEH$ 中，$AH^2=AE^2-EH^2=64-\\dfrac{256}{5}=\\dfrac{64}{5}$，$AH=\\dfrac{8}{\\sqrt5}$，所以 $CH=AC-AH=4\\sqrt5-\\dfrac{8}{\\sqrt5}=\\dfrac{12}{\\sqrt5}$。在 $\\text{Rt}\\triangle CEH$ 中，$CH^2+EH^2=\\dfrac{144}{5}+\\dfrac{256}{5}=80$，正好等于 $CE^2=(4\\sqrt5)^2=80$，相符。",
  pitfalls: ["第（2）问以为旋转后仍有 $AC\\perp EC$，把距离写成 $EC=4\\sqrt5$。旋转后 $\\angle ACE$ 变了，只有长度不变。","第（3）问作出平行线后直接写 $AH=DE$。这要先证 $AH=AG$，跳过会扣分。"],
  summary: "证一个点是中点，常过线段的一端作平行线，造出一对全等三角形。",
  figures: [
    { svg: "<svg viewBox=\"0 0 380 320\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"32.0,170.0 256.0,282.0 211.2,35.6\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"32.0\" y1=\"170.0\" x2=\"32.0\" y2=\"282.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"32.0\" y1=\"282.0\" x2=\"256.0\" y2=\"282.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"256.0\" y1=\"282.0\" x2=\"256.0\" y2=\"170.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"256.0\" y1=\"170.0\" x2=\"32.0\" y2=\"170.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"256.0\" y1=\"282.0\" x2=\"345.6\" y2=\"214.8\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"345.6\" y1=\"214.8\" x2=\"211.2\" y2=\"35.6\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"32.0\" y1=\"170.0\" x2=\"211.2\" y2=\"35.6\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"32.0\" y1=\"170.0\" x2=\"256.0\" y2=\"282.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"256.0\" y1=\"282.0\" x2=\"211.2\" y2=\"35.6\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"256.0\" y1=\"282.0\" x2=\"121.6\" y2=\"102.8\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><line x1=\"211.2\" y1=\"35.6\" x2=\"121.6\" y2=\"214.8\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polyline points=\"128.8,218.4 132.3,211.2 125.2,207.6\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><polyline points=\"128.0,98.0 132.8,104.4 126.4,109.2\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><text x=\"21.0\" y=\"172.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">A</text><text x=\"23.0\" y=\"298.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">B</text><text x=\"262.0\" y=\"300.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">C</text><text x=\"267.0\" y=\"172.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">G</text><text x=\"357.6\" y=\"219.8\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">D</text><text x=\"213.2\" y=\"27.6\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">E</text><text x=\"113.6\" y=\"95.8\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">F</text><text x=\"115.6\" y=\"232.8\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">H</text></svg>", caption: "图解 1　第（2）问：$CF$ 和 $EH$ 是 $\\triangle ACE$ 的两条高", legend: [{"color":"#2563eb","style":"solid","label":"$AE$ 边上的高 $CF$"},{"color":"#e11d48","style":"dash","label":"$AC$ 边上的高 $EH$，就是所求的距离"},{"color":"#2563eb","style":"fill","label":"$\\triangle ACE$"}] },
    { svg: "<svg viewBox=\"0 0 430 370\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"88.0,232.0 34.2,31.1 215.3,170.1\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"342.6,108.2 396.5,309.1 215.3,170.1\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"88.0\" y1=\"232.0\" x2=\"88.0\" y2=\"336.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"88.0\" y1=\"336.0\" x2=\"296.0\" y2=\"336.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"296.0\" y1=\"336.0\" x2=\"296.0\" y2=\"232.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"296.0\" y1=\"232.0\" x2=\"88.0\" y2=\"232.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"296.0\" y1=\"336.0\" x2=\"396.5\" y2=\"309.1\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"396.5\" y1=\"309.1\" x2=\"342.6\" y2=\"108.2\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"342.6\" y1=\"108.2\" x2=\"242.2\" y2=\"135.1\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"242.2\" y1=\"135.1\" x2=\"296.0\" y2=\"336.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"88.0\" y1=\"232.0\" x2=\"342.6\" y2=\"108.2\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"88.0\" y1=\"232.0\" x2=\"296.0\" y2=\"336.0\" stroke=\"#1f2937\" stroke-width=\"1\"/><line x1=\"296.0\" y1=\"336.0\" x2=\"342.6\" y2=\"108.2\" stroke=\"#1f2937\" stroke-width=\"1\"/><line x1=\"396.5\" y1=\"309.1\" x2=\"215.3\" y2=\"170.1\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"215.3\" y1=\"170.1\" x2=\"34.2\" y2=\"31.1\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"88.0\" y1=\"232.0\" x2=\"34.2\" y2=\"31.1\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M39.4 50.4 A20 20 0 0 0 50.1 43.3\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><path d=\"M276.0 232.0 A20 20 0 0 1 280.1 219.8\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><path d=\"M391.3 289.8 A20 20 0 0 0 380.6 296.9\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><path d=\"M296.0 247.0 A15 15 0 0 0 307.9 241.1\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><path d=\"M382.0 313.0 A15 15 0 0 1 384.6 300.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><text x=\"77.0\" y=\"236.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">A</text><text x=\"79.0\" y=\"352.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">B</text><text x=\"300.0\" y=\"354.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">C</text><text x=\"308.0\" y=\"231.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">G</text><text x=\"409.5\" y=\"315.1\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">D</text><text x=\"351.6\" y=\"102.2\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">E</text><text x=\"237.2\" y=\"127.1\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">F</text><text x=\"212.3\" y=\"192.1\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">M</text><text x=\"26.2\" y=\"25.1\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" font-style=\"italic\">H</text></svg>", caption: "图解 2　第（3）问：过点 $A$ 作 $AH\\parallel DE$", legend: [{"color":"#e11d48","style":"dash","label":"新作的 $AH$ 和延长线 $MH$"},{"color":"#2563eb","style":"mark","label":"相等的角：$\\angle H$、$\\angle AGH$、$\\angle EDM$"},{"color":"#16a34a","style":"mark","label":"相等的角：$\\angle CGD$、$\\angle CDG$"},{"color":"#2563eb","style":"fill","label":"$\\triangle EDM$，与红色的 $\\triangle AHM$ 全等"}] }
  ]
}
} };
