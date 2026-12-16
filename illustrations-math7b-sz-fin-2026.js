/**
 * 泉城学库 PRO · 2026年6月济南市市中区七年级下学期数学期末学业质量检测 1:1 矢量图示库
 * 全部采用高清晰度矢量 SVG，零剧透、零水印、可无限缩放
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function mWrap(w, h, body, label) {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || '数学原卷矢量图示'}" style="display:block;width:100%;height:auto;background:#ffffff;border-radius:10px;"><rect width="${w}" height="${h}" rx="10" fill="#fcfdff" stroke="#dbeafe" stroke-width="1.2"/>${body}</svg>`;
  }

  // Q8: 书架等腰直角三角板
  I["math7b-sz26-q8"] = mWrap(320, 140, `
    <line x1="40" y1="115" x2="280" y2="115" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="55" y="95" width="45" height="20" fill="#cbd5e1" stroke="#334155"/><text x="42" y="108" font-size="10">2</text>
    <rect x="215" y="35" width="45" height="80" fill="#cbd5e1" stroke="#334155"/><text x="266" y="78" font-size="10">20</text>
    <polygon points="100,95 140,115 215,35" fill="#eff6ff" stroke="#0284c7" stroke-width="1.6"/>
    <text x="90" y="90" font-size="11">B</text><text x="138" y="128" font-size="11">C</text>
    <text x="206" y="32" font-size="11">A</text><text x="50" y="128" font-size="11">D</text><text x="255" y="128" font-size="11">E</text>
  `, "书架等腰直角三角板图");

  // Q9: 勾股树正方形面积
  I["math7b-sz26-q9"] = mWrap(300, 150, `
    <g stroke="#0f172a" stroke-width="1.5" fill="none" font-size="11">
      <polygon points="100,100 200,100 165,45"/>
      <rect x="100" y="100" width="100" height="35" fill="#eff6ff"/><text x="150" y="122" text-anchor="middle" stroke="none" fill="#0f172a">S=25</text>
      <text x="165" y="38" text-anchor="middle" stroke="none" fill="#0f172a">C</text>
      <text x="88" y="104" stroke="none" fill="#0f172a">A</text><text x="206" y="104" stroke="none" fill="#0f172a">B(N)</text>
    </g>
  `, "直角三角形外接正方形面积图");

  // Q10: 双动点距离-时间图像
  I["math7b-sz26-q10"] = mWrap(440, 135, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="195" height="100" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="112" y="45" font-weight="600">图1：A—C—P—Q—B</text><text x="112" y="75" font-size="10">P从C、Q从B相向而行</text>
      <rect x="230" y="16" width="195" height="100" rx="8" fill="#eff6ff" stroke="#3b82f6"/><text x="327" y="45" font-weight="600">图2：y-x 图像</text><text x="327" y="75" font-size="10">(0,90)→(3,0)→(5,峰)→终点</text>
    </g>
  `, "双动点距离时间图像");

  // Q12: 频率估计概率
  I["math7b-sz26-q12"] = mWrap(320, 135, `
    <line x1="45" y1="110" x2="285" y2="110" stroke="#334155"/>
    <line x1="45" y1="20" x2="45" y2="110" stroke="#334155"/>
    <line x1="45" y1="65" x2="285" y2="65" stroke="#94a3b8" stroke-dasharray="4 3"/>
    <polyline points="75,58 110,72 145,58 180,65 215,62 250,65 280,65" fill="none" stroke="#0284c7" stroke-width="2"/>
    <text x="18" y="68" font-size="10">0.20</text>
  `, "频率估计概率折线图");

  // Q13, Q15, Q18, Q19, Q20, Q21, Q23, Q24, Q25
  I["math7b-sz26-q13"] = mWrap(280, 130, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="140,25 65,110 215,110"/>
      <line x1="65" y1="110" x2="180" y2="70" stroke="#0284c7"/>
      <text x="140" y="18" text-anchor="middle" stroke="none" fill="#0f172a">A(90°)</text>
      <text x="54" y="116" stroke="none" fill="#0f172a">B</text><text x="220" y="116" stroke="none" fill="#0f172a">C</text>
      <text x="186" y="70" stroke="none" fill="#0284c7">D</text>
    </g>
  `, "角平分线求面积图");

  I["math7b-sz26-q15"] = mWrap(280, 135, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="140,22 65,112 215,112"/>
      <line x1="215" y1="112" x2="105" y2="65" stroke="#0284c7"/>
      <polyline points="140,22 155,112" stroke="#dc2626"/>
      <line x1="140" y1="22" x2="155" y2="88" stroke="#dc2626"/>
      <text x="140" y="16" text-anchor="middle" stroke="none" fill="#0f172a">A</text>
      <text x="54" y="118" stroke="none" fill="#0f172a">B</text><text x="220" y="118" stroke="none" fill="#0f172a">C</text>
      <text x="94" y="65" stroke="none" fill="#0284c7">D</text><text x="155" y="124" stroke="none" fill="#dc2626">E</text>
    </g>
  `, "将军饮马与全等最值图");

  I["math7b-sz26-q18"] = mWrap(280, 130, `
    <g stroke="#0f172a" stroke-width="1.5" fill="none" font-size="11">
      <polygon points="140,20 75,110 190,110"/>
      <polygon points="140,20 90,110 205,110" stroke="#0284c7"/>
      <text x="140" y="15" text-anchor="middle" stroke="none" fill="#0f172a">A</text>
      <text x="64" y="116" stroke="none" fill="#0f172a">B</text><text x="188" y="122" stroke="none" fill="#0f172a">C</text>
      <text x="90" y="122" stroke="none" fill="#0284c7">E</text><text x="210" y="116" stroke="none" fill="#0284c7">D</text>
    </g>
  `, "共顶点全等三角形证明图");

  I["math7b-sz26-q19"] = mWrap(280, 135, `
    <rect x="65" y="20" width="150" height="95" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="65" y1="115" x2="215" y2="20" stroke="#0f172a" stroke-width="1.5"/><text x="220" y="25" font-size="11">l</text>
    <polygon points="95,30 110,60 85,80" fill="#dbeafe" stroke="#0284c7"/>
    <text x="125" y="65" font-size="11" fill="#0284c7">△ABC</text>
  `, "网格轴对称与最短路径作图");

  I["math7b-sz26-q20"] = mWrap(280, 135, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <line x1="165" y1="25" x2="165" y2="110"/><line x1="165" y1="110" x2="80" y2="110"/>
      <line x1="80" y1="110" x2="165" y2="25" stroke="#0284c7"/>
      <line x1="80" y1="110" x2="165" y2="75" stroke="#0284c7"/>
      <text x="170" y="28" stroke="none" fill="#0f172a">A</text><text x="170" y="78" stroke="none" fill="#0f172a">B</text>
      <text x="170" y="114" stroke="none" fill="#0f172a">D</text><text x="68" y="114" stroke="none" fill="#0f172a">C</text>
    </g>
  `, "池塘测距勾股定理图");

  I["math7b-sz26-q21"] = mWrap(380, 125, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <circle cx="105" cy="62" r="44" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5"/><text x="105" y="66">图1: 1~9九等分</text>
      <circle cx="275" cy="62" r="44" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/><text x="275" y="66">图2: 绿120° 红240°</text>
    </g>
  `, "双转盘概率图");

  I["math7b-sz26-q23"] = mWrap(460, 135, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="135" height="95" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="82" y="45" font-weight="600">图1: 4个a×b</text><text x="82" y="72" font-size="10">4ab</text>
      <rect x="162" y="16" width="135" height="95" rx="6" fill="#eff6ff" stroke="#3b82f6"/><text x="229" y="45" font-weight="600">图2: 弦图变形</text><text x="229" y="72" font-size="10">(a+b)²-(a-b)²=4ab</text>
      <rect x="309" y="16" width="135" height="95" rx="6" fill="#f0fdf4" stroke="#16a34a"/><text x="376" y="45" font-weight="600">图3: 双等腰Rt△</text><text x="376" y="72" font-size="10">AB=11, DE=3</text>
    </g>
  `, "数形结合完全平方公式图");

  I["math7b-sz26-q24"] = mWrap(320, 130, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="75,25 75,105 225,105"/>
      <text x="64" y="25" stroke="none" fill="#0f172a">A(6)</text><text x="64" y="114" stroke="none" fill="#0f172a">B</text>
      <text x="230" y="114" stroke="none" fill="#0f172a">C(8)</text>
      <circle cx="135" cy="105" r="3.5" fill="#dc2626"/><text x="135" y="122" stroke="none" fill="#dc2626">P →</text>
    </g>
  `, "直角三角形双动点平分周长图");

  I["math7b-sz26-q25"] = mWrap(460, 135, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="135" height="95" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="82" y="45" font-weight="600">图1 D为AC中点</text><text x="82" y="72" font-size="10">AD=CE, 探BD与DE</text>
      <rect x="162" y="16" width="135" height="95" rx="6" fill="#eff6ff" stroke="#3b82f6"/><text x="229" y="45" font-weight="600">图2 作DF∥CB</text><text x="229" y="72" font-size="10">证△DCE≌△BFD</text>
      <rect x="309" y="16" width="135" height="95" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="376" y="45" font-weight="600">图3 ∠AMN=60°</text><text x="376" y="72" font-size="10">探CM, CN, AC关系</text>
    </g>
  `, "等边三角形全等压轴图");
})();