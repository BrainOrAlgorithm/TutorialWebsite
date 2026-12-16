/**
 * 泉城学库 PRO · 2026年济南市历下区九年级数学一模（学业水平第一次模拟考试）1:1 矢量图示库
 * 全部采用高清晰度矢量 SVG，零剧透、零水印、可无限缩放
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function mWrap(w, h, body, label) {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || '数学原卷矢量图示'}" style="display:block;width:100%;height:auto;background:#ffffff;border-radius:10px;"><rect width="${w}" height="${h}" rx="10" fill="#fcfdff" stroke="#dbeafe" stroke-width="1.2"/>${body}</svg>`;
  }

  // Q2: 立体图形俯视图
  I["math9-lx1-q2"] = mWrap(520, 120, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="120" height="85" rx="6" fill="#eff6ff" stroke="#3b82f6"/><text x="75" y="48" font-weight="600">5个小立方块</text><text x="75" y="72" font-size="10">后排3列 + 前左1块</text>
      <rect x="145" y="16" width="85" height="85" rx="6" fill="#ecfdf5" stroke="#10b981"/><text x="187" y="55" font-weight="600">A 上3下左1</text>
      <rect x="240" y="16" width="85" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="282" y="55" font-weight="600">B 上2下左1</text>
      <rect x="335" y="16" width="85" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="377" y="55" font-weight="600">C 上左1下3</text>
      <rect x="430" y="16" width="75" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="467" y="55" font-weight="600">D 倒T形</text>
    </g>
  `, "几何体俯视图");

  // Q4: 轴对称与中心对称图形
  I["math9-lx1-q4"] = mWrap(520, 115, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="115" height="80" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="72" y="50" font-weight="600">A 太极S形</text><text x="72" y="72" font-size="10">仅中心对称</text>
      <rect x="140" y="16" width="115" height="80" rx="6" fill="#ecfdf5" stroke="#10b981"/><text x="197" y="50" font-weight="600">B 六瓣花</text><text x="197" y="72" font-size="10">轴+中心对称</text>
      <rect x="265" y="16" width="115" height="80" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="322" y="50" font-weight="600">C 三叶草</text><text x="322" y="72" font-size="10">仅轴对称</text>
      <rect x="390" y="16" width="115" height="80" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="447" y="50" font-weight="600">D 六叶风车</text><text x="447" y="72" font-size="10">仅中心对称</text>
    </g>
  `, "对称图形辨析");

  // Q6: 数轴
  I["math9-lx1-q6"] = mWrap(360, 85, `
    <line x1="30" y1="42" x2="330" y2="42" stroke="#0f172a" stroke-width="1.8"/>
    <text x="65" y="62" text-anchor="middle" font-size="11">-2</text>
    <circle cx="88" cy="42" r="3.5" fill="#dc2626"/><text x="88" y="30" text-anchor="middle" font-size="11" fill="#dc2626">a</text>
    <text x="125" y="62" text-anchor="middle" font-size="11">-1</text>
    <text x="180" y="62" text-anchor="middle" font-size="11">0</text>
    <circle cx="222" cy="42" r="3.5" fill="#0284c7"/><text x="222" y="30" text-anchor="middle" font-size="11" fill="#0284c7">b</text>
    <text x="235" y="62" text-anchor="middle" font-size="11">1</text>
    <text x="290" y="62" text-anchor="middle" font-size="11">2</text>
  `, "实数a、b数轴位置图");

  // Q7: 网格几何
  I["math9-lx1-q7"] = mWrap(320, 145, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="50,120 200,30 250,120"/>
      <line x1="125" y1="75" x2="150" y2="120" stroke="#0284c7"/>
      <line x1="200" y1="30" x2="150" y2="120" stroke="#dc2626"/>
      <text x="38" y="124" stroke="none" fill="#0f172a">A</text><text x="200" y="24" stroke="none" fill="#0f172a">B</text>
      <text x="255" y="124" stroke="none" fill="#0f172a">C</text><text x="115" y="72" stroke="none" fill="#0284c7">D</text>
      <text x="148" y="134" stroke="none" fill="#dc2626">E</text>
    </g>
  `, "网格格点三角形图");

  // Q9, Q10, Q12, Q13, Q14, Q15, Q18, Q19, Q20, Q21, Q23, Q24, Q25
  I["math9-lx1-q9"] = mWrap(300, 150, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="150,20 75,100 205,100"/>
      <line x1="150" y1="20" x2="140" y2="135" stroke="#0284c7"/>
      <polyline points="75,100 140,135 205,100" stroke="#dc2626"/>
      <text x="150" y="15" text-anchor="middle" stroke="none" fill="#0f172a">A</text>
      <text x="64" y="104" stroke="none" fill="#0f172a">B</text><text x="210" y="104" stroke="none" fill="#0f172a">C</text>
      <text x="138" y="146" stroke="none" fill="#dc2626">D</text>
    </g>
  `, "角平分线与垂直平分线作图");

  I["math9-lx1-q10"] = mWrap(460, 145, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="18" y="18" width="205" height="108" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="120" y="45" font-weight="600">图1：△ABD 沿 BC 平移</text><text x="120" y="75" font-size="10">重叠面积为 y，平移距离为 x</text>
      <rect x="238" y="18" width="205" height="108" rx="8" fill="#eff6ff" stroke="#3b82f6"/><text x="340" y="45" font-weight="600">图2：y-x 函数图象</text><text x="340" y="75" font-size="10">过 (0,0)、(3, 5/2)、(6,0)</text>
    </g>
  `, "三角形平移重叠面积图像");

  I["math9-lx1-q12"] = mWrap(220, 130, `
    <g stroke="#334155" stroke-width="1.2">
      <rect x="50" y="15" width="120" height="100" fill="#ffffff"/>
      <rect x="50" y="48" width="40" height="34" fill="#0f172a"/>
      <rect x="130" y="48" width="40" height="34" fill="#0f172a"/>
    </g>
  `, "3x3方砖概率图");

  I["math9-lx1-q13"] = mWrap(280, 140, `
    <g stroke="#0f172a" stroke-width="1.5" fill="none" font-size="11">
      <polygon points="95,25 65,70 95,115 165,115 195,70 165,25"/>
      <polygon points="95,115 165,115 180,48 110,48" stroke="#0284c7"/>
      <text x="168" y="128" stroke="none" fill="#0f172a">D</text><text x="184" y="46" stroke="none" fill="#0284c7">G</text>
      <text x="102" y="45" stroke="none" fill="#0284c7">H(105°)</text>
    </g>
  `, "正六边形与平行四边形图");

  I["math9-lx1-q14"] = mWrap(340, 145, `
    <line x1="45" y1="120" x2="290" y2="120" stroke="#334155"/>
    <line x1="45" y1="20" x2="45" y2="120" stroke="#334155"/>
    <line x1="45" y1="120" x2="255" y2="30" stroke="#0284c7" stroke-width="2"/><text x="235" y="42" font-size="11" fill="#0284c7">小云(2,12)</text>
    <polyline points="45,30 95,52 145,52 195,120" fill="none" stroke="#dc2626" stroke-width="2"/><text x="120" y="45" font-size="11" fill="#dc2626">小涛</text>
  `, "行程相遇函数图像");

  I["math9-lx1-q15"] = mWrap(300, 140, `
    <rect x="75" y="20" width="130" height="100" fill="none" stroke="#0f172a" stroke-dasharray="4 3"/>
    <line x1="205" y1="20" x2="140" y2="120" stroke="#0284c7" stroke-width="1.8"/>
    <line x1="205" y1="20" x2="75" y2="85" stroke="#dc2626" stroke-width="1.8"/>
    <text x="64" y="22" font-size="11">A</text><text x="64" y="125" font-size="11">B</text>
    <text x="208" y="125" font-size="11">C</text><text x="208" y="22" font-size="11">D</text>
    <text x="138" y="132" font-size="11">E</text><text x="62" y="88" font-size="11" fill="#dc2626">G</text>
  `, "正方形两次折叠图");

  I["math9-lx1-q18"] = mWrap(300, 135, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="85,30 225,30 195,105 55,105"/>
      <line x1="85" y1="30" x2="195" y2="105"/>
      <line x1="225" y1="30" x2="120" y2="55" stroke="#0284c7"/>
      <line x1="225" y1="30" x2="160" y2="82" stroke="#0284c7"/>
      <text x="75" y="25" stroke="none" fill="#0f172a">A</text><text x="228" y="25" stroke="none" fill="#0f172a">D</text>
      <text x="112" y="65" stroke="none" fill="#0284c7">E</text><text x="155" y="92" stroke="none" fill="#0284c7">F</text>
    </g>
  `, "菱形对角线全等证明图");

  I["math9-lx1-q19"] = mWrap(320, 140, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <polygon points="75,35 205,35 245,110 105,110"/>
      <line x1="105" y1="110" x2="205" y2="35" stroke="#0284c7"/>
      <text x="95" y="122" stroke="none" fill="#0f172a">A(120°)</text><text x="248" y="122" stroke="none" fill="#0f172a">B(37°)</text>
      <text x="208" y="30" stroke="none" fill="#0f172a">C</text><text x="65" y="30" stroke="none" fill="#0f172a">D</text>
    </g>
  `, "梯形解直角三角形图");

  I["math9-lx1-q20"] = mWrap(320, 145, `
    <circle cx="150" cy="75" r="52" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="98" y1="75" x2="202" y2="75" stroke="#0f172a"/>
    <line x1="202" y1="75" x2="65" y2="25" stroke="#0284c7"/>
    <line x1="98" y1="75" x2="65" y2="25" stroke="#dc2626"/>
    <text x="86" y="78" font-size="11">A</text><text x="206" y="78" font-size="11">B</text>
    <text x="54" y="25" font-size="11" fill="#dc2626">C</text><text x="175" y="34" font-size="11">D</text>
    <text x="115" y="36" font-size="11">E</text>
  `, "圆切线与相似综合图");

  I["math9-lx1-q21"] = mWrap(440, 135, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="18" y="18" width="195" height="100" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="115" y="45" font-weight="600">条形统计图</text><text x="115" y="72" font-size="10">技能培训80 子女托育50 交友30</text>
      <rect x="228" y="18" width="195" height="100" rx="8" fill="#eff6ff" stroke="#3b82f6"/><text x="325" y="45" font-weight="600">扇形统计图</text><text x="325" y="72" font-size="10">交友联谊占 15%</text>
    </g>
  `, "青年人才需求统计图表");

  I["math9-lx1-q23"] = mWrap(460, 140, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="18" y="18" width="205" height="104" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="120" y="45" font-weight="600">图1：BN = 2AN</text><text x="120" y="75" font-size="10">求 PN 长度</text>
      <rect x="238" y="18" width="205" height="104" rx="8" fill="#eff6ff" stroke="#3b82f6"/><text x="340" y="45" font-weight="600">图2：∠AOP = 45°</text><text x="340" y="75" font-size="10">求点 P 横坐标 a</text>
    </g>
  `, "一次函数与反比例函数45度角图");

  I["math9-lx1-q24"] = mWrap(460, 140, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="18" y="18" width="205" height="104" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="120" y="45" font-weight="600">图1：沿 AC 平移</text><text x="120" y="75" font-size="10">求 △ACG 面积</text>
      <rect x="238" y="18" width="205" height="104" rx="8" fill="#eff6ff" stroke="#3b82f6"/><text x="340" y="45" font-weight="600">图2：∠BCE = ∠BCF</text><text x="340" y="75" font-size="10">求新函数表达式</text>
    </g>
  `, "二次函数平移综合图");

  I["math9-lx1-q25"] = mWrap(480, 140, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="140" height="100" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="85" y="45" font-weight="600">图1 初始位置</text><text x="85" y="72" font-size="10">B,C在AE,AF上</text>
      <rect x="170" y="16" width="140" height="100" rx="8" fill="#eff6ff" stroke="#3b82f6"/><text x="240" y="45" font-weight="600">图2 F在BC延长线</text><text x="240" y="72" font-size="10">求 BE 的长</text>
      <rect x="325" y="16" width="140" height="100" rx="8" fill="#fef3c7" stroke="#d97706"/><text x="395" y="45" font-weight="600">图3 BH = 1/3 BE</text><text x="395" y="72" font-size="10">求 DH 的最大值</text>
    </g>
  `, "矩形旋转与最值压轴图");
})();