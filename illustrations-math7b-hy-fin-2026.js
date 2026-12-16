/**
 * 泉城学库 PRO · 2026年6月济南市槐荫区七年级下学期数学期末质量检测 1:1 矢量图示库
 * 全部采用高清晰度矢量 SVG，零剧透、零水印、可无限缩放
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function mWrap(w, h, body, label) {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || '数学原卷矢量图示'}" style="display:block;width:100%;height:auto;background:#ffffff;border-radius:10px;"><rect width="${w}" height="${h}" rx="10" fill="#fcfdff" stroke="#dbeafe" stroke-width="1.2"/>${body}</svg>`;
  }

  // Q5: 平行线与直角求角
  I["math7b-hy26-q5"] = mWrap(300, 130, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <line x1="40" y1="45" x2="260" y2="45"/><text x="265" y="49" stroke="none" fill="#0f172a">l₁</text>
      <line x1="40" y1="100" x2="260" y2="100"/><text x="265" y="104" stroke="none" fill="#0f172a">l₂</text>
      <polyline points="105,45 145,100 215,25" stroke="#0284c7" stroke-width="1.8"/>
      <text x="142" y="114" stroke="none" fill="#0f172a">A(90°)</text>
      <text x="98" y="38" stroke="none" fill="#0f172a">B</text><text x="192" y="38" stroke="none" fill="#0f172a">C</text>
      <text x="205" y="40" stroke="none" fill="#dc2626">1</text><text x="120" y="95" stroke="none" fill="#dc2626">2</text>
    </g>
  `, "平行线与直角求角图");

  // Q7: 轴对称三角形
  I["math7b-hy26-q7"] = mWrap(280, 135, `
    <line x1="140" y1="18" x2="140" y2="120" stroke="#0f172a" stroke-dasharray="4 3"/>
    <polygon points="120,35 65,68 120,105" fill="#eff6ff" stroke="#0284c7"/>
    <polygon points="160,35 215,68 160,105" fill="#eff6ff" stroke="#0284c7"/>
    <text x="145" y="25" font-size="11">M</text><text x="145" y="120" font-size="11">N</text>
    <text x="54" y="72" font-size="11">B</text><text x="220" y="72" font-size="11">B₁</text>
  `, "轴对称三角形图");

  // Q8: 角平分线与垂直平分线
  I["math7b-hy26-q8"] = mWrap(280, 130, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="175,25 65,108 215,108"/>
      <line x1="215" y1="108" x2="125" y2="62" stroke="#0284c7"/>
      <line x1="125" y1="62" x2="125" y2="108" stroke="#dc2626"/>
      <text x="178" y="22" stroke="none" fill="#0f172a">A</text><text x="220" y="114" stroke="none" fill="#0f172a">B</text>
      <text x="54" y="114" stroke="none" fill="#0f172a">C</text><text x="115" y="58" stroke="none" fill="#0284c7">D</text>
      <text x="123" y="122" stroke="none" fill="#dc2626">E</text>
    </g>
  `, "角平分线与垂直平分线图");

  // Q9: 游泳池往返相遇图像
  I["math7b-hy26-q9"] = mWrap(360, 140, `
    <line x1="45" y1="115" x2="320" y2="115" stroke="#334155"/>
    <line x1="45" y1="20" x2="45" y2="115" stroke="#334155"/>
    <polyline points="45,115 90,25 135,115 180,25 225,115 270,25 315,115" fill="none" stroke="#0284c7" stroke-width="1.8"/>
    <polyline points="45,25 112,115 180,25 247,115 315,25" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4 3"/>
    <text x="318" y="128" font-size="10">180s</text><text x="24" y="28" font-size="10">90m</text>
  `, "游泳池往返相遇图像");

  // Q10, Q11, Q13, Q14, Q15, Q16, Q17, Q18, Q19, Q20, Q21, Q22, Q24, Q25, Q26
  I["math7b-hy26-q10"] = mWrap(280, 135, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="75,110 195,110 75,30"/>
      <line x1="75" y1="110" x2="165" y2="25" stroke="#0284c7"/>
      <line x1="195" y1="110" x2="122" y2="66" stroke="#dc2626"/>
      <line x1="75" y1="30" x2="152" y2="38" stroke="#dc2626"/>
      <text x="64" y="114" stroke="none" fill="#0f172a">C</text><text x="200" y="114" stroke="none" fill="#0f172a">A</text>
      <text x="64" y="28" stroke="none" fill="#0f172a">B</text><text x="115" y="62" stroke="none" fill="#dc2626">D</text>
      <text x="156" y="38" stroke="none" fill="#dc2626">E</text>
    </g>
  `, "一线三垂直全等图");

  I["math7b-hy26-q11"] = mWrap(280, 120, `
    <rect x="40" y="18" width="200" height="84" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="140" y1="18" x2="140" y2="102" stroke="#0f172a" stroke-dasharray="4 3"/>
    <text x="90" y="65" text-anchor="middle" font-size="11">A, B</text>
    <text x="190" y="65" text-anchor="middle" font-size="11">D, C</text>
  `, "木雕蝴蝶轴对称图");

  I["math7b-hy26-q13"] = mWrap(300, 130, `
    <rect x="65" y="25" width="170" height="80" fill="none" stroke="#0f172a" stroke-dasharray="4 3"/>
    <line x1="130" y1="25" x2="175" y2="105" stroke="#0284c7" stroke-width="1.8"/>
    <text x="126" y="20" font-size="11">E</text><text x="172" y="118" font-size="11">F</text>
    <text x="238" y="112" font-size="11">B</text><text x="238" y="28" font-size="11">C</text>
  `, "长方形纸片折叠求角图");

  I["math7b-hy26-q14"] = mWrap(260, 125, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="75,30 75,105 205,105"/>
      <line x1="75" y1="105" x2="135" y2="65" stroke="#0284c7"/>
      <text x="64" y="30" stroke="none" fill="#0f172a">C</text><text x="64" y="114" stroke="none" fill="#0f172a">A</text>
      <text x="210" y="114" stroke="none" fill="#0f172a">B</text><text x="138" y="62" stroke="none" fill="#0284c7">D</text>
    </g>
  `, "角平分线求面积图");

  I["math7b-hy26-q15"] = mWrap(280, 130, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="75,30 75,105 185,105"/>
      <line x1="75" y1="105" x2="185" y2="30" stroke="#0284c7"/>
      <line x1="185" y1="105" x2="185" y2="30" stroke="#dc2626"/>
      <text x="64" y="30" stroke="none" fill="#0f172a">C</text><text x="64" y="114" stroke="none" fill="#0f172a">A</text>
      <text x="190" y="114" stroke="none" fill="#0f172a">B</text><text x="190" y="30" stroke="none" fill="#dc2626">E</text>
      <text x="132" y="76" stroke="none" fill="#0284c7">D</text>
    </g>
  `, "倍长中线求周长图");

  I["math7b-hy26-q16"] = mWrap(280, 130, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="120,25 55,105 225,105"/>
      <line x1="88" y1="65" x2="155" y2="105" stroke="#0284c7"/>
      <text x="120" y="18" text-anchor="middle" stroke="none" fill="#0f172a">A</text>
      <text x="44" y="112" stroke="none" fill="#0f172a">B</text><text x="228" y="112" stroke="none" fill="#0f172a">C</text>
      <text x="76" y="65" stroke="none" fill="#0284c7">E</text><text x="155" y="118" stroke="none" fill="#0284c7">D</text>
    </g>
  `, "垂直平分线最短路径图");

  I["math7b-hy26-q17"] = mWrap(260, 125, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <line x1="50" y1="62" x2="210" y2="62"/><line x1="150" y1="20" x2="150" y2="105"/>
      <polyline points="150,20 95,62 150,105" stroke="#0284c7"/>
      <text x="40" y="66" stroke="none" fill="#0f172a">A</text><text x="215" y="66" stroke="none" fill="#0f172a">B</text>
      <text x="155" y="25" stroke="none" fill="#0f172a">C</text><text x="155" y="108" stroke="none" fill="#0f172a">D</text>
      <text x="86" y="56" stroke="none" fill="#0284c7">E</text>
    </g>
  `, "垂直平分线性质图");

  I["math7b-hy26-q18"] = mWrap(260, 125, `
    <rect x="65" y="20" width="130" height="85" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="130" y1="20" x2="130" y2="105" stroke="#0f172a"/><text x="134" y="32" font-size="11">m</text>
    <polygon points="95,30 72,58 112,72" fill="#dbeafe" stroke="#0284c7"/>
  `, "网格轴对称作图");

  I["math7b-hy26-q19"] = mWrap(260, 120, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="130,30 55,95 205,95"/>
      <line x1="130" y1="30" x2="130" y2="95" stroke="#0284c7"/>
      <text x="130" y="22" text-anchor="middle" stroke="none" fill="#0f172a">A(108°)</text>
      <text x="44" y="102" stroke="none" fill="#0f172a">B</text><text x="128" y="108" stroke="none" fill="#0284c7">D</text>
      <text x="208" y="102" stroke="none" fill="#0f172a">C</text>
    </g>
  `, "等腰三角形三线合一图");

  I["math7b-hy26-q20"] = mWrap(300, 130, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <line x1="75" y1="25" x2="75" y2="75" stroke-dasharray="4 3"/>
      <line x1="75" y1="75" x2="215" y2="75"/><line x1="215" y1="75" x2="215" y2="115"/>
      <line x1="75" y1="25" x2="215" y2="115" stroke="#0284c7"/>
      <text x="64" y="25" stroke="none" fill="#0f172a">A</text><text x="64" y="80" stroke="none" fill="#0f172a">B</text>
      <text x="142" y="68" stroke="none" fill="#0284c7">C</text><text x="220" y="78" stroke="none" fill="#0f172a">D</text>
      <text x="220" y="118" stroke="none" fill="#0284c7">E</text>
    </g>
  `, "全等测水池距离图");

  I["math7b-hy26-q21"] = mWrap(340, 140, `
    <line x1="45" y1="115" x2="300" y2="115" stroke="#334155"/>
    <line x1="45" y1="20" x2="45" y2="115" stroke="#334155"/>
    <polyline points="45,115 110,45 145,68 210,68 275,25" fill="none" stroke="#0284c7" stroke-width="2"/>
    <text x="102" y="128" font-size="10">6</text><text x="140" y="128" font-size="10">8</text>
    <text x="205" y="128" font-size="10">12</text><text x="270" y="128" font-size="10">16分</text>
  `, "小明上学折返行程图");

  I["math7b-hy26-q22"] = mWrap(340, 140, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="20" y="18" width="140" height="100" rx="6" fill="#eff6ff" stroke="#3b82f6"/><text x="90" y="45" font-weight="600">A队箱线图</text><text x="90" y="75" font-size="10">[13, 14, 15]</text>
      <rect x="180" y="18" width="140" height="100" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="250" y="45" font-weight="600">B队箱线图</text><text x="250" y="75" font-size="10">[14, 15.5, 16~17]</text>
    </g>
  `, "A、B两队成绩箱线图");

  I["math7b-hy26-q24"] = mWrap(300, 130, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <line x1="45" y1="30" x2="255" y2="30"/><line x1="45" y1="105" x2="255" y2="105"/>
      <line x1="175" y1="30" x2="105" y2="105"/>
      <line x1="140" y1="68" x2="175" y2="105" stroke="#0284c7"/>
      <line x1="175" y1="105" x2="215" y2="62" stroke="#dc2626"/>
      <text x="175" y="24" stroke="none" fill="#0f172a">B</text><text x="95" y="118" stroke="none" fill="#0f172a">C</text>
      <text x="172" y="118" stroke="none" fill="#0f172a">E</text><text x="220" y="62" stroke="none" fill="#dc2626">F</text>
      <text x="130" y="65" stroke="none" fill="#0284c7">G</text>
    </g>
  `, "平行线与角平分线图");

  I["math7b-hy26-q25"] = mWrap(280, 135, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="140,20 75,112 205,112"/>
      <line x1="88" y1="55" x2="165" y2="55" stroke="#0284c7"/>
      <text x="140" y="15" text-anchor="middle" stroke="none" fill="#0f172a">A</text>
      <text x="64" y="118" stroke="none" fill="#0f172a">B</text><text x="210" y="118" stroke="none" fill="#0f172a">C</text>
      <text x="76" y="55" stroke="none" fill="#0284c7">N</text><text x="170" y="55" stroke="none" fill="#0284c7">M</text>
    </g>
  `, "等腰三角形垂直平分线图");

  I["math7b-hy26-q26"] = mWrap(440, 135, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="18" y="18" width="195" height="98" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="115" y="45" font-weight="600">图1：△AHB ≌ △AGC</text><text x="115" y="75" font-size="10">E,F为中点，AG⊥AH且AG=AH</text>
      <rect x="230" y="18" width="195" height="98" rx="8" fill="#eff6ff" stroke="#3b82f6"/><text x="327" y="45" font-weight="600">图2：∠HFG = 90°</text><text x="327" y="75" font-size="10">EF=8，AG最小时求 S_△HFG</text>
    </g>
  `, "等腰直角三角形手拉手压轴图");
})();