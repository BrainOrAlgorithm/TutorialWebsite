/* 2026年6月济南市高新区七年级（下）期末数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-7-math-b-gaoxin-fin-2026"] = { q: {
"1": { answer: "D",
  keys: [
    { q: "有一条边重合", m: "先看两块三角板沿哪条边拼在一起，这条边所在的直线最可能是对称轴。", at: [[1, "重合的那条边所在的直线"]] },
    { q: "不是轴对称图形", m: "要找的是沿任何一条直线对折，两边都不能重合的图形。", at: [["D", "找不到一条直线"]] }],
  knowledge: [{ name: "轴对称图形", content: "一个图形沿某一条直线对折，直线两旁的部分能够完全重合，这个图形就是轴对称图形，这条直线叫对称轴。判断一个图形是不是轴对称图形时用。" }],
  idea: "A、B、C 是“镜像”拼的：两块三角板像照镜子一样相对，先找对称轴。D 是“反向”拼的：其中一块转了 $180^\\circ$，要看拼成的平行四边形对折能不能重合。",
  steps: [{ title: "看拼法，找对称轴", work: [
      "A、B、C 是镜像拼：重合的那条边所在的直线就是对称轴，沿这条直线对折，两块三角板完全重合（轴对称图形的定义）",
      "D 是反向拼：拼成的平行四边形里，一块三角板要转 $180^\\circ$ 才能和另一块重合，对折不能重合"],
    why: "两块三角板全等，对折能不能重合，要看两块三角板是怎样摆的。" }],
  options: [
    { key: "A", correct: true, reason: "是轴对称图形。沿重合的长直角边所在直线对折，两块三角板重合。" },
    { key: "B", correct: true, reason: "是轴对称图形。沿重合的斜边所在直线对折，两块三角板重合。" },
    { key: "C", correct: true, reason: "是轴对称图形。沿重合的短直角边所在直线对折，两块三角板重合。" },
    { key: "D", correct: false, reason: "不是轴对称图形。这个平行四边形的邻边不相等，也没有直角，找不到一条直线，使它对折后两边重合。" }],
  pitfalls: ["以为选项 D 的平行四边形沿对角线对折能重合。对角线把这个平行四边形分成两个全等三角形，但这两个三角形是转 $180^\\circ$ 重合，不是对折重合。"],
  summary: "判断轴对称图形，就想象把图形沿一条直线对折，两边能完全重合才是。" },

"2": { answer: "C",
  keys: [
    { q: "10cm 长的铁丝围成一个长方形", m: "铁丝的长就是长方形的周长，铁丝多长，周长就是多少。", at: [[1, "长方形的周长 $=$ 铁丝的长 $=10\\,\\text{cm}$"]] },
    { goal: true, q: "是常量的是", m: "找出不管怎样围，数值都不变的那个量。" }],
  knowledge: [{ name: "常量和变量", content: "在一个变化过程中，数值保持不变的量叫常量，数值会改变的量叫变量。判断时，看这个量在变化中变不变。" }],
  idea: "同一根铁丝可以围成不同的长方形。换两种围法，看哪个量没有变。",
  steps: [{ title: "换两种围法比一比", work: [
      "长方形的周长 $=$ 铁丝的长 $=10\\,\\text{cm}$，所以长 $+$ 宽 $=10\\div2=5\\,(\\text{cm})$",
      "围法一：长 $4\\,\\text{cm}$，宽 $1\\,\\text{cm}$，面积 $4\\times1=4\\,(\\text{cm}^2)$",
      "围法二：长 $3\\,\\text{cm}$，宽 $2\\,\\text{cm}$，面积 $3\\times2=6\\,(\\text{cm}^2)$",
      "长、宽、面积都变了，只有周长一直是 $10\\,\\text{cm}$"],
    why: "常量就是“不变的量”，举两个例子最容易看出谁在变。" }],
  options: [
    { key: "A", correct: false, reason: "长可以是 $4\\,\\text{cm}$，也可以是 $3\\,\\text{cm}$，是变量。" },
    { key: "B", correct: false, reason: "宽可以是 $1\\,\\text{cm}$，也可以是 $2\\,\\text{cm}$，是变量。" },
    { key: "C", correct: true, reason: "周长就是铁丝的长，不管怎样围都不变，是常量。" },
    { key: "D", correct: false, reason: "面积可以是 $4\\,\\text{cm}^2$，也可以是 $6\\,\\text{cm}^2$，是变量。" }],
  pitfalls: ["以为周长不变，面积也就不变。周长相同的长方形，面积可以不同。"],
  summary: "找常量，就举两个具体例子，数值没有变的那个量是常量。" },

"3": { answer: "D",
  keys: [
    { q: "能构成直角三角形", m: "两条较短边的平方和要等于最长边的平方。", at: [[1, "较短两边的平方和"]] }],
  knowledge: [{ name: "勾股定理的逆定理", content: "如果三角形的三边长 $a$、$b$、$c$ 满足 $a^2+b^2=c^2$，那么这个三角形是直角三角形，$c$ 是斜边。已知三条边长，判断是不是直角三角形时用。" }],
  idea: "每组数都用较小的两个数算平方和，再和最大数的平方比较。",
  steps: [{ title: "每组都比较：较短两边的平方和，最长边的平方", work: [
      "A：$2^2+3^2=4+9=13$，$4^2=16$，$13\\ne16$",
      "B：$3^2+6^2=9+36=45$，$8^2=64$，$45\\ne64$",
      "C：$5^2+7^2=25+49=74$，$9^2=81$，$74\\ne81$",
      "D：$6^2+8^2=36+64=100$，$10^2=100$，两边相等",
      "$\\therefore$ 边长为 $6$，$8$，$10$ 的三角形是直角三角形（勾股定理的逆定理）"],
    why: "题目只给了边长，没有给角，就用边的平方关系来判断直角。" }],
  end: [1, "$6$，$8$，$10$"],
  options: [
    { key: "A", correct: false, reason: "较短两边的平方和是 $13$，最长边的平方是 $16$，不相等。" },
    { key: "B", correct: false, reason: "较短两边的平方和是 $45$，最长边的平方是 $64$，不相等。" },
    { key: "C", correct: false, reason: "较短两边的平方和是 $74$，最长边的平方是 $81$，不相等。" },
    { key: "D", correct: true, reason: "较短两边的平方和与最长边的平方都是 $100$。" }],
  pitfalls: ["把平方算成乘 $2$，例如把 $6^2$ 算成 $12$，结果全错。$6^2=6\\times6=36$。"],
  summary: "三边长判断直角三角形：先找最长边，再看较短两边的平方和是不是等于最长边的平方。" },

"4": { answer: "A",
  keys: [
    { q: "可能性大小最小", m: "不可能事件的可能性是 $0$，比其他事件的可能性都小。", at: [[1, "不可能事件的可能性是 $0$"]] }],
  knowledge: [{ name: "事件的可能性", content: "必然事件一定发生，可能性是 $1$；不可能事件一定不发生，可能性是 $0$；随机事件可能发生也可能不发生，可能性在 $0$ 和 $1$ 之间。比较可能性大小时，先给事件分类。" }],
  idea: "把每个成语说的事翻译成大白话，看能不能发生。根本不能发生的，可能性最小。",
  steps: [{ title: "找出根本不能发生的事", work: [
      "水中捞月：水里只有月亮的倒影，捞不到月亮，是不可能事件",
      "不可能事件的可能性是 $0$，另外三件事都能发生，可能性都大于 $0$"],
    why: "可能性最小只能到 $0$，所以先找不可能事件。" }],
  options: [
    { key: "A", correct: true, reason: "从水里捞出月亮，一定做不到，可能性是 $0$。" },
    { key: "B", correct: false, reason: "一支箭射中两只雕，很难，但有可能发生，可能性大于 $0$。" },
    { key: "C", correct: false, reason: "太阳从东方升起，一定发生，可能性是 $1$。" },
    { key: "D", correct: false, reason: "用绳子一直锯木头，时间长了能把木头锯断，可能性大于 $0$。" }],
  pitfalls: ["看到“一箭双雕”很难做到，就选 B。很难发生的事还是有可能发生，可能性比 $0$ 大。"],
  summary: "比较可能性：不可能事件最小（$0$），必然事件最大（$1$），随机事件在中间。" },

"5": { answer: "B",
  keys: [
    { q: "AB ∥ CD", m: "两直线平行，同位角相等，可以把 $\\angle2$ 搬到直线 $AB$ 上。", at: [[1, "$\\because AB\\parallel CD$"]] },
    { q: "∠2 = 55°", m: "知道 $\\angle2$，就知道和 $\\angle2$ 相等的同位角。", at: [[1, "$\\therefore \\angle3=\\angle2=55^\\circ$"]] },
    { goal: true, q: "∠1 的度数", m: "看 $\\angle1$ 和搬上来的 $55^\\circ$ 角是什么关系。" }],
  knowledge: [
    { name: "平行线的性质", content: "两直线平行，同位角相等。已知平行，要把一个角换到另一条直线上时用。" },
    { name: "邻补角", content: "两条直线相交，相邻的两个角合成一个平角，和是 $180^\\circ$。" }],
  idea: "$\\angle1$ 和 $\\angle2$ 不在同一个交点，先利用平行把 $\\angle2$ 换到直线 $AB$ 上，再用平角 $180^\\circ$ 求 $\\angle1$。",
  steps: [
    { title: "把 $\\angle2$ 换到直线 $AB$ 上", work: [
      "把 $\\angle1$ 右边、直线 $AB$ 上方的角记作 $\\angle3$（图中红色）",
      "$\\because AB\\parallel CD$（已知）",
      "$\\therefore \\angle3=\\angle2=55^\\circ$（两直线平行，同位角相等）"],
      why: "$\\angle3$ 在直线 $AB$ 的上方，$\\angle2$ 在直线 $CD$ 的上方，两个角又都在直线 $EF$ 的右边，位置相同，是同位角。" },
    { title: "用平角求 $\\angle1$", work: [
      "$\\because \\angle1+\\angle3=180^\\circ$（邻补角的定义）",
      "$\\therefore \\angle1=180^\\circ-55^\\circ=125^\\circ$"],
      why: "$\\angle1$ 和 $\\angle3$ 挨在一起，合起来正好是直线 $AB$ 上方的平角。" }],
  crux: 1, end: [2, "$\\therefore \\angle1=180^\\circ-55^\\circ=125^\\circ$"],
  options: [
    { key: "A", correct: false, reason: "用 $90^\\circ-55^\\circ$ 得到 $35^\\circ$，但图中没有直角。" },
    { key: "B", correct: true, reason: "$\\angle1$ 与 $\\angle2$ 的同位角合成平角，所以 $\\angle1$ 是 $125^\\circ$。" },
    { key: "C", correct: false, reason: "$50^\\circ$ 与 $55^\\circ$ 既不相等，加起来也不是 $180^\\circ$，由条件得不到。" },
    { key: "D", correct: false, reason: "把 $\\angle1$ 当成 $\\angle2$ 的同位角了。$\\angle1$ 在直线 $EF$ 的左边，$\\angle2$ 在直线 $EF$ 的右边，位置不同。" }],
  figures: [{ svg: "<svg viewBox=\"0 0 370 240\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"60\" y1=\"85\" x2=\"320\" y2=\"85\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"60\" y1=\"175\" x2=\"320\" y2=\"175\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"243.5\" y1=\"30\" x2=\"110.5\" y2=\"220\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><path d=\"M185 85 A20 20 0 0 1 216.5 68.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><path d=\"M162 175 A20 20 0 0 0 153.5 158.6\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><path d=\"M229 85 A24 24 0 0 0 218.8 65.3\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"2\"/><text x=\"44\" y=\"85\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"336\" y=\"85\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"44\" y=\"175\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"336\" y=\"175\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"255.5\" y=\"24\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"98.5\" y=\"222\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"183\" y=\"56\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\">1</text><text x=\"175\" y=\"157\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\">2</text><text x=\"243\" y=\"68\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#e11d48\">3</text></svg>", caption: "$\\angle3$ 与 $\\angle2$ 是同位角，$\\angle3$ 与 $\\angle1$ 合成平角", legend: [{ color: "#e11d48", style: "mark", label: "新标出的 $\\angle3$，等于 $\\angle2$" }] }],
  pitfalls: ["看到平行就写两个角相等。图中 $\\angle1$ 是钝角，$\\angle2$ 是锐角，不可能相等，先看图再下结论。"],
  summary: "平行线求角：先用同位角或内错角把已知角搬到要求的角旁边，再看两个角是相等还是互补。" },

"6": { answer: "D",
  keys: [
    { q: "m⁴ + m²", src: "选项 A", m: "两项的指数不同，不是同类项，不能合并。选项 B 的减法也一样。", at: [["A", "不是同类项"]] },
    { q: "m⁴ ÷ m²", src: "选项 D", m: "底数相同的幂相除，底数不变，指数相减。", at: [[1, "$m^4\\div m^2=m^{4-2}=m^2$"]] },
    { goal: true, q: "运算正确", m: "把每个左边算一遍，和右边对比。" }],
  knowledge: [
    { name: "同底数幂的乘法和除法", content: "$a^m\\cdot a^n=a^{m+n}$（指数相加）；$a^m\\div a^n=a^{m-n}$，$a\\ne0$（指数相减）。底数相同的幂做乘除时用。" },
    { name: "合并同类项", content: "只有字母相同、相同字母的指数也相同的项，才能合并。" }],
  idea: "先看是加减还是乘除。加减要看是不是同类项，乘除才动指数。",
  steps: [{ title: "算乘法和除法", work: [
      "$m^4\\cdot m^2=m^{4+2}=m^6$（同底数幂相乘，指数相加）",
      "$m^4\\div m^2=m^{4-2}=m^2$（同底数幂相除，指数相减）"],
    why: "乘除法的底数都是 $m$，正好用同底数幂的法则。" }],
  options: [
    { key: "A", correct: false, reason: "$m^4$ 和 $m^2$ 的指数不同，不是同类项，不能合并。把加法当成乘法，才会得到 $m^6$。" },
    { key: "B", correct: false, reason: "$m^4$ 和 $m^2$ 不是同类项，不能合并。把减法当成除法，才会得到 $m^2$。" },
    { key: "C", correct: false, reason: "把指数 $4$ 和 $2$ 相乘了。乘法的指数要相加，应是 $m^6$。" },
    { key: "D", correct: true, reason: "底数 $m$ 不变，指数 $4-2=2$，正确。" }],
  pitfalls: ["看到幂就对指数做加减。$m^4+m^2$ 里没有乘除，指数不能动，这个式子已经是最后结果。"],
  summary: "幂的运算先看符号：乘法指数相加，除法指数相减，加减法只合并同类项。" },

"7": { answer: "B",
  keys: [
    { q: "两边长分别为 2cm，4cm", m: "用这两边的差与这两边的和，框出第三边的范围。", at: [[1, "$4-2<x<4+2$"]] },
    { goal: true, q: "第三边的长可以是", m: "四个数里，哪一个落在这个范围内。" }],
  knowledge: [{ name: "三角形的三边关系", content: "三角形两边的和大于第三边，两边的差小于第三边。所以第三边大于已知两边的差，小于已知两边的和。" }],
  idea: "先求第三边的范围，再看哪个选项在范围里。",
  steps: [{ title: "求第三边的范围", work: [
      "设第三边的长为 $x\\,\\text{cm}$",
      "$4-2<x<4+2$（三角形的三边关系）",
      "$\\therefore 2<x<6$",
      "四个选项里，只有 $4$ 大于 $2$ 且小于 $6$"],
    why: "已知两边，问第三边可以是多少，就想到三边关系。" }],
  end: [1, "只有 $4$ 大于 $2$ 且小于 $6$"],
  options: [
    { key: "A", correct: false, reason: "$2+2=4$，两条短边合起来正好等于长边，三条边会叠在一条直线上。" },
    { key: "B", correct: true, reason: "$2+4>4$，能围成三角形。" },
    { key: "C", correct: false, reason: "$2+4=6$，两条短边合起来正好等于长边，围不成三角形。" },
    { key: "D", correct: false, reason: "$2+4=6$，$6<8$，两条短边合起来还没有长边长，围不成三角形。" }],
  pitfalls: ["以为第三边可以等于 $2$ 或等于 $6$。范围里没有等号，等于时三条边在一条直线上，不是三角形。"],
  summary: "求第三边：两边的差 $<$ 第三边 $<$ 两边的和，两头都不能取等号。" },

"8": { answer: "B",
  keys: [
    { q: "长度相等的固定绳 AB 与 AC", m: "$AB=AC$，所以 $\\triangle ABC$ 是等腰三角形。", at: [[1, "$\\because AB=AC$"]] },
    { q: "B，C 到杆脚 E 的距离相等", m: "$BE=CE$，点 $E$ 又在 $BC$ 上，所以 $E$ 是底边 $BC$ 的中点，$AE$ 是底边上的中线。", at: [[1, "$\\because BE=CE$"]] },
    { q: "点 B，E，C 在同一直线上", m: "说明点 $E$ 在底边 $BC$ 上。如果 $E$ 不在 $BC$ 上，只有 $BE=CE$，还不能说 $E$ 是 $BC$ 的中点。", at: [[1, "点 $E$ 在 $BC$ 上"]] },
    { goal: true, q: "依据是", m: "由等腰、底边中点得到垂直，用的是哪条性质。" }],
  knowledge: [{ name: "等腰三角形三线合一", content: "等腰三角形顶角的平分线、底边上的中线、底边上的高是同一条线段。知道其中一条，就能推出另外两条。" }],
  idea: "先把绳子和地面看成等腰三角形，再看 $DE$ 上的 $AE$ 是这个三角形里的什么线。",
  steps: [{ title: "把实物看成等腰三角形", work: [
      "$\\because AB=AC$（两条绳子一样长）",
      "$\\therefore \\triangle ABC$ 是等腰三角形，$BC$ 是底边",
      "$\\because BE=CE$，点 $E$ 在 $BC$ 上（已知）",
      "$\\therefore AE$ 是底边 $BC$ 上的中线",
      "$\\therefore AE\\perp BC$（等腰三角形三线合一）", "$\\because$ 点 $A$ 在 $DE$ 上，$\\therefore DE\\perp BC$"],
    why: "条件给了“两边相等”和“底边中点”，结论是“垂直”，正好是三线合一。" }],
  options: [
    { key: "A", correct: false, reason: "“等角对等边”是由角相等推出边相等，题目没有给相等的角，要得到的也不是边相等。" },
    { key: "B", correct: true, reason: "底边上的中线 $AE$ 也是底边上的高，所以 $DE\\perp BC$。" },
    { key: "C", correct: false, reason: "“两点之间线段最短”说的是长度，不能推出垂直。" },
    { key: "D", correct: false, reason: "“垂线段最短”是已经垂直了再比长短，不能用来说明垂直。" }],
  pitfalls: ["看到结论里有垂直就选“垂线段最短”。要看条件是什么、结论是什么，两头都对上才是依据。"],
  summary: "等腰三角形中出现底边中点，马上想三线合一，可以得到垂直和角平分。" },

"9": { answer: "B",
  keys: [
    { q: "AB = 1.6 米", m: "$AB$ 减去和学生一样高的一段，就是感应器比学生头顶高出多少。", at: [[2, "$AE=AB-BE=1.6-1.1=0.5$"]] },
    { q: "身高 1.1 米的学生 CD", m: "学生站直时，$CD$ 与 $AB$ 都垂直于地面，所以 $AB$ 靠下的一段也长 $1.1$ 米。", at: [[1, "$BE=CD=1.1$"]] },
    { q: "CB = 1.2 米", m: "这是学生到门的水平距离，也就是直角三角形的一条直角边。", at: [[1, "$\\therefore DE=CB=1.2$"]] },
    { goal: true, q: "感应长度 AD", m: "$AD$ 是斜着的线段，要放进直角三角形里求。" }],
  knowledge: [{ name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方：$a^2+b^2=c^2$（$c$ 是斜边）。求直角三角形的边长时用。" }],
  idea: "$AD$ 是斜线段，图中还没有以 $AD$ 为边的直角三角形，所以从点 $D$ 作水平线造一个。先求两条直角边，再求斜边 $AD$。",
  steps: [
    { title: "作垂线，造直角三角形", work: [
      "过点 $D$ 作 $DE\\perp AB$ 于点 $E$（图中红色虚线）",
      "$\\because CD\\perp BC$，$AB\\perp BC$，$DE\\perp AB$",
      "$\\therefore$ 四边形 $BCDE$ 是长方形（四个角都是直角）",
      "$\\therefore DE=CB=1.2$ 米，$BE=CD=1.1$ 米（长方形的对边相等）"],
      why: "要求斜线段的长，就想办法让它成为直角三角形的斜边。" },
    { title: "求直角边 $AE$", work: ["$AE=AB-BE=1.6-1.1=0.5$（米）"],
      why: "线段 $AB$ 被点 $E$ 分成 $AE$ 和 $BE$ 两段，$AB$、$BE$ 都知道了。" },
    { title: "用勾股定理求 $AD$", work: [
      "在 $\\text{Rt}\\triangle AED$ 中，$\\angle AED=90^\\circ$",
      "$AD^2=DE^2+AE^2=1.2^2+0.5^2$（勾股定理）",
      "$AD^2=1.44+0.25=1.69$",
      "$\\because 1.3^2=1.69$，$AD>0$",
      "$\\therefore AD=1.3$（米）"],
      why: "两条直角边 $DE$、$AE$ 都求出来了，斜边 $AD$ 就能算。" }],
  crux: 1, end: [3, "$\\therefore AD=1.3$（米）"],
  options: [
    { key: "A", correct: false, reason: "$1.2$ 米是水平距离 $DE$，斜边 $AD$ 一定比直角边 $DE$ 长。" },
    { key: "B", correct: true, reason: "直角边是 $1.2$ 米和 $0.5$ 米，斜边是 $1.3$ 米。" },
    { key: "C", correct: false, reason: "$1.5^2=2.25$，不等于 $AD^2$ 的值 $1.69$。" },
    { key: "D", correct: false, reason: "忘了减去学生的身高，直接用 $1.6$ 米和 $1.2$ 米当直角边，才会得到 $2$ 米。" }],
  figures: [{ svg: "<svg viewBox=\"0 0 380 275\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"270,40 120,102.5 270,102.5\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"270\" y1=\"40\" x2=\"270\" y2=\"240\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"120\" y1=\"240\" x2=\"270\" y2=\"240\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"120\" y1=\"240\" x2=\"120\" y2=\"102.5\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"120\" y1=\"102.5\" x2=\"270\" y2=\"40\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"120\" y1=\"102.5\" x2=\"270\" y2=\"102.5\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polyline points=\"261,102.5 261,93.5 270,93.5\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><polyline points=\"270,231 261,231 261,240\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><polyline points=\"120,231 129,231 129,240\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"270\" y=\"24\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"284\" y=\"254\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"106\" y=\"254\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"104\" y=\"102.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"286\" y=\"102.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><text x=\"195\" y=\"116.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#e11d48\">1.2</text><text x=\"290\" y=\"71.2\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#2563eb\">0.5</text><text x=\"290\" y=\"171.2\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\">1.1</text><text x=\"102\" y=\"171.2\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\">1.1</text><text x=\"195\" y=\"254\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\">1.2</text><line x1=\"318\" y1=\"40\" x2=\"318\" y2=\"240\" stroke=\"#1f2937\" stroke-width=\"1\"/><line x1=\"313\" y1=\"40\" x2=\"323\" y2=\"40\" stroke=\"#1f2937\" stroke-width=\"1\"/><line x1=\"313\" y1=\"240\" x2=\"323\" y2=\"240\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"336\" y=\"140\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\">1.6</text></svg>", caption: "作 $DE\\perp AB$，得到直角三角形 $AED$（单位：米）", legend: [{ color: "#e11d48", style: "dash", label: "新作的垂线 $DE$，长 $1.2$ 米" }, { color: "#2563eb", style: "fill", label: "直角三角形 $AED$，$AD$ 是斜边" }] }],
  pitfalls: ["把 $AB=1.6$ 米直接当直角边。直角边是感应器比头顶高出的 $AE$，要先减去身高 $1.1$ 米。"],
  summary: "实际问题求斜线段：作水平线或竖直线造直角三角形，找准两条直角边，再用勾股定理。" },

"10": { answer: "A",
  keys: [
    { q: "m 是大于 0 的整数", m: "$m$ 是整数，所以 $4m$ 一定是 $4$ 的倍数。", at: [[2, "$\\because m$ 是整数"]] },
    { q: "(m + 1)² - (m - 1)²", m: "两个完全平方相减，展开后很多项会消掉。", at: [[1, "$(m+1)^2-(m-1)^2$"]] },
    { goal: true, q: "一定是", m: "对每一个正整数 $m$ 都要成立，不能只对某几个成立。" }],
  knowledge: [{ name: "完全平方公式", content: "$(a+b)^2=a^2+2ab+b^2$，$(a-b)^2=a^2-2ab+b^2$。展开两数和或两数差的平方时用。" }],
  idea: "先把式子化简，看化简结果里有哪个固定的倍数。",
  steps: [
    { title: "化简式子", work: [
      "$(m+1)^2-(m-1)^2$",
      "$=(m^2+2m+1)-(m^2-2m+1)$（完全平方公式）",
      "$=m^2+2m+1-m^2+2m-1$（去括号）",
      "$=4m$（合并同类项）"],
      why: "式子比较长，看不出倍数，化简以后就看得出来。" },
    { title: "判断倍数", work: ["$\\because m$ 是整数", "$\\therefore 4m$ 一定是 $4$ 的倍数"],
      why: "$4m$ 就是 $4$ 乘一个整数。" }],
  crux: 1, end: [2, "$\\therefore 4m$ 一定是 $4$ 的倍数"],
  options: [
    { key: "A", correct: true, reason: "化简结果是 $4m$，$m$ 取任何正整数，都是 $4$ 的倍数。" },
    { key: "B", correct: false, reason: "取 $m=1$，结果是 $4$，不是 $8$ 的倍数。" },
    { key: "C", correct: false, reason: "取 $m=1$，结果是 $4$，不是 $12$ 的倍数。" },
    { key: "D", correct: false, reason: "取 $m=1$，结果是 $4$，不是 $16$ 的倍数。" }],
  check: "取 $m=3$ 代入原式：$(3+1)^2-(3-1)^2=16-4=12$，而 $4\\times3=12$，化简结果正确。",
  pitfalls: ["去括号时忘记变号，把 $-(m^2-2m+1)$ 写成 $-m^2-2m+1$，结果会错。括号前是减号，括号里每一项都要变号。"],
  summary: "判断一个式子一定是几的倍数：先化简成“一个数乘整数”的样子，再看这个数。" },

"11": { answer: "A",
  keys: [
    { q: "AB = 7cm，BC = 10cm", m: "$BC=10$ 用来表示 $PC$；$AB=7$ 是点 $M$ 到 $BC$ 的距离。", at: [[1, "$PC=BC-BP=10-3x$"], [2, "都等于 $AB=7\\,\\text{cm}$"]] },
    { q: "以 3cm/s 的速度运动", m: "路程 $=$ 速度 $\\times$ 时间，所以 $BP=3x$。", at: [[1, "$BP=3x$"]] },
    { q: "点 M 是边 AD 上任意一点", m: "$AD\\parallel BC$，点 $M$ 在 $AD$ 上怎样动，到 $BC$ 的距离都不变。", at: [[2, "点 $M$ 在 $AD$ 上"]] },
    { goal: true, q: "S 与 x 之间的关系式", m: "用含 $x$ 的式子表示 $\\triangle MPC$ 的面积。" }],
  knowledge: [
    { name: "三角形的面积", content: "三角形的面积 $=\\dfrac{1}{2}\\times$ 底 $\\times$ 高。" },
    { name: "平行线间的距离", content: "两条平行线中，一条直线上任意一点到另一条直线的距离都相等。顶点在平行线上移动时，三角形的高不变。" }],
  idea: "把 $PC$ 当底，点 $M$ 到 $BC$ 的距离当高。先用 $x$ 表示底，再找高。",
  steps: [
    { title: "用 $x$ 表示底 $PC$", work: ["$BP=3x$（路程 $=$ 速度 $\\times$ 时间）", "$PC=BC-BP=10-3x$"],
      why: "点 $P$ 从 $B$ 往 $C$ 走，走过的是 $BP$，剩下的才是 $PC$。点 $P$ 不与点 $C$ 重合，所以 $PC$ 的长大于 $0$，$\\triangle MPC$ 一直存在。" },
    { title: "找出 $PC$ 边上的高", work: [
      "$\\because$ 四边形 $ABCD$ 是长方形，$\\therefore AD\\parallel BC$，$AB\\perp BC$",
      "$\\because$ 点 $M$ 在 $AD$ 上",
      "$\\therefore$ 点 $M$ 到 $BC$ 的距离和点 $A$ 到 $BC$ 的距离相等，都等于 $AB=7\\,\\text{cm}$（平行线间的距离处处相等）"],
      why: "“任意一点”提醒我们，点 $M$ 在哪里不影响高。" },
    { title: "写出面积", work: ["$S=\\dfrac{1}{2}\\times PC\\times7$（三角形的面积公式）", "$=\\dfrac{1}{2}\\times(10-3x)\\times7=\\dfrac{7}{2}(10-3x)$（把 $PC=10-3x$ 代入）"],
      why: "底和高都有了，直接代入面积公式。" }],
  crux: 2, end: [3, "$=\\dfrac{1}{2}\\times(10-3x)\\times7=\\dfrac{7}{2}(10-3x)$"],
  options: [
    { key: "A", correct: true, reason: "底 $10-3x$，高 $7$，再乘 $\\dfrac{1}{2}$，正确。" },
    { key: "B", correct: false, reason: "求三角形的面积时漏乘了 $\\dfrac{1}{2}$。" },
    { key: "C", correct: false, reason: "把 $BP=3x$ 当成了底。$\\triangle MPC$ 的底是 $PC$，不是 $BP$。" },
    { key: "D", correct: false, reason: "点 $M$ 虽然会动，但点 $M$ 到 $BC$ 的距离一直是 $7\\,\\text{cm}$，面积能确定。" }],
  pitfalls: ["看到 $3x$ 就当成三角形的底。先在图上描出 $\\triangle MPC$，看清底边是 $PC$。"],
  summary: "动点求面积：先用时间表示走过的路程，再表示底，最后看高变不变。" },

"12": { answer: "C",
  keys: [
    { q: "∠ACB = 90°", m: "另外两个锐角的和是 $90^\\circ$。", at: [[1, "$\\because \\angle ACB=90^\\circ$"], [3, "$\\angle ABC=90^\\circ-\\angle CAB$"]] },
    { q: "角平分线 AD、BE 相交于点 P", m: "$AD$、$BE$ 各把一个角平分成两半，得到相等的角。", at: [[1, "$\\because AD$、$BE$ 是角平分线"], [2, "$\\because \\angle ABP=\\angle FBP$"], [3, "$\\therefore \\angle PAH=\\dfrac{1}{2}\\angle CAB$"], [4, "$\\therefore \\angle PAH=\\angle BAP$"]] },
    { q: "PF ⊥ AD", m: "$PF$ 与 $AD$ 相交成的角都是 $90^\\circ$。", at: [[2, "$\\because PF\\perp AD$"], [3, "$\\because PF\\perp AD$"], [4, "$\\because \\angle APH=\\angle FPD=90^\\circ$"]] },
    { goal: true, q: "正确的个数", m: "四个结论一个一个判断，再数对的有几个。" }],
  knowledge: [
    { name: "三角形内角和", content: "三角形三个内角的和是 $180^\\circ$；直角三角形的两个锐角的和是 $90^\\circ$。" },
    { name: "全等三角形的判定 ASA", content: "两角和它们的夹边分别相等的两个三角形全等。全等后，对应边、对应角都相等。" }],
  idea: "按顺序判断。先求 $\\angle APB$，再用 $\\angle APB$ 证明第一对全等，全等得到的等边、等角接着用来判断结论③和④。",
  steps: [
    { title: "判断结论①", work: [
      "$\\because \\angle ACB=90^\\circ$",
      "$\\therefore \\angle CAB+\\angle ABC=90^\\circ$（直角三角形的两个锐角互余）",
      "$\\because AD$、$BE$ 是角平分线",
      "$\\therefore \\angle PAB+\\angle PBA=\\dfrac{1}{2}(\\angle CAB+\\angle ABC)=45^\\circ$（角平分线的定义）",
      "$\\therefore \\angle APB=180^\\circ-45^\\circ=135^\\circ$（三角形内角和是 $180^\\circ$），①正确"],
      why: "两个半角单独求不出来，但它们的和正好是 $90^\\circ$ 的一半。" },
    { title: "判断结论②", work: [
      "$\\angle BPD=180^\\circ-\\angle APB=180^\\circ-135^\\circ=45^\\circ$（邻补角的定义）",
      "$\\because PF\\perp AD$，$\\therefore \\angle FPD=90^\\circ$（垂直的定义）",
      "$\\therefore \\angle FPB=\\angle FPD+\\angle BPD=90^\\circ+45^\\circ=135^\\circ$",
      "$\\therefore \\angle APB=\\angle FPB$",
      "又 $\\because \\angle ABP=\\angle FBP$（$BE$ 平分 $\\angle ABC$），$BP=BP$（公共边）",
      "$\\therefore \\triangle ABP\\cong\\triangle FBP$（ASA），②正确"],
      why: "$\\triangle ABP$ 和 $\\triangle FBP$ 有公共边 $BP$ 和一对相等的角，再找一对角相等就够了。" },
    { title: "判断结论③", work: [
      "$\\because AD$ 平分 $\\angle CAB$，$\\therefore \\angle PAH=\\dfrac{1}{2}\\angle CAB$（角平分线的定义）",
      "$\\because PF\\perp AD$，$\\therefore \\angle APH=90^\\circ$（垂直的定义）",
      "在 $\\text{Rt}\\triangle APH$ 中，$\\angle AHP=90^\\circ-\\angle PAH=90^\\circ-\\dfrac{1}{2}\\angle CAB$（直角三角形的两个锐角互余）",
      "在 $\\text{Rt}\\triangle ABC$ 中，$\\angle ABC=90^\\circ-\\angle CAB$（直角三角形的两个锐角互余）",
      "$\\because \\dfrac{1}{2}\\angle CAB\\ne\\angle CAB$",
      "$\\therefore \\angle AHP\\ne\\angle ABC$，③错误"],
      why: "把 $\\angle AHP$ 和 $\\angle ABC$ 都用 $\\angle CAB$ 表示，就能比较是不是相等。" },
    { title: "判断结论④", work: [
      "$\\because \\triangle ABP\\cong\\triangle FBP$（第 2 步已证）",
      "$\\therefore AP=FP$，$AB=FB$，$\\angle BAP=\\angle BFP$（全等三角形的对应边、对应角相等）",
      "$\\because AD$ 平分 $\\angle CAB$，$\\therefore \\angle PAH=\\angle BAP$（角平分线的定义）",
      "$\\therefore \\angle PAH=\\angle PFD$（等量代换，$\\angle PFD$ 就是 $\\angle BFP$）",
      "又 $\\because \\angle APH=\\angle FPD=90^\\circ$（$PF\\perp AD$）",
      "$\\therefore \\triangle APH\\cong\\triangle FPD$（ASA）",
      "$\\therefore AH=FD$（全等三角形的对应边相等）",
      "$\\therefore AH+BD=FD+BD=FB=AB$，④正确"],
      why: "$AH$ 和 $BD$ 不在一条线上，要把 $AH$ 换成 $BC$ 所在直线上的线段 $FD$，才能和 $BD$ 接起来。" }],
  crux: 2,
  options: [
    { key: "A", correct: false, reason: "只认出结论①，漏了②和④。" },
    { key: "B", correct: false, reason: "认出①和②，没有想到把 $AH$ 换成 $FD$，漏了④。" },
    { key: "C", correct: true, reason: "①②④正确，③错误，共 $3$ 个。" },
    { key: "D", correct: false, reason: "把③也当成对的。$\\angle AHP$ 是 $90^\\circ$ 减去半个 $\\angle CAB$，$\\angle ABC$ 是 $90^\\circ$ 减去整个 $\\angle CAB$，两个角不相等。" }],
  pitfalls: ["凭图上看着差不多就判断③正确。$\\angle AHP$ 和 $\\angle ABC$ 相差 $\\dfrac{1}{2}\\angle CAB$，要算出来再比。", "写全等时对应点写乱。$A$ 对应 $F$，$B$ 对应 $B$，$P$ 对应 $P$，对应错了，后面的等边、等角就找错。"],
  summary: "多结论题按顺序判断，前面证出的结论后面接着用；证明“两条线段的和等于第三条”，先用全等把两条线段换到同一条直线上。" },

"13": { answer: "$x$",
  keys: [
    { q: "x⁵ ÷ x⁴", m: "底数都是 $x$，是同底数幂相除，指数相减。", at: [[1, "$x^5\\div x^4=x^{5-4}$"]] }],
  knowledge: [{ name: "同底数幂的除法", content: "$a^m\\div a^n=a^{m-n}$（$a\\ne0$）。底数相同的幂相除，底数不变，指数相减。" }],
  idea: "底数相同，直接把指数相减。",
  steps: [{ title: "指数相减", work: ["$x^5\\div x^4=x^{5-4}$（同底数幂相除，底数不变，指数相减）", "$=x^1=x$"],
    why: "除号两边的底数都是 $x$，正好能用同底数幂的除法。" }],
  end: [1, "$=x^1=x$"],
  check: "用乘法验：$x\\cdot x^4=x^5$，正确。",
  pitfalls: ["把结果写成 $1$。指数是 $5-4=1$，结果是 $x$ 的 $1$ 次方，也就是 $x$，不是数字 $1$。"],
  summary: "同底数幂相除，底数不变，指数相减。" },

"14": { answer: "$\\dfrac{1}{2}$",
  keys: [
    { q: "6 个红球、4 个白球和 2 个黄球", m: "三种球的个数加起来，就是所有可能的结果数。", at: [[1, "$6+4+2=12$"]] },
    { q: "除颜色外完全相同", m: "每个球被摸到的可能性一样大，可以用个数的比求概率。", at: [[2, "每个球被摸到的可能性相同"]] },
    { goal: true, q: "摸到红球的概率", m: "用红球的个数除以球的总数。" }],
  knowledge: [{ name: "等可能事件的概率", content: "如果一共有 $n$ 种可能性相同的结果，事件 $A$ 包含其中的 $m$ 种，那么 $P(A)=\\dfrac{m}{n}$。" }],
  idea: "先算一共有多少个球，再用红球个数除以总数。",
  steps: [
    { title: "求球的总数", work: ["$6+4+2=12$（个）"], why: "概率的分母是全部结果的个数，不是除红球以外的球的个数。" },
    { title: "求概率", work: ["每个球被摸到的可能性相同，红球有 $6$ 个", "$P(\\text{摸到红球})=\\dfrac{6}{12}=\\dfrac{1}{2}$（等可能事件的概率公式）"], why: "摸到任何一个红球都算“摸到红球”，所以分子是 $6$。" }],
  crux: 1, end: [2, "$P(\\text{摸到红球})=\\dfrac{6}{12}=\\dfrac{1}{2}$"],
  pitfalls: ["分母只写白球和黄球的 $6$ 个，得到 $1$。分母要把红球也算进去，是 $12$。"],
  summary: "摸球求概率：要摸的球的个数，除以所有球的个数，再约分。" },

"15": { answer: "$8$",
  keys: [
    { q: "$x$ 取 $1,2,3,4,5$，$y$ 是 $4,8,12,16,20$", src: "题图的表格", m: "每多 $1$ 人，就多 $4$ 棵，也就是平均每人栽 $4$ 棵。", at: [[1, "$\\therefore y=4x$"]] },
    { q: "幼苗总数量为 32 棵", m: "$32$ 是总棵数，对应的是 $y$，不是人数 $x$。", at: [[2, "把 $y=32$ 代入 $y=4x$"]] }],
  knowledge: [{ name: "用关系式表示变量之间的关系", content: "观察表格里两个量的对应数值，找出不变的规律，写成关系式。知道其中一个量，就能求另一个量。" }],
  idea: "先从表格里找出棵数和人数的关系式，再把 $32$ 代进去求人数。",
  steps: [
    { title: "从表格找规律", work: ["$4\\div1=4$，$8\\div2=4$，$12\\div3=4$，$16\\div4=4$，$20\\div5=4$", "棵数总是人数的 $4$ 倍", "$\\therefore y=4x$"],
      why: "表格里没有 $32$，要先找规律，写出关系式。" },
    { title: "求人数", work: ["把 $y=32$ 代入 $y=4x$，得 $4x=32$", "$x=32\\div4=8$（两边都除以 $4$）"], why: "$y$ 表示棵数，$32$ 棵就是 $y=32$。" }],
  crux: 1, end: [2, "$x=32\\div4=8$"],
  check: "接着表格往下写：$6$ 人 $24$ 棵，$7$ 人 $28$ 棵，$8$ 人 $32$ 棵，结果一致。",
  pitfalls: ["把 $32$ 当成人数代入 $x$，得到 $4\\times32=128$。题目说的“$32$ 棵”是幼苗数，要代入 $y$。"],
  summary: "表格题先找两个量的倍数关系，写出关系式，再代入求值；代入前看清给的是哪个量。" },

"16": { answer: "$10$",
  keys: [
    { q: "a + b = 2，a - b = 5", m: "正好是平方差公式里的两个因式，不用分别求 $a$ 和 $b$。", at: [[1, "$=2\\times5=10$"]] },
    { goal: true, q: "a² - b²", m: "这是两个数的平方差，可以写成和与差的积。" }],
  knowledge: [{ name: "平方差公式", content: "$(a+b)(a-b)=a^2-b^2$，反过来 $a^2-b^2=(a+b)(a-b)$。知道两数的和与差，求平方差时用。" }],
  idea: "把 $a^2-b^2$ 写成 $(a+b)(a-b)$，再把两个已知的数整体代入。",
  steps: [{ title: "用平方差公式，整体代入", work: ["$a^2-b^2=(a+b)(a-b)$（平方差公式）", "$=2\\times5=10$（把 $a+b=2$，$a-b=5$ 代入）"],
    why: "已知的是“和”与“差”，要求的是“平方差”，三样东西都在平方差公式里。" }],
  end: [1, "$=2\\times5=10$"],
  check: "把 $a+b=2$ 与 $a-b=5$ 的左边、右边分别相加，得 $2a=7$，所以 $a=3.5$。再由 $a+b=2$，得 $b=2-3.5=-1.5$。$3.5^2-(-1.5)^2=12.25-2.25=10$，结果一致。",
  pitfalls: ["写成 $a^2-b^2=(a-b)^2=25$。$(a-b)^2$ 展开是 $a^2-2ab+b^2$，和 $a^2-b^2$ 不是一回事。"],
  summary: "知道 $a+b$ 和 $a-b$，求 $a^2-b^2$，直接把 $a+b$ 的值和 $a-b$ 的值相乘。" },

"17": { answer: "$\\dfrac{3}{8}$",
  keys: [
    { q: "AD 是 △ABC 的角平分线", m: "角平分线上的点到角两边的距离相等，所以点 $D$ 到 $AB$、$AC$ 的距离相等，$\\triangle ABD$ 和 $\\triangle ACD$ 就有相等的高。", at: [[1, "$\\because AD$ 平分 $\\angle BAC$"]] },
    { q: "AB = 5，AC = 3", m: "把 $AB$、$AC$ 当成两个小三角形的底。", at: [[2, "$S_{\\triangle ABD}=\\dfrac{1}{2}\\times AB\\times DE=\\dfrac{1}{2}\\times5\\times h=\\dfrac{5}{2}h$"], [2, "$S_{\\triangle ACD}=\\dfrac{1}{2}\\times AC\\times DF=\\dfrac{1}{2}\\times3\\times h=\\dfrac{3}{2}h$"]] },
    { goal: true, q: "S△ACD / S△ABC", m: "分母是整个大三角形的面积，不是 $\\triangle ABD$ 的面积。" }],
  knowledge: [
    { name: "角平分线的性质", content: "角平分线上的点到这个角两边的距离相等。已知角平分线，要找相等的高时用。" },
    { name: "三角形的面积", content: "三角形的面积 $=\\dfrac{1}{2}\\times$ 底 $\\times$ 高。高相等时，面积的比等于底的比。" }],
  idea: "从点 $D$ 向 $AB$、$AC$ 作垂线，得到两条相等的高。分别写出两个小三角形的面积，再求比。",
  steps: [
    { title: "作两条相等的高", work: [
      "过点 $D$ 作 $DE\\perp AB$ 于点 $E$，$DF\\perp AC$ 于点 $F$（图中红色虚线）",
      "$\\because AD$ 平分 $\\angle BAC$",
      "$\\therefore DE=DF$（角平分线上的点到角两边的距离相等）"],
      why: "看到角平分线，又要求面积，就想到从角平分线上的点向两边作垂线。" },
    { title: "写出两个小三角形的面积", work: [
      "设 $DE=DF=h$（$h$ 表示这两条高的长）",
      "$S_{\\triangle ABD}=\\dfrac{1}{2}\\times AB\\times DE=\\dfrac{1}{2}\\times5\\times h=\\dfrac{5}{2}h$",
      "$S_{\\triangle ACD}=\\dfrac{1}{2}\\times AC\\times DF=\\dfrac{1}{2}\\times3\\times h=\\dfrac{3}{2}h$"],
      why: "$AB=5$，$AC=3$ 是已知的边，用它们当底，高就是 $DE$ 和 $DF$。" },
    { title: "求比值", work: [
      "$S_{\\triangle ABC}=S_{\\triangle ABD}+S_{\\triangle ACD}=\\dfrac{5}{2}h+\\dfrac{3}{2}h=4h$",
      "$\\dfrac{S_{\\triangle ACD}}{S_{\\triangle ABC}}=\\dfrac{3}{2}h\\div4h=\\dfrac{3}{2}\\times\\dfrac{1}{4}=\\dfrac{3}{8}$"],
      why: "大三角形由两个小三角形拼成，面积要加起来。" }],
  crux: 1, end: [3, "$\\dfrac{S_{\\triangle ACD}}{S_{\\triangle ABC}}=\\dfrac{3}{2}h\\div4h=\\dfrac{3}{2}\\times\\dfrac{1}{4}=\\dfrac{3}{8}$"],
  figures: [{ svg: "<svg viewBox=\"0 0 400 240\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"287.3,42.6 241.2,205 365,205\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"287.3\" y1=\"42.6\" x2=\"35\" y2=\"205\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"35\" y1=\"205\" x2=\"365\" y2=\"205\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"365\" y1=\"205\" x2=\"287.3\" y2=\"42.6\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"287.3\" y1=\"42.6\" x2=\"241.2\" y2=\"205\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"241.2\" y1=\"205\" x2=\"180.8\" y2=\"111.1\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"241.2\" y1=\"205\" x2=\"341.9\" y2=\"156.8\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polyline points=\"185.2,117.9 191.9,113.5 187.6,106.8\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><polyline points=\"334.7,160.3 331.3,153 338.5,149.6\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><path d=\"M265.4 56.7 A26 26 0 0 0 280.2 67.7\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.8\"/><path d=\"M279.1 71.5 A30 30 0 0 0 300.2 69.7\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.8\"/><text x=\"287.3\" y=\"29.6\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"22\" y=\"210\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"378\" y=\"210\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"241.2\" y=\"220\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"172.8\" y=\"99.1\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><text x=\"355.9\" y=\"156.8\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F</text><text x=\"149.1\" y=\"109.8\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\">5</text><text x=\"326.9\" y=\"90.2\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\">3</text></svg>", caption: "从点 $D$ 向 $AB$、$AC$ 作垂线，$DE=DF$", legend: [{ color: "#e11d48", style: "dash", label: "新作的垂线 $DE$、$DF$，长度相等" }, { color: "#16a34a", style: "mark", label: "角平分线 $AD$ 分成的两个相等的角" }, { color: "#2563eb", style: "fill", label: "要求面积的 $\\triangle ACD$" }] }],
  pitfalls: ["把答案写成 $\\dfrac{3}{5}$。$\\dfrac{3}{5}$ 是 $\\triangle ACD$ 与 $\\triangle ABD$ 的面积比，题目的分母是 $\\triangle ABC$ 的面积。"],
  summary: "角平分线遇到面积：向角的两边作垂线得到等高，两个小三角形面积的比就等于 $AB:AC$。求小三角形占大三角形的几分之几，分母要用两个小三角形的面积和。" },

"18": { answer: "$17$",
  keys: [
    { q: "最小的数是 n，最大的数是 (n² + 1)/2", m: "法则Ⅰ里，$n$ 是奇数，知道最大数是 $25$ 就能求 $n$。", at: [[1, "$\\dfrac{m^2+1}{2}=25$"]] },
    { q: "最小的数是 n，最大的数是 (n/2)² + 1", m: "法则Ⅱ里，$n$ 是偶数，用来检查 $m$ 能不能是偶数，后面也用来求最后的答案。", at: [[2, "$\\left(\\dfrac{m}{2}\\right)^2+1=25$"], [3, "$\\left(\\dfrac{8}{2}\\right)^2+1=4^2+1=17$"]] },
    { q: "最小的数是 m，最大数是 25", m: "不知道 $m$ 是奇数还是偶数，两种情况都要试。", at: [[1, "若 $m$ 是奇数"], [2, "若 $m$ 是偶数"]] },
    { q: "最小的数是 m + 1", m: "求出 $m$ 以后加 $1$，再看是奇数还是偶数，选对法则。", at: [[3, "$m+1=7+1=8$"]] }],
  knowledge: [{ name: "勾股数", content: "三个正整数，如果较小两个数的平方和等于最大数的平方，就叫一组勾股数。例如 $7$，$24$，$25$：$7^2+24^2=25^2$。" }],
  idea: "先用“最大数是 $25$”求 $m$，奇数用法则Ⅰ，偶数用法则Ⅱ，两种都试。求出 $m$ 后算 $m+1$，再选法则求最大数。",
  steps: [
    { title: "假设 $m$ 是奇数，用法则Ⅰ", work: [
      "若 $m$ 是奇数，则 $\\dfrac{m^2+1}{2}=25$（法则Ⅰ中的最大数）",
      "$m^2+1=50$（两边都乘 $2$）",
      "$m^2=49$（两边都减 $1$）",
      "$\\because m>0$，$7^2=49$，$\\therefore m=7$",
      "$7$ 是大于 $1$ 的奇数，符合法则Ⅰ的要求"],
      why: "题目给的是最大数 $25$，所以让法则里最大数的式子等于 $25$。" },
    { title: "假设 $m$ 是偶数，用法则Ⅱ", work: [
      "若 $m$ 是偶数，则 $\\left(\\dfrac{m}{2}\\right)^2+1=25$（法则Ⅱ中的最大数）",
      "$\\left(\\dfrac{m}{2}\\right)^2=24$（两边都减 $1$）",
      "$m$ 是偶数时，$\\dfrac{m}{2}$ 是整数，但 $4^2=16$，$5^2=25$，没有整数的平方等于 $24$",
      "$\\therefore m$ 不是偶数，只能是 $m=7$"],
      why: "题目没有说 $m$ 是奇数还是偶数，要检查另一种情况，防止漏掉答案。" },
    { title: "求另一组的最大数", work: [
      "$m+1=7+1=8$，$8$ 是大于 $4$ 的偶数，用法则Ⅱ",
      "最大数是 $\\left(\\dfrac{8}{2}\\right)^2+1=4^2+1=17$"],
      why: "最小数从奇数 $7$ 变成了偶数 $8$，法则也要跟着换。" }],
  crux: 1, end: [3, "$\\left(\\dfrac{8}{2}\\right)^2+1=4^2+1=17$"],
  check: "法则Ⅱ中间的数是 $4^2-1=15$。$8^2+15^2=64+225=289$，$17^2=289$，所以 $8$，$15$，$17$ 是勾股数。",
  pitfalls: ["求出 $m+1=8$ 后仍用法则Ⅰ，得到 $\\dfrac{8^2+1}{2}=32.5$，不是整数。$8$ 是偶数，要用法则Ⅱ。"],
  summary: "用给出的法则做题：先看数是奇数还是偶数，选对法则，再列等式求值。",
  stemIssue: "题目没有写明“这两组勾股数都由罗士琳法则得到”。$15$，$20$，$25$ 也是最大数为 $25$ 的勾股数，但用法则Ⅰ、Ⅱ得不到这一组。按题意只考虑由法则得到的勾股数，答案是 $17$。" },

"19": { answer: "$5a^8$",
  keys: [
    { q: "a³·a⁵", m: "底数相同的幂相乘，指数相加。", at: [[1, "$a^3\\cdot a^5=a^{3+5}=a^8$"]] },
    { q: "(-2a⁴)²", m: "括号里的 $-2$ 和 $a^4$ 都要平方。", at: [[2, "$(-2a^4)^2=(-2)^2\\cdot(a^4)^2=4a^8$"]] }],
  knowledge: [
    { name: "同底数幂的乘法", content: "$a^m\\cdot a^n=a^{m+n}$，底数不变，指数相加。" },
    { name: "积的乘方和幂的乘方", content: "$(ab)^n=a^nb^n$，每个因数都要乘方；$(a^m)^n=a^{mn}$，指数相乘。" }],
  idea: "先分别算乘法和乘方，得到同类项后再合并。",
  steps: [
    { title: "算 $a^3\\cdot a^5$", work: ["$a^3\\cdot a^5=a^{3+5}=a^8$（同底数幂相乘，指数相加）"], why: "两个幂的底数都是 $a$，中间是乘号。" },
    { title: "算 $(-2a^4)^2$", work: ["$(-2a^4)^2=(-2)^2\\cdot(a^4)^2=4a^8$（积的乘方，幂的乘方）"], why: "平方在括号外面，括号里每个因数都要平方，$(a^4)^2$ 的指数是 $4\\times2=8$。" },
    { title: "合并同类项", work: ["原式 $=a^8+4a^8=5a^8$（合并同类项）"], why: "$a^8$ 和 $4a^8$ 的字母、指数都相同，系数 $1+4=5$。" }],
  crux: 2, end: [3, "$=a^8+4a^8=5a^8$"],
  check: "取 $a=1$：原式 $=1+(-2)^2=5$，$5a^8=5$，一致。",
  pitfalls: ["$-2$ 没有平方，写成 $-2a^8$，或者平方后忘了变成正数，写成 $-4a^8$。", "合并时把指数也相加，写成 $5a^{16}$。合并同类项只加系数，指数不变。"],
  summary: "幂的混合运算：先乘方，再乘除，最后合并同类项。" },

"20": { answer: "$2x^2-xy-y^2$",
  keys: [
    { q: "(2x + y)(x - y)", m: "用第一个括号里的每一项，去乘第二个括号里的每一项，一共乘 $4$ 次。", at: [[1, "$=2x\\cdot x+2x\\cdot(-y)+y\\cdot x+y\\cdot(-y)$"]] }],
  knowledge: [{ name: "多项式乘多项式", content: "先用一个多项式的每一项乘另一个多项式的每一项，再把所得的积相加：$(a+b)(m+n)=am+an+bm+bn$。" }],
  idea: "把四个积一个一个写出来，再合并含 $xy$ 的项。",
  steps: [
    { title: "逐项相乘", work: [
      "$(2x+y)(x-y)$",
      "$=2x\\cdot x+2x\\cdot(-y)+y\\cdot x+y\\cdot(-y)$（多项式乘多项式）",
      "$=2x^2-2xy+xy-y^2$"],
      why: "两个括号里各有两项，所以应该有 $2\\times2=4$ 个积。乘的时候，把 $-y$ 前面的负号一起带上。" },
    { title: "合并同类项", work: ["$=2x^2-xy-y^2$（$-2xy+xy=-xy$）"], why: "$-2xy$ 和 $xy$ 是同类项，可以合并。" }],
  crux: 1, end: [2, "$=2x^2-xy-y^2$"],
  check: "取 $x=2$，$y=1$：原式 $=(4+1)\\times(2-1)=5$，结果 $=8-2-1=5$，一致。",
  pitfalls: ["只把头和头、尾和尾相乘，得到 $2x^2-y^2$，漏了中间的两个积。", "$2x\\cdot(-y)$ 漏掉负号，写成 $2xy$，结果就变成了 $2x^2+3xy-y^2$。"],
  summary: "多项式相乘：先数清应有几个积，逐个写出来，再合并同类项。" },

"21": { answer: "(1) 延长 $AC$，过点 $B$ 作 $BD\\perp AC$，交 $AC$ 的延长线于点 $D$，线段 $BD$ 就是所求的高；(2) 作 $\\angle BAC$ 的平分线，交 $BC$ 于点 $E$，线段 $AE$ 就是所求的角平分线",
  keys: [
    { q: "△ABC 的高 BD", m: "高 $BD$ 从顶点 $B$ 出发，垂直于点 $B$ 对面的边 $AC$ 所在的直线。", at: [[2, "垂直于直线 $AC$"]] },
    { q: "$\\angle ACB$ 是钝角", src: "题图", m: "垂足落在三角形外面，要先把 $AC$ 延长。", at: [[1, "延长 $AC$"]] },
    { q: "△ABC 的角平分线 AE", m: "$AE$ 平分 $\\angle BAC$，点 $E$ 在 $\\angle BAC$ 对面的边 $BC$ 上。", at: [[4, "交 $BC$ 于点 $E$"]] }],
  knowledge: [
    { name: "三角形的高", content: "从三角形的一个顶点向对边所在的直线作垂线，顶点和垂足之间的线段叫三角形的高。钝角三角形有两条高在三角形外面。" },
    { name: "三角形的角平分线", content: "三角形一个内角的平分线与对边相交，顶点和交点之间的线段叫三角形的角平分线。" }],
  idea: "画高，先想从哪个点出发、垂直于哪条边。画角平分线，先把 $\\angle BAC$ 平分，再找和 $BC$ 的交点。",
  steps: [
    { title: "(1) 延长 $AC$", work: ["用直尺把 $AC$ 向点 $C$ 的右边延长，画成虚线（第一幅图中蓝色虚线）"],
      why: "$\\angle ACB$ 是钝角，从点 $B$ 向下作垂线，碰不到线段 $AC$，只能碰到 $AC$ 的延长线。" },
    { title: "(1) 作垂线", work: ["让三角尺的一条直角边与直线 $AC$ 重合，另一条直角边经过点 $B$", "从点 $B$ 沿这条直角边画线段，垂直于直线 $AC$，画到 $AC$ 的延长线为止，交点就是点 $D$", "标上直角符号，线段 $BD$ 就是 $\\triangle ABC$ 的高（第一幅图中红色虚线）"],
      why: "三角尺的直角能保证画出来的线垂直于直线 $AC$。" },
    { title: "(2) 找到角平分线经过的一点 $P$", work: [
      "以点 $A$ 为圆心，适当长为半径画弧，交 $AB$ 于点 $M$，交 $AC$ 于点 $N$（第二幅图中绿色）",
      "分别以点 $M$、$N$ 为圆心，大于 $\\dfrac{1}{2}MN$ 的长为半径画弧，两弧在 $\\angle BAC$ 的内部交于点 $P$"],
      why: "$AM=AN$，$PM=PN$，$AP$ 是公共边，$\\triangle AMP\\cong\\triangle ANP$（SSS），所以射线 $AP$ 平分 $\\angle BAC$。" },
    { title: "(2) 画出角平分线 $AE$", work: ["画射线 $AP$，交 $BC$ 于点 $E$", "线段 $AE$ 就是 $\\triangle ABC$ 的角平分线（第二幅图中红色虚线）"],
      why: "三角形的角平分线是线段，要画到对边 $BC$ 为止。" }],
  crux: 1,
  figures: [
    { svg: "<svg viewBox=\"0 0 400 285\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"40\" y1=\"250\" x2=\"356.2\" y2=\"30.7\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"356.2\" y1=\"30.7\" x2=\"279.7\" y2=\"250\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"40\" y1=\"250\" x2=\"279.7\" y2=\"250\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"26\" y=\"254\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"360.2\" y=\"17.7\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"277.7\" y=\"266\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><line x1=\"279.7\" y1=\"250\" x2=\"382\" y2=\"250\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"356.2\" y1=\"30.7\" x2=\"356.2\" y2=\"250\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polyline points=\"356.2,241 347.2,241 347.2,250\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><text x=\"358.2\" y=\"266\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text></svg>", caption: "(1) 高 $BD$ 在三角形外面", legend: [{ color: "#2563eb", style: "dash", label: "$AC$ 的延长线" }, { color: "#e11d48", style: "dash", label: "高 $BD$，$BD\\perp AC$" }] },
    { svg: "<svg viewBox=\"0 0 400 285\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"40\" y1=\"250\" x2=\"356.2\" y2=\"30.7\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"356.2\" y1=\"30.7\" x2=\"279.7\" y2=\"250\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"40\" y1=\"250\" x2=\"279.7\" y2=\"250\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"26\" y=\"254\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"360.2\" y=\"17.7\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"277.7\" y=\"266\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><line x1=\"40\" y1=\"250\" x2=\"309.1\" y2=\"165.8\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M121.7 176.4 A110 110 0 0 1 149.2 263.4\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.4\"/><path d=\"M192.4 185.8 A62 62 0 0 1 183.7 218.9\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.4\"/><path d=\"M175.8 193.6 A62 62 0 0 1 201.8 215.9\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.4\"/><path d=\"M72.9 227.2 A40 40 0 0 1 78.2 238.1\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><path d=\"M82.9 236.6 A45 45 0 0 1 85 250\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><text x=\"107.4\" y=\"172.3\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">M</text><text x=\"162\" y=\"264\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">N</text><text x=\"192.4\" y=\"173\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">P</text><text x=\"323.1\" y=\"169.8\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text></svg>", caption: "(2) 角平分线 $AE$", legend: [{ color: "#16a34a", style: "mark", label: "作图留下的弧，$M$、$N$ 是弧与 $AB$、$AC$ 的交点，$P$ 是两条弧的交点" }, { color: "#e11d48", style: "dash", label: "角平分线 $AE$" }] }],
  pitfalls: ["从点 $B$ 随便向线段 $AC$ 画一条线，没有垂直，这不是高。对边不够长，就先延长对边。", "画高时从点 $C$ 或点 $A$ 出发。高的名称是 $BD$，要从点 $B$ 出发。"],
  summary: "画高：看清从哪个顶点出发、垂直于哪条边，遇到钝角三角形先想要不要延长对边。" },

"22": { answer: "对顶角相等；$\\angle2$；$DE$；同位角相等，两直线平行；$\\angle B$",
  keys: [
    { q: "∠1 = ∠2（已知）", m: "$\\angle1$ 与 $\\angle2$ 离得远，先把 $\\angle1$ 换成 $\\angle BFD$。", at: [[1, "$\\because \\angle1=\\angle2$（已知）"]] },
    { q: "射线 AH 交 BC 于点 F", m: "$AH$ 与 $BC$ 相交，$\\angle1$ 和 $\\angle BFD$ 是对顶角。", at: [[1, "$\\angle1=\\angle BFD$（对顶角相等）"]] },
    { q: "已知 AB ∥ CD", m: "可以得到内错角 $\\angle B$ 和 $\\angle C$ 相等。", at: [[3, "$\\because AB\\parallel CD$（已知）"]] },
    { goal: true, q: "∠B + ∠CDE = 180°", m: "$\\angle B$ 和 $\\angle CDE$ 不挨着，要先把 $\\angle B$ 换成 $\\angle C$。" }],
  knowledge: [
    { name: "平行线的判定", content: "同位角相等，两直线平行。由角相等推出两条直线平行时用。" },
    { name: "平行线的性质", content: "两直线平行，内错角相等；两直线平行，同旁内角互补。已知平行，推出角的关系时用。" }],
  idea: "先由 $\\angle1=\\angle2$ 推出 $BC\\parallel DE$，再由两组平行线，把 $\\angle B$、$\\angle C$、$\\angle CDE$ 联系起来。",
  steps: [
    { title: "填第 1、2 空：把 $\\angle1$ 换成 $\\angle BFD$", work: [
      "$\\because \\angle1=\\angle2$（已知），且 $\\angle1=\\angle BFD$（对顶角相等）",
      "$\\therefore \\angle BFD=\\angle2$（等量代换）"],
      why: "$\\angle1$ 和 $\\angle BFD$ 是 $AH$ 与 $BC$ 相交得到的相对的两个角。" },
    { title: "填第 3、4 空：证明平行", work: [
      "$\\therefore BC\\parallel DE$（同位角相等，两直线平行）",
      "$\\therefore \\angle CDE+\\angle C=180^\\circ$（两直线平行，同旁内角互补）"],
      why: "$\\angle BFD$ 在 $BC$ 的右边，$\\angle2$ 在 $DE$ 的右边，两个角又都在直线 $AH$ 的右上方，位置相同，是 $BC$ 和 $DE$ 被 $AH$ 所截得到的同位角。" },
    { title: "填第 5 空：把 $\\angle C$ 换成 $\\angle B$", work: [
      "又 $\\because AB\\parallel CD$（已知）",
      "$\\therefore \\angle C=\\angle B$（两直线平行，内错角相等）",
      "$\\therefore \\angle B+\\angle CDE=180^\\circ$（等量代换）"],
      why: "结论里是 $\\angle B$，上一步得到的是 $\\angle C$，所以要用相等的角换过来。" }],
  crux: 2, end: [3, "$\\therefore \\angle B+\\angle CDE=180^\\circ$"],
  pitfalls: ["把“同位角相等，两直线平行”写成“两直线平行，同位角相等”。这里是先有角相等，再得到平行，条件写在前面。"],
  summary: "补全证明：看这一空前面有什么、后面要什么。由角推平行用判定，由平行推角用性质。" },

"23": { answer: "$\\angle DCE$；$\\angle BAC$；$\\angle D$；$CE$；AAS",
  keys: [
    { q: "点 B 在 CD 边上", m: "$CB$ 和 $CD$ 是同一条射线，所以 $\\angle ACE$ 由 $\\angle ACB$ 和 $\\angle DCE$ 拼成。", at: [[1, "$\\because$ 点 $B$ 在 $CD$ 边上"]] },
    { q: "∠ACE = ∠D = ∠ABC = 90°", m: "由 $\\angle ABC=90^\\circ$ 得 $\\angle ACB+\\angle BAC=90^\\circ$，由 $\\angle ACE=90^\\circ$ 得 $\\angle ACB+\\angle DCE=90^\\circ$；$\\angle ABC=\\angle D$ 是证全等要用的一组角。", at: [[1, "$\\angle ACE=\\angle D=\\angle ABC=90^\\circ$"], [2, "$\\angle ABC=\\angle D=90^\\circ$"]] },
    { q: "AC = CE", m: "这是全等要用的一组对应边。", at: [[2, "$AC=CE$（已知）"]] },
    { goal: true, q: "求证：AB = CD", m: "$AB$ 在 $\\triangle ABC$ 里，$CD$ 在 $\\triangle CDE$ 里，证明这两个三角形全等。" }],
  knowledge: [
    { name: "同角的余角相等", content: "如果两个角都和同一个角相加得 $90^\\circ$，那么这两个角相等。图中直角多时，常用它找相等的角。" },
    { name: "全等三角形的判定 AAS", content: "两角和其中一角的对边分别相等的两个三角形全等。" }],
  idea: "先用两个直角找出一对相等的锐角，再凑齐两角一边，证明两个三角形全等。",
  steps: [
    { title: "填第 1、2 空：找相等的锐角", work: [
      "$\\because$ 点 $B$ 在 $CD$ 边上，$\\angle ACE=\\angle D=\\angle ABC=90^\\circ$",
      "$\\therefore \\angle ACB+\\angle BAC=90^\\circ$（直角三角形的两个锐角互余）",
      "$\\angle ACB+\\angle DCE=90^\\circ$（这两个角合成 $\\angle ACE$）",
      "$\\therefore \\angle DCE=\\angle BAC$（同角的余角相等）"],
      why: "两个式子里都有 $\\angle ACB$，和都是 $90^\\circ$，剩下的两个角就相等。" },
    { title: "填第 3、4、5 空：证明全等", work: [
      "在 $\\triangle ABC$ 和 $\\triangle CDE$ 中",
      "$\\angle ABC=\\angle D=90^\\circ$",
      "$\\angle BAC=\\angle DCE$",
      "$AC=CE$（已知）",
      "$\\therefore \\triangle ABC\\cong\\triangle CDE$（AAS）"],
      why: "边 $AC$ 的对角是 $\\angle ABC$，边 $CE$ 的对角是 $\\angle D$。边不在两个角的中间，所以是 AAS，不是 ASA。" },
    { title: "得到边相等", work: ["$\\therefore AB=CD$（全等三角形的对应边相等）"],
      why: "$A$ 对应 $C$，$B$ 对应 $D$，所以 $AB$ 对应 $CD$。" }],
  crux: 1, end: [3, "$\\therefore AB=CD$"],
  pitfalls: ["最后一空填成 ASA。ASA 的边要夹在两个角中间，这里 $AC$ 是 $\\angle ABC$ 的对边，要填 AAS。"],
  summary: "一条直线上有几个直角时，用“同角的余角相等”找一对锐角相等，再证全等。" },

"24": { answer: "化简得 $x+5$；当 $x=1$ 时，值为 $6$",
  keys: [
    { q: "(x + 3)²", m: "用完全平方公式，展开有三项。", at: [[1, "$(x+3)^2=x^2+6x+9$"]] },
    { q: "- x(5 + 2x)", m: "括号前是 $-x$，乘进去后两项都是负的。", at: [[1, "$-x(5+2x)=-5x-2x^2$"]] },
    { q: "(x + 2)(x - 2)", m: "两数的和乘两数的差，用平方差公式。", at: [[1, "$(x+2)(x-2)=x^2-4$"]] },
    { q: "其中 x = 1", m: "化简完再代入，计算最少。", at: [[3, "当 $x=1$ 时"]] }],
  knowledge: [
    { name: "完全平方公式", content: "$(a+b)^2=a^2+2ab+b^2$，展开两数和的平方时用，中间的 $2ab$ 不能漏。" },
    { name: "平方差公式", content: "$(a+b)(a-b)=a^2-b^2$，两数的和乘两数的差时用。" }],
  idea: "式子分成三块，每块单独展开，再合并同类项，最后代入 $x=1$。",
  steps: [
    { title: "三块分别展开", work: [
      "$(x+3)^2=x^2+6x+9$（完全平方公式）",
      "$-x(5+2x)=-5x-2x^2$（单项式乘多项式）",
      "$(x+2)(x-2)=x^2-4$（平方差公式）"],
      why: "三块用的方法不同，分开算不容易错。" },
    { title: "合并同类项", work: [
      "原式 $=x^2+6x+9-5x-2x^2+x^2-4$",
      "$=(x^2-2x^2+x^2)+(6x-5x)+(9-4)$（同类项放在一起）",
      "$=x+5$（合并同类项）"],
      why: "$x^2$ 的系数是 $1-2+1=0$，所以 $x^2$ 项全部消掉了。" },
    { title: "代入求值", work: ["当 $x=1$ 时，原式 $=1+5=6$"], why: "题目要求先化简再求值，代入化简后的 $x+5$。" }],
  crux: 1, end: [3, "$=1+5=6$"],
  check: "把 $x=1$ 直接代入原来的式子：$(1+3)^2-1\\times(5+2)+(1+2)\\times(1-2)=16-7-3=6$，一致。",
  pitfalls: ["$(x+3)^2$ 写成 $x^2+9$，漏了中间的 $6x$。", "$-x(5+2x)$ 去括号时第二项忘了变号，写成 $-5x+2x^2$，后面的 $x^2$ 就消不掉。"],
  summary: "化简求值：先用公式展开，再合并同类项，最后代入；展开时特别注意括号前的减号。" },

"25": { answer: "$\\triangle AFG$ 是等腰三角形，$AF=AG$",
  keys: [
    { q: "AD 平分 ∠BAC", m: "$\\angle BAD=\\angle CAD$，后面用这对等角说明 $\\angle G=\\angle AFG$。", at: [[1, "$\\because AD$ 平分 $\\angle BAC$（已知）"]] },
    { q: "EG ∥ AD", m: "同位角 $\\angle G$ 和 $\\angle BAD$ 相等，内错角 $\\angle AFG$ 和 $\\angle CAD$ 相等，角就换到了 $\\triangle AFG$ 里。", at: [[2, "$\\because EG\\parallel AD$（已知）"]] },
    { goal: true, q: "判断 △AFG 的形状", m: "先看 $\\triangle AFG$ 有没有两个角相等。" }],
  knowledge: [
    { name: "平行线的性质", content: "两直线平行，同位角相等，内错角相等。已知平行，要把角换位置时用。" },
    { name: "等角对等边", content: "一个三角形有两个角相等，这两个角所对的边也相等，这个三角形是等腰三角形。" }],
  idea: "把 $\\triangle AFG$ 的两个角 $\\angle G$、$\\angle AFG$，用平行线换成 $\\angle BAD$、$\\angle CAD$，再用角平分线说明 $\\angle G=\\angle AFG$。",
  steps: [
    { title: "写出结论，用角平分线", work: [
      "$\\triangle AFG$ 是等腰三角形，$AF=AG$。证明如下：",
      "$\\because AD$ 平分 $\\angle BAC$（已知）",
      "$\\therefore \\angle BAD=\\angle CAD$（角平分线的定义）"],
      why: "题目给了角平分线，先写出它带来的一对等角。" },
    { title: "用平行线把角换到 $\\triangle AFG$ 里", work: [
      "$\\because EG\\parallel AD$（已知）",
      "$\\therefore \\angle G=\\angle BAD$（两直线平行，同位角相等）",
      "$\\angle AFG=\\angle CAD$（两直线平行，内错角相等）"],
      why: "$BG$ 和 $AC$ 都与两条平行线相交。看 $BG$，得到同位角；看 $AC$，得到内错角。" },
    { title: "得到等腰三角形", work: [
      "$\\therefore \\angle G=\\angle AFG$（等量代换）",
      "$\\therefore AF=AG$（等角对等边）",
      "$\\therefore \\triangle AFG$ 是等腰三角形（等腰三角形的定义）"],
      why: "同一个三角形里有两个角相等，就能推出两条边相等。" }],
  crux: 2, end: [3, "$\\therefore \\triangle AFG$ 是等腰三角形"],
  pitfalls: ["只写“是等腰三角形”，不证明。题目要求“加以证明”，要写出角相等的全过程。", "把相等的边写成 $AG=FG$。$\\angle G$ 的对边是 $AF$，$\\angle AFG$ 的对边是 $AG$，相等的是 $AF$ 和 $AG$。"],
  summary: "角平分线加平行线，常常得到等腰三角形：把两个等角换到同一个三角形里。" },

"26": { answer: "(1) $\\dfrac{1}{4}$，$\\dfrac{7}{10}$；(2) $\\dfrac{11}{20}$",
  keys: [
    { q: "质地均匀的正二十面体", m: "一共有 $20$ 个面，每个面朝上的可能性相同，概率的分母是 $20$。", at: [[1, "$20-1-2-3-4-5=5$"]] },
    { q: "其余的面标有“1”", m: "标“1”的面数没有直接给，要用总数减去其他面数。", at: [[1, "标“1”的面有"]] },
    { q: "掷出的数字小于 4", m: "小于 $4$ 是 $1$、$2$、$3$，不包括 $4$。", at: [[2, "小于 $4$ 的数字是 $1$、$2$、$3$"]] },
    { q: "掷出的数字是奇数", m: "骰子上的奇数是 $1$、$3$、$5$。", at: [[3, "奇数是 $1$、$3$、$5$"]] }],
  knowledge: [{ name: "等可能事件的概率", content: "一共有 $n$ 种可能性相同的结果，事件 $A$ 包含其中 $m$ 种，那么 $P(A)=\\dfrac{m}{n}$。这里 $n$ 是骰子的总面数 $20$，$m$ 是符合要求的面数。" }],
  idea: "先算出标“1”的面有几个，把每个数字的面数列成表，再数符合要求的面。",
  steps: [
    { title: "(1) 求标“1”的面数和概率", work: [
      "标“1”的面有 $20-1-2-3-4-5=5$（个）",
      "$P(\\text{数字是 1})=\\dfrac{5}{20}=\\dfrac{1}{4}$"],
      why: "题目说“其余的面”，就是总面数减去已经说明的面数。" },
    { title: "(1) 求数字小于 $4$ 的概率", work: [
      "小于 $4$ 的数字是 $1$、$2$、$3$，面数分别是 $5$、$5$、$4$",
      "$5+5+4=14$（个）",
      "$P(\\text{数字小于 4})=\\dfrac{14}{20}=\\dfrac{7}{10}$"],
      why: "要数的是面的个数，不是数字的个数，所以把三种面的个数加起来。" },
    { title: "(2) 求数字是奇数的概率", work: [
      "奇数是 $1$、$3$、$5$，面数分别是 $5$、$4$、$2$",
      "$5+4+2=11$（个）",
      "$P(\\text{数字是奇数})=\\dfrac{11}{20}$"],
      why: "先找出哪些数字是奇数，再看图解的表格，数出 $1$、$3$、$5$ 各有几个面。" }],
  crux: 1, end: [3, "$P(\\text{数字是奇数})=\\dfrac{11}{20}$"],
  figures: [{ svg: "<svg viewBox=\"0 0 390 150\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"88\" y=\"20\" width=\"48\" height=\"76\" fill=\"#e11d48\" fill-opacity=\"0.15\"/><rect x=\"184\" y=\"20\" width=\"48\" height=\"76\" fill=\"#e11d48\" fill-opacity=\"0.15\"/><rect x=\"280\" y=\"20\" width=\"48\" height=\"76\" fill=\"#e11d48\" fill-opacity=\"0.15\"/><rect x=\"8\" y=\"20\" width=\"368\" height=\"76\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"8\" y1=\"58\" x2=\"376\" y2=\"58\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"88\" y1=\"20\" x2=\"88\" y2=\"96\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"112\" y=\"39\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"16\" fill=\"#1f2937\">1</text><text x=\"112\" y=\"77\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"16\" fill=\"#1f2937\">5</text><line x1=\"136\" y1=\"20\" x2=\"136\" y2=\"96\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"160\" y=\"39\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"16\" fill=\"#1f2937\">2</text><text x=\"160\" y=\"77\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"16\" fill=\"#1f2937\">5</text><line x1=\"184\" y1=\"20\" x2=\"184\" y2=\"96\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"208\" y=\"39\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"16\" fill=\"#1f2937\">3</text><text x=\"208\" y=\"77\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"16\" fill=\"#1f2937\">4</text><line x1=\"232\" y1=\"20\" x2=\"232\" y2=\"96\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"256\" y=\"39\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"16\" fill=\"#1f2937\">4</text><text x=\"256\" y=\"77\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"16\" fill=\"#1f2937\">3</text><line x1=\"280\" y1=\"20\" x2=\"280\" y2=\"96\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"304\" y=\"39\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"16\" fill=\"#1f2937\">5</text><text x=\"304\" y=\"77\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"16\" fill=\"#1f2937\">2</text><line x1=\"328\" y1=\"20\" x2=\"328\" y2=\"96\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"352\" y=\"39\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"16\" fill=\"#1f2937\">6</text><text x=\"352\" y=\"77\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"16\" fill=\"#1f2937\">1</text><text x=\"48\" y=\"39\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\">标的数字</text><text x=\"48\" y=\"77\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\">有几个面</text><path d=\"M92 104 v10 h136 v-10\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><text x=\"160\" y=\"130\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#2563eb\">小于 4：5+5+4=14 个面</text></svg>", caption: "每个数字各有几个面，一共 $20$ 个面", legend: [{ color: "#e11d48", style: "fill", label: "数字是奇数：$5+4+2=11$ 个面" }, { color: "#2563eb", style: "solid", label: "数字小于 $4$：$14$ 个面" }] }],
  check: "数字是偶数的面有 $5+3+1=9$ 个，$11+9=20$，正好是全部的面。",
  pitfalls: ["认为数字有 $6$ 种，奇数有 $3$ 种，概率是 $\\dfrac{3}{6}$。每种数字的面数不一样，要按面数算。", "把“小于 $4$”当成包括 $4$，多加了 $3$ 个面，得到 $\\dfrac{17}{20}$。"],
  summary: "骰子求概率：先列出每个数字有几个面，再用符合要求的面数除以总面数。" },

"27": { answer: "(1) 小正方形的边长，阴影部分的面积；(2) $y=100-4x^2$；(3) 阴影部分的面积由 $96\\,\\text{cm}^2$ 减小到 $75\\,\\text{cm}^2$，减小了 $21\\,\\text{cm}^2$",
  keys: [
    { q: "边长为 10cm 的正方形", m: "大正方形的面积是 $10^2=100\\,(\\text{cm}^2)$。", at: [[2, "$10^2=100$"]] },
    { q: "四个角处，都剪去一个大小相等的小正方形", m: "剪去的是 $4$ 个小正方形，面积要乘 $4$。", at: [[2, "$4x^2$"]] },
    { q: "当小正方形的边长由小到大变化时", m: "主动变化的是小正方形的边长，跟着变的是阴影面积。", at: [[1, "小正方形的边长先变"]] },
    { q: "由 1cm 变化到 2.5cm", m: "把 $x=1$ 和 $x=2.5$ 分别代入关系式，再比较。", at: [[3, "当 $x=1$ 时"], [3, "当 $x=2.5$ 时"]] }],
  knowledge: [{ name: "自变量和因变量", content: "两个变量中，主动变化的叫自变量，随着自变量变化而变化的叫因变量。判断时问一句：谁变了，才引起谁变。" }],
  idea: "先分清谁先变、谁跟着变。再用“大正方形的面积减去四个小正方形的面积”写关系式，最后代入两个边长比较。",
  steps: [
    { title: "(1) 找自变量和因变量", work: [
      "小正方形的边长先变，阴影部分的面积跟着变",
      "自变量是小正方形的边长，因变量是阴影部分的面积"],
      why: "题目说面积“也随之发生变化”，“随之”变的就是因变量。" },
    { title: "(2) 写出 $y$ 与 $x$ 的关系式", work: [
      "大正方形的面积是 $10^2=100$（$\\text{cm}^2$）",
      "$4$ 个小正方形的面积是 $4x^2$（$\\text{cm}^2$）",
      "$\\therefore y=100-4x^2$"],
      why: "阴影是剪掉四个角后剩下的部分，用总面积减去剪掉的面积最简单。" },
    { title: "(3) 代入求面积，再比较", work: [
      "当 $x=1$ 时，$y=100-4\\times1^2=100-4=96$",
      "当 $x=2.5$ 时，$y=100-4\\times2.5^2=100-25=75$",
      "$96-75=21$",
      "$\\therefore$ 阴影部分的面积由 $96\\,\\text{cm}^2$ 减小到 $75\\,\\text{cm}^2$，减小了 $21\\,\\text{cm}^2$"],
      why: "问“发生了怎样的变化”，要说清从多少变到多少，是变大还是变小。" }],
  crux: 2, end: [3, "$\\therefore$ 阴影部分的面积由 $96\\,\\text{cm}^2$ 减小到 $75\\,\\text{cm}^2$"],
  pitfalls: ["写成 $y=100-x^2$，只减了一个小正方形。四个角都剪了，要减 $4x^2$。", "计算 $4\\times2.5^2$ 时先算 $4\\times2.5=10$ 再平方，得到 $100$。要先算平方 $2.5^2=6.25$，再乘 $4$，得 $25$。"],
  summary: "剪去图形求剩余面积：总面积减去剪掉的面积；问变化时，代入前后两个值再比较。" },

"28": { answer: "(1) $3$；(2) $5^{22}<2^{55}<3^{44}$；(3) $4$",
  keys: [
    { q: "2 × 8ˣ = 2¹⁰", m: "$8=2^3$，把左边也写成底数是 $2$ 的幂，再比较指数。", at: [[1, "$2\\times8^x=2\\times(2^3)^x=2\\times2^{3x}$"]] },
    { q: "比较 2⁵⁵，3⁴⁴ 与 5²² 的大小", m: "指数 $55$、$44$、$22$ 都是 $11$ 的倍数，可以统一成 $11$ 次方。", at: [[2, "$2^{55}=2^{5\\times11}=(2^5)^{11}=32^{11}$"]] },
    { q: "如果 aᵐ = b，那么 [a, b] = m", m: "$[a,b]$ 就是“$a$ 的几次方等于 $b$”，可以改写成幂的等式。", at: [[3, "$\\therefore 2^m=6$，$4^n=\\dfrac{64}{9}$"]] },
    { goal: true, q: "求 [2, 6] + [4, 64/9] 的值", m: "求两个指数的和，要想到同底数幂相乘时指数相加。" }],
  knowledge: [
    { name: "幂的乘方", content: "$(a^m)^n=a^{mn}$，反过来 $a^{mn}=(a^m)^n$。要统一底数或统一指数时用。" },
    { name: "同底数幂的乘法", content: "$a^m\\cdot a^n=a^{m+n}$。要求两个指数的和时，把两个幂相乘。" }],
  idea: "(1) 统一底数，比较指数。(2) 统一指数，比较底数。(3) 设两个运算的结果为 $m$、$n$，把底数都变成 $2$，两个幂相乘就出现 $m+n$。",
  steps: [
    { title: "(1) 统一成底数 $2$", work: [
      "$2\\times8^x=2\\times(2^3)^x=2\\times2^{3x}$（幂的乘方）", "$2\\times2^{3x}=2^{1+3x}$（同底数幂相乘，指数相加，$2$ 就是 $2^1$）",
      "$\\because 2^{1+3x}=2^{10}$",
      "$\\therefore 1+3x=10$（底数相同的幂相等，指数也相等）",
      "$3x=9$（两边都减 $1$）",
      "$x=3$（两边都除以 $3$）"],
      why: "右边的底数是 $2$，而 $8=2^3$，所以把 $8$ 换成 $2^3$。" },
    { title: "(2) 统一成 $11$ 次方", work: [
      "$2^{55}=2^{5\\times11}=(2^5)^{11}=32^{11}$",
      "$3^{44}=3^{4\\times11}=(3^4)^{11}=81^{11}$",
      "$5^{22}=5^{2\\times11}=(5^2)^{11}=25^{11}$",
      "$\\because 25<32<81$",
      "$\\therefore 5^{22}<2^{55}<3^{44}$（指数相同，底数越大，幂越大）"],
      why: "底数 $2$、$3$、$5$ 不能统一，就去找指数的公因数 $11$，统一指数。" },
    { title: "(3) 把新运算改写成幂", work: [
      "设 $[2,6]=m$，$[4,\\dfrac{64}{9}]=n$",
      "$\\therefore 2^m=6$，$4^n=\\dfrac{64}{9}$（题目给的定义）"],
      why: "新符号看不习惯，就按定义改成学过的幂，要求的就是 $m+n$。" },
    { title: "(3) 把 $4^n$ 换成底数是 $2$ 的幂", work: [
      "$4^n=(2^2)^n=2^{2n}=(2^n)^2$（幂的乘方）",
      "$\\dfrac{64}{9}=\\left(\\dfrac{8}{3}\\right)^2$",
      "$\\therefore (2^n)^2=\\left(\\dfrac{8}{3}\\right)^2$",
      "$\\because 2^n>0$，$\\therefore 2^n=\\dfrac{8}{3}$（两个正数的平方相等，这两个数相等）"],
      why: "$2^m$ 的底数是 $2$，要让两个幂能相乘，就把 $4^n$ 也变成底数 $2$。" },
    { title: "(3) 两个幂相乘，求 $m+n$", work: [
      "$2^{m+n}=2^m\\cdot2^n=6\\times\\dfrac{8}{3}=16$（同底数幂的乘法）",
      "$\\because 16=2^4$",
      "$\\therefore m+n=4$",
      "$\\therefore [2,6]+[4,\\dfrac{64}{9}]=4$"],
      why: "$m$、$n$ 单独求不出整数，但题目只要 $m+n$，同底数幂相乘正好让指数相加。$m$、$n$ 不是整数，这条性质也能用。" }],
  crux: 5, end: [5, "$\\therefore [2,6]+[4,\\dfrac{64}{9}]=4$"],
  check: "(1) 把 $x=3$ 代入左边：$2\\times8^3=2\\times512=1024$，右边 $2^{10}=1024$，相等。",
  pitfalls: ["(1) 把 $2\\times8^x$ 写成 $16^x$。$x$ 只是 $8$ 的指数，$2$ 没有 $x$ 次方，不能先乘。", "(3) 想分别求出 $m$ 和 $n$ 的整数值，结果求不出来。应把 $2^m$ 和 $2^n$ 相乘，直接求 $m+n$。"],
  summary: "幂的比较和求值：能统一底数就比较指数，不能统一底数就统一指数；要求指数的和，就把同底数的幂相乘。" },

"29": { answer: "(1) B；(2) $3$（或 $5$、$7$、$9$，写一个即可）；(3) $\\angle AFG=\\angle GAF$",
  keys: [
    { q: "AD 是 BC 边上的中线", m: "$BD=CD$，这是证明全等的一组边。", at: [[1, "$BD=CD$（$AD$ 是 $BC$ 边上的中线）"]] },
    { q: "AB = 5，AD = 3", m: "$AE=2AD=6$，和 $AB=5$ 一起放在 $\\triangle ABE$ 里，能求 $BE$ 的范围。", at: [[2, "$AE=AD+DE=3+3=6$"], [2, "$6-5<BE<6+5$"]] },
    { q: "AC 边的长度为奇数", m: "只能在范围里挑奇数。", at: [[2, "$\\because AC$ 的长为奇数"]] },
    { q: "使 AD = DE，连接 BE", m: "这是“倍长中线”的作法，第 (3) 问也照这样作。", at: [[1, "$AD=ED$（作图）"], [3, "使 $DE=AD$，连接 $BE$"]] },
    { q: "AC = BF", m: "把 $AC$ 换成 $BE$ 后，$BE=BF$，得到等腰三角形。", at: [[4, "$\\because AC=BF$（已知）"]] },
    { goal: true, q: "∠AFG 与 ∠GAF 的关系", m: "先猜相等，再把两个角换到同一个三角形里证明。" }],
  knowledge: [
    { name: "倍长中线", content: "把中线延长一倍，再连接端点，就得到一对全等三角形（SAS）。条件里有中线、中点，而已知的边又分散时用。" },
    { name: "三角形的三边关系", content: "第三边大于另外两边的差，小于另外两边的和。" },
    { name: "等边对等角", content: "同一个三角形里，两条边相等，这两条边所对的角也相等。" }],
  idea: "三问用的是同一个办法：把中线 $AD$ 延长一倍，得到全等，把 $AC$ 换成 $BE$。第 (2) 问在 $\\triangle ABE$ 里用三边关系，第 (3) 问在 $\\triangle BFE$ 里用等腰三角形。",
  steps: [
    { title: "(1) 找全等的理由", work: [
      "在 $\\triangle EDB$ 和 $\\triangle ADC$ 中",
      "$AD=ED$（作图）",
      "$\\angle EDB=\\angle ADC$（对顶角相等）",
      "$BD=CD$（$AD$ 是 $BC$ 边上的中线）",
      "$\\therefore \\triangle EDB\\cong\\triangle ADC$（SAS），选 B"],
      why: "两条边和它们中间的夹角都相等，就是“边角边”。" },
    { title: "(2) 求 $AC$ 的范围，挑奇数", work: [
      "$\\because \\triangle EDB\\cong\\triangle ADC$",
      "$\\therefore AC=BE$（全等三角形的对应边相等）",
      "$AE=AD+DE=3+3=6$",
      "在 $\\triangle ABE$ 中，$6-5<BE<6+5$（三角形的三边关系）",
      "$\\therefore 1<BE<11$，即 $1<AC<11$",
      "$\\because AC$ 的长为奇数",
      "$\\therefore AC$ 的长可能为 $3$、$5$、$7$、$9$，写一个即可，如 $3$"],
      why: "$AC$ 换成 $BE$ 以后，和 $AB=5$、$AE=6$ 在同一个三角形里，就能用三边关系。" },
    { title: "(3) 倍长中线，得到全等", work: [
      "$\\angle AFG=\\angle GAF$。理由如下：",
      "延长 $AD$ 至点 $E$，使 $DE=AD$，连接 $BE$（第二幅图中红色虚线）",
      "$\\because AD$ 是 $\\triangle ABC$ 的中线，$\\therefore BD=CD$（中线的定义）",
      "在 $\\triangle EDB$ 和 $\\triangle ADC$ 中，$ED=AD$，$\\angle EDB=\\angle ADC$（对顶角相等），$BD=CD$",
      "$\\therefore \\triangle EDB\\cong\\triangle ADC$（SAS）",
      "$\\therefore BE=AC$，$\\angle E=\\angle CAD$（全等三角形的对应边、对应角相等）"],
      why: "条件 $AC=BF$ 里的两条线段不在同一个三角形里，又有中线，就用倍长中线把 $AC$ 搬到点 $B$ 旁边。" },
    { title: "(3) 用等腰三角形得到角相等", work: [
      "$\\because AC=BF$（已知），$BE=AC$（上一步已证）",
      "$\\therefore BE=BF$（等量代换）",
      "$\\therefore \\angle BFE=\\angle E$（等边对等角）",
      "$\\because \\angle AFG=\\angle BFE$（对顶角相等），$\\angle E=\\angle CAD$（上一步已证）",
      "$\\therefore \\angle AFG=\\angle CAD$（等量代换）", "$\\because$ 点 $G$ 在 $AC$ 上，点 $F$ 在 $AD$ 上，$\\angle CAD$ 就是 $\\angle GAF$", "$\\therefore \\angle AFG=\\angle GAF$"],
      why: "第 3 步已经把 $\\angle CAD$ 换成了 $\\angle E$，再把 $\\angle AFG$ 换成对顶角 $\\angle BFE$，$\\angle E$ 和 $\\angle BFE$ 就都在 $\\triangle BFE$ 里了。" }],
  crux: 3, end: [4, "$\\therefore \\angle AFG=\\angle GAF$"],
  figures: [
    { svg: "<svg viewBox=\"0 0 390 256\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"161,44.7 195,128 353.7,128\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"229,211.3 195,128 36.3,128\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"161\" y1=\"44.7\" x2=\"36.3\" y2=\"128\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"36.3\" y1=\"128\" x2=\"353.7\" y2=\"128\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"353.7\" y1=\"128\" x2=\"161\" y2=\"44.7\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"161\" y1=\"44.7\" x2=\"195\" y2=\"128\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"195\" y1=\"128\" x2=\"229\" y2=\"211.3\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"36.3\" y1=\"128\" x2=\"229\" y2=\"211.3\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"115.6\" y1=\"134\" x2=\"115.6\" y2=\"122\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"274.4\" y1=\"134\" x2=\"274.4\" y2=\"122\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><path d=\"M188.6 112.3 A17 17 0 0 1 212 128\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.8\"/><path d=\"M201.4 143.7 A17 17 0 0 1 178 128\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.8\"/><text x=\"157\" y=\"31.7\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"23.3\" y=\"128\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"366.7\" y=\"128\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"174\" y=\"116\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"233\" y=\"225.3\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><text x=\"88.6\" y=\"76.3\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\">5</text><text x=\"190\" y=\"82.3\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\">3</text><text x=\"224\" y=\"165.7\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#e11d48\">3</text></svg>", caption: "第 (1)(2) 问：延长 $AD$ 到 $E$，$BE=AC$（图中画的是 $AC=7$ 的情况）", legend: [{ color: "#e11d48", style: "dash", label: "新添的 $DE$、$BE$" }, { color: "#2563eb", style: "fill", label: "全等的 $\\triangle EDB$ 和 $\\triangle ADC$" }, { color: "#16a34a", style: "mark", label: "对顶角 $\\angle EDB=\\angle ADC$" }] },
    { svg: "<svg viewBox=\"0 0 380 392\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"254,25 186,195 322,195\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"118,365 186,195 50,195\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"254\" y1=\"25\" x2=\"50\" y2=\"195\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"50\" y1=\"195\" x2=\"322\" y2=\"195\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"322\" y1=\"195\" x2=\"254\" y2=\"25\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"254\" y1=\"25\" x2=\"186\" y2=\"195\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"50\" y1=\"195\" x2=\"279.9\" y2=\"89.8\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"186\" y1=\"195\" x2=\"118\" y2=\"365\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"50\" y1=\"195\" x2=\"118\" y2=\"365\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"298.5\" y1=\"152.4\" x2=\"309.6\" y2=\"148\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"300.4\" y1=\"157\" x2=\"311.5\" y2=\"152.6\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"133.5\" y1=\"163.4\" x2=\"128.5\" y2=\"152.5\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"138\" y1=\"161.3\" x2=\"133\" y2=\"150.4\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"77.5\" y1=\"279.9\" x2=\"88.6\" y2=\"275.5\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"79.4\" y1=\"284.5\" x2=\"90.5\" y2=\"280.1\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><path d=\"M263.7 49.1 A26 26 0 0 1 244.3 49.1\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.8\"/><path d=\"M108.3 340.9 A26 26 0 0 1 127.7 340.9\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.8\"/><path d=\"M201.9 125.5 A16 16 0 0 0 210.5 133.6\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.8\"/><path d=\"M222.4 103.9 A16 16 0 0 1 231 112.1\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.8\"/><text x=\"256\" y=\"12\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"36\" y=\"197\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"336\" y=\"197\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"200\" y=\"208\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"118\" y=\"379\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><text x=\"229.5\" y=\"130.8\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"293.9\" y=\"87.8\" text-anchor=\"middle\" dominant-baseline=\"central\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text></svg>", caption: "第 (3) 问：延长 $AD$ 到 $E$，$BE=AC=BF$", legend: [{ color: "#e11d48", style: "dash", label: "新添的 $DE$、$BE$" }, { color: "#2563eb", style: "mark", label: "带双刻度的 $AC$、$BE$、$BF$ 相等；淡蓝色是全等的两个三角形" }, { color: "#16a34a", style: "mark", label: "四个相等的角：$\\angle CAD$、$\\angle E$、$\\angle BFE$、$\\angle AFG$" }] }],
  pitfalls: ["(2) 直接在 $\\triangle ABD$ 里用 $5$ 和 $3$，得到的是 $BD$ 的范围，不是 $AC$ 的范围。要用 $\\triangle ABE$ 的边 $5$ 和 $6$。", "(3) 看到 $AC=BF$ 就想直接证明含有这两条边的三角形全等，但条件不够。要先倍长中线，把 $AC$ 换成 $BE$。"],
  summary: "题目出现中线或中点，条件又分散时，把中线延长一倍，用 SAS 得到全等，把边和角搬到同一个三角形里。",
  stemIssue: "原卷的图①、图②没有收录，题目里的两幅图是按题目条件补画的。第 (4) 问也没有收录，这里讲前三问。" }
} };
