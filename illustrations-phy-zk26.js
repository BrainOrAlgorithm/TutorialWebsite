/**
 * 泉城学库 PRO · 2026年济南市中考物理官方真题 1:1 全彩护眼矢量图示库（19幅）
 * 涵盖：全卷力学、热学、光学、电学、磁学与实验探究图示 + 官方规范作图参考答案（Q20/Q21/Q25）
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function wrap(w, h, inner) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="2026济南中考物理1:1矢量图示">${inner}</svg>`;
  }

  // Q1: 高楼外挂玻璃观光电梯匀速上升
  I["phy-zk26-q1"] = wrap(320, 210, `
    <rect width="320" height="210" rx="14" fill="#e0f2fe"/>
    <rect x="28" y="14" width="264" height="196" fill="#cbd5e1" stroke="#475569" stroke-width="1.8"/>
    <g stroke="#94a3b8" stroke-width="1.2">
      <line x1="28" y1="54" x2="292" y2="54"/><line x1="28" y1="94" x2="292" y2="94"/>
      <line x1="28" y1="134" x2="292" y2="134"/><line x1="28" y1="174" x2="292" y2="174"/>
      <line x1="88" y1="14" x2="88" y2="210"/><line x1="232" y1="14" x2="232" y2="210"/>
    </g>
    <!-- 两条玻璃观光电梯井道 -->
    <rect x="108" y="14" width="46" height="196" fill="#f0f9ff" stroke="#0369a1" stroke-width="1.8"/>
    <rect x="166" y="14" width="46" height="196" fill="#f0f9ff" stroke="#0369a1" stroke-width="1.8"/>
    <!-- 上升电梯轿厢（内含乘客） -->
    <line x1="131" y1="14" x2="131" y2="66" stroke="#334155" stroke-width="2"/>
    <rect x="113" y="66" width="36" height="54" rx="4" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
    <circle cx="131" cy="84" r="6" fill="#fde68a" stroke="#92400e" stroke-width="1.2"/>
    <rect x="125" y="91" width="12" height="22" rx="4" fill="#2563eb"/>
    <path d="M 100,104 L 100,72 M 95,78 L 100,72 L 105,78" fill="none" stroke="#16a34a" stroke-width="2.4" stroke-linecap="round"/>
    <!-- 旁边下降的电梯轿厢 -->
    <line x1="189" y1="14" x2="189" y2="122" stroke="#334155" stroke-width="2"/>
    <rect x="171" y="122" width="36" height="54" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <path d="M 222,130 L 222,162 M 217,156 L 222,162 L 227,156" fill="none" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round"/>
  `);

  // Q4: “长征七号”高空火箭云“太空水母”（高温水蒸气凝华成冰晶）
  I["phy-zk26-q4"] = wrap(320, 200, `
    <defs>
      <linearGradient id="zkSky4" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e293b"/>
      </linearGradient>
      <radialGradient id="zkJelly" cx="55%" cy="45%" r="55%">
        <stop offset="0%" stop-color="#fef08a"/><stop offset="50%" stop-color="#f97316" stop-opacity="0.82"/><stop offset="100%" stop-color="#ea580c" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="320" height="200" rx="14" fill="url(#zkSky4)"/>
    <g fill="#ffffff" opacity="0.7">
      <circle cx="36" cy="30" r="1.3"/><circle cx="88" cy="24" r="1"/><circle cx="272" cy="36" r="1.4"/><circle cx="290" cy="140" r="1.2"/><circle cx="52" cy="158" r="1"/>
    </g>
    <ellipse cx="164" cy="96" rx="108" ry="62" fill="url(#zkJelly)"/>
    <path d="M 68,84 Q 140,36 226,56 Q 262,68 232,90 Q 178,108 164,158 Q 140,126 112,114 Q 82,102 68,84 Z" fill="#fdba74" opacity="0.65"/>
    <path d="M 102,86 Q 158,56 218,70 Q 180,96 154,132 Q 132,102 102,86 Z" fill="#fef08a" opacity="0.8"/>
    <circle cx="222" cy="64" r="4" fill="#ffffff"/>
    <text x="160" y="184" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#fde68a">“太空水母”火箭云（水蒸气 → 固态冰晶）</text>
  `);

  // Q7: 透过老花镜（凸透镜）看到书本文字正立放大
  I["phy-zk26-q7"] = wrap(320, 200, `
    <rect width="320" height="200" rx="14" fill="#fffbeb" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 摊开的书页与正常小字 -->
    <rect x="24" y="20" width="272" height="160" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6"/>
    <line x1="160" y1="20" x2="160" y2="180" stroke="#e2e8f0" stroke-width="2"/>
    <g font-family="SimSun, Microsoft YaHei, serif" font-size="11" fill="#64748b">
      <text x="40" y="44">物理学是研究物质结构和运动规律</text>
      <text x="40" y="64">的自然科学，透镜成像在日常生活</text>
      <text x="40" y="148">中有着广泛而重要的实际应用价值</text>
      <text x="40" y="166">透过凸透镜近距离观察书本文字时</text>
    </g>
    <!-- 黑框眼镜（双凸透镜，镜片内文字明显正立放大） -->
    <ellipse cx="106" cy="100" rx="52" ry="34" fill="#e0f2fe" fill-opacity="0.55" stroke="#0f172a" stroke-width="4.5"/>
    <ellipse cx="222" cy="100" rx="52" ry="34" fill="#e0f2fe" fill-opacity="0.55" stroke="#0f172a" stroke-width="4.5"/>
    <path d="M 158,96 Q 164,88 170,96" fill="none" stroke="#0f172a" stroke-width="4.5"/>
    <line x1="54" y1="94" x2="26" y2="86" stroke="#0f172a" stroke-width="4"/>
    <line x1="274" y1="94" x2="296" y2="86" stroke="#0f172a" stroke-width="4"/>
    <text x="106" y="108" text-anchor="middle" font-family="SimSun, Microsoft YaHei, serif" font-size="22" font-weight="800" fill="#0f172a">物理</text>
    <text x="222" y="108" text-anchor="middle" font-family="SimSun, Microsoft YaHei, serif" font-size="22" font-weight="800" fill="#0f172a">放大</text>
  `);

  // Q8: 电动机通过卷筒绳竖直匀速提升重力为 G 的物体
  I["phy-zk26-q8"] = wrap(320, 210, `
    <rect width="320" height="210" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 底座平台 -->
    <rect x="132" y="88" width="160" height="10" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="1.4"/>
    <!-- 卷筒滑轮与转轴 -->
    <rect x="148" y="34" width="24" height="54" rx="5" fill="#94a3b8" stroke="#334155" stroke-width="1.8"/>
    <rect x="172" y="56" width="28" height="10" fill="#64748b" stroke="#334155" stroke-width="1.4"/>
    <!-- 电动机 -->
    <rect x="200" y="32" width="84" height="56" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <text x="242" y="65" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="14" font-weight="800" fill="#0369a1">电动机</text>
    <!-- 竖直悬绳与物体 G -->
    <line x1="150" y1="62" x2="150" y2="140" stroke="#0f172a" stroke-width="2.4"/>
    <rect x="128" y="140" width="44" height="44" rx="4" fill="#fed7aa" stroke="#c2410c" stroke-width="2"/>
    <text x="150" y="167" text-anchor="middle" font-family="Times New Roman, serif" font-size="16" font-weight="800" font-style="italic" fill="#9a3412">G</text>
    <line x1="94" y1="162" x2="128" y2="162" stroke="#475569" stroke-width="1.3"/>
    <text x="88" y="166" text-anchor="end" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="700" fill="#334155">物体</text>
    <!-- 上升距离 s 箭标 -->
    <path d="M 192,182 L 192,136 M 187,143 L 192,136 L 197,143" fill="none" stroke="#16a34a" stroke-width="2"/>
    <text x="202" y="164" font-family="Times New Roman, serif" font-size="14" font-weight="800" font-style="italic" fill="#15803d">s</text>
  `);

  // Q9: 粗糙斜槽轨道弹射小球与等高点 P（阶段①②③）
  I["phy-zk26-q9"] = wrap(520, 200, `
    <rect width="520" height="200" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 粗糙轨道折线 -->
    <polyline points="42,32 164,162 324,162 478,42" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- 等高水平参考虚线（发射点与 P 点等高） -->
    <line x1="76" y1="68" x2="444" y2="68" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="5 4"/>
    <!-- 左侧弹射装置弹簧与小球 -->
    <path d="M 48,38 L 58,42 L 52,50 L 66,52 L 60,60 L 70,62" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="80" cy="68" r="10" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.8"/>
    <path d="M 96,76 L 122,102 M 114,100 L 122,102 L 120,94" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-linecap="round"/>
    <text x="122" y="90" font-family="Times New Roman, serif" font-size="14" font-weight="800" font-style="italic" fill="#dc2626">v</text>
    <text x="108" y="34" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#b91c1c">弹射装置</text>
    <line x1="104" y1="36" x2="64" y2="48" stroke="#b91c1c" stroke-width="1.2"/>
    <!-- 水平面两端虚线小球位置 -->
    <circle cx="174" cy="150" r="10" fill="#dbeafe" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="3 2"/>
    <circle cx="314" cy="150" r="10" fill="#dbeafe" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="3 2"/>
    <!-- 右侧斜面最高点 P（与发射点等高） -->
    <circle cx="436" cy="68" r="10" fill="#f97316" stroke="#9a3412" stroke-width="1.8"/>
    <line x1="436" y1="56" x2="436" y2="34" stroke="#9a3412" stroke-width="1.3"/>
    <text x="436" y="28" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="800" font-style="italic" fill="#9a3412">P</text>
    <!-- 阶段①②③标注 -->
    <text x="106" y="142" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#475569">阶段①</text>
    <text x="244" y="184" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#475569">阶段②（水平面）</text>
    <text x="414" y="138" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#475569">阶段③</text>
  `);

  // Q14: 蒸汽玩具船（蜡烛加热玻璃瓶内水，右侧细管喷汽推船前进）
  I["phy-zk26-q14"] = wrap(340, 210, `
    <rect width="340" height="210" rx="14" fill="#f0f9ff"/>
    <rect x="0" y="148" width="340" height="62" fill="#bae6fd"/>
    <line x1="0" y1="148" x2="340" y2="148" stroke="#0284c7" stroke-width="1.8"/>
    <!-- 船体 -->
    <polygon points="56,130 248,130 226,170 78,170" fill="#fde68a" stroke="#92400e" stroke-width="2.2"/>
    <!-- 支架与水平玻璃瓶（半瓶水） -->
    <rect x="114" y="96" width="8" height="34" fill="#64748b"/>
    <rect x="188" y="96" width="8" height="34" fill="#64748b"/>
    <rect x="98" y="48" width="116" height="52" rx="14" fill="#ffffff" stroke="#0369a1" stroke-width="2"/>
    <path d="M 100,76 L 212,76 L 212,86 Q 212,98 200,98 L 112,98 Q 100,98 100,86 Z" fill="#7dd3fc"/>
    <!-- 瓶底点燃的小蜡烛 -->
    <rect x="148" y="114" width="14" height="16" fill="#fef3c7" stroke="#b45309" stroke-width="1.3"/>
    <path d="M 155,100 Q 162,108 155,114 Q 148,108 155,100 Z" fill="#f97316"/>
    <!-- 右侧喷汽细管与向右喷出的水蒸气 -->
    <rect x="214" y="64" width="36" height="7" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
    <g stroke="#0284c7" stroke-width="2" stroke-dasharray="4 3">
      <line x1="254" y1="67" x2="306" y2="54"/><line x1="254" y1="67" x2="314" y2="67"/><line x1="254" y1="67" x2="306" y2="80"/>
    </g>
    <text x="156" y="34" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#0369a1">玻璃瓶</text>
    <text x="276" y="42" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#334155">细管</text>
    <line x1="264" y1="45" x2="238" y2="63" stroke="#334155" stroke-width="1.2"/>
  `);

  // Q15: 甲（弹簧测力计拉物块入液）+ 乙（两曲线起于同一 F 截距、同深 h 拐点、第一次平台更高！）
  I["phy-zk26-q15"] = wrap(520, 224, `
    <rect width="520" height="224" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 图甲：测力计与烧杯 -->
    <g transform="translate(24, 14)">
      <circle cx="72" cy="14" r="6" fill="none" stroke="#475569" stroke-width="2"/>
      <rect x="60" y="20" width="24" height="58" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
      <line x1="72" y1="28" x2="72" y2="70" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="65" y1="54" x2="79" y2="54" stroke="#ef4444" stroke-width="2.5"/>
      <line x1="72" y1="78" x2="72" y2="112" stroke="#334155" stroke-width="1.8"/>
      <!-- 烧杯与液体 -->
      <path d="M 28,96 L 34,102 L 34,174 L 110,174 L 110,102 L 114,98" fill="none" stroke="#334155" stroke-width="2.2"/>
      <rect x="36" y="122" width="72" height="50" fill="#bae6fd"/>
      <rect x="56" y="112" width="32" height="34" fill="#64748b" stroke="#1e293b" stroke-width="1.6"/>
      <text x="72" y="196" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#334155">甲</text>
    </g>
    <!-- 图乙：F-h 双折线图（同起点 G₁=G₂，同拐点横坐标 h₀，第一次平台高于第二次） -->
    <g transform="translate(216, 18)">
      <line x1="28" y1="164" x2="268" y2="164" stroke="#0f172a" stroke-width="2"/>
      <polygon points="268,160 278,164 268,168" fill="#0f172a"/>
      <line x1="28" y1="164" x2="28" y2="14" stroke="#0f172a" stroke-width="2"/>
      <polygon points="24,14 28,4 32,14" fill="#0f172a"/>
      <text x="14" y="176" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700" fill="#0f172a">O</text>
      <text x="38" y="16" font-family="Times New Roman, serif" font-size="13" font-weight="700" fill="#0f172a">F/N</text>
      <text x="256" y="182" font-family="Times New Roman, serif" font-size="13" font-weight="700" fill="#0f172a">h/m</text>
      <!-- 竖直公共拐点虚线 -->
      <line x1="126" y1="100" x2="126" y2="164" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>
      <!-- 第一次实验（上折线：起于 (28,36) -> 拐于 (126,100) -> 平台至 (226,100)） -->
      <polyline points="28,36 126,100 226,100" fill="none" stroke="#e11d48" stroke-width="2.6"/>
      <text x="232" y="104" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#be123c">第一次实验</text>
      <!-- 第二次实验（下折线：起于同一起点 (28,36) -> 拐于 (126,138) -> 平台至 (226,138)） -->
      <polyline points="28,36 126,138 226,138" fill="none" stroke="#0284c7" stroke-width="2.6"/>
      <text x="232" y="142" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#0369a1">第二次实验</text>
      <circle cx="28" cy="36" r="3.5" fill="#0f172a"/>
      <text x="140" y="196" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#334155">乙</text>
    </g>
  `);

  // Q18: 瘪乒乓球浮于热水烧杯中
  I["phy-zk26-q18"] = wrap(300, 184, `
    <rect width="300" height="184" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <path d="M 76,34 L 84,42 L 84,158 L 204,158 L 204,42 L 210,36" fill="none" stroke="#334155" stroke-width="2.4"/>
    <rect x="86" y="74" width="116" height="82" fill="#bae6fd"/>
    <!-- 顶部微微凹陷的白色乒乓球 -->
    <path d="M 122,74 A 22,22 0 1 0 166,74 A 22,22 0 0 0 156,56 Q 144,65 132,56 A 22,22 0 0 0 122,74 Z" fill="#ffffff" stroke="#b45309" stroke-width="2"/>
    <line x1="168" y1="108" x2="226" y2="108" stroke="#0369a1" stroke-width="1.6"/>
    <text x="232" y="113" font-family="Microsoft YaHei, sans-serif" font-size="14" font-weight="800" fill="#0369a1">热水</text>
  `);

  // Q19: 通电螺线管（左b右a，底c右d）与右侧小磁针（左红N、右蓝S）
  I["phy-zk26-q19"] = wrap(360, 170, `
    <rect width="360" height="170" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 粉色铁芯 -->
    <rect x="52" y="42" width="144" height="40" rx="4" fill="#fce7f3" stroke="#be185d" stroke-width="1.8"/>
    <text x="36" y="68" font-family="Times New Roman, serif" font-size="16" font-weight="800" font-style="italic" fill="#0f172a">b</text>
    <text x="206" y="68" font-family="Times New Roman, serif" font-size="16" font-weight="800" font-style="italic" fill="#0f172a">a</text>
    <!-- 线圈绕向：左端c进背面、顶绕出、正面斜向右下共6匝至d -->
    <path d="M 70,82 L 70,132 L 106,132 M 178,82 L 178,132 L 142,132" fill="none" stroke="#1e293b" stroke-width="2"/>
    <g fill="none" stroke="#1e293b" stroke-width="2.2">
      <path d="M 70,42 Q 70,30 78,30 Q 84,30 84,42 L 90,82"/>
      <path d="M 90,42 Q 90,30 98,30 Q 104,30 104,42 L 110,82"/>
      <path d="M 110,42 Q 110,30 118,30 Q 124,30 124,42 L 130,82"/>
      <path d="M 130,42 Q 130,30 138,30 Q 144,30 144,42 L 150,82"/>
      <path d="M 150,42 Q 150,30 158,30 Q 164,30 164,42 L 170,82"/>
      <path d="M 170,42 Q 170,30 176,30 Q 180,30 180,42 L 178,82"/>
    </g>
    <circle cx="106" cy="132" r="4" fill="#facc15" stroke="#854d0e" stroke-width="1.5"/>
    <circle cx="142" cy="132" r="4" fill="#facc15" stroke="#854d0e" stroke-width="1.5"/>
    <text x="106" y="152" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="800" font-style="italic" fill="#0f172a">c</text>
    <text x="142" y="152" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="800" font-style="italic" fill="#0f172a">d</text>
    <!-- 右侧小磁针：左红 N、右蓝 S -->
    <polygon points="256,62 288,52 288,72" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>
    <polygon points="320,62 288,52 288,72" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.5"/>
    <circle cx="288" cy="62" r="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
    <text x="242" y="67" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#dc2626">N</text>
    <text x="328" y="67" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#2563eb">S</text>
  `);

  // Q20 原图 + 官方作图参考（画木块重力示意图 G）
  function q20Base(showAns) {
    return wrap(420, 175, `
      <rect width="420" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
      <rect x="20" y="96" width="276" height="18" rx="3" fill="#d97706" stroke="#78350f" stroke-width="1.6"/>
      <text x="268" y="138" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#78350f">长木板</text>
      <line x1="264" y1="126" x2="252" y2="112" stroke="#78350f" stroke-width="1.2"/>
      <!-- 木块 -->
      <rect x="64" y="46" width="52" height="50" rx="3" fill="#fde68a" stroke="#92400e" stroke-width="2"/>
      <text x="90" y="34" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#92400e">木块</text>
      <!-- 水平拉线与弹簧测力计 -->
      <line x1="116" y1="71" x2="206" y2="71" stroke="#334155" stroke-width="2"/>
      <rect x="214" y="54" width="124" height="34" rx="5" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.8"/>
      <rect x="226" y="62" width="96" height="18" fill="#ffffff" stroke="#64748b" stroke-width="1"/>
      <line x1="296" y1="62" x2="296" y2="80" stroke="#ef4444" stroke-width="2.5"/>
      <text x="328" y="75" font-family="Arial, sans-serif" font-size="10" font-weight="800" fill="#0369a1">N</text>
      <circle cx="348" cy="71" r="7" fill="none" stroke="#334155" stroke-width="2"/>
      <path d="M 355,71 L 392,71 M 384,65 L 392,71 L 384,77" fill="none" stroke="#0284c7" stroke-width="2.4" stroke-linecap="round"/>
      ${showAns ? `
        <circle cx="90" cy="71" r="3.6" fill="#dc2626"/>
        <line x1="90" y1="71" x2="90" y2="152" stroke="#dc2626" stroke-width="3"/>
        <polygon points="84,146 90,158 96,146" fill="#dc2626"/>
        <text x="102" y="148" font-family="Times New Roman, serif" font-size="18" font-weight="800" font-style="italic" fill="#dc2626">G</text>
      ` : ""}
    `);
  }
  I["phy-zk26-q20"] = q20Base(false);
  I["phy-zk26-q20-ans"] = q20Base(true);

  // Q21 原图（电热水壶 + 虚线框电源）+ 官方作图参考（S1/S2串联在干路 + L与R并联）
  I["phy-zk26-q21"] = wrap(420, 175, `
    <rect width="420" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 左侧电热水壶简图 -->
    <path d="M 52,44 L 110,44 L 118,128 L 44,128 Z" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
    <path d="M 112,56 Q 138,58 136,88 Q 134,112 115,114" fill="none" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>
    <rect x="42" y="128" width="78" height="14" rx="4" fill="#334155"/>
    <text x="26" y="62" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#334155">壶体</text>
    <text x="26" y="142" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#334155">底座</text>
    <!-- 右侧虚线作图框 -->
    <rect x="166" y="22" width="232" height="132" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5 4"/>
    <line x1="226" y1="132" x2="256" y2="132" stroke="#0f172a" stroke-width="2"/>
    <line x1="312" y1="132" x2="342" y2="132" stroke="#0f172a" stroke-width="2"/>
    <circle cx="258" cy="132" r="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="310" cy="132" r="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
    <text x="284" y="136" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#0f172a">电源</text>
  `);

  I["phy-zk26-q21-ans"] = wrap(360, 190, `
    <rect width="360" height="190" rx="14" fill="#f0fdf4" stroke="#86efac" stroke-width="1.8"/>
    <!-- 干路外框（下电源 + 右侧 S1、S2 串联 + 上支路 L 与中支路 R 并联） -->
    <path d="M 64,154 L 144,154 M 214,154 L 296,154 L 296,132 M 296,102 L 296,82 M 296,52 L 296,36 L 64,36 L 64,154" fill="none" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="64" y1="84" x2="236" y2="84" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="236" y1="36" x2="236" y2="84" stroke="#1e293b" stroke-width="2.2"/>
    <!-- 底部电源 -->
    <circle cx="148" cy="154" r="3.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
    <circle cx="210" cy="154" r="3.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
    <text x="179" y="159" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#0f172a">电源</text>
    <!-- 干路串联开关 S1 与 S2 -->
    <circle cx="296" cy="132" r="3" fill="#0f172a"/><circle cx="296" cy="102" r="3" fill="#0f172a"/>
    <line x1="296" y1="132" x2="314" y2="108" stroke="#dc2626" stroke-width="2.4"/>
    <text x="322" y="122" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#dc2626">S₁</text>
    <circle cx="296" cy="82" r="3" fill="#0f172a"/><circle cx="296" cy="52" r="3" fill="#0f172a"/>
    <line x1="296" y1="82" x2="314" y2="58" stroke="#dc2626" stroke-width="2.4"/>
    <text x="322" y="72" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#dc2626">S₂</text>
    <!-- 上支路小灯泡 L -->
    <circle cx="150" cy="36" r="14" fill="#fef08a" stroke="#0f172a" stroke-width="2"/>
    <line x1="140" y1="26" x2="160" y2="46" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="160" y1="26" x2="140" y2="46" stroke="#0f172a" stroke-width="1.8"/>
    <text x="150" y="18" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#0369a1">L</text>
    <!-- 下支路发热电阻 R -->
    <rect x="122" y="74" width="56" height="20" rx="2" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>
    <text x="150" y="89" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="800" font-style="italic" fill="#9a3412">R</text>
  `);

  // Q23: 深海智能水下机器人
  I["phy-zk26-q23"] = wrap(300, 175, `
    <defs>
      <linearGradient id="sea23" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0284c7"/><stop offset="100%" stop-color="#0c4a6e"/>
      </linearGradient>
    </defs>
    <rect width="300" height="175" rx="14" fill="url(#sea23)"/>
    <ellipse cx="150" cy="96" rx="68" ry="26" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <ellipse cx="122" cy="94" rx="26" ry="13" fill="#0f172a"/>
    <circle cx="110" cy="94" r="5" fill="#38bdf8"/>
    <polygon points="150,70 166,44 176,72" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
    <text x="150" y="156" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#bae6fd">智能水下机器人（水下 80 m 作业）</text>
  `);

  // Q24: 握力计电路甲（U=18V, S/A干路, R0+S1支路, Rp支路）+ Rp-F 线性图像乙
  I["phy-zk26-q24"] = wrap(540, 236, `
    <rect width="540" height="236" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 图甲：并联电路 -->
    <g transform="translate(12, 16)">
      <path d="M 28,36 L 70,36 M 80,36 L 116,36 M 146,36 L 172,36 M 204,36 L 236,36 L 236,166 L 28,166 L 28,36" fill="none" stroke="#1e293b" stroke-width="2"/>
      <line x1="28" y1="102" x2="132" y2="102" stroke="#1e293b" stroke-width="2"/>
      <line x1="162" y1="102" x2="236" y2="102" stroke="#1e293b" stroke-width="2"/>
      <!-- 电源 -->
      <line x1="70" y1="22" x2="70" y2="50" stroke="#0f172a" stroke-width="2"/>
      <line x1="80" y1="28" x2="80" y2="44" stroke="#0f172a" stroke-width="4"/>
      <text x="75" y="16" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#0369a1">18V</text>
      <!-- 开关 S -->
      <circle cx="116" cy="36" r="2.8" fill="#0f172a"/><circle cx="146" cy="36" r="2.8" fill="#0f172a"/>
      <line x1="116" y1="36" x2="142" y2="20" stroke="#0f172a" stroke-width="2"/>
      <text x="131" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="800" fill="#0f172a">S</text>
      <!-- 电流表 A -->
      <circle cx="188" cy="36" r="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="188" y="41" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#0369a1">A</text>
      <!-- 中支路：R0 + S1 -->
      <rect x="64" y="92" width="46" height="20" rx="2" fill="#fef08a" stroke="#a16207" stroke-width="1.8"/>
      <text x="87" y="106" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="800" font-style="italic" fill="#713f12">R₀</text>
      <circle cx="132" cy="102" r="2.8" fill="#0f172a"/><circle cx="162" cy="102" r="2.8" fill="#0f172a"/>
      <line x1="132" y1="102" x2="158" y2="86" stroke="#0f172a" stroke-width="2"/>
      <text x="148" y="84" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="800" font-style="italic" fill="#0f172a">S₁</text>
      <!-- 下支路：Rp -->
      <rect x="106" y="156" width="52" height="20" rx="2" fill="#fed7aa" stroke="#c2410c" stroke-width="1.8"/>
      <text x="132" y="170" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="800" font-style="italic" fill="#9a3412">Rₚ</text>
      <text x="132" y="206" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#334155">甲</text>
    </g>
    <!-- 图乙：Rp-F 网格图 (0,140) -> (900,20) -->
    <g transform="translate(274, 14)">
      <!-- 虚线网格 (6列 × 7行) -->
      <g stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 2">
        <line x1="36" y1="24" x2="234" y2="24"/><line x1="36" y1="46" x2="234" y2="46"/>
        <line x1="36" y1="68" x2="234" y2="68"/><line x1="36" y1="90" x2="234" y2="90"/>
        <line x1="36" y1="112" x2="234" y2="112"/><line x1="36" y1="134" x2="234" y2="134"/>
        <line x1="36" y1="156" x2="234" y2="156"/>
        <line x1="69" y1="24" x2="69" y2="178"/><line x1="102" y1="24" x2="102" y2="178"/>
        <line x1="135" y1="24" x2="135" y2="178"/><line x1="168" y1="24" x2="168" y2="178"/>
        <line x1="201" y1="24" x2="201" y2="178"/><line x1="234" y1="24" x2="234" y2="178"/>
      </g>
      <line x1="36" y1="178" x2="250" y2="178" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="36" y1="178" x2="36" y2="10" stroke="#0f172a" stroke-width="1.8"/>
      <text x="10" y="14" font-family="Times New Roman, serif" font-size="11" font-weight="800" fill="#0f172a">Rₚ/Ω</text>
      <text x="234" y="198" font-family="Times New Roman, serif" font-size="11" font-weight="800" fill="#0f172a">F/N</text>
      <!-- 纵轴刻度 -->
      <g text-anchor="end" font-family="Arial, sans-serif" font-size="9.5" fill="#475569">
        <text x="31" y="28">140</text><text x="31" y="50">120</text><text x="31" y="72">100</text>
        <text x="31" y="94">80</text><text x="31" y="116">60</text><text x="31" y="138">40</text>
        <text x="31" y="160">20</text><text x="31" y="182">0</text>
      </g>
      <!-- 横轴刻度 -->
      <g text-anchor="middle" font-family="Arial, sans-serif" font-size="9" fill="#475569">
        <text x="69" y="191">150</text><text x="102" y="191">300</text><text x="135" y="191">450</text>
        <text x="168" y="191">600</text><text x="201" y="191">750</text><text x="234" y="191">900</text>
      </g>
      <!-- 直线 (0,140) -> (900,20) -->
      <line x1="36" y1="24" x2="234" y2="156" stroke="#e11d48" stroke-width="2.6"/>
      <circle cx="102" cy="68" r="3" fill="#be123c"/><circle cx="168" cy="112" r="3" fill="#be123c"/>
      <text x="135" y="210" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#334155">乙</text>
    </g>
  `);

  // Q25: 图甲实物电路 + 图乙电流表表盘（0-3A档指1.8A） + 答案连线图
  I["phy-zk26-q25"] = wrap(540, 224, `
    <rect width="540" height="224" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 图甲：实物图 -->
    <g transform="translate(14, 12)">
      <rect x="10" y="10" width="96" height="46" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
      <text x="58" y="27" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#0f172a">学生电源 12V</text>
      <circle cx="32" cy="44" r="4.5" fill="#0f172a"/><text x="32" y="47" text-anchor="middle" font-size="9" fill="#fff">-</text>
      <circle cx="62" cy="44" r="4.5" fill="#dc2626"/><text x="62" y="47" text-anchor="middle" font-size="9" fill="#fff">+</text>
      <!-- 电流表 A -->
      <rect x="184" y="10" width="68" height="46" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="218" y="34" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="800" fill="#1e3a8a">A</text>
      <text x="195" y="51" font-size="8" fill="#1e3a8a">-</text><text x="213" y="51" font-size="8" fill="#1e3a8a">0.6</text><text x="237" y="51" font-size="8" fill="#1e3a8a">3</text>
      <!-- 开关 S -->
      <rect x="14" y="84" width="54" height="28" rx="4" fill="#f1f5f9" stroke="#475569" stroke-width="1.6"/>
      <text x="41" y="102" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#334155">开关 S</text>
      <!-- 电压表 V -->
      <rect x="102" y="76" width="64" height="44" rx="6" fill="#ede9fe" stroke="#6d28d9" stroke-width="1.8"/>
      <text x="134" y="100" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="800" fill="#5b21b6">V</text>
      <text x="112" y="115" font-size="8" fill="#5b21b6">-</text><text x="131" y="115" font-size="8" fill="#5b21b6">3</text><text x="149" y="115" font-size="8" fill="#5b21b6">15</text>
      <!-- 定值电阻 R -->
      <rect x="92" y="148" width="68" height="26" rx="4" fill="#fed7aa" stroke="#9a3412" stroke-width="1.8"/>
      <text x="126" y="165" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#7c2d12">定值电阻 R</text>
      <!-- 滑动变阻器 -->
      <rect x="184" y="138" width="84" height="36" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
      <line x1="190" y1="146" x2="262" y2="146" stroke="#475569" stroke-width="2.5"/>
      <rect x="220" y="140" width="12" height="12" rx="2" fill="#dc2626"/>
      <text x="226" y="168" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="9.5" font-weight="700" fill="#334155">滑动变阻器</text>
      <!-- 已有未完导线 -->
      <path d="M 32,48 L 24,84 M 92,161 L 58,161 L 58,112 M 160,161 L 188,161" fill="none" stroke="#1e293b" stroke-width="1.8"/>
      <text x="138" y="198" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#334155">甲（待补全导线）</text>
    </g>
    <!-- 图乙：双量程电流表表盘（指在 1.8 A） -->
    <g transform="translate(306, 16)">
      <rect x="8" y="8" width="212" height="168" rx="10" fill="#ffffff" stroke="#334155" stroke-width="2"/>
      <path d="M 32,126 A 86,86 0 0 1 196,126" fill="none" stroke="#0f172a" stroke-width="2"/>
      <path d="M 46,126 A 72,72 0 0 1 182,126" fill="none" stroke="#64748b" stroke-width="1.2"/>
      <!-- 刻度文字（外圈0-3，内圈0-0.6） -->
      <text x="32" y="114" font-family="Arial, sans-serif" font-size="10" font-weight="700" fill="#0f172a">0</text>
      <text x="72" y="52" font-family="Arial, sans-serif" font-size="10" font-weight="700" fill="#0f172a">1</text>
      <text x="142" y="52" font-family="Arial, sans-serif" font-size="10" font-weight="700" fill="#0f172a">2</text>
      <text x="188" y="114" font-family="Arial, sans-serif" font-size="10" font-weight="700" fill="#0f172a">3</text>
      <text x="54" y="116" font-family="Arial, sans-serif" font-size="8.5" fill="#64748b">0</text>
      <text x="80" y="72" font-family="Arial, sans-serif" font-size="8.5" fill="#64748b">0.2</text>
      <text x="134" y="72" font-family="Arial, sans-serif" font-size="8.5" fill="#64748b">0.4</text>
      <text x="166" y="116" font-family="Arial, sans-serif" font-size="8.5" fill="#64748b">0.6</text>
      <text x="114" y="106" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="800" fill="#0369a1">A</text>
      <!-- 指针指向 1.8 A（3A档60%角度，偏右约18度） -->
      <line x1="114" y1="138" x2="142" y2="56" stroke="#dc2626" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="114" cy="138" r="5" fill="#0f172a"/>
      <!-- 底部接线柱（- 与 3A 接入） -->
      <circle cx="56" cy="158" r="7" fill="#0f172a"/><text x="56" y="162" text-anchor="middle" font-size="10" fill="#fff">-</text>
      <circle cx="114" cy="158" r="7" fill="#cbd5e1" stroke="#475569" stroke-width="1.4"/><text x="114" y="162" text-anchor="middle" font-size="8.5" fill="#0f172a">0.6</text>
      <circle cx="172" cy="158" r="7" fill="#dc2626"/><text x="172" y="162" text-anchor="middle" font-size="9.5" fill="#fff">3</text>
      <text x="114" y="196" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#334155">乙（示数 1.8 A）</text>
    </g>
  `);

  I["phy-zk26-q25-ans"] = wrap(380, 196, `
    <rect width="380" height="196" rx="14" fill="#f0fdf4" stroke="#86efac" stroke-width="1.8"/>
    <text x="190" y="22" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#166534">标准串联回路 + 电压表 0-15V 并联定值电阻 R</text>
    <path d="M 52,58 L 52,158 L 328,158 L 328,58 L 52,58" fill="none" stroke="#1e293b" stroke-width="2.2"/>
    <rect x="82" y="42" width="54" height="30" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/><text x="109" y="61" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">12V</text>
    <circle cx="190" cy="58" r="14" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><text x="190" y="63" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">A(3A)</text>
    <rect x="242" y="46" width="58" height="24" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/><text x="271" y="62" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">变阻器</text>
    <rect x="136" y="144" width="66" height="26" rx="4" fill="#fed7aa" stroke="#9a3412" stroke-width="1.8"/><text x="169" y="161" text-anchor="middle" font-size="11" font-weight="800" fill="#7c2d12">电阻 R</text>
    <rect x="248" y="146" width="46" height="22" rx="4" fill="#f1f5f9" stroke="#475569" stroke-width="1.6"/><text x="271" y="161" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">开关S</text>
    <!-- 电压表并联在 R 两端（选15V档） -->
    <path d="M 116,158 L 116,104 L 222,104 L 222,158" fill="none" stroke="#7c3aed" stroke-width="2.2"/>
    <circle cx="169" cy="104" r="16" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>
    <text x="169" y="108" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">V(15V)</text>
  `);

  // Q26: 光的反射定律实验（平面镜 M、可折光屏 abcd、法线 OO'、e/f）
  I["phy-zk26-q26"] = wrap(440, 200, `
    <rect width="440" height="200" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 水平平面镜 M -->
    <polygon points="56,162 114,132 368,132 310,162" fill="#bae6fd" stroke="#0369a1" stroke-width="2"/>
    <text x="348" y="156" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#0369a1">平面镜 M</text>
    <!-- 竖直光屏 abcd -->
    <rect x="116" y="34" width="184" height="114" fill="#ffffff" stroke="#334155" stroke-width="2"/>
    <line x1="208" y1="34" x2="208" y2="148" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3"/>
    <rect x="208" y="138" width="10" height="10" fill="none" stroke="#475569" stroke-width="1.3"/>
    <text x="108" y="36" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">d</text>
    <text x="305" y="36" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">a</text>
    <text x="108" y="152" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">c</text>
    <text x="305" y="152" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">b</text>
    <text x="208" y="26" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">O'</text>
    <text x="208" y="160" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">O</text>
    <!-- 右侧激光笔与入射/反射红光线（e -> O -> f，等高 l1=l2） -->
    <rect x="336" y="54" width="44" height="12" rx="3" transform="rotate(-32 336 54)" fill="#334155"/>
    <line x1="336" y1="62" x2="208" y2="148" stroke="#ef4444" stroke-width="2.4"/>
    <line x1="208" y1="148" x2="116" y2="86" stroke="#ef4444" stroke-width="2.4"/>
    <circle cx="300" cy="86" r="3.5" fill="#dc2626"/><text x="308" y="90" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="800" fill="#dc2626">e</text>
    <circle cx="116" cy="86" r="3.5" fill="#dc2626"/><text x="102" y="90" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="800" fill="#dc2626">f</text>
  `);

  // Q26(4): 平面镜 N 的三种放置方式（A 向外斜 \ / B 竖直 | / C 向内斜 /）
  I["phy-zk26-q26-4"] = wrap(520, 146, `
    <rect width="520" height="146" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- A: 向左外倾 \ -->
    <g transform="translate(18, 16)">
      <text x="6" y="64" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#0f172a">A.</text>
      <rect x="44" y="16" width="88" height="86" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4"/>
      <rect x="32" y="102" width="112" height="8" fill="#bae6fd" stroke="#0369a1" stroke-width="1.4"/>
      <line x1="34" y1="24" x2="46" y2="102" stroke="#0f172a" stroke-width="4"/>
      <line x1="138" y1="74" x2="88" y2="102" stroke="#ef4444" stroke-width="2"/>
      <text x="88" y="124" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10" fill="#475569">N 向外倾（&gt;90°）</text>
    </g>
    <!-- B: 竖直垂直 M（角反射器正解） -->
    <g transform="translate(186, 16)">
      <text x="6" y="64" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#0f172a">B.</text>
      <rect x="44" y="16" width="88" height="86" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4"/>
      <rect x="32" y="102" width="112" height="8" fill="#bae6fd" stroke="#0369a1" stroke-width="1.4"/>
      <line x1="44" y1="24" x2="44" y2="102" stroke="#0f172a" stroke-width="4"/>
      <line x1="138" y1="74" x2="88" y2="102" stroke="#ef4444" stroke-width="2"/>
      <text x="88" y="124" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10" font-weight="700" fill="#0369a1">N 竖直（⊥M）</text>
    </g>
    <!-- C: 向右内倾 / -->
    <g transform="translate(354, 16)">
      <text x="6" y="64" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#0f172a">C.</text>
      <rect x="44" y="16" width="88" height="86" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4"/>
      <rect x="32" y="102" width="112" height="8" fill="#bae6fd" stroke="#0369a1" stroke-width="1.4"/>
      <line x1="56" y1="24" x2="44" y2="102" stroke="#0f172a" stroke-width="4"/>
      <line x1="138" y1="74" x2="88" y2="102" stroke="#ef4444" stroke-width="2"/>
      <text x="88" y="124" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10" fill="#475569">N 向内倾（&lt;90°）</text>
    </g>
  `);

  // Q27: 杠杆平衡四联图（甲左低右高 + 乙左40cm挂1钩码/右10cm物 + 丙左30cm固定数钩码/右10cm物 + 丁40cm对齐400g质量尺）
  I["phy-zk26-q27"] = wrap(540, 250, `
    <rect width="540" height="250" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 图甲：左低右高杠杆 -->
    <g transform="translate(14, 12)">
      <rect x="0" y="0" width="248" height="106" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
      <line x1="124" y1="28" x2="124" y2="94" stroke="#64748b" stroke-width="3"/><line x1="88" y1="94" x2="160" y2="94" stroke="#475569" stroke-width="4"/>
      <g transform="translate(124,42) rotate(-8)">
        <rect x="-98" y="-6" width="196" height="12" rx="2" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>
        <circle cx="0" cy="0" r="3" fill="#0f172a"/>
        <rect x="-106" y="-4" width="6" height="8" fill="#475569"/><rect x="102" y="-4" width="6" height="8" fill="#dc2626"/>
      </g>
      <text x="124" y="20" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800" fill="#334155">图甲（右螺母已至最右，左端仍低）</text>
    </g>
    <!-- 图乙：左40cm 1个钩码，右挂待测物（可调） -->
    <g transform="translate(276, 12)">
      <rect x="0" y="0" width="248" height="106" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
      <line x1="124" y1="28" x2="124" y2="94" stroke="#64748b" stroke-width="3"/><line x1="88" y1="94" x2="160" y2="94" stroke="#475569" stroke-width="4"/>
      <rect x="28" y="34" width="192" height="10" rx="2" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.5"/>
      <circle cx="124" cy="39" r="3" fill="#0f172a"/>
      <line x1="38" y1="44" x2="38" y2="62" stroke="#334155" stroke-width="1.6"/><rect x="30" y="62" width="16" height="18" rx="2" fill="#64748b"/>
      <line x1="152" y1="44" x2="152" y2="62" stroke="#334155" stroke-width="1.6"/><rect x="142" y="62" width="20" height="22" rx="3" fill="#fed7aa" stroke="#c2410c" stroke-width="1.4"/>
      <text x="38" y="30" text-anchor="middle" font-size="8.5" fill="#0369a1">40cm</text>
      <text x="152" y="30" text-anchor="middle" font-size="8.5" fill="#c2410c">10cm</text>
      <text x="124" y="18" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800" fill="#0369a1">图乙（左定1钩码，右移待测物）</text>
    </g>
    <!-- 图丙：右10cm固定待测物，左移固定数量钩码 -->
    <g transform="translate(14, 128)">
      <rect x="0" y="0" width="248" height="108" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
      <line x1="124" y1="28" x2="124" y2="96" stroke="#64748b" stroke-width="3"/><line x1="88" y1="96" x2="160" y2="96" stroke="#475569" stroke-width="4"/>
      <rect x="28" y="34" width="192" height="10" rx="2" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
      <circle cx="124" cy="39" r="3" fill="#0f172a"/>
      <rect x="44" y="54" width="28" height="36" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="3 2"/>
      <rect x="50" y="62" width="16" height="20" rx="2" fill="#475569"/>
      <line x1="152" y1="44" x2="152" y2="62" stroke="#334155" stroke-width="1.6"/><rect x="142" y="62" width="20" height="22" rx="3" fill="#fed7aa" stroke="#c2410c" stroke-width="1.4"/>
      <text x="58" y="30" text-anchor="middle" font-size="8.5" fill="#1d4ed8">30cm</text>
      <text x="152" y="30" text-anchor="middle" font-size="8.5" fill="#c2410c">10cm</text>
      <text x="124" y="18" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800" fill="#92400e">图丙（右10cm定物，左移钩码）</text>
    </g>
    <!-- 图丁：原刻度尺（40..0）与质量刻度尺（400g..0）一一对齐 -->
    <g transform="translate(276, 128)">
      <rect x="0" y="0" width="248" height="108" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="124" y="18" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800" fill="#334155">图丁（刻度对照：40cm ↔ 400g）</text>
      <rect x="18" y="28" width="212" height="24" rx="3" fill="#ffffff" stroke="#475569" stroke-width="1.4"/>
      <g text-anchor="middle" font-family="Arial, sans-serif" font-size="9" font-weight="700" fill="#0f172a">
        <text x="36" y="44">40cm</text><text x="76" y="44">30</text><text x="116" y="44">20</text><text x="156" y="44">10</text><text x="196" y="44">0</text>
      </g>
      <rect x="18" y="64" width="212" height="26" rx="3" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
      <g text-anchor="middle" font-family="Arial, sans-serif" font-size="9" font-weight="800" fill="#065f46">
        <text x="36" y="81">400g</text><text x="76" y="81">300</text><text x="116" y="81">200</text><text x="156" y="81">100</text><text x="196" y="81">0</text>
      </g>
      <g stroke="#059669" stroke-width="1" stroke-dasharray="2 2">
        <line x1="36" y1="52" x2="36" y2="64"/><line x1="76" y1="52" x2="76" y2="64"/>
        <line x1="116" y1="52" x2="116" y2="64"/><line x1="156" y1="52" x2="156" y2="64"/><line x1="196" y1="52" x2="196" y2="64"/>
      </g>
    </g>
  `);
})();