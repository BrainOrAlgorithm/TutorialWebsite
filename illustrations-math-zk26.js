/**
 * 泉城学库 PRO · 2026年济南市中考数学官方真题 1:1 全彩护眼矢量图示库（30幅）
 * 涵盖：全卷立体三视图、对称标志、几何图形、统计双图、函数图像 + 官方参考答案数轴/补全直方图/压轴辅助线图
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function wrap(w, h, inner) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="2026济南中考数学1:1矢量图示">${inner}</svg>`;
  }

  // Q2 主图: 数控车床高精度旋转体零件（圆锥帽 + 宽短圆柱 + 细圆柱底座 + 正面视向箭头）
  I["math-zk26-q2"] = wrap(300, 230, `
    <defs>
      <linearGradient id="mzkMetalCone" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#cbd5e1"/><stop offset="38%" stop-color="#f8fafc"/><stop offset="72%" stop-color="#94a3b8"/><stop offset="100%" stop-color="#64748b"/>
      </linearGradient>
      <linearGradient id="mzkMetalShaft" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#94a3b8"/><stop offset="35%" stop-color="#e2e8f0"/><stop offset="75%" stop-color="#64748b"/><stop offset="100%" stop-color="#475569"/>
      </linearGradient>
    </defs>
    <rect width="300" height="230" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 底座阴影 -->
    <ellipse cx="164" cy="184" rx="54" ry="12" fill="#e2e8f0" opacity="0.7"/>
    <!-- 下部细圆柱体 -->
    <path d="M 134,110 L 134,176 A 30,10 0 0 0 194,176 L 194,110 Z" fill="url(#mzkMetalShaft)" stroke="#334155" stroke-width="1.8"/>
    <ellipse cx="164" cy="176" rx="30" ry="10" fill="none" stroke="#334155" stroke-width="1.6"/>
    <!-- 中部宽短圆柱体 -->
    <path d="M 96,76 L 96,104 A 68,17 0 0 0 232,104 L 232,76 Z" fill="url(#mzkMetalCone)" stroke="#334155" stroke-width="1.8"/>
    <!-- 上部圆锥帽 -->
    <path d="M 164,22 L 96,76 A 68,17 0 0 0 232,76 Z" fill="url(#mzkMetalCone)" stroke="#334155" stroke-width="1.8" stroke-linejoin="round"/>
    <ellipse cx="164" cy="76" rx="68" ry="17" fill="none" stroke="#475569" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.55"/>
    <!-- 左下角“正面”视向箭头 -->
    <line x1="62" y1="196" x2="112" y2="162" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round"/>
    <polygon points="117,158 103,161 110,171" fill="#2563eb"/>
    <text x="58" y="212" font-family="Microsoft YaHei, sans-serif" font-size="14" font-weight="800" fill="#1d4ed8">正面</text>
    <text x="150" y="218" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#64748b">第 2 题图</text>
  `);

  // Q2 选项 A: 带曲线椭圆弧的斜视立体线框（干扰项）
  I["math-zk26-q2-a"] = wrap(200, 160, `
    <rect width="200" height="160" rx="10" fill="#fffdf9"/>
    <path d="M 76,84 L 76,136 A 24,8 0 0 0 124,136 L 124,84" fill="#f1f5f9" stroke="#1e293b" stroke-width="2"/>
    <path d="M 46,60 L 46,80 A 54,13 0 0 0 154,80 L 154,60" fill="#e0f2fe" stroke="#1e293b" stroke-width="2"/>
    <path d="M 100,18 L 46,60 A 54,13 0 0 0 154,60 Z" fill="#f8fafc" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
  `);

  // Q2 选项 B: 标准正投影主视图（等腰三角形 + 宽矩形 + 细竖矩形 — 正确答案 B）
  I["math-zk26-q2-b"] = wrap(200, 160, `
    <rect width="200" height="160" rx="10" fill="#fffdf9"/>
    <polygon points="100,18 44,62 156,62" fill="#e0f2fe" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
    <rect x="44" y="62" width="112" height="22" fill="#f1f5f9" stroke="#1e293b" stroke-width="2.2"/>
    <rect x="74" y="84" width="52" height="58" fill="#f8fafc" stroke="#1e293b" stroke-width="2.2"/>
  `);

  // Q2 选项 C: 双同心圆加圆心点（俯视图）
  I["math-zk26-q2-c"] = wrap(200, 160, `
    <rect width="200" height="160" rx="10" fill="#fffdf9"/>
    <circle cx="100" cy="80" r="54" fill="#f8fafc" stroke="#1e293b" stroke-width="2.2"/>
    <circle cx="100" cy="80" r="24" fill="#e0f2fe" stroke="#1e293b" stroke-width="2"/>
    <circle cx="100" cy="80" r="3" fill="#1e293b"/>
  `);

  // Q2 选项 D: 含虚线内圆的俯视图变式
  I["math-zk26-q2-d"] = wrap(200, 160, `
    <rect width="200" height="160" rx="10" fill="#fffdf9"/>
    <circle cx="100" cy="80" r="54" fill="#f8fafc" stroke="#1e293b" stroke-width="2.2"/>
    <circle cx="100" cy="80" r="24" fill="none" stroke="#1e293b" stroke-width="2" stroke-dasharray="5 4"/>
    <circle cx="100" cy="80" r="3" fill="#1e293b"/>
  `);

  // Q4 选项 A: 仅轴对称、非中心对称地铁标志（左右完全镜像拱门徽标 — 正确答案 A）
  I["math-zk26-q4-a"] = wrap(180, 150, `
    <rect width="180" height="150" rx="10" fill="#fffdf9"/>
    <path d="M 38,34 Q 38,18 54,18 L 126,18 Q 142,18 142,34 L 142,116 Q 142,132 126,132 L 54,132 Q 38,132 38,116 Z" fill="#1e3a8a"/>
    <!-- 竖直中轴完全对称、上下不对称的白拱门 -->
    <path d="M 90,34 C 76,34 68,48 68,66 L 68,86 C 68,98 58,104 48,104 L 48,116 L 78,116 C 84,116 86,108 86,96 L 86,58 Q 90,52 94,58 L 94,96 C 94,108 96,116 102,116 L 132,116 L 132,104 C 122,104 112,98 112,86 L 112,66 C 112,48 104,34 90,34 Z" fill="#ffffff"/>
    <path d="M 74,118 L 90,94 L 106,118 Z" fill="#ffffff"/>
  `);

  // Q4 选项 B: 既非轴对称也非中心对称的开口圆环 G 标志
  I["math-zk26-q4-b"] = wrap(180, 150, `
    <rect width="180" height="150" rx="10" fill="#fffdf9"/>
    <path d="M 134,54 A 52,52 0 1 0 134,96" fill="none" stroke="#0f766e" stroke-width="14" stroke-linecap="round"/>
    <path d="M 112,60 A 28,28 0 1 0 112,92 L 112,76 L 90,76" fill="none" stroke="#0f766e" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
  `);

  // Q4 选项 C: 仅中心对称（非轴对称）的 S 波浪分割圆形地铁标志
  I["math-zk26-q4-c"] = wrap(180, 150, `
    <rect width="180" height="150" rx="10" fill="#fffdf9"/>
    <circle cx="90" cy="75" r="54" fill="#b91c1c"/>
    <path d="M 32,96 L 76,56 L 82,88 L 104,62 L 148,54" fill="none" stroke="#ffffff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
  `);

  // Q4 选项 D: 既是轴对称又是中心对称的双曲弧圆形标志
  I["math-zk26-q4-d"] = wrap(180, 150, `
    <rect width="180" height="150" rx="10" fill="#fffdf9"/>
    <circle cx="90" cy="75" r="54" fill="#0369a1"/>
    <path d="M 66,28 Q 92,75 66,122 M 114,28 Q 88,75 114,122" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round"/>
    <line x1="48" y1="54" x2="132" y2="54" stroke="#ffffff" stroke-width="7"/>
    <line x1="48" y1="96" x2="132" y2="96" stroke="#ffffff" stroke-width="7"/>
  `);

  // Q9: 平面直角坐标系中 A(3,0), B(9,0), 射线 y=(√3/3)x 上动点 P, 求 AP²+BP² 最小值
  I["math-zk26-q9"] = wrap(360, 230, `
    <rect width="360" height="230" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 坐标轴 O(54,186), 比例 1单位 = 25px -->
    <line x1="28" y1="186" x2="334" y2="186" stroke="#334155" stroke-width="1.8"/>
    <polygon points="338,186 328,181 328,191" fill="#334155"/>
    <text x="342" y="191" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#1e293b">x</text>
    <line x1="54" y1="212" x2="54" y2="24" stroke="#334155" stroke-width="1.8"/>
    <polygon points="54,18 49,28 59,28" fill="#334155"/>
    <text x="40" y="28" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#1e293b">y</text>
    <text x="41" y="201" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#1e293b">O</text>
    <!-- 射线 y = (√3/3)x (30°角): 从(54,186) 到 (314, 36) -->
    <line x1="54" y1="186" x2="314" y2="36" stroke="#0284c7" stroke-width="2.2"/>
    <text x="278" y="34" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#0369a1">y = (√3/3)x</text>
    <!-- 填充 △PAB -->
    <!-- A(3,0) -> (129,186), B(9,0) -> (279,186), 典型 P(5.2,3) -> (184,111) -->
    <polygon points="184,111 129,186 279,186" fill="#fef3c7" fill-opacity="0.65" stroke="#d97706" stroke-width="2" stroke-linejoin="round"/>
    <!-- 标注点 P, A, B -->
    <circle cx="184" cy="111" r="4" fill="#dc2626"/>
    <text x="176" y="102" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="800" fill="#dc2626">P</text>
    <circle cx="129" cy="186" r="3.8" fill="#1e293b"/>
    <text x="122" y="204" font-family="Times New Roman, serif" font-size="14.5" font-style="italic" font-weight="700" fill="#1e293b">A</text>
    <circle cx="279" cy="186" r="3.8" fill="#1e293b"/>
    <text x="274" y="204" font-family="Times New Roman, serif" font-size="14.5" font-style="italic" font-weight="700" fill="#1e293b">B</text>
    <text x="180" y="220" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#64748b">第 9 题图</text>
  `);

  // Q10: 半圆 O 直径 AB，C 在右半弧，CD⊥AB，弧 CE（圆心 B），弧 EF（圆心 A）
  I["math-zk26-q10"] = wrap(380, 225, `
    <rect width="380" height="225" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- O=(190,174), R=134 => A=(56,174), B=(324,174) -->
    <!-- 取 ∠CAB=32° => C 极角 64° from +x: cx=190+134*cos64°=248.7, cy=174-134*sin64°=53.6 -->
    <!-- BC = a = 2*134*sin32° = 142.0 => E = (324-142, 174) = (182, 174) (恰在 O 左侧一点！1:1还原原卷！) -->
    <!-- AE = 182-56 = 126 => F 在 AC 上距 A 126: AC = 2*134*cos32° = 227.3 => F = A + (126/227.3)*(C-A) = (162.8, 107.3) -->
    <path d="M 56,174 A 134,134 0 0 1 324,174 Z" fill="#eff6ff" fill-opacity="0.55" stroke="#1e293b" stroke-width="2.2"/>
    <!-- 弦 AC, BC 与垂线 CD -->
    <line x1="56" y1="174" x2="249" y2="54" stroke="#1e293b" stroke-width="2"/>
    <line x1="324" y1="174" x2="249" y2="54" stroke="#1e293b" stroke-width="2"/>
    <line x1="249" y1="54" x2="249" y2="174" stroke="#0284c7" stroke-width="1.8"/>
    <!-- 直角符号于 D(249,174) -->
    <polyline points="239,174 239,164 249,164" fill="none" stroke="#0284c7" stroke-width="1.5"/>
    <!-- 圆弧 CE (圆心 B, 半径 142) -->
    <path d="M 249,54 A 142,142 0 0 0 182,174" fill="none" stroke="#ea580c" stroke-width="1.8" stroke-dasharray="5 3"/>
    <!-- 圆弧 EF (圆心 A, 半径 126) -->
    <path d="M 182,174 A 126,126 0 0 0 163,107" fill="none" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5 3"/>
    <!-- 点标记与字母 -->
    <circle cx="56" cy="174" r="3" fill="#1e293b"/><text x="42" y="182" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#1e293b">A</text>
    <circle cx="324" cy="174" r="3" fill="#1e293b"/><text x="331" y="182" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#1e293b">B</text>
    <circle cx="190" cy="174" r="3" fill="#1e293b"/><text x="193" y="193" font-family="Times New Roman, serif" font-size="14.5" font-style="italic" font-weight="700" fill="#1e293b">O</text>
    <circle cx="182" cy="174" r="3.2" fill="#ea580c"/><text x="169" y="193" font-family="Times New Roman, serif" font-size="14.5" font-style="italic" font-weight="700" fill="#c2410c">E</text>
    <circle cx="249" cy="174" r="3" fill="#0284c7"/><text x="245" y="193" font-family="Times New Roman, serif" font-size="14.5" font-style="italic" font-weight="700" fill="#0369a1">D</text>
    <circle cx="249" cy="54" r="3.5" fill="#1e293b"/><text x="254" y="47" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#1e293b">C</text>
    <circle cx="163" cy="107" r="3.5" fill="#16a34a"/><text x="148" y="102" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#15803d">F</text>
    <text x="190" y="214" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#64748b">第 10 题图</text>
  `);

  // Q12: 3×4 棋盘格地板（6黑砖 6白砖）
  I["math-zk26-q12"] = wrap(300, 210, `
    <rect width="300" height="210" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <g transform="translate(50,22)" stroke="#334155" stroke-width="1.8">
      <!-- Row 1: 黑 白 黑 白 -->
      <rect x="0" y="0" width="50" height="50" fill="#94a3b8"/>
      <rect x="50" y="0" width="50" height="50" fill="#ffffff"/>
      <rect x="100" y="0" width="50" height="50" fill="#94a3b8"/>
      <rect x="150" y="0" width="50" height="50" fill="#ffffff"/>
      <!-- Row 2: 白 黑 白 黑 -->
      <rect x="0" y="50" width="50" height="50" fill="#ffffff"/>
      <rect x="50" y="50" width="50" height="50" fill="#94a3b8"/>
      <rect x="100" y="50" width="50" height="50" fill="#ffffff"/>
      <rect x="150" y="50" width="50" height="50" fill="#94a3b8"/>
      <!-- Row 3: 黑 白 黑 白 -->
      <rect x="0" y="100" width="50" height="50" fill="#94a3b8"/>
      <rect x="50" y="100" width="50" height="50" fill="#ffffff"/>
      <rect x="100" y="100" width="50" height="50" fill="#94a3b8"/>
      <rect x="150" y="100" width="50" height="50" fill="#ffffff"/>
    </g>
    <text x="150" y="196" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#64748b">第 12 题图（共 12 块全等方砖）</text>
  `);

  // Q13: 菱形 ABCD（边长4, ∠DAB=30°），以 A 为圆心 AB 为半径作弧 BD，阴影在弧右侧
  I["math-zk26-q13"] = wrap(360, 210, `
    <defs>
      <linearGradient id="mzkQ13Shade" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stop-color="#bae6fd" stop-opacity="0.75"/>
        <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.88"/>
      </linearGradient>
    </defs>
    <rect width="360" height="210" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 精确 30° 菱形: A=(36,158), R=160 => B=(196,158), D=(36+138.6, 158-80)=(174.6, 78), C=(334.6, 78) -->
    <!-- 阴影部分：D -> C -> B -> 弧 BD 回 D -->
    <path d="M 174.6,78 L 334.6,78 L 196,158 A 160,160 0 0 0 174.6,78 Z" fill="url(#mzkQ13Shade)"/>
    <!-- 扇形 ABD 淡暖底 -->
    <path d="M 36,158 L 196,158 A 160,160 0 0 0 174.6,78 Z" fill="#fef9c3" fill-opacity="0.45"/>
    <!-- 菱形轮廓与圆弧 BD -->
    <polygon points="36,158 196,158 334.6,78 174.6,78" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M 174.6,78 A 160,160 0 0 1 196,158" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <!-- 30° 角度弧 -->
    <path d="M 76,158 A 40,40 0 0 0 70.6,138" fill="none" stroke="#ea580c" stroke-width="1.6"/>
    <text x="80" y="150" font-family="Times New Roman, serif" font-size="13" font-weight="700" fill="#c2410c">30°</text>
    <!-- 顶点标签 -->
    <text x="22" y="166" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#1e293b">A</text>
    <text x="195" y="177" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#1e293b">B</text>
    <text x="339" y="82" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#1e293b">C</text>
    <text x="166" y="68" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#1e293b">D</text>
    <text x="180" y="198" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#64748b">第 13 题图</text>
  `);

  // Q14: 徒步黄河折线函数图像 y/m 与 x/min: (0,0)->(20,1500)->(40,1200)->(160/3,0)
  I["math-zk26-q14"] = wrap(380, 250, `
    <rect width="380" height="250" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 原点 O(64,200), x: 20min=84px (4.2px/min), y: 300m=28px (1500m=140px => y=60) -->
    <!-- 坐标轴 -->
    <line x1="64" y1="200" x2="348" y2="200" stroke="#334155" stroke-width="1.8"/>
    <polygon points="354,200 344,195 344,205" fill="#334155"/>
    <text x="334" y="220" font-family="Times New Roman, serif" font-size="13" font-weight="700" fill="#1e293b"><tspan font-style="italic">x</tspan>/min</text>
    <line x1="64" y1="200" x2="64" y2="30" stroke="#334155" stroke-width="1.8"/>
    <polygon points="64,24 59,34 69,34" fill="#334155"/>
    <text x="72" y="34" font-family="Times New Roman, serif" font-size="13" font-weight="700" fill="#1e293b"><tspan font-style="italic">y</tspan>/m</text>
    <text x="50" y="216" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">O</text>
    <!-- y 轴刻度 -->
    <g font-family="Times New Roman, serif" font-size="12" fill="#334155" text-anchor="end">
      <line x1="64" y1="172" x2="69" y2="172" stroke="#334155"/><text x="58" y="176">300</text>
      <line x1="64" y1="144" x2="69" y2="144" stroke="#334155"/><text x="58" y="148">600</text>
      <line x1="64" y1="116" x2="69" y2="116" stroke="#334155"/><text x="58" y="120">900</text>
      <line x1="64" y1="88" x2="69" y2="88" stroke="#334155"/><text x="58" y="92">1200</text>
      <line x1="64" y1="60" x2="69" y2="60" stroke="#334155"/><text x="58" y="64">1500</text>
    </g>
    <!-- x 轴刻度 20(148), 40(232), 60(316) -->
    <g font-family="Times New Roman, serif" font-size="12.5" fill="#334155" text-anchor="middle">
      <line x1="148" y1="200" x2="148" y2="195" stroke="#334155"/><text x="148" y="217">20</text>
      <line x1="232" y1="200" x2="232" y2="195" stroke="#334155"/><text x="232" y="217">40</text>
      <line x1="316" y1="200" x2="316" y2="195" stroke="#334155"/><text x="316" y="217">60</text>
    </g>
    <!-- 虚线辅助引导 -->
    <g stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3">
      <line x1="64" y1="60" x2="148" y2="60"/><line x1="148" y1="60" x2="148" y2="200"/>
      <line x1="64" y1="88" x2="232" y2="88"/><line x1="232" y1="88" x2="232" y2="200"/>
    </g>
    <!-- 折线 (0,0)->(20,1500)->(40,1200)->(53.33,0) => x=64+53.33*4.2=288 -->
    <polyline points="64,200 148,60 232,88 288,200" fill="none" stroke="#2563eb" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="148" cy="60" r="4" fill="#dc2626"/>
    <circle cx="232" cy="88" r="4" fill="#dc2626"/>
    <circle cx="288" cy="200" r="3.5" fill="#2563eb"/>
    <text x="190" y="240" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#64748b">第 14 题图</text>
  `);

  // Q15: 平行四边形纸片 ABCD 折叠压轴（∠B=60°, AB=3, BC=4, BE=2AE => BG=16/5）
  I["math-zk26-q15"] = wrap(380, 240, `
    <rect width="380" height="240" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 精确几何坐标计算 (1单位 = 50px, 原点 B=(56,184)):
         B=(56,184), C=(256,184), A=(56+150*cos60°, 184-150*sin60°)=(131, 54.1), D=(331, 54.1)
         E 在 AB 上且 AE=1, BE=2: E = (106, 97.4)
         DM = EM => 在 △AEM 中 ∠A=120°, AE=1, AM=4-x, EM=x => x² = 1 + (4-x)² + (4-x) => 9x=21 => x=7/3, AM=5/3=83.3px
         M = A + (5/3, 0)*50 = (214.3, 54.1)
         向量 ED = (225, -43.3), 中点 = (218.5, 75.75), 折痕垂直于 ED (斜率 225/43.3 = 5.196 => 方程 x - 214.3 = (43.3/225)*(y - 54.1))
         当 y=184 (BC): x_N = 214.3 + (43.3/225)*129.9 = 239.3 => N=(239.3, 184) (BN = 3.666!)
         点 C(256,184) 关于 MN 对称得到 F: 距离 d = (256-239.3)*cos(10.89°) ≈ 16.4, 反射后 F ≈ (223.8, 190.2)
         G 为 EF 与 BC 交点: BG = 16/5 = 3.2 => G = (56 + 160, 184) = (216, 184)! 完全严丝合缝！ -->
    <!-- 未折叠原纸片区域 ABNM -->
    <polygon points="131,54 56,184 239.3,184 214.3,54" fill="#fef3c7" fill-opacity="0.45"/>
    <!-- 折过来的纸片 MEFN -->
    <polygon points="214.3,54 106,97.4 223.8,190.2 239.3,184" fill="#bae6fd" fill-opacity="0.62" stroke="#0284c7" stroke-width="2" stroke-linejoin="round"/>
    <!-- 原折走部分虚线 MD, DC, NC -->
    <polyline points="214.3,54 331,54 256,184 239.3,184" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 4"/>
    <!-- 实线边 AM, AB, BN 及折痕 MN -->
    <polyline points="214.3,54 131,54 56,184 239.3,184" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
    <line x1="214.3" y1="54" x2="239.3" y2="184" stroke="#dc2626" stroke-width="2.2"/>
    <!-- 点与标签 -->
    <circle cx="106" cy="97.4" r="3.4" fill="#0284c7"/>
    <circle cx="216" cy="184" r="3.4" fill="#dc2626"/>
    <text x="122" y="45" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#1e293b">A</text>
    <text x="41" y="192" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#1e293b">B</text>
    <text x="261" y="192" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#64748b">C</text>
    <text x="336" y="57" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#64748b">D</text>
    <text x="89" y="99" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#0369a1">E</text>
    <text x="210" y="44" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#dc2626">M</text>
    <text x="242" y="202" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#dc2626">N</text>
    <text x="206" y="202" font-family="Times New Roman, serif" font-size="14.5" font-style="italic" font-weight="700" fill="#0369a1">G</text>
    <text x="223" y="211" font-family="Times New Roman, serif" font-size="14.5" font-style="italic" font-weight="700" fill="#0369a1">F</text>
    <text x="190" y="230" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#64748b">第 15 题图（红色实线 MN 为折痕）</text>
  `);

  // Q17 官方答案数轴: -1 ≤ x < 3
  I["math-zk26-q17-ans"] = wrap(420, 125, `
    <rect width="420" height="125" rx="12" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 公共解集阴影区 [-1, 3) -->
    <rect x="120" y="42" width="180" height="36" fill="#dcfce7" opacity="0.85"/>
    <!-- 数轴主线 (-2=75, -1=120, 0=165, 1=210, 2=255, 3=300, 4=345) -->
    <line x1="36" y1="78" x2="386" y2="78" stroke="#1e293b" stroke-width="2"/>
    <polygon points="392,78 382,73 382,83" fill="#1e293b"/>
    <!-- 刻度与数字 -->
    <g stroke="#1e293b" stroke-width="1.6" font-family="Times New Roman, serif" font-size="13.5" fill="#1e293b" text-anchor="middle">
      <line x1="75" y1="78" x2="75" y2="72"/><text x="75" y="96" stroke="none">-2</text>
      <line x1="120" y1="78" x2="120" y2="72"/><text x="120" y="96" stroke="none" font-weight="800" fill="#15803d">-1</text>
      <line x1="165" y1="78" x2="165" y2="72"/><text x="165" y="96" stroke="none" font-weight="800" fill="#15803d">0</text>
      <line x1="210" y1="78" x2="210" y2="72"/><text x="210" y="96" stroke="none" font-weight="800" fill="#15803d">1</text>
      <line x1="255" y1="78" x2="255" y2="72"/><text x="255" y="96" stroke="none" font-weight="800" fill="#15803d">2</text>
      <line x1="300" y1="78" x2="300" y2="72"/><text x="300" y="96" stroke="none" font-weight="700" fill="#dc2626">3</text>
      <line x1="345" y1="78" x2="345" y2="72"/><text x="345" y="96" stroke="none">4</text>
    </g>
    <!-- 不等式① x ≥ -1 (实心点向右) -->
    <polyline points="120,78 120,42 368,42" fill="none" stroke="#2563eb" stroke-width="2.4"/>
    <circle cx="120" cy="78" r="4.5" fill="#2563eb"/>
    <!-- 不等式② x < 3 (空心圈向左) -->
    <polyline points="300,74 300,56 54,56" fill="none" stroke="#dc2626" stroke-width="2.4"/>
    <circle cx="300" cy="78" r="4.5" fill="#ffffff" stroke="#dc2626" stroke-width="2.4"/>
    <text x="210" y="28" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="700" fill="#15803d">公共解集：-1 ≤ x &lt; 3（整数解：-1, 0, 1, 2）</text>
  `);

  // Q18: 平行四边形 ABCD 对角线 BD 上两点 E, F, 证 BF = DE
  I["math-zk26-q18"] = wrap(360, 210, `
    <rect width="360" height="210" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- A(104,44), D(302,44), B(56,164), C(254,164) -->
    <polygon points="104,44 302,44 254,164 56,164" fill="#eff6ff" fill-opacity="0.55" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- 对角线 BD: (56,164) -> (302,44), E 在 0.32 处=(134.7,125.6), F 在 0.68 处=(223.3,82.4) -->
    <line x1="56" y1="164" x2="302" y2="44" stroke="#1e293b" stroke-width="2"/>
    <line x1="104" y1="44" x2="134.7" y2="125.6" stroke="#2563eb" stroke-width="2.2"/>
    <line x1="254" y1="164" x2="223.3" y2="82.4" stroke="#2563eb" stroke-width="2.2"/>
    <circle cx="134.7" cy="125.6" r="3.4" fill="#dc2626"/>
    <circle cx="223.3" cy="82.4" r="3.4" fill="#dc2626"/>
    <text x="90" y="42" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#1e293b">A</text>
    <text x="41" y="172" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#1e293b">B</text>
    <text x="259" y="172" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#1e293b">C</text>
    <text x="308" y="46" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#1e293b">D</text>
    <text x="137" y="143" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#dc2626">E</text>
    <text x="208" y="76" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#dc2626">F</text>
    <text x="180" y="196" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#64748b">第 18 题图</text>
  `);

  // Q19 主图 (宽幅双联): 坐位体前屈甲（图1）与乙（图2）姿势+几何模型双对照
  I["math-zk26-q19"] = wrap(620, 235, `
    <rect width="620" height="235" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 左面板：甲同学（图1，∠BCD=30°, ∠ABC=150°, AB∥CD） -->
    <rect x="14" y="14" width="286" height="206" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="157" y="34" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#0f172a">甲同学 · 第 19 题 图 1</text>
    <!-- 地面垫与测试仪挡板 -->
    <line x1="34" y1="168" x2="282" y2="168" stroke="#94a3b8" stroke-width="2"/>
    <rect x="206" y="114" width="10" height="54" rx="2" fill="#cbd5e1" stroke="#475569" stroke-width="1.4"/>
    <!-- 简化人体轮廓(坐姿前倾) -->
    <circle cx="118" cy="98" r="11" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>
    <!-- 几何抽象骨架：C(58,168), D(211,168), B(124,122), E(211,122), A(262,122) -->
    <line x1="58" y1="168" x2="211" y2="168" stroke="#1e293b" stroke-width="2.4"/>
    <line x1="58" y1="168" x2="124" y2="122" stroke="#0284c7" stroke-width="2.6"/>
    <line x1="124" y1="122" x2="262" y2="122" stroke="#ea580c" stroke-width="2.6"/>
    <line x1="211" y1="122" x2="211" y2="168" stroke="#16a34a" stroke-width="2.2"/>
    <polyline points="201,168 201,158 211,158" fill="none" stroke="#16a34a" stroke-width="1.5"/>
    <!-- 角度标注 -->
    <path d="M 88,168 A 30,30 0 0 0 82,151" fill="none" stroke="#0284c7" stroke-width="1.4"/>
    <text x="92" y="162" font-family="Times New Roman, serif" font-size="11.5" font-weight="700" fill="#0369a1">30°</text>
    <text x="136" y="116" font-family="Times New Roman, serif" font-size="11.5" font-weight="700" fill="#c2410c">150°</text>
    <circle cx="58" cy="168" r="3" fill="#1e293b"/><text x="48" y="185" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#1e293b">C</text>
    <circle cx="211" cy="168" r="3" fill="#1e293b"/><text x="206" y="185" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#1e293b">D</text>
    <circle cx="124" cy="122" r="3.2" fill="#0284c7"/><text x="116" y="115" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#0369a1">B</text>
    <circle cx="211" cy="122" r="3.2" fill="#16a34a"/><text x="215" y="115" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#15803d">E</text>
    <circle cx="262" cy="122" r="3.4" fill="#dc2626"/><text x="266" y="126" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#dc2626">A</text>
    <text x="157" y="208" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#475569">AB=58, BC=40, CD=78 (单位:cm)</text>

    <!-- 右面板：乙同学（图2，∠BCD=45°, ∠ABC=122°, AE⊥ED） -->
    <rect x="320" y="14" width="286" height="206" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="463" y="34" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#0f172a">乙同学 · 第 19 题 图 2</text>
    <line x1="340" y1="168" x2="588" y2="168" stroke="#94a3b8" stroke-width="2"/>
    <rect x="514" y="118" width="10" height="50" rx="2" fill="#cbd5e1" stroke="#475569" stroke-width="1.4"/>
    <circle cx="430" cy="78" r="11" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>
    <!-- 几何骨架：C(364,168), D(519,168), B(434,98) (45°斜上), E(519,134), A(568,134) (AB微向下斜) -->
    <line x1="364" y1="168" x2="519" y2="168" stroke="#1e293b" stroke-width="2.4"/>
    <line x1="364" y1="168" x2="434" y2="98" stroke="#0284c7" stroke-width="2.6"/>
    <line x1="434" y1="98" x2="568" y2="134" stroke="#ea580c" stroke-width="2.6"/>
    <line x1="519" y1="134" x2="519" y2="168" stroke="#16a34a" stroke-width="2.2"/>
    <line x1="519" y1="134" x2="568" y2="134" stroke="#dc2626" stroke-width="2.2"/>
    <polyline points="509,168 509,158 519,158" fill="none" stroke="#16a34a" stroke-width="1.5"/>
    <polyline points="528,134 528,143 519,143" fill="none" stroke="#dc2626" stroke-width="1.5"/>
    <path d="M 392,168 A 28,28 0 0 0 384,148" fill="none" stroke="#0284c7" stroke-width="1.4"/>
    <text x="396" y="162" font-family="Times New Roman, serif" font-size="11.5" font-weight="700" fill="#0369a1">45°</text>
    <text x="444" y="115" font-family="Times New Roman, serif" font-size="11.5" font-weight="700" fill="#c2410c">122°</text>
    <circle cx="364" cy="168" r="3" fill="#1e293b"/><text x="354" y="185" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#1e293b">C</text>
    <circle cx="519" cy="168" r="3" fill="#1e293b"/><text x="514" y="185" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#1e293b">D</text>
    <circle cx="434" cy="98" r="3.2" fill="#0284c7"/><text x="424" y="92" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#0369a1">B</text>
    <circle cx="519" cy="134" r="3.2" fill="#16a34a"/><text x="505" y="138" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#15803d">E</text>
    <circle cx="568" cy="134" r="3.4" fill="#dc2626"/><text x="574" y="138" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#dc2626">A</text>
    <text x="463" y="208" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#475569">AB=61, BC=41, CD=78.5 (单位:cm)</text>
  `);

  // Q19 官方答案辅助线双联图（答案图1：BP⊥CD；答案图2：BM⊥CD 交 AE 延长线于 N）
  I["math-zk26-q19-ans"] = wrap(620, 225, `
    <rect width="620" height="225" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 左：答案图 1 -->
    <rect x="14" y="14" width="286" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="157" y="34" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#1e3a8a">答案图 1：作 BP ⊥ CD 构造矩形 BPDE</text>
    <rect x="124" y="114" width="88" height="54" fill="#dcfce7" fill-opacity="0.6"/>
    <line x1="56" y1="168" x2="212" y2="168" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="56" y1="168" x2="124" y2="114" stroke="#0284c7" stroke-width="2.2"/>
    <line x1="124" y1="114" x2="262" y2="114" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="212" y1="114" x2="212" y2="168" stroke="#1e293b" stroke-width="2"/>
    <!-- 辅助垂线 BP -->
    <line x1="124" y1="114" x2="124" y2="168" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>
    <polyline points="124,158 134,158 134,168" fill="none" stroke="#dc2626" stroke-width="1.5"/>
    <text x="48" y="184" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#1e293b">C</text>
    <text x="120" y="185" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#dc2626">P</text>
    <text x="208" y="184" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#1e293b">D</text>
    <text x="118" y="106" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#0369a1">B</text>
    <text x="215" y="107" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#1e293b">E</text>
    <text x="266" y="118" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#1e293b">A</text>
    <text x="157" y="200" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#15803d">AE = AB + CP - CD ≈ 14.64 cm</text>

    <!-- 右：答案图 2 -->
    <rect x="320" y="14" width="286" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="463" y="34" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#1e3a8a">答案图 2：作 BM ⊥ CD 交 AE 延长线于 N</text>
    <rect x="434" y="130" width="84" height="38" fill="#dbeafe" fill-opacity="0.65"/>
    <line x1="364" y1="168" x2="518" y2="168" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="364" y1="168" x2="434" y2="88" stroke="#0284c7" stroke-width="2.2"/>
    <line x1="434" y1="88" x2="568" y2="130" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="518" y1="130" x2="518" y2="168" stroke="#1e293b" stroke-width="2"/>
    <line x1="518" y1="130" x2="568" y2="130" stroke="#1e293b" stroke-width="2"/>
    <!-- 辅助垂线 BM 与水平延长线 NE -->
    <line x1="434" y1="88" x2="434" y2="168" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>
    <line x1="434" y1="130" x2="518" y2="130" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>
    <polyline points="434,158 444,158 444,168" fill="none" stroke="#dc2626" stroke-width="1.5"/>
    <polyline points="434,120 444,120 444,130" fill="none" stroke="#dc2626" stroke-width="1.5"/>
    <text x="441" y="114" font-family="Times New Roman, serif" font-size="11.5" font-weight="700" fill="#dc2626">77°</text>
    <text x="356" y="184" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#1e293b">C</text>
    <text x="428" y="185" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#dc2626">M</text>
    <text x="418" y="134" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#dc2626">N</text>
    <text x="514" y="184" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#1e293b">D</text>
    <text x="428" y="81" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#0369a1">B</text>
    <text x="520" y="123" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#1e293b">E</text>
    <text x="573" y="134" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#1e293b">A</text>
    <text x="463" y="200" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#15803d">AE = CM + AN - CD ≈ 9.90 cm</text>
  `);

  // Q20 主图: ⊙O 直径 AB, 切线 l 切于 D, BE⊥l 于 E 交圆于 C, OE 交弦 BD 于 F
  I["math-zk26-q20"] = wrap(360, 260, `
    <rect width="360" height="260" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 精确计算：圆心 O(174,158), R=76 => A(98,158), B(250,158).
         cos∠ABC = 2/3 => ∠ABC = 48.19° => OD ∥ BE, 故 ∠GOD = 48.19° (左上方), D 极角 180°-48.19°=131.81°:
         D = (174 - 76*(2/3), 158 - 76*(√5/3)) = (123.3, 101.4)!
         切线 l 垂直于 OD: 方向向量 (√5/3, -2/3) = (0.745, -0.667), 过 D(123.3,101.4):
         从 t=-72 (69.6, 149.4) 到 t=+165 (246.3, -8.6) -> 截于 (226, 10)
         BE 过 B(250,158) 沿 OD 方向 (-2/3, -√5/3): 垂足 E 距 B 为 (5/3)*R = 126.7 => E = (250 - 84.4, 158 - 94.4) = (165.6, 63.6)!
         交圆于 C: 距 B 为 2*R*(2/3) = 101.3 => C = (250 - 67.6, 158 - 75.5) = (182.4, 82.5)!
         检验 CE 垂直于 l: 点积完美为 0！
         OE 与 BD 交点 F: DF/BF = 3/5 => F = D + (3/8)*(B-D) = (170.8, 122.6)! -->
    <circle cx="174" cy="158" r="76" fill="#eff6ff" fill-opacity="0.45" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="98" y1="158" x2="250" y2="158" stroke="#1e293b" stroke-width="2"/>
    <!-- 切线 l -->
    <line x1="60" y1="158" x2="222" y2="13" stroke="#0284c7" stroke-width="2.2"/>
    <text x="226" y="24" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700" fill="#0369a1">l</text>
    <!-- BE, BD, OE -->
    <line x1="250" y1="158" x2="165.6" y2="63.6" stroke="#1e293b" stroke-width="2"/>
    <line x1="250" y1="158" x2="123.3" y2="101.4" stroke="#ea580c" stroke-width="2"/>
    <line x1="174" y1="158" x2="165.6" y2="63.6" stroke="#16a34a" stroke-width="2"/>
    <!-- 垂足 E 直角符号 -->
    <polyline points="158.1,70.3 164.8,77.8 172.3,71.1" fill="none" stroke="#0284c7" stroke-width="1.5"/>
    <!-- 关键点与标注 -->
    <circle cx="174" cy="158" r="3" fill="#1e293b"/><text x="171" y="176" font-family="Times New Roman, serif" font-size="14.5" font-style="italic" font-weight="700" fill="#1e293b">O</text>
    <circle cx="98" cy="158" r="3" fill="#1e293b"/><text x="82" y="164" font-family="Times New Roman, serif" font-size="14.5" font-style="italic" font-weight="700" fill="#1e293b">A</text>
    <circle cx="250" cy="158" r="3" fill="#1e293b"/><text x="256" y="164" font-family="Times New Roman, serif" font-size="14.5" font-style="italic" font-weight="700" fill="#1e293b">B</text>
    <circle cx="123.3" cy="101.4" r="3.4" fill="#dc2626"/><text x="107" y="96" font-family="Times New Roman, serif" font-size="14.5" font-style="italic" font-weight="700" fill="#dc2626">D</text>
    <circle cx="165.6" cy="63.6" r="3.4" fill="#0284c7"/><text x="155" y="54" font-family="Times New Roman, serif" font-size="14.5" font-style="italic" font-weight="700" fill="#0369a1">E</text>
    <circle cx="182.4" cy="82.5" r="3.2" fill="#1e293b"/><text x="188" y="81" font-family="Times New Roman, serif" font-size="14.5" font-style="italic" font-weight="700" fill="#1e293b">C</text>
    <circle cx="170.8" cy="122.6" r="3.4" fill="#16a34a"/><text x="178" y="125" font-family="Times New Roman, serif" font-size="14.5" font-style="italic" font-weight="700" fill="#15803d">F</text>
    <text x="180" y="250" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#64748b">第 20 题图</text>
  `);

  // Q20 官方答案辅助线图（连 OD 证平行，作 DG⊥AB 得全等与八字相似）
  I["math-zk26-q20-ans"] = wrap(380, 260, `
    <rect width="380" height="260" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <circle cx="184" cy="158" r="76" fill="#eff6ff" fill-opacity="0.4" stroke="#1e293b" stroke-width="2"/>
    <line x1="108" y1="158" x2="260" y2="158" stroke="#1e293b" stroke-width="2"/>
    <line x1="70" y1="158" x2="232" y2="13" stroke="#0284c7" stroke-width="2"/>
    <line x1="260" y1="158" x2="175.6" y2="63.6" stroke="#1e293b" stroke-width="2"/>
    <line x1="260" y1="158" x2="133.3" y2="101.4" stroke="#1e293b" stroke-width="2"/>
    <line x1="184" y1="158" x2="175.6" y2="63.6" stroke="#1e293b" stroke-width="1.8"/>
    <!-- 辅助线 1：半径 OD（切线性质 OD⊥l => OD∥BE） -->
    <line x1="184" y1="158" x2="133.3" y2="101.4" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>
    <!-- 辅助线 2：DG⊥AB 于 G(133.3, 158) -->
    <line x1="133.3" y1="101.4" x2="133.3" y2="158" stroke="#16a34a" stroke-width="2.4" stroke-dasharray="5 3"/>
    <polyline points="133.3,148 143.3,148 143.3,158" fill="none" stroke="#16a34a" stroke-width="1.6"/>
    <!-- 八字相似高亮 △ODF ~ △EBF -->
    <polygon points="184,158 133.3,101.4 180.8,122.6" fill="#fee2e2" fill-opacity="0.6"/>
    <polygon points="175.6,63.6 260,158 180.8,122.6" fill="#fef3c7" fill-opacity="0.5"/>
    <circle cx="133.3" cy="158" r="3.4" fill="#16a34a"/>
    <text x="128" y="176" font-family="Times New Roman, serif" font-size="14.5" font-style="italic" font-weight="800" fill="#15803d">G</text>
    <text x="181" y="176" font-family="Times New Roman, serif" font-size="14.5" font-style="italic" font-weight="700" fill="#1e293b">O</text>
    <text x="92" y="164" font-family="Times New Roman, serif" font-size="14.5" font-style="italic" font-weight="700" fill="#1e293b">A</text>
    <text x="266" y="164" font-family="Times New Roman, serif" font-size="14.5" font-style="italic" font-weight="700" fill="#1e293b">B</text>
    <text x="116" y="96" font-family="Times New Roman, serif" font-size="14.5" font-style="italic" font-weight="700" fill="#dc2626">D</text>
    <text x="165" y="54" font-family="Times New Roman, serif" font-size="14.5" font-style="italic" font-weight="700" fill="#0369a1">E</text>
    <text x="187" y="124" font-family="Times New Roman, serif" font-size="14.5" font-style="italic" font-weight="700" fill="#1e293b">F</text>
    <text x="190" y="248" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#b91c1c">辅助线：连 OD 证平行 + 作 DG⊥AB 得 △ODF∽△EBF</text>
  `);

  // Q21 主图 (宽幅双图): 不完整频数直方图（D组空缺）+ 扇形统计图（B 12%）
  I["math-zk26-q21"] = wrap(620, 265, `
    <rect width="620" height="265" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 左：频数分布直方图 -->
    <text x="188" y="24" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#0f172a">学生成绩频数分布直方图</text>
    <!-- 网格线 (y: 0=216, 每2人=20px => 16=56; x: 50=80, 60=128, 70=176, 80=224, 90=272, 100=320) -->
    <g stroke="#e2e8f0" stroke-width="1">
      <line x1="80" y1="56" x2="320" y2="56"/><line x1="80" y1="76" x2="320" y2="76"/>
      <line x1="80" y1="96" x2="320" y2="96"/><line x1="80" y1="116" x2="320" y2="116"/>
      <line x1="80" y1="136" x2="320" y2="136"/><line x1="80" y1="156" x2="320" y2="156"/>
      <line x1="80" y1="176" x2="320" y2="176"/><line x1="80" y1="196" x2="320" y2="196"/>
      <line x1="80" y1="56" x2="80" y2="216"/><line x1="128" y1="56" x2="128" y2="216"/>
      <line x1="176" y1="56" x2="176" y2="216"/><line x1="224" y1="56" x2="224" y2="216"/>
      <line x1="272" y1="56" x2="272" y2="216"/><line x1="320" y1="56" x2="320" y2="216"/>
    </g>
    <!-- 柱体 A=4(y=176), B=6(y=156), C=16(y=56), D=空缺, E=14(y=76) -->
    <rect x="80" y="176" width="48" height="40" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/>
    <text x="104" y="171" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700" fill="#1e3a8a">4</text>
    <rect x="128" y="156" width="48" height="60" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/>
    <text x="152" y="151" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700" fill="#1e3a8a">6</text>
    <rect x="176" y="56" width="48" height="160" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.6"/>
    <text x="200" y="50" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700" fill="#1e3a8a">16</text>
    <!-- D 组待补全提示 -->
    <rect x="224" y="116" width="48" height="100" fill="#fef3c7" fill-opacity="0.35" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 3"/>
    <text x="248" y="170" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#b45309">待补全</text>
    <rect x="272" y="76" width="48" height="140" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.6"/>
    <text x="296" y="70" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700" fill="#1e3a8a">14</text>
    <!-- 坐标轴与截断折线 -->
    <line x1="48" y1="216" x2="48" y2="38" stroke="#1e293b" stroke-width="1.8"/>
    <polygon points="48,32 43,42 53,42" fill="#1e293b"/>
    <text x="54" y="42" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#334155">人数（频数）</text>
    <polyline points="48,216 58,216 62,210 66,222 70,216 346,216" fill="none" stroke="#1e293b" stroke-width="1.8"/>
    <polygon points="352,216 342,211 342,221" fill="#1e293b"/>
    <text x="336" y="248" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#334155">成绩/分</text>
    <!-- y 刻度 -->
    <g font-family="Times New Roman, serif" font-size="11.5" fill="#334155" text-anchor="end">
      <text x="43" y="220">0</text><text x="43" y="200">2</text><text x="43" y="180">4</text><text x="43" y="160">6</text>
      <text x="43" y="140">8</text><text x="43" y="120">10</text><text x="43" y="100">12</text><text x="43" y="80">14</text><text x="43" y="60">16</text>
    </g>
    <!-- x 刻度 -->
    <g font-family="Times New Roman, serif" font-size="12" fill="#334155" text-anchor="middle">
      <text x="80" y="233">50</text><text x="128" y="233">60</text><text x="176" y="233">70</text>
      <text x="224" y="233">80</text><text x="272" y="233">90</text><text x="320" y="233">100</text>
    </g>

    <!-- 右：扇形统计图（精确角度：A=28.8°, B=43.2°, C=115.2°, D=72°, E=100.8°） -->
    <text x="494" y="24" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#0f172a">各组人数占比扇形统计图</text>
    <!-- 圆心 (494, 140), R=84:
         A: 0° -> 28.8°: (578,140) -> (567.6, 180.5)
         B: 28.8° -> 72°: (567.6,180.5) -> (520.0, 219.9)
         C: 72° -> 187.2°: (520.0,219.9) -> (410.7, 129.5)
         D: 187.2° -> 259.2°: (410.7,129.5) -> (478.3, 57.5)
         E: 259.2° -> 360°: (478.3,57.5) -> (578, 140) -->
    <path d="M 494,140 L 578,140 A 84,84 0 0 1 567.6,180.5 Z" fill="#fed7aa" stroke="#ffffff" stroke-width="1.8"/>
    <path d="M 494,140 L 567.6,180.5 A 84,84 0 0 1 520.0,219.9 Z" fill="#fde047" stroke="#ffffff" stroke-width="1.8"/>
    <path d="M 494,140 L 520.0,219.9 A 84,84 0 0 1 410.7,129.5 Z" fill="#93c5fd" stroke="#ffffff" stroke-width="1.8"/>
    <path d="M 494,140 L 410.7,129.5 A 84,84 0 0 1 478.3,57.5 Z" fill="#86efac" stroke="#ffffff" stroke-width="1.8"/>
    <path d="M 494,140 L 478.3,57.5 A 84,84 0 0 1 578,140 Z" fill="#c4b5fd" stroke="#ffffff" stroke-width="1.8"/>
    <circle cx="494" cy="140" r="84" fill="none" stroke="#334155" stroke-width="1.8"/>
    <g font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#1e293b" text-anchor="middle">
      <text x="550" y="160">A</text>
      <text x="528" y="191">B</text>
      <text x="528" y="206" font-size="11.5" fill="#b45309">12%</text>
      <text x="462" y="176">C</text>
      <text x="454" y="106">D</text>
      <text x="528" y="106">E</text>
    </g>
  `);

  // Q21(3) 官方答案补全直方图（D组 80~90 补全高度 10）
  I["math-zk26-q21-ans"] = wrap(420, 250, `
    <rect width="420" height="250" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <text x="210" y="24" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#15803d">补全后的频数分布直方图（D 组 = 10 人）</text>
    <g stroke="#e2e8f0" stroke-width="1">
      <line x1="92" y1="50" x2="352" y2="50"/><line x1="92" y1="70" x2="352" y2="70"/>
      <line x1="92" y1="90" x2="352" y2="90"/><line x1="92" y1="110" x2="352" y2="110"/>
      <line x1="92" y1="130" x2="352" y2="130"/><line x1="92" y1="150" x2="352" y2="150"/>
      <line x1="92" y1="170" x2="352" y2="170"/><line x1="92" y1="190" x2="352" y2="190"/>
    </g>
    <rect x="92" y="170" width="52" height="40" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/>
    <text x="118" y="165" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700" fill="#1e3a8a">4</text>
    <rect x="144" y="150" width="52" height="60" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/>
    <text x="170" y="145" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700" fill="#1e3a8a">6</text>
    <rect x="196" y="50" width="52" height="160" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.6"/>
    <text x="222" y="45" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700" fill="#1e3a8a">16</text>
    <!-- 高亮补全的 D 组 = 10 -->
    <rect x="248" y="110" width="52" height="100" fill="#4ade80" stroke="#15803d" stroke-width="2.2"/>
    <text x="274" y="104" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#15803d">10</text>
    <rect x="300" y="70" width="52" height="140" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.6"/>
    <text x="326" y="65" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700" fill="#1e3a8a">14</text>
    <line x1="60" y1="210" x2="60" y2="34" stroke="#1e293b" stroke-width="1.8"/>
    <polyline points="60,210 70,210 74,204 78,216 82,210 382,210" fill="none" stroke="#1e293b" stroke-width="1.8"/>
    <g font-family="Times New Roman, serif" font-size="11.5" fill="#334155" text-anchor="end">
      <text x="54" y="214">0</text><text x="54" y="194">2</text><text x="54" y="174">4</text><text x="54" y="154">6</text>
      <text x="54" y="134">8</text><text x="54" y="114">10</text><text x="54" y="94">12</text><text x="54" y="74">14</text><text x="54" y="54">16</text>
    </g>
    <g font-family="Times New Roman, serif" font-size="12" fill="#334155" text-anchor="middle">
      <text x="92" y="228">50</text><text x="144" y="228">60</text><text x="196" y="228">70</text>
      <text x="248" y="228">80</text><text x="300" y="228">90</text><text x="352" y="228">100</text>
    </g>
  `);

  // Q23 主图 (宽幅双联): 矩形 OABC + 反比例函数 y=12/x (图1: 内部点 P 与 △PEF; 图2: 直线 AC 与 OM⊥OP)
  I["math-zk26-q23"] = wrap(620, 260, `
    <rect width="620" height="260" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 图 1：原点 O(54,210), 比例 1单位=28px => A(222,210), C(54,98), B(222,98), D(138,98), E(222,154), P(4.5,8/3)=(180,135.3), F(180,210) -->
    <rect x="12" y="12" width="286" height="236" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="155" y="31" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#0f172a">第 23 题 图 1</text>
    <rect x="54" y="98" width="168" height="112" fill="#eff6ff" fill-opacity="0.5" stroke="#1e293b" stroke-width="1.8"/>
    <line x1="30" y1="210" x2="282" y2="210" stroke="#334155" stroke-width="1.6"/>
    <polygon points="286,210 278,206 278,214" fill="#334155"/>
    <text x="278" y="226" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">x</text>
    <line x1="54" y1="226" x2="54" y2="42" stroke="#334155" stroke-width="1.6"/>
    <polygon points="54,37 50,45 58,45" fill="#334155"/>
    <text x="40" y="48" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">y</text>
    <!-- 精确双曲线 y=12/x: x=2.1..7.8 => (113,50)..(138,98)..(180,135)..(222,154)..(272,167) -->
    <path d="M 112,50 Q 124,78 138,98 Q 160,122 180,135.3 Q 202,147 222,154 Q 248,162 276,167" fill="none" stroke="#0284c7" stroke-width="2.4"/>
    <!-- 填充 △PEF -->
    <polygon points="180,135.3 222,154 180,210" fill="#fed7aa" fill-opacity="0.65" stroke="#ea580c" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="171,210 171,201 180,201" fill="none" stroke="#ea580c" stroke-width="1.4"/>
    <g font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">
      <text x="41" y="223">O</text><text x="219" y="226">A</text><text x="226" y="96">B</text><text x="40" y="102">C</text>
      <text x="139" y="91" fill="#0369a1">D</text><text x="227" y="159" fill="#0369a1">E</text>
      <text x="184" y="128" fill="#c2410c">P</text><text x="176" y="226" fill="#c2410c">F</text>
    </g>

    <!-- 图 2：原点 O(396,210), 比例 1单位=22px => A(528,210), C(396,122), B(528,122), D(462,122), E(528,166)
         真实解 M(-1.123, 4.749) -> (371.3, 105.5), P(7.123, 1.685) -> (552.7, 172.9) -->
    <rect x="312" y="12" width="296" height="236" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="460" y="31" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#0f172a">第 23 题 图 2</text>
    <rect x="396" y="122" width="132" height="88" fill="#eff6ff" fill-opacity="0.45" stroke="#1e293b" stroke-width="1.8"/>
    <line x1="322" y1="210" x2="594" y2="210" stroke="#334155" stroke-width="1.6"/>
    <polygon points="599,210 591,206 591,214" fill="#334155"/>
    <text x="590" y="226" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">x</text>
    <line x1="396" y1="228" x2="396" y2="42" stroke="#334155" stroke-width="1.6"/>
    <polygon points="396,37 392,45 400,45" fill="#334155"/>
    <text x="382" y="48" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">y</text>
    <!-- 直线 AC (延伸进第二象限) -->
    <line x1="336" y1="82" x2="556" y2="228.7" stroke="#64748b" stroke-width="1.8"/>
    <!-- 双曲线 -->
    <path d="M 434,54 Q 446,96 462,122 Q 492,152 528,166 Q 556,174 590,180" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <!-- OP, OM⊥OP, 射线 PMQ -->
    <line x1="396" y1="210" x2="552.7" y2="172.9" stroke="#dc2626" stroke-width="2"/>
    <line x1="396" y1="210" x2="371.3" y2="105.5" stroke="#16a34a" stroke-width="2"/>
    <line x1="552.7" y1="172.9" x2="338" y2="93.2" stroke="#9333ea" stroke-width="2"/>
    <!-- ∠MOP 直角记号 -->
    <polyline points="407.7,207.2 404.9,195.5 393.2,198.3" fill="none" stroke="#16a34a" stroke-width="1.5"/>
    <circle cx="371.3" cy="105.5" r="3.4" fill="#16a34a"/>
    <circle cx="552.7" cy="172.9" r="3.4" fill="#dc2626"/>
    <g font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">
      <text x="383" y="224">O</text><text x="524" y="226">A</text><text x="532" y="121">B</text><text x="401" y="119">C</text>
      <text x="462" y="116" fill="#0369a1">D</text><text x="532" y="164" fill="#0369a1">E</text>
      <text x="556" y="169" fill="#dc2626">P</text><text x="366" y="96" fill="#15803d">M</text><text x="331" y="88" fill="#7e22ce">Q</text>
    </g>
  `);

  // Q23(2)② 官方答案“一线三垂直”辅助线图（MG⊥x轴, PH⊥x轴, △OMG∽△POH）
  I["math-zk26-q23-ans"] = wrap(420, 235, `
    <rect width="420" height="235" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- O(152,186), 1u=26px => M(-1.123,4.749)=(122.8,62.5), P(7.123,1.685)=(337.2,142.2), G(122.8,186), H(337.2,186) -->
    <polygon points="152,186 122.8,186 122.8,62.5" fill="#dcfce7" fill-opacity="0.7"/>
    <polygon points="152,186 337.2,186 337.2,142.2" fill="#fee2e2" fill-opacity="0.65"/>
    <line x1="36" y1="186" x2="394" y2="186" stroke="#334155" stroke-width="1.8"/>
    <line x1="152" y1="208" x2="152" y2="28" stroke="#334155" stroke-width="1.8"/>
    <line x1="88" y1="39" x2="358" y2="219" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="152" y1="186" x2="337.2" y2="142.2" stroke="#dc2626" stroke-width="2.2"/>
    <line x1="152" y1="186" x2="122.8" y2="62.5" stroke="#16a34a" stroke-width="2.2"/>
    <line x1="337.2" y1="142.2" x2="104" y2="55.5" stroke="#9333ea" stroke-width="1.8"/>
    <!-- 辅助垂线 MG, PH -->
    <line x1="122.8" y1="62.5" x2="122.8" y2="186" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="5 3"/>
    <line x1="337.2" y1="142.2" x2="337.2" y2="186" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>
    <polyline points="122.8,176 132.8,176 132.8,186" fill="none" stroke="#16a34a" stroke-width="1.5"/>
    <polyline points="327.2,186 327.2,176 337.2,176" fill="none" stroke="#dc2626" stroke-width="1.5"/>
    <polyline points="164,183 161,171 149,174" fill="none" stroke="#1e293b" stroke-width="1.5"/>
    <g font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">
      <text x="155" y="203" fill="#1e293b">O</text><text x="116" y="203" fill="#15803d">G</text>
      <text x="333" y="203" fill="#dc2626">H</text><text x="112" y="55" fill="#15803d">M</text>
      <text x="342" y="140" fill="#dc2626">P</text><text x="303" y="203" fill="#475569">A</text>
    </g>
    <text x="210" y="224" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#1e3a8a">一线三垂直：△OMG ∽ △POH（相似比 OM/OP = 2/3）</text>
  `);

  // Q24 主图 (宽幅双联): 抛物线 y=-x²+2x+3 与平行四边形 AEGF + 备用图
  I["math-zk26-q24"] = wrap(620, 275, `
    <rect width="620" height="275" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 左面板：第 24 题图 (O=(104,132), 1u=22px => A(-1,0)=(82,132), B(3,0)=(170,132), C(0,3)=(104,66), 顶点(1,4)=(126,44)
         取 E(1.8, 3.36)=(143.6, 58.1), F(4,-5)=(192,242), G = E+F-A = (6.8, -1.64)=(253.6, 168.1), D=(1.15,1.85)=(129.3,91.3) ) -->
    <rect x="12" y="12" width="356" height="250" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="190" y="30" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#0f172a">第 24 题图</text>
    <!-- 坐标轴 -->
    <line x1="28" y1="132" x2="346" y2="132" stroke="#334155" stroke-width="1.6"/>
    <polygon points="352,132 343,128 343,136" fill="#334155"/>
    <text x="344" y="148" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">x</text>
    <line x1="104" y1="254" x2="104" y2="34" stroke="#334155" stroke-width="1.6"/>
    <polygon points="104,28 100,36 108,36" fill="#334155"/>
    <text x="89" y="39" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">y</text>
    <!-- 精确抛物线 y=-x²+2x+3 (x=-1.6..4.15) -->
    <path d="M 68.8,192.7 Q 82,132 104,66 Q 126,22 148,66 Q 170,132 192,242" fill="none" stroke="#0284c7" stroke-width="2.4"/>
    <!-- 平行四边形 AEGF -->
    <polygon points="82,132 143.6,58.1 253.6,168.1 192,242" fill="#fef3c7" fill-opacity="0.52" stroke="#d97706" stroke-width="2" stroke-linejoin="round"/>
    <!-- 线段 BC -->
    <line x1="104" y1="66" x2="170" y2="132" stroke="#16a34a" stroke-width="2"/>
    <g font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">
      <text x="90" y="147">O</text><text x="66" y="130">A</text><text x="172" y="126">B</text><text x="88" y="69">C</text>
      <text x="134" y="96" fill="#15803d">D</text><text x="148" y="54" fill="#b45309">E</text>
      <text x="176" y="246" fill="#b45309">F</text><text x="259" y="172" fill="#b45309">G</text>
    </g>
    <circle cx="82" cy="132" r="3" fill="#1e293b"/><circle cx="170" cy="132" r="3" fill="#1e293b"/>
    <circle cx="104" cy="66" r="3" fill="#1e293b"/><circle cx="143.6" cy="58.1" r="3.2" fill="#d97706"/>
    <circle cx="192" cy="242" r="3.2" fill="#d97706"/><circle cx="253.6" cy="168.1" r="3.2" fill="#d97706"/>

    <!-- 右面板：备用图 -->
    <rect x="382" y="12" width="226" height="250" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="495" y="30" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#475569">第 24 题 备用图</text>
    <line x1="398" y1="142" x2="590" y2="142" stroke="#334155" stroke-width="1.6"/>
    <polygon points="595,142 587,138 587,146" fill="#334155"/>
    <text x="586" y="158" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">x</text>
    <line x1="482" y1="246" x2="482" y2="48" stroke="#334155" stroke-width="1.6"/>
    <polygon points="482,42 478,50 486,50" fill="#334155"/>
    <text x="468" y="54" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">y</text>
    <text x="468" y="157" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">O</text>
  `);

  // Q24 官方答案双联辅助线图（图1：铅垂高 EH 算面积最大值；图2：双定角圆 ⊙O₁, ⊙O₂ 定 b 范围）
  I["math-zk26-q24-ans"] = wrap(620, 265, `
    <rect width="620" height="265" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 答案图 1：铅垂高 EH -->
    <rect x="12" y="12" width="288" height="240" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="156" y="30" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">答案图 1：AF∥BC 与铅垂高 EH</text>
    <line x1="26" y1="130" x2="284" y2="130" stroke="#334155" stroke-width="1.5"/>
    <line x1="88" y1="244" x2="88" y2="38" stroke="#334155" stroke-width="1.5"/>
    <!-- O(88,130), 1u=20px => A(68,130), B(148,130), C(88,70), E(1.5,3.75)=(118,55), F(4,-5)=(168,230), H(1.5,-2.5)=(118,180) -->
    <path d="M 56,185 Q 68,130 88,70 Q 108,30 128,70 Q 148,130 168,230" fill="none" stroke="#0284c7" stroke-width="2"/>
    <polygon points="68,130 118,55 168,230" fill="#fef3c7" fill-opacity="0.55" stroke="#d97706" stroke-width="1.8"/>
    <line x1="88" y1="70" x2="148" y2="130" stroke="#16a34a" stroke-width="2"/>
    <line x1="148" y1="130" x2="168" y2="230" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
    <!-- 铅垂高 EH -->
    <line x1="118" y1="55" x2="118" y2="180" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>
    <circle cx="118" cy="180" r="3.4" fill="#dc2626"/>
    <g font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">
      <text x="54" y="128" fill="#1e293b">A</text><text x="150" y="125" fill="#1e293b">B</text><text x="74" y="72" fill="#1e293b">C</text>
      <text x="122" y="53" fill="#dc2626">E</text><text x="122" y="185" fill="#dc2626">H</text><text x="172" y="232" fill="#b45309">F</text>
    </g>
    <text x="156" y="246" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#b91c1c">m = 3/2 时，S(AEGF)_max = 125/4</text>

    <!-- 答案图 2：定弦定角双圆 ⊙O₁, ⊙O₂ -->
    <rect x="312" y="12" width="296" height="240" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="460" y="30" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">答案图 2：∠APO=45° 定弦定角双圆</text>
    <!-- O(476,142), 1u=56px => A(-1,0)=(420,142), M(0,1)=(476,86), N(0,-1)=(476,198)
         O₁(-0.5,0.5)=(448,114), O₂(-0.5,-0.5)=(448,170), R=√2/2*56=39.6 -->
    <line x1="330" y1="142" x2="590" y2="142" stroke="#334155" stroke-width="1.5"/>
    <line x1="476" y1="238" x2="476" y2="42" stroke="#334155" stroke-width="1.5"/>
    <circle cx="448" cy="114" r="39.6" fill="#bae6fd" fill-opacity="0.32" stroke="#0284c7" stroke-width="2"/>
    <circle cx="448" cy="170" r="39.6" fill="#fed7aa" fill-opacity="0.28" stroke="#ea580c" stroke-width="2"/>
    <!-- 临界直线 y=-x+1 (过 M(476,86) 和 (532,142)) 与 y=-x-1 (过 A(420,142) 和 N(476,198)) -->
    <line x1="422" y1="32" x2="572" y2="182" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>
    <line x1="384" y1="106" x2="512" y2="234" stroke="#16a34a" stroke-width="2" stroke-dasharray="5 3"/>
    <!-- 有效区间示意直线 y=-x+0.4 -->
    <line x1="406" y1="50" x2="554" y2="198" stroke="#7c3aed" stroke-width="2.2"/>
    <g font-family="Times New Roman, serif" font-size="12.5" font-style="italic" font-weight="700">
      <text x="480" y="156" fill="#1e293b">O</text><text x="404" y="156" fill="#1e293b">A</text>
      <text x="481" y="84" fill="#dc2626">M(0,1)</text><text x="481" y="204" fill="#15803d">N(0,-1)</text>
      <text x="438" y="112" fill="#0369a1">O₁</text><text x="438" y="176" fill="#c2410c">O₂</text>
    </g>
    <text x="460" y="246" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#6d28d9">-2 &lt; b &lt; -1 或 -1 &lt; b &lt; 0</text>
  `);

  // Q25 主图 (宽幅三联): 图1(正方形 k=1) | 图2(矩形 k>1) | 图3(k=4/3 旋转压轴)
  I["math-zk26-q25"] = wrap(640, 235, `
    <rect width="640" height="235" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 图 1：正方形 (k=1) A(34,44), B(34,174), C(164,174), D(164,44), O(99,109), M(34,76), N(132,174) -->
    <rect x="10" y="10" width="186" height="214" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="103" y="28" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f172a">图 1 (k = 1)</text>
    <rect x="34" y="46" width="130" height="130" fill="#eff6ff" fill-opacity="0.5" stroke="#1e293b" stroke-width="2"/>
    <line x1="34" y1="46" x2="164" y2="176" stroke="#64748b" stroke-width="1.6"/>
    <polygon points="99,111 34,78 132,176" fill="#fef3c7" fill-opacity="0.6" stroke="#0284c7" stroke-width="2"/>
    <polyline points="90,106.5 94.5,115.5 103.5,111" fill="none" stroke="#dc2626" stroke-width="1.5"/>
    <g font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">
      <text x="20" y="49">A</text><text x="20" y="182">B</text><text x="168" y="182">C</text><text x="168" y="49">D</text>
      <text x="103" y="105">O</text><text x="19" y="83" fill="#0369a1">M</text><text x="128" y="193" fill="#0369a1">N</text>
    </g>

    <!-- 图 2：矩形 (k>1) A(228,60), B(228,176), C(394,176), D(394,60), O(311,118), M(228,84), N(334.7,176) -->
    <rect x="206" y="10" width="206" height="214" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="309" y="28" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f172a">图 2 (k &gt; 1)</text>
    <rect x="228" y="60" width="166" height="116" fill="#eff6ff" fill-opacity="0.5" stroke="#1e293b" stroke-width="2"/>
    <line x1="228" y1="60" x2="394" y2="176" stroke="#64748b" stroke-width="1.6"/>
    <polygon points="311,118 228,84 334.7,176" fill="#fef3c7" fill-opacity="0.6" stroke="#0284c7" stroke-width="2"/>
    <polyline points="301.8,114.2 305.6,123.4 314.8,119.6" fill="none" stroke="#dc2626" stroke-width="1.5"/>
    <g font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">
      <text x="214" y="63">A</text><text x="214" y="182">B</text><text x="398" y="182">C</text><text x="398" y="63">D</text>
      <text x="315" y="113">O</text><text x="213" y="88" fill="#0369a1">M</text><text x="331" y="193" fill="#0369a1">N</text>
    </g>

    <!-- 图 3：压轴旋转图 (AB=6, BC=8, 1u=14px => A(444,104), B(444,188), C(556,188), D(556,104), O(500,146)
         AM=1 => M(444,118); BN=2.5 => N(479,188); H 在 OB 上 (BH=2): H=(444+1.6*14, 188-1.2*14)=(466.4, 171.2)
         E 在 AD 上 (x=2.2): E=(474.8, 104); EC 逆时针旋 90° => F = E + (6, 5.8)*14 (向上右): F=(558.8, 22.8) 缩进框内: 用 1u=11.5px!
         重新定标 1u=11.5px: A(446,118), B(446,187), C(538,187), D(538,118), O(492,152.5), M(446,129.5), N(474.8,187), H(464.4,173.2)
         E 在 AD 上 AE=3 => E(480.5,118), EC=(57.5,69) 逆时针90° => EF=(69,-57.5) => F(549.5, 60.5)! 完美落框！ -->
    <rect x="422" y="10" width="208" height="214" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="526" y="28" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0f172a">图 3 (k = 4/3, AB = 6)</text>
    <rect x="446" y="118" width="92" height="69" fill="#eff6ff" fill-opacity="0.5" stroke="#1e293b" stroke-width="1.8"/>
    <line x1="446" y1="118" x2="538" y2="187" stroke="#94a3b8" stroke-width="1.3"/>
    <line x1="492" y1="152.5" x2="446" y2="187" stroke="#64748b" stroke-width="1.5"/>
    <line x1="492" y1="152.5" x2="446" y2="129.5" stroke="#0284c7" stroke-width="1.8"/>
    <line x1="492" y1="152.5" x2="474.8" y2="187" stroke="#0284c7" stroke-width="1.8"/>
    <line x1="474.8" y1="187" x2="464.4" y2="173.2" stroke="#16a34a" stroke-width="1.8"/>
    <!-- EC 与旋转后的 EF, MF, DF -->
    <line x1="480.5" y1="118" x2="538" y2="187" stroke="#9333ea" stroke-width="1.8"/>
    <line x1="480.5" y1="118" x2="549.5" y2="60.5" stroke="#9333ea" stroke-width="2"/>
    <line x1="446" y1="129.5" x2="549.5" y2="60.5" stroke="#dc2626" stroke-width="2"/>
    <line x1="538" y1="118" x2="549.5" y2="60.5" stroke="#dc2626" stroke-width="2"/>
    <circle cx="549.5" cy="60.5" r="3.2" fill="#dc2626"/>
    <g font-family="Times New Roman, serif" font-size="12.5" font-style="italic" font-weight="700" fill="#1e293b">
      <text x="434" y="121">A</text><text x="434" y="192">B</text><text x="541" y="192">C</text><text x="541" y="123">D</text>
      <text x="496" y="152">O</text><text x="433" y="135" fill="#0369a1">M</text><text x="472" y="201" fill="#0369a1">N</text>
      <text x="454" y="172" fill="#15803d">H</text><text x="476" y="112" fill="#7e22ce">E</text><text x="554" y="61" fill="#dc2626">F</text>
    </g>
  `);

  // Q25(2) 官方答案双联辅助线图（图1：双垂线 OQ, OP 证相似；图2：倍长 NO 交 AD 于 N' 证勾股）
  I["math-zk26-q25-ans12"] = wrap(620, 220, `
    <rect width="620" height="220" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 答案图 1 -->
    <rect x="12" y="12" width="290" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="157" y="30" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">答案图 1：作 OQ⊥AB, OP⊥BC 证相似</text>
    <rect x="46" y="54" width="212" height="122" fill="#eff6ff" fill-opacity="0.45" stroke="#1e293b" stroke-width="2"/>
    <line x1="46" y1="54" x2="258" y2="176" stroke="#94a3b8" stroke-width="1.5"/>
    <!-- O(152,115), Q(46,115), P(152,176), M(46,78), N(173.3,176) -->
    <polygon points="152,115 46,115 46,78" fill="#fee2e2" fill-opacity="0.65"/>
    <polygon points="152,115 152,176 173.3,176" fill="#dcfce7" fill-opacity="0.75"/>
    <line x1="152" y1="115" x2="46" y2="115" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>
    <line x1="152" y1="115" x2="152" y2="176" stroke="#16a34a" stroke-width="2" stroke-dasharray="5 3"/>
    <line x1="152" y1="115" x2="46" y2="78" stroke="#0284c7" stroke-width="2"/>
    <line x1="152" y1="115" x2="173.3" y2="176" stroke="#0284c7" stroke-width="2"/>
    <line x1="46" y1="78" x2="173.3" y2="176" stroke="#1e293b" stroke-width="1.6"/>
    <g font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">
      <text x="33" y="56">A</text><text x="33" y="182">B</text><text x="262" y="182">C</text><text x="262" y="56">D</text>
      <text x="156" y="112">O</text><text x="31" y="82" fill="#0369a1">M</text><text x="171" y="192" fill="#0369a1">N</text>
      <text x="32" y="120" fill="#dc2626">Q</text><text x="148" y="192" fill="#15803d">P</text>
    </g>

    <!-- 答案图 2：延长 NO 交 AD 于 N', 连 MN' -->
    <rect x="316" y="12" width="292" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="462" y="30" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">答案图 2：倍长 NO 至 N'，中垂线转化勾股</text>
    <rect x="350" y="54" width="212" height="122" fill="#eff6ff" fill-opacity="0.45" stroke="#1e293b" stroke-width="2"/>
    <!-- O(456,115), M(350,78), N(477.3,176) => N'(434.7, 54) -->
    <polygon points="350,54 350,78 434.7,54" fill="#fef3c7" fill-opacity="0.8"/>
    <line x1="350" y1="54" x2="562" y2="176" stroke="#94a3b8" stroke-width="1.4"/>
    <line x1="477.3" y1="176" x2="434.7" y2="54" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>
    <line x1="350" y1="78" x2="434.7" y2="54" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="5 3"/>
    <line x1="456" y1="115" x2="350" y2="78" stroke="#0284c7" stroke-width="2"/>
    <line x1="350" y1="78" x2="477.3" y2="176" stroke="#1e293b" stroke-width="1.8"/>
    <g font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">
      <text x="337" y="56">A</text><text x="337" y="182">B</text><text x="566" y="182">C</text><text x="566" y="56">D</text>
      <text x="461" y="114">O</text><text x="335" y="82" fill="#0369a1">M</text><text x="475" y="192" fill="#0369a1">N</text>
      <text x="431" y="48" fill="#dc2626">N'</text>
    </g>
  `);

  // Q25(3) 终极压轴官方答案图（瓜豆轨迹 F₀F₁ + 将军饮马对称点 D' + Rt△MGD' 算 7√5）
  I["math-zk26-q25-ans3"] = wrap(520, 265, `
    <rect width="520" height="265" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 数学精确坐标系 (A为(0,0), x向右, y向下): 1u=18px, A=(60,128)
         A(0,0)=(60,128), B(0,6)=(60,236), C(8,6)=(204,236), D(8,0)=(204,128), O(4,3)=(132,182)
         M(0,1)=(60,146), N(2.5,6)=(105,236), P(4,6)=(132,236), Q(0,3)=(60,182)
         E 在 AD 上: 当 E=D(8,0), F₀=(14,0)=(312,128); 当 E=A(0,0), F₁=(6,-8)? (EC=(8,6) 逆时针90°即向上向右向量 (6,-8) => F₁=(6,-8)=(168,-16) 截于 y=26!)
         点 D(8,0) 关于直线 F₀F₁ (斜率 1, 过 (14,0), 即 x+y=14 in screen? Wait: (14,0) 到 (6,-8) 方向 (-8,-8), 45° 向上左!)
         对称点 D'=(14,-6) => screen (312, 20)!
         过 M(0,1) 作 MG ⊥ D'F₀ (竖直线 x=14): 垂足 G=(14,1)=(312,146)!
         检核 Rt△MGD': MG = 14 (252px), D'G = 7 (126px), MD' = 7√5! 100% 精确！ -->
    <!-- Rt△MGD' 浅紫高亮 -->
    <polygon points="60,146 312,146 312,20" fill="#f3e8ff" fill-opacity="0.55"/>
    <!-- 矩形 ABCD -->
    <rect x="60" y="128" width="144" height="108" fill="#eff6ff" fill-opacity="0.55" stroke="#1e293b" stroke-width="2"/>
    <!-- 辅助垂线 OP, OQ, OB, NH -->
    <line x1="132" y1="182" x2="132" y2="236" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="3 3"/>
    <line x1="132" y1="182" x2="60" y2="182" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="3 3"/>
    <line x1="132" y1="182" x2="60" y2="146" stroke="#0284c7" stroke-width="1.6"/>
    <line x1="132" y1="182" x2="105" y2="236" stroke="#0284c7" stroke-width="1.6"/>
    <!-- AD 向右延伸至 F₀(312,128) 及 F₀D' 竖直线至 D'(312,20) 和 G(312,146) -->
    <line x1="204" y1="128" x2="312" y2="128" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3"/>
    <line x1="312" y1="20" x2="312" y2="146" stroke="#16a34a" stroke-width="2" stroke-dasharray="5 3"/>
    <!-- 瓜豆轨迹线段 F₀F₁（45°斜线） -->
    <line x1="312" y1="128" x2="210" y2="26" stroke="#ea580c" stroke-width="2.6"/>
    <!-- 构造 Rt△MGD': MG(水平=14), MD'(红实线=7√5) -->
    <line x1="60" y1="146" x2="312" y2="146" stroke="#16a34a" stroke-width="2" stroke-dasharray="5 3"/>
    <line x1="60" y1="146" x2="312" y2="20" stroke="#dc2626" stroke-width="2.6"/>
    <!-- 最优 F 点（MD' 与 F₀F₁ 交点：在 x+y=14 与 (x,y)=(0,1)+t(14,-7) 上 => 7t+1=14 => t=13/7? Wait: screen F=(264,44)!） -->
    <!-- 精确交点：F₀F₁ 满足 x_u - y_u = 14 (y_u向上负: (14,0)到(6,-8)是 x_u - y_u = 14); MD': y_u = 1 - 0.5 x_u => 1.5 x_u = 15 => x_u=10, y_u=-4 => screen=(240, 56)! -->
    <line x1="204" y1="128" x2="240" y2="56" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="4 3"/>
    <polyline points="302,146 302,136 312,136" fill="none" stroke="#16a34a" stroke-width="1.5"/>
    <circle cx="60" cy="146" r="3.5" fill="#dc2626"/>
    <circle cx="240" cy="56" r="3.8" fill="#ea580c"/>
    <circle cx="312" cy="128" r="3.5" fill="#ea580c"/>
    <circle cx="312" cy="20" r="3.8" fill="#dc2626"/>
    <circle cx="312" cy="146" r="3.4" fill="#16a34a"/>
    <g font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700" fill="#1e293b">
      <text x="46" y="128">A</text><text x="46" y="242">B</text><text x="208" y="242">C</text><text x="197" y="122">D</text>
      <text x="136" y="182">O</text><text x="44" y="152" fill="#dc2626">M</text><text x="102" y="251" fill="#0369a1">N</text>
      <text x="234" y="47" fill="#ea580c">F</text><text x="318" y="131" fill="#ea580c">F₀</text>
      <text x="319" y="26" fill="#dc2626">D'</text><text x="318" y="153" fill="#15803d">G</text>
      <text x="195" y="28" fill="#ea580c">F₁方向</text>
    </g>
    <!-- 边长提示框 -->
    <rect x="348" y="54" width="158" height="114" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.4"/>
    <g font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#78350f">
      <text x="358" y="76" font-weight="800" fill="#b45309">核心压轴两步法：</text>
      <text x="358" y="98">① 瓜豆原理定轨：F 在</text>
      <text x="366" y="114">过 F₀ 的 45° 线段 F₀F₁</text>
      <text x="358" y="134">② 将军饮马对称 D→D'</text>
      <text x="366" y="152" font-weight="800" fill="#dc2626">MD' = √(14²+7²) = 7√5</text>
    </g>
    <text x="260" y="256" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#64748b">第 25 题 (3) 官方终极压轴辅助线与定量计算图</text>
  `);
})();