/**
 * 泉城学库 PRO · 2025年7月济南市历下区七年级下学期数学期末教学质量检测 1:1 矢量图示库
 * 全部采用高清晰度矢量 SVG，零剧透、零水印、可无限缩放
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function mWrap(w, h, body, label) {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || '数学原卷矢量图示'}" style="display:block;width:100%;height:auto;background:#ffffff;border-radius:10px;"><rect width="${w}" height="${h}" rx="10" fill="#fcfdff" stroke="#dbeafe" stroke-width="1.2"/>${body}</svg>`;
  }

  // Q4: 直尺、三角板与木工角尺
  I["math7b-lx25-q4"] = mWrap(320, 140, `
    <rect x="30" y="105" width="260" height="18" fill="#e2e8f0" stroke="#334155"/>
    <polygon points="70,105 150,105 70,35" fill="#cbd5e1" stroke="#0f172a"/>
    <polyline points="140,35 205,105 255,55" fill="none" stroke="#0284c7" stroke-width="2.5"/>
    <text x="64" y="32" font-size="11">A</text><text x="152" y="100" font-size="11">B</text>
    <text x="132" y="32" font-size="11" fill="#0284c7">C</text><text x="205" y="100" font-size="11" fill="#0284c7">D</text>
    <text x="258" y="55" font-size="11" fill="#0284c7">E</text><text x="225" y="98" font-size="11" fill="#dc2626">1</text>
  `, "直尺与三角板平行线求角图");

  // Q5: 四边形角平分线全等
  I["math7b-lx25-q5"] = mWrap(280, 130, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="55,65 140,22 225,65 140,108"/>
      <line x1="55" y1="65" x2="225" y2="65" stroke="#0284c7"/>
      <text x="42" y="68" stroke="none" fill="#0f172a">A</text><text x="140" y="18" text-anchor="middle" stroke="none" fill="#0f172a">D</text>
      <text x="230" y="68" stroke="none" fill="#0f172a">C</text><text x="140" y="122" text-anchor="middle" stroke="none" fill="#0f172a">B</text>
    </g>
  `, "四边形全等判定图");

  // Q7: 四边形菜地面积
  I["math7b-lx25-q7"] = mWrap(280, 135, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="65,30 185,30 215,105 45,105"/>
      <text x="54" y="28" stroke="none" fill="#0f172a">B(90°)</text><text x="190" y="28" stroke="none" fill="#0f172a">C</text>
      <text x="220" y="112" stroke="none" fill="#0f172a">D</text><text x="34" y="112" stroke="none" fill="#0f172a">A</text>
    </g>
  `, "四边形菜地面积图");

  // Q8: 潮水高度变化图
  I["math7b-lx25-q8"] = mWrap(420, 145, `
    <line x1="45" y1="120" x2="385" y2="120" stroke="#334155"/>
    <line x1="45" y1="20" x2="45" y2="120" stroke="#334155"/>
    <path d="M45,55 Q95,112 135,95 T200,32 T285,95 T380,48" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <text x="195" y="25" font-size="10" fill="#dc2626">10:00 (4m)</text>
    <text x="388" y="124" font-size="10">24:00</text>
  `, "潮水高度变化曲线图");

  // Q9, Q10, Q13, Q14, Q15, Q17, Q19, Q20, Q21, Q22, Q23, Q24, Q25
  I["math7b-lx25-q9"] = mWrap(280, 140, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="140,20 65,115 215,115"/>
      <line x1="140" y1="20" x2="115" y2="115" stroke="#0284c7"/>
      <line x1="115" y1="115" x2="178" y2="68" stroke="#dc2626"/>
      <text x="140" y="15" text-anchor="middle" stroke="none" fill="#0f172a">A</text>
      <text x="54" y="122" stroke="none" fill="#0f172a">B</text><text x="220" y="122" stroke="none" fill="#0f172a">C</text>
      <text x="112" y="128" stroke="none" fill="#0284c7">E</text><text x="184" y="68" stroke="none" fill="#dc2626">F</text>
    </g>
  `, "角平分线作图与勾股图");

  I["math7b-lx25-q10"] = mWrap(300, 130, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <line x1="50" y1="105" x2="260" y2="105"/><line x1="50" y1="105" x2="215" y2="25"/>
      <polyline points="105,78 145,105 165,49 215,105" stroke="#dc2626"/>
      <text x="38" y="108" stroke="none" fill="#0f172a">B(30°)</text>
      <text x="95" y="75" stroke="none" fill="#0f172a">D</text><text x="160" y="42" stroke="none" fill="#0f172a">E</text>
      <text x="142" y="120" stroke="none" fill="#0f172a">F</text><text x="215" y="120" stroke="none" fill="#0f172a">G</text>
    </g>
  `, "将军饮马最短路径图");

  I["math7b-lx25-q13"] = mWrap(300, 120, `
    <line x1="40" y1="88" x2="260" y2="88" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="150" y1="88" x2="150" y2="42" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="104" y1="88" x2="150" y2="42" stroke="#0284c7" stroke-width="1.6"/>
    <text x="100" y="104" font-size="11">A(-1)</text><text x="148" y="104" font-size="11">O(0)</text>
    <text x="154" y="42" font-size="11">B</text><text x="172" y="104" font-size="11" fill="#dc2626">C</text>
  `, "数轴无理数作图");

  I["math7b-lx25-q14"] = mWrap(280, 130, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="120,20 55,108 225,108"/>
      <line x1="120" y1="20" x2="120" y2="108" stroke="#94a3b8"/>
      <line x1="120" y1="20" x2="165" y2="108" stroke="#0284c7"/>
      <text x="120" y="15" text-anchor="middle" stroke="none" fill="#0f172a">A</text>
      <text x="45" y="116" stroke="none" fill="#0f172a">B</text><text x="116" y="122" stroke="none" fill="#0f172a">D</text>
      <text x="164" y="122" stroke="none" fill="#0284c7">P</text><text x="228" y="116" stroke="none" fill="#0f172a">C</text>
    </g>
  `, "三角形动点面积图");

  I["math7b-lx25-q15"] = mWrap(280, 130, `
    <rect x="65" y="25" width="150" height="85" fill="none" stroke="#0f172a" stroke-width="1.5"/>
    <polygon points="65,25 145,110 155,55" fill="#eff6ff" stroke="#0284c7"/>
    <text x="54" y="25" font-size="11">A</text><text x="54" y="115" font-size="11">B</text>
    <text x="218" y="115" font-size="11">C</text><text x="218" y="25" font-size="11">D</text>
    <text x="142" y="124" font-size="11">M</text><text x="160" y="55" font-size="11" fill="#0284c7">N</text>
  `, "长方形翻折直角三角形图");

  I["math7b-lx25-q17"] = mWrap(280, 130, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="55,75 215,75 135,115"/>
      <polyline points="215,75 115,35 155,75" stroke="#0284c7"/>
      <text x="44" y="78" stroke="none" fill="#0f172a">C</text><text x="220" y="78" stroke="none" fill="#0f172a">A</text>
      <text x="135" y="128" stroke="none" fill="#0f172a">B</text><text x="104" y="34" stroke="none" fill="#0284c7">E</text>
      <text x="155" y="88" stroke="none" fill="#0284c7">D</text>
    </g>
  `, "全等三角形证明图");

  I["math7b-lx25-q19"] = mWrap(240, 130, `
    <circle cx="120" cy="65" r="48" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
    <text x="120" y="68" text-anchor="middle" font-size="11" fill="#0f172a">十等分转盘 (0~9)</text>
  `, "十等分数字转盘图");

  I["math7b-lx25-q20"] = mWrap(260, 130, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="130,20 65,110 195,110"/>
      <line x1="130" y1="20" x2="130" y2="110"/>
      <line x1="65" y1="110" x2="130" y2="62" stroke="#0284c7"/>
      <text x="130" y="15" text-anchor="middle" stroke="none" fill="#0f172a">A</text>
      <text x="54" y="116" stroke="none" fill="#0f172a">B</text><text x="200" y="116" stroke="none" fill="#0f172a">C</text>
      <text x="128" y="124" stroke="none" fill="#0f172a">D</text><text x="136" y="62" stroke="none" fill="#0284c7">E</text>
    </g>
  `, "等腰三角形三线合一图");

  I["math7b-lx25-q21"] = mWrap(280, 135, `
    <rect x="40" y="20" width="200" height="95" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="160" y1="20" x2="160" y2="115" stroke="#0f172a" stroke-dasharray="4 3"/><text x="164" y="32" font-size="11">l</text>
    <circle cx="100" cy="45" r="3.5" fill="#0284c7"/><text x="86" y="48" font-size="11">A</text>
    <circle cx="80" cy="90" r="3.5" fill="#dc2626"/><text x="66" y="94" font-size="11">B</text>
  `, "网格对称与最短路径作图");

  I["math7b-lx25-q22"] = mWrap(320, 130, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="55,105 245,105 245,35"/>
      <text x="42" y="110" stroke="none" fill="#0f172a">B</text><text x="250" y="110" stroke="none" fill="#0f172a">C(12m)</text>
      <text x="250" y="35" stroke="none" fill="#0f172a">A(3.5m)</text>
    </g>
  `, "扶梯转运购物车示意图");

  I["math7b-lx25-q23"] = mWrap(360, 145, `
    <g font-size="10" fill="#0f172a">
      <rect x="40" y="20" width="280" height="105" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5"/>
      <rect x="40" y="95" width="120" height="30" fill="#cbd5e1" stroke="#334155"/><text x="100" y="114" text-anchor="middle">衣柜 (120×40)</text>
      <rect x="240" y="20" width="80" height="68" fill="#cbd5e1" stroke="#334155"/><text x="280" y="58" text-anchor="middle">书柜 (70×135)</text>
      <circle cx="180" cy="60" r="14" fill="#dbeafe" stroke="#0284c7"/><text x="180" y="64" text-anchor="middle">机器人</text>
    </g>
  `, "扫地机器人入口通道图");

  I["math7b-lx25-q24"] = mWrap(460, 135, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="135" height="95" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="82" y="45" font-weight="600">图1 路线图</text><text x="82" y="72" font-size="10">小石潭-2400-花圃-1600-石塔</text>
      <rect x="162" y="16" width="135" height="95" rx="6" fill="#eff6ff" stroke="#3b82f6"/><text x="229" y="45" font-weight="600">图2 小明骑行</text><text x="229" y="72" font-size="10">(8,2400)→(32,4000)</text>
      <rect x="309" y="16" width="135" height="95" rx="6" fill="#f0fdf4" stroke="#16a34a"/><text x="376" y="45" font-weight="600">图3 游览车</text><text x="376" y="72" font-size="10">10min单程4000m</text>
    </g>
  `, "景区游览行程函数图像");

  I["math7b-lx25-q25"] = mWrap(460, 135, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="135" height="95" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="82" y="45" font-weight="600">图1 P在BC上</text><text x="82" y="72" font-size="10">求 ∠APC</text>
      <rect x="162" y="16" width="135" height="95" rx="6" fill="#eff6ff" stroke="#3b82f6"/><text x="229" y="45" font-weight="600">图2 ∠AQC=α</text><text x="229" y="72" font-size="10">证 PQ=QB</text>
      <rect x="309" y="16" width="135" height="95" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="376" y="45" font-weight="600">图3 CP⊥AB</text><text x="376" y="72" font-size="10">AH=2, BP=√5, 求AC</text>
    </g>
  `, "等腰三角形对称压轴图");
})();