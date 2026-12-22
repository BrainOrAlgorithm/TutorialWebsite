/* 2025年6月济南市天桥区八年级（下）期末数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-8-math-b-tianqiao-fin-2025"] = { q: {
"1": { answer: "A",
  keys: [
    { q: "中心对称图形", m: "绕某个点旋转 $180^\\circ$ 后，和原来一模一样的图形。", at: [[1, "绕中心旋转 $180^\\circ$"]] },
    { goal: true, q: "下列设计的人工智能图标中", m: "把四个图标各倒过来看一遍，找和原来一样的那一个。" }],
  knowledge: [{ name: "中心对称图形", content: "把一个图形绕某一个点旋转 $180^\\circ$，如果旋转后的图形能和原来的图形完全重合，这个图形就叫中心对称图形。判断时把试卷上下颠倒过来看，图形和原来一样，就是中心对称图形。" }],
  idea: "旋转 $180^\\circ$ 就是把图倒过来看。先看图的上面和下面是不是一样，上下不一样的可以马上排除。",
  steps: [{ title: "把图标 A 倒过来看", work: ["图标 A 的中间是正六边形，四周有 8 个小圆圈，每个小圆圈的正对面都有一个同样的小圆圈", "绕中心旋转 $180^\\circ$ 后，每个小圆圈都转到正对面的小圆圈上，整个图形和原来重合", "$\\therefore$ 图标 A 是中心对称图形（中心对称图形的定义）"], why: "题目问中心对称图形，只要看旋转 $180^\\circ$ 后能不能重合，不用看左右能不能对折。" }],
  options: [
    { key: "A", correct: true, reason: "倒过来看，正六边形和四周的 8 个小圆圈都和原来一样。" },
    { key: "B", correct: false, reason: "带小圆圈的线路只在图形的下方，倒过来以后跑到了上方，和原来不重合。" },
    { key: "C", correct: false, reason: "箭头朝上，倒过来以后箭头朝下，和原来不重合。" },
    { key: "D", correct: false, reason: "图形的下方伸出几条竖线，倒过来以后竖线跑到了上方，和原来不重合。" }],
  pitfalls: ["看到左右两边一样就选，会错选 B 或 C。左右对折能重合的是轴对称图形，中心对称图形要看旋转 $180^\\circ$ 后能不能重合。"],
  summary: "判断中心对称图形，就把图倒过来看，和原来一样才是。" },

"2": { answer: "D",
  keys: [
    { q: "a > b", m: "对这个不等式的两边做同样的运算，看不等号要不要改变方向。", at: [[1, "$\\because a>b$"]] },
    { goal: true, q: "不等式中成立的是", m: "四项逐个和不等式的性质比较。" }],
  knowledge: [{ name: "不等式的基本性质", content: "① 两边加（或减）同一个数，不等号的方向不变；② 两边乘（或除以）同一个正数，不等号的方向不变；③ 两边乘（或除以）同一个负数，不等号的方向改变。" }],
  idea: "先看每一项对 $a$ 和 $b$ 做了什么运算，再判断不等号该不该变方向。只有乘或除以负数时才变。",
  steps: [{ title: "判断 D 项", work: ["$\\because a>b$", "$\\therefore a+1>b+1$（不等式两边加同一个数 $1$，不等号的方向不变）"], why: "D 项的左边是 $a$ 加 $1$，右边是 $b$ 加 $1$，两边做的是同样的加法。" }],
  options: [
    { key: "A", correct: false, reason: "两边都减 $2$，不等号的方向不变，应该是 $a-2>b-2$。" },
    { key: "B", correct: false, reason: "两边都除以正数 $4$，不等号的方向不变，应该是 $\\dfrac{a}{4}>\\dfrac{b}{4}$。" },
    { key: "C", correct: false, reason: "两边都乘负数 $-2$，不等号的方向要改变，应该是 $-2a<-2b$。" },
    { key: "D", correct: true, reason: "两边都加 $1$，不等号的方向不变。" }],
  check: "取 $a=2$，$b=1$（满足 $a>b$）代入：A 是 $0<-1$，B 是 $\\dfrac{1}{2}<\\dfrac{1}{4}$，C 是 $-4>-2$，都不成立；D 是 $3>2$，成立。",
  pitfalls: ["乘负数时忘记改变不等号的方向，会错选 C。"],
  summary: "判断不等式的变形，先看两边做了什么运算；只有乘或除以负数时，不等号才改变方向。" },

"3": { answer: "C",
  keys: [
    { q: "因式分解", m: "把一个多项式写成几个整式相乘的形式。右边最后一步的运算必须是乘法。", at: [[1, "两个整式相乘"]] },
    { q: "从左边到右边", m: "只看左边怎样变成右边，方向不能看反。", at: [["B", "左边是乘积，右边是多项式"]] },
    { goal: true, q: "是因式分解的是", m: "找左边是多项式、右边是乘积，而且两边相等的那一项。" }],
  knowledge: [
    { name: "因式分解", content: "把一个多项式化成几个整式的积的形式，叫做因式分解。因式分解和整式乘法的方向正好相反。" },
    { name: "平方差公式", content: "$a^2-b^2=(a+b)(a-b)$。两个平方相减时使用。" }],
  idea: "先看右边是不是乘积。是乘积的，再检查左边是不是多项式、左右两边是否相等。",
  steps: [{ title: "判断 C 项", work: ["$m^2-4n^2=m^2-(2n)^2$（$4n^2$ 写成 $2n$ 的平方）", "$m^2-(2n)^2=(m+2n)(m-2n)$（平方差公式）", "左边是多项式，右边是两个整式相乘，$\\therefore$ C 项是因式分解"], why: "C 项的右边是两个括号相乘，符合因式分解的样子，再用平方差公式确认左右相等。" }],
  options: [
    { key: "A", correct: false, reason: "右边 $m(m-3)-4$ 的最后一步是减 $4$，整个式子不是乘积。" },
    { key: "B", correct: false, reason: "左边是乘积，右边是多项式，这是整式乘法，方向反了。" },
    { key: "C", correct: true, reason: "多项式变成了两个整式的乘积，左右两边也相等。" },
    { key: "D", correct: false, reason: "右边 $(m-2)^2-5$ 的最后一步是减 $5$，整个式子不是乘积。" }],
  pitfalls: ["看到右边有括号就认为是因式分解，会错选 A 或 D。括号外面还有加减的，不是乘积。"],
  summary: "判断因式分解看两点：左边是多项式，右边整个式子是乘积。" },

"4": { answer: "B",
  keys: [
    { q: "点 M(-2, 1)", m: "横坐标是 $-2$，纵坐标是 $1$，从这两个数开始算。", at: [[1, "$-2-3=-5$"], [1, "$1+2=3$"]] },
    { q: "向左平移 3 个单位长度", m: "左右平移只改横坐标，向左是减。", at: [[1, "$-2-3=-5$"]] },
    { q: "向上平移 2 个单位长度", m: "上下平移只改纵坐标，向上是加。", at: [[1, "$1+2=3$"]] },
    { goal: true, q: "N 的坐标", m: "分别求出点 $N$ 的横坐标和纵坐标。" }],
  knowledge: [{ name: "点的平移规律", content: "向右平移，横坐标加；向左平移，横坐标减；向上平移，纵坐标加；向下平移，纵坐标减。平移几个单位长度就加或减几。" }],
  idea: "左右平移和上下平移分开算：先算横坐标，再算纵坐标。",
  steps: [{ title: "分别算横坐标和纵坐标", work: ["点 $N$ 的横坐标：$-2-3=-5$（向左平移 3 个单位长度，横坐标减 $3$）", "点 $N$ 的纵坐标：$1+2=3$（向上平移 2 个单位长度，纵坐标加 $2$）", "$\\therefore N(-5,3)$"], why: "“左”管横坐标，“上”管纵坐标，两个方向互不影响。" }],
  options: [
    { key: "A", correct: false, reason: "把两个数用反了：横坐标减了 $2$，纵坐标加了 $3$。" },
    { key: "B", correct: true, reason: "横坐标减 $3$，纵坐标加 $2$，和平移的方向、距离都一致。" },
    { key: "C", correct: false, reason: "两个方向都弄反了：横坐标加了 $3$，纵坐标减了 $2$。" },
    { key: "D", correct: false, reason: "横坐标对了，但向上平移时纵坐标应该加 $2$，这里减了 $2$。" }],
  pitfalls: ["横坐标是负数时，向左平移容易算成 $-2+3=1$。向左是继续减，数会变得更小。"],
  summary: "平移求坐标：左减右加改横坐标，上加下减改纵坐标。" },

"5": { answer: "D",
  keys: [
    { q: "▱ABCD", m: "平行四边形的对边平行，能得到相等的内错角；对边相等，能求出 $CD$。", at: [[1, "$\\therefore AD\\parallel BC$，$CD=AB=3$（平行四边形的对边平行且相等）"]] },
    { q: "AB = 3，AD = 5", m: "$AB$ 用来求 $AE$ 和 $DF$，$AD$ 是 $AE$ 和 $DF$ 所在的整条线段。", at: [[2, "$\\therefore AE=AB=3$"], [4, "$EF=AE+DF-AD=3+3-5=1$"]] },
    { q: "∠ABC 和 ∠BCD 的角平分线", m: "角平分线把角分成相等的两半，和平行线合在一起会出现等腰三角形。", at: [[2, "$\\therefore\\angle ABE=\\angle CBE$（角平分线的定义）"], [3, "$\\therefore\\angle DCF=\\angle BCF$（角平分线的定义）"]] },
    { goal: true, q: "EF 的值", m: "求出 $AE$ 和 $DF$，看它们在 $AD$ 上重叠了哪一段。" }],
  knowledge: [
    { name: "平行四边形的性质", content: "平行四边形的对边平行且相等。" },
    { name: "等角对等边", content: "一个三角形里有两个角相等，这两个角所对的边也相等。用来由角相等得到边相等。" }],
  idea: "先由角平分线和平行线求出 $AE$，再用同样的办法求出 $DF$。最后在线段 $AD$ 上用加减求 $EF$。",
  steps: [
    { title: "写出平行四边形的边", work: ["$\\because$ 四边形 $ABCD$ 是平行四边形，$AB=3$", "$\\therefore AD\\parallel BC$，$CD=AB=3$（平行四边形的对边平行且相等）"], why: "要用平行线找相等的角，还要用 $CD$ 的长求 $DF$。" },
    { title: "求 $AE$", work: ["$\\because BE$ 平分 $\\angle ABC$", "$\\therefore\\angle ABE=\\angle CBE$（角平分线的定义）", "$\\because AD\\parallel BC$", "$\\therefore\\angle AEB=\\angle CBE$（两直线平行，内错角相等）", "$\\therefore\\angle ABE=\\angle AEB$（都等于 $\\angle CBE$）", "$\\therefore AE=AB=3$（等角对等边，在 $\\triangle ABE$ 中）"], why: "题目里同时有角平分线和平行线，把两组相等的角连起来，就得到 $\\triangle ABE$ 的两个角相等。" },
    { title: "求 $DF$", work: ["$\\because CF$ 平分 $\\angle BCD$", "$\\therefore\\angle DCF=\\angle BCF$（角平分线的定义）", "$\\because AD\\parallel BC$", "$\\therefore\\angle DFC=\\angle BCF$（两直线平行，内错角相等）", "$\\therefore\\angle DCF=\\angle DFC$（都等于 $\\angle BCF$）", "$\\therefore DF=CD=3$（等角对等边，在 $\\triangle DCF$ 中）"], why: "$CF$ 也是角平分线，用在 $\\triangle DCF$ 里，方法和上一步一样。" },
    { title: "在线段 $AD$ 上求 $EF$", work: ["$AE$ 和 $DF$ 都在 $AD$ 上，重叠的一段是 $EF$", "$AE+DF$ 比 $AD$ 多算了一次 $EF$", "$EF=AE+DF-AD=3+3-5=1$"], why: "$AE$ 与 $DF$ 的和是 $6$，比 $AD=5$ 大，说明这两段有重叠。" }],
  crux: 2, end: [4, "$EF=AE+DF-AD=3+3-5=1$"],
  options: [
    { key: "A", correct: false, reason: "$3$ 是 $AE$（也是 $DF$）的长，不是 $EF$ 的长。" },
    { key: "B", correct: false, reason: "$2$ 是 $AF$ 的长：$AF=AD-DF=5-3=2$，不是 $EF$ 的长。" },
    { key: "C", correct: false, reason: "$2.5$ 是 $AD$ 的一半，题目没有说 $EF$ 是 $AD$ 的一半。" },
    { key: "D", correct: true, reason: "$AE$ 与 $DF$ 重叠的部分就是 $EF$，长为 $1$。" }],
  check: "在 $AD$ 上从左往右数：$AF=5-3=2$，$DE=5-3=2$，$AF+EF+DE=2+1+2=5$，正好等于 $AD$。",
  pitfalls: ["把 $AE$ 和 $DF$ 当成不重叠的两段，用 $5-3-3$ 算，会得到负数。先在图上看清 $F$ 在 $E$ 的左边。"],
  summary: "平行线加角平分线，会出现等腰三角形；先求出相等的边，再在同一条线段上加减。" },

"6": { answer: "B",
  keys: [
    { q: "x² - 2x + m = 0", m: "先认出 $a=1$，$b=-2$，$c=m$，再代入判别式。", at: [[1, "$\\Delta=b^2-4ac=(-2)^2-4\\times1\\times m=4-4m$"]] },
    { q: "有实数根", m: "包括两个不相等的根和两个相等的根，所以判别式大于或等于 $0$。", at: [[2, "$4-4m\\ge0$（方程有实数根，判别式 $\\Delta\\ge0$）"]] },
    { q: "不可能", m: "要找使方程没有实数根的 $m$。", at: [[2, "不满足 $m\\le1$ 的只有 $2$"]] },
    { goal: true, q: "m 的值不可能是", m: "求出 $m$ 的范围，找不在范围里的那个数。" }],
  knowledge: [{ name: "一元二次方程根的判别式", content: "方程 $ax^2+bx+c=0$（$a\\ne0$）的判别式是 $\\Delta=b^2-4ac$。$\\Delta>0$ 时有两个不相等的实数根，$\\Delta=0$ 时有两个相等的实数根，$\\Delta<0$ 时没有实数根。题目说“有实数根”，就用 $\\Delta\\ge0$。" }],
  idea: "先算判别式，再由“有实数根”列不等式，求出 $m$ 的范围。",
  steps: [
    { title: "算判别式", work: ["$a=1$，$b=-2$，$c=m$", "$\\Delta=b^2-4ac=(-2)^2-4\\times1\\times m=4-4m$"], why: "题目问有没有实数根，不用解方程，算判别式就能知道。" },
    { title: "求 $m$ 的范围", work: ["$4-4m\\ge0$（方程有实数根，判别式 $\\Delta\\ge0$）", "$-4m\\ge-4$（移项）", "$m\\le1$（两边除以负数 $-4$，不等号的方向改变）", "四个选项 $1$，$2$，$-1$，$-2$ 中，不满足 $m\\le1$ 的只有 $2$"], why: "有了 $m$ 的范围，把四个数和 $1$ 比较大小就行。" }],
  crux: 2, end: [2, "不满足 $m\\le1$ 的只有 $2$"],
  options: [
    { key: "A", correct: true, reason: "$m=1$ 时，$\\Delta=4-4\\times1=0$，方程有两个相等的实数根。" },
    { key: "B", correct: false, reason: "$m=2$ 时，$\\Delta=4-4\\times2=-4$，小于 $0$，方程没有实数根。" },
    { key: "C", correct: true, reason: "$m=-1$ 时，$\\Delta=4-4\\times(-1)=8$，大于 $0$，方程有实数根。" },
    { key: "D", correct: true, reason: "$m=-2$ 时，$\\Delta=4-4\\times(-2)=12$，大于 $0$，方程有实数根。" }],
  pitfalls: ["把“有实数根”写成 $\\Delta>0$，漏掉等号，会以为 $m=1$ 也不可以。", "两边除以 $-4$ 时忘记改变不等号的方向，会得到 $m\\ge1$，判断就全反了。"],
  summary: "看到“有实数根”，就列 $\\Delta\\ge0$，求出字母的范围再选。" },

"7": { answer: "A",
  keys: [
    { q: "分式 (x - 1) / (x + 2)", m: "分子是 $x-1$，分母是 $x+2$，分母不能等于 $0$。", at: [[1, "$x+2=1+2=3\\ne0$"]] },
    { q: "值为 0", m: "分式的值为 $0$，要求分子等于 $0$，同时分母不等于 $0$。", at: [[1, "$x-1=0$"]] },
    { goal: true, q: "则 x 的值为", m: "由分子等于 $0$ 求 $x$，再检查分母。" }],
  knowledge: [{ name: "分式的值为 0 的条件", content: "分子等于 $0$，并且分母不等于 $0$，两个条件缺一不可。" }],
  idea: "先让分子等于 $0$，求出 $x$，再把 $x$ 代入分母，看分母是不是 $0$。",
  steps: [{ title: "让分子等于 0，再检查分母", work: ["$x-1=0$", "$x=1$（移项）", "把 $x=1$ 代入分母：$x+2=1+2=3\\ne0$", "$\\therefore x=1$"], why: "$0$ 除以一个不是 $0$ 的数才等于 $0$，所以先看分子，再检查分母。" }],
  options: [
    { key: "A", correct: true, reason: "$x=1$ 时，分子是 $0$，分母是 $3$，分式的值是 $0$。" },
    { key: "B", correct: false, reason: "$x=2$ 时，分子是 $1$，分母是 $4$，分式的值是 $\\dfrac{1}{4}$。" },
    { key: "C", correct: false, reason: "$x=-1$ 时，分子是 $-2$，分母是 $1$，分式的值是 $-2$。解 $x-1=0$ 时弄错符号，会算出 $x=-1$。" },
    { key: "D", correct: false, reason: "$x=-2$ 时，分母是 $0$，分式没有意义。把“分子等于 $0$”记成“分母等于 $0$”，会算出 $x=-2$。" }],
  pitfalls: ["让分母等于 $0$ 去求 $x$，会错选 D。分母等于 $0$ 时分式没有意义，不是值为 $0$。"],
  summary: "分式的值为 $0$：分子等于 $0$，再检查分母不等于 $0$。" },

"8": { answer: "D",
  keys: [
    { q: "菱形 ABCD", m: "菱形的四条边都相等，所以 $AD=CD=AB$。", at: [[1, "$\\therefore AD=CD=AB=6$（菱形的四条边都相等）"]] },
    { q: "点 E，点 F 分别是 AD，CD 的中点", m: "连接两边中点的线段是三角形的中位线，$EF$ 等于 $AC$ 的一半。", at: [[2, "$\\because$ 点 $E$，$F$ 分别是 $AD$，$CD$ 的中点"]] },
    { q: "AB = 6", m: "菱形的边长是 $6$。", at: [[1, "$\\therefore AD=CD=AB=6$（菱形的四条边都相等）"]] },
    { q: "∠D = 60°", m: "两边相等，再加一个 $60^\\circ$ 的角，就是等边三角形。", at: [[1, "$\\because AD=CD$，$\\angle D=60^\\circ$"]] },
    { goal: true, q: "EF 的长", m: "先求 $AC$，再取一半。" }],
  knowledge: [
    { name: "三角形的中位线定理", content: "连接三角形两边中点的线段叫中位线。中位线平行于第三边，并且等于第三边的一半。题目给出三角形两条边的中点时使用。" },
    { name: "等边三角形的判定", content: "有一个角是 $60^\\circ$ 的等腰三角形是等边三角形。" }],
  idea: "$E$，$F$ 是 $\\triangle ACD$ 两条边的中点，所以先求第三边 $AC$，再取 $AC$ 的一半。",
  steps: [
    { title: "求 $AC$", work: ["$\\because$ 四边形 $ABCD$ 是菱形，$AB=6$", "$\\therefore AD=CD=AB=6$（菱形的四条边都相等）", "$\\because AD=CD$，$\\angle D=60^\\circ$", "$\\therefore\\triangle ACD$ 是等边三角形（有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）", "$\\therefore AC=AD=6$（等边三角形的三条边相等）"], why: "$AC$ 是 $\\triangle ACD$ 的第三边，$EF$ 的长要靠 $AC$ 来求。" },
    { title: "求 $EF$", work: ["$\\because$ 点 $E$，$F$ 分别是 $AD$，$CD$ 的中点", "$\\therefore EF$ 是 $\\triangle ACD$ 的中位线（中位线的定义）", "$\\therefore EF=\\dfrac{1}{2}AC=\\dfrac{1}{2}\\times6=3$（三角形的中位线定理）"], why: "题目给了两个中点，点 $E$ 和点 $F$ 正好在 $\\triangle ACD$ 的两条边上。" }],
  crux: 2, end: [2, "$\\therefore EF=\\dfrac{1}{2}AC=\\dfrac{1}{2}\\times6=3$（三角形的中位线定理）"],
  options: [
    { key: "A", correct: false, reason: "菱形的边长和 $\\angle D$ 都已知，$AC$ 的长就确定了，$EF$ 的长也就确定了。" },
    { key: "B", correct: false, reason: "$3.5$ 的两倍是 $7$，但 $AC$ 的长是 $6$，不是 $7$。" },
    { key: "C", correct: false, reason: "$6$ 是 $AC$ 的长，忘了中位线只有第三边的一半。" },
    { key: "D", correct: true, reason: "$EF$ 是 $\\triangle ACD$ 的中位线，等于 $AC$ 的一半。" }],
  pitfalls: ["求出 $AC=6$ 就停下来，会错选 C。$EF$ 还要取 $AC$ 的一半。"],
  summary: "看到两个中点，先找它们所在的三角形，第三边的一半就是两个中点之间的距离。" },

"9": { answer: "C",
  keys: [
    { q: "说法正确的是", m: "一项里的条件必须足够推出结论，能举出反例的就是错的。", at: [["A", "等腰梯形"], ["B", "不互相平分"]] },
    { q: "对角线相等且互相平分的四边形是矩形", src: "选项 C", m: "“互相平分”先得到平行四边形，“相等”再得到矩形。", at: [[1, "对角线互相平分的四边形是平行四边形"], [1, "对角线相等的平行四边形是矩形"]] }],
  knowledge: [{ name: "用对角线判定特殊的平行四边形", content: "对角线互相平分的四边形是平行四边形。在平行四边形的基础上：对角线相等，是矩形；对角线互相垂直，是菱形；对角线既相等又互相垂直，是正方形。" }],
  idea: "先看每一项有没有“互相平分”。没有“互相平分”，连平行四边形都不能保证，更不能说是矩形、菱形、正方形。",
  steps: [{ title: "判断 C 项", work: ["由“对角线互相平分”，得到这个四边形是平行四边形（对角线互相平分的四边形是平行四边形）", "再由“对角线相等”，得到这个平行四边形是矩形（对角线相等的平行四边形是矩形）", "$\\therefore$ C 项正确"], why: "C 项有两个条件，分两步用：先判定平行四边形，再判定矩形。" }],
  options: [
    { key: "A", correct: false, reason: "等腰梯形的两条对角线也相等，但等腰梯形不是矩形。这一项少了“互相平分”。" },
    { key: "B", correct: false, reason: "两条对角线互相垂直但不互相平分时，四边形不是菱形。这一项少了“互相平分”。" },
    { key: "C", correct: true, reason: "“互相平分”保证是平行四边形，“相等”保证是矩形，条件足够。" },
    { key: "D", correct: false, reason: "两条对角线互相垂直且相等，但不互相平分时，四边形不是正方形。这一项少了“互相平分”。" }],
  pitfalls: ["把“对角线相等的平行四边形是矩形”记成“对角线相等的四边形是矩形”，会错选 A。“平行四边形”这个前提不能丢。"],
  summary: "用对角线判定时，先找“互相平分”，再看“相等”或“垂直”。" },

"10": { answer: "A",
  keys: [
    { q: "它们的边长依次是 2，4，6，…，2n", m: "第几个三角形，边长就是几的 2 倍。", at: [[2, "第 675 个三角形的边长是 $2\\times675=1350$"]] },
    { q: "顶点 A₃，A₆，A₉，…，A_{3n} 均在 y 轴上", m: "每个三角形的第三个顶点在 $y$ 轴上，下面的边被 $y$ 轴垂直平分。", at: [[2, "顶点 $A_{2025}$ 和中心 $O$ 都在 $y$ 轴上"], [2, "点 $M$ 是 $A_{2023}A_{2024}$ 的中点（等边三角形的三线合一）"]] },
    { q: "点 O 是所有等边三角形的中心", m: "点 $O$ 在角平分线上，把 $60^\\circ$ 的角分成两个 $30^\\circ$。", at: [[3, "$\\therefore\\angle OA_{2024}M=\\dfrac{1}{2}\\times60^\\circ=30^\\circ$"]] },
    { goal: true, q: "点 A_{2024} 的坐标", m: "先确定点 $A_{2024}$ 是第几个三角形的第几个顶点，再求横、纵坐标。" }],
  knowledge: [
    { name: "找循环规律", content: "每 3 个顶点组成一个三角形，用序号除以 3：商是已经用完的三角形个数，余数是下一个三角形里的第几个顶点。" },
    { name: "含 30° 角的直角三角形", content: "$30^\\circ$ 角所对的直角边等于斜边的一半。" }],
  idea: "先用 $2024\\div3$ 找出 $A_{2024}$ 在哪个三角形的哪个位置。再在这个三角形里求 $A_{2024}$ 到 $y$ 轴和 $x$ 轴的距离，最后定正负号。",
  steps: [
    { title: "找出 $A_{2024}$ 的位置", work: ["$2024\\div3=674$ 余 $2$（每个三角形用 3 个顶点）", "前 674 个三角形用完了 $674\\times3=2022$ 个顶点", "$\\therefore A_{2024}$ 是第 675 个三角形的第 2 个顶点", "每个三角形的第 2 个顶点 $A_2$，$A_5$，$A_8$ 都在右下方，$\\therefore A_{2024}$ 也在右下方，在第四象限"], why: "图中的顶点按“左下、右下、上”的顺序编号，每 3 个重复一次，所以用 $2024$ 除以 $3$。" },
    { title: "求横坐标", work: ["第 675 个三角形的边长是 $2\\times675=1350$", "设边 $A_{2023}A_{2024}$ 与 $y$ 轴交于点 $M$", "$\\because$ 顶点 $A_{2025}$ 和中心 $O$ 都在 $y$ 轴上，$\\therefore$ $y$ 轴平分 $\\angle A_{2023}A_{2025}A_{2024}$（中心是角平分线的交点）", "$\\therefore$ $y$ 轴 $\\perp A_{2023}A_{2024}$，点 $M$ 是 $A_{2023}A_{2024}$ 的中点（等边三角形的三线合一）", "$\\therefore MA_{2024}=\\dfrac{1}{2}\\times1350=675$", "$\\therefore$ 点 $A_{2024}$ 的横坐标是 $675$（点 $A_{2024}$ 在 $y$ 轴右边）"], why: "横坐标看点到 $y$ 轴的距离，这个距离就是下面那条边的一半。" },
    { title: "求纵坐标", work: ["连接 $OA_{2024}$（图中蓝色虚线），设 $OM=h$（图中红色虚线）", "$\\because$ 点 $O$ 是等边三角形的中心，$\\therefore OA_{2024}$ 平分内角 $\\angle A_{2023}A_{2024}A_{2025}$，这个内角是 $60^\\circ$", "$\\therefore\\angle OA_{2024}M=\\dfrac{1}{2}\\times60^\\circ=30^\\circ$", "$\\therefore OA_{2024}=2OM=2h$（$30^\\circ$ 角所对的直角边等于斜边的一半）", "$h^2+675^2=(2h)^2$（在 $\\mathrm{Rt}\\triangle OMA_{2024}$ 中用勾股定理）", "$3h^2=675^2$（移项，合并同类项）", "$h^2=\\dfrac{675^2}{3}$（两边都除以 $3$）", "$h=\\dfrac{675}{\\sqrt{3}}$（两边开平方，$h>0$）", "$h=\\dfrac{675\\sqrt{3}}{3}$（分子、分母都乘 $\\sqrt{3}$）", "$\\therefore$ 点 $A_{2024}$ 的纵坐标是 $-\\dfrac{675\\sqrt{3}}{3}$（点 $A_{2024}$ 在 $x$ 轴下方）", "$\\therefore A_{2024}\\left(675,-\\dfrac{675\\sqrt{3}}{3}\\right)$"], why: "纵坐标看点到 $x$ 轴的距离，也就是 $OM$ 的长。中心在角平分线上，连接 $OA_{2024}$ 就有 $30^\\circ$ 的角可以用。" }],
  crux: 1, end: [3, "$\\therefore A_{2024}\\left(675,-\\dfrac{675\\sqrt{3}}{3}\\right)$"],
  options: [
    { key: "A", correct: true, reason: "第 675 个三角形右下方的顶点，横坐标为正，纵坐标为负。" },
    { key: "B", correct: false, reason: "横坐标是 $0$ 的点在 $y$ 轴上，只有每个三角形的第 3 个顶点才在 $y$ 轴上，$A_{2024}$ 是第 2 个顶点。" },
    { key: "C", correct: false, reason: "把 $2024\\div3$ 的商 $674$ 当成了第几个三角形。余数是 $2$，说明已经到了第 675 个三角形。" },
    { key: "D", correct: false, reason: "既把第 675 个三角形当成了第 674 个，又把点放到了 $y$ 轴上。" }],
  check: "用第 1 个三角形试一试：边长是 $2$，按同样的办法得 $A_2\\left(1,-\\dfrac{\\sqrt{3}}{3}\\right)$，在右下方，和题图里 $A_2$ 的位置一致。",
  pitfalls: ["除完以后直接用商 $674$，会错选 C。有余数时，要到下一个三角形，也就是第 675 个。"],
  summary: "图形规律题先用序号除以每组的个数，由商和余数定位置；再在那一个图形里计算。",
  figures: [{ svg: `<svg viewBox="0 0 380 310" xmlns="http://www.w3.org/2000/svg"><line x1="17.5" y1="200.0" x2="355.0" y2="200.0" stroke="#1f2937" stroke-width="1.2"/><polygon points="355.0,200.0 347.0,203.2 347.0,196.8" fill="#1f2937"/><line x1="180.0" y1="302.5" x2="180.0" y2="22.5" stroke="#1f2937" stroke-width="1.2"/><polygon points="180.0,22.5 183.2,30.5 176.8,30.5" fill="#1f2937"/><polygon points="55.0,272.2 305.0,272.2 180.0,55.7" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><line x1="180.0" y1="200.0" x2="180.0" y2="272.2" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="180.0" y1="200.0" x2="305.0" y2="272.2" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><path d="M189.0 272.2 L189.0 263.2 L180.0 263.2" fill="none" stroke="#1f2937" stroke-width="1.3"/><path d="M275.0 272.2 A30 30 0 0 1 279.0 257.2" fill="none" stroke="#2563eb" stroke-width="1.6"/><text x="41.0" y="292.2" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A<tspan font-size="11" dy="4">2023</tspan></text><text x="321.0" y="292.2" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A<tspan font-size="11" dy="4">2024</tspan></text><text x="208.0" y="59.7" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A<tspan font-size="11" dy="4">2025</tspan></text><text x="169.0" y="194.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">O</text><text x="168.0" y="289.2" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">M</text><text x="242.5" y="289.2" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" fill="#1f2937">675</text><text x="259.0" y="264.2" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" fill="#2563eb">30°</text><text x="170.0" y="242.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48">h</text><text x="355.0" y="217.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">x</text><text x="193.0" y="30.5" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">y</text></svg>`, caption: "第 675 个等边三角形，三个顶点是 $A_{2023}$，$A_{2024}$，$A_{2025}$", legend: [{ color: "#e11d48", style: "dash", label: "$OM$，点 $A_{2024}$ 到 $x$ 轴的距离等于 $OM$ 的长" }, { color: "#2563eb", style: "dash", label: "$OA_{2024}$，平分内角 $\\angle A_{2023}A_{2024}A_{2025}$" }] }] },

"11": { answer: "$2m(m-3)$",
  keys: [
    { q: "2m² - 6m", m: "两项都含有 $2$ 和 $m$，公因式是 $2m$。", at: [[1, "$2m^2-6m=2m\\cdot m-2m\\cdot3$"]] },
    { goal: true, q: "分解因式", m: "把多项式写成乘积的形式。" }],
  knowledge: [{ name: "提公因式法", content: "$ma+mb=m(a+b)$。公因式的系数取各项系数的最大公因数，字母取各项都有的字母，指数取最低的。" }],
  idea: "先找两项的公因式，再把公因式提到括号外面。",
  steps: [{ title: "提出公因式 $2m$", work: ["$2m^2-6m=2m\\cdot m-2m\\cdot3$（$2$ 和 $6$ 的最大公因数是 $2$，两项都有 $m$）", "$=2m(m-3)$（提公因式）"], why: "多项式有两项，每一项都有 $2m$，所以先提公因式。" }],
  check: "把结果乘开：$2m(m-3)=2m^2-6m$，和原式一样。",
  pitfalls: ["只提出 $2$ 或只提出 $m$，写成 $2(m^2-3m)$ 或 $m(2m-6)$，括号里还有公因式，没有分解完。"],
  summary: "分解因式先提公因式，提完再看括号里还能不能继续分解。" },

"12": { answer: "$1$",
  keys: [
    { q: "4a/(a + 1) - (3a - 1)/(a + 1)", m: "两个分式的分母都是 $a+1$，分母不变，分子相减。", at: [[1, "$=\\dfrac{4a-(3a-1)}{a+1}$（同分母分式相减，分母不变，分子相减）"]] },
    { goal: true, q: "的结果是", m: "分子合并以后，要约分到最简。" }],
  knowledge: [{ name: "同分母分式的加减", content: "$\\dfrac{a}{c}-\\dfrac{b}{c}=\\dfrac{a-b}{c}$。分母不变，分子相加减。减号后面的分子是多项式时，要先加括号。" }],
  idea: "分母相同，直接把分子相减，再约分。",
  steps: [{ title: "分子相减，再约分", work: ["$\\dfrac{4a}{a+1}-\\dfrac{3a-1}{a+1}$", "$=\\dfrac{4a-(3a-1)}{a+1}$（同分母分式相减，分母不变，分子相减）", "$=\\dfrac{4a-3a+1}{a+1}$（去括号，括号前是减号，$-1$ 变成 $+1$）", "$=\\dfrac{a+1}{a+1}$（合并同类项）", "$=1$（分子和分母相同，约分）"], why: "减去的分子 $3a-1$ 有两项，所以先给它加括号，再去括号。" }],
  check: "取 $a=1$ 代入原式：$\\dfrac{4}{2}-\\dfrac{2}{2}=2-1=1$，和结果一样。",
  pitfalls: ["不加括号，写成 $4a-3a-1$，分子变成 $a-1$，结果就错成 $\\dfrac{a-1}{a+1}$。"],
  summary: "同分母分式相减，减号后面的分子是多项式就先加括号，最后要约分。" },

"13": { answer: "$48$",
  keys: [
    { q: "正六边形 ABCDEF", m: "能求出正六边形的一个内角 $\\angle CDE$。", at: [[1, "$\\angle CDE=\\dfrac{(6-2)\\times180^\\circ}{6}=120^\\circ$"]] },
    { q: "正五边形 EGHPQ", m: "能求出正五边形的一个内角 $\\angle EGH$。", at: [[2, "$\\angle EGH=\\dfrac{(5-2)\\times180^\\circ}{5}=108^\\circ$"]] },
    { q: "边 CD，GH 在同一直线上", m: "点 $C$，$D$，$G$，$H$ 在一条直线上，所以 $\\angle CDE$ 和 $\\angle EDG$ 合成平角，$\\angle EGH$ 和 $\\angle EGD$ 也合成平角。", at: [[1, "$\\because$ 点 $C$，$D$，$G$ 在同一直线上"], [2, "$\\because$ 点 $D$，$G$，$H$ 在同一直线上"]] },
    { goal: true, q: "∠DEG 的度数", m: "先求 $\\triangle DEG$ 的另外两个角。" }],
  knowledge: [
    { name: "正多边形的内角", content: "正 $n$ 边形的每个内角等于 $\\dfrac{(n-2)\\times180^\\circ}{n}$。" },
    { name: "三角形内角和", content: "三角形三个内角的和是 $180^\\circ$。" }],
  idea: "$\\angle DEG$ 在 $\\triangle DEG$ 里。先由正六边形求 $\\angle EDG$，再由正五边形求 $\\angle EGD$，最后用内角和。",
  steps: [
    { title: "求 $\\angle EDG$", work: ["$\\angle CDE=\\dfrac{(6-2)\\times180^\\circ}{6}=120^\\circ$（正六边形的内角）", "$\\because$ 点 $C$，$D$，$G$ 在同一直线上", "$\\therefore\\angle EDG=180^\\circ-120^\\circ=60^\\circ$（平角的定义）"], why: "$\\angle EDG$ 和正六边形的内角 $\\angle CDE$ 合成一个平角。" },
    { title: "求 $\\angle EGD$", work: ["$\\angle EGH=\\dfrac{(5-2)\\times180^\\circ}{5}=108^\\circ$（正五边形的内角）", "$\\because$ 点 $D$，$G$，$H$ 在同一直线上", "$\\therefore\\angle EGD=180^\\circ-108^\\circ=72^\\circ$（平角的定义）"], why: "$\\angle EGD$ 和正五边形的内角 $\\angle EGH$ 合成一个平角。" },
    { title: "求 $\\angle DEG$", work: ["$\\angle DEG=180^\\circ-\\angle EDG-\\angle EGD$（三角形内角和是 $180^\\circ$）", "$=180^\\circ-60^\\circ-72^\\circ=48^\\circ$"], why: "$\\triangle DEG$ 的三个角里已经知道两个。" }],
  crux: 1, end: [3, "$=180^\\circ-60^\\circ-72^\\circ=48^\\circ$"],
  pitfalls: ["把内角 $120^\\circ$ 和 $108^\\circ$ 直接放进 $\\triangle DEG$ 里算，和会超过 $180^\\circ$。$\\triangle DEG$ 里的 $\\angle EDG$ 和 $\\angle EGD$，要用 $180^\\circ$ 分别减去 $120^\\circ$ 和 $108^\\circ$ 得到。"],
  summary: "正多边形拼在一条直线上，先求每个内角，再用平角求补角，最后用三角形内角和。" },

"14": { answer: "$160(1-x)^2=40$",
  keys: [
    { q: "经过两次降价", m: "要乘两次 $(1-x)$，所以有平方。", at: [[1, "第二次降价后的价格：$160(1-x)(1-x)=160(1-x)^2$ 元"]] },
    { q: "由原来的 160 元降至 40 元", m: "$160$ 是降价前的价格，$40$ 是两次降价后的价格。", at: [[1, "第一次降价后的价格：$160(1-x)$ 元"], [1, "$\\therefore160(1-x)^2=40$"]] },
    { q: "平均每次降价的百分率相同均为 x", m: "每次降价后，价格是降价前的 $(1-x)$ 倍。", at: [[1, "第一次降价后的价格：$160(1-x)$ 元"]] },
    { goal: true, q: "可列出方程", m: "只列方程，不用解。" }],
  knowledge: [{ name: "平均变化率问题", content: "原来的量是 $a$，每次降低的百分率是 $x$，降低两次后的量是 $a(1-x)^2$；如果是每次增长，就是 $a(1+x)^2$。" }],
  idea: "先写第一次降价后的价格，再写第二次降价后的价格，最后让第二次降价后的价格等于 $40$。",
  steps: [{ title: "一次一次地写价格", work: ["第一次降价后的价格：$160(1-x)$ 元", "第二次降价后的价格：$160(1-x)(1-x)=160(1-x)^2$ 元", "两次降价后每盒是 $40$ 元", "$\\therefore160(1-x)^2=40$"], why: "第二次降价是在第一次降价后的价格上降的，所以要在 $160(1-x)$ 上再乘一次 $(1-x)$。" }],
  check: "这个方程有一个解是 $x=0.5$，也就是每次降 $50\\%$：$160$ 元降到 $80$ 元，再降到 $40$ 元，符合题意。",
  pitfalls: ["写成 $160(1-2x)=40$，是把两次都按原价 $160$ 元降的，第二次降价的基础弄错了。", "写成 $160(1+x)^2=40$，那是涨价，不是降价。"],
  summary: "两次变化率相同，就用原来的量乘 $(1-x)^2$（降低）或 $(1+x)^2$（增长），等于最后的量。" },

"15": { answer: "$3\\sqrt{5}$",
  keys: [
    { q: "矩形 ABCD", m: "矩形的角是直角，对边相等，最后能用勾股定理。", at: [[3, "$\\because$ 四边形 $ABCD$ 是矩形，$\\therefore\\angle B=90^\\circ$，$BC=AD=3$"]] },
    { q: "AE = AB", m: "点 $E$ 怎么动，$AE$ 都等于 $AB=8$；这也是全等要用的一组边。", at: [[1, "$AE=AB=8$"], [1, "$\\because AE=AB$，$\\angle EAG=\\angle BAF$，$AG=AF$"]] },
    { q: "AF = (1/4)AE", m: "$AF$ 的长固定，等于 $2$。", at: [[1, "$AF=\\dfrac{1}{4}AE=\\dfrac{1}{4}\\times8=2$"]] },
    { q: "AD = 3，AB = 8", m: "用来求 $BG$ 和 $BC$ 的长。", at: [[3, "$BG=AB-AG=8-2=6$"], [3, "$\\because$ 四边形 $ABCD$ 是矩形，$\\therefore\\angle B=90^\\circ$，$BC=AD=3$"]] },
    { goal: true, q: "BF + CE 的最小值", m: "把 $BF$ 换成和 $CE$ 首尾相接的线段，再用“两点之间线段最短”。" }],
  knowledge: [
    { name: "两点之间，线段最短", content: "连接两点的所有线中，线段最短。求两条线段和的最小值时，先让两条线段有公共端点，再把另外两个端点连成一条线段。" },
    { name: "全等三角形的判定（SAS）", content: "两边和它们的夹角分别相等的两个三角形全等。" }],
  idea: "$BF$ 和 $CE$ 没有公共端点，不能直接相加求最小。先构造全等三角形，把 $BF$ 换成 $EG$，$EG$ 和 $CE$ 有公共端点 $E$。",
  steps: [
    { title: "把 $BF$ 换成 $EG$", work: ["$AE=AB=8$", "$AF=\\dfrac{1}{4}AE=\\dfrac{1}{4}\\times8=2$", "在 $AB$ 上取点 $G$，使 $AG=AF=2$，连接 $EG$（图中蓝色虚线）", "$\\because AE=AB$，$\\angle EAG=\\angle BAF$，$AG=AF$（$\\angle EAG$ 和 $\\angle BAF$ 是同一个角）", "$\\therefore\\triangle AEG\\cong\\triangle ABF$（SAS）", "$\\therefore EG=BF$（全等三角形的对应边相等）"], why: "$AE=AB$，又有公共的 $\\angle EAB$，只差一组相等的边，所以在 $AB$ 上取一段和 $AF$ 相等的 $AG$。" },
    { title: "用“两点之间，线段最短”", work: ["$BF+CE=EG+CE$（把 $BF$ 换成 $EG$）", "连接 $CG$（图中红色虚线）", "$EG+CE\\ge CG$（两点之间，线段最短）", "点 $E$ 在线段 $CG$ 上时，$EG+CE=CG$，这时 $BF+CE$ 最小"], why: "点 $G$ 和点 $C$ 都不动，只有点 $E$ 在动，$AE$ 总等于 $8$。$AG=2$ 小于 $8$，$AC=\\sqrt{8^2+3^2}=\\sqrt{73}$ 大于 $8$，所以线段 $CG$ 上一定有一点到点 $A$ 的距离正好是 $8$。这一点在矩形内部，点 $E$ 能到达。" },
    { title: "求 $CG$", work: ["$BG=AB-AG=8-2=6$", "$\\because$ 四边形 $ABCD$ 是矩形，$\\therefore\\angle B=90^\\circ$，$BC=AD=3$", "$CG=\\sqrt{BG^2+BC^2}=\\sqrt{6^2+3^2}=\\sqrt{45}=3\\sqrt{5}$（勾股定理）", "$\\therefore BF+CE$ 的最小值是 $3\\sqrt{5}$"], why: "$CG$ 是直角三角形 $BCG$ 的斜边，两条直角边都能求出来。" }],
  crux: 1, end: [3, "$\\therefore BF+CE$ 的最小值是 $3\\sqrt{5}$"],
  pitfalls: ["把 $AG$ 取成 $AB$ 的一半或随便取一点，得不到 $EG=BF$。$AG$ 必须等于 $AF$，也就是 $2$。", "直接连接 $AC$ 或 $BC$ 去算，$BF$ 和 $CE$ 没有连成一条折线，结果没有依据。"],
  summary: "求两条不相连的线段和的最小值，先用全等把其中一条换到公共端点上，再用“两点之间，线段最短”。",
  figures: [{ svg: `<svg viewBox="0 0 400 205" xmlns="http://www.w3.org/2000/svg"><polygon points="38.0,162.0 349.8,90.0 118.0,162.0" fill="#2563eb" fill-opacity="0.14" stroke="none"/><polygon points="38.0,162.0 358.0,162.0 358.0,42.0 38.0,42.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><line x1="38.0" y1="162.0" x2="349.8" y2="90.0" stroke="#1f2937" stroke-width="1.6"/><line x1="115.9" y1="144.0" x2="358.0" y2="162.0" stroke="#1f2937" stroke-width="1.6"/><line x1="349.8" y1="90.0" x2="358.0" y2="42.0" stroke="#1f2937" stroke-width="1.6"/><line x1="349.8" y1="90.0" x2="118.0" y2="162.0" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="358.0" y1="42.0" x2="118.0" y2="162.0" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><text x="73.0" y="146.0" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#16a34a">2</text><text x="78.0" y="178.0" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#16a34a">2</text><text x="28.0" y="176.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="369.0" y="176.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="369.0" y="39.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="28.0" y="39.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="337.8" y="83.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text><text x="113.9" y="135.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">F</text><text x="118.0" y="180.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">G</text><circle cx="118.0" cy="162.0" r="2.6" fill="#2563eb" stroke="#2563eb" stroke-width="1.6"/></svg>`, caption: "在 $AB$ 上取 $AG=AF$，把 $BF$ 换成 $EG$", legend: [{ color: "#2563eb", style: "dash", label: "$EG$，与 $BF$ 相等" }, { color: "#e11d48", style: "dash", label: "$CG$，长度就是 $BF+CE$ 的最小值" }, { color: "#2563eb", style: "fill", label: "$\\triangle AEG$，与 $\\triangle ABF$ 全等" }, { color: "#16a34a", style: "mark", label: "数字 $2$ 表示 $AG=AF=2$" }] }] },

"16": { answer: "不等式组的解集是 $1\\le x<4$，整数解是 $1$，$2$，$3$",
  keys: [
    { q: "4x - 1 < 3(x + 1) ①", m: "右边有括号，先去括号。", at: [[1, "$4x-1<3x+3$（去括号）"]] },
    { q: "(2x - 2)/3 ≤ x - 1 ②", m: "左边有分母 $3$，先在两边乘 $3$。", at: [[2, "$2x-2\\le3(x-1)$（去分母，两边都乘 $3$）"]] },
    { q: "整数解", m: "解集里有很多数，只写其中的整数。", at: [[4, "整数有 $1$，$2$，$3$"]] },
    { goal: true, q: "解不等式组", m: "求两个不等式解集的公共部分。" }],
  knowledge: [
    { name: "一元一次不等式组的解集", content: "先分别求出每个不等式的解集，再求它们的公共部分。可以在数轴上看：两条线都盖住的部分就是公共部分。" },
    { name: "不等式的性质 3", content: "两边乘（或除以）同一个负数，不等号的方向改变。" }],
  idea: "先分别解不等式 ① 和 ②，再在数轴上找公共部分，最后写出里面的整数。",
  steps: [
    { title: "解不等式 ①", work: ["$4x-1<3x+3$（去括号）", "$4x-3x<3+1$（移项，移过去的项要变号）", "$x<4$（合并同类项）"], why: "右边有括号，先用 $3$ 去乘括号里的每一项。" },
    { title: "解不等式 ②", work: ["$2x-2\\le3(x-1)$（去分母，两边都乘 $3$）", "$2x-2\\le3x-3$（去括号）", "$2x-3x\\le-3+2$（移项，移过去的项要变号）", "$-x\\le-1$（合并同类项）", "$x\\ge1$（两边都除以 $-1$，不等号的方向改变）"], why: "先去掉分母，后面就和解不等式 ① 一样。" },
    { title: "求公共部分", work: ["不等式 ① 的解集是 $x<4$，不等式 ② 的解集是 $x\\ge1$", "$\\therefore$ 不等式组的解集是 $1\\le x<4$"], why: "在数轴上画出两个解集，$1$ 和 $4$ 之间的部分被两条线同时盖住。" },
    { title: "写出整数解", work: ["$1\\le x<4$ 里的整数有 $1$，$2$，$3$", "$\\therefore$ 不等式组的整数解是 $1$，$2$，$3$"], why: "$x\\ge1$ 有等号，$1$ 要写上；$x<4$ 没有等号，$4$ 不能写。" }],
  crux: 3, end: [4, "$\\therefore$ 不等式组的整数解是 $1$，$2$，$3$"],
  check: "取 $x=1$：① 是 $3<6$，② 是 $0\\le0$，都成立。取 $x=4$：① 是 $15<15$，不成立，所以 $4$ 不是解。",
  pitfalls: ["去分母时只给左边乘 $3$，右边的 $x-1$ 忘了乘，得到的范围就错了。", "把 $4$ 也写进整数解。数轴上 $4$ 是空心圈，不包括 $4$。"],
  summary: "解不等式组：分别求解集，在数轴上找公共部分，再按题目要求挑出整数。",
  figures: [{ svg: `<svg viewBox="0 0 420 130" xmlns="http://www.w3.org/2000/svg"><rect x="110" y="50" width="150" height="40" fill="#16a34a" fill-opacity="0.15"/><line x1="20.0" y1="90.0" x2="400.0" y2="90.0" stroke="#1f2937" stroke-width="1.4"/><polygon points="400.0,90.0 392.0,93.2 392.0,86.8" fill="#1f2937"/><line x1="60.0" y1="90.0" x2="60.0" y2="84.0" stroke="#1f2937" stroke-width="1.2"/><text x="60.0" y="110.0" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#1f2937">0</text><line x1="110.0" y1="90.0" x2="110.0" y2="84.0" stroke="#1f2937" stroke-width="1.2"/><text x="110.0" y="110.0" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#1f2937">1</text><line x1="160.0" y1="90.0" x2="160.0" y2="84.0" stroke="#1f2937" stroke-width="1.2"/><text x="160.0" y="110.0" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#1f2937">2</text><line x1="210.0" y1="90.0" x2="210.0" y2="84.0" stroke="#1f2937" stroke-width="1.2"/><text x="210.0" y="110.0" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#1f2937">3</text><line x1="260.0" y1="90.0" x2="260.0" y2="84.0" stroke="#1f2937" stroke-width="1.2"/><text x="260.0" y="110.0" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#1f2937">4</text><line x1="310.0" y1="90.0" x2="310.0" y2="84.0" stroke="#1f2937" stroke-width="1.2"/><text x="310.0" y="110.0" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#1f2937">5</text><line x1="360.0" y1="90.0" x2="360.0" y2="84.0" stroke="#1f2937" stroke-width="1.2"/><text x="360.0" y="110.0" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#1f2937">6</text><line x1="260.0" y1="90.0" x2="260.0" y2="65.0" stroke="#2563eb" stroke-width="1.8"/><line x1="260.0" y1="65.0" x2="25.0" y2="65.0" stroke="#2563eb" stroke-width="1.8"/><line x1="110.0" y1="90.0" x2="110.0" y2="50.0" stroke="#e11d48" stroke-width="1.8"/><line x1="110.0" y1="50.0" x2="390.0" y2="50.0" stroke="#e11d48" stroke-width="1.8"/><circle cx="260.0" cy="90.0" r="4" fill="#fff" stroke="#2563eb" stroke-width="1.6"/><circle cx="110.0" cy="90.0" r="4" fill="#e11d48" stroke="#e11d48" stroke-width="1.6"/><text x="43.0" y="58.0" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#2563eb">①</text><text x="370.0" y="43.0" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" fill="#e11d48">②</text></svg>`, caption: "实心点表示包括这个数，空心圈表示不包括这个数", legend: [{ color: "#2563eb", style: "solid", label: "不等式 ① 的解集 $x<4$" }, { color: "#e11d48", style: "solid", label: "不等式 ② 的解集 $x\\ge1$" }, { color: "#16a34a", style: "fill", label: "公共部分 $1\\le x<4$" }] }] },

"17": { answer: "化简结果是 $x+2$，当 $x=-\\dfrac{1}{2}$ 时，原式 $=\\dfrac{3}{2}$",
  keys: [
    { q: "(1 + 2/(x - 2))", m: "括号里是异分母加法，把 $1$ 写成分母是 $x-2$ 的分式。", at: [[1, "$1+\\dfrac{2}{x-2}=\\dfrac{x-2}{x-2}+\\dfrac{2}{x-2}$"]] },
    { q: "(x² - 4)/x", m: "分子是平方差，能分解成 $(x+2)(x-2)$，方便约分。", at: [[2, "$=\\dfrac{x}{x-2}\\cdot\\dfrac{(x+2)(x-2)}{x}$"]] },
    { q: "x = -1/2", m: "化简以后再代入。", at: [[3, "原式 $=x+2=-\\dfrac{1}{2}+2=\\dfrac{3}{2}$"]] },
    { goal: true, q: "先化简，再求值", m: "先化到最简，再代入数。" }],
  knowledge: [
    { name: "分式的混合运算", content: "先算括号里的，再算乘除。异分母分式相加，先通分；分式相乘，先把分子、分母分解因式，再约分。" },
    { name: "平方差公式", content: "$a^2-b^2=(a+b)(a-b)$。" }],
  idea: "先算括号里的加法，再把 $x^2-4$ 分解因式并约分，最后代入 $x$ 的值。",
  steps: [
    { title: "算括号里的加法", work: ["$1+\\dfrac{2}{x-2}=\\dfrac{x-2}{x-2}+\\dfrac{2}{x-2}$（通分，$1$ 写成 $\\dfrac{x-2}{x-2}$）", "$=\\dfrac{x-2+2}{x-2}$（同分母分式相加，分子相加）", "$=\\dfrac{x}{x-2}$（合并同类项）"], why: "有括号先算括号里面的。" },
    { title: "分解因式，约分", work: ["原式 $=\\dfrac{x}{x-2}\\cdot\\dfrac{x^2-4}{x}$", "$=\\dfrac{x}{x-2}\\cdot\\dfrac{(x+2)(x-2)}{x}$（平方差公式）", "$=x+2$（约去公因式 $x$ 和 $x-2$）"], why: "分子里的 $x^2-4$ 分解后有 $x-2$，正好和分母里的 $x-2$ 约掉。" },
    { title: "代入求值", work: ["当 $x=-\\dfrac{1}{2}$ 时，分母 $x-2$ 和 $x$ 都不等于 $0$，可以代入", "原式 $=x+2=-\\dfrac{1}{2}+2=\\dfrac{3}{2}$"], why: "化简后的式子只有 $x+2$，代入最省事。" }],
  crux: 2, end: [3, "原式 $=x+2=-\\dfrac{1}{2}+2=\\dfrac{3}{2}$"],
  pitfalls: ["把 $1+\\dfrac{2}{x-2}$ 算成 $\\dfrac{3}{x-2}$，是忘了把 $1$ 通分。$1$ 要先写成 $\\dfrac{x-2}{x-2}$。"],
  summary: "分式化简求值：先算括号，再分解因式约分，最后代入，代入前看一眼分母是不是 $0$。" },

"18": { answer: "$BE\\parallel DF$（证明见步骤）",
  keys: [
    { q: "平行四边形 ABCD", m: "平行四边形的对角线互相平分，得到两组相等的线段。", at: [[1, "$\\therefore OA=OC$，$OB=OD$（平行四边形的对角线互相平分）"]] },
    { q: "AE = CF", m: "从 $OA$，$OC$ 里分别减去相等的线段，得到 $OE=OF$。", at: [[1, "$\\because AE=CF$"]] },
    { q: "AC 与 BD 相交于点 O", m: "两条直线相交，有一组相等的对顶角。", at: [[2, "$\\angle BOE=\\angle DOF$（对顶角相等）"]] },
    { goal: true, q: "求证：BE ∥ DF", m: "找一组相等的内错角：$\\angle BEO$ 和 $\\angle DFO$。" }],
  knowledge: [
    { name: "平行四边形的性质", content: "平行四边形的对角线互相平分。" },
    { name: "全等三角形的判定（SAS）", content: "两边和它们的夹角分别相等的两个三角形全等。" },
    { name: "平行线的判定", content: "内错角相等，两直线平行。" }],
  idea: "要证平行，先找相等的内错角 $\\angle BEO$ 和 $\\angle DFO$。这两个角分别在 $\\triangle BOE$ 和 $\\triangle DOF$ 里，所以先证这两个三角形全等。",
  steps: [
    { title: "证 $OE=OF$", work: ["$\\because$ 四边形 $ABCD$ 是平行四边形", "$\\therefore OA=OC$，$OB=OD$（平行四边形的对角线互相平分）", "$\\because AE=CF$", "$\\therefore OA-AE=OC-CF$（等式的性质）", "$\\therefore OE=OF$"], why: "点 $E$ 在 $OA$ 上，点 $F$ 在 $OC$ 上，相等的线段减去相等的线段，剩下的也相等。" },
    { title: "证 $\\triangle BOE\\cong\\triangle DOF$", work: ["在 $\\triangle BOE$ 和 $\\triangle DOF$ 中", "$OB=OD$（第一步已证）", "$\\angle BOE=\\angle DOF$（对顶角相等）", "$OE=OF$（第一步已证）", "$\\therefore\\triangle BOE\\cong\\triangle DOF$（SAS）"], why: "两组边已经相等，它们的夹角又是对顶角，正好满足 SAS。" },
    { title: "证 $BE\\parallel DF$", work: ["$\\because\\triangle BOE\\cong\\triangle DOF$", "$\\therefore\\angle BEO=\\angle DFO$（全等三角形的对应角相等）", "$\\therefore BE\\parallel DF$（内错角相等，两直线平行）"], why: "$\\angle BEO$ 和 $\\angle DFO$ 是直线 $BE$，$DF$ 被直线 $AC$ 截得的内错角。" }],
  crux: 2, end: [3, "$\\therefore BE\\parallel DF$（内错角相等，两直线平行）"],
  pitfalls: ["由全等只写 $BE=DF$ 就结束，没有证到平行。要用对应角 $\\angle BEO=\\angle DFO$。", "直接写 $OE=OF$，没有写 $OA=OC$ 和 $AE=CF$ 相减，会缺少依据。"],
  summary: "证两条线平行，先找相等的内错角；角不能直接证，就证它们所在的三角形全等。" },

"19": { answer: "（1）$y(2x-y)^2$；（2）$x_1=-2$，$x_2=-3$",
  keys: [
    { q: "4x²y - 4xy² + y³", m: "三项都有 $y$，先提公因式 $y$，剩下的是完全平方式。", at: [[1, "$4x^2y-4xy^2+y^3=y(4x^2-4xy+y^2)$（提公因式 $y$）"]] },
    { q: "x² + 5x + 6 = 0", m: "找两个数，积是 $6$，和是 $5$。", at: [[3, "$2\\times3=6$，$2+3=5$"]] },
    { goal: true, q: "因式分解", m: "要分解到不能再分解。" },
    { goal: true, q: "解方程", m: "求出 $x$ 的两个值。" }],
  knowledge: [
    { name: "完全平方公式", content: "$a^2-2ab+b^2=(a-b)^2$。三项式里有两个平方，中间一项是两个底数乘积的 2 倍时使用。" },
    { name: "因式分解法解一元二次方程", content: "把方程左边分解成两个一次式相乘，右边是 $0$。两个式子相乘等于 $0$，至少有一个等于 $0$。" }],
  idea: "第 (1) 问先提公因式，再用完全平方公式。第 (2) 问把左边分解成两个一次式相乘，得到两个一次方程。",
  steps: [
    { title: "第 (1) 问：提公因式 $y$", work: ["$4x^2y-4xy^2+y^3=y(4x^2-4xy+y^2)$（提公因式 $y$）"], why: "分解因式先看有没有公因式，三项都含有 $y$。" },
    { title: "第 (1) 问：用完全平方公式", work: ["$4x^2-4xy+y^2=(2x)^2-2\\cdot2x\\cdot y+y^2$（$4x^2$ 是 $2x$ 的平方）", "$=(2x-y)^2$（完全平方公式）", "$\\therefore$ 原式 $=y(2x-y)^2$"], why: "括号里有三项，$4x^2$ 和 $y^2$ 都是平方，就检查中间一项是不是 $2\\cdot2x\\cdot y$。" },
    { title: "第 (2) 问：把左边分解因式", work: ["$2\\times3=6$，$2+3=5$（积等于常数项 $6$，和等于一次项系数 $5$）", "$(x+2)(x+3)=0$"], why: "方程右边已经是 $0$，左边能分解成两个一次式相乘，就不用配方。" },
    { title: "第 (2) 问：得到两个解", work: ["$x+2=0$ 或 $x+3=0$（两个式子相乘等于 $0$，至少有一个等于 $0$）", "$x_1=-2$，$x_2=-3$"], why: "每个一次方程各解一次，得到两个根。" }],
  crux: 2, end: [4, "$x_1=-2$，$x_2=-3$"],
  check: "把 $x=-2$ 代入：$4-10+6=0$；把 $x=-3$ 代入：$9-15+6=0$。两个解都对。",
  pitfalls: ["第 (1) 问写成 $(2x-y)^2$，丢了提出来的 $y$。", "第 (2) 问由 $(x+2)(x+3)=0$ 写成 $x=2$ 或 $x=3$，是忘了移项要变号。"],
  summary: "分解因式先提公因式再用公式；解一元二次方程，左边能分解就用因式分解法。" },

"20": { answer: "（1）$A_1(-3,3)$，$B_1(-1,4)$，$C_1(0,2)$，画图见图解；（2）$A_2(2,-3)$，$B_2(1,-1)$，$C_2(3,0)$，画图见图解；（3）$6$",
  keys: [
    { q: "A(-3, -2)，B(-1, -1)，C(0, -3)", m: "三个顶点的坐标是平移和旋转的起点。", at: [[1, "$A(-3,-2)\\to A_1(-3,3)$"], [2, "点 $A(-3,-2)$ 在 $O$ 的左 3 格、下 2 格"]] },
    { q: "向上平移 5 个单位长度", m: "横坐标不变，纵坐标加 $5$。", at: [[1, "$A(-3,-2)\\to A_1(-3,3)$"]] },
    { q: "以点 O 为旋转中心", m: "点 $O$ 不动，每个点到 $O$ 的距离不变。", at: [[2, "点 $A(-3,-2)$ 在 $O$ 的左 3 格、下 2 格"]] },
    { q: "逆时针旋转 90°", m: "方向是逆时针：左变成下，下变成右。", at: [[2, "左变成下，下变成右"]] },
    { goal: true, q: "求 △A₁B₁C₂ 的面积", m: "三角形没有边在格线上，用长方形减去三个直角三角形。" }],
  knowledge: [
    { name: "点的平移", content: "向上平移几个单位长度，纵坐标就加几，横坐标不变。" },
    { name: "绕原点逆时针旋转 90°", content: "点 $(x,y)$ 绕原点逆时针旋转 $90^\\circ$ 后变成 $(-y,x)$。" },
    { name: "割补法求面积", content: "三角形的三条边都不在格线上时，在三角形外面补一个边在格线上的长方形，用长方形的面积减去多出来的直角三角形的面积。" }],
  idea: "先算出每个对应点的坐标，再描点、连线。第 (3) 问把三角形补成长方形，用减法求面积。",
  steps: [
    { title: "第 (1) 问：画 $\\triangle A_1B_1C_1$", work: ["向上平移 5 个单位长度，横坐标不变，纵坐标加 $5$", "$A(-3,-2)\\to A_1(-3,3)$", "$B(-1,-1)\\to B_1(-1,4)$", "$C(0,-3)\\to C_1(0,2)$", "描出 $A_1$，$B_1$，$C_1$，顺次连接（图中蓝色三角形）"], why: "平移时每个点移动的方向和距离都一样，所以只要移动三个顶点。" },
    { title: "第 (2) 问：画 $\\triangle A_2B_2C_2$", work: ["绕点 $O$ 逆时针旋转 $90^\\circ$ 时，左变成下，下变成右", "点 $A(-3,-2)$ 在 $O$ 的左 3 格、下 2 格，转后在下 3 格、右 2 格，$\\therefore A_2(2,-3)$", "点 $B(-1,-1)$ 在 $O$ 的左 1 格、下 1 格，转后在下 1 格、右 1 格，$\\therefore B_2(1,-1)$", "点 $C(0,-3)$ 在 $O$ 的下 3 格，转后在右 3 格，$\\therefore C_2(3,0)$", "描出 $A_2$，$B_2$，$C_2$，顺次连接（图中红色三角形）"], why: "旋转时只要确定三个顶点转到哪里。把每个点说成“左几格、下几格”，再把方向转 $90^\\circ$，不容易错。" },
    { title: "第 (3) 问：把三角形补成长方形", work: ["由前两问得 $A_1(-3,3)$，$B_1(-1,4)$，$C_2(3,0)$", "取点 $M(-3,4)$，$K(-3,0)$，$N(3,4)$，画长方形 $MKC_2N$（第二幅图中绿色虚线）", "$MN=3-(-3)=6$，$MK=4-0=4$", "长方形 $MKC_2N$ 的面积：$6\\times4=24$"], why: "$A_1$，$B_1$，$C_2$ 三点的横坐标最小是 $-3$、最大是 $3$，纵坐标最小是 $0$、最大是 $4$，长方形就按这四个数画。" },
    { title: "第 (3) 问：减去三个直角三角形", work: ["$\\triangle A_1MB_1$（图中 ①）的面积：$\\dfrac{1}{2}\\times2\\times1=1$（$MB_1=2$，$MA_1=1$）", "$\\triangle B_1NC_2$（图中 ②）的面积：$\\dfrac{1}{2}\\times4\\times4=8$（$B_1N=4$，$NC_2=4$）", "$\\triangle A_1KC_2$（图中 ③）的面积：$\\dfrac{1}{2}\\times6\\times3=9$（$KC_2=6$，$A_1K=3$）", "$\\triangle A_1B_1C_2$ 的面积：$24-1-8-9=6$"], why: "长方形里除了要求的三角形，正好剩下三个直角三角形，它们的直角边都在格线上，数格子就知道长度。" }],
  crux: 2, end: [4, "$\\triangle A_1B_1C_2$ 的面积：$24-1-8-9=6$"],
  pitfalls: ["把逆时针转成顺时针，$C_2$ 会画到 $(-3,0)$，后面的面积也跟着错。", "第 (3) 问连成 $\\triangle A_1B_1C_1$。题目要的是 $C_2$，在 $x$ 轴的正半轴上。"],
  summary: "平移、旋转画图先求对应点的坐标；格点里的斜三角形，用长方形减去直角三角形求面积。",
  figures: [
    { svg: `<svg viewBox="0 0 370 370" xmlns="http://www.w3.org/2000/svg"><line x1="38.0" y1="334.0" x2="38.0" y2="46.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="74.0" y1="334.0" x2="74.0" y2="46.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="110.0" y1="334.0" x2="110.0" y2="46.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="146.0" y1="334.0" x2="146.0" y2="46.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="182.0" y1="334.0" x2="182.0" y2="46.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="218.0" y1="334.0" x2="218.0" y2="46.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="254.0" y1="334.0" x2="254.0" y2="46.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="290.0" y1="334.0" x2="290.0" y2="46.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="326.0" y1="334.0" x2="326.0" y2="46.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="38.0" y1="334.0" x2="326.0" y2="334.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="38.0" y1="298.0" x2="326.0" y2="298.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="38.0" y1="262.0" x2="326.0" y2="262.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="38.0" y1="226.0" x2="326.0" y2="226.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="38.0" y1="190.0" x2="326.0" y2="190.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="38.0" y1="154.0" x2="326.0" y2="154.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="38.0" y1="118.0" x2="326.0" y2="118.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="38.0" y1="82.0" x2="326.0" y2="82.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="38.0" y1="46.0" x2="326.0" y2="46.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="16.4" y1="190.0" x2="354.8" y2="190.0" stroke="#1f2937" stroke-width="1.2"/><polygon points="354.8,190.0 346.8,193.2 346.8,186.8" fill="#1f2937"/><line x1="182.0" y1="355.6" x2="182.0" y2="13.6" stroke="#1f2937" stroke-width="1.2"/><polygon points="182.0,13.6 185.2,21.6 178.8,21.6" fill="#1f2937"/><polygon points="74.0,262.0 146.0,226.0 182.0,298.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polygon points="74.0,82.0 146.0,46.0 182.0,118.0" fill="#2563eb" fill-opacity="0.13" stroke="#2563eb" stroke-width="1.8" stroke-linejoin="round"/><polygon points="254.0,298.0 218.0,226.0 290.0,190.0" fill="#e11d48" fill-opacity="0.13" stroke="#e11d48" stroke-width="1.8" stroke-linejoin="round"/><circle cx="74.0" cy="262.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="64.0" y="268.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><circle cx="146.0" cy="226.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="142.0" y="219.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><circle cx="182.0" cy="298.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="192.0" y="314.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><circle cx="74.0" cy="82.0" r="2.6" fill="#2563eb" stroke="#2563eb" stroke-width="1.6"/><text x="60.0" y="86.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#2563eb">A<tspan font-size="11" dy="4">1</tspan></text><circle cx="146.0" cy="46.0" r="2.6" fill="#2563eb" stroke="#2563eb" stroke-width="1.6"/><text x="140.0" y="38.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#2563eb">B<tspan font-size="11" dy="4">1</tspan></text><circle cx="182.0" cy="118.0" r="2.6" fill="#2563eb" stroke="#2563eb" stroke-width="1.6"/><text x="197.0" y="126.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#2563eb">C<tspan font-size="11" dy="4">1</tspan></text><circle cx="254.0" cy="298.0" r="2.6" fill="#e11d48" stroke="#e11d48" stroke-width="1.6"/><text x="260.0" y="317.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48">A<tspan font-size="11" dy="4">2</tspan></text><circle cx="218.0" cy="226.0" r="2.6" fill="#e11d48" stroke="#e11d48" stroke-width="1.6"/><text x="204.0" y="236.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48">B<tspan font-size="11" dy="4">2</tspan></text><circle cx="290.0" cy="190.0" r="2.6" fill="#e11d48" stroke="#e11d48" stroke-width="1.6"/><text x="300.0" y="181.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48">C<tspan font-size="11" dy="4">2</tspan></text><text x="172.0" y="184.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">O</text><text x="352.8" y="207.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">x</text><text x="195.0" y="22.6" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">y</text></svg>`, caption: "第 (1)(2) 问：平移后和旋转后的三角形", legend: [{ color: "#1f2937", style: "solid", label: "原来的 $\\triangle ABC$" }, { color: "#2563eb", style: "solid", label: "向上平移后的 $\\triangle A_1B_1C_1$" }, { color: "#e11d48", style: "solid", label: "逆时针旋转后的 $\\triangle A_2B_2C_2$" }] },
    { svg: `<svg viewBox="0 0 370 290" xmlns="http://www.w3.org/2000/svg"><line x1="38.0" y1="251.0" x2="38.0" y2="35.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="74.0" y1="251.0" x2="74.0" y2="35.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="110.0" y1="251.0" x2="110.0" y2="35.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="146.0" y1="251.0" x2="146.0" y2="35.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="182.0" y1="251.0" x2="182.0" y2="35.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="218.0" y1="251.0" x2="218.0" y2="35.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="254.0" y1="251.0" x2="254.0" y2="35.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="290.0" y1="251.0" x2="290.0" y2="35.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="326.0" y1="251.0" x2="326.0" y2="35.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="38.0" y1="251.0" x2="326.0" y2="251.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="38.0" y1="215.0" x2="326.0" y2="215.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="38.0" y1="179.0" x2="326.0" y2="179.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="38.0" y1="143.0" x2="326.0" y2="143.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="38.0" y1="107.0" x2="326.0" y2="107.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="38.0" y1="71.0" x2="326.0" y2="71.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="38.0" y1="35.0" x2="326.0" y2="35.0" stroke="#cbd5e1" stroke-width="0.8"/><line x1="16.4" y1="215.0" x2="354.8" y2="215.0" stroke="#1f2937" stroke-width="1.2"/><polygon points="354.8,215.0 346.8,218.2 346.8,211.8" fill="#1f2937"/><line x1="182.0" y1="269.0" x2="182.0" y2="13.4" stroke="#1f2937" stroke-width="1.2"/><polygon points="182.0,13.4 185.2,21.4 178.8,21.4" fill="#1f2937"/><polygon points="74.0,107.0 146.0,71.0 290.0,215.0" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb" stroke-width="1.8" stroke-linejoin="round"/><polygon points="74.0,71.0 74.0,215.0 290.0,215.0 290.0,71.0" fill="none" stroke="#16a34a" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="6 4"/><circle cx="74.0" cy="107.0" r="2.6" fill="#2563eb" stroke="#2563eb" stroke-width="1.6"/><text x="60.0" y="111.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#2563eb">A<tspan font-size="11" dy="4">1</tspan></text><circle cx="146.0" cy="71.0" r="2.6" fill="#2563eb" stroke="#2563eb" stroke-width="1.6"/><text x="146.0" y="62.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#2563eb">B<tspan font-size="11" dy="4">1</tspan></text><circle cx="290.0" cy="215.0" r="2.6" fill="#2563eb" stroke="#2563eb" stroke-width="1.6"/><text x="302.0" y="233.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#2563eb">C<tspan font-size="11" dy="4">2</tspan></text><circle cx="74.0" cy="71.0" r="2.6" fill="#16a34a" stroke="#16a34a" stroke-width="1.6"/><text x="64.0" y="65.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#16a34a">M</text><circle cx="74.0" cy="215.0" r="2.6" fill="#16a34a" stroke="#16a34a" stroke-width="1.6"/><text x="64.0" y="231.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#16a34a">K</text><circle cx="290.0" cy="71.0" r="2.6" fill="#16a34a" stroke="#16a34a" stroke-width="1.6"/><text x="301.0" y="66.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#16a34a">N</text><text x="93.8" y="86.1" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" fill="#1f2937">①</text><text x="243.2" y="121.0" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" fill="#1f2937">②</text><text x="120.8" y="185.8" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" fill="#1f2937">③</text><text x="172.0" y="231.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">O</text><text x="352.8" y="232.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">x</text><text x="195.0" y="22.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">y</text></svg>`, caption: "第 (3) 问：长方形减去三个直角三角形", legend: [{ color: "#16a34a", style: "dash", label: "补出的长方形 $MKC_2N$" }, { color: "#2563eb", style: "fill", label: "要求面积的 $\\triangle A_1B_1C_2$" }] }] },

"21": { answer: "（1）四边形 $ABCD$ 是菱形（证明见步骤）；（2）$OE=4$",
  keys: [
    { q: "AB ∥ DC", m: "平行线能得到相等的内错角；也是证平行四边形的一个条件。", at: [[1, "$\\because AB\\parallel DC$"], [2, "$\\because AB\\parallel DC$，$AB=CD$"]] },
    { q: "AB = AD", m: "先用它得到 $AB=CD$，再用它判定菱形。", at: [[2, "$\\because AB=AD$，$CD=AD$"], [2, "$\\therefore$ 平行四边形 $ABCD$ 是菱形（有一组邻边相等的平行四边形是菱形）"]] },
    { q: "AC 平分 ∠BAD", m: "得到 $\\angle BAC=\\angle DAC$。", at: [[1, "$\\because AC$ 平分 $\\angle BAD$"]] },
    { q: "CE ⊥ AB", m: "$\\angle AEC=90^\\circ$，$\\triangle AEC$ 是直角三角形，$AC$ 是斜边。", at: [[4, "$\\because CE\\perp AB$"]] },
    { q: "AB = 5，BD = 6", m: "在 $\\mathrm{Rt}\\triangle AOB$ 里用勾股定理求 $OA$。", at: [[3, "$OB=\\dfrac{1}{2}BD=\\dfrac{1}{2}\\times6=3$"], [3, "$OA=\\sqrt{AB^2-OB^2}=\\sqrt{5^2-3^2}=4$（勾股定理）"]] },
    { goal: true, q: "求 OE 的长", m: "$OE$ 是 $\\mathrm{Rt}\\triangle AEC$ 斜边 $AC$ 上的中线，先求 $AC$。" }],
  knowledge: [
    { name: "菱形的判定", content: "有一组邻边相等的平行四边形是菱形。" },
    { name: "菱形的性质", content: "菱形的对角线互相垂直，并且互相平分。" },
    { name: "直角三角形斜边上的中线", content: "直角三角形斜边上的中线等于斜边的一半。有直角、又有斜边的中点时使用。" }],
  idea: "第 (1) 问先证 $CD=AD$，得到 $AB$ 和 $CD$ 平行且相等，再加邻边相等。第 (2) 问先在 $\\mathrm{Rt}\\triangle AOB$ 里求 $OA$，得到 $AC$，再取一半。",
  steps: [
    { title: "第 (1) 问：证 $CD=AD$", work: ["$\\because AB\\parallel DC$", "$\\therefore\\angle BAC=\\angle DCA$（两直线平行，内错角相等）", "$\\because AC$ 平分 $\\angle BAD$", "$\\therefore\\angle BAC=\\angle DAC$（角平分线的定义）", "$\\therefore\\angle DCA=\\angle DAC$（都等于 $\\angle BAC$）", "$\\therefore CD=AD$（等角对等边，在 $\\triangle ACD$ 中）"], why: "题目里既有平行线又有角平分线，合在一起就能得到等腰三角形。" },
    { title: "第 (1) 问：证菱形", work: ["$\\because AB=AD$，$CD=AD$", "$\\therefore AB=CD$（都等于 $AD$）", "$\\because AB\\parallel DC$，$AB=CD$", "$\\therefore$ 四边形 $ABCD$ 是平行四边形（一组对边平行且相等的四边形是平行四边形）", "$\\because AB=AD$", "$\\therefore$ 平行四边形 $ABCD$ 是菱形（有一组邻边相等的平行四边形是菱形）"], why: "题目给了邻边 $AB=AD$，再有平行四边形就能判定菱形，所以先凑齐“一组对边平行且相等”。" },
    { title: "第 (2) 问：求 $AC$", work: ["$\\because$ 四边形 $ABCD$ 是菱形", "$\\therefore AC\\perp BD$，$OA=OC$，$OB=OD$（菱形的对角线互相垂直平分）", "$OB=\\dfrac{1}{2}BD=\\dfrac{1}{2}\\times6=3$", "在 $\\mathrm{Rt}\\triangle AOB$ 中，$AB=5$", "$OA=\\sqrt{AB^2-OB^2}=\\sqrt{5^2-3^2}=4$（勾股定理）", "$AC=2OA=2\\times4=8$"], why: "$AB$ 是 $\\mathrm{Rt}\\triangle AOB$ 的斜边，$BD$ 的一半 $OB$ 是直角边，所以能求出另一条直角边 $OA$，也就是 $AC$ 的一半。" },
    { title: "第 (2) 问：求 $OE$", work: ["$\\because CE\\perp AB$", "$\\therefore\\angle AEC=90^\\circ$（垂直的定义）", "$\\because OA=OC$，$\\therefore$ 点 $O$ 是 $AC$ 的中点", "$\\therefore OE=\\dfrac{1}{2}AC=\\dfrac{1}{2}\\times8=4$（直角三角形斜边上的中线等于斜边的一半）"], why: "$\\triangle AEC$ 有直角，点 $O$ 又是斜边 $AC$ 的中点，$OE$ 就是斜边上的中线。" }],
  crux: 4, end: [4, "$\\therefore OE=\\dfrac{1}{2}AC=\\dfrac{1}{2}\\times8=4$（直角三角形斜边上的中线等于斜边的一半）"],
  pitfalls: ["第 (1) 问只由 $AB=AD$ 就说是菱形，漏了先证平行四边形。", "第 (2) 问把 $BD=6$ 直接当成 $OB$ 去用勾股定理。$OB$ 是 $BD$ 的一半，等于 $3$。"],
  summary: "平行线加角平分线得等腰三角形；直角三角形里有斜边的中点，就用斜边上的中线等于斜边的一半。" },

"22": { answer: "（1）甲数据中心的数据迁移速度是 10 TB/小时，乙数据中心的数据迁移速度是 2 TB/小时；（2）甲数据中心至少需要工作 5 小时",
  keys: [
    { q: "提升至乙数据中心的 5 倍", m: "设乙的速度是 $x$，甲的速度就是 $5x$。", at: [[1, "则甲数据中心的速度是 $5x$ TB/小时"]] },
    { q: "甲数据中心迁移 100TB 数据比乙数据中心迁移 30TB 数据所需时间少 5 小时", m: "这是等量关系：乙用的时间减去甲用的时间等于 $5$。", at: [[1, "$\\dfrac{30}{x}-\\dfrac{100}{5x}=5$"]] },
    { q: "共用 8 小时", m: "甲工作 $t$ 小时，乙就工作 $(8-t)$ 小时。", at: [[3, "则乙数据中心工作 $(8-t)$ 小时"]] },
    { q: "至少完成 56TB", m: "两个中心迁移的数据加起来大于或等于 $56$。", at: [[3, "$10t+2(8-t)\\ge56$"]] },
    { q: "同一时间只能一个数据中心工作", m: "两个中心的工作时间不重叠，加起来正好是 $8$ 小时。", at: [[3, "则乙数据中心工作 $(8-t)$ 小时"]] },
    { goal: true, q: "甲数据中心至少需要工作多少小时", m: "求甲工作时间的最小值。" }],
  knowledge: [
    { name: "分式方程的应用", content: "时间 $=$ 数据量 $\\div$ 速度。按时间的差列方程，解完要检验：分母不等于 $0$，并且符合实际。" },
    { name: "一元一次不等式的应用", content: "题目里有“至少”，就用 $\\ge$ 列不等式。" }],
  idea: "第 (1) 问设乙的速度为 $x$，用时间差列分式方程。第 (2) 问设甲工作 $t$ 小时，用总数据量列不等式。",
  steps: [
    { title: "第 (1) 问：设未知数，列方程", work: ["设乙数据中心的速度是 $x$ TB/小时，则甲数据中心的速度是 $5x$ TB/小时", "乙迁移 30TB 用 $\\dfrac{30}{x}$ 小时，甲迁移 100TB 用 $\\dfrac{100}{5x}$ 小时", "$\\dfrac{30}{x}-\\dfrac{100}{5x}=5$（甲用的时间比乙少 5 小时）"], why: "甲的速度是用乙的速度来说的，所以设乙的速度为 $x$ 最方便。" },
    { title: "第 (1) 问：解方程并检验", work: ["$\\dfrac{30}{x}-\\dfrac{20}{x}=5$（$\\dfrac{100}{5x}$ 约分得 $\\dfrac{20}{x}$）", "$30-20=5x$（去分母，两边都乘 $x$）", "$10=5x$（合并）", "$x=2$（两边都除以 $5$）", "检验：$x=2$ 时，$5x=10\\ne0$，$x=2$ 是原方程的解，也符合实际", "甲的速度：$5x=5\\times2=10$（TB/小时）", "$\\therefore$ 甲数据中心的速度是 10 TB/小时，乙数据中心的速度是 2 TB/小时"], why: "解分式方程去分母后，可能出现让分母为 $0$ 的值，所以必须检验。" },
    { title: "第 (2) 问：设未知数，列不等式", work: ["设甲数据中心工作 $t$ 小时，则乙数据中心工作 $(8-t)$ 小时", "甲迁移 $10t$ TB，乙迁移 $2(8-t)$ TB（数据量 $=$ 速度 $\\times$ 时间）", "$10t+2(8-t)\\ge56$（两个中心至少完成 56TB）"], why: "同一时间只能有一个中心工作，所以甲、乙的时间加起来是 $8$ 小时，用一个未知数就够了。" },
    { title: "第 (2) 问：解不等式", work: ["$10t+16-2t\\ge56$（去括号）", "$10t-2t\\ge56-16$（移项）", "$8t\\ge40$（合并同类项）", "$t\\ge5$（两边都除以正数 $8$，不等号的方向不变）", "$\\therefore$ 甲数据中心至少需要工作 5 小时"], why: "$t\\ge5$ 里最小的值是 $5$，正好回答“至少”。" }],
  crux: 3, end: [4, "$\\therefore$ 甲数据中心至少需要工作 5 小时"],
  check: "第 (1) 问：甲用 $100\\div10=10$（小时），乙用 $30\\div2=15$（小时），少 5 小时。第 (2) 问：甲工作 5 小时、乙工作 3 小时，共迁移 $10\\times5+2\\times3=56$（TB），正好够。",
  pitfalls: ["第 (1) 问把时间差写反，列成 $\\dfrac{100}{5x}-\\dfrac{30}{x}=5$，会解出负的速度。甲用的时间少，要用乙的时间减甲的时间。", "解完分式方程不写检验，会丢步骤分。"],
  summary: "速度、数量、时间的应用题：由时间差列分式方程并检验，由“至少”列不等式。" },

"23": { answer: "（1）$a^2-b^2=(a+b)(a-b)$；（2）拆分和拼接的示意图见图解，$(a+m)(a+n)-(b+m)(b+n)=(a-b)(a+b+m+n)$；（3）$600000$",
  keys: [
    { q: "拆分为边长为 b 的小正方形 A 和两个矩形 B，C", m: "大正方形去掉小正方形 $A$，剩下的就是矩形 $B$ 和 $C$，面积是 $a^2-b^2$。", at: [[1, "矩形 $B$ 和 $C$ 的面积和：$a^2-b^2$"]] },
    { q: "将矩形 C 拼接在了 C' 的位置", m: "矩形 $C$ 移到 $C'$ 后大小不变，面积也不变，和矩形 $B$ 拼成一个新长方形。", at: [[1, "拼接后得到一个长方形，长是 $a+b$，宽是 $a-b$"]] },
    { q: "(a + m)(a + n) - (b + m)(b + n)", m: "可以看成大长方形的面积减去小长方形的面积。", at: [[2, "剩下部分的面积：$(a+m)(a+n)-(b+m)(b+n)$"]] },
    { q: "870 × 830 - 370 × 330", m: "两个乘积相减，和第 (2) 问的式子形状一样，先找 $a$，$b$，$m$，$n$。", at: [[4, "$870\\times830-370\\times330$"]] },
    { goal: true, q: "写出计算过程", m: "把数代入第 (2) 问得到的公式。" }],
  knowledge: [
    { name: "用面积验证因式分解", content: "同一个图形的面积用两种办法表示：一种是“大减小”，一种是拼成长方形后的“长乘宽”。两个式子表示同一块面积，所以相等。" },
    { name: "平方差公式", content: "$a^2-b^2=(a+b)(a-b)$。" }],
  idea: "前两个小问用同一个办法：剪去一块，把剩下的部分拆成两个长方形，再拼成一个长方形，用两种办法算面积。第 (3) 问直接套用第 (2) 问的结论。",
  steps: [
    { title: "第 (1) 问：用两种办法表示面积", work: ["大正方形的面积是 $a^2$，小正方形 $A$ 的面积是 $b^2$", "矩形 $B$ 和 $C$ 的面积和：$a^2-b^2$", "题目的图 1 里，矩形 $B$ 宽 $a$、高 $a-b$，矩形 $C'$ 宽 $b$、高 $a-b$，两块一样高", "拼接后得到一个长方形，长是 $a+b$，宽是 $a-b$，面积是 $(a+b)(a-b)$", "$\\therefore a^2-b^2=(a+b)(a-b)$（拼接前后面积不变）"], why: "矩形 $C$ 只是转了方向、换了位置，面积没有变，所以两种算法的结果相等。" },
    { title: "第 (2) 问：拆分剩下的部分", work: ["大长方形的宽是 $a+n$、高是 $a+m$，左上角剪去宽 $b+n$、高 $b+m$ 的小长方形", "剩下部分的面积：$(a+m)(a+n)-(b+m)(b+n)$", "把小长方形的下边向右延长（图中红色虚线），剩下的部分分成长方形 ① 和 ②", "① 的高是 $b+m$，宽是 $(a+n)-(b+n)=a-b$", "② 的宽是 $a+n$，高是 $(a+m)-(b+m)=a-b$"], why: "学第 (1) 问的办法：先把剩下的部分切成两个长方形。切完发现两个长方形都有一条边是 $a-b$，可以沿着这条边拼。" },
    { title: "第 (2) 问：拼成一个长方形", work: ["把 ① 旋转 $90^\\circ$，拼到 ② 的右边（图中蓝色部分 ①'），让两条长为 $a-b$ 的边重合", "新长方形的高是 $a-b$，宽是 $(a+n)+(b+m)=a+b+m+n$", "$\\therefore(a+m)(a+n)-(b+m)(b+n)=(a-b)(a+b+m+n)$（拼接前后面积不变）"], why: "② 的高是 $a-b$，① 转过来以后高也是 $a-b$，两块一样高，才能拼成长方形。" },
    { title: "第 (3) 问：套用公式巧算", work: ["取 $a=800$，$b=300$，$m=70$，$n=30$", "这时 $a+m=870$，$a+n=830$，$b+m=370$，$b+n=330$", "$870\\times830-370\\times330$", "$=(800+70)\\times(800+30)-(300+70)\\times(300+30)$", "$=(800-300)\\times(800+300+70+30)$（第 (2) 问的结论）", "$=500\\times1200$", "$=600000$"], why: "$870$ 和 $370$ 的后两位都是 $70$，$830$ 和 $330$ 的后两位都是 $30$，所以取 $m=70$，$n=30$。减去后两位以后，$870$ 和 $830$ 都剩 $800$，$370$ 和 $330$ 都剩 $300$，所以取 $a=800$，$b=300$。" }],
  crux: 3, end: [4, "$=600000$"],
  check: "第 (2) 问用乘法检查：把 $(a+m)(a+n)-(b+m)(b+n)$ 乘开，得 $a^2+an+am+mn-b^2-bn-bm-mn$，$mn$ 抵消后是 $a^2-b^2+an-bn+am-bm$。把 $(a-b)(a+b+m+n)$ 乘开，得到的也是 $a^2-b^2+an-bn+am-bm$，两边相等。第 (3) 问直接算：$722100-122100=600000$。",
  pitfalls: ["第 (2) 问把 ① 不旋转直接拼到 ② 旁边，① 的高是 $b+m$，② 的高是 $a-b$，两块不一样高，拼不成长方形。", "第 (3) 问取 $m=70$，$n=70$，和 $830$、$330$ 对不上。要用四个数逐个核对。"],
  summary: "用图形验证因式分解：剪去一块，剩下的拆成两块，沿相等的边拼成长方形，前后面积相等。",
  figures: [{ svg: `<svg viewBox="0 0 430 280" xmlns="http://www.w3.org/2000/svg"><rect x="220" y="42" width="100" height="54" fill="#2563eb" fill-opacity="0.18"/><rect x="62" y="96" width="258" height="100" fill="#16a34a" fill-opacity="0.13"/><rect x="320" y="96" width="54" height="100" fill="#2563eb" fill-opacity="0.18" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><polygon points="62.0,42.0 320.0,42.0 320.0,196.0 62.0,196.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><line x1="220.0" y1="42.0" x2="220.0" y2="96.0" stroke="#1f2937" stroke-width="1.6"/><line x1="62.0" y1="96.0" x2="220.0" y2="96.0" stroke="#1f2937" stroke-width="1.6"/><line x1="220.0" y1="96.0" x2="320.0" y2="96.0" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><text x="141.0" y="74.0" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" fill="#1f2937">剪去的小长方形</text><text x="270.0" y="75.0" text-anchor="middle" font-family="Times New Roman, serif" font-size="17" fill="#2563eb">①</text><text x="191.0" y="152.0" text-anchor="middle" font-family="Times New Roman, serif" font-size="17" fill="#16a34a">②</text><text x="347.0" y="152.0" text-anchor="middle" font-family="Times New Roman, serif" font-size="17" fill="#2563eb">①'</text><text x="141.0" y="33.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#1f2937">b+n</text><text x="270.0" y="33.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#1f2937">a−b</text><text x="38.0" y="74.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#1f2937">b+m</text><text x="38.0" y="151.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#1f2937">a−b</text><text x="191.0" y="216.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#1f2937">a+n</text><text x="347.0" y="216.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#1f2937">b+m</text><text x="398.0" y="151.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#1f2937">a−b</text><path d="M326 62 C350 60 354 70 352 88" fill="none" stroke="#2563eb" stroke-width="1.5"/><polygon points="352,94 347.5,86 356.5,86" fill="#2563eb"/><text x="218.0" y="241.0" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" fill="#1f2937">拼成的长方形：宽 a+b+m+n，高 a−b</text></svg>`, caption: "第 (2) 问的拆分和拼接：① 旋转 $90^\\circ$ 后拼到 ② 的右边", legend: [{ color: "#e11d48", style: "dash", label: "把剩下的部分分成 ① 和 ② 的分割线" }, { color: "#2563eb", style: "fill", label: "长方形 ①，移动后是 ①'" }, { color: "#16a34a", style: "fill", label: "长方形 ②，位置不动" }] }] },

"24": { answer: "（1）$AD=BE$，$AD\\perp BE$；（2）成立（证明见步骤）；（3）$\\sqrt{46}+3\\sqrt{2}$ 或 $\\sqrt{46}-3\\sqrt{2}$（按题目原话还有两个值，见“题目说明”）",
  keys: [
    { q: "∠ACB = 90°，AC = BC", m: "$AC=BC$ 是全等的一组边，直角用来证明夹角相等。", at: [[1, "$\\because AC=BC$，$CD=CE$"], [2, "$\\because\\angle ACB=\\angle DCE=90^\\circ$"]] },
    { q: "将线段 CD 绕点 C 顺时针旋转 90° 得到线段 CE", m: "得到 $CD=CE$，$\\angle DCE=90^\\circ$，$\\triangle DCE$ 是等腰直角三角形。", at: [[2, "$CD=CE$（旋转的性质）"], [4, "$\\because CD=CE=3$，$\\angle DCE=90^\\circ$（旋转的性质）"]] },
    { q: "点 E 恰巧落在线段 AB 上", m: "$BE$ 在直线 $AB$ 上，证 $AD\\perp BE$ 就是证 $AD\\perp AB$。", at: [[3, "$\\because$ 点 $E$ 在线段 $AB$ 上"]] },
    { q: "BD = 8，CD = 3", m: "$CD$ 用来求 $DE$，$BD$ 用来求 $BE$。", at: [[4, "$DE=\\sqrt{3^2+3^2}=3\\sqrt{2}$（勾股定理）"], [5, "$BE=\\sqrt{BD^2-DE^2}=\\sqrt{8^2-(3\\sqrt{2})^2}=\\sqrt{64-18}=\\sqrt{46}$（勾股定理）"], [6, "$BE=BD-DE=8-3\\sqrt{2}$"], [6, "$BE=BD+DE=8+3\\sqrt{2}$"]] },
    { q: "直线 AD 与直线 CD 相交所成的锐角为 45°", m: "过点 $D$ 和 $CD$ 成 $45^\\circ$ 的直线有两条，要分类讨论。", at: [[4, "过点 $D$ 且与直线 $CD$ 成 $45^\\circ$ 角的直线有两条"]] },
    { goal: true, q: "线段 AE 的长", m: "先弄清 $A$，$D$，$E$ 三点的位置，再求 $AE$。" }],
  knowledge: [
    { name: "旋转的性质", content: "旋转前后，对应边相等，对应角相等；对应点和旋转中心连线的夹角等于旋转角。" },
    { name: "全等三角形的判定（SAS）", content: "两边和它们的夹角分别相等的两个三角形全等。两个等腰直角三角形有公共的直角顶点时，常用 SAS 证全等。" },
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。" }],
  idea: "第 (1) 问用相等的边相减。第 (2) 问证 $\\triangle ACD\\cong\\triangle BCE$，得到 $AD=BE$，$AD\\perp BE$。第 (3) 问先确定直线 $AD$ 的位置，再求 $BE$，由 $AD=BE$ 得到 $AD$，最后求 $AE$。",
  steps: [
    { title: "第 (1) 问：点 $D$ 在 $AC$ 上", work: ["$\\because\\angle DCE=90^\\circ=\\angle ACB$，点 $D$ 在 $AC$ 上，$\\therefore$ 点 $E$ 在 $BC$ 上", "$\\because AC=BC$，$CD=CE$（旋转的性质）", "$\\therefore AC-CD=BC-CE$，即 $AD=BE$", "$\\because AC\\perp BC$，$AD$ 在 $AC$ 上，$BE$ 在 $BC$ 上", "$\\therefore AD\\perp BE$"], why: "$AD$ 和 $BE$ 分别是两条直角边剩下的部分，相等的边减去相等的边就行。" },
    { title: "第 (2) 问：证 $\\triangle ACD\\cong\\triangle BCE$", work: ["$\\because\\angle ACB=\\angle DCE=90^\\circ$", "$\\therefore\\angle ACB-\\angle ACE=\\angle DCE-\\angle ACE$（两边都减去 $\\angle ACE$）", "$\\therefore\\angle BCE=\\angle ACD$", "在 $\\triangle ACD$ 和 $\\triangle BCE$ 中", "$AC=BC$（已知）", "$\\angle ACD=\\angle BCE$（已证）", "$CD=CE$（旋转的性质）", "$\\therefore\\triangle ACD\\cong\\triangle BCE$（SAS）"], why: "$AC$，$CD$ 和 $BC$，$CE$ 两组边分别相等，只要再证它们的夹角相等。" },
    { title: "第 (2) 问：得到结论", work: ["$\\because\\triangle ACD\\cong\\triangle BCE$", "$\\therefore AD=BE$（全等三角形的对应边相等）", "$\\angle CAD=\\angle B$（全等三角形的对应角相等）", "$\\because AC=BC$，$\\angle ACB=90^\\circ$，$\\therefore\\angle CAB=\\angle B=45^\\circ$（等边对等角，三角形内角和）", "$\\therefore\\angle DAB=\\angle CAD+\\angle CAB=45^\\circ+45^\\circ=90^\\circ$", "$\\because$ 点 $E$ 在线段 $AB$ 上", "$\\therefore AD\\perp BE$", "$\\therefore$ 第 (1) 问的结论仍然成立"], why: "点 $E$ 在 $AB$ 上，证 $AD\\perp BE$ 就是证 $\\angle DAB=90^\\circ$。$\\angle DAB$ 由 $\\angle CAD$ 和 $\\angle CAB$ 组成，所以分别求这两个角。" },
    { title: "第 (3) 问：确定直线 $AD$ 的位置", work: ["$\\triangle ACD$ 绕点 $C$ 顺时针旋转 $90^\\circ$ 得到 $\\triangle BCE$（$CA$ 转到 $CB$，$CD$ 转到 $CE$）", "$\\therefore AD=BE$，直线 $AD\\perp$ 直线 $BE$（直线 $AD$ 转 $90^\\circ$ 后就是直线 $BE$）", "$\\because CD=CE=3$，$\\angle DCE=90^\\circ$（旋转的性质）", "$\\therefore\\angle CDE=45^\\circ$（等腰直角三角形的锐角是 $45^\\circ$）", "$DE=\\sqrt{3^2+3^2}=3\\sqrt{2}$（勾股定理）", "过点 $D$ 且与直线 $CD$ 成 $45^\\circ$ 角的直线有两条：一条是直线 $DE$；另一条是把直线 $DE$ 沿直线 $CD$ 对折得到的直线，这两条直线的夹角是 $45^\\circ+45^\\circ=90^\\circ$", "$\\therefore$ 点 $A$ 在直线 $DE$ 上，或者 $AD\\perp DE$"], why: "题目说的 $45^\\circ$ 正好等于 $\\angle CDE$，所以拿直线 $AD$ 和直线 $DE$ 作比较。" },
    { title: "第 (3) 问：点 $A$ 在直线 $DE$ 上", work: ["$\\because AD\\perp BE$，点 $A$ 在直线 $DE$ 上，$\\therefore DE\\perp BE$，$\\angle BED=90^\\circ$", "$BE=\\sqrt{BD^2-DE^2}=\\sqrt{8^2-(3\\sqrt{2})^2}=\\sqrt{64-18}=\\sqrt{46}$（勾股定理）", "$\\therefore AD=BE=\\sqrt{46}$", "点 $A$ 和点 $E$ 在点 $D$ 的两侧时（图一左），$AE=AD+DE=\\sqrt{46}+3\\sqrt{2}$", "点 $A$ 和点 $E$ 在点 $D$ 的同侧时（图一右），$AE=AD-DE=\\sqrt{46}-3\\sqrt{2}$（$\\sqrt{46}>\\sqrt{18}=3\\sqrt{2}$，所以 $AD$ 比 $DE$ 长）", "$\\therefore AE=\\sqrt{46}+3\\sqrt{2}$ 或 $AE=\\sqrt{46}-3\\sqrt{2}$"], why: "$A$，$D$，$E$ 在一条直线上，$AE$ 就是 $AD$ 与 $DE$ 的和或差，所以先求 $AD$。" },
    { title: "第 (3) 问：$AD\\perp DE$", work: ["$\\because AD\\perp DE$，$AD\\perp BE$，$\\therefore$ 点 $B$ 在直线 $DE$ 上（过点 $E$ 只有一条直线与 $AD$ 垂直）", "点 $B$ 和点 $E$ 在点 $D$ 的同侧时（图二左），$BE=BD-DE=8-3\\sqrt{2}$，$AD=BE=8-3\\sqrt{2}$", "$AE=\\sqrt{AD^2+DE^2}=\\sqrt{(8-3\\sqrt{2})^2+(3\\sqrt{2})^2}=\\sqrt{(64-48\\sqrt{2}+18)+18}=\\sqrt{100-48\\sqrt{2}}$（勾股定理）", "点 $B$ 和点 $E$ 在点 $D$ 的两侧时（图二右），$BE=BD+DE=8+3\\sqrt{2}$，$AD=BE=8+3\\sqrt{2}$", "$AE=\\sqrt{AD^2+DE^2}=\\sqrt{(8+3\\sqrt{2})^2+(3\\sqrt{2})^2}=\\sqrt{(64+48\\sqrt{2}+18)+18}=\\sqrt{100+48\\sqrt{2}}$（勾股定理）"], why: "这时 $\\angle ADE=90^\\circ$，$AE$ 是 $\\mathrm{Rt}\\triangle ADE$ 的斜边，还是要先求 $AD$。" }],
  crux: 4, end: [5, "$\\therefore AE=\\sqrt{46}+3\\sqrt{2}$ 或 $AE=\\sqrt{46}-3\\sqrt{2}$"],
  pitfalls: ["第 (3) 问只画一种图，只写出一个答案。看到“直线”和“锐角为 $45^\\circ$”，要想到过点 $D$ 的直线有两条，每条直线又对应两种图，一共要画四种图。", "第 (2) 问只证 $AD=BE$，忘了证 $AD\\perp BE$。第 (1) 问有两个结论，都要证。"],
  summary: "两个等腰直角三角形共直角顶点，先证全等，得到相等且垂直的两条线段；位置不确定时，把每一种图都画出来。",
  stemIssue: "第 (3) 问给出的参考答案只有 $\\sqrt{46}+3\\sqrt{2}$ 和 $\\sqrt{46}-3\\sqrt{2}$，这两个值是点 $A$ 在直线 $DE$ 上的两种情况（图一）。按题目的原话，$AD\\perp DE$ 时，直线 $AD$ 与直线 $CD$ 相交所成的锐角也是 $45^\\circ$，这时 $AE=\\sqrt{100-48\\sqrt{2}}$ 或 $AE=\\sqrt{100+48\\sqrt{2}}$，也满足全部条件（图二）。参考答案少了图二的这两个值。",
  figures: [
    { svg: `<svg viewBox="0 0 460 270" xmlns="http://www.w3.org/2000/svg"><polygon points="28.0,28.9 28.0,212.0 211.1,212.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><path d="M28.0 204.0 L36.0 204.0 L36.0 212.0" fill="none" stroke="#1f2937" stroke-width="1.3"/><line x1="28.0" y1="212.0" x2="59.4" y2="160.9" stroke="#1f2937" stroke-width="1.6"/><line x1="28.0" y1="212.0" x2="79.1" y2="243.4" stroke="#1f2937" stroke-width="1.6"/><line x1="211.1" y1="212.0" x2="59.4" y2="160.9" stroke="#1f2937" stroke-width="1.2"/><line x1="59.4" y1="160.9" x2="79.1" y2="243.4" stroke="#16a34a" stroke-width="6" stroke-opacity="0.35"/><line x1="28.0" y1="28.9" x2="59.4" y2="160.9" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="211.1" y1="212.0" x2="79.1" y2="243.4" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><path d="M77.3 235.7 L85.0 233.8 L86.9 241.6" fill="none" stroke="#1f2937" stroke-width="1.3"/><circle cx="28.0" cy="28.9" r="2.2" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="25.0" y="20.9" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><circle cx="211.1" cy="212.0" r="2.2" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="221.1" y="228.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><circle cx="28.0" cy="212.0" r="2.2" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="17.0" y="220.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><circle cx="59.4" cy="160.9" r="2.2" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="72.4" y="158.9" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><circle cx="79.1" cy="243.4" r="2.2" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="81.1" y="262.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text><polygon points="314.0,62.1 314.0,185.0 436.9,185.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><path d="M314.0 177.0 L322.0 177.0 L322.0 185.0" fill="none" stroke="#1f2937" stroke-width="1.3"/><line x1="314.0" y1="185.0" x2="246.6" y2="210.2" stroke="#1f2937" stroke-width="1.6"/><line x1="314.0" y1="185.0" x2="288.8" y2="117.6" stroke="#1f2937" stroke-width="1.6"/><line x1="436.9" y1="185.0" x2="246.6" y2="210.2" stroke="#1f2937" stroke-width="1.2"/><line x1="246.6" y1="210.2" x2="288.8" y2="117.6" stroke="#16a34a" stroke-width="6" stroke-opacity="0.35"/><line x1="314.0" y1="62.1" x2="246.6" y2="210.2" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="436.9" y1="185.0" x2="288.8" y2="117.6" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><path d="M285.4 124.9 L292.7 128.2 L296.0 120.9" fill="none" stroke="#1f2937" stroke-width="1.3"/><circle cx="314.0" cy="62.1" r="2.2" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="320.0" y="55.1" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><circle cx="436.9" cy="185.0" r="2.2" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="445.9" y="179.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><circle cx="314.0" cy="185.0" r="2.2" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="301.0" y="182.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><circle cx="246.6" cy="210.2" r="2.2" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="240.6" y="228.2" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><circle cx="288.8" cy="117.6" r="2.2" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="276.8" y="115.6" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text></svg>`, caption: "图一：点 $A$ 在直线 $DE$ 上，$\\angle BED=90^\\circ$（左、右两图的比例不同）", legend: [{ color: "#e11d48", style: "dash", label: "$AD$，长为 $\\sqrt{46}$" }, { color: "#2563eb", style: "dash", label: "$BE$，长为 $\\sqrt{46}$" }, { color: "#16a34a", style: "solid", label: "$DE$（浅绿色粗线），长为 $3\\sqrt{2}$" }] },
    { svg: `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg"><polygon points="48.0,75.0 48.0,225.0 198.0,225.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><path d="M48.0 217.0 L56.0 217.0 L56.0 225.0" fill="none" stroke="#1f2937" stroke-width="1.3"/><line x1="48.0" y1="225.0" x2="17.4" y2="159.8" stroke="#1f2937" stroke-width="1.6"/><line x1="48.0" y1="225.0" x2="113.2" y2="194.4" stroke="#1f2937" stroke-width="1.6"/><line x1="48.0" y1="75.0" x2="113.2" y2="194.4" stroke="#1f2937" stroke-width="1.2"/><line x1="17.4" y1="159.8" x2="113.2" y2="194.4" stroke="#16a34a" stroke-width="6" stroke-opacity="0.35"/><line x1="48.0" y1="75.0" x2="17.4" y2="159.8" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="198.0" y1="225.0" x2="113.2" y2="194.4" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><path d="M20.1 152.3 L27.6 155.0 L24.9 162.5" fill="none" stroke="#1f2937" stroke-width="1.3"/><circle cx="48.0" cy="75.0" r="2.2" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="54.0" y="68.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><circle cx="198.0" cy="225.0" r="2.2" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="206.0" y="241.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><circle cx="48.0" cy="225.0" r="2.2" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="45.0" y="243.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><circle cx="17.4" cy="159.8" r="2.2" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="5.4" y="161.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><circle cx="113.2" cy="194.4" r="2.2" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="121.2" y="186.4" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text><polygon points="262.0,49.2 262.0,225.0 437.8,225.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><path d="M262.0 217.0 L270.0 217.0 L270.0 225.0" fill="none" stroke="#1f2937" stroke-width="1.3"/><line x1="262.0" y1="225.0" x2="304.7" y2="252.9" stroke="#1f2937" stroke-width="1.6"/><line x1="262.0" y1="225.0" x2="234.1" y2="267.7" stroke="#1f2937" stroke-width="1.6"/><line x1="262.0" y1="49.2" x2="234.1" y2="267.7" stroke="#1f2937" stroke-width="1.2"/><line x1="304.7" y1="252.9" x2="234.1" y2="267.7" stroke="#16a34a" stroke-width="6" stroke-opacity="0.35"/><line x1="262.0" y1="49.2" x2="304.7" y2="252.9" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="437.8" y1="225.0" x2="234.1" y2="267.7" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><path d="M303.1 245.1 L295.2 246.7 L296.9 254.5" fill="none" stroke="#1f2937" stroke-width="1.3"/><circle cx="262.0" cy="49.2" r="2.2" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="268.0" y="42.2" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><circle cx="437.8" cy="225.0" r="2.2" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="446.8" y="219.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><circle cx="262.0" cy="225.0" r="2.2" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="251.0" y="223.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><circle cx="304.7" cy="252.9" r="2.2" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="310.7" y="270.9" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><circle cx="234.1" cy="267.7" r="2.2" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="228.1" y="284.7" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text></svg>`, caption: "图二：$AD\\perp DE$，点 $B$ 在直线 $DE$ 上（左、右两图的比例不同）", legend: [{ color: "#e11d48", style: "dash", label: "$AD$，和 $BE$ 相等" }, { color: "#2563eb", style: "dash", label: "$BE$" }, { color: "#16a34a", style: "solid", label: "$DE$（浅绿色粗线），长为 $3\\sqrt{2}$" }] }] },

"25": { answer: "（1）$10$；（2）$y=2x-10$；（3）$E\\left(\\dfrac{16}{5},\\dfrac{12}{5}\\right)$；（4）存在，$P(5,6)$",
  keys: [
    { q: "矩形 OABC 的顶点 A(8, 0)，C(0, 6)", m: "得到 $OA=8$，$AB=OC=6$，点 $B$ 的坐标是 $(8,6)$。", at: [[1, "$\\therefore OA=8$，$AB=OC=6$，$\\angle OAB=90^\\circ$，$B(8,6)$"]] },
    { q: "沿直线 BD 折叠", m: "折叠前后的图形全等，对应边相等，对应角相等。", at: [[2, "$\\therefore BE=AB=6$，$DE=AD$，$\\angle BED=\\angle BAD=90^\\circ$（折叠的性质）"]] },
    { q: "点 A 落在对角线 OB 上的点 E 处", m: "点 $E$ 在 $OB$ 上，可以求出 $OE$，并且 $\\angle OED=90^\\circ$。", at: [[2, "$OE=OB-BE=10-6=4$"], [2, "$\\therefore\\angle OED=180^\\circ-90^\\circ=90^\\circ$"]] },
    { q: "点 Q 在线段 BD 上", m: "点 $Q$ 的纵坐标只能在 $0$ 到 $6$ 之间，用来舍去不合适的情况。", at: [[5, "点 $Q$ 在线段 $BD$ 上"], [6, "点 $Q$ 不在线段 $BD$ 上"]] },
    { q: "在线段 BC 上是否存在点 P", m: "$BC$ 上每个点的纵坐标都是 $6$。", at: [[5, "$2x-4=6$（点 $P$ 在 $BC$ 上，纵坐标是 $6$）"]] },
    { goal: true, q: "以点 D，E，P，Q 为顶点的四边形是平行四边形", m: "点的顺序没有定，按 $DQ$ 是边还是对角线分两种情况。" }],
  knowledge: [
    { name: "折叠的性质", content: "折叠前后的两个图形全等，对应边相等，对应角相等。折叠问题常设一条未知的边，再用勾股定理列方程。" },
    { name: "一次函数图象平行", content: "两条直线 $y=k_1x+b_1$ 和 $y=k_2x+b_2$ 平行时，$k_1=k_2$，$b_1\\ne b_2$。" },
    { name: "平行四边形的性质", content: "对边平行且相等；对角线互相平分，也就是两条对角线的中点是同一个点。" }],
  idea: "先由折叠求出 $OE$ 和 $OD$，得到点 $D$，再求直线 $BD$ 和点 $E$。第 (4) 问把 $DQ$ 分成“是边”和“是对角线”两种情况，每次都检查点是不是在线段上。",
  steps: [
    { title: "第 (1) 问：求 $OB$", work: ["$\\because$ 四边形 $OABC$ 是矩形，$A(8,0)$，$C(0,6)$", "$\\therefore OA=8$，$AB=OC=6$，$\\angle OAB=90^\\circ$，$B(8,6)$", "$OB=\\sqrt{OA^2+AB^2}=\\sqrt{8^2+6^2}=10$（勾股定理）"], why: "$OB$ 是 $\\mathrm{Rt}\\triangle OAB$ 的斜边，两条直角边都知道。" },
    { title: "第 (2) 问：求点 $D$", work: ["$\\because$ 点 $A$ 沿直线 $BD$ 折叠到点 $E$", "$\\therefore BE=AB=6$，$DE=AD$，$\\angle BED=\\angle BAD=90^\\circ$（折叠的性质）", "$OE=OB-BE=10-6=4$", "$\\because$ 点 $E$ 在 $OB$ 上，$\\therefore\\angle OED=180^\\circ-90^\\circ=90^\\circ$（平角的定义）", "设 $OD=x$，则 $DE=AD=8-x$", "$4^2+(8-x)^2=x^2$（在 $\\mathrm{Rt}\\triangle OED$ 中用勾股定理：$OE^2+DE^2=OD^2$）", "$16+64-16x+x^2=x^2$（去括号）", "$-16x=-80$（移项，合并同类项）", "$x=5$（两边都除以 $-16$）", "$\\therefore D(5,0)$"], why: "求直线 $BD$ 还缺点 $D$。折叠后 $DE=AD$，所以 $\\mathrm{Rt}\\triangle OED$ 的三条边都能用 $OD$ 表示。" },
    { title: "第 (2) 问：求直线 $BD$", work: ["设直线 $BD$ 的表达式是 $y=kx+b$", "把 $D(5,0)$，$B(8,6)$ 代入：$5k+b=0$，$8k+b=6$", "$3k=6$（第二个式子减第一个式子）", "$k=2$（两边都除以 $3$）", "$b=-5k=-5\\times2=-10$（由 $5k+b=0$ 得到）", "$\\therefore$ 直线 $BD$ 的表达式是 $y=2x-10$"], why: "两个点确定一条直线，把两个点的坐标代入就能求出 $k$ 和 $b$。" },
    { title: "第 (3) 问：求点 $E$", work: ["过点 $E$ 作 $EH\\perp x$ 轴于点 $H$（图一中绿色虚线）", "由第 (2) 问得 $OD=5$，$OE=4$，$DE=AD=8-5=3$", "$\\dfrac{1}{2}OD\\cdot EH=\\dfrac{1}{2}OE\\cdot DE$（都是 $\\mathrm{Rt}\\triangle OED$ 的面积）", "$EH=\\dfrac{OE\\cdot DE}{OD}=\\dfrac{4\\times3}{5}=\\dfrac{12}{5}$", "$OH=\\sqrt{OE^2-EH^2}=\\sqrt{4^2-\\left(\\dfrac{12}{5}\\right)^2}=\\dfrac{16}{5}$（在 $\\mathrm{Rt}\\triangle OEH$ 中用勾股定理）", "$\\therefore E\\left(\\dfrac{16}{5},\\dfrac{12}{5}\\right)$"], why: "求坐标就是求点到两条坐标轴的距离，所以作 $x$ 轴的垂线。$\\mathrm{Rt}\\triangle OED$ 三边都知道，用面积求高最快。" },
    { title: "第 (4) 问：$DQ$ 是边", work: ["这时 $EP\\parallel DQ$（平行四边形的对边平行），点 $D$，$Q$ 都在直线 $BD$ 上，$\\therefore EP\\parallel BD$", "设直线 $EP$ 的表达式是 $y=2x+n$（与直线 $y=2x-10$ 平行，$k$ 相等）", "把 $E\\left(\\dfrac{16}{5},\\dfrac{12}{5}\\right)$ 代入：$2\\times\\dfrac{16}{5}+n=\\dfrac{12}{5}$", "$n=\\dfrac{12}{5}-\\dfrac{32}{5}=-4$（移项）", "$2x-4=6$（点 $P$ 在 $BC$ 上，纵坐标是 $6$）", "$2x=10$（移项）", "$x=5$（两边都除以 $2$），$\\therefore P(5,6)$", "从 $E$ 到 $P$：向右 $5-\\dfrac{16}{5}=\\dfrac{9}{5}$，向上 $6-\\dfrac{12}{5}=\\dfrac{18}{5}$", "把 $D(5,0)$ 也向右 $\\dfrac{9}{5}$、向上 $\\dfrac{18}{5}$，得 $Q\\left(\\dfrac{34}{5},\\dfrac{18}{5}\\right)$（$DQ$ 与 $EP$ 平行且相等）", "$\\because2\\times\\dfrac{34}{5}-10=\\dfrac{18}{5}$，并且 $5<\\dfrac{34}{5}<8$，$\\therefore$ 点 $Q$ 在线段 $BD$ 上", "$\\therefore P(5,6)$ 符合要求"], why: "点 $D$ 和 $Q$ 都在直线 $BD$ 上，所以 $DQ$ 的方向是知道的，过点 $E$ 作 $BD$ 的平行线就能找到点 $P$。如果把点 $D$ 反过来向左、向下移，点 $Q$ 会到 $x$ 轴下方，不在线段 $BD$ 上，所以只有这一种移法。" },
    { title: "第 (4) 问：$DQ$ 是对角线", work: ["这时另一条对角线是 $EP$，$DQ$ 和 $EP$ 的中点是同一个点（平行四边形的对角线互相平分）", "设点 $Q$ 的纵坐标是 $y_Q$", "$\\dfrac{0+y_Q}{2}=\\dfrac{\\frac{12}{5}+6}{2}$（两个中点的纵坐标相等）", "$y_Q=\\dfrac{12}{5}+6=\\dfrac{42}{5}$（两边都乘 $2$）", "$\\because\\dfrac{42}{5}>6$，线段 $BD$ 上的点纵坐标最大是 $6$，$\\therefore$ 点 $Q$ 不在线段 $BD$ 上，这种情况舍去", "$\\therefore$ 存在点 $P$，坐标是 $(5,6)$"], why: "四个顶点的顺序没有规定，$DQ$ 也可能是对角线，要算出来才能判断行不行。" }],
  crux: 5, end: [6, "$\\therefore$ 存在点 $P$，坐标是 $(5,6)$"],
  check: "第 (3) 问换一种办法：直线 $OB$ 过 $B(8,6)$，表达式是 $y=\\dfrac{3}{4}x$。把 $x=\\dfrac{16}{5}$ 代入得 $y=\\dfrac{12}{5}$，点 $E$ 确实在 $OB$ 上。",
  pitfalls: ["第 (2) 问把 $\\triangle OED$ 的直角找成 $\\angle ODE$，方程就列错了。折叠前的直角是 $\\angle BAD$，折叠后变成 $\\angle BED$，所以 $\\triangle OED$ 的直角在点 $E$。", "第 (4) 问求出点 $P$ 就结束，没有检查点 $Q$ 在不在线段 $BD$ 上，会丢分。"],
  summary: "折叠题先找相等的边，再用勾股定理列方程；平行四边形存在问题，按一条线段是边或是对角线分类，最后检查点的范围。",
  figures: [
    { svg: `<svg viewBox="0 0 430 330" xmlns="http://www.w3.org/2000/svg"><line x1="15.2" y1="290.0" x2="387.6" y2="290.0" stroke="#1f2937" stroke-width="1.2"/><polygon points="387.6,290.0 379.6,293.2 379.6,286.8" fill="#1f2937"/><line x1="38.0" y1="312.8" x2="38.0" y2="20.2" stroke="#1f2937" stroke-width="1.2"/><polygon points="38.0,20.2 41.2,28.2 34.8,28.2" fill="#1f2937"/><polygon points="38.0,290.0 159.6,198.8 228.0,290.0" fill="#2563eb" fill-opacity="0.15" stroke="none"/><line x1="38.0" y1="62.0" x2="342.0" y2="62.0" stroke="#1f2937" stroke-width="1.6"/><line x1="342.0" y1="62.0" x2="342.0" y2="290.0" stroke="#1f2937" stroke-width="1.6"/><line x1="38.0" y1="290.0" x2="342.0" y2="62.0" stroke="#1f2937" stroke-width="1.6"/><line x1="342.0" y1="62.0" x2="228.0" y2="290.0" stroke="#1f2937" stroke-width="1.6"/><line x1="159.6" y1="198.8" x2="228.0" y2="290.0" stroke="#1f2937" stroke-width="1.6"/><line x1="159.6" y1="198.8" x2="159.6" y2="290.0" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="6 4"/><path d="M159.6 281.0 L168.6 281.0 L168.6 290.0" fill="none" stroke="#16a34a" stroke-width="1.3"/><path d="M152.4 204.2 L157.8 211.4 L165.0 206.0" fill="none" stroke="#1f2937" stroke-width="1.3"/><text x="28.0" y="306.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">O</text><text x="344.0" y="308.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="354.0" y="59.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="26.0" y="67.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="228.0" y="308.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="151.6" y="189.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text><text x="385.6" y="307.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">x</text><text x="51.0" y="29.2" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">y</text><text x="159.6" y="308.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">H</text></svg>`, caption: "图一：第 (2)(3) 问，折叠后 $BE=AB$，$DE=AD$，$\\angle OED=90^\\circ$", legend: [{ color: "#16a34a", style: "dash", label: "$EH\\perp x$ 轴，$EH$ 的长是点 $E$ 的纵坐标" }, { color: "#2563eb", style: "fill", label: "$\\mathrm{Rt}\\triangle OED$，用勾股定理求 $OD$，用面积求 $EH$" }] },
    { svg: `<svg viewBox="0 0 430 330" xmlns="http://www.w3.org/2000/svg"><line x1="15.2" y1="290.0" x2="387.6" y2="290.0" stroke="#1f2937" stroke-width="1.2"/><polygon points="387.6,290.0 379.6,293.2 379.6,286.8" fill="#1f2937"/><line x1="38.0" y1="312.8" x2="38.0" y2="20.2" stroke="#1f2937" stroke-width="1.2"/><polygon points="38.0,20.2 41.2,28.2 34.8,28.2" fill="#1f2937"/><polygon points="228.0,290.0 159.6,198.8 228.0,62.0 296.4,153.2" fill="#e11d48" fill-opacity="0.13" stroke="none"/><line x1="38.0" y1="62.0" x2="342.0" y2="62.0" stroke="#1f2937" stroke-width="1.6"/><line x1="342.0" y1="62.0" x2="342.0" y2="290.0" stroke="#1f2937" stroke-width="1.6"/><line x1="38.0" y1="290.0" x2="342.0" y2="62.0" stroke="#1f2937" stroke-width="1.6"/><line x1="342.0" y1="62.0" x2="228.0" y2="290.0" stroke="#1f2937" stroke-width="1.6"/><line x1="159.6" y1="198.8" x2="228.0" y2="290.0" stroke="#1f2937" stroke-width="1.6"/><line x1="159.6" y1="198.8" x2="228.0" y2="62.0" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="228.0" y1="62.0" x2="296.4" y2="153.2" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><circle cx="228.0" cy="62.0" r="2.6" fill="#e11d48" stroke="#e11d48" stroke-width="1.6"/><circle cx="296.4" cy="153.2" r="2.6" fill="#2563eb" stroke="#2563eb" stroke-width="1.6"/><text x="28.0" y="306.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">O</text><text x="344.0" y="308.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">A</text><text x="354.0" y="59.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">B</text><text x="26.0" y="67.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">C</text><text x="228.0" y="308.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">D</text><text x="151.6" y="189.8" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">E</text><text x="385.6" y="307.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">x</text><text x="51.0" y="29.2" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">y</text><text x="228.0" y="53.0" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">P</text><text x="309.4" y="161.2" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937">Q</text></svg>`, caption: "图二：第 (4) 问，$DQ$ 是边，四边形 $DEPQ$ 是平行四边形", legend: [{ color: "#e11d48", style: "dash", label: "$EP$，与 $BD$ 平行" }, { color: "#2563eb", style: "dash", label: "$PQ$，与 $DE$ 平行" }, { color: "#e11d48", style: "fill", label: "平行四边形 $DEPQ$" }] }] }
} };
