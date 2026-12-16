/**
 * 泉城学库 PRO · 2026年11月济南市槐荫区八年级数学期中质量检测 1:1 矢量图示库
 * 全部采用高清晰度矢量 SVG，零剧透、零水印、可无限缩放
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function mWrap(w, h, body, label) {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || '数学原卷矢量图示'}" style="display:block;width:100%;height:auto;background:#ffffff;border-radius:10px;"><rect width="${w}" height="${h}" rx="10" fill="#fcfdff" stroke="#dbeafe" stroke-width="1.2"/>${body}</svg>`;
  }

  // Q2: 第二象限云形
  I["math8a-hy26-q2"] = mWrap(260, 125, `
    <line x1="35" y1="68" x2="225" y2="68" stroke="#334155"/><line x1="130" y1="15" x2="130" y2="115" stroke="#334155"/>
    <ellipse cx="88" cy="42" rx="26" ry="16" fill="#cbd5e1" stroke="#64748b"/>
    <text x="88" y="46" text-anchor="middle" font-size="11">云形</text>
    <text x="135" y="78" font-size="10">O</text>
  `, "第二象限云形坐标图");

  // Q3: 函数图象判断
  I["math8a-hy26-q3"] = mWrap(480, 115, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="105" height="80" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="67" y="55" font-weight="600">A 开口向上抛物线</text>
      <rect x="130" y="16" width="105" height="80" rx="6" fill="#fef2f2" stroke="#ef4444"/><text x="182" y="55" font-weight="600">B 开口向右抛物线</text>
      <rect x="245" y="16" width="105" height="80" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="297" y="55" font-weight="600">C 双曲线(Ⅰ,Ⅲ)</text>
      <rect x="360" y="16" width="105" height="80" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="412" y="55" font-weight="600">D 递减直线</text>
    </g>
  `, "函数概念图象辨析");

  // Q6: 五子棋坐标系
  I["math8a-hy26-q6"] = mWrap(280, 130, `
    <rect x="65" y="18" width="150" height="94" fill="#fefce8" stroke="#ca8a04"/>
    <circle cx="155" cy="75" r="5" fill="#0f172a"/><text x="165" y="78" font-size="10">M(1,-2)</text>
    <circle cx="120" cy="100" r="5" fill="#ffffff" stroke="#0f172a"/><text x="128" y="104" font-size="10">①(-1,-4)</text>
    <circle cx="155" cy="40" r="5" fill="#ffffff" stroke="#0f172a"/><text x="165" y="44" font-size="10">②</text>
  `, "五子棋平面直角坐标系图");

  // Q7: 数轴实数
  I["math8a-hy26-q7"] = mWrap(320, 75, `
    <line x1="35" y1="38" x2="285" y2="38" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="65" cy="38" r="3.5" fill="#dc2626"/><text x="65" y="26" text-anchor="middle" font-size="11" fill="#dc2626">b</text>
    <text x="105" y="55" text-anchor="middle" font-size="11">-1</text>
    <text x="165" y="55" text-anchor="middle" font-size="11">0</text>
    <circle cx="205" cy="38" r="3.5" fill="#0284c7"/><text x="205" y="26" text-anchor="middle" font-size="11" fill="#0284c7">a</text>
    <text x="235" y="55" text-anchor="middle" font-size="11">1</text>
  `, "实数a、b数轴位置图");

  // Q8, Q9, Q10, Q15, Q16, Q19, Q20, Q21, Q22, Q24, Q25, Q26
  I["math8a-hy26-q8"] = mWrap(480, 115, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="105" height="80" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="67" y="55">A: k&gt;0, b&gt;0</text>
      <rect x="130" y="16" width="105" height="80" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="182" y="55">B: k&gt;0, b&lt;0</text>
      <rect x="245" y="16" width="105" height="80" rx="6" fill="#ecfdf5" stroke="#10b981"/><text x="297" y="55">C: k&lt;0, b&gt;0</text>
      <rect x="360" y="16" width="105" height="80" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="412" y="55">D: k&lt;0, b&lt;0</text>
    </g>
  `, "一次函数图象选项");

  I["math8a-hy26-q9"] = mWrap(260, 130, `
    <rect x="100" y="20" width="60" height="90" fill="#f8fafc" stroke="#0f172a"/>
    <path d="M100,110 Q160,95 100,80 Q160,65 100,50 Q160,35 160,20" fill="none" stroke="#16a34a" stroke-width="1.8"/>
    <text x="166" y="112" font-size="11">A</text><text x="166" y="25" font-size="11">B</text>
  `, "圆柱葛藤缠绕最短路径图");

  I["math8a-hy26-q10"] = mWrap(300, 135, `
    <line x1="40" y1="75" x2="260" y2="75" stroke="#334155"/><line x1="150" y1="15" x2="150" y2="125" stroke="#334155"/>
    <polygon points="150,75 170,75 160,58" fill="#dbeafe" stroke="#0284c7"/>
    <polygon points="150,75 160,58 130,58" fill="#fef3c7" stroke="#d97706"/>
    <text x="172" y="88" font-size="10">A(1,0)</text><text x="162" y="52" font-size="10">A₁</text>
  `, "等边三角形旋转规律图");

  I["math8a-hy26-q15"] = mWrap(320, 135, `
    <line x1="45" y1="110" x2="275" y2="110" stroke="#334155"/>
    <line x1="45" y1="20" x2="45" y2="110" stroke="#334155"/>
    <line x1="45" y1="110" x2="245" y2="30" stroke="#0284c7" stroke-width="1.8"/>
    <line x1="85" y1="110" x2="205" y2="30" stroke="#dc2626" stroke-width="1.8"/>
    <text x="202" y="122" font-size="10">4</text><text x="242" y="122" font-size="10">5</text>
    <text x="18" y="34" font-size="10">300</text>
  `, "甲乙两车追及函数图像");

  I["math8a-hy26-q16"] = mWrap(260, 130, `
    <rect x="75" y="20" width="110" height="90" fill="none" stroke="#0f172a" stroke-width="1.5"/>
    <polygon points="75,45 75,110 135,110" fill="none" stroke="#94a3b8" stroke-dasharray="4 3"/>
    <polygon points="75,45 135,110 135,62" fill="#eff6ff" stroke="#0284c7"/>
    <text x="64" y="22" font-size="11">A</text><text x="188" y="22" font-size="11">D</text>
    <text x="64" y="114" font-size="11">B</text><text x="188" y="114" font-size="11">C</text>
    <text x="62" y="48" font-size="11">E</text><text x="138" y="62" font-size="11" fill="#0284c7">B₁</text>
  `, "正方形翻折等腰三角形图");

  I["math8a-hy26-q20"] = mWrap(280, 130, `
    <line x1="45" y1="105" x2="235" y2="105" stroke="#334155" stroke-width="2"/>
    <line x1="205" y1="25" x2="205" y2="105" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="205" y1="25" x2="95" y2="105" stroke="#0284c7" stroke-width="1.6"/>
    <text x="210" y="28" font-size="11">A</text><text x="85" y="118" font-size="11">B</text>
    <text x="205" y="118" font-size="11">C</text>
  `, "定滑轮滑块勾股定理图");

  I["math8a-hy26-q21"] = mWrap(280, 130, `
    <line x1="40" y1="105" x2="240" y2="105" stroke="#334155"/>
    <line x1="75" y1="20" x2="75" y2="120" stroke="#334155"/>
    <line x1="75" y1="105" x2="185" y2="35" stroke="#0284c7" stroke-width="1.6"/>
    <line x1="75" y1="30" x2="215" y2="105" stroke="#dc2626" stroke-width="1.6"/>
    <text x="135" y="65" font-size="11">P(2,2)</text><text x="54" y="34" font-size="10">B(0,6)</text><text x="215" y="118" font-size="10">A</text>
  `, "正比例与一次函数交点图");

  I["math8a-hy26-q22"] = mWrap(280, 130, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <line x1="165" y1="25" x2="165" y2="105"/><line x1="165" y1="105" x2="80" y2="105"/>
      <line x1="80" y1="105" x2="165" y2="25" stroke="#0284c7"/>
      <line x1="80" y1="105" x2="165" y2="75" stroke="#0284c7"/>
      <text x="170" y="28" stroke="none" fill="#0f172a">A</text><text x="170" y="78" stroke="none" fill="#0f172a">B</text>
      <text x="170" y="114" stroke="none" fill="#0f172a">D</text><text x="68" y="114" stroke="none" fill="#0f172a">C</text>
    </g>
  `, "池塘测距勾股定理图");

  I["math8a-hy26-q24"] = mWrap(460, 130, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="135" height="90" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="82" y="45" font-weight="600">图1/2：赵爽弦图</text><text x="82" y="72" font-size="10">Rt△ABC, AC=3, BC=4</text>
      <rect x="162" y="16" width="135" height="90" rx="6" fill="#eff6ff" stroke="#3b82f6"/><text x="229" y="45" font-weight="600">图3：直角梯形</text><text x="229" y="72" font-size="10">面积法证勾股定理</text>
      <rect x="309" y="16" width="135" height="90" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="376" y="45" font-weight="600">图4：勾股风车</text><text x="376" y="72" font-size="10">外周长48, OC=6</text>
    </g>
  `, "勾股定理无字证明与风车图");

  I["math8a-hy26-q26"] = mWrap(320, 135, `
    <line x1="45" y1="105" x2="275" y2="105" stroke="#334155"/>
    <line x1="75" y1="20" x2="75" y2="120" stroke="#334155"/>
    <line x1="75" y1="35" x2="235" y2="105" stroke="#0284c7" stroke-width="1.8"/>
    <line x1="75" y1="35" x2="145" y2="105" stroke="#dc2626" stroke-width="1.8"/>
    <line x1="175" y1="78" x2="175" y2="115" stroke="#16a34a" stroke-dasharray="4 3"/>
    <text x="62" y="38" font-size="11">A</text><text x="235" y="118" font-size="11">B</text>
    <text x="142" y="118" font-size="11">C(3,0)</text><text x="172" y="118" font-size="11" fill="#16a34a">P</text>
  `, "一次函数与等腰直角三角形压轴图");
})();