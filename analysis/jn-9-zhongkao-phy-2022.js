/* 2022 济南中考物理 · 逐题精讲 */
(function () {
const INK = "#1f2937", RED = "#e11d48", BLUE = "#2563eb", GRAY = "#64748b", AMB = "#d97706";
const W = `stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"`, G = `stroke="${GRAY}" stroke-width="1.2" fill="none"`;
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const tx = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 16}" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const it = (x, y, t, c, s, a) => tx(x, y, t, c, s, a).replace("<text ", '<text font-style="italic" ');
const sub = (a, b) => `${a}<tspan font-size="11" dy="4" font-style="normal">${b}</tspan>`;
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r || 3.8}" fill="${c || INK}"/>`;
const ring = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`;
const head = (x, y, deg, c, k) => `<path transform="translate(${x},${y}) rotate(${deg}) scale(${k || 1})" d="M0,0 L-11,-5 L-11,5 z" fill="${c}"/>`;
const arrow = (x1, y1, x2, y2, c, w) => { const a = Math.atan2(y2 - y1, x2 - x1), f = (n) => +n.toFixed(1); return `<line x1="${x1}" y1="${y1}" x2="${f(x2 - 7 * Math.cos(a))}" y2="${f(y2 - 7 * Math.sin(a))}" stroke="${c}" stroke-width="${w || 2.4}"/>${head(x2, y2, f(a * 180 / Math.PI), c)}`; };

/* 6 题 B 动作的重心与支撑 */
const figSit = svg(320, 240, `<g stroke="#cbd5e1" stroke-width="17" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M96,72 L94,130 L172,134 L184,194 L208,195"/></g><circle cx="98" cy="42" r="17" fill="#cbd5e1"/><line x1="40" y1="206" x2="290" y2="206" stroke="${INK}" stroke-width="3"/>${dot(116, 104, 4.5, RED)}${arrow(116, 104, 116, 178, RED)}<line x1="116" y1="180" x2="116" y2="205" stroke="${RED}" stroke-width="1.6" stroke-dasharray="4 4"/>${it(124, 176, "G", RED)}${tx(130, 100, "重心", RED, 14)}${arrow(210, 205, 210, 131, BLUE)}${it(219, 146, 'F<tspan font-size="11" dy="4" font-style="normal">支</tspan>', BLUE)}<path d="M116,212 V228 M210,212 V228 M116,222 H210" ${G}/>${tx(222, 227, "不在同一直线上", GRAY, 13)}`);

/* 8 题 瓶起子杠杆 */
const figOpen = svg(430, 200, `<rect x="60" y="86" width="310" height="8" fill="#e2e8f0" stroke="${INK}" stroke-width="1.6"/><path d="M60,82 V46 M60,54 H370" ${G}/>${it(208, 44, sub("l", "1"), GRAY, 17)}${dot(60, 90, 5)}${it(36, 96, "O", INK, 17)}${arrow(370, 86, 370, 24, RED)}${it(380, 38, sub("F", "1"), RED, 17)}${arrow(132, 94, 132, 146, BLUE)}${it(142, 146, sub("F", "2"), BLUE, 17)}<path d="M60,100 V178 M132,152 V178 M60,170 H132" ${G}/>${it(89, 190, sub("l", "2"), GRAY, 17)}`);

/* 15 题 α 粒子散射 */
const figAlpha = svg(460, 250, `<circle cx="250" cy="122" r="102" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5 5"/>${[52, 78, 184].map((y) => arrow(40, y, 430, y, BLUE, 2)).join("")}<path d="M40,106 H176 C222,106 244,86 268,16" fill="none" stroke="${AMB}" stroke-width="2.2"/>${head(269, 12, -72, AMB)}<path d="M40,123 H214 C232,123 232,136 214,138 L62,148" fill="none" stroke="${RED}" stroke-width="2.2"/>${head(56, 148.500, 176, RED)}<circle cx="262" cy="123" r="11" fill="${INK}"/><path d="M257,123 H267 M262,118 V128" stroke="#fff" stroke-width="2"/>${tx(280, 128, "原子核", INK, 14)}`);

/* 20 题 两个挡位的等效电路 */
const R = (x, y) => `<rect x="${x}" y="${y}" width="56" height="20" fill="#fef9c3" stroke="${INK}" stroke-width="1.8"/>`;
const figKnob = svg(500, 220, `<g ${W}><path d="M97,160 H34 V74 H97 M153,74 H216 V160 H153"/><path d="M357,160 H286 V44 H357 M413,44 H474 V160 H413 M286,104 H357 M413,104 H474"/></g>${R(97, 64)}${R(357, 34)}${R(357, 94)}${ring(97, 160)}${ring(153, 160)}${ring(357, 160)}${ring(413, 160)}${dot(286, 104)}${dot(474, 104)}${it(125, 54, sub("R", "1"), INK, 16, "middle")}${it(385, 26, sub("R", "2"), INK, 16, "middle")}${it(385, 86, sub("R", "1"), INK, 16, "middle")}${tx(125, 165, "220V", INK, 15, "middle")}${tx(385, 165, "220V", INK, 15, "middle")}${tx(125, 204, "“加热”：只有 R₁", RED, 15, "middle")}${tx(385, 204, "“速热”：R₁、R₂ 并联", INK, 15, "middle")}`);

/* 22(2) 题 m-V 图像，横轴按每格 2cm³ 标出 */
const gx = (v) => 56 + v * 14, gy = (m) => 212 - m * 0.9;
const ln = (a, c) => `<path d="M${gx(0)},${gy(0)} L${gx(20)},${gy(a[2])}" stroke="${c}" stroke-width="2.2" fill="none"/>${a.map((m, i) => dot(gx(10 + 5 * i), gy(m), 3.6, c)).join("")}`;
const figMV = svg(460, 256, `<g stroke="#dbe2ea" stroke-width="1">${[2, 4, 6, 8, 10, 12, 14, 16, 18, 20].map((v) => `<line x1="${gx(v)}" y1="${gy(200)}" x2="${gx(v)}" y2="212"/>`).join("")}${[20, 40, 60, 80, 100, 120, 140, 160, 180, 200].map((m) => `<line x1="56" y1="${gy(m)}" x2="${gx(20)}" y2="${gy(m)}"/>`).join("")}</g><path d="M56,212 V20 M56,212 H366" ${W}/>${head(56, 14, -90, INK)}${head(372, 212, 0, INK)}<line x1="${gx(10)}" y1="${gy(200)}" x2="${gx(10)}" y2="212" stroke="${GRAY}" stroke-width="1.6" stroke-dasharray="5 4"/>${ln([80, 116, 156], RED)}${ln([28, 40, 55], BLUE)}${ln([8, 10, 14], AMB)}${[40, 80, 120, 160, 200].map((m) => tx(49, gy(m) + 5, m, INK, 13, "end")).join("")}${[2, 4, 6, 8, 10, 12, 14, 16, 18, 20].map((v) => tx(gx(v), 229, v, INK, 12, "middle")).join("")}${tx(46, 226, "0", INK, 12, "middle")}${tx(66, 20, "<tspan font-style=\"italic\">m</tspan>/g", INK, 15)}${tx(378, 232, "<tspan font-style=\"italic\">V</tspan>/cm³", INK, 15)}${tx(344, gy(156) + 4, "铁（小明组）", RED, 14)}${tx(344, gy(55) + 4, "铝（小强组）", BLUE, 14)}${tx(344, gy(14) + 2, "木（小丽组）", AMB, 14)}${tx(gx(10) - 7, gy(80) - 7, "80g", RED, 14, "end")}${tx(gx(10) - 7, gy(28) - 9, "28g", BLUE, 14, "end")}`);

/* 23(1) 题 光路 */
const figGlass = svg(440, 240, `<line x1="220" y1="24" x2="220" y2="206" stroke="#94a3b8" stroke-width="5"/>${tx(220, 228, "玻璃板", GRAY, 14, "middle")}<path d="M118,62 L220,114 L114,167.900 M118,62.500 L220,119.700 L114,179.100" fill="none" stroke="${RED}" stroke-width="1.8"/>${head(168, 87.500, 27, RED, 0.8)}${head(184, 99.500, 29.300, RED, 0.8)}${head(152, 148.600, 153, RED, 0.8)}${head(166, 150, 150.700, RED, 0.8)}<path d="M322,62 L222,113 M322,62.500 L222,118.600" fill="none" stroke="${BLUE}" stroke-width="1.6" stroke-dasharray="6 5"/><path d="M110,66 a7,7 0 1 1 0.100,0 M110,64 L97,96 H123 z" fill="#fecdd3" stroke="${RED}" stroke-width="1.6"/><path d="M330,66 a7,7 0 1 1 0.100,0 M330,64 L317,96 H343 z" fill="none" stroke="${BLUE}" stroke-width="1.6" stroke-dasharray="4 3"/>${tx(86, 84, "跳棋", INK, 14, "end")}${tx(352, 84, "虚像", BLUE, 14)}<path d="M112,176 C100,162 84,164 74,178 C86,192 102,190 112,176 z" fill="#fff" stroke="${INK}" stroke-width="1.6"/>${dot(101, 177, 5)}${tx(66, 183, "眼睛", INK, 14, "end")}`);

/* 24(1) 题 实物连线，元件位置与原图一致 */
const B = `stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"`;
const term = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="${INK}"/>`;
const meter = (x, y, L, k) => `<rect x="${x + 30}" y="${y}" width="196" height="146" fill="#f3f4f6" ${B}/><rect x="${x + 46}" y="${y + 14}" width="164" height="118" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M${x + 66},${y + 62} Q${x + 128},${y + 8} ${x + 190},${y + 62} M${x + 128},${y + 112} L${x + 72},${y + 66}" fill="none" stroke="${INK}" stroke-width="2.4"/>${tx(x + 152, y + 116, L, INK, 42, "middle")}<rect x="${x}" y="${y + 146}" width="226" height="76" fill="#dbeafe" ${B}/>${[44, 113, 182].map((d, i) => `${tx(x + d, y + 180, k[i], INK, 32, "middle")}${term(x + d, y + 203)}`).join("")}`;
const figWire = svg(1370, 740, `${meter(22, 168, "A", ["−", "0.6", "3"])}${meter(459, 20, "V", ["−", "3", "15"])}
<rect x="616" y="552" width="204" height="48" fill="#dbeafe" ${B}/><rect x="672" y="498" width="94" height="38" rx="8" fill="#d6a45c" ${B}/><path d="M672,517 H655 V562 M766,517 H783 V562" fill="none" ${B}/>
<path d="M930,133 H1305" stroke="${INK}" stroke-width="7"/><rect x="960" y="112" width="24" height="176" fill="#d1d5db" ${B}/><rect x="1252" y="112" width="24" height="176" fill="#d1d5db" ${B}/><rect x="984" y="172" width="268" height="62" fill="#f3f4f6" ${B}/><rect x="1029" y="172" width="178" height="62" fill="#9ca3af" ${B}/><path d="${Array.from({ length: 16 }, (_, i) => `M${1040 + i * 10.5},173 V233`).join(" ")}" stroke="#374151" stroke-width="2"/><rect x="1086" y="96" width="64" height="26" rx="6" fill="#93c5fd" ${B}/><path d="M1118,122 V172" ${B}/>${it(1118, 78, "P", INK, 44, "middle")}${it(1072, 290, "A", INK, 44, "middle")}${it(1190, 290, "B", INK, 44, "middle")}
<rect x="1120" y="556" width="134" height="150" fill="#dbeafe" ${B}/>${tx(1150, 622, "−", INK, 44, "middle")}${tx(1222, 622, "+", INK, 44, "middle")}${tx(1187, 678, "电源", INK, 32, "middle")}
<rect x="150" y="672" width="192" height="42" fill="#dbeafe" ${B}/><path d="M210,672 V656 M280,672 V640" ${B}/><path d="M210,656 L292,602" stroke="${GRAY}" stroke-width="12" stroke-linecap="round"/>
<g fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"><path d="M135,371 C150,530 420,520 655,562"/><path d="M503,223 C590,330 520,520 655,562"/><path d="M572,223 C620,380 850,400 783,562"/><path d="M783,562 C930,580 980,470 1029,234"/><path d="M307,684 C600,690 830,710 930,630 C1010,560 1090,545 1150,552"/></g>
<g fill="none" stroke="${RED}" stroke-width="6.500" stroke-linecap="round"><path d="M1222,552 C1300,480 1345,300 1305,133"/><path d="M66,371 C30,500 70,650 185,684"/></g>
${term(655, 562)}${term(783, 562)}${term(930, 133)}${term(1305, 133)}${term(1029, 234)}${term(1207, 234)}${term(1150, 552)}${term(1222, 552)}${term(185, 684)}${term(307, 684)}${tx(1232, 412, "①", RED, 44)}${tx(80, 540, "②", RED, 44)}`);

/* 24(3) 题 电路图 */
const figSch = svg(450, 256, `<g ${W}><path d="M94,72 H44 V220 H112 M152,220 H236 M248,220 H410 V34 H346 V56 M126,72 H176 M232,72 H300 M160,72 V132 H188 M220,132 H250 V72"/><circle cx="110" cy="72" r="16"/><circle cx="204" cy="132" r="16"/><rect x="176" y="62" width="56" height="20"/><rect x="300" y="62" width="70" height="20"/><path d="M112,220 L149,202"/></g>${head(346, 62, 90, INK)}${dot(160, 72)}${dot(250, 72)}${dot(112, 220, 3)}${dot(152, 220, 3)}<line x1="248" y1="204" x2="248" y2="236" stroke="${INK}" stroke-width="1.8"/><line x1="236" y1="211" x2="236" y2="229" stroke="${INK}" stroke-width="4.5"/>${tx(110, 78, "A", INK, 17, "middle")}${tx(204, 138, "V", INK, 17, "middle")}${it(204, 52, "R", INK, 16, "middle")}${tx(132, 244, "S", INK, 16, "middle")}${it(328, 46, "P", INK, 16, "middle")}${it(300, 102, "A", INK, 15, "middle")}${it(370, 102, "B", INK, 15, "middle")}`);

(window.QC_ANA = window.QC_ANA || {})["jn-9-zhongkao-phy-2022"] = { q: {
"1": { answer: "A", knowledge: [{ name: "电流的单位", content: "电流的单位是安培，简称安，符号 A。常用的还有毫安（mA）、微安（μA）。" }],
  options: [{ key: "A", correct: true, reason: "安培（A）是电流的单位。" }, { key: "B", correct: false, reason: "伏特（V）是电压的单位。" }, { key: "C", correct: false, reason: "焦耳（J）是功、能量和热量的单位。" }, { key: "D", correct: false, reason: "瓦特（W）是功率的单位。" }] },
"2": { answer: "D", knowledge: [{ name: "不可再生能源", content: "用掉以后短期内不能从自然界得到补充的能源。煤、石油、天然气、核能都是。" }],
  idea: "逐个问：用掉以后，大自然能不能很快补上？",
  options: [{ key: "A", correct: false, reason: "风在自然界不断产生，用了还会再有，风能是可再生能源。" }, { key: "B", correct: false, reason: "水蒸发后又变成雨落下来，江河里不断有水流，水能是可再生能源。" }, { key: "C", correct: false, reason: "太阳每天都在照射，太阳能是可再生能源。" }, { key: "D", correct: true, reason: "核能要消耗铀等矿物。这些矿物储量有限，用一点少一点，短期内补不上，所以核能是不可再生能源。" }],
  pitfalls: ["核能是新能源，但不是可再生能源。“新”和“可再生”是两回事。"] },
"3": { answer: "B", knowledge: [{ name: "音调", content: "声音的高低叫音调，由发声体振动的频率（每秒振动的次数）决定。频率越高，音调越高。" }],
  idea: "题目已经说明“上”“下”指声音的高低。声音的高低就是音调。",
  options: [{ key: "A", correct: false, reason: "响度是声音的强弱，与磬振动的幅度有关，敲得越用力越响。题目里的“上”“下”说的是声音的高低，不是声音的强弱。" }, { key: "B", correct: true, reason: "磨“旁”（侧面）让磬变薄，磨“端”（两头）让磬变短。磬的厚薄、长短变了，振动的频率跟着变，音调也就变了。" }, { key: "C", correct: false, reason: "音色是声音的特色，由发声体的材料和结构决定。题目里的“上”“下”说的是声音的高低，不是声音的特色。" }, { key: "D", correct: false, reason: "声音传播的速度由传声的物质（如空气）和温度决定，与磬怎样打磨无关。" }],
  pitfalls: ["这里的“高低”是音调高低，不是平时说的“声音大小”。声音大小是响度。"] },
"4": { answer: "C", knowledge: [{ name: "电路各部分的作用", content: "电源提供电能，用电器消耗电能，开关控制通断，导线输送电能。" }],
  options: [{ key: "A", correct: false, reason: "电源正好相反，是把其他形式的能转化为电能，例如干电池把化学能转化为电能。" }, { key: "B", correct: false, reason: "开关只控制电路的接通和断开，不转化电能。" }, { key: "C", correct: true, reason: "用电器消耗电能，转化为其他形式的能。例如电灯得到光能和内能，电动机得到机械能。" }, { key: "D", correct: false, reason: "电能表用来测量用电器消耗了多少电能，不是用来转化电能的。" }] },
"5": { answer: "D", knowledge: [{ name: "安全用电", content: "不接触低压带电体（如家里 220V 的电线），不靠近高压带电体（如高压线）；绝缘部分破损要及时更换；金属外壳的用电器要接地。" }],
  idea: "题目问“符合”安全用电原则的，只有一幅图是正确做法。",
  options: [{ key: "A", correct: false, reason: "电源线外面的绝缘皮破损后，里面带电的铜线可能露出来，人碰到会触电，还容易短路。应马上更换。" }, { key: "B", correct: false, reason: "树枝、风筝线、人的手都可能碰到电线，电流会通过人体流入大地，使人触电。应请电力部门的人来取。" }, { key: "C", correct: false, reason: "湿手上的水能导电，插拔时容易触电，应擦干手再操作。" }, { key: "D", correct: true, reason: "电冰箱的金属外壳接地后，即使漏电，电流也会经地线流入大地，人碰到外壳不会触电。" }] },
"6": { answer: "B", knowledge: [{ name: "二力平衡的条件", content: "两个力作用在同一物体上，大小相等、方向相反，并且**在同一条直线上**。" }],
  idea: "人静止在水平地面上，只受重力和支持力。重力过重心（重力的作用点）竖直向下，支持力从脚（或手）与地面的接触处竖直向上。只有重心在接触处的正上方，这两个力才在同一条直线上，人才能平衡。",
  figures: [{ svg: figSit, caption: "图 B：重心在脚的后方，人会向后倒", legend: [{ color: RED, style: "solid", label: "重力 $G$，过重心竖直向下" }, { color: BLUE, style: "solid", label: "支持力，作用在脚上，竖直向上" }] }],
  options: [{ key: "A", correct: false, reason: "单手撑地，两腿向两边张开，重心可以落在手的正上方，能保持。" }, { key: "B", correct: true, reason: "没有凳子却坐着，头、躯干、大腿都在脚的后方。重力与支持力不在同一直线上，不能平衡，人会向后倒。" }, { key: "C", correct: false, reason: "上身略靠前，一条腿向后抬起，一前一后，重心可以落在支撑脚的正上方，能保持。" }, { key: "D", correct: false, reason: "腿向前踢，上身略向后，一前一后，重心可以落在支撑脚的正上方，能保持。" }],
  pitfalls: ["不要凭动作难不难来选。手倒立很难，但只要重心在手的正上方就能保持。"],
  summary: "判断能不能站稳：从重心竖直向下画线，线落在支撑处就能保持，落在外面就会倒。" },
"7": { answer: "A", knowledge: [{ name: "液体压强", content: "$p=\\rho gh$。$p$ 是液体压强，$\\rho$ 是液体的密度，$g$ 取 10N/kg，$h$ 是深度（从液面往下的竖直距离）。液体压强只与液体的密度和深度有关，与容器粗细、液体多少无关。" }],
  idea: "三个容器两两比较，每次只有一个量不同：甲和乙都装水，只有深度不同；乙和丙一样深，只有液体不同。",
  steps: [{ title: "比较甲和乙", work: ["都是水，$\\rho$ 相同；甲更深，$h_甲>h_乙$，所以 $p_甲>p_乙$。"] }, { title: "比较乙和丙", work: ["深度相同；$\\rho_水=1.0\\times10^3\\,\\text{kg/m}^3$，大于酒精的 $0.8\\times10^3\\,\\text{kg/m}^3$，所以 $p_乙>p_丙$。"] }, { title: "排出顺序", work: ["$p_甲>p_乙>p_丙$，甲最大。"] }],
  options: [{ key: "A", correct: true, reason: "甲的深度最大，装的又是密度较大的水，所以甲容器底部受到的液体压强最大。" }, { key: "B", correct: false, reason: "乙和甲装的都是水，乙的深度比甲小，所以乙的压强比甲小。" }, { key: "C", correct: false, reason: "丙与乙一样深，但酒精的密度比水小，所以丙的压强比乙小，是三个里最小的。" }, { key: "D", correct: false, reason: "密度和深度不全相同，压强不会都相等。" }],
  pitfalls: ["不要看到乙最粗、水最多就选乙。液体压强与液体的多少无关。"] },
"8": { answer: "A", knowledge: [{ name: "杠杆的五要素", content: "支点 $O$（杠杆绕着转的点）、动力 $F_1$（让杠杆转动的力）、阻力 $F_2$（阻碍杠杆转动的力）、动力臂 $l_1$（支点到动力作用线的距离）、阻力臂 $l_2$（支点到阻力作用线的距离）。动力和阻力都是**外界对杠杆**的力。" }],
  idea: "先找支点，再看两个力各朝哪边。瓶起子最前端顶在瓶盖上面不动，是支点；手向上抬手柄，动力向上；起子的齿向上勾瓶盖的边，瓶盖反过来向下拉起子，阻力向下。",
  figures: [{ svg: figOpen, caption: "$l_1$ 比 $l_2$ 长，瓶起子是省力杠杆", legend: [{ color: RED, style: "solid", label: "动力 $F_1$：手向上抬" }, { color: BLUE, style: "solid", label: "阻力 $F_2$：瓶盖边沿对起子向下的力" }] }],
  options: [{ key: "A", correct: true, reason: "支点在一端，$F_2$ 在中间且向下，$F_1$ 在另一端且向上，与实际相符。" }, { key: "B", correct: false, reason: "$F_2$ 是瓶盖对起子的力，应向下，图中画成了向上。图中两个力都使杠杆向同一方向转，也不可能平衡。" }, { key: "C", correct: false, reason: "支点画在了中间，实际在最前端。$F_2$ 画成了向上，实际应向下。" }, { key: "D", correct: false, reason: "$F_2$ 向下是对的，但支点画在了中间，实际在最前端。图中两个力也都使杠杆向同一方向转，不可能平衡。" }],
  pitfalls: ["不要把 $F_2$ 当成“起子对瓶盖的力”，那样会画成向上。杠杆是起子，要画瓶盖对起子的力，方向向下。"] },
"9": { answer: "D", knowledge: [{ name: "比热容", content: "质量相同的物质吸收（或放出）同样多的热量，比热容大的，温度变化小。水的比热容比砂石大。" }],
  idea: "风是空气流动形成的。哪里温度高，哪里的空气就受热上升，旁边较冷的空气流过来补充。所以先比较陆地和海水谁的温度变化快。",
  steps: [{ title: "白天", work: ["同样的阳光照射，砂石比热容小，升温快，陆地比海面热。", "陆地上的空气受热上升，海面的冷空气流向陆地，风从海面吹向陆地。"] }, { title: "夜晚", work: ["同样放热，砂石降温快，海面比陆地热。", "海面上的空气受热上升，陆地的冷空气流向海面，风从陆地吹向海面。"] }],
  options: [{ key: "A", correct: false, reason: "海水的密度实际上小于砂石，但密度不决定升温快慢，不是风向改变的原因。" }, { key: "B", correct: false, reason: "海水的密度实际上比砂石小，选项说“大于”，本身就错。" }, { key: "C", correct: false, reason: "说反了，海水的比热容比砂石大。" }, { key: "D", correct: true, reason: "海水的比热容比砂石大，白天升温慢，夜晚降温慢，所以海面和陆地的温度不同，空气才会流动，形成风。" }],
  pitfalls: ["A 的说法是事实，但不是原因。题目问的是“形成这一现象的主要原因”。"] },
"10": { answer: "C", knowledge: [{ name: "提出可探究的科学问题", content: "好的问题要有依据，并且说清研究哪些量之间的关系，这样才能设计实验。" }],
  idea: "看限速标志给了什么信息：小轿车限速 100km/h，大客车和货车限速 80km/h。大客车和货车的质量大，限定的速度反而小，由此可以猜想：动能可能与质量、速度都有关系。",
  options: [{ key: "A", correct: false, reason: "限速标志没有提到动能与车的形状有关，这个问题没有依据，探究价值不大。" }, { key: "B", correct: false, reason: "只提到速度，漏掉了标志中“车型不同，质量不同”这一信息。" }, { key: "C", correct: true, reason: "质量和速度这两个因素都来自限速标志，问题说得具体。每次只改变质量或只改变速度（这叫控制变量法），就能做实验。" }, { key: "D", correct: false, reason: "“哪些因素”范围太大，没有指明研究什么，不容易直接动手探究。" }],
  pitfalls: ["不要觉得 D“最全面”就选 D。问题越笼统，越难设计实验。"] },
"11": { answer: "BC", knowledge: [{ name: "常见量的估测", content: "估重力时先估质量：$1\\,\\text{N}$ 大约是 $100\\,\\text{g}$ 物体的重力。" }],
  options: [{ key: "A", correct: false, reason: "0.5N 只相当于 50g 物体的重力。一本书通常有几百克，对课桌的压力有几牛，选项说得太小了。" }, { key: "B", correct: true, reason: "人感到舒适的室温约为 23～26℃，24℃ 合适。" }, { key: "C", correct: true, reason: "对人体的安全电压就是不高于 36V，选项和这个规定一致。" }, { key: "D", correct: false, reason: "空调的功率一般在 1000W 以上，教室里的更大。选项说的 200W 太小了，大约只是一台电视机的功率。" }],
  summary: "估测压力、功率时，先换成熟悉的东西来比：两个鸡蛋约重 1N，空调的功率在 1000W 以上。" },
"12": { answer: "BCD", knowledge: [{ name: "能量的转化", content: "先看消耗了什么能，再看得到了什么能，写成“消耗的能 → 得到的能”。" }],
  options: [{ key: "A", correct: false, reason: "钻木是手对木头做功，消耗机械能，木头变热，得到内能。应是机械能转化为内能，选项说反了。" }, { key: "B", correct: true, reason: "流水推动水轮机转动，带动发电机，消耗水能，得到电能。" }, { key: "C", correct: true, reason: "电动列车消耗电能，车跑起来，得到机械能。" }, { key: "D", correct: true, reason: "热水器吸收阳光，水温升高，太阳能转化为水的内能。" }],
  pitfalls: ["能量转化有先后，A 的两种能都没写错，错在顺序。"] },
"13": { answer: "ABC", knowledge: [{ name: "克服摩擦做功", content: "物体克服摩擦或空气阻力做功，机械能减少，内能增加，温度升高。" }, { name: "声音与电磁波", content: "声音（包括超声波）不能在真空中传播，电磁波可以。" }],
  options: [{ key: "A", correct: true, reason: "重力来自地球的吸引，大气层外同样存在。没有重力，返回舱也就不会落回地球。" }, { key: "B", correct: true, reason: "返回舱与空气剧烈摩擦，克服阻力做功，一部分机械能转化为内能，所以有上千摄氏度的高温。" }, { key: "C", correct: true, reason: "烧蚀材料遇高温由固态直接变成气态，这是升华，升华吸热，带走大量的热。" }, { key: "D", correct: false, reason: "大气层外几乎没有空气，超声波是声音，没有空气就传不出去。地面靠**电磁波**监测返回舱的位置。" }],
  pitfalls: ["不要认为“太空中没有重力”。飞船里的人飘着，也仍然受重力。"] },
"14": { answer: "ACD", knowledge: [{ name: "凝华", content: "物质由气态直接变成固态，放热。雪、霜、雾凇都是这样形成的。" }, { name: "光的折射", content: "光从水中斜射入空气时，传播方向会偏折，这叫折射。所以人看到的水底是位置变高的虚像，水显得浅。" }],
  options: [{ key: "A", correct: true, reason: "不同动物、不同人发声的音色不同，所以一听就知道是狗叫。" }, { key: "B", correct: false, reason: "雪是固态的小冰晶，由水蒸气直接变来，是**凝华**。液化得到的是小水滴。" }, { key: "C", correct: true, reason: "潭底反射的光从水中射向空气，在水面发生折射，看上去潭底变高，水变浅。" }, { key: "D", correct: true, reason: "鱼游走时碰到荷茎，对荷花施力，使荷花由静止变为运动。" }],
  pitfalls: ["看折射题要注意光的方向。看水里的东西，光是从水中到空气，再进入眼睛。"] },
"15": { answer: "ABD", knowledge: [{ name: "同种电荷相互排斥", content: "α 粒子带正电，原子核也带正电，靠近时互相排斥。" }, { name: "原子的核式结构", content: "原子中心有带正电的原子核，体积很小，却集中了原子的绝大部分质量；电子在核外运动。" }],
  idea: "α 粒子的运动方向改变，说明 α 粒子受到了力。再想两件事：这个力是谁给的？为什么不可能是电子给的？",
  figures: [{ svg: figAlpha, caption: "示意图，没有按真实比例画。真实的原子核比原子小得多", legend: [{ color: BLUE, style: "solid", label: "绝大多数：离核远，方向不变" }, { color: AMB, style: "solid", label: "极少数：离核近，受排斥而偏转" }, { color: RED, style: "solid", label: "个别：正对着核，被弹回" }] }],
  options: [{ key: "A", correct: true, reason: "α 粒子与原子核都带正电，互相排斥，α 粒子才会偏转或返回。" }, { key: "B", correct: true, reason: "α 粒子的运动方向改变，就是运动状态改变。力可以改变物体的运动状态，由此推出 α 粒子受到了力。" }, { key: "C", correct: false, reason: "绝大多数 α 粒子能穿过，说明**原子内部**很空旷，不是分子之间有空隙。" }, { key: "D", correct: true, reason: "电子的质量比 α 粒子小得多，碰上了也挡不住 α 粒子。所以使 α 粒子大角度偏转的只能是质量很大的原子核。" }],
  pitfalls: ["不要看到“穿过金箔”就想到分子之间的空隙。这个实验研究的是原子的内部结构。"],
  stemIssue: "图下方的“α 离子散射实验装置”有错字，应为“α **粒子**”，不影响作答。" },
"16": { answer: "热效应；半导体材料", knowledge: [{ name: "电流的热效应", content: "电流通过导体时，电能转化为内能，导体发热。" }, { name: "半导体", content: "导电性能介于导体和绝缘体之间，可制成二极管、三极管、芯片。LED 就是发光二极管。" }],
  idea: "第一空：灯丝先被电流加热到很高的温度，才发出白光，靠的是发热。第二空：LED 的中文名是发光二极管，二极管用半导体制成。",
  scoring: ["每空 2 分。"],
  pitfalls: ["白炽灯“发光”容易让人忘记它靠的是热。题干“以内能的形式散失”就是提示。"],
  stemIssue: "图乙画的是带 U 形灯管的节能荧光灯，不是 LED 灯。按题干文字“LED 灯”作答即可。" },
"17": { answer: "大气压力；分子引力", knowledge: [{ name: "分子间的引力", content: "两块铅柱的底面磨平压紧后，分子靠得很近，引力使它们不容易分开。" }],
  idea: "在空气中，使铅柱不分开的原因可能有两个：大气压力、分子引力。抽走空气，就去掉了大气压力，再看铅柱会不会被重物拉开。",
  steps: [{ title: "抽气后被拉开", work: ["去掉大气压力就分开了，说明原来起作用的是大气压力。"] }, { title: "抽气后仍拉不开", work: ["没有大气压力也不分开，说明起作用的是分子之间的引力。"] }],
  scoring: ["每空 2 分。"], pitfalls: ["两个空不要填反。先想“抽走了什么”，再想“剩下什么”。"],
  summary: "要判断一个因素有没有作用，就把它去掉再做一次，看结果是否改变。" },
"18": { answer: "弹性势能；重力势能", knowledge: [{ name: "动能与势能的转化", content: "弹性形变的物体有弹性势能；被举高的物体有重力势能。它们都能与动能互相转化。" }],
  idea: "分别看每一段里什么在减少、什么在增加。",
  steps: [{ title: "A→B：弹簧恢复原状", work: ["弹簧形变变小，弹性势能减少；笔的速度变大，动能增加。"] }, { title: "B→C：笔向上运动到最高点", work: ["速度变小，动能减少；高度变大，重力势能增加。"] }],
  scoring: ["每空 2 分。"], pitfalls: ["只写“势能”不够准确。第一空是弹性势能，第二空是重力势能。"] },
"19": { answer: "$1.11\\times10^4\\,\\text{Pa}$", knowledge: [{ name: "压强", content: "$p=\\dfrac{F}{S}$，$p$ 是压强，单位 Pa；$F$ 是压力，单位 N；$S$ 是受力面积，单位 m²。" }],
  steps: [{ title: "求压力", work: ["$F=G=888\\,\\text{N}$"], why: "火星车静止在水平火面（火星表面）上，对火面的压力大小等于自身的重力。" }, { title: "代入公式", work: ["$p=\\dfrac{F}{S}=\\dfrac{888\\,\\text{N}}{0.08\\,\\text{m}^2}=1.11\\times10^4\\,\\text{Pa}$"] }],
  scoring: ["参考分法：写出压力等于重力 1 分，公式和代入 1 分，结果和单位 1 分。"],
  pitfalls: ["888N 已经是火星车在火星上的重力，不要再乘 $g$。", "0.08m² 是所有轮子的总接触面积，不要再乘或除以轮子的个数。"] },
"20(1)": { answer: "约 4.55A", knowledge: [{ name: "欧姆定律", content: "$I=\\dfrac{U}{R}$。$I$ 是电流，$U$ 是电压，$R$ 是电阻，三个量要对应同一段电路。" }],
  idea: "先看清“加热”挡接通了哪个电阻。S 转到“加热”时，只碰到 $R_1$ 的触点，$R_2$ 没有接入。",
  figures: [{ svg: figKnob, caption: "左图是本题的“加热”挡。右图是再转到“速热”的情形，S 的两个触点分别接通 $R_1$ 和 $R_2$，$R_1$ 和 $R_2$ 并联" }],
  steps: [{ title: "确定电路", work: ["“加热”挡只有 $R_1$ 工作，电路图上标的 220V 电源电压全部加在 $R_1$ 两端。"] }, { title: "代入公式", work: ["$I=\\dfrac{U}{R_1}=\\dfrac{220\\,\\text{V}}{48.4\\,\\Omega}\\approx4.55\\,\\text{A}$"] }],
  scoring: ["参考分法：公式和代入 1 分，结果和单位 1 分。"] },
"20(2)": { answer: "1000W", knowledge: [{ name: "电功率", content: "$P=UI$，$P$ 是电功率，$U$ 是电压，$I$ 是电流。电热丝把电能全部变成热，可以把 $I=\\dfrac{U}{R}$ 代进去，得到 $P=\\dfrac{U^2}{R}$，$R$ 是电阻。" }],
  steps: [{ title: "代入公式", work: ["$P=\\dfrac{U^2}{R_1}=\\dfrac{(220\\,\\text{V})^2}{48.4\\,\\Omega}=1000\\,\\text{W}$"], why: "$U$ 和 $R_1$ 都是题目给的准确数。用上一问四舍五入的 4.55A 去算，会得到 1001W。" }],
  check: "用 $P=UI$ 验算，电流取准确值 $I=\\dfrac{220\\,\\text{V}}{48.4\\,\\Omega}=\\dfrac{50}{11}\\,\\text{A}$：$P=UI=220\\,\\text{V}\\times\\dfrac{50}{11}\\,\\text{A}=1000\\,\\text{W}$，两种算法一致。",
  scoring: ["参考分法：公式 1 分，代入 1 分，结果和单位 1 分。"], pitfalls: ["代入时 $U$ 要平方，写成 $(220\\,\\text{V})^2$，不要漏掉平方。"] },
"20(3)": { answer: "$1\\times10^5\\,\\text{J}$", knowledge: [{ name: "电能的计算", content: "$W=Pt$。$W$ 是消耗的电能，$P$ 是电功率，$t$ 是工作时间。$P$ 用瓦、$t$ 用秒，算出的 $W$ 是焦。" }],
  steps: [{ title: "代入公式", work: ["$W=Pt=1000\\,\\text{W}\\times100\\,\\text{s}=1\\times10^5\\,\\text{J}$"], why: "功率 1000W 是第②问求出的，时间 100s 是题目给的，直接用 $W=Pt$ 最简单。" }],
  scoring: ["参考分法：公式和代入 1 分，结果和单位 1 分。"], pitfalls: ["题目问多少焦，不用换算成千瓦时。"] },
"21(1)": { answer: "1050m", knowledge: [{ name: "速度公式", content: "$v=\\dfrac{s}{t}$，变形得 $s=vt$。$v$ 是速度，$s$ 是路程，$t$ 是时间。" }],
  steps: [{ title: "统一单位", work: ["$t=5\\,\\text{min}=300\\,\\text{s}$"], why: "速度的单位是 m/s，时间要用秒。" }, { title: "代入公式", work: ["$s=vt=3.5\\,\\text{m/s}\\times300\\,\\text{s}=1050\\,\\text{m}$"] }],
  scoring: ["参考分法：公式和代入 1 分，结果和单位 1 分。"], pitfalls: ["不能直接用 $3.5\\times5$。5min 要先换算成 300s，再乘速度。"] },
"21(2)": { answer: "$3\\times10^4\\,\\text{N}$", knowledge: [{ name: "漂浮条件", content: "物体漂浮时，浮力等于重力：$F_浮=G$。" }],
  idea: "题目没有给排开水的体积，不能用 $F_浮=\\rho_液 gV_排$（液体密度 × $g$ × 排开液体的体积）。船漂在水面上，直接用浮力等于重力。",
  steps: [{ title: "统一单位", work: ["$1\\,\\text{t}=1000\\,\\text{kg}$，所以 $m=3\\,\\text{t}=3\\times10^3\\,\\text{kg}$"] }, { title: "求浮力", work: ["$F_浮=G=mg=3\\times10^3\\,\\text{kg}\\times10\\,\\text{N/kg}=3\\times10^4\\,\\text{N}$"], why: "船漂浮在水面，竖直方向上浮力与重力平衡。" }],
  scoring: ["参考分法：写出 $F_浮=G$ 并代入 1 分，结果和单位 1 分。"], summary: "看到“船”“漂浮”，先写 $F_浮=G$。" },
"21(3)": { answer: "$6.3\\times10^6\\,\\text{J}$", knowledge: [{ name: "功", content: "$W=Fs$，$W$ 是力 $F$ 做的功，$s$ 是物体在力 $F$ 的方向上移动的距离。" }],
  steps: [{ title: "找出力和距离", work: ["$F=6\\times10^3\\,\\text{N}$，$s=1050\\,\\text{m}$"], why: "牵引力是题目给的，1050m 是第（1）问求出的路程。牵引力向前，船也向前走，所以 1050m 就是在力的方向上移动的距离。" }, { title: "代入公式", work: ["$W=Fs=6\\times10^3\\,\\text{N}\\times1050\\,\\text{m}=6.3\\times10^6\\,\\text{J}$"] }],
  scoring: ["参考分法：公式 1 分，代入 1 分，结果和单位 1 分。"], pitfalls: ["不要把游船的重力 $3\\times10^4\\,\\text{N}$ 代进去。重力竖直向下，船水平前进，重力不做功。"] },
"21(4)": { answer: "$2.1\\times10^4\\,\\text{W}$", knowledge: [{ name: "功率", content: "$P=\\dfrac{W}{t}$，$P$ 是功率，$W$ 是功，$t$ 是做功用的时间。匀速运动时也可以用 $P=Fv$（力 × 速度）。" }],
  steps: [{ title: "代入公式", work: ["$P=\\dfrac{W}{t}=\\dfrac{6.3\\times10^6\\,\\text{J}}{300\\,\\text{s}}=2.1\\times10^4\\,\\text{W}$"], why: "功 $6.3\\times10^6\\,\\text{J}$ 是第（3）问求出的，时间 300s 就是题目给的 5min。功率等于功除以时间。" }],
  check: "$P=Fv=6\\times10^3\\,\\text{N}\\times3.5\\,\\text{m/s}=2.1\\times10^4\\,\\text{W}$，结果相同。",
  scoring: ["参考分法：公式和代入 1 分，结果和单位 1 分。"], pitfalls: ["时间用 300s，不能用 5min。"] },
"22(1)": { answer: "向右移动游码", knowledge: [{ name: "天平的使用", content: "加最小的砝码嫌重、取下又嫌轻时，就取下它，改用游码。游码向右移，相当于在右盘加更小的砝码。" }],
  idea: "图甲指针偏左，铁块重，砝码还差一点。图乙加了最小的砝码后偏右，砝码又多了。差的那一点比最小的砝码还小，只能用游码补上。",
  scoring: ["参考分法：写出“移动游码”得 2 分。"],
  pitfalls: ["不能写成“调节平衡螺母”。平衡螺母只在称量之前调，称量过程中不能动。"] },
"22(2)": { answer: "相同；不同", knowledge: [{ name: "密度", content: "质量与体积的比值，$\\rho=\\dfrac{m}{V}$。同种物质的比值相同，不同物质的比值一般不同。" }],
  idea: "同一条线上的三个点，说的是同种物质。三条不同的线，说的是铁、铝、木三种不同物质。",
  figures: [{ svg: figMV, caption: "沿 $V=10\\,\\text{cm}^3$ 的虚线往上看，体积相同时，铁的质量最大，木的最小", legend: [{ color: RED, style: "solid", label: "铁：$80\\,\\text{g}\\div10\\,\\text{cm}^3=8\\,\\text{g/cm}^3$，其余两点也约为 $7.8\\,\\text{g/cm}^3$" }, { color: BLUE, style: "solid", label: "铝：三点都约为 $2.7\\,\\text{g/cm}^3$" }, { color: AMB, style: "solid", label: "木：三点都在 $0.7\\,\\text{g/cm}^3$ 左右" }] }],
  steps: [{ title: "看一条线", work: ["同一种物质的三个点连成一条过原点的直线，说明质量与体积成正比，比值相同。"] }, { title: "看三条线", work: ["三条线的倾斜程度不同，说明比值不同。线越陡，密度越大。"] }],
  scoring: ["参考分法：每空 1 分。"],
  stemIssue: "图丙横轴右端标的“12”应为“20”。从 0 到 10 有 5 格，每格 2cm³，再往右 5 格是 20cm³。按 20cm³ 算，铁的密度约 7.8g/cm³，符合实际。不影响本题作答。" },
"22(3)": { answer: "BC", knowledge: [{ name: "“铁比木头重”的含义", content: "指体积相同时铁的质量大，也就是铁的密度比木头大。" }],
  idea: "“重”比的是质量。要比得公平，就要体积相同。",
  options: [{ key: "A", correct: false, reason: "没有说体积相同。一根铁钉的质量就比一根木梁小。" }, { key: "B", correct: true, reason: "体积相同，铁的质量大，正是“重”的意思。" }, { key: "C", correct: true, reason: "体积相同时质量大，就是密度大。" }, { key: "D", correct: false, reason: "这句话是事实，但它比的是体积，没有说到谁“重”。" }],
  scoring: ["参考分法：全对 2 分，选对但不全 1 分。"],
  pitfalls: ["不要选 A。质量大小还与体积有关，不能只看是铁还是木头。"],
  stemIssue: "D 的说法本身正确，由“铁的密度大”也能推出它，选不选 D 有争议。这里按“重”比的是质量来理解，答案为 BC。" },
"23(1)": { answer: "同一侧", knowledge: [{ name: "平面镜成像的原理", content: "物体发出的光被镜面反射后进入眼睛，眼睛逆着反射光看去，就看到了镜子后面的虚像。" }],
  idea: "玻璃板把光反射回跳棋这一侧，眼睛要在这一侧才能接到反射光。",
  figures: [{ svg: figGlass, caption: "反射光只在跳棋这一侧，眼睛要在这一侧才看得到像", legend: [{ color: RED, style: "solid", label: "跳棋发出的光和反射光" }, { color: BLUE, style: "dash", label: "反射光的反向延长线，交点就是虚像" }] }],
  pitfalls: ["像在玻璃板后面，不等于人要到后面去看。"] },
"23(2)": { answer: "不透过", knowledge: [{ name: "虚像", content: "实像是光真正会聚成的，能显示在光屏（接像用的白屏）上。虚像不是光真正会聚成的，光屏上接收不到。" }],
  idea: "透过玻璃板看，看到的是玻璃板反射形成的像，分不清光屏上到底有没有。所以要绕过玻璃板，直接看光屏。光屏上没有像，说明成的是虚像。",
  pitfalls: ["不要隔着玻璃板看光屏。那样看，光屏处好像“有像”，容易误以为成的是实像。"] },
"23(3)": { answer: "比较像与物的大小关系", knowledge: [{ name: "等效替代法", content: "像摸不着，也不好量，就用一枚同样大小的跳棋代替物体去和像比。" }],
  idea: "题目强调“同样大小”。如果玻璃板后面的跳棋与像完全重合，说明像与后面这枚跳棋一样大。两枚跳棋同样大小，所以像也与前面的跳棋一样大。",
  pitfalls: ["不要写成“确定像的位置”。题目说跳棋已经放在像的位置，这里强调“同样大小”，目的是比较大小。"],
  summary: "看到“相同的蜡烛（棋子）”，答“比较像与物的大小”；看到“刻度尺”，答“比较像、物到玻璃板的距离”。" },
"24(1)": { answer: "补两根导线：①电源“+”接变阻器金属杆的任意一端；②电流表“−”接开关左端。", knowledge: [{ name: "电路连接规则", content: "电流表串联，电压表并联，电流从“+”接线柱流入、从“−”流出；变阻器接线“一上一下”，也就是上面的金属杆接一根，下面的电阻丝接一根。" }],
  idea: "先看哪些接线柱还空着：电源“+”、变阻器上方、电流表“−”、开关左端。再从电源“+”出发，顺着电流把它们连起来。",
  figures: [{ svg: figWire, caption: "黑线是图中已有的导线，红线是要补的两根。① 接金属杆左端也可以", legend: [{ color: RED, style: "solid", label: "①电源“+”→ 变阻器金属杆；②电流表“−”→ 开关左端" }] }],
  steps: [{ title: "检查已有的导线", work: ["电压表“−”和“3”已接在定值电阻两端；电流表“0.6”接定值电阻左端；定值电阻右端接变阻器下方的 A 接线柱；开关右端接电源“−”。"] }, { title: "补第①根", work: ["电源“+”接变阻器金属杆的一端。"], why: "变阻器下面已接 A，另一根要接上面，滑片才能改变阻值。" }, { title: "补第②根", work: ["电流表“−”接开关左端。"], why: "电流从“0.6”流入电流表，应从“−”流出，再经开关回到电源“−”。" }],
  scoring: ["参考分法：每根导线 1 分。"],
  check: "电流路径：电源“+”→ 滑片 P → A → 定值电阻 → 电流表 → 开关 → 电源“−”，所有元件串成一圈，没有断开的地方。",
  pitfalls: ["不能把电源“+”接到变阻器下方的 B 接线柱。那样整段电阻丝都接入电路，移动滑片不起作用。", "不能把第②根导线接到电流表“3”。电流表的“0.6”已经接好，剩下的一根要接“−”。"] },
"24(2)": { answer: "B", knowledge: [{ name: "滑动变阻器的使用", content: "闭合开关前，滑片移到阻值最大处，使电路中的电流最小，保护电路。" }],
  idea: "变阻器下面接的是 A 接线柱，接入电路的是 A 到滑片 P 这一段电阻丝。P 离 A 越远，接入的电阻丝越长，阻值越大，所以 P 要移到 B 端。",
  pitfalls: ["不要看到接了 A 就选 A。滑片在 A 端时，变阻器接入的阻值为零。"], summary: "滑片离下方所接的接线柱越远，阻值越大。" },
"24(3)": { answer: "AD", knowledge: [{ name: "串联电路的断路判断", content: "开路就是断开。电路只有一处断开时：两表都没有示数，断的是与电压表并联部分以外的地方；电流表没有示数、电压表有示数，断的是与电压表并联的部分。" }],
  idea: "逐项假设选项说的那一处断开，看电流表和电压表会怎样，再和题目“两表均没有示数”对照。",
  figures: [{ svg: figSch, caption: "本题的电路图：电流表、定值电阻 $R$、变阻器串联，电压表测 $R$ 两端的电压" }],
  options: [{ key: "A", correct: true, reason: "电流表断开，整个电路没有电流，电压表也接不到电源，两表都没有示数。" }, { key: "B", correct: false, reason: "定值电阻断开，电压表通过电流表和变阻器接到电源两端，电压表有示数，而且接近电源电压，与题目不符。" }, { key: "C", correct: false, reason: "电压表断开，电压表没有示数，但电路其余部分仍是通路，电流表有示数，与题目不符。" }, { key: "D", correct: true, reason: "变阻器断开，整个电路没有电流，电压表也接不到电源，两表都没有示数。" }],
  scoring: ["参考分法：全对 2 分，选对但不全 1 分。"],
  pitfalls: ["不要以为“电路断了，电压表就一定没有示数”。定值电阻断开时，电压表的示数反而接近电源电压。"] },
"24(4)": { answer: "向 B 端移动滑片 P，使电压表的示数仍为 2V", knowledge: [{ name: "控制变量法", content: "研究电流与电阻的关系，要保持定值电阻两端的电压不变，只改变电阻。" }],
  idea: "5Ω 换成 10Ω 后，定值电阻分到的电压变大，电压表示数会超过 2V，要用变阻器把电压表示数调回 2V。",
  steps: [{ title: "判断示数怎样变", work: ["串联电路中，电阻越大，分到的电压越大。5Ω 换成 10Ω，电压表示数大于 2V。"] }, { title: "判断滑片移向哪边", work: ["要让定值电阻的电压降回 2V，就要让变阻器多分一些电压，阻值调大，滑片向 B 端移。"] }, { title: "停在哪里", work: ["边移动边看**电压表**，示数回到 2V 时停下，再读电流表。"] }],
  check: "电压都是 2V 时，5Ω 的电流是 0.4A，10Ω 的电流是 0.2A。电阻变为 2 倍，电流变为一半，电流与电阻成反比。",
  scoring: ["参考分法：写出移动滑片 1 分，写出使电压表示数为 2V 1 分。"],
  pitfalls: ["不能只写“移动滑片”，还要写调到什么程度。“使电压表示数仍为 2V”是关键。"],
  summary: "电阻换大，滑片就向阻值大的一端移；电阻换小，滑片就向阻值小的一端移。目的都是使电压不变。" }
} };
})();
