/**
 * 泉城学库 PRO · 2026年4月济南市历下区九年级数学学情调研（中考二模）1:1 精确几何矢量图库（零剧透版）
 * 严格对照 2026.4.28 历下二模数学原卷第1-8页全部图形按真实数学坐标 1:1 精确绘制，
 * 辅助线与解题标红仅出现在 answerVisual 中（展开解析后可见），题干配图绝不剧透！
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function mWrap(w, h, body) {
    const wide = w >= 480 ? ' data-wide="1"' : '';
    return `<svg viewBox="0 0 ${w} ${h}"${wide} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="数学原卷几何图示"><rect width="${w}" height="${h}" rx="12" fill="#fcfdff" stroke="#dbeafe" stroke-width="1.4"/>${body}</svg>`;
  }

  // Q2: 防冲撞圆柱升降柱（标注“正面”）
  I["math-lx2-q2"] = mWrap(260, 210, `
    <g transform="translate(88,24)">
      <!-- 底部较宽圆形法兰底座 -->
      <ellipse cx="44" cy="128" rx="42" ry="12" fill="#334155" stroke="#0f172a" stroke-width="1.8"/>
      <path d="M2,108 L2,128 A42,12 0 0 0 86,128 L86,108 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
      <ellipse cx="44" cy="108" rx="42" ry="12" fill="#475569" stroke="#0f172a" stroke-width="1.8"/>
      <!-- 直立圆柱柱身 -->
      <path d="M20,16 L20,106 A24,7 0 0 0 68,106 L68,16 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="36" y="18" width="7" height="88" fill="#64748b" opacity="0.55"/>
      <!-- 顶部亮条与圆形顶面 -->
      <path d="M20,24 A24,7 0 0 0 68,24" fill="none" stroke="#facc15" stroke-width="4"/>
      <ellipse cx="44" cy="16" rx="24" ry="7" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>
    </g>
    <!-- 左下角正面指示线 -->
    <line x1="78" y1="156" x2="94" y2="140" stroke="#0f172a" stroke-width="2"/>
    <text x="72" y="175" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#0f172a">正面</text>
    <text x="130" y="198" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#334155">第 2 题图</text>
  `);

  // Q4 选项 A/B/C/D 四条数学曲线（严格对照原卷第1页）
  I["math-lx2-q4-a"] = mWrap(150, 100, `
    <path d="M34,82 C44,12 68,12 75,50 C82,88 106,88 116,18" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round"/>
  `);
  I["math-lx2-q4-b"] = mWrap(150, 100, `
    <path d="M75,30 C64,12 36,22 44,46 C26,64 50,86 72,74 C86,92 114,76 104,52 C122,34 94,12 75,30 Z" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round"/>
  `);
  I["math-lx2-q4-c"] = mWrap(150, 100, `
    <path d="M75,50 C79,48 82,54 76,58 C68,63 60,54 64,44 C69,32 86,31 93,43 C101,57 90,74 74,76 C54,78 42,60 46,40 C50,20 74,12 94,20 C112,28 118,52 108,72" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/>
  `);
  I["math-lx2-q4-d"] = mWrap(150, 100, `
    <path d="M75,50 C58,28 24,30 24,50 C24,70 58,72 75,50 C92,28 126,30 126,50 C126,70 92,72 75,50 Z" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round"/>
  `);

  // Q5: 平面直角坐标系，网格 -3..3，点 A(-1, 1)
  I["math-lx2-q5"] = mWrap(260, 235, `
    <g transform="translate(130,112)">
      <!-- 虚线网格：每格 24px，范围 -72..+72 -->
      <g stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 2">
        <line x1="-72" y1="-72" x2="-72" y2="72"/><line x1="-48" y1="-72" x2="-48" y2="72"/><line x1="-24" y1="-72" x2="-24" y2="72"/>
        <line x1="24" y1="-72" x2="24" y2="72"/><line x1="48" y1="-72" x2="48" y2="72"/><line x1="72" y1="-72" x2="72" y2="72"/>
        <line x1="-72" y1="-72" x2="72" y2="-72"/><line x1="-72" y1="-48" x2="72" y2="-48"/><line x1="-72" y1="-24" x2="72" y2="-24"/>
        <line x1="-72" y1="24" x2="72" y2="24"/><line x1="-72" y1="48" x2="72" y2="48"/><line x1="-72" y1="72" x2="72" y2="72"/>
      </g>
      <!-- 坐标轴 -->
      <line x1="-84" y1="0" x2="86" y2="0" stroke="#0f172a" stroke-width="1.8"/><polygon points="90,0 82,-4 82,4" fill="#0f172a"/>
      <line x1="0" y1="84" x2="0" y2="-86" stroke="#0f172a" stroke-width="1.8"/><polygon points="0,-90 -4,-82 4,-82" fill="#0f172a"/>
      <text x="88" y="14" font-family="Times New Roman, serif" font-style="italic" font-size="13" font-weight="700">x</text>
      <text x="-14" y="-82" font-family="Times New Roman, serif" font-style="italic" font-size="13" font-weight="700">y</text>
      <text x="-10" y="13" font-family="Times New Roman, serif" font-style="italic" font-size="11" font-weight="700">O</text>
      <g font-family="Arial, sans-serif" font-size="9.5" font-weight="700" fill="#334155" text-anchor="middle">
        <text x="-72" y="13">-3</text><text x="-48" y="13">-2</text><text x="-24" y="13">-1</text>
        <text x="24" y="13">1</text><text x="48" y="13">2</text><text x="72" y="13">3</text>
        <text x="-11" y="-69">3</text><text x="-11" y="-45">2</text><text x="-11" y="-21">1</text>
        <text x="-12" y="27">-1</text><text x="-12" y="51">-2</text><text x="-12" y="75">-3</text>
      </g>
      <!-- 点 A(-1, 1) => (-24, -24) -->
      <circle cx="-24" cy="-24" r="4.5" fill="#dc2626"/>
      <text x="-35" y="-29" font-family="Times New Roman, serif" font-style="italic" font-size="14" font-weight="800" fill="#dc2626">A</text>
    </g>
    <text x="130" y="222" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#334155">第 5 题图</text>
  `);

  // Q9: 等腰直角 △ABC 尺规作图（精确坐标：A=(36,162), B=(186,162), C=(186,12), D=(186,100), E=(215,88), P=(244,76)）
  I["math-lx2-q9"] = mWrap(320, 200, `
    <!-- △ABC -->
    <polygon points="36,162 186,162 186,12" fill="#f0f9ff" stroke="#0f172a" stroke-width="2"/>
    <rect x="176" y="152" width="10" height="10" fill="none" stroke="#0f172a" stroke-width="1.3"/>
    <!-- 射线 AO 过 D=(186,100) 延至 P=(244,76) 及更远 -->
    <line x1="36" y1="162" x2="278" y2="62" stroke="#0284c7" stroke-width="1.8"/>
    <!-- 尺规弧1（以A为圆心截M、N，半径46） -->
    <path d="M68.5,129.5 A46,46 0 0 1 82,162" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 2"/>
    <!-- 两弧交于 O=(118,128) -->
    <path d="M110,118 A38,38 0 0 1 124,140" fill="none" stroke="#64748b" stroke-width="1.2"/>
    <path d="M126,122 A38,38 0 0 0 108,136" fill="none" stroke="#64748b" stroke-width="1.2"/>
    <!-- 以C为圆心、CD=88为半径作弧交射线AO于P=(244,76) -->
    <path d="M186,100 A88,88 0 0 0 250,73" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 2"/>
    <!-- 以D、P为圆心作弧交于Q=(227,118)，射线CQ过E=(215,88)指向Q -->
    <path d="M214,116 A46,46 0 0 0 238,112" fill="none" stroke="#64748b" stroke-width="1.2"/>
    <path d="M218,108 A46,46 0 0 1 232,126" fill="none" stroke="#64748b" stroke-width="1.2"/>
    <line x1="186" y1="12" x2="234" y2="132" stroke="#0f172a" stroke-width="1.7"/>
    <!-- 顶点注记 -->
    <g font-family="Times New Roman, serif" font-style="italic" font-size="13.5" font-weight="800" fill="#0f172a">
      <text x="22" y="168">A</text><text x="184" y="178">B</text><text x="186" y="10" text-anchor="middle">C</text>
      <text x="54" y="132">M</text><text x="76" y="177">N</text><text x="116" y="144">O</text>
      <text x="171" y="99">D</text><text x="218" y="80">E</text><text x="252" y="88">P</text><text x="218" y="134">Q</text>
    </g>
    <text x="160" y="193" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#334155">第 9 题图</text>
  `);

  // Q13: 两个全等正五边形拼接，弧 BC 阴影扇形（精确 108°/144° 几何）
  I["math-lx2-q13"] = mWrap(260, 210, `
    <g transform="translate(130,90)">
      <!-- 公共竖直边 A(0,0) 至 (0,52)，左正五边形与右正五边形（边长=52） -->
      <!-- B = (-52*sin72°, -52*cos72°) = (-49.5, -16.1), C = (+49.5, -16.1) -->
      <!-- 阴影扇形 ABC：圆心角 144°，半径 52 -->
      <path d="M0,0 L-49.5,-16.1 A52,52 0 0 1 49.5,-16.1 Z" fill="#1e293b" opacity="0.88" stroke="#0f172a" stroke-width="1.8"/>
      <!-- 左正五边形 -->
      <polygon points="0,0 0,52 -49.5,68.1 -80.0,26 -49.5,-16.1" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <!-- 右正五边形 -->
      <polygon points="0,0 0,52 49.5,68.1 80.0,26 49.5,-16.1" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <g font-family="Times New Roman, serif" font-style="italic" font-size="14" font-weight="800" fill="#0f172a">
        <text x="0" y="16" text-anchor="middle">A</text>
        <text x="-63" y="-14">B</text>
        <text x="54" y="-14">C</text>
      </g>
    </g>
    <text x="130" y="196" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#334155">第 13 题图</text>
  `);

  // Q14: 甲乙质量-体积关系图（甲过(20,30)，乙过(20,5)）
  I["math-lx2-q14"] = mWrap(280, 215, `
    <g transform="translate(46,168)">
      <!-- 坐标轴：x轴 30cm³=165px (5.5px/cm³)，y轴 30g=120px (4px/g) -->
      <line x1="0" y1="0" x2="196" y2="0" stroke="#0f172a" stroke-width="2"/><polygon points="200,0 192,-4 192,4" fill="#0f172a"/>
      <line x1="0" y1="0" x2="0" y2="-142" stroke="#0f172a" stroke-width="2"/><polygon points="0,-146 -4,-138 4,-138" fill="#0f172a"/>
      <!-- 虚线辅助读点：(20,30)=>(110,-120) 与 (20,5)=>(110,-20) -->
      <line x1="110" y1="0" x2="110" y2="-120" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 3"/>
      <line x1="0" y1="-120" x2="110" y2="-120" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 3"/>
      <line x1="0" y1="-20" x2="110" y2="-20" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 3"/>
      <!-- 射线甲、射线乙 -->
      <line x1="0" y1="0" x2="132" y2="-144" stroke="#dc2626" stroke-width="2.4"/>
      <line x1="0" y1="0" x2="154" y2="-28" stroke="#0284c7" stroke-width="2.4"/>
      <circle cx="110" cy="-120" r="3.5" fill="#dc2626"/><circle cx="110" cy="-20" r="3.5" fill="#0284c7"/>
      <g font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#334155">
        <text x="-8" y="14">0</text><text x="55" y="15" text-anchor="middle">10</text><text x="110" y="15" text-anchor="middle">20</text><text x="165" y="15" text-anchor="middle">30</text>
        <text x="196" y="15" text-anchor="middle">V/cm³</text>
        <text x="-8" y="-16" text-anchor="end">5</text><text x="-8" y="-36" text-anchor="end">10</text><text x="-8" y="-76" text-anchor="end">20</text><text x="-8" y="-116" text-anchor="end">30</text>
        <text x="12" y="-138" font-weight="800">m/g</text>
      </g>
      <text x="140" y="-134" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#dc2626">甲</text>
      <text x="162" y="-26" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#0284c7">乙</text>
    </g>
    <text x="140" y="204" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#334155">第 14 题图</text>
  `);

  // Q15: 矩形 ABCD 沿 BE 折叠（C左上、B右上、D左下、A右下，真实比例：AD=3√6≈7.35, AB=8√10/5≈5.06, G在AB上AG=√10≈3.16, F为DG中点）
  I["math-lx2-q15"] = mWrap(310, 210, `
    <!-- 缩放系数 27px/单位：D=(46,162), A=(244,162), C=(46,26), B=(244,26) -->
    <!-- G=(244, 162-85.4)=(244,77), F=DG中点=(145,119.5), E=(185,162) -->
    <polygon points="46,26 244,26 185,162 46,162" fill="#f8fafc" stroke="none"/>
    <!-- 矩形实边 CD, CB, DE, BG -->
    <polyline points="244,26 46,26 46,162 185,162" fill="none" stroke="#0f172a" stroke-width="2"/>
    <line x1="244" y1="26" x2="244" y2="77" stroke="#0f172a" stroke-width="2"/>
    <!-- 折前虚线 EA, GA -->
    <polyline points="185,162 244,162 244,77" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5 3"/>
    <!-- 折痕 BE 与折后 △BFE -->
    <polygon points="244,26 145,119.5 185,162" fill="#dbeafe" fill-opacity="0.7" stroke="#0284c7" stroke-width="2"/>
    <!-- 直线 DFG -->
    <line x1="46" y1="162" x2="244" y2="77" stroke="#0f172a" stroke-width="1.9"/>
    <circle cx="145" cy="119.5" r="3.2" fill="#dc2626"/>
    <g font-family="Times New Roman, serif" font-style="italic" font-size="14" font-weight="800" fill="#0f172a">
      <text x="32" y="26">C</text><text x="252" y="26">B</text>
      <text x="32" y="168">D</text><text x="250" y="168">A</text>
      <text x="182" y="178">E</text><text x="252" y="81">G</text><text x="132" y="114" fill="#dc2626">F</text>
    </g>
    <text x="155" y="198" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#334155">第 15 题图</text>
  `);

  // Q18: 平行四边形 ABCD，对角线 AC 上 AE=CF，EG∥FH
  I["math-lx2-q18"] = mWrap(320, 195, `
    <polygon points="48,34 218,34 268,148 98,148" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
    <line x1="48" y1="34" x2="268" y2="148" stroke="#0f172a" stroke-width="1.8"/>
    <!-- E在AC近A(103,62.5), G在AD(138,34); F在AC近C(213,119.5), H在BC(178,148) -->
    <line x1="103" y1="62.5" x2="138" y2="34" stroke="#0284c7" stroke-width="2"/>
    <line x1="213" y1="119.5" x2="178" y2="148" stroke="#0284c7" stroke-width="2"/>
    <g font-family="Times New Roman, serif" font-style="italic" font-size="14" font-weight="800" fill="#0f172a">
      <text x="33" y="36">A</text><text x="136" y="25">G</text><text x="223" y="34">D</text>
      <text x="84" y="156">B</text><text x="174" y="164">H</text><text x="273" y="156">C</text>
      <text x="90" y="75" fill="#0284c7">E</text><text x="218" y="116" fill="#0284c7">F</text>
    </g>
    <text x="160" y="184" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#334155">第 18 题图</text>
  `);

  // Q19: 济南新型无障碍侧跪公交车三联图（图1 实景示意 + 图2 未侧跪 30° + 图3 侧跪 10° 搭站台）
  I["math-lx2-q19"] = mWrap(620, 225, `
    <!-- 图1：无障碍踏板实景矢量示意 -->
    <g transform="translate(14,18)">
      <rect x="0" y="0" width="144" height="162" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.3"/>
      <!-- 车门框 -->
      <rect x="64" y="14" width="68" height="92" fill="#334155" stroke="#0f172a" stroke-width="1.5"/>
      <rect x="74" y="24" width="48" height="72" fill="#e2e8f0"/>
      <!-- 展开的无障碍斜坡踏板（黄黑警示边） -->
      <polygon points="74,94 126,94 68,148 16,148" fill="#1e293b" stroke="#facc15" stroke-width="3" stroke-dasharray="7 4"/>
      <text x="72" y="182" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">第 19 题图 1</text>
    </g>
    <!-- 图2：未侧跪（MN⊥地面，踏板AB倾角30°） -->
    <g transform="translate(178,18)">
      <!-- 地面线 -->
      <line x1="0" y1="158" x2="196" y2="158" stroke="#0f172a" stroke-width="2"/>
      <text x="128" y="174" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700">地面</text>
      <!-- 竖直车厢 MN 在左侧 -->
      <rect x="74" y="14" width="110" height="128" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
      <text x="129" y="76" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#334155">车</text>
      <text x="129" y="96" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#334155">厢</text>
      <!-- 两车轮 -->
      <rect x="92" y="130" width="16" height="28" rx="3" fill="#1e293b"/>
      <rect x="148" y="130" width="16" height="28" rx="3" fill="#1e293b"/>
      <!-- 踏板 AB（A在车厢左侧壁底，B在地面，∠ABN=30°） -->
      <line x1="74" y1="124" x2="15" y2="158" stroke="#dc2626" stroke-width="2.6"/>
      <line x1="74" y1="142" x2="74" y2="158" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3 2"/>
      <path d="M35,158 A20,20 0 0 0 32,148" fill="none" stroke="#dc2626" stroke-width="1.4"/>
      <text x="48" y="154" font-family="Arial" font-size="10.5" font-weight="800" fill="#dc2626">30°</text>
      <g font-family="Times New Roman, serif" font-style="italic" font-size="12.5" font-weight="800" fill="#0f172a">
        <text x="60" y="18">M</text><text x="64" y="122">A</text><text x="62" y="152">N</text><text x="6" y="155">B</text>
      </g>
      <text x="98" y="196" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800">第 19 题图 2</text>
    </g>
    <!-- 图3：侧跪功能（车厢略向左倾，左侧有站台EFG，踏板AB倾角10°） -->
    <g transform="translate(396,18)">
      <line x1="0" y1="158" x2="210" y2="158" stroke="#0f172a" stroke-width="2"/>
      <text x="146" y="174" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" font-weight="700">地面</text>
      <!-- 站台矩形 EFG -->
      <rect x="8" y="142" width="66" height="16" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>
      <text x="41" y="154" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="9.5" font-weight="700">站台</text>
      <!-- 略向左倾斜车厢 -->
      <g transform="rotate(-6 146 156)">
        <rect x="92" y="16" width="104" height="126" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
        <text x="144" y="76" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#334155">车</text>
        <text x="144" y="96" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#334155">厢</text>
      </g>
      <rect x="108" y="132" width="15" height="26" rx="3" fill="#1e293b"/>
      <rect x="162" y="132" width="15" height="26" rx="3" fill="#1e293b"/>
      <!-- 踏板 AB 搭在站台顶面 EF 上（倾角10°） -->
      <line x1="92" y1="132" x2="38" y2="142" stroke="#dc2626" stroke-width="2.6"/>
      <text x="65" y="132" font-family="Arial" font-size="10.5" font-weight="800" fill="#dc2626">10°</text>
      <g font-family="Times New Roman, serif" font-style="italic" font-size="12" font-weight="800" fill="#0f172a">
        <text x="72" y="24">M</text><text x="86" y="128">A</text><text x="85" y="154">N</text>
        <text x="34" y="138">B</text><text x="-2" y="144">E</text><text x="-2" y="162">G</text><text x="76" y="146">F</text>
      </g>
      <text x="104" y="196" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800">第 19 题图 3</text>
    </g>
  `);

  // Q20: 圆 O，∠AOB=90°，C在OB延长线上，CD切圆O于D，AD交OC于E（精确 r=60, OE=20, BC=40, OC=100, D=(146,56)）
  I["math-lx2-q20"] = mWrap(300, 215, `
    <!-- O=(110,104), r=60 => A=(110,164), B=(170,104), C=(210,104), D=(110+36, 104-48)=(146,56), E=(130,104) -->
    <circle cx="110" cy="104" r="60" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
    <line x1="110" y1="104" x2="110" y2="164" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="110" y1="104" x2="210" y2="104" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="110" y="104" width="9" height="9" fill="none" stroke="#0f172a" stroke-width="1.3"/>
    <!-- 切线 CD 与弦 AD -->
    <line x1="146" y1="56" x2="210" y2="104" stroke="#0284c7" stroke-width="2"/>
    <line x1="110" y1="164" x2="146" y2="56" stroke="#0f172a" stroke-width="1.9"/>
    <circle cx="110" cy="104" r="2.8" fill="#0f172a"/>
    <g font-family="Times New Roman, serif" font-style="italic" font-size="14" font-weight="800" fill="#0f172a">
      <text x="95" y="106">O</text><text x="106" y="180">A</text><text x="133" y="119">E</text>
      <text x="172" y="119">B</text><text x="215" y="109">C</text><text x="148" y="48">D</text>
    </g>
    <text x="150" y="202" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#334155">第 20 题图</text>
  `);

  // Q20 官方解析辅助线图（连半径 OD 构造 Rt△ODC）
  I["math-lx2-q20-ans"] = mWrap(300, 215, `
    <circle cx="110" cy="104" r="60" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
    <line x1="110" y1="104" x2="110" y2="164" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="110" y1="104" x2="210" y2="104" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="110" y="104" width="9" height="9" fill="none" stroke="#0f172a" stroke-width="1.3"/>
    <line x1="146" y1="56" x2="210" y2="104" stroke="#0284c7" stroke-width="2"/>
    <line x1="110" y1="164" x2="146" y2="56" stroke="#0f172a" stroke-width="1.9"/>
    <!-- 红色辅助线：连半径 OD ⊥ CD -->
    <line x1="110" y1="104" x2="146" y2="56" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>
    <polygon points="146,56 152,61 147,67 141,62" fill="none" stroke="#dc2626" stroke-width="1.4"/>
    <g font-family="Times New Roman, serif" font-style="italic" font-size="13.5" font-weight="800" fill="#0f172a">
      <text x="95" y="106">O</text><text x="106" y="180">A</text><text x="133" y="119">E</text>
      <text x="172" y="119">B</text><text x="215" y="109">C</text><text x="148" y="48">D</text>
    </g>
    <text x="120" y="74" font-family="Arial" font-size="11" font-weight="800" fill="#dc2626">r=3</text>
    <text x="184" y="75" font-family="Arial" font-size="11" font-weight="800" fill="#dc2626">CD=r+1=4</text>
    <text x="150" y="202" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800" fill="#dc2626">辅助线：连半径 OD（∠ODC=90°），Rt△ODC 勾股得 r=3</text>
  `);

  // Q21: 志愿服务时长四组扇形统计图（C=40%=144°, D=20%=72°, A=30%=108°, B=10%=36°）
  I["math-lx2-q21"] = mWrap(260, 200, `
    <g transform="translate(130,96)">
      <!-- 自12点钟(-90°)顺时针：C(144°至+54°), D(72°至+126°), A(108°至+234°), B(36°至+270°/-90°) -->
      <path d="M0,0 L0,-76 A76,76 0 0 1 44.7,61.5 Z" fill="#dbeafe" stroke="#0f172a" stroke-width="1.8"/>
      <path d="M0,0 L44.7,61.5 A76,76 0 0 1 -44.7,61.5 Z" fill="#fef3c7" stroke="#0f172a" stroke-width="1.8"/>
      <path d="M0,0 L-44.7,61.5 A76,76 0 0 1 -44.7,-61.5 Z" fill="#dcfce7" stroke="#0f172a" stroke-width="1.8"/>
      <path d="M0,0 L-44.7,-61.5 A76,76 0 0 1 0,-76 Z" fill="#fee2e2" stroke="#0f172a" stroke-width="1.8"/>
      <g font-family="Arial, sans-serif" font-size="16" font-weight="900" fill="#0f172a" text-anchor="middle">
        <text x="42" y="2">C</text>
        <text x="0" y="54">D</text>
        <text x="-44" y="6">A</text>
        <text x="-16" y="-44">B</text>
      </g>
    </g>
    <text x="130" y="190" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#334155">第 21 题扇形统计图</text>
  `);

  // Q23: 反比例函数与正比例函数交于 A，过 B 作 x 轴垂线交 OA 于 C、交 x 轴于 D（图1连OB、图2连AB）
  I["math-lx2-q23"] = mWrap(520, 215, `
    <!-- 图1 -->
    <g transform="translate(36,174)">
      <line x1="-10" y1="0" x2="188" y2="0" stroke="#0f172a" stroke-width="1.8"/><polygon points="192,0 184,-3.5 184,3.5" fill="#0f172a"/>
      <line x1="0" y1="10" x2="0" y2="-150" stroke="#0f172a" stroke-width="1.8"/><polygon points="0,-154 -3.5,-146 3.5,-146" fill="#0f172a"/>
      <!-- 反比例曲线 y=12/x (按比例绘制) -->
      <path d="M36,-142 Q56,-76 92,-56 Q132,-38 176,-28" fill="none" stroke="#0284c7" stroke-width="2.2"/>
      <!-- 直线 OAC -->
      <line x1="0" y1="0" x2="140" y2="-148" stroke="#0f172a" stroke-width="1.8"/>
      <!-- 垂线 CD 经过 B(126,-40), C(126,-133), D(126,0) -->
      <line x1="126" y1="0" x2="126" y2="-144" stroke="#0f172a" stroke-width="1.7"/>
      <line x1="0" y1="0" x2="126" y2="-40" stroke="#dc2626" stroke-width="1.8"/>
      <circle cx="70" cy="-74" r="3" fill="#0f172a"/><circle cx="126" cy="-40" r="3" fill="#dc2626"/><circle cx="126" cy="-133" r="3" fill="#0f172a"/>
      <g font-family="Times New Roman, serif" font-style="italic" font-size="13.5" font-weight="800" fill="#0f172a">
        <text x="-12" y="12">O</text><text x="184" y="14">x</text><text x="-13" y="-144">y</text>
        <text x="56" y="-76">A</text><text x="131" y="-44">B</text><text x="132" y="-131">C</text><text x="128" y="14">D</text>
      </g>
      <text x="92" y="31" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800">第 23 题图 1</text>
    </g>
    <!-- 图2 -->
    <g transform="translate(292,174)">
      <line x1="-10" y1="0" x2="188" y2="0" stroke="#0f172a" stroke-width="1.8"/><polygon points="192,0 184,-3.5 184,3.5" fill="#0f172a"/>
      <line x1="0" y1="10" x2="0" y2="-150" stroke="#0f172a" stroke-width="1.8"/><polygon points="0,-154 -3.5,-146 3.5,-146" fill="#0f172a"/>
      <path d="M22,-144 Q38,-60 76,-34 Q122,-18 176,-12" fill="none" stroke="#0284c7" stroke-width="2.2"/>
      <line x1="0" y1="0" x2="152" y2="-148" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="142" y1="0" x2="142" y2="-146" stroke="#0f172a" stroke-width="1.7"/>
      <line x1="48" y1="-47" x2="142" y2="-15" stroke="#dc2626" stroke-width="1.8"/>
      <circle cx="48" cy="-47" r="3" fill="#0f172a"/><circle cx="142" cy="-15" r="3" fill="#dc2626"/><circle cx="142" cy="-138" r="3" fill="#0f172a"/>
      <g font-family="Times New Roman, serif" font-style="italic" font-size="13.5" font-weight="800" fill="#0f172a">
        <text x="-12" y="12">O</text><text x="184" y="14">x</text><text x="-13" y="-144">y</text>
        <text x="35" y="-44">A</text><text x="146" y="-18">B</text><text x="148" y="-134">C</text><text x="144" y="14">D</text>
      </g>
      <text x="92" y="31" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800">第 23 题图 2</text>
    </g>
  `);

  // Q24: 双抛物线 C1(y=1/4 x²-2x+3) 与 C2(y=-1/4 x²+x+3)，图1(D=A) 与 图2(四边形CDBE)
  // 坐标系缩放：O=(68,144), 1单位=22px => A(2,0)=(112,144), B(6,0)=(200,144), C(0,3)=(68,78)
  I["math-lx2-q24"] = mWrap(560, 225, `
    <!-- 图1 -->
    <g transform="translate(0,0)">
      <line x1="20" y1="144" x2="254" y2="144" stroke="#0f172a" stroke-width="1.7"/><polygon points="258,144 250,140.5 250,147.5" fill="#0f172a"/>
      <line x1="68" y1="184" x2="68" y2="20" stroke="#0f172a" stroke-width="1.7"/><polygon points="68,16 64.5,24 71.5,24" fill="#0f172a"/>
      <!-- C1: y=1/4x²-2x+3，顶点(4,-1)=(156,166)，过(-1,5.25)=(46,28.5), C(68,78), A(112,144), B(200,144), (7,1.25)=(222,116.5) -->
      <path d="M46,28.5 Q156,288 238,62" fill="none" stroke="#0f172a" stroke-width="1.9"/>
      <!-- C2: y=-1/4x²+x+3，顶点(2,4)=(112,56)，过(-1.5,0.9)=(35,124), C(68,78), B(200,144), (7,-2.25)=(222,193) -->
      <path d="M32,128 Q112,-14 216,178" fill="none" stroke="#0284c7" stroke-width="1.9"/>
      <!-- 直线 BC -->
      <line x1="48" y1="68" x2="220" y2="154" stroke="#475569" stroke-width="1.5"/>
      <!-- 直线 y=2x-4 过 D=A(112,144), F(2.8,1.6)=(129.6,108.8), E(3.66,3.31)=(148.5,71.2) -->
      <line x1="98" y1="172" x2="164" y2="40" stroke="#dc2626" stroke-width="1.8"/>
      <circle cx="68" cy="78" r="3" fill="#0f172a"/><circle cx="112" cy="144" r="3" fill="#dc2626"/><circle cx="200" cy="144" r="3" fill="#0f172a"/>
      <circle cx="129.6" cy="108.8" r="3" fill="#dc2626"/><circle cx="148.5" cy="71.2" r="3" fill="#dc2626"/>
      <g font-family="Times New Roman, serif" font-style="italic" font-size="13" font-weight="800" fill="#0f172a">
        <text x="56" y="157">O</text><text x="252" y="158">x</text><text x="56" y="25">y</text>
        <text x="54" y="80">C</text><text x="115" y="158">D</text><text x="110" y="172" font-style="normal" font-size="11">(A)</text>
        <text x="200" y="158">B</text><text x="135" y="114">F</text><text x="150" y="65">E</text>
      </g>
      <text x="138" y="208" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800">第 24 题图 1</text>
    </g>
    <!-- 图2：F(3,1.5)=(134,111) 为 DE 中点，四边形 CDBE 为菱形 -->
    <g transform="translate(284,0)">
      <line x1="20" y1="144" x2="254" y2="144" stroke="#0f172a" stroke-width="1.7"/><polygon points="258,144 250,140.5 250,147.5" fill="#0f172a"/>
      <line x1="68" y1="184" x2="68" y2="20" stroke="#0f172a" stroke-width="1.7"/><polygon points="68,16 64.5,24 71.5,24" fill="#0f172a"/>
      <path d="M46,28.5 Q156,288 238,62" fill="none" stroke="#0f172a" stroke-width="1.9"/>
      <path d="M32,128 Q112,-14 216,178" fill="none" stroke="#0284c7" stroke-width="1.9"/>
      <!-- 菱形 CDBE：C(68,78), D(2.17,-0.16)=(115.7,147.5), B(200,144), E(3.83,3.16)=(152.3,74.5) -->
      <polygon points="68,78 115.7,147.5 200,144 152.3,74.5" fill="#fef3c7" fill-opacity="0.55" stroke="#dc2626" stroke-width="1.8"/>
      <line x1="48" y1="68" x2="220" y2="154" stroke="#475569" stroke-width="1.5"/>
      <line x1="104" y1="171" x2="168" y2="43" stroke="#dc2626" stroke-width="1.8"/>
      <circle cx="134" cy="111" r="3" fill="#dc2626"/>
      <g font-family="Times New Roman, serif" font-style="italic" font-size="13" font-weight="800" fill="#0f172a">
        <text x="56" y="157">O</text><text x="252" y="158">x</text><text x="56" y="25">y</text>
        <text x="54" y="80">C</text><text x="108" y="162">D</text><text x="202" y="158">B</text><text x="140" y="114">F</text><text x="155" y="68">E</text>
      </g>
      <text x="138" y="208" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800">第 24 题图 2</text>
    </g>
  `);

  // Q25: 旋转平行压轴三联图（图1: k=1; 图2: k=2, DE=2AD; 图3: k=2, AB=2CE）
  I["math-lx2-q25"] = mWrap(620, 200, `
    <!-- 图1：k=1，B(24,152), D(88,152), C(152,152), A(50,48), E(168,88), M(176,56) -->
    <g transform="translate(0,0)">
      <polygon points="24,152 152,152 50,48" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="50" y1="48" x2="88" y2="152" stroke="#0f172a" stroke-width="1.7"/>
      <line x1="152" y1="152" x2="178" y2="48" stroke="#0284c7" stroke-width="1.8"/>
      <line x1="88" y1="152" x2="167" y2="92" stroke="#0f172a" stroke-width="1.7"/>
      <g font-family="Times New Roman, serif" font-style="italic" font-size="13" font-weight="800" fill="#0f172a">
        <text x="46" y="42">A</text><text x="12" y="158">B</text><text x="84" y="168">D</text>
        <text x="154" y="166">C</text><text x="154" y="88">E</text><text x="160" y="54">M</text>
      </g>
      <text x="98" y="188" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800">第 25 题图 1</text>
    </g>
    <!-- 图2：k=2，BD:CD=1:2，加连 AE，AC 交 DE 于 F -->
    <g transform="translate(206,0)">
      <polygon points="22,152 154,152 62,48" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="62" y1="48" x2="66" y2="152" stroke="#0f172a" stroke-width="1.7"/>
      <line x1="154" y1="152" x2="194" y2="48" stroke="#0284c7" stroke-width="1.8"/>
      <line x1="66" y1="152" x2="180" y2="84" stroke="#0f172a" stroke-width="1.7"/>
      <line x1="62" y1="48" x2="180" y2="84" stroke="#0f172a" stroke-width="1.7"/>
      <g font-family="Times New Roman, serif" font-style="italic" font-size="13" font-weight="800" fill="#0f172a">
        <text x="58" y="42">A</text><text x="10" y="158">B</text><text x="62" y="168">D</text>
        <text x="156" y="166">C</text><text x="166" y="82">E</text><text x="176" y="54">M</text><text x="124" y="132">F</text>
      </g>
      <text x="104" y="188" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800">第 25 题图 2</text>
    </g>
    <!-- 图3：k=2，AB=2CE -->
    <g transform="translate(414,0)">
      <polygon points="22,152 154,152 54,42" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="54" y1="42" x2="66" y2="152" stroke="#0f172a" stroke-width="1.7"/>
      <line x1="154" y1="152" x2="188" y2="42" stroke="#0284c7" stroke-width="1.8"/>
      <line x1="66" y1="152" x2="171" y2="97" stroke="#0f172a" stroke-width="1.7"/>
      <line x1="54" y1="42" x2="171" y2="97" stroke="#0f172a" stroke-width="1.7"/>
      <g font-family="Times New Roman, serif" font-style="italic" font-size="13" font-weight="800" fill="#0f172a">
        <text x="50" y="36">A</text><text x="10" y="158">B</text><text x="62" y="168">D</text>
        <text x="156" y="166">C</text><text x="176" y="99">E</text><text x="172" y="50">M</text><text x="122" y="138">F</text>
      </g>
      <text x="104" y="188" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11.5" font-weight="800">第 25 题图 3</text>
    </g>
  `);

  // Q25 官方解析辅助线图（左：延长AD、EC交于K证△ABD∽△KCD得DK=DE；右：作DG∥AB交AC于G求面积比5/14）
  I["math-lx2-q25-ans"] = mWrap(560, 220, `
    <!-- 左：延长 AD 与 EC 交于 K -->
    <g transform="translate(20,10)">
      <polygon points="34,112 154,112 68,26" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="68" y1="26" x2="74" y2="112" stroke="#0f172a" stroke-width="1.7"/>
      <line x1="154" y1="112" x2="188" y2="44" stroke="#0284c7" stroke-width="1.8"/>
      <line x1="74" y1="112" x2="178" y2="64" stroke="#0f172a" stroke-width="1.7"/>
      <!-- 红色辅助线：延长 AD 与 EC 交于 K -->
      <line x1="74" y1="112" x2="84" y2="188" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="154" y1="112" x2="84" y2="188" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3"/>
      <circle cx="84" cy="188" r="3" fill="#dc2626"/>
      <g font-family="Times New Roman, serif" font-style="italic" font-size="13" font-weight="800" fill="#0f172a">
        <text x="64" y="20">A</text><text x="20" y="116">B</text><text x="60" y="124">D</text>
        <text x="158" y="122">C</text><text x="182" y="64">E</text><text x="72" y="198" fill="#dc2626">K</text>
      </g>
      <text x="114" y="204" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800" fill="#dc2626">延长AD、EC交于K，DK=k·AD=DE</text>
    </g>
    <!-- 右：作 DG ∥ AB ∥ CE 交 AC 于 G -->
    <g transform="translate(300,10)">
      <polygon points="24,152 164,152 58,34" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="58" y1="34" x2="71" y2="152" stroke="#0f172a" stroke-width="1.7"/>
      <line x1="164" y1="152" x2="190" y2="62" stroke="#0284c7" stroke-width="1.8"/>
      <line x1="71" y1="152" x2="181" y2="93" stroke="#0f172a" stroke-width="1.7"/>
      <line x1="58" y1="34" x2="181" y2="93" stroke="#0f172a" stroke-width="1.7"/>
      <!-- 红色辅助线：过D作DG∥AB交AC于G -->
      <line x1="71" y1="152" x2="94" y2="74" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>
      <circle cx="94" cy="74" r="3" fill="#dc2626"/>
      <g font-family="Times New Roman, serif" font-style="italic" font-size="13" font-weight="800" fill="#0f172a">
        <text x="54" y="28">A</text><text x="12" y="158">B</text><text x="67" y="168">D</text>
        <text x="166" y="166">C</text><text x="186" y="96">E</text><text x="128" y="134">F</text>
        <text x="98" y="72" fill="#dc2626">G</text>
      </g>
      <text x="116" y="196" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="10.5" font-weight="800" fill="#dc2626">作DG∥AB交AC于G，AF:AC=5:7 → 面积比5/14</text>
    </g>
  `);
})();
