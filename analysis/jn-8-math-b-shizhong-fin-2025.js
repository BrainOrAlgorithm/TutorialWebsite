/* 2025年6月济南市市中区八年级（下）期末数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-8-math-b-shizhong-fin-2025"] = { q: {
"1": { answer: "C",
  keys: [
    { q: "既是轴对称图形又是中心对称图形", m: "两条要同时满足：对折以后两边重合，绕中心转 $180^\\circ$ 以后也和原图重合。", at: [[1, "四张图都是轴对称图形"], [2, "只有圆形玉璧是中心对称图形"]] },
    { q: "正面图片", m: "只看图片的整体形状，不考虑表面的花纹和残损。", at: [[1, "四件文物的整体形状"]] }],
  knowledge: [
    { name: "轴对称图形", content: "一个图形沿一条直线对折，直线两旁的部分能完全重合，这个图形就是轴对称图形。" },
    { name: "中心对称图形", content: "一个图形绕某一点旋转 $180^\\circ$，能和原来的图形完全重合，这个图形就是中心对称图形。判断时把图倒过来看，和原来一样才是。" }],
  idea: "先看哪些图能左右对折重合，再把这些图倒过来，看哪一张和原来一样。",
  steps: [
    { title: "看能不能对折重合", work: ["沿正中间的竖直直线对折，四件文物的整体形状左右两边都能重合。", "所以四张图都是轴对称图形。"], why: "轴对称这一条四张图都满足，分不出选项，要靠中心对称来分。" },
    { title: "倒过来看是不是和原图一样", work: ["圆形玉璧的外圈和内孔是圆心相同的两个圆，绕圆心旋转 $180^\\circ$ 后和原图重合。", "其余三件上端和下端的形状不同，倒过来就和原图不一样。", "所以只有圆形玉璧是中心对称图形。"], why: "旋转 $180^\\circ$ 就是上下、左右都颠倒，先比较上端和下端最快。" }],
  crux: 2, end: [2, "只有圆形玉璧是中心对称图形"],
  options: [
    { key: "A", correct: false, reason: "亚醜钺上面是窄柄，下面是宽刃。倒过来以后宽刃到了上面，不是中心对称图形。" },
    { key: "B", correct: false, reason: "青铜簋上面是敞开的口，下面是底座，两只耳垂向下方。倒过来以后和原图不重合，不是中心对称图形。" },
    { key: "C", correct: true, reason: "圆形玉璧对折能重合，旋转 $180^\\circ$ 也能重合。" },
    { key: "D", correct: false, reason: "蛋壳黑陶高柄杯上面是大杯口，下面是小底座。倒过来以后大杯口到了下面，不是中心对称图形。" }],
  pitfalls: ["只看左右对称就选，会觉得四个选项都对。题目要求两种对称同时满足。"],
  summary: "先对折，再倒过来看，两次都能和原图重合的才选。" },

"2": { answer: "D",
  keys: [
    { q: "x > y", m: "四个选项都是把 $x>y$ 的两边做同一种运算得到的，只要看不等号该不该变方向。", at: [[1, "$\\because x>y$"]] },
    { goal: true, q: "不等式成立", m: "找不等号方向写对的那一项。" }],
  knowledge: [
    { name: "不等式的基本性质", content: "两边都加（或减）同一个数，不等号方向不变；两边都乘（或除以）同一个正数，不等号方向不变；两边都乘（或除以）同一个负数，不等号方向改变。" }],
  idea: "看每个选项对 $x$ 和 $y$ 做了什么运算。只有乘或除以负数，不等号才变方向。",
  steps: [
    { title: "两边都乘负数", work: ["$\\because x>y$", "$\\therefore -\\dfrac{x}{2}<-\\dfrac{y}{2}$（不等式两边都乘 $-\\dfrac{1}{2}$，这是负数，不等号方向改变）"], why: "四个选项的不等号都是“$<$”，和已知的“$>$”相反，所以要找乘了负数的那一项。" }],
  end: [1, "$\\therefore -\\dfrac{x}{2}<-\\dfrac{y}{2}$"],
  options: [
    { key: "A", correct: false, reason: "两边都加 $2$，不等号方向不变，应是 $x+2>y+2$。" },
    { key: "B", correct: false, reason: "两边都减 $2$，不等号方向不变，应是 $x-2>y-2$。" },
    { key: "C", correct: false, reason: "两边都乘正数 $2$，不等号方向不变，应是 $2x>2y$。" },
    { key: "D", correct: true, reason: "两边都乘负数，不等号由“$>$”变成“$<$”，写对了。" }],
  check: "取 $x=4$，$y=2$ 代入：A 是 $6<4$，B 是 $2<0$，C 是 $8<4$，都不成立；D 是 $-2<-1$，成立。",
  pitfalls: ["看到减法就给不等号变方向。减去一个数时方向不变，乘或除以负数时才变。"],
  summary: "加减不变向，乘除正数不变向，乘除负数要变向。" },

"3": { answer: "C",
  keys: [
    { q: "从左到右的变形", m: "要看清方向：左边是变形前的式子，右边是变形后的式子。", at: [["A", "从左到右"]] },
    { q: "因式分解", m: "左边是多项式，右边整个是几个整式相乘，才叫因式分解。", at: [[1, "右边是 $a$ 与 $a+1$ 的积"], ["B", "不是几个整式的积"]] }],
  knowledge: [
    { name: "因式分解", content: "把一个多项式化成几个整式的积的形式，叫作因式分解。判断时看两点：左边是多项式，右边整体是几个整式相乘。" }],
  idea: "先看左边是不是多项式，再看右边是不是几个整式相乘。",
  steps: [
    { title: "检查选项 C 的左边和右边", work: ["左边 $a^2+a$ 是多项式（$a^2$ 与 $a$ 两个单项式的和）。", "$a^2+a=a\\cdot a+a\\cdot1=a(a+1)$（提公因式 $a$）", "右边是 $a$ 与 $a+1$ 的积，所以 C 是因式分解。"], why: "因式分解的结果必须是乘积，所以先找右边是乘积的选项，再检查左边。" }],
  end: [1, "$a^2+a=a\\cdot a+a\\cdot1=a(a+1)$"],
  options: [
    { key: "A", correct: false, reason: "从左到右是把乘积乘开，得到 $a^2-9$，这是整式乘法，方向正好相反。" },
    { key: "B", correct: false, reason: "右边 $x(x+1)-5$ 最后还要减 $5$，整个式子是差，不是几个整式的积。" },
    { key: "C", correct: true, reason: "左边是多项式，右边是两个整式相乘。" },
    { key: "D", correct: false, reason: "左边 $x^3y$ 是单项式，不是多项式，把它拆成几个字母相乘不叫因式分解。" }],
  pitfalls: ["看到右边有括号就选 B。括号外面还有“$-5$”，右边整体不是乘积。"],
  summary: "左边是多项式，右边是整式的积，两条都满足才是因式分解。" },

"4": { answer: "A",
  keys: [
    { q: "AB ⊥ BD", m: "$\\angle ABD=90^\\circ$，所以 $\\text{Rt}\\triangle ABD$ 的斜边是 $\\angle ABD$ 对着的边 $AD$。", at: [[1, "$\\because AB\\perp BD$"]] },
    { q: "CD ⊥ BD", m: "$\\angle CDB=90^\\circ$，所以 $\\text{Rt}\\triangle CDB$ 的斜边是 $\\angle CDB$ 对着的边 $CB$。", at: [[1, "$\\because CD\\perp BD$"]] },
    { q: "$BD$ 是两个三角形的公共边", src: "题图", m: "公共边 $BD$ 在两个三角形里都是直角边，“一条直角边相等”已经有了。", at: [[2, "$BD=DB$（公共边）"]] },
    { q: "“HL”", m: "HL 要求斜边相等，再加一条直角边相等。", at: [[2, "用 HL 还缺斜边相等"]] },
    { goal: true, q: "需要添加的条件", m: "看斜边和直角边中还缺哪一个。" }],
  knowledge: [
    { name: "直角三角形全等的判定（HL）", content: "斜边和一条直角边分别相等的两个直角三角形全等。H 表示斜边，L 表示直角边。" }],
  idea: "先找出两个直角三角形的斜边，再看已经有哪条直角边相等，缺什么就补什么。",
  steps: [
    { title: "找斜边", work: ["$\\because AB\\perp BD$", "$\\therefore\\angle ABD=90^\\circ$，$\\text{Rt}\\triangle ABD$ 的斜边是 $AD$（直角所对的边是斜边）", "$\\because CD\\perp BD$", "$\\therefore\\angle CDB=90^\\circ$，$\\text{Rt}\\triangle CDB$ 的斜边是 $CB$（直角所对的边是斜边）"], why: "HL 里的 H 是斜边，先认准斜边才知道该补哪两条边相等。" },
    { title: "看还缺什么", work: ["$BD=DB$（公共边），已经有一条直角边相等。", "用 HL 还缺斜边相等，所以添加 $AD=CB$。"], why: "图中两个三角形共用 $BD$，公共边相等不用另外给出。" }],
  crux: 1, end: [2, "$AD=CB$"],
  options: [
    { key: "A", correct: true, reason: "$AD$ 和 $CB$ 是两条斜边，加上公共直角边 $BD$，正好是 HL。" },
    { key: "B", correct: false, reason: "添加 $\\angle A=\\angle C$ 能证全等，但用的是 AAS（两角和其中一角的对边），不是 HL。" },
    { key: "C", correct: false, reason: "添加 $\\angle ADB=\\angle CBD$ 能证全等，但用的是 ASA（两角和它们的夹边），不是 HL。" },
    { key: "D", correct: false, reason: "$AB$ 和 $CD$ 都是直角边。添加 $AB=CD$ 后用的是 SAS（两边和它们的夹角），不是 HL。" }],
  pitfalls: ["只想着“能不能全等”，会觉得四项都行。题目指定用 HL，必须补斜边相等。"],
  summary: "用 HL 时先找直角对着的斜边，再找一条相等的直角边。" },

"5": { answer: "B",
  keys: [
    { q: "点 A，B 对应的刻度分别为 1，7", m: "$AB$ 的长是两个刻度的差，不是 $7$。", at: [[1, "$AB=7-1=6$"]] },
    { q: "∠ACB = 90°", m: "说明 $\\triangle ABC$ 是直角三角形，斜边是 $\\angle ACB$ 对着的边 $AB$。", at: [[2, "$\\because\\angle ACB=90^\\circ$"]] },
    { q: "点 D 为边 AB 的中点", m: "$CD$ 就是斜边 $AB$ 上的中线，长度是 $AB$ 的一半。", at: [[2, "点 $D$ 是 $AB$ 的中点"]] },
    { goal: true, q: "CD 的长", m: "先求 $AB$，再取一半。" }],
  knowledge: [
    { name: "直角三角形斜边上的中线", content: "直角三角形斜边上的中线等于斜边的一半。题目同时给出直角和斜边中点时用它。" }],
  idea: "先用刻度差求斜边 $AB$，再用斜边上的中线等于斜边的一半求 $CD$。",
  steps: [
    { title: "求斜边 $AB$", work: ["$AB=7-1=6$（cm）"], why: "点 $A$ 没有对着 $0$ 刻度，要用点 $B$ 的刻度减去点 $A$ 的刻度。" },
    { title: "求中线 $CD$", work: ["$\\because\\angle ACB=90^\\circ$，点 $D$ 是 $AB$ 的中点", "$\\therefore CD=\\dfrac{1}{2}AB$（直角三角形斜边上的中线等于斜边的一半）", "$CD=\\dfrac{1}{2}\\times6=3$（cm）"], why: "直角和斜边中点同时出现，提醒我们用斜边上的中线。" }],
  crux: 2, end: [2, "$CD=\\dfrac{1}{2}\\times6=3$"],
  options: [
    { key: "A", correct: false, reason: "把点 $B$ 的刻度 $7$ 当成了 $AB$ 的长，用 $7\\div2=3.5$ 算出来的。" },
    { key: "B", correct: true, reason: "斜边长 $6$ cm，中线是斜边的一半。" },
    { key: "C", correct: false, reason: "如果 $CD=4.5$ cm，斜边 $AB$ 就是 $9$ cm，和尺子上量出的 $6$ cm 不符。" },
    { key: "D", correct: false, reason: "$6$ cm 是斜边 $AB$ 的长，忘了取一半。" }],
  pitfalls: ["直接把右端刻度 $7$ 当作长度，会错选 A。物体左端没有对着 $0$ 刻度时，长度等于两端刻度的差。"],
  summary: "看到直角和斜边中点，就用“中线等于斜边的一半”。" },

"6": { answer: "D",
  keys: [
    { q: "x/(x - 3) = 2 - m/(3 - x)", m: "两个分母 $x-3$ 与 $3-x$ 互为相反数，先统一成 $x-3$。", at: [[1, "$3-x=-(x-3)$"]] },
    { q: "有增根", m: "增根让分母等于 $0$，同时又是去分母以后那个整式方程的根。", at: [[2, "$x-3=0$"], [3, "$3=2\\times(3-3)+m$"]] },
    { goal: true, q: "m 的值", m: "把增根代入整式方程，就能求出 $m$。" }],
  knowledge: [
    { name: "分式方程的增根", content: "去分母后得到的整式方程的根，如果使原方程的分母为 $0$，就是增根。求字母的值分三步：去分母，令分母为 $0$ 求出增根，把增根代入整式方程。" }],
  idea: "先去分母得到整式方程，再求出增根，最后把增根代入整式方程求 $m$。",
  steps: [
    { title: "去分母", work: ["$3-x=-(x-3)$", "所以 $-\\dfrac{m}{3-x}=\\dfrac{m}{x-3}$（两个负号抵消）", "原方程变为 $\\dfrac{x}{x-3}=2+\\dfrac{m}{x-3}$", "两边同乘 $x-3$，得 $x=2(x-3)+m$"], why: "增根是整式方程的根，所以要先把分式方程化成整式方程。" },
    { title: "求增根", work: ["$x-3=0$（增根使分母为 $0$）", "$x=3$"], why: "原方程的分母只有 $x-3$ 和 $3-x$，它们都在 $x=3$ 时等于 $0$。" },
    { title: "把增根代入整式方程", work: ["把 $x=3$ 代入 $x=2(x-3)+m$：", "$3=2\\times(3-3)+m$", "$3=0+m$", "$m=3$"], why: "不能代入原方程，因为 $x=3$ 时原方程的分母是 $0$，没有意义。" }],
  crux: 3, end: [3, "$m=3$"],
  options: [
    { key: "A", correct: false, reason: "把 $m=-1$ 代入 $x=2(x-3)+m$，解得 $x=7$。$x=7$ 时分母不为 $0$，不是增根。" },
    { key: "B", correct: false, reason: "把 $m=1$ 代入 $x=2(x-3)+m$，解得 $x=5$。$x=5$ 时分母不为 $0$，不是增根。" },
    { key: "C", correct: false, reason: "去分母时忘了 $3-x$ 与 $x-3$ 差一个负号，写成 $x=2(x-3)-m$，才会得到 $m=-3$。" },
    { key: "D", correct: true, reason: "当 $m=3$ 时，整式方程的根是 $x=3$，正好使分母为 $0$。" }],
  pitfalls: ["去分母时不变号，会错得 $m=-3$。分母是 $3-x$ 时，先改写成 $-(x-3)$ 再乘。", "去分母时整数 $2$ 忘了乘 $x-3$，整式方程就错了。"],
  summary: "增根问题：先去分母，再令分母为 $0$，最后代入整式方程求字母。" },

"7": { answer: "D",
  keys: [
    { q: "正八边形", m: "有 $8$ 个内角，而且 $8$ 个内角都相等。", at: [[1, "$(8-2)\\times180^\\circ=1080^\\circ$"], [2, "$1080^\\circ\\div8=135^\\circ$"]] },
    { goal: true, q: "一个内角", m: "用内角和除以 $8$。" }],
  knowledge: [
    { name: "多边形的内角和", content: "$n$ 边形的内角和等于 $(n-2)\\times180^\\circ$，$n$ 表示边数。正多边形每个内角都相等，用内角和除以 $n$ 就得到一个内角。" }],
  idea: "先求八边形的内角和，再平均分给 $8$ 个内角。",
  steps: [
    { title: "求内角和", work: ["$(8-2)\\times180^\\circ=1080^\\circ$（多边形内角和公式，边数 $n=8$）"], why: "题目问内角，先想到内角和公式。" },
    { title: "求一个内角", work: ["$1080^\\circ\\div8=135^\\circ$（正八边形的 $8$ 个内角都相等）"], why: "“正”字说明所有内角相等，可以平均分。" }],
  crux: 1, end: [2, "$1080^\\circ\\div8=135^\\circ$"],
  options: [
    { key: "A", correct: false, reason: "$45^\\circ$ 是正八边形一个外角的度数，由 $360^\\circ\\div8$ 得到，不是内角。" },
    { key: "B", correct: false, reason: "$60^\\circ$ 是正三角形一个内角的度数。" },
    { key: "C", correct: false, reason: "$110^\\circ\\times8=880^\\circ$，不等于八边形的内角和 $1080^\\circ$。" },
    { key: "D", correct: true, reason: "内角和 $1080^\\circ$ 平均分成 $8$ 份，每份是 $135^\\circ$。" }],
  check: "用外角验：一个外角是 $360^\\circ\\div8=45^\\circ$，内角是 $180^\\circ-45^\\circ=135^\\circ$，结果相同。",
  pitfalls: ["把外角 $45^\\circ$ 当成内角，会错选 A。内角和外角相加等于 $180^\\circ$。"],
  summary: "求正多边形的内角：内角和除以边数，或者用 $180^\\circ$ 减去一个外角。" },

"8": { answer: "B",
  keys: [
    { q: "喷泉边缘到空地边界的距离为 3 m", m: "喷泉的左右两边（上下两边）各有 $3$ m，求边长时要加两个 $3$。", at: [[1, "$3+2x+3=2x+6$"]] },
    { q: "四个四分之一圆形的水池", m: "四个 $\\dfrac{1}{4}$ 圆合起来正好是一个完整的圆。", at: [[2, "$4\\times\\dfrac{1}{4}\\pi x^2=\\pi x^2$"]] },
    { q: "喷泉和水池的半径都相同", m: "喷泉的半径也是 $x$ m，面积也是 $\\pi x^2$。", at: [[2, "喷泉的面积是 $\\pi x^2$"]] },
    { q: "种植花草的区域的面积为 60 m²", m: "正方形面积减去喷泉和水池的面积，等于 $60$。", at: [[3, "$(2x+6)^2-2\\pi x^2=60$"]] },
    { goal: true, q: "可列出方程", m: "只列方程，不用解。" }],
  knowledge: [
    { name: "正方形和圆的面积", content: "正方形的面积等于边长的平方；圆的面积 $=\\pi r^2$，$r$ 表示圆的半径。" }],
  idea: "先用 $x$ 表示正方形的边长，再算喷泉和水池共占多少面积，最后用“正方形面积减去圆的面积等于花草面积”列方程。",
  steps: [
    { title: "表示正方形的边长", work: ["喷泉的直径是 $2x$ m。", "边长为 $3+2x+3=2x+6$（m）"], why: "从左边界横着穿过喷泉中心走到右边界，依次经过 $3$ m、喷泉的直径、$3$ m。" },
    { title: "表示喷泉和水池的面积", work: ["喷泉的面积是 $\\pi x^2$ m²。", "四个水池的面积和是 $4\\times\\dfrac{1}{4}\\pi x^2=\\pi x^2$（m²）", "一共是 $\\pi x^2+\\pi x^2=2\\pi x^2$（m²）"], why: "花草种在剩下的地方，要先知道被占掉多少。" },
    { title: "列方程", work: ["$(2x+6)^2-2\\pi x^2=60$（正方形面积 $-$ 喷泉和水池的面积 $=$ 花草面积）"] }],
  crux: 1, end: [3, "$(2x+6)^2-2\\pi x^2=60$"],
  options: [
    { key: "A", correct: false, reason: "边长写成 $x+6$，只算了喷泉的一个半径，应该算直径 $2x$。" },
    { key: "B", correct: true, reason: "边长是 $2x+6$，喷泉和四个水池共占 $2\\pi x^2$，都写对了。" },
    { key: "C", correct: false, reason: "边长写成 $2x+3$，只加了一边的 $3$ m，另一边的 $3$ m 漏掉了。" },
    { key: "D", correct: false, reason: "只减了一个圆的面积 $\\pi x^2$，喷泉和四个水池应该一共减 $2\\pi x^2$。" }],
  pitfalls: ["把 $x$ 当成直径，或者只加一个 $3$，正方形的边长就错了。"],
  summary: "求剩余部分的面积：整个图形的面积减去被占的面积，先把边长表示正确。" },

"9": { answer: "A",
  keys: [
    { q: "∠B = 30°", m: "旋转后 $\\angle B$ 对应 $\\angle E$，所以 $\\angle E$ 也是 $30^\\circ$。", at: [[1, "$\\angle E=\\angle B=30^\\circ$"], [2, "$\\angle BHC=180^\\circ-30^\\circ-60^\\circ=90^\\circ$"]] },
    { q: "绕点 C 顺时针旋转 60°", m: "对应点和点 $C$ 连线的夹角都是 $60^\\circ$：$\\angle BCE=\\angle ACD=60^\\circ$。", at: [[1, "$\\therefore\\angle BCE=\\angle ACD=60^\\circ$"]] },
    { q: "得到 △DEC", m: "旋转前后的图形全等，对应边相等，对应角相等。", at: [[1, "$DE=AB$"]] },
    { q: "不一定正确", m: "要找推不出来的那一项，能证明的三项都不是答案。", at: [[4, "$AC\\parallel DE$ 不一定成立"]] }],
  knowledge: [
    { name: "旋转的性质", content: "旋转前后的两个图形全等；对应点与旋转中心的连线所成的角都等于旋转角。" },
    { name: "三角形内角和定理", content: "三角形三个内角的和等于 $180^\\circ$。" }],
  idea: "先写出旋转能得到的角和边，再求 $BF$ 与 $CE$ 的夹角和 $\\angle EFB$。能推出的结论去掉，剩下的就是不一定正确的。",
  steps: [
    { title: "由旋转写出相等的边和角", work: ["$\\because\\triangle ABC$ 绕点 $C$ 旋转 $60^\\circ$ 得到 $\\triangle DEC$", "$\\therefore\\angle BCE=\\angle ACD=60^\\circ$（对应点与旋转中心连线的夹角等于旋转角）", "$DE=AB$（旋转前后对应边相等）", "$\\angle E=\\angle B=30^\\circ$（旋转前后对应角相等）"], why: "题目给了旋转，先把旋转角和相等的边、角都写出来。" },
    { title: "判断 $BF$ 与 $CE$ 是否垂直", work: ["把 $BF$ 与 $CE$ 的交点记为 $H$（原图没有标字母）。", "在 $\\triangle BCH$ 中，$\\angle B=30^\\circ$，$\\angle BCH=\\angle BCE=60^\\circ$", "$\\angle BHC=180^\\circ-30^\\circ-60^\\circ=90^\\circ$（三角形内角和定理）", "$\\therefore BF\\perp CE$（垂直的定义）"], why: "$30^\\circ$ 和 $60^\\circ$ 在同一个三角形里，第三个角就是 $90^\\circ$。" },
    { title: "求 $\\angle EFB$", work: ["$\\because BF\\perp CE$", "$\\therefore\\angle EHF=90^\\circ$（垂直的定义）", "在 $\\triangle EFH$ 中，$\\angle EHF=90^\\circ$，$\\angle E=30^\\circ$", "$\\angle EFH=180^\\circ-90^\\circ-30^\\circ=60^\\circ$（三角形内角和定理）", "$\\angle EFB=\\angle EFH=60^\\circ$（点 $H$ 在 $BF$ 上，这两个记号是同一个角）", "$\\therefore\\angle ACD=\\angle EFB$（都等于 $60^\\circ$）"], why: "$\\angle EFB$ 在 $\\triangle EFH$ 里，这个三角形的另外两个角都已经知道，用内角和就能求。" },
    { title: "检查 $AC\\parallel DE$", work: ["如果 $AC\\parallel DE$，那么 $\\angle ACE=\\angle E=30^\\circ$（两直线平行，内错角相等）。", "这时 $\\angle ACB=\\angle BCE-\\angle ACE=60^\\circ-30^\\circ=30^\\circ$。", "题目没有说 $\\angle ACB=30^\\circ$，所以 $AC\\parallel DE$ 不一定成立。"], why: "要说明一个结论不一定正确，就看它成立时需要什么条件，再看题目给没给。" }],
  crux: 2, end: [4, "$AC\\parallel DE$ 不一定成立"],
  options: [
    { key: "A", correct: false, reason: "只有 $\\angle ACB$ 恰好等于 $30^\\circ$ 时才平行，题目没有给这个条件。" },
    { key: "B", correct: true, reason: "$\\angle ACD$ 是旋转角，等于 $60^\\circ$；第 3 步求出 $\\angle EFB$ 也是 $60^\\circ$。" },
    { key: "C", correct: true, reason: "$AB$ 与 $DE$ 是旋转前后的对应边，一定相等。" },
    { key: "D", correct: true, reason: "第 2 步求出 $BF$ 与 $CE$ 的夹角是 $90^\\circ$，一定垂直。" }],
  pitfalls: ["看图觉得 $AC$ 和 $DE$ 差不多平行，就认为 A 一定对。图上看着像不能当理由，要能推出来才算。"],
  summary: "旋转题先写对应边、对应角、旋转角，再放进三角形里算角。" },

"10": { answer: "B",
  keys: [
    { q: "若 a + b + c = 0", m: "$a+b+c$ 正好是把 $x=1$ 代入 $ax^2+bx+c$ 的结果，所以 $1$ 是方程的根。", at: [[1, "$a\\times1^2+b\\times1+c=a+b+c=0$"]] },
    { q: "方程 ax² + c = 0 有两个不相等的实根", m: "这个方程没有一次项，它的判别式是 $-4ac$，所以 $-4ac>0$。", at: [[2, "$-4ac>0$"]] },
    { q: "c 是方程 ax² + bx + c = 0 的一个根", m: "把 $x=c$ 代入方程。注意 $c$ 可能等于 $0$，两边不能随便除以 $c$。", at: [[3, "$ac^2+bc+c=0$"]] },
    { q: "两个实数根分别为 4，-3", m: "把④的第二个方程化成第一个方程的样子，让 $x-1$ 占原来 $x$ 的位置，再用这两个根。", at: [[4, "$x-1=4$ 或 $x-1=-3$"]] },
    { goal: true, q: "正确结论的个数", m: "四个结论逐个判断，再数个数。" }],
  knowledge: [
    { name: "根的判别式", content: "方程 $ax^2+bx+c=0$（$a\\ne0$）中，$b^2-4ac>0$ 时有两个不相等的实数根，$b^2-4ac=0$ 时有两个相等的实数根，$b^2-4ac<0$ 时没有实数根。反过来也成立。" },
    { name: "方程的根", content: "把根代入方程，左右两边相等。题目说“某数是方程的根”，就把这个数代入。" }],
  idea: "①看 $x=1$ 是不是根；②比较两个方程的判别式；③代入 $x=c$ 再分解因式；④把第二个方程改写成关于 $x-1$ 的方程。",
  steps: [
    { title: "判断①", work: ["把 $x=1$ 代入 $ax^2+bx+c$，得 $a\\times1^2+b\\times1+c=a+b+c=0$", "所以 $x=1$ 是方程的根，方程有实数根。", "$\\therefore b^2-4ac\\ge0$（方程有实数根，判别式不小于 $0$），①正确。"], why: "看到 $a+b+c$，就想到 $x=1$ 时的值。" },
    { title: "判断②", work: ["方程 $ax^2+c=0$ 的一次项系数是 $0$，判别式为 $0^2-4ac=-4ac$", "$-4ac>0$（方程 $ax^2+c=0$ 有两个不相等的实根）", "又 $b^2\\ge0$（任何实数的平方都不小于 $0$）", "$\\therefore b^2-4ac>0$，方程 $ax^2+bx+c=0$ 有两个不相等的实根，②正确。"], why: "两个方程的 $a$、$c$ 相同，判别式只差一个 $b^2$。" },
    { title: "判断③", work: ["把 $x=c$ 代入方程，得 $ac^2+bc+c=0$", "提公因式 $c$，得 $c(ac+b+1)=0$", "所以 $c=0$ 或 $ac+b+1=0$。", "当 $c=0$ 时，$ac+b+1=b+1$，只要 $b\\ne-1$，$b+1$ 就不等于 $0$，③错误。"], why: "“一定有”三个字提醒我们检查 $c=0$ 这种特殊情况。" },
    { title: "判断④", work: ["④的第二个方程（下面叫新方程）是 $ax^2-(2a-b)x+a-b+c=0$", "去括号，得 $ax^2-2ax+bx+a-b+c=0$", "把含 $a$ 的项、含 $b$ 的项分别放在一起，得 $a(x^2-2x+1)+b(x-1)+c=0$", "即 $a(x-1)^2+b(x-1)+c=0$（完全平方公式）", "原方程的根是 $4$ 和 $-3$，所以 $x-1=4$ 或 $x-1=-3$", "$x=5$ 或 $x=-2$，不是 $3$ 和 $-4$，④错误。"], why: "新方程的系数都由 $a$、$b$、$c$ 组成，把它凑成原方程的样子，就能直接用原方程的根。" },
    { title: "数个数", work: ["正确的是①②，共 $2$ 个。"] }],
  crux: 4, end: [5, "共 $2$ 个"],
  options: [
    { key: "A", correct: false, reason: "①和②都能证明正确，不止 $1$ 个。" },
    { key: "B", correct: true, reason: "正确的只有①②。" },
    { key: "C", correct: false, reason: "多半是把③也算对了：在 $c(ac+b+1)=0$ 两边直接除以 $c$，漏掉了 $c=0$。" },
    { key: "D", correct: false, reason: "③漏了 $c=0$ 的情况；④的两根应由 $4$ 和 $-3$ 各加 $1$ 得到，题目写成了各减 $1$。" }],
  check: "举例验③：方程 $x^2+x=0$ 中 $a=1$，$b=1$，$c=0$，$0$ 是它的根，但 $ac+b+1=2$，不等于 $0$。举例验④：方程 $x^2-x-12=0$ 的两根是 $4$ 和 $-3$，这时新方程是 $x^2-3x-10=0$，两根是 $5$ 和 $-2$。",
  pitfalls: ["等式两边同时除以 $c$ 时不考虑 $c=0$，会把③判成正确。", "由 $x-1=4$ 求 $x$ 时要加 $1$，算成减 $1$ 就会把④判成正确。"],
  summary: "“一定”“必有”的结论要检查特殊值 $0$；系数复杂的新方程，先凑成原方程的样子。" },

"11": { answer: "$a(a+7)$",
  keys: [
    { q: "a² + 7a", m: "两项 $a^2$ 和 $7a$ 里都有字母 $a$，$a$ 就是公因式。", at: [[1, "$a^2+7a=a\\cdot a+7\\cdot a$"]] },
    { goal: true, q: "分解因式", m: "结果要写成几个整式相乘。" }],
  knowledge: [
    { name: "提公因式法", content: "$ma+mb=m(a+b)$。多项式各项都含有的因式 $m$ 叫公因式，把公因式提到括号外面。分解因式时先看有没有公因式。" }],
  idea: "找出两项都有的 $a$，提到括号外面。",
  steps: [
    { title: "提公因式 $a$", work: ["$a^2+7a=a\\cdot a+7\\cdot a$", "$=a(a+7)$（提公因式）"], why: "把每一项写成“$a$ 乘什么”，括号里该留什么就看清楚了。" }],
  end: [1, "$=a(a+7)$"],
  check: "乘回去：$a(a+7)=a^2+7a$，和原式相同。",
  pitfalls: ["写成 $a(a+7a)$。第二项提出 $a$ 以后只剩 $7$，不能再留 $a$。"],
  summary: "分解因式先找公因式，提出来以后再乘回去检查。" },

"12": { answer: "$-2$",
  keys: [
    { q: "(x + 2)/(x - 1)", m: "分子是 $x+2$，分母是 $x-1$。", at: [[1, "$x+2=0$"], [2, "$x-1=-2-1=-3$"]] },
    { q: "值为零", m: "分子等于 $0$，而且分母不等于 $0$，两条都要检查。", at: [[1, "$x+2=0$"], [2, "分母不为 $0$"]] },
    { goal: true, q: "x 的值", m: "由分子等于 $0$ 求出 $x$，再检查分母。" }],
  knowledge: [
    { name: "分式的值为零", content: "分式 $\\dfrac{A}{B}=0$ 的条件是 $A=0$ 且 $B\\ne0$。" }],
  idea: "先令分子等于 $0$ 求 $x$，再代入分母看是不是 $0$。",
  steps: [
    { title: "令分子为 $0$", work: ["$x+2=0$", "$x=-2$"], why: "$0$ 除以一个不为 $0$ 的数才等于 $0$，所以先让分子等于 $0$。" },
    { title: "检查分母", work: ["当 $x=-2$ 时，$x-1=-2-1=-3$，分母不为 $0$。", "所以 $x=-2$ 符合要求。"], why: "分母是 $0$ 时分式没有意义，必须检查。" }],
  crux: 1, end: [1, "$x=-2$"],
  pitfalls: ["让分母等于 $0$，得到 $x=1$。$x=1$ 时分式没有意义，值不是 $0$。"],
  summary: "分式值为零：分子为 $0$，分母不为 $0$。" },

"13": { answer: "$x<-1$",
  keys: [
    { q: "两条直线的交点是 $(-1,-2)$", src: "题图", m: "交点处两个 $y$ 值相等，交点的横坐标 $-1$ 就是解集的分界。", at: [[1, "交点是 $(-1,-2)$"]] },
    { q: "k₁x + b > k₂x", m: "左边是直线 $l_1$ 的 $y$ 值，右边是直线 $l_2$ 的 $y$ 值，要找 $l_1$ 在 $l_2$ 上方的部分。", at: [[2, "$l_1$ 在 $l_2$ 的上方"]] },
    { goal: true, q: "解集", m: "写出满足条件的 $x$ 的范围。" }],
  knowledge: [
    { name: "用图象解不等式", content: "同一个 $x$，哪条直线在上方，哪条直线的 $y$ 值就大。解集写的是 $x$ 的范围，分界点是交点的横坐标。" }],
  idea: "先找交点的横坐标，再看交点的哪一侧是 $l_1$ 在上方。",
  steps: [
    { title: "找分界", work: ["$l_1$ 与 $l_2$ 的交点是 $(-1,-2)$。", "当 $x=-1$ 时，$k_1x+b=k_2x$，都等于 $-2$。"], why: "两条直线只有在交点处一样高，过了交点，谁高谁低才会交换。" },
    { title: "看哪一侧 $l_1$ 更高", work: ["在交点的左侧，也就是 $x<-1$ 时，$l_1$ 在 $l_2$ 的上方。", "所以 $k_1x+b>k_2x$ 的解集是 $x<-1$。"], why: "“$>$”要求 $l_1$ 的 $y$ 值大，在图上就是 $l_1$ 的位置高。" }],
  crux: 2, end: [2, "$x<-1$"],
  check: "取 $x=0$（在交点右侧）：$l_2$ 过原点，$y$ 值是 $0$；图中 $l_1$ 与 $y$ 轴的交点在原点下方，$y$ 值小于 $0$。这时 $l_1$ 更低，不等式不成立，所以解集不在右侧。",
  pitfalls: ["把交点的纵坐标 $-2$ 当成分界，写成 $x<-2$。解集是 $x$ 的范围，要用横坐标 $-1$。", "认错两条直线会把方向写反。过原点的那条是 $l_2$：$y=k_2x$。"],
  summary: "先看交点的横坐标，再看哪条直线在上方。" },

"14": { answer: "$2\\sqrt{2}$",
  keys: [
    { q: "作射线 AP", m: "第一组作图是作角平分线，所以 $AP$ 平分 $\\angle MAN$。", at: [[1, "$AP$ 平分 $\\angle MAN$"], [2, "$\\angle MAN=2\\angle FAQ=2\\times22.5^\\circ=45^\\circ$"]] },
    { q: "作直线 DE", m: "第二组作图是作垂直平分线，所以 $DE$ 垂直平分 $AB$。", at: [[1, "$DE$ 垂直平分 $AB$"]] },
    { q: "AB = 4", m: "$F$ 是 $AB$ 的中点，能求出 $AF$。", at: [[1, "$AF=\\dfrac{1}{2}AB=\\dfrac{1}{2}\\times4=2$"]] },
    { q: "∠PQE = 67.5°", m: "$\\angle AQF$ 是 $\\angle PQE$ 的对顶角，把 $67.5^\\circ$ 搬到 $\\triangle AFQ$ 里用。", at: [[2, "$\\angle AQF=\\angle PQE=67.5^\\circ$"]] },
    { goal: true, q: "AH 的长", m: "$AH$ 是 $\\text{Rt}\\triangle AFH$ 的斜边，先求直角边和锐角。" }],
  knowledge: [
    { name: "尺规作角平分线", content: "以角的顶点为圆心画弧交两边，再以两个交点为圆心、同样长为半径画弧相交，顶点与这个交点的连线平分这个角。" },
    { name: "尺规作垂直平分线", content: "以线段两端点为圆心、同样长（大于线段的一半）为半径画弧，过两个交点的直线垂直平分这条线段。" },
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。" }],
  idea: "先看懂两组作图各得到什么，再求 $\\angle MAN$，最后在 $\\text{Rt}\\triangle AFH$ 里求 $AH$。",
  steps: [
    { title: "读懂两组作图", work: ["由第一组作图（画出射线 $AP$ 的那几条弧），$AP$ 平分 $\\angle MAN$。", "由第二组作图（画出直线 $DE$ 的那几条弧），$DE$ 垂直平分 $AB$，点 $F$ 是垂足。", "$\\therefore\\angle AFQ=90^\\circ$（垂直的定义）", "$AF=\\dfrac{1}{2}AB=\\dfrac{1}{2}\\times4=2$（$F$ 是 $AB$ 的中点）"], why: "题目没有直接给角平分线和垂直平分线，要从画弧的过程认出来。" },
    { title: "求 $\\angle MAN$", work: ["$\\angle AQF=\\angle PQE=67.5^\\circ$（对顶角相等）", "$\\angle FAQ=90^\\circ-67.5^\\circ=22.5^\\circ$（直角三角形两个锐角的和是 $90^\\circ$）", "$\\angle MAN=2\\angle FAQ=2\\times22.5^\\circ=45^\\circ$（$AP$ 平分 $\\angle MAN$）"], why: "$67.5^\\circ$ 的角不在直角三角形里，用对顶角把它换进 $\\text{Rt}\\triangle AFQ$。" },
    { title: "求 $AH$", work: ["在 $\\text{Rt}\\triangle AFH$ 中，$\\angle AFH=90^\\circ$，$\\angle FAH=\\angle MAN=45^\\circ$", "$\\therefore\\angle AHF=90^\\circ-45^\\circ=45^\\circ$（直角三角形两个锐角的和是 $90^\\circ$）", "$\\therefore FH=AF=2$（等角对等边）", "$AH=\\sqrt{AF^2+FH^2}=\\sqrt{2^2+2^2}=\\sqrt{8}=2\\sqrt{2}$（勾股定理）"], why: "有 $45^\\circ$ 角的直角三角形是等腰直角三角形，知道一条直角边就能求斜边。" }],
  crux: 2, end: [3, "$AH=\\sqrt{AF^2+FH^2}=\\sqrt{2^2+2^2}=\\sqrt{8}=2\\sqrt{2}$"],
  pitfalls: ["把 $\\angle FAQ=22.5^\\circ$ 当成 $\\angle MAN$，忘了乘 $2$，后面就得不到等腰直角三角形。", "把 $AF$ 当成 $4$。$F$ 是 $AB$ 的中点，$AF$ 只有 $2$。"],
  summary: "尺规作图题先把作图翻译成角平分线或垂直平分线，再按普通几何题求。" },

"15": { answer: "$\\dfrac{\\sqrt{21}}{7}$",
  keys: [
    { q: "菱形 ABCD 的边长为 4", m: "对角线 $BD$ 平分 $\\angle ABC$，对边 $AD\\parallel BC$，而且 $BC=4$。", at: [[1, "$\\because$ 四边形 $ABCD$ 是菱形"], [2, "$C(4,0)$"]] },
    { q: "∠ABC = 60°", m: "平分后两个角都是 $30^\\circ$，还能求点 $E$ 的坐标。", at: [[1, "$\\therefore\\angle ABD=\\angle DBC=\\dfrac{1}{2}\\times60^\\circ=30^\\circ$"], [2, "$\\angle BEK=90^\\circ-60^\\circ=30^\\circ$"]] },
    { q: "EF ∥ AD", m: "$EF$ 也平行于 $BC$，能推出 $EF=BE$。", at: [[1, "$\\because EF\\parallel AD$，$AD\\parallel BC$"]] },
    { q: "点 G 是 CE 的中点", m: "$G$ 的坐标是 $C$、$E$ 两点坐标的平均数。", at: [[2, "$G\\left(\\dfrac{2a+4}{2},\\dfrac{2\\sqrt{3}a+0}{2}\\right)$"]] },
    { goal: true, q: "线段 FG 的最小值", m: "用一个字母表示 $FG^2$，再配方看最小是多少。" }],
  knowledge: [
    { name: "菱形的性质", content: "菱形四条边相等，对边平行，每条对角线平分一组对角。" },
    { name: "线段中点的坐标", content: "两个端点的横坐标相加除以 $2$，是中点的横坐标；纵坐标相加除以 $2$，是中点的纵坐标。" },
    { name: "用配方求最小值", content: "把式子写成 $k(a-h)^2+m$（$k>0$）。平方不小于 $0$，所以 $a=h$ 时式子最小，最小值是 $m$。" }],
  idea: "点 $E$ 一动，$F$、$G$ 都跟着动。先证 $EF=BE$，再用同一个字母 $a$ 写出 $F$、$G$ 的坐标，用勾股定理表示 $FG^2$，最后配方。",
  steps: [
    { title: "证明 $EF=BE$", work: ["$\\because$ 四边形 $ABCD$ 是菱形", "$\\therefore\\angle ABD=\\angle DBC=\\dfrac{1}{2}\\times60^\\circ=30^\\circ$（菱形的对角线平分一组对角）", "$\\because EF\\parallel AD$，$AD\\parallel BC$", "$\\therefore EF\\parallel BC$（平行于同一条直线的两条直线平行）", "$\\therefore\\angle EFB=\\angle DBC=30^\\circ$（两直线平行，内错角相等）", "$\\therefore\\angle EFB=\\angle ABD$", "$\\therefore EF=BE$（等角对等边）"], why: "角平分线遇到平行线，常常会出现等腰三角形。" },
    { title: "用同一个字母写坐标", work: ["以 $B$ 为原点，$BC$ 所在直线为 $x$ 轴建立坐标系，则 $C(4,0)$。", "设 $BE=4a$（$0<a\\le1$），则 $EF=4a$。", "过点 $E$ 作 $EK\\perp BC$ 于点 $K$（图中蓝色虚线），$\\angle BEK=90^\\circ-60^\\circ=30^\\circ$。", "$BK=\\dfrac{1}{2}BE=2a$（$30^\\circ$ 角所对的直角边等于斜边的一半）", "$EK=\\sqrt{(4a)^2-(2a)^2}=2\\sqrt{3}a$（勾股定理）", "所以 $E(2a,2\\sqrt{3}a)$。", "$EF\\parallel BC$ 且 $EF=4a$，说明点 $F$ 和点 $E$ 一样高，在点 $E$ 右边 $4a$ 处，所以 $F(2a+4a,2\\sqrt{3}a)$，即 $F(6a,2\\sqrt{3}a)$。", "$G$ 是 $CE$ 的中点，所以 $G\\left(\\dfrac{2a+4}{2},\\dfrac{2\\sqrt{3}a+0}{2}\\right)$，即 $G(a+2,\\sqrt{3}a)$。"], why: "设 $BE=4a$ 而不设 $BE=a$，是因为后面要取两次一半，这样不会出现分数。" },
    { title: "用勾股定理表示 $FG^2$", work: ["过点 $G$ 画水平线，过点 $F$ 画竖直线，两线相交于点 $T$（图中绿色虚线），$\\angle GTF=90^\\circ$。", "$GT=|6a-(a+2)|=|5a-2|$（$F$、$G$ 横坐标的差）", "$FT=2\\sqrt{3}a-\\sqrt{3}a=\\sqrt{3}a$（$F$、$G$ 纵坐标的差）", "$FG^2=(5a-2)^2+(\\sqrt{3}a)^2$（勾股定理）", "$FG^2=25a^2-20a+4+3a^2$（去括号）", "$FG^2=28a^2-20a+4$（合并同类项）"], why: "知道两点的坐标，用横、竖两段作直角边，就能求两点间的距离。" },
    { title: "配方求最小值", work: ["$FG^2=28\\left(a^2-\\dfrac{5}{7}a\\right)+4$（前两项提出 $28$）", "$FG^2=28\\left(a-\\dfrac{5}{14}\\right)^2-28\\times\\dfrac{25}{196}+4$（$\\dfrac{5}{7}$ 的一半是 $\\dfrac{5}{14}$，在括号里加上再减去 $\\left(\\dfrac{5}{14}\\right)^2=\\dfrac{25}{196}$）", "$FG^2=28\\left(a-\\dfrac{5}{14}\\right)^2+\\dfrac{3}{7}$（$28\\times\\dfrac{25}{196}=\\dfrac{25}{7}$，$-\\dfrac{25}{7}+4=\\dfrac{3}{7}$）", "$\\because\\left(a-\\dfrac{5}{14}\\right)^2\\ge0$", "$\\therefore$ 当 $a=\\dfrac{5}{14}$ 时，$FG^2$ 最小，是 $\\dfrac{3}{7}$（$\\dfrac{5}{14}$ 在 $0$ 和 $1$ 之间，取得到）", "$FG$ 的最小值是 $\\sqrt{\\dfrac{3}{7}}=\\dfrac{\\sqrt{21}}{7}$（$\\dfrac{3}{7}=\\dfrac{21}{49}$，$\\sqrt{49}=7$）"], why: "$FG$ 是正数，$FG^2$ 最小时 $FG$ 也最小，所以先求 $FG^2$ 的最小值，不用带着根号算。" }],
  crux: 2, end: [4, "$\\sqrt{\\dfrac{3}{7}}=\\dfrac{\\sqrt{21}}{7}$"],
  figures: [{ svg: '<svg viewBox="0 0 430 280" xmlns="http://www.w3.org/2000/svg"><line x1="12.0" y1="232.0" x2="420.8" y2="232.0" stroke="#1f2937" stroke-width="1.2"/><polygon points="420.8,232.0 411.8,228.5 411.8,235.5" fill="#1f2937"/><line x1="40.0" y1="265.6" x2="40.0" y2="10.8" stroke="#1f2937" stroke-width="1.2"/><polygon points="40.0,10.8 36.5,19.8 43.5,19.8" fill="#1f2937"/><text x="416.8" y="249.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">x</text><text x="52.0" y="19.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">y</text><polygon points="152.0,38.0 40.0,232.0 264.0,232.0 376.0,38.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><line x1="40.0" y1="232.0" x2="376.0" y2="38.0" stroke="#1f2937" stroke-width="1.6"/><line x1="101.6" y1="125.3" x2="224.8" y2="125.3" stroke="#1f2937" stroke-width="1.6"/><line x1="264.0" y1="232.0" x2="101.6" y2="125.3" stroke="#1f2937" stroke-width="1.6"/><line x1="224.8" y1="125.3" x2="182.8" y2="178.7" stroke="#e11d48" stroke-width="2.2"/><line x1="101.6" y1="125.3" x2="101.6" y2="232.0" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><polyline points="101.6,224.0 109.6,224.0 109.6,232.0" fill="none" stroke="#2563eb" stroke-width="1.3"/><line x1="182.8" y1="178.7" x2="224.8" y2="178.7" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="224.8" y1="125.3" x2="224.8" y2="178.7" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="6 4"/><polyline points="218.8,178.7 218.8,172.7 224.8,172.7" fill="none" stroke="#16a34a" stroke-width="1.3"/><circle cx="152.0" cy="38.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="40.0" cy="232.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="264.0" cy="232.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="376.0" cy="38.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="101.6" cy="125.3" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="224.8" cy="125.3" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="182.8" cy="178.7" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="150.0" y="29.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">A</text><text x="29.0" y="248.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">B</text><text x="266.0" y="250.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">C</text><text x="387.0" y="34.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">D</text><text x="88.6" y="127.3" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">E</text><text x="224.8" y="116.3" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">F</text><text x="176.8" y="195.7" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">G</text><text x="101.6" y="249.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#2563eb" text-anchor="middle">K</text><text x="236.8" y="184.7" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#16a34a" text-anchor="middle">T</text></svg>', caption: "以 $B$ 为原点、$BC$ 所在直线为 $x$ 轴。红色线段是要求最小值的 $FG$。", legend: [{ color: "#e11d48", style: "solid", label: "要求的线段 FG" }, { color: "#2563eb", style: "dash", label: "作 EK⊥BC 于点 K，用来求点 E 的坐标" }, { color: "#16a34a", style: "dash", label: "水平线 GT 和竖直线 FT，用来求 FG" }] }],
  pitfalls: ["算出 $FG^2$ 的最小值 $\\dfrac{3}{7}$ 就停下，忘了开平方。", "凭感觉认为 $E$ 是 $AB$ 的中点时 $FG$ 最短。这时 $a=\\dfrac{1}{2}$，$FG=1$，比 $\\dfrac{\\sqrt{21}}{7}$ 大。"],
  summary: "动点求最短：用一个字母表示要求的线段的平方，配方以后看最小值，再检查取不取得到。" },

"16": { answer: "不等式组的解集为 $1<x\\le3$；整数解为 $2$，$3$",
  keys: [
    { q: "4x - 2 > x + 1", m: "单独解这个不等式，得到 $x$ 的第一个范围。", at: [[1, "$4x-2>x+1$"]] },
    { q: "x - 2 ≤ (x - 1)/2", m: "有分母，先两边同乘 $2$；“$\\le$”说明分界点能取到。", at: [[2, "$x-2\\le\\dfrac{x-1}{2}$"]] },
    { q: "整数解", m: "求出解集以后，还要写出解集里的整数。", at: [[3, "整数有 $2$，$3$"]] },
    { goal: true, q: "解不等式组", m: "分别解两个不等式，再取公共部分。" }],
  knowledge: [
    { name: "解一元一次不等式组", content: "分别求出每个不等式的解集，在同一条数轴上表示出来，重叠的部分就是不等式组的解集。含等号的分界点画实心点，不含等号的画空心圆圈。" }],
  idea: "先分别解①和②，再在数轴上找公共部分，最后从公共部分里挑出整数。",
  steps: [
    { title: "解不等式①", work: ["$4x-2>x+1$", "$4x-x>1+2$（移项，移过去的项要变号）", "$3x>3$（合并同类项）", "$x>1$（两边都除以正数 $3$，不等号方向不变）"] },
    { title: "解不等式②", work: ["$x-2\\le\\dfrac{x-1}{2}$", "$2(x-2)\\le x-1$（去分母，两边同乘 $2$）", "$2x-4\\le x-1$（去括号）", "$2x-x\\le-1+4$（移项）", "$x\\le3$（合并同类项）"], why: "先去掉分母，后面就全是整数运算。" },
    { title: "取公共部分，写整数解", work: ["同时满足 $x>1$ 和 $x\\le3$ 的范围是 $1<x\\le3$。", "这个范围里的整数有 $2$，$3$。"], why: "不等式组要求两个不等式同时成立，所以取数轴上重叠的一段（图中绿色部分）。" }],
  crux: 3, end: [3, "$1<x\\le3$"],
  figures: [{ svg: '<svg viewBox="0 0 400 120" xmlns="http://www.w3.org/2000/svg"><rect x="140" y="48.8" width="120" height="31.2" fill="#16a34a" fill-opacity="0.16"/><line x1="14.0" y1="80.0" x2="386.0" y2="80.0" stroke="#1f2937" stroke-width="1.4"/><polygon points="386.0,80.0 377.0,76.5 377.0,83.5" fill="#1f2937"/><line x1="20.0" y1="80.0" x2="20.0" y2="74.0" stroke="#1f2937" stroke-width="1.2"/><text x="20.0" y="100.0" font-family="Times New Roman, serif" font-size="15" fill="#1f2937" text-anchor="middle">−1</text><line x1="80.0" y1="80.0" x2="80.0" y2="74.0" stroke="#1f2937" stroke-width="1.2"/><text x="80.0" y="100.0" font-family="Times New Roman, serif" font-size="15" fill="#1f2937" text-anchor="middle">0</text><line x1="140.0" y1="80.0" x2="140.0" y2="74.0" stroke="#1f2937" stroke-width="1.2"/><text x="140.0" y="100.0" font-family="Times New Roman, serif" font-size="15" fill="#1f2937" text-anchor="middle">1</text><line x1="200.0" y1="80.0" x2="200.0" y2="74.0" stroke="#1f2937" stroke-width="1.2"/><text x="200.0" y="100.0" font-family="Times New Roman, serif" font-size="15" fill="#1f2937" text-anchor="middle">2</text><line x1="260.0" y1="80.0" x2="260.0" y2="74.0" stroke="#1f2937" stroke-width="1.2"/><text x="260.0" y="100.0" font-family="Times New Roman, serif" font-size="15" fill="#1f2937" text-anchor="middle">3</text><line x1="320.0" y1="80.0" x2="320.0" y2="74.0" stroke="#1f2937" stroke-width="1.2"/><text x="320.0" y="100.0" font-family="Times New Roman, serif" font-size="15" fill="#1f2937" text-anchor="middle">4</text><line x1="140.0" y1="80.0" x2="140.0" y2="27.8" stroke="#e11d48" stroke-width="1.8"/><line x1="140.0" y1="27.8" x2="380.0" y2="27.8" stroke="#e11d48" stroke-width="1.8"/><polygon points="380.0,27.8 371.0,24.3 371.0,31.3" fill="#e11d48"/><line x1="260.0" y1="80.0" x2="260.0" y2="48.8" stroke="#2563eb" stroke-width="1.8"/><line x1="260.0" y1="48.8" x2="14.0" y2="48.8" stroke="#2563eb" stroke-width="1.8"/><polygon points="14.0,48.8 23.0,52.3 23.0,45.3" fill="#2563eb"/><circle cx="140.0" cy="80.0" r="4" fill="#fff" stroke="#e11d48" stroke-width="1.6"/><circle cx="260.0" cy="80.0" r="4" fill="#2563eb" stroke="#2563eb" stroke-width="1.6"/></svg>', caption: "两个解集画在同一条数轴上，绿色部分是公共部分 $1<x\\le3$。", legend: [{ color: "#e11d48", style: "solid", label: "①的解集 x＞1，1 处是空心圆圈" }, { color: "#2563eb", style: "solid", label: "②的解集 x≤3，3 处是实心点" }, { color: "#16a34a", style: "fill", label: "公共部分" }] }],
  check: "检查两个分界点：$x=1$ 时，①变成 $2>2$，不成立，所以不取 $1$；$x=3$ 时，②变成 $1\\le1$，成立，所以取 $3$。",
  pitfalls: ["去分母时只给一边乘 $2$，写成 $x-2\\le x-1$。两边每一项都要乘 $2$。", "把整数 $1$ 也写进答案，或者漏掉 $3$。写之前看清分界点能不能取到。"],
  summary: "分别解，画数轴，取重叠，再挑整数。" },

"17(1)": { answer: "$x=2$",
  keys: [
    { q: "2x/(x - 3) + 1 = (x + 1)/(x - 3)", m: "两个分母都是 $x-3$，两边同乘 $x-3$ 就能去掉分母。", at: [[1, "$2x+(x-3)=x+1$"]] },
    { q: "+ 1 =", m: "左边单独的 $1$ 没有分母，去分母时也要乘 $x-3$。", at: [[1, "单独的 $1$ 乘 $x-3$ 得 $x-3$"]] },
    { goal: true, q: "解方程", m: "分式方程解完以后要检验。" }],
  knowledge: [
    { name: "解分式方程", content: "两边同乘最简公分母，化成整式方程；解整式方程；最后检验，使分母为 $0$ 的值不是原方程的解。" }],
  idea: "两边同乘 $x-3$ 化成整式方程，解出 $x$ 后代入 $x-3$ 检验。",
  steps: [
    { title: "去分母", work: ["方程两边同乘 $x-3$，单独的 $1$ 乘 $x-3$ 得 $x-3$：", "$2x+(x-3)=x+1$"], why: "分母里有未知数，先化成会解的整式方程。" },
    { title: "解整式方程", work: ["$2x+x-3=x+1$（去括号）", "$2x+x-x=1+3$（移项）", "$2x=4$（合并同类项）", "$x=2$（两边都除以 $2$）"] },
    { title: "检验", work: ["当 $x=2$ 时，$x-3=2-3=-1$，分母不为 $0$。", "所以原方程的解是 $x=2$。"], why: "去分母时两边乘了含 $x$ 的式子，可能产生增根，所以必须检验。" }],
  crux: 1, end: [2, "$x=2$"],
  check: "代入原方程：左边 $\\dfrac{2\\times2}{2-3}+1=-4+1=-3$，右边 $\\dfrac{2+1}{2-3}=-3$，左右相等。",
  pitfalls: ["去分母时左边的 $1$ 忘了乘 $x-3$，写成 $2x+1=x+1$，会错得 $x=0$。", "不写检验，解分式方程的步骤就不完整。"],
  summary: "分式方程：每一项都乘公分母，解完一定检验。" },

"17(2)": { answer: "$x_1=2+\\sqrt{3}$，$x_2=2-\\sqrt{3}$",
  keys: [
    { q: "x² - 4x + 1 = 0", m: "二次项系数是 $1$，一次项系数 $-4$ 是偶数，用配方法很方便。", at: [[1, "$x^2-4x=-1$"], [2, "$x^2-4x+4=-1+4$"]] },
    { goal: true, q: "解方程", m: "一元二次方程的两个根都要写出来。" }],
  knowledge: [
    { name: "配方法", content: "二次项系数是 $1$ 时，先把常数项移到右边，再在两边都加上一次项系数一半的平方，左边就成为完全平方，然后开平方。" }],
  idea: "把左边配成完全平方，再开平方求 $x$。",
  steps: [
    { title: "移项", work: ["$x^2-4x=-1$（把常数项 $1$ 移到右边，变成 $-1$）"], why: "左边只留含 $x$ 的项，才好配完全平方。" },
    { title: "配方", work: ["一次项系数 $-4$ 的一半是 $-2$，$(-2)^2=4$，两边都加 $4$：", "$x^2-4x+4=-1+4$", "$(x-2)^2=3$（完全平方公式）"], why: "$x^2-4x+4$ 正好等于 $(x-2)^2$，所以缺的数是 $4$。" },
    { title: "开平方", work: ["$x-2=\\pm\\sqrt{3}$（$3$ 的平方根是 $\\pm\\sqrt{3}$）", "$x_1=2+\\sqrt{3}$，$x_2=2-\\sqrt{3}$（两边都加 $2$）"] }],
  crux: 2, end: [3, "$x_1=2+\\sqrt{3}$，$x_2=2-\\sqrt{3}$"],
  check: "用公式法再算一次：$b^2-4ac=(-4)^2-4\\times1\\times1=12$，$x=\\dfrac{4\\pm\\sqrt{12}}{2}=\\dfrac{4\\pm2\\sqrt{3}}{2}=2\\pm\\sqrt{3}$，结果相同。",
  pitfalls: ["只在左边加 $4$，右边忘了加，会得到 $(x-2)^2=-1$，误以为没有实数根。", "开平方时只写 $\\sqrt{3}$，漏掉 $-\\sqrt{3}$，就少了一个根。"],
  summary: "配方法：移常数，两边都加一次项系数一半的平方，开平方时写 $\\pm$。" },

"18": { answer: "由 $\\triangle ABE\\cong\\triangle CDF$（AAS），得 $BE=DF$",
  keys: [
    { q: "□ABCD", m: "平行四边形的对边平行且相等，能给出 $AB=CD$，还能给出一对内错角。", at: [[1, "$\\because$ 四边形 $ABCD$ 是平行四边形"]] },
    { q: "AE ⊥ BD，CF ⊥ BD", m: "两个垂足处都是 $90^\\circ$，又得到一对相等的角。", at: [[2, "$\\because AE\\perp BD$，$CF\\perp BD$"]] },
    { goal: true, q: "求证：BE = DF", m: "$BE$ 在 $\\triangle ABE$ 里，$DF$ 在 $\\triangle CDF$ 里，证这两个三角形全等。" }],
  knowledge: [
    { name: "平行四边形的性质", content: "平行四边形的两组对边分别平行且相等。" },
    { name: "全等三角形的判定（AAS）", content: "两角和其中一角的对边分别相等的两个三角形全等。全等以后，对应边相等。" }],
  idea: "要证的 $BE$、$DF$ 分别在 $\\triangle ABE$ 和 $\\triangle CDF$ 里。找两对相等的角和一对相等的边，证明这两个三角形全等。",
  steps: [
    { title: "由平行四边形得到边和角相等", work: ["$\\because$ 四边形 $ABCD$ 是平行四边形", "$\\therefore AB=CD$，$AB\\parallel CD$（平行四边形的对边平行且相等）", "$\\therefore\\angle ABE=\\angle CDF$（两直线平行，内错角相等；点 $E$、$F$ 都在截线 $BD$ 上）"], why: "$AB$ 和 $CD$ 正好是两个三角形的斜边，$BD$ 是截线，能找到内错角。" },
    { title: "由垂直得到直角相等", work: ["$\\because AE\\perp BD$，$CF\\perp BD$", "$\\therefore\\angle AEB=\\angle CFD=90^\\circ$（垂直的定义）"] },
    { title: "证明全等", work: ["在 $\\triangle ABE$ 和 $\\triangle CDF$ 中，", "$\\angle AEB=\\angle CFD$，$\\angle ABE=\\angle CDF$，$AB=CD$", "$\\therefore\\triangle ABE\\cong\\triangle CDF$（AAS）", "$\\therefore BE=DF$（全等三角形的对应边相等）"], why: "已经有两对角相等，边 $AB$、$CD$ 是直角 $\\angle AEB$、$\\angle CFD$ 的对边，正好用 AAS。" }],
  crux: 1, end: [3, "$\\therefore BE=DF$"],
  pitfalls: ["把判定依据写成 ASA。$AB$ 不是 $\\angle AEB$ 和 $\\angle ABE$ 的夹边，应写 AAS。", "全等的字母顺序写乱。$A$ 对 $C$，$B$ 对 $D$，$E$ 对 $F$，要按对应顺序写。"],
  summary: "证两条线段相等，先看它们在哪两个三角形里，再证这两个三角形全等。" },

"19": { answer: "化简结果为 $x+1$；当 $x=\\sqrt{2}-1$ 时，值为 $\\sqrt{2}$",
  keys: [
    { q: "(1 - 2/(x - 1))", m: "括号里有整数 $1$，先把 $1$ 写成 $\\dfrac{x-1}{x-1}$ 再相减。", at: [[1, "$=\\dfrac{x-1}{x-1}-\\dfrac{2}{x-1}$"]] },
    { q: "÷ (x - 3)/(x² - 1)", m: "除以一个分式，等于乘它的倒数；$x^2-1$ 能用平方差公式分解。", at: [[2, "$=\\dfrac{x-3}{x-1}\\cdot\\dfrac{(x+1)(x-1)}{x-3}$"]] },
    { q: "x = √2 - 1", m: "化简以后再代入，计算最少。", at: [[3, "$x+1=\\sqrt{2}-1+1=\\sqrt{2}$"]] },
    { goal: true, q: "先化简，再求值", m: "化简和求值两部分都要写。" }],
  knowledge: [
    { name: "分式的混合运算", content: "先算括号里的，再把除法变成乘法（乘除式的倒数），分子、分母能分解的先分解，然后约分。" },
    { name: "平方差公式", content: "$a^2-b^2=(a+b)(a-b)$。看到两个平方相减，就用它分解因式。" }],
  idea: "先把括号里通分，再把除法变成乘法约分，最后代入 $x$ 的值。",
  steps: [
    { title: "算括号里的减法", work: ["$1-\\dfrac{2}{x-1}$", "$=\\dfrac{x-1}{x-1}-\\dfrac{2}{x-1}$（通分）", "$=\\dfrac{x-1-2}{x-1}$（同分母分式相减，分母不变，分子相减）", "$=\\dfrac{x-3}{x-1}$"], why: "运算顺序是先括号，再除法。" },
    { title: "把除法变成乘法，约分", work: ["原式 $=\\dfrac{x-3}{x-1}\\div\\dfrac{x-3}{x^2-1}$", "$=\\dfrac{x-3}{x-1}\\cdot\\dfrac{(x+1)(x-1)}{x-3}$（除以一个分式等于乘它的倒数，$x^2-1=(x+1)(x-1)$）", "$=x+1$（约去 $x-3$ 和 $x-1$）"], why: "把 $x^2-1$ 分解以后，才看得出能约去 $x-1$。" },
    { title: "代入求值", work: ["当 $x=\\sqrt{2}-1$ 时，$x-1$、$x^2-1$、$x-3$ 都不为 $0$，原式有意义，可以代入。", "$x+1=\\sqrt{2}-1+1=\\sqrt{2}$"] }],
  crux: 2, end: [3, "$x+1=\\sqrt{2}-1+1=\\sqrt{2}$"],
  pitfalls: ["$1-\\dfrac{2}{x-1}$ 通分时，把 $1$ 直接写成 $\\dfrac{1}{x-1}$，分子就错了。", "没把除法变成乘倒数就约分，结果会错。"],
  summary: "先括号，再把除法变乘法，分解后约分，最后代数。" },

"20(1)": { answer: "$A_1(-2,2)$，$B_1(0,4)$，$C_1(-1,1)$，顺次连接三点得 $\\triangle A_1B_1C_1$",
  keys: [
    { q: "$A(1,2)$，$B(3,4)$，$C(2,1)$", src: "题图", m: "先从图上读出三个顶点的坐标，再算平移后的坐标。", at: [[1, "$A(1,2)$，$B(3,4)$，$C(2,1)$"]] },
    { q: "向左平移 3 个单位", m: "向左平移，横坐标减 $3$，纵坐标不变。", at: [[2, "$1-3=-2$"], [2, "$3-3=0$"], [2, "$2-3=-1$"]] },
    { goal: true, q: "画出将 △ABC", m: "找到三个对应点，再连线。" }],
  knowledge: [
    { name: "平移与坐标", content: "向左平移 $a$ 个单位，横坐标减 $a$；向右平移 $a$ 个单位，横坐标加 $a$。纵坐标都不变（$a>0$）。" }],
  idea: "先读出 $A$、$B$、$C$ 的坐标，把横坐标都减 $3$，再描点连线。",
  steps: [
    { title: "读坐标", work: ["$A(1,2)$，$B(3,4)$，$C(2,1)$"] },
    { title: "横坐标减 $3$", work: ["$A$ 的横坐标 $1-3=-2$，所以 $A_1(-2,2)$。", "$B$ 的横坐标 $3-3=0$，所以 $B_1(0,4)$。", "$C$ 的横坐标 $2-3=-1$，所以 $C_1(-1,1)$。"], why: "三角形由三个顶点确定，只要把三个顶点移对，整个图形就对了。" },
    { title: "描点连线", work: ["在网格中描出 $A_1$、$B_1$、$C_1$，顺次连接，得 $\\triangle A_1B_1C_1$（图中红色三角形）。"] }],
  crux: 2, end: [3, "$\\triangle A_1B_1C_1$"],
  figures: [{ svg: '<svg viewBox="0 0 381 345" xmlns="http://www.w3.org/2000/svg"><line x1="28.8" y1="316.8" x2="28.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="64.8" y1="316.8" x2="64.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="100.8" y1="316.8" x2="100.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="136.8" y1="316.8" x2="136.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="172.8" y1="316.8" x2="172.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="208.8" y1="316.8" x2="208.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="244.8" y1="316.8" x2="244.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="280.8" y1="316.8" x2="280.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="316.8" y1="316.8" x2="316.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="352.8" y1="316.8" x2="352.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="316.8" x2="352.8" y2="316.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="280.8" x2="352.8" y2="280.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="244.8" x2="352.8" y2="244.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="208.8" x2="352.8" y2="208.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="172.8" x2="352.8" y2="172.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="136.8" x2="352.8" y2="136.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="100.8" x2="352.8" y2="100.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="64.8" x2="352.8" y2="64.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="28.8" x2="352.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="7.2" y1="208.8" x2="378.0" y2="208.8" stroke="#1f2937" stroke-width="1.2"/><polygon points="378.0,208.8 369.0,205.3 369.0,212.3" fill="#1f2937"/><line x1="172.8" y1="338.4" x2="172.8" y2="3.6" stroke="#1f2937" stroke-width="1.2"/><polygon points="172.8,3.6 169.3,12.6 176.3,12.6" fill="#1f2937"/><text x="374.0" y="225.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">x</text><text x="184.8" y="12.6" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">y</text><text x="163.8" y="224.8" font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#1f2937" text-anchor="middle">O</text><line x1="208.8" y1="136.8" x2="103.0" y2="136.8" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="6 4"/><polygon points="103.0,136.8 112.0,140.3 112.0,133.3" fill="#2563eb"/><line x1="280.8" y1="64.8" x2="175.0" y2="64.8" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="6 4"/><polygon points="175.0,64.8 184.0,68.3 184.0,61.3" fill="#2563eb"/><line x1="244.8" y1="172.8" x2="139.0" y2="172.8" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="6 4"/><polygon points="139.0,172.8 148.0,176.3 148.0,169.3" fill="#2563eb"/><polygon points="208.8,136.8 280.8,64.8 244.8,172.8" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polygon points="100.8,136.8 172.8,64.8 136.8,172.8" fill="#e11d48" fill-opacity="0.14" stroke="#e11d48" stroke-width="2" stroke-linejoin="round"/><circle cx="208.8" cy="136.8" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="280.8" cy="64.8" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="244.8" cy="172.8" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="100.8" cy="136.8" r="2.6" fill="#e11d48" stroke="#e11d48" stroke-width="1.6"/><circle cx="172.8" cy="64.8" r="2.6" fill="#e11d48" stroke="#e11d48" stroke-width="1.6"/><circle cx="136.8" cy="172.8" r="2.6" fill="#e11d48" stroke="#e11d48" stroke-width="1.6"/><text x="199.8" y="155.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">A</text><text x="290.8" y="59.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">B</text><text x="255.8" y="186.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">C</text><text x="89.8" y="130.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48" text-anchor="middle">A₁</text><text x="186.8" y="58.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48" text-anchor="middle">B₁</text><text x="130.8" y="190.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48" text-anchor="middle">C₁</text></svg>', caption: "红色三角形是平移后的 $\\triangle A_1B_1C_1$。", legend: [{ color: "#e11d48", style: "solid", label: "平移后的 △A₁B₁C₁" }, { color: "#2563eb", style: "dash", label: "每个顶点都向左移 3 格" }] }],
  pitfalls: ["从 $A$ 开始数格时把 $A$ 所在的格点也算进去，会少移一格。用横坐标减 $3$ 算更可靠。"],
  summary: "平移作图：先移顶点，再连线，每个顶点移动的方向和格数都相同。" },

"20(2)": { answer: "$D_1(1,-4)$，$E(3,-2)$，$F_1(2,-5)$，顺次连接三点得 $\\triangle D_1EF_1$",
  keys: [
    { q: "$D(1,0)$，$E(3,-2)$，$F(0,-1)$", src: "题图", m: "数出从 $E$ 到 $D$、从 $E$ 到 $F$ 各要横走几格、竖走几格。", at: [[1, "从 $E(3,-2)$ 到 $D(1,0)$"], [2, "从 $E(3,-2)$ 到 $F(0,-1)$"]] },
    { q: "绕点 E 逆时针旋转 90°", m: "点 $E$ 不动；逆时针转 $90^\\circ$ 后，向左变成向下，向上变成向左，格数不变。", at: [[1, "向左变成向下，向上变成向左"], [2, "向左变成向下，向上变成向左"]] },
    { goal: true, q: "画出 △D₁EF₁", m: "找到 $D_1$ 和 $F_1$，再与 $E$ 连线。" }],
  knowledge: [
    { name: "旋转作图", content: "旋转中心不动，每个点到旋转中心的距离不变，对应点与旋转中心连线的夹角等于旋转角。在网格里转 $90^\\circ$，横走的格数和竖走的格数互换。" }],
  idea: "点 $E$ 不动。把“从 $E$ 走到 $D$”和“从 $E$ 走到 $F$”这两段路都逆时针转 $90^\\circ$，走到的地方就是 $D_1$ 和 $F_1$。",
  steps: [
    { title: "找 $D_1$", work: ["从 $E(3,-2)$ 到 $D(1,0)$：向左 $2$ 格，向上 $2$ 格。", "逆时针转 $90^\\circ$，向左变成向下，向上变成向左：向下 $2$ 格，向左 $2$ 格。", "横坐标 $3-2=1$，纵坐标 $-2-2=-4$，所以 $D_1(1,-4)$。"], why: "转 $90^\\circ$ 时横的方向变成竖的方向，数格子就不用量角。" },
    { title: "找 $F_1$", work: ["从 $E(3,-2)$ 到 $F(0,-1)$：向左 $3$ 格，向上 $1$ 格。", "逆时针转 $90^\\circ$，向左变成向下，向上变成向左：向下 $3$ 格，向左 $1$ 格（图中绿色虚线）。", "横坐标 $3-1=2$，纵坐标 $-2-3=-5$，所以 $F_1(2,-5)$。"] },
    { title: "连线", work: ["顺次连接 $D_1$、$E$、$F_1$，得 $\\triangle D_1EF_1$（图中红色三角形）。"] }],
  crux: 1, end: [3, "$\\triangle D_1EF_1$"],
  figures: [{ svg: '<svg viewBox="0 0 345 345" xmlns="http://www.w3.org/2000/svg"><line x1="28.8" y1="316.8" x2="28.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="64.8" y1="316.8" x2="64.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="100.8" y1="316.8" x2="100.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="136.8" y1="316.8" x2="136.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="172.8" y1="316.8" x2="172.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="208.8" y1="316.8" x2="208.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="244.8" y1="316.8" x2="244.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="280.8" y1="316.8" x2="280.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="316.8" y1="316.8" x2="316.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="316.8" x2="316.8" y2="316.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="280.8" x2="316.8" y2="280.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="244.8" x2="316.8" y2="244.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="208.8" x2="316.8" y2="208.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="172.8" x2="316.8" y2="172.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="136.8" x2="316.8" y2="136.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="100.8" x2="316.8" y2="100.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="64.8" x2="316.8" y2="64.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="28.8" x2="316.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="7.2" y1="100.8" x2="342.0" y2="100.8" stroke="#1f2937" stroke-width="1.2"/><polygon points="342.0,100.8 333.0,97.3 333.0,104.3" fill="#1f2937"/><line x1="136.8" y1="338.4" x2="136.8" y2="3.6" stroke="#1f2937" stroke-width="1.2"/><polygon points="136.8,3.6 133.3,12.6 140.3,12.6" fill="#1f2937"/><text x="338.0" y="117.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">x</text><text x="148.8" y="12.6" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">y</text><text x="127.8" y="116.8" font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#1f2937" text-anchor="middle">O</text><polygon points="172.8,100.8 244.8,172.8 136.8,136.8" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polygon points="172.8,244.8 244.8,172.8 208.8,280.8" fill="#e11d48" fill-opacity="0.14" stroke="#e11d48" stroke-width="2" stroke-linejoin="round"/><polyline points="236.3,164.3 227.8,172.8 236.3,181.3" fill="none" stroke="#2563eb" stroke-width="1.3"/><line x1="244.8" y1="172.8" x2="136.8" y2="172.8" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="136.8" y1="172.8" x2="136.8" y2="136.8" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="244.8" y1="172.8" x2="244.8" y2="280.8" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="244.8" y1="280.8" x2="208.8" y2="280.8" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="6 4"/><circle cx="172.8" cy="100.8" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="244.8" cy="172.8" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="136.8" cy="136.8" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="172.8" cy="244.8" r="2.6" fill="#e11d48" stroke="#e11d48" stroke-width="1.6"/><circle cx="208.8" cy="280.8" r="2.6" fill="#e11d48" stroke="#e11d48" stroke-width="1.6"/><text x="181.8" y="93.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">D</text><text x="256.8" y="177.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">E</text><text x="125.8" y="141.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">F</text><text x="160.8" y="249.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48" text-anchor="middle">D₁</text><text x="202.8" y="298.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48" text-anchor="middle">F₁</text></svg>', caption: "红色三角形是旋转后的 $\\triangle D_1EF_1$，点 $E$ 不动。", legend: [{ color: "#e11d48", style: "solid", label: "旋转后的 △D₁EF₁" }, { color: "#16a34a", style: "dash", label: "从 E 到 F、从 E 到 F₁ 的走法，都是 3 格和 1 格" }, { color: "#2563eb", style: "mark", label: "∠DED₁＝90°" }] }],
  check: "检验 $D_1$ 的位置：$ED^2=2^2+2^2=8$，$ED_1^2=2^2+2^2=8$，$DD_1=0-(-4)=4$。$ED^2+ED_1^2=16=DD_1^2$，所以 $\\angle DED_1=90^\\circ$，而且 $ED=ED_1$。",
  pitfalls: ["方向转反，画成顺时针。逆时针是和钟表指针相反的方向，$ED$ 从左上方转到左下方。"],
  summary: "网格里转 $90^\\circ$：数清横几格、竖几格，横竖互换，再看清转动方向。" },

"20(3)": { answer: "$(0,1)$",
  keys: [
    { q: "若 △DEF 由 △ABC 绕着某点旋转得到的", m: "按字母顺序，$A$ 对应 $D$，$B$ 对应 $E$，$C$ 对应 $F$。旋转中心到每一对对应点的距离相等。", at: [[1, "旋转中心 $P$ 到 $A$、$D$ 的距离相等"], [2, "$\\because PC=PF$"]] },
    { q: "$A(1,2)$，$D(1,0)$；$C(2,1)$，$F(0,-1)$", src: "题图", m: "用两对对应点的坐标找旋转中心。", at: [[1, "$A(1,2)$，$D(1,0)$"], [2, "$C(2,1)$，$F(0,-1)$"]] },
    { goal: true, q: "这点的坐标", m: "求旋转中心的坐标。" }],
  knowledge: [
    { name: "旋转中心的找法", content: "旋转中心到对应点的距离相等，所以它在每一对对应点连线的垂直平分线上。作出两条不重合的垂直平分线，交点就是旋转中心。" }],
  idea: "旋转中心记为 $P$。先用 $A$、$D$ 求出点 $P$ 的纵坐标，再用 $PC=PF$ 求出横坐标。",
  steps: [
    { title: "用 $A$、$D$ 找一条垂直平分线", work: ["旋转中心 $P$ 到 $A$、$D$ 的距离相等，所以点 $P$ 在 $AD$ 的垂直平分线上（到线段两端距离相等的点在这条线段的垂直平分线上）。", "$A(1,2)$，$D(1,0)$ 在同一条竖直线上，$AD$ 的中点是 $(1,1)$。", "所以 $AD$ 的垂直平分线是直线 $y=1$（图中红色虚线），点 $P$ 的纵坐标是 $1$。"], why: "$AD$ 是竖直的，它的垂直平分线是水平线，最容易找。" },
    { title: "用 $C$、$F$ 求横坐标", work: ["设 $P(x,1)$，又 $C(2,1)$，$F(0,-1)$。", "$PC^2=(2-x)^2$（$P$、$C$ 的纵坐标都是 $1$，距离是横坐标的差）", "$PF^2=x^2+2^2$（勾股定理，$P$、$F$ 横坐标的差是 $x$，纵坐标的差是 $1-(-1)=2$）", "$\\because PC=PF$（对应点到旋转中心的距离相等）", "$\\therefore(2-x)^2=x^2+2^2$", "$4-4x+x^2=x^2+4$（去括号）", "$-4x=0$（移项、合并同类项）", "$x=0$，所以 $P(0,1)$。"], why: "$BE$ 的垂直平分线也是直线 $y=1$，和 $AD$ 的重合，定不出交点，所以要换用 $C$、$F$。" }],
  crux: 2, end: [2, "$P(0,1)$"],
  figures: [{ svg: '<svg viewBox="0 0 345 345" xmlns="http://www.w3.org/2000/svg"><line x1="28.8" y1="316.8" x2="28.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="64.8" y1="316.8" x2="64.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="100.8" y1="316.8" x2="100.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="136.8" y1="316.8" x2="136.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="172.8" y1="316.8" x2="172.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="208.8" y1="316.8" x2="208.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="244.8" y1="316.8" x2="244.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="280.8" y1="316.8" x2="280.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="316.8" y1="316.8" x2="316.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="316.8" x2="316.8" y2="316.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="280.8" x2="316.8" y2="280.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="244.8" x2="316.8" y2="244.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="208.8" x2="316.8" y2="208.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="172.8" x2="316.8" y2="172.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="136.8" x2="316.8" y2="136.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="100.8" x2="316.8" y2="100.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="64.8" x2="316.8" y2="64.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="28.8" y1="28.8" x2="316.8" y2="28.8" stroke="#d1d5db" stroke-width="0.8"/><line x1="7.2" y1="208.8" x2="342.0" y2="208.8" stroke="#1f2937" stroke-width="1.2"/><polygon points="342.0,208.8 333.0,205.3 333.0,212.3" fill="#1f2937"/><line x1="136.8" y1="338.4" x2="136.8" y2="3.6" stroke="#1f2937" stroke-width="1.2"/><polygon points="136.8,3.6 133.3,12.6 140.3,12.6" fill="#1f2937"/><text x="338.0" y="225.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">x</text><text x="148.8" y="12.6" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">y</text><text x="127.8" y="224.8" font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#1f2937" text-anchor="middle">O</text><polygon points="172.8,136.8 244.8,64.8 208.8,172.8" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polygon points="172.8,208.8 244.8,280.8 136.8,244.8" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><line x1="28.8" y1="172.8" x2="316.8" y2="172.8" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="136.8" y1="172.8" x2="208.8" y2="172.8" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="136.8" y1="172.8" x2="136.8" y2="244.8" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="172.8" y1="136.8" x2="172.8" y2="208.8" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="244.8" y1="64.8" x2="244.8" y2="280.8" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="6 4"/><polyline points="172.8,165.8 179.8,165.8 179.8,172.8" fill="none" stroke="#16a34a" stroke-width="1.3"/><polyline points="244.8,165.8 251.8,165.8 251.8,172.8" fill="none" stroke="#16a34a" stroke-width="1.3"/><circle cx="172.8" cy="136.8" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="244.8" cy="64.8" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="208.8" cy="172.8" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="172.8" cy="208.8" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="244.8" cy="280.8" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="136.8" cy="244.8" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="136.8" cy="172.8" r="3.6" fill="#e11d48" stroke="#e11d48" stroke-width="1.6"/><text x="163.8" y="130.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">A</text><text x="254.8" y="59.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">B</text><text x="218.8" y="165.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">C</text><text x="184.8" y="202.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">D</text><text x="255.8" y="294.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">E</text><text x="125.8" y="249.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">F</text><text x="125.8" y="166.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48" text-anchor="middle">P</text></svg>', caption: "旋转中心是 $P(0,1)$。", legend: [{ color: "#16a34a", style: "dash", label: "对应点的连线 AD、BE" }, { color: "#e11d48", style: "dash", label: "AD 和 BE 共同的垂直平分线：直线 y＝1" }, { color: "#2563eb", style: "dash", label: "PC＝PF" }] }],
  check: "从 $P(0,1)$ 到 $B(3,4)$ 是向右 $3$ 格、向上 $3$ 格；顺时针转 $90^\\circ$ 后是向下 $3$ 格、向右 $3$ 格，走到 $(3,-2)$，正好是点 $E$。",
  pitfalls: ["只看 $A$、$D$ 就把 $AD$ 的中点 $(1,1)$ 当成旋转中心。点 $(1,1)$ 到 $C$ 的距离是 $1$，到 $F$ 的距离是 $\\sqrt{5}$，不相等。"],
  summary: "找旋转中心：作两组对应点连线的垂直平分线，求交点；两条线重合时换一组点。" },

"21(1)": { answer: "$155^\\circ$",
  keys: [
    { q: "连杆 BC，CD 的长度均为 18 cm", m: "$BC=CD$，所以 $\\triangle BCD$ 是等腰三角形，两个底角相等。", at: [[1, "$\\because BC=CD$"]] },
    { q: "∠BCD = 130°", m: "这是等腰三角形的顶角，能求出底角 $\\angle CBD$。", at: [[1, "$\\angle CBD=\\dfrac{180^\\circ-130^\\circ}{2}=25^\\circ$"]] },
    { q: "点 A，B，D 在同一直线上", m: "$\\angle ABC$ 与 $\\angle CBD$ 合起来是平角，和为 $180^\\circ$。", at: [[2, "$\\because$ 点 $A$、$B$、$D$ 在同一直线上"]] },
    { goal: true, q: "求 ∠ABC 的度数", m: "先求它旁边的 $\\angle CBD$。" }],
  knowledge: [
    { name: "等腰三角形的性质", content: "等腰三角形的两个底角相等（等边对等角）。知道顶角，底角 $=\\dfrac{180^\\circ-\\text{顶角}}{2}$。" }],
  idea: "先在等腰三角形 $BCD$ 里求底角 $\\angle CBD$，再用平角求 $\\angle ABC$。",
  steps: [
    { title: "求 $\\angle CBD$", work: ["$\\because BC=CD$", "$\\therefore\\angle CBD=\\angle CDB$（等边对等角）", "$\\angle CBD=\\dfrac{180^\\circ-130^\\circ}{2}=25^\\circ$（三角形内角和定理）"], why: "两根连杆一样长，提醒我们用等腰三角形。" },
    { title: "求 $\\angle ABC$", work: ["$\\because$ 点 $A$、$B$、$D$ 在同一直线上", "$\\therefore\\angle ABC=180^\\circ-\\angle CBD=180^\\circ-25^\\circ=155^\\circ$（平角的定义）"] }],
  crux: 1, end: [2, "$\\therefore\\angle ABC=180^\\circ-\\angle CBD=180^\\circ-25^\\circ=155^\\circ$"],
  check: "$\\angle ABC$ 是 $\\triangle BCD$ 的外角，等于不相邻的两个内角之和：$\\angle BCD+\\angle CDB=130^\\circ+25^\\circ=155^\\circ$，结果相同。",
  pitfalls: ["求出 $25^\\circ$ 就当成答案。$25^\\circ$ 是 $\\angle CBD$，题目问的是 $\\angle ABC$。"],
  summary: "有两条相等的边先求底角，再看所求的角和底角是不是互补。" },

"21(2)": { answer: "$(18\\sqrt{3}+4)$ cm",
  keys: [
    { q: "使 ∠BCD 成平角", m: "$B$、$C$、$D$ 在一条直线上，$BD$ 等于两根连杆的长度和。", at: [[2, "$BD=BC+CD=18+18=36$"]] },
    { q: "BC，CD 的长度均为 18 cm", src: "第 (1) 问题干", m: "用来求 $BD$ 的长。", at: [[2, "$BD=BC+CD=18+18=36$"]] },
    { q: "∠ABC = 150°", m: "从 $150^\\circ$ 里减去直角 $\\angle ABF$，得到直角三角形里的一个锐角。", at: [[2, "$\\angle DBF=150^\\circ-90^\\circ=60^\\circ$"]] },
    { q: "底座的高 AB 为 4 cm 且 AB ⊥ l", src: "第 (1) 问题干", m: "$D$ 离桌面的高度里，有一段和 $AB$ 一样长，是 $4$ cm。", at: [[1, "$\\because AB\\perp l$，$DE\\perp l$，$BF\\perp DE$"], [1, "$\\therefore EF=AB=4$"]] },
    { goal: true, q: "求连杆端点 D 离桌面 l 的高度 DE", m: "把 $DE$ 分成 $DF$ 和 $EF$ 两段来求。" },
    { goal: true, q: "结果保留根号", m: "$\\sqrt{3}$ 不要换成小数。" }],
  knowledge: [
    { name: "含 $30^\\circ$ 角的直角三角形", content: "直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半。" },
    { name: "矩形的判定和性质", content: "有三个角是直角的四边形是矩形。矩形的对边相等，四个角都是直角。" },
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。知道斜边和一条直角边，就能求另一条直角边。" }],
  idea: "过点 $B$ 作水平线，把 $DE$ 分成上下两段：下面一段等于底座高 $AB$，上面一段在直角三角形里求。",
  steps: [
    { title: "作垂线，把 $DE$ 分成两段", work: ["过点 $B$ 作 $BF\\perp DE$ 于点 $F$（图中红色虚线）。", "$\\because AB\\perp l$，$DE\\perp l$，$BF\\perp DE$", "$\\therefore\\angle BAE=\\angle AEF=\\angle BFE=90^\\circ$（垂直的定义）", "$\\therefore$ 四边形 $ABFE$ 是矩形（有三个角是直角的四边形是矩形）", "$\\therefore EF=AB=4$（cm），$\\angle ABF=90^\\circ$（矩形的对边相等，四个角都是直角）"], why: "$BD$ 是斜着的，作出 $BF$ 才有直角三角形，也能用上底座的高 $4$ cm。" },
    { title: "在 $\\text{Rt}\\triangle BDF$ 中求 $BF$", work: ["$\\angle DBF=150^\\circ-90^\\circ=60^\\circ$（$\\angle ABC$ 减去 $\\angle ABF$）", "$\\angle BDF=90^\\circ-60^\\circ=30^\\circ$（直角三角形两个锐角的和是 $90^\\circ$）", "$BD=BC+CD=18+18=36$（cm）", "$BF=\\dfrac{1}{2}BD=\\dfrac{1}{2}\\times36=18$（cm）（$30^\\circ$ 角所对的直角边等于斜边的一半）"], why: "有 $30^\\circ$ 角，又知道斜边 $BD$，就能先求出短的直角边。" },
    { title: "求 $DF$", work: ["$DF=\\sqrt{BD^2-BF^2}=\\sqrt{36^2-18^2}=\\sqrt{972}$（勾股定理）", "$DF=18\\sqrt{3}$（cm）（$972=18^2\\times3$）"] },
    { title: "求 $DE$", work: ["$DE=DF+EF=18\\sqrt{3}+4$（cm）", "所以连杆端点 $D$ 离桌面 $l$ 的高度 $DE$ 是 $(18\\sqrt{3}+4)$ cm。"] }],
  crux: 1, end: [4, "$DE=DF+EF=18\\sqrt{3}+4$"],
  figures: [{ svg: '<svg viewBox="0 0 360 330" xmlns="http://www.w3.org/2000/svg"><polygon points="120.4,42.7 120.4,267.2 250.0,267.2" fill="#2563eb" fill-opacity="0.14" stroke="none"/><line x1="26.8" y1="296.0" x2="329.2" y2="296.0" stroke="#1f2937" stroke-width="1.6"/><text x="17.8" y="301.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">l</text><line x1="250.0" y1="296.0" x2="250.0" y2="267.2" stroke="#1f2937" stroke-width="1.6"/><line x1="250.0" y1="267.2" x2="120.4" y2="42.7" stroke="#1f2937" stroke-width="1.6"/><line x1="120.4" y1="42.7" x2="120.4" y2="296.0" stroke="#1f2937" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="250.0" y1="267.2" x2="120.4" y2="267.2" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><polyline points="120.4,288.0 128.4,288.0 128.4,296.0" fill="none" stroke="#1f2937" stroke-width="1.3"/><polyline points="120.4,259.2 128.4,259.2 128.4,267.2" fill="none" stroke="#e11d48" stroke-width="1.3"/><polyline points="250.0,288.0 242.0,288.0 242.0,296.0" fill="none" stroke="#1f2937" stroke-width="1.3"/><path d="M230.0 267.2 A20 20 0 0 1 240.0 249.9" fill="none" stroke="#16a34a" stroke-width="1.4"/><circle cx="250.0" cy="296.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="250.0" cy="267.2" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="185.2" cy="155.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="120.4" cy="42.7" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="120.4" cy="296.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="120.4" cy="267.2" r="2.6" fill="#e11d48" stroke="#e11d48" stroke-width="1.6"/><text x="250.0" y="314.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">A</text><text x="263.0" y="271.2" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">B</text><text x="198.2" y="153.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">C</text><text x="120.4" y="33.7" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">D</text><text x="120.4" y="314.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">E</text><text x="108.4" y="269.2" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48" text-anchor="middle">F</text><text x="212.0" y="255.2" font-family="Times New Roman, serif" font-size="13" fill="#16a34a" text-anchor="middle">60°</text><text x="211.2" y="181.0" font-family="Times New Roman, serif" font-size="14" fill="#1f2937" text-anchor="middle">36</text><text x="262.0" y="289.6" font-family="Times New Roman, serif" font-size="14" fill="#1f2937" text-anchor="middle">4</text></svg>', caption: "作 $BF\\perp DE$，把 $DE$ 分成 $DF$ 和 $EF$ 两段，$EF=AB=4$ cm。", legend: [{ color: "#e11d48", style: "dash", label: "作 BF⊥DE 于点 F" }, { color: "#2563eb", style: "fill", label: "Rt△BDF，用来求 DF" }, { color: "#16a34a", style: "mark", label: "∠DBF＝60°" }] }],
  pitfalls: ["只求出 $DF=18\\sqrt{3}$ 就停下，漏加底座的高 $4$ cm。", "把 $\\angle DBF$ 当成 $30^\\circ$，会把 $BF$ 和 $DF$ 的长弄反。$150^\\circ$ 减去 $90^\\circ$ 是 $60^\\circ$。"],
  summary: "求斜放物体的高度：作水平线构造直角三角形，算出上面一段，再加上底座的高。" },

"22(1)": { answer: "植树机器人 A 每日种植面积为 $80$ 亩，飞播无人机 B 每日种植面积为 $60$ 亩",
  keys: [
    { q: "植树机器人 A 每日种植面积比飞播无人机 B 多 20 亩", m: "设 B 每日种 $x$ 亩，A 每日就种 $(x+20)$ 亩。", at: [[1, "植树机器人 A 每日种植 $(x+20)$ 亩"]] },
    { q: "植树机器人 A 种植 400 亩沙地所用时间", m: "时间 $=$ 总面积 $\\div$ 每日种植面积，A 用的天数是 $\\dfrac{400}{x+20}$。", at: [[1, "$\\dfrac{400}{x+20}=\\dfrac{300}{x}$"]] },
    { q: "300 亩沙地所用时间相等", m: "B 用的天数是 $\\dfrac{300}{x}$，和 A 的天数相等，这就是列方程的等量关系。", at: [[1, "$\\dfrac{400}{x+20}=\\dfrac{300}{x}$"]] },
    { goal: true, q: "求植树机器人 A 和飞播无人机 B 每日种植面积", m: "两个量都要求。" }],
  knowledge: [
    { name: "分式方程解应用题", content: "工作时间 $=$ 工作总量 $\\div$ 每天的工作量。题目说“所用时间相等”，就把两个时间用分式表示出来，中间写等号。解完要检验。" }],
  idea: "设 B 每日种 $x$ 亩，用 $x$ 表示两种机器用的天数，由天数相等列方程。",
  steps: [
    { title: "设未知数，列方程", work: ["设飞播无人机 B 每日种植 $x$ 亩，则植树机器人 A 每日种植 $(x+20)$ 亩。", "$\\dfrac{400}{x+20}=\\dfrac{300}{x}$（A 种 $400$ 亩的天数 $=$ B 种 $300$ 亩的天数）"], why: "“相等”两个字说的是时间，所以方程两边都写时间。" },
    { title: "解方程", work: ["$400x=300(x+20)$（两边同乘 $x(x+20)$，去分母）", "$400x=300x+6000$（去括号）", "$400x-300x=6000$（移项）", "$100x=6000$（合并同类项）", "$x=60$（两边都除以 $100$）"] },
    { title: "检验，求 A 的种植面积", work: ["当 $x=60$ 时，$x(x+20)=60\\times80=4800$，不为 $0$，所以 $x=60$ 是原方程的解。", "$x+20=60+20=80$", "答：植树机器人 A 每日种植 $80$ 亩，飞播无人机 B 每日种植 $60$ 亩。"], why: "$x$ 只是 B 的种植面积，还要加 $20$ 才是 A 的。" }],
  crux: 1, end: [3, "$x+20=60+20=80$"],
  check: "算两种机器的天数：$400\\div80=5$（天），$300\\div60=5$（天），相等。",
  pitfalls: ["只写 $x=60$，忘了求 A 的种植面积。", "把分母写反，写成 $\\dfrac{400}{x}=\\dfrac{300}{x+20}$。A 种得快，A 的分母应是 $x+20$。"],
  summary: "看到“所用时间相等”，就用总量除以每天的量表示时间，列分式方程，解完检验。" },

"22(2)": { answer: "购买植树机器人 A $10$ 台、飞播无人机 B $20$ 台，总成本最低，最低成本为 $200000$ 元",
  keys: [
    { q: "植树机器人 A 价格：8000 元/台，飞播无人机 B 价格：6000 元/台", m: "用台数乘单价，写出总成本。", at: [[2, "$W=8000a+6000(30-a)$"]] },
    { q: "A，B 两种机器共 30 台", m: "设 A 买 $a$ 台，B 就买 $(30-a)$ 台，只用一个字母。", at: [[1, "购买飞播无人机 B $(30-a)$ 台"]] },
    { q: "每天治沙面积不少于 2000 亩", m: "“不少于”就是大于或等于，用“$\\ge$”列不等式。", at: [[1, "$80a+60(30-a)\\ge2000$"]] },
    { q: "A 每日种植 $80$ 亩，B 每日种植 $60$ 亩", src: "任务 1 的结论", m: "用来表示每天一共治沙多少亩。", at: [[1, "$80a+60(30-a)\\ge2000$"]] },
    { goal: true, q: "请求出最低成本", m: "既要写怎样购买，也要写最低成本。" }],
  knowledge: [
    { name: "一次函数的增减性", content: "$y=kx+b$ 中，$k>0$ 时 $y$ 随 $x$ 的增大而增大，$x$ 最小时 $y$ 最小；$k<0$ 时 $y$ 随 $x$ 的增大而减小，$x$ 最大时 $y$ 最小。求最低成本、最大利润时用。" }],
  idea: "先由治沙面积求出 A 的台数范围，再把总成本写成一次函数，看台数取多少时成本最低。",
  steps: [
    { title: "求 A 的台数范围", work: ["设购买植树机器人 A $a$ 台，则购买飞播无人机 B $(30-a)$ 台。", "$80a+60(30-a)\\ge2000$（每天治沙总面积不少于 $2000$ 亩）", "$80a+1800-60a\\ge2000$（去括号）", "$20a\\ge200$（移项、合并同类项）", "$a\\ge10$（两边都除以正数 $20$）", "又 $a$ 不超过总台数 $30$，所以 $10\\le a\\le30$，$a$ 为整数。"], why: "成本能低到多少，要看 A 最少买几台，所以先求范围。" },
    { title: "写出总成本", work: ["设总成本为 $W$ 元。", "$W=8000a+6000(30-a)$（A 的总价加 B 的总价）", "$W=8000a+180000-6000a$（去括号）", "$W=2000a+180000$（合并同类项）"], why: "把成本写成只含 $a$ 的式子，才能看出它怎样变化。" },
    { title: "求最低成本", work: ["$\\because 2000>0$", "$\\therefore W$ 随 $a$ 的增大而增大（一次函数的增减性）", "$\\therefore$ 当 $a$ 取最小值 $10$ 时，$W$ 最小", "$W=2000\\times10+180000=200000$（元）", "$30-a=30-10=20$（台）", "答：购买植树机器人 A $10$ 台、飞播无人机 B $20$ 台，总成本最低，最低成本为 $200000$ 元。"] }],
  crux: 2, end: [3, "$W=2000\\times10+180000=200000$"],
  check: "A 少买 $1$ 台（$9$ 台 A、$21$ 台 B）时，每天治沙 $80\\times9+60\\times21=1980$（亩），不够 $2000$ 亩，所以 A 不能少于 $10$ 台。",
  pitfalls: ["把“不少于”写成“$\\le$”，会得到 $a\\le10$，算出全部买 B 的错误方案。", "只写最低成本，不写 A、B 各买多少台，答案不完整。"],
  summary: "方案最优题：设一个未知数，由限制条件列不等式求范围，再用一次函数的增减性找最值。" },

"23(1)": { answer: "$m=2$；最小值为 $2$",
  keys: [
    { q: "m > 0", m: "$\\dfrac{2}{m}$ 和 $\\dfrac{m}{2}$ 都是正数，材料①的结论可以用。", at: [[1, "$\\because m>0$"]] },
    { q: "a + b ≥ 2√(ab)", m: "把 $\\dfrac{2}{m}$ 看成 $a$，把 $\\dfrac{m}{2}$ 看成 $b$，代进去。", at: [[1, "$\\therefore\\dfrac{2}{m}+\\dfrac{m}{2}\\ge2\\sqrt{\\dfrac{2}{m}\\cdot\\dfrac{m}{2}}=2\\sqrt{1}=2$"]] },
    { q: "当且仅当 a = b 时", m: "$\\dfrac{2}{m}$ 与 $\\dfrac{m}{2}$ 相等时才取到最小值，由此求 $m$。", at: [[2, "$\\dfrac{2}{m}=\\dfrac{m}{2}$"]] },
    { goal: true, q: "有最小值", m: "要填两个空：$m$ 的值和最小值。" }],
  knowledge: [
    { name: "材料①的结论", content: "$a$、$b$ 都是非负实数时，$a+b\\ge2\\sqrt{ab}$，$a=b$ 时等号成立。两个数的乘积是固定的数时，用它能求和的最小值。" }],
  idea: "先用材料①求出最小值，再让 $\\dfrac{2}{m}$ 与 $\\dfrac{m}{2}$ 相等，求出 $m$。",
  steps: [
    { title: "求最小值", work: ["$\\because m>0$", "$\\therefore\\dfrac{2}{m}>0$，$\\dfrac{m}{2}>0$", "$\\therefore\\dfrac{2}{m}+\\dfrac{m}{2}\\ge2\\sqrt{\\dfrac{2}{m}\\cdot\\dfrac{m}{2}}=2\\sqrt{1}=2$（材料①的结论）"], why: "$\\dfrac{2}{m}$ 与 $\\dfrac{m}{2}$ 相乘时 $m$ 约掉了，积是固定的数 $1$，正好能用材料①。" },
    { title: "求取最小值时的 $m$", work: ["$\\dfrac{2}{m}=\\dfrac{m}{2}$（两数相等时取等号）", "$m^2=4$（两边同乘 $2m$）", "$m=2$（$m>0$，舍去 $m=-2$）"] }],
  crux: 1, end: [2, "$m=2$"],
  check: "把 $m=2$ 代入：$\\dfrac{2}{2}+\\dfrac{2}{2}=1+1=2$，和求出的最小值一致。",
  pitfalls: ["由 $m^2=4$ 写出 $m=\\pm2$，忘了 $m>0$。"],
  summary: "两个正数的积固定时，和在两数相等时最小。" },

"23(2)": { answer: "$4$",
  keys: [
    { q: "y = (x² - 2x + 5)/(x - 1)", m: "分子次数比分母高，是假分式，先仿照材料②拆开。", at: [[1, "$y=\\dfrac{x^2-2x+5}{x-1}$"]] },
    { q: "（x > 1）", m: "$x-1$ 是正数，拆开以后的两项都是正数，才能用材料①。", at: [[2, "$\\because x>1$"]] },
    { q: "a + b ≥ 2√(ab)", src: "第 (1) 问前的阅读材料①", m: "拆开后的两项乘积是 $4$，用这个结论求最小值。", at: [[2, "$\\therefore y=(x-1)+\\dfrac{4}{x-1}\\ge2\\sqrt{(x-1)\\cdot\\dfrac{4}{x-1}}$"]] },
    { goal: true, q: "最小值", m: "求 $y$ 最小是多少。" }],
  knowledge: [
    { name: "假分式的拆分", content: "把分子凑成含有分母的式子，再分成两个分式相加，就能把假分式化为整式与真分式的和。" },
    { name: "材料①的结论", content: "$a$、$b$ 都是非负实数时，$a+b\\ge2\\sqrt{ab}$，$a=b$ 时等号成立。" }],
  idea: "先把分子凑出 $(x-1)^2$，拆成 $x-1$ 与一个真分式的和，再用材料①求最小值。",
  steps: [
    { title: "拆分假分式", work: ["$y=\\dfrac{x^2-2x+5}{x-1}$", "$=\\dfrac{(x^2-2x+1)+4}{x-1}$（把 $5$ 拆成 $1+4$）", "$=\\dfrac{(x-1)^2+4}{x-1}$（完全平方公式）", "$=x-1+\\dfrac{4}{x-1}$（分子的两部分分别除以 $x-1$）"], why: "分母是 $x-1$，所以让分子里出现 $(x-1)^2$，才能约分。" },
    { title: "求最小值", work: ["$\\because x>1$", "$\\therefore x-1>0$，$\\dfrac{4}{x-1}>0$", "$\\therefore y=(x-1)+\\dfrac{4}{x-1}\\ge2\\sqrt{(x-1)\\cdot\\dfrac{4}{x-1}}$（材料①的结论）", "$y\\ge2\\sqrt{4}$，即 $y\\ge4$"], why: "$x-1$ 与 $\\dfrac{4}{x-1}$ 的积是固定的数 $4$，符合材料①的用法。" },
    { title: "检查能不能取到", work: ["$x-1=\\dfrac{4}{x-1}$（两数相等时取等号）", "$(x-1)^2=4$（两边同乘 $x-1$）", "$x-1=2$（$x-1>0$，舍去 $-2$）", "$x=3$，符合 $x>1$。", "所以当 $x=3$ 时，$y$ 的最小值是 $4$。"], why: "只有等号真的能成立，$4$ 才是最小值。" }],
  crux: 1, end: [3, "$y$ 的最小值是 $4$"],
  check: "把 $x=3$ 代入原式：$\\dfrac{3^2-2\\times3+5}{3-1}=\\dfrac{8}{2}=4$。",
  pitfalls: ["把取最小值时的 $x=3$ 当成最小值。题目问的是 $y$ 的最小值。", "把 $5$ 拆错，写成 $(x-1)^2+5$。$(x-1)^2$ 里已经用掉 $1$，只剩 $4$。"],
  summary: "假分式求最小值：先拆成“整式加真分式”，凑出积固定的两项，再用材料①。" },

"23(3)": { answer: "$P(2,-6)$；此时四边形 $ABCD$ 是菱形",
  keys: [
    { q: "A(-2, 0)，B(0, 6)", m: "$OA=2$，$OB=6$，是两条对角线中固定不变的部分。", at: [[1, "$AC=OA+OC=2+x$"], [1, "$BD=OB+OD=6+\\dfrac{12}{x}$"]] },
    { q: "P(x, y) 为第四象限内一点", m: "$x>0$，$y<0$，写线段的长度时要注意 $y$ 的符号。", at: [[1, "$\\therefore x>0$，$y<0$"]] },
    { q: "xy = -12", m: "能把 $y$ 用 $x$ 表示，只剩一个字母。", at: [[1, "$y=-\\dfrac{12}{x}$"], [4, "$y=-\\dfrac{12}{2}=-6$"]] },
    { q: "PC ⊥ x 轴于点 C，PD ⊥ y 轴于点 D", m: "$C$ 与 $P$ 的横坐标相同，$D$ 与 $P$ 的纵坐标相同。", at: [[1, "$C(x,0)$，$D(0,y)$"]] },
    { q: "a + b ≥ 2√(ab)", src: "第 (1) 问前的阅读材料①", m: "面积里有 $3x$ 和 $\\dfrac{12}{x}$，它们的积固定，用这个结论求最小值。", at: [[3, "$3x+\\dfrac{12}{x}\\ge2\\sqrt{3x\\cdot\\dfrac{12}{x}}=2\\sqrt{36}=12$"]] },
    { goal: true, q: "当四边形 ABCD 面积最小时", m: "先把面积写成只含 $x$ 的式子。" }],
  knowledge: [
    { name: "对角线互相垂直的四边形的面积", content: "面积等于两条对角线乘积的一半。用一条对角线把四边形分成两个三角形，两个三角形的面积相加，就得到这个结论。" },
    { name: "材料①的结论", content: "$a$、$b$ 都是非负实数时，$a+b\\ge2\\sqrt{ab}$，$a=b$ 时等号成立。" },
    { name: "菱形的判定", content: "对角线互相平分的四边形是平行四边形；对角线互相垂直的平行四边形是菱形。" }],
  idea: "$AC$ 在 $x$ 轴上，$BD$ 在 $y$ 轴上，两条对角线互相垂直。用 $x$ 表示两条对角线，写出面积，再用材料①求最小值。",
  steps: [
    { title: "用 $x$ 表示两条对角线", work: ["$\\because$ 点 $P(x,y)$ 在第四象限", "$\\therefore x>0$，$y<0$（第四象限内点的坐标特点）", "$C(x,0)$，$D(0,y)$（$PC\\perp x$ 轴，$PD\\perp y$ 轴）", "$y=-\\dfrac{12}{x}$（由 $xy=-12$ 得到）", "$OD=-y=\\dfrac{12}{x}$（$y$ 是负数，长度取它的相反数）", "$AC=OA+OC=2+x$", "$BD=OB+OD=6+\\dfrac{12}{x}$"], why: "四边形的两条对角线都在坐标轴上，用坐标很容易写出长度。" },
    { title: "写出四边形的面积", work: ["$S=\\dfrac{1}{2}AC\\cdot BD$（$AC$ 在 $x$ 轴上，$BD$ 在 $y$ 轴上，所以 $AC\\perp BD$，面积是对角线乘积的一半）", "$S=\\dfrac{1}{2}(2+x)\\left(6+\\dfrac{12}{x}\\right)$", "$S=\\dfrac{1}{2}\\left(12+\\dfrac{24}{x}+6x+12\\right)$（去括号）", "$S=3x+\\dfrac{12}{x}+12$（每一项都乘 $\\dfrac{1}{2}$，再合并 $6+6$）"], why: "写成这个样子，就看得出 $3x$ 与 $\\dfrac{12}{x}$ 的积是固定的数。" },
    { title: "求面积最小时的 $x$", work: ["$\\because x>0$", "$\\therefore 3x>0$，$\\dfrac{12}{x}>0$", "$3x+\\dfrac{12}{x}\\ge2\\sqrt{3x\\cdot\\dfrac{12}{x}}=2\\sqrt{36}=12$（材料①的结论）", "$\\therefore S\\ge12+12$，即 $S\\ge24$", "取等号时 $3x=\\dfrac{12}{x}$", "$x^2=4$（两边同乘 $x$，再除以 $3$）", "$x=2$（$x>0$，舍去 $x=-2$）"], why: "式子里的 $12$ 是固定的，只要 $3x+\\dfrac{12}{x}$ 最小，面积就最小。" },
    { title: "求点 $P$，判断形状", work: ["$y=-\\dfrac{12}{2}=-6$，所以 $P(2,-6)$。", "此时 $C(2,0)$，$D(0,-6)$。", "$OA=OC=2$，$OB=OD=6$", "$\\therefore$ 四边形 $ABCD$ 是平行四边形（对角线互相平分的四边形是平行四边形）", "又 $AC\\perp BD$", "$\\therefore$ 四边形 $ABCD$ 是菱形（对角线互相垂直的平行四边形是菱形）"], why: "对角线的交点就是原点 $O$，比较 $O$ 到四个顶点的距离就能判断形状。" }],
  crux: 2, end: [4, "$P(2,-6)$"],
  figures: [{ svg: '<svg viewBox="0 0 360 400" xmlns="http://www.w3.org/2000/svg"><polygon points="128.0,196.0 180.0,40.0 232.0,196.0 180.0,352.0" fill="#16a34a" fill-opacity="0.14" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><line x1="34.4" y1="196.0" x2="325.6" y2="196.0" stroke="#1f2937" stroke-width="1.2"/><polygon points="325.6,196.0 316.6,192.5 316.6,199.5" fill="#1f2937"/><line x1="180.0" y1="385.8" x2="180.0" y2="8.8" stroke="#1f2937" stroke-width="1.2"/><polygon points="180.0,8.8 176.5,17.8 183.5,17.8" fill="#1f2937"/><text x="321.6" y="213.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">x</text><text x="192.0" y="17.8" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">y</text><text x="171.0" y="212.0" font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#1f2937" text-anchor="middle">O</text><line x1="128.0" y1="196.0" x2="232.0" y2="196.0" stroke="#e11d48" stroke-width="2.4"/><line x1="180.0" y1="40.0" x2="180.0" y2="352.0" stroke="#2563eb" stroke-width="2.4"/><line x1="232.0" y1="196.0" x2="232.0" y2="352.0" stroke="#1f2937" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="180.0" y1="352.0" x2="232.0" y2="352.0" stroke="#1f2937" stroke-width="1.4" stroke-dasharray="5 4"/><polyline points="232.0,204.0 240.0,204.0 240.0,196.0" fill="none" stroke="#1f2937" stroke-width="1.3"/><polyline points="188.0,352.0 188.0,360.0 180.0,360.0" fill="none" stroke="#1f2937" stroke-width="1.3"/><circle cx="128.0" cy="196.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="180.0" cy="40.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="232.0" cy="196.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="180.0" cy="352.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="232.0" cy="352.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="100.0" y="214.0" font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#1f2937" text-anchor="middle">A(−2, 0)</text><text x="212.0" y="42.0" font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#1f2937" text-anchor="middle">B(0, 6)</text><text x="262.0" y="188.0" font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#1f2937" text-anchor="middle">C(2, 0)</text><text x="144.0" y="357.0" font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#1f2937" text-anchor="middle">D(0, −6)</text><text x="270.0" y="360.0" font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#1f2937" text-anchor="middle">P(2, −6)</text></svg>', caption: "面积最小时，$P(2,-6)$，四边形 $ABCD$ 是菱形。", legend: [{ color: "#e11d48", style: "solid", label: "对角线 AC，OA＝OC＝2" }, { color: "#2563eb", style: "solid", label: "对角线 BD，OB＝OD＝6" }, { color: "#16a34a", style: "fill", label: "菱形 ABCD，面积是 24" }] }],
  check: "用对角线验面积：$AC=4$，$BD=12$，$\\dfrac{1}{2}\\times4\\times12=24$，和求出的最小值一致。",
  pitfalls: ["把 $OD$ 写成 $y$。$y$ 是负数，长度应该是 $-y$，否则 $BD$ 会算错。", "看到对角线垂直就写正方形。$AC=4$，$BD=12$，对角线不相等，只是菱形。"],
  summary: "面积最小问题：用一个字母表示面积，凑出积固定的两个正数，再求最小值。" },

"24(1)": { answer: "$y=-x+4$",
  keys: [
    { q: "直线 y = 2x + 4", m: "点 $B$ 在这条直线上，令 $x=0$ 能求出点 $B$。", at: [[1, "$y=2\\times0+4=4$"]] },
    { q: "交 y 轴于点 B", m: "$y$ 轴上的点横坐标是 $0$。", at: [[1, "把 $x=0$ 代入"]] },
    { q: "点 C(4, 0)", m: "直线 $BC$ 上的第二个点，有两个点就能求直线。", at: [[2, "$4k+4=0$"]] },
    { goal: true, q: "求直线 BC 的关系式", m: "设 $y=kx+b$，求 $k$ 和 $b$。" }],
  knowledge: [
    { name: "待定系数法求一次函数", content: "设 $y=kx+b$（$k\\ne0$），把直线上两个点的坐标代入，求出 $k$ 和 $b$。" }],
  idea: "先求点 $B$ 的坐标，再把 $B$、$C$ 两点代入 $y=kx+b$。",
  steps: [
    { title: "求点 $B$", work: ["把 $x=0$ 代入 $y=2x+4$，得 $y=2\\times0+4=4$", "所以 $B(0,4)$。"], why: "直线 $BC$ 上只直接给了点 $C$，还缺一个点。" },
    { title: "求直线 $BC$", work: ["设直线 $BC$ 的关系式为 $y=kx+b$。", "把 $B(0,4)$ 代入，得 $b=4$", "把 $C(4,0)$ 代入 $y=kx+4$，得 $4k+4=0$", "$4k=-4$（移项）", "$k=-1$（两边都除以 $4$）", "所以直线 $BC$ 的关系式是 $y=-x+4$。"] }],
  crux: 1, end: [2, "$y=-x+4$"],
  pitfalls: ["把点 $C$ 的坐标代进 $y=2x+4$。$y=2x+4$ 是直线 $AB$ 的关系式，点 $C$ 不在直线 $AB$ 上。"],
  summary: "求直线关系式：找两个点，代入 $y=kx+b$。" },

"24(2)": { answer: "$3$",
  keys: [
    { q: "点 D 是线段 AB 的中点", src: "第 (1) 问题干", m: "由 $A$、$B$ 的坐标求出 $D$ 的坐标。", at: [[1, "$D\\left(\\dfrac{-2+0}{2},\\dfrac{0+4}{2}\\right)$"]] },
    { q: "沿着射线 CA 方向平移", m: "射线 $CA$ 在 $x$ 轴上，方向向左，所以 $C'$ 也在 $x$ 轴上，$CC'$ 就是平移的距离。平移后 $B'C'\\parallel BC$。", at: [[2, "$\\because B'C'\\parallel BC$"], [3, "$CC'=4-1=3$"]] },
    { q: "恰好经过点 D", m: "点 $D$ 的坐标满足直线 $B'C'$ 的关系式。", at: [[2, "$-(-1)+n=2$"]] },
    { goal: true, q: "求平移的距离", m: "求 $CC'$ 的长。" }],
  knowledge: [
    { name: "平移的性质", content: "平移后对应线段平行（或在同一条直线上）且相等，对应点连线的长度就是平移的距离。" },
    { name: "平行直线的关系式", content: "两条直线平行，它们关系式里的 $k$ 相等。" }],
  idea: "先求点 $D$，再求过点 $D$ 且平行于 $BC$ 的直线 $B'C'$，这条直线与 $x$ 轴的交点就是 $C'$。",
  steps: [
    { title: "求点 $D$", work: ["把 $y=0$ 代入 $y=2x+4$，得 $2x+4=0$", "$x=-2$，所以 $A(-2,0)$。", "又 $B(0,4)$，点 $D$ 是 $AB$ 的中点，所以 $D\\left(\\dfrac{-2+0}{2},\\dfrac{0+4}{2}\\right)$，即 $D(-1,2)$。"], why: "$B'C'$ 要经过点 $D$，所以先要知道 $D$ 的坐标。" },
    { title: "求直线 $B'C'$", work: ["$\\because B'C'\\parallel BC$（平移后对应线段平行），直线 $BC$ 是 $y=-x+4$", "$\\therefore$ 设直线 $B'C'$ 的关系式为 $y=-x+n$（平行直线的 $k$ 相等）", "把 $D(-1,2)$ 代入，得 $-(-1)+n=2$", "$n=1$，直线 $B'C'$ 是 $y=-x+1$。"], why: "平移不改变直线的倾斜程度，$k$ 不变，只要再求一个数 $n$。" },
    { title: "求平移的距离", work: ["把 $y=0$ 代入 $y=-x+1$，得 $x=1$，所以 $C'(1,0)$。", "$CC'=4-1=3$（$C(4,0)$ 与 $C'(1,0)$ 横坐标的差）", "所以平移的距离是 $3$。"] }],
  crux: 2, end: [3, "$CC'=4-1=3$"],
  figures: [{ svg: '<svg viewBox="0 0 440 270" xmlns="http://www.w3.org/2000/svg"><line x1="12.0" y1="214.0" x2="429.6" y2="214.0" stroke="#1f2937" stroke-width="1.2"/><polygon points="429.6,214.0 420.6,210.5 420.6,217.5" fill="#1f2937"/><line x1="228.0" y1="257.2" x2="228.0" y2="12.4" stroke="#1f2937" stroke-width="1.2"/><polygon points="228.0,12.4 224.5,21.4 231.5,21.4" fill="#1f2937"/><text x="425.6" y="231.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">x</text><text x="240.0" y="21.4" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">y</text><text x="237.0" y="231.0" font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#1f2937" text-anchor="middle">O</text><polygon points="156.0,214.0 228.0,70.0 372.0,214.0" fill="none" stroke="#1f2937" stroke-width="1.6" stroke-linejoin="round"/><polygon points="48.0,214.0 120.0,70.0 264.0,214.0" fill="#e11d48" fill-opacity="0.1" stroke="none"/><line x1="48.0" y1="214.0" x2="120.0" y2="70.0" stroke="#1f2937" stroke-width="1.6"/><line x1="120.0" y1="70.0" x2="264.0" y2="214.0" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="264.0" y1="214.0" x2="372.0" y2="214.0" stroke="#16a34a" stroke-width="3"/><circle cx="156.0" cy="214.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="228.0" cy="70.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="372.0" cy="214.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="48.0" cy="214.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="120.0" cy="70.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="264.0" cy="214.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="192.0" cy="142.0" r="3.2" fill="#e11d48" stroke="#e11d48" stroke-width="1.6"/><text x="158.0" y="232.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">A</text><text x="240.0" y="67.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">B</text><text x="376.0" y="232.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">C(4, 0)</text><text x="48.0" y="232.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">A′</text><text x="118.0" y="62.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">B′</text><text x="154.0" y="156.0" font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#e11d48" text-anchor="middle">D(−1, 2)</text><text x="280.0" y="232.0" font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#e11d48" text-anchor="middle">C′(1, 0)</text><text x="318.0" y="207.0" font-family="Times New Roman, serif" font-size="15" fill="#16a34a" text-anchor="middle">3</text></svg>', caption: "$\\triangle ABC$ 向左平移到 $\\triangle A'B'C'$，绿色线段 $CC'$ 的长就是平移的距离。", legend: [{ color: "#e11d48", style: "dash", label: "经过点 D、平行于 BC 的线段 B'C'" }, { color: "#16a34a", style: "solid", label: "平移的距离 CC'＝3" }] }],
  check: "看点 $D$ 是不是真的在线段 $B'C'$ 上：向左平移 $3$ 以后，$B(0,4)$ 变成 $B'(-3,4)$，$C(4,0)$ 变成 $C'(1,0)$。$B'C'$ 中点的横坐标是 $\\dfrac{-3+1}{2}=-1$，纵坐标是 $\\dfrac{4+0}{2}=2$，正好是点 $D(-1,2)$。",
  pitfalls: ["把 $C'$ 的横坐标 $1$ 当成平移的距离。距离是 $C$ 与 $C'$ 之间的长度，要用 $4-1$。"],
  summary: "平移后经过某点：平行直线 $k$ 相等，代入这个点求出新直线，再找对应点的距离。" },

"24(3)": { answer: "存在，点 $F$ 的坐标为 $(3,1)$ 或 $\\left(\\dfrac{3}{2},\\dfrac{5}{2}\\right)$ 或 $(7,-3)$",
  keys: [
    { q: "沿着射线 BC 方向平移 3√2 个单位", m: "把斜着走的 $3\\sqrt{2}$ 换成向右几格、向下几格，就能求出点 $E$。", at: [[1, "平移 $3\\sqrt{2}$ 个单位，就是向右 $3$、向下 $3$"]] },
    { q: "点 D 的对应点为 E", m: "点 $D(-1,2)$ 按同样的走法平移，得到点 $E$。", at: [[1, "$E(-1+3,2-3)$"]] },
    { q: "点 G 为 y 轴上一动点", m: "点 $G$ 的横坐标是 $0$，设 $G(0,n)$。", at: [[2, "设 $G(0,n)$"]] },
    { q: "在直线 BC 上", m: "点 $F$ 的坐标满足 $y=-x+4$，用来列方程求 $n$。", at: [[2, "$-3=-(1-n)+4$"], [2, "$1=-(n+3)+4$"], [3, "$n+2=-(n+1)+4$"]] },
    { q: "以 EG 为直角边的等腰直角三角形", m: "$EG$ 是直角边，直角顶点可能是 $E$，也可能是 $G$，要分两类。", at: [[2, "$\\angle GEF=90^\\circ$"], [3, "$\\angle EGF=90^\\circ$"]] },
    { goal: true, q: "请直接写出点 F 的坐标", m: "把所有满足条件的点都找全。" }],
  knowledge: [
    { name: "点绕点旋转 $90^\\circ$", content: "从中心到这个点的走法是“横走几、竖走几”。转 $90^\\circ$ 后，横的变成竖的，竖的变成横的，长度不变（旋转前后的两个直角三角形全等）。逆时针转：左变下，上变左，右变上，下变右。顺时针转：左变上，上变右，右变下，下变左。" },
    { name: "等腰直角三角形", content: "两条直角边相等，夹角是 $90^\\circ$。所以一条直角边绕直角顶点转 $90^\\circ$，就和另一条直角边重合。" }],
  idea: "先求点 $E$，再设 $G(0,n)$。分“$E$ 是直角顶点”和“$G$ 是直角顶点”两类，把 $EG$ 绕直角顶点转 $90^\\circ$ 得到点 $F$ 的坐标，最后代入直线 $BC$ 求 $n$。",
  steps: [
    { title: "求点 $E$", work: ["从 $B(0,4)$ 到 $C(4,0)$ 是向右 $4$、向下 $4$，$BC=\\sqrt{4^2+4^2}=4\\sqrt{2}$（勾股定理）", "所以沿射线 $BC$ 方向平移 $3\\sqrt{2}$ 个单位，就是向右 $3$、向下 $3$。", "点 $D(-1,2)$ 平移后是 $E(-1+3,2-3)$，即 $E(2,-1)$。"], why: "$BC$ 走 $4\\sqrt{2}$ 时横竖各走 $4$，那么走 $3\\sqrt{2}$ 时横竖各走 $3$。" },
    { title: "$E$ 是直角顶点", work: ["设 $G(0,n)$。这时 $\\angle GEF=90^\\circ$，$EG=EF$。", "从 $E(2,-1)$ 到 $G(0,n)$：向左 $2$，向上 $n+1$（$n+1$ 是负数时，就表示往相反的方向走，下面也一样）。", "把 $EG$ 绕点 $E$ 逆时针转 $90^\\circ$：向下 $2$，向左 $n+1$，得 $F(2-(n+1),-1-2)$，即 $F(1-n,-3)$。", "代入 $y=-x+4$，得 $-3=-(1-n)+4$", "$-3=n+3$（去括号，合并）", "$n=-6$，横坐标 $1-n=1-(-6)=7$，所以 $F(7,-3)$（图中绿色的 $F_3$）。", "把 $EG$ 绕点 $E$ 顺时针转 $90^\\circ$：向上 $2$，向右 $n+1$，得 $F(2+(n+1),-1+2)$，即 $F(n+3,1)$。", "代入 $y=-x+4$，得 $1=-(n+3)+4$", "$1=-n+1$（去括号，合并）", "$n=0$，横坐标 $n+3=0+3=3$，所以 $F(3,1)$（图中红色的 $F_1$）。"], why: "只知道直角顶点和一条直角边时，另一条直角边可能在两侧，所以顺时针、逆时针都要转。" },
    { title: "$G$ 是直角顶点", work: ["这时 $\\angle EGF=90^\\circ$，$GE=GF$。", "从 $G(0,n)$ 到 $E(2,-1)$：向右 $2$，向下 $n+1$。", "把 $GE$ 绕点 $G$ 逆时针转 $90^\\circ$：向上 $2$，向右 $n+1$，得 $F(n+1,n+2)$。", "代入 $y=-x+4$，得 $n+2=-(n+1)+4$", "$n+2=-n+3$（去括号，合并）", "$2n=1$（移项、合并同类项）", "$n=\\dfrac{1}{2}$，横坐标 $n+1=\\dfrac{3}{2}$，纵坐标 $n+2=\\dfrac{5}{2}$", "所以 $F\\left(\\dfrac{3}{2},\\dfrac{5}{2}\\right)$（图中蓝色的 $F_2$）。", "把 $GE$ 绕点 $G$ 顺时针转 $90^\\circ$：向下 $2$，向左 $n+1$，得 $F(-(n+1),n-2)$。", "代入 $y=-x+4$，得 $n-2=(n+1)+4$", "两边都减 $n$，得 $-2=5$，不成立，这种情况没有点 $F$。"], why: "题目只说 $EG$ 是直角边，没有说哪个端点是直角顶点，所以 $G$ 也要讨论。" },
    { title: "写出结论", work: ["存在，点 $F$ 的坐标为 $(3,1)$ 或 $\\left(\\dfrac{3}{2},\\dfrac{5}{2}\\right)$ 或 $(7,-3)$。"] }],
  crux: 2, end: [4, "点 $F$ 的坐标为 $(3,1)$ 或 $\\left(\\dfrac{3}{2},\\dfrac{5}{2}\\right)$ 或 $(7,-3)$"],
  figures: [{ svg: '<svg viewBox="0 0 420 452" xmlns="http://www.w3.org/2000/svg"><line x1="5.6" y1="196.0" x2="408.2" y2="196.0" stroke="#1f2937" stroke-width="1.2"/><polygon points="408.2,196.0 399.2,192.5 399.2,199.5" fill="#1f2937"/><line x1="98.0" y1="440.2" x2="98.0" y2="11.2" stroke="#1f2937" stroke-width="1.2"/><polygon points="98.0,11.2 94.5,20.2 101.5,20.2" fill="#1f2937"/><text x="404.2" y="213.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">x</text><text x="110.0" y="20.2" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">y</text><text x="88.0" y="190.0" font-family="Times New Roman, serif" font-style="italic" font-size="15" fill="#1f2937" text-anchor="middle">O</text><line x1="51.8" y1="17.8" x2="381.8" y2="347.8" stroke="#1f2937" stroke-width="1.6"/><line x1="15.5" y1="229.0" x2="121.1" y2="17.8" stroke="#1f2937" stroke-width="1.6"/><polygon points="164.0,229.0 98.0,196.0 197.0,163.0" fill="#e11d48" fill-opacity="0.13" stroke="#e11d48" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="168.0,221.0 160.0,216.9 156.0,225.0" fill="none" stroke="#e11d48" stroke-width="1.3"/><circle cx="98.0" cy="196.0" r="3" fill="#e11d48" stroke="#e11d48" stroke-width="1.6"/><circle cx="197.0" cy="163.0" r="3" fill="#e11d48" stroke="#e11d48" stroke-width="1.6"/><polygon points="164.0,229.0 98.0,179.5 147.5,113.5" fill="#2563eb" fill-opacity="0.13" stroke="#2563eb" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="105.2,184.9 110.6,177.7 103.4,172.3" fill="none" stroke="#2563eb" stroke-width="1.3"/><circle cx="98.0" cy="179.5" r="3" fill="#2563eb" stroke="#2563eb" stroke-width="1.6"/><circle cx="147.5" cy="113.5" r="3" fill="#2563eb" stroke="#2563eb" stroke-width="1.6"/><polygon points="164.0,229.0 98.0,394.0 329.0,295.0" fill="#16a34a" fill-opacity="0.13" stroke="#16a34a" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="6 4"/><polyline points="172.4,232.3 169.0,240.7 160.7,237.4" fill="none" stroke="#16a34a" stroke-width="1.3"/><circle cx="98.0" cy="394.0" r="3" fill="#16a34a" stroke="#16a34a" stroke-width="1.6"/><circle cx="329.0" cy="295.0" r="3" fill="#16a34a" stroke="#16a34a" stroke-width="1.6"/><circle cx="32.0" cy="196.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="98.0" cy="64.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="230.0" cy="196.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="65.0" cy="130.0" r="2.6" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><circle cx="164.0" cy="229.0" r="3.2" fill="#1f2937" stroke="#1f2937" stroke-width="1.6"/><text x="42.0" y="213.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">A</text><text x="111.0" y="63.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">B</text><text x="238.0" y="189.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">C</text><text x="54.0" y="130.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">D</text><text x="148.0" y="242.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#1f2937" text-anchor="middle">E</text><text x="212.0" y="160.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48" text-anchor="middle">F₁</text><text x="85.0" y="213.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#e11d48" text-anchor="middle">G₁</text><text x="162.5" y="110.5" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#2563eb" text-anchor="middle">F₂</text><text x="85.0" y="170.5" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#2563eb" text-anchor="middle">G₂</text><text x="344.0" y="292.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#16a34a" text-anchor="middle">F₃</text><text x="84.0" y="399.0" font-family="Times New Roman, serif" font-style="italic" font-size="16" fill="#16a34a" text-anchor="middle">G₃</text></svg>', caption: "三个满足条件的等腰直角三角形，点 $F_1$、$F_2$、$F_3$ 都在直线 $BC$ 上。", legend: [{ color: "#e11d48", style: "dash", label: "E 是直角顶点，G₁(0, 0)，F₁(3, 1)" }, { color: "#2563eb", style: "dash", label: "G 是直角顶点，G₂(0, 1/2)，F₂(3/2, 5/2)" }, { color: "#16a34a", style: "dash", label: "E 是直角顶点，G₃(0, −6)，F₃(7, −3)" }] }],
  check: "用勾股定理验 $F(3,1)$：这时 $G(0,0)$，$EG^2=2^2+1^2=5$，$EF^2=1^2+2^2=5$，$GF^2=3^2+1^2=10$。$EG=EF$，$EG^2+EF^2=GF^2$，所以 $\\angle GEF=90^\\circ$。另外两个点可以用同样的办法验。",
  pitfalls: ["只讨论 $E$ 是直角顶点，会漏掉 $\\left(\\dfrac{3}{2},\\dfrac{5}{2}\\right)$。", "每一类只往一个方向转，会漏掉 $(3,1)$ 或 $(7,-3)$。", "把 $F$ 是直角顶点也算进去。那时 $EG$ 是斜边，不符合“$EG$ 为直角边”。"],
  summary: "等腰直角三角形找点：先按直角顶点分类，再把已知直角边绕直角顶点往两个方向各转 $90^\\circ$，最后代入直线求值。" },

"25(1)": { answer: "$AF=DE$（相等）；$AF\\perp DE$（垂直）",
  keys: [
    { q: "正方形 ABCD", m: "四条边相等，四个角都是 $90^\\circ$。", at: [[1, "$\\therefore AB=DA$，$\\angle ABF=\\angle DAE=90^\\circ$"]] },
    { q: "AE = BF", m: "$AE$ 和 $BF$ 分别是 $\\triangle DAE$ 和 $\\triangle ABF$ 的直角边，能证这两个三角形全等。", at: [[1, "$BF=AE$"]] },
    { goal: true, q: "数量关系", m: "比较 $AF$ 与 $DE$ 的长度。" },
    { goal: true, q: "位置关系", m: "看 $AF$ 与 $DE$ 的夹角是不是 $90^\\circ$。" }],
  knowledge: [
    { name: "全等三角形的判定（SAS）", content: "两边和它们的夹角分别相等的两个三角形全等。全等以后，对应边相等，对应角相等。" }],
  idea: "$AF$ 在 $\\triangle ABF$ 里，$DE$ 在 $\\triangle DAE$ 里。先证这两个三角形全等得到长度关系，再用相等的角求 $\\angle AGD$。",
  steps: [
    { title: "证明 $AF=DE$", work: ["$\\because$ 四边形 $ABCD$ 是正方形", "$\\therefore AB=DA$，$\\angle ABF=\\angle DAE=90^\\circ$（正方形的四条边相等，四个角都是直角）", "又 $BF=AE$（已知）", "$\\therefore\\triangle ABF\\cong\\triangle DAE$（SAS）", "$\\therefore AF=DE$，$\\angle BAF=\\angle ADE$（全等三角形的对应边、对应角相等）"], why: "已知 $AE=BF$，正方形又给出相等的边和直角，正好凑成 SAS。" },
    { title: "证明 $AF\\perp DE$", work: ["$\\angle BAF+\\angle DAF=\\angle DAB=90^\\circ$（正方形的角是直角）", "$\\therefore\\angle ADE+\\angle DAF=90^\\circ$（把 $\\angle BAF$ 换成和它相等的 $\\angle ADE$）", "$\\therefore\\angle AGD=180^\\circ-90^\\circ=90^\\circ$（在 $\\triangle AGD$ 中用三角形内角和定理）", "$\\therefore AF\\perp DE$（垂直的定义）"], why: "要证垂直，就去求交点 $G$ 处的角，它在 $\\triangle AGD$ 里。" }],
  crux: 1, end: [2, "$\\therefore AF\\perp DE$"],
  pitfalls: ["只填相等，漏掉垂直。题目分别问数量关系和位置关系。"],
  summary: "正方形里两条相交线段的关系：先证两个直角三角形全等，再用两个锐角的和是 $90^\\circ$ 证垂直。" },

"25(2)": { answer: "$OM=ON$，且 $OM\\perp ON$",
  keys: [
    { q: "正方形 ABCD", m: "边相等，角是直角；对角线相等、互相垂直平分，并且平分每个内角。", at: [[1, "$\\therefore AB=DA$，$\\angle ABF=\\angle DAE=90^\\circ$"], [3, "$OB=OC$，$\\angle OBM=\\angle OCN=45^\\circ$，$\\angle BOC=90^\\circ$"]] },
    { q: "DE ⊥ AF", m: "由垂直得到 $\\angle BAF=\\angle ADE$，再证 $\\triangle ABF\\cong\\triangle DAE$。", at: [[1, "$\\because DE\\perp AF$"]] },
    { q: "BE，CF 的中点 M 和 N", m: "$BM$ 是 $BE$ 的一半，$CN$ 是 $CF$ 的一半，所以要先证 $BE=CF$。", at: [[2, "$\\therefore BM=\\dfrac{1}{2}BE$，$CN=\\dfrac{1}{2}CF$"]] },
    { goal: true, q: "请猜想线段 OM 与 ON 满足的关系，并证明", m: "长度关系和位置关系都要写，都要证。" }],
  knowledge: [
    { name: "正方形的对角线", content: "正方形的对角线相等、互相垂直平分，每条对角线把内角分成两个 $45^\\circ$ 的角。" },
    { name: "同角的余角相等", content: "两个角都和同一个角相加得 $90^\\circ$，这两个角就相等。" },
    { name: "全等三角形的判定（ASA、SAS）", content: "ASA：两角和它们的夹边分别相等；SAS：两边和它们的夹角分别相等。" }],
  idea: "$OM$ 在 $\\triangle OBM$ 里，$ON$ 在 $\\triangle OCN$ 里，要证这两个三角形全等，缺的条件是 $BM=CN$。所以先由垂直证 $BE=CF$，再取一半。",
  steps: [
    { title: "证明 $BE=CF$", work: ["$\\because$ 四边形 $ABCD$ 是正方形", "$\\therefore AB=DA$，$\\angle ABF=\\angle DAE=90^\\circ$（正方形的四条边相等，四个角都是直角）", "$\\therefore\\angle ADE+\\angle AED=90^\\circ$（$\\text{Rt}\\triangle DAE$ 两个锐角的和是 $90^\\circ$）", "把 $DE$ 与 $AF$ 的交点记为 $P$（原图没有标字母）。", "$\\because DE\\perp AF$", "$\\therefore\\angle APE=90^\\circ$（垂直的定义）", "$\\therefore\\angle BAF+\\angle AED=90^\\circ$（$\\text{Rt}\\triangle APE$ 两个锐角的和是 $90^\\circ$）", "$\\therefore\\angle BAF=\\angle ADE$（都和 $\\angle AED$ 相加得 $90^\\circ$，同角的余角相等）", "$\\therefore\\triangle ABF\\cong\\triangle DAE$（ASA）", "$\\therefore BF=AE$（全等三角形的对应边相等）", "又 $AB=BC$，所以 $AB-AE=BC-BF$，即 $BE=CF$。"], why: "$M$、$N$ 是 $BE$、$CF$ 的中点，$BE=CF$ 才能推出 $BM=CN$。" },
    { title: "证明 $BM=CN$", work: ["$\\because M$、$N$ 分别是 $BE$、$CF$ 的中点", "$\\therefore BM=\\dfrac{1}{2}BE$，$CN=\\dfrac{1}{2}CF$（中点的定义）", "$\\therefore BM=CN$（$BE=CF$，一半也相等）"] },
    { title: "证明 $\\triangle OBM\\cong\\triangle OCN$", work: ["$OB=OC$，$\\angle OBM=\\angle OCN=45^\\circ$，$\\angle BOC=90^\\circ$（正方形的对角线相等、互相垂直平分，且平分每个内角）", "又 $BM=CN$", "$\\therefore\\triangle OBM\\cong\\triangle OCN$（SAS）", "$\\therefore OM=ON$，$\\angle BOM=\\angle CON$（全等三角形的对应边、对应角相等）"], why: "$O$ 是对角线的交点，$OB$、$OC$ 和两个 $45^\\circ$ 角都是正方形直接给的。" },
    { title: "证明 $OM\\perp ON$", work: ["$\\angle MON=\\angle BOM+\\angle BON$", "$=\\angle CON+\\angle BON$（$\\angle BOM=\\angle CON$）", "$=\\angle BOC=90^\\circ$", "$\\therefore OM\\perp ON$（垂直的定义）"], why: "把 $\\angle BOM$ 换成 $\\angle CON$，就和 $\\angle BON$ 拼成已知的直角 $\\angle BOC$。" }],
  crux: 3, end: [4, "$\\therefore OM\\perp ON$"],
  pitfalls: ["直接写 $AE=BF$ 当已知。这是第 (1) 问的条件，第 (2) 问只给了 $DE\\perp AF$，要先证出来。", "只证 $OM=ON$，漏掉垂直。"],
  summary: "证两条线段相等又垂直：把它们放进两个三角形证全等，再用相等的角拼出 $90^\\circ$。" },

"25(3)": { answer: "$8\\sqrt{6}-16$",
  keys: [
    { q: "边长为 8 的正方形 ABCD", m: "$AB=BC=CD=AD=8$，四个角都是直角，$AD\\parallel BC$。", at: [[1, "$\\therefore BC=CD$，$\\angle BCE=\\angle CDF=90^\\circ$"], [3, "$BM=BC=8$"], [4, "$8^2+(8-x)^2=(8+3x)^2$"]] },
    { q: "沿 BE 折叠，使点 C 的对应点 M", m: "$BM=BC$；折痕 $BE$ 垂直平分 $CM$，所以 $BE\\perp CF$。", at: [[1, "$\\therefore BE\\perp CF$"], [3, "$BM=BC=8$"]] },
    { q: "BM 的延长线交 AD 于点 G", m: "$B$、$M$、$G$ 在一条直线上，$BG=BM+GM$，而且 $\\triangle ABG$ 是直角三角形。", at: [[3, "$BG=BM+GM=8+3x$"], [4, "在 $\\text{Rt}\\triangle ABG$ 中"]] },
    { q: "FG = 3DG", m: "设 $DG=x$，$FG$ 就是 $3x$，所有线段都用 $x$ 表示。", at: [[2, "$FG=3x$"]] },
    { goal: true, q: "求 CE 的长", m: "先证 $CE=DF$，再求 $DF$。" }],
  knowledge: [
    { name: "折叠的性质", content: "折叠前后对应边相等、对应角相等；折痕垂直平分对应点的连线。" },
    { name: "等边对等角、等角对等边", content: "一个三角形里，相等的边所对的角相等；相等的角所对的边相等。" },
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。图中有直角、线段都能用 $x$ 表示时，用它列方程。" }],
  idea: "由折痕垂直 $CF$，证出 $CE=DF$。设 $DG=x$，再证 $GM=GF$，就能用 $x$ 表示 $BG$ 和 $AG$，在 $\\text{Rt}\\triangle ABG$ 里用勾股定理列方程。",
  steps: [
    { title: "证明 $CE=DF$", work: ["$\\because$ 点 $C$ 与点 $M$ 关于 $BE$ 对称", "$\\therefore BE\\perp CF$（折痕垂直平分对应点的连线，点 $M$ 在 $CF$ 上）", "把 $BE$ 与 $CF$ 的交点记为 $H$（原图没有标字母），则 $\\angle BHC=90^\\circ$（垂直的定义）", "$\\therefore\\angle CBE+\\angle BCF=90^\\circ$（$\\text{Rt}\\triangle BCH$ 两个锐角的和是 $90^\\circ$）", "$\\because$ 四边形 $ABCD$ 是正方形", "$\\therefore BC=CD$，$\\angle BCE=\\angle CDF=90^\\circ$（正方形的四条边相等，四个角都是直角）", "$\\therefore\\angle DCF+\\angle BCF=\\angle BCD=90^\\circ$", "$\\therefore\\angle CBE=\\angle DCF$（都和 $\\angle BCF$ 相加得 $90^\\circ$，同角的余角相等）", "$\\therefore\\triangle BCE\\cong\\triangle CDF$（ASA）", "$\\therefore CE=DF$（全等三角形的对应边相等）"], why: "正方形里 $BE$ 与 $CF$ 互相垂直，和前两问的图形一样，想到证全等。" },
    { title: "用 $x$ 表示线段", work: ["设 $DG=x$，则 $FG=3x$。", "$DF=FG+DG=3x+x=4x$", "$\\therefore CE=DF=4x$", "$AG=AD-DG=8-x$"], why: "$FG=3DG$ 给的是倍数关系，设较短的 $DG$ 为 $x$ 不会出现分数。" },
    { title: "证明 $GM=GF$，求 $BG$", work: ["$BM=BC=8$（折叠前后对应边相等）", "$\\therefore\\angle BMC=\\angle BCM$（等边对等角）", "$\\because AD\\parallel BC$（正方形的对边平行）", "$\\therefore\\angle GFM=\\angle BCM$（两直线平行，内错角相等）", "又 $\\angle GMF=\\angle BMC$（对顶角相等）", "$\\therefore\\angle GFM=\\angle GMF$（都等于 $\\angle BCM$）", "$\\therefore GM=GF=3x$（等角对等边）", "$BG=BM+GM=8+3x$"], why: "$BG$ 里的 $GM$ 还不知道，而 $\\triangle GMF$ 的两个角都能换到等腰三角形 $BCM$ 里去比较。" },
    { title: "用勾股定理列方程", work: ["在 $\\text{Rt}\\triangle ABG$ 中，$\\angle A=90^\\circ$，$AB=8$", "$AB^2+AG^2=BG^2$（勾股定理）", "$8^2+(8-x)^2=(8+3x)^2$", "$64+64-16x+x^2=64+48x+9x^2$（去括号）", "$8x^2+64x-64=0$（移项、合并同类项，再左右交换）", "$x^2+8x-8=0$（两边都除以 $8$）", "$x^2+8x+16=8+16$（移项后配方，两边都加 $16$）", "$(x+4)^2=24$（完全平方公式）", "$x+4=\\pm2\\sqrt{6}$（$\\sqrt{24}=2\\sqrt{6}$）", "$x=2\\sqrt{6}-4$（$x>0$，舍去 $x=-2\\sqrt{6}-4$）"], why: "$\\triangle ABG$ 的三条边都已经用 $x$ 表示，又有直角，正好列方程。" },
    { title: "求 $CE$", work: ["$CE=4x=4(2\\sqrt{6}-4)=8\\sqrt{6}-16$"] }],
  crux: 3, end: [5, "$CE=4x=4(2\\sqrt{6}-4)=8\\sqrt{6}-16$"],
  pitfalls: ["求出 $x=2\\sqrt{6}-4$ 就当成答案。$x$ 是 $DG$ 的长，$CE$ 等于 $4x$。", "看图以为 $M$ 是 $CF$ 的中点。折叠只说明 $BE$ 平分 $CM$，没有说 $CM=MF$。"],
  summary: "正方形折叠求长度：先用折痕垂直证全等，再找等腰三角形转移线段，最后在直角三角形里用勾股定理列方程。" }
} };
