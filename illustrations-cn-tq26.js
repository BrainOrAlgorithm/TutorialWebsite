/**
 * 泉城学库 PRO · 2026年济南市天桥区中考语文适应性模拟训练 1:1 全彩护眼矢量图示库（4幅）
 * 涵盖：Q5 中国书店发展演变思维导图（原题图+参考答案图）、Q16《骆驼祥子》双版本结局对比表、Q24 作文审题立意导图
 */
(function () {
  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  const I = window.JINAN_ILLUSTRATIONS;

  function wrap(w, h, inner) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="2026济南天桥区中考语文1:1矢量图示">${inner}</svg>`;
  }

  // Q5 主图：中国书店演变三级横向思维导图（1:1 忠实还原原卷结构与 ①② 空位）
  I["cn-tq26-q5"] = wrap(640, 320, `
    <rect width="640" height="320" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 标题提示 -->
    <text x="320" y="22" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#64748b">第 5 题 · 实体书店历史演变思维导图（请补全 ① ② 两处）</text>
    <!-- 一→二级五条光滑曲线连接 -->
    <g fill="none" stroke="#475569" stroke-width="1.8">
      <path d="M 148,166 C 172,166 172,58 198,58"/>
      <path d="M 148,166 C 172,166 172,114 198,114"/>
      <path d="M 148,166 L 198,166"/>
      <path d="M 148,166 C 172,166 172,220 198,220"/>
      <path d="M 148,166 C 172,166 172,276 198,276"/>
    </g>
    <!-- 一级主干根节点 ① -->
    <rect x="20" y="138" width="128" height="56" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <text x="84" y="171" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="14" font-weight="800" fill="#b45309">________①</text>

    <!-- 二级朝代圆角框 + 二→三级分叉折线 + 三级要点 -->
    <!-- 1. 先秦 (y=58) -->
    <rect x="198" y="42" width="108" height="32" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
    <text x="252" y="63" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">先秦</text>
    <path d="M 306,58 L 326,58 M 326,40 L 326,76 M 326,40 L 340,40 M 326,58 L 340,58 M 326,76 L 340,76" fill="none" stroke="#64748b" stroke-width="1.5"/>
    <g font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#1e293b">
      <text x="346" y="44">雏形：官府 / 私人藏书</text>
      <text x="346" y="62">载体：简牍、帛书</text>
      <text x="346" y="80">状态：无专门售卖机构</text>
    </g>

    <!-- 2. 汉—魏晋南北朝 (y=114) -->
    <rect x="198" y="98" width="126" height="32" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
    <text x="261" y="119" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">汉—魏晋南北朝</text>
    <path d="M 324,114 L 336,114 M 336,104 L 336,124 M 336,104 L 344,104 M 336,124 L 344,124" fill="none" stroke="#64748b" stroke-width="1.5"/>
    <g font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#1e293b">
      <text x="348" y="108">萌生：出现书肆（首个售书场所）</text>
      <text x="348" y="128">技术：纸张的初步普及</text>
    </g>

    <!-- 3. 隋唐 (y=166) -->
    <rect x="198" y="150" width="108" height="32" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
    <text x="252" y="171" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">隋唐</text>
    <path d="M 306,166 L 326,166 M 326,156 L 326,176 M 326,156 L 340,156 M 326,176 L 340,176" fill="none" stroke="#64748b" stroke-width="1.5"/>
    <g font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#1e293b">
      <text x="346" y="160">发展：书肆、书坊兴起</text>
      <text x="346" y="180">技术：雕版印刷问世</text>
    </g>

    <!-- 4. 宋元 (y=220) -->
    <rect x="198" y="204" width="108" height="32" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
    <text x="252" y="225" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">宋元</text>
    <path d="M 306,220 L 326,220 M 326,210 L 326,230 M 326,210 L 340,210 M 326,230 L 340,230" fill="none" stroke="#64748b" stroke-width="1.5"/>
    <g font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#1e293b">
      <text x="346" y="214">成熟：书坊、书堂体系完善</text>
      <text x="346" y="234">技术：活字印刷推广</text>
    </g>

    <!-- 5. 明清 (y=276) -->
    <rect x="198" y="260" width="108" height="32" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
    <text x="252" y="281" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">明清</text>
    <path d="M 306,276 L 326,276 M 326,266 L 326,286 M 326,266 L 340,266 M 326,286 L 340,286" fill="none" stroke="#64748b" stroke-width="1.5"/>
    <g font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#1e293b">
      <text x="346" y="270"><tspan font-weight="800" fill="#dc2626">____②____</tspan>：书店、书局遍布</text>
      <text x="346" y="290">特点：城乡普及、通俗书籍流行</text>
    </g>
  `);

  // Q5 答案参考图（标注完整逻辑主干与阶段动词）
  I["cn-tq26-q5-ans"] = wrap(620, 145, `
    <rect width="620" height="145" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
    <text x="310" y="28" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#15803d">第 5 题思维导图双维度参考答案对照</text>
    <rect x="20" y="42" width="280" height="86" rx="8" fill="#ffffff" stroke="#bbf7d0" stroke-width="1.4"/>
    <text x="34" y="64" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">【按原卷导图空位逻辑】</text>
    <text x="34" y="88" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#334155">① 根节点：中国古代书店发展演变</text>
    <text x="34" y="112" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#334155">② 阶段词：繁盛 / 鼎盛（对应雏形→萌生→发展→成熟）</text>

    <rect x="320" y="42" width="280" height="86" rx="8" fill="#ffffff" stroke="#fde68a" stroke-width="1.4"/>
    <text x="334" y="64" font-family="Microsoft YaHei, sans-serif" font-size="12" font-weight="800" fill="#b45309">【评论区自测答案原文】</text>
    <text x="334" y="88" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#334155">① 造纸术成熟普及</text>
    <text x="334" y="112" font-family="Microsoft YaHei, sans-serif" font-size="11.5" fill="#334155">② 印刷技术持续精进</text>
  `);

  // Q16 《骆驼祥子》原著结局 vs 英译本结局 1:1 对比表图
  I["cn-tq26-q16"] = wrap(620, 195, `
    <rect width="620" height="195" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <!-- 表头 -->
    <rect x="16" y="14" width="104" height="32" fill="#1e3a8a"/>
    <rect x="120" y="14" width="484" height="32" fill="#1e3a8a"/>
    <text x="68" y="35" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#ffffff">版本</text>
    <text x="362" y="35" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#ffffff">《骆驼祥子》结局对照</text>
    <!-- 行 1：原著 -->
    <rect x="16" y="46" width="104" height="74" fill="#fef2f2" stroke="#cbd5e1"/>
    <rect x="120" y="46" width="484" height="74" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="68" y="88" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#b91c1c">原著</text>
    <g font-family="SimSun, Microsoft YaHei, serif" font-size="11.8" fill="#1e293b">
      <text x="132" y="68">体面的，要强的，好梦想的，利己的，个人的，健壮的，伟大的，祥子，</text>
      <text x="132" y="88">不知陪着人家送了多少回殡；不知道何时何地会埋起他自己来，埋起这</text>
      <text x="132" y="108">堕落的，自私的，不幸的，社会病胎里的产儿，个人主义的末路鬼！</text>
    </g>
    <!-- 行 2：英译本 -->
    <rect x="16" y="120" width="104" height="60" fill="#eff6ff" stroke="#cbd5e1"/>
    <rect x="120" y="120" width="484" height="60" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="68" y="155" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13" font-weight="800" fill="#1d4ed8">英译本</text>
    <g font-family="SimSun, Microsoft YaHei, serif" font-size="11.8" fill="#1e293b">
      <text x="132" y="144">夏夜的清凉，他一面跑着，一面觉得怀里小福子的身体轻轻地动了下，</text>
      <text x="132" y="164">接着就慢慢地偎依他。她活着，他也活着，他们现在自由了。</text>
    </g>
  `);

  // Q24 作文审题立意三维度导图
  I["cn-tq26-q24"] = wrap(600, 170, `
    <rect width="600" height="170" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>
    <text x="300" y="26" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="13.5" font-weight="800" fill="#0f172a">第 24 题（60分）审题立意三大高分方向</text>
    <rect x="18" y="42" width="176" height="112" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>
    <text x="106" y="66" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#1d4ed8">立意一 · 专注深耕</text>
    <text x="30" y="92" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#334155">看似慢，实则最快：</text>
    <text x="30" y="112" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#334155">耐住寂寞、深耕技艺，</text>
    <text x="30" y="132" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#334155">以水滴石穿成就质变。</text>

    <rect x="212" y="42" width="176" height="112" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.6"/>
    <text x="300" y="66" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#b45309">立意二 · 多元探索</text>
    <text x="224" y="92" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#334155">广度成就热爱：</text>
    <text x="224" y="112" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#334155">少年敢于跨界试错，</text>
    <text x="224" y="132" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#334155">在丰富体验中发现天赋。</text>

    <rect x="406" y="42" width="176" height="112" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.6"/>
    <text x="494" y="66" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="12.5" font-weight="800" fill="#15803d">立意三 · 思辨统一（最优）</text>
    <text x="418" y="92" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#334155">先广博试错寻方向，</text>
    <text x="418" y="112" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#334155">择定热爱后专注深耕，</text>
    <text x="418" y="132" font-family="Microsoft YaHei, sans-serif" font-size="11" fill="#334155">以“广度”照亮“深度”！</text>
  `);
})();