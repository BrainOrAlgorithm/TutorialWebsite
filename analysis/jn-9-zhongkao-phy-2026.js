/* 2026 济南中考物理 · 逐题精讲 */
(function () {
const T = 'font-family="Times New Roman, serif" font-size="16"', W = 'stroke="#1f2937" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const RED = "#e11d48", BLUE = "#2563eb", INK = "#1f2937", GRAY = "#64748b";
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const it = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" font-family="Times New Roman, serif" font-size="${s || 16}" font-style="italic" fill="${c || INK}"${a ? ` text-anchor="${a}"` : ""}>${t}</text>`;
const tx = (x, y, t, c, s, a) => it(x, y, t, c, s, a).replace(' font-style="italic"', "");
const sub = (a, b) => `${a}<tspan font-size="11" dy="4" font-style="normal">${b}</tspan>`;
const head = (x, y, deg, c, k) => { const s = k || 1; return `<path d="M0,0 L${-11 * s},${-4.6 * s} L${-11 * s},${4.6 * s} z" fill="${c}" transform="translate(${x},${y}) rotate(${deg})"/>`; };
const ray = (x1, y1, x2, y2, c, m) => { const d = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, t = m || 0.55; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2.2"/>${head(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, d, c)}`; };
const dim = (x1, y1, x2, y2, c) => { const d = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.8"/>${head(x2, y2, d, c, .8)}${head(x1, y1, d + 180, c, .8)}`; };
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r || 3.6}" fill="${c || INK}"/>`;

/* 15 题 F-h 图像 */
const figBuoy = svg(440, 256, `<g ${W}><path d="M60,216 V22 M60,216 H404"/><path d="M60,60 L200,140 H286 M60,60 L200,184 H362" stroke-width="2.2"/></g>${head(60, 18, -90, INK)}${head(410, 216, 0, INK)}<g stroke="${GRAY}" stroke-width="1.2" stroke-dasharray="5 4"><line x1="60" y1="60" x2="372" y2="60"/><line x1="200" y1="140" x2="200" y2="216"/></g>${dim(262, 62, 262, 138, BLUE)}${dim(340, 62, 340, 182, RED)}${it(270, 104, sub("F", "浮1"), BLUE)}${it(348, 128, sub("F", "浮2"), RED)}${it(40, 65, "G")}${it(72, 26, 'F<tspan font-style="normal">/N</tspan>')}${it(392, 238, 'h<tspan font-style="normal">/m</tspan>')}${it(42, 234, "O")}${it(200, 236, "h₀", INK, 16, "middle")}${tx(212, 158, "第一次", INK, 14)}${tx(212, 203, "第二次", INK, 14)}`);

/* 19(2) 题 通电螺线管 */
const coil = [0, 1, 2, 3, 4, 5, 6].map((i) => { const x = 90 + 26 * i; return `<path d="M${x - 7},60 C${x - 7},46 ${x - 1},46 ${x},60 C${x + 4},76 ${x + 8},96 ${x + 10},112 ${i < 6 ? `C${x + 11},124 ${x + 16},124 ${x + 16},112` : ""}"/>`; }).join("");
const figCoil = svg(470, 220, `<rect x="66" y="60" width="210" height="52" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/><g ${W}>${coil}<path d="M83,112 V184 H134 M256,112 V184 H206"/><circle cx="139" cy="184" r="5" fill="#fff"/><circle cx="201" cy="184" r="5" fill="#fff"/></g>${[1, 3, 5].map((i) => head(90 + 26 * i + 4.6, 79, -101, RED)).join("")}${head(256, 142, -90, RED)}${head(83, 158, 90, RED)}<line x1="226" y1="30" x2="124" y2="30" stroke="${BLUE}" stroke-width="2.4"/>${head(116, 30, 180, BLUE)}${tx(171, 20, "拇指指向 N 极", BLUE, 14, "middle")}${it(26, 92, 'b <tspan font-style="normal" font-weight="700">N</tspan>', BLUE, 18)}${it(286, 92, 'a <tspan font-style="normal" font-weight="700">S</tspan>', INK, 18)}<path d="M352,86 L386,72 V100 z" fill="${INK}"/><path d="M352,86 L386,72 L420,86 L386,100 z" ${W}/>${tx(334, 92, "N", INK, 16)}${tx(426, 92, "S", INK, 16)}${it(139, 172, "c", INK, 16, "middle")}${it(201, 172, "d", INK, 16, "middle")}${tx(139, 210, "负极", INK, 14, "middle")}${tx(201, 210, "正极", RED, 14, "middle")}`);

/* 20 题 重力示意图 */
const figG = svg(420, 236, `<rect x="110" y="50" width="92" height="88" fill="#e5e7eb" stroke="${INK}" stroke-width="1.8"/><rect x="40" y="138" width="340" height="24" fill="#f3f4f6" stroke="${INK}" stroke-width="1.8"/><line x1="202" y1="94" x2="340" y2="94" ${W}/>${dot(156, 94)}<line x1="156" y1="94" x2="156" y2="202" stroke="${RED}" stroke-width="2.4"/>${head(156, 212, 90, RED)}${it(136, 92, "O")}${it(168, 210, "G", RED, 18)}${tx(156, 38, "木块", INK, 15, "middle")}${tx(350, 99, "拉绳", INK, 15)}${tx(300, 184, "长木板", INK, 15)}`);

/* 21 题 电热水壶电路 */
const sw = (x, y) => `<line x1="${x}" y1="${y}" x2="${x + 35}" y2="${y - 18}" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>${dot(x, y, 3)}${dot(x + 38, y, 3)}`;
const figKettle = svg(460, 246, `<rect x="16" y="10" width="428" height="226" fill="none" stroke="${GRAY}" stroke-width="1.4" stroke-dasharray="7 5"/><g ${W}><path d="M193,200 H56 V88 H84 M122,88 H150 M188,88 H222 M222,88 V56 H298 M326,56 H390 V120 H340 M284,120 H222 V88 M390,88 H418 V200 H267"/><circle cx="198" cy="200" r="5"/><circle cx="262" cy="200" r="5"/><circle cx="312" cy="56" r="14"/><path d="M302,46 L322,66 M322,46 L302,66"/><rect x="284" y="110" width="56" height="20"/></g>${sw(84, 88)}${sw(150, 88)}${dot(222, 88)}${dot(390, 88)}${tx(103, 112, "S₁", INK, 16, "middle")}${tx(169, 112, "S₂", INK, 16, "middle")}${tx(312, 34, "L", INK, 16, "middle")}${it(312, 150, "R", INK, 16, "middle")}${tx(230, 205, "电源", INK, 15, "middle")}`);

/* 24 题 图乙读点 */
const px = (F) => 62 + F / 150 * 48, py = (R) => 214 - R / 20 * 24;
const figRead = (F, R, c) => svg(430, 250, `<g stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 3">${[1, 2, 3, 4, 5, 6].map((i) => `<line x1="${px(150 * i)}" y1="${py(140)}" x2="${px(150 * i)}" y2="214"/>`).join("")}${[1, 2, 3, 4, 5, 6, 7].map((i) => `<line x1="62" y1="${py(20 * i)}" x2="${px(900)}" y2="${py(20 * i)}"/>`).join("")}</g><g ${W}><path d="M62,214 V24 M62,214 H388"/><path d="M${px(0)},${py(140)} L${px(900)},${py(20)}" stroke-width="2.2"/></g>${head(62, 18, -90, INK)}${head(394, 214, 0, INK)}<path d="M62,${py(R)} H${px(F)} V214" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="6 4"/>${dot(px(F), py(R), 5, c)}${tx(px(F) + 9, py(R) - 8, `(${F}N, ${R}Ω)`, c, 15).replace("<text ", '<text paint-order="stroke" stroke="#f7f9fd" stroke-width="5" ')}${[20, 40, 60, 80, 100, 120, 140].map((v) => tx(55, py(v) + 4, v, v === R ? c : INK, 13, "end")).join("")}${[0, 150, 300, 450, 600, 750, 900].map((v) => tx(px(v), 232, v, v === F ? c : INK, 13, "middle")).join("")}${it(74, 28, 'R<tspan font-size="11" dy="4" font-style="normal">P</tspan><tspan dy="-4" font-style="normal">/Ω</tspan>')}${it(384, 234, 'F<tspan font-style="normal">/N</tspan>', INK, 15)}`);

/* 24(3) 题 并联电路 */
const figPar = svg(440, 226, `<g ${W}><path d="M116,42 H50 V178 H168 M228,178 H390 V42 H300 M50,110 H140 M200,110 H250 M284,110 H390 M126,42 H180 M214,42 H268"/><circle cx="284" cy="42" r="16"/><rect x="140" y="100" width="60" height="20"/><rect x="168" y="168" width="60" height="20"/><path d="M180,42 H214 M250,110 H284"/></g><line x1="116" y1="26" x2="116" y2="58" stroke="${INK}" stroke-width="1.8"/><line x1="126" y1="34" x2="126" y2="50" stroke="${INK}" stroke-width="4.5"/>${[[180, 42], [214, 42], [250, 110], [284, 110]].map((p) => dot(p[0], p[1], 3)).join("")}${dot(50, 110)}${dot(390, 110)}${tx(284, 48, "A", INK, 17, "middle")}${tx(121, 18, "18V", INK, 14, "middle")}${tx(197, 64, "S", INK, 15, "middle")}${tx(267, 134, "S₁", INK, 15, "middle")}${it(170, 140, sub("R", "0"), INK, 16, "middle")}${it(198, 210, sub("R", "P") + '<tspan dy="-4" font-style="normal"> = 100Ω</tspan>', INK, 16, "middle")}${tx(308, 26, "0.3A", INK, 15)}${head(112, 110, 0, RED)}${head(112, 178, 0, BLUE)}${tx(62, 98, "0.12A", RED, 15)}${tx(62, 166, "0.18A", BLUE, 15)}`);

/* 25(1) 题 实物连线，坐标与原图一致 */
const B = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`;
const meter = (dx, dy, L, k) => `<g transform="translate(${dx},${dy})"><path d="M650,98 L674,130 V218 L656,242 V206 z" fill="#d1d5db" ${B}/><path d="M538,98 H650 L656,206 H524 z" fill="#f3f4f6" ${B}/><path d="M548,110 H640 L644,190 H538 z" fill="#fff" stroke="${INK}" stroke-width="1.4"/><path d="M559,134 Q591,106 623,134 M563,138 L590,180" fill="none" stroke="${INK}" stroke-width="1.6"/><rect x="524" y="206" width="132" height="46" fill="#e5e7eb" ${B}/>${tx(606, 180, L, INK, 30, "middle")}${[548, 590, 632].map((x, i) => `<circle cx="${x}" cy="221" r="6" fill="#fff" ${B}/>${tx(x, 248, k[i], INK, 19, "middle")}`).join("")}</g>`;
const figWire = svg(840, 566, `<g><path d="M205,66 L231,42 H435 V154 L409,178 H205 z" fill="#d1d5db" ${B}/><rect x="205" y="66" width="204" height="112" fill="#f3f4f6" ${B}/><path d="M409,66 L435,42" ${B}/>${tx(222, 100, "学生电源", INK, 26)}<circle cx="363" cy="138" r="21" fill="#d1d5db" ${B}/><path d="M363,138 L376,123" ${B}/>${tx(239, 138, "−", INK, 22, "middle")}${tx(287, 138, "+", INK, 22, "middle")}<circle cx="287" cy="152" r="7" fill="#fff" ${B}/>${dot(239, 152, 7)}</g>${meter(0, 0, "A", ["−", "0.6", "3"])}${meter(-206, 168, "V", ["−", "3", "15"])}<g><path d="M82,324 H224 L210,364 V376 H68 V364 z" fill="#e5e7eb" ${B}/><path d="M68,364 H210" ${B}/><path d="M104,346 L118,326 L160,286 M182,328 V346" fill="none" ${B}/><path d="M160,286 L190,257" stroke="#6b7280" stroke-width="11" stroke-linecap="round"/></g><g><path d="M292,494 H428 L414,532 V543 H278 V532 z" fill="#e5e7eb" ${B}/><path d="M278,532 H414" ${B}/><rect x="312" y="478" width="72" height="22" rx="9" fill="#9ca3af" ${B}/><path d="M313,496 L304,514 M383,496 L392,514" ${B}/></g><g><rect x="564" y="398" width="16" height="82" fill="#d1d5db" ${B}/><rect x="770" y="398" width="16" height="82" fill="#d1d5db" ${B}/><path d="M556,480 H588 V490 H556 z M762,480 H794 V490 H762 z" fill="#f3f4f6" ${B}/><rect x="580" y="428" width="190" height="42" fill="#f3f4f6" ${B}/><rect x="598" y="428" width="154" height="42" fill="#6b7280" ${B}/><path d="${Array.from({ length: 18 }, (_, i) => `M${606 + i * 8},429 V469`).join(" ")}" stroke="#374151" stroke-width="1.4"/><rect x="555" y="404" width="240" height="10" fill="#fff" ${B}/><rect x="658" y="396" width="34" height="24" fill="#e5e7eb" ${B}/><rect x="650" y="382" width="50" height="14" fill="#9ca3af" ${B}/><path d="M675,420 V429" ${B}/></g><g fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"><path d="M239,152 C239,262 86,226 104,346"/><path d="M182,346 C170,440 205,500 304,514"/><path d="M342,389 C285,425 283,470 304,514"/><path d="M392,514 C470,545 595,545 598,470"/><path d="M287,152 C350,200 380,220 415,220 C500,220 470,150 530,100 C600,45 737,50 737,150 C737,215 700,228 632,221"/></g><g fill="none" stroke="${RED}" stroke-width="4.5" stroke-linecap="round"><path d="M426,389 C492,400 482,492 392,514"/><path d="M548,221 C494,258 500,372 555,409"/></g>${[[104, 346], [182, 346], [304, 514], [392, 514], [555, 409], [795, 409], [598, 470], [752, 470]].map((p) => dot(p[0], p[1], 6.5)).join("")}${tx(474, 480, "①", RED, 28)}${tx(478, 330, "②", RED, 28)}`);

/* 26(3) 题 两个全等三角形 */
const figEq = svg(430, 236, `<path d="M210,190 L330,110 V190 z" fill="#dbeafe"/><path d="M210,190 L90,110 V190 z" fill="#ffe4e6"/><rect x="90" y="34" width="240" height="156" ${W}/><line x1="44" y1="190" x2="376" y2="190" stroke="${INK}" stroke-width="3.6"/><line x1="210" y1="34" x2="210" y2="190" stroke="${GRAY}" stroke-width="1.5" stroke-dasharray="6 4"/>${ray(372, 82, 210, 190, BLUE, 0.6)}${ray(210, 190, 90, 110, RED, 0.6)}<path d="M210,146 A44,44 0 0 1 246.600,165.600 M210,146 A44,44 0 0 0 173.400,165.600" fill="none" stroke="${INK}" stroke-width="1.4"/>${it(226, 141, "i", INK, 17)}${it(188, 141, "r", INK, 17)}${dim(348, 111, 348, 189, BLUE)}${dim(72, 111, 72, 189, RED)}${it(357, 156, "l₁", BLUE, 17)}${it(48, 156, "l₂", RED, 17)}${it(318, 104, "e")}${it(96, 104, "f")}${it(336, 34, "a")}${it(76, 34, "d")}${it(332, 210, "b")}${it(80, 210, "c")}${it(210, 212, "O", INK, 16, "middle")}${it(210, 26, "O′", INK, 16, "middle")}${tx(150, 210, "相等", GRAY, 13, "middle")}${tx(270, 210, "相等", GRAY, 13, "middle")}`);

/* 26(4) 题 互相垂直的两面镜子 */
const figCorner = svg(440, 236, `<rect x="60" y="200" width="332" height="11" fill="#e5e7eb" stroke="${INK}" stroke-width="1.6"/><rect x="87" y="58" width="11" height="134" fill="#d1d5db" stroke="${INK}" stroke-width="1.6"/><line x1="98" y1="129.900" x2="186" y2="129.900" stroke="${GRAY}" stroke-width="1.3" stroke-dasharray="5 4"/>${ray(390, 115, 230, 200, BLUE, 0.5)}${ray(230, 200, 98, 129.9, INK, 0.45)}${ray(98, 129.9, 290, 27.9, RED, 0.62)}<path d="M276,200 A46,46 0 0 0 270.600,178.400 M184,200 A46,46 0 0 1 189.400,178.400" fill="none" stroke="${INK}" stroke-width="1.4"/>${it(284, 194, "α")}${it(168, 194, "α")}${it(150, 122, "α")}<path d="M142,129.900 A44,44 0 0 0 136.900,109.300" fill="none" stroke="${INK}" stroke-width="1.4"/>${it(68, 74, "N")}${it(400, 211, "M")}${it(230, 228, "O", INK, 16, "middle")}${tx(318, 134, "入射光", BLUE, 14, "end")}${tx(236, 38, "最后射出的光", RED, 14, "end")}`);

/* 27(5) 题 图乙方案测 5N */
const lx = (c) => 230 + c * 4.6;
const figLever = svg(460, 214, `<rect x="226" y="60" width="8" height="130" fill="#e5e7eb" stroke="${INK}" stroke-width="1.4"/><rect x="176" y="190" width="108" height="9" fill="#e5e7eb" stroke="${INK}" stroke-width="1.4"/><rect x="28" y="60" width="404" height="28" fill="#fff" stroke="${INK}" stroke-width="1.8"/><path d="${Array.from({ length: 81 }, (_, i) => `M${lx(i - 40).toFixed(1)},60 V${60 + (i % 10 === 0 ? 10 : i % 5 === 0 ? 7 : 4)}`).join(" ")}" stroke="${INK}" stroke-width="1"/>${[-40, -30, -20, -10, 0, 10, 20, 30, 40].map((c) => tx(lx(c), 83, Math.abs(c), INK, 11, "middle")).join("")}${dot(230, 64, 3)}<path d="M46,88 V128 M248.400,88 V128" stroke="${INK}" stroke-width="1.6"/><rect x="34" y="128" width="24" height="18" rx="4" fill="#9ca3af" stroke="${INK}" stroke-width="1.6"/><path d="M243,128 h11 v8 l5,6 v30 q0,4 -4,4 h-13 q-4,0 -4,-4 v-30 l5,-6 z" fill="#dbeafe" stroke="${BLUE}" stroke-width="1.6"/>${dim(47, 46, 229, 46, RED)}<path d="M46,36 V58 M230,36 V58" stroke="${GRAY}" stroke-width="1.2"/><path d="M231,46 H247.400" stroke="${BLUE}" stroke-width="2.4"/><line x1="248.400" y1="36" x2="248.400" y2="58" stroke="${GRAY}" stroke-width="1.2"/>${tx(138, 38, "40cm", RED, 15, "middle")}${tx(254, 44, "4cm", BLUE, 15)}${tx(64, 143, "0.5N（1 个钩码）", RED, 15)}${tx(268, 160, "5N（矿泉水）", BLUE, 15)}${it(212, 106, "O")}`);

(window.QC_ANA = window.QC_ANA || {})["jn-9-zhongkao-phy-2026"] = { q: {
"1": { answer: "D", knowledge: [{ name: "参照物", content: "物体相对参照物的位置不变，就是静止；位置改变，就是运动。" }],
  idea: "题目先给了结论“静止”。倒过来找：上升过程中，乘客与谁之间的位置没有变？",
  options: [{ key: "A", correct: false, reason: "乘客离地面越来越高，相对地面是运动的。" }, { key: "B", correct: false, reason: "窗户固定在楼上，乘客从窗户旁边升过去，相对窗户是运动的。" }, { key: "C", correct: false, reason: "乘客上升，旁边的电梯下降，乘客相对旁边电梯的位置一直在变，是运动的。" }, { key: "D", correct: true, reason: "乘客站在自己乘坐的电梯里，跟着这部电梯一起上升，相对这部电梯的位置不变，是静止的。" }] },
"2": { answer: "A", knowledge: [{ name: "原子的结构", content: "原子由原子核和核外电子构成；原子核由质子和中子组成；质子、中子由更小的夸克组成。" }],
  idea: "里面的一定比外面的小。原子核在原子里面，夸克在质子、中子里面，所以是原子 → 原子核 → 夸克。",
  options: [{ key: "A", correct: true, reason: "原子 > 原子核 > 夸克，从大到小。" }, { key: "B", correct: false, reason: "原子最大，却排在最后。" }, { key: "C", correct: false, reason: "夸克比原子核小，这一项却把夸克排在原子核前面。" }, { key: "D", correct: false, reason: "原子核在原子内部，比原子小，这一项却把原子核排在原子前面。" }],
  pitfalls: ["题目问的是**从大到小**，不要按从小到大去选。"] },
"3": { answer: "D", knowledge: [{ name: "减弱噪声的三个环节", content: "①防止噪声产生（声源处）；②阻断噪声传播（传播过程中）；③防止噪声进入耳朵（接收处，也就是人耳处）。" }],
  idea: "看措施用在哪里：用在发声的地方、声音传播的路上，还是人的耳朵上。",
  options: [{ key: "A", correct: false, reason: "不喧哗，声音就不产生，是在声源处减弱。" }, { key: "B", correct: false, reason: "双层玻璃挡在噪声进屋的路上，真空不能传声，是在传播过程中减弱。" }, { key: "C", correct: false, reason: "树在公路和住宅之间，是在传播过程中减弱。" }, { key: "D", correct: true, reason: "耳罩戴在耳朵上，是在接收环节减弱。" }],
  pitfalls: ["B 的窗户装在家里，容易误当成接收环节。接收环节指的是人耳，窗户仍在传播的路上。"] },
"4": { answer: "C", knowledge: [{ name: "凝华", content: "物质由气态直接变成固态，要放热。" }],
  idea: "在题干里圈出变化前后的状态：“高温**水蒸气**”是气态，“固态的**冰晶**”是固态，中间没有变成水。",
  options: [{ key: "A", correct: false, reason: "液化是气态变液态，而这里最后变成的冰晶是固态。" }, { key: "B", correct: false, reason: "凝固是液态变固态，而这里开始时的水蒸气是气态。" }, { key: "C", correct: true, reason: "气态直接变固态，是凝华。" }, { key: "D", correct: false, reason: "升华是固态直接变气态，方向正好相反。" }],
  pitfalls: ["看到“变为固态”就选凝固。凝固的起点必须是液态，这里的起点是水蒸气。"],
  summary: "物态变化题只看两头：开始是什么状态，最后是什么状态。" },
"5": { answer: "C", knowledge: [{ name: "质量的估测", content: "熟悉的物体直接估；知道体积的液体，用 $m=\\rho V$（质量 = 密度 × 体积）算。" }],
  idea: "把每样东西的质量估出来，都换成 kg，看谁离 7kg 最近。",
  options: [{ key: "A", correct: false, reason: "一个鸡蛋约 50g，也就是 0.05kg，比 7kg 小得多。" }, { key: "B", correct: false, reason: "一个篮球约 0.6kg，比 7kg 小得多。" }, { key: "C", correct: true, reason: "$V=10\\,\\text{L}=0.01\\,\\text{m}^3$，花生油密度约 $0.9\\times10^3\\,\\text{kg/m}^3$，$m=\\rho V\\approx9\\,\\text{kg}$，最接近 7kg。" }, { key: "D", correct: false, reason: "一辆公交车约 10t，也就是 10000kg，比 7kg 大得多。" }],
  pitfalls: ["L 是体积单位，不是质量单位。10L 油的质量要乘密度才知道。"] },
"6": { answer: "B", knowledge: [{ name: "电流的磁效应", content: "通电导线周围存在磁场。电磁铁就是带铁芯的通电螺线管，有电流时有磁性，断电后磁性消失。" }],
  idea: "电磁起重机通电时吸起钢铁，断电时放下，磁性来自电流。",
  options: [{ key: "A", correct: false, reason: "电流的热效应是导体通电后发热，电热水壶、电暖器就是这样工作的。电磁起重机靠磁性吸钢铁，不靠发热。" }, { key: "B", correct: true, reason: "电磁铁通电产生磁性，利用的是电流的磁效应。" }, { key: "C", correct: false, reason: "电磁感应是“磁生电”：导体在磁场中切割磁感线，产生电流，用在发电机上。" }, { key: "D", correct: false, reason: "通电导线在磁场中受力而运动，用在电动机上。电磁铁是自己产生磁性去吸钢铁。" }],
  pitfalls: ["电磁铁是“电生磁”，电磁感应是“磁生电”，两个词相近，方向相反。"] },
"7": { answer: "A", knowledge: [{ name: "凸透镜当放大镜用", content: "物距（物体到透镜的距离）小于焦距时，凸透镜成正立、放大的虚像。" }, { name: "远视眼的矫正", content: "远视眼看近处时像成在视网膜后方，要戴凸透镜。凸透镜能会聚光线，使像向前移到视网膜上。" }],
  idea: "先看图：镜片里的字比镜片外的字**大**，而且是正立的，所以是凸透镜。再想凸透镜矫正哪种眼。",
  options: [{ key: "A", correct: true, reason: "字被放大，是凸透镜；凸透镜会聚光线，矫正远视眼。" }, { key: "B", correct: false, reason: "“是凸透镜”说得对，“矫正近视眼”说错了。近视眼要用凹透镜矫正。" }, { key: "C", correct: false, reason: "凹透镜看到的字会变小；凹透镜矫正的是近视眼。" }, { key: "D", correct: false, reason: "近视眼确实用凹透镜矫正，但图中镜片里的字变大，这个镜片是凸透镜，不是凹透镜。" }],
  summary: "镜片里的字变大 → 凸透镜 → 远视；字变小 → 凹透镜 → 近视。" },
"8": { answer: "A", knowledge: [{ name: "能量转化的效率", content: "$\\eta=\\dfrac{\\text{有效利用的能量}}{\\text{消耗的总能量}}$。这里有效利用的是物体增加的机械能，总能量是电能。" }],
  idea: "先求物体得到多少机械能，再用效率倒推电动机消耗的电能。",
  steps: [{ title: "求物体增加的机械能", work: ["$W_{\\text{机}}=Gs$"], why: "匀速提升，动能不变，增加的只有重力势能，等于克服重力做的功。" }, { title: "由效率求电能", work: ["$\\eta=\\dfrac{W_{\\text{机}}}{W_{\\text{电}}}$，所以 $W_{\\text{电}}=\\dfrac{W_{\\text{机}}}{\\eta}=\\dfrac{Gs}{\\eta}$"] }],
  options: [{ key: "A", correct: true, reason: "物体增加的机械能 $Gs$ 除以效率 $\\eta$，就是电动机消耗的电能。" }, { key: "B", correct: false, reason: "$\\eta$ 小于 1，所以 $Gs\\eta$ 比 $Gs$ 还小。消耗的电能不可能比物体得到的机械能少。" }, { key: "C", correct: false, reason: "机械能是 $G$ 乘 $s$，不是除以 $s$；求电能要除以 $\\eta$，不是乘 $\\eta$。" }, { key: "D", correct: false, reason: "机械能是 $G$ 乘 $s$，$s$ 应该在分子上，这一项把 $s$ 放到了分母上。" }],
  check: "$\\eta<1$，所以 $\\dfrac{Gs}{\\eta}>Gs$，消耗的电能比得到的机械能多，合理。",
  pitfalls: ["效率该乘还是该除：求总能量用除，求有用的能量用乘。"] },
"9": { answer: "B", knowledge: [{ name: "机械能的变化", content: "轨道粗糙，小球要克服摩擦做功，机械能不断转化为内能，机械能减小。" }, { name: "动能", content: "质量不变时，速度变大动能就变大，速度变小动能就变小。" }],
  idea: "分两步看：先看哪几段机械能减小，再看哪几段动能减小，最后选机械能和动能都减小的阶段。",
  steps: [{ title: "机械能", work: ["整条轨道都粗糙，小球一直要克服摩擦做功，所以阶段①、②、③的机械能都在减小。"] }, { title: "阶段①的动能", work: ["小球沿斜面向下滚，速度变大，动能**增大**。"], why: "由阶段④知道，小球到 P 点后能往回滚下来，说明小球在右侧较缓的斜面上都能加速往下滚。左侧斜面更陡，小球更能加速。" }, { title: "阶段②的动能", work: ["在水平面上，重力势能不变，只受摩擦阻碍，速度变小，动能**减小**。"] }, { title: "阶段③的动能", work: ["向上滚，速度越来越小，动能**减小**，转化为重力势能和内能。"] }],
  options: [{ key: "A", correct: false, reason: "阶段①的动能在增大，不能选进来。" }, { key: "B", correct: true, reason: "阶段②、③的动能和机械能都减小。" }, { key: "C", correct: false, reason: "阶段①的动能增大；还漏了阶段③。" }, { key: "D", correct: false, reason: "漏了阶段②。小球在水平面上受到摩擦，速度变小，动能和机械能也都减小。" }],
  pitfalls: ["P 点与刚弹出时一样高，不等于机械能没有减少。刚弹出时小球有动能，到 P 点时动能为零，少掉的机械能变成了内能。"],
  summary: "有摩擦，机械能一直减小；同一个小球，动能只看速度。" },
"10": { answer: "D", knowledge: [{ name: "灯泡的亮度", content: "由**实际功率**（灯工作时真正的功率）决定。串联时电流相等，用 $P=I^2R$ 比；并联时电压相等，用 $P=\\dfrac{U^2}{R}$ 比。" }],
  idea: "两种比法都要用到电阻，所以先算两个灯的电阻。灯上标的“6V”“3V”是额定电压（正常工作时的电压），“12W”“3W”是额定功率（正常工作时的功率），由 $P=\\dfrac{U^2}{R}$ 变形得 $R=\\dfrac{U^2}{P}$。",
  steps: [{ title: "求 L₁ 的电阻", work: ["$R_1=\\dfrac{U_1^2}{P_1}=\\dfrac{(6\\,\\text{V})^2}{12\\,\\text{W}}=3\\,\\Omega$"] }, { title: "求 L₂ 的电阻", work: ["$R_2=\\dfrac{U_2^2}{P_2}=\\dfrac{(3\\,\\text{V})^2}{3\\,\\text{W}}=3\\,\\Omega$"] }, { title: "比较", work: ["$R_1=R_2$，串联时 $I^2R$ 相等，并联时 $\\dfrac{U^2}{R}$ 相等，两灯都一样亮。"] }],
  options: [{ key: "A", correct: false, reason: "串联时两灯的电流相等、电阻也相等，由 $P=I^2R$，实际功率相等，一样亮，L₁ 不会更亮。" }, { key: "B", correct: false, reason: "串联时两灯的电流、电阻都相等，实际功率也相等，一样亮，L₂ 不会更亮。" }, { key: "C", correct: false, reason: "并联时两灯的电压相等、电阻也相等，由 $P=\\dfrac{U^2}{R}$，实际功率相等，一样亮，L₁ 不会更亮。" }, { key: "D", correct: true, reason: "并联时两灯的实际功率相等，一样亮。" }],
  check: "例如把两灯并联在 3V 的电源上，每个灯的功率都是 $\\dfrac{(3\\,\\text{V})^2}{3\\,\\Omega}=3\\,\\text{W}$。",
  pitfalls: ["看到 12W > 3W 就说 L₁ 更亮。12W 是 L₁ 在 6V 时的功率，3W 是 L₂ 在 3V 时的功率，电路里两灯不会同时都加着额定电压。"] },
"11": { answer: "ACD", knowledge: [{ name: "响度和音调", content: "响度是声音的大小，音调是声音的高低。生活里说的“高声”指的是响度大。" }, { name: "光的色散", content: "太阳光被分解成各种色光的现象，彩虹就是这样形成的。" }],
  options: [{ key: "A", correct: true, reason: "太阳光经过空气中的小水滴，被分解成各种色光，形成彩虹，是光的色散。诗里用“彩虹”比喻桥，但选项说的是彩虹怎样形成，这句话正确。" }, { key: "B", correct: false, reason: "“不敢高声语”是不敢**大声**说话，“高”指响度大，不是音调高。" }, { key: "C", correct: true, reason: "人在岸上说话，水里的鱼会受惊，声音先经过空气，再经过水，说明空气和水都能传声。" }, { key: "D", correct: true, reason: "水受到竖直向下的重力，所以从高处落下。" }],
  pitfalls: ["“引吭高歌”“高声喧哗”里的“高”也都是响度大。"] },
"12": { answer: "ABD", knowledge: [{ name: "惯性", content: "惯性的大小只与质量有关，与速度无关。" }, { name: "大气压的应用", content: "用吸管喝水：吸走管内空气，管内气压变小，大气压把水压进嘴里。" }],
  options: [{ key: "A", correct: true, reason: "酒精分子跑到空气中，被人闻到，是扩散现象（一种物质的分子跑到另一种物质中），说明分子在不停地做无规则运动。" }, { key: "B", correct: true, reason: "水的比热容大：质量相同、降低的温度也相同时，水放出的热量比其他常见液体多，适合供暖。" }, { key: "C", correct: false, reason: "货车的质量不变，惯性就不变。速度越大，动能越大，刹车后滑行的距离越长，所以不容易停下来。" }, { key: "D", correct: true, reason: "管内气压小于外界大气压，水被大气压压进嘴里。" }],
  pitfalls: ["凡是说“速度越大，惯性越大”的，都错。"] },
"13": { answer: "BC", knowledge: [{ name: "平衡力和相互作用力", content: "平衡力作用在**同一个**物体上；相互作用力作用在**两个**物体上。" }, { name: "影响滑动摩擦力的因素", content: "压力的大小和接触面的粗糙程度，与速度无关。" }],
  idea: "物体匀速直线运动，受平衡力：竖直方向支持力等于重力，水平方向拉力等于摩擦力。",
  options: [{ key: "A", correct: false, reason: "压力作用在水平面上，支持力作用在物体上，是一对相互作用力。与支持力平衡的是物体的重力。" }, { key: "B", correct: true, reason: "支持力竖直向上，物体水平运动，在支持力的方向上没有移动距离，不做功。" }, { key: "C", correct: true, reason: "拉力 $F$ 等于摩擦力，大小不变；匀速时路程 $s=vt$，所以 $W=Fs=Fvt$，时间 $t$ 越长，拉力做的功越多。" }, { key: "D", correct: false, reason: "压力和粗糙程度都没变，摩擦力不变；匀速时拉力等于摩擦力，所以拉力也不变。" }],
  pitfalls: ["D 最容易错。速度大只说明动得快，只要是匀速，拉力都等于摩擦力。"],
  summary: "判断一对力是不是平衡力，先问：这两个力是不是作用在同一个物体上？" },
"14": { answer: "BCD", knowledge: [{ name: "漂浮条件", content: "漂浮时 $F_{\\text{浮}}=G$，浮力等于物体自身的重力。" }, { name: "内能转化为机械能", content: "高温气体膨胀对外做功，内能减少，机械能增加。热机也是这样把内能转化为机械能的。" }],
  options: [{ key: "A", correct: false, reason: "船漂浮在水面上，竖直方向受力平衡，浮力**等于**重力。" }, { key: "B", correct: true, reason: "气体总是从压强大的地方流向压强小的地方。水蒸气能喷出来，说明瓶内气压大于瓶外大气压。" }, { key: "C", correct: true, reason: "船把水蒸气向右推出，水蒸气同时把船向左推，说明力的作用是相互的。" }, { key: "D", correct: true, reason: "水蒸气喷出时对船做功，水蒸气的内能转化为船的机械能。" }],
  pitfalls: ["浮力大于重力时，物体会上浮。只要是“漂浮”，浮力和重力就相等。"] },
"15": { answer: "AC", knowledge: [{ name: "称重法测浮力", content: "$F_{\\text{浮}}=G-F$，$G$ 是没浸入液体时测力计的示数，也就是物重；$F$ 是浸入液体后测力计的示数。" }, { name: "阿基米德原理", content: "$F_{\\text{浮}}=\\rho_{\\text{液}}gV_{\\text{排}}$，$\\rho_{\\text{液}}$ 是液体的密度，$V_{\\text{排}}$ 是物体排开液体的体积。完全浸没时 $V_{\\text{排}}=V_{\\text{物}}$。" }],
  idea: "先从图像读出三样东西：起点是物重，拐点是刚好完全浸没，起点的示数减去水平段的示数，就是浸没时的浮力。",
  figures: [{ svg: figBuoy, caption: "两条线起点相同，拐点对应的深度也相同，只有浮力不同", legend: [{ color: "#2563eb", style: "solid", label: "第一次浸没时的浮力，较小" }, { color: "#e11d48", style: "solid", label: "第二次浸没时的浮力，较大" }] }],
  steps: [{ title: "看起点", work: ["$h=0$ 时，两次示数相同，$G_1=G_2$，所以 $m_1=m_2$。"] }, { title: "看拐点", work: ["两次都在同一深度（图乙中竖直虚线处，记作 $h_0$）开始变水平，此时物块刚好完全浸没，$h_0$ 就是物块的高度，两物块一样高。"] }, { title: "看水平段", work: ["水平段是浸没后测力计的示数，第一次的线在上面，$F_1>F_2$，由 $F_{\\text{浮}}=G-F$ 得 $F_{\\text{浮}1}<F_{\\text{浮}2}$。"] }],
  options: [{ key: "A", correct: true, reason: "图乙中 $h=0$ 处，两条线的起点相同，说明两个物块的物重相同，所以质量相同。" }, { key: "B", correct: false, reason: "图乙中两条线的拐点在同一深度，说明两个物块的高度**相等**，不是第一次的小。" }, { key: "C", correct: true, reason: "两个物块的质量相同，密度又相同，所以体积相同。浸没时第一次的浮力小（见第 3 步），由 $F_{\\text{浮}}=\\rho_{\\text{液}}gV_{\\text{物}}$ 得第一次的液体密度小，即 $\\rho_{\\text{液}1}<\\rho_{\\text{液}2}$。" }, { key: "D", correct: false, reason: "液体密度相同，浸没时第一次的浮力小，由 $F_{\\text{浮}}=\\rho_{\\text{液}}gV_{\\text{物}}$ 得第一次的物块体积小。两个物块质量相同，体积小的密度大，所以第一次所用物块的密度**大于**第二次的。" }],
  pitfalls: ["$h$ 是物块**下表面**的深度，所以刚浸没时的 $h$ 等于物块的高度。", "图乙中上面那条线（第一次）测力计的示数大，但物块受到的浮力小，不要看反。"],
  summary: "这类图像先读起点（物重）、拐点（刚浸没）、水平段（浸没时的拉力），再逐项比较。" },
"16(1)": { answer: "内能", knowledge: [{ name: "太阳能的利用", content: "太阳能热水器把太阳能转化为内能；太阳能电池把太阳能转化为电能。" }], idea: "热水器里的水吸收太阳能后温度升高，水的内能增大。", pitfalls: ["不要填“热量”。热量是传递了多少能量，不是一种能量形式。"] },
"16(2)": { answer: "可再生", knowledge: [{ name: "可再生能源", content: "能从自然界源源不断得到的能源，如太阳能、风能、水能。煤、石油、天然气、核燃料用一点少一点，是不可再生能源。" }], idea: "太阳每天都照射地球，用了还有，所以是可再生能源。" },
"17(1)": { answer: "减小", knowledge: [{ name: "电功率", content: "$P=UI$（$P$ 是输电功率，$U$ 是输电电压，$I$ 是输电线上的电流），变形得 $I=\\dfrac{P}{U}$。" }],
  idea: "输电功率 $P$ 一定，$U$ 增大，由 $I=\\dfrac{P}{U}$ 可知 $I$ 减小。电流通过输电线会发热，损失的电能是 $Q=I^2Rt$（$R$ 是输电线的电阻，$t$ 是时间），$I$ 减小，损失就减小。",
  pitfalls: ["用 $I=\\dfrac{U}{R}$ 会得出“电压增大，电流增大”。这里的 $U$ 是输电电压，不是输电线自己两端的电压，题目又给了“输电功率一定”，要用 $P=UI$。"] },
"17(2)": { answer: "减小", knowledge: [{ name: "影响电阻大小的因素", content: "材料和长度相同时，横截面积越大，电阻越小。" }], idea: "材料、长度都不变，导线变粗，电阻减小。由 $Q=I^2Rt$，电流和时间不变时，输电线的电阻小了，发热损失的电能也少了。" },
"18(1)": { answer: "形状", knowledge: [{ name: "力的作用效果", content: "力可以改变物体的形状，也可以改变物体的运动状态。" }], idea: "球原来是瘪的，球内气体受热后向外顶球壳，把球壳顶圆了，变的是乒乓球的形状。" },
"18(2)": { answer: "变小", knowledge: [{ name: "密度", content: "$\\rho=\\dfrac{m}{V}$。质量不变时，体积变大，密度就变小。" }], idea: "球始终不漏气，球内气体的质量 $m$ 不变。球由瘪变圆，气体的体积 $V$ 变大，所以密度变小。", pitfalls: ["抓住“始终不漏气”这几个字，气体没有跑掉，也没有进来，所以球内气体的质量不变。"] },
"19(1)": { answer: "S", knowledge: [{ name: "磁极间的相互作用", content: "同名磁极相互排斥，异名磁极相互吸引。" }], idea: "小磁针静止时，左端是 N 极，正对着螺线管的 a 端。异名磁极相互吸引，所以 a 端是 S 极，b 端是 N 极。" },
"19(2)": { answer: "负", knowledge: [{ name: "安培定则", content: "用右手握住螺线管，让四指指向螺线管中电流的方向，拇指所指的那端就是 N 极。" }],
  idea: "上一空已经知道 b 端是 N 极。用右手握住螺线管，让拇指指向 b 端，四指弯曲的方向就是电流方向，再顺着导线找电源的正极。",
  figures: [{ svg: figCoil, caption: "拇指向左指 N 极，四指在螺线管正面是**向上**的", legend: [{ color: "#e11d48", style: "solid", label: "电流方向：从 d 流出，经螺线管流回 c" }, { color: "#2563eb", style: "solid", label: "拇指的方向，指向 N 极（b 端）" }] }],
  steps: [{ title: "确定拇指方向", work: ["b 端是 N 极，让右手拇指指向左边的 b 端。"] }, { title: "看四指方向", work: ["四指在螺线管的正面（看得见的一面）向上弯。"] }, { title: "顺着导线找", work: ["最右边那段看得见的导线，下端与 d 相连。这段导线中的电流向上，说明电流从 d 流入螺线管，再从左边流出到 c。", "电流从电源正极流出，流回负极，所以 d 端是正极，c 端是**负极**。"] }],
  pitfalls: ["一定用右手。用左手会得到相反的结果。"] },
"20": { answer: "从木块的重心（几何中心）向下画一条竖直带箭头的线段，箭头旁标 $G$。", knowledge: [{ name: "重力的示意图", content: "重力的作用点叫重心，方向**竖直向下**。形状规则、质量均匀的物体，重心在几何中心。" }],
  figures: [{ svg: figG, caption: "从重心 $O$ 出发，竖直向下，箭头旁标 $G$", legend: [{ color: "#e11d48", style: "solid", label: "木块所受的重力 $G$" }] }],
  scoring: ["得分点：作用点画在木块中心，方向竖直向下，标出字母 $G$。"],
  pitfalls: ["题目只要重力，不要把拉力、摩擦力、支持力也画上。", "把作用点画在木块的底面上。底面那里是压力、支持力的作用点。"] },
"21": { answer: "S₁、S₂ 串联在干路上，小灯泡 L 与发热电阻 $R$ 并联，再接到电源两端。", knowledge: [{ name: "由工作要求判断连接方式", content: "两个用电器互不影响，就是并联；断开任何一个开关，所有用电器都不工作，说明这两个开关都串联在干路上。" }],
  figures: [{ svg: figKettle, caption: "两个开关都在干路上，L 与 $R$ 各在一条支路上" }],
  steps: [{ title: "判断 L 与 $R$", work: ["“小灯泡烧坏不影响电阻工作”，L 与 $R$ **并联**。"], why: "如果是串联，灯泡烧坏后整个电路断开，电阻也不会工作。" }, { title: "判断 S₁、S₂ 的关系", work: ["两个都闭合才工作，断开任何一个就都停，S₁ 与 S₂ **串联**。"] }, { title: "判断开关的位置", work: ["断开任何一个开关，灯泡和电阻同时停，所以两个开关都在**干路**上，不能放在支路里。"] }],
  scoring: ["得分点：L 与 $R$ 并联；S₁、S₂ 串联在干路；电路符号规范，标出 S₁、S₂、L、$R$。"],
  check: "四种情况代入一遍：S₁、S₂ 都闭合，都工作；只断 S₁，都停；只断 S₂，都停；灯泡断路，电阻仍有电流。都符合题意。",
  pitfalls: ["把一个开关画进 L 的支路。那样断开这个开关时，发热电阻还在工作，与题意不符。", "导线相交相连的地方要画实心点，电路要与电源的两个接线端接牢，不留缺口。"] },
"22": { answer: "2000m³（$2\\times10^3\\,\\text{m}^3$）", knowledge: [{ name: "密度公式的变形", content: "$\\rho=\\dfrac{m}{V}$（密度 = 质量 ÷ 体积），求体积用 $V=\\dfrac{m}{\\rho}$。" }],
  idea: "题干第一句已经说明：排水量是排开水的**质量**。知道质量和密度，直接求体积。",
  steps: [{ title: "统一单位", work: ["$m_{\\text{排}}=2000\\,\\text{t}=2\\times10^6\\,\\text{kg}$"], why: "1t = 1000kg" }, { title: "代入公式", work: ["$V_{\\text{排}}=\\dfrac{m_{\\text{排}}}{\\rho_{\\text{水}}}=\\dfrac{2\\times10^6\\,\\text{kg}}{1.0\\times10^3\\,\\text{kg/m}^3}=2\\times10^3\\,\\text{m}^3$"] }],
  check: "1m³ 水的质量正好是 1t，2000t 水就是 2000m³。",
  scoring: ["得分点：单位换算正确；写出公式并代入带单位的数据；结果 $2\\times10^3\\,\\text{m}^3$。"],
  pitfalls: ["2000t 没有换成 kg 就代入。", "不需要求浮力，多算一步就多一个出错的地方。"] },
"23(1)": { answer: "$8\\times10^5\\,\\text{Pa}$", knowledge: [{ name: "液体压强", content: "$p=\\rho gh$，$\\rho$ 是液体的密度，$g$ 取 $10\\,\\text{N/kg}$，$h$ 是从液面到该处的竖直深度。" }],
  steps: [{ title: "代入公式", work: ["$p=\\rho gh=1.0\\times10^3\\,\\text{kg/m}^3\\times10\\,\\text{N/kg}\\times80\\,\\text{m}=8\\times10^5\\,\\text{Pa}$"], why: "求水产生的压强，水的密度和深度都已知，直接用液体压强公式。" }],
  check: "水深每增加 10m，压强约增加 $1\\times10^5\\,\\text{Pa}$，80m 就是 $8\\times10^5\\,\\text{Pa}$。",
  pitfalls: ["30N、100s 与这一问无关，不要代进去。"] },
"23(2a)": { answer: "2400J", knowledge: [{ name: "功", content: "$W=Fs$，$s$ 是物体在力的方向上移动的距离。" }],
  steps: [{ title: "找力和距离", work: ["$F=30\\,\\text{N}$，竖直向上；物体向上移动 $s=80\\,\\text{m}$，方向一致。"] }, { title: "代入公式", work: ["$W=Fs=30\\,\\text{N}\\times80\\,\\text{m}=2400\\,\\text{J}$"] }],
  pitfalls: ["30N 是机器人对物体的力，不是物体的重力。物体在水中还受浮力，重力并不等于 30N。求机器人做的功，只用机器人的力。"] },
"23(2b)": { answer: "24W", knowledge: [{ name: "功率", content: "$P=\\dfrac{W}{t}$，$W$ 是做的功，$t$ 是做功用的时间。功率表示做功的快慢。" }],
  steps: [{ title: "代入公式", work: ["$P=\\dfrac{W}{t}=\\dfrac{2400\\,\\text{J}}{100\\,\\text{s}}=24\\,\\text{W}$"], why: "2400J 是上一问求出的功，100s 是题目给的提升时间。" }],
  check: "物体的速度 $v=\\dfrac{80\\,\\text{m}}{100\\,\\text{s}}=0.8\\,\\text{m/s}$，$P=Fv=30\\,\\text{N}\\times0.8\\,\\text{m/s}=24\\,\\text{W}$，结果相同。" },
"24(1)": { answer: "600N", knowledge: [{ name: "欧姆定律", content: "$I=\\dfrac{U}{R}$（电流 = 电压 ÷ 电阻），求电阻用 $R=\\dfrac{U}{I}$。" }],
  idea: "握力要从图乙查，查之前先要知道 $R_{\\text{P}}$ 是多少。S₁ 断开后，$R_0$ 没有接入，电路里只有 $R_{\\text{P}}$。",
  figures: [{ svg: figRead(600, 60, "#e11d48"), caption: "从纵轴 60Ω 横着找到图线，再竖直向下读出握力 600N" }],
  steps: [{ title: "求 $R_{\\text{P}}$", work: ["$R_{\\text{P}}=\\dfrac{U}{I}=\\dfrac{18\\,\\text{V}}{0.3\\,\\text{A}}=60\\,\\Omega$"], why: "S₁ 断开，电路中只有压力传感器，压力传感器两端的电压等于电源电压 18V。" }, { title: "查图乙", work: ["图乙纵轴 $60\\,\\Omega$ 处，图线对应的横轴是 $F=600\\,\\text{N}$"] }],
  scoring: ["得分点：求出 $R_{\\text{P}}=60\\,\\Omega$；由图乙读出 600N。"],
  pitfalls: ["图乙横轴每格 150N，纵轴每格 20Ω，读之前先看清每格是多少。"] },
"24(2)": { answer: "27J", knowledge: [{ name: "电能", content: "$W=UIt$，消耗的电能等于电压、电流、通电时间的乘积，时间用秒，结果是焦耳。" }],
  steps: [{ title: "代入公式", work: ["$W=UIt=18\\,\\text{V}\\times0.3\\,\\text{A}\\times5\\,\\text{s}=27\\,\\text{J}$"], why: "电源电压、电流、时间都已知，求整个电路消耗的电能，直接用这个公式。" }],
  check: "用 $W=I^2R_{\\text{P}}t=(0.3\\,\\text{A})^2\\times60\\,\\Omega\\times5\\,\\text{s}=27\\,\\text{J}$，结果相同。" },
"24(3)": { answer: "2.16W", knowledge: [{ name: "并联电路的特点", content: "各支路两端的电压都等于电源电压；干路电流等于各支路电流之和。" }, { name: "电功率", content: "$P=UI$，求哪个电阻的功率，就用那个电阻两端的电压和通过它的电流。" }],
  idea: "S、S₁ 都闭合时，$R_0$ 与 $R_{\\text{P}}$ 并联，$R_0$ 两端的电压等于电源电压 18V，还缺通过 $R_0$ 的电流。电流表测的是干路电流 0.3A，减去通过 $R_{\\text{P}}$ 的电流，就是通过 $R_0$ 的电流。",
  figures: [{ svg: figPar, caption: "S、S₁ 都闭合时，$R_0$ 与 $R_{\\text{P}}$ 并联，电流表测干路电流", legend: [{ color: "#e11d48", style: "solid", label: "通过 $R_0$ 的电流 0.12A" }, { color: "#2563eb", style: "solid", label: "通过 $R_{\\text{P}}$ 的电流 0.18A" }] }],
  steps: [{ title: "查图乙", work: ["图乙横轴 $300\\,\\text{N}$ 处，图线对应的纵轴是 $R_{\\text{P}}'=100\\,\\Omega$"], why: "握力变了，压力传感器的阻值也变了，要重新读图。" }, { title: "求通过 $R_{\\text{P}}$ 的电流", work: ["$I_{\\text{P}}=\\dfrac{U}{R_{\\text{P}}'}=\\dfrac{18\\,\\text{V}}{100\\,\\Omega}=0.18\\,\\text{A}$"] }, { title: "求通过 $R_0$ 的电流", work: ["$I_0=I-I_{\\text{P}}=0.3\\,\\text{A}-0.18\\,\\text{A}=0.12\\,\\text{A}$"], why: "并联电路，干路电流等于各支路电流之和。" }, { title: "求 $R_0$ 的电功率", work: ["$P_0=UI_0=18\\,\\text{V}\\times0.12\\,\\text{A}=2.16\\,\\text{W}$"] }],
  check: "$R_0=\\dfrac{18\\,\\text{V}}{0.12\\,\\text{A}}=150\\,\\Omega$，$P_0=\\dfrac{U^2}{R_0}=\\dfrac{(18\\,\\text{V})^2}{150\\,\\Omega}=2.16\\,\\text{W}$。",
  scoring: ["得分点：读出 100Ω；求出 $I_{\\text{P}}=0.18\\,\\text{A}$；求出 $I_0=0.12\\,\\text{A}$；求出 $P_0=2.16\\,\\text{W}$。"],
  pitfalls: ["$18\\,\\text{V}\\times0.3\\,\\text{A}=5.4\\,\\text{W}$ 是整个电路的功率，不是 $R_0$ 的。", "沿用第（1）问的 60Ω。这一问的握力是 300N，$R_{\\text{P}}$ 是 100Ω。"],
  summary: "电流表的示数一样，电路可能不一样。每一问先看开关，弄清哪些电阻接入了、怎样连接。" },
"25(1)": { answer: "①电压表“15”接线柱接定值电阻右端；②电流表“−”接线柱接滑动变阻器上方金属杆的接线柱（左、右两端都可以）。", knowledge: [{ name: "电表和滑动变阻器的连接", content: "电压表并联，电流表串联，电流都从“正”接线柱流入；滑动变阻器接“一上一下”两个接线柱。" }],
  idea: "先找哪些接线柱还空着：电压表的正接线柱、电流表的“−”接线柱、变阻器上面的接线柱。正好补两根线。",
  figures: [{ svg: figWire, caption: "黑线是原图已有的，红线是要补的两根", legend: [{ color: "#e11d48", style: "solid", label: "①电压表“15”到定值电阻右端；②电流表“−”到变阻器金属杆" }] }],
  steps: [{ title: "选电压表量程", work: ["实验要让定值电阻两端是 9.0V，大于 3V，选 0～15V，用“15”接线柱。"] }, { title: "接电压表", work: ["电压表“−”已接在定值电阻左端，“15”接到定值电阻**右端**。"], why: "电流从电源正极出来，经电流表、变阻器，从定值电阻右端流入，所以右端接电压表的正接线柱。" }, { title: "接变阻器", work: ["变阻器左下接线柱已经用了，再把电流表“−”接到上方金属杆的任意一端。"] }],
  scoring: ["得分点：电压表选“15”并与定值电阻并联；电流表“−”与变阻器上方接线柱相连；导线不交叉，接到接线柱上。"],
  pitfalls: ["电压表接到“3”。9.0V 超过量程，会损坏电压表。", "把电流表接到变阻器右下接线柱。两根线都接下面的接线柱，接入的是整根电阻丝，滑片怎样移动，变阻器接入的电阻都不变。"] },
"25(2)": { answer: "1.8（写 1.80 也对）", knowledge: [{ name: "电流表的读数", content: "先看接的是哪个量程，再看每小格是多少，最后数格子。" }],
  steps: [{ title: "看量程", work: ["图乙接的是“−”和“3”，量程 0～3A，每小格 0.1A。"] }, { title: "数格子", work: ["指针在 1 的右边第 8 小格：$1\\,\\text{A}+8\\times0.1\\,\\text{A}=1.8\\,\\text{A}$"] }],
  check: "$I=\\dfrac{U}{R}=\\dfrac{9.0\\,\\text{V}}{5\\,\\Omega}=1.8\\,\\text{A}$，与读数一致。",
  pitfalls: ["读成下排的 0.36A。下排是 0～0.6A 量程，图中没有接“0.6”。"] },
"25(3)": { answer: "当导体两端的电压一定时，通过导体的电流与导体的电阻成反比。", knowledge: [{ name: "控制变量法", content: "研究电流与电阻的关系，要改变电阻，保持电阻两端的电压不变。" }],
  idea: "看每一组 $R$ 与 $I$ 的乘积是不是一样。",
  steps: [{ title: "算乘积", work: ["电阻（Ω）乘电流（A）：$5\\times1.8=10\\times0.90=15\\times0.60=30\\times0.30=9.0$，四组都是 9.0V，正好等于电压表的示数。"], why: "乘积相同，说明电流与电阻成反比。例如电阻从 5Ω 变成 10Ω，变为 2 倍，电流从 1.8A 变成 0.90A，变为一半。" }, { title: "找前提", work: ["每次都调到电压表示数为 9.0V，所以前提是“电压一定”。"], why: "换上更大的定值电阻后，定值电阻分到的电压会变大，要把变阻器接入的电阻也调大，让定值电阻两端的电压回到 9.0V。" }],
  scoring: ["得分点：写出前提“导体两端电压一定时”；写出“电流与电阻成反比”。"],
  pitfalls: ["写成“电阻与电流成反比”。电阻是导体自己的性质，不会因为电流变化而变化，电流要放在前面。", "漏写“电压一定时”。"] },
"26(1)": { answer: "粗糙", knowledge: [{ name: "漫反射", content: "粗糙的表面把光反射到各个方向，从不同位置都能看到。" }], idea: "光屏要让光的径迹显示出来。粗糙的光屏发生漫反射，坐在哪里都能看清；光滑的光屏发生镜面反射，只有特定方向能看到。" },
"26(2)": { answer: "同一平面内", knowledge: [{ name: "光的反射定律", content: "反射光线、入射光线和法线在同一平面内；反射光线、入射光线分别位于法线两侧；反射角等于入射角。" }],
  idea: "法线是过入射点 $O$、垂直于镜面的线，这里就是 $OO'$。半个光屏向后折后，不再与入射光线、法线 $OO'$ 在同一平面内，折后的半个光屏上就没有反射光线。光屏平放时有，折开就没有，说明反射光线与入射光线、法线在同一平面内。",
  pitfalls: ["光屏向后折，反射光线并没有消失，只是不落在光屏上了。", "写“同一平面内”，不要写成“同一直线上”。"] },
"26(3)": { answer: "AB", knowledge: [{ name: "由数据得出反射角等于入射角", content: "没有量角器，也可以用长度相等推出角相等。" }],
  idea: "$OO'$ 是光屏的对称轴，所以 $Ob=Oc$。表中五次都是 $l_1=l_2$，也就是 $eb=fc$。直角三角形 $ebO$ 和 $fcO$ 的两条直角边分别相等，两个三角形全等，$\\angle eOb=\\angle fOc$。入射角、反射角分别等于 90° 减去这两个角，所以也相等。",
  figures: [{ svg: figEq, caption: "两个直角三角形全等，$\\angle eOb=\\angle fOc$，所以入射角 $i$ 和反射角 $r$ 也相等", legend: [{ color: "#2563eb", style: "solid", label: "入射光线和 $l_1$" }, { color: "#e11d48", style: "solid", label: "反射光线和 $l_2$" }] }],
  options: [{ key: "A", correct: true, reason: "由现象看出：入射光线在法线 $OO'$ 右侧，反射光线在左侧。" }, { key: "B", correct: true, reason: "由数据看出：每次 $l_1=l_2$，两个直角三角形全等，所以反射角等于入射角。" }, { key: "C", correct: false, reason: "这句话本身对，但本实验没有验证。要验证，应让光沿 $fO$ 射向 $O$ 点，看反射光是否沿 $Oe$ 射出。" }],
  pitfalls: ["题目问的是“根据以上实验现象和数据”能得出什么，不是问哪句话正确。C 没有对应的操作，不能选。"] },
"26(4)": { answer: "B", knowledge: [{ name: "光的反射定律的应用", content: "两面镜子互相垂直时，光经两次反射后，与原来的入射光平行，方向相反。" }],
  idea: "先画出经 M 反射的光，再在每个选项里画经 N 反射的光，看经 N 反射的光与激光笔发出的光是否平行。",
  figures: [{ svg: figCorner, caption: "N 垂直于 M 时，两次反射后的光与入射光平行", legend: [{ color: "#2563eb", style: "solid", label: "激光笔发出的光" }, { color: "#e11d48", style: "solid", label: "经 N 反射后的光" }] }],
  steps: [{ title: "在 M 上反射", work: ["入射光与 M 的夹角是 $\\alpha$，反射光与 M 的夹角也是 $\\alpha$。"], why: "反射角等于入射角，90° 分别减去这两个角，结果也相等。" }, { title: "在 N 上反射", work: ["N 竖直，N 的法线水平，与 M 平行。射向 N 的光与 M 的夹角是 $\\alpha$，与 N 的法线的夹角也是 $\\alpha$，所以在 N 上的入射角是 $\\alpha$，反射角也是 $\\alpha$。"] }, { title: "比较方向", work: ["经 N 反射后的光与水平方向的夹角是 $\\alpha$，向右上方射出；入射光与水平方向的夹角也是 $\\alpha$，从右上方射来。两条光线平行。"] }],
  options: [{ key: "A", correct: false, reason: "N 的上端向左歪，镜面朝上偏，经 N 反射后的光比入射光更陡，两条光线不平行。" }, { key: "B", correct: true, reason: "N 与 M 垂直，经 N 反射后的光与激光笔发出的光平行。" }, { key: "C", correct: false, reason: "N 的上端向右歪，镜面朝下偏，经 N 反射后的光比入射光更平，两条光线不平行。" }],
  summary: "两面互相垂直的镜子，能把光沿原来的方向送回去。自行车尾灯里有许多互相垂直的反射面，也是这个道理。" },
"27(1)": { answer: "右", knowledge: [{ name: "杠杆的调平", content: "挂钩码前调节平衡螺母，使杠杆在水平位置平衡。哪端高，平衡螺母就向哪端调。" }],
  idea: "图甲左端低、右端高，说明左边偏重。把螺母向右移，左边就轻一些。左端的螺母和右端的螺母，移动方向相同，都是向右。",
  pitfalls: ["以为调的是左端的螺母，就要向左调。向左调，左端会更低。"],
  summary: "杠杆在水平位置平衡时，力臂正好在杠杆上，长度可以直接从杠杆的刻度上读出来。" },
"27(2a)": { answer: "反比", knowledge: [{ name: "反比关系", content: "两个量的乘积不变，一个变为几倍，另一个就变为几分之一。" }],
  idea: "第 1、2、3 次，动力都是 0.5N，动力臂都是 20.0cm。只看阻力和阻力臂怎样变。",
  steps: [{ title: "找规律", work: ["阻力：0.5N → 1.0N → 2.0N，每次变为 2 倍", "阻力臂：20.0cm → 10.0cm → 5.0cm，每次变为一半"] }, { title: "算乘积", work: ["阻力（N）乘阻力臂（cm）：$0.5\\times20.0=1.0\\times10.0=2.0\\times5.0=10$，三次都是 $10\\,\\text{N}\\cdot\\text{cm}$，乘积不变，成反比。"] }],
  pitfalls: ["一个变大、一个变小，还不能说一定成反比，要看乘积是否不变。"] },
"27(2b)": { answer: "$F_1l_1=F_2l_2$", knowledge: [{ name: "杠杆的平衡条件", content: "动力 × 动力臂 = 阻力 × 阻力臂。" }],
  idea: "把每次实验的 $F_1l_1$ 和 $F_2l_2$ 都算出来比较。第 1～3 次两边都是 $10\\,\\text{N}\\cdot\\text{cm}$，第 4～6 次两边都是 $15\\,\\text{N}\\cdot\\text{cm}$。六次都相等，结论才可靠。",
  pitfalls: ["题目要求用字母表示，不要只写文字。"] },
"27(3)": { answer: "越小", knowledge: [{ name: "杠杆平衡条件的应用", content: "一侧的力和力臂不变时，另一侧的力与力臂成反比。" }],
  idea: "左侧钩码和位置都不变，$F_1l_1$ 是定值。右侧离 $O$ 点越远，力臂越大，需要的力就越小，对应的质量也越小。",
  steps: [{ title: "列平衡式", work: ["$F_1l_1=F_2l_2$，钩码和物体对杠杆的拉力都等于各自的重力 $mg$，等式两边都有 $g$，约去后得 $50\\,\\text{g}\\times40\\,\\text{cm}=m\\,l$"], why: "$m$ 是待测物体的质量，$l$ 是物体的悬挂点到 $O$ 点的距离。" }, { title: "求 $m$", work: ["$m=\\dfrac{2000\\,\\text{g}\\cdot\\text{cm}}{l}$，$l$ 越大，$m$ 越小。"] }],
  check: "$l=10\\,\\text{cm}$ 时标 200g，$l=20\\,\\text{cm}$ 时标 100g，$l=40\\,\\text{cm}$ 时标 50g，越远越小。",
  pitfalls: ["不要套用普通刻度尺的经验。这里离 $O$ 点越近，标的数反而越大，刻度也不均匀。"] },
"27(4)": { answer: "2", knowledge: [{ name: "杠杆平衡条件的应用", content: "从对照的两把尺上读出一组力臂和质量，代入平衡条件。" }],
  steps: [{ title: "从图丁读一组数据", work: ["原刻度尺左侧 40cm 处，质量刻度尺标的是 400g。"], why: "意思是钩码挂在左侧 40cm 时，右侧 10cm 处的物体是 400g。" }, { title: "列平衡式", work: ["设钩码的总质量是 $m_{\\text{码}}$，两边的 $g$ 约去后：$m_{\\text{码}}\\times40\\,\\text{cm}=400\\,\\text{g}\\times10\\,\\text{cm}$，得 $m_{\\text{码}}=100\\,\\text{g}$"] }, { title: "求个数", work: ["$n=\\dfrac{100\\,\\text{g}}{50\\,\\text{g}}=2$"], why: "题目给了每个钩码的质量是 50g。" }],
  check: "换一组：10cm 处标 100g，$100\\,\\text{g}\\times10\\,\\text{cm}=100\\,\\text{g}\\times10\\,\\text{cm}$，也成立。",
  pitfalls: ["图丙虚线框里只画了一个钩码，题目说的是“固定数量”，个数要算，不能看图数。"] },
"27(5)": { answer: "图乙方案能测量。矿泉水的质量 $m=\\dfrac{G}{g}=\\dfrac{5\\,\\text{N}}{10\\,\\text{N/kg}}=0.5\\,\\text{kg}=500\\,\\text{g}$。图丙方案最大只能测 400g，小于 500g，不能测；图乙方案中 $0.5\\,\\text{N}\\times40\\,\\text{cm}=5\\,\\text{N}\\times l$，$l=4\\,\\text{cm}$，在杠杆右侧 0～40cm 的刻度范围内，能测。",
  knowledge: [{ name: "用杠杆平衡条件判断能不能测", content: "算出平衡时需要的力臂，看它在不在杠杆的刻度范围内。" }],
  idea: "先把 5N 换成质量，再分别看两种方案：图丙看最大刻度，图乙算要挂在哪里。",
  figures: [{ svg: figLever, caption: "图乙方案：矿泉水挂在右侧 4cm 处，杠杆平衡", legend: [{ color: "#e11d48", style: "solid", label: "钩码一侧：$0.5\\,\\text{N}\\times40\\,\\text{cm}=20\\,\\text{N}\\cdot\\text{cm}$" }, { color: "#2563eb", style: "solid", label: "矿泉水一侧：$5\\,\\text{N}\\times4\\,\\text{cm}=20\\,\\text{N}\\cdot\\text{cm}$" }] }],
  steps: [{ title: "求矿泉水的质量", work: ["$m=\\dfrac{G}{g}=\\dfrac{5\\,\\text{N}}{10\\,\\text{N/kg}}=0.5\\,\\text{kg}=500\\,\\text{g}$"] }, { title: "看图丙方案", work: ["质量刻度尺最大是 400g，$500\\,\\text{g}>400\\,\\text{g}$，不能测。", "也可以算力臂：2 个钩码重 1N，要挂在左侧 $\\dfrac{5\\,\\text{N}\\times10\\,\\text{cm}}{1\\,\\text{N}}=50\\,\\text{cm}$ 处才能平衡，超出了左侧刻度的 40cm。"] }, { title: "看图乙方案", work: ["1 个钩码重 $0.05\\,\\text{kg}\\times10\\,\\text{N/kg}=0.5\\,\\text{N}$", "由 $F_1l_1=F_2l_2$，矿泉水要挂在右侧 $l=\\dfrac{0.5\\,\\text{N}\\times40\\,\\text{cm}}{5\\,\\text{N}}=4\\,\\text{cm}$ 处，在刻度范围内，能测。"] }],
  scoring: ["得分点：选图乙方案；用 400g < 500g 说明图丙不能测；算出 4cm 说明图乙能测。"],
  pitfalls: ["只写“图乙的量程大”。题目要求用**数据**说明，500g、400g、4cm 都要写出来。", "只说明图丙不能测，没有说明图乙为什么能测。"] }
} };
})();
