/**
 * 泉城学库 PRO · 2026年5月济南市历下区中考三模物理真题 1:1 全彩护眼矢量图示库（24幅）
 * 严格 1:1 复原全部家庭电路、双浸没浮力、柱形容器互换液体、射灯折反射、智能门锁、伏安法改线与U-I反曲线、9等分浮力与V排图
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function wrap(w, h, inner) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="2026.5历下三模物理1:1矢量图">${inner}</svg>`;
  }

  // Q3: 物理《知识图谱》与球类质量对比
  I["phy9-lx3-q3"] = wrap(340, 145, `
    <rect width="340" height="145" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="28" y="24" width="76" height="96" rx="6" fill="#1e3a8a" stroke="#0f172a" stroke-width="2"/>
    <text x="66" y="66" text-anchor="middle" font-size="12" font-weight="800" fill="#fef08a">物理</text>
    <text x="66" y="86" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">知识图谱</text>
    <text x="128" y="76" font-size="16" font-weight="900" fill="#64748b">≈</text>
    <circle cx="172" cy="72" r="10" fill="#fef08a" stroke="#ca8a04"/><text x="172" y="106" text-anchor="middle" font-size="10">乒乓</text>
    <circle cx="226" cy="72" r="24" fill="#ffffff" stroke="#0284c7" stroke-width="2.2"/>
    <path d="M 206,62 Q 226,72 246,62 M 226,48 L 226,96" fill="none" stroke="#0284c7" stroke-width="1.5"/>
    <text x="226" y="114" text-anchor="middle" font-size="11" font-weight="900" fill="#0369a1">排球(~270g)</text>
    <circle cx="294" cy="72" r="20" fill="#475569" stroke="#0f172a"/><text x="294" y="114" text-anchor="middle" font-size="10">铅球(4kg)</text>
  `);

  // Q6: 密封盒浓盐酸扩散使纸花 ①② 变红
  I["phy9-lx3-q6"] = wrap(320, 175, `
    <rect width="320" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="44" y="22" width="232" height="128" rx="6" fill="#f8fafc" stroke="#334155" stroke-width="2.4"/>
    <!-- 左下浓盐酸 -->
    <rect x="64" y="96" width="54" height="46" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
    <rect x="66" y="114" width="50" height="26" fill="#bae6fd"/>
    <text x="91" y="132" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">浓盐酸</text>
    <!-- 扩散分子虚线箭头 -->
    <path d="M 106,96 Q 168,62 222,52 M 118,112 Q 174,114 222,114" fill="none" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="4 3"/>
    <!-- 右上①、右下② 紫色石蕊纸花 -->
    <circle cx="242" cy="52" r="14" fill="#c084fc" stroke="#7e22ce" stroke-width="1.8"/><text x="242" y="57" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">①</text>
    <circle cx="242" cy="116" r="14" fill="#c084fc" stroke="#7e22ce" stroke-width="1.8"/><text x="242" y="121" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">②</text>
    <text x="160" y="166" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">6 题图</text>
  `);

  // Q8: 四大电磁实验图（A通电受力 / B电磁感应无电源 / C电磁铁 / D奥斯特）
  I["phy9-lx3-q8"] = wrap(620, 155, `
    <rect width="620" height="155" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="10" y="10" width="144" height="135" rx="10" fill="#fffbeb" stroke="#fde68a"/>
    <rect x="34" y="34" width="44" height="18" rx="3" fill="#fef3c7" stroke="#b45309"/><text x="56" y="47" text-anchor="middle" font-size="9.5" font-weight="800">电源</text>
    <rect x="64" y="72" width="60" height="28" fill="#fca5a5" stroke="#dc2626"/><line x1="78" y1="86" x2="114" y2="86" stroke="#0f172a" stroke-width="3"/>
    <text x="82" y="132" text-anchor="middle" font-size="11" font-weight="800">A · 通电受力(有电源)</text>

    <rect x="162" y="10" width="144" height="135" rx="10" fill="#ecfdf5" stroke="#a7f3d0"/>
    <rect x="176" y="54" width="46" height="44" rx="4" fill="#dbeafe" stroke="#1d4ed8"/><line x1="186" y1="76" x2="214" y2="76" stroke="#b45309" stroke-width="4"/>
    <circle cx="268" cy="76" r="18" fill="#ffffff" stroke="#16a34a" stroke-width="2"/><text x="268" y="82" text-anchor="middle" font-size="14" font-weight="900" fill="#15803d">G</text>
    <text x="234" y="132" text-anchor="middle" font-size="11" font-weight="900" fill="#15803d">B · 电磁感应(无电源)</text>

    <rect x="314" y="10" width="144" height="135" rx="10" fill="#f0f9ff" stroke="#bae6fd"/>
    <rect x="340" y="58" width="52" height="32" rx="4" fill="#94a3b8" stroke="#334155"/><text x="366" y="78" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">电磁铁</text>
    <text x="386" y="132" text-anchor="middle" font-size="11" font-weight="800">C · 电流磁效应</text>

    <rect x="466" y="10" width="144" height="135" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="484" y1="54" x2="592" y2="54" stroke="#dc2626" stroke-width="2.6"/><text x="538" y="46" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">I →</text>
    <polygon points="512,84 538,76 538,92" fill="#0f172a"/><polygon points="564,84 538,76 538,92" fill="#ffffff" stroke="#0f172a"/>
    <text x="538" y="132" text-anchor="middle" font-size="11" font-weight="800">D · 奥斯特实验</text>
  `);

  // Q9: 家庭电路简化图（进户线 → a电能表 → b空气开关 → 开关火线/螺口灯/三孔插座）
  I["phy9-lx3-q9"] = wrap(440, 175, `
    <rect width="440" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <text x="16" y="78" font-size="11" font-weight="800" fill="#dc2626">火线</text>
    <text x="16" y="114" font-size="11" font-weight="800" fill="#2563eb">零线</text>
    <line x1="48" y1="74" x2="416" y2="74" stroke="#dc2626" stroke-width="2"/>
    <line x1="48" y1="110" x2="416" y2="110" stroke="#2563eb" stroke-width="2"/>
    <line x1="210" y1="36" x2="416" y2="36" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5 3"/>
    <text x="200" y="40" text-anchor="end" font-size="10.5" font-weight="800" fill="#15803d">⏚ 地线</text>
    <!-- a(电能表) 与 b(空气开关) -->
    <rect x="74" y="62" width="44" height="58" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <text x="96" y="96" text-anchor="middle" font-size="14" font-weight="900" fill="#92400e">a</text>
    <rect x="136" y="62" width="44" height="58" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <text x="158" y="96" text-anchor="middle" font-size="14" font-weight="900" fill="#0369a1">b</text>
    <!-- 螺口灯与三孔插座 -->
    <circle cx="272" cy="144" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="1.8"/>
    <line x1="272" y1="74" x2="272" y2="130" stroke="#dc2626" stroke-width="1.6"/>
    <line x1="286" y1="144" x2="302" y2="144" stroke="#2563eb" stroke-width="1.6"/>
    <line x1="302" y1="110" x2="302" y2="144" stroke="#2563eb" stroke-width="1.6"/>
    <rect x="348" y="122" width="52" height="36" rx="5" fill="#f1f5f9" stroke="#334155" stroke-width="1.8"/>
    <text x="374" y="146" text-anchor="middle" font-size="10.5" font-weight="800">三孔插座</text>
  `);

  // Q10: 称重法双浸没测液体密度（水中 F1，待测液体 F2）
  I["phy9-lx3-q10"] = wrap(360, 185, `
    <rect width="360" height="185" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 左：水 F1 -->
    <rect x="44" y="88" width="104" height="76" rx="4" fill="#bae6fd" opacity="0.68" stroke="#0284c7" stroke-width="2"/>
    <rect x="78" y="114" width="36" height="32" rx="3" fill="#64748b" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="96" y1="54" x2="96" y2="114" stroke="#0f172a" stroke-width="2"/>
    <rect x="82" y="18" width="28" height="36" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
    <text x="128" y="42" font-family="Times New Roman, serif" font-size="14" font-weight="900" font-style="italic" fill="#0369a1">F₁</text>
    <text x="96" y="178" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">水 (ρ_水)</text>
    <!-- 右：待测液体 F2 -->
    <rect x="212" y="88" width="104" height="76" rx="4" fill="#fde68a" opacity="0.68" stroke="#d97706" stroke-width="2"/>
    <rect x="246" y="114" width="36" height="32" rx="3" fill="#64748b" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="264" y1="54" x2="264" y2="114" stroke="#0f172a" stroke-width="2"/>
    <rect x="250" y="18" width="28" height="36" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
    <text x="296" y="42" font-family="Times New Roman, serif" font-size="14" font-weight="900" font-style="italic" fill="#b45309">F₂</text>
    <text x="264" y="178" text-anchor="middle" font-size="12" font-weight="800" fill="#b45309">待测液体 (ρ_液)</text>
  `);

  // Q13: 四联实验图
  I["phy9-lx3-q13"] = wrap(620, 150, `
    <rect width="620" height="150" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="10" y="10" width="144" height="130" rx="10" fill="#f0f9ff" stroke="#bae6fd"/>
    <polygon points="48,40 116,40 90,74 90,104 74,104 74,74" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
    <circle cx="82" cy="56" r="14" fill="#facc15" stroke="#ca8a04"/>
    <text x="82" y="128" text-anchor="middle" font-size="11" font-weight="800">甲 · 漏斗吹乒乓球</text>

    <rect x="162" y="10" width="144" height="130" rx="10" fill="#fffbeb" stroke="#fde68a"/>
    <rect x="180" y="34" width="108" height="38" fill="#fde68a" stroke="#b45309"/><line x1="188" y1="48" x2="280" y2="48" stroke="#334155" stroke-width="2"/>
    <circle cx="234" cy="94" r="12" fill="#ecfdf5" stroke="#16a34a"/><text x="234" y="98" text-anchor="middle" font-size="11" font-weight="900">A</text>
    <text x="234" y="128" text-anchor="middle" font-size="11" font-weight="800">乙 · 比较电阻大小</text>

    <rect x="314" y="10" width="144" height="130" rx="10" fill="#ecfdf5" stroke="#a7f3d0"/>
    <rect x="358" y="48" width="56" height="46" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
    <line x1="386" y1="24" x2="386" y2="82" stroke="#dc2626" stroke-width="2.4"/>
    <text x="386" y="128" text-anchor="middle" font-size="11" font-weight="800">丙 · 水沸腾实验</text>

    <rect x="466" y="10" width="144" height="130" rx="10" fill="#fef2f2" stroke="#fecaca"/>
    <rect x="510" y="48" width="56" height="52" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
    <line x1="538" y1="24" x2="538" y2="86" stroke="#dc2626" stroke-width="2.4"/>
    <text x="538" y="128" text-anchor="middle" font-size="11" font-weight="800">丁 · 焦耳定律测温</text>
  `);

  // Q14: 粗细两柱形容器互换液体（(a) 粗矮甲、细高乙等压 → (b) 互换）
  I["phy9-lx3-q14"] = wrap(580, 180, `
    <rect width="580" height="180" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- (a) 原状态：左粗容器装甲(矮)，右细容器装乙(高)，p_甲 = p_乙 -->
    <rect x="16" y="14" width="244" height="152" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="38" y="42" width="100" height="96" fill="none" stroke="#334155" stroke-width="2.2"/>
    <rect x="40" y="84" width="96" height="52" fill="#7dd3fc" opacity="0.75"/>
    <text x="88" y="116" text-anchor="middle" font-size="13" font-weight="900" fill="#0369a1">甲 (ρ大, m大)</text>
    <rect x="176" y="42" width="56" height="96" fill="none" stroke="#334155" stroke-width="2.2"/>
    <rect x="178" y="54" width="52" height="82" fill="#fcd34d" opacity="0.75"/>
    <text x="204" y="102" text-anchor="middle" font-size="13" font-weight="900" fill="#92400e">乙</text>
    <text x="138" y="158" text-anchor="middle" font-size="11.5" font-weight="800">(a) 初始：p_甲 = p_乙</text>

    <text x="290" y="96" text-anchor="middle" font-size="24" font-weight="900" fill="#dc2626">⇨</text>

    <!-- (b) 互换后：左粗装乙(更矮)，右细装甲(更高) -->
    <rect x="320" y="14" width="244" height="152" rx="10" fill="#f0f9ff" stroke="#bae6fd"/>
    <rect x="342" y="42" width="100" height="96" fill="none" stroke="#334155" stroke-width="2.2"/>
    <rect x="344" y="94" width="96" height="42" fill="#fcd34d" opacity="0.75"/>
    <text x="392" y="122" text-anchor="middle" font-size="13" font-weight="900" fill="#92400e">乙</text>
    <rect x="480" y="42" width="56" height="96" fill="none" stroke="#334155" stroke-width="2.2"/>
    <rect x="482" y="48" width="52" height="88" fill="#7dd3fc" opacity="0.75"/>
    <text x="508" y="96" text-anchor="middle" font-size="13" font-weight="900" fill="#0369a1">甲</text>
    <text x="442" y="158" text-anchor="middle" font-size="11.5" font-weight="800">(b) 互换：粗容器 Δp 更小</text>
  `);

  // Q15: 压力传感报警串联电路（甲）+ R2-F 递减曲线（乙）
  I["phy9-lx3-q15"] = wrap(580, 190, `
    <rect width="580" height="190" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="12" y="12" width="276" height="166" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="48" y="44" width="204" height="104" fill="none" stroke="#0f172a" stroke-width="2"/>
    <rect x="38" y="72" width="20" height="44" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/><text x="26" y="98" font-size="12" font-weight="800">R₁</text>
    <rect x="116" y="34" width="64" height="20" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><text x="148" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">R₂ (压力↓)</text>
    <circle cx="252" cy="96" r="18" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/><text x="252" y="100" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">显示器</text>
    <text x="150" y="168" text-anchor="middle" font-size="11.5" font-weight="800">甲 · 串联电流表显示</text>

    <rect x="300" y="12" width="268" height="166" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
    <line x1="342" y1="146" x2="546" y2="146" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="342" y1="146" x2="342" y2="28" stroke="#0f172a" stroke-width="1.8"/>
    <text x="328" y="34" font-size="10.5" font-weight="800">R₂/Ω</text><text x="524" y="162" font-size="10.5" font-weight="800">F/N</text>
    <path d="M 356,42 Q 410,108 534,126" fill="none" stroke="#dc2626" stroke-width="2.6"/>
    <text x="434" y="168" text-anchor="middle" font-size="11.5" font-weight="800">乙 · F 越大 R₂ 越小</text>
  `);

  // Q18: 内能知识思维导图
  I["phy9-lx3-q18"] = wrap(540, 155, `
    <rect width="540" height="155" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="18" y="54" width="68" height="44" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
    <text x="52" y="81" text-anchor="middle" font-size="15" font-weight="900" fill="#1e3a8a">内能</text>
    <polyline points="86,76 112,76 112,38 140,38" fill="none" stroke="#334155" stroke-width="2"/>
    <polyline points="112,76 112,114 140,114" fill="none" stroke="#334155" stroke-width="2"/>
    <rect x="140" y="20" width="110" height="36" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="195" y="42" text-anchor="middle" font-size="11.5" font-weight="800">方式：____</text>
    <text x="266" y="43" font-size="14" font-weight="900">→</text>
    <rect x="286" y="20" width="236" height="36" rx="6" fill="#fee2e2" stroke="#dc2626"/><text x="404" y="42" text-anchor="middle" font-size="12" font-weight="900" fill="#dc2626">水与食用油：探究不同物质的 ①___</text>

    <rect x="140" y="96" width="136" height="36" rx="6" fill="#fee2e2" stroke="#dc2626"/><text x="208" y="118" text-anchor="middle" font-size="12" font-weight="900" fill="#dc2626">压气引火：方式 ②___</text>
    <text x="292" y="119" font-size="14" font-weight="900">→</text>
    <rect x="312" y="96" width="210" height="36" rx="6" fill="#ecfdf5" stroke="#16a34a"/><text x="417" y="118" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">内能利用（如：____）</text>
  `);

  // Q19: A/B 双倒置装水塑料瓶（B 插吸管先流完）
  I["phy9-lx3-q19"] = wrap(300, 175, `
    <rect width="300" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="54" y="28" width="60" height="106" rx="10" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
    <text x="84" y="88" text-anchor="middle" font-size="18" font-weight="900" fill="#0369a1">A</text>
    <rect x="184" y="28" width="60" height="106" rx="10" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
    <line x1="200" y1="34" x2="232" y2="152" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>
    <text x="214" y="88" text-anchor="middle" font-size="18" font-weight="900" fill="#0369a1">B</text>
    <text x="150" y="164" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">B 瓶插入吸管（倒置补气先流完）</text>
  `);

  // Q20: 喷泉水下射灯折反射作图（原题图 + 官方答图）
  function lxQ20(ans) {
    return wrap(340, 200, `
      <rect width="340" height="200" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
      <rect x="20" y="102" width="300" height="82" fill="#bae6fd" opacity="0.62"/>
      <line x1="20" y1="102" x2="320" y2="102" stroke="#0284c7" stroke-width="2.4"/>
      <text x="36" y="88" font-size="12" font-weight="700">空气</text><text x="36" y="128" font-size="12" font-weight="700" fill="#0369a1">水</text>
      <!-- 水下射灯发出的入射光（从右下射向水面O） -->
      <circle cx="240" cy="168" r="5" fill="#f59e0b" stroke="#b45309"/>
      <text x="254" y="172" font-size="11.5" font-weight="800" fill="#b45309">射灯</text>
      <line x1="240" y1="168" x2="170" y2="102" stroke="#0f172a" stroke-width="2.4"/>
      <polygon points="200,130 206,142 213,134" fill="#0f172a"/>
      ${ans ? `
        <line x1="170" y1="22" x2="170" y2="180" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 3"/>
        <polyline points="170,92 180,92 180,102" fill="none" stroke="#64748b" stroke-width="1.3"/>
        <!-- 水中反射光线（左下对称） -->
        <line x1="170" y1="102" x2="100" y2="168" stroke="#2563eb" stroke-width="2.4"/>
        <polygon points="128,142 139,138 132,130" fill="#2563eb"/>
        <!-- 空气中折射光线（远离法线向左上） -->
        <line x1="170" y1="102" x2="54" y2="44" stroke="#dc2626" stroke-width="2.5"/>
        <polygon points="104,69 113,78 118,69" fill="#dc2626"/>
        <path d="M 170,66 A 36,36 0 0 0 138,86" fill="none" stroke="#dc2626" stroke-width="1.8"/>
        <text x="148" y="54" text-anchor="end" font-size="12" font-weight="900" fill="#dc2626">折射角</text>
      ` : ``}
    `);
  }
  I["phy9-lx3-q20"] = lxQ20(false);
  I["phy9-lx3-q20-ans"] = lxQ20(true);

  // Q21-ans: 智能门锁电路（干路 S；灯与“S1//S2 串 M”并联）
  I["phy9-lx3-q21-ans"] = wrap(360, 195, `
    <rect width="360" height="195" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <polyline points="54,34 304,34 304,154 54,154 54,34" fill="none" stroke="#0f172a" stroke-width="2"/>
    <line x1="54" y1="88" x2="304" y2="88" stroke="#0f172a" stroke-width="2"/>
    <!-- 顶干路：电源 + 感应开关 S -->
    <rect x="108" y="22" width="22" height="24" fill="#fffdf9"/>
    <line x1="114" y1="22" x2="114" y2="46" stroke="#0f172a" stroke-width="2.2"/><line x1="124" y1="28" x2="124" y2="40" stroke="#0f172a" stroke-width="3.6"/>
    <rect x="206" y="24" width="32" height="20" fill="#fffdf9"/>
    <line x1="208" y1="34" x2="232" y2="20" stroke="#dc2626" stroke-width="2.2"/><text x="220" y="18" text-anchor="middle" font-size="12" font-weight="900" fill="#dc2626">S</text>
    <!-- 中支路：指示灯 -->
    <circle cx="178" cy="88" r="13" fill="#fde047" stroke="#ca8a04" stroke-width="2"/><text x="178" y="70" text-anchor="middle" font-size="11" font-weight="800">指示灯</text>
    <!-- 底支路：S1 与 S2 并联后串电动机 M -->
    <polyline points="86,154 86,130 162,130 162,154" fill="none" stroke="#dc2626" stroke-width="2"/>
    <polyline points="86,154 86,174 162,174 162,154" fill="none" stroke="#dc2626" stroke-width="2"/>
    <text x="124" y="124" text-anchor="middle" font-size="11.5" font-weight="900" fill="#dc2626">S₁(密码)</text>
    <text x="124" y="188" text-anchor="middle" font-size="11.5" font-weight="900" fill="#dc2626">S₂(指纹)</text>
    <circle cx="242" cy="154" r="15" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/><text x="242" y="159" text-anchor="middle" font-size="14" font-weight="900" fill="#1d4ed8">M</text>
  `);

  // Q24: 三档电煮锅简化电路（S1+S2接B并联高温，S2接A串联低温）
  I["phy9-lx3-q24"] = wrap(340, 185, `
    <rect width="340" height="185" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <polyline points="64,148 64,46 114,46" fill="none" stroke="#0f172a" stroke-width="2"/>
    <polyline points="64,104 268,104 268,148" fill="none" stroke="#0f172a" stroke-width="2"/>
    <polyline points="268,104 268,46 218,46" fill="none" stroke="#0f172a" stroke-width="2"/>
    <line x1="166" y1="46" x2="166" y2="104" stroke="#0f172a" stroke-width="2"/>
    <!-- R2(竖)、R1(横)、S1、S2(A/B) -->
    <rect x="156" y="60" width="20" height="34" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/><text x="148" y="82" text-anchor="end" font-size="12" font-weight="800">R₂</text>
    <rect x="194" y="94" width="48" height="20" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/><text x="218" y="88" text-anchor="middle" font-size="12" font-weight="800">R₁(40Ω)</text>
    <text x="114" y="96" font-size="12" font-weight="800" fill="#dc2626">S₁</text>
    <text x="112" y="38" font-size="12" font-weight="900" fill="#2563eb">A</text>
    <text x="216" y="38" font-size="12" font-weight="900" fill="#dc2626">B</text>
    <line x1="166" y1="46" x2="212" y2="36" stroke="#dc2626" stroke-width="2.4"/><text x="166" y="30" text-anchor="middle" font-size="12" font-weight="800">S₂</text>
    <text x="166" y="164" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a">o —— 220V —— o</text>
  `);

  // Q25: 通电螺线管丙 + 地磁场安培假说丁 + 直导线上下磁针戊
  I["phy9-lx3-q25"] = wrap(620, 175, `
    <rect width="620" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="10" y="12" width="194" height="151" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
    <rect x="52" y="64" width="110" height="30" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
    <text x="64" y="84" font-size="12" font-weight="900" fill="#2563eb">S</text>
    <text x="148" y="84" font-size="12" font-weight="900" fill="#dc2626">N(右)</text>
    <polygon points="100,44 116,38 116,50" fill="#0f172a"/>
    <text x="107" y="150" text-anchor="middle" font-size="11.5" font-weight="800">丙 · 右端为 N 极</text>

    <rect x="214" y="12" width="192" height="151" rx="10" fill="#f0f9ff" stroke="#bae6fd"/>
    <circle cx="310" cy="78" r="42" fill="#7dd3fc" stroke="#0284c7" stroke-width="2"/>
    <path d="M 272,78 Q 310,94 348,78" fill="none" stroke="#dc2626" stroke-width="2.4"/>
    <polygon points="296,84 308,79 306,89" fill="#dc2626"/>
    <text x="310" y="30" text-anchor="middle" font-size="10.5" font-weight="800">地理北(地磁S)</text>
    <text x="310" y="150" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">丁 · 电流自东向西</text>

    <rect x="416" y="12" width="194" height="151" rx="10" fill="#fffbeb" stroke="#fde68a"/>
    <line x1="436" y1="78" x2="590" y2="78" stroke="#dc2626" stroke-width="3"/>
    <text x="576" y="72" font-size="11" font-weight="900" fill="#dc2626">I →</text>
    <text x="513" y="54" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0369a1">A(上方磁针)</text>
    <text x="513" y="114" text-anchor="middle" font-size="11.5" font-weight="900" fill="#15803d">B(下方反向)</text>
    <text x="513" y="150" text-anchor="middle" font-size="11.5" font-weight="800">戊 · 上下磁场相反</text>
  `);

  // Q26: 伏安法测小灯泡电阻（甲改线 + 乙电流表0.28A + 丙灯泡与变阻器对称U-I曲线）
  function lxQ26(ans) {
    return wrap(640, 200, `
      <rect width="640" height="200" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
      <!-- 甲：滑阻错接两下 → 改接一上一下 -->
      <rect x="10" y="12" width="234" height="176" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
      <rect x="44" y="64" width="124" height="32" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>
      <line x1="44" y1="48" x2="168" y2="48" stroke="#334155" stroke-width="3"/>
      <circle cx="52" cy="96" r="4" fill="#0f172a"/><circle cx="160" cy="96" r="4" fill="#0f172a"/>
      <circle cx="160" cy="48" r="4" fill="#dc2626"/>
      <circle cx="206" cy="140" r="14" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/><text x="206" y="145" text-anchor="middle" font-size="12" font-weight="900">A</text>
      <polyline points="160,96 160,140 192,140" fill="none" stroke="${ans ? "#94a3b8" : "#0f172a"}" stroke-width="2"/>
      ${ans ? `
        <line x1="152" y1="112" x2="168" y2="128" stroke="#dc2626" stroke-width="3"/><line x1="168" y1="112" x2="152" y2="128" stroke="#dc2626" stroke-width="3"/>
        <polyline points="160,48 206,48 206,126" fill="none" stroke="#dc2626" stroke-width="2.6"/>
        <text x="127" y="176" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">官方答图：右下改接右上柱</text>
      ` : `
        <text x="127" y="176" text-anchor="middle" font-size="11.5" font-weight="800">甲 · 错接“两下”待改线</text>
      `}

      <!-- 乙：电流表 0.28A -->
      <rect x="254" y="12" width="166" height="176" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
      <path d="M 274,120 A 62,62 0 0 1 398,120" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
      <line x1="336" y1="120" x2="328" y2="66" stroke="#dc2626" stroke-width="2.8"/>
      <text x="336" y="148" text-anchor="middle" font-size="12" font-weight="900" fill="#15803d">0~0.6A：0.28A</text>
      <text x="336" y="176" text-anchor="middle" font-size="11.5" font-weight="800">乙</text>

      <!-- 丙：小灯泡 U-I 图像（答图加画红色对称滑动变阻器曲线） -->
      <rect x="430" y="12" width="200" height="176" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
      <line x1="464" y1="152" x2="614" y2="152" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="464" y1="152" x2="464" y2="28" stroke="#0f172a" stroke-width="1.8"/>
      <text x="448" y="34" font-size="10" font-weight="800">U/V</text><text x="590" y="168" font-size="10" font-weight="800">I/A</text>
      <text x="456" y="46" text-anchor="end" font-size="9.5">3</text><text x="456" y="100" text-anchor="end" font-size="9.5">1.5</text>
      <path d="M 464,152 Q 558,132 596,42" fill="none" stroke="#0f172a" stroke-width="2.4"/>
      ${ans ? `
        <path d="M 464,42 Q 558,62 596,152" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>
        <text x="530" y="176" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">丙 · 红线为变阻器对称曲线</text>
      ` : `
        <text x="530" y="176" text-anchor="middle" font-size="11.5" font-weight="800">丙 · 灯泡 U-I 曲线</text>
      `}
    `);
  }
  I["phy9-lx3-q26"] = lxQ26(false);
  I["phy9-lx3-q26-ans"] = lxQ26(true);

  // Q27: 浮力实验（甲4.8N/乙3.4N/丙2.8N/丁2.4N + 戊9等分 + (4) V_排 A/C 阴影）
  I["phy9-lx3-q27"] = wrap(620, 195, `
    <rect width="620" height="195" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 甲乙丙丁数值速览 -->
    <rect x="12" y="12" width="224" height="171" rx="10" fill="#f0f9ff" stroke="#bae6fd"/>
    <g font-size="11" font-weight="800" text-anchor="middle">
      <rect x="22" y="34" width="44" height="92" rx="4" fill="#ffffff" stroke="#94a3b8"/><text x="44" y="64">甲</text><text x="44" y="96" fill="#dc2626">4.8N</text>
      <rect x="74" y="34" width="44" height="92" rx="4" fill="#bae6fd" stroke="#0284c7"/><text x="96" y="64">乙水</text><text x="96" y="96" fill="#0369a1">3.4N</text>
      <rect x="126" y="34" width="44" height="92" rx="4" fill="#7dd3fc" stroke="#0284c7"/><text x="148" y="64">丙水</text><text x="148" y="96" fill="#0369a1">2.8N</text>
      <rect x="178" y="34" width="46" height="92" rx="4" fill="#fde68a" stroke="#d97706"/><text x="201" y="64">丁盐</text><text x="201" y="96" fill="#b45309">2.4N</text>
    </g>
    <text x="124" y="162" text-anchor="middle" font-size="11" font-weight="800">F_浮乙 = 4.8 - 3.4 = 1.4N</text>

    <!-- 戊：9等分长方体浸入1/3 -->
    <rect x="246" y="12" width="136" height="171" rx="10" fill="#fffbeb" stroke="#fde68a"/>
    <rect x="268" y="88" width="92" height="58" fill="#bae6fd" opacity="0.65" stroke="#0284c7"/>
    <rect x="284" y="54" width="60" height="48" fill="#fed7aa" stroke="#9a3412" stroke-width="1.8"/>
    <line x1="304" y1="54" x2="304" y2="102" stroke="#9a3412"/><line x1="324" y1="54" x2="324" y2="102" stroke="#9a3412"/>
    <line x1="284" y1="70" x2="344" y2="70" stroke="#9a3412"/><line x1="284" y1="86" x2="344" y2="86" stroke="#9a3412"/>
    <text x="314" y="168" text-anchor="middle" font-size="11" font-weight="800">戊 · 9格浸1/3</text>

    <!-- (4) V_排 阴影 A 与 C -->
    <rect x="392" y="12" width="216" height="171" rx="10" fill="#ecfdf5" stroke="#a7f3d0"/>
    <rect x="408" y="56" width="82" height="84" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>
    <rect x="434" y="76" width="30" height="44" fill="#16a34a" opacity="0.72" stroke="#15803d"/>
    <line x1="408" y1="76" x2="490" y2="76" stroke="#0284c7" stroke-width="1.8"/>
    <text x="449" y="156" text-anchor="middle" font-size="11" font-weight="900" fill="#15803d">A · 固体水下</text>

    <rect x="508" y="56" width="82" height="84" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>
    <rect x="509" y="76" width="80" height="24" fill="#16a34a" opacity="0.65"/>
    <line x1="508" y1="100" x2="590" y2="100" stroke="#64748b" stroke-dasharray="3 2"/>
    <text x="549" y="156" text-anchor="middle" font-size="11" font-weight="900" fill="#15803d">C · 液+固升层</text>
  `);
})();