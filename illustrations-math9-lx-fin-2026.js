/**
 * 泉城学库 PRO · 2026年1月济南市历下区九年级数学期末考试（学情调研）1:1 矢量图示库
 * 全部采用高清晰度矢量 SVG，零剧透、零水印、可无限缩放
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function mWrap(w, h, body, label) {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || '数学原卷矢量图示'}" style="display:block;width:100%;height:auto;background:#ffffff;border-radius:10px;"><rect width="${w}" height="${h}" rx="10" fill="#fcfdff" stroke="#dbeafe" stroke-width="1.2"/>${body}</svg>`;
  }

  // Q1: 月壤砖主视图
  I["math9-lx-fin-q1"] = mWrap(520, 120, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="120" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="75" y="48" font-weight="600">题图：月壤砖</text><text x="75" y="72" font-size="10">宽底座+居中窄凸起</text>
      <rect x="145" y="16" width="85" height="85" rx="6" fill="#eff6ff" stroke="#3b82f6"/><text x="187" y="55" font-weight="600">A 倒T形</text>
      <rect x="240" y="16" width="85" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="282" y="55" font-weight="600">B 竖两格</text>
      <rect x="335" y="16" width="85" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="377" y="55" font-weight="600">C 正T形</text>
      <rect x="430" y="16" width="75" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="467" y="55" font-weight="600">D 横三格</text>
    </g>
  `, "月壤砖主视图");

  // Q3: 网格求 tanA
  I["math9-lx-fin-q3"] = mWrap(280, 145, `
    <g stroke="#0f172a" stroke-width="1.8" fill="none" font-size="11">
      <polygon points="85,30 85,115 205,115"/>
      <text x="85" y="22" text-anchor="middle" stroke="none" fill="#0f172a">A</text>
      <text x="72" y="122" stroke="none" fill="#0f172a">B</text>
      <text x="210" y="122" stroke="none" fill="#0f172a">C</text>
      <text x="65" y="75" stroke="none" fill="#475569">3</text>
      <text x="145" y="130" stroke="none" fill="#475569">4</text>
    </g>
  `, "直角三角形ABC求tanA");

  // Q4: 圆周角
  I["math9-lx-fin-q4"] = mWrap(260, 145, `
    <circle cx="130" cy="72" r="52" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="130" cy="72" r="2.5" fill="#0f172a"/>
    <polygon points="130,72 95,108 165,108" fill="none" stroke="#0284c7" stroke-width="1.5"/>
    <polyline points="95,108 165,35 165,108" fill="none" stroke="#dc2626" stroke-width="1.5"/>
    <text x="122" y="66" font-size="11">O</text><text x="85" y="116" font-size="11">A</text>
    <text x="170" y="116" font-size="11">B</text><text x="170" y="34" font-size="11">C</text>
  `, "圆心角与圆周角图");

  // Q6: 圆内接正五边形
  I["math9-lx-fin-q6"] = mWrap(260, 145, `
    <circle cx="130" cy="72" r="52" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <polygon points="130,20 80,56 99,114 161,114 180,56" fill="none" stroke="#0284c7" stroke-width="1.6"/>
    <line x1="130" y1="72" x2="99" y2="114" stroke="#dc2626" stroke-width="1.6"/>
    <text x="130" y="15" text-anchor="middle" font-size="11">A</text>
    <text x="68" y="58" font-size="11">B</text><text x="90" y="126" font-size="11">C</text>
    <text x="164" y="126" font-size="11">D</text><text x="184" y="58" font-size="11">E</text>
    <text x="134" y="70" font-size="11">O</text>
  `, "圆内接正五边形图");

  // Q7: 二次函数图象
  I["math9-lx-fin-q7"] = mWrap(280, 145, `
    <line x1="40" y1="100" x2="240" y2="100" stroke="#334155"/>
    <line x1="90" y1="20" x2="90" y2="135" stroke="#334155"/>
    <path d="M80,45 Q130,155 180,45" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <text x="178" y="114" font-size="11">1</text>
  `, "二次函数图象判断图");

  // Q8: 扇形阴影面积
  I["math9-lx-fin-q8"] = mWrap(280, 145, `
    <path d="M140,25 L90,95 A85,85 0 0,0 190,95 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
    <path d="M190,95 A85,85 0 0,0 140,25" fill="none" stroke="#0284c7" stroke-width="1.6"/>
    <text x="140" y="19" text-anchor="middle" font-size="11">O</text>
    <text x="78" y="102" font-size="11">A</text><text x="195" y="102" font-size="11">B</text>
    <text x="130" y="124" font-size="11">C</text>
  `, "扇形阴影面积图");

  // Q9: 等边三角形动点
  I["math9-lx-fin-q9"] = mWrap(280, 145, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="140,25 75,120 205,120"/>
      <polyline points="140,25 115,120 175,75" stroke="#0284c7"/>
      <text x="140" y="18" text-anchor="middle" stroke="none" fill="#0f172a">C</text>
      <text x="64" y="128" stroke="none" fill="#0f172a">A</text><text x="208" y="128" stroke="none" fill="#0f172a">B</text>
      <text x="112" y="133" stroke="none" fill="#0284c7">D</text><text x="180" y="75" stroke="none" fill="#0284c7">E</text>
    </g>
  `, "等边三角形动点最值图");

  // Q13, Q14, Q15, Q17, Q18, Q20, Q21, Q22, Q23, Q24, Q25
  I["math9-lx-fin-q13"] = mWrap(260, 140, `
    <circle cx="130" cy="70" r="50" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <polygon points="95,38 92,102 162,105 168,42" fill="none" stroke="#0284c7" stroke-width="1.6"/>
    <text x="84" y="36" font-size="11">A</text><text x="80" y="110" font-size="11">B</text>
    <text x="166" y="114" font-size="11">C</text><text x="172" y="40" font-size="11">D</text>
  `, "圆内接四边形ABCD");

  I["math9-lx-fin-q14"] = mWrap(280, 135, `
    <line x1="40" y1="95" x2="240" y2="95" stroke="#334155"/>
    <line x1="190" y1="20" x2="190" y2="125" stroke="#334155"/>
    <path d="M95,120 Q135,35 190,45" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <text x="95" y="108" font-size="11">-3</text>
  `, "二次函数部分图象");

  I["math9-lx-fin-q15"] = mWrap(300, 140, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="150,30 60,115 240,115"/>
      <line x1="195" y1="72" x2="150" y2="115" stroke="#0284c7"/>
      <line x1="195" y1="72" x2="105" y2="72" stroke="#dc2626"/>
      <text x="150" y="22" text-anchor="middle" stroke="none" fill="#0f172a">A(120°)</text>
      <text x="48" y="122" stroke="none" fill="#0f172a">B</text><text x="244" y="122" stroke="none" fill="#0f172a">C</text>
      <text x="200" y="70" stroke="none" fill="#0284c7">D</text><text x="148" y="128" stroke="none" fill="#0284c7">E</text>
      <text x="92" y="72" stroke="none" fill="#dc2626">F</text>
    </g>
  `, "等腰三角形折叠问题图");

  I["math9-lx-fin-q17"] = mWrap(280, 140, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="140,20 65,120 215,120"/>
      <line x1="96" y1="78" x2="184" y2="78" stroke="#0284c7"/>
      <line x1="140" y1="20" x2="140" y2="120" stroke="#dc2626"/>
      <text x="140" y="15" text-anchor="middle" stroke="none" fill="#0f172a">A</text>
      <text x="55" y="128" stroke="none" fill="#0f172a">B</text><text x="218" y="128" stroke="none" fill="#0f172a">C</text>
      <text x="84" y="78" stroke="none" fill="#0284c7">D</text><text x="188" y="78" stroke="none" fill="#0284c7">E</text>
      <text x="145" y="74" stroke="none" fill="#dc2626">G</text><text x="138" y="132" stroke="none" fill="#dc2626">F</text>
    </g>
  `, "相似三角形与角平分线图");

  I["math9-lx-fin-q18"] = mWrap(280, 140, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="75,115 215,115 170,35"/>
      <line x1="170" y1="35" x2="170" y2="115" stroke="#0284c7"/>
      <text x="64" y="122" stroke="none" fill="#0f172a">A</text><text x="218" y="122" stroke="none" fill="#0f172a">C</text>
      <text x="170" y="26" stroke="none" fill="#0f172a">B</text><text x="168" y="128" stroke="none" fill="#0284c7">D</text>
    </g>
  `, "等腰三角形三角函数图");

  I["math9-lx-fin-q20"] = mWrap(340, 140, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <line x1="40" y1="115" x2="300" y2="115"/>
      <line x1="250" y1="45" x2="250" y2="115"/>
      <line x1="250" y1="45" x2="185" y2="115" stroke="#0284c7"/>
      <line x1="250" y1="45" x2="75" y2="115" stroke="#dc2626"/>
      <text x="254" y="42" stroke="none" fill="#0f172a">P</text>
      <text x="182" y="128" stroke="none" fill="#0284c7">A(20°)</text>
      <text x="72" y="128" stroke="none" fill="#dc2626">B(4.5°)</text>
    </g>
  `, "地铁无障碍通道坡度图");

  I["math9-lx-fin-q21"] = mWrap(320, 145, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="60,120 260,120 215,35"/>
      <circle cx="160" cy="120" r="45" stroke="#0284c7"/>
      <line x1="260" y1="120" x2="132" y2="85" stroke="#dc2626"/>
      <text x="48" y="124" stroke="none" fill="#0f172a">A</text><text x="264" y="124" stroke="none" fill="#0f172a">B</text>
      <text x="218" y="28" stroke="none" fill="#0f172a">C</text><text x="115" y="132" stroke="none" fill="#0284c7">D</text>
      <text x="122" y="82" stroke="none" fill="#dc2626">E</text>
    </g>
  `, "圆切线与角平分线证明图");

  I["math9-lx-fin-q22"] = mWrap(320, 150, `
    <line x1="40" y1="125" x2="260" y2="125" stroke="#334155"/>
    <line x1="65" y1="20" x2="65" y2="135" stroke="#334155"/>
    <rect x="245" y="30" width="16" height="95" fill="#0f172a"/>
    <path d="M65,125 Q155,15 245,75" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <text x="232" y="75" font-size="11" fill="#dc2626">A</text>
    <text x="266" y="45" font-size="11">高楼</text>
  `, "消防水枪抛物线图");

  I["math9-lx-fin-q23"] = mWrap(480, 145, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="140" height="105" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="85" y="45" font-weight="600">图1：D(-5/3, 0)</text><text x="85" y="75" font-size="10">正方形ABCD边长3，B在y=k/x上</text>
      <rect x="170" y="16" width="140" height="105" rx="8" fill="#eff6ff" stroke="#3b82f6"/><text x="240" y="45" font-weight="600">图2：D' 与 O 重合</text><text x="240" y="75" font-size="10">求 △OEF 面积</text>
      <rect x="325" y="16" width="140" height="105" rx="8" fill="#f0fdf4" stroke="#16a34a"/><text x="395" y="45" font-weight="600">图3：tan∠B'EF=3/4</text><text x="395" y="75" font-size="10">向右平移 m (0&lt;m&lt;3)</text>
    </g>
  `, "正方形与反比例函数综合图");

  I["math9-lx-fin-q24"] = mWrap(320, 150, `
    <line x1="40" y1="115" x2="280" y2="115" stroke="#334155"/>
    <line x1="110" y1="20" x2="110" y2="140" stroke="#334155"/>
    <path d="M75,135 Q150,10 225,135" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <line x1="110" y1="45" x2="215" y2="115" stroke="#dc2626"/>
    <line x1="185" y1="35" x2="185" y2="125" stroke="#16a34a" stroke-dasharray="4 3"/>
    <text x="68" y="128" font-size="11">A(-1,0)</text><text x="218" y="128" font-size="11">B(3,0)</text>
    <text x="96" y="48" font-size="11">C</text><text x="190" y="45" font-size="11" fill="#16a34a">D</text>
  `, "二次函数与对称点压轴图");

  I["math9-lx-fin-q25"] = mWrap(480, 145, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="140" height="105" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="85" y="45" font-weight="600">图1：CD = 2AD</text><text x="85" y="75" font-size="10">∠DAF=∠EDC，证 CE=2DG</text>
      <rect x="170" y="16" width="140" height="105" rx="8" fill="#eff6ff" stroke="#3b82f6"/><text x="240" y="45" font-weight="600">图2：H 为 GE 中点</text><text x="240" y="75" font-size="10">CD=4，求 CH 最小值</text>
      <rect x="325" y="16" width="140" height="105" rx="8" fill="#fef3c7" stroke="#d97706"/><text x="395" y="45" font-weight="600">图3：M 为 AB 中点</text><text x="395" y="75" font-size="10">NG=m, GF=n, 求 AN</text>
    </g>
  `, "矩形相似与中点最值压轴图");
})();