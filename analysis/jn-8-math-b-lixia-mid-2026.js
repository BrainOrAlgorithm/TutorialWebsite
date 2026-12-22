/* 2026年4月济南市历下区八年级（下）期中数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-8-math-b-lixia-mid-2026"] = { q: {
"1": { answer: "C",
  keys: [
    { q: "▱ABCD", m: "平行四边形的对边 $AD$ 和 $BC$ 平行，$\\angle A$ 与 $\\angle B$ 就是一对同旁内角。", at: [[1, "$\\therefore AD\\parallel BC$"]] },
    { q: "∠A = 125°", m: "$\\angle A$ 和 $\\angle B$ 加起来是 $180^\\circ$，知道一个就能求另一个。", at: [[1, "$\\therefore\\angle B=180^\\circ-\\angle A=180^\\circ-125^\\circ=55^\\circ$"]] },
    { goal: true, q: "∠B 的度数", m: "$\\angle A$ 与 $\\angle B$ 是相邻的两个角，用“相加得 $180^\\circ$”来求。" }],
  knowledge: [{ name: "平行四边形的角", content: "平行四边形相邻的两个角相加等于 $180^\\circ$，相对的两个角相等。知道一个角，就能求出其余三个角。" }],
  idea: "$\\angle A$ 和 $\\angle B$ 是相邻的角，先由平行得到两角相加为 $180^\\circ$，再做减法。",
  steps: [{ title: "用同旁内角互补求 $\\angle B$", work: ["$\\because$ 四边形 $ABCD$ 是平行四边形", "$\\therefore AD\\parallel BC$（平行四边形的对边平行）", "$\\therefore\\angle A+\\angle B=180^\\circ$（两直线平行，同旁内角互补）", "$\\therefore\\angle B=180^\\circ-\\angle A=180^\\circ-125^\\circ=55^\\circ$"], why: "$\\angle A$ 和 $\\angle B$ 有一条公共边 $AB$，另外两条边 $AD$、$BC$ 平行，所以想到同旁内角。" }],
  end: [1, "$\\therefore\\angle B=180^\\circ-\\angle A=180^\\circ-125^\\circ=55^\\circ$"],
  options: [
    { key: "A", correct: false, reason: "$75^\\circ$ 加 $125^\\circ$ 是 $200^\\circ$，超过了 $180^\\circ$，是做减法时多算了 $20^\\circ$。" },
    { key: "B", correct: false, reason: "$65^\\circ$ 加 $125^\\circ$ 是 $190^\\circ$，是做减法时忘了退位。" },
    { key: "C", correct: true, reason: "$55^\\circ$ 加 $125^\\circ$ 正好是 $180^\\circ$。" },
    { key: "D", correct: false, reason: "$45^\\circ$ 加 $125^\\circ$ 是 $170^\\circ$，不够 $180^\\circ$，是做减法时多减了 $10^\\circ$。" }],
  pitfalls: ["把“对角相等”用到相邻的角上，写成 $\\angle B=\\angle A=125^\\circ$。与 $\\angle A$ 相等的是 $\\angle C$，不是 $\\angle B$。"],
  summary: "平行四边形里求角：相对的角相等，相邻的角相加得 $180^\\circ$。" },

"2": { answer: "D",
  keys: [
    { q: "从左到右的变形", m: "只看等号右边变成了什么样子，方向不能反。", at: [["C", "等号左边才是乘积"]] },
    { q: "因式分解", m: "等号右边必须是几个整式相乘，最后一步运算是乘法。", at: [[1, "右边必须是几个整式的乘积"]] }],
  knowledge: [
    { name: "因式分解", content: "把一个多项式化成几个整式的乘积，叫做因式分解。判断时先看等号右边是不是乘积，再把右边乘开，看是否等于左边。" },
    { name: "完全平方公式", content: "$a^2-2ab+b^2=(a-b)^2$。式子有三项，其中两项是平方，另一项是这两个底数乘积的 $2$ 倍时使用。" }],
  idea: "先看等号右边是不是乘积，再检查乘积乘开后是不是等于左边。",
  steps: [{ title: "逐个检查等号右边", work: ["因式分解要求：左边是多项式，右边必须是几个整式的乘积", "A 的右边 $ax+ay$ 是两项相加，不是乘积", "B 的右边 $a(a-1)-2$ 最后一步是减 $2$，不是乘积", "C 的右边 $b^2-9$ 是两项相减，不是乘积", "D 的右边 $(y-2)^2=(y-2)(y-2)$，是乘积", "D 的左边：$y^2-4y+4=y^2-2\\cdot y\\cdot2+2^2=(y-2)^2$（完全平方公式）"], why: "题目问的是“变形的名称”，所以要对照因式分解的定义，而不是只看等式成不成立。" }],
  options: [
    { key: "A", correct: false, reason: "这是把括号乘开，叫整式乘法，方向和因式分解相反。" },
    { key: "B", correct: false, reason: "右边只有前两项写成了乘积，后面还有“$-2$”，整个式子不是乘积。" },
    { key: "C", correct: false, reason: "等号左边才是乘积，右边是多项式，这是用平方差公式做乘法。" },
    { key: "D", correct: true, reason: "左边是多项式，右边是两个 $(y-2)$ 相乘，而且两边相等。" }],
  pitfalls: ["看到右边有括号就认为是因式分解，会错选 B。要看最后一步运算是不是乘法。"],
  summary: "判断因式分解看两点：右边是整式的乘积，乘开后等于左边。" },

"3": { answer: "B",
  keys: [
    { q: "5m²n - 10mn²", m: "数字和字母分开看：数字是 $5$ 和 $10$，两项都有字母 $m$ 和 $n$。", at: [[1, "数字 $5$ 和 $10$ 的最大公因数是 $5$"], [1, "两项都有 $m$：$m^2$ 和 $m$，取次数低的 $m$"]] },
    { goal: true, q: "各项的公因式", m: "公因式是每一项都能被它整除的式子，要取全。" }],
  knowledge: [{ name: "公因式的找法", content: "数字取各项系数的最大公因数；字母只取每一项都有的；相同字母取最低的次数。把三部分乘起来就是公因式。" }],
  idea: "先看数字，再看字母 $m$，最后看字母 $n$，把三部分乘起来。",
  steps: [{ title: "分三部分找公因式", work: ["数字 $5$ 和 $10$ 的最大公因数是 $5$", "两项都有 $m$：$m^2$ 和 $m$，取次数低的 $m$", "两项都有 $n$：$n$ 和 $n^2$，取次数低的 $n$", "$\\therefore$ 公因式是 $5\\cdot m\\cdot n=5mn$"], why: "公因式要能整除每一项，次数取高了，次数低的那一项就除不尽。" }],
  end: [1, "$\\therefore$ 公因式是 $5\\cdot m\\cdot n=5mn$"],
  options: [
    { key: "A", correct: false, reason: "漏了数字 $5$，提出 $mn$ 后括号里是 $5m-10n$，还能再提 $5$。" },
    { key: "B", correct: true, reason: "提出 $5mn$ 后括号里是 $m-2n$，没有公因式了。" },
    { key: "C", correct: false, reason: "漏了数字，而且字母取成了最高次数；$5m^2n$ 里只有一个 $n$，除以 $n^2$ 除不尽。" },
    { key: "D", correct: false, reason: "数字对，字母取成了最高次数；$10mn^2$ 里只有一个 $m$，除以 $m^2$ 除不尽。" }],
  check: "乘回去：$5mn(m-2n)=5m^2n-10mn^2$，和原式一样。",
  pitfalls: ["相同字母取了最高次数，会错选 D。公因式里相同字母要取最低次数。"],
  summary: "找公因式：数字取最大公因数，相同字母取最低次数。" },

"4": { answer: "B",
  keys: [
    { q: "一定成立", m: "只要能举出一组数让等式不成立，这个等式就不是“一定成立”。", at: [["idea", "举一组数"]] },
    { goal: true, q: "下列等式", m: "看分子、分母是不是同时乘（或除以）了同一个不为 $0$ 的数。" }],
  knowledge: [{ name: "分式的基本性质", content: "分式的分子和分母同时乘（或除以）同一个不等于 $0$ 的整式，分式的值不变：$\\dfrac{a}{b}=\\dfrac{a\\cdot m}{b\\cdot m}$（$m\\ne0$）。同时加、同时减、同时平方都不能用这条性质。" }],
  idea: "先找分子、分母同乘一个数的那一项；其余的举一组数，算出两边不相等。",
  steps: [{ title: "对照分式的基本性质", work: ["$\\because$ $\\dfrac{a}{b}$ 有意义", "$\\therefore b\\ne0$（分母不能为 $0$）", "$\\therefore\\dfrac{a}{b}=\\dfrac{a\\cdot b}{b\\cdot b}=\\dfrac{ab}{b^2}$（分子、分母同乘不为 $0$ 的 $b$，分式的值不变）"], why: "选项 B 右边的分母是 $b^2$，正好是 $b$ 乘 $b$，提醒我们检查分子是不是也乘了 $b$。" }],
  options: [
    { key: "A", correct: false, reason: "分子、分母是同时加 $1$。取 $a=1$，$b=2$，左边是 $\\dfrac{1}{2}$，右边是 $\\dfrac{2}{3}$，不相等。" },
    { key: "B", correct: true, reason: "分子、分母同时乘 $b$，而 $b$ 在分母上，不会是 $0$。" },
    { key: "C", correct: false, reason: "分子、分母是同时平方。取 $a=1$，$b=2$，左边是 $\\dfrac{1}{2}$，右边是 $\\dfrac{1}{4}$，不相等。" },
    { key: "D", correct: false, reason: "分子、分母是同时减 $c$。取 $a=1$，$b=2$，$c=1$，左边是 $\\dfrac{1}{2}$，右边是 $\\dfrac{0}{1}=0$，不相等。" }],
  pitfalls: ["把“同时乘”记成“同时做一样的运算”，会错选 A、C 或 D。同时加、同时减、同时平方，分式的值一般会改变。"],
  summary: "分子、分母同乘（或同除以）同一个不为 $0$ 的数，分式的值一定不变；拿不准时代入一组数，只要两边不相等，等式就不是一定成立。" },

"5": { answer: "A",
  keys: [
    { q: "▱ABCD 的对角线交点为原点 O", m: "平行四边形的对角线互相平分，所以原点 $O$ 是 $AC$ 的中点，$A$ 和 $C$ 关于原点对称。", at: [[1, "$\\therefore OA=OC$"]] },
    { q: "点 A 的坐标为 (m，n)", m: "关于原点对称的点，横坐标、纵坐标都变成相反数。", at: [[1, "$\\because$ 点 $A$ 的坐标为 $(m,n)$"]] },
    { goal: true, q: "点 C 的坐标", m: "先弄清 $C$ 和 $A$ 是怎样对称的。" }],
  knowledge: [
    { name: "平行四边形的对角线", content: "平行四边形的对角线互相平分，两条对角线的交点是每条对角线的中点。" },
    { name: "关于原点对称的点", content: "点 $(x,y)$ 关于原点对称的点是 $(-x,-y)$，两个坐标都变成相反数。" }],
  idea: "先说明 $A$、$C$ 关于原点 $O$ 对称，再把两个坐标都变成相反数。",
  steps: [{ title: "由对称写出点 $C$ 的坐标", work: ["$\\because$ 四边形 $ABCD$ 是平行四边形，对角线交于原点 $O$", "$\\therefore OA=OC$（平行四边形的对角线互相平分）", "$\\therefore$ 点 $A$ 与点 $C$ 关于原点 $O$ 对称", "$\\because$ 点 $A$ 的坐标为 $(m,n)$", "$\\therefore$ 点 $C$ 的坐标为 $(-m,-n)$（关于原点对称，横、纵坐标都变成相反数）"], why: "$A$ 和 $C$ 是同一条对角线的两个端点，对角线的中点又是原点，所以想到关于原点对称。" }],
  end: [1, "$\\therefore$ 点 $C$ 的坐标为 $(-m,-n)$"],
  options: [
    { key: "A", correct: true, reason: "题图中 $A$ 在右上方，$C$ 在左下方，两个坐标的正负都相反。" },
    { key: "B", correct: false, reason: "$(m,-n)$ 是点 $A$ 关于 $x$ 轴对称的点，在右下方。" },
    { key: "C", correct: false, reason: "$(-m,n)$ 是点 $A$ 关于 $y$ 轴对称的点，在左上方。" },
    { key: "D", correct: false, reason: "$(-n,-m)$ 把横坐标和纵坐标的位置写反了。" }],
  pitfalls: ["只改了一个坐标的符号，会错选 B 或 C。关于原点对称时两个坐标都要变号。"],
  summary: "平行四边形的对角线交点在原点时，相对的两个顶点横坐标互为相反数，纵坐标也互为相反数。" },

"6": { answer: "C",
  keys: [
    { q: "前 a 天日均收看人数为 m 万", m: "平均每天 $m$ 万，共 $a$ 天，这几天的总人数是 $am$ 万。", at: [[1, "前 $a$ 天的总人数：$am$ 万"]] },
    { q: "后 b 天日均收看人数为 n 万", m: "平均每天 $n$ 万，共 $b$ 天，这几天的总人数是 $bn$ 万。", at: [[1, "后 $b$ 天的总人数：$bn$ 万"]] },
    { goal: true, q: "这 (a + b) 天该赛事的日均收看人数", m: "用全部天数的总人数除以总天数 $(a+b)$。" }],
  knowledge: [{ name: "平均数", content: "平均数 $=$ 总数 $\\div$ 份数。两段的天数不一样时，不能把两个平均数直接相加再除以 $2$，要先求出总数。" }],
  idea: "先求两段时间的总人数，再除以总天数。",
  steps: [{ title: "总人数除以总天数", work: ["前 $a$ 天的总人数：$am$ 万", "后 $b$ 天的总人数：$bn$ 万", "$(a+b)$ 天的总人数：$(am+bn)$ 万", "日均收看人数：$\\dfrac{am+bn}{a+b}$ 万"], why: "“日均”就是平均每天，求平均每天要用总人数除以总天数。" }],
  end: [1, "$\\dfrac{am+bn}{a+b}$"],
  options: [
    { key: "A", correct: false, reason: "把两个日均人数直接相加除以 $2$，没有考虑两段的天数可能不一样多。天数不一样多时，这样算一般不对。" },
    { key: "B", correct: false, reason: "分母 $m+n$ 是两个日均人数相加，不是天数，求日均要除以总天数 $a+b$。" },
    { key: "C", correct: true, reason: "分子是总人数，分母是总天数。" },
    { key: "D", correct: false, reason: "分子 $m+n$ 只是两个日均人数相加，不是总人数，漏乘了天数。" }],
  check: "取 $a=1$，$b=3$，$m=2$，$n=6$：四天的人数是 $2,6,6,6$，总数是 $20$，平均数是 $5$；代入 C 得 $\\dfrac{1\\times2+3\\times6}{1+3}=5$，一致。",
  pitfalls: ["看到“平均”就把 $m$ 和 $n$ 相加除以 $2$，会错选 A。两段天数不一定相同。"],
  summary: "分段求平均：先求每段的总数，再用总和除以总份数。" },

"7": { answer: "A",
  keys: [
    { q: "无人机的飞行路程为 2 海里，快艇的航线路程为 3 海里", m: "两个路程不同，各自除以自己的速度，不能配错。", at: [[1, "快艇的时间：$\\dfrac{3}{x}$ 小时"], [1, "无人机的时间：$\\dfrac{2}{2x}$ 小时"]] },
    { q: "无人机的平均速度是快艇的 2 倍", m: "快艇的速度是 $x$，无人机的速度就是 $2x$。", at: [[1, "无人机的平均速度是 $2x$ 海里/小时"]] },
    { q: "无人机比快艇的配送时间少 10 分钟", m: "快艇的时间长，用快艇的时间减无人机的时间；分钟要换成小时。", at: [[2, "$10$ 分钟 $=\\dfrac{10}{60}$ 小时 $=\\dfrac{1}{6}$ 小时"], [2, "快艇的时间 $-$ 无人机的时间 $=\\dfrac{1}{6}$ 小时"]] },
    { q: "快艇的平均速度为 x 海里/小时", m: "速度的单位是“海里/小时”，所以时间都用小时。", at: [[1, "快艇的时间：$\\dfrac{3}{x}$ 小时"]] }],
  knowledge: [{ name: "行程问题的数量关系", content: "时间 $=$ 路程 $\\div$ 速度。列方程前先统一单位：速度用“海里/小时”，时间就要用小时。" }],
  idea: "先用 $x$ 表示两种方式的时间，再根据时间相差 $10$ 分钟列方程。",
  steps: [
    { title: "表示两种方式的时间", work: ["快艇的平均速度是 $x$ 海里/小时，路程是 $3$ 海里", "快艇的时间：$\\dfrac{3}{x}$ 小时", "无人机的平均速度是 $2x$ 海里/小时，路程是 $2$ 海里", "无人机的时间：$\\dfrac{2}{2x}$ 小时"], why: "题目给的相等关系是关于时间的，所以先把两个时间写出来。" },
    { title: "根据时间差列方程", work: ["$10$ 分钟 $=\\dfrac{10}{60}$ 小时 $=\\dfrac{1}{6}$ 小时", "快艇的时间 $-$ 无人机的时间 $=\\dfrac{1}{6}$ 小时", "$\\therefore\\dfrac{3}{x}-\\dfrac{2}{2x}=\\dfrac{1}{6}$"], why: "无人机用的时间短，快艇用的时间长。用长的时间减短的时间，才等于正数 $\\dfrac{1}{6}$。" }],
  crux: 2, end: [2, "$\\therefore\\dfrac{3}{x}-\\dfrac{2}{2x}=\\dfrac{1}{6}$"],
  options: [
    { key: "A", correct: true, reason: "路程和速度配对正确，用长的时间减短的时间。" },
    { key: "B", correct: false, reason: "把两个路程配反了：$2$ 海里是无人机的路程，却除以了快艇的速度 $x$。" },
    { key: "C", correct: false, reason: "把两个速度配反了：$3$ 海里是快艇的路程，却除以了无人机的速度 $2x$。" },
    { key: "D", correct: false, reason: "减的顺序反了：无人机的时间短，用它减快艇的时间得到的是负数。" }],
  check: "解 A 中的方程：$\\dfrac{3}{x}-\\dfrac{1}{x}=\\dfrac{1}{6}$，得 $x=12$。快艇用 $\\dfrac{3}{12}$ 小时，是 $15$ 分钟；无人机用 $\\dfrac{2}{24}$ 小时，是 $5$ 分钟；正好少 $10$ 分钟。",
  pitfalls: ["忘记把 $10$ 分钟换成小时，会把右边写成 $10$，方程两边的单位就不一样了。"],
  summary: "列分式方程：先用未知数表示两个时间，再用“多的 $-$ 少的 $=$ 差”列式，单位要统一。" },

"8": { answer: "D",
  keys: [
    { q: "AD ∥ BC", m: "平行既能得到相等的内错角，也能帮助证明平行四边形。", at: [[1, "$\\because AD\\parallel BC$"], [2, "$\\because AD\\parallel BF$"]] },
    { q: "AD = 3，BC = 9", m: "$BC$ 比 $AD$ 长 $6$，长出来的一段是 $HC$（$H$ 是第 1 步作出的垂足）。", at: [[1, "$\\therefore HC=BC-BH=9-3=6$"], [2, "$\\therefore CF=AD=3$"]] },
    { q: "∠C = 45°", m: "有一个角是 $45^\\circ$ 的直角三角形，两条直角边相等。", at: [[1, "$\\angle C=45^\\circ$"]] },
    { q: "点 E 为 CD 中点", m: "$DE=CE$，加上平行，可以证明 $\\triangle ADE$ 与 $\\triangle FCE$ 全等。", at: [[2, "$\\because$ 点 $E$ 是 $CD$ 的中点"]] },
    { q: "∠B = 90°", m: "$\\triangle ABF$ 是直角三角形，知道 $AB$、$BF$ 就能用勾股定理求 $AF$。", at: [[1, "$\\because\\angle B=90^\\circ$"], [3, "在 $\\mathrm{Rt}\\triangle ABF$ 中，$\\angle B=90^\\circ$"]] },
    { goal: true, q: "线段 AF 的长度", m: "$AF$ 是 $\\mathrm{Rt}\\triangle ABF$ 的斜边，要先求直角边 $AB$ 和 $BF$。" }],
  knowledge: [
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。知道两条边就能求第三条边。" },
    { name: "中点加平行得全等", content: "一条线段的两个端点分别在两条平行线上，过这条线段的中点再画一条直线，与两条平行线相交，就得到两个全等的三角形，依据是 ASA。" }],
  idea: "$AF$ 在 $\\mathrm{Rt}\\triangle ABF$ 里。先作梯形的高求出 $AB$，再用全等求出 $CF$，得到 $BF$，最后用勾股定理。",
  steps: [
    { title: "作高 $DH$，求 $AB$", work: ["作 $DH\\perp BC$，垂足为 $H$（图中红色虚线）", "$\\because\\angle B=90^\\circ$，$DH\\perp BC$", "$\\therefore AB\\parallel DH$（垂直于同一条直线的两条直线平行）", "$\\because AD\\parallel BC$", "$\\therefore$ 四边形 $ABHD$ 是平行四边形（两组对边分别平行的四边形是平行四边形）", "$\\therefore BH=AD=3$，$AB=DH$（平行四边形的对边相等）", "$\\therefore HC=BC-BH=9-3=6$", "在 $\\triangle DHC$ 中，$\\angle DHC=90^\\circ$，$\\angle C=45^\\circ$", "$\\therefore\\angle HDC=180^\\circ-90^\\circ-45^\\circ=45^\\circ$（三角形内角和是 $180^\\circ$）", "$\\therefore DH=HC=6$（等角对等边）", "$\\therefore AB=DH=6$"], why: "题目给了 $45^\\circ$ 角，但它不在直角三角形里。作高以后，$45^\\circ$ 角就到了 $\\mathrm{Rt}\\triangle DHC$ 中。" },
    { title: "证全等，求 $CF$", work: ["$\\because AD\\parallel BF$（$F$ 在 $BC$ 的延长线上）", "$\\therefore\\angle ADE=\\angle FCE$（两直线平行，内错角相等）", "$\\because$ 点 $E$ 是 $CD$ 的中点", "$\\therefore DE=CE$（中点的定义）", "$\\because\\angle AED=\\angle FEC$（对顶角相等）", "$\\therefore\\triangle ADE\\cong\\triangle FCE$（ASA）", "$\\therefore CF=AD=3$（全等三角形的对应边相等）"], why: "$E$ 是中点，又有平行线，图中蓝色的两个三角形就全等，可以把 $AD$ 的长转到 $CF$ 上。" },
    { title: "用勾股定理求 $AF$", work: ["$BF=BC+CF=9+3=12$", "在 $\\mathrm{Rt}\\triangle ABF$ 中，$\\angle B=90^\\circ$", "$AF^2=AB^2+BF^2=6^2+12^2=180$（勾股定理）", "$\\therefore AF=\\sqrt{180}=\\sqrt{36\\times5}=6\\sqrt{5}$"], why: "两条直角边 $AB=6$、$BF=12$ 都已求出，斜边 $AF$ 直接用勾股定理。" }],
  crux: 2, end: [3, "$\\therefore AF=\\sqrt{180}=\\sqrt{36\\times5}=6\\sqrt{5}$"],
  options: [
    { key: "A", correct: false, reason: "$10^2=100$，不等于 $AF^2$ 的值 $180$。" },
    { key: "B", correct: false, reason: "$(6\\sqrt{3})^2=108$，这是 $12^2-6^2$，把勾股定理里的“加”做成了“减”。" },
    { key: "C", correct: false, reason: "$12$ 是直角边 $BF$ 的长，$AF$ 是斜边，比 $12$ 长。" },
    { key: "D", correct: true, reason: "$(6\\sqrt{5})^2=180$，等于 $AB^2+BF^2$。" }],
  figures: [{ svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 235\" role=\"img\"><polygon points=\"34.0,27.0 118.0,27.0 202.0,111.0\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"370.0,195.0 286.0,195.0 202.0,111.0\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polyline points=\"34.0,27.0 34.0,195.0 370.0,195.0 34.0,27.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polyline points=\"34.0,27.0 118.0,27.0 286.0,195.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polyline points=\"118.0,27.0 118.0,195.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><path d=\"M34.0 187.0 L42.0 187.0 L42.0 195.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M118.0 187.0 L126.0 187.0 L126.0 195.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><path d=\"M155.1 71.1 L162.1 64.1\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><path d=\"M157.9 73.9 L164.9 66.9\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><path d=\"M239.1 155.1 L246.1 148.1\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><path d=\"M241.9 157.9 L248.9 150.9\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"22.0\" y=\"27.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"127.0\" y=\"21.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"22.0\" y=\"203.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"286.0\" y=\"214.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"382.0\" y=\"203.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"211.0\" y=\"102.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"118.0\" y=\"214.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><text x=\"76.0\" y=\"20.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">3</text><text x=\"76.0\" y=\"212.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">3</text><text x=\"202.0\" y=\"212.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">6</text><text x=\"328.0\" y=\"212.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#2563eb\">3</text><text x=\"128.0\" y=\"115.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\">6</text></svg>", caption: "作高 $DH$ 求出 $AB=6$；蓝色的两个三角形全等，得 $CF=AD=3$。", legend: [
    { color: "#e11d48", style: "dash", label: "作的高 $DH$，$DH=HC=6$" },
    { color: "#2563eb", style: "fill", label: "全等的 $\\triangle ADE$ 和 $\\triangle FCE$" }] }],
  pitfalls: ["求 $BF$ 时漏加 $CF$，把 $BF$ 当成 $BC=9$，算出的 $\\sqrt{6^2+9^2}$ 就不是 $AF$ 的长。"],
  summary: "梯形里遇到一条腰的中点，连接顶点和中点并延长，得到全等三角形，把上底转到下底的延长线上。" },

"9": { answer: "C",
  keys: [
    { q: "个位数字不为零的两位数", m: "十位数字和个位数字都是 $1$ 到 $9$ 的整数，互换后仍是两位数。", at: [[1, "$a$、$b$ 都是 $1$ 到 $9$ 的整数"]] },
    { q: "个位数字与十位数字互换", m: "原数是 $10a+b$，互换后是 $10b+a$。", at: [[1, "$y=10b+a$"]] },
    { q: "与之不同的两位数 y", m: "$x$ 和 $y$ 不相等，所以两个数字不相等，$d$ 不会是 $0$。", at: [[2, "$\\because x\\ne y$"]] },
    { q: "d 是某个整数的平方", m: "$d=9(a-b)$，而 $9=3^2$，所以 $a-b$ 也要是平方数（平方数就是某个整数的平方，如 $1$、$4$、$9$）。", at: [[2, "$\\because d$ 是某个整数的平方"]] },
    { goal: true, q: "d 可能的值", m: "先把 $d$ 写成 $9(a-b)$，再看 $a-b$ 能取哪些数。" }],
  knowledge: [
    { name: "用字母表示两位数", content: "十位数字是 $a$、个位数字是 $b$ 的两位数是 $10a+b$，不能写成 $ab$。" },
    { name: "提公因式法", content: "$ma-mb=m(a-b)$。把式子写成乘积后，容易看出它是哪个数的倍数。" }],
  idea: "设出两个数字，把 $d$ 分解成 $9$ 乘一个数，再根据“$d$ 是平方数”确定这个数。",
  steps: [
    { title: "用两个数字表示 $d$", work: ["设 $x$ 的十位数字是 $a$，个位数字是 $b$，$a$、$b$ 都是 $1$ 到 $9$ 的整数", "$x=10a+b$", "$y=10b+a$", "$d=x-y=(10a+b)-(10b+a)=9a-9b=9(a-b)$"], why: "交换的是数字，所以要把两位数拆成数字来写，再相减。" },
    { title: "找出 $a-b$ 能取的值", work: ["$\\because x\\ne y$", "$\\therefore a\\ne b$，$a-b\\ne0$", "$\\because d$ 是某个整数的平方", "$\\therefore d=9(a-b)$ 不是负数，$a-b>0$", "$\\because a$ 最大是 $9$，$b$ 最小是 $1$", "$\\therefore a-b$ 最大是 $9-1=8$，$a-b$ 是 $1$ 到 $8$ 的整数", "$\\because 9=3^2$", "$\\therefore a-b$ 也必须是平方数，$a-b=1$ 或 $a-b=4$", "$\\therefore d=9\\times1=9$ 或 $d=9\\times4=36$", "四个选项中只有 $36$"], why: "$9$ 已经是 $3$ 的平方，要让 $9(a-b)$ 是平方数，$a-b$ 自己也得是平方数。" }],
  crux: 1, end: [2, "$\\therefore d=9\\times1=9$ 或 $d=9\\times4=36$"],
  options: [
    { key: "A", correct: false, reason: "$16$ 是平方数，但不是 $9$ 的倍数，而 $d$ 一定是 $9$ 的倍数。" },
    { key: "B", correct: false, reason: "$25$ 是平方数，但不是 $9$ 的倍数。" },
    { key: "C", correct: true, reason: "$36=9\\times4$，只要十位数字比个位数字大 $4$ 就能得到。" },
    { key: "D", correct: false, reason: "$64$ 是平方数，但不是 $9$ 的倍数。" }],
  check: "取 $x=51$，互换后 $y=15$，$d=51-15=36=6^2$，确实能做到。",
  pitfalls: ["把两位数写成 $ab$，算出的 $d$ 就是 $0$。十位数字 $a$ 表示 $a$ 个十，要写成 $10a$。"],
  summary: "数字问题：两位数写成 $10a+b$，算出差以后分解因式，看它是哪个数的倍数。" },

"10": { answer: "B",
  keys: [
    { q: "DE 是 △ABC 的中位线", m: "$D$、$E$ 是两边的中点，$DE\\parallel BC$，$DE=\\dfrac{1}{2}BC$。", at: [[3, "$\\because DE$ 是 $\\triangle ABC$ 的中位线"]] },
    { q: "∠ABC = 30°", m: "直角三角形中 $30^\\circ$ 角对的直角边等于斜边的一半，能求出 $DE$ 与 $BC$ 之间的距离。", at: [[3, "$\\therefore DH=\\dfrac{1}{2}BD=2$"]] },
    { q: "AB = 8，BC = 6√3", m: "用 $AB$ 求出 $BD=4$；拼成图形的上边与 $BC$ 一样长。", at: [[2, "$\\therefore N_1N_2=BC=6\\sqrt{3}$"], [3, "$\\therefore BD=\\dfrac{1}{2}AB=4$"]] },
    { q: "绕点 D，E 旋转 180°", m: "旋转不改变长度；旋转 $180^\\circ$ 后，对应线段平行或在同一条直线上。", at: [[1, "旋转 $180^\\circ$ 后，对应线段平行（或在同一条直线上）且相等"]] },
    { q: "点 M，点 N 分别在线段 DE，BC 上运动", m: "$M$ 最左到 $D$、最右到 $E$，$N$ 最左到 $B$、最右到 $C$，$MN$ 最长要到两端去找。", at: [[4, "$M$ 在 $D$、$N$ 在 $C$"], [4, "$M$ 在 $E$、$N$ 在 $B$"]] },
    { goal: true, q: "以上结论正确的有", m: "五个结论逐个判断，再数正确的个数。" }],
  knowledge: [
    { name: "三角形的中位线", content: "连接三角形两边中点的线段平行于第三边，并且等于第三边的一半。" },
    { name: "含 30° 角的直角三角形", content: "直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半。" },
    { name: "平行线间的距离", content: "两条平行线之间，垂直线段最短，这个长度处处相等。" }],
  idea: "先由旋转看出拼成的是平行四边形，这个平行四边形的两条邻边分别等于 $BC$ 和 $MN$；$BC$ 的长不变，所以周长只跟 $MN$ 有关。再求 $MN$ 的最小值和最大值。",
  steps: [
    { title: "判断结论①", work: ["用 $M_1$、$N_1$ 表示 $M$、$N$ 绕点 $D$ 旋转后的点，用 $M_2$、$N_2$ 表示 $M$、$N$ 绕点 $E$ 旋转后的点（第一幅图）", "旋转 $180^\\circ$ 后，对应线段平行（或在同一条直线上）且相等", "绕点 $D$ 旋转：点 $B$ 转到点 $A$，点 $N$ 转到点 $N_1$，所以线段 $BN$ 转到 $AN_1$", "绕点 $E$ 旋转：点 $C$ 转到点 $A$，点 $N$ 转到点 $N_2$，所以线段 $CN$ 转到 $AN_2$", "$\\therefore AN_1\\parallel BC$，$AN_1=BN$；$AN_2\\parallel BC$，$AN_2=CN$", "$\\therefore$ $N_1$、$A$、$N_2$ 在同一条直线上（过点 $A$ 平行于 $BC$ 的直线只有一条）", "$\\because M_1N_1\\parallel MN$，$M_2N_2\\parallel MN$（$M_1N_1$、$M_2N_2$ 都是由 $MN$ 旋转 $180^\\circ$ 得到的）", "$\\therefore M_1N_1\\parallel M_2N_2$（平行于同一条直线的两条直线平行）", "$\\because M_1N_1=MN$，$M_2N_2=MN$", "$\\therefore M_1N_1=M_2N_2$", "$\\therefore$ 四边形 $M_1N_1N_2M_2$ 是平行四边形（一组对边平行且相等的四边形是平行四边形），①正确"], why: "左右两条边都是由同一条线段 $MN$ 转过来的，所以它们平行又相等。" },
    { title: "判断结论④", work: ["$N_1N_2=AN_1+AN_2=BN+CN=BC$", "$\\therefore N_1N_2=BC=6\\sqrt{3}$", "$\\because M_1N_1=MN$", "$\\therefore$ 周长 $=2(N_1N_2+M_1N_1)=2(6\\sqrt{3}+MN)=12\\sqrt{3}+2MN$，④正确"], why: "平行四边形的周长是两条邻边之和的 $2$ 倍，上面这条边恰好由 $BN$ 和 $CN$ 拼成。" },
    { title: "求 $MN$ 的最小值，判断结论②", work: ["作 $DH\\perp BC$，垂足为 $H$（第二幅图绿色虚线）", "$\\because DE$ 是 $\\triangle ABC$ 的中位线", "$\\therefore DE\\parallel BC$，$DE=\\dfrac{1}{2}BC=3\\sqrt{3}$（三角形中位线定理）", "$\\because D$ 是 $AB$ 的中点", "$\\therefore BD=\\dfrac{1}{2}AB=4$", "$\\therefore DH=\\dfrac{1}{2}BD=2$（在 $\\mathrm{Rt}\\triangle DBH$ 中，$30^\\circ$ 角所对的直角边等于斜边的一半）", "当 $MN\\perp BC$ 时 $MN$ 最短，这时 $MN=DH=2$（平行线间垂直线段最短，距离处处相等）", "$\\therefore MN$ 的最小值为 $2$，②正确"], why: "$M$ 在 $DE$ 上，$N$ 在 $BC$ 上，$DE$ 与 $BC$ 平行，所以 $M$、$N$ 两点最近时的距离，就是这两条平行线之间的距离。" },
    { title: "求 $MN$ 的最大值，判断结论③", work: ["$DE$ 与 $BC$ 的距离总是 $2$，$M$、$N$ 左右错开得越多，$MN$ 越长，所以只需比较两种情况：$M$ 在最左端、$N$ 在最右端；$M$ 在最右端、$N$ 在最左端", "第一种：$M$ 在 $D$、$N$ 在 $C$，$MN$ 就是 $DC$（蓝色虚线）", "$BH=\\sqrt{BD^2-DH^2}=\\sqrt{4^2-2^2}=2\\sqrt{3}$（勾股定理）", "$CH=BC-BH=6\\sqrt{3}-2\\sqrt{3}=4\\sqrt{3}$", "$DC=\\sqrt{DH^2+CH^2}=\\sqrt{4+48}=\\sqrt{52}=2\\sqrt{13}$（勾股定理）", "第二种：$M$ 在 $E$、$N$ 在 $B$，$MN$ 就是 $EB$（红色虚线）", "作 $EK\\perp BC$，垂足为 $K$，则 $EK=DH=2$（平行线间的距离处处相等）", "$\\because DH\\parallel EK$（都垂直于 $BC$），$DE\\parallel HK$", "$\\therefore$ 四边形 $DHKE$ 是平行四边形，$HK=DE=3\\sqrt{3}$（平行四边形的对边相等）", "$BK=BH+HK=2\\sqrt{3}+3\\sqrt{3}=5\\sqrt{3}$", "$EB=\\sqrt{EK^2+BK^2}=\\sqrt{4+75}=\\sqrt{79}$（勾股定理）", "$\\because79>52$", "$\\therefore MN$ 的最大值是 $\\sqrt{79}$，不是 $2\\sqrt{13}$，③错误"], why: "$M$、$N$ 都能动，左右错开最多有两种可能，两种都要算出来比较。" },
    { title: "判断结论⑤", work: ["周长最大值：$12\\sqrt{3}+2\\sqrt{79}$（把 $MN=\\sqrt{79}$ 代入 $12\\sqrt{3}+2MN$）", "周长最小值：$12\\sqrt{3}+2\\times2=12\\sqrt{3}+4$（把 $MN=2$ 代入 $12\\sqrt{3}+2MN$）", "差：$(12\\sqrt{3}+2\\sqrt{79})-(12\\sqrt{3}+4)=2\\sqrt{79}-4$，⑤正确", "$\\therefore$ 正确的有①②④⑤，共 $4$ 个"], why: "周长里的 $12\\sqrt{3}$ 不变，周长的最大、最小就由 $MN$ 的最大、最小决定。" }],
  crux: 4, end: [5, "$\\therefore$ 正确的有①②④⑤，共 $4$ 个"],
  options: [
    { key: "A", correct: false, reason: "把③也当成了对的，只算了 $M$ 在 $D$、$N$ 在 $C$ 的情况，漏了 $M$ 在 $E$、$N$ 在 $B$ 的情况。" },
    { key: "B", correct: true, reason: "只有③错，其余 $4$ 个都对。" },
    { key: "C", correct: false, reason: "③错了，但⑤用的最大值是 $\\sqrt{79}$，⑤是对的，不能跟着③一起判错。" },
    { key: "D", correct: false, reason: "①②④⑤都能推出来，只数出 $2$ 个是漏判了其中的两个。" }],
  figures: [
    { svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 175\" role=\"img\"><polygon points=\"43.0,84.0 100.4,26.0 228.9,26.0 128.5,84.0\" fill=\"#2563eb\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"344.4,84.0 401.8,26.0 228.9,26.0 279.1,84.0\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><polyline points=\"128.5,84.0 28.0,142.0 329.4,142.0 279.1,84.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polyline points=\"213.9,84.0 156.5,142.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polyline points=\"128.5,84.0 228.9,26.0 279.1,84.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"43.0,84.0 100.4,26.0 401.8,26.0 344.4,84.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><text x=\"228.9\" y=\"19.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"137.5\" y=\"100.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"272.1\" y=\"100.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"17.0\" y=\"148.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"341.4\" y=\"148.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"222.9\" y=\"100.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><text x=\"156.5\" y=\"160.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><text x=\"37.0\" y=\"101.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">M<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">1</tspan></text><text x=\"96.4\" y=\"19.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">N<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">1</tspan></text><text x=\"350.4\" y=\"101.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">2</tspan></text><text x=\"405.8\" y=\"19.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">2</tspan></text></svg>", caption: "旋转后拼成的平行四边形 $M_1N_1N_2M_2$，左右两边都等于 $MN$，上边等于 $BC$。", legend: [
      { color: "#2563eb", style: "fill", label: "四边形 $DBNM$ 绕点 $D$ 旋转 $180^\\circ$ 后的位置" },
      { color: "#e11d48", style: "fill", label: "四边形 $MNCE$ 绕点 $E$ 旋转 $180^\\circ$ 后的位置" }] },
    { svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 205\" role=\"img\"><polygon points=\"277.4,26.0 28.0,170.0 402.1,170.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polyline points=\"152.7,98.0 339.8,98.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polyline points=\"152.7,98.0 152.7,170.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polyline points=\"339.8,98.0 339.8,170.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polyline points=\"152.7,98.0 402.1,170.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polyline points=\"339.8,98.0 28.0,170.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><path d=\"M152.7 162.0 L160.7 162.0 L160.7 170.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.2\"/><path d=\"M339.8 162.0 L331.8 162.0 L331.8 170.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.2\"/><text x=\"277.4\" y=\"19.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"143.7\" y=\"93.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"350.8\" y=\"95.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"17.0\" y=\"176.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"414.1\" y=\"176.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"152.7\" y=\"189.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">H</text><text x=\"339.8\" y=\"189.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">K</text><text x=\"144.7\" y=\"138.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#16a34a\">2</text><text x=\"348.8\" y=\"140.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#16a34a\">2</text><text x=\"84.4\" y=\"128.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">4</text><text x=\"246.2\" y=\"92.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">3√3</text></svg>", caption: "$MN$ 最短是 $2$；最长是 $EB$，不是 $DC$。", legend: [
      { color: "#16a34a", style: "dash", label: "$DH$ 和 $EK$，都等于 $DE$ 与 $BC$ 的距离 $2$" },
      { color: "#2563eb", style: "dash", label: "$M$ 在 $D$、$N$ 在 $C$：$DC=2\\sqrt{13}$" },
      { color: "#e11d48", style: "dash", label: "$M$ 在 $E$、$N$ 在 $B$：$EB=\\sqrt{79}$，最长" }] }],
  pitfalls: ["求最大值时只算一种端点位置。$DC$ 和 $EB$ 都要算，再比大小，否则会把③判成对的。"],
  summary: "两点分别在两条平行线上动：最短是平行线间的距离，最长要把两种端点位置都算出来比较。" },

"11": { answer: "$360^\\circ$",
  keys: [{ q: "五边形的外角和", m: "多边形的外角和与边数没有关系，不用管“五”这个数。", at: [[1, "五边形的外角和是 $360^\\circ$"]] }],
  knowledge: [{ name: "多边形的外角和", content: "任意多边形的外角和都等于 $360^\\circ$，与边数无关。内角和才与边数有关：$n$ 边形的内角和是 $(n-2)\\times180^\\circ$。" }],
  idea: "直接用多边形外角和定理。",
  steps: [{ title: "用外角和定理", work: ["五边形的外角和是 $360^\\circ$（任意多边形的外角和都等于 $360^\\circ$）"], why: "题目问的是外角和，不是内角和，所以不用代入边数。" }],
  end: [1, "$360^\\circ$"],
  check: "五边形每个顶点处，内角与外角相加是 $180^\\circ$，五个顶点共 $5\\times180^\\circ=900^\\circ$；内角和是 $(5-2)\\times180^\\circ=540^\\circ$；外角和是 $900^\\circ-540^\\circ=360^\\circ$。",
  pitfalls: ["看成求内角和，写成 $540^\\circ$。"],
  summary: "问外角和，不管几边形都是 $360^\\circ$。" },

"12": { answer: "$3$",
  keys: [
    { q: "分式 (x² - 9) / (x + 3)", m: "分母是 $x+3$，它不能等于 $0$，所以 $x$ 不能是 $-3$。", at: [[2, "$x+3\\ne0$"]] },
    { q: "的值为零", m: "分式等于 $0$，要求分子等于 $0$，同时分母不等于 $0$。", at: [[1, "$x^2-9=0$"]] }],
  knowledge: [{ name: "分式的值为零", content: "分式 $\\dfrac{A}{B}=0$ 要同时满足两个条件：$A=0$ 且 $B\\ne0$。求出使分子为 $0$ 的数以后，必须代入分母检查。" }],
  idea: "先让分子等于 $0$，求出 $x$，再去掉使分母等于 $0$ 的数。",
  steps: [
    { title: "让分子等于 $0$", work: ["$x^2-9=0$", "$(x+3)(x-3)=0$（平方差公式）", "$x+3=0$ 或 $x-3=0$", "$\\therefore x=-3$ 或 $x=3$"], why: "分式的值为 $0$，分子必须为 $0$。" },
    { title: "检查分母", work: ["分母要满足 $x+3\\ne0$，即 $x\\ne-3$", "$x=-3$ 使分母等于 $0$，舍去", "$x=3$ 时分母是 $3+3=6$，不等于 $0$", "$\\therefore x=3$"], why: "分母等于 $0$ 时分式没有意义，更谈不上值为 $0$。" }],
  crux: 2, end: [2, "$\\therefore x=3$"],
  pitfalls: ["只让分子等于 $0$，写成 $x=\\pm3$。$x=-3$ 时分母是 $0$，分式没有意义，必须舍去。"],
  summary: "分式的值为零：分子等于 $0$，再检查分母不等于 $0$。" },

"13": { answer: "$2x$（写 $-2x$ 或 $\\dfrac{1}{4}x^4$ 也对，写一个即可）",
  keys: [
    { q: "x² + 1", m: "$x^2$ 是 $x$ 的平方，$1$ 是 $1$ 的平方，完全平方式里的两个平方项都有了。", at: [[1, "$x^2+1=x^2+1^2$"]] },
    { q: "一个多项式的平方", m: "加上单项式以后要能写成 $(a\\pm b)^2$ 的样子。", at: [[1, "$x^2+2x+1=(x+1)^2$"]] },
    { q: "写出一个即可", m: "答案不只一个，写出一个对的就行。", at: [[1, "这个单项式可以是 $2x$"]] }],
  knowledge: [{ name: "完全平方公式", content: "$a^2+2ab+b^2=(a+b)^2$，$a^2-2ab+b^2=(a-b)^2$。已经有两个平方项时，中间缺的是两个底数乘积的 $2$ 倍，可正可负。能写成 $(a\\pm b)^2$ 的式子叫做完全平方式。" }],
  idea: "$x^2$ 和 $1$ 都是平方项，补上中间的“$2$ 倍乘积”就是完全平方式。",
  steps: [{ title: "补出中间项", work: ["$x^2+1=x^2+1^2$，两个底数是 $x$ 和 $1$", "中间项是 $2\\cdot x\\cdot1=2x$", "$x^2+2x+1=(x+1)^2$（完全平方公式）", "$\\therefore$ 这个单项式可以是 $2x$"], why: "“多项式的平方”提醒我们用完全平方公式，对照公式看缺了哪一项。" }],
  end: [1, "这个单项式可以是 $2x$"],
  check: "另外两个答案也能乘出来：$(x-1)^2=x^2-2x+1$；$\\left(\\dfrac{1}{2}x^2+1\\right)^2=\\dfrac{1}{4}x^4+x^2+1$。",
  pitfalls: ["中间项写成 $x$，漏了 $2$ 倍。$x^2+x+1$ 不是一个多项式的平方。"],
  summary: "补成完全平方式：先认出两个平方项，再补上两个底数乘积的 $2$ 倍。" },

"14": { answer: "$(3a+b)(a+b)$",
  keys: [
    { q: "大长方形是由若干个长、宽分别为 a，b 的小长方形，边长为 a 的正方形，边长为 b 的正方形拼成的", m: "各小块的面积加起来，就是大长方形的面积。", at: [[1, "各块面积的和：$3a^2+4ab+b^2$"]] },
    { q: "图中下边标着 a、a、a、b，左边标着 b、a", src: "题图", m: "把标出的长度加起来，得到大长方形的长和宽。", at: [[2, "长：$a+a+a+b=3a+b$"], [2, "宽：$a+b$"]] },
    { goal: true, q: "3a² + 4ab + b²", m: "把它写成“长 $\\times$ 宽”的乘积。" }],
  knowledge: [{ name: "用面积分解因式", content: "同一个长方形的面积有两种算法：各小块面积相加，或长乘宽。两种结果相等，就把多项式写成了乘积。" }],
  idea: "大长方形的面积算两次：一次把小块相加，一次用长乘宽。",
  steps: [
    { title: "把小块的面积相加", work: ["边长为 $a$ 的正方形有 $3$ 个，面积共 $3a^2$", "长、宽为 $a$、$b$ 的小长方形有 $4$ 个，面积共 $4ab$", "边长为 $b$ 的正方形有 $1$ 个，面积是 $b^2$", "各块面积的和：$3a^2+4ab+b^2$"], why: "先确认要分解的多项式正好是大长方形的面积。" },
    { title: "用长乘宽再算一次", work: ["长：$a+a+a+b=3a+b$", "宽：$a+b$", "面积：$(3a+b)(a+b)$", "$\\therefore3a^2+4ab+b^2=(3a+b)(a+b)$（同一个长方形的面积相等）"], why: "因式分解要写成乘积，长方形的面积公式正好是乘积。" }],
  crux: 2, end: [2, "$\\therefore3a^2+4ab+b^2=(3a+b)(a+b)$"],
  check: "乘开：$(3a+b)(a+b)=3a^2+3ab+ab+b^2=3a^2+4ab+b^2$，和原式一样。",
  pitfalls: ["数下边的长度时漏掉最右边的 $b$，写成 $3a(a+b)$，乘开后没有 $b^2$ 这一项。"],
  summary: "拼图分解因式：小块面积的和 $=$ 长 $\\times$ 宽。" },

"15": { answer: "$\\dfrac{\\sqrt{3}}{2}$",
  keys: [
    { q: "对角线 AC 与 BD 相交于点 O", m: "平行四边形的对角线互相平分，所以 $O$ 是 $AC$ 的中点。", at: [[1, "$\\therefore O$ 是 $AC$ 的中点"]] },
    { q: "点 M，N 分别为 AF，EC 的中点", m: "$O$、$M$、$N$ 都是中点，连接 $OM$、$ON$ 就得到两条中位线。", at: [[1, "$\\because M$ 是 $AF$ 的中点"], [1, "$\\because N$ 是 $EC$ 的中点"]] },
    { q: "AE = CF = √3", m: "两条中位线分别是 $CF$、$AE$ 的一半，所以两条中位线相等。", at: [[1, "$OM=\\dfrac{1}{2}CF=\\dfrac{\\sqrt{3}}{2}$"], [1, "$ON=\\dfrac{1}{2}AE=\\dfrac{\\sqrt{3}}{2}$"]] },
    { q: "∠BAD = 120°", m: "能求出 $\\angle ABC=60^\\circ$，再求出 $\\angle MON$。", at: [[2, "$\\therefore\\angle ABC=180^\\circ-\\angle BAD=180^\\circ-120^\\circ=60^\\circ$"]] },
    { goal: true, q: "则 MN", m: "把 $MN$ 放到 $\\triangle OMN$ 里，说明这个三角形是等边三角形。" }],
  knowledge: [
    { name: "三角形的中位线", content: "连接三角形两边中点的线段平行于第三边，并且等于第三边的一半。图中有几个中点时，先找它们是不是同一个三角形两边的中点。" },
    { name: "等边三角形的判定", content: "有一个角是 $60^\\circ$ 的等腰三角形是等边三角形，三条边都相等。" }],
  idea: "连接 $OM$、$ON$，用中位线求出它们的长和方向，再证明 $\\triangle OMN$ 是等边三角形。",
  steps: [
    { title: "连接 $OM$、$ON$，用中位线求长度", work: ["连接 $OM$（图中红色虚线）、$ON$（图中蓝色虚线）", "$\\because$ 四边形 $ABCD$ 是平行四边形", "$\\therefore O$ 是 $AC$ 的中点（平行四边形的对角线互相平分）", "$\\because M$ 是 $AF$ 的中点", "$\\therefore OM$ 是 $\\triangle ACF$ 的中位线", "$\\therefore OM\\parallel CF$，$OM=\\dfrac{1}{2}CF=\\dfrac{\\sqrt{3}}{2}$（三角形中位线定理）", "$\\because N$ 是 $EC$ 的中点", "$\\therefore ON$ 是 $\\triangle ACE$ 的中位线", "$\\therefore ON\\parallel AE$，$ON=\\dfrac{1}{2}AE=\\dfrac{\\sqrt{3}}{2}$（三角形中位线定理）"], why: "$O$、$M$ 是 $\\triangle ACF$ 两边的中点，$O$、$N$ 是 $\\triangle ACE$ 两边的中点，所以想到连接 $OM$、$ON$，得到两条中位线。" },
    { title: "求 $\\angle MON$", work: ["$\\because AD\\parallel BC$（平行四边形的对边平行）", "$\\therefore\\angle ABC=180^\\circ-\\angle BAD=180^\\circ-120^\\circ=60^\\circ$（两直线平行，同旁内角互补）", "$\\therefore\\angle ACB+\\angle CAB=180^\\circ-60^\\circ=120^\\circ$（三角形内角和是 $180^\\circ$）", "$\\because OM\\parallel CF$", "$\\therefore\\angle AOM=\\angle ACB$（两直线平行，同位角相等）", "$\\because ON\\parallel AE$", "$\\therefore\\angle CON=\\angle CAB$（两直线平行，同位角相等）", "$\\therefore\\angle AOM+\\angle CON=120^\\circ$", "$\\therefore\\angle MON=180^\\circ-(\\angle AOM+\\angle CON)=180^\\circ-120^\\circ=60^\\circ$（点 $A$、$O$、$C$ 在一条直线上）"], why: "$OM$ 与 $BC$ 平行，$ON$ 与 $AB$ 平行，所以 $\\angle MON$ 能用 $\\triangle ABC$ 的角算出来。" },
    { title: "求 $MN$", work: ["$\\because OM=ON=\\dfrac{\\sqrt{3}}{2}$，$\\angle MON=60^\\circ$", "$\\therefore\\triangle OMN$ 是等边三角形（有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）", "$\\therefore MN=OM=\\dfrac{\\sqrt{3}}{2}$（等边三角形的三边相等）"], why: "两边相等，夹角又是 $60^\\circ$，马上想到等边三角形。" }],
  crux: 1, end: [3, "$\\therefore MN=OM=\\dfrac{\\sqrt{3}}{2}$"],
  figures: [{ svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 265\" role=\"img\"><polygon points=\"229.5,128.4 164.5,128.4 197.0,184.7\" fill=\"#16a34a\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"147.6,24.8 28.0,232.0 311.4,232.0 431.0,24.8\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polyline points=\"147.6,24.8 311.4,232.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polyline points=\"28.0,232.0 431.0,24.8\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"147.6,24.8 181.4,232.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polyline points=\"82.6,137.4 311.4,232.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polyline points=\"147.6,24.8 82.6,137.4\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polyline points=\"181.4,232.0 311.4,232.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polyline points=\"229.5,128.4 164.5,128.4\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polyline points=\"229.5,128.4 197.0,184.7\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polyline points=\"164.5,128.4 197.0,184.7\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"143.6\" y=\"16.8\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"16.0\" y=\"240.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"322.4\" y=\"242.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"443.0\" y=\"24.8\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"70.6\" y=\"139.4\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"181.4\" y=\"251.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"244.5\" y=\"137.4\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"152.5\" y=\"125.4\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><text x=\"200.0\" y=\"204.7\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><text x=\"101.1\" y=\"81.1\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">√3</text><text x=\"246.4\" y=\"250.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">√3</text></svg>", caption: "$O$ 是 $AC$ 的中点，$OM$ 平行于 $CF$，$ON$ 平行于 $AE$，$\\triangle OMN$ 是等边三角形。", legend: [
    { color: "#e11d48", style: "dash", label: "$OM$，$\\triangle ACF$ 的中位线" },
    { color: "#2563eb", style: "dash", label: "$ON$，$\\triangle ACE$ 的中位线" },
    { color: "#16a34a", style: "solid", label: "要求的 $MN$" }] }],
  pitfalls: ["只看到 $M$、$N$ 是中点，没有用上 $O$ 也是 $AC$ 的中点，就找不到中位线。"],
  summary: "图中有几个中点时，连接中点构造中位线，把分散的线段集中到一个小三角形里。" },

"16": { answer: "（1）$3(a+b)(a-b)$；（2）$\\left(x-\\dfrac{1}{2}y\\right)^2$",
  keys: [
    { q: "3a² - 3b²", m: "两项都有 $3$，先提出 $3$；括号里是两个平方相减。", at: [[1, "$3a^2-3b^2$"]] },
    { q: "x² - xy + (1/4)y²", m: "$\\dfrac{1}{4}y^2$ 是 $\\dfrac{1}{2}y$ 的平方，三项式先想完全平方公式。", at: [[2, "$x^2-xy+\\dfrac{1}{4}y^2$"]] },
    { q: "因式分解", m: "结果要写成乘积，而且每个因式都不能再分解。", at: [[1, "还能继续分解"]] }],
  knowledge: [
    { name: "平方差公式", content: "$a^2-b^2=(a+b)(a-b)$。两项、都是平方、符号相反时使用。" },
    { name: "完全平方公式", content: "$a^2-2ab+b^2=(a-b)^2$。三项、有两个平方项、另一项是两个底数乘积的 $2$ 倍时使用。" }],
  idea: "先看有没有公因式，再看项数：两项想平方差，三项想完全平方。",
  steps: [
    { title: "第 (1) 问：先提公因式，再用平方差公式", work: ["$3a^2-3b^2$", "$=3(a^2-b^2)$（提公因式 $3$）", "$=3(a+b)(a-b)$（平方差公式）"], why: "两项都有 $3$，先提出来；括号里 $a^2-b^2$ 还能继续分解。" },
    { title: "第 (2) 问：用完全平方公式", work: ["$x^2-xy+\\dfrac{1}{4}y^2$", "$=x^2-2\\cdot x\\cdot\\dfrac{1}{2}y+\\left(\\dfrac{1}{2}y\\right)^2$（写成公式的样子）", "$=\\left(x-\\dfrac{1}{2}y\\right)^2$（完全平方公式）"], why: "首尾两项是 $x$ 和 $\\dfrac{1}{2}y$ 的平方，中间的 $xy$ 正好是 $2\\cdot x\\cdot\\dfrac{1}{2}y$。" }],
  crux: 1, end: [2, "$=\\left(x-\\dfrac{1}{2}y\\right)^2$"],
  check: "乘开检查：$3(a+b)(a-b)=3a^2-3b^2$；$\\left(x-\\dfrac{1}{2}y\\right)^2=x^2-xy+\\dfrac{1}{4}y^2$，都和原式一样。",
  pitfalls: ["第 (1) 问写到 $3(a^2-b^2)$ 就停，分解不彻底，会扣分。", "第 (2) 问把 $\\dfrac{1}{4}y^2$ 的底数写成 $\\dfrac{1}{4}y$，乘开后得不到原式。"],
  summary: "因式分解的顺序：一提公因式，二套公式，三检查每个因式还能不能再分。" },

"17": { answer: "（1）$x=4$；（2）无解",
  keys: [
    { q: "3 / (x - 1) = 4 / x", m: "两个分母是 $x-1$ 和 $x$，两边同乘 $x(x-1)$ 就能去掉分母。", at: [[1, "方程两边同乘 $x(x-1)$"]] },
    { q: "1 / (x - 2) + 3 = (x - 1) / (x - 2)", m: "两个分母都是 $x-2$，去分母时没有分母的 $3$ 也要乘 $x-2$。", at: [[2, "方程两边同乘 $x-2$"]] },
    { goal: true, q: "解方程", m: "分式方程求出 $x$ 后必须检验，看分母是不是 $0$。" }],
  knowledge: [{ name: "分式方程的解法", content: "方程两边同乘最简公分母（能约掉每一个分母的最简单的式子），化成整式方程，解出 $x$ 后代入最简公分母检验：不等于 $0$，就是原方程的解；等于 $0$，就是增根，要舍去。" }],
  idea: "两个小题都按“去分母、解整式方程、检验”来做，最后的检验决定有没有解。",
  steps: [
    { title: "第 (1) 问", work: ["方程两边同乘 $x(x-1)$，得 $3x=4(x-1)$（去分母）", "去括号，得 $3x=4x-4$", "移项，得 $3x-4x=-4$", "合并同类项，得 $-x=-4$", "系数化为 $1$，得 $x=4$", "检验：当 $x=4$ 时，$x(x-1)=4\\times3=12\\ne0$", "$\\therefore$ 原方程的解是 $x=4$"], why: "先把分式方程变成会解的一元一次方程。" },
    { title: "第 (2) 问", work: ["方程两边同乘 $x-2$，得 $1+3(x-2)=x-1$（去分母）", "去括号，得 $1+3x-6=x-1$", "移项，得 $3x-x=-1-1+6$", "合并同类项，得 $2x=4$", "系数化为 $1$，得 $x=2$", "检验：当 $x=2$ 时，$x-2=0$", "$\\therefore x=2$ 是增根，原方程无解"], why: "$x=2$ 使原方程的分母等于 $0$，分式没有意义，所以不能当作解。" }],
  crux: 2, end: [2, "$\\therefore x=2$ 是增根，原方程无解"],
  check: "把 $x=4$ 代入第 (1) 问的方程：左边 $\\dfrac{3}{4-1}=1$，右边 $\\dfrac{4}{4}=1$，两边相等。",
  pitfalls: ["第 (2) 问去分母时，$3$ 没有乘 $x-2$，写成 $1+3=x-1$，会得到错误的 $x=5$。", "第 (2) 问不检验，把 $x=2$ 写成答案。"],
  summary: "解分式方程：去分母时每一项都要乘，解完必须检验最简公分母是不是 $0$。" },

"18": { answer: "化简得 $r+1$，值为 $2027$",
  keys: [
    { q: "先化简，再求值", m: "先把式子化到最简，再代入，不要一开始就把 $2026$ 代进去算。", at: [[3, "当 $r=2026$ 时"]] },
    { q: "(2r + 2) / (r² + 2r + 1)", m: "分子能提出 $2$，分母是完全平方式，分解后可以约分。", at: [[1, "$\\dfrac{2r+2}{r^2+2r+1}=\\dfrac{2(r+1)}{(r+1)^2}$"]] },
    { q: "(r - 1) / (r + 1)", m: "前一个分式约分后分母也是 $r+1$，同分母的分式可以直接相加。", at: [[2, "$=\\dfrac{2}{r+1}+\\dfrac{r-1}{r+1}+r$"]] },
    { q: "r = 2026", m: "化简后代入。", at: [[3, "$=r+1=2026+1=2027$"]] }],
  knowledge: [
    { name: "分式的约分", content: "先把分子、分母分解因式，再约去公因式。只能约相乘的因式，不能约相加的项。" },
    { name: "同分母分式相加", content: "$\\dfrac{a}{c}+\\dfrac{b}{c}=\\dfrac{a+b}{c}$，分母不变，分子相加。" }],
  idea: "先把第一个分式约分，分母变成 $r+1$，再和第二个分式相加，最后代入。",
  steps: [
    { title: "把第一个分式约分", work: ["$\\dfrac{2r+2}{r^2+2r+1}=\\dfrac{2(r+1)}{(r+1)^2}$（分子提公因式，分母用完全平方公式）", "$=\\dfrac{2}{r+1}$（分子、分母同除以 $r+1$）"], why: "分子、分母都是多项式，先分解因式才能看出能约什么。" },
    { title: "计算整个式子", work: ["原式 $=\\dfrac{2}{r+1}+\\dfrac{r-1}{r+1}+r$", "$=\\dfrac{2+r-1}{r+1}+r$（同分母分式相加）", "$=\\dfrac{r+1}{r+1}+r$（$2-1=1$）", "$=1+r$"], why: "两个分式的分母相同，先把它们加起来，$r$ 放到最后加。" },
    { title: "代入求值", work: ["当 $r=2026$ 时，分母 $r+1$ 不等于 $0$", "原式 $=r+1=2026+1=2027$"], why: "化简后只剩 $r+1$，代入很简单。" }],
  crux: 1, end: [3, "$=r+1=2026+1=2027$"],
  check: "换一个小的数检查化简：$r=1$ 时，原式 $=\\dfrac{4}{4}+\\dfrac{0}{2}+1=2$，而 $r+1=1+1=2$，一致。",
  pitfalls: ["不化简就代入 $2026$，计算量很大，也容易算错。", "把 $\\dfrac{r+1}{r+1}$ 约成 $0$，最后得 $2026$。相同的式子相除等于 $1$。"],
  summary: "分式化简求值：先分解因式，再约分、通分，最后代入。" },

"19": { answer: "$AE=CF$（证明见步骤）",
  keys: [
    { q: "▱ABCD", m: "对边平行且相等：$AB=CD$，$AB\\parallel CD$，能得到一组边和一组角。", at: [[1, "$\\because$ 四边形 $ABCD$ 是平行四边形"]] },
    { q: "BE ⊥ AC", m: "$\\angle AEB=90^\\circ$。", at: [[2, "$\\because BE\\perp AC$，$DF\\perp AC$"]] },
    { q: "DF ⊥ AC", m: "$\\angle CFD=90^\\circ$，和 $\\angle AEB$ 相等。", at: [[2, "$\\because BE\\perp AC$，$DF\\perp AC$"]] },
    { goal: true, q: "求证：AE = CF", m: "$AE$ 在 $\\triangle ABE$ 里，$CF$ 在 $\\triangle CDF$ 里，证明这两个三角形全等。" }],
  knowledge: [
    { name: "平行四边形的性质", content: "平行四边形的对边平行且相等。证明三角形全等时，常用它提供相等的边和相等的内错角。" },
    { name: "全等三角形的判定（AAS）", content: "两个角和其中一个角的对边分别相等的两个三角形全等。" }],
  idea: "要证 $AE=CF$，就证它们所在的 $\\triangle ABE$ 和 $\\triangle CDF$ 全等。",
  steps: [
    { title: "由平行四边形得到一组边和一组角", work: ["$\\because$ 四边形 $ABCD$ 是平行四边形", "$\\therefore AB=CD$，$AB\\parallel CD$（平行四边形的对边平行且相等）", "$\\therefore\\angle BAE=\\angle DCF$（两直线平行，内错角相等）"], why: "$AB$ 是 $\\triangle ABE$ 的斜边，$CD$ 是 $\\triangle CDF$ 的斜边。$AB$ 与 $CD$ 平行且相等，正好给出一组边和一组角。" },
    { title: "证全等，得 $AE=CF$", work: ["$\\because BE\\perp AC$，$DF\\perp AC$", "$\\therefore\\angle AEB=\\angle CFD=90^\\circ$（垂直的定义）", "在 $\\triangle ABE$ 和 $\\triangle CDF$ 中", "$\\angle AEB=\\angle CFD$，$\\angle BAE=\\angle DCF$，$AB=CD$", "$\\therefore\\triangle ABE\\cong\\triangle CDF$（AAS）", "$\\therefore AE=CF$（全等三角形的对应边相等）"], why: "已经有两组角和一组边，边 $AB$ 对着直角 $\\angle AEB$，所以用 AAS。" }],
  crux: 1, end: [2, "$\\therefore AE=CF$"],
  pitfalls: ["把 $AE=CF$ 当作已知条件去证全等。要证明的结论不能提前用。", "写成 $\\triangle ABE\\cong\\triangle CFD$，对应顶点的顺序错了。$A$ 对应 $C$，$B$ 对应 $D$，$E$ 对应 $F$。"],
  summary: "证明两条线段相等：找到它们各自所在的三角形，证明这两个三角形全等。" },

"20": { answer: "$S=\\dfrac{1}{2}(p+q)(R-r)$（证明见步骤）",
  keys: [
    { q: "圆环形的面积 S = πR² - πr²", m: "两项都有 $\\pi$，提出后是平方差，可以分解因式。", at: [[1, "$\\because S=\\pi R^2-\\pi r^2$"]] },
    { q: "R = p / (2π)，r = q / (2π)", m: "用来把 $R+r$ 换成含 $p$、$q$ 的式子。", at: [[2, "$\\because R=\\dfrac{p}{2\\pi}$，$r=\\dfrac{q}{2\\pi}$"]] },
    { q: "利用因式分解", m: "提示第一步要把 $\\pi R^2-\\pi r^2$ 写成乘积。", at: [[1, "$=\\pi(R+r)(R-r)$"]] },
    { goal: true, q: "S = (1/2)(p + q)(R - r)", m: "结论里保留了 $R-r$，所以只需要替换 $R+r$。" }],
  knowledge: [
    { name: "圆的周长和面积", content: "半径为 $R$ 的圆，周长是 $2\\pi R$，面积是 $\\pi R^2$。圆环的面积等于外圆面积减内圆面积。" },
    { name: "平方差公式", content: "$a^2-b^2=(a+b)(a-b)$，把两个平方的差写成乘积。" }],
  idea: "先把 $S$ 分解成 $\\pi(R+r)(R-r)$。结论里有 $R-r$，所以 $R-r$ 留着不动，只把 $R+r$ 换成含 $p$、$q$ 的式子。",
  steps: [
    { title: "把 $S$ 分解因式", work: ["$\\because S=\\pi R^2-\\pi r^2$", "$\\therefore S=\\pi(R^2-r^2)$（提公因式 $\\pi$）", "$=\\pi(R+r)(R-r)$（平方差公式）"], why: "题目要求用因式分解，而且结论里有 $R-r$，平方差公式正好能分出 $R-r$。" },
    { title: "用 $p$、$q$ 表示 $R+r$", work: ["$\\because R=\\dfrac{p}{2\\pi}$，$r=\\dfrac{q}{2\\pi}$", "$\\therefore R+r=\\dfrac{p}{2\\pi}+\\dfrac{q}{2\\pi}=\\dfrac{p+q}{2\\pi}$（同分母分式相加）"], why: "结论里有 $p+q$，它应该由 $R+r$ 变来。" },
    { title: "代入并约分", work: ["$S=\\pi\\cdot\\dfrac{p+q}{2\\pi}\\cdot(R-r)$（把 $R+r=\\dfrac{p+q}{2\\pi}$ 代入 $S=\\pi(R+r)(R-r)$）", "$\\therefore S=\\dfrac{1}{2}(p+q)(R-r)$（约去 $\\pi$）"], why: "分子、分母都有 $\\pi$，约去后就剩 $\\dfrac{1}{2}$。" }],
  crux: 1, end: [3, "$\\therefore S=\\dfrac{1}{2}(p+q)(R-r)$"],
  pitfalls: ["把 $R-r$ 也换成 $p$、$q$，结果变成 $\\dfrac{(p+q)(p-q)}{4\\pi}$，和要证的式子形式不同，还要再换回来。"],
  summary: "证明一个公式：先把一边分解因式，对照结论，结论里有的留下，没有的才替换。" },

"21": { answer: "（1）作图见图解，点 $D$ 在点 $A$ 右 $2$ 格、下 $2$ 格处；（2）$12$；连接 $AC$、$BD$ 交于点 $O$，过 $P$、$O$ 两点的直线 $l$ 即为所求；（3）$8$",
  keys: [
    { q: "将线段 AB 沿 BC 方向平移，使点 B 与点 C 重合", m: "看 $B$ 怎样走到 $C$，$A$ 就怎样走到 $D$。", at: [[1, "点 $B$ 向右 $2$ 格、向下 $2$ 格到点 $C$"]] },
    { q: "直线 l 平分四边形 ABCD 的面积", m: "四边形 $ABCD$ 是平行四边形，过对角线交点的直线把它分成面积相等的两部分。", at: [[3, "过 $P$、$O$ 两点作直线 $l$"]] },
    { q: "格点上找一个点 Q", m: "$Q$ 只能在网格线的交点上，要逐个数。", at: [[4, "红线经过的格点有 $6$ 个"], [4, "蓝线经过的格点有 $2$ 个"]] },
    { q: "△QBC 的面积为 4", m: "$BC$ 固定，面积固定，点 $Q$ 到直线 $BC$ 的距离就固定，$Q$ 在两条平行于 $BC$ 的直线上。", at: [[4, "$\\therefore\\triangle Q_5BC$ 的面积是 $\\dfrac{1}{2}\\times4\\times2=4$"]] }],
  knowledge: [
    { name: "平移的性质", content: "平移后对应线段平行（或在同一条直线上）且相等，每个点移动的方向和距离都相同。" },
    { name: "平行四边形是中心对称图形", content: "对称中心是两条对角线的交点。过对称中心的任意一条直线，都把平行四边形分成面积相等的两部分。" },
    { name: "同底等高的三角形", content: "两个三角形底边相同，另一个顶点都在同一条与底边平行的直线上，它们的面积就相等。" }],
  idea: "先按平移的格数找到 $D$。再说明 $ABCD$ 是平行四边形，用对角线交点 $O$ 作 $l$。第 (3) 问先找一个面积为 $4$ 的三角形，再作 $BC$ 的平行线数格点。",
  steps: [
    { title: "第 (1) 问：平移线段 $AB$", work: ["点 $B$ 向右 $2$ 格、向下 $2$ 格到点 $C$", "$\\therefore$ 点 $A$ 也向右 $2$ 格、向下 $2$ 格，得到点 $D$（平移时每个点移动的方向和距离都相同）", "连接 $CD$、$AD$，得到四边形 $ABCD$（第一幅图红色虚线）"], why: "$B$ 平移到 $C$ 的走法就是整条线段的走法，数格子最准确。" },
    { title: "第 (2) 问：求面积", work: ["$\\because AB\\parallel CD$，$AB=CD$（平移的性质）", "$\\therefore$ 四边形 $ABCD$ 是平行四边形（一组对边平行且相等的四边形是平行四边形）", "$AC$ 是竖直的线段，长 $6$ 格；点 $B$ 在 $AC$ 左边，到 $AC$ 的距离是 $2$ 格", "$S_{\\triangle ABC}=\\dfrac{1}{2}\\times6\\times2=6$", "$\\because$ 对角线 $AC$ 把平行四边形分成两个全等的三角形", "$\\therefore$ 四边形 $ABCD$ 的面积是 $2\\times6=12$"], why: "四条边都是斜的，直接找底和高不方便；$AC$ 正好在竖直的格线上，用它作底最好算。" },
    { title: "第 (2) 问：作直线 $l$", work: ["连接 $AC$、$BD$，交于点 $O$（第一幅图蓝色虚线）", "过 $P$、$O$ 两点作直线 $l$（第一幅图绿色虚线）", "直线 $l$ 即为所求（过平行四边形对角线交点的直线平分它的面积）"], why: "$l$ 要经过指定的点 $P$，还要平分面积，所以再让 $l$ 经过平行四边形的对称中心 $O$。" },
    { title: "第 (3) 问：找点 $Q$", work: ["从点 $B$ 向右数 $4$ 格得到格点 $Q_5$：$BQ_5=4$，点 $C$ 到直线 $BQ_5$ 的距离是 $2$", "$\\therefore\\triangle Q_5BC$ 的面积是 $\\dfrac{1}{2}\\times4\\times2=4$", "过 $Q_5$ 作 $BC$ 的平行线（第二幅图红色虚线），线上任意一点与 $B$、$C$ 围成的三角形面积都是 $4$（同底等高）", "红线经过的格点有 $6$ 个：$Q_1$、$Q_2$、$Q_3$、$Q_4$、$Q_5$、$Q_6$", "从点 $C$ 向左数 $4$ 格得到格点 $Q_7$：$CQ_7=4$，点 $B$ 到直线 $CQ_7$ 的距离是 $2$", "$\\therefore\\triangle Q_7BC$ 的面积是 $\\dfrac{1}{2}\\times4\\times2=4$", "过 $Q_7$ 作 $BC$ 的平行线（第二幅图蓝色虚线）", "蓝线经过的格点有 $2$ 个：$Q_7$、$Q_8$", "$\\therefore$ 点 $Q$ 共有 $6+2=8$ 个"], why: "$BC$ 是斜的，先借一条横的格线找到一个符合的点，再用平行线把其余的点一次找全。直线 $BC$ 两侧都要找。" }],
  crux: 4, end: [4, "$\\therefore$ 点 $Q$ 共有 $6+2=8$ 个"],
  check: "第 (2) 问换一种算法：四边形 $ABCD$ 外面正好能框一个宽 $4$、高 $6$ 的长方形，面积是 $4\\times6=24$；减去四个角上的直角三角形，面积分别是 $4$、$2$、$4$、$2$，得 $24-4-2-4-2=12$。",
  figures: [
    { svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 370 340\" role=\"img\"><polyline points=\"40.0,308.0 40.0,28.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"40.0,308.0 320.0,308.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"80.0,308.0 80.0,28.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"40.0,268.0 320.0,268.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"120.0,308.0 120.0,28.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"40.0,228.0 320.0,228.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"160.0,308.0 160.0,28.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"40.0,188.0 320.0,188.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"200.0,308.0 200.0,28.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"40.0,148.0 320.0,148.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"240.0,308.0 240.0,28.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"40.0,108.0 320.0,108.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"280.0,308.0 280.0,28.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"40.0,68.0 320.0,68.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"320.0,308.0 320.0,28.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"40.0,28.0 320.0,28.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polygon points=\"200.0,28.0 120.0,188.0 200.0,268.0 280.0,108.0\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"none\"/><polyline points=\"24.0,89.3 344.0,196.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polyline points=\"200.0,28.0 200.0,268.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polyline points=\"120.0,188.0 280.0,108.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polyline points=\"200.0,28.0 120.0,188.0 200.0,268.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polyline points=\"200.0,268.0 280.0,108.0 200.0,28.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><circle cx=\"200.0\" cy=\"28.0\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"120.0\" cy=\"188.0\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"200.0\" cy=\"268.0\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"320.0\" cy=\"188.0\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"200.0\" cy=\"148.0\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"280.0\" cy=\"108.0\" r=\"2.6\" fill=\"#e11d48\"/><text x=\"200.0\" y=\"19.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"108.0\" y=\"193.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"200.0\" y=\"288.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"324.0\" y=\"179.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><text x=\"294.0\" y=\"110.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text><text x=\"213.0\" y=\"138.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">O</text><text x=\"26.0\" y=\"81.3\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">l</text></svg>", caption: "第 (1)(2) 问：平移得到 $CD$，过 $P$ 和对角线交点 $O$ 作直线 $l$。", legend: [
      { color: "#e11d48", style: "dash", label: "平移后的线段 $CD$，以及连接的 $AD$" },
      { color: "#2563eb", style: "dash", label: "对角线 $AC$、$BD$，交点是 $O$" },
      { color: "#16a34a", style: "dash", label: "所求的直线 $l$" }] },
    { svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 370 350\" role=\"img\"><polyline points=\"40.0,308.0 40.0,28.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"40.0,308.0 320.0,308.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"80.0,308.0 80.0,28.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"40.0,268.0 320.0,268.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"120.0,308.0 120.0,28.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"40.0,228.0 320.0,228.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"160.0,308.0 160.0,28.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"40.0,188.0 320.0,188.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"200.0,308.0 200.0,28.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"40.0,148.0 320.0,148.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"240.0,308.0 240.0,28.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"40.0,108.0 320.0,108.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"280.0,308.0 280.0,28.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"40.0,68.0 320.0,68.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"320.0,308.0 320.0,28.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polyline points=\"40.0,28.0 320.0,28.0\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-linejoin=\"round\"/><polygon points=\"120.0,188.0 200.0,268.0 280.0,188.0\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polyline points=\"100.0,8.0 340.0,248.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polyline points=\"20.0,248.0 100.0,328.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polyline points=\"200.0,28.0 120.0,188.0 200.0,268.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polyline points=\"120.0,188.0 280.0,188.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polyline points=\"200.0,268.0 40.0,268.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><circle cx=\"200.0\" cy=\"28.0\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"120.0\" cy=\"188.0\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"200.0\" cy=\"268.0\" r=\"2.6\" fill=\"#1f2937\"/><circle cx=\"320.0\" cy=\"188.0\" r=\"2.6\" fill=\"#1f2937\"/><text x=\"200.0\" y=\"19.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"108.0\" y=\"193.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"200.0\" y=\"288.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"332.0\" y=\"193.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"120.0\" cy=\"28.0\" r=\"4\" fill=\"#e11d48\"/><text x=\"132.0\" y=\"21.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">1</tspan></text><circle cx=\"160.0\" cy=\"68.0\" r=\"4\" fill=\"#e11d48\"/><text x=\"148.0\" y=\"85.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">2</tspan></text><circle cx=\"200.0\" cy=\"108.0\" r=\"4\" fill=\"#e11d48\"/><text x=\"212.0\" y=\"101.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">3</tspan></text><circle cx=\"240.0\" cy=\"148.0\" r=\"4\" fill=\"#e11d48\"/><text x=\"252.0\" y=\"141.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">4</tspan></text><circle cx=\"280.0\" cy=\"188.0\" r=\"4\" fill=\"#e11d48\"/><text x=\"292.0\" y=\"181.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">5</tspan></text><circle cx=\"320.0\" cy=\"228.0\" r=\"4\" fill=\"#e11d48\"/><text x=\"332.0\" y=\"221.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">6</tspan></text><circle cx=\"40.0\" cy=\"268.0\" r=\"4\" fill=\"#2563eb\"/><text x=\"28.0\" y=\"285.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">Q<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">7</tspan></text><circle cx=\"80.0\" cy=\"308.0\" r=\"4\" fill=\"#2563eb\"/><text x=\"68.0\" y=\"328.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">Q<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">8</tspan></text></svg>", caption: "第 (3) 问：符合条件的 $8$ 个格点 $Q$，都在两条平行于 $BC$ 的直线上。", legend: [
      { color: "#e11d48", style: "dash", label: "过 $Q_5$ 且平行于 $BC$ 的直线，经过 $6$ 个格点；淡红色三角形是 $\\triangle Q_5BC$" },
      { color: "#2563eb", style: "dash", label: "过 $Q_7$ 且平行于 $BC$ 的直线，经过 $2$ 个格点" },
      { color: "#16a34a", style: "dash", label: "横着数出的 $BQ_5$ 和 $CQ_7$，都是 $4$ 格" }] }],
  pitfalls: ["第 (3) 问只在直线 $BC$ 的一侧找点，漏掉左下方的 $2$ 个，写成 $6$。", "第 (3) 问漏数网格边框上的格点，如 $Q_1$、$Q_6$、$Q_7$、$Q_8$。"],
  summary: "网格里找面积固定的三角形：先找到一个符合的点，再过它作底边的平行线，两侧都要数。" },

"22": { answer: "（1）$1$；（2）$1$",
  keys: [
    { q: "已知 ab = 1", m: "$1$ 可以换成 $ab$；两边平方，$1$ 也可以换成 $a^2b^2$；$2026$ 次方同样可以。", at: [[1, "$\\therefore a^2b^2=(ab)^2=1$"], [2, "$\\therefore a^{2026}b^{2026}=(ab)^{2026}=1$"]] },
    { q: "原式 = ab / (ab + a) + 1 / (1 + b)", m: "材料的办法是把第一个分式里的 $1$ 换掉，约分后两个分式的分母就一样了。", at: [[1, "把第一个分式里的两个 $1$ 都换成 $a^2b^2$"]] },
    { q: "1 / (1 - a²) + 1 / (1 - b²)", m: "字母的次数是 $2$，就用 $a^2b^2$ 代替 $1$。", at: [[1, "$\\dfrac{1}{1-a^2}=\\dfrac{a^2b^2}{a^2b^2-a^2}$"]] },
    { q: "1 / (1 - a²⁰²⁶) + 1 / (1 - b²⁰²⁶)", m: "字母的次数是 $2026$，就用 $a^{2026}b^{2026}$ 代替 $1$。", at: [[2, "$\\dfrac{1}{1-a^{2026}}=\\dfrac{a^{2026}b^{2026}}{a^{2026}b^{2026}-a^{2026}}$"]] }],
  knowledge: [
    { name: "积的乘方", content: "$(ab)^n=a^nb^n$。已知 $ab=1$ 时，$a^nb^n=1^n=1$。" },
    { name: "分式的符号", content: "$\\dfrac{1}{1-m}=-\\dfrac{1}{m-1}$。分母变成相反数时，分式前面要变号，用来把两个分母变成一样。" }],
  idea: "照材料的办法，把第一个分式里的 $1$ 换成 $a$、$b$ 的乘积形式，约分后让两个分式的分母相同，再相加。",
  steps: [
    { title: "第 (1) 问", work: ["$\\because ab=1$", "$\\therefore a^2b^2=(ab)^2=1$（积的乘方）", "把第一个分式里的两个 $1$ 都换成 $a^2b^2$：", "$\\dfrac{1}{1-a^2}=\\dfrac{a^2b^2}{a^2b^2-a^2}$", "$=\\dfrac{a^2b^2}{a^2(b^2-1)}$（分母提公因式 $a^2$）", "$=\\dfrac{b^2}{b^2-1}$（约去 $a^2$，由 $ab=1$ 知 $a\\ne0$）", "第二个分式变号：$\\dfrac{1}{1-b^2}=-\\dfrac{1}{b^2-1}$", "$\\therefore$ 原式 $=\\dfrac{b^2}{b^2-1}-\\dfrac{1}{b^2-1}=\\dfrac{b^2-1}{b^2-1}=1$（原式有意义，所以 $b^2-1\\ne0$，可以约分）"], why: "分母里是 $a^2$，要能提出 $a^2$ 再约掉，就要把 $1$ 换成含 $a^2$ 的 $a^2b^2$。" },
    { title: "第 (2) 问", work: ["$\\because ab=1$", "$\\therefore a^{2026}b^{2026}=(ab)^{2026}=1$（积的乘方）", "把第一个分式里的两个 $1$ 都换成 $a^{2026}b^{2026}$：", "$\\dfrac{1}{1-a^{2026}}=\\dfrac{a^{2026}b^{2026}}{a^{2026}b^{2026}-a^{2026}}$", "$=\\dfrac{a^{2026}b^{2026}}{a^{2026}(b^{2026}-1)}$（分母提公因式 $a^{2026}$）", "$=\\dfrac{b^{2026}}{b^{2026}-1}$（约去 $a^{2026}$，由 $ab=1$ 知 $a\\ne0$）", "第二个分式变号：$\\dfrac{1}{1-b^{2026}}=-\\dfrac{1}{b^{2026}-1}$", "$\\therefore$ 原式 $=\\dfrac{b^{2026}}{b^{2026}-1}-\\dfrac{1}{b^{2026}-1}=\\dfrac{b^{2026}-1}{b^{2026}-1}=1$（原式有意义，所以 $b^{2026}-1\\ne0$，可以约分）"], why: "和第 (1) 问的式子只差次数，把 $2$ 换成 $2026$，办法完全一样。" }],
  crux: 1, end: [2, "$=\\dfrac{b^{2026}}{b^{2026}-1}-\\dfrac{1}{b^{2026}-1}=\\dfrac{b^{2026}-1}{b^{2026}-1}=1$"],
  check: "取 $a=2$，$b=\\dfrac{1}{2}$ 检查第 (1) 问：$1-a^2=-3$，$1-b^2=\\dfrac{3}{4}$，两个分式是 $-\\dfrac{1}{3}$ 和 $\\dfrac{4}{3}$，相加得 $1$。",
  pitfalls: ["只换分子上的 $1$，没有换分母里的 $1$，分母就提不出 $a^2$，约不了分。", "第二个分式的分母由 $1-b^2$ 改成 $b^2-1$ 时忘了变号，会得到 $\\dfrac{b^2+1}{b^2-1}$。"],
  summary: "已知 $ab=1$ 求值：把 $1$ 换成 $a$、$b$ 同次数的乘积，约分后两个分式的分母就相同。" },

"23": { answer: "（1）甲型设备单价 $2000$ 元，乙型设备单价 $2400$ 元；（2）购买甲型设备 $15$ 台时采购费用最少，最少采购费用是 $42000$ 元",
  keys: [
    { q: "甲型设备的单价比乙型设备的单价低 400 元", m: "设甲型单价为 $x$ 元，乙型单价就是 $(x+400)$ 元。", at: [[1, "乙型设备的单价为 $(x+400)$ 元"]] },
    { q: "用 60000 元购买甲型设备的数量和用 72000 元购买乙型设备的数量相同", m: "这是列方程的相等关系：两个数量相等，数量 $=$ 总价 $\\div$ 单价。", at: [[1, "$\\dfrac{60000}{x}=\\dfrac{72000}{x+400}$"]] },
    { q: "共 20 台", m: "甲型买 $m$ 台，乙型就买 $(20-m)$ 台。", at: [[2, "乙型设备购买 $(20-m)$ 台"]] },
    { q: "不超过乙型设备购买数量的 3 倍", m: "“不超过”是小于或等于，用它列不等式求 $m$ 的范围。", at: [[2, "$m\\le3(20-m)$"]] },
    { goal: true, q: "采购费用最少", m: "先写出费用和 $m$ 的函数关系，再看 $m$ 取多少时费用最小。" }],
  knowledge: [
    { name: "分式方程应用题", content: "设未知数，用“数量 $=$ 总价 $\\div$ 单价”表示数量，按相等关系列方程。解完要检验分母不为 $0$，也要符合实际。" },
    { name: "一次函数的增减性", content: "$y=kx+b$ 中，$k<0$ 时 $y$ 随 $x$ 的增大而减小，要让 $y$ 最小，$x$ 就取最大的值。" }],
  idea: "第 (1) 问用“数量相同”列分式方程。第 (2) 问先用不等式求甲型台数的范围，再用一次函数找最少费用。",
  steps: [
    { title: "第 (1) 问：列分式方程求单价", work: ["设甲型设备的单价为 $x$ 元，则乙型设备的单价为 $(x+400)$ 元", "根据题意，得 $\\dfrac{60000}{x}=\\dfrac{72000}{x+400}$（两种设备的数量相同）", "方程两边同乘 $x(x+400)$，得 $60000(x+400)=72000x$", "两边同除以 $12000$，得 $5(x+400)=6x$", "去括号，得 $5x+2000=6x$", "移项，得 $5x-6x=-2000$", "合并同类项，得 $-x=-2000$", "系数化为 $1$，得 $x=2000$", "检验：当 $x=2000$ 时，$x(x+400)\\ne0$，所以 $x=2000$ 是原方程的解，也符合题意", "乙型设备的单价：$2000+400=2400$（元）", "答：甲型设备的单价是 $2000$ 元，乙型设备的单价是 $2400$ 元"], why: "“数量相同”就是等号的位置，等号两边都写成总价除以单价。" },
    { title: "第 (2) 问：求甲型台数的范围", work: ["设甲型设备购买 $m$ 台，则乙型设备购买 $(20-m)$ 台", "根据题意，得 $m\\le3(20-m)$（甲型台数不超过乙型台数的 $3$ 倍）", "去括号，得 $m\\le60-3m$", "移项，得 $m+3m\\le60$", "合并同类项，得 $4m\\le60$", "系数化为 $1$，得 $m\\le15$", "$\\therefore m$ 是不大于 $15$ 的非负整数（台数是整数）"], why: "费用最少要在允许的台数里找，所以先求范围。" },
    { title: "第 (2) 问：求最少费用", work: ["用 $W$ 表示采购费用（单位：元）", "$W=2000m+2400(20-m)$（两种设备的费用相加）", "$=2000m+48000-2400m$", "$=-400m+48000$", "$\\because-400<0$", "$\\therefore W$ 随 $m$ 的增大而减小（一次函数的增减性）", "$\\because m\\le15$", "$\\therefore$ 当 $m=15$ 时，$W$ 最小", "$W=-400\\times15+48000=42000$", "答：购买甲型设备 $15$ 台时采购费用最少，最少采购费用是 $42000$ 元"], why: "甲型便宜，甲型买得越多费用越少，所以 $m$ 取能取到的最大数 $15$。" }],
  crux: 3, end: [3, "$W=-400\\times15+48000=42000$"],
  check: "第 (1) 问：$60000\\div2000=30$，$72000\\div2400=30$，数量相同。第 (2) 问：甲型 $15$ 台、乙型 $5$ 台，$15$ 正好是 $5$ 的 $3$ 倍；费用 $15\\times2000+5\\times2400=42000$。",
  pitfalls: ["把“不超过”写成“小于”，$m$ 取不到 $15$，会得到 $14$ 台。", "解分式方程后不写检验，会扣步骤分。"],
  summary: "最少费用问题：设台数、列不等式求范围、写一次函数、看 $k$ 的正负，再取范围的端点。" },

"24": { answer: "（1）$EO=OF$（证明见步骤）；（2）$t=\\dfrac{4}{3}$ 或 $t=4$",
  keys: [
    { q: "▱ABCD", m: "$AD\\parallel BC$，所以射线 $AD$ 与射线 $BC$ 平行，$AE$ 总与 $CF$ 平行。", at: [[1, "$\\therefore AD\\parallel BC$"], [2, "$\\therefore AE\\parallel CF$"]] },
    { q: "EF 经过 BD 的中点 O", m: "$OB=OD$，再配上平行得到的角，可以证全等。", at: [[1, "$\\because O$ 是 $BD$ 的中点"]] },
    { q: "沿射线 AD 以 1 cm/s 的速度运动", m: "$t$ 秒后 $AE=t$。", at: [[2, "$AE=t$"]] },
    { q: "沿射线 BC 以 2 cm/s 的速度运动", m: "$t$ 秒后 $BF=2t$。$F$ 在射线上，会越过点 $C$，所以要分两种情况。", at: [[2, "$BF=2t$"], [3, "点 $F$ 在线段 $BC$ 上"], [4, "点 $F$ 在 $BC$ 的延长线上"]] },
    { q: "BC = 4 cm", m: "$CF$ 等于 $BC$ 与 $BF$ 的差，$F$ 在 $C$ 左边和右边时，减的顺序不同。", at: [[3, "$CF=BC-BF=4-2t$"], [4, "$CF=BF-BC=2t-4$"]] },
    { goal: true, q: "以 A，C，F，E 为顶点的四边形是平行四边形", m: "已有 $AE\\parallel CF$，只要再让 $AE=CF$。" }],
  knowledge: [
    { name: "全等三角形的判定（ASA）", content: "两个角和它们的夹边分别相等的两个三角形全等。" },
    { name: "平行四边形的判定", content: "一组对边平行且相等的四边形是平行四边形。已有一组对边平行时，只需让这组对边相等。" }],
  idea: "第 (1) 问证明 $EO$、$OF$ 所在的两个三角形全等。第 (2) 问由 $AE\\parallel CF$，只需 $AE=CF$，按点 $F$ 在点 $C$ 的左边还是右边分两种情况列方程。",
  steps: [
    { title: "第 (1) 问：证 $EO=OF$", work: ["$\\because$ 四边形 $ABCD$ 是平行四边形", "$\\therefore AD\\parallel BC$（平行四边形的对边平行）", "$\\therefore\\angle EDO=\\angle FBO$（两直线平行，内错角相等）", "$\\because O$ 是 $BD$ 的中点", "$\\therefore OD=OB$（中点的定义）", "$\\because\\angle DOE=\\angle BOF$（对顶角相等）", "$\\therefore\\triangle ODE\\cong\\triangle OBF$（ASA）", "$\\therefore EO=OF$（全等三角形的对应边相等）"], why: "$EO$ 在 $\\triangle ODE$ 里，$OF$ 在 $\\triangle OBF$ 里，中点给了一组边，平行给了一组角。" },
    { title: "第 (2) 问：找到需要满足的等式", work: ["$t$ 秒后，$AE=t$，$BF=2t$（路程 $=$ 速度 $\\times$ 时间，单位：cm）", "$\\because AD\\parallel BC$，$E$ 在射线 $AD$ 上，$F$ 在射线 $BC$ 上", "$\\therefore AE\\parallel CF$", "$\\therefore$ 当 $AE=CF$ 时，以 $A$，$C$，$F$，$E$ 为顶点的四边形是平行四边形（一组对边平行且相等的四边形是平行四边形）", "点 $F$ 到达点 $C$ 的时间：$4\\div2=2$（秒）", "$t=2$ 时点 $F$ 与点 $C$ 重合，组不成四边形，所以分 $t<2$ 和 $t>2$ 两种情况"], why: "$AE$ 和 $CF$ 已经平行，只差“相等”。$CF$ 的写法与 $F$ 在 $C$ 的哪一边有关，所以先求 $F$ 何时到 $C$。" },
    { title: "情况一：点 $F$ 在点 $C$ 左边（$0<t<2$）", work: ["点 $F$ 在线段 $BC$ 上（第一幅图）", "$CF=BC-BF=4-2t$", "由 $AE=CF$，得 $t=4-2t$", "移项，得 $t+2t=4$", "合并同类项，得 $3t=4$", "系数化为 $1$，得 $t=\\dfrac{4}{3}$", "$\\dfrac{4}{3}$ 在 $0$ 与 $2$ 之间，符合"], why: "$F$ 还没到 $C$ 时，$CF$ 是 $BC$ 去掉 $BF$ 剩下的部分。" },
    { title: "情况二：点 $F$ 在点 $C$ 右边（$t>2$）", work: ["点 $F$ 在 $BC$ 的延长线上（第二幅图）", "$CF=BF-BC=2t-4$", "由 $AE=CF$，得 $t=2t-4$", "移项，得 $t-2t=-4$", "合并同类项，得 $-t=-4$", "系数化为 $1$，得 $t=4$", "$4>2$，符合", "$\\therefore$ 当 $t=\\dfrac{4}{3}$ 或 $t=4$ 时，以 $A$，$C$，$F$，$E$ 为顶点的四边形是平行四边形"], why: "$F$ 沿射线一直走，会越过 $C$，这时 $BF$ 比 $BC$ 长。" }],
  crux: 2, end: [4, "$\\therefore$ 当 $t=\\dfrac{4}{3}$ 或 $t=4$ 时"],
  check: "$t=\\dfrac{4}{3}$ 时，$BF=\\dfrac{8}{3}$，$CF=4-\\dfrac{8}{3}=\\dfrac{4}{3}$，等于 $AE$；$t=4$ 时，$BF=8$，$CF=8-4=4$，等于 $AE$。",
  figures: [
    { svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 450 145\" role=\"img\"><polygon points=\"80.7,27.8 148.7,112.0 210.0,112.0 142.1,27.8\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><polyline points=\"80.7,27.8 421.6,27.8\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polyline points=\"26.0,112.0 421.6,112.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polyline points=\"80.7,27.8 26.0,112.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polyline points=\"264.7,27.8 210.0,112.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polyline points=\"142.1,27.8 210.0,112.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polyline points=\"80.7,27.8 148.7,112.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polyline points=\"80.7,27.8 142.1,27.8\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><polyline points=\"148.7,112.0 210.0,112.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><text x=\"74.7\" y=\"20.8\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"16.0\" y=\"122.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"214.0\" y=\"131.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"148.7\" y=\"131.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F</text><text x=\"268.7\" y=\"20.8\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"144.1\" y=\"20.8\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><text x=\"111.4\" y=\"20.8\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">t</text><text x=\"181.3\" y=\"129.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">4−2t</text></svg>", caption: "情况一：$t=\\dfrac{4}{3}$，点 $F$ 在点 $C$ 左边，四边形 $AFCE$ 是平行四边形。", legend: [
      { color: "#e11d48", style: "solid", label: "平行且相等的 $AE=t$ 和 $CF=4-2t$" },
      { color: "#e11d48", style: "dash", label: "连接的 $AF$ 和 $CE$" }] },
    { svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 450 145\" role=\"img\"><polygon points=\"80.7,27.8 210.0,112.0 394.0,112.0 264.7,27.8\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polyline points=\"80.7,27.8 421.6,27.8\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polyline points=\"26.0,112.0 421.6,112.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polyline points=\"80.7,27.8 26.0,112.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polyline points=\"264.7,27.8 210.0,112.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polyline points=\"264.7,27.8 394.0,112.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polyline points=\"80.7,27.8 210.0,112.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polyline points=\"80.7,27.8 264.7,27.8\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><polyline points=\"394.0,112.0 210.0,112.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><text x=\"74.7\" y=\"20.8\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"16.0\" y=\"122.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"214.0\" y=\"131.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"394.0\" y=\"131.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">F</text><text x=\"270.7\" y=\"20.8\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">D(E)</text><text x=\"172.7\" y=\"20.8\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">t</text><text x=\"302.0\" y=\"129.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">2t−4</text><text x=\"118.0\" y=\"129.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">4</text></svg>", caption: "情况二：$t=4$，点 $F$ 在点 $C$ 右边，点 $E$ 恰好在点 $D$ 处，四边形 $ACFE$ 是平行四边形。", legend: [
      { color: "#2563eb", style: "solid", label: "平行且相等的 $AE=t$ 和 $CF=2t-4$" },
      { color: "#2563eb", style: "dash", label: "连接的 $AC$ 和 $EF$" }] }],
  pitfalls: ["只考虑 $F$ 在线段 $BC$ 上，漏掉 $t=4$。题目说的是“沿射线 $BC$”，$F$ 会越过点 $C$。", "第 (1) 问直接说 $O$ 是平行四边形的中心，所以 $EO=OF$，没有写全等的证明，会扣分。"],
  summary: "动点与平行四边形：先用 $t$ 表示一组平行的对边，再让它们相等；点在射线上走时，按越过端点前后分类。" },

"25": { answer: "（1）① 平行四边形；② $AB=DM$；（2）$BP=4\\sqrt{5}$；（3）$BE=\\sqrt{2}DC$",
  keys: [
    { q: "AD ∥ BM，AB ∥ DM", m: "两组对边分别平行，可以判定平行四边形，对边就相等。", at: [[1, "$\\because AD\\parallel BM$，$AB\\parallel DM$"]] },
    { q: "延长 CD 至点 P，使 PD = CD", m: "$D$ 是 $PC$ 的中点；第 (1) 问又有 $DM=DC$，所以 $DP$、$DM$、$DC$ 三条线段相等。", at: [[3, "$\\therefore DM=DC=DP=5$"]] },
    { q: "AB = 5，AD = 4，BC = 10", m: "$BM=AD=4$，$MC=6$，$PC=10$，能算出 $PM$。", at: [[2, "$\\therefore BM=AD=4$，$DM=AB=5$"], [2, "$MC=BC-BM=10-4=6$"]] },
    { q: "Rt△ABC", src: "第 (3) 问和图 3", m: "从图 3 看，$\\angle BAC$ 是直角，所以 $BE$ 和 $DC$ 分别是 $\\mathrm{Rt}\\triangle ABE$ 和 $\\mathrm{Rt}\\triangle ADC$ 的斜边，可以用勾股定理。", at: [[4, "在 $\\mathrm{Rt}\\triangle ABE$ 中，$\\angle A=90^\\circ$"], [4, "在 $\\mathrm{Rt}\\triangle ADC$ 中，$\\angle A=90^\\circ$"]] },
    { q: "AD = EC，BD = AC", m: "四条线段只有两种长度，设成 $m$ 和 $n$ 就能表示所有的边。", at: [[4, "设 $AD=EC=m$，$BD=AC=n$"]] },
    { goal: true, q: "线段 BE 和线段 DC 的数量关系", m: "分别求出 $BE^2$ 和 $DC^2$，再比较。" }],
  knowledge: [
    { name: "平行四边形的判定和性质", content: "两组对边分别平行的四边形是平行四边形；平行四边形的对边相等。" },
    { name: "等边对等角", content: "同一个三角形中，相等的边所对的角相等。" },
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。" }],
  idea: "第 (1) 问用平行四边形把 $AB$ 移到 $DM$。第 (2) 问沿用这条辅助线 $DM$，证明 $\\angle PMC=90^\\circ$，再用两次勾股定理。第 (3) 问设两个字母，用勾股定理表示 $BE^2$ 和 $DC^2$。",
  steps: [
    { title: "第 (1) 问：填空", work: ["$\\because AD\\parallel BM$，$AB\\parallel DM$", "$\\therefore$ 四边形 $ABMD$ 是平行四边形（两组对边分别平行的四边形是平行四边形），① 填“平行四边形”", "$\\therefore AB=DM$（平行四边形的对边相等），② 填“$AB=DM$”"], why: "空②后面由 $AB=DC$ 推出 $DC=DM$，中间缺的正是 $AB=DM$。" },
    { title: "第 (2) 问：作 $DM\\parallel AB$，求 $BM$、$MC$", work: ["过点 $D$ 作 $DM\\parallel AB$，交 $BC$ 于点 $M$（第一幅图红色虚线），连接 $PM$（第一幅图蓝色虚线）", "由第 (1) 问知，四边形 $ABMD$ 是平行四边形", "$\\therefore BM=AD=4$，$DM=AB=5$（平行四边形的对边相等）", "$MC=BC-BM=10-4=6$"], why: "题目说“在 (1) 的条件下”，提醒我们继续用第 (1) 问的辅助线 $DM$。" },
    { title: "第 (2) 问：证 $\\angle PMC=90^\\circ$，求 $BP$", work: ["$\\because DC=AB=5$，$PD=CD$", "$\\therefore DM=DC=DP=5$，$PC=5+5=10$", "$\\therefore\\angle DMC=\\angle C$，$\\angle DMP=\\angle DPM$（等边对等角）", "在 $\\triangle PMC$ 中，$\\angle DPM+\\angle DMP+\\angle DMC+\\angle C=180^\\circ$（三角形内角和是 $180^\\circ$）", "$\\therefore2(\\angle DMP+\\angle DMC)=180^\\circ$（把 $\\angle DPM$ 换成 $\\angle DMP$，把 $\\angle C$ 换成 $\\angle DMC$）", "$\\therefore\\angle PMC=\\angle DMP+\\angle DMC=90^\\circ$", "$PM=\\sqrt{PC^2-MC^2}=\\sqrt{10^2-6^2}=8$（在 $\\mathrm{Rt}\\triangle PMC$ 中用勾股定理）", "$\\because\\angle PMB=180^\\circ-\\angle PMC=90^\\circ$（点 $B$、$M$、$C$ 在一条直线上）", "$\\therefore BP=\\sqrt{BM^2+PM^2}=\\sqrt{4^2+8^2}=\\sqrt{80}=4\\sqrt{5}$（在 $\\mathrm{Rt}\\triangle PMB$ 中用勾股定理）"], why: "$DM$、$DC$、$DP$ 都等于 $5$，得到两个等腰三角形，两组相等的底角合起来正好是 $90^\\circ$。" },
    { title: "第 (3) 问：用勾股定理比较 $BE$ 和 $DC$", work: ["设 $AD=EC=m$，$BD=AC=n$（第二幅图）", "$AB=AD+BD=m+n$", "$AE=AC-EC=n-m$", "在 $\\mathrm{Rt}\\triangle ABE$ 中，$\\angle A=90^\\circ$", "$BE^2=AB^2+AE^2=(m+n)^2+(n-m)^2=2m^2+2n^2$（勾股定理）", "在 $\\mathrm{Rt}\\triangle ADC$ 中，$\\angle A=90^\\circ$", "$DC^2=AD^2+AC^2=m^2+n^2$（勾股定理）", "$\\therefore BE^2=2DC^2$", "$\\therefore BE=\\sqrt{2}DC$（线段的长是正数）"], why: "$BE$ 和 $DC$ 是两个直角三角形的斜边，这两个三角形的直角边都能用 $m$、$n$ 表示。" }],
  crux: 3, end: [4, "$\\therefore BE=\\sqrt{2}DC$"],
  check: "第 (3) 问取 $AD=EC=1$，$BD=AC=2$：$AB=3$，$AE=1$，$BE^2=3^2+1^2=10$，$DC^2=1^2+2^2=5$，$10$ 正好是 $5$ 的 $2$ 倍。",
  figures: [
    { svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 280\" role=\"img\"><polygon points=\"152.0,28.0 152.0,252.0 320.0,252.0\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><polyline points=\"124.0,140.0 40.0,252.0 320.0,252.0 152.0,28.0 40.0,252.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polyline points=\"124.0,140.0 236.0,140.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polyline points=\"236.0,140.0 152.0,252.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polyline points=\"152.0,28.0 152.0,252.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><path d=\"M152.0 244.0 L144.0 244.0 L144.0 252.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><path d=\"M188.8 85.4 L196.8 79.4\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><path d=\"M191.2 88.6 L199.2 82.6\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><path d=\"M272.8 197.4 L280.8 191.4\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><path d=\"M275.2 200.6 L283.2 194.6\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><path d=\"M191.2 191.4 L199.2 197.4\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><path d=\"M188.8 194.6 L196.8 200.6\" stroke=\"#e11d48\" stroke-width=\"1.4\"/><text x=\"133.0\" y=\"133.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"248.0\" y=\"138.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"152.0\" y=\"20.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><text x=\"28.0\" y=\"260.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"332.0\" y=\"260.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"152.0\" y=\"271.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><text x=\"96.0\" y=\"269.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">4</text><text x=\"236.0\" y=\"269.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">6</text><text x=\"290.0\" y=\"198.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">5</text><text x=\"206.0\" y=\"86.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">5</text><text x=\"144.0\" y=\"166.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#2563eb\">8</text></svg>", caption: "第 (2) 问：$DM=DC=DP=5$，所以 $\\angle PMC=90^\\circ$，$PM=8$。", legend: [
      { color: "#e11d48", style: "dash", label: "过 $D$ 作的 $DM$，平行于 $AB$" },
      { color: "#2563eb", style: "dash", label: "连接的 $PM$，垂直于 $BC$" },
      { color: "#2563eb", style: "fill", label: "$\\mathrm{Rt}\\triangle PMC$" }] },
    { svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 225\" role=\"img\"><polygon points=\"269.5,19.5 28.0,192.0 343.4,123.0\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"269.5,19.5 200.5,68.8 392.7,192.0\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"269.5,19.5 28.0,192.0 392.7,192.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polyline points=\"28.0,192.0 343.4,123.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-linejoin=\"round\"/><polyline points=\"200.5,68.8 392.7,192.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M263.0 24.1 L267.7 30.6 L274.2 26.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"271.5\" y=\"11.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"16.0\" y=\"198.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"404.7\" y=\"198.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"193.5\" y=\"60.8\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"356.4\" y=\"123.0\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"229.0\" y=\"37.1\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">m</text><text x=\"108.3\" y=\"123.4\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">n</text><text x=\"381.1\" y=\"159.5\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">m</text><text x=\"326.5\" y=\"71.2\" text-anchor=\"middle\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">n−m</text></svg>", caption: "第 (3) 问：$AD=EC=m$，$BD=AC=n$，$AE=n-m$。", legend: [
      { color: "#e11d48", style: "solid", label: "$BE$，$\\mathrm{Rt}\\triangle ABE$ 的斜边" },
      { color: "#2563eb", style: "solid", label: "$DC$，$\\mathrm{Rt}\\triangle ADC$ 的斜边" }] }],
  pitfalls: ["第 (2) 问直接把 $PM\\perp BC$ 当成已知，没有证明 $\\angle PMC=90^\\circ$，会扣分。", "第 (3) 问由 $BE^2=2DC^2$ 写成 $BE=2DC$，漏了开平方，应是 $BE=\\sqrt{2}DC$。"],
  summary: "一题多问时，后面的问常常沿用前面的辅助线；求两条线段的数量关系，可以设字母后用勾股定理比较平方。",
  stemIssue: "第 (3) 问只写了 $\\mathrm{Rt}\\triangle ABC$，没有写明哪个角是直角，图 3 中也没有画直角符号。按图 3 的形状，直角是 $\\angle BAC$，这里按 $\\angle BAC=90^\\circ$ 解答。" }
} };
