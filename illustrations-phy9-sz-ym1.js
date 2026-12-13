/**
 * 泉城学库 PRO · 2026年4月济南市市中区中考一模物理真题 1:1 全彩护眼矢量图示库（24幅）
 * 涵盖武BOT机器人、伽利略小球温度计、单杠杠杆、弹簧测力计F-ΔL曲线、并联报警电路、照度曲线、光具座与螺线管磁场
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function wrap(w, h, inner) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="2026.4市中一模物理1:1矢量图">${inner}</svg>`;
  }

  // Q2: 春晚《武 BOT》人形机器人
  I["phy9-sz1-q2"] = wrap(300, 170, `
    <rect width="300" height="170" rx="14" fill="#0f172a"/>
    <circle cx="150" cy="46" r="16" fill="#e2e8f0" stroke="#38bdf8" stroke-width="2"/>
    <rect x="140" y="42" width="20" height="6" rx="2" fill="#38bdf8"/>
    <rect x="128" y="66" width="44" height="44" rx="8" fill="#ef4444" stroke="#fca5a5" stroke-width="1.8"/>
    <line x1="128" y1="78" x2="90" y2="62" stroke="#cbd5e1" stroke-width="7" stroke-linecap="round"/>
    <line x1="172" y1="78" x2="212" y2="56" stroke="#cbd5e1" stroke-width="7" stroke-linecap="round"/>
    <line x1="140" y1="110" x2="128" y2="144" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/>
    <line x1="160" y1="110" x2="196" y2="124" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/>
    <text x="150" y="162" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#fde047">2026 春晚《武 BOT》· 半导体主控芯片</text>
  `);

  // Q5: 平面镜成像（甲正常、乙蜡烛A移至镜面侧前方）
  I["phy9-sz1-q5"] = wrap(480, 175, `
    <rect width="480" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="12" y="12" width="222" height="151" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="120" y="34" width="8" height="92" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
    <rect x="64" y="84" width="12" height="42" fill="#fb7185"/><path d="M 70,82 Q 65,70 70,60 Q 75,70 70,82 Z" fill="#facc15"/>
    <text x="70" y="142" text-anchor="middle" font-size="11" font-weight="800">A</text>
    <rect x="172" y="84" width="12" height="42" fill="#fda4af" stroke-dasharray="3 2" stroke="#be123c"/>
    <text x="178" y="142" text-anchor="middle" font-size="11" font-weight="800">B</text>
    <text x="123" y="156" text-anchor="middle" font-size="11.5" font-weight="800">甲 · 正常对正</text>

    <rect x="246" y="12" width="222" height="151" rx="10" fill="#f0f9ff" stroke="#bae6fd"/>
    <rect x="330" y="34" width="8" height="72" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
    <line x1="334" y1="106" x2="334" y2="144" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="4 3"/>
    <rect x="278" y="100" width="12" height="36" fill="#fb7185"/><path d="M 284,98 Q 279,88 284,80 Q 289,88 284,98 Z" fill="#facc15"/>
    <text x="284" y="150" text-anchor="middle" font-size="11" font-weight="800">A(侧前方)</text>
    <text x="357" y="156" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">乙 · 仍可完整成像</text>
  `);

  // Q6: 单杠支架支持力 F 与距离 s
  I["phy9-sz1-q6"] = wrap(360, 185, `
    <rect width="360" height="185" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <line x1="36" y1="164" x2="324" y2="164" stroke="#475569" stroke-width="2.4"/>
    <rect x="60" y="54" width="10" height="110" fill="#64748b"/>
    <rect x="290" y="54" width="10" height="110" fill="#64748b"/>
    <rect x="54" y="48" width="252" height="10" rx="3" fill="#334155"/>
    <text x="98" y="40" font-size="11" font-weight="800" fill="#334155">横梁</text>
    <!-- 小田双手吊杠向右移动 -->
    <circle cx="196" cy="86" r="10" fill="#fed7aa" stroke="#9a3412"/>
    <path d="M 184,58 L 190,78 M 208,58 L 202,78" stroke="#2563eb" stroke-width="3.2"/>
    <rect x="188" y="96" width="16" height="30" rx="4" fill="#3b82f6"/>
    <!-- 距离 s 标注与右支架支持力 F 箭头 -->
    <line x1="208" y1="32" x2="292" y2="32" stroke="#0284c7" stroke-width="2"/>
    <text x="250" y="25" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="800" font-style="italic" fill="#0369a1">s (减小)</text>
    <path d="M 295,104 L 295,62 M 289,70 L 295,62 L 301,70" fill="none" stroke="#dc2626" stroke-width="2.8"/>
    <text x="312" y="84" font-family="Times New Roman, serif" font-size="15" font-weight="900" font-style="italic" fill="#dc2626">F</text>
  `);

  // Q7: 安全用电四联图
  I["phy9-sz1-q7"] = wrap(620, 150, `
    <rect width="620" height="150" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="10" y="10" width="144" height="130" rx="10" fill="#f0f9ff" stroke="#bae6fd"/>
    <rect x="34" y="64" width="90" height="14" rx="4" fill="#f59e0b" stroke="#92400e"/>
    <rect x="124" y="66" width="14" height="10" fill="#cbd5e1"/><circle cx="131" cy="71" r="6" fill="none" stroke="#dc2626" stroke-width="1.8"/>
    <text x="82" y="128" text-anchor="middle" font-size="11" font-weight="800">甲 · 手触笔尾金属体</text>

    <rect x="162" y="10" width="144" height="130" rx="10" fill="#ecfdf5" stroke="#a7f3d0"/>
    <rect x="196" y="34" width="76" height="66" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
    <rect x="220" y="54" width="28" height="16" rx="2" fill="#2563eb"/>
    <text x="234" y="128" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">乙 · 空气开关跳闸</text>

    <rect x="314" y="10" width="144" height="130" rx="10" fill="#fffbeb" stroke="#fde68a"/>
    <rect x="334" y="74" width="104" height="24" rx="4" fill="#ffffff" stroke="#475569" stroke-width="1.6"/>
    <rect x="374" y="42" width="24" height="32" rx="3" fill="#334155"/>
    <text x="386" y="128" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">丙 · 充电器长期不拔</text>

    <rect x="466" y="10" width="144" height="130" rx="10" fill="#fef2f2" stroke="#fecaca"/>
    <line x1="476" y1="42" x2="600" y2="42" stroke="#334155" stroke-width="2"/><line x1="476" y1="54" x2="600" y2="54" stroke="#334155" stroke-width="2"/>
    <polygon points="538,56 552,72 538,88 524,72" fill="#ef4444"/>
    <text x="538" y="128" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">丁 · 高压线下放风筝</text>
  `);

  // Q8: 智能快递分拣机器人托盘倾斜下滑
  I["phy9-sz1-q8"] = wrap(320, 175, `
    <rect width="320" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <line x1="20" y1="152" x2="300" y2="152" stroke="#475569" stroke-width="2"/>
    <rect x="92" y="110" width="120" height="32" rx="8" fill="#fb923c" stroke="#c2410c" stroke-width="2"/>
    <circle cx="116" cy="146" r="8" fill="#1e293b"/><circle cx="188" cy="146" r="8" fill="#1e293b"/>
    <!-- 倾斜托盘与滑落快递箱 -->
    <line x1="92" y1="98" x2="216" y2="58" stroke="#334155" stroke-width="5"/>
    <rect x="130" y="42" width="44" height="30" rx="3" transform="rotate(-18 152 57)" fill="#fde68a" stroke="#92400e" stroke-width="1.8"/>
    <path d="M 152,58 L 152,96 M 147,88 L 152,96 L 157,88" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <text x="164" y="92" font-size="12" font-weight="900" fill="#dc2626">G 做功</text>
  `);

  // Q9: 探究电磁感应装置（U形磁体 + 导体AB + 灵敏电流计G）
  I["phy9-sz1-q9"] = wrap(360, 185, `
    <rect width="360" height="185" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 蹄形磁体 -->
    <rect x="44" y="114" width="94" height="24" rx="4" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.8"/>
    <rect x="44" y="64" width="94" height="24" rx="4" fill="#ef4444" stroke="#b91c1c" stroke-width="1.8"/>
    <rect x="44" y="64" width="22" height="74" fill="#94a3b8"/>
    <text x="122" y="80" font-size="12" font-weight="900" fill="#ffffff">N</text>
    <text x="122" y="130" font-size="12" font-weight="900" fill="#ffffff">S</text>
    <!-- 导体棒 AB -->
    <line x1="82" y1="100" x2="144" y2="100" stroke="#b45309" stroke-width="5" stroke-linecap="round"/>
    <text x="74" y="104" font-size="12" font-weight="800">A</text><text x="150" y="104" font-size="12" font-weight="800">B</text>
    <!-- 灵敏电流计 G 与开关 -->
    <circle cx="268" cy="78" r="26" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.2"/>
    <text x="268" y="84" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="900" fill="#15803d">G</text>
    <polyline points="144,100 206,100 206,78 242,78" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <polyline points="82,100 82,158 268,158 268,104" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <text x="180" y="176" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">9 题图</text>
  `);

  // Q10: 伽利略小球“温度计”（25℃时 ①②漂浮、③悬浮、④⑤沉底）
  I["phy9-sz1-q10"] = wrap(280, 225, `
    <rect width="280" height="225" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="66" y="20" width="148" height="178" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="2.4"/>
    <rect x="68" y="48" width="144" height="148" fill="#bae6fd" fill-opacity="0.58"/>
    <!-- ① ② 漂浮 -->
    <circle cx="106" cy="54" r="15" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8"/><text x="106" y="59" text-anchor="middle" font-size="13" font-weight="900">①</text>
    <circle cx="144" cy="58" r="15" fill="#fed7aa" stroke="#c2410c" stroke-width="1.8"/><text x="144" y="63" text-anchor="middle" font-size="13" font-weight="900">②</text>
    <!-- ③ 悬浮（当前25℃） -->
    <circle cx="158" cy="116" r="15" fill="#4ade80" stroke="#15803d" stroke-width="2"/><text x="158" y="121" text-anchor="middle" font-size="13" font-weight="900">③</text>
    <text x="226" y="120" font-size="11" font-weight="800" fill="#15803d">25℃悬浮</text>
    <!-- ④ ⑤ 沉底 -->
    <circle cx="122" cy="180" r="15" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.8"/><text x="122" y="185" text-anchor="middle" font-size="13" font-weight="900">④</text>
    <circle cx="164" cy="180" r="15" fill="#c4b5fd" stroke="#6d28d9" stroke-width="1.8"/><text x="164" y="185" text-anchor="middle" font-size="13" font-weight="900">⑤</text>
    <text x="140" y="216" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">密闭小球温度计（温升液密降）</text>
  `);

  // Q11: 长征十号载人火箭升空
  I["phy9-sz1-q11"] = wrap(280, 175, `
    <rect width="280" height="175" rx="14" fill="#0f172a"/>
    <rect x="130" y="34" width="20" height="74" rx="4" fill="#f8fafc" stroke="#94a3b8"/>
    <polygon points="130,34 140,14 150,34" fill="#ef4444"/>
    <path d="M 132,108 Q 140,154 148,108 Z" fill="#facc15"/>
    <circle cx="114" cy="136" r="18" fill="#e2e8f0" opacity="0.72"/><circle cx="166" cy="136" r="18" fill="#e2e8f0" opacity="0.72"/>
    <text x="140" y="166" text-anchor="middle" font-size="11" font-weight="800" fill="#fef08a">长征十号 + 梦舟飞船加速升空</text>
  `);

  // Q12: 海洋“枪虾”大螯闭合喷射高速水流
  I["phy9-sz1-q12"] = wrap(310, 165, `
    <rect width="310" height="165" rx="14" fill="#e0f2fe" stroke="#bae6fd" stroke-width="1.4"/>
    <ellipse cx="186" cy="88" rx="52" ry="22" fill="#fb923c" stroke="#c2410c" stroke-width="2"/>
    <ellipse cx="106" cy="72" rx="34" ry="18" fill="#f97316" stroke="#9a3412" stroke-width="2"/>
    <circle cx="52" cy="72" r="14" fill="#fef08a" stroke="#ef4444" stroke-width="2" stroke-dasharray="3 2"/>
    <text x="155" y="148" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">枪虾喷射高速水流</text>
  `);

  // Q13: 弹簧拉力 F - 伸长图像 + A/B 测力计
  I["phy9-sz1-q13"] = wrap(600, 210, `
    <rect width="600" height="210" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 左图：F - 伸长 曲线 -->
    <rect x="12" y="12" width="332" height="186" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
    <line x1="56" y1="162" x2="324" y2="162" stroke="#0f172a" stroke-width="2"/>
    <line x1="56" y1="162" x2="56" y2="24" stroke="#0f172a" stroke-width="2"/>
    <text x="40" y="30" font-size="11" font-weight="800">F/N</text>
    <text x="292" y="182" font-size="11" font-weight="800">伸长/cm</text>
    <g font-size="10" fill="#334155" text-anchor="end">
      <text x="48" y="166">0</text><text x="48" y="136">5</text><text x="48" y="106">10</text>
      <text x="48" y="76">15</text><text x="48" y="46">20</text>
    </g>
    <g font-size="10" fill="#334155" text-anchor="middle">
      <text x="116" y="176">5</text><text x="176" y="176">10</text><text x="236" y="176">15</text><text x="296" y="176">20</text>
    </g>
    <!-- 曲线 B: (0,0)→(15,15)直线，后陡升至(16,20) -->
    <path d="M 56,162 L 236,72 Q 246,56 248,42" fill="none" stroke="#dc2626" stroke-width="2.6"/>
    <text x="256" y="46" font-size="13" font-weight="900" fill="#dc2626">B (0~15N)</text>
    <!-- 曲线 A: (0,0)→(20,10)直线，后上弯 -->
    <path d="M 56,162 L 296,102 Q 312,92 322,74" fill="none" stroke="#2563eb" stroke-width="2.6"/>
    <text x="290" y="92" font-size="13" font-weight="900" fill="#1d4ed8">A (0~10N)</text>
    <line x1="56" y1="102" x2="296" y2="102" stroke="#94a3b8" stroke-dasharray="3 2"/>
    <line x1="296" y1="102" x2="296" y2="162" stroke="#94a3b8" stroke-dasharray="3 2"/>
    <line x1="56" y1="72" x2="236" y2="72" stroke="#94a3b8" stroke-dasharray="3 2"/>
    <line x1="236" y1="72" x2="236" y2="162" stroke="#94a3b8" stroke-dasharray="3 2"/>

    <!-- 右图：等长外形 A/B 测力计 -->
    <rect x="358" y="12" width="230" height="186" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="404" y="42" width="44" height="106" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
    <text x="426" y="168" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">A 测力计</text>
    <rect x="498" y="42" width="44" height="106" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
    <text x="520" y="168" text-anchor="middle" font-size="12" font-weight="800" fill="#b91c1c">B 测力计</text>
    <text x="473" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">外壳长度相同</text>
  `);

  // Q14: 跨学科实践四联图
  I["phy9-sz1-q14"] = wrap(620, 155, `
    <rect width="620" height="155" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="10" y="10" width="144" height="135" rx="10" fill="#f0f9ff" stroke="#bae6fd"/>
    <rect x="26" y="64" width="46" height="16" fill="#dbeafe" stroke="#0284c7"/><rect x="82" y="62" width="52" height="20" fill="#e2e8f0" stroke="#334155"/>
    <text x="82" y="130" text-anchor="middle" font-size="11" font-weight="800">甲 · 注射器测大气压</text>

    <rect x="162" y="10" width="144" height="135" rx="10" fill="#fef2f2" stroke="#fecaca"/>
    <path d="M 192,94 L 192,46 L 276,46 L 276,94" fill="none" stroke="#475569" stroke-width="3"/>
    <line x1="192" y1="46" x2="276" y2="46" stroke="#dc2626" stroke-width="3"/>
    <text x="234" y="130" text-anchor="middle" font-size="11" font-weight="800">乙 · 电热切割丝</text>

    <rect x="314" y="10" width="144" height="135" rx="10" fill="#fffbeb" stroke="#fde68a"/>
    <rect x="352" y="54" width="68" height="36" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
    <path d="M 386,112 Q 378,96 386,90 Q 394,96 386,112 Z" fill="#f97316"/>
    <text x="386" y="130" text-anchor="middle" font-size="11" font-weight="800">丙 · 纸锅烧水</text>

    <rect x="466" y="10" width="144" height="135" rx="10" fill="#ecfdf5" stroke="#a7f3d0"/>
    <ellipse cx="538" cy="88" rx="28" ry="20" fill="#facc15" stroke="#ca8a04" stroke-width="1.8"/>
    <rect x="524" y="52" width="6" height="26" fill="#64748b"/><rect x="546" y="52" width="6" height="26" fill="#ea580c"/>
    <text x="538" y="130" text-anchor="middle" font-size="11" font-weight="800">丁 · 菠萝水果电池</text>
  `);

  // Q15: 花卉土壤干燥度自动报警并联电路
  I["phy9-sz1-q15"] = wrap(360, 200, `
    <rect width="360" height="200" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="54" y="34" width="252" height="136" fill="none" stroke="#0f172a" stroke-width="2.2"/>
    <line x1="54" y1="102" x2="306" y2="102" stroke="#0f172a" stroke-width="2.2"/>
    <!-- 顶干路：电源 + S -->
    <rect x="116" y="22" width="22" height="24" fill="#fffdf9"/>
    <line x1="122" y1="22" x2="122" y2="46" stroke="#0f172a" stroke-width="2.2"/><line x1="132" y1="28" x2="132" y2="40" stroke="#0f172a" stroke-width="3.6"/>
    <text x="234" y="26" font-size="13" font-weight="800">S</text>
    <!-- 右干路：电流表 A1 -->
    <circle cx="306" cy="70" r="15" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
    <text x="306" y="75" text-anchor="middle" font-size="12" font-weight="900" fill="#15803d">A₁</text>
    <!-- 中支路：电阻箱 R0 + A2 -->
    <rect x="98" y="92" width="56" height="20" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
    <text x="126" y="84" text-anchor="middle" font-size="12" font-weight="800">R₀</text>
    <circle cx="222" cy="102" r="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <text x="222" y="107" text-anchor="middle" font-size="12" font-weight="900" fill="#0369a1">A₂</text>
    <!-- 底支路：湿敏电阻 R -->
    <rect x="148" y="160" width="64" height="20" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
    <text x="180" y="152" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">湿敏电阻 R</text>
  `);

  // Q17: 砝码 50g + 10g 与游码 4.2g
  I["phy9-sz1-q17"] = wrap(340, 150, `
    <rect width="340" height="150" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="92" y="22" width="44" height="42" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/><text x="114" y="48" text-anchor="middle" font-size="13" font-weight="900">50g</text>
    <rect x="164" y="34" width="34" height="30" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/><text x="181" y="54" text-anchor="middle" font-size="12" font-weight="900">10g</text>
    <!-- 0~5g 标尺与游码(左端对齐 4.2g) -->
    <rect x="34" y="92" width="272" height="34" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
    <g font-size="11" font-weight="800" fill="#78350f" text-anchor="middle">
      <text x="48" y="120">0</text><text x="98" y="120">1</text><text x="148" y="120">2</text>
      <text x="198" y="120">3</text><text x="248" y="120">4</text><text x="298" y="120">5g</text>
    </g>
    <!-- 4.2g = 248 + 10 = 258 -->
    <rect x="258" y="80" width="16" height="18" rx="2" fill="#dc2626"/>
    <text x="266" y="74" text-anchor="middle" font-size="11" font-weight="900" fill="#dc2626">4.2g</text>
  `);

  // Q18: 6.5t 巨型冰壶滑行撞车
  I["phy9-sz1-q18"] = wrap(320, 150, `
    <rect width="320" height="150" rx="14" fill="#e0f2fe" stroke="#bae6fd" stroke-width="1.4"/>
    <line x1="16" y1="120" x2="304" y2="120" stroke="#0284c7" stroke-width="2.4"/>
    <rect x="36" y="76" width="84" height="36" rx="8" fill="#334155"/><circle cx="56" cy="116" r="8" fill="#0f172a"/><circle cx="102" cy="116" r="8" fill="#0f172a"/>
    <ellipse cx="228" cy="96" rx="42" ry="22" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
    <path d="M 212,74 L 220,62 L 246,62" fill="none" stroke="#dc2626" stroke-width="4"/>
    <path d="M 180,96 L 142,96 M 150,91 L 142,96 L 150,101" fill="none" stroke="#dc2626" stroke-width="2.4"/>
    <text x="160" y="140" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">6.5t 巨型冰壶（质量大惯性大、动能极大）</text>
  `);

  // Q19: 三管连体连通器花瓶
  I["phy9-sz1-q19"] = wrap(280, 165, `
    <rect width="280" height="165" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="64" y="64" width="28" height="72" fill="#bae6fd" opacity="0.65" stroke="#0284c7" stroke-width="2"/>
    <rect x="126" y="34" width="28" height="102" fill="#bae6fd" opacity="0.65" stroke="#0284c7" stroke-width="2"/>
    <rect x="188" y="50" width="28" height="86" fill="#bae6fd" opacity="0.65" stroke="#0284c7" stroke-width="2"/>
    <rect x="64" y="124" width="152" height="16" fill="#7dd3fc" stroke="#0284c7" stroke-width="2"/>
    <line x1="50" y1="92" x2="230" y2="92" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4 3"/>
    <text x="140" y="156" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">三管连通器：静止液面总相平</text>
  `);

  // Q20: 露珠重力示意图（原题图 + 竖直向下 G 答图）
  function q20Dew(ans) {
    return wrap(280, 185, `
      <rect width="280" height="185" rx="14" fill="#f0fdf4" stroke="#bbf7d0" stroke-width="1.4"/>
      <path d="M 244,34 Q 164,46 84,114 Q 154,118 244,34 Z" fill="#4ade80" stroke="#15803d" stroke-width="2"/>
      <circle cx="116" cy="108" r="14" fill="#bae6fd" fill-opacity="0.85" stroke="#0284c7" stroke-width="1.8"/>
      <circle cx="116" cy="108" r="2.8" fill="#0f172a"/><text x="102" y="102" font-size="12" font-weight="900">O</text>
      ${ans ? `
        <line x1="116" y1="108" x2="116" y2="168" stroke="#dc2626" stroke-width="2.8"/>
        <polygon points="116,174 110,162 122,162" fill="#dc2626"/>
        <text x="128" y="164" font-family="Times New Roman, serif" font-size="16" font-weight="900" font-style="italic" fill="#dc2626">G</text>
      ` : ``}
    `);
  }
  I["phy9-sz1-q20"] = q20Dew(false);
  I["phy9-sz1-q20-ans"] = q20Dew(true);

  // Q21-ans: 电子立定跳远报警电路（S1 并联短接电铃）
  I["phy9-sz1-q21-ans"] = wrap(350, 185, `
    <rect width="350" height="185" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="52" y="34" width="246" height="114" fill="none" stroke="#0f172a" stroke-width="2.2"/>
    <!-- 顶边电源 + 干路 S -->
    <rect x="114" y="22" width="22" height="24" fill="#fffdf9"/>
    <line x1="120" y1="22" x2="120" y2="46" stroke="#0f172a" stroke-width="2.2"/><line x1="130" y1="28" x2="130" y2="40" stroke="#0f172a" stroke-width="3.6"/>
    <rect x="204" y="24" width="32" height="20" fill="#fffdf9"/>
    <line x1="206" y1="34" x2="230" y2="20" stroke="#dc2626" stroke-width="2.2"/><text x="220" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">S</text>
    <!-- 底边：保护电阻 R 串联 电铃；S1 并联短接电铃 -->
    <rect x="82" y="138" width="52" height="20" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
    <text x="108" y="172" text-anchor="middle" font-size="12" font-weight="800">R(保护)</text>
    <circle cx="222" cy="148" r="14" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
    <text x="222" y="152" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d4ed8">电铃</text>
    <polyline points="172,148 172,96 272,96 272,148" fill="none" stroke="#dc2626" stroke-width="2"/>
    <rect x="206" y="86" width="32" height="20" fill="#fffdf9"/>
    <line x1="208" y1="96" x2="232" y2="82" stroke="#dc2626" stroke-width="2.2"/>
    <text x="222" y="78" text-anchor="middle" font-size="12" font-weight="900" fill="#dc2626">S₁(短接报警)</text>
  `);

  // Q22: 趵突泉“福禄瓶”葫芦状大碗茶
  I["phy9-sz1-q22"] = wrap(260, 175, `
    <rect width="260" height="175" rx="14" fill="#fffbeb" stroke="#fde68a" stroke-width="1.4"/>
    <ellipse cx="130" cy="64" rx="26" ry="24" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <ellipse cx="130" cy="116" rx="44" ry="34" fill="#fcd34d" stroke="#b45309" stroke-width="2"/>
    <line x1="90" y1="150" x2="170" y2="150" stroke="#78350f" stroke-width="3"/>
    <line x1="192" y1="54" x2="192" y2="150" stroke="#dc2626" stroke-width="1.8"/>
    <text x="224" y="106" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">h = 20cm</text>
    <text x="130" y="168" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">福禄瓶（S=3×10⁻³m², G=4N）</text>
  `);

  // Q24: 照度测量电路（甲）+ R2 照度曲线（乙：(7, 15kΩ)）
  I["phy9-sz1-q24"] = wrap(600, 210, `
    <rect width="600" height="210" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="12" y="12" width="260" height="186" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="46" y="42" width="194" height="114" fill="none" stroke="#0f172a" stroke-width="2"/>
    <rect x="36" y="76" width="20" height="44" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
    <text x="24" y="102" font-size="12" font-weight="800" fill="#1d4ed8">R₂</text>
    <rect x="114" y="32" width="58" height="20" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
    <text x="143" y="24" text-anchor="middle" font-size="12" font-weight="800">R₁(电阻箱)</text>
    <polyline points="104,42 104,96 184,96 184,42" fill="none" stroke="#0284c7" stroke-width="1.8"/>
    <circle cx="144" cy="96" r="14" fill="#ffffff" stroke="#0284c7" stroke-width="2"/><text x="144" y="101" text-anchor="middle" font-size="13" font-weight="900" fill="#0284c7">V</text>
    <text x="144" y="176" text-anchor="middle" font-size="11.5" font-weight="800">甲 · 电源 4.8V，V 测 R₁</text>

    <!-- 乙：R2-照度 曲线 -->
    <rect x="284" y="12" width="304" height="186" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
    <line x1="330" y1="164" x2="566" y2="164" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="330" y1="164" x2="330" y2="26" stroke="#0f172a" stroke-width="1.8"/>
    <text x="314" y="32" font-size="10.5" font-weight="800">R₂/kΩ</text>
    <text x="530" y="182" font-size="10.5" font-weight="800">照度/Lux</text>
    <g font-size="9.5" fill="#334155" text-anchor="end">
      <text x="322" y="168">0</text><text x="322" y="134">20</text><text x="322" y="100">40</text>
      <text x="322" y="66">60</text><text x="322" y="34">80</text>
    </g>
    <g font-size="9.5" fill="#334155" text-anchor="middle">
      <text x="358" y="176">1</text><text x="414" y="176">3</text><text x="470" y="176">5</text>
      <text x="526" y="176" fill="#dc2626" font-weight="900">7</text><text x="554" y="176">8</text>
    </g>
    <path d="M 358,39 Q 414,96 470,122 T 526,139 T 554,144" fill="none" stroke="#2563eb" stroke-width="2.6"/>
    <circle cx="526" cy="139" r="4" fill="#dc2626"/>
    <line x1="330" y1="139" x2="526" y2="139" stroke="#dc2626" stroke-dasharray="3 2"/>
    <line x1="526" y1="139" x2="526" y2="164" stroke="#dc2626" stroke-dasharray="3 2"/>
    <text x="520" y="128" text-anchor="end" font-size="10.5" font-weight="900" fill="#dc2626">(7Lux, 15kΩ)</text>
  `);

  // Q25: 凸透镜测焦距 A/B/C/D + 光具座（30cm蜡烛、60cm透镜、75cm光屏）
  I["phy9-sz1-q25"] = wrap(620, 195, `
    <rect width="620" height="195" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="12" y="12" width="268" height="171" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="146" y="30" text-anchor="middle" font-size="11.5" font-weight="800">甲（测焦距实验方案）</text>
    <!-- A(正对) / D(同斜平行主光轴) -->
    <line x1="28" y1="88" x2="128" y2="88" stroke="#94a3b8" stroke-dasharray="3 2"/><ellipse cx="96" cy="88" rx="6" ry="26" fill="#bae6fd" stroke="#0284c7"/>
    <line x1="30" y1="74" x2="96" y2="74" stroke="#dc2626" stroke-width="1.8"/><line x1="30" y1="102" x2="96" y2="102" stroke="#dc2626" stroke-width="1.8"/>
    <text x="80" y="138" text-anchor="middle" font-size="12" font-weight="800" fill="#1e293b">A</text>
    <g transform="rotate(20 210 88)">
      <line x1="158" y1="88" x2="254" y2="88" stroke="#94a3b8" stroke-dasharray="3 2"/><ellipse cx="220" cy="88" rx="6" ry="26" fill="#bae6fd" stroke="#0284c7"/>
      <line x1="160" y1="74" x2="220" y2="74" stroke="#dc2626" stroke-width="1.8"/><line x1="160" y1="102" x2="220" y2="102" stroke="#dc2626" stroke-width="1.8"/>
    </g>
    <text x="210" y="138" text-anchor="middle" font-size="12" font-weight="800" fill="#1e293b">D</text>

    <!-- 乙：光具座 30cm / 60cm / 75cm -->
    <rect x="292" y="12" width="316" height="171" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
    <rect x="312" y="132" width="276" height="14" rx="2" fill="#fef3c7" stroke="#b45309"/>
    <g font-size="9.5" font-weight="800" fill="#78350f" text-anchor="middle">
      <text x="394" y="160">30cm</text><text x="476" y="160">60cm</text><text x="518" y="160">75cm</text>
    </g>
    <rect x="390" y="90" width="8" height="42" fill="#fb7185"/><path d="M 394,88 Q 389,76 394,68 Q 399,76 394,88 Z" fill="#facc15"/>
    <ellipse cx="476" cy="92" rx="7" ry="34" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
    <rect x="514" y="64" width="8" height="68" fill="#cbd5e1" stroke="#334155"/>
    <text x="450" y="34" text-anchor="middle" font-size="12" font-weight="800">乙</text>
  `);

  // Q26: 滑动摩擦力传感器装置（甲）+ 喷雾次数 f 曲线（乙：A→B→C→D）
  I["phy9-sz1-q26"] = wrap(600, 195, `
    <rect width="600" height="195" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 甲：地板砖 + 金属块 + 力传感器 -->
    <rect x="12" y="12" width="276" height="171" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="24" y1="142" x2="274" y2="142" stroke="#334155" stroke-width="2.4"/>
    <rect x="78" y="124" width="166" height="18" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>
    <text x="160" y="137" text-anchor="middle" font-size="11" font-weight="800">地板砖</text>
    <rect x="124" y="88" width="58" height="36" rx="3" fill="#94a3b8" stroke="#334155" stroke-width="1.8"/>
    <text x="153" y="110" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">金属块</text>
    <rect x="28" y="92" width="44" height="28" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
    <text x="50" y="110" text-anchor="middle" font-size="10" font-weight="800" fill="#1d4ed8">传感器</text>
    <line x1="72" y1="106" x2="124" y2="106" stroke="#dc2626" stroke-width="2.2"/>
    <text x="150" y="172" text-anchor="middle" font-size="11.5" font-weight="800">甲 · 二力平衡测摩擦力</text>

    <!-- 乙：f - 喷雾次数（A(0,0.6) → B(3,1.7) → C(5.5,0.6) → D(10,0.35)） -->
    <rect x="300" y="12" width="288" height="171" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
    <line x1="342" y1="150" x2="568" y2="150" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="342" y1="150" x2="342" y2="26" stroke="#0f172a" stroke-width="1.8"/>
    <text x="328" y="32" font-size="10.5" font-weight="800">f/N</text><text x="540" y="168" font-size="10.5" font-weight="800">次数</text>
    <polyline points="342,114 402,48 452,114 486,129 552,129" fill="none" stroke="#2563eb" stroke-width="2.6"/>
    <line x1="342" y1="114" x2="552" y2="114" stroke="#dc2626" stroke-dasharray="4 3"/>
    <g font-size="11.5" font-weight="900">
      <text x="330" y="116" text-anchor="end">A</text><text x="402" y="42" text-anchor="middle">B</text>
      <text x="458" y="108">C</text><text x="556" y="128" fill="#dc2626">D</text>
    </g>
    <text x="444" y="174" text-anchor="middle" font-size="11.5" font-weight="800">乙 · CD 段小于干燥(0.6N)</text>
  `);

  // Q27: 通电螺线管与周围 8 个小磁针（A 正上、B 正下）
  I["phy9-sz1-q27"] = wrap(440, 185, `
    <rect width="440" height="185" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="130" y="72" width="180" height="40" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
    <g stroke="#d97706" stroke-width="3">
      <line x1="150" y1="70" x2="150" y2="114"/><line x1="176" y1="70" x2="176" y2="114"/>
      <line x1="202" y1="70" x2="202" y2="114"/><line x1="228" y1="70" x2="228" y2="114"/>
      <line x1="254" y1="70" x2="254" y2="114"/><line x1="280" y1="70" x2="280" y2="114"/>
    </g>
    <!-- 8个小磁针：A正上、B正下（黑N向左） -->
    <polygon points="200,40 220,34 220,46" fill="#0f172a"/><polygon points="240,40 220,34 220,46" fill="#ffffff" stroke="#0f172a"/>
    <text x="220" y="26" text-anchor="middle" font-size="12" font-weight="900" fill="#dc2626">A</text>
    <polygon points="200,144 220,138 220,150" fill="#0f172a"/><polygon points="240,144 220,138 220,150" fill="#ffffff" stroke="#0f172a"/>
    <text x="220" y="168" text-anchor="middle" font-size="12" font-weight="900" fill="#dc2626">B</text>
    <!-- 左右轴线磁针（黑N向右） -->
    <polygon points="96,92 76,86 76,98" fill="#0f172a"/><polygon points="56,92 76,86 76,98" fill="#ffffff" stroke="#0f172a"/>
    <polygon points="384,92 364,86 364,98" fill="#0f172a"/><polygon points="344,92 364,86 364,98" fill="#ffffff" stroke="#0f172a"/>
    <text x="142" y="96" font-size="12" font-weight="900" fill="#2563eb">S</text>
    <text x="292" y="96" font-size="12" font-weight="900" fill="#dc2626">N</text>
  `);
})();