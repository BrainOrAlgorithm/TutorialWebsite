/**
 * 泉城学库 PRO · 2026年11月济南市历下区九年级数学期中考试（学情调研）1:1 矢量图示库
 * 全部采用高清晰度矢量 SVG，零剧透、零水印、可无限缩放
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function mWrap(w, h, body, label) {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || '数学原卷矢量图示'}" style="display:block;width:100%;height:auto;background:#ffffff;border-radius:10px;"><rect width="${w}" height="${h}" rx="10" fill="#fcfdff" stroke="#dbeafe" stroke-width="1.2"/>${body}</svg>`;
  }

  // Q2: 平行线分线段成比例
  I["math9-lx-mid-q2"] = mWrap(320, 145, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <line x1="40" y1="30" x2="280" y2="30"/><text x="28" y="34" stroke="none" fill="#0f172a">a</text>
      <line x1="40" y1="68" x2="280" y2="68"/><text x="28" y="72" stroke="none" fill="#0f172a">b</text>
      <line x1="40" y1="120" x2="280" y2="120"/><text x="28" y="124" stroke="none" fill="#0f172a">c</text>
      <line x1="125" y1="15" x2="75" y2="135" stroke="#0284c7"/>
      <line x1="205" y1="15" x2="230" y2="135" stroke="#dc2626"/>
      <text x="128" y="25" stroke="none" fill="#0f172a">A</text><text x="108" y="63" stroke="none" fill="#0f172a">C</text><text x="86" y="115" stroke="none" fill="#0f172a">E</text>
      <text x="214" y="25" stroke="none" fill="#0f172a">B</text><text x="222" y="63" stroke="none" fill="#0f172a">D</text><text x="234" y="115" stroke="none" fill="#0f172a">F</text>
    </g>
  `, "平行线分线段成比例图");

  // Q4: 相似四边形
  I["math9-lx-mid-q4"] = mWrap(420, 140, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="45,55 65,115 165,115 135,30"/>
      <text x="35" y="55" stroke="none" fill="#0f172a">A</text><text x="55" y="128" stroke="none" fill="#0f172a">B</text>
      <text x="168" y="128" stroke="none" fill="#0f172a">C</text><text x="138" y="25" stroke="none" fill="#0f172a">D</text>
      <polygon points="245,65 260,110 335,110 315,45" stroke="#0284c7"/>
      <text x="233" y="65" stroke="none" fill="#0284c7">A'</text><text x="250" y="123" stroke="none" fill="#0284c7">B'</text>
      <text x="338" y="123" stroke="none" fill="#0284c7">C'</text><text x="318" y="42" stroke="none" fill="#0284c7">D'</text>
    </g>
  `, "相似四边形ABCD与A'B'C'D'");

  // Q5: 4x4 网格相似三角形
  I["math9-lx-mid-q5"] = mWrap(320, 145, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="25" y="18" width="120" height="108" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="85" y="48" font-weight="600">△ABC (4×4 网格)</text>
      <text x="85" y="75" font-size="10">直角边 2√2 与 √2 (2:1)</text>
      <rect x="165" y="18" width="135" height="108" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
      <text x="232" y="48" font-weight="600">选项 A/B/C/D</text>
      <text x="232" y="75" font-size="10">比较三边比例与夹角</text>
    </g>
  `, "4x4网格相似三角形");

  // Q8: 一次函数与二次函数图象
  I["math9-lx-mid-q8"] = mWrap(520, 115, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="115" height="80" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="72" y="48" font-weight="600">A</text><text x="72" y="72" font-size="10">抛物线向上, 直线斜正</text>
      <rect x="140" y="16" width="115" height="80" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="197" y="48" font-weight="600">B</text><text x="197" y="72" font-size="10">抛物线向下, 直线斜负</text>
      <rect x="265" y="16" width="115" height="80" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="322" y="48" font-weight="600">C</text><text x="322" y="72" font-size="10">抛物线向下, 直线斜正</text>
      <rect x="390" y="16" width="115" height="80" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="447" y="48" font-weight="600">D</text><text x="447" y="72" font-size="10">抛物线向上, 直线斜负</text>
    </g>
  `, "一次函数与二次函数图象");

  // Q9: 等腰三角形黄金分割
  I["math9-lx-mid-q9"] = mWrap(320, 150, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="75,125 225,125 185,30"/>
      <polygon points="185,30 125,30 75,125" stroke="#0284c7"/>
      <line x1="125" y1="30" x2="225" y2="125" stroke="#dc2626"/>
      <text x="65" y="135" stroke="none" fill="#0f172a">A</text><text x="228" y="135" stroke="none" fill="#0f172a">B</text>
      <text x="188" y="25" stroke="none" fill="#0f172a">C</text><text x="115" y="25" stroke="none" fill="#0284c7">D</text>
      <text x="155" y="72" stroke="none" fill="#dc2626">O</text>
    </g>
  `, "等腰三角形黄金分割图");

  // Q10: 二次函数图象
  I["math9-lx-mid-q10"] = mWrap(320, 155, `
    <line x1="40" y1="95" x2="280" y2="95" stroke="#334155"/>
    <line x1="200" y1="20" x2="200" y2="140" stroke="#334155"/>
    <path d="M75,30 Q145,165 215,30" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <line x1="145" y1="25" x2="145" y2="135" stroke="#94a3b8" stroke-dasharray="4 3"/>
    <text x="135" y="145" font-size="11" fill="#0f172a">x=-2</text>
  `, "二次函数对称轴x=-2图象");

  // Q12, Q13, Q14, Q15, Q17, Q18, Q21, Q22, Q23, Q24, Q25
  I["math9-lx-mid-q12"] = mWrap(280, 140, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="140,20 60,120 220,120"/>
      <line x1="95" y1="76" x2="220" y2="120" stroke="#0284c7"/>
      <text x="140" y="15" text-anchor="middle" stroke="none" fill="#0f172a">A</text>
      <text x="50" y="128" stroke="none" fill="#0f172a">B</text><text x="224" y="128" stroke="none" fill="#0f172a">C</text>
      <text x="82" y="75" stroke="none" fill="#0284c7">D</text>
    </g>
  `, "相似三角形判定图");

  I["math9-lx-mid-q13"] = mWrap(300, 145, `
    <line x1="40" y1="100" x2="260" y2="100" stroke="#334155"/>
    <line x1="80" y1="20" x2="80" y2="135" stroke="#334155"/>
    <path d="M95,30 Q165,165 235,30" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <text x="122" y="114" font-size="11">1</text><text x="198" y="114" font-size="11">3</text>
  `, "二次函数与不等式解集");

  I["math9-lx-mid-q14"] = mWrap(300, 140, `
    <g stroke="#0f172a" stroke-width="1.8" fill="none" font-size="11">
      <line x1="55" y1="30" x2="230" y2="30"/><line x1="55" y1="30" x2="55" y2="115"/>
      <line x1="55" y1="110" x2="210" y2="110" stroke="#0284c7" stroke-dasharray="5 3"/>
      <line x1="210" y1="30" x2="210" y2="110" stroke="#0284c7" stroke-dasharray="5 3"/>
      <text x="42" y="28" stroke="none" fill="#0f172a">A</text><text x="42" y="118" stroke="none" fill="#0f172a">B</text>
      <text x="214" y="118" stroke="none" fill="#0284c7">C</text><text x="214" y="28" stroke="none" fill="#0284c7">D</text>
    </g>
  `, "墙角围矩形最大面积");

  I["math9-lx-mid-q15"] = mWrap(320, 140, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <rect x="65" y="25" width="190" height="90"/>
      <line x1="65" y1="115" x2="255" y2="25"/>
      <line x1="65" y1="70" x2="255" y2="115" stroke="#0284c7"/>
      <text x="54" y="25" stroke="none" fill="#0f172a">A</text><text x="54" y="122" stroke="none" fill="#0f172a">B</text>
      <text x="260" y="122" stroke="none" fill="#0f172a">C</text><text x="260" y="25" stroke="none" fill="#0f172a">D</text>
      <text x="52" y="72" stroke="none" fill="#0284c7">E</text>
    </g>
  `, "矩形翻折求DG图");

  I["math9-lx-mid-q17"] = mWrap(320, 140, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <rect x="65" y="25" width="190" height="90"/>
      <polyline points="65,25 110,115 255,65" stroke="#0284c7" stroke-width="2"/>
      <text x="54" y="25" stroke="none" fill="#0f172a">A</text><text x="54" y="122" stroke="none" fill="#0f172a">B</text>
      <text x="108" y="128" stroke="none" fill="#0284c7">E</text><text x="260" y="122" stroke="none" fill="#0f172a">C</text>
      <text x="260" y="68" stroke="none" fill="#0284c7">F</text><text x="260" y="25" stroke="none" fill="#0f172a">D</text>
    </g>
  `, "矩形一线三垂直相似图");

  I["math9-lx-mid-q18"] = mWrap(320, 140, `
    <g stroke="#0f172a" stroke-width="1.5" fill="none" font-size="11">
      <line x1="40" y1="85" x2="280" y2="85"/><line x1="160" y1="15" x2="160" y2="130"/>
      <polygon points="160,85 180,35 100,25 80,68" fill="#eff6ff" stroke="#0284c7"/>
      <text x="165" y="96" stroke="none" fill="#0f172a">O</text>
      <text x="182" y="34" stroke="none" fill="#0284c7">A(1,3)</text>
      <text x="85" y="22" stroke="none" fill="#0284c7">B(-3,4)</text>
      <text x="48" y="70" stroke="none" fill="#0284c7">C(-4,1)</text>
    </g>
  `, "平面直角坐标系位似变换图");

  I["math9-lx-mid-q21"] = mWrap(320, 140, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <line x1="50" y1="115" x2="270" y2="115"/>
      <line x1="75" y1="25" x2="75" y2="115" stroke-width="2.5"/>
      <line x1="245" y1="75" x2="245" y2="115" stroke-width="2.5"/>
      <line x1="75" y1="25" x2="245" y2="115" stroke="#0284c7"/>
      <line x1="245" y1="75" x2="75" y2="115" stroke="#0284c7"/>
      <line x1="190" y1="85" x2="190" y2="115" stroke="#dc2626"/>
      <text x="62" y="25" stroke="none" fill="#0f172a">A</text><text x="62" y="125" stroke="none" fill="#0f172a">B</text>
      <text x="250" y="75" stroke="none" fill="#0f172a">C</text><text x="250" y="125" stroke="none" fill="#0f172a">D</text>
      <text x="186" y="78" stroke="none" fill="#dc2626">M</text><text x="186" y="128" stroke="none" fill="#dc2626">N</text>
    </g>
  `, "交叉立柱相似求高图");

  I["math9-lx-mid-q22"] = mWrap(320, 145, `
    <line x1="40" y1="120" x2="280" y2="120" stroke="#334155"/>
    <line x1="70" y1="20" x2="70" y2="135" stroke="#334155"/>
    <path d="M70,120 Q150,15 230,120" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <text x="228" y="134" font-size="11">6</text><text x="42" y="55" font-size="11">4.5</text>
  `, "抛物线拱门示意图");

  I["math9-lx-mid-q23"] = mWrap(320, 140, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="160,25 60,115 260,115"/>
      <line x1="100" y1="78" x2="125" y2="115" stroke="#0284c7"/>
      <line x1="125" y1="115" x2="210" y2="70" stroke="#dc2626"/>
      <text x="160" y="18" text-anchor="middle" stroke="none" fill="#0f172a">B</text>
      <text x="48" y="124" stroke="none" fill="#0f172a">A</text><text x="122" y="128" stroke="none" fill="#0f172a">D</text><text x="264" y="124" stroke="none" fill="#0f172a">C</text>
      <text x="86" y="75" stroke="none" fill="#0284c7">P</text><text x="215" y="68" stroke="none" fill="#dc2626">Q</text>
    </g>
  `, "等腰三角形动点相似图");

  I["math9-lx-mid-q24"] = mWrap(460, 145, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="18" y="18" width="205" height="108" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="120" y="45" font-weight="600">图1：PH⊥AC 求最大值</text><text x="120" y="75" font-size="10">A(-4,0), B(2,0), C(0,4)</text>
      <rect x="238" y="18" width="205" height="108" rx="8" fill="#eff6ff" stroke="#3b82f6"/><text x="340" y="45" font-weight="600">图2：∠BGP = 45°</text><text x="340" y="75" font-size="10">G 为 AC 中点，P 在 y 轴右侧</text>
    </g>
  `, "二次函数综合压轴图");

  I["math9-lx-mid-q25"] = mWrap(460, 145, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="18" y="18" width="205" height="108" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="120" y="45" font-weight="600">图1：E 为 AB 中点</text><text x="120" y="75" font-size="10">菱形ABCD，∠ABC=60°</text>
      <rect x="238" y="18" width="205" height="108" rx="8" fill="#eff6ff" stroke="#3b82f6"/><text x="340" y="45" font-weight="600">图2：连接 AF</text><text x="340" y="75" font-size="10">BC=m, BE=n, 证∠FAE=∠FCE</text>
    </g>
  `, "菱形相似与几何压轴图");
})();