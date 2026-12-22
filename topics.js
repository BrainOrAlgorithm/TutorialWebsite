/**
 * 泉城题库 · 知识点标签（浏览器与 Node 共用）
 * 标签是固定的一套：数学 38 个、物理 23 个、英语按题型 + 阅读设问类型、语文按题型。
 * 数学 / 物理按关键词给每个标签打分，知识点名称权重最高，其次是考点提示、题干，最后才是解析。
 */
(function (root) {
  const M = [
    ["科学记数法", "数与式", /科学记数法|科学计数法/],
    ["有理数与数轴", "数与式", /数轴|相反数|绝对值|倒数|有理数的(?:概念|分类|大小)|正数和负数|正负数/],
    ["有理数的运算", "数与式", /有理数(?:的)?(?:混合)?(?:运算|加|减|乘|除)|四舍五入|近似数/],
    ["实数与二次根式", "数与式", /二次根式|平方根|立方根|无理数|实数|估算/, /√|零指数幂|负整数指数幂|负指数/],
    ["整式的加减", "数与式", /同类项|去括号|单项式|多项式|整式的加减|代数式求值|列代数式|整体代入/],
    ["幂的运算与整式乘除", "数与式", /同底数幂|幂的乘方|积的乘方|单项式乘|多项式乘|整式的(?:乘|除|混合)|零次幂|零指数/],
    ["乘法公式", "数与式", /平方差公式|完全平方(?:公式|式)|配方/],
    ["因式分解", "数与式", /因式分解|分解因式|提公因式|提取公因式/],
    ["分式", "数与式", /分式(?!方程)|最简公分母|通分|约分/],
    ["一元一次方程", "方程与不等式", /一元一次方程|等式的(?:基本)?性质/],
    ["二元一次方程组", "方程与不等式", /二元一次方程|方程组|加减消元|代入消元/],
    ["分式方程", "方程与不等式", /分式方程|增根|经检验/],
    ["一元二次方程", "方程与不等式", /一元二次方程|根的判别式|判别式|根与系数|韦达|因式分解法|配方法|公式法/],
    ["不等式与不等式组", "方程与不等式", /不等式|解集/],
    ["方程与函数应用题", "方程与不等式", /利润|进价|售价|购买|单价|费用|方案|增长率|工程问题|行程问题/],
    ["平面直角坐标系", "函数", /直角坐标系|点的坐标|象限|坐标平面/],
    ["变量关系与函数图象", "函数", /变量之间的关系|自变量|函数图象(?:信息|分析)|因变量|动点.*图象/],
    ["一次函数", "函数", /一次函数|正比例函数|y ?= ?kx/],
    ["反比例函数", "函数", /反比例函数|双曲线/],
    ["二次函数", "函数", /二次函数|抛物线|顶点式|对称轴.*(?:x|直线)/],
    ["几何体、展开图与三视图", "图形与几何", /三视图|主视图|左视图|俯视图|展开图|几何体|正方体|投影|截面|棱柱|圆锥|圆柱/],
    ["线段与角", "图形与几何", /线段的?(?:中点|和差)|角的(?:和差|度量)|余角|补角|两点之间|钟面|方位角|两点确定/],
    ["相交线与平行线", "图形与几何", /平行线|同位角|内错角|同旁内角|对顶角|垂线段/],
    ["三角形的基本性质", "图形与几何", /三角形(?:的)?(?:三边|内角|外角|中线|高线|稳定)|三边关系|内角和定理|外角/],
    ["全等三角形", "图形与几何", /全等|SAS|ASA|AAS|SSS|HL/],
    ["等腰三角形与轴对称", "图形与几何", /等腰|等边三角形|轴对称|垂直平分线|角平分线的性质|三线合一|将军饮马/],
    ["勾股定理", "图形与几何", /勾股/],
    ["平移、旋转与中心对称", "图形与几何", /旋转|平移|中心对称/],
    ["多边形与平行四边形", "图形与几何", /多边形|平行四边形|中位线/],
    ["矩形、菱形与正方形", "图形与几何", /矩形|菱形|正方形(?!体)|折叠|翻折/],
    ["相似三角形与比例", "图形与几何", /相似|位似|比例线段|成比例|黄金分割|黄金比/],
    ["锐角三角函数", "图形与几何", /三角函数|sin|cos|tan|仰角|俯角|坡度|坡比|解直角/],
    ["圆", "图形与几何", /圆周角|圆心角|切线|弧长|扇形|⊙|垂径|内接|外接圆|直径所对/],
    ["尺规作图", "图形与几何", /尺规|作图痕迹|以点.{1,4}为圆心.*(?:画弧|作弧)/],
    ["数据的收集与统计", "统计与概率", /中位数|众数|平均数|方差|统计图|频数|频率分布|抽样|样本|普查|调查/],
    ["概率", "统计与概率", /概率|随机事件|必然事件|树状图|列表法|等可能/],
    ["命题与证明", "综合与实践", /真命题|假命题|命题|反例|反证/],
    ["规律探究与新定义", "综合与实践", /规律|新定义|定义一种|规定.{0,8}(?:运算|为)|第 ?n ?个|阅读材料/]
  ];
  // 上面都没命中时的兜底（按题干里最明显的对象判断）
  const M2 = [["规律探究与新定义", /输入|输出|转换机|程序|第 ?\d+ ?次|结绳/], ["平面直角坐标系", /有序数对|第.{1,3}列第.{1,3}排/], ["数据的收集与统计", /箱线图|成绩|得分|统计/], ["三角形的基本性质", /△|三角形|中线|角平分线/], ["线段与角", /∠|三角板|射线|直线|线段/], ["矩形、菱形与正方形", /长方形|四边形|面积/], ["方程与函数应用题", /元|千克|千米|人数|工资|竞赛|甲|乙|设.{1,10}[有为]/], ["整式的加减", /代数式|含 ?[a-z] ?的/], ["有理数的运算", /^[\s\S]{0,20}[\d(（−-]/]];
  const P = [
    ["长度、时间与测量", "力学", /刻度尺|分度值|停表|秒表|误差|估测|估读|长度的测量/],
    ["机械运动与速度", "力学", /参照物|速度|路程|匀速|机械运动|s ?[-—–] ?t/],
    ["声现象", "声光热", /声|音调|响度|音色|噪声|超声|次声|回声/],
    ["光的直线传播、反射与折射", "声光热", /光的(?:直线传播|反射|折射|色散)|平面镜|折射|反射角|入射角|小孔成像|倒影|色光|镜面反射|漫反射/],
    ["透镜及其应用", "声光热", /透镜|焦距|物距|像距|近视|远视|照相机|投影仪|放大镜|光屏/],
    ["温度与物态变化", "声光热", /物态变化|汽化|液化|熔化|凝固|升华|凝华|沸|蒸发|温度计|晶体/],
    ["质量与密度", "力学", /密度|天平|量筒|质量的测量|ρ/],
    ["力、重力与弹力", "力学", /重力|弹力|弹簧测力计|力的(?:三要素|示意图|作用|作用效果)|相互作用力|相互的/],
    ["运动和力", "力学", /惯性|牛顿第一|二力平衡|平衡力|摩擦力|滑动摩擦/],
    ["压强与液体压强", "力学", /压强|受力面积|连通器|压力的作用效果|帕斯卡/],
    ["大气压强与流体压强", "力学", /大气压|托里拆利|流体压强|流速/],
    ["浮力", "力学", /浮力|阿基米德|浮沉|漂浮|悬浮|排开/],
    ["功与功率", "力学", /做功|功率(?!.*电)|机械功|功的/],
    ["机械能及其转化", "力学", /动能|势能|机械能/],
    ["杠杆、滑轮与机械效率", "力学", /杠杆|滑轮|机械效率|力臂|省力|斜面/],
    ["内能、比热容与热机", "声光热", /内能|比热容|热值|热机|热量|分子|扩散|冲程|热效率/],
    ["电路与电流", "电学", /电路|串联|并联|电流表|导体|绝缘体|电荷|摩擦起电|短路/],
    ["电压、电阻与滑动变阻器", "电学", /电压表|电压|电阻|变阻器/],
    ["欧姆定律", "电学", /欧姆定律|伏安法|I ?= ?U|分压|U ?[-—–] ?I|定值电阻|电流与电[压阻]的关系/],
    ["电功、电功率与焦耳定律", "电学", /电功率|电功|电能表|焦耳定律|额定|实际功率|电热|W ?= ?UIt|kW·h/],
    ["家庭电路与安全用电", "电学", /家庭电路|安全用电|空气开关|保险丝|火线|零线|测电笔|试电笔|三孔|触电|漏电/],
    ["电与磁", "电学", /磁|电动机|发电机|电磁感应|奥斯特|通电螺线管/],
    ["信息、材料与能源", "综合", /电磁波|可再生|核能|太阳能|能源|半导体|超导|通信|卫星/]
  ];
  const text = (v) => (v == null ? "" : typeof v === "string" ? v : Array.isArray(v) ? v.map(text).join(" ") : typeof v === "object" ? Object.values(v).map(text).join(" ") : String(v));
  function score(list, q, extra) {
    const kn = ((q.solution && q.solution.knowledge) || []).map((k) => k.name).join(" ");
    const fields = [[kn, 6], [`${text(q.knowledgePoint)} ${text(q.keyPoint)} ${text(q.core)}`, 4], [`${text(q.stem)} ${text(q.options)}`, 3], [`${text(q.analysis)} ${q.solution ? text(q.solution.idea) : ""}`, 1.5], [extra || "", 1]];
    let best = null;
    list.forEach(([name, group, re, re2], i) => {
      let s = 0;
      fields.forEach(([t, w]) => {
        if (!t) return;
        const n = (t.match(new RegExp(re.source, "g")) || []).length;
        if (n) s += w * (1 + Math.min(3, n - 1) * 0.35);
        if (re2 && re2.test(t)) s += w * 0.5;
      });
      if (s && (!best || s > best.s + 0.01)) best = { s, name, group };
    });
    return best;
  }
  const EN_SEC = [["听力", /听力|listen/i], ["阅读填空", /阅读填空|语法填空|短文填空|语篇填空/], ["还原选句（七选五）", /七选五|六选五|五选五|还原/], ["补全对话", /补全对话|对话/], ["完形填空", /完形/], ["情景运用", /情景|情境|看图|图片/], ["作文", /作文|书面表达|写作 ?$/], ["阅读理解", /阅读/], ["单项选择", /单项选择|单选|选择填空/], ["词汇与句子", /词汇|单词|翻译|句型|完成句子/]];
  function enSection(sec) {
    if (sec.type === "writing") return "作文";
    const t = `${sec.title || ""}`;
    if (sec.type === "cloze") return "完形填空";
    if (sec.type === "gap75" && !/对话/.test(t)) return "还原选句（七选五）";
    const hit = EN_SEC.find(([, re]) => re.test(t) && !(re.source.includes("书面表达") && sec.type !== "writing"));
    return hit ? hit[0] : sec.passage ? "阅读理解" : "词汇与句子";
  }
  function enAsk(q) {
    const s = String(q.stem || "");
    if (/underlined|mean(?:s|ing)? (?:in|by)|refers? to|closest in meaning|probably mean/i.test(s)) return "词义猜测";
    if (/structure|organi[sz]ed|which of the following shows|order of/i.test(s)) return "篇章结构";
    if (/main idea|mainly about|best title|title for|mainly (?:talk|tell|discuss)|general idea/i.test(s)) return "主旨大意";
    if (/purpose|why does the (?:writer|author)|where (?:can|may|might) (?:we|you).*(?:find|read|see)|come from\??$|taken from|written (?:for|to)/i.test(s)) return "写作意图与出处";
    if (/infer|learn from|conclude|probably|suggest|attitude|think of|describe|imply|agree|can we know/i.test(s)) return "推理判断";
    return "细节理解";
  }
  const CN = [["字音字形与书写", /读音|字形|书写|注音|错别字|笔顺|书法/], ["词语与病句", /病句|词语|成语|标点|语序|衔接|句子(?:排序|填入)|修辞/], ["古诗文默写", /默写|名句|补写/], ["文学与文化常识", /文学常识|文化常识|常识/], ["名著阅读", /名著/], ["文言文阅读", /文言|翻译.*句|加点.*(?:意思|解释)|虚词|断句/], ["古诗词鉴赏", /古诗|诗歌|词句|诗人|这首(?:诗|词)/], ["综合性学习", /综合性学习|活动|海报|标语|推荐语|邀请|对联/], ["现代文阅读", /现代文|阅读|文章|选文|小说|散文/]];
  function tagQuestion(paper, sec, q) {
    const sub = paper.subject;
    if (sub === "数学") { const b = score(M, q, ""); if (b) return { t: b.name, g: b.group }; const w = `${text(q.stem)} ${text(q.keyPoint)}`; const f = M2.find(([, re]) => re.test(w)); const n = f ? f[0] : "规律探究与新定义"; return { t: n, g: (M.find((x) => x[0] === n) || ["", "综合与实践"])[1] }; }
    if (sub === "物理") { const b = score(P, q, ""); return b ? { t: b.name, g: b.group } : { t: "实验与综合", g: "综合" }; }
    if (sub === "英语") { const s = enSection(sec); return { t: s === "阅读理解" && q ? `阅读 · ${enAsk(q)}` : s, g: s }; }
    if (sub === "语文") { if (sec.type === "writing") return { t: "作文", g: "作文" }; const t = `${text(q && q.stem)} ${text(q && q.keyPoint)}`; const byQ = CN.find(([, re]) => re.test(t.slice(0, 160))); const byS = CN.find(([, re]) => re.test(sec.title || "")); const b = byS && !/积累|基础|阅读/.test(sec.title) ? byS : byQ || byS; return { t: b ? b[0] : "现代文阅读", g: "语文" }; }
    const s = String(sec.title || "综合").replace(/（.*$/, "").replace(/^[一二三四五六七八九十]+、/, "");
    return { t: s, g: s };
  }
  // 主观题（解答、计算、简答、翻译等）：答案是一段过程，不能靠比对文字判对错，改为看答案后自评
  function isSubjective(paper, sec, q) {
    if (!q || q.mode === "draw" || (Array.isArray(q.options) && q.options.length) || ["mcq", "multi_mcq", "cloze", "gap75", "writing"].includes(sec.type) && (q.options || []).length) return false;
    if (sec.type === "gap75" || paper.subject === "英语") return false;
    const a = String(q.answer || "").split("|")[0].trim();
    if (!a) return false;
    if (/解答|计算题|证明|简答|探究题|综合题|作图/.test(sec.title || "") && a.length > 8) return true;
    return a.length > 18 || /[（(][1-4][）)].*[（(][2-5][）)]|①.*②|见解析|略|证明|图/.test(a) || /。/.test(a);
  }
  // 练习目录：英语以整篇（大题）为单位，其余学科以单题为单位；没有答案或听力无原文的不收
  function tagPaper(p) {
    const rows = [];
    (p.sections || []).forEach((s) => {
      const qs = s.questions || [];
      const ok = (q) => q.mode !== "draw" && String(q.answer || "").trim() !== "" && !q.answerPending;
      if (p.subject === "英语") {
        const t = enSection(s);
        if (t === "听力" || t === "作文" || !qs.length || !qs.every(ok)) return;
        rows.push([s.id, "", t, 0]);
      } else if (p.subject === "语文" && s.type === "writing") return;
      else qs.forEach((q) => { if (ok(q)) rows.push([s.id, String(q.num), tagQuestion(p, s, q).t, isSubjective(p, s, q) ? 1 : 0]); });
    });
    return rows;
  }
  function pack(rows) {
    const P0 = [], T0 = [], pi = new Map(), ti = new Map();
    const id = (arr, map, v) => { if (!map.has(v)) { map.set(v, arr.length); arr.push(v); } return map.get(v); };
    return { r: rows.map(([p, s, q, t, k]) => [id(P0, pi, p), s, q, id(T0, ti, t), k]), p: P0, t: T0 };
  }
  root.QCTopics = { tagQuestion, tagPaper, isSubjective, enSection, pack, MATH: M.map((x) => [x[0], x[1]]), PHYS: P.map((x) => [x[0], x[1]]) };
  if (typeof module !== "undefined" && module.exports) module.exports = root.QCTopics;
})(typeof window !== "undefined" ? window : globalThis);
