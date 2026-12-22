/* 2025年6月济南市长清区八年级（下）期末数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-8-math-b-changqing-fin-2025"] = { q: {
"1": {
  answer: "A",
  knowledge: [{ name: "中心对称图形", content: "把一个图形绕某一点旋转 $180^\\circ$，旋转后的图形能和原来的图形重合，这个图形就叫中心对称图形，这个点叫对称中心。判断图标时，把图倒过来看，和原来一样的就是中心对称图形。" }],
  keys: [
    { goal: true, q: "不是中心对称图形的是", m: "注意有“不是”两个字：要选旋转 $180^\\circ$ 后和原图不重合的那个图标。" }],
  idea: "把每个图标绕中心旋转 $180^\\circ$（也就是倒过来看），再和原图比较。",
  steps: [
    { title: "把四个图标分别旋转 180° 再比较", work: ["自由式小轮车：图标中间的自行车倒过来后，和原来的自行车不重合。", "游泳、乒乓球、网球：旋转 $180^\\circ$ 后，都和原图重合。", "$\\therefore$ 不是中心对称图形的是自由式小轮车（中心对称图形的定义）。"], why: "中心对称图形的定义就是“旋转 $180^\\circ$ 后和原图重合”，所以直接动手转一转最快。" }],
  options: [
    { key: "A", correct: false, reason: "图标中间的自行车倒过来就变了样，旋转 $180^\\circ$ 后和原图不重合。" },
    { key: "B", correct: true, reason: "旋转 $180^\\circ$ 后，上面的人头转到下面，下面的人头转到上面，水波也重合。" },
    { key: "C", correct: true, reason: "旋转 $180^\\circ$ 后，左上的球拍转到右下，右下的球拍转到左上，图标和原图重合。" },
    { key: "D", correct: true, reason: "旋转 $180^\\circ$ 后，左上的球拍转到右下，右上的球拍转到左下，四个小球也重合。" }],
  pitfalls: ["把“轴对称”当成“中心对称”：轴对称是沿一条直线对折后重合，中心对称是旋转 $180^\\circ$ 后重合。"],
  summary: "判断中心对称图形，就把图倒过来看，和原来一样的才是。"
},
"2": {
  answer: "C",
  knowledge: [
    { name: "数轴上的数", content: "数轴上，原点左边的数是负数，原点右边的数是正数；右边的数总比左边的数大。" },
    { name: "不等式的基本性质", content: "不等式两边加（或减）同一个数，不等号方向不变；两边乘（或除以）同一个正数，方向不变；两边乘（或除以）同一个负数，方向改变。" }],
  keys: [
    { q: "在数轴上的对应点的位置如图所示", m: "从图上读出：$m$ 在 $0$ 的左边，$n$ 在 $0$ 的右边，就知道了 $m$、$n$ 的正负和大小。", at: [[1, "$m<0$"], [1, "$n>0$"]] },
    { goal: true, q: "判断正确的是", m: "四个选项逐个看，选不等式成立的那一个。" }],
  idea: "先从数轴上读出 $m$、$n$ 的正负和大小，再逐个判断选项。",
  steps: [
    { title: "从数轴上读出 m、n 的正负和大小", work: ["$m$ 在 $0$ 的左边，所以 $m<0$（原点左边的数是负数）。", "$n$ 在 $0$ 的右边，所以 $n>0$（原点右边的数是正数）。", "$\\therefore m<n$（负数小于正数）"], why: "选项里的式子都只和 $m$、$n$ 的正负、大小有关，不需要知道具体的数。" },
    { title: "判断 mn 的符号", work: ["$\\because m<0$，$n>0$", "$\\therefore mn<0$（两数相乘，异号得负）"], why: "$mn$ 是两个数的积，积的正负由两个数的符号决定。" }],
  crux: 1,
  end: [2, "$\\therefore mn<0$"],
  options: [
    { key: "A", correct: false, reason: "$m<n$ 的两边都加 $3$，不等号方向不变，应是 $m+3<n+3$。" },
    { key: "B", correct: false, reason: "$m<n$ 的两边都乘负数 $-3$，不等号方向要改变，应是 $-3m>-3n$。" },
    { key: "C", correct: true, reason: "$m$ 是负数，$n$ 是正数，异号两数的积是负数。" },
    { key: "D", correct: false, reason: "$m$ 比 $n$ 小，较小的数减较大的数得负数，应是 $m-n<0$。" }],
  pitfalls: ["不等式两边乘 $-3$ 时忘记改变不等号的方向，会误选 B。"],
  summary: "先从数轴读出正负和大小，再用不等式的性质逐项判断。"
},
"3": {
  answer: "D",
  knowledge: [{ name: "因式分解", content: "把一个多项式化成几个整式的积的形式，叫做因式分解。判断时看两点：左边是多项式；右边整个式子是乘积。" }],
  keys: [
    { goal: true, q: "属于因式分解的是", m: "要同时满足：左边是多项式，右边是几个整式相乘。" }],
  idea: "对照因式分解的定义，先看左边是不是多项式，再看右边最后是不是乘积。",
  steps: [
    { title: "找左边是多项式、右边是乘积的一项", work: ["D 项左边 $x^2-9$ 是多项式。", "D 项右边 $(x+3)(x-3)$ 是两个整式的积。", "$\\because x^2-9=x^2-3^2=(x+3)(x-3)$（平方差公式）", "$\\therefore$ D 项的变形属于因式分解（因式分解的定义）。"], why: "题目问的是“属于因式分解”，就用定义里的两个条件去对照。" }],
  options: [
    { key: "A", correct: false, reason: "左边 $6a^2b^2$ 是单项式，不是多项式。" },
    { key: "B", correct: false, reason: "左边是积，右边 $x^2-2x$ 是差，这是整式乘法，方向正好相反。" },
    { key: "C", correct: false, reason: "右边 $x(x+2)+1$ 最后一步是加 $1$，整个式子不是乘积。" },
    { key: "D", correct: true, reason: "左边是多项式，右边是两个整式的积，而且等式成立。" }],
  pitfalls: ["只看到右边有括号就认为是因式分解，会误选 C。要看整个右边是不是乘积。"],
  summary: "因式分解就是“多项式变成乘积”，左边、右边都要看。"
},
"4": {
  answer: "D",
  knowledge: [
    { name: "平方差公式", content: "$a^2-b^2=(a+b)(a-b)$。两个数的平方相减时，可以用它分解因式。" },
    { name: "分式的乘法", content: "分子乘分子，分母乘分母；分子、分母能分解因式的先分解，再约去相同的因式。" }],
  keys: [
    { q: "m - n = 2", m: "只给了 $m-n$ 的值，所以要把式子化成含有 $m-n$ 的形式，再整体代入。", at: [[3, "$\\because m-n=2$"]] },
    { q: "(m² - n²)", m: "这是平方差，能分解出 $m-n$ 这个因式。", at: [[1, "$m^2-n^2=(m+n)(m-n)$"]] },
    { goal: true, q: "的值是", m: "先化简，再把 $m-n$ 的值代入。" }],
  idea: "先把 $m^2-n^2$ 分解因式，再约分，最后把 $m-n=2$ 整体代入。",
  steps: [
    { title: "把分子分解因式", work: ["$m^2-n^2=(m+n)(m-n)$（平方差公式）"], why: "已知的是 $m-n$，而 $m^2-n^2$ 里正好藏着 $m-n$。" },
    { title: "约分", work: ["$\\dfrac{m^2-n^2}{m}\\cdot\\dfrac{2m}{m+n}$", "$=\\dfrac{(m+n)(m-n)}{m}\\cdot\\dfrac{2m}{m+n}$", "$=2(m-n)$（约去 $m$ 和 $m+n$）"], why: "第一个分式的分母 $m$ 能和 $2m$ 约，分子里的 $m+n$ 能和第二个分式的分母约。" },
    { title: "整体代入", work: ["$\\because m-n=2$", "$\\therefore 2(m-n)=2\\times2=4$"], why: "化简后只剩 $m-n$，不用分别求出 $m$ 和 $n$。" }],
  crux: 1,
  end: [3, "$\\therefore 2(m-n)=2\\times2=4$"],
  options: [
    { key: "A", correct: false, reason: "约分时漏掉了 $2m$ 里的系数 $2$，又把 $m-n$ 的符号弄反，才会得到 $-2$。" },
    { key: "B", correct: false, reason: "约分时漏掉了 $2m$ 里的系数 $2$，只算了 $m-n$。" },
    { key: "C", correct: false, reason: "把 $m^2-n^2$ 错写成 $(m+n)(n-m)$，符号反了。" },
    { key: "D", correct: true, reason: "化简得 $2(m-n)$，代入 $m-n=2$ 得 $4$。" }],
  check: "取一组满足 $m-n=2$ 的数，如 $m=3$，$n=1$：原式 $=\\dfrac{9-1}{3}\\times\\dfrac{6}{4}=4$，结果一致。",
  pitfalls: ["约去 $m$ 时把 $2m$ 整个约掉，漏了系数 $2$，结果会错成 $2$。"],
  summary: "已知 $m-n$ 的值，就把式子化简到只含 $m-n$，再整体代入。"
},
"5": {
  answer: "A",
  knowledge: [
    { name: "用对角线判定平行四边形", content: "对角线互相平分的四边形是平行四边形。" },
    { name: "用对角线判定矩形、菱形、正方形", content: "先要“对角线互相平分”（是平行四边形），再看：对角线相等的是矩形；对角线互相垂直的是菱形；对角线既相等又互相垂直的是正方形。" }],
  keys: [
    { goal: true, q: "说法中正确的是", m: "看每个说法的条件够不够；举得出反例的说法就是错的。" }],
  idea: "把每个说法和判定定理对照，看少了哪个条件。",
  steps: [
    { title: "和判定定理逐个对照", work: ["平行四边形的判定定理：对角线互相平分的四边形是平行四边形。A 项和这条定理完全一样，正确。", "B、C 两项都少了“对角线互相平分”这个条件。", "D 项少了“对角线相等”这个条件。"], why: "判定特殊四边形时，条件少一个，结论就不一定成立。" }],
  options: [
    { key: "A", correct: true, reason: "这就是平行四边形的一条判定定理。" },
    { key: "B", correct: false, reason: "反例：等腰梯形的对角线相等，但等腰梯形不是矩形。" },
    { key: "C", correct: false, reason: "反例：四边形 $ABCD$ 中，$AB=AD=3$，$CB=CD=5$，它的对角线互相垂直，但四条边不全相等，不是菱形。" },
    { key: "D", correct: false, reason: "对角线互相垂直且平分的四边形是菱形；对角线还要相等，才是正方形。" }],
  pitfalls: ["把“平行四边形”的前提漏掉：“对角线相等的平行四边形是矩形”是对的，“对角线相等的四边形是矩形”是错的。"],
  summary: "判定矩形、菱形、正方形，先保证是平行四边形，再加相等或垂直的条件。"
},
"6": {
  answer: "B",
  knowledge: [{ name: "分式方程的增根", content: "去分母后得到的整式方程的根，如果使原方程的分母等于 $0$，就是原分式方程的增根。求字母的值时，先由“分母等于 $0$”求出增根，再代入去分母后的整式方程。" }],
  keys: [
    { q: "m/(x + 1) - 1 = 2x/(x + 1)", m: "两边都乘 $x+1$，就能去掉分母，变成整式方程。", at: [[2, "$m-(x+1)=2x$"]] },
    { q: "有增根", m: "增根使分母 $x+1$ 等于 $0$，由此能求出 $x$ 的值。", at: [[1, "$\\therefore x+1=0$"]] },
    { goal: true, q: "则 m 的值是", m: "把增根代入去分母后的方程，解出 $m$。" }],
  idea: "先由分母等于 $0$ 求出增根，再把方程去分母，最后把增根代进去求 $m$。",
  steps: [
    { title: "求出增根", work: ["$\\because$ 方程有增根", "$\\therefore x+1=0$（增根使分母等于 $0$）", "$\\therefore x=-1$"], why: "看到“有增根”三个字，就想到分母等于 $0$。" },
    { title: "去分母", work: ["方程两边都乘 $x+1$，得", "$m-(x+1)=2x$"], why: "增根是整式方程的根，不能代入原来的分式方程，所以要先去分母。" },
    { title: "代入增根求 m", work: ["把 $x=-1$ 代入 $m-(x+1)=2x$，得 $m-(-1+1)=2\\times(-1)$", "$\\therefore m-0=-2$", "$\\therefore m=-2$"], why: "增根满足去分母后的整式方程，代入后就只剩 $m$ 一个未知数。" }],
  crux: 1,
  end: [3, "$\\therefore m=-2$"],
  options: [
    { key: "A", correct: false, reason: "去分母时，中间的 $-1$ 漏乘 $x+1$，写成 $m-1=2x$，代入 $x=-1$ 就会得到 $-1$。" },
    { key: "B", correct: true, reason: "增根 $x=-1$ 代入 $m-(x+1)=2x$，得 $m=-2$。" },
    { key: "C", correct: false, reason: "当 $m=1$ 时，去分母得 $1-(x+1)=2x$，解得 $x=0$，分母不为 $0$，没有增根。" },
    { key: "D", correct: false, reason: "计算 $2\\times(-1)$ 时丢了负号，才会得到 $2$。" }],
  pitfalls: ["去分母时漏乘不带分母的 $-1$，$m$ 的值就会算错。每一项都要乘 $x+1$。"],
  summary: "增根问题分三步：分母等于 $0$ 求增根，去分母，代入求字母。"
},
"7": {
  answer: "C",
  knowledge: [
    { name: "旋转的性质", content: "旋转前后，对应点到旋转中心的距离相等，对应线段相等，对应角相等。" },
    { name: "等边对等角", content: "等腰三角形的两个底角相等。知道两条边相等时，用它得到两个角相等。" }],
  keys: [
    { q: "∠BAC = 110°，∠C = 25°", m: "知道三角形的两个角，就能求出第三个角 $\\angle B$。", at: [[1, "$\\angle B=180^\\circ-110^\\circ-25^\\circ=45^\\circ$"], [3, "$=110^\\circ-90^\\circ=20^\\circ$"]] },
    { q: "绕点 A 按逆时针方向旋转", m: "点 $B$ 的对应点是 $B'$，旋转中心是 $A$，所以 $AB=AB'$。", at: [[2, "$\\therefore AB=AB'$"]] },
    { q: "点 B' 恰好落在 BC 边上", m: "$\\angle B$ 就是 $\\triangle ABB'$ 的一个底角，$\\angle BAC$ 被 $AB'$ 分成两部分。", at: [[2, "$\\therefore\\angle AB'B=\\angle B=45^\\circ$"], [3, "$\\angle B'AC=\\angle BAC-\\angle BAB'$"]] },
    { goal: true, q: "∠B'AC 的度数", m: "用 $\\angle BAC$ 减去 $\\angle BAB'$。" }],
  idea: "先求 $\\angle B$，再在等腰三角形 $ABB'$ 里求出 $\\angle BAB'$，最后用 $\\angle BAC$ 减去 $\\angle BAB'$。",
  steps: [
    { title: "求∠B", work: ["在 $\\triangle ABC$ 中，", "$\\angle B=180^\\circ-110^\\circ-25^\\circ=45^\\circ$（三角形内角和是 $180^\\circ$）"], why: "题目给了三角形的两个角，先把第三个角求出来备用。" },
    { title: "由旋转得到等腰三角形 ABB'", work: ["$\\because\\triangle ABC$ 绕点 $A$ 旋转得到 $\\triangle AB'C'$", "$\\therefore AB=AB'$（对应点到旋转中心的距离相等）", "$\\because$ 点 $B'$ 在 $BC$ 上，$\\therefore\\angle ABB'$ 就是 $\\angle B$", "$\\therefore\\angle AB'B=\\angle B=45^\\circ$（等边对等角）"], why: "旋转会带来相等的线段，$AB$ 和 $AB'$ 又在同一个三角形 $ABB'$ 里，就有了等腰三角形。" },
    { title: "求∠BAB' 和∠B'AC", work: ["在 $\\triangle ABB'$ 中，$\\angle BAB'=180^\\circ-45^\\circ-45^\\circ=90^\\circ$（三角形内角和是 $180^\\circ$）", "$\\angle B'AC=\\angle BAC-\\angle BAB'$", "$=110^\\circ-90^\\circ=20^\\circ$"], why: "$AB'$ 在 $\\angle BAC$ 的内部，把 $\\angle BAC$ 分成 $\\angle BAB'$ 和 $\\angle B'AC$ 两个角。" }],
  crux: 2,
  end: [3, "$=110^\\circ-90^\\circ=20^\\circ$"],
  options: [
    { key: "A", correct: false, reason: "若 $\\angle B'AC=10^\\circ$，则 $\\angle BAB'=100^\\circ$，$\\triangle ABB'$ 的底角 $\\angle B$ 就是 $40^\\circ$，和 $\\angle B=45^\\circ$ 不符。" },
    { key: "B", correct: false, reason: "若 $\\angle B'AC=15^\\circ$，则 $\\angle BAB'=95^\\circ$，$\\triangle ABB'$ 的底角 $\\angle B$ 就是 $42.5^\\circ$，和 $\\angle B=45^\\circ$ 不符。" },
    { key: "C", correct: true, reason: "$\\angle BAB'=90^\\circ$，$\\angle BAC$ 减去 $\\angle BAB'$ 剩 $20^\\circ$。" },
    { key: "D", correct: false, reason: "把 $\\angle B'AC$ 当成和 $\\angle C$ 相等，但题目没有说 $B'A=B'C$。" }],
  check: "$\\angle AB'B$ 是 $\\triangle AB'C$ 的外角，应等于 $\\angle C+\\angle B'AC=25^\\circ+20^\\circ=45^\\circ$，和第 2 步的 $45^\\circ$ 一致。",
  pitfalls: ["只想到 $\\triangle ABC$ 和 $\\triangle AB'C'$ 全等，没有发现 $AB=AB'$ 组成了等腰三角形 $ABB'$，就做不下去。"],
  summary: "旋转后对应点落在边上，先找“对应边相等”组成的等腰三角形。"
},
"8": {
  answer: "B",
  knowledge: [
    { name: "三角形中位线定理", content: "连接三角形两边中点的线段叫中位线。三角形的中位线平行于第三边，并且等于第三边的一半。" },
    { name: "直角三角形斜边上的中线", content: "直角三角形斜边上的中线等于斜边的一半。有直角、又有斜边的中点时用它。" }],
  keys: [
    { q: "AB = 10", m: "$AB$ 是直角三角形 $AFB$ 的斜边，斜边的一半就是 $DF$。", at: [[2, "$=\\dfrac{1}{2}\\times10=5$"]] },
    { q: "BC = 16", m: "$BC$ 的一半就是中位线 $DE$ 的长。", at: [[1, "$=\\dfrac{1}{2}\\times16=8$"]] },
    { q: "点 D、E 分别是边 AB、AC 的中点", m: "$DE$ 是 $\\triangle ABC$ 的中位线；$D$ 又是 $AB$ 的中点，$DF$ 是 $\\triangle AFB$ 的中线。", at: [[1, "$\\because$ 点 $D$、$E$ 分别是 $AB$、$AC$ 的中点"], [2, "点 $D$ 是斜边 $AB$ 的中点"]] },
    { q: "∠AFB = 90°", m: "$\\triangle AFB$ 是直角三角形，斜边是 $AB$。", at: [[2, "$\\because\\angle AFB=90^\\circ$"]] },
    { goal: true, q: "线段 EF 的长", m: "点 $F$ 在 $DE$ 上，所以 $EF=DE-DF$。" }],
  idea: "$EF$ 是 $DE$ 的一部分。先求整条 $DE$，再求 $DF$，两者相减。",
  steps: [
    { title: "求 DE", work: ["$\\because$ 点 $D$、$E$ 分别是 $AB$、$AC$ 的中点", "$\\therefore DE=\\dfrac{1}{2}BC$（三角形中位线定理）", "$=\\dfrac{1}{2}\\times16=8$"], why: "两个中点连成的线段，马上想到中位线。" },
    { title: "求 DF", work: ["$\\because\\angle AFB=90^\\circ$，点 $D$ 是斜边 $AB$ 的中点", "$\\therefore DF=\\dfrac{1}{2}AB$（直角三角形斜边上的中线等于斜边的一半）", "$=\\dfrac{1}{2}\\times10=5$"], why: "$\\triangle AFB$ 有直角，$D$ 又是斜边的中点，$DF$ 正好是斜边上的中线。" },
    { title: "求 EF", work: ["$\\because$ 点 $F$ 在线段 $DE$ 上", "$\\therefore EF=DE-DF=8-5=3$"], why: "整段减去一段，就是剩下的一段。" }],
  crux: 2,
  end: [3, "$\\therefore EF=DE-DF=8-5=3$"],
  options: [
    { key: "A", correct: false, reason: "若 $EF=2$，则 $DF=8-2=6$，和斜边中线 $DF=5$ 不符。" },
    { key: "B", correct: true, reason: "$DE=8$，$DF=5$，相减得 $3$。" },
    { key: "C", correct: false, reason: "$5$ 是 $DF$ 的长，不是 $EF$ 的长。" },
    { key: "D", correct: false, reason: "$8$ 是整条 $DE$ 的长，还没有减去 $DF$。" }],
  pitfalls: ["求出 $DF=5$ 就当成答案，误选 C。写完要看清题目问的是 $EF$。"],
  summary: "一个中点两种用法：和另一个中点连成中位线，和直角顶点连成斜边上的中线。"
},
"9": {
  answer: "A",
  knowledge: [
    { name: "线段垂直平分线的性质", content: "线段垂直平分线上的点到这条线段两个端点的距离相等。" },
    { name: "菱形的性质", content: "菱形的四条边都相等，对边平行，相邻的两个角互补（和是 $180^\\circ$）。" },
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。" }],
  keys: [
    { q: "边长为 2 的菱形 ABCD", m: "四条边都是 $2$，所以 $AB=BC=2$；邻角互补，能由 $\\angle B$ 求出 $\\angle A$。", at: [[2, "$\\therefore\\angle A=180^\\circ-135^\\circ=45^\\circ$"], [3, "$\\therefore 2BE^2=2^2=4$"], [4, "$BC=AB=2$"]] },
    { q: "作直线 MN，交 AD 于点 E", m: "这种作图得到的 $MN$ 是 $AB$ 的垂直平分线，所以点 $E$ 到 $A$、$B$ 的距离相等。", at: [[1, "$\\therefore EA=EB$"]] },
    { q: "∠B = 135°", m: "$\\angle B$ 就是 $\\angle ABC$，减去 $\\angle EBA$ 就得到 $\\angle EBC$。", at: [[2, "$\\angle ABC=135^\\circ$"], [4, "$\\therefore\\angle EBC=\\angle ABC-\\angle EBA=135^\\circ-45^\\circ=90^\\circ$"]] },
    { goal: true, q: "CE 的长", m: "把 $CE$ 放进直角三角形 $EBC$，用勾股定理求。" }],
  idea: "连接 $BE$。先由垂直平分线得 $EA=EB$，求出 $BE$；再说明 $\\angle EBC=90^\\circ$，在直角三角形 $EBC$ 中求 $CE$。",
  steps: [
    { title: "连接 BE，得到 EA = EB", work: ["连接 $BE$（图中红色虚线）。", "由作图知，直线 $MN$ 是 $AB$ 的垂直平分线，点 $E$ 在 $MN$ 上。", "$\\therefore EA=EB$（线段垂直平分线上的点到线段两端的距离相等）"], why: "看到以 $A$、$B$ 为圆心画弧、再连 $MN$，就想到垂直平分线，把点 $E$ 和两个端点 $A$、$B$ 都连起来。" },
    { title: "求∠AEB", work: ["$\\because$ 四边形 $ABCD$ 是菱形，$\\angle ABC=135^\\circ$", "$\\therefore\\angle A=180^\\circ-135^\\circ=45^\\circ$（菱形对边平行，同旁内角互补）", "$\\because EA=EB$", "$\\therefore\\angle EBA=\\angle A=45^\\circ$（等边对等角）", "$\\therefore\\angle AEB=180^\\circ-45^\\circ-45^\\circ=90^\\circ$（三角形内角和是 $180^\\circ$）"], why: "等腰三角形的底角是 $45^\\circ$ 时，顶角正好是直角，接下来就能用勾股定理。" },
    { title: "求 BE", work: ["在 $\\mathrm{Rt}\\triangle AEB$ 中，$AE^2+BE^2=AB^2$（勾股定理）", "$\\because AE=BE$，$AB=2$", "$\\therefore 2BE^2=2^2=4$", "$\\therefore BE^2=2$，$BE=\\sqrt{2}$"], why: "$BE$ 既是 $\\triangle AEB$ 的边，又是 $\\triangle EBC$ 的边，求出 $BE$ 才能去求 $CE$。" },
    { title: "在直角三角形 EBC 中求 CE", work: ["$\\because\\angle ABC=135^\\circ$，$\\angle EBA=45^\\circ$", "$\\therefore\\angle EBC=\\angle ABC-\\angle EBA=135^\\circ-45^\\circ=90^\\circ$", "$\\because BE^2=2$，$BC=AB=2$（菱形的四条边相等）", "$\\therefore CE=\\sqrt{BE^2+BC^2}$（勾股定理）", "$=\\sqrt{2+2^2}=\\sqrt{6}$"], why: "$CE$ 所在的 $\\triangle EBC$ 里，$\\angle EBC$ 正好是直角，两条直角边 $BE=\\sqrt{2}$、$BC=2$ 都知道了。" }],
  crux: 1,
  end: [4, "$=\\sqrt{2+2^2}=\\sqrt{6}$"],
  figures: [{ svg: '<svg viewBox="0 0 400 262" xmlns="http://www.w3.org/2000/svg"><polygon points="128,72 228,172 369.4,30.6" fill="#e11d48" fill-opacity="0.14" stroke="none"/><polygon points="28,172 228,172 369.4,30.6 169.4,30.6" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><line x1="128" y1="30" x2="128" y2="250" stroke="#1f2937" stroke-width="1.2"/><line x1="128" y1="72" x2="369.4" y2="30.6" stroke="#1f2937" stroke-width="1.6"/><line x1="128" y1="72" x2="228" y2="172" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><path d="M134.9 122A118 118 0 0 0 119.6 97.6" fill="none" stroke="#1f2937" stroke-width="1"/><path d="M136.4 97.6A118 118 0 0 0 121.1 122" fill="none" stroke="#1f2937" stroke-width="1"/><path d="M119.6 246.4A118 118 0 0 0 134.9 222" fill="none" stroke="#1f2937" stroke-width="1"/><path d="M121.1 222A118 118 0 0 0 136.4 246.4" fill="none" stroke="#1f2937" stroke-width="1"/><path d="M122.3 77.7L128 83.3L133.7 77.7" fill="none" stroke="#2563eb" stroke-width="1.2"/><path d="M222.3 166.3L228 160.7L233.7 166.3" fill="none" stroke="#2563eb" stroke-width="1.2"/><path d="M48 172A20 20 0 0 0 42.1 157.9" fill="none" stroke="#16a34a" stroke-width="1.6"/><path d="M213.9 157.9A20 20 0 0 0 208 172" fill="none" stroke="#16a34a" stroke-width="1.6"/><text x="17" y="185.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="236" y="191.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="379.4" y="28" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="167.4" y="23" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="114" y="71.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text><text x="145" y="114.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">M</text><text x="145" y="240.1" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">N</text><text x="64" y="165.1" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" fill="#16a34a">45°</text></svg>', caption: "连接 BE，∠AEB 和∠EBC 都是直角，CE 是直角三角形 EBC 的斜边。", legend: [
    { color: "#e11d48", style: "dash", label: "新连的线段 BE，BE = AE" },
    { color: "#e11d48", style: "fill", label: "直角三角形 EBC，CE 是斜边" },
    { color: "#16a34a", style: "mark", label: "相等的两个 45° 角：∠A = ∠EBA" },
    { color: "#2563eb", style: "mark", label: "两个直角：∠AEB、∠EBC" }] }],
  options: [
    { key: "A", correct: true, reason: "直角边是 $\\sqrt{2}$ 和 $2$，斜边 $CE=\\sqrt{6}$。" },
    { key: "B", correct: false, reason: "用勾股定理算出的 $\\sqrt{6}$ 就是 $CE$ 的长，不需要再减 $1$。" },
    { key: "C", correct: false, reason: "$CE$ 是直角三角形 $EBC$ 的斜边，要先求两条直角边的平方和，再开平方，不能把线段的长直接相加。" },
    { key: "D", correct: false, reason: "把直角边 $BE$ 也当成 $2$，算成 $\\sqrt{2^2+2^2}=2\\sqrt{2}$。实际 $BE=\\sqrt{2}$。" }],
  pitfalls: ["没有连接 $BE$，只盯着 $\\triangle CDE$，而 $\\triangle CDE$ 里没有直角，算不下去。"],
  summary: "题目里作了垂直平分线，就把线上的点和线段两端连起来，得到等腰三角形。"
},
"10": {
  answer: "D",
  knowledge: [
    { name: "两点之间线段最短", content: "连接两点的所有线中，线段最短。求“两条线段的和最小”时，先想办法把两条线段接成一条折线，再拉直。" },
    { name: "线段垂直平分线的性质", content: "线段垂直平分线上的点到线段两个端点的距离相等。用它可以把一条线段换到直线的另一侧。" },
    { name: "矩形的性质", content: "矩形的对边相等，四个角都是直角。" }],
  keys: [
    { q: "矩形 ABCD", m: "对边相等、四个角是直角，能用来证全等，也能用勾股定理。", at: [[1, "$\\therefore AD=CB$，$\\angle EAD=\\angle FCB=90^\\circ$"], [4, "$\\because\\angle D=90^\\circ$，$DC=AB=3$"]] },
    { q: "AB = 3，BC = 4", m: "$AD=BC=4$，$DC=AB=3$，最后用勾股定理算最小值时要用这两个长度。", at: [[4, "$\\because\\angle D=90^\\circ$，$DC=AB=3$"], [4, "$\\therefore DD'=AD+AD'=4+4=8$"]] },
    { q: "AE = CF", m: "有了这组相等的边，$\\triangle ADE$ 和 $\\triangle CBF$ 全等，$BF$ 就能换成 $DE$。", at: [[1, "$\\because AE=CF$"]] },
    { goal: true, q: "BF + CE 的最小值", m: "$BF$ 和 $CE$ 没有公共端点，先换成有公共端点 $E$ 的两条线段。" }],
  idea: "先用全等把 $BF$ 换成 $DE$，让两条线段都从点 $E$ 出发；再把点 $D$ 对称到 $AB$ 的另一侧，拉直后用勾股定理计算。",
  steps: [
    { title: "把 BF 换成 DE", work: ["连接 $DE$（图中红色虚线）。", "$\\because$ 四边形 $ABCD$ 是矩形", "$\\therefore AD=CB$，$\\angle EAD=\\angle FCB=90^\\circ$（矩形的对边相等，四个角都是直角）", "$\\because AE=CF$", "$\\therefore\\triangle ADE\\cong\\triangle CBF$（SAS）", "$\\therefore DE=BF$（全等三角形的对应边相等）", "$\\therefore BF+CE=DE+CE$"], why: "$BF$ 和 $CE$ 是分开的两条线段，没法直接拉直；$AE=CF$ 提醒我们找全等，把 $BF$ 换到点 $E$ 这边来。" },
    { title: "把点 D 对称到 AB 的左侧", work: ["延长 $DA$ 到点 $D'$，使 $AD'=AD$（图中蓝色虚线 $AD'$），连接 $D'E$（图中蓝色虚线）。", "$\\because AB\\perp DD'$，$AD'=AD$", "$\\therefore AB$ 是 $DD'$ 的垂直平分线", "$\\because$ 点 $E$ 在 $AB$ 上", "$\\therefore D'E=DE$（线段垂直平分线上的点到线段两端的距离相等）", "$\\therefore BF+CE=D'E+CE$"], why: "$D$ 和 $C$ 在 $AB$ 的同一侧，$DE+CE$ 拉不直；把 $D$ 换到另一侧，折线才能拉直。" },
    { title: "拉直，找到最小值", work: ["连接 $CD'$（图中绿色虚线）。", "$D'E+CE\\ge CD'$（两点之间线段最短）", "线段 $CD'$ 和边 $AB$ 相交，点 $E$ 能取到这个交点。", "当点 $E$ 在线段 $CD'$ 上时，$D'E+CE=CD'$，此时 $BF+CE$ 最小。"], why: "从 $D'$ 经过 $E$ 到 $C$ 是一条折线，折线最短就是变成直线段。" },
    { title: "用勾股定理求 CD'", work: ["$\\because AD=BC=4$，$AD'=AD=4$", "$\\therefore DD'=AD+AD'=4+4=8$", "$\\because\\angle D=90^\\circ$，$DC=AB=3$", "$\\therefore CD'=\\sqrt{DD'^2+DC^2}$（勾股定理）", "$=\\sqrt{8^2+3^2}=\\sqrt{73}$", "$\\therefore BF+CE$ 的最小值是 $\\sqrt{73}$。"], why: "$CD'$ 是直角三角形 $D'DC$ 的斜边，两条直角边都能由矩形的边长算出。" }],
  crux: 1,
  end: [4, "$=\\sqrt{8^2+3^2}=\\sqrt{73}$"],
  figures: [{ svg: '<svg viewBox="0 0 420 192" xmlns="http://www.w3.org/2000/svg"><polygon points="206,30 382,30 206,67" fill="#e11d48" fill-opacity="0.14" stroke="none"/><polygon points="382,162 206,162 382,125" fill="#e11d48" fill-opacity="0.14" stroke="none"/><polygon points="206,30 206,162 382,162 382,30" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><line x1="206" y1="162" x2="382" y2="125" stroke="#1f2937" stroke-width="1.6"/><line x1="206" y1="67" x2="382" y2="162" stroke="#1f2937" stroke-width="1.6"/><line x1="206" y1="67" x2="382" y2="30" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="206" y1="30" x2="30" y2="30" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="30" y1="30" x2="206" y2="67" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="30" y1="30" x2="382" y2="162" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="6 4"/><text x="206" y="22.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="392" y="25.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="196" y="177.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="392" y="177.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="194" y="81.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text><text x="394" y="130.5" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">F</text><text x="24" y="22.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D′</text></svg>', caption: "BF 换成 DE，再换成 D′E；点 E 落在线段 CD′ 上时，和最小。", legend: [
    { color: "#e11d48", style: "dash", label: "DE，DE = BF" },
    { color: "#e11d48", style: "fill", label: "全等的两个三角形：△ADE 和△CBF" },
    { color: "#2563eb", style: "dash", label: "延长线 AD′（AD′ = AD）和线段 D′E（D′E = DE）" },
    { color: "#16a34a", style: "dash", label: "线段 CD′，长度就是最小值" }] }],
  options: [
    { key: "A", correct: false, reason: "点 $E$ 与 $A$ 重合时，$BF=BC=4$，$CE=CA=5$，和是 $9$，已经比 $10$ 小，所以 $10$ 不是最小值。" },
    { key: "B", correct: false, reason: "$2\\sqrt{7}=\\sqrt{28}$，比最小值 $\\sqrt{73}$ 还小，$BF+CE$ 取不到。" },
    { key: "C", correct: false, reason: "把 $AB$ 加倍、$BC$ 没有加倍，算成 $\\sqrt{6^2+4^2}=2\\sqrt{13}$。加倍的应该是 $AD$。" },
    { key: "D", correct: true, reason: "直角边是 $8$ 和 $3$，斜边 $CD'=\\sqrt{73}$ 就是最小值。" }],
  pitfalls: ["认为点 $E$ 在端点 $A$ 时和最小，算出 $9$。端点处不一定最小，要用“拉直”来找。"],
  summary: "求两条线段和的最小值：先换成有公共端点的两条，再作对称点，最后拉直用勾股定理。"
},
"11": {
  answer: "$x\\neq2$",
  knowledge: [{ name: "分式有意义的条件", content: "分式的分母不等于 $0$ 时，分式有意义。" }],
  keys: [
    { q: "分式 1/(x - 2) 有意义", m: "分母是 $x-2$，分母不能等于 $0$。", at: [[1, "$\\therefore x-2\\neq0$"]] },
    { goal: true, q: "x 的取值范围", m: "解出 $x$ 不能等于哪个数。" }],
  idea: "让分母不等于 $0$，再解出 $x$。",
  steps: [
    { title: "让分母不等于 0", work: ["$\\because$ 分式 $\\dfrac{1}{x-2}$ 有意义", "$\\therefore x-2\\neq0$（分母不能为 $0$）", "$\\therefore x\\neq2$"], why: "$0$ 不能作除数，分式的分母相当于除数。" }],
  end: [1, "$\\therefore x\\neq2$"],
  pitfalls: ["写成 $x=2$ 或 $x>2$。分母只要不等于 $0$ 就行，大于 $2$、小于 $2$ 都可以。"],
  summary: "分式有意义，只看分母：分母不等于 $0$。"
},
"12": {
  answer: "$a(a-4)$",
  knowledge: [{ name: "提公因式法", content: "多项式各项都含有的因式叫公因式，把公因式提到括号外面：$ma+mb=m(a+b)$。" }],
  keys: [
    { q: "a² - 4a", m: "$a^2$ 和 $4a$ 两项里都有 $a$，公因式是 $a$。", at: [[1, "$a^2-4a=a\\cdot a-a\\cdot4$"]] },
    { goal: true, q: "分解因式", m: "结果要写成乘积的形式。" }],
  idea: "两项都有 $a$，把 $a$ 提到括号外面。",
  steps: [
    { title: "提取公因式 a", work: ["$a^2-4a=a\\cdot a-a\\cdot4$", "$=a(a-4)$（提公因式法）"], why: "分解因式先看有没有公因式，有就先提。" }],
  end: [1, "$=a(a-4)$"],
  check: "把结果乘开：$a(a-4)=a^2-4a$，和原式相同。",
  pitfalls: ["看到减号就想用平方差公式，写成 $(a+2)(a-2)$。$(a+2)(a-2)=a^2-4$，不是 $a^2-4a$。"],
  summary: "分解因式第一步永远是找公因式。"
},
"13": {
  answer: "$15$",
  knowledge: [
    { name: "正多边形的内角", content: "正 $n$ 边形的每个内角都等于 $\\dfrac{(n-2)\\times180^\\circ}{n}$。" },
    { name: "等边对等角", content: "等腰三角形的两个底角相等。" }],
  keys: [
    { q: "正六边形 ABCDEF", m: "能求出内角 $\\angle ABC$，还知道 $BC=AB$。", at: [[1, "$\\angle ABC=\\dfrac{(6-2)\\times180^\\circ}{6}=120^\\circ$"], [3, "$\\because BC=AB$，$BG=AB$"]] },
    { q: "正方形 ABGH", m: "$\\angle ABG=90^\\circ$，还知道 $BG=AB$。", at: [[2, "$\\angle ABG=90^\\circ$"], [3, "$\\because BC=AB$，$BG=AB$"]] },
    { goal: true, q: "∠BCG 的度数", m: "$\\angle BCG$ 是等腰三角形 $BCG$ 的一个底角。" }],
  idea: "点 $B$ 处有三个角拼成一周 $360^\\circ$。先求出 $\\angle CBG$，再在等腰三角形 $BCG$ 中求底角。",
  steps: [
    { title: "求正六边形的内角", work: ["$\\angle ABC=\\dfrac{(6-2)\\times180^\\circ}{6}=120^\\circ$（正多边形的内角公式）"], why: "点 $B$ 是正六边形和正方形的公共顶点，先把点 $B$ 处的角一个个求出来。" },
    { title: "求∠CBG", work: ["$\\because$ 四边形 $ABGH$ 是正方形", "$\\therefore$ $\\angle ABG=90^\\circ$（正方形的四个角都是直角）", "$\\therefore\\angle CBG=360^\\circ-120^\\circ-90^\\circ=150^\\circ$（周角是 $360^\\circ$）"], why: "$\\angle ABC$、$\\angle ABG$、$\\angle CBG$ 三个角围着点 $B$ 正好一圈。" },
    { title: "在等腰三角形 BCG 中求底角", work: ["$\\because BC=AB$，$BG=AB$（正六边形、正方形的各边都相等）", "$\\therefore BC=BG$", "$\\therefore\\angle BCG=\\angle BGC$（等边对等角）", "$\\therefore\\angle BCG=\\dfrac{180^\\circ-150^\\circ}{2}=15^\\circ$（三角形内角和是 $180^\\circ$）"], why: "正六边形和正方形共用边 $AB$，所以 $BC$ 和 $BG$ 都等于 $AB$。" }],
  crux: 3,
  end: [3, "$\\therefore\\angle BCG=\\dfrac{180^\\circ-150^\\circ}{2}=15^\\circ$"],
  pitfalls: ["把 $\\angle CBG$ 算成 $120^\\circ+90^\\circ=210^\\circ$。三角形的内角小于 $180^\\circ$，要用 $360^\\circ$ 去减。"],
  summary: "两个正多边形共用一条边，就抓住公共顶点处的周角和相等的边。"
},
"14": {
  answer: "$(4,5)$",
  knowledge: [
    { name: "平移的性质", content: "平移前后，对应线段平行（或在同一直线上）且相等；所有的点移动的方向和距离都相同。" },
    { name: "平移与坐标", content: "点向右平移 $a$ 个单位，横坐标加 $a$，纵坐标不变。" }],
  keys: [
    { q: "点 A 坐标为 (1, 5)", m: "纵坐标 $5$ 就是点 $A$ 到 $x$ 轴的距离，也是平行四边形 $OABC$ 的高。", at: [[2, "$\\therefore 5\\cdot OC=15$"], [3, "$1+3=4$"]] },
    { q: "线段 AO 沿 x 轴向右平移得到线段 BC", m: "$AO$ 和 $BC$ 平行且相等，$OC$ 就是平移的距离。", at: [[1, "$\\therefore OA\\parallel CB$，$OA=CB$"], [3, "点 $A$ 向右平移 $3$ 个单位得到点 $B$"]] },
    { q: "四边形 OABC 的面积为 15", m: "面积等于底 $OC$ 乘高 $5$，能求出 $OC$。", at: [[2, "$\\therefore 5\\cdot OC=15$"]] },
    { goal: true, q: "点 B 的坐标", m: "知道向右平移了多少，就能由点 $A$ 得到点 $B$。" }],
  idea: "先说明四边形 $OABC$ 是平行四边形，用面积求出平移的距离 $OC$，再把点 $A$ 向右移。",
  steps: [
    { title: "说明 OABC 是平行四边形", work: ["$\\because$ 线段 $AO$ 平移得到线段 $BC$", "$\\therefore OA\\parallel CB$，$OA=CB$（平移的性质）", "$\\therefore$ 四边形 $OABC$ 是平行四边形（一组对边平行且相等的四边形是平行四边形）"], why: "要用面积 $15$ 求边长，得先知道是什么图形，才知道用哪个面积公式。" },
    { title: "用面积求平移的距离 OC", work: ["$OC$ 在 $x$ 轴上，点 $A(1,5)$ 到 $x$ 轴的距离是 $5$，所以 $OC$ 边上的高是 $5$。", "$\\because$ 平行四边形 $OABC$ 的面积为 $15$", "$\\therefore 5\\cdot OC=15$（平行四边形的面积等于底乘高）", "$\\therefore OC=3$"], why: "点 $O$ 平移后到了点 $C$，所以 $OC$ 的长就是向右平移的距离。" },
    { title: "写出点 B 的坐标", work: ["点 $A$ 向右平移 $3$ 个单位得到点 $B$，纵坐标不变。", "点 $B$ 的横坐标是 $1+3=4$，纵坐标是 $5$。", "$\\therefore B(4,5)$"], why: "点 $A$ 和点 $O$ 移动的方向、距离相同，都是向右 $3$ 个单位。" }],
  crux: 2,
  end: [3, "$\\therefore B(4,5)$"],
  pitfalls: ["求出 $OC=3$ 后把点 $B$ 写成 $(3,5)$。$3$ 是移动的距离，要加上点 $A$ 原来的横坐标 $1$。"],
  summary: "平移得到平行四边形，底边的长就是平移的距离。"
},
"15": {
  answer: "$\\dfrac{7}{5}$",
  knowledge: [
    { name: "折叠的性质", content: "折叠前后的图形全等，对应边相等，对应角相等。" },
    { name: "含 $30^\\circ$ 角的直角三角形", content: "在直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半。" },
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。折叠题常用它列方程。" }],
  keys: [
    { q: "菱形 ABCD", m: "四条边相等，所以 $BC=AB=2$。", at: [[1, "$\\therefore BC=AB=2$"]] },
    { q: "∠ABC = 120°", m: "$\\angle ABC$ 的邻补角是 $60^\\circ$，作垂线后得到含 $30^\\circ$ 角的直角三角形。", at: [[2, "$\\therefore\\angle EBH=180^\\circ-120^\\circ=60^\\circ$"]] },
    { q: "沿 MN 将 △AMN 折叠", m: "折叠后点 $A$ 到了点 $E$，所以 $ME=MA$。", at: [[1, "$\\therefore ME=MA$"]] },
    { q: "边 BC 的中点 E", m: "$BE$ 是 $BC$ 的一半。", at: [[1, "$\\therefore BE=\\dfrac{1}{2}BC=1$"]] },
    { q: "AB = 2", m: "$MA$ 和 $MB$ 合起来是 $2$，设 $MA=x$，则 $MB=2-x$。", at: [[3, "$MB=AB-MA=2-x$"]] },
    { goal: true, q: "ME 的长", m: "设 $ME=x$，在直角三角形里用勾股定理列方程。" }],
  idea: "$ME$ 所在的 $\\triangle MBE$ 没有直角，就从点 $E$ 作 $AB$ 的垂线，造出直角三角形；再设 $ME=x$，用勾股定理列方程。",
  steps: [
    { title: "写出能直接得到的边", work: ["$\\because$ 四边形 $ABCD$ 是菱形", "$\\therefore BC=AB=2$（菱形的四条边相等）", "$\\because$ 点 $E$ 是 $BC$ 的中点", "$\\therefore BE=\\dfrac{1}{2}BC=1$", "$\\because\\triangle AMN$ 沿 $MN$ 折叠后点 $A$ 落在点 $E$", "$\\therefore ME=MA$（折叠前后对应边相等）"], why: "折叠题先把相等的边找出来，后面设未知数要用。" },
    { title: "作垂线，求 BH 和 EH", work: ["过点 $E$ 作 $EH\\perp AB$，交 $AB$ 的延长线于点 $H$（图中红色虚线）。", "$\\because\\angle ABC=120^\\circ$", "$\\therefore\\angle EBH=180^\\circ-120^\\circ=60^\\circ$（邻补角的和是 $180^\\circ$）", "$\\therefore\\angle BEH=90^\\circ-60^\\circ=30^\\circ$（直角三角形两锐角互余）", "$\\therefore BH=\\dfrac{1}{2}BE=\\dfrac{1}{2}$（$30^\\circ$ 角所对的直角边等于斜边的一半）", "$\\therefore EH^2=BE^2-BH^2=1-\\dfrac{1}{4}=\\dfrac{3}{4}$（勾股定理）"], why: "$120^\\circ$ 旁边就是 $60^\\circ$，作垂线正好得到 $30^\\circ$、$60^\\circ$ 的直角三角形，边长都能算。" },
    { title: "用 x 表示直角三角形 EMH 的边", work: ["设 $ME=x$，则 $MA=ME=x$。", "$MB=AB-MA=2-x$", "$MH=MB+BH=2-x+\\dfrac{1}{2}=\\dfrac{5}{2}-x$"], why: "$\\triangle EMH$ 是直角三角形，三条边都用 $x$ 或数表示出来，就能列方程。" },
    { title: "用勾股定理列方程", work: ["在 $\\mathrm{Rt}\\triangle EMH$ 中，$MH^2+EH^2=ME^2$（勾股定理）", "$\\left(\\dfrac{5}{2}-x\\right)^2+\\dfrac{3}{4}=x^2$", "$\\dfrac{25}{4}-5x+x^2+\\dfrac{3}{4}=x^2$（完全平方公式）", "两边都减去 $x^2$，得 $\\dfrac{25}{4}-5x+\\dfrac{3}{4}=0$", "合并 $\\dfrac{25}{4}$ 和 $\\dfrac{3}{4}$，得 $7-5x=0$", "移项，得 $5x=7$", "系数化为 $1$，得 $x=\\dfrac{7}{5}$", "$\\therefore ME=\\dfrac{7}{5}$"], why: "求线段长又没有现成的数，就用勾股定理列方程来解。" }],
  crux: 2,
  end: [4, "$\\therefore ME=\\dfrac{7}{5}$"],
  figures: [{ svg: '<svg viewBox="0 0 428 275" xmlns="http://www.w3.org/2000/svg"><polygon points="201,245 338.5,245 338.5,136.7" fill="#e11d48" fill-opacity="0.14" stroke="none"/><line x1="26" y1="245" x2="201" y2="245" stroke="#1f2937" stroke-width="1.6" stroke-dasharray="6 4"/><line x1="26" y1="245" x2="135.4" y2="55.6" stroke="#1f2937" stroke-width="1.6" stroke-dasharray="6 4"/><line x1="135.4" y1="55.6" x2="151" y2="28.5" stroke="#1f2937" stroke-width="1.6"/><line x1="151" y1="28.5" x2="401" y2="28.5" stroke="#1f2937" stroke-width="1.6"/><line x1="401" y1="28.5" x2="276" y2="245" stroke="#1f2937" stroke-width="1.6"/><line x1="201" y1="245" x2="276" y2="245" stroke="#1f2937" stroke-width="1.6"/><line x1="201" y1="245" x2="338.5" y2="136.7" stroke="#1f2937" stroke-width="1.6"/><line x1="338.5" y1="136.7" x2="135.4" y2="55.6" stroke="#1f2937" stroke-width="1.6"/><line x1="201" y1="245" x2="135.4" y2="55.6" stroke="#1f2937" stroke-width="1.6"/><line x1="276" y1="245" x2="338.5" y2="245" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="338.5" y1="136.7" x2="338.5" y2="245" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><path d="M330.5 245L330.5 237L338.5 237" fill="none" stroke="#e11d48" stroke-width="1.2"/><path d="M292 245A16 16 0 0 0 284 231.1" fill="none" stroke="#16a34a" stroke-width="1.6"/><text x="16" y="260.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="276" y="266.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="411" y="25.9" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="147" y="20.9" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="352.5" y="140.2" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text><text x="201" y="266.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">M</text><text x="122.4" y="57" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">N</text><text x="344.5" y="266.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">H</text><text x="113.5" y="263.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="14" fill="#2563eb">x</text><text x="260.8" y="186.6" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="14" fill="#2563eb">x</text><text x="298.2" y="191.6" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#2563eb">1</text><text x="309" y="238.1" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" fill="#16a34a">60°</text><text x="238.5" y="265.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" fill="#2563eb">2−<tspan font-style="italic">x</tspan></text></svg>', caption: "过点 E 作 AB 的垂线，把 ME 放进直角三角形 EMH。", legend: [
    { color: "#e11d48", style: "dash", label: "新作的垂线 EH 和 AB 的延长线 BH" },
    { color: "#e11d48", style: "fill", label: "直角三角形 EMH，ME 是斜边" },
    { color: "#16a34a", style: "mark", label: "∠EBH = 60°" },
    { color: "#2563eb", style: "mark", label: "标出的长度：MA = ME = x，MB = 2−x，BE = 1" }] }],
  check: "把 $x=1.4$ 代回：$MH=2.5-1.4=1.1$，$1.1^2+0.75=1.96$，而 $1.4^2=1.96$，两边相等。",
  pitfalls: ["把 $\\triangle MBE$ 当成直角三角形，直接写 $MB^2+BE^2=ME^2$。$\\angle MBE=120^\\circ$，不能这样用勾股定理。"],
  summary: "折叠求边长：找相等的边，设未知数，作垂线造直角三角形，用勾股定理列方程。"
},
"16(1)": {
  answer: "$y(x-y)^2$",
  knowledge: [
    { name: "提公因式法", content: "各项都有的因式先提到括号外面。" },
    { name: "完全平方公式", content: "$a^2-2ab+b^2=(a-b)^2$。三项里有两项是平方、中间一项是两数积的 $2$ 倍时使用。" }],
  keys: [
    { q: "x²y - 2xy² + y³", m: "三项里都有 $y$，先提出公因式 $y$。", at: [[1, "$x^2y-2xy^2+y^3$"]] },
    { goal: true, q: "因式分解", m: "要分解到不能再分解为止。" }],
  idea: "先提公因式 $y$，再看括号里能不能用公式。",
  steps: [
    { title: "提取公因式 y", work: ["$x^2y-2xy^2+y^3$", "$=y(x^2-2xy+y^2)$（提公因式法）"], why: "三项都含有 $y$，先提出来，括号里就变简单了。" },
    { title: "用完全平方公式", work: ["$=y(x-y)^2$（完全平方公式）"], why: "括号里 $x^2$ 和 $y^2$ 是两个平方，$2xy$ 是 $x$、$y$ 乘积的 $2$ 倍，正好是完全平方。" }],
  crux: 1,
  end: [2, "$=y(x-y)^2$"],
  check: "取 $x=3$，$y=1$：原式 $=9-6+1=4$，结果 $1\\times(3-1)^2=4$，相同。",
  pitfalls: ["提出 $y$ 后就停笔，写成 $y(x^2-2xy+y^2)$，没有分解彻底，会丢分。"],
  summary: "因式分解的顺序：先提公因式，再用公式，最后检查还能不能分解。"
},
"16(2)": {
  answer: "$x=-7$",
  knowledge: [{ name: "解分式方程", content: "先在方程两边乘最简公分母，化成整式方程；解出整式方程；最后把结果代入最简公分母检验，不等于 $0$ 才是原方程的根。" }],
  keys: [
    { q: "1/(x + 2) = 2/(x - 3)", m: "两个分母是 $x+2$ 和 $x-3$，最简公分母是 $(x+2)(x-3)$。", at: [[1, "$x-3=2(x+2)$"]] },
    { goal: true, q: "解方程", m: "这是分式方程，解完一定要检验。" }],
  idea: "两边乘最简公分母去掉分母，解整式方程，再检验。",
  steps: [
    { title: "去分母", work: ["方程两边都乘 $(x+2)(x-3)$，得", "$x-3=2(x+2)$"], why: "去掉分母后就是会解的一元一次方程。" },
    { title: "解整式方程", work: ["去括号，得 $x-3=2x+4$", "移项，得 $x-2x=4+3$", "合并同类项，得 $-x=7$", "系数化为 $1$，得 $x=-7$"], why: "按解一元一次方程的顺序，一行只做一件事，不容易错。" },
    { title: "检验", work: ["当 $x=-7$ 时，$(x+2)(x-3)=(-5)\\times(-10)=50\\neq0$", "$\\therefore x=-7$ 是原方程的解。"], why: "去分母时乘了含 $x$ 的式子，可能产生增根，所以必须检验。" }],
  crux: 1,
  end: [3, "$\\therefore x=-7$"],
  pitfalls: ["去括号时写成 $2(x+2)=2x+2$，漏乘了后面的 $2$。", "没有写检验，步骤不完整，会丢分。"],
  summary: "分式方程四步：去分母、解整式方程、检验、写结论。"
},
"17": {
  answer: "不等式组的解集为 $-1\\le x<3$，正整数解为 $1$，$2$",
  knowledge: [
    { name: "解一元一次不等式组", content: "分别解出每个不等式，再找所有解集的公共部分，可以画数轴来找。" },
    { name: "不等式两边除以负数", content: "不等式两边除以同一个负数，不等号的方向要改变。" }],
  keys: [
    { q: "3(x + 2) ≥ 2x + 5 ①", m: "先去括号，再移项，解出 $x$ 的一个范围。", at: [[1, "去括号，得 $3x+6\\ge2x+5$"]] },
    { q: "x - 1 > 3x - 7 ②", m: "移项、合并后 $x$ 的系数是负数，两边除以负数时，不等号的方向要改变。", at: [[2, "移项，得 $x-3x>-7+1$"]] },
    { q: "正整数解", m: "只要解集中的正整数，$0$ 和负整数不算。", at: [[4, "$\\therefore$ 正整数解为 $1$，$2$。"]] },
    { goal: true, q: "解不等式组", m: "先求解集，再从解集里挑出正整数。" }],
  idea: "分别解两个不等式，在数轴上找公共部分，再从公共部分里挑出正整数。",
  steps: [
    { title: "解不等式①", work: ["去括号，得 $3x+6\\ge2x+5$", "移项，得 $3x-2x\\ge5-6$", "合并同类项，得 $x\\ge-1$"], why: "不等式组要一个一个解，先解第一个。" },
    { title: "解不等式②", work: ["移项，得 $x-3x>-7+1$", "合并同类项，得 $-2x>-6$", "两边除以 $-2$，得 $x<3$（除以负数，不等号方向改变）"], why: "把含 $x$ 的项移到左边、常数移到右边，和解方程的顺序一样。" },
    { title: "在数轴上找公共部分", work: ["$x\\ge-1$：从 $-1$ 向右，$-1$ 处画实心点（图中红线）。", "$x<3$：从 $3$ 向左，$3$ 处画空心圈（图中蓝线）。", "$\\therefore$ 不等式组的解集为 $-1\\le x<3$（两个解集的公共部分）。"], why: "两个不等式要同时成立，所以取红线、蓝线都盖住的那一段。" },
    { title: "写出正整数解", work: ["$\\because-1\\le x<3$，$x$ 是正整数", "$\\therefore$ 正整数解为 $1$，$2$。"], why: "解集里的整数有 $-1$、$0$、$1$、$2$，其中大于 $0$ 的才是正整数。" }],
  crux: 2,
  end: [4, "$\\therefore$ 正整数解为 $1$，$2$"],
  figures: [{ svg: '<svg viewBox="0 0 400 122" xmlns="http://www.w3.org/2000/svg"><rect x="112" y="34" width="176" height="50" fill="#16a34a" fill-opacity="0.15"/><line x1="10.8" y1="84" x2="389.2" y2="84" stroke="#1f2937" stroke-width="1.4"/><path d="M380.7 80.9L389.2 84L380.7 87.1Z" fill="#1f2937"/><line x1="24" y1="84" x2="24" y2="79.2" stroke="#1f2937" stroke-width="1.2"/><text x="24" y="107.8" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#1f2937">−3</text><line x1="68" y1="84" x2="68" y2="79.2" stroke="#1f2937" stroke-width="1.2"/><text x="68" y="107.8" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#1f2937">−2</text><line x1="112" y1="84" x2="112" y2="79.2" stroke="#1f2937" stroke-width="1.2"/><text x="112" y="107.8" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#1f2937">−1</text><line x1="156" y1="84" x2="156" y2="79.2" stroke="#1f2937" stroke-width="1.2"/><text x="156" y="107.8" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#1f2937">0</text><line x1="200" y1="84" x2="200" y2="79.2" stroke="#1f2937" stroke-width="1.2"/><text x="200" y="107.8" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#1f2937">1</text><line x1="244" y1="84" x2="244" y2="79.2" stroke="#1f2937" stroke-width="1.2"/><text x="244" y="107.8" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#1f2937">2</text><line x1="288" y1="84" x2="288" y2="79.2" stroke="#1f2937" stroke-width="1.2"/><text x="288" y="107.8" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#1f2937">3</text><line x1="332" y1="84" x2="332" y2="79.2" stroke="#1f2937" stroke-width="1.2"/><text x="332" y="107.8" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#1f2937">4</text><line x1="112" y1="84" x2="112" y2="54" stroke="#e11d48" stroke-width="1.8"/><line x1="112" y1="54" x2="380.4" y2="54" stroke="#e11d48" stroke-width="1.8"/><path d="M371.9 50.9L380.4 54L371.9 57.1Z" fill="#e11d48"/><line x1="288" y1="84" x2="288" y2="34" stroke="#2563eb" stroke-width="1.8"/><line x1="288" y1="34" x2="15.2" y2="34" stroke="#2563eb" stroke-width="1.8"/><path d="M23.7 37.1L15.2 34L23.7 30.9Z" fill="#2563eb"/><circle cx="112" cy="84" r="4.5" fill="#e11d48"/><circle cx="288" cy="84" r="4.5" fill="#fff" stroke="#2563eb" stroke-width="1.8"/><text x="354" y="47.4" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#e11d48">①</text><text x="46" y="27.4" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#2563eb">②</text></svg>', caption: "绿色部分是两个解集的公共部分：−1 ≤ x < 3。", legend: [
    { color: "#e11d48", style: "solid", label: "不等式①的解集 x ≥ −1，−1 处是实心点" },
    { color: "#2563eb", style: "solid", label: "不等式②的解集 x < 3，3 处是空心圈" },
    { color: "#16a34a", style: "fill", label: "公共部分" }] }],
  pitfalls: ["由 $-2x>-6$ 写成 $x>3$，忘记改变不等号的方向，两个解集的公共部分就全错了。", "把 $0$ 或 $3$ 也写进正整数解：$0$ 不是正整数，$x<3$ 不包括 $3$。"],
  summary: "分别解，画数轴找公共部分，再按题目要求挑整数。"
},
"18": {
  answer: "$OE=OF$（证明见步骤）",
  knowledge: [
    { name: "平行四边形的性质", content: "平行四边形的对边平行且相等。" },
    { name: "全等三角形的判定（ASA）", content: "两角和它们的夹边分别相等的两个三角形全等。证两条线段相等，常先证它们所在的三角形全等。" }],
  keys: [
    { q: "平行四边形 ABCD", m: "$AD$ 和 $BC$ 平行又相等：平行给出相等的角，相等用来推出 $DE=BF$。", at: [[1, "$\\therefore AD=BC$，$AD\\parallel BC$"], [2, "$\\because AD\\parallel BC$"]] },
    { q: "AE = CF", m: "从相等的 $AD$、$BC$ 里各减去 $AE$、$CF$，剩下的 $DE$、$BF$ 也相等。", at: [[1, "$\\therefore AD-AE=BC-CF$"]] },
    { goal: true, q: "求证：OE = OF", m: "$OE$ 在 $\\triangle DOE$ 里，$OF$ 在 $\\triangle BOF$ 里，证这两个三角形全等。" }],
  idea: "先证 $DE=BF$，再由平行线得到两组相等的角，证 $\\triangle DOE\\cong\\triangle BOF$。",
  steps: [
    { title: "证 DE = BF", work: ["$\\because$ 四边形 $ABCD$ 是平行四边形", "$\\therefore AD=BC$，$AD\\parallel BC$（平行四边形的对边平行且相等）", "$\\because AE=CF$", "$\\therefore AD-AE=BC-CF$（等式两边减去相等的量）", "$\\therefore DE=BF$"], why: "$AE$、$CF$ 不在要证的两个三角形里，要把它们换成 $DE$、$BF$ 才用得上。" },
    { title: "由平行线得到两组相等的角", work: ["$\\because AD\\parallel BC$", "$\\therefore\\angle EDO=\\angle FBO$，$\\angle DEO=\\angle BFO$（两直线平行，内错角相等）"], why: "$BD$ 和 $EF$ 都穿过平行线 $AD$、$BC$，每条线都带来一组内错角。" },
    { title: "证全等，得出结论", work: ["在 $\\triangle DOE$ 和 $\\triangle BOF$ 中，", "$\\angle EDO=\\angle FBO$，$DE=BF$，$\\angle DEO=\\angle BFO$", "$\\therefore\\triangle DOE\\cong\\triangle BOF$（ASA）", "$\\therefore OE=OF$（全等三角形的对应边相等）"], why: "相等的边 $DE$、$BF$ 夹在两组相等的角中间，正好用 ASA。" }],
  crux: 1,
  end: [3, "$\\therefore OE=OF$"],
  pitfalls: ["直接写“$O$ 是平行四边形对角线的交点，所以 $OB=OD$”。题目只说 $O$ 是 $EF$ 与 $BD$ 的交点，不能直接当成对角线交点来用。"],
  summary: "证线段相等，先找它们所在的两个三角形，再用平行四边形的性质找全等条件。"
},
"19": {
  answer: "化简得 $2x+4$，当 $x=2$ 时，原式 $=8$",
  knowledge: [
    { name: "乘法分配律", content: "$(a-b)\\cdot c=ac-bc$。括号外的式子能和括号里每一项的分母约分时，用分配律最简单。" },
    { name: "平方差公式", content: "$x^2-1=(x+1)(x-1)$。" }],
  keys: [
    { q: "(x² - 1) / x", m: "$x^2-1$ 能分解成 $(x+1)(x-1)$，正好和括号里的两个分母约分。", at: [[1, "$\\cdot\\dfrac{(x+1)(x-1)}{x}$"]] },
    { q: "x = 2", m: "化简完再代入，计算最少。", at: [[3, "当 $x=2$ 时，"]] },
    { goal: true, q: "先化简，再求值", m: "必须先写出化简过程，不能一上来就把 $x=2$ 代入。" }],
  idea: "先把 $x^2-1$ 分解因式，再用乘法分配律分别约分，化简后代入 $x=2$。",
  steps: [
    { title: "分解因式", work: ["$\\left(\\dfrac{3x}{x-1}-\\dfrac{x}{x+1}\\right)\\cdot\\dfrac{x^2-1}{x}$", "$=\\left(\\dfrac{3x}{x-1}-\\dfrac{x}{x+1}\\right)$ $\\cdot\\dfrac{(x+1)(x-1)}{x}$（平方差公式）"], why: "括号里的分母是 $x-1$ 和 $x+1$，而 $x^2-1$ 正好等于 $(x+1)(x-1)$，能约分。" },
    { title: "用分配律约分并化简", work: ["$=\\dfrac{3x}{x-1}\\cdot\\dfrac{(x+1)(x-1)}{x}-\\dfrac{x}{x+1}\\cdot\\dfrac{(x+1)(x-1)}{x}$（乘法分配律）", "$=3(x+1)-(x-1)$（约分）", "$=3x+3-x+1$（去括号）", "$=2x+4$（合并同类项）"], why: "分别相乘后，每一项的分母都能约掉，比先通分更省事。" },
    { title: "代入求值", work: ["当 $x=2$ 时，", "原式 $=2\\times2+4=8$"], why: "$x=2$ 时原来的分母 $x-1$、$x+1$、$x$ 都不为 $0$，可以代入。" }],
  crux: 2,
  end: [3, "原式 $=2\\times2+4=8$"],
  check: "直接把 $x=2$ 代入原式：$\\left(\\dfrac{6}{1}-\\dfrac{2}{3}\\right)\\times\\dfrac{3}{2}=9-1=8$，结果一致。",
  pitfalls: ["去括号时把 $-(x-1)$ 写成 $-x-1$，少变一次号，结果会错成 $2x+2$。"],
  summary: "化简求值：先分解因式，再约分，最后代入，代入的数不能让分母为 $0$。"
},
"20(1)": {
  answer: "先向右平移 $5$ 个单位，再向下平移 $2$ 个单位，得 $A_1(3,0)$、$B_1(4,2)$、$C_1(1,3)$，顺次连接得到 $\\triangle A_1B_1C_1$（见图解）",
  knowledge: [{ name: "平移与坐标", content: "向右平移 $a$ 个单位，横坐标加 $a$；向下平移 $b$ 个单位，纵坐标减 $b$。平移时，图形上每个点移动的方向和距离都相同。" }],
  keys: [
    { q: "A(-2, 2)，B(-1, 4)，C(-4, 5)", m: "这是平移前三个顶点的坐标。", at: [[1, "$C(-4,5)$"], [2, "$A(-2,2)$"], [2, "$B(-1,4)$"]] },
    { q: "点 C₁ 的坐标为 (1, 3)", m: "把点 $C$ 和点 $C_1$ 比较，就知道怎样平移。", at: [[1, "$C_1(1,3)$"]] },
    { goal: true, q: "请作出 △A₁B₁C₁", m: "先求出三个顶点的坐标，再描点、连线。" }],
  idea: "先由点 $C$ 到点 $C_1$ 看出平移的方向和距离，再用同样的方法移动点 $A$、$B$。",
  steps: [
    { title: "看出怎样平移", work: ["比较 $C(-4,5)$ 和 $C_1(1,3)$：", "横坐标：$1-(-4)=5$，所以向右平移 $5$ 个单位。", "纵坐标：$5-3=2$，所以向下平移 $2$ 个单位。"], why: "平移时每个点的移动都一样，知道一个点怎样动，就知道整个三角形怎样动。" },
    { title: "求点 A₁、B₁ 的坐标", work: ["$A(-2,2)$：$-2+5=3$，$2-2=0$，得 $A_1(3,0)$。", "$B(-1,4)$：$-1+5=4$，$4-2=2$，得 $B_1(4,2)$。"], why: "横坐标都加 $5$，纵坐标都减 $2$。" },
    { title: "描点、连线", work: ["在坐标系中描出 $A_1(3,0)$、$B_1(4,2)$、$C_1(1,3)$。", "用直尺顺次连接，$\\triangle A_1B_1C_1$ 就是所求（图中红色三角形）。"], why: "三角形由三个顶点决定，描出三个顶点再连线就画好了。" }],
  crux: 1,
  figures: [{ svg: '<svg viewBox="0 0 396 396" xmlns="http://www.w3.org/2000/svg"><line x1="24" y1="372" x2="24" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="53" y1="372" x2="53" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="82" y1="372" x2="82" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="111" y1="372" x2="111" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="140" y1="372" x2="140" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="169" y1="372" x2="169" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="198" y1="372" x2="198" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="227" y1="372" x2="227" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="256" y1="372" x2="256" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="285" y1="372" x2="285" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="314" y1="372" x2="314" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="343" y1="372" x2="343" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="372" y1="372" x2="372" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="372" x2="372" y2="372" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="343" x2="372" y2="343" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="314" x2="372" y2="314" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="285" x2="372" y2="285" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="256" x2="372" y2="256" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="227" x2="372" y2="227" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="198" x2="372" y2="198" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="169" x2="372" y2="169" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="140" x2="372" y2="140" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="111" x2="372" y2="111" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="82" x2="372" y2="82" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="53" x2="372" y2="53" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="24" x2="372" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="16" y1="198" x2="388" y2="198" stroke="#1f2937" stroke-width="1.2"/><path d="M379.5 194.9L388 198L379.5 201.1Z" fill="#1f2937"/><line x1="198" y1="380" x2="198" y2="8" stroke="#1f2937" stroke-width="1.2"/><path d="M194.9 16.5L198 8L201.1 16.5Z" fill="#1f2937"/><text x="387" y="216.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="14" fill="#1f2937">x</text><text x="186" y="15.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="14" fill="#1f2937">y</text><line x1="82" y1="53" x2="227" y2="53" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><path d="M218.5 49.9L227 53L218.5 56.1Z" fill="#2563eb"/><line x1="227" y1="53" x2="227" y2="111" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><path d="M230.1 102.5L227 111L223.9 102.5Z" fill="#2563eb"/><polygon points="285,198 314,140 227,111" fill="#e11d48" fill-opacity="0.14" stroke="none"/><text x="24" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−6</text><text x="53" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−5</text><text x="82" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−4</text><text x="111" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−3</text><text x="140" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−2</text><text x="169" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−1</text><text x="227" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">1</text><text x="256" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">2</text><text x="285" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">3</text><text x="314" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">4</text><text x="343" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">5</text><text x="372" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">6</text><text x="189" y="375.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−6</text><text x="189" y="346.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−5</text><text x="189" y="317.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−4</text><text x="189" y="288.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−3</text><text x="189" y="259.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−2</text><text x="189" y="230.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−1</text><text x="189" y="172.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">1</text><text x="189" y="143.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">2</text><text x="189" y="114.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">3</text><text x="189" y="85.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">4</text><text x="189" y="56.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">5</text><text x="189" y="27.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">6</text><text x="208" y="214.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="14" fill="#1f2937" stroke="#fff" stroke-width="3" paint-order="stroke">O</text><polygon points="140,140 169,82 82,53" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polygon points="285,198 314,140 227,111" fill="none" stroke="#e11d48" stroke-width="1.8" stroke-linejoin="round"/><text x="130" y="155.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="178" y="78.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="72" y="49.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="303" y="189.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48">A<tspan font-size="11" font-style="normal" dy="4">1</tspan></text><text x="327" y="139.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48">B<tspan font-size="11" font-style="normal" dy="4">1</tspan></text><text x="214" y="118.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48">C<tspan font-size="11" font-style="normal" dy="4">1</tspan></text><text x="134.2" y="46.1" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#2563eb" stroke="#fff" stroke-width="3" paint-order="stroke">右移 5 个单位</text><text x="271" y="88.1" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#2563eb" stroke="#fff" stroke-width="3" paint-order="stroke">下移 2 个单位</text></svg>', caption: "△ABC 先向右平移 5 个单位，再向下平移 2 个单位，得到△A₁B₁C₁。", legend: [
    { color: "#e11d48", style: "solid", label: "所求的△A₁B₁C₁" },
    { color: "#2563eb", style: "dash", label: "点 C 移动到点 C₁ 的过程" }] }],
  pitfalls: ["数格子时数反方向，把向下平移 $2$ 个单位做成向上。向下平移，纵坐标是减小的。"],
  summary: "平移作图：先由一组对应点找出平移规律，再移动其他顶点，最后连线。"
},
"20(2)": {
  answer: "$A_2(-3,0)$、$B_2(-4,-2)$、$C_2(-1,-3)$，顺次连接得到 $\\triangle A_2B_2C_2$（见图解）",
  knowledge: [{ name: "关于原点对称的点的坐标", content: "点 $(a,b)$ 关于原点的对称点是 $(-a,-b)$，横坐标、纵坐标都变成相反数。" }],
  keys: [
    { q: "$A_1(3,0)$、$B_1(4,2)$、$C_1(1,3)$", src: "第 (1) 问的结论", m: "这是对称前三个顶点的坐标。", at: [[1, "$A_1(3,0)$"], [1, "$B_1(4,2)$"], [1, "$C_1(1,3)$"]] },
    { q: "关于原点 O 成中心对称", m: "每个点的横坐标、纵坐标都变成相反数。", at: [[1, "横坐标、纵坐标都变成相反数"]] },
    { goal: true, q: "画出 △A₂B₂C₂", m: "先写出三个对称点的坐标，再描点、连线。" }],
  idea: "先求出 $A_1$、$B_1$、$C_1$ 关于原点的对称点，再描点连线。",
  steps: [
    { title: "求三个对称点的坐标", work: ["关于原点对称，横坐标、纵坐标都变成相反数：", "$A_1(3,0)$ 的对称点是 $A_2(-3,0)$。", "$B_1(4,2)$ 的对称点是 $B_2(-4,-2)$。", "$C_1(1,3)$ 的对称点是 $C_2(-1,-3)$。"], why: "对称中心是原点，直接用坐标规律，比在图上旋转更准确。" },
    { title: "描点、连线", work: ["在坐标系中描出 $A_2$、$B_2$、$C_2$ 三个点。", "用直尺顺次连接，$\\triangle A_2B_2C_2$ 就是所求（图中红色三角形）。"], why: "画完后看一看，$A_1A_2$、$B_1B_2$、$C_1C_2$（图中蓝色虚线）都应经过点 $O$。" }],
  crux: 1,
  figures: [{ svg: '<svg viewBox="0 0 396 396" xmlns="http://www.w3.org/2000/svg"><line x1="24" y1="372" x2="24" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="53" y1="372" x2="53" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="82" y1="372" x2="82" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="111" y1="372" x2="111" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="140" y1="372" x2="140" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="169" y1="372" x2="169" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="198" y1="372" x2="198" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="227" y1="372" x2="227" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="256" y1="372" x2="256" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="285" y1="372" x2="285" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="314" y1="372" x2="314" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="343" y1="372" x2="343" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="372" y1="372" x2="372" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="372" x2="372" y2="372" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="343" x2="372" y2="343" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="314" x2="372" y2="314" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="285" x2="372" y2="285" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="256" x2="372" y2="256" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="227" x2="372" y2="227" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="198" x2="372" y2="198" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="169" x2="372" y2="169" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="140" x2="372" y2="140" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="111" x2="372" y2="111" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="82" x2="372" y2="82" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="53" x2="372" y2="53" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="24" x2="372" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="16" y1="198" x2="388" y2="198" stroke="#1f2937" stroke-width="1.2"/><path d="M379.5 194.9L388 198L379.5 201.1Z" fill="#1f2937"/><line x1="198" y1="380" x2="198" y2="8" stroke="#1f2937" stroke-width="1.2"/><path d="M194.9 16.5L198 8L201.1 16.5Z" fill="#1f2937"/><text x="387" y="216.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="14" fill="#1f2937">x</text><text x="186" y="15.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="14" fill="#1f2937">y</text><polygon points="111,198 82,256 169,285" fill="#e11d48" fill-opacity="0.14" stroke="none"/><line x1="285" y1="198" x2="111" y2="198" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="314" y1="140" x2="82" y2="256" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="227" y1="111" x2="169" y2="285" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><text x="24" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−6</text><text x="53" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−5</text><text x="82" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−4</text><text x="111" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−3</text><text x="140" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−2</text><text x="169" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−1</text><text x="227" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">1</text><text x="256" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">2</text><text x="285" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">3</text><text x="314" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">4</text><text x="343" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">5</text><text x="372" y="212.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">6</text><text x="208" y="375.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−6</text><text x="208" y="346.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−5</text><text x="208" y="317.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−4</text><text x="208" y="288.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−3</text><text x="208" y="259.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−2</text><text x="208" y="230.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−1</text><text x="189" y="172.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">1</text><text x="189" y="143.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">2</text><text x="189" y="114.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">3</text><text x="189" y="85.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">4</text><text x="189" y="56.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">5</text><text x="189" y="27.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">6</text><text x="208" y="214.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="14" fill="#1f2937" stroke="#fff" stroke-width="3" paint-order="stroke">O</text><polygon points="285,198 314,140 227,111" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polygon points="111,198 82,256 169,285" fill="none" stroke="#e11d48" stroke-width="1.8" stroke-linejoin="round"/><text x="303" y="189.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A<tspan font-size="11" font-style="normal" dy="4">1</tspan></text><text x="327" y="139.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B<tspan font-size="11" font-style="normal" dy="4">1</tspan></text><text x="233" y="103.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C<tspan font-size="11" font-style="normal" dy="4">1</tspan></text><text x="98" y="189.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48">A<tspan font-size="11" font-style="normal" dy="4">2</tspan></text><text x="67" y="265.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48">B<tspan font-size="11" font-style="normal" dy="4">2</tspan></text><text x="177" y="304.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48">C<tspan font-size="11" font-style="normal" dy="4">2</tspan></text></svg>', caption: "△A₁B₁C₁ 和△A₂B₂C₂ 关于原点 O 成中心对称。", legend: [
    { color: "#e11d48", style: "solid", label: "所求的△A₂B₂C₂" },
    { color: "#2563eb", style: "dash", label: "对应点的连线，都经过点 O，并被点 O 平分" }] }],
  pitfalls: ["只把横坐标变号，画成了关于 $y$ 轴对称的图形。关于原点对称，横、纵坐标都要变号。"],
  summary: "关于原点对称：两个坐标都变成相反数，再描点连线。"
},
"20(3)": {
  answer: "$D(-3,0)$ 或 $D\\left(\\dfrac{5}{3},0\\right)$",
  knowledge: [
    { name: "割补法求面积", content: "三角形的边是斜的时候，用外面的长方形（或正方形）面积减去四周直角三角形的面积。" },
    { name: "用坐标表示距离", content: "点 $D$ 在 $x$ 轴上时，$D$ 到 $x$ 轴上另一点的距离，等于两个横坐标的差（大减小）。" }],
  keys: [
    { q: "$A(-2,2)$，$B(-1,4)$，$C(-4,5)$", src: "大题干", m: "用坐标能算出 $\\triangle ABC$ 的面积，也能求出直线 $AC$。", at: [[1, "$\\therefore S_{\\triangle ABC}=9-1.5-1-3=3.5$"], [2, "$-2k+b=2$，$-4k+b=5$"]] },
    { q: "在 x 轴上找一点 D", m: "$D$ 的纵坐标是 $0$；$D$ 可能在直线 $AC$ 的左边，也可能在右边。", at: [[4, "点 $D$ 在点 $P$ 左边时"], [4, "点 $D$ 在点 $P$ 右边时"]] },
    { q: "△ACD 的面积等于 △ABC 的面积", m: "列出面积相等的方程，求出点 $D$ 的位置。", at: [[3, "$\\therefore\\dfrac{3}{2}DP=3.5$"]] },
    { goal: true, q: "写出点 D 的坐标", m: "要把所有符合条件的点都写出来。" }],
  idea: "先算 $\\triangle ABC$ 的面积；再延长 $CA$ 交 $x$ 轴于点 $P$，$\\triangle ACD$ 的面积等于 $\\triangle CDP$ 的面积减去 $\\triangle ADP$ 的面积，这两个三角形的底都是 $x$ 轴上的 $DP$；最后分左右两种情况。",
  steps: [
    { title: "求△ABC 的面积", work: ["用一个正方形把 $\\triangle ABC$ 框起来：横向从 $-4$ 到 $-1$，纵向从 $2$ 到 $5$，边长是 $3$，面积是 $3\\times3=9$。", "右上角的直角三角形（斜边是 $BC$，直角边是 $3$ 和 $1$）：$\\dfrac{1}{2}\\times3\\times1=1.5$", "右下角的直角三角形（斜边是 $AB$，直角边是 $1$ 和 $2$）：$\\dfrac{1}{2}\\times1\\times2=1$", "左下角的直角三角形（斜边是 $AC$，直角边是 $2$ 和 $3$）：$\\dfrac{1}{2}\\times2\\times3=3$", "$\\therefore S_{\\triangle ABC}=9-1.5-1-3=3.5$"], why: "$\\triangle ABC$ 的三条边都是斜的，没有现成的底和高，所以用割补法。" },
    { title: "求直线 AC 与 x 轴的交点 P", work: ["设直线 $AC$ 的解析式为 $y=kx+b$，把 $A(-2,2)$、$C(-4,5)$ 代入，得", "$-2k+b=2$，$-4k+b=5$", "第一个式子减去第二个式子，得 $2k=-3$，所以 $k=-\\dfrac{3}{2}$。", "把 $k=-\\dfrac{3}{2}$ 代入 $-2k+b=2$，得 $3+b=2$，所以 $b=-1$。", "$\\therefore y=-\\dfrac{3}{2}x-1$", "令 $y=0$，得 $-\\dfrac{3}{2}x-1=0$，所以 $x=-\\dfrac{2}{3}$。", "$\\therefore P\\left(-\\dfrac{2}{3},0\\right)$（图中红色虚线与 $x$ 轴的交点）"], why: "点 $D$ 在 $x$ 轴上，把 $CA$ 延长到 $x$ 轴，$\\triangle CDP$ 和 $\\triangle ADP$ 的底就都是 $x$ 轴上的 $DP$，高分别是点 $C$、点 $A$ 的纵坐标，面积容易表示。" },
    { title: "用 DP 表示△ACD 的面积", work: ["点 $C$、$A$ 到 $x$ 轴的距离分别是 $5$ 和 $2$，点 $A$ 在线段 $CP$ 上。", "$S_{\\triangle ACD}=S_{\\triangle CDP}-S_{\\triangle ADP}$", "$=\\dfrac{1}{2}DP\\times5-\\dfrac{1}{2}DP\\times2=\\dfrac{3}{2}DP$", "$\\because S_{\\triangle ACD}=S_{\\triangle ABC}=3.5$", "$\\therefore\\dfrac{3}{2}DP=3.5$", "$\\therefore DP=\\dfrac{7}{3}$"], why: "大三角形 $CDP$ 去掉小三角形 $ADP$，剩下的就是 $\\triangle ACD$。" },
    { title: "分左右两种情况写出点 D", work: ["点 $D$ 在点 $P$ 左边时，横坐标是 $-\\dfrac{2}{3}-\\dfrac{7}{3}=-3$，得 $D(-3,0)$（图中 $D_1$）。", "点 $D$ 在点 $P$ 右边时，横坐标是 $-\\dfrac{2}{3}+\\dfrac{7}{3}=\\dfrac{5}{3}$，得 $D\\left(\\dfrac{5}{3},0\\right)$（图中 $D_2$）。", "$\\therefore$ 点 $D$ 的坐标为 $(-3,0)$ 或 $\\left(\\dfrac{5}{3},0\\right)$。"], why: "到点 $P$ 的距离是 $\\dfrac{7}{3}$ 的点，左边有一个，右边也有一个。" }],
  crux: 3,
  end: [4, "$\\therefore$ 点 $D$ 的坐标为 $(-3,0)$ 或 $\\left(\\dfrac{5}{3},0\\right)$"],
  figures: [{ svg: '<svg viewBox="0 0 408 328" xmlns="http://www.w3.org/2000/svg"><line x1="24" y1="304" x2="24" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="64" y1="304" x2="64" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="104" y1="304" x2="104" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="144" y1="304" x2="144" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="184" y1="304" x2="184" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="224" y1="304" x2="224" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="264" y1="304" x2="264" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="304" y1="304" x2="304" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="344" y1="304" x2="344" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="384" y1="304" x2="384" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="304" x2="384" y2="304" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="264" x2="384" y2="264" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="224" x2="384" y2="224" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="184" x2="384" y2="184" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="144" x2="384" y2="144" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="104" x2="384" y2="104" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="64" x2="384" y2="64" stroke="#cbd5e1" stroke-width="0.8"/><line x1="24" y1="24" x2="384" y2="24" stroke="#cbd5e1" stroke-width="0.8"/><line x1="16" y1="264" x2="400" y2="264" stroke="#1f2937" stroke-width="1.2"/><path d="M391.5 260.9L400 264L391.5 267.1Z" fill="#1f2937"/><line x1="224" y1="312" x2="224" y2="8" stroke="#1f2937" stroke-width="1.2"/><path d="M220.9 16.5L224 8L227.1 16.5Z" fill="#1f2937"/><text x="399" y="282.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="14" fill="#1f2937">x</text><text x="212" y="15.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="14" fill="#1f2937">y</text><polygon points="144,184 64,64 104,264" fill="#2563eb" fill-opacity="0.14" stroke="none"/><polygon points="144,184 64,64 290.7,264" fill="#16a34a" fill-opacity="0.14" stroke="none"/><text x="24" y="278.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−5</text><text x="64" y="278.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−4</text><text x="104" y="278.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−3</text><text x="144" y="278.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−2</text><text x="184" y="278.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−1</text><text x="264" y="278.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">1</text><text x="304" y="278.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">2</text><text x="344" y="278.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">3</text><text x="384" y="278.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">4</text><text x="215" y="307.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">−1</text><text x="233" y="227.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">1</text><text x="233" y="187.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">2</text><text x="233" y="147.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">3</text><text x="233" y="107.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">4</text><text x="233" y="67.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">5</text><text x="233" y="27.4" text-anchor="middle" font-family="Times New Roman, serif" font-size="10" fill="#475569" stroke="#fff" stroke-width="3" paint-order="stroke">6</text><text x="234" y="280.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="14" fill="#1f2937" stroke="#fff" stroke-width="3" paint-order="stroke">O</text><line x1="144" y1="184" x2="197.3" y2="264" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="64" y1="64" x2="104" y2="264" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="144" y1="184" x2="104" y2="264" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="64" y1="64" x2="290.7" y2="264" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="144" y1="184" x2="290.7" y2="264" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="6 4"/><polygon points="144,184 184,104 64,64" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><circle cx="104" cy="264" r="3" fill="#2563eb"/><circle cx="290.7" cy="264" r="3" fill="#16a34a"/><circle cx="197.3" cy="264" r="3" fill="#e11d48"/><text x="129" y="191.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" stroke="#fff" stroke-width="3" paint-order="stroke">A</text><text x="195" y="102.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="55" y="59.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="87" y="256.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#2563eb">D<tspan font-size="11" font-style="normal" dy="4">1</tspan></text><text x="305.7" y="256.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#16a34a">D<tspan font-size="11" font-style="normal" dy="4">2</tspan></text><text x="207.3" y="258.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48">P</text></svg>', caption: "点 P 是直线 AC 与 x 轴的交点，符合条件的点 D 在点 P 的左、右两边各有一个。", legend: [
    { color: "#e11d48", style: "dash", label: "CA 的延长线，交 x 轴于点 P" },
    { color: "#2563eb", style: "fill", label: "第一种情况：△ACD₁，D₁(−3, 0)" },
    { color: "#16a34a", style: "fill", label: "第二种情况：△ACD₂，D₂(5/3, 0)" }] }],
  pitfalls: ["只找到格点 $(-3,0)$ 就停笔，漏掉右边的 $\\left(\\dfrac{5}{3},0\\right)$。在 $x$ 轴上找点，要想到左右两种情况。"],
  summary: "坐标轴上找点使面积相等：先算出面积，再把底放到坐标轴上，最后分左右（或上下）两种情况。"
},
"21(1)": {
  answer: "四边形 $AECF$ 是平行四边形（证明见步骤）",
  knowledge: [
    { name: "平行四边形的性质", content: "平行四边形的对角线互相平分。" },
    { name: "平行四边形的判定", content: "对角线互相平分的四边形是平行四边形。已知条件集中在对角线上时，优先用它。" }],
  keys: [
    { q: "平行四边形 ABCD", m: "对角线互相平分，得到 $OA=OC$，$OB=OD$。", at: [[1, "$\\therefore OA=OC$，$OB=OD$"]] },
    { q: "点 E，F 分别是 OB，OD 的中点", m: "$OE$ 是 $OB$ 的一半，$OF$ 是 $OD$ 的一半，所以 $OE=OF$。", at: [[2, "$\\therefore OE=\\dfrac{1}{2}OB$，$OF=\\dfrac{1}{2}OD$"]] },
    { goal: true, q: "求证：四边形 AECF 是平行四边形", m: "四边形 $AECF$ 的对角线是 $AC$ 和 $EF$，证它们互相平分。" }],
  idea: "四边形 $AECF$ 的对角线 $AC$、$EF$ 相交于点 $O$，只要证 $OA=OC$，$OE=OF$。",
  steps: [
    { title: "由平行四边形 ABCD 得到相等的线段", work: ["$\\because$ 四边形 $ABCD$ 是平行四边形", "$\\therefore OA=OC$，$OB=OD$（平行四边形的对角线互相平分）"], why: "条件都在两条对角线上，所以先用“对角线互相平分”。" },
    { title: "证 OE = OF", work: ["$\\because$ 点 $E$、$F$ 分别是 $OB$、$OD$ 的中点", "$\\therefore OE=\\dfrac{1}{2}OB$，$OF=\\dfrac{1}{2}OD$（中点的定义）", "$\\because OB=OD$", "$\\therefore OE=OF$（相等线段的一半相等）"], why: "$E$、$F$ 是中点，正好把 $OB=OD$ 变成 $OE=OF$。" },
    { title: "得出结论", work: ["$\\because OA=OC$，$OE=OF$", "$\\therefore$ 四边形 $AECF$ 是平行四边形（对角线互相平分的四边形是平行四边形）"], why: "$O$ 既是 $AC$ 的中点，又是 $EF$ 的中点。" }],
  crux: 2,
  end: [3, "$\\therefore$ 四边形 $AECF$ 是平行四边形"],
  pitfalls: ["只写出 $OE=OF$ 就下结论，漏写 $OA=OC$。两条对角线都要被平分才行。"],
  summary: "条件集中在对角线上，就用“对角线互相平分”来证平行四边形。"
},
"21(2)": {
  answer: "$BC=2\\sqrt{7}$",
  knowledge: [
    { name: "矩形的性质", content: "矩形的对角线相等且互相平分。" },
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。" }],
  keys: [
    { q: "点 E，F 分别是 OB，OD 的中点", src: "大题干", m: "$OB=2OE$，能把 $OE$ 和 $OB$ 联系起来。", at: [[2, "$\\because$ 点 $E$ 是 $OB$ 的中点"]] },
    { q: "四边形 AECF 是矩形", m: "矩形的对角线相等：$AC=EF$，所以一半也相等，$OA=OE$。", at: [[1, "$\\therefore AC=EF$"]] },
    { q: "∠BAC = 90°", m: "$\\triangle ABO$ 和 $\\triangle ABC$ 都是直角三角形，都能用勾股定理。", at: [[3, "$\\because\\angle BAC=90^\\circ$，点 $O$ 在 $AC$ 上"], [4, "在 $\\mathrm{Rt}\\triangle ABC$ 中"]] },
    { q: "AB = 2√3", m: "$AB$ 是两个直角三角形公共的直角边。", at: [[3, "$x^2+(2\\sqrt{3})^2=(2x)^2$"], [4, "$\\because AB^2=(2\\sqrt{3})^2=12$"]] },
    { goal: true, q: "求 BC 的长", m: "$BC$ 是直角三角形 $ABC$ 的斜边，先求出 $AC$。" }],
  idea: "先由矩形的对角线相等得到 $OA=OE$，再由点 $E$ 是 $OB$ 的中点推出 $OB=2OA$，在 $\\mathrm{Rt}\\triangle ABO$ 中求出 $OA$，再求 $AC$，最后在 $\\mathrm{Rt}\\triangle ABC$ 中求 $BC$。",
  steps: [
    { title: "由矩形得 OA = OE", work: ["$\\because$ 四边形 $AECF$ 是矩形", "$\\therefore AC=EF$（矩形的对角线相等）", "$\\because OA=\\dfrac{1}{2}AC$，$OE=\\dfrac{1}{2}EF$（矩形的对角线互相平分）", "$\\therefore OA=OE$"], why: "“是矩形”比“是平行四边形”多出来的条件就是对角线相等，要把它用上。" },
    { title: "得到 OB = 2OA", work: ["$\\because$ 点 $E$ 是 $OB$ 的中点", "$\\therefore OB=2OE$（中点的定义）", "$\\therefore OB=2OA$（由 $OA=OE$ 代换）"], why: "$OA$、$OB$ 都是 $\\triangle ABO$ 的边，找到它们的倍数关系，就能用勾股定理列方程。" },
    { title: "在直角三角形 ABO 中求 OA", work: ["$\\because\\angle BAC=90^\\circ$，点 $O$ 在 $AC$ 上", "$\\therefore\\triangle ABO$ 是直角三角形，斜边是 $OB$。", "设 $OA=x$，则 $OB=2x$。", "$OA^2+AB^2=OB^2$（勾股定理）", "$x^2+(2\\sqrt{3})^2=(2x)^2$", "$x^2+12=4x^2$", "$3x^2=12$", "$x^2=4$", "$x=2$（边长是正数）"], why: "一条直角边 $AB$ 已知，另两条边是 $2$ 倍关系，只有一个未知数，能解出来。" },
    { title: "求 AC 和 BC", work: ["$AC=2OA=2\\times2=4$（平行四边形的对角线互相平分）", "$\\because AB^2=(2\\sqrt{3})^2=12$，$AC^2=4^2=16$", "在 $\\mathrm{Rt}\\triangle ABC$ 中，$BC=\\sqrt{AB^2+AC^2}$（勾股定理）", "$=\\sqrt{12+16}=\\sqrt{28}=2\\sqrt{7}$"], why: "$BC$ 是 $\\mathrm{Rt}\\triangle ABC$ 的斜边，两条直角边 $AB$、$AC$ 都知道了。" }],
  crux: 1,
  end: [4, "$=\\sqrt{12+16}=\\sqrt{28}=2\\sqrt{7}$"],
  pitfalls: ["把 $(2x)^2$ 写成 $2x^2$，方程就错了。$(2x)^2=4x^2$。", "求出 $OA=2$ 就当成 $AC$ 去算 $BC$。$AC$ 是 $OA$ 的 $2$ 倍，等于 $4$。"],
  summary: "看到矩形就用“对角线相等”，把线段的倍数关系放进直角三角形，用勾股定理求解。"
},
"22(1)": {
  answer: "A 款无人机的单价是 $20$ 万元，B 款无人机的单价是 $15$ 万元",
  knowledge: [{ name: "用分式方程解购买问题", content: "数量 $=$ 总价 $\\div$ 单价。题目说“数量相等”，就把两个数量分别用“总价 $\\div$ 单价”表示，再用等号连起来。" }],
  keys: [
    { q: "A 款无人机比 B 款无人机每架多 5 万元", m: "设 B 款单价是 $x$ 万元，A 款单价就是 $(x+5)$ 万元。", at: [[1, "A 款无人机的单价是 $(x+5)$ 万元"]] },
    { q: "用 80 万元购买 A 款无人机与用 60 万元购买 B 款无人机的数量相等", m: "这句话是等量关系，用来列方程。", at: [[1, "$\\therefore\\dfrac{80}{x+5}=\\dfrac{60}{x}$"]] },
    { goal: true, q: "求 A、B 两款无人机的单价", m: "两款的单价都要写出来。" }],
  idea: "设 B 款单价为 $x$ 万元，用“数量相等”列分式方程，解出后检验。",
  steps: [
    { title: "设未知数，列方程", work: ["设 B 款无人机的单价是 $x$ 万元，则 A 款无人机的单价是 $(x+5)$ 万元。", "买 A 款的数量是 $\\dfrac{80}{x+5}$ 架，买 B 款的数量是 $\\dfrac{60}{x}$ 架。", "$\\because$ 两款的数量相等", "$\\therefore\\dfrac{80}{x+5}=\\dfrac{60}{x}$"], why: "两个总价都知道，单价用 $x$ 表示，数量就能用“总价 $\\div$ 单价”写出来。" },
    { title: "解方程", work: ["方程两边都乘 $x(x+5)$，得 $80x=60(x+5)$", "去括号，得 $80x=60x+300$", "移项，得 $80x-60x=300$", "合并同类项，得 $20x=300$", "系数化为 $1$，得 $x=15$"], why: "先去分母，把分式方程变成一元一次方程。" },
    { title: "检验并作答", work: ["当 $x=15$ 时，$x(x+5)=15\\times20=300\\neq0$", "$\\therefore x=15$ 是原方程的解，也符合题意。", "$x+5=15+5=20$", "答：A 款无人机的单价是 $20$ 万元，B 款无人机的单价是 $15$ 万元。"], why: "分式方程必须检验；应用题还要看结果是否符合实际，单价是正数，符合。" }],
  crux: 1,
  end: [3, "答：A 款无人机的单价是 $20$ 万元，B 款无人机的单价是 $15$ 万元。"],
  check: "买 A 款：$80\\div20=4$（架）；买 B 款：$60\\div15=4$（架），数量相等。",
  pitfalls: ["求出 $x=15$ 后把 A 款写成 $15$ 万元。$x$ 设的是 B 款的单价，A 款要再加 $5$。"],
  summary: "列分式方程解应用题：设未知数，找等量关系，解方程，检验，作答。"
},
"22(2)": {
  answer: "购买 A 款无人机 $8$ 架时花费最少，最少费用是 $220$ 万元",
  knowledge: [
    { name: "一次函数的增减性", content: "在 $y=kx+b$ 中，$k>0$ 时，$y$ 随 $x$ 的增大而增大，所以 $x$ 取最小时 $y$ 最小；$k<0$ 时正好相反。" },
    { name: "“不少于”的写法", content: "“不少于”就是大于或等于，用 $\\ge$ 表示。" }],
  keys: [
    { q: "A 款 $20$ 万元，B 款 $15$ 万元", src: "第 (1) 问的结论", m: "用单价乘数量，写出总费用。", at: [[2, "$w=20a+15(12-a)$"]] },
    { q: "共 12 架", m: "设买 A 款 $a$ 架，B 款就是 $(12-a)$ 架。", at: [[1, "购买 B 款无人机 $(12-a)$ 架"]] },
    { q: "不少于 B 款无人机购买数量的 2 倍", m: "“不少于”用 $\\ge$，由此求出 $a$ 的范围。", at: [[1, "$a\\ge2(12-a)$"]] },
    { goal: true, q: "购买多少架 A 款无人机时花费最少？最少费用是多少万元", m: "有两问：架数和费用都要写。" }],
  idea: "先由“不少于 2 倍”求出 A 款架数的范围，再写出总费用的一次函数，用增减性找最小值。",
  steps: [
    { title: "求 A 款架数的范围", work: ["设购买 A 款无人机 $a$ 架，则购买 B 款无人机 $(12-a)$ 架。", "由题意，得 $a\\ge2(12-a)$", "去括号，得 $a\\ge24-2a$", "移项、合并同类项，得 $3a\\ge24$", "系数化为 $1$，得 $a\\ge8$", "又 $\\because$ 一共买 $12$ 架，$\\therefore 8\\le a\\le12$，且 $a$ 是整数。"], why: "费用随架数变化，先知道架数能取哪些值，才能谈“最少”。" },
    { title: "写出总费用的函数", work: ["设总费用为 $w$ 万元，则", "$w=20a+15(12-a)$", "$=20a+180-15a$（去括号）", "$=5a+180$（合并同类项）"], why: "总费用 $=$ A 款的费用 $+$ B 款的费用，用一个字母 $a$ 就能表示。" },
    { title: "用增减性求最小值", work: ["在 $w=5a+180$ 中，$\\because k=5>0$", "$\\therefore w$ 随 $a$ 的增大而增大（一次函数的增减性）", "$\\therefore$ 当 $a=8$ 时，$w$ 最小，$w=5\\times8+180=220$", "答：购买 A 款无人机 $8$ 架时花费最少，最少费用是 $220$ 万元。"], why: "A 款比 B 款贵，A 款买得越少总费用越少，所以取 $a$ 能取的最小值 $8$。" }],
  crux: 1,
  end: [3, "答：购买 A 款无人机 $8$ 架时花费最少，最少费用是 $220$ 万元。"],
  check: "买 $8$ 架 A 款、$4$ 架 B 款：$20\\times8+15\\times4=160+60=220$（万元），而且 $8$ 正好是 $4$ 的 $2$ 倍，符合要求。",
  pitfalls: ["把“A 款不少于 B 款的 2 倍”写成 $2a\\ge12-a$，$2$ 乘错了对象，范围就错了。$2$ 倍的是 B 款的数量。"],
  summary: "最少费用问题：先求自变量的范围，再写一次函数，看 $k$ 的正负取最小值。"
},
"23(1)": {
  answer: "$6$；$3$",
  knowledge: [{ name: "均值不等式", content: "当 $a>0$，$b>0$ 时，$a+b\\ge2\\sqrt{ab}$，当 $a=b$ 时取等号。两个正数的积是固定的数时，用它求这两个数的和的最小值。" }],
  keys: [
    { q: "当 a > 0，b > 0 时，a + b ≥ 2√(ab)", m: "把 $x$ 看成 $a$，把 $\\dfrac{9}{x}$ 看成 $b$，直接套用。", at: [[1, "$\\therefore x+\\dfrac{9}{x}\\ge2\\sqrt{x\\cdot\\dfrac{9}{x}}$"]] },
    { q: "当且仅当 a = b 时，等号成立", m: "令 $x=\\dfrac{9}{x}$，求出取最小值时的 $x$。", at: [[2, "$x=\\dfrac{9}{x}$"]] },
    { q: "（x > 0）", m: "保证 $x$ 和 $\\dfrac{9}{x}$ 都是正数，开方时只取正数。", at: [[1, "$\\because x>0$"], [2, "$\\because x>0$"]] },
    { goal: true, q: "y 的最小值为", m: "两个空：最小值，和取最小值时的 $x$。" }],
  idea: "照着“应用举例”，把 $x$ 和 $\\dfrac{9}{x}$ 看成 $a$、$b$，代入结论。",
  steps: [
    { title: "求最小值", work: ["$\\because x>0$，$\\therefore\\dfrac{9}{x}>0$", "$\\therefore x+\\dfrac{9}{x}\\ge2\\sqrt{x\\cdot\\dfrac{9}{x}}$（材料中的结论）", "$\\because2\\sqrt{x\\cdot\\dfrac{9}{x}}=2\\sqrt{9}=6$", "$\\therefore y\\ge6$，$y$ 的最小值为 $6$。"], why: "$x$ 和 $\\dfrac{9}{x}$ 相乘时 $x$ 约掉了，积是固定的数 $9$，正好能用均值不等式。" },
    { title: "求取最小值时的 x", work: ["等号成立时，$x=\\dfrac{9}{x}$（$a=b$ 时取等号）", "两边都乘 $x$，得 $x^2=9$", "$\\because x>0$", "$\\therefore x=3$"], why: "材料里说“当且仅当 $a=b$ 时，等号成立”，所以令两个数相等。" }],
  crux: 1,
  end: [2, "$\\therefore x=3$"],
  check: "把 $x=3$ 代入：$3+\\dfrac{9}{3}=6$，正好是最小值。",
  pitfalls: ["忘记开平方，把 $2\\sqrt{9}$ 算成 $18$。"],
  summary: "两个正数的积固定，就用 $a+b\\ge2\\sqrt{ab}$ 求和的最小值，再令 $a=b$ 求 $x$。"
},
"23(2)": {
  answer: "$6\\sqrt{2}$；$\\sqrt{2}$",
  knowledge: [{ name: "均值不等式", content: "当 $a>0$，$b>0$ 时，$a+b\\ge2\\sqrt{ab}$，当 $a=b$ 时取等号。这里 $a$、$b$ 可以是整个式子，如 $3x$。" }],
  keys: [
    { q: "当 a > 0，b > 0 时，a + b ≥ 2√(ab)", src: "大题干", m: "把 $3x$ 整个看成 $a$，把 $\\dfrac{6}{x}$ 看成 $b$。", at: [[1, "$\\therefore 3x+\\dfrac{6}{x}\\ge2\\sqrt{3x\\cdot\\dfrac{6}{x}}$"]] },
    { q: "当 x > 0 时", m: "$3x$ 和 $\\dfrac{6}{x}$ 都是正数，能用均值不等式；求 $x$ 时只取正数。", at: [[1, "$\\because x>0$"], [2, "$\\because x>0$"]] },
    { goal: true, q: "的最小值为", m: "两个空：最小值，和取最小值时的 $x$。" }],
  idea: "和第 (1) 问方法相同，把 $3x$ 看成一个整体。",
  steps: [
    { title: "求最小值", work: ["$\\because x>0$，$\\therefore 3x>0$，$\\dfrac{6}{x}>0$", "$\\therefore 3x+\\dfrac{6}{x}\\ge2\\sqrt{3x\\cdot\\dfrac{6}{x}}$（材料中的结论）", "$\\because2\\sqrt{3x\\cdot\\dfrac{6}{x}}=2\\sqrt{18}=2\\times3\\sqrt{2}=6\\sqrt{2}$", "$\\therefore 3x+\\dfrac{6}{x}$ 的最小值为 $6\\sqrt{2}$。"], why: "$3x$ 和 $\\dfrac{6}{x}$ 相乘，$x$ 约掉，积是固定的数 $18$。" },
    { title: "求取最小值时的 x", work: ["等号成立时，$3x=\\dfrac{6}{x}$（$a=b$ 时取等号）", "两边都乘 $x$，得 $3x^2=6$", "两边都除以 $3$，得 $x^2=2$", "$\\because x>0$", "$\\therefore x=\\sqrt{2}$"], why: "这里的 $a$ 是 $3x$，所以令 $3x$ 等于 $\\dfrac{6}{x}$，不是令 $x$ 等于 $\\dfrac{6}{x}$。" }],
  crux: 1,
  end: [2, "$\\therefore x=\\sqrt{2}$"],
  pitfalls: ["$2\\sqrt{18}$ 没有化简。$\\sqrt{18}=\\sqrt{9\\times2}=3\\sqrt{2}$，结果要写成 $6\\sqrt{2}$。", "令 $x=\\dfrac{6}{x}$，得到 $x=\\sqrt{6}$。相等的应该是 $3x$ 和 $\\dfrac{6}{x}$。"],
  summary: "把含 $x$ 的整个项看成 $a$ 或 $b$，积固定就能求和的最小值。"
},
"23(3)": {
  answer: "$10$；$40$",
  knowledge: [{ name: "均值不等式的实际应用", content: "长方形面积固定时，先用一边表示另一边，写出篱笆的总长，再用 $a+b\\ge2\\sqrt{ab}$ 求最小值。" }],
  keys: [
    { q: "当 a > 0，b > 0 时，a + b ≥ 2√(ab)", src: "大题干", m: "把 $2x$ 看成 $a$，把 $\\dfrac{200}{x}$ 看成 $b$。", at: [[2, "$2x+\\dfrac{200}{x}\\ge2\\sqrt{2x\\cdot\\dfrac{200}{x}}$"]] },
    { q: "面积为 200 m²", m: "面积 $=AB\\times BC$，能用 $x$ 表示 $BC$。", at: [[1, "$BC=\\dfrac{200}{x}$"]] },
    { q: "一面 AD 靠墙", m: "$AD$ 不用篱笆，篱笆只围 $AB$、$BC$、$CD$ 三边。", at: [[1, "$AB+BC+CD=x+\\dfrac{200}{x}+x=2x+\\dfrac{200}{x}$"]] },
    { q: "垂直于墙的一边 AB 的长为 x 米", m: "$CD=AB=x$，这两条边都垂直于墙。", at: [[1, "$CD=AB=x$"]] },
    { goal: true, q: "所用的篱笆的总长度最短", m: "两个空：$AB$ 的长和最短的总长度。" }],
  idea: "先用 $x$ 表示篱笆的总长度，再用均值不等式求最小值。",
  steps: [
    { title: "用 x 表示篱笆的总长度", work: ["$AB=x$ 米，$\\therefore$ $CD=AB=x$ 米（长方形对边相等）", "$\\because AB\\cdot BC=200$，$\\therefore$ $BC=\\dfrac{200}{x}$ 米（长方形的面积公式）", "篱笆的总长度为", "$AB+BC+CD=x+\\dfrac{200}{x}+x=2x+\\dfrac{200}{x}$（米）"], why: "求总长度的最小值，先要把总长度写成只含 $x$ 的式子。" },
    { title: "求总长度的最小值", work: ["$\\because x>0$，$\\therefore 2x>0$，$\\dfrac{200}{x}>0$", "$\\therefore$ $2x+\\dfrac{200}{x}\\ge2\\sqrt{2x\\cdot\\dfrac{200}{x}}$（材料中的结论）", "$\\because2\\sqrt{2x\\cdot\\dfrac{200}{x}}=2\\sqrt{400}=2\\times20=40$", "$\\therefore$ 篱笆的总长度最短为 $40$ 米。"], why: "$2x$ 和 $\\dfrac{200}{x}$ 的积是固定的数 $400$，符合材料里的条件。" },
    { title: "求此时的 AB", work: ["等号成立时，$2x=\\dfrac{200}{x}$（$a=b$ 时取等号）", "两边都乘 $x$，得 $2x^2=200$", "两边都除以 $2$，得 $x^2=100$", "$\\because x>0$", "$\\therefore x=10$，即 $AB$ 为 $10$ m 时总长度最短。"], why: "令 $2x$ 和 $\\dfrac{200}{x}$ 相等，就能求出取最小值时的 $x$。" }],
  crux: 1,
  end: [3, "$\\therefore x=10$"],
  check: "$AB=10$ 时，$BC=200\\div10=20$，篱笆长 $10+20+10=40$（米），和求出的最小值一致。",
  pitfalls: ["把靠墙的 $AD$ 也算进篱笆，总长度写成 $2x+\\dfrac{400}{x}$，答案就错了。篱笆只有三边。"],
  summary: "实际问题求最小值：先列出含 $x$ 的总长度，再套用均值不等式，最后令两项相等求 $x$。"
},
"24(1)": {
  answer: "直线 $AB$ 的解析式为 $y=-\\dfrac{4}{3}x+4$，$AB=5$，$AC=5$",
  knowledge: [
    { name: "待定系数法", content: "点在直线上，点的坐标就满足直线的解析式；代入坐标，解方程求出 $k$。" },
    { name: "直线与坐标轴的交点", content: "求与 $x$ 轴的交点，令 $y=0$；求与 $y$ 轴的交点，令 $x=0$。" }],
  keys: [
    { q: "直线 AB：y = kx + 4（k ≠ 0）与 x 轴交于点 A(3, 0)", m: "把点 $A$ 的坐标代入，就能求出 $k$。", at: [[1, "$3k+4=0$"]] },
    { q: "与 y 轴交于点 B", m: "令 $x=0$，求出点 $B$ 的坐标，得到 $OB$ 的长。", at: [[2, "$\\therefore B(0,4)$，$OB=4$"]] },
    { q: "直线 BC：y = 2x + 4 与 x 轴交于点 C", m: "令 $y=0$，求出点 $C$ 的坐标。", at: [[3, "$2x+4=0$"]] },
    { goal: true, q: "求直线 AB 的解析式和线段 AB，AC 的长", m: "三个结果都要写。" }],
  idea: "先代入点 $A$ 求 $k$，再求点 $B$、$C$ 的坐标，最后算两条线段的长。",
  steps: [
    { title: "求直线 AB 的解析式", work: ["把 $A(3,0)$ 代入 $y=kx+4$，得 $3k+4=0$", "$\\therefore k=-\\dfrac{4}{3}$", "$\\therefore$ 直线 $AB$ 的解析式为 $y=-\\dfrac{4}{3}x+4$。"], why: "解析式里只有 $k$ 不知道，代入一个点的坐标就够了。" },
    { title: "求 AB", work: ["在 $y=-\\dfrac{4}{3}x+4$ 中，令 $x=0$，得 $y=4$", "$\\therefore B(0,4)$，$OB=4$", "$\\because A(3,0)$，$\\therefore OA=3$", "在 $\\mathrm{Rt}\\triangle AOB$ 中，$AB=\\sqrt{OA^2+OB^2}$（勾股定理）", "$=\\sqrt{3^2+4^2}=\\sqrt{25}=5$"], why: "$x$ 轴和 $y$ 轴垂直，$\\triangle AOB$ 是直角三角形，$AB$ 是斜边。" },
    { title: "求 AC", work: ["在 $y=2x+4$ 中，令 $y=0$，得 $2x+4=0$", "$\\therefore x=-2$", "$\\therefore C(-2,0)$", "$\\therefore AC=3-(-2)=5$"], why: "$A$、$C$ 都在 $x$ 轴上，用右边点的横坐标减去左边点的横坐标就是距离。" }],
  crux: 1,
  end: [3, "$\\therefore AC=3-(-2)=5$"],
  pitfalls: ["把 $AC$ 算成 $3-2=1$。点 $C$ 的横坐标是 $-2$，要减去负数，等于 $3+2$。"],
  summary: "求解析式代入点的坐标；求线段长先求端点坐标，斜线段再用勾股定理。"
},
"24(2)①": {
  answer: "平行四边形 $PDFE$ 的周长为 $8$",
  knowledge: [
    { name: "面积法", content: "同一个三角形的面积可以用不同的方法算，两种结果相等。求几条垂线段的和时常用它。" },
    { name: "平行四边形的周长", content: "平行四边形的对边相等，周长 $=2\\times$（两条邻边的和）。" }],
  keys: [
    { q: "$AB=5$，$AC=5$，$OB=4$", src: "第 (1) 问的结论", m: "$AB=AC$，所以两个小三角形的底相等，面积相加时能把 $5$ 提出来。", at: [[1, "$\\therefore S_{\\triangle ABC}=\\dfrac{1}{2}AC\\cdot OB=\\dfrac{1}{2}\\times5\\times4=10$"], [2, "$=\\dfrac{1}{2}\\times5\\times PD+\\dfrac{1}{2}\\times5\\times PE$"]] },
    { q: "PD ⊥ x 轴于点 D，PE ⊥ AB 于点 E", m: "$PD$ 是 $\\triangle ACP$ 中 $AC$ 边上的高，$PE$ 是 $\\triangle ABP$ 中 $AB$ 边上的高。", at: [[2, "$\\because PD\\perp AC$，$PE\\perp AB$"]] },
    { q: "以 PD，PE 为邻边作平行四边形 PDFE", m: "周长等于 $2(PD+PE)$，只要求出 $PD+PE$。", at: [[3, "$=2(PD+PE)=2\\times4=8$"]] },
    { goal: true, q: "求平行四边形 PDFE 的周长", m: "点 $P$ 在动，但 $PD+PE$ 是不变的。" }],
  idea: "周长是 $2(PD+PE)$。连接 $AP$，把 $\\triangle ABC$ 分成两个三角形，用面积求出 $PD+PE$。",
  steps: [
    { title: "求△ABC 的面积", work: ["$\\because OB\\perp AC$（$y$ 轴垂直于 $x$ 轴）", "$\\therefore S_{\\triangle ABC}=\\dfrac{1}{2}AC\\cdot OB=\\dfrac{1}{2}\\times5\\times4=10$"], why: "$PD$、$PE$ 都是垂线段，可以看成高，所以想到用面积。" },
    { title: "连接 AP，用面积求 PD + PE", work: ["连接 $AP$（图中红色虚线）。", "$\\because PD\\perp AC$，$PE\\perp AB$（$AC$ 在 $x$ 轴上，所以 $PD\\perp x$ 轴就是 $PD\\perp AC$）", "$\\therefore S_{\\triangle ABC}=S_{\\triangle ACP}+S_{\\triangle ABP}=\\dfrac{1}{2}AC\\cdot PD+\\dfrac{1}{2}AB\\cdot PE$", "$=\\dfrac{1}{2}\\times5\\times PD+\\dfrac{1}{2}\\times5\\times PE$", "$=\\dfrac{5}{2}(PD+PE)$", "$\\therefore\\dfrac{5}{2}(PD+PE)=10$（第 1 步求出面积是 $10$）", "$\\therefore PD+PE=4$"], why: "单独的 $PD$、$PE$ 随点 $P$ 变化，但两个三角形的面积和不变，底又都是 $5$，所以 $PD+PE$ 不变。" },
    { title: "求周长", work: ["$\\because$ 四边形 $PDFE$ 是平行四边形", "$\\therefore DF=PE$，$EF=PD$（平行四边形的对边相等）", "$\\therefore$ 周长 $=2(PD+PE)=2\\times4=8$"], why: "周长只和两条邻边的和有关，正好用上第 2 步的结果。" }],
  crux: 2,
  end: [3, "$=2(PD+PE)=2\\times4=8$"],
  figures: [{ svg: '<svg viewBox="0 0 404 312" xmlns="http://www.w3.org/2000/svg"><polygon points="332,262 72,262 111,184" fill="#e11d48" fill-opacity="0.14" stroke="none"/><polygon points="332,262 176,54 111,184" fill="#2563eb" fill-opacity="0.14" stroke="none"/><line x1="9.6" y1="262" x2="394.4" y2="262" stroke="#1f2937" stroke-width="1.2"/><path d="M385.9 258.9L394.4 262L385.9 265.1Z" fill="#1f2937"/><line x1="176" y1="306.2" x2="176" y2="7.2" stroke="#1f2937" stroke-width="1.2"/><path d="M172.9 15.7L176 7.2L179.1 15.7Z" fill="#1f2937"/><line x1="147.4" y1="15.9" x2="360.6" y2="300.1" stroke="#1f2937" stroke-width="1.6"/><line x1="52.2" y1="301.5" x2="194.7" y2="16.6" stroke="#1f2937" stroke-width="1.6"/><polygon points="111,184 111,262 215,184 215,106" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><line x1="332" y1="262" x2="111" y2="184" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><path d="M111 254L119 254L119 262" fill="none" stroke="#1f2937" stroke-width="1.2"/><path d="M208.6 110.8L213.4 117.2L219.8 112.4" fill="none" stroke="#1f2937" stroke-width="1.2"/><text x="326" y="281.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="192" y="61.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="60" y="258.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="186" y="280.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">O</text><text x="392.4" y="280.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="14" fill="#1f2937">x</text><text x="187" y="16" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="14" fill="#1f2937">y</text><text x="99" y="184.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">P</text><text x="111" y="281.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="225" y="102.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text><text x="227" y="191.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">F</text></svg>', caption: "连接 AP，△ABC 被分成△ACP 和△ABP，它们的底 AC、AB 都是 5。", legend: [
    { color: "#e11d48", style: "dash", label: "新连的线段 AP" },
    { color: "#e11d48", style: "fill", label: "△ACP：底是 AC，高是 PD" },
    { color: "#2563eb", style: "fill", label: "△ABP：底是 AB，高是 PE" }] }],
  check: "看一个特殊位置：点 $P$ 很靠近点 $B$ 时，$PE$ 接近 $0$，$PD$ 接近 $OB=4$，和也是 $4$。",
  pitfalls: ["认为点 $P$ 在动，$PD+PE$ 就没有确定的值，于是放弃。要试着用面积找不变的量。", "求出 $PD+PE=4$ 就当成周长，忘记乘 $2$。"],
  summary: "动点到两条相等边的距离之和，用面积法求，结果不变。"
},
"24(2)②": {
  answer: "$F\\left(\\dfrac{3}{5},\\dfrac{6}{5}\\right)$",
  knowledge: [
    { name: "菱形的定义", content: "有一组邻边相等的平行四边形是菱形；菱形的四条边都相等。" },
    { name: "直角三角形全等的判定（HL）", content: "斜边和一条直角边分别相等的两个直角三角形全等。" }],
  keys: [
    { q: "$PD+PE=4$", src: "第 (2) ① 问的过程", m: "和 $PD=PE$ 合起来，就能求出 $PD$、$PE$ 都是 $2$。", at: [[1, "$\\because PD+PE=4$"]] },
    { q: "平行四边形 PDFE 为菱形", m: "邻边相等：$PD=PE$。", at: [[1, "$\\therefore PD=PE$"], [5, "$\\therefore EF\\parallel PD$，$EF=PD=2$"]] },
    { goal: true, q: "写出点 F 的坐标", m: "先求点 $P$，再求点 $E$，最后由 $EF$ 的位置和长度得到点 $F$。" }],
  idea: "先求 $PD=PE=2$，得到点 $P$、$D$；再用全等求出 $AE$，得到点 $E$；点 $F$ 在点 $E$ 的正下方 $2$ 个单位处。",
  steps: [
    { title: "求 PD 和 PE", work: ["$\\because$ 平行四边形 $PDFE$ 是菱形", "$\\therefore PD=PE$（菱形的四条边相等）", "$\\because PD+PE=4$（第 ① 问已经求出）", "$\\therefore PD=PE=2$"], why: "两个数相等，和又是 $4$，每个就是 $2$。" },
    { title: "求点 P、D 的坐标", work: ["$\\because PD\\perp x$ 轴，$PD=2$，点 $P$ 在 $x$ 轴上方", "$\\therefore$ 点 $P$ 的纵坐标是 $2$。", "把 $y=2$ 代入 $y=2x+4$，得 $2x+4=2$，解得 $x=-1$", "$\\therefore P(-1,2)$，$D(-1,0)$", "$\\therefore AD=3-(-1)=4$"], why: "点 $P$ 在直线 $BC$ 上，知道纵坐标，代入解析式就能求横坐标。" },
    { title: "用全等求 AE", work: ["连接 $AP$（图中红色虚线）。", "$\\because PD\\perp x$ 轴，$PE\\perp AB$", "$\\therefore\\angle PDA=\\angle PEA=90^\\circ$", "在 $\\mathrm{Rt}\\triangle APD$ 和 $\\mathrm{Rt}\\triangle APE$ 中，$AP=AP$，$PD=PE$", "$\\therefore\\mathrm{Rt}\\triangle APD\\cong\\mathrm{Rt}\\triangle APE$（HL）", "$\\therefore AE=AD=4$（全等三角形的对应边相等）"], why: "求点 $E$ 的坐标需要知道 $E$ 到点 $A$ 有多远，$PD=PE$ 又提醒我们用全等。" },
    { title: "求点 E 的坐标", work: ["点 $E$ 在直线 $y=-\\dfrac{4}{3}x+4$ 上，设 $E\\left(m,-\\dfrac{4}{3}m+4\\right)$。", "点 $E$ 和点 $A(3,0)$ 横向相差 $3-m$，纵向相差 $-\\dfrac{4}{3}m+4=\\dfrac{4}{3}(3-m)$。", "$\\therefore AE^2=(3-m)^2+\\left[\\dfrac{4}{3}(3-m)\\right]^2$（勾股定理）", "$=(3-m)^2+\\dfrac{16}{9}(3-m)^2=\\dfrac{25}{9}(3-m)^2$", "$\\because AE=4$，$\\therefore\\dfrac{25}{9}(3-m)^2=16$", "$\\therefore(3-m)^2=16\\times\\dfrac{9}{25}=\\dfrac{144}{25}$", "$\\because$ 点 $E$ 在线段 $AB$ 上，$m<3$，$\\therefore 3-m=\\dfrac{12}{5}$", "$\\therefore m=3-\\dfrac{12}{5}=\\dfrac{3}{5}$", "点 $E$ 的纵坐标是 $\\dfrac{4}{3}(3-m)=\\dfrac{4}{3}\\times\\dfrac{12}{5}=\\dfrac{16}{5}$", "$\\therefore E\\left(\\dfrac{3}{5},\\dfrac{16}{5}\\right)$"], why: "点 $E$ 满足两个条件：在直线 $AB$ 上，到点 $A$ 的距离是 $4$，用一个字母 $m$ 就能列方程。" },
    { title: "由点 E 得到点 F", work: ["$\\because$ 四边形 $PDFE$ 是菱形", "$\\therefore EF\\parallel PD$，$EF=PD=2$（菱形的对边平行，四条边相等）", "$\\because PD\\perp x$ 轴，$\\therefore EF\\perp x$ 轴，点 $F$ 在点 $E$ 的正下方。", "$\\therefore$ 点 $F$ 的横坐标是 $\\dfrac{3}{5}$，纵坐标是 $\\dfrac{16}{5}-2=\\dfrac{6}{5}$。", "$\\therefore F\\left(\\dfrac{3}{5},\\dfrac{6}{5}\\right)$"], why: "点 $D$ 在点 $P$ 的正下方 $2$ 个单位处，对边 $EF$ 和 $PD$ 平行且相等，所以点 $F$ 也在点 $E$ 的正下方 $2$ 个单位处。" }],
  crux: 3,
  end: [5, "$\\therefore F\\left(\\dfrac{3}{5},\\dfrac{6}{5}\\right)$"],
  figures: [{ svg: '<svg viewBox="0 0 404 312" xmlns="http://www.w3.org/2000/svg"><polygon points="332,262 124,158 124,262" fill="#e11d48" fill-opacity="0.14" stroke="none"/><polygon points="332,262 124,158 207.2,95.6" fill="#2563eb" fill-opacity="0.14" stroke="none"/><line x1="9.6" y1="262" x2="394.4" y2="262" stroke="#1f2937" stroke-width="1.2"/><path d="M385.9 258.9L394.4 262L385.9 265.1Z" fill="#1f2937"/><line x1="176" y1="306.2" x2="176" y2="7.2" stroke="#1f2937" stroke-width="1.2"/><path d="M172.9 15.7L176 7.2L179.1 15.7Z" fill="#1f2937"/><line x1="147.4" y1="15.9" x2="360.6" y2="300.1" stroke="#1f2937" stroke-width="1.6"/><line x1="52.2" y1="301.5" x2="194.7" y2="16.6" stroke="#1f2937" stroke-width="1.6"/><polygon points="124,158 124,262 207.2,199.6 207.2,95.6" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><line x1="332" y1="262" x2="124" y2="158" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><path d="M124 254L132 254L132 262" fill="none" stroke="#1f2937" stroke-width="1.2"/><path d="M200.8 100.4L205.6 106.8L212 102" fill="none" stroke="#1f2937" stroke-width="1.2"/><text x="326" y="281.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="192" y="61.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="60" y="258.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="186" y="280.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">O</text><text x="392.4" y="280.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="14" fill="#1f2937">x</text><text x="187" y="16" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="14" fill="#1f2937">y</text><text x="112" y="158.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">P</text><text x="124" y="281.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="217.2" y="92" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text><text x="209.2" y="222" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">F</text><text x="115" y="214.8" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#16a34a">2</text><text x="160.6" y="121.6" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#16a34a">2</text></svg>', caption: "菱形 PDFE 的边长是 2，点 F 在点 E 的正下方 2 个单位处。", legend: [
    { color: "#e11d48", style: "dash", label: "新连的线段 AP" },
    { color: "#e11d48", style: "fill", label: "直角三角形 APD" },
    { color: "#2563eb", style: "fill", label: "直角三角形 APE，和△APD 全等，所以 AE = AD" },
    { color: "#16a34a", style: "mark", label: "PD = PE = 2" }] }],
  check: "用 $DF$ 验一遍：$D(-1,0)$ 到 $F\\left(\\dfrac{3}{5},\\dfrac{6}{5}\\right)$，横向相差 $\\dfrac{8}{5}$，纵向相差 $\\dfrac{6}{5}$，$DF^2=\\dfrac{64}{25}+\\dfrac{36}{25}=4$，所以 $DF=2$，和菱形的边长一致。",
  pitfalls: ["把点 $F$ 放到点 $E$ 的上方，写成纵坐标 $\\dfrac{16}{5}+2$。顶点顺序是 $P$、$D$、$F$、$E$，$D$ 在 $P$ 的下方，$F$ 就在 $E$ 的下方。"],
  summary: "菱形的动点题：先用“邻边相等”求出边长，再依次求各顶点的坐标。"
},
"25(1)": {
  answer: "是",
  knowledge: [{ name: "线段垂直平分线的判定", content: "到一条线段两个端点距离相等的点，在这条线段的垂直平分线上。有两个这样的点，过这两点的直线就是垂直平分线。" }],
  keys: [
    { q: "对角线互相垂直的四边形叫做“垂美四边形”", m: "只要判断对角线 $AC$ 和 $BD$ 是否垂直。", at: [[2, "$\\therefore$ 四边形 $ABCD$ 是“垂美四边形”（“垂美四边形”的定义）。"]] },
    { q: "AB = AD", m: "点 $A$ 到 $B$、$D$ 的距离相等。", at: [[1, "$\\because AB=AD$"]] },
    { q: "BC = DC", m: "点 $C$ 到 $B$、$D$ 的距离也相等。", at: [[1, "$\\because BC=DC$"]] },
    { goal: true, q: "填“是”或“不是”", m: "看对角线 $AC$ 和 $BD$ 垂直不垂直。" }],
  idea: "说明 $A$、$C$ 两点都在 $BD$ 的垂直平分线上，就有 $AC\\perp BD$。",
  steps: [
    { title: "说明点 A、C 都在 BD 的垂直平分线上", work: ["$\\because AB=AD$", "$\\therefore$ 点 $A$ 在线段 $BD$ 的垂直平分线上（到线段两端距离相等的点在线段的垂直平分线上）。", "$\\because BC=DC$", "$\\therefore$ 点 $C$ 也在线段 $BD$ 的垂直平分线上（到线段两端距离相等的点在线段的垂直平分线上）。"], why: "两组相等的边都和 $B$、$D$ 两点有关，这正是垂直平分线的条件。" },
    { title: "得出结论", work: ["$\\therefore$ 直线 $AC$ 是线段 $BD$ 的垂直平分线（两点确定一条直线）。", "$\\therefore AC\\perp BD$", "$\\therefore$ 四边形 $ABCD$ 是“垂美四边形”（“垂美四边形”的定义）。"], why: "题目的定义只要求对角线互相垂直。" }],
  crux: 1,
  end: [2, "$\\therefore$ 四边形 $ABCD$ 是“垂美四边形”"],
  pitfalls: ["看到四条边不全相等，就认为不是菱形、对角线不垂直。对角线垂直的四边形不一定是菱形。"],
  summary: "遇到新定义，先弄清定义要求什么，再去证明这个条件。"
},
"25(2)": {
  answer: "四边形 $BCGE$ 是“垂美四边形”，理由：由 $\\triangle AGB\\cong\\triangle ACE$（SAS）推出 $BG\\perp CE$",
  knowledge: [
    { name: "正方形的性质", content: "正方形的四条边相等，四个角都是直角。" },
    { name: "全等三角形的判定（SAS）", content: "两边和它们的夹角分别相等的两个三角形全等。两个正方形共用一个顶点时，常用它证全等。" }],
  keys: [
    { q: "对角线互相垂直的四边形叫做“垂美四边形”", src: "大题干", m: "四边形 $BCGE$ 的对角线是 $BG$ 和 $CE$，只要证 $BG\\perp CE$。", at: [[4, "$\\therefore BG\\perp CE$"]] },
    { q: "正方形 ACFG 和正方形 ABDE", m: "得到 $AG=AC$，$AB=AE$，还有两个直角。", at: [[1, "$\\therefore AG=AC$，$AB=AE$，$\\angle CAG=\\angle BAE=90^\\circ$"]] },
    { q: "BG 与 CE 相交于点 H", m: "两条对角线在点 $H$ 处相交，只要证点 $H$ 处的角是 $90^\\circ$，就有 $BG\\perp CE$。", at: [[3, "$\\therefore\\angle BHM=180^\\circ-90^\\circ=90^\\circ$"]] },
    { goal: true, q: "判断四边形 BCGE 是否是“垂美四边形”", m: "先写结论“是”，再写理由。" }],
  idea: "先证 $\\triangle AGB\\cong\\triangle ACE$，得到 $\\angle ABG=\\angle AEC$；再设 $AB$ 与 $CE$ 相交于点 $M$，由 $\\triangle AME$ 中的直角推出 $\\triangle BMH$ 中 $\\angle BHM=90^\\circ$，得到 $BG\\perp CE$。",
  steps: [
    { title: "找出相等的边和角", work: ["$\\because$ 四边形 $ACFG$、四边形 $ABDE$ 都是正方形", "$\\therefore AG=AC$，$AB=AE$，$\\angle CAG=\\angle BAE=90^\\circ$（正方形的边相等，角是直角）", "$\\therefore\\angle CAG+\\angle CAB=\\angle BAE+\\angle CAB$（等式两边加同一个角）", "$\\therefore\\angle GAB=\\angle CAE$"], why: "两个正方形共用顶点 $A$，从点 $A$ 出发有两组相等的边，再找夹角就能证全等。" },
    { title: "证△AGB ≌ △ACE", work: ["在 $\\triangle AGB$ 和 $\\triangle ACE$ 中，", "$AG=AC$，$\\angle GAB=\\angle CAE$，$AB=AE$", "$\\therefore\\triangle AGB\\cong\\triangle ACE$（SAS）", "$\\therefore\\angle ABG=\\angle AEC$（全等三角形的对应角相等，图中绿色的两个角）"], why: "$BG$ 在 $\\triangle AGB$ 里，$CE$ 在 $\\triangle ACE$ 里，证这两个三角形全等，就能把 $BG$ 和 $CE$ 联系起来。" },
    { title: "证∠BHM = 90°", work: ["设 $AB$ 与 $CE$ 相交于点 $M$（图中标出的点）。", "在 $\\triangle AME$ 中，$\\because\\angle MAE=90^\\circ$", "$\\therefore\\angle AEC+\\angle AME=90^\\circ$（直角三角形两锐角互余）", "$\\because\\angle ABG=\\angle AEC$，$\\angle BMH=\\angle AME$（对顶角相等）", "$\\therefore\\angle ABG+\\angle BMH=90^\\circ$（等量代换）", "在 $\\triangle BMH$ 中，$\\angle BHM=180^\\circ-(\\angle ABG+\\angle BMH)$（三角形内角和是 $180^\\circ$）", "$\\therefore\\angle BHM=180^\\circ-90^\\circ=90^\\circ$"], why: "$\\triangle AME$ 和 $\\triangle BMH$ 有一对对顶角、一对相等的角，所以第三个角也相等，$\\triangle AME$ 的直角就转过来了。" },
    { title: "得出结论", work: ["$\\because\\angle BHM=90^\\circ$", "$\\therefore BG\\perp CE$（垂直的定义）", "$\\because BG$、$CE$ 是四边形 $BCGE$ 的对角线", "$\\therefore$ 四边形 $BCGE$ 是“垂美四边形”（“垂美四边形”的定义）。"], why: "定义只要求对角线互相垂直，写清哪两条是对角线就可以了。" }],
  crux: 2,
  end: [4, "$\\therefore$ 四边形 $BCGE$ 是“垂美四边形”"],
  figures: [{ svg: '<svg viewBox="0 0 418 334" xmlns="http://www.w3.org/2000/svg"><polygon points="203,214 110.6,131.3 389,214" fill="#2563eb" fill-opacity="0.14" stroke="none"/><polygon points="203,214 120.3,306.4 203,28" fill="#e11d48" fill-opacity="0.14" stroke="none"/><polygon points="203,214 110.6,131.3 27.9,223.8 120.3,306.4" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polygon points="203,214 203,28 389,28 389,214" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><line x1="110.6" y1="131.3" x2="203" y2="28" stroke="#1f2937" stroke-width="1.6"/><line x1="203" y1="28" x2="389" y2="214" stroke="#1f2937" stroke-width="1.6"/><line x1="110.6" y1="131.3" x2="120.3" y2="306.4" stroke="#1f2937" stroke-width="1.6"/><line x1="120.3" y1="306.4" x2="389" y2="214" stroke="#1f2937" stroke-width="1.6"/><line x1="110.6" y1="131.3" x2="389" y2="214" stroke="#1f2937" stroke-width="1.6"/><line x1="203" y1="28" x2="120.3" y2="306.4" stroke="#1f2937" stroke-width="1.6"/><path d="M194.5 56.8A30 30 0 0 0 203 58" fill="none" stroke="#16a34a" stroke-width="2"/><path d="M350.7 202.6A40 40 0 0 0 349 214" fill="none" stroke="#16a34a" stroke-width="2"/><path d="M169.6 140.5L177.3 142.8L175 150.5" fill="none" stroke="#e11d48" stroke-width="1.2"/><circle cx="203" cy="158.8" r="2.6" fill="#1f2937"/><text x="212" y="231.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="401" y="223.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text><text x="203" y="20.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="398" y="24.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="98.6" y="130.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="15.9" y="231.2" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">F</text><text x="114.3" y="325.9" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">G</text><text x="157.3" y="141.6" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">H</text><text x="216" y="155.2" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">M</text></svg>', caption: "△AGB 和△ACE 全等，点 M 是 AB 与 CE 的交点，BG 与 CE 在点 H 处垂直。", legend: [
    { color: "#e11d48", style: "fill", label: "△AGB" },
    { color: "#2563eb", style: "fill", label: "△ACE，和△AGB 全等" },
    { color: "#16a34a", style: "mark", label: "相等的角：∠ABG = ∠AEC" },
    { color: "#e11d48", style: "mark", label: "点 H 处的直角" }] }],
  pitfalls: ["写 $\\angle GAB=\\angle CAE$ 时不说理由。要写出两个直角都加上 $\\angle CAB$，否则会丢分。"],
  summary: "两个正方形共用一个顶点，就找“边、夹角、边”证全等，再用对顶角把直角转过去。"
},
"25(3)": {
  answer: "$GE=\\sqrt{21}$",
  knowledge: [{ name: "“垂美四边形”的边", content: "对角线互相垂直时，对角线把四边形分成四个直角三角形。由勾股定理可得：两组对边的平方和相等。" }],
  keys: [
    { q: "$BG\\perp CE$，垂足是点 $H$", src: "第 (2) 问的结论", m: "点 $H$ 处有四个直角三角形，都能用勾股定理。", at: [[2, "$\\because BG\\perp CE$"]] },
    { q: "Rt△ACB", src: "第 (2) 问的题干", m: "$AB$ 是斜边，$\\angle ACB=90^\\circ$，能求出 $BC$。", at: [[1, "$BC^2=AB^2-AC^2=9-4=5$"]] },
    { q: "正方形 ACFG 的边长为 2", m: "$AC=AG=2$，能求出对角线 $CG$。", at: [[1, "$CG^2=AC^2+AG^2=4+4=8$"]] },
    { q: "正方形 ABDE 的边长为 3", m: "$AB=AE=3$，能求出对角线 $BE$。", at: [[1, "$BE^2=AB^2+AE^2=9+9=18$"]] },
    { goal: true, q: "求 GE 的长", m: "先求出 $GE^2$，再开平方。" }],
  idea: "四边形 $BCGE$ 的四条边是 $BC$、$CG$、$GE$、$BE$。先求出前两条和 $BE$ 的平方，再用垂直得到四条边的平方关系，求出 $GE$。",
  steps: [
    { title: "求 BC、CG、BE 的平方", work: ["在 $\\mathrm{Rt}\\triangle ACB$ 中，$AC=2$，斜边 $AB=3$，", "$BC^2=AB^2-AC^2=9-4=5$（勾股定理）", "在 $\\mathrm{Rt}\\triangle CAG$ 中，$\\angle CAG=90^\\circ$（正方形的角是直角），$AC=AG=2$，", "$CG^2=AC^2+AG^2=4+4=8$（勾股定理）", "在 $\\mathrm{Rt}\\triangle BAE$ 中，$\\angle BAE=90^\\circ$（正方形的角是直角），$AB=AE=3$，", "$BE^2=AB^2+AE^2=9+9=18$（勾股定理）"], why: "四边形 $BCGE$ 有三条边能由已知的边长算出，只有 $GE$ 不知道。" },
    { title: "找出四条边的平方关系", work: ["$\\because BG\\perp CE$（第 (2) 问已经证明）", "$\\therefore$ $\\triangle BHC$、$\\triangle GHE$、$\\triangle CHG$、$\\triangle BHE$ 都是直角三角形。", "$BC^2+GE^2=(HB^2+HC^2)+(HG^2+HE^2)$（勾股定理）", "$CG^2+BE^2=(HC^2+HG^2)+(HB^2+HE^2)$（勾股定理）", "$\\therefore BC^2+GE^2=CG^2+BE^2$（两个式子的右边相同）"], why: "$HB$、$HC$、$HG$、$HE$ 都不容易求，但把对边的平方相加，右边正好一样，可以互相代换。" },
    { title: "求 GE", work: ["把 $BC^2=5$，$CG^2=8$，$BE^2=18$ 代入，得", "$5+GE^2=8+18$", "$\\therefore GE^2=26-5=21$", "$\\because GE>0$", "$\\therefore GE=\\sqrt{21}$"], why: "关系式里只剩 $GE$ 不知道，解方程就行。" }],
  crux: 2,
  end: [3, "$\\therefore GE=\\sqrt{21}$"],
  pitfalls: ["把 $AB$ 当成直角边，算成 $BC^2=9+4=13$。直角在点 $C$，$AB$ 是斜边。", "写成邻边的平方和相等，如 $BC^2+CG^2=GE^2+BE^2$。相加的应该是一组对边。"],
  summary: "对角线垂直的四边形，两组对边的平方和相等，知道三条边就能求第四条边。"
}
} };
