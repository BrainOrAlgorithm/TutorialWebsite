/**
 * 泉城学库 PRO · 2026年4月济南市历下区九年级语文二模真题 1:1 高清矢量图库（零剧透版）
 * 包含第4-5题「塔克拉玛干沙漠锁边工程」甲/乙对照信息卡 & 第16题《西游记》白龙马取经成长路径图
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function cnWrap(w, h, body) {
    const wide = w >= 480 ? ' data-wide="1"' : '';
    return `<svg viewBox="0 0 ${w} ${h}"${wide} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="语文原卷结构图示"><rect width="${w}" height="${h}" rx="12" fill="#fffdf8" stroke="#e2d9c8" stroke-width="1.5"/>${body}</svg>`;
  }

  // Q4-Q5 原卷第1页双栏对照表（甲：塔克拉玛干沙漠锁边工程历程 | 乙：生态辩论六句待排材料）
  I["cn-lx2-q4-table"] = cnWrap(620, 268, `
    <rect x="14" y="14" width="592" height="34" rx="8" fill="#1e3a5f"/>
    <text x="310" y="36" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="14" font-weight="800" fill="#ffffff">塔克拉玛干沙漠锁边工程 · 资料甲 / 资料乙对照表（原卷第 1 页）</text>
    <!-- 左栏：甲 -->
    <rect x="14" y="56" width="286" height="198" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.4"/>
    <rect x="14" y="56" width="286" height="28" rx="8" fill="#dcfce7"/>
    <text x="157" y="75" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#166534">材料甲 · 锁边工程时间轴</text>
    <g font-family="Microsoft YaHei, sans-serif" font-size="11.2" fill="#1e293b">
      <circle cx="30" cy="102" r="4" fill="#16a34a"/>
      <text x="40" y="106"><tspan font-weight="800" fill="#15803d">1978年</tspan>：“三北”防护林启动，锁边同步开始</text>
      <line x1="30" y1="108" x2="30" y2="136" stroke="#86efac" stroke-width="2"/>
      <circle cx="30" cy="140" r="4" fill="#16a34a"/>
      <text x="40" y="138"><tspan font-weight="800" fill="#15803d">2024.11.28</tspan>：全面锁边合龙，建成全长</text>
      <text x="40" y="154">3046 公里环沙漠生态屏障</text>
      <line x1="30" y1="146" x2="30" y2="180" stroke="#86efac" stroke-width="2"/>
      <circle cx="30" cy="184" r="4" fill="#16a34a"/>
      <text x="40" y="182"><tspan font-weight="800" fill="#15803d">2025年</tspan>：进入“扩边”阶段，扩边超938万亩，</text>
      <text x="40" y="198">入选“全球十大工程成就”</text>
      <line x1="30" y1="190" x2="30" y2="224" stroke="#86efac" stroke-width="2"/>
      <circle cx="30" cy="228" r="4" fill="#16a34a"/>
      <text x="40" y="232"><tspan font-weight="800" fill="#15803d">2026年</tspan>：计划进一步“织密”沙漠绿色防护网</text>
    </g>
    <!-- 右栏：乙 -->
    <rect x="312" y="56" width="294" height="198" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.4"/>
    <rect x="312" y="56" width="294" height="28" rx="8" fill="#fef3c7"/>
    <text x="459" y="75" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#92400e">材料乙 · 生态保护辩论句（待排序 ①～⑥）</text>
    <g font-family="Microsoft YaHei, sans-serif" font-size="10.6" fill="#334155">
      <text x="322" y="101"><tspan font-weight="800" fill="#b45309">①</tspan> 它们都是世代在这里扎根的“原住民”。</text>
      <text x="322" y="121"><tspan font-weight="800" fill="#b45309">②</tspan> 若把5亿亩沙漠全变林地，这些物种何去何从？</text>
      <text x="322" y="141"><tspan font-weight="800" fill="#b45309">③</tspan> 沙漠生活着沙狐、胡杨、耐旱昆虫等几百种动植物。</text>
      <text x="322" y="161"><tspan font-weight="800" fill="#b45309">④</tspan> 根据这一规定，锁边只是安“刹车”，不是“掉头”。</text>
      <text x="322" y="181"><tspan font-weight="800" fill="#b45309">⑤</tspan> 所以规划纲要规定：宜林则林、宜草则草、宜沙则沙。</text>
      <text x="322" y="201"><tspan font-weight="800" fill="#b45309">⑥</tspan> 沙漠本身是独特生态系统，消灭沙漠=消灭生物群落。</text>
      <rect x="322" y="216" width="274" height="26" rx="6" fill="#fef9c3" stroke="#eab308" stroke-width="1"/>
      <text x="459" y="233" text-anchor="middle" font-size="10.8" font-weight="700" fill="#854d0e">提示：关注代词指代与“总—分—结”因果衔接</text>
    </g>
  `);

  // Q16 《西游记》白龙马取经成长路径图（严格对照原卷第4页箭头链）
  I["cn-lx2-q16-flow"] = cnWrap(620, 178, `
    <text x="310" y="28" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13.5" font-weight="800" fill="#1e3a5f">《西游记》白龙马取经成长轨迹示意图（第 16 题原卷路径）</text>
    <!-- 上排三个节点 -->
    <rect x="20" y="44" width="166" height="46" rx="10" fill="#fee2e2" stroke="#f87171" stroke-width="1.5"/>
    <text x="103" y="64" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#991b1b">① 烧毁夜明珠</text>
    <text x="103" y="81" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#7f1d1d">获罪待刑</text>

    <line x1="188" y1="67" x2="218" y2="67" stroke="#64748b" stroke-width="2"/><polygon points="224,67 215,62 215,72" fill="#64748b"/>

    <rect x="226" y="44" width="168" height="46" rx="10" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.5"/>
    <text x="310" y="64" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#0369a1">② 鹰愁涧受点化</text>
    <text x="310" y="81" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#0c4a6e">化身白马随唐僧取经</text>

    <line x1="396" y1="67" x2="426" y2="67" stroke="#64748b" stroke-width="2"/><polygon points="432,67 423,62 423,72" fill="#64748b"/>

    <rect x="434" y="44" width="166" height="46" rx="10" fill="#fef3c7" stroke="#fbbf24" stroke-width="1.5"/>
    <text x="517" y="64" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#92400e">③ 宝象国显担当</text>
    <text x="517" y="81" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#78350f">勇斗奎木狼</text>

    <!-- 折返箭头 -->
    <path d="M517,92 L517,104 L184,104 L184,114" fill="none" stroke="#64748b" stroke-width="2"/>
    <polygon points="184,120 179,111 189,111" fill="#64748b"/>

    <!-- 下排两个节点 -->
    <rect x="96" y="120" width="176" height="46" rx="10" fill="#dcfce7" stroke="#4ade80" stroke-width="1.5"/>
    <text x="184" y="140" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#166534">④ 朱紫国济世</text>
    <text x="184" y="157" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#14532d">救治国王</text>

    <line x1="274" y1="143" x2="316" y2="143" stroke="#64748b" stroke-width="2"/><polygon points="322,143 313,138 313,148" fill="#64748b"/>

    <rect x="324" y="120" width="228" height="46" rx="10" fill="#ede9fe" stroke="#a78bfa" stroke-width="1.5"/>
    <text x="438" y="140" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#5b21b6">⑤ 取得真经 · 功德圆满</text>
    <text x="438" y="157" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#4c1d95">获封“八部天龙广力菩萨”</text>
  `);
})();
