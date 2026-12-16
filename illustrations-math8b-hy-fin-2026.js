/**
 * 泉城学库 PRO · 2026年6月济南市槐荫区八年级下学期数学期末质量检测 1:1 矢量图示库
 * 全部采用高清晰度矢量 SVG，零剧透、零水印、可无限缩放
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function mWrap(w, h, body, label) {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || '数学原卷矢量图示'}" style="display:block;width:100%;height:auto;background:#ffffff;border-radius:10px;"><rect width="${w}" height="${h}" rx="10" fill="#fcfdff" stroke="#dbeafe" stroke-width="1.2"/>${body}</svg>`;
  }

  // Q2: 六角宫灯正视图
  I["math8b-hy26-q2"] = mWrap(480, 115, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="110" height="80" rx="6" fill="#eff6ff" stroke="#3b82f6"/><text x="70" y="48" font-weight="600">正六棱柱</text><text x="70" y="70" font-size="10">正面看三个立面</text>
      <rect x="135" y="16" width="75" height="80" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="172" y="58" font-weight="600">A 单矩形</text>
      <rect x="220" y="16" width="75" height="80" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="257" y="58" font-weight="600">B 二分矩形</text>
      <rect x="305" y="16" width="85" height="80" rx="6" fill="#ecfdf5" stroke="#10b981"/><text x="347" y="58" font-weight="600">C 窄宽窄三格</text>
      <rect x="400" y="16" width="65" height="80" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="432" y="58" font-weight="600">D 六边形</text>
    </g>
  `, "六角宫灯正视图");

  // Q7: 直角三角形斜边中线
  I["math8b-hy26-q7"] = mWrap(260, 125, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="65,100 195,100 195,30"/>
      <line x1="195" y1="100" x2="130" y2="65" stroke="#0284c7"/>
      <text x="54" y="106" stroke="none" fill="#0f172a">B</text><text x="200" y="106" stroke="none" fill="#0f172a">C(90°)</text>
      <text x="200" y="30" stroke="none" fill="#0f172a">A</text><text x="122" y="60" stroke="none" fill="#0284c7">D</text>
    </g>
  `, "直角三角形斜边中线图");

  // Q8: 正方形与等边三角形
  I["math8b-hy26-q8"] = mWrap(240, 135, `
    <rect x="65" y="20" width="110" height="95" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <polygon points="65,115 175,115 120,35" fill="#eff6ff" stroke="#0284c7" stroke-width="1.5"/>
    <line x1="175" y1="20" x2="120" y2="35" stroke="#dc2626"/>
    <text x="54" y="22" font-size="11">A</text><text x="180" y="22" font-size="11">B</text>
    <text x="180" y="118" font-size="11">C</text><text x="54" y="118" font-size="11">D</text>
    <text x="118" y="30" font-size="11" fill="#0284c7">E</text>
  `, "正方形与等边三角形求角图");

  // Q10: 菱形中点全等
  I["math8b-hy26-q10"] = mWrap(280, 130, `
    <g stroke="#0f172a" stroke-width="1.5" fill="none" font-size="11">
      <polygon points="85,30 215,30 175,105 45,105"/>
      <line x1="85" y1="30" x2="175" y2="105" stroke="#94a3b8"/>
      <line x1="85" y1="30" x2="110" y2="105" stroke="#0284c7"/>
      <line x1="175" y1="105" x2="65" y2="68" stroke="#dc2626"/>
      <text x="74" y="28" stroke="none" fill="#0f172a">D</text><text x="218" y="28" stroke="none" fill="#0f172a">C</text>
      <text x="178" y="116" stroke="none" fill="#0f172a">B</text><text x="34" y="112" stroke="none" fill="#0f172a">A(60°)</text>
      <text x="108" y="118" stroke="none" fill="#0284c7">E</text><text x="52" y="68" stroke="none" fill="#dc2626">F</text>
    </g>
  `, "菱形中点全等综合图");

  // Q16, Q20, Q22, Q25, Q26
  I["math8b-hy26-q16"] = mWrap(300, 130, `
    <rect x="65" y="20" width="170" height="90" fill="none" stroke="#0f172a" stroke-dasharray="4 3"/>
    <line x1="65" y1="65" x2="235" y2="65" stroke="#94a3b8" stroke-dasharray="4 3"/>
    <text x="54" y="22" font-size="11">A</text><text x="238" y="22" font-size="11">D</text>
    <text x="238" y="114" font-size="11">C</text><text x="54" y="114" font-size="11">B</text>
    <text x="52" y="68" font-size="11">G</text><text x="238" y="68" font-size="11">M</text>
  `, "矩形三次折叠求EI图");

  I["math8b-hy26-q20"] = mWrap(280, 130, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="80,25 195,25 165,105 50,105"/>
      <line x1="80" y1="25" x2="165" y2="105"/>
      <line x1="50" y1="105" x2="112" y2="55" stroke="#0284c7"/>
      <line x1="195" y1="25" x2="132" y2="75" stroke="#dc2626"/>
      <text x="72" y="22" stroke="none" fill="#0f172a">D</text><text x="198" y="22" stroke="none" fill="#0f172a">C</text>
      <text x="168" y="116" stroke="none" fill="#0f172a">B</text><text x="40" y="114" stroke="none" fill="#0f172a">A</text>
      <text x="112" y="48" stroke="none" fill="#0284c7">E</text><text x="132" y="88" stroke="none" fill="#dc2626">F</text>
    </g>
  `, "平行四边形对角线垂线图");

  I["math8b-hy26-q22"] = mWrap(260, 125, `
    <rect x="65" y="25" width="130" height="75" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <polyline points="65,100 130,25 195,100" fill="none" stroke="#0284c7" stroke-width="1.6"/>
    <text x="54" y="25" font-size="11">A</text><text x="128" y="18" font-size="11" fill="#0284c7">M</text>
    <text x="198" y="25" font-size="11">D</text><text x="54" y="110" font-size="11">B</text><text x="198" y="110" font-size="11">C</text>
  `, "平行四边形中点证矩形图");

  I["math8b-hy26-q25"] = mWrap(320, 135, `
    <line x1="45" y1="110" x2="265" y2="110" stroke="#334155"/>
    <line x1="65" y1="20" x2="65" y2="120" stroke="#334155"/>
    <rect x="65" y="35" width="160" height="75" fill="#f8fafc" stroke="#0f172a"/>
    <line x1="175" y1="35" x2="125" y2="110" stroke="#0284c7" stroke-width="1.8"/>
    <text x="52" y="38" font-size="11">B(0,4)</text><text x="228" y="38" font-size="11">A(6,4)</text>
    <text x="228" y="124" font-size="11">D(6,0)</text><text x="172" y="28" font-size="11" fill="#0284c7">M</text>
    <text x="122" y="124" font-size="11" fill="#0284c7">N</text>
  `, "坐标系矩形动点最值图");

  I["math8b-hy26-q26"] = mWrap(440, 135, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="18" y="18" width="195" height="98" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="115" y="45" font-weight="600">图1：E 为 BC 中点</text><text x="115" y="75" font-size="10">正方形边长2，DE逆转90°至DE₁</text>
      <rect x="230" y="18" width="195" height="98" rx="8" fill="#eff6ff" stroke="#3b82f6"/><text x="327" y="45" font-weight="600">图2：E 在 BC 延长线</text><text x="327" y="75" font-size="10">探究 AE 与 CE₁ 关系</text>
    </g>
  `, "正方形旋转全等压轴图");
})();