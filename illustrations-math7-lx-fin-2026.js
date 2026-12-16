/**
 * 泉城学库 PRO · 2026年1月济南市历下区七年级数学期末考试（学情调研）1:1 矢量图示库
 * 全部采用高清晰度矢量 SVG，零剧透、零水印、可无限缩放
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function mWrap(w, h, body, label) {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || '数学原卷矢量图示'}" style="display:block;width:100%;height:auto;background:#ffffff;border-radius:10px;"><rect width="${w}" height="${h}" rx="10" fill="#fcfdff" stroke="#dbeafe" stroke-width="1.2"/>${body}</svg>`;
  }

  // Q2: 临沭柳编旋转体
  I["math7-lx-fin-q2"] = mWrap(520, 120, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="120" height="85" rx="6" fill="#eff6ff" stroke="#3b82f6"/><text x="75" y="48" font-weight="600">第2题图</text><text x="75" y="72" font-size="10">竖直对称轴+内凹弧</text>
      <rect x="145" y="16" width="85" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="187" y="55" font-weight="600">A 直斜筒</text>
      <rect x="240" y="16" width="85" height="85" rx="6" fill="#ecfdf5" stroke="#10b981"/><text x="282" y="55" font-weight="600">B 束腰筒</text>
      <rect x="335" y="16" width="85" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="377" y="55" font-weight="600">C 细颈瓶</text>
      <rect x="430" y="16" width="75" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="467" y="55" font-weight="600">D 鼓形筐</text>
    </g>
  `, "临沭柳编旋转体示意图");

  // Q8: 2020~2024 GDP 与增长率统计图
  I["math7-lx-fin-q8"] = mWrap(440, 160, `
    <line x1="45" y1="130" x2="395" y2="130" stroke="#334155"/>
    <rect x="70" y="65" width="32" height="65" fill="#93c5fd"/><text x="86" y="145" text-anchor="middle" font-size="10">2020</text>
    <rect x="135" y="55" width="32" height="75" fill="#93c5fd"/><text x="151" y="145" text-anchor="middle" font-size="10">2021</text>
    <rect x="200" y="50" width="32" height="80" fill="#93c5fd"/><text x="216" y="145" text-anchor="middle" font-size="10">2022</text>
    <rect x="265" y="44" width="32" height="86" fill="#93c5fd"/><text x="281" y="145" text-anchor="middle" font-size="10">2023</text>
    <rect x="330" y="38" width="32" height="92" fill="#93c5fd"/><text x="346" y="145" text-anchor="middle" font-size="10">2024</text>
    <polyline points="86,105 151,55 216,95 281,78 346,82" fill="none" stroke="#dc2626" stroke-width="2"/>
    <text x="220" y="22" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">2020~2024年国内生产总值及增长速度</text>
  `, "2020-2024年GDP及增长速度统计图");

  // Q10: 黑白圆点规律
  I["math7-lx-fin-q10"] = mWrap(480, 120, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="95" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="62" y="48" font-weight="600">图①</text><text x="62" y="72" font-size="10">2 个黑点</text>
      <rect x="125" y="16" width="105" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="177" y="48" font-weight="600">图②</text><text x="177" y="72" font-size="10">8 个黑点 (3×3-1)</text>
      <rect x="245" y="16" width="105" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="297" y="48" font-weight="600">图③</text><text x="297" y="72" font-size="10">17 个黑点</text>
      <rect x="365" y="16" width="100" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="415" y="48" font-weight="600">图④</text><text x="415" y="72" font-size="10">5×7 阵列</text>
    </g>
  `, "黑白圆点规律图");

  // Q14, Q15, Q19, Q21, Q23, Q24, Q25
  I["math7-lx-fin-q14"] = mWrap(400, 130, `
    <g stroke="#0f172a" stroke-width="1.5" fill="none" font-size="11">
      <rect x="45" y="25" width="85" height="85" fill="#eff6ff"/><text x="87" y="72" text-anchor="middle" stroke="none" fill="#0f172a">S₁=(a+b)²</text>
      <rect x="195" y="35" width="135" height="65" fill="#fef3c7"/><text x="262" y="72" text-anchor="middle" stroke="none" fill="#0f172a">S₂=(a+2b)(a-b)</text>
    </g>
  `, "正方形与长方形面积比较图");

  I["math7-lx-fin-q15"] = mWrap(340, 140, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <rect x="65" y="65" width="55" height="55"/>
      <rect x="120" y="35" width="85" height="85"/>
      <polygon points="65,65 120,65 65,120" fill="#cbd5e1" opacity="0.6"/>
      <polygon points="120,35 205,35 120,65" fill="#cbd5e1" opacity="0.6"/>
      <line x1="120" y1="65" x2="205" y2="120" stroke="#0284c7"/>
      <text x="54" y="65" stroke="none" fill="#0f172a">A</text><text x="54" y="128" stroke="none" fill="#0f172a">B</text>
      <text x="116" y="132" stroke="none" fill="#0f172a">C</text><text x="208" y="128" stroke="none" fill="#0f172a">E</text>
      <text x="108" y="62" stroke="none" fill="#0f172a">D</text><text x="108" y="32" stroke="none" fill="#0f172a">G</text>
      <text x="208" y="32" stroke="none" fill="#0f172a">F</text>
    </g>
  `, "双正方形拼接阴影面积图");

  I["math7-lx-fin-q19"] = mWrap(300, 145, `
    <g stroke="#0f172a" stroke-width="1.4" fill="none" font-size="11">
      <line x1="50" y1="75" x2="250" y2="75"/><line x1="150" y1="15" x2="150" y2="135"/>
      <line x1="150" y1="75" x2="120" y2="25" stroke="#0284c7" stroke-width="1.8"/><text x="112" y="24" stroke="none" fill="#0284c7">A(北偏西20°)</text>
      <line x1="150" y1="75" x2="195" y2="30" stroke="#16a34a" stroke-width="1.8"/><text x="198" y="32" stroke="none" fill="#16a34a">C</text>
      <line x1="150" y1="75" x2="235" y2="92" stroke="#dc2626" stroke-width="1.8"/><text x="235" y="104" stroke="none" fill="#dc2626">B(南偏东80°)</text>
      <text x="154" y="20" stroke="none" fill="#0f172a">北</text>
    </g>
  `, "大明湖超然楼方位角图");

  I["math7-lx-fin-q21"] = mWrap(320, 140, `
    <rect x="45" y="20" width="230" height="100" fill="none" stroke="#334155" stroke-dasharray="5 3"/>
    <rect x="80" y="42" width="160" height="56" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
    <text x="160" y="74" text-anchor="middle" font-size="11" fill="#0f172a">原苗圃 3a × 2a (四周各扩 x 米)</text>
  `, "长方形苗圃扩建示意图");

  I["math7-lx-fin-q23"] = mWrap(460, 145, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="18" y="18" width="205" height="108" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="120" y="45" font-weight="600">条形统计图 (共40人)</text><text x="120" y="75" font-size="10">0部:2  3部:10  4部:8</text>
      <rect x="238" y="18" width="205" height="108" rx="8" fill="#eff6ff" stroke="#3b82f6"/><text x="340" y="45" font-weight="600">扇形统计图</text><text x="340" y="75" font-size="10">1部占 n%</text>
    </g>
  `, "名著阅读情况统计图表");

  I["math7-lx-fin-q24"] = mWrap(520, 130, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="155" height="90" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="92" y="45" font-weight="600">图1 初始拼接</text><text x="92" y="72" font-size="10">∠AOB=90°, ∠COD=30°</text>
      <rect x="182" y="16" width="155" height="90" rx="6" fill="#eff6ff" stroke="#3b82f6"/><text x="259" y="45" font-weight="600">图2 OB在∠DOC内</text><text x="259" y="72" font-size="10">OA平分∠MOD</text>
      <rect x="349" y="16" width="155" height="90" rx="6" fill="#f0fdf4" stroke="#16a34a"/><text x="426" y="45" font-weight="600">图3 OB在∠MOD内</text><text x="426" y="72" font-size="10">探究∠AOD与∠BOC关系</text>
    </g>
  `, "直角三角板旋转变换图");

  I["math7-lx-fin-q25"] = mWrap(360, 90, `
    <line x1="40" y1="45" x2="320" y2="45" stroke="#0f172a" stroke-width="2"/>
    <circle cx="50" cy="45" r="3.5" fill="#0f172a"/><text x="50" y="65" text-anchor="middle" font-size="11">A</text>
    <circle cx="155" cy="45" r="3.5" fill="#0284c7"/><text x="155" y="65" text-anchor="middle" font-size="11">P</text>
    <circle cx="205" cy="45" r="3.5" fill="#0f172a"/><text x="205" y="65" text-anchor="middle" font-size="11">B</text>
    <circle cx="255" cy="45" r="3.5" fill="#dc2626"/><text x="255" y="65" text-anchor="middle" font-size="11">C</text>
    <circle cx="310" cy="45" r="3.5" fill="#0f172a"/><text x="310" y="65" text-anchor="middle" font-size="11">M</text>
  `, "线段二倍点动点示意图");
})();