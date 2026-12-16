/**
 * 泉城学库 PRO · 2026年11月济南市章丘区九年级物理期中考试 1:1 矢量图示库
 * 全部采用高清晰度矢量 SVG，零剧透、零水印、可无限缩放
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function pWrap(w, h, body, label) {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || '物理原卷矢量图示'}" style="display:block;width:100%;height:auto;background:#ffffff;border-radius:10px;"><rect width="${w}" height="${h}" rx="10" fill="#fcfdff" stroke="#dbeafe" stroke-width="1.2"/>${body}</svg>`;
  }

  // Q2: 空气净化器工作原理图
  I["phy9-zq-q2"] = pWrap(540, 150, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="20" y="35" width="90" height="65" rx="6" fill="#f1f5f9" stroke="#64748b"/>
      <text x="65" y="65" font-weight="600">受污染空气</text><text x="65" y="83">● ● →</text>
      <rect x="130" y="35" width="80" height="65" rx="6" fill="#fef2f2" stroke="#ef4444"/>
      <text x="170" y="62" font-weight="600">电离区</text><text x="170" y="82" fill="#dc2626">⊖ ⊖</text>
      <rect x="230" y="35" width="95" height="65" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
      <text x="277" y="58" font-weight="600">集尘器</text><text x="277" y="78" font-size="10">带电金属网捕获</text>
      <rect x="345" y="35" width="85" height="65" rx="6" fill="#f0fdf4" stroke="#16a34a"/>
      <text x="387" y="68" font-weight="600">复合过滤网</text>
      <rect x="450" y="35" width="75" height="65" rx="6" fill="#ecfeff" stroke="#06b6d4"/>
      <text x="487" y="65" font-weight="600">洁净空气</text><text x="487" y="83">→</text>
    </g>
  `, "空气净化器工作原理图");

  // Q3: 打铁花示意图
  I["phy9-zq-q3"] = pWrap(360, 120, `
    <rect x="15" y="15" width="330" height="90" rx="8" fill="#0f172a"/>
    <g stroke="#fbbf24" stroke-width="1.5" opacity="0.9">
      <line x1="180" y1="85" x2="90" y2="28"/><line x1="180" y1="85" x2="120" y2="22"/>
      <line x1="180" y1="85" x2="155" y2="20"/><line x1="180" y1="85" x2="205" y2="20"/>
      <line x1="180" y1="85" x2="245" y2="25"/><line x1="180" y1="85" x2="275" y2="35"/>
    </g>
    <text x="180" y="100" text-anchor="middle" font-size="11" fill="#fde68a">明水古城“打铁花”表演</text>
  `, "打铁花示意图");

  // Q4: 防电墙结构与原理
  I["phy9-zq-q4"] = pWrap(540, 145, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="18" y="18" width="145" height="95" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="90" y="55" font-weight="600">图甲：电热水器接口</text><text x="90" y="78" fill="#475569">防电墙装置</text>
      <rect x="180" y="18" width="165" height="95" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
      <text x="262" y="48" font-weight="600">图乙：防电墙内部结构</text>
      <path d="M210,72 Q225,58 240,72 T270,72 T300,72" fill="none" stroke="#0284c7" stroke-width="3"/>
      <text x="262" y="96" font-size="10">螺旋状绝缘水路</text>
      <rect x="362" y="18" width="160" height="95" rx="8" fill="#fef2f2" stroke="#ef4444"/>
      <text x="442" y="48" font-weight="600">图丙：防电原理示意</text>
      <text x="442" y="72" font-size="10">220V → 水路(防电墙) → 人体</text>
      <text x="442" y="94" font-size="10">接地</text>
    </g>
  `, "防电墙结构与原理示意图");

  // Q7: 电路图
  I["phy9-zq-q7"] = pWrap(420, 175, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <rect x="60" y="25" width="300" height="125"/>
      <line x1="210" y1="25" x2="210" y2="110"/>
      <line x1="60" y1="70" x2="360" y2="70"/>
      <rect x="95" y="17" width="60" height="16" fill="#fff"/><text x="125" y="29" text-anchor="middle" stroke="none" fill="#0f172a">R</text>
      <circle cx="135" cy="70" r="11" fill="#fff"/><text x="135" y="74" text-anchor="middle" stroke="none" fill="#0f172a">A₁</text>
      <circle cx="285" cy="25" r="11" fill="#fff"/><text x="285" y="29" text-anchor="middle" stroke="none" fill="#0f172a">A₂</text>
      <circle cx="265" cy="70" r="11" fill="#fff"/><text x="265" y="74" text-anchor="middle" stroke="none" fill="#0f172a">L</text>
      <circle cx="315" cy="70" r="11" fill="#fff"/><text x="315" y="74" text-anchor="middle" stroke="none" fill="#0f172a">V</text>
      <text x="210" y="166" text-anchor="middle" stroke="none" fill="#0f172a">电源与开关 S（下方干路）</text>
    </g>
  `, "滑动变阻器与电表电路图");

  // Q8: 文物展示台报警电路
  I["phy9-zq-q8"] = pWrap(540, 130, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="120" height="90" rx="6" fill="#f8fafc" stroke="#64748b"/><text x="75" y="45" font-weight="600">A</text><text x="75" y="70" font-size="10">灯、铃、A-B-C全并联</text>
      <rect x="145" y="16" width="120" height="90" rx="6" fill="#f8fafc" stroke="#64748b"/><text x="205" y="45" font-weight="600">B</text><text x="205" y="70" font-size="10">灯并联；铃与B并联</text>
      <rect x="275" y="16" width="120" height="90" rx="6" fill="#f8fafc" stroke="#64748b"/><text x="335" y="45" font-weight="600">C</text><text x="335" y="70" font-size="10">S在支路；B与铃并联</text>
      <rect x="405" y="16" width="120" height="90" rx="6" fill="#f8fafc" stroke="#64748b"/><text x="465" y="45" font-weight="600">D</text><text x="465" y="70" font-size="10">S在干路；灯并联；B与铃并联</text>
    </g>
  `, "文物展示台报警电路设计选项");

  // Q9: 天然气泄漏检测仪电路图
  I["phy9-zq-q9"] = pWrap(420, 155, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <rect x="70" y="30" width="280" height="95"/>
      <rect x="120" y="22" width="50" height="16" fill="#fff"/><text x="145" y="34" text-anchor="middle" stroke="none" fill="#0f172a">R</text>
      <rect x="230" y="22" width="50" height="16" fill="#fff"/><text x="255" y="34" text-anchor="middle" stroke="none" fill="#0f172a">R₀</text>
      <path d="M210,30 L210,70 L300,70 L300,30"/>
      <circle cx="255" cy="70" r="11" fill="#fff"/><text x="255" y="74" text-anchor="middle" stroke="none" fill="#0f172a">V</text>
      <circle cx="70" cy="78" r="11" fill="#fff"/><text x="70" y="82" text-anchor="middle" stroke="none" fill="#0f172a">A</text>
      <text x="210" y="142" text-anchor="middle" stroke="none" fill="#0f172a">电源 4.5V 与开关 S</text>
    </g>
  `, "天然气泄漏检测仪电路图");

  // Q10: 串联电路与U-I图像
  I["phy9-zq-q10"] = pWrap(540, 175, `
    <g font-size="11" fill="#0f172a">
      <rect x="18" y="18" width="235" height="135" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="135" y="42" text-anchor="middle" font-weight="600">图甲：R₁、R₂ 串联电路</text>
      <text x="135" y="72" text-anchor="middle" font-size="10">V₁ 测 R₁ 两端电压，V₂ 测 R₂ 两端电压</text>
      <text x="135" y="102" text-anchor="middle" font-size="10">电流表 A 测干路电流</text>
      <rect x="270" y="18" width="250" height="135" rx="8" fill="#fcfdff" stroke="#3b82f6"/>
      <text x="395" y="38" text-anchor="middle" font-weight="600">图乙：U-I 关系图像</text>
      <line x1="305" y1="130" x2="490" y2="130" stroke="#334155"/><line x1="305" y1="50" x2="305" y2="130" stroke="#334155"/>
      <line x1="305" y1="68" x2="425" y2="130" stroke="#dc2626" stroke-width="2"/><text x="315" y="64" fill="#dc2626">Ⅰ</text>
      <line x1="305" y1="130" x2="465" y2="50" stroke="#0284c7" stroke-width="2"/><text x="455" y="55" fill="#0284c7">Ⅱ</text>
      <text x="305" y="143" font-size="9">0</text><text x="365" y="143" font-size="9">0.3</text><text x="425" y="143" font-size="9">0.6A</text>
    </g>
  `, "R1与R2串联电路及U-I图像");

  // Q12: a、b、c三只电表电路图
  I["phy9-zq-q12"] = pWrap(420, 165, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <rect x="65" y="25" width="290" height="115"/>
      <line x1="65" y1="75" x2="355" y2="75"/>
      <rect x="180" y="17" width="60" height="16" fill="#fff"/><text x="210" y="29" text-anchor="middle" stroke="none" fill="#0f172a">R₁</text>
      <circle cx="130" cy="75" r="11" fill="#fff"/><text x="130" y="79" text-anchor="middle" stroke="none" fill="#0f172a">a</text>
      <rect x="240" y="67" width="60" height="16" fill="#fff"/><text x="270" y="79" text-anchor="middle" stroke="none" fill="#0f172a">R₂</text>
      <line x1="185" y1="75" x2="185" y2="140"/>
      <circle cx="185" cy="108" r="11" fill="#fff"/><text x="185" y="112" text-anchor="middle" stroke="none" fill="#0f172a">c</text>
      <circle cx="355" cy="108" r="11" fill="#fff"/><text x="355" y="112" text-anchor="middle" stroke="none" fill="#0f172a">b</text>
    </g>
  `, "a、b、c三只电表电路图");

  // Q13, Q15, Q16, Q17, Q18, Q19, Q20, Q21, Q24, Q25, Q26, Q27
  I["phy9-zq-q13"] = pWrap(540, 120, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="120" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="75" y="55" font-weight="600">A 验电器</text><text x="75" y="76" font-size="10">同种电荷排斥</text>
      <rect x="145" y="16" width="120" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="205" y="55" font-weight="600">B 电阻实验</text><text x="205" y="76" font-size="10">灯泡亮度反映电阻</text>
      <rect x="275" y="16" width="120" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="335" y="55" font-weight="600">C 滑动变阻器</text><text x="335" y="76" font-size="10">20Ω 1A</text>
      <rect x="405" y="16" width="120" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="465" y="55" font-weight="600">D 伏安法电路</text><text x="465" y="76" font-size="10">A与V互换位置</text>
    </g>
  `, "电学仪器使用示意图");

  I["phy9-zq-q15"] = pWrap(400, 155, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <rect x="70" y="25" width="260" height="100"/>
      <rect x="170" y="17" width="60" height="16" fill="#fff"/><text x="200" y="29" text-anchor="middle" stroke="none" fill="#0f172a">R₁(8Ω)</text>
      <rect x="322" y="48" width="16" height="54" fill="#fff"/><text x="352" y="78" stroke="none" fill="#0f172a">R₂</text>
      <circle cx="200" cy="125" r="11" fill="#fff"/><text x="200" y="129" text-anchor="middle" stroke="none" fill="#0f172a">A</text>
      <text x="260" y="78" stroke="none" fill="#0f172a">V 并联在 R₂ 两端</text>
    </g>
  `, "R1与R2串联电路图");

  I["phy9-zq-q16"] = pWrap(420, 115, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="70" y="42" width="280" height="32" rx="14" fill="#f8fafc" stroke="#475569" stroke-width="1.8"/>
      <circle cx="150" cy="58" r="9" fill="#cbd5e1" stroke="#334155"/><text x="150" y="95">轻质锡纸小球 C</text>
      <text x="55" y="62" font-weight="600">A</text><text x="365" y="62" font-weight="600">B(手握)</text>
    </g>
  `, "笔杆静电消除器示意图");

  I["phy9-zq-q17"] = pWrap(480, 140, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="20" y="18" width="200" height="100" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="120" y="55" font-weight="600">外部结构：调节雾量旋钮</text><text x="120" y="80" fill="#475569">顺时针旋转</text>
      <rect x="250" y="18" width="210" height="100" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
      <text x="355" y="42" font-weight="600">内部结构（电位器）</text>
      <text x="355" y="70">B(滑片) —— 接入 B、C</text><text x="355" y="95" font-size="10">A(左下)  C(右下)</text>
    </g>
  `, "加湿器调节雾量旋钮及内部结构");

  I["phy9-zq-q18"] = pWrap(420, 150, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="30" y="18" width="360" height="114" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="210" y="45" font-weight="600">防倾斜报警电路原理图</text>
      <text x="210" y="72">干路：电源 + 电铃 + 重力开关 S（悬挂点 O，金属棒 a）</text>
      <text x="210" y="98">左触点 A → 灯泡 L₁　　|　　右触点 B → 灯泡 L₂</text>
    </g>
  `, "防倾斜报警电路原理图");

  I["phy9-zq-q19"] = pWrap(380, 125, `
    <rect x="40" y="15" width="300" height="95" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <rect x="95" y="30" width="190" height="32" fill="#ffffff" stroke="#0f172a"/>
    <text x="190" y="52" text-anchor="middle" font-size="18" font-weight="700" letter-spacing="6" fill="#0f172a">0112<tspan fill="#dc2626">5</tspan></text>
    <text x="190" y="82" text-anchor="middle" font-size="11" fill="#334155">kW·h　　220V 10(40)A 50Hz</text>
    <text x="190" y="100" text-anchor="middle" font-size="11" fill="#334155">3200 r/(kW·h)</text>
  `, "电能表示数图");

  I["phy9-zq-q20"] = pWrap(400, 120, `
    <rect x="30" y="15" width="340" height="90" rx="6" fill="#ffffff" stroke="#334155" stroke-dasharray="4 3"/>
    <text x="200" y="65" text-anchor="middle" font-size="12" fill="#475569">作图区：220V 电源、双手开关 S₁、S₂、电动机 M、警示灯 L</text>
  `, "切割机安全电路作图框");

  I["phy9-zq-q21"] = pWrap(440, 130, `
    <g font-size="11" fill="#0f172a">
      <line x1="30" y1="25" x2="410" y2="25" stroke="#dc2626" stroke-width="2"/><text x="415" y="29">火线</text>
      <line x1="30" y1="48" x2="410" y2="48" stroke="#2563eb" stroke-width="2"/><text x="415" y="52">零线</text>
      <line x1="30" y1="71" x2="410" y2="71" stroke="#16a34a" stroke-width="2"/><text x="415" y="75">地线</text>
      <text x="220" y="108" text-anchor="middle" fill="#475569">待连接：光控开关 + 声控开关 + 楼道灯；独立三孔插座</text>
    </g>
  `, "声光控楼道灯与三孔插座作图");

  I["phy9-zq-q24"] = pWrap(540, 165, `
    <g font-size="11" fill="#0f172a">
      <rect x="18" y="18" width="230" height="125" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="133" y="45" text-anchor="middle" font-weight="600">图甲：空气质量监测仪电路</text>
      <text x="133" y="75" text-anchor="middle">U=18V，R₀ 与气敏电阻 R 串联</text>
      <text x="133" y="100" text-anchor="middle">电压表 V 并联在 R₀ 两端</text>
      <rect x="265" y="18" width="255" height="125" rx="8" fill="#fcfdff" stroke="#3b82f6"/>
      <text x="392" y="38" text-anchor="middle" font-weight="600">图乙：R-A 关系曲线</text>
      <line x1="300" y1="120" x2="495" y2="120" stroke="#334155"/><line x1="300" y1="48" x2="300" y2="120" stroke="#334155"/>
      <path d="M320,54 Q355,95 490,112" fill="none" stroke="#0284c7" stroke-width="2.2"/>
      <text x="395" y="135" text-anchor="middle" font-size="10">A: (50,120Ω) (100,60Ω) (150,40Ω) (200,30Ω) (300,20Ω)</text>
    </g>
  `, "空气质量监测仪电路及R-A曲线");

  I["phy9-zq-q25"] = pWrap(540, 165, `
    <g font-size="11" fill="#0f172a">
      <rect x="18" y="18" width="230" height="125" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="133" y="45" text-anchor="middle" font-weight="600">图甲：实验装置</text>
      <text x="133" y="75" text-anchor="middle">相同烧杯装等质量水与食用油</text>
      <text x="133" y="100" text-anchor="middle">相同电加热器 + 温度计</text>
      <rect x="265" y="18" width="255" height="125" rx="8" fill="#fcfdff" stroke="#3b82f6"/>
      <text x="392" y="38" text-anchor="middle" font-weight="600">图乙：温度-时间图像</text>
      <line x1="300" y1="120" x2="490" y2="120" stroke="#334155"/><line x1="300" y1="48" x2="300" y2="120" stroke="#334155"/>
      <line x1="300" y1="105" x2="390" y2="55" stroke="#d97706" stroke-width="2"/><text x="395" y="58" fill="#d97706" font-size="10">食用油(6min,60℃)</text>
      <line x1="300" y1="105" x2="480" y2="55" stroke="#0284c7" stroke-width="2"/><text x="455" y="82" fill="#0284c7" font-size="10">水(12min,60℃)</text>
    </g>
  `, "水和食用油吸热本领实验图");

  I["phy9-zq-q26"] = pWrap(460, 130, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="20" y="16" width="420" height="96" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="230" y="45" font-weight="600">图甲：探究电流与电压、电阻关系实物连线图</text>
      <text x="230" y="72">6V 电源、开关 S、电流表、定值电阻 R、电压表、滑动变阻器（40Ω 1A）</text>
      <text x="230" y="95" fill="#dc2626">（含一处待改错的导线连接）</text>
    </g>
  `, "探究电流与电压、电阻关系实物图");

  I["phy9-zq-q27"] = pWrap(540, 145, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="165" height="105" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="97" y="45" font-weight="600">图甲：测小灯泡电阻</text><text x="97" y="75" font-size="10">4.5V电源，V测L，R₀串联</text>
      <rect x="190" y="16" width="165" height="105" rx="8" fill="#fcfdff" stroke="#3b82f6"/><text x="272" y="45" font-weight="600">图乙：I-U 曲线</text><text x="272" y="75" font-size="10">过(2.5V, 0.25A)</text>
      <rect x="365" y="16" width="160" height="105" rx="8" fill="#f0fdf4" stroke="#16a34a"/><text x="445" y="45" font-weight="600">图丙：测未知电阻 Rₓ</text><text x="445" y="75" font-size="10">Rₓ与R₀(a-b)串联，V接左端与P</text>
    </g>
  `, "测小灯泡电阻与未知电阻电路图");
})();