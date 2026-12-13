/**
 * 泉城学库 PRO · 2026.11济南市历城区九年级上学期期中物理 1:1 全彩护眼矢量图示库（严格原卷零泄题版）
 * 所有题干图严格 1:1 忠实还原原卷接线、刻度、表盘指针与符号（绝不添加任何原卷以外的提示/泄题文字）；
 * 标准作图与规范连线答案严格置于 -ans 图示中，仅在展开答案解析后展示。
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function wrap(w, h, inner) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="2026.11历城九上期中物理1:1矢量图示">${inner}</svg>`;
  }

  // Q4: 注射器压缩空气+温度传感器（图甲）与 温度-时间曲线（图乙）
  I["phy9-lc-q4"] = wrap(560, 210, `
    <rect width="560" height="210" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="14" y="14" width="246" height="182" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <ellipse cx="96" cy="146" rx="44" ry="11" fill="#94a3b8" stroke="#334155" stroke-width="1.8"/>
    <rect x="78" y="68" width="36" height="78" rx="4" fill="#e0f2fe" fill-opacity="0.7" stroke="#0284c7" stroke-width="2"/>
    <rect x="81" y="96" width="30" height="10" fill="#334155"/>
    <rect x="92" y="42" width="8" height="54" fill="#64748b"/>
    <rect x="78" y="34" width="36" height="10" rx="3" fill="#475569"/>
    <path d="M 78,128 C 44,128 46,168 154,162" fill="none" stroke="#1e293b" stroke-width="2"/>
    <rect x="154" y="144" width="82" height="30" rx="5" fill="#1e293b" stroke="#0f172a" stroke-width="1.5"/>
    <text x="195" y="163" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#38bdf8">温度传感器</text>
    <text x="137" y="188" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#334155">甲</text>

    <rect x="274" y="14" width="272" height="182" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <line x1="322" y1="158" x2="528" y2="158" stroke="#334155" stroke-width="1.8"/>
    <polygon points="534,158 525,154 525,162" fill="#334155"/>
    <text x="504" y="176" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#1e293b">时间t/min</text>
    <line x1="322" y1="158" x2="322" y2="30" stroke="#334155" stroke-width="1.8"/>
    <polygon points="322,24 318,33 326,33" fill="#334155"/>
    <text x="329" y="34" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#1e293b">温度t/℃</text>
    <g font-family="Times New Roman, serif" font-size="11.5" fill="#334155" text-anchor="end">
      <text x="316" y="162">18</text><text x="316" y="136">20</text><text x="316" y="110">22</text>
      <text x="316" y="84">24</text><text x="316" y="58">26</text>
    </g>
    <path d="M 322,106 L 396,106 Q 412,102 434,74 Q 470,82 518,90" fill="none" stroke="#dc2626" stroke-width="2.6"/>
    <line x1="396" y1="106" x2="396" y2="158" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
    <line x1="434" y1="74" x2="434" y2="158" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
    <text x="396" y="173" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-style="italic" font-weight="700" fill="#1e293b">t₁</text>
    <text x="434" y="173" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-style="italic" font-weight="700" fill="#1e293b">t₂</text>
    <text x="410" y="188" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#334155">乙</text>
  `);

  // Q5: 卫生间嵌入式风暖浴霸（纯图示，无功率泄题）
  I["phy9-lc-q5"] = wrap(300, 175, `
    <rect width="300" height="175" rx="14" fill="#f1f5f9" stroke="#e2e8f0" stroke-width="1.4"/>
    <polygon points="34,54 212,26 268,94 86,136" fill="#ffffff" stroke="#475569" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="48,58 148,42 184,96 84,120" fill="#fef9c3" stroke="#eab308" stroke-width="1.6"/>
    <polygon points="156,40 206,32 252,88 192,102" fill="#334155" stroke="#0f172a" stroke-width="1.6"/>
    <g stroke="#94a3b8" stroke-width="2" stroke-linecap="round">
      <line x1="176" y1="54" x2="210" y2="48"/><line x1="186" y1="68" x2="222" y2="61"/><line x1="196" y1="82" x2="234" y2="74"/>
    </g>
    <text x="150" y="160" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#334155">5 题图</text>
  `);

  // Q6: 电路图（严格 1:1 还原原卷 6 题图，无串并联提示文字）
  I["phy9-lc-q6"] = wrap(360, 215, `
    <rect width="360" height="215" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <polyline points="56,120 56,174 306,174 306,46 56,46 56,82" fill="none" stroke="#1e293b" stroke-width="2.2"/>
    <circle cx="56" cy="82" r="2.8" fill="#1e293b"/><circle cx="56" cy="108" r="2.8" fill="#1e293b"/>
    <line x1="56" y1="108" x2="40" y2="85" stroke="#1e293b" stroke-width="2.2"/>
    <text x="66" y="100" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#1e293b">S</text>
    <line x1="56" y1="108" x2="56" y2="128" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="42" y1="128" x2="70" y2="128" stroke="#1e293b" stroke-width="2"/>
    <line x1="48" y1="138" x2="64" y2="138" stroke="#1e293b" stroke-width="3.6"/>
    <line x1="56" y1="138" x2="56" y2="174" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="120" y1="46" x2="120" y2="174" stroke="#1e293b" stroke-width="2"/>
    <circle cx="120" cy="46" r="3.4" fill="#1e293b"/><circle cx="120" cy="174" r="3.4" fill="#1e293b"/>
    <circle cx="120" cy="110" r="18" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
    <text x="120" y="115" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#0369a1">V₁</text>
    <circle cx="182" cy="46" r="16" fill="#fef9c3" stroke="#1e293b" stroke-width="2"/>
    <line x1="171" y1="35" x2="193" y2="57" stroke="#1e293b" stroke-width="1.8"/>
    <line x1="193" y1="35" x2="171" y2="57" stroke="#1e293b" stroke-width="1.8"/>
    <text x="182" y="79" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#1e293b">L₁</text>
    <line x1="242" y1="46" x2="242" y2="174" stroke="#1e293b" stroke-width="2.2"/>
    <circle cx="242" cy="46" r="3.4" fill="#1e293b"/><circle cx="242" cy="174" r="3.4" fill="#1e293b"/>
    <circle cx="242" cy="110" r="16" fill="#fef9c3" stroke="#1e293b" stroke-width="2"/>
    <line x1="231" y1="99" x2="253" y2="121" stroke="#1e293b" stroke-width="1.8"/>
    <line x1="253" y1="99" x2="231" y2="121" stroke="#1e293b" stroke-width="1.8"/>
    <text x="215" y="115" text-anchor="end" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#1e293b">L₂</text>
    <circle cx="306" cy="110" r="18" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
    <text x="306" y="115" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#0369a1">V₂</text>
    <text x="180" y="202" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#64748b">6 题图</text>
  `);

  // Q7: 手握金属螺纹 + 食指触底点亮可充电应急灯
  I["phy9-lc-q7"] = wrap(280, 190, `
    <rect width="280" height="190" rx="14" fill="#0f172a"/>
    <radialGradient id="plcGlow7" cx="50%" cy="62%" r="45%">
      <stop offset="0%" stop-color="#fef08a"/><stop offset="65%" stop-color="#fde047" stop-opacity="0.35"/><stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>
    </radialGradient>
    <circle cx="146" cy="120" r="68" fill="url(#plcGlow7)"/>
    <rect x="128" y="34" width="36" height="28" rx="3" fill="#cbd5e1" stroke="#64748b" stroke-width="1.6"/>
    <line x1="128" y1="42" x2="164" y2="42" stroke="#475569" stroke-width="1.4"/>
    <line x1="128" y1="50" x2="164" y2="50" stroke="#475569" stroke-width="1.4"/>
    <ellipse cx="146" cy="30" rx="10" ry="4" fill="#fbbf24" stroke="#b45309" stroke-width="1.4"/>
    <path d="M 122,62 L 170,62 L 184,104 A 38,38 0 1 1 108,104 Z" fill="#fef9c3" stroke="#facc15" stroke-width="2"/>
    <path d="M 56,56 Q 94,48 128,46" fill="none" stroke="#fdba74" stroke-width="10" stroke-linecap="round"/>
    <path d="M 88,30 Q 118,24 140,29" fill="none" stroke="#fed7aa" stroke-width="7" stroke-linecap="round"/>
    <text x="140" y="176" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#cbd5e1">7 题图</text>
  `);

  // Q8: 四根铅笔芯（1:1 严格还原原卷横向四条排布，无排序剧透！）
  I["phy9-lc-q8"] = wrap(560, 115, `
    <rect width="560" height="115" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <g font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#1e293b">
      <text x="20" y="72">①</text>
      <text x="72" y="42" text-anchor="middle">0.6mm　2B</text>
      <rect x="38" y="54" width="68" height="22" rx="2" fill="#1e293b"/>

      <text x="128" y="72">②</text>
      <text x="180" y="42" text-anchor="middle">0.6mm　4B</text>
      <rect x="146" y="54" width="68" height="22" rx="2" fill="#1e293b"/>

      <text x="236" y="72">③</text>
      <text x="282" y="46" text-anchor="middle">0.3mm　2B</text>
      <rect x="254" y="61" width="58" height="11" rx="2" fill="#1e293b"/>

      <text x="332" y="72">④</text>
      <text x="372" y="46">0.3mm</text><text x="514" y="46">2B</text>
      <rect x="350" y="61" width="186" height="11" rx="2" fill="#1e293b"/>
    </g>
    <text x="280" y="102" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#64748b">8 题图</text>
  `);

  // Q9: 1:1 逐线核对 step_10_shot_1.png 原卷实物图（精确接线：G-C, H-E, F-D！完美匹配答案 9.A: A接C, B接F！）
  I["phy9-lc-q9"] = wrap(420, 235, `
    <rect width="420" height="235" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 顶部两节干电池 G(左), H(右) -->
    <rect x="116" y="22" width="136" height="32" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <text x="184" y="42" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#92400e">电池组</text>
    <circle cx="116" cy="38" r="4.2" fill="#1e293b"/><text x="100" y="43" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#1e293b">G</text>
    <circle cx="252" cy="38" r="4.2" fill="#1e293b"/><text x="260" y="43" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#1e293b">H</text>

    <!-- 中右开关 S: 左接线柱 E, 右接线柱 F -->
    <rect x="274" y="88" width="84" height="32" rx="6" fill="#f1f5f9" stroke="#475569" stroke-width="1.8"/>
    <text x="316" y="108" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#334155">S</text>
    <circle cx="274" cy="104" r="4" fill="#1e293b"/><text x="260" y="114" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#1e293b">E</text>
    <circle cx="358" cy="104" r="4" fill="#1e293b"/><text x="366" y="102" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#1e293b">F</text>

    <!-- 中左灯泡 L₁: 左接线柱 C, 右接线柱 D -->
    <rect x="116" y="114" width="84" height="32" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
    <text x="158" y="135" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="800" fill="#0369a1">L₁</text>
    <circle cx="116" cy="130" r="4" fill="#1e293b"/><text x="102" y="135" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#1e293b">C</text>
    <circle cx="200" cy="130" r="4" fill="#1e293b"/><text x="206" y="124" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#1e293b">D</text>

    <!-- 严格 1:1 还原原卷三根既有导线：G→C, H→E, F→D -->
    <path d="M 116,38 C 72,44 74,124 116,130" fill="none" stroke="#1e293b" stroke-width="2.2"/>
    <path d="M 252,38 C 280,46 274,78 274,104" fill="none" stroke="#1e293b" stroke-width="2.2"/>
    <path d="M 358,104 C 378,136 286,156 200,130" fill="none" stroke="#1e293b" stroke-width="2.2"/>

    <!-- 底部待接入灯泡 L₂（左导线 A，右导线 B） -->
    <rect x="172" y="176" width="84" height="32" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
    <text x="214" y="197" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="800" fill="#15803d">L₂</text>
    <path d="M 172,192 Q 134,192 124,174" fill="none" stroke="#16a34a" stroke-width="2.2"/>
    <text x="114" y="174" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#15803d">A</text>
    <path d="M 256,192 Q 294,192 304,174" fill="none" stroke="#16a34a" stroke-width="2.2"/>
    <text x="308" y="174" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#15803d">B</text>
    <text x="210" y="226" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#64748b">9 题图</text>
  `);

  // Q10: 电学盲盒
  I["phy9-lc-q10"] = wrap(320, 175, `
    <rect width="320" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <polygon points="122,74 264,74 288,52 146,52" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
    <rect x="122" y="74" width="142" height="68" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
    <polygon points="264,74 288,52 288,120 264,142" fill="#64748b" stroke="#334155" stroke-width="2"/>
    <circle cx="174" cy="40" r="14" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
    <circle cx="234" cy="40" r="14" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
    <rect x="34" y="106" width="54" height="22" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
    <line x1="46" y1="106" x2="72" y2="88" stroke="#dc2626" stroke-width="2.6"/>
    <path d="M 88,112 Q 106,104 122,98" fill="none" stroke="#1e293b" stroke-width="2"/>
    <path d="M 88,122 Q 106,124 122,120" fill="none" stroke="#1e293b" stroke-width="2"/>
    <text x="160" y="164" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#64748b">10 题图</text>
  `);

  // Q11: 燃气灶油炸糖糕（无沸点剧透）
  I["phy9-lc-q11"] = wrap(280, 170, `
    <rect width="280" height="170" rx="14" fill="#fffbeb" stroke="#e2e8f0" stroke-width="1.4"/>
    <path d="M 94,132 Q 106,112 118,132 Q 134,108 148,132 Q 164,112 182,132" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>
    <path d="M 54,78 Q 54,126 140,126 Q 226,126 226,78 Z" fill="#334155" stroke="#0f172a" stroke-width="2"/>
    <ellipse cx="140" cy="78" rx="86" ry="22" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
    <ellipse cx="110" cy="76" rx="22" ry="12" fill="#fde68a" stroke="#d97706" stroke-width="1.8"/>
    <ellipse cx="164" cy="80" rx="24" ry="12" fill="#fcd34d" stroke="#d97706" stroke-width="1.8"/>
    <ellipse cx="138" cy="68" rx="18" ry="9" fill="#fef08a" stroke="#d97706" stroke-width="1.6"/>
    <text x="140" y="156" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#64748b">11 题图</text>
  `);

  // Q12: 雷电击中铁塔避雷针
  I["phy9-lc-q12"] = wrap(280, 180, `
    <rect width="280" height="180" rx="14" fill="#1e293b"/>
    <path d="M 38,44 Q 54,18 96,26 Q 136,12 178,28 Q 222,20 242,46 Q 224,62 180,58 Q 112,64 56,56 Z" fill="#475569"/>
    <polyline points="154,54 134,82 152,84 140,104" fill="none" stroke="#facc15" stroke-width="3.2" stroke-linejoin="round"/>
    <line x1="140" y1="98" x2="140" y2="114" stroke="#cbd5e1" stroke-width="2.4"/>
    <polygon points="140,114 114,162 166,162" fill="none" stroke="#94a3b8" stroke-width="2.2"/>
    <line x1="127" y1="138" x2="153" y2="138" stroke="#94a3b8" stroke-width="1.6"/>
    <text x="140" y="175" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#cbd5e1">12 题图</text>
  `);

  // Q13: 1:1 逐线核对 step_10_shot_2.png 原卷电子握力器原理图！
  // 关键修正：上端 L 连【滑片】，下端电源连【变阻器底端 b】！（下压手柄 A → 滑片下移靠近 b → 接入阻值变小！）
  I["phy9-lc-q13"] = wrap(420, 235, `
    <rect width="420" height="235" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 左侧力量计 + 顶部 L 接至右侧滑片 -->
    <polyline points="82,190 82,42 254,42 254,74 234,74" fill="none" stroke="#1e293b" stroke-width="2.2"/>
    <!-- 底部开关 S、电源连至变阻器下端 b -->
    <line x1="82" y1="190" x2="120" y2="190" stroke="#1e293b" stroke-width="2.2"/>
    <circle cx="120" cy="190" r="2.8" fill="#1e293b"/><circle cx="148" cy="190" r="2.8" fill="#1e293b"/>
    <line x1="148" y1="190" x2="124" y2="205" stroke="#1e293b" stroke-width="2.2"/>
    <text x="134" y="216" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">S</text>
    <line x1="148" y1="190" x2="180" y2="190" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="180" y1="181" x2="180" y2="199" stroke="#1e293b" stroke-width="3.6"/>
    <line x1="192" y1="174" x2="192" y2="206" stroke="#1e293b" stroke-width="2"/>
    <polyline points="192,190 222,190 222,154" fill="none" stroke="#1e293b" stroke-width="2.2"/>
    <!-- 力量计 -->
    <circle cx="82" cy="116" r="20" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>
    <line x1="74" y1="124" x2="90" y2="108" stroke="#dc2626" stroke-width="2.2"/>
    <polygon points="93,105 85,107 90,113" fill="#dc2626"/>
    <text x="56" y="121" text-anchor="end" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="700" fill="#1e293b">力量计</text>
    <!-- 指示灯 L -->
    <circle cx="152" cy="42" r="15" fill="#fef9c3" stroke="#1e293b" stroke-width="2"/>
    <line x1="142" y1="32" x2="162" y2="52" stroke="#1e293b" stroke-width="1.8"/>
    <line x1="162" y1="32" x2="142" y2="52" stroke="#1e293b" stroke-width="1.8"/>
    <text x="152" y="22" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#1e293b">L</text>
    <!-- 竖直变阻器 R (顶端 a, 底端 b，滑片位于顶端 a 附近) -->
    <rect x="210" y="64" width="24" height="90" fill="#f1f5f9" stroke="#1e293b" stroke-width="2"/>
    <polygon points="234,74 244,69 244,79" fill="#1e293b"/>
    <text x="200" y="72" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">a</text>
    <text x="200" y="114" text-anchor="end" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#1e293b">R</text>
    <text x="200" y="156" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">b</text>
    <!-- 绝缘底座与右侧弹簧手柄 A、B -->
    <rect x="204" y="164" width="160" height="12" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/>
    <text x="296" y="194" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#475569">绝缘底座</text>
    <line x1="254" y1="74" x2="310" y2="74" stroke="#475569" stroke-width="2"/>
    <rect x="304" y="66" width="60" height="14" rx="4" fill="#fed7aa" stroke="#c2410c" stroke-width="1.8"/>
    <text x="372" y="78" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">A</text>
    <path d="M 326,80 L 316,90 L 336,100 L 316,110 L 336,120 L 316,130 L 336,140 L 326,154" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <rect x="304" y="154" width="60" height="10" rx="3" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
    <text x="372" y="162" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">B</text>
    <text x="382" y="122" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#334155">手柄</text>
    <text x="210" y="226" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#64748b">13 题图</text>
  `);

  // Q14: 并联双灯实物图（纯元件与连线，无串并剧透文字）
  I["phy9-lc-q14"] = wrap(420, 230, `
    <rect width="420" height="230" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="148" y="16" width="124" height="28" rx="5" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
    <text x="210" y="34" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#92400e">电源</text>
    <rect x="34" y="64" width="68" height="28" rx="5" fill="#f1f5f9" stroke="#475569" stroke-width="1.6"/>
    <text x="68" y="82" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">S₁</text>
    <rect x="172" y="66" width="76" height="36" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <text x="210" y="89" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#0369a1">V</text>
    <rect x="34" y="146" width="76" height="36" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
    <text x="72" y="169" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#b91c1c">A</text>
    <circle cx="210" cy="176" r="18" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/>
    <text x="210" y="181" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="800" fill="#854d0e">L₁</text>
    <circle cx="348" cy="108" r="18" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/>
    <text x="348" y="113" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="800" fill="#854d0e">L₂</text>
    <rect x="312" y="162" width="68" height="28" rx="5" fill="#f1f5f9" stroke="#475569" stroke-width="1.6"/>
    <text x="346" y="180" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">S₂</text>
    <polyline points="148,30 68,30 68,64" fill="none" stroke="#1e293b" stroke-width="2"/>
    <polyline points="68,92 68,146" fill="none" stroke="#1e293b" stroke-width="2"/>
    <polyline points="110,164 192,176" fill="none" stroke="#1e293b" stroke-width="2"/>
    <polyline points="172,84 132,84 132,164 192,176" fill="none" stroke="#1e293b" stroke-width="1.8"/>
    <polyline points="228,176 280,176 280,84 248,84" fill="none" stroke="#1e293b" stroke-width="1.8"/>
    <polyline points="272,30 348,30 348,90" fill="none" stroke="#1e293b" stroke-width="2"/>
    <polyline points="348,126 348,162" fill="none" stroke="#1e293b" stroke-width="2"/>
    <polyline points="312,176 228,176" fill="none" stroke="#1e293b" stroke-width="2"/>
    <polyline points="272,30 280,30 280,84" fill="none" stroke="#1e293b" stroke-width="1.8"/>
    <text x="210" y="218" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#64748b">14 题图</text>
  `);

  // Q15: 四幅实验数据图像（严格按原卷标图甲/图乙/图丙/图丁，图乙按真实网格线绘制无“98℃”字样剧透）
  I["phy9-lc-q15"] = wrap(620, 320, `
    <rect width="620" height="320" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 图甲 -->
    <rect x="12" y="12" width="290" height="142" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.1"/>
    <line x1="56" y1="120" x2="274" y2="120" stroke="#334155" stroke-width="1.6"/>
    <line x1="56" y1="120" x2="56" y2="26" stroke="#334155" stroke-width="1.6"/>
    <polyline points="56,120 128,70 200,70 252,38" fill="none" stroke="#dc2626" stroke-width="2.4"/>
    <line x1="128" y1="70" x2="128" y2="120" stroke="#94a3b8" stroke-dasharray="3 3"/>
    <line x1="200" y1="70" x2="200" y2="120" stroke="#94a3b8" stroke-dasharray="3 3"/>
    <g font-family="Times New Roman, serif" font-size="10.5" fill="#334155" text-anchor="end">
      <text x="51" y="123">60</text><text x="51" y="98">70</text><text x="51" y="73">80</text><text x="51" y="48">90</text>
    </g>
    <g font-family="Times New Roman, serif" font-size="10.5" fill="#334155" text-anchor="middle">
      <text x="56" y="133">0</text><text x="92" y="133">2</text><text x="128" y="133">4</text>
      <text x="164" y="133">6</text><text x="200" y="133">8</text><text x="236" y="133">10</text>
    </g>
    <text x="165" y="148" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#1e293b">图甲</text>

    <!-- 图乙（原卷 5 格=10℃，水平平段位于 100 下方 1 格处） -->
    <rect x="318" y="12" width="290" height="142" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.1"/>
    <g stroke="#e2e8f0" stroke-width="1">
      <line x1="362" y1="32" x2="560" y2="32"/><line x1="362" y1="47" x2="560" y2="47"/><line x1="362" y1="62" x2="560" y2="62"/>
      <line x1="362" y1="77" x2="560" y2="77"/><line x1="362" y1="92" x2="560" y2="92"/><line x1="362" y1="107" x2="560" y2="107"/>
      <line x1="395" y1="32" x2="395" y2="122"/><line x1="428" y1="32" x2="428" y2="122"/><line x1="461" y1="32" x2="461" y2="122"/>
      <line x1="494" y1="32" x2="494" y2="122"/><line x1="527" y1="32" x2="527" y2="122"/><line x1="560" y1="32" x2="560" y2="122"/>
    </g>
    <line x1="362" y1="122" x2="584" y2="122" stroke="#334155" stroke-width="1.6"/>
    <line x1="362" y1="122" x2="362" y2="24" stroke="#334155" stroke-width="1.6"/>
    <path d="M 362,122 Q 392,70 418,62 L 548,62" fill="none" stroke="#0284c7" stroke-width="2.4"/>
    <g font-family="Times New Roman, serif" font-size="10.5" fill="#334155" text-anchor="end">
      <text x="357" y="125">90</text><text x="357" y="51">100</text>
    </g>
    <g font-family="Times New Roman, serif" font-size="10.5" fill="#334155" text-anchor="middle">
      <text x="362" y="135">0</text><text x="428" y="135">1</text><text x="494" y="135">2</text><text x="560" y="135">3 min</text>
    </g>
    <text x="470" y="148" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#1e293b">图乙</text>

    <!-- 图丙 -->
    <rect x="12" y="166" width="290" height="142" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.1"/>
    <line x1="56" y1="280" x2="274" y2="280" stroke="#334155" stroke-width="1.6"/>
    <line x1="56" y1="280" x2="56" y2="180" stroke="#334155" stroke-width="1.6"/>
    <line x1="56" y1="250" x2="216" y2="190" stroke="#ea580c" stroke-width="2.2"/>
    <line x1="56" y1="265" x2="256" y2="209" stroke="#0284c7" stroke-width="2.2"/>
    <text x="172" y="196" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#c2410c">另一种液体</text>
    <text x="234" y="232" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#0369a1">水</text>
    <g font-family="Times New Roman, serif" font-size="10.5" fill="#334155" text-anchor="end">
      <text x="51" y="283">0</text><text x="51" y="253">20</text><text x="51" y="223">40</text><text x="51" y="193">60</text>
    </g>
    <g font-family="Times New Roman, serif" font-size="10.5" fill="#334155" text-anchor="middle">
      <text x="56" y="293">0</text><text x="136" y="293">8</text><text x="216" y="293">16</text><text x="256" y="293">20 min</text>
    </g>
    <text x="165" y="305" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#1e293b">图丙</text>

    <!-- 图丁 -->
    <rect x="318" y="166" width="290" height="142" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.1"/>
    <line x1="362" y1="280" x2="584" y2="280" stroke="#334155" stroke-width="1.6"/>
    <line x1="362" y1="280" x2="362" y2="180" stroke="#334155" stroke-width="1.6"/>
    <line x1="362" y1="280" x2="462" y2="190" stroke="#16a34a" stroke-width="2.4"/>
    <line x1="362" y1="280" x2="562" y2="232" stroke="#7c3aed" stroke-width="2.4"/>
    <text x="466" y="196" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="800" fill="#15803d">B</text>
    <text x="564" y="230" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="800" fill="#6d28d9">A</text>
    <g font-family="Times New Roman, serif" font-size="10" fill="#334155" text-anchor="end">
      <text x="357" y="283">0</text><text x="357" y="244">0.10</text><text x="357" y="193">0.25 A</text>
    </g>
    <g font-family="Times New Roman, serif" font-size="10.5" fill="#334155" text-anchor="middle">
      <text x="362" y="293">0</text><text x="412" y="293">5</text><text x="462" y="293">10</text><text x="512" y="293">15</text><text x="562" y="293">20 V</text>
    </g>
    <text x="470" y="305" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#1e293b">图丁</text>
  `);

  // Q18 & Q19
  I["phy9-lc-q18"] = wrap(320, 175, `
    <rect width="320" height="175" rx="14" fill="#e0f2fe"/>
    <ellipse cx="160" cy="136" rx="136" ry="32" fill="#fed7aa" stroke="#d97706" stroke-width="1.4"/>
    <ellipse cx="160" cy="136" rx="96" ry="20" fill="none" stroke="#0284c7" stroke-width="3" stroke-dasharray="10 6"/>
    <ellipse cx="160" cy="136" rx="58" ry="12" fill="none" stroke="#0369a1" stroke-width="2.5" stroke-dasharray="8 5"/>
    <line x1="80" y1="132" x2="160" y2="52" stroke="#facc15" stroke-width="1.8" opacity="0.8"/>
    <line x1="240" y1="132" x2="160" y2="52" stroke="#facc15" stroke-width="1.8" opacity="0.8"/>
    <rect x="153" y="54" width="14" height="82" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/>
    <circle cx="160" cy="48" r="14" fill="#fef08a" stroke="#f97316" stroke-width="2"/>
    <text x="160" y="166" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#334155">18 题图</text>
  `);

  I["phy9-lc-q19"] = wrap(340, 145, `
    <rect width="340" height="145" rx="14" fill="#0f172a" stroke="#334155" stroke-width="3"/>
    <rect x="14" y="14" width="312" height="117" rx="8" fill="#1e293b" stroke="#475569" stroke-width="1.6"/>
    <text x="170" y="62" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="26" font-weight="900" fill="#ef4444" letter-spacing="10">运动强体魄</text>
    <text x="68" y="110" font-family="Microsoft YaHei, sans-serif" font-size="26" font-weight="900" fill="#ef4444">扌</text>
    <rect x="94" y="84" width="22" height="30" rx="3" fill="#0f172a" stroke="#475569" stroke-dasharray="3 2"/>
    <text x="122" y="110" font-family="Microsoft YaHei, sans-serif" font-size="26" font-weight="900" fill="#ef4444" letter-spacing="10">搏铸辉煌</text>
  `);

  // Q20 主图 & 官方作图答案
  I["phy9-lc-q20"] = wrap(360, 175, `
    <rect width="360" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <path d="M 46,120 C 46,42 134,42 134,120" fill="none" stroke="#0284c7" stroke-width="18" stroke-linecap="round"/>
    <circle cx="58" cy="86" r="10" fill="#f97316" stroke="#c2410c" stroke-width="2"/>
    <circle cx="122" cy="86" r="10" fill="#f97316" stroke="#c2410c" stroke-width="2"/>
    <rect x="178" y="24" width="160" height="126" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.6" stroke-dasharray="6 4"/>
    <line x1="256" y1="34" x2="256" y2="62" stroke="#1e293b" stroke-width="2"/>
    <line x1="266" y1="40" x2="266" y2="56" stroke="#1e293b" stroke-width="3.6"/>
    <text x="180" y="166" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#64748b">20 题图</text>
  `);

  I["phy9-lc-q20-ans"] = wrap(360, 200, `
    <rect width="360" height="200" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <polyline points="68,162 68,42 126,42" fill="none" stroke="#1e293b" stroke-width="2.2"/>
    <circle cx="126" cy="42" r="2.8" fill="#1e293b"/><circle cx="156" cy="42" r="2.8" fill="#1e293b"/>
    <line x1="126" y1="42" x2="152" y2="26" stroke="#dc2626" stroke-width="2.4"/>
    <text x="140" y="60" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#dc2626">S</text>
    <line x1="156" y1="42" x2="216" y2="42" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="216" y1="28" x2="216" y2="56" stroke="#1e293b" stroke-width="2"/>
    <line x1="228" y1="34" x2="228" y2="50" stroke="#1e293b" stroke-width="3.6"/>
    <polyline points="228,42 292,42 292,162" fill="none" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="68" y1="104" x2="292" y2="104" stroke="#1e293b" stroke-width="2.2"/>
    <circle cx="68" cy="104" r="3.6" fill="#1e293b"/><circle cx="292" cy="104" r="3.6" fill="#1e293b"/>
    <circle cx="180" cy="104" r="18" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>
    <text x="180" y="110" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="800" fill="#15803d">M</text>
    <line x1="68" y1="162" x2="292" y2="162" stroke="#1e293b" stroke-width="2.2"/>
    <circle cx="180" cy="162" r="18" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>
    <text x="180" y="168" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="800" fill="#15803d">M</text>
    <text x="180" y="193" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#15803d">官方规范作图：两电动机 M 并联，开关 S 在干路</text>
  `);

  // Q22: 噪声监测电路(甲) + 声敏电阻 R-dB 曲线(乙，所有坐标点统一深蓝，不标红剧透 70dB！)
  I["phy9-lc-q22"] = wrap(600, 220, `
    <rect width="600" height="220" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="12" y="12" width="270" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <polyline points="42,134 42,46 116,46" fill="none" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="116" y1="32" x2="116" y2="60" stroke="#1e293b" stroke-width="2"/>
    <line x1="128" y1="38" x2="128" y2="54" stroke="#1e293b" stroke-width="3.6"/>
    <line x1="128" y1="46" x2="168" y2="46" stroke="#1e293b" stroke-width="2.2"/>
    <circle cx="168" cy="46" r="2.6" fill="#1e293b"/><circle cx="198" cy="46" r="2.6" fill="#1e293b"/>
    <line x1="168" y1="46" x2="194" y2="30" stroke="#1e293b" stroke-width="2.2"/>
    <text x="182" y="64" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">S</text>
    <polyline points="198,46 254,46 254,134 42,134" fill="none" stroke="#1e293b" stroke-width="2.2"/>
    <rect x="64" y="123" width="48" height="22" fill="#fed7aa" stroke="#c2410c" stroke-width="2"/>
    <line x1="70" y1="150" x2="106" y2="118" stroke="#c2410c" stroke-width="1.8"/>
    <text x="88" y="164" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#9a3412">R</text>
    <rect x="164" y="123" width="54" height="22" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>
    <text x="191" y="164" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#1e293b">R₀</text>
    <polyline points="148,134 148,88 234,88 234,134" fill="none" stroke="#0284c7" stroke-width="2"/>
    <circle cx="148" cy="134" r="3.4" fill="#1e293b"/><circle cx="234" cy="134" r="3.4" fill="#1e293b"/>
    <circle cx="191" cy="88" r="16" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <text x="191" y="93" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#0369a1">V</text>
    <text x="147" y="196" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#334155">甲</text>

    <rect x="296" y="12" width="292" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <line x1="342" y1="168" x2="564" y2="168" stroke="#334155" stroke-width="1.8"/>
    <polygon points="570,168 561,164 561,172" fill="#334155"/>
    <text x="530" y="198" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#1e293b">声音强弱/dB</text>
    <line x1="342" y1="168" x2="342" y2="32" stroke="#334155" stroke-width="1.8"/>
    <polygon points="342,26 338,35 346,35" fill="#334155"/>
    <text x="358" y="34" font-family="Times New Roman, serif" font-size="12" font-weight="700" fill="#1e293b">R/Ω</text>
    <g stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="4 3">
      <line x1="342" y1="48" x2="386" y2="48"/><line x1="386" y1="48" x2="386" y2="168"/>
      <line x1="342" y1="96" x2="416" y2="96"/><line x1="416" y1="96" x2="416" y2="168"/>
      <line x1="342" y1="120" x2="464" y2="120"/><line x1="464" y1="120" x2="464" y2="168"/>
      <line x1="342" y1="144" x2="542" y2="144"/><line x1="542" y1="144" x2="542" y2="168"/>
    </g>
    <path d="M 386,48 Q 402,80 416,96 Q 440,112 464,120 Q 502,134 542,144" fill="none" stroke="#0284c7" stroke-width="2.5"/>
    <g font-family="Times New Roman, serif" font-size="11.5" fill="#334155" text-anchor="end">
      <text x="336" y="148">10</text><text x="336" y="124">20</text>
      <text x="336" y="100">30</text><text x="336" y="76">40</text><text x="336" y="52">50</text>
    </g>
    <g font-family="Times New Roman, serif" font-size="11.5" fill="#334155" text-anchor="middle">
      <text x="342" y="184">20</text><text x="386" y="184">40</text><text x="416" y="184">50</text>
      <text x="464" y="184">70</text><text x="542" y="184">110</text>
    </g>
    <text x="412" y="199" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#334155">乙</text>
  `);

  // Q23: 并联计算电路
  I["phy9-lc-q23"] = wrap(360, 205, `
    <rect width="360" height="205" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <polyline points="62,168 62,38 112,38" fill="none" stroke="#1e293b" stroke-width="2.2"/>
    <circle cx="112" cy="38" r="2.6" fill="#1e293b"/><circle cx="142" cy="38" r="2.6" fill="#1e293b"/>
    <line x1="112" y1="38" x2="138" y2="22" stroke="#1e293b" stroke-width="2.2"/>
    <text x="128" y="56" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">S₂</text>
    <line x1="142" y1="38" x2="296" y2="38" stroke="#1e293b" stroke-width="2.2"/>
    <rect x="196" y="27" width="54" height="22" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <text x="223" y="22" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#0369a1">R₂</text>
    <line x1="62" y1="96" x2="296" y2="96" stroke="#1e293b" stroke-width="2.2"/>
    <circle cx="62" cy="96" r="3.4" fill="#1e293b"/><circle cx="296" cy="96" r="3.4" fill="#1e293b"/>
    <rect x="154" y="85" width="54" height="22" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <text x="181" y="79" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700" fill="#b45309">R₁</text>
    <line x1="296" y1="38" x2="296" y2="168" stroke="#1e293b" stroke-width="2.2"/>
    <circle cx="296" cy="134" r="16" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
    <text x="296" y="139" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#b91c1c">A</text>
    <line x1="62" y1="168" x2="112" y2="168" stroke="#1e293b" stroke-width="2.2"/>
    <circle cx="112" cy="168" r="2.6" fill="#1e293b"/><circle cx="142" cy="168" r="2.6" fill="#1e293b"/>
    <line x1="112" y1="168" x2="138" y2="152" stroke="#1e293b" stroke-width="2.2"/>
    <text x="128" y="186" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700" fill="#1e293b">S₁</text>
    <line x1="142" y1="168" x2="210" y2="168" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="210" y1="154" x2="210" y2="182" stroke="#1e293b" stroke-width="2"/>
    <line x1="222" y1="160" x2="222" y2="176" stroke="#1e293b" stroke-width="3.6"/>
    <line x1="222" y1="168" x2="296" y2="168" stroke="#1e293b" stroke-width="2.2"/>
  `);

  // Q24: 水沸腾五联图（1:1 真实 1℃ 刻度，无“84”“悬空”“下小上大”“初温不同”等任何剧透词！）
  I["phy9-lc-q24"] = wrap(640, 230, `
    <rect width="640" height="230" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 甲 -->
    <rect x="8" y="10" width="122" height="210" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="30" y1="192" x2="112" y2="192" stroke="#334155" stroke-width="3"/>
    <line x1="38" y1="26" x2="38" y2="192" stroke="#334155" stroke-width="3"/>
    <line x1="38" y1="54" x2="82" y2="54" stroke="#475569" stroke-width="2.2"/><text x="20" y="58" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#1e293b">B</text>
    <line x1="38" y1="138" x2="104" y2="138" stroke="#475569" stroke-width="2.4"/><text x="20" y="142" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#1e293b">A</text>
    <rect x="58" y="88" width="44" height="50" fill="#bae6fd" fill-opacity="0.7" stroke="#0284c7" stroke-width="1.8"/>
    <rect x="58" y="88" width="44" height="16" fill="#ffffff" fill-opacity="0.85"/>
    <line x1="80" y1="36" x2="80" y2="100" stroke="#dc2626" stroke-width="2.4"/>
    <circle cx="80" cy="100" r="3.5" fill="#dc2626"/>
    <rect x="66" y="160" width="28" height="30" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
    <path d="M 80,158 Q 74,148 80,140 Q 86,148 80,158 Z" fill="#f97316"/>
    <text x="69" y="212" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#334155">甲</text>

    <!-- 乙：80~90℃ 每格 1℃ 精确 10 等分刻度，液柱精确停于 84℃ 第 4 小格（绝不直接写数字 84！） -->
    <rect x="136" y="10" width="90" height="210" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="164" y="34" width="16" height="156" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>
    <!-- 90=y:52, 80=y:152 (每1℃ = 10px), 84 = y:112 -->
    <rect x="169" y="112" width="6" height="76" fill="#1e293b"/>
    <text x="172" y="27" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#334155">℃</text>
    <g stroke="#334155" stroke-width="1.1">
      <line x1="180" y1="52" x2="195" y2="52"/><line x1="180" y1="62" x2="188" y2="62"/><line x1="180" y1="72" x2="188" y2="72"/>
      <line x1="180" y1="82" x2="188" y2="82"/><line x1="180" y1="92" x2="188" y2="92"/><line x1="180" y1="102" x2="192" y2="102"/>
      <line x1="180" y1="112" x2="188" y2="112"/><line x1="180" y1="122" x2="188" y2="122"/><line x1="180" y1="132" x2="188" y2="132"/>
      <line x1="180" y1="142" x2="188" y2="142"/><line x1="180" y1="152" x2="195" y2="152"/>
      <line x1="180" y1="162" x2="188" y2="162"/><line x1="180" y1="172" x2="188" y2="172"/>
    </g>
    <text x="199" y="56" font-family="Times New Roman, serif" font-size="12" font-weight="700" fill="#334155">90</text>
    <text x="199" y="156" font-family="Times New Roman, serif" font-size="12" font-weight="700" fill="#334155">80</text>
    <text x="181" y="212" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#334155">乙</text>

    <!-- 丙 -->
    <rect x="232" y="10" width="106" height="210" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="252" y="64" width="66" height="114" fill="#bae6fd" fill-opacity="0.7" stroke="#0284c7" stroke-width="1.8"/>
    <circle cx="272" cy="164" r="3" fill="#ffffff" stroke="#0369a1"/>
    <circle cx="294" cy="158" r="3.5" fill="#ffffff" stroke="#0369a1"/>
    <circle cx="282" cy="134" r="5.5" fill="#ffffff" stroke="#0369a1"/>
    <circle cx="270" cy="104" r="7.5" fill="#ffffff" stroke="#0369a1"/>
    <circle cx="296" cy="86" r="9.5" fill="#ffffff" stroke="#0369a1"/>
    <text x="285" y="212" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#334155">丙</text>

    <!-- 丁 -->
    <rect x="344" y="10" width="166" height="210" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="376" y1="172" x2="496" y2="172" stroke="#334155" stroke-width="1.6"/>
    <line x1="376" y1="172" x2="376" y2="38" stroke="#334155" stroke-width="1.6"/>
    <polyline points="376,104 422,64 490,64" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <polyline points="376,172 464,64 490,64" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <line x1="422" y1="64" x2="422" y2="172" stroke="#94a3b8" stroke-dasharray="3 3"/>
    <line x1="464" y1="64" x2="464" y2="172" stroke="#94a3b8" stroke-dasharray="3 3"/>
    <text x="404" y="76" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700" fill="#dc2626">a</text>
    <text x="444" y="114" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700" fill="#0284c7">b</text>
    <g font-family="Times New Roman, serif" font-size="10.5" fill="#334155" text-anchor="end">
      <text x="372" y="175">80</text><text x="372" y="108">92</text><text x="372" y="68">99</text>
    </g>
    <text x="422" y="186" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-style="italic" fill="#334155">t₁</text>
    <text x="464" y="186" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-style="italic" fill="#334155">t₂</text>
    <text x="427" y="212" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#334155">丁</text>

    <!-- 戊 -->
    <rect x="516" y="10" width="116" height="210" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="540" y="88" width="68" height="82" fill="#bae6fd" fill-opacity="0.7" stroke="#0284c7" stroke-width="1.8"/>
    <rect x="564" y="48" width="20" height="96" rx="8" fill="#fef3c7" fill-opacity="0.85" stroke="#d97706" stroke-width="1.8"/>
    <text x="574" y="104" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="800" fill="#b45309">C</text>
    <text x="596" y="156" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="800" fill="#0369a1">D</text>
    <text x="574" y="212" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#334155">戊</text>
  `);

  // Q25(1)-(3): 并联电流三联图（严格 1:1 还原甲/乙/丙，无任何剧透标签！）
  I["phy9-lc-q25"] = wrap(620, 215, `
    <rect width="620" height="215" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="12" y="12" width="194" height="190" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <polyline points="42,164 42,42 178,42 178,164 42,164" fill="none" stroke="#1e293b" stroke-width="2"/>
    <line x1="42" y1="100" x2="178" y2="100" stroke="#1e293b" stroke-width="2"/>
    <circle cx="96" cy="42" r="13" fill="#fef9c3" stroke="#1e293b" stroke-width="1.8"/><text x="96" y="25" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-style="italic" font-weight="700">L₂</text>
    <circle cx="96" cy="100" r="13" fill="#fef9c3" stroke="#1e293b" stroke-width="1.8"/><text x="96" y="83" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-style="italic" font-weight="700">L₁</text>
    <circle cx="42" cy="134" r="3.6" fill="#1e293b"/><text x="27" y="139" font-family="Times New Roman, serif" font-size="13.5" font-weight="800" fill="#1e293b">A</text>
    <circle cx="146" cy="100" r="3.6" fill="#1e293b"/><text x="146" y="90" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="800" fill="#1e293b">B</text>
    <circle cx="146" cy="42" r="3.6" fill="#1e293b"/><text x="146" y="33" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="800" fill="#1e293b">C</text>
    <text x="109" y="192" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#334155">甲</text>

    <rect x="216" y="12" width="186" height="190" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <path d="M 244,116 A 72,72 0 0 1 374,116" fill="none" stroke="#334155" stroke-width="2"/>
    <g font-family="Times New Roman, serif" font-size="10.5" font-weight="700" fill="#334155" text-anchor="middle">
      <text x="242" y="108">0</text><text x="284" y="72">1</text><text x="334" y="72">2</text><text x="376" y="108">3</text>
      <text x="284" y="88">0.2</text><text x="334" y="88">0.4</text><text x="366" y="118">0.6</text>
    </g>
    <line x1="309" y1="138" x2="237" y2="122" stroke="#dc2626" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="309" cy="138" r="4" fill="#1e293b"/>
    <text x="309" y="108" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="800" fill="#334155">A</text>
    <circle cx="272" cy="158" r="4" fill="#1e293b"/><text x="272" y="150" text-anchor="middle" font-size="10.5">-</text>
    <circle cx="309" cy="158" r="4" fill="#dc2626"/><text x="309" y="150" text-anchor="middle" font-size="10.5">0.6</text>
    <circle cx="346" cy="158" r="4" fill="#ffffff" stroke="#334155" stroke-width="1.5"/><text x="346" y="150" text-anchor="middle" font-size="10.5">3</text>
    <text x="309" y="192" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#334155">乙</text>

    <rect x="412" y="12" width="196" height="190" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="466" y="148" width="88" height="24" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
    <text x="510" y="164" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#92400e">电源</text>
    <circle cx="484" cy="48" r="13" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.8"/><text x="484" y="52" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">L₂</text>
    <circle cx="484" cy="100" r="13" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.8"/><text x="484" y="104" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">L₁</text>
    <rect x="536" y="84" width="52" height="34" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
    <text x="562" y="105" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#b91c1c">A</text>
    <polyline points="466,160 434,160 434,48 471,48" fill="none" stroke="#1e293b" stroke-width="1.8"/>
    <line x1="434" y1="100" x2="471" y2="100" stroke="#1e293b" stroke-width="1.8"/>
    <line x1="497" y1="100" x2="536" y2="100" stroke="#1e293b" stroke-width="2"/>
    <polyline points="562,118 562,160 554,160" fill="none" stroke="#1e293b" stroke-width="2"/>
    <polyline points="497,48 598,48 598,132 562,132" fill="none" stroke="#1e293b" stroke-width="1.8"/>
    <text x="510" y="192" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#334155">丙</text>
  `);

  // Q25(4): 电流表局部接线（1:1 真实双量程刻度盘，指针正指中间，绝不写 0.3A 剧透！）
  I["phy9-lc-q25-4"] = wrap(340, 180, `
    <rect width="340" height="180" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="78" y="16" width="184" height="104" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <path d="M 102,88 A 74,74 0 0 1 238,88" fill="none" stroke="#334155" stroke-width="1.8"/>
    <!-- 主刻度：0, 1(0.2), 2(0.4), 3(0.6) -->
    <g stroke="#334155" stroke-width="1.4">
      <line x1="102" y1="88" x2="109" y2="83"/><line x1="145" y1="45" x2="148" y2="53"/>
      <line x1="170" y1="39" x2="170" y2="48"/><line x1="195" y1="45" x2="192" y2="53"/>
      <line x1="238" y1="88" x2="231" y2="83"/>
    </g>
    <g font-family="Times New Roman, serif" font-size="11" font-weight="700" fill="#334155" text-anchor="middle">
      <text x="98" y="79">0</text><text x="142" y="38">1</text><text x="198" y="38">2</text><text x="242" y="79">3</text>
      <text x="148" y="65">0.2</text><text x="192" y="65">0.4</text><text x="228" y="92">0.6</text>
    </g>
    <!-- 指针竖直正指正中间（0.2 与 0.4 正中） -->
    <line x1="170" y1="100" x2="170" y2="42" stroke="#dc2626" stroke-width="2.4"/>
    <polygon points="170,38 166,47 174,47" fill="#dc2626"/>
    <text x="170" y="94" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="800" fill="#334155">A</text>
    <!-- 接线柱 -, 0.6, 3 -->
    <circle cx="122" cy="120" r="5" fill="#1e293b"/><text x="122" y="112" text-anchor="middle" font-size="11" font-weight="800">-</text>
    <circle cx="170" cy="120" r="5" fill="#dc2626"/><text x="170" y="112" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">0.6</text>
    <circle cx="218" cy="120" r="5" fill="#ffffff" stroke="#334155" stroke-width="1.6"/><text x="218" y="112" text-anchor="middle" font-size="11">3</text>
    <!-- 导线 a, b, c -->
    <path d="M 122,125 Q 108,150 86,162" fill="none" stroke="#1e293b" stroke-width="2.4"/><text x="74" y="164" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="800" fill="#1e293b">a</text>
    <path d="M 170,125 Q 160,150 144,162" fill="none" stroke="#1e293b" stroke-width="2.4"/><text x="134" y="166" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="800" fill="#1e293b">b</text>
    <path d="M 170,125 Q 186,150 208,162" fill="none" stroke="#1e293b" stroke-width="2.4"/><text x="214" y="166" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="800" fill="#1e293b">c</text>
  `);

  // Q26 主图 (甲实物待连、乙精确0.50A表盘无数值剧透、丙网格)
  I["phy9-lc-q26"] = wrap(620, 225, `
    <rect width="620" height="225" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 甲 -->
    <rect x="10" y="12" width="244" height="200" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="34" y="24" width="84" height="24" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
    <text x="76" y="40" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#92400e">电源(-　+)</text>
    <rect x="158" y="24" width="56" height="24" rx="4" fill="#f1f5f9" stroke="#475569" stroke-width="1.6"/>
    <text x="186" y="40" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-style="italic" font-weight="700">S</text>
    <rect x="24" y="76" width="52" height="36" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
    <text x="50" y="99" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#b91c1c">A</text>
    <rect x="94" y="76" width="52" height="36" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
    <text x="120" y="99" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#0369a1">V</text>
    <rect x="46" y="148" width="58" height="24" rx="4" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.8"/>
    <text x="75" y="164" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-style="italic" font-weight="800">R</text>
    <rect x="136" y="146" width="102" height="26" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
    <text x="187" y="163" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#15803d">滑动变阻器</text>
    <text x="142" y="186" font-family="Times New Roman, serif" font-size="11.5" font-weight="700" fill="#1e293b">A</text>
    <text x="228" y="186" font-family="Times New Roman, serif" font-size="11.5" font-weight="700" fill="#1e293b">B</text>
    <text x="142" y="141" font-family="Times New Roman, serif" font-size="11.5" font-weight="700" fill="#1e293b">C</text>
    <text x="186" y="141" font-family="Times New Roman, serif" font-size="11.5" font-weight="700" fill="#1e293b">P</text>
    <text x="224" y="141" font-family="Times New Roman, serif" font-size="11.5" font-weight="700" fill="#1e293b">D</text>
    <polyline points="118,36 158,36" fill="none" stroke="#1e293b" stroke-width="1.8"/>
    <polyline points="214,36 232,36 232,146" fill="none" stroke="#1e293b" stroke-width="1.8"/>
    <polyline points="34,36 20,36 20,94 24,94" fill="none" stroke="#1e293b" stroke-width="1.8"/>
    <polyline points="50,112 50,148" fill="none" stroke="#1e293b" stroke-width="1.8"/>
    <polyline points="50,148 104,112" fill="none" stroke="#1e293b" stroke-width="1.8"/>
    <text x="132" y="204" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#334155">甲</text>

    <!-- 乙：1:1 精确双量程刻度盘（-、0.6 接线，指针指在 0.4 与 0.6 正中 / 2.5 处，无读数剧透！） -->
    <rect x="262" y="12" width="166" height="200" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <path d="M 284,114 A 64,64 0 0 1 406,114" fill="none" stroke="#334155" stroke-width="2"/>
    <g font-family="Times New Roman, serif" font-size="10.5" font-weight="700" fill="#334155" text-anchor="middle">
      <text x="282" y="106">0</text><text x="322" y="72">1</text><text x="368" y="72">2</text><text x="408" y="106">3</text>
      <text x="324" y="88">0.2</text><text x="366" y="88">0.4</text><text x="398" y="116">0.6</text>
    </g>
    <!-- 5/6 弧长位置（0.4 与 0.6 正中间，对应上刻度 2.5） -->
    <line x1="345" y1="136" x2="391" y2="90" stroke="#dc2626" stroke-width="2.4"/>
    <circle cx="345" cy="136" r="3.8" fill="#1e293b"/>
    <text x="345" y="114" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="800" fill="#334155">A</text>
    <circle cx="308" cy="162" r="4.5" fill="#1e293b"/><text x="308" y="153" text-anchor="middle" font-size="10.5">-</text>
    <circle cx="345" cy="162" r="4.5" fill="#dc2626"/><text x="345" y="153" text-anchor="middle" font-size="10.5">0.6</text>
    <circle cx="382" cy="162" r="4.5" fill="#ffffff" stroke="#334155" stroke-width="1.5"/><text x="382" y="153" text-anchor="middle" font-size="10.5">3</text>
    <text x="345" y="204" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#334155">乙</text>

    <!-- 丙 -->
    <rect x="436" y="12" width="174" height="200" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <g stroke="#e2e8f0" stroke-width="1">
      <line x1="468" y1="48" x2="588" y2="48"/><line x1="468" y1="88" x2="588" y2="88"/><line x1="468" y1="128" x2="588" y2="128"/>
      <line x1="508" y1="48" x2="508" y2="168"/><line x1="548" y1="48" x2="548" y2="168"/><line x1="588" y1="48" x2="588" y2="168"/>
    </g>
    <line x1="468" y1="168" x2="598" y2="168" stroke="#334155" stroke-width="1.6"/>
    <line x1="468" y1="168" x2="468" y2="36" stroke="#334155" stroke-width="1.6"/>
    <g font-family="Times New Roman, serif" font-size="10" fill="#334155" text-anchor="end">
      <text x="463" y="172">0</text><text x="463" y="132">0.2</text><text x="463" y="92">0.4</text><text x="463" y="52">0.6</text>
    </g>
    <g font-family="Times New Roman, serif" font-size="10.5" fill="#334155" text-anchor="middle">
      <text x="508" y="182">1</text><text x="548" y="182">2</text><text x="588" y="182">3 V</text>
    </g>
    <text x="523" y="204" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#334155">丙</text>
  `);

  // Q26 官方参考答案双图（仅在展开解析后显示）
  I["phy9-lc-q26-ans"] = wrap(580, 215, `
    <rect width="580" height="215" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="12" y="12" width="276" height="190" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="36" y="24" width="84" height="24" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
    <text x="78" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">电源</text>
    <rect x="172" y="24" width="54" height="24" rx="4" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
    <text x="199" y="40" text-anchor="middle" font-size="12" font-style="italic" font-weight="700">S</text>
    <rect x="26" y="76" width="50" height="34" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/><text x="51" y="97" text-anchor="middle" font-size="12.5" font-weight="800" fill="#b91c1c">A</text>
    <rect x="104" y="76" width="52" height="34" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/><text x="130" y="97" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0369a1">V(0-3V)</text>
    <rect x="52" y="144" width="58" height="24" rx="4" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6"/><text x="81" y="160" text-anchor="middle" font-size="12" font-weight="800">R(5Ω)</text>
    <rect x="150" y="144" width="110" height="24" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/><text x="205" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">滑动变阻器 A—B</text>
    <polyline points="120,36 172,36" fill="none" stroke="#1e293b" stroke-width="1.6"/>
    <polyline points="226,36 250,36 250,144" fill="none" stroke="#1e293b" stroke-width="1.6"/>
    <polyline points="36,36 20,36 20,94 26,94" fill="none" stroke="#1e293b" stroke-width="1.6"/>
    <polyline points="52,110 52,144" fill="none" stroke="#1e293b" stroke-width="1.6"/>
    <polyline points="56,144 114,110" fill="none" stroke="#1e293b" stroke-width="1.6"/>
    <polyline points="104,144 146,110" fill="none" stroke="#dc2626" stroke-width="2.6"/>
    <polyline points="110,156 154,156" fill="none" stroke="#dc2626" stroke-width="2.6"/>
    <text x="150" y="192" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#dc2626">答案(1)：红线连 R 右端至 V“3”与滑变 A 端</text>

    <rect x="302" y="12" width="266" height="190" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="348" y1="166" x2="546" y2="166" stroke="#334155" stroke-width="1.6"/>
    <line x1="348" y1="166" x2="348" y2="34" stroke="#334155" stroke-width="1.6"/>
    <line x1="348" y1="166" x2="498" y2="66" stroke="#dc2626" stroke-width="2.6"/>
    <circle cx="408" cy="126" r="3.8" fill="#dc2626"/><circle cx="438" cy="106" r="3.8" fill="#dc2626"/>
    <circle cx="468" cy="86" r="3.8" fill="#dc2626"/><circle cx="498" cy="66" r="3.8" fill="#dc2626"/>
    <g font-family="Times New Roman, serif" font-size="10.5" fill="#334155" text-anchor="end">
      <text x="342" y="170">0</text><text x="342" y="130">0.2</text><text x="342" y="90">0.4</text><text x="342" y="50">0.6 A</text>
    </g>
    <g font-family="Times New Roman, serif" font-size="10.5" fill="#334155" text-anchor="middle">
      <text x="408" y="180">1</text><text x="468" y="180">2</text><text x="528" y="180">3 V</text>
    </g>
    <text x="435" y="195" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#15803d">答案(4)：过原点直线（I/U = 0.2 = 1/5Ω）</text>
  `);
})();