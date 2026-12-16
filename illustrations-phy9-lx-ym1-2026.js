/**
 * 泉城学库 PRO · 2026年3月济南市历下区九年级物理一模（学业水平第一次模拟考试）1:1 矢量图示库
 * 全部采用高清晰度矢量 SVG，零剧透、零水印、可无限缩放
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function pWrap(w, h, body, label) {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || '物理原卷矢量图示'}" style="display:block;width:100%;height:auto;background:#ffffff;border-radius:10px;"><rect width="${w}" height="${h}" rx="10" fill="#fcfdff" stroke="#dbeafe" stroke-width="1.2"/>${body}</svg>`;
  }

  // Q1: 句鑃
  I["phy9-lx1-q1"] = pWrap(400, 115, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="25" y="18" width="350" height="80" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="200" y="45" font-weight="600">智能机器人敲响青铜句鑃（大小不同）</text>
      <text x="200" y="72" fill="#475569">相同力度敲打大小不同的句鑃</text>
    </g>
  `, "机器人敲响青铜句鑃示意图");

  // Q2: 长征六号甲火箭
  I["phy9-lx1-q2"] = pWrap(400, 115, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="25" y="18" width="350" height="80" rx="8" fill="#0f172a"/>
      <text x="200" y="50" font-weight="600" fill="#f8fafc">长征六号甲运载火箭点火升空</text>
      <text x="200" y="74" fill="#fbbf24">搭载低轨 15 组卫星</text>
    </g>
  `, "长征六号甲火箭发射示意图");

  // Q3: 小猫看金鱼及选项光现象
  I["phy9-lx1-q3"] = pWrap(540, 130, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="120" height="90" rx="6" fill="#eff6ff" stroke="#3b82f6"/><text x="75" y="48" font-weight="600">题图：小猫看金鱼</text><text x="75" y="72" font-size="10">光的折射</text>
      <rect x="145" y="16" width="90" height="90" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="190" y="52" font-weight="600">A 手影</text><text x="190" y="74" font-size="10">直线传播</text>
      <rect x="245" y="16" width="90" height="90" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="290" y="52" font-weight="600">B 倒影</text><text x="290" y="74" font-size="10">光的反射</text>
      <rect x="345" y="16" width="90" height="90" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="390" y="52" font-weight="600">C 海市蜃楼</text><text x="390" y="74" font-size="10">光的折射</text>
      <rect x="445" y="16" width="80" height="90" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="485" y="52" font-weight="600">D 光斑</text><text x="485" y="74" font-size="10">小孔成像</text>
    </g>
  `, "光现象对比图");

  // Q5: m-V 图像
  I["phy9-lx1-q5"] = pWrap(360, 190, `
    <line x1="55" y1="160" x2="310" y2="160" stroke="#334155" stroke-width="1.5"/>
    <line x1="55" y1="20" x2="55" y2="160" stroke="#334155" stroke-width="1.5"/>
    <line x1="55" y1="160" x2="180" y2="35" stroke="#dc2626" stroke-width="2.2"/><text x="186" y="40" font-size="12" font-weight="600" fill="#dc2626">甲 (20cm³, 30g)</text>
    <line x1="55" y1="160" x2="295" y2="125" stroke="#0284c7" stroke-width="2.2"/><text x="260" y="118" font-size="12" font-weight="600" fill="#0284c7">乙 (40cm³, 10g)</text>
    <text x="38" y="25" font-size="11" fill="#0f172a">m/g</text>
    <text x="315" y="164" font-size="11" fill="#0f172a">V/cm³</text>
  `, "甲乙质量与体积关系图像");

  // Q6: 舂米杠杆
  I["phy9-lx1-q6"] = pWrap(540, 120, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="120" height="85" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="75" y="50" font-weight="600">题图：舂米</text><text x="75" y="72" font-size="10">动力臂小于阻力臂</text>
      <rect x="145" y="16" width="90" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="190" y="55" font-weight="600">A 钓鱼竿</text>
      <rect x="245" y="16" width="90" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="290" y="55" font-weight="600">B 跷跷板</text>
      <rect x="345" y="16" width="90" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="390" y="55" font-weight="600">C 定滑轮</text>
      <rect x="445" y="16" width="80" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="485" y="55" font-weight="600">D 撬棒</text>
    </g>
  `, "舂米杠杆与选项图");

  // Q8: 并联电路图
  I["phy9-lx1-q8"] = pWrap(400, 150, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <rect x="65" y="25" width="270" height="100"/>
      <line x1="65" y1="75" x2="335" y2="75"/>
      <circle cx="195" cy="25" r="11" fill="#fff"/><text x="195" y="29" text-anchor="middle" stroke="none" fill="#0f172a">L₁</text>
      <circle cx="195" cy="75" r="11" fill="#fff"/><text x="195" y="79" text-anchor="middle" stroke="none" fill="#0f172a">L₂</text>
      <text x="275" y="70" stroke="none" fill="#0f172a">S₂</text>
      <circle cx="65" cy="100" r="11" fill="#fff"/><text x="65" y="104" text-anchor="middle" stroke="none" fill="#0f172a">A</text>
      <text x="200" y="142" text-anchor="middle" stroke="none" fill="#0f172a">干路：电源 + 开关 S₁</text>
    </g>
  `, "L1与L2并联电路图");

  // Q9: 打点计时器纸带
  I["phy9-lx1-q9"] = pWrap(500, 145, `
    <g font-size="11" fill="#0f172a">
      <rect x="20" y="18" width="210" height="105" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="125" y="45" text-anchor="middle" font-weight="600">图甲：拉动木块</text>
      <text x="125" y="75" text-anchor="middle" font-size="10">弹簧测力计向左拉木块</text>
      <text x="125" y="98" text-anchor="middle" font-size="10">右端连纸带过打点计时器</text>
      <rect x="250" y="18" width="230" height="105" rx="8" fill="#fcfdff" stroke="#3b82f6"/>
      <text x="365" y="40" text-anchor="middle" font-weight="600">图乙：纸带打点轨迹</text>
      <text x="270" y="70">①  ●  ●  ●  ●  ●  ●  ●  ●</text>
      <text x="270" y="100">②  ●    ●    ●    ●    ●    ●</text>
    </g>
  `, "打点计时器与纸带轨迹图");

  // Q10: 反向蹦极
  I["phy9-lx1-q10"] = pWrap(340, 150, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <line x1="170" y1="20" x2="170" y2="130" stroke="#334155" stroke-width="1.8"/>
      <circle cx="170" cy="20" r="4" fill="#0f172a"/><text x="190" y="24">O</text>
      <circle cx="170" cy="48" r="4" fill="#0284c7"/><text x="190" y="52">C (最高点)</text>
      <circle cx="170" cy="86" r="4" fill="#16a34a"/><text x="195" y="90">B (F=G, v最大)</text>
      <circle cx="170" cy="126" r="4" fill="#dc2626"/><text x="195" y="130">A (扣环处)</text>
    </g>
  `, "反向蹦极示意图");

  // Q11: 四种测量工具
  I["phy9-lx1-q11"] = pWrap(540, 120, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="120" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="75" y="48" font-weight="600">A 天平</text><text x="75" y="72" font-size="10">35g + 3.2g = 38.2g</text>
      <rect x="145" y="16" width="120" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="205" y="48" font-weight="600">B 测力计</text><text x="205" y="72" font-size="10">指针在 2.8N (标3.2N)</text>
      <rect x="275" y="16" width="120" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="335" y="48" font-weight="600">C 电流表</text><text x="335" y="72" font-size="10">0~3A量程，2.50A</text>
      <rect x="405" y="16" width="120" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="465" y="48" font-weight="600">D 电能表</text><text x="465" y="72" font-size="10">0032.0 kW·h</text>
    </g>
  `, "四种测量工具读数图");

  // Q13, Q14, Q15
  I["phy9-lx1-q13"] = pWrap(540, 120, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="120" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="75" y="50" font-weight="600">甲 液体压强</text><text x="75" y="72" font-size="10">U形管压强计</text>
      <rect x="145" y="16" width="120" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="205" y="50" font-weight="600">乙 滑轮组</text><text x="205" y="72" font-size="10">不同绕法</text>
      <rect x="275" y="16" width="120" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="335" y="50" font-weight="600">丙 阻力影响</text><text x="335" y="72" font-size="10">毛巾/棉布/木板</text>
      <rect x="405" y="16" width="120" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="465" y="50" font-weight="600">丁 测小灯泡电阻</text><text x="465" y="72" font-size="10">V测L，滑动变阻器</text>
    </g>
  `, "四个物理实验装置图");

  I["phy9-lx1-q14"] = pWrap(460, 145, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="20" y="18" width="160" height="105" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="100" y="65" font-weight="600">图甲：坐位体前屈测试仪</text>
      <rect x="200" y="18" width="240" height="105" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
      <text x="320" y="45" font-weight="600">图乙：简化电路</text>
      <text x="320" y="72" font-size="10">R₁ 与 R₂(A-B全长) 串联</text>
      <text x="320" y="95" font-size="10">V 接在滑片 P 与 B 端之间</text>
    </g>
  `, "坐位体前屈测量仪电路图");

  I["phy9-lx1-q15"] = pWrap(540, 120, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="120" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="75" y="50" font-weight="600">甲 漂浮法</text><text x="75" y="72" font-size="10">木块浮在水与液体中</text>
      <rect x="145" y="16" width="120" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="205" y="50" font-weight="600">乙 称重法</text><text x="205" y="72" font-size="10">测力计浸没F₁、F₂</text>
      <rect x="275" y="16" width="120" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="335" y="50" font-weight="600">丙 天平量筒</text><text x="335" y="72" font-size="10">150g + 量筒</text>
      <rect x="405" y="16" width="120" height="85" rx="6" fill="#f8fafc" stroke="#cbd5e1"/><text x="465" y="50" font-weight="600">丁 橡皮膜</text><text x="465" y="72" font-size="10">隔板两侧水与液体</text>
    </g>
  `, "测未知液体密度实验装置图");

  // Q20, Q23, Q25, Q26, Q27
  I["phy9-lx1-q20"] = pWrap(340, 130, `
    <line x1="40" y1="108" x2="300" y2="108" stroke="#334155" stroke-width="2"/>
    <polygon points="150,108 180,108 195,55 170,55" fill="#cbd5e1" stroke="#334155"/>
    <rect x="145" y="32" width="38" height="62" rx="4" transform="rotate(-15 164 63)" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
    <text x="164" y="68" text-anchor="middle" font-size="11" fill="#1e3a8a">手机</text>
    <text x="235" y="85" font-size="11" fill="#475569">支架</text>
  `, "手机支架受力作图");

  I["phy9-lx1-q23"] = pWrap(400, 150, `
    <g stroke="#0f172a" stroke-width="1.6" fill="none" font-size="11">
      <rect x="70" y="25" width="260" height="100"/>
      <rect x="120" y="17" width="55" height="16" fill="#fff"/><text x="147" y="29" text-anchor="middle" stroke="none" fill="#0f172a">R₀(10Ω)</text>
      <rect x="225" y="17" width="55" height="16" fill="#fff"/><text x="252" y="29" text-anchor="middle" stroke="none" fill="#0f172a">R</text>
      <path d="M105,25 L105,68 L190,68 L190,25"/>
      <circle cx="147" cy="68" r="11" fill="#fff"/><text x="147" y="72" text-anchor="middle" stroke="none" fill="#0f172a">V</text>
      <circle cx="330" cy="75" r="11" fill="#fff"/><text x="330" y="79" text-anchor="middle" stroke="none" fill="#0f172a">A</text>
      <text x="200" y="142" text-anchor="middle" stroke="none" fill="#0f172a">电源 9V 与开关</text>
    </g>
  `, "R0与R串联电路图");

  I["phy9-lx1-q25"] = pWrap(540, 145, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="165" height="105" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="97" y="45" font-weight="600">图甲：测焦距</text><text x="97" y="75" font-size="10">平行光过50cm透镜聚于60cm</text>
      <rect x="190" y="16" width="165" height="105" rx="8" fill="#eff6ff" stroke="#3b82f6"/><text x="272" y="45" font-weight="600">图乙：模拟人眼</text><text x="272" y="75" font-size="10">蜡烛20cm 透镜50cm 光屏65cm</text>
      <rect x="365" y="16" width="160" height="105" rx="8" fill="#f0fdf4" stroke="#16a34a"/><text x="445" y="45" font-weight="600">图丙：水透镜</text><text x="445" y="75" font-size="10">注射器调节水透镜焦距</text>
    </g>
  `, "模拟人眼视物原理实验图");

  I["phy9-lx1-q26"] = pWrap(540, 145, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="165" height="105" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="97" y="45" font-weight="600">图甲：空载杠杆</text><text x="97" y="75" font-size="10">左低右高静止</text>
      <rect x="190" y="16" width="165" height="105" rx="8" fill="#eff6ff" stroke="#3b82f6"/><text x="272" y="45" font-weight="600">图乙：测力计拉杠杆</text><text x="272" y="75" font-size="10">a(竖直向下) → b(斜向下)</text>
      <rect x="365" y="16" width="160" height="105" rx="8" fill="#fef3c7" stroke="#d97706"/><text x="445" y="45" font-weight="600">图丙：悬臂红绿灯</text><text x="445" y="75" font-size="10">A、B、C、D 四种结构</text>
    </g>
  `, "杠杆平衡条件实验图");

  I["phy9-lx1-q27"] = pWrap(540, 145, `
    <g font-size="11" fill="#0f172a" text-anchor="middle">
      <rect x="15" y="16" width="165" height="105" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="97" y="45" font-weight="600">图甲：串联电路图</text><text x="97" y="75" font-size="10">A — L₁ — B — L₂ — C</text>
      <rect x="190" y="16" width="165" height="105" rx="8" fill="#eff6ff" stroke="#3b82f6"/><text x="272" y="45" font-weight="600">图乙：实物连线图</text><text x="272" y="75" font-size="10">待接电压表测 AB 电压</text>
      <rect x="365" y="16" width="160" height="105" rx="8" fill="#f0fdf4" stroke="#16a34a"/><text x="445" y="45" font-weight="600">图丙：电压表表盘</text><text x="445" y="75" font-size="10">0~3V量程，示数 1.90V</text>
    </g>
  `, "探究串联电路电压规律实验图");
})();