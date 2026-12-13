/**
 * 泉城学库 PRO · 2026年11月济南市高新区九年级期中物理真题 1:1 全彩护眼矢量图示库（25幅）
 * 严格 1:1 复原全部电路图、旋转电位器、内燃机四冲程、转速表、电表读数、沸腾气泡与官方作图标准答案
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function wrap(w, h, inner) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="2026.11高新九上期中物理1:1矢量图">${inner}</svg>`;
  }

  // Q2: 智能太阳能座椅
  I["phy9-gx-q2"] = wrap(310, 175, `
    <rect width="310" height="175" rx="14" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.4"/>
    <circle cx="268" cy="34" r="14" fill="#facc15" stroke="#ea580c" stroke-width="1.6"/>
    <!-- 座椅顶部太阳能光伏板 -->
    <polygon points="44,86 244,86 266,66 66,66" fill="#1e3a8a" stroke="#0f172a" stroke-width="2"/>
    <g stroke="#38bdf8" stroke-width="1"><line x1="94" y1="66" x2="72" y2="86"/><line x1="144" y1="66" x2="122" y2="86"/><line x1="194" y1="66" x2="172" y2="86"/></g>
    <!-- 座椅底座与笑脸标 -->
    <rect x="44" y="86" width="200" height="58" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
    <path d="M 118,108 Q 124,100 130,108 M 158,108 Q 164,100 170,108" fill="none" stroke="#0284c7" stroke-width="2.4"/>
    <path d="M 124,122 Q 144,134 164,122" fill="none" stroke="#0284c7" stroke-width="2.4"/>
    <text x="155" y="164" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0369a1">智能太阳能无线充电座椅</text>
  `);

  // Q3: 液态空气储能电站流程图
  I["phy9-gx-q3"] = wrap(520, 130, `
    <rect width="520" height="130" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="18" y="28" width="96" height="54" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <text x="66" y="60" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="15" font-weight="800" fill="#0369a1">空气</text>
    <text x="66" y="106" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#64748b">（用电低谷）</text>

    <path d="M 120,55 L 154,55 M 146,49 L 154,55 L 146,61" fill="none" stroke="#0f172a" stroke-width="2.4"/>

    <rect x="160" y="24" width="154" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <text x="237" y="49" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#92400e">冷却加压</text>
    <text x="237" y="71" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#92400e">变成液态储存</text>

    <path d="M 320,55 L 354,55 M 346,49 L 354,55 L 346,61" fill="none" stroke="#0f172a" stroke-width="2.4"/>

    <rect x="360" y="24" width="144" height="62" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
    <text x="432" y="49" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#15803d">液态空气重新</text>
    <text x="432" y="71" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#15803d">变成气体做功</text>
    <text x="432" y="106" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#64748b">（用电高峰）</text>
  `);

  // Q5: 抽油烟机排风扇 M 与照明灯 L 并联电路
  I["phy9-gx-q5"] = wrap(340, 195, `
    <rect width="340" height="195" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <polyline points="264,38 78,38 78,158 264,158" fill="none" stroke="#0f172a" stroke-width="2.2"/>
    <line x1="184" y1="38" x2="184" y2="158" stroke="#0f172a" stroke-width="2.2"/>
    <!-- 右端 220V 电源 -->
    <circle cx="264" cy="38" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
    <circle cx="264" cy="158" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
    <text x="292" y="96" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#dc2626">220V</text>
    <text x="292" y="114" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#334155">电源</text>
    <!-- 左支路 S1 + M -->
    <rect x="68" y="56" width="20" height="28" fill="#fffdf9"/>
    <line x1="78" y1="84" x2="64" y2="62" stroke="#dc2626" stroke-width="2.2"/>
    <text x="56" y="76" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#dc2626">S₁</text>
    <circle cx="78" cy="122" r="16" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
    <text x="78" y="127" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#1d4ed8">M</text>
    <text x="48" y="126" text-anchor="end" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#334155">排风扇</text>
    <!-- 中支路 S2 + 照明灯 -->
    <rect x="174" y="56" width="20" height="28" fill="#fffdf9"/>
    <line x1="184" y1="84" x2="170" y2="62" stroke="#dc2626" stroke-width="2.2"/>
    <text x="162" y="76" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#dc2626">S₂</text>
    <circle cx="184" cy="122" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
    <line x1="174" y1="112" x2="194" y2="132" stroke="#713f12" stroke-width="1.6"/>
    <line x1="194" y1="112" x2="174" y2="132" stroke="#713f12" stroke-width="1.6"/>
    <text x="206" y="126" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700" fill="#334155">照明灯</text>
  `);

  // Q6: 串联实物电路，电压表跨接测 L2
  I["phy9-gx-q6"] = wrap(360, 210, `
    <rect width="360" height="210" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="148" y="90" width="66" height="24" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
    <text x="181" y="106" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800">- 电源 +</text>
    <!-- S(右上), A(右下), L2(左下), L1(左中), V(左上) -->
    <rect x="260" y="54" width="44" height="20" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>
    <text x="282" y="68" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="800">S</text>
    <circle cx="272" cy="158" r="16" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
    <text x="272" y="163" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="900" fill="#15803d">A</text>
    <circle cx="104" cy="158" r="15" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
    <text x="104" y="163" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="800">L₂</text>
    <circle cx="104" cy="102" r="15" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
    <text x="104" y="107" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="800">L₁</text>
    <circle cx="104" cy="40" r="16" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <text x="104" y="45" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="900" fill="#0369a1">V</text>
    <!-- 串联主回路 -->
    <polyline points="214,102 322,102 322,64 304,64" fill="none" stroke="#0f172a" stroke-width="2"/>
    <polyline points="260,64 240,64 240,158 256,158" fill="none" stroke="#0f172a" stroke-width="2"/>
    <line x1="256" y1="158" x2="119" y2="158" stroke="#0f172a" stroke-width="2"/>
    <polyline points="89,158 58,158 58,102 89,102" fill="none" stroke="#0f172a" stroke-width="2"/>
    <line x1="119" y1="102" x2="148" y2="102" stroke="#0f172a" stroke-width="2"/>
    <!-- 电压表并联 L2（一端接 L1/L2 公共左线，另一端接 S 左端） -->
    <polyline points="88,40 58,40 58,102" fill="none" stroke="#0284c7" stroke-width="2"/>
    <polyline points="120,40 240,40 240,64" fill="none" stroke="#0284c7" stroke-width="2"/>
  `);

  // Q7: 镓铟锡合金无汞体温计参数卡片
  I["phy9-gx-q7"] = wrap(360, 155, `
    <rect width="360" height="155" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="20" y="20" width="320" height="36" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>
    <line x1="42" y1="38" x2="318" y2="38" stroke="#94a3b8" stroke-width="3"/>
    <line x1="42" y1="38" x2="210" y2="38" stroke="#0284c7" stroke-width="4.5"/>
    <text x="180" y="33" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800" fill="#15803d">镓铟锡合金无汞体温计（35℃ ~ 42℃）</text>
    <!-- 参数速览表 -->
    <g font-family="Microsoft YaHei, sans-serif" font-size="11.5" text-anchor="middle">
      <rect x="20" y="70" width="76" height="64" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="58" y="94" font-weight="700" fill="#475569">密度</text><text x="58" y="118" font-weight="800" fill="#0f172a">6.44 g/cm³</text>
      <rect x="102" y="70" width="76" height="64" rx="6" fill="#fef2f2" stroke="#fca5a5"/><text x="140" y="94" font-weight="700" fill="#b91c1c">熔点</text><text x="140" y="118" font-weight="900" fill="#dc2626">10.5 ℃</text>
      <rect x="184" y="70" width="76" height="64" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="222" y="94" font-weight="700" fill="#475569">沸点</text><text x="222" y="118" font-weight="800" fill="#0f172a">约2200℃</text>
      <rect x="266" y="70" width="74" height="64" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="303" y="94" font-weight="700" fill="#475569">比热容</text><text x="303" y="118" font-weight="800" fill="#0f172a">296 J/(kg·℃)</text>
    </g>
  `);

  // Q8: 并联电路故障（V 在最上，L1 次之，电源+S 在中，L2+A 在下）
  I["phy9-gx-q8"] = wrap(340, 200, `
    <rect width="340" height="200" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <line x1="62" y1="34" x2="62" y2="168" stroke="#0f172a" stroke-width="2.2"/>
    <line x1="278" y1="34" x2="278" y2="168" stroke="#0f172a" stroke-width="2.2"/>
    <!-- 顶支路 V -->
    <line x1="62" y1="34" x2="278" y2="34" stroke="#0284c7" stroke-width="2"/>
    <circle cx="170" cy="34" r="14" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
    <text x="170" y="39" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#0284c7">V</text>
    <!-- L1 支路 -->
    <line x1="62" y1="78" x2="278" y2="78" stroke="#0f172a" stroke-width="2.2"/>
    <circle cx="170" cy="78" r="13" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
    <text x="170" y="83" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="800">L₁</text>
    <!-- 中干路：电源 + S -->
    <line x1="62" y1="122" x2="278" y2="122" stroke="#0f172a" stroke-width="2.2"/>
    <rect x="112" y="110" width="22" height="24" fill="#fffdf9"/>
    <line x1="118" y1="110" x2="118" y2="134" stroke="#0f172a" stroke-width="2.2"/>
    <line x1="128" y1="116" x2="128" y2="128" stroke="#0f172a" stroke-width="3.6"/>
    <text x="218" y="114" font-family="Times New Roman, serif" font-size="13" font-weight="800">S(闭)</text>
    <!-- 底支路：L2 + A -->
    <line x1="62" y1="168" x2="278" y2="168" stroke="#0f172a" stroke-width="2.2"/>
    <circle cx="132" cy="168" r="13" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
    <text x="132" y="173" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="800">L₂</text>
    <circle cx="216" cy="168" r="14" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
    <text x="216" y="173" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#15803d">A</text>
  `);

  // Q9: 旋转电位器（a/b/c 与电路引线 d/e）
  I["phy9-gx-q9"] = wrap(340, 225, `
    <rect width="340" height="225" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 圆形外壳与 C 形电阻片 -->
    <circle cx="170" cy="78" r="56" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
    <path d="M 134,114 A 46,46 0 1 1 206,114" fill="none" stroke="#334155" stroke-width="10" stroke-linecap="round"/>
    <!-- 中心旋钮与滑片（指向左上约 10:30） -->
    <circle cx="170" cy="78" r="11" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
    <line x1="170" y1="78" x2="136" y2="52" stroke="#dc2626" stroke-width="3.6" stroke-linecap="round"/>
    <text x="242" y="42" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#334155">电阻片</text>
    <text x="96" y="42" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#dc2626">滑片</text>
    <!-- 三个接线柱 a, b, c -->
    <line x1="134" y1="114" x2="134" y2="146" stroke="#0f172a" stroke-width="2.4"/>
    <line x1="170" y1="89" x2="170" y2="146" stroke="#dc2626" stroke-width="2.4"/>
    <line x1="206" y1="114" x2="206" y2="146" stroke="#0f172a" stroke-width="2.4"/>
    <g font-family="Arial, sans-serif" font-size="14" font-weight="900" text-anchor="middle">
      <text x="122" y="150" fill="#0f172a">a</text><text x="158" y="150" fill="#dc2626">b</text><text x="218" y="150" fill="#0f172a">c</text>
    </g>
    <!-- 下方带 d、e 端的待接电源灯泡电路 -->
    <polyline points="116,174 64,174 64,206 276,206 276,174 224,174" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <circle cx="116" cy="174" r="3.5" fill="#0284c7"/><text x="116" y="190" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#0369a1">d</text>
    <circle cx="224" cy="174" r="3.5" fill="#0284c7"/><text x="224" y="190" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#0369a1">e</text>
    <text x="170" y="218" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#334155">电源 + 开关 + 灯泡</text>
  `);

  // Q10: 内燃机四冲程选项 A(吸气) / B(做功) / C(压缩) / D(排气)
  function strokeSvg(inOpen, exOpen, down, label) {
    return wrap(200, 152, `
      <rect width="200" height="152" rx="12" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
      <!-- 气缸壁 -->
      <path d="M 60,34 L 60,114 M 140,34 L 140,114 M 50,34 L 150,34" fill="none" stroke="#334155" stroke-width="3"/>
      <!-- 火花塞 -->
      <rect x="96" y="20" width="8" height="20" fill="#dc2626"/>
      <!-- 进气门（左）与排气门（右） -->
      <line x1="78" y1="${inOpen ? 46 : 34}" x2="78" y2="${inOpen ? 22 : 14}" stroke="#2563eb" stroke-width="3"/>
      <line x1="68" y1="${inOpen ? 46 : 34}" x2="88" y2="${inOpen ? 46 : 34}" stroke="#2563eb" stroke-width="3"/>
      <line x1="122" y1="${exOpen ? 46 : 34}" x2="122" y2="${exOpen ? 22 : 14}" stroke="#ea580c" stroke-width="3"/>
      <line x1="112" y1="${exOpen ? 46 : 34}" x2="132" y2="${exOpen ? 46 : 34}" stroke="#ea580c" stroke-width="3"/>
      <!-- 活塞与运动箭头 -->
      <rect x="64" y="68" width="72" height="22" rx="3" fill="#94a3b8" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="100" y1="90" x2="100" y2="124" stroke="#475569" stroke-width="4"/>
      <circle cx="100" cy="126" r="10" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
      ${down
        ? `<path d="M 100,50 L 100,64 M 95,58 L 100,64 L 105,58" fill="none" stroke="#dc2626" stroke-width="2.4"/>`
        : `<path d="M 100,64 L 100,50 M 95,56 L 100,50 L 105,56" fill="none" stroke="#16a34a" stroke-width="2.4"/>`}
      <text x="100" y="146" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800" fill="#334155">${label}</text>
    `);
  }
  I["phy9-gx-q10-a"] = strokeSvg(true, false, true, "进气门开 · 活塞下行");
  I["phy9-gx-q10-b"] = strokeSvg(false, false, true, "双气门闭 · 活塞下行");
  I["phy9-gx-q10-c"] = strokeSvg(false, false, false, "双气门闭 · 活塞上行");
  I["phy9-gx-q10-d"] = strokeSvg(false, true, false, "排气门开 · 活塞上行");

  // Q13: 电动自行车四联图（甲充电口 / 乙48V蓄电池局部电路 / 丙钥匙开关 / 丁转把手柄）
  I["phy9-gx-q13"] = wrap(620, 155, `
    <rect width="620" height="155" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="10" y="10" width="144" height="135" rx="10" fill="#fef2f2" stroke="#fecaca" stroke-width="1.3"/>
    <rect x="52" y="38" width="60" height="58" rx="8" fill="#1e293b"/>
    <circle cx="70" cy="64" r="5" fill="#facc15"/><circle cx="94" cy="64" r="5" fill="#facc15"/><circle cx="82" cy="80" r="5" fill="#facc15"/>
    <text x="82" y="132" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#b91c1c">甲 · 充电插口(禁触)</text>

    <rect x="162" y="10" width="144" height="135" rx="10" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.3"/>
    <line x1="176" y1="44" x2="292" y2="44" stroke="#dc2626" stroke-width="2"/>
    <line x1="176" y1="92" x2="292" y2="92" stroke="#2563eb" stroke-width="2"/>
    <rect x="180" y="54" width="32" height="28" rx="3" fill="#dbeafe" stroke="#1d4ed8"/><text x="196" y="72" text-anchor="middle" font-size="8.5" font-weight="800">48V</text>
    <rect x="218" y="54" width="32" height="28" rx="3" fill="#fef3c7" stroke="#d97706"/><text x="234" y="72" text-anchor="middle" font-size="8.5" font-weight="800">控制</text>
    <rect x="256" y="54" width="32" height="28" rx="3" fill="#dcfce7" stroke="#16a34a"/><text x="272" y="72" text-anchor="middle" font-size="8.5" font-weight="800">充口</text>
    <text x="234" y="132" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#0369a1">乙 · 局部电路</text>

    <rect x="314" y="10" width="144" height="135" rx="10" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.3"/>
    <circle cx="386" cy="66" r="24" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
    <rect x="382" y="52" width="8" height="28" rx="2" fill="#0f172a"/>
    <text x="386" y="132" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#15803d">丙 · 车钥匙开关</text>

    <rect x="466" y="10" width="144" height="135" rx="10" fill="#fffbeb" stroke="#fde68a" stroke-width="1.3"/>
    <rect x="492" y="56" width="92" height="24" rx="10" fill="#334155"/>
    <path d="M 526,42 Q 540,34 552,44" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <text x="538" y="132" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#b45309">丁 · 调速转把</text>
  `);

  // Q14: 热学实验四联图（甲水油加热 / 乙-5℃温度计 / 丙空气压缩引火 / 丁触底测温）
  I["phy9-gx-q14"] = wrap(620, 165, `
    <rect width="620" height="165" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="10" y="10" width="144" height="145" rx="10" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.3"/>
    <rect x="26" y="56" width="46" height="54" fill="#7dd3fc" stroke="#0284c7" stroke-width="1.6"/>
    <rect x="90" y="56" width="46" height="54" fill="#fcd34d" stroke="#d97706" stroke-width="1.6"/>
    <text x="49" y="88" text-anchor="middle" font-size="11" font-weight="800">水</text>
    <text x="113" y="88" text-anchor="middle" font-size="11" font-weight="800">油</text>
    <text x="82" y="140" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800">甲</text>

    <rect x="162" y="10" width="144" height="145" rx="10" fill="#fef2f2" stroke="#fecaca" stroke-width="1.3"/>
    <rect x="226" y="24" width="14" height="92" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
    <rect x="229" y="76" width="8" height="40" fill="#dc2626"/>
    <g stroke="#0f172a" stroke-width="1">
      <line x1="220" y1="36" x2="226" y2="36" stroke-width="1.6"/>
      <line x1="222" y1="40" x2="226" y2="40"/><line x1="222" y1="44" x2="226" y2="44"/><line x1="222" y1="48" x2="226" y2="48"/><line x1="222" y1="52" x2="226" y2="52"/>
      <line x1="219" y1="56" x2="226" y2="56" stroke-width="1.6"/>
      <line x1="222" y1="60" x2="226" y2="60"/><line x1="222" y1="64" x2="226" y2="64"/><line x1="222" y1="68" x2="226" y2="68"/><line x1="222" y1="72" x2="226" y2="72"/>
      <line x1="220" y1="76" x2="226" y2="76" stroke-width="1.4"/>
      <line x1="222" y1="80" x2="226" y2="80"/><line x1="222" y1="84" x2="226" y2="84"/><line x1="222" y1="88" x2="226" y2="88"/><line x1="222" y1="92" x2="226" y2="92"/>
      <line x1="219" y1="96" x2="226" y2="96" stroke-width="1.6"/>
    </g>
    <g font-family="Arial, sans-serif" font-size="9.5" font-weight="800" fill="#0f172a" text-anchor="end">
      <text x="216" y="40">10</text><text x="216" y="60">0</text><text x="216" y="100">10</text>
    </g>
    <text x="234" y="140" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#0f172a">乙</text>

    <rect x="314" y="10" width="144" height="145" rx="10" fill="#fffbeb" stroke="#fde68a" stroke-width="1.3"/>
    <rect x="372" y="42" width="28" height="72" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
    <rect x="376" y="58" width="20" height="12" fill="#334155"/>
    <line x1="386" y1="22" x2="386" y2="58" stroke="#334155" stroke-width="4"/>
    <path d="M 412,34 L 412,68 M 407,60 L 412,68 L 417,60" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <circle cx="386" cy="106" r="5" fill="#f97316"/>
    <text x="386" y="140" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800">丙 · 空气压缩引火</text>

    <rect x="466" y="10" width="144" height="145" rx="10" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.3"/>
    <rect x="510" y="58" width="56" height="46" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
    <line x1="538" y1="26" x2="538" y2="102" stroke="#dc2626" stroke-width="3"/>
    <circle cx="538" cy="102" r="4" fill="#dc2626"/>
    <path d="M 538,118 Q 532,108 538,104 Q 544,108 538,118 Z" fill="#f97316"/>
    <text x="538" y="140" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800">丁 · 玻璃泡碰杯底</text>
  `);

  // Q15: 静电四联图（甲橡胶棒连验电器 / 乙玻璃棒排斥 / 丙金属丝地毯 / 丁避雷针）
  I["phy9-gx-q15"] = wrap(620, 165, `
    <rect width="620" height="165" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="10" y="10" width="144" height="145" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <circle cx="48" cy="86" r="24" fill="#ffffff" stroke="#475569" stroke-width="1.6"/>
    <circle cx="116" cy="86" r="24" fill="#ffffff" stroke="#475569" stroke-width="1.6"/>
    <line x1="48" y1="48" x2="116" y2="48" stroke="#1e293b" stroke-width="5"/>
    <text x="48" y="122" text-anchor="middle" font-size="11" font-weight="800">A</text>
    <text x="116" y="122" text-anchor="middle" font-size="11" font-weight="800">B</text>
    <text x="82" y="142" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800">甲 · 橡胶棒 MN</text>

    <rect x="162" y="10" width="144" height="145" rx="10" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.3"/>
    <line x1="234" y1="24" x2="234" y2="68" stroke="#64748b" stroke-width="1.6"/>
    <rect x="196" y="64" width="76" height="8" rx="3" fill="#38bdf8" stroke="#0369a1"/>
    <rect x="184" y="92" width="54" height="8" rx="3" fill="#38bdf8" stroke="#0369a1"/>
    <text x="234" y="142" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800">乙 · 丝绸玻璃棒相斥</text>

    <rect x="314" y="10" width="144" height="145" rx="10" fill="#fffbeb" stroke="#fde68a" stroke-width="1.3"/>
    <rect x="334" y="42" width="104" height="62" rx="6" fill="#fde68a" stroke="#b45309" stroke-width="1.6"/>
    <g stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3">
      <line x1="340" y1="54" x2="432" y2="54"/><line x1="340" y1="72" x2="432" y2="72"/><line x1="340" y1="90" x2="432" y2="90"/>
    </g>
    <text x="386" y="142" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800">丙 · 金属纤维地毯</text>

    <rect x="466" y="10" width="144" height="145" rx="10" fill="#fef2f2" stroke="#fecaca" stroke-width="1.3"/>
    <ellipse cx="538" cy="34" rx="44" ry="14" fill="#64748b"/>
    <text x="538" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#fef08a">负电云层 (-)</text>
    <polygon points="502,116 574,116 574,80 538,58 502,80" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>
    <line x1="538" y1="48" x2="538" y2="116" stroke="#dc2626" stroke-width="2.4"/>
    <text x="538" y="142" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800">丁 · 避雷针放电</text>
  `);

  // Q16: 道路热熔划线施工
  I["phy9-gx-q16"] = wrap(340, 140, `
    <rect width="340" height="140" rx="14" fill="#334155"/>
    <rect x="20" y="64" width="300" height="14" rx="2" fill="#facc15"/>
    <rect x="74" y="24" width="64" height="44" rx="6" fill="#f97316" stroke="#ffffff" stroke-width="1.8"/>
    <text x="106" y="50" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#ffffff">热熔车</text>
    <text x="170" y="114" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#fef08a">道路热熔标线施工</text>
  `);

  // Q18: 电阻知识结构图
  I["phy9-gx-q18"] = wrap(420, 185, `
    <rect width="420" height="185" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="148" y="72" width="76" height="40" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>
    <text x="186" y="97" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="16" font-weight="900" fill="#1e3a8a">电阻</text>
    <!-- 上：定义 -->
    <line x1="186" y1="72" x2="186" y2="44" stroke="#334155" stroke-width="1.8"/>
    <rect x="76" y="14" width="220" height="30" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <text x="186" y="34" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#92400e">定义：导体对 (1)____ 的阻碍作用</text>
    <!-- 左：单位 -->
    <line x1="148" y1="92" x2="96" y2="92" stroke="#334155" stroke-width="1.8"/>
    <rect x="28" y="76" width="68" height="32" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>
    <text x="62" y="96" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#15803d">单位 Ω</text>
    <!-- 下：特点 -->
    <line x1="186" y1="112" x2="186" y2="140" stroke="#334155" stroke-width="1.8"/>
    <rect x="86" y="140" width="200" height="30" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
    <text x="186" y="160" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="700" fill="#334155">特点：导体本身的一种性质</text>
    <!-- 右：影响因素 -->
    <line x1="224" y1="92" x2="296" y2="92" stroke="#334155" stroke-width="1.8"/>
    <text x="260" y="84" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="700" fill="#475569">影响因素</text>
    <g font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" text-anchor="middle">
      <rect x="296" y="24" width="104" height="28" rx="5" fill="#f8fafc" stroke="#94a3b8"/><text x="348" y="43">材料</text>
      <rect x="296" y="58" width="104" height="28" rx="5" fill="#fee2e2" stroke="#dc2626"/><text x="348" y="77" fill="#dc2626">(2) ____</text>
      <rect x="296" y="92" width="104" height="28" rx="5" fill="#f8fafc" stroke="#94a3b8"/><text x="348" y="111">横截面积</text>
      <rect x="296" y="126" width="104" height="28" rx="5" fill="#f8fafc" stroke="#94a3b8"/><text x="348" y="145">温度</text>
    </g>
  `);

  // Q19: 汽车转速表（0~8，×1000 r/min，指针正指 3）
  I["phy9-gx-q19"] = wrap(250, 210, `
    <rect width="250" height="210" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <circle cx="125" cy="106" r="84" fill="#0f172a" stroke="#475569" stroke-width="4"/>
    <g font-family="Arial, sans-serif" font-size="13" font-weight="800" fill="#f8fafc" text-anchor="middle">
      <text x="68" y="142">0</text><text x="58" y="106">1</text><text x="72" y="70">2</text>
      <text x="98" y="46" fill="#fef08a" font-size="15">3</text><text x="125" y="40">4</text>
      <text x="156" y="48">5</text><text x="180" y="70">6</text><text x="192" y="106" fill="#ef4444">7</text><text x="182" y="142" fill="#ef4444">8</text>
    </g>
    <!-- 指针指向 3 -->
    <line x1="125" y1="106" x2="100" y2="54" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="125" cy="106" r="7" fill="#cbd5e1"/>
    <text x="125" y="150" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="800" fill="#38bdf8">×1000 r/min</text>
    <text x="125" y="170" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#94a3b8">转速表</text>
  `);

  // Q20-ans & Q21-ans: 电动扶梯串联图 + 太空烤箱干路S1并联图
  I["phy9-gx-q20-ans"] = wrap(340, 175, `
    <rect width="340" height="175" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="46" y="38" width="248" height="98" fill="none" stroke="#0f172a" stroke-width="2.2"/>
    <rect x="126" y="124" width="88" height="26" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
    <text x="170" y="141" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="800" fill="#78350f">o 220V o</text>
    <!-- S2, S1 串联在顶边 -->
    <rect x="86" y="28" width="32" height="20" fill="#fffdf9"/>
    <line x1="88" y1="38" x2="112" y2="24" stroke="#dc2626" stroke-width="2.2"/>
    <text x="102" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#dc2626">S₂</text>
    <rect x="176" y="28" width="32" height="20" fill="#fffdf9"/>
    <line x1="178" y1="38" x2="202" y2="24" stroke="#dc2626" stroke-width="2.2"/>
    <text x="192" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#dc2626">S₁</text>
    <circle cx="294" cy="86" r="16" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>
    <text x="294" y="91" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#1d4ed8">M</text>
  `);
  I["phy9-gx-q21-ans"] = wrap(350, 195, `
    <rect width="350" height="195" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="64" y="38" width="222" height="122" fill="none" stroke="#0f172a" stroke-width="2.2"/>
    <line x1="64" y1="98" x2="286" y2="98" stroke="#0f172a" stroke-width="2.2"/>
    <!-- 上支路：发热管 + S2 -->
    <rect x="104" y="28" width="56" height="20" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
    <text x="132" y="22" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#b91c1c">发热管</text>
    <rect x="206" y="28" width="32" height="20" fill="#fffdf9"/>
    <line x1="208" y1="38" x2="232" y2="24" stroke="#dc2626" stroke-width="2.2"/>
    <text x="222" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#dc2626">S₂</text>
    <!-- 中支路：电动机 M -->
    <circle cx="175" cy="98" r="16" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>
    <text x="175" y="103" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="800" fill="#1d4ed8">M</text>
    <!-- 底干路：电源 + 总开关 S1 -->
    <rect x="114" y="148" width="22" height="24" fill="#fffdf9"/>
    <line x1="120" y1="148" x2="120" y2="172" stroke="#0f172a" stroke-width="2.2"/>
    <line x1="130" y1="154" x2="130" y2="166" stroke="#0f172a" stroke-width="3.6"/>
    <rect x="204" y="150" width="32" height="20" fill="#fffdf9"/>
    <line x1="206" y1="160" x2="230" y2="146" stroke="#dc2626" stroke-width="2.2"/>
    <text x="220" y="182" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="800" fill="#dc2626">S₁</text>
  `);

  // Q23: 单刀双掷开关测电压（甲电路 + 乙电压表 2.5V）
  I["phy9-gx-q23"] = wrap(600, 200, `
    <rect width="600" height="200" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <rect x="12" y="12" width="280" height="176" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <rect x="44" y="34" width="214" height="120" fill="none" stroke="#0f172a" stroke-width="2"/>
    <!-- 顶电源，底 L1 与 L2 -->
    <rect x="140" y="22" width="22" height="24" fill="#f8fafc"/>
    <line x1="146" y1="22" x2="146" y2="46" stroke="#0f172a" stroke-width="2.2"/>
    <line x1="156" y1="28" x2="156" y2="40" stroke="#0f172a" stroke-width="3.6"/>
    <circle cx="98" cy="154" r="13" fill="#fde047" stroke="#ca8a04" stroke-width="2"/><text x="98" y="159" text-anchor="middle" font-size="11.5" font-weight="800">L₁</text>
    <circle cx="204" cy="154" r="13" fill="#fde047" stroke="#ca8a04" stroke-width="2"/><text x="204" y="159" text-anchor="middle" font-size="11.5" font-weight="800">L₂</text>
    <!-- 中路：单刀双掷 S(a/b) 与 V -->
    <polyline points="150,154 150,108 118,108" fill="none" stroke="#0284c7" stroke-width="1.8"/>
    <line x1="136" y1="92" x2="258" y2="92" stroke="#0284c7" stroke-width="1.8"/>
    <circle cx="204" cy="92" r="14" fill="#ffffff" stroke="#0284c7" stroke-width="2"/><text x="204" y="97" text-anchor="middle" font-size="13" font-weight="800" fill="#0284c7">V</text>
    <line x1="136" y1="92" x2="44" y2="92" stroke="#dc2626" stroke-width="2.4"/>
    <text x="54" y="84" font-family="Arial, sans-serif" font-size="12" font-weight="900" fill="#dc2626">a</text>
    <text x="114" y="122" font-family="Arial, sans-serif" font-size="12" font-weight="900" fill="#0284c7">b</text>
    <text x="152" y="180" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800">甲</text>

    <!-- 乙：电压表指针指 2.5V / 12.5V -->
    <rect x="306" y="12" width="282" height="176" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
    <path d="M 358,132 A 88,88 0 0 1 534,132" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <g font-family="Arial, sans-serif" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">
      <text x="366" y="126">0</text><text x="412" y="72">1</text><text x="480" y="72">2</text><text x="526" y="126">3</text>
      <text x="352" y="110" fill="#64748b" font-size="10">0</text><text x="404" y="52" fill="#64748b" font-size="10">5</text>
      <text x="488" y="52" fill="#64748b" font-size="10">10</text><text x="540" y="110" fill="#64748b" font-size="10">15</text>
    </g>
    <line x1="446" y1="132" x2="508" y2="94" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
    <circle cx="446" cy="132" r="5" fill="#0f172a"/>
    <text x="446" y="110" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="900" fill="#0284c7">V</text>
    <text x="446" y="176" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800">乙</text>
  `);

  // Q25: 水沸腾综合（甲98℃ + 乙a/b/c/d + 丙A/B/C气泡 + 丁试管水浴）
  I["phy9-gx-q25"] = wrap(640, 200, `
    <rect width="640" height="200" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 甲：98℃温度计放大 -->
    <rect x="10" y="12" width="136" height="176" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <rect x="74" y="28" width="14" height="114" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
    <rect x="77" y="54" width="8" height="88" fill="#ef4444"/>
    <!-- 80–100℃ 真实分度值 1℃ 刻度（液柱停于 98℃ 处，无答案文字剧透） -->
    <g stroke="#334155" stroke-width="1.1">
      <line x1="88" y1="38" x2="98" y2="38"/><line x1="88" y1="46" x2="94" y2="46"/><line x1="88" y1="54" x2="94" y2="54"/>
      <line x1="88" y1="62" x2="94" y2="62"/><line x1="88" y1="70" x2="94" y2="70"/><line x1="88" y1="78" x2="97" y2="78"/>
      <line x1="88" y1="86" x2="94" y2="86"/><line x1="88" y1="94" x2="94" y2="94"/><line x1="88" y1="102" x2="94" y2="102"/>
      <line x1="88" y1="110" x2="94" y2="110"/><line x1="88" y1="118" x2="98" y2="118"/>
    </g>
    <text x="66" y="42" text-anchor="end" font-family="Arial, sans-serif" font-size="11" font-weight="800">100</text>
    <text x="66" y="122" text-anchor="end" font-family="Arial, sans-serif" font-size="11" font-weight="800">90</text>
    <text x="78" y="174" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800">甲</text>

    <!-- 乙：a/b/c/d 曲线 -->
    <rect x="154" y="12" width="166" height="176" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
    <line x1="176" y1="146" x2="306" y2="146" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="176" y1="146" x2="176" y2="28" stroke="#0f172a" stroke-width="1.6"/>
    <polyline points="176,146 218,52 302,52" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
    <text x="294" y="46" font-size="11" font-weight="800" fill="#64748b">b</text>
    <polyline points="176,146 212,76 302,76" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2"/>
    <text x="220" y="70" font-size="11.5" font-weight="900" fill="#dc2626">c</text>
    <polyline points="176,146 242,76 302,76" fill="none" stroke="#0f172a" stroke-width="2.4"/>
    <text x="294" y="71" font-size="11.5" font-weight="900">a</text>
    <polyline points="176,146 254,104 302,104" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3"/>
    <text x="294" y="100" font-size="11" font-weight="800" fill="#2563eb">d</text>
    <text x="237" y="174" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800">乙 · 改水量曲线</text>

    <!-- 丙：A/B/C 三杯气泡 -->
    <rect x="328" y="12" width="186" height="176" rx="10" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.3"/>
    <g stroke="#0284c7" stroke-width="1.6">
      <rect x="340" y="54" width="46" height="76" fill="#bae6fd" opacity="0.65"/>
      <rect x="398" y="54" width="46" height="76" fill="#bae6fd" opacity="0.65"/>
      <rect x="456" y="54" width="46" height="76" fill="#bae6fd" opacity="0.65"/>
    </g>
    <!-- A底大顶小 -->
    <circle cx="363" cy="116" r="5" fill="#fff" stroke="#0369a1"/><circle cx="356" cy="96" r="3.5" fill="#fff" stroke="#0369a1"/><circle cx="370" cy="76" r="2" fill="#fff" stroke="#0369a1"/>
    <!-- B仅底小泡 -->
    <circle cx="414" cy="122" r="2.2" fill="#fff" stroke="#0369a1"/><circle cx="428" cy="120" r="2.2" fill="#fff" stroke="#0369a1"/>
    <!-- C底小顶大 -->
    <circle cx="479" cy="118" r="2.2" fill="#fff" stroke="#0369a1"/><circle cx="474" cy="96" r="4" fill="#fff" stroke="#0369a1"/><circle cx="482" cy="72" r="6" fill="#fff" stroke="#0369a1"/>
    <g font-family="Arial, sans-serif" font-size="12" font-weight="900" text-anchor="middle"><text x="363" y="148">A</text><text x="421" y="148">B</text><text x="479" y="148">C</text></g>
    <text x="421" y="174" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800">丙 · 气泡变化</text>

    <!-- 丁：大容器 B 浸小试管 A(水) -->
    <rect x="522" y="12" width="108" height="176" rx="10" fill="#fffbeb" stroke="#fde68a" stroke-width="1.3"/>
    <rect x="542" y="64" width="68" height="74" fill="#fde68a" opacity="0.7" stroke="#d97706" stroke-width="1.8"/>
    <rect x="564" y="42" width="24" height="74" rx="8" fill="#7dd3fc" stroke="#0284c7" stroke-width="1.8"/>
    <text x="576" y="88" text-anchor="middle" font-size="11" font-weight="900" fill="#0369a1">A水</text>
    <text x="554" y="130" font-size="11" font-weight="900" fill="#92400e">B</text>
    <text x="576" y="174" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800">丁 · 水浴加热</text>
  `);

  // Q26: 沙子与水吸热能力对比（甲沙子标注 A/B + 乙水）
  I["phy9-gx-q26"] = wrap(520, 195, `
    <rect width="520" height="195" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 甲：沙子 -->
    <rect x="14" y="12" width="238" height="171" rx="10" fill="#fffbeb" stroke="#fde68a" stroke-width="1.3"/>
    <line x1="60" y1="24" x2="60" y2="156" stroke="#475569" stroke-width="4"/>
    <line x1="60" y1="42" x2="146" y2="42" stroke="#dc2626" stroke-width="3"/>
    <text x="46" y="46" text-anchor="end" font-family="Arial, sans-serif" font-size="13" font-weight="900" fill="#dc2626">A</text>
    <line x1="60" y1="118" x2="180" y2="118" stroke="#334155" stroke-width="3"/>
    <text x="46" y="122" text-anchor="end" font-family="Arial, sans-serif" font-size="13" font-weight="900" fill="#334155">B</text>
    <rect x="108" y="68" width="66" height="50" fill="#fcd34d" stroke="#b45309" stroke-width="1.8"/>
    <line x1="140" y1="30" x2="140" y2="116" stroke="#dc2626" stroke-width="2.5"/>
    <text x="141" y="98" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#78350f">沙子</text>
    <text x="133" y="172" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800">甲</text>

    <!-- 乙：水 -->
    <rect x="268" y="12" width="238" height="171" rx="10" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.3"/>
    <line x1="314" y1="24" x2="314" y2="156" stroke="#475569" stroke-width="4"/>
    <line x1="314" y1="42" x2="400" y2="42" stroke="#334155" stroke-width="3"/>
    <line x1="314" y1="118" x2="434" y2="118" stroke="#334155" stroke-width="3"/>
    <rect x="362" y="68" width="66" height="50" fill="#7dd3fc" stroke="#0284c7" stroke-width="1.8"/>
    <line x1="394" y1="30" x2="394" y2="104" stroke="#0284c7" stroke-width="2.5"/>
    <text x="395" y="98" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0369a1">水</text>
    <text x="387" y="172" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800">乙（等质量水对比）</text>
  `);

  // Q27: 串联电路电压特点（甲/乙待连/丙双开关反向偏转/丁未调零） + Q27-ans
  function q27Gx(withAns) {
    return wrap(640, 210, `
      <rect width="640" height="210" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
      <!-- 乙：串联实物（L2左、L1右、V在上方） -->
      <rect x="10" y="12" width="246" height="186" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
      <rect x="28" y="144" width="68" height="22" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
      <text x="62" y="159" text-anchor="middle" font-size="10" font-weight="800">- 3V +</text>
      <rect x="164" y="144" width="44" height="20" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
      <text x="186" y="158" text-anchor="middle" font-size="10" font-weight="700">开关</text>
      <circle cx="72" cy="96" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="1.8"/><text x="72" y="100" text-anchor="middle" font-size="11" font-weight="800">L₂</text>
      <circle cx="186" cy="96" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="1.8"/><text x="186" y="100" text-anchor="middle" font-size="11" font-weight="800">L₁</text>
      <circle cx="130" cy="44" r="16" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="130" y="49" text-anchor="middle" font-size="13" font-weight="900" fill="#0369a1">V</text>
      <polyline points="28,155 20,155 20,96 58,96" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="86" y1="96" x2="172" y2="96" stroke="#0f172a" stroke-width="1.8"/>
      <polyline points="200,96 226,96 226,154 208,154" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="96" y1="155" x2="164" y2="155" stroke="#0f172a" stroke-width="1.8"/>
      ${withAns ? `
        <polyline points="118,54 118,74 172,74 172,96" fill="none" stroke="#dc2626" stroke-width="2.4"/>
        <polyline points="142,54 200,54 200,96" fill="none" stroke="#dc2626" stroke-width="2.4"/>
        <text x="133" y="188" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="800" fill="#dc2626">官方答图：V(-/3)并联L₁</text>
      ` : `
        <text x="133" y="188" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800">乙 · 待连电压表测 L₁</text>
      `}

      <!-- 丙：固定中点 b 切换 S1/S2（会导致反向偏转） -->
      <rect x="266" y="12" width="188" height="186" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
      <rect x="288" y="34" width="144" height="114" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="326" cy="34" r="11" fill="#fde047" stroke="#ca8a04"/><text x="326" y="38" text-anchor="middle" font-size="10" font-weight="800">L₁</text>
      <circle cx="394" cy="34" r="11" fill="#fde047" stroke="#ca8a04"/><text x="394" y="38" text-anchor="middle" font-size="10" font-weight="800">L₂</text>
      <circle cx="360" cy="86" r="13" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/><text x="360" y="90" text-anchor="middle" font-size="12" font-weight="900" fill="#0369a1">V</text>
      <line x1="360" y1="34" x2="360" y2="73" stroke="#0284c7" stroke-width="1.8"/>
      <polyline points="288,108 360,108 432,108" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4 2"/>
      <line x1="360" y1="99" x2="360" y2="108" stroke="#0284c7" stroke-width="1.8"/>
      <text x="316" y="122" font-size="10.5" font-weight="800" fill="#dc2626">S₁</text>
      <text x="398" y="122" font-size="10.5" font-weight="800" fill="#dc2626">S₂</text>
      <text x="360" y="188" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800">丙</text>

      <!-- 丁：未调零指针（略偏 0 左侧） -->
      <rect x="464" y="12" width="166" height="186" rx="10" fill="#fffbeb" stroke="#fde68a" stroke-width="1.3"/>
      <path d="M 484,124 A 62,62 0 0 1 608,124" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
      <text x="492" y="118" font-family="Arial, sans-serif" font-size="10" font-weight="800">0</text>
      <text x="598" y="118" font-family="Arial, sans-serif" font-size="10" font-weight="800">3</text>
      <!-- 指针偏向 0 刻线左下方 -->
      <line x1="546" y1="124" x2="480" y2="132" stroke="#dc2626" stroke-width="2.6"/>
      <circle cx="546" cy="124" r="4" fill="#0f172a"/>
      <text x="546" y="188" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800">丁 · 指针偏零左侧</text>
    `);
  }
  I["phy9-gx-q27"] = q27Gx(false);
  I["phy9-gx-q27-ans"] = q27Gx(true);
})();