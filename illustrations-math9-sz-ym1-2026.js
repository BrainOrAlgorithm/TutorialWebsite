/**
 * 泉城学库 PRO · 2026年4月济南市市中区九年级数学一模（学业质量检测）1:1 矢量图示库
 * 全部采用高清晰度矢量 SVG，零剧透、零水印、可无限缩放
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function mWrap(w, h, body, label) {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || '数学原卷矢量图示'}" style="display:block;width:100%;height:auto;background:#ffffff;border-radius:10px;"><rect width="${w}" height="${h}" rx="10" fill="#fcfdff" stroke="#dbeafe" stroke-width="1.2"/>${body}</svg>`;
  }

  // Q2: 云纹青铜大铙三视图
  I["math9-sz1-q2"] = mWrap(520, 130, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="120" height="90" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="75" y="45" font-weight="600">主视图/图2</text><text x="75" y="72" font-size="10">上圆柱柄 + 下倒梯台</text>
      <rect x="145" y="16" width="85" height="90" rx="6" fill="#eff6ff" stroke="#3b82f6"/><text x="187" y="55" font-weight="600">A</text><text x="187" y="76" font-size="10">窄矩形+梯形</text>
      <rect x="240" y="16" width="85" height="90" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="282" y="55" font-weight="600">B</text><text x="282" y="76" font-size="10">单圆</text>
      <rect x="335" y="16" width="85" height="90" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="377" y="55" font-weight="600">C</text><text x="377" y="76" font-size="10">小内同心圆</text>
      <rect x="430" y="16" width="75" height="90" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="467" y="55" font-weight="600">D</text><text x="467" y="76" font-size="10">大内同心圆</text>
    </g>
  `, "云纹青铜大铙左视图");

  // Q4: 济南特色图案
  I["math9-sz1-q4"] = mWrap(520, 115, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="115" height="80" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="72" y="52" font-weight="600">A. 泉标</text><text x="72" y="74" font-size="10">仅轴对称</text>
      <rect x="140" y="16" width="115" height="80" rx="6" fill="#ecfdf5" stroke="#10b981"/><text x="197" y="52" font-weight="600">B. 荷花(八瓣)</text><text x="197" y="74" font-size="10">轴对称+中心对称</text>
      <rect x="265" y="16" width="115" height="80" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="322" y="52" font-weight="600">C. 解放阁</text><text x="322" y="74" font-size="10">仅轴对称</text>
      <rect x="390" y="16" width="115" height="80" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="447" y="52" font-weight="600">D. 黑虎泉虎头</text><text x="447" y="74" font-size="10">仅轴对称</text>
    </g>
  `, "济南特色图案对称性");

  // Q5: AB//CD, DE⊥BC
  I["math9-sz1-q5"] = mWrap(320, 140, `
    <g stroke="#0f172a" stroke-width="1.8" fill="none" font-size="11">
      <line x1="60" y1="30" x2="240" y2="30"/><text x="48" y="34" stroke="none" fill="#0f172a">A</text><text x="246" y="34" stroke="none" fill="#0f172a">B</text>
      <line x1="60" y1="110" x2="260" y2="110"/><text x="48" y="114" stroke="none" fill="#0f172a">C</text><text x="266" y="114" stroke="none" fill="#0f172a">D</text>
      <line x1="210" y1="30" x2="90" y2="110"/>
      <line x1="150" y1="70" x2="180" y2="110"/><text x="140" y="65" stroke="none" fill="#0f172a">E</text>
    </g>
  `, "平行线与垂线几何图");

  // Q9: 尺规作图
  I["math9-sz1-q9"] = mWrap(360, 155, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="150,25 70,120 210,120"/>
      <line x1="210" y1="120" x2="290" y2="120"/>
      <line x1="150" y1="25" x2="135" y2="120" stroke="#0284c7"/>
      <line x1="100" y1="55" x2="265" y2="120" stroke="#dc2626" stroke-dasharray="4 3"/>
      <text x="150" y="18" text-anchor="middle" stroke="none" fill="#0f172a">A</text>
      <text x="60" y="132" stroke="none" fill="#0f172a">B</text>
      <text x="132" y="135" stroke="none" fill="#0f172a">E</text>
      <text x="210" y="135" stroke="none" fill="#0f172a">C</text>
      <text x="275" y="135" stroke="none" fill="#0f172a">F</text>
    </g>
  `, "角平分线与垂直平分线尺规作图");

  // Q12: 正八边形转盘
  I["math9-sz1-q12"] = mWrap(260, 145, `
    <circle cx="130" cy="72" r="52" fill="#f8fafc" stroke="#334155" stroke-width="1.8"/>
    <path d="M130,72 L167,35 A52,52 0 0,1 182,72 Z" fill="#94a3b8"/>
    <path d="M130,72 L130,124 A52,52 0 0,1 93,109 Z" fill="#94a3b8"/>
    <path d="M130,72 L93,35 A52,52 0 0,1 130,20 Z" fill="#94a3b8"/>
    <text x="130" y="140" text-anchor="middle" font-size="11" fill="#0f172a">正八边形等分转盘（3/8 阴影）</text>
  `, "正八边形转盘图");

  // Q13: 正六边形外扇形
  I["math9-sz1-q13"] = mWrap(300, 145, `
    <path d="M130,72 L160,30 L160,114 Z" fill="none"/>
    <path d="M130,72 L160,30 A52,52 0 1,0 160,114 Z" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
    <polygon points="130,72 160,30 212,30 242,72 212,114 160,114" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
    <text x="186" y="76" text-anchor="middle" font-size="11" fill="#0f172a">正六边形 (a=6cm)</text>
  `, "正六边形外扇形面积图");

  // Q14: 无人机高度-时间图像
  I["math9-sz1-q14"] = mWrap(340, 165, `
    <line x1="50" y1="135" x2="290" y2="135" stroke="#334155" stroke-width="1.5"/>
    <line x1="50" y1="20" x2="50" y2="135" stroke="#334155" stroke-width="1.5"/>
    <line x1="50" y1="135" x2="200" y2="45" stroke="#0284c7" stroke-width="2"/><text x="205" y="45" font-size="11" fill="#0284c7">A(25, y)</text>
    <line x1="50" y1="45" x2="265" y2="135" stroke="#dc2626" stroke-width="2"/><text x="36" y="48" font-size="11" fill="#dc2626">B</text><text x="265" y="148" font-size="11">C</text>
    <text x="135" y="88" font-size="11" fill="#0f172a">P</text>
    <text x="295" y="139" font-size="11">x/秒</text><text x="30" y="24" font-size="11">y/米</text>
  `, "无人机飞行高度时间图像");

  // Q15: 矩形翻折
  I["math9-sz1-q15"] = mWrap(340, 145, `
    <g stroke="#0f172a" stroke-width="1.5" fill="none" font-size="11">
      <rect x="65" y="25" width="210" height="90"/>
      <text x="55" y="22" stroke="none" fill="#0f172a">C</text><text x="278" y="22" stroke="none" fill="#0f172a">B</text>
      <text x="55" y="125" stroke="none" fill="#0f172a">D</text><text x="278" y="125" stroke="none" fill="#0f172a">A</text>
      <line x1="175" y1="25" x2="145" y2="115" stroke="#0284c7" stroke-width="1.8"/>
      <text x="175" y="18" stroke="none" fill="#0f172a">F</text><text x="145" y="128" stroke="none" fill="#0f172a">E</text>
      <text x="52" y="72" stroke="none" fill="#dc2626">G</text>
    </g>
  `, "矩形翻折最值问题图");

  // Q18, Q19, Q20, Q21, Q23, Q24, Q25
  I["math9-sz1-q18"] = mWrap(340, 140, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="80,35 260,35 220,105 40,105"/>
      <line x1="40" y1="105" x2="260" y2="35"/>
      <line x1="115" y1="80" x2="260" y2="35" opacity="0.3"/>
      <line x1="115" y1="80" x2="220" y2="105"/><line x1="185" y1="58" x2="80" y2="35"/>
      <text x="72" y="28" stroke="none" fill="#0f172a">D</text><text x="264" y="32" stroke="none" fill="#0f172a">C</text>
      <text x="30" y="114" stroke="none" fill="#0f172a">A</text><text x="224" y="114" stroke="none" fill="#0f172a">B</text>
      <text x="110" y="94" stroke="none" fill="#0f172a">E</text><text x="186" y="54" stroke="none" fill="#0f172a">F</text>
    </g>
  `, "平行四边形对角线证明图");

  I["math9-sz1-q19"] = mWrap(360, 155, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <line x1="60" y1="130" x2="300" y2="130"/><line x1="90" y1="30" x2="90" y2="130"/>
      <line x1="90" y1="60" x2="155" y2="60"/>
      <line x1="90" y1="30" x2="145" y2="15" stroke="#0284c7"/>
      <line x1="145" y1="15" x2="215" y2="130" stroke="#dc2626" stroke-dasharray="4 3"/>
      <text x="78" y="32" stroke="none" fill="#0f172a">M</text><text x="78" y="142" stroke="none" fill="#0f172a">E</text>
      <text x="148" y="15" stroke="none" fill="#0284c7">A(47°)</text><text x="158" y="64" stroke="none" fill="#0f172a">B</text>
      <text x="215" y="142" stroke="none" fill="#dc2626">C(60°)</text><text x="302" y="134" stroke="none" fill="#0f172a">H</text>
    </g>
  `, "抬启式水龙头示意图");

  I["math9-sz1-q20"] = mWrap(360, 155, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="180,25 70,125 290,125"/>
      <line x1="180" y1="25" x2="180" y2="125"/>
      <circle cx="180" cy="75" r="50" stroke="#0284c7"/>
      <line x1="218" y1="125" x2="180" y2="75" stroke="#dc2626"/>
      <text x="180" y="18" text-anchor="middle" stroke="none" fill="#0f172a">C</text>
      <text x="60" y="135" stroke="none" fill="#0f172a">A</text><text x="178" y="138" stroke="none" fill="#0f172a">D</text>
      <text x="218" y="138" stroke="none" fill="#dc2626">M</text><text x="294" y="135" stroke="none" fill="#0f172a">B</text>
    </g>
  `, "圆与直角三角形综合图");

  I["math9-sz1-q21"] = mWrap(420, 135, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="20" y="18" width="180" height="100" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="110" y="45" font-weight="600">体育测试人数表</text><text x="110" y="72" font-size="10">A:6  B:m  C:10  D:4  E:18</text>
      <rect x="220" y="18" width="180" height="100" rx="8" fill="#eff6ff" stroke="#3b82f6"/><text x="310" y="45" font-weight="600">扇形统计图</text><text x="310" y="72" font-size="10">A 占 12%</text>
    </g>
  `, "体育活动项目统计图表");

  I["math9-sz1-q23"] = mWrap(480, 150, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="18" y="18" width="210" height="112" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="123" y="45" font-weight="600">图1：H 在 y 轴正半轴</text><text x="123" y="75" font-size="10">y=-x+6 交 y=k/x 于 A(4,a)</text><text x="123" y="98" font-size="10">△AHC 以 AC 为斜边</text>
      <rect x="250" y="18" width="210" height="112" rx="8" fill="#eff6ff" stroke="#3b82f6"/><text x="355" y="45" font-weight="600">图2：AH 平分 ∠BAC</text><text x="355" y="75" font-size="10">H 在第二象限</text><text x="355" y="98" font-size="10">∠AHC = 90°</text>
    </g>
  `, "一次函数与反比例函数综合图");

  I["math9-sz1-q24"] = mWrap(360, 165, `
    <line x1="40" y1="125" x2="320" y2="125" stroke="#334155"/>
    <line x1="110" y1="20" x2="110" y2="145" stroke="#334155"/>
    <path d="M65,145 Q175,15 285,145" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <line x1="175" y1="25" x2="175" y2="140" stroke="#94a3b8" stroke-dasharray="4 3"/>
    <line x1="110" y1="58" x2="275" y2="125" stroke="#dc2626" stroke-width="1.6"/>
    <circle cx="220" cy="60" r="3.5" fill="#16a34a"/><text x="228" y="58" font-size="11" fill="#16a34a">P</text>
    <text x="68" y="138" font-size="11">A(-1,0)</text><text x="275" y="138" font-size="11">B</text><text x="95" y="60" font-size="11">C</text>
  `, "二次函数综合压轴图");

  I["math9-sz1-q25"] = mWrap(540, 130, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="120" height="90" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="75" y="45" font-weight="600">图1 旋转模型</text><text x="75" y="72" font-size="10">D在AC上，DB绕D顺转90°</text>
      <rect x="145" y="16" width="120" height="90" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="205" y="45" font-weight="600">图2 构造全等</text><text x="205" y="72" font-size="10">BC上截取CF=AD</text>
      <rect x="275" y="16" width="120" height="90" rx="6" fill="#eff6ff" stroke="#3b82f6"/><text x="335" y="45" font-weight="600">图3 类比分析</text><text x="335" y="72" font-size="10">D在AB上，CD绕D逆转90°</text>
      <rect x="405" y="16" width="120" height="90" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="465" y="45" font-weight="600">图4 学以致用</text><text x="465" y="72" font-size="10">▱ABCD，∠B=∠EAF=60°</text>
    </g>
  `, "几何旋转与全等压轴图");
})();