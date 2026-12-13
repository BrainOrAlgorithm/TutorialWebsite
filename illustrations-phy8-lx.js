/**
 * 泉城学库 PRO · 2026年11月济南市历下区八年级期中物理真题 1:1 全彩护眼矢量图示库（30幅）
 * 严格遵循原卷每一处刻度、箭头、角度、标号与官方参考作图标准，零影印、零模糊
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function wrap(w, h, inner) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="2026.11历下八上期中物理1:1全彩矢量图">${inner}</svg>`;
  }

  // Q1: 《天工开物》“拖耙”情景（牛向左牵引木耙，农夫立于耙上持鞭）
  I["phy8-lx-q1"] = wrap(340, 200, `
    <rect width="340" height="200" rx="14" fill="#fefce8" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 远山与稻田地平线 -->
    <path d="M 16,138 Q 95,118 180,132 T 324,134 L 324,186 L 16,186 Z" fill="#ecfccb"/>
    <path d="M 16,144 L 324,144" stroke="#84cc16" stroke-width="1.5" stroke-dasharray="6 4"/>
    <!-- 田埂与树 -->
    <rect x="274" y="96" width="8" height="44" fill="#92400e"/>
    <circle cx="278" cy="82" r="20" fill="#4ade80" stroke="#15803d" stroke-width="1.6"/>
    <circle cx="294" cy="90" r="14" fill="#22c55e" stroke="#15803d" stroke-width="1.4"/>
    <!-- 耕牛（朝左行进） -->
    <g stroke="#451a03" stroke-width="1.8" stroke-linejoin="round">
      <ellipse cx="106" cy="116" rx="34" ry="20" fill="#a16207"/>
      <ellipse cx="68" cy="108" rx="14" ry="11" fill="#92400e"/>
      <path d="M 60,99 Q 52,88 64,92" fill="none" stroke="#fef3c7" stroke-width="2.5"/>
      <path d="M 70,98 Q 74,88 80,94" fill="none" stroke="#fef3c7" stroke-width="2.5"/>
      <line x1="84" y1="132" x2="80" y2="156" stroke-width="3"/>
      <line x1="96" y1="134" x2="96" y2="156" stroke-width="3"/>
      <line x1="122" y1="134" x2="118" y2="156" stroke-width="3"/>
      <line x1="134" y1="132" x2="138" y2="156" stroke-width="3"/>
      <path d="M 140,114 Q 150,122 146,136" fill="none" stroke-width="1.8"/>
    </g>
    <!-- 牵引绳索与木耙 -->
    <line x1="128" y1="108" x2="196" y2="144" stroke="#78350f" stroke-width="2"/>
    <line x1="128" y1="120" x2="196" y2="152" stroke="#78350f" stroke-width="2"/>
    <!-- 木耙结构 -->
    <rect x="192" y="140" width="66" height="10" rx="3" fill="#b45309" stroke="#78350f" stroke-width="1.8"/>
    <g stroke="#78350f" stroke-width="2.4">
      <line x1="202" y1="150" x2="202" y2="164"/><line x1="214" y1="150" x2="214" y2="164"/>
      <line x1="226" y1="150" x2="226" y2="164"/><line x1="238" y1="150" x2="238" y2="164"/>
      <line x1="250" y1="150" x2="250" y2="164"/>
    </g>
    <!-- 站立在耙上的农夫（手持牛鞭） -->
    <circle cx="222" cy="64" r="9" fill="#fed7aa" stroke="#9a3412" stroke-width="1.5"/>
    <path d="M 206,58 L 222,46 L 238,58 Z" fill="#fde047" stroke="#a16207" stroke-width="1.5"/>
    <path d="M 212,74 L 232,74 L 236,110 L 208,110 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.6"/>
    <line x1="216" y1="110" x2="212" y2="140" stroke="#1e3a8a" stroke-width="4" stroke-linecap="round"/>
    <line x1="228" y1="110" x2="234" y2="140" stroke="#1e3a8a" stroke-width="4" stroke-linecap="round"/>
    <path d="M 212,82 L 192,90 L 176,72" fill="none" stroke="#9a3412" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M 176,72 Q 154,60 134,84" fill="none" stroke="#78350f" stroke-width="1.6" stroke-dasharray="3 2"/>
    <!-- 标引线“耙”与行进箭头 -->
    <line x1="258" y1="146" x2="288" y2="156" stroke="#b91c1c" stroke-width="1.5"/>
    <text x="292" y="161" font-family="Microsoft YaHei, sans-serif" font-size="14" font-weight="800" fill="#b91c1c">耙</text>
    <path d="M 76,50 L 38,50 M 46,44 L 38,50 L 46,56" fill="none" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round"/>
    <text x="58" y="42" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#0369a1">前行方向</text>
    <text x="170" y="188" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#64748b">1 题图 · 《天工开物》拖耙</text>
  `);

  // Q2: 人体长度估测“一庹”（两臂水平伸直，头顶上方双箭头）
  I["phy8-lx-q2"] = wrap(340, 200, `
    <rect width="340" height="200" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 顶部“一庹”测量双箭头 -->
    <line x1="46" y1="38" x2="46" y2="94" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
    <line x1="294" y1="38" x2="294" y2="94" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
    <line x1="48" y1="44" x2="292" y2="44" stroke="#e11d48" stroke-width="2.2"/>
    <path d="M 56,39 L 47,44 L 56,49" fill="none" stroke="#e11d48" stroke-width="2.2"/>
    <path d="M 284,39 L 293,44 L 284,49" fill="none" stroke="#e11d48" stroke-width="2.2"/>
    <rect x="86" y="20" width="54" height="20" rx="6" fill="#ffe4e6"/>
    <text x="113" y="34" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#be123c">一庹</text>
    <!-- 正面站立伸臂人物 -->
    <circle cx="170" cy="68" r="14" fill="#fed7aa" stroke="#9a3412" stroke-width="1.8"/>
    <circle cx="165" cy="66" r="1.6" fill="#0f172a"/><circle cx="175" cy="66" r="1.6" fill="#0f172a"/>
    <path d="M 166,73 Q 170,76 174,73" fill="none" stroke="#9a3412" stroke-width="1.4"/>
    <!-- 躯干与水平双臂 -->
    <path d="M 148,88 L 192,88 L 186,132 L 154,132 Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.8" stroke-linejoin="round"/>
    <rect x="58" y="88" width="90" height="11" rx="5" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/>
    <rect x="192" y="88" width="90" height="11" rx="5" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/>
    <!-- 左右手掌与中指尖 -->
    <circle cx="52" cy="93.5" r="6" fill="#fed7aa" stroke="#9a3412" stroke-width="1.4"/>
    <circle cx="288" cy="93.5" r="6" fill="#fed7aa" stroke="#9a3412" stroke-width="1.4"/>
    <!-- 双腿 -->
    <rect x="155" y="132" width="12" height="42" rx="4" fill="#334155"/>
    <rect x="173" y="132" width="12" height="42" rx="4" fill="#334155"/>
    <line x1="120" y1="175" x2="220" y2="175" stroke="#cbd5e1" stroke-width="2"/>
    <text x="170" y="191" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#64748b">2 题图 · 两手中指指尖距离</text>
  `);

  // Q5 四选项：不透明厚刻度尺测木块长度（A下边缘刻度 / B未对齐0 / C完全正确 / D斜放）
  function rulerBlock(mode) {
    let rulerSvg = "";
    if (mode === "A") {
      // 刻度线在下边缘（远离木块上棱）
      rulerSvg = `
        <rect x="38" y="84" width="196" height="32" rx="3" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>
        <g stroke="#78350f" stroke-width="1.2">
          <line x1="56" y1="116" x2="56" y2="104"/><line x1="80" y1="116" x2="80" y2="108"/>
          <line x1="104" y1="116" x2="104" y2="104"/><line x1="128" y1="116" x2="128" y2="108"/>
          <line x1="152" y1="116" x2="152" y2="104"/><line x1="176" y1="116" x2="176" y2="108"/>
          <line x1="200" y1="116" x2="200" y2="104"/>
        </g>
        <g font-family="Arial, sans-serif" font-size="10.5" font-weight="700" fill="#78350f" text-anchor="middle">
          <text x="56" y="100">0</text><text x="104" y="100">1</text><text x="152" y="100">2</text><text x="200" y="100">3</text>
        </g>
        <text x="130" y="136" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#b91c1c">刻度面远离木块</text>
      `;
    } else if (mode === "B") {
      // 刻度线紧贴上缘，但 0 刻线未对齐木块左端（偏右）
      rulerSvg = `
        <rect x="44" y="84" width="196" height="32" rx="3" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>
        <g stroke="#78350f" stroke-width="1.2">
          <line x1="74" y1="84" x2="74" y2="96"/><line x1="98" y1="84" x2="98" y2="92"/>
          <line x1="122" y1="84" x2="122" y2="96"/><line x1="146" y1="84" x2="146" y2="92"/>
          <line x1="170" y1="84" x2="170" y2="96"/><line x1="194" y1="84" x2="194" y2="92"/>
          <line x1="218" y1="84" x2="218" y2="96"/>
        </g>
        <g font-family="Arial, sans-serif" font-size="10.5" font-weight="700" fill="#78350f" text-anchor="middle">
          <text x="74" y="110">0</text><text x="122" y="110">1</text><text x="170" y="110">2</text><text x="218" y="110">3</text>
        </g>
        <line x1="56" y1="42" x2="56" y2="118" stroke="#ef4444" stroke-width="1.3" stroke-dasharray="3 2"/>
        <text x="130" y="136" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#b91c1c">零刻线未对齐左端</text>
      `;
    } else if (mode === "C") {
      // 刻度线在上边缘紧贴木块，0 刻线精确对齐左棱
      rulerSvg = `
        <rect x="38" y="84" width="196" height="32" rx="3" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>
        <g stroke="#78350f" stroke-width="1.2">
          <line x1="56" y1="84" x2="56" y2="96"/><line x1="80" y1="84" x2="80" y2="92"/>
          <line x1="104" y1="84" x2="104" y2="96"/><line x1="128" y1="84" x2="128" y2="92"/>
          <line x1="152" y1="84" x2="152" y2="96"/><line x1="176" y1="84" x2="176" y2="92"/>
          <line x1="200" y1="84" x2="200" y2="96"/>
        </g>
        <g font-family="Arial, sans-serif" font-size="10.5" font-weight="700" fill="#78350f" text-anchor="middle">
          <text x="56" y="110">0</text><text x="104" y="110">1</text><text x="152" y="110">2</text><text x="200" y="110">3</text>
        </g>
        <text x="130" y="136" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#15803d">紧贴刻度面 + 对齐 0</text>
      `;
    } else {
      // D: 刻度尺斜放
      rulerSvg = `
        <g transform="rotate(-11 130 96)">
          <rect x="36" y="82" width="196" height="30" rx="3" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>
          <g stroke="#78350f" stroke-width="1.2">
            <line x1="56" y1="82" x2="56" y2="94"/><line x1="104" y1="82" x2="104" y2="94"/>
            <line x1="152" y1="82" x2="152" y2="94"/><line x1="200" y1="82" x2="200" y2="94"/>
          </g>
          <g font-family="Arial, sans-serif" font-size="10.5" font-weight="700" fill="#78350f" text-anchor="middle">
            <text x="56" y="106">0</text><text x="104" y="106">1</text><text x="152" y="106">2</text><text x="200" y="106">3</text>
          </g>
        </g>
        <text x="130" y="136" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#b91c1c">刻度尺倾斜放置</text>
      `;
    }
    return wrap(260, 148, `
      <rect width="260" height="148" rx="12" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
      <!-- 立体木块 -->
      <polygon points="56,46 72,34 192,34 176,46" fill="#fed7aa" stroke="#9a3412" stroke-width="1.6"/>
      <polygon points="176,46 192,34 192,72 176,84" fill="#ea580c" stroke="#9a3412" stroke-width="1.6"/>
      <rect x="56" y="46" width="120" height="38" fill="#fdba74" stroke="#9a3412" stroke-width="1.8"/>
      <text x="116" y="69" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#7c2d12">木块</text>
      ${rulerSvg}
    `);
  }
  I["phy8-lx-q5-a"] = rulerBlock("A");
  I["phy8-lx-q5-b"] = rulerBlock("B");
  I["phy8-lx-q5-c"] = rulerBlock("C");
  I["phy8-lx-q5-d"] = rulerBlock("D");

  // Q7: 高速公路夜间反光轮廓标（反射车辆灯光）
  I["phy8-lx-q7"] = wrap(340, 185, `
    <rect width="340" height="185" rx="14" fill="#0f172a"/>
    <path d="M 30,170 Q 130,96 225,52 L 320,52 Q 250,115 205,170 Z" fill="#334155"/>
    <path d="M 118,170 Q 186,108 268,54" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-dasharray="10 8"/>
    <!-- 道路两侧发光反光轮廓标 -->
    <g fill="#facc15" stroke="#fef08a" stroke-width="1.4">
      <circle cx="52" cy="154" r="5.5"/><circle cx="92" cy="126" r="4.8"/><circle cx="132" cy="100" r="4.2"/>
      <circle cx="170" cy="78" r="3.6"/><circle cx="206" cy="60" r="3"/>
    </g>
    <g fill="#fb923c" stroke="#fed7aa" stroke-width="1.4">
      <circle cx="222" cy="152" r="5.5"/><circle cx="246" cy="122" r="4.6"/><circle cx="272" cy="96" r="4"/>
      <circle cx="298" cy="72" r="3.4"/>
    </g>
    <text x="170" y="28" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#fef08a">高速公路道路反光轮廓标（反射车灯）</text>
  `);

  // Q8: 真空罩抽气实验（吊挂音乐盒 + 向外抽气 + 进气阀）
  I["phy8-lx-q8"] = wrap(320, 215, `
    <rect width="320" height="215" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 玻璃罩 -->
    <path d="M 92,150 L 92,76 A 68,56 0 0 1 228,76 L 228,150 Z" fill="#e0f2fe" fill-opacity="0.48" stroke="#0284c7" stroke-width="2.4"/>
    <circle cx="160" cy="16" r="7" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
    <!-- 细线悬吊音乐盒 -->
    <line x1="160" y1="23" x2="160" y2="78" stroke="#334155" stroke-width="1.8"/>
    <rect x="134" y="78" width="52" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <text x="160" y="104" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#b45309">音乐盒</text>
    <!-- 声波小弧 -->
    <path d="M 122,92 Q 116,100 122,108 M 198,92 Q 204,100 198,108" fill="none" stroke="#f59e0b" stroke-width="1.8"/>
    <!-- 底座与抽气管 -->
    <rect x="74" y="150" width="172" height="12" rx="4" fill="#94a3b8" stroke="#334155" stroke-width="1.8"/>
    <path d="M 160,162 L 160,182 M 72,182 L 246,182" fill="none" stroke="#475569" stroke-width="4"/>
    <!-- 向左抽气箭头 -->
    <path d="M 118,196 L 68,196 M 76,191 L 68,196 L 76,201" fill="none" stroke="#dc2626" stroke-width="2"/>
    <text x="94" y="176" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#dc2626">向外抽气</text>
    <!-- 右侧进气阀 -->
    <rect x="206" y="172" width="14" height="20" rx="2" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.5"/>
    <line x1="200" y1="168" x2="226" y2="168" stroke="#1e3a8a" stroke-width="2.8"/>
    <text x="256" y="198" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#1d4ed8">进气阀</text>
  `);

  // Q9 四选项：窗户玻璃室内外明暗（室外 | 玻璃 | 室内）
  function windowOption(outLight, inLight, label) {
    const outFill = outLight ? "#fef9c3" : "#1e293b";
    const outText = outLight ? "#a16207" : "#e2e8f0";
    const inFill = inLight ? "#fef9c3" : "#1e293b";
    const inText = inLight ? "#a16207" : "#e2e8f0";
    return wrap(240, 128, `
      <rect width="240" height="128" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
      <rect x="10" y="12" width="106" height="104" rx="8" fill="${outFill}" stroke="#94a3b8" stroke-width="1.2"/>
      <rect x="124" y="12" width="106" height="104" rx="8" fill="${inFill}" stroke="#94a3b8" stroke-width="1.2"/>
      <!-- 玻璃竖线 -->
      <line x1="120" y1="8" x2="120" y2="120" stroke="#0284c7" stroke-width="5"/>
      <text x="63" y="48" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="${outText}">室外</text>
      <text x="63" y="82" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="20" font-weight="900" fill="${outText}">${outLight ? "亮 ☀" : "暗 🌙"}</text>
      <text x="177" y="48" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="${inText}">室内</text>
      <text x="177" y="82" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="20" font-weight="900" fill="${inText}">${inLight ? "亮 💡" : "暗"}</text>
      <rect x="96" y="100" width="48" height="18" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1"/>
      <text x="120" y="113" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800" fill="#0369a1">玻璃</text>
    `);
  }
  I["phy8-lx-q9-a"] = windowOption(true, false, "A");
  I["phy8-lx-q9-b"] = windowOption(false, true, "B");
  I["phy8-lx-q9-c"] = windowOption(false, false, "C");
  I["phy8-lx-q9-d"] = windowOption(true, true, "D");

  // Q10: 平面镜成像实验（白纸 + 竖直玻璃板 + 支架 + 点燃蜡烛A + 未点燃蜡烛B）
  I["phy8-lx-q10"] = wrap(360, 210, `
    <rect width="360" height="210" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 桌面与白纸 -->
    <polygon points="36,162 110,98 326,98 256,162" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.8"/>
    <text x="80" y="152" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#475569">白纸</text>
    <!-- 透明玻璃板与两侧支架 -->
    <polygon points="154,140 212,92 212,24 154,72" fill="#bae6fd" fill-opacity="0.48" stroke="#0284c7" stroke-width="2.2"/>
    <polygon points="146,144 162,144 154,126" fill="#64748b"/>
    <polygon points="204,96 220,96 212,78" fill="#64748b"/>
    <text x="186" y="24" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0369a1">玻璃板</text>
    <text x="234" y="96" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#475569">支架</text>
    <!-- 蜡烛 A（点燃） -->
    <rect x="112" y="96" width="14" height="42" rx="2" fill="#fb7185" stroke="#be123c" stroke-width="1.5"/>
    <path d="M 119,94 Q 112,82 119,70 Q 126,82 119,94 Z" fill="#facc15" stroke="#ea580c" stroke-width="1.4"/>
    <text x="92" y="128" text-anchor="end" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#be123c">蜡烛 A</text>
    <!-- 蜡烛 B（未点燃，与虚像重合） -->
    <rect x="232" y="96" width="14" height="42" rx="2" fill="#fda4af" stroke="#9f1239" stroke-width="1.5"/>
    <path d="M 239,94 Q 232,82 239,70 Q 246,82 239,94 Z" fill="#fef08a" fill-opacity="0.55" stroke="#ea580c" stroke-width="1.3" stroke-dasharray="3 2"/>
    <text x="256" y="128" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f766e">蜡烛 B</text>
    <!-- 对称虚线连线与直角 -->
    <line x1="126" y1="136" x2="232" y2="136" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="5 3"/>
    <text x="180" y="192" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#64748b">10 题图 · 探究平面镜成像特点</text>
  `);

  // Q11: 声现象四联图（甲水母耳 / 乙超声波加湿器 / 丙扬声器吹烛焰 / 丁超声探伤）
  I["phy8-lx-q11"] = wrap(620, 175, `
    <rect width="620" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 甲：水母耳风暴警报仪 -->
    <rect x="10" y="10" width="144" height="155" rx="10" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.4"/>
    <path d="M 60,44 C 60,26 104,26 104,44 C 104,54 92,58 82,58 C 72,58 60,54 60,44 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.8"/>
    <rect x="64" y="64" width="36" height="28" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>
    <path d="M 70,78 Q 76,70 82,78 T 94,78" fill="none" stroke="#16a34a" stroke-width="1.8"/>
    <line x1="82" y1="92" x2="56" y2="136" stroke="#334155" stroke-width="2.4"/>
    <line x1="82" y1="92" x2="82" y2="138" stroke="#334155" stroke-width="2.4"/>
    <line x1="82" y1="92" x2="108" y2="136" stroke="#334155" stroke-width="2.4"/>
    <text x="82" y="156" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0369a1">甲 · 水母耳警报仪</text>

    <!-- 乙：超声波加湿器 -->
    <rect x="162" y="10" width="144" height="155" rx="10" fill="#f0fdf4" stroke="#bbf7d0" stroke-width="1.4"/>
    <path d="M 234,58 C 216,74 210,104 214,126 L 254,126 C 258,104 252,74 234,58 Z" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
    <rect x="214" y="120" width="40" height="12" rx="4" fill="#38bdf8"/>
    <path d="M 234,54 Q 222,36 226,22 M 234,54 Q 238,34 234,18 M 234,54 Q 248,38 244,24" fill="none" stroke="#60a5fa" stroke-width="2" stroke-dasharray="3 2"/>
    <text x="234" y="156" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#15803d">乙 · 超声波加湿器</text>

    <!-- 丙：扬声器对着烛焰 -->
    <rect x="314" y="10" width="144" height="155" rx="10" fill="#fffbeb" stroke="#fde68a" stroke-width="1.4"/>
    <rect x="342" y="92" width="12" height="40" rx="2" fill="#fb7185" stroke="#be123c" stroke-width="1.5"/>
    <path d="M 348,90 Q 332,80 330,66 Q 346,72 348,90 Z" fill="#facc15" stroke="#ea580c" stroke-width="1.5"/>
    <rect x="406" y="70" width="32" height="44" rx="5" fill="#475569" stroke="#1e293b" stroke-width="1.8"/>
    <polygon points="406,74 388,64 388,118 406,108" fill="#94a3b8" stroke="#1e293b" stroke-width="1.6"/>
    <path d="M 380,82 Q 374,90 380,98 M 370,76 Q 362,90 370,104" fill="none" stroke="#2563eb" stroke-width="1.8"/>
    <text x="386" y="156" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#b45309">丙 · 声波使烛焰晃动</text>

    <!-- 丁：超声波探伤仪 -->
    <rect x="466" y="10" width="144" height="155" rx="10" fill="#fef2f2" stroke="#fecaca" stroke-width="1.4"/>
    <rect x="478" y="42" width="44" height="68" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
    <rect x="484" y="50" width="32" height="24" rx="2" fill="#0f172a"/>
    <polyline points="486,66 492,66 496,56 500,68 504,60 512,66" fill="none" stroke="#4ade80" stroke-width="1.6"/>
    <path d="M 522,74 Q 544,44 562,68" fill="none" stroke="#475569" stroke-width="1.8"/>
    <rect x="554" y="68" width="16" height="14" rx="2" fill="#2563eb"/>
    <rect x="536" y="82" width="60" height="46" rx="3" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
    <path d="M 556,106 Q 566,100 578,108" fill="none" stroke="#dc2626" stroke-width="2.4"/>
    <text x="538" y="156" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#b91c1c">丁 · 超声波探伤</text>
  `);

  // Q12: 光学四联光路图（甲漫反射 / 乙路灯人影 / 丙错误倒影光路 / 丁水满井口蛙视野）
  I["phy8-lx-q12"] = wrap(620, 185, `
    <rect width="620" height="185" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 甲：漫反射 -->
    <rect x="10" y="10" width="144" height="165" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <polyline points="20,122 36,114 52,124 72,112 92,126 112,114 138,122" fill="none" stroke="#334155" stroke-width="2.4"/>
    <g stroke="#2563eb" stroke-width="1.8">
      <line x1="26" y1="36" x2="52" y2="118"/><line x1="56" y1="36" x2="82" y2="118"/><line x1="86" y1="36" x2="112" y2="118"/>
    </g>
    <g stroke="#ef4444" stroke-width="1.8">
      <line x1="52" y1="118" x2="42" y2="42"/><line x1="82" y1="118" x2="128" y2="54"/><line x1="112" y1="118" x2="140" y2="86"/>
    </g>
    <text x="82" y="162" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#334155">甲 · 漫反射</text>

    <!-- 乙：路灯直线传播形成影子 -->
    <rect x="162" y="10" width="144" height="165" rx="10" fill="#fffbeb" stroke="#fde68a" stroke-width="1.3"/>
    <line x1="172" y1="134" x2="296" y2="134" stroke="#475569" stroke-width="2"/>
    <line x1="184" y1="134" x2="184" y2="34" stroke="#334155" stroke-width="3"/>
    <circle cx="192" cy="34" r="6" fill="#facc15" stroke="#d97706" stroke-width="1.6"/>
    <!-- 站立的人 -->
    <circle cx="236" cy="84" r="6" fill="#38bdf8" stroke="#0369a1" stroke-width="1.4"/>
    <line x1="236" y1="90" x2="236" y2="134" stroke="#0369a1" stroke-width="3"/>
    <!-- 光线擦头顶与地面影子 -->
    <line x1="194" y1="38" x2="278" y2="134" stroke="#f59e0b" stroke-width="2"/>
    <line x1="236" y1="134" x2="278" y2="134" stroke="#0f172a" stroke-width="5"/>
    <text x="234" y="162" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#b45309">乙 · 光沿直线传播成影</text>

    <!-- 丙：不对称错误光路（树木倒影） -->
    <rect x="314" y="10" width="144" height="165" rx="10" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.3"/>
    <rect x="316" y="106" width="140" height="34" fill="#bae6fd" opacity="0.6"/>
    <line x1="316" y1="106" x2="456" y2="106" stroke="#0284c7" stroke-width="2"/>
    <!-- 树与人眼 -->
    <rect x="330" y="76" width="6" height="30" fill="#78350f"/>
    <circle cx="333" cy="64" r="14" fill="#22c55e" stroke="#15803d" stroke-width="1.4"/>
    <ellipse cx="436" cy="56" rx="10" ry="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
    <circle cx="433" cy="56" r="2.5" fill="#0f172a"/>
    <line x1="398" y1="42" x2="398" y2="134" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
    <!-- 明显不等角的错误反射光路（入射角大、反射角小） -->
    <line x1="340" y1="54" x2="398" y2="106" stroke="#dc2626" stroke-width="1.8"/>
    <line x1="398" y1="106" x2="426" y2="58" stroke="#dc2626" stroke-width="1.8"/>
    <text x="386" y="162" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0369a1">丙 · 倒影光路（角不等）</text>

    <!-- 丁：水满井口青蛙视野变大 -->
    <rect x="466" y="10" width="144" height="165" rx="10" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.3"/>
    <rect x="502" y="56" width="72" height="82" fill="#bae6fd" opacity="0.72" stroke="#0284c7" stroke-width="1.6"/>
    <rect x="482" y="56" width="20" height="82" fill="#d6d3d1" stroke="#57534e" stroke-width="1.6"/>
    <rect x="574" y="56" width="20" height="82" fill="#d6d3d1" stroke="#57534e" stroke-width="1.6"/>
    <!-- 井底青蛙 -->
    <ellipse cx="538" cy="128" rx="11" ry="7" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>
    <!-- 两侧折射光线进入青蛙眼 -->
    <polyline points="472,30 504,56 534,124" fill="none" stroke="#dc2626" stroke-width="1.8"/>
    <polyline points="604,30 572,56 542,124" fill="none" stroke="#dc2626" stroke-width="1.8"/>
    <text x="538" y="162" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#15803d">丁 · 满水井底蛙视野</text>
  `);

  // Q14: 激光沿 MO 射向水面，左侧壁出现光点 A（空气）和 B（水中）
  I["phy8-lx-q14"] = wrap(360, 220, `
    <rect width="360" height="220" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 水槽与水 -->
    <rect x="74" y="114" width="246" height="84" fill="#bae6fd" fill-opacity="0.65"/>
    <polyline points="74,34 74,198 320,198 320,104" fill="none" stroke="#334155" stroke-width="3"/>
    <line x1="74" y1="114" x2="320" y2="114" stroke="#0284c7" stroke-width="2.2"/>
    <!-- 标注水槽壁/空气/水 -->
    <text x="54" y="102" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#334155" writing-mode="tb">水槽壁</text>
    <text x="288" y="96" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#0369a1">空气</text>
    <text x="288" y="144" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#0369a1">水</text>
    <!-- 入射激光 MO -->
    <line x1="278" y1="34" x2="188" y2="114" stroke="#dc2626" stroke-width="2.6"/>
    <polygon points="228,79 240,74 234,67" fill="#dc2626"/>
    <text x="284" y="40" font-family="Times New Roman, serif" font-size="14" font-weight="800" font-style="italic" fill="#dc2626">M</text>
    <circle cx="188" cy="114" r="3.2" fill="#0f172a"/>
    <text x="192" y="130" font-family="Times New Roman, serif" font-size="14" font-weight="800" font-style="italic" fill="#0f172a">O</text>
    <!-- 虚线辅助反射与折射示意到 A、B -->
    <line x1="188" y1="114" x2="74" y2="54" stroke="#f97316" stroke-width="1.6" stroke-dasharray="5 3"/>
    <line x1="188" y1="114" x2="74" y2="168" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="5 3"/>
    <circle cx="74" cy="54" r="4.5" fill="#dc2626"/>
    <text x="86" y="58" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#dc2626">A</text>
    <circle cx="74" cy="168" r="4.5" fill="#2563eb"/>
    <text x="86" y="172" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#2563eb">B</text>
  `);

  // Q15: 超声波测速仪（甲：测速场景 + 乙：精确 s-t 折线图 A@0.3s, B@1.6s）
  I["phy8-lx-q15"] = wrap(620, 225, `
    <rect width="620" height="225" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 左面板：甲 测速仪与向左行驶小汽车 -->
    <rect x="12" y="12" width="232" height="200" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <line x1="22" y1="146" x2="234" y2="146" stroke="#334155" stroke-width="2.4"/>
    <!-- 测速仪 -->
    <rect x="30" y="96" width="32" height="50" rx="5" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
    <circle cx="52" cy="112" r="7" fill="#38bdf8" stroke="#0369a1" stroke-width="1.6"/>
    <text x="46" y="166" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#334155">测速仪</text>
    <!-- 超声波弧线 -->
    <path d="M 74,104 Q 82,112 74,120 M 86,98 Q 96,112 86,126 M 98,94 Q 110,112 98,130" fill="none" stroke="#0284c7" stroke-width="1.8"/>
    <!-- 向左行驶的小汽车 -->
    <path d="M 148,134 L 158,116 L 204,116 L 218,134 Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.8"/>
    <rect x="140" y="126" width="84" height="14" rx="4" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.6"/>
    <circle cx="158" cy="142" r="7" fill="#1e293b"/><circle cx="204" cy="142" r="7" fill="#1e293b"/>
    <path d="M 196,94 L 154,94 M 162,89 L 154,94 L 162,99" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <text x="176" y="86" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#dc2626">行驶方向</text>
    <text x="128" y="198" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#0f172a">甲</text>

    <!-- 右面板：乙 s-t 图像（0~1.8s，A顶点在0.3s，B顶点在1.6s） -->
    <rect x="256" y="12" width="352" height="200" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
    <!-- 坐标轴 -->
    <line x1="296" y1="168" x2="588" y2="168" stroke="#0f172a" stroke-width="2"/>
    <polygon points="592,168 584,164 584,172" fill="#0f172a"/>
    <line x1="296" y1="168" x2="296" y2="28" stroke="#0f172a" stroke-width="2"/>
    <polygon points="296,24 292,32 300,32" fill="#0f172a"/>
    <text x="278" y="34" font-family="Times New Roman, serif" font-size="12" font-weight="800" font-style="italic" fill="#0f172a">s/m</text>
    <text x="580" y="186" font-family="Times New Roman, serif" font-size="12" font-weight="800" font-style="italic" fill="#0f172a">t/s</text>
    <!-- 横轴 0 ~ 1.8s 刻度（每 0.2s = 30px，故 0.1s = 15px） -->
    <g stroke="#64748b" stroke-width="1.2">
      <line x1="326" y1="168" x2="326" y2="163"/><line x1="356" y1="168" x2="356" y2="163"/>
      <line x1="386" y1="168" x2="386" y2="163"/><line x1="416" y1="168" x2="416" y2="163"/>
      <line x1="446" y1="168" x2="446" y2="163"/><line x1="476" y1="168" x2="476" y2="163"/>
      <line x1="506" y1="168" x2="506" y2="163"/><line x1="536" y1="168" x2="536" y2="163"/>
      <line x1="566" y1="168" x2="566" y2="163"/>
    </g>
    <g font-family="Arial, sans-serif" font-size="10" fill="#334155" text-anchor="middle">
      <text x="292" y="182">0</text><text x="326" y="182">0.2</text><text x="356" y="182">0.4</text>
      <text x="386" y="182">0.6</text><text x="416" y="182">0.8</text><text x="446" y="182">1.0</text>
      <text x="476" y="182">1.2</text><text x="506" y="182">1.4</text><text x="536" y="182">1.6</text>
      <text x="566" y="182">1.8</text>
    </g>
    <!-- 第1组三角折线：0 → (0.3s=341, y=54) → (0.6s=386, y=168) -->
    <polyline points="296,168 341,54 386,168" fill="none" stroke="#2563eb" stroke-width="2.5"/>
    <line x1="341" y1="54" x2="341" y2="168" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
    <line x1="296" y1="54" x2="341" y2="54" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
    <circle cx="341" cy="54" r="3.8" fill="#2563eb"/>
    <text x="341" y="45" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#1d4ed8">A (0.3s)</text>
    <!-- 第2组三角折线：(1.4s=506, 168) → (1.6s=536, y=92) → (1.8s=566, 168) -->
    <polyline points="506,168 536,92 566,168" fill="none" stroke="#dc2626" stroke-width="2.5"/>
    <line x1="536" y1="92" x2="536" y2="168" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
    <line x1="296" y1="92" x2="536" y2="92" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
    <circle cx="536" cy="92" r="3.8" fill="#dc2626"/>
    <text x="536" y="82" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#b91c1c">B (1.6s)</text>
    <text x="432" y="202" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#0f172a">乙</text>
  `);

  // Q16: 缠绕法测铜丝直径（20匝，左端 5.00cm，右端 6.60cm，分度值 1mm）
  let q16Ticks = "";
  for (let i = 0; i <= 24; i++) {
    const x = 68 + i * 10; // 1mm = 10px, 5.0cm = 68, 6.0cm = 168, 6.6cm = 228, 7.0cm = 268
    const len = i % 10 === 0 ? 18 : i % 5 === 0 ? 13 : 8;
    q16Ticks += `<line x1="${x}" y1="112" x2="${x}" y2="${112 + len}" stroke="#78350f" stroke-width="${i % 10 === 0 ? 1.8 : 1.1}"/>`;
  }
  let q16Coils = "";
  for (let c = 0; c < 20; c++) {
    const x = 68 + c * 8; // 20 coils span 160px = 1.60cm (from x=68 to x=228!)
    q16Coils += `<rect x="${x}" y="68" width="8" height="44" rx="3" fill="#f59e0b" stroke="#92400e" stroke-width="1.1"/>`;
  }
  I["phy8-lx-q16"] = wrap(360, 175, `
    <rect width="360" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 铅笔 -->
    <rect x="34" y="76" width="268" height="28" rx="3" fill="#86efac" stroke="#15803d" stroke-width="1.6"/>
    <polygon points="302,76 334,90 302,104" fill="#fed7aa" stroke="#9a3412" stroke-width="1.5"/>
    <polygon points="324,86 334,90 324,94" fill="#1e293b"/>
    <!-- 20匝紧密铜丝（精准对齐 5.00cm ~ 6.60cm） -->
    ${q16Coils}
    <!-- 上方 20匝 标注括号 -->
    <path d="M 68,62 L 68,52 L 228,52 L 228,62" fill="none" stroke="#b91c1c" stroke-width="1.6"/>
    <text x="148" y="44" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#b91c1c">20 匝细铜丝（5.00cm → 6.60cm）</text>
    <!-- 刻度尺 -->
    <rect x="44" y="112" width="286" height="42" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
    ${q16Ticks}
    <g font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#78350f" text-anchor="middle">
      <text x="68" y="146">5</text><text x="168" y="146">6</text><text x="268" y="146">7 cm</text>
    </g>
    <!-- 红色精读对齐虚线 -->
    <line x1="68" y1="68" x2="68" y2="112" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3 2"/>
    <line x1="228" y1="68" x2="228" y2="112" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3 2"/>
  `);

  // Q17: 白鹭飞翔水面倒影与水中游鱼
  I["phy8-lx-q17"] = wrap(340, 195, `
    <rect width="340" height="195" rx="14" fill="#e0f2fe" stroke="#bae6fd" stroke-width="1.4"/>
    <rect x="0" y="106" width="340" height="89" rx="0" fill="#7dd3fc" fill-opacity="0.58"/>
    <line x1="0" y1="106" x2="340" y2="106" stroke="#0284c7" stroke-width="2"/>
    <!-- 空中飞翔白鹭 -->
    <path d="M 108,68 Q 146,42 184,64 Q 154,74 108,68 Z" fill="#ffffff" stroke="#475569" stroke-width="1.6"/>
    <path d="M 138,56 Q 112,24 88,36 Q 114,56 138,56 Z" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
    <path d="M 184,64 L 204,58" stroke="#f59e0b" stroke-width="2.4" stroke-linecap="round"/>
    <text x="218" y="54" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">白鹭</text>
    <!-- 水中对称倒影 -->
    <g opacity="0.55">
      <path d="M 108,144 Q 146,170 184,148 Q 154,138 108,144 Z" fill="#ffffff" stroke="#475569" stroke-width="1.3" stroke-dasharray="3 2"/>
      <path d="M 138,156 Q 112,188 88,176 Q 114,156 138,156 Z" fill="#f8fafc" stroke="#475569" stroke-width="1.3" stroke-dasharray="3 2"/>
    </g>
    <text x="74" y="156" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#0369a1">水中倒影</text>
    <!-- 水中游鱼与折射可逆示意 -->
    <ellipse cx="256" cy="154" rx="18" ry="8" fill="#fb923c" stroke="#c2410c" stroke-width="1.5"/>
    <polygon points="274,154 286,146 286,162" fill="#f97316"/>
    <polyline points="196,62 222,106 246,148" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4 3"/>
    <text x="260" y="178" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#9a3412">水中鱼（光路可逆）</text>
  `);

  // Q18: 竹筒“鸟哨”（甲结构图 A/C/B + 乙简谱《太阳当空照》）
  I["phy8-lx-q18"] = wrap(520, 200, `
    <rect width="520" height="200" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 左：甲 竹筒鸟哨 -->
    <rect x="14" y="14" width="218" height="172" rx="10" fill="#f0fdf4" stroke="#bbf7d0" stroke-width="1.3"/>
    <!-- 竹筒主体 -->
    <rect x="96" y="34" width="36" height="106" rx="4" fill="#bef264" stroke="#4d7c0f" stroke-width="2"/>
    <!-- 顶端吹气口 A -->
    <ellipse cx="114" cy="34" rx="18" ry="5" fill="#d9f99d" stroke="#4d7c0f" stroke-width="1.8"/>
    <text x="74" y="38" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#b91c1c">A</text>
    <line x1="86" y1="34" x2="96" y2="34" stroke="#b91c1c" stroke-width="1.4"/>
    <!-- 空气柱浅蓝区域 -->
    <rect x="100" y="40" width="28" height="72" fill="#e0f2fe" opacity="0.8"/>
    <!-- C 处标位（上方，空气柱短→高音5） -->
    <circle cx="114" cy="64" r="4" fill="#2563eb"/>
    <line x1="132" y1="64" x2="156" y2="64" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="3 2"/>
    <text x="162" y="69" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#1d4ed8">C</text>
    <!-- B 处活塞（下方，空气柱长→低音1） -->
    <rect x="100" y="106" width="28" height="14" rx="2" fill="#f59e0b" stroke="#92400e" stroke-width="1.6"/>
    <line x1="132" y1="113" x2="156" y2="113" stroke="#b45309" stroke-width="1.4"/>
    <text x="162" y="118" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#b45309">B（活塞）</text>
    <!-- 细竹条 -->
    <rect x="111" y="120" width="6" height="44" fill="#a16207"/>
    <text x="58" y="100" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#3f6212">竹筒</text>
    <text x="162" y="156" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#78350f">细竹条</text>
    <text x="122" y="180" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f172a">甲</text>

    <!-- 右：乙 简谱片段 -->
    <rect x="246" y="14" width="260" height="172" rx="10" fill="#fffbeb" stroke="#fde68a" stroke-width="1.3"/>
    <text x="376" y="48" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#92400e">歌曲《太阳当空照》简谱</text>
    <g font-family="Arial, sans-serif" font-size="24" font-weight="900" fill="#0f172a" text-anchor="middle">
      <text x="284" y="96" fill="#dc2626">1</text>
      <text x="322" y="96">2</text>
      <text x="364" y="96">3</text>
      <text x="394" y="96">1</text>
      <text x="456" y="96" fill="#2563eb">5</text>
    </g>
    <line x1="354" y1="103" x2="404" y2="103" stroke="#0f172a" stroke-width="2.2"/>
    <line x1="426" y1="74" x2="426" y2="106" stroke="#334155" stroke-width="2"/>
    <g font-family="Microsoft YaHei, sans-serif" font-size="16" font-weight="700" fill="#334155" text-anchor="middle">
      <text x="284" y="132" fill="#dc2626">太</text>
      <text x="322" y="132">阳</text>
      <text x="364" y="132">当</text>
      <text x="394" y="132">空</text>
      <text x="456" y="132" fill="#2563eb">照，</text>
    </g>
    <text x="376" y="180" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f172a">乙</text>
  `);

  // Q19: 智能手表步行信息屏
  I["phy8-lx-q19"] = wrap(280, 180, `
    <rect width="280" height="180" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <!-- 表带与表盘 -->
    <rect x="108" y="4" width="64" height="172" rx="10" fill="#334155"/>
    <rect x="64" y="20" width="152" height="140" rx="22" fill="#0f172a" stroke="#64748b" stroke-width="3.5"/>
    <g font-family="Microsoft YaHei, sans-serif" font-size="14" font-weight="800">
      <text x="84" y="54" fill="#38bdf8">距离：3000m</text>
      <text x="84" y="82" fill="#4ade80">用时：45min</text>
      <text x="84" y="110" fill="#fbbf24">步数：5000</text>
      <text x="84" y="138" fill="#f472b6">配速：15min/km</text>
    </g>
  `);

  // Q20: 心形多孔纸板小孔成像（甲装置 + 乙 ①正心正焰 / ②正心倒焰 / ③倒心倒焰）
  function flameSpot(cx, cy, inverted) {
    if (!inverted) {
      // 尖端朝上
      return `<path d="M ${cx},${cy - 5} C ${cx - 4},${cy + 1} ${cx - 3},${cy + 5} ${cx},${cy + 5} C ${cx + 3},${cy + 5} ${cx + 4},${cy + 1} ${cx},${cy - 5} Z" fill="#f59e0b"/>`;
    }
    // 尖端朝下（倒立烛焰）
    return `<path d="M ${cx},${cy + 5} C ${cx - 4},${cy - 1} ${cx - 3},${cy - 5} ${cx},${cy - 5} C ${cx + 3},${cy - 5} ${cx + 4},${cy - 1} ${cx},${cy + 5} Z" fill="#f59e0b"/>`;
  }
  const uprightHeartPts = [[0,-14],[-14,-24],[-26,-16],[-26,-2],[-16,12],[0,26],[16,12],[26,-2],[26,-16],[14,-24]];
  function heartPattern(cx, cy, heartInv, flameInv) {
    return uprightHeartPts.map(([dx, dy]) => flameSpot(cx + dx, cy + (heartInv ? -dy : dy), flameInv)).join("");
  }
  I["phy8-lx-q20"] = wrap(620, 200, `
    <rect width="620" height="200" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 甲：烛焰 + 心形多孔纸板 + 白墙 -->
    <rect x="12" y="12" width="248" height="176" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <!-- 蜡烛与烛焰 -->
    <rect x="40" y="106" width="12" height="46" rx="2" fill="#fb7185" stroke="#be123c" stroke-width="1.5"/>
    <path d="M 46,104 Q 37,88 46,72 Q 55,88 46,104 Z" fill="#facc15" stroke="#ea580c" stroke-width="1.5"/>
    <text x="46" y="168" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#be123c">烛焰</text>
    <!-- 多孔纸板（正立心形孔） -->
    <polygon points="116,42 154,54 154,148 116,136" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>
    <g fill="#0f172a">
      <circle cx="135" cy="86" r="2.2"/><circle cx="128" cy="80" r="2.2"/><circle cx="142" cy="80" r="2.2"/>
      <circle cx="125" cy="92" r="2.2"/><circle cx="145" cy="92" r="2.2"/><circle cx="135" cy="105" r="2.2"/>
    </g>
    <text x="135" y="168" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#92400e">纸板（正立心形小孔）</text>
    <!-- 白墙 -->
    <polygon points="200,32 246,48 246,158 200,142" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
    <text x="223" y="168" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#334155">白墙</text>
    <text x="136" y="184" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">甲</text>

    <!-- 乙：① ② ③ 墙上光斑图案 -->
    <rect x="272" y="12" width="336" height="176" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
    <rect x="284" y="26" width="98" height="118" rx="8" fill="#1e293b"/>
    ${heartPattern(333, 86, false, false)}
    <text x="333" y="164" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#0f172a">① 正心·正焰</text>

    <rect x="392" y="26" width="98" height="118" rx="8" fill="#1e293b"/>
    ${heartPattern(441, 86, false, true)}
    <text x="441" y="164" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#0f172a">② 正心·倒焰</text>

    <rect x="500" y="26" width="98" height="118" rx="8" fill="#1e293b"/>
    ${heartPattern(549, 86, true, true)}
    <text x="549" y="164" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#0f172a">③ 倒心·倒焰</text>
    <text x="441" y="184" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">乙</text>
  `);

  // Q21: 反射与折射作图（原题图 + 官方参考答图）
  function q21Base(withAnswer) {
    return wrap(340, 215, `
      <rect width="340" height="215" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
      <rect x="20" y="106" width="300" height="90" fill="#bae6fd" fill-opacity="0.62"/>
      <line x1="20" y1="106" x2="320" y2="106" stroke="#0284c7" stroke-width="2.4"/>
      <text x="38" y="92" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="700" fill="#334155">空气</text>
      <text x="38" y="132" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="700" fill="#0369a1">水</text>
      <!-- 竖直虚线法线 -->
      <line x1="170" y1="22" x2="170" y2="192" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/>
      <polyline points="170,96 180,96 180,106" fill="none" stroke="#64748b" stroke-width="1.3"/>
      <circle cx="170" cy="106" r="3" fill="#0f172a"/>
      <text x="155" y="122" font-family="Times New Roman, serif" font-size="14" font-weight="800" font-style="italic" fill="#0f172a">O</text>
      <!-- 入射光线（左上射向 O，入射角约 48°） -->
      <line x1="84" y1="28" x2="170" y2="106" stroke="#0f172a" stroke-width="2.4"/>
      <polygon points="128,68 117,64 123,56" fill="#0f172a"/>
      ${withAnswer ? `
        <!-- 反射光线（对称向右上，带箭头） -->
        <line x1="170" y1="106" x2="256" y2="28" stroke="#dc2626" stroke-width="2.5"/>
        <polygon points="218,62 206,66 213,74" fill="#dc2626"/>
        <!-- 反射角圆弧与标注 -->
        <path d="M 170,74 A 32,32 0 0 1 194,84" fill="none" stroke="#dc2626" stroke-width="1.8"/>
        <text x="200" y="70" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#dc2626">反射角</text>
        <!-- 水中折射光线（偏向法线，折射角约 32°） -->
        <line x1="170" y1="106" x2="218" y2="186" stroke="#2563eb" stroke-width="2.5"/>
        <polygon points="196,150 186,143 195,138" fill="#2563eb"/>
        <text x="234" y="176" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#1d4ed8">折射光线</text>
      ` : ``}
    `);
  }
  I["phy8-lx-q21"] = q21Base(false);
  I["phy8-lx-q21-ans"] = q21Base(true);

  // Q22: 平面镜成像作图（右侧竖直镜 MN，左侧斜向上箭头 AB + 官方标准对称虚像 A'B'）
  let q22Hatch = "";
  for (let y = 26; y <= 186; y += 10) {
    q22Hatch += `<line x1="176" y1="${y}" x2="186" y2="${y + 7}" stroke="#475569" stroke-width="1.3"/>`;
  }
  function q22Base(withAnswer) {
    return wrap(340, 215, `
      <rect width="340" height="215" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
      <!-- 竖直平面镜 MN -->
      <line x1="176" y1="24" x2="176" y2="192" stroke="#0f172a" stroke-width="3"/>
      ${q22Hatch}
      <text x="166" y="26" text-anchor="end" font-family="Times New Roman, serif" font-size="14" font-weight="800" font-style="italic" fill="#0f172a">M</text>
      <text x="166" y="196" text-anchor="end" font-family="Times New Roman, serif" font-size="14" font-weight="800" font-style="italic" fill="#0f172a">N</text>
      <!-- 物体 AB（左下 B(74,154) → 右上箭头 A(128,62)） -->
      <line x1="74" y1="154" x2="128" y2="62" stroke="#0f172a" stroke-width="2.8"/>
      <polygon points="131,57 119,65 129,71" fill="#0f172a"/>
      <text x="122" y="52" font-family="Times New Roman, serif" font-size="15" font-weight="800" fill="#0f172a">A</text>
      <text x="58" y="164" font-family="Times New Roman, serif" font-size="15" font-weight="800" fill="#0f172a">B</text>
      ${withAnswer ? `
        <!-- 对称垂线 AA' (y=62, 128 ↔ 224) 与 BB' (y=154, 74 ↔ 278) -->
        <line x1="128" y1="62" x2="224" y2="62" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 3"/>
        <polyline points="176,52 166,52 166,62" fill="none" stroke="#2563eb" stroke-width="1.3"/>
        <line x1="74" y1="154" x2="278" y2="154" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 3"/>
        <polyline points="176,144 166,144 166,154" fill="none" stroke="#2563eb" stroke-width="1.3"/>
        <!-- 虚像 A'B'（虚线，箭头在 A' 端！） -->
        <line x1="278" y1="154" x2="224" y2="62" stroke="#dc2626" stroke-width="2.8" stroke-dasharray="6 4"/>
        <polygon points="221,57 223,71 233,65" fill="#dc2626"/>
        <text x="228" y="52" font-family="Times New Roman, serif" font-size="15" font-weight="800" fill="#dc2626">A'</text>
        <text x="284" y="164" font-family="Times New Roman, serif" font-size="15" font-weight="800" fill="#dc2626">B'</text>
      ` : ``}
    `);
  }
  I["phy8-lx-q22"] = q22Base(false);
  I["phy8-lx-q22-ans"] = q22Base(true);

  // Q24: 机器人 2×100m 接力赛道示意图（起点 A → 标记点 → 接力区前端 B → 接力区20m后端 → 终点）
  I["phy8-lx-q24"] = wrap(620, 170, `
    <rect width="620" height="170" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 赛道底条 -->
    <rect x="34" y="84" width="552" height="24" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
    <!-- 接力区高亮段（20m：x=310 到 x=394） -->
    <rect x="310" y="84" width="84" height="24" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
    <!-- 关键节点竖线 -->
    <line x1="34" y1="74" x2="34" y2="120" stroke="#0f172a" stroke-width="2.2"/>
    <line x1="226" y1="74" x2="226" y2="120" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4 2"/>
    <line x1="310" y1="74" x2="310" y2="120" stroke="#16a34a" stroke-width="2.2"/>
    <line x1="394" y1="74" x2="394" y2="120" stroke="#16a34a" stroke-width="2.2"/>
    <line x1="586" y1="74" x2="586" y2="120" stroke="#0f172a" stroke-width="2.2"/>
    <!-- 节点标签 -->
    <g font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" text-anchor="middle">
      <text x="34" y="138" fill="#0f172a">起点 (A)</text>
      <text x="226" y="138" fill="#dc2626">标记点</text>
      <text x="310" y="138" fill="#15803d">前端 (B)</text>
      <text x="394" y="138" fill="#15803d">后端</text>
      <text x="586" y="138" fill="#0f172a">终点</text>
    </g>
    <!-- 接力区 20m 双箭头 -->
    <line x1="312" y1="64" x2="392" y2="64" stroke="#15803d" stroke-width="2"/>
    <text x="352" y="56" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#15803d">接力区 20m</text>
    <!-- 左右两段 100m 标注 -->
    <line x1="36" y1="30" x2="308" y2="30" stroke="#2563eb" stroke-width="1.8"/>
    <line x1="312" y1="30" x2="584" y2="30" stroke="#2563eb" stroke-width="1.8"/>
    <text x="172" y="24" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="800" fill="#1d4ed8">100 m</text>
    <text x="448" y="24" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="800" fill="#1d4ed8">100 m</text>
    <!-- 机器人 A 与 B 图标 -->
    <rect x="44" y="88" width="22" height="16" rx="4" fill="#2563eb"/>
    <text x="55" y="100" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#ffffff">A</text>
    <rect x="316" y="88" width="22" height="16" rx="4" fill="#ea580c"/>
    <text x="327" y="100" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#ffffff">B</text>
  `);

  // Q25: 斜面测平均速度实验（左低0cm挡板 → 右高100cm木块，A=90cm/16s, B=50cm/18s, C=0cm/20s）
  let q25Scale = "";
  for (let cm = 0; cm <= 100; cm += 10) {
    const t = cm / 100;
    const x = 70 + t * 470;
    const y = 194 - t * 94;
    q25Scale += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x + 2).toFixed(1)}" y2="${(y + 10).toFixed(1)}" stroke="#78350f" stroke-width="1.5"/>`;
    q25Scale += `<text x="${(x + 4).toFixed(1)}" y="${(y + 22).toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="700" fill="#78350f">${cm === 0 ? "0cm" : cm}</text>`;
  }
  function cartAt(cm, label, clockStr) {
    // 车长 10cm（前端在 cm，后端在 cm+10）
    const tCenter = (cm + 5) / 100;
    const cx = 70 + tCenter * 470;
    const cy = 194 - tCenter * 94;
    return `
      <g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(-11.3)">
        <rect x="-23.5" y="-24" width="47" height="16" rx="4" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.8"/>
        <circle cx="-13" cy="-5" r="5" fill="#1e293b"/><circle cx="13" cy="-5" r="5" fill="#1e293b"/>
        <text x="0" y="-12" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#ffffff">${label}</text>
      </g>
      <!-- 电子表框 -->
      <rect x="${(cx - 38).toFixed(1)}" y="${(cy - 68).toFixed(1)}" width="76" height="24" rx="5" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="${cx.toFixed(1)}" y="${(cy - 52).toFixed(1)}" text-anchor="middle" font-family="Consolas, monospace" font-size="11.5" font-weight="800" fill="#4ade80">${clockStr}</text>
      <line x1="${cx.toFixed(1)}" y1="${(cy - 44).toFixed(1)}" x2="${cx.toFixed(1)}" y2="${(cy - 26).toFixed(1)}" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 2"/>
    `;
  }
  I["phy8-lx-q25"] = wrap(620, 240, `
    <rect width="620" height="240" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 水平桌面与支撑木块 -->
    <line x1="26" y1="214" x2="594" y2="214" stroke="#334155" stroke-width="2.6"/>
    <rect x="514" y="114" width="52" height="100" rx="4" fill="#d97706" stroke="#78350f" stroke-width="1.8"/>
    <text x="540" y="168" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#ffffff">木块</text>
    <!-- 倾斜带刻度斜面 -->
    <polygon points="70,194 540,100 544,116 74,210" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
    ${q25Scale}
    <!-- 底端 0cm 处挡板 -->
    <polygon points="62,166 70,164 74,194 66,196" fill="#0f172a"/>
    <text x="44" y="176" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">挡板</text>
    <!-- 小车在 A(90cm), B(50cm), C(0cm) 三处 -->
    ${cartAt(90, "A", "00:00:16")}
    ${cartAt(50, "B", "00:00:18")}
    ${cartAt(0, "C", "00:00:20")}
  `);

  // Q26: 装修材料降噪实验（甲大摆角聚酯棉 vs 乙小摆角软木，展示未控制摆角变量！）
  function q26Panel(xOff, title, matName, matFill, angleDeg, dbVal) {
    const rad = (angleDeg * Math.PI) / 180;
    const px = xOff + 132;
    const py = 46;
    const len = 84;
    const bx = px - Math.sin(rad) * len;
    const by = py + Math.cos(rad) * len;
    return `
      <rect x="${xOff}" y="12" width="286" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
      <!-- 桌面与支架 -->
      <rect x="${xOff + 16}" y="162" width="254" height="10" rx="2" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/>
      <polyline points="${xOff + 196},162 ${xOff + 196},46 ${xOff + 122},46" fill="none" stroke="#334155" stroke-width="3.5"/>
      <!-- 垫层材料与玻璃杯 -->
      <rect x="${xOff + 104}" y="150" width="60" height="12" rx="2" fill="${matFill}" stroke="#475569" stroke-width="1.4"/>
      <text x="${xOff + 134}" y="186" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#334155">${matName}</text>
      <path d="M ${xOff + 118},116 L ${xOff + 150},116 L ${xOff + 146},150 L ${xOff + 122},150 Z" fill="#e0f2fe" fill-opacity="0.7" stroke="#0284c7" stroke-width="1.8"/>
      <!-- 竖直虚线与拉起小球 -->
      <line x1="${px}" y1="${py}" x2="${px}" y2="116" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
      <line x1="${px}" y1="${py}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#dc2626" stroke-width="2"/>
      <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="8" fill="#ef4444" stroke="#991b1b" stroke-width="1.6"/>
      <text x="${(bx - 16).toFixed(1)}" y="${(by - 12).toFixed(1)}" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800" fill="#dc2626">摆角 ${angleDeg}°</text>
      <!-- 分贝仪 -->
      <rect x="${xOff + 216}" y="106" width="42" height="56" rx="6" fill="#334155" stroke="#0f172a" stroke-width="1.6"/>
      <rect x="${xOff + 222}" y="114" width="30" height="18" rx="2" fill="#ecfdf5"/>
      <text x="${xOff + 237}" y="127" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="800" fill="#15803d">${dbVal}</text>
      <text x="${xOff + 237}" y="152" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="9.5" font-weight="700" fill="#e2e8f0">分贝仪</text>
      <text x="${xOff + 143}" y="202" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#0f172a">${title}</text>
    `;
  }
  I["phy8-lx-q26"] = wrap(620, 220, `
    <rect width="620" height="220" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    ${q26Panel(16, "图甲（大摆角）", "聚酯棉垫层", "#fde68a", 44, "20dB")}
    ${q26Panel(318, "图乙（小摆角）", "软木垫层", "#d6d3d1", 22, "19dB")}
  `);

  // Q27: 绿色建筑主动式集光器（四联图：甲集光器角度a/b + 乙半球烟雾红绿激光 + 丙俯视等高线 + 丁纵截面 A-B/C-D/E-F）
  I["phy8-lx-q27"] = wrap(640, 235, `
    <rect width="640" height="235" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 甲：主动式集光器与导光管 -->
    <rect x="10" y="10" width="154" height="215" rx="10" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.3"/>
    <circle cx="140" cy="34" r="11" fill="#facc15" stroke="#ea580c" stroke-width="1.6"/>
    <text x="140" y="56" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10" font-weight="700" fill="#c2410c">太阳</text>
    <!-- 导光管（竖直平行双壁） -->
    <rect x="78" y="96" width="36" height="96" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
    <rect x="20" y="138" width="58" height="54" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>
    <!-- 转轴 O 与倾斜平面镜（与竖直夹角 b） -->
    <circle cx="96" cy="76" r="3" fill="#0f172a"/>
    <line x1="80" y1="54" x2="112" y2="98" stroke="#0f172a" stroke-width="3.2"/>
    <!-- 水平虚线（角a）与竖直虚线（角b） -->
    <line x1="96" y1="76" x2="152" y2="76" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
    <line x1="96" y1="76" x2="96" y2="116" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
    <!-- 阳光入射与管内之字形反射 -->
    <polyline points="132,42 96,76 80,126 112,158 84,188" fill="none" stroke="#f59e0b" stroke-width="2"/>
    <text x="122" y="70" font-family="Times New Roman, serif" font-size="12" font-weight="800" font-style="italic" fill="#dc2626">a</text>
    <text x="103" y="106" font-family="Times New Roman, serif" font-size="12" font-weight="800" font-style="italic" fill="#2563eb">b</text>
    <text x="136" y="146" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="9.5" font-weight="700" fill="#0369a1">导光管</text>
    <text x="87" y="214" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f172a">甲 · 集光器</text>

    <!-- 乙：半球形烟雾玻璃罩 + 红激光 NO + 绿激光 AO/OB -->
    <rect x="172" y="10" width="154" height="215" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <path d="M 192,158 A 57,57 0 0 1 306,158 Z" fill="#e2e8f0" fill-opacity="0.55" stroke="#475569" stroke-width="2"/>
    <ellipse cx="249" cy="164" rx="64" ry="12" fill="#94a3b8" stroke="#334155" stroke-width="1.8"/>
    <rect x="228" y="156" width="42" height="5" fill="#38bdf8" stroke="#0369a1" stroke-width="1.2"/>
    <!-- 红色法线光 NO -->
    <line x1="249" y1="84" x2="249" y2="158" stroke="#dc2626" stroke-width="2.2"/>
    <text x="255" y="96" font-family="Times New Roman, serif" font-size="12" font-weight="800" fill="#dc2626">N</text>
    <!-- 绿色入射 AO 与反射 OB -->
    <line x1="204" y1="112" x2="249" y2="158" stroke="#16a34a" stroke-width="2.2"/>
    <line x1="249" y1="158" x2="294" y2="112" stroke="#16a34a" stroke-width="2.2"/>
    <text x="196" y="108" font-family="Times New Roman, serif" font-size="12" font-weight="800" fill="#15803d">A</text>
    <text x="296" y="108" font-family="Times New Roman, serif" font-size="12" font-weight="800" fill="#15803d">B</text>
    <text x="249" y="172" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="800" fill="#ffffff">O</text>
    <text x="249" y="214" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f172a">乙 · 半球烟雾罩</text>

    <!-- 丙：俯视等高线图（同心圆 + A 顺时针旋转箭头） -->
    <rect x="334" y="10" width="144" height="215" rx="10" fill="#fffbeb" stroke="#fde68a" stroke-width="1.3"/>
    <circle cx="406" cy="112" r="56" fill="#ffffff" stroke="#334155" stroke-width="2"/>
    <circle cx="406" cy="112" r="42" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
    <circle cx="406" cy="112" r="28" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
    <circle cx="406" cy="112" r="14" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
    <circle cx="406" cy="112" r="3" fill="#0f172a"/>
    <text x="414" y="116" font-family="Times New Roman, serif" font-size="12" font-weight="800" fill="#0f172a">O</text>
    <circle cx="376" cy="82" r="4" fill="#16a34a"/>
    <text x="364" y="80" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#15803d">A</text>
    <!-- 顺时针旋转箭弧 -->
    <path d="M 382,76 A 42,42 0 0 1 416,71" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <polygon points="421,73 411,66 411,76" fill="#dc2626"/>
    <text x="406" y="214" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f172a">丙 · 等高线顺时针</text>

    <!-- 丁：半球纵截面 A-B, C-D, E-F 与 CO 实线 -->
    <rect x="486" y="10" width="144" height="215" rx="10" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.3"/>
    <path d="M 502,162 A 56,56 0 0 1 614,162 Z" fill="#ffffff" stroke="#334155" stroke-width="2"/>
    <line x1="558" y1="106" x2="558" y2="162" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4 3"/>
    <text x="558" y="98" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="800" fill="#dc2626">N</text>
    <text x="558" y="176" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="800" fill="#0f172a">O</text>
    <!-- A-B, C-D, E-F 对称水平虚线 -->
    <line x1="530" y1="114" x2="586" y2="114" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 2"/>
    <line x1="514" y1="128" x2="602" y2="128" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 2"/>
    <line x1="504" y1="146" x2="612" y2="146" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 2"/>
    <!-- 实线 CO -->
    <line x1="514" y1="128" x2="558" y2="162" stroke="#16a34a" stroke-width="2.4"/>
    <g font-family="Times New Roman, serif" font-size="11.5" font-weight="800" fill="#0f172a">
      <text x="520" y="114" text-anchor="end">A</text><text x="596" y="114">B</text>
      <text x="506" y="130" text-anchor="end" fill="#15803d">C</text><text x="610" y="130" fill="#15803d">D</text>
      <text x="498" y="150" text-anchor="end">E</text><text x="616" y="150">F</text>
    </g>
    <text x="558" y="214" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f172a">丁 · 对称等高点</text>
  `);
})();