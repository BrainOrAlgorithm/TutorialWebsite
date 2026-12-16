/**
 * 泉城学库 PRO · 2026年6月济南市历下区七年级下学期数学期末学情调研 1:1 矢量图示库
 * 全部采用高清晰度矢量 SVG，零剧透、零水印、可无限缩放
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function mWrap(w, h, body, label) {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || '数学原卷矢量图示'}" style="display:block;width:100%;height:auto;background:#ffffff;border-radius:10px;"><rect width="${w}" height="${h}" rx="10" fill="#fcfdff" stroke="#dbeafe" stroke-width="1.2"/>${body}</svg>`;
  }

  // Q4: 水杯吸管同位角
  I["math7b-lx26-q4"] = mWrap(280, 130, `
    <polygon points="85,30 195,30 175,110 105,110" fill="#f8fafc" stroke="#334155" stroke-width="1.6"/>
    <line x1="95" y1="55" x2="185" y2="55" stroke="#0284c7" stroke-width="1.5"/>
    <line x1="160" y1="15" x2="115" y2="115" stroke="#dc2626" stroke-width="2"/>
    <text x="82" y="58" font-size="11">A</text><text x="190" y="58" font-size="11">B</text>
    <text x="92" y="114" font-size="11">C</text><text x="180" y="114" font-size="11">D</text>
    <text x="150" y="48" font-size="11" fill="#dc2626">1</text><text x="128" y="104" font-size="11" fill="#dc2626">2</text>
  `, "水杯吸管同位角示意图");

  // Q5: 燕尾形全等
  I["math7b-lx26-q5"] = mWrap(260, 130, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <line x1="130" y1="20" x2="130" y2="115"/>
      <polygon points="130,25 65,105 130,85 195,105" stroke="#0284c7"/>
      <text x="135" y="25" stroke="none" fill="#0f172a">A</text><text x="135" y="82" stroke="none" fill="#0f172a">D</text>
      <text x="135" y="118" stroke="none" fill="#0f172a">E</text>
      <text x="54" y="108" stroke="none" fill="#0f172a">C</text><text x="200" y="108" stroke="none" fill="#0f172a">B</text>
    </g>
  `, "燕尾形全等判定图");

  // Q7: 数轴圆弧垂线
  I["math7b-lx26-q7"] = mWrap(300, 125, `
    <line x1="35" y1="95" x2="265" y2="95" stroke="#0f172a" stroke-width="1.6"/>
    <path d="M85,95 A65,65 0 0,1 215,95" fill="none" stroke="#94a3b8" stroke-dasharray="4 3"/>
    <line x1="150" y1="95" x2="195" y2="48" stroke="#0284c7" stroke-width="1.6"/>
    <line x1="195" y1="48" x2="195" y2="95" stroke="#dc2626" stroke-width="1.6"/>
    <text x="75" y="110" font-size="11">A(-√5)</text><text x="148" y="110" font-size="11">O</text>
    <text x="192" y="110" font-size="11">C(2)</text><text x="198" y="45" font-size="11" fill="#0284c7">B</text>
  `, "数轴圆弧求距离图");

  // Q8: 长方体蚂蚁爬行
  I["math7b-lx26-q8"] = mWrap(280, 130, `
    <rect x="65" y="40" width="110" height="65" fill="#f8fafc" stroke="#0f172a"/>
    <polygon points="65,40 95,20 205,20 175,40" fill="#eff6ff" stroke="#0f172a"/>
    <polygon points="175,40 205,20 205,85 175,105" fill="#e2e8f0" stroke="#0f172a"/>
    <circle cx="205" cy="20" r="3.5" fill="#dc2626"/><text x="210" y="22" font-size="11" fill="#dc2626">A</text>
    <circle cx="65" cy="72" r="3.5" fill="#0284c7"/><text x="50" y="75" font-size="11" fill="#0284c7">B</text>
  `, "长方体表面最短路径图");

  // Q9, Q10, Q13, Q14, Q15, Q17, Q19, Q20, Q22, Q24, Q25
  I["math7b-lx26-q9"] = mWrap(320, 135, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <line x1="45" y1="110" x2="275" y2="110"/><line x1="65" y1="20" x2="65" y2="110"/>
      <line x1="165" y1="88" x2="165" y2="110"/><line x1="225" y1="88" x2="225" y2="110"/>
      <line x1="65" y1="20" x2="165" y2="88" stroke="#0284c7"/>
      <line x1="65" y1="20" x2="225" y2="88" stroke="#dc2626"/>
      <text x="54" y="25" stroke="none" fill="#0f172a">A</text><text x="54" y="114" stroke="none" fill="#0f172a">B</text>
      <text x="162" y="122" stroke="none" fill="#0f172a">E</text><text x="222" y="122" stroke="none" fill="#0f172a">G</text>
    </g>
  `, "数学测量日勾股图");

  I["math7b-lx26-q10"] = mWrap(280, 130, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="140,20 65,110 215,110"/>
      <line x1="140" y1="20" x2="140" y2="110"/>
      <polyline points="215,110 140,75" stroke="#0284c7"/>
      <line x1="215" y1="110" x2="108" y2="58" stroke="#dc2626"/>
      <text x="140" y="15" text-anchor="middle" stroke="none" fill="#0f172a">A</text>
      <text x="54" y="116" stroke="none" fill="#0f172a">B</text><text x="220" y="116" stroke="none" fill="#0f172a">C</text>
      <text x="138" y="124" stroke="none" fill="#0f172a">D</text>
      <text x="145" y="75" stroke="none" fill="#0284c7">M</text><text x="96" y="56" stroke="none" fill="#dc2626">N</text>
    </g>
  `, "等边三角形最值图");

  I["math7b-lx26-q13"] = mWrap(280, 125, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="85,30 185,30 225,100 55,100"/>
      <line x1="55" y1="100" x2="185" y2="30" stroke="#0284c7"/>
      <text x="74" y="28" stroke="none" fill="#0f172a">A</text><text x="188" y="28" stroke="none" fill="#0f172a">D</text>
      <text x="44" y="106" stroke="none" fill="#0f172a">B</text><text x="228" y="106" stroke="none" fill="#0f172a">C</text>
    </g>
  `, "平行线角平分线图");

  I["math7b-lx26-q14"] = mWrap(300, 125, `
    <g stroke="#0f172a" stroke-width="1.5" fill="none" font-size="11">
      <line x1="45" y1="30" x2="265" y2="30"/><line x1="45" y1="100" x2="265" y2="100"/>
      <line x1="65" y1="30" x2="65" y2="100"/>
      <line x1="165" y1="30" x2="225" y2="100" stroke="#0284c7" stroke-dasharray="4 3"/>
      <text x="54" y="28" stroke="none" fill="#0f172a">A</text><text x="54" y="112" stroke="none" fill="#0f172a">B</text>
      <text x="165" y="25" stroke="none" fill="#0284c7">D'</text><text x="225" y="114" stroke="none" fill="#0284c7">C'</text>
    </g>
  `, "动点梯形面积图");

  I["math7b-lx26-q15"] = mWrap(280, 130, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="130,25 55,105 225,105"/>
      <polygon points="135,105 95,62 175,62" stroke="#0284c7"/>
      <text x="130" y="18" text-anchor="middle" stroke="none" fill="#0f172a">A(90°)</text>
      <text x="44" y="112" stroke="none" fill="#0f172a">B</text><text x="132" y="120" stroke="none" fill="#0284c7">D</text>
      <text x="228" y="112" stroke="none" fill="#0f172a">C</text>
      <text x="84" y="60" stroke="none" fill="#0284c7">E</text><text x="180" y="60" stroke="none" fill="#0284c7">F</text>
    </g>
  `, "直角三角形斜边中点垂直图");

  I["math7b-lx26-q17"] = mWrap(300, 130, `
    <g stroke="#0f172a" stroke-width="1.5" fill="none" font-size="11">
      <line x1="40" y1="65" x2="260" y2="65"/>
      <polygon points="65,65 185,65 130,20"/>
      <polygon points="115,65 235,65 170,110" stroke="#0284c7"/>
      <text x="54" y="78" stroke="none" fill="#0f172a">B</text><text x="110" y="60" stroke="none" fill="#0284c7">D</text>
      <text x="185" y="60" stroke="none" fill="#0f172a">C</text><text x="238" y="78" stroke="none" fill="#0284c7">F</text>
      <text x="130" y="16" stroke="none" fill="#0f172a">A</text><text x="170" y="124" stroke="none" fill="#0284c7">E</text>
    </g>
  `, "交错全等三角形图");

  I["math7b-lx26-q19"] = mWrap(280, 135, `
    <rect x="65" y="20" width="150" height="95" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="140" y1="20" x2="140" y2="115" stroke="#0f172a"/><text x="144" y="32" font-size="11">l</text>
    <polygon points="90,45 140,32 190,95" fill="none" stroke="#0284c7" stroke-width="1.6"/>
    <text x="80" y="48" font-size="11">A</text><text x="144" y="28" font-size="11">B</text><text x="195" y="98" font-size="11">C</text>
  `, "网格轴对称作图");

  I["math7b-lx26-q20"] = mWrap(340, 120, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="20" y="18" width="130" height="84" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="85" y="45" font-weight="600">图1: 1~9九宫格</text><text x="85" y="72" font-size="10">一1/9 二2/9 三1/3</text>
      <rect x="180" y="18" width="140" height="84" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="250" y="45" font-weight="600">图2: 刮开数字5</text><text x="250" y="72" font-size="10">显示“二等奖”</text>
    </g>
  `, "幸运刮奖九宫格概率图");

  I["math7b-lx26-q22"] = mWrap(260, 130, `
    <rect x="75" y="20" width="110" height="90" fill="#f8fafc" stroke="#0f172a"/>
    <polygon points="75,110 185,65 155,20" fill="#eff6ff" stroke="#0284c7" stroke-width="1.6"/>
    <text x="64" y="114" font-size="11">A</text><text x="190" y="114" font-size="11">B</text>
    <text x="190" y="22" font-size="11">C</text><text x="64" y="22" font-size="11">D</text>
    <text x="192" y="68" font-size="11" fill="#0284c7">E</text><text x="152" y="15" font-size="11" fill="#0284c7">F</text>
  `, "正方形勾股逆定理图");

  I["math7b-lx26-q24"] = mWrap(440, 135, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="18" y="18" width="195" height="98" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="115" y="45" font-weight="600">图1：甲(6×5) | 乙(4×5)</text><text x="115" y="75" font-size="10">甲注水 6m³/h，乙底孔排水</text>
      <rect x="230" y="18" width="195" height="98" rx="8" fill="#eff6ff" stroke="#3b82f6"/><text x="327" y="45" font-weight="600">图2：甲水位 y-x 图像</text><text x="327" y="75" font-size="10">(10,a)→(20,a)→(b,3.5)</text>
    </g>
  `, "双区域水池注水排水图像");

  I["math7b-lx26-q25"] = mWrap(460, 135, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="135" height="95" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="82" y="45" font-weight="600">图1 D,E重合</text><text x="82" y="72" font-size="10">求∠BDC, ∠BAC</text>
      <rect x="162" y="16" width="135" height="95" rx="6" fill="#eff6ff" stroke="#3b82f6"/><text x="229" y="45" font-weight="600">图2 ∠BAC=130°</text><text x="229" y="72" font-size="10">求∠BFC</text>
      <rect x="309" y="16" width="135" height="95" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="376" y="45" font-weight="600">图3 ∠BAC=135°</text><text x="376" y="72" font-size="10">BF=DF=1, 求AB²</text>
    </g>
  `, "对称三角形综合压轴图");
})();