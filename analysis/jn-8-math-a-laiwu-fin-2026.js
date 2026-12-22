/* 2026年1月济南市莱芜区八年级（上）期末数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-8-math-a-laiwu-fin-2026"] = { q: {
"1": { answer: "D",
  keys: [
    { q: "√20 - √5", src: "选项 D", m: "$\\sqrt{20}$ 还能化简，化简以后才看得出能不能和 $\\sqrt{5}$ 合并。", at: [[1, "$\\sqrt{20}=\\sqrt{4\\times5}=2\\sqrt{5}$"]] },
    { q: "√2 ÷ (1/√3) × √3", src: "选项 A", m: "只有乘除时要从左往右算，不能先算后面的乘法。", at: [["A", "从左往右算"]] },
    { goal: true, q: "计算正确", m: "把四个算式各算一遍，找等号成立的那一个。" }],
  knowledge: [
    { name: "二次根式的加减", content: "先把每个根式化成最简二次根式（根号里没有分母，也没有 $4$、$9$ 这类能开得尽方的因数），再合并被开方数（根号里的数）相同的根式：系数（根号前面的数）相加减，根式不变。被开方数不同的不能合并。" },
    { name: "二次根式的除法", content: "$\\sqrt{a}\\div\\sqrt{b}=\\sqrt{\\dfrac{a}{b}}$（$a\\ge0$，$b>0$）。除以一个数，等于乘这个数的倒数。" }],
  idea: "看到加减，先化简再合并；看到乘除，从左往右算。四项都要算到最简，再和等号右边比较。",
  steps: [{ title: "化简 D 项的左边，再合并", work: ["$\\sqrt{20}=\\sqrt{4\\times5}=2\\sqrt{5}$（$\\sqrt{4}=2$，把 $2$ 写到根号外）", "$\\sqrt{20}-\\sqrt{5}=2\\sqrt{5}-\\sqrt{5}=\\sqrt{5}$（系数相减：$2-1=1$）", "$\\therefore$ D 项的左边等于右边，D 项正确"], why: "$20$ 里含有能开方的因数 $4$，说明 $\\sqrt{20}$ 不是最简二次根式，要先化简。" }],
  end: [1, "$\\sqrt{20}-\\sqrt{5}=2\\sqrt{5}-\\sqrt{5}=\\sqrt{5}$"],
  options: [
    { key: "A", correct: false, reason: "从左往右算：除以 $\\dfrac{1}{\\sqrt{3}}$ 等于乘 $\\sqrt{3}$，左边是 $\\sqrt{2}\\times\\sqrt{3}\\times\\sqrt{3}=3\\sqrt{2}$。先把 $\\dfrac{1}{\\sqrt{3}}$ 和 $\\sqrt{3}$ 乘成 $1$，才会误得 $\\sqrt{2}$。" },
    { key: "B", correct: false, reason: "左边是 $3\\sqrt{6}-2\\sqrt{6}=\\sqrt{6}$。只算了系数 $3-2=1$，把 $\\sqrt{6}$ 丢掉，才会误得 $1$。" },
    { key: "C", correct: false, reason: "$\\sqrt{4}=2$，左边是 $\\sqrt{3}+2$，不能再合并。加法不能把两个被开方数 $3$ 和 $4$ 直接相加。" },
    { key: "D", correct: true, reason: "$\\sqrt{20}$ 化简后和 $\\sqrt{5}$ 的被开方数相同，可以合并，等号成立。" }],
  pitfalls: ["看到 $\\sqrt{20}$ 和 $\\sqrt{5}$ 的被开方数不同，就说不能合并，结果漏掉 D。要先化简，再判断能不能合并。"],
  summary: "二次根式的加减先化简再合并，乘除从左往右算。" },

"2": { answer: "B",
  keys: [
    { q: "正多边形", m: "正多边形的每个内角都相等，每个外角也都相等，所以可以用除法求个数。", at: [[2, "正多边形的每个外角都相等"]] },
    { q: "每个内角都是 120°", m: "内角和相邻的外角加起来是 $180^\\circ$，由此能求出每个外角。", at: [[1, "$\\because$ 每个内角都是 $120^\\circ$"]] },
    { goal: true, q: "这个多边形的边数", m: "多边形有几个外角，就有几条边。" }],
  knowledge: [
    { name: "多边形的外角和", content: "任意多边形的外角和都是 $360^\\circ$。正多边形的边数 $=360^\\circ\\div$ 每个外角的度数。" }],
  idea: "先由内角求出每个外角，再看 $360^\\circ$ 里有几个这样的外角。",
  steps: [
    { title: "求每个外角", work: ["$\\because$ 每个内角都是 $120^\\circ$", "$\\therefore$ 每个外角都是 $180^\\circ-120^\\circ=60^\\circ$（内角与相邻的外角互补）"], why: "外角和总是 $360^\\circ$，和边数无关，所以把内角换成外角来算最简单。" },
    { title: "用外角和求边数", work: ["$\\because$ 多边形的外角和是 $360^\\circ$，正多边形的每个外角都相等", "$\\therefore$ 边数是 $360^\\circ\\div60^\\circ=6$"], why: "每个外角 $60^\\circ$，几个外角加起来是 $360^\\circ$，就有几条边。" }],
  crux: 1, end: [2, "$360^\\circ\\div60^\\circ=6$"],
  options: [
    { key: "A", correct: false, reason: "正三角形的每个内角是 $60^\\circ$，不是 $120^\\circ$。把 $360^\\circ$ 除以内角 $120^\\circ$，就会误得 $3$。" },
    { key: "B", correct: true, reason: "边数是 $6$，这是一个正六边形。" },
    { key: "C", correct: false, reason: "正八边形的每个内角是 $(8-2)\\times180^\\circ\\div8=135^\\circ$。" },
    { key: "D", correct: false, reason: "正十边形的每个内角是 $(10-2)\\times180^\\circ\\div10=144^\\circ$。" }],
  check: "正六边形的内角和是 $(6-2)\\times180^\\circ=720^\\circ$，每个内角是 $720^\\circ\\div6=120^\\circ$，和题目相符。",
  pitfalls: ["用 $360^\\circ$ 除以内角 $120^\\circ$，得到 $3$。$360^\\circ$ 是外角和，要除以外角。"],
  summary: "已知正多边形的内角求边数：先求外角，再用 $360^\\circ$ 除以外角。" },

"3": { answer: "A",
  keys: [
    { q: "与 √5", m: "$\\sqrt{5}$ 已经最简，被开方数是 $5$，要找的根式化简后被开方数也得是 $5$。", at: [[1, "与 $\\sqrt{5}$ 的被开方数相同"]] },
    { q: "同类二次根式", m: "不能只看原来的样子，要先化成最简二次根式再比较被开方数。", at: [[1, "（同类二次根式的定义）"]] }],
  knowledge: [
    { name: "同类二次根式", content: "几个二次根式化成最简二次根式（根号里没有分母，也没有能开得尽方的因数）后，如果被开方数相同，就叫做同类二次根式。" },
    { name: "化去根号里的分母", content: "$\\sqrt{\\dfrac{1}{a}}=\\sqrt{\\dfrac{a}{a^2}}=\\dfrac{\\sqrt{a}}{a}$（$a>0$）。被开方数是分数时用。" }],
  idea: "把每一项都化成最简二次根式，看哪一项的被开方数是 $5$。",
  steps: [{ title: "化简 A 项", work: ["$\\sqrt{\\dfrac{1}{5}}=\\sqrt{\\dfrac{5}{25}}=\\dfrac{\\sqrt{5}}{5}$（根号里的分子、分母同乘 $5$，分母变成 $25$，就能开方）", "$\\dfrac{\\sqrt{5}}{5}$ 的被开方数是 $5$，与 $\\sqrt{5}$ 的被开方数相同", "$\\therefore\\sqrt{\\dfrac{1}{5}}$ 与 $\\sqrt{5}$ 是同类二次根式（同类二次根式的定义）"], why: "根号里有分母，说明 $\\sqrt{\\dfrac{1}{5}}$ 不是最简二次根式，要先化简。" }],
  end: [1, "$\\sqrt{\\dfrac{1}{5}}=\\sqrt{\\dfrac{5}{25}}=\\dfrac{\\sqrt{5}}{5}$"],
  options: [
    { key: "A", correct: true, reason: "化简后的被开方数是 $5$。" },
    { key: "B", correct: false, reason: "$\\sqrt{10}$ 已经最简，被开方数是 $10$，不是 $5$。不能因为 $10$ 里有因数 $5$，就说 $\\sqrt{10}$ 和 $\\sqrt{5}$ 同类。" },
    { key: "C", correct: false, reason: "$\\sqrt{25}=5$，化简后没有根号，和 $\\sqrt{5}$ 不同类。" },
    { key: "D", correct: false, reason: "$\\sqrt{35}$ 已经最简，被开方数是 $35$，不是 $5$。" }],
  pitfalls: ["看到 $\\sqrt{\\dfrac{1}{5}}$ 的根号里是 $\\dfrac{1}{5}$，没有化简就把 A 排除。"],
  summary: "判断同类二次根式：先化成最简，再看被开方数是否相同。" },

"4": { answer: "C",
  keys: [
    { q: "x² - 5x + 6 = 0 的两根", m: "解出方程的两个根，就知道两条对角线的长。", at: [[1, "$x^2-5x+6=0$"]] },
    { q: "菱形的两条对角线的长", m: "菱形的面积可以直接用两条对角线来算。", at: [[2, "菱形的两条对角线的长是 $2$ 和 $3$"]] },
    { goal: true, q: "该菱形的面积", m: "求两条对角线乘积的一半。" }],
  knowledge: [
    { name: "菱形的面积", content: "菱形的对角线互相垂直，所以菱形的面积等于两条对角线乘积的一半。知道两条对角线时用。" },
    { name: "因式分解法解一元二次方程", content: "把方程化成 $(x-a)(x-b)=0$，得 $x=a$ 或 $x=b$。" }],
  idea: "先解方程，得到两条对角线的长，再代入菱形的面积公式。",
  steps: [
    { title: "解方程，求两条对角线的长", work: ["$x^2-5x+6=0$", "$(x-2)(x-3)=0$（$-2$ 与 $-3$ 的积是 $6$，和是 $-5$）", "$x-2=0$ 或 $x-3=0$", "$\\therefore x_1=2$，$x_2=3$"], why: "题目说两条对角线的长就是方程的两个根，所以先解方程。" },
    { title: "求菱形的面积", work: ["菱形的两条对角线的长是 $2$ 和 $3$", "用 $S$ 表示菱形的面积，$S=\\dfrac{1}{2}\\times2\\times3=3$（菱形的面积等于两条对角线乘积的一半）"], why: "已知两条对角线，不需要求边长和高。" }],
  crux: 2, end: [2, "$S=\\dfrac{1}{2}\\times2\\times3=3$"],
  options: [
    { key: "A", correct: false, reason: "$6$ 是两条对角线的乘积，忘了乘 $\\dfrac{1}{2}$。" },
    { key: "B", correct: false, reason: "面积是 $4$ 时，两条对角线的乘积应是 $8$，而方程两根的乘积是 $6$。" },
    { key: "C", correct: true, reason: "两条对角线乘积的一半是 $3$。" },
    { key: "D", correct: false, reason: "$2$ 是其中一条对角线的长，不是面积。" }],
  check: "不解方程也能算：由根与系数的关系，两根的乘积是 $\\dfrac{6}{1}=6$，一半是 $3$。",
  pitfalls: ["忘了菱形面积公式里的 $\\dfrac{1}{2}$，误选 A。"],
  summary: "菱形已知两条对角线，面积就是它们乘积的一半。" },

"5": { answer: "B",
  keys: [
    { q: "▱ABCD", m: "四边形 $ABCD$ 已经是平行四边形。要成为正方形，还要有一个能推出矩形的条件，再加一个能推出菱形的条件。", at: [[1, "$\\because$ 四边形 $ABCD$ 是平行四边形"]] },
    { q: "对角线相交于点 O", m: "平行四边形的对角线互相平分，所以 $AC=2OA$，$BD=2OD$。", at: [["D", "$AC=2OA$，$BD=2OD$"]] },
    { q: "不能判定", m: "要找推不出正方形的那一组条件。能推出的有三组。", at: [["idea", "找出缺了一类条件的那一组"]] }],
  knowledge: [
    { name: "正方形的判定", content: "既是矩形又是菱形的四边形是正方形。" },
    { name: "平行四边形变成矩形的条件", content: "有一个角是直角，或者对角线相等。" },
    { name: "平行四边形变成菱形的条件", content: "一组邻边相等，或者对角线互相垂直。" }],
  idea: "每组有两个条件。逐个看：这个条件能推出矩形，还是能推出菱形。两类条件都有，四边形 $ABCD$ 就是正方形；找出缺了一类条件的那一组。",
  steps: [{ title: "看 B 项的两个条件各能推出什么", work: ["$\\because$ 四边形 $ABCD$ 是平行四边形，$AB=BC$", "$\\therefore$ 四边形 $ABCD$ 是菱形（一组邻边相等的平行四边形是菱形）", "$\\because$ 四边形 $ABCD$ 是平行四边形，$AC\\perp BD$", "$\\therefore$ 四边形 $ABCD$ 是菱形（对角线互相垂直的平行四边形是菱形）", "两个条件都只能推出菱形，推不出有直角，所以不能判定四边形 $ABCD$ 是正方形"], why: "$AB=BC$ 和 $AC\\perp BD$ 看上去是两个条件，其实说的是同一件事：四边形 $ABCD$ 是菱形。" }],
  end: [1, "不能判定四边形 $ABCD$ 是正方形"],
  options: [
    { key: "A", correct: true, reason: "$AC=BD$ 推出矩形，$AC\\perp BD$ 推出菱形，两类条件都有，能判定。" },
    { key: "B", correct: false, reason: "缺少推出矩形的条件。例如有一个内角是 $60^\\circ$ 的菱形，也满足 $AB=BC$、$AC\\perp BD$，但不是正方形。" },
    { key: "C", correct: true, reason: "$AD=DC$ 推出菱形；$AB\\perp BC$ 说明 $\\angle ABC=90^\\circ$，推出矩形。能判定。" },
    { key: "D", correct: true, reason: "$AC=2OA$，$BD=2OD$（平行四边形的对角线互相平分），由 $OA=OD$ 得 $AC=BD$，推出矩形；$AC\\perp BD$ 推出菱形。能判定。" }],
  pitfalls: ["认为有两个条件就一定能推出正方形。两个条件必须一个管矩形、一个管菱形。", "没看见“不能”两个字，选了能判定的一项。"],
  summary: "平行四边形变正方形，要一个矩形条件加一个菱形条件，缺一不可。" },

"6": { answer: "D",
  keys: [
    { q: "m，n 是一元二次方程 x² + 3x - 1 = 0 的两个实数根", m: "有两个用处：把 $m$ 代入方程，等号成立；由系数能直接写出 $m+n$ 和 $mn$。", at: [[1, "$\\therefore m^2+3m-1=0$"], [2, "$\\therefore m+n=-\\dfrac{3}{1}=-3$"]] },
    { q: "3m - 1", m: "把 $m$ 代入方程，左边是 $m^2+3m-1$，里面正好有分母 $3m-1$，所以分母能换成 $-m^2$，再和分子约分。", at: [[1, "$\\therefore 3m-1=-m^2$"], [3, "$\\dfrac{m^3+m^2n}{3m-1}=\\dfrac{m^2(m+n)}{-m^2}$"]] },
    { goal: true, q: "(m³ + m²n)/(3m - 1) - mn", m: "化成只含 $m+n$ 和 $mn$ 的式子再求值。" }],
  knowledge: [
    { name: "方程的根", content: "把方程的根代入方程，等号成立。要替换含 $m^2$ 的式子时用。" },
    { name: "根与系数的关系", content: "方程 $ax^2+bx+c=0$（$a\\ne0$）的两个根是 $x_1$、$x_2$，则 $x_1+x_2=-\\dfrac{b}{a}$，$x_1x_2=\\dfrac{c}{a}$。" }],
  idea: "不用解方程。先由 $m$ 是根把分母 $3m-1$ 换成 $-m^2$，约分后只剩 $m+n$ 和 $mn$，再用根与系数的关系求值。",
  steps: [
    { title: "把 m 代入方程，替换分母", work: ["$\\because m$ 是方程 $x^2+3x-1=0$ 的根", "$\\therefore m^2+3m-1=0$（方程的根代入方程，等号成立）", "$\\therefore 3m-1=-m^2$（把 $m^2$ 移到右边）"], why: "分母 $3m-1$ 和方程左边的 $3x-1$ 长得一样，提醒我们把 $m$ 代入方程。" },
    { title: "写出 m+n 和 mn", work: ["$\\because m$、$n$ 是方程 $x^2+3x-1=0$ 的两个根，二次项系数是 $1$，一次项系数是 $3$，常数项是 $-1$", "$\\therefore m+n=-\\dfrac{3}{1}=-3$（根与系数的关系）", "$mn=\\dfrac{-1}{1}=-1$（根与系数的关系）"], why: "要求的式子里有 $mn$，分子提公因式后又会出现 $m+n$。" },
    { title: "化简分式", work: ["$m^3+m^2n=m^2(m+n)$（提公因式 $m^2$）", "$\\dfrac{m^3+m^2n}{3m-1}=\\dfrac{m^2(m+n)}{-m^2}$（分母用第 1 步的 $3m-1=-m^2$ 替换）", "$=-(m+n)$（约去 $m^2$。把 $x=0$ 代入方程，左边是 $-1$，不等于 $0$，所以 $0$ 不是方程的根，$m\\ne0$，可以约分）", "$=-(-3)=3$（代入第 2 步的 $m+n=-3$）"], why: "分子、分母都有 $m^2$，约掉以后就不用知道 $m$ 是多少。" },
    { title: "求值", work: ["原式 $=3-mn$（分式的值是第 3 步求出的 $3$）", "$=3-(-1)=4$（代入第 2 步的 $mn=-1$）"], why: "减去 $-1$ 等于加 $1$，注意符号。" }],
  crux: 1, end: [4, "$=3-(-1)=4$"],
  options: [
    { key: "A", correct: false, reason: "分式的值误算成 $-3$，$-mn$ 又误算成 $-1$，才会得到 $-4$。" },
    { key: "B", correct: false, reason: "约分时丢了分母 $-m^2$ 的负号，分式的值误算成 $-3$，才会得到 $-3+1=-2$。" },
    { key: "C", correct: false, reason: "把 $-mn$ 误算成 $-1$，才会得到 $3-1=2$。" },
    { key: "D", correct: true, reason: "分式的值是 $3$，$-mn$ 的值是 $1$，和是 $4$。" }],
  pitfalls: ["把 $m^2+3m-1=0$ 移项写成 $3m-1=m^2$，丢了负号，分式的值就算反了。", "先用求根公式求出 $m$、$n$ 再代入，根号太多，很容易算错。"],
  summary: "求含两根的式子的值：用根的定义替换，再用根与系数的关系整体代入。" },

"7": { answer: "A",
  keys: [
    { q: "△ABC 的中线 AE、BD", m: "$E$ 是 $BC$ 的中点，$D$ 是 $AC$ 的中点。", at: [[1, "$\\therefore E$ 是 $BC$ 的中点，$D$ 是 $AC$ 的中点"], [2, "$CD=\\dfrac{1}{2}AC$，$CE=\\dfrac{1}{2}BC$"]] },
    { q: "连接 DE", m: "$DE$ 连接 $AC$ 和 $BC$ 的中点，是 $\\triangle ABC$ 的中位线，与 $AB$ 平行并且等于 $AB$ 的一半。", at: [[1, "$\\therefore DE\\parallel AB$，$DE=\\dfrac{1}{2}AB$"], [3, "$\\because DE\\parallel AB$"]] },
    { q: "相交于点 F", m: "两条中线相交，得到 $\\triangle DEF$ 和 $\\triangle BAF$ 这一对相似三角形。", at: [[3, "$\\therefore\\triangle DEF\\sim\\triangle BAF$"]] },
    { goal: true, q: "正确结论的个数", m: "四个结论都要判断，再数出正确的有几个。" }],
  knowledge: [
    { name: "三角形的中位线定理", content: "连接三角形两边中点的线段叫做中位线。中位线平行于第三边，并且等于第三边的一半。" },
    { name: "相似三角形的判定", content: "两角分别相等的两个三角形相似；两边成比例且夹角相等的两个三角形相似。" },
    { name: "相似三角形的性质", content: "对应边的比、周长的比都等于相似比；面积的比等于相似比的平方。" }],
  idea: "由中点得到中位线 $DE$，先判断 ① 和 ③。再由 $DE\\parallel AB$ 找相似三角形，求出 $F$ 把 $BD$ 分成的比，判断 ④ 和 ②。",
  steps: [
    { title: "用中位线判断 ①", work: ["$\\because AE$、$BD$ 是 $\\triangle ABC$ 的中线", "$\\therefore E$ 是 $BC$ 的中点，$D$ 是 $AC$ 的中点（中线的定义）", "$\\therefore DE$ 是 $\\triangle ABC$ 的中位线", "$\\therefore DE\\parallel AB$，$DE=\\dfrac{1}{2}AB$（三角形的中位线定理）", "$\\therefore\\dfrac{DE}{AB}=\\dfrac{1}{2}$，① 正确"], why: "题目给了两条中线，就有两个中点；两个中点连起来就是中位线。" },
    { title: "比较两个三角形的周长，判断 ③", work: ["$CD=\\dfrac{1}{2}AC$，$CE=\\dfrac{1}{2}BC$（中点的定义）", "$DE+CD+CE=\\dfrac{1}{2}AB+\\dfrac{1}{2}AC+\\dfrac{1}{2}BC$（$DE=\\dfrac{1}{2}AB$ 由第 1 步得到）", "$=\\dfrac{1}{2}(AB+AC+BC)$（提公因式 $\\dfrac{1}{2}$）", "$\\therefore\\dfrac{DE+CD+CE}{AB+AC+BC}=\\dfrac{1}{2}$，③ 错误"], why: "分子是 $\\triangle CDE$ 的周长，分母是 $\\triangle CAB$ 的周长，三条边都是一半，周长也是一半。" },
    { title: "求 DF 与 BD 的比，判断 ④", work: ["$\\because DE\\parallel AB$（第 1 步）", "$\\therefore\\angle FDE=\\angle FBA$，$\\angle FED=\\angle FAB$（两直线平行，内错角相等）", "$\\therefore\\triangle DEF\\sim\\triangle BAF$（两角分别相等的两个三角形相似）", "$\\therefore\\dfrac{DF}{BF}=\\dfrac{EF}{AF}=\\dfrac{DE}{AB}=\\dfrac{1}{2}$（相似三角形的对应边成比例）", "$\\therefore BF=2DF$", "$\\therefore BD=DF+BF=3DF$", "$\\therefore\\dfrac{DF}{BD}=\\dfrac{1}{3}$", "$\\because E$ 是 $BC$ 的中点", "$\\therefore\\dfrac{CE}{BC}=\\dfrac{1}{2}$", "$\\dfrac{CE}{BC}$ 与 $\\dfrac{DF}{BD}$ 不相等，④ 错误"], why: "$DF$ 和 $BD$ 在同一条线段上，先求 $DF$ 与 $BF$ 的比，就能求 $DF$ 与 $BD$ 的比。" },
    { title: "检查对应边，判断 ②", work: ["$\\angle AFD=\\angle BFE$（对顶角相等）", "要使 $\\triangle AFD\\sim\\triangle BFE$，还需要 $\\dfrac{AF}{BF}=\\dfrac{DF}{EF}$（夹对顶角的两边成比例）", "由第 3 步的比例式得 $AF=2EF$，$BF=2DF$", "代入 $\\dfrac{AF}{BF}=\\dfrac{DF}{EF}$，得 $\\dfrac{EF}{DF}=\\dfrac{DF}{EF}$，也就是要求 $EF=DF$", "题目没有给出 $EF=DF$，所以 $\\triangle AFD$ 与 $\\triangle BFE$ 不一定相似，② 错误", "$\\therefore$ 正确的只有 ①，共 $1$ 个"], why: "只有一对角相等还不能说明相似，要按结论里字母的对应顺序检查夹这个角的两边。" }],
  crux: 1, end: [4, "正确的只有 ①，共 $1$ 个"],
  options: [
    { key: "A", correct: true, reason: "只有 ① 正确。" },
    { key: "B", correct: false, reason: "多半是把 ③ 也当成正确的。$\\dfrac{1}{4}$ 是 $\\triangle CDE$ 与 $\\triangle CAB$ 的面积比，周长比是 $\\dfrac{1}{2}$。" },
    { key: "C", correct: false, reason: "多半是把 ③ 和 ④ 都当成正确的。④ 里把 $\\dfrac{DF}{BD}$ 看成了 $\\dfrac{DF}{BF}$，才会以为等于 $\\dfrac{1}{2}$。" },
    { key: "D", correct: false, reason: "把四个结论都当成正确的。② 也不成立：只有一对对顶角相等，还缺一个条件，不能说相似。" }],
  pitfalls: ["把周长的比当成相似比的平方。面积的比才是相似比的平方。", "把 $\\dfrac{DF}{BF}=\\dfrac{1}{2}$ 当成 $\\dfrac{DF}{BD}$。$BD$ 是整条线段，等于 $3DF$。"],
  summary: "看到两个中点就连成中位线，得到平行，再用相似求线段的比。" },

"8": { answer: "D",
  keys: [
    { q: "点 C 是线段 AB 的黄金分割点，且 AC > BC", m: "$AC$ 是较长的一段，较长段与全长的比是固定的数 $\\dfrac{\\sqrt{5}-1}{2}$。", at: [[2, "$\\therefore\\dfrac{AC}{AB}=\\dfrac{\\sqrt{5}-1}{2}$"]] },
    { q: "以 AC 为一边的正方形的周长", m: "正方形四条边都等于 $AC$。", at: [[1, "$C_1=4AC$"]] },
    { q: "长为 AC，宽为 BC 的矩形的周长", m: "长加宽正好是整条线段 $AB$。", at: [[1, "$C_2=2(AC+BC)=2AB$"]] },
    { goal: true, q: "C₁ / C₂", m: "把周长的比化成 $AC$ 与 $AB$ 的比。" }],
  knowledge: [{ name: "黄金分割", content: "点 $C$ 把线段 $AB$ 分成 $AC$ 和 $BC$（$AC>BC$），如果 $\\dfrac{AC}{AB}=\\dfrac{BC}{AC}$，点 $C$ 就是线段 $AB$ 的黄金分割点，这时 $\\dfrac{AC}{AB}=\\dfrac{\\sqrt{5}-1}{2}$，这个固定的比叫做黄金比。" }],
  idea: "先用 $AC$、$AB$ 表示两个周长，相除以后只剩 $AC$ 与 $AB$ 的比，再代入黄金比。",
  steps: [
    { title: "表示两个周长", work: ["$C_1=4AC$（正方形的周长＝边长×4）", "$C_2=2(AC+BC)=2AB$（矩形的周长＝2×（长＋宽），$AC+BC=AB$）"], why: "$AC$ 和 $BC$ 合起来就是 $AB$，这样能用上黄金比 $\\dfrac{AC}{AB}$。" },
    { title: "相除，代入黄金比", work: ["$\\dfrac{C_1}{C_2}=\\dfrac{4AC}{2AB}=2\\times\\dfrac{AC}{AB}$", "$\\because C$ 是线段 $AB$ 的黄金分割点，$AC>BC$", "$\\therefore\\dfrac{AC}{AB}=\\dfrac{\\sqrt{5}-1}{2}$（黄金分割中，较长段与全长的比是黄金比）", "$\\therefore\\dfrac{C_1}{C_2}=2\\times\\dfrac{\\sqrt{5}-1}{2}=\\sqrt{5}-1$"], why: "约分后只剩 $\\dfrac{AC}{AB}$，正好是已知的黄金比。" }],
  crux: 1, end: [2, "$\\therefore\\dfrac{C_1}{C_2}=2\\times\\dfrac{\\sqrt{5}-1}{2}=\\sqrt{5}-1$"],
  options: [
    { key: "A", correct: false, reason: "把比写反，用了 $\\dfrac{AB}{AC}=\\dfrac{\\sqrt{5}+1}{2}$，乘 $2$ 才会得到 $\\sqrt{5}+1$。" },
    { key: "B", correct: false, reason: "$\\sqrt{5}-2$ 小于 $1$。而 $C_1=2AC+2AC$，$C_2=2AC+2BC$，由 $AC>BC$ 知 $C_1>C_2$，比值一定大于 $1$。" },
    { key: "C", correct: false, reason: "把较短的 $BC$ 当成 $AC$，用了 $\\dfrac{BC}{AB}=\\dfrac{3-\\sqrt{5}}{2}$，乘 $2$ 才会得到 $3-\\sqrt{5}$。" },
    { key: "D", correct: true, reason: "$2$ 乘黄金比，正好是 $\\sqrt{5}-1$。" }],
  pitfalls: ["没有看 $AC>BC$，把短的一段代进黄金比。$\\dfrac{\\sqrt{5}-1}{2}$ 是较长段与全长的比。"],
  summary: "黄金分割题：把要求的比化成“较长段与全长的比”，再代入 $\\dfrac{\\sqrt{5}-1}{2}$。" },

"9": { answer: "C",
  keys: [
    { q: "以大于 (1/2)AC 的长为半径作弧，两弧相交于 M，N 两点", m: "这是用尺规作 $AC$ 的垂直平分线，直线 $MN$ 上每个点到 $A$、$C$ 的距离都相等。", at: [[1, "由作图可知，直线 $MN$ 垂直平分 $AC$"], [4, "$\\because$ 点 $P$ 在 $AC$ 的垂直平分线 $EF$ 上"]] },
    { q: "矩形 ABCD", m: "对边平行且相等，四个角都是直角。", at: [[1, "$\\therefore AD\\parallel BC$"], [2, "$\\therefore AB=DC=3\\sqrt{3}$，$\\angle B=90^\\circ$"]] },
    { q: "BF = 3，DC = 3√3", m: "$\\mathrm{Rt}\\triangle ABF$ 的两条直角边都知道，能求出 $AF$，再求出 $BC$。", at: [[2, "$AF=\\sqrt{AB^2+BF^2}=\\sqrt{(3\\sqrt{3})^2+3^2}=\\sqrt{36}=6$"]] },
    { q: "点 P 是直线 EF 上的一个动点", m: "$PC$ 总等于 $PA$，可以把 $PC$ 换成 $PA$。", at: [[4, "$\\therefore PC=PA$"]] },
    { goal: true, q: "结论正确的个数", m: "四个结论都要判断，再数出正确的有几个。" }],
  knowledge: [
    { name: "线段垂直平分线的性质", content: "线段垂直平分线上的点到这条线段两个端点的距离相等。" },
    { name: "菱形的判定", content: "四条边都相等的四边形是菱形。" },
    { name: "两点之间，线段最短", content: "连接两点的所有线中，线段最短。求动点到两个定点的距离之和的最小值时用：先把两个定点换到直线的两侧，再连成一条线段。" }],
  idea: "先看出 $MN$ 是 $AC$ 的垂直平分线，判断 ①。再用勾股定理求 $AF$、$AC$ 判断 ②，用底乘高判断 ③，把 $PC$ 换成 $PA$ 判断 ④。",
  steps: [
    { title: "由作图得垂直平分线，判断 ①", work: ["由作图可知，直线 $MN$ 垂直平分 $AC$，点 $E$、$F$ 都在直线 $MN$ 上", "$\\therefore AE=CE$，$AF=CF$（线段垂直平分线上的点到线段两端的距离相等）", "设 $AC$ 与 $EF$ 交于点 $O$，则 $OA=OC$（垂直平分线的定义）", "$\\because$ 四边形 $ABCD$ 是矩形", "$\\therefore AD\\parallel BC$（矩形的对边平行）", "$\\therefore\\angle EAO=\\angle FCO$（两直线平行，内错角相等）", "又 $\\because\\angle AOE=\\angle COF$（对顶角相等）", "$\\therefore\\triangle AOE\\cong\\triangle COF$（ASA）", "$\\therefore AE=CF$（全等三角形的对应边相等）", "$\\therefore AE=CE=CF=AF$", "$\\therefore$ 四边形 $AECF$ 是菱形（四条边都相等的四边形是菱形），① 正确"], why: "分别以 $A$、$C$ 为圆心、用相同的半径画弧，两个交点连成的直线就是 $AC$ 的垂直平分线。" },
    { title: "用勾股定理求 AC，判断 ②", work: ["$\\because$ 四边形 $ABCD$ 是矩形", "$\\therefore AB=DC=3\\sqrt{3}$，$\\angle B=90^\\circ$（矩形的对边相等，四个角都是直角）", "在 $\\mathrm{Rt}\\triangle ABF$ 中，$AF=\\sqrt{AB^2+BF^2}=\\sqrt{(3\\sqrt{3})^2+3^2}=\\sqrt{36}=6$（勾股定理）", "$\\therefore CF=AF=6$（第 1 步已证 $AF=CF$）", "$\\therefore BC=BF+CF=3+6=9$", "在 $\\mathrm{Rt}\\triangle ABC$ 中，$AC=\\sqrt{AB^2+BC^2}=\\sqrt{(3\\sqrt{3})^2+9^2}=\\sqrt{108}=6\\sqrt{3}$（勾股定理），② 正确"], why: "要求 $AC$ 就要知道 $BC$，$BC$ 里缺 $CF$，而 $CF=AF$，所以先求 $AF$。" },
    { title: "求菱形 AECF 的面积，判断 ③", work: ["菱形 $AECF$ 以 $CF$ 为底，高是 $AB$（$AD\\parallel BC$，$AB\\perp BC$，$AB$ 的长就是 $AE$ 与 $CF$ 之间的距离）", "菱形 $AECF$ 的面积是 $CF\\cdot AB=6\\times3\\sqrt{3}=18\\sqrt{3}$（菱形的面积＝底×高）", "$18\\sqrt{3}$ 不等于 $9\\sqrt{3}$，③ 错误"], why: "菱形是平行四边形，底和高都已经知道，直接相乘。" },
    { title: "把 PC 换成 PA，判断 ④", work: ["连接 $PA$（红色虚线）、$PC$（蓝色虚线）、$PD$（绿色虚线）", "$\\because$ 点 $P$ 在 $AC$ 的垂直平分线 $EF$ 上", "$\\therefore PC=PA$（线段垂直平分线上的点到线段两端的距离相等）", "$\\therefore PC+PD=PA+PD$", "$PA+PD\\ge AD$（两点之间，线段最短）", "点 $P$ 移到点 $E$ 时，点 $P$ 在线段 $AD$ 上，$PA+PD=AD$", "$AD=BC=9$（矩形的对边相等，$BC=9$ 由第 2 步求出）", "$\\therefore PC+PD$ 的最小值是 $9$，④ 正确", "$\\therefore$ 正确的是 ①②④，共 $3$ 个"], why: "点 $C$ 和点 $D$ 在直线 $EF$ 的同一侧，把 $PC$ 换成另一侧的 $PA$，才能连成一条线段 $AD$。" }],
  crux: 1, end: [4, "正确的是 ①②④，共 $3$ 个"],
  options: [
    { key: "A", correct: false, reason: "① ② ④ 都正确，不止 $1$ 个。" },
    { key: "B", correct: false, reason: "漏算了一个。最容易漏的是 ④，没有想到把 $PC$ 换成 $PA$。" },
    { key: "C", correct: true, reason: "只有 ③ 错误，正确的有 $3$ 个。" },
    { key: "D", correct: false, reason: "把 ③ 也当成正确的。底乘高以后又乘 $\\dfrac{1}{2}$，才会误得 $9\\sqrt{3}$。要乘 $\\dfrac{1}{2}$ 的是三角形的面积，不是菱形的面积。" }],
  figures: [{ svg: '<svg viewBox="0 0 392 278" xmlns="http://www.w3.org/2000/svg"><line x1="42" y1="48" x2="42" y2="224.7" stroke="#1f2937" stroke-width="1.6"/><line x1="42" y1="224.7" x2="348" y2="224.7" stroke="#1f2937" stroke-width="1.6"/><line x1="348" y1="224.7" x2="348" y2="48" stroke="#1f2937" stroke-width="1.6"/><line x1="348" y1="48" x2="42" y2="48" stroke="#1f2937" stroke-width="1.6"/><line x1="42" y1="48" x2="348" y2="224.7" stroke="#1f2937" stroke-width="1.6"/><line x1="42" y1="48" x2="144" y2="224.7" stroke="#1f2937" stroke-width="1.6"/><line x1="348" y1="224.7" x2="246" y2="48" stroke="#1f2937" stroke-width="1.6"/><line x1="259.3" y1="25" x2="130.7" y2="247.6" stroke="#1f2937" stroke-width="1.6"/><line x1="170.5" y1="178.7" x2="42" y2="48" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="170.5" y1="178.7" x2="348" y2="224.7" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="170.5" y1="178.7" x2="348" y2="48" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="116.3" y1="116.4" x2="109.1" y2="123.4" stroke="#e11d48" stroke-width="1.8"/><line x1="249.1" y1="204.2" x2="251.6" y2="194.6" stroke="#2563eb" stroke-width="1.8"/><path d="M201.9 140.3L197.9 147.3L191 143.3" fill="none" stroke="#1f2937" stroke-width="1.3"/><circle cx="170.5" cy="178.7" r="3" fill="#1f2937"/><circle cx="246" cy="48" r="3.5" fill="#e11d48"/><text x="29" y="50" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="29" y="232.7" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="361" y="232.7" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="361" y="50" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="234" y="40" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text><text x="158" y="242.7" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">F</text><text x="187" y="125.3" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">O</text><text x="177.5" y="198.7" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">P</text><text x="272.3" y="29" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">M</text><text x="117.7" y="251.6" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">N</text></svg>', caption: "图中画出了直线 EF 上的一个点 P。点 P 移到红点 E 处时，PA 与 PD 合成线段 AD，PC+PD 最小。",
    legend: [{ color: "#e11d48", style: "dash", label: "连接 PA，PA＝PC" }, { color: "#2563eb", style: "dash", label: "连接 PC" }, { color: "#16a34a", style: "dash", label: "连接 PD" }] }],
  check: "③ 可以换一种方法算：$OA=3\\sqrt{3}$，$OF=\\sqrt{AF^2-OA^2}=\\sqrt{36-27}=3$，$EF=2OF=6$（菱形的对角线互相垂直平分）。菱形的面积等于对角线乘积的一半，是 $\\dfrac{1}{2}\\times6\\sqrt{3}\\times6=18\\sqrt{3}$，结果相同。",
  pitfalls: ["用底乘高求菱形的面积时多乘了 $\\dfrac{1}{2}$，误以为 ③ 正确。", "直接找 $PC+PD$ 的最小值，不知道把 $PC$ 换成 $PA$，判断不了 ④。"],
  summary: "看到这种尺规作图，先写出垂直平分线和相等的线段；求线段和的最小值，用相等的线段换到直线的另一侧。" },

"10": { answer: "D",
  keys: [
    { q: "沿过点 E 的直线折叠，使点 A 落在 CD 上的点 G 处", m: "$A$ 和 $G$ 关于折痕 $EF$ 对称，所以 $EF$ 垂直平分 $AG$。", at: [[1, "$\\therefore EF$ 垂直平分 $AG$"]] },
    { q: "正方形纸片 ABCD", m: "四条边相等，四个角都是直角，用来找全等三角形的条件。", at: [[1, "$\\therefore FM=AB=AD$"], [3, "$AD=CD=AB=x$"]] },
    { q: "EF = 4√5", m: "$EF$ 是斜线，求边长时不好直接用，要找一条和 $EF$ 相等的线段。", at: [[2, "$\\therefore AG=EF=4\\sqrt{5}$"]] },
    { q: "CG = 8", m: "$G$ 在 $CD$ 上，所以 $DG=CD-8$，边长一定大于 $8$。", at: [[3, "$DG=CD-CG=x-8$"], [4, "$\\because CD>CG$，$\\therefore x>8$"]] },
    { goal: true, q: "AB =", m: "求正方形的边长，设未知数列方程。" }],
  knowledge: [
    { name: "折叠的性质", content: "折痕是对称轴，垂直平分连接两个对应点的线段。看到折叠就用。" },
    { name: "全等三角形的判定（ASA）", content: "两角和它们的夹边分别相等的两个三角形全等。" },
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。" }],
  idea: "先证明折痕 $EF$ 与 $AG$ 相等，得到 $AG=4\\sqrt{5}$。再设边长为 $x$，在 $\\mathrm{Rt}\\triangle ADG$ 中用勾股定理列方程。",
  steps: [
    { title: "作辅助线，找相等的边和角", work: ["连接 $AG$（红色虚线），设 $AG$ 与 $EF$ 交于点 $K$", "$\\because$ 点 $A$ 折叠后落在点 $G$ 处，折痕是 $EF$", "$\\therefore EF$ 垂直平分 $AG$（折叠的性质）", "过点 $F$ 作 $FM\\perp AD$ 于点 $M$（蓝色虚线）", "$\\because\\angle BAD=\\angle B=\\angle AMF=90^\\circ$", "$\\therefore$ 四边形 $ABFM$ 是矩形（有三个角是直角的四边形是矩形）", "$\\therefore FM=AB=AD$（矩形的对边相等，正方形的四条边相等）", "在 $\\mathrm{Rt}\\triangle FME$ 中，$\\angle MFE+\\angle AEF=90^\\circ$（直角三角形的两个锐角互余，点 $M$ 在 $AE$ 上，$\\angle MEF$ 就是 $\\angle AEF$）", "在 $\\mathrm{Rt}\\triangle AKE$ 中，$\\angle DAG+\\angle AEF=90^\\circ$（直角三角形的两个锐角互余）", "$\\therefore\\angle MFE=\\angle DAG$（同角的余角相等）"], why: "$EF$ 是斜线，作垂线 $FM$ 把 $EF$ 放进直角三角形；连接 $AG$ 是因为折叠时 $A$ 和 $G$ 是对应点。" },
    { title: "证全等，求出 AG", work: ["在 $\\triangle FME$ 和 $\\triangle ADG$ 中", "$\\angle FME=\\angle D=90^\\circ$，$FM=AD$，$\\angle MFE=\\angle DAG$", "$\\therefore\\triangle FME\\cong\\triangle ADG$（ASA）", "$\\therefore AG=EF=4\\sqrt{5}$（全等三角形的对应边相等）"], why: "两个直角三角形的一条直角边相等，又有一对锐角相等，正好够证全等。" },
    { title: "设边长，列方程", work: ["设 $AB=x$，则 $AD=CD=AB=x$（正方形的四条边相等）", "$DG=CD-CG=x-8$", "在 $\\mathrm{Rt}\\triangle ADG$ 中，$AD^2+DG^2=AG^2$（勾股定理）", "$x^2+(x-8)^2=(4\\sqrt{5})^2$（代入 $AD=x$，$DG=x-8$，$AG=4\\sqrt{5}$）"], why: "$\\mathrm{Rt}\\triangle ADG$ 的三条边都能用 $x$ 或已知数表示，可以列出方程。" },
    { title: "解方程，舍去不合题意的根", work: ["$x^2+x^2-16x+64=80$（去括号）", "$2x^2-16x-16=0$（移项、合并同类项）", "$x^2-8x-8=0$（两边除以 $2$）", "$x^2-8x=8$（移项）", "$x^2-8x+16=24$（两边加 $16$，配方）", "$(x-4)^2=24$", "$x-4=\\pm2\\sqrt{6}$（两边开平方，$\\sqrt{24}=2\\sqrt{6}$）", "$\\therefore x_1=4+2\\sqrt{6}$，$x_2=4-2\\sqrt{6}$", "$\\because CD>CG$，$\\therefore x>8$，$x_2=4-2\\sqrt{6}$ 是负数，舍去", "$\\therefore AB=4+2\\sqrt{6}$"], why: "$x$ 是边长，而且 $CG=8$ 只是 $CD$ 的一部分，所以要检查根是否大于 $8$。" }],
  crux: 2, end: [4, "$\\therefore AB=4+2\\sqrt{6}$"],
  options: [
    { key: "A", correct: false, reason: "$CG=8$ 是边 $CD$ 的一部分，边长不可能是 $4$。" },
    { key: "B", correct: false, reason: "$4+\\sqrt{6}$ 约为 $6.4$，比 $CG=8$ 还短。" },
    { key: "C", correct: false, reason: "$2+2\\sqrt{6}$ 约为 $6.9$，比 $CG=8$ 还短。" },
    { key: "D", correct: true, reason: "$4+2\\sqrt{6}$ 约为 $8.9$，大于 $8$，也满足第 3 步的方程。" }],
  figures: [{ svg: '<svg viewBox="0 0 400 375" xmlns="http://www.w3.org/2000/svg"><polygon points="163.1,324.8 163.1,40 191.8,40" fill="#2563eb" fill-opacity="0.15"/><polygon points="48,40 332.8,40 332.8,68.8" fill="#e11d48" fill-opacity="0.15"/><line x1="48" y1="40" x2="48" y2="324.8" stroke="#1f2937" stroke-width="1.6" stroke-dasharray="4 4"/><line x1="48" y1="40" x2="191.8" y2="40" stroke="#1f2937" stroke-width="1.6" stroke-dasharray="4 4"/><line x1="48" y1="324.8" x2="163.1" y2="324.8" stroke="#1f2937" stroke-width="1.6" stroke-dasharray="4 4"/><line x1="191.8" y1="40" x2="332.8" y2="40" stroke="#1f2937" stroke-width="1.6"/><line x1="332.8" y1="40" x2="332.8" y2="324.8" stroke="#1f2937" stroke-width="1.6"/><line x1="332.8" y1="324.8" x2="163.1" y2="324.8" stroke="#1f2937" stroke-width="1.6"/><line x1="191.8" y1="40" x2="163.1" y2="324.8" stroke="#1f2937" stroke-width="1.6"/><line x1="191.8" y1="40" x2="332.8" y2="68.8" stroke="#1f2937" stroke-width="1.6"/><line x1="332.8" y1="68.8" x2="275.8" y2="347.8" stroke="#1f2937" stroke-width="1.6"/><line x1="275.8" y1="347.8" x2="163.1" y2="324.8" stroke="#1f2937" stroke-width="1.6"/><line x1="48" y1="40" x2="332.8" y2="68.8" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="163.1" y1="324.8" x2="163.1" y2="40" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><path d="M155.1 40L155.1 48L163.1 48" fill="none" stroke="#2563eb" stroke-width="1.3"/><path d="M324.8 40L324.8 48L332.8 48" fill="none" stroke="#e11d48" stroke-width="1.3"/><path d="M197.3 55.1L196.6 62.1L189.7 61.3" fill="none" stroke="#1f2937" stroke-width="1.3"/><path d="M163.1 229.8A95 95 0 0 1 172.6 230.2" fill="none" stroke="#16a34a" stroke-width="1.8"/><path d="M133 40A85 85 0 0 1 132.6 48.5" fill="none" stroke="#16a34a" stroke-width="1.8"/><text x="35" y="42" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="35" y="332.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="345.8" y="332.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="345.8" y="40" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="346.8" y="76.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">G</text><text x="198.8" y="32" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text><text x="158.1" y="32" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">M</text><text x="159.1" y="344.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">F</text><text x="277.8" y="366.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">H</text><text x="203.4" y="73.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">K</text></svg>', caption: "按算出的长度画的图：边长约 8.9，CG＝8，所以 DG 很短。蓝色和红色两个三角形全等。",
    legend: [{ color: "#e11d48", style: "dash", label: "连接 AG，被折痕 EF 垂直平分" }, { color: "#2563eb", style: "dash", label: "作 FM⊥AD 于点 M" }, { color: "#2563eb", style: "fill", label: "△FME" }, { color: "#e11d48", style: "fill", label: "△ADG，与 △FME 全等" }, { color: "#16a34a", style: "mark", label: "相等的角：∠MFE＝∠DAG" }] }],
  pitfalls: ["不知道怎样用 $EF=4\\sqrt{5}$。看到折痕，要想到连接对应点 $A$、$G$，由 $EF\\perp AG$ 证全等，得到 $AG=EF$。", "把方程的两个根都留下，或者去括号时把 $(x-8)^2$ 写成 $x^2-64$。"],
  summary: "正方形折叠：连接对应点得到垂直，作垂线证全等，再用勾股定理列方程。" },

"11": { answer: "$x\\ge-1$ 且 $x\\ne1$",
  keys: [
    { q: "√(x + 1)", m: "根号下的式子不能是负数。", at: [[1, "$x+1\\ge0$"]] },
    { q: "/ (x - 1)", m: "$x-1$ 在分母上，不能等于 $0$。", at: [[1, "$x-1\\ne0$"]] },
    { q: "有意义", m: "根号和分母的两个条件要同时满足。", at: [[2, "两个条件要同时成立"]] }],
  knowledge: [
    { name: "二次根式有意义的条件", content: "$\\sqrt{a}$ 有意义，要求 $a\\ge0$。" },
    { name: "分式有意义的条件", content: "分母不等于 $0$。" }],
  idea: "看到根号，写“被开方数大于或等于 $0$”；看到分母，写“分母不等于 $0$”。两个条件一起写。",
  steps: [
    { title: "写出两个条件", work: ["$x+1\\ge0$（二次根式的被开方数是非负数）", "$x-1\\ne0$（分母不等于 $0$）"], why: "式子里既有根号又有分母，每一处都可能没有意义，所以各写一个条件。" },
    { title: "分别求解，合在一起", work: ["由 $x+1\\ge0$ 得 $x\\ge-1$", "由 $x-1\\ne0$ 得 $x\\ne1$", "两个条件要同时成立，$\\therefore x\\ge-1$ 且 $x\\ne1$"], why: "$1$ 在 $x\\ge-1$ 的范围里，所以必须单独去掉 $1$。" }],
  crux: 1, end: [2, "$\\therefore x\\ge-1$ 且 $x\\ne1$"],
  figures: [{ svg: '<svg viewBox="0 0 400 104" xmlns="http://www.w3.org/2000/svg"><polygon points="130,66 130,40 369.2,40 369.2,66" fill="#2563eb" fill-opacity="0.15"/><line x1="14" y1="66" x2="384" y2="66" stroke="#1f2937" stroke-width="1.6"/><line x1="378" y1="61" x2="386" y2="66" stroke="#1f2937" stroke-width="1.6"/><line x1="378" y1="71" x2="386" y2="66" stroke="#1f2937" stroke-width="1.6"/><line x1="38" y1="62" x2="38" y2="70" stroke="#1f2937" stroke-width="1.6"/><text x="38" y="90" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" fill="#1f2937">−3</text><line x1="84" y1="62" x2="84" y2="70" stroke="#1f2937" stroke-width="1.6"/><text x="84" y="90" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" fill="#1f2937">−2</text><line x1="130" y1="62" x2="130" y2="70" stroke="#1f2937" stroke-width="1.6"/><text x="130" y="90" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" fill="#1f2937">−1</text><line x1="176" y1="62" x2="176" y2="70" stroke="#1f2937" stroke-width="1.6"/><text x="176" y="90" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" fill="#1f2937">0</text><line x1="222" y1="62" x2="222" y2="70" stroke="#1f2937" stroke-width="1.6"/><text x="222" y="90" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" fill="#1f2937">1</text><line x1="268" y1="62" x2="268" y2="70" stroke="#1f2937" stroke-width="1.6"/><text x="268" y="90" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" fill="#1f2937">2</text><line x1="314" y1="62" x2="314" y2="70" stroke="#1f2937" stroke-width="1.6"/><text x="314" y="90" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" fill="#1f2937">3</text><line x1="360" y1="62" x2="360" y2="70" stroke="#1f2937" stroke-width="1.6"/><text x="360" y="90" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" fill="#1f2937">4</text><line x1="130" y1="66" x2="130" y2="40" stroke="#2563eb" stroke-width="2"/><line x1="130" y1="40" x2="369.2" y2="40" stroke="#2563eb" stroke-width="2"/><circle cx="130" cy="66" r="5" fill="#2563eb"/><circle cx="222" cy="66" r="5" fill="#fff" stroke="#e11d48" stroke-width="1.8"/><text x="386" y="54" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">x</text></svg>', caption: "x 的取值范围：从 −1 开始向右，去掉 1 这一个点。",
    legend: [{ color: "#2563eb", style: "fill", label: "x≥−1，实心点表示包括 −1" }, { color: "#e11d48", style: "mark", label: "空心点表示去掉 1" }] }],
  pitfalls: ["只写 $x\\ge-1$，忘了分母不能为 $0$。", "写成 $x>-1$。$x=-1$ 时，$\\sqrt{0}=0$，式子有意义，等号不能丢。"],
  summary: "求取值范围：根号下大于或等于 $0$，分母不等于 $0$，几个条件同时满足。" },

"12": { answer: "$b$",
  keys: [
    { q: "实数 a，b 在数轴上对应点的位置", m: "从图上看，$a$ 在原点 $O$ 的右边，$b$ 在原点 $O$ 的左边，所以 $a>0$，$b<0$。", at: [[1, "$b<0<a$"]] },
    { q: "|a|", m: "去绝对值，要先知道 $a$ 是正数还是负数。", at: [[2, "$|a|=a$"]] },
    { q: "√((b - a)²)", m: "平方再开方，结果是 $b-a$ 的绝对值，不能直接写成 $b-a$。", at: [[2, "$\\sqrt{(b-a)^2}=|b-a|$"]] }],
  knowledge: [
    { name: "二次根式的性质", content: "$\\sqrt{x^2}=|x|$。$x\\ge0$ 时等于 $x$，$x<0$ 时等于 $-x$。" },
    { name: "绝对值", content: "正数的绝对值是本身，负数的绝对值是相反数，$0$ 的绝对值是 $0$。" }],
  idea: "先从数轴上看出 $a$、$b$、$b-a$ 的正负，再去掉绝对值号和根号，最后合并。",
  steps: [
    { title: "从数轴上看正负", work: ["由数轴得 $b<0<a$", "$\\therefore b-a<0$（较小的数减较大的数，差是负数）"], why: "去绝对值号和根号，关键是知道里面的式子是正还是负。" },
    { title: "去掉绝对值号和根号", work: ["$|a|=a$（$a>0$）", "$\\sqrt{(b-a)^2}=|b-a|$（$\\sqrt{x^2}=|x|$）", "$|b-a|=-(b-a)=a-b$（$b-a<0$，负数的绝对值是相反数）"], why: "$\\sqrt{(b-a)^2}$ 的结果不能是负数，而 $b-a$ 是负数，所以要变号。" },
    { title: "合并", work: ["原式 $=a-(a-b)$", "$=a-a+b$（去括号，括号前是减号，括号里各项变号）", "$=b$"], why: "$a-b$ 是一个整体，减去它时要加括号。" }],
  crux: 1, end: [3, "$=b$"],
  check: "取符合数轴的数 $a=1$，$b=-2$：$|1|-\\sqrt{(-2-1)^2}=1-3=-2$，正好等于 $b$。",
  pitfalls: ["把 $\\sqrt{(b-a)^2}$ 直接写成 $b-a$，会误得 $2a-b$。", "写成 $a-a-b$，去括号时忘了变号，会误得 $-b$。"],
  summary: "化简 $\\sqrt{x^2}$ 先写成 $|x|$，再看 $x$ 的正负去绝对值号。" },

"13": { answer: "$50\\%$",
  keys: [
    { q: "首日（10 月 20 日）的销售额为 5 万元", m: "这是增长前的数量，方程从 $5$ 开始乘。", at: [[1, "10 月 20 日的销售额是 $5$ 万元"]] },
    { q: "10 月 21 日、22 日的销售额日平均增长率为 x", m: "一共增长了两天，每天都在前一天的基础上乘 $(1+x)$。", at: [[1, "10 月 22 日的销售额是 $5(1+x)(1+x)=5(1+x)^2$（万元）"]] },
    { q: "单日销售额已达 11.25 万元", m: "说的是 10 月 22 日这一天，不是三天的总和。", at: [[2, "$5(1+x)^2=11.25$"]] }],
  knowledge: [{ name: "平均增长率问题", content: "原来的数量是 $a$，平均增长率是 $x$，增长两次后的数量是 $a(1+x)^2$。" }],
  idea: "用 $5$ 和 $x$ 表示 10 月 22 日的销售额，列出方程，再用直接开平方法解。",
  steps: [
    { title: "用 x 表示每天的销售额", work: ["10 月 20 日的销售额是 $5$ 万元", "10 月 21 日的销售额是 $5(1+x)$ 万元", "10 月 22 日的销售额是 $5(1+x)(1+x)=5(1+x)^2$（万元）"], why: "增长率是相对前一天说的，所以每过一天就多乘一个 $(1+x)$。" },
    { title: "列方程并求解", work: ["$5(1+x)^2=11.25$", "$(1+x)^2=2.25$（两边除以 $5$）", "$1+x=\\pm1.5$（两边开平方）", "$\\therefore x_1=0.5$，$x_2=-2.5$", "$x_2=-2.5$ 是负数，销售额在增长，不合题意，舍去", "$\\therefore x=0.5=50\\%$"], why: "方程左边是 $5$ 乘 $(1+x)$ 的平方，两边除以 $5$ 以后就能直接开平方。" }],
  crux: 1, end: [2, "$\\therefore x=0.5=50\\%$"],
  check: "每天增长 $50\\%$：$5\\times1.5=7.5$，$7.5\\times1.5=11.25$，和题目相符。",
  pitfalls: ["把 $11.25$ 当成三天的总和，列成 $5+5(1+x)+5(1+x)^2=11.25$。题目说的是“单日销售额”。", "忘了舍去 $x=-2.5$。"],
  summary: "平均增长率问题：原来的量乘 $(1+x)$ 的平方等于两次增长后的量，再舍去不合题意的根。" },

"14": { answer: "$n^2:(n-1)^2$ 或 $n^2:(n+1)^2$（$n>1$）。例如 $n=2$ 时是 $4:1$ 或 $4:9$；$n=3$ 时是 $9:4$ 或 $9:16$",
  keys: [
    { q: "▱ABCD", m: "$AD$ 与 $BC$ 平行且相等，有平行线就能找到相似三角形。", at: [[1, "$\\therefore AD\\parallel BC$，$AD=BC$"]] },
    { q: "点 F 在直线 AD 上", m: "说的是“直线”，不是“线段”，点 $F$ 可能在线段 $AD$ 上，也可能在 $DA$ 的延长线上，要分两种情况。", at: [[2, "先看点 $F$ 在线段 $AD$ 上"], [3, "点 $F$ 在线段 $DA$ 的延长线上"]] },
    { q: "AF = (1/n)AD", m: "能用 $AD$ 表示出 $DF$，再求 $BC$ 与 $DF$ 的比。", at: [[2, "$DF=AD-AF=AD-\\dfrac{1}{n}AD=\\dfrac{n-1}{n}AD$"], [3, "$DF=AD+AF=AD+\\dfrac{1}{n}AD=\\dfrac{n+1}{n}AD$"]] },
    { goal: true, q: "S△BCE : S△DEF", m: "相似三角形的面积比等于对应边的比的平方。" }],
  knowledge: [
    { name: "相似三角形的判定", content: "两角分别相等的两个三角形相似。有平行线时，用内错角找相等的角。" },
    { name: "相似三角形的面积比", content: "相似三角形的面积的比等于相似比的平方。" }],
  idea: "先证明 $\\triangle BCE$ 与 $\\triangle DFE$ 相似，把面积比变成 $BC$ 与 $DF$ 的比的平方。再按点 $F$ 的两种位置分别求 $DF$。",
  steps: [
    { title: "证相似，把面积比变成边的比", work: ["$\\because$ 四边形 $ABCD$ 是平行四边形", "$\\therefore AD\\parallel BC$，$AD=BC$（平行四边形的对边平行且相等）", "$\\therefore\\angle EBC=\\angle EDF$，$\\angle ECB=\\angle EFD$（两直线平行，内错角相等）", "$\\therefore\\triangle BCE\\sim\\triangle DFE$（两角分别相等的两个三角形相似）", "$\\therefore S_{\\triangle BCE}:S_{\\triangle DEF}=\\left(\\dfrac{BC}{DF}\\right)^2$（相似三角形的面积比等于相似比的平方）"], why: "$BC\\parallel DF$，$BD$ 与 $CF$ 又相交于点 $E$，平行线能给出两对相等的内错角，所以想到证相似。" },
    { title: "情况一：点 F 在线段 AD 上", work: ["$\\because n>1$，$\\therefore AF=\\dfrac{1}{n}AD<AD$，点 $F$ 不会在点 $D$ 的外侧，只有两种位置：在线段 $AD$ 上，或在线段 $DA$ 的延长线上", "先看点 $F$ 在线段 $AD$ 上（第一幅图）", "$DF=AD-AF=AD-\\dfrac{1}{n}AD=\\dfrac{n-1}{n}AD$", "$\\because BC=AD$", "$\\therefore\\dfrac{BC}{DF}=\\dfrac{n}{n-1}$", "$\\therefore S_{\\triangle BCE}:S_{\\triangle DEF}=n^2:(n-1)^2$"], why: "点 $F$ 在 $A$、$D$ 之间，$DF$ 是 $AD$ 减去 $AF$。" },
    { title: "情况二：点 F 在 DA 的延长线上", work: ["点 $F$ 在线段 $DA$ 的延长线上（第二幅图，$AF$ 是红色虚线）", "$DF=AD+AF=AD+\\dfrac{1}{n}AD=\\dfrac{n+1}{n}AD$", "$\\because BC=AD$", "$\\therefore\\dfrac{BC}{DF}=\\dfrac{n}{n+1}$", "$\\therefore S_{\\triangle BCE}:S_{\\triangle DEF}=n^2:(n+1)^2$", "综合两种情况，$S_{\\triangle BCE}:S_{\\triangle DEF}$ 是 $n^2:(n-1)^2$ 或 $n^2:(n+1)^2$"], why: "点 $F$ 在点 $A$ 的外侧，$DF$ 是 $AD$ 加上 $AF$。" },
    { title: "代入具体的数", work: ["$n=2$ 时：$n^2:(n-1)^2=4:1$，$n^2:(n+1)^2=4:9$", "$n=3$ 时：$n^2:(n-1)^2=9:4$，$n^2:(n+1)^2=9:16$"], why: "原卷的分母看不清，知道分母是几，就把 $n$ 换成几。" }],
  crux: 1, end: [3, "$n^2:(n-1)^2$ 或 $n^2:(n+1)^2$"],
  figures: [
    { svg: '<svg viewBox="0 0 390 226" xmlns="http://www.w3.org/2000/svg"><polygon points="54,194 270,194 223.2,104" fill="#2563eb" fill-opacity="0.15"/><polygon points="336,44 223.2,104 192,44" fill="#e11d48" fill-opacity="0.15"/><line x1="120" y1="44" x2="54" y2="194" stroke="#1f2937" stroke-width="1.6"/><line x1="54" y1="194" x2="270" y2="194" stroke="#1f2937" stroke-width="1.6"/><line x1="270" y1="194" x2="336" y2="44" stroke="#1f2937" stroke-width="1.6"/><line x1="336" y1="44" x2="120" y2="44" stroke="#1f2937" stroke-width="1.6"/><line x1="54" y1="194" x2="336" y2="44" stroke="#1f2937" stroke-width="1.6"/><line x1="270" y1="194" x2="192" y2="44" stroke="#1f2937" stroke-width="1.6"/><text x="42" y="202" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="282" y="204" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="349" y="46" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="108" y="46" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="192" y="35" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">F</text><text x="218.2" y="128" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text></svg>', caption: "情况一：点 F 在线段 AD 上（按 n＝3 画）。", legend: [{ color: "#2563eb", style: "fill", label: "△BCE" }, { color: "#e11d48", style: "fill", label: "△DEF" }] },
    { svg: '<svg viewBox="0 0 390 226" xmlns="http://www.w3.org/2000/svg"><polygon points="54,194 270,194 174.9,129.7" fill="#2563eb" fill-opacity="0.15"/><polygon points="336,44 174.9,129.7 48,44" fill="#e11d48" fill-opacity="0.15"/><line x1="120" y1="44" x2="54" y2="194" stroke="#1f2937" stroke-width="1.6"/><line x1="54" y1="194" x2="270" y2="194" stroke="#1f2937" stroke-width="1.6"/><line x1="270" y1="194" x2="336" y2="44" stroke="#1f2937" stroke-width="1.6"/><line x1="336" y1="44" x2="120" y2="44" stroke="#1f2937" stroke-width="1.6"/><line x1="54" y1="194" x2="336" y2="44" stroke="#1f2937" stroke-width="1.6"/><line x1="270" y1="194" x2="48" y2="44" stroke="#1f2937" stroke-width="1.6"/><line x1="120" y1="44" x2="48" y2="44" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><text x="42" y="202" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="282" y="204" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="349" y="46" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="120" y="35" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="36" y="46" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">F</text><text x="174.9" y="153.7" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text></svg>', caption: "情况二：点 F 在线段 DA 的延长线上（按 n＝3 画）。", legend: [{ color: "#2563eb", style: "fill", label: "△BCE" }, { color: "#e11d48", style: "fill", label: "△DEF" }, { color: "#e11d48", style: "dash", label: "DA 延长出去的一段 AF" }] }],
  pitfalls: ["只画点 $F$ 在线段 $AD$ 上的情况，漏掉一个答案。题目写的是“直线 $AD$”。", "求出 $BC:DF$ 就当成面积比，忘了平方。"],
  summary: "点在“直线”上要分类讨论；相似三角形的面积比是边的比的平方。",
  stemIssue: "原卷扫描件里，“AF =”后面分数的分母少了一个数字，看不出原来是几。这里用 $n$ 表示这个数，并且取 $n>1$（也就是 $AF$ 比 $AD$ 短），写出两种情况的结果；找到原题的数字后，把 $n$ 换成这个数就是答案。" },

"15": { answer: "$\\dfrac{405}{16}$",
  keys: [
    { q: "点 A 的坐标为 (1, 0)，点 D 的坐标为 (0, 2)", m: "$OA=1$，$OD=2$，能求出第一个正方形的边长，也知道了两条直角边的比是 $1:2$。", at: [[1, "$\\therefore OA=1$，$OD=2$"]] },
    { q: "正方形 ABCD", m: "四条边相等，每个角都是直角，用来找相等的角。", at: [[2, "$\\therefore\\angle DAB=\\angle ABC=90^\\circ$，$AB=BC=AD=\\sqrt{5}$"]] },
    { q: "延长 CB 交 x 轴于点 A₁，作正方形 A₁B₁C₁C", m: "第二个正方形的边长是 $A_1C$，等于 $BC$ 加上 $BA_1$。", at: [[3, "$A_1C=BC+BA_1=\\sqrt{5}+\\dfrac{\\sqrt{5}}{2}=\\dfrac{3\\sqrt{5}}{2}$"]] },
    { q: "延长 C₁B₁ 交 x 轴于点 A₂，作正方形 A₂B₂C₂C₁", m: "第三个正方形的边长是 $A_2C_1$，等于 $C_1B_1$ 加上 $B_1A_2$，求法和第二个正方形一样。", at: [[4, "$A_2C_1=C_1B_1+B_1A_2=\\dfrac{3\\sqrt{5}}{2}+\\dfrac{3\\sqrt{5}}{4}=\\dfrac{9\\sqrt{5}}{4}$"]] },
    { goal: true, q: "正方形 A₂B₂C₂C₁ 的面积", m: "先求边长 $A_2C_1$，再平方。" }],
  knowledge: [
    { name: "相似三角形的判定和性质", content: "两角分别相等的两个三角形相似；相似三角形的对应边成比例。" },
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。" }],
  idea: "三个正方形一个接一个，先求第一个的边长 $AD$，再用相似求多出来的 $BA_1$，得到第二个的边长。用同样的办法求第三个的边长。",
  steps: [
    { title: "求第一个正方形的边长", work: ["$\\because A(1,0)$，$D(0,2)$", "$\\therefore OA=1$，$OD=2$", "$AD=\\sqrt{OA^2+OD^2}=\\sqrt{1^2+2^2}=\\sqrt{5}$（勾股定理）"], why: "$AD$ 是 $\\mathrm{Rt}\\triangle AOD$ 的斜边，两条直角边由坐标直接得到。" },
    { title: "证明 △DOA 与 △ABA₁ 相似", work: ["$\\because$ 四边形 $ABCD$ 是正方形", "$\\therefore\\angle DAB=\\angle ABC=90^\\circ$，$AB=BC=AD=\\sqrt{5}$", "$\\because$ 点 $A_1$ 在 $CB$ 的延长线上，$\\therefore\\angle ABA_1=180^\\circ-90^\\circ=90^\\circ$", "$\\angle ODA+\\angle OAD=90^\\circ$（直角三角形的两个锐角互余）", "$\\angle BAA_1+\\angle OAD=180^\\circ-\\angle DAB=90^\\circ$（平角的定义）", "$\\therefore\\angle ODA=\\angle BAA_1$（同角的余角相等）", "又 $\\because\\angle DOA=\\angle ABA_1=90^\\circ$", "$\\therefore\\triangle DOA\\sim\\triangle ABA_1$（两角分别相等的两个三角形相似）"], why: "在点 $A$ 处，$\\angle OAD$、$\\angle DAB$、$\\angle BAA_1$ 拼成一个平角。中间的 $\\angle DAB$ 是直角，所以 $\\angle OAD$ 与 $\\angle BAA_1$ 互余，由此能找到相等的角。" },
    { title: "求第二个正方形的边长", work: ["$\\because\\triangle DOA\\sim\\triangle ABA_1$", "$\\therefore\\dfrac{BA_1}{AB}=\\dfrac{OA}{OD}=\\dfrac{1}{2}$（相似三角形的对应边成比例）", "$\\therefore BA_1=\\dfrac{1}{2}AB=\\dfrac{\\sqrt{5}}{2}$", "$A_1C=BC+BA_1=\\sqrt{5}+\\dfrac{\\sqrt{5}}{2}=\\dfrac{3\\sqrt{5}}{2}$"], why: "第二个正方形的边 $A_1C$ 由 $BC$ 和 $BA_1$ 两段组成，只缺 $BA_1$。" },
    { title: "用同样的办法求第三个正方形的边长", work: ["$\\because$ 四边形 $A_1B_1C_1C$ 是正方形", "$\\therefore A_1B_1\\perp A_1C$，$A_1B_1=C_1B_1=A_1C=\\dfrac{3\\sqrt{5}}{2}$", "又 $\\because AB\\perp A_1C$（$\\angle ABC=90^\\circ$），$\\therefore AB\\parallel A_1B_1$（同一平面内，垂直于同一条直线的两条直线平行）", "$\\therefore\\angle BAA_1=\\angle B_1A_1A_2$（两直线平行，同位角相等）", "$\\because$ 点 $A_2$ 在 $C_1B_1$ 的延长线上，$\\angle A_1B_1C_1=90^\\circ$，$\\therefore\\angle A_1B_1A_2=180^\\circ-90^\\circ=90^\\circ$", "$\\therefore\\angle ABA_1=\\angle A_1B_1A_2=90^\\circ$（$\\angle ABA_1=90^\\circ$ 由第 2 步得到）", "$\\therefore\\triangle ABA_1\\sim\\triangle A_1B_1A_2$（两角分别相等的两个三角形相似）", "$\\therefore\\dfrac{B_1A_2}{A_1B_1}=\\dfrac{BA_1}{AB}=\\dfrac{1}{2}$（相似三角形的对应边成比例）", "$\\therefore B_1A_2=\\dfrac{1}{2}A_1B_1=\\dfrac{3\\sqrt{5}}{4}$", "$A_2C_1=C_1B_1+B_1A_2=\\dfrac{3\\sqrt{5}}{2}+\\dfrac{3\\sqrt{5}}{4}=\\dfrac{9\\sqrt{5}}{4}$"], why: "图形的摆法和前面一样，$x$ 轴与正方形的边的夹角不变，所以直角边的比还是 $1:2$。" },
    { title: "求面积", work: ["正方形 $A_2B_2C_2C_1$ 的面积是 $\\left(\\dfrac{9\\sqrt{5}}{4}\\right)^2=\\dfrac{81\\times5}{16}=\\dfrac{405}{16}$"], why: "正方形的面积是边长的平方。" }],
  crux: 2, end: [5, "$\\left(\\dfrac{9\\sqrt{5}}{4}\\right)^2=\\dfrac{81\\times5}{16}=\\dfrac{405}{16}$"],
  check: "后一个正方形的边长都是前一个的 $\\dfrac{3}{2}$ 倍，面积就是前一个的 $\\dfrac{9}{4}$ 倍。第一个正方形的面积是 $5$，第三个是 $5\\times\\dfrac{9}{4}\\times\\dfrac{9}{4}=\\dfrac{405}{16}$。",
  pitfalls: ["把 $BA_1$ 当成第二个正方形的边长。第二个正方形的边长是整条 $A_1C$。", "求出边长 $\\dfrac{9\\sqrt{5}}{4}$ 就停下，题目要的是面积。"],
  summary: "一串正方形的问题：先求出相邻两个正方形边长的比，后面每一个都按这个比放大。" },

"16": { answer: "$3$",
  keys: [
    { q: "√9 × √3", m: "$\\sqrt{9}$ 能开尽，等于 $3$。", at: [[1, "$\\sqrt{9}\\times\\sqrt{3}=3\\sqrt{3}$"]] },
    { q: "√48 / 2", m: "$48=16\\times3$，$\\sqrt{48}$ 能化简。", at: [[1, "$\\dfrac{\\sqrt{48}}{2}=\\dfrac{4\\sqrt{3}}{2}=2\\sqrt{3}$"]] },
    { q: "6√(1/3)", m: "根号里有分母，要先化去分母。", at: [[1, "$6\\sqrt{\\dfrac{1}{3}}=6\\times\\dfrac{\\sqrt{3}}{3}=2\\sqrt{3}$"]] },
    { q: "÷ √3", m: "括号里都化成几个 $\\sqrt{3}$ 以后，再除以 $\\sqrt{3}$。", at: [[2, "$=3\\sqrt{3}\\div\\sqrt{3}$"]] }],
  knowledge: [{ name: "二次根式的混合运算", content: "先算括号里的：把每个根式化成最简，再合并被开方数相同的根式；最后算括号外的除法。" }],
  idea: "括号里的三项都化成几个 $\\sqrt{3}$，合并以后再除以 $\\sqrt{3}$。",
  steps: [
    { title: "化简括号里的每一项", work: ["$\\sqrt{9}\\times\\sqrt{3}=3\\sqrt{3}$（$\\sqrt{9}=3$）", "$\\dfrac{\\sqrt{48}}{2}=\\dfrac{4\\sqrt{3}}{2}=2\\sqrt{3}$（$\\sqrt{48}=\\sqrt{16\\times3}=4\\sqrt{3}$）", "$6\\sqrt{\\dfrac{1}{3}}=6\\times\\dfrac{\\sqrt{3}}{3}=2\\sqrt{3}$（$\\sqrt{\\dfrac{1}{3}}=\\sqrt{\\dfrac{3}{9}}=\\dfrac{\\sqrt{3}}{3}$）"], why: "括号里是加减，要先化成最简二次根式，才知道能不能合并。" },
    { title: "合并，再做除法", work: ["原式 $=(3\\sqrt{3}+2\\sqrt{3}-2\\sqrt{3})\\div\\sqrt{3}$", "$=3\\sqrt{3}\\div\\sqrt{3}$（合并同类二次根式：$3+2-2=3$）", "$=3$"], why: "三项的被开方数都是 $3$，可以合并。" }],
  crux: 1, end: [2, "$=3$"],
  check: "换成先除再加减：$\\sqrt{9}\\times\\sqrt{3}\\div\\sqrt{3}=3$，$\\dfrac{\\sqrt{48}}{2}\\div\\sqrt{3}=\\dfrac{\\sqrt{16}}{2}=2$，$6\\sqrt{\\dfrac{1}{3}}\\div\\sqrt{3}=6\\sqrt{\\dfrac{1}{9}}=2$，$3+2-2=3$，结果相同。",
  pitfalls: ["把 $6\\sqrt{\\dfrac{1}{3}}$ 算成 $\\sqrt{\\dfrac{6}{3}}=\\sqrt{2}$。根号外的 $6$ 不能直接放进根号里。", "把 $\\dfrac{\\sqrt{48}}{2}$ 算成 $\\sqrt{24}$。根号外的 $2$ 移进根号里要变成 $4$。"],
  summary: "二次根式混合运算：先化简，再合并，最后乘除。" },

"17": { answer: "$x_1=\\dfrac{-3+\\sqrt{17}}{4}$，$x_2=\\dfrac{-3-\\sqrt{17}}{4}$",
  keys: [
    { q: "2x² + 3x - 1 = 0", m: "右边已经是 $0$，可以直接读出三个系数，常数项是 $-1$，要带上负号。", at: [[1, "$a=2$，$b=3$，$c=-1$"]] },
    { goal: true, q: "解方程", m: "求出两个根。" }],
  knowledge: [{ name: "公式法解一元二次方程", content: "方程 $ax^2+bx+c=0$（$a\\ne0$），当 $b^2-4ac\\ge0$ 时（$b^2-4ac$ 叫做根的判别式），$x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}$。不容易因式分解时用。" }],
  idea: "左边不容易因式分解，用公式法：先写系数，再算 $b^2-4ac$，最后代入公式。",
  steps: [
    { title: "写出系数，算根的判别式", work: ["$a=2$，$b=3$，$c=-1$", "$b^2-4ac=3^2-4\\times2\\times(-1)=9+8=17$", "$\\because 17>0$，$\\therefore$ 方程有两个不相等的实数根"], why: "先算 $b^2-4ac$，看能不能开平方，也免得后面代入时出错。" },
    { title: "代入求根公式", work: ["$x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}=\\dfrac{-3\\pm\\sqrt{17}}{2\\times2}=\\dfrac{-3\\pm\\sqrt{17}}{4}$", "$\\therefore x_1=\\dfrac{-3+\\sqrt{17}}{4}$，$x_2=\\dfrac{-3-\\sqrt{17}}{4}$"], why: "$17$ 开方开不尽，结果保留根号。" }],
  crux: 1, end: [2, "$\\therefore x_1=\\dfrac{-3+\\sqrt{17}}{4}$，$x_2=\\dfrac{-3-\\sqrt{17}}{4}$"],
  check: "由根与系数的关系，两根的和应该是 $-\\dfrac{b}{a}=-\\dfrac{3}{2}$。把求出的两根相加：$\\dfrac{-3+\\sqrt{17}}{4}+\\dfrac{-3-\\sqrt{17}}{4}=\\dfrac{-6}{4}=-\\dfrac{3}{2}$，相等。",
  pitfalls: ["把 $c$ 写成 $1$，丢了负号，算出 $b^2-4ac=9-8=1$，两个根全错。", "分母写成 $2$。公式里的分母是 $2a$，这里 $2a=4$。"],
  summary: "用公式法：先化成一般形式，写出带符号的 $a$、$b$、$c$，再算判别式、代公式。" },

"18": { answer: "由 $AE\\parallel CF$，$AE=CF$ 得四边形 $AECF$ 是平行四边形，所以 $\\angle FAE=\\angle FCE$（证明见步骤）",
  keys: [
    { q: "▱ABCD", m: "对边 $AB$ 与 $CD$ 平行，$AE$、$CF$ 分别在这两条边上，所以也平行。", at: [[1, "$\\therefore AB\\parallel CD$"]] },
    { q: "点 E，F 分别在 AB、CD 上", m: "$AE$ 是 $AB$ 的一部分，$CF$ 是 $CD$ 的一部分。", at: [[1, "$\\because$ 点 $E$ 在 $AB$ 上，点 $F$ 在 $CD$ 上"]] },
    { q: "AE = CF", m: "一组对边已经相等，再有平行就能得到平行四边形。", at: [[1, "又 $\\because AE=CF$"]] },
    { goal: true, q: "∠FAE = ∠FCE", m: "$\\angle FAE$ 和 $\\angle FCE$ 是四边形 $AECF$ 的一组对角。" }],
  knowledge: [
    { name: "平行四边形的判定", content: "一组对边平行且相等的四边形是平行四边形。" },
    { name: "平行四边形的性质", content: "平行四边形的对边平行，对角相等。" }],
  idea: "要证的两个角是四边形 $AECF$ 的对角。只要证明四边形 $AECF$ 是平行四边形，两个角就相等。",
  steps: [
    { title: "证明四边形 AECF 是平行四边形", work: ["$\\because$ 四边形 $ABCD$ 是平行四边形", "$\\therefore AB\\parallel CD$（平行四边形的对边平行）", "$\\because$ 点 $E$ 在 $AB$ 上，点 $F$ 在 $CD$ 上", "$\\therefore AE\\parallel CF$", "又 $\\because AE=CF$", "$\\therefore$ 四边形 $AECF$ 是平行四边形（一组对边平行且相等的四边形是平行四边形）"], why: "已知 $AE=CF$，只差 $AE\\parallel CF$，而平行可以从大平行四边形 $ABCD$ 得到。" },
    { title: "由对角相等得结论", work: ["$\\because$ 四边形 $AECF$ 是平行四边形", "$\\therefore\\angle FAE=\\angle FCE$（平行四边形的对角相等）"], why: "$A$ 和 $C$ 是四边形 $AECF$ 相对的两个顶点。" }],
  crux: 1, end: [2, "$\\therefore\\angle FAE=\\angle FCE$"],
  pitfalls: ["只写 $AE=CF$ 就说四边形 $AECF$ 是平行四边形。一组对边相等还不够，必须写出 $AE\\parallel CF$。"],
  summary: "证两个角相等，先看它们是不是某个四边形的对角，再证这个四边形是平行四边形。" },

"19": { answer: "（1）$m\\le5$；（2）$m=-11$，$x_2=-6$",
  keys: [
    { q: "x² + 4x + m - 1 = 0", m: "二次项系数是 $1$，一次项系数是 $4$，常数项是 $m-1$ 这个整体。", at: [[1, "$a=1$，$b=4$，$c=m-1$"], [3, "$\\therefore 2+x_2=-\\dfrac{4}{1}=-4$"]] },
    { q: "两个实数根", m: "没有说“不相等”，两个根可以相等，所以判别式大于或等于 $0$。", at: [[1, "$\\therefore b^2-4ac\\ge0$"]] },
    { q: "x₁ = 2", m: "$2$ 是方程的根，代入方程等号成立，可以求出 $m$。", at: [[2, "$2^2+4\\times2+m-1=0$"]] },
    { goal: true, q: "求 m 和 x₂ 的值", m: "先求 $m$，再求另一个根。" }],
  knowledge: [
    { name: "根的判别式", content: "方程 $ax^2+bx+c=0$（$a\\ne0$）有两个实数根时，$b^2-4ac\\ge0$；有两个不相等的实数根时，$b^2-4ac>0$。" },
    { name: "根与系数的关系", content: "两个根是 $x_1$、$x_2$ 时，$x_1+x_2=-\\dfrac{b}{a}$，$x_1x_2=\\dfrac{c}{a}$。知道一个根，求另一个根时用。" }],
  idea: "第（1）问用判别式列不等式。第（2）问把 $x_1=2$ 代入方程求 $m$，再用两根的和求 $x_2$。",
  steps: [
    { title: "第（1）问：用判别式求 m 的范围", work: ["$a=1$，$b=4$，$c=m-1$", "$\\because$ 方程有两个实数根", "$\\therefore b^2-4ac\\ge0$（根的判别式）", "$4^2-4\\times1\\times(m-1)\\ge0$", "$16-4m+4\\ge0$（去括号）", "$-4m\\ge-20$（移项、合并同类项）", "$\\therefore m\\le5$（两边除以 $-4$，不等号的方向改变）"], why: "题目说有两个实数根，这句话对应的就是判别式的符号。" },
    { title: "第（2）问：代入 x₁=2 求 m", work: ["$\\because x_1=2$ 是方程的根，把 $x=2$ 代入方程", "$2^2+4\\times2+m-1=0$", "$11+m=0$", "$\\therefore m=-11$"], why: "方程的根代入方程，等号一定成立，这时只剩 $m$ 一个未知数。" },
    { title: "用两根的和求 x₂", work: ["$\\because x_1+x_2=-\\dfrac{b}{a}$（根与系数的关系）", "$\\therefore 2+x_2=-\\dfrac{4}{1}=-4$（代入 $x_1=2$，$a=1$，$b=4$）", "$\\therefore x_2=-4-2=-6$"], why: "两根的和只和 $a$、$b$ 有关，不用解方程就能求另一个根。" }],
  crux: 1, end: [3, "$\\therefore x_2=-4-2=-6$"],
  check: "$m=-11$ 满足 $m\\le5$。两根的积是 $2\\times(-6)=-12$，$m-1=-11-1=-12$，相等。",
  pitfalls: ["把“两个实数根”当成“两个不相等的实数根”，写成 $m<5$，漏掉 $m=5$。", "解 $-4m\\ge-20$ 时，除以负数忘了改变不等号的方向，得到 $m\\ge5$。"],
  summary: "有两个实数根就写判别式大于或等于 $0$；知道一个根，先代入求字母，再用两根的和求另一个根。" },

"20": { answer: "（1）由 $\\angle BAD=90^\\circ$ 得平行四边形 $ABCD$ 是矩形（证明见步骤）；（2）$DF=\\dfrac{25}{3}$",
  keys: [
    { q: "DE ⊥ AC 于点 E", m: "$\\triangle ADE$ 和 $\\triangle DEC$ 都是直角三角形。", at: [[1, "$\\because DE\\perp AC$"], [3, "$\\because DE\\perp AC$，$\\therefore\\angle DEC=90^\\circ$"]] },
    { q: "∠ADF = ∠BAC", m: "把 $\\angle ADF$ 换成 $\\angle BAC$，就能和 $\\angle DAC$ 拼成 $\\angle BAD$。", at: [[2, "$\\because\\angle ADF=\\angle BAC$"]] },
    { q: "▱ABCD", m: "平行四边形只要有一个角是直角，就是矩形。", at: [[2, "$\\because$ 四边形 $ABCD$ 是平行四边形，$\\angle BAD=90^\\circ$"]] },
    { q: "延长 DE，CB 交于点 F", m: "点 $F$ 同时在直线 $DE$ 和直线 $CB$ 上，所以 $\\angle DCF$ 就是矩形的 $\\angle BCD$。", at: [[4, "$\\therefore\\angle DCF=\\angle BCD=90^\\circ$"]] },
    { q: "DE = 3，CE = 4", m: "$\\mathrm{Rt}\\triangle DEC$ 的两条直角边都知道，能求出 $DC$。", at: [[3, "$DC=\\sqrt{DE^2+CE^2}=\\sqrt{3^2+4^2}=5$"]] },
    { goal: true, q: "求线段 DF 的长", m: "找含有 $DF$ 的直角三角形，用相似求。" }],
  knowledge: [
    { name: "矩形的判定", content: "有一个角是直角的平行四边形是矩形。" },
    { name: "相似三角形的判定和性质", content: "两角分别相等的两个三角形相似；相似三角形的对应边成比例。" }],
  idea: "第（1）问：用等角替换，证明 $\\angle BAD=90^\\circ$。第（2）问：先求 $DC$，再证 $\\triangle DEC\\sim\\triangle DCF$，列比例式求 $DF$。",
  steps: [
    { title: "第（1）问：由垂直得两个角的和是 90°", work: ["$\\because DE\\perp AC$", "$\\therefore\\angle AED=90^\\circ$（垂直的定义）", "$\\therefore\\angle ADF+\\angle DAC=90^\\circ$（直角三角形的两个锐角互余，点 $E$ 在 $DF$ 和 $AC$ 上，$\\angle ADE$ 就是 $\\angle ADF$，$\\angle DAE$ 就是 $\\angle DAC$）"], why: "已知的等角里有 $\\angle ADF$，而 $\\angle ADF$ 是 $\\mathrm{Rt}\\triangle ADE$ 的一个锐角，所以先看 $\\mathrm{Rt}\\triangle ADE$。" },
    { title: "换角，得到直角和矩形", work: ["$\\because\\angle ADF=\\angle BAC$", "$\\therefore\\angle BAC+\\angle DAC=90^\\circ$（把 $\\angle ADF$ 换成 $\\angle BAC$）", "$\\therefore\\angle BAD=90^\\circ$", "$\\because$ 四边形 $ABCD$ 是平行四边形，$\\angle BAD=90^\\circ$", "$\\therefore$ 四边形 $ABCD$ 是矩形（有一个角是直角的平行四边形是矩形）"], why: "$\\angle BAC$ 和 $\\angle DAC$ 合起来正好是 $\\angle BAD$，这样就得到直角。" },
    { title: "第（2）问：求 DC", work: ["$\\because DE\\perp AC$，$\\therefore\\angle DEC=90^\\circ$", "在 $\\mathrm{Rt}\\triangle DEC$ 中，$DC=\\sqrt{DE^2+CE^2}=\\sqrt{3^2+4^2}=5$（勾股定理）"], why: "$DE$、$CE$ 是同一个直角三角形的两条直角边，先求出斜边 $DC$。" },
    { title: "证相似，求 DF", work: ["$\\because$ 四边形 $ABCD$ 是矩形，点 $F$ 在 $CB$ 的延长线上", "$\\therefore\\angle DCF=\\angle BCD=90^\\circ$（矩形的四个角都是直角）", "$\\therefore\\angle DEC=\\angle DCF=90^\\circ$", "又 $\\because\\angle EDC=\\angle CDF$（公共角）", "$\\therefore\\triangle DEC\\sim\\triangle DCF$（两角分别相等的两个三角形相似）", "$\\therefore\\dfrac{DE}{DC}=\\dfrac{DC}{DF}$（相似三角形的对应边成比例）", "$\\therefore\\dfrac{3}{5}=\\dfrac{5}{DF}$（代入 $DE=3$，$DC=5$）", "$\\therefore 3DF=25$（交叉相乘）", "$\\therefore DF=\\dfrac{25}{3}$"], why: "$DE$ 是 $DF$ 的一部分，$\\triangle DEC$ 和 $\\triangle DCF$ 有公共角 $\\angle EDC$，又各有一个直角，所以想到相似。" }],
  crux: 4, end: [4, "$\\therefore DF=\\dfrac{25}{3}$"],
  check: "换用面积：$CF=\\sqrt{DF^2-DC^2}=\\sqrt{\\dfrac{625}{9}-25}=\\dfrac{20}{3}$。在 $\\mathrm{Rt}\\triangle DCF$ 中，$CE$ 是斜边 $DF$ 上的高，$CE=\\dfrac{DC\\cdot CF}{DF}=5\\times\\dfrac{20}{3}\\div\\dfrac{25}{3}=4$，和已知相符。",
  pitfalls: ["第（1）问直接说 $\\angle BAD=90^\\circ$，没有写出换角的过程，证明不成立。", "写比例式时对应边写错，例如写成 $\\dfrac{DE}{DC}=\\dfrac{DF}{DC}$。先写相似时要把对应的顶点按顺序写好。"],
  summary: "证矩形先找一个直角；直角三角形斜边上有垂线时，用公共角证相似求线段。" },

"21": { answer: "（1）$104$；（2）$25$",
  keys: [
    { q: "a = √3 - 4，b = √3 + 4", m: "两个数只有中间的符号不同，和、差、积都很简单，先算出来备用。", at: [[1, "$ab=(\\sqrt{3}-4)(\\sqrt{3}+4)=(\\sqrt{3})^2-4^2=3-16=-13$"]] },
    { q: "a²b - ab²", m: "两项都有公因式 $ab$，提出来就能用 $ab$ 和 $a-b$。", at: [[2, "$a^2b-ab^2=ab(a-b)$"]] },
    { q: "a² + ab + b²", m: "比 $(a+b)^2$ 少一个 $ab$，可以用 $a+b$ 和 $ab$ 来算。", at: [[3, "$a^2+ab+b^2=(a+b)^2-ab$"]] }],
  knowledge: [
    { name: "平方差公式", content: "$(a+b)(a-b)=a^2-b^2$。" },
    { name: "完全平方公式的变形", content: "$a^2+b^2=(a+b)^2-2ab$，所以 $a^2+ab+b^2=(a+b)^2-ab$。知道 $a+b$ 和 $ab$ 时用。" }],
  idea: "不要直接代入。先求 $a+b$、$a-b$、$ab$，再把两个式子变形成只含这三个量的式子。",
  steps: [
    { title: "先求和、差、积", work: ["$a+b=(\\sqrt{3}-4)+(\\sqrt{3}+4)=2\\sqrt{3}$", "$a-b=(\\sqrt{3}-4)-(\\sqrt{3}+4)=-8$", "$ab=(\\sqrt{3}-4)(\\sqrt{3}+4)=(\\sqrt{3})^2-4^2=3-16=-13$（平方差公式）"], why: "$a$ 和 $b$ 一个是减 $4$、一个是加 $4$，相加、相减、相乘都能消去一部分。" },
    { title: "第（1）问：提公因式", work: ["$a^2b-ab^2=ab(a-b)$（提公因式 $ab$）", "$=(-13)\\times(-8)$（代入 $ab=-13$，$a-b=-8$）", "$=104$"], why: "提出 $ab$ 以后，剩下的正好是第 1 步求过的 $a-b$。" },
    { title: "第（2）问：配成完全平方", work: ["$a^2+ab+b^2=(a+b)^2-ab$（$(a+b)^2=a^2+2ab+b^2$，多了一个 $ab$，要减去）", "$=(2\\sqrt{3})^2-(-13)$（代入 $a+b=2\\sqrt{3}$，$ab=-13$）", "$=12+13=25$"], why: "式子里有 $a^2$ 和 $b^2$，想到完全平方公式，再调整 $ab$ 的个数。" }],
  crux: 1, end: [3, "$=12+13=25$"],
  check: "第（2）问直接算：$a^2=19-8\\sqrt{3}$，$b^2=19+8\\sqrt{3}$，$a^2+b^2=38$，$38+(-13)=25$，结果相同。",
  pitfalls: ["把 $a-b$ 算成 $0$ 或 $8$。减去 $b$ 时，$+4$ 要变成 $-4$，所以 $-4-4=-8$。", "第（2）问写成 $(a+b)^2$，忘了减去多出来的 $ab$。"],
  summary: "两个数只差一个符号时，先求和、差、积，再把式子变形后整体代入。" },

"22": { answer: "（1）$BE=GE$；（2）$AF\\cdot FE=GF\\cdot BF$ 成立（证明见步骤）",
  keys: [
    { q: "正方形 ABCD 的对角线 AC", m: "$AC$ 平分 $\\angle DAB$，$\\angle DAC=\\angle BAC=45^\\circ$。", at: [[1, "$\\therefore AC$ 平分 $\\angle DAB$"], [4, "$\\therefore\\angle GAF=\\angle DAC=45^\\circ$"]] },
    { q: "E 为 AC 上一点", m: "角平分线上的点到角两边的距离相等，提醒我们从 $E$ 向两边作垂线。", at: [[1, "$\\therefore EM=EN$"]] },
    { q: "∠BEG = 90°", m: "$\\angle BEG$ 和 $\\angle MEN$ 都是直角，去掉公共的部分，剩下的角相等。", at: [[2, "$\\because\\angle BEN+\\angle GEN=\\angle BEG=90^\\circ$"], [4, "$\\because\\angle BEG=90^\\circ$，$BE=GE$"]] },
    { q: "BG 交 AC 于点 F", m: "$\\triangle AFG$ 和 $\\triangle BFE$ 在点 $F$ 处有一对对顶角。", at: [[5, "$\\because\\angle AFG=\\angle BFE$"]] },
    { goal: true, q: "AF · FE = GF · BF", m: "把乘积式改写成比例式 $\\dfrac{AF}{BF}=\\dfrac{GF}{FE}$，就知道要证哪两个三角形相似。" }],
  knowledge: [
    { name: "角平分线的性质", content: "角平分线上的点到角两边的距离相等。" },
    { name: "全等三角形的判定（ASA）", content: "两角和它们的夹边分别相等的两个三角形全等。" },
    { name: "相似三角形的判定和性质", content: "两角分别相等的两个三角形相似；相似三角形的对应边成比例。证明两条线段的积相等时用。" }],
  idea: "第（1）问：过 $E$ 向 $AD$、$AB$ 作垂线，证明两个直角三角形全等。第（2）问：由第（1）问得到 $45^\\circ$ 的角，再证 $\\triangle AFG\\sim\\triangle BFE$。",
  steps: [
    { title: "第（1）问：作两条垂线，得到相等的边", work: ["猜想 $BE=GE$，理由如下", "过点 $E$ 作 $EM\\perp AD$ 于点 $M$（红色虚线），$EN\\perp AB$ 于点 $N$（蓝色虚线）", "$\\because AC$ 是正方形 $ABCD$ 的对角线", "$\\therefore AC$ 平分 $\\angle DAB$（正方形的每条对角线平分一组对角）", "$\\therefore EM=EN$（角平分线上的点到角两边的距离相等）", "$\\because\\angle EMA=\\angle MAN=\\angle ENA=90^\\circ$（垂直的定义，正方形的四个角都是直角）", "$\\therefore$ 四边形 $AMEN$ 是矩形（有三个角是直角的四边形是矩形）", "$\\therefore\\angle MEN=90^\\circ$（矩形的四个角都是直角）"], why: "点 $E$ 在 $\\angle DAB$ 的平分线上，向角的两边作垂线，马上得到一对相等的线段。" },
    { title: "证明 ∠GEM=∠BEN", work: ["$\\because\\angle GEM+\\angle GEN=\\angle MEN=90^\\circ$", "$\\because\\angle BEN+\\angle GEN=\\angle BEG=90^\\circ$", "$\\therefore\\angle GEM=\\angle BEN$（同角的余角相等）"], why: "两个直角 $\\angle MEN$ 和 $\\angle BEG$ 有公共部分 $\\angle GEN$，各减去 $\\angle GEN$，剩下的角相等。" },
    { title: "证全等，得到 BE=GE", work: ["在 $\\triangle GEM$ 和 $\\triangle BEN$ 中", "$\\angle GME=\\angle BNE=90^\\circ$，$EM=EN$，$\\angle GEM=\\angle BEN$", "$\\therefore\\triangle GEM\\cong\\triangle BEN$（ASA）", "$\\therefore GE=BE$（全等三角形的对应边相等）"], why: "$GE$ 和 $BE$ 分别是这两个直角三角形的斜边，全等就能得到相等。" },
    { title: "第（2）问：找出两个 45° 的角", work: ["$\\because\\angle BEG=90^\\circ$，$BE=GE$（第 3 步已证）", "$\\therefore\\angle EBF=\\angle EBG=45^\\circ$（等腰直角三角形的底角是 $45^\\circ$）", "$\\because AC$ 是正方形 $ABCD$ 的对角线", "$\\therefore\\angle GAF=\\angle DAC=45^\\circ$（点 $G$ 在 $AD$ 上，点 $F$ 在 $AC$ 上；正方形的对角线平分一组对角）", "$\\therefore\\angle GAF=\\angle EBF$"], why: "第（1）问的结论说明 $\\triangle BEG$ 是等腰直角三角形，能得到 $45^\\circ$ 的角，和正方形对角线的 $45^\\circ$ 对上。" },
    { title: "证相似，把比例式化成乘积式", work: ["$\\because\\angle AFG=\\angle BFE$（对顶角相等），$\\angle GAF=\\angle EBF$（第 4 步）", "$\\therefore\\triangle AFG\\sim\\triangle BFE$（两角分别相等的两个三角形相似）", "$\\therefore\\dfrac{AF}{BF}=\\dfrac{GF}{FE}$（相似三角形的对应边成比例）", "$\\therefore AF\\cdot FE=GF\\cdot BF$（交叉相乘）"], why: "要证的四条线段 $AF$、$FE$、$GF$、$BF$ 正好是 $\\triangle AFG$ 和 $\\triangle BFE$ 的边。" }],
  crux: 1, end: [5, "$\\therefore AF\\cdot FE=GF\\cdot BF$"],
  figures: [{ svg: '<svg viewBox="0 0 376 332" xmlns="http://www.w3.org/2000/svg"><polygon points="56,216.2 228.9,127.1 56,127.1" fill="#e11d48" fill-opacity="0.15"/><polygon points="318,300 228.9,127.1 228.9,300" fill="#2563eb" fill-opacity="0.15"/><line x1="56" y1="300" x2="318" y2="300" stroke="#1f2937" stroke-width="1.6"/><line x1="318" y1="300" x2="318" y2="38" stroke="#1f2937" stroke-width="1.6"/><line x1="318" y1="38" x2="56" y2="38" stroke="#1f2937" stroke-width="1.6"/><line x1="56" y1="38" x2="56" y2="300" stroke="#1f2937" stroke-width="1.6"/><line x1="56" y1="300" x2="318" y2="38" stroke="#1f2937" stroke-width="1.6"/><line x1="318" y1="300" x2="56" y2="38" stroke="#1f2937" stroke-width="1.6"/><line x1="56" y1="216.2" x2="228.9" y2="127.1" stroke="#1f2937" stroke-width="1.6"/><line x1="228.9" y1="127.1" x2="318" y2="300" stroke="#1f2937" stroke-width="1.6"/><line x1="318" y1="300" x2="56" y2="216.2" stroke="#1f2937" stroke-width="1.6"/><line x1="228.9" y1="127.1" x2="56" y2="127.1" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="228.9" y1="127.1" x2="228.9" y2="300" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><path d="M65 127.1L65 136.1L56 136.1" fill="none" stroke="#e11d48" stroke-width="1.3"/><path d="M228.9 291L219.9 291L219.9 300" fill="none" stroke="#2563eb" stroke-width="1.3"/><path d="M219.1 132.1L224.2 141.9L234 136.9" fill="none" stroke="#1f2937" stroke-width="1.3"/><path d="M194.9 127.1A34 34 0 0 0 198.7 142.7" fill="none" stroke="#16a34a" stroke-width="1.8"/><path d="M228.9 161.1A34 34 0 0 0 244.5 157.3" fill="none" stroke="#16a34a" stroke-width="1.8"/><text x="43" y="310" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="331" y="310" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="331" y="40" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="43" y="40" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="220.9" y="118.1" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text><text x="42" y="221.2" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">G</text><text x="42" y="132.1" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">M</text><text x="228.9" y="320" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">N</text><text x="187" y="194" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">O</text><text x="120.5" y="261.5" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">F</text></svg>', caption: "过点 E 作 AD、AB 的垂线。红色和蓝色两个直角三角形全等，所以 GE＝BE。",
    legend: [{ color: "#e11d48", style: "dash", label: "作 EM⊥AD 于点 M" }, { color: "#2563eb", style: "dash", label: "作 EN⊥AB 于点 N" }, { color: "#e11d48", style: "fill", label: "△GEM" }, { color: "#2563eb", style: "fill", label: "△BEN" }, { color: "#16a34a", style: "mark", label: "相等的角：∠GEM＝∠BEN" }] }],
  pitfalls: ["第（1）问只写猜想，不写理由，会丢掉证明的分。", "第（2）问写比例式时对应边写错。相似写成 $\\triangle AFG\\sim\\triangle BFE$ 后，$AF$ 对应 $BF$，$GF$ 对应 $EF$。"],
  summary: "正方形对角线上的点加一个直角，常向两边作垂线证全等；证乘积相等，就改写成比例式再证相似。" },

"23": { answer: "（1）每袋薯片应降价 $5$ 元；（2）不能，方程 $x^2-5x+25=0$ 没有实数根",
  keys: [
    { q: "每袋进价 5 元。当每袋售价为 15 元时，平均每天能卖出 20 袋", m: "不降价时，每袋赚 $15-5=10$ 元，每天卖 $20$ 袋。", at: [[1, "每袋的利润是 $15-5-x=10-x$（元）"]] },
    { q: "每袋价格每降低 2 元，每天销量会增加 8 袋", m: "每降低 $1$ 元就多卖 $4$ 袋。注意不是每降 $1$ 元多卖 $8$ 袋。", at: [[1, "每降价 $1$ 元，多卖 $8\\div2=4$（袋）"]] },
    { q: "想让利给消费者", m: "必须真的降价，降价 $0$ 元的解要舍去。", at: [[2, "$x=0$ 表示没有降价，没有让利给消费者，舍去"]] },
    { q: "利润达到 200 元", m: "这是一天的总利润，等于每袋利润乘每天销量。", at: [[2, "$(10-x)(20+4x)=200$"]] },
    { q: "能否通过降低价格实现 300 元的利润", m: "换成 $300$ 再列方程，看方程有没有实数根。", at: [[3, "$(10-x)(20+4x)=300$"]] }],
  knowledge: [
    { name: "利润问题", content: "总利润＝每件的利润×销量。降价时，每件的利润减少，销量增加。" },
    { name: "根的判别式", content: "$b^2-4ac<0$ 时，方程 $ax^2+bx+c=0$（$a\\ne0$）没有实数根。判断“能不能”时用。" }],
  idea: "设每袋降价 $x$ 元，先写出每袋利润和每天销量。两问都用“每袋利润×销量＝总利润”列方程，第（2）问看方程有没有实数根。",
  steps: [
    { title: "设未知数，表示每袋利润和销量", work: ["设每袋薯片降价 $x$ 元", "每袋的利润是 $15-5-x=10-x$（元）", "每降价 $1$ 元，多卖 $8\\div2=4$（袋）", "降价 $x$ 元，每天的销量是 $20+4x$（袋）"], why: "总利润由每袋利润和销量两个量决定，先把这两个量都用 $x$ 表示。" },
    { title: "第（1）问：利润是 200 元时列方程求解", work: ["$(10-x)(20+4x)=200$", "$200+40x-20x-4x^2=200$（去括号）", "$-4x^2+20x=0$（移项、合并同类项）", "$x^2-5x=0$（两边除以 $-4$）", "$x(x-5)=0$（提公因式）", "$\\therefore x_1=0$，$x_2=5$", "$x=0$ 表示没有降价，没有让利给消费者，舍去", "$\\therefore x=5$，每袋薯片应降价 $5$ 元"], why: "解出两个根后，要回到题目看哪个合适，“让利给消费者”说明降价要大于 $0$。" },
    { title: "第（2）问：利润是 300 元时看判别式", work: ["假设能实现，则 $(10-x)(20+4x)=300$", "$200+20x-4x^2=300$（去括号、合并同类项）", "$-4x^2+20x-100=0$（移项、合并同类项）", "$x^2-5x+25=0$（两边除以 $-4$）", "$b^2-4ac=(-5)^2-4\\times1\\times25=25-100=-75$", "$\\because -75<0$，$\\therefore$ 方程没有实数根", "$\\therefore$ 该超市每天不能通过降低价格实现 $300$ 元的利润"], why: "问“能否”，就先假设能，列出方程，再看方程有没有解。" }],
  crux: 1, end: [3, "$\\therefore$ 该超市每天不能通过降低价格实现 $300$ 元的利润"],
  check: "第（1）问：降价 $5$ 元后每袋赚 $10-5=5$ 元，卖 $20+4\\times5=40$ 袋，利润是 $5\\times40=200$ 元。第（2）问：把利润配方，$(10-x)(20+4x)=-4(x-2.5)^2+225$，最多是 $225$ 元，达不到 $300$ 元。",
  pitfalls: ["把销量写成 $20+8x$。每降 $2$ 元才多卖 $8$ 袋，每降 $1$ 元只多卖 $4$ 袋。", "第（1）问把 $x=0$ 也写进答案，没有注意“让利给消费者”。"],
  summary: "降价问题：设降价 $x$ 元，写出每件利润和销量，相乘等于总利润；问能否达到，就看判别式。" },

"24": { answer: "（1）$2$，$1$；（2）最小值是 $5$，此时 $x=2$；（3）面积的最大值是 $64\\ \\text{m}^2$，此时长与宽都是 $8\\ \\text{m}$",
  keys: [
    { q: "a + b ≥ 2√(ab)", m: "两个正数的积是固定的数时，和有最小值；和是固定的数时，积有最大值。", at: [[1, "$x+\\dfrac{1}{x}\\ge2\\sqrt{x\\cdot\\dfrac{1}{x}}$"], [3, "$x+\\dfrac{4}{x}\\ge2\\sqrt{x\\cdot\\dfrac{4}{x}}$"], [5, "$\\therefore x+(16-x)\\ge2\\sqrt{x(16-x)}$"]] },
    { q: "当且仅当 a = b 时取等号", m: "“当且仅当”的意思是：$a=b$ 时等号成立，$a$、$b$ 不相等时等号不成立。所以最小值或最大值在两个数相等时取到，用来求 $x$。", at: [[1, "当 $x=\\dfrac{1}{x}$ 时取等号"], [3, "当 $x=\\dfrac{4}{x}$ 时取等号"], [5, "当 $x=16-x$ 时取等号"]] },
    { q: "当 x > 0 时", m: "保证 $x$、$\\dfrac{1}{x}$、$\\dfrac{4}{x}$ 都是正数，才能用这个结论。", at: [[1, "$\\because x>0$，$\\therefore\\dfrac{1}{x}>0$"], [3, "$\\because x>0$，$\\therefore\\dfrac{4}{x}>0$"]] },
    { q: "木栏总长为 32 m", m: "矩形的周长是 $32$，所以长与宽的和是 $16$，是固定的数。", at: [[4, "$\\therefore$ 长与宽的和是 $32\\div2=16$（$\\text{m}$）"]] },
    { goal: true, q: "矩形地块 ABCD 面积的最大值", m: "面积是长与宽的积，和固定时求积的最大值。" }],
  knowledge: [{ name: "题目给出的结论", content: "$a>0$，$b>0$ 时，$a+b\\ge2\\sqrt{ab}$，当且仅当 $a=b$ 时取等号。使用时要做到三点：两个数都是正数；和或者积是固定的数；写出什么时候取等号。" }],
  idea: "每一问都先找出公式里的 $a$ 和 $b$。前两问的积是固定的数，求和的最小值；第（3）问的和是固定的数，求积的最大值。",
  steps: [
    { title: "第（1）问：把 1/x 看成 b", work: ["$\\because x>0$，$\\therefore\\dfrac{1}{x}>0$", "$x+\\dfrac{1}{x}\\ge2\\sqrt{x\\cdot\\dfrac{1}{x}}$（公式里的 $a$ 换成 $x$，$b$ 换成 $\\dfrac{1}{x}$）", "$\\because x\\cdot\\dfrac{1}{x}=1$，$\\therefore x+\\dfrac{1}{x}\\ge2$", "当 $x=\\dfrac{1}{x}$ 时取等号", "$x^2=1$（两边乘 $x$）", "$\\because x>0$，$\\therefore x=1$", "$\\therefore x+\\dfrac{1}{x}$ 的最小值是 $2$，此时 $x=1$"], why: "$x$ 和 $\\dfrac{1}{x}$ 的积是 $1$，是固定的数，正好能用题目给的结论。" },
    { title: "第（2）问：把分式拆开", work: ["$y=\\dfrac{x^2+x+4}{x}=\\dfrac{x^2}{x}+\\dfrac{x}{x}+\\dfrac{4}{x}$（分子的每一项都除以 $x$）", "$\\therefore y=x+\\dfrac{4}{x}+1$"], why: "原来的式子看不出 $a+b$ 的样子，拆开以后出现 $x+\\dfrac{4}{x}$，和第（1）问的 $x+\\dfrac{1}{x}$ 是同一类式子。" },
    { title: "求 y 的最小值", work: ["$\\because x>0$，$\\therefore\\dfrac{4}{x}>0$", "$x+\\dfrac{4}{x}\\ge2\\sqrt{x\\cdot\\dfrac{4}{x}}$（公式里的 $a$ 换成 $x$，$b$ 换成 $\\dfrac{4}{x}$）", "$\\because x\\cdot\\dfrac{4}{x}=4$，$\\therefore x+\\dfrac{4}{x}\\ge2\\sqrt{4}=4$", "$\\therefore y\\ge4+1=5$", "当 $x=\\dfrac{4}{x}$ 时取等号", "$x^2=4$（两边乘 $x$）", "$\\because x>0$，$\\therefore x=2$", "$\\therefore y$ 的最小值是 $5$，此时 $x=2$"], why: "只对 $x+\\dfrac{4}{x}$ 用结论，常数 $1$ 不变，最后再加上。" },
    { title: "第（3）问：设长和宽，表示面积", work: ["$\\because$ 矩形的周长是 $32\\ \\text{m}$", "$\\therefore$ 长与宽的和是 $32\\div2=16$（$\\text{m}$）", "设 $AB=x\\ \\text{m}$，则 $BC=(16-x)\\ \\text{m}$，$0<x<16$", "用 $S$（单位：$\\text{m}^2$）表示矩形 $ABCD$ 的面积，$S=x(16-x)$"], why: "四边都用木栏围，木栏总长就是周长，由周长得到长与宽的和。" },
    { title: "求面积的最大值", work: ["$\\because x>0$，$16-x>0$", "$\\therefore x+(16-x)\\ge2\\sqrt{x(16-x)}$（公式里的 $a$ 换成 $x$，$b$ 换成 $16-x$）", "$\\because x+(16-x)=16$，$x(16-x)=S$，$\\therefore 16\\ge2\\sqrt{S}$", "$\\therefore\\sqrt{S}\\le8$（两边除以 $2$）", "$\\therefore S\\le64$（两边都不是负数，两边平方）", "当 $x=16-x$ 时取等号", "解得 $x=8$，$16-x=16-8=8$", "$\\therefore$ 矩形 $ABCD$ 面积的最大值是 $64\\ \\text{m}^2$，此时长与宽都是 $8\\ \\text{m}$"], why: "长与宽的和是固定的 $16$，把结论反过来用，就能求出积的最大值。" }],
  crux: 2, end: [5, "$\\therefore$ 矩形 $ABCD$ 面积的最大值是 $64\\ \\text{m}^2$，此时长与宽都是 $8\\ \\text{m}$"],
  check: "第（3）问换用配方：$x(16-x)=-x^2+16x=64-(x-8)^2$，$(x-8)^2\\ge0$，所以面积最大是 $64$，此时 $x=8$，结果相同。",
  pitfalls: ["第（2）问拆分式时漏掉 $\\dfrac{x}{x}=1$，把最小值误写成 $4$。", "第（3）问把 $32$ 当成长与宽的和，算出面积 $256$。$32$ 是四条边的总长。", "只写最值，不写什么时候取等号，就求不出 $x$。"],
  summary: "用 $a+b\\ge2\\sqrt{ab}$ 求最值：先凑出固定的积或固定的和，再由 $a=b$ 求出 $x$。" },

"25": { answer: "（1）$\\dfrac{BD}{CE}=\\dfrac{3}{5}$；（2）四边形 $ABCG$ 是矩形（证明见步骤）；（3）$S_{\\triangle AME}=6$",
  keys: [
    { q: "AB = AD = 3，BC = DE = 4，∠ABC = ∠ADE = 90°", m: "两个三角形都是直角边为 $3$ 和 $4$ 的直角三角形，斜边 $AC=AE=5$。", at: [[1, "$AC=\\sqrt{AB^2+BC^2}=\\sqrt{3^2+4^2}=5$"]] },
    { q: "绕点 A 旋转", m: "点 $B$ 转到点 $D$，点 $C$ 转到点 $E$，转过的角相等。", at: [[1, "$\\therefore\\angle BAD=\\angle CAE$"]] },
    { q: "点 D 恰好落在 △ABC 的中线 BM 的延长线上", m: "$\\angle ABD$ 就是 $\\angle ABM$；$BM$ 又是直角三角形斜边上的中线，等于斜边的一半。", at: [[2, "$\\therefore BM=\\dfrac{1}{2}AC=AM$"], [2, "$\\because$ 点 $D$ 在 $BM$ 的延长线上"]] },
    { q: "连接 CE，交 BM 的延长线于点 G", m: "$G$ 在 $CE$ 上，所以 $\\angle ACE$ 就是 $\\angle MCG$。", at: [[3, "$\\therefore\\angle MAB=\\angle MCG$"], [4, "$\\because$ 点 $G$ 在 $CE$ 上"]] },
    { q: "在（2）的条件下", m: "第（2）问的结论可以直接用：四边形 $ABCG$ 是矩形。", at: [[4, "$\\because$ 四边形 $ABCG$ 是矩形"]] },
    { goal: true, q: "求 △AME 的面积", m: "$M$ 是 $AC$ 的中点，先求 $\\triangle ACE$ 的面积，再取一半。" }],
  knowledge: [
    { name: "相似三角形的判定和性质", content: "两边成比例且夹角相等的两个三角形相似；相似三角形的对应边成比例，对应角相等。" },
    { name: "直角三角形斜边上的中线", content: "直角三角形斜边上的中线等于斜边的一半。" },
    { name: "三角形的中线与面积", content: "三角形的一条中线把三角形分成面积相等的两部分（底相等，高相同）。" }],
  idea: "第（1）问证 $\\triangle ABD\\sim\\triangle ACE$。第（2）问用第（1）问相似得到的等角证明 $AB\\parallel CE$，再证 $AB=CG$。第（3）问用矩形求出 $AG$ 和 $CE$，先求 $\\triangle ACE$ 的面积再取一半。",
  steps: [
    { title: "第（1）问：证 △ABD 与 △ACE 相似", work: ["在 $\\mathrm{Rt}\\triangle ABC$ 中，$AC=\\sqrt{AB^2+BC^2}=\\sqrt{3^2+4^2}=5$（勾股定理）", "$\\because\\triangle ABC\\cong\\triangle ADE$（两个三角形纸片全等）", "$\\therefore AE=AC=5$（全等三角形的对应边相等）", "$\\because$ 纸片绕点 $A$ 旋转，点 $B$ 转到点 $D$，点 $C$ 转到点 $E$", "$\\therefore\\angle BAD=\\angle CAE$（对应点与旋转中心连线的夹角都等于旋转角）", "$\\because AB=AD=3$，$AC=AE=5$", "$\\therefore\\dfrac{AB}{AC}=\\dfrac{AD}{AE}=\\dfrac{3}{5}$", "$\\therefore\\triangle ABD\\sim\\triangle ACE$（两边成比例且夹角相等的两个三角形相似）", "$\\therefore\\dfrac{BD}{CE}=\\dfrac{AB}{AC}=\\dfrac{3}{5}$（相似三角形的对应边成比例）"], why: "$BD$ 在 $\\triangle ABD$ 中，$CE$ 在 $\\triangle ACE$ 中，这两个三角形都是等腰三角形，顶角又都是旋转角，所以想到相似。" },
    { title: "第（2）问：证明 ∠MAB=∠ACE", work: ["$\\because BM$ 是 $\\mathrm{Rt}\\triangle ABC$ 斜边 $AC$ 上的中线", "$\\therefore BM=\\dfrac{1}{2}AC=AM$（直角三角形斜边上的中线等于斜边的一半）", "$\\therefore\\angle MAB=\\angle ABM$（等边对等角）", "$\\because$ 点 $D$ 在 $BM$ 的延长线上", "$\\therefore\\angle ABM=\\angle ABD$（同一个角）", "$\\because\\triangle ABD\\sim\\triangle ACE$（第 1 步的理由在图 2 中同样成立）", "$\\therefore\\angle ABD=\\angle ACE$（相似三角形的对应角相等）", "$\\therefore\\angle MAB=\\angle ACE$（等量代换）"], why: "想证 $AB\\parallel CE$，就要证内错角 $\\angle MAB$ 与 $\\angle ACE$ 相等。第（1）问的相似给出 $\\angle ABD=\\angle ACE$，所以只要再证 $\\angle MAB=\\angle ABD$。" },
    { title: "证明四边形 ABCG 是矩形", work: ["$\\because$ 点 $M$ 在 $AC$ 上，点 $G$ 在 $CE$ 上，$\\angle MAB=\\angle ACE$", "$\\therefore\\angle MAB=\\angle MCG$（$\\angle ACE$ 与 $\\angle MCG$ 是同一个角）", "$\\therefore AB\\parallel CG$（内错角相等，两直线平行）", "$\\because BM$ 是中线，$\\therefore AM=CM$", "又 $\\because\\angle AMB=\\angle CMG$（对顶角相等）", "$\\therefore\\triangle ABM\\cong\\triangle CGM$（ASA）", "$\\therefore AB=CG$（全等三角形的对应边相等）", "$\\therefore$ 四边形 $ABCG$ 是平行四边形（一组对边平行且相等的四边形是平行四边形）", "$\\because\\angle ABC=90^\\circ$", "$\\therefore$ 四边形 $ABCG$ 是矩形（有一个角是直角的平行四边形是矩形）"], why: "已经有 $\\angle ABC=90^\\circ$，只要证出平行四边形，就能得到矩形。" },
    { title: "第（3）问：求 AG 和 CE", work: ["$\\because$ 四边形 $ABCG$ 是矩形", "$\\therefore AG=BC=4$，$CG=AB=3$，$\\angle AGC=90^\\circ$（矩形的对边相等，四个角都是直角）", "$\\because$ 点 $G$ 在 $CE$ 上", "$\\therefore\\angle AGE=180^\\circ-90^\\circ=90^\\circ$（平角的定义）", "在 $\\mathrm{Rt}\\triangle AGE$ 中，$EG=\\sqrt{AE^2-AG^2}=\\sqrt{5^2-4^2}=3$（勾股定理，$AE=5$ 由第 1 步求出）", "$\\therefore CE=CG+EG=3+3=6$"], why: "$AG\\perp CE$，所以 $AG$ 是 $\\triangle ACE$ 中 $CE$ 边上的高，只要再求出底 $CE$。" },
    { title: "求 △AME 的面积", work: ["$S_{\\triangle ACE}=\\dfrac{1}{2}\\cdot CE\\cdot AG=\\dfrac{1}{2}\\times6\\times4=12$（三角形的面积公式）", "$\\because M$ 是 $AC$ 的中点", "$\\therefore EM$ 是 $\\triangle ACE$ 的中线", "$\\therefore S_{\\triangle AME}=\\dfrac{1}{2}S_{\\triangle ACE}=\\dfrac{1}{2}\\times12=6$（中线把三角形分成面积相等的两部分）"], why: "$\\triangle AME$ 的高不好求，但 $M$ 是 $AC$ 的中点，所以 $\\triangle AME$ 的面积是 $\\triangle ACE$ 面积的一半。" }],
  crux: 2, end: [5, "$\\therefore S_{\\triangle AME}=\\dfrac{1}{2}S_{\\triangle ACE}=\\dfrac{1}{2}\\times12=6$"],
  check: "$EG$ 可以换一种方法求：$AE=AC=5$，$AG\\perp CE$，由等腰三角形三线合一得 $EG=CG=3$，结果相同。",
  pitfalls: ["第（2）问直接说 $AB\\parallel CE$，没有证明。图上看着平行不能当理由，要写出 $\\angle MAB=\\angle ACE$ 是怎么来的。", "第（3）问把 $AG$ 当成 $\\triangle AME$ 的高。$AG$ 垂直的是 $CE$，只能用来求 $\\triangle ACE$ 的面积。"],
  summary: "两个三角形绕公共顶点旋转，连接对应点得到的两个三角形相似；求不好直接算的三角形面积，用中点转成另一个三角形面积的一半。" }
} };
