(function () {
  // =========================================================================
  // 1. 文本与 LaTeX 清洗美化器（彻底杜绝 <br> 裸标签、$\frac$ 乱码，并激活空格联动）
  // =========================================================================
  function cleanLatexToUnicode(s) {
    if (!s || s.indexOf('$') === -1) return s;
    return s.replace(/\$([^$\n]{1,120})\$/g, function (full, expr) {
      // 严防英文价格（如 $15 ... $20）被误识别为 LaTeX 公式吞掉美元符号
      if (/^\d+(?:\.\d+)?(?:\s|[,.;:!?）)]|$)/.test(expr)) return full;
      if (!/[\\^_=<>]/.test(expr) && expr.length > 16) return full;
      var t = expr
        .replace(/\\text\{([^}]*)\}/g, '$1')
        .replace(/\\mathrm\{([^}]*)\}/g, '$1')
        .replace(/\\widehat\{([^}]*)\}/g, '弧$1')
        .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)')
        .replace(/\\sqrt\{([^}]*)\}/g, '√($1)')
        .replace(/\\triangle/g, '△')
        .replace(/\\odot/g, '⊙')
        .replace(/\\angle/g, '∠')
        .replace(/\\parallel/g, '∥')
        .replace(/\\perp/g, '⊥')
        .replace(/\\sim/g, '∽')
        .replace(/\\cong/g, '≌')
        .replace(/\\times/g, '×')
        .replace(/\\cdot/g, '·')
        .replace(/\\div/g, '÷')
        .replace(/\\pm/g, '±')
        .replace(/\\le\b/g, '≤')
        .replace(/\\ge\b/g, '≥')
        .replace(/\\ne\b/g, '≠')
        .replace(/\\approx/g, '≈')
        .replace(/\\pi\b/g, 'π')
        .replace(/\\sin\b/g, 'sin')
        .replace(/\\cos\b/g, 'cos')
        .replace(/\\tan\b/g, 'tan')
        .replace(/\^\{\\circ\}|\^\\circ/g, '°')
        .replace(/\^2\b|\^\{2\}/g, '²')
        .replace(/\^3\b|\^\{3\}/g, '³')
        .replace(/\\,/g, ' ')
        .replace(/\\;/g, ' ')
        .replace(/\\ /g, ' ')
        .replace(/\\left|\\right/g, '')
        .replace(/\\([a-zA-Z]+)/g, '$1');
      return t.trim();
    });
  }

  function cleanRichText(str) {
    if (str === null || str === undefined) return '';
    var s = String(str);
    // 解码常见 HTML 实体，避免原样显示 &amp; / &nbsp;
    s = s.replace(/&amp;/gi, '&').replace(/&nbsp;/gi, ' ').replace(/&quot;/gi, '"').replace(/&#39;|&apos;/gi, "'");
    // 将 <br> 转为换行，保留 <u>...</u>，将 <strong>/<b> 转为 **...**
    s = s.replace(/<br\s*\/?>/gi, '\n');
    s = s.replace(/<(?:strong|b)>([\s\S]*?)<\/(?:strong|b)>/gi, '**$1**');
    s = s.replace(/<(?:i|em)>([\s\S]*?)<\/(?:i|em)>/gi, '$1');
    s = s.replace(/<p[^>]*>/gi, '').replace(/<\/p>/gi, '\n');
    // 将完形/七选五/补全对话中的 <u>(31)</u> 或 <u> 31 </u> 转为 ____31____ 激活正文点击联动空格
    s = s.replace(/<u>\s*[（(]?\s*(\d+)\s*[）)]?\s*<\/u>/gi, '____$1____');
    s = cleanLatexToUnicode(s);
    return s.trim();
  }

  // =========================================================================
  // 2. 全站元数据标准归一化器（确保每一套试卷在任意筛选维度 100% 精准命中）
  // =========================================================================
  var VALID_DISTRICTS = {
    '槐荫区': 1, '天桥区': 1, '高新区': 1, '章丘区': 1, '东南片区': 1, '济南市统考': 1,
    '历下区': 1, '市中区': 1, '历城区': 1, '长清区': 1, '莱芜区': 1, '济阳区': 1,
    '钢城区': 1, '平阴县': 1, '商河县': 1
  };
  var GRADE_MAP = { '7': '七年级', '8': '八年级', '9': '九年级', '10': '高一', '11': '高二', '12': '高三' };
  var SUBJ_MAP = {
    'english': '英语', 'eng': '英语', 'en': '英语',
    'math': '数学', 'maths': '数学',
    'physics': '物理', 'phy': '物理',
    'chinese': '语文', 'chi': '语文', 'cn': '语文',
    'chemistry': '化学', 'chem': '化学',
    'biology': '生物', 'bio': '生物',
    'history': '历史', 'his': '历史',
    'geography': '地理', 'geo': '地理',
    'politics': '道法/政治', '道法': '道法/政治', '政治': '道法/政治'
  };

  function normalizeGrade(raw, title) {
    var g = String(raw || '').trim();
    if (GRADE_MAP[g]) return GRADE_MAP[g];
    var m = (g + ' ' + String(title || '')).match(/(七年级|八年级|九年级|高一|高二|高三)/);
    if (m) return m[1];
    if (/初一/.test(g + title)) return '七年级';
    if (/初二/.test(g + title)) return '八年级';
    if (/初三|中考/.test(g + title)) return '九年级';
    return '七年级';
  }

  function normalizeSubject(raw, title) {
    var s = String(raw || '').trim();
    var low = s.toLowerCase();
    if (SUBJ_MAP[low]) return SUBJ_MAP[low];
    if (SUBJ_MAP[s]) return SUBJ_MAP[s];
    var t = String(title || '');
    var m = t.match(/(英语|数学|物理|语文|化学|历史|地理|生物)/);
    if (m) return m[1];
    if (/道法|政治/.test(t)) return '道法/政治';
    return s || '英语';
  }

  function normalizeDistrict(raw, title) {
    var d = String(raw || '').trim();
    if (VALID_DISTRICTS[d]) return d;
    var hay = (d + ' ' + String(title || '')).replace(/济南市中考/g, '济南统考');
    if (/历下/.test(hay)) return '历下区';
    if (/市中|育英|泉景/.test(hay)) return '市中区';
    if (/槐荫/.test(hay)) return '槐荫区';
    if (/天桥/.test(hay)) return '天桥区';
    if (/历城|稼轩/.test(hay)) return '历城区';
    if (/高新|逸家/.test(hay)) return '高新区';
    if (/章丘/.test(hay)) return '章丘区';
    if (/莱芜/.test(hay)) return '莱芜区';
    if (/商河/.test(hay)) return '商河县';
    if (/济阳/.test(hay)) return '济阳区';
    if (/长清/.test(hay)) return '长清区';
    if (/钢城/.test(hay)) return '钢城区';
    if (/平阴/.test(hay)) return '平阴县';
    if (/东南/.test(hay)) return '东南片区';
    return '济南市统考';
  }

  function normalizeTerm(rawTerm, rawType, title) {
    var hay = String(rawTerm || '') + ' ' + String(rawType || '') + ' ' + String(title || '');
    var haySem = hay.replace(/历下区?|天下|以下|如下/g, '');
    var isLower = /下册|下学期|[七八九]下|（下）|\(下\)|第二学期/.test(haySem);
    var isUpper = !isLower && /上册|上学期|[七八九]上|（上）|\(上\)|第一学期/.test(haySem);
    if (/中考|学业水平考试/.test(hay) && !/一模|二模|三模|模拟|适应/.test(hay)) return '中考真题';
    if (/一模|第一次模拟|模拟一|模拟1/.test(hay)) return '一模';
    if (/二模|第二次模拟|模拟二|模拟2/.test(hay)) return '二模';
    if (/三模|第三次模拟|模拟三|模拟3/.test(hay)) return '三模';
    if (/适应性|冲刺/.test(hay)) return '适应性模拟';
    if (/期中/.test(hay)) return isLower ? '下册期中' : isUpper ? '上册期中' : '期中';
    if (/期末/.test(hay)) return isLower ? '下册期末' : isUpper ? '上册期末' : '期末';
    if (/单元|Unit\s*\d+|U\d+/i.test(hay)) return '单元测试';
    if (/月考|学情调研|阶段性|10月|9月|4月|12月/.test(hay)) return '月考';
    return String(rawTerm || '真题').trim() || '真题';
  }

  function normalizeYear(rawYear, title) {
    var m = String(rawYear || '').match(/20(?:19|2\d)/);
    if (m) return m[0];
    var m2 = String(title || '').match(/20(?:19|2\d)/);
    return m2 ? m2[0] : '2026';
  }

  // 规范化原生 window.JINAN_PAPERS 的所有筛选字段，保证 100% 合法可筛
  if (Array.isArray(window.JINAN_PAPERS)) {
    window.JINAN_PAPERS.forEach(function (p) {
      if (!p) return;
      p.grade = normalizeGrade(p.grade, p.title);
      p.stage = /^高/.test(p.grade) ? 'gaokao' : 'zhongkao';
      p.subject = normalizeSubject(p.subject, p.title);
      p.district = normalizeDistrict(p.district || p.region, p.title);
      p.year = normalizeYear(p.year, p.title);
      if (!p.term) p.term = normalizeTerm(p.term, p.examType, p.title);
    });
  }

  // =========================================================================
  // 3. 无损桥接 window.EXAM_PAPERS -> window.JINAN_EXAMS
  //    完整保留：阅读原文/完形原文/七选五原文/补全对话原文/阅读填空原文/独立作文/全部配图/单选多选
  // =========================================================================
  window.JINAN_EXAMS = window.JINAN_EXAMS || [];
  if (Array.isArray(window.EXAM_PAPERS)) {
    var existingIds = {};
    (window.JINAN_PAPERS || []).forEach(function (ex) { if (ex && ex.id) existingIds[ex.id] = true; });
    window.JINAN_EXAMS.forEach(function (ex) { if (ex && ex.id) existingIds[ex.id] = true; });

    window.EXAM_PAPERS.forEach(function (p) {
      if (!p || !p.id || existingIds[p.id]) return;
      existingIds[p.id] = true;

      var tStr = String(p.title || p.shortTitle || p.id);
      var normG = normalizeGrade(p.grade, tStr);
      var normS = normalizeSubject(p.subject, tStr);
      var dist = normalizeDistrict(p.district || p.region, tStr);
      var normYear = normalizeYear(p.year, tStr);
      var normTerm = normalizeTerm(p.term || p.semester, p.examType || p.type, tStr + ' ' + String(p.grade || ''));

      var outSecs = [];
      (p.sections || []).forEach(function (s, idx) {
        if (!s) return;
        var baseTitle = cleanRichText(s.title || s.name || ('第' + (idx + 1) + '部分'));
        var baseInst = cleanRichText(s.instructions || s.instruction || s.subtitle || '');
        var secPassage = cleanRichText(s.passage || s.passageContent || '');
        var secVisual = s.visualId || s.passageVisual || s.passageIllustration || s.visual || s.illustration || undefined;
        var rawQs = [];
        (Array.isArray(s.questions) ? s.questions : []).forEach(function (q) {
          if (!q) return;
          var numStr = String(q.num !== undefined && q.num !== null ? q.num : (q.id || '')).trim();
          var rm = numStr.match(/^(\d+)\s*[-–—~～]\s*(\d+)$/);
          if (rm) {
            var stN = parseInt(rm[1], 10), edN = parseInt(rm[2], 10), cnt = edN - stN + 1;
            if (cnt >= 2 && cnt <= 15) {
              var ansRaw = String(q.answer || '').trim();
              var isGap = /七选五|六选五|五选五/.test(baseTitle);
              var perSc = q.score ? Math.round((q.score / cnt) * 10) / 10 : (isGap ? 2 : 1.5);
              if (isGap) {
                var letters = [];
                var numd = ansRaw.match(/\d+\s*[.、:：\s]\s*([A-G])\b/gi);
                if (numd && numd.length === cnt) {
                  numd.forEach(function (tok) { var lm = tok.match(/([A-G])$/i); letters.push(lm ? lm[1].toUpperCase() : ''); });
                } else {
                  var toks = ansRaw.toUpperCase().replace(/[^A-G]+/g, ' ').trim().split(/\s+/).filter(Boolean);
                  if (toks.length === cnt) letters = toks;
                }
                var opts = /五选五/.test(baseTitle) ? ['A','B','C','D','E'] : (/六选五/.test(baseTitle) ? ['A','B','C','D','E','F'] : ['A','B','C','D','E','F','G']);
                for (var gi2 = 0; gi2 < cnt; gi2++) {
                  var nG = stN + gi2;
                  rawQs.push({
                    num: String(nG), type: 'choice', score: perSc,
                    passage: gi2 === 0 ? q.passage : undefined,
                    passageContent: gi2 === 0 ? q.passageContent : undefined,
                    passageTitle: gi2 === 0 ? q.passageTitle : undefined,
                    passageIllustration: gi2 === 0 ? q.passageIllustration : undefined,
                    text: '第 ' + nG + ' 空：请选择最佳选项',
                    options: opts,
                    answer: letters[gi2] || '',
                    analysis: gi2 === 0 ? (q.explanation || q.analysis || '') : ''
                  });
                }
                return;
              }
              // 拆分合并的阅读填空/语法填空（如 66-75）
              var ansMap = {};
              var aRe = /(\d+)\s*[.、:：]\s*([\s\S]*?)(?=(?:\s+\d+\s*[.、:：])|$)/g;
              var am;
              while ((am = aRe.exec(ansRaw)) !== null) { ansMap[parseInt(am[1], 10)] = am[2].trim(); }
              var pSrc = String(q.passage || q.passageContent || secPassage || '');
              for (var fi = 0; fi < cnt; fi++) {
                var nF = stN + fi;
                var hRe = new RegExp('(?:____' + nF + '____|\\(' + nF + '\\)|<u>\\s*\\(?' + nF + '\\)?\\s*<\\/u>)\\s*(?:\\(([a-zA-Z\\s\'-]+)\\))?');
                var hm = pSrc.match(hRe);
                var hint = (hm && hm[1]) ? (' (' + hm[1].trim() + ')') : '';
                rawQs.push({
                  num: String(nF), type: 'fill', score: perSc,
                  passage: fi === 0 ? q.passage : undefined,
                  passageContent: fi === 0 ? q.passageContent : undefined,
                  passageTitle: fi === 0 ? q.passageTitle : undefined,
                  passageIllustration: fi === 0 ? q.passageIllustration : undefined,
                  text: '第 ' + nF + ' 空' + hint,
                  answer: ansMap[nF] || '',
                  analysis: fi === 0 ? (q.explanation || q.analysis || '') : ''
                });
              }
              return;
            }
          }
          rawQs.push(q);
        });

        function inferSectionType(secObj, qsArr, titleStr) {
          var st = String(secObj.type || '').toLowerCase();
          if (st === 'multiple' || st === 'multi_mcq') return 'multi_mcq';
          if (st === 'writing' || st === 'essay') return 'writing';
          if (st === 'cloze') return 'cloze';
          if (st === 'gap75' || st === 'seven_five') return 'gap75';
          var hasChoice = qsArr.some(function (q) {
            var qt = String(q.type || '').toLowerCase();
            return qt === 'choice' || qt === 'single' || qt === 'mcq' || (Array.isArray(q.options) && q.options.length > 0);
          });
          if (hasChoice || st === 'single' || st === 'choice' || st === 'mcq') {
            if (/完形/.test(titleStr)) return 'cloze';
            if (/七选五|六选五|五选五/.test(titleStr)) return 'gap75';
            return 'mcq';
          }
          if (qsArr.length === 1 && String(qsArr[0].type || '').toLowerCase() === 'essay' && (/作文|书面表达|写作/.test(titleStr) || (qsArr[0].score || 0) >= 15)) {
            return 'writing';
          }
          return 'fill';
        }

        function mapQuestion(q, qi) {
          var rawOptions = Array.isArray(q.options) ? q.options.map(function (o) {
            if (typeof o === 'string') return cleanRichText(o);
            if (o && typeof o === 'object') {
              var k = String(o.key || '').trim();
              var tx = cleanRichText(o.text || '');
              return o.visual ? { key: k, text: tx, visual: o.visual } : (k ? (k + '. ' + tx) : tx);
            }
            return '';
          }) : undefined;
          return {
            num: (q.num !== undefined && q.num !== null && q.num !== '') ? q.num : (q.id !== undefined ? q.id : (qi + 1)),
            score: q.score || 2,
            stem: cleanRichText(q.stem || q.prompt || q.text || ''),
            options: rawOptions,
            visual: q.visual || q.illustration || q.imageId || q.image || undefined,
            answer: cleanRichText(q.answer || ''),
            analysis: cleanRichText(q.explanation || q.analysis || '')
          };
        }

        // 检查本 section 中是否有内嵌的阅读文章（q.passageContent 或长文本 q.passage）或混入的大作文
        var groups = [];
        var curGroup = null;
        var lastPassageKey = null;

        rawQs.forEach(function (q, qi) {
          if (!q) return;
          var qTypeLow = String(q.type || '').toLowerCase();
          var qStemCheck = String(q.stem || q.prompt || q.text || '');
          var isSituationalQ = /情景运用|情境运用|A:\s*.*B:/.test(qStemCheck) || (q.score !== undefined && q.score > 0 && q.score < 10);
          var isBigEssay = (qTypeLow === 'essay') && !isSituationalQ && (normS === '英语' || normS === '语文') && (
            (q.score || 0) >= 15 ||
            /写一篇|词数|作文|书面表达|满分\s*2[05]|满分\s*15|80\s*词|100\s*词|600\s*字/.test(qStemCheck) ||
            (rawQs.length === 1 && /作文|书面表达|写作/.test(baseTitle))
          );
          if (isBigEssay) {
            // 独立拆出作文大题
            groups.push({
              isEssay: true,
              essayTitle: q.passageTitle || (/作文/.test(baseTitle) ? baseTitle : (baseTitle + ' · 书面表达作文')),
              passage: cleanRichText(q.stem || q.prompt || q.text || ''),
              visual: q.visual || q.illustration || q.passageIllustration || q.passageVisual || secVisual,
              modelEssay: cleanRichText(q.sampleAnswer || q.modelEssay || q.answer || ''),
              score: q.score || 25,
              questions: [mapQuestion(q, qi)]
            });
            curGroup = null;
            lastPassageKey = null;
            return;
          }

          // 判断这道题是否开启了一篇新的阅读/完形/对话/填空原文
          var qPassText = '';
          var qPassId = null;
          if (q.passageContent && String(q.passageContent).trim().length > 0) {
            qPassText = cleanRichText((q.passageTitle ? ('**' + q.passageTitle + '**\n\n') : '') + q.passageContent);
            qPassId = q.passage || q.passageTitle || ('p_' + qi);
          } else if (q.passage && String(q.passage).trim().length > 30) {
            qPassText = cleanRichText((q.passageTitle ? ('**' + q.passageTitle + '**\n\n') : '') + q.passage);
            qPassId = 'text_' + qi;
          } else if (q.passage && lastPassageKey && q.passage === lastPassageKey) {
            // 延续上一题引用的同一个 passage ID
            qPassId = q.passage;
          }

          if (qPassText) {
            // 开启一个新的带原文子大题
            curGroup = {
              isEssay: false,
              passageTitle: q.passageTitle || '',
              passage: qPassText,
              visual: q.passageIllustration || q.passageVisual || undefined,
              rawQs: [q],
              questions: [mapQuestion(q, qi)]
            };
            lastPassageKey = qPassId;
            groups.push(curGroup);
          } else {
            if (!curGroup) {
              curGroup = {
                isEssay: false,
                passageTitle: '',
                passage: secPassage,
                visual: secVisual,
                rawQs: [],
                questions: []
              };
              groups.push(curGroup);
            }
            curGroup.rawQs.push(q);
            curGroup.questions.push(mapQuestion(q, qi));
          }
        });

        // 统计普通文章分组数量，用于友好命名（如“阅读理解 · 第1篇”）
        var passageGroupCount = groups.filter(function (g) { return !g.isEssay && g.passage; }).length;
        var pIdx = 0;

        groups.forEach(function (g, gi) {
          var subId = (s.id || ('sec-' + idx)) + (groups.length > 1 ? ('-g' + gi) : '');
          if (g.isEssay) {
            outSecs.push({
              id: subId,
              title: g.essayTitle,
              type: 'writing',
              instruction: baseInst,
              passage: g.passage,
              visualId: g.visual,
              modelEssay: g.modelEssay,
              questions: g.questions
            });
            return;
          }
          var secTitle = baseTitle;
          if (passageGroupCount > 1 && g.passage) {
            pIdx++;
            var label = g.passageTitle ? g.passageTitle : ('第 ' + pIdx + ' 篇');
            secTitle = baseTitle + ' · ' + label;
          }
          var inferredType = inferSectionType(s, g.rawQs, secTitle);
          outSecs.push({
            id: subId,
            title: secTitle,
            type: inferredType,
            instruction: gi === 0 ? baseInst : '',
            passage: g.passage || undefined,
            visualId: g.visual || undefined,
            questions: g.questions
          });
        });
      });

      window.JINAN_EXAMS.push({
        id: p.id,
        title: tStr,
        shortTitle: p.shortTitle || (normYear + dist + normG + normS),
        stage: /^高/.test(normG) ? 'gaokao' : 'zhongkao',
        grade: normG,
        subject: normS,
        district: dist,
        year: normYear,
        term: normTerm,
        totalScore: p.totalScore || 150,
        duration: p.duration || p.timeLimit || 120,
        sourceOrg: p.source || (dist === '济南市统考' ? '济南市教育教学研究院' : ('济南市' + dist + '教研室')),
        summary: cleanRichText(p.summary || p.sourceNote || p.note || p.subtitle || tStr),
        sections: outSecs
      });
    });
  }

  window.JINAN_ILLUSTRATIONS = window.JINAN_ILLUSTRATIONS || {};
  window.EXAM_ILLUSTRATIONS = window.EXAM_ILLUSTRATIONS || {};
      // Wipe ALL legacy illustrations across all subjects; ONLY keep verified HD images below
  window.JINAN_ILLUSTRATIONS = {};
  window.EXAM_ILLUSTRATIONS = {};

  function setImg(keys, src, alt, maxW) {
    var bustSrc = src.indexOf('?') === -1 ? (src + '?v=uhd6') : src;
    var html = '<img src="' + bustSrc + '" alt="' + (alt || '高清配图') + '" style="width:100%;max-width:' + (maxW || 240) + 'px;height:auto;display:block;margin:0 auto;border-radius:8px;object-fit:contain;" />';
    (Array.isArray(keys) ? keys : [keys]).forEach(function (k) {
      window.JINAN_ILLUSTRATIONS[k] = html;
      window.EXAM_ILLUSTRATIONS[k] = html;
    });
  }

  // 2026 济南中考英语（76-80 + 四格漫画）
  setImg(['g9-zk26-q76', 'zk26-76', 'eng9_zk_2026_q76', 'eng9b_jn26_q76'], 'assets/exams/eng9-zk26/q76.jpg', 'On the subway');
  setImg(['g9-zk26-q77', 'zk26-77', 'eng9_zk_2026_q77', 'eng9b_jn26_q77'], 'assets/exams/eng9-zk26/q77.jpg', 'Asian elephant');
  setImg(['g9-zk26-q78', 'zk26-78', 'eng9_zk_2026_q78', 'eng9b_jn26_q78'], 'assets/exams/eng9-zk26/q78.jpg', 'Making a red lantern');
  setImg(['g9-zk26-q79', 'zk26-79', 'eng9_zk_2026_q79', 'eng9b_jn26_q79'], 'assets/exams/eng9-zk26/q79.jpg', 'Yaming feeding ducks');
  setImg(['g9-zk26-q80', 'zk26-80', 'eng9_zk_2026_q80', 'eng9b_jn26_q80'], 'assets/exams/eng9-zk26/q80.jpg', 'Dragon boat race');
  setImg(['g9-zk26-writing-4panels', 'eng9b_jn26_comic'], 'assets/exams/eng9-zk26/comic.jpg', '携手冲线的冠军四格漫画', 520);
  var singingPosterHtml = '<div style="max-width:480px;margin:0 auto;background:#fff;border:1.5px solid #1e293b;border-radius:8px;padding:12px 14px;font-family:Arial,Microsoft YaHei,sans-serif;color:#0f172a;font-size:12px;line-height:1.5;text-align:left;">' +
    '<div style="text-align:center;font-weight:700;font-size:14px;margin-bottom:4px;">🎸 Welcome to the School Singing Competition 🎈</div>' +
    '<div style="text-align:center;font-size:11px;color:#475569;margin-bottom:8px;">Time: Thursday, June 18th, 2026, 2:30 p.m.–5:30 p.m. &nbsp;|&nbsp; Place: School Concert Hall</div>' +
    '<div style="border-top:1px solid #cbd5e1;padding:6px 0;"><b>Competition Format (形式):</b><br>Round 1: All participants (参与者) sing a short piece.<br>Round 2: Half of the performers move on to compete for the final.<br>Round 3: The top 10 singers compete for the gold medal.</div>' +
    '<div style="border-top:1px solid #cbd5e1;padding:6px 0;"><b>Special Features:</b><br>1. In the first round, you should hand in your recording without showing your face. Your voice is your only ID!<br>2. You may choose a classic song and sing it in your own way.</div>' +
    '<div style="border-top:1px solid #cbd5e1;padding:6px 0;display:flex;justify-content:space-between;align-items:center;"><div><b>Prizes:</b><br>1st Prize: A classical guitar<br>2nd Prize: A music player<br>3rd Prize: A folk music CD</div><div style="border:1px dashed #64748b;border-radius:16px;padding:6px 10px;font-size:11px;text-align:center;background:#f8fafc;">All participants will get<br>a music box.</div></div>' +
    '<div style="border-top:1px solid #cbd5e1;padding-top:6px;"><b>Notices:</b><br>1. All students in Grade 7 and Grade 8 can take part. You can join alone or in a group of 2–4 people.<br>2. Sign up in the music room before May 30th, 2026.<br>3. Prepare one complete song for your performance.<br>4. Wear tidy clothes and arrive 15 minutes early before the event gets started.</div>' +
    '</div>';
  ['g9-zk26-singing', 'eng9_zk_2026_poster', 'eng9b_jn26_poster'].forEach(function (k) {
    window.JINAN_ILLUSTRATIONS[k] = singingPosterHtml;
    window.EXAM_ILLUSTRATIONS[k] = singingPosterHtml;
  });

  // 2025 济南中考英语 + 2026 东城逸家12月月考（76-80）
  setImg(['zk25-76', 'yijia9-76'], 'assets/exams/eng9-zk26/zk25_76.jpg', 'School entrance clock at 8:00');
  setImg(['zk25-77', 'yijia9-77'], 'assets/exams/eng9-zk26/zk25_77.jpg', 'Family of six');
  setImg(['zk25-78', 'yijia9-78'], 'assets/exams/eng9-zk26/zk25_78.jpg', 'Girl playing the erhu');
  setImg(['zk25-79', 'yijia9-79', 'ym-lx-77', 'g9-lx-ym1-q77'], 'assets/exams/eng9-zk26/zk25_79.jpg', 'Boy taking the subway');
  setImg(['zk25-80', 'yijia9-80'], 'assets/exams/eng9-zk26/yijia9_80.jpg', 'Lion Dance');

  // 2024 / 2023 / 2022 济南中考英语情景运用
  setImg(['zk24-76'], 'assets/exams/eng9-zk26/zk24_76.jpg', 'Oriental Pearl TV Tower');
  setImg(['zk24-77'], 'assets/exams/eng9-zk26/zk24_77.jpg', 'Girl painting');
  setImg(['zk24-78'], 'assets/exams/eng9-zk26/zk24_78.jpg', 'English magazines');
  setImg(['zk24-79'], 'assets/exams/eng9-zk26/zk24_79.jpg', 'School dining hall');
  setImg(['zk24-80'], 'assets/exams/eng9-zk26/zk24_80.jpg', 'Old peoples home');
  setImg(['zk23-76'], 'assets/exams/eng9-zk26/zk23_76.jpg', 'Male doctor');
  setImg(['zk23-77'], 'assets/exams/eng9-zk26/zk23_77.jpg', 'Cindy rock climbing');
  setImg(['zk23-78'], 'assets/exams/eng9-zk26/zk23_78.jpg', '2 kilometers from school to bookstore');
  setImg(['zk23-79'], 'assets/exams/eng9-zk26/zk23_79.jpg', 'Zongzi');
  setImg(['zk23-80'], 'assets/exams/eng9-zk26/zk23_80.jpg', '2024 Olympics');
  setImg(['zk22-91'], 'assets/exams/eng9-zk26/zk22_91.jpg', 'Black notebook');
  setImg(['zk22-92'], 'assets/exams/eng9-zk26/zk22_92.jpg', 'Going fishing');
  setImg(['zk22-93'], 'assets/exams/eng9-zk26/zk22_93.jpg', 'Smaller and bigger cups');
  setImg(['zk22-94'], 'assets/exams/eng9-zk26/zk22_94.jpg', 'Gina and Lily');
  setImg(['zk22-95'], 'assets/exams/eng9-zk26/zk22_95.jpg', 'Amusement park');

  // 2026 历下区一模英语 (情景运用 5 图 + 思维导图 6/6)
  setImg(['ym-lx-76', 'g9-lx-ym1-q76'], 'assets/exams/eng9-zk26/ym_lx_76.jpg', 'Library');
  setImg(['ym-lx-78', 'g9-lx-ym1-q78'], 'assets/exams/eng9-zk26/ym_lx_78.jpg', 'Planting a tree');
  setImg(['ym-lx-79', 'g9-lx-ym1-q79'], 'assets/exams/eng9-zk26/ym_lx_79.jpg', 'Lisa painting a horse');
  setImg(['ym-lx-80', 'g9-lx-ym1-q80'], 'assets/exams/eng9-zk26/ym_lx_80.jpg', 'The Great Wall');
  setSvg(['g9-lx-ym1-mindmap'],
    '<rect width="520" height="220" rx="14" fill="#fffdf9" stroke="#dbe4ee" stroke-width="1.5"/>' +
    '<g stroke="#64748b" stroke-width="2" stroke-linecap="round">' +
    '<line x1="260" y1="88" x2="260" y2="52"/><line x1="156" y1="112" x2="118" y2="112"/>' +
    '<line x1="364" y1="112" x2="402" y2="112"/><line x1="214" y1="136" x2="162" y2="172"/>' +
    '<line x1="306" y1="136" x2="358" y2="172"/></g>' +
    '<rect x="156" y="88" width="208" height="48" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2.2"/>' +
    '<text x="260" y="117" text-anchor="middle" font-family="Georgia,Arial,sans-serif" font-size="14" font-weight="800" fill="#065f46">Spring Outing Activities</text>' +
    '<rect x="192" y="12" width="136" height="40" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>' +
    '<text x="260" y="29" text-anchor="middle" font-family="Arial,sans-serif" font-size="12.5" font-weight="700" fill="#92400e">have a picnic</text>' +
    '<text x="260" y="45" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="12" font-weight="800" fill="#78350f">野餐</text>' +
    '<rect x="14" y="90" width="104" height="44" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>' +
    '<text x="66" y="108" text-anchor="middle" font-family="Arial,sans-serif" font-size="12.5" font-weight="700" fill="#0369a1">go hiking</text>' +
    '<text x="66" y="125" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="12" font-weight="800" fill="#0c4a6e">徒步</text>' +
    '<rect x="402" y="90" width="104" height="44" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.4"/>' +
    '<text x="454" y="108" text-anchor="middle" font-family="Arial,sans-serif" font-size="12.5" font-weight="700" fill="#5b21b6">fly kites</text>' +
    '<text x="454" y="125" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="12" font-weight="800" fill="#4c1d95">放风筝</text>' +
    '<rect x="78" y="166" width="136" height="42" rx="10" fill="#fce7f3" stroke="#db2777" stroke-width="1.4"/>' +
    '<text x="146" y="184" text-anchor="middle" font-family="Arial,sans-serif" font-size="12.5" font-weight="700" fill="#9d174d">admire flowers</text>' +
    '<text x="146" y="200" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="12" font-weight="800" fill="#831843">赏花</text>' +
    '<rect x="316" y="166" width="116" height="42" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>' +
    '<text x="374" y="184" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#475569">……</text>' +
    '<text x="374" y="200" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="12" font-weight="800" fill="#334155">其他</text>', '0 0 520 220', 520);

  // 2026.11 槐荫区八上英语期中 (Q76 一家三口游长城 / Q77 挂照片 / Q78 喜马拉雅 / Q79 围巾 / Q80 双胞胎 Peter/Jack 唱歌对比)
  setImg(['g8-hy-q76', 'eng8a_hy_mid_2026_q76'], 'assets/exams/eng8a-hy-mid-2026/q76_greatwall.png', 'Yaming and his parents on the Great Wall');
  setImg(['g8-hy-q77', 'eng8a_hy_mid_2026_q77'], 'assets/exams/eng8a-hy-mid-2026/q77.jpg', 'Hanging family photo');
  setImg(['g8-hy-q78', 'eng8a_hy_mid_2026_q78'], 'assets/exams/eng8a-hy-mid-2026/q78.jpg', 'The Himalayas');
  setImg(['g8-hy-q79', 'eng8a_hy_mid_2026_q79'], 'assets/exams/eng8a-hy-mid-2026/q79.jpg', 'Striped scarf');
  setImg(['g8-hy-q80', 'eng8a_hy_mid_2026_q80'], 'assets/exams/eng8a-hy-mid-2026/q80_singing.png', 'Twins Peter and Jack singing on stage');

  // 2026.6.25 槐荫区七下英语期末
  setImg(['jn-7-eng-b-huaiyin-fin-2026-q22'], 'assets/exams/eng7b-hy-fin-2026/q22.jpg?v=3', 'Sai Weng Lost His Horse', 520);
  setImg(['jn-7-eng-b-huaiyin-fin-2026-q76'], 'assets/exams/eng7b-hy-fin-2026/q76.jpg?v=4', 'No running in hallway');
  setImg(['jn-7-eng-b-huaiyin-fin-2026-q77'], 'assets/exams/eng7b-hy-fin-2026/q77_trim.jpg?v=5', 'Plate of strawberries');
  setImg(['jn-7-eng-b-huaiyin-fin-2026-q78'], 'assets/exams/eng7b-hy-fin-2026/q78_trim.jpg?v=5', 'Flying a kite');
  setImg(['jn-7-eng-b-huaiyin-fin-2026-q79'], 'assets/exams/eng7b-hy-fin-2026/q79_trim.jpg?v=5', 'Crying sad face');
  setImg(['jn-7-eng-b-huaiyin-fin-2026-q80'], 'assets/exams/eng7b-hy-fin-2026/q80_trim.jpg?v=5', 'Playing chess with robot');

  // 2026 历下七上数学 Q2 & 2026 章丘九上物理 Q3 & 2026.11 槐荫八上语文 Q14
  setImg(['math7-lx-fin-q2'], 'assets/exams/math7-lx-q2.jpg', '临沭柳编旋转体', 520);
  setImg(['phy9-zq-q3'], 'assets/exams/phy9-zq-q3.jpg', '明水古城打铁花', 280);
  setImg(['chi8a-hy-q14'], 'assets/exams/chi8a-hy-q14.jpg', '大漠孤烟直，长河落日圆', 280);

  // 25.11 槐荫区七上英语期中 (Q53-Q57 专用，与 26.11 槐荫七上 g7-hy-q76..q80 为不同试卷，严禁混绑)
  setImg(['eng7a_hy_mid_2025_q53'], 'assets/exams/eng7a-hy-mid-2025/q53.jpg', 'Upright piano');
  setImg(['eng7a_hy_mid_2025_q54'], 'assets/exams/eng7a-hy-mid-2025/q54.jpg', 'Beijing Roast Duck');
  setImg(['eng7a_hy_mid_2025_q55'], 'assets/exams/eng7a-hy-mid-2025/q55.jpg', 'Boy playing chess');
  setImg(['eng7a_hy_mid_2025_q56'], 'assets/exams/eng7a-hy-mid-2025/q56.jpg', 'School lockers');
  setImg(['eng7a_hy_mid_2025_q57'], 'assets/exams/eng7a-hy-mid-2025/q57.jpg', 'Morning exercises');

  // 25.11 高新区七上英语期中 (主卷 key g7-gx25-* 同步绑定 6/6 全齐)
  setImg(['eng7a_gx25_friends', 'g7-gx25-friends'], 'assets/exams/eng7a-gx-mid-2025/friends_hd.png', 'Four good friends table', 520);
  setImg(['eng7a_gx25_q61', 'g7-gx25-q61'], 'assets/exams/eng7a-gx-mid-2025/q61.png', 'Girl and boy greeting each other');
  setImg(['eng7a_gx25_q62', 'g7-gx25-q62'], 'assets/exams/eng7a-gx-mid-2025/q62.png?v=2', 'Eraser');
  setImg(['eng7a_gx25_q63', 'g7-gx25-q63'], 'assets/exams/eng7a-gx-mid-2025/q63.jpg', 'Book under desk');
  setImg(['eng7a_gx25_q64', 'g7-gx25-q64'], 'assets/exams/eng7a-gx-mid-2025/q64.jpg', 'Two sheep');
  setImg(['eng7a_gx25_q65', 'g7-gx25-q65'], 'assets/exams/eng7a-gx-mid-2025/q65.jpg', 'Ping-pong bats');

  function setHtml(keys, html) {
    (Array.isArray(keys) ? keys : [keys]).forEach(function (k) {
      window.JINAN_ILLUSTRATIONS[k] = html;
      window.EXAM_ILLUSTRATIONS[k] = html;
    });
  }

  function setSvg(keys, body, viewBox, maxW) {
    var vb = viewBox || '0 0 100 90';
    var mw = maxW || 110;
    var html = '<svg viewBox="' + vb + '" style="width:100%;max-width:' + mw + 'px;height:auto;display:block;margin:0 auto;">' + body + '</svg>';
    setHtml(keys, html);
  }
  // 2026 济南中考数学 Q2/Q4 选项图已全面升级为 1:1 超清原卷 PNG（见文件末尾 math-zk26 区块）

  // 25.11 历城区七上英语期中 (102% 高清原图裁剪 + 作文卧室高清图 + 向日葵解剖图 + Q13 园区地图 A-D 矢量精绘)
  setImg(['eng7a_lc_mid_2025_farm', 'g7-lc25-farm'], 'assets/exams/eng7a-lc-mid-2025/farm_tour.png', 'Rosewood Farm Tour Day', 360);
  setImg(['g7-lc25-sunflower', 'eng7a_lc_mid_2025_sunflower'], 'assets/exams/eng7a-lc-mid-2025/sunflower.jpg', 'Sunflower anatomy diagram', 380);
  setImg(['g7-lc25-q65-room', 'eng7a_lc_mid_2025_room'], 'assets/exams/eng7a-lc-mid-2025/q65_room.jpg', 'My Bedroom', 380);
  (function () {
    function zooMap(left, topMid, botMid, botRight) {
      var badge = function (x, y, w, h, label, bg, bd, fg) {
        return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="' + bg + '" stroke="' + bd + '" stroke-width="1.2"/>' +
          '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 3) + '" text-anchor="middle" font-family="Arial,sans-serif" font-size="8" font-weight="800" fill="' + fg + '">★ ' + label + '</text>';
      };
      var sty = {
        Lion: ['#ffedd5', '#ea580c', '#9a3412'],
        Elephant: ['#e0f2fe', '#0284c7', '#0369a1'],
        Dolphin: ['#ede9fe', '#7c3aed', '#5b21b6'],
        Panda: ['#dcfce7', '#15803d', '#14532d']
      };
      var sL = sty[left], sTM = sty[topMid], sBM = sty[botMid], sBR = sty[botRight];
      return '<rect width="210" height="128" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>' +
        '<rect x="8" y="8" width="194" height="112" rx="3" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>' +
        '<rect x="65" y="9" width="10" height="104" fill="#ffffff" stroke="#475569" stroke-width="1.2"/>' +
        '<rect x="9" y="20" width="174" height="10" fill="#ffffff" stroke="#475569" stroke-width="1.2"/>' +
        '<rect x="66" y="21" width="8" height="8" fill="#ffffff"/>' +
        '<polygon points="199,93 189,93 189,88 179,98 189,108 189,103 199,103" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>' +
        badge(12, 56, 50, 28, left, sL[0], sL[1], sL[2]) +
        badge(80, 42, 52, 24, topMid, sTM[0], sTM[1], sTM[2]) +
        badge(80, 86, 52, 24, botMid, sBM[0], sBM[1], sBM[2]) +
        badge(136, 86, 40, 24, botRight, sBR[0], sBR[1], sBR[2]);
    }
    setSvg(['g7-lc25-q13-a'], zooMap('Dolphin', 'Panda', 'Elephant', 'Lion'), '0 0 210 128', 210);
    setSvg(['g7-lc25-q13-b'], zooMap('Panda', 'Elephant', 'Dolphin', 'Lion'), '0 0 210 128', 210);
    setSvg(['g7-lc25-q13-c'], zooMap('Dolphin', 'Elephant', 'Panda', 'Lion'), '0 0 210 128', 210);
    setSvg(['g7-lc25-q13-d'], zooMap('Panda', 'Dolphin', 'Elephant', 'Lion'), '0 0 210 128', 210);
  })();

  // 25.11 天桥区七上英语期中已全面升级至下方 1:1 全彩超清图注册区 (eng7a_tq_mid_2025_*)

  // 26.6 市中区八下英语期末 (100% 原生超清原卷裁剪 7/7 全齐：My Book My Cover 海报 + 森林防火机器人 + Q76-Q80)
  setImg(['eng8b_sz26_poster'], 'assets/exams/eng8b-sz-fin-2026/poster.png', 'My Book, My Cover weekly project poster', 560);
  setImg(['eng8b_sz26_robot'], 'assets/exams/eng8b-sz-fin-2026/robot.png', 'Hubei forest fire fighting robot', 320);
  setImg(['eng8b_sz26_q76'], 'assets/exams/eng8b-sz-fin-2026/q76.png', 'Girl playing the flute', 250);
  setImg(['eng8b_sz26_q77'], 'assets/exams/eng8b-sz-fin-2026/q77.png', 'Yellow River Mother statue', 250);
  setImg(['eng8b_sz26_q78'], 'assets/exams/eng8b-sz-fin-2026/q78.png', 'Damaged house after earthquake', 250);
  setImg(['eng8b_sz26_q79'], 'assets/exams/eng8b-sz-fin-2026/q79.png', 'Shake hands', 250);
  setImg(['eng8b_sz26_q80'], 'assets/exams/eng8b-sz-fin-2026/q80_hd.png', 'The Three-Body Problem', 250);

  // 2026.12 东城逸家九上月考英语 (1:1 高清矢量思维导图 Teenage Sports)
  setSvg(['mindmap-9-yj-sports'],
    '<defs><linearGradient id="yjBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f8fafc"/><stop offset="100%" stop-color="#eef2ff"/></linearGradient></defs>' +
    '<rect width="540" height="214" rx="14" fill="url(#yjBg)" stroke="#cbd5e1" stroke-width="1.2"/>' +
    '<g fill="none" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round">' +
    '<path d="M225,84 Q165,58 148,50"/><path d="M315,84 Q375,58 392,50"/>' +
    '<path d="M225,112 Q165,138 148,148"/><path d="M270,122 L270,152"/><path d="M315,112 Q375,138 392,148"/>' +
    '</g>' +
    '<rect x="184" y="68" width="172" height="56" rx="28" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>' +
    '<text x="270" y="93" text-anchor="middle" font-family="Arial,sans-serif" font-size="15.5" font-weight="800" fill="#ffffff">Teenage Sports</text>' +
    '<text x="270" y="112" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="11" font-weight="600" fill="#e0f2fe">激励青少年体育运动</text>' +
    '<g font-family="Arial,Microsoft YaHei,sans-serif" text-anchor="middle">' +
    '<rect x="18" y="20" width="156" height="46" rx="10" fill="#ffffff" stroke="#3b82f6" stroke-width="2"/>' +
    '<text x="96" y="40" font-size="13" font-weight="800" fill="#1d4ed8">P.E. classes</text>' +
    '<text x="96" y="57" font-size="11" font-weight="600" fill="#475569">体育课</text>' +
    '<rect x="366" y="20" width="156" height="46" rx="10" fill="#ffffff" stroke="#f97316" stroke-width="2"/>' +
    '<text x="444" y="40" font-size="13" font-weight="800" fill="#c2410c">Sports meetings</text>' +
    '<text x="444" y="57" font-size="11" font-weight="600" fill="#475569">运动会</text>' +
    '<rect x="16" y="144" width="172" height="46" rx="10" fill="#ffffff" stroke="#10b981" stroke-width="2"/>' +
    '<text x="102" y="164" font-size="11.5" font-weight="800" fill="#047857">National fitness centers</text>' +
    '<text x="102" y="181" font-size="11" font-weight="600" fill="#475569">全民健身中心</text>' +
    '<rect x="206" y="152" width="128" height="46" rx="10" fill="#ffffff" stroke="#8b5cf6" stroke-width="2"/>' +
    '<text x="270" y="172" font-size="13" font-weight="800" fill="#6d28d9">Jogging</text>' +
    '<text x="270" y="189" font-size="11" font-weight="600" fill="#475569">慢跑</text>' +
    '<rect x="366" y="144" width="156" height="46" rx="10" fill="#ffffff" stroke="#ef4444" stroke-width="2"/>' +
    '<text x="444" y="164" font-size="13" font-weight="800" fill="#b91c1c">Ball games</text>' +
    '<text x="444" y="181" font-size="11" font-weight="600" fill="#475569">球类比赛</text>' +
    '</g>', '0 0 540 214', 520);
  // 2026.11 槐荫区八上英语期中 (Q34 篇章结构图 A-D 1:1 矢量精绘)
  setSvg(['g8-hy-q34-a'],
    '<rect width="200" height="150" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>' +
    '<g stroke="#475569" stroke-width="2" fill="none">' +
    '<line x1="100" y1="42" x2="32" y2="108"/><line x1="100" y1="42" x2="77" y2="108"/>' +
    '<line x1="100" y1="42" x2="123" y2="108"/><line x1="100" y1="42" x2="168" y2="108"/></g>' +
    '<g font-family="sans-serif" font-size="14" font-weight="700" text-anchor="middle">' +
    '<circle cx="100" cy="36" r="15" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><text x="100" y="41" fill="#1d4ed8">①</text>' +
    '<circle cx="32" cy="112" r="15" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="32" y="117" fill="#b45309">②</text>' +
    '<circle cx="77" cy="112" r="15" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="77" y="117" fill="#b45309">③</text>' +
    '<circle cx="123" cy="112" r="15" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="123" y="117" fill="#b45309">④</text>' +
    '<circle cx="168" cy="112" r="15" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="168" y="117" fill="#b45309">⑤</text></g>',
    '0 0 200 150', 180);
  setSvg(['g8-hy-q34-b'],
    '<rect width="200" height="150" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>' +
    '<g stroke="#475569" stroke-width="2" fill="none">' +
    '<line x1="65" y1="30" x2="100" y2="75"/><line x1="135" y1="30" x2="100" y2="75"/>' +
    '<line x1="100" y1="75" x2="65" y2="120"/><line x1="100" y1="75" x2="135" y2="120"/></g>' +
    '<g font-family="sans-serif" font-size="14" font-weight="700" text-anchor="middle">' +
    '<circle cx="65" cy="30" r="15" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><text x="65" y="35" fill="#1d4ed8">①</text>' +
    '<circle cx="135" cy="30" r="15" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><text x="135" y="35" fill="#1d4ed8">②</text>' +
    '<circle cx="100" cy="75" r="15" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="100" y="80" fill="#b45309">③</text>' +
    '<circle cx="65" cy="120" r="15" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/><text x="65" y="125" fill="#047857">④</text>' +
    '<circle cx="135" cy="120" r="15" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/><text x="135" y="125" fill="#047857">⑤</text></g>',
    '0 0 200 150', 180);
  setSvg(['g8-hy-q34-c'],
    '<rect width="200" height="150" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>' +
    '<g stroke="#475569" stroke-width="2" fill="none">' +
    '<line x1="42" y1="30" x2="100" y2="75"/><line x1="100" y1="30" x2="100" y2="75"/>' +
    '<line x1="158" y1="30" x2="100" y2="75"/><line x1="100" y1="75" x2="100" y2="122"/></g>' +
    '<g font-family="sans-serif" font-size="14" font-weight="700" text-anchor="middle">' +
    '<circle cx="42" cy="30" r="15" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><text x="42" y="35" fill="#1d4ed8">①</text>' +
    '<circle cx="100" cy="30" r="15" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><text x="100" y="35" fill="#1d4ed8">②</text>' +
    '<circle cx="158" cy="30" r="15" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><text x="158" y="35" fill="#1d4ed8">③</text>' +
    '<circle cx="100" cy="75" r="15" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="100" y="80" fill="#b45309">④</text>' +
    '<circle cx="100" cy="122" r="15" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/><text x="100" y="127" fill="#047857">⑤</text></g>',
    '0 0 200 150', 180);
  setSvg(['g8-hy-q34-d'],
    '<rect width="200" height="150" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>' +
    '<g stroke="#475569" stroke-width="2" fill="none">' +
    '<line x1="100" y1="22" x2="100" y2="54"/><line x1="100" y1="54" x2="62" y2="90"/>' +
    '<line x1="100" y1="54" x2="138" y2="90"/><line x1="62" y1="90" x2="100" y2="126"/><line x1="138" y1="90" x2="100" y2="126"/></g>' +
    '<g font-family="sans-serif" font-size="13.5" font-weight="700" text-anchor="middle">' +
    '<circle cx="100" cy="22" r="13" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><text x="100" y="27" fill="#1d4ed8">①</text>' +
    '<circle cx="100" cy="54" r="13" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><text x="100" y="59" fill="#1d4ed8">②</text>' +
    '<circle cx="62" cy="90" r="13" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="62" y="95" fill="#b45309">③</text>' +
    '<circle cx="138" cy="90" r="13" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="138" y="95" fill="#b45309">④</text>' +
    '<circle cx="100" cy="126" r="13" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/><text x="100" y="131" fill="#047857">⑤</text></g>',
    '0 0 200 150', 180);
  // 2026.01 济南高新区七年级上册期末英语 (100% 原卷 Word 无损原图 8/8)
  setImg(['poster-7-gx-art'], 'assets/exams/eng7a-gx-fin-2026/art_palette.png', 'Our Art Club Palette', 180);
  setImg(['poster-7-gx-friends'], 'assets/exams/eng7a-gx-fin-2026/friends_table.png', 'Sarah, Sophia, Kevin and Alan', 520);
  setImg(['tongkao7-76'], 'assets/exams/eng7a-gx-fin-2026/q76_school.png', 'Modern school building and playground', 260);
  setImg(['tongkao7-77'], 'assets/exams/eng7a-gx-fin-2026/q77_biology.png', 'Microscope Biology', 240);
  setImg(['tongkao7-78'], 'assets/exams/eng7a-gx-fin-2026/q78_drums.png', 'Boy playing the drums', 240);
  setImg(['tongkao7-79'], 'assets/exams/eng7a-gx-fin-2026/q79_lisa.png', 'Lisa with birthday cake', 240);
  setImg(['tongkao7-80'], 'assets/exams/eng7a-gx-fin-2026/q80_brush.png', 'Tom brushing teeth at 7:30', 240);
  setImg(['mindmap-7-gx-school'], 'assets/exams/eng7a-gx-fin-2026/mindmap_school.png', 'My school life mind map', 480);

  // 2026.01 济南市天桥区七年级上册期末英语 (100% 原卷 Word 无损全彩原图 6/6)
  setHtml(['poster-7-tq-clubs'],
    '<div style="max-width:520px;margin:0 auto;background:#fff;border:1.5px solid #cbd5e1;border-radius:10px;padding:12px;font-family:Arial,Microsoft YaHei,sans-serif;color:#0f172a;">' +
    '<div style="text-align:center;font-weight:800;font-size:15px;color:#0369a1;margin-bottom:10px;">Welcome to Kids\' Club!</div>' +
    '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center;">' +
    '<div style="border:1px solid #e2e8f0;border-radius:8px;padding:8px;background:#fefce8;"><img src="assets/exams/eng7a-tq-fin-2026/club_art.png" alt="Art Club" style="height:54px;width:auto;margin:0 auto 6px;display:block;object-fit:contain;"/><div style="font-weight:700;font-size:12px;color:#b45309;">Art Club</div><div style="font-size:10.5px;color:#475569;margin-top:2px;">Room 101 · Mon 9:30 a.m.</div></div>' +
    '<div style="border:1px solid #e2e8f0;border-radius:8px;padding:8px;background:#f0f9ff;"><img src="assets/exams/eng7a-tq-fin-2026/club_swim.png" alt="Swimming Club" style="height:54px;width:auto;margin:0 auto 6px;display:block;object-fit:contain;"/><div style="font-weight:700;font-size:12px;color:#0369a1;">Swimming Club</div><div style="font-size:10.5px;color:#475569;margin-top:2px;">PE office · Before Fri</div></div>' +
    '<div style="border:1px solid #e2e8f0;border-radius:8px;padding:8px;background:#f5f3ff;"><img src="assets/exams/eng7a-tq-fin-2026/club_robot.png" alt="Robotics Club" style="height:54px;width:auto;margin:0 auto 6px;display:block;object-fit:contain;"/><div style="font-weight:700;font-size:12px;color:#6d28d9;">Robotics Club</div><div style="font-size:10.5px;color:#475569;margin-top:2px;">Lab · Tue 12:30 p.m.</div></div>' +
    '</div></div>');
  setImg(['tianqiao7-76'], 'assets/exams/eng7a-tq-fin-2026/q76_chess.png', 'Two kids playing chess', 250);
  setImg(['tianqiao7-77'], 'assets/exams/eng7a-tq-fin-2026/q77_dining.png', 'Dining hall across from library', 250);
  setImg(['tianqiao7-78'], 'assets/exams/eng7a-tq-fin-2026/q78_cooking.png', 'Students cooking in kitchen', 250);
  setImg(['tianqiao7-79'], 'assets/exams/eng7a-tq-fin-2026/q79_history.png', 'History class Lesson 9', 250);
  setImg(['tianqiao7-80'], 'assets/exams/eng7a-tq-fin-2026/q80_birthday.png', 'Family taking birthday photo', 250);

  // 2026.01 济南市槐荫区七年级上册期末英语 (100% 原卷 Word 无损全彩原图 10/10)
  setHtml(['poster-7-hy-clubs'],
    '<div style="max-width:520px;margin:0 auto;background:#fff;border:1.5px solid #cbd5e1;border-radius:10px;padding:12px;font-family:Arial,Microsoft YaHei,sans-serif;color:#0f172a;">' +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;text-align:center;">' +
    '<div style="border:1px solid #fed7aa;border-radius:8px;padding:10px;background:#fff7ed;"><img src="assets/exams/eng7a-hy-fin-2026/club_breakfast.png" alt="Breakfast Club" style="height:82px;width:auto;margin:0 auto 6px;display:block;object-fit:contain;"/><div style="font-weight:800;font-size:13px;color:#c2410c;">Breakfast Club</div><div style="font-size:11px;color:#475569;margin-top:3px;">7:30 a.m.–8:00 a.m. · $3.50/time</div></div>' +
    '<div style="border:1px solid #bfdbfe;border-radius:8px;padding:10px;background:#eff6ff;"><img src="assets/exams/eng7a-hy-fin-2026/club_after.png" alt="After-school Club" style="height:82px;width:auto;margin:0 auto 6px;display:block;object-fit:contain;"/><div style="font-weight:800;font-size:13px;color:#1d4ed8;">After-school Club</div><div style="font-size:11px;color:#475569;margin-top:3px;">3:00 p.m.–5:30 p.m. · $7.50/time</div></div>' +
    '</div></div>');
  setImg(['opt-hy35-A'], 'assets/exams/eng7a-hy-fin-2026/q35_a.png', 'Structure A', 160);
  setImg(['opt-hy35-B'], 'assets/exams/eng7a-hy-fin-2026/q35_b.png', 'Structure B', 160);
  setImg(['opt-hy35-C'], 'assets/exams/eng7a-hy-fin-2026/q35_c.png', 'Structure C', 160);
  setImg(['opt-hy35-D'], 'assets/exams/eng7a-hy-fin-2026/q35_d.png', 'Structure D', 160);
  setImg(['huaiyin-71'], 'assets/exams/eng7a-hy-fin-2026/q71_violin.png', 'Jack playing the violin', 240);
  setImg(['huaiyin-72'], 'assets/exams/eng7a-hy-fin-2026/q72_yogurt.png', 'A box of yogurt', 220);
  setImg(['huaiyin-73'], 'assets/exams/eng7a-hy-fin-2026/q73_buildings.png', 'Dining hall, Classroom building, Sports hall', 250);
  setImg(['huaiyin-74'], 'assets/exams/eng7a-hy-fin-2026/q74_sleep.png', 'Bob sleeping', 220);
  setImg(['huaiyin-75'], 'assets/exams/eng7a-hy-fin-2026/q75_scientist.png', 'Scientist with microscope', 230);

  // 2026.01 济南市天桥区八年级上册期末英语 (100% 原卷 Word 无损全彩原图 6/6)
  setHtml(['chart-8-tq-skills'],
    '<div style="max-width:540px;margin:0 auto;background:#fff;border:1.5px solid #cbd5e1;border-radius:10px;padding:12px;text-align:center;">' +
    '<img src="assets/exams/eng8a-tq-fin-2026/chart_pie.png" alt="Life Skills Survey Pie Chart" style="width:100%;max-width:500px;height:auto;display:block;margin:0 auto 10px;" />' +
    '<img src="assets/exams/eng8a-tq-fin-2026/chart_bar.png" alt="Life Skills Survey Bar Chart" style="width:100%;max-width:520px;height:auto;display:block;margin:0 auto;" />' +
    '</div>');
  setImg(['tianqiao8-76'], 'assets/exams/eng8a-tq-fin-2026/q76_milk.png', 'Pouring milk into flour', 250);
  setImg(['tianqiao8-77'], 'assets/exams/eng8a-tq-fin-2026/q77_photo.png', 'Hanging up a photo', 250);
  setImg(['tianqiao8-78'], 'assets/exams/eng8a-tq-fin-2026/q78_fan.png', 'Traditional folding fan', 230);
  setImg(['tianqiao8-79'], 'assets/exams/eng8a-tq-fin-2026/q79_run.png', 'Max runs faster than Henry', 260);
  setImg(['tianqiao8-80'], 'assets/exams/eng8a-tq-fin-2026/q80_robots.png', 'Future robots serving', 260);

  // 2026.01 济南市章丘区八年级上册期末英语 (100% 原卷 Word 无损原图 + 高清矢量 BMI 图表 6/6)
  setHtml(['chart-8-zq-bmi'],
    '<div style="max-width:540px;margin:0 auto;background:#fff;border:1.5px solid #cbd5e1;border-radius:10px;padding:12px 14px;font-family:Arial,Microsoft YaHei,sans-serif;color:#0f172a;text-align:left;">' +
    '<div style="text-align:center;font-weight:800;font-size:14px;color:#0369a1;margin-bottom:6px;">Body Mass Index (BMI) Reference Chart</div>' +
    '<div style="text-align:center;font-size:12px;color:#475569;margin-bottom:10px;">Formula: <b>BMI = Weight (kg) / Height (m)²</b></div>' +
    '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:4px;text-align:center;font-size:11px;font-weight:700;">' +
    '<div style="background:#e0f2fe;color:#0369a1;padding:6px 4px;border-radius:6px;">Underweight<br>&lt; 18.5</div>' +
    '<div style="background:#dcfce7;color:#15803d;padding:6px 4px;border-radius:6px;">Normal<br>18.5–24.9</div>' +
    '<div style="background:#fef3c7;color:#b45309;padding:6px 4px;border-radius:6px;">Overweight<br>25–29.9</div>' +
    '<div style="background:#ffedd5;color:#c2410c;padding:6px 4px;border-radius:6px;">Obese<br>30–34.9</div>' +
    '<div style="background:#fee2e2;color:#b91c1c;padding:6px 4px;border-radius:6px;">Ext. Obese<br>≥ 35</div>' +
    '</div></div>');
  setImg(['ill-8-zq-companion'], 'assets/exams/eng8a-zq-fin-2026/companion.png', 'Patient companion', 260);
  setImg(['zhangqiu8-76'], 'assets/exams/eng8a-zq-fin-2026/q76_butter.png', 'One teaspoon of butter', 220);
  setImg(['zhangqiu8-77'], 'assets/exams/eng8a-zq-fin-2026/q77_photographer.png', 'Photographer', 220);
  setImg(['zhangqiu8-78'], 'assets/exams/eng8a-zq-fin-2026/q78_firefighter.png', 'Firefighter putting out fire', 220);
  setImg(['zhangqiu8-79'], 'assets/exams/eng8a-zq-fin-2026/q79_photo.png', 'Putting photo on the wall', 220);

  // 2026 济南七年级上册英语语篇专项突破卷 (100% 原卷 Word 无损原图 5/5)
  setImg(['opt-hw377-A'], 'assets/exams/eng7a-hw-2026/q377_a.png', 'Structure A', 160);
  setImg(['opt-hw377-B'], 'assets/exams/eng7a-hw-2026/q377_b.png', 'Structure B', 160);
  setImg(['opt-hw377-C'], 'assets/exams/eng7a-hw-2026/q377_c.png', 'Structure C', 160);
  setImg(['mindmap-7-hw-plants'], 'assets/exams/eng7a-hw-2026/mindmap_plants.png', 'The Importance of Plants mind map', 540);
  setImg(['mindmap-7-hw-campus'], 'assets/exams/eng7a-hw-2026/mindmap_campus.png', 'Exploring Plants on Campus', 560);

  // 2026.11 天桥区八上英语期中 (1:1 高清矢量校园科技馆研学通知海报 1/1)
  setSvg(['g8-tq-tripnotice'],
    '<rect width="520" height="236" rx="12" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>' +
    '<rect x="14" y="12" width="492" height="212" rx="12" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>' +
    '<rect x="14" y="12" width="492" height="36" rx="12" fill="#0369a1"/>' +
    '<text x="260" y="35" text-anchor="middle" font-family="Arial,Microsoft YaHei,sans-serif" font-size="13.5" font-weight="800" fill="#ffffff">📌 SCHOOL TRIP NOTICE · City Science Museum (Sat, May 13th)</text>' +
    '<g font-family="Arial,Microsoft YaHei,sans-serif">' +
    '<rect x="28" y="58" width="218" height="122" rx="10" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="1.5"/>' +
    '<text x="42" y="80" font-size="12" font-weight="800" fill="#0369a1">Trip Schedule (8:00–17:30)</text>' +
    '<text x="42" y="102" font-size="11" fill="#94a3b8" text-decoration="line-through">• Morning: Robot Show</text>' +
    '<text x="42" y="120" font-size="11.5" font-weight="800" fill="#059669">→ Art Show (FREE!)</text>' +
    '<text x="42" y="142" font-size="11" fill="#1e293b">• Noon: Picnic in museum park</text>' +
    '<text x="42" y="164" font-size="11" fill="#1e293b">• Afternoon: 4D Space Film</text>' +
    '<rect x="262" y="58" width="230" height="122" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.8"/>' +
    '<text x="276" y="80" font-size="12" font-weight="800" fill="#b45309">⚠ Important Update (最新消息)</text>' +
    '<text x="276" y="102" font-size="11" fill="#78350f">• Robot show closed for repairs</text>' +
    '<text x="276" y="122" font-size="11" fill="#78350f">• Art Show: was £10 → NOW FREE</text>' +
    '<text x="276" y="142" font-size="11" fill="#78350f">• Meeting &amp; leaving time unchanged</text>' +
    '<text x="276" y="164" font-size="11" font-weight="700" fill="#1d4ed8">• Sign up: Mr Stuart Noble (&lt; May 10)</text>' +
    '<rect x="28" y="188" width="464" height="26" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
    '<text x="260" y="205" text-anchor="middle" font-size="10.8" font-weight="600" fill="#334155">Meet at school gate on time · Bring water &amp; simple snacks · Do not take expensive things</text>' +
    '</g>', '0 0 520 236', 520);

  // 2026.05 高新区九年级二模英语 (1:1 原卷书法插图 + Q38 四幅单纯曝光效应曲线图 + Q76-80 情景运用 7/7，同步复用于二模情景汇编 em-gx-76..80)
  setImg(['gx_g9_m2_2026_calligraphy_scene'], 'assets/exams/eng9b-gx-m2-2026/calligraphy.png', 'Chinese Calligraphy Course 2026', 230);
  setImg(['gx_g9_m2_2026_q76', 'em-gx-76'], 'assets/exams/eng9b-gx-m2-2026/q76.png', 'English teacher pointing at ABC on blackboard', 230);
  setImg(['gx_g9_m2_2026_q77', 'em-gx-77'], 'assets/exams/eng9b-gx-m2-2026/q77.png', 'Henry on crutches with injured leg', 230);
  setImg(['gx_g9_m2_2026_q78', 'em-gx-78'], 'assets/exams/eng9b-gx-m2-2026/q78.png', 'Family having a picnic in the park', 230);
  setImg(['gx_g9_m2_2026_q79', 'em-gx-79'], 'assets/exams/eng9b-gx-m2-2026/q79.png', 'Girl playing the piano', 230);
  setImg(['gx_g9_m2_2026_q80', 'em-gx-80'], 'assets/exams/eng9b-gx-m2-2026/q80.png', 'School dining hall building', 230);

  // 2026.04 槐荫区九年级一模英语 (1:1 原卷 1200px 超清抗锯齿 Q76-80，同步复用于一模情景汇编 ym-hy-76..80)
  setImg(['hy_g9_m1_apr2026_q76', 'ym-hy-76'], 'assets/exams/eng9b-hy-m1-apr2026/q76.png', 'Boy riding a bus to school', 230);
  setImg(['hy_g9_m1_apr2026_q77', 'ym-hy-77'], 'assets/exams/eng9b-hy-m1-apr2026/q77.png', 'Lucy with short straight hair', 230);
  setImg(['hy_g9_m1_apr2026_q78', 'ym-hy-78'], 'assets/exams/eng9b-hy-m1-apr2026/q78.png', 'Judy seeing a dentist', 230);
  setImg(['hy_g9_m1_apr2026_q79', 'ym-hy-79'], 'assets/exams/eng9b-hy-m1-apr2026/q79.png', 'Woman walking a dog in the park', 230);
  setImg(['hy_g9_m1_apr2026_q80', 'ym-hy-80'], 'assets/exams/eng9b-hy-m1-apr2026/q80.png', 'Poem Rumengling by Li Qingzhao', 230);

  // 2026.05 槐荫区九年级二模英语 (1:1 原卷 1200px 超清抗锯齿 7/7：阅读D蓝莓 + 阅读填空甲骨文 + Q76-80，同步复用于二模情景汇编 em-hy-76..80)
  setImg(['eng9b_hy_mock2_2026_blueberries'], 'assets/exams/eng9b-hy-m2-2026/blueberries.png', 'Blueberries illustration', 210);
  setImg(['eng9b_hy_mock2_2026_oracle_bone'], 'assets/exams/eng9b-hy-m2-2026/oracle_bone.png', 'Oracle bone script turtle shell', 220);
  setImg(['eng9b_hy_mock2_2026_q76', 'em-hy-76'], 'assets/exams/eng9b-hy-m2-2026/q76.png', 'June 1st Childrens Day', 230);
  setImg(['eng9b_hy_mock2_2026_q77', 'em-hy-77'], 'assets/exams/eng9b-hy-m2-2026/q77.png', 'Tom playing football', 230);
  setImg(['eng9b_hy_mock2_2026_q78', 'em-hy-78'], 'assets/exams/eng9b-hy-m2-2026/q78.png', 'A glass of milk', 230);
  setImg(['eng9b_hy_mock2_2026_q79', 'em-hy-79'], 'assets/exams/eng9b-hy-m2-2026/q79.png', 'Girl having a picnic in the park', 230);
  setImg(['eng9b_hy_mock2_2026_q80', 'em-hy-80'], 'assets/exams/eng9b-hy-m2-2026/q80.png', 'Qianfo Mountain 285 meters high', 230);

  // 2026.05 历城区八下期中英语 (1:1 原卷五联生存指南超清插图 1380x820)
  setImg(['eng8b_lc_mid_2026_survival_5panels'], 'assets/exams/eng8b-lc-mid-2026/survival_5panels.png', 'Survival Skills 五联原卷插图', 560);

  // 2026.05 历城区九年级二模英语 (1:1 原卷 1200px 超清抗锯齿 Q76-80，同步复用于二模情景汇编 em-lc-76..80)
  setImg(['eng9b_lc_mock2_2026_q76', 'em-lc-76'], 'assets/exams/eng9b-lc-m2-2026/q76.png', 'Lily dancing ballet', 230);
  setImg(['eng9b_lc_mock2_2026_q77', 'em-lc-77'], 'assets/exams/eng9b-lc-m2-2026/q77.png', 'Striped sweater', 230);
  setImg(['eng9b_lc_mock2_2026_q78', 'em-lc-78'], 'assets/exams/eng9b-lc-m2-2026/q78.png', 'Girl doing housework washing dishes', 230);
  setImg(['eng9b_lc_mock2_2026_q79', 'em-lc-79'], 'assets/exams/eng9b-lc-m2-2026/q79.png', 'Girl playing tennis', 230);
  setImg(['eng9b_lc_mock2_2026_q80', 'em-lc-80'], 'assets/exams/eng9b-lc-m2-2026/q80.png', 'Female teacher holding book', 230);
  setSvg(['gx_g9_m2_2026_q38_charts'],
    '<rect width="520" height="310" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<g font-family="Arial,sans-serif" font-size="11" fill="#0f172a">' +
    // Chart A (Top-Left): solid rises concavely to peak at 15 then slight dip; dashed slopes down from O
    '<g transform="translate(18,16)">' +
    '<text x="4" y="82" font-size="12" font-weight="800">A.</text>' +
    '<line x1="36" y1="120" x2="36" y2="14" stroke="#0f172a" stroke-width="1.6"/>' +
    '<polygon points="36,10 32.5,17 39.5,17" fill="#0f172a"/>' +
    '<line x1="28" y1="84" x2="218" y2="84" stroke="#0f172a" stroke-width="1.6"/>' +
    '<polygon points="222,84 215,80.5 215,87.5" fill="#0f172a"/>' +
    '<text x="42" y="20" font-weight="700" font-size="11">Preferences</text>' +
    '<text x="164" y="77" font-weight="700" font-size="10.5">Repetitions</text>' +
    '<text x="24" y="88" font-size="10.5">O</text>' +
    '<text x="74" y="96" font-size="10">5</text><text x="114" y="96" font-size="10">10</text><text x="154" y="96" font-size="10">15</text>' +
    '<path d="M36,84 Q98,38 158,40 Q180,41 196,46" fill="none" stroke="#0f172a" stroke-width="2"/>' +
    '<line x1="36" y1="84" x2="188" y2="116" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="5,4"/>' +
    '<circle cx="158" cy="28" r="6.5" fill="#fef3c7" stroke="#0f172a" stroke-width="1.2"/><circle cx="155.8" cy="26.5" r="1" fill="#0f172a"/><circle cx="160.2" cy="26.5" r="1" fill="#0f172a"/><path d="M155.2,30 Q158,33 160.8,30" fill="none" stroke="#0f172a" stroke-width="1.1"/>' +
    '<circle cx="158" cy="103" r="6.5" fill="#fee2e2" stroke="#0f172a" stroke-width="1.2"/><circle cx="155.8" cy="101.5" r="1" fill="#0f172a"/><circle cx="160.2" cy="101.5" r="1" fill="#0f172a"/><path d="M155.2,106.2 Q158,103.5 160.8,106.2" fill="none" stroke="#0f172a" stroke-width="1.1"/>' +
    '</g>' +
    // Chart B (Top-Right): solid rises from O up past 15; dashed starts below O and slopes UP crossing x-axis around 5
    '<g transform="translate(274,16)">' +
    '<text x="4" y="82" font-size="12" font-weight="800">B.</text>' +
    '<line x1="36" y1="120" x2="36" y2="14" stroke="#0f172a" stroke-width="1.6"/>' +
    '<polygon points="36,10 32.5,17 39.5,17" fill="#0f172a"/>' +
    '<line x1="28" y1="84" x2="218" y2="84" stroke="#0f172a" stroke-width="1.6"/>' +
    '<polygon points="222,84 215,80.5 215,87.5" fill="#0f172a"/>' +
    '<text x="42" y="20" font-weight="700" font-size="11">Preferences</text>' +
    '<text x="164" y="77" font-weight="700" font-size="10.5">Repetitions</text>' +
    '<text x="24" y="88" font-size="10.5">O</text>' +
    '<text x="74" y="96" font-size="10">5</text><text x="114" y="96" font-size="10">10</text><text x="154" y="96" font-size="10">15</text>' +
    '<path d="M36,84 Q96,42 184,36" fill="none" stroke="#0f172a" stroke-width="2"/>' +
    '<line x1="36" y1="102" x2="188" y2="56" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="5,4"/>' +
    '<circle cx="158" cy="27" r="6.5" fill="#fef3c7" stroke="#0f172a" stroke-width="1.2"/><circle cx="155.8" cy="25.5" r="1" fill="#0f172a"/><circle cx="160.2" cy="25.5" r="1" fill="#0f172a"/><path d="M155.2,29 Q158,32 160.8,29" fill="none" stroke="#0f172a" stroke-width="1.1"/>' +
    '<circle cx="60" cy="108" r="6.5" fill="#fee2e2" stroke="#0f172a" stroke-width="1.2"/><circle cx="57.8" cy="106.5" r="1" fill="#0f172a"/><circle cx="62.2" cy="106.5" r="1" fill="#0f172a"/><path d="M57.2,111.2 Q60,108.5 62.8,111.2" fill="none" stroke="#0f172a" stroke-width="1.1"/>' +
    '</g>' +
    // Chart C (Bottom-Left): solid is flat horizontal line above x-axis; dashed slopes down below x-axis
    '<g transform="translate(18,164)">' +
    '<text x="4" y="82" font-size="12" font-weight="800">C.</text>' +
    '<line x1="36" y1="120" x2="36" y2="14" stroke="#0f172a" stroke-width="1.6"/>' +
    '<polygon points="36,10 32.5,17 39.5,17" fill="#0f172a"/>' +
    '<line x1="28" y1="84" x2="218" y2="84" stroke="#0f172a" stroke-width="1.6"/>' +
    '<polygon points="222,84 215,80.5 215,87.5" fill="#0f172a"/>' +
    '<text x="42" y="20" font-weight="700" font-size="11">Preferences</text>' +
    '<text x="164" y="77" font-weight="700" font-size="10.5">Repetitions</text>' +
    '<text x="24" y="88" font-size="10.5">O</text>' +
    '<text x="74" y="96" font-size="10">5</text><text x="114" y="96" font-size="10">10</text><text x="154" y="96" font-size="10">15</text>' +
    '<line x1="36" y1="48" x2="188" y2="48" stroke="#0f172a" stroke-width="2"/>' +
    '<line x1="36" y1="90" x2="188" y2="120" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="5,4"/>' +
    '<circle cx="164" cy="36" r="6.5" fill="#fef3c7" stroke="#0f172a" stroke-width="1.2"/><circle cx="161.8" cy="34.5" r="1" fill="#0f172a"/><circle cx="166.2" cy="34.5" r="1" fill="#0f172a"/><path d="M161.2,38 Q164,41 166.8,38" fill="none" stroke="#0f172a" stroke-width="1.1"/>' +
    '<circle cx="164" cy="107" r="6.5" fill="#fee2e2" stroke="#0f172a" stroke-width="1.2"/><circle cx="161.8" cy="105.5" r="1" fill="#0f172a"/><circle cx="166.2" cy="105.5" r="1" fill="#0f172a"/><path d="M161.2,110.2 Q164,107.5 166.8,110.2" fill="none" stroke="#0f172a" stroke-width="1.1"/>' +
    '</g>' +
    // Chart D (Bottom-Right): solid slopes straight DOWN crossing x-axis at ~10; dashed slopes straight UP crossing x-axis at ~10
    '<g transform="translate(274,164)">' +
    '<text x="4" y="82" font-size="12" font-weight="800">D.</text>' +
    '<line x1="36" y1="120" x2="36" y2="14" stroke="#0f172a" stroke-width="1.6"/>' +
    '<polygon points="36,10 32.5,17 39.5,17" fill="#0f172a"/>' +
    '<line x1="28" y1="84" x2="218" y2="84" stroke="#0f172a" stroke-width="1.6"/>' +
    '<polygon points="222,84 215,80.5 215,87.5" fill="#0f172a"/>' +
    '<text x="42" y="20" font-weight="700" font-size="11">Preferences</text>' +
    '<text x="164" y="77" font-weight="700" font-size="10.5">Repetitions</text>' +
    '<text x="24" y="88" font-size="10.5">O</text>' +
    '<text x="74" y="96" font-size="10">5</text><text x="114" y="96" font-size="10">10</text><text x="154" y="96" font-size="10">15</text>' +
    '<line x1="36" y1="54" x2="188" y2="110" stroke="#0f172a" stroke-width="2"/>' +
    '<line x1="36" y1="100" x2="188" y2="56" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="5,4"/>' +
    '<circle cx="58" cy="48" r="6.5" fill="#fef3c7" stroke="#0f172a" stroke-width="1.2"/><circle cx="55.8" cy="46.5" r="1" fill="#0f172a"/><circle cx="60.2" cy="46.5" r="1" fill="#0f172a"/><path d="M55.2,50 Q58,53 60.8,50" fill="none" stroke="#0f172a" stroke-width="1.1"/>' +
    '<circle cx="54" cy="108" r="6.5" fill="#fee2e2" stroke="#0f172a" stroke-width="1.2"/><circle cx="51.8" cy="106.5" r="1" fill="#0f172a"/><circle cx="56.2" cy="106.5" r="1" fill="#0f172a"/><path d="M51.2,111.2 Q54,108.5 56.8,111.2" fill="none" stroke="#0f172a" stroke-width="1.1"/>' +
    '</g></g>', '0 0 520 310', 520);

  // 2026.01 济南东南片区（历城/高新等）八上期末英语 (300+DPI 无损原卷 PDF 控糖科普信息图 1/1)
  setImg(['chart-8-tk-sugar', 'eng8a_lc26_sugar'], 'assets/exams/eng8a-tk-fin-2026/sugar_infographic.png?v=uhd1', 'Dangerously Sweet: Sugar 原卷高清信息图', 560);

  // 2026.06 稼轩八下期末模拟一英语 (1:1 高清矢量排版海报 Volunteer jobs for students 1/1)
  setHtml(['eng8b_jx_fin1_2026_poster'],
    '<div style="max-width:520px;margin:0 auto;background:#f8fafc;border:1.5px solid #94a3b8;border-radius:10px;padding:12px;font-family:Arial,Microsoft YaHei,sans-serif;color:#0f172a;text-align:left;">' +
    '<div style="text-align:center;font-weight:800;font-size:14.5px;margin-bottom:10px;color:#0f172a;">Volunteer jobs for students</div>' +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:11.5px;line-height:1.45;">' +
    '<div style="background:#fff;border:1px solid #cbd5e1;border-radius:8px;padding:8px 10px;"><div style="font-weight:800;color:#0284c7;margin-bottom:4px;">Museum Guide Volunteer</div><div>City Museum (Tue–Sat). You need to speak English or Chinese well.</div><div style="color:#475569;margin-top:4px;font-size:11px;">Email: citymuseum@volunteerjob.lkj</div></div>' +
    '<div style="background:#fff;border:1px solid #cbd5e1;border-radius:8px;padding:8px 10px;"><div style="font-weight:800;color:#0284c7;margin-bottom:4px;">Community Service Volunteer</div><div>Help elderly on Saturdays (read/clean), 8 a.m.–6 p.m.</div><div style="color:#475569;margin-top:4px;font-size:11px;">Call Mina at 6123-8745 (after 6 p.m.)</div></div>' +
    '<div style="background:#fff;border:1px solid #cbd5e1;border-radius:8px;padding:8px 10px;"><div style="font-weight:800;color:#16a34a;margin-bottom:4px;">Library Volunteer</div><div>5:30 p.m.–6:30 p.m., Mon–Fri. Help put books in order.</div><div style="color:#475569;margin-top:4px;font-size:11px;">Call Vicky at 6783-4521</div></div>' +
    '<div style="background:#fff;border:1px solid #cbd5e1;border-radius:8px;padding:8px 10px;"><div style="font-weight:800;color:#16a34a;margin-bottom:4px;">Park Clean-up Volunteer</div><div>Mon/Wed/Fri mornings; finish by 7:30 a.m. You need to bring your own gloves.</div><div style="color:#475569;margin-top:4px;font-size:11px;">Sign up at City Park office</div></div>' +
    '</div></div>');

  // 2026.06 稼轩八下期末模拟二英语 (1:1 高清矢量排版校园布告栏 1/1)
  setHtml(['eng8b_jx_fin2_2026_notice', 'eng8b_jx26_notice'],
    '<div style="max-width:520px;margin:0 auto;background:#fff;border:1.6px solid #1e293b;border-radius:10px;overflow:hidden;font-family:Arial,Microsoft YaHei,sans-serif;color:#0f172a;font-size:11.5px;line-height:1.45;text-align:left;">' +
    '<div style="padding:10px 12px;border-bottom:1.2px solid #cbd5e1;background:#f8fafc;">' +
    '<div style="text-align:center;font-weight:800;font-size:13px;color:#0369a1;margin-bottom:4px;">Dancers Wanted for Our School\'s 50th Anniversary</div>' +
    '<div>To celebrate our school\'s 50th anniversary (周年纪念日), we are going to choose a number of dancers. Come and show yourself at <b>9:30 a.m. this Friday</b> in the <b>concert hall</b>.</div>' +
    '</div>' +
    '<div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1.2px solid #cbd5e1;">' +
    '<div style="padding:10px 12px;border-right:1.2px solid #cbd5e1;">' +
    '<div style="text-align:center;font-weight:800;font-size:12.5px;color:#7c3aed;margin-bottom:4px;">Join Us!</div>' +
    '<div>We are <b>Heart Beat</b>. We have a pianist, a guitarist and a drummer (鼓手). We need <b>YOU to sing with us</b>. Join us at <b>4:00 p.m. this Tuesday</b> in the <b>school music hall</b>.</div>' +
    '<div style="margin-top:4px;color:#475569;">Let\'s play wonderful music together!</div>' +
    '</div>' +
    '<div style="padding:10px 12px;">' +
    '<div style="text-align:center;font-weight:800;font-size:12.5px;color:#059669;margin-bottom:4px;">Shining Club</div>' +
    '<div>We have all kinds of clay figurine (泥塑) works for you. You can learn about Chinese traditional art from them. Create your own figurine and take it home.</div>' +
    '<div style="margin-top:4px;color:#475569;"><b>TIME:</b> 9:00 a.m. next Wednesday<br><b>PLACE:</b> Room A201</div>' +
    '</div>' +
    '</div>' +
    '<div style="padding:10px 12px;background:#fffbeb;">' +
    '<div style="text-align:center;font-weight:800;font-size:12.5px;color:#b45309;margin-bottom:4px;">Famous Environmentalist to Give a Talk</div>' +
    '<div>Air pollution is causing more and more problems. What can we do? A well-known environmentalist will come to our school and give a talk. Come to know more and take action!</div>' +
    '<div style="margin-top:4px;color:#78350f;"><b>TIME:</b> 3:30 p.m.–5:30 p.m. next Thursday &nbsp;|&nbsp; <b>PLACE:</b> Hall 2</div>' +
    '</div></div>');

  // 2026.04 历下区九年级语文二模 (1:1 高清矢量材料对照表 + 白龙马成长路径图 2/2)
  setSvg(['cn-lx2-q4-table'],
    '<rect width="620" height="268" rx="12" fill="#fffdf8" stroke="#e2d9c8" stroke-width="1.5"/>' +
    '<rect x="14" y="14" width="592" height="34" rx="8" fill="#1e3a5f"/>' +
    '<text x="310" y="36" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="14" font-weight="800" fill="#ffffff">塔克拉玛干沙漠锁边工程 · 资料甲 / 资料乙对照表（原卷第 1 页）</text>' +
    '<rect x="14" y="56" width="286" height="198" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.4"/>' +
    '<rect x="14" y="56" width="286" height="28" rx="8" fill="#dcfce7"/>' +
    '<text x="157" y="75" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="13" font-weight="800" fill="#166534">材料甲 · 锁边工程时间轴</text>' +
    '<g font-family="Microsoft YaHei,sans-serif" font-size="11.2" fill="#1e293b">' +
    '<circle cx="30" cy="102" r="4" fill="#16a34a"/><text x="40" y="106"><tspan font-weight="800" fill="#15803d">1978年</tspan>：“三北”防护林启动，锁边同步开始</text>' +
    '<line x1="30" y1="108" x2="30" y2="136" stroke="#86efac" stroke-width="2"/>' +
    '<circle cx="30" cy="140" r="4" fill="#16a34a"/><text x="40" y="138"><tspan font-weight="800" fill="#15803d">2024.11.28</tspan>：全面锁边合龙，建成全长</text><text x="40" y="154">3046 公里环沙漠生态屏障</text>' +
    '<line x1="30" y1="146" x2="30" y2="180" stroke="#86efac" stroke-width="2"/>' +
    '<circle cx="30" cy="184" r="4" fill="#16a34a"/><text x="40" y="182"><tspan font-weight="800" fill="#15803d">2025年</tspan>：进入“扩边”阶段，扩边超938万亩，</text><text x="40" y="198">入选“全球十大工程成就”</text>' +
    '<line x1="30" y1="190" x2="30" y2="224" stroke="#86efac" stroke-width="2"/>' +
    '<circle cx="30" cy="228" r="4" fill="#16a34a"/><text x="40" y="232"><tspan font-weight="800" fill="#15803d">2026年</tspan>：计划进一步“织密”沙漠绿色防护网</text></g>' +
    '<rect x="312" y="56" width="294" height="198" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.4"/>' +
    '<rect x="312" y="56" width="294" height="28" rx="8" fill="#fef3c7"/>' +
    '<text x="459" y="75" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="13" font-weight="800" fill="#92400e">材料乙 · 生态保护辩论句（待排序 ①～⑥）</text>' +
    '<g font-family="Microsoft YaHei,sans-serif" font-size="10.6" fill="#334155">' +
    '<text x="322" y="101"><tspan font-weight="800" fill="#b45309">①</tspan> 它们都是世代在这里扎根的“原住民”。</text>' +
    '<text x="322" y="121"><tspan font-weight="800" fill="#b45309">②</tspan> 若把5亿亩沙漠全变林地，这些物种何去何从？</text>' +
    '<text x="322" y="141"><tspan font-weight="800" fill="#b45309">③</tspan> 沙漠生活着沙狐、胡杨、耐旱昆虫等几百种动植物。</text>' +
    '<text x="322" y="161"><tspan font-weight="800" fill="#b45309">④</tspan> 根据这一规定，锁边只是安“刹车”，不是“掉头”。</text>' +
    '<text x="322" y="181"><tspan font-weight="800" fill="#b45309">⑤</tspan> 所以规划纲要规定：宜林则林、宜草则草、宜沙则沙。</text>' +
    '<text x="322" y="201"><tspan font-weight="800" fill="#b45309">⑥</tspan> 沙漠本身是独特生态系统，消灭沙漠=消灭生物群落。</text>' +
    '</g>', '0 0 620 268', 580);
  setSvg(['cn-lx2-q16-flow'],
    '<rect width="620" height="178" rx="12" fill="#fffdf8" stroke="#e2d9c8" stroke-width="1.5"/>' +
    '<text x="310" y="28" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="13.5" font-weight="800" fill="#1e3a5f">《西游记》白龙马取经成长轨迹示意图（第 16 题原卷路径）</text>' +
    '<rect x="20" y="44" width="166" height="46" rx="10" fill="#fee2e2" stroke="#f87171" stroke-width="1.5"/>' +
    '<text x="103" y="64" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="12" font-weight="800" fill="#991b1b">① 烧毁夜明珠</text>' +
    '<text x="103" y="81" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="11" fill="#7f1d1d">获罪待刑</text>' +
    '<line x1="188" y1="67" x2="218" y2="67" stroke="#64748b" stroke-width="2"/><polygon points="224,67 215,62 215,72" fill="#64748b"/>' +
    '<rect x="226" y="44" width="168" height="46" rx="10" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.5"/>' +
    '<text x="310" y="64" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="12" font-weight="800" fill="#0369a1">② 鹰愁涧受点化</text>' +
    '<text x="310" y="81" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="11" fill="#0c4a6e">化身白马随唐僧取经</text>' +
    '<line x1="396" y1="67" x2="426" y2="67" stroke="#64748b" stroke-width="2"/><polygon points="432,67 423,62 423,72" fill="#64748b"/>' +
    '<rect x="434" y="44" width="166" height="46" rx="10" fill="#fef3c7" stroke="#fbbf24" stroke-width="1.5"/>' +
    '<text x="517" y="64" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="12" font-weight="800" fill="#92400e">③ 宝象国显担当</text>' +
    '<text x="517" y="81" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="11" fill="#78350f">勇斗奎木狼</text>' +
    '<path d="M517,92 L517,104 L184,104 L184,114" fill="none" stroke="#64748b" stroke-width="2"/><polygon points="184,120 179,111 189,111" fill="#64748b"/>' +
    '<rect x="96" y="120" width="176" height="46" rx="10" fill="#dcfce7" stroke="#4ade80" stroke-width="1.5"/>' +
    '<text x="184" y="140" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="12" font-weight="800" fill="#166534">④ 朱紫国济世</text>' +
    '<text x="184" y="157" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="11" fill="#14532d">救治国王</text>' +
    '<line x1="274" y1="143" x2="316" y2="143" stroke="#64748b" stroke-width="2"/><polygon points="322,143 313,138 313,148" fill="#64748b"/>' +
    '<rect x="324" y="120" width="228" height="46" rx="10" fill="#ede9fe" stroke="#a78bfa" stroke-width="1.5"/>' +
    '<text x="438" y="140" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="12" font-weight="800" fill="#5b21b6">⑤ 取得真经 · 功德圆满</text>' +
    '<text x="438" y="157" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="11" fill="#4c1d95">获封“八部天龙广力菩萨”</text>', '0 0 620 178', 580);

  // 2026.06 天桥区中考语文适应性模拟训练 (1:1 高清矢量导图与对比表 4/4)
  setSvg(['cn-tq26-q5'],
    '<rect width="640" height="320" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>' +
    '<text x="320" y="22" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="12" font-weight="700" fill="#64748b">第 5 题 · 实体书店历史演变思维导图（请补全 ① ② 两处）</text>' +
    '<g fill="none" stroke="#475569" stroke-width="1.8">' +
    '<path d="M 148,166 C 172,166 172,58 198,58"/><path d="M 148,166 C 172,166 172,114 198,114"/><path d="M 148,166 L 198,166"/><path d="M 148,166 C 172,166 172,220 198,220"/><path d="M 148,166 C 172,166 172,276 198,276"/></g>' +
    '<rect x="20" y="138" width="128" height="56" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    '<text x="84" y="171" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="14" font-weight="800" fill="#b45309">________①</text>' +
    '<rect x="198" y="42" width="108" height="32" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><text x="252" y="63" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">先秦</text>' +
    '<path d="M 306,58 L 326,58 M 326,40 L 326,76 M 326,40 L 340,40 M 326,58 L 340,58 M 326,76 L 340,76" fill="none" stroke="#64748b" stroke-width="1.5"/>' +
    '<g font-family="Microsoft YaHei,sans-serif" font-size="11.5" fill="#1e293b"><text x="346" y="44">雏形：官府 / 私人藏书</text><text x="346" y="62">载体：简牍、帛书</text><text x="346" y="80">状态：无专门售卖机构</text></g>' +
    '<rect x="198" y="98" width="126" height="32" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><text x="261" y="119" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">汉—魏晋南北朝</text>' +
    '<path d="M 324,114 L 336,114 M 336,104 L 336,124 M 336,104 L 344,104 M 336,124 L 344,124" fill="none" stroke="#64748b" stroke-width="1.5"/>' +
    '<g font-family="Microsoft YaHei,sans-serif" font-size="11.5" fill="#1e293b"><text x="348" y="108">诞生：出现书肆（首个售书场所）</text><text x="348" y="128">技术：纸张的初步普及</text></g>' +
    '<rect x="198" y="150" width="108" height="32" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><text x="252" y="171" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">隋唐</text>' +
    '<path d="M 306,166 L 326,166 M 326,156 L 326,176 M 326,156 L 340,156 M 326,176 L 340,176" fill="none" stroke="#64748b" stroke-width="1.5"/>' +
    '<g font-family="Microsoft YaHei,sans-serif" font-size="11.5" fill="#1e293b"><text x="346" y="160">发展：书肆、书坊兴起</text><text x="346" y="180">技术：雕版印刷问世</text></g>' +
    '<rect x="198" y="204" width="108" height="32" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><text x="252" y="225" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">宋元</text>' +
    '<path d="M 306,220 L 326,220 M 326,210 L 326,230 M 326,210 L 340,210 M 326,230 L 340,230" fill="none" stroke="#64748b" stroke-width="1.5"/>' +
    '<g font-family="Microsoft YaHei,sans-serif" font-size="11.5" fill="#1e293b"><text x="346" y="214">成熟：书坊、书堂体系完善</text><text x="346" y="234">技术：活字印刷推广</text></g>' +
    '<rect x="198" y="260" width="108" height="32" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><text x="252" y="281" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">明清</text>' +
    '<path d="M 306,276 L 326,276 M 326,266 L 326,286 M 326,266 L 340,266 M 326,286 L 340,286" fill="none" stroke="#64748b" stroke-width="1.5"/>' +
    '<g font-family="Microsoft YaHei,sans-serif" font-size="11.5" fill="#1e293b"><text x="346" y="270"><tspan font-weight="800" fill="#dc2626">____②____</tspan>：书店、书局遍布</text><text x="346" y="290">特点：城乡普及、通俗书籍流行</text></g>', '0 0 640 320', 600);
  setSvg(['cn-tq26-q5-ans'],
    '<rect width="620" height="145" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>' +
    '<text x="310" y="28" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="13" font-weight="800" fill="#15803d">第 5 题思维导图双维度参考答案对照</text>' +
    '<rect x="20" y="42" width="280" height="86" rx="8" fill="#ffffff" stroke="#bbf7d0" stroke-width="1.4"/>' +
    '<text x="34" y="64" font-family="Microsoft YaHei,sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">【按原卷导图空位逻辑】</text>' +
    '<text x="34" y="88" font-family="Microsoft YaHei,sans-serif" font-size="11.5" fill="#334155">① 根节点：中国古代书店发展演变</text>' +
    '<text x="34" y="112" font-family="Microsoft YaHei,sans-serif" font-size="11.5" fill="#334155">② 阶段词：繁盛 / 鼎盛（承接成熟）</text>' +
    '<rect x="320" y="42" width="280" height="86" rx="8" fill="#ffffff" stroke="#fde68a" stroke-width="1.4"/>' +
    '<text x="334" y="64" font-family="Microsoft YaHei,sans-serif" font-size="12" font-weight="800" fill="#b45309">【评论区自测答案原文】</text>' +
    '<text x="334" y="88" font-family="Microsoft YaHei,sans-serif" font-size="11.5" fill="#334155">① 造纸术成熟普及</text>' +
    '<text x="334" y="112" font-family="Microsoft YaHei,sans-serif" font-size="11.5" fill="#334155">② 印刷技术持续精进</text>', '0 0 620 145', 580);
  setSvg(['cn-tq26-q16'],
    '<rect width="620" height="195" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>' +
    '<rect x="16" y="14" width="104" height="32" fill="#1e3a8a"/><rect x="120" y="14" width="484" height="32" fill="#1e3a8a"/>' +
    '<text x="68" y="35" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="13" font-weight="800" fill="#ffffff">版本</text>' +
    '<text x="362" y="35" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="13" font-weight="800" fill="#ffffff">《骆驼祥子》结局对照</text>' +
    '<rect x="16" y="46" width="104" height="74" fill="#fef2f2" stroke="#cbd5e1"/><rect x="120" y="46" width="484" height="74" fill="#ffffff" stroke="#cbd5e1"/>' +
    '<text x="68" y="88" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="13" font-weight="800" fill="#b91c1c">原著</text>' +
    '<g font-family="SimSun,Microsoft YaHei,serif" font-size="11.8" fill="#1e293b">' +
    '<text x="132" y="68">体面的，要强的，好梦想的，利己的，个人的，健壮的，伟大的，祥子，</text>' +
    '<text x="132" y="88">不知陪着人家送了多少回殡；不知道何时何地会埋起他自己来，埋起这</text>' +
    '<text x="132" y="108">堕落的，自私的，不幸的，社会病胎里的产儿，个人主义的末路鬼！</text></g>' +
    '<rect x="16" y="120" width="104" height="60" fill="#eff6ff" stroke="#cbd5e1"/><rect x="120" y="120" width="484" height="60" fill="#ffffff" stroke="#cbd5e1"/>' +
    '<text x="68" y="155" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="13" font-weight="800" fill="#1d4ed8">英译本</text>' +
    '<g font-family="SimSun,Microsoft YaHei,serif" font-size="11.8" fill="#1e293b">' +
    '<text x="132" y="144">夏夜的清凉，他一面跑着，一面觉得怀里小福子的身体轻轻地动了下，</text>' +
    '<text x="132" y="164">接着就慢慢地偎依他。她还活着，他也活着，他们现在自由了。</text></g>', '0 0 620 195', 580);
  setSvg(['cn-tq26-q24'],
    '<rect width="600" height="170" rx="14" fill="#fffdf9" stroke="#e2e8f0" stroke-width="1.4"/>' +
    '<text x="300" y="26" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="13.5" font-weight="800" fill="#0f172a">第 24 题（60分）审题立意三大高分方向</text>' +
    '<rect x="18" y="42" width="176" height="112" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>' +
    '<text x="106" y="66" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="12.5" font-weight="800" fill="#1d4ed8">立意一 · 专注深耕</text>' +
    '<text x="30" y="92" font-family="Microsoft YaHei,sans-serif" font-size="11" fill="#334155">看似慢，实则最快：</text><text x="30" y="112" font-family="Microsoft YaHei,sans-serif" font-size="11" fill="#334155">耐住寂寞、深耕技艺，</text><text x="30" y="132" font-family="Microsoft YaHei,sans-serif" font-size="11" fill="#334155">以水滴石穿成就质变。</text>' +
    '<rect x="212" y="42" width="176" height="112" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.6"/>' +
    '<text x="300" y="66" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="12.5" font-weight="800" fill="#b45309">立意二 · 多元探索</text>' +
    '<text x="224" y="92" font-family="Microsoft YaHei,sans-serif" font-size="11" fill="#334155">广度成就热爱：</text><text x="224" y="112" font-family="Microsoft YaHei,sans-serif" font-size="11" fill="#334155">少年敢于跨界试错，</text><text x="224" y="132" font-family="Microsoft YaHei,sans-serif" font-size="11" fill="#334155">在丰富体验中发现天赋。</text>' +
    '<rect x="406" y="42" width="176" height="112" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.6"/>' +
    '<text x="494" y="66" text-anchor="middle" font-family="Microsoft YaHei,sans-serif" font-size="12.5" font-weight="800" fill="#15803d">立意三 · 思辨统一（最优）</text>' +
    '<text x="418" y="92" font-family="Microsoft YaHei,sans-serif" font-size="11" fill="#334155">先广博试错寻方向，</text><text x="418" y="112" font-family="Microsoft YaHei,sans-serif" font-size="11" fill="#334155">择定热爱后专注深耕，</text><text x="418" y="132" font-family="Microsoft YaHei,sans-serif" font-size="11" fill="#334155">以“广度”照亮“深度”！</text>', '0 0 600 170', 580);

  // 2025 济南槐荫区九年级语文一模 (1:1 高清原卷表格 Q15 名著对比表 + Q21 分镜头脚本表 2/2)
  setSvg(['chi9b_hy_m1_2025_q15_table'],
    '<rect width="620" height="236" rx="10" fill="#ffffff" stroke="#1e293b" stroke-width="1.8"/>' +
    '<rect x="0" y="0" width="620" height="38" rx="10" fill="#f1f5f9"/>' +
    '<line x1="0" y1="38" x2="620" y2="38" stroke="#1e293b" stroke-width="1.5"/>' +
    '<line x1="0" y1="138" x2="620" y2="138" stroke="#1e293b" stroke-width="1.5"/>' +
    '<line x1="150" y1="0" x2="150" y2="236" stroke="#1e293b" stroke-width="1.5"/>' +
    '<line x1="258" y1="0" x2="258" y2="236" stroke="#1e293b" stroke-width="1.5"/>' +
    '<g font-family="SimSun,Microsoft YaHei,serif" fill="#0f172a">' +
    '<text x="75" y="24" text-anchor="middle" font-size="13.5" font-weight="700">作品</text>' +
    '<text x="204" y="24" text-anchor="middle" font-size="13.5" font-weight="700">文学样式</text>' +
    '<text x="439" y="24" text-anchor="middle" font-size="13.5" font-weight="700">示例</text>' +
    '<text x="75" y="92" text-anchor="middle" font-size="13">《红星照耀中国》</text>' +
    '<text x="204" y="92" text-anchor="middle" font-size="13.5" font-weight="700" fill="#b91c1c">① ______</text>' +
    '<text x="272" y="64" font-size="12.5"><tspan font-weight="700" fill="#b91c1c">② ______</tspan>（历史事件）中，面对恶劣的自</text>' +
    '<text x="272" y="88" font-size="12.5">然环境和敌人的围追堵截，红军克服重重困</text>' +
    '<text x="272" y="112" font-size="12.5">难，成功完成战略转移，体现出对革命理想</text>' +
    '<text x="272" y="130" font-size="12.5">信念的执着追求。</text>' +
    '<text x="75" y="192" text-anchor="middle" font-size="13">《西游记》</text>' +
    '<text x="204" y="192" text-anchor="middle" font-size="13">古典小说</text>' +
    '<text x="272" y="164" font-size="12.5">尽管桀骜不驯，但孙悟空嫉恶如仇，如在</text>' +
    '<text x="272" y="188" font-size="12.5"><tspan font-weight="700" fill="#b91c1c">③ ______</tspan>（故事情节）中，他除魔降妖、</text>' +
    '<text x="272" y="212" font-size="12.5">保护百姓，体现出对正义的守护和对弱者的</text>' +
    '<text x="272" y="229" font-size="12.5">同情。</text></g>', '0 0 620 236', 580);
  setSvg(['chi9b_hy_m1_2025_q21_table'],
    '<rect width="540" height="196" rx="10" fill="#ffffff" stroke="#1e293b" stroke-width="1.8"/>' +
    '<rect x="0" y="0" width="540" height="40" rx="10" fill="#f1f5f9"/>' +
    '<line x1="0" y1="40" x2="540" y2="40" stroke="#1e293b" stroke-width="1.5"/>' +
    '<line x1="0" y1="79" x2="540" y2="79" stroke="#1e293b" stroke-width="1.5"/>' +
    '<line x1="0" y1="118" x2="540" y2="118" stroke="#1e293b" stroke-width="1.5"/>' +
    '<line x1="0" y1="157" x2="540" y2="157" stroke="#1e293b" stroke-width="1.5"/>' +
    '<line x1="168" y1="40" x2="168" y2="196" stroke="#1e293b" stroke-width="1.5"/>' +
    '<g font-family="SimSun,Microsoft YaHei,serif" fill="#0f172a">' +
    '<text x="24" y="26" font-size="14" font-weight="700">二班长的分镜头脚本</text>' +
    '<text x="360" y="26" font-size="13.5" font-weight="700" fill="#334155">时长 20 秒</text>' +
    '<text x="24" y="65" font-size="13.5" font-weight="700">配乐</text>' +
    '<text x="190" y="65" font-size="13.5">风声、踏雪声</text>' +
    '<text x="24" y="104" font-size="13.5" font-weight="700">远镜头</text>' +
    '<text x="190" y="104" font-size="14" font-weight="700" fill="#b91c1c">① ____________________________</text>' +
    '<text x="24" y="143" font-size="13.5" font-weight="700">特写镜头</text>' +
    '<text x="190" y="143" font-size="14" font-weight="700" fill="#b91c1c">② ____________________________</text>' +
    '<text x="24" y="182" font-size="13.5" font-weight="700">视频解说</text>' +
    '<text x="190" y="182" font-size="14" font-weight="700" fill="#b91c1c">③ ____________________________</text></g>', '0 0 540 196', 540);
  // 2026.06 稼轩八下期末模拟一英语 Reading D (1:1 超清原卷配图 Soundscapes)
  setImg(['eng8b_jx_fin1_2026_soundscapes'], 'assets/exams/eng8b-jx-fin1-2026/soundscapes.png', 'Peter 森林自然声音配图', 'max-width:340px;width:100%;height:auto;border-radius:8px;border:1px solid #cbd5e1;');
  // 2026.12 东城逸家九上月考英语 Q35 篇章结构图 A-D (1:1 复刻原卷第 6 页 P1-P5 拓扑)
  setSvg(['opt-yj9-35-A'],
    '<rect width="200" height="146" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>' +
    '<g stroke="#334155" stroke-width="2" fill="none">' +
    '<line x1="100" y1="36" x2="38" y2="73"/><line x1="100" y1="36" x2="100" y2="73"/><line x1="100" y1="36" x2="162" y2="73"/>' +
    '<line x1="38" y1="73" x2="100" y2="112"/><line x1="100" y1="73" x2="100" y2="112"/><line x1="162" y1="73" x2="100" y2="112"/></g>' +
    '<g font-family="Arial,sans-serif" font-size="13" font-weight="800" text-anchor="middle">' +
    '<circle cx="100" cy="30" r="15" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><text x="100" y="35" fill="#1d4ed8">P1</text>' +
    '<circle cx="38" cy="73" r="15" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="38" y="78" fill="#b45309">P2</text>' +
    '<circle cx="100" cy="73" r="15" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="100" y="78" fill="#b45309">P3</text>' +
    '<circle cx="162" cy="73" r="15" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="162" y="78" fill="#b45309">P4</text>' +
    '<circle cx="100" cy="116" r="15" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="100" y="121" fill="#15803d">P5</text></g>',
    '0 0 200 146', 180);
  setSvg(['opt-yj9-35-B'],
    '<rect width="200" height="146" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>' +
    '<g stroke="#334155" stroke-width="2" fill="none">' +
    '<line x1="100" y1="42" x2="28" y2="104"/><line x1="100" y1="42" x2="76" y2="104"/><line x1="100" y1="42" x2="124" y2="104"/><line x1="100" y1="42" x2="172" y2="104"/></g>' +
    '<g font-family="Arial,sans-serif" font-size="13" font-weight="800" text-anchor="middle">' +
    '<circle cx="100" cy="36" r="15" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><text x="100" y="41" fill="#1d4ed8">P1</text>' +
    '<circle cx="28" cy="108" r="15" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="28" y="113" fill="#b45309">P2</text>' +
    '<circle cx="76" cy="108" r="15" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="76" y="113" fill="#b45309">P3</text>' +
    '<circle cx="124" cy="108" r="15" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="124" y="113" fill="#b45309">P4</text>' +
    '<circle cx="172" cy="108" r="15" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="172" y="113" fill="#b45309">P5</text></g>',
    '0 0 200 146', 180);
  setSvg(['opt-yj9-35-C'],
    '<rect width="200" height="146" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>' +
    '<g stroke="#334155" stroke-width="2" fill="none">' +
    '<line x1="100" y1="36" x2="100" y2="73"/><line x1="100" y1="73" x2="38" y2="112"/><line x1="100" y1="73" x2="100" y2="112"/><line x1="100" y1="73" x2="162" y2="112"/></g>' +
    '<g font-family="Arial,sans-serif" font-size="13" font-weight="800" text-anchor="middle">' +
    '<circle cx="100" cy="30" r="15" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><text x="100" y="35" fill="#1d4ed8">P1</text>' +
    '<circle cx="100" cy="73" r="15" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/><text x="100" y="78" fill="#4338ca">P2</text>' +
    '<circle cx="38" cy="116" r="15" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="38" y="121" fill="#b45309">P3</text>' +
    '<circle cx="100" cy="116" r="15" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="100" y="121" fill="#b45309">P4</text>' +
    '<circle cx="162" cy="116" r="15" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="162" y="121" fill="#b45309">P5</text></g>',
    '0 0 200 146', 180);
  setSvg(['opt-yj9-35-D'],
    '<rect width="200" height="146" rx="10" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>' +
    '<g stroke="#334155" stroke-width="2" fill="none">' +
    '<line x1="28" y1="42" x2="100" y2="104"/><line x1="76" y1="42" x2="100" y2="104"/><line x1="124" y1="42" x2="100" y2="104"/><line x1="172" y1="42" x2="100" y2="104"/></g>' +
    '<g font-family="Arial,sans-serif" font-size="13" font-weight="800" text-anchor="middle">' +
    '<circle cx="28" cy="36" r="15" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="28" y="41" fill="#b45309">P1</text>' +
    '<circle cx="76" cy="36" r="15" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="76" y="41" fill="#b45309">P2</text>' +
    '<circle cx="124" cy="36" r="15" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="124" y="41" fill="#b45309">P3</text>' +
    '<circle cx="172" cy="36" r="15" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="172" y="41" fill="#b45309">P4</text>' +
    '<circle cx="100" cy="110" r="15" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="100" y="115" fill="#15803d">P5</text></g>',
    '0 0 200 146', 180);

  // 2026.11 市中区九年级上册期中英语真题 (原卷无损 1200px 超清裁剪 7/7)
  setImg(['poster-9-sz-space'], 'assets/exams/eng9a-sz-mid-2026/poster_space.png', 'Space Farming Mini Book flowchart and 7 crops', 520);
  setImg(['ill-9-sz-tugofwar'], 'assets/exams/eng9a-sz-mid-2026/tugofwar.png', 'Group laziness effect comparison illustration', 300);
  setImg(['shizhong9-76'], 'assets/exams/eng9a-sz-mid-2026/q76.png', 'Boy studying English with computer', 250);
  setImg(['shizhong9-77'], 'assets/exams/eng9a-sz-mid-2026/q77.png', 'Mobile phone tap-to-pay terminal', 250);
  setImg(['shizhong9-78'], 'assets/exams/eng9a-sz-mid-2026/q78.png', 'Past taking bus vs now taking subway', 250);
  setImg(['shizhong9-79'], 'assets/exams/eng9a-sz-mid-2026/q79.png', 'Amanda looking up new words in a dictionary', 250);
  setImg(['shizhong9-80'], 'assets/exams/eng9a-sz-mid-2026/q80.png', 'Invention of the camera in 1839', 250);

  // 2026.04 历下区九年级二模英语真题 (原卷 1:1 1200px 超清 5/5，同步复用至二模情景汇编 em-lx-76..80)
  setImg(['lx_g9_m2_apr2026_q76', 'em-lx-76'], 'assets/exams/eng9b-lx-m2-apr2026/q76.png', 'A pair of winter gloves', 240);
  setImg(['lx_g9_m2_apr2026_q77', 'em-lx-77'], 'assets/exams/eng9b-lx-m2-apr2026/q77.png', 'A bouquet of flowers for Mom', 240);
  setImg(['lx_g9_m2_apr2026_q78', 'em-lx-78'], 'assets/exams/eng9b-lx-m2-apr2026/q78.png', 'Robot reading a storybook to children', 240);
  setImg(['lx_g9_m2_apr2026_q79', 'em-lx-79'], 'assets/exams/eng9b-lx-m2-apr2026/q79.png', 'Robot vacuum cleaner sweeping floor', 240);
  setImg(['lx_g9_m2_apr2026_q80', 'em-lx-80'], 'assets/exams/eng9b-lx-m2-apr2026/q80.png', 'Boy fixing his bicycle', 240);

  // 2026.11 槐荫区九年级上册期中英语真题 (原卷 300+DPI PDF 无损超清 10/10)
  setImg(['poster-9-hy-aed'], 'assets/exams/eng9a-hy-mid-2026/aed_poster.png', 'AED sticky pads instruction poster', 520);
  setImg(['opt-hy9-22-A'], 'assets/exams/eng9a-hy-mid-2026/q22_a.png', 'AED pads option A', 180);
  setImg(['opt-hy9-22-B'], 'assets/exams/eng9a-hy-mid-2026/q22_b.png', 'AED pads option B', 180);
  setImg(['opt-hy9-22-C'], 'assets/exams/eng9a-hy-mid-2026/q22_c.png', 'AED pads option C', 180);
  setImg(['opt-hy9-22-D'], 'assets/exams/eng9a-hy-mid-2026/q22_d.png', 'AED pads option D', 180);
  setImg(['huaiyin9-76'], 'assets/exams/eng9a-hy-mid-2026/q76.png', 'Students working in groups', 250);
  setImg(['huaiyin9-77'], 'assets/exams/eng9a-hy-mid-2026/q77.png', 'Taking notes and making mind maps', 250);
  setImg(['huaiyin9-78'], 'assets/exams/eng9a-hy-mid-2026/q78.png', 'Reading Shiji by Sima Qian', 250);
  setImg(['huaiyin9-79'], 'assets/exams/eng9a-hy-mid-2026/q79.png', 'Bare mountain before vs trees now', 250);
  setImg(['huaiyin9-80'], 'assets/exams/eng9a-hy-mid-2026/q80.png', 'Yuan Longping developing hybrid rice', 250);

  // 2026.05 商河县九年级二模英语真题 (原卷 1:1 超清 7/7，同步复用至二模情景汇编 em-sh-76..80)
  setImg(['eng9b_sh_mock2_2026_air_cannon'], 'assets/exams/eng9b-sh-m2-2026/air_cannon.png', 'Air Cannon schematic icon', 220);
  setImg(['eng9b_sh_mock2_2026_q22'], 'assets/exams/eng9b-sh-m2-2026/q22.png', 'Air Cannon 4-step making process', 520);
  setImg(['eng9b_sh_mock2_2026_q76', 'em-sh-76'], 'assets/exams/eng9b-sh-m2-2026/q76.png', 'A sweater', 240);
  setImg(['eng9b_sh_mock2_2026_q77', 'em-sh-77'], 'assets/exams/eng9b-sh-m2-2026/q77.png', 'Boy riding a bike to school', 240);
  setImg(['eng9b_sh_mock2_2026_q78', 'em-sh-78'], 'assets/exams/eng9b-sh-m2-2026/q78.png', 'Mary with long straight hair', 240);
  setImg(['eng9b_sh_mock2_2026_q79', 'em-sh-79'], 'assets/exams/eng9b-sh-m2-2026/q79.png', 'Sam running faster than Tom', 240);
  setImg(['eng9b_sh_mock2_2026_q80', 'em-sh-80'], 'assets/exams/eng9b-sh-m2-2026/q80.png', 'Girl playing the piano', 240);

  // 2026.01 章丘区七年级（上）期末英语真题 (原卷 400+DPI PDF 无损超清 6/6)
  setImg(['poster-7-zq-family'], 'assets/exams/eng7a-zq-fin-2026/poster_family.png', 'International Day of Families poster table', 540);
  setImg(['suyang7-67'], 'assets/exams/eng7a-zq-fin-2026/q67.png', 'Two geese', 240);
  setImg(['suyang7-68'], 'assets/exams/eng7a-zq-fin-2026/q68.png', 'Chinese traditional drum', 240);
  setImg(['suyang7-69'], 'assets/exams/eng7a-zq-fin-2026/q69.png', 'Boy playing tennis', 240);
  setImg(['suyang7-70'], 'assets/exams/eng7a-zq-fin-2026/q70.png', 'Boy sleeping at 9:00 PM', 240);
  setImg(['suyang7-71'], 'assets/exams/eng7a-zq-fin-2026/q71.png', 'Giant pandas in bamboo forest', 240);

  // 2026.05 济阳区九年级二模英语真题 (原卷 1:1 超清 8/8，含补回隐藏河道双图+诗词大赛思维导图，并复用至二模情景汇编 em-jy-76..80)
  setImg(['eng9b_jy_mock2_2026_q24'], 'assets/exams/eng9b-jy-m2-2026/q24.png', 'Mint oil making steps 1 to 4', 520);
  setImg(['eng9b_jy_mock2_2026_river'], 'assets/exams/eng9b-jy-m2-2026/river.png', 'River bends and Volvox algae illustrations', 460);
  setImg(['eng9b_jy_mock2_2026_q76', 'em-jy-76'], 'assets/exams/eng9b-jy-m2-2026/q76.png', 'A bowl of noodles', 240);
  setImg(['eng9b_jy_mock2_2026_q77', 'em-jy-77'], 'assets/exams/eng9b-jy-m2-2026/q77.png', 'Home service robot', 240);
  setImg(['eng9b_jy_mock2_2026_q78', 'em-jy-78'], 'assets/exams/eng9b-jy-m2-2026/q78.png', 'Ms. Gao teaching in classroom', 240);
  setImg(['eng9b_jy_mock2_2026_q79', 'em-jy-79'], 'assets/exams/eng9b-jy-m2-2026/q79.png', 'A scarf gift for mom', 240);
  setImg(['eng9b_jy_mock2_2026_q80', 'em-jy-80'], 'assets/exams/eng9b-jy-m2-2026/q80.png', 'Kitchen knife cutting fruit and vegetables', 240);
  setImg(['eng9b_jy_mock2_2026_q81_mindmap'], 'assets/exams/eng9b-jy-m2-2026/q81_mindmap.png', 'Chinese Poetry Competition mindmap', 520);

  // 2026.04 天桥区九年级一模英语真题 (原卷 1:1 超清 6/6，同步复用至一模情景汇编 ym-tq-76..80)
  setImg(['tq_g9_m1_apr2026_plastic'], 'assets/exams/eng9b-tq-m1-apr2026/plastic_cycle.png', 'What Is Plastic Pollution cycle diagram', 440);
  setImg(['tq_g9_m1_apr2026_q76', 'ym-tq-76'], 'assets/exams/eng9b-tq-m1-apr2026/q76.png', 'A bunch of bananas', 240);
  setImg(['tq_g9_m1_apr2026_q77', 'ym-tq-77'], 'assets/exams/eng9b-tq-m1-apr2026/q77.png', 'Tea Museum entrance', 240);
  setImg(['tq_g9_m1_apr2026_q78', 'ym-tq-78'], 'assets/exams/eng9b-tq-m1-apr2026/q78.png', 'Girl visiting her grandparents', 240);
  setImg(['tq_g9_m1_apr2026_q79', 'ym-tq-79'], 'assets/exams/eng9b-tq-m1-apr2026/q79.png', 'Puppy kept from 2024.4 to 2026.4', 240);
  setImg(['tq_g9_m1_apr2026_q80', 'ym-tq-80'], 'assets/exams/eng9b-tq-m1-apr2026/q80.png', 'Jinan Yellow River Bridge', 240);

  // 2026.11 市中区九年级期中物理真题 (原卷 300+DPI PDF 无损超清 26/26，含官方标准电路作图答案)
  setImg(['phy9-sz-2'], 'assets/exams/phy9a-sz-mid-2026/q2.png', '养生壶烧水白雾图示', 220);
  setImg(['phy9-sz-3'], 'assets/exams/phy9a-sz-mid-2026/q3.png', '物态变化甲乙丙吸放热循环图', 340);
  setImg(['phy9-sz-5'], 'assets/exams/phy9a-sz-mid-2026/q5.png', '中国空间站热风烘烤机实物图', 280);
  setImg(['phy9-sz-6'], 'assets/exams/phy9a-sz-mid-2026/q6.png', '电阻箱读数图示', 240);
  setImg(['phy9-sz-8'], 'assets/exams/phy9a-sz-mid-2026/q8.png', '第8题实物电路图', 280);
  setImg(['opt-phy9-8-A'], 'assets/exams/phy9a-sz-mid-2026/q8_a.png', '第8题选项A电路图', 165);
  setImg(['opt-phy9-8-B'], 'assets/exams/phy9a-sz-mid-2026/q8_b.png', '第8题选项B电路图', 165);
  setImg(['opt-phy9-8-C'], 'assets/exams/phy9a-sz-mid-2026/q8_c.png', '第8题选项C电路图', 165);
  setImg(['opt-phy9-8-D'], 'assets/exams/phy9a-sz-mid-2026/q8_d.png', '第8题选项D电路图', 165);
  setImg(['phy9-sz-9'], 'assets/exams/phy9a-sz-mid-2026/q9.png', '第9题串联电路与电压表指针偏转图', 420);
  setImg(['phy9-sz-10'], 'assets/exams/phy9a-sz-mid-2026/q10.png', '第10题光敏电阻报警电路与特性曲线', 420);
  setImg(['phy9-sz-13'], 'assets/exams/phy9a-sz-mid-2026/q13.png', '第13题课本插图甲乙丙丁', 540);
  setImg(['phy9-sz-14'], 'assets/exams/phy9a-sz-mid-2026/q14.png', '第14题简易调光台灯甲乙丙图', 540);
  setImg(['phy9-sz-15'], 'assets/exams/phy9a-sz-mid-2026/q15.png', '第15题水与另一种液体加热温度时间图像', 480);
  setImg(['phy9-sz-16'], 'assets/exams/phy9a-sz-mid-2026/q16.png', '第16题内燃机冲程示意图', 220);
  setImg(['phy9-sz-18'], 'assets/exams/phy9a-sz-mid-2026/q18.png', '第18题无线蓝牙耳机及收纳盒实物图', 240);
  setImg(['phy9-sz-19'], 'assets/exams/phy9a-sz-mid-2026/q19.png', '第19题酒精灯加热电炉丝实验电路图', 320);
  setImg(['phy9-sz-22'], 'assets/exams/phy9a-sz-mid-2026/q22.png', '第22题双加热煤炉示意图', 220);
  setImg(['phy9-sz-23'], 'assets/exams/phy9a-sz-mid-2026/q23.png', '第23题探究串联电路电压特点实物图', 320);
  setImg(['phy9-sz-24'], 'assets/exams/phy9a-sz-mid-2026/q24.png', '第24题并联电路及双电流表示数图', 420);
  setImg(['phy9-sz-25'], 'assets/exams/phy9a-sz-mid-2026/q25.png', '第25题探究镓熔化规律装置甲与温度图像乙', 480);
  setImg(['phy9-sz-26'], 'assets/exams/phy9a-sz-mid-2026/q26.png', '第26题水沸腾实验甲乙丙丁全图', 560);
  setImg(['phy9-sz-27'], 'assets/exams/phy9a-sz-mid-2026/q27.png', '第27题探究并联电路电流特点实物图', 340);
  setImg(['phy9-sz-ans20'], 'assets/exams/phy9a-sz-mid-2026/ans20.png', '第20题官方参考串联开关电路图', 260);
  setImg(['phy9-sz-ans21'], 'assets/exams/phy9a-sz-mid-2026/ans21.png', '第21题官方参考红绿灯并联电路图', 260);
  setImg(['phy9-sz-ans27'], 'assets/exams/phy9a-sz-mid-2026/ans27.png', '第27(2)题官方参考并联实物连线图', 320);

  // 2026.05 天桥区九年级二模英语真题 (原卷 1:1 超清 8/8，同步复用至二模情景汇编 em-tq-76..80)
  setImg(['tq_g9_m2_2026_sports_poster'], 'assets/exams/eng9b-tq-m2-2026/sports_poster.png', 'Enjoy Spring Enjoy Sports school poster', 520);
  setImg(['tq_g9_m2_2026_opera_masks'], 'assets/exams/eng9b-tq-m2-2026/opera_masks.png', 'Peking Opera masks Guan Yu Cao Cao Zhang Fei', 480);
  setImg(['tq_g9_m2_2026_q76', 'em-tq-76'], 'assets/exams/eng9b-tq-m2-2026/q76.png', 'A ping-pong bat', 240);
  setImg(['tq_g9_m2_2026_q77', 'em-tq-77'], 'assets/exams/eng9b-tq-m2-2026/q77.png', 'Toys store with giant teddy bear', 240);
  setImg(['tq_g9_m2_2026_q78', 'em-tq-78'], 'assets/exams/eng9b-tq-m2-2026/q78.png', 'Tom ice skating', 240);
  setImg(['tq_g9_m2_2026_q79', 'em-tq-79'], 'assets/exams/eng9b-tq-m2-2026/q79.png', 'Quancheng Park entrance', 240);
  setImg(['tq_g9_m2_2026_q80', 'em-tq-80'], 'assets/exams/eng9b-tq-m2-2026/q80.png', 'Galloping Horses painting by Xu Beihong', 240);
  setImg(['tq_g9_m2_2026_writing_wheel'], 'assets/exams/eng9b-tq-m2-2026/writing_wheel.png', 'Make it a good day 5-part circular mindmap', 420);

  // 2026.06 天桥区九年级三模英语真题 (原卷 1:1 超清 6/6，同步复用至三模情景汇编 sm-tq-76..80)
  setImg(['eng9b_tq_mock3_2026_bird'], 'assets/exams/eng9b-tq-m3-2026/bird_care.png', 'Taking Care of a Bird anatomy and needs chart', 540);
  setImg(['eng9b_tq_mock3_2026_q76', 'sm-tq-76'], 'assets/exams/eng9b-tq-m3-2026/q76.png', 'Girl eating ice cream in summer', 240);
  setImg(['eng9b_tq_mock3_2026_q77', 'sm-tq-77'], 'assets/exams/eng9b-tq-m3-2026/q77.png', 'Engineer holding blueprints at construction site', 240);
  setImg(['eng9b_tq_mock3_2026_q78', 'sm-tq-78'], 'assets/exams/eng9b-tq-m3-2026/q78.png', 'Family making zongzi for Dragon Boat Festival', 240);
  setImg(['eng9b_tq_mock3_2026_q79', 'sm-tq-79'], 'assets/exams/eng9b-tq-m3-2026/q79.png', 'China largest lakes comparison map Qinghai Lake 4340', 240);
  setImg(['eng9b_tq_mock3_2026_q80', 'sm-tq-80'], 'assets/exams/eng9b-tq-m3-2026/q80.png', 'House with big tree planted 15 years ago', 240);

  // 2026.04 章丘区九年级一模英语真题 (原卷 1:1 超清 8/8，同步复用至一模情景汇编 ym-zq-76..80)
  setImg(['eng9b_zq26_q35'], 'assets/exams/eng9b-zq-m1-apr2026/q35_structure.png', 'Paragraph structure options A B C D (P1-P4)', 560);
  setImg(['eng9b_zq26_bridge'], 'assets/exams/eng9b-zq-m1-apr2026/bridge.png', 'Lingering Snow of the Broken Bridge (断桥残雪)', 420);
  setImg(['eng9b_zq26_q76', 'ym-zq-76'], 'assets/exams/eng9b-zq-m1-apr2026/q76.png', 'Two pairs of socks', 240);
  setImg(['eng9b_zq26_q77', 'ym-zq-77'], 'assets/exams/eng9b-zq-m1-apr2026/q77.png', 'Mom cooking in the kitchen', 240);
  setImg(['eng9b_zq26_q78', 'ym-zq-78'], 'assets/exams/eng9b-zq-m1-apr2026/q78.png', 'Boy wearing glasses', 240);
  setImg(['eng9b_zq26_q79', 'ym-zq-79'], 'assets/exams/eng9b-zq-m1-apr2026/q79.png', 'An app icon', 240);
  setImg(['eng9b_zq26_q80', 'ym-zq-80'], 'assets/exams/eng9b-zq-m1-apr2026/q80.png', 'Scarf with stars and hearts', 240);
  setImg(['eng9b_zq26_mindmap'], 'assets/exams/eng9b-zq-m1-apr2026/q81_mindmap.png', 'Teenage Problems bilingual mindmap', 520);

  // 2026.04 市中区九年级中考一模英语真题 (原卷 1:1 超清 10/10，同步复用至一模情景汇编 ym-sz-76..80)
  setImg(['g9-sz-ym1-train'], 'assets/exams/eng9b-sz-ym1-2026/train.png', 'Friendly Shandong Qilu No. 1 tourist train', 340);
  setImg(['g9-sz-ym1-q26-a'], 'assets/exams/eng9b-sz-ym1-2026/q26_a.png', 'Emoji A happy smiling face', 140);
  setImg(['g9-sz-ym1-q26-b'], 'assets/exams/eng9b-sz-ym1-2026/q26_b.png', 'Emoji B angry furrowed face', 140);
  setImg(['g9-sz-ym1-q26-c'], 'assets/exams/eng9b-sz-ym1-2026/q26_c.png', 'Emoji C sad droopy face', 140);
  setImg(['g9-sz-ym1-q26-d'], 'assets/exams/eng9b-sz-ym1-2026/q26_d.png', 'Emoji D shocked open-mouth face', 140);
  setImg(['g9-sz-ym1-q76', 'ym-sz-76'], 'assets/exams/eng9b-sz-ym1-2026/q76.png', 'Weather forecast table THU FRI SAT SUN', 240);
  setImg(['g9-sz-ym1-q77', 'ym-sz-77'], 'assets/exams/eng9b-sz-ym1-2026/q77.png', 'Robot sweeping the floor', 240);
  setImg(['g9-sz-ym1-q78', 'ym-sz-78'], 'assets/exams/eng9b-sz-ym1-2026/q78.png', 'Taopiaopiao movie ticket 19:30 Hall 2', 240);
  setImg(['g9-sz-ym1-q79', 'ym-sz-79'], 'assets/exams/eng9b-sz-ym1-2026/q79.png', 'Open refrigerator full of food', 240);
  setImg(['g9-sz-ym1-q80', 'ym-sz-80'], 'assets/exams/eng9b-sz-ym1-2026/q80.png', 'Putting passport into handbag', 240);

  // 2026.05 章丘区九年级二模英语真题 (原卷 1:1 超清 6/6，同步复用至二模情景汇编 em-zq-76..80)
  setImg(['eng9b_zq_m2_openclaw'], 'assets/exams/eng9b-zq-m2-2026/openclaw.png', 'OpenClaw red lobster AI logo', 340);
  setImg(['eng9b_zq_m2_q76', 'em-zq-76'], 'assets/exams/eng9b-zq-m2-2026/q76.png', 'Carrots photo', 240);
  setImg(['eng9b_zq_m2_q77', 'em-zq-77'], 'assets/exams/eng9b-zq-m2-2026/q77.png', 'Rainy clouds and raindrops', 240);
  setImg(['eng9b_zq_m2_q78', 'em-zq-78'], 'assets/exams/eng9b-zq-m2-2026/q78.png', 'Xueye Lake scenic photo (雪野湖)', 240);
  setImg(['eng9b_zq_m2_q79', 'em-zq-79'], 'assets/exams/eng9b-zq-m2-2026/q79.png', 'Tom and mom hanging a photo on the wall', 240);
  setImg(['eng9b_zq_m2_q80', 'em-zq-80'], 'assets/exams/eng9b-zq-m2-2026/q80.png', 'Hands protecting the earth', 240);

  // 2026.05 历下区九年级二模（三模）英语真题 (原卷 1:1 超清 6/6，同步复用至三模情景汇编 sm-lx-76..80)
  setImg(['eng9b_lx_mock2_2026_bookmark'], 'assets/exams/eng9b-lx-m2-2026/bookmark.png', 'DIY dried flower bookmark illustration', 260);
  setImg(['eng9b_lx_mock2_2026_q76', 'sm-lx-76'], 'assets/exams/eng9b-lx-m2-2026/q76.png', 'Books on the sofa', 240);
  setImg(['eng9b_lx_mock2_2026_q77', 'sm-lx-77'], 'assets/exams/eng9b-lx-m2-2026/q77.png', 'Hand turning off a light switch', 240);
  setImg(['eng9b_lx_mock2_2026_q78', 'sm-lx-78'], 'assets/exams/eng9b-lx-m2-2026/q78.png', 'Dave flying a plane as a pilot', 240);
  setImg(['eng9b_lx_mock2_2026_q79', 'sm-lx-79'], 'assets/exams/eng9b-lx-m2-2026/q79.png', 'Lin Hui playing the violin', 240);
  setImg(['eng9b_lx_mock2_2026_q80', 'sm-lx-80'], 'assets/exams/eng9b-lx-m2-2026/q80.png', 'Boy knocking on the office door', 240);

  // 2025.05 历城区九年级二模英语真题 (原卷 1:1 超清 5/5；其中 Q77/79/80 同步复用于冲刺模拟二 cc2-77/79/80)
  setImg(['eng9b_lc25_q76'], 'assets/exams/eng9b-lc-m2-2025/q76.png', 'Two snakes in the forest under the trees', 240);
  setImg(['eng9b_lc25_q77', 'cc2-77'], 'assets/exams/eng9b-lc-m2-2025/q77.png', 'CCTV evening news broadcast anchors', 240);
  setImg(['eng9b_lc25_q78'], 'assets/exams/eng9b-lc-m2-2025/q78.png', 'A bowl of noodles', 240);
  setImg(['eng9b_lc25_q79', 'cc2-79'], 'assets/exams/eng9b-lc-m2-2025/q79.png', 'Boy with science book, lightbulb and test tubes', 240);
  setImg(['eng9b_lc25_q80', 'cc2-80'], 'assets/exams/eng9b-lc-m2-2025/q80.png', 'Carla with long hair and sunglasses', 240);

  // 2026.06 历城区七年级下册期末英语真题 (原卷 1:1 印刷级超清 2/2)
  setImg(['eng7b_lc_fin_2026_poster'], 'assets/exams/eng7b-lc-fin-2026/poster.png', 'STAY FIT Star Activity Centre summer lessons poster', 540);
  setImg(['eng7b_lc_fin_2026_dog'], 'assets/exams/eng7b-lc-fin-2026/dog.png', 'Blind man walking with guide dog', 260);

  // 2026.06 高新区七年级下册期末英语真题 (原卷 1:1 超清 6/6)
  setImg(['eng7b_gx_fin_2026_struct'], 'assets/exams/eng7b-gx-fin-2026/q39_struct.png', 'Passage structure options A B C D (paragraphs 1-5)', 560);
  setImg(['eng7b_gx_fin_2026_q76'], 'assets/exams/eng7b-gx-fin-2026/q76.png', 'Tom riding a bike', 240);
  setImg(['eng7b_gx_fin_2026_q77'], 'assets/exams/eng7b-gx-fin-2026/q77.png', 'Boy playing basketball', 240);
  setImg(['eng7b_gx_fin_2026_q78'], 'assets/exams/eng7b-gx-fin-2026/q78.png', 'Sunny and hot weather with thermometer', 240);
  setImg(['eng7b_gx_fin_2026_q79'], 'assets/exams/eng7b-gx-fin-2026/q79.png', 'Sam flying a kite', 240);
  setImg(['eng7b_gx_fin_2026_q80'], 'assets/exams/eng7b-gx-fin-2026/q80.png', 'Little Women book cover', 240);

  // 2026.06 市中区七年级下册期末英语真题 (原卷 1:1 超清 7/7，含补回隐藏填字游戏图 crossword.png)
  setImg(['eng7b_sz_fin_2026_qr'], 'assets/exams/eng7b-sz-fin-2026/qr_chart.png', 'Chart I Use QR codes to order and pay', 480);
  setImg(['eng7b_sz_fin_2026_crossword'], 'assets/exams/eng7b-sz-fin-2026/crossword.png', 'Crossword puzzle Q61-Q65', 520);
  setImg(['eng7b_sz_fin_2026_q76'], 'assets/exams/eng7b-sz-fin-2026/q76.png', 'Tony washing the dishes', 240);
  setImg(['eng7b_sz_fin_2026_q77'], 'assets/exams/eng7b-sz-fin-2026/q77.png', 'Smiling bright sun', 240);
  setImg(['eng7b_sz_fin_2026_q78'], 'assets/exams/eng7b-sz-fin-2026/q78.png', 'Science Museum building', 240);
  setImg(['eng7b_sz_fin_2026_q79'], 'assets/exams/eng7b-sz-fin-2026/q79.png', 'No mobile phones sign', 240);
  setImg(['eng7b_sz_fin_2026_q80'], 'assets/exams/eng7b-sz-fin-2026/q80.png', 'Alice jumping rope', 240);

  // 2026.06 天桥区七年级下册期末英语真题 (原卷 1:1 超清 6/6)
  setImg(['eng7b_tq_fin_2026_zoo'], 'assets/exams/eng7b-tq-fin-2026/zoo_poster.png', 'Jinan Zoo map and visitor information table', 540);
  setImg(['eng7b_tq_fin_2026_q76'], 'assets/exams/eng7b-tq-fin-2026/q76.png', 'Three wolves', 240);
  setImg(['eng7b_tq_fin_2026_q77'], 'assets/exams/eng7b-tq-fin-2026/q77.png', 'No Parking road sign', 240);
  setImg(['eng7b_tq_fin_2026_q78'], 'assets/exams/eng7b-tq-fin-2026/q78.png', 'Weather forecast Jinan and Weihai', 240);
  setImg(['eng7b_tq_fin_2026_q79'], 'assets/exams/eng7b-tq-fin-2026/q79.png', 'Anne washing dishes in the kitchen', 240);
  setImg(['eng7b_tq_fin_2026_q80'], 'assets/exams/eng7b-tq-fin-2026/q80.png', 'Science Museum building', 240);

  // 2026.04 槐荫区七年级下册期中英语真题 (原卷 1:1 超清 9/9)
  setImg(['eng7b_hy_mid_2026_rainbow'], 'assets/exams/eng7b-hy-mid-2026/rainbow_poster.png', 'Lets Eat a Rainbow activity poster', 540);
  setImg(['eng7b_hy_mid_2026_signs'], 'assets/exams/eng7b-hy-mid-2026/signs_grid.png', 'Reading B English signs reference (Sign 1 to Sign 9)', 560);
  setImg(['eng7b_hy_mid_2026_q31'], 'assets/exams/eng7b-hy-mid-2026/q31_signs.png', 'Q31 sign options A B C D', 500);
  setImg(['eng7b_hy_mid_2026_q32'], 'assets/exams/eng7b-hy-mid-2026/q32_struct.png', 'Q32 passage structure options A B C D', 560);
  setImg(['eng7b_hy_mid_2026_q72'], 'assets/exams/eng7b-hy-mid-2026/q72.png', 'Two wolves with cross mark', 240);
  setImg(['eng7b_hy_mid_2026_q73'], 'assets/exams/eng7b-hy-mid-2026/q73.png', 'No feeding birds sign', 240);
  setImg(['eng7b_hy_mid_2026_q74'], 'assets/exams/eng7b-hy-mid-2026/q74.png', 'Steve playing baseball', 240);
  setImg(['eng7b_hy_mid_2026_q75'], 'assets/exams/eng7b-hy-mid-2026/q75.png', 'Noodles checked and dumplings', 240);
  setImg(['eng7b_hy_mid_2026_q76'], 'assets/exams/eng7b-hy-mid-2026/q76.png', 'Jenny exercising with exercise app', 240);

  // 2025.11 市中区七年级上学期期中英语试题 (原卷 1:1 全彩超清 5/5，含补回隐藏阅读 B 问卷图 & 阅读 C 侦探线索卡)
  setImg(['eng7a_sz25_map'], 'assets/exams/eng7a-sz-mid-2025/school_map.png', 'Full-color School Map with four-way direction arrows', 560);
  setImg(['eng7a_sz25_fred'], 'assets/exams/eng7a-sz-mid-2025/fred_smith.png', 'Questionnaire of Fred Smith', 540);
  setImg(['eng7a_sz25_clues'], 'assets/exams/eng7a-sz-mid-2025/clue_cards.png', 'Detective Story Clue Card 1 and Clue Card 2', 540);
  setImg(['eng7a_sz25_match'], 'assets/exams/eng7a-sz-mid-2025/match_ae.png', 'Farm animals and vegetables pictures A to E', 560);
  setImg(['eng7a_sz25_diff'], 'assets/exams/eng7a-sz-mid-2025/find_diff.png', 'The Introduction of Helen and Peter Find the Differences Picture 1 and 2', 560);

  // 2025.11 历下区七年级上册期中英语真题 (原卷 1:1 超清 8/8，含补回隐藏 Q61 论坛回帖框配图)
  setImg(['eng7a_lx_mid_2025_invite'], 'assets/exams/eng7a-lx-mid-2025/invite.png', 'Kates 12th Birthday Invitation Card', 540);
  setImg(['eng7a_lx_mid_2025_q19'], 'assets/exams/eng7a-lx-mid-2025/q19_struct.png', 'Q19 passage structure options A B C D (paragraphs 1-5)', 560);
  setImg(['eng7a_lx_mid_2025_q56'], 'assets/exams/eng7a-lx-mid-2025/q56.png', 'Acoustic guitar', 240);
  setImg(['eng7a_lx_mid_2025_q57'], 'assets/exams/eng7a-lx-mid-2025/q57.png', 'Classroom door Class 2 Grade 7', 240);
  setImg(['eng7a_lx_mid_2025_q58'], 'assets/exams/eng7a-lx-mid-2025/q58.png', 'Two fishing rods', 240);
  setImg(['eng7a_lx_mid_2025_q59'], 'assets/exams/eng7a-lx-mid-2025/q59.png', 'Peter playing tennis', 240);
  setImg(['eng7a_lx_mid_2025_q60'], 'assets/exams/eng7a-lx-mid-2025/q60.png', 'School campus map with sports field, gym, teaching building and art hall', 280);
  setImg(['eng7a_lx_mid_2025_q61_forum'], 'assets/exams/eng7a-lx-mid-2025/q61_forum.png', 'Forum reply card RE: Tom-Making new friends', 520);

  // 2025.11 天桥区七年级上册期中英语真题 (原卷 1:1 全彩超清 8/8)
  setImg(['eng7a_tq_mid_2025_card'], 'assets/exams/eng7a-tq-mid-2025/card.png', 'Dave Whites Information Card', 540);
  setImg(['eng7a_tq_mid_2025_q3'], 'assets/exams/eng7a-tq-mid-2025/q3_hobbies.png', 'Q3 hobby options A B C D', 500);
  setImg(['eng7a_tq_mid_2025_q9'], 'assets/exams/eng7a-tq-mid-2025/q9_struct.png', 'Q9 passage structure options A B C D (paragraphs 1-4)', 560);
  setImg(['eng7a_tq_mid_2025_q56'], 'assets/exams/eng7a-tq-mid-2025/q56.png', 'Yellow book on the desk', 240);
  setImg(['eng7a_tq_mid_2025_q57'], 'assets/exams/eng7a-tq-mid-2025/q57.png', 'Fresh carrots', 240);
  setImg(['eng7a_tq_mid_2025_q58'], 'assets/exams/eng7a-tq-mid-2025/q58.png', 'Girl Linda Smith', 240);
  setImg(['eng7a_tq_mid_2025_q59'], 'assets/exams/eng7a-tq-mid-2025/q59.png', 'Teacher Ms Gao', 240);
  setImg(['eng7a_tq_mid_2025_q60'], 'assets/exams/eng7a-tq-mid-2025/q60.png', 'Girl cousin (表姐)', 240);

  // 2026.11 历下区七年级上学期期中英语真题 (原卷 1:1 超清 7/7)
  setImg(['g7-lx-citypark'], 'assets/exams/eng7a-lx-mid-2026/city_park_poster.png', 'City Park Activity Centre poster table', 560);
  setImg(['g7-lx-q76'], 'assets/exams/eng7a-lx-mid-2026/q76.png', 'Black baseball cap', 240);
  setImg(['g7-lx-q77'], 'assets/exams/eng7a-lx-mid-2026/q77.png', 'Girl playing the piano', 240);
  setImg(['g7-lx-q78'], 'assets/exams/eng7a-lx-mid-2026/q78.png', 'Four sheep on the farm', 240);
  setImg(['g7-lx-q79'], 'assets/exams/eng7a-lx-mid-2026/q79.png', 'Two ping-pong bats', 240);
  setImg(['g7-lx-q80'], 'assets/exams/eng7a-lx-mid-2026/q80.png', 'Campus layout Library Teaching Building Sports Field', 260);
  setImg(['g7-lx-mindmap'], 'assets/exams/eng7a-lx-mid-2026/q81_mindmap.png', 'Li Hua writing mindmap', 540);

  // 2026.11 高新区七年级上学期期中英语真题 (原卷 1:1 超清 14/14，含补回 Family Fun Day 海报)
  setImg(['g7-gx-familyfun'], 'assets/exams/eng7a-gx-mid-2026/family_fun_poster.png', 'Family Fun Day activity poster', 560);
  setImg(['g7-gx-q26-a'], 'assets/exams/eng7a-gx-mid-2026/q26_a.png', 'House option A', 260);
  setImg(['g7-gx-q26-b'], 'assets/exams/eng7a-gx-mid-2026/q26_b.png', 'House option B', 260);
  setImg(['g7-gx-q26-c'], 'assets/exams/eng7a-gx-mid-2026/q26_c.png', 'House option C', 260);
  setImg(['g7-gx-q26-d'], 'assets/exams/eng7a-gx-mid-2026/q26_d.png', 'House option D', 260);
  setImg(['g7-gx-q34-a'], 'assets/exams/eng7a-gx-mid-2026/q34_a.png', 'Structure diagram A', 240);
  setImg(['g7-gx-q34-b'], 'assets/exams/eng7a-gx-mid-2026/q34_b.png', 'Structure diagram B', 240);
  setImg(['g7-gx-q34-c'], 'assets/exams/eng7a-gx-mid-2026/q34_c.png', 'Structure diagram C', 240);
  setImg(['g7-gx-q34-d'], 'assets/exams/eng7a-gx-mid-2026/q34_d.png', 'Structure diagram D', 240);
  setImg(['g7-gx-q76'], 'assets/exams/eng7a-gx-mid-2026/q76.png', 'Class 3 Grade 7 classroom plaque', 250);
  setImg(['g7-gx-q77'], 'assets/exams/eng7a-gx-mid-2026/q77.png', 'Boy playing Chinese chess with grandfather', 250);
  setImg(['g7-gx-q78'], 'assets/exams/eng7a-gx-mid-2026/q78.png', 'Classroom with blackboard and bookcase', 250);
  setImg(['g7-gx-q79'], 'assets/exams/eng7a-gx-mid-2026/q79.png', 'Campus gym behind the art building', 250);
  setImg(['g7-gx-q80'], 'assets/exams/eng7a-gx-mid-2026/q80.png', 'Students doing morning exercises', 250);

  // 2025.01 济南市七年级上学期期末统考英语试题 (原卷 1:1 全彩超清 6/6，含补回 Q72 周一课程表)
  setImg(['eng7a_jn25_q47'], 'assets/exams/eng7a-jn-fin-2025/q67_noodles.png', 'Bowl of birthday noodles with chopsticks', 240);
  setImg(['eng7a_jn25_q48'], 'assets/exams/eng7a-jn-fin-2025/q68_linda_guitar.png', 'Linda playing the guitar', 220);
  setImg(['eng7a_jn25_q49'], 'assets/exams/eng7a-jn-fin-2025/q69_glasses.png', 'Pair of round blue glasses', 240);
  setImg(['eng7a_jn25_q50'], 'assets/exams/eng7a-jn-fin-2025/q70_sportsfield.png', 'Sports field across from the library', 260);
  setImg(['eng7a_jn25_q51'], 'assets/exams/eng7a-jn-fin-2025/q71_familytree.png', 'Family tree of John Anna Tom Mary Fred Jim Peter', 320);
  setImg(['eng7a_jn25_q52_timetable'], 'assets/exams/eng7a-jn-fin-2025/q72_timetable.png', 'Monday class and activity schedule table', 540);

  // 2026.09 高新区东城逸家九年级上学期月考英语真题 (1:1 超清海报 + 已有高精彩图 Q76-80 共 6/6)
  setImg(['eng9a_dcyj_2026_poster'], 'assets/exams/eng9a-dcyj-2026/poster.png', 'Chinese Culture Lessons 4-card poster', 560);
  setImg(['eng9a_dcyj_2026_q76'], 'assets/exams/eng9a-dcyj-2026/q76.jpg', 'Student keeping a diary', 250);
  setImg(['eng9a_dcyj_2026_q77'], 'assets/exams/eng9a-dcyj-2026/q77.jpg', 'Xinhua Bookstore building', 250);
  setImg(['eng9a_dcyj_2026_q78'], 'assets/exams/eng9a-dcyj-2026/q78.jpg', 'Yuan Longping in rice field', 250);
  setImg(['eng9a_dcyj_2026_q79'], 'assets/exams/eng9a-dcyj-2026/q79.jpg', 'Past riding bike vs now taking subway', 260);
  setImg(['eng9a_dcyj_2026_q80'], 'assets/exams/eng9a-dcyj-2026/q80.jpg', 'Mother handing shopping list to boy', 250);

  // 2026.01 天桥区九年级上学期期末英语试题 (1:1 超清矢量海报 + 原卷 1:1 精裁 Q76-80 共 6/6)
  setImg(['eng9a_tq26_play'], 'assets/exams/eng9a-tq-fin-2026/play.png', 'THE SCHOOL PLAY Critters on Ice poster', 560);
  setImg(['eng9a_tq26_q76'], 'assets/exams/eng9a-tq-fin-2026/q76.png', 'Girl holding hamburger under BURGER sign', 250);
  setImg(['eng9a_tq26_q77'], 'assets/exams/eng9a-tq-fin-2026/q77.png', 'Pair of 3D glasses', 250);
  setImg(['eng9a_tq26_q78'], 'assets/exams/eng9a-tq-fin-2026/q78.png', 'Smiling toy car', 250);
  setImg(['eng9a_tq26_q79'], 'assets/exams/eng9a-tq-fin-2026/q79.png', 'Girl wearing a party dress', 250);
  setImg(['eng9a_tq26_q80'], 'assets/exams/eng9a-tq-fin-2026/q80.png', 'Paper recycling box 回收纸张', 250);

  // 2026.11 槐荫区七年级上学期期中英语真题 (1:1 超清原图 8/8：Reading A 表格 + 福仔柯基警犬 + 古代游戏三联卷轴 + Q76-80)
  setImg(['g7-hy-reada'], 'assets/exams/eng7a-hy-mid-2026/reading_a_table.png', 'Wang Tao and Mary Gates friend info table', 560);
  setImg(['g7-hy-corgi'], 'assets/exams/eng7a-hy-mid-2026/corgi.png', 'Fu Zai China first corgi police dog', 300);
  setImg(['g7-hy-scroll'], 'assets/exams/eng7a-hy-mid-2026/scroll.png', 'Ancient Chinese games scroll touhu cuju chuiwan', 560);
  setImg(['g7-hy-q76'], 'assets/exams/eng7a-hy-mid-2026/q76.png', 'A carrot', 240);
  setImg(['g7-hy-q77'], 'assets/exams/eng7a-hy-mid-2026/q77.png', 'An acoustic guitar', 240);
  setImg(['g7-hy-q78'], 'assets/exams/eng7a-hy-mid-2026/q78.png', 'Girl Lucy', 240);
  setImg(['g7-hy-q79'], 'assets/exams/eng7a-hy-mid-2026/q79.png', 'Two boys playing ping-pong', 250);
  setImg(['g7-hy-q80'], 'assets/exams/eng7a-hy-mid-2026/q80.png', 'Family tree dad mum me Sally', 260);

  // 2026.11 市中区七年级上学期期中英语真题 (1:1 超清原图 24/24：School Day + Q27 + 蛋挞 + Q31 + 问卷 + 教室表 + Q36 + 图文匹配5图 + 0531徽标 + 卧室图 + Q76-80)
  setImg(['g7-sz-schoolday'], 'assets/exams/eng7a-sz-mid-2026/schoolday_banner.png', 'Take Your Family to School Day 2026 banner', 560);
  setImg(['g7-sz-q27-a'], 'assets/exams/eng7a-sz-mid-2026/q27_a.png', 'Q27 option A', 220);
  setImg(['g7-sz-q27-b'], 'assets/exams/eng7a-sz-mid-2026/q27_b.png', 'Q27 option B', 220);
  setImg(['g7-sz-q27-c'], 'assets/exams/eng7a-sz-mid-2026/q27_c.png', 'Q27 option C', 220);
  setImg(['g7-sz-q27-d'], 'assets/exams/eng7a-sz-mid-2026/q27_d.png', 'Q27 option D', 220);
  setImg(['g7-sz-eggtart'], 'assets/exams/eng7a-sz-mid-2026/eggtart.png', '60cm long egg tart illustration', 420);
  setImg(['g7-sz-q31-a'], 'assets/exams/eng7a-sz-mid-2026/q31_a.png', 'Q31 attitude option A', 220);
  setImg(['g7-sz-q31-b'], 'assets/exams/eng7a-sz-mid-2026/q31_b.png', 'Q31 attitude option B', 220);
  setImg(['g7-sz-q31-c'], 'assets/exams/eng7a-sz-mid-2026/q31_c.png', 'Q31 attitude option C', 220);
  setImg(['g7-sz-q31-d'], 'assets/exams/eng7a-sz-mid-2026/q31_d.png', 'Q31 attitude option D', 220);
  setImg(['g7-sz-questionnaire'], 'assets/exams/eng7a-sz-mid-2026/questionnaire.png', 'Family computer usage questionnaire table', 560);
  setImg(['g7-sz-classroom'], 'assets/exams/eng7a-sz-mid-2026/classroom_table.png', 'Class 3 classroom four treasures table', 560);
  setImg(['g7-sz-q36-a'], 'assets/exams/eng7a-sz-mid-2026/q36_a.png', 'Q36 option A books', 220);
  setImg(['g7-sz-q36-b'], 'assets/exams/eng7a-sz-mid-2026/q36_b.png', 'Q36 option B T-shirt', 220);
  setImg(['g7-sz-q36-c'], 'assets/exams/eng7a-sz-mid-2026/q36_c.png', 'Q36 option C sandwich', 220);
  setImg(['g7-sz-q36-d'], 'assets/exams/eng7a-sz-mid-2026/q36_d.png', 'Q36 option D backpack', 220);
  setImg(['g7-sz-match5'], 'assets/exams/eng7a-sz-mid-2026/match5_grid.png', 'Five matching pictures A B C D E', 560);
  setImg(['g7-sz-0531'], 'assets/exams/eng7a-sz-mid-2026/0531_logo.png', '0531 Youth Made logo', 340);
  setImg(['g7-sz-bedroom'], 'assets/exams/eng7a-sz-mid-2026/bedroom.png', 'Harry Potter bedroom picture', 540);
  setImg(['g7-sz-q76'], 'assets/exams/eng7a-sz-mid-2026/q76.png', 'Situational Q76 illustration', 240);
  setImg(['g7-sz-q77'], 'assets/exams/eng7a-sz-mid-2026/q77.png', 'Situational Q77 illustration', 240);
  setImg(['g7-sz-q78'], 'assets/exams/eng7a-sz-mid-2026/q78.png', 'Situational Q78 illustration', 240);
  setImg(['g7-sz-q79'], 'assets/exams/eng7a-sz-mid-2026/q79.png', 'Situational Q79 illustration', 240);
  setImg(['g7-sz-q80'], 'assets/exams/eng7a-sz-mid-2026/q80.png', 'Situational Q80 illustration', 240);

  // T1 收官：2026 济南中考 + 各区一模/二模/冲刺情景运用全集补齐剩余 42/42 超清原图（257/257 100% 闭环）
  setImg(['ym-lc-76'], 'assets/exams/eng9-zk26/ym_lc_76.png', 'Boy Tom with stomachache', 240);
  setImg(['ym-lc-77'], 'assets/exams/eng9-zk26/ym_lc_77.png', 'Child playing happily in rain', 240);
  setImg(['ym-lc-78'], 'assets/exams/eng9-zk26/ym_lc_78.png', 'Soccer ball', 240);
  setImg(['ym-lc-79'], 'assets/exams/eng9-zk26/ym_lc_79.png', 'Geography globe', 240);
  setImg(['ym-lc-80'], 'assets/exams/eng9-zk26/ym_lc_80.png', 'The Great Wall', 240);
  setImg(['ym-gx-76'], 'assets/exams/eng9-zk26/ym_gx_76.png', 'An umbrella', 240);
  setImg(['ym-gx-77'], 'assets/exams/eng9-zk26/ym_gx_77.png', 'Girl flying a kite', 240);
  setImg(['ym-gx-78'], 'assets/exams/eng9-zk26/ym_gx_78.png', 'Cute koala on tree branch', 240);
  setImg(['ym-gx-79'], 'assets/exams/eng9-zk26/ym_gx_79.png', 'Girl Lily playing the violin', 240);
  setImg(['ym-gx-80'], 'assets/exams/eng9-zk26/ym_gx_80.png', 'Amusement park 游乐园', 250);
  setImg(['ym-py-76'], 'assets/exams/eng9-zk26/ym_py_76.png', 'Girl holding cheek with toothache', 240);
  setImg(['ym-py-77'], 'assets/exams/eng9-zk26/ym_py_77.png', 'Cotton shirt with cotton bolls', 240);
  setImg(['ym-py-78'], 'assets/exams/eng9-zk26/ym_py_78.png', 'Girl waiting for bus in rainstorm', 260);
  setImg(['ym-py-79'], 'assets/exams/eng9-zk26/ym_py_79.png', 'Plane flying over Changsha 长沙', 260);
  setImg(['ym-py-80'], 'assets/exams/eng9-zk26/ym_py_80.png', 'Setting off firecrackers for Spring Festival', 250);
  setImg(['ym-sh-76'], 'assets/exams/eng9-zk26/ym_sh_76.png', 'Boy watching movie in cinema', 250);
  setImg(['ym-sh-77'], 'assets/exams/eng9-zk26/ym_sh_77.png', 'Boy Binbin wearing school uniform 校服', 240);
  setImg(['ym-sh-78'], 'assets/exams/eng9-zk26/ym_sh_78.png', 'Father washing a car', 250);
  setImg(['ym-sh-79'], 'assets/exams/eng9-zk26/ym_sh_79.png', 'Boy talking on the phone', 240);
  setImg(['ym-sh-80'], 'assets/exams/eng9-zk26/ym_sh_80.png', 'Man mowing grass in park yesterday 昨天', 250);
  setImg(['em-sz-76'], 'assets/exams/eng9-zk26/em_sz_76.png', 'A wallet purse', 250);
  setImg(['em-sz-77'], 'assets/exams/eng9-zk26/em_sz_77.png', 'Cute giant panda eating bamboo', 240);
  setImg(['em-sz-78'], 'assets/exams/eng9-zk26/em_sz_78.png', 'Happy student holding 138 score exam paper', 260);
  setImg(['em-sz-79'], 'assets/exams/eng9-zk26/em_sz_79.png', 'An open book', 250);
  setImg(['em-sz-80'], 'assets/exams/eng9-zk26/em_sz_80.png', 'Transit route map Thousand Buddha Mountain to Shandong Museum', 260);
  setImg(['em-cq-76'], 'assets/exams/eng9-zk26/em_cq_76.png', 'Clock showing 7:00', 240);
  setImg(['em-cq-77'], 'assets/exams/eng9-zk26/em_cq_77.png', 'Children planting trees together', 260);
  setImg(['em-cq-78'], 'assets/exams/eng9-zk26/em_cq_78.png', 'Happy Mothers Day mother hugging child', 250);
  setImg(['em-cq-79'], 'assets/exams/eng9-zk26/em_cq_79.png', 'Boy Eric in bed with a fever', 260);
  setImg(['em-cq-80'], 'assets/exams/eng9-zk26/em_cq_80.png', '100% cotton shirt', 240);
  setImg(['cc1-76'], 'assets/exams/eng9-zk26/cc1_76.png', 'Street map flower shop bank bookstore', 260);
  setImg(['cc1-77'], 'assets/exams/eng9-zk26/cc1_77.png', 'A bicycle', 250);
  setImg(['cc1-78'], 'assets/exams/eng9-zk26/cc1_78.png', 'Girl Linda with toothache', 250);
  setImg(['cc1-79'], 'assets/exams/eng9-zk26/cc1_79.png', 'Bowl of noodles', 250);
  setImg(['cc1-80'], 'assets/exams/eng9-zk26/cc1_80.png', 'Alarm clock at 8 oclock', 240);
  setImg(['cc2-76'], 'assets/exams/eng9-zk26/cc2_76.png', 'School desk and chair with glasses on desk', 260);
  setImg(['cc2-78'], 'assets/exams/eng9-zk26/cc2_78.png', 'Boy Tom riding a horse', 240);
  setImg(['cc3-76'], 'assets/exams/eng9-zk26/cc3_76.png', 'Man warning boy not to litter', 260);
  setImg(['cc3-77'], 'assets/exams/eng9-zk26/cc3_77.png', 'Violin labeled Linda', 260);
  setImg(['cc3-78'], 'assets/exams/eng9-zk26/cc3_78.png', 'Camels crossing the Sahara Desert', 260);
  setImg(['cc3-79'], 'assets/exams/eng9-zk26/cc3_79.png', 'Boy Tom walking a dog', 250);
  setImg(['cc3-80'], 'assets/exams/eng9-zk26/cc3_80.png', 'Bridge built in 2024', 260);

  // 2026.06 历城区八年级下学期期末英语试题 (1:1 超清矢量天气旅行对照表 1/1)
  setImg(['eng8b_lc_fin_2026_table'], 'assets/exams/eng8b-lc-fin-2026/weather_table.png', 'Weather and Travel in December Xiamen Guangzhou Harbin table', 560);

  // 2026.01 历城区九年级上册期末英语真题 (1:1 超清原图 3/3：Chinese Arts 三联表 + 泰山机器狗 + Life Skills 环形导图)
  setImg(['lc_g9a_fin_2026_arts'], 'assets/exams/eng9a-lc-fin-2026/arts_table.png', 'Chinese Arts Dough Modeling Rice Paper Making Sugar Painting table', 560);
  setImg(['lc_g9a_fin_2026_robot_dog'], 'assets/exams/eng9a-lc-fin-2026/robot_dog.png', 'Unitree B2 robot dog on Mount Tai', 360);
  setImg(['lc_g9a_fin_2026_life_skills'], 'assets/exams/eng9a-lc-fin-2026/life_skills.png', 'My Life Skills 6-sector wheel diagram', 380);

  // 2026.06 高新区八年级下册期末英语真题 (1:1 超清原图 5/5：Q76-80 情景运用)
  setImg(['eng8b_gx_fin_2026_q76'], 'assets/exams/eng8b-gx-fin-2026/q76.png', 'A bouquet of flowers', 240);
  setImg('eng8b_gx_fin_2026_q77', 'assets/exams/eng8b-gx-fin-2026/q77_redraw.png?v=1', '第77题图：志愿者和四个垃圾桶', 320);
  setImg(['eng8b_gx_fin_2026_q78'], 'assets/exams/eng8b-gx-fin-2026/q78.png', 'The Old Man and the Sea by Hemingway', 240);
  setImg(['eng8b_gx_fin_2026_q79'], 'assets/exams/eng8b-gx-fin-2026/q79.png', 'Two men shaking hands', 240);
  setImg(['eng8b_gx_fin_2026_q80'], 'assets/exams/eng8b-gx-fin-2026/q80.png', 'English teacher Ella at ABC blackboard', 250);

  // 2026 莱芜区九年级一模语文试题 (1:1 去透字超清原图 1/1：第5题“向上生长”示意图)
  setImg(['chi9b_lw26_q5'], 'assets/exams/chi9b-lw-mock1-2026/q5_growth.png', '向上生长 扎根 托举 积累 坚韧 示意图', 320);

  // 2026.04 济南稼轩八年级下学期月考英语试题 (1:1 超清矢量活动海报 2025 Sports Events in China 1/1)
  setImg(['eng8b_jx_mon_apr2026_sports'], 'assets/exams/eng8b-jx-mon-apr2026/sports_events_2025.png', '2025 Sports Events in China poster', 560);

  // 2026.06 天桥区八年级下册期末英语真题 (1:1 超清原图 7/7：网页海报 + 阅读B隐藏手托人像 + Q76-80 情景运用)
  setImg(['eng8b_tq_fin_2026_web'], 'assets/exams/eng8b-tq-fin-2026/web_hobbies.png', 'Talk About Your HOBBIES website page', 560);
  setImg(['eng8b_tq_fin_2026_stray'], 'assets/exams/eng8b-tq-fin-2026/stray_hands.png', 'Helping hands care illustration', 260);
  setImg(['eng8b_tq_fin_2026_q76'], 'assets/exams/eng8b-tq-fin-2026/q76.png', 'Teng Fei with stomachache', 250);
  setImg(['eng8b_tq_fin_2026_q77'], 'assets/exams/eng8b-tq-fin-2026/q77.png', 'Lake Baikal 1620m depth', 250);
  setImg(['eng8b_tq_fin_2026_q78'], 'assets/exams/eng8b-tq-fin-2026/q78.png', 'Lily drawing and writing at desk', 250);
  setImg(['eng8b_tq_fin_2026_q79'], 'assets/exams/eng8b-tq-fin-2026/q79.png', 'Two boys shaking hands', 250);
  setImg(['eng8b_tq_fin_2026_q80'], 'assets/exams/eng8b-tq-fin-2026/q80.png', 'Jinan Quancheng Square Spring Mark', 260);

  // 2026.11 历城区九年级上学期期中英语真题 (1:1 超清原图 6/6：线上讨论论坛 + Q23 四选项配图 + 王发背篓网球插图)
  setImg(['g9-lc-forum'], 'assets/exams/eng9a-lc-mid-2026/forum_balance.png', 'How Do You Balance Your Busy Day online discussion forum', 560);
  setImg(['g9-lc-q23-a'], 'assets/exams/eng9a-lc-mid-2026/q23_a.png', 'Option A illustration', 200);
  setImg(['g9-lc-q23-b'], 'assets/exams/eng9a-lc-mid-2026/q23_b.png', 'Option B illustration', 200);
  setImg(['g9-lc-q23-c'], 'assets/exams/eng9a-lc-mid-2026/q23_c.png', 'Option C illustration', 200);
  setImg(['g9-lc-q23-d'], 'assets/exams/eng9a-lc-mid-2026/q23_d.png', 'Option D illustration', 200);
  setImg(['g9-lc-wangfa'], 'assets/exams/eng9a-lc-mid-2026/wangfa.png', 'Wang Fa carrying tennis rackets in bamboo basket', 320);

  // 2026.06 历下区八年级下册期末英语真题 (1:1 超清原图 6/6：Wiley Library 借阅表 + Q76-80 情景运用)
  setImg(['eng8b_lx_fin_2026_guide'], 'assets/exams/eng8b-lx-fin-2026/borrowing_guide.png', 'Wiley Library Borrowing Guide table', 560);
  setImg(['eng8b_lx_fin_2026_q76'], 'assets/exams/eng8b-lx-fin-2026/q76.png', 'Stamp collection album', 250);
  setImg(['eng8b_lx_fin_2026_q77'], 'assets/exams/eng8b-lx-fin-2026/q77.png', 'Girl seeing a dentist', 250);
  setImg(['eng8b_lx_fin_2026_q78'], 'assets/exams/eng8b-lx-fin-2026/q78.png', 'Two boys shaking hands', 250);
  setImg(['eng8b_lx_fin_2026_q79'], 'assets/exams/eng8b-lx-fin-2026/q79.png', 'Boy playing Chinese chess with grandpa', 250);
  setImg(['eng8b_lx_fin_2026_q80'], 'assets/exams/eng8b-lx-fin-2026/q80.png', 'Firefighter Li Wei', 250);

  // 2026.06 槐荫区八年级下册期末英语真题 (1:1 超清原图 7/7：防火指南海报 + Q76-80 情景运用 + 作文思维导图)
  setImg(['eng8b_hy_fin_2026_fire'], 'assets/exams/eng8b-hy-fin-2026/fire_poster.png', 'Wildfire Safety Guide poster', 560);
  setImg(['eng8b_hy_fin_2026_q76'], 'assets/exams/eng8b-hy-fin-2026/q76.png', 'Girl having a headache at desk', 250);
  setImg(['eng8b_hy_fin_2026_q77'], 'assets/exams/eng8b-hy-fin-2026/q77.png', 'Two men shaking hands', 250);
  setImg(['eng8b_hy_fin_2026_q78'], 'assets/exams/eng8b-hy-fin-2026/q78.png', 'Boy watching TV at 6 p.m.', 250);
  setImg(['eng8b_hy_fin_2026_q79'], 'assets/exams/eng8b-hy-fin-2026/q79.png', 'Students planting trees as volunteers', 250);
  setImg(['eng8b_hy_fin_2026_q80'], 'assets/exams/eng8b-hy-fin-2026/q80.png', 'Journey to the West book cover', 250);
  setImg(['eng8b_hy_fin_2026_essay'], 'assets/exams/eng8b-hy-fin-2026/mindmap.png', 'A Meaningful Summer Holiday mind map', 520);

  // 2026.10 济南育英中学九年级上册英语 U4 单元检测 (1:1 超清原图 5/5：Q76-80 情景运用)
  setImg(['g9-yy-u4-q76'], 'assets/exams/eng9a-yy-u4-2026/q76.png', 'Boy mixing up kitchen and chicken', 250);
  setImg(['g9-yy-u4-q77'], 'assets/exams/eng9a-yy-u4-2026/q77.png', 'Speaker giving a lecture in a hall', 250);
  setImg(['g9-yy-u4-q78'], 'assets/exams/eng9a-yy-u4-2026/q78.png', 'Mother advising boy to write it down', 250);
  setImg(['g9-yy-u4-q79'], 'assets/exams/eng9a-yy-u4-2026/q79.png', 'Straight campus road to school hall', 250);
  setImg(['g9-yy-u4-q80'], 'assets/exams/eng9a-yy-u4-2026/q80.png', 'Sad boy sitting by the window', 250);

  // 2026.09 济南育英中学九年级上册英语 U3 单元检测 (1:1 超清原图 6/6：Q27 情绪折线图 + Q76-80 情景运用)
  setImg(['g9-yy-u3-q27'], 'assets/exams/eng9a-yy-u3-2026/q27_sarah.png', 'Sarah experience emotion line graph', 540);
  setImg(['g9-yy-u3-q76'], 'assets/exams/eng9a-yy-u3-2026/q76.png', 'Two students doing physics experiments in lab', 240);
  setImg(['g9-yy-u3-q77'], 'assets/exams/eng9a-yy-u3-2026/q77.png', 'History timelines mind map', 240);
  setImg(['g9-yy-u3-q78'], 'assets/exams/eng9a-yy-u3-2026/q78.png', 'Boy and girl having conversations on park bench', 240);
  setImg(['g9-yy-u3-q79'], 'assets/exams/eng9a-yy-u3-2026/q79.png', 'Girl reading her study notes', 240);
  setImg(['g9-yy-u3-q80'], 'assets/exams/eng9a-yy-u3-2026/q80.png', 'Boy puzzled by English grammar cards', 240);

  // 2026.01 济南市中区八年级上册期末英语真题 (1:1 超清原图 7/7：Forum 四帖头像 + 菠萝科学奖三联图 + Q81-85 情景运用)
  setImg(['sz_g8a_fin_2026_forum'], 'assets/exams/eng8a-sz-fin-2026/forum_posts.png', 'Forum foreign friends posts with Paul Tom Emma and Li Yue avatars', 560);
  setImg(['sz_g8a_fin_2026_pineapple'], 'assets/exams/eng8a-sz-fin-2026/pineapple_awards.png', 'The Pineapple Science Award Biology Medical and Psychology illustrations', 560);
  setImg(['sz_g8a_fin_2026_q81'], 'assets/exams/eng8a-sz-fin-2026/q81.png', 'Emma running faster than Ella', 240);
  setImg(['sz_g8a_fin_2026_q82'], 'assets/exams/eng8a-sz-fin-2026/q82.png', 'Athlete Li Wei holding a medal', 240);
  setImg(['sz_g8a_fin_2026_q83'], 'assets/exams/eng8a-sz-fin-2026/q83.png', 'Milk carton and half a glass of milk', 240);
  setImg(['sz_g8a_fin_2026_q84'], 'assets/exams/eng8a-sz-fin-2026/q84.png', 'Now vs In 50 years population growth', 240);
  setImg(['sz_g8a_fin_2026_q85'], 'assets/exams/eng8a-sz-fin-2026/q85.png', 'Badminton racket and shuttlecock', 240);

  // 2026.06 济南育英中学八年级下册 Unit 7 英语单元测试 (1:1 超清原图 8/8：4部名著表格 + Q34篇章结构图 + 阅读D自动驾驶汽车 + Q76-80情景运用)
  setImg(['eng8b_yy_u7_2026_books'], 'assets/exams/eng8b-yy-u7-2026/books_poster.png', 'Four classical English novels table with covers', 560);
  setImg(['eng8b_yy_u7_2026_q34'], 'assets/exams/eng8b-yy-u7-2026/q34_struct.png', 'Passage C structure options A B C D tree diagram', 520);
  setImg(['eng8b_yy_u7_2026_readd_car'], 'assets/exams/eng8b-yy-u7-2026/readd_car.png', 'Level 3 autonomous driving car on road', 280);
  setImg(['eng8b_yy_u7_2026_q76'], 'assets/exams/eng8b-yy-u7-2026/q76.png', 'The Little Prince book cover', 240);
  setImg(['eng8b_yy_u7_2026_q77'], 'assets/exams/eng8b-yy-u7-2026/q77.png', 'Journey to the West illustration', 240);
  setImg(['eng8b_yy_u7_2026_q78'], 'assets/exams/eng8b-yy-u7-2026/q78.png', 'Romance of the Three Kingdoms illustration', 240);
  setImg(['eng8b_yy_u7_2026_q79'], 'assets/exams/eng8b-yy-u7-2026/q79.png', 'The Three-Body Problem book cover', 240);
  setImg(['eng8b_yy_u7_2026_q80'], 'assets/exams/eng8b-yy-u7-2026/q80.png', 'Linda book report cover', 240);

  // 2026.04 济南历下区八年级下册期中英语真题 (1:1 超清原图 7/7：腾格里沙漠营表格 + Q76-80情景运用 + Ways to Recharge电池导图)
  setImg(['lx_g8b_mid_apr2026_camp'], 'assets/exams/eng8b-lx-mid-apr2026/camp_table.png', 'Tengger Desert Nature Camp information table', 560);
  setImg(['lx_g8b_mid_apr2026_q76'], 'assets/exams/eng8b-lx-mid-apr2026/q76.png', 'Practicing Chinese calligraphy', 240);
  setImg(['lx_g8b_mid_apr2026_q77'], 'assets/exams/eng8b-lx-mid-apr2026/q77.png', 'Sick girl taking her temperature', 240);
  setImg(['lx_g8b_mid_apr2026_q78'], 'assets/exams/eng8b-lx-mid-apr2026/q78.png', 'Mount Qomolangma snow mountain', 240);
  setImg(['lx_g8b_mid_apr2026_q79'], 'assets/exams/eng8b-lx-mid-apr2026/q79.png', 'Girl playing the Chinese flute', 240);
  setImg(['lx_g8b_mid_apr2026_q80'], 'assets/exams/eng8b-lx-mid-apr2026/q80.png', 'Eric giving a Mothers Day gift to his mother', 240);
  setImg(['lx_g8b_mid_apr2026_recharge'], 'assets/exams/eng8b-lx-mid-apr2026/recharge_battery.png', 'Ways to Recharge battery diagram', 500);

  // 2026.11 济南历下区八年级上学期期中英语真题 (1:1 超清原图 6/6：校园微电影节网页 + Q76-80情景运用)
  setImg(['g8-lx-filmweb'], 'assets/exams/eng8a-lx-mid-2026/filmweb_poster.png', 'Project Story Lights Camera school film website poster', 560);
  setImg(['g8-lx-q76'], 'assets/exams/eng8a-lx-mid-2026/q76.png', 'Striped scarf', 240);
  setImg(['g8-lx-q77'], 'assets/exams/eng8a-lx-mid-2026/q77.png', 'Girl placing flowers by the window', 240);
  setImg(['g8-lx-q78'], 'assets/exams/eng8a-lx-mid-2026/q78.png', 'Bill and Tom height comparison', 240);
  setImg(['g8-lx-q79'], 'assets/exams/eng8a-lx-mid-2026/q79.png', 'Wenwen doing Chinese paper cutting', 240);
  setImg(['g8-lx-q80'], 'assets/exams/eng8a-lx-mid-2026/q80.png', 'Running cheetah', 240);

  // 2026.10 济南育英中学九年级上册英语期中综合模拟（一）(1:1 超清原图 5/5：Q76-80 情景运用)
  setImg(['en9-yy-m1-q76'], 'assets/exams/en9-yy-mock1-2026/q76.png', 'Girl drinking coffee beside coffee maker', 240);
  setImg(['en9-yy-m1-q77'], 'assets/exams/en9-yy-mock1-2026/q77.png', 'Feynman Learning Method pyramid 90 percent teaching others', 240);
  setImg(['en9-yy-m1-q78'], 'assets/exams/en9-yy-mock1-2026/q78.png', 'Open English dictionary page looking up new words', 240);
  setImg(['en9-yy-m1-q79'], 'assets/exams/en9-yy-mock1-2026/q79.png', 'Vintage film camera', 240);
  setImg(['en9-yy-m1-q80'], 'assets/exams/en9-yy-mock1-2026/q80.png', 'Noodle maker machine making noodles', 240);

  // 2026.01 济南槐荫区九年级上册期末英语真题 (1:1 超清原图 9/9：DIY海报 + 隐藏导盲犬实拍 + 珊瑚礁图 + Q76-80情景运用 + 绿色校园导图)
  setImg(['hy_g9a_fin_2026_diy'], 'assets/exams/eng9a-hy-fin-2026/diy_poster.png', 'Enjoy DIY Time Caramel Pudding and Chinese Kite poster', 560);
  setImg(['hy_g9a_fin_2026_guidedog'], 'assets/exams/eng9a-hy-fin-2026/guidedog.png', 'Blind person walking with a guide dog', 300);
  setImg(['hy_g9a_fin_2026_coral'], 'assets/exams/eng9a-hy-fin-2026/coral.png', 'Corals algae and coral reefs diagram', 260);
  setImg(['hy_g9a_fin_2026_q76'], 'assets/exams/eng9a-hy-fin-2026/q76.png', 'Volleyball belonging to Carla', 240);
  setImg(['hy_g9a_fin_2026_q77'], 'assets/exams/eng9a-hy-fin-2026/q77.png', 'Folded shirt and cotton bolls', 240);
  setImg(['hy_g9a_fin_2026_q78'], 'assets/exams/eng9a-hy-fin-2026/q78.png', 'Two people shaking hands', 240);
  setImg(['hy_g9a_fin_2026_q79'], 'assets/exams/eng9a-hy-fin-2026/q79.png', 'Sleepy person yawning by window', 240);
  setImg(['hy_g9a_fin_2026_q80'], 'assets/exams/eng9a-hy-fin-2026/q80.png', 'Person taking a city bus', 240);
  setImg(['hy_g9a_fin_2026_green_school'], 'assets/exams/eng9a-hy-fin-2026/green_school.png', 'Actions for Our Green School mind map', 520);

  // 2026.01 济南市中区九年级上册期末英语真题 (1:1 超清原图 10/10：手工润唇膏 + Q24步骤图 + 隐藏阅读D电子阅读图 + Q37柱状图 + Q76-80情景运用 + 作文问卷调查图)
  setImg(['sz_g9a_fin_2026_balm'], 'assets/exams/eng9a-sz-fin-2026/balm.png', 'Making homemade honey lip balm', 260);
  setImg(['sz_g9a_fin_2026_q24_steps'], 'assets/exams/eng9a-sz-fin-2026/q24_steps.png', 'Four steps of making honey lip balm 1 2 3 4', 560);
  setImg(['sz_g9a_fin_2026_readd_screen'], 'assets/exams/eng9a-sz-fin-2026/readd_screen.png', 'Teenager reading a book vs reading on a tablet screen', 240);
  setImg(['sz_g9a_fin_2026_q37_charts'], 'assets/exams/eng9a-sz-fin-2026/q37_charts.png', 'Bar charts A B C D showing WPM vs Daily Screen Time', 580);
  setImg(['sz_g9a_fin_2026_q76'], 'assets/exams/eng9a-sz-fin-2026/q76.png', 'Lily speaking at the Speech Competition', 240);
  setImg(['sz_g9a_fin_2026_q77'], 'assets/exams/eng9a-sz-fin-2026/q77.png', 'Pair of paper-cutting scissors', 240);
  setImg(['sz_g9a_fin_2026_q78'], 'assets/exams/eng9a-sz-fin-2026/q78.png', 'Jason studying in classroom with no-phone sign', 240);
  setImg(['sz_g9a_fin_2026_q79'], 'assets/exams/eng9a-sz-fin-2026/q79.png', 'Kid with headphones dancing to music', 240);
  setImg(['sz_g9a_fin_2026_q80'], 'assets/exams/eng9a-sz-fin-2026/q80.png', 'Gift paper bag', 240);
  setImg(['sz_g9a_fin_2026_survey'], 'assets/exams/eng9a-sz-fin-2026/survey.png', 'How do the students solve their problems survey diagram', 540);

  // 2025.11 济南市中区九年级上册期中英语真题 (1:1 超清原图 7/7：有机水果摊 + 墨菲定律书封 + Q76-80情景运用)
  setImg(['sz_g9a_mid_2025_stall'], 'assets/exams/eng9a-sz-mid-2025/stall.png', 'Community Organic Fruit Festival fruit stall', 260);
  setImg(['sz_g9a_mid_2025_murphy'], 'assets/exams/eng9a-sz-mid-2025/murphy.png', 'Murphys Law book cover', 220);
  setImg(['sz_g9a_mid_2025_q76'], 'assets/exams/eng9a-sz-mid-2025/q76.png', 'Feynman Learning Method pyramid', 240);
  setImg(['sz_g9a_mid_2025_q77'], 'assets/exams/eng9a-sz-mid-2025/q77.png', 'Parking lot between bookstore and public restroom', 240);
  setImg(['sz_g9a_mid_2025_q78'], 'assets/exams/eng9a-sz-mid-2025/q78.png', 'Water Festival in Yunnan', 240);
  setImg(['sz_g9a_mid_2025_q79'], 'assets/exams/eng9a-sz-mid-2025/q79.png', 'David quietly reading with glasses', 240);
  setImg(['sz_g9a_mid_2025_q80'], 'assets/exams/eng9a-sz-mid-2025/q80.png', 'Cotton gloves made in China', 240);

  // 2026.10 济南章丘区九年级上学期英语学情调研月考 (1:1 超清原图 7/7：四非遗图文表 + 沙漠治沙示意图 + Q56-60情景运用)
  setImg(['en9-zq-oct-readA'], 'assets/exams/en9-zq-oct-2026/readA.png', 'Four Intangible Cultural Heritages of Humanity table with Zhusuan 24 Solar Terms Tai Chi and Spring Festival', 580);
  setImg(['en9-zq-oct-readD'], 'assets/exams/en9-zq-oct-2026/readD.png', 'Desertification control technologies straw checkerboards solar panels and drone', 260);
  setImg(['en9-zq-oct-q56'], 'assets/exams/en9-zq-oct-2026/q56.png', 'Highway tunnel illustration', 240);
  setImg(['en9-zq-oct-q57'], 'assets/exams/en9-zq-oct-2026/q57.png', 'People going to big cities to work', 240);
  setImg(['en9-zq-oct-q58'], 'assets/exams/en9-zq-oct-2026/q58.png', 'Portrait of Chinese aerospace pioneer Qian Xuesen', 240);
  setImg(['en9-zq-oct-q59'], 'assets/exams/en9-zq-oct-2026/q59.png', 'APPLE English word card', 240);
  setImg(['en9-zq-oct-q60'], 'assets/exams/en9-zq-oct-2026/q60.png', 'Frank planting a tree', 240);

  // 2026.11 济南高新区九年级上学期期中英语真题 (1:1 超清原图 9/9：Q33篇章结构4图 + Q76-80情景运用5图)
  setImg(['g9-gx-q33-a'], 'assets/exams/eng9a-gx-mid-2026/q33_a.png', 'Structure diagram A: paragraphs 1 2 3 4 converging to 5', 160);
  setImg(['g9-gx-q33-b'], 'assets/exams/eng9a-gx-mid-2026/q33_b.png', 'Structure diagram B: paragraph 1 branching to 2 3 4 5', 160);
  setImg(['g9-gx-q33-c'], 'assets/exams/eng9a-gx-mid-2026/q33_c.png', 'Structure diagram C: pairs 1-2 and 3-4 converging to 5', 160);
  setImg(['g9-gx-q33-d'], 'assets/exams/eng9a-gx-mid-2026/q33_d.png', 'Structure diagram D: paragraph 1 to 2 3 4 to 5 diamond', 160);
  setImg(['g9-gx-q76'], 'assets/exams/eng9a-gx-mid-2026/q76.png', 'Spiral notebook', 240);
  setImg(['g9-gx-q77'], 'assets/exams/eng9a-gx-mid-2026/q77.png', 'Aa English word flashcards with apple', 240);
  setImg(['g9-gx-q78'], 'assets/exams/eng9a-gx-mid-2026/q78.png', 'Boy sitting and reading Peoples Daily newspaper', 240);
  setImg(['g9-gx-q79'], 'assets/exams/eng9a-gx-mid-2026/q79.png', 'Airport terminal tower and airplane taking off', 240);
  setImg(['g9-gx-q80'], 'assets/exams/eng9a-gx-mid-2026/q80.png', 'Pair of glasses', 240);

  // 2026.10 济南泉景中学八年级上学期英语第一次学业质量调研（期中模拟）(1:1 超清原图 10/10：自然新闻三联图 + Q32 Lena手绘汉字4选项 + Q81-85情景运用5图)
  setImg(['en8-qj-oct-readA'], 'assets/exams/en8-qj-oct-2026/readA.png', 'Meet Nature News Board: Tea Garden, Antarctic Post Office, and Wildflower in Ecuador', 580);
  setImg(['en8-qj-oct-q32-a'], 'assets/exams/en8-qj-oct-2026/q32_a.png', 'Girl working on a laptop', 180);
  setImg(['en8-qj-oct-q32-b'], 'assets/exams/en8-qj-oct-2026/q32_b.png', 'Girl painting on an easel by the window', 180);
  setImg(['en8-qj-oct-q32-c'], 'assets/exams/en8-qj-oct-2026/q32_c.png', 'Girl drawing Chinese character ceng as an angry robot at a desk', 180);
  setImg(['en8-qj-oct-q32-d'], 'assets/exams/en8-qj-oct-2026/q32_d.png', 'Girl reading a book near a bookshelf', 180);
  setImg(['en8-qj-oct-q81'], 'assets/exams/en8-qj-oct-2026/q81.png', 'Girl playing the bamboo flute', 240);
  setImg(['en8-qj-oct-q82'], 'assets/exams/en8-qj-oct-2026/q82.png', 'Three boys running a race: Mike 8.5S, Tony 8.8S, Jack 9.2S', 240);
  setImg(['en8-qj-oct-q83'], 'assets/exams/en8-qj-oct-2026/q83.png', 'Zhang Hua and Li Kai side by side', 240);
  setImg(['en8-qj-oct-q84'], 'assets/exams/en8-qj-oct-2026/q84.png', 'Hand feeding fish in a fish tank', 240);
  setImg(['en8-qj-oct-q85'], 'assets/exams/en8-qj-oct-2026/q85.png', 'Pot of steamed chicken soup labeled special', 240);

  // 2026.04 济南育英教育集团八年级下册期中英语真题 (1:1 超清原图 9/9：在线问诊流程图 + 隐藏B篇5头像论坛表 + 仙人掌插图 + Q39篇章结构图 + Q81-85情景运用5图)
  setImg(['yy_g8b_mid_2026_consultation_flow'], 'assets/exams/eng8b-yy-mid-2026/consultation_flow.png', 'Online medical consultation 11-step flowchart', 580);
  setImg(['yy_g8b_mid_2026_forum'], 'assets/exams/eng8b-yy-mid-2026/forum_table.png', 'Free time forum table with avatars of Sally, Justin, Alejo, Thiago, and Sarah', 580);
  setImg(['yy_g8b_mid_2026_cactus'], 'assets/exams/eng8b-yy-mid-2026/cactus.png', 'Prickly pear cactus botanical illustration', 180);
  setImg(['yy_g8b_mid_2026_q39_struct'], 'assets/exams/eng8b-yy-mid-2026/q39_struct.png', 'Passage structure options A B C D for P1 to P6', 580);
  setImg(['yy_g8b_mid_2026_q81'], 'assets/exams/eng8b-yy-mid-2026/q81.png', 'Mount Qomolangma snow-capped mountain peak', 240);
  setImg(['yy_g8b_mid_2026_q82'], 'assets/exams/eng8b-yy-mid-2026/q82.png', 'Yaming practicing Chinese calligraphy with a brush', 240);
  setImg(['yy_g8b_mid_2026_q83'], 'assets/exams/eng8b-yy-mid-2026/q83.png', 'Woman holding her neck with a sore throat', 240);
  setImg(['yy_g8b_mid_2026_q84'], 'assets/exams/eng8b-yy-mid-2026/q84.png', 'Satellite view of a typhoon spiral eye', 240);
  setImg(['yy_g8b_mid_2026_q85'], 'assets/exams/eng8b-yy-mid-2026/q85.png', 'Handwritten letter and envelope', 240);

  // 2026.11 济南市历下区九年级上学期期中英语真题 (1:1 超清原图 11/11：AI用户调查论坛图 + Q34篇章结构4图 + Q76-80情景运用5图含济南站 + 作文四格运动会照片)
  setImg(['g9-lx-aiforum'], 'assets/exams/eng9a-lx-mid-2026/aiforum.png', 'FORUM: HOW TO USE AI survey bar chart and user opinions', 580);
  setImg(['g9-lx-q34-a'], 'assets/exams/eng9a-lx-mid-2026/q34_a.png', 'Structure diagram A: 1 branching to 2, 3, 4 converging to 5', 160);
  setImg(['g9-lx-q34-b'], 'assets/exams/eng9a-lx-mid-2026/q34_b.png', 'Structure diagram B: 1 branching to 2-3 and 4 converging to 5', 160);
  setImg(['g9-lx-q34-c'], 'assets/exams/eng9a-lx-mid-2026/q34_c.png', 'Structure diagram C: 1 and 2 converging to 3 branching to 4 and 5', 160);
  setImg(['g9-lx-q34-d'], 'assets/exams/eng9a-lx-mid-2026/q34_d.png', 'Structure diagram D: 1 to 2 branching to 3 and 4 converging to 5', 160);
  setImg(['g9-lx-q76'], 'assets/exams/eng9a-lx-mid-2026/q76.png', 'Lin Na with a Chinese-English dictionary', 240);
  setImg(['g9-lx-q77'], 'assets/exams/eng9a-lx-mid-2026/q77.png', 'Bar chart showing number of hungry people decreasing from past to present', 240);
  setImg(['g9-lx-q78'], 'assets/exams/eng9a-lx-mid-2026/q78.png', 'Family of three having a picnic on the grass', 240);
  setImg(['g9-lx-q79'], 'assets/exams/eng9a-lx-mid-2026/q79.png', 'Villagers planting trees together', 240);
  setImg(['g9-lx-q80'], 'assets/exams/eng9a-lx-mid-2026/q80.png', 'Jinan Railway Station landmark building', 240);
  setImg(['g9-lx-writing-4panels'], 'assets/exams/eng9a-lx-mid-2026/writing_4panels.png', 'Four photos of the autumn sports meeting: rain, sweeping water, starting race, podium winners', 580);

  // 2026.12 济南育英中学九年级上册英语 U8 单元检测 (1:1 超清原图 16/16：LA 2028 奥运新项目图 + Q23/Q26 八幅选项图 + Q35 三气泡图 + 光伏牧羊图 + Q76-80 情景运用五图)
  setImg(['g9-yy-la2028'], 'assets/exams/eng9a-yy-u8-2026/la2028.png', 'New Sports at the LA 2028 Summer Olympics table with pictograms', 580);
  setImg(['g9-yy-q23-a'], 'assets/exams/eng9a-yy-u8-2026/q23_a.png', 'Option A sport silhouette: golfer swinging', 160);
  setImg(['g9-yy-q23-b'], 'assets/exams/eng9a-yy-u8-2026/q23_b.png', 'Option B sport silhouette: racket over net', 160);
  setImg(['g9-yy-q23-c'], 'assets/exams/eng9a-yy-u8-2026/q23_c.png', 'Option C sport silhouette: table tennis', 160);
  setImg(['g9-yy-q23-d'], 'assets/exams/eng9a-yy-u8-2026/q23_d.png', 'Option D sport silhouette: squash in four-walled court', 160);
  setImg(['g9-yy-q26-a'], 'assets/exams/eng9a-yy-u8-2026/q26_a.png', 'Option A robot: tall humanoid Tiangong Ultra running', 180);
  setImg(['g9-yy-q26-b'], 'assets/exams/eng9a-yy-u8-2026/q26_b.png', 'Option B robot: small bipedal robot', 180);
  setImg(['g9-yy-q26-c'], 'assets/exams/eng9a-yy-u8-2026/q26_c.png', 'Option C robot: mini round-headed cartoon robot', 180);
  setImg(['g9-yy-q26-d'], 'assets/exams/eng9a-yy-u8-2026/q26_d.png', 'Option D robot: four-legged robot dog', 180);
  setImg(['g9-yy-q35-bubbles'], 'assets/exams/eng9a-yy-u8-2026/q35_bubbles.png', 'Three speech bubbles i ii iii for To the Centre of the Earth characters', 580);
  setImg(['g9-yy-solar-grazing'], 'assets/exams/eng9a-yy-u8-2026/solar_grazing.png', 'Sheep grazing under solar panels on a solar farm', 300);
  setImg(['g9-yy-q76'], 'assets/exams/eng9a-yy-u8-2026/q76.png', 'Ella doing figure skating', 240);
  setImg(['g9-yy-q77'], 'assets/exams/eng9a-yy-u8-2026/q77.png', 'Boy doing pull-ups on a horizontal bar', 240);
  setImg(['g9-yy-q78'], 'assets/exams/eng9a-yy-u8-2026/q78.png', 'Sports Day sit-and-reach exercise', 240);
  setImg(['g9-yy-q79'], 'assets/exams/eng9a-yy-u8-2026/q79.png', '2022 Winter Olympics emblem badge', 240);
  setImg(['g9-yy-q80'], 'assets/exams/eng9a-yy-u8-2026/q80.png', 'Li Lei boxing with gloves', 240);

  // 2026.11 济南市市中区八年级上学期期中英语真题 (1:1 超清原图 16/16：旅游攻略地铁座位全表 + 侦探花园双图 + Q33篇章结构4图 + Q39动物步态4剪影 + Q81-85情景运用5图 + 作文8格济南游记连环画)
  setImg(['g8-sz-travelguide'], 'assets/exams/eng8a-sz-mid-2026/travelguide.png', 'Green City Travel Guide: Weather, Subway Map, Must-see Spots, and Folk Song Show Seat Chart', 580);
  setImg(['g8-sz-detective'], 'assets/exams/eng8a-sz-mid-2026/detective.png', 'Mr White family with Lily Tom Jack and backyard garden clue map', 580);
  setImg(['g8-sz-q33-a'], 'assets/exams/eng8a-sz-mid-2026/q33_a.png', 'Structure diagram A: paragraphs 1 2 3 4 converging to 5', 160);
  setImg(['g8-sz-q33-b'], 'assets/exams/eng8a-sz-mid-2026/q33_b.png', 'Structure diagram B: paragraph 1 branching to 2 3 4 5', 160);
  setImg(['g8-sz-q33-c'], 'assets/exams/eng8a-sz-mid-2026/q33_c.png', 'Structure diagram C: paragraph 1 branching to 2 3 4 converging to 5', 160);
  setImg(['g8-sz-q33-d'], 'assets/exams/eng8a-sz-mid-2026/q33_d.png', 'Structure diagram D: pairs 1-2 and 3-4 converging to 5', 160);
  setImg(['g8-sz-q39-a'], 'assets/exams/eng8a-sz-mid-2026/q39_a.png', 'Option A silhouette: early human walking on whole feet', 160);
  setImg(['g8-sz-q39-b'], 'assets/exams/eng8a-sz-mid-2026/q39_b.png', 'Option B silhouette: bear walking on whole feet', 160);
  setImg(['g8-sz-q39-c'], 'assets/exams/eng8a-sz-mid-2026/q39_c.png', 'Option C silhouette: ballet dancer standing on tips of toes', 160);
  setImg(['g8-sz-q39-d'], 'assets/exams/eng8a-sz-mid-2026/q39_d.png', 'Option D silhouette: dog walking on paws', 160);
  setImg(['g8-sz-q81'], 'assets/exams/eng8a-sz-mid-2026/q81.png', 'Open gift box with a scarf inside', 240);
  setImg(['g8-sz-q82'], 'assets/exams/eng8a-sz-mid-2026/q82.png', 'Anne with short hair and Amanda with long hair', 240);
  setImg(['g8-sz-q83'], 'assets/exams/eng8a-sz-mid-2026/q83.png', 'Boy packing up clothes into a suitcase', 240);
  setImg(['g8-sz-q84'], 'assets/exams/eng8a-sz-mid-2026/q84.png', 'Height comparison of Matt, Bob, and John', 240);
  setImg(['g8-sz-q85'], 'assets/exams/eng8a-sz-mid-2026/q85.png', 'Hands rolling Beijing Roast Duck with pancakes', 240);
  setImg(['g8-sz-writing-8panels'], 'assets/exams/eng8a-sz-mid-2026/writing_8panels.png', 'Eight comic panels of Peters Mid-Autumn and National Day trip to Jinan', 580);

  // 2025-2026 章丘区八年级上学期期末英语 · 阅读 C 第 33 题四幅文盘示意图（原卷原图）
  setImg(['en8-zq-q33-a'], 'assets/exams/en8-zq-fin-2026/q33_a.png', 'Picture A: a bowl labelled hot water sitting in a tray labelled food', 170);
  setImg(['en8-zq-q33-b'], 'assets/exams/en8-zq-fin-2026/q33_b.png', 'Picture B: two stacked plates, food on the upper plate and hot water in the space below', 170);
  setImg(['en8-zq-q33-c'], 'assets/exams/en8-zq-fin-2026/q33_c.png', 'Picture C: one plate divided into two parts, food on one side and hot water on the other', 170);
  setImg(['en8-zq-q33-d'], 'assets/exams/en8-zq-fin-2026/q33_d.png', 'Picture D: a bowl labelled food sitting in a tray labelled hot water', 170);

  // 2026.10 济南育英教育集团七年级上学期英语 Unit 3 单元测试 (1:1 超清原图 15/15：Q25校园布局4图 + Q35篇章结构4图 + 补全对话校园地图 + Q81-85情景运用5图 + 作文提纲卡片)
  setImg(['en7-yy-u3-q25-a'], 'assets/exams/en7-yy-u3-2026/q25_a.png', 'Campus layout A: library, music room, three computer rooms, gym', 165);
  setImg(['en7-yy-u3-q25-b'], 'assets/exams/en7-yy-u3-2026/q25_b.png', 'Campus layout B: art room, gym, dining hall, three computer rooms', 165);
  setImg(['en7-yy-u3-q25-c'], 'assets/exams/en7-yy-u3-2026/q25_c.png', 'Campus layout C: music room, gym, art room, dining hall', 165);
  setImg(['en7-yy-u3-q25-d'], 'assets/exams/en7-yy-u3-2026/q25_d.png', 'Campus layout D: library, dining hall, computer room, school hall', 165);
  setImg(['en7-yy-u3-q35-a'], 'assets/exams/en7-yy-u3-2026/q35_a.png', 'Structure diagram A: 1 to 2 branching to 3 and 4', 155);
  setImg(['en7-yy-u3-q35-b'], 'assets/exams/en7-yy-u3-2026/q35_b.png', 'Structure diagram B: 1 branching to 2 and 3 converging to 4', 155);
  setImg(['en7-yy-u3-q35-c'], 'assets/exams/en7-yy-u3-2026/q35_c.png', 'Structure diagram C: 1 branching to 2, 3, and 4', 155);
  setImg(['en7-yy-u3-q35-d'], 'assets/exams/en7-yy-u3-2026/q35_d.png', 'Structure diagram D: 1, 2, and 3 converging to 4', 155);
  setImg(['en7-yy-u3-map'], 'assets/exams/en7-yy-u3-2026/map.png', 'Campus map with The gate, Classroom Building 1 and 2, Library, Dining hall, Sports hall, Playground, Garden', 420);
  setImg(['en7-yy-u3-q81'], 'assets/exams/en7-yy-u3-2026/q81.png', 'Library across the road from the sports field', 220);
  setImg(['en7-yy-u3-q82'], 'assets/exams/en7-yy-u3-2026/q82.png', 'School dining hall with students eating', 220);
  setImg(['en7-yy-u3-q83'], 'assets/exams/en7-yy-u3-2026/q83.png', 'School gym building entrance', 220);
  setImg(['en7-yy-u3-q84'], 'assets/exams/en7-yy-u3-2026/q84.png', 'Students raising the national flag on Monday morning', 220);
  setImg(['en7-yy-u3-q85'], 'assets/exams/en7-yy-u3-2026/q85.png', 'Large and modern school main building', 220);
  setImg(['en7-yy-u3-writing'], 'assets/exams/en7-yy-u3-2026/writing.png', 'Tonbridge School online visit speech outline note card', 360);

  // 2025.04 济南市槐荫区九年级历史一模真题 (1:1 超清原图 6/6：琅琊刻石拓片 + 古代边疆管理表 + 1912-1921双饼图 + 全彩古代主要文明示意图 + 夏商周单元目录 + 近代宪法条款对照表)
  setImg(['his9-hy1-f1'], 'assets/exams/his9-hy-ym1-2025/f1.png', '秦琅琊刻石拓片', 240);
  setImg(['his9-hy1-f2'], 'assets/exams/his9-hy-ym1-2025/f2.png', '中国古代对边疆某地区管理措施表（西汉至清朝）', 520);
  setImg(['his9-hy1-f3'], 'assets/exams/his9-hy-ym1-2025/f3.png', '1912—1921年外国资本主义在华企业比重变化双饼图', 560);
  setImg(['his9-hy1-f4'], 'assets/exams/his9-hy-ym1-2025/f4.png', '古代主要文明示意图（全彩标示①②③④）', 580);
  setImg(['his9-hy1-f5'], 'assets/exams/his9-hy-ym1-2025/f5.png', '夏商周时期单元目录方框（第4课至第8课）', 360);
  setImg(['his9-hy1-f6'], 'assets/exams/his9-hy-ym1-2025/f6.png', '近代法律文献条款两栏对照表（①与②留空）', 580);

  // 2026.10 济南育英教育集团七年级上学期期中作业卷（三）英语 (1:1 超清原图 7/7：四人物交友信息表 + Q34未来教室思维导图 + Q76-80情景运用5图)
  setImg(['g7-yy3-people'], 'assets/exams/eng7a-yy-zy3-2026/people.png', 'Four international friends profiles: Linda, John Green, Liu Mei, and Yukio', 580);
  setImg(['g7-yy3-q34'], 'assets/exams/eng7a-yy-zy3-2026/q34.png', 'Mind map of the writers experience of future classrooms with two blanks', 560);
  setImg(['g7-yy3-q76'], 'assets/exams/eng7a-yy-zy3-2026/q76.png', 'Zippered pencil box containing pencils and an eraser', 240);
  setImg(['g7-yy3-q77'], 'assets/exams/eng7a-yy-zy3-2026/q77.png', 'Farmyard with four sheep and ducks by a stream', 240);
  setImg(['g7-yy3-q78'], 'assets/exams/eng7a-yy-zy3-2026/q78.png', 'Student school desk with a book inside the desk drawer', 240);
  setImg(['g7-yy3-q79'], 'assets/exams/eng7a-yy-zy3-2026/q79.png', 'Campus map showing Library, Student Center in the middle, and Sports Field', 240);
  setImg(['g7-yy3-q80'], 'assets/exams/eng7a-yy-zy3-2026/q80.png', 'Teacher Ms. Gao standing in front of a blackboard holding a folder', 240);

  // 2026.11 济南市槐荫区八年级上学期期中语文真题 (1:1 超清原图 3/3：济南地铁APP与4号线公交导览图 + 使至塞上水墨画 + 新闻体裁横纵剖面对比图)
  setImg(['cn8-hy26-q4'], 'assets/exams/cn8-hy-mid-2026/q4.png', '济南地铁app使用指南、地铁4号线22分钟路线示意与公交57分钟路线导览图', 580);
  setImg(['cn8-hy26-q14'], 'assets/exams/cn8-hy-mid-2026/q14.png', '王维使至塞上水墨意境配图（大漠孤烟与长河落日，无文字剧透）', 360);
  setImg(['cn8-hy26-q19'], 'assets/exams/cn8-hy-mid-2026/q19.png', '新闻事件、消息、特写（横剖面）与通讯（纵剖面）体裁剖面对比示意图', 540);

  // 2026.06 济南市市中区九年级八校联考化学真题 (1:1 超清原图 17/17：Q3实验操作4图 + Q4粒子结构 + Q6科学探究4图 + Q10压强曲线 + Q11微观模型 + Q12菱镁矿三图 + Q14溶解度曲线 + Q17废水流程 + Q18三套装置及数据表 + Q19侯氏制碱与CuSO4沉淀曲线 + Q20双固体推断流程)
  setImg(['chem-sz8-q3-a'], 'assets/exams/chem9-sz8-2026/q3_a.png', '实验操作A：浓硫酸沿玻璃棒缓慢注入水中稀释', 165);
  setImg(['chem-sz8-q3-b'], 'assets/exams/chem9-sz8-2026/q3_b.png', '实验操作B：镊子将块状固体从直立试管口投入', 165);
  setImg(['chem-sz8-q3-c'], 'assets/exams/chem9-sz8-2026/q3_c.png', '实验操作C：托盘天平左盘称量氯化钠右盘放砝码', 165);
  setImg(['chem-sz8-q3-d'], 'assets/exams/chem9-sz8-2026/q3_d.png', '实验操作D：酒精灯加热蒸发皿并用玻璃棒搅拌蒸发氯化钠溶液', 165);
  setImg(['chem-sz8-q4'], 'assets/exams/chem9-sz8-2026/q4.png', '甲、乙两种粒子结构示意图', 360);
  setImg(['chem-sz8-q6'], 'assets/exams/chem9-sz8-2026/q6.png', '四套科学探究实验装置①②③④', 580);
  setImg(['chem-sz8-q10'], 'assets/exams/chem9-sz8-2026/q10.png', '镁粉和锌粉与稀硫酸反应密闭容器内压强随时间变化曲线', 380);
  setImg(['chem-sz8-q11'], 'assets/exams/chem9-sz8-2026/q11.png', '甲转化为丙的微观粒子反应过程示意图及原子图例', 560);
  setImg(['chem-sz8-q12'], 'assets/exams/chem9-sz8-2026/q12.png', '菱镁矿制备高纯MgO工艺流程图一、沉淀pH表图二及FeSO4转化率温度曲线图三', 580);
  setImg(['chem-sz8-q14'], 'assets/exams/chem9-sz8-2026/q14.png', 'a、b两种物质的溶解度曲线（标示t1、t2、t3）', 400);
  setImg(['chem-sz8-q17'], 'assets/exams/chem9-sz8-2026/q17.png', '工业废水回收铜和硫酸锌工艺流程图', 580);
  setImg(['chem-sz8-q18-1'], 'assets/exams/chem9-sz8-2026/q18_1.png', '实验室常见气体发生和收集装置A-F及氯酸钾制氧数字化传感器图1、图2', 580);
  setImg(['chem-sz8-q18-3'], 'assets/exams/chem9-sz8-2026/q18_3.png', '自制制氧机装置示意图（大塑料瓶反应仓、小塑料瓶加湿仓、输氧管与鼻氧管）', 420);
  setImg(['chem-sz8-q18-2'], 'assets/exams/chem9-sz8-2026/q18_2.png', '水煤气测定氧化铁样品纯度装置A1、B、A2、C及实验增重减轻数据表', 580);
  setImg(['chem-sz8-q19'], 'assets/exams/chem9-sz8-2026/q19.png', '海水侯氏制碱法生产原理循环示意图', 560);
  setImg(['chem-sz8-q19-3'], 'assets/exams/chem9-sz8-2026/q19_3.png', '100g硫酸铜溶液滴加10%氢氧化钠溶液产生沉淀质量变化曲线（标示A点80、B点160）', 400);
  setImg(['chem-sz8-q20'], 'assets/exams/chem9-sz8-2026/q20.png', '固体样品A与固体样品B组成探究实验流程图', 580);

  // 2026.04 济南市历下区八年级地理学情调研（中考二模）(1:1 超清无水印原图+矢量图表 24/24：图1-图24及3幅官方答案结构/思维导图)
  setImg(['geo8-lx2-f1'], 'assets/exams/geo8-lx-ym2-2026/f1.png', '图1 地球公转实验演示装置（甲乙丙丁四点）', 380);
  setImg(['geo8-lx2-f2'], 'assets/exams/geo8-lx-ym2-2026/f2.png', '图2 地球公转运动结构图（4处空白框）', 580);
  setImg(['geo8-lx2-f2-ans'], 'assets/exams/geo8-lx-ym2-2026/f2_ans.png', '图2 官方标准答案完整因果链结构图（③→②→④→①）', 580);
  setImg(['geo8-lx2-f3'], 'assets/exams/geo8-lx-ym2-2026/f3.png', '图3 阳宗海与汤池河等高线地形图及完整图例', 520);
  setImg(['geo8-lx2-f4'], 'assets/exams/geo8-lx-ym2-2026/f4.png', '图4 世界主要竹子分布地及年均温等温线图', 520);
  setImg(['geo8-lx2-f5'], 'assets/exams/geo8-lx-ym2-2026/f5.png', '图5 西亚及周边区域示意图（标注①②③与甲）', 520);
  setImg(['geo8-lx2-f6'], 'assets/exams/geo8-lx-ym2-2026/f6.png', '图6 南极地区科考站分布与秦岭站水滴型垂直轴风机示意图', 580);
  setImg(['geo8-lx2-f7'], 'assets/exams/geo8-lx-ym2-2026/f7.png', '图7 甲国（澳大利亚）与乙国（巴西）人口密度分布图', 560);
  setImg(['geo8-lx2-f8'], 'assets/exams/geo8-lx-ym2-2026/f8.png', '图8 法国地形及巴黎气温曲线降水量柱状图', 560);
  setImg(['geo8-lx2-f9'], 'assets/exams/geo8-lx-ym2-2026/f9.png', '图9 我国中部六省分布示意图', 480);
  setImg(['geo8-lx2-f10'], 'assets/exams/geo8-lx-ym2-2026/f10.png', '图10 长江流域示意图（标注a b c d及宜宾/宜昌/湖口海拔）', 560);
  setImg(['geo8-lx2-f11'], 'assets/exams/geo8-lx-ym2-2026/f11.png', '图11 我国小麦、玉米分布示意图', 520);
  setImg(['geo8-lx2-f12'], 'assets/exams/geo8-lx-ym2-2026/f12.png', '图12 中国东部三大经济圈（环渤海、长三角、珠三角）示意图', 480);
  setImg(['geo8-lx2-f13'], 'assets/exams/geo8-lx-ym2-2026/f13.png', '图13 新疆于田县周边区域及沙漠玫瑰生长习性资料卡', 580);
  setImg(['geo8-lx2-f14-16'], 'assets/exams/geo8-lx-ym2-2026/f14_16.png', '图14 APEC成员分布图、图15 俄罗斯亚马尔项目示意图与图16 两洋铁路示意图', 600);
  setImg(['geo8-lx2-f17'], 'assets/exams/geo8-lx-ym2-2026/f17.png', '图17 非洲两国钱币示意图（几内亚凯乐塔水电站与马达加斯加种植水稻）', 580);
  setImg(['geo8-lx2-f18'], 'assets/exams/geo8-lx-ym2-2026/f18.png', '图18 几内亚地形、矿产与气候气温降水柱状图', 560);
  setImg(['geo8-lx2-f19'], 'assets/exams/geo8-lx-ym2-2026/f19.png', '图19 马达加斯加地形、气候及杂交水稻五空结构图', 600);
  setImg(['geo8-lx2-f19-ans'], 'assets/exams/geo8-lx-ym2-2026/f19_ans.png', '图19 第27(4)题官方标准答案结构图', 600);
  setImg(['geo8-lx2-f20-21'], 'assets/exams/geo8-lx-ym2-2026/f20_21.png', '图20 云南省地形图与图21 昆明市旅游业发展统计图', 600);
  setImg(['geo8-lx2-q28-mindmap'], 'assets/exams/geo8-lx-ym2-2026/q28_mindmap.png', '第28(2)题 昆明避寒避暑圣地四空思维导图', 580);
  setImg(['geo8-lx2-q28-mindmap-ans'], 'assets/exams/geo8-lx-ym2-2026/q28_mindmap_ans.png', '第28(2)题 官方标准答案思维导图', 580);
  setImg(['geo8-lx2-f22-23'], 'assets/exams/geo8-lx-ym2-2026/f22_23.png', '图22 我国2025年能源消费结构饼图与图23 2015-2025年石油对外依存度柱状图', 600);
  setImg(['geo8-lx2-f24'], 'assets/exams/geo8-lx-ym2-2026/f24.png', '图24 藏粤直流工程线路示意图及图例', 560);

  // 2026.04 济南市历下区八年级生物一模（学业水平第一次模拟考试）(1:1 超清去水印原图+矢量图表 18/18)
  setImg(['bio8-lx1-q2'], 'assets/exams/bio8-lx-ym1-2026/q2.png', '图一植物细胞（①-⑤）与图二动物细胞（⑥-⑨）结构示意图', 480);
  setImg(['bio8-lx1-q4'], 'assets/exams/bio8-lx-ym1-2026/q4.png', '细胞分裂a、生长b、分化c生理过程示意图', 440);
  setImg(['bio8-lx1-q8'], 'assets/exams/bio8-lx-ym1-2026/q8.png', '四幅动物剪纸作品①鱼②龟③鸟④牛', 500);
  setImg(['bio8-lx1-q9'], 'assets/exams/bio8-lx-ym1-2026/q9.png', '三种微生物示意图①噬菌体②细菌③酵母菌', 460);
  setImg(['bio8-lx1-q10'], 'assets/exams/bio8-lx-ym1-2026/q10.png', '菠菜叶横切面结构示意图（标注①-⑥）', 420);
  setImg(['bio8-lx1-q12'], 'assets/exams/bio8-lx-ym1-2026/q12.png', '探究植物三大生理功能的实验装置图一、图二与图三', 580);
  setImg(['bio8-lx1-q14'], 'assets/exams/bio8-lx-ym1-2026/q14.png', '生物繁殖方式图一组织培养、图二嫁接、图三水螅出芽生殖', 540);
  setImg(['bio8-lx1-q16'], 'assets/exams/bio8-lx-ym1-2026/q16.png', '一对夫妻体细胞中性染色体组成示意图甲XX、乙XY', 460);
  setImg(['bio8-lx1-q18'], 'assets/exams/bio8-lx-ym1-2026/q18.png', '玉米种子纵切面图一（①-⑥）与切线图二（a、b）', 480);
  setImg(['bio8-lx1-q21'], 'assets/exams/bio8-lx-ym1-2026/q21.png', '植物体根尖、木本茎、枝芽与枝条结构示意图（标注①-⑩）', 560);
  setImg(['bio8-lx1-q22'], 'assets/exams/bio8-lx-ym1-2026/q22.png', '花生果实果皮、种子与植株示意图', 400);
  setImg(['bio8-lx1-q25'], 'assets/exams/bio8-lx-ym1-2026/q25.png', '第25题四项生物学实验材料器具与方法目的对照表', 560);
  setImg(['bio8-lx1-q26'], 'assets/exams/bio8-lx-ym1-2026/q26.png', '水绵观察显微镜图一、装片步骤图二、视野图三及镜头组合a-d', 580);
  setImg(['bio8-lx1-q27'], 'assets/exams/bio8-lx-ym1-2026/q27.png', '山东栒子图一与佛慧山五种生物分类图解图二', 580);
  setImg(['bio8-lx1-q28'], 'assets/exams/bio8-lx-ym1-2026/q28.png', '大豆花和豆荚图一、种子结构图二及萌发过程图三', 580);
  setImg(['bio8-lx1-q29'], 'assets/exams/bio8-lx-ym1-2026/q29.png', '大棚草莓生理过程模式图一与夏季晴天大棚氧气含量变化曲线图二', 580);
  setImg(['bio8-lx1-q30'], 'assets/exams/bio8-lx-ym1-2026/q30.png', '蚊子发育图一、青蛙发育图二与鸟卵结构图三', 580);
  setImg(['bio8-lx1-q31'], 'assets/exams/bio8-lx-ym1-2026/q31.png', '第31题小鼠毛色三组杂交实验亲本与子代性状统计表', 540);

  // 2026.11 济南市槐荫区八年级（上）期中数学真题 (1:1 超清原卷配图 16/16)
  setImg(['jn-8-math-a-huaiyin-mid-2026-q2'], 'assets/exams/math8a-hy-mid-2026/q2.png', '2题图：平面直角坐标系第二象限云形区域', 320);
  setImg(['jn-8-math-a-huaiyin-mid-2026-q3'], 'assets/exams/math8a-hy-mid-2026/q3.png', '第3题函数图象选项A、B、C、D', 580);
  setImg(['jn-8-math-a-huaiyin-mid-2026-q6'], 'assets/exams/math8a-hy-mid-2026/q6.png', '6题图：五子棋棋盘网格（标示M、①、②）', 340);
  setImg(['jn-8-math-a-huaiyin-mid-2026-q7'], 'assets/exams/math8a-hy-mid-2026/q7.png', '7题图：实数a与b在数轴上的位置', 340);
  setImg(['jn-8-math-a-huaiyin-mid-2026-q8'], 'assets/exams/math8a-hy-mid-2026/q8.png', '第8题一次函数图象选项A、B、C、D', 540);
  setImg(['jn-8-math-a-huaiyin-mid-2026-q9'], 'assets/exams/math8a-hy-mid-2026/q9.png', '9题图：枯木葛藤缠绕圆柱体示意图', 320);
  setImg(['jn-8-math-a-huaiyin-mid-2026-q10'], 'assets/exams/math8a-hy-mid-2026/q10.png', '10题图：坐标系中旋转放大的等边三角形序列', 400);
  setImg(['jn-8-math-a-huaiyin-mid-2026-q15'], 'assets/exams/math8a-hy-mid-2026/q15.png', '15题图：甲乙两车行程y-t函数图象', 360);
  setImg(['jn-8-math-a-huaiyin-mid-2026-q16'], 'assets/exams/math8a-hy-mid-2026/q16.png', '16题图：正方形ABCD沿EF翻折示意图', 320);
  setImg(['jn-8-math-a-huaiyin-mid-2026-q19'], 'assets/exams/math8a-hy-mid-2026/q19.png', '19题图：-5到5平面直角坐标系网格', 380);
  setImg(['jn-8-math-a-huaiyin-mid-2026-q20'], 'assets/exams/math8a-hy-mid-2026/q20.png', '20题图：定滑轮A、滑块B与物体C物理实验图', 300);
  setImg(['jn-8-math-a-huaiyin-mid-2026-q21'], 'assets/exams/math8a-hy-mid-2026/q21.png', '21题图：正比例函数与一次函数AB交于点P', 320);
  setImg(['jn-8-math-a-huaiyin-mid-2026-q22'], 'assets/exams/math8a-hy-mid-2026/q22.png', '22题图：公园池塘测距三角形ACD示意图', 280);
  setImg(['jn-8-math-a-huaiyin-mid-2026-q24'], 'assets/exams/math8a-hy-mid-2026/q24.png', '24题图1-4：赵爽弦图、斜边高、梯形无字证明与勾股风车', 580);
  setImg(['jn-8-math-a-huaiyin-mid-2026-q25'], 'assets/exams/math8a-hy-mid-2026/q25.png', '第25题友好函数对应值表及图1、备用图坐标系网格', 580);
  setImg(['jn-8-math-a-huaiyin-mid-2026-q26'], 'assets/exams/math8a-hy-mid-2026/q26.png', '26题图与26题备用图：直线AB与AC综合动点几何图', 580);

  // 2026.06 济南市槐荫区八年级（下）期末数学真题 (1:1 超清原卷配图 10/10，含全彩六角宫灯与手影戏)
  setImg(['jn-8-math-b-huaiyin-fin-2026-q2'], 'assets/exams/math8b-hy-fin-2026/q2.png', '2题图：中国传统六角宫灯全彩实景、正六棱柱及正面视图选项A-D', 580);
  setImg(['jn-8-math-b-huaiyin-fin-2026-q7'], 'assets/exams/math8b-hy-fin-2026/q7.png', '7题图：直角三角形ABC斜边中线CD', 300);
  setImg(['jn-8-math-b-huaiyin-fin-2026-q8'], 'assets/exams/math8b-hy-fin-2026/q8.png', '8题图：正方形ABCD与等边三角形CDE', 280);
  setImg(['jn-8-math-b-huaiyin-fin-2026-q10'], 'assets/exams/math8b-hy-fin-2026/q10.png', '10题图：60度菱形ABCD中点连线交于点G', 340);
  setImg(['jn-8-math-b-huaiyin-fin-2026-q12'], 'assets/exams/math8b-hy-fin-2026/q12.jpg', '12题图：传统手影戏全彩实景图', 340);
  setImg(['jn-8-math-b-huaiyin-fin-2026-q16'], 'assets/exams/math8b-hy-fin-2026/q16.png', '16题图：矩形纸片ABCD多次折叠几何图', 400);
  setImg(['jn-8-math-b-huaiyin-fin-2026-q20'], 'assets/exams/math8b-hy-fin-2026/q20.png', '20题图：平行四边形ABCD对角线BD与垂线AE、CF', 340);
  setImg(['jn-8-math-b-huaiyin-fin-2026-q22'], 'assets/exams/math8b-hy-fin-2026/q22.png', '22题图：平行四边形ABCD中点M与MB=MC', 300);
  setImg(['jn-8-math-b-huaiyin-fin-2026-q25'], 'assets/exams/math8b-hy-fin-2026/q25.png', '25题图1、图2与备用图：矩形ABOD双动点坐标系图', 580);
  setImg(['jn-8-math-b-huaiyin-fin-2026-q26'], 'assets/exams/math8b-hy-fin-2026/q26.png', '26题图1、图2与备用图：正方形ABCD旋转90度综合几何图', 580);

  // 2026.01 济南市历下区七年级（上）期末数学学情调研真题 (1:1 超清原卷配图+高清矢量表格 12/12)
  setImg(['math7-lx-fin-q2', 'jn-7-math-a-lixia-fin-2026-q2'], 'assets/exams/math7a-lx-fin-2026/q2.png', '第2题图：临沭柳编工艺品选项A-D及旋转截面图', 560);
  setImg(['math7-lx-fin-q8', 'jn-7-math-a-lixia-fin-2026-q8'], 'assets/exams/math7a-lx-fin-2026/q8.png', '第8题图：2020-2024年国内生产总值及其增长速度统计图', 540);
  setImg(['math7-lx-fin-q9'], 'assets/exams/math7a-lx-fin-2026/q9.png', '第9题：某地天然气阶梯收费方案表', 580);
  setImg(['math7-lx-fin-q10', 'jn-7-math-a-lixia-fin-2026-q10'], 'assets/exams/math7a-lx-fin-2026/q10.png', '第10题图：图形①至④黑色与白色小圆点规律排列图', 520);
  setImg(['math7-lx-fin-q14', 'jn-7-math-a-lixia-fin-2026-q14'], 'assets/exams/math7a-lx-fin-2026/q14.png', '第14题图：正方形扩建与长方形改造面积对比图', 480);
  setImg(['math7-lx-fin-q15', 'jn-7-math-a-lixia-fin-2026-q15'], 'assets/exams/math7a-lx-fin-2026/q15.png', '第15题图：双正方形摆放与阴影面积数形结合图', 400);
  setImg(['math7-lx-fin-q19', 'jn-7-math-a-lixia-fin-2026-q19'], 'assets/exams/math7a-lx-fin-2026/q19.png', '第19题图：大明湖超然楼P方位角示意图', 360);
  setImg(['math7-lx-fin-q21', 'jn-7-math-a-lixia-fin-2026-q21'], 'assets/exams/math7a-lx-fin-2026/q21.png', '第21题图：长方形苗圃四周向外扩建x米示意图', 380);
  setImg(['math7-lx-fin-q22'], 'assets/exams/math7a-lx-fin-2026/q22.png', '第22题：公园团体优惠购票方案表格', 460);
  setImg(['math7-lx-fin-q23', 'jn-7-math-a-lixia-fin-2026-q23'], 'assets/exams/math7a-lx-fin-2026/q23.png', '第23题：七年级必读名著阅读数量40人原始数据表及条形、扇形统计图', 580);
  setImg(['math7-lx-fin-q24', 'jn-7-math-a-lixia-fin-2026-q24'], 'assets/exams/math7a-lx-fin-2026/q24.png', '第24题图1、图2、图3及备用图：三角板旋转角度探究图', 580);
  setImg(['math7-lx-fin-q25', 'jn-7-math-a-lixia-fin-2026-q25'], 'assets/exams/math7a-lx-fin-2026/q25.png', '第25题图：线段AB及其延长线上点P、C、M位置图', 520);

  // 2026.06 济南市高新区七年级（下）期末数学真题 (1:1 超清原卷配图+矢量表 12/12)
  setImg(['jn-7-math-b-gaoxin-fin-2026-q5'], 'assets/exams/math7b-gx-fin-2026/q5.png', '第5题：平行线AB、CD被直线EF所截角度图', 280);
  setImg(['jn-7-math-b-gaoxin-fin-2026-q8'], 'assets/exams/math7b-gx-fin-2026/q8.png', '第8题图：电线杆DE与等长固定绳AB、AC', 280);
  setImg(['jn-7-math-b-gaoxin-fin-2026-q9'], 'assets/exams/math7b-gx-fin-2026/q9.png', '第9题图：自动感应门感应器A与学生CD距离示意图', 300);
  setImg(['jn-7-math-b-gaoxin-fin-2026-q11'], 'assets/exams/math7b-gx-fin-2026/q11.png', '第11题图：长方形ABCD动点P与三角形MPC', 360);
  setImg(['jn-7-math-b-gaoxin-fin-2026-q12'], 'assets/exams/math7b-gx-fin-2026/q12.png', '第12题图：直角三角形ACB角平分线AD、BE与垂线PF', 340);
  setImg(['jn-7-math-b-gaoxin-fin-2026-q15'], 'assets/exams/math7b-gx-fin-2026/q15.png', '第15题：红薯幼苗栽种数量y与人数x变化关系表', 520);
  setImg(['jn-7-math-b-gaoxin-fin-2026-q17'], 'assets/exams/math7b-gx-fin-2026/q17.png', '第17题：三角形ABC角平分线AD示意图', 300);
  setImg(['jn-7-math-b-gaoxin-fin-2026-q21'], 'assets/exams/math7b-gx-fin-2026/q21.png', '第21题：钝角三角形ABC作图题原图', 300);
  setImg(['jn-7-math-b-gaoxin-fin-2026-q22'], 'assets/exams/math7b-gx-fin-2026/q22.png', '第22题：平行线与射线AH、DE角度证明图', 320);
  setImg(['jn-7-math-b-gaoxin-fin-2026-q23'], 'assets/exams/math7b-gx-fin-2026/q23.png', '第23题：直角三角形ABC与CDE全等证明图', 300);
  setImg(['jn-7-math-b-gaoxin-fin-2026-q25'], 'assets/exams/math7b-gx-fin-2026/q25.png', '第25题：角平分线AD与平行线EG构造等腰三角形AFG图', 300);
  setImg(['jn-7-math-b-gaoxin-fin-2026-q29'], 'assets/exams/math7b-gx-fin-2026/q29.png?v=1', '第29题图①：三角形ABC、中线AD和延长线DE；图②：三角形ABC、中线AD和线段BG', 600);
  setImg(['jn-7-math-b-gaoxin-fin-2026-q27'], 'assets/exams/math7b-gx-fin-2026/q27.png', '第27题：边长10cm正方形四角剪去小正方形阴影图', 280);

  // 2026.06 济南市市中区七年级（下）期末数学真题 (1:1 超清原卷配图+矢量表 16/16)
  setImg(['math7b-sz26-q1'], 'assets/exams/math7b-sz-fin-2026/q1.png', '第1题：四幅马年主题剪纸作品选项A-D', 580);
  setImg(['math7b-sz26-q8'], 'assets/exams/math7b-sz-fin-2026/q8.png', '第8题图：书架两摞书与等腰直角三角板距离示意图', 420);
  setImg(['math7b-sz26-q9'], 'assets/exams/math7b-sz-fin-2026/q9.png', '第9题图：直角三角形ABC向外作三个正方形与阴影三角形ANM', 320);
  setImg(['math7b-sz26-q10'], 'assets/exams/math7b-sz-fin-2026/q10.png', '第10题图1与图2：动点P、Q相向运动距离-时间函数图象', 560);
  setImg(['math7b-sz26-q12'], 'assets/exams/math7b-sz-fin-2026/q12.png', '第12题图：用频率估计概率折线统计图', 380);
  setImg(['math7b-sz26-q13'], 'assets/exams/math7b-sz-fin-2026/q13.png', '第13题图：直角三角形ABC角平分线BD示意图', 360);
  setImg(['math7b-sz26-q14'], 'assets/exams/math7b-sz-fin-2026/q14.png', '第14题：汽车行驶时间t与油箱剩余油量Q试验数据表', 540);
  setImg(['math7b-sz26-q15'], 'assets/exams/math7b-sz-fin-2026/q15.png', '第15题：等腰三角形ABC角平分线CD与双动点E、F最小值图', 400);
  setImg(['math7b-sz26-q18'], 'assets/exams/math7b-sz-fin-2026/q18.png', '第18题：五角形几何全等证明原图', 280);
  setImg(['math7b-sz26-q19'], 'assets/exams/math7b-sz-fin-2026/q19.png', '第19题：8x8正方形网格中格点三角形ABC与对称轴直线l', 400);
  setImg(['math7b-sz26-q20'], 'assets/exams/math7b-sz-fin-2026/q20.png', '第20题：测量公园池塘两端A、B距离示意图', 280);
  setImg(['math7b-sz26-q21'], 'assets/exams/math7b-sz-fin-2026/q21.png', '第21题图1与图2：9等份数字转盘与红绿120度转盘', 440);
  setImg(['math7b-sz26-q22'], 'assets/exams/math7b-sz-fin-2026/q22.png', '第22题：饭堂汤碗平放与叠放高度调研信息表（含图1、图2）', 580);
  setImg(['math7b-sz26-q23'], 'assets/exams/math7b-sz-fin-2026/q23.png', '第23题图1、图2与图3：数形结合乘法公式及等腰直角三角形拓展图', 560);
  setImg(['math7b-sz26-q24'], 'assets/exams/math7b-sz-fin-2026/q24.png', '第24题原图与备用图：直角三角形ABC动点P运动几何图', 580);
  setImg(['math7b-sz26-q25'], 'assets/exams/math7b-sz-fin-2026/q25.png', '第25题图1、图2与图3：等边三角形全等探究与拓展应用图', 580);

  // 2026.04 济南市市中区九年级数学一模真题 (1:1 超清去水印原卷配图 15/15)
  setImg(['math9-sz1-q2'], 'assets/exams/math9-sz-ym1-2026/q2.png', '第2题：西周云纹青铜大铙实物图1、示意图2及视图选项A-D', 580);
  setImg(['math9-sz1-q4'], 'assets/exams/math9-sz-ym1-2026/q4.png', '第4题：济南特色图案泉标、荷花、解放阁与黑虎泉虎头', 580);
  setImg(['math9-sz1-q5'], 'assets/exams/math9-sz-ym1-2026/q5.png', '第5题：机械零件平行线AB、CD与垂线DE角度示意图', 300);
  setImg(['math9-sz1-q9'], 'assets/exams/math9-sz-ym1-2026/q9.png', '第9题：三角形ABC角平分线与垂直平分线尺规作图题图', 380);
  setImg(['math9-sz1-q12'], 'assets/exams/math9-sz-ym1-2026/q12.png', '第12题图：正八边形等分阴影转盘概率图', 300);
  setImg(['math9-sz1-q13'], 'assets/exams/math9-sz-ym1-2026/q13.png', '第13题图：正六边形顶点为圆心阴影扇形面积图', 340);
  setImg(['math9-sz1-q14'], 'assets/exams/math9-sz-ym1-2026/q14.png', '第14题图1与图2：万架无人机表演实景与飞行高度函数图象', 500);
  setImg(['math9-sz1-q15'], 'assets/exams/math9-sz-ym1-2026/q15.png', '第15题图：矩形ABCD沿EF翻折动点最小值几何图', 320);
  setImg(['math9-sz1-q18'], 'assets/exams/math9-sz-ym1-2026/q18.png', '第18题：平行四边形ABCD对角线AC上点E、F全等证明图', 360);
  setImg(['math9-sz1-q19'], 'assets/exams/math9-sz-ym1-2026/q19.png', '第19题图1与图2：抬启式水龙头实景与三角函数解直角三角形示意图', 560);
  setImg(['math9-sz1-q20'], 'assets/exams/math9-sz-ym1-2026/q20.png', '第20题：以直角三角形高CD为直径的圆切线证明几何图', 400);
  setImg(['math9-sz1-q21'], 'assets/exams/math9-sz-ym1-2026/q21.png', '第21题：阳光体育测试项目人数统计表与扇形统计图', 560);
  setImg(['math9-sz1-q23'], 'assets/exams/math9-sz-ym1-2026/q23.png', '第23题图1与图2：一次函数与反比例函数及直角三角形AHC综合图', 560);
  setImg(['math9-sz1-q24'], 'assets/exams/math9-sz-ym1-2026/q24.png', '第24题图与备用图：二次函数抛物线平移及动点角度压轴图', 560);
  setImg(['math9-sz1-q25'], 'assets/exams/math9-sz-ym1-2026/q25.png', '第25题图1至图4：等腰直角三角形旋转探究与平行四边形压轴图', 580);

  // 2026.06 济南市历下区七年级（下）期末数学学情调研真题 (1:1 超清原卷配图+矢量表 17/17)
  setImg(['math7b-lx-q2'], 'assets/exams/math7b-lx-fin-2026/q2.png', '第2题：四幅中国传统玉器示意图选项A-D', 580);
  setImg(['math7b-lx-q4'], 'assets/exams/math7b-lx-fin-2026/q4.png', '第4题图：水杯截面与吸管平行线角度示意图', 280);
  setImg(['math7b-lx-q5'], 'assets/exams/math7b-lx-fin-2026/q5.png', '第5题图：三角形ABD与ACD全等判定图', 280);
  setImg(['math7b-lx-q7'], 'assets/exams/math7b-lx-fin-2026/q7.png', '第7题图：数轴原点画弧与垂线BC示意图', 360);
  setImg(['math7b-lx-q8'], 'assets/exams/math7b-lx-fin-2026/q8.png', '第8题图：8m×4m×4m长方体表面最短爬行路程图', 360);
  setImg(['math7b-lx-q9'], 'assets/exams/math7b-lx-fin-2026/q9.png', '第9题图：数学测量日测教学楼四楼高度实景与几何示意图', 540);
  setImg(['math7b-lx-q10'], 'assets/exams/math7b-lx-fin-2026/q10.png', '第10题图：等边三角形ABC角平分线与动点最小值图', 340);
  setImg(['math7b-lx-q13'], 'assets/exams/math7b-lx-fin-2026/q13.png', '第13题图：平行线与角平分线BD角度计算图', 320);
  setImg(['math7b-lx-q14'], 'assets/exams/math7b-lx-fin-2026/q14.png', '第14题图：长方形ABCD双动点变梯形面积图', 340);
  setImg(['math7b-lx-q15'], 'assets/exams/math7b-lx-fin-2026/q15.png', '第15题图：直角三角形斜边中点D与DE垂直DF图', 360);
  setImg(['math7b-lx-q17'], 'assets/exams/math7b-lx-fin-2026/q17.png', '第17题图：平行线AB、EF与三角形全等证明图', 340);
  setImg(['math7b-lx-q19'], 'assets/exams/math7b-lx-fin-2026/q19.png', '第19题图：6×6正方形网格中格点三角形ABC与对称轴l', 340);
  setImg(['math7b-lx-q20'], 'assets/exams/math7b-lx-fin-2026/q20.png', '第20题图1与图2：幸运刮奖1至9数字九宫格图', 520);
  setImg(['math7b-lx-q21'], 'assets/exams/math7b-lx-fin-2026/q21.png', '第21题：同省快递包裹质量与运费标准表', 520);
  setImg(['math7b-lx-q22'], 'assets/exams/math7b-lx-fin-2026/q22.png', '第22题图：正方形ABCD与三角形AEF勾股定理图', 300);
  setImg(['math7b-lx-q24'], 'assets/exams/math7b-lx-fin-2026/q24.png', '第24题图1与图2：甲乙双区长方体水池注排水高度图象', 560);
  setImg(['math7b-lx-q25'], 'assets/exams/math7b-lx-fin-2026/q25.png', '第25题图1、图2与图3：三角形轴对称综合压轴图', 580);

  // 2025.04 济南市历城区九年级数学一模真题 (1:1 超清原卷配图+高清矢量图/表 16/16)
  setImg(['jn-9-math-b-licheng-mock1-2025-q3'], 'assets/exams/math9b-lc-mock1-2025/q3.png', '第3题：圆锥、圆柱、正方体与正四棱台三视图选项A-D', 580);
  setImg(['jn-9-math-b-licheng-mock1-2025-q4'], 'assets/exams/math9b-lc-mock1-2025/q4.png', '第4题：平行线AB、CD与角平分线EG角度图', 380);
  setImg(['jn-9-math-b-licheng-mock1-2025-q8'], 'assets/exams/math9b-lc-mock1-2025/q8.png', '第8题：一次函数与反比例函数同一坐标系图象选项A-D', 580);
  setImg(['jn-9-math-b-licheng-mock1-2025-q9'], 'assets/exams/math9b-lc-mock1-2025/q9.png', '第9题：平行四边形ABCD尺规作角平分线与线段PQ长度图', 340);
  setImg(['jn-9-math-b-licheng-mock1-2025-q12'], 'assets/exams/math9b-lc-mock1-2025/q12.png?v=1', '第12题补画的地板图：9块同样大小的方砖，其中3块是阴影', 230);
  setImg(['jn-9-math-b-licheng-mock1-2025-q13'], 'assets/exams/math9b-lc-mock1-2025/q13.png', '第13题：圆内接正六边形ABCDEF阴影面积图', 300);
  setImg(['jn-9-math-b-licheng-mock1-2025-q14'], 'assets/exams/math9b-lc-mock1-2025/q14.png', '第14题：甲乙两货车相向而行距离-时间折线图', 320);
  setImg(['jn-9-math-b-licheng-mock1-2025-q15'], 'assets/exams/math9b-lc-mock1-2025/q15.png', '第15题：矩形ABCD沿AE翻折求线段EM长度图', 360);
  setImg(['jn-9-math-b-licheng-mock1-2025-q17'], 'assets/exams/math9b-lc-mock1-2025/q17.png', '第17题：解不等式组表示解集数轴图', 460);
  setImg(['jn-9-math-b-licheng-mock1-2025-q18'], 'assets/exams/math9b-lc-mock1-2025/q18.png', '第18题：菱形ABCD延长线全等证明图', 340);
  setImg(['jn-9-math-b-licheng-mock1-2025-q19'], 'assets/exams/math9b-lc-mock1-2025/q19.png', '第19题：光线从空气斜射入水池折射测量示意图', 420);
  setImg(['jn-9-math-b-licheng-mock1-2025-q20'], 'assets/exams/math9b-lc-mock1-2025/q20.png', '第20题：直线l切圆O于点A及弦EF长度求解图', 340);
  setImg(['jn-9-math-b-licheng-mock1-2025-q21'], 'assets/exams/math9b-lc-mock1-2025/q21.png', '第21题：50户家庭月均用水量频数分布表、扇形统计图与均值表', 580);
  setImg(['jn-9-math-b-licheng-mock1-2025-q22'], 'assets/exams/math9b-lc-mock1-2025/q22.png', '第22题：A、B两种食品每50g营养成分表', 520);
  setImg(['jn-9-math-b-licheng-mock1-2025-q23'], 'assets/exams/math9b-lc-mock1-2025/q23.png', '第23题图1与备用图：一次函数与反比例函数综合图', 560);
  setImg(['jn-9-math-b-licheng-mock1-2025-q24'], 'assets/exams/math9b-lc-mock1-2025/q24.png', '第24题图1、图2与图3：等腰直角三角形手拉手相似与最值图', 580);
  setImg(['jn-9-math-b-licheng-mock1-2025-q25'], 'assets/exams/math9b-lc-mock1-2025/q25.png', '第25题原图与备用图：抛物线角平分线与动点轨迹压轴图', 560);

  // 2025.07 济南市历下区七年级（下）期末数学真题 (1:1 去水印超清原卷配图+矢量表 18/18)
  setImg(['math7b-lx25-q2'], 'assets/exams/math7b-lx-fin-2025/q2.png', '第2题：四幅中国传统纹样图案选项A-D', 580);
  setImg(['math7b-lx25-q4'], 'assets/exams/math7b-lx-fin-2025/q4.png', '第4题图：直尺、30度三角板与木工角尺平行线角度图', 340);
  setImg(['math7b-lx25-q5'], 'assets/exams/math7b-lx-fin-2025/q5.png', '第5题图：四边形ABCD对角线AC平分角BAD全等判定图', 260);
  setImg(['math7b-lx25-q7'], 'assets/exams/math7b-lx-fin-2025/q7.png', '第7题图：校园农场四边形菜地ABCD面积图', 280);
  setImg(['math7b-lx25-q8'], 'assets/exams/math7b-lx-fin-2025/q8.png', '第8题图：某地一天内潮水高度随时间变化曲线图', 540);
  setImg(['math7b-lx25-q9'], 'assets/exams/math7b-lx-fin-2025/q9.png', '第9题图：三角形ABC角平分线尺规作图求AB长', 280);
  setImg(['math7b-lx25-q10'], 'assets/exams/math7b-lx-fin-2025/q10.png', '第10题图：30度角将军饮马三段折线最小值图', 300);
  setImg(['math7b-lx25-q13'], 'assets/exams/math7b-lx-fin-2025/q13.png', '第13题图：数轴原点垂线与圆弧交点C示意图', 360);
  setImg(['math7b-lx25-q14'], 'assets/exams/math7b-lx-fin-2025/q14.png', '第14题图：三角形ABC底边高AD与动点P面积图', 260);
  setImg(['math7b-lx25-q15'], 'assets/exams/math7b-lx-fin-2025/q15.png', '第15题图：长方形纸片ABCD沿AM翻折直角三角形图', 320);
  setImg(['math7b-lx25-q17'], 'assets/exams/math7b-lx-fin-2025/q17.png', '第17题图：三角形ABC与ADE平行全等证明图', 300);
  setImg(['math7b-lx25-q19'], 'assets/exams/math7b-lx-fin-2025/q19.png', '第19题图：十等分数字转盘与小颖游戏经验提示图', 560);
  setImg(['math7b-lx25-q20'], 'assets/exams/math7b-lx-fin-2025/q20.png', '第20题图：等腰三角形ABC底边中点D与点E求角度图', 280);
  setImg(['math7b-lx25-q21'], 'assets/exams/math7b-lx-fin-2025/q21.png', '第21题图：正方形网格格点A、B与对称轴l作图题图', 380);
  setImg(['math7b-lx25-q22'], 'assets/exams/math7b-lx-fin-2025/q22.png', '第22题：超市购物车叠放长度数据表与扶梯示意图', 560);
  setImg(['math7b-lx25-q23'], 'assets/exams/math7b-lx-fin-2025/q23.png', '第23题图1：小轩房间衣柜书柜与扫地机器人入口尺寸平面图', 460);
  setImg(['math7b-lx25-q24'], 'assets/exams/math7b-lx-fin-2025/q24.png', '第24题图1、图2与图3：小石潭花圃石塔行程路线及双函数图象', 580);
  setImg(['math7b-lx25-q25'], 'assets/exams/math7b-lx-fin-2025/q25.png', '第25题图1、图2与图3：等腰三角形轴对称综合压轴图', 560);

  // 2026.11 济南市历下区九年级数学期中考试真题 (1:1 超清原卷配图+矢量图/表 18/18)
  setImg(['math9-lx-mid-q2'], 'assets/exams/math9-lx-mid-2026/q2.png', '第2题图：平行线a、b、c截直线m、n成比例线段图', 320);
  setImg(['math9-lx-mid-q4'], 'assets/exams/math9-lx-mid-2026/q4.png', '第4题图：相似四边形ABCD与A\'B\'C\'D\'角度图', 340);
  setImg(['math9-lx-mid-q5'], 'assets/exams/math9-lx-mid-2026/q5.png', '第5题：4×4正方形网格相似三角形选项A-D与原图', 560);
  setImg(['math9-lx-mid-q8'], 'assets/exams/math9-lx-mid-2026/q8.png', '第8题：一次函数与二次函数同坐标系图象选项A-D', 580);
  setImg(['math9-lx-mid-q9'], 'assets/exams/math9-lx-mid-2026/q9.png', '第9题图：72度黄金等腰三角形尺规作图构造等腰梯形图', 320);
  setImg(['math9-lx-mid-q10'], 'assets/exams/math9-lx-mid-2026/q10.png', '第10题图：顶点(-2,-9a)二次函数图象性质判断图', 300);
  setImg(['math9-lx-mid-q12'], 'assets/exams/math9-lx-mid-2026/q12.png', '第12题图：三角形ABC中点D构成相似三角形条件图', 280);
  setImg(['math9-lx-mid-q13'], 'assets/exams/math9-lx-mid-2026/q13.png', '第13题图：二次函数y=x²-4x+3图象与不等式解集图', 280);
  setImg(['math9-lx-mid-q14'], 'assets/exams/math9-lx-mid-2026/q14.png', '第14题图：墙角用16m篱笆围矩形最大面积示意图', 320);
  setImg(['math9-lx-mid-q15'], 'assets/exams/math9-lx-mid-2026/q15.png', '第15题图：矩形ABCD沿CE翻折求DG长度图', 360);
  setImg(['math9-lx-mid-q17'], 'assets/exams/math9-lx-mid-2026/q17.png', '第17题图：矩形ABCD一线三垂直相似求FC长', 400);
  setImg(['math9-lx-mid-q18'], 'assets/exams/math9-lx-mid-2026/q18.png', '第18题图：平面直角坐标系四边形OABC位似变换图', 380);
  setImg(['math9-lx-mid-q19'], 'assets/exams/math9-lx-mid-2026/q19.png', '第19题：竖直上抛物体高度h与运动时间t数据表', 520);
  setImg(['math9-lx-mid-q21'], 'assets/exams/math9-lx-mid-2026/q21.png', '第21题图：直立柱子AB、CD与交叉固定钢筋求MN距离图', 340);
  setImg(['math9-lx-mid-q22'], 'assets/exams/math9-lx-mid-2026/q22.png', '第22题图：公园抛物线拱形景观门坐标系图', 320);
  setImg(['math9-lx-mid-q23'], 'assets/exams/math9-lx-mid-2026/q23.png', '第23题图：等腰三角形ABC双动点相似分类讨论图', 380);
  setImg(['math9-lx-mid-q24'], 'assets/exams/math9-lx-mid-2026/q24.png', '第24题图1、图2与备用图：二次函数垂线段最值与45度角压轴图', 580);
  setImg(['math9-lx-mid-q25'], 'assets/exams/math9-lx-mid-2026/q25.png', '第25题图1与图2：60度菱形相似证明综合压轴图', 580);

  // 2026.01 济南市历下区九年级数学期末考试（学情调研）真题 (1:1 超清原卷配图 18/18)
  setImg(['math9-lx-fin-q1'], 'assets/exams/math9-lx-fin-2026/q1.png', '第1题图：月壤砖示意图及主视图选项A-D', 580);
  setImg(['math9-lx-fin-q3'], 'assets/exams/math9-lx-fin-2026/q3.png', '第3题图：正方形网格格点三角形ABC求tanA', 280);
  setImg(['math9-lx-fin-q4'], 'assets/exams/math9-lx-fin-2026/q4.png', '第4题图：圆O圆心角AOB与圆周角ACB', 260);
  setImg(['math9-lx-fin-q6'], 'assets/exams/math9-lx-fin-2026/q6.png', '第6题图：圆O内接正五边形ABCDE与OC连线', 260);
  setImg(['math9-lx-fin-q7'], 'assets/exams/math9-lx-fin-2026/q7.png', '第7题图：二次函数y=ax²+bx+c图象', 260);
  setImg(['math9-lx-fin-q8'], 'assets/exams/math9-lx-fin-2026/q8.png', '第8题图：90度扇形AOB与阴影部分面积图', 280);
  setImg(['math9-lx-fin-q9'], 'assets/exams/math9-lx-fin-2026/q9.png', '第9题图：等边三角形ABC动点D、E与60度角最值图', 280);
  setImg(['math9-lx-fin-q13'], 'assets/exams/math9-lx-fin-2026/q13.png', '第13题图：圆O内接四边形ABCD', 260);
  setImg(['math9-lx-fin-q14'], 'assets/exams/math9-lx-fin-2026/q14.png', '第14题图：二次函数y=ax²+2ax+c部分图象', 260);
  setImg(['math9-lx-fin-q15'], 'assets/exams/math9-lx-fin-2026/q15.png', '第15题图：120度等腰三角形纸片ABC折叠图', 360);
  setImg(['math9-lx-fin-q17'], 'assets/exams/math9-lx-fin-2026/q17.png', '第17题图：平行线DE与角平分线AF相似三角形图', 340);
  setImg(['math9-lx-fin-q18'], 'assets/exams/math9-lx-fin-2026/q18.png', '第18题图：等腰三角形ABC与高BD三角函数图', 340);
  setImg(['math9-lx-fin-q20'], 'assets/exams/math9-lx-fin-2026/q20.png', '第20题图：地铁出入口楼梯通道与无障碍通道坡度图', 460);
  setImg(['math9-lx-fin-q21'], 'assets/exams/math9-lx-fin-2026/q21.png', '第21题图：直角三角形ABC与以BD为直径相切圆O图', 400);
  setImg(['math9-lx-fin-q22'], 'assets/exams/math9-lx-fin-2026/q22.png', '第22题图：消防实战演练水枪喷水抛物线与高楼坐标系图', 300);
  setImg(['math9-lx-fin-q23'], 'assets/exams/math9-lx-fin-2026/q23.png', '第23题图1、图2与图3：正方形平移与反比例函数综合图', 580);
  setImg(['math9-lx-fin-q24'], 'assets/exams/math9-lx-fin-2026/q24.png', '第24题图与备用图：抛物线与垂线对称点综合压轴图', 560);
  setImg(['math9-lx-fin-q25'], 'assets/exams/math9-lx-fin-2026/q25.png', '第25题图1、图2与图3：矩形相似与中点最值几何压轴图', 580);

  // 2026.06 济南市槐荫区七年级（下）期末数学质量检测真题 (1:1 超清原卷配图 20/20，补齐第1题剪纸图)
  setImg(['jn-7-math-b-huaiyin-fin-2026-q1'], 'assets/exams/math7b-hy-fin-2026/q1.png', '第1题：四幅马年剪纸图案选项A-D', 580);
  setImg(['jn-7-math-b-huaiyin-fin-2026-q5'], 'assets/exams/math7b-hy-fin-2026/q5.png', '第5题图：平行线l1、l2与直角三角形求角2', 360);
  setImg(['jn-7-math-b-huaiyin-fin-2026-q7'], 'assets/exams/math7b-hy-fin-2026/q7.png', '第7题图：三角形ABC与A1B1C1关于直线MN对称图', 340);
  setImg(['jn-7-math-b-huaiyin-fin-2026-q8'], 'assets/exams/math7b-hy-fin-2026/q8.png', '第8题图：角平分线BD与BC垂直平分线DE求角C', 340);
  setImg(['jn-7-math-b-huaiyin-fin-2026-q9'], 'assets/exams/math7b-hy-fin-2026/q9.png', '第9题图：甲乙90米游泳池往返距离与时间关系折线图', 420);
  setImg(['jn-7-math-b-huaiyin-fin-2026-q10'], 'assets/exams/math7b-hy-fin-2026/q10.png', '第10题图：等腰直角三角形一线三垂直几何综合图', 300);
  setImg(['jn-7-math-b-huaiyin-fin-2026-q11'], 'assets/exams/math7b-hy-fin-2026/q11.png', '第11题图：木雕蝴蝶轴对称图形', 320);
  setImg(['jn-7-math-b-huaiyin-fin-2026-q13'], 'assets/exams/math7b-hy-fin-2026/q13.png', '第13题图：长方形纸片ABCD沿EF折叠求角度', 280);
  setImg(['jn-7-math-b-huaiyin-fin-2026-q14'], 'assets/exams/math7b-hy-fin-2026/q14.png', '第14题图：直角三角形角平分线AD求三角形ABD面积', 320);
  setImg(['jn-7-math-b-huaiyin-fin-2026-q15'], 'assets/exams/math7b-hy-fin-2026/q15.png', '第15题图：中线AD倍长至E构造全等三角形求周长', 360);
  setImg(['jn-7-math-b-huaiyin-fin-2026-q16'], 'assets/exams/math7b-hy-fin-2026/q16.png', '第16题图：垂直平分线DE动点M求AM+MC最小值', 380);
  setImg(['jn-7-math-b-huaiyin-fin-2026-q17'], 'assets/exams/math7b-hy-fin-2026/q17.png', '第17题图：线段CD垂直平分线AB与点E距离图', 360);
  setImg(['jn-7-math-b-huaiyin-fin-2026-q18'], 'assets/exams/math7b-hy-fin-2026/q18.png', '第18题图：正方形网格格点三角形ABC与对称轴m', 340);
  setImg(['jn-7-math-b-huaiyin-fin-2026-q19'], 'assets/exams/math7b-hy-fin-2026/q19.png', '第19题图：等腰三角形ABC与高AD三线合一求角度', 400);
  setImg(['jn-7-math-b-huaiyin-fin-2026-q20'], 'assets/exams/math7b-hy-fin-2026/q20.png', '第20题图：利用全等三角形测量水池两点AB距离示意图', 400);
  setImg(['jn-7-math-b-huaiyin-fin-2026-q21'], 'assets/exams/math7b-hy-fin-2026/q21.png', '第21题图：小明骑单车折返文具店离家距离与时间关系图', 440);
  setImg(['jn-7-math-b-huaiyin-fin-2026-q22'], 'assets/exams/math7b-hy-fin-2026/q22.png', '第22题：A、B两队初赛成绩记录表与箱线图', 580);
  setImg(['jn-7-math-b-huaiyin-fin-2026-q24'], 'assets/exams/math7b-hy-fin-2026/q24.png', '第24题图：平行线AB、CD与角平分线EF角度证明图', 380);
  setImg(['jn-7-math-b-huaiyin-fin-2026-q25'], 'assets/exams/math7b-hy-fin-2026/q25.png', '第25题图：等腰三角形腰AB垂直平分线MN综合图', 340);
  setImg(['jn-7-math-b-huaiyin-fin-2026-q26'], 'assets/exams/math7b-hy-fin-2026/q26.png', '第26题图1与图2：等腰直角三角形手拉手全等压轴图', 580);

  // 2026.04 济南市历下区九年级数学二模真题 (1:1 去水印超清原卷配图+高清矢量图 17/17)
  setImg(['math-lx2-q2'], 'assets/exams/math9-lx-ym2-2026/q2.png', '第2题图：校园防冲撞升降柱示意图', 260);
  setImg(['math-lx2-q4-a'], 'assets/exams/math9-lx-ym2-2026/q4_a.png', '第4题选项A：中心对称S形曲线', 160);
  setImg(['math-lx2-q4-b'], 'assets/exams/math9-lx-ym2-2026/q4_b.png', '第4题选项B：轴对称三叶曲线', 160);
  setImg(['math-lx2-q4-c'], 'assets/exams/math9-lx-ym2-2026/q4_c.png', '第4题选项C：螺旋线', 160);
  setImg(['math-lx2-q4-d'], 'assets/exams/math9-lx-ym2-2026/q4_d.png', '第4题选项D：双纽线', 160);
  setImg(['math-lx2-q5'], 'assets/exams/math9-lx-ym2-2026/q5.png', '第5题图：平面直角坐标系网格与点A(-1,1)', 300);
  setImg(['math-lx2-q9'], 'assets/exams/math9-lx-ym2-2026/q9.png', '第9题图：等腰直角三角形尺规作图综合图', 360);
  setImg(['math-lx2-q13'], 'assets/exams/math9-lx-ym2-2026/q13.png', '第13题图：两个全等正五边形拼接与阴影扇形图', 300);
  setImg(['math-lx2-q14'], 'assets/exams/math9-lx-ym2-2026/q14.png', '第14题图：甲乙两种物质质量与体积关系图象', 320);
  setImg(['math-lx2-q15'], 'assets/exams/math9-lx-ym2-2026/q15.png', '第15题图：矩形纸片ABCD沿BE翻折求BG/AG图', 360);
  setImg(['math-lx2-q18'], 'assets/exams/math9-lx-ym2-2026/q18.png', '第18题图：平行四边形ABCD对角线与平行线段证明图', 380);
  setImg(['math-lx2-q19'], 'assets/exams/math9-lx-ym2-2026/q19.png', '第19题图1、图2与图3：济南侧跪无障碍公交车实景与几何示意图', 580);
  setImg(['math-lx2-q20'], 'assets/exams/math9-lx-ym2-2026/q20.png', '第20题图：直角圆心角AOB与圆O切线CD综合图', 340);
  setImg(['math-lx2-q21'], 'assets/exams/math9-lx-ym2-2026/q21.png', '第21题：志愿者服务时长频数频率表、扇形图与平均时长表', 580);
  setImg(['math-lx2-q23'], 'assets/exams/math9-lx-ym2-2026/q23.png', '第23题图1与图2：正比例函数与反比例函数综合图', 560);
  setImg(['math-lx2-q24'], 'assets/exams/math9-lx-ym2-2026/q24.png', '第24题图1与图2：双抛物线线段比与菱形判定压轴图', 580);
  setImg(['math-lx2-q25'], 'assets/exams/math9-lx-ym2-2026/q25.png', '第25题图1、图2与图3：射线旋转与相似三角形面积比压轴图', 580);

  // 2026.03 济南市莱芜区九年级一模数学真题 (1:1 超清原卷配图 13/13，补齐第18-25题7幅遗漏配图)
  setImg(['math9b_lw26_q2'], 'assets/exams/math9b-lw-mock1-2026/q2.png', '第2题图1与图2：5个相同正方体搭成立体图形三视图变化图', 420);
  setImg(['math9b_lw26_q4'], 'assets/exams/math9b-lw-mock1-2026/q4.png', '第4题图：平行线AB、CD与角平分线FG求角度', 300);
  setImg(['math9b_lw26_q9'], 'assets/exams/math9b-lw-mock1-2026/q9.png', '第9题图：矩形ABCD对角线垂直平分线MN构菱形尺规作图', 320);
  setImg(['math9b_lw26_q13'], 'assets/exams/math9b-lw-mock1-2026/q13.png', '第13题图：甲乙两人行程距离s与时间t一次函数图象', 320);
  setImg(['math9b_lw26_q14'], 'assets/exams/math9b-lw-mock1-2026/q14.png', '第14题图：圆O沿弦AB折叠经过圆心O阴影面积图', 280);
  setImg(['math9b_lw26_q15'], 'assets/exams/math9b-lw-mock1-2026/q15.png', '第15题图：正方形纸片ABCD沿BE翻折求GH长', 320);
  setImg(['math9b_lw26_q18'], 'assets/exams/math9b-lw-mock1-2026/q18.png', '第18题图：平行四边形ABCD全等证明图', 340);
  setImg(['math9b_lw26_q19'], 'assets/exams/math9b-lw-mock1-2026/q19.png', '第19题图1与图2：摩天轮实景与解直角三角形测量示意图', 520);
  setImg(['math9b_lw26_q20'], 'assets/exams/math9b-lw-mock1-2026/q20.png', '第20题图：等腰三角形ABC与以AB为直径圆O切线DE证明图', 360);
  setImg(['math9b_lw26_q21'], 'assets/exams/math9b-lw-mock1-2026/q21.png', '第21题：学生体育锻炼时长等级人数统计表与扇形统计图', 560);
  setImg(['math9b_lw26_q23'], 'assets/exams/math9b-lw-mock1-2026/q23.png', '第23题图与备用图：一次函数与反比例函数矩形综合图', 520);
  setImg(['math9b_lw26_q24'], 'assets/exams/math9b-lw-mock1-2026/q24.png', '第24题图1与图2：二次函数直线平移与三角形面积比最值图', 520);
  setImg(['math9b_lw26_q25'], 'assets/exams/math9b-lw-mock1-2026/q25.png', '第25题图1、图2与图3：直角三角形旋转相似几何压轴图', 580);

  // 2026.04 济南市历下区九年级一模数学真题 (1:1 超清无水印原卷配图 17/17)
  setImg(['math9-lx1-q2'], 'assets/exams/math9-lx-ym1-2026/q2.png', '第2题图：小立方块组合几何体及四选项俯视图', 480);
  setImg(['math9-lx1-q4'], 'assets/exams/math9-lx-ym1-2026/q4.png', '第4题图：轴对称与中心对称四选项图形', 480);
  setImg(['math9-lx1-q6'], 'assets/exams/math9-lx-ym1-2026/q6.png', '第6题图：实数a、b在数轴上的对应点位置', 320);
  setImg(['math9-lx1-q7'], 'assets/exams/math9-lx-ym1-2026/q7.png', '第7题图：格点网格中点A、B、C、D、E与△ABC', 340);
  setImg(['math9-lx1-q9'], 'assets/exams/math9-lx-ym1-2026/q9.png', '第9题图：△ABC角平分线与垂直平分线尺规作图', 340);
  setImg(['math9-lx1-q10'], 'assets/exams/math9-lx-ym1-2026/q10.png', '第10题图1与图2：中线三角形平移重叠面积函数图象', 480);
  setImg(['math9-lx1-q12'], 'assets/exams/math9-lx-ym1-2026/q12.png', '第12题图：九宫格方砖阴影区域几何概率图', 240);
  setImg(['math9-lx1-q13'], 'assets/exams/math9-lx-ym1-2026/q13.png', '第13题图：正六边形ABCDEF与平行四边形CDGH', 280);
  setImg(['math9-lx1-q14'], 'assets/exams/math9-lx-ym1-2026/q14.png', '第14题图：小云与小涛相向而行距离时间函数图象', 320);
  setImg(['math9-lx1-q15'], 'assets/exams/math9-lx-ym1-2026/q15.png', '第15题图：正方形纸片ABCD两次折叠求HK长', 300);
  setImg(['math9-lx1-q18'], 'assets/exams/math9-lx-ym1-2026/q18.png', '第18题图：菱形ABCD对角线全等角证明图', 320);
  setImg(['math9-lx1-q19'], 'assets/exams/math9-lx-ym1-2026/q19.png', '第19题图：四边形ABCD平行线距离与解直角三角形图', 360);
  setImg(['math9-lx1-q20'], 'assets/exams/math9-lx-ym1-2026/q20.png', '第20题图：以AB为直径的圆O切线AC与弧AD中点E图', 340);
  setImg(['math9-lx1-q21'], 'assets/exams/math9-lx-ym1-2026/q21.png', '第21题图：青年人才发展需求调查问卷、条形与扇形统计图', 580);
  setImg(['math9-lx1-q23'], 'assets/exams/math9-lx-ym1-2026/q23.png', '第23题图1与图2：一次函数与反比例函数综合图', 540);
  setImg(['math9-lx1-q24'], 'assets/exams/math9-lx-ym1-2026/q24.png', '第24题图1与图2：抛物线沿直线AC平移面积与等角压轴图', 560);
  setImg(['math9-lx1-q25'], 'assets/exams/math9-lx-ym1-2026/q25.png', '第25题图1、图2与图3：矩形与直角三角形旋转手拉手瓜豆压轴图', 580);

  // 2026.06 济南市中考数学官方真题 (1:1 超清原卷配图 22/22)
  setImg(['math-zk26-q2'], 'assets/exams/math9-zk26/q2.png', '第2题图：数控车床制造高精度旋转零件立体图', 220);
  setImg(['math-zk26-q2-a'], 'assets/exams/math9-zk26/q2_a.png', '第2题选项A：斜视弧线轮廓图', 150);
  setImg(['math-zk26-q2-b'], 'assets/exams/math9-zk26/q2_b.png', '第2题选项B：主视图（等腰三角形+宽矩形+细矩形）', 150);
  setImg(['math-zk26-q2-c'], 'assets/exams/math9-zk26/q2_c.png', '第2题选项C：实线双同心圆俯视图', 150);
  setImg(['math-zk26-q2-d'], 'assets/exams/math9-zk26/q2_d.png', '第2题选项D：虚线双同心圆俯视图', 150);
  setImg(['math-zk26-q4-a'], 'assets/exams/math9-zk26/q4_a.png', '第4题选项A：拱门地铁标志', 140);
  setImg(['math-zk26-q4-b'], 'assets/exams/math9-zk26/q4_b.png', '第4题选项B：开口圆环地铁标志', 140);
  setImg(['math-zk26-q4-c'], 'assets/exams/math9-zk26/q4_c.png', '第4题选项C：波浪分割圆形地铁标志', 140);
  setImg(['math-zk26-q4-d'], 'assets/exams/math9-zk26/q4_d.png', '第4题选项D：双曲弧交叉圆形地铁标志', 140);
  setImg(['math-zk26-q9'], 'assets/exams/math9-zk26/q9.png', '第9题图：坐标系中直线与△PAB动点平方和最值图', 340);
  setImg(['math-zk26-q10'], 'assets/exams/math9-zk26/q10.png', '第10题图：半圆直径AB与射影尺规作弧综合图', 360);
  setImg(['math-zk26-q12'], 'assets/exams/math9-zk26/q12.png', '第12题图：3×4黑白交替方砖地板几何概型图', 280);
  setImg(['math-zk26-q13'], 'assets/exams/math9-zk26/q13.png', '第13题图：30°菱形ABCD与弧BD阴影面积图', 360);
  setImg(['math-zk26-q14'], 'assets/exams/math9-zk26/q14.png', '第14题图：七、八年级徒步黄河距离时间折线图', 340);
  setImg(['math-zk26-q15'], 'assets/exams/math9-zk26/q15.png', '第15题图：60°平行四边形纸片折叠压轴图', 360);
  setImg(['math-zk26-q18'], 'assets/exams/math9-zk26/q18.png', '第18题图：平行四边形ABCD对角线BD全等证明图', 340);
  setImg(['math-zk26-q19'], 'assets/exams/math9-zk26/q19.png', '第19题图1与图2：坐位体前屈甲乙同学动作图、示意图与条件表', 600);
  setImg(['math-zk26-q20'], 'assets/exams/math9-zk26/q20.png', '第20题图：圆O直径AB与切线l垂直综合图', 340);
  setImg(['math-zk26-q21'], 'assets/exams/math9-zk26/q21.png', '第21题图：济南特色文化测评成绩频数直方图与扇形统计图', 600);
  setImg(['math-zk26-q23'], 'assets/exams/math9-zk26/q23.png', '第23题图1与图2：矩形OABC与反比例函数一线三垂直综合图', 580);
  setImg(['math-zk26-q24'], 'assets/exams/math9-zk26/q24.png', '第24题图与备用图：二次函数平行四边形面积最值与定弦定角图', 580);
  setImg(['math-zk26-q25'], 'assets/exams/math9-zk26/q25.png', '第25题图1、图2与图3：矩形中点垂线相似与瓜豆将军饮马压轴图', 600);

  // 2026.11 济南市高新区八年级期中物理真题 (1:1 超清原卷配图 21/21，补齐第14/19/25/26/29题5幅遗漏配图)
  setImg(['phy8-gx-q2'], 'assets/exams/phy8-gx-mid-2026/q2.png', '第2题图：超声波驱狗器工作情景实拍图', 240);
  setImg(['phy8-gx-q5'], 'assets/exams/phy8-gx-mid-2026/q5.png', '第5题图：墙上手影、筷子弯折、水面倒影与日晷计时四图', 560);
  setImg(['phy8-gx-q6'], 'assets/exams/phy8-gx-mid-2026/q6.png', '第6题图：测量小车斜面平均速度实验装置图', 340);
  setImg(['phy8-gx-q7'], 'assets/exams/phy8-gx-mid-2026/q7.png', '第7题图：木蛤蟆拟音玩具实拍图', 220);
  setImg(['phy8-gx-q8'], 'assets/exams/phy8-gx-mid-2026/q8.png', '第8题图：男生女生观察平面镜前铅笔像视角示意图', 280);
  setImg(['phy8-gx-q11'], 'assets/exams/phy8-gx-mid-2026/q11.png', '第11题图：甲乙两炷香燃烧剩余长度对比图', 280);
  setImg(['phy8-gx-q14'], 'assets/exams/phy8-gx-mid-2026/q14.png', '第14题图：智能手环运动距离、用时、步数与配速信息表', 340);
  setImg(['phy8-gx-q15'], 'assets/exams/phy8-gx-mid-2026/q15.png', '第15题图：甲乙丙丁四个声学课本实验图', 560);
  setImg(['phy8-gx-q16'], 'assets/exams/phy8-gx-mid-2026/q16.png', '第16题图甲与图乙：手机防窥膜超细百叶窗结构与可视范围图', 520);
  setImg(['phy8-gx-q18'], 'assets/exams/phy8-gx-mid-2026/q18.png', '第18题图：甲乙丙丁四个实验优化改进示意图', 560);
  setImg(['phy8-gx-q19'], 'assets/exams/phy8-gx-mid-2026/q19.png', '第19题图：音乐公路路面凹槽实景图', 280);
  setImg(['phy8-gx-q20'], 'assets/exams/phy8-gx-mid-2026/q20.png', '第20题图甲与图乙：后视镜观察后方a、b、c三车情景图', 480);
  setImg(['phy8-gx-q21'], 'assets/exams/phy8-gx-mid-2026/q21.png', '第21题图：借助平面镜检测视力水平距离示意图', 320);
  setImg(['phy8-gx-q22'], 'assets/exams/phy8-gx-mid-2026/q22.png', '第22题图：甲乙两球a、b间频闪照片与刻度尺读数图', 480);
  setImg(['phy8-gx-q23'], 'assets/exams/phy8-gx-mid-2026/q23.png', '第23题图：物体AB与竖直平面镜成像作图原图', 220);
  setImg(['phy8-gx-q24'], 'assets/exams/phy8-gx-mid-2026/q24.png', '第24题图：光从水中斜射入空气折射作图原图', 300);
  setImg(['phy8-gx-q25'], 'assets/exams/phy8-gx-mid-2026/q25.png', '第25题图：D608列车青岛至济南时刻表与里程表', 560);
  setImg(['phy8-gx-q26'], 'assets/exams/phy8-gx-mid-2026/q26.png', '第26题图：我国自主研制歼-35中型多用途舰载战机图', 280);
  setImg(['phy8-gx-q27'], 'assets/exams/phy8-gx-mid-2026/q27.png', '第27题图：竖直玻璃管内气泡每隔2s上升位置与刻度尺记录图', 220);
  setImg(['phy8-gx-q28'], 'assets/exams/phy8-gx-mid-2026/q28.png', '第28题图甲乙丙：探究光反射规律与液面微变监视器示意图', 580);
  setImg(['phy8-gx-q29'], 'assets/exams/phy8-gx-mid-2026/q29.png', '第29题图：点燃蜡烛A与玻璃板成像重影实验实拍图', 340);

  // 2026.05 济南市历下区九年级三模物理真题 (1:1 超清原卷配图 21/21，补齐第12/17/23/25/26/27题6幅遗漏配图)
  setImg(['phy9-lx3-q3'], 'assets/exams/phy9-lx-ym3-2026/q3.png', '第3题图：乒乓球、羽毛球、排球、铅球与《知识图谱》质量对比图', 560);
  setImg(['phy9-lx3-q6'], 'assets/exams/phy9-lx-ym3-2026/q6.png', '第6题图：密封盒子浓盐酸挥发与紫色石蕊纸花扩散图', 240);
  setImg(['phy9-lx3-q8'], 'assets/exams/phy9-lx-ym3-2026/q8.png', '第8题图：刷身份证进站情景与A/B/C/D四个电磁实验图', 580);
  setImg(['phy9-lx3-q9'], 'assets/exams/phy9-lx-ym3-2026/q9.png', '第9题图：部分家庭电路简化图（含进户线a、b与插座开关灯）', 540);
  setImg(['phy9-lx3-q10'], 'assets/exams/phy9-lx-ym3-2026/q10.png', '第10题图：弹簧测力计水中与待测液体双浸没测密度图', 220);
  setImg(['phy9-lx3-q12'], 'assets/exams/phy9-lx-ym3-2026/q12.png', '第12题图：济南智造“行者泰山”人形机器人半马实景图', 260);
  setImg(['phy9-lx3-q13'], 'assets/exams/phy9-lx-ym3-2026/q13.png', '第13题图：甲乙丙丁四个初中物理经典实验装置图', 560);
  setImg(['phy9-lx3-q14'], 'assets/exams/phy9-lx-ym3-2026/q14.png', '第14题图(a)与(b)：粗细柱形容器互换甲乙液体压强变化图', 380);
  setImg(['phy9-lx3-q15'], 'assets/exams/phy9-lx-ym3-2026/q15.png', '第15题图甲与图乙：压力传感报警串联电路与R₂-F关系图象', 380);
  setImg(['phy9-lx3-q17'], 'assets/exams/phy9-lx-ym3-2026/q17.png', '第17题图：手机低电压高电流闪充实景图', 220);
  setImg(['phy9-lx3-q18'], 'assets/exams/phy9-lx-ym3-2026/q18.png', '第18题图：内能知识复习思维导图完整原图', 580);
  setImg(['phy9-lx3-q19'], 'assets/exams/phy9-lx-ym3-2026/q19.png', '第19题图：A、B两个倒置塑料瓶与插吸管出水对比图', 220);
  setImg(['phy9-lx3-q20'], 'assets/exams/phy9-lx-ym3-2026/q20.png', '第20题图：泉城广场音乐喷泉水下射灯光学作图原图', 280);
  setImg(['phy9-lx3-q23'], 'assets/exams/phy9-lx-ym3-2026/q23.png', '第23题图：我国自主研制AC332“吉祥鸟”高原直升机实景图', 280);
  setImg(['phy9-lx3-q24'], 'assets/exams/phy9-lx-ym3-2026/q24.png', '第24题图甲与图乙：三档多功能电煮锅实物与简化电路图', 360);
  setImg(['phy9-lx3-q25-1'], 'assets/exams/phy9-lx-ym3-2026/q25_1.png', '第25题图甲乙丙及A/B/C：通电螺线管外部磁场与三类磁体铁屑对比图', 580);
  setImg(['phy9-lx3-q25-2'], 'assets/exams/phy9-lx-ym3-2026/q25_2.png', '第25题图丁与图戊：安培地球环形电流假说与通电直导线小磁针图', 560);
  setImg(['phy9-lx3-q26-1'], 'assets/exams/phy9-lx-ym3-2026/q26_1.png', '第26题图甲乙及数据表：伏安法测小灯泡电阻实物图、电流表与实验记录表', 560);
  setImg(['phy9-lx3-q26-2'], 'assets/exams/phy9-lx-ym3-2026/q26_2.png', '第26题图丙：小灯泡U-I变化曲线图', 320);
  setImg(['phy9-lx3-q27-1'], 'assets/exams/phy9-lx-ym3-2026/q27_1.png', '第27题图甲乙丙丁戊：浮力大小影响因素五步实验与9等分物块图', 580);
  setImg(['phy9-lx3-q27-2'], 'assets/exams/phy9-lx-ym3-2026/q27_2.png', '第27题(4)图A/B/C/D：阴影表示排开液体体积V排四选项对比图', 560);

  // 2026.11 济南市章丘区九年级上期中物理试题 (1:1 超清原卷配图 22/22，补齐第11/14题2幅遗漏配图)
  setImg(['phy9-zq-q2'], 'assets/exams/phy9-zq-mid-2026/q2.png', '第2题图：空气净化器电离区与集尘器工作原理图', 480);
  setImg(['phy9-zq-q3'], 'assets/exams/phy9-zq-mid-2026/q3.png', '第3题图：明水古城打铁花实景图', 300);
  setImg(['phy9-zq-q4'], 'assets/exams/phy9-zq-mid-2026/q4.png', '第4题图甲乙丙：电热水器防电墙螺旋通道结构与防电示意图', 540);
  setImg(['phy9-zq-q7'], 'assets/exams/phy9-zq-mid-2026/q7.png', '第7题图：R与L并联含电流表A₁、A₂与电压表V动态电路图', 280);
  setImg(['phy9-zq-q8'], 'assets/exams/phy9-zq-mid-2026/q8.png', '第8题图：文物展示台报警器实景图与A/B/C/D电路设计选项图', 580);
  setImg(['phy9-zq-q9'], 'assets/exams/phy9-zq-mid-2026/q9.png', '第9题图甲与图乙：家用天然气泄漏检测仪与内部电路图', 360);
  setImg(['phy9-zq-q10'], 'assets/exams/phy9-zq-mid-2026/q10.png', '第10题图甲与图乙：串联电路与R₁、R₂的U-I关系图像', 480);
  setImg(['phy9-zq-q11'], 'assets/exams/phy9-zq-mid-2026/q11.png', '第11题图：氢燃料电池汽车实景图', 300);
  setImg(['phy9-zq-q12'], 'assets/exams/phy9-zq-mid-2026/q12.png', '第12题图：含a、b、c三只电表的R₁、R₂电路图', 260);
  setImg(['phy9-zq-q13'], 'assets/exams/phy9-zq-mid-2026/q13.png', '第13题图：验电器、电阻探究电路、滑动变阻器铭牌与伏安法四图', 560);
  setImg(['phy9-zq-q14'], 'assets/exams/phy9-zq-mid-2026/q14.png', '第14题图：加油站静电释放器实景图', 260);
  setImg(['phy9-zq-q15'], 'assets/exams/phy9-zq-mid-2026/q15.png', '第15题图：R₁与滑动变阻器R₂串联安全取值范围电路图', 280);
  setImg(['phy9-zq-q16'], 'assets/exams/phy9-zq-mid-2026/q16.png', '第16题图：自制笔杆锡纸球静电消除器示意图', 260);
  setImg(['phy9-zq-q17'], 'assets/exams/phy9-zq-mid-2026/q17.png', '第17题图：加湿器雾量调节旋钮外部与内部结构图', 360);
  setImg(['phy9-zq-q18'], 'assets/exams/phy9-zq-mid-2026/q18.png', '第18题图：防倾斜报警重力开关电路原理图', 260);
  setImg(['phy9-zq-q19'], 'assets/exams/phy9-zq-mid-2026/q19.png', '第19题图：4月底电能表示数（0112.5 kW·h）表盘图', 240);
  setImg(['phy9-zq-q20'], 'assets/exams/phy9-zq-mid-2026/q20.png', '第20题图：切割机双手安全电路设计电源框图', 240);
  setImg(['phy9-zq-q21'], 'assets/exams/phy9-zq-mid-2026/q21.png', '第21题图：楼道声光控灯与三孔插座家庭电路连线原图', 400);
  setImg(['phy9-zq-q24'], 'assets/exams/phy9-zq-mid-2026/q24.png', '第24题图甲乙与表：空气质量监测仪电路、R-A曲线与等级表', 580);
  setImg(['phy9-zq-q25'], 'assets/exams/phy9-zq-mid-2026/q25.png', '第25题图甲与图乙：探究水与食用油吸热本领装置及温度-时间图像', 540);
  setImg(['phy9-zq-q26'], 'assets/exams/phy9-zq-mid-2026/q26.png', '第26题图甲与表：探究电流与电压电阻关系实物电路及实验数据表', 540);
  setImg(['phy9-zq-q27'], 'assets/exams/phy9-zq-mid-2026/q27.png', '第27题图甲乙丙：测小灯泡电阻电路、I-U图像与测Rₓ电路图', 580);

  // 2026.06 济南市天桥区八年级下期末物理真题 (1:1 超清原卷配图 20/20，补全第24题丁图数据表与第26题图一/图二/数据表)
  setImg(['phy8b_tq26_q3'], 'assets/exams/phy8b-tq-fin-2026/q3.png', '第3题图：小明拿起并抛出实心球四个过程示意图', 560);
  setImg(['phy8b_tq26_q4'], 'assets/exams/phy8b-tq-fin-2026/q4.png', '第4题图：筷子、托盘天平、钓鱼竿、钳子四种杠杆工具图', 560);
  setImg(['phy8b_tq26_q5'], 'assets/exams/phy8b-tq-fin-2026/q5.png', '第5题图：用吸管吸饮料示意图', 180);
  setImg(['phy8b_tq26_q6'], 'assets/exams/phy8b-tq-fin-2026/q6.png', '第6题图：甲乙丙探究影响动能大小的因素斜面实验图', 320);
  setImg(['phy8b_tq26_q7'], 'assets/exams/phy8b-tq-fin-2026/q7.png', '第7题图：古代护城河吊桥匀速拉起结构简图', 360);
  setImg(['phy8b_tq26_q8'], 'assets/exams/phy8b-tq-fin-2026/q8.png', '第8题图：甲乙两种滑轮方式提升货物示意图', 460);
  setImg(['phy8b_tq26_q9'], 'assets/exams/phy8b-tq-fin-2026/q9.png', '第9题图：自由式滑雪U型场地比赛实景图', 300);
  setImg(['phy8b_tq26_q10'], 'assets/exams/phy8b-tq-fin-2026/q10.png', '第10题图：升降台溢水杯与双弹簧测力计A、B验证阿基米德原理装置图', 340);
  setImg(['phy8b_tq26_q13'], 'assets/exams/phy8b-tq-fin-2026/q13.png', '第13题图：甲清水沉底与乙盐水漂浮土豆对比图', 280);
  setImg(['phy8b_tq26_q14'], 'assets/exams/phy8b-tq-fin-2026/q14.png', '第14题图：甲密度计、乙压铅笔、丙吹乒乓球、丁孔明灯四情景图', 560);
  setImg(['phy8b_tq26_q15'], 'assets/exams/phy8b-tq-fin-2026/q15.png', '第15题图：鱼缸电动过滤增氧泵内部结构原理图', 320);
  setImg(['phy8b_tq26_q16'], 'assets/exams/phy8b-tq-fin-2026/q16.png', '第16题图：绕过甲树拉绳扶正树木滑轮模型图', 360);
  setImg(['phy8b_tq26_q17'], 'assets/exams/phy8b-tq-fin-2026/q17.png', '第17题图：玻璃杯中冲泡茶叶浮沉示意图', 200);
  setImg(['phy8b_tq26_q19'], 'assets/exams/phy8b-tq-fin-2026/q19.png', '第19题图：牲畜自动饮水装置蓄水槽与饮水槽结构图', 320);
  setImg(['phy8b_tq26_q20'], 'assets/exams/phy8b-tq-fin-2026/q20.png', '第20题图：悬浮在水中的潜水艇模型浮力作图原图', 300);
  setImg(['phy8b_tq26_q21'], 'assets/exams/phy8b-tq-fin-2026/q21.png', '第21题图：智能无人配送车实景图', 260);
  setImg(['phy8b_tq26_q23'], 'assets/exams/phy8b-tq-fin-2026/q23.png', '第23题图：我国自主研发055型万吨导弹驱逐舰实景图', 280);
  setImg(['phy8b_tq26_q24'], 'assets/exams/phy8b-tq-fin-2026/q24.png', '第24题图甲乙丙丁及实验数据表：探究杠杆平衡条件与简易杆秤', 580);
  setImg(['phy8b_tq26_q25'], 'assets/exams/phy8b-tq-fin-2026/q25.png', '第25题图：A至E五步实验探究影响浮力大小的因素图', 520);
  setImg(['phy8b_tq26_q26', 'phy8b_tq26_q26_2'], 'assets/exams/phy8b-tq-fin-2026/q26.png', '第26题图一(A-D)、图二(E-F)及实验数据表：探究液体压强与U形管测密度', 580);

  // 2026.06 济南市中考物理官方真题 (1:1 全彩超清原卷配图 18/18，完整收录图甲/乙/丙/丁及全部数据表)
  setImg(['phy-zk26-q1'], 'assets/exams/phy9-zk26/q1.png', '第1题图：乘客乘坐观光电梯匀速上升实景图', 320);
  setImg(['phy-zk26-q4'], 'assets/exams/phy9-zk26/q4.png', '第4题图：长征七号运载火箭高空水蒸气凝华“太空水母”实景图', 320);
  setImg(['phy-zk26-q7'], 'assets/exams/phy9-zk26/q7.png', '第7题图：透过凸透镜眼镜片观察放大书本文字实景图', 300);
  setImg(['phy-zk26-q8'], 'assets/exams/phy9-zk26/q8.png', '第8题图：电动机竖直匀速提升重物示意图', 260);
  setImg(['phy-zk26-q9'], 'assets/exams/phy9-zk26/q9.png', '第9题图：弹射装置弹出小球沿粗糙轨道滑行至P点示意图', 420);
  setImg(['phy-zk26-q14'], 'assets/exams/phy9-zk26/q14.png', '第14题图：蜡烛加热玻璃瓶喷出蒸汽推进玩具船示意图', 320);
  setImg(['phy-zk26-q15'], 'assets/exams/phy9-zk26/q15.png', '第15题图甲与图乙：两物块缓慢浸入两种液体F-h关系图像', 440);
  setImg(['phy-zk26-q18'], 'assets/exams/phy9-zk26/q18.png', '第18题图：瘪了的乒乓球放入热水恢复原状示意图', 260);
  setImg(['phy-zk26-q19'], 'assets/exams/phy9-zk26/q19.png', '第19题图：通电螺线管a、b端绕线与右侧小磁针指向图', 400);
  setImg(['phy-zk26-q20'], 'assets/exams/phy9-zk26/q20.png', '第20题图：弹簧测力计水平匀速拉动木块重力作图原图', 460);
  setImg(['phy-zk26-q21'], 'assets/exams/phy9-zk26/q21.png', '第21题图：分体式电热水壶实物图与内部简化电路虚线框', 520);
  setImg(['phy-zk26-q23'], 'assets/exams/phy9-zk26/q23.png', '第23题图：智能水下机器人作业实景图', 240);
  setImg(['phy-zk26-q24'], 'assets/exams/phy9-zk26/q24.png', '第24题图甲与图乙：“握力计”并联电路图与压敏电阻Rp-F图像', 560);
  setImg(['phy-zk26-q25'], 'assets/exams/phy9-zk26/q25.png', '第25题图甲乙及数据表：探究电流与电阻关系实物图、电流表及数据表', 560);
  setImg(['phy-zk26-q26'], 'assets/exams/phy9-zk26/q26.png', '第26题图及数据表：探究光的反射定律实验装置与l1、l2五组数据', 560);
  setImg(['phy-zk26-q26-4'], 'assets/exams/phy9-zk26/q26_4.png', '第26题(4)图A/B/C：平面镜N放置方式正视图对比', 580);
  setImg(['phy-zk26-q27'], 'assets/exams/phy9-zk26/q27_1.png', '第27题图甲及6组数据表：探究杠杆平衡条件实验装置与记录表', 560);
  setImg(['phy-zk26-q27-2'], 'assets/exams/phy9-zk26/q27_2.png', '第27题图乙丙丁：两种简易杆秤设计方案与原刻度/质量刻度对比图', 580);

  // 2026.06 济南市历城区八年级下期末物理真题 (1:1 超清原卷配图 23/23，补全第25题丙图与全部数据表)
  setImg(['phy8b_lc26_q1'], 'assets/exams/phy8b-lc-fin-2026/q1.png', '第1题图：钱学森、南仁东、黄旭华、邓稼先四位科学家画像', 560);
  setImg(['phy8b_lc26_q3'], 'assets/exams/phy8b-lc-fin-2026/q3.png', '第3题图：高压密闭钢瓶外壁渗出油滴示意图', 200);
  setImg(['phy8b_lc26_q4'], 'assets/exams/phy8b-lc-fin-2026/q4.png', '第4题图：天气预报瓶、自制气压计、U形管压强计与连通器水管图', 560);
  setImg(['phy8b_lc26_q5'], 'assets/exams/phy8b-lc-fin-2026/q5.png', '第5题图甲乙丙丁：足球比赛四种情境对比图', 560);
  setImg(['phy8b_lc26_q6'], 'assets/exams/phy8b-lc-fin-2026/q6.png', '第6题图甲与图乙：科技馆“最速降线”直轨道与弧形轨道示意图', 480);
  setImg(['phy8b_lc26_q8'], 'assets/exams/phy8b-lc-fin-2026/q8.png', '第8题图：小朋友沿滑梯匀速滑下实景图', 220);
  setImg(['phy8b_lc26_q9'], 'assets/exams/phy8b-lc-fin-2026/q9.png', '第9题图甲与图乙：济南黄河大桥新桥实景与斜拉桥塔杠杆示意图', 480);
  setImg(['phy8b_lc26_q10'], 'assets/exams/phy8b-lc-fin-2026/q10.png', '第10题图A-D与表：盐水淡水甲乙两球状态选项及重力排水表', 580);
  setImg(['phy8b_lc26_q13'], 'assets/exams/phy8b-lc-fin-2026/q13.png', '第13题图甲乙丙丁：运梁车、CR450高铁、核潜艇、运油-20四图', 560);
  setImg(['phy8b_lc26_q14'], 'assets/exams/phy8b-lc-fin-2026/q14.png', '第14题图甲乙丙丁：浮力、溢水杯、U形管压强计与动能斜面四实验图', 560);
  setImg(['phy8b_lc26_q15'], 'assets/exams/phy8b-lc-fin-2026/q15.png', '第15题图：杠杆与动滑轮竖直匀速提升重物对比图', 420);
  setImg(['phy8b_lc26_q16'], 'assets/exams/phy8b-lc-fin-2026/q16.png', '第16题图：电动智能防护口罩涡轮风机与四层过滤结构图', 440);
  setImg(['phy8b_lc26_q17'], 'assets/exams/phy8b-lc-fin-2026/q17.png', '第17题图甲与图乙：曹冲称象船身水位标记对比示意图', 480);
  setImg(['phy8b_lc26_q18'], 'assets/exams/phy8b-lc-fin-2026/q18.png', '第18题图A与B：原子“枣糕模型”与核式结构模型对比图', 360);
  setImg(['phy8b_lc26_q19'], 'assets/exams/phy8b-lc-fin-2026/q19.png', '第19题图：跳水运动员压弯跳板起跳示意图', 260);
  setImg(['phy8b_lc26_q20'], 'assets/exams/phy8b-lc-fin-2026/q20.png', '第20题图：沉在倾斜水杯底部的石块浮力作图原图', 260);
  setImg(['phy8b_lc26_q21'], 'assets/exams/phy8b-lc-fin-2026/q21.png', '第21题图：静止杠杆OAB求动力F₁力臂l₁作图原图', 260);
  setImg(['phy8b_lc26_q22'], 'assets/exams/phy8b-lc-fin-2026/q22.png', '第22题图：水杯中A点距水面7cm、距杯底3cm深度标注图', 180);
  setImg(['phy8b_lc26_q23'], 'assets/exams/phy8b-lc-fin-2026/q23.png', '第23题图：我国ZBD-05两栖步兵战车实景图', 340);
  setImg(['phy8b_lc26_q24'], 'assets/exams/phy8b-lc-fin-2026/q24.png', '第24题图：物理老师用槽钢与吊车称量大象质量示意图', 480);
  setImg(['phy8b_lc26_q25'], 'assets/exams/phy8b-lc-fin-2026/q25.png', '第25题图甲乙丙及数据表：探究杠杆平衡条件与托盘天平图', 580);
  setImg(['phy8b_lc26_q26'], 'assets/exams/phy8b-lc-fin-2026/q26.png', '第26题表与图：探究重力势能大小数据表及三次白纸圆斑对比图', 580);
  setImg(['phy8b_lc26_q27'], 'assets/exams/phy8b-lc-fin-2026/q27.png', '第27题图与表：双刻度尺测量滑轮组机械效率装置及实验数据表', 580);

  // 2026.11 济南市历城区九年级上期中物理真题 (1:1 超清原卷配图 22/22，补全第21题铭牌表及25/26题数据表)
  setImg(['phy9-lc-q4'], 'assets/exams/phy9-lc-mid-2026/q4.png', '第4题图甲与图乙：压缩注射器温度传感器装置与温度-时间曲线', 540);
  setImg(['phy9-lc-q5'], 'assets/exams/phy9-lc-mid-2026/q5.png', '第5题图：卫生间风暖浴霸实景图', 220);
  setImg(['phy9-lc-q6'], 'assets/exams/phy9-lc-mid-2026/q6.png', '第6题图：两灯L₁、L₂串联与电压表V₁、V₂电路图', 260);
  setImg(['phy9-lc-q7'], 'assets/exams/phy9-lc-mid-2026/q7.png', '第7题图：手握金属螺纹与食指触点点亮应急灯实景图', 200);
  setImg(['phy9-lc-q8'], 'assets/exams/phy9-lc-mid-2026/q8.png', '第8题图：①②③④四根不同长度直径型号铅笔芯对比图', 560);
  setImg(['phy9-lc-q9'], 'assets/exams/phy9-lc-mid-2026/q9.png', '第9题图：灯泡L₂接线柱A、B待接入C-H并联实物电路图', 240);
  setImg(['phy9-lc-q10'], 'assets/exams/phy9-lc-mid-2026/q10.png', '第10题图：电学盲盒盒外开关与两灯泡示意图', 320);
  setImg(['phy9-lc-q11'], 'assets/exams/phy9-lc-mid-2026/q11.png', '第11题图：油锅炸制传统糖糕实景图', 240);
  setImg(['phy9-lc-q12'], 'assets/exams/phy9-lc-mid-2026/q12.png', '第12题图：雷电云层与避雷针尖端放电实景图', 180);
  setImg(['phy9-lc-q13'], 'assets/exams/phy9-lc-mid-2026/q13.png', '第13题图：电子握力器原理电路图', 280);
  setImg(['phy9-lc-q14'], 'assets/exams/phy9-lc-mid-2026/q14.png', '第14题图：两灯并联及电流表电压表实物电路图', 280);
  setImg(['phy9-lc-q15'], 'assets/exams/phy9-lc-mid-2026/q15.png', '第15题图甲乙丙丁：晶体熔化、水沸腾、比热容及I-U四幅实验图像', 580);
  setImg(['phy9-lc-q18'], 'assets/exams/phy9-lc-mid-2026/q18.png', '第18题图：敦煌100兆瓦熔盐塔式光热电站定日镜阵列图', 260);
  setImg(['phy9-lc-q19'], 'assets/exams/phy9-lc-mid-2026/q19.png', '第19题图：电子屏“拼”字“并”未发光而“扌”发光标语图', 220);
  setImg(['phy9-lc-q20'], 'assets/exams/phy9-lc-mid-2026/q20.png', '第20题图：可充电颈部按摩仪及电路图作图虚线框', 420);
  setImg(['phy9-lc-q21'], 'assets/exams/phy9-lc-mid-2026/q21.png', '第21题表：JSQ24—A天然气热水器铭牌参数表', 440);
  setImg(['phy9-lc-q22'], 'assets/exams/phy9-lc-mid-2026/q22.png', '第22题图甲与图乙：噪声监测电路图与声敏电阻R-dB特性曲线', 520);
  setImg(['phy9-lc-q23'], 'assets/exams/phy9-lc-mid-2026/q23.png', '第23题图：R₁、R₂并联与开关S₁、S₂电路图', 260);
  setImg(['phy9-lc-q24'], 'assets/exams/phy9-lc-mid-2026/q24.png', '第24题图甲乙丙丁戊：探究水沸腾特点装置、温度计、气泡、图像与水浴实验', 580);
  setImg(['phy9-lc-q25'], 'assets/exams/phy9-lc-mid-2026/q25.png', '第25题图甲乙丙及数据表：探究并联电路电流规律电路、表盘、实物图与三次测量表', 580);
  setImg(['phy9-lc-q25-4'], 'assets/exams/phy9-lc-mid-2026/q25_4.png', '第25题(4)图：电流表局部接线a、b、c与0.3A表盘示数图', 320);
  setImg(['phy9-lc-q26'], 'assets/exams/phy9-lc-mid-2026/q26.png', '第26题图甲乙丙及数据表：探究电流与电压定量关系实物图、电流表、坐标格与数据表', 580);

  // 2026.11 济南市高新区九年级上期中物理真题 (1:1 超清原卷配图 28/28，补全第20/21/22题图及25/26/27题全部数据表)
  setImg(['phy9-gx-q2'], 'assets/exams/phy9-gx-mid-2026/q2.png', '第2题图：济南乐山小区广场智能太阳能座椅实景图', 240);
  setImg(['phy9-gx-q3'], 'assets/exams/phy9-gx-mid-2026/q3.png', '第3题图：液态空气储能电站用电低谷液化储存与高峰汽化发电流程图', 540);
  setImg(['phy9-gx-q5'], 'assets/exams/phy9-gx-mid-2026/q5.png', '第5题图：抽油烟机排风扇M与照明灯并联接220V简化电路图', 280);
  setImg(['phy9-gx-q6'], 'assets/exams/phy9-gx-mid-2026/q6.png', '第6题图：两灯L₁、L₂串联与电压表电流表实物连接图', 280);
  setImg(['phy9-gx-q7'], 'assets/exams/phy9-gx-mid-2026/q7.png', '第7题表与图：镓铟锡合金无汞体温计物性表及产品实景图', 580);
  setImg(['phy9-gx-q8'], 'assets/exams/phy9-gx-mid-2026/q8.png', '第8题图：两灯并联及电压表电流表故障分析电路图', 220);
  setImg(['phy9-gx-q9'], 'assets/exams/phy9-gx-mid-2026/q9.png', '第9题图：调光台灯旋转电位器abc三接线柱及电源灯泡电路图', 240);
  setImg(['phy9-gx-q10-a'], 'assets/exams/phy9-gx-mid-2026/q10_a.png', '第10题图A：进气门打开活塞向下运动的冲程示意图', 160);
  setImg(['phy9-gx-q10-b'], 'assets/exams/phy9-gx-mid-2026/q10_b.png', '第10题图B：两气门关闭活塞向下运动的冲程示意图', 160);
  setImg(['phy9-gx-q10-c'], 'assets/exams/phy9-gx-mid-2026/q10_c.png', '第10题图C：两气门关闭活塞向上运动的冲程示意图', 160);
  setImg(['phy9-gx-q10-d'], 'assets/exams/phy9-gx-mid-2026/q10_d.png', '第10题图D：排气门打开活塞向上运动的冲程示意图', 160);
  setImg(['phy9-gx-q13'], 'assets/exams/phy9-gx-mid-2026/q13.png', '第13题图甲乙丙丁：电动自行车充电插口、局部电路、钥匙开关与调速手柄', 580);
  setImg(['phy9-gx-q14'], 'assets/exams/phy9-gx-mid-2026/q14.png', '第14题图甲乙丙丁：水与食用油加热、零下温度计、空气压缩引火仪与温度计触底', 580);
  setImg(['phy9-gx-q15'], 'assets/exams/phy9-gx-mid-2026/q15.png', '第15题图甲乙丙丁：橡胶棒连验电器、玻璃棒相斥、防静电地毯与避雷针', 580);
  setImg(['phy9-gx-q16'], 'assets/exams/phy9-gx-mid-2026/q16.png', '第16题图甲与图乙：道路热熔标线施工小车与成型交通标线实景图', 440);
  setImg(['phy9-gx-q18'], 'assets/exams/phy9-gx-mid-2026/q18.png', '第18题图：电阻定义、单位、特点与影响因素知识结构图', 360);
  setImg(['phy9-gx-q19'], 'assets/exams/phy9-gx-mid-2026/q19.png', '第19题图：指针指向3×1000r/min的汽车发动机转速表', 220);
  setImg(['phy9-gx-q20'], 'assets/exams/phy9-gx-mid-2026/q20.png', '第20题图：商场电动扶梯220V电路设计虚线框', 360);
  setImg(['phy9-gx-q21'], 'assets/exams/phy9-gx-mid-2026/q21.png', '第21题图：中国空间站太空烤箱实景图及电路设计虚线框', 540);
  setImg(['phy9-gx-q22'], 'assets/exams/phy9-gx-mid-2026/q22.png', '第22题表：铝、铁/钢、铜、铅几种物质的比热容参考表', 420);
  setImg(['phy9-gx-q23'], 'assets/exams/phy9-gx-mid-2026/q23.png', '第23题图甲与图乙：单刀双掷开关切换测压电路与电压表指针图', 480);
  setImg(['phy9-gx-q25'], 'assets/exams/phy9-gx-mid-2026/q25_1.png', '第25题图甲乙丙：水沸腾温度计放大98℃、a/b/c/d升温曲线与A/B/C气泡对比', 560);
  setImg(['phy9-gx-q25-4'], 'assets/exams/phy9-gx-mid-2026/q25_4.png', '第25题(4)表与图丁：酒精水煤油沸点表及水浴小试管A大容器B示意图', 480);
  setImg(['phy9-gx-q26'], 'assets/exams/phy9-gx-mid-2026/q26.png', '第26题图甲乙及数据表：探究沙子和水吸热能力装置图与0-5min温度记录表', 560);
  setImg(['phy9-gx-q27'], 'assets/exams/phy9-gx-mid-2026/q27_1.png', '第27题图甲与图乙：探究串联电路电压特点电路图与实物连线图', 560);
  setImg(['phy9-gx-q27-t1'], 'assets/exams/phy9-gx-mid-2026/q27_t1.png', '第27题(2)数据表：第一次实验U_AB=7.5V错误数据记录表', 440);
  setImg(['phy9-gx-q27-t2'], 'assets/exams/phy9-gx-mid-2026/q27_t2.png', '第27题(3)数据表：第二次与第三次实验电压记录表', 440);
  setImg(['phy9-gx-q27-4'], 'assets/exams/phy9-gx-mid-2026/q27_4.png', '第27题图丙与图丁：双开关测L₁/L₂电压改进电路与未调零电压表盘', 540);

  // 2026.11 济南市历下区九年级上期中物理真题 (1:1 超清原卷配图 27/27，补全第6/19/20/21/25乙/27丁图及数据表)
  setImg(['phy9-lx-q3'], 'assets/exams/phy9-lx-mid-2026/q3.png', '第3题图：抽水机、容器AB、水轮机与阀门水路类比电路图', 220);
  setImg(['phy9-lx-q4'], 'assets/exams/phy9-lx-mid-2026/q4.png', '第4题图：塑料棒靠近悬挂铝箔条实验示意图', 280);
  setImg(['phy9-lx-q5-a'], 'assets/exams/phy9-lx-mid-2026/q5_a.png', '第5题图A：灯泡与滑动变阻器并联电路图', 180);
  setImg(['phy9-lx-q5-b'], 'assets/exams/phy9-lx-mid-2026/q5_b.png', '第5题图B：导线将灯泡短路的滑动变阻器电路图', 180);
  setImg(['phy9-lx-q5-c'], 'assets/exams/phy9-lx-mid-2026/q5_c.png', '第5题图C：定值电阻与灯泡串联电路图', 180);
  setImg(['phy9-lx-q5-d'], 'assets/exams/phy9-lx-mid-2026/q5_d.png', '第5题图D：滑动变阻器一上一下与灯泡串联电路图', 180);
  setImg(['phy9-lx-q6'], 'assets/exams/phy9-lx-mid-2026/q6.png', '第6题图A-D：窗户冰花、屋檐冰挂、树上雾凇、草上霜四图', 580);
  setImg(['phy9-lx-q7'], 'assets/exams/phy9-lx-mid-2026/q7.png', '第7题图：比较水与食用油吸热能力双烧杯电加热实验装置图', 380);
  setImg(['phy9-lx-q8'], 'assets/exams/phy9-lx-mid-2026/q8.png', '第8题图：济南传统美食炸藕盒实景图', 240);
  setImg(['phy9-lx-q9'], 'assets/exams/phy9-lx-mid-2026/q9.png', '第9题图甲与图乙：扭转挤压矿泉水瓶与拧松瓶盖冲出白雾实验图', 540);
  setImg(['phy9-lx-q10'], 'assets/exams/phy9-lx-mid-2026/q10.png', '第10题图：含接线柱ABCD的两灯电路盲盒实物示意图', 260);
  setImg(['phy9-lx-q12'], 'assets/exams/phy9-lx-mid-2026/q12.png', '第12题图甲乙丙丁：温度计测液温、电流表电路、空气压缩引火仪、海波熔化', 560);
  setImg(['phy9-lx-q13'], 'assets/exams/phy9-lx-mid-2026/q13.png', '第13题图甲乙丙丁：暖气热水取暖、撒盐融雪、酒精燃气筒热机、气球吸发', 560);
  setImg(['phy9-lx-q14'], 'assets/exams/phy9-lx-mid-2026/q14.png', '第14题图：探究影响导体电阻大小因素abcd四根金属丝实验装置图', 420);
  setImg(['phy9-lx-q15'], 'assets/exams/phy9-lx-mid-2026/q15.png', '第15题图：红灯绿灯开关S₁S₂及甲乙双表实物电路图', 300);
  setImg(['phy9-lx-q17'], 'assets/exams/phy9-lx-mid-2026/q17.png', '第17题图：简易海水淡化蒸发液化装置剖面图', 340);
  setImg(['phy9-lx-q18'], 'assets/exams/phy9-lx-mid-2026/q18.png', '第18题图甲乙丙：自制等离子炮演示实景与内燃机乙丙两冲程对比图', 460);
  setImg(['phy9-lx-q19'], 'assets/exams/phy9-lx-mid-2026/q19.png', '第19题图：冬天手指触碰教室金属门把手静电实景图', 240);
  setImg(['phy9-lx-q20'], 'assets/exams/phy9-lx-mid-2026/q20.png', '第20题图：干路电流表与并联双灯L₁L₂实物转电路图原图', 260);
  setImg(['phy9-lx-q21'], 'assets/exams/phy9-lx-mid-2026/q21.png', '第21题图：汽车驾驶位遮阳板美妆镜与照明灯实景图', 240);
  setImg(['phy9-lx-q22'], 'assets/exams/phy9-lx-mid-2026/q22.png', '第22题图：R₁与R₂并联及电流表A、A₁电路图', 260);
  setImg(['phy9-lx-q24'], 'assets/exams/phy9-lx-mid-2026/q24.png', '第24题图：灯泡L与滑动变阻器R串联及电压表电流表电路图', 260);
  setImg(['phy9-lx-q25'], 'assets/exams/phy9-lx-mid-2026/q25_1.png', '第25题图甲及数据表：探究水沸腾温度特点装置铁杆a铁圈b与0-6min记录表', 520);
  setImg(['phy9-lx-q25-2'], 'assets/exams/phy9-lx-mid-2026/q25_2.png', '第25题图乙：科学书屋《影响沸点的因素》阅读材料', 540);
  setImg(['phy9-lx-q26'], 'assets/exams/phy9-lx-mid-2026/q26.png', '第26题图甲乙丙及数据表：探究串联电路电压特点电路、实物、表盘与三组数据', 580);
  setImg(['phy9-lx-q27'], 'assets/exams/phy9-lx-mid-2026/q27.png', '第27题图甲乙丙及数据表：探究电流与电阻关系电路、实物、0.48A表盘与四组数据', 580);
  setImg(['phy9-lx-q27-5'], 'assets/exams/phy9-lx-mid-2026/q27_5.png', '第27题图丁：小斌实验所得未控压I-R曲线坐标图', 260);

  // 2026.11 济南市槐荫区八年级上期中物理真题 (1:1 超清原卷配图 27/27)
  setImg(['phy8-hy-q1'], 'assets/exams/phy8-hy-mid-2026/q1.png', '第1题图：高楼观光电梯匀速上升实景图', 220);
  setImg(['phy8-hy-q6'], 'assets/exams/phy8-hy-mid-2026/q6.png', '第6题图：我国古代太阳日晷计时工具实景图', 200);
  setImg(['phy8-hy-q7'], 'assets/exams/phy8-hy-mid-2026/q7.png', '第7题图：汽车AI语音助手人车交互驾驶舱实景图', 240);
  setImg(['phy8-hy-q8'], 'assets/exams/phy8-hy-mid-2026/q8.png', '第8题图：高速摄影机拍摄子弹穿过西红柿瞬间照片', 240);
  setImg(['phy8-hy-q9-photo'], 'assets/exams/phy8-hy-mid-2026/q9_photo.png', '第9题图：筷子斜插入盛水玻璃杯中弯折实景图', 220);
  setImg(['phy8-hy-q9-a'], 'assets/exams/phy8-hy-mid-2026/q9_a.png', '第9题图A：光从水斜射入空气折射光线远离法线光路图', 180);
  setImg(['phy8-hy-q9-b'], 'assets/exams/phy8-hy-mid-2026/q9_b.png', '第9题图B：光从水斜射入空气未偏折直线传播光路图', 180);
  setImg(['phy8-hy-q9-c'], 'assets/exams/phy8-hy-mid-2026/q9_c.png', '第9题图C：光从水斜射入空气折射光线靠近法线光路图', 180);
  setImg(['phy8-hy-q9-d'], 'assets/exams/phy8-hy-mid-2026/q9_d.png', '第9题图D：光从空气斜射入水折射光线靠近法线光路图', 180);
  setImg(['phy8-hy-q10-a'], 'assets/exams/phy8-hy-mid-2026/q10_a.png', '第10题图A：声呐海底地形备选剖面图A', 180);
  setImg(['phy8-hy-q10-b'], 'assets/exams/phy8-hy-mid-2026/q10_b.png', '第10题图B：声呐海底地形备选剖面图B', 180);
  setImg(['phy8-hy-q10-c'], 'assets/exams/phy8-hy-mid-2026/q10_c.png', '第10题图C：声呐海底地形备选剖面图C', 180);
  setImg(['phy8-hy-q10-d'], 'assets/exams/phy8-hy-mid-2026/q10_d.png', '第10题图D：声呐海底地形备选剖面图D', 180);
  setImg(['phy8-hy-q13'], 'assets/exams/phy8-hy-mid-2026/q13.png', '第13题图：鼓面纸屑、斜面小车、激光水槽与平面镜棋子四实验装置图', 580);
  setImg(['phy8-hy-q14'], 'assets/exams/phy8-hy-mid-2026/q14.png', '第14题图：小实沿走廊AD经过墙边竖直平面镜示意图', 260);
  setImg(['phy8-hy-q16'], 'assets/exams/phy8-hy-mid-2026/q16.png', '第16题图：毫米刻度尺测量物块长度（6.00cm至8.80cm）示意图', 360);
  setImg(['phy8-hy-q17'], 'assets/exams/phy8-hy-mid-2026/q17.png', '第17题图：公园噪声监测显示41.5dB装置实景图', 220);
  setImg(['phy8-hy-q18'], 'assets/exams/phy8-hy-mid-2026/q18.png', '第18题图：自行车尾灯互垂角反射器结构示意图', 300);
  setImg(['phy8-hy-q19'], 'assets/exams/phy8-hy-mid-2026/q19.png', '第19题图：水槽中斜插平面镜分解太阳光色散实验示意图', 260);
  setImg(['phy8-hy-q20'], 'assets/exams/phy8-hy-mid-2026/q20.png', '第20题图：物体AB与竖直平面镜MN成像作图原图', 220);
  setImg(['phy8-hy-q21'], 'assets/exams/phy8-hy-mid-2026/q21.png', '第21题图：太阳光与水平成60°射入深井放置平面镜作图原图', 200);
  setImg(['phy8-hy-q22'], 'assets/exams/phy8-hy-mid-2026/q22.png', '第22题图：上海中心大厦实景图', 280);
  setImg(['phy8-hy-q23'], 'assets/exams/phy8-hy-mid-2026/q23.png', '第23题图：激光测距仪测量地月距离示意图', 240);
  setImg(['phy8-hy-q24'], 'assets/exams/phy8-hy-mid-2026/q24.png', '第24题表与图：北京南至上海虹桥高铁时刻表及60限速与南京南30km标志牌', 580);
  setImg(['phy8-hy-q25'], 'assets/exams/phy8-hy-mid-2026/q25.png', '第25题图：带刻度尺斜面与小车A、B、C位置及停表示数示意图', 520);
  setImg(['phy8-hy-q26'], 'assets/exams/phy8-hy-mid-2026/q26.png', '第26题图甲乙丙：探究光的反射定律竖板折转及光热电站追日镜图', 580);
  setImg(['phy8-hy-q27'], 'assets/exams/phy8-hy-mid-2026/q27_abc.png?v=1', '第27题图甲乙丙：探究平面镜成像特点装置、侧视a1a2a3与俯视三组数据图', 580);

  // 2026.11 济南市历下区八年级上期中物理真题 (1:1 超清原卷配图 34/34)
  setImg(['phy8-lx-q1'], 'assets/exams/phy8-lx-mid-2026/q1.png', '第1题图：《天工开物》牛牵施耙农夫立耙耕田古画图', 220);
  setImg(['phy8-lx-q2'], 'assets/exams/phy8-lx-mid-2026/q2.png', '第2题图：两臂平伸“一庹”长度估测示意图', 190);
  setImg(['phy8-lx-q5-a'], 'assets/exams/phy8-lx-mid-2026/q5_a.png', '第5题图A：厚刻度尺测量木块操作备选图A', 180);
  setImg(['phy8-lx-q5-b'], 'assets/exams/phy8-lx-mid-2026/q5_b.png', '第5题图B：厚刻度尺测量木块操作备选图B', 180);
  setImg(['phy8-lx-q5-c'], 'assets/exams/phy8-lx-mid-2026/q5_c.png', '第5题图C：厚刻度尺测量木块操作备选图C', 180);
  setImg(['phy8-lx-q5-d'], 'assets/exams/phy8-lx-mid-2026/q5_d.png', '第5题图D：厚刻度尺测量木块操作备选图D', 180);
  setImg(['phy8-lx-q7'], 'assets/exams/phy8-lx-mid-2026/q7.png', '第7题图：高速公路夜间反光轮廓标实景图', 220);
  setImg(['phy8-lx-q7-a'], 'assets/exams/phy8-lx-mid-2026/q7_a.png', '第7题选项A图：日晷计时实景图', 160);
  setImg(['phy8-lx-q7-b'], 'assets/exams/phy8-lx-mid-2026/q7_b.png', '第7题选项B图：海市蜃楼实景图', 175);
  setImg(['phy8-lx-q7-c'], 'assets/exams/phy8-lx-mid-2026/q7_c.png', '第7题选项C图：水中折笔实景图', 160);
  setImg(['phy8-lx-q7-d'], 'assets/exams/phy8-lx-mid-2026/q7_d.png', '第7题选项D图：佛山倒影实景图', 175);
  setImg(['phy8-lx-q8'], 'assets/exams/phy8-lx-mid-2026/q8.png', '第8题图：玻璃罩悬挂音乐盒与抽气进气阀装置图', 240);
  setImg(['phy8-lx-q9'], 'assets/exams/phy8-lx-mid-2026/q9_photo.png', '第9题图：小丽在教室窗户玻璃前看到自己像的实景图', 200);
  setImg(['phy8-lx-q9-a'], 'assets/exams/phy8-lx-mid-2026/q9_a.png', '第9题图A：室外亮室内暗示意图', 175);
  setImg(['phy8-lx-q9-b'], 'assets/exams/phy8-lx-mid-2026/q9_b.png', '第9题图B：室外暗室内亮示意图', 175);
  setImg(['phy8-lx-q9-c'], 'assets/exams/phy8-lx-mid-2026/q9_c.png', '第9题图C：室外暗室内暗示意图', 175);
  setImg(['phy8-lx-q9-d'], 'assets/exams/phy8-lx-mid-2026/q9_d.png', '第9题图D：室外亮室内亮示意图', 175);
  setImg(['phy8-lx-q10'], 'assets/exams/phy8-lx-mid-2026/q10.png', '第10题图：玻璃板、白纸、支架与蜡烛AB平面镜成像装置图', 260);
  setImg(['phy8-lx-q11'], 'assets/exams/phy8-lx-mid-2026/q11.png', '第11题图甲乙丙丁：水母耳风暴仪、加湿器、扬声器烛焰与超声探伤仪四图', 580);
  setImg(['phy8-lx-q12'], 'assets/exams/phy8-lx-mid-2026/q12.png', '第12题图甲乙丙丁：漫反射、路灯人影、水中折射与井底之蛙四光路图', 580);
  setImg(['phy8-lx-q14'], 'assets/exams/phy8-lx-mid-2026/q14.png', '第14题图：激光沿MO射向水槽水面在左侧壁形成A、B两点示意图', 240);
  setImg(['phy8-lx-q15'], 'assets/exams/phy8-lx-mid-2026/q15.png', '第15题图甲乙：测速仪超声波测车速装置图与s-t折线图', 480);
  setImg(['phy8-lx-q16'], 'assets/exams/phy8-lx-mid-2026/q16.png', '第16题图：缠绕20匝细铜丝在刻度尺5cm至6.6cm处示意图', 280);
  setImg(['phy8-lx-q17'], 'assets/exams/phy8-lx-mid-2026/q17.png', '第17题图：白鹭水面飞翔觅食看鱼实景图', 190);
  setImg(['phy8-lx-q18'], 'assets/exams/phy8-lx-mid-2026/q18.png', '第18题图甲乙：竹筒鸟哨A/B/C活塞结构图与《太阳当空照》简谱图', 340);
  setImg(['phy8-lx-q19'], 'assets/exams/phy8-lx-mid-2026/q19.png', '第19题图：智能手表步行信息框（距离3000m/用时45min/步数5000/配速15min/km）', 220);
  setImg(['phy8-lx-q20'], 'assets/exams/phy8-lx-mid-2026/q20.png', '第20题图甲乙：心形小孔阵列纸板成像装置与①②③墙面图案对比图', 580);
  setImg(['phy8-lx-q21'], 'assets/exams/phy8-lx-mid-2026/q21.png', '第21题图：光从空气斜射向水面入射点O与法线作图原图', 240);
  setImg(['phy8-lx-q22'], 'assets/exams/phy8-lx-mid-2026/q22.png', '第22题图：物体AB与竖直平面镜MN成像作图原图', 200);
  setImg(['phy8-lx-q24'], 'assets/exams/phy8-lx-mid-2026/q24.png', '第24题图：机器人A、B完成2×100m接力与20m接力区示意图', 520);
  setImg(['phy8-lx-q25'], 'assets/exams/phy8-lx-mid-2026/q25.png', '第25题图：带刻度斜面小车A、B、C位置及00:00:16至00:00:20电子表示数图', 540);
  setImg(['phy8-lx-q26'], 'assets/exams/phy8-lx-mid-2026/q26.png', '第26题图甲乙：摆球敲击垫材料玻璃杯与分贝仪对比实验图', 540);
  setImg(['phy8-lx-q26-table'], 'assets/exams/phy8-lx-mid-2026/q26_table.png', '第26题数据表：聚酯棉15dB、软木19dB、塑料泡沫17dB降噪数据表', 340);
  setImg(['phy8-lx-q27'], 'assets/exams/phy8-lx-mid-2026/q27.png', '第27题图甲乙丙丁：主动式集光器导光管、烟雾半球激光罩、等高线与对称点图', 580);

  // 2026.11 济南市历城区八年级上期中物理真题 (1:1 超清原卷配图 39/39)
  setImg(['phy8-lc-q1-a'], 'assets/exams/phy8-lc-mid-2026/q1_a.png', '第1题图A：厚刻度尺测量木块备选图A', 175);
  setImg(['phy8-lc-q1-b'], 'assets/exams/phy8-lc-mid-2026/q1_b.png', '第1题图B：厚刻度尺测量木块备选图B', 175);
  setImg(['phy8-lc-q1-c'], 'assets/exams/phy8-lc-mid-2026/q1_c.png', '第1题图C：厚刻度尺测量木块备选图C', 175);
  setImg(['phy8-lc-q1-d'], 'assets/exams/phy8-lc-mid-2026/q1_d.png', '第1题图D：厚刻度尺测量木块备选图D', 175);
  setImg(['phy8-lc-q2'], 'assets/exams/phy8-lc-mid-2026/q2.png', '第2题图：济南护城河游船与石桥实景图', 240);
  setImg(['phy8-lc-q3'], 'assets/exams/phy8-lc-mid-2026/q3.png', '第3题图：渔船声呐、超声波清洗眼镜、B超胎儿与火山爆发四实景图', 580);
  setImg(['phy8-lc-q5'], 'assets/exams/phy8-lc-mid-2026/q5.png', '第5题图：墨子小孔成像模拟装置示意图', 240);
  setImg(['phy8-lc-q5-a'], 'assets/exams/phy8-lc-mid-2026/q5_a.png', '第5题选项A图：水中月实景图', 175);
  setImg(['phy8-lc-q5-b'], 'assets/exams/phy8-lc-mid-2026/q5_b.png', '第5题选项B图：空中桥彩虹实景图', 175);
  setImg(['phy8-lc-q5-c'], 'assets/exams/phy8-lc-mid-2026/q5_c.png', '第5题选项C图：池中鱼实景图', 175);
  setImg(['phy8-lc-q5-d'], 'assets/exams/phy8-lc-mid-2026/q5_d.png', '第5题选项D图：墙上兔手影实景图', 175);
  setImg(['phy8-lc-q6-photo'], 'assets/exams/phy8-lc-mid-2026/q6_photo.png', '第6题图：竖直插入水中的刻度尺水下刻度变密集实景图', 190);
  setImg(['phy8-lc-q6-a'], 'assets/exams/phy8-lc-mid-2026/q6_a.png', '第6题图A：空气与水界面折射光路备选图A', 175);
  setImg(['phy8-lc-q6-b'], 'assets/exams/phy8-lc-mid-2026/q6_b.png', '第6题图B：空气与水界面折射光路备选图B', 175);
  setImg(['phy8-lc-q6-c'], 'assets/exams/phy8-lc-mid-2026/q6_c.png', '第6题图C：空气与水界面折射光路备选图C', 175);
  setImg(['phy8-lc-q6-d'], 'assets/exams/phy8-lc-mid-2026/q6_d.png', '第6题图D：空气与水界面折射光路备选图D', 175);
  setImg(['phy8-lc-q7'], 'assets/exams/phy8-lc-mid-2026/q7.png', '第7题图：大明湖荷花在水面形成倒影实景图', 190);
  setImg(['phy8-lc-q8-a'], 'assets/exams/phy8-lc-mid-2026/q8_a.png', '第8题图A：凸透镜会聚平行光光路图', 180);
  setImg(['phy8-lc-q8-b'], 'assets/exams/phy8-lc-mid-2026/q8_b.png', '第8题图B：三棱镜白光色散光路图', 180);
  setImg(['phy8-lc-q8-c'], 'assets/exams/phy8-lc-mid-2026/q8_c.png', '第8题图C：平行玻璃砖折射光路图', 180);
  setImg(['phy8-lc-q8-d'], 'assets/exams/phy8-lc-mid-2026/q8_d.png', '第8题图D：凹透镜发散平行光光路图', 180);
  setImg(['phy8-lc-q10'], 'assets/exams/phy8-lc-mid-2026/q10.png', '第10题图甲乙：济南春晖路无人快递车实景图与s-t折线图', 560);
  setImg(['phy8-lc-q12'], 'assets/exams/phy8-lc-mid-2026/q12.png', '第12题图甲乙丙丁：圭表、铜镜、伏地听声与天坛三音石四图', 580);
  setImg(['phy8-lc-q14'], 'assets/exams/phy8-lc-mid-2026/q14.png', '第14题图：《小儿垂钓》插画及草叶露珠局部放大图', 280);
  setImg(['phy8-lc-q15'], 'assets/exams/phy8-lc-mid-2026/q15.png', '第15题图甲乙丙丁：停表、折射圆盘水槽、齿轮音调与真空罩闹钟四实验图', 580);
  setImg(['phy8-lc-q16'], 'assets/exams/phy8-lc-mid-2026/q16.png', '第16题图：频闪摄影小球沿毫米刻度尺从A到B运动图', 480);
  setImg(['phy8-lc-q17'], 'assets/exams/phy8-lc-mid-2026/q17.png', '第17题图：伽利略式激光扩束镜透镜①②光路图', 420);
  setImg(['phy8-lc-q18'], 'assets/exams/phy8-lc-mid-2026/q18.png', '第18题图：双手拨动拇指琴金属条实景图', 200);
  setImg(['phy8-lc-q20'], 'assets/exams/phy8-lc-mid-2026/q20.png', '第20题图：入射光线与水平平面镜成30°角作图原图', 260);
  setImg(['phy8-lc-q21'], 'assets/exams/phy8-lc-mid-2026/q21.png', '第21题图：“浇不灭的蜡烛”装置图甲与箭头AB平面镜水杯作图原图乙', 380);
  setImg(['phy8-lc-q22'], 'assets/exams/phy8-lc-mid-2026/q22.png', '第22题图：地面激光站与月球附近“天都一号”卫星角反射器测距图', 280);
  setImg(['phy8-lc-q23'], 'assets/exams/phy8-lc-mid-2026/q23.png', '第23题图：济南黄岗路黄河隧道通车实景图', 260);
  setImg(['phy8-lc-q24'], 'assets/exams/phy8-lc-mid-2026/q24.png', '第24题图：G2660次列车济南东至南京南时刻表', 340);
  setImg(['phy8-lc-q25'], 'assets/exams/phy8-lc-mid-2026/q25.png', '第25题图甲乙丙：夜间玻璃窗影像、平面镜成像装置与厚玻璃板uv1v2示意图', 580);
  setImg(['phy8-lc-q25-5'], 'assets/exams/phy8-lc-mid-2026/q25_5.png', '第25(5)题图：W、U、L、I四个字母模型平面镜成像备选图', 520);
  setImg(['phy8-lc-q25-6'], 'assets/exams/phy8-lc-mid-2026/q25_6.png', '第25(6)题图1与图2：平移推拉窗与内倒窗实景对比图', 320);
  setImg(['phy8-lc-q26'], 'assets/exams/phy8-lc-mid-2026/q26.png', '第26题图甲乙丙丁：故宫乾清宫金匾、冬夏至光路、直角三角板与三平面法线图', 580);
  setImg(['phy8-lc-q27'], 'assets/exams/phy8-lc-mid-2026/q27.png', '第27题图：金属挡板与带刻度斜面小车从A滑至B装置图', 480);
  setImg(['phy8-lc-q27-table'], 'assets/exams/phy8-lc-mid-2026/q27_table.png', '第27(4)题数据表：小刚三次测量AB段路程、时间与速度记录表', 520);

  // 2026.11 济南市槐荫区九年级上期中物理真题 (1:1 超清原卷配图 31/31)
  setImg(['phy9-hy-q1'], 'assets/exams/phy9-hy-mid-2026/q1.png', '第1题图：“打铁花”液态铁水飞溅实景图', 220);
  setImg(['phy9-hy-q2'], 'assets/exams/phy9-hy-mid-2026/q2.png', '第2题图：“长征七号”火箭高空形成“太空水母”火箭云实景图', 200);
  setImg(['phy9-hy-q4'], 'assets/exams/phy9-hy-mid-2026/q4.png', '第4题图：酒精灯加热试管水沸腾白气推动小风车转动实验图', 220);
  setImg(['phy9-hy-q5'], 'assets/exams/phy9-hy-mid-2026/q5.png', '第5题图甲乙：相同电加热器串联加热A、B液体装置与温度-时间图像', 520);
  setImg(['phy9-hy-q6-a'], 'assets/exams/phy9-hy-mid-2026/q6_a.png', '第6题图A：热水杯与冰水杯水珠位置备选图A', 175);
  setImg(['phy9-hy-q6-b'], 'assets/exams/phy9-hy-mid-2026/q6_b.png', '第6题图B：热水杯与冰水杯水珠位置备选图B', 175);
  setImg(['phy9-hy-q6-c'], 'assets/exams/phy9-hy-mid-2026/q6_c.png', '第6题图C：热水杯与冰水杯水珠位置备选图C', 175);
  setImg(['phy9-hy-q6-d'], 'assets/exams/phy9-hy-mid-2026/q6_d.png', '第6题图D：热水杯与室温水杯水珠位置备选图D', 175);
  setImg(['phy9-hy-q7'], 'assets/exams/phy9-hy-mid-2026/q7.png', '第7题图：甲乙相斥与乙丙相吸三轻质小球相互作用图', 320);
  setImg(['phy9-hy-q8-struct'], 'assets/exams/phy9-hy-mid-2026/q8_struct.png', '第8题结构图：小灯泡灯丝、金属支架、金属螺纹壳、连接点与绝缘层剖面图', 260);
  setImg(['phy9-hy-q8-a'], 'assets/exams/phy9-hy-mid-2026/q8_a.png', '第8题图A：干电池与小灯泡连接备选图A', 130);
  setImg(['phy9-hy-q8-b'], 'assets/exams/phy9-hy-mid-2026/q8_b.png', '第8题图B：干电池与小灯泡连接备选图B', 145);
  setImg(['phy9-hy-q8-c'], 'assets/exams/phy9-hy-mid-2026/q8_c.png', '第8题图C：干电池与小灯泡连接备选图C', 145);
  setImg(['phy9-hy-q8-d'], 'assets/exams/phy9-hy-mid-2026/q8_d.png', '第8题图D：干电池与小灯泡连接备选图D', 165);
  setImg(['phy9-hy-q9'], 'assets/exams/phy9-hy-mid-2026/q9.png', '第9题图：灯泡L1、L2与甲、乙两电表实物连接图', 280);
  setImg(['phy9-hy-q10'], 'assets/exams/phy9-hy-mid-2026/q10.png', '第10题图：激光发生器、烟雾、光敏电阻R与R0串联测压电路图', 320);
  setImg(['phy9-hy-q11'], 'assets/exams/phy9-hy-mid-2026/q11.png', '第11题图甲乙丙丁：静电复印、油罐车铁链、飞机导电轮胎与静电释放器四图', 560);
  setImg(['phy9-hy-q13'], 'assets/exams/phy9-hy-mid-2026/q13.png', '第13题图甲乙丙丁：撒盐融雪、地窖放水、梳子吸纸屑与探究电阻影响因素四图', 580);
  setImg(['phy9-hy-q14'], 'assets/exams/phy9-hy-mid-2026/q14.png', '第14题图：矿泉水瓶“空气大炮”拧瓶弹盖冒白气四连拍实景图', 540);
  setImg(['phy9-hy-q15'], 'assets/exams/phy9-hy-mid-2026/q15.png', '第15题图：浮标杠杆、滑动变阻器R、保护电阻R′与油量表自动测油电路图', 280);
  setImg(['phy9-hy-q16'], 'assets/exams/phy9-hy-mid-2026/q16.png', '第16题图：女孩捧热水杯与男孩搓手取暖示意图', 240);
  setImg(['phy9-hy-q18'], 'assets/exams/phy9-hy-mid-2026/q18.png', '第18题图：一拖三车载充电线实物图', 200);
  setImg(['phy9-hy-q19'], 'assets/exams/phy9-hy-mid-2026/q19.png', '第19题图：PM2.5净化器风扇、负电金属网B与正电棉芯C原理图', 480);
  setImg(['phy9-hy-q20'], 'assets/exams/phy9-hy-mid-2026/q20.png', '第20题图：高铁站身份证扫描与人脸识别自动闸门示意图', 300);
  setImg(['phy9-hy-q22'], 'assets/exams/phy9-hy-mid-2026/q22.png', '第22题图：旋钮式电阻箱示数655Ω面板图', 200);
  setImg(['phy9-hy-q24'], 'assets/exams/phy9-hy-mid-2026/q24.png', '第24题图甲乙：便携式酒精测试仪电路图与电压表0-3V量程2V表盘图', 480);
  setImg(['phy9-hy-q25'], 'assets/exams/phy9-hy-mid-2026/q25.png', '第25题图甲乙：电热水壶探究水沸腾82℃温度计与a、b升降温曲线图', 560);
  setImg(['phy9-hy-q26'], 'assets/exams/phy9-hy-mid-2026/q26.png', '第26题图甲乙：并联电路电流规律A/B/C三点电路图与干路实物图', 380);
  setImg(['phy9-hy-q26-table'], 'assets/exams/phy9-hy-mid-2026/q26_table.png', '第26(3)题数据表：IA=0.2A、IB=0.2A、IC=0.4A实验数据表', 420);
  setImg(['phy9-hy-q27'], 'assets/exams/phy9-hy-mid-2026/q27.png', '第27题图甲乙丙：探究电流与电阻关系实物图、0.40A电流表与I-1/R图像', 580);
  setImg(['phy9-hy-q27-table'], 'assets/exams/phy9-hy-mid-2026/q27_table.png', '第27(3)-(4)题数据表：5组定值电阻R与电流I实验数据表', 260);

  // 2026.03.31 济南市历下区九年级物理一模真题 (1:1 超清原卷配图 39/39)
  setImg(['phy9-lx1-q1'], 'assets/exams/phy9-lx-ym1-2026/q1.png', '第1题图：智能机器人敲击青铜句鑃实景图', 230);
  setImg(['phy9-lx1-q2'], 'assets/exams/phy9-lx-ym1-2026/q2.png', '第2题图：长征六号甲运载火箭点火升空实景图', 180);
  setImg(['phy9-lx1-q3'], 'assets/exams/phy9-lx-ym1-2026/q3.png', '第3题图：小猫观察鱼缸中金鱼实景图', 175);
  setImg(['phy9-lx1-q3-a'], 'assets/exams/phy9-lx-ym1-2026/q3_a.png', '第3题图A：灯光下的手影', 170);
  setImg(['phy9-lx1-q3-b'], 'assets/exams/phy9-lx-ym1-2026/q3_b.png', '第3题图B：水中山的倒影', 170);
  setImg(['phy9-lx1-q3-c'], 'assets/exams/phy9-lx-ym1-2026/q3_c.png', '第3题图C：海市蜃楼', 170);
  setImg(['phy9-lx1-q3-d'], 'assets/exams/phy9-lx-ym1-2026/q3_d.png', '第3题图D：树荫下的光斑', 170);
  setImg(['phy9-lx1-q4'], 'assets/exams/phy9-lx-ym1-2026/q4.png', '第4题图：装载货物的无人快递车实景图', 220);
  setImg(['phy9-lx1-q5'], 'assets/exams/phy9-lx-ym1-2026/q5.png', '第5题图：实心物体甲、乙质量与体积关系m-V图像', 260);
  setImg(['phy9-lx1-q6'], 'assets/exams/phy9-lx-ym1-2026/q6.png', '第6题图：《天工开物》脚踩舂米杠杆示意图', 220);
  setImg(['phy9-lx1-q6-a'], 'assets/exams/phy9-lx-ym1-2026/q6_a.png', '第6题图A：钓鱼竿', 170);
  setImg(['phy9-lx1-q6-b'], 'assets/exams/phy9-lx-ym1-2026/q6_b.png', '第6题图B：跷跷板', 170);
  setImg(['phy9-lx1-q6-c'], 'assets/exams/phy9-lx-ym1-2026/q6_c.png', '第6题图C：定滑轮', 145);
  setImg(['phy9-lx1-q6-d'], 'assets/exams/phy9-lx-ym1-2026/q6_d.png', '第6题图D：撬棒', 170);
  setImg(['phy9-lx1-q7'], 'assets/exams/phy9-lx-ym1-2026/q7.png', '第7题图：摩擦过的塑料棒吸引轻小纸人翩翩起舞实景图', 190);
  setImg(['phy9-lx1-q8'], 'assets/exams/phy9-lx-ym1-2026/q8.png', '第8题图：L1、L2并联电路含干路开关S1、支路开关S2与电流表实物图', 320);
  setImg(['phy9-lx1-q9'], 'assets/exams/phy9-lx-ym1-2026/q9.png', '第9题图甲乙：弹簧测力计拉木块与打点计时器两次等距纸带①②图', 520);
  setImg(['phy9-lx1-q10'], 'assets/exams/phy9-lx-ym1-2026/q10.png', '第10题图：“反向蹦极”实景图及O、C、B、A扣环竖直位置示意图', 280);
  setImg(['phy9-lx1-q11'], 'assets/exams/phy9-lx-ym1-2026/q11.png', '第11题图ABCD：托盘天平、弹簧测力计、电流表与电能表读数四图', 600);
  setImg(['phy9-lx1-q13'], 'assets/exams/phy9-lx-ym1-2026/q13.png', '第13题图甲乙丙丁：U形管压强计、滑轮组绕法、斜面小车与测灯泡电阻四实验图', 600);
  setImg(['phy9-lx1-q14'], 'assets/exams/phy9-lx-ym1-2026/q14.png', '第14题图甲乙：坐位体前屈测量仪实景图及简化电路图', 420);
  setImg(['phy9-lx1-q15'], 'assets/exams/phy9-lx-ym1-2026/q15.png', '第15题图甲乙丙丁：浮木块、双提金属块、天平量筒与橡皮膜等压测密度四装置图', 600);
  setImg(['phy9-lx1-q16'], 'assets/exams/phy9-lx-ym1-2026/q16.png', '第16题图：厨房抽油烟机排烟实景图', 210);
  setImg(['phy9-lx1-q17'], 'assets/exams/phy9-lx-ym1-2026/q17.png', '第17题图：超声清洗机清洗眼镜实景图', 210);
  setImg(['phy9-lx1-q18'], 'assets/exams/phy9-lx-ym1-2026/q18.png', '第18题图：济南大明湖与护城河船闸游船实景图', 220);
  setImg(['phy9-lx1-q19'], 'assets/exams/phy9-lx-ym1-2026/q19.png', '第19题图：非洲草原狮子追捕急转弯羚羊实景图', 220);
  setImg(['phy9-lx1-q20'], 'assets/exams/phy9-lx-ym1-2026/q20.png', '第20题图：手机吸附在倾斜纳米微吸支架上的重力作图原图', 210);
  setImg(['phy9-lx1-q21'], 'assets/exams/phy9-lx-ym1-2026/q21.png', '第21题图：“电动发光摇摆鱼”实物图', 200);
  setImg(['phy9-lx1-q22'], 'assets/exams/phy9-lx-ym1-2026/q22.png', '第22题图：港珠澳大桥隧道空心沉管拖运实景图', 240);
  setImg(['phy9-lx1-q23'], 'assets/exams/phy9-lx-ym1-2026/q23.png', '第23题图：定值电阻R0与滑动变阻器R串联含电压表电流表电路图', 230);
  setImg(['phy9-lx1-q24'], 'assets/exams/phy9-lx-ym1-2026/q24.png', '第24题图：济南地铁6号线大明湖西南遗址起重机吊装构件实景图', 250);
  setImg(['phy9-lx1-q25'], 'assets/exams/phy9-lx-ym1-2026/q25.png', '第25题图甲乙：平行光测凸透镜焦距图甲与光具座成像图乙', 580);
  setImg(['phy9-lx1-q25-t1'], 'assets/exams/phy9-lx-ym1-2026/q25_t1.png', '第25(3)题数据表：物距u、像距v与像的大小三组实验数据表', 460);
  setImg(['phy9-lx1-q25-3'], 'assets/exams/phy9-lx-ym1-2026/q25_3.png', '第25题图丙与数据表：水透镜模拟晶状体装置及像距15.0cm时物距焦距对照表', 600);
  setImg(['phy9-lx1-q26'], 'assets/exams/phy9-lx-ym1-2026/q26.png', '第26题图甲乙：静止倾斜杠杆调平图甲与弹簧测力计a/b方向拉杠杆图乙', 560);
  setImg(['phy9-lx1-q26-table'], 'assets/exams/phy9-lx-ym1-2026/q26_table.png', '第26(2)题数据表：杠杆平衡条件四组动力、动力臂、阻力、阻力臂记录表', 520);
  setImg(['phy9-lx1-q26-5'], 'assets/exams/phy9-lx-ym1-2026/q26_5.png', '第26题图丙：四种悬臂式红绿灯支架底座与螺钉设计备选图ABCD', 600);
  setImg(['phy9-lx1-q27'], 'assets/exams/phy9-lx-ym1-2026/q27.png', '第27题图甲乙丙：串联电路图甲、实物连线图乙与1.90V电压表表盘图丙', 580);
  setImg(['phy9-lx1-q27-table'], 'assets/exams/phy9-lx-ym1-2026/q27_table.png', '第27(3)题数据表：串联电路U_AB、U_BC、U_AC三次测量数据表', 460);

  // 2026.04.08 济南市市中区九年级中考一模物理真题 (1:1 超清原卷配图 31/31)
  setImg(['phy9-sz1-q2'], 'assets/exams/phy9-sz-ym1-2026/q2.png', '第2题图：2026央视春晚《武BOT》武术机器人实景图', 220);
  setImg(['phy9-sz1-q4-a'], 'assets/exams/phy9-sz-ym1-2026/q4_a.png', '第4题图A：物理课本的长度', 135);
  setImg(['phy9-sz1-q4-b'], 'assets/exams/phy9-sz-ym1-2026/q4_b.png', '第4题图B：保温杯的直径', 135);
  setImg(['phy9-sz1-q4-c'], 'assets/exams/phy9-sz-ym1-2026/q4_c.png', '第4题图C：手掌的宽度', 140);
  setImg(['phy9-sz1-q4-d'], 'assets/exams/phy9-sz-ym1-2026/q4_d.png', '第4题图D：课桌的高度', 150);
  setImg(['phy9-sz1-q5'], 'assets/exams/phy9-sz-ym1-2026/q5.png', '第5题图甲乙：平面镜成像实验正对位置图甲与侧前方外延位置图乙', 520);
  setImg(['phy9-sz1-q6'], 'assets/exams/phy9-sz-ym1-2026/q6.png', '第6题图：小田练习单杠横梁、右侧支架、距离s与支持力F示意图', 300);
  setImg(['phy9-sz1-q7'], 'assets/exams/phy9-sz-ym1-2026/q7.png', '第7题图甲乙丙丁：测电笔、空气开关、长期插电充电器与高压线风筝四图', 600);
  setImg(['phy9-sz1-q8'], 'assets/exams/phy9-sz-ym1-2026/q8.png', '第8题图：智能快递分拣机器人水平运送与托盘倾斜卸货实景图', 240);
  setImg(['phy9-sz1-q9'], 'assets/exams/phy9-sz-ym1-2026/q9.png', '第9题图：导体棒AB在蹄形磁体磁场中连接灵敏电流计电磁感应装置图', 270);
  setImg(['phy9-sz1-q10'], 'assets/exams/phy9-sz-ym1-2026/q10.png', '第10题图：25℃时伽利略五小球温度计①②漂浮③悬浮④⑤沉底示意图', 230);
  setImg(['phy9-sz1-q11'], 'assets/exams/phy9-sz-ym1-2026/q11.png', '第11题图：长征十号火箭搭载“梦舟”载人飞船联合飞行试验实景图', 240);
  setImg(['phy9-sz1-q12'], 'assets/exams/phy9-sz-ym1-2026/q12.png', '第12题图：一大一小双螯海洋“枪虾”实景图', 240);
  setImg(['phy9-sz1-q13'], 'assets/exams/phy9-sz-ym1-2026/q13.png', '第13题图：A、B两弹簧拉力F-伸长图像及A、B测力计外形图', 480);
  setImg(['phy9-sz1-q14'], 'assets/exams/phy9-sz-ym1-2026/q14.png', '第14题图甲乙丙丁：注射器测大气压、电热切割器、纸锅烧水与菠萝水果电池四图', 600);
  setImg(['phy9-sz1-q15'], 'assets/exams/phy9-sz-ym1-2026/q15.png', '第15题图：电阻箱R0与A2串联后与湿敏电阻R并联及干路表A1电路图', 240);
  setImg(['phy9-sz1-q17'], 'assets/exams/phy9-sz-ym1-2026/q17.png', '第17题图：50g与10g砝码及游码对齐4.2g标尺示数图', 230);
  setImg(['phy9-sz1-q18'], 'assets/exams/phy9-sz-ym1-2026/q18.png', '第18题图：6.5t巨型冰壶在冰面高速撞击测试汽车实景图', 260);
  setImg(['phy9-sz1-q19'], 'assets/exams/phy9-sz-ym1-2026/q19.png', '第19题图：三根高低不同连体玻璃管连通器花瓶实景图', 190);
  setImg(['phy9-sz1-q20'], 'assets/exams/phy9-sz-ym1-2026/q20.png', '第20题图：叶片边缘重心为O点的露珠重力作图原图', 210);
  setImg(['phy9-sz1-q22'], 'assets/exams/phy9-sz-ym1-2026/q22.png', '第22题图：趵突泉文创葫芦状“福禄瓶”泉水大碗茶实景图', 230);
  setImg(['phy9-sz1-q23'], 'assets/exams/phy9-sz-ym1-2026/q23.png', '第23题参数表：山东大学“智慧一号”盾构机总质量、每分钟掘进距离、最大推进力与刀盘直径表', 320);
  setImg(['phy9-sz1-q24'], 'assets/exams/phy9-sz-ym1-2026/q24.png', '第24题图甲乙：电阻箱R1与光敏电阻R2串联测照度电路图及R2-照度关系曲线图', 560);
  setImg(['phy9-sz1-q25'], 'assets/exams/phy9-sz-ym1-2026/q25.png', '第25题图甲乙：甲乙两透镜正对太阳光斑实景图与光具座成像装置图', 560);
  setImg(['phy9-sz1-q25-2'], 'assets/exams/phy9-sz-ym1-2026/q25_2.png', '第25(2)题图ABCD：四种平行光入射凸透镜测焦距光路备选图', 600);
  setImg(['phy9-sz1-q25-3'], 'assets/exams/phy9-sz-ym1-2026/q25_3.png', '第25(3)题数据表：像距恒为15.0cm时不同物距与凸透镜焦距及像大小记录表', 520);
  setImg(['phy9-sz1-q26-mind'], 'assets/exams/phy9-sz-ym1-2026/q26_mind.png', '第26题思维导图：探究滑动摩擦力大小影响因素现象1-3与猜想1-3思维导图', 600);
  setImg(['phy9-sz1-q26-a'], 'assets/exams/phy9-sz-ym1-2026/q26_a.png', '第26题图甲：力传感器拉住静止金属块、水平拉动下方地板砖装置图', 280);
  setImg(['phy9-sz1-q26-table'], 'assets/exams/phy9-sz-ym1-2026/q26_table.png', '第26(3)-(4)题数据表：6组不同材质、潮湿程度、压力与滑动摩擦力实验数据表', 520);
  setImg(['phy9-sz1-q26-b'], 'assets/exams/phy9-sz-ym1-2026/q26_b.png', '第26题图乙：滑动摩擦力f随喷雾次数变化A-B-C-D曲线图', 280);
  setImg(['phy9-sz1-q27'], 'assets/exams/phy9-sz-ym1-2026/q27.png', '第27题图甲乙丙：通电螺线管实验电路图甲、铁屑分布图乙与周围小磁针A/B分布图丙', 580);

  // =========================================================================
  // 2026.1 历下区八年级（上）期末数学真题（20幅1:1原卷超清配图）
  // =========================================================================
  setImg(['math8a-lx-fin-q2'], 'assets/exams/math8a-lx-fin-2026/q2.png', '第2题图：榫卯构件截面图，AB∥CD，∠ABC=65°', 220);
  setImg(['math8a-lx-fin-q4'], 'assets/exams/math8a-lx-fin-2026/q4.png', '第4题图：A、B两位同学9次一分钟跳绳成绩折线统计图', 380);
  setImg(['math8a-lx-fin-q5-a'], 'assets/exams/math8a-lx-fin-2026/q5_a.png', '第5题选项A：中华传统纹样图A', 130);
  setImg(['math8a-lx-fin-q5-b'], 'assets/exams/math8a-lx-fin-2026/q5_b.png', '第5题选项B：中华传统纹样图B', 130);
  setImg(['math8a-lx-fin-q5-c'], 'assets/exams/math8a-lx-fin-2026/q5_c.png', '第5题选项C：中华传统纹样图C', 130);
  setImg(['math8a-lx-fin-q5-d'], 'assets/exams/math8a-lx-fin-2026/q5_d.png', '第5题选项D：中华传统纹样图D（中心对称双卷云纹）', 130);
  setImg(['math8a-lx-fin-q8'], 'assets/exams/math8a-lx-fin-2026/q8.png', '第8题图：Rt△ABC沿AC方向平移得△A\'B\'C\'，点A\'在∠ABC角平分线上', 290);
  setImg(['math8a-lx-fin-q9'], 'assets/exams/math8a-lx-fin-2026/q9.png', '第9题图：点O为△ABC三边垂直平分线交点，连接BO、CO', 240);
  setImg(['math8a-lx-fin-q10'], 'assets/exams/math8a-lx-fin-2026/q10.png', '第10题图1与图2：坐标系中长方形EFGH沿DC平移与重叠面积S-d函数图象', 580);
  setImg(['math8a-lx-fin-q11'], 'assets/exams/math8a-lx-fin-2026/q11.png', '第11题图：△ABC绕点A顺时针旋转40°得△AB\'C\'', 210);
  setImg(['math8a-lx-fin-q13'], 'assets/exams/math8a-lx-fin-2026/q13.png', '第13题图：Rt△ABC中∠C=90°，角平分线AD交BC于点D', 240);
  setImg(['math8a-lx-fin-q15'], 'assets/exams/math8a-lx-fin-2026/q15.png', '第15题图：矩形ABCD中E为AB中点，定长线段MN在BC上滑动', 270);
  setImg(['math8a-lx-fin-q18'], 'assets/exams/math8a-lx-fin-2026/q18.png', '第18题图：共斜边AB的Rt△ABC与Rt△BAD全等证明图', 280);
  setImg(['math8a-lx-fin-q19'], 'assets/exams/math8a-lx-fin-2026/q19.png', '第19题图：产品销售收入l₁与销售成本l₂一次函数图象', 280);
  setImg(['math8a-lx-fin-q20'], 'assets/exams/math8a-lx-fin-2026/q20.png', '第20题图1与图2：课本30°角直角三角形拼图法与尺规截长法证明图', 520);
  setImg(['math8a-lx-fin-q21'], 'assets/exams/math8a-lx-fin-2026/q21.png', '第21题图：俄罗斯方块网格平移与中心对称坐标系图', 340);
  setImg(['math8a-lx-fin-q22-1'], 'assets/exams/math8a-lx-fin-2026/q22_1.png', '第22题图1与图2：八年级1班和2班科学素养竞赛成绩频数直方图', 580);
  setImg(['math8a-lx-fin-q22-2'], 'assets/exams/math8a-lx-fin-2026/q22_2.png', '第22题数据统计表与图3：两班最小值、四分位数统计表与箱线图', 620);
  setImg(['math8a-lx-fin-q24'], 'assets/exams/math8a-lx-fin-2026/q24.png', '第24题图与备用图：一次函数y=-(1/2)x+1绕点A旋转与y轴交点图', 520);
  setImg(['math8a-lx-fin-q25'], 'assets/exams/math8a-lx-fin-2026/q25.png', '第25题图1与图2：等腰Rt△ABC动点旋转180°构造手拉手综合压轴图', 580);

  // =========================================================================
  // 2026.1 天桥区八年级（上）期末数学真题（21幅1:1原卷去水印超清配图）
  // =========================================================================
  setImg(['math8a-tq-fin-q3'], 'assets/exams/math8a-tq-fin-2026/q3.png', '第3题图：平行线AB∥CD与折线角∠A=37°、∠C=65°求∠F图', 250);
  setImg(['math8a-tq-fin-q6'], 'assets/exams/math8a-tq-fin-2026/q6.png', '第6题图：八年级1班和2班考试成绩对比箱线图', 340);
  setImg(['math8a-tq-fin-q8-a'], 'assets/exams/math8a-tq-fin-2026/q8_a.png', '第8题选项A：过一三四象限一次函数图象', 145);
  setImg(['math8a-tq-fin-q8-b'], 'assets/exams/math8a-tq-fin-2026/q8_b.png', '第8题选项B：过一二四象限一次函数图象', 145);
  setImg(['math8a-tq-fin-q8-c'], 'assets/exams/math8a-tq-fin-2026/q8_c.png', '第8题选项C：过一二三象限一次函数图象', 145);
  setImg(['math8a-tq-fin-q8-d'], 'assets/exams/math8a-tq-fin-2026/q8_d.png', '第8题选项D：过二三四象限一次函数图象', 145);
  setImg(['math8a-tq-fin-q9'], 'assets/exams/math8a-tq-fin-2026/q9.png', '第9题图：△ABC中BC边垂直平分线MN与动点D求周长最小值图', 270);
  setImg(['math8a-tq-fin-q10'], 'assets/exams/math8a-tq-fin-2026/q10.png', '第10题图：∠ABC=45°双垂线CD⊥AB、BE⊥AC与BC中点H综合几何图', 280);
  setImg(['math8a-tq-fin-q13'], 'assets/exams/math8a-tq-fin-2026/q13.png', '第13题图：直线l₁与l₂相交于点P(1,2)坐标系图', 240);
  setImg(['math8a-tq-fin-q14'], 'assets/exams/math8a-tq-fin-2026/q14.png', '第14题图：雅西高速货车OM与轿车AN行程函数图象', 340);
  setImg(['math8a-tq-fin-q15'], 'assets/exams/math8a-tq-fin-2026/q15.png', '第15题图：坐标系中BA绕y轴动点B逆时针旋转90°至BC求OC最小值图', 240);
  setImg(['math8a-tq-fin-q18'], 'assets/exams/math8a-tq-fin-2026/q18.png', '第18题图：△ABC中CD平分∠ACB且DE=CE证明DE∥BC图', 260);
  setImg(['math8a-tq-fin-q19'], 'assets/exams/math8a-tq-fin-2026/q19.png', '第19题图：DE⊥AC、BF⊥AC共线直角三角形全等证明图', 280);
  setImg(['math8a-tq-fin-q20'], 'assets/exams/math8a-tq-fin-2026/q20.png', '第20题图：10×10网格坐标系中△ABC对称作图与将军饮马原图', 360);
  setImg(['math8a-tq-fin-q21'], 'assets/exams/math8a-tq-fin-2026/q21.png', '第21题统计表与扇形图：40名学生校外体育活动时间分组统计表与扇形统计图', 620);
  setImg(['math8a-tq-fin-q23'], 'assets/exams/math8a-tq-fin-2026/q23.png', '第23题图1与图2：“分移函数”作图网格与含矩形ABCD网格坐标系图', 600);
  setImg(['math8a-tq-fin-q24'], 'assets/exams/math8a-tq-fin-2026/q24.png', '第24题图1：直线l₁与l₂相交于C及坐标轴交点A、B、D、E综合压轴图', 320);
  setImg(['math8a-tq-fin-q25-1'], 'assets/exams/math8a-tq-fin-2026/q25_1.png', '第25题图1：含30°角Rt△ABC及其斜边中线CE示意图', 230);
  setImg(['math8a-tq-fin-q25-2'], 'assets/exams/math8a-tq-fin-2026/q25_2.png', '第25题图2：点D在CB边上作等边△ADP连接BP几何探究图', 240);
  setImg(['math8a-tq-fin-q25-3'], 'assets/exams/math8a-tq-fin-2026/q25_3.png', '第25题图3：点D在CB延长线上作等边△ADP连接BP几何证明图', 260);
  setImg(['math8a-tq-fin-q25-4'], 'assets/exams/math8a-tq-fin-2026/q25_4.png', '第25题图4：∠AOB=150°坐标系中构造等边△ABC求C点坐标压轴图', 280);

  // =========================================================================
  // 2026.1 市中区八年级（上）期末数学真题（22幅1:1原卷3×超清配图）
  // =========================================================================
  setImg(['math8a-sz-fin-q4'], 'assets/exams/math8a-sz-fin-2026/q4.png', '第4题图：一副直角三角板叠放求∠1度数图', 310);
  setImg(['math8a-sz-fin-q7'], 'assets/exams/math8a-sz-fin-2026/q7.png', '第7题图：直线y₁=x+b与y₂=kx-1相交于横坐标为-1的点P', 240);
  setImg(['math8a-sz-fin-q7-a'], 'assets/exams/math8a-sz-fin-2026/q7_a.png', '第7题选项A：数轴x>-1（空心向右）', 170);
  setImg(['math8a-sz-fin-q7-b'], 'assets/exams/math8a-sz-fin-2026/q7_b.png', '第7题选项B：数轴x<-1（空心向左）', 170);
  setImg(['math8a-sz-fin-q7-c'], 'assets/exams/math8a-sz-fin-2026/q7_c.png', '第7题选项C：数轴x≥-1（实心向右）', 170);
  setImg(['math8a-sz-fin-q7-d'], 'assets/exams/math8a-sz-fin-2026/q7_d.png', '第7题选项D：数轴x≤-1（实心向左）', 170);
  setImg(['math8a-sz-fin-q8'], 'assets/exams/math8a-sz-fin-2026/q8.png', '第8题成绩表：小莹读9分、听8分、写8分各项成绩表', 380);
  setImg(['math8a-sz-fin-q9'], 'assets/exams/math8a-sz-fin-2026/q9.png', '第9题图：等腰△ABC中尺规作角平分线BE与BC垂直平分线PQ交于F图', 250);
  setImg(['math8a-sz-fin-q10'], 'assets/exams/math8a-sz-fin-2026/q10.png', '第10题图：120°等腰△ABC底边垂线AD延长线上点O与OP=OB综合图', 290);
  setImg(['math8a-sz-fin-q12'], 'assets/exams/math8a-sz-fin-2026/q12.png', '第12题图：第四套人民币1角硬币及其边缘正九边形示意图', 320);
  setImg(['math8a-sz-fin-q13'], 'assets/exams/math8a-sz-fin-2026/q13.png', '第13题图：中华秋沙鸭出现地A、B、C网格坐标定位图', 220);
  setImg(['math8a-sz-fin-q15'], 'assets/exams/math8a-sz-fin-2026/q15.png', '第15题图：坐标系中等边△ABC新定义“和等点”压轴图', 240);
  setImg(['math8a-sz-fin-q17'], 'assets/exams/math8a-sz-fin-2026/q17.png', '第17题数轴：-5到5数轴作图原图', 420);
  setImg(['math8a-sz-fin-q18'], 'assets/exams/math8a-sz-fin-2026/q18.png', '第18题图：Rt△ABC与Rt△DFE共线HL全等证明图', 280);
  setImg(['math8a-sz-fin-q19'], 'assets/exams/math8a-sz-fin-2026/q19.png', '第19题图：等腰△ABC中AB∥DE、∠1=∠2求△CDE周长图', 270);
  setImg(['math8a-sz-fin-q20'], 'assets/exams/math8a-sz-fin-2026/q20.png', '第20题图：12×12正方形网格坐标系△ABC轴对称与将军饮马原图', 340);
  setImg(['math8a-sz-fin-q23-1'], 'assets/exams/math8a-sz-fin-2026/q23_1.png', '第23题成绩表：A队与B队各8名队员100米跑测试成绩表', 600);
  setImg(['math8a-sz-fin-q23-2'], 'assets/exams/math8a-sz-fin-2026/q23_2.png', '第23题箱线图：A队与B队100米跑测试成绩对比箱线图', 260);
  setImg(['math8a-sz-fin-q24'], 'assets/exams/math8a-sz-fin-2026/q24.png', '第24题图1与备用图：直线BC与直线AB坐标综合压轴图', 480);
  setImg(['math8a-sz-fin-q25-1'], 'assets/exams/math8a-sz-fin-2026/q25_1.png', '第25题图1：共直角顶点双等腰Rt△ABC与△ADE（点D在BC上）', 270);
  setImg(['math8a-sz-fin-q25-2'], 'assets/exams/math8a-sz-fin-2026/q25_2.png', '第25题图2：共直角顶点双等腰Rt△ABC与△ADE（点D在△ABC外）', 290);
  setImg(['math8a-sz-fin-q25-3'], 'assets/exams/math8a-sz-fin-2026/q25_3.png', '第25题图3：∠BDC=60°拓展探究压轴图', 270);

  // =========================================================================
  // 2026.11 高新区八年级（上）期中数学真题（20幅1:1原卷3×超清配图）
  // =========================================================================
  setImg(['math8a-gx-mid-q3'], 'assets/exams/math8a-gx-mid-2026/q3.png', '第3题图：方格纸上“高”“新”“区”三字格点坐标定位图', 210);
  setImg(['math8a-gx-mid-q5-a'], 'assets/exams/math8a-gx-mid-2026/q5_a.png', '第5题选项A：小旗平移图A', 145);
  setImg(['math8a-gx-mid-q5-b'], 'assets/exams/math8a-gx-mid-2026/q5_b.png', '第5题选项B：小旗关于x轴对称图B', 145);
  setImg(['math8a-gx-mid-q5-c'], 'assets/exams/math8a-gx-mid-2026/q5_c.png', '第5题选项C：小旗关于y轴对称图C', 145);
  setImg(['math8a-gx-mid-q5-d'], 'assets/exams/math8a-gx-mid-2026/q5_d.png', '第5题选项D：小旗关于原点对称图D', 145);
  setImg(['math8a-gx-mid-q6-a'], 'assets/exams/math8a-gx-mid-2026/q6_a.png', '第6题选项A：过一二三象限一次函数图象', 145);
  setImg(['math8a-gx-mid-q6-b'], 'assets/exams/math8a-gx-mid-2026/q6_b.png', '第6题选项B：过一二四象限一次函数图象', 145);
  setImg(['math8a-gx-mid-q6-c'], 'assets/exams/math8a-gx-mid-2026/q6_c.png', '第6题选项C：过一三四象限一次函数图象', 145);
  setImg(['math8a-gx-mid-q6-d'], 'assets/exams/math8a-gx-mid-2026/q6_d.png', '第6题选项D：过二三四象限一次函数图象', 145);
  setImg(['math8a-gx-mid-q9'], 'assets/exams/math8a-gx-mid-2026/q9.png', '第9题图：新能源汽车快速充电桩折线ABC与普通充电桩线段AD图象', 340);
  setImg(['math8a-gx-mid-q13'], 'assets/exams/math8a-gx-mid-2026/q13.png', '第13题图：数轴上A(a)、B(-1)、O(0)、C(√2)位置关系图', 240);
  setImg(['math8a-gx-mid-q15'], 'assets/exams/math8a-gx-mid-2026/q15.png', '第15题图：步道y=x动点Q与花坛D(5,0)构造等腰Rt△DQE求OE+DE最小值图', 250);
  setImg(['math8a-gx-mid-q19'], 'assets/exams/math8a-gx-mid-2026/q19.png', '第19题图：正方形网格中△ABC关于直线l轴对称作图与将军饮马原图', 310);
  setImg(['math8a-gx-mid-q21-1'], 'assets/exams/math8a-gx-mid-2026/q21_1.png', '第21题图1：EF∥BC铅垂线段长EF=3坐标综合图', 230);
  setImg(['math8a-gx-mid-q21-2'], 'assets/exams/math8a-gx-mid-2026/q21_2.png', '第21题图2：EF∥AO水平线段长EF=3坐标综合图', 230);
  setImg(['math8a-gx-mid-q22-1'], 'assets/exams/math8a-gx-mid-2026/q22_1.png', '第22题数据表：浮箭漏供水时间x(h)与箭尺读数y(cm)5组实验数据表', 580);
  setImg(['math8a-gx-mid-q22-2'], 'assets/exams/math8a-gx-mid-2026/q22_2.png', '第22题图①与图②：《九章算术》浮箭漏示意图与供水时间-箭尺读数网格坐标系', 540);
  setImg(['math8a-gx-mid-q23'], 'assets/exams/math8a-gx-mid-2026/q23.png', '第23题图与备用图：直线y=(1/2)x-6与y=-x交于C及动点P等腰三角形综合图', 520);
  setImg(['math8a-gx-mid-q25-1'], 'assets/exams/math8a-gx-mid-2026/q25_1.png', '第25题图1：直线l：y=-(1/2)x+2与坐标轴交于A、B图', 250);
  setImg(['math8a-gx-mid-q25-2'], 'assets/exams/math8a-gx-mid-2026/q25_2.png', '第25题图2：高新区空地△ABC与笔直道路l动点D分割四边形面积1:4压轴图', 260);

  // =========================================================================
  // 2026.11 市中区八年级（上）期中数学真题（15幅1:1原卷3×超清配图）
  // =========================================================================
  setImg(['math8a-sz-mid-q4'], 'assets/exams/math8a-sz-mid-2026/q4.png', '第4题图：影院平面图小明、小强、小华格点位置坐标图', 210);
  setImg(['math8a-sz-mid-q7'], 'assets/exams/math8a-sz-mid-2026/q7.png', '第7题图：边长为1的正方形ABCD在数轴上以A(1)为圆心AC为半径作弧交于E', 320);
  setImg(['math8a-sz-mid-q8-a'], 'assets/exams/math8a-sz-mid-2026/q8_a.png', '第8题选项A：双一次函数图象A', 145);
  setImg(['math8a-sz-mid-q8-b'], 'assets/exams/math8a-sz-mid-2026/q8_b.png', '第8题选项B：双一次函数图象B', 145);
  setImg(['math8a-sz-mid-q8-c'], 'assets/exams/math8a-sz-mid-2026/q8_c.png', '第8题选项C：双一次函数图象C', 145);
  setImg(['math8a-sz-mid-q8-d'], 'assets/exams/math8a-sz-mid-2026/q8_d.png', '第8题选项D：双一次函数图象D', 145);
  setImg(['math8a-sz-mid-q9'], 'assets/exams/math8a-sz-mid-2026/q9.png', '第9题数据表：某山区海拔高度x与气温y对应数据表', 520);
  setImg(['math8a-sz-mid-q10'], 'assets/exams/math8a-sz-mid-2026/q10.png', '第10题图：坐标系中整点蛇形箭头排列规律图', 340);
  setImg(['math8a-sz-mid-q15'], 'assets/exams/math8a-sz-mid-2026/q15.png', '第15题图：等腰Rt△ABC动点D、E满足BD=AE求AD+CE最小值压轴图', 240);
  setImg(['math8a-sz-mid-q19'], 'assets/exams/math8a-sz-mid-2026/q19.png', '第19题图：长方形花坛ABCD与对角线栅栏AC示意图', 250);
  setImg(['math8a-sz-mid-q21'], 'assets/exams/math8a-sz-mid-2026/q21.png', '第21题图：10×10网格坐标系中△ABC轴对称作图与将军饮马原图', 340);
  setImg(['math8a-sz-mid-q22'], 'assets/exams/math8a-sz-mid-2026/q22.png', '第22题图：直线y₁=(3/4)x+3与y₂=kx+b相交于点B(4,a)坐标图', 250);
  setImg(['math8a-sz-mid-q23'], 'assets/exams/math8a-sz-mid-2026/q23.png', '第23题图：智能送餐机器人聪聪与慧慧示意图及路程-时间函数图象', 460);
  setImg(['math8a-sz-mid-q25-1'], 'assets/exams/math8a-sz-mid-2026/q25_1.png', '第25题图1：直线AB：y=-x+6与过B、C(-3,0)直线图', 250);
  setImg(['math8a-sz-mid-q25-2'], 'assets/exams/math8a-sz-mid-2026/q25_2.png', '第25题图2：动点P构等腰Rt△BPQ求QB-QD最大值压轴图', 310);

  // =========================================================================
  // 2025.11 历城区八年级（上）期中数学真题（13幅1:1原卷3×超清配图）
  // =========================================================================
  setImg(['math8a-lc-mid-q3'], 'assets/exams/math8a-lc-mid-2025/q3.png', '第3题图：枫叶标本平面直角坐标系格点定位图', 200);
  setImg(['math8a-lc-mid-q6'], 'assets/exams/math8a-lc-mid-2025/q6.png', '第6题图：12块相同小长方形拼成宽为40的大长方形示意图', 280);
  setImg(['math8a-lc-mid-q8'], 'assets/exams/math8a-lc-mid-2025/q8.png', '第8题图：数轴上Rt△ABC以A(-1)为圆心AC为半径画弧交于E', 290);
  setImg(['math8a-lc-mid-q9'], 'assets/exams/math8a-lc-mid-2025/q9.png', '第9题图：直线y=kx+b与y=mx+n相交于点(2,-1)坐标系图', 220);
  setImg(['math8a-lc-mid-q10'], 'assets/exams/math8a-lc-mid-2025/q10.png', '第10题图：直线y=-x+4与y=(1/2)x相交于点D坐标系图', 230);
  setImg(['math8a-lc-mid-q13'], 'assets/exams/math8a-lc-mid-2025/q13.png', '第13题图：一次函数y=kx+b经过点A(1,2)坐标系图', 210);
  setImg(['math8a-lc-mid-q14'], 'assets/exams/math8a-lc-mid-2025/q14.png', '第14题图：刘徽“勾股形”图1分割与图2双勾股形拼成长方形图', 310);
  setImg(['math8a-lc-mid-q18'], 'assets/exams/math8a-lc-mid-2025/q18.png', '第18题图：10×10网格坐标系中△ABC与直线l(x=1)对称图', 310);
  setImg(['math8a-lc-mid-q20'], 'assets/exams/math8a-lc-mid-2025/q20.png', '第20题图：海伦公式应用△ABC及BC边上高AD示意图', 240);
  setImg(['math8a-lc-mid-q22'], 'assets/exams/math8a-lc-mid-2025/q22.png', '第22题图：甲、乙两种水果销售额y(元)与销售量x(kg)函数图象', 350);
  setImg(['math8a-lc-mid-q23-1'], 'assets/exams/math8a-lc-mid-2025/q23_1.png', '第23题(1)数据表：函数y=√((x-1)²)-3的x与y对应值表', 520);
  setImg(['math8a-lc-mid-q23-2'], 'assets/exams/math8a-lc-mid-2025/q23_2.png', '第23题(2)网格坐标系：描点画函数y=√((x-1)²)-3图象网格图', 360);
  setImg(['math8a-lc-mid-q24'], 'assets/exams/math8a-lc-mid-2025/q24.png', '第24题图与备用图：直线l₁(y=x)与l₂交于A及坐标系压轴图', 540);

  // =========================================================================
  // 2025.6 长清区八年级（下）期末数学真题（19幅1:1原卷3×超清配图）
  // =========================================================================
  setImg(['math8b-cq-fin-q1-a'], 'assets/exams/math8b-cq-fin-2025/q1_a.png', '第1题选项A：自由式小轮车体育运动图标', 135);
  setImg(['math8b-cq-fin-q1-b'], 'assets/exams/math8b-cq-fin-2025/q1_b.png', '第1题选项B：游泳体育运动图标', 120);
  setImg(['math8b-cq-fin-q1-c'], 'assets/exams/math8b-cq-fin-2025/q1_c.png', '第1题选项C：乒乓球体育运动图标', 125);
  setImg(['math8b-cq-fin-q1-d'], 'assets/exams/math8b-cq-fin-2025/q1_d.png', '第1题选项D：网球体育运动图标', 125);
  setImg(['math8b-cq-fin-q2'], 'assets/exams/math8b-cq-fin-2025/q2.png', '第2题图：实数m、0、1、n在数轴上的对应点位置图', 280);
  setImg(['math8b-cq-fin-q7'], 'assets/exams/math8b-cq-fin-2025/q7.png', '第7题图：△ABC绕点A逆时针旋转得△AB\'C\'且点B\'在BC边上', 270);
  setImg(['math8b-cq-fin-q8'], 'assets/exams/math8b-cq-fin-2025/q8.png', '第8题图：△ABC中位线DE与∠AFB=90°求EF长图', 280);
  setImg(['math8b-cq-fin-q9'], 'assets/exams/math8b-cq-fin-2025/q9.png', '第9题图：∠B=135°菱形ABCD中尺规作AB中垂线交AD于E求CE图', 270);
  setImg(['math8b-cq-fin-q10'], 'assets/exams/math8b-cq-fin-2025/q10.png', '第10题图：矩形ABCD中动点E、F满足AE=CF求BF+CE最小值图', 270);
  setImg(['math8b-cq-fin-q13'], 'assets/exams/math8b-cq-fin-2025/q13.png', '第13题图：正六边形ABCDEF与正方形ABGH共边摆放求∠BCG图', 220);
  setImg(['math8b-cq-fin-q14'], 'assets/exams/math8b-cq-fin-2025/q14.png', '第14题图：线段AO向右平移得平行四边形OABC面积15求点B图', 220);
  setImg(['math8b-cq-fin-q15'], 'assets/exams/math8b-cq-fin-2025/q15.png', '第15题图：∠ABC=120°菱形ABCD折叠点A落于BC中点E求ME图', 240);
  setImg(['math8b-cq-fin-q18'], 'assets/exams/math8b-cq-fin-2025/q18.png', '第18题图：平行四边形ABCD中AE=CF且EF与BD交于O证OE=OF图', 280);
  setImg(['math8b-cq-fin-q20'], 'assets/exams/math8b-cq-fin-2025/q20.png', '第20题图：12×12网格坐标系△ABC平移与中心对称作图原图', 340);
  setImg(['math8b-cq-fin-q21'], 'assets/exams/math8b-cq-fin-2025/q21.png', '第21题图：平行四边形ABCD对角线中点E、F构造四边形AECF图', 320);
  setImg(['math8b-cq-fin-q23'], 'assets/exams/math8b-cq-fin-2025/q23.png', '第23题图：一面靠墙AD围成长方形生物园ABCD示意图', 310);
  setImg(['math8b-cq-fin-q24'], 'assets/exams/math8b-cq-fin-2025/q24.png', '第24题主图与备用图：直线AB与BC交于B坐标系综合压轴图', 560);
  setImg(['math8b-cq-fin-q25-1'], 'assets/exams/math8b-cq-fin-2025/q25_1.png', '第25题图1：AB=AD、BC=DC垂美四边形ABCD示意图', 280);
  setImg(['math8b-cq-fin-q25-2'], 'assets/exams/math8b-cq-fin-2025/q25_2.png', '第25题图2：Rt△ACB向外作正方形ACFG与ABDE垂美四边形压轴图', 310);

  // =========================================================================
  // 2026.1 高新区七年级（上）期末数学真题（27幅1:1原卷3×超清配图）
  // =========================================================================
  setImg(['math7a-gx-fin-q1'], 'assets/exams/math7a-gx-fin-2026/q1.png', '第1题图：直角梯形绕虚线旋转一周示意图', 130);
  setImg(['math7a-gx-fin-q1-a'], 'assets/exams/math7a-gx-fin-2026/q1_a.png', '第1题选项A：圆台立体图', 110);
  setImg(['math7a-gx-fin-q1-b'], 'assets/exams/math7a-gx-fin-2026/q1_b.png', '第1题选项B：上圆锥下圆柱组合几何体', 110);
  setImg(['math7a-gx-fin-q1-c'], 'assets/exams/math7a-gx-fin-2026/q1_c.png', '第1题选项C：圆锥立体图', 110);
  setImg(['math7a-gx-fin-q1-d'], 'assets/exams/math7a-gx-fin-2026/q1_d.png', '第1题选项D：圆柱立体图', 110);
  setImg(['math7a-gx-fin-q3-a'], 'assets/exams/math7a-gx-fin-2026/q3_a.png', '第3题选项A：6正方形5-1排展开图', 145);
  setImg(['math7a-gx-fin-q3-b'], 'assets/exams/math7a-gx-fin-2026/q3_b.png', '第3题选项B：6正方形1-5排展开图', 145);
  setImg(['math7a-gx-fin-q3-c'], 'assets/exams/math7a-gx-fin-2026/q3_c.png', '第3题选项C：6正方形1-4-1型正方体展开图', 145);
  setImg(['math7a-gx-fin-q3-d'], 'assets/exams/math7a-gx-fin-2026/q3_d.png', '第3题选项D：6正方形2-4同侧展开图', 145);
  setImg(['math7a-gx-fin-q4'], 'assets/exams/math7a-gx-fin-2026/q4.png', '第4题图：数轴上手掌遮挡-1与0之间点的位置图', 280);
  setImg(['math7a-gx-fin-q5'], 'assets/exams/math7a-gx-fin-2026/q5.png', '第5题图：一副三角板直角顶点重合于O叠放图', 230);
  setImg(['math7a-gx-fin-q7'], 'assets/exams/math7a-gx-fin-2026/q7.png', '第7题图：直线上顺次四点A、B、C、D线段关系图', 250);
  setImg(['math7a-gx-fin-q8'], 'assets/exams/math7a-gx-fin-2026/q8.png', '第8题图：班级最喜爱体育运动项目单选调查问卷框图', 430);
  setImg(['math7a-gx-fin-q9'], 'assets/exams/math7a-gx-fin-2026/q9.png', '第9题图：长2a宽a长方形扣除半径a半圆阴影面积图', 200);
  setImg(['math7a-gx-fin-q10'], 'assets/exams/math7a-gx-fin-2026/q10.png', '第10题图：2017-2024年中国数字经济行业市场规模与增速双轴统计图', 480);
  setImg(['math7a-gx-fin-q11'], 'assets/exams/math7a-gx-fin-2026/q11.png', '第11题图：四组方格数字规律求m与n示意图', 480);
  setImg(['math7a-gx-fin-q17'], 'assets/exams/math7a-gx-fin-2026/q17.png', '第17题图：尺规作线段a、b、c与直线点A、B、E、C、D示意图', 400);
  setImg(['math7a-gx-fin-q18'], 'assets/exams/math7a-gx-fin-2026/q18.png', '第18题表：整式ax+b随x取不同值对应数据表', 520);
  setImg(['math7a-gx-fin-q21'], 'assets/exams/math7a-gx-fin-2026/q21.png', '第21题图：6个小立方体组合体及从正面看、从左面看3×3网格图', 430);
  setImg(['math7a-gx-fin-q23'], 'assets/exams/math7a-gx-fin-2026/q23.png', '第23题图：正方形网格格点A、B、C、D无刻度直尺作图原图', 340);
  setImg(['math7a-gx-fin-q24'], 'assets/exams/math7a-gx-fin-2026/q24.png', '第24题图：小马同学所画∠BOA与射线OC在内侧示意图', 220);
  setImg(['math7a-gx-fin-q25'], 'assets/exams/math7a-gx-fin-2026/q25.png', '第25题图：直线上点A、C、D、B位置示意图', 480);
  setImg(['math7a-gx-fin-q26'], 'assets/exams/math7a-gx-fin-2026/q26.png', '第26题图：4路公共汽车从火车站到体育馆部分行车路线图', 460);
  setImg(['math7a-gx-fin-q27-1'], 'assets/exams/math7a-gx-fin-2026/q27_1.png', '第27题①：抽取的学生成绩频数分布表', 490);
  setImg(['math7a-gx-fin-q27-2'], 'assets/exams/math7a-gx-fin-2026/q27_2.png', '第27题②③：抽取的学生成绩频数分布直方图与扇形统计图', 480);
  setImg(['math7a-gx-fin-q28'], 'assets/exams/math7a-gx-fin-2026/q28.png', '第28题表：党史知识竞赛3名参赛者A、B、C答对答错得分表', 520);
  setImg(['math7a-gx-fin-q30'], 'assets/exams/math7a-gx-fin-2026/q30.png', '第30题图：刻度-8至5的数轴动点综合压轴图', 480);

  // =========================================================================
  // 2026.11 高新区七年级（上）期中数学真题（17幅1:1原卷3×超清配图）
  // =========================================================================
  setImg(['math7a-gx-mid-q3'], 'assets/exams/math7a-gx-mid-2026/q3.png', '第3题图：“科技引领未来”小正方体表面展开图', 200);
  setImg(['math7a-gx-mid-q5'], 'assets/exams/math7a-gx-mid-2026/q5.png', '第5题图：有理数a、b在数轴上的位置图', 310);
  setImg(['math7a-gx-mid-q7'], 'assets/exams/math7a-gx-mid-2026/q7.png', '第7题图：墙上正方形、三角形、长方形三个空洞造型图', 300);
  setImg(['math7a-gx-mid-q7-a'], 'assets/exams/math7a-gx-mid-2026/q7_a.png', '第7题选项A：直三棱柱立体图', 110);
  setImg(['math7a-gx-mid-q7-b'], 'assets/exams/math7a-gx-mid-2026/q7_b.png', '第7题选项B：圆柱立体图', 110);
  setImg(['math7a-gx-mid-q7-c'], 'assets/exams/math7a-gx-mid-2026/q7_c.png', '第7题选项C：圆锥立体图', 115);
  setImg(['math7a-gx-mid-q7-d'], 'assets/exams/math7a-gx-mid-2026/q7_d.png', '第7题选项D：四棱锥立体图', 130);
  setImg(['math7a-gx-mid-q10'], 'assets/exams/math7a-gx-mid-2026/q10.png', '第10题图：A(乘2)、B(减3)、C(平方)、D(加4)四张运算卡片', 480);
  setImg(['math7a-gx-mid-q12'], 'assets/exams/math7a-gx-mid-2026/q12.png', '第12题图：《大戴礼记》幻方图1与图2示意图', 400);
  setImg(['math7a-gx-mid-q15'], 'assets/exams/math7a-gx-mid-2026/q15.png', '第15题图：工程设计图纸阴影部分面积（标注x、7、2）', 290);
  setImg(['math7a-gx-mid-q22'], 'assets/exams/math7a-gx-mid-2026/q22.png', '第22题图：数轴上点A(-1)与点B(3)位置图', 380);
  setImg(['math7a-gx-mid-q23'], 'assets/exams/math7a-gx-mid-2026/q23.png', '第23题图：5个小正方体几何体及从正面看、从左面看、从上面看网格图', 490);
  setImg(['math7a-gx-mid-q25'], 'assets/exams/math7a-gx-mid-2026/q25.png', '第25题图：长a宽2b长方形草地四角挖去半径b扇形花台阴影图', 300);
  setImg(['math7a-gx-mid-q26'], 'assets/exams/math7a-gx-mid-2026/q26.png', '第26题表：30袋五常大米质量与标准偏差统计表', 500);
  setImg(['math7a-gx-mid-q27'], 'assets/exams/math7a-gx-mid-2026/q27.png', '第27题表：“双十一”商场促销分段优惠办法表', 520);
  setImg(['math7a-gx-mid-q29'], 'assets/exams/math7a-gx-mid-2026/q29.png', '第29题材料框：个位数字是5的两位数平方规律探究材料', 540);
  setImg(['math7a-gx-mid-q30'], 'assets/exams/math7a-gx-mid-2026/q30.png', '第30题图1与图2：数轴“追随点”定义与M(-7)、N(2)动点压轴图', 520);

  // =========================================================================
  // 2026.5 历城区九年级二模数学真题（21幅1:1原卷超清配图）
  // =========================================================================
  setImg(['math9-lc-ym2-q2-a'], 'assets/exams/math9-lc-ym2-2026/q2_a.png', '第2题选项A：圆锥立体图', 110);
  setImg(['math9-lc-ym2-q2-b'], 'assets/exams/math9-lc-ym2-2026/q2_b.png', '第2题选项B：球体立体图', 110);
  setImg(['math9-lc-ym2-q2-c'], 'assets/exams/math9-lc-ym2-2026/q2_c.png', '第2题选项C：正方体立体图', 110);
  setImg(['math9-lc-ym2-q2-d'], 'assets/exams/math9-lc-ym2-2026/q2_d.png', '第2题选项D：直三棱柱立体图', 105);
  setImg(['math9-lc-ym2-q5-a'], 'assets/exams/math9-lc-ym2-2026/q5_a.png', '第5题选项A：围棋子轴对称非中心对称图形', 120);
  setImg(['math9-lc-ym2-q5-b'], 'assets/exams/math9-lc-ym2-2026/q5_b.png', '第5题选项B：围棋子中心对称摆放图形', 120);
  setImg(['math9-lc-ym2-q5-c'], 'assets/exams/math9-lc-ym2-2026/q5_c.png', '第5题选项C：四角灰子中心白子双重对称围棋图', 120);
  setImg(['math9-lc-ym2-q5-d'], 'assets/exams/math9-lc-ym2-2026/q5_d.png', '第5题选项D：围棋子非对称摆放图形', 120);
  setImg(['math9-lc-ym2-q9'], 'assets/exams/math9-lc-ym2-2026/q9.png', '第9题图：△ABC角平分线BP与尺规作垂线CQ交AB于E图', 280);
  setImg(['math9-lc-ym2-q12'], 'assets/exams/math9-lc-ym2-2026/q12.png', '第12题图：3×3正方形网格内四阴影直角三角形几何概型图', 200);
  setImg(['math9-lc-ym2-q13'], 'assets/exams/math9-lc-ym2-2026/q13.png', '第13题图：正五边形ABCDE对角线AC与平行线l夹角∠1图', 230);
  setImg(['math9-lc-ym2-q14'], 'assets/exams/math9-lc-ym2-2026/q14.png', '第14题图：甲乙湖边步行距离y(米)与时间t(分)函数折线图', 310);
  setImg(['math9-lc-ym2-q15'], 'assets/exams/math9-lc-ym2-2026/q15.png', '第15题图：矩形ABCD沿平行对角线EF翻折B\'C\'过点D图', 240);
  setImg(['math9-lc-ym2-q18'], 'assets/exams/math9-lc-ym2-2026/q18.png', '第18题图：菱形ABCD边BC、CD上CE=CF证角相等图', 270);
  setImg(['math9-lc-ym2-q19-1'], 'assets/exams/math9-lc-ym2-2026/q19_1.png', '第19题统计图：A、B款机器人折线统计图与C款扇形统计图', 520);
  setImg(['math9-lc-ym2-q19-2'], 'assets/exams/math9-lc-ym2-2026/q19_2.png', '第19题统计表：A、B、C三款机器人运动能力测试情况统计表', 520);
  setImg(['math9-lc-ym2-q20'], 'assets/exams/math9-lc-ym2-2026/q20.png', '第20题图：无人机测济南仿古景观城楼CD高度斜坡仰角图', 290);
  setImg(['math9-lc-ym2-q21'], 'assets/exams/math9-lc-ym2-2026/q21.png', '第21题图：等腰△ABC与以BC为直径的⊙O切线DE证明图', 250);
  setImg(['math9-lc-ym2-q23'], 'assets/exams/math9-lc-ym2-2026/q23.png', '第23题主图与备用图：一次函数y=x与反比例函数y=k/x综合压轴图', 540);
  setImg(['math9-lc-ym2-q24'], 'assets/exams/math9-lc-ym2-2026/q24.png', '第24题图1、图2、图3：双相似矩形手拉手与中点轨迹最值压轴图', 560);
  setImg(['math9-lc-ym2-q25'], 'assets/exams/math9-lc-ym2-2026/q25.png', '第25题主图与备用图：二次函数y=x²+bx-1与动态△PQM压轴图', 540);

  // =========================================================================
  // 2026.5 长清区九年级二模数学真题（24幅1:1原卷3×超清配图）
  // =========================================================================
  setImg(['math9-cq-ym2-q2'], 'assets/exams/math9-cq-ym2-2026/q2.png', '第2题图：白釉暗刻龙纹高足杯（标示正面方向）', 200);
  setImg(['math9-cq-ym2-q4-a'], 'assets/exams/math9-cq-ym2-2026/q4_a.png', '第4题选项A：博物馆标志图形A', 100);
  setImg(['math9-cq-ym2-q4-b'], 'assets/exams/math9-cq-ym2-2026/q4_b.png', '第4题选项B：博物馆标志图形B', 105);
  setImg(['math9-cq-ym2-q4-c'], 'assets/exams/math9-cq-ym2-2026/q4_c.png', '第4题选项C：博物馆标志图形C', 105);
  setImg(['math9-cq-ym2-q4-d'], 'assets/exams/math9-cq-ym2-2026/q4_d.png', '第4题选项D：四回纹博物馆标志图形D', 105);
  setImg(['math9-cq-ym2-q6'], 'assets/exams/math9-cq-ym2-2026/q6.png', '第6题图：5×2正方形网格与格点△ABC及点P', 240);
  setImg(['math9-cq-ym2-q8'], 'assets/exams/math9-cq-ym2-2026/q8.png', '第8题图：地铁站进站口3个闸机检票通道示意图', 260);
  setImg(['math9-cq-ym2-q9'], 'assets/exams/math9-cq-ym2-2026/q9.png', '第9题图：36°等腰△ABC角平分线BD与中垂线MN尺规作图', 230);
  setImg(['math9-cq-ym2-q10'], 'assets/exams/math9-cq-ym2-2026/q10.png', '第10题图：坐标系中菱形OABC与双动点M、N构成△PMN图', 250);
  setImg(['math9-cq-ym2-q10-a'], 'assets/exams/math9-cq-ym2-2026/q10_a.png', '第10题选项A：面积S随时间t变化函数图象A', 145);
  setImg(['math9-cq-ym2-q10-b'], 'assets/exams/math9-cq-ym2-2026/q10_b.png', '第10题选项B：面积S随时间t变化函数图象B', 145);
  setImg(['math9-cq-ym2-q10-c'], 'assets/exams/math9-cq-ym2-2026/q10_c.png', '第10题选项C：面积S随时间t变化函数图象C', 145);
  setImg(['math9-cq-ym2-q10-d'], 'assets/exams/math9-cq-ym2-2026/q10_d.png', '第10题选项D：面积S随时间t变化函数图象D', 150);
  setImg(['math9-cq-ym2-q12'], 'assets/exams/math9-cq-ym2-2026/q12.png', '第12题图：4×4太阳能电池板简化网格光伏吸收区阴影图', 200);
  setImg(['math9-cq-ym2-q13'], 'assets/exams/math9-cq-ym2-2026/q13.png', '第13题图：平行线l1、l2与正五边形ABCDE夹角∠1、∠2图', 240);
  setImg(['math9-cq-ym2-q14'], 'assets/exams/math9-cq-ym2-2026/q14.png', '第14题图：小王步行与爸爸骑车折返行程y-x函数图象', 270);
  setImg(['math9-cq-ym2-q15'], 'assets/exams/math9-cq-ym2-2026/q15.png', '第15题图：矩形纸片ABCD沿EF折叠点B落于CD上点G图', 260);
  setImg(['math9-cq-ym2-q18'], 'assets/exams/math9-cq-ym2-2026/q18.png', '第18题图：平行四边形ABCD与直线AC上两点E、F证明图', 260);
  setImg(['math9-cq-ym2-q19'], 'assets/exams/math9-cq-ym2-2026/q19.png', '第19题图1与图2：伸缩臂高空作业车实物图与工作示意图', 360);
  setImg(['math9-cq-ym2-q20'], 'assets/exams/math9-cq-ym2-2026/q20.png', '第20题图：△ABC外接圆⊙O直径AD与延长线上切线CF图', 290);
  setImg(['math9-cq-ym2-q21'], 'assets/exams/math9-cq-ym2-2026/q21.png', '第21题图：“典籍知识闯关赛”频数分布直方图与扇形统计图', 480);
  setImg(['math9-cq-ym2-q23'], 'assets/exams/math9-cq-ym2-2026/q23.png', '第23题图：反比例函数y=k/x与直线y=√3x交于B、C及点D图', 230);
  setImg(['math9-cq-ym2-q24'], 'assets/exams/math9-cq-ym2-2026/q24.png', '第24题图1与图2：抛物线C1动点P及中心对称旋转抛物线C2压轴图', 490);
  setImg(['math9-cq-ym2-q25'], 'assets/exams/math9-cq-ym2-2026/q25.png', '第25题图1、图2、图3：双正方形ABCD与CEFG旋转探究压轴图', 560);

  // =========================================================================
  // 2026.5 天桥区九年级二模数学真题（18幅1:1纯白原卷3×超清配图）
  // =========================================================================
  setImg(['math9-tq-ym2-q2'], 'assets/exams/math9-tq-ym2-2026/q2.png', '第2题图：中国传统盖碗茶具“三才碗”实物图（标示正面方向）', 180);
  setImg(['math9-tq-ym2-q4-a'], 'assets/exams/math9-tq-ym2-2026/q4_a.png', '第4题选项A：四回纹博物馆标志图形A', 105);
  setImg(['math9-tq-ym2-q4-b'], 'assets/exams/math9-tq-ym2-2026/q4_b.png', '第4题选项B：博物馆标志图形B', 115);
  setImg(['math9-tq-ym2-q4-c'], 'assets/exams/math9-tq-ym2-2026/q4_c.png', '第4题选项C：博物馆标志图形C', 98);
  setImg(['math9-tq-ym2-q4-d'], 'assets/exams/math9-tq-ym2-2026/q4_d.png', '第4题选项D：博物馆标志图形D', 105);
  setImg(['math9-tq-ym2-q9'], 'assets/exams/math9-tq-ym2-2026/q9.png', '第9题图：Rt△ABC角平分线AP与AD中垂线GH尺规作图', 280);
  setImg(['math9-tq-ym2-q13'], 'assets/exams/math9-tq-ym2-2026/q13.png', '第13题图：⊙O中圆周角∠C=45°与弦AB弓形阴影面积图', 200);
  setImg(['math9-tq-ym2-q14'], 'assets/exams/math9-tq-ym2-2026/q14.png', '第14题图：甲乙两地80km行程距离s-时间t函数图象', 240);
  setImg(['math9-tq-ym2-q15'], 'assets/exams/math9-tq-ym2-2026/q15.png', '第15题图：正方形ABCD对角线点E、垂线EG⊥EF及交点P几何压轴图', 310);
  setImg(['math9-tq-ym2-q18'], 'assets/exams/math9-tq-ym2-2026/q18.png', '第18题图：菱形ABCD边AB、BC上AE=CF证AF=CE图', 250);
  setImg(['math9-tq-ym2-q19'], 'assets/exams/math9-tq-ym2-2026/q19.png', '第19题图1与图2：住宅单元楼人脸识别系统实景图与摄像头15°仰俯角示意图', 540);
  setImg(['math9-tq-ym2-q20'], 'assets/exams/math9-tq-ym2-2026/q20.png', '第20题图：⊙O直径AB、切线DC及垂线AE⊥DC综合图', 270);
  setImg(['math9-tq-ym2-q21'], 'assets/exams/math9-tq-ym2-2026/q21.png', '第21题图1与图2：人工智能知识竞赛成绩频数直方图与扇形统计图', 520);
  setImg(['math9-tq-ym2-q22'], 'assets/exams/math9-tq-ym2-2026/q22.png', '第22题图：A种机器人玩具与B种机器人玩具示意图', 330);
  setImg(['math9-tq-ym2-q23'], 'assets/exams/math9-tq-ym2-2026/q23.png', '第23题图1：一次函数y1与反比例函数y2交于A、B及中点C综合图', 260);
  setImg(['math9-tq-ym2-q24'], 'assets/exams/math9-tq-ym2-2026/q24.png', '第24题图1与图2：二次函数过B(4,0)、M(1,4)角平分线与锐角三角形存在性压轴图', 500);
  setImg(['math9-tq-ym2-q25-12'], 'assets/exams/math9-tq-ym2-2026/q25_12.png', '第25题图1与图2：正方形与矩形内DE⊥CF十字架模型图', 480);
  setImg(['math9-tq-ym2-q25-34'], 'assets/exams/math9-tq-ym2-2026/q25_34.png', '第25题图3与图4：平行四边形等角推广与筝形垂直DE/CF压轴图', 520);

  // =========================================================================
  // 2026.1 槐荫区九年级（上）期末数学真题（16幅1:1纯白原卷3×超清配图）
  // =========================================================================
  setImg(['math9-hy-fin-q3'], 'assets/exams/math9-hy-fin-2026/q3.png', '3题图：⊙O中圆周角∠A与圆心角∠O关系图', 190);
  setImg(['math9-hy-fin-q4'], 'assets/exams/math9-hy-fin-2026/q4.png', '4题图：相似三角形△ABO∽△CDO标注50°与90°图', 250);
  setImg(['math9-hy-fin-q5'], 'assets/exams/math9-hy-fin-2026/q5.png', '5题图：两面靠墙虚线篱笆围矩形苗圃示意图', 210);
  setImg(['math9-hy-fin-q8'], 'assets/exams/math9-hy-fin-2026/q8.png', '8题图：平面直角坐标系中矩形OABC对角线AC与点B(5,2)图', 240);
  setImg(['math9-hy-fin-q9'], 'assets/exams/math9-hy-fin-2026/q9.png', '9题图：二次函数y=ax²+bx+c对称轴x=-1与交点(1,0)图象', 230);
  setImg(['math9-hy-fin-q10'], 'assets/exams/math9-hy-fin-2026/q10.png', '10题图：正方形ABCD中点E、垂线CG⊥DE及交点H、N、F综合图', 250);
  setImg(['math9-hy-fin-q13'], 'assets/exams/math9-hy-fin-2026/q13.png', '13题图：△ABC中点D满足∠ABD=∠C母子相似图', 240);
  setImg(['math9-hy-fin-q14'], 'assets/exams/math9-hy-fin-2026/q14.png', '14题图：⊙O半径10弦AB=16垂径OC⊥AB图', 190);
  setImg(['math9-hy-fin-q15'], 'assets/exams/math9-hy-fin-2026/q15.png', '15题图：平行于x轴直线交双曲线y=6/x与y=k/x于P、Q面积图', 270);
  setImg(['math9-hy-fin-q16'], 'assets/exams/math9-hy-fin-2026/q16.png', '16题图：正方形ABCD内AD中点O半圆动点P瓜豆原理最值图', 250);
  setImg(['math9-hy-fin-q19'], 'assets/exams/math9-hy-fin-2026/q19.png', '19题图：菱形ABCD中边BC、CD上点E、F全等证明图', 250);
  setImg(['math9-hy-fin-q20'], 'assets/exams/math9-hy-fin-2026/q20.png', '20题图1、图2、图3：高铁座椅靠背与小桌板实景图及24°旋转示意图', 560);
  setImg(['math9-hy-fin-q21'], 'assets/exams/math9-hy-fin-2026/q21.png', '21题图：正方形ABCD中AM中点F与垂线EF交AD延长线于E相似图', 290);
  setImg(['math9-hy-fin-q22'], 'assets/exams/math9-hy-fin-2026/q22.png', '22题图：⊙O直径AB、角平分线AF、切线EC与等弧AG=BG综合图', 280);
  setImg(['math9-hy-fin-q24'], 'assets/exams/math9-hy-fin-2026/q24.png', '24题图：反比例函数y=k/x(x<0)与一次函数交于A、B、C、D图', 280);
  setImg(['math9-hy-fin-q26'], 'assets/exams/math9-hy-fin-2026/q26.png', '26题图1与图2：抛物线y=x²+bx+c交于A、B、C及沿BC平移压轴图', 520);

  // =========================================================================
  // 2025.11 高新区九年级（上）期中数学真题（23幅1:1纯白电子原卷3×超清配图，保留全彩原图）
  // =========================================================================
  setImg(['math9-gx-mid25-q3'], 'assets/exams/math9-gx-mid-2025/q3.png', '第3题图：东风-5C洲际导弹实景彩图与几何示意图', 460);
  setImg(['math9-gx-mid25-q6'], 'assets/exams/math9-gx-mid-2025/q6.png', '第6题图：不同水量瓶子敲击音调与黄金比高度示意图', 480);
  setImg(['math9-gx-mid25-q8'], 'assets/exams/math9-gx-mid-2025/q8_stem.png', '第8题原图：4×4正方形网格中的△ABC', 165);
  setImg(['math9-gx-mid25-q8-a'], 'assets/exams/math9-gx-mid-2025/q8_a.png', '第8题选项A：4×4网格三角形A', 135);
  setImg(['math9-gx-mid25-q8-b'], 'assets/exams/math9-gx-mid-2025/q8_b.png', '第8题选项B：4×4网格三角形B', 135);
  setImg(['math9-gx-mid25-q8-c'], 'assets/exams/math9-gx-mid-2025/q8_c.png', '第8题选项C：4×4网格三角形C', 135);
  setImg(['math9-gx-mid25-q8-d'], 'assets/exams/math9-gx-mid-2025/q8_d.png', '第8题选项D：4×4网格三角形D', 135);
  setImg(['math9-gx-mid25-q9'], 'assets/exams/math9-gx-mid-2025/q9.png', '第9题图：△ABC尺规复制角作图与中点H相似图', 260);
  setImg(['math9-gx-mid25-q10'], 'assets/exams/math9-gx-mid-2025/q10.png', '第10题图：正三角形△AOB、△ACD与双曲线阴影△OBP', 260);
  setImg(['math9-gx-mid25-q13'], 'assets/exams/math9-gx-mid-2025/q13.png', '第13题图：河堤横断面斜坡AB坡度1:√3示意图', 250);
  setImg(['math9-gx-mid25-q14'], 'assets/exams/math9-gx-mid-2025/q14.png', '第14题图：城市智能交通管理系统主干道全彩实景图', 320);
  setImg(['math9-gx-mid25-q15'], 'assets/exams/math9-gx-mid-2025/q15.png', '第15题图：正方形ABCD旋转90°得△ABF与线段EF交点G、H图', 240);
  setImg(['math9-gx-mid25-q17-1'], 'assets/exams/math9-gx-mid-2025/q17_1.png', '第17(1)题图：小立方块组合几何体及主视图、左视图、俯视图方格', 520);
  setImg(['math9-gx-mid25-q17-2'], 'assets/exams/math9-gx-mid-2025/q17_2.png', '第17(2)题图：楼房、旗杆与小树在路灯下中心投影作图底图', 520);
  setImg(['math9-gx-mid25-q18'], 'assets/exams/math9-gx-mid-2025/q18.png', '第18题图：△ABC中DE∥BC平行分线段图', 250);
  setImg(['math9-gx-mid25-q19'], 'assets/exams/math9-gx-mid-2025/q19.png', '第19题图：平面直角坐标系网格位似图形△OAB与△O₁A₁B₁', 360);
  setImg(['math9-gx-mid25-q20'], 'assets/exams/math9-gx-mid-2025/q20.png', '第20题图：等腰△ABC中AB=BC=5解直角三角形图', 260);
  setImg(['math9-gx-mid25-q21'], 'assets/exams/math9-gx-mid-2025/q21.png', '第21题图：AB∥CD八字型相似与反A共角相似图', 270);
  setImg(['math9-gx-mid25-q22'], 'assets/exams/math9-gx-mid-2025/q22.png', '第22题图：高锰酸钾制氧气化学实验全彩装置图与右侧几何示意图', 560);
  setImg(['math9-gx-mid25-q23'], 'assets/exams/math9-gx-mid-2025/q23.png', '第23题图：饮水机水温y关于时间x的函数图象网格坐标系', 540);
  setImg(['math9-gx-mid25-q24'], 'assets/exams/math9-gx-mid-2025/q24.png', '第24题图：反比例函数y=k/x与等边△OBA及交点C、D综合图', 290);
  setImg(['math9-gx-mid25-q25-12'], 'assets/exams/math9-gx-mid-2025/q25_12.png', '第25(1)题图1与图2：△ADE绕点A旋转手拉手相似模型图', 440);
  setImg(['math9-gx-mid25-q25-34'], 'assets/exams/math9-gx-mid-2025/q25_34.png', '第25(2)(3)题图3与图4：等腰直角双共顶点旋转与四点共圆压轴图', 460);

  // =========================================================================
  // 2025.11 历下区七年级（上）期中数学真题 LX 2025.11（11幅1:1纯白电子原卷3×超清配图）
  // =========================================================================
  setImg(['math7a-lx-mid25-q3-a'], 'assets/exams/math7a-lx-mid-2025/q3_a.png', '第3题选项A：球体几何体示意图', 120);
  setImg(['math7a-lx-mid25-q3-b'], 'assets/exams/math7a-lx-mid-2025/q3_b.png', '第3题选项B：横放三棱柱几何体示意图', 120);
  setImg(['math7a-lx-mid25-q3-c'], 'assets/exams/math7a-lx-mid-2025/q3_c.png', '第3题选项C：圆锥几何体示意图', 120);
  setImg(['math7a-lx-mid25-q3-d'], 'assets/exams/math7a-lx-mid-2025/q3_d.png', '第3题选项D：圆柱几何体示意图', 110);
  setImg(['math7a-lx-mid25-q6'], 'assets/exams/math7a-lx-mid-2025/q6.png', '第6题图：数轴上对应点a与b位置图', 280);
  setImg(['math7a-lx-mid25-q15'], 'assets/exams/math7a-lx-mid-2025/q15.png', '第15题图1与图2：长方形纸片剪成四正方形一长方形拼入阴影周长图', 520);
  setImg(['math7a-lx-mid25-q19'], 'assets/exams/math7a-lx-mid-2025/q19.png', '第19题图：6个小立方块几何体与从正面、左面、上面看网格图', 560);
  setImg(['math7a-lx-mid25-q21'], 'assets/exams/math7a-lx-mid-2025/q21.png', '第21题图：长6a宽4a长方形空地池塘与半圆形阅读区绿化设计图', 380);
  setImg(['math7a-lx-mid25-q22'], 'assets/exams/math7a-lx-mid-2025/q22.png', '第22题图：货车送货数轴标点底图（-6至8）', 480);
  setImg(['math7a-lx-mid25-q23'], 'assets/exams/math7a-lx-mid-2025/q23.png', '第23题图：空心卷筒纸纸宽14cm、内径4cm、外径10cm尺寸图与实物图', 380);
  setImg(['math7a-lx-mid25-q25'], 'assets/exams/math7a-lx-mid-2025/q25.png', '第25题图：三角形内部取n=1、n=2、n=3个点全三角剖分规律图', 580);

  // =========================================================================
  // 2026.04 济南市槐荫区九年级数学一模真题（22幅1:1纯白电子原卷3×超清配图）
  // =========================================================================
  setImg(['math9-hy-ym126-q2-stem'], 'assets/exams/math9-hy-ym1-2026/q2_stem.png', '第2题原图：L形直棱柱几何体', 170);
  setImg(['math9-hy-ym126-q2-a'], 'assets/exams/math9-hy-ym1-2026/q2_a.png', '第2题选项A：水平带竖线矩形视图', 140);
  setImg(['math9-hy-ym126-q2-b'], 'assets/exams/math9-hy-ym1-2026/q2_b.png', '第2题选项B：水平左侧竖线矩形视图', 140);
  setImg(['math9-hy-ym126-q2-c'], 'assets/exams/math9-hy-ym1-2026/q2_c.png', '第2题选项C：无内部实线L形俯视图', 135);
  setImg(['math9-hy-ym126-q2-d'], 'assets/exams/math9-hy-ym1-2026/q2_d.png', '第2题选项D：带十字分界线L形视图', 135);
  setImg(['math9-hy-ym126-q4-a'], 'assets/exams/math9-hy-ym1-2026/q4_a.png', '第4题选项A：全等符号≌', 95);
  setImg(['math9-hy-ym126-q4-b'], 'assets/exams/math9-hy-ym1-2026/q4_b.png', '第4题选项B：求和符号Σ', 90);
  setImg(['math9-hy-ym126-q4-c'], 'assets/exams/math9-hy-ym1-2026/q4_c.png', '第4题选项C：相似符号∽', 95);
  setImg(['math9-hy-ym126-q4-d'], 'assets/exams/math9-hy-ym1-2026/q4_d.png', '第4题选项D：无穷大符号∞', 95);
  setImg(['math9-hy-ym126-q6'], 'assets/exams/math9-hy-ym1-2026/q6.png', '第6题图：正五边形ABCDE边AE与CD延长线交于点F', 240);
  setImg(['math9-hy-ym126-q9'], 'assets/exams/math9-hy-ym1-2026/q9.png', '第9题图：△ABC中角平分线BD与中垂线PQ双尺规作图', 280);
  setImg(['math9-hy-ym126-q13'], 'assets/exams/math9-hy-ym1-2026/q13.png', '第13题图：平行线AB∥CD与角平分线FG、垂线GH图', 270);
  setImg(['math9-hy-ym126-q14'], 'assets/exams/math9-hy-ym1-2026/q14.png', '第14题图：甲乙行程折线PQR与线段MN路程-时间图像', 280);
  setImg(['math9-hy-ym126-q15'], 'assets/exams/math9-hy-ym1-2026/q15.png', '第15题图：矩形ABCD多步折叠至中线GM与CE上点D₁图', 260);
  setImg(['math9-hy-ym126-q18'], 'assets/exams/math9-hy-ym1-2026/q18.png', '第18题图：菱形ABCD对角线AC延长线上点E连线图', 250);
  setImg(['math9-hy-ym126-q19'], 'assets/exams/math9-hy-ym1-2026/q19.png', '第19题图1与图2：液晶显示器侧面图及18°舒适视线示意图', 480);
  setImg(['math9-hy-ym126-q20'], 'assets/exams/math9-hy-ym1-2026/q20.png', '第20题图：以AB为直径半圆⊙O与切线PD垂直BC图', 260);
  setImg(['math9-hy-ym126-q21'], 'assets/exams/math9-hy-ym1-2026/q21.png', '第21题图1与图2：数学竞赛成绩频数分布直方图与扇形统计图', 560);
  setImg(['math9-hy-ym126-q23'], 'assets/exams/math9-hy-ym1-2026/q23.png', '第23题图1与图2：含30°与45°三角板旋转与反比例函数图象', 540);
  setImg(['math9-hy-ym126-q24-12'], 'assets/exams/math9-hy-ym1-2026/q24_12.png', '第24题图1与图2：共顶点等积式相似先导与提炼模型图', 540);
  setImg(['math9-hy-ym126-q24-3'], 'assets/exams/math9-hy-ym1-2026/q24_3.png', '第24题图3：直线MN定点B与AD·AC=8最值模型图', 420);
  setImg(['math9-hy-ym126-q25'], 'assets/exams/math9-hy-ym1-2026/q25.png', '第25题图1与图2：抛物线y=-x²+2mx-m²+4与△MEF周长及定角压轴图', 560);

  // =========================================================================
  // 2026.05 济南市章丘区九年级二模数学真题（23幅1:1纯白电子原卷3×超清配图）
  // =========================================================================
  setImg(['math9-zq-ym226-q2-stem'], 'assets/exams/math9-zq-ym2-2026/q2_stem.png', '第2题原图：古代建筑榫卯构件示意图（榫与卯）', 280);
  setImg(['math9-zq-ym226-q2-a'], 'assets/exams/math9-zq-ym2-2026/q2_a.png', '第2题选项A：带梯形缺口主视图', 130);
  setImg(['math9-zq-ym226-q2-b'], 'assets/exams/math9-zq-ym2-2026/q2_b.png', '第2题选项B：竖向带虚线左视图', 95);
  setImg(['math9-zq-ym226-q2-c'], 'assets/exams/math9-zq-ym2-2026/q2_c.png', '第2题选项C：内实外虚长方形俯视图', 150);
  setImg(['math9-zq-ym226-q2-d'], 'assets/exams/math9-zq-ym2-2026/q2_d.png', '第2题选项D：内虚外实长方形视图', 150);
  setImg(['math9-zq-ym226-q4-a'], 'assets/exams/math9-zq-ym2-2026/q4_a.png', '第4题选项A：六边形中心对称传统窗格图案', 110);
  setImg(['math9-zq-ym226-q4-b'], 'assets/exams/math9-zq-ym2-2026/q4_b.png', '第4题选项B：交错旋转纹饰窗格图案', 110);
  setImg(['math9-zq-ym226-q4-c'], 'assets/exams/math9-zq-ym2-2026/q4_c.png', '第4题选项C：编织斜格窗格图案', 110);
  setImg(['math9-zq-ym226-q4-d'], 'assets/exams/math9-zq-ym2-2026/q4_d.png', '第4题选项D：扇形辐射轴对称窗格图案', 110);
  setImg(['math9-zq-ym226-q6'], 'assets/exams/math9-zq-ym2-2026/q6.png', '第6题图：数轴上实数b与a的位置关系图', 240);
  setImg(['math9-zq-ym226-q9'], 'assets/exams/math9-zq-ym2-2026/q9.png', '第9题图：Rt△ABC中垂直平分线BQ与角平分线AF尺规作图', 280);
  setImg(['math9-zq-ym226-q12'], 'assets/exams/math9-zq-ym2-2026/q12.png', '第12题图：中国纸扇扇面高度AB与扇柄长度AC黄金分割图', 280);
  setImg(['math9-zq-ym226-q13'], 'assets/exams/math9-zq-ym2-2026/q13.png', '第13题图：Rt△AOB中30°角扇形弧ACD与双块阴影面积图', 260);
  setImg(['math9-zq-ym226-q14'], 'assets/exams/math9-zq-ym2-2026/q14.png', '第14题图：双反比例函数y₁=4k/x与y₂=k/x共线OA、OB与等腰△AOC图', 260);
  setImg(['math9-zq-ym226-q15'], 'assets/exams/math9-zq-ym2-2026/q15.png', '第15题图：矩形纸片ABCD两次折叠折痕MN与FH示意图', 480);
  setImg(['math9-zq-ym226-q18'], 'assets/exams/math9-zq-ym2-2026/q18.png', '第18题图：平行四边形ABCD中BC中点E连线延交F证矩形ABFC图', 260);
  setImg(['math9-zq-ym226-q19'], 'assets/exams/math9-zq-ym2-2026/q19.png', '第19题图①②③：平开窗滑撑支架实物图与抽象平行四边形OCDE几何图', 560);
  setImg(['math9-zq-ym226-q20'], 'assets/exams/math9-zq-ym2-2026/q20.png', '第20题图：⊙O切线CA与垂线ED、EG证明CF为切线综合图', 280);
  setImg(['math9-zq-ym226-q21'], 'assets/exams/math9-zq-ym2-2026/q21.png', '第21题表与图：七年级每日课外阅读时长A-E五组频数均值表及扇形统计图', 580);
  setImg(['math9-zq-ym226-q23'], 'assets/exams/math9-zq-ym2-2026/q23.png', '第23题图1、图2与备用图：直线AB与双曲线交点C、等积点E及正方形MDNF压轴图', 560);
  setImg(['math9-zq-ym226-q24'], 'assets/exams/math9-zq-ym2-2026/q24.png', '第24题图①与图②：抛物线y=x²+bx+c倍角问题与对称轴定值DM+DN图', 520);
  setImg(['math9-zq-ym226-q25-123'], 'assets/exams/math9-zq-ym2-2026/q25_123.png', '第25题图1、图2、图3：托里拆利60°旋转构造费马点思路图', 560);
  setImg(['math9-zq-ym226-q25-456'], 'assets/exams/math9-zq-ym2-2026/q25_456.png', '第25题图4、图5与备用图：锐角三角形加权费马点与等边三角形作图压轴图', 560);

  // =========================================================================
  // 2026.05 济南市槐荫区九年级二模数学真题（24幅1:1纯白矢量PDF原卷3×超清配图）
  // =========================================================================
  setImg(['math9-hy-ym226-q2-stem'], 'assets/exams/math9-hy-ym2-2026/q2_stem.png', '第2题原图：四个相同小正方体搭建几何体与正面方向', 165);
  setImg(['math9-hy-ym226-q2-a'], 'assets/exams/math9-hy-ym2-2026/q2_a.png', '第2题选项A：L形三格视图', 105);
  setImg(['math9-hy-ym226-q2-b'], 'assets/exams/math9-hy-ym2-2026/q2_b.png', '第2题选项B：右开口倒L三格视图', 105);
  setImg(['math9-hy-ym226-q2-c'], 'assets/exams/math9-hy-ym2-2026/q2_c.png', '第2题选项C：Γ形三格俯视图', 105);
  setImg(['math9-hy-ym226-q2-d'], 'assets/exams/math9-hy-ym2-2026/q2_d.png', '第2题选项D：反L形三格视图', 105);
  setImg(['math9-hy-ym226-q5'], 'assets/exams/math9-hy-ym2-2026/q5.png', '第5题图：数轴上实数a、0、b位置关系图', 280);
  setImg(['math9-hy-ym226-q6-a'], 'assets/exams/math9-hy-ym2-2026/q6_a.png', '第6题选项A：三角尺摆放方式A', 155);
  setImg(['math9-hy-ym226-q6-b'], 'assets/exams/math9-hy-ym2-2026/q6_b.png', '第6题选项B：三角尺平角扣直角互余摆放方式B', 145);
  setImg(['math9-hy-ym226-q6-c'], 'assets/exams/math9-hy-ym2-2026/q6_c.png', '第6题选项C：三角尺摆放方式C', 135);
  setImg(['math9-hy-ym226-q6-d'], 'assets/exams/math9-hy-ym2-2026/q6_d.png', '第6题选项D：三角尺邻补角摆放方式D', 145);
  setImg(['math9-hy-ym226-q9'], 'assets/exams/math9-hy-ym2-2026/q9.png', '第9题图：Rt△ABC角平分线AD与中垂线GH双尺规作图', 260);
  setImg(['math9-hy-ym226-q10'], 'assets/exams/math9-hy-ym2-2026/q10.png', '第10题图1与图2：正方形对角线动点P折线与y-x关系函数图象', 460);
  setImg(['math9-hy-ym226-q12'], 'assets/exams/math9-hy-ym2-2026/q12.png', '第12题图：大正方形ABCD与对角线上小正方形A₁B₁C₁D₁对称阴影图', 230);
  setImg(['math9-hy-ym226-q13'], 'assets/exams/math9-hy-ym2-2026/q13.png', '第13题图：正六边形ABCDEF以B为圆心AB为半径作弧AC图', 230);
  setImg(['math9-hy-ym226-q14'], 'assets/exams/math9-hy-ym2-2026/q14.png', '第14题图：双反比例函数OA⊥OB且OA=√2OB示意图', 250);
  setImg(['math9-hy-ym226-q15'], 'assets/exams/math9-hy-ym2-2026/q15.png', '第15题图：Rt△ACB外动点P(BP=1)与△ACP内费马点O最值图', 250);
  setImg(['math9-hy-ym226-q18'], 'assets/exams/math9-hy-ym2-2026/q18.png', '第18题图：平行四边形ABCD对角线AC上点E、F全等证明图', 260);
  setImg(['math9-hy-ym226-q19'], 'assets/exams/math9-hy-ym2-2026/q19.png', '第19题图1、图2、图3：机械手臂实物图与60°、135°/105°两种工况几何示意图', 560);
  setImg(['math9-hy-ym226-q20'], 'assets/exams/math9-hy-ym2-2026/q20.png', '第20题图：⊙O直径AB内接△ABD与切线CD、垂线CG综合图', 280);
  setImg(['math9-hy-ym226-q21'], 'assets/exams/math9-hy-ym2-2026/q21.png', '第21题图1与图2：社区服务天数条形统计图与扇形统计图', 560);
  setImg(['math9-hy-ym226-q23'], 'assets/exams/math9-hy-ym2-2026/q23.png', '第23题图1、图2与备用图：一次函数与双曲线交点A、B及点M面积图', 580);
  setImg(['math9-hy-ym226-q24'], 'assets/exams/math9-hy-ym2-2026/q24.png', '第24题图1、图2、图3：Rt△ABC绕点C旋转手拉手相似压轴三联图', 560);
  setImg(['math9-hy-ym226-q25-12'], 'assets/exams/math9-hy-ym2-2026/q25_12.png', '第25题图1与图2：抛物线y=ax²+bx-4及铅垂相似线段EF、PD图', 520);
  setImg(['math9-hy-ym226-q25-3'], 'assets/exams/math9-hy-ym2-2026/q25_3.png', '第25题图3：抛物线中定点G(0,-1)与关联动点M、N求GM+MN最值图', 250);

  // =========================================================================
  // 2025.12 济南市历城区万象新天学校九年级（上）数学月考真题（23幅1:1纯白电子原卷3×超清配图，含Q21全彩原图）
  // =========================================================================
  setImg(['math9a-lc-dec25-q1-stem'], 'assets/exams/math9a-lc-dec-2025/q1_stem.png', '第1题原图：扁长方体与左上圆柱组合几何体及正面方向', 175);
  setImg(['math9a-lc-dec25-q1-a'], 'assets/exams/math9a-lc-dec-2025/q1_a.png', '第1题选项A：L形主视图', 120);
  setImg(['math9a-lc-dec25-q1-b'], 'assets/exams/math9a-lc-dec-2025/q1_b.png', '第1题选项B：反L形视图', 120);
  setImg(['math9a-lc-dec25-q1-c'], 'assets/exams/math9a-lc-dec-2025/q1_c.png', '第1题选项C：长方形含圆俯视图', 125);
  setImg(['math9a-lc-dec25-q1-d'], 'assets/exams/math9a-lc-dec-2025/q1_d.png', '第1题选项D：倒T形视图', 125);
  setImg(['math9a-lc-dec25-q2'], 'assets/exams/math9a-lc-dec-2025/q2.png', '第2题图：Rt△ABC直角三角形示意', 190);
  setImg(['math9a-lc-dec25-q3'], 'assets/exams/math9a-lc-dec-2025/q3.png', '第3题图：平行线AD∥BE∥CF截线段图', 165);
  setImg(['math9a-lc-dec25-q6'], 'assets/exams/math9a-lc-dec-2025/q6.png', '第6题图：以原点O为位似中心的△AOB与△COD位似图', 250);
  setImg(['math9a-lc-dec25-q8-stem'], 'assets/exams/math9a-lc-dec-2025/q8_stem.png', '第8题原图：二次函数y=ax²+bx+c抛物线图象', 175);
  setImg(['math9a-lc-dec25-q8-a'], 'assets/exams/math9a-lc-dec-2025/q8_a.png', '第8题选项A：一次函数与双曲线组合图象A', 150);
  setImg(['math9a-lc-dec25-q8-b'], 'assets/exams/math9a-lc-dec-2025/q8_b.png', '第8题选项B：一次函数与双曲线组合图象B', 150);
  setImg(['math9a-lc-dec25-q8-c'], 'assets/exams/math9a-lc-dec-2025/q8_c.png', '第8题选项C：一次函数与双曲线组合图象C', 150);
  setImg(['math9a-lc-dec25-q8-d'], 'assets/exams/math9a-lc-dec-2025/q8_d.png', '第8题选项D：一次函数与双曲线组合图象D', 150);
  setImg(['math9a-lc-dec25-q9'], 'assets/exams/math9a-lc-dec-2025/q9.png', '第9题图：第四象限矩形OABC对角线OB交双曲线于点D图', 250);
  setImg(['math9a-lc-dec25-q10'], 'assets/exams/math9a-lc-dec-2025/q10.png', '第10题图：对称轴x=1过A(-1,0)抛物线图象', 220);
  setImg(['math9a-lc-dec25-q15'], 'assets/exams/math9a-lc-dec-2025/q15.png', '第15题图：正方形ABCD中动点P、PQ⊥PA及AQ中点M路径图', 220);
  setImg(['math9a-lc-dec25-q18'], 'assets/exams/math9a-lc-dec-2025/q18.png', '第18题图：菱形ABCD中边BC、CD上点E、F全等证明图', 230);
  setImg(['math9a-lc-dec25-q19'], 'assets/exams/math9a-lc-dec-2025/q19.png', '第19题图：最关注的人工智能类型条形统计图与扇形统计图', 480);
  setImg(['math9a-lc-dec25-q20'], 'assets/exams/math9a-lc-dec-2025/q20.png', '第20题图：平行四边形ABCD角平分线AF与点G相似综合图', 260);
  setImg(['math9a-lc-dec25-q21'], 'assets/exams/math9a-lc-dec-2025/q21.png', '第21题图1与图2：丹山白塔全彩实景图及斜坡仰角测高示意图', 420);
  setImg(['math9a-lc-dec25-q22'], 'assets/exams/math9a-lc-dec-2025/q22.png', '第22题图1与图2：反比例与一次函数交点A、B及AE顺时针旋转90°图', 520);
  setImg(['math9a-lc-dec25-q23'], 'assets/exams/math9a-lc-dec-2025/q23.png', '第23题图1、图2、图3：等边、等腰直角与3:4:5直角手拉手相似三联图', 560);
  setImg(['math9a-lc-dec25-q24'], 'assets/exams/math9a-lc-dec-2025/q24.png', '第24题图与备用图：抛物线过A、B、C与动点P垂距PD及15°角压轴图', 520);

  // =========================================================================
  // 2025.06 济南市市中区八年级（下）期末数学真题（22幅1:1纯白电子原卷3×超清配图，含Q1与Q7全彩原图）
  // =========================================================================
  setImg(['math8b-sz-fin25-q1-a'], 'assets/exams/math8b-sz-fin-2025/q1_a.png', '第1题选项A全彩原图：山东博物馆亚醜钺正面图', 110);
  setImg(['math8b-sz-fin25-q1-b'], 'assets/exams/math8b-sz-fin-2025/q1_b.png', '第1题选项B全彩原图：山东博物馆青铜簋正面图', 135);
  setImg(['math8b-sz-fin25-q1-c'], 'assets/exams/math8b-sz-fin-2025/q1_c.png', '第1题选项C全彩原图：山东博物馆圆形玉璧正面图', 105);
  setImg(['math8b-sz-fin25-q1-d'], 'assets/exams/math8b-sz-fin-2025/q1_d.png', '第1题选项D全彩原图：山东博物馆蛋壳黑陶高柄杯正面图', 75);
  setImg(['math8b-sz-fin25-q4'], 'assets/exams/math8b-sz-fin-2025/q4.png', '第4题图：AB⊥BD与CD⊥BD直角三角形全等判定图', 250);
  setImg(['math8b-sz-fin25-q5'], 'assets/exams/math8b-sz-fin-2025/q5.png', '第5题图：刻度尺测量Rt△ABC斜边中线CD示意图', 290);
  setImg(['math8b-sz-fin25-q7'], 'assets/exams/math8b-sz-fin-2025/q7.png', '第7题全彩原图：古建筑正八边形八角空窗实景图', 170);
  setImg(['math8b-sz-fin25-q8'], 'assets/exams/math8b-sz-fin-2025/q8.png', '第8题图：正方形空地中心圆形喷泉与四角扇形水池示意图', 175);
  setImg(['math8b-sz-fin25-q9'], 'assets/exams/math8b-sz-fin-2025/q9.png', '第9题图：△ABC绕点C顺时针旋转60°得△DEC几何图', 235);
  setImg(['math8b-sz-fin25-q13'], 'assets/exams/math8b-sz-fin-2025/q13.png', '第13题图：直线y=k₁x+b与y=k₂x交于(-1,-2)图象', 225);
  setImg(['math8b-sz-fin25-q14'], 'assets/exams/math8b-sz-fin-2025/q14.png', '第14题图：角平分线AP与垂直平分线DE尺规作图示意', 270);
  setImg(['math8b-sz-fin25-q15'], 'assets/exams/math8b-sz-fin-2025/q15.png', '第15题图：菱形ABCD中EF∥AD及CE中点G最值图', 260);
  setImg(['math8b-sz-fin25-q18'], 'assets/exams/math8b-sz-fin-2025/q18.png', '第18题图：平行四边形ABCD中AE⊥BD、CF⊥BD证明图', 240);
  setImg(['math8b-sz-fin25-q20'], 'assets/exams/math8b-sz-fin-2025/q20.png', '第20题图：平面直角坐标系网格△ABC与△DEF变换图', 290);
  setImg(['math8b-sz-fin25-q21'], 'assets/exams/math8b-sz-fin-2025/q21.png', '第21题图1、图2、图3：新台灯连杆转动测角测高三联图', 520);
  setImg(['math8b-sz-fin25-q23'], 'assets/exams/math8b-sz-fin-2025/q23.png', '第23题图：第四象限动点P与四边形ABCD面积最值图', 235);
  setImg(['math8b-sz-fin25-q24-1'], 'assets/exams/math8b-sz-fin-2025/q24_1.png', '第24题图1：直线y=2x+4与直线BC坐标系基础图', 240);
  setImg(['math8b-sz-fin25-q24-2'], 'assets/exams/math8b-sz-fin-2025/q24_2.png', '第24题图2：△ABC沿射线CA方向平移B′C′过点D图', 280);
  setImg(['math8b-sz-fin25-q24-34'], 'assets/exams/math8b-sz-fin-2025/q24_34.png', '第24题图3与备用图：沿射线BC平移3√2与等腰直角压轴图', 490);
  setImg(['math8b-sz-fin25-q25-1'], 'assets/exams/math8b-sz-fin-2025/q25_1.png', '第25题图1：正方形ABCD中AE=BF十字架模型图', 215);
  setImg(['math8b-sz-fin25-q25-2'], 'assets/exams/math8b-sz-fin-2025/q25_2.png', '第25题图2：正方形DE⊥AF及中点M、N连线OM、ON图', 215);
  setImg(['math8b-sz-fin25-q25-3'], 'assets/exams/math8b-sz-fin-2025/q25_3.png', '第25题图3：边长为8的正方形沿BE折叠压轴图', 215);

  // =========================================================================
  // 2026.01 济南市槐荫区八年级（上）期末数学真题（23幅1:1纯白电子原卷3×超清配图）
  // =========================================================================
  setImg(['math8a-hy-fin26-q1-a'], 'assets/exams/math8a-hy-fin-2026/q1_a.png', '第1题选项A：因为符号', 75);
  setImg(['math8a-hy-fin26-q1-b'], 'assets/exams/math8a-hy-fin-2026/q1_b.png', '第1题选项B：二次根号', 75);
  setImg(['math8a-hy-fin26-q1-c'], 'assets/exams/math8a-hy-fin-2026/q1_c.png', '第1题选项C：相似符号', 80);
  setImg(['math8a-hy-fin26-q1-d'], 'assets/exams/math8a-hy-fin-2026/q1_d.png', '第1题选项D：垂直符号', 75);
  setImg(['math8a-hy-fin26-q3'], 'assets/exams/math8a-hy-fin-2026/q3.png', '第3题图：BC∥EF及△ABC角度计算图', 175);
  setImg(['math8a-hy-fin26-q6'], 'assets/exams/math8a-hy-fin-2026/q6.png', '第6题图：一次函数y=kx+b过点A(1,2)图象', 220);
  setImg(['math8a-hy-fin26-q7'], 'assets/exams/math8a-hy-fin-2026/q7.png', '第7题图：线段AB平移至CD坐标图', 235);
  setImg(['math8a-hy-fin26-q8'], 'assets/exams/math8a-hy-fin-2026/q8.png', '第8题图：等腰△ABC作AB垂直平分线尺规图', 235);
  setImg(['math8a-hy-fin26-q9'], 'assets/exams/math8a-hy-fin-2026/q9.png', '第9题图：送餐机器人小A与小I路程时间分段图象', 420);
  setImg(['math8a-hy-fin26-q10'], 'assets/exams/math8a-hy-fin-2026/q10.png', '第10题图：长方形ABCD沿DE折叠压轴图', 210);
  setImg(['math8a-hy-fin26-q12'], 'assets/exams/math8a-hy-fin-2026/q12.png', '第12题图：数轴表示不等式组解集图', 240);
  setImg(['math8a-hy-fin26-q13'], 'assets/exams/math8a-hy-fin-2026/q13.png', '第13题图：学生体重箱线图', 155);
  setImg(['math8a-hy-fin26-q14'], 'assets/exams/math8a-hy-fin-2026/q14.png', '第14题图：倾斜簸箕绕点A顺时针旋转示意图', 250);
  setImg(['math8a-hy-fin26-q16'], 'assets/exams/math8a-hy-fin-2026/q16.png', '第16题图：对角线AC⊥BD四边形ABCD最值图', 200);
  setImg(['math8a-hy-fin26-q19'], 'assets/exams/math8a-hy-fin-2026/q19.png', '第19题图：Rt△ADE与Rt△BEC全等证明图', 180);
  setImg(['math8a-hy-fin26-q20'], 'assets/exams/math8a-hy-fin-2026/q20.png', '第20题图：正方形网格坐标系△ABC变换图', 260);
  setImg(['math8a-hy-fin26-q21'], 'assets/exams/math8a-hy-fin-2026/q21.png', '第21题图：等腰△ABC垂线DE交CA延长线于F图', 190);
  setImg(['math8a-hy-fin26-q25-12'], 'assets/exams/math8a-hy-fin-2026/q25_12.png', '第25题图1与图2：等边△ABC动点M、N与辅助线MP∥NC图', 410);
  setImg(['math8a-hy-fin26-q25-3'], 'assets/exams/math8a-hy-fin-2026/q25_3.png', '第25题图3：过M作ME⊥AB定值ED图', 225);
  setImg(['math8a-hy-fin26-q25-4'], 'assets/exams/math8a-hy-fin-2026/q25_4.png', '第25题图4：MN绕M顺时针旋转60°得MF压轴图', 235);
  setImg(['math8a-hy-fin26-q26-1'], 'assets/exams/math8a-hy-fin-2026/q26_1.png', '第26题图1：Rt△ABC角平分线BD先导图', 195);
  setImg(['math8a-hy-fin26-q26-23'], 'assets/exams/math8a-hy-fin-2026/q26_23.png', '第26题图2与图3：三角形内角平分线定理面积法证明图', 380);
  setImg(['math8a-hy-fin26-q26-4'], 'assets/exams/math8a-hy-fin-2026/q26_4.png', '第26题图4：直线y=-(4/3)x+4角平分线坐标压轴图', 195);

  // =========================================================================
  // 2025.11 济南市历城区七年级（上）期中数学真题（16幅1:1纯白电子原卷3×超清配图）
  // =========================================================================
  setImg(['math7a-lc-mid25-q2-stem'], 'assets/exams/math7a-lc-mid-2025/q2_stem.png', '第2题原图：绕虚线旋转的平面图形', 95);
  setImg(['math7a-lc-mid25-q2-a'], 'assets/exams/math7a-lc-mid-2025/q2_a.png', '第2题选项A：圆锥', 80);
  setImg(['math7a-lc-mid25-q2-b'], 'assets/exams/math7a-lc-mid-2025/q2_b.png', '第2题选项B：上圆锥下圆柱', 80);
  setImg(['math7a-lc-mid25-q2-c'], 'assets/exams/math7a-lc-mid-2025/q2_c.png', '第2题选项C：上下双圆锥夹圆柱', 80);
  setImg(['math7a-lc-mid25-q2-d'], 'assets/exams/math7a-lc-mid-2025/q2_d.png', '第2题选项D：圆柱', 80);
  setImg(['math7a-lc-mid25-q5'], 'assets/exams/math7a-lc-mid-2025/q5.png', '第5题图1与图2：圆柱形粮仓模型与侧面展开最短路径图', 340);
  setImg(['math7a-lc-mid25-q7'], 'assets/exams/math7a-lc-mid-2025/q7.png', '第7题图：正方形ABCD沿BE折叠图', 180);
  setImg(['math7a-lc-mid25-q8'], 'assets/exams/math7a-lc-mid-2025/q8.png', '第8题图：四个正方体组合模型与墙面“L”形三格空隙图', 470);
  setImg(['math7a-lc-mid25-q9'], 'assets/exams/math7a-lc-mid-2025/q9.png', '第9题图：数轴上下方块规律图1至图4', 440);
  setImg(['math7a-lc-mid25-q10'], 'assets/exams/math7a-lc-mid-2025/q10.png', '第10题图：幻圆游戏内外两圈数阵图', 210);
  setImg(['math7a-lc-mid25-q13'], 'assets/exams/math7a-lc-mid-2025/q13.png', '第13题图：正方体表面展开图', 175);
  setImg(['math7a-lc-mid25-q15'], 'assets/exams/math7a-lc-mid-2025/q15.png', '第15题图：折线M-P-N与折中点Q示意图', 225);
  setImg(['math7a-lc-mid25-q18'], 'assets/exams/math7a-lc-mid-2025/q18.png', '第18题图：数轴刻度与有理数a、A、b、B位置图', 390);
  setImg(['math7a-lc-mid25-q19'], 'assets/exams/math7a-lc-mid-2025/q19.png', '第19题图：平面内三点A、B、C作图题', 185);
  setImg(['math7a-lc-mid25-q23'], 'assets/exams/math7a-lc-mid-2025/q23.png', '第23题图1与图2：古老水车实景图与8等分旋转示意图', 400);
  setImg(['math7a-lc-mid25-q24'], 'assets/exams/math7a-lc-mid-2025/q24.png', '第24题图：数轴上A(-6)与B(5)距离示意图', 380);

  // =========================================================================
  // 2025.11 济南市槐荫区七年级（上）期中数学真题（18幅1:1纯白官方电子原卷4×超清配图）
  // =========================================================================
  setImg(['math7a-hy-mid25-q2-stem'], 'assets/exams/math7a-hy-mid-2025/q2_stem.png', '第2题原图：几何体从正面看示意图', 180);
  setImg(['math7a-hy-mid25-q2-a'], 'assets/exams/math7a-hy-mid-2025/q2_a.png', '第2题选项A', 80);
  setImg(['math7a-hy-mid25-q2-b'], 'assets/exams/math7a-hy-mid-2025/q2_b.png', '第2题选项B', 80);
  setImg(['math7a-hy-mid25-q2-c'], 'assets/exams/math7a-hy-mid-2025/q2_c.png', '第2题选项C', 95);
  setImg(['math7a-hy-mid25-q2-d'], 'assets/exams/math7a-hy-mid-2025/q2_d.png', '第2题选项D', 95);
  setImg(['math7a-hy-mid25-q9'], 'assets/exams/math7a-hy-mid-2025/q9.png', '第9题图：数轴上有理数a、b、c位置示意图', 310);
  setImg(['math7a-hy-mid25-q10'], 'assets/exams/math7a-hy-mid-2025/q10.png', '第10题图1与图2：中国结与第1至3个平面规律图形', 500);
  setImg(['math7a-hy-mid25-q12'], 'assets/exams/math7a-hy-mid-2025/q12.png', '第12题图：直角三角形小旗子绕旗杆旋转图', 135);
  setImg(['math7a-hy-mid25-q13'], 'assets/exams/math7a-hy-mid-2025/q13.png', '第13题图：正方体礼盒“仁义礼智信孝”平面展开图', 210);
  setImg(['math7a-hy-mid25-q14'], 'assets/exams/math7a-hy-mid-2025/q14.png', '第14题图：循环程序计算流程图', 500);
  setImg(['math7a-hy-mid25-q15'], 'assets/exams/math7a-hy-mid-2025/q15.png', '第15题图1与图2：《九章算术注》算筹正负数运算示意图', 520);
  setImg(['math7a-hy-mid25-q17'], 'assets/exams/math7a-hy-mid-2025/q17.png', '第17题图：标数数轴图', 380);
  setImg(['math7a-hy-mid25-q20-models'], 'assets/exams/math7a-hy-mid-2025/q20_models.png', '第20题甲图、乙图、丙图：小立方块组合几何体与俯视图', 480);
  setImg(['math7a-hy-mid25-q20-grids'], 'assets/exams/math7a-hy-mid-2025/q20_grids.png', '第20题网格图：甲图从上面看与乙图从正面看虚线网格', 380);
  setImg(['math7a-hy-mid25-q23'], 'assets/exams/math7a-hy-mid-2025/q23.png', '第23题图：长方形游乐场与A区B区示意图', 360);
  setImg(['math7a-hy-mid25-q24-nets'], 'assets/exams/math7a-hy-mid-2025/q24_nets.png', '第24题(1)图①至⑥：正方体表面展开图辨析', 520);
  setImg(['math7a-hy-mid25-q24-boxes'], 'assets/exams/math7a-hy-mid-2025/q24_boxes.png', '第24题图1与图2：无盖与有盖长方体纸盒剪折示意图', 500);
  setImg(['math7a-hy-mid25-q26'], 'assets/exams/math7a-hy-mid-2025/q26.png', '第26题图1、图2与备用图：数轴一次与二次跳跃点压轴图', 380);

  // =========================================================================
  // 2026.01 济南市槐荫区七年级（上）期末数学真题（11幅1:1纯白官方印刷原卷4×超清配图）
  // =========================================================================
  setImg(['math7a-hy-fin26-q4'], 'assets/exams/math7a-hy-fin-2026/q4.png', '第4题图：圆锥平面展开图', 165);
  setImg(['math7a-hy-fin26-q9'], 'assets/exams/math7a-hy-fin-2026/q9.png', '第9题图：尺规作角∠A₁O₁B₁=∠AOB作图痕迹图', 430);
  setImg(['math7a-hy-fin26-q10'], 'assets/exams/math7a-hy-fin-2026/q10.png', '第10题图：正六边形低多边形风格三角剖分规律图', 520);
  setImg(['math7a-hy-fin26-q11'], 'assets/exams/math7a-hy-fin-2026/q11.png', '第11题图：木工师傅用墨斗弹墨线示意图', 210);
  setImg(['math7a-hy-fin26-q12'], 'assets/exams/math7a-hy-fin-2026/q12.png', '第12题图：直线AB上点O与∠AOC、∠BOC图', 260);
  setImg(['math7a-hy-fin26-q20'], 'assets/exams/math7a-hy-fin-2026/q20.png', '第20题图：平面内四点A、B、C、D尺规作图题', 280);
  setImg(['math7a-hy-fin26-q21'], 'assets/exams/math7a-hy-fin-2026/q21.png', '第21题图：大、小两种中国结示意图', 250);
  setImg(['math7a-hy-fin26-q22'], 'assets/exams/math7a-hy-fin-2026/q22.png', '第22题图：平均每周体育锻炼时长频数直方图与扇形统计图', 420);
  setImg(['math7a-hy-fin26-q24'], 'assets/exams/math7a-hy-fin-2026/q24.png', '第24题图1至图3：直线AB上方射线OC与直角三角板DOE旋转图', 560);
  setImg(['math7a-hy-fin26-q25'], 'assets/exams/math7a-hy-fin-2026/q25.png', '第25题图1至图4：数形结合平方差与完全平方公式拼图', 560);
  setImg(['math7a-hy-fin26-q26'], 'assets/exams/math7a-hy-fin-2026/q26.png', '第26题图：数轴-6至6动点距离示意图', 420);

  // =========================================================================
  // 2026.01 济南市天桥区七年级（上）期末数学真题（15幅1:1纯白官方印刷原卷4×超清配图）
  // =========================================================================
  setImg(['math7a-tq-fin26-q3-stem'], 'assets/exams/math7a-tq-fin-2026/q3_stem.png', '第3题图：6个小正方体搭成的几何体', 155);
  setImg(['math7a-tq-fin26-q3-a'], 'assets/exams/math7a-tq-fin-2026/q3_a.png', '第3题选项A', 90);
  setImg(['math7a-tq-fin26-q3-b'], 'assets/exams/math7a-tq-fin-2026/q3_b.png', '第3题选项B', 115);
  setImg(['math7a-tq-fin26-q3-c'], 'assets/exams/math7a-tq-fin-2026/q3_c.png', '第3题选项C', 115);
  setImg(['math7a-tq-fin26-q3-d'], 'assets/exams/math7a-tq-fin-2026/q3_d.png', '第3题选项D', 90);
  setImg(['math7a-tq-fin26-q5'], 'assets/exams/math7a-tq-fin-2026/q5.png', '第5题图：数轴上有理数a、b位置示意图', 330);
  setImg(['math7a-tq-fin26-q7'], 'assets/exams/math7a-tq-fin-2026/q7.png', '第7题图：一副三角板拼接角∠ABC示意图', 260);
  setImg(['math7a-tq-fin26-q8'], 'assets/exams/math7a-tq-fin-2026/q8.png', '第8题图①至图③：正方形剪拼新长方形示意图', 480);
  setImg(['math7a-tq-fin26-q10'], 'assets/exams/math7a-tq-fin-2026/q10.png', '第10题图：第1至第4个小圆规律摆放图形', 500);
  setImg(['math7a-tq-fin26-q14'], 'assets/exams/math7a-tq-fin-2026/q14.png', '第14题图：线段延长线与中点D示意图', 350);
  setImg(['math7a-tq-fin26-q15'], 'assets/exams/math7a-tq-fin-2026/q15.png', '第15题图：杨辉三角与莱布尼茨三角形数阵图', 470);
  setImg(['math7a-tq-fin26-q18'], 'assets/exams/math7a-tq-fin-2026/q18.png', '第18题图：几何体与三视图虚线网格图', 520);
  setImg(['math7a-tq-fin26-q20'], 'assets/exams/math7a-tq-fin-2026/q20.png', '第20题图：角平分线求∠AOE示意图', 260);
  setImg(['math7a-tq-fin26-q22'], 'assets/exams/math7a-tq-fin-2026/q22.png', '第22题图：航天知识竞答频数分布直方图与扇形统计图', 450);
  setImg(['math7a-tq-fin26-q25'], 'assets/exams/math7a-tq-fin-2026/q25.png', '第25题图1与图2：数轴动点与旋转动角压轴图', 460);

  // =========================================================================
  // 2025.11 济南市市中区九年级（上）期中数学真题（27幅1:1纯白官方电子原卷4×超清配图）
  // =========================================================================
  setImg(['math9a-sz-mid25-q1-stem'], 'assets/exams/math9a-sz-mid-2025/q1_stem.png', '第1题图：空心卷纸正面示意图', 135);
  setImg(['math9a-sz-mid25-q1-a'], 'assets/exams/math9a-sz-mid-2025/q1_a.png', '第1题选项A', 95);
  setImg(['math9a-sz-mid25-q1-b'], 'assets/exams/math9a-sz-mid-2025/q1_b.png', '第1题选项B', 95);
  setImg(['math9a-sz-mid25-q1-c'], 'assets/exams/math9a-sz-mid-2025/q1_c.png', '第1题选项C', 95);
  setImg(['math9a-sz-mid25-q1-d'], 'assets/exams/math9a-sz-mid-2025/q1_d.png', '第1题选项D', 95);
  setImg(['math9a-sz-mid25-q3'], 'assets/exams/math9a-sz-mid-2025/q3.png', '第3题图：直角三角形ABC示意图', 210);
  setImg(['math9a-sz-mid25-q5'], 'assets/exams/math9a-sz-mid-2025/q5.png', '第5题图：三个相似判别三角形①②③', 440);
  setImg(['math9a-sz-mid25-q6'], 'assets/exams/math9a-sz-mid-2025/q6.png', '第6题图：平行线l₁∥l₂∥l₃分线段成比例', 250);
  setImg(['math9a-sz-mid25-q7-a'], 'assets/exams/math9a-sz-mid-2025/q7_a.png', '第7题选项A函数图象', 120);
  setImg(['math9a-sz-mid25-q7-b'], 'assets/exams/math9a-sz-mid-2025/q7_b.png', '第7题选项B函数图象', 120);
  setImg(['math9a-sz-mid25-q7-c'], 'assets/exams/math9a-sz-mid-2025/q7_c.png', '第7题选项C函数图象', 120);
  setImg(['math9a-sz-mid25-q7-d'], 'assets/exams/math9a-sz-mid-2025/q7_d.png', '第7题选项D函数图象', 120);
  setImg(['math9a-sz-mid25-q8'], 'assets/exams/math9a-sz-mid-2025/q8.png', '第8题图：方格纸中格点△ABC示意图', 290);
  setImg(['math9a-sz-mid25-q9'], 'assets/exams/math9a-sz-mid-2025/q9.png', '第9题图：平行四边形ABCD中点相似构型', 250);
  setImg(['math9a-sz-mid25-q12'], 'assets/exams/math9a-sz-mid-2025/q12.png', '第12题图：相似三角形测池塘长度AB示意图', 200);
  setImg(['math9a-sz-mid25-q13'], 'assets/exams/math9a-sz-mid-2025/q13.png', '第13题图：反比例函数图象与△ABC面积', 235);
  setImg(['math9a-sz-mid25-q14'], 'assets/exams/math9a-sz-mid-2025/q14.png', '第14题图：正方体部分展开图与直角三角形', 260);
  setImg(['math9a-sz-mid25-q15'], 'assets/exams/math9a-sz-mid-2025/q15.png', '第15题图：矩形OABC翻折与双曲线压轴图', 270);
  setImg(['math9a-sz-mid25-q17'], 'assets/exams/math9a-sz-mid-2025/q17.png', '第17题图：△ABC子母相似模型图', 230);
  setImg(['math9a-sz-mid25-q18'], 'assets/exams/math9a-sz-mid-2025/q18.png', '第18题图：△ABC解直角三角形求面积', 270);
  setImg(['math9a-sz-mid25-q19'], 'assets/exams/math9a-sz-mid-2025/q19.png', '第19题图：坐标系网格中△OAB位似作图', 310);
  setImg(['math9a-sz-mid25-q20'], 'assets/exams/math9a-sz-mid-2025/q20.png', '第20题图：四种非物质文化遗产手工艺品卡片', 520);
  setImg(['math9a-sz-mid25-q21'], 'assets/exams/math9a-sz-mid-2025/q21.png', '第21题图：撕角正方形网格与反比例函数图象', 260);
  setImg(['math9a-sz-mid25-q22'], 'assets/exams/math9a-sz-mid-2025/q22.png', '第22题图1至图3：小车定滑轮提物解直角三角形', 520);
  setImg(['math9a-sz-mid25-q23'], 'assets/exams/math9a-sz-mid-2025/q23.png', '第23题图：教室消毒效果效力与时间分段函数图象', 300);
  setImg(['math9a-sz-mid25-q24'], 'assets/exams/math9a-sz-mid-2025/q24.png', '第24题图1、图2与备用图：直线与双曲线综合压轴图', 540);
  setImg(['math9a-sz-mid25-q25'], 'assets/exams/math9a-sz-mid-2025/q25.png', '第25题图1至图3：正方形与菱形旋转放缩综合探究图', 560);

  // =========================================================================
  // 2025.11 济南市天桥区九年级（上）期中数学真题（25幅1:1纯白官方印刷原卷4×超清配图）
  // =========================================================================
  setImg(['math9a-tq-mid25-q1-stem'], 'assets/exams/math9a-tq-mid-2025/q1_stem.png', '第1题图：5个小正方体搭成的几何体', 165);
  setImg(['math9a-tq-mid25-q1-a'], 'assets/exams/math9a-tq-mid-2025/q1_a.png', '第1题选项A主视图', 110);
  setImg(['math9a-tq-mid25-q1-b'], 'assets/exams/math9a-tq-mid-2025/q1_b.png', '第1题选项B主视图', 110);
  setImg(['math9a-tq-mid25-q1-c'], 'assets/exams/math9a-tq-mid-2025/q1_c.png', '第1题选项C主视图', 110);
  setImg(['math9a-tq-mid25-q1-d'], 'assets/exams/math9a-tq-mid-2025/q1_d.png', '第1题选项D主视图', 110);
  setImg(['math9a-tq-mid25-q3'], 'assets/exams/math9a-tq-mid-2025/q3.png', '第3题图：△ABC中位线DE示意图', 235);
  setImg(['math9a-tq-mid25-q6'], 'assets/exams/math9a-tq-mid-2025/q6.png', '第6题图：矩形场地ABCD三条小路示意图', 245);
  setImg(['math9a-tq-mid25-q8-a'], 'assets/exams/math9a-tq-mid-2025/q8_a.png', '第8题选项A函数图象', 135);
  setImg(['math9a-tq-mid25-q8-b'], 'assets/exams/math9a-tq-mid-2025/q8_b.png', '第8题选项B函数图象', 135);
  setImg(['math9a-tq-mid25-q8-c'], 'assets/exams/math9a-tq-mid-2025/q8_c.png', '第8题选项C函数图象', 135);
  setImg(['math9a-tq-mid25-q8-d'], 'assets/exams/math9a-tq-mid-2025/q8_d.png', '第8题选项D函数图象', 135);
  setImg(['math9a-tq-mid25-q9'], 'assets/exams/math9a-tq-mid-2025/q9.png', '第9题图：玻璃瓶装水黄金分割音符示意图', 155);
  setImg(['math9a-tq-mid25-q10'], 'assets/exams/math9a-tq-mid-2025/q10.png', '第10题图：正方形ABCD动点垂直相似压轴图', 250);
  setImg(['math9a-tq-mid25-q13'], 'assets/exams/math9a-tq-mid-2025/q13.png', '第13题图：配紫色双转盘游戏图', 265);
  setImg(['math9a-tq-mid25-q15'], 'assets/exams/math9a-tq-mid-2025/q15.png', '第15题图：正方形ABCD中点三线交点图', 210);
  setImg(['math9a-tq-mid25-q17'], 'assets/exams/math9a-tq-mid-2025/q17.png', '第17题图：矩形ABCD全等证明图', 240);
  setImg(['math9a-tq-mid25-q18'], 'assets/exams/math9a-tq-mid-2025/q18.png', '第18题图：平行四边形ABCD相似三角形图', 245);
  setImg(['math9a-tq-mid25-q19'], 'assets/exams/math9a-tq-mid-2025/q19.png', '第19题图：坐标系网格中△OAB位似作图', 310);
  setImg(['math9a-tq-mid25-q20'], 'assets/exams/math9a-tq-mid-2025/q20.png', '第20题图：中位线与矩形DFCG综合图', 240);
  setImg(['math9a-tq-mid25-q22-pie'], 'assets/exams/math9a-tq-mid-2025/q22_pie.png', '第22题图：八年级被抽取的学生得分扇形统计图', 290);
  setImg(['math9a-tq-mid25-q22-table'], 'assets/exams/math9a-tq-mid-2025/q22_table.png', '第22题表：八、九年级被抽取的学生得分统计表', 520);
  setImg(['math9a-tq-mid25-q23-graph'], 'assets/exams/math9a-tq-mid-2025/q23_graph.png', '第23题图：材料加热与自然降温温度-时间函数图象', 280);
  setImg(['math9a-tq-mid25-q23-table'], 'assets/exams/math9a-tq-mid-2025/q23_table.png', '第23题表：恒温60°C与间歇加热两种方案对比表', 520);
  setImg(['math9a-tq-mid25-q24'], 'assets/exams/math9a-tq-mid-2025/q24.png', '第24题图：直线y=2x+2与双曲线y=k/x综合图', 275);
  setImg(['math9a-tq-mid25-q25'], 'assets/exams/math9a-tq-mid-2025/q25.png', '第25题图1、图2与备用图：一线三等角与等腰三角形分类探究图', 560);

  // =========================================================================
  // 2025.01 济南市市中区七年级（上）期末数学真题（18幅1:1纯白官方印刷原卷4×超清配图）
  // =========================================================================
  setImg(['math7a-sz-fin25-q2-a'], 'assets/exams/math7a-sz-fin-2025/q2_a.png', '第2题选项A：三棱柱', 110);
  setImg(['math7a-sz-fin25-q2-b'], 'assets/exams/math7a-sz-fin-2025/q2_b.png', '第2题选项B：球体', 100);
  setImg(['math7a-sz-fin25-q2-c'], 'assets/exams/math7a-sz-fin-2025/q2_c.png', '第2题选项C：圆锥', 105);
  setImg(['math7a-sz-fin25-q2-d'], 'assets/exams/math7a-sz-fin-2025/q2_d.png', '第2题选项D：圆柱', 90);
  setImg(['math7a-sz-fin25-q7'], 'assets/exams/math7a-sz-fin-2025/q7.png', '第7题图：尺规作等角痕迹示意图', 310);
  setImg(['math7a-sz-fin25-q9'], 'assets/exams/math7a-sz-fin-2025/q9.png', '第9题图：绳子AB沿M、N对折示意图', 330);
  setImg(['math7a-sz-fin25-q10'], 'assets/exams/math7a-sz-fin-2025/q10.png', '第10题图：杨辉三角前五行数阵', 350);
  setImg(['math7a-sz-fin25-q14'], 'assets/exams/math7a-sz-fin-2025/q14.png', '第14题图：长方形纸片ABCD沿AE折叠图', 240);
  setImg(['math7a-sz-fin25-q15'], 'assets/exams/math7a-sz-fin-2025/q15.png', '第15题图：塑料杯子叠放高度示意图', 410);
  setImg(['math7a-sz-fin25-q16'], 'assets/exams/math7a-sz-fin-2025/q16.png', '第16题图：长a宽2长方形纸片示意图', 235);
  setImg(['math7a-sz-fin25-q17'], 'assets/exams/math7a-sz-fin-2025/q17.png', '第17题图：7个小正方体几何体与三视图方格', 480);
  setImg(['math7a-sz-fin25-q21'], 'assets/exams/math7a-sz-fin-2025/q21.png', '第21题图：线段AC及中点D示意图', 310);
  setImg(['math7a-sz-fin25-q22-t1'], 'assets/exams/math7a-sz-fin-2025/q22_t1.png', '第22题表1：小刚家上半年用电情况表', 490);
  setImg(['math7a-sz-fin25-q22-t2'], 'assets/exams/math7a-sz-fin-2025/q22_t2.png', '第22题表2：阶梯电价收费标准表', 470);
  setImg(['math7a-sz-fin25-q23'], 'assets/exams/math7a-sz-fin-2025/q23.png', '第23题图：阳光体育项目条形与扇形统计图', 470);
  setImg(['math7a-sz-fin25-q24'], 'assets/exams/math7a-sz-fin-2025/q24.png', '第24题表：知识竞赛A、B得分情况表', 370);
  setImg(['math7a-sz-fin25-q25'], 'assets/exams/math7a-sz-fin-2025/q25.png', '第25题表：平面n点连线规律探究图表', 540);
  setImg(['math7a-sz-fin25-q26'], 'assets/exams/math7a-sz-fin-2025/q26.png', '第26题图1至图3：三角尺COD旋转动角压轴图', 560);

  // =========================================================================
  // 2025.06 济南市天桥区七年级（下）期末数学真题（23幅1:1纯白官方印刷原卷4×超清配图）
  // =========================================================================
  setImg(['math7b-tq-fin25-q1-a'], 'assets/exams/math7b-tq-fin-2025/q1_a.png', '第1题选项A：世乒赛标识A', 90);
  setImg(['math7b-tq-fin25-q1-b'], 'assets/exams/math7b-tq-fin-2025/q1_b.png', '第1题选项B：世乒赛标识B', 92);
  setImg(['math7b-tq-fin25-q1-c'], 'assets/exams/math7b-tq-fin-2025/q1_c.png', '第1题选项C：世乒赛标识C', 110);
  setImg(['math7b-tq-fin25-q1-d'], 'assets/exams/math7b-tq-fin-2025/q1_d.png', '第1题选项D：世乒赛标识D', 108);
  setImg(['math7b-tq-fin25-q4'], 'assets/exams/math7b-tq-fin-2025/q4.png', '第4题图：估计池塘两岸A、B距离示意图', 280);
  setImg(['math7b-tq-fin25-q6'], 'assets/exams/math7b-tq-fin-2025/q6.png', '第6题表：抛掷瓶盖频率实验数据表', 540);
  setImg(['math7b-tq-fin25-q7'], 'assets/exams/math7b-tq-fin-2025/q7.png', '第7题图：台风折断木杆直角三角形图', 235);
  setImg(['math7b-tq-fin25-q8'], 'assets/exams/math7b-tq-fin-2025/q8.png', '第8题图：折叠椅抽象平行线几何图', 230);
  setImg(['math7b-tq-fin25-q9'], 'assets/exams/math7b-tq-fin-2025/q9.png', '第9题图：30度角连续等边三角形规律图', 340);
  setImg(['math7b-tq-fin25-q10'], 'assets/exams/math7b-tq-fin-2025/q10.png', '第10题图：长方形动点E与面积函数图像', 450);
  setImg(['math7b-tq-fin25-q12'], 'assets/exams/math7b-tq-fin-2025/q12.png', '第12题图：120度白色扇形与灰色区域转盘', 210);
  setImg(['math7b-tq-fin25-q14'], 'assets/exams/math7b-tq-fin-2025/q14.png', '第14题图：三角形两底角向点G折叠示意图', 310);
  setImg(['math7b-tq-fin25-q15'], 'assets/exams/math7b-tq-fin-2025/q15.png', '第15题图：直角三角形与等腰三角形综合图', 300);
  setImg(['math7b-tq-fin25-q18'], 'assets/exams/math7b-tq-fin-2025/q18.png', '第18题图：平行线判定推理几何图', 310);
  setImg(['math7b-tq-fin25-q19'], 'assets/exams/math7b-tq-fin-2025/q19.png', '第19题图：共线四点B、E、C、F全等三角形图', 340);
  setImg(['math7b-tq-fin25-q20'], 'assets/exams/math7b-tq-fin-2025/q20.png', '第20题图：振华超市九宫格翻奖牌图1与图2', 420);
  setImg(['math7b-tq-fin25-q21'], 'assets/exams/math7b-tq-fin-2025/q21.png', '第21题图：放风筝离地垂直高度示意图', 310);
  setImg(['math7b-tq-fin25-q22'], 'assets/exams/math7b-tq-fin-2025/q22.png', '第22题图：正方形网格三角形与对称轴l', 360);
  setImg(['math7b-tq-fin25-q23'], 'assets/exams/math7b-tq-fin-2025/q23.png', '第23题图：快递员小李时间与距出发地距离折线图', 460);
  setImg(['math7b-tq-fin25-q24-table'], 'assets/exams/math7b-tq-fin-2025/q24_table.png', '第24题表：角B、角C与角DFE对应数值表', 520);
  setImg(['math7b-tq-fin25-q24-12'], 'assets/exams/math7b-tq-fin-2025/q24_12.png', '第24题图1与图2：角平分线动点F作垂线探究图', 520);
  setImg(['math7b-tq-fin25-q24-3'], 'assets/exams/math7b-tq-fin-2025/q24_3.png', '第24题图3：点F在直线AD上运动探究图', 280);
  setImg(['math7b-tq-fin25-q25'], 'assets/exams/math7b-tq-fin-2025/q25.png', '第25题图1与图2：等腰直角三角形手拉手压轴图', 520);

  // =========================================================================
  // 2025.11 济南市市中区七年级（上）期中数学真题（22幅1:1纯白官方印刷原卷4×超清配图）
  // =========================================================================
  setImg(['math7a-sz-mid25-q2-stem'], 'assets/exams/math7a-sz-mid-2025/q2_stem.png', '第2题题干图：紫砂壶景舟石瓢实物图', 180);
  setImg(['math7a-sz-mid25-q2-a'], 'assets/exams/math7a-sz-mid-2025/q2_a.png', '第2题选项A：紫砂壶视图A', 105);
  setImg(['math7a-sz-mid25-q2-b'], 'assets/exams/math7a-sz-mid-2025/q2_b.png', '第2题选项B：紫砂壶视图B', 95);
  setImg(['math7a-sz-mid25-q2-c'], 'assets/exams/math7a-sz-mid-2025/q2_c.png', '第2题选项C：紫砂壶视图C', 120);
  setImg(['math7a-sz-mid25-q2-d'], 'assets/exams/math7a-sz-mid-2025/q2_d.png', '第2题选项D：紫砂壶俯视图D', 110);
  setImg(['math7a-sz-mid25-q4-a'], 'assets/exams/math7a-sz-mid-2025/q4_a.png', '第4题选项A：圆柱', 92);
  setImg(['math7a-sz-mid25-q4-b'], 'assets/exams/math7a-sz-mid-2025/q4_b.png', '第4题选项B：长方体', 88);
  setImg(['math7a-sz-mid25-q4-c'], 'assets/exams/math7a-sz-mid-2025/q4_c.png', '第4题选项C：三棱柱', 92);
  setImg(['math7a-sz-mid25-q4-d'], 'assets/exams/math7a-sz-mid-2025/q4_d.png', '第4题选项D：圆锥', 92);
  setImg(['math7a-sz-mid25-q6'], 'assets/exams/math7a-sz-mid-2025/q6.png', '第6题图：荷花落日红酣正方体展开图', 240);
  setImg(['math7a-sz-mid25-q8'], 'assets/exams/math7a-sz-mid-2025/q8.png', '第8题图：有理数a、b、0、c数轴图', 340);
  setImg(['math7a-sz-mid25-q9'], 'assets/exams/math7a-sz-mid-2025/q9.png', '第9题图：输入x运算程序框图', 470);
  setImg(['math7a-sz-mid25-q10'], 'assets/exams/math7a-sz-mid-2025/q10.png', '第10题图：2025年1月份日历横3竖3阴影图', 280);
  setImg(['math7a-sz-mid25-q14'], 'assets/exams/math7a-sz-mid-2025/q14.png', '第14题图1与图2：燕几图与回文桌面拼合图', 250);
  setImg(['math7a-sz-mid25-q15'], 'assets/exams/math7a-sz-mid-2025/q15.png', '第15题表：任意三格等和填数格表', 540);
  setImg(['math7a-sz-mid25-q16'], 'assets/exams/math7a-sz-mid-2025/q16.png', '第16题图：10个小正方体几何体与三视图方格', 540);
  setImg(['math7a-sz-mid25-q19'], 'assets/exams/math7a-sz-mid-2025/q19.png', '第19题图：长方形绕长边旋转示意图', 145);
  setImg(['math7a-sz-mid25-q20'], 'assets/exams/math7a-sz-mid-2025/q20.png', '第20题图：三角形铁皮剪去半圆阴影示意图', 290);
  setImg(['math7a-sz-mid25-q21'], 'assets/exams/math7a-sz-mid-2025/q21.png', '第21题表：新能源汽车连续7天行驶路程偏差表', 520);
  setImg(['math7a-sz-mid25-q23'], 'assets/exams/math7a-sz-mid-2025/q23.png', '第23题表：连续偶数相加规律表', 370);
  setImg(['math7a-sz-mid25-q24'], 'assets/exams/math7a-sz-mid-2025/q24.png', '第24题表：任取2个不同整数之和示例表', 360);
  setImg(['math7a-sz-mid25-q25'], 'assets/exams/math7a-sz-mid-2025/q25.png', '第25题图：数轴动点A(-10)、O(0)、C(8)、B(14)示意图', 480);

  // =========================================================================
  // 2025年济南市中考物理官方真题（20幅官方原版全彩1:1超清配图）
  // =========================================================================
  setImg(['phy-zk25-q2'], 'assets/exams/phy-zk-2025/q2.png', '第2题图：玻璃罩内机械闹钟接抽气机实验图', 340);
  setImg(['phy-zk25-q6'], 'assets/exams/phy-zk-2025/q6.png', '第6题图：多匝线圈简易电动机原理图', 330);
  setImg(['phy-zk25-q7'], 'assets/exams/phy-zk-2025/q7.png', '第7题图：细绳水平拉木块匀速运动示意图', 360);
  setImg(['phy-zk25-q8'], 'assets/exams/phy-zk-2025/q8.png', '第8题图：载有重物的L形小车绕O点转动杠杆图', 430);
  setImg(['phy-zk25-q9'], 'assets/exams/phy-zk-2025/q9.png', '第9题图：植保无人机喷洒农药实景图', 400);
  setImg(['phy-zk25-q10'], 'assets/exams/phy-zk-2025/q10.png', '第10题图：倒置U形管抽气测量未知液体密度图甲乙', 520);
  setImg(['phy-zk25-q14'], 'assets/exams/phy-zk-2025/q14.png', '第14题图：电阻R1、R2的I-U变化图像', 320);
  setImg(['phy-zk25-q15'], 'assets/exams/phy-zk-2025/q15.png', '第15题图：甲乙两简易密度计刻度线示意图', 300);
  setImg(['phy-zk25-q16'], 'assets/exams/phy-zk-2025/q16.png', '第16题图：沼气发电过程能量转化流程图', 560);
  setImg(['phy-zk25-q17'], 'assets/exams/phy-zk-2025/q17.png', '第17题图：小车小桶上方悬挂小球惯性示意图', 320);
  setImg(['phy-zk25-q18'], 'assets/exams/phy-zk-2025/q18.png', '第18题图：电磁继电器水位报警器原理图', 470);
  setImg(['phy-zk25-q19'], 'assets/exams/phy-zk-2025/q19.png', '第19题图：手持礼炮实物图甲与结构简化图乙', 320);
  setImg(['phy-zk25-q20'], 'assets/exams/phy-zk-2025/q20.png', '第20题图：水平传送带向右运送工件示意图', 360);
  setImg(['phy-zk25-q21'], 'assets/exams/phy-zk-2025/q21.png', '第21题图：家用足浴盆实物与电路作图虚线框', 500);
  setImg(['phy-zk25-q23'], 'assets/exams/phy-zk-2025/q23.png', '第23题图：心脏对血液恒定推力物理模型图', 340);
  setImg(['phy-zk25-q24'], 'assets/exams/phy-zk-2025/q24.png', '第24题图：旋钮开关电加热器24V简化电路图', 410);
  setImg(['phy-zk25-q25'], 'assets/exams/phy-zk-2025/q25.png', '第25题图：托盘天平测量鹅卵石质量砝码与游码图', 440);
  setImg(['phy-zk25-q26-1'], 'assets/exams/phy-zk-2025/q26_1.png', '第26题图甲乙：平面镜成像实验装置与标记位置图', 480);
  setImg(['phy-zk25-q26-2'], 'assets/exams/phy-zk-2025/q26_2.png', '第26题图丙丁戊：平面镜成像记录数据与旋转俯视图', 560);
  setImg(['phy-zk25-q27'], 'assets/exams/phy-zk-2025/q27.png', '第27题图甲至戊：伏安法测热敏电阻及高温报警装置五联图', 560);

  // =========================================================================
  // 2024年济南市中考物理官方真题（19幅官方原版全彩1:1超清配图）
  // =========================================================================
  setImg(['phy-zk24-q3'], 'assets/exams/phy-zk-2024/q3.png', '第3题图：济南南部山区雾凇漫道奇观实景图', 360);
  setImg(['phy-zk24-q6'], 'assets/exams/phy-zk-2024/q6.png', '第6题图：纸筒P端半透明纸与Q端凸透镜模拟照相机图', 380);
  setImg(['phy-zk24-q7'], 'assets/exams/phy-zk-2024/q7.png', '第7题图：济高科创号卫星随火箭加速升空实景图', 360);
  setImg(['phy-zk24-q8'], 'assets/exams/phy-zk-2024/q8.png', '第8题图：传统杆秤与生锈秤砣实物图', 360);
  setImg(['phy-zk24-q9'], 'assets/exams/phy-zk-2024/q9.png', '第9题图：LED灯与白炽灯电能转化为内能和光能占比图', 430);
  setImg(['phy-zk24-q10'], 'assets/exams/phy-zk-2024/q10.png', '第10题图：灯泡与滑动变阻器并联双电流表实物电路图', 400);
  setImg(['phy-zk24-q13'], 'assets/exams/phy-zk-2024/q13.png', '第13题图：配备太阳能电池板与遮阳伞的公园智能脚蹬车图', 340);
  setImg(['phy-zk24-q14'], 'assets/exams/phy-zk-2024/q14.png', '第14题图：载有舰载机的山东舰实战化训练实景图', 320);
  setImg(['phy-zk24-q16'], 'assets/exams/phy-zk-2024/q16.png', '第16题图：济南护城河游船通行船闸实景图', 360);
  setImg(['phy-zk24-q17'], 'assets/exams/phy-zk-2024/q17.png', '第17题图：中医针灸细针实物特写图', 340);
  setImg(['phy-zk24-q20'], 'assets/exams/phy-zk-2024/q20.png', '第20题图：斜面下滑滑块受力作图示意图', 360);
  setImg(['phy-zk24-q21'], 'assets/exams/phy-zk-2024/q21.png', '第21题图：家用电饭锅实物与内部电路虚线作图框', 460);
  setImg(['phy-zk24-q22'], 'assets/exams/phy-zk-2024/q22.png', '第22题图：济南黑虎泉景区铜铸金虎雕塑实景图', 360);
  setImg(['phy-zk24-q23'], 'assets/exams/phy-zk-2024/q23.png', '第23题图：小区平直道路行驶的无人配送车实景图', 340);
  setImg(['phy-zk24-q24'], 'assets/exams/phy-zk-2024/q24.png', '第24题图甲乙：防溺水压敏电阻报警器简化电路及R-h图像', 490);
  setImg(['phy-zk24-q25'], 'assets/exams/phy-zk-2024/q25.png', '第25题图：探究怎样产生感应电流电磁感应实验装置图', 350);
  setImg(['phy-zk24-q26-1'], 'assets/exams/phy-zk-2024/q26_1.png', '第26题图a至d：电子秤与溢水杯验证漂浮木块阿基米德原理步骤图', 560);
  setImg(['phy-zk24-q26-2'], 'assets/exams/phy-zk-2024/q26_2.png', '第26题图乙：装满水溢水杯置于电子秤上的简化验证装置图', 360);
  setImg(['phy-zk24-q27'], 'assets/exams/phy-zk-2024/q27.png', '第27题图甲乙及坐标纸：伏安法探究铅笔芯电阻与长度关系三联图', 560);

  // =========================================================================
  // 2023年济南市中考物理官方真题（19幅官方原版全彩1:1超清配图）
  // =========================================================================
  setImg(['phy-zk23-q5'], 'assets/exams/phy-zk-2023/q5.png', '第5题图甲乙：案秤实物结构与2kg增砣示意图', 450);
  setImg(['phy-zk23-q6'], 'assets/exams/phy-zk-2023/q6.png', '第6题图：2023年我国13名科考队员登顶珠峰实景图', 400);
  setImg(['phy-zk23-q7'], 'assets/exams/phy-zk-2023/q7.png', '第7题图：济南市与青岛市2022年全年平均气温变化曲线图', 540);
  setImg(['phy-zk23-q8'], 'assets/exams/phy-zk-2023/q8.png', '第8题图：底部有小孔的矿泉水瓶压入水中不同深度喷泉图', 320);
  setImg(['phy-zk23-q9'], 'assets/exams/phy-zk-2023/q9.png', '第9题图：西红柿漂浮水面与石头沉底对比示意图', 360);
  setImg(['phy-zk23-q10'], 'assets/exams/phy-zk-2023/q10.png', '第10题图：含L1、L2及甲乙丙三电表的实物电路图', 450);
  setImg(['phy-zk23-q14'], 'assets/exams/phy-zk-2023/q14.png', '第14题图：天舟六号货运飞船与天和核心舱组合体示意图', 380);
  setImg(['phy-zk23-q15'], 'assets/exams/phy-zk-2023/q15.png', '第15题图：鱼缸电动过滤增氧泵叶轮与进气管原理图', 380);
  setImg(['phy-zk23-q16'], 'assets/exams/phy-zk-2023/q16.png', '第16题图：白鹤滩水电站水轮发电工程实景图', 380);
  setImg(['phy-zk23-q17'], 'assets/exams/phy-zk-2023/q17.png', '第17题图：我国古代泥模铸造青铜钟情景图', 310);
  setImg(['phy-zk23-q20'], 'assets/exams/phy-zk-2023/q20.png', '第20题图：拨动簧片弹出硬塑料片金属小球惯性实验图', 380);
  setImg(['phy-zk23-q21'], 'assets/exams/phy-zk-2023/q21.png', '第21题图：带夜光指示灯的家用照明按键开关示意图', 310);
  setImg(['phy-zk23-q23'], 'assets/exams/phy-zk-2023/q23.png', '第23题图：味极鲜酱油包装箱规格净重毛重体积标注图', 360);
  setImg(['phy-zk23-q24'], 'assets/exams/phy-zk-2023/q24.png', '第24题图甲乙：压力传感器电路图与电流表电压表读数图', 540);
  setImg(['phy-zk23-q25-1'], 'assets/exams/phy-zk-2023/q25_1.png', '第25题图甲：通电螺线管周围玻璃板铁屑分布图', 330);
  setImg(['phy-zk23-q25-2'], 'assets/exams/phy-zk-2023/q25_2.png', '第25题图乙与ABCD：通电螺线管周围32个小磁针指向选项图', 520);
  setImg(['phy-zk23-q26'], 'assets/exams/phy-zk-2023/q26.png', '第26题图：半圆形滑轨与红绿激光笔探究光反射规律装置图', 430);
  setImg(['phy-zk23-q27-1'], 'assets/exams/phy-zk-2023/q27_1.png', '第27题图甲乙：地面潮湿小心地滑提示牌与拉运动鞋测摩擦力装置图', 520);
  setImg(['phy-zk23-q27-2'], 'assets/exams/phy-zk-2023/q27_2.png', '第27题描点图：摩擦力f随喷雾次数变化关系坐标纸', 360);

  // =========================================================================
  // 2022年济南市中考物理官方真题（18幅官方原版全彩1:1超清配图）
  // =========================================================================
  setImg(['phy-zk22-q3'], 'assets/exams/phy-zk-2022/q3.png', '第3题图：我国古代打击乐器编磬实物图', 380);
  setImg(['phy-zk22-q5'], 'assets/exams/phy-zk-2022/q5.png', '第5题图甲乙丙丁：四种家庭安全用电情景对比图', 560);
  setImg(['phy-zk22-q6'], 'assets/exams/phy-zk-2022/q6.png', '第6题图ABCD：水平地面四种人体平衡动作剪影图', 540);
  setImg(['phy-zk22-q7'], 'assets/exams/phy-zk-2022/q7.png', '第7题图：甲乙盛水与丙盛酒精三容器液体压强对比图', 400);
  setImg(['phy-zk22-q8'], 'assets/exams/phy-zk-2022/q8.png', '第8题图与ABCD：瓶起子开启饮料实物与杠杆原理示意图', 500);
  setImg(['phy-zk22-q9'], 'assets/exams/phy-zk-2022/q9.png', '第9题图：青岛白天与夜晚海陆风空气流动示意图', 450);
  setImg(['phy-zk22-q10'], 'assets/exams/phy-zk-2022/q10.png', '第10题图：高速公路不同车型限速标志图', 280);
  setImg(['phy-zk22-q12'], 'assets/exams/phy-zk-2022/q12.png', '第12题图甲乙丙丁：钻木取火/水电/电动列车/太阳能热水器能量转化图', 560);
  setImg(['phy-zk22-q13'], 'assets/exams/phy-zk-2022/q13.png', '第13题图：神舟十三号载人飞船返回舱平安着陆实景图', 460);
  setImg(['phy-zk22-q15'], 'assets/exams/phy-zk-2022/q15.png', '第15题图：卢瑟福α粒子散射实验装置示意图', 420);
  setImg(['phy-zk22-q16'], 'assets/exams/phy-zk-2022/q16.png', '第16题图甲乙：白炽灯与节能LED灯实物对比图', 440);
  setImg(['phy-zk22-q17'], 'assets/exams/phy-zk-2022/q17.png', '第17题图甲乙：铅柱分子引力与真空罩对比验证图', 420);
  setImg(['phy-zk22-q18'], 'assets/exams/phy-zk-2022/q18.png', '第18题图甲乙：按钮式圆珠笔弹簧弹起A-B-C三阶段示意图', 420);
  setImg(['phy-zk22-q19'], 'assets/exams/phy-zk-2022/q19.png', '第19题图：祝融号火星车巡视火星表面示意图', 380);
  setImg(['phy-zk22-q20'], 'assets/exams/phy-zk-2022/q20.png', '第20题图：电热水器关/加热/速热三挡位简化电路图', 380);
  setImg(['phy-zk22-q22'], 'assets/exams/phy-zk-2022/q22.png', '第22题图甲乙丙：天平分度盘指针与铁木铝m-V关系图像', 560);
  setImg(['phy-zk22-q23'], 'assets/exams/phy-zk-2022/q23.png', '第23题图：红色跳棋探究平面镜成像特点实验装置图', 350);
  setImg(['phy-zk22-q24'], 'assets/exams/phy-zk-2022/q24.png', '第24题图：探究电流与电阻关系待连接实物电路图', 520);

  // =========================================================================
  // 2021年济南市中考物理官方真题（14幅官方原版全彩1:1超清配图）
  // =========================================================================
  setImg(['phy-zk21-q2'], 'assets/exams/phy-zk-2021/q2.png', '第2题图：早发白帝城轻舟行江山水意境图', 340);
  setImg(['phy-zk21-q4'], 'assets/exams/phy-zk-2021/q4.png', '第4题图：0至3V量程电压表表盘读数图', 380);
  setImg(['phy-zk21-q5'], 'assets/exams/phy-zk-2021/q5.png', '第5题图ABCD：抽油烟机照明灯与电动机独立控制电路选项图', 520);
  setImg(['phy-zk21-q6'], 'assets/exams/phy-zk-2021/q6.png', '第6题图ABCD：爸爸与小梅玩跷跷板水平平衡剪影选项图', 520);
  setImg(['phy-zk21-q8'], 'assets/exams/phy-zk-2021/q8.png', '第8题图与ABCD：送餐机器人实景及电与磁四大经典实验对比图', 520);
  setImg(['phy-zk21-q9'], 'assets/exams/phy-zk-2021/q9.png', '第9题图：千佛山缆车匀速上山实景图', 330);
  setImg(['phy-zk21-q10'], 'assets/exams/phy-zk-2021/q10.png', '第10题图：手压密闭圆柱形空筒竖直浸入深水桶示意图', 300);
  setImg(['phy-zk21-q15'], 'assets/exams/phy-zk-2021/q15.png', '第15题图：祝融号火星车驶离着陆平台示意图', 380);
  setImg(['phy-zk21-q16'], 'assets/exams/phy-zk-2021/q16.png', '第16题图1与图2：高速公路限速牌及冬日捧杯哈气搓手取暖对比图', 540);
  setImg(['phy-zk21-q17'], 'assets/exams/phy-zk-2021/q17.png', '第17题图：ZTQ-15式轻型坦克阅兵实景图', 400);
  setImg(['phy-zk21-q18'], 'assets/exams/phy-zk-2021/q18.png', '第18题图甲乙：汽车电加热座椅垫实物与高低温三挡电路图', 520);
  setImg(['phy-zk21-q19'], 'assets/exams/phy-zk-2021/q19.png', '第19题图：济南地铁工地塔吊提升预制件实景图', 400);
  setImg(['phy-zk21-q20'], 'assets/exams/phy-zk-2021/q20.png', '第20题图1与图2：斜面小车停表测速及观察水沸腾双实验图', 560);
  setImg(['phy-zk21-q21'], 'assets/exams/phy-zk-2021/q21.png', '第21题图：研究调光台灯工作原理待连接实物电路图', 500);

  // =========================================================================
  // 2019年济南市中考物理官方真题（14幅官方原版全彩1:1超清配图）
  // =========================================================================
  setImg(['phy-zk19-q5'], 'assets/exams/phy-zk-2019/q5.png', '第5题图：借助气球浮力送帽给楼上女士情景图', 280);
  setImg(['phy-zk19-q7'], 'assets/exams/phy-zk-2019/q7.png', '第7题图：佩戴凸透镜矫正远视眼局部放大特写图', 360);
  setImg(['phy-zk19-q8'], 'assets/exams/phy-zk-2019/q8.png', '第8题图与ABCD：鲁A新能源汽车号牌及电与磁四大实验选项图', 520);
  setImg(['phy-zk19-q9'], 'assets/exams/phy-zk-2019/q9.png', '第9题图ABCD：电冰箱压缩机与照明灯独立控制电路选项图', 500);
  setImg(['phy-zk19-q10'], 'assets/exams/phy-zk-2019/q10.png', '第10题图甲乙：两种挑重物方式杠杆阻力臂对比图', 420);
  setImg(['phy-zk19-q12'], 'assets/exams/phy-zk-2019/q12.png', '第12题图甲乙丙丁：光色散/单摆/空气压缩引火/通电线圈磁场四联图', 560);
  setImg(['phy-zk19-q13'], 'assets/exams/phy-zk-2019/q13.png', '第13题图甲乙丙丁：古代编钟/篆刻刀/戥秤/司南四联图', 560);
  setImg(['phy-zk19-q14'], 'assets/exams/phy-zk-2019/q14.png', '第14题图：北斗卫星导航系统卫星在轨运行示意图', 380);
  setImg(['phy-zk19-q16-2'], 'assets/exams/phy-zk-2019/q16_2.png', '第16(2)题图：济南五龙潭冬日云雾润蒸与夏日清泉石上流实景双图', 520);
  setImg(['phy-zk19-q16-3'], 'assets/exams/phy-zk-2019/q16_3.png', '第16(3)题图：家庭电路组成及三孔插座接地示意图', 500);
  setImg(['phy-zk19-q18'], 'assets/exams/phy-zk-2019/q18.png', '第18题图甲乙：并联电路双电流表与同一表盘指针读数图', 520);
  setImg(['phy-zk19-q19-1'], 'assets/exams/phy-zk-2019/q19_1.png', '第19题图甲：四位同学对影响滑动摩擦力大小因素的猜想图', 440);
  setImg(['phy-zk19-q19-2'], 'assets/exams/phy-zk-2019/q19_2.png', '第19题图乙丙：0至5N弹簧测力计及拉木块测滑动摩擦力装置图', 440);
  setImg(['phy-zk19-q20'], 'assets/exams/phy-zk-2019/q20.png', '第20题图甲乙：测量小灯泡电功率待连接实物电路与I-U关系图', 540);

  // === #173 2026年济南市历城区九年级（下）中考数学一模真题卷（纯矢量电子原卷4800px无水印超清精裁15图） ===
  setImg('math9_lc_ym1_26_q2',  'assets/exams/math9-lc-ym1-2026/q2.png',  '第2题 几何体及四项视图（超清矢量原图）');
  setImg('math9_lc_ym1_26_q4',  'assets/exams/math9-lc-ym1-2026/q4.png',  '第4题 轴对称与中心对称图形（超清矢量原图）');
  setImg('math9_lc_ym1_26_q6',  'assets/exams/math9-lc-ym1-2026/q6.png',  '第6题 实数a、b数轴位置图（超清矢量原图）');
  setImg('math9_lc_ym1_26_q9',  'assets/exams/math9-lc-ym1-2026/q9.png',  '第9题 正方形尺规作图（超清矢量原图）');
  setImg('math9_lc_ym1_26_q11', 'assets/exams/math9-lc-ym1-2026/q11.png', '第11题 3×3阴影方砖地板图（超清矢量原图）');
  setImg('math9_lc_ym1_26_q13', 'assets/exams/math9-lc-ym1-2026/q13.png', '第13题 正五边形与等边三角形阴影扇形图（超清矢量原图）');
  setImg('math9_lc_ym1_26_q14', 'assets/exams/math9-lc-ym1-2026/q14.png', '第14题 两人离A地距离s-t函数图象（超清矢量原图）');
  setImg('math9_lc_ym1_26_q15', 'assets/exams/math9-lc-ym1-2026/q15.png', '第15题 矩形ABCD与∠FEC=30°几何图（超清矢量原图）');
  setImg('math9_lc_ym1_26_q18', 'assets/exams/math9-lc-ym1-2026/q18.png', '第18题 菱形ABCD全等证明图（超清矢量原图）');
  setImg('math9_lc_ym1_26_q19', 'assets/exams/math9-lc-ym1-2026/q19.png', '第19题 自卸式货车卸货主视示意图（超清矢量原图）');
  setImg('math9_lc_ym1_26_q20', 'assets/exams/math9-lc-ym1-2026/q20.png', '第20题 七八年级竞赛成绩统计表与扇形统计图（超清矢量原图）');
  setImg('math9_lc_ym1_26_q21', 'assets/exams/math9-lc-ym1-2026/q21.png', '第21题 直径AB与切线CD圆几何图（超清矢量原图）');
  setImg('math9_lc_ym1_26_q23', 'assets/exams/math9-lc-ym1-2026/q23.png', '第23题 反比例函数图1与备用图（超清矢量原图）');
  setImg('math9_lc_ym1_26_q24', 'assets/exams/math9-lc-ym1-2026/q24.png', '第24题 等腰直角三角形动点探究图1-图3（超清矢量原图）');
  setImg('math9_lc_ym1_26_q25', 'assets/exams/math9-lc-ym1-2026/q25.png', '第25题 抛物线综合压轴原图与备用图（超清矢量原图）');

  // === #174 2025年11月济南市槐荫区九年级（上）期中数学真题卷（4200px高清精修+矢量重绘17图） ===
  setImg('math9_hy_mid_25_q3',  'assets/exams/math9-hy-mid-2025/q3.png',  '第3题 平行线分线段成比例原图');
  setImg('math9_hy_mid_25_q6',  'assets/exams/math9-hy-mid-2025/q6.png',  '第6题 子母相似三角形原图');
  setImg('math9_hy_mid_25_q7',  'assets/exams/math9-hy-mid-2025/q7.png',  '第7题 坡度斜坡植树示意图');
  setImg('math9_hy_mid_25_q8',  'assets/exams/math9-hy-mid-2025/q8.png',  '第8题 反比例与一次函数共存四项图');
  setImg('math9_hy_mid_25_q9',  'assets/exams/math9-hy-mid-2025/q9.png',  '第9题 我国纸伞菱形伞骨示意图');
  setImg('math9_hy_mid_25_q14', 'assets/exams/math9-hy-mid-2025/q14.png', '第14题 正方形网格格点三角图');
  setImg('math9_hy_mid_25_q15', 'assets/exams/math9-hy-mid-2025/q15.png', '第15题 五角星黄金分割点图');
  setImg('math9_hy_mid_25_q16', 'assets/exams/math9-hy-mid-2025/q16.png', '第16题 直角三角形动点最值原图');
  setImg('math9_hy_mid_25_q18', 'assets/exams/math9-hy-mid-2025/q18.png', '第18题 A字型相似三角形原图');
  setImg('math9_hy_mid_25_q19', 'assets/exams/math9-hy-mid-2025/q19.png', '第19题 直角三角形解边角原图');
  setImg('math9_hy_mid_25_q20', 'assets/exams/math9-hy-mid-2025/q20.png', '第20题 坐标系位似作图网格原图');
  setImg('math9_hy_mid_25_q21', 'assets/exams/math9-hy-mid-2025/q21.png', '第21题 护眼台灯实物与侧面示意图');
  setImg('math9_hy_mid_25_q22', 'assets/exams/math9-hy-mid-2025/q22.png', '第22题 平行四边形双相似证明原图');
  setImg('math9_hy_mid_25_q23', 'assets/exams/math9-hy-mid-2025/q23.png', '第23题 函数取值表与平面直角坐标系矢量图');
  setImg('math9_hy_mid_25_q24', 'assets/exams/math9-hy-mid-2025/q24.png', '第24题 二次函数图象与顶点M原图');
  setImg('math9_hy_mid_25_q25', 'assets/exams/math9-hy-mid-2025/q25.png', '第25题 矩形与反比例函数图1-图2');
  setImg('math9_hy_mid_25_q26', 'assets/exams/math9-hy-mid-2025/q26.png', '第26题 中位线旋转探究图1-图4');

  // === #175 2025年济南市中考数学官方真题（4800px纯矢量电子原卷无水印超清14图） ===
  setImg('math9_zk_25_q2',  'assets/exams/math9-zk-2025/q2.png',  '第2题 小立方块几何体与四项主视图');
  setImg('math9_zk_25_q4',  'assets/exams/math9-zk-2025/q4.png',  '第4题 四种平面图形对称性辨析');
  setImg('math9_zk_25_q7',  'assets/exams/math9-zk-2025/q7.png',  '第7题 正方形网格格点角比较图');
  setImg('math9_zk_25_q9',  'assets/exams/math9-zk-2025/q9.png',  '第9题 三角形角平分线与垂直平分线尺规作图');
  setImg('math9_zk_25_q13', 'assets/exams/math9-zk-2025/q13.png', '第13题 正六边形与平行线导角图');
  setImg('math9_zk_25_q14', 'assets/exams/math9-zk-2025/q14.png', '第14题 甲乙相向骑行s-t函数图象');
  setImg('math9_zk_25_q15', 'assets/exams/math9-zk-2025/q15.png', '第15题 正方形纸片折叠十字架模型图');
  setImg('math9_zk_25_q18', 'assets/exams/math9-zk-2025/q18.png', '第18题 平行四边形证明原图');
  setImg('math9_zk_25_q19', 'assets/exams/math9-zk-2025/q19.png', '第19题 水上乐园双滑梯解直角三角形示意图');
  setImg('math9_zk_25_q20', 'assets/exams/math9-zk-2025/q20.png', '第20题 圆直径切线证明与计算图');
  setImg('math9_zk_25_q21', 'assets/exams/math9-zk-2025/q21.png', '第21题 八年级体育测试成绩统计表与扇形图');
  setImg('math9_zk_25_q23', 'assets/exams/math9-zk-2025/q23.png', '第23题 一次函数与反比例函数图1-图2');
  setImg('math9_zk_25_q24', 'assets/exams/math9-zk-2025/q24.png', '第24题 二次函数平移综合压轴图1-图2');
  setImg('math9_zk_25_q25', 'assets/exams/math9-zk-2025/q25.png', '第25题 旋转手拉手与平行四边形面积最值三联图');

  // === #176 2020年济南市（莱芜地区）中考物理官方真题（3900px高清精修+矢量气象卡15图） ===
  setImg('phy_zk_2020_q2',    'assets/exams/phy-zk-2020/q2.png',    '第2题 2020年6月21日济南日食实拍图');
  setImg('phy_zk_2020_q4',    'assets/exams/phy-zk-2020/q4.png',    '第4题 通电导线在磁场中受力实验装置图');
  setImg('phy_zk_2020_q5',    'assets/exams/phy-zk-2020/q5.png',    '第5题 商场微波炉省电与跳闸争论情境图');
  setImg('phy_zk_2020_q6',    'assets/exams/phy-zk-2020/q6.png',    '第6题 四夹子衣架与四种晾毛巾平衡示意图');
  setImg('phy_zk_2020_q7',    'assets/exams/phy-zk-2020/q7.png',    '第7题 济南与青岛24小时气象温差对比表（矢量重绘）');
  setImg('phy_zk_2020_q8',    'assets/exams/phy-zk-2020/q8.png',    '第8题 公交车急刹车仪表板水杯惯性图');
  setImg('phy_zk_2020_q9',    'assets/exams/phy-zk-2020/q9.png',    '第9题 家庭电路插排过载甲乙丙丁示意图');
  setImg('phy_zk_2020_q12',   'assets/exams/phy-zk-2020/q12.png',   '第12题 甲乙丙丁四幅经典物理实验现象图');
  setImg('phy_zk_2020_q14',   'assets/exams/phy-zk-2020/q14.png',   '第14题 长征三号乙运载火箭发射北斗卫星实拍图');
  setImg('phy_zk_2020_q16_2', 'assets/exams/phy-zk-2020/q16_2.png', '第16(2)题 莱芜八大景苍峡雷鸣瀑布实景图');
  setImg('phy_zk_2020_q16_4', 'assets/exams/phy-zk-2020/q16_4.png', '第16(4)题 弹性小球地面弹跳频闪照片');
  setImg('phy_zk_2020_q17_1', 'assets/exams/phy-zk-2020/q17_1.png', '第17(1)题 滑冰运动员重力作图原图');
  setImg('phy_zk_2020_q19',   'assets/exams/phy-zk-2020/q19.png',   '第19题 R1与R2串联欧姆定律电路图');
  setImg('phy_zk_2020_q20_2', 'assets/exams/phy-zk-2020/q20_2.png', '第20(2)题 弹簧测力计验证浮力甲乙丙三图');
  setImg('phy_zk_2020_q21',   'assets/exams/phy-zk-2020/q21.png',   '第21题 探究电流与电压关系实物电路图');
  // === #177 2026年11月济南市历城区八年级（上）期中数学真题卷（4800px纯白矢量级原卷15图） ===
  setImg('math8a_lc_mid26_q2',  'assets/exams/math8a-licheng-mid-2026/q2.png',  '第2题 正方形网格“少年强”坐标系图');
  setImg('math8a_lc_mid26_q6',  'assets/exams/math8a-licheng-mid-2026/q6.png',  '第6题 一次函数图象A-D四选一图');
  setImg('math8a_lc_mid26_q7',  'assets/exams/math8a-licheng-mid-2026/q7.png',  '第7题 二元一次方程组部分解表一表二');
  setImg('math8a_lc_mid26_q8',  'assets/exams/math8a-licheng-mid-2026/q8.png',  '第8题 长方形墙砖粘贴示意图');
  setImg('math8a_lc_mid26_q9',  'assets/exams/math8a-licheng-mid-2026/q9.png',  '第9题 甲乙跑步距离-时间函数图象A-D');
  setImg('math8a_lc_mid26_q10', 'assets/exams/math8a-licheng-mid-2026/q10.png', '第10题 三直线y1、y2、y3最小值图象');
  setImg('math8a_lc_mid26_q13', 'assets/exams/math8a-licheng-mid-2026/q13.png', '第13题 直线l1与l2相交于点A(-1,3)');
  setImg('math8a_lc_mid26_q14', 'assets/exams/math8a-licheng-mid-2026/q14.png', '第14题 科普读物印刷数量与投入成本表');
  setImg('math8a_lc_mid26_q15', 'assets/exams/math8a-licheng-mid-2026/q15.png', '第15题 正方形纸片折叠几何原图');
  setImg('math8a_lc_mid26_q18', 'assets/exams/math8a-licheng-mid-2026/q18.png', '第18题 平面直角坐标系网格△ABC原图');
  setImg('math8a_lc_mid26_q19', 'assets/exams/math8a-licheng-mid-2026/q19.png', '第19题 住宅小区空地凹四边形ABCD图');
  setImg('math8a_lc_mid26_q20', 'assets/exams/math8a-licheng-mid-2026/q20.png', '第20题 A、B型号飞盘进价与售价表');
  setImg('math8a_lc_mid26_q21', 'assets/exams/math8a-licheng-mid-2026/q21.png', '第21题 半程马拉松人机大战图1与s-t图2');
  setImg('math8a_lc_mid26_q22', 'assets/exams/math8a-licheng-mid-2026/q22.png', '第22题 勾股定理证明与三应用场景图1-图4');
  setImg('math8a_lc_mid26_q24', 'assets/exams/math8a-licheng-mid-2026/q24.png', '第24题 一次函数与等边三角形手拉手图1-图2');
  // === #178 2026年11月济南市天桥区八年级（上）期中数学真题卷（纯矢量抗锯齿极简体积10图，总计0.5MB） ===
  setImg('math8a_tq_mid26_q3',  'assets/exams/math8a-tianqiao-mid-2026/q3.png',  '第3题 褐马鸡网格坐标系示意图');
  setImg('math8a_tq_mid26_q8',  'assets/exams/math8a-tianqiao-mid-2026/q8.png',  '第8题 直线y1与y2同坐标系A-D四选一矢量图');
  setImg('math8a_tq_mid26_q9',  'assets/exams/math8a-tianqiao-mid-2026/q9.png',  '第9题 一次函数垂直射线AP与三角形全等矢量图');
  setImg('math8a_tq_mid26_q10', 'assets/exams/math8a-tianqiao-mid-2026/q10.png', '第10题 甲乙行程图①与路程差图②矢量图');
  setImg('math8a_tq_mid26_q15', 'assets/exams/math8a-tianqiao-mid-2026/q15.png', '第15题 直角三角形沿x轴无滑动滚转矢量图');
  setImg('math8a_tq_mid26_q18', 'assets/exams/math8a-tianqiao-mid-2026/q18.png', '第18题 勾股定理风筝场景应用示意图');
  setImg('math8a_tq_mid26_q19', 'assets/exams/math8a-tianqiao-mid-2026/q19.png', '第19题 平面直角坐标系网格△ABC对称原图');
  setImg('math8a_tq_mid26_q21', 'assets/exams/math8a-tianqiao-mid-2026/q21.png', '第21题 甲乙离开A地距离-时间双线矢量图');
  setImg('math8a_tq_mid26_q23', 'assets/exams/math8a-tianqiao-mid-2026/q23.png', '第23题 一次函数旋转90°、45°与等腰直角图1-图3矢量图');
  setImg('math8a_tq_mid26_q24', 'assets/exams/math8a-tianqiao-mid-2026/q24.png', '第24题 数形结合建模与造桥选址图1-图3矢量图');
  // === #179 2024年济南市中考数学官方真题（15幅印刷级纯矢量极简超清图，总计0.44MB） ===
  setImg('math9_zk_24_q2',  'assets/exams/math9-zk-2024/q2.png',  '第2题 山东博物馆蛋壳黑陶高柄杯三视图原图');
  setImg('math9_zk_24_q5',  'assets/exams/math9-zk-2024/q5.png',  '第5题 全等三角形△ABC≌△DEC导角图');
  setImg('math9_zk_24_q9',  'assets/exams/math9-zk-2024/q9.png',  '第9题 正方形尺规作图构造等边三角形与15°角');
  setImg('math9_zk_24_q10', 'assets/exams/math9-zk-2024/q10.png', '第10题 等边三角形动点P与DP²函数图象图1-图2');
  setImg('math9_zk_24_q12', 'assets/exams/math9-zk-2024/q12.png', '第12题 四等分红白转盘概率图');
  setImg('math9_zk_24_q13', 'assets/exams/math9-zk-2024/q13.png', '第13题 平行线与等腰直角三角形导角图');
  setImg('math9_zk_24_q14', 'assets/exams/math9-zk-2024/q14.png', '第14题 A、B两款新能源汽车剩余电量函数图象');
  setImg('math9_zk_24_q15', 'assets/exams/math9-zk-2024/q15.png', '第15题 矩形纸片翻折求DF压轴几何图');
  setImg('math9_zk_24_q18', 'assets/exams/math9-zk-2024/q18.png', '第18题 菱形双高证明AF=CE原图');
  setImg('math9_zk_24_q19', 'assets/exams/math9-zk-2024/q19.png', '第19题 轻轨高架站综合实践示意图');
  setImg('math9_zk_24_q20', 'assets/exams/math9-zk-2024/q20.png', '第20题 圆双直径与切线证明计算原图');
  setImg('math9_zk_24_q21', 'assets/exams/math9-zk-2024/q21.png', '第21题 八年级安全知识竞赛频数直方图与扇形统计图');
  setImg('math9_zk_24_q23', 'assets/exams/math9-zk-2024/q23.png', '第23题 反比例函数与正比例函数旋转图1-图2');
  setImg('math9_zk_24_q24', 'assets/exams/math9-zk-2024/q24.png', '第24题 双抛物线平行四边形与面积最值图1-图2');
  setImg('math9_zk_24_q25', 'assets/exams/math9-zk-2024/q25.png', '第25题 相似拓展探究与圆反演定积压轴图1-图3');
  // === #180 2026年6月济南市天桥区八年级（下）期末数学真题卷（11幅印刷级纯矢量极简超清图，总计0.28MB） ===
  setImg('math8b_tq_fin26_q1',  'assets/exams/math8b-tianqiao-fin-2026/q1.png',  '第1题 志愿服务标志中心对称图形A-D四选一');
  setImg('math8b_tq_fin26_q8',  'assets/exams/math8b-tianqiao-fin-2026/q8.png',  '第8题 两一次函数交于(3,-2)解不等式图');
  setImg('math8b_tq_fin26_q9',  'assets/exams/math8b-tianqiao-fin-2026/q9.png',  '第9题 正方形对角线垂直模型求AF原图');
  setImg('math8b_tq_fin26_q10', 'assets/exams/math8b-tianqiao-fin-2026/q10.png', '第10题 等边三角形旋转90°瓜豆最值原图');
  setImg('math8b_tq_fin26_q14', 'assets/exams/math8b-tianqiao-fin-2026/q14.png', '第14题 矩形内动点到对角线距离之和原图');
  setImg('math8b_tq_fin26_q15', 'assets/exams/math8b-tianqiao-fin-2026/q15.png', '第15题 120°菱形折叠求CF原图');
  setImg('math8b_tq_fin26_q19', 'assets/exams/math8b-tianqiao-fin-2026/q19.png', '第19题 平行四边形对角线全等证明原图');
  setImg('math8b_tq_fin26_q20', 'assets/exams/math8b-tianqiao-fin-2026/q20.png', '第20题 平面直角坐标系网格△ABC平移与旋转');
  setImg('math8b_tq_fin26_q21', 'assets/exams/math8b-tianqiao-fin-2026/q21.png', '第21题 矩形双动点P、Q运动构成矩形与菱形');
  setImg('math8b_tq_fin26_q24', 'assets/exams/math8b-tianqiao-fin-2026/q24.png', '第24题 一次函数45°构造与平行四边形综合图');
  setImg('math8b_tq_fin26_q25', 'assets/exams/math8b-tianqiao-fin-2026/q25.png', '第25题 中位线与旋转手拉手最值压轴图1-图3');
  // === #181 2026年1月济南市历城区八年级（上）期末数学真题卷（15幅印刷级纯矢量极简超清图，总计0.39MB） ===
  setImg('math8a_lc_fin26_q2',  'assets/exams/math8a-licheng-fin-2026/q2.png',  '第2题 轴对称与中心对称图形辨析（A-D四选一）');
  setImg('math8a_lc_fin26_q3',  'assets/exams/math8a-licheng-fin-2026/q3.png',  '第3题 平行线 m∥n 与 ∠1、∠2、∠3 角度关系');
  setImg('math8a_lc_fin26_q4',  'assets/exams/math8a-licheng-fin-2026/q4.png',  '第4题 4×4 单位网格格点三角形 △ABC');
  setImg('math8a_lc_fin26_q5',  'assets/exams/math8a-licheng-fin-2026/q5.png',  '第5题 函数 y=x+a 与 y=ax 共图辨析（A-D）');
  setImg('math8a_lc_fin26_q7',  'assets/exams/math8a-licheng-fin-2026/q7.png',  '第7题 AB、AC 垂直平分线与 ∠DAE');
  setImg('math8a_lc_fin26_q9',  'assets/exams/math8a-licheng-fin-2026/q9.png',  '第9题 圆锥、圆柱、球三组天平平衡图');
  setImg('math8a_lc_fin26_q10', 'assets/exams/math8a-licheng-fin-2026/q10.png', '第10题 一次函数 y₁=ax+b 与 y₂=cx+d 图象');
  setImg('math8a_lc_fin26_q12', 'assets/exams/math8a-licheng-fin-2026/q12.png', '第12题 △ABC 沿射线 BC 平移至 △A₁B₁C₁');
  setImg('math8a_lc_fin26_q14', 'assets/exams/math8a-licheng-fin-2026/q14.png', '第14题 12个整数数据的箱线图（5, 6.5, 7.5, 10, 13）');
  setImg('math8a_lc_fin26_q15', 'assets/exams/math8a-licheng-fin-2026/q15.png', '第15题 ∠MON=30° 垂线画弧递推规律图');
  setImg('math8a_lc_fin26_q19', 'assets/exams/math8a-licheng-fin-2026/q19.png', '第19题 平行线判定与角平分线倒角图');
  setImg('math8a_lc_fin26_q20', 'assets/exams/math8a-licheng-fin-2026/q20.png', '第20题 平面直角坐标系网格与 △ABC');
  setImg('math8a_lc_fin26_q21', 'assets/exams/math8a-licheng-fin-2026/q21.png', '第21题 体育模拟测试成绩扇形图、条形图与分析表');
  setImg('math8a_lc_fin26_q24', 'assets/exams/math8a-licheng-fin-2026/q24.png', '第24题 一次函数动点铅垂线与等角综合图');
  setImg('math8a_lc_fin26_q25', 'assets/exams/math8a-licheng-fin-2026/q25.png', '第25题 等边三角形手拉手 60° 旋转综合（图1与图2）');
  // === #182 2025年11月济南市槐荫区八年级（上）期中数学真题卷（17幅印刷级纯矢量极简超清图，总计0.38MB） ===
  setImg('math8a_hy_mid25_q2',  'assets/exams/math8a-huaiyin-mid-2025/q2.png',  '第2题 函数概念图象辨析（A-D四选一）');
  setImg('math8a_hy_mid25_q3',  'assets/exams/math8a-huaiyin-mid-2025/q3.png',  '第3题 平面直角坐标系第二象限笑脸坐标');
  setImg('math8a_hy_mid25_q7',  'assets/exams/math8a-huaiyin-mid-2025/q7.png',  '第7题 12个数据的箱线图（3, 4, 10.5, 15, 18）');
  setImg('math8a_hy_mid25_q8',  'assets/exams/math8a-huaiyin-mid-2025/q8.png',  '第8题 直线 y=kx+b 与 y=bx 共图辨析（A-D）');
  setImg('math8a_hy_mid25_q9',  'assets/exams/math8a-huaiyin-mid-2025/q9.png',  '第9题 圆柱形玻璃杯外壁A到内壁B最短路径');
  setImg('math8a_hy_mid25_q10', 'assets/exams/math8a-huaiyin-mid-2025/q10.png', '第10题 一次函数 y₁=ax+b 与 y₂=cx+d 图象');
  setImg('math8a_hy_mid25_q14', 'assets/exams/math8a-huaiyin-mid-2025/q14.png', '第14题 一次函数交点 P(m, 1) 与二元一次方程组');
  setImg('math8a_hy_mid25_q16', 'assets/exams/math8a-huaiyin-mid-2025/q16.png', '第16题 Rt△ABC 中 AF=CE 求 AE+BF 最小值');
  setImg('math8a_hy_mid25_q18', 'assets/exams/math8a-huaiyin-mid-2025/q18.png', '第18题 《九章算术》折竹抵地示意图');
  setImg('math8a_hy_mid25_q19', 'assets/exams/math8a-huaiyin-mid-2025/q19.png', '第19题 10×10 网格与格点三角形 △ABC');
  setImg('math8a_hy_mid25_q20', 'assets/exams/math8a-huaiyin-mid-2025/q20.png', '第20题 直线 l 过 A(1,6)、B(-3,-2) 与 △AOB');
  setImg('math8a_hy_mid25_q21', 'assets/exams/math8a-huaiyin-mid-2025/q21.png', '第21题 数轴网格正方形 OBCD 与画弧找 -√5');
  setImg('math8a_hy_mid25_q22', 'assets/exams/math8a-huaiyin-mid-2025/q22.png', '第22题 甲、乙篮板箱线图与技术统计表');
  setImg('math8a_hy_mid25_q23', 'assets/exams/math8a-huaiyin-mid-2025/q23.png', '第23题 赵爽弦图与勾股“双求法”图1-图3');
  setImg('math8a_hy_mid25_q24', 'assets/exams/math8a-huaiyin-mid-2025/q24.png', '第24题 1号厚底水杯与2号水杯及 V₁-h 图象');
  setImg('math8a_hy_mid25_q25', 'assets/exams/math8a-huaiyin-mid-2025/q25.png', '第25题 两点间距离公式探究图1、图2与备用图');
  setImg('math8a_hy_mid25_q26', 'assets/exams/math8a-huaiyin-mid-2025/q26.png', '第26题 一线三垂直与一次函数压轴图1-图4');
  // === #183 2026年4月济南市章丘区初中学业水平考试一模数学真题卷（14幅印刷级纯矢量极简超清图，总计0.41MB） ===
  setImg('math9_zq_ym1_26_q2',  'assets/exams/math9-zhangqiu-ym1-2026/q2.png',  '第2题 倒置斗方杯四棱台与俯视图A-D四选一');
  setImg('math9_zq_ym1_26_q4',  'assets/exams/math9-zhangqiu-ym1-2026/q4.png',  '第4题 二十四节气对称图形辨析（A-D四选一）');
  setImg('math9_zq_ym1_26_q6',  'assets/exams/math9-zhangqiu-ym1-2026/q6.png',  '第6题 实数 a、b 在数轴上的位置');
  setImg('math9_zq_ym1_26_q8',  'assets/exams/math9-zhangqiu-ym1-2026/q8.png',  '第8题 甲骨文“文”“明”“自”“由”四张卡片');
  setImg('math9_zq_ym1_26_q9',  'assets/exams/math9-zhangqiu-ym1-2026/q9.png',  '第9题 矩形 ABCD 角平分线尺规作图与 DF 求 CF');
  setImg('math9_zq_ym1_26_q14', 'assets/exams/math9-zhangqiu-ym1-2026/q14.png', '第14题 甲、乙机器人 100m 跑道 y-t 图象');
  setImg('math9_zq_ym1_26_q15', 'assets/exams/math9-zhangqiu-ym1-2026/q15.png', '第15题 矩形纸片翻折以 BD 为腰的等腰三角形');
  setImg('math9_zq_ym1_26_q18', 'assets/exams/math9-zhangqiu-ym1-2026/q18.png', '第18题 菱形 ABCD 证明 ∠BEF=∠BFE 原图');
  setImg('math9_zq_ym1_26_q19', 'assets/exams/math9-zhangqiu-ym1-2026/q19.png', '第19题 食堂与大树仰角测量示意图');
  setImg('math9_zq_ym1_26_q20', 'assets/exams/math9-zhangqiu-ym1-2026/q20.png', '第20题 圆直径与切线判定求 AE 长原图');
  setImg('math9_zq_ym1_26_q21', 'assets/exams/math9-zhangqiu-ym1-2026/q21.png', '第21题 科学教育时间扇形图与条形统计图');
  setImg('math9_zq_ym1_26_q23', 'assets/exams/math9-zhangqiu-ym1-2026/q23.png', '第23题 反比例函数与一次函数 45° 半直角三角形');
  setImg('math9_zq_ym1_26_q24', 'assets/exams/math9-zhangqiu-ym1-2026/q24.png', '第24题 二次函数面积比与翻折 t 阶融合点图1-图3');
  setImg('math9_zq_ym1_26_q25', 'assets/exams/math9-zhangqiu-ym1-2026/q25.png', '第25题 正方形半角旋转与手拉手相似中位线图1-图3');
  // === #184 2026年1月济南市历城区九年级（上）期末数学真题卷（18幅印刷级纯矢量极简超清图，总计0.44MB） ===
  setImg('math9a_lc_fin26_q1',  'assets/exams/math9a-licheng-fin-2026/q1.png',  '第1题 凹槽立体几何体与左视图A-D四选一');
  setImg('math9a_lc_fin26_q3',  'assets/exams/math9a-licheng-fin-2026/q3.png',  '第3题 相似四边形 ABCD ∽ A′B′C′D′');
  setImg('math9a_lc_fin26_q5',  'assets/exams/math9a-licheng-fin-2026/q5.png',  '第5题 菱形 ABCD 对角线与 OE⊥BC');
  setImg('math9a_lc_fin26_q6',  'assets/exams/math9a-licheng-fin-2026/q6.png',  '第6题 反比例函数 y=k/x (x<0) 与阴影 △ABC');
  setImg('math9a_lc_fin26_q7',  'assets/exams/math9a-licheng-fin-2026/q7.png',  '第7题 《数学之美》特种邮票四枚示意图');
  setImg('math9a_lc_fin26_q8',  'assets/exams/math9a-licheng-fin-2026/q8.png',  '第8题 圆内接正五边形 ABCDE 与 ∠EFC');
  setImg('math9a_lc_fin26_q9',  'assets/exams/math9a-licheng-fin-2026/q9.png',  '第9题 矩形 ABCD 三等分点 E、F 与 tan∠GCF');
  setImg('math9a_lc_fin26_q10', 'assets/exams/math9a-licheng-fin-2026/q10.png', '第10题 抛物线对称轴 x=-1 与 A(-3,0)、顶点 D');
  setImg('math9a_lc_fin26_q13', 'assets/exams/math9a-licheng-fin-2026/q13.png', '第13题 6×4 网格半圆与弓形阴影面积');
  setImg('math9a_lc_fin26_q14', 'assets/exams/math9a-licheng-fin-2026/q14.png', '第14题 双正方形 OACD、ABEF 与反比例函数');
  setImg('math9a_lc_fin26_q15', 'assets/exams/math9a-licheng-fin-2026/q15.png', '第15题 矩形 ABCD 角平分线与 DG=2DE');
  setImg('math9a_lc_fin26_q18', 'assets/exams/math9a-licheng-fin-2026/q18.png', '第18题 现代科学知识测试频数直方图与扇形图');
  setImg('math9a_lc_fin26_q19', 'assets/exams/math9a-licheng-fin-2026/q19.png', '第19题 平行四边形 ABCD 相似证明原图');
  setImg('math9a_lc_fin26_q20', 'assets/exams/math9a-licheng-fin-2026/q20.png', '第20题 无人机双俯角测量两楼距离示意图');
  setImg('math9a_lc_fin26_q21', 'assets/exams/math9a-licheng-fin-2026/q21.png', '第21题 外接圆直径 AE、弧中点 B 与切线 BD');
  setImg('math9a_lc_fin26_q23', 'assets/exams/math9a-licheng-fin-2026/q23.png', '第23题 一次函数与反比例函数交点 A、B、C');
  setImg('math9a_lc_fin26_q24', 'assets/exams/math9a-licheng-fin-2026/q24.png', '第24题 手拉手旋转相似与120°拓展探究图1-图4');
  setImg('math9a_lc_fin26_q25', 'assets/exams/math9a-licheng-fin-2026/q25.png', '第25题 抛物线等面积点 P 与旋转无交点图1-图2');
  // === #185 2026年12月济南高新区第一实验学校九年级（上）数学月考真题卷（阶段性测试三）（18幅印刷级纯矢量极简超清图，总计0.11MB） ===
  setImg('math9a_gx_dec26_q1',  'assets/exams/math9a-gx-dec-2026/q1.png',  '第1题 三视图与几何体A-D四选一');
  setImg('math9a_gx_dec26_q5',  'assets/exams/math9a-gx-dec-2026/q5.png',  '第5题 倾斜30°矩形水杯截面与最大水深');
  setImg('math9a_gx_dec26_q7',  'assets/exams/math9a-gx-dec-2026/q7.png',  '第7题 网格位似三角形 △AOB 与 △COD');
  setImg('math9a_gx_dec26_q8',  'assets/exams/math9a-gx-dec-2026/q8.png',  '第8题 一次与反比例函数推二次函数图象A-D');
  setImg('math9a_gx_dec26_q9',  'assets/exams/math9a-gx-dec-2026/q9.png',  '第9题 △ABC 角平分线与垂直平分线尺规作图');
  setImg('math9a_gx_dec26_q12', 'assets/exams/math9a-gx-dec-2026/q12.png', '第12题 一次函数与反比例函数交于A、B解不等式');
  setImg('math9a_gx_dec26_q13', 'assets/exams/math9a-gx-dec-2026/q13.png', '第13题 面积5矩形推成面积4平行四边形与角α');
  setImg('math9a_gx_dec26_q14', 'assets/exams/math9a-gx-dec-2026/q14.png', '第14题 等边△ABC被矩形DEFG截三等分阴影面积');
  setImg('math9a_gx_dec26_q15', 'assets/exams/math9a-gx-dec-2026/q15.png', '第15题 菱形ABCD对角线BD与中点E连线EF');
  setImg('math9a_gx_dec26_q17', 'assets/exams/math9a-gx-dec-2026/q17.png', '第17题 △ABC中点D与母子相似证明AB=2AD');
  setImg('math9a_gx_dec26_q18', 'assets/exams/math9a-gx-dec-2026/q18.png', '第18题 灯塔P南偏东30°与北偏东45°航海图');
  setImg('math9a_gx_dec26_q19', 'assets/exams/math9a-gx-dec-2026/q19.png', '第19题 机器狗负重重量与最快移动速度数据表');
  setImg('math9a_gx_dec26_q20', 'assets/exams/math9a-gx-dec-2026/q20.png', '第20题 公园塔楼EF与坡度5:12台阶AB仰角测量图');
  setImg('math9a_gx_dec26_q21', 'assets/exams/math9a-gx-dec-2026/q21.png', '第21题 抛物线与矩形组合隧道横截面坐标系图');
  setImg('math9a_gx_dec26_q22', 'assets/exams/math9a-gx-dec-2026/q22.png', '第22题 教室消毒效果三段函数图象ABCD');
  setImg('math9a_gx_dec26_q23', 'assets/exams/math9a-gx-dec-2026/q23.png', '第23题 矩形OABC反比例函数与90°旋转图1-图3');
  setImg('math9a_gx_dec26_q24', 'assets/exams/math9a-gx-dec-2026/q24.png', '第24题 抛物线矩形周长最值与45°定角图1-备用图');
  setImg('math9a_gx_dec26_q25', 'assets/exams/math9a-gx-dec-2026/q25.png', '第25题 正方形与60°矩形手拉手旋转共圆图1-图3');
  // === #174 2026年4月济南市天桥区九年级数学一模真题卷（15幅印刷级纯矢量极简超清图，总计0.11MB） ===
  setImg('math9b_tq_ym1_26_q2',  'assets/exams/math9b-tq-ym1-2026/q2.png',  '第2题 四个几何体主视图四选一');
  setImg('math9b_tq_ym1_26_q4',  'assets/exams/math9b-tq-ym1-2026/q4.png',  '第4题 四幅人工智能图标轴对称与中心对称辨析');
  setImg('math9b_tq_ym1_26_q9',  'assets/exams/math9b-tq-ym1-2026/q9.png',  '第9题 △ABC 角平分线与垂直平分线尺规作图');
  setImg('math9b_tq_ym1_26_q10', 'assets/exams/math9b-tq-ym1-2026/q10.png', '第10题 直线 y1=kx+b 与抛物线 y2=ax^2 交于A、B');
  setImg('math9b_tq_ym1_26_q12', 'assets/exams/math9b-tq-ym1-2026/q12.png', '第12题 3×3 正方形网格飞镖游戏板阴影图');
  setImg('math9b_tq_ym1_26_q13', 'assets/exams/math9b-tq-ym1-2026/q13.png', '第13题 直尺与30°三角尺叠放求∠2');
  setImg('math9b_tq_ym1_26_q14', 'assets/exams/math9b-tq-ym1-2026/q14.png', '第14题 双反比例函数与平行四边形 ABCD');
  setImg('math9b_tq_ym1_26_q15', 'assets/exams/math9b-tq-ym1-2026/q15.png', '第15题 正方形 ABCD 翻折 △CBE 至 △CGE');
  setImg('math9b_tq_ym1_26_q18', 'assets/exams/math9b-tq-ym1-2026/q18.png', '第18题 菱形 ABCD 双垂线 AE、AF 与 EF');
  setImg('math9b_tq_ym1_26_q19', 'assets/exams/math9b-tq-ym1-2026/q19.png', '第19题 实物展示台与旋转投影宽度示意图图1-图3');
  setImg('math9b_tq_ym1_26_q20', 'assets/exams/math9b-tq-ym1-2026/q20.png', '第20题 Rt△ABC 与直径 BD 圆切线 CE');
  setImg('math9b_tq_ym1_26_q21', 'assets/exams/math9b-tq-ym1-2026/q21.png', '第21题 星星人与拉布布得分统计表与扇形统计图');
  setImg('math9b_tq_ym1_26_q23', 'assets/exams/math9b-tq-ym1-2026/q23.png', '第23题 新定义正旋点与直线、双曲线、抛物线图1-图3');
  setImg('math9b_tq_ym1_26_q24', 'assets/exams/math9b-tq-ym1-2026/q24.png', '第24题 抛物线 y=ax^2-2x+c 原图与备用图1-2');
  setImg('math9b_tq_ym1_26_q25', 'assets/exams/math9b-tq-ym1-2026/q25.png', '第25题 ∠BAC=60° 逆时针旋转60°手拉手探究图1-图4');

  // === 2026年6月济南市市中区八年级（下）期末数学真题卷（13幅纯矢量超清图，0.06MB） ===
  setImg('math8b_sz_fin26_q1',  'assets/exams/math8b-sz-fin-2026/q1.png',  '第1题 两个全等直角三角板拼合图形A-D中心对称辨析');
  setImg('math8b_sz_fin26_q4',  'assets/exams/math8b-sz-fin-2026/q4.png',  '第4题 平行四边形ABCD延长BC至E与外角∠1');
  setImg('math8b_sz_fin26_q6',  'assets/exams/math8b-sz-fin-2026/q6.png',  '第6题 长宽分别为a、b的长方形示意图');
  setImg('math8b_sz_fin26_q8',  'assets/exams/math8b-sz-fin-2026/q8.png',  '第8题 60°菱形ABCD动点P与中位线EF');
  setImg('math8b_sz_fin26_q9',  'assets/exams/math8b-sz-fin-2026/q9.png',  '第9题 Rt△ABC绕点B顺时针旋转A′C′过点C');
  setImg('math8b_sz_fin26_q12', 'assets/exams/math8b-sz-fin-2026/q12.png', '第12题 平行四边形ABCD过对角线交点分割阴影面积');
  setImg('math8b_sz_fin26_q14', 'assets/exams/math8b-sz-fin-2026/q14.png', '第14题 平行河岸l1、l2造桥选址PQ最短路程');
  setImg('math8b_sz_fin26_q15', 'assets/exams/math8b-sz-fin-2026/q15.png', '第15题 正方形ABCD沿AE翻折B至B′构成等腰△B′CD');
  setImg('math8b_sz_fin26_q17', 'assets/exams/math8b-sz-fin-2026/q17.png', '第17题 菱形ABCD边AB、BC中点E、F证明DE=DF');
  setImg('math8b_sz_fin26_q20', 'assets/exams/math8b-sz-fin-2026/q20.png', '第20题 平面直角坐标系网格△ABO平移与中心对称');
  setImg('math8b_sz_fin26_q22', 'assets/exams/math8b-sz-fin-2026/q22.png', '第22题 靠墙围矩形表演区（含出口、入口）示意图');
  setImg('math8b_sz_fin26_q24', 'assets/exams/math8b-sz-fin-2026/q24.png', '第24题 动点平行四边形CPDQ分面积与定值△AMN（图1-图2）');
  setImg('math8b_sz_fin26_q25', 'assets/exams/math8b-sz-fin-2026/q25.png', '第25题 全等矩形ABCG与CDEF逆时针旋转中点探究（图1-图3）');

  // === 2026年1月济南市高新区九年级（上）期末数学真题卷（20幅纯矢量超清图，0.10MB） ===
  setImg('math9a_gx_fin26_q1',  'assets/exams/math9a-gx-fin-2026/q1.png',  '第1题 小明和小颖在同一盏路灯下影子合理性辨析（A-D）');
  setImg('math9a_gx_fin26_q4',  'assets/exams/math9a-gx-fin-2026/q4.png',  '第4题 Rt△ABC（∠C=90°，AB=5，BC=3）求sinA');
  setImg('math9a_gx_fin26_q5',  'assets/exams/math9a-gx-fin-2026/q5.png',  '第5题 圆内接四边形ABCD与∠C=110°求∠A');
  setImg('math9a_gx_fin26_q7',  'assets/exams/math9a-gx-fin-2026/q7.png',  '第7题 相似三角形△OAB∽△OCD（OA:OC=3:2）');
  setImg('math9a_gx_fin26_q8',  'assets/exams/math9a-gx-fin-2026/q8.png',  '第8题 正方体展开图置于直角三角形纸片ABC求tanB');
  setImg('math9a_gx_fin26_q9',  'assets/exams/math9a-gx-fin-2026/q9.png',  '第9题 Rt△ABC绕点A逆时针旋转30°扇形阴影面积');
  setImg('math9a_gx_fin26_q10', 'assets/exams/math9a-gx-fin-2026/q10.png', '第10题 二次函数y=ax²+bx+c对称轴x=1/3多结论辨析');
  setImg('math9a_gx_fin26_q12', 'assets/exams/math9a-gx-fin-2026/q12.png', '第12题 △ABC边上点D、E判定△ABC∽△AED条件');
  setImg('math9a_gx_fin26_q13', 'assets/exams/math9a-gx-fin-2026/q13.png', '第13题 坡度i=1:√3山坡植树求相邻水平距离AC');
  setImg('math9a_gx_fin26_q14', 'assets/exams/math9a-gx-fin-2026/q14.png', '第14题 掷实心球运动示意图与抛物线轨迹图1-图2');
  setImg('math9a_gx_fin26_q15', 'assets/exams/math9a-gx-fin-2026/q15.png', '第15题 反比例函数第二象限点P、PA=PB与△APC');
  setImg('math9a_gx_fin26_q17', 'assets/exams/math9a-gx-fin-2026/q17.png', '第17题 △ABC中DE∥BC求底边BC长');
  setImg('math9a_gx_fin26_q18', 'assets/exams/math9a-gx-fin-2026/q18.png', '第18题 单孔抛物线形拱桥示意图与坐标系建模');
  setImg('math9a_gx_fin26_q19', 'assets/exams/math9a-gx-fin-2026/q19.png', '第19题 平面镜光的反射测量教学楼高度示意图');
  setImg('math9a_gx_fin26_q20', 'assets/exams/math9a-gx-fin-2026/q20.png', '第20题 机器狗负重与最快移动速度数据表及示意图');
  setImg('math9a_gx_fin26_q21', 'assets/exams/math9a-gx-fin-2026/q21.png', '第21题 ⊙O直径AB、内接△ABC与切线CD证明图');
  setImg('math9a_gx_fin26_q22', 'assets/exams/math9a-gx-fin-2026/q22.png', '第22题 书架8个档案盒摆放设计图1与截面图2');
  setImg('math9a_gx_fin26_q23', 'assets/exams/math9a-gx-fin-2026/q23.png', '第23题 一次函数与反比例函数交点A、B及△AOP');
  setImg('math9a_gx_fin26_q24', 'assets/exams/math9a-gx-fin-2026/q24.png', '第24题 Rt△ABC中位线△EDC旋转探究图1-图2-备用图');
  setImg('math9a_gx_fin26_q25', 'assets/exams/math9a-gx-fin-2026/q25.png', '第25题 抛物线y=x²+4x+2综合探究图与备用图');

  // === 2026年5月济南市市中区九年级数学二模真题卷（15幅纯矢量超清图，0.09MB） ===
  setImg('math9b_sz_ym2_26_q2',  'assets/exams/math9b-sz-ym2-2026/q2.png',  '第2题 几何体视图与图形辨析');
  setImg('math9b_sz_ym2_26_q4',  'assets/exams/math9b-sz-ym2-2026/q4.png',  '第4题 几何图形角度计算示意图');
  setImg('math9b_sz_ym2_26_q6',  'assets/exams/math9b-sz-ym2-2026/q6.png',  '第6题 数轴与不等式解集示意图');
  setImg('math9b_sz_ym2_26_q7',  'assets/exams/math9b-sz-ym2-2026/q7.png',  '第7题 几何性质示意图');
  setImg('math9b_sz_ym2_26_q9',  'assets/exams/math9b-sz-ym2-2026/q9.png',  '第9题 几何综合结论辨析示意图');
  setImg('math9b_sz_ym2_26_q13', 'assets/exams/math9b-sz-ym2-2026/q13.png', '第13题 直尺与三角板平行线角度示意图');
  setImg('math9b_sz_ym2_26_q14', 'assets/exams/math9b-sz-ym2-2026/q14.png', '第14题 一次函数图像综合比较示意图');
  setImg('math9b_sz_ym2_26_q15', 'assets/exams/math9b-sz-ym2-2026/q15.png', '第15题 相似三角形几何填空压轴图');
  setImg('math9b_sz_ym2_26_q18', 'assets/exams/math9b-sz-ym2-2026/q18.png', '第18题 全等三角形证明示意图');
  setImg('math9b_sz_ym2_26_q19', 'assets/exams/math9b-sz-ym2-2026/q19.png', '第19题 解直角三角形实际测量示意图');
  setImg('math9b_sz_ym2_26_q20', 'assets/exams/math9b-sz-ym2-2026/q20.png', '第20题 圆的切线证明与三角函数计算图');
  setImg('math9b_sz_ym2_26_q21', 'assets/exams/math9b-sz-ym2-2026/q21.png', '第21题 频数分布直方图与扇形统计图');
  setImg('math9b_sz_ym2_26_q23', 'assets/exams/math9b-sz-ym2-2026/q23.png', '第23题 反比例函数与一次函数综合探究图');
  setImg('math9b_sz_ym2_26_q24', 'assets/exams/math9b-sz-ym2-2026/q24.png', '第24题 二次函数综合探究原图与备用图');
  setImg('math9b_sz_ym2_26_q25', 'assets/exams/math9b-sz-ym2-2026/q25.png', '第25题 几何旋转相似压轴探究图1-图3');

  // === 2026年11月济南市历下区八年级（上）期中数学真题卷（10幅纯矢量超清图，0.05MB） ===
  setImg('math8a_lx_mid_26_q5',  'assets/exams/math8a-lx-mid-2026/q5.png',  '第5题 一次函数 y=kx-6 (k<0) 图象四选一 A-D');
  setImg('math8a_lx_mid_26_q7',  'assets/exams/math8a-lx-mid-2026/q7.png',  '第7题 一次函数对应数值表（查找算错的函数值）');
  setImg('math8a_lx_mid_26_q8',  'assets/exams/math8a-lx-mid-2026/q8.png',  '第8题 快递公司堆叠货箱与垫板高度示意图（80cm、30cm）');
  setImg('math8a_lx_mid_26_q14', 'assets/exams/math8a-lx-mid-2026/q14.png', '第14题 济南景区甲电动车与乙公交 s-t 追及函数图象');
  setImg('math8a_lx_mid_26_q15', 'assets/exams/math8a-lx-mid-2026/q15.png', '第15题 直线 AB: y=-x+5 与直线 BC 坐标系图');
  setImg('math8a_lx_mid_26_q17', 'assets/exams/math8a-lx-mid-2026/q17.png', '第17题 10×8 校园平面网格示意图（食堂、实验楼、图书馆、旗杆、大门）');
  setImg('math8a_lx_mid_26_q18', 'assets/exams/math8a-lx-mid-2026/q18.png', '第18题 平面直角坐标系虚线网格与 △ABC');
  setImg('math8a_lx_mid_26_q23', 'assets/exams/math8a-lx-mid-2026/q23.png', '第23题 直线 l1 与 l2 交于点 P(3,3) 坐标系图');
  setImg('math8a_lx_mid_26_q24', 'assets/exams/math8a-lx-mid-2026/q24.png', '第24题 圆柱形水箱注水流程示意图（65cm、26cm、35cm、34cm、61cm）');
  setImg('math8a_lx_mid_26_q25', 'assets/exams/math8a-lx-mid-2026/q25.png', '第25题 直线 l1 与 l2 交于点 E(a,4) 对称探究图1与图2');

  // === 2026年1月济南市高新区八年级（上）期末数学真题卷（16幅纯矢量超清图，0.08MB） ===
  setImg('math8a_gx_fin26_q5',  'assets/exams/math8a-gx-fin-2026/q5.png',  '第5题数轴不等式组解集图');
  setImg('math8a_gx_fin26_q6',  'assets/exams/math8a-gx-fin-2026/q6.png',  '第6题垂直平分线几何图');
  setImg('math8a_gx_fin26_q7',  'assets/exams/math8a-gx-fin-2026/q7.png',  '第7题两一次函数交点坐标图');
  setImg('math8a_gx_fin26_q9',  'assets/exams/math8a-gx-fin-2026/q9.png',  '第9题等边三角形定值几何图');
  setImg('math8a_gx_fin26_q12', 'assets/exams/math8a-gx-fin-2026/q12.png', '第12题三平行线与直角三角板图');
  setImg('math8a_gx_fin26_q13', 'assets/exams/math8a-gx-fin-2026/q13.png', '第13题两班竞赛成绩箱线图');
  setImg('math8a_gx_fin26_q14', 'assets/exams/math8a-gx-fin-2026/q14.png', '第14题长方形白纸粘合示意图');
  setImg('math8a_gx_fin26_q15', 'assets/exams/math8a-gx-fin-2026/q15.png', '第15题一次函数与角平分线坐标图');
  setImg('math8a_gx_fin26_q18', 'assets/exams/math8a-gx-fin-2026/q18.png', '第18题平面直角坐标系网格作图');
  setImg('math8a_gx_fin26_q19', 'assets/exams/math8a-gx-fin-2026/q19.png', '第19题平行线判定与性质证明图');
  setImg('math8a_gx_fin26_q20', 'assets/exams/math8a-gx-fin-2026/q20.png', '第20题等腰三角形中线与高几何图');
  setImg('math8a_gx_fin26_q21', 'assets/exams/math8a-gx-fin-2026/q21.png', '第21题乌鸦喝水大小球水位实验图');
  setImg('math8a_gx_fin26_q22', 'assets/exams/math8a-gx-fin-2026/q22.png', '第22题双运动员射击散点图与四分位数表');
  setImg('math8a_gx_fin26_q23', 'assets/exams/math8a-gx-fin-2026/q23.png', '第23题长方体容器铁块注水函数图');
  setImg('math8a_gx_fin26_q24', 'assets/exams/math8a-gx-fin-2026/q24.png', '第24题等腰三角形推理流程图与分类图');
  setImg('math8a_gx_fin26_q25', 'assets/exams/math8a-gx-fin-2026/q25.png', '第25题一次函数动点与等积坐标图');

  // === 2026年1月济南市市中区九年级（上）期末物理真题卷（23幅超清无水印灰度图，0.89MB） ===
  setImg('phy9a_sz_fin26_q2',      'assets/exams/phy9a-sz-fin-2026/q2.png',      '第2题 2025年九三阅兵轰油-6加油机与歼-10战机编队');
  setImg('phy9a_sz_fin26_q3',      'assets/exams/phy9a-sz-fin-2026/q3.png',      '第3题 干旱缺水地区应急取水三步骤示意图');
  setImg('phy9a_sz_fin26_q5',      'assets/exams/phy9a-sz-fin-2026/q5.png',      '第5题 小奇自制的验电器结构图');
  setImg('phy9a_sz_fin26_q6',      'assets/exams/phy9a-sz-fin-2026/q6.png',      '第6题 声呐测江底时间数据表与A-D江底形状四选一');
  setImg('phy9a_sz_fin26_q7',      'assets/exams/phy9a-sz-fin-2026/q7.png',      '第7题 辨别电池正负极A-D四种实物方案');
  setImg('phy9a_sz_fin26_q10',     'assets/exams/phy9a-sz-fin-2026/q10.png',     '第10题 横梁OA应变电阻片R1/R2测力装置图甲与电路图乙');
  setImg('phy9a_sz_fin26_q12',     'assets/exams/phy9a-sz-fin-2026/q12.png',     '第12题 “蒸汽船”模型示意图');
  setImg('phy9a_sz_fin26_q13',     'assets/exams/phy9a-sz-fin-2026/q13.png',     '第13题 太阳能爆闪警示灯实物图');
  setImg('phy9a_sz_fin26_q14',     'assets/exams/phy9a-sz-fin-2026/q14.png',     '第14题 课本四实验甲乙丙丁（海波熔化/压缩引火/串联电流/螺线管磁场）');
  setImg('phy9a_sz_fin26_q15',     'assets/exams/phy9a-sz-fin-2026/q15.png',     '第15题 汽车尾气排放检测电磁继电器电路图');
  setImg('phy9a_sz_fin26_q17',     'assets/exams/phy9a-sz-fin-2026/q17.png',     '第17题 海水（温度高）与沙滩（温度低）示意图');
  setImg('phy9a_sz_fin26_q18',     'assets/exams/phy9a-sz-fin-2026/q18.png',     '第18题 葫芦丝图甲与动圈式扬声器原理图乙');
  setImg('phy9a_sz_fin26_q19',     'assets/exams/phy9a-sz-fin-2026/q19.png',     '第19题 《天工开物》龙骨水车古版画');
  setImg('phy9a_sz_fin26_q20_ans', 'assets/exams/phy9a-sz-fin-2026/q20_ans.png', '第20题 参考作图：三间厕所开关S1、S2、S3与指示灯串联电路');
  setImg('phy9a_sz_fin26_q21',     'assets/exams/phy9a-sz-fin-2026/q21.png',     '第21题 教室两盏照明电灯与控制开关家庭电路作图底图');
  setImg('phy9a_sz_fin26_q21_ans', 'assets/exams/phy9a-sz-fin-2026/q21_ans.png', '第21题 参考作图：单开关控火线与双螺口灯并联安全连线');
  setImg('phy9a_sz_fin26_q22',     'assets/exams/phy9a-sz-fin-2026/q22.png',     '第22题 济南“骑警”警用摩托车实拍图');
  setImg('phy9a_sz_fin26_q23',     'assets/exams/phy9a-sz-fin-2026/q23.png',     '第23题 单相电度表（62623，220V 20A 50Hz，3000r/kW·h）');
  setImg('phy9a_sz_fin26_q24',     'assets/exams/phy9a-sz-fin-2026/q24.png',     '第24题 小灯泡L1与L2的U-I图像甲及串联乙、并联丙电路图');
  setImg('phy9a_sz_fin26_q25',     'assets/exams/phy9a-sz-fin-2026/q25.png',     '第25题 水沸腾实验装置甲、温度计91℃乙、气泡丙(A/B)与数据表');
  setImg('phy9a_sz_fin26_q26',     'assets/exams/phy9a-sz-fin-2026/q26.png',     '第26题 感应电流探究装置甲、摇绳发电乙、波形丙与实验记录表');
  setImg('phy9a_sz_fin26_q27',     'assets/exams/phy9a-sz-fin-2026/q27.png',     '第27题 制作8Ω定值电阻六联图（甲电路/乙接线/丙实物/丁0.04A/戊替代电路/己10.9Ω电阻箱）');
  setImg('phy9a_sz_fin26_q27_ans', 'assets/exams/phy9a-sz-fin-2026/q27_ans.png', '第27(1)题 参考作图：不交叉完整实物电路连线图');

  // === 2026年6月济南市历城区八年级（下）期末数学真题卷（15幅超清图：Q1精修+14幅纯矢量，0.085MB） ===
  setImg('math8b_lc_fin26_q1',  'assets/exams/math8b-lc-fin-2026/q1.png',  '第1题 汉服传统纹样中心对称辨析 A-D（如意纹、凤纹、龙纹、忍冬纹）');
  setImg('math8b_lc_fin26_q4',  'assets/exams/math8b-lc-fin-2026/q4.png',  '第4题 托盘天平与不等式基本性质示意图（ag、bg、cg）');
  setImg('math8b_lc_fin26_q5',  'assets/exams/math8b-lc-fin-2026/q5.png',  '第5题 直线 l1 与 l2 平面直角坐标系图象交点示意图');
  setImg('math8b_lc_fin26_q6',  'assets/exams/math8b-lc-fin-2026/q6.png',  '第6题 Rt△ABC 绕点 B 逆时针旋转至 △A\'BC\' 示意图');
  setImg('math8b_lc_fin26_q8',  'assets/exams/math8b-lc-fin-2026/q8.png',  '第8题 ▱ABCD 尺规作图构造菱形与高 AM 示意图');
  setImg('math8b_lc_fin26_q9',  'assets/exams/math8b-lc-fin-2026/q9.png',  '第9题 坐标系中 △ABC 与平移 ▱BDEF 示意图');
  setImg('math8b_lc_fin26_q10', 'assets/exams/math8b-lc-fin-2026/q10.png', '第10题 山体灯光秀等腰 △ABC 与 Rt△ADE 重叠 △ADC 示意图');
  setImg('math8b_lc_fin26_q12', 'assets/exams/math8b-lc-fin-2026/q12.png', '第12题 正五边形 ABCDE 内部作等边 △CDP 示意图');
  setImg('math8b_lc_fin26_q13', 'assets/exams/math8b-lc-fin-2026/q13.png', '第13题 Rt△ABC 斜边 AB 垂直平分线 DE 示意图');
  setImg('math8b_lc_fin26_q15', 'assets/exams/math8b-lc-fin-2026/q15.png', '第15题 异侧垂线 CA、DB 与中位线 MN 示意图');
  setImg('math8b_lc_fin26_q18', 'assets/exams/math8b-lc-fin-2026/q18.png', '第18题 菱形 ABCD 内角相等证线段相等示意图');
  setImg('math8b_lc_fin26_q21', 'assets/exams/math8b-lc-fin-2026/q21.png', '第21题 12×12 正方形网格与线段 AB、分点 O 旋转作图');
  setImg('math8b_lc_fin26_q23', 'assets/exams/math8b-lc-fin-2026/q23.png', '第23题 平移转化思想综合探究图1-图4与备用图');
  setImg('math8b_lc_fin26_q24', 'assets/exams/math8b-lc-fin-2026/q24.png', '第24题 赵爽《勾股圆方图注》空心大正方形图解方程图1-图2');
  setImg('math8b_lc_fin26_q25', 'assets/exams/math8b-lc-fin-2026/q25.png', '第25题 坐标系 ▱OABC 翻折 △ODE 与平行四边形探究图1与备用图');

  // === 2026年6月济南市市中区八年级（下）期末物理真题卷（27幅超清无水印灰度图，0.50MB） ===
  setImg('phy8b_sz_fin26_q1',      'assets/exams/phy8b-sz-fin-2026/q1.png',      '第1题图：氘原子的核式结构模型（甲乙丙丁）');
  setImg('phy8b_sz_fin26_q2',      'assets/exams/phy8b-sz-fin-2026/q2.png',      '第2题图：图钉尖、凸棱盲道、铁轨枕木、薄斧头刃四例');
  setImg('phy8b_sz_fin26_q3',      'assets/exams/phy8b-sz-fin-2026/q3.png',      '第3题图：水翼船、宽书包带、活塞抽水机、上窄下宽大坝四例');
  setImg('phy8b_sz_fin26_q4',      'assets/exams/phy8b-sz-fin-2026/q4.png',      '第4题图：成年人将篮球从地上捡起举过头顶实景图');
  setImg('phy8b_sz_fin26_q5',      'assets/exams/phy8b-sz-fin-2026/q5.png',      '第5题图：液压千斤顶原理图与A点三方向施力F1、F2、F3');
  setImg('phy8b_sz_fin26_q6',      'assets/exams/phy8b-sz-fin-2026/q6.png',      '第6题图：小孩从公园滑梯上匀速滑下示意图');
  setImg('phy8b_sz_fin26_q7',      'assets/exams/phy8b-sz-fin-2026/q7.png',      '第7题图：举重运动员挺举发力、上拉、翻站、上挺、站立五状态图');
  setImg('phy8b_sz_fin26_q8',      'assets/exams/phy8b-sz-fin-2026/q8.png',      '第8题图：验证阿基米德原理a、b、c、d四步弹簧测力计实验图');
  setImg('phy8b_sz_fin26_q9',      'assets/exams/phy8b-sz-fin-2026/q9.png',      '第9题图：双吸盘模拟马德堡半球实验示意图');
  setImg('phy8b_sz_fin26_q10',     'assets/exams/phy8b-sz-fin-2026/q10.png',     '第10题图：科技馆最速降线装置实景图甲与直轨道/弧形轨道示意图乙');
  setImg('phy8b_sz_fin26_q11',     'assets/exams/phy8b-sz-fin-2026/q11.png',     '第11题图：蹦床运动O、A、B、C四位置简化示意图');
  setImg('phy8b_sz_fin26_q12',     'assets/exams/phy8b-sz-fin-2026/q12.png',     '第12题图：自行车坐垫与车架结构示意图');
  setImg('phy8b_sz_fin26_q13',     'assets/exams/phy8b-sz-fin-2026/q13.png',     '第13题图：课本插图甲牵引滑轮、乙水注射器、丙漏斗吹球、丁染色鸡蛋');
  setImg('phy8b_sz_fin26_q14',     'assets/exams/phy8b-sz-fin-2026/q14.png',     '第14题图：《天工开物》水磨、造铜、扁担、独轮车四幅经典插图');
  setImg('phy8b_sz_fin26_q15',     'assets/exams/phy8b-sz-fin-2026/q15.png',     '第15题图：同一颗草莓在盐水和清水中等液面静止对比图');
  setImg('phy8b_sz_fin26_q18',     'assets/exams/phy8b-sz-fin-2026/q18.png',     '第18题图：城市火车进站冲上缓坡站台方案设计图');
  setImg('phy8b_sz_fin26_q19',     'assets/exams/phy8b-sz-fin-2026/q19.png',     '第19题图：高速铁路输电线坠砣牵引实景甲与滑轮A、B工作原理图乙');
  setImg('phy8b_sz_fin26_q20',     'assets/exams/phy8b-sz-fin-2026/q20.png',     '第20题图：脚背停球实景甲与简化示意图乙');
  setImg('phy8b_sz_fin26_q20_ans', 'assets/exams/phy8b-sz-fin-2026/q20_ans.png', '第20题官方参考作图：足球对脚背面垂直压力F压示意图');
  setImg('phy8b_sz_fin26_q21',     'assets/exams/phy8b-sz-fin-2026/q21.png',     '第21题图：杠杆式简易起吊机OBA受力作图原图');
  setImg('phy8b_sz_fin26_q21_ans', 'assets/exams/phy8b-sz-fin-2026/q21_ans.png', '第21题官方参考作图：杠杆A端所受竖直向下阻力F2示意图');
  setImg('phy8b_sz_fin26_q22',     'assets/exams/phy8b-sz-fin-2026/q22.png',     '第22题图：轮船船舷吃水载重线放大示意图');
  setImg('phy8b_sz_fin26_q23',     'assets/exams/phy8b-sz-fin-2026/q23.png',     '第23题图：古代劳动人民利用横杆与支架抬起巨木示意图');
  setImg('phy8b_sz_fin26_q24',     'assets/exams/phy8b-sz-fin-2026/q24.png',     '第24题图：扫地机器人甲与牵引力-速度F-v关系图像乙');
  setImg('phy8b_sz_fin26_q25',     'assets/exams/phy8b-sz-fin-2026/q25.png',     '第25题图甲乙丙丁、图戊直玻璃管放大刻度及液体压强实验数据表');
  setImg('phy8b_sz_fin26_q26',     'assets/exams/phy8b-sz-fin-2026/q26.png',     '第26题图1甲至己磁力块浮力实验步骤与图2组合形状示意图');
  setImg('phy8b_sz_fin26_q27',     'assets/exams/phy8b-sz-fin-2026/q27.png',     '第27题图甲乙丙杠杆平衡、图丁圆盘杠杆及三次实验数据表');

  // === 2026年1月济南市高新区九年级（上）期末物理真题卷（24幅超清无水印灰度图，0.36MB） ===
  setImg('phy9a_gx_fin26_q1',      'assets/exams/phy9a-gx-fin-2026/q1.png',      '第1题 常见用电器电流估测（A手电筒/B电子表/C计算器/D柜式空调）');
  setImg('phy9a_gx_fin26_q2',      'assets/exams/phy9a-gx-fin-2026/q2.png',      '第2题 古人锻造铁器（加热铁、锻打铁器、淬火）示意图');
  setImg('phy9a_gx_fin26_q4',      'assets/exams/phy9a-gx-fin-2026/q4.png',      '第4题 大烧杯中木块上方密闭装水小瓶示意图');
  setImg('phy9a_gx_fin26_q5',      'assets/exams/phy9a-gx-fin-2026/q5.png',      '第5题 小朋友玩滑梯摩擦起电“怒发冲冠”实拍图');
  setImg('phy9a_gx_fin26_q6',      'assets/exams/phy9a-gx-fin-2026/q6.png',      '第6题 双电压表V1/V2串联电路图甲与同偏角表盘(1.7V/8.5V)图乙');
  setImg('phy9a_gx_fin26_q8',      'assets/exams/phy9a-gx-fin-2026/q8.png',      '第8题 风光互补路灯工作时的能量转化流程图');
  setImg('phy9a_gx_fin26_q9',      'assets/exams/phy9a-gx-fin-2026/q9.png',      '第9题 “设计制作调光灯”铅笔芯与曲别针A-D四种电路方案');
  setImg('phy9a_gx_fin26_q10',     'assets/exams/phy9a-gx-fin-2026/q10.png',     '第10题 简易直流电动机（线圈、磁体、小灯泡串联）实验装置图');
  setImg('phy9a_gx_fin26_q12',     'assets/exams/phy9a-gx-fin-2026/q12.png',     '第12题 甲、乙、丙三灯串联与电压表测乙灯实物连接图');
  setImg('phy9a_gx_fin26_q13',     'assets/exams/phy9a-gx-fin-2026/q13.png',     '第13题 干电池导线快速摩擦产生电磁波被收音机接收实验图');
  setImg('phy9a_gx_fin26_q15',     'assets/exams/phy9a-gx-fin-2026/q15.png',     '第15题 家用燃气报警器实物甲、模拟电路乙与R1-浓度关系曲线丙');
  setImg('phy9a_gx_fin26_q16',     'assets/exams/phy9a-gx-fin-2026/q16.png',     '第16题 氯乙烷疗伤喷雾剂喷射实拍图');
  setImg('phy9a_gx_fin26_q19',     'assets/exams/phy9a-gx-fin-2026/q19.png',     '第19题 三灯L1/L2/L3与接线柱A-H实物电路改线图');
  setImg('phy9a_gx_fin26_q20',     'assets/exams/phy9a-gx-fin-2026/q20.png',     '第20题 试卷切割机双手安全互锁电路设计底图');
  setImg('phy9a_gx_fin26_q20_ans', 'assets/exams/phy9a-gx-fin-2026/q20_ans.png', '第20题 参考作图：干路S1、S2串联控制电动机M与警示灯L并联');
  setImg('phy9a_gx_fin26_q21_ans', 'assets/exams/phy9a-gx-fin-2026/q21_ans.png', '第21题 参考作图：S1/S2/S3并联串M与S4串电铃并联电路');
  setImg('phy9a_gx_fin26_q22',     'assets/exams/phy9a-gx-fin-2026/q22.png',     '第22题 烧水前后天然气表示数（1056.115 m³ 与 1056.140 m³）');
  setImg('phy9a_gx_fin26_q23',     'assets/exams/phy9a-gx-fin-2026/q23.png',     '第23题 USB四线功能表、USB插头导线图甲与LED/定值电阻R图乙');
  setImg('phy9a_gx_fin26_q23_ans', 'assets/exams/phy9a-gx-fin-2026/q23_ans.png', '第23(1)题 参考连线：④红线正极→定值电阻R→LED(+)→LED(-)→③黑线负极');
  setImg('phy9a_gx_fin26_q24',     'assets/exams/phy9a-gx-fin-2026/q24.png',     '第24题 三档电热水器简化电路图甲与I-t工作图像乙');
  setImg('phy9a_gx_fin26_q25',     'assets/exams/phy9a-gx-fin-2026/q25.png',     '第25题 客家板鸭晾晒甲、砂石与土壤加热装置乙及温度-时间图像丙');
  setImg('phy9a_gx_fin26_q26',     'assets/exams/phy9a-gx-fin-2026/q26.png',     '第26题 测小灯泡电功率四联图（甲实物/乙2.2V表盘/丙I-U图像/丁S1S2R0电路）');
  setImg('phy9a_gx_fin26_q26_ans', 'assets/exams/phy9a-gx-fin-2026/q26_ans.png', '第26(1)题 标准完整实物连线核验图（含电流表0.6A与电压表3V接线柱标注）');
  setImg('phy9a_gx_fin26_q27',     'assets/exams/phy9a-gx-fin-2026/q27.png',     '第27题 带缺口的环形磁体示意图');

  // === 2026年6月济南市槐荫区八年级（下）期末物理真题卷（25幅超清无水印灰度图，0.24MB） ===
  setImg('phy8b_hy_fin26_q2',      'assets/exams/phy8b-hy-fin-2026/q2.png',      '第2题：针灸毫针针尖示意图');
  setImg('phy8b_hy_fin26_q3',      'assets/exams/phy8b-hy-fin-2026/q3.png',      '第3题：船闸、飞机机翼、拦河大坝与活塞式抽水机原理图');
  setImg('phy8b_hy_fin26_q4',      'assets/exams/phy8b-hy-fin-2026/q4.png',      '第4题：正立在水平桌面上的未装满橙汁密闭杯子');
  setImg('phy8b_hy_fin26_q5',      'assets/exams/phy8b-hy-fin-2026/q5.png',      '第5题：水中沉底的大铁球与漂浮的小塑料球');
  setImg('phy8b_hy_fin26_q6',      'assets/exams/phy8b-hy-fin-2026/q6.png',      '第6题：沉底橡皮泥球（甲）与漂浮碗状橡皮泥（乙）对比图');
  setImg('phy8b_hy_fin26_q8',      'assets/exams/phy8b-hy-fin-2026/q8.png',      '第8题：轻质拔草器四种不同方向施力方式示意图');
  setImg('phy8b_hy_fin26_q9',      'assets/exams/phy8b-hy-fin-2026/q9.png',      '第9题：某处实际地形与等高线图（标注A、B、C、D四点）');
  setImg('phy8b_hy_fin26_q10',     'assets/exams/phy8b-hy-fin-2026/q10.png',     '第10题：反向蹦极实景图与O、C、B、A扣环运动示意图');
  setImg('phy8b_hy_fin26_q11',     'assets/exams/phy8b-hy-fin-2026/q11.png',     '第11题：中学生做引体向上情景示意图');
  setImg('phy8b_hy_fin26_q13',     'assets/exams/phy8b-hy-fin-2026/q13.png',     '第13题：破窗锤、液压千斤顶、自制气压计与自制喷雾器实例图');
  setImg('phy8b_hy_fin26_q14',     'assets/exams/phy8b-hy-fin-2026/q14.png',     '第14题：漂浮筷子上下阻尼振动示意图（甲）与s-t振动图像（乙）');
  setImg('phy8b_hy_fin26_q15',     'assets/exams/phy8b-hy-fin-2026/q15.png',     '第15题：定滑轮（甲）与动滑轮（乙）匀速提升同一钩码装置图');
  setImg('phy8b_hy_fin26_q16',     'assets/exams/phy8b-hy-fin-2026/q16.png',     '第16题：战国青铜汲酒器及方孔/长柄/球形器/圆孔结构简图');
  setImg('phy8b_hy_fin26_q17',     'assets/exams/phy8b-hy-fin-2026/q17.png',     '第17题：小明使用定滑轮简易拉力器锻炼示意图');
  setImg('phy8b_hy_fin26_q18',     'assets/exams/phy8b-hy-fin-2026/q18.png',     '第18题：100mL医用酒精消毒液示意图');
  setImg('phy8b_hy_fin26_q19',     'assets/exams/phy8b-hy-fin-2026/q19.png',     '第19题：小刚用两种不同阻力臂方式挑物行走对比图（a、b）');
  setImg('phy8b_hy_fin26_q20',     'assets/exams/phy8b-hy-fin-2026/q20.png',     '第20题：斜面上静止装水容器中漂浮小球的受力作图题图');
  setImg('phy8b_hy_fin26_q20_ans', 'assets/exams/phy8b-hy-fin-2026/q20_ans.png', '第20题官方参考作图：小球竖直向上浮力F_浮=3N示意图');
  setImg('phy8b_hy_fin26_q21',     'assets/exams/phy8b-hy-fin-2026/q21.png',     '第21题：旋转飞椅实景与简化图');
  setImg('phy8b_hy_fin26_q21_ans', 'assets/exams/phy8b-hy-fin-2026/q21_ans.png', '第21题官方参考作图：飞椅竖直向下重力G示意图');
  setImg('phy8b_hy_fin26_q23',     'assets/exams/phy8b-hy-fin-2026/q23.png',     '第23题：月壤砖实拍（甲）、长方体样品A尺寸图（乙）与凹槽样品砖B（丙）');
  setImg('phy8b_hy_fin26_q24',     'assets/exams/phy8b-hy-fin-2026/q24.png',     '第24题：搬运箱子的机器人测试实景图');
  setImg('phy8b_hy_fin26_q25',     'assets/exams/phy8b-hy-fin-2026/q25.png',     '第25题：橡皮膜A/B形变对比（图1）与U形管压强计探究液体压强及测密度装置（图2）');
  setImg('phy8b_hy_fin26_q26',     'assets/exams/phy8b-hy-fin-2026/q26.png',     '第26题：探究浮力大小影响因素实验步骤图（甲2.8N放大读数及乙丙丁戊）');
  setImg('phy8b_hy_fin26_q27',     'assets/exams/phy8b-hy-fin-2026/q27.png',     '第27题：探究杠杆平衡条件（甲乙丙）与杠杆液体密度计（丁）实验装置图');

  // === 2026年1月济南市槐荫区八年级（上）期末物理真题卷（17幅超清无水印灰度图，0.35MB） ===
  setImg('phy8a_hy_fin26_q1',      'assets/exams/phy8a-hy-fin-2026/phy8a_hy_fin26_q1.png',      '第1题图：神舟二十二号载人飞船与空间站核心舱交会对接实景图');
  setImg('phy8a_hy_fin26_q2',      'assets/exams/phy8a-hy-fin-2026/phy8a_hy_fin26_q2.png',      '第2题图：亚雪公路甲（疏）、乙（密）两种凹凸路面示意图');
  setImg('phy8a_hy_fin26_q4',      'assets/exams/phy8a-hy-fin-2026/phy8a_hy_fin26_q4.png',      '第4题图：液体可变焦镜片Ⅰ/Ⅱ（甲）与近视眼看远处物体成像光路（乙）');
  setImg('phy8a_hy_fin26_q5',      'assets/exams/phy8a-hy-fin-2026/phy8a_hy_fin26_q5.png',      '第5题图：奔腾成年蒙古马实景图');
  setImg('phy8a_hy_fin26_q8',      'assets/exams/phy8a-hy-fin-2026/phy8a_hy_fin26_q8.png',      '第8题图：游泳运动员张展硕静止站立在水平领奖台实景图');
  setImg('phy8a_hy_fin26_q9',      'assets/exams/phy8a-hy-fin-2026/phy8a_hy_fin26_q9.png',      '第9题图：冰壶比赛场景及蹬冰鞋、滑行鞋鞋底结构放大示意图');
  setImg('phy8a_hy_fin26_q10',     'assets/exams/phy8a-hy-fin-2026/phy8a_hy_fin26_q10.png',     '第10题图：平直公路行驶汽车顶上细线悬挂向左偏斜铁球示意图');
  setImg('phy8a_hy_fin26_q11',     'assets/exams/phy8a-hy-fin-2026/phy8a_hy_fin26_q11.png',     '第11题图：A噪声监测设备、B高速隔音墙、C禁鸣喇叭标志、D吸音材料四联图');
  setImg('phy8a_hy_fin26_q12',     'assets/exams/phy8a-hy-fin-2026/phy8a_hy_fin26_q12.png',     '第12题图：航拍四旋翼无人机实景图');
  setImg('phy8a_hy_fin26_q13',     'assets/exams/phy8a-hy-fin-2026/phy8a_hy_fin26_q13.png',     '第13题图：踢足球运动轨迹（a、b）与竖直向上垫排球位置（a、b、c、d）示意图');
  setImg('phy8a_hy_fin26_q16',     'assets/exams/phy8a-hy-fin-2026/phy8a_hy_fin26_q16.png',     '第16题图：《如梦令》水墨情境图、（5）鸥鹭倒影光路底图与（6）小船重心O重力示意图底图');
  setImg('phy8a_hy_fin26_q16_ans', 'assets/exams/phy8a-hy-fin-2026/phy8a_hy_fin26_q16_ans.png', '第16题参考作图：（5）鸥鹭对称虚像S\'与反射光路图、（6）小船重心O竖直向下重力G=2000N示意图');
  setImg('phy8a_hy_fin26_q17',     'assets/exams/phy8a-hy-fin-2026/phy8a_hy_fin26_q17.png',     '第17题图：景区透明玻璃桥实景图');
  setImg('phy8a_hy_fin26_q18',     'assets/exams/phy8a-hy-fin-2026/phy8a_hy_fin26_q18.png',     '第18题图：塔式光热电站全景及热熔盐罐、冷熔盐罐实景双图');
  setImg('phy8a_hy_fin26_q19',     'assets/exams/phy8a-hy-fin-2026/phy8a_hy_fin26_q19.png',     '第19题图：天平指针偏右（甲）、称量酱油62.0g（乙）与量筒40mL（丙）示意图');
  setImg('phy8a_hy_fin26_q20',     'assets/exams/phy8a-hy-fin-2026/phy8a_hy_fin26_q20.png',     '第20题图：探究滑动摩擦力甲乙丙三图及改进装置丁（放大示数2.8N）示意图');
  setImg('phy8a_hy_fin26_q21',     'assets/exams/phy8a-hy-fin-2026/phy8a_hy_fin26_q21.png',     '第21题图：光具座凸透镜成像（甲）与平行主光轴光源AB成像选项A-D示意图');

  // === 2026年6月济南市历下区八年级（下）期末物理真题卷（25幅超清无水印灰度图，0.42MB） ===
  setImg('phy8b_lx_fin26_q2',      'assets/exams/phy8b-lx-fin-2026/q2.png',      '第2题图：A抽水机、B水坝上窄下宽、C用装水软管标水平线、D液压千斤顶四联图');
  setImg('phy8b_lx_fin26_q4',      'assets/exams/phy8b-lx-fin-2026/q4.png',      '第4题图：小海使用墙面定滑轮牵引装置锻炼身体示意图');
  setImg('phy8b_lx_fin26_q5',      'assets/exams/phy8b-lx-fin-2026/q5.png',      '第5题图：体重不同的小刚与小强练习引体向上示意图');
  setImg('phy8b_lx_fin26_q6',      'assets/exams/phy8b-lx-fin-2026/q6.png',      '第6题图：图甲写字笔杠杆示意图与A羊角锤、B镊子、C开瓶器、D铁皮剪四联图');
  setImg('phy8b_lx_fin26_q7',      'assets/exams/phy8b-lx-fin-2026/q7.png',      '第7题图：联合收割机边收割边向同步匀速电动装载车输送小麦实景图');
  setImg('phy8b_lx_fin26_q8',      'assets/exams/phy8b-lx-fin-2026/q8.png',      '第8题图：火箭发射模拟实验气球沿水平细线向左运动受力示意图');
  setImg('phy8b_lx_fin26_q9',      'assets/exams/phy8b-lx-fin-2026/q9.png',      '第9题图：力传感器、电子秤、满溢水杯、小桶与升降台探究阿基米德原理装置图');
  setImg('phy8b_lx_fin26_q10',     'assets/exams/phy8b-lx-fin-2026/q10.png',     '第10题图：长约1m灌满水细玻璃管正放与倒插水槽中水面及橡皮膜凹凸选项A-D示意图');
  setImg('phy8b_lx_fin26_q13',     'assets/exams/phy8b-lx-fin-2026/q13.png',     '第13题图：借助动滑轮用F1、F2匀速提升1个（甲）和2个（乙）钩码示意图');
  setImg('phy8b_lx_fin26_q14',     'assets/exams/phy8b-lx-fin-2026/q14.png',     '第14题图：甲液体压强计、乙沙箱小桌砝码、丙动滑轮与测力计、丁注射器测大气压四联图');
  setImg('phy8b_lx_fin26_q15',     'assets/exams/phy8b-lx-fin-2026/q15.png',     '第15题图：简易浮力秤铁块置于筒内（甲）与悬挂筒底（乙）对比示意图');
  setImg('phy8b_lx_fin26_q17',     'assets/exams/phy8b-lx-fin-2026/q17.png',     '第17题图：中医针灸针头（甲）与煎煮中药药壶（乙）实景双图');
  setImg('phy8b_lx_fin26_q18',     'assets/exams/phy8b-lx-fin-2026/q18.png',     '第18题图：水平桌面点燃蜡烛与右侧吸管吹气实验示意图');
  setImg('phy8b_lx_fin26_q19',     'assets/exams/phy8b-lx-fin-2026/q19.png',     '第19题图：排球斜向上抛出运动轨迹及a、b、c三点位置示意图');
  setImg('phy8b_lx_fin26_q20',     'assets/exams/phy8b-lx-fin-2026/q20.png',     '第20题图：工作台面上垫板与机器位置作图底图');
  setImg('phy8b_lx_fin26_q20_ans', 'assets/exams/phy8b-lx-fin-2026/q20_ans.png', '第20题参考作图：机器对垫板的压力F_压示意图（含接触面作用点与直角符号）');
  setImg('phy8b_lx_fin26_q21',     'assets/exams/phy8b-lx-fin-2026/q21.png',     '第21题图：济南黄河大桥斜拉索桥实景（甲）及杠杆简化模型（乙）');
  setImg('phy8b_lx_fin26_q21_ans', 'assets/exams/phy8b-lx-fin-2026/q21_ans.png', '第21题参考作图：斜拉桥简化模型支点O及钢索拉力F的力臂l作图');
  setImg('phy8b_lx_fin26_q22',     'assets/exams/phy8b-lx-fin-2026/q22.png',     '第22题图：两位同学用轻竹竿在O、A、B处抬水示意图');
  setImg('phy8b_lx_fin26_q23',     'assets/exams/phy8b-lx-fin-2026/q23.png',     '第23题图：曹冲称象情境插图');
  setImg('phy8b_lx_fin26_q24',     'assets/exams/phy8b-lx-fin-2026/q24.png',     '第24题图：固定救援车利用绞盘与水平轻质动滑轮匀速拉出陷入沙滩轿车示意图');
  setImg('phy8b_lx_fin26_q25',     'assets/exams/phy8b-lx-fin-2026/q25.png',     '第25题图：探究浮力与排开液体体积及深度关系实验步骤A、B、C、D示意图');
  setImg('phy8b_lx_fin26_q25_ans', 'assets/exams/phy8b-lx-fin-2026/q25_ans.png', '第25(3)题参考作图：图D实验时长方体物块水平横放且恰好一半浸入水中位置示意图');
  setImg('phy8b_lx_fin26_q26',     'assets/exams/phy8b-lx-fin-2026/q26.png',     '第26题图：探究物体动能实验装置、甲乙丙对比简图、实验数据表及A-D四种交通标志');
  setImg('phy8b_lx_fin26_q27',     'assets/exams/phy8b-lx-fin-2026/q27.png',     '第27题图：古代杆秤（图甲）、自制杆秤原理简图（图乙）与5次标定数据表');

  // === 2026年5月济南市高新区九年级数学二模真题卷（16幅纯矢量超清图，0.088MB） ===
  setImg('math9b_gx_ym2_26_q2',  'assets/exams/math9b-gx-ym2-2026/q2.png',  '第2题图：两棵小树在同一时刻阳光下影子的四种情况（A、B、C、D）');
  setImg('math9b_gx_ym2_26_q4',  'assets/exams/math9b-gx-ym2-2026/q4.png',  '第4题图：上海、北京、山东、湖南四省市图书馆标志图案');
  setImg('math9b_gx_ym2_26_q6',  'assets/exams/math9b-gx-ym2-2026/q6.png',  '第6题图：含30°角直角三角板摆放在直尺上（标注∠1、∠2）');
  setImg('math9b_gx_ym2_26_q8',  'assets/exams/math9b-gx-ym2-2026/q8.png',  '第8题图：第二象限等腰直角三角形ABC与直线y=-x+b');
  setImg('math9b_gx_ym2_26_q9',  'assets/exams/math9b-gx-ym2-2026/q9.png',  '第9题图：矩形ABCD中尺规作∠CBD角平分线BP及垂线CN');
  setImg('math9b_gx_ym2_26_q10', 'assets/exams/math9b-gx-ym2-2026/q10.png', '第10题表：抛物线y=ax²+bx+c自变量x与函数y部分对应值表');
  setImg('math9b_gx_ym2_26_q12', 'assets/exams/math9b-gx-ym2-2026/q12.png', '第12题图：正方形ABCD由8个全等三角形构成（含3块阴影）');
  setImg('math9b_gx_ym2_26_q13', 'assets/exams/math9b-gx-ym2-2026/q13.png', '第13题图：正五边形ABCDE与以A为圆心、AB为半径的圆（扇形ABE阴影）');
  setImg('math9b_gx_ym2_26_q15', 'assets/exams/math9b-gx-ym2-2026/q15.png', '第15题图：等腰直角三角形ABC中斜边中点D与DN⊥DM、延长线点P');
  setImg('math9b_gx_ym2_26_q18', 'assets/exams/math9b-gx-ym2-2026/q18.png', '第18题图：平行四边形ABCD对角线AC上两点E、F（AF=CE）');
  setImg('math9b_gx_ym2_26_q19', 'assets/exams/math9b-gx-ym2-2026/q19.png', '第19题图：斜坡AM上安装广告牌AD及支撑杆CM、CD、DM侧面结构图');
  setImg('math9b_gx_ym2_26_q20', 'assets/exams/math9b-gx-ym2-2026/q20.png', '第20题图：以AB为直径的圆O、射线AE交圆于F及切线CD⊥AE于D');
  setImg('math9b_gx_ym2_26_q21', 'assets/exams/math9b-gx-ym2-2026/q21.png', '第21题图表：班徽投票条形统计图、扇形统计图及A/C设计图得分统计表');
  setImg('math9b_gx_ym2_26_q23', 'assets/exams/math9b-gx-ym2-2026/q23.png', '第23题图：直线l与反比例函数y=6/x图象（图1、图2）');
  setImg('math9b_gx_ym2_26_q24', 'assets/exams/math9b-gx-ym2-2026/q24.png', '第24题图：特殊四边形旋转综合与实践（图1、图2、图3、备用图）');
  setImg('math9b_gx_ym2_26_q25', 'assets/exams/math9b-gx-ym2-2026/q25.png', '第25题图：抛物线C₁与矩形PEOF主图及备用图1、备用图2');

  // === 2026年6月济南市高新区八年级（下）期末数学真题卷（15幅纯矢量极简超清图，0.070MB） ===
  setImg('math8b_gx_fin26_q1',  'assets/exams/math8b-gx-fin-2026/q1.png',  '第1题图：中国古代四个数学图案（A三角圆阵、B圆内接正六边形、C赵爽弦图、D洛书点阵）');
  setImg('math8b_gx_fin26_q4',  'assets/exams/math8b-gx-fin-2026/q4.png',  '第4题图：平行四边形ABCD');
  setImg('math8b_gx_fin26_q5',  'assets/exams/math8b-gx-fin-2026/q5.png',  '第5题图：黑、白面积均相等的大小两转盘（转盘甲与转盘乙）');
  setImg('math8b_gx_fin26_q6',  'assets/exams/math8b-gx-fin-2026/q6.png',  '第6题图：平面直角坐标系xOy中菱形ABCD（顶点D在x轴上）');
  setImg('math8b_gx_fin26_q9',  'assets/exams/math8b-gx-fin-2026/q9.png',  '第9题图：2025年1～5月份销售电车折线统计图（140、180、368、461、450辆）');
  setImg('math8b_gx_fin26_q10', 'assets/exams/math8b-gx-fin-2026/q10.png', '第10题图：矩形ABCD中点E、F及动点G、H连线DE、FB、EF、GH示意图');
  setImg('math8b_gx_fin26_q13', 'assets/exams/math8b-gx-fin-2026/q13.png', '第13题图：△ABC中线AD及AC、AD中点E、F连线EF');
  setImg('math8b_gx_fin26_q14', 'assets/exams/math8b-gx-fin-2026/q14.png', '第14题图：Rt△ABC沿边AC方向平移至△DEF示意图');
  setImg('math8b_gx_fin26_q15', 'assets/exams/math8b-gx-fin-2026/q15.png', '第15题图：Rt△ABC斜边中点D、AD中点E及AF∥BC构成的四边形ADCF');
  setImg('math8b_gx_fin26_q18', 'assets/exams/math8b-gx-fin-2026/q18.png', '第18题图：四边形ABCD中对角线BD与AB⊥BD、CD⊥BD示意图');
  setImg('math8b_gx_fin26_q19', 'assets/exams/math8b-gx-fin-2026/q19.png', '第19题图：平面直角坐标系网格中的△OAB（A(2,3)、B(3,1)、O(0,0)）');
  setImg('math8b_gx_fin26_q20', 'assets/exams/math8b-gx-fin-2026/q20.png', '第20题图：“二十四节气”四张纪念邮票（A春分、B小暑、C立秋、D寒露）');
  setImg('math8b_gx_fin26_q21', 'assets/exams/math8b-gx-fin-2026/q21.png', '第21题图：四边形纸片ABCD沿AE、AF折叠使B、D重合于点G示意图');
  setImg('math8b_gx_fin26_q24', 'assets/exams/math8b-gx-fin-2026/q24.png', '第24题图：“等角线四边形”探究（图1正方形ABCD与点F、G；图2 Rt△ABC与AB垂直平分线）');
  setImg('math8b_gx_fin26_q25', 'assets/exams/math8b-gx-fin-2026/q25.png', '第25题图：∠BAD=60°菱形ABCD绕点A顺时针旋转综合与实践（初始图、图1、图2、图3）');

  // === 2025年6月济南市天桥区八年级（下）期末数学真题卷（12幅纯矢量极简超清图，0.052MB） ===
  setImg('math8b_tq_fin25_q1',  'assets/exams/math8b-tq-fin-2025/q1.png',  '第1题图：四幅人工智能设计图标（A六边形芯片、B对称大脑电路、C三箭头电路、D侧视大脑电路）');
  setImg('math8b_tq_fin25_q5',  'assets/exams/math8b-tq-fin-2025/q5.png',  '第5题图：平行四边形ABCD中∠ABC与∠BCD角平分线BE、CF交AD于点E、F');
  setImg('math8b_tq_fin25_q8',  'assets/exams/math8b-tq-fin-2025/q8.png',  '第8题图：∠D=60°的菱形ABCD对角线AC及AD、CD中点连线EF');
  setImg('math8b_tq_fin25_q10', 'assets/exams/math8b-tq-fin-2025/q10.png', '第10题图：以原点O为中心的同心等边三角形△A₁A₂A₃、△A₄A₅A₆、△A₇A₈A₉');
  setImg('math8b_tq_fin25_q13', 'assets/exams/math8b-tq-fin-2025/q13.png', '第13题图：共线底边CD、GH的正六边形ABCDEF与右侧正五边形EGHPQ');
  setImg('math8b_tq_fin25_q15', 'assets/exams/math8b-tq-fin-2025/q15.png', '第15题图：矩形ABCD内部动点E（AE=AB）及AE四等分点F连线BF、CE');
  setImg('math8b_tq_fin25_q18', 'assets/exams/math8b-tq-fin-2025/q18.png', '第18题图：平行四边形ABCD对角线AC、BD交于O及AC上两点E、F连线BE、DF');
  setImg('math8b_tq_fin25_q20', 'assets/exams/math8b-tq-fin-2025/q20.png', '第20题图：平面直角坐标系xOy网格中的△ABC（A(-3,-2)、B(-1,-1)、C(0,-3)）');
  setImg('math8b_tq_fin25_q21', 'assets/exams/math8b-tq-fin-2025/q21.png', '第21题图：菱形ABCD对角线交于O、CE⊥AB延长线于E及线段OE');
  setImg('math8b_tq_fin25_q23', 'assets/exams/math8b-tq-fin-2025/q23.png', '第23题图：图形拼接验证因式分解示意图（图1正方形拼接与图2矩形拆分拼接底图）');
  setImg('math8b_tq_fin25_q24', 'assets/exams/math8b-tq-fin-2025/q24.png', '第24题图：等腰直角△ACB中线段CD绕点C顺时针旋转90°探究（图1、图2、备用图）');
  setImg('math8b_tq_fin25_q25', 'assets/exams/math8b-tq-fin-2025/q25.png', '第25题图：平面直角坐标系中矩形OABC沿BD折叠落于对角线OB上E点（主图与备用图）');

  // === 2026年4月济南市槐荫区九年级物理一模真题卷（27幅超清纯白底图，0.270MB） ===
  setImg('phy9b_hy_ym1_26_q3',      'assets/exams/phy9b-hy-ym1-2026/q3.png',      '第3题图：第十五届全国运动会开幕式智能机器人敲响青铜句鑃实景图');
  setImg('phy9b_hy_ym1_26_q4',      'assets/exams/phy9b-hy-ym1-2026/q4.png',      '第4题图：夏天强烈阳光透过树叶缝隙在地面形成大小不同的圆形光斑');
  setImg('phy9b_hy_ym1_26_q4_a',    'assets/exams/phy9b-hy-ym1-2026/q4_a.png',    '第4题A选项图：墙上的手影');
  setImg('phy9b_hy_ym1_26_q4_b',    'assets/exams/phy9b-hy-ym1-2026/q4_b.png',    '第4题B选项图：海市蜃楼');
  setImg('phy9b_hy_ym1_26_q4_c',    'assets/exams/phy9b-hy-ym1-2026/q4_c.png',    '第4题C选项图：露珠下的叶脉');
  setImg('phy9b_hy_ym1_26_q4_d',    'assets/exams/phy9b-hy-ym1-2026/q4_d.png',    '第4题D选项图：水中的倒影');
  setImg('phy9b_hy_ym1_26_q5',      'assets/exams/phy9b-hy-ym1-2026/q5.png',      '第5题图：增大与减小压强的四个生产生活实例（甲多组车轮运输车、乙宽背带书包、丙滑雪板、丁锋利菜刀切菜）');
  setImg('phy9b_hy_ym1_26_q6',      'assets/exams/phy9b-hy-ym1-2026/q6.png',      '第6题图：我国“海斗号”无人潜水器深潜实景图');
  setImg('phy9b_hy_ym1_26_q7',      'assets/exams/phy9b-hy-ym1-2026/q7.png',      '第7题图：同一长方体木块以速度v匀速拉动对比图（甲平放F_甲、乙竖放F_乙、丙平放叠重物F_丙）');
  setImg('phy9b_hy_ym1_26_q8',      'assets/exams/phy9b-hy-ym1-2026/q8.png',      '第8题图：探究平面镜成像特点实验四联图（甲蜡烛远离玻璃板、乙镜后放纸板、丙半高玻璃板、丁倾斜玻璃板）');
  setImg('phy9b_hy_ym1_26_q9',      'assets/exams/phy9b-hy-ym1-2026/q9.png',      '第9题图：小华在水平地面上玩滑板实景图');
  setImg('phy9b_hy_ym1_26_q10',     'assets/exams/phy9b-hy-ym1-2026/q10.png',     '第10题图：图甲网球离开球拍频闪飞行轨迹与B点；图乙B点（210J/100J）与C点（75%/70J）重力势能及动能扇形图');
  setImg('phy9b_hy_ym1_26_q13',     'assets/exams/phy9b-hy-ym1-2026/q13.png',     '第13题图：四个物理实验情景图（甲帕斯卡裂桶、乙热铁皮罐浇冷水变瘪、丙斜面滚球撞木块、丁桌面滑轮二力平衡小车）');
  setImg('phy9b_hy_ym1_26_q15',     'assets/exams/phy9b-hy-ym1-2026/q15.png',     '第15题图：漂浮在水槽水面上的瓷碗剖面示意图');
  setImg('phy9b_hy_ym1_26_q16',     'assets/exams/phy9b-hy-ym1-2026/q16.png',     '第16题图：教室楼道张贴的“请不要大声喧哗”文明标志');
  setImg('phy9b_hy_ym1_26_q18',     'assets/exams/phy9b-hy-ym1-2026/q18.png',     '第18题图：自制乒乓球发球机示意图（吹风机、T形管道、出球口、管道口、乒乓球、进球口）');
  setImg('phy9b_hy_ym1_26_q19',     'assets/exams/phy9b-hy-ym1-2026/q19.png',     '第19题图：轮船由下游经船闸驶往上游结构示意图（闸门D/C、阀门B/A与闸室内轮船）');
  setImg('phy9b_hy_ym1_26_q20',     'assets/exams/phy9b-hy-ym1-2026/q20.png',     '第20题图：图甲定点投篮实景照；图乙空中飞行篮球虚线轨迹与水平速度v简图');
  setImg('phy9b_hy_ym1_26_q20_ans', 'assets/exams/phy9b-hy-ym1-2026/q20_ans.png', '第20题官方参考作图：空中篮球球心竖直向下重力示意图（标字母G）');
  setImg('phy9b_hy_ym1_26_q21',     'assets/exams/phy9b-hy-ym1-2026/q21.png',     '第21题图：重为6N的小鸭子漂浮在水面上（已给出浮力作用点黑点）');
  setImg('phy9b_hy_ym1_26_q21_ans', 'assets/exams/phy9b-hy-ym1-2026/q21_ans.png', '第21题官方参考作图：小鸭子所受竖直向上浮力示意图（标注F_浮=6N）');
  setImg('phy9b_hy_ym1_26_q22',     'assets/exams/phy9b-hy-ym1-2026/q22.png',     '第22题图：验证阿基米德原理溢水杯实验前后对比图（注满水溢水杯、浸没小球与盛水小烧杯）');
  setImg('phy9b_hy_ym1_26_q23',     'assets/exams/phy9b-hy-ym1-2026/q23.png',     '第23题图：拉杆箱实物示意图');
  setImg('phy9b_hy_ym1_26_q24',     'assets/exams/phy9b-hy-ym1-2026/q24.png',     '第24题图：医院静脉注射输液物理模型注射器结构示意图（针头、针管、药液、活塞）');
  setImg('phy9b_hy_ym1_26_q25',     'assets/exams/phy9b-hy-ym1-2026/q25.png',     '第25题图：测量小车沿斜面运动平均速度实验装置（0～100cm刻度尺，挡板B在0.0cm、小车起点A对齐80.0cm）');
  setImg('phy9b_hy_ym1_26_q26',     'assets/exams/phy9b-hy-ym1-2026/q26.png',     '第26题图：广告投射灯与凸透镜成像探究四联图（甲投射灯结构、乙光具座u>v成像、丙加眼镜矫正、丁纸盒手机自制投射灯）');
  setImg('phy9b_hy_ym1_26_q27',     'assets/exams/phy9b-hy-ym1-2026/q27.png',     '第27题图：探究杠杆平衡条件与自制杆秤四联图（甲左高右低杠杆、乙2×4=4×2平衡、丙斜拉弹簧测力计、丁0～100cm直尺杆秤A=5/B=10/C=20/D=50cm）');

  // === 2026年4月济南市天桥区九年级物理一模真题卷（23幅超清纯白底图，0.326MB） ===
  setImg('phy9b_tq_ym1_26_q2',      'assets/exams/phy9b-tq-ym1-2026/q2.png',      '第2题图：FH-97A“忠诚僚机”无人机与歼-20隐身战斗机同速同向编队飞行实景图');
  setImg('phy9b_tq_ym1_26_q4',      'assets/exams/phy9b-tq-ym1-2026/q4.png',      '第4题图：四种光现象对比四联图（A故宫角楼水中成像、B花朵透过水滴成像、C民间皮影戏表演、D白光透过棱镜形成彩色光带）');
  setImg('phy9b_tq_ym1_26_q5',      'assets/exams/phy9b-tq-ym1-2026/q5.png',      '第5题图：2025哈尔滨亚冬会吉祥物东北虎妮妮原图及凸透镜成像四选项对比图（A正立放大、B正立缩小、C倒立放大、D倒立缩小）');
  setImg('phy9b_tq_ym1_26_q6',      'assets/exams/phy9b-tq-ym1-2026/q6.png',      '第6题图：志愿者清理道路冰雪实景图');
  setImg('phy9b_tq_ym1_26_q7',      'assets/exams/phy9b-tq-ym1-2026/q7.png',      '第7题图：我国古代取火器模型剖面示意图（牛角套筒、推杆、前端艾绒）');
  setImg('phy9b_tq_ym1_26_q9',      'assets/exams/phy9b-tq-ym1-2026/q9.png',      '第9题图：人类对磁的认识历程与“电磁转换”知识梳理流程图（磁体指向性/司南、A/电流磁效应/B、安培/磁场对电流作用/C、法拉第/D/发电机）');
  setImg('phy9b_tq_ym1_26_q10',     'assets/exams/phy9b-tq-ym1-2026/q10.png',     '第10题图：图甲数显式圆规实物图；图乙旋转式变阻器E-O-F与滑片P、电压表V、定值电阻R₀、电流表A、开关S串联模拟电路图');
  setImg('phy9b_tq_ym1_26_q12',     'assets/exams/phy9b-tq-ym1-2026/q12.png',     '第12题图：某物质甲、乙、丙三种物态转化关系图（乙→甲放热、甲→丙放热、乙→丙）');
  setImg('phy9b_tq_ym1_26_q13',     'assets/exams/phy9b-tq-ym1-2026/q13.png',     '第13题图：第25届冬奥会四个运动项目情景图（甲短道速滑、乙冰壶、丙冰球、丁跳台滑雪）');
  setImg('phy9b_tq_ym1_26_q14',     'assets/exams/phy9b-tq-ym1-2026/q14.png',     '第14题图：两节干电池(h、a)、灯泡L₁(g、f)、灯泡L₂(e、d)与开关S(c、b)实物连线电路图');
  setImg('phy9b_tq_ym1_26_q15',     'assets/exams/phy9b-tq-ym1-2026/q15.png',     '第15题图：商场智能电动扶梯电磁继电器控制电路（压敏电阻R）与工作电路（触点1/2、R₁、电动机M）原理图');
  setImg('phy9b_tq_ym1_26_q16',     'assets/exams/phy9b-tq-ym1-2026/q16.png',     '第16题图：搭载热成像仪和实时图像传输器的防火巡查无人机实景图');
  setImg('phy9b_tq_ym1_26_q17',     'assets/exams/phy9b-tq-ym1-2026/q17.png',     '第17题图：光滑轨道AOB（A高H、B高h）及小球离开B点后四条虚线运动轨迹a、b、c、d示意图');
  setImg('phy9b_tq_ym1_26_q18',     'assets/exams/phy9b-tq-ym1-2026/q18.png',     '第18题图：活塞式抽水机工作原理剖面示意图（手柄COD、圆筒、活塞、阀门A与B）');
  setImg('phy9b_tq_ym1_26_q20',     'assets/exams/phy9b-tq-ym1-2026/q20.png',     '第20题图：图甲泰山上机器狗驮重物攀登实景图；图乙斜面上重物简图及重心O');
  setImg('phy9b_tq_ym1_26_q20_ans', 'assets/exams/phy9b-tq-ym1-2026/q20_ans.png', '第20题官方参考作图：斜面上重物以重心O为作用点、竖直向下（垂直水平虚线）的重力示意图G');
  setImg('phy9b_tq_ym1_26_q21_ans', 'assets/exams/phy9b-tq-ym1-2026/q21_ans.png', '第21题官方参考作图：道路井盖移动报警电路图（R₀与L、S串联，S₁并联在L两端）');
  setImg('phy9b_tq_ym1_26_q23',     'assets/exams/phy9b-tq-ym1-2026/q23.png',     '第23题图：山东低空经济无人机智慧物流起降场景实景图');
  setImg('phy9b_tq_ym1_26_q24',     'assets/exams/phy9b-tq-ym1-2026/q24.png',     '第24题图：图甲简易体重计串联电路（踏板压敏电阻R、定值电阻R₀、电流表A、开关S）；图乙R/Ω随压力F/N变化曲线网格图（0～45Ω、0～1600N）');
  setImg('phy9b_tq_ym1_26_q25',     'assets/exams/phy9b-tq-ym1-2026/q25.png',     '第25题图及实验数据表：探究光的反射定律四联装置图（甲EFM、乙旋转光屏AB、丙位置1/2/3、丁倾斜纸板EF）与表一、表二测量数据');
  setImg('phy9b_tq_ym1_26_q26',     'assets/exams/phy9b-tq-ym1-2026/q26.png',     '第26题图：验证阿基米德原理图甲（①②③④四步示数F₁～F₄）及图乙升降台双测力计AB改进装置示意图');
  setImg('phy9b_tq_ym1_26_q27',     'assets/exams/phy9b-tq-ym1-2026/q27.png',     '第27题图：探究电流与电阻关系图甲待连实物电路、图乙电压表表盘（指针指2.7V）、实验数据表及图丙I-R反比例曲线图');
  setImg('phy9b_tq_ym1_26_q27_ans', 'assets/exams/phy9b-tq-ym1-2026/q27_ans.png', '第27(1)题官方参考作图：电池负极（“-”）连接滑动变阻器左下接线柱的完整实物连线图');

  // === 2026年4月济南市历城区九年级物理一模真题卷（29幅超清纯白底图，0.462MB） ===
  setImg('phy9b_lc_ym1_26_q1',      'assets/exams/phy9b-lc-ym1-2026/q1.png',      '第1题图：微观世界物质结构探索历程');
  setImg('phy9b_lc_ym1_26_q2',      'assets/exams/phy9b-lc-ym1-2026/q2.png',      '第2题图：千佛山四季景色四幅实景图');
  setImg('phy9b_lc_ym1_26_q3',      'assets/exams/phy9b-lc-ym1-2026/q3.png',      '第3题图：光伏/核能/水力/风力四种发电方式');
  setImg('phy9b_lc_ym1_26_q4',      'assets/exams/phy9b-lc-ym1-2026/q4.png',      '第4题图：飞机高空飞行拖出长长白线');
  setImg('phy9b_lc_ym1_26_q5',      'assets/exams/phy9b-lc-ym1-2026/q5.png',      '第5题图：真空压缩袋与四种生活压强情景');
  setImg('phy9b_lc_ym1_26_q6',      'assets/exams/phy9b-lc-ym1-2026/q6.png',      '第6题图：四大经典电与磁实验原理图');
  setImg('phy9b_lc_ym1_26_q8',      'assets/exams/phy9b-lc-ym1-2026/q8.png',      '第8题图：起重机吊装材料及吊臂前端滑轮组');
  setImg('phy9b_lc_ym1_26_q9',      'assets/exams/phy9b-lc-ym1-2026/q9.png',      '第9题图：带底部阀门AB的油水U形连通器');
  setImg('phy9b_lc_ym1_26_q10',     'assets/exams/phy9b-lc-ym1-2026/q10.png',     '第10题图：盐水中漂浮的小金桔与沉底的大李子');
  setImg('phy9b_lc_ym1_26_q11',     'assets/exams/phy9b-lc-ym1-2026/q11.png',     '第11题图：家庭聚餐电火锅实景');
  setImg('phy9b_lc_ym1_26_q12',     'assets/exams/phy9b-lc-ym1-2026/q12.png',     '第12题图：吹乒乓球/压铅笔/孔明灯/密度计');
  setImg('phy9b_lc_ym1_26_q13',     'assets/exams/phy9b-lc-ym1-2026/q13.png',     '第13题图：我国自主研发甲醇重卡');
  setImg('phy9b_lc_ym1_26_q14',     'assets/exams/phy9b-lc-ym1-2026/q14.png',     '第14题图：撑杆跳高1～7阶段动作分解示意图');
  setImg('phy9b_lc_ym1_26_q15',     'assets/exams/phy9b-lc-ym1-2026/q15.png',     '第15题图：阿基米德原理/沸腾/电热/动能四个实验');
  setImg('phy9b_lc_ym1_26_q16',     'assets/exams/phy9b-lc-ym1-2026/q16.png',     '第16题图：自制丁烷等离子炮演示');
  setImg('phy9b_lc_ym1_26_q17',     'assets/exams/phy9b-lc-ym1-2026/q17.png',     '第17题图：玻璃窗上酒精小液滴汇聚');
  setImg('phy9b_lc_ym1_26_q18',     'assets/exams/phy9b-lc-ym1-2026/q18.png',     '第18题图：095型战略导弹核潜艇与空警-2000预警机');
  setImg('phy9b_lc_ym1_26_q19',     'assets/exams/phy9b-lc-ym1-2026/q19.png',     '第19题图：荡秋千机械能转化与方向性');
  setImg('phy9b_lc_ym1_26_q20',     'assets/exams/phy9b-lc-ym1-2026/q20.png',     '第20题图：盐水中静止的鸡蛋作图原图');
  setImg('phy9b_lc_ym1_26_q20_ans', 'assets/exams/phy9b-lc-ym1-2026/q20_ans.png', '第20题官方参考作图：鸡蛋所受等长浮力与重力示意图');
  setImg('phy9b_lc_ym1_26_q21',     'assets/exams/phy9b-lc-ym1-2026/q21.png',     '第21题图：人体感应灯与答题虚线框电源');
  setImg('phy9b_lc_ym1_26_q21_ans', 'assets/exams/phy9b-lc-ym1-2026/q21_ans.png', '第21题官方参考作图：S1、S2与灯泡串联电路图');
  setImg('phy9b_lc_ym1_26_q22',     'assets/exams/phy9b-lc-ym1-2026/q22.png',     '第22题图：锅中花生油炸藕盒');
  setImg('phy9b_lc_ym1_26_q23',     'assets/exams/phy9b-lc-ym1-2026/q23.png',     '第23题图：双足机器人匀速抬起箱子');
  setImg('phy9b_lc_ym1_26_q24',     'assets/exams/phy9b-lc-ym1-2026/q24.png',     '第24题图：干手器实物与内部简化电路图');
  setImg('phy9b_lc_ym1_26_q25',     'assets/exams/phy9b-lc-ym1-2026/q25.png',     '第25题图：探究液体压强及双探头改装U形管装置');
  setImg('phy9b_lc_ym1_26_q26',     'assets/exams/phy9b-lc-ym1-2026/q26.png',     '第26题图：核桃钳与杠杆平衡探究甲乙丙丁戊戌图示');
  setImg('phy9b_lc_ym1_26_q26_ans', 'assets/exams/phy9b-lc-ym1-2026/q26_ans.png', '第26(3)题官方参考作图：动力F1随动力臂L1变化的反比例图象');
  setImg('phy9b_lc_ym1_26_q27',     'assets/exams/phy9b-lc-ym1-2026/q27.png',     '第27题图：通电螺线管外部磁场分布及电磁铁磁性强弱电路');

  // === 2026年4月济南市高新区九年级物理一模真题卷（30幅超清纯白底图，0.315MB） ===
  setImg('phy9b_gx_ym1_26_q2',      'assets/exams/phy9b-gx-ym1-2026/q2.png',      '第2题图：背部搭载微型传感模块的半机械搜索蟑螂实景图');
  setImg('phy9b_gx_ym1_26_q3',      'assets/exams/phy9b-gx-ym1-2026/q3.png',      '第3题图：我国古代悬挂式打击乐器——石磬实景图');
  setImg('phy9b_gx_ym1_26_q4_a',    'assets/exams/phy9b-gx-ym1-2026/q4_a.png',    '第4题选项A：汽车左侧后视镜镜面向外旋转示意图');
  setImg('phy9b_gx_ym1_26_q4_b',    'assets/exams/phy9b-gx-ym1-2026/q4_b.png',    '第4题选项B：汽车左侧后视镜镜面向内旋转示意图');
  setImg('phy9b_gx_ym1_26_q4_c',    'assets/exams/phy9b-gx-ym1-2026/q4_c.png',    '第4题选项C：汽车左侧后视镜镜面向下旋转示意图');
  setImg('phy9b_gx_ym1_26_q4_d',    'assets/exams/phy9b-gx-ym1-2026/q4_d.png',    '第4题选项D：汽车左侧后视镜镜面向上旋转示意图');
  setImg('phy9b_gx_ym1_26_q6',      'assets/exams/phy9b-gx-ym1-2026/q6.png',      '第6题图：单位为kg/cm²的汽车轮胎胎压计表盘示意图（0～7，指针指0）');
  setImg('phy9b_gx_ym1_26_q8',      'assets/exams/phy9b-gx-ym1-2026/q8.png',      '第8题图：矩形铜质线圈先后经过①②③④位置穿过垂直纸面向里（×）虚线磁场区示意图');
  setImg('phy9b_gx_ym1_26_q9',      'assets/exams/phy9b-gx-ym1-2026/q9.png',      '第9题图：用手拍打竖直悬置的羽毛球筒上沿取出筒内羽毛球示意图');
  setImg('phy9b_gx_ym1_26_q10',     'assets/exams/phy9b-gx-ym1-2026/q10.png',     '第10题图：面板上装有两个小灯泡和一个开关的暗盒立体示意图');
  setImg('phy9b_gx_ym1_26_q11',     'assets/exams/phy9b-gx-ym1-2026/q11.png',     '第11题图：高山等高线图（500～2000米，A点位于2000m等高线、B点位于1000m等高线）');
  setImg('phy9b_gx_ym1_26_q12',     'assets/exams/phy9b-gx-ym1-2026/q12.png',     '第12题图：海南黎陶四步非遗技艺实景图（揉团搓条、盘筑修坯、竹刀雕花、椰壳烧制）');
  setImg('phy9b_gx_ym1_26_q13',     'assets/exams/phy9b-gx-ym1-2026/q13.png',     '第13题图：电子秤与玻璃杯测石头密度四步过程图（①75.0g、②408.0g标记、③332.0g取出、④357.0g加水至标记）');
  setImg('phy9b_gx_ym1_26_q14',     'assets/exams/phy9b-gx-ym1-2026/q14.png',     '第14题图：病人自动输液报警器图甲实物结构、图乙电磁继电器与LED光路原理图及图丙光敏电阻A/B曲线');
  setImg('phy9b_gx_ym1_26_q15_a',   'assets/exams/phy9b-gx-ym1-2026/q15_a.png',   '第15题选项A：伏安法串联滑动变阻器R₁测R_x电路图');
  setImg('phy9b_gx_ym1_26_q15_b',   'assets/exams/phy9b-gx-ym1-2026/q15_b.png',   '第15题选项B：R_x与电阻箱R₂串联、电压表配单刀双掷开关测R_x电路图');
  setImg('phy9b_gx_ym1_26_q15_c',   'assets/exams/phy9b-gx-ym1-2026/q15_c.png',   '第15题选项C：电流表配单刀双掷开关切换R_x与电阻箱R₂串联R₁电路图');
  setImg('phy9b_gx_ym1_26_q15_d',   'assets/exams/phy9b-gx-ym1-2026/q15_d.png',   '第15题选项D：电阻箱R₂与R_x串联、电压表经单刀双掷开关S(1/2)测分压电路图');
  setImg('phy9b_gx_ym1_26_q17',     'assets/exams/phy9b-gx-ym1-2026/q17.png',     '第17题图：路边电线杆上安装的驱鸟风轮“小风车”实景图');
  setImg('phy9b_gx_ym1_26_q19',     'assets/exams/phy9b-gx-ym1-2026/q19.png',     '第19题图：关于能量的转化与转移知识结构图（含(1)(2)(3)三处填空）');
  setImg('phy9b_gx_ym1_26_q20',     'assets/exams/phy9b-gx-ym1-2026/q20.png',     '第20题图：小球将固定在水平地面上的轻质弹簧压缩至最短情景图');
  setImg('phy9b_gx_ym1_26_q20_ans', 'assets/exams/phy9b-gx-ym1-2026/q20_ans.png', '第20题官方参考作图：球心为作用点，竖直向上弹力F明显长于竖直向下重力G的受力示意图');
  setImg('phy9b_gx_ym1_26_q21',     'assets/exams/phy9b-gx-ym1-2026/q21.png',     '第21题图：防倾斜报警装置重力开关（绕O点自由转动的金属棒a）作图框');
  setImg('phy9b_gx_ym1_26_q21_ans', 'assets/exams/phy9b-gx-ym1-2026/q21_ans.png', '第21题官方参考作图：干路串联电源与电铃接O端、并联L₁/L₂支路分别接重力开关A/B端电路图');
  setImg('phy9b_gx_ym1_26_q22',     'assets/exams/phy9b-gx-ym1-2026/q22.png',     '第22题图：深圳号大型邮轮海上航行实景图');
  setImg('phy9b_gx_ym1_26_q24',     'assets/exams/phy9b-gx-ym1-2026/q24.png',     '第24题图：图甲智能快递分拣机器人、图乙R₁/R₂并联简化电路、图丙R₂-F关系曲线及送件区域阻值表');
  setImg('phy9b_gx_ym1_26_q25',     'assets/exams/phy9b-gx-ym1-2026/q25.png',     '第25题图：探究串联电路电流特点图甲待连实物电路、图乙带鳄鱼夹a/b电压表、图丙电压表盘(6V)及三只电流表A₁/A₂/A₃表盘(均0.5A)');
  setImg('phy9b_gx_ym1_26_q25_ans', 'assets/exams/phy9b-gx-ym1-2026/q25_ans.png', '第25题官方参考解答图：左图(1)完整串联实物连线(A₃负接C、B接电源负N)；右图(6)②标准实验数据记录表');
  setImg('phy9b_gx_ym1_26_q26',     'assets/exams/phy9b-gx-ym1-2026/q26.png',     '第26题图：探究浮力影响因素四步实验图（a铁块浸水、b椭球体测力计放大读数3.8N、c竖放半浸2.4N、d横放半浸2.4N）');
  setImg('phy9b_gx_ym1_26_q27',     'assets/exams/phy9b-gx-ym1-2026/q27.png',     '第27题图：拉力传感器测滑动摩擦力图甲装置及图乙(平放过1s,1.0N)、图丙(侧放)传感器F-t图像');

  // === 2026年5月济南市市中区九年级物理二模真题卷（31幅超清纯白底图，0.324MB） ===
  setImg('phy9b_sz_ym2_26_q1_a',    'assets/exams/phy9b-sz-ym2-2026/q1_a.png',    '第1题选项A：鸡蛋剖面结构图');
  setImg('phy9b_sz_ym2_26_q1_b',    'assets/exams/phy9b-sz-ym2-2026/q1_b.png',    '第1题选项B：西瓜剖面结构图');
  setImg('phy9b_sz_ym2_26_q1_c',    'assets/exams/phy9b-sz-ym2-2026/q1_c.png',    '第1题选项C：面包剖面结构图');
  setImg('phy9b_sz_ym2_26_q1_d',    'assets/exams/phy9b-sz-ym2-2026/q1_d.png',    '第1题选项D：太阳系结构图');
  setImg('phy9b_sz_ym2_26_q2',      'assets/exams/phy9b-sz-ym2-2026/q2.png',      '第2题图：光导纤维内芯、外套及光信号全反射传输示意图');
  setImg('phy9b_sz_ym2_26_q5_a',    'assets/exams/phy9b-sz-ym2-2026/q5_a.png',    '第5题选项A：日常办公/裁缝剪刀');
  setImg('phy9b_sz_ym2_26_q5_b',    'assets/exams/phy9b-sz-ym2-2026/q5_b.png',    '第5题选项B：短刃长柄省力铁皮/修枝剪刀');
  setImg('phy9b_sz_ym2_26_q5_c',    'assets/exams/phy9b-sz-ym2-2026/q5_c.png',    '第5题选项C：长刃短柄普通剪刀');
  setImg('phy9b_sz_ym2_26_q5_d',    'assets/exams/phy9b-sz-ym2-2026/q5_d.png',    '第5题选项D：长刃短柄理发剪刀');
  setImg('phy9b_sz_ym2_26_q6',      'assets/exams/phy9b-sz-ym2-2026/q6.png',      '第6题图：减小摩擦四实例（甲行李箱滚轮、乙磁浮列车、丙轴承滚珠、丁单杠回转减握力）');
  setImg('phy9b_sz_ym2_26_q7',      'assets/exams/phy9b-sz-ym2-2026/q7.png',      '第7题图：东西方向平直公路上汽车落水滴印迹（西侧呈圆形、东侧呈不规整碎溅痕）');
  setImg('phy9b_sz_ym2_26_q9',      'assets/exams/phy9b-sz-ym2-2026/q9.png',      '第9题图：自制指南针（水中漂浮树叶与磁化缝衣针，标注树叶、磁针针尖、水）');
  setImg('phy9b_sz_ym2_26_q10',     'assets/exams/phy9b-sz-ym2-2026/q10.png',     '第10题图：身高体重测量仪（甲实景图、乙含变阻器R₀与压敏电阻R并联原理电路图）');
  setImg('phy9b_sz_ym2_26_q11',     'assets/exams/phy9b-sz-ym2-2026/q11.png',     '第11题图：《天工开物》四幅古籍情景图（甲炒蒸油料、乙耕耘犁地、丙炼煎海卤、丁踏碓舂米）');
  setImg('phy9b_sz_ym2_26_q12',     'assets/exams/phy9b-sz-ym2-2026/q12.png',     '第12题图：并联灯泡L₁/L₂与干路电流表A、L₁支路电流表A₁实物电路图');
  setImg('phy9b_sz_ym2_26_q13',     'assets/exams/phy9b-sz-ym2-2026/q13.png',     '第13题图：山东海阳“暖核一号”核能供热工程电厂内外热传递原理框图');
  setImg('phy9b_sz_ym2_26_q14',     'assets/exams/phy9b-sz-ym2-2026/q14.png',     '第14题图：防洪屋模型（房子与水下基座，水位线高于基座上表面）');
  setImg('phy9b_sz_ym2_26_q15',     'assets/exams/phy9b-sz-ym2-2026/q15.png',     '第15题图：a、b两物体相关物理量过原点y-x线性关系图像（a斜率大于b）');
  setImg('phy9b_sz_ym2_26_q16',     'assets/exams/phy9b-sz-ym2-2026/q16.png',     '第16题图：济南大明湖景区超然楼及平静湖面水中倒影实景图');
  setImg('phy9b_sz_ym2_26_q17',     'assets/exams/phy9b-sz-ym2-2026/q17.png',     '第17题图：医院静脉输液装置示意图（标注闲置针管、输液管、调节器、针管）');
  setImg('phy9b_sz_ym2_26_q19',     'assets/exams/phy9b-sz-ym2-2026/q19.png',     '第19题图：发光杯结构及杯底密封区电源、发光二极管与金属端a/b电路示意图');
  setImg('phy9b_sz_ym2_26_q20',     'assets/exams/phy9b-sz-ym2-2026/q20.png',     '第20题图：无人机无风悬停送外卖（甲无人机配送实景图、乙含外卖重心O作图简图）');
  setImg('phy9b_sz_ym2_26_q20_ans', 'assets/exams/phy9b-sz-ym2-2026/q20_ans.png', '第20题官方参考作图：由外卖重心O竖直向下画实线箭头并标注重力符号G');
  setImg('phy9b_sz_ym2_26_q21_ans', 'assets/exams/phy9b-sz-ym2-2026/q21_ans.png', '第21题官方参考作图：电源、红外开关S₁、光敏开关S₂与灯泡串联电路图');
  setImg('phy9b_sz_ym2_26_q22',     'assets/exams/phy9b-sz-ym2-2026/q22.png',     '第22题表：D608列车（青岛—潍坊—青州市—淄博—济南）时刻与里程表');
  setImg('phy9b_sz_ym2_26_q23',     'assets/exams/phy9b-sz-ym2-2026/q23.png',     '第23题图：“悟空”号全海深AUV无人无缆潜水器实景图');
  setImg('phy9b_sz_ym2_26_q24',     'assets/exams/phy9b-sz-ym2-2026/q24.png',     '第24题图：煮茶器实景图甲、双挡位并联简化电路图乙（R₁/R₂/S₁/S₂）及铭牌参数表');
  setImg('phy9b_sz_ym2_26_q25',     'assets/exams/phy9b-sz-ym2-2026/q25.png',     '第25题图：探究冰熔化规律水浴装置图甲、无水平段温度-时间图乙、表1数据与表2不同浓度盐水凝固点');
  setImg('phy9b_sz_ym2_26_q26',     'assets/exams/phy9b-sz-ym2-2026/q26.png',     '第26题表：表1（小聪、小明、小玲、小莉四同学测盐水密度三步操作对比）及表2小莉测量数据');
  setImg('phy9b_sz_ym2_26_q27',     'assets/exams/phy9b-sz-ym2-2026/q27.png',     '第27题图：探究I-U-R实物电路图甲、残缺数据表图乙、2.0V电压表盘图丙及自动收衣电磁继电器图丁与湿敏电阻曲线图戊');
  setImg('phy9b_sz_ym2_26_q27_ans', 'assets/exams/phy9b-sz-ym2-2026/q27_ans.png', '第27(1)题官方参考改线图：电压表15V接线柱至R右端导线打×，改接3V接线柱至R右端');

  // === 2026年5月济南市历下区九年级物理二模真题卷（22幅超清纯白底图，0.359MB） ===
  setImg('phy9b_lx_ym2_26_q3',      'assets/exams/phy9b-lx-ym2-2026/q3.png',      '第3题图：乒乓球、羽毛球、排球、铅球与初中物理《知识图谱》实物对比图');
  setImg('phy9b_lx_ym2_26_q6',      'assets/exams/phy9b-lx-ym2-2026/q6.png',      '第6题图：密封盒子内浓盐酸烧杯与右上方、右下方石蕊纸花①②扩散实验图');
  setImg('phy9b_lx_ym2_26_q8',      'assets/exams/phy9b-lx-ym2-2026/q8.png',      '第8题图：刷身份证进站情景及A电磁铁、B电磁感应、C通电导体受力、D奥斯特实验四幅原理图');
  setImg('phy9b_lx_ym2_26_q9',      'assets/exams/phy9b-lx-ym2-2026/q9.png',      '第9题图：部分家庭电路简化图（含进户线~220V、未知元件a/b、两孔插座、开关螺口灯及三孔插座）');
  setImg('phy9b_lx_ym2_26_q10',     'assets/exams/phy9b-lx-ym2-2026/q10.png',     '第10题图：弹簧测力计吊合金块浸没在水中(示数F₁)与待测液体中(示数F₂)测密度示意图');
  setImg('phy9b_lx_ym2_26_q12',     'assets/exams/phy9b-lx-ym2-2026/q12.png',     '第12题图：济南智造“行者泰山”人形机器人参加北京亦庄半马赛事图');
  setImg('phy9b_lx_ym2_26_q13',     'assets/exams/phy9b-lx-ym2-2026/q13.png',     '第13题图：四个课本实验图（甲漏斗向上吹气乒乓球、乙金属丝a/b/c/d测电阻、丙加热水沸腾、丁焦耳定律电热烧瓶）');
  setImg('phy9b_lx_ym2_26_q14',     'assets/exams/phy9b-lx-ym2-2026/q14.png',     '第14题图：粗细不同柱形容器中甲、乙液体等压放置图(a)及互换容器后图(b)');
  setImg('phy9b_lx_ym2_26_q15',     'assets/exams/phy9b-lx-ym2-2026/q15.png',     '第15题图：压力传感报警装置串联电路图甲（R₁、压敏电阻R₂、压力显示器）及R₂-F关系曲线图乙');
  setImg('phy9b_lx_ym2_26_q17',     'assets/exams/phy9b-lx-ym2-2026/q17.png',     '第17题图：手机采用闪充技术充电实景图');
  setImg('phy9b_lx_ym2_26_q18',     'assets/exams/phy9b-lx-ym2-2026/q18.png',     '第18题图：《内能》复习思维导图（热传递/比热容①/水冷暖气应用；做功②/内能利用/四冲程内燃机）');
  setImg('phy9b_lx_ym2_26_q19',     'assets/exams/phy9b-lx-ym2-2026/q19.png',     '第19题图：同时倒置的未盖瓶盖塑料瓶A与插有通气吸管的塑料瓶B对比图');
  setImg('phy9b_lx_ym2_26_q20',     'assets/exams/phy9b-lx-ym2-2026/q20.png',     '第20题图：泉城广场喷泉池内水下射灯斜射向水面入射光线作图原图');
  setImg('phy9b_lx_ym2_26_q20_ans', 'assets/exams/phy9b-lx-ym2-2026/q20_ans.png', '第20题参考作图：虚线法线、水中对称反射光线、空气中远离法线偏折折射光线及折射角r标注');
  setImg('phy9b_lx_ym2_26_q21',     'assets/exams/phy9b-lx-ym2-2026/q21.png',     '第21题图：智能门锁电路设计作图框（电源部分已画出）');
  setImg('phy9b_lx_ym2_26_q21_ans', 'assets/exams/phy9b-lx-ym2-2026/q21_ans.png', '第21题参考作图：干路感应开关S，指示灯L独立并联支路，S₁∥S₂再与电动机M串联支路');
  setImg('phy9b_lx_ym2_26_q23',     'assets/exams/phy9b-lx-ym2-2026/q23.png',     '第23题图：我国自主研制的AC332“吉祥鸟”多用途高原型直升机飞行图');
  setImg('phy9b_lx_ym2_26_q24',     'assets/exams/phy9b-lx-ym2-2026/q24.png',     '第24题图：多功能电煮锅实物图甲及高/中/低三档简化电路图乙（220V、R₁、R₂、S₁、单刀双掷开关S₂接A/B）');
  setImg('phy9b_lx_ym2_26_q25',     'assets/exams/phy9b-lx-ym2-2026/q25.png',     '第25题图：探究通电螺线管外部磁场装置甲、铁屑分布乙、小磁针指向丙、三类磁体铁屑A/B/C、地磁场丁及直导线同心圆磁场戊');
  setImg('phy9b_lx_ym2_26_q26',     'assets/exams/phy9b-lx-ym2-2026/q26.png',     '第26题图：伏安法测小灯泡电阻错接实物图甲、0.28A电流表盘图乙及小灯泡U-I图像图丙');
  setImg('phy9b_lx_ym2_26_q26_ans', 'assets/exams/phy9b-lx-ym2-2026/q26_ans.png', '第26题参考作图：(1)电流表负接线柱改接滑动变阻器右上接线柱；(4)与小灯泡关于U=1.5V对称的滑动变阻器U-I曲线');
  setImg('phy9b_lx_ym2_26_q27',     'assets/exams/phy9b-lx-ym2-2026/q27.png',     '第27题图：探究浮力实验甲(4.8N)乙(3.4N)丙(2.8N)丁(2.4N)戊(9等份1/3浸水)及第(4)问阴影表示排开液体体积A/B/C/D对比图');

  // === 2026年5月济南市槐荫区九年级物理二模真题卷（29幅超清纯白底图，0.332MB） ===
  setImg('phy9b_hy_ym2_26_q1',      'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q1.png',      '第1题图：长征十号运载火箭与飞船升空情境及发射塔标注图');
  setImg('phy9b_hy_ym2_26_q3',      'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q3.png',      '第3题图：废纸盒与放大镜自制简易投影仪实物图甲与简化原理图乙');
  setImg('phy9b_hy_ym2_26_q5',      'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q5.png',      '第5题图：二氧化碳(CO2)爆破筒结构与高压气体喷出示意图');
  setImg('phy9b_hy_ym2_26_q6_a',    'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q6_a.png',    '第6题A选项图：轻质拔草器垂直手柄斜向右下施力示意图');
  setImg('phy9b_hy_ym2_26_q6_b',    'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q6_b.png',    '第6题B选项图：轻质拔草器竖直向下施力示意图');
  setImg('phy9b_hy_ym2_26_q6_c',    'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q6_c.png',    '第6题C选项图：轻质拔草器斜向偏竖直右下施力示意图');
  setImg('phy9b_hy_ym2_26_q6_d',    'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q6_d.png',    '第6题D选项图：轻质拔草器水平向右施力示意图');
  setImg('phy9b_hy_ym2_26_q7',      'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q7.png',      '第7题图：空中斜向匀速飞行进行灭蚊消杀作业的无人机');
  setImg('phy9b_hy_ym2_26_q8',      'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q8.png',      '第8题图：四个电磁现象演示实验装置（甲通电导体受力、乙奥斯特实验、丙电磁感应、丁串联电磁铁比匝数）');
  setImg('phy9b_hy_ym2_26_q9',      'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q9.png',      '第9题图：双灯双开关双电流表实物并联电路图');
  setImg('phy9b_hy_ym2_26_q10',     'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q10.png',     '第10题图：水库水位电磁继电器自动报警检测装置原理图');
  setImg('phy9b_hy_ym2_26_q12',     'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q12.png',     '第12题图：马路上行驶的油罐车及尾部拖地导静电铁链');
  setImg('phy9b_hy_ym2_26_q13',     'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q13.png',     '第13题图：中国空间站基本构型（核心舱、实验舱Ⅰ、实验舱Ⅱ、载人飞船与货运飞船）');
  setImg('phy9b_hy_ym2_26_q14',     'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q14.png',     '第14题图：同一鸡蛋在不同浓度盐水中沉底（甲）、悬浮（乙）、漂浮（丙）且液面相平示意图');
  setImg('phy9b_hy_ym2_26_q15',     'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q15.png',     '第15题图：酒精测试仪简化电路图甲及气体传感器阻值随酒精浓度变化图像乙');
  setImg('phy9b_hy_ym2_26_q17',     'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q17.png',     '第17题图：《天工开物》高温铁器浸入冷水淬火工艺插图');
  setImg('phy9b_hy_ym2_26_q18',     'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q18.png',     '第18题图：正午时分水中觅食的白鹤与左侧黑色影子、右侧水中倒影');
  setImg('phy9b_hy_ym2_26_q19',     'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q19.png',     '第19题图：漂浮在水面树叶上的磁化缝衣针自制指南针');
  setImg('phy9b_hy_ym2_26_q20',     'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q20.png',     '第20题图：体育测试原地掷实心球运动轨迹及最高点A位置图');
  setImg('phy9b_hy_ym2_26_q20_ans', 'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q20_ans.png', '第20题官方参考作图：实心球在最高点A所受重力G示意图');
  setImg('phy9b_hy_ym2_26_q21',     'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q21.png',     '第21题图：春晚熊猫机器人实景及答题卡已画出电源示意框');
  setImg('phy9b_hy_ym2_26_q21_ans', 'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q21_ans.png', '第21题官方参考作图：干路开关S1控制并联头部灯L与支路(电动机M+开关S2)电路图');
  setImg('phy9b_hy_ym2_26_q22',     'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q22.png',     '第22题表：金、银、铜、铁常见固体金属密度参考表');
  setImg('phy9b_hy_ym2_26_q23',     'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q23.png',     '第23题图：双脚站立在水平地面上的仿人机器人');
  setImg('phy9b_hy_ym2_26_q24',     'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q24.png',     '第24题图：送餐机器人甲、负重过载保护电路乙、压力传感器R-F图像丙及技术参数表');
  setImg('phy9b_hy_ym2_26_q25',     'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q25.png',     '第25题图：探究电磁感应与双磁体导体棒耦合实验装置（图-1、图-2、图-3）');
  setImg('phy9b_hy_ym2_26_q26',     'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q26.png',     '第26题图：三通接头U形管压强计（图-1～图-4）及玻璃管橡皮膜测盐水密度装置（图-5）');
  setImg('phy9b_hy_ym2_26_q27',     'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q27.png',     '第27题图：探究电流与电阻关系待连线实物图甲及0.40A电流表表盘示数图乙');
  setImg('phy9b_hy_ym2_26_q27_ans', 'assets/exams/phy9b-hy-ym2-2026/phy9b_hy_ym2_26_q27_ans.png', '第27题(1)官方参考连线图：滑动变阻器右下接线柱与电压表负接线柱无交叉完整连线');

  // === 2026年5月济南市天桥区九年级物理二模真题卷（27幅超清纯白底图，0.271MB） ===
  setImg('phy9b_tq_ym2_26_q5_a',    'assets/exams/phy9b-tq-ym2-2026/q5_a.png',    '第5题选项A：手影（光沿直线传播）');
  setImg('phy9b_tq_ym2_26_q5_b',    'assets/exams/phy9b-tq-ym2-2026/q5_b.png',    '第5题选项B：潭清疑水浅（光的折射）');
  setImg('phy9b_tq_ym2_26_q5_c',    'assets/exams/phy9b-tq-ym2-2026/q5_c.png',    '第5题选项C：日晷计时（光沿直线传播）');
  setImg('phy9b_tq_ym2_26_q5_d',    'assets/exams/phy9b-tq-ym2-2026/q5_d.png',    '第5题选项D：潜望镜双平面镜反射光路图');
  setImg('phy9b_tq_ym2_26_q6',      'assets/exams/phy9b-tq-ym2-2026/q6.png',      '第6题图：家庭电路连线图（空气开关、电能表、灯泡开关、两孔与三孔插座）');
  setImg('phy9b_tq_ym2_26_q7_a',    'assets/exams/phy9b-tq-ym2-2026/q7_a.png',    '第7题选项A：奥斯特通电导线使小磁针偏转实验');
  setImg('phy9b_tq_ym2_26_q7_b',    'assets/exams/phy9b-tq-ym2-2026/q7_b.png',    '第7题选项B：导体棒切割磁感线与灵敏电流计（电磁感应）');
  setImg('phy9b_tq_ym2_26_q7_c',    'assets/exams/phy9b-tq-ym2-2026/q7_c.png',    '第7题选项C：探究电磁铁磁性强弱与线圈匝数关系实验');
  setImg('phy9b_tq_ym2_26_q7_d',    'assets/exams/phy9b-tq-ym2-2026/q7_d.png',    '第7题选项D：通电导体棒在磁场中受力运动实验（电动机原理）');
  setImg('phy9b_tq_ym2_26_q9',      'assets/exams/phy9b-tq-ym2-2026/q9.png',      '第9题图：绕O点转动长木板OB、向右匀速运动小车与B端竖直拉力F');
  setImg('phy9b_tq_ym2_26_q10',     'assets/exams/phy9b-tq-ym2-2026/q10.png',     '第10题图：蹦床压力测定装置（甲实景图、乙压敏电阻R与R₁串联原理图、丙R-F关系图像）');
  setImg('phy9b_tq_ym2_26_q12',     'assets/exams/phy9b-tq-ym2-2026/q12.png',     '第12题图：初中物理四联实验（甲放大镜点火柴、乙铁皮罐浇冷水压瘪、丙沸水蒸汽顶活塞、丁电流热效应）');
  setImg('phy9b_tq_ym2_26_q14',     'assets/exams/phy9b-tq-ym2-2026/q14.png',     '第14题图：四联力学实验（甲小车木块惯性、乙杠杆钩码平衡、丙天平称量误调平衡螺母、丁动滑轮提重物）');
  setImg('phy9b_tq_ym2_26_q15',     'assets/exams/phy9b-tq-ym2-2026/q15.png',     '第15题图：文物防盗报警展示台（木板、弹簧、金属片A/B/C与电铃、小灯泡报警电路）');
  setImg('phy9b_tq_ym2_26_q16',     'assets/exams/phy9b-tq-ym2-2026/q16.png',     '第16题图：水面飞行白鹭及其水中倒影实景照片');
  setImg('phy9b_tq_ym2_26_q19',     'assets/exams/phy9b-tq-ym2-2026/q19.png',     '第19题图：电梯超载报警电磁继电器工作原理电路图（含衔铁、触点A/K/B、电动机M、电铃及压敏电阻R₀）');
  setImg('phy9b_tq_ym2_26_q20',     'assets/exams/phy9b-tq-ym2-2026/q20.png',     '第20题图：斜面上静止倾斜烧杯、水平水面及漂浮质地均匀小球');
  setImg('phy9b_tq_ym2_26_q20_ans', 'assets/exams/phy9b-tq-ym2-2026/q20_ans.png', '第20题官方参考作图：从小球球心严格竖直向下画实线箭头并标注G');
  setImg('phy9b_tq_ym2_26_q21',     'assets/exams/phy9b-tq-ym2-2026/q21.png',     '第21题图：学校应急照明灯实物图甲及虚线框内预画内置电源图乙');
  setImg('phy9b_tq_ym2_26_q21_ans', 'assets/exams/phy9b-tq-ym2-2026/q21_ans.png', '第21题官方参考电路图：干路电源与开关S串联控制并联灯泡L₁、L₂');
  setImg('phy9b_tq_ym2_26_q22',     'assets/exams/phy9b-tq-ym2-2026/q22.png',     '第22题图：我国05式两栖步兵战车海面浮渡实景照');
  setImg('phy9b_tq_ym2_26_q23',     'assets/exams/phy9b-tq-ym2-2026/q23.png',     '第23题图：洒水车实景照');
  setImg('phy9b_tq_ym2_26_q24',     'assets/exams/phy9b-tq-ym2-2026/q24.png',     '第24题图：高低温两挡位电热剪刀实景图甲及含刀刃发热丝R₂、R₁、S₁、S₂等效电路图乙');
  setImg('phy9b_tq_ym2_26_q25',     'assets/exams/phy9b-tq-ym2-2026/q25.png',     '第25题图：探究凸透镜成像规律三联图（甲平行光测焦距10.0cm、乙光具座实验、丙近视眼镜调焦）');
  setImg('phy9b_tq_ym2_26_q26',     'assets/exams/phy9b-tq-ym2-2026/q26.png',     '第26题图：探究液体压强影响因素全景图（甲塑料瓶①②、乙橡皮膜A/B、丙丁水与盐水压强计、戊p-h定量直线图像）');
  setImg('phy9b_tq_ym2_26_q27',     'assets/exams/phy9b-tq-ym2-2026/q27.png',     '第27题图：测小灯泡电阻待连实物电路图甲、0.28A电流表表盘图乙及5次实验数据记录表');
  setImg('phy9b_tq_ym2_26_q27_ans', 'assets/exams/phy9b-tq-ym2-2026/q27_ans.png', '第27(1)题官方参考连线图：补连电压表3V接线柱至小灯泡右接线柱');

  // === 2026年5月济南市历城区九年级物理二模真题卷（28幅超清纯白底图，0.429MB） ===
  setImg('phy9b_lc_ym2_26_q3', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q3.png', '第3题 滑冰车在冰面滑行情景图');
  setImg('phy9b_lc_ym2_26_q4', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q4.png', '第4题 雨过天晴操场集合升国旗积水倒影情景图');
  setImg('phy9b_lc_ym2_26_q5', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q5.png', '第5题 放大镜指甲剪修剪指甲情景图');
  setImg('phy9b_lc_ym2_26_q6', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q6.png', '第6题 带USB充电口与总开关的墙壁插座及铭牌参数图');
  setImg('phy9b_lc_ym2_26_q7', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q7.png', '第7题 简易汽轮机模型实验装置图');
  setImg('phy9b_lc_ym2_26_q8', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q8.png', '第8题 碳纳米管微观结构示意图');
  setImg('phy9b_lc_ym2_26_q9', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q9.png', '第9题 古代城门吊桥实景甲及杠杆定滑轮结构简图乙');
  setImg('phy9b_lc_ym2_26_q10', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q10.png', '第10题 串联滑动变阻器双电压表与电流表动态实物电路图');
  setImg('phy9b_lc_ym2_26_q11', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q11.png', '第11题 户外露营帐篷与折叠椅情景图');
  setImg('phy9b_lc_ym2_26_q12', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q12.png', '第12题 “智飞”号智能航行集装箱船航行情景图');
  setImg('phy9b_lc_ym2_26_q13', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q13.png', '第13题 阻力对运动影响、阿基米德原理、重力势能与焦耳定律四实验图');
  setImg('phy9b_lc_ym2_26_q14', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q14.png', '第14题 物理实验知识与生活应用实例对应关系表');
  setImg('phy9b_lc_ym2_26_q15', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q15.png', '第15题 全超导托卡马克核聚变EAST实验装置图甲及内部等离子体图乙');
  setImg('phy9b_lc_ym2_26_q16', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q16.png', '第16题 手工拼豆作品示意图');
  setImg('phy9b_lc_ym2_26_q17', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q17.png', '第17题 机械音乐盒平面镜图甲与内部圆筒簧片构造图乙');
  setImg('phy9b_lc_ym2_26_q18', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q18.png', '第18题 麦收时节簸扬谷物情景图');
  setImg('phy9b_lc_ym2_26_q19', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q19.png', '第19题 干电池通电螺线管磁化铁钉图甲及细线悬挂铁钉指南针图乙');
  setImg('phy9b_lc_ym2_26_q20', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q20.png', '第20题 快递分拣情景图甲与倾斜传送带包裹简化示意图乙');
  setImg('phy9b_lc_ym2_26_q20_ans', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q20_ans.png', '第20题官方参考作图：快递包裹竖直向下重力G=7N示意图');
  setImg('phy9b_lc_ym2_26_q21', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q21.png', '第21题 带照明功能的电动拖地机实物及待画电路电源框图');
  setImg('phy9b_lc_ym2_26_q21_ans', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q21_ans.png', '第21题官方参考作图：电动机与照明灯并联、S₁在干路、S₂在灯支路电路图');
  setImg('phy9b_lc_ym2_26_q22', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q22.png', '第22题 绿色可降解聚乳酸外卖餐盒样品图');
  setImg('phy9b_lc_ym2_26_q23', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q23.png', '第23题 汉代传统独轮车推车送货示意图');
  setImg('phy9b_lc_ym2_26_q24', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q24.png', '第24题 调光台灯图甲、光敏电阻串联电路图乙及R-E关系图像丙');
  setImg('phy9b_lc_ym2_26_q25', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q25.png', '第25题 四磁力块探究影响浮力大小因素六组实验装置图A-F');
  setImg('phy9b_lc_ym2_26_q26', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q26.png', '第26题 探究电流与电压电阻关系实物电路甲、故障表盘乙、1.8V电压表丙及实验数据汇总表');
  setImg('phy9b_lc_ym2_26_q26_ans', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q26_ans.png', '第26(1)题官方参考补线图：电流表0.6接O、开关N接变阻器右下接线柱B');
  setImg('phy9b_lc_ym2_26_q27', 'assets/exams/phy9b-lc-ym2-2026/phy9b_lc_ym2_26_q27.png', '第27题 手摇发电式手电筒图甲及条形磁体在线圈中上下移动电磁感应实验图乙丙丁');

  // === #200 2026年1月济南市历下区九年级（上）期末物理真题卷（22幅超清纯白底图，0.201MB） ===
  setImg('phy9a_lx_fin26_q3',      'assets/exams/phy9a-lx-fin-2026/phy9a_lx_fin26_q3.png',      '第3题图：摩擦带正电的电风扇叶片吸引悬挂轻质小球M示意图');
  setImg('phy9a_lx_fin26_q4',      'assets/exams/phy9a-lx-fin-2026/phy9a_lx_fin26_q4.png',      '第4题图：A电铃电路、B电磁感应装置、C通电导体受力装置、D奥斯特实验四联原理图');
  setImg('phy9a_lx_fin26_q6',      'assets/exams/phy9a-lx-fin-2026/phy9a_lx_fin26_q6.png',      '第6题图：各色光在真空中的波长范围标尺（760nm~400nm，红橙黄绿青蓝紫）');
  setImg('phy9a_lx_fin26_q7',      'assets/exams/phy9a-lx-fin-2026/phy9a_lx_fin26_q7.png',      '第7题图：两节干电池、开关与灯泡L₁、L₂并联实物电路图');
  setImg('phy9a_lx_fin26_q8',      'assets/exams/phy9a-lx-fin-2026/phy9a_lx_fin26_q8.png',      '第8题图：观察碘升华实验的甲酒精灯直接加热与乙热水浴加热碘锤对比装置图');
  setImg('phy9a_lx_fin26_q9',      'assets/exams/phy9a-lx-fin-2026/phy9a_lx_fin26_q9.png',      '第9题表：甲、乙两电热水壶将水加热至90℃所用时间与电能表转数对比表');
  setImg('phy9a_lx_fin26_q10',     'assets/exams/phy9a-lx-fin-2026/phy9a_lx_fin26_q10.png',     '第10题图：含开关S、电流表A、灯泡L、滑动变阻器P及测灯电压表V的动态电路图');
  setImg('phy9a_lx_fin26_q13',     'assets/exams/phy9a-lx-fin-2026/phy9a_lx_fin26_q13.png',     '第13题图：插入A、B两金属片的柠檬水果电池连接电压表测电压示意图');
  setImg('phy9a_lx_fin26_q14',     'assets/exams/phy9a-lx-fin-2026/phy9a_lx_fin26_q14.png',     '第14题图：某金属在100℃~200℃区间内比热容随温度变化的关系曲线网格图');
  setImg('phy9a_lx_fin26_q15',     'assets/exams/phy9a-lx-fin-2026/phy9a_lx_fin26_q15.png',     '第15题图：自动传送带激光遮挡电磁继电器（控制电路、工作电路a/b）及光照度-光敏电阻数据表');
  setImg('phy9a_lx_fin26_q16',     'assets/exams/phy9a-lx-fin-2026/phy9a_lx_fin26_q16.png',     '第16题图：远距离高压输电铁塔实景图');
  setImg('phy9a_lx_fin26_q18',     'assets/exams/phy9a-lx-fin-2026/phy9a_lx_fin26_q18.png',     '第18题图：某用电器①消耗电能大部分输出机械能、小部分输出②的能量流向框图');
  setImg('phy9a_lx_fin26_q19',     'assets/exams/phy9a-lx-fin-2026/phy9a_lx_fin26_q19.png',     '第19题图：干电池与圆柱形磁体组成的神奇金属转框装置图甲及电路示意图乙');
  setImg('phy9a_lx_fin26_q20_ans', 'assets/exams/phy9a-lx-fin-2026/phy9a_lx_fin26_q20_ans.png', '第20题官方参考作图：干路开关S₁与电源，指示灯独立支路并联感应开关S₂与电动机M支路');
  setImg('phy9a_lx_fin26_q21',     'assets/exams/phy9a-lx-fin-2026/phy9a_lx_fin26_q21.png',     '第21题图：待连接的家庭电路火线、零线、地线及带开关三孔插座原图');
  setImg('phy9a_lx_fin26_q21_ans', 'assets/exams/phy9a-lx-fin-2026/phy9a_lx_fin26_q21_ans.png', '第21题官方参考作图：地线接上孔、零线接左孔、火线经开关接三孔插座右孔安全连线图');
  setImg('phy9a_lx_fin26_q23',     'assets/exams/phy9a-lx-fin-2026/phy9a_lx_fin26_q23.png',     '第23题图：含总开关S₁、挡位开关S₂及电热丝R₁、R₂的高低温双挡电烤箱电路简图');
  setImg('phy9a_lx_fin26_q24',     'assets/exams/phy9a-lx-fin-2026/phy9a_lx_fin26_q24.png',     '第24题图：弹簧拉环与竖直滑动变阻器R₂、定值电阻R₁及电表组成的电子拉力测量仪电路图');
  setImg('phy9a_lx_fin26_q25',     'assets/exams/phy9a-lx-fin-2026/phy9a_lx_fin26_q25.png',     '第25题图：探究I-U-R关系未完实物图甲、0.24A电流表表盘图乙及小梅组表一、小丽组表二数据');
  setImg('phy9a_lx_fin26_q25_ans', 'assets/exams/phy9a-lx-fin-2026/phy9a_lx_fin26_q25_ans.png', '第25(1)题官方参考连线图：滑动变阻器右上接线柱接定值电阻左端、电压表3V接线柱接定值电阻右端');
  setImg('phy9a_lx_fin26_q26',     'assets/exams/phy9a-lx-fin-2026/phy9a_lx_fin26_q26.png',     '第26题图：探究通电螺线管外部磁场实验电路甲、小磁针指向乙、电源反向指向丙及细铁屑分布图丁');
  setImg('phy9a_lx_fin26_q27',     'assets/exams/phy9a-lx-fin-2026/phy9a_lx_fin26_q27.png',     '第27题图：风力发电机实景图甲、简化结构图乙、发电功率-风速关系图丙及扇叶长度与夹角实验数据表');

  // === #200里程碑 2026年1月济南市槐荫区九年级（上）期末物理真题卷（18幅超清纯白底图，0.155MB） ===
  setImg('phy9a_hy_fin26_q6',      'assets/exams/phy9a-hy-fin-2026/phy9a_hy_fin26_q6.png',      '第6题图：自制指南针（水中漂浮树叶与磁化缝衣针俯视示意图）');
  setImg('phy9a_hy_fin26_q8',      'assets/exams/phy9a-hy-fin-2026/phy9a_hy_fin26_q8.png',      '第8题图：甲磁极斥力、乙奥斯特实验、丙通电导体受力、丁电磁感应四联实验图');
  setImg('phy9a_hy_fin26_q9',      'assets/exams/phy9a-hy-fin-2026/phy9a_hy_fin26_q9.png',      '第9题图：电源、灯泡L、滑动变阻器AB、开关S、电流表与电压表实物电路图');
  setImg('phy9a_hy_fin26_q10',     'assets/exams/phy9a-hy-fin-2026/phy9a_hy_fin26_q10.png',     '第10题图：由电压表改装的弹簧台秤电路原理图（含R₁分压器与R₂调零变阻器）');
  setImg('phy9a_hy_fin26_q13',     'assets/exams/phy9a-hy-fin-2026/phy9a_hy_fin26_q13.png',     '第13题图：中国古代科技四联图（甲司南、乙走马灯、丙青铜冶炼、丁琥珀拾芥）');
  setImg('phy9a_hy_fin26_q14',     'assets/exams/phy9a-hy-fin-2026/phy9a_hy_fin26_q14.png',     '第14题图：教材四典型实验（甲比热容、乙焦耳定律、丙欧姆定律、丁电阻与材料关系）');
  setImg('phy9a_hy_fin26_q15',     'assets/exams/phy9a-hy-fin-2026/phy9a_hy_fin26_q15.png',     '第15题图：仓库温度报警电磁继电器电路图（含恒压电源控制电路与220V灯/蜂鸣器工作电路）');
  setImg('phy9a_hy_fin26_q18',     'assets/exams/phy9a-hy-fin-2026/phy9a_hy_fin26_q18.png',     '第18题图：通电螺线管、电流表（上正下负）、电源、上方磁感线与右侧小磁针示意图');
  setImg('phy9a_hy_fin26_q20',     'assets/exams/phy9a-hy-fin-2026/phy9a_hy_fin26_q20.png',     '第20题图：手持式电动螺丝刀实景示意图及含电源的待画电路虚线框');
  setImg('phy9a_hy_fin26_q20_ans', 'assets/exams/phy9a-hy-fin-2026/phy9a_hy_fin26_q20_ans.png', '第20题参考作图：电动机M与照明灯并联、S₁在干路、S₂在照明灯支路的标准电路图');
  setImg('phy9a_hy_fin26_q21',     'assets/exams/phy9a-hy-fin-2026/phy9a_hy_fin26_q21.png',     '第21题图：居民楼道声光控开关家庭电路待画虚线框（含火线、零线引出端）');
  setImg('phy9a_hy_fin26_q21_ans', 'assets/exams/phy9a-hy-fin-2026/phy9a_hy_fin26_q21_ans.png', '第21题参考作图：火线经串联开关S光、S声接灯泡后连至零线的安全电路图');
  setImg('phy9a_hy_fin26_q23',     'assets/exams/phy9a-hy-fin-2026/phy9a_hy_fin26_q23.png',     '第23题图：家用蛋糕机图甲及含220V、S₁、S₂、R₁、R₂的双挡加热电路图乙');
  setImg('phy9a_hy_fin26_q24',     'assets/exams/phy9a-hy-fin-2026/phy9a_hy_fin26_q24.png',     '第24题图：潜水深度表简化串联电路图(a)及压敏电阻R_P随深度h变化曲线图(b)');
  setImg('phy9a_hy_fin26_q25',     'assets/exams/phy9a-hy-fin-2026/phy9a_hy_fin26_q25.png',     '第25题图：探究水沸腾装置甲、94℃温度计乙、101℃沸腾曲线丙及液体分子逸出示意图丁');
  setImg('phy9a_hy_fin26_q26',     'assets/exams/phy9a-hy-fin-2026/phy9a_hy_fin26_q26.png',     '第26题图：伏安法未完实物电路图甲、0.40A电流表表盘图乙及单压法测R_x电路图丙');
  setImg('phy9a_hy_fin26_q26_ans', 'assets/exams/phy9a-hy-fin-2026/phy9a_hy_fin26_q26_ans.png', '第26(1)题参考连线图：定值电阻右端分别连接电压表3V接线柱和滑动变阻器右下接线柱');
  setImg('phy9a_hy_fin26_q27',     'assets/exams/phy9a-hy-fin-2026/phy9a_hy_fin26_q27.png',     '第27题图：探究感应电流产生条件实验甲乙丙及光滑导轨金属杆发电机模型图丁');

  // === #201 2026年5月济南市高新区九年级物理二模真题卷（37幅超清纯白底图，0.292MB） ===
  setImg('phy9b_gx_ym2_26_q1',      'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q1.png');
  setImg('phy9b_gx_ym2_26_q2',      'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q2.png');
  setImg('phy9b_gx_ym2_26_q3_a',    'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q3_a.png');
  setImg('phy9b_gx_ym2_26_q3_b',    'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q3_b.png');
  setImg('phy9b_gx_ym2_26_q3_c',    'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q3_c.png');
  setImg('phy9b_gx_ym2_26_q3_d',    'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q3_d.png');
  setImg('phy9b_gx_ym2_26_q4',      'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q4.png');
  setImg('phy9b_gx_ym2_26_q5',      'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q5.png');
  setImg('phy9b_gx_ym2_26_q5_a',    'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q5_a.png');
  setImg('phy9b_gx_ym2_26_q5_b',    'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q5_b.png');
  setImg('phy9b_gx_ym2_26_q5_c',    'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q5_c.png');
  setImg('phy9b_gx_ym2_26_q5_d',    'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q5_d.png');
  setImg('phy9b_gx_ym2_26_q7',      'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q7.png');
  setImg('phy9b_gx_ym2_26_q8',      'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q8.png');
  setImg('phy9b_gx_ym2_26_q9',      'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q9.png');
  setImg('phy9b_gx_ym2_26_q10',     'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q10.png');
  setImg('phy9b_gx_ym2_26_q10_a',   'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q10_a.png');
  setImg('phy9b_gx_ym2_26_q10_b',   'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q10_b.png');
  setImg('phy9b_gx_ym2_26_q10_c',   'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q10_c.png');
  setImg('phy9b_gx_ym2_26_q10_d',   'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q10_d.png');
  setImg('phy9b_gx_ym2_26_q12',     'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q12.png');
  setImg('phy9b_gx_ym2_26_q13',     'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q13.png');
  setImg('phy9b_gx_ym2_26_q14',     'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q14.png');
  setImg('phy9b_gx_ym2_26_q15',     'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q15.png');
  setImg('phy9b_gx_ym2_26_q16',     'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q16.png');
  setImg('phy9b_gx_ym2_26_q17',     'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q17.png');
  setImg('phy9b_gx_ym2_26_q19',     'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q19.png');
  setImg('phy9b_gx_ym2_26_q20',     'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q20.png');
  setImg('phy9b_gx_ym2_26_q20_ans', 'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q20_ans.png');
  setImg('phy9b_gx_ym2_26_q21_ans', 'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q21_ans.png');
  setImg('phy9b_gx_ym2_26_q23',     'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q23.png');
  setImg('phy9b_gx_ym2_26_q24',     'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q24.png');
  setImg('phy9b_gx_ym2_26_q25',     'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q25.png');
  setImg('phy9b_gx_ym2_26_q26',     'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q26.png');
  setImg('phy9b_gx_ym2_26_q26_ans', 'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q26_ans.png');
  setImg('phy9b_gx_ym2_26_q27',     'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q27.png');
  setImg('phy9b_gx_ym2_26_q27_ans', 'assets/exams/phy9b-gx-ym2-2026/phy9b_gx_ym2_26_q27_ans.png');

  // === #202 2026年6月济南市历下区八年级（下）期末数学真题卷（12幅纯矢量极简超清图，0.062MB） ===
  setImg('math8b_lx_fin26_q1',  'assets/exams/math8b-lx-fin-2026/q1.png',  '第1题图：菱形ABCD与对角线BD');
  setImg('math8b_lx_fin26_q4',  'assets/exams/math8b-lx-fin-2026/q4.png',  '第4题图：矩形ABCD木框推动得到平行四边形A\'BCD\'及角α');
  setImg('math8b_lx_fin26_q6',  'assets/exams/math8b-lx-fin-2026/q6.png',  '第6题图：四个标注部分角度数的平行四边形A、B、C、D');
  setImg('math8b_lx_fin26_q9',  'assets/exams/math8b-lx-fin-2026/q9.png',  '第9题图：正方形ABCD四顶点圆弧（图1）与内嵌阴影正八边形P₁…P₈（图2）');
  setImg('math8b_lx_fin26_q10', 'assets/exams/math8b-lx-fin-2026/q10.png', '第10题图：Rt△ABC分割（图1）、△DBE旋转180°至△DCG（图2）及△AFC平移至△EHG（图3）');
  setImg('math8b_lx_fin26_q12', 'assets/exams/math8b-lx-fin-2026/q12.png', '第12题图：小颖语文、数学、英语、物理、道法、历史六科“发挥水平”雷达图');
  setImg('math8b_lx_fin26_q14', 'assets/exams/math8b-lx-fin-2026/q14.png', '第14题图：菱形ABCD对角线交于O、DE⊥BC于E并连接OE');
  setImg('math8b_lx_fin26_q15', 'assets/exams/math8b-lx-fin-2026/q15.png', '第15题图：矩形ABCD中点E、F及线段BE、EF、BD示意图');
  setImg('math8b_lx_fin26_q19', 'assets/exams/math8b-lx-fin-2026/q19.png', '第19题图：等腰△ABC、BC中点D及平行四边形ABDE、四边形ADCE示意图');
  setImg('math8b_lx_fin26_q22', 'assets/exams/math8b-lx-fin-2026/q22.png', '第22题图：等腰Rt△ABC沿直线向右匀速穿过矩形DEFG（初始图1与运动过程图2）');
  setImg('math8b_lx_fin26_q24', 'assets/exams/math8b-lx-fin-2026/q24.png', '第24题图：正方形ABCD中点M、CG⊥DM于H（图1）、BE∥CH（图2）与连接AE（图3）');
  setImg('math8b_lx_fin26_q25', 'assets/exams/math8b-lx-fin-2026/q25.png', '第25题图：菱形ABCD与AB中点M构造四边形AFBE（一般菱形图1、菱形AFBE图2、正方形图3）');

  // === #203 2026年1月济南市天桥区九年级（上）期末数学真题卷（16幅纯矢量极简超清图，0.072MB） ===
  setImg('math9a_tq_fin26_q1',  'assets/exams/math9a-tq-fin-2026/q1.png');
  setImg('math9a_tq_fin26_q2',  'assets/exams/math9a-tq-fin-2026/q2.png');
  setImg('math9a_tq_fin26_q5',  'assets/exams/math9a-tq-fin-2026/q5.png');
  setImg('math9a_tq_fin26_q6',  'assets/exams/math9a-tq-fin-2026/q6.png');
  setImg('math9a_tq_fin26_q9',  'assets/exams/math9a-tq-fin-2026/q9.png');
  setImg('math9a_tq_fin26_q10', 'assets/exams/math9a-tq-fin-2026/q10.png');
  setImg('math9a_tq_fin26_q13', 'assets/exams/math9a-tq-fin-2026/q13.png');
  setImg('math9a_tq_fin26_q15', 'assets/exams/math9a-tq-fin-2026/q15.png');
  setImg('math9a_tq_fin26_q18', 'assets/exams/math9a-tq-fin-2026/q18.png');
  setImg('math9a_tq_fin26_q19', 'assets/exams/math9a-tq-fin-2026/q19.png');
  setImg('math9a_tq_fin26_q20', 'assets/exams/math9a-tq-fin-2026/q20.png');
  setImg('math9a_tq_fin26_q21', 'assets/exams/math9a-tq-fin-2026/q21.png');
  setImg('math9a_tq_fin26_q22', 'assets/exams/math9a-tq-fin-2026/q22.png');
  setImg('math9a_tq_fin26_q23', 'assets/exams/math9a-tq-fin-2026/q23.png');
  setImg('math9a_tq_fin26_q24', 'assets/exams/math9a-tq-fin-2026/q24.png');
  setImg('math9a_tq_fin26_q25', 'assets/exams/math9a-tq-fin-2026/q25.png');

  // === #204 2026年1月济南市历城区九年级（上）期末物理真题卷（25幅纯白底超清图，0.446MB） ===
  setImg('phy9a_lc_fin26_q2',      'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q2.png',      '第2题图：打磨钢轨(甲)、压缩空气引火仪(乙)、滑滑梯(丙)、水蒸气顶锅盖(丁)与汽油机做功冲程(图1)');
  setImg('phy9a_lc_fin26_q3',      'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q3.png',      '第3题图：福建舰航空母舰及A奥斯特、B通电导体受力、C电磁铁匝数、D电磁感应四实验');
  setImg('phy9a_lc_fin26_q4',      'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q4.png',      '第4题图：银纳米线微观结构图');
  setImg('phy9a_lc_fin26_q5',      'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q5.png',      '第5题图：摩擦纳米发电装置（材料一、材料二与电流表正偏）');
  setImg('phy9a_lc_fin26_q7',      'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q7.png',      '第7题图：安全用电四场景（甲测电笔、乙湿布擦屏、丙充电桩充电、丁漏电保护器）');
  setImg('phy9a_lc_fin26_q8',      'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q8.png',      '第8题图：并联电路实物图（L₁、L₂、S₁、S₂、电流表A与电压表V）');
  setImg('phy9a_lc_fin26_q9',      'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q9.png',      '第9题图：探究电流与电阻关系实物电路图');
  setImg('phy9a_lc_fin26_q10',     'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q10.png',     '第10题图：大气污染物浓度监测电路(甲)与气敏电阻R-浓度图像(乙)');
  setImg('phy9a_lc_fin26_q11',     'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q11.png',     '第11题图：干冰投入热水产生“白云”现象');
  setImg('phy9a_lc_fin26_q12',     'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q12.png',     '第12题图：教材四大实验（甲水沸腾加盖、乙电阻丝板、丙焦耳定律、丁滑动变阻器调光）');
  setImg('phy9a_lc_fin26_q13',     'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q13.png',     '第13题图：中国科技四图（甲空间站帆板、乙鹊桥二号与嫦娥六号、丙CR450动车组、丁龙芯3A6000芯片）');
  setImg('phy9a_lc_fin26_q14',     'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q14.png',     '第14题图：电与磁原理与应用四组对应（A地磁场↔指南针、B通电受力↔电流表、C奥斯特↔电铃、D电磁感应↔动圈式扬声器）');
  setImg('phy9a_lc_fin26_q15',     'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q15.png',     '第15题图：家庭燃气报警器电磁继电器电路示意图');
  setImg('phy9a_lc_fin26_q18',     'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q18.png',     '第18题图：饮水机加热与保温两挡位内部电路简化图');
  setImg('phy9a_lc_fin26_q20',     'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q20.png',     '第20题图：可调亮度台灯（调光旋钮与按动开关）及220V电源作图框');
  setImg('phy9a_lc_fin26_q20_ans', 'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q20_ans.png', '第20题参考作图：220V电源与开关S、灯泡L、滑动变阻器R串联电路图');
  setImg('phy9a_lc_fin26_q21',     'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q21.png',     '第21题图：智能纸巾盒及220V电源作图框');
  setImg('phy9a_lc_fin26_q21_ans', 'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q21_ans.png', '第21题参考作图：干路开关S₁控制指示灯L与（S₂+电动机M）并联电路图');
  setImg('phy9a_lc_fin26_q22',     'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q22.png',     '第22题图：老式12V车用大灯灯泡(甲)及其I-U特性曲线(乙)');
  setImg('phy9a_lc_fin26_q23',     'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q23.png',     '第23题图：新款煮茶器铭牌参数表与实物图');
  setImg('phy9a_lc_fin26_q24',     'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q24.png',     '第24题图：空气炸锅实物图(甲)及高低温双挡位内部电路图(乙)');
  setImg('phy9a_lc_fin26_q25',     'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q25.png',     '第25题图：热敏电阻探究电路(甲)、毫安表3mA表盘(乙)及阻值-温度数据表');
  setImg('phy9a_lc_fin26_q25_ans', 'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q25_ans.png', '第25(1)题参考补线图：电压表“−”接热敏电阻左端，电源“+”接变阻器左下端');
  setImg('phy9a_lc_fin26_q26',     'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q26.png',     '第26题图：按压手电筒(甲)、电磁感应装置(乙)、右手定则(图1)、交流发电机线圈(图2)及10组实验记录表');
  setImg('phy9a_lc_fin26_q27',     'assets/exams/phy9a-lc-fin-2026/phy9a_lc_fin26_q27.png',     '第27题图：通电螺线管铁屑与小磁针磁场探究(甲乙丙丁)及双线无感绕法(戊)');

  // === #205 2026年1月济南市市中区九年级（上）期末数学真题卷（27幅纯矢量8-bit灰度超清图，0.104MB） ===
  setImg('math9a_sz_fin26_q1_stem', 'assets/exams/math9a-sz-fin-2026/q1_stem.png', '第1题图：六根鲁班锁（图1）及其单个榫卯构件等轴测图与正面方向（图2）');
  setImg('math9a_sz_fin26_q1_a',    'assets/exams/math9a-sz-fin-2026/q1_a.png',    '第1题选项A：纯实线矩形');
  setImg('math9a_sz_fin26_q1_b',    'assets/exams/math9a-sz-fin-2026/q1_b.png',    '第1题选项B：中间带水平虚线的矩形（正确左视图）');
  setImg('math9a_sz_fin26_q1_c',    'assets/exams/math9a-sz-fin-2026/q1_c.png',    '第1题选项C：两条竖实线三分的矩形（俯视图）');
  setImg('math9a_sz_fin26_q1_d',    'assets/exams/math9a-sz-fin-2026/q1_d.png',    '第1题选项D：U形凹槽轮廓（主视图）');
  setImg('math9a_sz_fin26_q5',      'assets/exams/math9a-sz-fin-2026/q5.png',      '第5题图：摸红球频率随试验次数变化的折线统计图（稳定于0.4）');
  setImg('math9a_sz_fin26_q6',      'assets/exams/math9a-sz-fin-2026/q6.png',      '第6题图：4×4正方形格点网格中的△ABC求tan∠ABC');
  setImg('math9a_sz_fin26_q7',      'assets/exams/math9a-sz-fin-2026/q7.png',      '第7题图：杠杆撬石头示意图甲与直角相似几何模型乙');
  setImg('math9a_sz_fin26_q8',      'assets/exams/math9a-sz-fin-2026/q8.png',      '第8题图：⊙O直径AC、∠ACB=65°与同弧圆周角∠D');
  setImg('math9a_sz_fin26_q9_a',    'assets/exams/math9a-sz-fin-2026/q9_a.png',    '第9题选项A：一三象限双曲线与负斜率负截距直线');
  setImg('math9a_sz_fin26_q9_b',    'assets/exams/math9a-sz-fin-2026/q9_b.png',    '第9题选项B：一三象限双曲线与正斜率正截距直线');
  setImg('math9a_sz_fin26_q9_c',    'assets/exams/math9a-sz-fin-2026/q9_c.png',    '第9题选项C：二四象限双曲线与负斜率负截距直线');
  setImg('math9a_sz_fin26_q9_d',    'assets/exams/math9a-sz-fin-2026/q9_d.png',    '第9题选项D：一三象限双曲线与负斜率正截距直线');
  setImg('math9a_sz_fin26_q10',     'assets/exams/math9a-sz-fin-2026/q10.png',     '第10题图：对称轴为x=-1、过A(-3,0)与B的开口向下抛物线');
  setImg('math9a_sz_fin26_q12',     'assets/exams/math9a-sz-fin-2026/q12.png',     '第12题图：以O为位似中心按1:3缩小△ABC得到△A\'B\'C\'');
  setImg('math9a_sz_fin26_q13',     'assets/exams/math9a-sz-fin-2026/q13.png',     '第13题图：跨第一、二象限双曲线y=k/x与y=6/x的矩形ABCD');
  setImg('math9a_sz_fin26_q14',     'assets/exams/math9a-sz-fin-2026/q14.png',     '第14题图：正八边形ABCDEFGH与正方形GHIJ及以H为圆心的阴影扇形HAI');
  setImg('math9a_sz_fin26_q15',     'assets/exams/math9a-sz-fin-2026/q15.png',     '第15题图：∠ACB=90°、D为BC中点、BD绕B顺时针旋转60°得BE求AE最大值');
  setImg('math9a_sz_fin26_q17',     'assets/exams/math9a-sz-fin-2026/q17.png',     '第17题图：Rt△ABC中DE⊥AB于E求AD长');
  setImg('math9a_sz_fin26_q18',     'assets/exams/math9a-sz-fin-2026/q18.png',     '第18题图：轮船装货日装载量y与天数x反比例函数过点(8,50)图象');
  setImg('math9a_sz_fin26_q19',     'assets/exams/math9a-sz-fin-2026/q19.png',     '第19题图：四位中国数学家纪念邮票卡片A刘徽、B祖冲之、C华罗庚、D陈景润');
  setImg('math9a_sz_fin26_q20',     'assets/exams/math9a-sz-fin-2026/q20.png',     '第20题图：倾斜屋顶热水器示意图（图1）与侧面几何建模图（图2，22°与30°）');
  setImg('math9a_sz_fin26_q21',     'assets/exams/math9a-sz-fin-2026/q21.png',     '第21题图：⊙O直径AB、外接△ABC及切线EF∥AC证明与求半径图');
  setImg('math9a_sz_fin26_q22',     'assets/exams/math9a-sz-fin-2026/q22.png',     '第22题图：120cm铁丝制作的“日”字型矩形框架ABCD');
  setImg('math9a_sz_fin26_q23',     'assets/exams/math9a-sz-fin-2026/q23.png',     '第23题图：一次函数与反比例函数交点A、B及△OAB、△PCD相似原图与备用图');
  setImg('math9a_sz_fin26_q24',     'assets/exams/math9a-sz-fin-2026/q24.png',     '第24题图：抛物线y=-3/4x²+bx+c与直线y=kx+2交点E、F原图与备用图');
  setImg('math9a_sz_fin26_q25',     'assets/exams/math9a-sz-fin-2026/q25.png',     '第25题图：等腰△ABC手拉手旋转探究图1（α=60°）、图2（α=90°）与图3（中位线EF）');

  // === #206 2025年11月济南市历城区九年级（上）期中数学真题卷（25幅纯矢量极简超清图，0.069MB） ===
  setImg('math9a_lc_mid25_q1_stem', 'assets/exams/math9a-lc-mid-2025/q1_stem.png', '第1题图：带凹槽机器零件立体示意图（箭头标示正面）');
  setImg('math9a_lc_mid25_q1_a',    'assets/exams/math9a-lc-mid-2025/q1_a.png',    '第1题选项A：U形主视图');
  setImg('math9a_lc_mid25_q1_b',    'assets/exams/math9a-lc-mid-2025/q1_b.png',    '第1题选项B：中间带水平虚线的长方形（左视图）');
  setImg('math9a_lc_mid25_q1_c',    'assets/exams/math9a-lc-mid-2025/q1_c.png',    '第1题选项C：中间带水平实线的长方形');
  setImg('math9a_lc_mid25_q1_d',    'assets/exams/math9a-lc-mid-2025/q1_d.png',    '第1题选项D：三等分竖条长方形（俯视图）');
  setImg('math9a_lc_mid25_q2',      'assets/exams/math9a-lc-mid-2025/q2.png',      '第2题图：△ABC中DE平行BC的A字型相似图');
  setImg('math9a_lc_mid25_q4',      'assets/exams/math9a-lc-mid-2025/q4.png',      '第4题图：平面直角坐标系中的菱形ABCO');
  setImg('math9a_lc_mid25_q6',      'assets/exams/math9a-lc-mid-2025/q6.png',      '第6题图：平行四边形ABCD中AE与BD交于F的8字相似图');
  setImg('math9a_lc_mid25_q7_a',    'assets/exams/math9a-lc-mid-2025/q7_a.png',    '第7题选项A：双曲线在一三象限，直线过一三四象限');
  setImg('math9a_lc_mid25_q7_b',    'assets/exams/math9a-lc-mid-2025/q7_b.png',    '第7题选项B：双曲线在二四象限，直线过二三四象限');
  setImg('math9a_lc_mid25_q7_c',    'assets/exams/math9a-lc-mid-2025/q7_c.png',    '第7题选项C：双曲线在二四象限，直线过一二四象限');
  setImg('math9a_lc_mid25_q7_d',    'assets/exams/math9a-lc-mid-2025/q7_d.png',    '第7题选项D：双曲线在二四象限，直线过一二三象限');
  setImg('math9a_lc_mid25_q8',      'assets/exams/math9a-lc-mid-2025/q8.png',      '第8题图：四角剪去等大正方形的8×5矩形纸板折盒示意图');
  setImg('math9a_lc_mid25_q9',      'assets/exams/math9a-lc-mid-2025/q9.png',      '第9题图：Rt△ABC截取BD=BC与作AD垂直平分线MN的尺规作图');
  setImg('math9a_lc_mid25_q10',     'assets/exams/math9a-lc-mid-2025/q10.png',     '第10题图：反比例函数第二象限图象上AC⊥AB且CD∥AB示意图');
  setImg('math9a_lc_mid25_q14',     'assets/exams/math9a-lc-mid-2025/q14.png',     '第14题图：双曲线y=-1/x与y=2/x跨象限矩形ABCD及△BCE面积图');
  setImg('math9a_lc_mid25_q15',     'assets/exams/math9a-lc-mid-2025/q15.png',     '第15题图：矩形ABCD沿BE翻折△ABE得△A′BE与BD交于F示意图');
  setImg('math9a_lc_mid25_q17',     'assets/exams/math9a-lc-mid-2025/q17.png',     '第17题图：菱形ABCD中边BC、CD上的点E、F与线段AE、AF');
  setImg('math9a_lc_mid25_q18',     'assets/exams/math9a-lc-mid-2025/q18.png',     '第18题图：[-5,5]×[-5,5]平面直角坐标系网格与△ABC');
  setImg('math9a_lc_mid25_q19',     'assets/exams/math9a-lc-mid-2025/q19.png',     '第19题图：Rt△ABC斜边上的高CD双垂直射影图');
  setImg('math9a_lc_mid25_q20',     'assets/exams/math9a-lc-mid-2025/q20.png',     '第20题图：四个球类运动喜爱人数不完整条形统计图与扇形统计图');
  setImg('math9a_lc_mid25_q21',     'assets/exams/math9a-lc-mid-2025/q21.png',     '第21题图：平面镜反射结合45°仰角测量高楼OE高度示意图');
  setImg('math9a_lc_mid25_q23',     'assets/exams/math9a-lc-mid-2025/q23.png',     '第23题图：Rt△ABC双动点P、Q运动及平行线PD示意图（含备用图）');
  setImg('math9a_lc_mid25_q24',     'assets/exams/math9a-lc-mid-2025/q24.png',     '第24题图：直线l₁(y=x)与l₂相交于A(2,2)的坐标系图（含备用图）');
  setImg('math9a_lc_mid25_q25',     'assets/exams/math9a-lc-mid-2025/q25.png',     '第25题图：等腰直角手拉手图1、作正方形图2与矩形外点P求PB最值图3');

  // === #207 2026年4月济南市历下区八年级（下）期中数学真题卷（11幅纯矢量极简超清图，0.045MB） ===
  setImg('math8b_lx_mid26_q1',  'assets/exams/math8b-lx-mid-2026/q1.png',  '第1题图：平行四边形ABCD（∠A=125°求∠B）');
  setImg('math8b_lx_mid26_q5',  'assets/exams/math8b-lx-mid-2026/q5.png',  '第5题图：平面直角坐标系xOy中以原点O为对角线交点的平行四边形ABCD');
  setImg('math8b_lx_mid26_q8',  'assets/exams/math8b-lx-mid-2026/q8.png',  '第8题图：直角梯形ABCD中CD中点E、连接AE延长交BC延长线于F');
  setImg('math8b_lx_mid26_q10', 'assets/exams/math8b-lx-mid-2026/q10.png', '第10题图：△ABC中位线DE与MN绕D、E旋转180°拼成平行四边形（图1与图2）');
  setImg('math8b_lx_mid26_q14', 'assets/exams/math8b-lx-mid-2026/q14.png', '第14题图：边长a、b拼成大长方形直观解释因式分解3a²+4ab+b²=(3a+b)(a+b)');
  setImg('math8b_lx_mid26_q15', 'assets/exams/math8b-lx-mid-2026/q15.png', '第15题图：∠BAD=120°的平行四边形ABCD中AF、EC中点M、N连线MN');
  setImg('math8b_lx_mid26_q19', 'assets/exams/math8b-lx-mid-2026/q19.png', '第19题图：平行四边形ABCD对角线AC与垂线BE⊥AC、DF⊥AC');
  setImg('math8b_lx_mid26_q20', 'assets/exams/math8b-lx-mid-2026/q20.png', '第20题图：《九章算术》圆环形内圆与外圆同心圆示意图');
  setImg('math8b_lx_mid26_q21', 'assets/exams/math8b-lx-mid-2026/q21.png', '第21题图：7×7方格纸格点A、B、C与外点P作图题原图及备用图');
  setImg('math8b_lx_mid26_q24', 'assets/exams/math8b-lx-mid-2026/q24.png', '第24题图：平行四边形ABCD沿射线AD、BC双动点E、F与对角线BD中点O');
  setImg('math8b_lx_mid26_q25', 'assets/exams/math8b-lx-mid-2026/q25.png', '第25题图：等腰梯形平移腰图1、延长CD至P求BP图2与Rt△ABC中BE与DC关系图3');

  // === #208 2026年4月济南市槐荫区八年级（下）期中数学真题卷（12幅纯矢量极简超清图，0.053MB） ===
  setImg('math8b_hy_mid26_q5',  'assets/exams/math8b-hy-mid-2026/q5.png',  '第5题图：等腰梯形ABCD（AD∥BC，AB=DC，∠B=60°）');
  setImg('math8b_hy_mid26_q6',  'assets/exams/math8b-hy-mid-2026/q6.png',  '第6题图：平行四边形ABCD中∠BAD平分线AE交BC于E');
  setImg('math8b_hy_mid26_q8',  'assets/exams/math8b-hy-mid-2026/q8.png',  '第8题图：△ABC三边中点D、E、F及中位线DE、EF构成的四边形DBFE');
  setImg('math8b_hy_mid26_q10', 'assets/exams/math8b-hy-mid-2026/q10.png', '第10题图：平行四边形ABCD中∠DBC=45°、DE⊥BC于E、BF⊥CD于F并交AD延长线于G');
  setImg('math8b_hy_mid26_q13', 'assets/exams/math8b-hy-mid-2026/q13.png', '第13题图：正八边形交通“停”字标志牌（图1）及其正八边形几何轮廓（图2）');
  setImg('math8b_hy_mid26_q15', 'assets/exams/math8b-hy-mid-2026/q15.png', '第15题图：菱形ABCD对角线AC、BD垂直相交于点E');
  setImg('math8b_hy_mid26_q16', 'assets/exams/math8b-hy-mid-2026/q16.png', '第16题图：∠B=60°的菱形ABCD中BC中点E、AB上动点F与等边△EFG及线段CG');
  setImg('math8b_hy_mid26_q20', 'assets/exams/math8b-hy-mid-2026/q20.png', '第20题图：四边形ABCD连结对角线AC并标注内错角∠1、∠2');
  setImg('math8b_hy_mid26_q21', 'assets/exams/math8b-hy-mid-2026/q21.png', '第21题图：菱形ABCD中AB、BC中点E、F及线段DE、DF');
  setImg('math8b_hy_mid26_q22', 'assets/exams/math8b-hy-mid-2026/q22.png', '第22题图：▱ABCD对角线交于O、∠ADB=90°、AB中点E及中位线OE');
  setImg('math8b_hy_mid26_q25', 'assets/exams/math8b-hy-mid-2026/q25.png', '第25题图：平面直角坐标系中▱ABCD、线段OD与直线AE交于F（含备用图）');
  setImg('math8b_hy_mid26_q26', 'assets/exams/math8b-hy-mid-2026/q26.png', '第26题图：平行四边形纸片ABCD沿AE折叠△ADE的三幅探究图（图1、图2、图3）');

  // === #209 2025年7月济南市历下区八年级（下）期末数学真题卷（14幅纯矢量极简超清图，0.061MB） ===
  setImg('math8b_lx_fin25_q1',  'assets/exams/math8b-lx-fin-2025/q1.png',  '第1题图：四幅人工智能App图标A、B、C、D（中心对称图形辨析）');
  setImg('math8b_lx_fin25_q6',  'assets/exams/math8b-lx-fin-2025/q6.png',  '第6题图：△ABC及AC、BC中点D、E连线DE（中位线求角）');
  setImg('math8b_lx_fin25_q8',  'assets/exams/math8b-lx-fin-2025/q8.png',  '第8题图：梯子AB斜靠墙面AC与地面BC、中点P示意图');
  setImg('math8b_lx_fin25_q9',  'assets/exams/math8b-lx-fin-2025/q9.png',  '第9题图：▱ABCD绕顶点A顺时针旋转得▱AB′C′D′且C′D′过点D');
  setImg('math8b_lx_fin25_q10', 'assets/exams/math8b-lx-fin-2025/q10.png', '第10题图：正方形ABCD（图1）及动点P路程x与y=PB/PD函数图象（图2）');
  setImg('math8b_lx_fin25_q12', 'assets/exams/math8b-lx-fin-2025/q12.png', '第12题图：蜜蜂蜂巢七连正六边形结构（图1）与正六边形ABCDEF对角线AD（图2）');
  setImg('math8b_lx_fin25_q13', 'assets/exams/math8b-lx-fin-2025/q13.png', '第13题图：平面直角坐标系xOy中的平行四边形ABCD');
  setImg('math8b_lx_fin25_q15', 'assets/exams/math8b-lx-fin-2025/q15.png', '第15题图：正方形ABCD沿射线AB平移得A′B′C′D′、对角线AC′与阴影梯形');
  setImg('math8b_lx_fin25_q18', 'assets/exams/math8b-lx-fin-2025/q18.png', '第18题图：菱形ABCD中DE⊥AB于E、DF⊥BC于F');
  setImg('math8b_lx_fin25_q20', 'assets/exams/math8b-lx-fin-2025/q20.png', '第20题图：10×10正方形网格中格点△ABC及对称中心点O');
  setImg('math8b_lx_fin25_q21', 'assets/exams/math8b-lx-fin-2025/q21.png', '第21题图：篮球场运动区（阴影28m×15m）与四周等宽缓冲区（空白）示意图');
  setImg('math8b_lx_fin25_q22', 'assets/exams/math8b-lx-fin-2025/q22.png', '第22题图：矩形ABCD对角线交于O、菱形OCED、OE交CD于F及DE中点G');
  setImg('math8b_lx_fin25_q23', 'assets/exams/math8b-lx-fin-2025/q23.png', '第23题图：直角梯形ABCD中动点P沿DA、动点M沿BC相向运动示意图');
  setImg('math8b_lx_fin25_q25', 'assets/exams/math8b-lx-fin-2025/q25.png', '第25题图：矩形ABCD顺时针旋转探究图1（α=90°）、图2（90°<α<180°）与Rt△BCD旋转中点菱形图3');

  // === #210 2024年6月济南市高新区八年级（下）期末数学真题卷（18幅纯矢量极简超清图，0.052MB） ===
  setImg('math8b_gx_fin24_q1_a',    'assets/exams/math8b-gx-fin-2024/q1_a.png',    '第1题选项A：周易坎卦符号（断—连—断，中心对称图形）');
  setImg('math8b_gx_fin24_q1_b',    'assets/exams/math8b-gx-fin-2024/q1_b.png',    '第1题选项B：周易兑卦符号（断—连—连）');
  setImg('math8b_gx_fin24_q1_c',    'assets/exams/math8b-gx-fin-2024/q1_c.png',    '第1题选项C：周易震卦符号（断—断—连）');
  setImg('math8b_gx_fin24_q1_d',    'assets/exams/math8b-gx-fin-2024/q1_d.png',    '第1题选项D：周易巽卦符号（连—连—断）');
  setImg('math8b_gx_fin24_q5',      'assets/exams/math8b-gx-fin-2024/q5.png',      '第5题图：4×4单位正方形网格中的△ABC及中位线DE');
  setImg('math8b_gx_fin24_q9',      'assets/exams/math8b-gx-fin-2024/q9.png',      '第9题图：平行四边形ABCD中延长CD至E、BC至F且AE∥BD示意图');
  setImg('math8b_gx_fin24_q10',     'assets/exams/math8b-gx-fin-2024/q10.png',     '第10题图：Rt△ABC中点E在AC上，BE绕B顺时针旋转60°至F求CF最小值');
  setImg('math8b_gx_fin24_q12',     'assets/exams/math8b-gx-fin-2024/q12.png',     '第12题图：学校餐厅四座相对餐桌纯矢量示意图');
  setImg('math8b_gx_fin24_q13',     'assets/exams/math8b-gx-fin-2024/q13.png',     '第13题图：平面直角坐标系中顶点A与原点O重合的平行四边形ABCD');
  setImg('math8b_gx_fin24_q15',     'assets/exams/math8b-gx-fin-2024/q15.png',     '第15题图：两个等边三角形△ABC与△DBC沿BC平移构造四边形ABD₁C₁三步图');
  setImg('math8b_gx_fin24_q18',     'assets/exams/math8b-gx-fin-2024/q18.png',     '第18题图：平行四边形ABCD及边AB、CD中点E、F连线图');
  setImg('math8b_gx_fin24_q19',     'assets/exams/math8b-gx-fin-2024/q19.png',     '第19题图：平面直角坐标系网格图（x∈[-2,9]，y∈[-2,8]）');
  setImg('math8b_gx_fin24_q19_ans', 'assets/exams/math8b-gx-fin-2024/q19_ans.png', '第19(2)题参考作图：△ABC及其向右平移4、向上平移2所得△A′B′C′');
  setImg('math8b_gx_fin24_q20',     'assets/exams/math8b-gx-fin-2024/q20.png',     '第20题图：Mg（12镁）、Al（13铝）、Zn（30锌）、Cu（29铜）四张元素卡片');
  setImg('math8b_gx_fin24_q21',     'assets/exams/math8b-gx-fin-2024/q21.png',     '第21题图：正方形ABCD中边BC、CD中点E、F及相交于G的线段AF、DE');
  setImg('math8b_gx_fin24_q23',     'assets/exams/math8b-gx-fin-2024/q23.png',     '第23题图：直角梯形ABCD双动点P（沿AD向右）、Q（沿CB向左）运动示意图');
  setImg('math8b_gx_fin24_q24',     'assets/exams/math8b-gx-fin-2024/q24.png',     '第24题图：等腰△ABC与△ADE手拉手全等探究图1（∠BAC=90°）与图2（∠BAC=60°）');
  setImg('math8b_gx_fin24_q25',     'assets/exams/math8b-gx-fin-2024/q25.png',     '第25题图1：作品甲矩形边框（长24、宽4、C甲=56、S甲=96）');

  // === #211 2025年6月济南市历城区八年级（下）期末数学真题卷（19幅超清图，0.107MB） ===
  setImg('math8b_lc_fin25_q1_a', 'assets/exams/math8b-lc-fin-2025/q1_a.png', '第1题选项A：非遗剪纸圆形太极双弧漩涡纹（中心对称图形）');
  setImg('math8b_lc_fin25_q1_b', 'assets/exams/math8b-lc-fin-2025/q1_b.png', '第1题选项B：非遗剪纸圆形鹿角纹');
  setImg('math8b_lc_fin25_q1_c', 'assets/exams/math8b-lc-fin-2025/q1_c.png', '第1题选项C：非遗剪纸圆形人物浪花纹');
  setImg('math8b_lc_fin25_q1_d', 'assets/exams/math8b-lc-fin-2025/q1_d.png', '第1题选项D：非遗剪纸蝴蝶纹');
  setImg('math8b_lc_fin25_q3',   'assets/exams/math8b-lc-fin-2025/q3.png',   '第3题 刻度尺测量 Rt△ABC 与斜边中线 CD 示意图');
  setImg('math8b_lc_fin25_q5',   'assets/exams/math8b-lc-fin-2025/q5.png',   '第5题 平板电脑支架实物图（图1）与侧面结构示意图（图2）');
  setImg('math8b_lc_fin25_q6',   'assets/exams/math8b-lc-fin-2025/q6.png',   '第6题 △ABC 角平分线 BD 与 BC 垂直平分线 EF 交于 F 示意图');
  setImg('math8b_lc_fin25_q8',   'assets/exams/math8b-lc-fin-2025/q8.png',   '第8题 ▱ABCD 中 CE 平分 ∠BCD 交 AB 于 E 与连线 DE 示意图');
  setImg('math8b_lc_fin25_q9',   'assets/exams/math8b-lc-fin-2025/q9.png',   '第9题 坐标系中 △OAB（∠AOB=120°）与平移阴影 △OCD 示意图');
  setImg('math8b_lc_fin25_q10',  'assets/exams/math8b-lc-fin-2025/q10.png',  '第10题 正方形剪四块（图1）拼成矩形（图2）黄金分割示意图');
  setImg('math8b_lc_fin25_q14',  'assets/exams/math8b-lc-fin-2025/q14.png',  '第14题 Rt△ABC 外侧三正方形 S1、S2、S3 与阴影三角形示意图');
  setImg('math8b_lc_fin25_q15',  'assets/exams/math8b-lc-fin-2025/q15.png',  '第15题 等腰 △ABC（∠BAC=120°）与外点 D 几何示意图');
  setImg('math8b_lc_fin25_q16',  'assets/exams/math8b-lc-fin-2025/q16.png',  '第16题 一元一次不等式组数轴图（-5 至 5）');
  setImg('math8b_lc_fin25_q18',  'assets/exams/math8b-lc-fin-2025/q18.png',  '第18题 菱形 ABCD 中线段 BE 与 DF 交于 G 示意图');
  setImg('math8b_lc_fin25_q20',  'assets/exams/math8b-lc-fin-2025/q20.png',  '第20题 A、B 两种哪吒玩偶示意图');
  setImg('math8b_lc_fin25_q21',  'assets/exams/math8b-lc-fin-2025/q21.png',  '第21题 尺规作矩形 ABCD（图1）与矩形内作菱形 EFGH（图2）');
  setImg('math8b_lc_fin25_q22',  'assets/exams/math8b-lc-fin-2025/q22.png',  '第22题 四幅 6×6 正方形网格数形结合探究图（图1-图4）');
  setImg('math8b_lc_fin25_q24',  'assets/exams/math8b-lc-fin-2025/q24.png',  '第24题 正方形 ABCD 十字架垂线 AF⊥DE 及中点连线 MN 示意图');
  setImg('math8b_lc_fin25_q25',  'assets/exams/math8b-lc-fin-2025/q25.png',  '第25题 坐标系第四象限正方形 OABC 与动点旋转 90° 综合压轴图');

  // === #212 2025年5月济南市市中区九年级数学二模真题卷（13幅纯矢量极简超清图，0.087MB） ===
  setImg('math9b_sz_ym2_25_q2',  'assets/exams/math9b-sz-ym2-2025/q2.png',  '第2题图：不锈钢漏斗立体图与A、B、C、D四幅视图选项');
  setImg('math9b_sz_ym2_25_q5',  'assets/exams/math9b-sz-ym2-2025/q5.png',  '第5题图：数轴上原点左右两侧点A(a)与点B(b)位置示意图');
  setImg('math9b_sz_ym2_25_q9',  'assets/exams/math9b-sz-ym2-2025/q9.png',  '第9题图：Rt△ABC中以D为圆心DA为半径作弧交AB于E及BE中垂线MN交BC于F');
  setImg('math9b_sz_ym2_25_q13', 'assets/exams/math9b-sz-ym2-2025/q13.png', '第13题图：斜置平面镜OA与水平面OB及入射光线ED、法线、反射光线DC示意图');
  setImg('math9b_sz_ym2_25_q14', 'assets/exams/math9b-sz-ym2-2025/q14.png', '第14题图：货车OA与轿车折线BCDE距甲地距离-时间函数图象');
  setImg('math9b_sz_ym2_25_q15', 'assets/exams/math9b-sz-ym2-2025/q15.png', '第15题图：∠B=60°的菱形ABCD中动点E、F及等边△EFG与线段CF、CG、DG');
  setImg('math9b_sz_ym2_25_q18', 'assets/exams/math9b-sz-ym2-2025/q18.png', '第18题图：菱形ABCD中CD、AD中点E、F及AE、CF交于点G');
  setImg('math9b_sz_ym2_25_q19', 'assets/exams/math9b-sz-ym2-2025/q19.png', '第19题图：校园主题文化长廊立体透视图（图1）与竖直截面几何图（图2）');
  setImg('math9b_sz_ym2_25_q20', 'assets/exams/math9b-sz-ym2-2025/q20.png', '第20题图：⊙O直径AB、弦BC与线段BD、CD交圆于E（BC=BD，EB=ED）');
  setImg('math9b_sz_ym2_25_q21', 'assets/exams/math9b-sz-ym2-2025/q21.png', '第21题图：七年级成绩频数直方图、扇形统计图与八年级成绩频数直方图');
  setImg('math9b_sz_ym2_25_q23', 'assets/exams/math9b-sz-ym2-2025/q23.png', '第23题图：反比例函数y=k/x与正比例函数交点A、垂线l（图1）及平行线DE∥OA′（图2）');
  setImg('math9b_sz_ym2_25_q24', 'assets/exams/math9b-sz-ym2-2025/q24.png', '第24题图：抛物线y=ax²+bx+3交坐标轴于A、B、C及顶点D的三幅探究图（图1-图3）');
  setImg('math9b_sz_ym2_25_q25', 'assets/exams/math9b-sz-ym2-2025/q25.png', '第25题图：等腰直角手拉手（图1）、相似手拉手（图2）与等边△ABC动点相似最值（图3）');

  // === #213 2025年4月济南市市中区九年级数学一模真题卷（15幅超清配图） ===
  setImg('math9b_sz_ym1_25_q2', 'assets/hd-diagrams/math9b_sz_ym1_25/q2.png', '第2题图：景德镇昌南里文化艺术中心主体建筑“大碗”（斗笠碗造型）与正面方向标注');
  setImg('math9b_sz_ym1_25_q4', 'assets/hd-diagrams/math9b_sz_ym1_25/q4.png', '第4题图：水平直尺与含30°角直角三角板放置及∠1、∠2、∠3标注示意图');
  setImg('math9b_sz_ym1_25_q5', 'assets/hd-diagrams/math9b_sz_ym1_25/q5.png', '第5题图：△ABC与△A′B′C′关于直线l轴对称示意图');
  setImg('math9b_sz_ym1_25_q9', 'assets/hd-diagrams/math9b_sz_ym1_25/q9.png', '第9题图：Rt△ABC中尺规作∠CAB平分线AG交BC于D及AB垂直平分线PQ交AB、AD于E、F');
  setImg('math9b_sz_ym1_25_q11', 'assets/hd-diagrams/math9b_sz_ym1_25/q11.png', '第11题图：四等分圆形转盘（上下白色、左右灰色及向上指针）');
  setImg('math9b_sz_ym1_25_q13', 'assets/hd-diagrams/math9b_sz_ym1_25/q13.png', '第13题图：正八边形ABCDEFGH与正六边形GHIJKL共边HG及以H为圆心HG为半径的圆与阴影扇形');
  setImg('math9b_sz_ym1_25_q14', 'assets/hd-diagrams/math9b_sz_ym1_25/q14.png', '第14题图：甲、乙两队徒步路程y/km与甲队出发时间x/h函数图象');
  setImg('math9b_sz_ym1_25_q15', 'assets/hd-diagrams/math9b_sz_ym1_25/q15.png', '第15题图：平行四边形ABCD中△ABG沿AG翻折与△DEF沿EF翻折至共同对应点B′示意图');
  setImg('math9b_sz_ym1_25_q18', 'assets/hd-diagrams/math9b_sz_ym1_25/q18.png', '第18题图：平行四边形ABCD及对角线AC上点E、F与线段DE、BF示意图');
  setImg('math9b_sz_ym1_25_q19', 'assets/hd-diagrams/math9b_sz_ym1_25/q19.png', '第19题图：济南经十路非机动车道遮阳棚建筑示意图（图1）与立柱FD及太阳光线侧面几何图（图2）');
  setImg('math9b_sz_ym1_25_q20', 'assets/hd-diagrams/math9b_sz_ym1_25/q20.png', '第20题图：⊙O直径AB、切线AC、BC交圆于弧AE中点D及弦AE交BD于F');
  setImg('math9b_sz_ym1_25_q21', 'assets/hd-diagrams/math9b_sz_ym1_25/q21.png', '第21题图：书法社团与排舞社团“社团组织管理”评价分值条形统计图、双扇形统计图与统计量表');
  setImg('math9b_sz_ym1_25_q23', 'assets/hd-diagrams/math9b_sz_ym1_25/q23.png', '第23题图：反比例函数y=k/x与正比例函数y=x交点A、竖直线l（图1）及直线ABD与线段AQ（图2）');
  setImg('math9b_sz_ym1_25_q24', 'assets/hd-diagrams/math9b_sz_ym1_25/q24.png', '第24题图：抛物线C₁与线段CP（图1）及双抛物线C₁、C₂交点G与△PQG（图2）');
  setImg('math9b_sz_ym1_25_q25', 'assets/hd-diagrams/math9b_sz_ym1_25/q25.png', '第25题图：等腰直角中点构造双策略（图1-图3）、相似直角中点探究（图4）与60°旋转最值综合（图5）');

  // === #214 2025年3月济南市历下区九年级数学一模真题卷（15幅超清配图） ===
  setImg('math9b_lx_ym1_25_q2', 'assets/hd-diagrams/math9b_lx_ym1_25/q2.png', '第2题图：山东博物馆藏大汶口文化涡纹彩陶壶及“从正面看”方向示意');
  setImg('math9b_lx_ym1_25_q4', 'assets/hd-diagrams/math9b_lx_ym1_25/q4.png', '第4题图：直角三角板直角顶点落在平行直尺一边上的 ∠1 与 ∠2 位置示意');
  setImg('math9b_lx_ym1_25_q5', 'assets/hd-diagrams/math9b_lx_ym1_25/q5.png', '第5题图：“福禄寿喜”四幅圆形传统剪纸纹样（A、B、C、D）');
  setImg('math9b_lx_ym1_25_q8', 'assets/hd-diagrams/math9b_lx_ym1_25/q8.png', '第8题图：射击比赛甲、乙两名运动员10次成绩折线统计图');
  setImg('math9b_lx_ym1_25_q9', 'assets/hd-diagrams/math9b_lx_ym1_25/q9.png', '第9题图：∠A=45°的菱形ABCD中尺规作AB垂直平分线MN交AD于E及连线CE');
  setImg('math9b_lx_ym1_25_q13', 'assets/hd-diagrams/math9b_lx_ym1_25/q13.png', '第13题图：⊙O内接等边△ABC及左侧弓形阴影示意');
  setImg('math9b_lx_ym1_25_q14', 'assets/hd-diagrams/math9b_lx_ym1_25/q14.png', '第14题图：虹吸注水装置示意（图1）与甲、乙容器液面高度函数图象（图2）');
  setImg('math9b_lx_ym1_25_q15', 'assets/hd-diagrams/math9b_lx_ym1_25/q15.png', '第15题图：Rt△ABC沿MN翻折得△C\'MN及AC\'逆时针旋转30°得AE与连线CE');
  setImg('math9b_lx_ym1_25_q18', 'assets/hd-diagrams/math9b_lx_ym1_25/q18.png', '第18题图：▱ABCD对角线BD上两点E、F（BE=DF）与连线AE、CF');
  setImg('math9b_lx_ym1_25_q19', 'assets/hd-diagrams/math9b_lx_ym1_25/q19.png', '第19题图：七年级竞赛成绩条形统计图与八年级竞赛成绩扇形统计图');
  setImg('math9b_lx_ym1_25_q20', 'assets/hd-diagrams/math9b_lx_ym1_25/q20.png', '第20题图：大型集装箱船驾驶塔台俯角观测（图1）与满载吃水安全视线（图2）');
  setImg('math9b_lx_ym1_25_q21', 'assets/hd-diagrams/math9b_lx_ym1_25/q21.png', '第21题图：⊙O直径AC、内接△ABC、等弦AD=BD及过C切线EF交延长线于E、F');
  setImg('math9b_lx_ym1_25_q23', 'assets/hd-diagrams/math9b_lx_ym1_25/q23.png', '第23题图：一次函数与双曲线交点A、垂线段ED（图1）及沿射线BA平移△O\'D\'E\'（图2）');
  setImg('math9b_lx_ym1_25_q24', 'assets/hd-diagrams/math9b_lx_ym1_25/q24.png', '第24题图：抛物线对称轴动点M与水平弦CD（图1）、∠DCE=30°交x轴于E（图2）及备用图');
  setImg('math9b_lx_ym1_25_q25', 'assets/hd-diagrams/math9b_lx_ym1_25/q25.png', '第25题图：BC=2CD矩形ABCD中边上动点（图1）、延长线交于H（图2）及线段BG（图3）');

  // === #215 2025年4月济南市历下区九年级数学二模真题卷（18幅超清配图） ===
  setImg('math9b_lx_ym2_25_q2', 'assets/hd-diagrams/math9b_lx_ym2_25/q2.png', '第2题图：A、B、C、D四个小正方体组合立体图形及主视图、左视图');
  setImg('math9b_lx_ym2_25_q4', 'assets/hd-diagrams/math9b_lx_ym2_25/q4.png', '第4题图：直线AB与CD交于O、OE⊥OC、OF平分∠BOE示意图');
  setImg('math9b_lx_ym2_25_q5', 'assets/hd-diagrams/math9b_lx_ym2_25/q5.png', '第5题图：中国古代园林建筑四种花窗图案（扇形、圆形冰裂纹、矩形瓶门、方形圆心对称花窗）');
  setImg('math9b_lx_ym2_25_q6', 'assets/hd-diagrams/math9b_lx_ym2_25/q6.png', '第6题图：数轴上实数c、0、b、a对应点的位置示意图');
  setImg('math9b_lx_ym2_25_q7', 'assets/hd-diagrams/math9b_lx_ym2_25/q7.png', '第7题图：动车二等座某排座位（窗户｜A、B、C｜过道｜D、F｜窗户）布局图');
  setImg('math9b_lx_ym2_25_q9', 'assets/hd-diagrams/math9b_lx_ym2_25/q9.png', '第9题图：坐标系中折线O-A₁-A₂-A₃-A₄及各顶点坐标网格示意图');
  setImg('math9b_lx_ym2_25_q12', 'assets/hd-diagrams/math9b_lx_ym2_25/q12.png', '第12题图：边长8cm正方形内不规则阴影图案（图1）与计算机模拟投点频率折线图（图2）');
  setImg('math9b_lx_ym2_25_q13', 'assets/hd-diagrams/math9b_lx_ym2_25/q13.png', '第13题图：⊙O内接正六边形ABCDEF、CD中点P及线段AP示意图');
  setImg('math9b_lx_ym2_25_q14', 'assets/hd-diagrams/math9b_lx_ym2_25/q14.png', '第14题图：七巧板原正方形分割图（图1）与拼成含A、B、C三点及虚线拼缝的图形（图2）');
  setImg('math9b_lx_ym2_25_q15', 'assets/hd-diagrams/math9b_lx_ym2_25/q15.png', '第15题图：矩形ABCD中BE=BC、∠EBC角平分线BF与垂线CG⊥BE交于P、Q、G示意图');
  setImg('math9b_lx_ym2_25_q18', 'assets/hd-diagrams/math9b_lx_ym2_25/q18.png', '第18题图：菱形ABCD中BC、CD上点E、F及线段AE、AF示意图');
  setImg('math9b_lx_ym2_25_q19', 'assets/hd-diagrams/math9b_lx_ym2_25/q19.png', '第19题图：学生每周校外锻炼时间不完整条形统计图（A=2、B=4、C=22、D空缺）与扇形统计图（B占10%）');
  setImg('math9b_lx_ym2_25_q20', 'assets/hd-diagrams/math9b_lx_ym2_25/q20.png', '第20题图：壁挂式吊灯实物结构示意图（图1）、∠ABC=90°几何图（图2）与∠ABC=120°及学习桌FH高度图（图3）');
  setImg('math9b_lx_ym2_25_q21', 'assets/hd-diagrams/math9b_lx_ym2_25/q21.png', '第21题图：等腰△ABC与直径AG的⊙O交于D、G及平行切线DE∥CO交BC于E示意图');
  setImg('math9b_lx_ym2_25_q22', 'assets/hd-diagrams/math9b_lx_ym2_25/q22.png', '第22题图：项目化学习——家庭购车计划分析单（A款纯电动汽车与B款燃油车行驶费用及其它费用数据采集表）');
  setImg('math9b_lx_ym2_25_q23', 'assets/hd-diagrams/math9b_lx_ym2_25/q23.png', '第23题图：直线y=(1/2)x+b与双曲线y=k/x交于A的垂线CE（图1）、动点P（图2）及备用图');
  setImg('math9b_lx_ym2_25_q24', 'assets/hd-diagrams/math9b_lx_ym2_25/q24.png', '第24题图：抛物线y=ax²+bx过A、B两点的平移探究图（图1）、旋转45°得AG交于F及EF图（图2）与备用图');
  setImg('math9b_lx_ym2_25_q25', 'assets/hd-diagrams/math9b_lx_ym2_25/q25.png', '第25题图：等腰直角△ABC中BD绕D逆时针旋转90°得DE及CE（图1）与沿BD翻折得△A\'BD及A\'E（图2）');

  // === #216 2025年4月济南市槐荫区九年级数学一模真题卷（15幅超清配图） ===
  setImg('math9b_hy_ym1_25_q2', 'assets/hd-diagrams/math9b_hy_ym1_25/q2.png', '第2题图：世界著名人工智能品牌图标对称性判别四选一（A六瓣旋结、B八瓣扇形、C鲸鱼、D四格正方形窗）');
  setImg('math9b_hy_ym1_25_q4', 'assets/hd-diagrams/math9b_hy_ym1_25/q4.png', '第4题图：平行线 a ∥ b 与直角三角形构成 ∠1 = 35° 与 ∠2 示意图');
  setImg('math9b_hy_ym1_25_q9', 'assets/hd-diagrams/math9b_hy_ym1_25/q9.png', '第9题图：矩形 ABCD 中尺规作 ∠CBD 角平分线 BP 及垂线 CN 交 BD、AD 于 M、N 示意图');
  setImg('math9b_hy_ym1_25_q10', 'assets/hd-diagrams/math9b_hy_ym1_25/q10.png', '第10题图：矩形 ABCD 动点 P、Q 运动示意图（图1）与 △BPQ 面积随时间变化分段函数图象（图2）');
  setImg('math9b_hy_ym1_25_q12', 'assets/hd-diagrams/math9b_hy_ym1_25/q12.png', '第12题图：太极图中心对称黑白面积概率示意图');
  setImg('math9b_hy_ym1_25_q13', 'assets/hd-diagrams/math9b_hy_ym1_25/q13.png', '第13题图：正五边形 ABCDE 内接于 ⊙O 及阴影扇形 OAED 示意图');
  setImg('math9b_hy_ym1_25_q14', 'assets/hd-diagrams/math9b_hy_ym1_25/q14.png', '第14题图：甲、乙两架无人机离地高度 y 与时间 x 的函数图象交于 (20, 60)');
  setImg('math9b_hy_ym1_25_q15', 'assets/hd-diagrams/math9b_hy_ym1_25/q15.png', '第15题图：正方形 ABCD 中 BE = DF 及线段 EF 绕 F 顺时针旋转 90° 得 MF 与连线 AM 示意图');
  setImg('math9b_hy_ym1_25_q18', 'assets/hd-diagrams/math9b_hy_ym1_25/q18.png', '第18题图：菱形 ABCD 中边 CD、BC 上点 E、F（DE = BF）及 BE、DF 交于 G 示意图');
  setImg('math9b_hy_ym1_25_q19', 'assets/hd-diagrams/math9b_hy_ym1_25/q19.png', '第19题图：定滑轮小车竖直提物体实物图（图1）、起始位置示意图（图2）与停止位置示意图（图3）');
  setImg('math9b_hy_ym1_25_q20', 'assets/hd-diagrams/math9b_hy_ym1_25/q20.png', '第20题图：“乐学悦读”读书月活动学生读书量扇形统计图与不完整条形统计图');
  setImg('math9b_hy_ym1_25_q21', 'assets/hd-diagrams/math9b_hy_ym1_25/q21.png', '第21题图：Rt△ABC 中以 AD 为直径的 ⊙O 与 BC、AB 交于 E、F 及等弦 DE = EF 示意图');
  setImg('math9b_hy_ym1_25_q23', 'assets/hd-diagrams/math9b_hy_ym1_25/q23.png', '第23题图：直线 AB 与第二象限反比例函数 y₂ = k/x 交于 A、B 及直线 l：x = 1 示意图');
  setImg('math9b_hy_ym1_25_q24', 'assets/hd-diagrams/math9b_hy_ym1_25/q24.png', '第24题图：等边 △ABC 中线 AM 与线段 DM 绕 D 顺时针旋转 120° 得 DE 的探究图（图1、图2）');
  setImg('math9b_hy_ym1_25_q25', 'assets/hd-diagrams/math9b_hy_ym1_25/q25.png', '第25题图：抛物线 C₁ 与直线 BE（图1）及抛物线 C₁ 沿直线 BE 翻折得新曲线 C₂（图2）');

  // === #217 2025年5月济南市槐荫区九年级数学二模真题卷（15幅超清配图） ===
  setImg('math9b_hy_ym2_25_q3', 'assets/hd-diagrams/math9b_hy_ym2_25/q3.png', '第3题图：圆柱、三棱柱、正方体、圆锥四个几何体直观图');
  setImg('math9b_hy_ym2_25_q5', 'assets/hd-diagrams/math9b_hy_ym2_25/q5.png', '第5题图：四个中国传统对称美学标志（A门形印章、B篆书藏字、C青铜鼎、D四方盘长回纹）');
  setImg('math9b_hy_ym2_25_q9', 'assets/hd-diagrams/math9b_hy_ym2_25/q9.png', '第9题图：矩形ABCD中AB、BC中点E、F及EC、FD中点G、H连线示意图');
  setImg('math9b_hy_ym2_25_q10', 'assets/hd-diagrams/math9b_hy_ym2_25/q10.png', '第10题图：对称轴为直线x=-1的二次函数y=ax²+bx+c部分图象');
  setImg('math9b_hy_ym2_25_q12', 'assets/hd-diagrams/math9b_hy_ym2_25/q12.png', '第12题图：正方形地砖对角线及过中心直线分割的中心对称阴影区域图');
  setImg('math9b_hy_ym2_25_q13', 'assets/hd-diagrams/math9b_hy_ym2_25/q13.png', '第13题图：一边重合拼合的正五边形与正六边形磁力片及夹角∠1示意图');
  setImg('math9b_hy_ym2_25_q14', 'assets/hd-diagrams/math9b_hy_ym2_25/q14.png', '第14题图：双曲线y=4/x与y=12/x上的点A、B及x轴上点C、D围成的矩形ABCD');
  setImg('math9b_hy_ym2_25_q15', 'assets/hd-diagrams/math9b_hy_ym2_25/q15.png', '第15题图：∠BAD=120°的菱形ABCD、AD中点E、BC上点F与直线AC示意图');
  setImg('math9b_hy_ym2_25_q18', 'assets/hd-diagrams/math9b_hy_ym2_25/q18.png', '第18题图：平行四边形ABCD中AE、CF分别垂直于对角线BD延长线于E、F');
  setImg('math9b_hy_ym2_25_q19', 'assets/hd-diagrams/math9b_hy_ym2_25/q19.png', '第19题图：环保知识竞赛成绩频数分布表、条形统计图与扇形统计图');
  setImg('math9b_hy_ym2_25_q20', 'assets/hd-diagrams/math9b_hy_ym2_25/q20.png', '第20题图：共享单车实物示意图（图1）与车架解直角三角形几何图（图2）');
  setImg('math9b_hy_ym2_25_q21', 'assets/hd-diagrams/math9b_hy_ym2_25/q21.png', '第21题图：△ABC中以AB上点O为圆心的⊙O过B、D两点交BC于E、交AB于F示意图');
  setImg('math9b_hy_ym2_25_q23', 'assets/hd-diagrams/math9b_hy_ym2_25/q23.png', '第23题图：一次函数y₁=kx+b与反比例函数y₂=n/x交于A、B及y轴上点P示意图');
  setImg('math9b_hy_ym2_25_q24', 'assets/hd-diagrams/math9b_hy_ym2_25/q24.png', '第24题图：抛物线y=ax²+bx-3交坐标轴于A、B、C及四边形CDAE（图1）与顶点P、点N（图2）');
  setImg('math9b_hy_ym2_25_q25', 'assets/hd-diagrams/math9b_hy_ym2_25/q25.png', '第25题图：∠BAC=120°的△ABC中位线DE旋转手拉手（图1-图3）及平移旋转最值探究（图4）');

  // === #218 2025年5月济南市历城区九年级数学二模真题卷（16幅超清配图） ===
  setImg('math9b_lc_ym2_25_q3', 'assets/hd-diagrams/math9b_lc_ym2_25/q3.png', '第3题图：几何体主视图、俯视图及A、B、C、D四个立体图形选项');
  setImg('math9b_lc_ym2_25_q4', 'assets/hd-diagrams/math9b_lc_ym2_25/q4.png', '第4题图：中国古代数学四大经典图形（杨辉三角、割圆术示意图、赵爽弦图、洛书）');
  setImg('math9b_lc_ym2_25_q8', 'assets/hd-diagrams/math9b_lc_ym2_25/q8.png', '第8题图：正五边形ABCDE五个顶点传球游戏示意图');
  setImg('math9b_lc_ym2_25_q9', 'assets/hd-diagrams/math9b_lc_ym2_25/q9.png', '第9题图：Rt△ABC中双尺规作图（射线CK垂直平分GB、直线BP平分外角交AC延长线于D、DF⊥AB于F）');
  setImg('math9b_lc_ym2_25_q10', 'assets/hd-diagrams/math9b_lc_ym2_25/q10.png', '第10题图：Rt△ABC双动点D、E与中点F（图1）及DE²关于时间t的函数图象（图2）');
  setImg('math9b_lc_ym2_25_q13', 'assets/hd-diagrams/math9b_lc_ym2_25/q13.png', '第13题图：五边形ABCDE沿虚线FG截去一角得到六边形ABCDGF示意图');
  setImg('math9b_lc_ym2_25_q14', 'assets/hd-diagrams/math9b_lc_ym2_25/q14.png', '第14题图：公路三驿站A、C、B与甲乙无人机（图1）及距驿站C距离与时间函数图象（图2）');
  setImg('math9b_lc_ym2_25_q15', 'assets/hd-diagrams/math9b_lc_ym2_25/q15.png', '第15题图：∠B=60°的菱形ABCD沿EF折叠使点B落在AD上点G处示意图');
  setImg('math9b_lc_ym2_25_q18', 'assets/hd-diagrams/math9b_lc_ym2_25/q18.png', '第18题图：平行四边形ABCD中AF=CE、线段EF上两点M和N（EN=FM）及连线AN、CM');
  setImg('math9b_lc_ym2_25_q19', 'assets/hd-diagrams/math9b_lc_ym2_25/q19.png', '第19题图：壁挂式空调送风问题示意图（空调AB、墙面BC、竖直线AD、床沿E、飘窗FG）');
  setImg('math9b_lc_ym2_25_q20', 'assets/hd-diagrams/math9b_lc_ym2_25/q20.png', '第20题图：⊙O直径AB、垂弦CD⊥AB于E及切线CF交AB延长线于F');
  setImg('math9b_lc_ym2_25_q21', 'assets/hd-diagrams/math9b_lc_ym2_25/q21.png', '第21题图：墨汁污损统计表（图1）、九年级每日运动时间频数分布直方图与扇形统计图');
  setImg('math9b_lc_ym2_25_q22', 'assets/hd-diagrams/math9b_lc_ym2_25/q22.png', '第22题图：A、B两种哪吒玩偶纯矢量示意图');
  setImg('math9b_lc_ym2_25_q23', 'assets/hd-diagrams/math9b_lc_ym2_25/q23.png', '第23题图：一次函数与反比例函数交于A、B且交x轴于C（第23题图与备用图）');
  setImg('math9b_lc_ym2_25_q24', 'assets/hd-diagrams/math9b_lc_ym2_25/q24.png', '第24题图：等腰△ABC旋转AD至AM（∠DAM+∠BAC=180°）的探究图1、图2与图3');
  setImg('math9b_lc_ym2_25_q25', 'assets/hd-diagrams/math9b_lc_ym2_25/q25.png', '第25题图：抛物线y=-ax²+5ax+2与坐标轴交点A、B、C、对称点D及直线AD交对称轴于E');

  // === #219 2025年4月济南市高新区九年级数学二模真题卷（15幅超清配图） ===
  setImg('math9b_gx_ym2_25_q2', 'assets/hd-diagrams/math9b_gx_ym2_25/q2.png', '第2题图：牟合方盖（图甲）、纵横双圆柱嵌入正方体模型（图乙）与A、B、C、D四幅视图选项');
  setImg('math9b_gx_ym2_25_q6', 'assets/hd-diagrams/math9b_gx_ym2_25/q6.png', '第6题图：坡角α斜面上静止物体受力分析图（重力G、支持力F1、摩擦力F2及夹角β）');
  setImg('math9b_gx_ym2_25_q7', 'assets/hd-diagrams/math9b_gx_ym2_25/q7.png', '第7题图：中国古代四大发明四张卡片（A印刷术、B造纸术、C火药、D指南针）');
  setImg('math9b_gx_ym2_25_q9', 'assets/hd-diagrams/math9b_gx_ym2_25/q9.png', '第9题图：正方形ABCD对角线BD上点E、线段CE绕C顺时针旋转90°得CF且EF交CD于G');
  setImg('math9b_gx_ym2_25_q12', 'assets/hd-diagrams/math9b_gx_ym2_25/q12.png', '第12题图：蜜蜂蜂巢正六边形网格（图1）与7个全等正六边形巢房截面图（图2，4格阴影）');
  setImg('math9b_gx_ym2_25_q13', 'assets/hd-diagrams/math9b_gx_ym2_25/q13.png', '第13题图：甲、乙两种甜玉米10块试验田每公顷产量散点对比图');
  setImg('math9b_gx_ym2_25_q14', 'assets/hd-diagrams/math9b_gx_ym2_25/q14.png', '第14题图：济南大明湖湖西桥拱桥线稿（图1）与抛物线y=-(1/72)x²坐标系水面AB、CD截面图（图2）');
  setImg('math9b_gx_ym2_25_q15', 'assets/hd-diagrams/math9b_gx_ym2_25/q15.png', '第15题图：一副常用三角板拼接而成的四边形ABCD与对角线AC示意图');
  setImg('math9b_gx_ym2_25_q18', 'assets/hd-diagrams/math9b_gx_ym2_25/q18.png', '第18题图：菱形ABCD及边AB、BC上点E、F（BE=BF）与线段DE、DF、EF示意图');
  setImg('math9b_gx_ym2_25_q19', 'assets/hd-diagrams/math9b_gx_ym2_25/q19.png', '第19题图：高空走钢丝演出场景（图1）、位置C几何示意图（图2）与中点F几何示意图（图3）');
  setImg('math9b_gx_ym2_25_q20', 'assets/hd-diagrams/math9b_gx_ym2_25/q20.png', '第20题图：⊙O直径AB、弦AD延长线与过点C的切线垂直于E、AC与BD交于F示意图');
  setImg('math9b_gx_ym2_25_q21', 'assets/hd-diagrams/math9b_gx_ym2_25/q21.png', '第21题图：七、八年级抽取学生竞赛成绩统计表与八年级成绩扇形统计图');
  setImg('math9b_gx_ym2_25_q23', 'assets/hd-diagrams/math9b_gx_ym2_25/q23.png', '第23题图：《天工开物》桔槔汲水图、杠杆装置示意图与反比例函数平面直角坐标系方格图');
  setImg('math9b_gx_ym2_25_q24', 'assets/hd-diagrams/math9b_gx_ym2_25/q24.png', '第24题图：抛物线y=ax²+bx+2交坐标轴于A、B、C、直线BC及动点P、D、Q主图与备用图');
  setImg('math9b_gx_ym2_25_q25', 'assets/hd-diagrams/math9b_gx_ym2_25/q25.png', '第25题图：“垂美四边形”四幅探究图（图1筝形ABCD、图2双正方形BCGE、图3一般垂美四边形、图4动点P、Q与交点O）');

  // === #220 2025年4月济南市高新区九年级数学一模真题卷（13幅超清配图） ===
  setImg('math9b_gx_ym1_25_q2', 'assets/hd-diagrams/math9b_gx_ym1_25/q2.png', '第2题图：榫卯结构“月壤砖”立体示意图与A、B、C、D四幅视图选项');
  setImg('math9b_gx_ym1_25_q4', 'assets/hd-diagrams/math9b_gx_ym1_25/q4.png', '第4题图：直线l1、l2被截线l3、l4所截及∠1、∠2、∠3、∠4示意图');
  setImg('math9b_gx_ym1_25_q8', 'assets/hd-diagrams/math9b_gx_ym1_25/q8.png', '第8题图：正方形四村庄A、B、C、D道路系统四个设计方案示意图');
  setImg('math9b_gx_ym1_25_q9', 'assets/hd-diagrams/math9b_gx_ym1_25/q9.png', '第9题图：菱形ABCD中E为CD中点且BE⊥CD、连线AE与BE示意图');
  setImg('math9b_gx_ym1_25_q12', 'assets/hd-diagrams/math9b_gx_ym1_25/q12.png', '第12题图：3×3等大小方格飞镖游戏板阴影区域示意图');
  setImg('math9b_gx_ym1_25_q13', 'assets/hd-diagrams/math9b_gx_ym1_25/q13.png', '第13题图：以正三角形ABC三顶点为圆心画弧构成的莱洛三角形（弧三角形）');
  setImg('math9b_gx_ym1_25_q15', 'assets/hd-diagrams/math9b_gx_ym1_25/q15.png', '第15题图：正方形ABCD中EF∥BC交AC、AB于G、F及AG、BE中点M、N连线示意图');
  setImg('math9b_gx_ym1_25_q18', 'assets/hd-diagrams/math9b_gx_ym1_25/q18.png', '第18题图：平行四边形ABCD延长AB至E、延长CD至F且BE=DF、EF交AC于O示意图');
  setImg('math9b_gx_ym1_25_q19', 'assets/hd-diagrams/math9b_gx_ym1_25/q19.png', '第19题图：消防云梯车侧面示意图（图1）与云梯OD、液压杆AB几何示意图（图2）');
  setImg('math9b_gx_ym1_25_q20', 'assets/hd-diagrams/math9b_gx_ym1_25/q20.png', '第20题图：⊙O直径AB、BC中点D在圆上及DE⊥AC切线几何示意图');
  setImg('math9b_gx_ym1_25_q21', 'assets/hd-diagrams/math9b_gx_ym1_25/q21.png', '第21题图：“工业互联网”主题日学生研学意向条形统计图、扇形统计图与活动日程表');
  setImg('math9b_gx_ym1_25_q23', 'assets/hd-diagrams/math9b_gx_ym1_25/q23.png', '第23题图：一次函数y=-x+5、反比例函数y=k/x交于B及过B作AB垂线l坐标系示意图');
  setImg('math9b_gx_ym1_25_q25', 'assets/hd-diagrams/math9b_gx_ym1_25/q25.png', '第25题图：矩形ABCD中点M连EM交CD延长线于F及MG⊥EF三联几何压轴图（图1-图3）');

  // === #221 2025年4月济南市天桥区九年级数学一模真题卷（13幅超清配图） ===
  setImg('math9b_tq_ym1_25_q2', 'assets/hd-diagrams/math9b_tq_ym1_25/q2.png', '第2题图：雕刻印章材料立体图（从正面看）与A、B、C、D四幅视图选项');
  setImg('math9b_tq_ym1_25_q4', 'assets/hd-diagrams/math9b_tq_ym1_25/q4.png', '第4题图：平行线a∥b与含30°角的直角三角板ABC（∠BAC=90°、∠1、∠2）示意图');
  setImg('math9b_tq_ym1_25_q7', 'assets/hd-diagrams/math9b_tq_ym1_25/q7.png', '第7题图：正n边形三条边AB、BC、CD与外部正方形BCEF示意图');
  setImg('math9b_tq_ym1_25_q9', 'assets/hd-diagrams/math9b_tq_ym1_25/q9.png', '第9题图：新款茶吧机纯矢量示意图与水温y(℃)-通电时间x(min)函数图象');
  setImg('math9b_tq_ym1_25_q14', 'assets/hd-diagrams/math9b_tq_ym1_25/q14.png', '第14题图：完全打开的120°扇形纸叠扇ABC（点D、E及扇骨扇面）示意图');
  setImg('math9b_tq_ym1_25_q15', 'assets/hd-diagrams/math9b_tq_ym1_25/q15.png', '第15题图：∠ABC=60°的菱形ABCD折叠△ABP得△AEP及DE中点F与线段CF');
  setImg('math9b_tq_ym1_25_q18', 'assets/hd-diagrams/math9b_tq_ym1_25/q18.png', '第18题图：矩形ABCD边BC上两点E、F及连线AF、DE示意图');
  setImg('math9b_tq_ym1_25_q19', 'assets/hd-diagrams/math9b_tq_ym1_25/q19.png', '第19题图：手提电脑支架侧面结构图①、实验研究几何图②与应用研究几何图③');
  setImg('math9b_tq_ym1_25_q20', 'assets/hd-diagrams/math9b_tq_ym1_25/q20.png', '第20题图：Rt△ABC中以AC上点O为圆心OC为半径的圆与AB相切于点D及弦CD');
  setImg('math9b_tq_ym1_25_q21', 'assets/hd-diagrams/math9b_tq_ym1_25/q21.png', '第21题图：创意设计比赛成绩频数分布直方图与扇形统计图');
  setImg('math9b_tq_ym1_25_q23', 'assets/hd-diagrams/math9b_tq_ym1_25/q23.png', '第23题图：弹簧长度y与所挂物体质量x的6次测量数据表');
  setImg('math9b_tq_ym1_25_q24', 'assets/hd-diagrams/math9b_tq_ym1_25/q24.png', '第24题图：抛物线y=ax²+bx-3平面直角坐标系示意图及备用图');
  setImg('math9b_tq_ym1_25_q25', 'assets/hd-diagrams/math9b_tq_ym1_25/q25.png', '第25题图：Rt△ABC折叠折痕DE与旋转△DFG综合探究图1、图2及备用图');

  // === #222 2025年5月济南市天桥区九年级数学二模真题卷（15幅超清配图） ===
  setImg('math9b_tq_ym2_25_q3', 'assets/hd-diagrams/math9b_tq_ym2_25/q3.png', '第3题图：竖直三棱柱立体示意图（含正面箭头）与A、B、C、D四幅视图选项');
  setImg('math9b_tq_ym2_25_q4', 'assets/hd-diagrams/math9b_tq_ym2_25/q4.png', '第4题图：CPU、GPU、电路走线及同心圆形对称四款芯片图标A、B、C、D');
  setImg('math9b_tq_ym2_25_q5', 'assets/hd-diagrams/math9b_tq_ym2_25/q5.png', '第5题图：数轴上实数m、0、1、n对应点位置示意图');
  setImg('math9b_tq_ym2_25_q7', 'assets/hd-diagrams/math9b_tq_ym2_25/q7.png', '第7题图：平行线a∥b与直角三角形BCD（∠DCB=90°）及∠1、∠2示意图');
  setImg('math9b_tq_ym2_25_q9', 'assets/hd-diagrams/math9b_tq_ym2_25/q9.png', '第9题图：正方形ABCD中点E在AC上及CF⊥ED交对角线BD于点M示意图');
  setImg('math9b_tq_ym2_25_q13', 'assets/hd-diagrams/math9b_tq_ym2_25/q13.png', '第13题图：正五边形与正六边形磁力片共边拼接及所成∠1示意图');
  setImg('math9b_tq_ym2_25_q14', 'assets/hd-diagrams/math9b_tq_ym2_25/q14.png', '第14题图：反比例函数y=k/x、射线OA与尺规作角平分线OP交曲线于点C示意图');
  setImg('math9b_tq_ym2_25_q15', 'assets/hd-diagrams/math9b_tq_ym2_25/q15.png', '第15题图：∠B=60°的菱形ABCD沿MN翻折使B落CD边P处且PN⊥AB示意图');
  setImg('math9b_tq_ym2_25_q18', 'assets/hd-diagrams/math9b_tq_ym2_25/q18.png', '第18题图：平行四边形ABCD中E、F分别在AD、BC上且EF、BD交于点O示意图');
  setImg('math9b_tq_ym2_25_q19', 'assets/hd-diagrams/math9b_tq_ym2_25/q19.png', '第19题图：商场一二楼自动扶梯截面（层高8m）及虚线三段改造A-E-F-C示意图');
  setImg('math9b_tq_ym2_25_q20', 'assets/hd-diagrams/math9b_tq_ym2_25/q20.png', '第20题图：以AD为直径的⊙O与CD相切于D且∠BCD=90°四边形ABCD示意图');
  setImg('math9b_tq_ym2_25_q21', 'assets/hd-diagrams/math9b_tq_ym2_25/q21.png', '第21题图：甲、乙两校40名学生成绩频数分布统计表与平均数/众数/中位数/方差统计表');
  setImg('math9b_tq_ym2_25_q23', 'assets/hd-diagrams/math9b_tq_ym2_25/q23.png', '第23题图：一次函数y=2x+4与反比例函数y=m/x交点及铅垂线MN（图1）与顺时针旋转45°（图2）');
  setImg('math9b_tq_ym2_25_q24', 'assets/hd-diagrams/math9b_tq_ym2_25/q24.png', '第24题图：抛物线型观景台坐标系（图1）、对称支撑柱CD与EF（图2）及限高横杆CE（图3）');
  setImg('math9b_tq_ym2_25_q25', 'assets/hd-diagrams/math9b_tq_ym2_25/q25.png', '第25题图：角平分线定理（图1）、直角三角形应用（图2）、垂直平分线EF（图3）与面积最值（图4）');

  // === #223 2025年4月济南市章丘区九年级数学一模真题卷（16幅超清配图） ===
  setImg('math9b_zq_ym1_25_q3', 'assets/hd-diagrams/math9b_zq_ym1_25/math9b_zq_ym1_25_q3.png', '第3题图：一副三角板叠加摆放（∠BAC=∠EDF=90°，∠B=45°，∠E=60°，BC∥EF，AC与DF交于G）');
  setImg('math9b_zq_ym1_25_q4', 'assets/hd-diagrams/math9b_zq_ym1_25/math9b_zq_ym1_25_q4.png', '第4题图：数轴上实数a（-1与0之间）和b（1右侧）的位置示意图');
  setImg('math9b_zq_ym1_25_q5', 'assets/hd-diagrams/math9b_zq_ym1_25/math9b_zq_ym1_25_q5.png', '第5题图：四幅民间剪纸图案选项A（蝴蝶）、B（带斜穗灯笼）、C（兔子）、D（八瓣团花雪花）');
  setImg('math9b_zq_ym1_25_q8', 'assets/hd-diagrams/math9b_zq_ym1_25/math9b_zq_ym1_25_q8.png', '第8题图：湖边湖堤入口与A、B、C、D四座凉亭通道连接示意图');
  setImg('math9b_zq_ym1_25_q9', 'assets/hd-diagrams/math9b_zq_ym1_25/math9b_zq_ym1_25_q9.png', '第9题图：△ABC中作BC垂直平分线EF交BC于O、以A为圆心AC为半径画弧交AB于D、作CD垂直平分线AM交CD于N及线段ON');
  setImg('math9b_zq_ym1_25_q12', 'assets/hd-diagrams/math9b_zq_ym1_25/math9b_zq_ym1_25_q12.png', '第12题图：4×4正方形网格及顺次连接四边中点的阴影菱形示意图');
  setImg('math9b_zq_ym1_25_q13', 'assets/hd-diagrams/math9b_zq_ym1_25/math9b_zq_ym1_25_q13.png', '第13题图：直角扇形AOB中点D、O关于直线BC对称的阴影弓形与三角形区域示意图');
  setImg('math9b_zq_ym1_25_q14', 'assets/hd-diagrams/math9b_zq_ym1_25/math9b_zq_ym1_25_q14.png', '第14题图：甲（分段变速折线）与乙（匀速直线）离A地距离s与时间t的函数关系图象');
  setImg('math9b_zq_ym1_25_q15', 'assets/hd-diagrams/math9b_zq_ym1_25/math9b_zq_ym1_25_q15.png', '第15题图：矩形ABCD沿折痕MN折叠使点B落在CD边F处得到四边形EFNM及连线DE示意图');
  setImg('math9b_zq_ym1_25_q18', 'assets/hd-diagrams/math9b_zq_ym1_25/math9b_zq_ym1_25_q18.png', '第18题图：平行四边形ABCD对角线AC延长线上两点E、F（AE=CF）及线段DF、BE示意图');
  setImg('math9b_zq_ym1_25_q19', 'assets/hd-diagrams/math9b_zq_ym1_25/math9b_zq_ym1_25_q19.png', '第19题图：公交车站台外观示意图（图1）与矩形站牌ABCD、顶棚AE及底座CF截面几何图（图2）');
  setImg('math9b_zq_ym1_25_q20', 'assets/hd-diagrams/math9b_zq_ym1_25/math9b_zq_ym1_25_q20.png', '第20题图：⊙O直径AB、弦AC与CD、垂线CE⊥DB及直线CF交AB延长线于F示意图');
  setImg('math9b_zq_ym1_25_q21', 'assets/hd-diagrams/math9b_zq_ym1_25/math9b_zq_ym1_25_q21.png', '第21题图：“AI知识竞赛”样本成绩不完整频数分布直方图（50～100分五段）');
  setImg('math9b_zq_ym1_25_q23', 'assets/hd-diagrams/math9b_zq_ym1_25/math9b_zq_ym1_25_q23.png', '第23题图：10×10网格坐标系中y=-x+10与y=12/x图象（图1）及作图用空白网格坐标系（图2）');
  setImg('math9b_zq_ym1_25_q24', 'assets/hd-diagrams/math9b_zq_ym1_25/math9b_zq_ym1_25_q24.png', '第24题图：抛物线y=ax²-2x+c与x轴交于A、B、y轴交于C及动点E（图1）、顶点D与第二象限点P（图2）');
  setImg('math9b_zq_ym1_25_q25', 'assets/hd-diagrams/math9b_zq_ym1_25/math9b_zq_ym1_25_q25.png', '第25题图：相似三角形手拉手旋转探究图1至图6（含直角中点旋转与等腰△ABC瓜豆定比最值）');

  // === #224 2025年5月济南市章丘区九年级数学二模真题卷（16幅超清配图） ===
  setImg('math9b_zq_ym2_25_q2', 'assets/hd-diagrams/math9b_zq_ym2_25/q2.png', 'math9b_zq_ym2_25_q2');
  setImg('math9b_zq_ym2_25_q4', 'assets/hd-diagrams/math9b_zq_ym2_25/q4.png', 'math9b_zq_ym2_25_q4');
  setImg('math9b_zq_ym2_25_q5', 'assets/hd-diagrams/math9b_zq_ym2_25/q5.png', 'math9b_zq_ym2_25_q5');
  setImg('math9b_zq_ym2_25_q9', 'assets/hd-diagrams/math9b_zq_ym2_25/q9.png', 'math9b_zq_ym2_25_q9');
  setImg('math9b_zq_ym2_25_q12', 'assets/hd-diagrams/math9b_zq_ym2_25/q12.png', 'math9b_zq_ym2_25_q12');
  setImg('math9b_zq_ym2_25_q13', 'assets/hd-diagrams/math9b_zq_ym2_25/q13.png', 'math9b_zq_ym2_25_q13');
  setImg('math9b_zq_ym2_25_q14', 'assets/hd-diagrams/math9b_zq_ym2_25/q14.png', 'math9b_zq_ym2_25_q14');
  setImg('math9b_zq_ym2_25_q15', 'assets/hd-diagrams/math9b_zq_ym2_25/q15.png', 'math9b_zq_ym2_25_q15');
  setImg('math9b_zq_ym2_25_q18', 'assets/hd-diagrams/math9b_zq_ym2_25/q18.png', 'math9b_zq_ym2_25_q18');
  setImg('math9b_zq_ym2_25_q19', 'assets/hd-diagrams/math9b_zq_ym2_25/q19.png', 'math9b_zq_ym2_25_q19');
  setImg('math9b_zq_ym2_25_q20', 'assets/hd-diagrams/math9b_zq_ym2_25/q20.png', 'math9b_zq_ym2_25_q20');
  setImg('math9b_zq_ym2_25_q21', 'assets/hd-diagrams/math9b_zq_ym2_25/q21.png', 'math9b_zq_ym2_25_q21');
  setImg('math9b_zq_ym2_25_q22', 'assets/hd-diagrams/math9b_zq_ym2_25/q22.png', 'math9b_zq_ym2_25_q22');
  setImg('math9b_zq_ym2_25_q23', 'assets/hd-diagrams/math9b_zq_ym2_25/q23.png', 'math9b_zq_ym2_25_q23');
  setImg('math9b_zq_ym2_25_q24', 'assets/hd-diagrams/math9b_zq_ym2_25/q24.png', 'math9b_zq_ym2_25_q24');
  setImg('math9b_zq_ym2_25_q25', 'assets/hd-diagrams/math9b_zq_ym2_25/q25.png', 'math9b_zq_ym2_25_q25');

  // === #225 2025年11月济南市章丘区九年级（上）期中数学真题卷（20幅超清配图） ===
  setImg('math9a_zq_mid_25_q1', 'assets/hd-diagrams/math9a_zq_mid_25/math9a_zq_mid_25_q1.png', '第1题图：五块小正方体组合立体图形及A、B、C、D四幅视图选项');
  setImg('math9a_zq_mid_25_q2', 'assets/hd-diagrams/math9a_zq_mid_25/math9a_zq_mid_25_q2.png', '第2题图：△ABC中点D在边AB上及线段CD示意图');
  setImg('math9a_zq_mid_25_q4', 'assets/hd-diagrams/math9a_zq_mid_25/math9a_zq_mid_25_q4.png', '第4题图：利用相似三角形估算河宽（AB⊥BC、CD⊥BC、A-E-D共线）示意图');
  setImg('math9a_zq_mid_25_q6', 'assets/hd-diagrams/math9a_zq_mid_25/math9a_zq_mid_25_q6.png', '第6题图：△ADE中BC∥DE且AB/DB=3/2示意图');
  setImg('math9a_zq_mid_25_q8', 'assets/hd-diagrams/math9a_zq_mid_25/math9a_zq_mid_25_q8.png', '第8题图：一次函数y=kx-k与反比例函数y=k/x同坐标系A、B、C、D四幅选项图');
  setImg('math9a_zq_mid_25_q9', 'assets/hd-diagrams/math9a_zq_mid_25/math9a_zq_mid_25_q9.png', '第9题图：△ABC中尺规作∠ACH=∠B交AB中点H的弧线作图示意图');
  setImg('math9a_zq_mid_25_q10', 'assets/hd-diagrams/math9a_zq_mid_25/math9a_zq_mid_25_q10.png', '第10题图：正方形ABCD外延H点（BH=BD）连DH交AC、BC于E、F及BE示意图');
  setImg('math9a_zq_mid_25_q12', 'assets/hd-diagrams/math9a_zq_mid_25/math9a_zq_mid_25_q12.png', '第12题图：菱形ABCD对角线AC、BD及垂线AE⊥BC示意图');
  setImg('math9a_zq_mid_25_q13', 'assets/hd-diagrams/math9a_zq_mid_25/math9a_zq_mid_25_q13.png', '第13题图：盆景与黄金分割线段A-B-C（AB>BC）示意图');
  setImg('math9a_zq_mid_25_q14', 'assets/hd-diagrams/math9a_zq_mid_25/math9a_zq_mid_25_q14.png', '第14题图：小孔成像原理示意图（物距45cm、暗盒深20cm、物体AB与倒像CD）');
  setImg('math9a_zq_mid_25_q15', 'assets/hd-diagrams/math9a_zq_mid_25/math9a_zq_mid_25_q15.png', '第15题图：坐标系中正方形OABC与反比例函数y=k/x交于D、E及△ODE示意图');
  setImg('math9a_zq_mid_25_q17', 'assets/hd-diagrams/math9a_zq_mid_25/math9a_zq_mid_25_q17.png', '第17题图：菱形ABCD中E在AB上、F在BC上（AE=CF）及线段AF、CE示意图');
  setImg('math9a_zq_mid_25_q18', 'assets/hd-diagrams/math9a_zq_mid_25/math9a_zq_mid_25_q18.png', '第18题图：地面直立两根立柱AB（影长BC）与DE平行投影示意图');
  setImg('math9a_zq_mid_25_q19', 'assets/hd-diagrams/math9a_zq_mid_25/math9a_zq_mid_25_q19.png', '第19题图：四周镶等宽花边矩形地毯图案（图①）及中央6×3矩形示意图（图②）');
  setImg('math9a_zq_mid_25_q20', 'assets/hd-diagrams/math9a_zq_mid_25/math9a_zq_mid_25_q20.png', '第20题图：方格坐标系中位似图形△OAB与△O₁A₁B₁网格图');
  setImg('math9a_zq_mid_25_q21', 'assets/hd-diagrams/math9a_zq_mid_25/math9a_zq_mid_25_q21.png', '第21题图：AB∥CD且AC与BD交于E及线段BC示意图');
  setImg('math9a_zq_mid_25_q22', 'assets/hd-diagrams/math9a_zq_mid_25/math9a_zq_mid_25_q22.png', '第22题图：教室消毒效果y（效力）随时间x（分钟）三段变化函数图象');
  setImg('math9a_zq_mid_25_q23', 'assets/hd-diagrams/math9a_zq_mid_25/math9a_zq_mid_25_q23.png', '第23题图：学生放学回家方式不完整条形统计图（A至E）与扇形统计图（B占30%）');
  setImg('math9a_zq_mid_25_q24', 'assets/hd-diagrams/math9a_zq_mid_25/math9a_zq_mid_25_q24.png', '第24题图：反比例与一次函数交于A、B、C（图1）及AE绕A顺时针旋转90°至AF（图2）');
  setImg('math9a_zq_mid_25_q25', 'assets/hd-diagrams/math9a_zq_mid_25/math9a_zq_mid_25_q25.png', '第25题图：双正方形手拉手全等（图1）、相似（图2）及双45°平行四边形相似探究（图3）');

  // === #226 2026年4月济南市章丘区九年级物理一模真题卷（24幅超清配图） ===
  setImg('phy9b_zq_ym1_26_q4', 'assets/hd-diagrams/phy9b_zq_ym1_26/q4.png', '第4题图：金陵金箔羽毛摩擦起电吸取金箔三步过程示意图（甲、乙、丙）');
  setImg('phy9b_zq_ym1_26_q7', 'assets/hd-diagrams/phy9b_zq_ym1_26/q7.png', '第7题图：中国古代光学智慧四实例（甲圭表日影、乙阳燧取火、丙悬镜见四邻、丁背日喷水成虹霓）');
  setImg('phy9b_zq_ym1_26_q8', 'assets/hd-diagrams/phy9b_zq_ym1_26/q8.png', '第8题图：物理课本四幅经典插图（甲试电笔、乙干路电流表实物图、丙支路开关实物图、丁交流发电机原理图）');
  setImg('phy9b_zq_ym1_26_q9', 'assets/hd-diagrams/phy9b_zq_ym1_26/q9.png', '第9题图：吸盘式挂衣钩吸附在平滑墙面上的实景图');
  setImg('phy9b_zq_ym1_26_q10', 'assets/hd-diagrams/phy9b_zq_ym1_26/q10.png', '第10题图：“隔板移物”双蹄形磁体悬吊导体棒闭合回路装置（图甲）与通电导体在磁场中受力实验装置（图乙）');
  setImg('phy9b_zq_ym1_26_q11', 'assets/hd-diagrams/phy9b_zq_ym1_26/q11.png', '第11题图：手机摄像头扫描共享单车二维码及街头共享单车实景图');
  setImg('phy9b_zq_ym1_26_q12', 'assets/hd-diagrams/phy9b_zq_ym1_26/q12.png', '第12题图：中国现代科技四联实景图（甲神舟十六号发射、乙人造地球卫星、丙鲲龙AG600入水、丁奋斗者号潜水器）');
  setImg('phy9b_zq_ym1_26_q13', 'assets/hd-diagrams/phy9b_zq_ym1_26/q13.png', '第13题图：力学与压强浮力四情景（甲下宽上窄水坝、乙蓄水槽与A/B/C三竖管、丙托里拆利76cm水银柱实验、丁热气球）');
  setImg('phy9b_zq_ym1_26_q14', 'assets/hd-diagrams/phy9b_zq_ym1_26/q14.png', '第14题图：公路检查站“地磅”工作原理图（双弹簧称重台板、竖直变阻器R与接线柱1/2/3、保护电阻R₀及显示器电路）');
  setImg('phy9b_zq_ym1_26_q15', 'assets/hd-diagrams/phy9b_zq_ym1_26/q15.png', '第15题图：“嫦娥五号”返回器“打水漂”返回着陆轨迹简化示意图（含地球、大气层虚线边界及A、B、C、D四点）');
  setImg('phy9b_zq_ym1_26_q16', 'assets/hd-diagrams/phy9b_zq_ym1_26/q16.png', '第16题图：夜景水平桥面浅水区路灯A与深水区路灯B在水面形成倒影的实景图');
  setImg('phy9b_zq_ym1_26_q17', 'assets/hd-diagrams/phy9b_zq_ym1_26/q17.png', '第17题图：智能扫地机器人灰尘光敏传感器电磁继电器控制电路与工作电路原理图（含触点A/B/C、电动机、指示灯与光敏电阻R）');
  setImg('phy9b_zq_ym1_26_q18', 'assets/hd-diagrams/phy9b_zq_ym1_26/q18.png', '第18题图：城市超级充换电服务中心电动汽车充放电桩实景图');
  setImg('phy9b_zq_ym1_26_q19', 'assets/hd-diagrams/phy9b_zq_ym1_26/q19.png', '第19题图：《天工开物》捣谷用脚踏舂实物模型（图甲）与以O为支点、脚踩动力F₁、碓头阻力F₂杠杆示意图（图乙）');
  setImg('phy9b_zq_ym1_26_q20', 'assets/hd-diagrams/phy9b_zq_ym1_26/q20.png', '第20题图：滑块沿斜面下滑情景与重心黑点作图题图');
  setImg('phy9b_zq_ym1_26_q20_ans', 'assets/hd-diagrams/phy9b_zq_ym1_26/q20_ans.png', '第20题官方参考作图：滑块沿斜面下滑受力示意图（竖直向下重力G、垂直斜面向上支持力F、沿斜面向上摩擦力f）');
  setImg('phy9b_zq_ym1_26_q21_ans', 'assets/hd-diagrams/phy9b_zq_ym1_26/q21_ans.png', '第21题官方参考作图：地铁自助售票机电路设计图（S₁与S₂并联后串电动机M，再与S₃串联灯泡支路并联，所有分支交叉点标实心黑点）');
  setImg('phy9b_zq_ym1_26_q22', 'assets/hd-diagrams/phy9b_zq_ym1_26/q22.png', '第22题图：世界最大“升船电梯”——三峡升船机游轮驶入承船厢运行实景图');
  setImg('phy9b_zq_ym1_26_q23', 'assets/hd-diagrams/phy9b_zq_ym1_26/q23.png', '第23题图：宇树Unitree G1人形机器人实景图');
  setImg('phy9b_zq_ym1_26_q24', 'assets/hd-diagrams/phy9b_zq_ym1_26/q24.png', '第24题图：车载电热水杯双挡简化电路图（12V电源、干路开关S₁、加热电阻R₁与R₂串联、开关S₂并联在R₂两端）');
  setImg('phy9b_zq_ym1_26_q25', 'assets/hd-diagrams/phy9b_zq_ym1_26/q25.png', '第25题图：“探究凸透镜成像规律”三联实验图（甲测焦距f=10.0cm、乙光具座10cm/25cm/55cm、丙眼镜矫正成像）');
  setImg('phy9b_zq_ym1_26_q26', 'assets/hd-diagrams/phy9b_zq_ym1_26/q26.png', '第26题图：小杆秤与杠杆平衡条件探究四联图（图甲杆秤A/B/C/E/D、图乙垫块M水平静止、图丙挂钩码倾斜、图丁铅笔芯三连图）');
  setImg('phy9b_zq_ym1_26_q27', 'assets/hd-diagrams/phy9b_zq_ym1_26/q27.png', '第27题图：“探究电流与电阻的关系”三联图（甲待补线实物图、乙I–R反比例曲线及阴影面积3V图像、丙无电压表测R滑动电路图）');
  setImg('phy9b_zq_ym1_26_q27_ans', 'assets/hd-diagrams/phy9b_zq_ym1_26/q27_ans.png', '第27(1)题参考连线答案图：将定值电阻R右接线柱平滑不交叉连至滑动变阻器右下接线柱');

  // === #227 2026年5月济南市章丘区九年级物理二模真题卷（36幅超清配图） ===
  setImg('phy9b_zq_ym2_26_q1', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q1.png', '第1题图：巴黎奥运会女子双人10m跳水同步动作实景图');
  setImg('phy9b_zq_ym2_26_q2', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q2.png', '第2题图：祝融号火星车集热窗A与集热窗B位置示意图');
  setImg('phy9b_zq_ym2_26_q3', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q3.png', '第3题图：手机防窥膜PE保护膜与超细百叶窗立体结构图（甲）及可视范围光路图（乙）');
  setImg('phy9b_zq_ym2_26_q3_a', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q3_a.png', '第3题选项A图：水面形成倒影');
  setImg('phy9b_zq_ym2_26_q3_b', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q3_b.png', '第3题选项B图：雨后空中彩虹');
  setImg('phy9b_zq_ym2_26_q3_c', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q3_c.png', '第3题选项C图：墨子小孔成像示意');
  setImg('phy9b_zq_ym2_26_q3_d', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q3_d.png', '第3题选项D图：筷子在水中折断现象');
  setImg('phy9b_zq_ym2_26_q4_a', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q4_a.png', '第4题选项A图：钢丝钳');
  setImg('phy9b_zq_ym2_26_q4_b', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q4_b.png', '第4题选项B图：食品夹');
  setImg('phy9b_zq_ym2_26_q4_c', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q4_c.png', '第4题选项C图：钓鱼竿');
  setImg('phy9b_zq_ym2_26_q4_d', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q4_d.png', '第4题选项D图：筷子');
  setImg('phy9b_zq_ym2_26_q5', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q5.png', '第5题图：牧童静止骑在黄牛背上示意图');
  setImg('phy9b_zq_ym2_26_q6', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q6.png', '第6题图：左右两容器斜管带阀门K且同种液体液面相平示意图');
  setImg('phy9b_zq_ym2_26_q7', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q7.png', '第7题图：跳台滑雪赛道与运动员运动轨迹A-B-C-D及着陆坡示意图');
  setImg('phy9b_zq_ym2_26_q8', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q8.png', '第8题图：灯泡与滑动变阻器P并联及电流表A1、A2实物电路图');
  setImg('phy9b_zq_ym2_26_q9', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q9.png', '第9题图：拉弓射箭（甲）、短道速滑转弯（乙）、注射器压水（丙）与限时跳绳（丁）四联图');
  setImg('phy9b_zq_ym2_26_q10', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q10.png', '第10题图：中国空间站太阳能帆板（甲）、鹊桥二号与嫦娥六号（乙）、CR450动车组（丙）与龙芯3A6000芯片（丁）');
  setImg('phy9b_zq_ym2_26_q11', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q11.png', '第11题图：朝露（甲）、梅花（乙）、爆竹（丙）与司南（丁）古诗文物理四联图');
  setImg('phy9b_zq_ym2_26_q12', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q12.png', '第12题图：《天工开物》舂米工具、试弓定力、六桨客船与筒车引水四联图');
  setImg('phy9b_zq_ym2_26_q13', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q13.png', '第13题图：奥斯特实验（甲）、单瓶煤油电热丝串联变阻器实验（乙）、玻璃棒吸纸屑（丙）与地磁场磁感线（丁）');
  setImg('phy9b_zq_ym2_26_q14', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q14.png', '第14题图：长征火箭升空与北斗全球导航卫星星座示意图');
  setImg('phy9b_zq_ym2_26_q15', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q15.png', '第15题图：汽车尾气CO排放量检测电磁继电器简化电路（弹簧、衔铁、电磁铁、R1气敏电阻、R2与报警装置）');
  setImg('phy9b_zq_ym2_26_q16', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q16.png', '第16题图：中医刮痧（甲）与拔火罐（乙）实景双联图');
  setImg('phy9b_zq_ym2_26_q17', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q17.png', '第17题图：济南南部渗漏带与趵突泉连通器地质剖面及磁悬浮泉标文创示意图');
  setImg('phy9b_zq_ym2_26_q18', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q18.png', '第18题图：光敏电阻R1与电磁继电器智能照明灯电路（220V、A点、灯泡L、R0、R1、S）');
  setImg('phy9b_zq_ym2_26_q19', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q19.png', '第19题图：吊车吊臂绕O点由垂直圆弧状伸缩撑杆顶起货物示意图');
  setImg('phy9b_zq_ym2_26_q20', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q20.png', '第20题图：小车载木箱A向左做匀速直线运动示意图');
  setImg('phy9b_zq_ym2_26_q20_ans', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q20_ans.png', '第20题官方参考作图：木箱A重心处等长竖直向上支持力F支与竖直向下重力G受力示意图');
  setImg('phy9b_zq_ym2_26_q21_ans', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q21_ans.png', '第21题官方参考作图：干路开关S1与电源串联控制杀菌灯L、电动机M与(S2串联电阻R)三支路并联电路图');
  setImg('phy9b_zq_ym2_26_q22', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q22.png', '第22题图：水塔与五层楼自来水管连通器高度h1、h2、h3标注示意图');
  setImg('phy9b_zq_ym2_26_q23', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q23.png', '第23题图：我国航空母舰山东舰航行实景照片');
  setImg('phy9b_zq_ym2_26_q24', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q24.png', '第24题图：简易体重检测核心电路（甲）及压敏电阻RV与压力F的9×9网格关系曲线（乙）');
  setImg('phy9b_zq_ym2_26_q25', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q25.png', '第25题图：渤海水与黄河水交汇（甲）、托盘天平82.4g（乙）、量筒40mL（丙）与U形管双探头测密度（丁）');
  setImg('phy9b_zq_ym2_26_q26', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q26.png', '第26题图：水沸腾装置/99℃温度计/气泡a、b/海波水浴图1、海波与水升温曲线图2及双试管沸腾A、B、C图3');
  setImg('phy9b_zq_ym2_26_q27', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q27.png', '第27题图：伏安法测电阻实物错接电路（甲）、0.12A电流表表盘（乙）及单表测Rx阻值拓展四电路A、B、C、D');
  setImg('phy9b_zq_ym2_26_q27_ans', 'assets/hd-diagrams/phy9b_zq_ym2_26/phy9b_zq_ym2_26_q27_ans.png', '第27(1)题官方参考改错连线图：电流表负接线柱至R右端导线打红×，改接至R左接线柱');

  // === #228 2026年1月济南市章丘区八年级（上）期末物理真题卷（27幅超清配图） ===
  setImg('phy8a_zq_fin_26_q1', 'assets/hd-diagrams/phy8a_zq_fin_26/q1.png', '第1题图：嫦娥六号上升器携带月球样品自月球背面起飞实景图（标注“上升器”）');
  setImg('phy8a_zq_fin_26_q2', 'assets/hd-diagrams/phy8a_zq_fin_26/q2.png', '第2题图：常见智能手机外观实景图');
  setImg('phy8a_zq_fin_26_q3', 'assets/hd-diagrams/phy8a_zq_fin_26/q3.png', '第3题图：非物质文化遗产皮影戏屏幕人物光影表演实景图');
  setImg('phy8a_zq_fin_26_q4_a', 'assets/hd-diagrams/phy8a_zq_fin_26/q4_a.png', '第4题图A：光从空气中树木斜射入水中，折射光线向法线偏折进入潜水员眼睛（正确光路）');
  setImg('phy8a_zq_fin_26_q4_b', 'assets/hd-diagrams/phy8a_zq_fin_26/q4_b.png', '第4题图B：光在水面反射回空气进入空气中眼睛的光路图');
  setImg('phy8a_zq_fin_26_q4_c', 'assets/hd-diagrams/phy8a_zq_fin_26/q4_c.png', '第4题图C：光线传播方向画反（从水中眼睛射向岸上树木）的光路图');
  setImg('phy8a_zq_fin_26_q4_d', 'assets/hd-diagrams/phy8a_zq_fin_26/q4_d.png', '第4题图D：光从空气斜射入水中时折射光线远离法线偏折的光路图');
  setImg('phy8a_zq_fin_26_q6_a', 'assets/hd-diagrams/phy8a_zq_fin_26/q6_a.png', '第6题图A：s-t图像（兔子后出发但途中追上并先到达终点）');
  setImg('phy8a_zq_fin_26_q6_b', 'assets/hd-diagrams/phy8a_zq_fin_26/q6_b.png', '第6题图B：s-t图像（乌龟先出发并先到达终点，兔子后出发速度更快但仍后到终点，符合题意）');
  setImg('phy8a_zq_fin_26_q6_c', 'assets/hd-diagrams/phy8a_zq_fin_26/q6_c.png', '第6题图C：s-t图像（同时出发乌龟有路程领先，但兔子反超先到终点）');
  setImg('phy8a_zq_fin_26_q6_d', 'assets/hd-diagrams/phy8a_zq_fin_26/q6_d.png', '第6题图D：s-t图像（同时出发乌龟有路程领先，二者同时到达终点）');
  setImg('phy8a_zq_fin_26_q7', 'assets/hd-diagrams/phy8a_zq_fin_26/q7.png', '第7题图：“AI科技化妆镜”实物及摄像头、显示屏位置标注示意图');
  setImg('phy8a_zq_fin_26_q9', 'assets/hd-diagrams/phy8a_zq_fin_26/q9.png', '第9题图：《梦溪笔谈》中鸢的影子（图-1）、小孔成像（图-2）与水面镜面反射倒影（图-3）三联光路示意图');
  setImg('phy8a_zq_fin_26_q10', 'assets/hd-diagrams/phy8a_zq_fin_26/q10.png', '第10题图：平直轨道上匀速行驶的小火车从顶部小孔竖直向上弹出小球实验实景图');
  setImg('phy8a_zq_fin_26_q13', 'assets/hd-diagrams/phy8a_zq_fin_26/q13.png', '第13题图：课间15分钟校园体育活动四联图（甲：跳绳、乙：打乒乓球、丙：排球练习、丁：跳远）');
  setImg('phy8a_zq_fin_26_q14', 'assets/hd-diagrams/phy8a_zq_fin_26/q14.png', '第14题图：方格坐标系中过原点的正比例直线图像');
  setImg('phy8a_zq_fin_26_q15', 'assets/hd-diagrams/phy8a_zq_fin_26/q15.png', '第15题图：水平地面物块受水平推力F示意图（图甲）及推力F-t图像与速度v-t图像（图乙）');
  setImg('phy8a_zq_fin_26_q18', 'assets/hd-diagrams/phy8a_zq_fin_26/q18.png', '第18题图：喷水池底射灯无水时在池壁S点成光斑及水位a、b虚线位置示意图');
  setImg('phy8a_zq_fin_26_q19', 'assets/hd-diagrams/phy8a_zq_fin_26/q19.png', '第19题图：用手握住竖直玻璃瓶保持静止的受力示意图');
  setImg('phy8a_zq_fin_26_q20', 'assets/hd-diagrams/phy8a_zq_fin_26/q20.png', '第20题图：“猴子捞月”寓言图甲与井口水面、猴子眼睛、月亮M作图底图乙');
  setImg('phy8a_zq_fin_26_q20_ans', 'assets/hd-diagrams/phy8a_zq_fin_26/q20_ans.png', '第20题官方参考作图：作出月亮像M\'（垂直等距虚线）、反射点O及入射光线M→O与反射光线O→眼睛');
  setImg('phy8a_zq_fin_26_q21', 'assets/hd-diagrams/phy8a_zq_fin_26/q21.png', '第21题图：物体A随水平传送带向右匀速运动示意图');
  setImg('phy8a_zq_fin_26_q21_ans', 'assets/hd-diagrams/phy8a_zq_fin_26/q21_ans.png', '第21题官方参考作图：物体A重心竖直向上支持力F与竖直向下重力G等长受力示意图（无摩擦力）');
  setImg('phy8a_zq_fin_26_q22', 'assets/hd-diagrams/phy8a_zq_fin_26/q22.png', '第22题图：我国“奋斗者”号载人潜水器实景图');
  setImg('phy8a_zq_fin_26_q24', 'assets/hd-diagrams/phy8a_zq_fin_26/q24.png', '第24题图：探究平面镜成像装置立体方格图甲（蜡烛A/B/C、玻璃板及a/b/c/d）与玻璃板旋转45°俯视方格图乙（a/b/e/f）');
  setImg('phy8a_zq_fin_26_q25', 'assets/hd-diagrams/phy8a_zq_fin_26/q25.png', '第25题图：测紫砂壶密度实验全图——图(a)紫砂壶甲、右偏指针分度盘乙、40g砝码与3.4g游码丙；图(b)标记补水法三步骤与26mL剩余水量筒放大图');
  setImg('phy8a_zq_fin_26_q26', 'assets/hd-diagrams/phy8a_zq_fin_26/q26.png', '第26题图：斜面小车探究阻力对运动影响实验装置图与运输机空投三物资空中排列图1（A/B/C）及落地位置图2（A/B/C）');

  // === #229 2026年11月济南市章丘区八年级（上）期中物理真题卷（30幅超清配图） ===
  setImg('phy8a_zq_mid_26_q3', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q3.png', '第3题图：超声导盲手杖发射超声波探测5m内障碍物与回波原理示意图');
  setImg('phy8a_zq_mid_26_q4', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q4.png', '第4题图：中国非物质文化遗产古琴（桐木琴体与七根丝弦）演奏示意图');
  setImg('phy8a_zq_mid_26_q5', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q5.png', '第5题图：机场航站楼落地光滑玻璃与乘客及镜中成像示意图');
  setImg('phy8a_zq_mid_26_q6_a', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q6_a.png', '第6题选项A：平行光经凸透镜折射后会聚于右侧焦点F光路图');
  setImg('phy8a_zq_mid_26_q6_b', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q6_b.png', '第6题选项B：光线过左侧焦点F经凸透镜后继续发散光路图');
  setImg('phy8a_zq_mid_26_q6_c', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q6_c.png', '第6题选项C：光线自左侧焦点F射向凹透镜后平行射出光路图');
  setImg('phy8a_zq_mid_26_q6_d', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q6_d.png', '第6题选项D：平行光经凹透镜后会聚于右侧焦点F光路图');
  setImg('phy8a_zq_mid_26_q7', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q7.png', '第7题图：焦距10cm凸透镜作放大镜观察书上“PHYSICS”文字成正立放大“YS”像示意图');
  setImg('phy8a_zq_mid_26_q8', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q8.png', '第8题图：近视眼与远视眼成像及凹/凸透镜矫正四幅眼球光路图（甲、乙、丙、丁）');
  setImg('phy8a_zq_mid_26_q9', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q9.png', '第9题图：甲（6球5等距间隔）与乙（4球3递减间隔）网球从a到b运动频闪照片示意图');
  setImg('phy8a_zq_mid_26_q10', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q10.png', '第10题图：水平入射光线l₁经光学器件偏折为斜向右上出射光线l₂示意图');
  setImg('phy8a_zq_mid_26_q13_a', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q13_a.png', '第13题选项A：蜡烛经小孔在半透明光屏上成倒立实像示意图');
  setImg('phy8a_zq_mid_26_q13_b', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q13_b.png', '第13题选项B：平行光射向粗糙凹凸表面向各方向反射示意图');
  setImg('phy8a_zq_mid_26_q13_c', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q13_c.png', '第13题选项C：小明与小猫隔墙通过上方平面镜互相看见对方的光路可逆示意图');
  setImg('phy8a_zq_mid_26_q13_d', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q13_d.png', '第13题选项D：白光经玻璃三棱镜色散在白屏上形成彩色光带示意图');
  setImg('phy8a_zq_mid_26_q14', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q14.png', '第14题图：甲、乙二人平直公路运动的s-t图像（交点(10s,10m)，甲5s出发、乙0s从20m出发）');
  setImg('phy8a_zq_mid_26_q16', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q16.png', '第16题图：甲图刻度尺测木块长度（5.00cm至9.58cm）与乙图机械停表双放大读数（5分7.5秒=307.5s）');
  setImg('phy8a_zq_mid_26_q17', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q17.png', '第17题图：明水古城电子噪声监测仪显示屏显示53.9 dB示意图');
  setImg('phy8a_zq_mid_26_q18', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q18.png', '第18题图：光在空气与玻璃界面MN、法线PQ交点O发生反射折射（∠COM=∠AON=∠BOQ=30°）');
  setImg('phy8a_zq_mid_26_q19', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q19.png', '第19题图：检查视力时左侧平面镜、右侧发光视力表（间距2.9m）与面向左坐的小红位置示意图');
  setImg('phy8a_zq_mid_26_q20', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q20.png', '第20题图：站在倾斜放置平面镜前的顾客AB示意图');
  setImg('phy8a_zq_mid_26_q20_ans', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q20_ans.png', '第20题参考作图：延长镜面作双垂线标直角符号并画出倾斜平面镜中对称虚像虚线箭头A\'B\'');
  setImg('phy8a_zq_mid_26_q21', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q21.png', '第21题图：凸透镜（F、O、F）及已知过光心入射光线a（左下）与平行射出折射光线b（向左）');
  setImg('phy8a_zq_mid_26_q21_ans', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q21_ans.png', '第21题参考作图：光线a直穿光心O向左下射出折射光线，光线b由右上方过右焦点F射向透镜的入射光线');
  setImg('phy8a_zq_mid_26_q22', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q22.png', '第22题图：路段区间测速交通标识牌（限速100km/h、前方进入区间测速、长度8km）');
  setImg('phy8a_zq_mid_26_q23', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q23.png', '第23题图：城市巡警电动巡逻车矢量示意图');
  setImg('phy8a_zq_mid_26_q24', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q24.png', '第24题图：观光汽车匀速朝山谷隧道入口行驶（鸣笛位置→听到回声位置，方向向左v）示意图');
  setImg('phy8a_zq_mid_26_q25', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q25.png', '第25题图：“水瓶琴”8只相同玻璃瓶从左到右装水量依次增多示意图');
  setImg('phy8a_zq_mid_26_q26', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q26.png', '第26题图：甲图探究平面镜成像特点玻璃板与蜡烛A/B装置；乙图宠物狗照镜子沿MN截半平移示意图');
  setImg('phy8a_zq_mid_26_q27', 'assets/hd-diagrams/phy8a_zq_mid_26/phy8a_zq_mid_26_q27.png', '第27题图：图1（太空水球与放大镜看字）及图2（甲测焦距50→60cm、乙光具座蜡烛20cm/透镜50cm/光屏65cm）');

  // === #230 2026年4月济南市历城区九年级中考一模英语真题（10幅1:1原卷超清配图） ===
  setImg('eng9b_lc_ym1_26_read_b', 'assets/exams/eng9b-lc-ym1-2026/read_b_poster.png', '阅读理解B篇海报：World Water Day 2026', 540);
  setImg('eng9b_lc_ym1_26_q34_a',  'assets/exams/eng9b-lc-ym1-2026/q34_a.png',        '第34题选项A篇章结构图', 150);
  setImg('eng9b_lc_ym1_26_q34_b',  'assets/exams/eng9b-lc-ym1-2026/q34_b.png',        '第34题选项B篇章结构图', 150);
  setImg('eng9b_lc_ym1_26_q34_c',  'assets/exams/eng9b-lc-ym1-2026/q34_c.png',        '第34题选项C篇章结构图', 150);
  setImg('eng9b_lc_ym1_26_q34_d',  'assets/exams/eng9b-lc-ym1-2026/q34_d.png',        '第34题选项D篇章结构图', 150);
  setImg('eng9b_lc_ym1_26_q76',    'assets/exams/eng9b-lc-ym1-2026/q76.png',          '第76题情景运用配图', 230);
  setImg('eng9b_lc_ym1_26_q77',    'assets/exams/eng9b-lc-ym1-2026/q77.png',          '第77题情景运用配图', 230);
  setImg('eng9b_lc_ym1_26_q78',    'assets/exams/eng9b-lc-ym1-2026/q78.png',          '第78题情景运用配图', 230);
  setImg('eng9b_lc_ym1_26_q79',    'assets/exams/eng9b-lc-ym1-2026/q79.png',          '第79题情景运用配图', 230);
  setImg('eng9b_lc_ym1_26_q80',    'assets/exams/eng9b-lc-ym1-2026/q80.png',          '第80题情景运用配图', 230);

  // === #231 2026年4月济南高新区九年级中考一模英语真题（15幅1:1原卷超清配图） ===
  setImg('eng9b_gx_ym1_26_read_b', 'assets/exams/eng9b-gx-ym1-2026/read_b.png', '阅读理解B篇原卷插图', 220);
  setImg('eng9b_gx_ym1_26_q31_a',  'assets/exams/eng9b-gx-ym1-2026/q31_a.png',  '第31题选项A原卷插图', 140);
  setImg('eng9b_gx_ym1_26_q31_b',  'assets/exams/eng9b-gx-ym1-2026/q31_b.png',  '第31题选项B原卷插图', 140);
  setImg('eng9b_gx_ym1_26_q31_c',  'assets/exams/eng9b-gx-ym1-2026/q31_c.png',  '第31题选项C原卷插图', 140);
  setImg('eng9b_gx_ym1_26_q31_d',  'assets/exams/eng9b-gx-ym1-2026/q31_d.png',  '第31题选项D原卷插图', 140);
  setImg('eng9b_gx_ym1_26_read_d', 'assets/exams/eng9b-gx-ym1-2026/read_d.png', '阅读理解D篇原卷插图', 200);
  setImg('eng9b_gx_ym1_26_q37_a',  'assets/exams/eng9b-gx-ym1-2026/q37_a.png',  '第37题选项A原卷示意图', 160);
  setImg('eng9b_gx_ym1_26_q37_b',  'assets/exams/eng9b-gx-ym1-2026/q37_b.png',  '第37题选项B原卷示意图', 160);
  setImg('eng9b_gx_ym1_26_q37_c',  'assets/exams/eng9b-gx-ym1-2026/q37_c.png',  '第37题选项C原卷示意图', 160);
  setImg('eng9b_gx_ym1_26_q37_d',  'assets/exams/eng9b-gx-ym1-2026/q37_d.png',  '第37题选项D原卷示意图', 160);
  setImg('eng9b_gx_ym1_26_q76',    'assets/exams/eng9b-gx-ym1-2026/q76.png',    '第76题情景运用配图', 240);
  setImg('eng9b_gx_ym1_26_q77',    'assets/exams/eng9b-gx-ym1-2026/q77.png',    '第77题情景运用配图', 240);
  setImg('eng9b_gx_ym1_26_q78',    'assets/exams/eng9b-gx-ym1-2026/q78.png',    '第78题情景运用配图', 240);
  setImg('eng9b_gx_ym1_26_q79',    'assets/exams/eng9b-gx-ym1-2026/q79.png',    '第79题情景运用配图', 240);
  setImg('eng9b_gx_ym1_26_q80',    'assets/exams/eng9b-gx-ym1-2026/q80.png',    '第80题情景运用配图', 240);

  // === #232 2026年5月济南市市中区九年级中考二模英语真题（7幅1:1原卷超清配图） ===
  setImg('eng9b_sz_ym2_26_read_a', 'assets/exams/eng9b-sz-ym2-2026/read_a.png', '阅读A篇：四种教室座位排列方式示意图', 560);
  setImg('eng9b_sz_ym2_26_read_d', 'assets/exams/eng9b-sz-ym2-2026/read_d.png', '阅读D篇：蒲公英形态插图', 240);
  setImg('eng9b_sz_ym2_26_q76',    'assets/exams/eng9b-sz-ym2-2026/q76.png',    '第76题情景运用配图', 240);
  setImg('eng9b_sz_ym2_26_q77',    'assets/exams/eng9b-sz-ym2-2026/q77.png',    '第77题情景运用配图', 240);
  setImg('eng9b_sz_ym2_26_q78',    'assets/exams/eng9b-sz-ym2-2026/q78.png',    '第78题情景运用配图', 240);
  setImg('eng9b_sz_ym2_26_q79',    'assets/exams/eng9b-sz-ym2-2026/q79.png',    '第79题情景运用配图', 240);
  setImg('eng9b_sz_ym2_26_q80',    'assets/exams/eng9b-sz-ym2-2026/q80.png',    '第80题情景运用配图', 260);

  // === #233 2025年济南市中考英语官方真题（7幅1:1原卷超清配图） ===
  setImg('eng9_zk_25_read_a',          'assets/exams/eng9-zk-2025/read_a.png',          '阅读理解A篇：How to Look Your Best 图文表', 560);
  setImg('eng9_zk_25_q76',             'assets/exams/eng9-zk-2025/q76.png',             '第76题情景运用配图', 240);
  setImg('eng9_zk_25_q77',             'assets/exams/eng9-zk-2025/q77.png',             '第77题情景运用配图', 240);
  setImg('eng9_zk_25_q78',             'assets/exams/eng9-zk-2025/q78.png',             '第78题情景运用配图', 240);
  setImg('eng9_zk_25_q79',             'assets/exams/eng9-zk-2025/q79.png',             '第79题情景运用配图', 240);
  setImg('eng9_zk_25_q80',             'assets/exams/eng9-zk-2025/q80.png',             '第80题情景运用配图', 240);
  setImg('eng9_zk_25_writing_mindmap', 'assets/exams/eng9-zk-2025/writing_mindmap.png', '作文思维导图：Teenage Sports', 520);
  // === #234 2026年1月济南市章丘区九年级上学期期末英语真题（5幅1:1原卷超清配图） ===
  setImg('eng9a_zq_fin_26_q76', 'assets/exams/eng9a-zq-fin-2026/q76.png', '第76题图');
  setImg('eng9a_zq_fin_26_q77', 'assets/exams/eng9a-zq-fin-2026/q77.png', '第77题图');
  setImg('eng9a_zq_fin_26_q78', 'assets/exams/eng9a-zq-fin-2026/q78.png', '第78题图');
  setImg('eng9a_zq_fin_26_q79', 'assets/exams/eng9a-zq-fin-2026/q79.png', '第79题图');
  setImg('eng9a_zq_fin_26_q80', 'assets/exams/eng9a-zq-fin-2026/q80.png', '第80题图');
  // === #235 2026年1月济南市历下区九年级上学期期末英语真题（5幅1:1原卷超清配图） ===
  setImg('eng9a_lx_fin_26_q76', 'assets/exams/eng9a-lx-fin-2026/q76.png', '第76题图');
  setImg('eng9a_lx_fin_26_q77', 'assets/exams/eng9a-lx-fin-2026/q77.png', '第77题图');
  setImg('eng9a_lx_fin_26_q78', 'assets/exams/eng9a-lx-fin-2026/q78.png', '第78题图');
  setImg('eng9a_lx_fin_26_q79', 'assets/exams/eng9a-lx-fin-2026/q79.png', '第79题图');
  setImg('eng9a_lx_fin_26_q80', 'assets/exams/eng9a-lx-fin-2026/q80.png', '第80题图');
  // === #236 2025年11月济南市天桥区九年级上学期期中英语真题（6幅1:1原卷超清配图） ===
  setImg('eng9a_tq_mid_25_read_a', 'assets/exams/eng9a-tq-mid-2025/read_a.png', '阅读理解A篇：Chinese Culture Lessons 课程表海报', 560);
  setImg('eng9a_tq_mid_25_q76',    'assets/exams/eng9a-tq-mid-2025/q76.png',    '第76题情景运用配图', 230);
  setImg('eng9a_tq_mid_25_q77',    'assets/exams/eng9a-tq-mid-2025/q77.png',    '第77题情景运用配图', 230);
  setImg('eng9a_tq_mid_25_q78',    'assets/exams/eng9a-tq-mid-2025/q78.png',    '第78题情景运用配图', 230);
  setImg('eng9a_tq_mid_25_q79',    'assets/exams/eng9a-tq-mid-2025/q79.png',    '第79题情景运用配图', 230);
  setImg('eng9a_tq_mid_25_q80',    'assets/exams/eng9a-tq-mid-2025/q80.png',    '第80题情景运用配图', 230);
  // === #237 2026年11月济南市章丘区九年级上学期期中英语真题（7幅1:1原卷超清插图） ===
  setImg('eng9a_zq_mid_26_read_a', 'assets/exams/eng9a-zq-mid-2026/read_a.png', '阅读A篇：Future Inventors Challenge 活动公告表', 560);
  setImg('eng9a_zq_mid_26_q76', 'assets/exams/eng9a-zq-mid-2026/q76.png', '第76题图', 240);
  setImg('eng9a_zq_mid_26_q77', 'assets/exams/eng9a-zq-mid-2026/q77.png', '第77题图', 240);
  setImg('eng9a_zq_mid_26_q78', 'assets/exams/eng9a-zq-mid-2026/q78.png', '第78题图', 240);
  setImg('eng9a_zq_mid_26_q79', 'assets/exams/eng9a-zq-mid-2026/q79.png', '第79题图', 240);
  setImg('eng9a_zq_mid_26_q80', 'assets/exams/eng9a-zq-mid-2026/q80.png', '第80题图', 240);
  setImg('eng9a_zq_mid_26_writing_pie', 'assets/exams/eng9a-zq-mid-2026/writing_pie.png', '作文调查饼状图：The most effective ways to boost your memory', 520);
  // === #238 2026年1月山东省统考九年级上学期期末英语真题（4幅1:1原卷超清配图） ===
  setImg('eng9a_sd_fin_26_read_a', 'assets/exams/eng9a-sd-fin-2026/read_a.png', '阅读理解A篇：The Teen Oracle 青少年建议网站论坛原卷配图', 560);
  setImg('eng9a_sd_fin_26_q30_a',  'assets/exams/eng9a-sd-fin-2026/q30_a.png',  '第30题选项A原卷插图', 160);
  setImg('eng9a_sd_fin_26_q30_b',  'assets/exams/eng9a-sd-fin-2026/q30_b.png',  '第30题选项B原卷插图', 160);
  setImg('eng9a_sd_fin_26_q30_c',  'assets/exams/eng9a-sd-fin-2026/q30_c.png',  '第30题选项C原卷插图', 160);

  // === #239 2025年6月济南市章丘区七年级下学期期末英语真题（10幅1:1原卷超清配图） ===
  setImg('eng7b_zq_fin_25_q7_a',          'assets/exams/eng7b-zq-fin-2025/q7_a.png',          '第7题选项A篇章结构图', 150);
  setImg('eng7b_zq_fin_25_q7_b',          'assets/exams/eng7b-zq-fin-2025/q7_b.png',          '第7题选项B篇章结构图', 150);
  setImg('eng7b_zq_fin_25_q7_c',          'assets/exams/eng7b-zq-fin-2025/q7_c.png',          '第7题选项C篇章结构图', 150);
  setImg('eng7b_zq_fin_25_q7_d',          'assets/exams/eng7b-zq-fin-2025/q7_d.png',          '第7题选项D篇章结构图', 150);
  setImg('eng7b_zq_fin_25_q48',           'assets/exams/eng7b-zq-fin-2025/q48.png',           '第48题图', 230);
  setImg('eng7b_zq_fin_25_q49',           'assets/exams/eng7b-zq-fin-2025/q49.png',           '第49题图', 230);
  setImg('eng7b_zq_fin_25_q50',           'assets/exams/eng7b-zq-fin-2025/q50.png',           '第50题图', 230);
  setImg('eng7b_zq_fin_25_q51',           'assets/exams/eng7b-zq-fin-2025/q51.png',           '第51题图', 230);
  setImg('eng7b_zq_fin_25_q52',           'assets/exams/eng7b-zq-fin-2025/q52.png',           '第52题图', 230);
  setImg('eng7b_zq_fin_25_writing_table', 'assets/exams/eng7b-zq-fin-2025/writing_table.png', '作文提示表格：端午节小组成员活动记录', 420);
  // === #240 2026年11月济南市章丘区八年级上学期期中英语真题（5幅1:1原卷超清配图） ===
  setImg('eng8a_zq_mid_26_q76', 'assets/exams/eng8a-zq-mid-2026/q76.png', '第76题图', 230);
  setImg('eng8a_zq_mid_26_q77', 'assets/exams/eng8a-zq-mid-2026/q77.png', '第77题图', 230);
  setImg('eng8a_zq_mid_26_q78', 'assets/exams/eng8a-zq-mid-2026/q78.png', '第78题图', 230);
  setImg('eng8a_zq_mid_26_q79', 'assets/exams/eng8a-zq-mid-2026/q79.png', '第79题图', 230);
  setImg('eng8a_zq_mid_26_q80', 'assets/exams/eng8a-zq-mid-2026/q80.png', '第80题图', 230);
  // === #241 2026年11月济南市历城区七年级上学期期中英语真题（1幅1:1原卷超清插图） ===
  setImg('eng7a_lc_mid_26_read_b', 'assets/exams/eng7a-lc-mid-2026/read_b.png', '阅读理解B篇：七年级校园旅行计划（Trip A / Trip B）图文表', 640);
  // === #242 2025年11月济南市章丘区七年级上学期期中英语真题（5幅1:1原卷超清插图） ===
  setImg('eng7a_zq_mid_25_q47', 'assets/exams/eng7a-zq-mid-2025/q47.png', '第47题图', 240);
  setImg('eng7a_zq_mid_25_q48', 'assets/exams/eng7a-zq-mid-2025/q48.png', '第48题图', 240);
  setImg('eng7a_zq_mid_25_q49', 'assets/exams/eng7a-zq-mid-2025/q49.png', '第49题图', 240);
  setImg('eng7a_zq_mid_25_q50', 'assets/exams/eng7a-zq-mid-2025/q50.png', '第50题图', 240);
  setImg('eng7a_zq_mid_25_q51', 'assets/exams/eng7a-zq-mid-2025/q51.png', '第51题图', 240);
  // === #243 2026年6月济南市历下区七年级下学期期末英语真题（6幅1:1原卷超清配图） ===
  setImg('eng7b_lx_fin_26_read_a', 'assets/exams/eng7b-lx-fin-2026/read_a.png', '阅读理解A篇：Come and Visit Greenland Wildlife Zoo! 游览指南海报', 560);
  setImg('eng7b_lx_fin_26_q76',    'assets/exams/eng7b-lx-fin-2026/q76.png',    '第76题图', 230);
  setImg('eng7b_lx_fin_26_q77',    'assets/exams/eng7b-lx-fin-2026/q77.png',    '第77题图', 230);
  setImg('eng7b_lx_fin_26_q78',    'assets/exams/eng7b-lx-fin-2026/q78.png',    '第78题图', 230);
  setImg('eng7b_lx_fin_26_q79',    'assets/exams/eng7b-lx-fin-2026/q79.png',    '第79题图', 230);
  setImg('eng7b_lx_fin_26_q80',    'assets/exams/eng7b-lx-fin-2026/q80.png',    '第80题图', 230);
  // === #244 2026年1月济南市历下区八年级上学期期末英语真题（6幅1:1原卷超清插图） ===
  setImg('eng8a_lx_fin_26_read_a', 'assets/exams/eng8a-lx-fin-2026/read_a.png', '阅读A篇济南云巴示意图', 260);
  setImg('eng8a_lx_fin_26_q76', 'assets/exams/eng8a-lx-fin-2026/q76.png', '第76题图', 230);
  setImg('eng8a_lx_fin_26_q77', 'assets/exams/eng8a-lx-fin-2026/q77.png', '第77题图', 230);
  setImg('eng8a_lx_fin_26_q78', 'assets/exams/eng8a-lx-fin-2026/q78.png', '第78题图', 230);
  setImg('eng8a_lx_fin_26_q79', 'assets/exams/eng8a-lx-fin-2026/q79.png', '第79题图', 230);
  setImg('eng8a_lx_fin_26_q80', 'assets/exams/eng8a-lx-fin-2026/q80.png', '第80题图', 230);
  // === #245 2026年1月济南市槐荫区八年级上学期期末英语真题（8幅1:1原卷超清插图） ===
  setImg('eng8a_hy_fin_26_read_a', 'assets/exams/eng8a-hy-fin-2026/read_a.png', '阅读A篇：Eat Well, Feel Great! 健康饮食指南图文海报', 560);
  setImg('eng8a_hy_fin_26_q23', 'assets/exams/eng8a-hy-fin-2026/q23.png', '第23题图', 220);
  setImg('eng8a_hy_fin_26_q38', 'assets/exams/eng8a-hy-fin-2026/q38.png', '第38题图：一天中人体皮质醇水平变化曲线图', 480);
  setImg('eng8a_hy_fin_26_q76', 'assets/exams/eng8a-hy-fin-2026/q76_redraw.png?v=1', '第76题图：小女孩和爷爷奶奶在公园', 320);
  setImg('eng8a_hy_fin_26_q77', 'assets/exams/eng8a-hy-fin-2026/q77_redraw.png?v=1', '第77题图：男孩拿着扫帚', 320);
  setImg('eng8a_hy_fin_26_q78', 'assets/exams/eng8a-hy-fin-2026/q78_redraw.png?v=1', '第78题图：案板上的西红柿和刀', 320);
  setImg('eng8a_hy_fin_26_q79', 'assets/exams/eng8a-hy-fin-2026/q79.png', '第79题图', 220);
  setImg('eng8a_hy_fin_26_q80', 'assets/exams/eng8a-hy-fin-2026/q80_redraw.png?v=1', '第80题图：高楼前面有很多人', 320);
  // === #246 2026年11月济南市历城区八年级上学期期中英语真题（3幅1:1原卷超清插图） ===
  setImg('eng8a_lc_mid_26_read_b', 'assets/exams/eng8a-lc-mid-2026/read_b.png', '阅读理解B篇原卷信息海报：The Folk Art Museum 传统民俗艺术博物馆参观指南', 560);
  setImg('eng8a_lc_mid_26_read_c', 'assets/exams/eng8a-lc-mid-2026/read_c.png', '阅读理解C篇原卷插图：奇幻童书封面与男孩飞鸟', 220);
  setImg('eng8a_lc_mid_26_read_d', 'assets/exams/eng8a-lc-mid-2026/read_d.png', '阅读理解D篇原卷插图：身着巨型白腰杓鹬道具服的Matt', 165);
  // === #247 2026年11月济南高新区八年级上学期期中英语真题（11幅1:1原卷超清插图） ===
  setImg('eng8a_gx_mid_26_read_a', 'assets/exams/eng8a-gx-mid-2026/read_a.png', '阅读A篇：中国二十四节气网页介绍图文表（雨水、白露、立冬）', 560);
  setImg('eng8a_gx_mid_26_q40_a', 'assets/exams/eng8a-gx-mid-2026/q40_a.png', '第40题选项A篇章结构图', 150);
  setImg('eng8a_gx_mid_26_q40_b', 'assets/exams/eng8a-gx-mid-2026/q40_b.png', '第40题选项B篇章结构图', 150);
  setImg('eng8a_gx_mid_26_q40_c', 'assets/exams/eng8a-gx-mid-2026/q40_c.png', '第40题选项C篇章结构图', 150);
  setImg('eng8a_gx_mid_26_q40_d', 'assets/exams/eng8a-gx-mid-2026/q40_d.png', '第40题选项D篇章结构图', 150);
  setImg('eng8a_gx_mid_26_q76', 'assets/exams/eng8a-gx-mid-2026/q76.png', '第76题图', 240);
  setImg('eng8a_gx_mid_26_q77', 'assets/exams/eng8a-gx-mid-2026/q77.png', '第77题图', 240);
  setImg('eng8a_gx_mid_26_q78', 'assets/exams/eng8a-gx-mid-2026/q78.png', '第78题图', 240);
  setImg('eng8a_gx_mid_26_q79', 'assets/exams/eng8a-gx-mid-2026/q79.png', '第79题图', 240);
  setImg('eng8a_gx_mid_26_q80', 'assets/exams/eng8a-gx-mid-2026/q80.png', '第80题图', 240);
  setImg('eng8a_gx_mid_26_writing_mindmap', 'assets/exams/eng8a-gx-mid-2026/writing_mindmap.png', '作文思维导图：我的好朋友', 520);
  // === #248 2026年4月济南市槐荫区八年级下学期期中英语真题（6幅1:1原卷超清插图） ===
  setImg('eng8b_hy_mid_26_read_a', 'assets/exams/eng8b-hy-mid-2026/read_a_photo.png?v=1', '阅读理解A篇：FIRST AID FOR BURNS 烧伤急救指南图表', 560);
  setImg('eng8b_hy_mid_26_q76', 'assets/exams/eng8b-hy-mid-2026/q76_photo.png?v=1', '第76题图：雪山上的运动', 230);
  setImg('eng8b_hy_mid_26_q77',    'assets/exams/eng8b-hy-mid-2026/q77_photo.png?v=1', '第77题图：一个男孩捂着脸，旁边画着一颗牙', 230);
  setImg('eng8b_hy_mid_26_q78',    'assets/exams/eng8b-hy-mid-2026/q78_photo.png?v=1', '第78题图：女孩 Helen 坐在椅子上，两只手放在嘴边', 230);
  setImg('eng8b_hy_mid_26_q79',    'assets/exams/eng8b-hy-mid-2026/q79_photo.png?v=2', '第79题图：济南泉城广场的泉标，右上方写着“济南”', 230);
  setImg('eng8b_hy_mid_26_q80', 'assets/exams/eng8b-hy-mid-2026/q80_photo.png?v=2', '第80题图：一个男孩张大嘴，伸手推着另一个男孩', 230);
  // === #249 2025年12月济南高新区五校联考九年级上学期英语真题（10幅1:1原卷超清插图） ===
  setImg('eng9a_gx_5sc_25_read_a', 'assets/exams/eng9a-gx-5school-2025/read_a.png', '阅读理解A篇：Palmolive Soap 与 Lightning Freezer 两则复古英文商品广告', 560);
  setImg('eng9a_gx_5sc_25_q35_a',  'assets/exams/eng9a-gx-5school-2025/q35_a.png',  '第35题选项A篇章结构图', 150);
  setImg('eng9a_gx_5sc_25_q35_b',  'assets/exams/eng9a-gx-5school-2025/q35_b.png',  '第35题选项B篇章结构图', 150);
  setImg('eng9a_gx_5sc_25_q35_c',  'assets/exams/eng9a-gx-5school-2025/q35_c.png',  '第35题选项C篇章结构图', 150);
  setImg('eng9a_gx_5sc_25_q35_d',  'assets/exams/eng9a-gx-5school-2025/q35_d.png',  '第35题选项D篇章结构图', 150);
  setImg('eng9a_gx_5sc_25_q76',    'assets/exams/eng9a-gx-5school-2025/q76.png',    '第76题图', 230);
  setImg('eng9a_gx_5sc_25_q77',    'assets/exams/eng9a-gx-5school-2025/q77.png',    '第77题图', 230);
  setImg('eng9a_gx_5sc_25_q78',    'assets/exams/eng9a-gx-5school-2025/q78.png',    '第78题图', 230);
  setImg('eng9a_gx_5sc_25_q79',    'assets/exams/eng9a-gx-5school-2025/q79.png',    '第79题图', 230);
  setImg('eng9a_gx_5sc_25_q80',    'assets/exams/eng9a-gx-5school-2025/q80.png',    '第80题图', 230);
  // === #250 2026年4月济南高新区九年级数学一模真题卷（14幅纯矢量超清配图） ===
  setImg('math9b_gx_ym1_26_q2',  'assets/exams/math9b-gx-ym1-2026/q2.png',  '第2题 燕尾榫正面立体图与主视图A-D四选一', 620);
  setImg('math9b_gx_ym1_26_q4',  'assets/exams/math9b-gx-ym1-2026/q4.png',  '第4题 围棋棋子轴对称与中心对称图形辨析（A-D四选一）', 580);
  setImg('math9b_gx_ym1_26_q9',  'assets/exams/math9b-gx-ym1-2026/q9.png',  '第9题 平行四边形ABCD尺规作图求四边形ECDH面积', 360);
  setImg('math9b_gx_ym1_26_q10', 'assets/exams/math9b-gx-ym1-2026/q10.png', '第10题 抛物线y=-x²+2x+m+1图象与综合判断', 320);
  setImg('math9b_gx_ym1_26_q12', 'assets/exams/math9b-gx-ym1-2026/q12.png', '第12题 △ABC中AD⊥BC与AE平分∠BAC求∠B', 320);
  setImg('math9b_gx_ym1_26_q14', 'assets/exams/math9b-gx-ym1-2026/q14.png', '第14题 平面镜光线反射求入射光线AB函数关系式', 340);
  setImg('math9b_gx_ym1_26_q15', 'assets/exams/math9b-gx-ym1-2026/q15.png', '第15题 矩形ABCD沿AE折叠求线段CF最小值', 270);
  setImg('math9b_gx_ym1_26_q18', 'assets/exams/math9b-gx-ym1-2026/q18.png', '第18题 菱形ABCD中BE⊥CD、DF⊥BC求证BF=DE', 320);
  setImg('math9b_gx_ym1_26_q19', 'assets/exams/math9b-gx-ym1-2026/q19.png', '第19题 社区文化活动室遮阳篷侧面与太阳光阴影示意图', 350);
  setImg('math9b_gx_ym1_26_q20', 'assets/exams/math9b-gx-ym1-2026/q20.png', '第20题 ⊙O内接△ABC切线判定与求OF长', 330);
  setImg('math9b_gx_ym1_26_q21', 'assets/exams/math9b-gx-ym1-2026/q21.png', '第21题 三个方案整体口感评分折线图、甜度口感平均数复合统计图与统计表', 680);
  setImg('math9b_gx_ym1_26_q23', 'assets/exams/math9b-gx-ym1-2026/q23.png', '第23题 一次函数y=-x+b与反比例函数y=k/x综合图（含备用图）', 560);
  setImg('math9b_gx_ym1_26_q24', 'assets/exams/math9b-gx-ym1-2026/q24.png', '第24题 二次函数抛物线等腰三角形与旋转最值图（含备用图）', 580);
  setImg('math9b_gx_ym1_26_q25', 'assets/exams/math9b-gx-ym1-2026/q25.png', '第25题 母子相似模型、平行四边形应用与菱形拓展提高（图1-图3）', 640);
  // === #251 2026年1月济南市章丘区八年级（上）期末数学真题卷（15幅纯矢量去水印超清图） ===
  setImg('math8a_zq_fin_26_q7',  'assets/exams/math8a-zq-fin-2026/q7.png',  '第7题 八年级1班和2班成绩箱线图', 420);
  setImg('math8a_zq_fin_26_q8',  'assets/exams/math8a-zq-fin-2026/q8.png',  '第8题 Rt△ABC中AB垂直平分线尺规作图求CD', 300);
  setImg('math8a_zq_fin_26_q10', 'assets/exams/math8a-zq-fin-2026/q10.png', '第10题 垂直平分线与外角平分线交点D综合辨析图', 320);
  setImg('math8a_zq_fin_26_q12', 'assets/exams/math8a-zq-fin-2026/q12.png', '第12题 菊花1角外圆内正九边形硬币示意图', 180);
  setImg('math8a_zq_fin_26_q13', 'assets/exams/math8a-zq-fin-2026/q13.png', '第13题 直线y=kx+b与y=x-6交于点A(m,-4)', 280);
  setImg('math8a_zq_fin_26_q14', 'assets/exams/math8a-zq-fin-2026/q14.png', '第14题 △ABC角平分线AD与DE⊥AB求△ACD面积', 280);
  setImg('math8a_zq_fin_26_q15', 'assets/exams/math8a-zq-fin-2026/q15.png', '第15题 直线y=-x+6与坐标轴交点及动点求PD+DA最小值', 280);
  setImg('math8a_zq_fin_26_q17', 'assets/exams/math8a-zq-fin-2026/q17.png', '第17题(2) 数轴表示不等式组解集（-8至8）', 520);
  setImg('math8a_zq_fin_26_q18', 'assets/exams/math8a-zq-fin-2026/q18.png', '第18题 平行线判定与角平分线求∠ACB原图', 340);
  setImg('math8a_zq_fin_26_q19', 'assets/exams/math8a-zq-fin-2026/q19.png', '第19题 △ABC高AD与全等三角形HL证明求AF', 300);
  setImg('math8a_zq_fin_26_q20', 'assets/exams/math8a-zq-fin-2026/q20.png', '第20题 平面直角坐标系格点△ABC轴对称作图与最短路径', 340);
  setImg('math8a_zq_fin_26_q21', 'assets/exams/math8a-zq-fin-2026/q21.png', '第21题 七、八年级跳绳成绩统计表与七年级扇形统计图', 540);
  setImg('math8a_zq_fin_26_q22', 'assets/exams/math8a-zq-fin-2026/q22.png', '第22题 云南扎染布与民族木雕采购项目任务素材表', 540);
  setImg('math8a_zq_fin_26_q24', 'assets/exams/math8a-zq-fin-2026/q24.png', '第24题 一次函数直线AC、BC与竖直线段PQ压轴图', 300);
  setImg('math8a_zq_fin_26_q25', 'assets/exams/math8a-zq-fin-2026/q25.png', '第25题 等腰直角三角形手拉手全等与45°角构造压轴图1-图3', 620);
  // === #252 2026年11月济南市章丘区八年级上学期期中数学真题卷（13幅纯白矢量精绘超清配图） ===
  setImg('math8a_zq_mid_26_q5',  'assets/exams/math8a-zq-mid-2026/q5.png',  '第5题图：数轴上以A(-1)为圆心、AB为半径画弧交数轴于点C示意图', 360);
  setImg('math8a_zq_mid_26_q8',  'assets/exams/math8a-zq-mid-2026/q8.png',  '第8题图：一次函数y=kx+b与正比例函数y=kbx共存图象A、B、C、D四选项', 560);
  setImg('math8a_zq_mid_26_q9',  'assets/exams/math8a-zq-mid-2026/q9.png',  '第9题图：圆柱体油罐旋梯立体示意图与侧面展开矩形B-D-C-A路径图', 480);
  setImg('math8a_zq_mid_26_q10', 'assets/exams/math8a-zq-mid-2026/q10.png', '第10题图：平面直角坐标系螺旋折线顶点P1至P12规律示意图', 300);
  setImg('math8a_zq_mid_26_q12', 'assets/exams/math8a-zq-mid-2026/q12.png', '第12题图：公园矩形甬道与人工湖两岸A、B位置示意图（30m、20m、18m、11m）', 320);
  setImg('math8a_zq_mid_26_q14', 'assets/exams/math8a-zq-mid-2026/q14.png', '第14题图：动车与普通列车相向而行距离y(km)与时间x(h)折线函数图象', 340);
  setImg('math8a_zq_mid_26_q15', 'assets/exams/math8a-zq-mid-2026/q15.png', '第15题图：直线y=-x+6与中点M、N及等腰Rt△MPQ动点最值示意图', 280);
  setImg('math8a_zq_mid_26_q19', 'assets/exams/math8a-zq-mid-2026/q19.png', '第19题图：10×10网格坐标系中△ABC（A(-3,4)、B(-4,1)、C(-1,2)）作图网格', 320);
  setImg('math8a_zq_mid_26_q20', 'assets/exams/math8a-zq-mid-2026/q20.png', '第20题图：阴影凹四边形ABCD劳动实践基地及虚线BD示意图', 240);
  setImg('math8a_zq_mid_26_q21', 'assets/exams/math8a-zq-mid-2026/q21.png', '第21题图：电动汽车行驶速度与续航里程实测数据表及作图坐标系网格', 540);
  setImg('math8a_zq_mid_26_q22', 'assets/exams/math8a-zq-mid-2026/q22.png', '第22题图：甲骑摩托与乙开汽车离A点距离S(km)与时间t(h)函数图象', 340);
  setImg('math8a_zq_mid_26_q24', 'assets/exams/math8a-zq-mid-2026/q24.png', '第24题图：台风中心移动路径BC、气象观测点A（AB⊥AC）及正北方向示意图', 250);
  setImg('math8a_zq_mid_26_q25', 'assets/exams/math8a-zq-mid-2026/q25.png', '第25题图：一次函数l1与l2交点、竖直截线面积及平移将军饮马图1、图2、图3', 620);
  // === #253 2024年1月济南市章丘区九年级（上）期末数学真题卷（16幅纯白抗锯齿精绘配图） ===
  setImg('math9a_zq_fin_24_q1',  'assets/exams/math9a-zq-fin-2024/q1.png',  '第1题图：四个几何体（A直三棱柱、B圆柱、C四棱锥、D圆锥）', 560);
  setImg('math9a_zq_fin_24_q7',  'assets/exams/math9a-zq-fin-2024/q7.png',  '第7题图：一次函数 y=ax+b 与反比例函数 y=ab/x 图象四选一（A—D）', 560);
  setImg('math9a_zq_fin_24_q8',  'assets/exams/math9a-zq-fin-2024/q8.png',  '第8题图：已知 ∠1=∠2 判定 △ABC∽△ADE 示意图', 280);
  setImg('math9a_zq_fin_24_q9',  'assets/exams/math9a-zq-fin-2024/q9.png',  '第9题图：⊙O 中直径 AB⊥弦 CD，∠A=26° 求 ∠D', 270);
  setImg('math9a_zq_fin_24_q14', 'assets/exams/math9a-zq-fin-2024/q14.png', '第14题图：△DEF 沿 DE 平移至 △ABC 重合阴影部分面积比', 290);
  setImg('math9a_zq_fin_24_q15', 'assets/exams/math9a-zq-fin-2024/q15.png', '第15题图：双反比例函数 y=-2/x 与 y=k/x 及 △ABC 面积', 300);
  setImg('math9a_zq_fin_24_q16', 'assets/exams/math9a-zq-fin-2024/q16.png', '第16题图：菱形 ABCD 对角线及 PE⊥AC、PF⊥BD 求 EF 最小值', 280);
  setImg('math9a_zq_fin_24_q18', 'assets/exams/math9a-zq-fin-2024/q18.png', '第18题图：正方形网格平面直角坐标系中 △ABC 位似与旋转作图', 340);
  setImg('math9a_zq_fin_24_q19', 'assets/exams/math9a-zq-fin-2024/q19.png', '第19题图：矩形 ABCD 中 E 在 CB 上、AF⊥DE 于 F', 290);
  setImg('math9a_zq_fin_24_q20', 'assets/exams/math9a-zq-fin-2024/q20.png', '第20题图：直角围墙矩形花园 ABCD 与古树 P 位置示意图', 280);
  setImg('math9a_zq_fin_24_q21', 'assets/exams/math9a-zq-fin-2024/q21.png', '第21题图：广场台阶 AB、BC 与信号塔 DE 仰角 45°、38.7° 测量图', 480);
  setImg('math9a_zq_fin_24_q22', 'assets/exams/math9a-zq-fin-2024/q22.png', '第22题图：⊙O 直径 AB 与切线 CD、AD⊥DC 示意图', 270);
  setImg('math9a_zq_fin_24_q23', 'assets/exams/math9a-zq-fin-2024/q23.png', '第23题图：“爱体育，迎大运”活动喜爱项目条形统计图与扇形统计图', 560);
  setImg('math9a_zq_fin_24_q24', 'assets/exams/math9a-zq-fin-2024/q24.png', '第24题图：一次函数 y₁=kx+b 与反比例函数 y₂=m/x 交于 A、B 及 x 轴交点 C', 300);
  setImg('math9a_zq_fin_24_q25', 'assets/exams/math9a-zq-fin-2024/q25.png', '第25题图：抛物线 y=ax²+bx+2 与 △BCD 面积最值（图1、备用图）', 560);
  setImg('math9a_zq_fin_24_q26', 'assets/exams/math9a-zq-fin-2024/q26.png', '第26题图：Rt△ABC 中位线三角形 △ADE 旋转手拉手相似探究（图1—图3）', 560);
  // === #254 2026年6月济南市章丘区八年级（下）期末数学真题卷（12幅印刷级纯矢量超清图） ===
  setImg('math8b_zq_fin_26_q1',  'assets/exams/math8b-zq-fin-2026/q1.png',  '第1题 轴对称与中心对称图标辨析（A-D四选一）', 560);
  setImg('math8b_zq_fin_26_q8',  'assets/exams/math8b-zq-fin-2026/q8.png',  '第8题 平行四边形 ABCD 绕点 A 顺时针旋转至 AB\'C\'D\'', 280);
  setImg('math8b_zq_fin_26_q9',  'assets/exams/math8b-zq-fin-2026/q9.png',  '第9题 直角三角形 ABC 角平分线尺规作图求面积', 280);
  setImg('math8b_zq_fin_26_q10', 'assets/exams/math8b-zq-fin-2026/q10.png', '第10题 正方形 ABCD 中线段 BP 旋转 45° 求 AE 最小值', 280);
  setImg('math8b_zq_fin_26_q12', 'assets/exams/math8b-zq-fin-2026/q12.png', '第12题 平面直角坐标系线段 AB 平移至 CD', 300);
  setImg('math8b_zq_fin_26_q14', 'assets/exams/math8b-zq-fin-2026/q14.png', '第14题 一次函数 y=-2x+2 与 y=kx+b 图象交点解不等式', 280);
  setImg('math8b_zq_fin_26_q15', 'assets/exams/math8b-zq-fin-2026/q15.png', '第15题 矩形 ABCD 中点翻折延长 AF 交 CD 于 H 求 FH', 280);
  setImg('math8b_zq_fin_26_q18', 'assets/exams/math8b-zq-fin-2026/q18.png', '第18题 菱形 ABCD 中 BE=DF 证明 ∠BAE=∠DAF', 280);
  setImg('math8b_zq_fin_26_q21', 'assets/exams/math8b-zq-fin-2026/q21.png', '第21题 平面直角坐标系网格中 △ABC 平移与旋转作图', 340);
  setImg('math8b_zq_fin_26_q23', 'assets/exams/math8b-zq-fin-2026/q23.png', '第23题 等腰三角形 ABC 构造矩形 ADCE 证明与计算', 280);
  setImg('math8b_zq_fin_26_q24', 'assets/exams/math8b-zq-fin-2026/q24.png', '第24题 双等腰直角三角板旋转手拉手全等与中位线（图1、图2、备用图）', 600);
  setImg('math8b_zq_fin_26_q25', 'assets/exams/math8b-zq-fin-2026/q25.png', '第25题 一次函数交点、铅垂线段 OB=2CD 与平行四边形存在性', 340);
  // === #255 2024年1月济南市章丘区八年级上学期期末数学真题（14幅纯矢量超清图） ===
  setImg('math8a_zq_fin_24_q4',  'assets/exams/math8a-zq-fin-2024/q4.png',  '第4题图：平行线 a∥b 与 △ABD 求角示意图', 300);
  setImg('math8a_zq_fin_24_q6',  'assets/exams/math8a-zq-fin-2024/q6.png',  '第6题图：3×3正方形网格格点 A、B、C、D 示意图', 220);
  setImg('math8a_zq_fin_24_q7',  'assets/exams/math8a-zq-fin-2024/q7.png',  '第7题图：一次函数 y=mx+n 图象四选一（A-D）', 560);
  setImg('math8a_zq_fin_24_q9',  'assets/exams/math8a-zq-fin-2024/q9.png',  '第9题图：Rt△ABC 角平分线尺规作图与线段 DE 示意图', 300);
  setImg('math8a_zq_fin_24_q10', 'assets/exams/math8a-zq-fin-2024/q10.png', '第10题图：甲乙两车距离 y（千米）与时间 x（小时）分段折线图', 300);
  setImg('math8a_zq_fin_24_q15', 'assets/exams/math8a-zq-fin-2024/q15.png', '第15题图：矩形纸片 ABCD 沿 EF 折叠使 D 与 B 重合示意图', 300);
  setImg('math8a_zq_fin_24_q16', 'assets/exams/math8a-zq-fin-2024/q16.png', '第16题图：坐标系中等腰直角三角形序列规律示意图', 340);
  setImg('math8a_zq_fin_24_q19', 'assets/exams/math8a-zq-fin-2024/q19.png', '第19题图：平行线判定与性质证明 ∠A=∠F 示意图', 290);
  setImg('math8a_zq_fin_24_q20', 'assets/exams/math8a-zq-fin-2024/q20.png', '第20题图：-5到5坐标网格中的 △ABC（对称与将军饮马）', 340);
  setImg('math8a_zq_fin_24_q21', 'assets/exams/math8a-zq-fin-2024/q21.png', '第21题图：村庄 C 与东西走向河边取水点 A、H、B 示意图', 290);
  setImg('math8a_zq_fin_24_q22', 'assets/exams/math8a-zq-fin-2024/q22.png', '第22题图：学生课外阅读本数条形统计图', 360);
  setImg('math8a_zq_fin_24_q24', 'assets/exams/math8a-zq-fin-2024/q24.png', '第24题图：直线 l₁ 与 l₂ 交于点 P 一次函数面积综合图', 270);
  setImg('math8a_zq_fin_24_q25', 'assets/exams/math8a-zq-fin-2024/q25.png', '第25题图：△ABC 动点 P 角度数量关系探究（图1、图2、图3）', 580);
  setImg('math8a_zq_fin_24_q26', 'assets/exams/math8a-zq-fin-2024/q26.png', '第26题图：一线三垂直模型、45°旋转直线与动点等腰直角探究（图1-图3）', 580);
  // === #256 2026年1月济南市历下区八年级（上）期末物理真题卷（26幅300DPI纯白超清原卷图及官方标准作图） ===
  setImg('phy8a_lx_fin_26_q2',      'assets/exams/phy8a-lx-fin-2026/q2.png',      '第2题图：0～5N弹簧测力计（分度值0.2N）', 130);
  setImg('phy8a_lx_fin_26_q4_a',    'assets/exams/phy8a-lx-fin-2026/q4_a.png',    '第4题选项A：湖面“月影”', 200);
  setImg('phy8a_lx_fin_26_q4_b',    'assets/exams/phy8a-lx-fin-2026/q4_b.png',    '第4题选项B：杯中“断笔”', 160);
  setImg('phy8a_lx_fin_26_q4_c',    'assets/exams/phy8a-lx-fin-2026/q4_c.png',    '第4题选项C：墙上“孔雀”手影', 180);
  setImg('phy8a_lx_fin_26_q4_d',    'assets/exams/phy8a-lx-fin-2026/q4_d.png',    '第4题选项D：汽车后视镜中“风景”', 200);
  setImg('phy8a_lx_fin_26_q5',      'assets/exams/phy8a-lx-fin-2026/q5.png',      '第5题图：戴眼镜前与戴眼镜后观察远处帆船对比图', 340);
  setImg('phy8a_lx_fin_26_q6',      'assets/exams/phy8a-lx-fin-2026/q6.png',      '第6题图：博物馆精巧文物前放置凸透镜实景图', 260);
  setImg('phy8a_lx_fin_26_q7',      'assets/exams/phy8a-lx-fin-2026/q7.png',      '第7题图：竖直向上抛出的排球示意图', 180);
  setImg('phy8a_lx_fin_26_q8',      'assets/exams/phy8a-lx-fin-2026/q8.png',      '第8题图：叠放书本中抽取书本受力图', 240);
  setImg('phy8a_lx_fin_26_q10',     'assets/exams/phy8a-lx-fin-2026/q10.png',     '第10题图：图甲两竹筒A/B与图乙米酒酱油m-V关系图像', 380);
  setImg('phy8a_lx_fin_26_q12',     'assets/exams/phy8a-lx-fin-2026/q12.png',     '第12题图：小林在平直路面上匀速骑行图', 190);
  setImg('phy8a_lx_fin_26_q14',     'assets/exams/phy8a-lx-fin-2026/q14.png',     '第14题图：坐井观天视野范围及甲乙丙丁四方案光路图', 640);
  setImg('phy8a_lx_fin_26_q15',     'assets/exams/phy8a-lx-fin-2026/q15.png',     '第15题图：甲乙丙丁四幅经典物理实验图', 660);
  setImg('phy8a_lx_fin_26_q17',     'assets/exams/phy8a-lx-fin-2026/q17.png',     '第17题图：歼-15舰载机在“山东号”航母起降图', 200);
  setImg('phy8a_lx_fin_26_q18',     'assets/exams/phy8a-lx-fin-2026/q18.png',     '第18题图：图甲纸箱手电筒照射与图乙红纸黑“物”字', 290);
  setImg('phy8a_lx_fin_26_q19',     'assets/exams/phy8a-lx-fin-2026/q19.png',     '第19题图：水平桌面探究二力平衡条件小车装置图', 320);
  setImg('phy8a_lx_fin_26_q20',     'assets/exams/phy8a-lx-fin-2026/q20.png',     '第20题图：三束平行/过光心光线射向凸透镜作图原图', 320);
  setImg('phy8a_lx_fin_26_q20_ans', 'assets/exams/phy8a-lx-fin-2026/q20_ans.png', '第20题官方标准答案：三束光经凸透镜折射全部汇聚右焦点F光路图', 360);
  setImg('phy8a_lx_fin_26_q21',     'assets/exams/phy8a-lx-fin-2026/q21.png',     '第21题图：弹簧测力计挂萝卜静止及局部放大刻度原图', 290);
  setImg('phy8a_lx_fin_26_q21_ans', 'assets/exams/phy8a-lx-fin-2026/q21_ans.png', '第21题官方标准答案：萝卜所受重力示意图（竖直向下 G=2.4N）', 290);
  setImg('phy8a_lx_fin_26_q23',     'assets/exams/phy8a-lx-fin-2026/q23.png',     '第23题图：狗拉雪橇在水平雪面运动示意图', 360);
  setImg('phy8a_lx_fin_26_q25',     'assets/exams/phy8a-lx-fin-2026/q25.png',     '第25题图：甲(5/20/30mL注射器)、乙(天平砝码游码37g)、丙(前端接口残液)', 660);
  setImg('phy8a_lx_fin_26_1',       'assets/exams/phy8a-lx-fin-2026/q26_1.png',   '第26题图甲(自拍俯拍)、图乙(4.0cm F形光源)、图丙(光具座安装位置)', 660);
  setImg('phy8a_lx_fin_26_3',       'assets/exams/phy8a-lx-fin-2026/q26_3.png',   '第26题图丁：(a)(b)(c)三种观察虚像方式对比图', 580);
  setImg('phy8a_lx_fin_26_4',       'assets/exams/phy8a-lx-fin-2026/q26_4.png',   '第26题图戊：等大实像情景及光屏成像形态A-D四选项图', 540);
  setImg('phy8a_lx_fin_26_q27',     'assets/exams/phy8a-lx-fin-2026/q27.png',     '第27题图：弹簧测力计拉小车及0～1N局部放大示数图（0.4N）', 320);
  // === #257 2026年1月济南市市中区八年级（上）期末物理真题卷（31幅300DPI纯白超清原卷图及官方标准作图） ===
  setImg('phy8a_sz_fin_26_q2_a',    'assets/exams/phy8a-sz-fin-2026/q2_a.png',    '第2题选项A：亭台倒影', 180);
  setImg('phy8a_sz_fin_26_q2_b',    'assets/exams/phy8a-sz-fin-2026/q2_b.png',    '第2题选项B：日晷计时', 180);
  setImg('phy8a_sz_fin_26_q2_c',    'assets/exams/phy8a-sz-fin-2026/q2_c.png',    '第2题选项C：水清疑浅', 200);
  setImg('phy8a_sz_fin_26_q2_d',    'assets/exams/phy8a-sz-fin-2026/q2_d.png',    '第2题选项D：雨后彩虹', 210);
  setImg('phy8a_sz_fin_26_q3',      'assets/exams/phy8a-sz-fin-2026/q3.png',      '第3题图：修表师傅使用“寸镜”观察手表微小结构', 280);
  setImg('phy8a_sz_fin_26_q4',      'assets/exams/phy8a-sz-fin-2026/q4.png',      '第4题图：我国古代石制打击乐器“石磬”', 240);
  setImg('phy8a_sz_fin_26_q5_a',    'assets/exams/phy8a-sz-fin-2026/q5_a.png',    '第5题选项A：轴承中装有滚珠', 150);
  setImg('phy8a_sz_fin_26_q5_b',    'assets/exams/phy8a-sz-fin-2026/q5_b.png',    '第5题选项B：给车轴加润滑油', 180);
  setImg('phy8a_sz_fin_26_q5_c',    'assets/exams/phy8a-sz-fin-2026/q5_c.png',    '第5题选项C：用力压住橡皮擦字', 180);
  setImg('phy8a_sz_fin_26_q5_d',    'assets/exams/phy8a-sz-fin-2026/q5_d.png',    '第5题选项D：轮滑鞋装有滚轮', 190);
  setImg('phy8a_sz_fin_26_q6',      'assets/exams/phy8a-sz-fin-2026/q6.png',      '第6题图：两臂张开伸直拉弹性拉力器示意图', 210);
  setImg('phy8a_sz_fin_26_q8',      'assets/exams/phy8a-sz-fin-2026/q8.png',      '第8题图：汽车头枕与安全带安全装置示意图', 250);
  setImg('phy8a_sz_fin_26_q9_a',    'assets/exams/phy8a-sz-fin-2026/q9_a.png',    '第9题选项A：安全锤的锤头做得很尖', 180);
  setImg('phy8a_sz_fin_26_q9_b',    'assets/exams/phy8a-sz-fin-2026/q9_b.png',    '第9题选项B：背包的背带做得较宽', 180);
  setImg('phy8a_sz_fin_26_q9_c',    'assets/exams/phy8a-sz-fin-2026/q9_c.png',    '第9题选项C：眼镜架上装有鼻托', 200);
  setImg('phy8a_sz_fin_26_q9_d',    'assets/exams/phy8a-sz-fin-2026/q9_d.png',    '第9题选项D：铁轨铺在枕木上', 210);
  setImg('phy8a_sz_fin_26_q10',     'assets/exams/phy8a-sz-fin-2026/q10.png',     '第10题图：外包装标有70g/m²的A4多功能复印纸', 200);
  setImg('phy8a_sz_fin_26_q13',     'assets/exams/phy8a-sz-fin-2026/q13.png',     '第13题图：甲(厚刻度尺)、乙(同一直线二力合成)、丙(平面镜成像)、丁(斜面小车)四实验图', 660);
  setImg('phy8a_sz_fin_26_q14',     'assets/exams/phy8a-sz-fin-2026/q14.png',     '第14题图：神舟十九号返回舱图甲(减速伞降速)与图乙(反推发动机点火着陆)', 520);
  setImg('phy8a_sz_fin_26_q15',     'assets/exams/phy8a-sz-fin-2026/q15.png',     '第15题图：甲(噪声监测)、乙(小猫照镜子)、丙(都江堰)、丁(吊车匀速吊货)', 620);
  setImg('phy8a_sz_fin_26_q17',     'assets/exams/phy8a-sz-fin-2026/q17.png',     '第17题图：近视用软质隐形眼镜折射前后发散光路图', 240);
  setImg('phy8a_sz_fin_26_q18',     'assets/exams/phy8a-sz-fin-2026/q18.png',     '第18题图：小刚蹬滑板车前进示意图', 220);
  setImg('phy8a_sz_fin_26_q19',     'assets/exams/phy8a-sz-fin-2026/q19.png',     '第19题图：牛顿“大炮设想”高山平抛与绕地球运动草图', 260);
  setImg('phy8a_sz_fin_26_q20',     'assets/exams/phy8a-sz-fin-2026/q20.png',     '第20题图：茶碗加水前后硬币显像魔术及水入空气入射光线原图', 540);
  setImg('phy8a_sz_fin_26_q20_ans', 'assets/exams/phy8a-sz-fin-2026/q20_ans.png', '第20题官方标准答案：虚线法线及水斜射入空气远离法线折射光路图', 340);
  setImg('phy8a_sz_fin_26_q21',     'assets/exams/phy8a-sz-fin-2026/q21.png',     '第21题图：静止栖息在枝条上的小鸟与重心O原图', 230);
  setImg('phy8a_sz_fin_26_q21_ans', 'assets/exams/phy8a-sz-fin-2026/q21_ans.png', '第21题官方标准答案：过重心O竖直向下的重力G示意图', 250);
  setImg('phy8a_sz_fin_26_q24',     'assets/exams/phy8a-sz-fin-2026/q24.png',     '第24题图：我国自主研发南极中山站科考四足机器狗', 290);
  setImg('phy8a_sz_fin_26_q25',     'assets/exams/phy8a-sz-fin-2026/q25.png',     '第25题图：图1(雪地穿滑雪板与步行对比)及图2(甲乙丙丁长方体压海绵实验)', 660);
  setImg('phy8a_sz_fin_26_q26',     'assets/exams/phy8a-sz-fin-2026/q26.png',     '第26题图：甲(天平左偏)、乙(87.4g)、丙(量筒40mL)、丁(两相同空烧杯)', 680);
  setImg('phy8a_sz_fin_26_q27',     'assets/exams/phy8a-sz-fin-2026/q27.png',     '第27题图：水平木板上弹簧测力计拉木块及局部放大示数(1.4N)', 300);
  // === #258 2026年1月济南市天桥区八年级（上）期末物理真题卷（31幅300DPI纯白超清原卷图及官方标准作图） ===
  setImg('phy8a_tk_fin_26_q1',      'assets/exams/phy8a-tk-fin-2026/q1.png',      '第1题图：运-20B加油机同时给甲、乙两架战斗机空中加油', 320);
  setImg('phy8a_tk_fin_26_q3',      'assets/exams/phy8a-tk-fin-2026/q3.png',      '第3题图：四川三星堆遗址发掘的黄金面具残片', 260);
  setImg('phy8a_tk_fin_26_q5_a',    'assets/exams/phy8a-tk-fin-2026/q5_a.png',    '第5题选项A：杯弓蛇影', 170);
  setImg('phy8a_tk_fin_26_q5_b',    'assets/exams/phy8a-tk-fin-2026/q5_b.png',    '第5题选项B：水中倒影', 200);
  setImg('phy8a_tk_fin_26_q5_c',    'assets/exams/phy8a-tk-fin-2026/q5_c.png',    '第5题选项C：露珠下叶脉“变粗”', 170);
  setImg('phy8a_tk_fin_26_q5_d',    'assets/exams/phy8a-tk-fin-2026/q5_d.png',    '第5题选项D：日晷计时', 160);
  setImg('phy8a_tk_fin_26_q6',      'assets/exams/phy8a-tk-fin-2026/q6.png',      '第6题图：图甲汽车抬头显示器实景与图乙挡风玻璃成像原理示意图', 480);
  setImg('phy8a_tk_fin_26_q8',      'assets/exams/phy8a-tk-fin-2026/q8.png',      '第8题图：短道速滑运动员弯道滑行瞬间', 280);
  setImg('phy8a_tk_fin_26_q9',      'assets/exams/phy8a-tk-fin-2026/q9.png',      '第9题图：第十五届全运会甲(羽毛球)、乙(乒乓球)、丙(体操涂镁粉)、丁(守门员接球)', 660);
  setImg('phy8a_tk_fin_26_q10',     'assets/exams/phy8a-tk-fin-2026/q10.png',     '第10题图：水平地面上质量相等的均匀实心正方体甲与乙', 260);
  setImg('phy8a_tk_fin_26_q12',     'assets/exams/phy8a-tk-fin-2026/q12.png',     '第12题图：甲(超声波洗眼镜)、乙(音叉激起水花)、丙(飞虫)、丁(高速隔声板)', 640);
  setImg('phy8a_tk_fin_26_q13',     'assets/exams/phy8a-tk-fin-2026/q13.png',     '第13题图：甲(三棱镜色散)、乙(漫反射)、丙(水中断笔)、丁(小孔成像)', 680);
  setImg('phy8a_tk_fin_26_q14',     'assets/exams/phy8a-tk-fin-2026/q14.png',     '第14题图：甲(球形鱼缸)、乙(橡皮擦字)、丙(包饺子捏花边)、丁(乘车系安全带)', 660);
  setImg('phy8a_tk_fin_26_q15',     'assets/exams/phy8a-tk-fin-2026/q15.png',     '第15题图：甲(斜面测平均速度)、乙(托盘天平)、丙(光反射光屏)、丁(重力与质量关系)', 680);
  setImg('phy8a_tk_fin_26_q16',     'assets/exams/phy8a-tk-fin-2026/q16.png',     '第16题图：图甲刻度尺测长度(2.85cm)与图乙“浇不灭的蜡烛”魔术', 460);
  setImg('phy8a_tk_fin_26_q18',     'assets/exams/phy8a-tk-fin-2026/q18.png',     '第18题图：游客在海上使用水上飞行器喷水升空', 260);
  setImg('phy8a_tk_fin_26_q20',     'assets/exams/phy8a-tk-fin-2026/q20.png',     '第20题图：激光束AO斜射向鱼缸水面作图原图', 280);
  setImg('phy8a_tk_fin_26_q20_ans', 'assets/exams/phy8a-tk-fin-2026/q20_ans.png', '第20题官方标准答案：过O作法线画出反射光线OB至墙面与折射光线OC至缸底', 320);
  setImg('phy8a_tk_fin_26_q21',     'assets/exams/phy8a-tk-fin-2026/q21.png',     '第21题图：图甲传送带送货实景与图乙货物A重力作图原图', 440);
  setImg('phy8a_tk_fin_26_q21_ans', 'assets/exams/phy8a-tk-fin-2026/q21_ans.png', '第21题官方标准答案：货物A所受竖直向下重力G示意图', 290);
  setImg('phy8a_tk_fin_26_q22',     'assets/exams/phy8a-tk-fin-2026/q22.png',     '第22题图：中国076两栖攻击舰首舰四川舰航行试验返港', 300);
  setImg('phy8a_tk_fin_26_q24',     'assets/exams/phy8a-tk-fin-2026/q24.png',     '第24题图：汽车通过澳门大桥的v-t关系图像(1min后72km/h匀速至2.5min)', 290);
  setImg('phy8a_tk_fin_26_q25_1',   'assets/exams/phy8a-tk-fin-2026/q25_1.png',   '第25题图甲：凹凸两透镜置于阳光下的透光光斑对比', 200);
  setImg('phy8a_tk_fin_26_q25_2',   'assets/exams/phy8a-tk-fin-2026/q25_2.png',   '第25题图乙：平行光测凸透镜焦距示意图(50cm至60cm)', 250);
  setImg('phy8a_tk_fin_26_q25_3',   'assets/exams/phy8a-tk-fin-2026/q25_3.png',   '第25题图丙：烛焰在光屏上方成像示意图', 150);
  setImg('phy8a_tk_fin_26_q25_4',   'assets/exams/phy8a-tk-fin-2026/q25_4.png',   '第25题图丁：光具座上蜡烛(20cm)、凸透镜(50cm)与光屏(65cm)位置图', 540);
  setImg('phy8a_tk_fin_26_q26_1',   'assets/exams/phy8a-tk-fin-2026/q26_1.png',   '第26题图甲：托盘天平调平前指针向右偏转示意图', 190);
  setImg('phy8a_tk_fin_26_q26_3',   'assets/exams/phy8a-tk-fin-2026/q26_3.png',   '第26题图乙：天平平衡时砝码(20g+10g)与游码(4g)示数图', 320);
  setImg('phy8a_tk_fin_26_q26_4',   'assets/exams/phy8a-tk-fin-2026/q26_4.png',   '第26题图丙(标记补水法三步骤)与图丁(量筒剩余水位28mL)', 520);
  setImg('phy8a_tk_fin_26_q27_1',   'assets/exams/phy8a-tk-fin-2026/q27_1.png',   '第27题图甲(木板)、乙(粗糙木板)、丙(木板加砝码)测滑动摩擦力装置', 680);
  setImg('phy8a_tk_fin_26_q27_5',   'assets/exams/phy8a-tk-fin-2026/q27_5.png',   '第27题图丁：拉动木块由静止到匀速直线运动的F-t关系图像', 280);
  // === #259 2025年1月济南高新区八年级（上）期末物理真题卷（39幅300DPI纯白超清原卷图及标准作图答案） ===
  setImg('phy8a_gx_fin_25_q2',      'assets/exams/phy8a-gx-fin-2025/q2.png',      '第2题图：某衬衫吊牌信息表（号型170/92A）', 220);
  setImg('phy8a_gx_fin_25_q4',      'assets/exams/phy8a-gx-fin-2025/q4.png',      '第4题图：“光现象”部分思维导图（A/B/C/D）', 620);
  setImg('phy8a_gx_fin_25_q6',      'assets/exams/phy8a-gx-fin-2025/q6.png',      '第6题图：太阳光斜射向井口原图', 135);
  setImg('phy8a_gx_fin_25_q6_a',    'assets/exams/phy8a-gx-fin-2025/q6_a.png',    '第6题选项A：平面镜定位作图次序①镜面②反射线③法线', 130);
  setImg('phy8a_gx_fin_25_q6_b',    'assets/exams/phy8a-gx-fin-2025/q6_b.png',    '第6题选项B：平面镜定位作图次序①反射线②法线③镜面', 130);
  setImg('phy8a_gx_fin_25_q6_c',    'assets/exams/phy8a-gx-fin-2025/q6_c.png',    '第6题选项C：平面镜定位作图次序①法线②镜面③反射线', 130);
  setImg('phy8a_gx_fin_25_q6_d',    'assets/exams/phy8a-gx-fin-2025/q6_d.png',    '第6题选项D：平面镜定位作图次序①反射线②镜面③法线', 130);
  setImg('phy8a_gx_fin_25_q7',      'assets/exams/phy8a-gx-fin-2025/q7.png',      '第7题图：光具座凸透镜成像A区-F区示意图（f=10.0cm）', 520);
  setImg('phy8a_gx_fin_25_q8',      'assets/exams/phy8a-gx-fin-2025/q8.png',      '第8题图：排球在空中沿弧线飞行实景图', 230);
  setImg('phy8a_gx_fin_25_q9',      'assets/exams/phy8a-gx-fin-2025/q9.png',      '第9题图：“倾斜小屋”实景（甲）、原理（乙）与屋内视角水桶（丙）', 560);
  setImg('phy8a_gx_fin_25_q9_a',    'assets/exams/phy8a-gx-fin-2025/q9_a.png',    '第9题选项A：重锤垂直于倾斜屋顶', 210);
  setImg('phy8a_gx_fin_25_q9_b',    'assets/exams/phy8a-gx-fin-2025/q9_b.png',    '第9题选项B：重锤向左下方偏斜', 210);
  setImg('phy8a_gx_fin_25_q9_c',    'assets/exams/phy8a-gx-fin-2025/q9_c.png',    '第9题选项C：重锤向右下方偏斜且垂直于水平水面', 210);
  setImg('phy8a_gx_fin_25_q9_d',    'assets/exams/phy8a-gx-fin-2025/q9_d.png',    '第9题选项D：重锤近乎平行屋顶', 210);
  setImg('phy8a_gx_fin_25_q10',     'assets/exams/phy8a-gx-fin-2025/q10.png',     '第10题图：秦代用滚木移动巨石插图', 320);
  setImg('phy8a_gx_fin_25_q11',     'assets/exams/phy8a-gx-fin-2025/q11.png',     '第11题图：椭圆形玻璃瓶（甲）与横截面长轴AB短轴CD（乙）', 240);
  setImg('phy8a_gx_fin_25_q12',     'assets/exams/phy8a-gx-fin-2025/q12.png',     '第12题图：“两个黄鹂鸣翠柳，一行白鹭上青天”配图', 240);
  setImg('phy8a_gx_fin_25_q13',     'assets/exams/phy8a-gx-fin-2025/q13.png',     '第13题图：测平均速度（甲）、光反射（乙）、平面镜成像（丙）、滑动摩擦（丁）', 660);
  setImg('phy8a_gx_fin_25_q14_a',   'assets/exams/phy8a-gx-fin-2025/q14_a.png',   '第14题选项A：G-m坐标系描点图（非过原点直线）', 190);
  setImg('phy8a_gx_fin_25_q14_b',   'assets/exams/phy8a-gx-fin-2025/q14_b.png',   '第14题选项B：m-V坐标系描点图（两点质量相同）', 190);
  setImg('phy8a_gx_fin_25_q14_c',   'assets/exams/phy8a-gx-fin-2025/q14_c.png',   '第14题选项C：G-m坐标系描点图（过原点直线）', 190);
  setImg('phy8a_gx_fin_25_q14_d',   'assets/exams/phy8a-gx-fin-2025/q14_d.png',   '第14题选项D：m-V坐标系描点图（过原点直线）', 190);
  setImg('phy8a_gx_fin_25_q15_a',   'assets/exams/phy8a-gx-fin-2025/q15_a.png',   '第15题选项A：会聚光束变缓（凹透镜发散作用）', 200);
  setImg('phy8a_gx_fin_25_q15_b',   'assets/exams/phy8a-gx-fin-2025/q15_b.png',   '第15题选项B：会聚光束变平行（凹透镜发散作用）', 200);
  setImg('phy8a_gx_fin_25_q15_c',   'assets/exams/phy8a-gx-fin-2025/q15_c.png',   '第15题选项C：发散光束变缓（凸透镜会聚作用）', 200);
  setImg('phy8a_gx_fin_25_q15_d',   'assets/exams/phy8a-gx-fin-2025/q15_d.png',   '第15题选项D：平行光束变发散（凹透镜发散作用）', 200);
  setImg('phy8a_gx_fin_25_q16',     'assets/exams/phy8a-gx-fin-2025/q16.png',     '第16题图：运动APP户外跑步数据截图与配速随时间变化图像', 500);
  setImg('phy8a_gx_fin_25_q18',     'assets/exams/phy8a-gx-fin-2025/q18.png',     '第18题图：手机防窥膜结构（甲）与超细百叶窗可视范围原理（乙）', 480);
  setImg('phy8a_gx_fin_25_q19',     'assets/exams/phy8a-gx-fin-2025/q19.png',     '第19题图：银河系中心黑洞人马座A*首张照片', 200);
  setImg('phy8a_gx_fin_25_q20',     'assets/exams/phy8a-gx-fin-2025/q20.png',     '第20题图：薄凸透镜平行主光轴折射光线作图原图', 340);
  setImg('phy8a_gx_fin_25_q20_ans', 'assets/exams/phy8a-gx-fin-2025/q20_ans.png', '第20题标准作图答案：过左侧焦点F的入射光线光路图', 340);
  setImg('phy8a_gx_fin_25_q21',     'assets/exams/phy8a-gx-fin-2025/q21.png',     '第21题图：大人沿绳拉儿童雪橇向右运动原图', 320);
  setImg('phy8a_gx_fin_25_q21_ans', 'assets/exams/phy8a-gx-fin-2025/q21_ans.png', '第21题标准作图答案：雪橇水平向左摩擦力f与绳对大人斜向左下拉力F示意图', 360);
  setImg('phy8a_gx_fin_25_q22',     'assets/exams/phy8a-gx-fin-2025/q22.png',     '第22题图：重庆长江索道实景图', 280);
  setImg('phy8a_gx_fin_25_q24',     'assets/exams/phy8a-gx-fin-2025/q24.png',     '第24题图：碳纤维山地自行车图', 240);
  setImg('phy8a_gx_fin_25_q25',     'assets/exams/phy8a-gx-fin-2025/q25.png',     '第25题图：光具座上蜡烛、凸透镜A与光屏成像装置图', 520);
  setImg('phy8a_gx_fin_25_q26',     'assets/exams/phy8a-gx-fin-2025/q26.png',     '第26题图：天平分度盘左偏（甲）与称量烧杯液体62.0g（乙）', 480);
  setImg('phy8a_gx_fin_25_q27a',    'assets/exams/phy8a-gx-fin-2025/q27a.png',    '第27题图甲：自制测力计器材（外壳、指针、弹簧、挂钩、0.1N铅粒）', 420);
  setImg('phy8a_gx_fin_25_q27b',    'assets/exams/phy8a-gx-fin-2025/q27b.png',    '第27题图乙：a、b、c三根弹簧伸长量与拉力关系图像', 280);
  // === #260 2025年12月济南高新区联考八年级（上）第二次月考物理真题卷（27幅300DPI纯白超清原卷图及官方标准作图） ===
  setImg('phy8a_gx_mon2_25_q1',      'assets/exams/phy8a-gx-mon2-2025/q1.png',      '第1题图：百米赛跑电视转播画面', 280);
  setImg('phy8a_gx_mon2_25_q2',      'assets/exams/phy8a-gx-mon2-2025/q2.png',      '第2题图：超声波探伤仪检测工件内部缺陷', 320);
  setImg('phy8a_gx_mon2_25_q3',      'assets/exams/phy8a-gx-mon2-2025/q3.png',      '第3题图：自行车尾灯反光结构示意图及尾灯位置', 400);
  setImg('phy8a_gx_mon2_25_q3_a',    'assets/exams/phy8a-gx-mon2-2025/q3_a.png',    '第3题选项A：水中“断”笔', 160);
  setImg('phy8a_gx_mon2_25_q3_b',    'assets/exams/phy8a-gx-mon2-2025/q3_b.png',    '第3题选项B：手影游戏', 200);
  setImg('phy8a_gx_mon2_25_q3_c',    'assets/exams/phy8a-gx-mon2-2025/q3_c.png',    '第3题选项C：雨后彩虹', 200);
  setImg('phy8a_gx_mon2_25_q3_d',    'assets/exams/phy8a-gx-mon2-2025/q3_d.png',    '第3题选项D：照镜正容', 180);
  setImg('phy8a_gx_mon2_25_q4',      'assets/exams/phy8a-gx-mon2-2025/q4.png',      '第4题图：航天空间站圆珠笔压缩氮气与笔尖球珠结构图', 190);
  setImg('phy8a_gx_mon2_25_q5',      'assets/exams/phy8a-gx-mon2-2025/q5.png',      '第5题图：水平向右匀速推行李箱及其上方小包', 120);
  setImg('phy8a_gx_mon2_25_q7',      'assets/exams/phy8a-gx-mon2-2025/q7.png',      '第7题图：刻度尺测铅笔、弹簧测力计、量筒与汽车速度表读数图', 680);
  setImg('phy8a_gx_mon2_25_q8',      'assets/exams/phy8a-gx-mon2-2025/q8.png',      '第8题图：细线小球在A、B、C间往复摆动示意图', 210);
  setImg('phy8a_gx_mon2_25_q9',      'assets/exams/phy8a-gx-mon2-2025/q9.png',      '第9题图：教室磁性黑板上吸附的小磁铁', 260);
  setImg('phy8a_gx_mon2_25_q10',     'assets/exams/phy8a-gx-mon2-2025/q10.png',     '第10题图：图甲天宫一号绕地球匀速运动与图乙软绳系小球实验', 380);
  setImg('phy8a_gx_mon2_25_q13',     'assets/exams/phy8a-gx-mon2-2025/q13.png',     '第13题图：图甲自制手机投影仪纸盒结构与图乙手机画面A、B放置方式', 560);
  setImg('phy8a_gx_mon2_25_q14',     'assets/exams/phy8a-gx-mon2-2025/q14.png',     '第14题图：物质甲、乙的质量与体积关系图像(m-V图)', 240);
  setImg('phy8a_gx_mon2_25_q16',     'assets/exams/phy8a-gx-mon2-2025/q16.png',     '第16题图：甲、乙、丙、丁四幅视力缺陷成像及矫正光路图', 640);
  setImg('phy8a_gx_mon2_25_q18',     'assets/exams/phy8a-gx-mon2-2025/q18.png',     '第18题图：声现象知识网络建构图', 580);
  setImg('phy8a_gx_mon2_25_q19',     'assets/exams/phy8a-gx-mon2-2025/q19.png',     '第19题图：积雪厚度h₁与脚踩出冰层深度h₂示意图', 240);
  setImg('phy8a_gx_mon2_25_q20',     'assets/exams/phy8a-gx-mon2-2025/q20.png',     '第20题图：小球沿光滑斜面滚下作图原图', 250);
  setImg('phy8a_gx_mon2_25_q20_ans', 'assets/exams/phy8a-gx-mon2-2025/q20_ans.png', '第20题官方标准答案：小球所受竖直向下重力G示意图', 260);
  setImg('phy8a_gx_mon2_25_q21',     'assets/exams/phy8a-gx-mon2-2025/q21.png',     '第21题图：物体AB与竖直平面镜作图原图', 190);
  setImg('phy8a_gx_mon2_25_q21_ans', 'assets/exams/phy8a-gx-mon2-2025/q21_ans.png', '第21题官方标准答案：物体AB关于平面镜对称虚像A\'B\'作图', 280);
  setImg('phy8a_gx_mon2_25_q22',     'assets/exams/phy8a-gx-mon2-2025/q22.png',     '第22题图：餐厅送餐机器人实景图', 260);
  setImg('phy8a_gx_mon2_25_q23',     'assets/exams/phy8a-gx-mon2-2025/q23.png',     '第23题图：宜兴泥土材料茶壶实景图', 240);
  setImg('phy8a_gx_mon2_25_q24',     'assets/exams/phy8a-gx-mon2-2025/q24.png',     '第24题图：探究阻力对物体运动影响实验（甲毛巾、乙棉布、丙木板）', 680);
  setImg('phy8a_gx_mon2_25_q25',     'assets/exams/phy8a-gx-mon2-2025/q25.png',     '第25题图：测量酸奶密度实验（甲指针、乙量筒、丙天平12.4g、丁针筒尖端空隙）', 640);
  setImg('phy8a_gx_mon2_25_q26',     'assets/exams/phy8a-gx-mon2-2025/q26.png',     '第26题图：A/B两鞋底花纹对比及探究滑动摩擦力①②③三次实验示意图', 620);
  // === #261 2026年1月济南市历城区八年级（上）期末物理真题卷（28幅纯白超清配图及标准作图） ===
  setImg('phy8a_lc_fin_26_q1',      'assets/exams/phy8a-lc-fin-2026/q1.png',         '第1题图：神舟二十一号载人飞船返回舱在东风着陆场着陆示意图', 210);
  setImg('phy8a_lc_fin_26_q3',      'assets/exams/phy8a-lc-fin-2026/q3.png',         '第3题图：汽车后视镜加装凸面盲区镜示意图', 240);
  setImg('phy8a_lc_fin_26_q4',      'assets/exams/phy8a-lc-fin-2026/q4.png',         '第4题图：马年邮票图甲（较远清晰）与图乙（拿近模糊）对比图', 360);
  setImg('phy8a_lc_fin_26_q5',      'assets/exams/phy8a-lc-fin-2026/q5.png',         '第5题图：汽车内燃机气缸活塞向上压缩气体示意图', 230);
  setImg('phy8a_lc_fin_26_q6',      'assets/exams/phy8a-lc-fin-2026/q6.png',         '第6题图：古代利用滚木移动巨石示意图', 260);
  setImg('phy8a_lc_fin_26_q7',      'assets/exams/phy8a-lc-fin-2026/q7.png',         '第7题图：汽车座椅头枕与安全带保护装置图', 280);
  setImg('phy8a_lc_fin_26_q9',      'assets/exams/phy8a-lc-fin-2026/q9.png',         '第9题图：竖直向上运动的排球示意图', 210);
  setImg('phy8a_lc_fin_26_q10',     'assets/exams/phy8a-lc-fin-2026/q10.png',        '第10题图：牙膏盒、橡皮筋、回形针、瓶盖自制测力计（含a、b、c三点）', 280);
  setImg('phy8a_lc_fin_26_q11',     'assets/exams/phy8a-lc-fin-2026/q11.png',        '第11题图：我国早期人体计量法（布手知尺、掬手成升、舒肘知寻）', 480);
  setImg('phy8a_lc_fin_26_q12',     'assets/exams/phy8a-lc-fin-2026/q12.png',        '第12题图：甲(斜面测平均速度)、乙(光的反射角α)、丙(平面镜成像)、丁(阻力对运动影响)', 660);
  setImg('phy8a_lc_fin_26_q14',     'assets/exams/phy8a-lc-fin-2026/q14.png',        '第14题图：口袋云台相机旋转触摸屏与防滑花纹手柄示意图', 240);
  setImg('phy8a_lc_fin_26_q15',     'assets/exams/phy8a-lc-fin-2026/q15.png',        '第15题图：甲(s-t图像)、乙(m-V图像)、丙(ρ-m图像)、丁(G-m图像)', 640);
  setImg('phy8a_lc_fin_26_q16',     'assets/exams/phy8a-lc-fin-2026/q16.png',        '第16题图：《淮南万毕术》高悬大镜与水盆古潜望镜示意图', 230);
  setImg('phy8a_lc_fin_26_q17',     'assets/exams/phy8a-lc-fin-2026/q17.png',        '第17题图：济南彩虹湖公园中空传声筒示意图', 260);
  setImg('phy8a_lc_fin_26_q18',     'assets/exams/phy8a-lc-fin-2026/q18.png',        '第18题图：两手指水平压住铅笔两端使铅笔静止示意图', 240);
  setImg('phy8a_lc_fin_26_q19',     'assets/exams/phy8a-lc-fin-2026/q19.png',        '第19题图：大雪后轻晃树枝碎雪飘落情景图', 200);
  setImg('phy8a_lc_fin_26_q20',     'assets/exams/phy8a-lc-fin-2026/q20.png',        '第20题图：图甲消防官兵深井救人与图乙平面镜竖直向下反射原图', 440);
  setImg('phy8a_lc_fin_26_q20_ans', 'assets/exams/phy8a-lc-fin-2026/q20_ans.png',    '第20题标准作图答案：作虚线法线并按反射角等于入射角画出左上方入射光线', 320);
  setImg('phy8a_lc_fin_26_q21',     'assets/exams/phy8a-lc-fin-2026/q21.png',        '第21题图：图甲不倒翁玩具与图乙倾斜简化图（标有A、B、C三点）', 400);
  setImg('phy8a_lc_fin_26_q21_ans', 'assets/exams/phy8a-lc-fin-2026/q21_ans.png',    '第21题标准作图答案：以重心C为作用点竖直向下画重力示意图（G=2.6N）', 300);
  setImg('phy8a_lc_fin_26_q22',     'assets/exams/phy8a-lc-fin-2026/q22.png',        '第22题图：ABS塑料打印丝材与3D打印济南泉标模型', 300);
  setImg('phy8a_lc_fin_26_q23',     'assets/exams/phy8a-lc-fin-2026/q23.png',        '第23题图：济南云巴1号线环线线路图与高架云巴列车实景图', 440);
  setImg('phy8a_lc_fin_26_q24',     'assets/exams/phy8a-lc-fin-2026/q24.png',        '第24题图：静止吸附在竖直冰箱壁上的大明湖磁吸式冰箱贴', 240);
  setImg('phy8a_lc_fin_26_q25_1',   'assets/exams/phy8a-lc-fin-2026/q25_1.png',      '第25题图：甲(LED手指投影灯)、乙(内部结构)、丙(测焦距f=16.0cm)、丁(光具座A/B观察位)', 660);
  setImg('phy8a_lc_fin_26_q25_t1',  'assets/exams/phy8a-lc-fin-2026/q25_table1.png', '第25题表一：不同物距下烛焰所成像的大小与正倒对照表', 600);
  setImg('phy8a_lc_fin_26_q26_1',   'assets/exams/phy8a-lc-fin-2026/q26_1.png',      '第26题图：图甲(调平指针偏左游码未归零)与图乙(砝码20g+20g游码4.0g)', 560);
  setImg('phy8a_lc_fin_26_q26_2',   'assets/exams/phy8a-lc-fin-2026/q26_2.png',      '第26题图：图丙(电子秤称溢水杯与李子m₁)与图丁(李子沉底量筒接溢出凉茶m₂、V)', 560);
  setImg('phy8a_lc_fin_26_q27',     'assets/exams/phy8a-lc-fin-2026/q27.png',        '第27题图：探究滑动摩擦力大小影响因素（甲2.8N、乙3.4N、丙4.4N）', 640);
  // === #262 2026年6月济南高新区八年级（下）期末物理真题卷（33幅纯白抗锯齿矢量超清图及官方标准作图） ===
  setImg('phy8b_gx_fin_26_q2',      'assets/exams/phy8b-gx-fin-2026/q2.png',      '第2题图：中医拔火罐吸附皮肤示意图', 240);
  setImg('phy8b_gx_fin_26_q3',      'assets/exams/phy8b-gx-fin-2026/q3.png',      '第3题图：机器狗搬运重物示意图', 240);
  setImg('phy8b_gx_fin_26_q4',      'assets/exams/phy8b-gx-fin-2026/q4.png',      '第4题图：工厂房顶无动力涡轮风帽示意图', 260);
  setImg('phy8b_gx_fin_26_q4_a',    'assets/exams/phy8b-gx-fin-2026/q4_a.png',    '第4题选项A：飞机起飞', 190);
  setImg('phy8b_gx_fin_26_q4_b',    'assets/exams/phy8b-gx-fin-2026/q4_b.png',    '第4题选项B：孔明灯升空', 170);
  setImg('phy8b_gx_fin_26_q4_c',    'assets/exams/phy8b-gx-fin-2026/q4_c.png',    '第4题选项C：飞艇升空', 190);
  setImg('phy8b_gx_fin_26_q4_d',    'assets/exams/phy8b-gx-fin-2026/q4_d.png',    '第4题选项D：轮船航行', 190);
  setImg('phy8b_gx_fin_26_q6',      'assets/exams/phy8b-gx-fin-2026/q6.png',      '第6题图：筷子夹菜杠杆分析示意图（O、F₁、F₂、L₁、L₂）', 290);
  setImg('phy8b_gx_fin_26_q7_a',    'assets/exams/phy8b-gx-fin-2026/q7_a.png',    '第7题选项A：推动活塞很难压缩液体', 200);
  setImg('phy8b_gx_fin_26_q7_b',    'assets/exams/phy8b-gx-fin-2026/q7_b.png',    '第7题选项B：组成固体的分子有序排列', 200);
  setImg('phy8b_gx_fin_26_q7_c',    'assets/exams/phy8b-gx-fin-2026/q7_c.png',    '第7题选项C：抽掉玻璃板后空气与二氧化氮扩散', 190);
  setImg('phy8b_gx_fin_26_q7_d',    'assets/exams/phy8b-gx-fin-2026/q7_d.png',    '第7题选项D：弹簧测力计向上拉动与水面接触的玻璃板', 170);
  setImg('phy8b_gx_fin_26_q8',      'assets/exams/phy8b-gx-fin-2026/q8.png',      '第8题图：相同力F拉物体分别在光滑水平面与粗糙水平面运动', 380);
  setImg('phy8b_gx_fin_26_q9',      'assets/exams/phy8b-gx-fin-2026/q9.png',      '第9题图：图甲单板滑雪比赛场景与图乙雪道横截面示意图（A、B、C）', 460);
  setImg('phy8b_gx_fin_26_q10',     'assets/exams/phy8b-gx-fin-2026/q10.png',     '第10题图：《熬波图咏》竹管内四颗莲子浮子测定待测海水等级', 250);
  setImg('phy8b_gx_fin_26_q12',     'assets/exams/phy8b-gx-fin-2026/q12.png',     '第12题图：水平滑轮组用拉力F=3N拉动物体A匀速直线运动', 380);
  setImg('phy8b_gx_fin_26_q13',     'assets/exams/phy8b-gx-fin-2026/q13.png',     '第13题图：甲(沙漠骆驼)、乙(船闸)、丙(自制水气压计)、丁(吹气管喷雾)', 640);
  setImg('phy8b_gx_fin_26_q14',     'assets/exams/phy8b-gx-fin-2026/q14.png',     '第14题图：翻滚过山车轨道简化示意图（A点高32m、B、C、D、E）', 380);
  setImg('phy8b_gx_fin_26_q15',     'assets/exams/phy8b-gx-fin-2026/q15.png',     '第15题图：《天工开物》四幅古代科技图（踏碓、赶稻及菽、六桨课船、筒车引水）', 660);
  setImg('phy8b_gx_fin_26_q16',     'assets/exams/phy8b-gx-fin-2026/q16.png',     '第16题图甲：质量相同的热水与冷水中滴入红墨水扩散对比图', 250);
  setImg('phy8b_gx_fin_26_q17',     'assets/exams/phy8b-gx-fin-2026/q17.png',     '第17题图：兄弟二人用扁担抬水杠杆场景示意图', 270);
  setImg('phy8b_gx_fin_26_q18',     'assets/exams/phy8b-gx-fin-2026/q18.png',     '第18题图：甲(纯水)、乙(小黄鸭)、丙(大黄鸭)等高水面玻璃杯对比图', 500);
  setImg('phy8b_gx_fin_26_q19',     'assets/exams/phy8b-gx-fin-2026/q19.png',     '第19题图：小明水平推箱子及推力F-t图像(甲)、速度v-t图像(乙)', 560);
  setImg('phy8b_gx_fin_26_q20',     'assets/exams/phy8b-gx-fin-2026/q20.png',     '第20题图：用手将重2N的木块压在水中静止作图原图', 230);
  setImg('phy8b_gx_fin_26_q20_ans', 'assets/exams/phy8b-gx-fin-2026/q20_ans.png', '第20题官方标准参考作图：木块所受浮力示意图（重心竖直向上标F浮）', 230);
  setImg('phy8b_gx_fin_26_q21',     'assets/exams/phy8b-gx-fin-2026/q21.png',     '第21题图：拔河队员后仰姿势杠杆模型作图原图（O、A、F）', 250);
  setImg('phy8b_gx_fin_26_q21_ans', 'assets/exams/phy8b-gx-fin-2026/q21_ans.png', '第21题官方标准参考作图：人体重力G示意图及重力的力臂l', 260);
  setImg('phy8b_gx_fin_26_q22',     'assets/exams/phy8b-gx-fin-2026/q22.png',     '第22题图：我国南海未来型深海空间站示意图', 280);
  setImg('phy8b_gx_fin_26_q23',     'assets/exams/phy8b-gx-fin-2026/q23.png',     '第23题图：四轮长航程极地漫游机器人示意图', 270);
  setImg('phy8b_gx_fin_26_q24',     'assets/exams/phy8b-gx-fin-2026/q24.png',     '第24题图：工地吊车匀速提升钢构件示意图', 260);
  setImg('phy8b_gx_fin_26_q25',     'assets/exams/phy8b-gx-fin-2026/q25.png',     '第25题图：探究浮力大小影响因素实验装置（图1按饮料罐、图2a~e、图3橡皮泥）', 680);
  setImg('phy8b_gx_fin_26_q26',     'assets/exams/phy8b-gx-fin-2026/q26.png',     '第26题图：探究杠杆平衡条件（甲、乙）与古代桔槔取水原理（丙、丁、戊）', 640);
  setImg('phy8b_gx_fin_26_q27',     'assets/exams/phy8b-gx-fin-2026/q27.png',     '第27题图：探究动能大小影响因素（甲乙丙单摆撞木块、丁弹簧弹射铁球）', 640);
  // === #263 2026年1月济南高新区八年级（上）期末物理真题卷（21幅原生超清纯白底原卷配图及官方标准作图） ===
  setImg('phy8a_gx_fin_26_q2',      'assets/exams/phy8a-gx-fin-2026/q2.png',      '第2题图：用鹤骨制作的贾湖骨笛', 300);
  setImg('phy8a_gx_fin_26_q4',      'assets/exams/phy8a-gx-fin-2026/q4.png',      '第4题图：博物馆精巧文物前放置凸透镜观察细节', 200);
  setImg('phy8a_gx_fin_26_q6',      'assets/exams/phy8a-gx-fin-2026/q6.png',      '第6题图：图甲天平测空烧杯质量与图乙加水后分度盘指针右偏', 420);
  setImg('phy8a_gx_fin_26_q7',      'assets/exams/phy8a-gx-fin-2026/q7.png',      '第7题图：甲、乙两种物质的m-V关系图像', 260);
  setImg('phy8a_gx_fin_26_q13',     'assets/exams/phy8a-gx-fin-2026/q13.png',     '第13题图：图甲沿杆匀速上爬、图乙筷子提米、图丙匀速向上扶梯、图丁水平推小车', 620);
  setImg('phy8a_gx_fin_26_q14',     'assets/exams/phy8a-gx-fin-2026/q14.png',     '第14题图：跨学科实践模型①重垂线贴海报、②海绵纸盒隔音房、③玻璃瓶微小形变器、④橡皮筋吉他', 620);
  setImg('phy8a_gx_fin_26_q15',     'assets/exams/phy8a-gx-fin-2026/q15.png',     '第15题图：放在水平地面上的实心长方体甲和乙', 300);
  setImg('phy8a_gx_fin_26_q16',     'assets/exams/phy8a-gx-fin-2026/q16.png',     '第16题图：深圳室内跳伞模拟风洞装置（体验者与教练）', 340);
  setImg('phy8a_gx_fin_26_q17',     'assets/exams/phy8a-gx-fin-2026/q17.png',     '第17题图：中国古代球形香炉（同心圆环与半球形炉体）', 220);
  setImg('phy8a_gx_fin_26_q18',     'assets/exams/phy8a-gx-fin-2026/q18.png',     '第18题图：《天工开物》打稻与土砻去壳插图', 340);
  setImg('phy8a_gx_fin_26_q19',     'assets/exams/phy8a-gx-fin-2026/q19.png',     '第19题图：踩压平整积雪形成下凹脚印冰层示意图', 340);
  setImg('phy8a_gx_fin_26_q20',     'assets/exams/phy8a-gx-fin-2026/q20.png',     '第20题图：图甲牙医用小平面镜观察牙齿与图乙作图原图', 400);
  setImg('phy8a_gx_fin_26_q20_ans', 'assets/exams/phy8a-gx-fin-2026/q20_ans.png', '第20题官方标准答案：牙医通过平面镜观察牙齿的光路图', 420);
  setImg('phy8a_gx_fin_26_q21',     'assets/exams/phy8a-gx-fin-2026/q21.png',     '第21题图：弹簧测力计挂石块静止及局部放大刻度原图', 260);
  setImg('phy8a_gx_fin_26_q21_ans', 'assets/exams/phy8a-gx-fin-2026/q21_ans.png', '第21题官方标准答案：石块所受重力示意图（竖直向下 G=2.6N）', 260);
  setImg('phy8a_gx_fin_26_q22',     'assets/exams/phy8a-gx-fin-2026/q22.png',     '第22题图：可骑行电动行李箱实景图', 220);
  setImg('phy8a_gx_fin_26_q23',     'assets/exams/phy8a-gx-fin-2026/q23.png',     '第23题图：我国自主研发的四轮长航程极地漫游机器人', 280);
  setImg('phy8a_gx_fin_26_q24',     'assets/exams/phy8a-gx-fin-2026/q24.png',     '第24题图：饺子和面公式（面粉500克、水250克、鸡蛋1颗、盐5克、油15克）', 600);
  setImg('phy8a_gx_fin_26_q25',     'assets/exams/phy8a-gx-fin-2026/q25.png',     '第25题图：探究光的反射定律图甲、图乙及图丙竖直木板与平面镜光路图', 660);
  setImg('phy8a_gx_fin_26_q26',     'assets/exams/phy8a-gx-fin-2026/q26.png',     '第26题图：探究影响滑动摩擦力大小因素的甲、乙、丙三次实验图', 660);
  setImg('phy8a_gx_fin_26_q27',     'assets/exams/phy8a-gx-fin-2026/q27.png',     '第27题图：探究液体压强图甲(矿泉水瓶①②)、图乙(橡皮膜A/B)、图丙(U形管压强计)、图丁(三通接头阀门K)', 660);
  // === #264 2026年1月济南市历下区七年级上学期期末英语真题（11幅1:1原卷超清纯白裁剪图） ===
  setImg('eng7a_lx_fin_26_read_a',        'assets/exams/eng7a-lx-fin-2026/read_a.png',        '阅读理解A篇：Sunshine Hotel 入住须知便签图', 480);
  setImg('eng7a_lx_fin_26_q40_a',         'assets/exams/eng7a-lx-fin-2026/q40_a.png',         '第40题选项A篇章结构图', 150);
  setImg('eng7a_lx_fin_26_q40_b',         'assets/exams/eng7a-lx-fin-2026/q40_b.png',         '第40题选项B篇章结构图', 150);
  setImg('eng7a_lx_fin_26_q40_c',         'assets/exams/eng7a-lx-fin-2026/q40_c.png',         '第40题选项C篇章结构图', 150);
  setImg('eng7a_lx_fin_26_q40_d',         'assets/exams/eng7a-lx-fin-2026/q40_d.png',         '第40题选项D篇章结构图', 150);
  setImg('eng7a_lx_fin_26_q76',           'assets/exams/eng7a-lx-fin-2026/q76.png',           '第76题图', 230);
  setImg('eng7a_lx_fin_26_q77',           'assets/exams/eng7a-lx-fin-2026/q77.png',           '第77题图', 230);
  setImg('eng7a_lx_fin_26_q78',           'assets/exams/eng7a-lx-fin-2026/q78.png',           '第78题图', 230);
  setImg('eng7a_lx_fin_26_q79',           'assets/exams/eng7a-lx-fin-2026/q79.png',           '第79题图', 230);
  setImg('eng7a_lx_fin_26_q80',           'assets/exams/eng7a-lx-fin-2026/q80.png',           '第80题图', 230);
  setImg('eng7a_lx_fin_26_writing_cloud', 'assets/exams/eng7a-lx-fin-2026/writing_cloud.png', '作文关键词云图：My First Term of Middle School', 520);
  // === #265 2026年1月济南市市中区七年级上学期期末英语真题（13幅300DPI纯白超清原卷配图） ===
  setImg('eng7a_sz_fin_26_read_a_jack',    'assets/exams/eng7a-sz-fin-2026/read_a_jack.png',    '阅读理解A篇配图：Jack的自我介绍与插图', 520);
  setImg('eng7a_sz_fin_26_q26_a',          'assets/exams/eng7a-sz-fin-2026/q26_a.png',          '第26题选项A配图', 150);
  setImg('eng7a_sz_fin_26_q26_b',          'assets/exams/eng7a-sz-fin-2026/q26_b.png',          '第26题选项B配图', 150);
  setImg('eng7a_sz_fin_26_q26_c',          'assets/exams/eng7a-sz-fin-2026/q26_c.png',          '第26题选项C配图', 150);
  setImg('eng7a_sz_fin_26_q26_d',          'assets/exams/eng7a-sz-fin-2026/q26_d.png',          '第26题选项D配图', 150);
  setImg('eng7a_sz_fin_26_q29_timeline',   'assets/exams/eng7a-sz-fin-2026/q29_timeline.png',   '第29题图：农场夏日农活时间轴流程图', 600);
  setImg('eng7a_sz_fin_26_map_41_45',      'assets/exams/eng7a-sz-fin-2026/map_41_45.png',      '第41-45题图：Sarah的校园寻宝路线地图', 540);
  setImg('eng7a_sz_fin_26_family_day_out', 'assets/exams/eng7a-sz-fin-2026/family_day_out.png', '第71-75题图：Family Day Out 家庭出游行程环图', 520);
  setImg('eng7a_sz_fin_26_q76',            'assets/exams/eng7a-sz-fin-2026/q76.png',            '第76题图', 230);
  setImg('eng7a_sz_fin_26_q77',            'assets/exams/eng7a-sz-fin-2026/q77.png',            '第77题图', 230);
  setImg('eng7a_sz_fin_26_q78',            'assets/exams/eng7a-sz-fin-2026/q78.png',            '第78题图', 230);
  setImg('eng7a_sz_fin_26_q79',            'assets/exams/eng7a-sz-fin-2026/q79.png',            '第79题图', 230);
  setImg('eng7a_sz_fin_26_q80',            'assets/exams/eng7a-sz-fin-2026/q80.png',            '第80题图', 230);
  // === #266 2026年6月济南市天桥区七年级（下）期末数学真题卷（17幅1:1纯白原卷超清配图） ===
  setImg('math7b_tk_fin_26_q1',  'assets/exams/math7b-tk-fin-2026/q1.png',  '第1题图：四款AI智能助手标志（A.DeepSeek、B.文心一言、C.ChatCPT、D.纳米AI）', 560);
  setImg('math7b_tk_fin_26_q5',  'assets/exams/math7b-tk-fin-2026/q5.png',  '第5题图：甲、乙两根小棒与剪刀示意图', 300);
  setImg('math7b_tk_fin_26_q6',  'assets/exams/math7b-tk-fin-2026/q6.png',  '第6题图：亚冬会滑雪情景图及平行线AB∥DE拐角模型（30°、80°）', 420);
  setImg('math7b_tk_fin_26_q7',  'assets/exams/math7b-tk-fin-2026/q7.png',  '第7题图：无人机从A点垂直爬升3米、水平飞行4米至B点示意图', 280);
  setImg('math7b_tk_fin_26_q9',  'assets/exams/math7b-tk-fin-2026/q9.png',  '第9题图：Rt△ABC中BC边垂直平分线尺规作图（∠EBD=32°）', 250);
  setImg('math7b_tk_fin_26_q10', 'assets/exams/math7b-tk-fin-2026/q10.png', '第10题图：等腰△ABC动点M折线运动图1及△AMD面积y-x图象图2', 540);
  setImg('math7b_tk_fin_26_q12', 'assets/exams/math7b-tk-fin-2026/q12.png', '第12题图：3×3方砖地板阴影区域概率示意图', 210);
  setImg('math7b_tk_fin_26_q14', 'assets/exams/math7b-tk-fin-2026/q14.png', '第14题图：△ABC中点D、E、F连线及阴影△BEF示意图', 240);
  setImg('math7b_tk_fin_26_q15', 'assets/exams/math7b-tk-fin-2026/q15.png', '第15题图：双等腰直角三角形△ABC与△ADE手拉手模型示意图', 280);
  setImg('math7b_tk_fin_26_q18', 'assets/exams/math7b-tk-fin-2026/q18.png', '第18题图：“互”字图(1)及抽象平行线几何推理图(2)', 380);
  setImg('math7b_tk_fin_26_q19', 'assets/exams/math7b-tk-fin-2026/q19.png', '第19题图：直线BFCE上全等三角形△ABC与△DEF示意图', 340);
  setImg('math7b_tk_fin_26_q20', 'assets/exams/math7b-tk-fin-2026/q20.png', '第20题图：马术俱乐部抽盲盒“闪电”频率统计表及四匹参赛马徽章图', 560);
  setImg('math7b_tk_fin_26_q21', 'assets/exams/math7b-tk-fin-2026/q21.png', '第21题图：定滑轮A与水平滑块B、物体C实验情景示意图（图1、图2）', 520);
  setImg('math7b_tk_fin_26_q22', 'assets/exams/math7b-tk-fin-2026/q22.png', '第22题图：正方形网格中格点△ABC与对称轴直线l作图网格', 300);
  setImg('math7b_tk_fin_26_q23', 'assets/exams/math7b-tk-fin-2026/q23.png', '第23题图：甲、乙相向而行距离s(千米)与时间t(小时)折线图象', 340);
  setImg('math7b_tk_fin_26_q24', 'assets/exams/math7b-tk-fin-2026/q24.png', '第24题图：一副三角尺不同位置摆放平行线探究图①—图④', 600);
  setImg('math7b_tk_fin_26_q25', 'assets/exams/math7b-tk-fin-2026/q25.png', '第25题图：等腰△ABC与射线BM构造全等求∠BDC探究图1—图3', 620);
  // === #267 2026年6月济南市历城区七年级（下）期末数学真题卷（17幅300DPI纯白超清原卷图） ===
  setImg('math7b_lc_fin_26_q2',  'assets/exams/math7b-lc-fin-2026/q2.png',  '第2题图：我国航天领域四个图标（A—D四选一辨析轴对称图形）', 580);
  setImg('math7b_lc_fin_26_q5',  'assets/exams/math7b-lc-fin-2026/q5.png',  '第5题图：点E在CD延长线上判定BD∥AC（标出∠1至∠5）', 300);
  setImg('math7b_lc_fin_26_q7',  'assets/exams/math7b-lc-fin-2026/q7.png',  '第7题图：小颖全家端午自驾离家距离S（千米）与时间t（时）关系图象', 320);
  setImg('math7b_lc_fin_26_q8',  'assets/exams/math7b-lc-fin-2026/q8.png',  '第8题图：Rt△ABC三边向外作正方形并连结GM、DN示意图', 240);
  setImg('math7b_lc_fin_26_q9',  'assets/exams/math7b-lc-fin-2026/q9.png',  '第9题图：Rt△ABC角平分线尺规作图痕迹与DE⊥AB示意图', 290);
  setImg('math7b_lc_fin_26_q10', 'assets/exams/math7b-lc-fin-2026/q10.png', '第10题图：等腰△ABC沿垂线段AD、DE剪切（图1）与共线拼放（图2）', 540);
  setImg('math7b_lc_fin_26_q12', 'assets/exams/math7b-lc-fin-2026/q12.png', '第12题图：红（150°）、黄、蓝（90°）三扇形圆形转盘图', 220);
  setImg('math7b_lc_fin_26_q13', 'assets/exams/math7b-lc-fin-2026/q13.png', '第13题图：△ABC中角平分线AE与高AD（AD⊥BC）示意图', 310);
  setImg('math7b_lc_fin_26_q15', 'assets/exams/math7b-lc-fin-2026/q15.png', '第15题图：等腰△ABC中角平分线AD与动点P、Q（求PC+PQ最小值）', 240);
  setImg('math7b_lc_fin_26_q18', 'assets/exams/math7b-lc-fin-2026/q18.png', '第18题图：AB与CD相交于AB中点O且AC∥BD示意图', 280);
  setImg('math7b_lc_fin_26_q19', 'assets/exams/math7b-lc-fin-2026/q19.png', '第19题图：8×8正方形网格中的格点△ABC、直线l及点D、E、F', 320);
  setImg('math7b_lc_fin_26_q20', 'assets/exams/math7b-lc-fin-2026/q20.png', '第20题图：商场扭蛋机（内装甲、乙两种球形盲盒）示意图', 200);
  setImg('math7b_lc_fin_26_q21', 'assets/exams/math7b-lc-fin-2026/q21.png', '第21题图：墙角小凳子与斜靠木杆OA、BC勾股测量图（图①、图②）', 440);
  setImg('math7b_lc_fin_26_q22', 'assets/exams/math7b-lc-fin-2026/q22.png', '第22题图：△ABC动点P（图1）与△APC面积S随BP=x变化图象（图2）', 520);
  setImg('math7b_lc_fin_26_q23', 'assets/exams/math7b-lc-fin-2026/q23.png', '第23题图：春晚人形机器人H1侧面折线（图1、图2）与手推车平行线迁移（图3）', 620);
  setImg('math7b_lc_fin_26_q24', 'assets/exams/math7b-lc-fin-2026/q24.png', '第24题图：赵爽弦图式面积恒等式（图1）与长方形外侧双正方形面积和（图2）', 520);
  setImg('math7b_lc_fin_26_q25', 'assets/exams/math7b-lc-fin-2026/q25.png', '第25题图：手拉手全等模型探究、等腰三角形定角射线类比与四边形拓展（图1—图4）', 580);
  // === #268 2026年1月济南市市中区七年级（上）期末数学真题卷（14幅1:1纯白原卷及官方参考答案超清配图） ===
  setImg('math7a_sz_fin_26_q7',      'assets/exams/math7a-sz-fin-2026/q7.png',      '第7题图：直尺和三角板过点P画直线CD∥AB示意图', 240);
  setImg('math7a_sz_fin_26_q9',      'assets/exams/math7a-sz-fin-2026/q9.png',      '第9题图：线段延长与中点E、F位置示意图（D-E-A-B-F-C）', 340);
  setImg('math7a_sz_fin_26_q13',     'assets/exams/math7a-sz-fin-2026/q13.png',     '第13题图：一副直角三角板放置（BC∥DF）求∠CDE示意图', 260);
  setImg('math7a_sz_fin_26_q15',     'assets/exams/math7a-sz-fin-2026/q15.png',     '第15题图：长方形纸片对折1次（图1）与对折2次（图2）折痕示意图', 460);
  setImg('math7a_sz_fin_26_q16',     'assets/exams/math7a-sz-fin-2026/q16.png',     '第16题图：小正方体组合几何体及从左面看、从上面看作图方格', 520);
  setImg('math7a_sz_fin_26_q16_ans', 'assets/exams/math7a-sz-fin-2026/q16_ans.png', '第16题官方参考答案：从左面看与从上面看的形状图', 300);
  setImg('math7a_sz_fin_26_q20',     'assets/exams/math7a-sz-fin-2026/q20.png',     '第20题图：直线AB、CD交于点O，OE⊥OD，OF平分∠BOD示意图', 240);
  setImg('math7a_sz_fin_26_q21',     'assets/exams/math7a-sz-fin-2026/q21.png',     '第21题图：两边靠墙的长方形空地规划学生自主菜园与小路示意图', 320);
  setImg('math7a_sz_fin_26_q22',     'assets/exams/math7a-sz-fin-2026/q22.png',     '第22题图：航天知识竞答成绩不完整的频数分布直方图和扇形统计图', 520);
  setImg('math7a_sz_fin_26_q22_ans', 'assets/exams/math7a-sz-fin-2026/q22_ans.png', '第22题官方参考答案：补全后的频数分布直方图（B组频数为10）', 380);
  setImg('math7a_sz_fin_26_q24',     'assets/exams/math7a-sz-fin-2026/q24.png',     '第24题图：低多边形风格艺术图与三角形内取点分割归纳表格', 620);
  setImg('math7a_sz_fin_26_q24_ans', 'assets/exams/math7a-sz-fin-2026/q24_ans.png', '第24题官方参考答案：三角形内4个点的分割示例图（a=9）', 190);
  setImg('math7a_sz_fin_26_q25',     'assets/exams/math7a-sz-fin-2026/q25.png',     '第25题图：光的反射定律示意图（图1）、墙面反射（图2）与支架平面镜激光反射（图3）', 640);
  setImg('math7a_sz_fin_26_q25_ans', 'assets/exams/math7a-sz-fin-2026/q25_ans.png', '第25题官方参考答案：过点E作法线EG⊥CD与水平辅助线EH∥MN导角图', 380);
  // === #269 2026年1月济南市历城区七年级（上）期末数学真题卷（21幅1:1纯白超清原卷图及官方作图答案） ===
  setImg('math7a_lc_fin_26_q1',      'assets/exams/math7a-lc-fin-2026/q1.png',      '第1题图：由4个相同小正方体搭成的几何体及正面观察方向', 180);
  setImg('math7a_lc_fin_26_q1_a',    'assets/exams/math7a-lc-fin-2026/q1_a.png',    '第1题选项A：左2右1平面图形', 100);
  setImg('math7a_lc_fin_26_q1_b',    'assets/exams/math7a-lc-fin-2026/q1_b.png',    '第1题选项B：3列错位平面图形', 135);
  setImg('math7a_lc_fin_26_q1_c',    'assets/exams/math7a-lc-fin-2026/q1_c.png',    '第1题选项C：底层3格中列2格平面图形（主视图）', 135);
  setImg('math7a_lc_fin_26_q1_d',    'assets/exams/math7a-lc-fin-2026/q1_d.png',    '第1题选项D：左1右2平面图形', 100);
  setImg('math7a_lc_fin_26_q4',      'assets/exams/math7a-lc-fin-2026/q4.png',      '第4题图：木工利用墨斗画直线示意图', 230);
  setImg('math7a_lc_fin_26_q5',      'assets/exams/math7a-lc-fin-2026/q5.png',      '第5题图：数轴上点B(b)与点A(a)位置示意图', 270);
  setImg('math7a_lc_fin_26_q6',      'assets/exams/math7a-lc-fin-2026/q6.png',      '第6题图：一组与二组最近5次数学平均成绩折线统计图（不同纵轴刻度）', 440);
  setImg('math7a_lc_fin_26_q8',      'assets/exams/math7a-lc-fin-2026/q8.png',      '第8题图：△ABC中尺规作∠DAE=∠B及射线AE示意图', 250);
  setImg('math7a_lc_fin_26_q9',      'assets/exams/math7a-lc-fin-2026/q9.png',      '第9题图：50名学生参加安全与法律知识竞赛韦恩分析图', 460);
  setImg('math7a_lc_fin_26_q10',     'assets/exams/math7a-lc-fin-2026/q10.png',     '第10题图：1925年莫伦10正方形完美长方形分割图', 280);
  setImg('math7a_lc_fin_26_q12',     'assets/exams/math7a-lc-fin-2026/q12.png',     '第12题图：平行线a∥b与直角三角板∠1、∠2位置示意图', 260);
  setImg('math7a_lc_fin_26_q14',     'assets/exams/math7a-lc-fin-2026/q14.png',     '第14题图：22cm长方形纸片折纸飞机过程（图1）与成品（图2）', 640);
  setImg('math7a_lc_fin_26_q15',     'assets/exams/math7a-lc-fin-2026/q15.png',     '第15题图：△ABC纸片沿DE、DF两次对折至B\'、C\'示意图', 280);
  setImg('math7a_lc_fin_26_q19',     'assets/exams/math7a-lc-fin-2026/q19.png',     '第19题图：视力保护重视程度扇形统计图与不完整条形统计图', 480);
  setImg('math7a_lc_fin_26_q19_ans', 'assets/exams/math7a-lc-fin-2026/q19_ans.png', '第19题官方补全条形统计图（“重视”人数补画为24人）', 480);
  setImg('math7a_lc_fin_26_q20',     'assets/exams/math7a-lc-fin-2026/q20.png',     '第20题图：互余角∠AOC与∠BOC及射线OE（图1、图2）', 440);
  setImg('math7a_lc_fin_26_q20_ans', 'assets/exams/math7a-lc-fin-2026/q20_ans.png', '第20题官方补全图形（图1中在OA左侧补作射线OE使∠AOE=40°）', 480);
  setImg('math7a_lc_fin_26_q22',     'assets/exams/math7a-lc-fin-2026/q22.png',     '第22题图：路灯维护工程车工作图①与路灯支架图②', 480);
  setImg('math7a_lc_fin_26_q23',     'assets/exams/math7a-lc-fin-2026/q23.png',     '第23题图：以AC、BC为边向AB两侧作正方形ACDE与正方形BCFG及△AFC', 280);
  setImg('math7a_lc_fin_26_q24',     'assets/exams/math7a-lc-fin-2026/q24.png',     '第24题图：数轴-8至8上点P(1)与其“3位移点”Q(5)示意图', 520);
  // === #270 2026年1月济南市章丘区七年级（上）期末数学真题卷（10幅1:1纯白电子原卷超清图） ===
  setImg('math7a_zq_fin_26_q6',  'assets/exams/math7a-zq-fin-2026/q6.png',  '第6题图：方位角示意图（北南西东、射线 OA 与 ∠AOC = 150°43′）', 200);
  setImg('math7a_zq_fin_26_q9',  'assets/exams/math7a-zq-fin-2026/q9.png',  '第9题图：绳子折成三段斜剪规律示意图', 160);
  setImg('math7a_zq_fin_26_q13', 'assets/exams/math7a-zq-fin-2026/q13.png', '第13题图：正方体平面展开图（含 -x、3、2、y、-6、x）', 210);
  setImg('math7a_zq_fin_26_q15', 'assets/exams/math7a-zq-fin-2026/q15.png', '第15题图：长方形 ABCD 内放入 8 个完全相同小长方形及阴影面积示意图', 220);
  setImg('math7a_zq_fin_26_q17', 'assets/exams/math7a-zq-fin-2026/q17.png', '第17题图：10 个小立方块几何体及从正面、左面、上面看网格作图区', 600);
  setImg('math7a_zq_fin_26_q20', 'assets/exams/math7a-zq-fin-2026/q20.png', '第20题图：线段 AB 上的点 E、C、D 位置示意图', 340);
  setImg('math7a_zq_fin_26_q21', 'assets/exams/math7a-zq-fin-2026/q21.png', '第21题图：数学活动型作业最喜爱项目条形统计图与扇形统计图', 480);
  setImg('math7a_zq_fin_26_q23', 'assets/exams/math7a-zq-fin-2026/q23.png', '第23题图：数形结合乘法公式几何解释（图1、图2、图3）', 600);
  setImg('math7a_zq_fin_26_q24', 'assets/exams/math7a-zq-fin-2026/q24.png', '第24题图：射线 OC 与角平分线及角的数量关系探究（图1、图2、图3）', 540);
  setImg('math7a_zq_fin_26_q25', 'assets/exams/math7a-zq-fin-2026/q25.png', '第25题图：数轴上点 A、C、B 位置示意图', 420);
  // === #271 2025年11月济南市天桥区九年级（上）期中物理真题卷（33幅4K原生纯白超清配图及标准电路作图） ===
  setImg('phy9a_tk_mid_25_q2',      'assets/exams/phy9a-tk-mid-2025/q2.png',      '第2题图：《天工开物》古人凿井火煮盐取盐插图', 320);
  setImg('phy9a_tk_mid_25_q6',      'assets/exams/phy9a-tk-mid-2025/q6.png',      '第6题图：蜡烛火焰加热“纸锅烧水”实验装置图', 220);
  setImg('phy9a_tk_mid_25_q9',      'assets/exams/phy9a-tk-mid-2025/q9.png',      '第9题图：《齐民要术》古法蒸煮大豆酿醋示意图', 260);
  setImg('phy9a_tk_mid_25_q10',     'assets/exams/phy9a-tk-mid-2025/q10.png',     '第10题图：街头“糖炒栗子”砂石混合翻炒实景图', 300);
  setImg('phy9a_tk_mid_25_q11',     'assets/exams/phy9a-tk-mid-2025/q11.png',     '第11题图：四氧化二氮光发动机工作原理示意图', 380);
  setImg('phy9a_tk_mid_25_q11_a',   'assets/exams/phy9a-tk-mid-2025/q11_a.png',   '第11题选项A：汽油机做功冲程（两气门关、火花塞点火、活塞向下）', 145);
  setImg('phy9a_tk_mid_25_q11_b',   'assets/exams/phy9a-tk-mid-2025/q11_b.png',   '第11题选项B：汽油机吸气冲程（进气门开、活塞向下）', 145);
  setImg('phy9a_tk_mid_25_q11_c',   'assets/exams/phy9a-tk-mid-2025/q11_c.png',   '第11题选项C：汽油机排气冲程（排气门开、活塞向上）', 145);
  setImg('phy9a_tk_mid_25_q11_d',   'assets/exams/phy9a-tk-mid-2025/q11_d.png',   '第11题选项D：汽油机压缩冲程（两气门关、活塞向上）', 145);
  setImg('phy9a_tk_mid_25_q12',     'assets/exams/phy9a-tk-mid-2025/q12.png',     '第12题图：三灯三开关（L₁、L₂、L₃与S₁、S₂、S₃）混联分析电路图', 360);
  setImg('phy9a_tk_mid_25_q13_a',   'assets/exams/phy9a-tk-mid-2025/q13_a.png',   '第13题选项A：小灯泡与滑动变阻器限流串联电路', 180);
  setImg('phy9a_tk_mid_25_q13_b',   'assets/exams/phy9a-tk-mid-2025/q13_b.png',   '第13题选项B：小灯泡与滑动变阻器直接并联电路', 180);
  setImg('phy9a_tk_mid_25_q13_c',   'assets/exams/phy9a-tk-mid-2025/q13_c.png',   '第13题选项C：滑片接电源正极与变阻器右端易短路的电路', 180);
  setImg('phy9a_tk_mid_25_q13_d',   'assets/exams/phy9a-tk-mid-2025/q13_d.png',   '第13题选项D：滑动变阻器分压式调光电路（可从亮调至熄灭且无短路）', 180);
  setImg('phy9a_tk_mid_25_q14',     'assets/exams/phy9a-tk-mid-2025/q14.png',     '第14题图：两灯两开关两电流表（A₁干路、A₂测L₁）并联实物连线图', 340);
  setImg('phy9a_tk_mid_25_q15',     'assets/exams/phy9a-tk-mid-2025/q15.png',     '第15题图：串联电路双电压表（V₁测L₁、V₂测L₂）测量电路图', 300);
  setImg('phy9a_tk_mid_25_q17',     'assets/exams/phy9a-tk-mid-2025/q17.png',     '第17题图：一定质量的冰从-40℃加热至水沸腾的温度-时间变化图像', 320);
  setImg('phy9a_tk_mid_25_q18',     'assets/exams/phy9a-tk-mid-2025/q18.png',     '第18题图：带USB插座与调光台灯的多功能小夜灯实景图', 200);
  setImg('phy9a_tk_mid_25_q19',     'assets/exams/phy9a-tk-mid-2025/q19.png',     '第19题图：向装有少量水的玻璃瓶内打气使塞子跳起冒“白气”装置图', 260);
  setImg('phy9a_tk_mid_25_q20',     'assets/exams/phy9a-tk-mid-2025/q20.png',     '第20题图：串联电路（标有A、B、C、D四点）电压表故障检测电路图', 300);
  setImg('phy9a_tk_mid_25_q21',     'assets/exams/phy9a-tk-mid-2025/q21.png',     '第21题图：静电吸附式PM2.5净化器原理结构图（金属网B与棉芯C）', 340);
  setImg('phy9a_tk_mid_25_q25',     'assets/exams/phy9a-tk-mid-2025/q25.png',     '第25题图：真空冻干技术制成的冻干果蔬干实景图', 240);
  setImg('phy9a_tk_mid_25_q26',     'assets/exams/phy9a-tk-mid-2025/q26.png',     '第26题图：图甲手机指纹识别解锁与图乙一拖三手机充电线', 320);
  setImg('phy9a_tk_mid_25_q27_ans', 'assets/exams/phy9a-tk-mid-2025/q27_ans.png', '第27题参考电路设计图：扫码开关S₁与投币开关S₂并联后再与电源、电动机M串联', 480);
  setImg('phy9a_tk_mid_25_q28',     'assets/exams/phy9a-tk-mid-2025/q28.png',     '第28题图：图甲L₁与L₂串联电路及图乙电压表表盘示数（0~3V量程1.8V）', 480);
  setImg('phy9a_tk_mid_25_q29',     'assets/exams/phy9a-tk-mid-2025/q29.png',     '第29题图：天然气灶烧水壶加热实景图', 240);
  setImg('phy9a_tk_mid_25_q30',     'assets/exams/phy9a-tk-mid-2025/q30.png',     '第30题图：图甲并联电路及图乙A₁(1.8A)、图丙A₂(0.52A)电流表指针偏转图', 640);
  setImg('phy9a_tk_mid_25_q31_a',   'assets/exams/phy9a-tk-mid-2025/q31_a.png',   '第31题图甲：白炽灯模拟太阳加热水和沙子与数显温度计装置图', 320);
  setImg('phy9a_tk_mid_25_q31_b',   'assets/exams/phy9a-tk-mid-2025/q31_b.png',   '第31题图乙：水和沙子的温度随加热时间变化的关系图像', 340);
  setImg('phy9a_tk_mid_25_q31_c',   'assets/exams/phy9a-tk-mid-2025/q31_c.png',   '第31题图丙：细管AB与燃香模拟海陆风形成实验装置图', 380);
  setImg('phy9a_tk_mid_25_q32_a',   'assets/exams/phy9a-tk-mid-2025/q32_a.png',   '第32题图甲：探究串联电路A、B、C三点电流特点的电路图', 300);
  setImg('phy9a_tk_mid_25_q32_b',   'assets/exams/phy9a-tk-mid-2025/q32_b.png',   '第32题图乙：A处电流表表盘示数（0~0.6A量程，0.48A）', 260);
  setImg('phy9a_tk_mid_25_q32_c',   'assets/exams/phy9a-tk-mid-2025/q32_c.png',   '第32题图丙：串联接入滑动变阻器进行多次测量的电路图', 300);

  // === #272 2026年1月济南市天桥区九年级（上）期末物理真题卷（29幅纯白超清原卷与矢量精绘配图及参考作图） ===
  setImg('phy9a_tk_fin_26_q4',      'assets/exams/phy9a-tk-fin-2026/q4.png',      '第4题图：干燥毛巾摩擦塑料丝后塑料丝彼此张开实景图', 300);
  setImg('phy9a_tk_fin_26_q6',      'assets/exams/phy9a-tk-fin-2026/q6.png',      '第6题图：酒精灯加热易拉罐喷出蒸汽推动风车转动的简易汽轮机装置图', 240);
  setImg('phy9a_tk_fin_26_q7',      'assets/exams/phy9a-tk-fin-2026/q7.png',      '第7题图：定值电阻R₁、R₂串联及电压表V₁、V₂测量电路图', 320);
  setImg('phy9a_tk_fin_26_q8_a',    'assets/exams/phy9a-tk-fin-2026/q8_a.png',    '第8题选项A：灯泡与电阻串联、开关并联在电阻两端电路图', 180);
  setImg('phy9a_tk_fin_26_q8_b',    'assets/exams/phy9a-tk-fin-2026/q8_b.png',    '第8题选项B：灯泡与开关电阻支路直接并联电路图', 180);
  setImg('phy9a_tk_fin_26_q8_c',    'assets/exams/phy9a-tk-fin-2026/q8_c.png',    '第8题选项C：灯泡与保护电阻串联、开关并联在灯泡两端电路图', 180);
  setImg('phy9a_tk_fin_26_q8_d',    'assets/exams/phy9a-tk-fin-2026/q8_d.png',    '第8题选项D：开关在干路、灯泡与电阻并联电路图', 180);
  setImg('phy9a_tk_fin_26_q9_a',    'assets/exams/phy9a-tk-fin-2026/q9_a.png',    '第9题选项A：导体ab在蹄形磁体磁场中切割磁感线与灵敏电流计装置（电磁感应）', 165);
  setImg('phy9a_tk_fin_26_q9_b',    'assets/exams/phy9a-tk-fin-2026/q9_b.png',    '第9题选项B：通电直导线使下方小磁针偏转（奥斯特实验）', 150);
  setImg('phy9a_tk_fin_26_q9_c',    'assets/exams/phy9a-tk-fin-2026/q9_c.png',    '第9题选项C：通电线圈在磁场中受力转动（电动机原理）', 175);
  setImg('phy9a_tk_fin_26_q9_d',    'assets/exams/phy9a-tk-fin-2026/q9_d.png',    '第9题选项D：串联匝数不同的电磁铁吸引铁钉实验装置', 165);
  setImg('phy9a_tk_fin_26_q10',     'assets/exams/phy9a-tk-fin-2026/q10.png',     '第10题图：风速自动报警器电路图（压敏电阻R₁、定值电阻R₂、电流表A、电压表V）', 340);
  setImg('phy9a_tk_fin_26_q12',     'assets/exams/phy9a-tk-fin-2026/q12.png',     '第12题图：古诗文物理情境（甲荷叶朝露、乙梅花暗香、丙燃放爆竹、丁古代司南）', 620);
  setImg('phy9a_tk_fin_26_q13',     'assets/exams/phy9a-tk-fin-2026/q13.png',     '第13题图：课堂四大实验图（甲奥斯特实验、乙焦耳定律煤油装置、丙玻璃棒吸纸屑、丁地磁场）', 640);
  setImg('phy9a_tk_fin_26_q14',     'assets/exams/phy9a-tk-fin-2026/q14.png',     '第14题图：含L₁、L₂及甲、乙、丙三块待判电表的实物电路连线图', 340);
  setImg('phy9a_tk_fin_26_q15',     'assets/exams/phy9a-tk-fin-2026/q15.png',     '第15题图：甲公园智能路灯实景与乙光敏电阻阻值随照度变化关系图像', 480);
  setImg('phy9a_tk_fin_26_q16',     'assets/exams/phy9a-tk-fin-2026/q16.png',     '第16题图：XX移动电源铭牌信息（3kW·h、220V、10A）', 280);
  setImg('phy9a_tk_fin_26_q17',     'assets/exams/phy9a-tk-fin-2026/q17.png',     '第17题图：玉兔二号巡视器核热源氨循环保温装置原理图', 460);
  setImg('phy9a_tk_fin_26_q19',     'assets/exams/phy9a-tk-fin-2026/q19.png',     '第19题图：水位报警器电磁继电器原理图（金属块A、B、水、螺线管、绿灯、红灯）', 500);
  setImg('phy9a_tk_fin_26_q20',     'assets/exams/phy9a-tk-fin-2026/q20.png',     '第20题图：可充电颈部按摩仪实物图', 180);
  setImg('phy9a_tk_fin_26_q20_ans', 'assets/exams/phy9a-tk-fin-2026/q20_ans.png', '第20题参考电路作图：总开关S₁在干路，电动机M与开关S₂、加热电阻R支路并联', 420);
  setImg('phy9a_tk_fin_26_q21',     'assets/exams/phy9a-tk-fin-2026/q21.png',     '第21题图：卧室家庭电路火线、零线、地线作图框', 360);
  setImg('phy9a_tk_fin_26_q21_ans', 'assets/exams/phy9a-tk-fin-2026/q21_ans.png', '第21题参考作图：火线经开关S接照明灯L再回零线，三孔插座左零右火上接地', 480);
  setImg('phy9a_tk_fin_26_q23',     'assets/exams/phy9a-tk-fin-2026/q23.png',     '第23题图：甲可调光展示灯串联电路与乙实验灯泡电流-电压关系图像', 560);
  setImg('phy9a_tk_fin_26_q24',     'assets/exams/phy9a-tk-fin-2026/q24.png',     '第24题图：甲食堂加热餐台实景与乙0/1/2旋转开关加热器简化电路图', 580);
  setImg('phy9a_tk_fin_26_q25',     'assets/exams/phy9a-tk-fin-2026/q25.png',     '第25题图：甲水沸腾实验装置、乙温度计示数(92℃)与丙温度-时间关系图像', 640);
  setImg('phy9a_tk_fin_26_q26',     'assets/exams/phy9a-tk-fin-2026/q26.png',     '第26题图：甲通电螺线管磁场装置、乙四周小磁针分布(A/B)与丙上方N极小磁针判定图', 640);
  setImg('phy9a_tk_fin_26_q27',     'assets/exams/phy9a-tk-fin-2026/q27.png',     '第27题图：甲实验电路图、乙待连实物图、丙电流表示数(0.24A)与丁小灯泡U-I图像', 660);
  setImg('phy9a_tk_fin_26_q27_ans', 'assets/exams/phy9a-tk-fin-2026/q27_ans.png', '第27(1)题参考连线图：将电源正极a接线柱连至滑动变阻器左下接线柱', 500);

  // === #274 2026年11月济南市市中区八年级（上）期中物理真题卷（27幅1:1纯白超清原卷图及官方双色标准作图） ===
  setImg('phy8a_sz_mid_26_q1',      'assets/exams/phy8a-sz-mid-2026/q1.png',      '第1题图：放在手掌中的微尺寸昆虫仿生机器人实景图', 220);
  setImg('phy8a_sz_mid_26_q2',      'assets/exams/phy8a-sz-mid-2026/q2.png',      '第2题图：济南护城河岸边解放阁夜景图', 220);
  setImg('phy8a_sz_mid_26_q3',      'assets/exams/phy8a-sz-mid-2026/q3.png',      '第3题图：教室里分度值为1s的挂表表盘图', 190);
  setImg('phy8a_sz_mid_26_q5',      'assets/exams/phy8a-sz-mid-2026/q5.png',      '第5题图：超声波眼镜清洗机实景图', 220);
  setImg('phy8a_sz_mid_26_q7',      'assets/exams/phy8a-sz-mid-2026/q7.png',      '第7题图：汉代铜镜实景图', 240);
  setImg('phy8a_sz_mid_26_q7_a',    'assets/exams/phy8a-sz-mid-2026/q7_a.png',    '第7题选项A：树荫下的圆形光斑', 180);
  setImg('phy8a_sz_mid_26_q7_b',    'assets/exams/phy8a-sz-mid-2026/q7_b.png',    '第7题选项B：简易潜望镜光路结构图', 145);
  setImg('phy8a_sz_mid_26_q7_c',    'assets/exams/phy8a-sz-mid-2026/q7_c.png',    '第7题选项C：瞄准鱼的下方叉鱼示意图', 180);
  setImg('phy8a_sz_mid_26_q7_d',    'assets/exams/phy8a-sz-mid-2026/q7_d.png',    '第7题选项D：海市蜃楼实景图', 195);
  setImg('phy8a_sz_mid_26_q8',      'assets/exams/phy8a-sz-mid-2026/q8.png',      '第8题图：科技小组自制的带弦钮吉他实景图', 250);
  setImg('phy8a_sz_mid_26_q10',     'assets/exams/phy8a-sz-mid-2026/q10.png',     '第10题图：透过竖立厚玻璃砖观察左侧硬币A看到砖内像A\'示意图', 220);
  setImg('phy8a_sz_mid_26_q10_a',   'assets/exams/phy8a-sz-mid-2026/q10_a.png',   '第10题选项A：光由A出发经厚玻璃砖两次正确折射入眼且反向延长至A\'光路图', 210);
  setImg('phy8a_sz_mid_26_q10_b',   'assets/exams/phy8a-sz-mid-2026/q10_b.png',   '第10题选项B：箭头方向画反（从眼指向A）的光路图', 210);
  setImg('phy8a_sz_mid_26_q10_c',   'assets/exams/phy8a-sz-mid-2026/q10_c.png',   '第10题选项C：进入玻璃砖偏折方向错误的光路图', 210);
  setImg('phy8a_sz_mid_26_q10_d',   'assets/exams/phy8a-sz-mid-2026/q10_d.png',   '第10题选项D：偏折方向与箭头方向均错误的光路图', 210);
  setImg('phy8a_sz_mid_26_q12',     'assets/exams/phy8a-sz-mid-2026/q12.png',     '第12题图：甲运动手环、乙智能音箱、丙扫地机器人、丁骨传导耳机四幅智能设备图', 620);
  setImg('phy8a_sz_mid_26_q14',     'assets/exams/phy8a-sz-mid-2026/q14.png',     '第14题图：甲音叉弹泡沫小球、乙自行车尾灯、丙真空罩闹钟、丁斜面小车测速四幅课本插图', 680);
  setImg('phy8a_sz_mid_26_q15',     'assets/exams/phy8a-sz-mid-2026/q15.png',     '第15题图：比较隔音耳罩性能时图甲与图乙播放器音量旋钮指针位置对比图', 320);
  setImg('phy8a_sz_mid_26_q19',     'assets/exams/phy8a-sz-mid-2026/q19.png',     '第19题图：图（a）车内后视镜观察后方与图（b）停车场视野盲区超声波辅助停车示意图', 340);
  setImg('phy8a_sz_mid_26_q20',     'assets/exams/phy8a-sz-mid-2026/q20.png',     '第20题图：光线AO以与水平镜面成30°角射向入射点O原图', 220);
  setImg('phy8a_sz_mid_26_q20_ans', 'assets/exams/phy8a-sz-mid-2026/q20_ans.png', '第20题官方标准答案：过O作虚线法线标直角符号，画反射光线并标出反射角60°', 240);
  setImg('phy8a_sz_mid_26_q21',     'assets/exams/phy8a-sz-mid-2026/q21.png',     '第21题图：“杯弓蛇影”寓言插图及墙壁所挂弓AB与酒水表面CD原图', 340);
  setImg('phy8a_sz_mid_26_q21_ans', 'assets/exams/phy8a-sz-mid-2026/q21_ans.png', '第21题官方标准答案：过A、B作CD两条虚线垂线标直角符号，画对称虚像虚线箭头A\'B\'', 240);
  setImg('phy8a_sz_mid_26_q23',     'assets/exams/phy8a-sz-mid-2026/q23.png',     '第23题图：图甲去往山东省体育中心三种导航方案（距离短175公里）与图乙汽车速度表盘（60km/h）', 460);
  setImg('phy8a_sz_mid_26_q24',     'assets/exams/phy8a-sz-mid-2026/q24.png',     '第24题图：图甲手机拍摄钢球下落装置、图乙A~E频闪照片与局部放大刻度尺读数（77.0cm）、图丙四幅v-t图象', 680);
  setImg('phy8a_sz_mid_26_q25',     'assets/exams/phy8a-sz-mid-2026/q25.png',     '第25题图：图甲可折转纸板探究光的反射（50°）、图乙水雾半球形玻璃罩转动圆台装置、图丙玻璃罩等高线改进图', 640);
  setImg('phy8a_sz_mid_26_q26',     'assets/exams/phy8a-sz-mid-2026/q26.png',     '第26题图：图甲玻璃板探究平面镜成像装置、图乙白纸画圈位置记录图、图丙刻度尺与纸板测量封闭展柜字画深度示意图', 680);

  // === #275 2025年4月济南市市中区九年级物理一模真题卷（33幅1:1纯白原卷超清配图及官方作图参考答案） ===
  setImg('phy9b_sz_ym1_25_q2',      'assets/exams/phy9b-sz-ym1-2025/q2.png',      '第2题图：巴黎奥运会攀岩男子速度赛运动员伍鹏攀爬实景', 200);
  setImg('phy9b_sz_ym1_25_q3',      'assets/exams/phy9b-sz-ym1-2025/q3.png',      '第3题图：《我和我的祖国》简谱片段（含低音5与中音5圈注）', 560);
  setImg('phy9b_sz_ym1_25_q4',      'assets/exams/phy9b-sz-ym1-2025/q4.png',      '第4题图：水乡乌篷船与船桨实景图', 260);
  setImg('phy9b_sz_ym1_25_q6',      'assets/exams/phy9b-sz-ym1-2025/q6.png',      '第6题图：U型滑台甲乙丙、运动员站直/半蹲/全蹲姿势及①②③④滑行方案示意图', 640);
  setImg('phy9b_sz_ym1_25_q7',      'assets/exams/phy9b-sz-ym1-2025/q7.png',      '第7题图：小明和小刚用竹竿抬水桶实景（B、A、C三点标注）', 300);
  setImg('phy9b_sz_ym1_25_q7_a',    'assets/exams/phy9b-sz-ym1-2025/q7_a.png',    '第7题选项A：以A为支点、B向下F₂、C向下F₁的杠杆示意图', 175);
  setImg('phy9b_sz_ym1_25_q7_b',    'assets/exams/phy9b-sz-ym1-2025/q7_b.png',    '第7题选项B：以C为支点、A向下F₂、B向上F₁的杠杆示意图', 175);
  setImg('phy9b_sz_ym1_25_q7_c',    'assets/exams/phy9b-sz-ym1-2025/q7_c.png',    '第7题选项C：以B为支点、A向下F₂、C向上F₁的杠杆示意图', 175);
  setImg('phy9b_sz_ym1_25_q7_d',    'assets/exams/phy9b-sz-ym1-2025/q7_d.png',    '第7题选项D：以B为支点、A向下F₂、C向下F₁的杠杆示意图', 175);
  setImg('phy9b_sz_ym1_25_q8',      'assets/exams/phy9b-sz-ym1-2025/q8.png',      '第8题图：1.5平方、4平方、10平方三种规格电线外形对比图', 220);
  setImg('phy9b_sz_ym1_25_q9',      'assets/exams/phy9b-sz-ym1-2025/q9.png',      '第9题图：电能表表盘（kW·h、006195、220V 20A 50Hz、1600imp/(kW·h)）', 190);
  setImg('phy9b_sz_ym1_25_q10_a',   'assets/exams/phy9b-sz-ym1-2025/q10_a.png',   '第10题选项A：奥斯特实验（通电直导线ab使小磁针偏转）', 165);
  setImg('phy9b_sz_ym1_25_q10_b',   'assets/exams/phy9b-sz-ym1-2025/q10_b.png',   '第10题选项B：探究通电螺线管（电磁铁）磁性实验电路', 150);
  setImg('phy9b_sz_ym1_25_q10_c',   'assets/exams/phy9b-sz-ym1-2025/q10_c.png',   '第10题选项C：通电导体在磁场中受力的作用（电动机原理）', 175);
  setImg('phy9b_sz_ym1_25_q10_d',   'assets/exams/phy9b-sz-ym1-2025/q10_d.png',   '第10题选项D：闭合电路导体ab切割磁感线使灵敏电流计偏转（电磁感应原理）', 165);
  setImg('phy9b_sz_ym1_25_q11',     'assets/exams/phy9b-sz-ym1-2025/q11.png',     '第11题图：2024济南马拉松舜耕路至凤凰路段导航地图及2公里比例尺', 300);
  setImg('phy9b_sz_ym1_25_q13',     'assets/exams/phy9b-sz-ym1-2025/q13.png',     '第13题图：北京冬奥会“冰立方”冰壶比赛运动员擦冰实景', 240);
  setImg('phy9b_sz_ym1_25_q14',     'assets/exams/phy9b-sz-ym1-2025/q14.png',     '第14题图：含甲、乙、丙三电表及灯泡L₁、L₂、开关S的实物连接电路图', 290);
  setImg('phy9b_sz_ym1_25_q15',     'assets/exams/phy9b-sz-ym1-2025/q15.png',     '第15题图：苹果投入深水中沉浮往复运动实景图', 180);
  setImg('phy9b_sz_ym1_25_q16',     'assets/exams/phy9b-sz-ym1-2025/q16.png',     '第16题图：2025央视春晚《秧BOT》机器人舞台表演实景图', 240);
  setImg('phy9b_sz_ym1_25_q18',     'assets/exams/phy9b-sz-ym1-2025/q18.png',     '第18题图：手机错位拍摄“大鞋与小人”趣味照片', 240);
  setImg('phy9b_sz_ym1_25_q19',     'assets/exams/phy9b-sz-ym1-2025/q19.png',     '第19题图：图甲智能家居照明灯电磁继电器电路及图乙R₁、R₂的U-I关系图像', 480);
  setImg('phy9b_sz_ym1_25_q20',     'assets/exams/phy9b-sz-ym1-2025/q20.png',     '第20题图：装有适量水的易拉罐倾斜静止在水平桌面上的实景与示意图', 310);
  setImg('phy9b_sz_ym1_25_q20_ans', 'assets/exams/phy9b-sz-ym1-2025/q20_ans.png', '第20题官方参考作图：作用点在支撑点正上方水内重心处，竖直向下画重力示意图G', 200);
  setImg('phy9b_sz_ym1_25_q21',     'assets/exams/phy9b-sz-ym1-2025/q21.png',     '第21题图：2025春节济南大明湖景区“湖畔雨荷”花灯实景图', 240);
  setImg('phy9b_sz_ym1_25_q21_ans', 'assets/exams/phy9b-sz-ym1-2025/q21_ans.png', '第21题官方参考作图：灯泡与电动机并联，各自支路串联独立开关控制', 260);
  setImg('phy9b_sz_ym1_25_q22',     'assets/exams/phy9b-sz-ym1-2025/q22.png',     '第22题图：某品牌大瓶装与小瓶装（350g）酱油实景图', 190);
  setImg('phy9b_sz_ym1_25_q23',     'assets/exams/phy9b-sz-ym1-2025/q23.png',     '第23题图：济南东护城河船闸与通航游船实景图', 280);
  setImg('phy9b_sz_ym1_25_q24',     'assets/exams/phy9b-sz-ym1-2025/q24.png',     '第24题图：图甲电热桌垫实景及图乙含R₁、R₂和四触点调温开关S的原理电路图', 440);
  setImg('phy9b_sz_ym1_25_q25',     'assets/exams/phy9b-sz-ym1-2025/q25.png',     '第25题图：图甲U形管压强计及图乙、图丙清水与加浓盐水液面高度差ΔH₁、ΔH₂对比', 560);
  setImg('phy9b_sz_ym1_25_q26',     'assets/exams/phy9b-sz-ym1-2025/q26.png',     '第26题图：图甲测小灯泡额定电功率待补连电路及图乙0~0.6A量程电流表（0.34A）', 580);
  setImg('phy9b_sz_ym1_25_q26_ans', 'assets/exams/phy9b-sz-ym1-2025/q26_ans.png', '第26题(1)官方参考连线图：电压表3V接线柱接灯泡右端，电源正极接滑变右上端', 320);
  setImg('phy9b_sz_ym1_25_q27',     'assets/exams/phy9b-sz-ym1-2025/q27.png',     '第27题图：图甲下悬玻璃窗、图乙磁吸棋盘(a)(b)(c)探究倾斜平面镜成像轨迹及图丙车内后视镜', 640);

  // === #276 2025年4月济南市槐荫区九年级物理一模真题卷（26幅纯白超清原卷图及双色标准作图参考图） ===
  setImg('phy9b_hy_ym1_25_q1',      'assets/exams/phy9b-hy-ym1-2025/q1.png',      '第1题图：卢瑟福核式原子结构模型示意图（标有核外粒子a）', 165);
  setImg('phy9b_hy_ym1_25_q3',      'assets/exams/phy9b-hy-ym1-2025/q3.png',      '第3题图：山东济南章丘洛庄汉墓出土西汉“双音钟”编钟实景图', 240);
  setImg('phy9b_hy_ym1_25_q4',      'assets/exams/phy9b-hy-ym1-2025/q4.png',      '第4题图：图甲汽车抬头显示器（HUD）实景与图乙挡风玻璃平面镜成像工作原理图', 560);
  setImg('phy9b_hy_ym1_25_q5',      'assets/exams/phy9b-hy-ym1-2025/q5.png',      '第5题图：图甲拉动木块测摩擦力装置与图乙拉力随时间变化F-t图像（3.3N/3.0N）', 460);
  setImg('phy9b_hy_ym1_25_q6',      'assets/exams/phy9b-hy-ym1-2025/q6.png',      '第6题图：匀速行驶的电动双层公交车实景图', 250);
  setImg('phy9b_hy_ym1_25_q7',      'assets/exams/phy9b-hy-ym1-2025/q7.png',      '第7题图：跳水运动员10m跳板比赛分解动作轨迹示意图', 170);
  setImg('phy9b_hy_ym1_25_q9',      'assets/exams/phy9b-hy-ym1-2025/q9.png',      '第9题图：甲乙两相同容器盛不同浓度盐水，冬枣悬浮、樱桃漂浮且液面相平示意图', 250);
  setImg('phy9b_hy_ym1_25_q10',     'assets/exams/phy9b-hy-ym1-2025/q10.png',     '第10题图：图1足球空中飞行轨迹（A、B点）与图2足球落地弹跳频闪过程（A、B、C、D点）', 620);
  setImg('phy9b_hy_ym1_25_q12',     'assets/exams/phy9b-hy-ym1-2025/q12.png',     '第12题图：30～60Hz低音频声波灭火装置扑灭火焰实景图', 250);
  setImg('phy9b_hy_ym1_25_q13',     'assets/exams/phy9b-hy-ym1-2025/q13.png',     '第13题图：新能源汽车自动泊车技术体验实景图', 185);
  setImg('phy9b_hy_ym1_25_q14',     'assets/exams/phy9b-hy-ym1-2025/q14.png',     '第14题图：图甲古代滴水计时工具漏刻与图乙箭舟箭壶模拟示意图', 380);
  setImg('phy9b_hy_ym1_25_q15',     'assets/exams/phy9b-hy-ym1-2025/q15.png',     '第15题图：甲磁极作用、乙奥斯特实验、丙磁场对通电导体作用、丁电磁感应四实验图', 680);
  setImg('phy9b_hy_ym1_25_q16',     'assets/exams/phy9b-hy-ym1-2025/q16.png',     '第16题图：水鸟站在水中觅食形成黑影与较暗倒影实景图', 210);
  setImg('phy9b_hy_ym1_25_q17',     'assets/exams/phy9b-hy-ym1-2025/q17.png',     '第17题图：气象站释放的无动力探空气球升空实景图', 205);
  setImg('phy9b_hy_ym1_25_q18',     'assets/exams/phy9b-hy-ym1-2025/q18.png',     '第18题图：大学教授课堂演示摆球从下巴放手摆回未砸下巴实景图', 225);
  setImg('phy9b_hy_ym1_25_q19',     'assets/exams/phy9b-hy-ym1-2025/q19.png',     '第19题图：“闯红灯违规证据采集器”电磁继电器、压敏电阻与电控照相机工作原理图', 310);
  setImg('phy9b_hy_ym1_25_q20',     'assets/exams/phy9b-hy-ym1-2025/q20.png',     '第20题图：静止在斜面上的2N铅笔盒（“卡车”模型）原图', 240);
  setImg('phy9b_hy_ym1_25_q20_ans', 'assets/exams/phy9b-hy-ym1-2025/q20_ans.png', '第20题官方参考作图：过铅笔盒重心作竖直向下重力示意图并标出G=2N', 290);
  setImg('phy9b_hy_ym1_25_q21',     'assets/exams/phy9b-hy-ym1-2025/q21.png',     '第21题图：电动平衡车实景图', 165);
  setImg('phy9b_hy_ym1_25_q21_ans', 'assets/exams/phy9b-hy-ym1-2025/q21_ans.png', '第21题官方参考作图：电池组与总开关S₁在干路，指示灯L与“S₂串联电动机M”支路并联电路图', 340);
  setImg('phy9b_hy_ym1_25_q22',     'assets/exams/phy9b-hy-ym1-2025/q22.png',     '第22题图：被誉为“历山飞虹”的济南千佛山索道缆车实景图', 250);
  setImg('phy9b_hy_ym1_25_q23',     'assets/exams/phy9b-hy-ym1-2025/q23.png',     '第23题图：我国自主研发的四轮长航程极地漫游机器人实景图', 265);
  setImg('phy9b_hy_ym1_25_q24',     'assets/exams/phy9b-hy-ym1-2025/q24.png',     '第24题图：图甲体重秤实景、图乙压敏电阻R与R₀串联电路、图丙压敏电阻R-F关系图像', 680);
  setImg('phy9b_hy_ym1_25_q25',     'assets/exams/phy9b-hy-ym1-2025/q25.png',     '第25题图：图甲太阳光测凸透镜焦距刻度尺读数（50.0～60.0cm）与图乙简易照相机纸筒A、B结构图', 580);
  setImg('phy9b_hy_ym1_25_q26',     'assets/exams/phy9b-hy-ym1-2025/q26.png',     '第26题图：图甲天平右偏指针、图乙砝码游码示数（62g）、图丙A/B/C烧杯标记补水测体积步骤图', 680);
  setImg('phy9b_hy_ym1_25_q27',     'assets/exams/phy9b-hy-ym1-2025/q27.png',     '第27题图：探究杠杆平衡条件（图甲/乙/丙）、L₁-F₁反比例关系图像（图丁）与杠杆机械效率（图戊）五联图', 700);

  // === #277 2025年4月济南市历下区九年级物理二模真题卷（22幅1:1纯白超清原卷图及官方作图参考答案） ===
  setImg('phy9b_lx_ym2_25_q3',      'assets/exams/phy9b-lx-ym2-2025/q3.png',      '第3题图：汉代孔明灯升空示意图', 160);
  setImg('phy9b_lx_ym2_25_q6',      'assets/exams/phy9b-lx-ym2-2025/q6.png',      '第6题图：甲扬声器烛焰、乙真空罩闹钟、丙音叉乒乓球、丁纸板拨齿轮四幅声现象实验图', 640);
  setImg('phy9b_lx_ym2_25_q7',      'assets/exams/phy9b-lx-ym2-2025/q7.png',      '第7题图：长30cm纸盒、凸透镜与手机投影白墙“历下物理”模型示意图', 300);
  setImg('phy9b_lx_ym2_25_q8',      'assets/exams/phy9b-lx-ym2-2025/q8.png',      '第8题图：《天工开物》失蜡法铸造“鼎”插图', 260);
  setImg('phy9b_lx_ym2_25_q9',      'assets/exams/phy9b-lx-ym2-2025/q9.png',      '第9题图：可乐瓶自制水火箭喷水升空实景图', 160);
  setImg('phy9b_lx_ym2_25_q10',     'assets/exams/phy9b-lx-ym2-2025/q10.png',     '第10题图：装水杯子与乒乓球同高下落反弹实验图', 190);
  setImg('phy9b_lx_ym2_25_q11',     'assets/exams/phy9b-lx-ym2-2025/q11.png',     '第11题图：济南首条无人机外卖配送航线运输货物实景图', 250);
  setImg('phy9b_lx_ym2_25_q12',     'assets/exams/phy9b-lx-ym2-2025/q12.png',     '第12题图：甲测重力质量、乙压强计测液深、丙斜面撞木块、丁伏安法探电流电压四套实验器材图', 660);
  setImg('phy9b_lx_ym2_25_q15',     'assets/exams/phy9b-lx-ym2-2025/q15.png',     '第15题图：含S、S₁、S₂三开关、定值电阻、小灯泡L、滑动变阻器与双电表的实物电路图', 340);
  setImg('phy9b_lx_ym2_25_q16',     'assets/exams/phy9b-lx-ym2-2025/q16.png',     '第16题图：济南南部渗漏带与趵突泉连通器形成示意图及磁悬浮“泉标”文创图', 360);
  setImg('phy9b_lx_ym2_25_q18',     'assets/exams/phy9b-lx-ym2-2025/q18.png',     '第18题图：曲水亭街地面投影灯投射彩色超然楼图案', 190);
  setImg('phy9b_lx_ym2_25_q19',     'assets/exams/phy9b-lx-ym2-2025/q19.png',     '第19题图：非遗课堂用电烙铁在葫芦上烙画情景图', 230);
  setImg('phy9b_lx_ym2_25_q20',     'assets/exams/phy9b-lx-ym2-2025/q20.png',     '第20题图：杂技演员骑独轮车通过斜面原图', 200);
  setImg('phy9b_lx_ym2_25_q20_ans', 'assets/exams/phy9b-lx-ym2-2025/q20_ans.png', '第20题官方参考作图：作用点在接触点、垂直于斜面向下的压力F示意图', 200);
  setImg('phy9b_lx_ym2_25_q21_ans', 'assets/exams/phy9b-lx-ym2-2025/q21_ans.png', '第21题官方参考作图：干路开关S₁与灯L、电动机M、(S₂串R)三支路并联电路图', 260);
  setImg('phy9b_lx_ym2_25_q22',     'assets/exams/phy9b-lx-ym2-2025/q22.png',     '第22题图：济南护城河游船围炉煮茶实景图', 180);
  setImg('phy9b_lx_ym2_25_q23',     'assets/exams/phy9b-lx-ym2-2025/q23.png',     '第23题图：2025年4月北京亦庄人形机器人半程马拉松参赛实景图', 180);
  setImg('phy9b_lx_ym2_25_q24',     'assets/exams/phy9b-lx-ym2-2025/q24.png',     '第24题图：灯泡L与滑动变阻器R串联（含电压表V测L、电流表A、开关S）电路图', 240);
  setImg('phy9b_lx_ym2_25_q25',     'assets/exams/phy9b-lx-ym2-2025/q25.png',     '第25题图：图甲摇绳切割地磁场装置及图乙东西站立(A)与南北站立(B)方位对比图', 620);
  setImg('phy9b_lx_ym2_25_q26',     'assets/exams/phy9b-lx-ym2-2025/q26.png',     '第26题图：图甲拔河人体杠杆模型(O/G/F)、图乙带刻度杠杆装置(0~25cm)及图丙专业拔河后仰图', 680);
  setImg('phy9b_lx_ym2_25_q27',     'assets/exams/phy9b-lx-ym2-2025/q27.png',     '第27题图：电子身高测量仪甲乙电路方案、图丙电阻箱待连实物电路与图丁待改电路图', 700);
  setImg('phy9b_lx_ym2_25_q27_ans', 'assets/exams/phy9b-lx-ym2-2025/q27_ans.png', '第27题官方参考答案：(2)实物补线、(3)U-R平滑上凸曲线、(4)图丁滑变全接恒流线性改进电路', 680);

  // === #278 2025年5月济南市市中区九年级物理二模真题卷（35幅1:1纯白超清原卷配图及双色矢量参考作图） ===
  setImg('phy9b_sz_ym2_25_q2',      'assets/exams/phy9b-sz-ym2-2025/q2.png',      '第2题图：小然把耳朵贴在桌面上听同桌轻刮桌子另一端的声音', 240);
  setImg('phy9b_sz_ym2_25_q4_a',    'assets/exams/phy9b-sz-ym2-2025/q4_a.png',    '第4题选项A：拍打衣物去灰尘', 175);
  setImg('phy9b_sz_ym2_25_q4_b',    'assets/exams/phy9b-sz-ym2-2025/q4_b.png',    '第4题选项B：跳远运动员助跑', 175);
  setImg('phy9b_sz_ym2_25_q4_c',    'assets/exams/phy9b-sz-ym2-2025/q4_c.png',    '第4题选项C：高速公路对车辆限速标志', 175);
  setImg('phy9b_sz_ym2_25_q4_d',    'assets/exams/phy9b-sz-ym2-2025/q4_d.png',    '第4题选项D：柴油机的飞轮', 175);
  setImg('phy9b_sz_ym2_25_q5',      'assets/exams/phy9b-sz-ym2-2025/q5.png',      '第5题图：汉代画像砖“泗水取鼎”定滑轮拉鼎示意图', 250);
  setImg('phy9b_sz_ym2_25_q6',      'assets/exams/phy9b-sz-ym2-2025/q6.png',      '第6题图：自行车结构中的摩擦部位（车把手、刹车闸、车轮轴承、轮胎花纹）', 250);
  setImg('phy9b_sz_ym2_25_q7',      'assets/exams/phy9b-sz-ym2-2025/q7.png',      '第7题图：简易淋浴器混合器与热水吸管装置示意图', 220);
  setImg('phy9b_sz_ym2_25_q7_a',    'assets/exams/phy9b-sz-ym2-2025/q7_a.png',    '第7题选项A：等粗平直T形混合器结构图', 150);
  setImg('phy9b_sz_ym2_25_q7_b',    'assets/exams/phy9b-sz-ym2-2025/q7_b.png',    '第7题选项B：冷水进口上游缩口喷嘴T形混合器结构图', 150);
  setImg('phy9b_sz_ym2_25_q7_c',    'assets/exams/phy9b-sz-ym2-2025/q7_c.png',    '第7题选项C：热水进口下游右向缩口T形混合器结构图', 150);
  setImg('phy9b_sz_ym2_25_q7_d',    'assets/exams/phy9b-sz-ym2-2025/q7_d.png',    '第7题选项D：热水进口下游左向缩口T形混合器结构图', 150);
  setImg('phy9b_sz_ym2_25_q8',      'assets/exams/phy9b-sz-ym2-2025/q8.png',      '第8题图：家庭电路实物布线图（进户线、配电盘、总开关、电灯、开关、插座）', 400);
  setImg('phy9b_sz_ym2_25_q9',      'assets/exams/phy9b-sz-ym2-2025/q9.png',      '第9题图：密度均匀的长方体木块漂浮在水面及水下虚线截切位置示意图', 240);
  setImg('phy9b_sz_ym2_25_q10',     'assets/exams/phy9b-sz-ym2-2025/q10.png',     '第10题图：测量托盘所受压力的甲、乙两种电压表改装电路设计方案', 520);
  setImg('phy9b_sz_ym2_25_q13',     'assets/exams/phy9b-sz-ym2-2025/q13.png',     '第13题图：压缩空气储能并网发电工作原理流程图', 430);
  setImg('phy9b_sz_ym2_25_q14_a',   'assets/exams/phy9b-sz-ym2-2025/q14_a.png',   '第14题选项A：配戴近视镜矫正视力与凹透镜矫正近视光路图', 310);
  setImg('phy9b_sz_ym2_25_q14_b',   'assets/exams/phy9b-sz-ym2-2025/q14_b.png',   '第14题选项B：水清见底观游鱼与空气斜射入水折射光路图', 310);
  setImg('phy9b_sz_ym2_25_q14_c',   'assets/exams/phy9b-sz-ym2-2025/q14_c.png',   '第14题选项C：桥及其倒影与水面反射平面镜成像光路图', 310);
  setImg('phy9b_sz_ym2_25_q14_d',   'assets/exams/phy9b-sz-ym2-2025/q14_d.png',   '第14题选项D：树荫下圆形光斑与小孔成像直线传播光路图', 310);
  setImg('phy9b_sz_ym2_25_q15',     'assets/exams/phy9b-sz-ym2-2025/q15.png',     '第15题图：初中物理四大实验（平面镜成像、阻力影响运动、液体压强、焦耳定律）', 680);
  setImg('phy9b_sz_ym2_25_q16',     'assets/exams/phy9b-sz-ym2-2025/q16.png',     '第16题图：摩擦贴在玻璃上的静电窗花实景图', 200);
  setImg('phy9b_sz_ym2_25_q17',     'assets/exams/phy9b-sz-ym2-2025/q17.png',     '第17题图：“太阳风”高速带电粒子流在地球地磁场中偏转示意图', 280);
  setImg('phy9b_sz_ym2_25_q18',     'assets/exams/phy9b-sz-ym2-2025/q18.png',     '第18题图：零碳光伏智慧座椅实景图与蓄电池容量12V 55A·h等产品参数表', 440);
  setImg('phy9b_sz_ym2_25_q19',     'assets/exams/phy9b-sz-ym2-2025/q19.png',     '第19题图：图甲乒乓球发球机与图乙a、b、c三球同高度同初速抛出运动轨迹图', 520);
  setImg('phy9b_sz_ym2_25_q20_ans', 'assets/exams/phy9b-sz-ym2-2025/q20_ans.png', '第20题参考作图：安全锤取用报警电路图（S与R串联在干路，S₁与电铃并联）', 500);
  setImg('phy9b_sz_ym2_25_q21',     'assets/exams/phy9b-sz-ym2-2025/q21.png',     '第21题图：小宇玩蹦蹦杆挤压弹簧情景原图', 150);
  setImg('phy9b_sz_ym2_25_q21_ans', 'assets/exams/phy9b-sz-ym2-2025/q21_ans.png', '第21题参考作图：小宇重心O处竖直向下的重力示意图（G=300N）', 260);
  setImg('phy9b_sz_ym2_25_q22',     'assets/exams/phy9b-sz-ym2-2025/q22.png',     '第22题图：济南黄河齐鲁大桥网状系杆拱桥实景图', 260);
  setImg('phy9b_sz_ym2_25_q23',     'assets/exams/phy9b-sz-ym2-2025/q23.png',     '第23题图：我国第五代战斗机“歼-20”飞行实景图', 260);
  setImg('phy9b_sz_ym2_25_q24',     'assets/exams/phy9b-sz-ym2-2025/q24.png',     '第24题图：图甲粮食烘干机控制与受控原理电路及图乙热敏电阻Rx随温度变化图像', 620);
  setImg('phy9b_sz_ym2_25_q25_ans', 'assets/exams/phy9b-sz-ym2-2025/q25_ans.png', '第25(2)题参考作图：盐水温度随加热时间变化标准描点曲线（6~8min恒定99.8℃）', 520);
  setImg('phy9b_sz_ym2_25_q26',     'assets/exams/phy9b-sz-ym2-2025/q26.png',     '第26题图：图甲花馍模具、图乙满沙称重360.8g、图丙剩余称重344.8g、图丁量筒10mL', 680);
  setImg('phy9b_sz_ym2_25_q27',     'assets/exams/phy9b-sz-ym2-2025/q27.png',     '第27题图：图甲探究电流与电压电阻关系实物电路、图乙电压表2.4V表盘、图丙小丽U-I图像', 680);
  setImg('phy9b_sz_ym2_25_q27_ans', 'assets/exams/phy9b-sz-ym2-2025/q27_ans.png', '第27(1)题参考改错图：在A(0.6)—R右导线上打“×”，改将R右接至变阻器D（或C/V“-”）', 520);

  // === #279 2025年5月济南市高新区九年级物理二模真题卷（26幅1:1纯白全彩原卷图及官方标准作图答案） ===
  setImg('phy9b_gx_ym2_25_q2',      'assets/exams/phy9b-gx-ym2-2025/q2.png',      '第2题图：人类对磁的认识历程与电磁转换知识梳理框图', 660);
  setImg('phy9b_gx_ym2_25_q3',      'assets/exams/phy9b-gx-ym2-2025/q3.png',      '第3题图：声现象四图（甲声波波形、乙公路隔音屏障、丙音叉弹起小球、丁汽车倒车雷达）', 580);
  setImg('phy9b_gx_ym2_25_q5',      'assets/exams/phy9b-gx-ym2-2025/q5.png',      '第5题图：居民楼水塔液面与各楼层水龙头d、c、b、a竖直距离示意图（10m与四段3m）', 240);
  setImg('phy9b_gx_ym2_25_q6',      'assets/exams/phy9b-gx-ym2-2025/q6.png',      '第6题图：“祝融号”火星车集热窗A、B实景图', 220);
  setImg('phy9b_gx_ym2_25_q7',      'assets/exams/phy9b-gx-ym2-2025/q7.png',      '第7题图：手握“静电消除器”释放静电实景图', 210);
  setImg('phy9b_gx_ym2_25_q8',      'assets/exams/phy9b-gx-ym2-2025/q8.png',      '第8题图：新能源电动汽车充电站充电桩实景图', 250);
  setImg('phy9b_gx_ym2_25_q9',      'assets/exams/phy9b-gx-ym2-2025/q9.png',      '第9题图：图甲燃气泄漏检测串联电路与图乙气敏电阻R随燃气浓度β变化图线', 420);
  setImg('phy9b_gx_ym2_25_q10',     'assets/exams/phy9b-gx-ym2-2025/q10.png',     '第10题图：“一漂一沉”测量碗的密度实验步骤甲(V₁)、乙(V₂)、丙(V₃)示意图', 640);
  setImg('phy9b_gx_ym2_25_q12',     'assets/exams/phy9b-gx-ym2-2025/q12.png',     '第12题图：小球静止下落到竖直放置的轻弹簧上并压缩弹簧过程示意图', 190);
  setImg('phy9b_gx_ym2_25_q13',     'assets/exams/phy9b-gx-ym2-2025/q13.png',     '第13题图：物理知识生活应用四图（甲自动旋转手机、乙赛车、丙行李箱A与小包B、丁电视遥控器）', 660);
  setImg('phy9b_gx_ym2_25_q14',     'assets/exams/phy9b-gx-ym2-2025/q14.png',     '第14题图：鲁班轴柔性抓手实物图-1与简化结构模型图-2（大臂、小臂、抓手及A/B/C位置）', 480);
  setImg('phy9b_gx_ym2_25_q15',     'assets/exams/phy9b-gx-ym2-2025/q15.png',     '第15题图：图甲水平抛出小球弹跳轨迹①②③与图乙M点(320J)、N点(500J)动能和重力势能扇形图', 600);
  setImg('phy9b_gx_ym2_25_q16',     'assets/exams/phy9b-gx-ym2-2025/q16.png',     '第16题图：雪龙2号极地考察船与船头底部破冰艏局部放大图', 480);
  setImg('phy9b_gx_ym2_25_q17',     'assets/exams/phy9b-gx-ym2-2025/q17.png',     '第17题图：科技小组自制简易气体温度计装置示意图（标尺、烧瓶A、细管B、水柱h、水槽C）', 180);
  setImg('phy9b_gx_ym2_25_q18',     'assets/exams/phy9b-gx-ym2-2025/q18.png',     '第18题图：古代航海定向水罗盘实物图', 300);
  setImg('phy9b_gx_ym2_25_q19',     'assets/exams/phy9b-gx-ym2-2025/q19.png',     '第19题图：我国首个多技术路线锂电池储能站——宝塘储能站航拍实景图', 300);
  setImg('phy9b_gx_ym2_25_q20',     'assets/exams/phy9b-gx-ym2-2025/q20.png',     '第20题图：图甲北京冬奥会运动员沿赛道上滑情景与图乙以O点为作用点的受力作图原图', 460);
  setImg('phy9b_gx_ym2_25_q20_ans', 'assets/exams/phy9b-gx-ym2-2025/q20_ans.png', '第20题官方标准答案图：以O点为作用点，竖直向下画重力G、沿斜面向下画摩擦力f', 230);
  setImg('phy9b_gx_ym2_25_q21_ans', 'assets/exams/phy9b-gx-ym2-2025/q21_ans.png', '第21题官方标准电路图：电源、灯泡L、开关S₂与电铃串联，开关S₁并联在电铃两端', 230);
  setImg('phy9b_gx_ym2_25_q22',     'assets/exams/phy9b-gx-ym2-2025/q22.png',     '第22题图：“88W超级快充”手机充电器实景图', 240);
  setImg('phy9b_gx_ym2_25_q23',     'assets/exams/phy9b-gx-ym2-2025/q23.png',     '第23题图：中国最新研发的四轮无人超级拖拉机实景图', 280);
  setImg('phy9b_gx_ym2_25_q24',     'assets/exams/phy9b-gx-ym2-2025/q24.png',     '第24题图：智能足浴盆实物图及其加热部分简化等效电路图（S、R₁、R₂、220V）', 300);
  setImg('phy9b_gx_ym2_25_q25',     'assets/exams/phy9b-gx-ym2-2025/q25.png',     '第25题图：自制手机投影仪纸盒设计图1/图2及利用太阳光测量凸透镜焦距A/B/C三种方法对比图', 580);
  setImg('phy9b_gx_ym2_25_q26',     'assets/exams/phy9b-gx-ym2-2025/q26.png',     '第26题图：探究杠杆平衡条件实验图甲、乙、丙及铅笔芯折断移位探究图丁', 720);
  setImg('phy9b_gx_ym2_25_q27',     'assets/exams/phy9b-gx-ym2-2025/q27.png',     '第27题图：伏安法测小灯泡电阻未连完整实物图甲、0.3A电流表盘图乙及电阻箱等效替代法测发光二极管额定功率电路图丙', 740);
  setImg('phy9b_gx_ym2_25_q27_ans', 'assets/exams/phy9b-gx-ym2-2025/q27_ans.png', '第27(1)题官方标准实物电路连线答案：红线标示电流表“-”接灯泡右端、电压表“-”接灯泡左端', 340);

  // === #280 2026年1月济南市历城区七年级上学期期末英语真题（4幅1:1纯白超清原卷配图） ===
  setImg('eng7a_lc_fin_26_read_b',        'assets/exams/eng7a-lc-fin-2026/read_b_family_day_out.png', '阅读理解B篇配图：Family Day Out 家庭出游行程环图', 540);
  setImg('eng7a_lc_fin_26_read_c',        'assets/exams/eng7a-lc-fin-2026/read_c_cactus.png',         '阅读理解C篇配图：沙漠仙人掌（spine、stem、cactuses）', 220);
  setImg('eng7a_lc_fin_26_read_d',        'assets/exams/eng7a-lc-fin-2026/read_d_cave_school.png',    '阅读理解D篇配图：贵州洞穴学校（Cave School）', 240);
  setImg('eng7a_lc_fin_26_writing_table', 'assets/exams/eng7a-lc-fin-2026/writing_table.png',         '写作配图：运动与美食节（Sports & Food）提示表格', 380);

  // ===== 2025年3月济南市历下区九年级物理一模真题卷（43幅：41幅原卷1:1超清图/纯净重绘 + 2幅双色矢量作图答案）=====
  setImg('phy9b_lx_ym1_25_q1_a',    'assets/exams/phy9b-lx-ym1-2025/q1_a.png',    '第1题选项A：墙上的竹影', 175);
  setImg('phy9b_lx_ym1_25_q1_b',    'assets/exams/phy9b-lx-ym1-2025/q1_b.png',    '第1题选项B：水底灯光秀', 175);
  setImg('phy9b_lx_ym1_25_q1_c',    'assets/exams/phy9b-lx-ym1-2025/q1_c.png',    '第1题选项C：镜中小花的像', 175);
  setImg('phy9b_lx_ym1_25_q1_d',    'assets/exams/phy9b-lx-ym1-2025/q1_d.png',    '第1题选项D：放大镜下的叶脉', 175);
  setImg('phy9b_lx_ym1_25_q2',      'assets/exams/phy9b-lx-ym1-2025/q2.png',      '第2题图：济南大明湖景区“湖畔雨荷”巨型花灯实景图', 220);
  setImg('phy9b_lx_ym1_25_q6_a',    'assets/exams/phy9b-lx-ym1-2025/q6_a.png',    '第6题选项A：哪吒木偶双脚站立后仰动作', 145);
  setImg('phy9b_lx_ym1_25_q6_b',    'assets/exams/phy9b-lx-ym1-2025/q6_b.png',    '第6题选项B：哪吒木偶单脚直立武术动作', 145);
  setImg('phy9b_lx_ym1_25_q6_c',    'assets/exams/phy9b-lx-ym1-2025/q6_c.png',    '第6题选项C：哪吒木偶单脚尖着地且头身水平悬空动作', 165);
  setImg('phy9b_lx_ym1_25_q6_d',    'assets/exams/phy9b-lx-ym1-2025/q6_d.png',    '第6题选项D：哪吒木偶单脚直立伸臂动作', 145);
  setImg('phy9b_lx_ym1_25_q7',      'assets/exams/phy9b-lx-ym1-2025/q7.png',      '第7题图：筷子穿入土豆向下运动撞击桌面示意图', 180);
  setImg('phy9b_lx_ym1_25_q7_a',    'assets/exams/phy9b-lx-ym1-2025/q7_a.png',    '第7题选项A：土豆飞出筷子上方', 110);
  setImg('phy9b_lx_ym1_25_q7_b',    'assets/exams/phy9b-lx-ym1-2025/q7_b.png',    '第7题选项B：土豆移至筷子顶端', 110);
  setImg('phy9b_lx_ym1_25_q7_c',    'assets/exams/phy9b-lx-ym1-2025/q7_c.png',    '第7题选项C：土豆仍停在筷子偏上方原处', 110);
  setImg('phy9b_lx_ym1_25_q7_d',    'assets/exams/phy9b-lx-ym1-2025/q7_d.png',    '第7题选项D：土豆沿筷子向下滑移至中下部', 110);
  setImg('phy9b_lx_ym1_25_q8_a',    'assets/exams/phy9b-lx-ym1-2025/q8_a.png',    '第8题选项A：筷子', 175);
  setImg('phy9b_lx_ym1_25_q8_b',    'assets/exams/phy9b-lx-ym1-2025/q8_b.png',    '第8题选项B：核桃钳', 175);
  setImg('phy9b_lx_ym1_25_q8_c',    'assets/exams/phy9b-lx-ym1-2025/q8_c.png',    '第8题选项C：托盘天平', 175);
  setImg('phy9b_lx_ym1_25_q8_d',    'assets/exams/phy9b-lx-ym1-2025/q8_d.png',    '第8题选项D：雨刮器', 175);
  setImg('phy9b_lx_ym1_25_q9',      'assets/exams/phy9b-lx-ym1-2025/q9.png',      '第9题图：科技馆最速降线装置实景图甲与直轨道M、弧形轨道N示意图乙', 520);
  setImg('phy9b_lx_ym1_25_q10',     'assets/exams/phy9b-lx-ym1-2025/q10.png',     '第10题图：地球实验室托里拆利实验(760mm)与溢水杯浮力实验现象图', 250);
  setImg('phy9b_lx_ym1_25_q10_a',   'assets/exams/phy9b-lx-ym1-2025/q10_a.png',   '第10题选项A：水银满管、木块上浮变浅且溢水减少', 180);
  setImg('phy9b_lx_ym1_25_q10_b',   'assets/exams/phy9b-lx-ym1-2025/q10_b.png',   '第10题选项B：水银柱变矮、木块上浮变浅且溢水减少', 180);
  setImg('phy9b_lx_ym1_25_q10_c',   'assets/exams/phy9b-lx-ym1-2025/q10_c.png',   '第10题选项C：水银充满整管、木块浸深与溢水量均不变', 180);
  setImg('phy9b_lx_ym1_25_q10_d',   'assets/exams/phy9b-lx-ym1-2025/q10_d.png',   '第10题选项D：水银柱变矮且木块沉底', 180);
  setImg('phy9b_lx_ym1_25_q11',     'assets/exams/phy9b-lx-ym1-2025/q11.png',     '第11题图：甲凸透镜会聚偏折、乙斜平行光折射、丙2F等大实像、丁凹透镜矫正近视四幅光路图', 680);
  setImg('phy9b_lx_ym1_25_q12',     'assets/exams/phy9b-lx-ym1-2025/q12.png',     '第12题图：甲舞蹈房平面镜、乙注射器推药、丙蹬地玩滑板、丁带轮旅行箱四幅生活物理图', 680);
  setImg('phy9b_lx_ym1_25_q13',     'assets/exams/phy9b-lx-ym1-2025/q13.png',     '第13题图：碳纤维车架与液压刹车自行车实景图', 210);
  setImg('phy9b_lx_ym1_25_q14',     'assets/exams/phy9b-lx-ym1-2025/q14.png',     '第14题图：甲手电筒圆形光斑、乙倒挂弹簧测力计、丙抽拉木板测摩擦、丁斜面小车四幅实验图', 680);
  setImg('phy9b_lx_ym1_25_q15',     'assets/exams/phy9b-lx-ym1-2025/q15.png',     '第15题图：同体积橡胶球与铝球从等高容器正上方静止释放入水示意图', 210);
  setImg('phy9b_lx_ym1_25_q16',     'assets/exams/phy9b-lx-ym1-2025/q16.png',     '第16题图：晋代顾恺之《斫琴图》局部（调弦奏乐）', 310);
  setImg('phy9b_lx_ym1_25_q17',     'assets/exams/phy9b-lx-ym1-2025/q17.png',     '第17题图：警用弓弩及两端滑轮组局部放大示意图', 290);
  setImg('phy9b_lx_ym1_25_q18',     'assets/exams/phy9b-lx-ym1-2025/q18.png',     '第18题图：济南黄河大桥新桥实景图甲与桥塔钢索斜拉结构简化图乙', 540);
  setImg('phy9b_lx_ym1_25_q19',     'assets/exams/phy9b-lx-ym1-2025/q19.png',     '第19题图：能源与能量分类转化知识网络建构图（含待填①②两处）', 660);
  setImg('phy9b_lx_ym1_25_q20',     'assets/exams/phy9b-lx-ym1-2025/q20.png',     '第20题图：光从空气斜射入水中射向倾斜平面镜原图', 270);
  setImg('phy9b_lx_ym1_25_q20_ans', 'assets/exams/phy9b-lx-ym1-2025/q20_ans.png', '第20题参考作图：空气入水折射光线、倾斜平面镜法线与反射光线及反射角r标注', 290);
  setImg('phy9b_lx_ym1_25_q21',     'assets/exams/phy9b-lx-ym1-2025/q21.png',     '第21题图：悬挂铁锁拉近鼻子自由摆动至A点示意图', 280);
  setImg('phy9b_lx_ym1_25_q21_ans', 'assets/exams/phy9b-lx-ym1-2025/q21_ans.png', '第21题参考作图：铁锁摆动至A点时过重心竖直向下的重力示意图(G=1.5N)', 300);
  setImg('phy9b_lx_ym1_25_q22',     'assets/exams/phy9b-lx-ym1-2025/q22.png',     '第22题图：“望舒之辇”载人月球车3D打印实心模型图', 270);
  setImg('phy9b_lx_ym1_25_q23',     'assets/exams/phy9b-lx-ym1-2025/q23.png',     '第23题图：2025年3月济南强降雪除雪车平直路面除雪场景实景图', 270);
  setImg('phy9b_lx_ym1_25_q24',     'assets/exams/phy9b-lx-ym1-2025/q24.png',     '第24题图：潜水艇模型构造图甲（生活舱、水舱、200mL注射器）与水面下12cm悬停图乙', 580);
  setImg('phy9b_lx_ym1_25_q25',     'assets/exams/phy9b-lx-ym1-2025/q25.png',     '第25题图：探究液体内部压强U形管压强计甲乙丙丁实验组与上方液体体积V示意图戊', 700);
  setImg('phy9b_lx_ym1_25_q26',     'assets/exams/phy9b-lx-ym1-2025/q26.png',     '第26题图：金属线甲、未归零天平乙、加5g指针右偏丙、42.6g天平丁、14mL→26mL量筒戊及m-V图像A-D', 700);
  setImg('phy9b_lx_ym1_25_q27',     'assets/exams/phy9b-lx-ym1-2025/q27.png',     '第27题图：探究平面镜成像特点装置图甲与厚玻璃板物距l₁、像距l₂测量图乙', 560);

  // === #281 2025年3月济南市天桥区九年级物理一模真题卷（37幅1:1纯白超清原卷图示与官方参考作图） ===
  setImg('phy9b_tk_ym1_25_q1',      'assets/exams/phy9b-tk-ym1-2025/q1.png',      '第1题图：“好奇号”火星车成功登陆火星实景图', 230);
  setImg('phy9b_tk_ym1_25_q2',      'assets/exams/phy9b-tk-ym1-2025/q2.png',      '第2题图：玻璃杯中钢勺好像在水面处折断的情景', 175);
  setImg('phy9b_tk_ym1_25_q2_a',    'assets/exams/phy9b-tk-ym1-2025/q2_a.png',    '第2题选项A：透过放大镜看到放大的字', 175);
  setImg('phy9b_tk_ym1_25_q2_b',    'assets/exams/phy9b-tk-ym1-2025/q2_b.png',    '第2题选项B：日晷上呈现针的影子', 185);
  setImg('phy9b_tk_ym1_25_q2_c',    'assets/exams/phy9b-tk-ym1-2025/q2_c.png',    '第2题选项C：桥在水中形成的倒影', 175);
  setImg('phy9b_tk_ym1_25_q2_d',    'assets/exams/phy9b-tk-ym1-2025/q2_d.png',    '第2题选项D：罕见的日全食现象', 165);
  setImg('phy9b_tk_ym1_25_q3',      'assets/exams/phy9b-tk-ym1-2025/q3.png',      '第3题图：二十四节气图甲寒露、图乙霜降、图丙大雪、图丁雨水', 620);
  setImg('phy9b_tk_ym1_25_q4',      'assets/exams/phy9b-tk-ym1-2025/q4.png',      '第4题图：声学四实验甲拨动钢尺、乙扬声器旁烛焰、丙真空罩抽气、丁敲击音叉弹乒乓球', 620);
  setImg('phy9b_tk_ym1_25_q5_a',    'assets/exams/phy9b-tk-ym1-2025/q5_a.png',    '第5题选项A：闭合电路导体ab在蹄形磁体磁场中切割磁感线接灵敏电流计（电磁感应）', 175);
  setImg('phy9b_tk_ym1_25_q5_b',    'assets/exams/phy9b-tk-ym1-2025/q5_b.png',    '第5题选项B：含电源、开关与滑动变阻器的通电导体在磁场中受力运动装置', 180);
  setImg('phy9b_tk_ym1_25_q5_c',    'assets/exams/phy9b-tk-ym1-2025/q5_c.png',    '第5题选项C：含电源、电流表、滑动变阻器与通电螺线管的电磁铁磁性实验电路', 165);
  setImg('phy9b_tk_ym1_25_q5_d',    'assets/exams/phy9b-tk-ym1-2025/q5_d.png',    '第5题选项D：奥斯特实验（通电直导线下方小磁针发生偏转）', 165);
  setImg('phy9b_tk_ym1_25_q6_a',    'assets/exams/phy9b-tk-ym1-2025/q6_a.png',    '第6题选项A：核桃夹（省力杠杆）', 180);
  setImg('phy9b_tk_ym1_25_q6_b',    'assets/exams/phy9b-tk-ym1-2025/q6_b.png',    '第6题选项B：开瓶器（省力杠杆）', 165);
  setImg('phy9b_tk_ym1_25_q6_c',    'assets/exams/phy9b-tk-ym1-2025/q6_c.png',    '第6题选项C：托盘天平（等臂杠杆）', 180);
  setImg('phy9b_tk_ym1_25_q6_d',    'assets/exams/phy9b-tk-ym1-2025/q6_d.png',    '第6题选项D：筷子（费力杠杆，省距离）', 175);
  setImg('phy9b_tk_ym1_25_q7',      'assets/exams/phy9b-tk-ym1-2025/q7.png',      '第7题图：捷龙三号运载火箭海上发射微厘空间01组卫星升空实景图', 260);
  setImg('phy9b_tk_ym1_25_q8',      'assets/exams/phy9b-tk-ym1-2025/q8.png',      '第8题图：蹦床运动员由最高点A竖直下落经床面B至最低点C示意图', 210);
  setImg('phy9b_tk_ym1_25_q9',      'assets/exams/phy9b-tk-ym1-2025/q9.png',      '第9题图：探究电流与电压关系实验电路逐步改进图甲、乙、丙', 540);
  setImg('phy9b_tk_ym1_25_q10',     'assets/exams/phy9b-tk-ym1-2025/q10.png',     '第10题图：图甲穿戴式智能体温计实景及图乙含热敏电阻R₁和保护电阻R₂的工作原理电路', 400);
  setImg('phy9b_tk_ym1_25_q12',     'assets/exams/phy9b-tk-ym1-2025/q12.png',     '第12题图：《齐民要术》古代蒸煮大豆酿醋工序插图', 230);
  setImg('phy9b_tk_ym1_25_q13',     'assets/exams/phy9b-tk-ym1-2025/q13.png',     '第13题图：甲测平均速度、乙托盘天平、丙测滑动摩擦力、丁U形管压强计四大实验图', 640);
  setImg('phy9b_tk_ym1_25_q14',     'assets/exams/phy9b-tk-ym1-2025/q14.png',     '第14题图：小区自动控制闸模拟电路（栏杆AOB、铁柱、电磁铁线圈、绿灯L、滑片P、开关S）', 310);
  setImg('phy9b_tk_ym1_25_q15',     'assets/exams/phy9b-tk-ym1-2025/q15.png',     '第15题图：无线电能传输磁悬浮玫瑰灯实景图', 180);
  setImg('phy9b_tk_ym1_25_q17',     'assets/exams/phy9b-tk-ym1-2025/q17.png',     '第17题图：电动汽车充电桩充电情景图', 230);
  setImg('phy9b_tk_ym1_25_q18',     'assets/exams/phy9b-tk-ym1-2025/q18.png',     '第18题图：三脚插头结构图（标注较长插脚①及插脚②、③）', 165);
  setImg('phy9b_tk_ym1_25_q20',     'assets/exams/phy9b-tk-ym1-2025/q20.png',     '第20题图：正在水平向右运动的冰壶（标有速度v及重心O）', 220);
  setImg('phy9b_tk_ym1_25_q20_ans', 'assets/exams/phy9b-tk-ym1-2025/q20_ans.png', '第20题官方参考作图：从冰壶重心O竖直向下画带箭头实线段并标注G', 220);
  setImg('phy9b_tk_ym1_25_q21',     'assets/exams/phy9b-tk-ym1-2025/q21.png',     '第21题图：暖风型浴霸外观图及含220V电源虚线答题框', 460);
  setImg('phy9b_tk_ym1_25_q21_ans', 'assets/exams/phy9b-tk-ym1-2025/q21_ans.png', '第21题官方参考作图：电动机M与发热电阻R₁—S₂支路并联、干路接220V电源与总开关S₁（含T形节点）', 280);
  setImg('phy9b_tk_ym1_25_q22',     'assets/exams/phy9b-tk-ym1-2025/q22.png',     '第22题图：白钢（高速钢）水龙头实景图', 180);
  setImg('phy9b_tk_ym1_25_q23',     'assets/exams/phy9b-tk-ym1-2025/q23.png',     '第23题图：新型无烟电烧烤炉实景图', 230);
  setImg('phy9b_tk_ym1_25_q24',     'assets/exams/phy9b-tk-ym1-2025/q24.png',     '第24题图：图甲超声波加湿器、图乙简化监测电路图及图丙湿敏电阻R随湿度RH变化图像', 620);
  setImg('phy9b_tk_ym1_25_q25',     'assets/exams/phy9b-tk-ym1-2025/q25.png',     '第25题图：探究平面镜成像特点甲、乙、丙装置图及图丁铅笔尖贴镀膜玻璃板左右面成像对比图', 520);
  setImg('phy9b_tk_ym1_25_q26',     'assets/exams/phy9b-tk-ym1-2025/q26.png',     '第26题图：图甲测小灯泡电阻待补连电路、图乙0~0.6A电流表（0.26A）及图丙定值电阻a与灯泡b的I-U图像', 640);
  setImg('phy9b_tk_ym1_25_q26_ans', 'assets/exams/phy9b-tk-ym1-2025/q26_ans.png', '第26题(1)官方参考连线图：用导线将开关右接线柱连接至滑动变阻器右下接线柱B', 300);
  setImg('phy9b_tk_ym1_25_q27',     'assets/exams/phy9b-tk-ym1-2025/q27.png',     '第27题图：含弹簧、量角器（仰角θ）与高度可调铁架台的小球弹射器装置图', 185);

  // === #282 2025年4月济南市历城区九年级物理一模真题卷（25幅1:1纯白超清原卷配图及官方标准作图参考答案） ===
  setImg('phy9b_lc_ym1_25_q2',      'assets/exams/phy9b-lc-ym1-2025/q2.png',      '第2题图：中国古代闭管气鸣乐器埙（xūn）实物图', 150);
  setImg('phy9b_lc_ym1_25_q3',      'assets/exams/phy9b-lc-ym1-2025/q3.png',      '第3题图：图1抽作业本甲乙、图2合页滴润滑油、图3纸巾拧杯盖、图4涂镁粉引体向上四幅摩擦实例图', 680);
  setImg('phy9b_lc_ym1_25_q5',      'assets/exams/phy9b-lc-ym1-2025/q5.png',      '第5题图：两只完全相同的碗A漂浮水面与碗B沉入水底对比图', 220);
  setImg('phy9b_lc_ym1_25_q6',      'assets/exams/phy9b-lc-ym1-2025/q6.png',      '第6题图：支持20W反向充电手机给另一部手机充电示意图', 190);
  setImg('phy9b_lc_ym1_25_q8',      'assets/exams/phy9b-lc-ym1-2025/q8.png',      '第8题图：图1多插头久插、图2破损充电线、图3湿巾擦电视、图4手指触金属笔尾测电笔四幅安全用电图', 680);
  setImg('phy9b_lc_ym1_25_q10',     'assets/exams/phy9b-lc-ym1-2025/q10.png',     '第10题图：含干路开关S₁与电流表A、L₂支路开关S₂及测电源电压表V的并联实物电路图', 320);
  setImg('phy9b_lc_ym1_25_q11',     'assets/exams/phy9b-lc-ym1-2025/q11.png',     '第11题图：普通500mL瓶装水与家用电热水壶并排实景图', 200);
  setImg('phy9b_lc_ym1_25_q13',     'assets/exams/phy9b-lc-ym1-2025/q13.png',     '第13题图：甲焦耳定律5Ω/10Ω、乙压强计、丙凸透镜光路、丁二力平衡小车四幅实验装置图', 680);
  setImg('phy9b_lc_ym1_25_q14',     'assets/exams/phy9b-lc-ym1-2025/q14.png',     '第14题图：具备自动吸尘与蓝牙操控功能的扫地机器人实物图', 230);
  setImg('phy9b_lc_ym1_25_q15',     'assets/exams/phy9b-lc-ym1-2025/q15.png',     '第15题图：坐位体前屈滑块M导轨示意图及A、B、C、D四种电表测量电路设计方案', 720);
  setImg('phy9b_lc_ym1_25_q16',     'assets/exams/phy9b-lc-ym1-2025/q16.png',     '第16题图：济南华山湖景区野鸭降落水面滑行与起飞激起水花实景图', 200);
  setImg('phy9b_lc_ym1_25_q17',     'assets/exams/phy9b-lc-ym1-2025/q17.png',     '第17题图：打桩机重锤自由下落撞击桩柱实景图', 175);
  setImg('phy9b_lc_ym1_25_q19',     'assets/exams/phy9b-lc-ym1-2025/q19.png',     '第19题图：图甲神舟飞船与核心舱对接图及图乙通电螺线管与永磁体对接缓冲装置简图', 380);
  setImg('phy9b_lc_ym1_25_q20',     'assets/exams/phy9b-lc-ym1-2025/q20.png',     '第20题图：投石器将重0.2N的小球A抛出瞬间受力作图原图', 260);
  setImg('phy9b_lc_ym1_25_q20_ans', 'assets/exams/phy9b-lc-ym1-2025/q20_ans.png', '第20题官方参考作图：以小球A球心为作用点竖直向下画重力示意图并标G=0.2N', 280);
  setImg('phy9b_lc_ym1_25_q21',     'assets/exams/phy9b-lc-ym1-2025/q21.png',     '第21题图：带照明灯的装修电钻实景图及含电池符号的电路设计方框', 540);
  setImg('phy9b_lc_ym1_25_q21_ans', 'assets/exams/phy9b-lc-ym1-2025/q21_ans.png', '第21题官方参考作图：干路电源与总开关S₁，支路电动机M与“照明灯串联S₂”并联电路图', 280);
  setImg('phy9b_lc_ym1_25_q22',     'assets/exams/phy9b-lc-ym1-2025/q22.png',     '第22题图：用60℃热水加热袋装牛奶实景图', 210);
  setImg('phy9b_lc_ym1_25_q23',     'assets/exams/phy9b-lc-ym1-2025/q23.png',     '第23题图：载人登月科研基地榫卯结构“月壤砖”样品实物图', 210);
  setImg('phy9b_lc_ym1_25_q24',     'assets/exams/phy9b-lc-ym1-2025/q24.png',     '第24题图：新能源汽车“车速提醒功能”串联简化电路图甲与Rv-v线性关系图像图乙', 580);
  setImg('phy9b_lc_ym1_25_q25',     'assets/exams/phy9b-lc-ym1-2025/q25.png',     '第25题图：甲凸透镜看字、乙光具座未燃蜡烛、丙照相机A/B镜头状态及丁光屏像1与镜面像2/像3四联图', 680);
  setImg('phy9b_lc_ym1_25_q26',     'assets/exams/phy9b-lc-ym1-2025/q26.png',     '第26题图：图甲水沸腾加热装置、图乙(a)/(b)水中气泡情形及空白坐标网格纸', 640);
  setImg('phy9b_lc_ym1_25_q26_ans', 'assets/exams/phy9b-lc-ym1-2025/q26_ans.png', '第26(3)题官方参考作图：水沸腾前后温度随时间变化标准坐标轴、刻度与描点曲线', 310);
  setImg('phy9b_lc_ym1_25_q27',     'assets/exams/phy9b-lc-ym1-2025/q27.png',     '第27题图：图甲探究电流与电阻实物电路、图乙I-R反比例曲线、图丙无变阻器电路及图丁含内阻r电路四联图', 660);
  setImg('phy9b_lc_ym1_25_q27_ans', 'assets/exams/phy9b-lc-ym1-2025/q27_ans.png', '第27(1)题官方参考作图：开关右端连滑变右上或左上、电压表“3”接线柱连定值电阻右端的双解实物连线图', 680);

  // === #283 2025年3月济南市高新区九年级物理一模真题卷（33幅1:1纯白超清原卷配图及双色矢量参考作图） ===
  setImg('phy9b_gx_ym1_25_q2',      'assets/exams/phy9b-gx-ym1-2025/q2.png',      '第2题图：唐代张萱《捣练图》仕女用熨斗熨烫布匹（甲、乙）', 420);
  setImg('phy9b_gx_ym1_25_q3',      'assets/exams/phy9b-gx-ym1-2025/q3.png',      '第3题图：家庭电路五处开关（1～5）设计示意图', 480);
  setImg('phy9b_gx_ym1_25_q5_a',    'assets/exams/phy9b-gx-ym1-2025/q5_a.png',    '第5题选项A：足球在草地和水泥地面弹起高度依次递减轨迹', 175);
  setImg('phy9b_gx_ym1_25_q5_b',    'assets/exams/phy9b-gx-ym1-2025/q5_b.png',    '第5题选项B：足球在草地和水泥地面弹起后两次高度相等轨迹', 175);
  setImg('phy9b_gx_ym1_25_q5_c',    'assets/exams/phy9b-gx-ym1-2025/q5_c.png',    '第5题选项C：足球在草地和水泥地面弹起三次高度均相等轨迹', 175);
  setImg('phy9b_gx_ym1_25_q5_d',    'assets/exams/phy9b-gx-ym1-2025/q5_d.png',    '第5题选项D：足球在水泥地面弹起高度高于初始高度轨迹', 175);
  setImg('phy9b_gx_ym1_25_q6',      'assets/exams/phy9b-gx-ym1-2025/q6.png',      '第6题图：国家级非物质文化遗产“打铁花”实景图', 240);
  setImg('phy9b_gx_ym1_25_q7',      'assets/exams/phy9b-gx-ym1-2025/q7.png',      '第7题图：定值电阻R₁（细、43圈）与R₂（粗、33圈）内部结构图', 280);
  setImg('phy9b_gx_ym1_25_q8_a',    'assets/exams/phy9b-gx-ym1-2025/q8_a.png',    '第8题选项A：低头族受力示意图（G竖直向下，F沿颈后斜向下）', 165);
  setImg('phy9b_gx_ym1_25_q8_b',    'assets/exams/phy9b-gx-ym1-2025/q8_b.png',    '第8题选项B：低头族受力示意图（G竖直向上，F沿颈后斜向上）', 165);
  setImg('phy9b_gx_ym1_25_q8_c',    'assets/exams/phy9b-gx-ym1-2025/q8_c.png',    '第8题选项C：低头族受力示意图（G竖直向上，F沿颈后斜向下）', 165);
  setImg('phy9b_gx_ym1_25_q8_d',    'assets/exams/phy9b-gx-ym1-2025/q8_d.png',    '第8题选项D：低头族受力示意图（G竖直向下，F沿颈后斜向上）', 165);
  setImg('phy9b_gx_ym1_25_q10',     'assets/exams/phy9b-gx-ym1-2025/q10.png',     '第10题图：“明”牌电热眼罩旋转调温开关外观说明图', 190);
  setImg('phy9b_gx_ym1_25_q10_a',   'assets/exams/phy9b-gx-ym1-2025/q10_a.png',   '第10题选项A：AB为电阻、BC为导线旋转调温电路', 210);
  setImg('phy9b_gx_ym1_25_q10_b',   'assets/exams/phy9b-gx-ym1-2025/q10_b.png',   '第10题选项B：AB与BC均为电阻、顺时针增阻旋转调温电路', 190);
  setImg('phy9b_gx_ym1_25_q10_c',   'assets/exams/phy9b-gx-ym1-2025/q10_c.png',   '第10题选项C：AB与BC均为电阻、顺时针减阻防短路旋转调温电路', 200);
  setImg('phy9b_gx_ym1_25_q10_d',   'assets/exams/phy9b-gx-ym1-2025/q10_d.png',   '第10题选项D：A与O直连导线无法断开的旋转调温电路', 205);
  setImg('phy9b_gx_ym1_25_q11',     'assets/exams/phy9b-gx-ym1-2025/q11.png',     '第11题图：白鹭在水中漫步形成白色倒影与黑色影子实景图', 220);
  setImg('phy9b_gx_ym1_25_q13',     'assets/exams/phy9b-gx-ym1-2025/q13.png',     '第13题图：教室左右推拉式磁性黑板实景图', 280);
  setImg('phy9b_gx_ym1_25_q14',     'assets/exams/phy9b-gx-ym1-2025/q14.png',     '第14题图：空竹圆轮外侧方形哨口与内部大小不同气腔结构图', 340);
  setImg('phy9b_gx_ym1_25_q15',     'assets/exams/phy9b-gx-ym1-2025/q15.png',     '第15题图：变频空调工作与控制电路原理图甲及热敏电阻R_t-t曲线图乙', 620);
  setImg('phy9b_gx_ym1_25_q16',     'assets/exams/phy9b-gx-ym1-2025/q16.png',     '第16题图：水黾腿压水面形变图甲及水底带光环暗影图乙', 460);
  setImg('phy9b_gx_ym1_25_q17',     'assets/exams/phy9b-gx-ym1-2025/q17.png',     '第17题图：无人机悬挂“剑”形重物撞击高压线除冰实景图', 195);
  setImg('phy9b_gx_ym1_25_q18',     'assets/exams/phy9b-gx-ym1-2025/q18.png',     '第18题图：不同形式的能量相互转化五边形关系图（含节点B与序号①～⑩）', 320);
  setImg('phy9b_gx_ym1_25_q19',     'assets/exams/phy9b-gx-ym1-2025/q19.png',     '第19题图：核裂变（a）与核聚变（b）过程对比示意图', 540);
  setImg('phy9b_gx_ym1_25_q20',     'assets/exams/phy9b-gx-ym1-2025/q20.png',     '第20题图：带电塑料梳子吸引小纸片A离开桌面上升原图', 175);
  setImg('phy9b_gx_ym1_25_q20_ans', 'assets/exams/phy9b-gx-ym1-2025/q20_ans.png', '第20题参考作图：纸片A中心竖直向上吸引力F与竖直向下重力G示意图（F > G）', 380);
  setImg('phy9b_gx_ym1_25_q21_ans', 'assets/exams/phy9b-gx-ym1-2025/q21_ans.png', '第21题参考作图：汽车座椅与安全带插口报警电路图（S₁、R₀在干路，S₂与指示灯L并联）', 460);
  setImg('phy9b_gx_ym1_25_q23',     'assets/exams/phy9b-gx-ym1-2025/q23.png',     '第23题图：潮汐单向发电涨潮进水（甲）、闭闸监测（乙）、退潮放水发电（丙）示意图', 640);
  setImg('phy9b_gx_ym1_25_q24',     'assets/exams/phy9b-gx-ym1-2025/q24.png',     '第24题图：气体中酒精浓度测试仪原理电路图甲与气敏电阻R₁-P曲线图乙', 600);
  setImg('phy9b_gx_ym1_25_q25',     'assets/exams/phy9b-gx-ym1-2025/q25.png',     '第25题图：探究串联电路电压规律实物电路图甲（含电池装反）与电压表3V示数图乙', 580);
  setImg('phy9b_gx_ym1_25_q26',     'assets/exams/phy9b-gx-ym1-2025/q26.png',     '第26题图：测力计挂4个玻璃球图甲与电子秤240.0g上烧杯浸没2球图乙', 300);
  setImg('phy9b_gx_ym1_25_q27',     'assets/exams/phy9b-gx-ym1-2025/q27.png',     '第27题图：探究产生感应电流条件装置图甲与小西、小安“摇绳”发电实践图乙', 580);

  // === #284 2025年4月济南市章丘区九年级物理一模真题卷（28幅1:1纯白全彩原卷图及官方标准作图答案） ===
  setImg('phy9b_zq_ym1_25_q3',      'assets/exams/phy9b-zq-ym1-2025/q3.png',      '第3题图：东营黄河入海口东方白鹳站在平静水中的倒影实景图', 260);
  setImg('phy9b_zq_ym1_25_q4',      'assets/exams/phy9b-zq-ym1-2025/q4.png',      '第4题图：手提哑铃时肱二头肌与桡骨绕肘关节C转动的杠杆示意图', 220);
  setImg('phy9b_zq_ym1_25_q5',      'assets/exams/phy9b-zq-ym1-2025/q5.png',      '第5题图：光滑管内弹簧弹出小球竖直向上经c、b、a点运动示意图', 145);
  setImg('phy9b_zq_ym1_25_q6',      'assets/exams/phy9b-zq-ym1-2025/q6.png',      '第6题图：《天工开物》甲轧蔗取浆、乙湿田击稻、丙北耕兼种、丁长流漂米四联图', 660);
  setImg('phy9b_zq_ym1_25_q7',      'assets/exams/phy9b-zq-ym1-2025/q7.png',      '第7题图：潜水艇从高密度海水区a处驶入低密度海水区b处“掉深”示意图', 260);
  setImg('phy9b_zq_ym1_25_q8',      'assets/exams/phy9b-zq-ym1-2025/q8.png',      '第8题图：含干电池、开关S₁/S₂、灯L₁/L₂、电压表V与电流表A的实物电路图', 320);
  setImg('phy9b_zq_ym1_25_q9_a',    'assets/exams/phy9b-zq-ym1-2025/q9_a.png',    '第9题选项A：奥斯特实验（通电直导线周围小磁针偏转）', 175);
  setImg('phy9b_zq_ym1_25_q9_b',    'assets/exams/phy9b-zq-ym1-2025/q9_b.png',    '第9题选项B：通电螺线管外部磁场实验装置', 175);
  setImg('phy9b_zq_ym1_25_q9_c',    'assets/exams/phy9b-zq-ym1-2025/q9_c.png',    '第9题选项C：通电导体ab在磁场中受力运动实验装置', 190);
  setImg('phy9b_zq_ym1_25_q9_d',    'assets/exams/phy9b-zq-ym1-2025/q9_d.png',    '第9题选项D：闭合电路导体ab在磁场中切割磁感线产生感应电流装置', 210);
  setImg('phy9b_zq_ym1_25_q10',     'assets/exams/phy9b-zq-ym1-2025/q10.png',     '第10题图：“风能——太阳能”路灯示意图（风力发电机、太阳能电池、路灯控制器、蓄电池与路灯）', 480);
  setImg('phy9b_zq_ym1_25_q13',     'assets/exams/phy9b-zq-ym1-2025/q13.png',     '第13题图：排球运动员正在垫起排球实景图', 180);
  setImg('phy9b_zq_ym1_25_q14',     'assets/exams/phy9b-zq-ym1-2025/q14.png',     '第14题图：长征五号遥八运载火箭携带嫦娥六号探测器在文昌发射场点火升空实景图', 300);
  setImg('phy9b_zq_ym1_25_q15',     'assets/exams/phy9b-zq-ym1-2025/q15.png',     '第15题图：图甲二氧化碳浓度检测电路（R、R₀、S、显示仪）与图乙气敏电阻R随二氧化碳浓度变化图像', 500);
  setImg('phy9b_zq_ym1_25_q17',     'assets/exams/phy9b-zq-ym1-2025/q17.png',     '第17题图：中国空间站太阳能电池板实景图', 280);
  setImg('phy9b_zq_ym1_25_q18',     'assets/exams/phy9b-zq-ym1-2025/q18.png',     '第18题图：新能源轿车头枕与安全带防护示意图', 220);
  setImg('phy9b_zq_ym1_25_q19',     'assets/exams/phy9b-zq-ym1-2025/q19.png',     '第19题图：我国古代劳动人民利用支架、横杆与大石块运送巨木情景图', 260);
  setImg('phy9b_zq_ym1_25_q20',     'assets/exams/phy9b-zq-ym1-2025/q20.png',     '第20题图：磁悬浮玩具电路原理图原图（含磁性小球、螺线管、电源、开关与左侧待标磁极小磁针）', 230);
  setImg('phy9b_zq_ym1_25_q20_ans', 'assets/exams/phy9b-zq-ym1-2025/q20_ans.png', '第20题官方标准答案图：小磁针上(S)下(N)，磁性小球圆心处竖直向下重力示意图并标G', 240);
  setImg('phy9b_zq_ym1_25_q21',     'assets/exams/phy9b-zq-ym1-2025/q21.png',     '第21题图：投影仪内部电路作图虚线框与交流电源符号原图', 260);
  setImg('phy9b_zq_ym1_25_q21_ans', 'assets/exams/phy9b-zq-ym1-2025/q21_ans.png', '第21题官方标准电路图：干路总开关S₁与电动机M、“S₂串联灯泡”支路并联电路图', 250);
  setImg('phy9b_zq_ym1_25_q22',     'assets/exams/phy9b-zq-ym1-2025/q22.png',     '第22题图：我国科学家研制的超轻“全碳气凝胶”置于狗尾草毛尖上实景图', 250);
  setImg('phy9b_zq_ym1_25_q23',     'assets/exams/phy9b-zq-ym1-2025/q23.png',     '第23题图：055型导弹驱逐舰（101舰）航行实景图', 280);
  setImg('phy9b_zq_ym1_25_q24',     'assets/exams/phy9b-zq-ym1-2025/q24.png',     '第24题图：图甲半导体电阻R随温度t变化图像（20℃/50Ω、40℃/20Ω、100℃/10Ω）与图乙串联测温电路', 580);
  setImg('phy9b_zq_ym1_25_q25',     'assets/exams/phy9b-zq-ym1-2025/q25.png',     '第25题图：探究水沸腾装置图甲、温度-时间曲线图乙（a/b/c/d）及迅速加冷水再次烧开四选项图像A/B/C/D', 700);
  setImg('phy9b_zq_ym1_25_q26',     'assets/exams/phy9b-zq-ym1-2025/q26.png',     '第26题图：测盐水密度图甲天平左偏指针、图乙60mL量筒与图丙47.4g砝码游码示数三联图', 540);
  setImg('phy9b_zq_ym1_25_q27',     'assets/exams/phy9b-zq-ym1-2025/q27.png',     '第27题图：探究电流与电阻关系待补连实物电路图甲、I-R关系图像图乙及0.12A电流表表盘图丙', 720);
  setImg('phy9b_zq_ym1_25_q27_ans', 'assets/exams/phy9b-zq-ym1-2025/q27_ans.png', '第27(1)题官方标准实物电路连线答案：滑动变阻器右上接定值电阻左端，开关右端接电流表0.6接线柱', 380);

  // === #285 2025年5月济南市槐荫区九年级物理二模真题卷（槐荫&莱芜联考，26幅1:1纯白超清原卷配图及官方参考作图） ===
  setImg('phy9b_hy_ym2_25_q2',      'assets/exams/phy9b-hy-ym2-2025/q2.png',      '第2题图：植物油燃料倾倒入燃烧杯实景图', 190);
  setImg('phy9b_hy_ym2_25_q3',      'assets/exams/phy9b-hy-ym2-2025/q3.png',      '第3题图：向右匀速行驶火车光滑车厢地板上的甲、乙两球示意图', 210);
  setImg('phy9b_hy_ym2_25_q4',      'assets/exams/phy9b-hy-ym2-2025/q4.png',      '第4题图：声现象四幅实验与生活图（甲真空罩闹钟、乙拨动钢尺、丙笛子与二胡波形、丁航母引导员佩戴耳罩）', 680);
  setImg('phy9b_hy_ym2_25_q6',      'assets/exams/phy9b-hy-ym2-2025/q6.png',      '第6题图：电与磁四个经典实验装置（图-1奥斯特实验、图-2串联电磁铁A/B、图-3通电导体受力、图-4电磁感应）', 680);
  setImg('phy9b_hy_ym2_25_q7',      'assets/exams/phy9b-hy-ym2-2025/q7.png',      '第7题图：光刻技术缩图透镜成像工作原理图（光源、掩膜、缩图透镜、硅片）', 200);
  setImg('phy9b_hy_ym2_25_q8',      'assets/exams/phy9b-hy-ym2-2025/q8.png',      '第8题图：砂石糖炒栗子实景图', 220);
  setImg('phy9b_hy_ym2_25_q9',      'assets/exams/phy9b-hy-ym2-2025/q9.png',      '第9题图：等质量橡皮泥捏成碗状(甲漂浮)、实心球(乙沉底)、空心球(丙悬浮)放入等质量水中的状态对比图', 380);
  setImg('phy9b_hy_ym2_25_q10',     'assets/exams/phy9b-hy-ym2-2025/q10.png',     '第10题图：电子身高测量仪电路原理图（开关S、定值电阻R、电流表A、电压表V、弹簧与绝缘片滑片）', 320);
  setImg('phy9b_hy_ym2_25_q11',     'assets/exams/phy9b-hy-ym2-2025/q11.png',     '第11题图：手持一节新的5号干电池示意图', 210);
  setImg('phy9b_hy_ym2_25_q12',     'assets/exams/phy9b-hy-ym2-2025/q12.png',     '第12题图：滑雪运动员脚踩长宽滑雪板沿雪坡下滑实景图', 240);
  setImg('phy9b_hy_ym2_25_q13',     'assets/exams/phy9b-hy-ym2-2025/q13.png',     '第13题图：西汉传统豆浆制作三步骤示意图（磨豆、过滤、煮浆）', 560);
  setImg('phy9b_hy_ym2_25_q14',     'assets/exams/phy9b-hy-ym2-2025/q14.png',     '第14题图：带太阳能电池板与蓄电池的太阳能背包实景图', 175);
  setImg('phy9b_hy_ym2_25_q15',     'assets/exams/phy9b-hy-ym2-2025/q15.png',     '第15题图：智能照明灯光控电磁继电器原理图（控制电路弹簧/R₂/R₁/S与受控电路220V/L）', 340);
  setImg('phy9b_hy_ym2_25_q16',     'assets/exams/phy9b-hy-ym2-2025/q16.png',     '第16题图：汽车超声波倒车雷达测距示意图', 220);
  setImg('phy9b_hy_ym2_25_q17',     'assets/exams/phy9b-hy-ym2-2025/q17.png',     '第17题图：高柔性晶硅太阳能电池光伏板实景图', 215);
  setImg('phy9b_hy_ym2_25_q18',     'assets/exams/phy9b-hy-ym2-2025/q18.png',     '第18题图：中医传统理疗两幅实景图（甲刮痧发热、乙拔火罐吸附）', 450);
  setImg('phy9b_hy_ym2_25_q19',     'assets/exams/phy9b-hy-ym2-2025/q19.png',     '第19题图：切甘蔗用铡刀杠杆示意图（甘蔗位置及刀柄F₁、F₂施力方向）', 270);
  setImg('phy9b_hy_ym2_25_q20',     'assets/exams/phy9b-hy-ym2-2025/q20.png',     '第20题图：空中斜向上飞行足球运动轨迹待作图原图', 180);
  setImg('phy9b_hy_ym2_25_q20_ans', 'assets/exams/phy9b-hy-ym2-2025/q20_ans.png', '第20题官方参考作图：从足球球心竖直向下画带箭头线段并标注G=10N', 190);
  setImg('phy9b_hy_ym2_25_q21_ans', 'assets/exams/phy9b-hy-ym2-2025/q21_ans.png', '第21题官方参考作图：单节电池、红灯与绿灯串联且开关S并联在绿灯两端的提醒电路图', 230);
  setImg('phy9b_hy_ym2_25_q23',     'assets/exams/phy9b-hy-ym2-2025/q23.png',     '第23题图：水平路面行驶的四轮5G无人配送车实景图', 240);
  setImg('phy9b_hy_ym2_25_q24',     'assets/exams/phy9b-hy-ym2-2025/q24.png',     '第24题图：数字测力计实物图甲及其串联电路原理图乙（R₁、A、S、AR₂B电阻丝与弹簧拉力F）', 460);
  setImg('phy9b_hy_ym2_25_q25',     'assets/exams/phy9b-hy-ym2-2025/q25.png',     '第25题图：探究平面镜成像特点装置图甲及厚玻璃板双像A′/A″距离L₁/L₂示意图乙', 460);
  setImg('phy9b_hy_ym2_25_q26',     'assets/exams/phy9b-hy-ym2-2025/q26.png',     '第26题图：探究液体压强实验图(a)甲乙丙及橡皮膜玻璃管测盐水密度图(b)A/B', 700);
  setImg('phy9b_hy_ym2_25_q27',     'assets/exams/phy9b-hy-ym2-2025/q27.png',     '第27题图：探究电流与电阻关系待连实物图甲、2.4V电压表表盘图乙及I-R反比例曲线A图丙', 720);
  setImg('phy9b_hy_ym2_25_q27_ans', 'assets/exams/phy9b-hy-ym2-2025/q27_ans.png', '第27(1)题官方标准实物电路连线图：红线标示电压表“-”接R左端、R右端接滑动变阻器R_P右下接线柱', 280);

  // === #286 2025年5月济南市天桥区九年级物理二模真题卷（28幅1:1纯白全彩原卷图及官方标准作图答案） ===
  setImg('phy9b_tk_ym2_25_q2',      'assets/exams/phy9b-tk-ym2-2025/q2.png',      '第2题图：中国考古发现最古老的乐器——贾湖骨笛实物图', 260);
  setImg('phy9b_tk_ym2_25_q4',      'assets/exams/phy9b-tk-ym2-2025/q4.png',      '第4题图：古代舂米杠杆装置场景图', 200);
  setImg('phy9b_tk_ym2_25_q4_a',    'assets/exams/phy9b-tk-ym2-2025/q4_a.png',    '第4题选项A：镊子', 150);
  setImg('phy9b_tk_ym2_25_q4_b',    'assets/exams/phy9b-tk-ym2-2025/q4_b.png',    '第4题选项B：开瓶器', 165);
  setImg('phy9b_tk_ym2_25_q4_c',    'assets/exams/phy9b-tk-ym2-2025/q4_c.png',    '第4题选项C：核桃钳', 165);
  setImg('phy9b_tk_ym2_25_q4_d',    'assets/exams/phy9b-tk-ym2-2025/q4_d.png',    '第4题选项D：钢丝钳', 155);
  setImg('phy9b_tk_ym2_25_q5',      'assets/exams/phy9b-tk-ym2-2025/q5.png',      '第5题图：小明投掷铅球过程轨迹示意图（a、b、c、d四点）', 290);
  setImg('phy9b_tk_ym2_25_q6',      'assets/exams/phy9b-tk-ym2-2025/q6.png',      '第6题图：《天工开物》用铜铸币情景图', 260);
  setImg('phy9b_tk_ym2_25_q7',      'assets/exams/phy9b-tk-ym2-2025/q7.png',      '第7题图：甲、乙两种物质的质量与体积关系图像（m-V图像）', 280);
  setImg('phy9b_tk_ym2_25_q8',      'assets/exams/phy9b-tk-ym2-2025/q8.png',      '第8题图：塑料瓶、螺母与进排气管组成的潜水艇模型示意图', 290);
  setImg('phy9b_tk_ym2_25_q9',      'assets/exams/phy9b-tk-ym2-2025/q9.png',      '第9题图：包含电流表A、A₁、灯泡L₁、L₂及开关S的并联实物实验电路', 320);
  setImg('phy9b_tk_ym2_25_q10',     'assets/exams/phy9b-tk-ym2-2025/q10.png',     '第10题图：图甲光敏电阻R随光照强度变化图像与图乙串联电路图', 430);
  setImg('phy9b_tk_ym2_25_q14',     'assets/exams/phy9b-tk-ym2-2025/q14.png',     '第14题图：初中物理四大实验装置图（甲平面镜成像、乙二力平衡、丙电磁感应、丁光的折射）', 720);
  setImg('phy9b_tk_ym2_25_q16',     'assets/exams/phy9b-tk-ym2-2025/q16.png',     '第16题图：安装了轻薄太阳能电池板的遥控无人机图', 260);
  setImg('phy9b_tk_ym2_25_q17',     'assets/exams/phy9b-tk-ym2-2025/q17.png',     '第17题图：2025年春节济南大明湖景区“湖畔雨荷”花灯照片', 175);
  setImg('phy9b_tk_ym2_25_q18',     'assets/exams/phy9b-tk-ym2-2025/q18.png',     '第18题图：2025年春晚《秧BOT》扭秧歌机器人舞台实景图', 200);
  setImg('phy9b_tk_ym2_25_q19',     'assets/exams/phy9b-tk-ym2-2025/q19.png',     '第19题图：神舟十七号载人飞船返回舱再入大气层实景照片', 210);
  setImg('phy9b_tk_ym2_25_q20',     'assets/exams/phy9b-tk-ym2-2025/q20.png',     '第20题图：小明用绳悬挂铁锁摆至左边最高处A点作图原图', 300);
  setImg('phy9b_tk_ym2_25_q20_ans', 'assets/exams/phy9b-tk-ym2-2025/q20_ans.png', '第20题官方参考作图：铁锁在A点中心处受竖直向下的重力示意图G', 260);
  setImg('phy9b_tk_ym2_25_q21',     'assets/exams/phy9b-tk-ym2-2025/q21.png',     '第21题图：自动售货机电路设计作图原框（含220V电源符号）', 320);
  setImg('phy9b_tk_ym2_25_q21_ans', 'assets/exams/phy9b-tk-ym2-2025/q21_ans.png', '第21题官方参考电路图：S₃与灯泡串联支路，与S₁、S₂并联后再与电动机M串联支路并联接220V电源', 240);
  setImg('phy9b_tk_ym2_25_q22',     'assets/exams/phy9b-tk-ym2-2025/q22.png',     '第22题图：我国首艘大洋钻探船“梦想”号航行实景图', 280);
  setImg('phy9b_tk_ym2_25_q23',     'assets/exams/phy9b-tk-ym2-2025/q23.png',     '第23题图：2025年济南强降雪环卫除雪车作业实景图', 280);
  setImg('phy9b_tk_ym2_25_q24',     'assets/exams/phy9b-tk-ym2-2025/q24.png',     '第24题图：图甲煤气浓度监测仪串联电路与图乙气敏电阻R₂随煤气浓度Y变化关系图像', 640);
  setImg('phy9b_tk_ym2_25_q25',     'assets/exams/phy9b-tk-ym2-2025/q25.png',     '第25题图：探究通电螺线管磁场特点三图（甲实物装置、乙铁屑分布、丙电路图）', 720);
  setImg('phy9b_tk_ym2_25_q26',     'assets/exams/phy9b-tk-ym2-2025/q26.png',     '第26题图：探究滑动摩擦力影响因素（甲乙丙测力计示数）及变化规律（丁-1、丁-2 F-t图像、丁-3叠放滑块）全图', 740);
  setImg('phy9b_tk_ym2_25_q27',     'assets/exams/phy9b-tk-ym2-2025/q27.png',     '第27题图：探究电流与电压电阻关系三图（甲电路图、乙待连接实物电路、丙0.28A电流表表盘）', 740);
  setImg('phy9b_tk_ym2_25_q27_ans', 'assets/exams/phy9b-tk-ym2-2025/q27_ans.png', '第27(1)题官方标准实物电路连线答案：红线标示将定值电阻R右接线柱接至滑动变阻器R\'左下接线柱', 360);

  // === #287 2025年5月济南市历城区九年级物理二模真题卷（35幅1:1纯白超清原卷配图与双色矢量参考作图） ===
  setImg('phy9b_lc_ym2_25_q1',      'assets/exams/phy9b-lc-ym2-2025/q1.png',      '第1题图：可进入血管清除血栓的纳米机器人示意图', 200);
  setImg('phy9b_lc_ym2_25_q2',      'assets/exams/phy9b-lc-ym2-2025/q2.png',      '第2题图：医生使用听诊器给病人听诊心跳声', 240);
  setImg('phy9b_lc_ym2_25_q3',      'assets/exams/phy9b-lc-ym2-2025/q3.png',      '第3题图：济南华山湖畔水中“华山”倒影实景图', 250);
  setImg('phy9b_lc_ym2_25_q3_a',    'assets/exams/phy9b-lc-ym2-2025/q3_a.png',    '第3题选项A：光从水直线射入空气光路图', 155);
  setImg('phy9b_lc_ym2_25_q3_b',    'assets/exams/phy9b-lc-ym2-2025/q3_b.png',    '第3题选项B：光从水斜射入空气折射光路图', 155);
  setImg('phy9b_lc_ym2_25_q3_c',    'assets/exams/phy9b-lc-ym2-2025/q3_c.png',    '第3题选项C：光从空气斜射入水折射光路图', 155);
  setImg('phy9b_lc_ym2_25_q3_d',    'assets/exams/phy9b-lc-ym2-2025/q3_d.png',    '第3题选项D：光从空气射向水面反射入眼及水下虚像延长线光路图', 155);
  setImg('phy9b_lc_ym2_25_q5',      'assets/exams/phy9b-lc-ym2-2025/q5.png',      '第5题图：磁性冰箱贴实景及吸附在竖直冰箱门上的侧面示意图', 320);
  setImg('phy9b_lc_ym2_25_q6',      'assets/exams/phy9b-lc-ym2-2025/q6.png',      '第6题图：同体积小球a漂浮、小球b浸没在水中的静止状态图', 210);
  setImg('phy9b_lc_ym2_25_q7',      'assets/exams/phy9b-lc-ym2-2025/q7.png',      '第7题图：底部滚轮内嵌磁体、线圈和发光LED灯的拉杆书包', 165);
  setImg('phy9b_lc_ym2_25_q7_a',    'assets/exams/phy9b-lc-ym2-2025/q7_a.png',    '第7题选项A：奥斯特通电导线使小磁针偏转实验', 165);
  setImg('phy9b_lc_ym2_25_q7_b',    'assets/exams/phy9b-lc-ym2-2025/q7_b.png',    '第7题选项B：有电源通电导体棒在磁场中受力运动实验', 195);
  setImg('phy9b_lc_ym2_25_q7_c',    'assets/exams/phy9b-lc-ym2-2025/q7_c.png',    '第7题选项C：无电源闭合导体切割磁感线产生感应电流实验', 195);
  setImg('phy9b_lc_ym2_25_q7_d',    'assets/exams/phy9b-lc-ym2-2025/q7_d.png',    '第7题选项D：串联电磁铁探究磁性强弱与线圈匝数关系实验', 165);
  setImg('phy9b_lc_ym2_25_q8',      'assets/exams/phy9b-lc-ym2-2025/q8.png',      '第8题图：含学生电源、S₁、S₂、R₁、R₂、L的实物连接电路图', 280);
  setImg('phy9b_lc_ym2_25_q9',      'assets/exams/phy9b-lc-ym2-2025/q9.png',      '第9题图：图甲学校走廊上悬推窗实景与图乙水平推力推开窗扇示意图', 340);
  setImg('phy9b_lc_ym2_25_q10',     'assets/exams/phy9b-lc-ym2-2025/q10.png',     '第10题图：自由式滑雪空中技巧比赛A-B-C-D-落地点E运动轨迹图', 380);
  setImg('phy9b_lc_ym2_25_q12',     'assets/exams/phy9b-lc-ym2-2025/q12.png',     '第12题图：春节写春联、元宵煮汤圆、端午赛龙舟、中秋赏月四图', 680);
  setImg('phy9b_lc_ym2_25_q13',     'assets/exams/phy9b-lc-ym2-2025/q13.png',     '第13题图：甲蛟龙号、乙华龙一号、丙山东舰舰载机滑行、丁火箭点火升空四图', 680);
  setImg('phy9b_lc_ym2_25_q14',     'assets/exams/phy9b-lc-ym2-2025/q14.png',     '第14题图：甲通电导体受力、乙通电螺线管铁屑、丙梳子吸纸屑、丁水与煤油吸热对比实验', 680);
  setImg('phy9b_lc_ym2_25_q15',     'assets/exams/phy9b-lc-ym2-2025/q15.png',     '第15题图：图甲冷库温度自动报警器控制与工作电路及图乙热敏电阻R-t曲线', 580);
  setImg('phy9b_lc_ym2_25_q17',     'assets/exams/phy9b-lc-ym2-2025/q17.png',     '第17题图：正面cm与反面inch刻度尺测量同一张卡片及我国战国时期的天平与铜质圆环', 620);
  setImg('phy9b_lc_ym2_25_q18',     'assets/exams/phy9b-lc-ym2-2025/q18.png',     '第18题图：内燃机压缩冲程(甲)与做功冲程(乙)清晰示意图及传统燃油车实景图', 520);
  setImg('phy9b_lc_ym2_25_q19',     'assets/exams/phy9b-lc-ym2-2025/q19.png',     '第19题图：高压输电铁塔及“多股铝绞线”截面放大图', 460);
  setImg('phy9b_lc_ym2_25_q20',     'assets/exams/phy9b-lc-ym2-2025/q20.png',     '第20题图：重1N木块正沿斜面匀速下滑情景原图', 250);
  setImg('phy9b_lc_ym2_25_q20_ans', 'assets/exams/phy9b-lc-ym2-2025/q20_ans.png', '第20题参考作图：木块重心O处沿斜面向上的滑动摩擦力示意图f（切勿标f=1N）', 420);
  setImg('phy9b_lc_ym2_25_q21',     'assets/exams/phy9b-lc-ym2-2025/q21.png',     '第21题图：印刷厂切纸机（切纸刀、准直激光束、切纸开关S₁与S₂）及220V电路作图框', 580);
  setImg('phy9b_lc_ym2_25_q21_ans', 'assets/exams/phy9b-lc-ym2-2025/q21_ans.png', '第21题参考作图：总开关S在干路，激光器(灯泡)与S₁、S₂、电动机M串联支路并联电路图', 480);
  setImg('phy9b_lc_ym2_25_q22',     'assets/exams/phy9b-lc-ym2-2025/q22.png',     '第22题图：救援人员向泥塘遇险者抛投硬质泡沫板营救情景图', 260);
  setImg('phy9b_lc_ym2_25_q23',     'assets/exams/phy9b-lc-ym2-2025/q23.png',     '第23题图：可骑行电动行李箱外观及骑行测试实景双图', 420);
  setImg('phy9b_lc_ym2_25_q24',     'assets/exams/phy9b-lc-ym2-2025/q24.png',     '第24题图：图甲非遗“烙画”两挡可调电烙铁及图乙内部简化电路(R₁与S₂、R₂并联)', 520);
  setImg('phy9b_lc_ym2_25_q25',     'assets/exams/phy9b-lc-ym2-2025/q25.png',     '第25题图：甲博物馆立体投影、乙平面镜成像装置、丙①②③观察光屏方向、丁夹角α装置图', 680);
  setImg('phy9b_lc_ym2_25_q26',     'assets/exams/phy9b-lc-ym2-2025/q26.png',     '第26题图：1号小球每隔0.1s频闪下落轨迹照片（含A、B、C、D位置标注）', 130);
  setImg('phy9b_lc_ym2_25_q27',     'assets/exams/phy9b-lc-ym2-2025/q27.png',     '第27题图：甲发光二极管、乙测小灯泡实物电路、丙0.26A电流表盘、丁微小偏转、戊2.5V亮度对比', 680);
  setImg('phy9b_lc_ym2_25_q27_ans', 'assets/exams/phy9b-lc-ym2-2025/q27_ans.png', '第27(1)题参考补线图：①开关左连滑变右下；②电压表15接线柱连灯泡L右接线柱', 560);

  // === #288 2026年1月济南市章丘区九年级（上）期末物理真题卷（24幅1:1纯白超清原卷配图与双色矢量参考作图） ===
  setImg('phy9a_zq_fin_26_q3',      'assets/exams/phy9a-zq-fin-2026/q3.png',      '第3题图：改变物体内能的四个生活与实验事例（甲放冰箱、乙搓手取暖、丙取暖器取暖、丁汽油机压缩冲程）', 680);
  setImg('phy9a_zq_fin_26_q4_a',    'assets/exams/phy9a-zq-fin-2026/q4_a.png',    '第4题选项A：R₀与R₁(摇杆)并联且电压传感器测电源电压电路图', 195);
  setImg('phy9a_zq_fin_26_q4_b',    'assets/exams/phy9a-zq-fin-2026/q4_b.png',    '第4题选项B：仅有R₁(摇杆)且电压传感器直接测电源电压电路图', 190);
  setImg('phy9a_zq_fin_26_q4_c',    'assets/exams/phy9a-zq-fin-2026/q4_c.png',    '第4题选项C：R₀与R₁(摇杆)串联且电压传感器并联测R₁两端电压电路图', 195);
  setImg('phy9a_zq_fin_26_q4_d',    'assets/exams/phy9a-zq-fin-2026/q4_d.png',    '第4题选项D：R₀与R₁(摇杆)串联且电压传感器并联测R₀两端电压电路图', 200);
  setImg('phy9a_zq_fin_26_q6',      'assets/exams/phy9a-zq-fin-2026/q6.png',      '第6题图：“自生电”摇晃环保手电筒结构示意图（凸透镜、磁铁、线圈）', 220);
  setImg('phy9a_zq_fin_26_q9',      'assets/exams/phy9a-zq-fin-2026/q9.png',      '第9题图：含电池(h-/+a)、开关S(c/b)与小灯泡L₁(g/f)、L₂(d/e)的实物连接电路图', 235);
  setImg('phy9a_zq_fin_26_q10',     'assets/exams/phy9a-zq-fin-2026/q10.png',     '第10题图：家庭照明故障电路示意图（火线、零线、保险丝、开关S、白炽灯L、插座及a/b/c/d四点）', 360);
  setImg('phy9a_zq_fin_26_q11',     'assets/exams/phy9a-zq-fin-2026/q11.png',     '第11题图：公园配备太阳能电池板和遮阳伞的“智能脚蹬车”示意图', 220);
  setImg('phy9a_zq_fin_26_q12',     'assets/exams/phy9a-zq-fin-2026/q12.png',     '第12题图：带锥形纸筒与电火花发生器的矿泉水瓶酒精点火实验教具图', 165);
  setImg('phy9a_zq_fin_26_q14',     'assets/exams/phy9a-zq-fin-2026/q14.png',     '第14题图：口香糖锡纸剪成窄段AB与宽段CD（图甲）及连接电池正负极冒烟着火（图乙）双图', 520);
  setImg('phy9a_zq_fin_26_q15',     'assets/exams/phy9a-zq-fin-2026/q15.png',     '第15题图：汽车尾气CO排放量检测电磁继电器简化电路图（控制电路U₁/S/R₁/R₂与工作电路U₂/报警装置）', 350);
  setImg('phy9a_zq_fin_26_q17',     'assets/exams/phy9a-zq-fin-2026/q17.png',     '第17题图：我国古代早期指南针——光滑地盘上的天然磁石司南示意图', 280);
  setImg('phy9a_zq_fin_26_q18',     'assets/exams/phy9a-zq-fin-2026/q18.png',     '第18题图：浴室玻璃防雾/除露/除霜四电阻(R₁~R₄)三挡位旋转开关模拟加热原理图', 340);
  setImg('phy9a_zq_fin_26_q19',     'assets/exams/phy9a-zq-fin-2026/q19.png',     '第19题图：定值电阻R₁、LED灯与电压表V串联测试电路图', 310);
  setImg('phy9a_zq_fin_26_q20',     'assets/exams/phy9a-zq-fin-2026/q20.png',     '第20题图：智能门锁简化电路设计空白虚线方框', 340);
  setImg('phy9a_zq_fin_26_q20_ans', 'assets/exams/phy9a-zq-fin-2026/q20_ans.png', '第20题参考作图：指纹开关S₁与密码开关S₂并联后再与电动机M和电源串联电路图', 340);
  setImg('phy9a_zq_fin_26_q21',     'assets/exams/phy9a-zq-fin-2026/q21.png',     '第21题图：带开关和指示灯的三孔插座面板图甲及待接线家庭电路示意图乙', 520);
  setImg('phy9a_zq_fin_26_q21_ans', 'assets/exams/phy9a-zq-fin-2026/q21_ans.png', '第21题参考接线图：火线经总开关分接三孔插座右孔与指示灯，插座左孔与指示灯并接零线，上孔接地线', 520);
  setImg('phy9a_zq_fin_26_q22',     'assets/exams/phy9a-zq-fin-2026/q22.png',     '第22题图：带四个相同旋翼、电动机与相机的多功能无人机示意图', 230);
  setImg('phy9a_zq_fin_26_q24',     'assets/exams/phy9a-zq-fin-2026/q24.png',     '第24题图：双挡养生壶电路原理图（R₁/R₂/S₁/S₂）及3000 imp/(kW·h)电子式电能表双图', 480);
  setImg('phy9a_zq_fin_26_q25',     'assets/exams/phy9a-zq-fin-2026/q25.png',     '第25题图：盐水沸腾实验装置图甲、小明/小华沸腾曲线图乙、隔水/隔油加热图丙及第(6)题四选项温度曲线A/B/C/D', 680);
  setImg('phy9a_zq_fin_26_q26',     'assets/exams/phy9a-zq-fin-2026/q26.png',     '第26题图：探究电流热效应双烧瓶串联实验图甲及并联分流U形管液面对比装置图乙', 580);
  setImg('phy9a_zq_fin_26_q27',     'assets/exams/phy9a-zq-fin-2026/q27.png',     '第27题图：测小灯泡电功率实物电路图甲、2.2V电压表盘图乙、I-U图像图丙及无电流表伏阻法电路图丁', 720);

  // === #289 2025年11月济南市天桥区八年级（上）期中物理真题卷（26幅4K纯白超清原卷配图及双色矢量参考作图） ===
  setImg('phy8a_tk_mid_25_q2',         'assets/exams/phy8a-tk-mid-2025/q2.png',         '第2题图：清代《阿玉锡持矛荡寇图》骑兵手持长枪冲锋彩图', 280);
  setImg('phy8a_tk_mid_25_q5_a',       'assets/exams/phy8a-tk-mid-2025/q5_a.png',       '第5题选项A：手影（影子的形成）实景图', 160);
  setImg('phy8a_tk_mid_25_q5_b',       'assets/exams/phy8a-tk-mid-2025/q5_b.png',       '第5题选项B：拱桥水中倒影实景图', 175);
  setImg('phy8a_tk_mid_25_q5_c',       'assets/exams/phy8a-tk-mid-2025/q5_c.png',       '第5题选项C：沙漠海市蜃楼实景图', 180);
  setImg('phy8a_tk_mid_25_q5_d',       'assets/exams/phy8a-tk-mid-2025/q5_d.png',       '第5题选项D：水杯中铅笔在水面弯折实景图', 165);
  setImg('phy8a_tk_mid_25_q6',         'assets/exams/phy8a-tk-mid-2025/q6.png',         '第6题图：平面镜测视力示意图（人距平面镜2.3m，人距视力表0.8m）', 380);
  setImg('phy8a_tk_mid_25_q8',         'assets/exams/phy8a-tk-mid-2025/q8.png',         '第8题图：筷子插入水杯中弯折实景照', 210);
  setImg('phy8a_tk_mid_25_q8_a',       'assets/exams/phy8a-tk-mid-2025/q8_a.png',       '第8题选项A：光线从水射入空气不偏折光路图', 165);
  setImg('phy8a_tk_mid_25_q8_b',       'assets/exams/phy8a-tk-mid-2025/q8_b.png',       '第8题选项B：光线从水斜射入空气远离法线偏折光路图', 165);
  setImg('phy8a_tk_mid_25_q8_c',       'assets/exams/phy8a-tk-mid-2025/q8_c.png',       '第8题选项C：光线从水斜射入空气靠近法线偏折光路图', 165);
  setImg('phy8a_tk_mid_25_q8_d',       'assets/exams/phy8a-tk-mid-2025/q8_d.png',       '第8题选项D：光线从空气斜射入水中光路图', 165);
  setImg('phy8a_tk_mid_25_q9',         'assets/exams/phy8a-tk-mid-2025/q9.png',         '第9题图：甲、乙两列声波在同一示波器上的波形图', 380);
  setImg('phy8a_tk_mid_25_q10',        'assets/exams/phy8a-tk-mid-2025/q10.png',        '第10题图：甲、乙两小车运动的s-t图像（甲静止于10m，乙2m/s匀速）', 300);
  setImg('phy8a_tk_mid_25_q12',        'assets/exams/phy8a-tk-mid-2025/q12.png',        '第12题图：探究声现象四情景（甲真空罩闹钟、乙飞舞昆虫、丙乒乓球音叉、丁八只不同水位瓶）', 680);
  setImg('phy8a_tk_mid_25_q15',        'assets/exams/phy8a-tk-mid-2025/q15.png',        '第15题图：太阳光投射到倒置玻璃三棱镜在白屏形成①②③区域色散光路图', 380);
  setImg('phy8a_tk_mid_25_q16_1',      'assets/exams/phy8a-tk-mid-2025/q16_1.png',      '第16(1)题图：铅笔刻度尺甲乙读数方式与机械停表（含双局部放大）组合图', 700);
  setImg('phy8a_tk_mid_25_q16_3',      'assets/exams/phy8a-tk-mid-2025/q16_3.png',      '第16(3)题图：马路边市环保局噪声监测仪示数55图', 170);
  setImg('phy8a_tk_mid_25_q16_4',      'assets/exams/phy8a-tk-mid-2025/q16_4.png',      '第16(4)题图：济南趵突泉“水清可鉴”实景图', 250);
  setImg('phy8a_tk_mid_25_q17_1',      'assets/exams/phy8a-tk-mid-2025/q17_1.png',      '第17(1)题作图原图：物体AB与竖直平面镜', 200);
  setImg('phy8a_tk_mid_25_q17_1_ans',  'assets/exams/phy8a-tk-mid-2025/q17_1_ans.png',  '第17(1)题双色矢量参考作图：虚线垂线标直角符号及对称虚像A\'B\'（A\'端带箭头）', 320);
  setImg('phy8a_tk_mid_25_q17_2',      'assets/exams/phy8a-tk-mid-2025/q17_2.png',      '第17(2)题作图原图：光线从水中射向空气时的反射光线与法线', 320);
  setImg('phy8a_tk_mid_25_q17_2_ans',  'assets/exams/phy8a-tk-mid-2025/q17_2_ans.png',  '第17(2)题双色矢量参考作图：水中右侧对称入射光线（向O）与空气中左侧远离法线折射光线（离O）', 340);
  setImg('phy8a_tk_mid_25_q18',        'assets/exams/phy8a-tk-mid-2025/q18.png',        '第18题图：图甲高速公路限速120与济南60km标志牌、图乙80km/h汽车速度表', 620);
  setImg('phy8a_tk_mid_25_q20',        'assets/exams/phy8a-tk-mid-2025/q20.png',        '第20题图：斜面小车测量平均速度实验装置（A/B/C位置与停表时刻）', 620);
  setImg('phy8a_tk_mid_25_q21',        'assets/exams/phy8a-tk-mid-2025/q21.png',        '第21题图：探究光的反射规律实验装置（平面镜、可翻折纸板ENF、50°角）', 320);
  setImg('phy8a_tk_mid_25_q22',        'assets/exams/phy8a-tk-mid-2025/q22.png',        '第22题图：探究平面镜成像特点实验装置（点燃蜡烛A、玻璃板、蜡烛B）', 340);

  // === #290 2026年11月济南市天桥区八年级（上）期中物理真题卷（26幅零水印纯白超清原卷配图与双色矢量参考作图） ===
  setImg('phy8a_tk_mid_26_q1',      'assets/exams/phy8a-tk-mid-2026/q1.png',      '第1题图：泰山“智能挑夫”机器狗运送货物实景图', 230);
  setImg('phy8a_tk_mid_26_q5',      'assets/exams/phy8a-tk-mid-2026/q5.png',      '第5题图：甲真空抽气罩音乐盒、乙橡皮筋吉他、丙噪声监测设备、丁B超检查四幅声现象图', 660);
  setImg('phy8a_tk_mid_26_q7',      'assets/exams/phy8a-tk-mid-2026/q7.png',      '第7题图：拱桥倒影、墙上手影、演皮影戏、照镜子四幅光学现象图', 680);
  setImg('phy8a_tk_mid_26_q8',      'assets/exams/phy8a-tk-mid-2026/q8.png',      '第8题图：光现象（光的直线传播、光的反射、光的折射）知识思维导图', 640);
  setImg('phy8a_tk_mid_26_q9',      'assets/exams/phy8a-tk-mid-2026/q9.png',      '第9题图：甲、乙两网球沿水平面从左向右运动的频闪照片（含a、b标记）', 280);
  setImg('phy8a_tk_mid_26_q10',     'assets/exams/phy8a-tk-mid-2026/q10.png',     '第10题图：铅笔斜插入盛水玻璃杯中看似折断实景图', 180);
  setImg('phy8a_tk_mid_26_q10_a',   'assets/exams/phy8a-tk-mid-2026/q10_a.png',   '第10题选项A：光从水射入空气沿直线传播未偏折光路图', 180);
  setImg('phy8a_tk_mid_26_q10_b',   'assets/exams/phy8a-tk-mid-2026/q10_b.png',   '第10题选项B：光从水斜射入空气折射光线远离法线偏折光路图', 180);
  setImg('phy8a_tk_mid_26_q10_c',   'assets/exams/phy8a-tk-mid-2026/q10_c.png',   '第10题选项C：光从水斜射入空气折射光线靠近法线偏折光路图', 180);
  setImg('phy8a_tk_mid_26_q10_d',   'assets/exams/phy8a-tk-mid-2026/q10_d.png',   '第10题选项D：光从空气斜射入水中（传播方向画反）光路图', 180);
  setImg('phy8a_tk_mid_26_q12',     'assets/exams/phy8a-tk-mid-2026/q12.png',     '第12题图：甲音叉弹乒乓球、乙拨动刻度尺、丙海市蜃楼、丁漫反射光路四幅图', 680);
  setImg('phy8a_tk_mid_26_q13',     'assets/exams/phy8a-tk-mid-2026/q13.png',     '第13题图：探究平面镜成像特点实验装置（玻璃板位置①②及蜡烛A、B）', 280);
  setImg('phy8a_tk_mid_26_q14',     'assets/exams/phy8a-tk-mid-2026/q14.png',     '第14题图：路面刻有音符凹槽的“音乐公路”实景图', 250);
  setImg('phy8a_tk_mid_26_q16',     'assets/exams/phy8a-tk-mid-2026/q16.png',     '第16题图：图甲刻度尺与三角板测纽扣直径（1.10cm）及图乙机械秒表局部放大读数（277.5s）', 580);
  setImg('phy8a_tk_mid_26_q17',     'assets/exams/phy8a-tk-mid-2026/q17.png',     '第17题图：白鹤在平静湖面上方飞行与水中倒影实景图', 195);
  setImg('phy8a_tk_mid_26_q18',     'assets/exams/phy8a-tk-mid-2026/q18.png',     '第18题图：猩猩用“矛”刺向水中鱼实景图', 210);
  setImg('phy8a_tk_mid_26_q19',     'assets/exams/phy8a-tk-mid-2026/q19.png',     '第19题图：航天员王亚平在中国空间站用古筝弹奏《茉莉花》实景图', 240);
  setImg('phy8a_tk_mid_26_q20',     'assets/exams/phy8a-tk-mid-2026/q20.png',     '第20题图：八年级物理考场条形码（样码）图示', 240);
  setImg('phy8a_tk_mid_26_q21',     'assets/exams/phy8a-tk-mid-2026/q21.png',     '第21题图：一束入射光线射向倾斜放置平面镜原图', 210);
  setImg('phy8a_tk_mid_26_q21_ans', 'assets/exams/phy8a-tk-mid-2026/q21_ans.png', '第21题官方标准参考作图：过入射点作垂直倾斜镜面的红色虚线法线并标直角符号，画等角实线反射光线并标向外箭头', 260);
  setImg('phy8a_tk_mid_26_q22',     'assets/exams/phy8a-tk-mid-2026/q22.png',     '第22题图：指针停在90km/h刻度处的汽车速度计表盘图', 210);
  setImg('phy8a_tk_mid_26_q23',     'assets/exams/phy8a-tk-mid-2026/q23.png',     '第23题图：超声波身高测量仪结构示意图（感应器距测高台2.5m）', 210);
  setImg('phy8a_tk_mid_26_q24',     'assets/exams/phy8a-tk-mid-2026/q24.png',     '第24题图：跳伞运动员下落过程v-t速度-时间关系图像（15~25s匀速6m/s）', 290);
  setImg('phy8a_tk_mid_26_q25',     'assets/exams/phy8a-tk-mid-2026/q25.png',     '第25题图：图甲斜面小车A/B/C测平均速度装置（0~100cm）与图乙A/B/C/D四幅s-t图像', 660);
  setImg('phy8a_tk_mid_26_q26',     'assets/exams/phy8a-tk-mid-2026/q26.png',     '第26题图：由七根长短不同小棍组成的风铃实景图', 160);
  setImg('phy8a_tk_mid_26_q27',     'assets/exams/phy8a-tk-mid-2026/q27.png',     '第27题图：探究光的反射定律甲（倾斜纸板）、乙（竖直纸板）、丙（向后折转纸板BCON）三装置图', 680);

  // =========================================================================
  // 2026年6月济南市章丘区八年级（下）期末物理真题卷（2025-2026学年）
  // 39幅 1:1 纯白底超清原卷图示 + 双色标准矢量参考作图 (phy8b-zq-fin-2026)
  // =========================================================================
  setImg('phy8b_zq_fin_26_q2',      'assets/exams/phy8b-zq-fin-2026/q2.png',      '第2题图：北极熊俯卧在薄冰面上紧贴冰面爬行', 260);
  setImg('phy8b_zq_fin_26_q3_a',    'assets/exams/phy8b-zq-fin-2026/q3_a.png',    '第3题选项A：高压锅煮食物', 145);
  setImg('phy8b_zq_fin_26_q3_b',    'assets/exams/phy8b-zq-fin-2026/q3_b.png',    '第3题选项B：茶壶壶嘴和壶身水面相平', 155);
  setImg('phy8b_zq_fin_26_q3_c',    'assets/exams/phy8b-zq-fin-2026/q3_c.png',    '第3题选项C：上窄下宽的拦河大坝', 165);
  setImg('phy8b_zq_fin_26_q3_d',    'assets/exams/phy8b-zq-fin-2026/q3_d.png',    '第3题选项D：用吸管将饮料吸入口中', 145);
  setImg('phy8b_zq_fin_26_q5',      'assets/exams/phy8b-zq-fin-2026/q5.png',      '第5题图：甲定滑轮与乙动滑轮匀速提升相同重物', 220);
  setImg('phy8b_zq_fin_26_q6_a',    'assets/exams/phy8b-zq-fin-2026/q6_a.png',    '第6题选项A：等液面隔板橡皮膜向左凸起', 170);
  setImg('phy8b_zq_fin_26_q6_b',    'assets/exams/phy8b-zq-fin-2026/q6_b.png',    '第6题选项B：左低右高液面隔板橡皮膜平直', 170);
  setImg('phy8b_zq_fin_26_q6_c',    'assets/exams/phy8b-zq-fin-2026/q6_c.png',    '第6题选项C：左低右高液面隔板橡皮膜向左凸起', 170);
  setImg('phy8b_zq_fin_26_q6_d',    'assets/exams/phy8b-zq-fin-2026/q6_d.png',    '第6题选项D：左高右低液面隔板橡皮膜向左凸起', 170);
  setImg('phy8b_zq_fin_26_q7',      'assets/exams/phy8b-zq-fin-2026/q7.png',      '第7题图：小李①提起书包、②水平提行、③提包上楼、④静止等候四情景', 660);
  setImg('phy8b_zq_fin_26_q8',      'assets/exams/phy8b-zq-fin-2026/q8.png',      '第8题图：济南大明湖龙舟邀请赛运动员划桨实景图', 230);
  setImg('phy8b_zq_fin_26_q8_a',    'assets/exams/phy8b-zq-fin-2026/q8_a.png',    '第8题选项A：支点O在顶端、F₁向左、F₂向右的船桨杠杆示意图', 160);
  setImg('phy8b_zq_fin_26_q8_b',    'assets/exams/phy8b-zq-fin-2026/q8_b.png',    '第8题选项B：支点O在中部、F₁向右、F₂向左的杠杆示意图', 140);
  setImg('phy8b_zq_fin_26_q8_c',    'assets/exams/phy8b-zq-fin-2026/q8_c.png',    '第8题选项C：支点O在中部、F₁与F₂同向右的杠杆示意图', 155);
  setImg('phy8b_zq_fin_26_q8_d',    'assets/exams/phy8b-zq-fin-2026/q8_d.png',    '第8题选项D：支点O在顶端、F₁与F₂同向左的杠杆示意图', 145);
  setImg('phy8b_zq_fin_26_q9',      'assets/exams/phy8b-zq-fin-2026/q9.png',      '第9题图：“反向蹦极”实景图及O、C、B、A、扣环位置示意图', 260);
  setImg('phy8b_zq_fin_26_q10',     'assets/exams/phy8b-zq-fin-2026/q10.png',     '第10题图：彩球温度计实物甲图与1~5号彩球浮沉状态乙图', 320);
  setImg('phy8b_zq_fin_26_q11',     'assets/exams/phy8b-zq-fin-2026/q11.png',     '第11题图：户外露营帐篷实景图', 290);
  setImg('phy8b_zq_fin_26_q12',     'assets/exams/phy8b-zq-fin-2026/q12.png',     '第12题图：《天工开物》舂米工具、试弓定力、六桨客船、筒车引水四图', 680);
  setImg('phy8b_zq_fin_26_q13_a',   'assets/exams/phy8b-zq-fin-2026/q13_a.png',   '第13题选项A：注射器控制试管浮沉的潜水艇模型实验', 235);
  setImg('phy8b_zq_fin_26_q13_b',   'assets/exams/phy8b-zq-fin-2026/q13_b.png',   '第13题选项B：同一砝码在水平面与斜面上压力效果对比实验', 250);
  setImg('phy8b_zq_fin_26_q13_c',   'assets/exams/phy8b-zq-fin-2026/q13_c.png',   '第13题选项C：向两张平行纸中间吹气使纸靠拢实验', 175);
  setImg('phy8b_zq_fin_26_q13_d',   'assets/exams/phy8b-zq-fin-2026/q13_d.png',   '第13题选项D：自制水气压计玻璃管水柱高度演示装置', 100);
  setImg('phy8b_zq_fin_26_q14',     'assets/exams/phy8b-zq-fin-2026/q14.png',     '第14题图：过坐标原点O的正比例关系倾斜直线图像', 195);
  setImg('phy8b_zq_fin_26_q15',     'assets/exams/phy8b-zq-fin-2026/q15.png',     '第15题图：甲快递员沿长木板推箱上车与乙30°斜面推力F简化示意图', 420);
  setImg('phy8b_zq_fin_26_q17',     'assets/exams/phy8b-zq-fin-2026/q17.png',     '第17题图：某晶体在50℃熔化的温度—时间变化曲线（含AB水平段）', 290);
  setImg('phy8b_zq_fin_26_q18',     'assets/exams/phy8b-zq-fin-2026/q18.png',     '第18题图：仰卧起坐人体杠杆模型（标有支点O、重力G与肌肉拉力F）', 260);
  setImg('phy8b_zq_fin_26_q19',     'assets/exams/phy8b-zq-fin-2026/q19.png',     '第19题图：轮船经过船闸驶往上游（标有阀门A、B与闸门C、D）', 310);
  setImg('phy8b_zq_fin_26_q20',     'assets/exams/phy8b-zq-fin-2026/q20.png',     '第20题图：人拉着拉杆旅行箱静止在水平地面上（含支点O与拉力F_拉）', 240);
  setImg('phy8b_zq_fin_26_q20_ans', 'assets/exams/phy8b-zq-fin-2026/q20_ans.png', '第20题参考作图：箱子对拉杆的压力示意图F_压（作用点在接触面中点、垂直拉杆斜向下并标直角符号）', 480);
  setImg('phy8b_zq_fin_26_q21',     'assets/exams/phy8b-zq-fin-2026/q21.png',     '第21题图：水中正在上浮的塑料球情景原图', 145);
  setImg('phy8b_zq_fin_26_q21_ans', 'assets/exams/phy8b-zq-fin-2026/q21_ans.png', '第21题参考作图：上浮塑料球受力示意图（球心处竖直向上F_浮明显长于竖直向下G）', 460);
  setImg('phy8b_zq_fin_26_q22',     'assets/exams/phy8b-zq-fin-2026/q22.png',     '第22题图：水塔与自来水管连通器及水面高度h₁与四、五楼水龙头高度h₃、h₂示意图', 260);
  setImg('phy8b_zq_fin_26_q23',     'assets/exams/phy8b-zq-fin-2026/q23.png',     '第23题图：我国自主研发的四轮长航程极地漫游机器人实景图', 270);
  setImg('phy8b_zq_fin_26_q24',     'assets/exams/phy8b-zq-fin-2026/q24.png',     '第24题图：新能源汽车在充电桩旁充电示意图', 260);
  setImg('phy8b_zq_fin_26_q25',     'assets/exams/phy8b-zq-fin-2026/q25.png',     '第25题图：探究浮力影响因素图甲（A~E测力计示数3.2N、2.6N、1.2N、1.2N、1N）与图乙橡皮泥球/船对比', 680);
  setImg('phy8b_zq_fin_26_q26',     'assets/exams/phy8b-zq-fin-2026/q26.png',     '第26题图：图1水沸腾实验装置甲、99℃温度计乙、气泡丙，图2温度—时间曲线乙及图3大小试管双沸装置A/B/C', 680);
  setImg('phy8b_zq_fin_26_q27',     'assets/exams/phy8b-zq-fin-2026/q27.png',     '第27题图：杠杆平衡图甲、图乙（OA=2格挂3钩码、OB=3格）、图丙小猴小兔分萝卜漫画及自制杆秤结构图乙', 680);


// =========================================================================
  // 2026年11月济南市市中区九年级（上）期中数学真题卷（2026-2027学年）
  // 24幅 1:1 纯白底超清原卷图示 + 4幅双色矢量参考作图/辅助线图 (math9a-sz-mid-2026)
  // =========================================================================
  setImg('math9a_sz_mid_26_q1',      'assets/exams/math9a-sz-mid-2026/q1.png',      '第1题图：电风扇旋钮开关实物图与“从正面看”几何体模型图', 340);
  setImg('math9a_sz_mid_26_q1_a',    'assets/exams/math9a-sz-mid-2026/q1_a.png',    '第1题选项A：中间带一条横线的长方形视图', 140);
  setImg('math9a_sz_mid_26_q1_b',    'assets/exams/math9a-sz-mid-2026/q1_b.png',    '第1题选项B：倒“T”字形视图（主视图）', 150);
  setImg('math9a_sz_mid_26_q1_c',    'assets/exams/math9a-sz-mid-2026/q1_c.png',    '第1题选项C：圆形内部含两条竖直虚线的视图', 150);
  setImg('math9a_sz_mid_26_q1_d',    'assets/exams/math9a-sz-mid-2026/q1_d.png',    '第1题选项D：圆形内部含两条竖直实线的视图（俯视图）', 145);
  setImg('math9a_sz_mid_26_q2',      'assets/exams/math9a-sz-mid-2026/q2.png',      '第2题图：相似直角三角形 △ABC 与 △DEF（∠C = ∠F = 90°）', 260);
  setImg('math9a_sz_mid_26_q5',      'assets/exams/math9a-sz-mid-2026/q5.png',      '第5题图：以原点O为位似中心在第一象限将线段CD放大为2倍得线段AB', 280);
  setImg('math9a_sz_mid_26_q7',      'assets/exams/math9a-sz-mid-2026/q7.png',      '第7题图：小孔成像实验图（图1）与相似三角形数学模型（图2，距O分别为10cm、15cm）', 520);
  setImg('math9a_sz_mid_26_q8_a',    'assets/exams/math9a-sz-mid-2026/q8_a.png',    '第8题选项A：开口向下、过原点且对称轴在y轴右侧的抛物线', 165);
  setImg('math9a_sz_mid_26_q8_b',    'assets/exams/math9a-sz-mid-2026/q8_b.png',    '第8题选项B：开口向下、过原点且对称轴在y轴左侧的抛物线', 165);
  setImg('math9a_sz_mid_26_q8_c',    'assets/exams/math9a-sz-mid-2026/q8_c.png',    '第8题选项C：开口向上、过原点且对称轴在y轴右侧的抛物线', 165);
  setImg('math9a_sz_mid_26_q8_d',    'assets/exams/math9a-sz-mid-2026/q8_d.png',    '第8题选项D：开口向上、过原点且对称轴在y轴左侧的抛物线', 165);
  setImg('math9a_sz_mid_26_q9',      'assets/exams/math9a-sz-mid-2026/q9.png',      '第9题图：过△ABC内一点M作三边平行线形成的三个阴影小三角形', 270);
  setImg('math9a_sz_mid_26_q10',     'assets/exams/math9a-sz-mid-2026/q10.png',     '第10题图：开口向上、过点(-2, 0)且对称轴为直线x = 1的抛物线', 250);
  setImg('math9a_sz_mid_26_q14',     'assets/exams/math9a-sz-mid-2026/q14.png',     '第14题图：佳佳掷实心球的抛物线轨迹示意图（起点A在y轴正半轴，落点B在x轴正半轴）', 310);
  setImg('math9a_sz_mid_26_q15',     'assets/exams/math9a-sz-mid-2026/q15.png',     '第15题图：矩形纸片ABCD沿EF折叠，D、C对应N、M，EN延长线过B，MN交BC于G', 310);
  setImg('math9a_sz_mid_26_q15_ans', 'assets/exams/math9a-sz-mid-2026/q15_ans.png', '第15题参考思路图：标出△BNG∽△FMG（NG=2, MG=3）与△BNG∽△EAB（BN=(2/5)x）双重相似与勾股求解路径', 560);
  setImg('math9a_sz_mid_26_q17',     'assets/exams/math9a-sz-mid-2026/q17.png',     '第17题图：△ABC边AB、AC上取点D、E，连DE使∠AED = ∠B', 220);
  setImg('math9a_sz_mid_26_q18',     'assets/exams/math9a-sz-mid-2026/q18.png',     '第18题图：网格坐标系中四幅二次函数图象①②③④', 680);
  setImg('math9a_sz_mid_26_q19',     'assets/exams/math9a-sz-mid-2026/q19.png',     '第19题图：平面直角坐标系网格中的△ABC（A(-1,0)、B(-2,-1)、C(0,-3)）', 340);
  setImg('math9a_sz_mid_26_q19_ans', 'assets/exams/math9a-sz-mid-2026/q19_ans.png', '第19题参考作图：以原点O为位似中心异侧放大2倍所得红色△A₁B₁C₁（A₁(2,0)、B₁(4,2)、C₁(0,6)）及位似射线', 540);
  setImg('math9a_sz_mid_26_q20',     'assets/exams/math9a-sz-mid-2026/q20.png',     '第20题图：印有济南“趵突泉”“大明湖”“千佛山”“灵岩寺”的四张景区卡片', 660);
  setImg('math9a_sz_mid_26_q21',     'assets/exams/math9a-sz-mid-2026/q21.png',     '第21题图：抛物线y = ax² - 2x - 3a交x轴于A、B，交y轴正半轴于C及△ABC', 250);
  setImg('math9a_sz_mid_26_q22',     'assets/exams/math9a-sz-mid-2026/q22.png',     '第22题图：相似三角形测旗杆高度图①（镜面反射法）与图②（直角三角板视线法）', 520);
  setImg('math9a_sz_mid_26_q24',     'assets/exams/math9a-sz-mid-2026/q24.png',     '第24题图：抛物线y = ax² + bx + 3图1（顶点D及A、B、C）与图2（矩形EFAH与交点G）', 480);
  setImg('math9a_sz_mid_26_q24_ans', 'assets/exams/math9a-sz-mid-2026/q24_ans.png', '第24题参考辅助线图：第(2)问对称轴x=1构造等腰Rt△求E(2,3)与第(3)问正方形EFAH双解（红m=2与蓝m=4）逆时针旋转90°定位E\'', 680);
  setImg('math9a_sz_mid_26_q25',     'assets/exams/math9a-sz-mid-2026/q25.png',     '第25题图：正方形与等腰直角三角形旋转手拉手模型图1、图2与拓展迁移图3', 680);
  setImg('math9a_sz_mid_26_q25_ans', 'assets/exams/math9a-sz-mid-2026/q25_ans.png', '第25题参考辅助线图：第(2)问延长DE交CF于P用八字形证∠CPH=45°与第(3)问轨迹圆(C,4)截直线EF双解（红√6-√2与蓝√6+√2）', 680);

// =========================================================================
  // 2026年11月济南市槐荫区九年级（上）期中数学真题卷（2026-2027学年）
  // 21幅 1:1 纯白底超清原卷图示 + 4幅双色矢量参考作图 (math9a-hy-mid-2026)
  // =========================================================================
  setImg('math9a_hy_mid_26_q4',      'assets/exams/math9a-hy-mid-2026/q4.png',      '第4题图：△ABC 中 DE ∥ BC 截边 AB、AC 示意图', 250);
  setImg('math9a_hy_mid_26_q6',      'assets/exams/math9a-hy-mid-2026/q6.png',      '第6题图：倾斜角为 α 的斜坡滑雪从 A 滑到 B 示意图', 235);
  setImg('math9a_hy_mid_26_q7_a',    'assets/exams/math9a-hy-mid-2026/q7_a.png',    '第7题选项A：开口向上抛物线与斜率为正且正纵截距直线图象', 175);
  setImg('math9a_hy_mid_26_q7_b',    'assets/exams/math9a-hy-mid-2026/q7_b.png',    '第7题选项B：开口向上抛物线与斜率为负且负纵截距直线图象', 175);
  setImg('math9a_hy_mid_26_q7_c',    'assets/exams/math9a-hy-mid-2026/q7_c.png',    '第7题选项C：开口向下抛物线与斜率为正且负纵截距直线图象', 175);
  setImg('math9a_hy_mid_26_q7_d',    'assets/exams/math9a-hy-mid-2026/q7_d.png',    '第7题选项D：开口向下抛物线与斜率为负且正纵截距直线图象', 175);
  setImg('math9a_hy_mid_26_q8',      'assets/exams/math9a-hy-mid-2026/q8.png',      '第8题图：矩形 ABCD 中动点 E 在 AD 上且 CE ⊥ BD 交于 F', 250);
  setImg('math9a_hy_mid_26_q9',      'assets/exams/math9a-hy-mid-2026/q9.png',      '第9题图：标有顶点 K、B、G、E、A 与内五边形顶点 L、C、H、F、D 的五角星', 240);
  setImg('math9a_hy_mid_26_q10',     'assets/exams/math9a-hy-mid-2026/q10.png',     '第10题图：开口向下、对称轴 x=1、过点(4,0)的二次函数部分图象', 245);
  setImg('math9a_hy_mid_26_q12',     'assets/exams/math9a-hy-mid-2026/q12.png',     '第12题图：△ABC ∽ △ACD（点 D 在边 AB 上）相似三角形示意图', 280);
  setImg('math9a_hy_mid_26_q13',     'assets/exams/math9a-hy-mid-2026/q13.png',     '第13题图：正方形网格格点三角形 △ABC 求 tan B', 240);
  setImg('math9a_hy_mid_26_q14',     'assets/exams/math9a-hy-mid-2026/q14.png',     '第14题图：二次函数 y = x² - 2x + c 图象与 x 轴交于两点', 260);
  setImg('math9a_hy_mid_26_q15',     'assets/exams/math9a-hy-mid-2026/q15.png',     '第15题图：矩形 ABCD 中 E 为 BC 动点、EF ⊥ AE 交 CD 于 F', 265);
  setImg('math9a_hy_mid_26_q17',     'assets/exams/math9a-hy-mid-2026/q17.png',     '第17题图：线段 AE、BD 交于点 C 且 AB ∥ DE 的八字相似模型', 330);
  setImg('math9a_hy_mid_26_q19',     'assets/exams/math9a-hy-mid-2026/q19.png',     '第19题图：平面直角坐标系中直线 AB 与线段 OB 上点 C 及夹角 α', 360);
  setImg('math9a_hy_mid_26_q20',     'assets/exams/math9a-hy-mid-2026/q20.png',     '第20题图：平面直角坐标系正方形网格中的格点三角形 △ABC', 440);
  setImg('math9a_hy_mid_26_q20_ans', 'assets/exams/math9a-hy-mid-2026/q20_ans.png', '第20题参考作图：以原点 O 为位似中心在 y 轴左侧作出相似比为 2 的 △A₁B₁C₁（A₁(-2,-6)、B₁(-8,-4)、C₁(-4,-2)）', 580);
  setImg('math9a_hy_mid_26_q21',     'assets/exams/math9a-hy-mid-2026/q21.png',     '第21题图：登山路径折线 A-B-C 与山高 CD、坡角 α 及缆车仰角 β 示意图', 380);
  setImg('math9a_hy_mid_26_q21_ans', 'assets/exams/math9a-hy-mid-2026/q21_ans.png', '第21题参考作图：过 B 作 BE ⊥ AD、BF ⊥ CD 构造矩形 BEDF 与双直角三角形求 BE=62m、BC=700m', 600);
  setImg('math9a_hy_mid_26_q22',     'assets/exams/math9a-hy-mid-2026/q22.png',     '第22题图1与图2：某种蔬菜售价 y₁（线段）和成本 y₂（抛物线）随月份 x 变化图象', 640);
  setImg('math9a_hy_mid_26_q23',     'assets/exams/math9a-hy-mid-2026/q23.png',     '第23题图：梯形 ABCD（AD ∥ BC）对角线 BD 与点 E 在 BC 上示意图', 380);
  setImg('math9a_hy_mid_26_q24',     'assets/exams/math9a-hy-mid-2026/q24.png',     '第24题图：开口向下抛物线 y = -x² + bx + c 与坐标轴交于 A、B、C 三点', 320);
  setImg('math9a_hy_mid_26_q24_ans', 'assets/exams/math9a-hy-mid-2026/q24_ans.png', '第24题参考作图：第(2)问铅垂高法求 △BCD 最大面积 27/8 与第(3)问对称轴 x=1 上四个直角三角形点 P₁~P₄', 680);
  setImg('math9a_hy_mid_26_q25',     'assets/exams/math9a-hy-mid-2026/q25.png',     '第25题图①②③：三角形纸片 ABC 沿双等腰折痕 EF 折叠使 A 落在 BC 边点 D 处三幅探究图', 680);
  setImg('math9a_hy_mid_26_q25_ans', 'assets/exams/math9a-hy-mid-2026/q25_ans.png', '第25题参考作图：第(2)问中位线 EF ∥ BC 与 AD ⊥ BC 求 EF/BD=25/32，第(3)问菱形 AEDF 等积作高 DH ⊥ AC 求 AC=39/10', 680);

// =========================================================================
  // 2026年11月济南市天桥区/历城区统考九年级（上）期中数学真题卷（2026-2027学年）
  // 25幅 1:1 纯白底超清原卷精裁图 + 3幅双色标准矢量参考作图 (math9a-tqlc-mid-2026)
  // =========================================================================
  setImg('math9a_tqlc_mid_26_q1_stem', 'assets/exams/math9a-tqlc-mid-2026/q1_stem.png', '第1题图：水平放置的L形几何体及正面观察方向', 165);
  setImg('math9a_tqlc_mid_26_q1_a',    'assets/exams/math9a-tqlc-mid-2026/q1_a.png',    '第1题选项A：长方形左侧含一条竖直虚线', 150);
  setImg('math9a_tqlc_mid_26_q1_b',    'assets/exams/math9a-tqlc-mid-2026/q1_b.png',    '第1题选项B：长方形左侧含一条竖直实线', 150);
  setImg('math9a_tqlc_mid_26_q1_c',    'assets/exams/math9a-tqlc-mid-2026/q1_c.png',    '第1题选项C：L形轮廓图（无内部分割线）', 130);
  setImg('math9a_tqlc_mid_26_q1_d',    'assets/exams/math9a-tqlc-mid-2026/q1_d.png',    '第1题选项D：L形轮廓图（含水平分割实线）', 130);
  setImg('math9a_tqlc_mid_26_q3',      'assets/exams/math9a-tqlc-mid-2026/q3.png',      '第3题图：△ABC 中 DE ∥ BC（AD : DB = 2 : 3，AE = 4）', 200);
  setImg('math9a_tqlc_mid_26_q5',      'assets/exams/math9a-tqlc-mid-2026/q5.png',      '第5题图：方格纸格点上的相似四边形 ABCD 与四边形 EFGH', 420);
  setImg('math9a_tqlc_mid_26_q7',      'assets/exams/math9a-tqlc-mid-2026/q7.png',      '第7题图：△ABC 及 AC 边上一点 P（连结 BP）', 280);
  setImg('math9a_tqlc_mid_26_q8_a',    'assets/exams/math9a-tqlc-mid-2026/q8_a.png',    '第8题选项A：开口向上抛物线与斜率为负的直线', 155);
  setImg('math9a_tqlc_mid_26_q8_b',    'assets/exams/math9a-tqlc-mid-2026/q8_b.png',    '第8题选项B：开口向下抛物线与斜率为正的直线', 155);
  setImg('math9a_tqlc_mid_26_q8_c',    'assets/exams/math9a-tqlc-mid-2026/q8_c.png',    '第8题选项C：开口向上对称轴在y轴右侧抛物线与正截距直线', 155);
  setImg('math9a_tqlc_mid_26_q8_d',    'assets/exams/math9a-tqlc-mid-2026/q8_d.png',    '第8题选项D：开口向上对称轴在y轴右侧抛物线与负截距正斜率直线', 155);
  setImg('math9a_tqlc_mid_26_q9',      'assets/exams/math9a-tqlc-mid-2026/q9.png',      '第9题图：等腰 △ABC 中尺规作 ∠ABC 平分线 BM 交 AC 于 D', 210);
  setImg('math9a_tqlc_mid_26_q10',     'assets/exams/math9a-tqlc-mid-2026/q10.png',     '第10题图：顶点 P(1, n)、开口向下、与 x 轴交于 A、B 的抛物线', 260);
  setImg('math9a_tqlc_mid_26_q13',     'assets/exams/math9a-tqlc-mid-2026/q13.png',     '第13题图：边长 100 cm、竖直对角线 120 cm 的古典园林菱形空窗', 320);
  setImg('math9a_tqlc_mid_26_q14',     'assets/exams/math9a-tqlc-mid-2026/q14.png',     '第14题图：点光源 O 经胶片 AB 投影至平行屏幕 CD 的中心投影示意图', 380);
  setImg('math9a_tqlc_mid_26_q15',     'assets/exams/math9a-tqlc-mid-2026/q15.png',     '第15题图：矩形 ABCD 中动点 E 与平行四边形 BEFG 几何构型', 270);
  setImg('math9a_tqlc_mid_26_q17',     'assets/exams/math9a-tqlc-mid-2026/q17.png',     '第17题图：菱形 ABCD 边 AD、CD 上的点 E、F 及连线 AF、CE', 280);
  setImg('math9a_tqlc_mid_26_q18',     'assets/exams/math9a-tqlc-mid-2026/q18.png',     '第18题图：平面直角坐标系网格中的 △ABC（A(1,1)、B(3,1)、C(2,3)）', 360);
  setImg('math9a_tqlc_mid_26_q18_ans', 'assets/exams/math9a-tqlc-mid-2026/q18_ans.png', '第18题参考作图：位似图形 △A₁B₁C₁ 及第一象限唯一等腰直角点 Q(8,4)', 540);
  setImg('math9a_tqlc_mid_26_q19',     'assets/exams/math9a-tqlc-mid-2026/q19.png',     '第19题图：Rt△ABC 与 Rt△ACD（∠B = ∠ACD = 90°，AC 平分 ∠BAD）', 280);
  setImg('math9a_tqlc_mid_26_q20',     'assets/exams/math9a-tqlc-mid-2026/q20.png',     '第20题图：所抽学生参加四类特色课人数不完整条形统计图与扇形统计图', 660);
  setImg('math9a_tqlc_mid_26_q20_ans', 'assets/exams/math9a-tqlc-mid-2026/q20_ans.png', '第20题(2)参考补全：各类特色课人数完整条形统计图（艺术 = 16人）', 520);
  setImg('math9a_tqlc_mid_26_q22',     'assets/exams/math9a-tqlc-mid-2026/q22.png',     '第22题图：测量校园景观塔高度的四种方案示意图（影子、镜面、标杆、自制工具）', 680);
  setImg('math9a_tqlc_mid_26_q23',     'assets/exams/math9a-tqlc-mid-2026/q23.png',     '第23题图：Rt△ABC 动点 P、Q 运动示意图及备用图', 540);
  setImg('math9a_tqlc_mid_26_q24',     'assets/exams/math9a-tqlc-mid-2026/q24.png',     '第24题图：抛物线 y = ax² + bx - 3 综合探究图 1（AD ⊥ AC）与图 2（PE ⊥ AC）', 620);
  setImg('math9a_tqlc_mid_26_q25',     'assets/exams/math9a-tqlc-mid-2026/q25.png',     '第25题图：正方形垂直等长、矩形折叠与 120° 等腰三角形探究图 1、图 2、图 3', 680);
  setImg('math9a_tqlc_mid_26_q25_ans', 'assets/exams/math9a-tqlc-mid-2026/q25_ans.png', '第25题(3)参考补全图形：锐角 60° 的两种有效构图（均得 DG = 3√19 / 19）', 680);

// =========================================================================
  // 2026年11月济南市高新区九年级（上）期中数学真题卷（2026-2027学年）
  // 24幅 1:1 纯白底超清原卷图示 + 5幅双色矢量参考作图 (math9a-gx-mid-2026)
  // =========================================================================
  setImg('math9a_gx_mid_26_q3',      'assets/exams/math9a-gx-mid-2026/q3.png',      '第3题图：深圳市博物馆收藏的钧瓷月白釉碗实景图', 230);
  setImg('math9a_gx_mid_26_q4',      'assets/exams/math9a-gx-mid-2026/q4.png',      '第4题图：图①绿植花架实景与图②侧面抽象几何图（AB ∥ CD ∥ EF）', 220);
  setImg('math9a_gx_mid_26_q5',      'assets/exams/math9a-gx-mid-2026/q5.png',      '第5题图：以点 O 为位似中心的位似图形 △ABC 与 △DEF', 220);
  setImg('math9a_gx_mid_26_q7',      'assets/exams/math9a-gx-mid-2026/q7.png',      '第7题原图：△ABC 中 ∠A = 65°，AB = 6，AC = 3', 185);
  setImg('math9a_gx_mid_26_q7_a',    'assets/exams/math9a-gx-mid-2026/q7_a.png',    '第7题选项A：含公共角 ∠B 且截角为 65° 的阴影三角形', 175);
  setImg('math9a_gx_mid_26_q7_b',    'assets/exams/math9a-gx-mid-2026/q7_b.png',    '第7题选项B：含公共角 ∠B 且 BC 边截角为 65° 的阴影三角形', 175);
  setImg('math9a_gx_mid_26_q7_c',    'assets/exams/math9a-gx-mid-2026/q7_c.png',    '第7题选项C：含公共角 ∠B 且两边长为 4 与 2 的阴影三角形', 175);
  setImg('math9a_gx_mid_26_q7_d',    'assets/exams/math9a-gx-mid-2026/q7_d.png',    '第7题选项D：含公共角 ∠A = 65° 且两边长为 1 与 2 的阴影三角形', 175);
  setImg('math9a_gx_mid_26_q8',      'assets/exams/math9a-gx-mid-2026/q8.png',      '第8题图：盛水玻璃瓶（瓶高 AB = 10 cm，液面高度 AC = ? cm）', 210);
  setImg('math9a_gx_mid_26_q9',      'assets/exams/math9a-gx-mid-2026/q9.png',      '第9题图：坐标系中正方形 ABCD（B(-2,1)、C(2,0)）与过点 D 的抛物线', 260);
  setImg('math9a_gx_mid_26_q10',     'assets/exams/math9a-gx-mid-2026/q10.png',     '第10题图：矩形 ABCD 沿 BF 折叠点 C 落于 E 及动点 M、EN ⊥ BM 于 H', 245);
  setImg('math9a_gx_mid_26_q11',     'assets/exams/math9a-gx-mid-2026/q11.png',     '第11题图：华州皮影戏“灯影”表演实景图', 235);
  setImg('math9a_gx_mid_26_q13',     'assets/exams/math9a-gx-mid-2026/q13.png',     '第13题图：开口向上抛物线部分图象（对称轴 x = 1，x 轴交点 A(3,0)）', 215);
  setImg('math9a_gx_mid_26_q14',     'assets/exams/math9a-gx-mid-2026/q14.png',     '第14题图：△ABC 中 AB = 8 cm、AC = 16 cm 及双动点 P、Q 示意图', 240);
  setImg('math9a_gx_mid_26_q15',     'assets/exams/math9a-gx-mid-2026/q15.png',     '第15题图：开口向下抛物线（顶点 A(-1/3,n)，x 轴一交点位于 0 和 1 之间）', 215);
  setImg('math9a_gx_mid_26_q17',     'assets/exams/math9a-gx-mid-2026/q17.png',     '第17题图：路灯灯杆 CD 与小光站立位置 AB 示意图', 265);
  setImg('math9a_gx_mid_26_q17_ans', 'assets/exams/math9a-gx-mid-2026/q17_ans.png', '第17题参考作图：连接 CA 并延长交地面于点 E 得影长 BE，由 △EAB ∽ △ECD 求得 CD = 4.8 m', 540);
  setImg('math9a_gx_mid_26_q18',     'assets/exams/math9a-gx-mid-2026/q18.png',     '第18题图：△ABC 中边 BD 交 AC 于点 D（∠ABD = ∠C）', 260);
  setImg('math9a_gx_mid_26_q19',     'assets/exams/math9a-gx-mid-2026/q19.png',     '第19题图：方格纸平面直角坐标系中的位似图形 △OAB 与 △O₁A₁B₁', 430);
  setImg('math9a_gx_mid_26_q19_ans', 'assets/exams/math9a-gx-mid-2026/q19_ans.png', '第19题参考作图：红虚线三线共点标出位似中心 P(-5,-1)，蓝实线作出同侧 2:1 位似图形 △OA₂B₂', 580);
  setImg('math9a_gx_mid_26_q20',     'assets/exams/math9a-gx-mid-2026/q20.png',     '第20题图：京剧“踢枪”实景（图1）与花枪抛物线轨迹坐标系（图2）', 520);
  setImg('math9a_gx_mid_26_q21',     'assets/exams/math9a-gx-mid-2026/q21.png',     '第21题图：图① △ABC 中 DE ∥ BC 及图② △ADE 绕点 A 顺时针旋转示意图', 460);
  setImg('math9a_gx_mid_26_q22',     'assets/exams/math9a-gx-mid-2026/q22.png',     '第22题图：平面直角坐标系 [-5,5]×[-5,5] 空白网格作图区', 310);
  setImg('math9a_gx_mid_26_q22_ans', 'assets/exams/math9a-gx-mid-2026/q22_ans.png', '第22题参考作图：抛物线 y = x² - 2x - 3 图象、0 < x < 3 值域蓝段及切线 y = x - 21/4', 540);
  setImg('math9a_gx_mid_26_q23',     'assets/exams/math9a-gx-mid-2026/q23.png',     '第23题图：利用 25 m 旧围墙 MN 围成矩形花园 ABCD（墙 CD 留 2 m 入口）', 235);
  setImg('math9a_gx_mid_26_q24',     'assets/exams/math9a-gx-mid-2026/q24.png',     '第24题图：抛物线与坐标轴交于 A、B、C（含主图 PN ⊥ BC 与备用图）', 520);
  setImg('math9a_gx_mid_26_q24_ans', 'assets/exams/math9a-gx-mid-2026/q24_ans.png', '第24题参考作图：第(2)问铅垂高 PM 最大 9/4 得 PN = 9√2/8 与第(3)问 ∠QAB = 45° 双解 Q₁(2,1)、Q₂(4,-3)', 680);
  setImg('math9a_gx_mid_26_q25',     'assets/exams/math9a-gx-mid-2026/q25.png',     '第25题图1、图2、图3：矩形与平行四边形内放置三角板 EFG 综合探究三图', 680);
  setImg('math9a_gx_mid_26_q25_ans', 'assets/exams/math9a-gx-mid-2026/q25_ans.png', '第25题参考作图：图2作 FH ⊥ AD 构造一线三垂直求 BG = 6√3 - 4 与图3作双垂线证双相似求 EG/EF = 7/10', 680);

// =========================================================================
  // 2026年11月济南市历下区七年级（上）期中数学真题卷（2026-2027学年）
  // 19幅 1:1 纯白底超清原卷精裁图 + 2幅双色标准矢量参考作图 (math7a-lx-mid-2026)
  // =========================================================================
  setImg('math7a_lx_mid_26_q2_stem', 'assets/exams/math7a-lx-mid-2026/q2_stem.png', '第2题图：竖直平面沿平行于轴线方向截圆柱示意图', 170);
  setImg('math7a_lx_mid_26_q2_a',    'assets/exams/math7a-lx-mid-2026/q2_a.png',    '第2题选项A：长方形截面', 120);
  setImg('math7a_lx_mid_26_q2_b',    'assets/exams/math7a-lx-mid-2026/q2_b.png',    '第2题选项B：平行四边形截面', 135);
  setImg('math7a_lx_mid_26_q2_c',    'assets/exams/math7a-lx-mid-2026/q2_c.png',    '第2题选项C：曲边鼓形截面', 120);
  setImg('math7a_lx_mid_26_q2_d',    'assets/exams/math7a-lx-mid-2026/q2_d.png',    '第2题选项D：圆形截面', 110);
  setImg('math7a_lx_mid_26_q3',      'assets/exams/math7a-lx-mid-2026/q3.png',      '第3题图：某品牌六棱柱形茶叶包装盒示意图', 130);
  setImg('math7a_lx_mid_26_q4_stem', 'assets/exams/math7a-lx-mid-2026/q4_stem.png', '第4题图：长方形及其右侧竖直旋转虚线轴', 100);
  setImg('math7a_lx_mid_26_q4_a',    'assets/exams/math7a-lx-mid-2026/q4_a.png',    '第4题选项A：圆柱', 125);
  setImg('math7a_lx_mid_26_q4_b',    'assets/exams/math7a-lx-mid-2026/q4_b.png',    '第4题选项B：正方体', 135);
  setImg('math7a_lx_mid_26_q4_c',    'assets/exams/math7a-lx-mid-2026/q4_c.png',    '第4题选项C：三棱柱', 120);
  setImg('math7a_lx_mid_26_q4_d',    'assets/exams/math7a-lx-mid-2026/q4_d.png',    '第4题选项D：球体', 120);
  setImg('math7a_lx_mid_26_q8',      'assets/exams/math7a-lx-mid-2026/q8.png',      '第8题图：有理数 a、0、b 在数轴上的对应点位置（a < 0 < b 且 |a| > |b|）', 300);
  setImg('math7a_lx_mid_26_q9',      'assets/exams/math7a-lx-mid-2026/q9.png',      '第9题图：输入 x、y 分别经 ( )³ 与 ( )⁴ 运算后相乘输出的“数值转换机”示意图', 520);
  setImg('math7a_lx_mid_26_q13',     'assets/exams/math7a-lx-mid-2026/q13.png',     '第13题图：印有“泉、城、风、光、如、画”六字的正方体表面展开图', 200);
  setImg('math7a_lx_mid_26_q15',     'assets/exams/math7a-lx-mid-2026/q15.png',     '第15题图：1 张大正方形卡片与 3 张长 7 宽 4 小长方形卡片摆放示意图（标有 m、n）', 210);
  setImg('math7a_lx_mid_26_q19',     'assets/exams/math7a-lx-mid-2026/q19.png',     '第19题图：5 个小立方块搭成的立体几何体及从正面、左面、上面看空白 4×4 网格', 640);
  setImg('math7a_lx_mid_26_q19_ans', 'assets/exams/math7a-lx-mid-2026/q19_ans.png', '第19题(1)参考作图：从正面看（左2中1右1）、从左面看（左2右1）、从上面看（上3下左1）标准阴影图', 640);
  setImg('math7a_lx_mid_26_q22',     'assets/exams/math7a-lx-mid-2026/q22.png',     '第22题图：长方形儿童活动区设计方案（半径 x 扇形沙池区、直角边 2x 与 x 攀爬区及休息区）', 290);
  setImg('math7a_lx_mid_26_q23',     'assets/exams/math7a-lx-mid-2026/q23.png',     '第23题图：2026 年 9 月份月历表（图 1）与纵向三格“目”字形框 a、b、c（图 2）', 540);
  setImg('math7a_lx_mid_26_q25',     'assets/exams/math7a-lx-mid-2026/q25.png',     '第25题图：折线分层摆放的盆栽示意图（第 1～4 层）与备用图', 580);
  setImg('math7a_lx_mid_26_q25_ans', 'assets/exams/math7a-lx-mid-2026/q25_ans.png', '第25题(2)参考作图：类比折线分层图解 1³ + 2³ + 3³ + …… + n³ = [n(n + 1) / 2]²', 660);

// =========================================================================
  // Paper #297: 2025年11月济南市章丘区九年级（上）期中化学真题卷（2025-2026学年）
  // 22幅 1:1 原卷纯白底超清图示
  // =========================================================================
  setImg('chem9a_zq_mid_25_q3_a',  'assets/exams/chem9a-zq-mid-2025/q3_a.png',  '第3题选项A：在量筒中溶解氯化钠', 105);
  setImg('chem9a_zq_mid_25_q3_b',  'assets/exams/chem9a-zq-mid-2025/q3_b.png',  '第3题选项B：托盘天平左码右物称量固体药品', 165);
  setImg('chem9a_zq_mid_25_q3_c',  'assets/exams/chem9a-zq-mid-2025/q3_c.png',  '第3题选项C：瓶塞正放倾倒液体药品', 155);
  setImg('chem9a_zq_mid_25_q3_d',  'assets/exams/chem9a-zq-mid-2025/q3_d.png',  '第3题选项D：用手轻轻扇动闻气体气味', 150);
  setImg('chem9a_zq_mid_25_q6',    'assets/exams/chem9a-zq-mid-2025/q6.png',    '第6题图：硒元素周期表信息框（34 Se 硒 78.96）及①②③④粒子结构示意图', 450);
  setImg('chem9a_zq_mid_25_q7',    'assets/exams/chem9a-zq-mid-2025/q7.png',    '第7题图：①硫在氧气中燃烧、②硫在空气中燃烧、③铁丝在氧气中燃烧三集气瓶装置图', 490);
  setImg('chem9a_zq_mid_25_q9',    'assets/exams/chem9a-zq-mid-2025/q9.png',    '第9题图：图甲气压传感器测过氧化氢分解装置及图乙加入猪肝块、土豆块压强—时间曲线', 680);
  setImg('chem9a_zq_mid_25_q10',   'assets/exams/chem9a-zq-mid-2025/q10.png',   '第10题图：CO₂与H₂合成甲醇（CH₃OH）及水分解循环反应流程图', 340);
  setImg('chem9a_zq_mid_25_q11',   'assets/exams/chem9a-zq-mid-2025/q11.png',   '第11题图：二氧化碳转化甲醇纳米纤维催化微观示意图（甲+乙→丙+丁及原子图例）', 590);
  setImg('chem9a_zq_mid_25_q12_a', 'assets/exams/chem9a-zq-mid-2025/q12_a.png', '第12题选项A：碳原子总数随反应时间保持不变的水平直线图像', 165);
  setImg('chem9a_zq_mid_25_q12_b', 'assets/exams/chem9a-zq-mid-2025/q12_b.png', '第12题选项B：电解水生成H₂与O₂气体质量随时间变化图像（标示2与1）', 170);
  setImg('chem9a_zq_mid_25_q12_c', 'assets/exams/chem9a-zq-mid-2025/q12_c.png', '第12题选项C：有催化剂与无催化剂分解等量过氧化氢生成O₂质量随时间变化图像', 165);
  setImg('chem9a_zq_mid_25_q12_d', 'assets/exams/chem9a-zq-mid-2025/q12_d.png', '第12题选项D：加热高锰酸钾固体质量随时间变化折线图像（标示a、m、n、b）', 170);
  setImg('chem9a_zq_mid_25_q13_a', 'assets/exams/chem9a-zq-mid-2025/q13_a.png', '第13题选项A：短进长出排水入量筒收集并测定氧气体积装置', 195);
  setImg('chem9a_zq_mid_25_q13_b', 'assets/exams/chem9a-zq-mid-2025/q13_b.png', '第13题选项B：两支盛5mL 5% H₂O₂溶液试管对比加入MnO₂实验', 195);
  setImg('chem9a_zq_mid_25_q13_c', 'assets/exams/chem9a-zq-mid-2025/q13_c.png', '第13题选项C：100mL空气与足量木炭配25mL水注射器及气球装置', 180);
  setImg('chem9a_zq_mid_25_q13_d', 'assets/exams/chem9a-zq-mid-2025/q13_d.png', '第13题选项D：手捂烧瓶连接关闭弹簧夹的盛水集气瓶观察玻璃管水柱装置', 195);
  setImg('chem9a_zq_mid_25_q15',   'assets/exams/chem9a-zq-mid-2025/q15.png',   '第15题图：无色气体X组成探究串联装置（A澄清石灰水→B碱石灰→气体燃烧装置→C浓硫酸→D澄清石灰水→后续装置）', 600);
  setImg('chem9a_zq_mid_25_q17',   'assets/exams/chem9a-zq-mid-2025/q17.png',   '第17题图：煤综合利用获得甲烷简化工艺流程图（煤→反应室1→反应室2→反应室3→CH₄）', 470);
  setImg('chem9a_zq_mid_25_q18',   'assets/exams/chem9a-zq-mid-2025/q18.png',   '第18题图：实验室气体制取与收集装置A、B、C、D、E、F（含标号①②、多孔隔板、压强传感器与弹簧夹）', 680);
  setImg('chem9a_zq_mid_25_q19',   'assets/exams/chem9a-zq-mid-2025/q19.png',   '第19题图：验证质量守恒定律三套装置（图1硫酸铜与铁钉、图2陶土网上镁条、图3玻璃管镁粉配气球）', 680);
  setImg('chem9a_zq_mid_25_q20',   'assets/exams/chem9a-zq-mid-2025/q20.png',   '第20题图：模拟自来水厂净水及制蒸馏水流程图（河水→A物质静置沉淀→操作①→液体C/泥沙→操作②→液体D→操作③→蒸馏水）', 660);

  // =========================================================================
  // Paper #298: 2026年11月济南市章丘区九年级（上）期中数学真题卷（2026-2027学年）
  // 23幅纯白底超清原卷图示 + 3幅双色标准矢量参考作图 (math9a-zq-mid-2026)
  // =========================================================================
  setImg('math9a_zq_mid_26_q1_stem', 'assets/exams/math9a-zq-mid-2026/q1_stem.png', '第1题原图：顶部带斜切凹槽的立体几何体', 145);
  setImg('math9a_zq_mid_26_q1_a',    'assets/exams/math9a-zq-mid-2026/q1_a.png',    '第1题选项A：带水平实线的长方形', 120);
  setImg('math9a_zq_mid_26_q1_b',    'assets/exams/math9a-zq-mid-2026/q1_b.png',    '第1题选项B：带竖直实线的长方形（俯视图）', 120);
  setImg('math9a_zq_mid_26_q1_c',    'assets/exams/math9a-zq-mid-2026/q1_c.png',    '第1题选项C：带水平虚线的长方形（左视图）', 120);
  setImg('math9a_zq_mid_26_q1_d',    'assets/exams/math9a-zq-mid-2026/q1_d.png',    '第1题选项D：带斜切凹槽的主视图', 120);
  setImg('math9a_zq_mid_26_q2',      'assets/exams/math9a-zq-mid-2026/q2.png',      '第2题图：AC 与 BD 交于点 O 构成的 △AOB 与 △COD', 210);
  setImg('math9a_zq_mid_26_q3',      'assets/exams/math9a-zq-mid-2026/q3.png',      '第3题图：三条平行线 l₁ ∥ l₂ ∥ l₃ 截两条直线于 A、D、F 与 B、C、E', 190);
  setImg('math9a_zq_mid_26_q8_a',    'assets/exams/math9a-zq-mid-2026/q8_a.png',    '第8题选项A：开口向上抛物线与斜率为负、纵截距为正直线', 175);
  setImg('math9a_zq_mid_26_q8_b',    'assets/exams/math9a-zq-mid-2026/q8_b.png',    '第8题选项B：开口向下对称轴在右抛物线与斜率为负、纵截距为正直线', 175);
  setImg('math9a_zq_mid_26_q8_c',    'assets/exams/math9a-zq-mid-2026/q8_c.png',    '第8题选项C：开口向下抛物线与斜率为正、纵截距为负直线', 175);
  setImg('math9a_zq_mid_26_q8_d',    'assets/exams/math9a-zq-mid-2026/q8_d.png',    '第8题选项D：开口向上对称轴在右抛物线与斜率为正、纵截距为正直线', 175);
  setImg('math9a_zq_mid_26_q9',      'assets/exams/math9a-zq-mid-2026/q9.png',      '第9题图：△ABC 角平分线 CD 与尺规作等角射线 BN 交于 M', 235);
  setImg('math9a_zq_mid_26_q10',     'assets/exams/math9a-zq-mid-2026/q10.png',     '第10题图：矩形纸片 ABCD 两次翻折（折痕 BM、CE 及延长 EF 交 BM 于 P）', 260);
  setImg('math9a_zq_mid_26_q13',     'assets/exams/math9a-zq-mid-2026/q13.png',     '第13题图：海螺剖面结构与黄金分割线段 AB（点 C 满足 AC > BC）', 195);
  setImg('math9a_zq_mid_26_q14',     'assets/exams/math9a-zq-mid-2026/q14.png',     '第14题图：靠 12 m 住房墙围矩形羊圈（垂直墙一边留 1 m 门）', 245);
  setImg('math9a_zq_mid_26_q15',     'assets/exams/math9a-zq-mid-2026/q15.png',     '第15题图：二次函数部分图象（对称轴 x = 1/2，经过点 (2, 0)）', 210);
  setImg('math9a_zq_mid_26_q17',     'assets/exams/math9a-zq-mid-2026/q17.png',     '第17题图：菱形 ABCD 边 BC、CD 上点 E、F（CE = CF）及线段 AE、AF', 260);
  setImg('math9a_zq_mid_26_q18',     'assets/exams/math9a-zq-mid-2026/q18.png',     '第18题图：方格纸平面直角坐标系中的位似格点三角形 △ABC 与 △A₁B₁C₁', 360);
  setImg('math9a_zq_mid_26_q18_ans', 'assets/exams/math9a-zq-mid-2026/q18_ans.png', '第18题参考作图：红虚线三线共点定位位似中心 P(0,0)（相似比2:1）与蓝实线 1:2 缩小 △AB₂C₂', 460);
  setImg('math9a_zq_mid_26_q20',     'assets/exams/math9a-zq-mid-2026/q20.png',     '第20题图：路灯 PO = 8 m 照射下铭铭在 A、B 两处的中心投影示意图', 310);
  setImg('math9a_zq_mid_26_q21',     'assets/exams/math9a-zq-mid-2026/q21.png',     '第21题图：校园数学文化节四类游戏盲盒卡片（幻方、数独、华容道、鲁班锁）', 580);
  setImg('math9a_zq_mid_26_q22',     'assets/exams/math9a-zq-mid-2026/q22.png',     '第22题图：正方形 ABCD 中 M 在 BC 上、F 为 AM 中点且 EF ⊥ AM 交 CD 于 N、交 AD 延长线于 E', 240);
  setImg('math9a_zq_mid_26_q24',     'assets/exams/math9a-zq-mid-2026/q24.png',     '第24题图：抛物线 y = -x² + bx + c 与坐标轴交于 A、B、C（图 1 及含对称轴虚线的备用图）', 540);
  setImg('math9a_zq_mid_26_q24_ans', 'assets/exams/math9a-zq-mid-2026/q24_ans.png', '第24题参考作图：第(2)问铅垂相似 EG = 2 得双解 E₁(-1,4)、E₂(-2,3) 与第(3)问对称轴 x = -1 上菱形五解 M₁～M₅', 680);
  setImg('math9a_zq_mid_26_q25',     'assets/exams/math9a-zq-mid-2026/q25.png',     '第25题图1、图2、图3：正方形与矩形对角线动点 E、CG ⊥ AC 及 ∠EBF = 90° 综合探究三图', 660);
  setImg('math9a_zq_mid_26_q25_ans', 'assets/exams/math9a-zq-mid-2026/q25_ans.png', '第25题参考作图：第(2)问 △ABE ∽ △CBF 得 AE = 2CF 与第(3)问 BECF 轴对称筝形 BF = √5 及矩形 BF = 4√5/5 双解', 680);

  // =========================================================================
  // Paper #299: 2025年11月济南市历下区九年级（上）期中数学真题卷（2025-2026学年）
  // 26幅 1:1 原卷纯白底超清精裁图 + 4幅双色矢量参考作图 (math9a-lx-mid-2025)
  // =========================================================================
  setImg('math9a_lx_mid_25_q1_stem', 'assets/exams/math9a-lx-mid-2025/q1_stem.png', '第1题图：带顶部纵向凹槽的钢块零件立体图（标示正面方向）', 165);
  setImg('math9a_lx_mid_25_q1_a',    'assets/exams/math9a-lx-mid-2025/q1_a.png',    '第1题选项A：矩形中间一条横向实线', 125);
  setImg('math9a_lx_mid_25_q1_b',    'assets/exams/math9a-lx-mid-2025/q1_b.png',    '第1题选项B：凹字形视图（主视图）', 130);
  setImg('math9a_lx_mid_25_q1_c',    'assets/exams/math9a-lx-mid-2025/q1_c.png',    '第1题选项C：矩形中间一条横向虚线（左视图）', 125);
  setImg('math9a_lx_mid_25_q1_d',    'assets/exams/math9a-lx-mid-2025/q1_d.png',    '第1题选项D：三条竖向分隔矩形（俯视图）', 115);
  setImg('math9a_lx_mid_25_q2',      'assets/exams/math9a-lx-mid-2025/q2.png',      '第2题图：五线谱五条等距平行线被直线 l 截得交点 A、B、C', 210);
  setImg('math9a_lx_mid_25_q3',      'assets/exams/math9a-lx-mid-2025/q3.png',      '第3题图：△ABC 中点 P 在边 AB 上且 △ACP ∽ △ABC', 180);
  setImg('math9a_lx_mid_25_q6',      'assets/exams/math9a-lx-mid-2025/q6.png',      '第6题图：鹦鹉螺等角螺线实景与黄金分割点 P（AP > BP）示意图', 380);
  setImg('math9a_lx_mid_25_q7',      'assets/exams/math9a-lx-mid-2025/q7.png',      '第7题图：△ABC 沿 BC 平移得 △DEF 及重叠阴影三角形 △GEC', 280);
  setImg('math9a_lx_mid_25_q8_a',    'assets/exams/math9a-lx-mid-2025/q8_a.png',    '第8题选项A：下降直线交 y 轴负半轴与一、三象限双曲线', 175);
  setImg('math9a_lx_mid_25_q8_b',    'assets/exams/math9a-lx-mid-2025/q8_b.png',    '第8题选项B：上升直线交 y 轴正半轴与二、四象限双曲线', 175);
  setImg('math9a_lx_mid_25_q8_c',    'assets/exams/math9a-lx-mid-2025/q8_c.png',    '第8题选项C：上升直线交 y 轴正半轴与一、三象限双曲线', 175);
  setImg('math9a_lx_mid_25_q8_d',    'assets/exams/math9a-lx-mid-2025/q8_d.png',    '第8题选项D：下降直线交 y 轴正半轴与二、四象限双曲线', 175);
  setImg('math9a_lx_mid_25_q9',      'assets/exams/math9a-lx-mid-2025/q9.png',      '第9题图：▱ABCD 对角线交于 O，连 OE 交 CD 于 F', 250);
  setImg('math9a_lx_mid_25_q10',     'assets/exams/math9a-lx-mid-2025/q10.png',     '第10题图：第一象限矩形 OABC 与反比例函数 y = 1/x 交于 D、E', 245);
  setImg('math9a_lx_mid_25_q13',     'assets/exams/math9a-lx-mid-2025/q13.png',     '第13题图：底面为正方形的长方体三视图（主/左宽 2√2、高 1，俯视斜放正方形）', 360);
  setImg('math9a_lx_mid_25_q14',     'assets/exams/math9a-lx-mid-2025/q14.png',     '第14题图：平行于 x 轴直线 l 交 y = k₁/x 与 y = k₂/x 于 A、B 及 △OAB', 280);
  setImg('math9a_lx_mid_25_q15',     'assets/exams/math9a-lx-mid-2025/q15.png',     '第15题图：△ABC 内作角平分线 AD 及 AD 垂直平分线 PQ 交 BC 延长线于 E', 300);
  setImg('math9a_lx_mid_25_q16',     'assets/exams/math9a-lx-mid-2025/q16.png',     '第16题图：地面竖直立柱 AB、CD、EF 及影子 BG、DH 示意图', 460);
  setImg('math9a_lx_mid_25_q16_ans', 'assets/exams/math9a-lx-mid-2025/q16_ans.png', '第16题参考作图：红虚线延长 GA、HC 交于中心投影点光源 P，连 PE 得蓝影 FM', 660);
  setImg('math9a_lx_mid_25_q17',     'assets/exams/math9a-lx-mid-2025/q17.png',     '第17题图：线段 AB 与 CD 相交于点 P 构成 △APC 与 △BPD', 235);
  setImg('math9a_lx_mid_25_q18',     'assets/exams/math9a-lx-mid-2025/q18.png',     '第18题图：平面直角坐标系 [-6, 6]×[-6, 6] 网格与 △ABC', 340);
  setImg('math9a_lx_mid_25_q18_ans', 'assets/exams/math9a-lx-mid-2025/q18_ans.png', '第18题参考作图：以原点 O 为中心在 y 轴右侧作 2:1 位似图形 △A₁B₁C₁（A₁(4,-4)、B₁(6,0)、C₁(2,2)）', 560);
  setImg('math9a_lx_mid_25_q21',     'assets/exams/math9a-lx-mid-2025/q21.png',     '第21题图：Rt△ABC（∠B = 90°，AB = 8，AC = 10）中双动点 M、N', 285);
  setImg('math9a_lx_mid_25_q22',     'assets/exams/math9a-lx-mid-2025/q22.png',     '第22题图：反比例函数 y = m/x 与一次函数 y = kx + b 交于 A、B 两点', 285);
  setImg('math9a_lx_mid_25_q23',     'assets/exams/math9a-lx-mid-2025/q23.png',     '第23题图：济南超然楼实景与两次立标杆测量高度几何示意图（A、B、C、D、Q、E、F、P）', 520);
  setImg('math9a_lx_mid_25_q24',     'assets/exams/math9a-lx-mid-2025/q24.png',     '第24题图1与图2：△ABC 外作平行线交于 E 及中点 F 引平行线交 AC 于 G 综合几何图', 640);
  setImg('math9a_lx_mid_25_q24_ans', 'assets/exams/math9a-lx-mid-2025/q24_ans.png', '第24题(2)参考解析图：蓝影 ▱AGFE 导边证 △ABG ∽ △CAE（SAS）与红影 △HAG ∽ △HBA（AA）', 680);
  setImg('math9a_lx_mid_25_q25',     'assets/exams/math9a-lx-mid-2025/q25.png',     '第25题图1与图2：一次函数 y = x + 3 与反比例函数 y = k/x 面积比及等线段压轴双图', 660);
  setImg('math9a_lx_mid_25_q25_ans', 'assets/exams/math9a-lx-mid-2025/q25_ans.png', '第25题(2)参考解析图：左图面积比双解 B₁(4,1)/B₂(-6,-2/3)，右图正方形 APCQ 配 HL 全等求 D(-12/5,-5/3)', 680);

  // =========================================================================
  // Paper #300: 2026年11月济南市槐荫区七年级（上）期中数学真题卷（2026-2027学年）
  // 14幅 1:1 纯白底超清原卷精裁图 + 3幅双色标准矢量参考作图 (math7a-hy-mid-2026)
  // =========================================================================
  setImg('math7a_hy_mid_26_q4_a',    'assets/exams/math7a-hy-mid-2026/q4_a.png',    '第4题选项A：正方体', 115);
  setImg('math7a_hy_mid_26_q4_b',    'assets/exams/math7a-hy-mid-2026/q4_b.png',    '第4题选项B：三棱柱', 105);
  setImg('math7a_hy_mid_26_q4_c',    'assets/exams/math7a-hy-mid-2026/q4_c.png',    '第4题选项C：四棱锥', 135);
  setImg('math7a_hy_mid_26_q4_d',    'assets/exams/math7a-hy-mid-2026/q4_d.png',    '第4题选项D：圆柱', 100);
  setImg('math7a_hy_mid_26_q7',      'assets/exams/math7a-hy-mid-2026/q7.png',      '第7题图：运算程序框图（输入 x → +5 → ×(-2) → 输出结果）', 460);
  setImg('math7a_hy_mid_26_q9',      'assets/exams/math7a-hy-mid-2026/q9.png',      '第9题图：有理数 a、b、c 在数轴上的对应点位置（-4 < a < -3，0 < b < 1，2 < c < 3）', 380);
  setImg('math7a_hy_mid_26_q10',     'assets/exams/math7a-hy-mid-2026/q10.png',     '第10题图：体育课口令 0、1、2、3 模 4 加法表（含待求字母 a、b、c、d）', 290);
  setImg('math7a_hy_mid_26_q14',     'assets/exams/math7a-hy-mid-2026/q14.png',     '第14题图：印有“祝、你、考、试、顺、利”六字的 3-3 型正方体表面展开图', 220);
  setImg('math7a_hy_mid_26_q16',     'assets/exams/math7a-hy-mid-2026/q16.png',     '第16题图：三角形三数数字规律图（(1,2,5)、(2,3,13)、(3,4,25)、……、(6,?,y)）', 580);
  setImg('math7a_hy_mid_26_q17',     'assets/exams/math7a-hy-mid-2026/q17.png',     '第17题图：刻度 -5 至 5 的空白数轴', 380);
  setImg('math7a_hy_mid_26_q17_ans', 'assets/exams/math7a-hy-mid-2026/q17_ans.png', '第17题参考作图：数轴精准描出 -9/2、-2、0、2.5 并得出 2.5 > 0 > -2 > -9/2', 620);
  setImg('math7a_hy_mid_26_q20',     'assets/exams/math7a-hy-mid-2026/q20.png',     '第20题图：图1立体几何体与5×4空白作图网格及图2三视图', 620);
  setImg('math7a_hy_mid_26_q20_ans', 'assets/exams/math7a-hy-mid-2026/q20_ans.png', '第20题参考作图：(1)图1正视图(左2中1右1)与左视图(左2右1)标准阴影图及(2)图2俯视唯一标数图(共9个)', 680);
  setImg('math7a_hy_mid_26_q21',     'assets/exams/math7a-hy-mid-2026/q21.png',     '第21题图：上部半圆（内含3条半径）与下部2×2四个边长为a小正方形组成的窗户示意图', 180);
  setImg('math7a_hy_mid_26_q24',     'assets/exams/math7a-hy-mid-2026/q24.png',     '第24题图：无盖正方体展开图备选A、B、C、D，图1“环保小卫士”展开图及图2正方形宣传单', 660);
  setImg('math7a_hy_mid_26_q24_ans', 'assets/exams/math7a-hy-mid-2026/q24_ans.png', '第24题(3)参考作图：20cm正方形四角各剪去5cm小正方形（红实线裁剪、蓝虚线折痕，体积500cm³）', 640);
  setImg('math7a_hy_mid_26_q26',     'assets/exams/math7a-hy-mid-2026/q26.png',     '第26题图：图1正整数8列排列表（1～32……）与图2 4×4透明方框（四角记为A、B、C、D）', 620);

  // =========================================================================
  // Paper #301: 2026年11月济南市天桥区七年级（上）期中数学真题卷（2026-2027学年）
  // 14幅 1:1 纯白底超清原卷精裁图 + 3幅双色标准矢量参考作图 (math7a-tq-mid-2026)
  // =========================================================================
  setImg('math7a_tq_mid_26_q2_stem', 'assets/exams/math7a-tq-mid-2026/q2_stem.png', '第2题原图：直角梯形绕右侧竖直轴 l 旋转一周示意图', 110);
  setImg('math7a_tq_mid_26_q2_a',    'assets/exams/math7a-tq-mid-2026/q2_a.png',    '第2题选项A：圆柱', 125);
  setImg('math7a_tq_mid_26_q2_b',    'assets/exams/math7a-tq-mid-2026/q2_b.png',    '第2题选项B：球体', 125);
  setImg('math7a_tq_mid_26_q2_c',    'assets/exams/math7a-tq-mid-2026/q2_c.png',    '第2题选项C：圆台', 125);
  setImg('math7a_tq_mid_26_q2_d',    'assets/exams/math7a-tq-mid-2026/q2_d.png',    '第2题选项D：圆锥', 125);
  setImg('math7a_tq_mid_26_q5',      'assets/exams/math7a-tq-mid-2026/q5.png',      '第5题图：印有“数、学、核、心、素、养”的正方体“2-2-2”展开图', 185);
  setImg('math7a_tq_mid_26_q8',      'assets/exams/math7a-tq-mid-2026/q8.png',      '第8题图：实数 a、b 在数轴上的对应点位置（-2 < a < -1 < 0 < b < 1）', 340);
  setImg('math7a_tq_mid_26_q13',     'assets/exams/math7a-tq-mid-2026/q13.png',     '第13题图：标有 y、-6、-x、3、2、x 的正方体表面展开图', 235);
  setImg('math7a_tq_mid_26_q15',     'assets/exams/math7a-tq-mid-2026/q15.png',     '第15题图：依次填有 5（第2格）、-2（第4格）的连续“○”周期数列图', 390);
  setImg('math7a_tq_mid_26_q16',     'assets/exams/math7a-tq-mid-2026/q16.png',     '第16题图：标有整数刻度 -5 至 5 的空白数轴', 520);
  setImg('math7a_tq_mid_26_q16_ans', 'assets/exams/math7a-tq-mid-2026/q16_ans.png', '第16题参考作图：数轴精准标出 -4、-|-3又1/2|（-3.5）、1、2.5 及由左向右递增排列', 640);
  setImg('math7a_tq_mid_26_q17',     'assets/exams/math7a-tq-mid-2026/q17.png',     '第17题图：标数俯视图及从正面看、从左面看空白 4×4 虚线网格', 620);
  setImg('math7a_tq_mid_26_q17_ans', 'assets/exams/math7a-tq-mid-2026/q17_ans.png', '第17题(1)参考作图：俯视图行列最大值分析及主视图（2、1、3）与左视图（3、2、2）标准阴影图', 660);
  setImg('math7a_tq_mid_26_q22',     'assets/exams/math7a-tq-mid-2026/q22.png',     '第22题图：宽为 a 的长方形 ABCD 及半径分别为 a、b 的两个空白四分之一圆扇形阴影图', 240);
  setImg('math7a_tq_mid_26_q24',     'assets/exams/math7a-tq-mid-2026/q24.png',     '第24题图：“除方 → 2④ = (1/2)² = 乘方幂的形式”转化框图', 660);
  setImg('math7a_tq_mid_26_q25',     'assets/exams/math7a-tq-mid-2026/q25.png',     '第25题图：数轴上 A(-18)、B(-8)、O(0)、C(8) 位置示意图及备用图', 680);
  setImg('math7a_tq_mid_26_q25_ans', 'assets/exams/math7a-tq-mid-2026/q25_ans.png', '第25题参考图解：第(3)问三动点位置差恒定为 6 与第(4)问 0≤t≤2、2<t≤8 分段求 PQ 距离', 680);

  // =========================================================================
  // Paper #302: 2026年11月济南市历城区七年级（上）期中数学真题卷（2026-2027学年）
  // 19幅 1:1 纯白底超清原卷精裁图 + 4幅双色标准矢量参考作图 (math7a-lc-mid-2026)
  // =========================================================================
  setImg('math7a_lc_mid_26_q2_stem', 'assets/exams/math7a-lc-mid-2026/q2_stem.png', '第2题原图：直角梯形绕较短垂直腰所在直线 l 旋转一周示意图', 120);
  setImg('math7a_lc_mid_26_q2_a',    'assets/exams/math7a-lc-mid-2026/q2_a.png',    '第2题选项A：实心平顶圆柱', 105);
  setImg('math7a_lc_mid_26_q2_b',    'assets/exams/math7a-lc-mid-2026/q2_b.png',    '第2题选项B：顶部浅凹平底圆柱', 105);
  setImg('math7a_lc_mid_26_q2_c',    'assets/exams/math7a-lc-mid-2026/q2_c.png',    '第2题选项C：顶部含圆台形凹腔圆柱', 105);
  setImg('math7a_lc_mid_26_q2_d',    'assets/exams/math7a-lc-mid-2026/q2_d.png',    '第2题选项D：顶部含倒圆锥形凹腔圆柱', 105);
  setImg('math7a_lc_mid_26_q6_a',    'assets/exams/math7a-lc-mid-2026/q6_a.png',    '第6题选项A：静止放置在水平地面上的圆锥', 120);
  setImg('math7a_lc_mid_26_q6_b',    'assets/exams/math7a-lc-mid-2026/q6_b.png',    '第6题选项B：静止放置在水平地面上的正方体', 125);
  setImg('math7a_lc_mid_26_q6_c',    'assets/exams/math7a-lc-mid-2026/q6_c.png',    '第6题选项C：静止放置在水平地面上的直三棱柱', 115);
  setImg('math7a_lc_mid_26_q6_d',    'assets/exams/math7a-lc-mid-2026/q6_d.png',    '第6题选项D：静止放置在水平地面上的圆柱', 115);
  setImg('math7a_lc_mid_26_q7',      'assets/exams/math7a-lc-mid-2026/q7.png',      '第7题图：有理数 b、0、a 在数轴上的位置（b < 0 < a 且 |b| > |a|）', 310);
  setImg('math7a_lc_mid_26_q8',      'assets/exams/math7a-lc-mid-2026/q8.png',      '第8题图：长方形纸片 ABCD 沿 OP、OQ 折叠使 A 落于 A\'、B 落于 B\' 示意图', 235);
  setImg('math7a_lc_mid_26_q9',      'assets/exams/math7a-lc-mid-2026/q9.png',      '第9题图：“数值转换机”循环运算流程图（偶数 x/2-1、奇数 -x+1）', 460);
  setImg('math7a_lc_mid_26_q10',     'assets/exams/math7a-lc-mid-2026/q10.png',     '第10题图1与图2：古代“结绳记数”满五进一四绳打结示意图', 360);
  setImg('math7a_lc_mid_26_q14',     'assets/exams/math7a-lc-mid-2026/q14.png',     '第14题图：线段 AB 上点 C 及 AB、CB 中点 M、N 位置示意图', 290);
  setImg('math7a_lc_mid_26_q15',     'assets/exams/math7a-lc-mid-2026/q15.png',     '第15题图：初始数字均为 +2 的 3×3 “相反数”转换方阵（序号 ①～⑨）', 180);
  setImg('math7a_lc_mid_26_q18',     'assets/exams/math7a-lc-mid-2026/q18.png',     '第18题图：9 个小正方体搭成的几何体（标有小正方体 A）及三视图空白 4×4 网格', 660);
  setImg('math7a_lc_mid_26_q18_ans', 'assets/exams/math7a-lc-mid-2026/q18_ans.png', '第18题(2)参考作图：从正面看（3,1,2）、从左面看（3,2）、从上面看（标示小正方体 A）标准阴影图', 660);
  setImg('math7a_lc_mid_26_q19',     'assets/exams/math7a-lc-mid-2026/q19.png',     '第19题图：平面内 A、B、C、D 四个已知点位置图', 250);
  setImg('math7a_lc_mid_26_q19_ans', 'assets/exams/math7a-lc-mid-2026/q19_ans.png', '第19题参考作图：线段 AB、射线 AC、尺规截 EF=CE 得 CF=2CE 及连 BD 交 AC 于最短点 P', 540);
  setImg('math7a_lc_mid_26_q21',     'assets/exams/math7a-lc-mid-2026/q21.png',     '第21题图：由半圆（内分三等份扇形）与两个长 x 宽 y 长方形组成的窗户示意图', 195);
  setImg('math7a_lc_mid_26_q22',     'assets/exams/math7a-lc-mid-2026/q22.png',     '第22题图1、图2、图3：含 45° 角三角板 ABC 与含 30° 角三角板 BDE 摆放与旋转探究三图', 640);
  setImg('math7a_lc_mid_26_q22_ans', 'assets/exams/math7a-lc-mid-2026/q22_ans.png', '第22题(3)参考作图：三角板 BDE 绕点 B 旋转满足二倍关系的全部 4 种情形（∠ABE = 20°、40°、60°、120°）', 680);
  setImg('math7a_lc_mid_26_q23_ans', 'assets/exams/math7a-lc-mid-2026/q23_ans.png', '第23题参考图解：数轴绝对值等距中点、差值最大、最小和双解与 M 最小时 (x-y)_max = 5 图解', 660);

  // =========================================================================
  // Paper #303: 2026年1月济南市莱芜区八年级（上）期末数学真题卷（鲁教版五四制·2025-2026学年）
  // 12幅原生4K纯白底超清原卷精裁图 + 4幅双色标准矢量参考图解 (math8a-lw-fin-2026)
  // =========================================================================
  setImg('math8a_lw_fin_26_q5',      'assets/exams/math8a-lw-fin-2026/q5.png',      '第5题图：▱ABCD 对角线 AC、BD 相交于点 O 示意图', 190);
  setImg('math8a_lw_fin_26_q7',      'assets/exams/math8a-lw-fin-2026/q7.png',      '第7题图：△ABC 中线 AE、BD 相交于点 F 及中位线 DE 示意图', 200);
  setImg('math8a_lw_fin_26_q8',      'assets/exams/math8a-lw-fin-2026/q8.png',      '第8题图：线段 AB 黄金分割点 C 与正方形 C₁、矩形 C₂ 示意图', 180);
  setImg('math8a_lw_fin_26_q9',      'assets/exams/math8a-lw-fin-2026/q9.png',      '第9题图：矩形 ABCD 对角线 AC 垂直平分线尺规作图及动点 P 示意图', 220);
  setImg('math8a_lw_fin_26_q10',     'assets/exams/math8a-lw-fin-2026/q10.png',     '第10题图：正方形纸片 ABCD 沿折痕 EF 折叠使 A 落于 G、B 落于 H 示意图', 235);
  setImg('math8a_lw_fin_26_q12',     'assets/exams/math8a-lw-fin-2026/q12.png',     '第12题图：实数 b、0、a 在数轴上的对应点位置图（b < 0 < a）', 300);
  setImg('math8a_lw_fin_26_q14_ans', 'assets/exams/math8a-lw-fin-2026/q14_ans.png', '第14题参考图解：点 F 在直线 AD 上的两种位置与 △BCE ∽ △DFE 面积比通解', 660);
  setImg('math8a_lw_fin_26_q15',     'assets/exams/math8a-lw-fin-2026/q15.png',     '第15题图：平面直角坐标系中连续作正方形 ABCD、A₁B₁C₁C、A₂B₂C₂C₁ 示意图', 310);
  setImg('math8a_lw_fin_26_q18',     'assets/exams/math8a-lw-fin-2026/q18.png',     '第18题图：▱ABCD 中点 E、F 分别在 AB、CD 上且 AE = CF 示意图', 240);
  setImg('math8a_lw_fin_26_q20',     'assets/exams/math8a-lw-fin-2026/q20.png',     '第20题图：▱ABCD 中 DE ⊥ AC 延长交 CB 延长线于 F 示意图', 210);
  setImg('math8a_lw_fin_26_q20_ans', 'assets/exams/math8a-lw-fin-2026/q20_ans.png', '第20题参考图解：矩形判定（∠BAD = 90°）与母子相似 Rt△DEC ∽ Rt△DCF 求 DF = 25/3', 640);
  setImg('math8a_lw_fin_26_q22',     'assets/exams/math8a-lw-fin-2026/q22.png',     '第22题图：正方形 ABCD 对角线 AC 上点 E 与 AD 上点 G 满足 ∠BEG = 90° 示意图', 235);
  setImg('math8a_lw_fin_26_q22_ans', 'assets/exams/math8a-lw-fin-2026/q22_ans.png', '第22题参考图解：作双垂线 EM ⊥ AD、EN ⊥ AB 证 Rt△GEM ≌ Rt△BEN 与 45° 相似证积', 650);
  setImg('math8a_lw_fin_26_q24',     'assets/exams/math8a-lw-fin-2026/q24.png',     '第24题图：周长 32 m 的矩形农作物种植地块 ABCD 示意图', 210);
  setImg('math8a_lw_fin_26_q25',     'assets/exams/math8a-lw-fin-2026/q25.png',     '第25题图1、图2、图3：两全等直角三角形纸片绕点 A 旋转手拉手探究三图', 660);
  setImg('math8a_lw_fin_26_q25_ans', 'assets/exams/math8a-lw-fin-2026/q25_ans.png', '第25题参考图解：手拉手相似 BD/CE = 3/5、矩形 ABCG 判定及作高 AH 求 S△AME = 6', 680);

  // =========================================================================
  // Paper #304: 2025年11月济南市市中区八年级（上）期中数学真题卷（2025-2026学年）
  // 14幅 1:1 纯白底无手写超清矢量图 + 4幅双色标准矢量参考图解 (math8a-sz-mid-2025)
  // =========================================================================
  setImg('math8a_sz_mid_25_q5',      'assets/exams/math8a-sz-mid-2025/q5.png',      '第5题图：数轴上 Rt△OAB（OA=2，AB=1）以 O 为圆心、OB 为半径作弧交正半轴于点 P', 310);
  setImg('math8a_sz_mid_25_q8_a',    'assets/exams/math8a-sz-mid-2025/q8_a.png',    '第8题选项A：正比例函数过二、四象限，一次函数过一、二、三象限', 145);
  setImg('math8a_sz_mid_25_q8_b',    'assets/exams/math8a-sz-mid-2025/q8_b.png',    '第8题选项B：正比例函数过一、三象限，一次函数过一、三、四象限', 145);
  setImg('math8a_sz_mid_25_q8_c',    'assets/exams/math8a-sz-mid-2025/q8_c.png',    '第8题选项C：正比例函数过二、四象限，一次函数过一、二、四象限', 145);
  setImg('math8a_sz_mid_25_q8_d',    'assets/exams/math8a-sz-mid-2025/q8_d.png',    '第8题选项D：正比例函数过一、三象限，一次函数过一、二、四象限', 145);
  setImg('math8a_sz_mid_25_q9',      'assets/exams/math8a-sz-mid-2025/q9.png',      '第9题图：直线 y=-3x+3 交坐标轴于 A、B 两点，射线 AP⊥AB 于点 A', 240);
  setImg('math8a_sz_mid_25_q9_ans',  'assets/exams/math8a-sz-mid-2025/q9_ans.png',  '第9题参考图解：以 C、D、A 为顶点的三角形与 △AOB 全等的两种情形（OD=√10+1 或 OD=4）', 660);
  setImg('math8a_sz_mid_25_q10',     'assets/exams/math8a-sz-mid-2025/q10.png',     '第10题图：第一象限内边长依次减半的等边三角形序列 △AOC、△A₁CC₁、△A₂C₁C₂、△A₃C₂C₃ 及高线 OD、CD₁、C₁D₂', 360);
  setImg('math8a_sz_mid_25_q13',     'assets/exams/math8a-sz-mid-2025/q13.png',     '第13题图：直线 l₁: y=x+3 与 l₂: y=mx+n 相交于点 A(-1, b)', 225);
  setImg('math8a_sz_mid_25_q14',     'assets/exams/math8a-sz-mid-2025/q14.png',     '第14题图：小丽与小华相向而行离甲地距离 y(m) 与出发时间 x(min) 函数关系图（2400m、20min、30min）', 265);
  setImg('math8a_sz_mid_25_q15',     'assets/exams/math8a-sz-mid-2025/q15.png',     '第15题图：点 P(7,1) 与直线 l₁: y=x、l₂: y=(1/3)x 上动点 M、N 连线示意图', 260);
  setImg('math8a_sz_mid_25_q15_ans', 'assets/exams/math8a-sz-mid-2025/q15_ans.png', '第15题参考图解：作 P(7,1) 关于 y=x 的对称点 P\'(1,7) 并向 l₂ 作垂线得垂足 N₀(3,1) 与最小值 2√10', 540);
  setImg('math8a_sz_mid_25_q20',     'assets/exams/math8a-sz-mid-2025/q20.png',     '第20题图：12×12 单位正方形虚线方格纸及已知格点 A、B、C', 285);
  setImg('math8a_sz_mid_25_q20_ans', 'assets/exams/math8a-sz-mid-2025/q20_ans.png', '第20题参考作图：建立平面直角坐标系、标示 C(-3,3) 与对称点 D(-3,-1) 及 y 轴等积双解 F₁(0,3)、F₂(0,-1)', 500);
  setImg('math8a_sz_mid_25_q21',     'assets/exams/math8a-sz-mid-2025/q21.png',     '第21题图：直线 l₁: y=-2x+2 与 l₂: y=kx+b 交于点 C，经过 B、A(4,0) 及 D(3,-1)', 260);
  setImg('math8a_sz_mid_25_q23',     'assets/exams/math8a-sz-mid-2025/q23.png',     '第23题图：甲、乙两种水果销售额 y(元) 与销售量 x(kg) 的函数关系图象（A(30,750)、交点 B、120kg 处 2100/2400 元）', 285);
  setImg('math8a_sz_mid_25_q25',     'assets/exams/math8a-sz-mid-2025/q25.png',     '第25题图1与图2：直线 l₁ 与 l₂: y=(1/2)x 交于点 C，图2 含线段 OC 上动点 P 及 PQ∥y轴、QM⊥y轴', 660);
  setImg('math8a_sz_mid_25_q25_ans', 'assets/exams/math8a-sz-mid-2025/q25_ans.png', '第25题参考图解：左图(2)铅垂高割补法求四边形 PCQM 面积得 P(4/3, 2/3)；右图(3)构全等求 ∠EBC+∠AOC=45° 双解 E₁(12/5, 6/5) 与 E₂(6, 3)', 680);

  // =========================================================================
  // Paper #305: 2025年11月济南市长清区九年级上学期期中英语真题（2025-2026学年）
  // 14幅原生4K纯白底1:1超清精裁图（阅读A冬令营海报、第7题AI图标选项A-D、第19题篇章结构图选项A-D、情景运用Q56-Q60五图） (eng9a-cq-mid-2025)
  // =========================================================================
  setImg('eng9a_cq_mid_25_read_a', 'assets/exams/eng9a-cq-mid-2025/read_a.png', '阅读理解A篇：Chinese Language & Culture Winter Camp 招生海报与费用优惠表', 540);
  setImg('eng9a_cq_mid_25_q7_a',   'assets/exams/eng9a-cq-mid-2025/q7_a.png',   '第7题选项A：豆包图标', 120);
  setImg('eng9a_cq_mid_25_q7_b',   'assets/exams/eng9a-cq-mid-2025/q7_b.png',   '第7题选项B：Lr 图标', 120);
  setImg('eng9a_cq_mid_25_q7_c',   'assets/exams/eng9a-cq-mid-2025/q7_c.png',   '第7题选项C：DeepSeek 图标', 120);
  setImg('eng9a_cq_mid_25_q7_d',   'assets/exams/eng9a-cq-mid-2025/q7_d.png',   '第7题选项D：微信图标', 120);
  setImg('eng9a_cq_mid_25_q19_a',  'assets/exams/eng9a-cq-mid-2025/q19_a.png',  '第19题选项A篇章结构图：①→②③④→⑤', 145);
  setImg('eng9a_cq_mid_25_q19_b',  'assets/exams/eng9a-cq-mid-2025/q19_b.png',  '第19题选项B篇章结构图：①→②→④ / ③→⑤', 145);
  setImg('eng9a_cq_mid_25_q19_c',  'assets/exams/eng9a-cq-mid-2025/q19_c.png',  '第19题选项C篇章结构图：①→②③→④→⑤', 145);
  setImg('eng9a_cq_mid_25_q19_d',  'assets/exams/eng9a-cq-mid-2025/q19_d.png',  '第19题选项D篇章结构图：①→②→③④→⑤', 145);
  setImg('eng9a_cq_mid_25_q56',    'assets/exams/eng9a-cq-mid-2025/q56.png',    '第56题情景运用图：做饭/烹饪（cooking）', 235);
  setImg('eng9a_cq_mid_25_q57',    'assets/exams/eng9a-cq-mid-2025/q57.png',    '第57题情景运用图：春节贴春联（put up couplets）', 235);
  setImg('eng9a_cq_mid_25_q58',    'assets/exams/eng9a-cq-mid-2025/q58.png',    '第58题情景运用图：山东省博物馆（Shandong Museum）', 235);
  setImg('eng9a_cq_mid_25_q59',    'assets/exams/eng9a-cq-mid-2025/q59.png',    '第59题情景运用图：放风筝（fly a kite）', 235);
  setImg('eng9a_cq_mid_25_q60',    'assets/exams/eng9a-cq-mid-2025/q60.png',    '第60题情景运用图：2025济南马拉松（2025 Jinan Marathon）', 235);

  // =========================================================================
  // Paper #306: 2025年11月济南市长清区九年级（上）期中数学真题卷（2025-2026学年）
  // 25幅 1:1 纯白底超清原卷精裁图 + 4幅双色标准矢量参考图解 (math9a-cq-mid-2025)
  // =========================================================================
  setImg('math9a_cq_mid_25_q1_stem', 'assets/exams/math9a-cq-mid-2025/q1_stem.png', '第1题原图：图(1)中国空间站示意图与图(2)由两个同轴圆柱组成的几何体', 280);
  setImg('math9a_cq_mid_25_q1_a',    'assets/exams/math9a-cq-mid-2025/q1_a.png',    '第1题选项A：两个同心实线圆（无圆心点）', 115);
  setImg('math9a_cq_mid_25_q1_b',    'assets/exams/math9a-cq-mid-2025/q1_b.png',    '第1题选项B：两个同心实线圆（带圆心点）', 115);
  setImg('math9a_cq_mid_25_q1_c',    'assets/exams/math9a-cq-mid-2025/q1_c.png',    '第1题选项C：外实内虚同心圆（带圆心点）', 115);
  setImg('math9a_cq_mid_25_q1_d',    'assets/exams/math9a-cq-mid-2025/q1_d.png',    '第1题选项D：外实内虚同心圆（无圆心点）', 115);
  setImg('math9a_cq_mid_25_q3',      'assets/exams/math9a-cq-mid-2025/q3.png',      '第3题图：3×3 黑白地砖方格（四角全黑、中心格再分 2×2 黑白各半）', 170);
  setImg('math9a_cq_mid_25_q4',      'assets/exams/math9a-cq-mid-2025/q4.png',      '第4题图：平行线 l₁ ∥ l₂ ∥ l₃ 被两条直线所截得 A、B、C 与 D、E、F', 205);
  setImg('math9a_cq_mid_25_q5',      'assets/exams/math9a-cq-mid-2025/q5.png',      '第5题图：路灯 AB、小慧 CD 与地面影子 CE 的中心投影直角三角形示意图', 270);
  setImg('math9a_cq_mid_25_q6',      'assets/exams/math9a-cq-mid-2025/q6.png',      '第6题图：边长为 1 的正方形网格中的相似三角形 △ABC 与 △EDF', 310);
  setImg('math9a_cq_mid_25_q8_a',    'assets/exams/math9a-cq-mid-2025/q8_a.png',    '第8题选项A：双曲线在一、三象限，直线过一、二、四象限', 155);
  setImg('math9a_cq_mid_25_q8_b',    'assets/exams/math9a-cq-mid-2025/q8_b.png',    '第8题选项B：双曲线在二、四象限，直线过二、三、四象限', 155);
  setImg('math9a_cq_mid_25_q8_c',    'assets/exams/math9a-cq-mid-2025/q8_c.png',    '第8题选项C：双曲线在一、三象限，直线过二、三、四象限', 155);
  setImg('math9a_cq_mid_25_q8_d',    'assets/exams/math9a-cq-mid-2025/q8_d.png',    '第8题选项D：双曲线在一、三象限，直线过一、二、三象限', 155);
  setImg('math9a_cq_mid_25_q9',      'assets/exams/math9a-cq-mid-2025/q9.png',      '第9题图：▱ABCD 中尺规作 ∠ABC 平分线 BO 交 AD 于 E、交 CD 延长线于 F', 255);
  setImg('math9a_cq_mid_25_q14',     'assets/exams/math9a-cq-mid-2025/q14.png',     '第14题图：AC ∥ x 轴且 B、C 横坐标为 4，反比例函数 y=k/x 经点 D、B', 235);
  setImg('math9a_cq_mid_25_q15',     'assets/exams/math9a-cq-mid-2025/q15.png',     '第15题图：矩形 ABCD 沿折痕 EH 折叠使点 A 落在 DC 延长线点 F 处，EF 交 BC 于 P', 280);
  setImg('math9a_cq_mid_25_q15_ans', 'assets/exams/math9a-cq-mid-2025/q15_ans.png', '第15题参考图解：利用 △EBP ∽ △FCP（1:3）解得 AE = 5，作 HK ⊥ AB 得 EH = √10', 640);
  setImg('math9a_cq_mid_25_q17',     'assets/exams/math9a-cq-mid-2025/q17.png',     '第17题图：直角梯形 ABCD 中 AD ∥ BC、∠BAD = 90°、BD ⊥ DC', 220);
  setImg('math9a_cq_mid_25_q18',     'assets/exams/math9a-cq-mid-2025/q18.png',     '第18题图：平面直角坐标系网格中的 △ABC（A(4,6)、B(4,2)、C(10,2)）及对应点 B\'(2,1)', 480);
  setImg('math9a_cq_mid_25_q18_ans', 'assets/exams/math9a-cq-mid-2025/q18_ans.png', '第18题参考作图：关于原点 O 相似比 1:2 同侧位似 △A\'B\'C\'（A\'(2,3)、B\'(2,1)、C\'(5,1)）及面积 3', 660);
  setImg('math9a_cq_mid_25_q19',     'assets/exams/math9a-cq-mid-2025/q19.png',     '第19题图：经典名篇知识竞赛成绩分组统计表与扇形统计图', 560);
  setImg('math9a_cq_mid_25_q20',     'assets/exams/math9a-cq-mid-2025/q20.png',     '第20题图：公园水上滑梯侧面图（矩形梯子 AOEB 与双曲线滑梯 BC 及点 Q）', 235);
  setImg('math9a_cq_mid_25_q21',     'assets/exams/math9a-cq-mid-2025/q21.png',     '第21题图：草莓销售量 y（千克）与销售单价 x（元）一次函数关系图象', 280);
  setImg('math9a_cq_mid_25_q22',     'assets/exams/math9a-cq-mid-2025/q22.png',     '第22题图1：视力表 ①、② 号硬纸板“E”在水平桌面测量视力相同示意图（b₁、b₂、l₁、l₂）', 360);
  setImg('math9a_cq_mid_25_q23',     'assets/exams/math9a-cq-mid-2025/q23.png',     '第23题图1与图2：△ABC 内接矩形 EFPQ 与靠墙中间隔一道篱笆的长方形花圃', 560);
  setImg('math9a_cq_mid_25_q24',     'assets/exams/math9a-cq-mid-2025/q24.png',     '第24题图1与图2：一次函数与反比例函数交于 A、B，图1 含动点 D，图2 含 x 轴定长动线段 EF', 520);
  setImg('math9a_cq_mid_25_q24_ans', 'assets/exams/math9a-cq-mid-2025/q24_ans.png', '第24题参考图解：(2)等积转化求 D(-5/3, 3) 与 (3)“造桥选址”右移 D 得 D\'(-2/3, 3) 求最小值 √433/3 + 1', 680);
  setImg('math9a_cq_mid_25_q25',     'assets/exams/math9a-cq-mid-2025/q25.png',     '第25题图1～图4：角平分线分线段成比例证明图1-2，中线与高线图3，Rt△ABC 角平分线与高线图4', 560);
  setImg('math9a_cq_mid_25_q25_ans', 'assets/exams/math9a-cq-mid-2025/q25_ans.png', '第25题参考图解：(2)① Rt△ABD 角平分线定理求 AB²-AE² = 15/4 与 (2)② AE:DE = 2:1 分类相似求 AF = 1 或 4', 680);

  // =========================================================================
  // Paper #307: 2025年5月济南市长清区九年级二模数学真题卷（2024-2025学年）
  // 23幅纯白底超清图（18幅1:1原卷精裁图含彩色郎窑红釉穿带直口瓶与商场扶梯实景 + 5幅双色矢量辅助线参考图解：Q15隐圆最值、Q21补全直方图与扇形占比、Q23反比例面积与K字全等、Q24平移与临界抛物线、Q25垂心相似与轴对称压轴） (math9b-cq-ym2-2025)
  // =========================================================================
  setImg('math9b_cq_ym2_25_q2',      'assets/exams/math9b-cq-ym2-2025/q2.png',      '第2题图：故宫博物院藏清康熙郎窑红釉穿带直口瓶（标注正面方向）', 150);
  setImg('math9b_cq_ym2_25_q4',      'assets/exams/math9b-cq-ym2-2025/q4.png',      '第4题图：含60°角的直角三角板顶点置于直尺一边，标注 ∠1 与 ∠2', 260);
  setImg('math9b_cq_ym2_25_q5_a',    'assets/exams/math9b-cq-ym2-2025/q5_a.png',    '第5题选项A：四向对称传统云纹方标（既是轴对称图形又是中心对称图形）', 135);
  setImg('math9b_cq_ym2_25_q5_b',    'assets/exams/math9b-cq-ym2-2025/q5_b.png',    '第5题选项B：朱红色篆书对称博物馆标志（仅轴对称图形）', 135);
  setImg('math9b_cq_ym2_25_q5_c',    'assets/exams/math9b-cq-ym2-2025/q5_c.png',    '第5题选项C：篆书方印博物馆标志（既非轴对称也非中心对称）', 135);
  setImg('math9b_cq_ym2_25_q5_d',    'assets/exams/math9b-cq-ym2-2025/q5_d.png',    '第5题选项D：圆形双旋对称博物馆标志（仅中心对称图形）', 135);
  setImg('math9b_cq_ym2_25_q8',      'assets/exams/math9b-cq-ym2-2025/q8.png',      '第8题图：⊙O 直径 AB、弦 AD 与 BD、OC ∥ BD 交 AD 于 E 及上方阴影区域', 240);
  setImg('math9b_cq_ym2_25_q9',      'assets/exams/math9b-cq-ym2-2025/q9.png',      '第9题图：矩形 ABCD 尺规作 ∠CBD 平分线 BP 交 CD 于 H，DQ ⊥ BP 于 G 交 BC 延长线于 Q', 275);
  setImg('math9b_cq_ym2_25_q11',     'assets/exams/math9b-cq-ym2-2025/q11.png',     '第11题图：足球实物图与相邻正五边形黑皮、正六边形白皮展开图（标注 ∠AOB）', 340);
  setImg('math9b_cq_ym2_25_q14',     'assets/exams/math9b-cq-ym2-2025/q14.png',     '第14题图：甲、乙相向而行离 A 地距离 s(km) 与时间 t(h) 函数图象（90km、0.5h、2h、3.5h）', 250);
  setImg('math9b_cq_ym2_25_q15',     'assets/exams/math9b-cq-ym2-2025/q15.png',     '第15题图：矩形 ABCD 沿 BF 折叠使 C 落于 AD 上点 E，动点 M 在 CF 上且 EN ⊥ BM 于 H', 265);
  setImg('math9b_cq_ym2_25_q15_ans', 'assets/exams/math9b-cq-ym2-2025/q15_ans.png', '第15题参考图解：由 ∠BHE = 90° 构以 BE 为直径的隐圆 ⊙O(3,4) 与圆弧轨迹，求得 CH_min = √65 - 5', 660);
  setImg('math9b_cq_ym2_25_q18',     'assets/exams/math9b-cq-ym2-2025/q18.png',     '第18题图：▱ABCD 对角线 AC 上两点 E、F，满足 BE ∥ DF', 230);
  setImg('math9b_cq_ym2_25_q19',     'assets/exams/math9b-cq-ym2-2025/q19.png',     '第19题图1与图2：大型商场自动扶梯彩色实景图与一楼至二楼扶梯侧面仰角测量示意图', 640);
  setImg('math9b_cq_ym2_25_q20',     'assets/exams/math9b-cq-ym2-2025/q20.png',     '第20题图：△ABC 内接于 ⊙O，直径 AD，C 为半圆弧 AD 中点，过 D 切线交 AB、AC 延长线于 E、F', 275);
  setImg('math9b_cq_ym2_25_q21',     'assets/exams/math9b-cq-ym2-2025/q21.png',     '第21题信息一：七年级信息技术知识竞赛成绩频数分布直方图（B=11, C=4, D=2）与扇形统计图（C=20%）', 560);
  setImg('math9b_cq_ym2_25_q21_ans', 'assets/exams/math9b-cq-ym2-2025/q21_ans.png', '第21题参考作图：补全频数分布直方图（A 组 = 3 人）与各等级扇形占比圆心角核验', 640);
  setImg('math9b_cq_ym2_25_q23',     'assets/exams/math9b-cq-ym2-2025/q23.png',     '第23题图与备用图：直线 y = 2x + 2 与双曲线 y = k/x (x > 0) 交于 B，BC 交双曲线于 D', 440);
  setImg('math9b_cq_ym2_25_q23_ans', 'assets/exams/math9b-cq-ym2-2025/q23_ans.png', '第23题参考图解：截距补形求 S△ABD = 1 与一线三垂直“K字全等”△BPD ≌ △DQE 求 E(7/2, 2)', 660);
  setImg('math9b_cq_ym2_25_q24',     'assets/exams/math9b-cq-ym2-2025/q24.png',     '第24题图1与图2：抛物线 y = ax² - 2ax + c (a > 0) 与正方形 ABCD 及直线 CE、线段 CF', 460);
  setImg('math9b_cq_ym2_25_q24_ans', 'assets/exams/math9b-cq-ym2-2025/q24_ans.png', '第24题参考图解：左图(2)平移 CF 至 PQ 求 Q(-4, 6)；右图(3)临界抛物线定 0 < a < 1/3 或 3/8 < a < 3/5', 700);
  setImg('math9b_cq_ym2_25_q25',     'assets/exams/math9b-cq-ym2-2025/q25.png',     '第25题图1与图2：左图 △ABC 与 ED ⊥ AB 交延长线 BC 于 F；右图 Rt△ABC 与直线 AC 下方点 D', 580);
  setImg('math9b_cq_ym2_25_q25_ans', 'assets/exams/math9b-cq-ym2-2025/q25_ans.png', '第25题参考图解：左图(1)(2)垂心相似与斜边中点得 CD/AC = 5/8；右图(3)对称点 E 与 DH ⊥ CE 求 AD = 2√85', 700);

  // =========================================================================
  // Paper #308: 2026年4月济南市历下区八年级（下）期中物理真题卷（2025-2026学年）
  // 35幅纯白底超清图（33幅1:1原卷精裁图完整保留实景照片与液体灰阶 + 2幅双色标准参考作图：Q20手推车底部AB压力与Q21膨胀气球空气浮力） (phy8b-lx-mid-2026)
  // =========================================================================
  setImg('phy8b_lx_mid_26_q2_a',    'assets/exams/phy8b-lx-mid-2026/q2_a.png',    '第2题选项A：上窄下宽的拦河大坝实景图', 150);
  setImg('phy8b_lx_mid_26_q2_b',    'assets/exams/phy8b-lx-mid-2026/q2_b.png',    '第2题选项B：医用注射器实物图', 145);
  setImg('phy8b_lx_mid_26_q2_c',    'assets/exams/phy8b-lx-mid-2026/q2_c.png',    '第2题选项C：活塞式抽水机工作原理图', 145);
  setImg('phy8b_lx_mid_26_q2_d',    'assets/exams/phy8b-lx-mid-2026/q2_d.png',    '第2题选项D：船闸连通器结构示意图（下游闸门、闸室、上游闸门、阀门B、阀门A）', 175);
  setImg('phy8b_lx_mid_26_q3',      'assets/exams/phy8b-lx-mid-2026/q3.png',      '第3题图：越窑青瓷“蟾滴”文房器具实物图（口部与背部各有一小孔）', 220);
  setImg('phy8b_lx_mid_26_q4',      'assets/exams/phy8b-lx-mid-2026/q4.png',      '第4题图：无叶电风扇结构示意图（环形空腔、细缝、出风口、进风口、底座）', 210);
  setImg('phy8b_lx_mid_26_q4_a',    'assets/exams/phy8b-lx-mid-2026/q4_a.png',    '第4题选项A：热气球升空实景图', 145);
  setImg('phy8b_lx_mid_26_q4_b',    'assets/exams/phy8b-lx-mid-2026/q4_b.png',    '第4题选项B：飞机起飞实景图', 155);
  setImg('phy8b_lx_mid_26_q4_c',    'assets/exams/phy8b-lx-mid-2026/q4_c.png',    '第4题选项C：钢笔吸墨水实景图', 145);
  setImg('phy8b_lx_mid_26_q4_d',    'assets/exams/phy8b-lx-mid-2026/q4_d.png',    '第4题选项D：防臭地漏剖面图（存水杯、下水管、异味）', 150);
  setImg('phy8b_lx_mid_26_q6',      'assets/exams/phy8b-lx-mid-2026/q6.png',      '第6题图：草莓、苹果、西瓜漂浮在水面上的对比示意图', 250);
  setImg('phy8b_lx_mid_26_q7',      'assets/exams/phy8b-lx-mid-2026/q7.png',      '第7题图：同体积不同物质实心物体甲（2N→1.2N）与乙（3N→2.2N）浸没水中称重实验图', 340);
  setImg('phy8b_lx_mid_26_q8',      'assets/exams/phy8b-lx-mid-2026/q8.png',      '第8题图：密封食品袋出发前与抵达后鼓起对比图及沿北纬36°线中国地形剖面图（A、B、C、D）', 620);
  setImg('phy8b_lx_mid_26_q9',      'assets/exams/phy8b-lx-mid-2026/q9.png',      '第9题图：悬浮在水中的正方体物块M及其上下表面水压 F₂、F₁ 示意图', 180);
  setImg('phy8b_lx_mid_26_q10',     'assets/exams/phy8b-lx-mid-2026/q10.png',     '第10题图：圆柱形容器内分层鸡尾酒原液示意图（分界面 P 点与底部 Q 点）', 180);
  setImg('phy8b_lx_mid_26_q11_a',   'assets/exams/phy8b-lx-mid-2026/q11_a.png',   '第11题选项A：将包提起来示意图', 110);
  setImg('phy8b_lx_mid_26_q11_b',   'assets/exams/phy8b-lx-mid-2026/q11_b.png',   '第11题选项B：站在水平匀速行驶的车上提包示意图', 120);
  setImg('phy8b_lx_mid_26_q11_c',   'assets/exams/phy8b-lx-mid-2026/q11_c.png',   '第11题选项C：提包上台阶示意图', 165);
  setImg('phy8b_lx_mid_26_q11_d',   'assets/exams/phy8b-lx-mid-2026/q11_d.png',   '第11题选项D：乘电梯竖直上升提包示意图', 150);
  setImg('phy8b_lx_mid_26_q12',     'assets/exams/phy8b-lx-mid-2026/q12.png',     '第12题图：托里拆利实验玻璃管由竖直 A 位置倾斜至充满水银的 B 位置（h₁ > h₂，夹角 θ）', 220);
  setImg('phy8b_lx_mid_26_q13',     'assets/exams/phy8b-lx-mid-2026/q13.png',     '第13题图：甲（U形管压强计）、乙（盐水选种良种次种）、丙（海绵小桌砝码）、丁（漏斗向下吹乒乓球）', 580);
  setImg('phy8b_lx_mid_26_q14',     'assets/exams/phy8b-lx-mid-2026/q14.png',     '第14题图：甲（浮空艇）、乙（压路机）、丙（盾构机）、丁（塔吊）四种机械设备实景图', 580);
  setImg('phy8b_lx_mid_26_q15',     'assets/exams/phy8b-lx-mid-2026/q15.png',     '第15题图：两支自制木棒细铜丝密度计甲（刻度线 a、b）与乙（刻度线 c）对比示意图', 180);
  setImg('phy8b_lx_mid_26_q18',     'assets/exams/phy8b-lx-mid-2026/q18.png',     '第18题图：隔板橡皮膜容器盛装液体 a（液面低）与液体 b（液面高）橡皮膜不形变示意图', 210);
  setImg('phy8b_lx_mid_26_q19',     'assets/exams/phy8b-lx-mid-2026/q19.png',     '第19题图：某村水塔供水系统（含离心式抽水机叶轮放大图、压水站、水塔与居民楼甲乙）', 360);
  setImg('phy8b_lx_mid_26_q20',     'assets/exams/phy8b-lx-mid-2026/q20.png',     '第20题图：取快递倾斜手推车简化示意图（标注底部 AB）', 230);
  setImg('phy8b_lx_mid_26_q20_ans', 'assets/exams/phy8b-lx-mid-2026/q20_ans.png', '第20题参考作图：手推车底部 AB 受到的压力示意图（作用点在接触面中点、垂直 AB 指向斜下方并标直角符号、标注 F）', 520);
  setImg('phy8b_lx_mid_26_q21',     'assets/exams/phy8b-lx-mid-2026/q21.png',     '第21题图：气针头插入篮球气门使气球膨胀、杠杆倾斜示意图', 310);
  setImg('phy8b_lx_mid_26_q21_ans', 'assets/exams/phy8b-lx-mid-2026/q21_ans.png', '第21题参考作图：膨胀气球受到的空气浮力示意图（作用点在气球几何中心、方向严格竖直向上、标注 F_浮）', 540);
  setImg('phy8b_lx_mid_26_q22',     'assets/exams/phy8b-lx-mid-2026/q22.png',     '第22题图：智慧物流无人机载货停在水平地面上实景图', 280);
  setImg('phy8b_lx_mid_26_q23',     'assets/exams/phy8b-lx-mid-2026/q23.png',     '第23题图：临床微量注射泵实景图（标注活塞位置）', 280);
  setImg('phy8b_lx_mid_26_q24',     'assets/exams/phy8b-lx-mid-2026/q24.png',     '第24题图：“浮沉子”图甲实物、图乙漂浮简化模型与图丙悬浮简化模型（深度 8cm、距底 7cm）', 460);
  setImg('phy8b_lx_mid_26_q25',     'assets/exams/phy8b-lx-mid-2026/q25.png',     '第25题图：图甲 U形管压强计①②③④对比实验，图乙注射器连通盛水容器装置图，图丙大矿泉水瓶与小可乐瓶实景图', 600);
  setImg('phy8b_lx_mid_26_q26',     'assets/exams/phy8b-lx-mid-2026/q26.png',     '第26题图：图甲阿基米德原理测量步骤 A（3.8N放大读数）、B（2.4N）、C（2.6N）、D（1.2N）与图乙 100mL 水产生 1.4N 浮力量筒验证实验', 640);
  setImg('phy8b_lx_mid_26_q27',     'assets/exams/phy8b-lx-mid-2026/q27.png',     '第27题图：图甲自制潜水艇结构原理图、图乙活塞拉至最右端仍漂浮状态图与图丙改装后较浅处悬浮活塞位置 A 示意图', 620);

  // =========================================================================
  // Paper #309: 2026年4月济南市长清区九年级物理一模真题卷（2025-2026学年）
  // 24幅纯白底超清图（22幅1:1原卷全彩/原色调精裁图 + 2幅双色规范参考作图：Q20钩码重力G=1.8N、Q21抓娃娃机电路图） (phy9b-cq-ym1-2026)
  // =========================================================================
  setImg('phy9b_cq_ym1_26_q3',      'assets/exams/phy9b-cq-ym1-2026/q3.png',      '第3题图：“一尺、一拳、一寸”正确读写姿势彩色示意图', 210);
  setImg('phy9b_cq_ym1_26_q4',      'assets/exams/phy9b-cq-ym1-2026/q4.png',      '第4题图：春夏秋冬四种自然现象实景图（湖面冰融、荷叶露珠、山间薄雾、枝头雾凇）', 580);
  setImg('phy9b_cq_ym1_26_q5',      'assets/exams/phy9b-cq-ym1-2026/q5.png',      '第5题图：弹簧测力计沿水平方向拉动木块在水平桌面上运动示意图', 280);
  setImg('phy9b_cq_ym1_26_q6',      'assets/exams/phy9b-cq-ym1-2026/q6.png',      '第6题图：齐济黄河特大桥斜拉式钢索结构图甲与简化杠杆模型图乙', 380);
  setImg('phy9b_cq_ym1_26_q7',      'assets/exams/phy9b-cq-ym1-2026/q7.png',      '第7题图：文昌公园民俗活动“套圈”运动轨迹示意图（标注a、b、c三点）', 310);
  setImg('phy9b_cq_ym1_26_q8',      'assets/exams/phy9b-cq-ym1-2026/q8.png',      '第8题图：眼睛成像及透镜矫正光路示意图（甲、乙、丙、丁）', 580);
  setImg('phy9b_cq_ym1_26_q9',      'assets/exams/phy9b-cq-ym1-2026/q9.png',      '第9题图：安全用电情景四连图（插线板过载、楼道充电动车、枕边充手机、防水盖插座）', 580);
  setImg('phy9b_cq_ym1_26_q10',     'assets/exams/phy9b-cq-ym1-2026/q10.png',     '第10题图：用梨漂浮法测量酱油密度过程图（甲、乙、丙、丁及液面高度 h₁～h₄）', 560);
  setImg('phy9b_cq_ym1_26_q11',     'assets/exams/phy9b-cq-ym1-2026/q11.png',     '第11题图：神舟二十一号航天员乘组在中国空间站欢度“太空春节”彩色图', 250);
  setImg('phy9b_cq_ym1_26_q13',     'assets/exams/phy9b-cq-ym1-2026/q13.png',     '第13题图：我国四大科技成就全彩图（DeepSeek、“夸父启明”、春晚机器人、“天宫一号”）', 580);
  setImg('phy9b_cq_ym1_26_q14',     'assets/exams/phy9b-cq-ym1-2026/q14.png',     '第14题图：传统豆浆制作四步骤彩色示意图（泡豆、磨豆、过滤、煮浆）', 580);
  setImg('phy9b_cq_ym1_26_q15',     'assets/exams/phy9b-cq-ym1-2026/q15.png',     '第15题图：3D打印笔实物图甲、PTC双挡并联电路图乙及单个PTC阻温曲线图丙', 600);
  setImg('phy9b_cq_ym1_26_q17',     'assets/exams/phy9b-cq-ym1-2026/q17.png',     '第17题图：调光台灯串联电路图与电路故障排查思维导图（含待填①、②）', 640);
  setImg('phy9b_cq_ym1_26_q18',     'assets/exams/phy9b-cq-ym1-2026/q18.png',     '第18题图：城市公园光伏智慧座椅示意图（标注无线充电与太阳能电池板）', 310);
  setImg('phy9b_cq_ym1_26_q20',     'assets/exams/phy9b-cq-ym1-2026/q20.png',     '第20题图：弹簧测力计竖直悬挂静止钩码示数图（量程0~5N，示数1.8N）', 175);
  setImg('phy9b_cq_ym1_26_q20_ans', 'assets/exams/phy9b-cq-ym1-2026/q20_ans.png', '第20题参考作图：测力计读数1.8N核验与钩码重心竖直向下重力示意图 G = 1.8N', 640);
  setImg('phy9b_cq_ym1_26_q21',     'assets/exams/phy9b-cq-ym1-2026/q21.png',     '第21题图：抓娃娃机电路设计答题虚线方框（顶部标注220V电源接口）', 320);
  setImg('phy9b_cq_ym1_26_q21_ans', 'assets/exams/phy9b-cq-ym1-2026/q21_ans.png', '第21题参考作图：指示灯 L 直连220V电源支路，开关 S₁、S₂ 并联后与电动机 M 串联成另一支路', 660);
  setImg('phy9b_cq_ym1_26_q22',     'assets/exams/phy9b-cq-ym1-2026/q22.png',     '第22题图：全碳纤维材料轻量化自行车示意图', 210);
  setImg('phy9b_cq_ym1_26_q23',     'assets/exams/phy9b-cq-ym1-2026/q23.png',     '第23题图：天工 Ultra 人形机器人半程马拉松实景图', 230);
  setImg('phy9b_cq_ym1_26_q24',     'assets/exams/phy9b-cq-ym1-2026/q24.png',     '第24题图：便携式暖手宝小灯泡 L 的 I-U 图像甲与并联控制电路图乙', 520);
  setImg('phy9b_cq_ym1_26_q25',     'assets/exams/phy9b-cq-ym1-2026/q25.png',     '第25题图：探究平面镜成像特点装置图甲与光屏观察位置图乙（标注①②③④）', 580);
  setImg('phy9b_cq_ym1_26_q26',     'assets/exams/phy9b-cq-ym1-2026/q26.png',     '第26题图：探究液体压强实验装置图甲、乙与双探头改装U形管压强计图丙', 580);
  setImg('phy9b_cq_ym1_26_q27',     'assets/exams/phy9b-cq-ym1-2026/q27.png',     '第27题图：探究电流与电压关系实物电路图1与三组实验数据 I-U 图像图2（甲、乙、丙）', 560);

  // =========================================================================
  // Paper #310: 2026年济南市中考语文官方真题（含参考答案、逐题精析与60分高分范文）
  // 2幅纯白底超清原卷精图（第4题【看见·榜样】三栏人物素材表 + 四（一）材料二《影响世界的地图》演变时间轴原图） (cn9-zhongkao-2026)
  // =========================================================================
  setImg('cn9_zk_26_q4_table',      'assets/exams/cn9-zhongkao-2026/q4_table.png',      '第4题【看见·榜样】三栏人物素材表：孟凡挺（新时代钢铁工人）、何思名（跨界安全生产管理）、孔海南教授团队（洱海生态治理）', 660);
  setImg('cn9_zk_26_mat2_timeline', 'assets/exams/cn9-zhongkao-2026/mat2_timeline.png', '非连续性文本材料二《影响世界的地图》时间轴：公元前2世纪西汉帛书地图《驻军图》→16世纪墨卡托地图→19世纪勒维烈天气图→21世纪实景地图', 660);

  // =========================================================================
  // Paper #311: 2026年6月济南市长清区八年级（下）期末语文真题卷（2025-2026学年）
  // 1幅原生1:1超清精裁图（四（一）材料二《宁波钢铁新技术运用成效统计表》水平双向条形图，零水印、纯白底、原灰网底色100%保真） (cn8b-cq-fin-2026)
  // =========================================================================
  setImg('cn8b_cq_fin_26_mat2_chart', 'assets/exams/cn8b-cq-fin-2026/mat2_chart.png', '材料二配图：宁波钢铁新技术运用成效统计表（日铁水产量+21%、人均生产效率+18%、能源利用率+12%、单位产品CO₂排放量-7.48%、研发周期-30%）', 560);

  // =========================================================================
  // Paper #312: 2025年6月济南市长清区八年级（下）期末物理真题卷（2024-2025学年）
  // 38幅纯白底超清图（36幅1:1原卷精裁图 + 2幅双色标准矢量参考作图：Q20匀速升空孔明灯等长受力图、Q21独轮车对斜面压力垂直作图） (phy8b-cq-fin-2025)
  // =========================================================================
  setImg('phy8b_cq_fin_25_q1',      'assets/exams/phy8b-cq-fin-2025/q1.png',      '第1题图：图甲卢瑟福α粒子散射实验轨迹与图乙原子核式结构模型', 330);
  setImg('phy8b_cq_fin_25_q2',      'assets/exams/phy8b-cq-fin-2025/q2.png',      '第2题图：公共场所禁烟标志', 160);
  setImg('phy8b_cq_fin_25_q3_a',    'assets/exams/phy8b-cq-fin-2025/q3_a.png',    '第3题选项A：铁轨下面铺有宽大的枕木', 155);
  setImg('phy8b_cq_fin_25_q3_b',    'assets/exams/phy8b-cq-fin-2025/q3_b.png',    '第3题选项B：逃生锤的锤头很尖', 160);
  setImg('phy8b_cq_fin_25_q3_c',    'assets/exams/phy8b-cq-fin-2025/q3_c.png',    '第3题选项C：用锋利的刀切菜', 145);
  setImg('phy8b_cq_fin_25_q3_d',    'assets/exams/phy8b-cq-fin-2025/q3_d.png',    '第3题选项D：盲道上有凸起', 165);
  setImg('phy8b_cq_fin_25_q4',      'assets/exams/phy8b-cq-fin-2025/q4.png',      '第4题图：图甲玻璃管橡皮膜向下凸出与图乙浸入水中液面相平时橡皮膜向上凹入管内', 310);
  setImg('phy8b_cq_fin_25_q5',      'assets/exams/phy8b-cq-fin-2025/q5.png',      '第5题图：我国自主研制“福建舰”电磁弹射航母海试实景图', 270);
  setImg('phy8b_cq_fin_25_q6',      'assets/exams/phy8b-cq-fin-2025/q6.png',      '第6题图：汉代画像砖“泗水取鼎”双定滑轮示意图', 280);
  setImg('phy8b_cq_fin_25_q7',      'assets/exams/phy8b-cq-fin-2025/q7.png',      '第7题图：工人驾驶叉车托举货物的实景图', 190);
  setImg('phy8b_cq_fin_25_q8',      'assets/exams/phy8b-cq-fin-2025/q8.png',      '第8题图：空间站天和核心舱机械臂舱外作业图', 250);
  setImg('phy8b_cq_fin_25_q8_a',    'assets/exams/phy8b-cq-fin-2025/q8_a.png',    '第8题选项A：筷子（费力杠杆）', 155);
  setImg('phy8b_cq_fin_25_q8_b',    'assets/exams/phy8b-cq-fin-2025/q8_b.png',    '第8题选项B：开瓶起子（省力杠杆）', 145);
  setImg('phy8b_cq_fin_25_q8_c',    'assets/exams/phy8b-cq-fin-2025/q8_c.png',    '第8题选项C：天平（等臂杠杆）', 185);
  setImg('phy8b_cq_fin_25_q8_d',    'assets/exams/phy8b-cq-fin-2025/q8_d.png',    '第8题选项D：羊角锤（省力杠杆）', 135);
  setImg('phy8b_cq_fin_25_q9',      'assets/exams/phy8b-cq-fin-2025/q9.png',      '第9题图：图甲第九届亚冬会滑雪U型池实景与图乙横截面A、B、R示意图', 480);
  setImg('phy8b_cq_fin_25_q10',     'assets/exams/phy8b-cq-fin-2025/q10.png',     '第10题图：图甲乒乓球发球机与图乙同一高度发出a、b、c三球轨迹图', 460);
  setImg('phy8b_cq_fin_25_q12',     'assets/exams/phy8b-cq-fin-2025/q12.png',     '第12题图甲：梓轩同学吹气使用自制喷雾器示意图', 165);
  setImg('phy8b_cq_fin_25_q12_a',   'assets/exams/phy8b-cq-fin-2025/q12_a.png',   '第12题选项A：飞机升空', 155);
  setImg('phy8b_cq_fin_25_q12_b',   'assets/exams/phy8b-cq-fin-2025/q12_b.png',   '第12题选项B：大风将雨伞吹翻', 155);
  setImg('phy8b_cq_fin_25_q12_c',   'assets/exams/phy8b-cq-fin-2025/q12_c.png',   '第12题选项C：热气球升空', 150);
  setImg('phy8b_cq_fin_25_q12_d',   'assets/exams/phy8b-cq-fin-2025/q12_d.png',   '第12题选项D：倒置漏斗吹气乒乓球不掉落', 125);
  setImg('phy8b_cq_fin_25_q13',     'assets/exams/phy8b-cq-fin-2025/q13.png',     '第13题图：图甲古代筒车实景与图乙取水处至倒水处模型示意图', 460);
  setImg('phy8b_cq_fin_25_q14',     'assets/exams/phy8b-cq-fin-2025/q14.png',     '第14题图：“新光华”号半潜船实景及甲空舱、乙注水、丙装货排水工作示意图', 660);
  setImg('phy8b_cq_fin_25_q15',     'assets/exams/phy8b-cq-fin-2025/q15.png',     '第15题图：2段绳承重的滑轮组与工人匀速提升重物示意图', 215);
  setImg('phy8b_cq_fin_25_q17',     'assets/exams/phy8b-cq-fin-2025/q17.png',     '第17题图：装修工人使用灌有水的透明塑料软管找水平高度', 205);
  setImg('phy8b_cq_fin_25_q18',     'assets/exams/phy8b-cq-fin-2025/q18.png',     '第18题图：未装满水且密闭的矿泉水瓶正立A与倒立B放置示意图', 210);
  setImg('phy8b_cq_fin_25_q19',     'assets/exams/phy8b-cq-fin-2025/q19.png',     '第19题图：苹果丢入深水中激起水花的实景图', 185);
  setImg('phy8b_cq_fin_25_q20',     'assets/exams/phy8b-cq-fin-2025/q20.png',     '第20题图：匀速升空的孔明灯及重心作用点O', 195);
  setImg('phy8b_cq_fin_25_q20_ans', 'assets/exams/phy8b-cq-fin-2025/q20_ans.png', '第20题参考作图：过重心O竖直向上画浮力F_浮与竖直向下画重力G，两线段严格等长', 660);
  setImg('phy8b_cq_fin_25_q21',     'assets/exams/phy8b-cq-fin-2025/q21.png',     '第21题图：山东杂技演员骑独轮车通过斜面示意图', 215);
  setImg('phy8b_cq_fin_25_q21_ans', 'assets/exams/phy8b-cq-fin-2025/q21_ans.png', '第21题参考作图：在车轮与斜面接触点处画垂直于斜面向下的压力F并标注直角符号', 660);
  setImg('phy8b_cq_fin_25_q22',     'assets/exams/phy8b-cq-fin-2025/q22.png',     '第22题图：济南东护城河船闸与游船实景图', 235);
  setImg('phy8b_cq_fin_25_q23',     'assets/exams/phy8b-cq-fin-2025/q23.png',     '第23题图：我国自主研发四轮长航程极地漫游机器人实景图', 255);
  setImg('phy8b_cq_fin_25_q24',     'assets/exams/phy8b-cq-fin-2025/q24.png',     '第24题图：图甲跳伞训练实景与图乙运动员下落过程v-t速度时间关系图像', 490);
  setImg('phy8b_cq_fin_25_q25',     'assets/exams/phy8b-cq-fin-2025/q25.png',     '第25题图：图甲对折硬卡片套橡皮筋弹跳装置与图乙A、B、C、D四种豁口卡片对比', 540);
  setImg('phy8b_cq_fin_25_q26',     'assets/exams/phy8b-cq-fin-2025/q26.png',     '第26题图：图甲蜡烛“跷跷板”实景、图乙杠杆平衡器材与图丙宽板杠杆OD>OA=OC示意图', 540);
  setImg('phy8b_cq_fin_25_q27',     'assets/exams/phy8b-cq-fin-2025/q27.png',     '第27题图：图甲带孔水瓶①②、图乙橡皮膜③④、图丁三通接头与图丙U形管压强计a~f实验图', 680);

  // =========================================================================
  // Paper #313: 2025年11月济南市历城区九年级（上）期中物理真题卷（2025-2026学年）
  // 32幅纯白底超清图（30幅1:1原卷精裁图 + 2幅双色高清参考作图：Q20小区门禁“或”逻辑并联开关电路图、Q26实物电路补连与I-U关系描点拟合直线双面板参考图） (phy9a-lc-mid-2025)
  // =========================================================================
  setImg('phy9a_lc_mid_25_q1',      'assets/exams/phy9a-lc-mid-2025/q1.png',      '第1题图：地球水循环三态变化示意图（①汽化、②液化、③凝华、④熔化）', 420);
  setImg('phy9a_lc_mid_25_q2',      'assets/exams/phy9a-lc-mid-2025/q2.png',      '第2题图：点燃后喷火旋转的地面烟花实景图', 220);
  setImg('phy9a_lc_mid_25_q4',      'assets/exams/phy9a-lc-mid-2025/q4.png',      '第4题图：科普栏目主持人站在轻质风车下热空气推动风车转动图', 220);
  setImg('phy9a_lc_mid_25_q4_a',    'assets/exams/phy9a-lc-mid-2025/q4_a.png',    '第4题选项A：汽油机排气冲程示意图', 135);
  setImg('phy9a_lc_mid_25_q4_b',    'assets/exams/phy9a-lc-mid-2025/q4_b.png',    '第4题选项B：汽油机压缩冲程示意图', 135);
  setImg('phy9a_lc_mid_25_q4_c',    'assets/exams/phy9a-lc-mid-2025/q4_c.png',    '第4题选项C：汽油机做功冲程示意图（火花塞点火、活塞下行）', 135);
  setImg('phy9a_lc_mid_25_q4_d',    'assets/exams/phy9a-lc-mid-2025/q4_d.png',    '第4题选项D：汽油机吸气冲程示意图', 135);
  setImg('phy9a_lc_mid_25_q5',      'assets/exams/phy9a-lc-mid-2025/q5.png',      '第5题图：四模式旋转闹钟实物图与内部小铜球虚线框触点结构图', 380);
  setImg('phy9a_lc_mid_25_q6',      'assets/exams/phy9a-lc-mid-2025/q6.png',      '第6题图：两灯泡并联及干路电流表A₁、L₂支路电流表A₂实物电路图', 250);
  setImg('phy9a_lc_mid_25_q7',      'assets/exams/phy9a-lc-mid-2025/q7.png',      '第7题图：充电桩、彩灯串、三盏吊灯与台灯四幅用电器实景图', 580);
  setImg('phy9a_lc_mid_25_q8_a',    'assets/exams/phy9a-lc-mid-2025/q8_a.png',    '第8题选项A：电源右正左负导致电压表正负接线柱反接电路图', 180);
  setImg('phy9a_lc_mid_25_q8_b',    'assets/exams/phy9a-lc-mid-2025/q8_b.png',    '第8题选项B：电压表跨接两灯总电压且极性反接电路图', 180);
  setImg('phy9a_lc_mid_25_q8_c',    'assets/exams/phy9a-lc-mid-2025/q8_c.png',    '第8题选项C：L₁、L₂并联且电压表正进负出测L₁电压正确电路图', 185);
  setImg('phy9a_lc_mid_25_q8_d',    'assets/exams/phy9a-lc-mid-2025/q8_d.png',    '第8题选项D：电压表与L₁串联错误接法电路图', 180);
  setImg('phy9a_lc_mid_25_q9',      'assets/exams/phy9a-lc-mid-2025/q9.png',      '第9题图：电阻R₁、R₂串联及电流表、测R₂电压表实物电路图', 260);
  setImg('phy9a_lc_mid_25_q10',     'assets/exams/phy9a-lc-mid-2025/q10.png',     '第10题图：电动汽车“油门”旋钮变阻器（E、O、F）与R₀、V、A车速仪电路图', 250);
  setImg('phy9a_lc_mid_25_q11',     'assets/exams/phy9a-lc-mid-2025/q11.png',     '第11题图：饮料展售柜、发高烧人物、干电池与家用电视机四幅生活估测图', 600);
  setImg('phy9a_lc_mid_25_q12',     'assets/exams/phy9a-lc-mid-2025/q12.png',     '第12题图：图甲农作物烘干设备实景与图乙分度值2℃读数为16℃的水银温度计', 300);
  setImg('phy9a_lc_mid_25_q13',     'assets/exams/phy9a-lc-mid-2025/q13.png',     '第13题图：中国二十四节气传统圆盘示意图', 235);
  setImg('phy9a_lc_mid_25_q14',     'assets/exams/phy9a-lc-mid-2025/q14.png',     '第14题图：水平支架上可自由转动的饮料吸管PQ静电实验示意图', 240);
  setImg('phy9a_lc_mid_25_q15',     'assets/exams/phy9a-lc-mid-2025/q15.png',     '第15题图：教材四大典型实验（甲吸热能力、乙冰熔化、丙影响电阻因素、丁变阻器调光）', 640);
  setImg('phy9a_lc_mid_25_q17',     'assets/exams/phy9a-lc-mid-2025/q17.png',     '第17题图：《天工开物》古代造纸“透火焙干”示意图', 200);
  setImg('phy9a_lc_mid_25_q19',     'assets/exams/phy9a-lc-mid-2025/q19.png',     '第19题图：R₁、R₂并联含甲表、支路开关S₁及干路开关S与电流表A电路图', 210);
  setImg('phy9a_lc_mid_25_q20',     'assets/exams/phy9a-lc-mid-2025/q20.png',     '第20题图：小区门禁系统实景与顶部含220V电源符号的设计虚线框', 480);
  setImg('phy9a_lc_mid_25_q20_ans', 'assets/exams/phy9a-lc-mid-2025/q20_ans.png', '第20题参考电路图：人脸识别开关S₁与刷卡开关S₂并联后再与干路电动机M串联接220V电源', 560);
  setImg('phy9a_lc_mid_25_q21',     'assets/exams/phy9a-lc-mid-2025/q21.png',     '第21题图：木炭加热铜锅涮肉实景图', 215);
  setImg('phy9a_lc_mid_25_q22',     'assets/exams/phy9a-lc-mid-2025/q22.png',     '第22题图：R₁、R₂并联含干路电流表A与R₁支路电流表A₁电路图', 225);
  setImg('phy9a_lc_mid_25_q23',     'assets/exams/phy9a-lc-mid-2025/q23.png',     '第23题图：图甲热敏电阻R_热-t曲线（20℃/50Ω、40℃/20Ω、100℃/10Ω）与图乙串联测温电路', 580);
  setImg('phy9a_lc_mid_25_q24',     'assets/exams/phy9a-lc-mid-2025/q24.png',     '第24题图：图甲水沸腾装置（铁夹a、铁圈b）、图乙水沸腾温度曲线与图丙乙醇/甲醇/乙醛沸腾曲线', 640);
  setImg('phy9a_lc_mid_25_q25',     'assets/exams/phy9a-lc-mid-2025/q25.png',     '第25题图：图甲串联电压电路、图乙电压表未调零、图丙15V量程偏角过小与图丁双电压表定量电路', 640);
  setImg('phy9a_lc_mid_25_q26',     'assets/exams/phy9a-lc-mid-2025/q26.png',     '第26题图：图甲待补连实物电路、图乙电流表表盘（0.3A）、图丙I-U坐标纸与第(5)②问I-1/R图象', 640);
  setImg('phy9a_lc_mid_25_q26_ans', 'assets/exams/phy9a-lc-mid-2025/q26_ans.png', '第26题双色参考作图：左图(1)实物电路补连（红线变阻器左下连R左、蓝线电压表3V连R右）与右图(4)①I-U描点过原点拟合直线', 660);

  // Paper #314: 2025年11月济南市槐荫区八年级（上）期中物理真题卷（2025-2026学年）
  // 26幅纯白底超清图（25幅5K原生1:1全彩/原色调精裁图 + 1幅双色矢量规范参考作图：Q16(5)锦鲤水中射向空气反射折射光路与折射角r） (phy8a-hy-mid-2025)
  setImg('phy8a_hy_mid_25_q2',      'assets/exams/phy8a-hy-mid-2025/q2.png',      '第2题图：琴师演奏传统古琴全彩实景图', 290);
  setImg('phy8a_hy_mid_25_q3_a',    'assets/exams/phy8a-hy-mid-2025/q3_a.png',    '第3题选项A图：木块左端对齐厚刻度尺左端边缘（未对准0cm刻线）', 220);
  setImg('phy8a_hy_mid_25_q3_b',    'assets/exams/phy8a-hy-mid-2025/q3_b.png',    '第3题选项B图：厚刻度尺侧放有刻度一侧紧贴木块且对准0cm刻线', 220);
  setImg('phy8a_hy_mid_25_q3_c',    'assets/exams/phy8a-hy-mid-2025/q3_c.png',    '第3题选项C图：厚刻度尺背面贴木块、有刻度一面远离被测物体', 220);
  setImg('phy8a_hy_mid_25_q3_d',    'assets/exams/phy8a-hy-mid-2025/q3_d.png',    '第3题选项D图：厚刻度尺相对木块边缘明显放歪倾斜', 220);
  setImg('phy8a_hy_mid_25_q5',      'assets/exams/phy8a-hy-mid-2025/q5.png',      '第5题图：敦煌100兆瓦熔盐塔式光热电站实景图甲与定日镜反射太阳光至吸热器原理图乙', 520);
  setImg('phy8a_hy_mid_25_q6_a',    'assets/exams/phy8a-hy-mid-2025/q6_a.png',    '第6题选项A图：男歌唱家（高频率大振幅）与女歌唱家（低频率大振幅）声波对比图', 260);
  setImg('phy8a_hy_mid_25_q6_b',    'assets/exams/phy8a-hy-mid-2025/q6_b.png',    '第6题选项B图：男歌唱家（低频率大振幅）与女歌唱家（高频率小振幅）声波对比图', 260);
  setImg('phy8a_hy_mid_25_q6_c',    'assets/exams/phy8a-hy-mid-2025/q6_c.png',    '第6题选项C图：男歌唱家（高频率小振幅）与女歌唱家（高频率大振幅）声波对比图', 260);
  setImg('phy8a_hy_mid_25_q6_d',    'assets/exams/phy8a-hy-mid-2025/q6_d.png',    '第6题选项D图：男歌唱家（低频率小振幅）与女歌唱家（高频率大振幅）声波对比图', 260);
  setImg('phy8a_hy_mid_25_q7_a',    'assets/exams/phy8a-hy-mid-2025/q7_a.png',    '第7题选项A图：平行太阳光经凸透镜折射后会聚于右侧焦点F', 240);
  setImg('phy8a_hy_mid_25_q7_b',    'assets/exams/phy8a-hy-mid-2025/q7_b.png',    '第7题选项B图：来自左侧焦点F的光线经凸透镜后继续发散（错误光路）', 240);
  setImg('phy8a_hy_mid_25_q7_c',    'assets/exams/phy8a-hy-mid-2025/q7_c.png',    '第7题选项C图：来自左侧焦点F的光线经凹透镜后平行射出（错误光路）', 240);
  setImg('phy8a_hy_mid_25_q7_d',    'assets/exams/phy8a-hy-mid-2025/q7_d.png',    '第7题选项D图：平行光线经凹透镜后会聚于右侧焦点F（错误光路）', 240);
  setImg('phy8a_hy_mid_25_q8',      'assets/exams/phy8a-hy-mid-2025/q8.png',      '第8题图：小明直立于竖直放置的低矮试鞋镜（平面镜）前全彩示意图', 250);
  setImg('phy8a_hy_mid_25_q9',      'assets/exams/phy8a-hy-mid-2025/q9.png',      '第9题图：盛水容器底部带阀门K及与水平成40°角入射光线示意图', 260);
  setImg('phy8a_hy_mid_25_q10',     'assets/exams/phy8a-hy-mid-2025/q10.png',     '第10题图：棱长h=10cm正方体透明塑料昆虫标本观察盒（盒盖嵌入薄透镜、盒底放标本）', 260);
  setImg('phy8a_hy_mid_25_q14',     'assets/exams/phy8a-hy-mid-2025/q14.png',     '第14题图：可沿ON折叠硬白纸板ENF竖直立于平面镜MP上（入射光线与镜面成50°夹角）', 300);
  setImg('phy8a_hy_mid_25_q16',     'assets/exams/phy8a-hy-mid-2025/q16.png',     '第16题图：列车窗台立硬币、两三角板配刻度尺测1元硬币直径（5.00cm～7.50cm）、趵突泉观澜亭、“网红胖锦鲤”及锦鲤水中射向空气入射光路作图原图', 600);
  setImg('phy8a_hy_mid_25_q16_ans', 'assets/exams/phy8a-hy-mid-2025/q16_ans.png', '第16(5)题双色矢量参考作图：蓝色虚线法线（标直角符号与折射角r）＋红色实线反射光线（反射角等于入射角）与远离法线的折射光线', 640);
  setImg('phy8a_hy_mid_25_q17',     'assets/exams/phy8a-hy-mid-2025/q17.png',     '第17题图：高速摄影机拍摄的子弹高速穿过西红柿全彩实景照片', 300);
  setImg('phy8a_hy_mid_25_q18',     'assets/exams/phy8a-hy-mid-2025/q18.png',     '第18题图：公路交通标志牌（限速60、济南西站15km）', 290);
  setImg('phy8a_hy_mid_25_q19',     'assets/exams/phy8a-hy-mid-2025/q19.png',     '第19题图：城市巡警电动巡逻车全彩实景图', 290);
  setImg('phy8a_hy_mid_25_q20',     'assets/exams/phy8a-hy-mid-2025/q20.png',     '第20题图：测量斜面小车平均速度实验装置（A处80.0cm/10:10:00、B处40.0cm/10:10:05、C处金属片0.0cm/10:10:07）', 580);
  setImg('phy8a_hy_mid_25_q21',     'assets/exams/phy8a-hy-mid-2025/q21.png',     '第21题图：探究平面镜成像特点装置图甲、玻璃板竖直/左倾/右倾对比图乙（1、2、3）及绕M点转动平面镜MN至MN′图丙', 620);
  setImg('phy8a_hy_mid_25_q22',     'assets/exams/phy8a-hy-mid-2025/q22.png',     '第22题图：图甲平行光测焦距（20.0cm～30.0cm）、图乙4.0cm F形光源、图丙光具座装置及第(4)问观察方式A、B、C对比图', 640);

  // Paper #315: 2025年11月济南市历城区八年级（上）期中物理真题卷（2025-2026学年）
  // 32幅纯白底超清图（30幅5K原生1:1原卷全彩/原色调精裁图 + 2幅双色几何精确参考作图：Q20追日镜入射光线、Q21倾斜玻璃板对称虚像 A'B'） (phy8a-lc-mid-2025)
  // =========================================================================
  setImg('phy8a_lc_mid_25_q1',      'assets/exams/phy8a-lc-mid-2025/q1.png',      '第1题图：引力一号遥二运载火箭发射升空彩色实景图', 340);
  setImg('phy8a_lc_mid_25_q3',      'assets/exams/phy8a-lc-mid-2025/q3.png',      '第3题图：装有不同量水的8个玻璃瓶与敲击细棒示意图', 310);
  setImg('phy8a_lc_mid_25_q6',      'assets/exams/phy8a-lc-mid-2025/q6.png',      '第6题图：透明刻度尺放在物理课本上透过尺面观察到文字“更高”实景图', 300);
  setImg('phy8a_lc_mid_25_q6_a',    'assets/exams/phy8a-lc-mid-2025/q6_a.png',    '第6题选项A图：我国古代利用日晷计时', 210);
  setImg('phy8a_lc_mid_25_q6_b',    'assets/exams/phy8a-lc-mid-2025/q6_b.png',    '第6题选项B图：幕布上呈现人偶的剪影（皮影戏）', 240);
  setImg('phy8a_lc_mid_25_q6_c',    'assets/exams/phy8a-lc-mid-2025/q6_c.png',    '第6题选项C图：削冰成镜向日取火（冰凸透镜折射会聚）', 240);
  setImg('phy8a_lc_mid_25_q6_d',    'assets/exams/phy8a-lc-mid-2025/q6_d.png',    '第6题选项D图：石拱桥在水中形成倒影', 240);
  setImg('phy8a_lc_mid_25_q7_a',    'assets/exams/phy8a-lc-mid-2025/q7_a.png',    '第7题选项A图：小鸭与水中正立同向“倒影”示意图', 220);
  setImg('phy8a_lc_mid_25_q7_b',    'assets/exams/phy8a-lc-mid-2025/q7_b.png',    '第7题选项B图：小鸭与水中上下倒立对称、鸭头同朝左的正确倒影示意图', 220);
  setImg('phy8a_lc_mid_25_q7_c',    'assets/exams/phy8a-lc-mid-2025/q7_c.png',    '第7题选项C图：小鸭与水中上下倒立且左右翻转的错误倒影示意图', 220);
  setImg('phy8a_lc_mid_25_q7_d',    'assets/exams/phy8a-lc-mid-2025/q7_d.png',    '第7题选项D图：小鸭与水中正立且左右翻转的错误倒影示意图', 220);
  setImg('phy8a_lc_mid_25_q9',      'assets/exams/phy8a-lc-mid-2025/q9.png',      '第9题图：新型“光导纤维照明系统”采光器实景图甲与凸透镜会聚、光纤内壁反射原理图乙', 580);
  setImg('phy8a_lc_mid_25_q10',     'assets/exams/phy8a-lc-mid-2025/q10.png',     '第10题图：四幅光学光路图（甲空气→水折射、乙小孔成像、丙室外→玻璃→室内折射、丁对岸树木倒影）', 640);
  setImg('phy8a_lc_mid_25_q11',     'assets/exams/phy8a-lc-mid-2025/q11.png',     '第11题图：某学校餐厅学生就餐实景彩色图', 310);
  setImg('phy8a_lc_mid_25_q12',     'assets/exams/phy8a-lc-mid-2025/q12.png',     '第12题图：四幅物理情景图（甲海市蜃楼、乙反射光路可逆板P/Q、丙敲鼓纸屑弹起、丁斜面小车测平均速度）', 600);
  setImg('phy8a_lc_mid_25_q14',     'assets/exams/phy8a-lc-mid-2025/q14.png',     '第14题图：自动售货机手机声波支付感应区彩色实景图', 300);
  setImg('phy8a_lc_mid_25_q15_a',   'assets/exams/phy8a-lc-mid-2025/q15_a.png',   '第15题选项A图：中国空间站内航天员直接面对面语言交流', 220);
  setImg('phy8a_lc_mid_25_q15_b',   'assets/exams/phy8a-lc-mid-2025/q15_b.png',   '第15题选项B图：彩色电视机屏幕红、绿、蓝三原色像素局部放大图', 220);
  setImg('phy8a_lc_mid_25_q15_c',   'assets/exams/phy8a-lc-mid-2025/q15_c.png',   '第15题选项C图：天宫课堂王亚平太空水球凸透镜成像实验', 220);
  setImg('phy8a_lc_mid_25_q15_d',   'assets/exams/phy8a-lc-mid-2025/q15_d.png',   '第15题选项D图：天和核心舱与问天、梦天实验舱完成对接后的中国空间站', 260);
  setImg('phy8a_lc_mid_25_q16',     'assets/exams/phy8a-lc-mid-2025/q16.png',     '第16题图：图甲竖直刻度尺测书厚度（1.00cm至1.70cm）与图乙机械停表读数（5min38.5s=338.5s）', 580);
  setImg('phy8a_lc_mid_25_q17',     'assets/exams/phy8a-lc-mid-2025/q17.png',     '第17题图：徂徕北音乐公路彩色实景图(a)与甲、乙两车频闪照片图(b)', 580);
  setImg('phy8a_lc_mid_25_q19',     'assets/exams/phy8a-lc-mid-2025/q19.png',     '第19题图：水盆斜插平面镜分解太阳光在白墙上呈现彩色光带实景图', 360);
  setImg('phy8a_lc_mid_25_q20',     'assets/exams/phy8a-lc-mid-2025/q20.png',     '第20题图：敦煌百兆瓦级熔盐塔式光热电站图甲与追日镜MN反射太阳光至高塔吸热器A点光路图乙', 580);
  setImg('phy8a_lc_mid_25_q20_ans', 'assets/exams/phy8a-lc-mid-2025/q20_ans.png', '第20题参考作图：过入射点O作垂直于追日镜MN的虚线法线（标直角），法线右侧作实线入射光线使i=r（箭头指向O）', 620);
  setImg('phy8a_lc_mid_25_q21',     'assets/exams/phy8a-lc-mid-2025/q21.png',     '第21题图：科技馆3D全息投影展示台图甲与倾斜玻璃板MN、物体AB成像模拟作图图乙', 540);
  setImg('phy8a_lc_mid_25_q21_ans', 'assets/exams/phy8a-lc-mid-2025/q21_ans.png', '第21题参考作图：过A、B作MN虚线垂线（标直角），镜后等距定对称点A\'、B\'，虚线连B\'A\'且A\'端标箭头', 580);
  setImg('phy8a_lc_mid_25_q22',     'assets/exams/phy8a-lc-mid-2025/q22.png',     '第22题图：斜面小车沿斜面A→B→C运动测平均速度实验装置图', 480);
  setImg('phy8a_lc_mid_25_q23',     'assets/exams/phy8a-lc-mid-2025/q23.png',     '第23题图：探究光的反射定律实验装置图甲、整体向后折纸板图乙与沿PQ剪开仅折上半部图丙', 580);
  setImg('phy8a_lc_mid_25_q24',     'assets/exams/phy8a-lc-mid-2025/q24.png',     '第24题图：探究平面镜成像特点装置图甲、光屏观察位置①②③侧视图乙与方格纸像物位置记录图丙', 640);
  setImg('phy8a_lc_mid_25_q25',     'assets/exams/phy8a-lc-mid-2025/q25.png',     '第25题图：小新骑行共享单车前往山东省博物馆手机骑行信息截图（距离3km、时间15min）', 320);
  setImg('phy8a_lc_mid_25_q26',     'assets/exams/phy8a-lc-mid-2025/q26_photo.png?v=1', '第26题图：高速公路区间测速标识牌（前方区间测速，长度66km；下方圆牌限速100）', 240);

  // =========================================================================
  // Paper #316: 2025年11月济南市章丘区八年级（上）期中物理真题卷（2025-2026学年）
  // 27幅纯白底超清图（25幅5K 1:1原卷全彩/原色调精裁图完整保留彩色实景与虚线配色 + 2幅双色标准参考作图：Q20倾斜平面镜成像与Q21空气射向玻璃反射折射双光路） (phy8a-zq-mid-2025)
  // =========================================================================
  setImg('phy8a_zq_mid_25_q2',      'assets/exams/phy8a-zq-mid-2025/q2.png',      '第2题图：小球从A点沿直线运动到F点的频闪照片与刻度尺（0cm～13cm）', 580);
  setImg('phy8a_zq_mid_25_q4',      'assets/exams/phy8a-zq-mid-2025/q4.png',      '第4题图：向东运动的物体A、B相对参考点O的s-t图像（B起点5m，A在3s出发，5s末相交于10m）', 250);
  setImg('phy8a_zq_mid_25_q5',      'assets/exams/phy8a-zq-mid-2025/q5.png',      '第5题图：甲（音叉入水溅水花）、乙（真空罩抽气）、丙（水中音乐盒）、丁（齿轮撞击纸片）四幅课本插图', 580);
  setImg('phy8a_zq_mid_25_q6',      'assets/exams/phy8a-zq-mid-2025/q6.png',      '第6题图：手机超声波指纹识别系统实物示意图', 210);
  setImg('phy8a_zq_mid_25_q6_a',    'assets/exams/phy8a-zq-mid-2025/q6_a.png',    '第6题选项A：B、D最高等高，A、C居中等高，E最低（对应0.30/0.36/0.30/0.36/0.26ms）', 155);
  setImg('phy8a_zq_mid_25_q6_b',    'assets/exams/phy8a-zq-mid-2025/q6_b.png',    '第6题选项B：B最高、D略低、C与E等低指纹示意图', 155);
  setImg('phy8a_zq_mid_25_q6_c',    'assets/exams/phy8a-zq-mid-2025/q6_c.png',    '第6题选项C：A与E最高、B与D最低指纹示意图', 155);
  setImg('phy8a_zq_mid_25_q6_d',    'assets/exams/phy8a-zq-mid-2025/q6_d.png',    '第6题选项D：A、C、E最高、D最低指纹示意图', 155);
  setImg('phy8a_zq_mid_25_q7_a',    'assets/exams/phy8a-zq-mid-2025/q7_a.png',    '第7题选项A：光由水射入空气沿直线未偏折光路图', 155);
  setImg('phy8a_zq_mid_25_q7_b',    'assets/exams/phy8a-zq-mid-2025/q7_b.png',    '第7题选项B：光由水斜射入空气远离法线偏折光路图（折射角大于入射角）', 155);
  setImg('phy8a_zq_mid_25_q7_c',    'assets/exams/phy8a-zq-mid-2025/q7_c.png',    '第7题选项C：光由水斜射入空气靠近法线偏折光路图', 155);
  setImg('phy8a_zq_mid_25_q7_d',    'assets/exams/phy8a-zq-mid-2025/q7_d.png',    '第7题选项D：光由空气斜射入水中靠近法线偏折光路图', 155);
  setImg('phy8a_zq_mid_25_q8',      'assets/exams/phy8a-zq-mid-2025/q8.png',      '第8题图：探究平面镜成像特点实验装置图（玻璃、支架、白纸、点燃蜡烛A与蜡烛B）', 310);
  setImg('phy8a_zq_mid_25_q9',      'assets/exams/phy8a-zq-mid-2025/q9.png',      '第9题图：塔式热发电系统定日镜M反射太阳光会聚到高塔顶部接收器B示意图', 260);
  setImg('phy8a_zq_mid_25_q10',     'assets/exams/phy8a-zq-mid-2025/q10.png',     '第10题图：小明水平向左缓缓推动玻璃窗观察室内吊灯成像示意图', 210);
  setImg('phy8a_zq_mid_25_q12',     'assets/exams/phy8a-zq-mid-2025/q12.png',     '第12题图：甲（弹奏古筝）、乙（音叉轻触乒乓球）、丙（医院B超）、丁（摩托车消声器）四连图', 600);
  setImg('phy8a_zq_mid_25_q16',     'assets/exams/phy8a-zq-mid-2025/q16.png',     '第16题图：甲（两直角三角板卡测一元硬币直径2.00cm～4.50cm）与乙（机械停表局部放大读数32s）', 600);
  setImg('phy8a_zq_mid_25_q17',     'assets/exams/phy8a-zq-mid-2025/q17.png',     '第17题图：白鹭向湖面俯冲捕食及其清晰水面倒影实景图', 250);
  setImg('phy8a_zq_mid_25_q18',     'assets/exams/phy8a-zq-mid-2025/q18.png',     '第18题图：京昆高速蒲城出入口附近“日晷”实景图', 250);
  setImg('phy8a_zq_mid_25_q20',     'assets/exams/phy8a-zq-mid-2025/q20.png',     '第20题图：倾斜平面镜MN与镜前竖直物体箭头AB作图原图', 220);
  setImg('phy8a_zq_mid_25_q20_ans', 'assets/exams/phy8a-zq-mid-2025/q20_ans.png', '第20题参考作图：过A、B作MN蓝虚线垂线并标直角符号与等距记号，红虚线连对称虚像A\'B\'且A\'端标箭头', 540);
  setImg('phy8a_zq_mid_25_q21',     'assets/exams/phy8a-zq-mid-2025/q21.png',     '第21题图：空气与玻璃交界面、蓝虚线法线及反射光线OC（与界面夹角40°）作图原图', 250);
  setImg('phy8a_zq_mid_25_q21_ans', 'assets/exams/phy8a-zq-mid-2025/q21_ans.png', '第21题参考作图：空气法线左侧对称作实线入射光线AO并标入射角50°，玻璃法线右侧作靠近法线的实线折射光线OB', 540);
  setImg('phy8a_zq_mid_25_q23',     'assets/exams/phy8a-zq-mid-2025/q23.png',     '第23题图：火车匀速从山崖驶向大桥（桥尾、桥头、向左速度箭头v、山崖）示意图', 580);
  setImg('phy8a_zq_mid_25_q24',     'assets/exams/phy8a-zq-mid-2025/q24.png',     '第24题图：玻璃真空钟罩声学实验装置图（轻质小球、发声体、特殊装置、抽气口）', 230);
  setImg('phy8a_zq_mid_25_q25',     'assets/exams/phy8a-zq-mid-2025/q25.png',     '第25题图：甲（竖直纸板ABCD探究反射）、乙（向后倾斜纸板）、丙（液面微变监视器S₁与S₂）三图合集', 640);
  setImg('phy8a_zq_mid_25_q26',     'assets/exams/phy8a-zq-mid-2025/q26.png',     '第26题图：图1（甲秦代木牍放大、乙太阳光测焦距10.0cm、丙光具座25/50/67cm成像）、图2（无人机）与图3（主光轴a、F、b、c、d）', 640);

  // =========================================================================
  // Paper #317: 2026年11月济南市历下区九年级（上）期中语文真题卷（2026-2027学年）
  // 2幅纯白底超清原卷精裁图（第4题【观展·鉴峥嵘】手编草鞋/半条被子/金色鱼钩三栏展品表 + 第5题【留言·传薪火】大前提/小前提/结论留言提纲图） (cn9a-lx-mid-2026)
  // =========================================================================
  setImg('cn9a_lx_mid_26_q4_table', 'assets/exams/cn9a-lx-mid-2026/q4_exhibit_table.png', '第4题【观展·鉴峥嵘】三栏展品表：手编草鞋、半条被子、金色鱼钩（含原卷实绘插图与楷体说明）', 660);
  setImg('cn9a_lx_mid_26_q5_outline', 'assets/exams/cn9a-lx-mid-2026/q5_outline.png', '第5题【留言·传薪火】留言提纲演绎推理流程图：大前提“一切宝贵的精神财富都值得代代传承。”→ 小前提（1）→ 结论（2）', 620);

  // =========================================================================
  // Paper #318: 2026年4月济南市高新区九年级中考一模化学真题卷（2025-2026学年）
  // 21幅 1:1 纯白底原卷超清精裁图（含原灰网底色/点彩质感100%保真） (chem9b-gx-ym1-2026)
  // =========================================================================
  setImg('chem9b_gx_ym1_26_q2_a', 'assets/exams/chem9b-gx-ym1-2026/q2_a.png', '第2题选项A：滴加溶液（胶头滴管竖直悬空滴加）', 135);
  setImg('chem9b_gx_ym1_26_q2_b', 'assets/exams/chem9b-gx-ym1-2026/q2_b.png', '第2题选项B：读取液体体积（视线水平但对准凹液面上沿）', 175);
  setImg('chem9b_gx_ym1_26_q2_c', 'assets/exams/chem9b-gx-ym1-2026/q2_c.png', '第2题选项C：测定溶液的pH（玻璃棒蘸取待测液滴在玻璃片上的pH试纸）', 175);
  setImg('chem9b_gx_ym1_26_q2_d', 'assets/exams/chem9b-gx-ym1-2026/q2_d.png', '第2题选项D：蒸发溶液（蒸发皿直接加热并用玻璃棒不断搅拌）', 150);
  setImg('chem9b_gx_ym1_26_q3',   'assets/exams/chem9b-gx-ym1-2026/q3.png',   '第3题图：中考化学试卷答题卡考生信息条形码（样码：考场号01 座号05 0105113488 张三）', 220);
  setImg('chem9b_gx_ym1_26_q5',   'assets/exams/chem9b-gx-ym1-2026/q5.png',   '第5题图：核外电子排布（+x，2 8 8）及氯（17 Cl）、氩（18 Ar）、钾（19 K）元素周期表原灰底信息格', 480);
  setImg('chem9b_gx_ym1_26_q7',   'assets/exams/chem9b-gx-ym1-2026/q7.png',   '第7题图：U形管石墨电极电解含少量NaOH的水装置示意图（左负右正、两侧气球）', 220);
  setImg('chem9b_gx_ym1_26_q8_a', 'assets/exams/chem9b-gx-ym1-2026/q8_a.png', '第8题选项A：两瓶二氧化碳分别放干燥与湿润石蕊纸花探究二氧化碳与水能否反应', 175);
  setImg('chem9b_gx_ym1_26_q8_b', 'assets/exams/chem9b-gx-ym1-2026/q8_b.png', '第8题选项B：氧化钙加入水中连接U形管液面变化证明氧化钙遇水放热', 170);
  setImg('chem9b_gx_ym1_26_q8_c', 'assets/exams/chem9b-gx-ym1-2026/q8_c.png', '第8题选项C：铂丝催化剂、安全管与过氧化氢溶液装置（题述用安全管直接控制反应发生与停止）', 185);
  setImg('chem9b_gx_ym1_26_q8_d', 'assets/exams/chem9b-gx-ym1-2026/q8_d.png', '第8题选项D：铁丝分别插入硫酸铜溶液与硫酸锌溶液验证金属活动性锌>铁>铜', 185);
  setImg('chem9b_gx_ym1_26_q9',   'assets/exams/chem9b-gx-ym1-2026/q9.png',   '第9题图：SO₂的四条转化和利用路径网络图（①H₂SO₃、②SO₃、③CaSO₄、④S）', 340);
  setImg('chem9b_gx_ym1_26_q10',  'assets/exams/chem9b-gx-ym1-2026/q10.png',  '第10题图：CH₄与CuO循环反应流程图（反应①生成CO₂、H₂O和Cu₂O；反应②与O₂化合再生CuO）', 340);
  setImg('chem9b_gx_ym1_26_q12',  'assets/exams/chem9b-gx-ym1-2026/q12.png',  '第12题图：图甲KNO₃与NH₄Cl溶解度曲线（t₁℃时NH₄Cl为37.2g）、图乙t₁℃及图丙t₂℃烧杯a、b溶解现象', 640);
  setImg('chem9b_gx_ym1_26_q13',  'assets/exams/chem9b-gx-ym1-2026/q13.png',  '第13题图：可乐罐与椰汁罐加足量稀硫酸数字化压强测量装置及压强—时间变化曲线图', 660);
  setImg('chem9b_gx_ym1_26_q14',  'assets/exams/chem9b-gx-ym1-2026/q14.png',  '第14题图：图1 NaHSO₄解离微观图、图2与Ba(OH)₂反应微观示意图、图3 Na⁺个数随Ba(OH)₂固体质量变化曲线（a、b、c、d）', 640);
  setImg('chem9b_gx_ym1_26_q16',  'assets/exams/chem9b-gx-ym1-2026/q16.png',  '第16题图：硝酸银与硝酸铜混合溶液中漂浮的塑料小球示意图', 145);
  setImg('chem9b_gx_ym1_26_q17',  'assets/exams/chem9b-gx-ym1-2026/q17.png',  '第17题图：图1甲烷与硫化氢催化反应微观示意图（H、C、S图例）及图2甲烷水蒸气制氢透氢膜反应器流程图', 680);
  setImg('chem9b_gx_ym1_26_q18',  'assets/exams/chem9b-gx-ym1-2026/q18.png',  '第18题图：（1）CO₂制取图1、温室效应红墨水图2、吸收效果对比图3；（2）木糖醇元素组成燃烧测定A～F串联装置图', 680);
  setImg('chem9b_gx_ym1_26_q19',  'assets/exams/chem9b-gx-ym1-2026/q19.png',  '第19题图：以卤片为原料经粉碎机、10%NaOH沉铁反应器、BaCl₂脱硫反应器、过滤器制备MgCl₂·6H₂O工艺流程图', 660);
  setImg('chem9b_gx_ym1_26_q20',  'assets/exams/chem9b-gx-ym1-2026/q20.png',  '第20题图：（1）任务一A～D DIY装置与任务二甲乙丙验证试管；（2）固体混合物A、B逐步加硝酸钡、氢氧化钡、硝酸银与稀硝酸推断流程图', 680);

  // =========================================================================
  // Paper #319: 2026年4月济南市高新区九年级中考一模语文真题卷（含官方参考答案）
  // 1幅纯白底超清原卷精裁图（第4题“春日里的登山研学”圆形徽标“千里之行，始于足下”及《说文解字注》“研”“学”小篆字义卡片） (cn9b-gx-ym1-2026)
  // =========================================================================
  setImg('cn9b_gx_ym1_26_q4_icon', 'assets/exams/cn9b-gx-ym1-2026/cn9b_gx_ym1_26_q4_icon.png', '第4题图：“千里之行，始于足下”圆形研学图标及《说文解字注》“研”“学”小篆与字义卡片', 620);

  // =========================================================================
  // Paper #321: 2026年4月济南市天桥区九年级中考一模语文真题卷（2025-2026学年）
  // 1幅纯白底超清原卷精裁图（第4题2020-2025年全球与中国民用无人机市场规模预测趋势双柱状图） (cn9b-tq-ym1-2026)
  // =========================================================================
  setImg('cn9b_tq_ym1_26_q4_charts', 'assets/exams/cn9b-tq-ym1-2026/q4_drone_charts.png', '第4题双柱状图：2020-2025年全球民用无人机市场规模预测趋势图与2020-2025年中国民用无人机市场规模预测趋势图（单位：亿元）', 680);

  // =========================================================================
  // Paper #322: 2026年4月济南市历城区九年级中考一模语文真题卷（2025-2026学年）
  // 1幅纯白底超清原卷精裁图（第5题中国古代书店发展历程思维导图，含待填①②，16px纯白留白、零水印） (cn9b-lc-ym1-2026)
  // =========================================================================
  setImg('cn9b_lc_ym1_26_q5_mindmap', 'assets/exams/cn9b-lc-ym1-2026/q5_mindmap.png', '第5题图：中国古代书店发展历程思维导图（先秦→汉—魏晋南北朝→隋唐→宋元→明清，含待补充①、②处）', 640);

  // =========================================================================
  // Paper #325: 2026年1月济南市历下区九年级（上）期末语文真题卷（2025-2026学年）
  // 2幅纯白底超清原卷精裁图（第4题“校园新闻”与“《全民阅读促进条例》节选”双栏对照表 + 第15题《简·爱》时间轴与《儒林外史》人物分类嵌套阅读路径表） (cn9a-lx-fin-2026)
  // =========================================================================
  setImg('cn9a_lx_fin_26_q4_materials', 'assets/exams/cn9a-lx-fin-2026/q4_materials.png', '第4题双栏对照材料：历下中学图书馆《校园新闻》与《全民阅读促进条例》第二十六条、第三十二条节选', 660);
  setImg('cn9a_lx_fin_26_q15_table',   'assets/exams/cn9a-lx-fin-2026/q15_table.png',   '第15题名著阅读策略对照表：《简·爱》成长时间轴（盖茨海德庄园→洛伍德学校→桑菲尔德庄园……）与《儒林外史》人物分类梳理嵌套表', 660);

  // =========================================================================
  // Paper #326: 2026年1月济南市槐荫区九年级（上）期末语文真题卷（2025-2026学年）
  // 3幅纯白底100%全彩超清原卷精裁图（第4题济南战役纪念馆官网卡片/讲解预约信息框/顶部黄色导航栏合图 + 非连图一“一生80年”时间结构图 + 非连图二“拖延症的类型”全彩卡通思维导图） (cn9a-hy-fin-2026)
  // =========================================================================
  setImg('cn9a_hy_fin_26_q4_booking', 'assets/exams/cn9a-hy-fin-2026/q4_booking.png', '第4题图：济南战役纪念馆官网官方认证卡片、讲解预约信息框（地址/电话/开放时间）与顶部黄色导航栏（首页/园馆简介/文化宣传/讲解预约/通知公告）', 680);
  setImg('cn9a_hy_fin_26_fig1',       'assets/exams/cn9a-hy-fin-2026/mat_fig1_time.png', '非连续性文本图一：一生80年时间切割结构图（没能用来改变世界的70.5年 vs 可以用来改变世界9.5年）', 560);
  setImg('cn9a_hy_fin_26_fig2',       'assets/exams/cn9a-hy-fin-2026/mat_fig2_procrastination.png', '非连续性文本图二：拖延症的类型彩色卡通思维导图（盲目自信/借口多多/“懒癌”附体/埋怨他人/不能自控）', 600);

  // =========================================================================
  // Paper #327: 2025年济南市中考语文官方真题（含参考答案、逐题精析与60分高分范文）
  // 3幅纯白底超清原卷精裁图（第4题“王女士经历”与“AI客服特点”双栏对照表 + 第15(1)题《经典常谈》三栏目录框 + 第18题“粮食安全的决定因素→种业振兴”流程图） (cn9-zhongkao-2025)
  // =========================================================================
  setImg('cn9_zk_25_q4_ai_service', 'assets/exams/cn9-zhongkao-2025/q4_ai_service.png', '第4题图：王女士居家办理社保卡经历与“AI 客服特点”（服务时间、服务流程、数据处理）双栏对照图', 680);
  setImg('cn9_zk_25_q15_catalog',   'assets/exams/cn9-zhongkao-2025/q15_catalog.png',   '第15(1)题图：《经典常谈》三栏目录框架图（序、《说文解字》第一至文第十三）', 660);
  setImg('cn9_zk_25_q18_flowchart', 'assets/exams/cn9-zhongkao-2025/q18_flowchart.png', '第18题图：“粮食安全的决定因素”（扩大种植面积/提高单产水平）经拓展方向通向“种业振兴”逻辑流程图', 660);

  // =========================================================================
  // Paper #328: 2024年济南市中考语文官方真题（含参考答案、逐题精析与60分高分范文）
  // 1幅纯白底超清原卷精裁图（第4题山东古代科技发展历程时间轴图表，18px纯白留白、零水印） (cn9-zhongkao-2024)
  // =========================================================================
  setImg('cn9_zk_24_q4_timeline', 'assets/exams/cn9-zhongkao-2024/q4_timeline.png', '第4题图：山东古代科技发展历程时间轴（史前山东大汶口遗址陶制号角→春秋战国时期齐国官书《考工记》→魏晋时期山东贾思勰《齐民要术》→宋元时期山东燕肃）', 680);

  // =========================================================================
  // Paper #329: 2026年4月济南市历下区九年级中考一模语文真题卷（含官方参考答案）
  // 1幅纯白底超清原卷精裁图（第23题“小小说选刊”微信公众号平台三条网友评论截图卡片：江西/黑龙江/山东，含三枚原卷微信头像、纯白留白、零水印） (cn9b-lx-ym1-2026)
  // =========================================================================
  setImg('cn9b_lx_ym1_26_q23_comments', 'assets/exams/cn9b-lx-ym1-2026/q23_comments.png', '第23题图：“小小说选刊”微信公众号平台三条网友评论卡片（江西 2025年9月25日、黑龙江 2025年9月26日、山东 2025年12月12日）', 660);

  // =========================================================================
  // Paper #332: 2026年5月济南市槐荫区九年级中考二模语文真题卷（2025-2026学年）
  // 1幅纯白底超清原卷精裁图（第16题名著阅读“把苦难比作大山”山峰A/B/C位置示意图，16px纯白留白、零水印） (cn9b-hy-ym2-2026)
  // =========================================================================
  setImg('cn9b_hy_ym2_26_q16_mountain', 'assets/exams/cn9b-hy-ym2-2026/q16_mountain.png', '第16题名著阅读示意图：三座山峰与A（山顶）、B（山腰）、C（山脚/谷底）位置标注图', 420);

  // =========================================================================
  // Paper #333: 2026年5月济南市天桥区九年级中考二模语文真题卷（含官方参考答案）
  // 3幅纯白底无水印超清原卷精裁图（第4题全彩战国云纹铜马文物照 + 第16题全民阅读三联特色名驹书签卡 + 第19题甲骨文/小篆“风”字与占风铎对照表） (cn9b-tq-ym2-2026)
  // =========================================================================
  setImg('cn9b_tq_ym2_26_q4_horse',     'assets/exams/cn9b-tq-ym2-2026/q4_bronze_horse.png', '第4题图：平阴县博物馆馆藏文物“战国云纹铜马”全彩实物图', 240);
  setImg('cn9b_tq_ym2_26_q16_bookmarks', 'assets/exams/cn9b-tq-ym2-2026/q16_bookmarks.png',   '第16题图：全民阅读活动周“名驹与人物风骨”三联特色书签卡（赤兔之忠、绝影之韧、的卢之义）', 680);
  setImg('cn9b_tq_ym2_26_q19_table',     'assets/exams/cn9b-tq-ym2-2026/q19_wind_table.png',  '第19题图：三幅“风”文化配图与探究结论对照表（甲骨文“风”字、小篆“风”字、唐代测风仪器“占风铎”）', 680);

  // =========================================================================
  // Paper #334: 2026年5月济南市高新区九年级中考二模语文真题卷（2025-2026学年）
  // 1幅纯白底超清原卷精裁图（第24题作文“立”字在《说文解字》中华书局1985年影印本里的解释，16px纯白留白、零水印） (cn9b-gx-ym2-2026)
  // =========================================================================
  setImg('cn9b_gx_ym2_26_q24_li_shuowen', 'assets/exams/cn9b-gx-ym2-2026/q24_li_shuowen.png', '第24题作文配图：“立”字在《说文解字》（中华书局1985年影印本）里的解释（“立，住也。从大立一之上。”）', 320);

  // =========================================================================
  // Paper #336: 2026年5月济南市长清区九年级中考二模语文真题卷（2025-2026学年）
  // 1幅纯白底超清原卷精裁图（第5题自然界碳循环系统示意图，16px纯白留白、零水印、原灰阶完整保留） (cn9b-cq-ym2-2026)
  // =========================================================================
  setImg('cn9b_cq_ym2_26_q5_carbon_cycle', 'assets/exams/cn9b-cq-ym2-2026/q5_carbon_cycle.png', '第5题图：自然界碳循环系统示意图（大气中的碳、光合作用与有机碳、动植物呼吸作用、生物遗体排泄物分解、化石燃料、汽车工厂排放）', 420);

  // =========================================================================
  // Paper #338: 2026年5月济南市莱芜区九年级中考二模语文真题卷（2025-2026学年）
  // 2幅纯白底无水印超清原卷精裁图（第5题“G2026复兴未来号”车票与创新号/实干号列车图 + 第18题智慧生态黄河平台架构示意图，16px纯白留白、原灰阶完整保留） (cn9b-lw-ym2-2026)
  // =========================================================================
  setImg('cn9b_lw_ym2_26_q5_trains',   'assets/exams/cn9b-lw-ym2-2026/q5_trains.png',   '第5题图：“G2026复兴未来号”车票（今日中国→复兴未来，以实干赴征程，以创新绘蓝图）及“创新号”“实干号”列车示意图', 640);
  setImg('cn9b_lw_ym2_26_q18_platform', 'assets/exams/cn9b-lw-ym2-2026/q18_platform.png', '第18题图：智慧生态黄河平台架构示意图（应急指挥联动大气监管、水监管、固废监管、执法监管、监测预警、修复评估，以智慧平台赋能网络化监管，数字化创新提升治理能力）', 520);

  // =========================================================================
  // Paper #340: 2026年11月济南市市中区九年级上学期期中语文真题卷（2026-2027学年）
  // 1幅纯白底超清原卷精裁图（第19题材料三“论证思路”四栏合并单元格结构表，16px纯白留白、零水印） (cn9a-sz-mid-2026)
  // =========================================================================
  setImg('cn9a_sz_mid_26_q19_table', 'assets/exams/cn9a-sz-mid-2026/q19_arg_table.png', '第19题图：材料三“论证思路”（引论—本论—结论、中心论点与分论点、论证方法）结构梳理表', 680);

  // =========================================================================
  // Paper #343: 2025年11月济南市天桥区九年级上学期期中语文真题卷（2025-2026学年）
  // 1幅纯白底超清原卷精裁图（第4题《2025中秋诗会·月映泉城》宣传海报会标，16px纯白留白、零水印、原灰阶完整保留） (cn9a-tq-mid-2025)
  // =========================================================================
  setImg('cn9a_tq_mid_25_q4_emblem', 'assets/exams/cn9a-tq-mid-2025/q4_emblem.png', '第4题图：《2025中秋诗会·月映泉城》宣传海报会标（圆形徽标，内含书法“中秋诗会”四字、弯月、桂花枝、古典灯笼、飞天嫦娥、玉兔及祥云流水纹）', 260);

  // =========================================================================
  // Paper #344: 2026年11月济南市高新区九年级上学期期中语文真题卷（2026-2027学年）
  // 1幅纯白底无水印超清原卷精裁图（四（一）材料三：青年对长征精神的“认知、意愿、践行与障碍归因”调研数据四维图表，跨页精确水印反演去痕、原灰阶斜线网纹100%完整保留） (cn9a-gx-mid-2026)
  // =========================================================================
  setImg('cn9a_gx_mid_26_m3_survey', 'assets/exams/cn9a-gx-mid-2026/m3_survey_charts.png', '材料三图：青年对长征精神的“认知、意愿、践行与障碍归因”调研数据（维度一认知程度、维度二情感意愿、维度三践行频率、维度四障碍归因）', 680);

  // =========================================================================
  // Paper #345: 2026年11月济南市长清区九年级上学期期中语文真题卷（2026-2027学年）
  // 1幅纯白底超清原卷精裁图（第4–5题“DeepSeek 信息搜索流程图”，16px纯白留白、零水印、原灰阶完整保留） (cn9a-cq-mid-2026)
  // =========================================================================
  setImg('cn9a_cq_mid_26_q4_5_deepseek', 'assets/exams/cn9a-cq-mid-2026/q4_5_deepseek.png', '第4–5题图：DeepSeek 信息搜索流程图（明确检索需求→提炼关键词→选择提问模式[开启联网搜索(时效性事实)/开启深度思考(分析/写作)/上传附件(长文档/图片)]→编写提示语→阅读并筛选结果→追问迭代优化→结果满意？[否→返回编写提示语/是→交叉核验来源]→来源可信？[不可信→重新核查/可信→分类保存并注明出处]→结束）', 380);

  // =========================================================================
  // Paper #346: 2024年1月济南市历城区九年级上学期期末语文真题卷（2023-2024学年）
  // 1幅纯白底超清原卷精裁图（第16(1)题名著阅读“积累卡片”合并单元格表格，16px纯白留白、零水印） (cn9a-lc-fin-2024)
  // =========================================================================
  setImg('cn9a_lc_fin_24_q16_card', 'assets/exams/cn9a-lc-fin-2024/q16_card_table.png', '第16(1)题图：名著阅读“积累卡片”表格（感悟、相遇：《水浒传》李逵与宋江、《西游记》待补写）', 680);

  // =========================================================================
  // Paper #348: 2026年5月济南市长清区九年级中考二模英语真题卷（2025-2026学年）
  // 11幅纯白底无水印超清原卷精裁图（阅读A羽绒服绒子结构实拍标注图、阅读C第32题坐标关系图选项A-D、情境运用Q76-Q80五幅看图写句原图、Q81作文思维导图 Life during breaks，原灰阶层次100%完整保留） (eng9b-cq-ym2-2026)
  // =========================================================================
  setImg('eng9b_cq_ym2_26_read_a',     'assets/exams/eng9b-cq-ym2-2026/read_a_down_cluster.png', '阅读理解A篇图：羽绒服保暖原理——绒子（Down cluster）、绒丝（Down fibers）与绒核（Central core）结构示意', 340);
  setImg('eng9b_cq_ym2_26_q32_a',      'assets/exams/eng9b-cq-ym2-2026/q32_a.png',               '第32题选项A坐标图：感受器数量(x)与灵敏度(y)呈正比例上升关系', 145);
  setImg('eng9b_cq_ym2_26_q32_b',      'assets/exams/eng9b-cq-ym2-2026/q32_b.png',               '第32题选项B坐标图：感受器数量(x)与灵敏度(y)呈线性下降关系', 145);
  setImg('eng9b_cq_ym2_26_q32_c',      'assets/exams/eng9b-cq-ym2-2026/q32_c.png',               '第32题选项C坐标图：先上升后下降曲线', 145);
  setImg('eng9b_cq_ym2_26_q32_d',      'assets/exams/eng9b-cq-ym2-2026/q32_d.png',               '第32题选项D坐标图：先下降后上升曲线', 145);
  setImg('eng9b_cq_ym2_26_q76',        'assets/exams/eng9b-cq-ym2-2026/q76.png',                 '第76题情境运用图：指针指向7点整（7:00）的圆形时钟', 180);
  setImg('eng9b_cq_ym2_26_q77',        'assets/exams/eng9b-cq-ym2-2026/q77.png',                 '第77题情境运用图：四名学生合作植树（挖土、扶树苗、提水）', 220);
  setImg('eng9b_cq_ym2_26_q78',        'assets/exams/eng9b-cq-ym2-2026/q78.png',                 '第78题情境运用图：“母亲节快乐”温馨亲子拥抱插画', 210);
  setImg('eng9b_cq_ym2_26_q79',        'assets/exams/eng9b-cq-ym2-2026/q79.png',                 '第79题情境运用图：面颊发红发烧卧床休息的男孩', 210);
  setImg('eng9b_cq_ym2_26_q80',        'assets/exams/eng9b-cq-ym2-2026/q80.png',                 '第80题情境运用图：标注“100%棉”的长袖衬衫', 180);
  setImg('eng9b_cq_ym2_26_q81_mindmap','assets/exams/eng9b-cq-ym2-2026/q81_mindmap.png',         '第81题写作要点思维导图：Life during breaks（Changes / Activities / Feelings）', 460);

  // =========================================================================
  // Paper #349: 2026年4月济南市长清区九年级中考一模英语真题卷（2025-2026学年）
  // 9幅纯白底无水印超清原卷精裁图（阅读A生活技能调研饼图与选项图、第23题5幅生活技能图标、阅读C《秋词》刘禹锡图文卡片、第40题蛇类恐惧逻辑框图、第76–80题5幅情境运用看图写话原图，纯白留白、原灰阶100%完整保留） (eng9b-cq-ym1-2026)
  // =========================================================================
  setImg('eng9b_cq_ym1_26_read_a', 'assets/exams/eng9b-cq-ym1-2026/read_a_survey.png', '阅读理解A篇原卷调研图表：青年是否需要学习生活技能（92.9%赞成饼图）及五大想学生活技能占比（整理收纳46.2%、烹饪45.2%、做家务40.8%、急救33.9%、采购食材31.8%）', 560);
  setImg('eng9b_cq_ym1_26_q23',    'assets/exams/eng9b-cq-ym1-2026/q23.png',           '第23题原卷五幅生活技能图标（①拖把与水桶、②折叠整齐的衣物、③购物车、④炉灶煮锅、⑤急救箱）', 480);
  setImg('eng9b_cq_ym1_26_read_c', 'assets/exams/eng9b-cq-ym1-2026/read_c.png',        '阅读理解C篇原卷插图：刘禹锡《秋词》（Autumn Thoughts）中英对照水墨配图', 340);
  setImg('eng9b_cq_ym1_26_q40',    'assets/exams/eng9b-cq-ym1-2026/q40.png',           '第40题原卷三栏逻辑框图：人类怕蛇成因与蛇类生态保护逻辑链', 540);
  setImg('eng9b_cq_ym1_26_q76',    'assets/exams/eng9b-cq-ym1-2026/q76.png',           '第76题情境运用原卷配图：一棵绿树', 190);
  setImg('eng9b_cq_ym1_26_q77',    'assets/exams/eng9b-cq-ym1-2026/q77.png',           '第77题情境运用原卷配图：一杯酸奶', 190);
  setImg('eng9b_cq_ym1_26_q78',    'assets/exams/eng9b-cq-ym1-2026/q78.png',           '第78题情境运用原卷配图：男孩在打乒乓球', 190);
  setImg('eng9b_cq_ym1_26_q79',    'assets/exams/eng9b-cq-ym1-2026/q79.png',           '第79题情境运用原卷配图：孩子提着篮子看望祖父母', 190);
  setImg('eng9b_cq_ym1_26_q80',    'assets/exams/eng9b-cq-ym1-2026/q80.png',           '第80题情境运用原卷配图：三条标价围巾（¥128、¥89、¥56）', 190);

  // =========================================================================
  // Paper #350: 2025年3月济南市长清区九年级中考一模英语真题卷（2024-2025学年）
  // 11幅纯白底无水印超清原卷精裁图（阅读A四组涂鸦性格对照表、第34题篇章结构图A–D、阅读七选五中巴航天合作协议配图、情景运用Q76–80五图含哪吒与春晚宇树人形机器人） (eng9b-cq-ym1-2025)
  // =========================================================================
  setImg('eng9b_cq_ym1_25_read_a',  'assets/exams/eng9b-cq-ym1-2025/read_a.png',  '阅读理解A篇：Different Doodles (涂鸦), Different Characters! 四组涂鸦性格对照表', 580);
  setImg('eng9b_cq_ym1_25_q34_a',   'assets/exams/eng9b-cq-ym1-2025/q34_a.png',   '第34题选项A篇章结构图（P1→P2/P3/P4→P5→P6）', 140);
  setImg('eng9b_cq_ym1_25_q34_b',   'assets/exams/eng9b-cq-ym1-2025/q34_b.png',   '第34题选项B篇章结构图（P1→P2→P3/P4/P5→P6）', 140);
  setImg('eng9b_cq_ym1_25_q34_c',   'assets/exams/eng9b-cq-ym1-2025/q34_c.png',   '第34题选项C篇章结构图（P1→P2/P3/P4/P5/P6）', 140);
  setImg('eng9b_cq_ym1_25_q34_d',   'assets/exams/eng9b-cq-ym1-2025/q34_d.png',   '第34题选项D篇章结构图（P1→P2/P3/P4/P5→P6）', 140);
  setImg('eng9b_cq_ym1_25_read_75', 'assets/exams/eng9b-cq-ym1-2025/read_75.png', '阅读七选五配图：中巴载人航天合作协议签署现场', 260);
  setImg('eng9b_cq_ym1_25_q76',     'assets/exams/eng9b-cq-ym1-2025/q76.png',     '第76题情景运用配图：背书包步行上学的小男孩', 220);
  setImg('eng9b_cq_ym1_25_q77',     'assets/exams/eng9b-cq-ym1-2025/q77.png',     '第77题情景运用配图：晴天放风筝的小女孩', 220);
  setImg('eng9b_cq_ym1_25_q78',     'assets/exams/eng9b-cq-ym1-2025/q78.png',     '第78题情景运用配图：植树的小男孩', 220);
  setImg('eng9b_cq_ym1_25_q79',     'assets/exams/eng9b-cq-ym1-2025/q79.png',     '第79题情景运用配图：哪吒（我命由我不由天）', 220);
  setImg('eng9b_cq_ym1_25_q80',     'assets/exams/eng9b-cq-ym1-2025/q80.png',     '第80题情景运用配图：春晚舞台上起舞的宇树人形机器人', 220);

  // =========================================================================
  // Paper #351: 2025年5月济南市长清区九年级中考二模英语真题卷（2024-2025学年）
  // 7幅纯白底无水印超清原卷精裁图（阅读A篇对话漫画横幅 + 第22题五步实验图①–⑤ + 情境运用第76–80题5幅原卷插图，16px纯白留白、原灰阶完整保留） (eng9b-cq-ym2-2025)
  // =========================================================================
  setImg('eng9b_cq_ym2_25_read_a', 'assets/exams/eng9b-cq-ym2-2025/read_a_comic.png', '阅读理解A篇原卷漫画：父子仰望天空云朵对话（Daddy, look up the sky! / Let\'s do an experiment to make our own cloud!）', 640);
  setImg('eng9b_cq_ym2_25_q22',    'assets/exams/eng9b-cq-ym2-2025/q22_steps.png',    '第22题原卷图示：“制造云朵”实验五步操作示意图①②③④⑤', 640);
  setImg('eng9b_cq_ym2_25_q76',    'assets/exams/eng9b-cq-ym2-2025/q76.png',          '第76题情境运用原卷配图：山中露营帐篷与篝火', 220);
  setImg('eng9b_cq_ym2_25_q77',    'assets/exams/eng9b-cq-ym2-2025/q77.png',          '第77题情境运用原卷配图：足球', 220);
  setImg('eng9b_cq_ym2_25_q78',    'assets/exams/eng9b-cq-ym2-2025/q78.png',          '第78题情境运用原卷配图：拄双拐、腿脚受伤的男孩', 220);
  setImg('eng9b_cq_ym2_25_q79',    'assets/exams/eng9b-cq-ym2-2025/q79.png',          '第79题情境运用原卷配图：电影院建筑（招牌“电影院”）', 220);
  setImg('eng9b_cq_ym2_25_q80',    'assets/exams/eng9b-cq-ym2-2025/q80.png',          '第80题情境运用原卷配图：写有“作业”二字的练习本', 220);

  // =========================================================================
  // Paper #352: 2025年11月济南市长清区八年级上学期期中英语真题卷（2025-2026学年）
  // 6幅纯白底无水印1:1超清原卷精裁图（阅读理解A篇 TDS 亲子科学体验馆海报 + 情境运用 Q76–Q80 五幅实景照片，100%保留原灰阶与色彩） (eng8a-cq-mid-2025)
  // =========================================================================
  setImg('eng8a_cq_mid_25_read_a', 'assets/exams/eng8a-cq-mid-2025/read_a.png', '阅读理解A篇：Welcome to Top Discovery (发现) Space (TDS)! 亲子科学体验馆宣传海报（含家庭实验配图、活动清单、规则、营业时间与票价）', 540);
  setImg('eng8a_cq_mid_25_q76',    'assets/exams/eng8a-cq-mid-2025/q76.png',    '第76题情境运用图：攀登岩石山峰（go to / climb the mountains）', 230);
  setImg('eng8a_cq_mid_25_q77',    'assets/exams/eng8a-cq-mid-2025/q77.png',    '第77题情境运用图：女孩在阳台提壶给盆栽植物/花浇水（water the plants / flowers）', 230);
  setImg('eng8a_cq_mid_25_q78',    'assets/exams/eng8a-cq-mid-2025/q78.png',    '第78题情境运用图：Tom 参加夏令营（summer camp）', 230);
  setImg('eng8a_cq_mid_25_q79',    'assets/exams/eng8a-cq-mid-2025/q79.png',    '第79题情境运用图：跑道赛跑中 Tina 领先 Emma 率先冲线（Tina runs faster than Emma）', 230);
  setImg('eng8a_cq_mid_25_q80',    'assets/exams/eng8a-cq-mid-2025/q80.png',    '第80题情境运用图：蓝鲸跃出海面“世界之最”（the largest / biggest / heaviest animal in the world / on earth）', 230);

  // =========================================================================
  // Paper #353: 2025年6月济南市长清区八年级下学期期末英语真题卷（2024-2025学年）
  // 11幅纯白底无水印原生全彩超清原卷精裁图（阅读A四家餐厅彩色菜单表、阅读C第34题篇章结构图选项A–D、阅读D篇DeepSeek-R1配图、情境运用第76–80题5幅全彩看图写话原图，纯白留白、原色阶100%完整保留） (eng8b-cq-fin-2025)
  // =========================================================================
  setImg('eng8b_cq_fin_25_read_a', 'assets/exams/eng8b-cq-fin-2025/read_a_restaurants.png', '阅读理解A篇原卷全彩餐饮信息表：McDonald\'s、Pizza Hut、Subway、Papa John\'s 电话、地址、营业时间及餐食饮品', 460);
  setImg('eng8b_cq_fin_25_q34_a',  'assets/exams/eng8b-cq-fin-2025/q34_a.png',              '第34题选项A篇章结构图：①总领 → ②③④ 与 ⑤⑥ 两大部分', 175);
  setImg('eng8b_cq_fin_25_q34_b',  'assets/exams/eng8b-cq-fin-2025/q34_b.png',              '第34题选项B篇章结构图：①总领 → ②③ 与 ④⑤⑥ 两大部分', 175);
  setImg('eng8b_cq_fin_25_q34_c',  'assets/exams/eng8b-cq-fin-2025/q34_c.png',              '第34题选项C篇章结构图：① → ② → ③④⑤⑥', 150);
  setImg('eng8b_cq_fin_25_q34_d',  'assets/exams/eng8b-cq-fin-2025/q34_d.png',              '第34题选项D篇章结构图：①总起 → ②③④⑤并列 → ⑥总结', 150);
  setImg('eng8b_cq_fin_25_read_d', 'assets/exams/eng8b-cq-fin-2025/read_d_deepseek.png',    '阅读理解D篇原卷插图：DeepSeek-R1 标志与“Out Of Control”配图', 220);
  setImg('eng8b_cq_fin_25_q76',    'assets/exams/eng8b-cq-fin-2025/q76.png',                '第76题情境运用原卷全彩配图：放满待洗碗碟的水槽（洗碗 do the dishes）', 200);
  setImg('eng8b_cq_fin_25_q77',    'assets/exams/eng8b-cq-fin-2025/q77.png',                '第77题情境运用原卷全彩配图：珠穆朗玛峰日出山峰（Qomolangma）', 200);
  setImg('eng8b_cq_fin_25_q78',    'assets/exams/eng8b-cq-fin-2025/q78.png',                '第78题情境运用原卷全彩配图：《金银岛》（Treasure Island）图书封面', 160);
  setImg('eng8b_cq_fin_25_q79',    'assets/exams/eng8b-cq-fin-2025/q79.png',                '第79题情境运用原卷全彩配图：河南博物馆建筑与标识（Henan Museum）', 210);
  setImg('eng8b_cq_fin_25_q80',    'assets/exams/eng8b-cq-fin-2025/q80.png',                '第80题情境运用原卷全彩配图：红色自行车与“两年”标注', 200);

  // =========================================================================
  // Paper #354: 2026年4月济南市长清区九年级中考一模数学真题卷（2025-2026学年）
  // 22幅纯白底无水印超清原卷精裁图（第2题立体图及A–D视图、第4题传统纹样A–D、第8–9题、第13–15题、第18–25题原卷几何坐标与统计实景配图，16px纯白留白、原灰阶100%完整保留） (math9b-cq-ym1-2026)
  // =========================================================================
  setImg('math9b_cq_ym1_26_q2',   'assets/exams/math9b-cq-ym1-2026/q2.png',   '第2题立体图：带斜坡切面几何体（标注“从正面看”箭头）', 220);
  setImg('math9b_cq_ym1_26_q2_a', 'assets/exams/math9b-cq-ym1-2026/q2_a.png', '第2题选项A：竖直矩形含内部水平分割线（左视图）', 120);
  setImg('math9b_cq_ym1_26_q2_b', 'assets/exams/math9b-cq-ym1-2026/q2_b.png', '第2题选项B：无分割线竖直矩形', 120);
  setImg('math9b_cq_ym1_26_q2_c', 'assets/exams/math9b-cq-ym1-2026/q2_c.png', '第2题选项C：水平矩形含内部竖直分割线（俯视图）', 140);
  setImg('math9b_cq_ym1_26_q2_d', 'assets/exams/math9b-cq-ym1-2026/q2_d.png', '第2题选项D：左平右斜上升的五边形正面轮廓（主视图）', 150);
  setImg('math9b_cq_ym1_26_q4_a', 'assets/exams/math9b-cq-ym1-2026/q4_a.png', '第4题选项A：传统如意云卷纹样（仅轴对称图形）', 150);
  setImg('math9b_cq_ym1_26_q4_b', 'assets/exams/math9b-cq-ym1-2026/q4_b.png', '第4题选项B：四向对称传统团花纹样（既是轴对称又是中心对称图形）', 145);
  setImg('math9b_cq_ym1_26_q4_c', 'assets/exams/math9b-cq-ym1-2026/q4_c.png', '第4题选项C：传统双旋回字纹样（仅中心对称图形）', 150);
  setImg('math9b_cq_ym1_26_q4_d', 'assets/exams/math9b-cq-ym1-2026/q4_d.png', '第4题选项D：单涡旋云纹图案（非轴对称、非中心对称图形）', 135);
  setImg('math9b_cq_ym1_26_q8',   'assets/exams/math9b-cq-ym1-2026/q8.png',   '第8题图：正六边形ABCDEF与以A为圆心、AB为半径的圆及阴影扇形ABF', 250);
  setImg('math9b_cq_ym1_26_q9',   'assets/exams/math9b-cq-ym1-2026/q9.png',   '第9题图：△ABC尺规作∠ABC角平分线BD与线段CD垂直平分线PQ', 320);
  setImg('math9b_cq_ym1_26_q13',  'assets/exams/math9b-cq-ym1-2026/q13.png',  '第13题图：儿童小推车示意图（AB ∥ CD，标注∠1、∠2、∠3）', 260);
  setImg('math9b_cq_ym1_26_q14',  'assets/exams/math9b-cq-ym1-2026/q14.png',  '第14题图：新能源汽车快充折线ABC与普充线段AD电量-时间函数图象', 260);
  setImg('math9b_cq_ym1_26_q15',  'assets/exams/math9b-cq-ym1-2026/q15.png',  '第15题图：正方形ABCD中△BEC沿BE翻折至△BEF，射线AF与BE交于G', 260);
  setImg('math9b_cq_ym1_26_q18',  'assets/exams/math9b-cq-ym1-2026/q18.png',  '第18题图：菱形ABCD中边AB、BC上两点E、F，连AF与CE', 260);
  setImg('math9b_cq_ym1_26_q19',  'assets/exams/math9b-cq-ym1-2026/q19.png',  '第19题图1–图3：古代提水器具桔槔实景图与旋转提水几何示意图', 640);
  setImg('math9b_cq_ym1_26_q20',  'assets/exams/math9b-cq-ym1-2026/q20.png',  '第20题图：⊙O直径AB，CD⊥AB，CB交⊙O于F，切线EF交CD于E', 280);
  setImg('math9b_cq_ym1_26_q21',  'assets/exams/math9b-cq-ym1-2026/q21.png',  '第21题扇形统计图：60秒跳绳次数A、B、C(20%)、D四组占比', 240);
  setImg('math9b_cq_ym1_26_q22',  'assets/exams/math9b-cq-ym1-2026/q22.png',  '第22题配图：2026马年央视春晚《武BOT》人形机器人武术表演实景图', 320);
  setImg('math9b_cq_ym1_26_q23',  'assets/exams/math9b-cq-ym1-2026/q23.png',  '第23题图与备用图：一次函数y=kx+b与反比例函数y=m/x(x>0)综合图', 560);
  setImg('math9b_cq_ym1_26_q24',  'assets/exams/math9b-cq-ym1-2026/q24.png',  '第24题图1与图2：抛物线y=-(1/2)x²+bx+c与动点P面积最值及平移45°角综合图', 520);
  setImg('math9b_cq_ym1_26_q25',  'assets/exams/math9b-cq-ym1-2026/q25.png',  '第25题图1–图3：平行四边形ABCD中一线三等角相似与对角线交点比例压轴图', 660);

  // =========================================================================
  // Paper #355: 2026年4月济南市市中区八年级下学期期中物理真题卷（2025-2026学年）
  // 27幅纯白底无水印超清原卷全彩精裁图（26幅1:1原卷全彩/原灰阶配图：含蓝茶壶、撬瓶盖全彩图、北纬36°地形剖面、拦河坝/液压千斤顶/潜水器/客机四彩图、课本插图四彩图、鹊华水厂水塔、鲲龙AG600、轿车f-v图像、U形管液体压强/浮力因素/阿基米德原理三大实验图 + 1幅官方参考答案Q20浮力标准作图，16px纯白留白、原色彩与灰阶100%完整保留） (phy8b-sz-mid-2026)
  // =========================================================================
  setImg('phy8b_sz_mid_26_q2_a',    'assets/exams/phy8b-sz-mid-2026/q2_a.png',    '第2题选项A：U形管压强计示意图（一端连密闭金属盒，非连通器）', 150);
  setImg('phy8b_sz_mid_26_q2_b',    'assets/exams/phy8b-sz-mid-2026/q2_b.png',    '第2题选项B：船闸连通器结构示意图（阀门A/B/C/D、闸室、上游、下游）', 180);
  setImg('phy8b_sz_mid_26_q2_c',    'assets/exams/phy8b-sz-mid-2026/q2_c.png',    '第2题选项C：浅蓝色茶壶与壶盖小孔全彩示意图', 145);
  setImg('phy8b_sz_mid_26_q2_d',    'assets/exams/phy8b-sz-mid-2026/q2_d.png',    '第2题选项D：洗手池下水道U形反水弯管示意图', 140);
  setImg('phy8b_sz_mid_26_q3',      'assets/exams/phy8b-sz-mid-2026/q3.png',      '第3题图：图甲手拧瓶盖与图乙用勺子撬瓶盖边缘全彩对比图', 270);
  setImg('phy8b_sz_mid_26_q4',      'assets/exams/phy8b-sz-mid-2026/q4.png',      '第4题图：沿北纬36°线中国地形剖面图（第一级阶梯青藏高原A、第二级阶梯黄土高原B/C、第三级阶梯华北平原D、黄海）', 480);
  setImg('phy8b_sz_mid_26_q5',      'assets/exams/phy8b-sz-mid-2026/q5.png',      '第5题图：汽车沿路面快速向左行驶及车后方路两边树叶飘动方向A、B、C示意图', 235);
  setImg('phy8b_sz_mid_26_q6',      'assets/exams/phy8b-sz-mid-2026/q6.png',      '第6题图：跳水运动员入水到部分露出水面五个阶段①②③④⑤示意图', 360);
  setImg('phy8b_sz_mid_26_q7',      'assets/exams/phy8b-sz-mid-2026/q7.png',      '第7题图：烧杯水中漂浮的较大苹果与沉底的小小樱珠示意图', 185);
  setImg('phy8b_sz_mid_26_q8',      'assets/exams/phy8b-sz-mid-2026/q8.png',      '第8题图：四个完全相同的小球在甲、乙、丙、丁四种等深液体中静止的浮沉对比图', 440);
  setImg('phy8b_sz_mid_26_q9',      'assets/exams/phy8b-sz-mid-2026/q9.png',      '第9题图：机器狗搬运重物A示意图', 185);
  setImg('phy8b_sz_mid_26_q10',     'assets/exams/phy8b-sz-mid-2026/q10.png',     '第10题图：身高170cm与身高160cm两位举重运动员举起同样重杠铃对比图', 230);
  setImg('phy8b_sz_mid_26_q11',     'assets/exams/phy8b-sz-mid-2026/q11.png',     '第11题图：科技应用全彩四联图——甲（拦河坝）、乙（液压千斤顶）、丙（潜水器）、丁（飞机起飞）', 580);
  setImg('phy8b_sz_mid_26_q12',     'assets/exams/phy8b-sz-mid-2026/q12.png',     '第12题图：课本插图全彩四联图——甲（侧壁开孔饮料瓶）、乙（热铁皮罐浇冷水变瘪）、丙（热气球升空）、丁（水中加盐鸡蛋悬浮）', 560);
  setImg('phy8b_sz_mid_26_q14',     'assets/exams/phy8b-sz-mid-2026/q14.png',     '第14题图：潜艇从高密度水层潜航进入低密度水层遭遇“掉深”示意图（深度标尺0~900m）', 380);
  setImg('phy8b_sz_mid_26_q16',     'assets/exams/phy8b-sz-mid-2026/q16.png',     '第16题图：自带吸管的创意玻璃杯示意图', 120);
  setImg('phy8b_sz_mid_26_q17',     'assets/exams/phy8b-sz-mid-2026/q17.png',     '第17题图：托里拆利实验装置示意图（真空段20mm、水银柱高度差750mm、管口浸深10mm）', 150);
  setImg('phy8b_sz_mid_26_q18',     'assets/exams/phy8b-sz-mid-2026/q18.png',     '第18题图：潜艇甲（浸没）和渔船乙（漂浮）由河里驶入海中示意图', 240);
  setImg('phy8b_sz_mid_26_q19',     'assets/exams/phy8b-sz-mid-2026/q19.png',     '第19题图：机器工作时所做功与时间关系W-t图像（分段折线0~t₁与t₁~t₂）', 215);
  setImg('phy8b_sz_mid_26_q20',     'assets/exams/phy8b-sz-mid-2026/q20.png',     '第20题图：水中下沉的重为2N的苹果及其重心O示意图', 190);
  setImg('phy8b_sz_mid_26_q20_ans', 'assets/exams/phy8b-sz-mid-2026/q20_ans.png', '第20题官方参考作图：过苹果重心O竖直向上画出浮力示意图并标注F_浮', 200);
  setImg('phy8b_sz_mid_26_q21',     'assets/exams/phy8b-sz-mid-2026/q21.png',     '第21题图：济南鹊华水厂反冲洗水塔实景图甲与水塔供水高度h₁=13m、h₂=10m示意图乙', 340);
  setImg('phy8b_sz_mid_26_q22',     'assets/exams/phy8b-sz-mid-2026/q22.png',     '第22题图：我国自主研制的大型水陆两栖飞机“鲲龙AG600”停在水面上全彩实景图', 250);
  setImg('phy8b_sz_mid_26_q23',     'assets/exams/phy8b-sz-mid-2026/q23.png',     '第23题图：某型号家用轿车行驶过程中阻力与速度关系f-v图像（v=100km/h时对应f=500N）', 520);
  setImg('phy8b_sz_mid_26_q24',     'assets/exams/phy8b-sz-mid-2026/q24.png',     '第24题图：探究液体内部压强特点实验图甲（①~⑥）及改装双金属盒比较液体密度图乙（A、B烧杯）', 580);
  setImg('phy8b_sz_mid_26_q25',     'assets/exams/phy8b-sz-mid-2026/q25.png',     '第25题图：探究浮力大小影响因素实验图甲（A 2.8N、B 2.4N、C 1.8N、D 1.8N）与图乙（圆锥体2.0N、圆柱体2.2N）', 600);
  setImg('phy8b_sz_mid_26_q26',     'assets/exams/phy8b-sz-mid-2026/q26.png',     '第26题图：探究阿基米德原理实验步骤①~⑦（①空桶1.2N、②石块3.4N放大读数、③浸没2.0N、④桶水2.6N、⑤木块0.8N、⑥漂浮溢水、⑦桶水2.0N）', 580);

  // =========================================================================
  // Paper #359: 2025年11月济南市长清区九年级上学期期中物理真题卷（2025-2026学年）
  // 26幅纯白底无水印1:1超清原卷精裁图与官方参考作图（蒸馏酿酒/海陆风/塑料袋静电/发光冰块与元件符号A-D/串并联实物与表盘/混动汽车热机效率/原电池电压表/储藏室与电热眼罩电路作图/气敏电阻API/水沸腾/比热容与热值/欧姆定律I-R全流程，100%保留原灰阶与色彩） (phy9a-cq-mid-2025)
  // =========================================================================
  setImg('phy9a_cq_mid_25_q3',      'assets/exams/phy9a-cq-mid-2025/q3.png',      '第3题图：蒸馏法酿酒原理装置图（烧瓶酒糟、冷凝器、冷却水、白酒接收瓶）', 390);
  setImg('phy9a_cq_mid_25_q4',      'assets/exams/phy9a-cq-mid-2025/q4.png',      '第4题图：沿海海陆风示意图（陆地、海洋与向右飘向海洋的旗帜）', 220);
  setImg('phy9a_cq_mid_25_q6',      'assets/exams/phy9a-cq-mid-2025/q6.png',      '第6题图：超市用手轻搓塑料袋使其分开实景图', 235);
  setImg('phy9a_cq_mid_25_q7',      'assets/exams/phy9a-cq-mid-2025/q7.png',      '第7题图：入水即亮的感应发光冰块实景图', 195);
  setImg('phy9a_cq_mid_25_q7_a',    'assets/exams/phy9a-cq-mid-2025/q7_a.png',    '第7题选项A：电源（电池）电路元件符号', 130);
  setImg('phy9a_cq_mid_25_q7_b',    'assets/exams/phy9a-cq-mid-2025/q7_b.png',    '第7题选项B：插头引脚连接符号', 95);
  setImg('phy9a_cq_mid_25_q7_c',    'assets/exams/phy9a-cq-mid-2025/q7_c.png',    '第7题选项C：插座触点连接符号', 100);
  setImg('phy9a_cq_mid_25_q7_d',    'assets/exams/phy9a-cq-mid-2025/q7_d.png',    '第7题选项D：开关电路元件符号', 130);
  setImg('phy9a_cq_mid_25_q8',      'assets/exams/phy9a-cq-mid-2025/q8.png',      '第8题图：两灯泡L₁、L₂串联及电压表测L₂两端电压实物电路图', 230);
  setImg('phy9a_cq_mid_25_q9',      'assets/exams/phy9a-cq-mid-2025/q9.png',      '第9题图：图甲L₁、L₂并联含干路电流表A₁与L₂支路电流表A₂电路图及图乙电流表表盘（0.26A/1.3A）', 450);
  setImg('phy9a_cq_mid_25_q10',     'assets/exams/phy9a-cq-mid-2025/q10.png',     '第10题图：灯泡L与滑动变阻器R串联、电压表测R两端电压的动态电路图', 225);
  setImg('phy9a_cq_mid_25_q11',     'assets/exams/phy9a-cq-mid-2025/q11.png',     '第11题图：家用电火锅实景图', 210);
  setImg('phy9a_cq_mid_25_q13',     'assets/exams/phy9a-cq-mid-2025/q13.png',     '第13题图：非晶体甲与晶体乙（熔点210℃、BC段2～4min）温度随加热时间变化T-t图像', 265);
  setImg('phy9a_cq_mid_25_q14',     'assets/exams/phy9a-cq-mid-2025/q14.png',     '第14题图：图甲油电混合动力汽车结构、图乙汽油机做功冲程及图丙能流图（废气33%、冷却水30%、摩擦与辐射7%）', 580);
  setImg('phy9a_cq_mid_25_q15',     'assets/exams/phy9a-cq-mid-2025/q15.png',     '第15题图：“探究电流与电阻的关系”实验电路甲、乙、丙三次改进对比图', 540);
  setImg('phy9a_cq_mid_25_q18',     'assets/exams/phy9a-cq-mid-2025/q18.png',     '第18题图：盐水铜片锌片原电池与电压表表盘（0～3V量程读数0.6V）', 390);
  setImg('phy9a_cq_mid_25_q20',     'assets/exams/phy9a-cq-mid-2025/q20.png',     '第20题图：危化品储藏室双锁电路作图待连元件图（开关S₁、S₂，电动机M与电源）', 200);
  setImg('phy9a_cq_mid_25_q20_ans', 'assets/exams/phy9a-cq-mid-2025/q20_ans.png', '第20题参考电路图：开关S₁、开关S₂、电动机M与电源顺次串联成单一闭合回路', 210);
  setImg('phy9a_cq_mid_25_q21',     'assets/exams/phy9a-cq-mid-2025/q21.png',     '第21题图：电加热眼罩实物佩戴示意图', 205);
  setImg('phy9a_cq_mid_25_q21_ans', 'assets/exams/phy9a-cq-mid-2025/q21_ans.png', '第21题参考电路图：总开关S₁接干路，发热电阻R₁单独成支路并与R₂、S₂串联支路并联', 280);
  setImg('phy9a_cq_mid_25_q23',     'assets/exams/phy9a-cq-mid-2025/q23.png',     '第23题图：电热脚垫铭牌（额定电压220V、频率50Hz、额定电流1.1A）', 275);
  setImg('phy9a_cq_mid_25_q24',     'assets/exams/phy9a-cq-mid-2025/q24.png',     '第24题图：图甲定值电阻R₀与气敏电阻R串联检测电路及图乙空气污染指数API随1/R变化直线图像', 450);
  setImg('phy9a_cq_mid_25_q25',     'assets/exams/phy9a-cq-mid-2025/q25.png',     '第25题图：图甲水沸腾实验装置、图乙温度计示数（61℃）及图丙小丽与小敏水的沸腾T-t图像（沸点98℃）', 490);
  setImg('phy9a_cq_mid_25_q26',     'assets/exams/phy9a-cq-mid-2025/q26.png',     '第26题图：图甲沙子与水吸热装置、图乙燃料1与燃料2放热装置及图丙燃料加热水T-t图像', 620);
  setImg('phy9a_cq_mid_25_q27',     'assets/exams/phy9a-cq-mid-2025/q27.png',     '第27题图：图甲待补连探究电流与电阻关系实物电路、图乙电流表表盘（0.20A）及图丙I-R空白方格纸', 620);
  setImg('phy9a_cq_mid_25_q27_ans', 'assets/exams/phy9a-cq-mid-2025/q27_ans.png', '第27题参考作图：左图(1)定值电阻R右接线柱连滑动变阻器左下接线柱A；右图(4)I-R坐标描点与反比例平滑曲线', 540);

  // =========================================================================
  // Paper #356: 2026年4月济南市槐荫区八年级下学期期中物理真题卷（2025-2026学年）
  // 28幅纯白底无水印1:1超清全彩原卷精裁图及双色标准参考作图（完整保留原全彩照片、灰阶与阴影，16px纯白留白） (phy8b-hy-mid-2026)
  // =========================================================================
  setImg('phy8b_hy_mid_26_q1_a',    'assets/exams/phy8b-hy-mid-2026/q1_a.png',    '第1题选项A：物体放水平面上受竖直向上的力F', 135);
  setImg('phy8b_hy_mid_26_q1_b',    'assets/exams/phy8b-hy-mid-2026/q1_b.png',    '第1题选项B：物体放水平面上受水平向右的力F', 155);
  setImg('phy8b_hy_mid_26_q1_c',    'assets/exams/phy8b-hy-mid-2026/q1_c.png',    '第1题选项C：物体放水平面上受竖直向下的力F', 135);
  setImg('phy8b_hy_mid_26_q1_d',    'assets/exams/phy8b-hy-mid-2026/q1_d.png',    '第1题选项D：物体放斜面上受沿斜面向上的力F', 145);
  setImg('phy8b_hy_mid_26_q3',      'assets/exams/phy8b-hy-mid-2026/q3.png',      '第3题图：上宽下窄未装满橙汁的密闭杯子正立在水平桌面上', 150);
  setImg('phy8b_hy_mid_26_q4_a',    'assets/exams/phy8b-hy-mid-2026/q4_a.png',    '第4题选项A：帕斯卡裂桶实验（全彩原图）', 120);
  setImg('phy8b_hy_mid_26_q4_b',    'assets/exams/phy8b-hy-mid-2026/q4_b.png',    '第4题选项B：钢笔吸墨水（全彩原图）', 125);
  setImg('phy8b_hy_mid_26_q4_c',    'assets/exams/phy8b-hy-mid-2026/q4_c.png',    '第4题选项C：吸盘吸在墙壁上（全彩原图）', 120);
  setImg('phy8b_hy_mid_26_q4_d',    'assets/exams/phy8b-hy-mid-2026/q4_d.png',    '第4题选项D：覆杯实验', 135);
  setImg('phy8b_hy_mid_26_q5_a',    'assets/exams/phy8b-hy-mid-2026/q5_a.png',    '第5题选项A：上下管壁向内对称收缩（中间最窄）的水肥一体化吸肥装置', 225);
  setImg('phy8b_hy_mid_26_q5_b',    'assets/exams/phy8b-hy-mid-2026/q5_b.png',    '第5题选项B：上壁平直、下壁向上凸起的吸肥装置', 225);
  setImg('phy8b_hy_mid_26_q5_c',    'assets/exams/phy8b-hy-mid-2026/q5_c.png',    '第5题选项C：上下管壁向外扩张（中间最宽）的吸肥装置', 225);
  setImg('phy8b_hy_mid_26_q5_d',    'assets/exams/phy8b-hy-mid-2026/q5_d.png',    '第5题选项D：上壁平直、下壁向下凸出扩张的吸肥装置', 225);
  setImg('phy8b_hy_mid_26_q6',      'assets/exams/phy8b-hy-mid-2026/q6.png',      '第6题图：洗手盆底部出水口塞着橡胶水堵头彩色剖面图', 220);
  setImg('phy8b_hy_mid_26_q7',      'assets/exams/phy8b-hy-mid-2026/q7.png',      '第7题图：体积相同的四个实心球A、B、C、D静止在液体中不同位置', 195);
  setImg('phy8b_hy_mid_26_q8',      'assets/exams/phy8b-hy-mid-2026/q8.png',      '第8题图：橡皮泥球在甲杯液体中悬浮、橡皮泥碗在乙杯液体中漂浮截面图', 250);
  setImg('phy8b_hy_mid_26_q9',      'assets/exams/phy8b-hy-mid-2026/q9.png',      '第9题图：托里拆利实验将玻璃管倒立在水银槽中示意图', 165);
  setImg('phy8b_hy_mid_26_q10',     'assets/exams/phy8b-hy-mid-2026/q10.png',     '第10题图：试管、铁丝、胶管与注射器自制潜水艇模型示意图', 310);
  setImg('phy8b_hy_mid_26_q12',     'assets/exams/phy8b-hy-mid-2026/q12.png',     '第12题图：课本压强四实验甲（压三角尺）、乙（U形管压强计）、丙（托里拆利实验）、丁（吹两张纸）全彩四联图', 560);
  setImg('phy8b_hy_mid_26_q13',     'assets/exams/phy8b-hy-mid-2026/q13.png',     '第13题图：自制简易密度计（标度杆A与B、浮子、配重）漂浮于水中示意图', 175);
  setImg('phy8b_hy_mid_26_q14',     'assets/exams/phy8b-hy-mid-2026/q14.png',     '第14题图：弹簧测力计A、B悬挂上凸下平机翼模型a与上平下凸机翼模型b吹风实验图', 430);
  setImg('phy8b_hy_mid_26_q15',     'assets/exams/phy8b-hy-mid-2026/q15.png',     '第15题图：彩球“温度计”全彩实物图及甲、乙状态下彩球①②③④位置示意图', 500);
  setImg('phy8b_hy_mid_26_q16',     'assets/exams/phy8b-hy-mid-2026/q16.png',     '第16题图：三峡大坝实景图、16（5）斜面静止20N重物示意图与16（6）水面漂浮鸭子及重心O示意图', 680);
  setImg('phy8b_hy_mid_26_q16_ans', 'assets/exams/phy8b-hy-mid-2026/q16_ans.png', '第16（5）（6）题双色标准参考作图：斜面重物竖直向下重力G=20N与漂浮鸭子过重心O竖直向上浮力F_浮', 720);
  setImg('phy8b_hy_mid_26_q18',     'assets/exams/phy8b-hy-mid-2026/q18.png',     '第18题图：全球首艘高速可潜无人艇“蓝鲸号”下水全彩实景图', 300);
  setImg('phy8b_hy_mid_26_q19',     'assets/exams/phy8b-hy-mid-2026/q19.png',     '第19题图：U形管压强计图甲及图乙a、b、c、d探究液体内部压强规律全套装置图', 740);
  setImg('phy8b_hy_mid_26_q20',     'assets/exams/phy8b-hy-mid-2026/q20.png',     '第20题图：探究影响浮力大小因素实验装置A（4.8N）、B（2.2N）、C（2N）、D（2N）、E（1.8N）五联图', 720);
  setImg('phy8b_hy_mid_26_q21',     'assets/exams/phy8b-hy-mid-2026/q21.png',     '第21题图：21（4）医用静脉输液装置示意图与21（5）甲、乙两瓶相同药液连续输液示意图', 500);

  // =========================================================================
  // Paper #357: 2026年5月济南市历城区八年级下学期期中物理真题卷（2025-2026学年）
  // 40幅纯白底无水印1:1超清原卷精裁图（含Q20双色标准参考作图、Q21国产越野车、Q22 5G无人配送车、Q23水下机器人、Q24 U形管与双探头压强计、Q25弹簧测力计浮力实验与F-h图像、Q26阿基米德原理改进装置等，100%保留原灰阶与色彩） (phy8b-lc-mid-2026)
  // =========================================================================
  setImg('phy8b_lc_mid_26_q1_a',    'assets/exams/phy8b-lc-mid-2026/q1_a.png',    '第1题选项A：作用点在桌面表面、竖直向上的力F示意图', 155);
  setImg('phy8b_lc_mid_26_q1_b',    'assets/exams/phy8b-lc-mid-2026/q1_b.png',    '第1题选项B：作用点在课本重心、竖直向下的力F示意图', 155);
  setImg('phy8b_lc_mid_26_q1_c',    'assets/exams/phy8b-lc-mid-2026/q1_c.png',    '第1题选项C：作用点在桌面表面、垂直桌面向下的压力F示意图', 155);
  setImg('phy8b_lc_mid_26_q1_d',    'assets/exams/phy8b-lc-mid-2026/q1_d.png',    '第1题选项D：作用点在课本重心、竖直向上的力F示意图', 155);
  setImg('phy8b_lc_mid_26_q2_a',    'assets/exams/phy8b-lc-mid-2026/q2_a.png',    '第2题选项A：牲畜自动喂水器结构示意图', 165);
  setImg('phy8b_lc_mid_26_q2_b',    'assets/exams/phy8b-lc-mid-2026/q2_b.png',    '第2题选项B：液压千斤顶大活塞与小活塞示意图', 165);
  setImg('phy8b_lc_mid_26_q2_c',    'assets/exams/phy8b-lc-mid-2026/q2_c.png',    '第2题选项C：U形管压强计装置图', 110);
  setImg('phy8b_lc_mid_26_q2_d',    'assets/exams/phy8b-lc-mid-2026/q2_d.png',    '第2题选项D：盆景自动浇水器示意图', 180);
  setImg('phy8b_lc_mid_26_q3_a',    'assets/exams/phy8b-lc-mid-2026/q3_a.png',    '第3题图甲：湖面上漂浮的大雁实景图', 165);
  setImg('phy8b_lc_mid_26_q3_b',    'assets/exams/phy8b-lc-mid-2026/q3_b.png',    '第3题图乙：深入淤泥层的桥墩实景图', 160);
  setImg('phy8b_lc_mid_26_q3_c',    'assets/exams/phy8b-lc-mid-2026/q3_c.png',    '第3题图丙：水中游来游去的鱼实景图', 150);
  setImg('phy8b_lc_mid_26_q3_d',    'assets/exams/phy8b-lc-mid-2026/q3_d.png',    '第3题图丁：水底漂亮的鹅卵石实景图', 165);
  setImg('phy8b_lc_mid_26_q4_a',    'assets/exams/phy8b-lc-mid-2026/q4_a.png',    '第4题选项A：《天工开物》木桶的底做得很大插图', 145);
  setImg('phy8b_lc_mid_26_q4_b',    'assets/exams/phy8b-lc-mid-2026/q4_b.png',    '第4题选项B：《天工开物》质量很大的石碾子插图', 155);
  setImg('phy8b_lc_mid_26_q4_c',    'assets/exams/phy8b-lc-mid-2026/q4_c.png',    '第4题选项C：《天工开物》将砖坯堆放在宽木板上插图', 155);
  setImg('phy8b_lc_mid_26_q4_d',    'assets/exams/phy8b-lc-mid-2026/q4_d.png',    '第4题选项D：《天工开物》扁担做得比较宽插图', 160);
  setImg('phy8b_lc_mid_26_q5',      'assets/exams/phy8b-lc-mid-2026/q5.png',      '第5题图：无人机吊运快递箱配送实景图', 250);
  setImg('phy8b_lc_mid_26_q6',      'assets/exams/phy8b-lc-mid-2026/q6.png',      '第6题图：套塑料袋的手浸入水中塑料袋紧贴手面实景图', 175);
  setImg('phy8b_lc_mid_26_q7',      'assets/exams/phy8b-lc-mid-2026/q7.png',      '第7题图：打酱油器具“提子”实物与压入酱油桶模型示意图', 320);
  setImg('phy8b_lc_mid_26_q8',      'assets/exams/phy8b-lc-mid-2026/q8.png',      '第8题图：国宝青瓷蟾滴文房用具实物图', 215);
  setImg('phy8b_lc_mid_26_q8_a',    'assets/exams/phy8b-lc-mid-2026/q8_a.png',    '第8题选项A：塑料瓶中水从侧壁不同高度小孔流出', 145);
  setImg('phy8b_lc_mid_26_q8_b',    'assets/exams/phy8b-lc-mid-2026/q8_b.png',    '第8题选项B：装满水倒置塑料瓶口纸片不会掉落', 135);
  setImg('phy8b_lc_mid_26_q8_c',    'assets/exams/phy8b-lc-mid-2026/q8_c.png',    '第8题选项C：将空塑料瓶按压入水中较费力', 140);
  setImg('phy8b_lc_mid_26_q8_d',    'assets/exams/phy8b-lc-mid-2026/q8_d.png',    '第8题选项D：挤压大瓶使“浮沉子”自由上下沉浮', 115);
  setImg('phy8b_lc_mid_26_q9',      'assets/exams/phy8b-lc-mid-2026/q9.png',      '第9题图：防溺水安全自救对比示意图（错误：举臂出水面；正确：手臂浸水中头后仰）', 380);
  setImg('phy8b_lc_mid_26_q12',     'assets/exams/phy8b-lc-mid-2026/q12.png',     '第12题图：甲双吸盘对接、乙高铁安全线、丙死海漂浮看书、丁父子爬楼梯四联图', 660);
  setImg('phy8b_lc_mid_26_q13',     'assets/exams/phy8b-lc-mid-2026/q13.png',     '第13题图：甲海绵小桌压强实验、乙托里拆利实验、丙气球膨胀空气浮力实验、丁阿基米德原理四步实验', 680);
  setImg('phy8b_lc_mid_26_q14',     'assets/exams/phy8b-lc-mid-2026/q14.png',     '第14题图：海船船舷吃水线（载重线①至⑤）局部放大与船首示意图', 260);
  setImg('phy8b_lc_mid_26_q15',     'assets/exams/phy8b-lc-mid-2026/q15.png',     '第15题图：自制“浮力秤”（秤盘、小筒、水、透明大筒）结构示意图', 290);
  setImg('phy8b_lc_mid_26_q17',     'assets/exams/phy8b-lc-mid-2026/q17.png',     '第17题图：图甲吸管喝饮料与图乙吹风机吹塑料直筒上端口吸射乒乓球实景图', 320);
  setImg('phy8b_lc_mid_26_q18',     'assets/exams/phy8b-lc-mid-2026/q18.png',     '第18题图：图甲实心橡皮泥小球沉底与图乙橡皮泥捏成小船漂浮水面示意图', 260);
  setImg('phy8b_lc_mid_26_q19',     'assets/exams/phy8b-lc-mid-2026/q19.png',     '第19题图：沙滩上深浅相同、大小不同的甲的脚印与乙的脚印对比图', 280);
  setImg('phy8b_lc_mid_26_q20',     'assets/exams/phy8b-lc-mid-2026/q20.png',     '第20题图：被细绳倾斜系着处于静止状态的气球示意图', 165);
  setImg('phy8b_lc_mid_26_q20_ans', 'assets/exams/phy8b-lc-mid-2026/q20_ans.png', '第20题参考作图：过气球重心O竖直向上画浮力箭头并标注F_浮=0.2N及三项采分点', 660);
  setImg('phy8b_lc_mid_26_q21',     'assets/exams/phy8b-lc-mid-2026/q21.png',     '第21题图：国产高端越野车测试实景照片', 215);
  setImg('phy8b_lc_mid_26_q22',     'assets/exams/phy8b-lc-mid-2026/q22.png',     '第22题图：5G无人配送车路面行驶实景照片', 210);
  setImg('phy8b_lc_mid_26_q23',     'assets/exams/phy8b-lc-mid-2026/q23.png',     '第23题图：水下机器人深水悬停作业实景照片', 245);
  setImg('phy8b_lc_mid_26_q24',     'assets/exams/phy8b-lc-mid-2026/q24.png',     '第24题图：图甲U形管压强计A~E对比实验与图乙双探头压强计装置图', 680);
  setImg('phy8b_lc_mid_26_q25',     'assets/exams/phy8b-lc-mid-2026/q25.png',     '第25题图：装沙密封玻璃瓶测浮力A~E步骤图（含弹簧测力计读数放大图）与（3）F-h关系图像A~D备选项', 680);
  setImg('phy8b_lc_mid_26_q26',     'assets/exams/phy8b-lc-mid-2026/q26.png',     '第26题图：免读数免计算验证阿基米德原理改进实验甲、乙、丙三步示意图', 520);

  // =========================================================================
  // Paper #358: 2026年4月济南市高新区八年级下学期期中物理真题卷（2025-2026学年）
  // 32幅纯白底无水印1:1超清原卷精裁图及双色标准参考作图（29幅原卷配图 + Q20/Q21/Q25三幅高清参考作图，100%保留原灰阶与细节） (phy8b-gx-mid-2026)
  // =========================================================================
  setImg('phy8b_gx_mid_26_q1',      'assets/exams/phy8b-gx-mid-2026/q1.png',      '第1题图：渔翁乘船垂钓水墨情境图（船漂浮在水面、鱼钩垂在水中）', 225);
  setImg('phy8b_gx_mid_26_q2',      'assets/exams/phy8b-gx-mid-2026/q2.png',      '第2题图：装满水的瓶子覆纸倒置不掉落实验实景图', 175);
  setImg('phy8b_gx_mid_26_q3_a',    'assets/exams/phy8b-gx-mid-2026/q3_a.png',    '第3题选项A：上凸下平飞盘侧面截面图', 155);
  setImg('phy8b_gx_mid_26_q3_b',    'assets/exams/phy8b-gx-mid-2026/q3_b.png',    '第3题选项B：上平下凸飞盘侧面截面图', 155);
  setImg('phy8b_gx_mid_26_q3_c',    'assets/exams/phy8b-gx-mid-2026/q3_c.png',    '第3题选项C：上下对称凸起飞盘侧面截面图', 155);
  setImg('phy8b_gx_mid_26_q3_d',    'assets/exams/phy8b-gx-mid-2026/q3_d.png',    '第3题选项D：上下平直飞盘侧面截面图', 155);
  setImg('phy8b_gx_mid_26_q5',      'assets/exams/phy8b-gx-mid-2026/q5.png',      '第5题图：浸没在水中容器内的长方体物块示意图', 195);
  setImg('phy8b_gx_mid_26_q6',      'assets/exams/phy8b-gx-mid-2026/q6.png',      '第6题图：老师给小施讲解“垃圾分类我先行，建设文明新济南”漫画图', 280);
  setImg('phy8b_gx_mid_26_q8',      'assets/exams/phy8b-gx-mid-2026/q8.png',      '第8题图：四位同学做功W与所用时间t坐标系中甲、乙、丙、丁四点图', 210);
  setImg('phy8b_gx_mid_26_q9',      'assets/exams/phy8b-gx-mid-2026/q9.png',      '第9题图：静止时马铃薯沉在水底、乒乓球浮在水面实景图', 220);
  setImg('phy8b_gx_mid_26_q10',     'assets/exams/phy8b-gx-mid-2026/q10.png',     '第10题图：漂浮在水面上的碗示意图', 180);
  setImg('phy8b_gx_mid_26_q10_a',   'assets/exams/phy8b-gx-mid-2026/q10_a.png',   '第10题选项A：浮力随时间曲线上升后保持水平不变的F-t图像', 155);
  setImg('phy8b_gx_mid_26_q10_b',   'assets/exams/phy8b-gx-mid-2026/q10_b.png',   '第10题选项B：浮力随时间直线上升后突降至高于初始值的F-t图像', 155);
  setImg('phy8b_gx_mid_26_q10_c',   'assets/exams/phy8b-gx-mid-2026/q10_c.png',   '第10题选项C：浮力随时间曲线上升后突降至低于初始值的F-t图像', 155);
  setImg('phy8b_gx_mid_26_q10_d',   'assets/exams/phy8b-gx-mid-2026/q10_d.png',   '第10题选项D：浮力随时间直线上升后突降至低于初始值的F-t图像', 155);
  setImg('phy8b_gx_mid_26_q12',     'assets/exams/phy8b-gx-mid-2026/q12.png',     '第12题图：甲吸管吹两瓶、乙滚瓶拉木块、丙空瓶橡皮膜下压、丁浮沉子实验四联图', 560);
  setImg('phy8b_gx_mid_26_q13',     'assets/exams/phy8b-gx-mid-2026/q13.png',     '第13题图：甲输液药水袋、乙高压锅、丙孔明灯、丁密度计四联情景图', 560);
  setImg('phy8b_gx_mid_26_q15',     'assets/exams/phy8b-gx-mid-2026/q15.png',     '第15题图：等质量不同横截面积的甲密度计（刻度a、b）与乙密度计（刻度c）示意图', 235);
  setImg('phy8b_gx_mid_26_q16',     'assets/exams/phy8b-gx-mid-2026/q16.png',     '第16题图：灭火器及其MPa压力表刻度与Ⅰ、Ⅱ、Ⅲ区域放大示意图', 275);
  setImg('phy8b_gx_mid_26_q17',     'assets/exams/phy8b-gx-mid-2026/q17.png',     '第17题图：甲、乙两名举重运动员举起相同质量杠铃高度对比图', 310);
  setImg('phy8b_gx_mid_26_q18',     'assets/exams/phy8b-gx-mid-2026/q18.png',     '第18题图：地铁站候车区（地铁列车、区域1、安全线、区域2）俯视标注图', 295);
  setImg('phy8b_gx_mid_26_q19',     'assets/exams/phy8b-gx-mid-2026/q19.png',     '第19题图：“海翼”号自主研发水下滑翔机实景图', 300);
  setImg('phy8b_gx_mid_26_q20',     'assets/exams/phy8b-gx-mid-2026/q20.png',     '第20题图：被细绳倾斜牵引处于静止状态的气球作图底图', 165);
  setImg('phy8b_gx_mid_26_q20_ans', 'assets/exams/phy8b-gx-mid-2026/q20_ans.png', '第20题标准参考作图：过气球球心O竖直向上画浮力箭头并标注F_浮=0.01N', 660);
  setImg('phy8b_gx_mid_26_q21',     'assets/exams/phy8b-gx-mid-2026/q21.png',     '第21题图：盐水中最终处于静止漂浮状态的鸡蛋实景作图底图', 155);
  setImg('phy8b_gx_mid_26_q21_ans', 'assets/exams/phy8b-gx-mid-2026/q21_ans.png', '第21题标准参考作图：过鸡蛋重心O画严格等长的竖直向上浮力F_浮与竖直向下重力G', 660);
  setImg('phy8b_gx_mid_26_q23',     'assets/exams/phy8b-gx-mid-2026/q23.png',     '第23题图：科技小组用筷子自制的木筏模型实景图', 250);
  setImg('phy8b_gx_mid_26_q24',     'assets/exams/phy8b-gx-mid-2026/q24.png',     '第24题图：平直公路上汽车每隔0.5s频闪拍摄的21格虚线方格照片', 600);
  setImg('phy8b_gx_mid_26_q25',     'assets/exams/phy8b-gx-mid-2026/q25.png',     '第25题图：图甲6cm高长方体物块在空气与水中A~E位置示数图及图乙F_浮-h坐标方格', 680);
  setImg('phy8b_gx_mid_26_q25_ans', 'assets/exams/phy8b-gx-mid-2026/q25_ans.png', '第25题第(2)问标准参考图像：过(0,0)、(2,0.2)、(4,0.4)、(6,0.6)斜直线及6~10cm保持0.6N水平折线图', 680);
  setImg('phy8b_gx_mid_26_q26',     'assets/exams/phy8b-gx-mid-2026/q26.png',     '第26题图：图甲验证阿基米德原理①②③④步骤示意图与图乙升降台A、B双测力计改进装置', 660);
  setImg('phy8b_gx_mid_26_q27',     'assets/exams/phy8b-gx-mid-2026/q27.png',     '第27题图：图甲手持注射器下挂细沙小桶装置与20mL注射器配刻度尺测量刻度部分长度图', 580);

  // =========================================================================
  // Paper #360: 2026年5月济南市长清区九年级中考二模物理真题卷（2025-2026学年）
  // 29幅纯白底无水印1:1超清原卷精裁图与官方参考作图/实物连线答案（100%保留原灰阶与色彩） (phy9b-cq-ym2-2026)
  // =========================================================================
  setImg('phy9b_cq_ym2_26_q2',      'assets/exams/phy9b-cq-ym2-2026/q2.png',      '第2题图：中国传统弦类乐器箜篌实景图', 165);
  setImg('phy9b_cq_ym2_26_q3',      'assets/exams/phy9b-cq-ym2-2026/q3.png',      '第3题图：“掬手为升”双手捧起大米示意图', 210);
  setImg('phy9b_cq_ym2_26_q5',      'assets/exams/phy9b-cq-ym2-2026/q5.png',      '第5题图：某用电器输入电能、大部分输出光能、小部分输出内能的能量流向图', 440);
  setImg('phy9b_cq_ym2_26_q6_a',    'assets/exams/phy9b-cq-ym2-2026/q6_a.png',    '第6题选项A图：穿轮滑鞋（变滑动为滚动减小摩擦）', 195);
  setImg('phy9b_cq_ym2_26_q6_b',    'assets/exams/phy9b-cq-ym2-2026/q6_b.png',    '第6题选项B图：手涂防滑粉（增大接触面粗糙程度增大摩擦）', 195);
  setImg('phy9b_cq_ym2_26_q6_c',    'assets/exams/phy9b-cq-ym2-2026/q6_c.png',    '第6题选项C图：戴手套接球（增大接触面粗糙程度增大摩擦）', 195);
  setImg('phy9b_cq_ym2_26_q6_d',    'assets/exams/phy9b-cq-ym2-2026/q6_d.png',    '第6题选项D图：用力捏车闸（增大压力增大摩擦）', 195);
  setImg('phy9b_cq_ym2_26_q7',      'assets/exams/phy9b-cq-ym2-2026/q7.png',      '第7题图：甲、乙两个装满水的相同容器中分别漂浮小鸭子和大鸭子', 330);
  setImg('phy9b_cq_ym2_26_q8',      'assets/exams/phy9b-cq-ym2-2026/q8.png',      '第8题图：“反向蹦极”实景照片及固定点O、最高点C、速度最大点B、释放点A与扣环示意图', 340);
  setImg('phy9b_cq_ym2_26_q9',      'assets/exams/phy9b-cq-ym2-2026/q9.png',      '第9题图：“能量回收与驱动”a、b导体棒双磁场闭合回路演示装置', 310);
  setImg('phy9b_cq_ym2_26_q10',     'assets/exams/phy9b-cq-ym2-2026/q10.png',     '第10题图：停车场电子闸杆实景（图1）与闸杆、摇杆、转轴O、A点动力F结构图（图2）', 620);
  setImg('phy9b_cq_ym2_26_q11',     'assets/exams/phy9b-cq-ym2-2026/q11.png',     '第11题图：某新能源汽车实景照片', 320);
  setImg('phy9b_cq_ym2_26_q13',     'assets/exams/phy9b-cq-ym2-2026/q13.png',     '第13题图：电热水壶、电烤箱、电饭锅正常工作消耗电能W与通电时间t关系网格图像', 320);
  setImg('phy9b_cq_ym2_26_q14',     'assets/exams/phy9b-cq-ym2-2026/q14.png',     '第14题图：四个抽气实验（甲：两铅块；乙：真空罩闹铃；丙：倒U形管测液密h1、h2；丁：抽气水重新沸腾）', 640);
  setImg('phy9b_cq_ym2_26_q15',     'assets/exams/phy9b-cq-ym2-2026/q15.png',     '第15题图：空气质量检测仪串联电路原理图（甲）及气敏电阻R与空气质量指数K关系曲线（乙）', 480);
  setImg('phy9b_cq_ym2_26_q17',     'assets/exams/phy9b-cq-ym2-2026/q17.png',     '第17题图：太空笔结构简图（笔尖、墨水、活塞、压缩氮气）', 360);
  setImg('phy9b_cq_ym2_26_q18',     'assets/exams/phy9b-cq-ym2-2026/q18.png',     '第18题图：某村水塔供水系统（离心泵壳/叶轮/进水管/底阀/滤网、压水站电动机、水塔与居民楼甲乙）', 540);
  setImg('phy9b_cq_ym2_26_q19',     'assets/exams/phy9b-cq-ym2-2026/q19.png',     '第19题图：氢气球下吊小重物沿MN匀速直线运动的甲（斜绳）与乙（竖直绳）示意图', 350);
  setImg('phy9b_cq_ym2_26_q20',     'assets/exams/phy9b-cq-ym2-2026/q20.png',     '第20题图：工件与传送带一起沿水平方向向右做匀速运动示意图', 260);
  setImg('phy9b_cq_ym2_26_q20_ans', 'assets/exams/phy9b-cq-ym2-2026/q20_ans.png', '第20题官方参考作图：工件重心处等长竖直向上支持力F与竖直向下重力G受力示意图', 220);
  setImg('phy9b_cq_ym2_26_q21',     'assets/exams/phy9b-cq-ym2-2026/q21.png',     '第21题图：家庭用浴霸实景（甲）及待补全的火零地三线、试电笔氖管发光与S1、S2、电动机、电热丝电路图（乙）', 540);
  setImg('phy9b_cq_ym2_26_q21_ans', 'assets/exams/phy9b-cq-ym2-2026/q21_ans.png', '第21题官方参考作图：火线接干路开关S1后并联电动机M与(S2串联电热丝)再汇合接零线', 280);
  setImg('phy9b_cq_ym2_26_q22',     'assets/exams/phy9b-cq-ym2-2026/q22.png',     '第22题图：东北虎雪地脚印实景（甲）与方格纸脚印轮廓（乙）', 350);
  setImg('phy9b_cq_ym2_26_q23',     'assets/exams/phy9b-cq-ym2-2026/q23.png',     '第23题图：小东正常步行重心升高h及步距50cm示意图', 260);
  setImg('phy9b_cq_ym2_26_q24',     'assets/exams/phy9b-cq-ym2-2026/q24.png',     '第24题图：低空飞行汽车实景（甲）与12V电加热座椅双挡切换简化电路（乙）', 580);
  setImg('phy9b_cq_ym2_26_q25',     'assets/exams/phy9b-cq-ym2-2026/q25.png',     '第25题图：“光的反射”三束光演示（甲）、纸板测角（乙）及雾气圆台激光共面演示（丙）三联图', 660);
  setImg('phy9b_cq_ym2_26_q26',     'assets/exams/phy9b-cq-ym2-2026/q26.png',     '第26题图：测铌合金密度天平游码未归零（甲）、44g读数（乙）、25mL量筒（丙）、电子秤（丁）与标记瓶法（戊）五联图', 680);
  setImg('phy9b_cq_ym2_26_q27',     'assets/exams/phy9b-cq-ym2-2026/q27.png',     '第27题图：测铅笔芯电阻电路图（图1）、待连实物图（图2）、铅笔芯U-I图像（图3）与小灯泡I-U图像（图4）四联图', 560);
  setImg('phy9b_cq_ym2_26_q27_ans', 'assets/exams/phy9b-cq-ym2-2026/q27_ans.png', '第27(2)题官方实物连线参考答案：电池正极连接滑动变阻器左下接线柱', 290);

  // =========================================================================
  // Paper #361: 2025年11月济南市历下区九年级上学期期中物理真题卷（2025-2026学年）
  // 33幅纯白底无水印原生超清原卷精裁图（28幅1:1原卷全灰阶/线稿精裁图：含吸管纸星、试管风车与汽油机四冲程、电池高度差类比、盐水动力玩具车、三态吸放热转化、甲乙双表实物电路、油烟机静电分离A–D、智能数显圆规、煤油自制温度计、教材四联实验图、光敏烟雾报警电路、塞贝克温差环、水杯a/b/c壁、多芯线与绕线、实物画电路图/智能锁作图、《天工开物》火井煮盐、潜水深度表R_P-h图、水沸腾四联图、并联电流实验与水流类比图、伏安法测电阻实物与伏阻法电路 + 5幅高清参考答案作图/描点图，16px纯白留白、原灰阶100%完整保留） (phy9a-lx-mid-2025)
  // =========================================================================
  setImg('phy9a_lx_mid_25_q2',      'assets/exams/phy9a-lx-mid-2025/q2.png',      '第2题图：轻薄纸折小星星放于小钢针上，用与布摩擦过的吸管靠近吸引转动示意图', 180);
  setImg('phy9a_lx_mid_25_q3',      'assets/exams/phy9a-lx-mid-2025/q3.png',      '第3题题干图：酒精灯加热试管使水沸腾，管口冒出“白气”推动小风车转动示意图', 195);
  setImg('phy9a_lx_mid_25_q3_a',    'assets/exams/phy9a-lx-mid-2025/q3_a.png',    '第3题选项A：汽油机吸气冲程（左进气门打开、右排气门关闭、活塞向下运动）', 130);
  setImg('phy9a_lx_mid_25_q3_b',    'assets/exams/phy9a-lx-mid-2025/q3_b.png',    '第3题选项B：汽油机排气冲程（右排气门打开、左进气门关闭、活塞向上运动）', 135);
  setImg('phy9a_lx_mid_25_q3_c',    'assets/exams/phy9a-lx-mid-2025/q3_c.png',    '第3题选项C：汽油机做功冲程（两气门关闭、火花塞产生电火花、活塞向下运动）', 135);
  setImg('phy9a_lx_mid_25_q3_d',    'assets/exams/phy9a-lx-mid-2025/q3_d.png',    '第3题选项D：汽油机压缩冲程（两气门关闭、无电火花、活塞向上运动）', 135);
  setImg('phy9a_lx_mid_25_q4',      'assets/exams/phy9a-lx-mid-2025/q4.png',      '第4题图：用高度差形象表示电池提供导线中电荷定向移动“动力推动”作用的立体类比图', 280);
  setImg('phy9a_lx_mid_25_q5',      'assets/exams/phy9a-lx-mid-2025/q5.png',      '第5题图：车身固定有插入镁片和碳片的盐水塑料杯的“盐水动力”玩具车实物图', 200);
  setImg('phy9a_lx_mid_25_q7',      'assets/exams/phy9a-lx-mid-2025/q7.png',      '第7题图：物质在甲、乙、丙三种状态间通过放热①、吸热②、放热③相互转化关系图', 250);
  setImg('phy9a_lx_mid_25_q8',      'assets/exams/phy9a-lx-mid-2025/q8.png',      '第8题图：含干电池、开关S与S₁、灯泡L₁与L₂及甲、乙两电表的实物电路图', 340);
  setImg('phy9a_lx_mid_25_q9_a',    'assets/exams/phy9a-lx-mid-2025/q9_a.png',    '第9题选项A：抽油烟机静电分离图——甲板负电、乙板负电、油脂液滴带负电、油杯在甲板下', 140);
  setImg('phy9a_lx_mid_25_q9_b',    'assets/exams/phy9a-lx-mid-2025/q9_b.png',    '第9题选项B：抽油烟机静电分离图——甲板正电、乙板正电、油脂液滴带负电、油杯在甲板下', 145);
  setImg('phy9a_lx_mid_25_q9_c',    'assets/exams/phy9a-lx-mid-2025/q9_c.png',    '第9题选项C：抽油烟机静电分离图——甲板负电、乙板正电、油脂液滴带负电、油杯在乙板下', 155);
  setImg('phy9a_lx_mid_25_q9_d',    'assets/exams/phy9a-lx-mid-2025/q9_d.png',    '第9题选项D：抽油烟机静电分离图——甲板正电、乙板负电、油脂液滴带负电、油杯在乙板下', 155);
  setImg('phy9a_lx_mid_25_q10',     'assets/exams/phy9a-lx-mid-2025/q10.png',     '第10题图：图甲智能化数显式圆规与图乙内部等效电路图（旋转变阻器OEF、R₀、电压表V、电流表A、开关S）', 320);
  setImg('phy9a_lx_mid_25_q12',     'assets/exams/phy9a-lx-mid-2025/q12.png',     '第12题图：煤油自制简易温度计及刻度尺示意图（标有液面刻度B、O、A与0~10cm刻度尺）', 125);
  setImg('phy9a_lx_mid_25_q13',     'assets/exams/phy9a-lx-mid-2025/q13.png',     '第13题图：教材四大典型实验——甲（海波熔化）、乙（空气压缩引火仪）、丙（影响电阻大小的因素）、丁（比较水和食用油吸热能力）', 520);
  setImg('phy9a_lx_mid_25_q14',     'assets/exams/phy9a-lx-mid-2025/q14.png',     '第14题图：烟雾报警装置简化电路图（激光发生器、烟雾、光敏电阻R、定值电阻R₀、电流表A、电压表V、开关S）', 320);
  setImg('phy9a_lx_mid_25_q15',     'assets/exams/phy9a-lx-mid-2025/q15.png',     '第15题图：塞贝克效应金属A、B闭合环路示意图（高温连接点1、低温连接点2、环中顺时针电流I）', 230);
  setImg('phy9a_lx_mid_25_q18',     'assets/exams/phy9a-lx-mid-2025/q18.png',     '第18题图：水杯内壁上部a区域、下部b区域与水杯外壁c区域划分示意图', 155);
  setImg('phy9a_lx_mid_25_q19',     'assets/exams/phy9a-lx-mid-2025/q19.png',     '第19题图：图甲多芯线结构实物图与图乙家庭装修电线芯连接处紧密多绕几圈实物图', 420);
  setImg('phy9a_lx_mid_25_q20',     'assets/exams/phy9a-lx-mid-2025/q20.png',     '第20题图：含干电池、开关S、灯泡L₁与L₂、电流表A与电压表V的实物电路及右侧电路图方框', 520);
  setImg('phy9a_lx_mid_25_q20_ans', 'assets/exams/phy9a-lx-mid-2025/q20_ans.png', '第20题参考电路图：L₂、电流表A、L₁、电源、开关S顺次串联，电压表V并联在A与L₁两端', 260);
  setImg('phy9a_lx_mid_25_q21',     'assets/exams/phy9a-lx-mid-2025/q21.png',     '第21题图：智能门锁外观图与右侧虚线电路设计框', 340);
  setImg('phy9a_lx_mid_25_q21_ans', 'assets/exams/phy9a-lx-mid-2025/q21_ans.png', '第21题参考电路图：密码开关S₁与指纹开关S₂并联后，再与电动机M和电源串联', 290);
  setImg('phy9a_lx_mid_25_q22',     'assets/exams/phy9a-lx-mid-2025/q22.png',     '第22题图：《天工开物》“火井煮盐”传统制盐工艺插图', 320);
  setImg('phy9a_lx_mid_25_q23',     'assets/exams/phy9a-lx-mid-2025/q23.png',     '第23题图：图甲潜水深度表简化电路图（R_P与R₀串联，V测R₀电压）与图乙压敏电阻R_P随海水深度h变化图像', 500);
  setImg('phy9a_lx_mid_25_q24',     'assets/exams/phy9a-lx-mid-2025/q24.png',     '第24题图：水沸腾实验装置图甲（铁夹A与铁圈B）、温度计读数图乙（98℃）、温度-时间网格图丙及煮饺子勺内水图丁', 680);
  setImg('phy9a_lx_mid_25_q24_ans', 'assets/exams/phy9a-lx-mid-2025/q24_ans.png', '第24题(3)参考描点作图：水沸腾前后温度-时间关系曲线（0~4min由90℃升至98℃，4~7min保持98℃水平不变）', 290);
  setImg('phy9a_lx_mid_25_q25',     'assets/exams/phy9a-lx-mid-2025/q25.png',     '第25题图：探究并联电路电流特点——上排图甲电路图、图乙待补连实物图、图丙0.42A电流表表盘、图丁三支路电路图；下排第(5)问水流类比图A与图B', 680);
  setImg('phy9a_lx_mid_25_q25_ans', 'assets/exams/phy9a-lx-mid-2025/q25_ans.png', '第25题(1)参考实物连线图：补连灯泡L₂右接线柱至电流表“−”接线柱，使电流表串联在干路C处且导线不交叉', 310);
  setImg('phy9a_lx_mid_25_q26',     'assets/exams/phy9a-lx-mid-2025/q26.png',     '第26题图：伏安法测电阻待补连实物电路图甲与单电压表伏阻法测电阻电路图乙', 500);
  setImg('phy9a_lx_mid_25_q26_ans', 'assets/exams/phy9a-lx-mid-2025/q26_ans.png', '第26题(1)参考实物连线图：补连待测电阻右接线柱至滑动变阻器左下接线柱，实现滑片右移电阻变大、电流变小', 340);

  // =========================================================================
  // Paper #362: 2025年11月济南市市中区九年级上学期期中物理真题卷（2025-2026学年）
  // 26幅纯白底无水印超清原卷精裁图（23幅1:1原卷配图：含第2题二十四节气谷雨/白露/霜降/小雪四图、歼-35战机、新能源充电桩、L₁L₂短接实物图、电位器扩音器、汽油机热机效率柱状图、光敏电阻烟雾报警电路、曾侯乙青铜冰鉴、静电铃铛、四联综合图甲乙丙丁、1/2/3三电表电路、气压式喷雾器做功三联图、防倾斜报警电路、智能纸巾盒、655Ω旋盘电阻箱、《天工开物》炒菜籽、红外线测温无人机与控制电路、盐水冰保温盒、串联电压规律四联图、电流与电阻关系三联图 + 3幅参考答案标准电路与实物连线图Q20/Q21/Q27，16px纯白留白、原灰阶100%完整保留） (phy9a-sz-mid-2025)
  // =========================================================================
  setImg('phy9a_sz_mid_25_q2_a',    'assets/exams/phy9a-sz-mid-2025/q2_a.png',    '第2题选项A：二十四节气“谷雨”雨滴落叶图', 150);
  setImg('phy9a_sz_mid_25_q2_b',    'assets/exams/phy9a-sz-mid-2025/q2_b.png',    '第2题选项B：二十四节气“白露”草叶凝露图', 150);
  setImg('phy9a_sz_mid_25_q2_c',    'assets/exams/phy9a-sz-mid-2025/q2_c.png',    '第2题选项C：二十四节气“霜降”枝叶结霜图', 150);
  setImg('phy9a_sz_mid_25_q2_d',    'assets/exams/phy9a-sz-mid-2025/q2_d.png',    '第2题选项D：二十四节气“小雪”飘雪枝头图', 150);
  setImg('phy9a_sz_mid_25_q4',      'assets/exams/phy9a-sz-mid-2025/q4.png',      '第4题图：国产新型战机“歼-35”挂弹受阅飞翔图', 190);
  setImg('phy9a_sz_mid_25_q6',      'assets/exams/phy9a-sz-mid-2025/q6.png',      '第6题图：新能源汽车连接充电桩充电示意图', 220);
  setImg('phy9a_sz_mid_25_q7',      'assets/exams/phy9a-sz-mid-2025/q7.png',      '第7题图：两节干电池与灯L₁、L₂串联实物电路及导线短接L₂两端示意图', 300);
  setImg('phy9a_sz_mid_25_q8',      'assets/exams/phy9a-sz-mid-2025/q8.png',      '第8题图：图甲电位器原理图（接线柱1、2、3）与图乙简易扩音器结构简图（A、B断点）', 480);
  setImg('phy9a_sz_mid_25_q9',      'assets/exams/phy9a-sz-mid-2025/q9.png',      '第9题图：甲、乙、丙三部汽油机燃料完全燃烧释放的内能与输出机械能柱状图', 380);
  setImg('phy9a_sz_mid_25_q10',     'assets/exams/phy9a-sz-mid-2025/q10.png',     '第10题图：激光发生器、烟雾与光敏电阻R、定值电阻R₀串联及电表测量电路图', 310);
  setImg('phy9a_sz_mid_25_q11',     'assets/exams/phy9a-sz-mid-2025/q11.png',     '第11题图：1978年曾侯乙墓出土青铜冰鉴实物图与内部结构剖面图（鉴腹放冰、尊缶放酒）', 420);
  setImg('phy9a_sz_mid_25_q12',     'assets/exams/phy9a-sz-mid-2025/q12.png',     '第12题图：自制“静电铃铛”装置示意图（塑料吸管、泡沫底座、两只空易拉罐、细线拴曲别针）', 360);
  setImg('phy9a_sz_mid_25_q13',     'assets/exams/phy9a-sz-mid-2025/q13.png',     '第13题图：四联物理过程图——图甲某物质凝固图像、图乙汽油机做功冲程、图丙水沸腾装置、图丁并联电流表实物图', 600);
  setImg('phy9a_sz_mid_25_q15',     'assets/exams/phy9a-sz-mid-2025/q15.png',     '第15题图：含1、2、3三处待定电表的灯L₁、L₂电路图', 230);
  setImg('phy9a_sz_mid_25_q17',     'assets/exams/phy9a-sz-mid-2025/q17.png',     '第17题图：气压式喷雾器探究做功与内能变化三联图——(a)12.5℃、(b)打气20.5℃、(c)喷气推叶轮3.5℃', 560);
  setImg('phy9a_sz_mid_25_q19',     'assets/exams/phy9a-sz-mid-2025/q19.png',     '第19题图：防倾斜报警电路原理图（电铃、L₁、L₂、重力开关S、悬点O、金属棒a、触点A与B）', 260);
  setImg('phy9a_sz_mid_25_q20_ans', 'assets/exams/phy9a-sz-mid-2025/q20_ans.png', '第20题参考电路图：开关S₁、开关S₂、电动机M与电源顺次串联的“人证合一”闸机控制电路', 210);
  setImg('phy9a_sz_mid_25_q21',     'assets/exams/phy9a-sz-mid-2025/q21.png',     '第21题图：智能感应纸巾盒实物图', 230);
  setImg('phy9a_sz_mid_25_q21_ans', 'assets/exams/phy9a-sz-mid-2025/q21_ans.png', '第21题参考电路图：总开关S₁与电源接干路，电源指示灯L与“电动机M串联感应开关S₂”支路并联', 280);
  setImg('phy9a_sz_mid_25_q22',     'assets/exams/phy9a-sz-mid-2025/q22.png',     '第22题图：旋盘式电阻箱面板读数图（×1000为0、×100为6、×10为5、×1为5，示数655Ω）', 220);
  setImg('phy9a_sz_mid_25_q23',     'assets/exams/phy9a-sz-mid-2025/q23.png',     '第23题图：《天工开物》干木柴炒菜籽传统灶具插图', 190);
  setImg('phy9a_sz_mid_25_q24',     'assets/exams/phy9a-sz-mid-2025/q24.png',     '第24题图：图甲搭载红外线摄像机的火情监测无人机与图乙12V控制简化电路（R_p、R、a/b、红外线摄像机）', 520);
  setImg('phy9a_sz_mid_25_q25',     'assets/exams/phy9a-sz-mid-2025/q25.png',     '第25题图：药品低温存放保温盒结构示意图（保温瓶A、药品B）', 180);
  setImg('phy9a_sz_mid_25_q26',     'assets/exams/phy9a-sz-mid-2025/q26.png',     '第26题图：探究串联电路电压规律四联图——图甲电压表调零、图乙L₁L₂电路、图丙1.2V示数、图丁A~H故障排查实物图', 620);
  setImg('phy9a_sz_mid_25_q27',     'assets/exams/phy9a-sz-mid-2025/q27.png',     '第27题图：探究电流与电阻关系三联图——图甲待补连实物电路、图乙0.4A电流表示数、图丙I-1/R关系图像', 600);
  setImg('phy9a_sz_mid_25_q27_ans', 'assets/exams/phy9a-sz-mid-2025/q27_ans.png', '第27题(1)参考连线图：将电压表“3”接线柱用导线连接到定值电阻右接线柱（0～3V量程并联）', 270);

  // =========================================================================
  // Paper #363: 2025年11月济南市章丘区九年级上学期期中物理真题卷（2025-2026学年）
  // 33幅纯白底无水印1:1超清原卷精裁图与规范参考作图（随园食单炒馅/影响电阻因素/智能戴头盔电路A-D/串联电压表/活塞点火器及热学实例A-D/电表串并联/旋钮变阻器发热体A-D/文物展示台报警/实验与生活对应大图/静电礼花器/油箱油量表/充电桩/氢能发动机/电能表/动态电路U-R₂图像/家庭电路与高铁闸机电路作图及参考图/压敏电阻体重计/海陆风比热容/欧姆定律与单安法测电阻/雨水检测金属网，100%保留原灰阶与色彩） (phy9a-zq-mid-2025)
  // =========================================================================
  setImg('phy9a_zq_mid_25_q2',      'assets/exams/phy9a-zq-mid-2025/q2.png',      '第2题图：《随园食单》古人炒制月饼馅料示意图', 175);
  setImg('phy9a_zq_mid_25_q3',      'assets/exams/phy9a-zq-mid-2025/q3.png',      '第3题图：探究影响导体电阻大小因素实物电路与a、b、c、d金属丝图', 370);
  setImg('phy9a_zq_mid_25_q4_a',    'assets/exams/phy9a-zq-mid-2025/q4_a.png',    '第4题选项A：S₂与M并联后与L、S₁串联电路图', 175);
  setImg('phy9a_zq_mid_25_q4_b',    'assets/exams/phy9a-zq-mid-2025/q4_b.png',    '第4题选项B：S₁在干路、L与S₂串联支路与M支路并联电路图', 175);
  setImg('phy9a_zq_mid_25_q4_c',    'assets/exams/phy9a-zq-mid-2025/q4_c.png',    '第4题选项C：S₁在干路、M与S₂串联支路与L支路并联电路图', 175);
  setImg('phy9a_zq_mid_25_q4_d',    'assets/exams/phy9a-zq-mid-2025/q4_d.png',    '第4题选项D：L、S₂、M、S₁顺次串联电路图', 175);
  setImg('phy9a_zq_mid_25_q5',      'assets/exams/phy9a-zq-mid-2025/q5.png',      '第5题图：图甲串联电路L₁与L₂及电压表连接电路图、图乙0～15V量程小偏转电压表表盘', 420);
  setImg('phy9a_zq_mid_25_q6',      'assets/exams/phy9a-zq-mid-2025/q6.png',      '第6题图：古人发明的牛角套筒活塞式点火器结构示意图', 360);
  setImg('phy9a_zq_mid_25_q6_a',    'assets/exams/phy9a-zq-mid-2025/q6_a.png',    '第6题选项A：冷敷降温示意图', 160);
  setImg('phy9a_zq_mid_25_q6_b',    'assets/exams/phy9a-zq-mid-2025/q6_b.png',    '第6题选项B：哈气取暖示意图', 145);
  setImg('phy9a_zq_mid_25_q6_c',    'assets/exams/phy9a-zq-mid-2025/q6_c.png',    '第6题选项C：划燃火柴示意图', 185);
  setImg('phy9a_zq_mid_25_q6_d',    'assets/exams/phy9a-zq-mid-2025/q6_d.png',    '第6题选项D：给水加热示意图', 175);
  setImg('phy9a_zq_mid_25_q8',      'assets/exams/phy9a-zq-mid-2025/q8.png',      '第8题图：含L₁、L₂、开关S及甲、乙两电表的电路图', 215);
  setImg('phy9a_zq_mid_25_q9_a',    'assets/exams/phy9a-zq-mid-2025/q9_a.png',    '第9题选项A：变阻器接左端与滑片P、显示仪并联发热体电路图', 175);
  setImg('phy9a_zq_mid_25_q9_b',    'assets/exams/phy9a-zq-mid-2025/q9_b.png',    '第9题选项B：变阻器接滑片P与右端、显示仪并联发热体电路图', 175);
  setImg('phy9a_zq_mid_25_q9_c',    'assets/exams/phy9a-zq-mid-2025/q9_c.png',    '第9题选项C：变阻器接左端与滑片P、显示仪并联变阻器电路图', 175);
  setImg('phy9a_zq_mid_25_q9_d',    'assets/exams/phy9a-zq-mid-2025/q9_d.png',    '第9题选项D：变阻器接左右两端（滑片未接入）、显示仪并联发热体电路图', 175);
  setImg('phy9a_zq_mid_25_q10',     'assets/exams/phy9a-zq-mid-2025/q10.png',     '第10题图：含木板、弹簧、金属片A/B/C、电铃与灯泡的文物展示台报警电路图', 390);
  setImg('phy9a_zq_mid_25_q13',     'assets/exams/phy9a-zq-mid-2025/q13.png',     '第13题图：物理探究实验①②③④与生活应用实例a、b、c、d对应关系表', 640);
  setImg('phy9a_zq_mid_25_q14',     'assets/exams/phy9a-zq-mid-2025/q14.png',     '第14题图：塑料瓶、金属圆盘、碎纸屑与高压静电棒自制“礼花器”示意图', 230);
  setImg('phy9a_zq_mid_25_q15',     'assets/exams/phy9a-zq-mid-2025/q15.png',     '第15题图：浮标杠杆联动滑动变阻器R、保护电阻R\'与油量表自动测油面高度装置图', 295);
  setImg('phy9a_zq_mid_25_q16',     'assets/exams/phy9a-zq-mid-2025/q16.png',     '第16题图：一排新能源汽车充电桩实景图', 250);
  setImg('phy9a_zq_mid_25_q17',     'assets/exams/phy9a-zq-mid-2025/q17.png',     '第17题图：氢能发动机工作冲程结构图（两气门关闭、火花塞点火、活塞下行）', 155);
  setImg('phy9a_zq_mid_25_q18',     'assets/exams/phy9a-zq-mid-2025/q18.png',     '第18题图：单相电能表表盘（示数2046.1 kW·h，参数220V 10(20)A 50Hz、3000r/kW·h）', 190);
  setImg('phy9a_zq_mid_25_q19',     'assets/exams/phy9a-zq-mid-2025/q19.png',     '第19题图：图甲R₁与滑动变阻器R₂串联动态电路及图乙电压表示数U随R₂阻值变化图像', 430);
  setImg('phy9a_zq_mid_25_q20',     'assets/exams/phy9a-zq-mid-2025/q20.png',     '第20题图：劳动实践基地室内电路（火线、零线、地线、三孔插座、螺口灯泡与开关）待连原图', 330);
  setImg('phy9a_zq_mid_25_q20_ans', 'assets/exams/phy9a-zq-mid-2025/q20_ans.png', '第20题参考作图：三孔插座左零右火上接地；螺口灯泡螺旋套接零线、开关接火线控制灯泡尾部金属点', 350);
  setImg('phy9a_zq_mid_25_q21',     'assets/exams/phy9a-zq-mid-2025/q21.png',     '第21题图：高铁进站身份证验证开关S₁、人脸识别开关S₂、闸机电动机M与电源待连原图', 275);
  setImg('phy9a_zq_mid_25_q21_ans', 'assets/exams/phy9a-zq-mid-2025/q21_ans.png', '第21题参考作图：电源、开关S₂、开关S₁与电动机M顺次串联成单一闭合回路', 285);
  setImg('phy9a_zq_mid_25_q24',     'assets/exams/phy9a-zq-mid-2025/q24.png',     '第24题图：图甲压敏电阻R与R₀串联简易体重计电路及图乙压敏电阻R随压力F变化图像', 440);
  setImg('phy9a_zq_mid_25_q25',     'assets/exams/phy9a-zq-mid-2025/q25.png',     '第25题图：图甲水和沙子加热装置、图乙温度计（43℃）、图丙T-t图像、图戊风力发电机尾翼迎风示意图及图己沿海风力发电站情形', 660);
  setImg('phy9a_zq_mid_25_q26',     'assets/exams/phy9a-zq-mid-2025/q26.png',     '第26题图：图甲探究I-R电路、图乙I-R反比例图像（U=4V）、图丙单安法测Rₓ电路及图丁电阻箱表盘（27Ω）', 680);
  setImg('phy9a_zq_mid_25_q27',     'assets/exams/phy9a-zq-mid-2025/q27.png',     '第27题图：图甲汽车雨水检测金属网、图乙雨刮器模拟控制电路及图丙雨水浸入检测器示意图', 620);

  // =========================================================================
  // Paper #364: 2025年10月济南市高新区联考九年级上学期月考物理真题卷（2025-2026学年）
  // 16幅纯白底无水印1:1超清原卷精裁图与红黑双色标准参考作图（冰奶茶/烧水白气/自制温度计/改变内能四联图/曾侯乙铜制冰鉴/汽油机能流图/天工开物淬火/试管冲塞/小笼包/汽油机四冲程/易拉罐加盐结霜/双温度计读数/水火箭与内燃机冲程/水沸腾装置与参考图像/水和煤油吸热能力对比，100%保留原灰阶与色彩） (phy9a-gx-mon-2025)
  // =========================================================================
  setImg('phy9a_gx_mon_25_q1',      'assets/exams/phy9a-gx-mon-2025/q1.png',      '第1题图：装有冰块的冰奶茶实景图', 240);
  setImg('phy9a_gx_mon_25_q2',      'assets/exams/phy9a-gx-mon-2025/q2.png',      '第2题图：烧水壶嘴上方冒出“白气”实景图', 225);
  setImg('phy9a_gx_mon_25_q4',      'assets/exams/phy9a-gx-mon-2025/q4.png',      '第4题图：用小瓶、橡皮塞、水、玻璃管自制的简易温度计示意图', 95);
  setImg('phy9a_gx_mon_25_q6',      'assets/exams/phy9a-gx-mon-2025/q6.png',      '第6题图：甲压缩空气引火、乙钻木取火、丙冬天搓手、丁打气冲开瓶塞四联图', 480);
  setImg('phy9a_gx_mon_25_q8',      'assets/exams/phy9a-gx-mon-2025/q8.png',      '第8题图：曾侯乙墓出土铜制冰鉴实物图与双层结构剖面示意图（尊缶内放食物、鉴内放冰）', 480);
  setImg('phy9a_gx_mon_25_q9',      'assets/exams/phy9a-gx-mon-2025/q9.png',      '第9题图：某汽油机能量流向图（废气33%、冷却水25%、摩擦与辐射7%、输出有用功）', 295);
  setImg('phy9a_gx_mon_25_q10',     'assets/exams/phy9a-gx-mon-2025/q10.png',     '第10题图：《天工开物》工人将烧红的铁器放入冷水淬火冷却插图', 195);
  setImg('phy9a_gx_mon_25_q12',     'assets/exams/phy9a-gx-mon-2025/q12.png',     '第12题图：酒精灯加热装水试管推出橡胶塞并出现“白气”实验装置图', 185);
  setImg('phy9a_gx_mon_25_q13',     'assets/exams/phy9a-gx-mon-2025/q13.png',     '第13题图：竹蒸笼内刚出锅的小笼包实景图', 195);
  setImg('phy9a_gx_mon_25_q14',     'assets/exams/phy9a-gx-mon-2025/q14.png',     '第14题图：汽油机四个冲程示意图（从左至右依次为甲做功、乙压缩、丙排气、丁吸气冲程）', 440);
  setImg('phy9a_gx_mon_25_q15',     'assets/exams/phy9a-gx-mon-2025/q15.png',     '第15题图：易拉罐内加冰块与盐用筷子搅拌及罐底出现白霜实景双图', 280);
  setImg('phy9a_gx_mon_25_q22_1',   'assets/exams/phy9a-gx-mon-2025/q22_1.png',   '第22(1)题图：图甲体温计及38~39℃放大刻度（38.3℃）与图乙零下温度计刻度（-17℃）', 540);
  setImg('phy9a_gx_mon_25_q22_4',   'assets/exams/phy9a-gx-mon-2025/q22_4.png',   '第22(4)题图：图甲水火箭发射实景与图乙内燃机A（压缩）、B（做功）两冲程示意图', 440);
  setImg('phy9a_gx_mon_25_q25',     'assets/exams/phy9a-gx-mon-2025/q25.png',     '第25题图：图甲水沸腾实验装置（温度计触底）、图乙90~100℃空白坐标方格纸及图丙烧杯A套试管B装置', 560);
  setImg('phy9a_gx_mon_25_q25_ans', 'assets/exams/phy9a-gx-mon-2025/q25_ans.png', '第25(2)题参考作图：水沸腾前后温度随时间变化图像（0~5min由90℃升至98℃，5~8min保持98℃不变）', 320);
  setImg('phy9a_gx_mon_25_q26',     'assets/exams/phy9a-gx-mon-2025/q26.png',     '第26题图：图甲煤油加热装置、图乙水加热装置及图丙第8min水温温度计放大示数（20℃）', 430);

  // =========================================================================
  // Paper #365: 2025年11月济南市历下区八年级上学期期中物理真题卷（2025-2026学年）
  // 34幅纯白底无水印1:1超清原卷精裁图与参考光学作图答案（100%保留原灰阶与色彩） (phy8a-lx-mid-2025)
  // =========================================================================
  setImg('phy8a_lx_mid_25_q1',      'assets/exams/phy8a-lx-mid-2025/q1.png',      '第1题图：神舟二十一号载人飞船与空间站天和核心舱交会对接组合体实景图', 320);
  setImg('phy8a_lx_mid_25_q2_a',    'assets/exams/phy8a-lx-mid-2025/q2_a.png',    '第2题选项A图：三角板与刻度尺测小球直径（0cm刻度线未对齐底面）', 180);
  setImg('phy8a_lx_mid_25_q2_b',    'assets/exams/phy8a-lx-mid-2025/q2_b.png',    '第2题选项B图：刻度尺倾斜放置测量木块宽度', 200);
  setImg('phy8a_lx_mid_25_q2_c',    'assets/exams/phy8a-lx-mid-2025/q2_c.png',    '第2题选项C图：刻度尺0cm线对齐木块左端且放正贴紧测量', 200);
  setImg('phy8a_lx_mid_25_q2_d',    'assets/exams/phy8a-lx-mid-2025/q2_d.png',    '第2题选项D图：测量铅笔长度时视线斜视读数', 235);
  setImg('phy8a_lx_mid_25_q4_a',    'assets/exams/phy8a-lx-mid-2025/q4_a.png',    '第4题选项A图：立竿见影（光的直线传播）', 195);
  setImg('phy8a_lx_mid_25_q4_b',    'assets/exams/phy8a-lx-mid-2025/q4_b.png',    '第4题选项B图：杯弓蛇影（光的反射）', 175);
  setImg('phy8a_lx_mid_25_q4_c',    'assets/exams/phy8a-lx-mid-2025/q4_c.png',    '第4题选项C图：一叶障目（光的直线传播）', 195);
  setImg('phy8a_lx_mid_25_q4_d',    'assets/exams/phy8a-lx-mid-2025/q4_d.png',    '第4题选项D图：凿壁偷光（光的直线传播）', 195);
  setImg('phy8a_lx_mid_25_q5',      'assets/exams/phy8a-lx-mid-2025/q5.png',      '第5题图：2024年章丘大葱种植户与“葱王”合影实景图', 165);
  setImg('phy8a_lx_mid_25_q7',      'assets/exams/phy8a-lx-mid-2025/q7.png',      '第7题图：四种计时工具对比（甲：记里鼓车；乙：无秒针挂钟；丙：25分钟沙漏；丁：电子智能手表）', 540);
  setImg('phy8a_lx_mid_25_q9',      'assets/exams/phy8a-lx-mid-2025/q9.png',      '第9题图：双纸杯细棉线传声与胶膜小平面镜激光光点反射演示装置', 340);
  setImg('phy8a_lx_mid_25_q10',     'assets/exams/phy8a-lx-mid-2025/q10.png',     '第10题图：七根长短不同金属小棍制成的风铃实景图', 130);
  setImg('phy8a_lx_mid_25_q11',     'assets/exams/phy8a-lx-mid-2025/q11.png',     '第11题图：2025年9月3日阅兵四联实景图（甲：礼炮；乙：徒步方队；丙：装甲方队；丁：空中加油梯队）', 640);
  setImg('phy8a_lx_mid_25_q12',     'assets/exams/phy8a-lx-mid-2025/q12.png',     '第12题图：济南夜晚“趵突夜画”实景照片', 300);
  setImg('phy8a_lx_mid_25_q13_a',   'assets/exams/phy8a-lx-mid-2025/q13_a.png',   '第13题选项A图：透过厚玻璃砖看到蜡烛折射成的虚像光路', 205);
  setImg('phy8a_lx_mid_25_q13_b',   'assets/exams/phy8a-lx-mid-2025/q13_b.png',   '第13题选项B图：小孔成像光路（倒立实像）', 205);
  setImg('phy8a_lx_mid_25_q13_c',   'assets/exams/phy8a-lx-mid-2025/q13_c.png',   '第13题选项C图：平面镜反射成蜡烛虚像光路', 215);
  setImg('phy8a_lx_mid_25_q13_d',   'assets/exams/phy8a-lx-mid-2025/q13_d.png',   '第13题选项D图：岸上看水中游鱼折射变浅虚像光路', 215);
  setImg('phy8a_lx_mid_25_q14',     'assets/exams/phy8a-lx-mid-2025/q14.png',     '第14题图：四个物理实验装置（甲：扬声器碎纸屑；乙：真空罩吊音乐盒；丙：斜面测速挡板；丁：可折光屏平面镜反射）', 560);
  setImg('phy8a_lx_mid_25_q15',     'assets/exams/phy8a-lx-mid-2025/q15.png',     '第15题图：太阳光三棱镜色散（甲）及绿光斜射入烧杯水中（乙）与油中（丙）折射光斑对比图', 540);
  setImg('phy8a_lx_mid_25_q16',     'assets/exams/phy8a-lx-mid-2025/q16.png',     '第16题图：细金属丝紧密排绕铅笔20圈用毫米刻度尺测量（6.00cm至10.20cm）', 340);
  setImg('phy8a_lx_mid_25_q18',     'assets/exams/phy8a-lx-mid-2025/q18.png',     '第18题图：变声前A段与变声后B段声音网格波形对比图', 320);
  setImg('phy8a_lx_mid_25_q19',     'assets/exams/phy8a-lx-mid-2025/q19.png',     '第19题图：济南泉城广场音乐喷泉上空出现彩虹实景图', 320);
  setImg('phy8a_lx_mid_25_q20',     'assets/exams/phy8a-lx-mid-2025/q20.png',     '第20题图：中国古代天文仪器圭表实物图（甲）及立春线、夏至线与太阳位置A、B示意图（乙）', 540);
  setImg('phy8a_lx_mid_25_q21',     'assets/exams/phy8a-lx-mid-2025/q21.png',     '第21题图：光束AO从水中斜射向空气界面O点作图题原图', 230);
  setImg('phy8a_lx_mid_25_q21_ans', 'assets/exams/phy8a-lx-mid-2025/q21_ans.png', '第21题参考作图：过O点作虚线法线及直角符号、空气中远离法线折射光线与折射角γ', 230);
  setImg('phy8a_lx_mid_25_q22',     'assets/exams/phy8a-lx-mid-2025/q22.png',     '第22题图：太阳光经平面镜水平反射照入水平山洞作图题原图', 320);
  setImg('phy8a_lx_mid_25_q22_ans', 'assets/exams/phy8a-lx-mid-2025/q22_ans.png', '第22题参考作图：画角平分线作法线、垂直法线画带斜线平面镜并标注入射角', 360);
  setImg('phy8a_lx_mid_25_q23',     'assets/exams/phy8a-lx-mid-2025/q23.png',     '第23题图：户外滑草实景图（甲）及小车沿不同路程、不同坡度木板下滑模拟实验装置①②③（乙）', 500);
  setImg('phy8a_lx_mid_25_q24',     'assets/exams/phy8a-lx-mid-2025/q24.png',     '第24题图：探究平面镜成像特点三联图（甲：薄玻璃板与蜡烛AB；乙：白纸物像位置记录；丙：平面镜绕M点顺时针旋转）', 680);
  setImg('phy8a_lx_mid_25_q25',     'assets/exams/phy8a-lx-mid-2025/q25.png',     '第25题图：汽车自动雨刷光路设计三联图（甲：挡风玻璃发射器；乙：红绿蓝三色激光平面镜反射实验；丙：接收器候选位置ABC）', 640);
  setImg('phy8a_lx_mid_25_q26',     'assets/exams/phy8a-lx-mid-2025/q26.png',     '第26题图：济南泉城广场至千佛山顶首条外卖配送无人机实景图', 280);
  setImg('phy8a_lx_mid_25_q27',     'assets/exams/phy8a-lx-mid-2025/q27.png',     '第27题图：客车距斑马线25m礼让行人及小郭从A点过马路至5m处安全岛B点示意图', 340);

  // =========================================================================
  // Paper #366: 2025年11月济南市市中区八年级上学期期中物理真题卷（2025-2026学年）
  // 30幅纯白底无水印1:1超清原卷精裁图与参考作图答案（100%保留原灰阶与细节） (phy8a-sz-mid-2025)
  // =========================================================================
  setImg('phy8a_sz_mid_25_q1',      'assets/exams/phy8a-sz-mid-2025/q1.png',      '第1题图：奔驰的高铁车厢窗台上静立着一枚硬币实景图', 280);
  setImg('phy8a_sz_mid_25_q2',      'assets/exams/phy8a-sz-mid-2025/q2.png',      '第2题图：袁隆平院士站在水稻基地中做调研实景图', 285);
  setImg('phy8a_sz_mid_25_q5',      'assets/exams/phy8a-sz-mid-2025/q5.png',      '第5题图：熔盐塔式光热发电站实景（图甲）及定日镜反射太阳光至吸热器原理示意图（图乙）', 620);
  setImg('phy8a_sz_mid_25_q7',      'assets/exams/phy8a-sz-mid-2025/q7.png',      '第7题图：光从空气斜射入玻璃砖发生反射与折射并再次射入空气的光路图', 260);
  setImg('phy8a_sz_mid_25_q8',      'assets/exams/phy8a-sz-mid-2025/q8.png',      '第8题图：人们用放大镜欣赏书法作品实景图', 210);
  setImg('phy8a_sz_mid_25_q8_a',    'assets/exams/phy8a-sz-mid-2025/q8_a.png',    '第8题选项A图：物体ab在2F之外成倒立缩小实像', 235);
  setImg('phy8a_sz_mid_25_q8_b',    'assets/exams/phy8a-sz-mid-2025/q8_b.png',    '第8题选项B图：物体ab在F与2F之间成倒立放大实像', 230);
  setImg('phy8a_sz_mid_25_q8_c',    'assets/exams/phy8a-sz-mid-2025/q8_c.png',    '第8题选项C图：物体ab在F以内同侧成正立放大虚像', 230);
  setImg('phy8a_sz_mid_25_q8_d',    'assets/exams/phy8a-sz-mid-2025/q8_d.png',    '第8题选项D图：物体ab在2F处成倒立等大实像', 225);
  setImg('phy8a_sz_mid_25_q9',      'assets/exams/phy8a-sz-mid-2025/q9.png',      '第9题图：①小孔成像、②潜望镜、③太空水透镜、④照相机四联图', 620);
  setImg('phy8a_sz_mid_25_q10',     'assets/exams/phy8a-sz-mid-2025/q10.png',     '第10题图：探究光的反射定律装置图（甲竖直入射、乙向后折板、丙绕ON转板、丁绕CD倾倒）', 620);
  setImg('phy8a_sz_mid_25_q11',     'assets/exams/phy8a-sz-mid-2025/q11.png',     '第11题图：小轿车与大卡车做匀速直线运动的三幅连续追及照片', 640);
  setImg('phy8a_sz_mid_25_q11_a',   'assets/exams/phy8a-sz-mid-2025/q11_a.png',   '第11题选项A图：s-t图像中两车过原点斜直线且小轿车斜率更大', 195);
  setImg('phy8a_sz_mid_25_q11_b',   'assets/exams/phy8a-sz-mid-2025/q11_b.png',   '第11题选项B图：s-t图像中两车为水平直线（静止）', 195);
  setImg('phy8a_sz_mid_25_q11_c',   'assets/exams/phy8a-sz-mid-2025/q11_c.png',   '第11题选项C图：v-t图像中两车为过原点斜直线（加速运动）', 195);
  setImg('phy8a_sz_mid_25_q11_d',   'assets/exams/phy8a-sz-mid-2025/q11_d.png',   '第11题选项D图：v-t图像中两车水平直线但大卡车速度大于小轿车', 205);
  setImg('phy8a_sz_mid_25_q13',     'assets/exams/phy8a-sz-mid-2025/q13.png',     '第13题图：实验优化改进四联图（甲扬声器纸屑、乙测书厚算纸厚、丙水中滴牛奶显光路、丁照亮玻璃板）', 620);
  setImg('phy8a_sz_mid_25_q14',     'assets/exams/phy8a-sz-mid-2025/q14.png',     '第14题图：课本插图四联图（甲车速表、乙双音叉共振、丙岸上看水中鱼、丁凹透镜发散平行光）', 620);
  setImg('phy8a_sz_mid_25_q16',     'assets/exams/phy8a-sz-mid-2025/q16.png',     '第16题图：机械秒表示数图（分针过2未过2.5，秒针指向6，示数126s）', 290);
  setImg('phy8a_sz_mid_25_q17',     'assets/exams/phy8a-sz-mid-2025/q17.png',     '第17题图：七只盛有不同高度水的相同玻璃杯自制“水杯琴”及敲击棒示意图', 330);
  setImg('phy8a_sz_mid_25_q18',     'assets/exams/phy8a-sz-mid-2025/q18.png',     '第18题图：光学内容思维导图（含待填①理想模型与②光的折射分支）', 340);
  setImg('phy8a_sz_mid_25_q19',     'assets/exams/phy8a-sz-mid-2025/q19.png',     '第19题图：矿井所使用的头戴式矿灯实景图', 165);
  setImg('phy8a_sz_mid_25_q21',     'assets/exams/phy8a-sz-mid-2025/q21.png',     '第21题图：墨子巡天望远镜实景（图甲）及星光经主镜反射光线OB到达成像装置作图底图（图乙）', 365);
  setImg('phy8a_sz_mid_25_q21_ans', 'assets/exams/phy8a-sz-mid-2025/q21_ans.png', '第21题参考作图答案：过O作虚线法线标直角符号，画入射光线并标出入射角20°', 265);
  setImg('phy8a_sz_mid_25_q22',     'assets/exams/phy8a-sz-mid-2025/q22.png',     '第22题图：超然楼在大明湖中的倒影实景（图甲）及水面上物体AB作图底图（图乙）', 490);
  setImg('phy8a_sz_mid_25_q22_ans', 'assets/exams/phy8a-sz-mid-2025/q22_ans.png', '第22题参考作图答案：水面下方画出与AB关于水面等距对称的虚线倒立虚像A\'B\'', 235);
  setImg('phy8a_sz_mid_25_q23',     'assets/exams/phy8a-sz-mid-2025/q23.png',     '第23题图：汽车发现情况—踩下刹车—汽车停止的反应距离12m与制动距离20m示意图', 640);
  setImg('phy8a_sz_mid_25_q25',     'assets/exams/phy8a-sz-mid-2025/q25.png',     '第25题图甲：斜面小车测平均速度装置图（标尺0~10dm，小车前端位于A=10dm、B=6dm、C=1dm）', 600);
  setImg('phy8a_sz_mid_25_q26',     'assets/exams/phy8a-sz-mid-2025/q26.png',     '第26题图：推窗成像情境与探究平面镜成像四联图（甲乙丙丁）及第(3)问玻璃板测距方法选项A/B/C', 680);
  setImg('phy8a_sz_mid_25_q27',     'assets/exams/phy8a-sz-mid-2025/q27.png',     '第27题图：探究凸透镜成像规律（图甲平行光测焦距50~60cm，图乙光具座蜡烛、透镜与光屏装置）', 660);

  // =========================================================================
  // Paper #367: 2026年11月济南市天桥区七年级上学期期中英语真题卷（2026-2027学年）
  // 6幅纯白底无水印1:1超清原卷精裁插图（阅读A篇开学通知图文海报 + Q37印度问候礼仪四选一插图 + 作文晨兴中学校园平面图） (eng7a-tq-mid-2026)
  // =========================================================================
  setImg('eng7a_tq_mid_26_read_a',      'assets/exams/eng7a-tq-mid-2026/read_a.png',      '阅读理解A篇：Green Hill Middle School First Day Notice 开学第一天图文通知（周一上午、周一下午礼堂配图、需带与禁带物品图标）', 600);
  setImg('eng7a_tq_mid_26_q37_a',       'assets/exams/eng7a-tq-mid-2026/q37_a.png',       '第37题选项A图：两人握手问候（shake hands）', 130);
  setImg('eng7a_tq_mid_26_q37_b',       'assets/exams/eng7a-tq-mid-2026/q37_b.png',       '第37题选项B图：鞠躬致意（bow）', 110);
  setImg('eng7a_tq_mid_26_q37_c',       'assets/exams/eng7a-tq-mid-2026/q37_c.png',       '第37题选项C图：双手合十于胸前问候（Namaste）', 110);
  setImg('eng7a_tq_mid_26_q37_d',       'assets/exams/eng7a-tq-mid-2026/q37_d.png',       '第37题选项D图：贴面亲吻问候（kiss on the face）', 155);
  setImg('eng7a_tq_mid_26_writing_map', 'assets/exams/eng7a-tq-mid-2026/writing_map.png', '书面表达校园平面图：Chenxing Middle School（含 School Gate、Gym、Dining Hall、Sports Field、Classroom Building、Library 及林荫树）', 540);

  // =========================================================================
  // Paper #368: 2025年11月济南市高新区八年级上学期期中物理真题卷（2025-2026学年）
  // 29幅纯白底无水印1:1全彩超清原卷精裁图及双色矢量参考作图（27幅原卷配图 + Q21/Q22两幅标准参考作图，100%保留原色彩与灰阶细节） (phy8a-gx-mid-2025)
  // =========================================================================
  setImg('phy8a_gx_mid_25_q1',      'assets/exams/phy8a-gx-mid-2025/q1.png',      '第1题图：小东和小成坐在火车车厢内观察窗外景物全彩情境图', 280);
  setImg('phy8a_gx_mid_25_q2',      'assets/exams/phy8a-gx-mid-2025/q2.png',      '第2题图：人体“尺”（1拃、1庹、1步、一指）估测长度示意图', 340);
  setImg('phy8a_gx_mid_25_q3',      'assets/exams/phy8a-gx-mid-2025/q3.png',      '第3题图：鼠标拖动电脑扬声器音量滚条（50）全彩图示', 440);
  setImg('phy8a_gx_mid_25_q4',      'assets/exams/phy8a-gx-mid-2025/q4.png',      '第4题图：光现象知识思维导图（直线传播、反射、折射三分支）', 620);
  setImg('phy8a_gx_mid_25_q6',      'assets/exams/phy8a-gx-mid-2025/q6.png',      '第6题图：飞天舱外航天服手腕小镜子与胸前反印汉字“器节调”实景图', 245);
  setImg('phy8a_gx_mid_25_q7',      'assets/exams/phy8a-gx-mid-2025/q7.png',      '第7题图：不透明杯子加水前看不见硬币、加水后再次看见硬币对比全彩图', 290);
  setImg('phy8a_gx_mid_25_q7_a',    'assets/exams/phy8a-gx-mid-2025/q7_a.png',    '第7题选项A：光由水射入空气未偏折的直线光路图', 165);
  setImg('phy8a_gx_mid_25_q7_b',    'assets/exams/phy8a-gx-mid-2025/q7_b.png',    '第7题选项B：光由水斜射入空气远离法线偏折入眼及虚像延长线光路图', 165);
  setImg('phy8a_gx_mid_25_q7_c',    'assets/exams/phy8a-gx-mid-2025/q7_c.png',    '第7题选项C：箭头由空气射向水且水中角更大的错误光路图', 165);
  setImg('phy8a_gx_mid_25_q7_d',    'assets/exams/phy8a-gx-mid-2025/q7_d.png',    '第7题选项D：箭头由空气射向水指向水底的错误光路图', 165);
  setImg('phy8a_gx_mid_25_q8',      'assets/exams/phy8a-gx-mid-2025/q8.png',      '第8题图：平行光垂直射向虚线框内透镜在墙壁上形成较大光斑示意图', 235);
  setImg('phy8a_gx_mid_25_q9',      'assets/exams/phy8a-gx-mid-2025/q9.png',      '第9题图：甲、乙两网球沿水平面从左向右由a到b运动的频闪照片', 250);
  setImg('phy8a_gx_mid_25_q10',     'assets/exams/phy8a-gx-mid-2025/q10.png',     '第10题图：激光笔斜射平面镜O点反射至左侧墙壁与天花板新目标示意图', 260);
  setImg('phy8a_gx_mid_25_q12',     'assets/exams/phy8a-gx-mid-2025/q12.png',     '第12题图：甲扬声器泡沫小球、乙光电计时器测速、丙水槽滴牛奶显光路、丁玻璃板棋子成像四联图', 660);
  setImg('phy8a_gx_mid_25_q13',     'assets/exams/phy8a-gx-mid-2025/q13.png',     '第13题图：天宫课堂太空授课透过水球透镜看到王亚平倒立缩小的像全彩实景图', 215);
  setImg('phy8a_gx_mid_25_q16',     'assets/exams/phy8a-gx-mid-2025/q16.png',     '第16题图：汽车固定在风洞实验室接受高速送风测试全彩实景图', 240);
  setImg('phy8a_gx_mid_25_q17',     'assets/exams/phy8a-gx-mid-2025/q17.png',     '第17题图：超声波眼镜清洁器工作全彩实景图', 320);
  setImg('phy8a_gx_mid_25_q18',     'assets/exams/phy8a-gx-mid-2025/q18.png',     '第18题图：超市“刷脸”支付终端摄像头全彩实景图', 200);
  setImg('phy8a_gx_mid_25_q19',     'assets/exams/phy8a-gx-mid-2025/q19.png',     '第19题图：健康科技展区智能机器人三维云相机模拟注射全彩实景图', 245);
  setImg('phy8a_gx_mid_25_q20',     'assets/exams/phy8a-gx-mid-2025/q20.png',     '第20题图：音叉话筒接计算机输入端与甲、乙、丙三种声波波形对比图', 660);
  setImg('phy8a_gx_mid_25_q21',     'assets/exams/phy8a-gx-mid-2025/q21.png',     '第21题图：“坐井观天”示意图（井底青蛙眼睛E作图底图）', 215);
  setImg('phy8a_gx_mid_25_q21_ans', 'assets/exams/phy8a-gx-mid-2025/q21_ans.png', '第21题标准参考作图：过井口左右两边缘向眼睛E画带向下箭头的两条临界直线光线并标示可见天空范围', 640);
  setImg('phy8a_gx_mid_25_q22',     'assets/exams/phy8a-gx-mid-2025/q22.png',     '第22题图：河面上方桥上景观灯A作图底图', 280);
  setImg('phy8a_gx_mid_25_q22_ans', 'assets/exams/phy8a-gx-mid-2025/q22_ans.png', '第22题标准参考作图：过A作河面虚线垂线、标直角符号并截取等距画出对称倒影A\'', 640);
  setImg('phy8a_gx_mid_25_q23',     'assets/exams/phy8a-gx-mid-2025/q23.png',     '第23题图：2025年10月19日济南（泉城）马拉松开跑全彩实景图', 265);
  setImg('phy8a_gx_mid_25_q24',     'assets/exams/phy8a-gx-mid-2025/q24.png',     '第24题图：“奋斗者号”载人潜水器海面科考作业全彩实景图', 220);
  setImg('phy8a_gx_mid_25_q25',     'assets/exams/phy8a-gx-mid-2025/q25.png',     '第25题图：斜面测小车平均速度装置（A点10dm 15:35:20、B点6dm 15:35:22、C点1dm金属挡板15:35:23）', 660);
  setImg('phy8a_gx_mid_25_q26',     'assets/exams/phy8a-gx-mid-2025/q26.png',     '第26题图：图1剪开硬纸板F上半部分探究光的反射装置与图2空纸筒A、B和平面镜探究声音反射装置', 540);
  setImg('phy8a_gx_mid_25_q27',     'assets/exams/phy8a-gx-mid-2025/q27.png',     '第27题图：图1透镜A/B太阳光斑、图2左斜烛焰、甲四种烛焰像1~4、乙高空无人机、丙镜头主光轴a/b/c/d点位图', 640);

  // =========================================================================
  // Paper #369: 2026年11月济南市章丘区七年级上学期期中英语真题卷（2026-2027学年）
  // 11幅纯白底无水印1:1超清原卷精裁图（阅读B篇 Green Valley Farm 农庄插图 + 阅读D篇第40题篇章结构四选项图A–D + 情境运用Q76–Q80五幅看图写话图：胡萝卜/七年级1班/踢足球/中国象棋/图书馆 + 书面表达Henry个人介绍六要素思维导图，16px纯白留白、原灰阶100%完整保留） (eng7a-zq-mid-2026)
  // =========================================================================
  setImg('eng7a_zq_mid_26_read_b',          'assets/exams/eng7a-zq-mid-2026/read_b.png',          '阅读理解B篇：Green Valley Farm 农庄与鸡群插图', 380);
  setImg('eng7a_zq_mid_26_q40_a',           'assets/exams/eng7a-zq-mid-2026/q40_a.png',           '第40题选项A篇章结构图（①→②③→④总—分—总）', 135);
  setImg('eng7a_zq_mid_26_q40_b',           'assets/exams/eng7a-zq-mid-2026/q40_b.png',           '第40题选项B篇章结构图（①②→③→④）', 135);
  setImg('eng7a_zq_mid_26_q40_c',           'assets/exams/eng7a-zq-mid-2026/q40_c.png',           '第40题选项C篇章结构图（①→②→③④）', 135);
  setImg('eng7a_zq_mid_26_q40_d',           'assets/exams/eng7a-zq-mid-2026/q40_d.png',           '第40题选项D篇章结构图（①②③→④）', 135);
  setImg('eng7a_zq_mid_26_q76',             'assets/exams/eng7a-zq-mid-2026/q76.png',             '第76题图：两根带叶胡萝卜', 200);
  setImg('eng7a_zq_mid_26_q77',             'assets/exams/eng7a-zq-mid-2026/q77.png',             '第77题图：教室门牌“七年级1班”', 220);
  setImg('eng7a_zq_mid_26_q78',             'assets/exams/eng7a-zq-mid-2026/q78.png',             '第78题图：两个男孩（10号与15号）踢足球', 210);
  setImg('eng7a_zq_mid_26_q79',             'assets/exams/eng7a-zq-mid-2026/q79.png',             '第79题图：中国象棋棋盘', 220);
  setImg('eng7a_zq_mid_26_q80',             'assets/exams/eng7a-zq-mid-2026/q80.png',             '第80题图：学校图书馆（门楣标“图书馆”）', 230);
  setImg('eng7a_zq_mid_26_writing_mindmap', 'assets/exams/eng7a-zq-mid-2026/writing_mindmap.png', '书面表达思维导图：Henry 个人介绍六要素（Name / Age / School / Hobby / Family / Room）', 360);

  // =========================================================================
  // Paper #370: 2025年4月济南市章丘区八年级下学期期中数学真题卷（2024-2025学年）
  // 20幅纯白底无水印超清图（18幅原卷1:1全灰阶精裁图含第1题四届国际数学家大会会标与第14题阴影面积图 + 2幅标准作图参考图第16题数轴解集与第21题平移中心对称坐标系作图） (math8b-zq-mid-2025)
  // =========================================================================
  setImg('math8b_zq_mid_25_q1_a',    'assets/exams/math8b-zq-mid-2025/q1_a.png',    '第1题选项A：扇形放射纹国际数学家大会会标（仅轴对称，非中心对称）', 135);
  setImg('math8b_zq_mid_25_q1_b',    'assets/exams/math8b-zq-mid-2025/q1_b.png',    '第1题选项B：双旋点阵国际数学家大会会标（中心对称图形）', 130);
  setImg('math8b_zq_mid_25_q1_c',    'assets/exams/math8b-zq-mid-2025/q1_c.png',    '第1题选项C：地球经纬与积分符号国际数学家大会会标（中心对称图形）', 125);
  setImg('math8b_zq_mid_25_q1_d',    'assets/exams/math8b-zq-mid-2025/q1_d.png',    '第1题选项D：2002年北京国际数学家大会赵爽弦图会标（保留原灰阶，中心对称图形）', 135);
  setImg('math8b_zq_mid_25_q4',      'assets/exams/math8b-zq-mid-2025/q4.png',      '第4题图：三条两两相交的公路围成△ABC示意图', 280);
  setImg('math8b_zq_mid_25_q5',      'assets/exams/math8b-zq-mid-2025/q5.png',      '第5题图：钝角△ABC绕点A逆时针旋转110°得△AB\'C\'且AC\'∥BB\'', 320);
  setImg('math8b_zq_mid_25_q8',      'assets/exams/math8b-zq-mid-2025/q8.png',      '第8题图：一次函数y=kx+b(k<0)与直线y=(1/3)x相交于点A(3,1)', 310);
  setImg('math8b_zq_mid_25_q10',     'assets/exams/math8b-zq-mid-2025/q10.png',     '第10题图：Rt△ABC绕点A顺时针旋转90°得△ADE，∠BAD平分线交BC延长线于F', 300);
  setImg('math8b_zq_mid_25_q12',     'assets/exams/math8b-zq-mid-2025/q12.png',     '第12题图：Rt△ABC中∠C=90°，BD是∠ABC的角平分线', 220);
  setImg('math8b_zq_mid_25_q14',     'assets/exams/math8b-zq-mid-2025/q14.png',     '第14题图：直角三角形沿BC方向平移得△DEF及灰色阴影部分面积示意图', 220);
  setImg('math8b_zq_mid_25_q15',     'assets/exams/math8b-zq-mid-2025/q15.png',     '第15题图：等边△ABC中AD⊥BC，动点E在AD上，等边△CEF与线段DF最小值图', 210);
  setImg('math8b_zq_mid_25_q16',     'assets/exams/math8b-zq-mid-2025/q16.png',     '第16题图：用于表示不等式组解集的空白数轴（-4至4）', 380);
  setImg('math8b_zq_mid_25_q16_ans', 'assets/exams/math8b-zq-mid-2025/q16_ans.png', '第16题参考作图：数轴表示不等式组解集 -1≤x<2（-1实心点，2空心圈）', 390);
  setImg('math8b_zq_mid_25_q18',     'assets/exams/math8b-zq-mid-2025/q18.png',     '第18题图：等腰△ABC中∠BAC=120°，P在BC上且∠BAP=90°', 250);
  setImg('math8b_zq_mid_25_q19',     'assets/exams/math8b-zq-mid-2025/q19.png',     '第19题图：等腰△ABC中AB的垂直平分线MN交AC于D、交AB于E', 215);
  setImg('math8b_zq_mid_25_q20',     'assets/exams/math8b-zq-mid-2025/q20.png',     '第20题图：四边形ABCD中△ABC为等边三角形，CD绕C顺时针旋转60°得CE', 280);
  setImg('math8b_zq_mid_25_q21',     'assets/exams/math8b-zq-mid-2025/q21.png',     '第21题图：网格平面直角坐标系中的△ABC（A(-3,5)、B(-4,1)、C(-1,2)）', 320);
  setImg('math8b_zq_mid_25_q21_ans', 'assets/exams/math8b-zq-mid-2025/q21_ans.png', '第21题参考作图：平移得蓝色△A₁B₁C₁、中心对称得红色△A₂B₂C₂及旋转中心(-3,0)', 330);
  setImg('math8b_zq_mid_25_q24',     'assets/exams/math8b-zq-mid-2025/q24.png',     '第24题图1–图4：等边△ABC中△ADE顺时针旋转手拉手全等与线段比综合图', 660);
  setImg('math8b_zq_mid_25_q25',     'assets/exams/math8b-zq-mid-2025/q25.png',     '第25题图1–图3：一线三垂直K字全等模型建立及平面直角坐标系等腰直角三角形压轴图', 620);

  // =========================================================================
  // Paper #371: 2026年4月济南市历下区七年级下学期期中英语真题卷（2025-2026学年）
  // 6幅纯白底无水印1:1原卷超清精裁图（阅读A篇《Make Your Own Teacup Garden Art》完整海报 + 情境运用Q76-Q80五幅原卷配图：双虎、三明治与牛奶盒、禁止拍照标志、跳绳女孩、功夫机器人，16px纯白留白、原灰阶100%完整保留） (eng7b-lx-mid-2026)
  // =========================================================================
  setImg('eng7b_lx_mid_26_read_a', 'assets/exams/eng7b-lx-mid-2026/read_a.png', '阅读A篇原卷海报：Make Your Own Teacup Garden Art（所需材料、制作五步、小贴士与茶杯微景观插图）', 580);
  setImg('eng7b_lx_mid_26_q76',    'assets/exams/eng7b-lx-mid-2026/q76.png',    '第76题情境运用原卷配图：两只老虎（一卧一立）', 220);
  setImg('eng7b_lx_mid_26_q77',    'assets/exams/eng7b-lx-mid-2026/q77.png',    '第77题情境运用原卷配图：三明治与“牛奶”纸盒', 220);
  setImg('eng7b_lx_mid_26_q78',    'assets/exams/eng7b-lx-mid-2026/q78.png',    '第78题情境运用原卷配图：禁止拍照警示标志（带斜杠的相机图标）', 190);
  setImg('eng7b_lx_mid_26_q79',    'assets/exams/eng7b-lx-mid-2026/q79.png',    '第79题情境运用原卷配图：正在跳绳的女孩', 180);
  setImg('eng7b_lx_mid_26_q80',    'assets/exams/eng7b-lx-mid-2026/q80.png',    '第80题情境运用原卷配图：打功夫的人形机器人', 190);

  // =========================================================================
  // Paper #372: 2026年5月济南市章丘区八年级下学期期中英语真题卷（2025-2026学年）
  // 12幅1:1原卷纯白底超清插图（阅读A动物性食物图示/阅读B宇树科技王兴兴人物照/阅读D第39题篇章结构图A-D/情境运用76-80五幅看图写话/写作明水古城与朱家峪景区思维导图） (jn-8-eng-b-zhangqiu-mid-2026)
  // =========================================================================
  setImg('eng8b_zq_mid_26_read_a',  'assets/exams/eng8b-zq-mid-2026/read_a.png',  '阅读理解A篇配图：What Is Animal-based Food?（牛奶、肉类与鸡蛋手绘示意图）', 460);
  setImg('eng8b_zq_mid_26_read_b',  'assets/exams/eng8b-zq-mid-2026/read_b.png',  '阅读理解B篇配图：宇树科技创始人王兴兴与四足机器人实景照', 260);
  setImg('eng8b_zq_mid_26_q39_a',   'assets/exams/eng8b-zq-mid-2026/q39_a.png',   '第39题选项A篇章结构图（①→②/③，③→④/⑤）', 120);
  setImg('eng8b_zq_mid_26_q39_b',   'assets/exams/eng8b-zq-mid-2026/q39_b.png',   '第39题选项B篇章结构图（①→②→③/④→⑤）', 120);
  setImg('eng8b_zq_mid_26_q39_c',   'assets/exams/eng8b-zq-mid-2026/q39_c.png',   '第39题选项C篇章结构图（①→②/③/④→⑤总分总结构）', 120);
  setImg('eng8b_zq_mid_26_q39_d',   'assets/exams/eng8b-zq-mid-2026/q39_d.png',   '第39题选项D篇章结构图（①→②→③→④/⑤）', 120);
  setImg('eng8b_zq_mid_26_q76',     'assets/exams/eng8b-zq-mid-2026/q76.png',     '第76题情景运用配图：在书桌前练习毛笔书法的男孩Eric', 240);
  setImg('eng8b_zq_mid_26_q77',     'assets/exams/eng8b-zq-mid-2026/q77.png',     '第77题情景运用配图：从自行车上摔倒在地的男孩', 240);
  setImg('eng8b_zq_mid_26_q78',     'assets/exams/eng8b-zq-mid-2026/q78.png',     '第78题情景运用配图：在沙发上与妈妈面对面交谈的女孩Laura', 240);
  setImg('eng8b_zq_mid_26_q79',     'assets/exams/eng8b-zq-mid-2026/q79.png',     '第79题情景运用配图：在牙科诊所牙医椅上看牙的孩子', 240);
  setImg('eng8b_zq_mid_26_q80',     'assets/exams/eng8b-zq-mid-2026/q80.png',     '第80题情景运用配图：撒哈拉沙漠沙丘实景（标注：9,000,000 平方公里）', 240);
  setImg('eng8b_zq_mid_26_writing', 'assets/exams/eng8b-zq-mid-2026/writing.png', '书面表达思维导图：明水古城（泉水/李清照故居/……）与朱家峪景区（历史悠久的村落/石头房子等/……）', 620);

  // =========================================================================
  // Paper #373: 2026年4月济南市市中区八年级下学期期中数学真题卷（2025-2026学年）
  // 18幅纯白底无水印超清原卷精裁图（第4题四枚热门AI图标A–D原彩/原灰阶、第5/6/8/9/13/15/18题几何与函数图、第21题无痕还原空白格点坐标系、第24题图1–图4及第25题半角模型图1–图4，16px纯白留白、原色阶100%完整保留） (math8b-sz-mid-2026)
  // =========================================================================
  setImg('math8b_sz_mid_26_q4_a',  'assets/exams/math8b-sz-mid-2026/q4_a.png',  '第4题选项A：AI人工智能人物头像图标（非中心对称图形）', 120);
  setImg('math8b_sz_mid_26_q4_b',  'assets/exams/math8b-sz-mid-2026/q4_b.png',  '第4题选项B：AI人工智能六瓣互锁花瓣图标（中心对称图形，保留原红棕描边色阶）', 130);
  setImg('math8b_sz_mid_26_q4_c',  'assets/exams/math8b-sz-mid-2026/q4_c.png',  '第4题选项C：AI人工智能双环立体渐变图标（非中心对称图形，保留原灰阶渐变）', 140);
  setImg('math8b_sz_mid_26_q4_d',  'assets/exams/math8b-sz-mid-2026/q4_d.png',  '第4题选项D：AI人工智能深色鲸鱼图标（非中心对称图形，保留原深色纹理）', 140);
  setImg('math8b_sz_mid_26_q5',    'assets/exams/math8b-sz-mid-2026/q5.png',    '第5题图：Rt△ABC沿直角边BC所在直线向右平移得到△DEF', 310);
  setImg('math8b_sz_mid_26_q6',    'assets/exams/math8b-sz-mid-2026/q6.png',    '第6题图：平面直角坐标系中对角线交于原点的平行四边形ABCD', 240);
  setImg('math8b_sz_mid_26_q8',    'assets/exams/math8b-sz-mid-2026/q8.png',    '第8题图：等腰直角三角尺ABC绕顶点A顺时针旋转60°得到△AB\'C\'', 235);
  setImg('math8b_sz_mid_26_q9',    'assets/exams/math8b-sz-mid-2026/q9.png',    '第9题图：坐标系中平行四边形AOBC及尺规作∠AOB角平分线OF交AC于G', 320);
  setImg('math8b_sz_mid_26_q13',   'assets/exams/math8b-sz-mid-2026/q13.png',   '第13题图：△ABC沿射线BC方向平移得到△A₁B₁C₁', 260);
  setImg('math8b_sz_mid_26_q15',   'assets/exams/math8b-sz-mid-2026/q15.png',   '第15题图：直线y=-√3x+2√3交坐标轴于A、B，动点D在y轴上，BD绕B逆时针旋转120°得BE', 235);
  setImg('math8b_sz_mid_26_q18',   'assets/exams/math8b-sz-mid-2026/q18.png',   '第18题图：平行四边形ABCD对角线BD上两点E、F，连AE、CF且∠DAE=∠BCF', 275);
  setImg('math8b_sz_mid_26_q21',   'assets/exams/math8b-sz-mid-2026/q21.png',   '第21题图：网格直角坐标系中的格点三角形△ABC（A(-3,-1)、B(-1,-2)、C(-2,-4)）', 280);
  setImg('math8b_sz_mid_26_q24_1', 'assets/exams/math8b-sz-mid-2026/q24_1.png', '第24题图1：坐标系中直线l:y=x+1与坐标轴交于C、D，及定点A(4,0)、B(1,3)', 290);
  setImg('math8b_sz_mid_26_q24_23','assets/exams/math8b-sz-mid-2026/q24_23.png','第24题图2与图3：点E沿直线l平移1个单位的等腰直角三角形示意及线段AB沿直线l平移得A\'B\'', 580);
  setImg('math8b_sz_mid_26_q24_4', 'assets/exams/math8b-sz-mid-2026/q24_4.png', '第24题图4：动点M、N在直线l上滑动（MN=√2）构成的四边形OMNA', 290);
  setImg('math8b_sz_mid_26_q25_12','assets/exams/math8b-sz-mid-2026/q25_12.png','第25题图1与图2：正方形ABCD中∠EAF=45°半角模型及旋转△ADF至△ABG示意图', 460);
  setImg('math8b_sz_mid_26_q25_3', 'assets/exams/math8b-sz-mid-2026/q25_3.png', '第25题图3：AB=AD、∠B+∠D=180°且∠EAF=1/2∠BAD的一般四边形半角模型', 260);
  setImg('math8b_sz_mid_26_q25_4', 'assets/exams/math8b-sz-mid-2026/q25_4.png', '第25题图4：2026年4月13日南海联合反制演习延安舰与天权星舰方位及航迹示意图', 310);

  // =========================================================================
  // Paper #374: 2026年4月济南市历下区七年级下学期期中数学真题卷（2025-2026学年）
  // 25幅纯白底无水印超清配图（24幅1:1原卷去水印精裁图：含第1题四项体育图标原灰阶、第6题木质屋顶实景图与第24题角平分仪原灰阶质感 + 1幅第19题双色标准参考作图，16px纯白留白、零水印零裁剪） (jn-7-math-b-lixia-mid-2026)
  // =========================================================================
  setImg('math7b_lx_mid_26_q1_a',    'assets/exams/math7b-lx-mid-2026/q1_a.png',    '第1题选项A：跑步体育图标（非轴对称图形）', 105);
  setImg('math7b_lx_mid_26_q1_b',    'assets/exams/math7b-lx-mid-2026/q1_b.png',    '第1题选项B：射箭体育图标（非轴对称图形）', 115);
  setImg('math7b_lx_mid_26_q1_c',    'assets/exams/math7b-lx-mid-2026/q1_c.png',    '第1题选项C：击剑体育图标（非轴对称图形）', 110);
  setImg('math7b_lx_mid_26_q1_d',    'assets/exams/math7b-lx-mid-2026/q1_d.png',    '第1题选项D：举重体育图标（左右轴对称图形）', 110);
  setImg('math7b_lx_mid_26_q4',      'assets/exams/math7b-lx-mid-2026/q4.png',      '第4题图：Rt△ABC中∠C=90°，点D在边AC上', 190);
  setImg('math7b_lx_mid_26_q5',      'assets/exams/math7b-lx-mid-2026/q5.png',      '第5题图：AB∥CD，A、D、E共线，∠C=90°', 210);
  setImg('math7b_lx_mid_26_q6',      'assets/exams/math7b-lx-mid-2026/q6.png',      '第6题图：木质屋顶结构实景照片与等腰三角形外框示意图（AB=AC，AD为竖梁）', 360);
  setImg('math7b_lx_mid_26_q7',      'assets/exams/math7b-lx-mid-2026/q7.png',      '第7题图：撕角验证三角形内角和180°操作图与右侧证明框（含①②两空）', 640);
  setImg('math7b_lx_mid_26_q8',      'assets/exams/math7b-lx-mid-2026/q8.png',      '第8题图：正方形网格中的格点三角形OPQ及格点M、A、B、C、D', 260);
  setImg('math7b_lx_mid_26_q9',      'assets/exams/math7b-lx-mid-2026/q9.png',      '第9题图：△ABC中点D、E、F、G依次为AC、CF、BG、DE中点构成嵌套三角形', 220);
  setImg('math7b_lx_mid_26_q10',     'assets/exams/math7b-lx-mid-2026/q10.png',     '第10题图1与图2：单次反射规律∠1=∠2及三次镜面反射平行光线（标注∠α、∠β）', 400);
  setImg('math7b_lx_mid_26_q12',     'assets/exams/math7b-lx-mid-2026/q12.png',     '第12题图：红（180°）、黄（120°）、蓝（60°）三扇形转盘示意图', 190);
  setImg('math7b_lx_mid_26_q13',     'assets/exams/math7b-lx-mid-2026/q13.png',     '第13题图：四边形纸片ABCD沿EF折叠使点B落至G且EG∥AD、FG∥DC', 270);
  setImg('math7b_lx_mid_26_q14',     'assets/exams/math7b-lx-mid-2026/q14.png',     '第14题图：△ABC两条高AD、CE交于F，连BF延长交AC于G', 210);
  setImg('math7b_lx_mid_26_q15',     'assets/exams/math7b-lx-mid-2026/q15.png',     '第15题图：△ABC中∠BAC=110°，动点M、N分别在AB、AC垂直平分线上', 340);
  setImg('math7b_lx_mid_26_q17',     'assets/exams/math7b-lx-mid-2026/q17.png',     '第17题图：乒乓球随机抽查优等品率随抽取数量变化散点图（水平稳定虚线m）', 340);
  setImg('math7b_lx_mid_26_q18',     'assets/exams/math7b-lx-mid-2026/q18.png',     '第18题图：△ABC与△DEF共线B-E-C-F，AC∥DF且AC=DF、BE=CF', 310);
  setImg('math7b_lx_mid_26_q19',     'assets/exams/math7b-lx-mid-2026/q19.png',     '第19题图：10×10正方形网格、对称轴直线l与格点三角形ABC', 330);
  setImg('math7b_lx_mid_26_q19_ans', 'assets/exams/math7b-lx-mid-2026/q19_ans.png', '第19题标准参考作图：对称图形△A₁B₁C₁、AC垂直平分线上5个格点P₁~P₅及BC₁与l交点Q', 440);
  setImg('math7b_lx_mid_26_q20',     'assets/exams/math7b-lx-mid-2026/q20.png',     '第20题图：汉字“九”抽象几何图形（AB∥DE，CD∥EF，标注∠1与∠F）', 230);
  setImg('math7b_lx_mid_26_q21',     'assets/exams/math7b-lx-mid-2026/q21.png',     '第21题图1与图2：汽车后备箱侧面示意图及车后盖打开角∠BAB′几何示意图', 520);
  setImg('math7b_lx_mid_26_q22',     'assets/exams/math7b-lx-mid-2026/q22.png',     '第22题图：利用绳子AC与直角三角板OMN测量旗杆高度AB示意图（一线三垂直）', 390);
  setImg('math7b_lx_mid_26_q23',     'assets/exams/math7b-lx-mid-2026/q23.png',     '第23题图：输入数字x按奇偶分支分别计算(1/2)x与x+3的程序流程图', 480);
  setImg('math7b_lx_mid_26_q24',     'assets/exams/math7b-lx-mid-2026/q24.png',     '第24题图1–图3：尺规作角平分线、角平分仪QDPE及全等三角板放缩作角平分线三联图', 640);
  setImg('math7b_lx_mid_26_q25',     'assets/exams/math7b-lx-mid-2026/q25.png',     '第25题图：等腰直角△ABC与绕斜边中点D顺时针旋转的等腰直角△FDE交于M、N', 310);

  // =========================================================================
  // Paper #375: 2026年4月济南市市中区七年级下学期期中数学真题卷（2025-2026学年）
  // 15幅纯白底无水印1:1超清原卷精裁图（粉红斜向水印100%无损净除，第8/11/21/23题原卷灰阶阴影100%完整保留，统一16px纯白留白） (math7b-sz-mid-2026)
  // =========================================================================
  setImg('math7b_sz_mid_26_q6',  'assets/exams/math7b-sz-mid-2026/q6.png',  '第6题图：四边形ABCD与对角线AC全等条件辨析图', 280);
  setImg('math7b_sz_mid_26_q7',  'assets/exams/math7b-sz-mid-2026/q7.png',  '第7题图：△ABC中AB中点D与BC上点E连线CD、AE交于F', 210);
  setImg('math7b_sz_mid_26_q8',  'assets/exams/math7b-sz-mid-2026/q8.png',  '第8题图：图1长为2n宽为2m的灰阶阴影四等分长方形与图2回字形拼接正方形', 320);
  setImg('math7b_sz_mid_26_q9',  'assets/exams/math7b-sz-mid-2026/q9.png',  '第9题图：利用垂线BF与DE及对顶角全等测量池塘两岸A、B距离示意图', 210);
  setImg('math7b_sz_mid_26_q11', 'assets/exams/math7b-sz-mid-2026/q11.png', '第11题图：三角支架固定平板电脑实景灰阶示意图', 150);
  setImg('math7b_sz_mid_26_q12', 'assets/exams/math7b-sz-mid-2026/q12.png', '第12题图：五角星ABCDE五个尖角求和示意图', 190);
  setImg('math7b_sz_mid_26_q14', 'assets/exams/math7b-sz-mid-2026/q14.png', '第14题图：△ABC内外角平分线递推构造A1、A2、A3示意图', 310);
  setImg('math7b_sz_mid_26_q15', 'assets/exams/math7b-sz-mid-2026/q15.png', '第15题图：等腰△ABC中AB中点D与动点M、N全等示意图', 190);
  setImg('math7b_sz_mid_26_q18', 'assets/exams/math7b-sz-mid-2026/q18.png', '第18题图：△ABC的高AE与角平分线AD夹角示意图', 260);
  setImg('math7b_sz_mid_26_q20', 'assets/exams/math7b-sz-mid-2026/q20.png', '第20题图：点E在CD上、BC交AE于F的手拉手全等图（标∠1、∠2、∠3）', 250);
  setImg('math7b_sz_mid_26_q21', 'assets/exams/math7b-sz-mid-2026/q21.png', '第21题图：长为5a+b宽为2a+b的灰阶绿化阴影长方形地块（含两座边长a+b正方形雕塑区）', 380);
  setImg('math7b_sz_mid_26_q22', 'assets/exams/math7b-sz-mid-2026/q22.png', '第22题图：项目学习测量河两岸A、B两点间距离方案示意图', 260);
  setImg('math7b_sz_mid_26_q23', 'assets/exams/math7b-sz-mid-2026/q23.png', '第23题图：等腰△OAB与△OCD手拉手特殊化探究四联图（图①、图②及阴影全等示意、图③、图④）', 620);
  setImg('math7b_sz_mid_26_q24', 'assets/exams/math7b-sz-mid-2026/q24.png', '第24题图：完全平方公式几何面积图1与三项完全平方公式九宫格面积图2', 460);
  setImg('math7b_sz_mid_26_q25', 'assets/exams/math7b-sz-mid-2026/q25.png', '第25题图：“一线三垂直”模型综合与实践三联图（图1外垂型、图2内垂型、图3双等腰直角压轴）', 620);

  // =========================================================================
  // Paper #376: 2026年4月济南市槐荫区七年级下学期期中数学真题卷（2025-2026学年）
  // 33幅纯白底无水印1:1超清原卷精裁图（29幅原卷几何与生活情境插图，含Q2/Q3逐项独立选项图、Q25双探究图与Q26四连图 + 4幅官方参考作图/辅助线答案图，16px纯白留白、原灰阶完整保留） (jn-7-math-b-huaiyin-mid-2026)
  // =========================================================================
  setImg('math7b_hy_mid_26_q1',      'assets/exams/math7b-hy-mid-2026/q1.png',      '第1题图：杠杆受力示意图（重力G与拉力F均竖直向下平行，标有∠1与∠2）', 220);
  setImg('math7b_hy_mid_26_q2_a',    'assets/exams/math7b-hy-mid-2026/q2_a.png',    '第2题选项A图：∠1与∠2不在同一顶点的两斜线交水平线图', 150);
  setImg('math7b_hy_mid_26_q2_b',    'assets/exams/math7b-hy-mid-2026/q2_b.png',    '第2题选项B图：两直线相交于一点形成的对顶角∠1与∠2', 155);
  setImg('math7b_hy_mid_26_q2_c',    'assets/exams/math7b-hy-mid-2026/q2_c.png',    '第2题选项C图：折线与水平线相交形成的非对顶角∠1与∠2', 135);
  setImg('math7b_hy_mid_26_q2_d',    'assets/exams/math7b-hy-mid-2026/q2_d.png',    '第2题选项D图：无公共顶点的两角∠1与∠2', 160);
  setImg('math7b_hy_mid_26_q3_a',    'assets/exams/math7b-hy-mid-2026/q3_a.png',    '第3题选项A图：弯曲河道改直（A、B两点间曲线与直线对比）', 120);
  setImg('math7b_hy_mid_26_q3_b',    'assets/exams/math7b-hy-mid-2026/q3_b.png',    '第3题选项B图：木板上弹墨线（A、B两点确定直线）', 160);
  setImg('math7b_hy_mid_26_q3_c',    'assets/exams/math7b-hy-mid-2026/q3_c.png',    '第3题选项C图：两钉子固定木条（A、B两点确定直线）', 155);
  setImg('math7b_hy_mid_26_q3_d',    'assets/exams/math7b-hy-mid-2026/q3_d.png',    '第3题选项D图：测量跳远成绩（落点B到起跳线l的垂线段AB）', 160);
  setImg('math7b_hy_mid_26_q4',      'assets/exams/math7b-hy-mid-2026/q4.png',      '第4题图：双手直观演示“三线八角”（两大拇指表被截直线，两食指相对表截线）', 240);
  setImg('math7b_hy_mid_26_q6',      'assets/exams/math7b-hy-mid-2026/q6.png',      '第6题图：△ABF≌△ACE（E在AB上、F在AC上）', 200);
  setImg('math7b_hy_mid_26_q7',      'assets/exams/math7b-hy-mid-2026/q7.png',      '第7题图：木条a、b与木条c钉在一起，标∠1、∠2及转动方向箭头', 190);
  setImg('math7b_hy_mid_26_q8',      'assets/exams/math7b-hy-mid-2026/q8.png',      '第8题图：点B、E、C、F共线的△ABC与△DEF', 225);
  setImg('math7b_hy_mid_26_q9',      'assets/exams/math7b-hy-mid-2026/q9.png',      '第9题图：Rt△ABC中∠C=90°、∠B=40°及角平分线AD', 195);
  setImg('math7b_hy_mid_26_q10',     'assets/exams/math7b-hy-mid-2026/q10.png',     '第10题图：AE∥CF、CB平分∠ACF、DB平分∠GBE且BD⊥BC', 290);
  setImg('math7b_hy_mid_26_q12',     'assets/exams/math7b-hy-mid-2026/q12.png',     '第12题图：AB∥CD被截线所截形成同位角∠1与∠2', 225);
  setImg('math7b_hy_mid_26_q13',     'assets/exams/math7b-hy-mid-2026/q13.png',     '第13题图：△ABC中BC边上的中线AD', 200);
  setImg('math7b_hy_mid_26_q14',     'assets/exams/math7b-hy-mid-2026/q14.png',     '第14题图：直线AB上点O与射线OC、OD及∠1、∠2', 280);
  setImg('math7b_hy_mid_26_q16',     'assets/exams/math7b-hy-mid-2026/q16.png',     '第16题图：路灯维护工程车工作篮与支撑平台平行示意图（标∠1、∠2、∠3）', 245);
  setImg('math7b_hy_mid_26_q17',     'assets/exams/math7b-hy-mid-2026/q17.png',     '第17题图：两条直线a、b相交形成∠1、∠2、∠3、∠4', 240);
  setImg('math7b_hy_mid_26_q18',     'assets/exams/math7b-hy-mid-2026/q18.png',     '第18题图：平行直线AB与CD作图底图', 260);
  setImg('math7b_hy_mid_26_q18_ans', 'assets/exams/math7b-hy-mid-2026/q18_ans.png', '第18题官方参考作图：作直线EF交AB于E、交CD于F，标注同位角∠1、∠2', 260);
  setImg('math7b_hy_mid_26_q19',     'assets/exams/math7b-hy-mid-2026/q19.png',     '第19题图：△ABC画角平分线AD作图底图', 240);
  setImg('math7b_hy_mid_26_q19_ans', 'assets/exams/math7b-hy-mid-2026/q19_ans.png', '第19题官方参考作图：画出△ABC的角平分线线段AD（交BC于点D）', 220);
  setImg('math7b_hy_mid_26_q20',     'assets/exams/math7b-hy-mid-2026/q20.png',     '第20题图：直线a、b被第三条直线所截形成∠1、∠2', 235);
  setImg('math7b_hy_mid_26_q20_ans', 'assets/exams/math7b-hy-mid-2026/q20_ans.png', '第20题官方参考作图：标注∠2的邻补角∠3以证同位角∠1=∠3', 245);
  setImg('math7b_hy_mid_26_q21',     'assets/exams/math7b-hy-mid-2026/q21.png',     '第21题图：直线a、b被直线c所截形成同旁内角∠1、∠2及同位角∠3', 230);
  setImg('math7b_hy_mid_26_q22',     'assets/exams/math7b-hy-mid-2026/q22.png',     '第22题图：△ABC中∠ACB平分线CD与平行线DE∥BC', 265);
  setImg('math7b_hy_mid_26_q23',     'assets/exams/math7b-hy-mid-2026/q23.png',     '第23题图：四边形ABCD与射线DC上点E、连接AE交BC于点F', 275);
  setImg('math7b_hy_mid_26_q24',     'assets/exams/math7b-hy-mid-2026/q24.png',     '第24题图：点D在AC边上、∠1=∠2、AE=BE的△ACE与△BDE', 285);
  setImg('math7b_hy_mid_26_q25',     'assets/exams/math7b-hy-mid-2026/q25.png',     '第25题图：两边分别平行的两角探究图（25题图1互补型与25题图2相等型）', 560);
  setImg('math7b_hy_mid_26_q26',     'assets/exams/math7b-hy-mid-2026/q26.png',     '第26题图：平行线拐角动态探究四连图（26题图1、26题图2、26题图3与26题备用图）', 660);
  setImg('math7b_hy_mid_26_q26_ans', 'assets/exams/math7b-hy-mid-2026/q26_ans.png', '第26题(2)官方参考作图：过点P作辅助线PF∥AD交CD于点F', 265);

  // =========================================================================
  // Paper #377: 2026年11月济南市历城区稼轩中学（49级初三）九年级上学期期中英语真题卷（2026-2027学年）
  // 8幅纯白底无水印1:1超清原卷精裁图（阅读A篇中国美术馆四厅平面海报 + Q21非遗手工艺四选项图A–D + 阅读C篇激光灭蚊设备示意图 + 完形填空Marties四格手绘插画 + 书面表达校园论坛原帖框，16px纯白留白、原灰阶100%完整保留） (eng9a-jx-mid-2026)
  // =========================================================================
  setImg('eng9a_jx_mid_26_read_a',        'assets/exams/eng9a-jx-mid-2026/read_a.png',        '阅读理解A篇：Welcome to China\'s Art Museum 中国美术馆四展厅平面示意图与参观须知海报（Hall I 剪纸 / Hall II 茶艺 / Hall III 苗族蜡染 / Hall IV 泥塑）', 620);
  setImg('eng9a_jx_mid_26_q21_a',         'assets/exams/eng9a-jx-mid-2026/q21_a.png',         '第21题选项A图：中国传统福字剪纸（Paper Cutting）', 135);
  setImg('eng9a_jx_mid_26_q21_b',         'assets/exams/eng9a-jx-mid-2026/q21_b.png',         '第21题选项B图：传统抱鱼泥塑娃娃（Clay Art）', 135);
  setImg('eng9a_jx_mid_26_q21_c',         'assets/exams/eng9a-jx-mid-2026/q21_c.png',         '第21题选项C图：苗族传统蜡染服饰（Miao Batik）', 110);
  setImg('eng9a_jx_mid_26_q21_d',         'assets/exams/eng9a-jx-mid-2026/q21_d.png',         '第21题选项D图：传统茶艺茶壶与茶杯（Tea Art）', 135);
  setImg('eng9a_jx_mid_26_read_c',        'assets/exams/eng9a-jx-mid-2026/read_c.png',        '阅读理解C篇插图：mosquito（蚊子）与中国激光灭蚊设备 Chinese device（设备）示意图', 260);
  setImg('eng9a_jx_mid_26_cloze',         'assets/exams/eng9a-jx-mid-2026/cloze.png',         '完形填空插图：Marties 手绘的四格自我画像（水果、笑脸、苹果派与一碗热鸡汤）', 190);
  setImg('eng9a_jx_mid_26_writing_forum', 'assets/exams/eng9a-jx-mid-2026/writing_forum.png', '书面表达校园论坛原帖截图框：交换生 Jason 关于孔子与人生榜样的发帖及李华回复框', 600);

  // 市中区 2026 二模英语第 78、80 题：换成合集里更清楚的那一版（卷面分数、路线图地名看得清）
  setImg('eng9b_sz_ym2_26_q78', 'assets/exams/eng9-zk26/em_sz_78.png', '第78题情景运用配图', 280);
  setImg('eng9b_sz_ym2_26_q80', 'assets/exams/eng9-zk26/em_sz_80.png', '第80题情景运用配图', 280);

  // =========================================================================
  // Paper #378: 2026年4月济南市市中区七年级下学期期中英语真题卷（2025-2026学年）
  // 12幅纯白底无水印1:1超清原卷精裁图（阅读A篇阳光动物园三区导览卡与游园规则卷轴 + Q25四类书籍封面选项A–D + 阅读B篇七年级学生李明插画 + 阅读D篇中国武术传统木刻风格插画 + 情境运用Q81–Q85全套5图，16px纯白留白、原灰阶100%完整保留） (eng7b-sz-mid-2026)
  // =========================================================================
  setImg('eng7b_sz_mid_26_read_a', 'assets/exams/eng7b-sz-mid-2026/read_a.png', '阅读理解A篇原卷图文：阳光动物园大熊猫馆、狮子区、鸟园图文导览卡与游园规则卷轴', 620);
  setImg('eng7b_sz_mid_26_q25_a',  'assets/exams/eng7b-sz-mid-2026/q25_a.png',  '第25题选项A图：zoo guide（动物园导览手册封面，绘有长颈鹿、大熊猫、小兔等动物）', 135);
  setImg('eng7b_sz_mid_26_q25_b',  'assets/exams/eng7b-sz-mid-2026/q25_b.png',  '第25题选项B图：diary（卡通日记本封面，绘有小兔与小熊图案）', 135);
  setImg('eng7b_sz_mid_26_q25_c',  'assets/exams/eng7b-sz-mid-2026/q25_c.png',  '第25题选项C图：science book（科普书封面，绘有宇航员与星空星球图案）', 135);
  setImg('eng7b_sz_mid_26_q25_d',  'assets/exams/eng7b-sz-mid-2026/q25_d.png',  '第25题选项D图：story book（故事书封面，绘有龟兔赛跑中的兔子与乌龟）', 135);
  setImg('eng7b_sz_mid_26_read_b', 'assets/exams/eng7b-sz-mid-2026/read_b.png', '阅读理解B篇插图：趴卧阅读的七年级学生李明卡通形象', 155);
  setImg('eng7b_sz_mid_26_read_d', 'assets/exams/eng7b-sz-mid-2026/read_d.png', '阅读理解D篇插图：中国传统武术（Wushu）习武人物木刻风插画', 185);
  setImg('eng7b_sz_mid_26_q81',    'assets/exams/eng7b-sz-mid-2026/q81.png',    '第81题情境运用配图：两条鲨鱼（sharks）', 155);
  setImg('eng7b_sz_mid_26_q82',    'assets/exams/eng7b-sz-mid-2026/q82.png',    '第82题情境运用配图：禁止乱扔垃圾警示标志（No littering）', 150);
  setImg('eng7b_sz_mid_26_q83',    'assets/exams/eng7b-sz-mid-2026/q83.png',    '第83题情境运用配图：周一至周日日程表，周一、周四、周六标有足球图标（一周三次）', 215);
  setImg('eng7b_sz_mid_26_q84',    'assets/exams/eng7b-sz-mid-2026/q84.png',    '第84题情境运用配图：标有时钟6:30的桌前，女孩Lily正在吃面包喝牛奶当早餐', 195);
  setImg('eng7b_sz_mid_26_q85',    'assets/exams/eng7b-sz-mid-2026/q85.png',    '第85题情境运用配图：一杯泡有茶叶的热茶（a cup of tea）', 145);

  // =========================================================================
  // Paper #379: 2026年4月济南市历城区七年级下学期期中英语真题卷（2025-2026学年）
  // 4幅纯白底无水印1:1超清原卷精裁图（阅读A篇动物园卡通群像 + 阅读C篇四位同学幸福观校园论坛原帖框含头像与互动图标 + 七选五奶牛卡通插画 + 完形填空微笑苹果卡通插画，16px纯白留白、原灰阶100%完整保留） (eng7b-lc-mid-2026)
  // =========================================================================
  setImg('eng7b_lc_mid_26_read_a', 'assets/exams/eng7b-lc-mid-2026/read_a.png', '阅读理解A篇插图：阳光动物园卡通动物群像（两只老虎、猴子、大熊猫与大象）', 175);
  setImg('eng7b_lc_mid_26_read_c', 'assets/exams/eng7b-lc-mid-2026/read_c.png', '阅读理解C篇原卷论坛帖框：Betty、Tom、Linda与Frank四位同学谈论幸福观（含四人卡通头像及评论/点赞/转发社交图标）', 620);
  setImg('eng7b_lc_mid_26_gap75',  'assets/exams/eng7b-lc-mid-2026/gap75.png',  '阅读理解七选五插图：黑白花奶牛卡通形象', 175);
  setImg('eng7b_lc_mid_26_cloze',  'assets/exams/eng7b-lc-mid-2026/cloze.png',  '完形填空插图：微笑的卡通苹果形象', 155);

  // =========================================================================
  // Paper #380: 2026年5月济南市莱芜区九年级中考二模数学真题卷（2025-2026学年）
  // 23幅纯白底无水印1:1超清原卷精裁图（含Q2立体几何及A–D四选项图、Q4对称图形A–D四选项图、Q5黄金分割树叶图、Q9双尺规平行四边形图、Q10双动点与函数图象二连图、Q12地砖阴影概率图、Q14行程函数图、Q15双正方形旋转图、Q17数轴图、Q18平行四边形图、Q19晴雨伞实景与几何二连图、Q20圆切线图、Q21七八年级条形与扇形统计双图、Q23反比例主图与备用图、Q24抛物线二连图及Q25矩形折叠三连图，16px纯白留白、原灰阶与彩线100%完整保留） (jn-9-math-b-laiwu-ym2-2026)
  // =========================================================================
  setImg('math9b_lw_ym2_26_q2',   'assets/exams/math9b-lw-ym2-2026/q2.png',   '第2题立体图：切去前右竖棱角的正方体柱体直观图', 155);
  setImg('math9b_lw_ym2_26_q2_a', 'assets/exams/math9b-lw-ym2-2026/q2_a.png', '第2题选项A图：右下切角正方形（俯视图）', 115);
  setImg('math9b_lw_ym2_26_q2_b', 'assets/exams/math9b-lw-ym2-2026/q2_b.png', '第2题选项B图：中间带竖直实线的正方形（主视图）', 115);
  setImg('math9b_lw_ym2_26_q2_c', 'assets/exams/math9b-lw-ym2-2026/q2_c.png', '第2题选项C图：中间带竖直虚线的正方形（左视图）', 115);
  setImg('math9b_lw_ym2_26_q2_d', 'assets/exams/math9b-lw-ym2-2026/q2_d.png', '第2题选项D图：无内部线条的正方形', 115);
  setImg('math9b_lw_ym2_26_q4_a', 'assets/exams/math9b-lw-ym2-2026/q4_a.png', '第4题选项A图：赵爽弦图', 130);
  setImg('math9b_lw_ym2_26_q4_b', 'assets/exams/math9b-lw-ym2-2026/q4_b.png', '第4题选项B图：杨辉三角', 135);
  setImg('math9b_lw_ym2_26_q4_c', 'assets/exams/math9b-lw-ym2-2026/q4_c.png', '第4题选项C图：科克曲线', 130);
  setImg('math9b_lw_ym2_26_q4_d', 'assets/exams/math9b-lw-ym2-2026/q4_d.png', '第4题选项D图：莱洛三角形', 135);
  setImg('math9b_lw_ym2_26_q5',   'assets/exams/math9b-lw-ym2-2026/q5.png',   '第5题图：蕴含黄金分割点的树叶示意图（标有A、B）', 155);
  setImg('math9b_lw_ym2_26_q9',   'assets/exams/math9b-lw-ym2-2026/q9.png',   '第9题图：平行四边形ABCD双尺规作图构造菱形ABEF及对角线BD交AE、EF于P、Q', 235);
  setImg('math9b_lw_ym2_26_q10',  'assets/exams/math9b-lw-ym2-2026/q10.png',  '第10题图1与图2：Rt△ABC双动点D、E几何图及y=DE²关于时间t的函数图象', 470);
  setImg('math9b_lw_ym2_26_q12',  'assets/exams/math9b-lw-ym2-2026/q12.png',  '第12题图：3×3网格地砖与内部斜放阴影正方形', 165);
  setImg('math9b_lw_ym2_26_q14',  'assets/exams/math9b-lw-ym2-2026/q14.png',  '第14题图：甲、乙两车离开A城距离s(km)与甲车行驶时间t(h)的函数图象', 260);
  setImg('math9b_lw_ym2_26_q15',  'assets/exams/math9b-lw-ym2-2026/q15.png',  '第15题图：正方形ABCD与绕点A逆时针旋转的正方形AEFG（点B、E、G共线）', 225);
  setImg('math9b_lw_ym2_26_q17',  'assets/exams/math9b-lw-ym2-2026/q17.png',  '第17题图：表示不等式组解集的数轴（标有-2、-1、0、1、2、3）', 320);
  setImg('math9b_lw_ym2_26_q18',  'assets/exams/math9b-lw-ym2-2026/q18.png',  '第18题图：平行四边形ABCD对角线AC上的点E、F', 250);
  setImg('math9b_lw_ym2_26_q19',  'assets/exams/math9b-lw-ym2-2026/q19.png',  '第19题图1与图2：垂钓多功能晴雨伞实景图及轴对称几何示意图（标有A、B、C、O、D、P、E、Q及∠α）', 420);
  setImg('math9b_lw_ym2_26_q20',  'assets/exams/math9b-lw-ym2-2026/q20.png',  '第20题图：CD与⊙O相切于点C，直径AB延长线交CD于点D', 235);
  setImg('math9b_lw_ym2_26_q21',  'assets/exams/math9b-lw-ym2-2026/q21.png',  '第21题图：七年级抽取学生竞赛成绩条形统计图与八年级抽取学生竞赛成绩扇形统计图', 640);
  setImg('math9b_lw_ym2_26_q23',  'assets/exams/math9b-lw-ym2-2026/q23.png',  '第23题图与备用图：反比例函数y=k/x与一次函数y=mx+n交于A、B及直线OA交反比例函数于C', 560);
  setImg('math9b_lw_ym2_26_q24',  'assets/exams/math9b-lw-ym2-2026/q24.png',  '第24题图1与图2：抛物线y=-x²+bx+c交坐标轴于A、B、C及对称轴上点N与第四象限点D', 520);
  setImg('math9b_lw_ym2_26_q25',  'assets/exams/math9b-lw-ym2-2026/q25.png',  '第25题图1至图3：矩形ABCD内动点E沿CE折叠△DCE与△BCE的三幅动态探究图', 680);

  // =========================================================================
  // Paper #382: 2026年1月济南市天桥区（汇才学校）七年级上学期期末语文真题卷（2025-2026学年）
  // 1幅纯白底无水印Ultra-HD超清原卷插图（第18题某校学生写字坐姿示意图，847×576 300-DPI精修超清，原卡通人物姿态1:1保留、外框/引线/五组中文标注矢量级锐利重排、16px纯白留白） (cn7a-tq-fin-2026)
  // =========================================================================
  setImg('cn7a_tq_fin_26_q18', 'assets/exams/cn7a-tq-fin-2026/q18.png', '第18题图：某校学生写字坐姿示意图（标注眼睛距离书本一尺远、身体距离桌子一拳远、双脚自然平放在地面上、背部不要靠在椅背上、左手按纸右手握笔双肘离开桌面）', 380);

  // =========================================================================
  // Paper #383: 2026年11月济南市市中区七年级上学期期中数学真题卷（2026-2027学年）
  // 17幅 1:1 纯白底超清原卷精裁图（600 DPI 渲染直出，原灰阶与阴影 100% 保留，去手写精修 Q9A/B、Q15、Q23、Q25图2）+ 2幅双色标准矢量参考作图（Q16 三视图标准阴影作图、Q25 数轴木棒追及数形结合图解） (math7a-sz-mid-2026)
  // =========================================================================
  setImg('math7a_sz_mid_26_q2',      'assets/exams/math7a-sz-mid-2026/q2.png',      '第2题原图：济南章丘城子崖出土龙山文化蛋壳黑陶高柄杯', 105);
  setImg('math7a_sz_mid_26_q5',      'assets/exams/math7a-sz-mid-2026/q5.png',      '第5题原图：有理数 b、0、a 在数轴上的对应点位置（b < 0 < a 且 |a| > |b|）', 320);
  setImg('math7a_sz_mid_26_q7',      'assets/exams/math7a-sz-mid-2026/q7.png',      '第7题图：装水的透明正方体水箱倾斜时水面截面示意图', 195);
  setImg('math7a_sz_mid_26_q8',      'assets/exams/math7a-sz-mid-2026/q8.png',      '第8题图：长为 a、宽为 2b 的长方形草地与四个半径为 b 的扇形花台示意图', 290);
  setImg('math7a_sz_mid_26_q9_stem', 'assets/exams/math7a-sz-mid-2026/q9_stem.png', '第9题原图：二维码班级身份识别图案示例（a=0白、b=1黑、c=0白、d=1黑，表示5班）', 120);
  setImg('math7a_sz_mid_26_q9_a',    'assets/exams/math7a-sz-mid-2026/q9_a.png',    '第9题选项A：左黑右白 2×2 识别图案（1,0,1,0 → 10班）', 105);
  setImg('math7a_sz_mid_26_q9_b',    'assets/exams/math7a-sz-mid-2026/q9_b.png',    '第9题选项B：右上与左下为黑的 2×2 识别图案（0,1,1,0 → 6班）', 105);
  setImg('math7a_sz_mid_26_q9_c',    'assets/exams/math7a-sz-mid-2026/q9_c.png',    '第9题选项C：左上与右下为黑的 2×2 识别图案（1,0,0,1 → 9班）', 105);
  setImg('math7a_sz_mid_26_q9_d',    'assets/exams/math7a-sz-mid-2026/q9_d.png',    '第9题选项D：仅左上为白的 2×2 识别图案（0,1,1,1 → 7班）', 105);
  setImg('math7a_sz_mid_26_q12',     'assets/exams/math7a-sz-mid-2026/q12.png',     '第12题图：底面为五边形的直五棱柱示意图', 145);
  setImg('math7a_sz_mid_26_q13',     'assets/exams/math7a-sz-mid-2026/q13.png',     '第13题图：印有“梦想照亮未来”六字的正方体表面展开图', 195);
  setImg('math7a_sz_mid_26_q14',     'assets/exams/math7a-sz-mid-2026/q14.png',     '第14题图：数值转换器循环运算流程图（奇数 3x+1，偶数 (1/2)x）', 480);
  setImg('math7a_sz_mid_26_q15',     'assets/exams/math7a-sz-mid-2026/q15.png',     '第15题图1与图2：正方形纸片①、②在长方形 ABCD 中的两种放置方式及阴影区域', 520);
  setImg('math7a_sz_mid_26_q16',     'assets/exams/math7a-sz-mid-2026/q16.png',     '第16题图1与图2：7个小正方体搭成的几何体及从正面、左面、上面看三组 4×4 虚线方格', 640);
  setImg('math7a_sz_mid_26_q16_ans', 'assets/exams/math7a-sz-mid-2026/q16_ans.png', '第16题参考作图：7个小正方体几何体的标准三视图阴影图（主视 1-3-2，左视 3-1，俯视上中右/下左中）', 640);
  setImg('math7a_sz_mid_26_q19',     'assets/exams/math7a-sz-mid-2026/q19.png',     '第19题原图：航天器精密仪器圆柱形冷却管道表面展开图（底面直径 4，高 5）', 220);
  setImg('math7a_sz_mid_26_q23',     'assets/exams/math7a-sz-mid-2026/q23.png',     '第23题(1)原图：黑白圆点图形变换与连续奇数之和等式关系表', 640);
  setImg('math7a_sz_mid_26_q25',     'assets/exams/math7a-sz-mid-2026/q25.png',     '第25题图1与图2：图1为标有 A(-2)、B(3) 的数轴，图2为数轴上的点 A、B 与木棒 MN（AB=2MN）示意图', 580);
  setImg('math7a_sz_mid_26_q25_ans', 'assets/exams/math7a-sz-mid-2026/q25_ans.png', '第25题参考图解：木棒 MN 两次贴靠求长（MN=8, A=12, B=28）与同向匀速运动五点排序 A-M-P-N-B 求 PB=40/3 图解', 640);

  // =========================================================================
  // Paper #385: 2026年12月济南育秀中学九年级上学期月考英语真题卷（2026-2027学年）
  // 11幅纯白底无水印1:1超清原卷精裁图（阅读A篇年轻人喜爱的演出与消费动机统计图表 + 阅读B篇Q26残奥盲人跑者与领跑员四选项插图A–D + 阅读C篇AI音乐右上角配图 + 情境运用Q76–Q80全部5幅原卷情境插图，16px纯白留白、原灰阶100%完整保留） (eng9a-yx-dec-2026)
  // =========================================================================
  setImg('eng9a_yx_dec_26_read_a', 'assets/exams/eng9a-yx-dec-2026/read_a.png', '阅读理解A篇：Popular performances that young people love 年轻人喜爱的现场演出类型、考量因素饼图及线下观演目的条形统计图', 640);
  setImg('eng9a_yx_dec_26_q26_a',  'assets/exams/eng9a-yx-dec-2026/q26_a.png',  '第26题选项A图：视障人士与领跑员/引导员并肩同行（对应Jerusa与Gabriel搭档主题）', 135);
  setImg('eng9a_yx_dec_26_q26_b',  'assets/exams/eng9a-yx-dec-2026/q26_b.png',  '第26题选项B图：轮椅竞速运动员在跑道上疾驰', 135);
  setImg('eng9a_yx_dec_26_q26_c',  'assets/exams/eng9a-yx-dec-2026/q26_c.png',  '第26题选项C图：轮椅网球运动员挥拍击球', 135);
  setImg('eng9a_yx_dec_26_q26_d',  'assets/exams/eng9a-yx-dec-2026/q26_d.png',  '第26题选项D图：三名佩戴假肢刀锋跑鞋的运动员各自在独立跑道奔跑', 135);
  setImg('eng9a_yx_dec_26_read_c', 'assets/exams/eng9a-yx-dec-2026/read_c.png', '阅读理解C篇插图：AI生成乡村音乐艺人Breaking Rust与音乐排行榜概念配图', 200);
  setImg('eng9a_yx_dec_26_q76',    'assets/exams/eng9a-yx-dec-2026/q76.png',    '第76题情境运用图：4*100米接力赛交接棒场景', 150);
  setImg('eng9a_yx_dec_26_q77',    'assets/exams/eng9a-yx-dec-2026/q77.png',    '第77题情境运用图：两位带笑脸标识的棒球队候选人（Wang Yaming / Wang Yuning 与 Adam）', 145);
  setImg('eng9a_yx_dec_26_q78',    'assets/exams/eng9a-yx-dec-2026/q78.png',    '第78题情境运用图：冰场上单足滑行的花样滑冰女运动员', 155);
  setImg('eng9a_yx_dec_26_q79',    'assets/exams/eng9a-yx-dec-2026/q79.png',    '第79题情境运用图：伏案钢琴谱曲且右上角带失聪/禁听交叉圆标的音乐家贝多芬', 155);
  setImg('eng9a_yx_dec_26_q80',    'assets/exams/eng9a-yx-dec-2026/q80.png',    '第80题情境运用图：坐在椅上弹奏电吉他且头顶问号的音乐人', 150);

  // =========================================================================
  // Paper #386: 2026年11月济南市莱芜区七年级（上）期中数学真题卷（鲁教版五四制·2026-2027学年）
  // 11幅纯白底无水印1:1超清原卷精裁图（完整保留第7题原卷灰阶阴影与第20/24题网格标度，统一16px纯白留白） (jn-7-math-a-laiwu-mid-2026)
  // =========================================================================
  setImg('math7a_lw_mid_26_q7',  'assets/exams/math7a-lw-mid-2026/q7.png',  '第7题图：以Rt△ABC两直角边和斜边作正方形ABFG、ACDE及含灰阶阴影的斜边大正方形', 220);
  setImg('math7a_lw_mid_26_q8',  'assets/exams/math7a-lw-mid-2026/q8.png',  '第8题图：圆柱形玻璃杯外壁蚂蚁A爬过杯口至内壁蜂蜜B的最短路径示意图', 215);
  setImg('math7a_lw_mid_26_q9',  'assets/exams/math7a-lw-mid-2026/q9.png',  '第9题图：数轴上OM=3、MC⊥OM且MC=2构造以OC为半径画弧示意图', 300);
  setImg('math7a_lw_mid_26_q10', 'assets/exams/math7a-lw-mid-2026/q10.png', '第10题图：平面直角坐标系中长方形BCDE与出发点A(4,0)、F(-4,0)环绕运动示意图', 235);
  setImg('math7a_lw_mid_26_q14', 'assets/exams/math7a-lw-mid-2026/q14.png', '第14题图：Rt△ABC沿折痕MN折叠使点A与BC中点D重合示意图', 205);
  setImg('math7a_lw_mid_26_q15', 'assets/exams/math7a-lw-mid-2026/q15.png', '第15题图1与图2：正方形ABCD分割及去掉四个小正方形重排为长方形EFGH双联图', 310);
  setImg('math7a_lw_mid_26_q17', 'assets/exams/math7a-lw-mid-2026/q17.png', '第17题图：△ABC及其BC边上的高AD（标直角符号）', 195);
  setImg('math7a_lw_mid_26_q18', 'assets/exams/math7a-lw-mid-2026/q18.png', '第18题图：△ABC及其AC边上的中线BD', 205);
  setImg('math7a_lw_mid_26_q20', 'assets/exams/math7a-lw-mid-2026/q20.png', '第20题图：平面直角坐标系-5至5方格网格底图', 275);
  setImg('math7a_lw_mid_26_q21', 'assets/exams/math7a-lw-mid-2026/q21.png', '第21题图：小巷两侧竖直墙间梯子分别靠左墙AB与右墙DE的示意图', 235);
  setImg('math7a_lw_mid_26_q24', 'assets/exams/math7a-lw-mid-2026/q24.png', '第24题图：图1赵爽弦图、图2网格直角△ABC、图3网格钝角△ABC与图4外高AD四联图', 620);

  // =========================================================================
  // Paper #387: 2025年1月济南市章丘区七年级上学期期末数学真题卷（2024-2025学年）
  // 17幅纯白底无水印1:1超清原卷精裁图（15幅原卷配图：含第2题陶瓷花瓶与4幅旋转选项图A–D、第6/7/9/15/17/20/21/23/24/25题原灰阶无损精裁 + 2幅官方参考作图/补全统计图，统一16px纯白留白） (jn-7-math-a-zhangqiu-fin-2025)
  // =========================================================================
  setImg('math7a_zq_fin_25_q2',      'assets/exams/math7a-zq-fin-2025/q2.png',      '第2题图：中国古代陶瓷花瓶实物灰阶图', 150);
  setImg('math7a_zq_fin_25_q2_a',    'assets/exams/math7a-zq-fin-2025/q2_a.png',    '第2题选项A：窄颈鼓腹平底平面轮廓绕虚线旋转示意图', 95);
  setImg('math7a_zq_fin_25_q2_b',    'assets/exams/math7a-zq-fin-2025/q2_b.png',    '第2题选项B：直边矩形轮廓绕虚线旋转示意图', 80);
  setImg('math7a_zq_fin_25_q2_c',    'assets/exams/math7a-zq-fin-2025/q2_c.png',    '第2题选项C：细腰外扩喇叭底轮廓绕虚线旋转示意图', 95);
  setImg('math7a_zq_fin_25_q2_d',    'assets/exams/math7a-zq-fin-2025/q2_d.png',    '第2题选项D：无颈宽顶收底轮廓绕虚线旋转示意图', 95);
  setImg('math7a_zq_fin_25_q6',      'assets/exams/math7a-zq-fin-2025/q6.png',      '第6题图：数轴上点B（b < -2）与点A（1 < a < 2）的位置示意图', 320);
  setImg('math7a_zq_fin_25_q7',      'assets/exams/math7a-zq-fin-2025/q7.png',      '第7题图：尺规作图作∠DEF=∠AOB的弧线与交点P、Q、D、F示意图', 220);
  setImg('math7a_zq_fin_25_q9',      'assets/exams/math7a-zq-fin-2025/q9.png',      '第9题图：从大拇指开始往返依次数正整数1至19的手指数数示意图', 245);
  setImg('math7a_zq_fin_25_q15',     'assets/exams/math7a-zq-fin-2025/q15.png',     '第15题图：大小不同的四个正方形①②③④与长方形⑤无缝拼成大长方形示意图', 220);
  setImg('math7a_zq_fin_25_q17',     'assets/exams/math7a-zq-fin-2025/q17.png',     '第17题图：6个棱长为1的小立方体组合几何体及从正面看、从左面看、从上面看3×3虚线网格', 600);
  setImg('math7a_zq_fin_25_q17_ans', 'assets/exams/math7a-zq-fin-2025/q17_ans.png', '第17题官方参考作图：从正面看（列高2、2、1）、从左面看（2×2）、从上面看（L形）三视图', 520);
  setImg('math7a_zq_fin_25_q20',     'assets/exams/math7a-zq-fin-2025/q20.png',     '第20题图：线段CD上依次排列点D、A、Q、B、C示意图', 460);
  setImg('math7a_zq_fin_25_q21',     'assets/exams/math7a-zq-fin-2025/q21.png',     '第21题图：五种球类项目不完整条形统计图（A=54、C=20、D=50、E=46）与扇形统计图（D占25%）', 460);
  setImg('math7a_zq_fin_25_q21_ans', 'assets/exams/math7a-zq-fin-2025/q21_ans.png', '第21题官方参考作图：补全B项目（足球30人）后的完整条形统计图', 360);
  setImg('math7a_zq_fin_25_q23',     'assets/exams/math7a-zq-fin-2025/q23.png',     '第23题图1、图2、图3：由互不重叠三角形组成的递推嵌套几何图形（1、4、7个三角形）', 580);
  setImg('math7a_zq_fin_25_q24',     'assets/exams/math7a-zq-fin-2025/q24.png',     '第24题图1至图4：新定义“内半角”及含30°角三角板COD绕顶点O顺时针旋转示意图', 620);
  setImg('math7a_zq_fin_25_q25',     'assets/exams/math7a-zq-fin-2025/q25.png',     '第25题图：标有点A(-3)、原点O(0)与点B(16)的数轴示意图', 400);

  // =========================================================================
  // Paper #388: 2025年11月济南市天桥区七年级上学期期中数学真题卷（2025-2026学年）
  // 13幅1:1纯白底无损原卷超清精裁图（含第5题逐项截面选项图、保留第15/24题原灰阶阴影）+ 2幅双色标准参考作图 (math7a-tq-mid-2025)
  // =========================================================================
  setImg("math7a_tq_mid_25_q5_stem", "assets/exams/math7a-tq-mid-2025/q5_stem.png", "第5题原图：长方体铁块沿虚线竖直平面切割示意图", 210);
  setImg("math7a_tq_mid_25_q5_a",    "assets/exams/math7a-tq-mid-2025/q5_a.png",    "第5题选项A：直角梯形", 125);
  setImg("math7a_tq_mid_25_q5_b",    "assets/exams/math7a-tq-mid-2025/q5_b.png",    "第5题选项B：平行四边形", 135);
  setImg("math7a_tq_mid_25_q5_c",    "assets/exams/math7a-tq-mid-2025/q5_c.png",    "第5题选项C：长方形", 120);
  setImg("math7a_tq_mid_25_q5_d",    "assets/exams/math7a-tq-mid-2025/q5_d.png",    "第5题选项D：等腰梯形", 125);
  setImg("math7a_tq_mid_25_q9",      "assets/exams/math7a-tq-mid-2025/q9.png",      "第9题图：数轴上表示 a、b、0、c 的点位置关系（a < b < 0 < c）", 355);
  setImg("math7a_tq_mid_25_q10",     "assets/exams/math7a-tq-mid-2025/q10.png",     "第10题图：3×3数表（第1至3行、第1至3列矩阵）", 230);
  setImg("math7a_tq_mid_25_q13",     "assets/exams/math7a-tq-mid-2025/q13.png",     "第13题图：印有“落、霞、孤、鹜、齐、飞”的正方体表面展开图", 198);
  setImg("math7a_tq_mid_25_q15",     "assets/exams/math7a-tq-mid-2025/q15.png",     "第15题图：由三角形组合而成的第1个至第4个图案序列（保留灰阶阴影）", 560);
  setImg("math7a_tq_mid_25_q18",     "assets/exams/math7a-tq-mid-2025/q18.png",     "第18题图：标有整数刻度 -5 至 5 的空白数轴", 446);
  setImg("math7a_tq_mid_25_q18_ans", "assets/exams/math7a-tq-mid-2025/q18_ans.png", "第18题参考作图：数轴精准标出 -2.5、-2、0、1、|-3|、3又1/2 及由大到小排列", 640);
  setImg("math7a_tq_mid_25_q21",     "assets/exams/math7a-tq-mid-2025/q21.png",     "第21题图：从正面看、从左面看、从上面看空白4×4虚线网格及小正方体几何体立体图", 568);
  setImg("math7a_tq_mid_25_q21_ans", "assets/exams/math7a-tq-mid-2025/q21_ans.png", "第21题(2)参考作图：几何体（9个小正方体）主视图（2-1-3）、左视图（3-1-1）与俯视图（3-2-1）标准网格画法", 660);
  setImg("math7a_tq_mid_25_q24",     "assets/exams/math7a-tq-mid-2025/q24.png",     "第24题图：两块长方形绿地与五彩石阴影造型（图1含半径a、b四分之一圆扇形，图2含直径a圆形，保留原灰阶阴影）", 440);
  setImg("math7a_tq_mid_25_q26",     "assets/exams/math7a-tq-mid-2025/q26.png",     "第26题图：图1数轴线段AB距离示意图与图2数轴（-6至5）动点探究图", 495);

  // =========================================================================
  // Paper #389: 2025年11月济南市高新区七年级（上）期中数学真题卷（2025-2026学年）
  // 13幅纯白底无水印1:1超清配图（11幅原卷无损精裁图，完整保留第10/25题原卷灰阶阴影 + 2幅第22/23题双色高清参考作图，统一16px纯白留白） (jn-7-math-a-gaoxin-mid-2025)
  // =========================================================================
  setImg('math7a_gx_mid_25_q3',      'assets/exams/math7a-gx-mid-2025/q3.png',      '第3题图：写有“数、学、核、心、素、养”六字的正方体2-2-2阶梯型表面展开图', 210);
  setImg('math7a_gx_mid_25_q5',      'assets/exams/math7a-gx-mid-2025/q5.png',      '第5题图：标有实数a、b对应点位置的-5至5数轴示意图', 380);
  setImg('math7a_gx_mid_25_q6',      'assets/exams/math7a-gx-mid-2025/q6.png',      '第6题图：带有圆形空洞和长方形空洞的小木板立体示意图', 190);
  setImg('math7a_gx_mid_25_q8',      'assets/exams/math7a-gx-mid-2025/q8.png',      '第8题图：黑板上被手掌捂住二次三项式的演算等式（手掌 + (-x+3) = x²+3x-1）', 310);
  setImg('math7a_gx_mid_25_q10',     'assets/exams/math7a-gx-mid-2025/q10.png',     '第10题图：长为a宽为b的池塘边长方形土地及三面宽1小路与灰阶阴影菜地示意图', 250);
  setImg('math7a_gx_mid_25_q11',     'assets/exams/math7a-gx-mid-2025/q11.png',     '第11题图：输入x经平方、乘以3、减去5并判断结果是否大于0循环输出的程序流程图', 600);
  setImg('math7a_gx_mid_25_q18',     'assets/exams/math7a-gx-mid-2025/q18.png',     '第18题图：数轴上顶点C(-1)、A(0)、B构成的等边△ABC顺时针翻转示意图', 450);
  setImg('math7a_gx_mid_25_q22',     'assets/exams/math7a-gx-mid-2025/q22.png',     '第22题图：标有整数刻度-5至5的数轴作图底图', 430);
  setImg('math7a_gx_mid_25_q22_ans', 'assets/exams/math7a-gx-mid-2025/q22_ans.png', '第22题标准参考作图：在数轴上精准描出并标注-5、-3.5、0、2½四个点', 440);
  setImg('math7a_gx_mid_25_q23',     'assets/exams/math7a-gx-mid-2025/q23.png',     '第23题图：图1棱长为2的小正方体堆叠几何体与图2从正面看、从左面看、从上面看3×3虚线网格', 580);
  setImg('math7a_gx_mid_25_q23_ans', 'assets/exams/math7a-gx-mid-2025/q23_ans.png', '第23题(1)标准参考作图：图2三视图网格中精准绘出的主视图(2,1,2)、左视图(2,2,1)与俯视图(5格)', 460);
  setImg('math7a_gx_mid_25_q25',     'assets/exams/math7a-gx-mid-2025/q25.png',     '第25题图：长(a+b)、宽a的长方形内两块灰阶阴影四分之一圆绿地与白色五彩石区域示意图', 310);
  setImg('math7a_gx_mid_25_q30',     'assets/exams/math7a-gx-mid-2025/q30.png',     '第30题图：图1数轴(A、E、D、C、B)、图2数轴(M、N)及图3动点电子蚂蚁P从B(40)向左运动至A(-20)三联图', 450);

  // =========================================================================
  // Paper #390: 2025年11月济南市天桥区八年级上学期期中数学真题卷（2025-2026学年）
  // 13幅纯白底无水印无色笔1:1超清原卷精裁图（蓝紫红手写批注与灰底斜向水印100%净除，Q7/Q15/Q20/Q22/Q24/Q25交叉黑线无缝复原，统一16px纯白留白） (jn-8-math-a-tianqiao-mid-2025)
  // =========================================================================
  setImg('math8a_tq_mid_25_q5',   'assets/exams/math8a-tq-mid-2025/q5.png',   '第5题图：实数a、0、b在数轴上的对应点位置示意图', 180);
  setImg('math8a_tq_mid_25_q7',   'assets/exams/math8a-tq-mid-2025/q7.png',   '第7题图：数轴上边长为2的正方形ABCD与以A为圆心、AC为半径画弧交数轴于点P示意图', 280);
  setImg('math8a_tq_mid_25_q8_a', 'assets/exams/math8a-tq-mid-2025/q8_a.png', '第8题选项A图：y₁过一三四象限、y₂过一二四象限的两直线共存图象', 170);
  setImg('math8a_tq_mid_25_q8_b', 'assets/exams/math8a-tq-mid-2025/q8_b.png', '第8题选项B图：y₁过一二三象限、y₂过一二四象限的两直线共存图象', 170);
  setImg('math8a_tq_mid_25_q8_c', 'assets/exams/math8a-tq-mid-2025/q8_c.png', '第8题选项C图：y₁过一三四象限、y₂过二三四象限的两直线共存图象', 170);
  setImg('math8a_tq_mid_25_q8_d', 'assets/exams/math8a-tq-mid-2025/q8_d.png', '第8题选项D图：y₁过一二四象限、y₂过二三四象限的两直线共存图象', 170);
  setImg('math8a_tq_mid_25_q9',   'assets/exams/math8a-tq-mid-2025/q9.png',   '第9题图：客车与货车离C站路程y₁、y₂(km)与行驶时间x(h)关系图象（标360、60、2、6、P）', 300);
  setImg('math8a_tq_mid_25_q13',  'assets/exams/math8a-tq-mid-2025/q13.png',  '第13题图：平面直角坐标系中经过(-1,3)的直线y=kx+b图象', 280);
  setImg('math8a_tq_mid_25_q15',  'assets/exams/math8a-tq-mid-2025/q15.png',  '第15题图：直线y=-x+6交坐标轴于A、B与x轴动点C连线BC折叠示意图', 220);
  setImg('math8a_tq_mid_25_q20',  'assets/exams/math8a-tq-mid-2025/q20.png',  '第20题图：10×10网格平面直角坐标系与△ABC（A(-3,4)、B(-4,1)、C(-1,2)）作图底图', 320);
  setImg('math8a_tq_mid_25_q22',  'assets/exams/math8a-tq-mid-2025/q22.png',  '第22题图：图1（1号圆锥形帐篷）、图2（2号穹顶形帐篷）与h-x函数空白网格坐标系', 620);
  setImg('math8a_tq_mid_25_q24',  'assets/exams/math8a-tq-mid-2025/q24.png',  '第24题图：直线AB与OB垂直平分线l（过E、D、P）及△ABP综合探究图', 230);
  setImg('math8a_tq_mid_25_q25',  'assets/exams/math8a-tq-mid-2025/q25.png',  '第25题图：等边三角形“手拉手”综合探究四连图（图1问题提出、图2点D在BC上、图3点D在BC延长线上、图4等腰△ABC配等边△ACE）', 640);

  // =========================================================================
  // Paper #391: 2025年11月济南市高新区八年级上学期期中数学真题卷（2025-2026学年）
  // 22幅纯白底无水印1:1超清原卷精裁图（18幅原卷几何、函数与情境插图，含Q2/Q7逐项独立选项图、Q13原灰阶阴影正方形、Q21原灰阶3D漏壶与Q25双探究图 + 4幅官方评分标准参考作图/辅助线答案图，统一16px纯白留白、原灰阶与红线100%完整保留） (jn-8-math-a-gaoxin-mid-2025)
  // =========================================================================
  setImg('math8a_gx_mid_25_q2_a',    'assets/exams/math8a-gx-mid-2025/q2_a.png',    '第2题选项A图：开口向右的抛物线图象（同一x>0对应两个y值，不是函数）', 155);
  setImg('math8a_gx_mid_25_q2_b',    'assets/exams/math8a-gx-mid-2025/q2_b.png',    '第2题选项B图：过原点的波浪形函数图象', 165);
  setImg('math8a_gx_mid_25_q2_c',    'assets/exams/math8a-gx-mid-2025/q2_c.png',    '第2题选项C图：过原点的单调递减曲线函数图象', 160);
  setImg('math8a_gx_mid_25_q2_d',    'assets/exams/math8a-gx-mid-2025/q2_d.png',    '第2题选项D图：带竖直虚渐近线的双曲线型函数图象', 155);
  setImg('math8a_gx_mid_25_q6',      'assets/exams/math8a-gx-mid-2025/q6.png',      '第6题图：3×3正方形网格及格点A、B、C、D位置示意图', 190);
  setImg('math8a_gx_mid_25_q7_a',    'assets/exams/math8a-gx-mid-2025/q7_a.png',    '第7题选项A图：经过第一、二、三象限的一次函数直线（k>0，b>0）', 165);
  setImg('math8a_gx_mid_25_q7_b',    'assets/exams/math8a-gx-mid-2025/q7_b.png',    '第7题选项B图：经过第一、三、四象限的一次函数直线（k>0，b<0）', 165);
  setImg('math8a_gx_mid_25_q7_c',    'assets/exams/math8a-gx-mid-2025/q7_c.png',    '第7题选项C图：经过第一、二、四象限的一次函数直线（k<0，b>0）', 165);
  setImg('math8a_gx_mid_25_q7_d',    'assets/exams/math8a-gx-mid-2025/q7_d.png',    '第7题选项D图：经过第二、三、四象限的一次函数直线（k<0，b<0）', 165);
  setImg('math8a_gx_mid_25_q9',      'assets/exams/math8a-gx-mid-2025/q9.png',      '第9题图：高新区云巴线快慢车相向行驶双图（图1为y₁、y₂与x关系，图2为两车距离S与x分段折线ABCD）', 560);
  setImg('math8a_gx_mid_25_q10',     'assets/exams/math8a-gx-mid-2025/q10.png',     '第10题图：平面直角坐标系中△ABC与第一象限内点P示意图', 225);
  setImg('math8a_gx_mid_25_q13',     'assets/exams/math8a-gx-mid-2025/q13.png',     '第13题图：网格中边长为√5的灰阶阴影正方形及以数1为圆心画圆交数轴于P、Q示意图', 235);
  setImg('math8a_gx_mid_25_q14',     'assets/exams/math8a-gx-mid-2025/q14.png',     '第14题图：直线l（y=x）与等腰直角递推弧线A₁–A₄、B₁–B₄示意图', 310);
  setImg('math8a_gx_mid_25_q15',     'assets/exams/math8a-gx-mid-2025/q15.png',     '第15题图：坐标轴上定点A、B与一次函数图象上动点P示意图', 240);
  setImg('math8a_gx_mid_25_q19',     'assets/exams/math8a-gx-mid-2025/q19.png',     '第19题图：10×10正方形网格中格点三角形ABC及对称点A₁作图底图', 265);
  setImg('math8a_gx_mid_25_q19_ans', 'assets/exams/math8a-gx-mid-2025/q19_ans.png', '第19题官方参考作图：对称轴直线l、对称图形△A₁B₁C₁及红色连线A₁B与交点P', 250);
  setImg('math8a_gx_mid_25_q21',     'assets/exams/math8a-gx-mid-2025/q21.png',     '第21题图：古代计时器“漏壶”圆锥+圆柱灰阶实物示意图（图1）与液面高度坐标网格（图2）', 480);
  setImg('math8a_gx_mid_25_q21_ans', 'assets/exams/math8a-gx-mid-2025/q21_ans.png', '第21题官方参考作图：图2中描出(1,6)至(5,22)五点并连成的直线y=4x+2', 280);
  setImg('math8a_gx_mid_25_q23',     'assets/exams/math8a-gx-mid-2025/q23.png',     '第23题图：平面直角坐标系中直线AB与直线OC相交于点C示意图', 215);
  setImg('math8a_gx_mid_25_q23_ans', 'assets/exams/math8a-gx-mid-2025/q23_ans.png', '第23题(2)官方双情形参考作图：情况①点P在OC上与情况②点P在OB上面积分割示意图', 440);
  setImg('math8a_gx_mid_25_q25',     'assets/exams/math8a-gx-mid-2025/q25.png',     '第25题图：等腰直角△AOB射线动点D（图1）与轴对称点Q、动垂线MN⊥BM交QA于N（图2）双联图', 560);
  setImg('math8a_gx_mid_25_q25_ans', 'assets/exams/math8a-gx-mid-2025/q25_ans.png', '第25题(3)官方参考辅助线图：过点N作NP⊥x轴于P、QN交BM于G构造一线三垂直全等', 255);

  // #392 jn-9-zhongkao-chem-2026 (14 PNGs)
  setImg('chem9_zk_26_q4',   'assets/exams/chem9-zk-2026/q4.png',   '第4题图：镁元素周期表信息格（12 Mg 镁 24.30）及镁原子结构示意图（+12，2 8 2）', 260);
  setImg('chem9_zk_26_q7_a', 'assets/exams/chem9-zk-2026/q7_a.png', '第7题选项A：高温煅烧CaCO₃固体中钙元素质量随时间变化图像（误画为先增后平）', 185);
  setImg('chem9_zk_26_q7_b', 'assets/exams/chem9-zk-2026/q7_b.png', '第7题选项B：常温下向pH=2的盐酸中加入NaOH溶液的pH变化图像', 210);
  setImg('chem9_zk_26_q7_c', 'assets/exams/chem9-zk-2026/q7_c.png', '第7题选项C：通电分解H₂O生成H₂与O₂气体体积（2:1）随消耗H₂O质量变化图像', 185);
  setImg('chem9_zk_26_q7_d', 'assets/exams/chem9-zk-2026/q7_d.png', '第7题选项D：常温下向KCl不饱和溶液中加入KCl固体溶液质量变化图像', 220);
  setImg('chem9_zk_26_q10',  'assets/exams/chem9-zk-2026/q10.png',  '第10题图：图1铁钉在稀盐酸、蒸馏水、氯化钠溶液中腐蚀数字化压强装置及图2压强—时间曲线①②③', 620);
  setImg('chem9_zk_26_q11',  'assets/exams/chem9-zk-2026/q11.png',  '第11题图：甲醇催化氧化生成甲醛与水的化学反应微观模拟示意图（甲乙丙丁及氢、氧、碳原子图例）', 660);
  setImg('chem9_zk_26_q13',  'assets/exams/chem9-zk-2026/q13.png',  '第13题图：煤直接化学链气化技术循环流程图（Fe₂O₃→Fe→Fe₃O₄→Fe₂O₃及过程Ⅰ、Ⅱ、Ⅲ）', 250);
  setImg('chem9_zk_26_q15',  'assets/exams/chem9-zk-2026/q15.png',  '第15题图：用含少量水蒸气的H₂测定Cu(OH)₂与CuO固体混合物组成的甲、乙、丙、丁串联实验装置图', 600);
  setImg('chem9_zk_26_q16',  'assets/exams/chem9-zk-2026/q16.png',  '第16题图：实验室常见六种仪器示意图（a.量筒、b.蒸发皿、c.分液漏斗、d.酒精灯、e.玻璃棒、f.集气瓶）', 660);
  setImg('chem9_zk_26_q17',  'assets/exams/chem9-zk-2026/q17.png',  '第17题图：（1）长征六号甲火箭“水母云”实景图与水蒸气凝华微观模拟示意图A、B、C；（3）稻壳制备单质硅工艺流程图', 660);
  setImg('chem9_zk_26_q18',  'assets/exams/chem9-zk-2026/q18.png',  '第18题图：（1）锌粒与稀硫酸制取并排水收集氢气装置；（2）测定草木灰样品中K₂CO₃质量分数的A～F串联实验装置', 660);
  setImg('chem9_zk_26_q19',  'assets/exams/chem9-zk-2026/q19.png',  '第19题图：化肥样品依次加Ba(NO₃)₂溶液过滤、滤液A加AgNO₃与稀硝酸、沉淀B加稀硝酸的实验探究流程图', 660);
  setImg('chem9_zk_26_q20',  'assets/exams/chem9-zk-2026/q20.png',  '第20题图：图1自产NaOH喷淋吸收塔脱碳制Na₂CO₃工艺流程图及图2 NaCl与NaClO的溶解度曲线（标t℃及30℃坐标点）', 680);

  // #393 jn-9-zhongkao-chem-2025 (16 PNGs)
  setImg('chem9_zk_25_q2_a', 'assets/exams/chem9-zk-2025/q2_a.png', '第2题选项A：稀释浓硫酸（错误将水倒入浓硫酸中）', 155);
  setImg('chem9_zk_25_q2_b', 'assets/exams/chem9-zk-2025/q2_b.png', '第2题选项B：点燃酒精灯（错误用燃着酒精灯引燃另一酒精灯）', 140);
  setImg('chem9_zk_25_q2_c', 'assets/exams/chem9-zk-2025/q2_c.png', '第2题选项C：检查气密性（导管浸水、手握试管口冒气泡）', 175);
  setImg('chem9_zk_25_q2_d', 'assets/exams/chem9-zk-2025/q2_d.png', '第2题选项D：过滤黄河水（缺少玻璃棒引流且漏斗尖嘴未靠杯壁）', 165);
  setImg('chem9_zk_25_q4',   'assets/exams/chem9-zk-2025/q4.png',   '第4题图：第二周期锂(Li)至氖(Ne)八种元素名称、符号与原子结构示意图', 660);
  setImg('chem9_zk_25_q6_a', 'assets/exams/chem9-zk-2025/q6_a.png', '第6题选项A：第1类橙黄底爆炸性物质标志', 130);
  setImg('chem9_zk_25_q6_b', 'assets/exams/chem9-zk-2025/q6_b.png', '第6题选项B：第4类红白底火焰易于自燃的物质标志', 130);
  setImg('chem9_zk_25_q6_c', 'assets/exams/chem9-zk-2025/q6_c.png', '第6题选项C：第6类白底骷髅毒性物质标志', 130);
  setImg('chem9_zk_25_q6_d', 'assets/exams/chem9-zk-2025/q6_d.png', '第6题选项D：第8类上白下黄腐蚀性物质标志', 130);
  setImg('chem9_zk_25_q10',  'assets/exams/chem9-zk-2025/q10.png',  '第10题图：石灰石与稀盐酸经粉碎机、反应釜、过滤器、蒸发池生产CaCl₂工业流程图', 400);
  setImg('chem9_zk_25_q11',  'assets/exams/chem9-zk-2025/q11.png',  '第11题图：CO₂与H₂O在一定条件下生成CH₂O₂与O₂的微观模拟示意图及原子图例', 480);
  setImg('chem9_zk_25_q14',  'assets/exams/chem9-zk-2025/q14.png',  '第14题图：KNO₃与NH₄Cl溶解度曲线（标有0℃、t₁℃交点、t₂℃及80g）', 255);
  setImg('chem9_zk_25_q17',  'assets/exams/chem9-zk-2025/q17.png',  '第17题图：朱雀二号遥二运载火箭、伯瑞替尼结构简式、液氢重型卡车及绿氨合成供能流程图四联图', 680);
  setImg('chem9_zk_25_q18',  'assets/exams/chem9-zk-2025/q18.png',  '第18题图：（一）铁系食品脱氧剂实景图与（二）KNO₃样品A、NaOH样品B实验探究流程图', 680);
  setImg('chem9_zk_25_q19',  'assets/exams/chem9-zk-2025/q19.png',  '第19题图：图1数字化压强制氧装置、图2不同用量MnO₂压强曲线、图3铂丝与安全管制氧装置及A–E五联CO还原Fe₃O₄测定装置', 680);
  setImg('chem9_zk_25_q20',  'assets/exams/chem9-zk-2025/q20.png',  '第20题图：（一）盐湖水经晒盐、沉镁、沉钙、沉锂制备Li₂CO₃工艺流程图及Li₂CO₃溶解度曲线', 660);

  // #394 jn-9-zhongkao-chem-2024 (20 PNGs)
  setImg('chem9_zk_24_q1_a',  'assets/exams/chem9-zk-2024/q1_a.png',  '第1题选项A全彩原图：火箭发射实景图', 145);
  setImg('chem9_zk_24_q1_b',  'assets/exams/chem9-zk-2024/q1_b.png',  '第1题选项B全彩原图：海水提镁盐湖实景图', 195);
  setImg('chem9_zk_24_q1_c',  'assets/exams/chem9-zk-2024/q1_c.png',  '第1题选项C全彩原图：干冰升华白雾实景图', 185);
  setImg('chem9_zk_24_q1_d',  'assets/exams/chem9-zk-2024/q1_d.png',  '第1题选项D全彩原图：生物呼吸作用实景图', 180);
  setImg('chem9_zk_24_q2',    'assets/exams/chem9-zk-2024/q2.png',    '第2题图：全国低碳日（National Low Carbon Day）全彩绿色主题徽标', 175);
  setImg('chem9_zk_24_q4',    'assets/exams/chem9-zk-2024/q4.png',    '第4题图：《中国居民膳食指南》全彩平衡膳食宝塔与每日活动6000步及各类食物推荐摄入量图', 360);
  setImg('chem9_zk_24_q6',    'assets/exams/chem9-zk-2024/q6.png',    '第6题图：氖（10 Ne 20.18）与钠（11 Na 22.99）元素周期表单元格及原子结构示意图', 560);
  setImg('chem9_zk_24_q8',    'assets/exams/chem9-zk-2024/q8.png',    '第8题图：电解水实验装置示意图（a管接电源正极、b管接电源负极）', 145);
  setImg('chem9_zk_24_q10_a', 'assets/exams/chem9-zk-2024/q10_a.png', '第10题选项A：燃烧蜡烛与水槽连接测定氧气含量实验装置图', 170);
  setImg('chem9_zk_24_q10_b', 'assets/exams/chem9-zk-2024/q10_b.png', '第10题选项B：NaOH溶液与CuSO₄溶液置于托盘天平探究质量守恒装置图', 185);
  setImg('chem9_zk_24_q10_c', 'assets/exams/chem9-zk-2024/q10_c.png', '第10题选项C：大烧杯罩住浓氨水烧杯a与滴有酚酞的蒸馏水烧杯b探究分子运动装置图', 175);
  setImg('chem9_zk_24_q10_d', 'assets/exams/chem9-zk-2024/q10_d.png', '第10题选项D：等量5%稀盐酸分别加入锌片和铜片比较金属活动性装置图', 150);
  setImg('chem9_zk_24_q11',   'assets/exams/chem9-zk-2024/q11.png',   '第11题图：向稀盐酸中滴入Ba(OH)₂溶液的pH—体积变化数字化曲线（标有a、b、c点及pH=7、V=15mL蓝虚线）', 250);
  setImg('chem9_zk_24_q12',   'assets/exams/chem9-zk-2024/q12.png',   '第12题图：甲（CO）与乙（H₂）在Fe/Co/Ni催化与250℃、101kPa下生成丙（CH₄）与丁（H₂O）微观模拟示意图及原子图例', 580);
  setImg('chem9_zk_24_q14',   'assets/exams/chem9-zk-2024/q14.png',   '第14题图：菱锌矿（含SiO₂、Fe₂O₃）经加过量稀硫酸、加过量锌粉模拟工业制备ZnSO₄流程图', 600);
  setImg('chem9_zk_24_q16',   'assets/exams/chem9-zk-2024/q16.png',   '第16题全彩三联图：（2）①光合作用林木实景、（2）②玻璃幕墙城市高楼实景、（3）天然气蓝色火焰实景', 600);
  setImg('chem9_zk_24_q17',   'assets/exams/chem9-zk-2024/q17.png',   '第17题三联图：（1）三星堆青铜大面具全彩实景、（3）铁粉加入Cu(NO₃)₂/Zn(NO₃)₂/AgNO₃混合液湿法冶金流程图、（4）h-BN与r-BN晶体结构对比图', 600);
  setImg('chem9_zk_24_q18',   'assets/exams/chem9-zk-2024/q18.png',   '第18题二联图：（1）A–F气体制备干燥收集与有机物CxHyOz燃烧测定仪器组；（2）简易供氧器（吸气面罩、瓶盖、导气管、甲瓶、乙瓶）结构示意图', 680);
  setImg('chem9_zk_24_q19',   'assets/exams/chem9-zk-2024/q19.png',   '第19题二联图：（1）无标签无色溶液试剂瓶与三种备选标签；（2）双固体样品A、B经NaOH微热、稀盐酸、Ba(NO₃)₂与稀硝酸推断流程图', 620);
  setImg('chem9_zk_24_q20',   'assets/exams/chem9-zk-2024/q20.png',   '第20题全彩三联图：（1）侯氏制碱法吸氨碳酸化热解流程图；（2）NaCl、NH₄Cl、NaHCO₃全彩蓝虚线溶解度曲线（t₁、t₂、t₃及12g）；（3）25g纯碱样品加水溶解滴加CaCl₂过滤得20g沉淀实验图', 640);

  // #395 jn-9-chem-b-lixia-ym1-2026 (18 PNGs)
  setImg('chem9b_lx_ym1_26_q1_a', 'assets/exams/chem9b-lx-ym1-2026/q1_a.png', '第1题选项A：研制环保电池示意图', 165);
  setImg('chem9b_lx_ym1_26_q1_b', 'assets/exams/chem9b-lx-ym1-2026/q1_b.png', '第1题选项B：推广可降解塑料示意图', 165);
  setImg('chem9b_lx_ym1_26_q1_c', 'assets/exams/chem9b-lx-ym1-2026/q1_c.png', '第1题选项C：滥用农药化肥示意图', 165);
  setImg('chem9b_lx_ym1_26_q1_d', 'assets/exams/chem9b-lx-ym1-2026/q1_d.png', '第1题选项D：加强尾气治理示意图', 165);
  setImg('chem9b_lx_ym1_26_q4',   'assets/exams/chem9b-lx-ym1-2026/q4.png',   '第4题图：氟原子结构示意图（+9，2 7）及元素周期表氧、氟、硫、氯信息格', 290);
  setImg('chem9b_lx_ym1_26_q8',   'assets/exams/chem9b-lx-ym1-2026/q8.png',   '第8题图：“液态阳光”绿色甲醇合成微观模拟示意图（甲+乙→丙+丁及氢、碳、氧原子图例）', 620);
  setImg('chem9b_lx_ym1_26_q9_a', 'assets/exams/chem9b-lx-ym1-2026/q9_a.png', '第9题选项A：大烧杯罩住浓氨水与酚酞溶液验证分子不断运动装置图', 155);
  setImg('chem9b_lx_ym1_26_q9_b', 'assets/exams/chem9b-lx-ym1-2026/q9_b.png', '第9题选项B：敞口锥形瓶内稀硫酸与锌粒在托盘天平上反应验证质量守恒定律装置图', 180);
  setImg('chem9b_lx_ym1_26_q9_c', 'assets/exams/chem9b-lx-ym1-2026/q9_c.png', '第9题选项C：光亮铁丝与光亮银丝分别插入硝酸铜溶液比较银、铜、铁金属活动性装置图', 190);
  setImg('chem9b_lx_ym1_26_q9_d', 'assets/exams/chem9b-lx-ym1-2026/q9_d.png', '第9题选项D：A煮沸蒸馏水、B植物油隔氧、C包有干燥剂棉花三试管探究铁生锈条件装置图', 190);
  setImg('chem9b_lx_ym1_26_q10',  'assets/exams/chem9b-lx-ym1-2026/q10.png',  '第10题图：图1稀盐酸与氢氧化钠反应数字传感器装置、图2温度—时间曲线（M点）及图3 pH—时间曲线（P、S、K点）', 660);
  setImg('chem9b_lx_ym1_26_q13',  'assets/exams/chem9b-lx-ym1-2026/q13.png',  '第13题图：木炭与氧化铜反应及产物CO₂、CO检验串联装置（A加热管、B澄清石灰水、C浓硫酸、D尾气点燃）', 390);
  setImg('chem9b_lx_ym1_26_q14',  'assets/exams/chem9b-lx-ym1-2026/q14.png',  '第14题图：ZnSO₄和CuSO₄混合溶液加金属镁得5g滤渣A与滤液B、再滴加100g稀硫酸得气体C与104.8g混合物D流程图', 600);
  setImg('chem9b_lx_ym1_26_q16',  'assets/exams/chem9b-lx-ym1-2026/q16.png',  '第16题图：化石燃料燃烧排放二氧化硫、氮氧化物形成酸雨环境污染原灰阶示意图', 320);
  setImg('chem9b_lx_ym1_26_q17',  'assets/exams/chem9b-lx-ym1-2026/q17.png',  '第17题图：（1）海洋氢氨醇一体化项目主要流程图与（2）NaCl和NH₄Cl溶解度曲线（t₁交点、t₂℃时NH₄Cl为50g）', 680);
  setImg('chem9b_lx_ym1_26_q18',  'assets/exams/chem9b-lx-ym1-2026/q18.png',  '第18题图：实验室气体制备净化收集A～H仪器图、（2）①检查装置气密性思维模型与图示、（2）②无明显现象反应思维模型', 680);
  setImg('chem9b_lx_ym1_26_q19',  'assets/exams/chem9b-lx-ym1-2026/q19.png',  '第19题图：（2）碳酸氢铵化肥品牌标签及（3）150g草木灰加100g稀硫酸得243.4g剩余物质图1与生成气体质量图2', 680);
  setImg('chem9b_lx_ym1_26_q20',  'assets/exams/chem9b-lx-ym1-2026/q20.png',  '第20题图：固体混合物A加适量稀硫酸、固体混合物B加适量氢氧化钠溶液及滤液D与E混合沉淀逻辑推断流程图', 640);

  // #396 jn-9-chem-b-shizhong-ym1-2026 (18 PNGs)
  setImg('chem9b_sz_ym1_26_q2_a', 'assets/exams/chem9b-sz-ym1-2026/q2_a.png', '第2题选项A：危险化学品爆炸品标志', 130);
  setImg('chem9b_sz_ym1_26_q2_b', 'assets/exams/chem9b-sz-ym1-2026/q2_b.png', '第2题选项B：危险化学品易燃物品标志', 130);
  setImg('chem9b_sz_ym1_26_q2_c', 'assets/exams/chem9b-sz-ym1-2026/q2_c.png', '第2题选项C：危险化学品有毒品标志（第6类）', 130);
  setImg('chem9b_sz_ym1_26_q2_d', 'assets/exams/chem9b-sz-ym1-2026/q2_d.png', '第2题选项D：危险化学品腐蚀品标志', 130);
  setImg('chem9b_sz_ym1_26_q4',   'assets/exams/chem9b-sz-ym1-2026/q4.png',   '第4题图：甲（+12，2 8）与乙（+20，2 8 x 2）两种微观粒子结构示意图', 260);
  setImg('chem9b_sz_ym1_26_q7',   'assets/exams/chem9b-sz-ym1-2026/q7.png',   '第7题图：KNO₃和KCl溶解度曲线图（t₁℃时KNO₃溶解度为30g，t₂℃为交点）', 240);
  setImg('chem9b_sz_ym1_26_q9_a', 'assets/exams/chem9b-sz-ym1-2026/q9_a.png', '第9题选项A：50mL H形管与80℃热水、红磷及白磷探究燃烧条件并测定氧气含量装置', 195);
  setImg('chem9b_sz_ym1_26_q9_b', 'assets/exams/chem9b-sz-ym1-2026/q9_b.png', '第9题选项B：火焰上方罩干燥烧杯鉴别CO和H₂气体', 165);
  setImg('chem9b_sz_ym1_26_q9_c', 'assets/exams/chem9b-sz-ym1-2026/q9_c.png', '第9题选项C：黄铜片与纯铜片相互刻画比较硬度', 180);
  setImg('chem9b_sz_ym1_26_q9_d', 'assets/exams/chem9b-sz-ym1-2026/q9_d.png', '第9题选项D：CO₂（H₂O）混合气体通过盛有NaOH固体的U形管', 185);
  setImg('chem9b_sz_ym1_26_q10',  'assets/exams/chem9b-sz-ym1-2026/q10.png',  '第10题图：工业上利用NaOH溶液经吸收器、分离器、反应器实现碳捕捉工艺流程图', 640);
  setImg('chem9b_sz_ym1_26_q13',  'assets/exams/chem9b-sz-ym1-2026/q13.png',  '第13题图：稀盐酸与Fe、Fe₂O₃、NaOH、Na₂CO₃相互反应（Ⅰ～Ⅳ）及转化（①～④）关系图', 360);
  setImg('chem9b_sz_ym1_26_q15',  'assets/exams/chem9b-sz-ym1-2026/q15.png',  '第15题图：向加BaCl₂反应后的混合液滴加20%NaOH溶液，沉淀质量（69.9g→m）与NaOH溶液质量（0、80、120g）关系曲线', 290);
  setImg('chem9b_sz_ym1_26_q16',  'assets/exams/chem9b-sz-ym1-2026/q16.png',  '第16题图：微项目实践四联图（图1自制冷敷袋、图2白醋小苏打简易灭火器、图3简易净水器、图4硫酸铜铁板金属蚀刻画）', 680);
  setImg('chem9b_sz_ym1_26_q17',  'assets/exams/chem9b-sz-ym1-2026/q17.png',  '第17题图：（1）航天飞行器与（5）太空课堂蓝色水球泡腾片实验插图及（4）再生生保系统H₂与CO₂催化反应微观模拟示意图', 640);
  setImg('chem9b_sz_ym1_26_q18',  'assets/exams/chem9b-sz-ym1-2026/q18.png',  '第18题图：实验室气体制备与有机物燃烧测定A～G装置图及探究羊肝块与土豆块催化H₂O₂分解气压传感器装置甲与曲线乙', 680);
  setImg('chem9b_sz_ym1_26_q19',  'assets/exams/chem9b-sz-ym1-2026/q19.png',  '第19题图：固体混合物A与固体混合物B经稀硫酸、Ba(OH)₂、澄清石灰水、NH₄NO₃与足量稀硝酸逐步探究推理流程图', 660);
  setImg('chem9b_sz_ym1_26_q20',  'assets/exams/chem9b-sz-ym1-2026/q20.png',  '第20题图：（1）模拟海水蒸馏装置a、b，（3）碳酸钠样品加11.1%CaCl₂溶液沉淀曲线及（2）粗盐水精制NaCl工艺流程图', 660);

  // #397 jn-9-chem-b-licheng-ym1-2026 (17 PNGs)
  setImg('chem9b_lc_ym1_26_q3_a', 'assets/exams/chem9b-lc-ym1-2026/q3_a.png', '第3题选项A：稀释浓硫酸（错误将水倒入浓硫酸中）', 155);
  setImg('chem9b_lc_ym1_26_q3_b', 'assets/exams/chem9b-lc-ym1-2026/q3_b.png', '第3题选项B：测定溶液的pH（错误用镊子夹pH试纸直接浸入烧杯待测液）', 145);
  setImg('chem9b_lc_ym1_26_q3_c', 'assets/exams/chem9b-lc-ym1-2026/q3_c.png', '第3题选项C：检查气密性（导管浸入水中、手握试管外壁观察导管口冒气泡）', 165);
  setImg('chem9b_lc_ym1_26_q3_d', 'assets/exams/chem9b-lc-ym1-2026/q3_d.png', '第3题选项D：过滤黄河水（错误直接倾倒、未用玻璃棒引流）', 115);
  setImg('chem9b_lc_ym1_26_q4',   'assets/exams/chem9b-lc-ym1-2026/q4.png',   '第4题图：碘元素周期表信息格（53 I 碘 126.9）及碘原子（+53，2 8 18 18 7）、氯原子（+17，2 8 7）结构示意图', 380);
  setImg('chem9b_lc_ym1_26_q8_a', 'assets/exams/chem9b-lc-ym1-2026/q8_a.png', '第8题选项A（图1）：1g氯化钠分别加入50℃ 5g水与20℃ 5g汽油两支试管（温度变量未控制）', 165);
  setImg('chem9b_lc_ym1_26_q8_b', 'assets/exams/chem9b-lc-ym1-2026/q8_b.png', '第8题选项B（图2）：经煮沸冷却蒸馏水密封与空气+干燥剂密封两支无锈铁钉试管（缺少水与氧气共存对照）', 180);
  setImg('chem9b_lc_ym1_26_q8_c', 'assets/exams/chem9b-lc-ym1-2026/q8_c.png', '第8题选项C（图3）：蜡烛燃烧测定空气中氧气含量装置', 155);
  setImg('chem9b_lc_ym1_26_q8_d', 'assets/exams/chem9b-lc-ym1-2026/q8_d.png', '第8题选项D（图4）：向盛有干燥石蕊纸片与润湿石蕊纸片的装置通入CO₂探究二氧化碳与水反应', 165);
  setImg('chem9b_lc_ym1_26_q9',   'assets/exams/chem9b-lc-ym1-2026/q9.png',   '第9题图：图1甲（45mL 20%NaOH溶液）与乙（45mL蒸馏水）气压传感器对比装置及图2压强—时间曲线1、曲线2', 540);
  setImg('chem9b_lc_ym1_26_q11',  'assets/exams/chem9b-lc-ym1-2026/q11.png',  '第11题图：CO与H₂在Fe、Co或Ni催化及250℃、101kPa下生成CH₄和H₂O的微观模拟示意图（含氢、氧、碳原子图例）', 580);
  setImg('chem9b_lc_ym1_26_q13',  'assets/exams/chem9b-lc-ym1-2026/q13.png',  '第13题图：ag锌粉和银粉混合物加入Fe(NO₃)₂溶液充分反应得无色溶液及过滤后滤渣加稀盐酸、滤液滴NaCl溶液流程图', 640);
  setImg('chem9b_lc_ym1_26_q14',  'assets/exams/chem9b-lc-ym1-2026/q14.png',  '第14题图：海水或卤水加石灰乳经操作A①、试剂B②、通电③提取金属镁的主要步骤流程图', 560);
  setImg('chem9b_lc_ym1_26_q17',  'assets/exams/chem9b-lc-ym1-2026/q17.png',  '第17题图：废铁屑制备羟基氧化铁（FeOOH）工艺流程图、FeOOH热分解温度转化序列（T₁/T₂/T₃℃）及76.6g样品热重曲线（平台71.2g）', 660);
  setImg('chem9b_lc_ym1_26_q18',  'assets/exams/chem9b-lc-ym1-2026/q18.png',  '第18题图：实验室气体制备与探究仪器A～F及数字化探究CO₂溶于水并与水反应的装置图1、浓度曲线图2、pH曲线图3', 680);
  setImg('chem9b_lc_ym1_26_q19',  'assets/exams/chem9b-lc-ym1-2026/q19.png',  '第19题图：侯氏制碱法主流程图（Ⅰ吸氨、Ⅱ碳酸化、Ⅲ过滤热解）、NaCl/NH₄Cl/NaHCO₃溶解度曲线（t₃℃时12g）及208.8g→200.0g溶液质量时间图', 660);
  setImg('chem9b_lc_ym1_26_q20',  'assets/exams/chem9b-lc-ym1-2026/q20.png',  '第20题图：（1）久置双吸剂除铁后加水测温过滤及滤液滴酚酞、滤渣加稀盐酸装置图；（2）固体混合物A双路加稀硫酸与NaOH溶液推断流程图', 680);

  // #398 jn-9-chem-b-huaiyin-ym1-2026 (21 PNGs)
  setImg('chem9b_hy_ym1_26_q3_a',  'assets/exams/chem9b-hy-ym1-2026/q3_a.png',  '第3题选项A：量取液体读数（视线水平但对准凹液面上沿）', 150);
  setImg('chem9b_hy_ym1_26_q3_b',  'assets/exams/chem9b-hy-ym1-2026/q3_b.png',  '第3题选项B：稀释浓硫酸（浓硫酸沿壁缓缓入水并不断搅拌）', 180);
  setImg('chem9b_hy_ym1_26_q3_c',  'assets/exams/chem9b-hy-ym1-2026/q3_c.png',  '第3题选项C：过滤天然水（未用玻璃棒引流）', 140);
  setImg('chem9b_hy_ym1_26_q3_d',  'assets/exams/chem9b-hy-ym1-2026/q3_d.png',  '第3题选项D：验满氧气（带火星木条伸入集气瓶内部）', 135);
  setImg('chem9b_hy_ym1_26_q6_a',  'assets/exams/chem9b-hy-ym1-2026/q6_a.png',  '第6题选项A：爆炸性物质危险化学品标识（第1类）', 140);
  setImg('chem9b_hy_ym1_26_q6_b',  'assets/exams/chem9b-hy-ym1-2026/q6_b.png',  '第6题选项B：易于自燃的物质危险化学品标识（第4类）', 140);
  setImg('chem9b_hy_ym1_26_q6_c',  'assets/exams/chem9b-hy-ym1-2026/q6_c.png',  '第6题选项C：毒性物质危险化学品标识（第6类）', 140);
  setImg('chem9b_hy_ym1_26_q6_d',  'assets/exams/chem9b-hy-ym1-2026/q6_d.png',  '第6题选项D：腐蚀性物质危险化学品标识（第8类）', 140);
  setImg('chem9b_hy_ym1_26_q7',    'assets/exams/chem9b-hy-ym1-2026/q7.png',    '第7题图：钠元素（11 Na）与氯元素（17 Cl）周期表信息格及原子结构示意图', 460);
  setImg('chem9b_hy_ym1_26_q8',    'assets/exams/chem9b-hy-ym1-2026/q8.png',    '第8题图：金刚石、石墨、C₆₀和碳纳米管四种碳单质化学结构示意图', 620);
  setImg('chem9b_hy_ym1_26_q10_a', 'assets/exams/chem9b-hy-ym1-2026/q10_a.png', '第10题选项A：向待测液滴加紫色石蕊溶液鉴别稀盐酸和稀硫酸', 130);
  setImg('chem9b_hy_ym1_26_q10_b', 'assets/exams/chem9b-hy-ym1-2026/q10_b.png', '第10题选项B：向等量5%稀盐酸中分别加入锌片与铜片比较金属活动性', 175);
  setImg('chem9b_hy_ym1_26_q10_c', 'assets/exams/chem9b-hy-ym1-2026/q10_c.png', '第10题选项C：某气体点燃上方罩冷而干燥烧杯证明某气体为H₂', 175);
  setImg('chem9b_hy_ym1_26_q10_d', 'assets/exams/chem9b-hy-ym1-2026/q10_d.png', '第10题选项D：点燃木炭测定空气中氧气含量装置示意图', 180);
  setImg('chem9b_hy_ym1_26_q12',   'assets/exams/chem9b-hy-ym1-2026/q12.png',   '第12题图：CO₂与H₂催化加热“组合转化”制备乙烯（C₂H₄）微观示意图及氢、碳、氧原子图例', 600);
  setImg('chem9b_hy_ym1_26_q14',   'assets/exams/chem9b-hy-ym1-2026/q14.png',   '第14题图：太阳能驱动铁的氧化物（Fe₃O₄/FeO）循环分解水制氢气流程图', 310);
  setImg('chem9b_hy_ym1_26_q16',   'assets/exams/chem9b-hy-ym1-2026/q16.png',   '第16题图：故宫博物院珍藏清代白玉十二月令组佩实物灰阶图', 230);
  setImg('chem9b_hy_ym1_26_q17',   'assets/exams/chem9b-hy-ym1-2026/q17.png',   '第17题图：2026年初人形机器人亮相北京天坛“武”展国术风华实景灰阶图', 260);
  setImg('chem9b_hy_ym1_26_q18',   'assets/exams/chem9b-hy-ym1-2026/q18.png',   '第18题双联图：（1）稀盐酸滴入NaOH溶液pH传感器装置及pH变化曲线；（2）溶液A、B探究实验推断流程图', 680);
  setImg('chem9b_hy_ym1_26_q19',   'assets/exams/chem9b-hy-ym1-2026/q19.png',   '第19题双联图：（1）图甲洗气瓶（a长管、b短管）；（2）有机物元素组成燃烧分析A～F串联装置图', 680);
  setImg('chem9b_hy_ym1_26_q20',   'assets/exams/chem9b-hy-ym1-2026/q20.png',   '第20题双联图：（2）NaCl与KCl溶解度曲线（36.2、40、t₁、t₂）；（4）100g MgCl₂溶液加10% NaOH溶液沉淀质量关系图（A=80g、B=120g）', 660);

  // #399 jn-9-chem-b-zhangqiu-ym1-2026 (16 PNGs)
  setImg('chem9b_zq_ym1_26_q2_a', 'assets/exams/chem9b-zq-ym1-2026/q2_a.png', '第2题选项A：称量氢氧化钠（托盘天平左盘纸片上直接放置NaOH）', 195);
  setImg('chem9b_zq_ym1_26_q2_b', 'assets/exams/chem9b-zq-ym1-2026/q2_b.png', '第2题选项B：给液体加热（酒精灯外焰加热、试管液面≤1/3、45°倾斜规范操作）', 180);
  setImg('chem9b_zq_ym1_26_q2_c', 'assets/exams/chem9b-zq-ym1-2026/q2_c.png', '第2题选项C：测定溶液pH（使用玻璃棒与湿润的pH试纸）', 195);
  setImg('chem9b_zq_ym1_26_q2_d', 'assets/exams/chem9b-zq-ym1-2026/q2_d.png', '第2题选项D：检验氧气是否集满（带火星木条伸入集气瓶内部）', 145);
  setImg('chem9b_zq_ym1_26_q4',   'assets/exams/chem9b-zq-ym1-2026/q4.png',   '第4题图：元素周期表部分信息格（16 S 硫 32.06、33 As 砷 74.92、Se 硒 78.96）及硫原子结构示意图（+16，2 8 6）', 360);
  setImg('chem9b_zq_ym1_26_q7_a', 'assets/exams/chem9b-zq-ym1-2026/q7_a.png', '第7题选项A：探究燃烧的条件（80℃热水、薄铜片上①白磷③红磷与水下②白磷）', 200);
  setImg('chem9b_zq_ym1_26_q7_b', 'assets/exams/chem9b-zq-ym1-2026/q7_b.png', '第7题选项B：探究温度对分子运动快慢的影响（50mL冷水与50mL热水各滴入一滴红墨水）', 195);
  setImg('chem9b_zq_ym1_26_q7_c', 'assets/exams/chem9b-zq-ym1-2026/q7_c.png', '第7题选项C：比较Zn和Fe的金属活动性强弱（0.5g锌粉+5mL10%盐酸对比0.5g铁粉+5mL5%盐酸）', 210);
  setImg('chem9b_zq_ym1_26_q7_d', 'assets/exams/chem9b-zq-ym1-2026/q7_d.png', '第7题选项D：探究铁生锈的条件（①空气+蒸馏水、②植物油+蒸馏水、③干燥空气三支试管铁钉对比）', 220);
  setImg('chem9b_zq_ym1_26_q10',  'assets/exams/chem9b-zq-ym1-2026/q10.png',  '第10题图：太阳能驱动ZnFe₂O₄与ZnO、Fe₃O₄循环分解水制取和贮存氢气新工艺流程框图', 310);
  setImg('chem9b_zq_ym1_26_q11',  'assets/exams/chem9b-zq-ym1-2026/q11.png',  '第11题图：CH₄与CO₂在催化剂作用下干气重整生成H₂和CO的微观反应示意图及氢、氧、碳原子图例', 520);
  setImg('chem9b_zq_ym1_26_q14',  'assets/exams/chem9b-zq-ym1-2026/q14.png',  '第14题图：硝酸钾与氯化铵的溶解度曲线图（标注a₁℃交点30g及a₂℃硝酸钾110g）', 255);
  setImg('chem9b_zq_ym1_26_q17',  'assets/exams/chem9b-zq-ym1-2026/q17.png',  '第17题图：（2）河水过滤操作示意图（未用玻璃棒引流）；（7）H₂S制备氢气模拟流程图（吸收室H₂SO₄、反应室I₂、产品室循环路线）', 680);
  setImg('chem9b_zq_ym1_26_q18',  'assets/exams/chem9b-zq-ym1-2026/q18.png',  '第18题图：实验室常见气体制备、净化、干燥、收集和性质检验六套装置（A浓硫酸、B固液常温、C加热玻璃管、D氢氧化钠溶液、E集气瓶、F饱和碳酸氢钠溶液）', 660);
  setImg('chem9b_zq_ym1_26_q19',  'assets/exams/chem9b-zq-ym1-2026/q19.png',  '第19题图：固体样品A与固体样品B依次加稀盐酸、NaOH溶液、AgNO₃与稀硝酸、稀硝酸的综合实验探究流程图（Ⅰ～Ⅴ及C～J）', 660);
  setImg('chem9b_zq_ym1_26_q20',  'assets/exams/chem9b-zq-ym1-2026/q20.png',  '第20题图：（1）粗盐提纯生产过程流程图（依次加过量BaCl₂、NaOH、Na₂CO₃及适量稀盐酸蒸发结晶）；（2）融雪剂沉淀质量与滴加Na₂CO₃溶液质量关系图（A(25,2.5)、B(50,a)、C(75,a)）', 680);

  // #400 jn-9-chem-b-changqing-ym1-2026 (11 PNGs)
  setImg('chem9b_cq_ym1_26_q5',  'assets/exams/chem9b-cq-ym1-2026/q5.png',  '第5题图：①Na⁺、②Cl⁻、③Cl、④Na、⑤Ca²⁺(2 8 x)五种粒子结构示意图及⑥氟元素周期表信息格（9 F 氟 19.00）', 620);
  setImg('chem9b_cq_ym1_26_q7',  'assets/exams/chem9b-cq-ym1-2026/q7.png',  '第7题图：CaCO₃、CaO、Ca(OH)₂“钙三角”转化关系示意图（①②③）', 250);
  setImg('chem9b_cq_ym1_26_q9',  'assets/exams/chem9b-cq-ym1-2026/q9.png',  '第9题图：卢瑟福用α粒子轰击金箔实验装置及α粒子散射原卷灰度示意图', 460);
  setImg('chem9b_cq_ym1_26_q10', 'assets/exams/chem9b-cq-ym1-2026/q10.png', '第10题图：稀硫酸与氢氧化钡溶液中和反应pH传感器装置及pH随V(X溶液)变化曲线（a、b、c、7、d）', 480);
  setImg('chem9b_cq_ym1_26_q11', 'assets/exams/chem9b-cq-ym1-2026/q11.png', '第11题图：固体催化剂LDH光照条件下人工固氮微观原理示意图（甲乙丙丁及氢、氧、氮原子图例）', 480);
  setImg('chem9b_cq_ym1_26_q14', 'assets/exams/chem9b-cq-ym1-2026/q14.png', '第14题图：图1 t₁℃时甲乙固体在①②试管溶解现象（①有剩余固体、②全溶）及图2溶解度曲线a、b', 460);
  setImg('chem9b_cq_ym1_26_q16', 'assets/exams/chem9b-cq-ym1-2026/q16.png', '第16题图：露置街头大理石雕塑受酸雨腐蚀前后实景对比图（1908年与1969年）', 280);
  setImg('chem9b_cq_ym1_26_q17', 'assets/exams/chem9b-cq-ym1-2026/q17.png', '第17题图：（1）河水自制净水器净化流程图；（2）电解水装置（左管a、右管b）、图1水电解微观过程A/B/C及图2不同电压产20mL氧气所需时间曲线', 680);
  setImg('chem9b_cq_ym1_26_q18', 'assets/exams/chem9b-cq-ym1-2026/q18.png', '第18题图：常见气体制备、净化干燥与探究部分仪器A～F（含B氧化铜和铜、C浓硫酸）', 660);
  setImg('chem9b_cq_ym1_26_q19', 'assets/exams/chem9b-cq-ym1-2026/q19.png', '第19题图：（1）向含稀盐酸废液逐滴加Na₂CO₃溶液的四幅变化图像A/B/C/D；（2）固体混合物A加NaOH溶液、稀硫酸及AgNO₃溶液探究流程图', 680);
  setImg('chem9b_cq_ym1_26_q20', 'assets/exams/chem9b-cq-ym1-2026/q20.png', '第20题图：（1）探究NaOH化学性质试管A（酚酞）、B（CO₂）；（3）加过量MgCl₂溶液沉淀法测定10g NaOH样品纯度流程图（得固体5.8g）', 660);

  // #401 jn-9-chem-b-tianqiao-ym1-2026 (13 PNGs)
  setImg('chem9b_tq_ym1_26_q4',   'assets/exams/chem9b-tq-ym1-2026/q4.png',   '第4题图：第二周期锂(Li)、铍(Be)、硼(B)、碳(C)、氮(N)、氧(O)、氟(F)七种元素名称、符号与原子结构示意图', 660);
  setImg('chem9b_tq_ym1_26_q6_a', 'assets/exams/chem9b-tq-ym1-2026/q6_a.png', '第6题选项A：危险化学品标志——爆炸品', 145);
  setImg('chem9b_tq_ym1_26_q6_b', 'assets/exams/chem9b-tq-ym1-2026/q6_b.png', '第6题选项B：危险化学品标志——自燃物品', 145);
  setImg('chem9b_tq_ym1_26_q6_c', 'assets/exams/chem9b-tq-ym1-2026/q6_c.png', '第6题选项C：危险化学品标志——腐蚀品', 145);
  setImg('chem9b_tq_ym1_26_q6_d', 'assets/exams/chem9b-tq-ym1-2026/q6_d.png', '第6题选项D：危险化学品标志——有毒品', 145);
  setImg('chem9b_tq_ym1_26_q10',  'assets/exams/chem9b-tq-ym1-2026/q10.png',  '第10题图：《天工开物》“炒钢法”铁矿石与煤经捣碎、熔炼得生铁再经潮泥灰搅拌得钢工艺流程图', 520);
  setImg('chem9b_tq_ym1_26_q11',  'assets/exams/chem9b-tq-ym1-2026/q11.png',  '第11题图：乙炔与氧气在一定条件下生成二氧化碳和水的化学反应微观模拟示意图（含氢、氧、碳原子图例）', 640);
  setImg('chem9b_tq_ym1_26_q14',  'assets/exams/chem9b-tq-ym1-2026/q14.png',  '第14题图：NH₄Cl、NaCl、NaHCO₃三种固体的溶解度曲线（标t₁、t₂、t₃及NaHCO₃在t₃℃时溶解度12g）', 300);
  setImg('chem9b_tq_ym1_26_q16',  'assets/exams/chem9b-tq-ym1-2026/q16.png',  '第16题图：揭秘暖宝宝任务一三颈烧瓶多传感器装置及湿度/氧浓/温度曲线ⅠⅡⅢ、任务二①②③④对比监测曲线及任务三市售与自制暖宝宝温度曲线', 680);
  setImg('chem9b_tq_ym1_26_q17',  'assets/exams/chem9b-tq-ym1-2026/q17.png',  '第17题图：济南莱芜氢燃料电池无人机相关天然气重整制氢（流程Ⅰ）、电解水制氢（流程Ⅱ）及燃料电池供电（流程Ⅲ）流程图', 480);
  setImg('chem9b_tq_ym1_26_q18',  'assets/exams/chem9b-tq-ym1-2026/q18.png',  '第18题图：图1实验室制气A～E装置与图2气密性a/b/c图、任务二水草鱼缸二氧化碳自动补给装置、任务三CO还原Fe₂O₃串联装置A～E及SDTQ热分析曲线图', 680);
  setImg('chem9b_tq_ym1_26_q19',  'assets/exams/chem9b-tq-ym1-2026/q19.png',  '第19题图：（1）CO₂软塑料瓶A/B对比实验示意图；（2）化肥样品A与固体样品B逐步加稀硫酸、Ba(OH)₂与足量稀硝酸逻辑推断流程图', 660);
  setImg('chem9b_tq_ym1_26_q20',  'assets/exams/chem9b-tq-ym1-2026/q20.png',  '第20题图：废渣经酸溶、过滤、转化、过滤、洗涤制备碳酸镁固体工艺流程图及MgCO₃样品滴加9.8%稀硫酸产生气体质量与酸质量关系曲线图（标A、B、C点）', 620);

  // #402 jn-9-chem-b-lixia-ym2-2026 (14 PNGs)
  setImg('chem9b_lx_ym2_26_q2_a', 'assets/exams/chem9b-lx-ym2-2026/q2_a.png', '第2题选项A：济南非遗项目——熬制阿胶', 145);
  setImg('chem9b_lx_ym2_26_q2_b', 'assets/exams/chem9b-lx-ym2-2026/q2_b.png', '第2题选项B：济南非遗项目——济南剪纸', 135);
  setImg('chem9b_lx_ym2_26_q2_c', 'assets/exams/chem9b-lx-ym2-2026/q2_c.png', '第2题选项C：济南非遗项目——烧制黑陶', 130);
  setImg('chem9b_lx_ym2_26_q2_d', 'assets/exams/chem9b-lx-ym2-2026/q2_d.png', '第2题选项D：济南非遗项目——酿造食醋', 135);
  setImg('chem9b_lx_ym2_26_q5',   'assets/exams/chem9b-lx-ym2-2026/q5.png',   '第5题图：元素周期表部分元素信息（6 C、7 N、8 O、14 Si、15 P、16 S）及对应原子结构示意图', 420);
  setImg('chem9b_lx_ym2_26_q8',   'assets/exams/chem9b-lx-ym2-2026/q8.png',   '第8题图：实验1海水蒸馏、实验2电解水、实验3探究燃烧条件、实验4 NaOH与NH₄NO₃溶解吸放热', 660);
  setImg('chem9b_lx_ym2_26_q9',   'assets/exams/chem9b-lx-ym2-2026/q9.png',   '第9题图：铜及其化合物性质实验探究对照表（实验①铜与黄铜刻画、②加稀硫酸、③Cu/Ag入FeCl₂溶液、④鸡蛋清加CuSO₄）', 660);
  setImg('chem9b_lx_ym2_26_q10',  'assets/exams/chem9b-lx-ym2-2026/q10.png',  '第10题图：四种制氧气方法关系示意图（甲过氧化氢、乙高锰酸钾、丙水、丁空气制氧气）', 225);
  setImg('chem9b_lx_ym2_26_q11',  'assets/exams/chem9b-lx-ym2-2026/q11.png',  '第11题图：乙炔与氧气反应生成二氧化碳和水的微观模拟示意图（甲、乙、丙、丁及氢、碳、氧原子图例）', 620);
  setImg('chem9b_lx_ym2_26_q16',  'assets/exams/chem9b-lx-ym2-2026/q16.png',  '第16题图：（2）①西汉青铜雁鱼灯实物图与剖面结构示意图；（2）③商代亚丑钺青铜礼器', 620);
  setImg('chem9b_lx_ym2_26_q17',  'assets/exams/chem9b-lx-ym2-2026/q17.png',  '第17题图：（2）石英砂经酸浸、过滤、还原制备高纯硅并回收铝、铁的工艺流程图', 660);
  setImg('chem9b_lx_ym2_26_q18',  'assets/exams/chem9b-lx-ym2-2026/q18.png',  '第18题图：（1）侯氏制碱法生产流程图；（2）NH₄Cl、NaCl、NaHCO₃溶解度曲线；（3）纯碱样品中Na₂CO₃质量分数测定流程', 680);
  setImg('chem9b_lx_ym2_26_q19',  'assets/exams/chem9b-lx-ym2-2026/q19.png',  '第19题图：（1）制CO₂装置A（m、n液面）；（2）改进装置B与压强—时间曲线图1；（3）水煤气成分探究C～J串联装置及⑤安全标识A～D', 680);
  setImg('chem9b_lx_ym2_26_q20',  'assets/exams/chem9b-lx-ym2-2026/q20.png',  '第20题图：（2）模拟胃酸溶液pH随时间变化曲线（碳酸氢钠、氢氧化铝）；（4）固体混合物A（步骤Ⅰ～Ⅳ）成分探究流程图', 680);

  // #403 jn-9-chem-b-shizhong-ym2-2026 (17 PNGs)
  setImg('chem9b_sz_ym2_26_q1_a',  'assets/exams/chem9b-sz-ym2-2026/q1_a.png',  '第1题选项A实景图：植物生长', 185);
  setImg('chem9b_sz_ym2_26_q1_b',  'assets/exams/chem9b-sz-ym2-2026/q1_b.png',  '第1题选项B实景图：火箭发射', 185);
  setImg('chem9b_sz_ym2_26_q1_c',  'assets/exams/chem9b-sz-ym2-2026/q1_c.png',  '第1题选项C实景图：海水提镁', 185);
  setImg('chem9b_sz_ym2_26_q1_d',  'assets/exams/chem9b-sz-ym2-2026/q1_d.png',  '第1题选项D实景图：干冰升华', 185);
  setImg('chem9b_sz_ym2_26_q6',    'assets/exams/chem9b-sz-ym2-2026/q6.png',    '第6题图：微粒结构示意图①（+11，2 8）、②（+8，2 6）及氯元素周期表信息格（17 Cl 氯 35.45）', 420);
  setImg('chem9b_sz_ym2_26_q8',    'assets/exams/chem9b-sz-ym2-2026/q8.png',    '第8题图：工业上用“双碱法”脱硫处理SO₂废气的循环过程示意图（过程Ⅰ与过程Ⅱ）', 370);
  setImg('chem9b_sz_ym2_26_q10',   'assets/exams/chem9b-sz-ym2-2026/q10.png',   '第10题图：三氟化氮（NF₃）蚀刻硅芯片反应微观模拟示意图（甲、乙、丙、丁及Si、N、F原子图例）', 560);
  setImg('chem9b_sz_ym2_26_q11_a', 'assets/exams/chem9b-sz-ym2-2026/q11_a.png', '第11题选项A：双氧水与二氧化锰敞口烧杯托盘天平装置图', 215);
  setImg('chem9b_sz_ym2_26_q11_b', 'assets/exams/chem9b-sz-ym2-2026/q11_b.png', '第11题选项B：干燥与湿润蓝色石蕊试纸通入CO₂对比实验图', 195);
  setImg('chem9b_sz_ym2_26_q11_c', 'assets/exams/chem9b-sz-ym2-2026/q11_c.png', '第11题选项C：10%硫酸与铁片、10%盐酸与镁片对比实验图', 215);
  setImg('chem9b_sz_ym2_26_q11_d', 'assets/exams/chem9b-sz-ym2-2026/q11_d.png', '第11题选项D：酒精灯灼烧鉴别羊毛纤维与涤纶实验图', 215);
  setImg('chem9b_sz_ym2_26_q13',   'assets/exams/chem9b-sz-ym2-2026/q13.png',   '第13题图：风暴瓶实景图及KNO₃、NH₄Cl溶解度曲线（标注t₁、t₂、t₃及30、38、50、80坐标）', 440);
  setImg('chem9b_sz_ym2_26_q14',   'assets/exams/chem9b-sz-ym2-2026/q14.png',   '第14题图：以石灰石和硝酸为原料生产硝酸钙晶体的工艺流程图（焙烧炉→制浆罐→反应器→过滤器→结晶池）', 560);
  setImg('chem9b_sz_ym2_26_q17',   'assets/exams/chem9b-sz-ym2-2026/q17.png',   '第17题图：图甲自制净水器A与B、图乙电解水装置（a、b管）、空气制水机主要过程图及氯化钠溶液选种示意图（A、B）', 680);
  setImg('chem9b_sz_ym2_26_q18',   'assets/exams/chem9b-sz-ym2-2026/q18.png',   '第18题图：（2）固体混合物A加NaOH溶液微热与加稀硫酸过滤双支路实验探究流程图', 680);
  setImg('chem9b_sz_ym2_26_q19',   'assets/exams/chem9b-sz-ym2-2026/q19.png',   '第19题图：金刚石与石墨结构图、碳及化合物转化关系图、企鹅酮结构与企鹅实景图及烧杯溶液质量与稀硫酸质量关系图像（A、B点）', 680);
  setImg('chem9b_sz_ym2_26_q20',   'assets/exams/chem9b-sz-ym2-2026/q20.png',   '第20题图：（2）锌粉与AgNO₃、Fe(NO₃)₂混合溶液反应探究流程图；（3）用含CO₂和水蒸气的CO测定CuO样品组成A～E串联实验装置图', 680);

  // #404 jn-9-chem-b-huaiyin-ym2-2026 (12 PNGs)
  setImg('chem9b_hy_ym2_26_q4',  'assets/exams/chem9b-hy-ym2-2026/q4.png',  '第4题图：铝元素（13 Al 铝 26.98，+13 2 8 3）与硅元素（14 Si 硅 28.08，+14 2 8 4）周期表信息格及原子结构示意图', 520);
  setImg('chem9b_hy_ym2_26_q7',  'assets/exams/chem9b-hy-ym2-2026/q7.png',  '第7题图：天然气氯化法生产二氯甲烷（CH₂Cl₂）的微观模拟示意图（甲、乙、丙、丁及碳、氯、氢原子图例）', 660);
  setImg('chem9b_hy_ym2_26_q8',  'assets/exams/chem9b-hy-ym2-2026/q8.png',  '第8题图：铜丝导热引燃红磷测定空气中氧气含量的U形刻度连通管实验装置示意图', 240);
  setImg('chem9b_hy_ym2_26_q10', 'assets/exams/chem9b-hy-ym2-2026/q10.png', '第10题图：甲为镁、锌金属片与稀盐酸反应数字化压强传感装置；乙为曲线①②压强—时间变化图像', 600);
  setImg('chem9b_hy_ym2_26_q11', 'assets/exams/chem9b-hy-ym2-2026/q11.png', '第11题图：CO₂资源化合成尿素[CO(NH₂)₂]的①②③转化循环流程图（含H₂O、O₂、H₂、N₂、NH₃、CO₂）', 360);
  setImg('chem9b_hy_ym2_26_q13', 'assets/exams/chem9b-hy-ym2-2026/q13.png', '第13题图：Mg(NO₃)₂和Cu(NO₃)₂混合溶液加入ag锌粉和铁粉过滤后滤渣质量大于ag的实验流程图', 660);
  setImg('chem9b_hy_ym2_26_q14', 'assets/exams/chem9b-hy-ym2-2026/q14.png', '第14题图：甲、乙两种固体物质的溶解度曲线（标明0、t₁、t₂、t₃温度刻度与10～50g溶解度刻度）', 320);
  setImg('chem9b_hy_ym2_26_q16', 'assets/exams/chem9b-hy-ym2-2026/q16.png', '第16题图：2026年4月第五届“天宫·画展——我心中的先锋榜样”太空主题插图', 220);
  setImg('chem9b_hy_ym2_26_q17', 'assets/exams/chem9b-hy-ym2-2026/q17.png', '第17题图：氢能源汽车“H₂”绿色交通创意插图', 320);
  setImg('chem9b_hy_ym2_26_q18', 'assets/exams/chem9b-hy-ym2-2026/q18.png', '第18题图：固体混合物A分两支路加稀硫酸（步骤Ⅰ）、加NaOH溶液微热（步骤Ⅱ）及汇合加AgNO₃溶液（步骤Ⅲ）探究流程图', 660);
  setImg('chem9b_hy_ym2_26_q19', 'assets/exams/chem9b-hy-ym2-2026/q19.png', '第19题图：上方为实验室气体制备、净化、干燥、收集及赤铁矿石还原装置A～G；下方为自制二氧化碳型蚊虫诱捕器甲瓶、乙瓶（含a、b、c管口）示意图', 660);
  setImg('chem9b_hy_ym2_26_q20', 'assets/exams/chem9b-hy-ym2-2026/q20.png', '第20题图：上方为侯氏制碱法生产原理示意图（含CO₂与H₂O循环箭线）；下方为电子秤测定15g纯碱样品纯度装置（反应前315.0g→反应后410.6g）', 660);

  // #405 jn-9-chem-b-tianqiao-ym2-2026 (10 PNGs)
  setImg('chem9b_tq_ym2_26_q4',  'assets/exams/chem9b-tq-ym2-2026/q4.png',  '第4题图：铝(Al)、砷(As)、镓(Ga)原子结构示意图及镓元素在元素周期表中的信息格（31 Ga 镓 69.72）', 640);
  setImg('chem9b_tq_ym2_26_q10', 'assets/exams/chem9b-tq-ym2-2026/q10.png', '第10题图：蒸馏法（①②③）和膜法（加压、淡化膜、淡水、海水）淡化海水的模拟实验装置', 560);
  setImg('chem9b_tq_ym2_26_q11', 'assets/exams/chem9b-tq-ym2-2026/q11.png', '第11题图：丙烷在氧气中完全燃烧的微观模拟示意图（甲+5乙—点燃→3丙+x丁及氢、氧、碳原子图例）', 660);
  setImg('chem9b_tq_ym2_26_q13', 'assets/exams/chem9b-tq-ym2-2026/q13.png', '第13题图：T₁℃时甲、乙两支盛水试管溶解情况（甲底有未溶固体、乙全溶）及KNO₃、NaNO₃溶解度曲线', 520);
  setImg('chem9b_tq_ym2_26_q14', 'assets/exams/chem9b-tq-ym2-2026/q14.png', '第14题图：Cu(NO₃)₂与AgNO₃混合溶液依次加6.5g锌粉过滤得滤渣A/滤液B、再滴加适量7.3%稀盐酸过滤得滤渣C/滤液D流程图', 660);
  setImg('chem9b_tq_ym2_26_q16', 'assets/exams/chem9b-tq-ym2-2026/q16.png', '第16题图2：铜锡合金的熔点（曲线a）和硬度（曲线b）随锡含量变化关系双纵轴曲线图', 340);
  setImg('chem9b_tq_ym2_26_q17', 'assets/exams/chem9b-tq-ym2-2026/q17.png', '第17题图：“零碳园区”利用氨吸室吸收工业废气中CO₂、60℃解吸分离并在合成室与H₂反应生产甲醇工艺流程图', 660);
  setImg('chem9b_tq_ym2_26_q18', 'assets/exams/chem9b-tq-ym2-2026/q18.png', '第18题图：固体混合物A（加适量稀盐酸得0.9g气体C/无色溶液D，气体C通石灰水得2g白色固体G）与固体混合物B（加适量Ba(OH)₂得无色溶液E/白色沉淀F）汇合推断流程图', 680);
  setImg('chem9b_tq_ym2_26_q19', 'assets/exams/chem9b-tq-ym2-2026/q19.png', '第19题图：工业锌浸出液水热法制备纳米氧化锌主要流程示意图（左）及加锌粉除铜率、除镉率随锌粉相对用量变化曲线（右）', 700);
  setImg('chem9b_tq_ym2_26_q20', 'assets/exams/chem9b-tq-ym2-2026/q20.png', '第20题图：图一探究氯酸钾分解数字化实验装置（含铁架台旋钮A、B、C局部放大图及高温/氧气传感器）与图二不同配比（2:1、5:1、无催化剂）氧气浓度随温度变化曲线', 680);

  // #406 jn-9-chem-b-licheng-ym2-2026 (14 PNGs)
  setImg('chem9b_lc_ym2_26_q1_a', 'assets/exams/chem9b-lc-ym2-2026/q1_a.png', '第1题选项A图：葡萄酿酒全彩实景图（红酒瓶、高脚杯与紫红青葡萄）', 135);
  setImg('chem9b_lc_ym2_26_q1_b', 'assets/exams/chem9b-lc-ym2-2026/q1_b.png', '第1题选项B图：电池供电全彩实景图（两节干电池）', 130);
  setImg('chem9b_lc_ym2_26_q1_c', 'assets/exams/chem9b-lc-ym2-2026/q1_c.png', '第1题选项C图：干冰升华全彩实景图（固态二氧化碳块升华产生白色雾气）', 175);
  setImg('chem9b_lc_ym2_26_q1_d', 'assets/exams/chem9b-lc-ym2-2026/q1_d.png', '第1题选项D图：天然气燃烧全彩实景图（燃气灶蓝色火焰）', 155);
  setImg('chem9b_lc_ym2_26_q5',   'assets/exams/chem9b-lc-ym2-2026/q5.png',   '第5题图：四种微观粒子结构示意图①(+8 2 6)、②(+11 2 8)、③(+11 2 8 1)、④(+18 2 8 8)', 480);
  setImg('chem9b_lc_ym2_26_q8',   'assets/exams/chem9b-lc-ym2-2026/q8.png',   '第8题图：改进电解水实验装置（灯泡、开关、温度计、石墨电极、饱和Ca(OH)₂溶液）', 230);
  setImg('chem9b_lc_ym2_26_q10',  'assets/exams/chem9b-lc-ym2-2026/q10.png',  '第10题图：图1为含O₂浓度传感器、滴管水、蜡烛、白磷铝盒与生石灰的燃烧装置；图2为O₂浓度随时间变化曲线（标注0与t₁）', 560);
  setImg('chem9b_lc_ym2_26_q11',  'assets/exams/chem9b-lc-ym2-2026/q11.png',  '第11题图：甲烷与氧气催化合成甲醇的微观模拟示意图（x甲+乙—催化剂→2丙及氢、氧、碳原子图例）', 500);
  setImg('chem9b_lc_ym2_26_q15',  'assets/exams/chem9b-lc-ym2-2026/q15.png',  '第15题图：“天气瓶”常用物质KNO₃和NH₄Cl的溶解度曲线（标注80、0、t₁、t₂）', 260);
  setImg('chem9b_lc_ym2_26_q16',  'assets/exams/chem9b-lc-ym2-2026/q16.png',  '第16题图：2026年春晚多台国产机器人协同表演武术场景插图', 430);
  setImg('chem9b_lc_ym2_26_q17',  'assets/exams/chem9b-lc-ym2-2026/q17.png',  '第17题图：上方为烟气CO₂捕捉室—颗粒反应室—煅烧炉碳捕集转化流程图；下方为图1甲醇合成微观示意图与图2反应a、反应b循环转化图', 640);
  setImg('chem9b_lc_ym2_26_q18',  'assets/exams/chem9b-lc-ym2-2026/q18.png',  '第18题图：实验室常见气体制备、净化、收集与探究仪器A～G（含浓硫酸、氢氧化钠溶液洗气瓶及碱石灰干燥管）', 660);
  setImg('chem9b_lc_ym2_26_q19',  'assets/exams/chem9b-lc-ym2-2026/q19.png',  '第19题图：固体混合物A与B经步骤Ⅰ～Ⅴ双线实验探究流程图（气体C、溶液D/E、沉淀F、无色溶液G、白色沉淀H、蓝色溶液I、白色沉淀J）', 660);
  setImg('chem9b_lc_ym2_26_q20',  'assets/exams/chem9b-lc-ym2-2026/q20.png',  '第20题图：浓缩盐湖卤水经除杂1、除杂2、过滤、调pH、操作1、沉锂制备Li₂CO₃的工业工艺流程图', 640);

  // #407 jn-9-chem-b-gaoxin-ym2-2026 (16 PNGs)
  setImg('chem9b_gx_ym2_26_q2_a', 'assets/exams/chem9b-gx-ym2-2026/q2_a.png', '第2题选项A：生活垃圾分类标志——可回收物', 120);
  setImg('chem9b_gx_ym2_26_q2_b', 'assets/exams/chem9b-gx-ym2-2026/q2_b.png', '第2题选项B：生活垃圾分类标志——厨余垃圾', 110);
  setImg('chem9b_gx_ym2_26_q2_c', 'assets/exams/chem9b-gx-ym2-2026/q2_c.png', '第2题选项C：生活垃圾分类标志——其它垃圾', 115);
  setImg('chem9b_gx_ym2_26_q2_d', 'assets/exams/chem9b-gx-ym2-2026/q2_d.png', '第2题选项D：生活垃圾分类标志——有害垃圾', 120);
  setImg('chem9b_gx_ym2_26_q6',   'assets/exams/chem9b-gx-ym2-2026/q6.png',   '第6题图：锡元素周期表信息单元格（50 Sn 锡 118.7）', 170);
  setImg('chem9b_gx_ym2_26_q7',   'assets/exams/chem9b-gx-ym2-2026/q7.png',   '第7题图：氧化铌电催化氮气还原合成氨微观示意图及氮、氧、氢原子图例', 580);
  setImg('chem9b_gx_ym2_26_q8',   'assets/exams/chem9b-gx-ym2-2026/q8.png',   '第8题图：实验①碳粉测氧、②黄铜纯铜刻画、③铁片稀盐酸敞口天平、④未液封长颈漏斗与注射器四联图', 660);
  setImg('chem9b_gx_ym2_26_q9',   'assets/exams/chem9b-gx-ym2-2026/q9.png',   '第9题图：含钙物质 CaO、CaCl₂、Ca(OH)₂、CaCO₃ 七条转化关系箭头图（①～⑦）', 290);
  setImg('chem9b_gx_ym2_26_q10',  'assets/exams/chem9b-gx-ym2-2026/q10.png',  '第10题图：图1为CO₂与CH₄经氧化室、还原室、混合室循环制备合成气流程图；图2为氧化室气体X、Y、CH₄体积分数随温度变化曲线', 620);
  setImg('chem9b_gx_ym2_26_q12',  'assets/exams/chem9b-gx-ym2-2026/q12.png',  '第12题图：图1为暖宝宝测定空气中氧气含量250mL玻璃瓶与量筒装置；图2为压强、温度X和氧气浓度Y随时间变化三曲线', 640);
  setImg('chem9b_gx_ym2_26_q13',  'assets/exams/chem9b-gx-ym2-2026/q13.png',  '第13题图：图1为Na₂SO₄与NaCl溶解度曲线（标20℃/36.0g、40℃/48.8g）；图2为“垦畦浇晒”产盐法过箩得晶体1与晒制得晶体2流程图', 660);
  setImg('chem9b_gx_ym2_26_q16',  'assets/exams/chem9b-gx-ym2-2026/q16.png',  '第16题图：“大象牙膏”实验原理示意图（洗洁精、碘化钾与过氧化氢溶液混合喷涌）', 280);
  setImg('chem9b_gx_ym2_26_q17',  'assets/exams/chem9b-gx-ym2-2026/q17.png',  '第17题图：Ⅰ(1)水、氯化钠、氧气、金刚石微观模型，Ⅰ(2)A/B分子球棍模型及H/C/O图例，Ⅱ(1)空气质量指数AQI=39检测结果，Ⅱ(2)图1自制供氧器与图2 NaO₂/KO₂生氧速度曲线', 680);
  setImg('chem9b_gx_ym2_26_q18',  'assets/exams/chem9b-gx-ym2-2026/q18.png',  '第18题图：（1）气体制备、净化、干燥、收集仪器A～F；（2）草酸亚铁晶体受热分解产物探究串联装置A～G', 680);
  setImg('chem9b_gx_ym2_26_q19',  'assets/exams/chem9b-gx-ym2-2026/q19.png',  '第19题图：固体混合物A分双支路加过量稀盐酸、过量Ba(OH)₂溶液及混合过滤逻辑推断流程图（步骤①②③，产物B～H）', 660);
  setImg('chem9b_gx_ym2_26_q20',  'assets/exams/chem9b-gx-ym2-2026/q20.png',  '第20题图：Ⅰ工业废镍材料回收金属镍工艺流程图；Ⅱ(1)蒸馏法淡化海水装置；Ⅱ(2)30g MgCl₂溶液滴加0.1% Ca(OH)₂溶液总质量变化曲线（标A、B及740）', 680);

  // #408 jn-9-chem-b-zhangqiu-ym2-2026 (16 PNGs)
  setImg('chem9b_zq_ym2_26_q4_a',  'assets/exams/chem9b-zq-ym2-2026/q4_a.png',  '第4题选项A：称量土样（用手直接拿取砝码，托盘天平称量示意图）', 165);
  setImg('chem9b_zq_ym2_26_q4_b',  'assets/exams/chem9b-zq-ym2-2026/q4_b.png',  '第4题选项B：量取蒸馏水（视线仰视量筒刻度示意图）', 160);
  setImg('chem9b_zq_ym2_26_q4_c',  'assets/exams/chem9b-zq-ym2-2026/q4_c.png',  '第4题选项C：溶解土样（在量筒中用玻璃棒搅拌溶解示意图）', 145);
  setImg('chem9b_zq_ym2_26_q4_d',  'assets/exams/chem9b-zq-ym2-2026/q4_d.png',  '第4题选项D：测酸碱度（玻璃片上放干燥pH试纸，用蘸取待测液的玻璃棒点滴示意图）', 195);
  setImg('chem9b_zq_ym2_26_q6',    'assets/exams/chem9b-zq-ym2-2026/q6.png',    '第6题图：元素周期表中钐元素（62 Sm 钐 150.4）信息格及钐原子结构示意图（+62，2 8 18 24 8 x）', 420);
  setImg('chem9b_zq_ym2_26_q8',    'assets/exams/chem9b-zq-ym2-2026/q8.png',    '第8题图：CO₂与H₂在纳米纤维作用下转化为甲醇（丙）和丁的微观示意图及氢、氧、碳原子图例', 620);
  setImg('chem9b_zq_ym2_26_q10',   'assets/exams/chem9b-zq-ym2-2026/q10.png',   '第10题图：二氧化碳传感器与湿度传感器检测无水乙醇燃烧产物的密闭装置及CO₂浓度/ppm、相对湿度随时间变化曲线', 660);
  setImg('chem9b_zq_ym2_26_q11_a', 'assets/exams/chem9b-zq-ym2-2026/q11_a.png', '第11题选项A：氯化钠分别加入等量水与等量汽油中——探究同状态等质量的物质在不同溶剂中的溶解性', 175);
  setImg('chem9b_zq_ym2_26_q11_b', 'assets/exams/chem9b-zq-ym2-2026/q11_b.png', '第11题选项B：50mL热水与50mL冷水中各加一粒相同大小品红颗粒——探究温度对分子运动速率的影响', 165);
  setImg('chem9b_zq_ym2_26_q11_c', 'assets/exams/chem9b-zq-ym2-2026/q11_c.png', '第11题选项C：煮沸蒸馏水+植物油+铁钉与干燥氧气+铁钉对比——探究铁生锈的条件', 205);
  setImg('chem9b_zq_ym2_26_q11_d', 'assets/exams/chem9b-zq-ym2-2026/q11_d.png', '第11题选项D：0.5g铁粉与0.5g锌粉分别加5mL10%盐酸——比较Fe和Zn的金属活动性强弱', 180);
  setImg('chem9b_zq_ym2_26_q12',   'assets/exams/chem9b-zq-ym2-2026/q12.png',   '第12题图：类叶绿素扁平结构串联催化体系（太阳光、催化剂1反应1分解水、催化剂2反应2联CO₂制乙烯C₂H₄）', 600);
  setImg('chem9b_zq_ym2_26_q17',   'assets/exams/chem9b-zq-ym2-2026/q17.png',   '第17题图：（1）石英砂制高纯硅Ⅰ/Ⅱ/Ⅲ工艺流程图；（3）Na₂CO₃与NaCl溶解度曲线（交点P在t₁℃、t₂℃时Na₂CO₃为40g）及小试管烧杯加固体X装置图', 620);
  setImg('chem9b_zq_ym2_26_q18',   'assets/exams/chem9b-zq-ym2-2026/q18.png',   '第18题图：（1）实验室制备并验证CO₂性质装置A～F；（4）品牌制氧机图1与自制简易供氧器图2（a瓶、b瓶）；（5）（6）CO还原氧化铜样品测定装置A～D', 680);
  setImg('chem9b_zq_ym2_26_q19',   'assets/exams/chem9b-zq-ym2-2026/q19.png',   '第19题图：固体样品A分别加适量NaOH溶液（Ⅰ）和适量稀硫酸（Ⅱ）过滤后再加适量AgNO₃溶液（Ⅲ）推断流程图', 660);
  setImg('chem9b_zq_ym2_26_q20',   'assets/exams/chem9b-zq-ym2-2026/q20.png',   '第20题图：氧化铜与稀硫酸剩余废液分步加NaOH溶液步骤a/b/c实验流程图（图一）及滤渣中滴入10%稀盐酸难溶物质质量变化曲线（A点73g、B点146g）', 660);

  // #409 jn-9-chem-b-changqing-ym2-2026 (19 PNGs)
  setImg('chem9b_cq_ym2_26_q3_a', 'assets/exams/chem9b-cq-ym2-2026/q3_a.png', '第3题选项A图：倾倒液体实验操作示意图', 155);
  setImg('chem9b_cq_ym2_26_q3_b', 'assets/exams/chem9b-cq-ym2-2026/q3_b.png', '第3题选项B图：铁丝在氧气中燃烧实验操作示意图', 180);
  setImg('chem9b_cq_ym2_26_q3_c', 'assets/exams/chem9b-cq-ym2-2026/q3_c.png', '第3题选项C图：测定溶液pH实验操作示意图（镊子夹pH试纸直接浸入烧杯）', 165);
  setImg('chem9b_cq_ym2_26_q3_d', 'assets/exams/chem9b-cq-ym2-2026/q3_d.png', '第3题选项D图：称量NaOH固体实验操作示意图（放在纸片上称量）', 180);
  setImg('chem9b_cq_ym2_26_q4',   'assets/exams/chem9b-cq-ym2-2026/q4.png',   '第4题图：左侧为元素周期表片段（甲、7 N 氮 14.01、乙、丙、10 Ne 氖 20.18）；右侧为选项C粒子结构示意图（+8，核外2、8）', 480);
  setImg('chem9b_cq_ym2_26_q7_a', 'assets/exams/chem9b-cq-ym2-2026/q7_a.png', '第7题选项A图：除去粗盐中的泥沙（溶解→过滤→蒸发结晶）', 195);
  setImg('chem9b_cq_ym2_26_q7_b', 'assets/exams/chem9b-cq-ym2-2026/q7_b.png', '第7题选项B图：验证稀盐酸与氢氧化钠发生反应（酚酞溶液+NaOH溶液后滴稀盐酸）', 220);
  setImg('chem9b_cq_ym2_26_q7_c', 'assets/exams/chem9b-cq-ym2-2026/q7_c.png', '第7题选项C图：测定空气中氧气的含量（太阳光凸透镜聚焦引燃白磷）', 200);
  setImg('chem9b_cq_ym2_26_q7_d', 'assets/exams/chem9b-cq-ym2-2026/q7_d.png', '第7题选项D图：探究铁生锈与氧气、水都有关（左侧氧气+水+铁钉，中间U形管植物油与红墨水，右侧干燥氧气+铁钉）', 215);
  setImg('chem9b_cq_ym2_26_q9',   'assets/exams/chem9b-cq-ym2-2026/q9.png',   '第9题图：工业上用氨气制取尿素CO(NH₂)₂的微观示意图（甲、乙、丙、丁与氢、氧、氮、碳原子图例）', 540);
  setImg('chem9b_cq_ym2_26_q10',  'assets/exams/chem9b-cq-ym2-2026/q10.png',  '第10题图：《天工开物》明代净水池模拟池示意图（甲池小砂石、乙池木炭包、丙池）', 320);
  setImg('chem9b_cq_ym2_26_q11',  'assets/exams/chem9b-cq-ym2-2026/q11.png',  '第11题图：化学反应变化坐标图像①②③④（溶解温度、高锰酸钾加热固体质量、密闭燃烧总质量、有无MnO₂制氧气）', 660);
  setImg('chem9b_cq_ym2_26_q13',  'assets/exams/chem9b-cq-ym2-2026/q13.png',  '第13题图：废旧手机电路板粉末回收铜工艺流程图（步骤①②③④及滤液1~4、滤渣1~3）', 660);
  setImg('chem9b_cq_ym2_26_q14',  'assets/exams/chem9b-cq-ym2-2026/q14.png',  '第14题图：KNO₃与NH₄Cl溶解度曲线图（标明t₁交点与t₂处KNO₃溶解度80g）', 240);
  setImg('chem9b_cq_ym2_26_q16',  'assets/exams/chem9b-cq-ym2-2026/q16.png',  '第16题图：某学生早餐后15分钟内口腔中pH随时间变化曲线图', 260);
  setImg('chem9b_cq_ym2_26_q17',  'assets/exams/chem9b-cq-ym2-2026/q17.png',  '第17题图：航母防火安全标志图标a（禁止燃放鞭炮）、b（禁止放易燃物）、c（禁止烟火）', 360);
  setImg('chem9b_cq_ym2_26_q18',  'assets/exams/chem9b-cq-ym2-2026/q18.png',  '第18题图：实验室气体制备、净化、干燥、收集与性质检验部分仪器A~F示意图', 640);
  setImg('chem9b_cq_ym2_26_q19',  'assets/exams/chem9b-cq-ym2-2026/q19.png',  '第19题图：上方为竹麻古法造纸工艺流程图；下方为不纯Na₂CO₃固体样品杂质成分推断实验流程图', 660);
  setImg('chem9b_cq_ym2_26_q20',  'assets/exams/chem9b-cq-ym2-2026/q20.png',  '第20题图：上方为盐湖卤水提镁制碳酸锂转化流程图1与NaCl/LiCl溶解度曲线图2；下方为实验室模拟海水制镁实验流程图（25g样品+60g水+100g氢氧化钠溶液→173.4g滤液）', 660);

  // #412 jn-9-cn-b-gangcheng-ym2-2026 (1 PNGs)
  setImg('cn9b_gc_ym2_26_mat1_chart', 'assets/exams/cn9b-gc-ym2-2026/mat1_chart.png', '材料一配图：不同年龄段的内卷感知与幸福感知折线统计图（评选得分满分100分，13-28岁/29-44岁/45-60岁/61-79岁；整体幸福感64.6/69.2/73.6/73.6、心里韧性54.3/61.1/63.2/63.9、内卷感知55.5/52.2/52.6/51.7）', 460);

  // #414 jn-9-cn-b-jiyang-ym2-2026 (2 PNGs)
  setImg('cn9b_jy_ym2_26_q4_comic', 'assets/exams/cn9b-jy-ym2-2026/q4_comic.png', '第4题原卷配图：双格漫画——左格学生手捧标有“人工智能AI”的手机感叹“一键生成，完美答案”；右格老师站在桌旁说“你作业完成得很好，来讲讲思路吧”，学生面对空白练习本挠头犯难', 480);
  setImg('cn9b_jy_ym2_26_m2_hh200', 'assets/exams/cn9b-jy-ym2-2026/m2_hh200.png', '四（一）材料二原卷配图：我国自主研制的HH-200大型商用无人运输系统首飞飞行实景灰阶图', 280);

  // #415 jn-9-cn-b-shanghe-ym1-2026 (1 PNGs)
  setImg('cn9b_sh_ym1_26_q4_liqingzhao', 'assets/exams/cn9b-sh-ym1-2026/q4_liqingzhao.png', '第4题图：高达12米的李清照“荷间醉梦”主题花灯水上倒影原卷配图', 360);

  // #416 jn-9-cn-b-pingyin-ym1-2026 (1 PNGs)
  setImg('cn9b_py_ym1_26_q5_logo', 'assets/exams/cn9b-py-ym1-2026/q5_logo.png', '第5题原卷配图：“书籍点亮人生”主题活动宣传标志（毛笔书写的三个“人”字形似打开的书构成“众”字，左侧点缀繁体“書”字印章）', 320);

  // #417 jn-9-cn-b-shanghe-ym2-2026 (1 PNGs)
  setImg('cn9b_sh_ym2_26_q19_hail', 'assets/exams/cn9b-sh-ym2-2026/q19_hail.png', '第19题图：冰雹在积雨云中的生长机制示意图（低层暖湿空气积聚、冷空气触发、剧烈上升气流、0℃冻结层与-20℃/-40℃高空反复上下翻滚形成直径5cm巨大冰雹坠落嵩明受灾区域）', 620);

  // #418 jn-9-cn-b-jiyang-ym1-2026 (2 PNGs)
  setImg('cn9b_jy_ym1_26_q5_comic', 'assets/exams/cn9b-jy-ym1-2026/q5_comic.png', '第5题原卷配图：漫画《清明“新”俗》——墓地里爷爷面带悲伤正在焚烧纸钱祭祖，孙子表情严肃手捧鲜花对爷爷说“爷爷，用鲜花更好！”', 360);
  setImg('cn9b_jy_ym1_26_m2_qianxuesen', 'assets/exams/cn9b-jy-ym1-2026/m2_qianxuesen.png', '四（一）材料二原卷配图：《钱学森弹道示意图》——展示地球弧面、大气层虚线边界、点火、关机点、“助推—滑翔”实线弹道与攻击点', 520);

  // #420 jn-9-zhongkao-eng-2024 (5 PNGs)
  setImg('eng9_zk_24_q56', 'assets/exams/eng9-zk-2024/q56.png', '第56题情境运用配图：透过窗格望向窗外高楼大厦', 240);
  setImg('eng9_zk_24_q57', 'assets/exams/eng9-zk-2024/q57.png', '第57题情境运用配图：女孩在美术教室画架前作画', 240);
  setImg('eng9_zk_24_q58', 'assets/exams/eng9-zk-2024/q58.png', '第58题情境运用配图：英文杂志封面（We Love English）及标注“英语杂志”', 290);
  setImg('eng9_zk_24_q59', 'assets/exams/eng9-zk-2024/q59.png', '第59题情境运用配图：学校餐厅用餐场景及标注“餐厅”', 290);
  setImg('eng9_zk_24_q60', 'assets/exams/eng9-zk-2024/q60.png', '第60题情境运用配图：养老院楼宇及标注“养老院”', 290);

  // #421 jn-9-eng-a-changqing-fin-2026 (11 PNGs)
  setImg('eng9a_cq_fin_26_read_a', 'assets/exams/eng9a-cq-fin-2026/read_a_burns.png', '阅读理解A篇原卷配图：左侧为烧伤程度分级示意图（I度、II度、III度），右侧为急救涂抹示意（药膏/芦荟汁打钩，鸡蛋/冰块/油打叉禁止）', 520);
  setImg('eng9a_cq_fin_26_q2_a',   'assets/exams/eng9a-cq-fin-2026/q2_a.png',         '第2题选项A原卷配图：摘下手腕上的手表/配饰', 120);
  setImg('eng9a_cq_fin_26_q2_b',   'assets/exams/eng9a-cq-fin-2026/q2_b.png',         '第2题选项B原卷配图：用干净布条包扎覆盖烧伤手腕', 120);
  setImg('eng9a_cq_fin_26_q2_c',   'assets/exams/eng9a-cq-fin-2026/q2_c.png',         '第2题选项C原卷配图：在伤处涂抹烧伤药膏', 120);
  setImg('eng9a_cq_fin_26_q2_d',   'assets/exams/eng9a-cq-fin-2026/q2_d.png',         '第2题选项D原卷配图：将烧伤的手放在流动凉水下冲洗降温', 120);
  setImg('eng9a_cq_fin_26_q17',    'assets/exams/eng9a-cq-fin-2026/q17_mindmap.png',  '阅读理解D篇第17题原卷思维导图：Sarah的环保项目经历曲线图（making crafts / interested → no customers came / ▲ → making money & planting trees / satisfied → ▲ / confident）', 480);
  setImg('eng9a_cq_fin_26_q56',    'assets/exams/eng9a-cq-fin-2026/q56.png',          '第56题情境运用原卷配图：印有“中秋”二字的花纹月饼（Mid-Autumn Festival）', 145);
  setImg('eng9a_cq_fin_26_q57',    'assets/exams/eng9a-cq-fin-2026/q57.png',          '第57题情境运用原卷配图：台式电脑（computer，显示器、主机、键盘与鼠标）', 145);
  setImg('eng9a_cq_fin_26_q58',    'assets/exams/eng9a-cq-fin-2026/q58.png',          '第58题情境运用原卷配图：两位身着正装的人初次见面握手（shake hands）', 145);
  setImg('eng9a_cq_fin_26_q59',    'assets/exams/eng9a-cq-fin-2026/q59.png',          '第59题情境运用原卷配图：封面印有“字典”二字的词典（dictionary）', 145);
  setImg('eng9a_cq_fin_26_q60',    'assets/exams/eng9a-cq-fin-2026/q60.png',          '第60题情境运用原卷配图：卡通造型的玩具小汽车（toy car）', 145);

  // #422 jn-9-eng-a-laiwu-fin-2026 (7 PNGs)
  setImg('eng9a_lw_fin_26_read_a', 'assets/exams/eng9a-lw-fin-2026/read_a_poster.png', '阅读理解A篇原卷配图：2025年中国四大体育赛事信息海报（成都世运会、上海青少年体育周、宁夏沙漠探险挑战赛、西安全国传统体育运动会）', 540);
  setImg('eng9a_lw_fin_26_q76', 'assets/exams/eng9a-lw-fin-2026/q76.png', '第76题情景运用原图：男孩走向房屋探望门口的爷爷奶奶（图下标注“（爷爷奶奶）”）', 220);
  setImg('eng9a_lw_fin_26_q77', 'assets/exams/eng9a-lw-fin-2026/q77.png', '第77题情景运用原图：一台照相机', 220);
  setImg('eng9a_lw_fin_26_q78', 'assets/exams/eng9a-lw-fin-2026/q78.png', '第78题情景运用原图：女孩手捧爆米花在电影院观看电影', 220);
  setImg('eng9a_lw_fin_26_q79', 'assets/exams/eng9a-lw-fin-2026/q79.png', '第79题情景运用原图：女医生佩戴听诊器为病人诊治（图下标注“Lucy”）', 220);
  setImg('eng9a_lw_fin_26_q80', 'assets/exams/eng9a-lw-fin-2026/q80.png', '第80题情景运用原图：带有十字标志的医院大楼', 220);
  setImg('eng9a_lw_fin_26_writing_chart', 'assets/exams/eng9a-lw-fin-2026/writing_chart.png', '作文原卷配图：《“课余时间如何放松自己”问卷调查结果》柱状图（运动40%、听音乐20%、玩游戏15%、与朋友聊天10%、与老师或家长交流10%、其他方式5%）', 520);

  // #423 jn-9-eng-a-gangcheng-fin-2026 (6 PNGs)
  setImg('eng9a_gc_fin_26_read_a', 'assets/exams/eng9a-gc-fin-2026/read_a.png', '阅读理解A篇：Technologies Making School Life "SMART" 四格智慧校园图文卡片', 620);
  setImg('eng9a_gc_fin_26_q76',    'assets/exams/eng9a-gc-fin-2026/q76.png',    '第76题图', 230);
  setImg('eng9a_gc_fin_26_q77',    'assets/exams/eng9a-gc-fin-2026/q77.png',    '第77题图', 230);
  setImg('eng9a_gc_fin_26_q78',    'assets/exams/eng9a-gc-fin-2026/q78.png',    '第78题图', 230);
  setImg('eng9a_gc_fin_26_q79',    'assets/exams/eng9a-gc-fin-2026/q79.png',    '第79题图', 230);
  setImg('eng9a_gc_fin_26_q80',    'assets/exams/eng9a-gc-fin-2026/q80.png',    '第80题图', 230);

  // #424 jn-9-eng-a-jiyang-fin-2026 (7 PNGs)
  setImg('eng9a_jy_fin_26_read_b', 'assets/exams/eng9a-jy-fin-2026/read_b.png', '阅读理解B篇配图：古代水墨画风，孔子立于林间向席地与侍立的弟子讲学', 240);
  setImg('eng9a_jy_fin_26_read_d', 'assets/exams/eng9a-jy-fin-2026/read_d.png', '阅读理解D篇配图：炭火烤网上摆放茶壶与小橘子、茶点的围炉煮茶示意图', 200);
  setImg('eng9a_jy_fin_26_q56',    'assets/exams/eng9a-jy-fin-2026/q56.png',    '第56题图：左上角标注Tom的男孩正骑着自行车前行', 160);
  setImg('eng9a_jy_fin_26_q57',    'assets/exams/eng9a-jy-fin-2026/q57.png',    '第57题图：两只手紧握在一起的握手礼仪简笔画', 160);
  setImg('eng9a_jy_fin_26_q58',    'assets/exams/eng9a-jy-fin-2026/q58.png',    '第58题图：一只经典条纹排球简笔画', 160);
  setImg('eng9a_jy_fin_26_q59',    'assets/exams/eng9a-jy-fin-2026/q59.png',    '第59题图：一名扎马尾穿舞裙的女孩正在单足舒展跳舞', 165);
  setImg('eng9a_jy_fin_26_q60',    'assets/exams/eng9a-jy-fin-2026/q60.png',    '第60题图：带时钟塔、旗杆、绿树且左上角标有“高中”字样的校园教学楼', 175);

  // #425 jn-9-eng-a-yuying-fin-2026 (5 PNGs)
  setImg('eng9a_yy_fin_26_q56', 'assets/exams/eng9a-yy-fin-2026/q56.png', '第56题情境运用原卷配图：站在飞机前的飞行员（pilot）', 180);
  setImg('eng9a_yy_fin_26_q57', 'assets/exams/eng9a-yy-fin-2026/q57.png', '第57题情境运用原卷配图：站在写满英文字母表A-Z黑板旁的卡通人物（English）', 180);
  setImg('eng9a_yy_fin_26_q58', 'assets/exams/eng9a-yy-fin-2026/q58.png', '第58题情境运用原卷配图：“节约用水”主题宣传图（手接水滴，save water）', 180);
  setImg('eng9a_yy_fin_26_q59', 'assets/exams/eng9a-yy-fin-2026/q59.png', '第59题情境运用原卷配图：两侧配有棉花的棉质外套（coat made of cotton）', 180);
  setImg('eng9a_yy_fin_26_q60', 'assets/exams/eng9a-yy-fin-2026/q60.png', '第60题情境运用原卷配图：并排三座建筑——左侧超市、中间书店、右侧图书馆', 180);

  // #426 jn-8-eng-a-changqing-fin-2026 (18 PNGs)
  setImg('eng8a_cq_fin_26_read_a',  'assets/exams/eng8a-cq-fin-2026/read_a.png',  '阅读理解A篇表格：John Green、Wu Lei 与 Tilly Smith 关于朋友异同的观点与头像', 560);
  setImg('eng8a_cq_fin_26_q29_a',   'assets/exams/eng8a-cq-fin-2026/q29_a.png',   '第29题选项A卡通头像：皱眉生气的脸', 160);
  setImg('eng8a_cq_fin_26_q29_b',   'assets/exams/eng8a-cq-fin-2026/q29_b.png',   '第29题选项B卡通头像：圆润灿烂微笑的脸', 160);
  setImg('eng8a_cq_fin_26_q29_c',   'assets/exams/eng8a-cq-fin-2026/q29_c.png',   '第29题选项C卡通头像：方形脸微笑表情', 160);
  setImg('eng8a_cq_fin_26_q29_d',   'assets/exams/eng8a-cq-fin-2026/q29_d.png',   '第29题选项D卡通头像：戴眼镜略显忧郁的圆脸', 160);
  setImg('eng8a_cq_fin_26_read_d',  'assets/exams/eng8a-cq-fin-2026/read_d.png',  '阅读理解D篇配图：英国红松鼠', 190);
  setImg('eng8a_cq_fin_26_q37_a',   'assets/exams/eng8a-cq-fin-2026/q37_a.png',   '第37题选项A英国地图：标注点A位于北爱尔兰', 180);
  setImg('eng8a_cq_fin_26_q37_b',   'assets/exams/eng8a-cq-fin-2026/q37_b.png',   '第37题选项B英国地图：标注点B位于威尔士南部', 180);
  setImg('eng8a_cq_fin_26_q37_c',   'assets/exams/eng8a-cq-fin-2026/q37_c.png',   '第37题选项C英国地图：标注点C位于苏格兰与英格兰北部', 180);
  setImg('eng8a_cq_fin_26_q37_d',   'assets/exams/eng8a-cq-fin-2026/q37_d.png',   '第37题选项D英国地图：标注点D位于英格兰东南部', 180);
  setImg('eng8a_cq_fin_26_gap75',   'assets/exams/eng8a-cq-fin-2026/gap75.png',   '阅读七选五配图：围坐一圈交流沟通的同学们', 240);
  setImg('eng8a_cq_fin_26_fill',    'assets/exams/eng8a-cq-fin-2026/fill.png',    '阅读填空配图：勤劳搬运食物的蚂蚁与拉小提琴的蟋蟀', 260);
  setImg('eng8a_cq_fin_26_q76',     'assets/exams/eng8a-cq-fin-2026/q76.png',     '第76题图：手拿扫帚扫地', 180);
  setImg('eng8a_cq_fin_26_q77',     'assets/exams/eng8a-cq-fin-2026/q77.png',     '第77题图：奔跑的老虎与猎豹', 260);
  setImg('eng8a_cq_fin_26_q78',     'assets/exams/eng8a-cq-fin-2026/q78.png',     '第78题图：驾驶10号红色飞机的小飞行员', 240);
  setImg('eng8a_cq_fin_26_q79',     'assets/exams/eng8a-cq-fin-2026/q79.png',     '第79题图：一碗热气腾腾的米线', 260);
  setImg('eng8a_cq_fin_26_q80',     'assets/exams/eng8a-cq-fin-2026/q80.png',     '第80题图：济南地铁4号线标识', 240);
  setImg('eng8a_cq_fin_26_writing', 'assets/exams/eng8a-cq-fin-2026/writing.png', '作文第81题提示表格：班级同学新年决心汇总表', 520);

  // #427 jn-9-eng-a-jinan-ref-fin-2026 (6 PNGs)
  setImg('eng9a_jn_ref_fin_26_q56', 'assets/exams/eng9a-jn-ref-fin-2026/q56.png', '第56题情境运用原卷图：红色封面《牛津高阶英汉双解词典》（Oxford Advanced Learner\'s English-Chinese Dictionary 第10版）', 140);
  setImg('eng9a_jn_ref_fin_26_q57', 'assets/exams/eng9a-jn-ref-fin-2026/q57.png', '第57题情境运用原卷图：一男一女身穿正装面带微笑友好握手', 170);
  setImg('eng9a_jn_ref_fin_26_q58', 'assets/exams/eng9a-jn-ref-fin-2026/q58.png', '第58题情境运用原卷图：一辆红色卡通自行车', 210);
  setImg('eng9a_jn_ref_fin_26_q59', 'assets/exams/eng9a-jn-ref-fin-2026/q59.png', '第59题情境运用原卷图：小女孩在厨房水池边洗碗，右侧标注人名 Sarah', 210);
  setImg('eng9a_jn_ref_fin_26_q60', 'assets/exams/eng9a-jn-ref-fin-2026/q60.png', '第60题情境运用原卷图：纪录片片名《大国崛起》（CHINA RISE）', 240);
  setImg('eng9a_jn_ref_fin_26_q61', 'assets/exams/eng9a-jn-ref-fin-2026/q61.png', '第61题书面表达原卷图：“多彩活动”思维导图（暖冬社区志愿行动、新春包饺写联送福会、科学实验营、中华故事英语秀、伙伴英文观影沙龙、……）', 420);

  // #428 jn-7-eng-a-changqing-mid-2025 (10 PNGs)
  setImg('eng7a_cq_mid_25_read_a', 'assets/exams/eng7a-cq-mid-2025/read_a.png', '阅读理解A篇表格：Tang Jun、Liu Chang、Zhao Dong 与 Li Jing 四位同学头像与自我介绍', 560);
  setImg('eng7a_cq_mid_25_q14_a',  'assets/exams/eng7a-cq-mid-2025/q14_a.png',  '第14题选项A结构图：第1-2段总起，第3-5段分述，第6段总结', 140);
  setImg('eng7a_cq_mid_25_q14_b',  'assets/exams/eng7a-cq-mid-2025/q14_b.png',  '第14题选项B结构图：第1段总起，第2-5段分述，第6段总结', 140);
  setImg('eng7a_cq_mid_25_q14_c',  'assets/exams/eng7a-cq-mid-2025/q14_c.png',  '第14题选项C结构图：第1段总起，第2-4段分述，第5-6段总结', 140);
  setImg('eng7a_cq_mid_25_q14_d',  'assets/exams/eng7a-cq-mid-2025/q14_d.png',  '第14题选项D结构图：第1-3段总起，第4-5段分述，第6段总结', 140);
  setImg('eng7a_cq_mid_25_q56',    'assets/exams/eng7a-cq-mid-2025/q56.png',    '第56题图：床上平放着一条裤子', 220);
  setImg('eng7a_cq_mid_25_q57',    'assets/exams/eng7a-cq-mid-2025/q57.png',    '第57题图：教室门牌“七年级四班”', 210);
  setImg('eng7a_cq_mid_25_q58',    'assets/exams/eng7a-cq-mid-2025/q58.png',    '第58题图：扎马尾的女孩正在打乒乓球', 220);
  setImg('eng7a_cq_mid_25_q59',    'assets/exams/eng7a-cq-mid-2025/q59.png',    '第59题图：一把木吉他', 200);
  setImg('eng7a_cq_mid_25_q60',    'assets/exams/eng7a-cq-mid-2025/q60.png',    '第60题图：校园建筑“艺术楼”', 220);

  // #429 jn-7-eng-a-changqing-fin-2026 (11 PNGs)
  setImg('eng7a_cq_fin_26_read_b', 'assets/exams/eng7a-cq-fin-2026/read_b.png', '阅读理解B篇双图：Diagram 1 最喜爱的科目柱状图与 Diagram 2 不喜欢数学的原因饼状图', 540);
  setImg('eng7a_cq_fin_26_read_d', 'assets/exams/eng7a-cq-fin-2026/read_d.png', '阅读理解D篇配图：戴着头戴式耳机的纸质书（有声读物）', 220);
  setImg('eng7a_cq_fin_26_q20_a',  'assets/exams/eng7a-cq-fin-2026/q20_a.png',  '第20题选项A篇章结构图：①总领②③④⑤', 150);
  setImg('eng7a_cq_fin_26_q20_b',  'assets/exams/eng7a-cq-fin-2026/q20_b.png',  '第20题选项B篇章结构图：①②③④汇聚到⑤', 150);
  setImg('eng7a_cq_fin_26_q20_c',  'assets/exams/eng7a-cq-fin-2026/q20_c.png',  '第20题选项C篇章结构图：①总领②③④再汇聚到⑤（总—分—总）', 150);
  setImg('eng7a_cq_fin_26_q20_d',  'assets/exams/eng7a-cq-fin-2026/q20_d.png',  '第20题选项D篇章结构图：①→②与③→④汇聚到⑤', 150);
  setImg('eng7a_cq_fin_26_q56',    'assets/exams/eng7a-cq-fin-2026/q56.png',    '第56题图：黄绿色《生物》课本', 180);
  setImg('eng7a_cq_fin_26_q57',    'assets/exams/eng7a-cq-fin-2026/q57.png',    '第57题图：中国象棋棋盘与“楚河”“車”棋子', 210);
  setImg('eng7a_cq_fin_26_q58',    'assets/exams/eng7a-cq-fin-2026/q58.png',    '第58题图：指向10点10分的彩色闹钟', 190);
  setImg('eng7a_cq_fin_26_q59',    'assets/exams/eng7a-cq-fin-2026/q59.png',    '第59题图：显示“Jan 2”（1月2日）的红顶日历', 180);
  setImg('eng7a_cq_fin_26_q60',    'assets/exams/eng7a-cq-fin-2026/q60.png',    '第60题图：吐着舌头的绿色卡通蛇', 170);

  // #430 jn-8-phy-a-changqing-mid-2026 (21 PNGs)
  setImg('phy8a_cq_mid_26_q2',      'assets/exams/phy8a-cq-mid-2026/q2.png',      '第2题图：成人两臂左右平伸的长度“一寻”示意图', 280);
  setImg('phy8a_cq_mid_26_q8',      'assets/exams/phy8a-cq-mid-2026/q8.png',      '第8题图：甲实验为单音叉接触悬挂泡沫塑料球，乙实验为敲击右侧音叉引起左侧相同音叉弹起泡沫塑料球', 460);
  setImg('phy8a_cq_mid_26_q9',      'assets/exams/phy8a-cq-mid-2026/q9.png',      '第9题图：超声波身高测量仪结构示意图（感应器距测高台高度2.5m）', 220);
  setImg('phy8a_cq_mid_26_q10_a',   'assets/exams/phy8a-cq-mid-2026/q10_a.png',   '第10题选项A光路图：上方为玻璃、下方为空气，光从空气斜射入玻璃，折射光线远离法线偏折', 175);
  setImg('phy8a_cq_mid_26_q10_b',   'assets/exams/phy8a-cq-mid-2026/q10_b.png',   '第10题选项B光路图：上方为玻璃、下方为空气，折射光线与入射光线位于法线同侧', 175);
  setImg('phy8a_cq_mid_26_q10_c',   'assets/exams/phy8a-cq-mid-2026/q10_c.png',   '第10题选项C光路图：上方为玻璃、下方为空气，反射角小于入射角且折射角大于入射角', 175);
  setImg('phy8a_cq_mid_26_q10_d',   'assets/exams/phy8a-cq-mid-2026/q10_d.png',   '第10题选项D光路图：上方为玻璃、下方为空气，反射角等于入射角，折射光线与入射光线分居法线两侧且偏向法线', 175);
  setImg('phy8a_cq_mid_26_q13',     'assets/exams/phy8a-cq-mid-2026/q13.png',     '第13题图：甲（漫反射）、乙（平面镜成像）、丙（池水变浅折射）、丁（三棱镜光的色散红到紫）四联图', 640);
  setImg('phy8a_cq_mid_26_q14',     'assets/exams/phy8a-cq-mid-2026/q14.png',     '第14题图：甲为汽车抬头显示器（HUD）实景，乙为前挡风玻璃反射水平显示器成竖直虚像原理图', 520);
  setImg('phy8a_cq_mid_26_q15',     'assets/exams/phy8a-cq-mid-2026/q15.png',     '第15题图：甲、乙两物体同时同地向北直线运动的 s-t 图像（标注10m、5s、10s交点）', 250);
  setImg('phy8a_cq_mid_26_q16',     'assets/exams/phy8a-cq-mid-2026/q16.png',     '第16题图：双三角板配合分度值1mm刻度尺（7cm～11cm）测量纽扣直径示意图', 280);
  setImg('phy8a_cq_mid_26_q18',     'assets/exams/phy8a-cq-mid-2026/q18.png',     '第18题图：宽度相同而长度从A到B递增的7条悬挂瓷砖条乐器示意图', 310);
  setImg('phy8a_cq_mid_26_q20',     'assets/exams/phy8a-cq-mid-2026/q20.png',     '第20题作图原图：一束光从空气斜射向水面界面', 340);
  setImg('phy8a_cq_mid_26_q20_ans', 'assets/exams/phy8a-cq-mid-2026/q20_ans.png', '第20题参考作图：过入射点作红色虚线法线并标直角符号，水中画向法线偏折的红色实线折射光线（箭头标在中部）并标折射角', 320);
  setImg('phy8a_cq_mid_26_q21',     'assets/exams/phy8a-cq-mid-2026/q21.png',     '第21题作图原图：倾斜直杆AB位于竖直平面镜M左侧', 210);
  setImg('phy8a_cq_mid_26_q21_ans', 'assets/exams/phy8a-cq-mid-2026/q21_ans.png', '第21题参考作图：过A、B作平面镜M的红色虚线垂线并标直角符号，等距定A′、B′并用虚线连接成虚像A′B′', 240);
  setImg('phy8a_cq_mid_26_q23',     'assets/exams/phy8a-cq-mid-2026/q23.png',     '第23题图：高速公路“前方区间测速 长度66km”及限速100标志牌', 220);
  setImg('phy8a_cq_mid_26_q24',     'assets/exams/phy8a-cq-mid-2026/q24.png',     '第24题图：电动车紧急停车“发现情况—开始刹车时—车辆停止时”反应过程与制动过程示意图', 560);
  setImg('phy8a_cq_mid_26_q25',     'assets/exams/phy8a-cq-mid-2026/q25.png',     '第25题图：“测量小车的平均速度”带0～10cm刻度尺斜面装置（A处15:35:20、B处15:35:22、C处15:35:23）', 440);
  setImg('phy8a_cq_mid_26_q26',     'assets/exams/phy8a-cq-mid-2026/q26.png',     '第26题图：甲为透明玻璃板与蜡烛A、B探究平面镜成像装置，乙为镜面与A₁B₁(10cm)、A₂B₂(7cm)、A₃B₃(9cm)实验记录', 520);
  setImg('phy8a_cq_mid_26_q27',     'assets/exams/phy8a-cq-mid-2026/q27.png',     '第27题图：甲为可绕ON转动硬纸板EF与平面镜M探究光的反射定律装置，乙为纸板F绕ON向后翻转状态', 460);

  // #431 jn-8-phy-a-changqing-fin-2023 (16 PNGs)
  setImg('phy8a_cq_fin_23_q2',      'assets/exams/phy8a-cq-fin-2023/q2.png',      '第2题图：“神舟十五号”与“天和”核心舱在地球轨道交会对接模拟图', 320);
  setImg('phy8a_cq_fin_23_q6',      'assets/exams/phy8a-cq-fin-2023/q6.png',      '第6题图：我国古代利用太阳光影子计时的工具日晷实物图', 240);
  setImg('phy8a_cq_fin_23_q7',      'assets/exams/phy8a-cq-fin-2023/q7.png',      '第7题四联图：甲图拉弓射箭、乙图撑杆跳高、丙图斧头劈柴、丁图苹果下落', 540);
  setImg('phy8a_cq_fin_23_q12',     'assets/exams/phy8a-cq-fin-2023/q12.png',     '第12题四联图：甲图陶笛、乙图拨动伸出桌面直尺、丙图发声扬声器旁晃动烛焰、丁图摩托车消声器', 540);
  setImg('phy8a_cq_fin_23_q13',     'assets/exams/phy8a-cq-fin-2023/q13.png',     '第13题图：春晚舞蹈《朱鹮》演员整齐队列与光滑舞台地屏倒影', 340);
  setImg('phy8a_cq_fin_23_q15',     'assets/exams/phy8a-cq-fin-2023/q15.png',     '第15题四联图：甲图短道速滑弯道、乙图滑雪腾空转体、丙图冰壶、丁图花样滑冰屈膝动作', 540);
  setImg('phy8a_cq_fin_23_q16',     'assets/exams/phy8a-cq-fin-2023/q16.png',     '第16题图：水平放置的0~5N弹簧测力计拉动水平面上的木块', 360);
  setImg('phy8a_cq_fin_23_q17',     'assets/exams/phy8a-cq-fin-2023/q17.png',     '第17题图：新中国成立70周年阅兵徒步方队整齐通过天安门广场', 280);
  setImg('phy8a_cq_fin_23_q20',     'assets/exams/phy8a-cq-fin-2023/q20.png',     '第20题图：一束光从水中斜射入空气中的折射光线示意图', 250);
  setImg('phy8a_cq_fin_23_q20_ans', 'assets/exams/phy8a-cq-fin-2023/q20_ans.png', '第20题参考作图：虚线法线标直角符号、水中左侧靠近法线的实线入射光线及入射角i', 250);
  setImg('phy8a_cq_fin_23_q21',     'assets/exams/phy8a-cq-fin-2023/q21.png',     '第21题图：放置在水平桌面上的静止小球示意图', 250);
  setImg('phy8a_cq_fin_23_q21_ans', 'assets/exams/phy8a-cq-fin-2023/q21_ans.png', '第21题参考作图：从小球球心竖直向下画带箭头实线段并标注G=10N', 250);
  setImg('phy8a_cq_fin_23_q22',     'assets/exams/phy8a-cq-fin-2023/q22.png',     '第22题图：出租车车费发票（上车10:00、下车10:30、里程35.0km）', 240);
  setImg('phy8a_cq_fin_23_q25',     'assets/exams/phy8a-cq-fin-2023/q25.png',     '第25题三联图：图甲天平指针右偏、图乙20g与5g砝码及游码标尺、图丙量筒液面刻度', 520);
  setImg('phy8a_cq_fin_23_q26',     'assets/exams/phy8a-cq-fin-2023/q26.png',     '第26题双图：图甲平行光测凸透镜焦距刻度尺、图乙光具座蜡烛凸透镜与光屏装置', 560);
  setImg('phy8a_cq_fin_23_q27',     'assets/exams/phy8a-cq-fin-2023/q27.png',     '第27题三联图：第1次木板拉木块、第2次木板加砝码、第3次毛巾拉木块实验操作', 560);

  // #432 jn-9-phy-a-jiaxuan-fin-sim2-2026 (26 PNGs)
  setImg('phy9a_jx_fin2_26_q1',      'assets/exams/phy9a-jx-fin-sim2-2026/q1.png',      '第1题图：四位物理学家肖像（A.焦耳、B.奥斯特、C.安培、D.法拉第）', 540);
  setImg('phy9a_jx_fin2_26_q2',      'assets/exams/phy9a-jx-fin-sim2-2026/q2.png',      '第2题图：秋季叶片表面凝结的白霜', 220);
  setImg('phy9a_jx_fin2_26_q3',      'assets/exams/phy9a-jx-fin-sim2-2026/q3.png',      '第3题图：普通水银体温计', 220);
  setImg('phy9a_jx_fin2_26_q4',      'assets/exams/phy9a-jx-fin-sim2-2026/q4.png',      '第4题图：四种常见用电器（A.电熨斗、B.洗衣机、C.电水壶、D.电烙铁）', 540);
  setImg('phy9a_jx_fin2_26_q5',      'assets/exams/phy9a-jx-fin-sim2-2026/q5.png',      '第5题图：甲、乙两磁极间磁感线分布及下方静止小磁针指向', 250);
  setImg('phy9a_jx_fin2_26_q6_a',    'assets/exams/phy9a-jx-fin-sim2-2026/q6_a.png',    '第6题选项A图：奥斯特实验（通电直导线使下方小磁针偏转）', 175);
  setImg('phy9a_jx_fin2_26_q6_b',    'assets/exams/phy9a-jx-fin-sim2-2026/q6_b.png',    '第6题选项B图：电磁感应实验（蹄形磁体、导体ab、开关与灵敏电流计）', 175);
  setImg('phy9a_jx_fin2_26_q6_c',    'assets/exams/phy9a-jx-fin-sim2-2026/q6_c.png',    '第6题选项C图：通电螺线管外部磁场与电磁铁磁性实验', 175);
  setImg('phy9a_jx_fin2_26_q6_d',    'assets/exams/phy9a-jx-fin-sim2-2026/q6_d.png',    '第6题选项D图：通电导体在磁场中受力运动实验（带电源、开关与磁体）', 175);
  setImg('phy9a_jx_fin2_26_q7',      'assets/exams/phy9a-jx-fin-sim2-2026/q7.png',      '第7题图：串联故障排查电路（L₁、L₂串联，电流表A测电流，电压表V测L₂电压）', 260);
  setImg('phy9a_jx_fin2_26_q9',      'assets/exams/phy9a-jx-fin-sim2-2026/q9.png',      '第9题图：火焰加热水壶烧水示意图', 210);
  setImg('phy9a_jx_fin2_26_q10',     'assets/exams/phy9a-jx-fin-sim2-2026/q10.png',     '第10题图：电与磁四组实验（甲奥斯特、乙通电螺线管与小磁针、丙电磁感应、丁电磁铁匝数对比）', 560);
  setImg('phy9a_jx_fin2_26_q15',     'assets/exams/phy9a-jx-fin-sim2-2026/q15.png',     '第15题图：课本四幅插图（甲抱热水杯与搓手、乙电炉丝发红、丙地磁场分布、丁人造卫星通信）', 560);
  setImg('phy9a_jx_fin2_26_q16',     'assets/exams/phy9a-jx-fin-sim2-2026/q16.png',     '第16题图：家庭电路组成示意图（电灯、配电盘、进户线、双孔插座、按钮开关、三孔插座与地线）', 290);
  setImg('phy9a_jx_fin2_26_q16_ans', 'assets/exams/phy9a-jx-fin-sim2-2026/q16_ans.png', '第16题参考符号：三孔插座电路元件符号（左零右火上接地）', 320);
  setImg('phy9a_jx_fin2_26_q17',     'assets/exams/phy9a-jx-fin-sim2-2026/q17.png',     '第17题图：竖直通电螺线管、电源(a)(b)端与左侧静止小磁针', 240);
  setImg('phy9a_jx_fin2_26_q20',     'assets/exams/phy9a-jx-fin-sim2-2026/q20.png',     '第20题图：人脸识别测温一体机电路设计虚线作图框', 340);
  setImg('phy9a_jx_fin2_26_q20_ans', 'assets/exams/phy9a-jx-fin-sim2-2026/q20_ans.png', '第20题参考作图：开关S₁与S₂并联后再与红灯、电源串联', 420);
  setImg('phy9a_jx_fin2_26_q21',     'assets/exams/phy9a-jx-fin-sim2-2026/q21.png',     '第21题图：小太阳电暖器带两脚插头的虚线作图框', 340);
  setImg('phy9a_jx_fin2_26_q21_ans', 'assets/exams/phy9a-jx-fin-sim2-2026/q21_ans.png', '第21题参考作图：总开关S₁接干路，电热丝R与（S₂串联电动机M）并联', 440);
  setImg('phy9a_jx_fin2_26_q23',     'assets/exams/phy9a-jx-fin-sim2-2026/q23.png',     '第23题图：并联电路图甲（L与R并联、干路电流表A与开关S）及电流表表盘图乙', 460);
  setImg('phy9a_jx_fin2_26_q24',     'assets/exams/phy9a-jx-fin-sim2-2026/q24.png',     '第24题图：电吹风简化电路图（插头、选择开关A/B/C/D、电动机M与电热丝）', 310);
  setImg('phy9a_jx_fin2_26_q25',     'assets/exams/phy9a-jx-fin-sim2-2026/q25.png',     '第25题图：测量小灯泡电功率实物电路图甲及电压表表盘图乙', 540);
  setImg('phy9a_jx_fin2_26_q25_ans', 'assets/exams/phy9a-jx-fin-sim2-2026/q25_ans.png', '第25题参考补线图：灯泡右端接滑动变阻器左上端，电压表“3”接线柱接灯泡右端', 420);
  setImg('phy9a_jx_fin2_26_q26',     'assets/exams/phy9a-jx-fin-sim2-2026/q26.png',     '第26题图：伏安法测未知电阻电路图甲、实物图乙及第三次实验电流表表盘图丙', 560);
  setImg('phy9a_jx_fin2_26_q27',     'assets/exams/phy9a-jx-fin-sim2-2026/q27.png',     '第27题图：探究感应电流条件装置与蹄形磁体磁感线分布（上），交流发电机原理示意图1与截面图2（下）', 520);

  // #433 jn-8-phy-a-changqing-mid-2025 (36 PNGs)
  setImg('phy8a_cq_mid_25_q1',      'assets/exams/phy8a-cq-mid-2025/q1.png',      '第1题图：2025年9月3日阅兵式车队齐头并进驶过天安门前', 260);
  setImg('phy8a_cq_mid_25_q2',      'assets/exams/phy8a-cq-mid-2025/q2.png',      '第2题图：成年男子手握一根玉米的长度估测情景', 240);
  setImg('phy8a_cq_mid_25_q4',      'assets/exams/phy8a-cq-mid-2025/q4.png',      '第4题图：我国古代打击乐器——编磬陈列图', 250);
  setImg('phy8a_cq_mid_25_q5',      'assets/exams/phy8a-cq-mid-2025/q5.png',      '第5题图：科技爱好者使用声波灭火器扑灭火焰情景', 260);
  setImg('phy8a_cq_mid_25_q6',      'assets/exams/phy8a-cq-mid-2025/q6.png',      '第6题主图：我国古代太阳计时工具——日晷', 220);
  setImg('phy8a_cq_mid_25_q6_a',    'assets/exams/phy8a-cq-mid-2025/q6_a.png',    '第6题选项A图：在岸上看水中的鱼', 175);
  setImg('phy8a_cq_mid_25_q6_b',    'assets/exams/phy8a-cq-mid-2025/q6_b.png',    '第6题选项B图：日食奇观', 165);
  setImg('phy8a_cq_mid_25_q6_c',    'assets/exams/phy8a-cq-mid-2025/q6_c.png',    '第6题选项C图：平静水面上的树木倒影', 160);
  setImg('phy8a_cq_mid_25_q6_d',    'assets/exams/phy8a-cq-mid-2025/q6_d.png',    '第6题选项D图：草原上空的彩虹', 180);
  setImg('phy8a_cq_mid_25_q7',      'assets/exams/phy8a-cq-mid-2025/q7.png',      '第7题主图：射水鱼射出水柱捕食水面昆虫情景', 170);
  setImg('phy8a_cq_mid_25_q7_a',    'assets/exams/phy8a-cq-mid-2025/q7_a.png',    '第7题选项A光路图：光从空气斜射入水中且向法线偏折', 155);
  setImg('phy8a_cq_mid_25_q7_b',    'assets/exams/phy8a-cq-mid-2025/q7_b.png',    '第7题选项B光路图：光从水中斜射入空气且远离法线偏折', 155);
  setImg('phy8a_cq_mid_25_q7_c',    'assets/exams/phy8a-cq-mid-2025/q7_c.png',    '第7题选项C光路图：光从空气斜射入水中但远离法线偏折', 155);
  setImg('phy8a_cq_mid_25_q7_d',    'assets/exams/phy8a-cq-mid-2025/q7_d.png',    '第7题选项D光路图：光从水中斜射入空气但向法线偏折', 155);
  setImg('phy8a_cq_mid_25_q8_a',    'assets/exams/phy8a-cq-mid-2025/q8_a.png',    '第8题选项A透镜光路图：会聚入射光线经透镜后变为平行光线', 175);
  setImg('phy8a_cq_mid_25_q8_b',    'assets/exams/phy8a-cq-mid-2025/q8_b.png',    '第8题选项B透镜光路图：平行入射光线经透镜后向主光轴会聚', 175);
  setImg('phy8a_cq_mid_25_q8_c',    'assets/exams/phy8a-cq-mid-2025/q8_c.png',    '第8题选项C透镜光路图：平行入射光线经透镜后向外发散', 175);
  setImg('phy8a_cq_mid_25_q8_d',    'assets/exams/phy8a-cq-mid-2025/q8_d.png',    '第8题选项D透镜光路图：会聚入射光线经透镜后发散变缓', 175);
  setImg('phy8a_cq_mid_25_q9',      'assets/exams/phy8a-cq-mid-2025/q9.png',      '第9题图：滴水计时器玩具车图甲与水滴刻度尺位置图乙（A、B、C、D四点）', 460);
  setImg('phy8a_cq_mid_25_q10',     'assets/exams/phy8a-cq-mid-2025/q10.png',     '第10题图：照镜子的小猫与镜面切割虚线MN', 220);
  setImg('phy8a_cq_mid_25_q11',     'assets/exams/phy8a-cq-mid-2025/q11.png',     '第11题图：声现象四幅情景图（甲高架隔音板、乙桌面拨尺、丙AB音叉波形、丁圜丘天心石）', 540);
  setImg('phy8a_cq_mid_25_q12',     'assets/exams/phy8a-cq-mid-2025/q12.png',     '第12题图：光学实验及应用四幅图（甲茶色玻璃方格纸、乙碗中加水、丙水中加牛奶、丁急转弯拐弯镜）', 540);
  setImg('phy8a_cq_mid_25_q13',     'assets/exams/phy8a-cq-mid-2025/q13.png',     '第13题图：凸透镜成像光具座装置图甲与放大镜观察蚂蚁图乙', 520);
  setImg('phy8a_cq_mid_25_q15',     'assets/exams/phy8a-cq-mid-2025/q15.png',     '第15题图：爸爸和小明骑车去济南国际园博园运动的s-t图像', 290);
  setImg('phy8a_cq_mid_25_q16',     'assets/exams/phy8a-cq-mid-2025/q16.png',     '第16题图：刻度尺测木块长度与机械停表（含分钟、秒钟放大窗）', 540);
  setImg('phy8a_cq_mid_25_q18',     'assets/exams/phy8a-cq-mid-2025/q18.png',     '第18题图：三原色光混合实验与红色激光笔照射无色外层、蓝色内层双层气球', 480);
  setImg('phy8a_cq_mid_25_q19',     'assets/exams/phy8a-cq-mid-2025/q19.png',     '第19题图：图1为A、B两凸透镜对平行光会聚对比，图2为烛焰与透镜A光具座示意图', 540);
  setImg('phy8a_cq_mid_25_q20',     'assets/exams/phy8a-cq-mid-2025/q20.png',     '第20题作图底图：物体AB与竖直平面镜', 200);
  setImg('phy8a_cq_mid_25_q20_ans', 'assets/exams/phy8a-cq-mid-2025/q20_ans.png', '第20题参考作图：物体AB在平面镜中所成对称虚像A\'B\'', 260);
  setImg('phy8a_cq_mid_25_q21',     'assets/exams/phy8a-cq-mid-2025/q21.png',     '第21题作图底图：从空气斜射入水面O点的入射光线', 230);
  setImg('phy8a_cq_mid_25_q21_ans', 'assets/exams/phy8a-cq-mid-2025/q21_ans.png', '第21题参考作图：虚线法线、反射光线OB与靠近法线的折射光线OC', 250);
  setImg('phy8a_cq_mid_25_q23',     'assets/exams/phy8a-cq-mid-2025/q23.png',     '第23题图：前往趵突泉手机导航三条路线信息与出租车速度表（指针指向70km/h）', 520);
  setImg('phy8a_cq_mid_25_q24',     'assets/exams/phy8a-cq-mid-2025/q24.png',     '第24题图：道路限速60标志牌与“济南西 30km”里程标志牌', 320);
  setImg('phy8a_cq_mid_25_q25',     'assets/exams/phy8a-cq-mid-2025/q25.png',     '第25题图：消防逃生滑梯模型图甲、斜面测平均速度装置图乙及第(4)问甲乙丙丁四幅运动图像', 560);
  setImg('phy8a_cq_mid_25_q26',     'assets/exams/phy8a-cq-mid-2025/q26.png',     '第26题图：塔式熔盐光热电站图甲、追日镜反射图乙、探究光反射定律装置图丙与折板图丁', 560);
  setImg('phy8a_cq_mid_25_q27',     'assets/exams/phy8a-cq-mid-2025/q27.png',     '第27题图：“漫画临摹神器”实物图与平面镜成像原理图甲（OA、OB、OC与观察点D、E、F）', 420);

  // #434 jn-8-math-a-changqing-fin-2026 (15 PNGs)
  setImg('math8a_cq_fin_26_q2',  'assets/exams/math8a-cq-fin-2026/q2.png',  '第2题图：平行线AB∥CD被截线EC所截，标注同旁内角∠1与∠C', 240);
  setImg('math8a_cq_fin_26_q5',  'assets/exams/math8a-cq-fin-2026/q5.png',  '第5题图：中国古建筑屋顶剖面图（等腰三角形屋顶，腰长10 m，底角30°及底边上的高）', 280);
  setImg('math8a_cq_fin_26_q8',  'assets/exams/math8a-cq-fin-2026/q8.png',  '第8题图：A班与B班一次测试成绩（满分120分）的箱线图对比', 230);
  setImg('math8a_cq_fin_26_q9',  'assets/exams/math8a-cq-fin-2026/q9.png',  '第9题图：公路AB（25 km）两侧村庄D（DA⊥AB）与C（CB⊥AB）及服务站E示意图', 280);
  setImg('math8a_cq_fin_26_q10', 'assets/exams/math8a-cq-fin-2026/q10.png', '第10题图：等腰△ABC（∠BAC=120°）中AD⊥BC、点P在BA延长线上、点O在AD上且OP=OC', 230);
  setImg('math8a_cq_fin_26_q13', 'assets/exams/math8a-cq-fin-2026/q13.png', '第13题图：直线y=2x-3与y=kx+b相交于横坐标为1的点P的坐标图象', 260);
  setImg('math8a_cq_fin_26_q14', 'assets/exams/math8a-cq-fin-2026/q14.png', '第14题图：△ABC中作边AC的垂直平分线MN（交AC于E、交BC于D）并连接AD的尺规作图痕迹', 230);
  setImg('math8a_cq_fin_26_q15', 'assets/exams/math8a-cq-fin-2026/q15.png', '第15题图：直线l：y=-4/3x与x轴负半轴点A1、A2、A3及垂线点B1、B2、B3连续画弧示意图', 270);
  setImg('math8a_cq_fin_26_q18', 'assets/exams/math8a-cq-fin-2026/q18.png', '第18题图：AB∥CD、CE平分∠DCB交AB于F并交DA延长线于E，标注∠1、∠2、∠3', 230);
  setImg('math8a_cq_fin_26_q19', 'assets/exams/math8a-cq-fin-2026/q19.png', '第19题图：AC⊥BC、AD⊥BD且AD=BC，AD与BC相交于点O', 185);
  setImg('math8a_cq_fin_26_q20', 'assets/exams/math8a-cq-fin-2026/q20.png', '第20题图：单位长度为1的正方形网格坐标系中的格点△ABC', 340);
  setImg('math8a_cq_fin_26_q22', 'assets/exams/math8a-cq-fin-2026/q22.png', '第22题图：八年级抽取学生竞赛成绩条形统计图（缺A组）与九年级成绩扇形统计图', 560);
  setImg('math8a_cq_fin_26_q23', 'assets/exams/math8a-cq-fin-2026/q23.png', '第23题图：图1为景区A、B、C景点线路示意图，图2为小青与桐桐距A景点路程s与时间t函数图象', 540);
  setImg('math8a_cq_fin_26_q24', 'assets/exams/math8a-cq-fin-2026/q24.png', '第24题图：直线y=-x+4与直线y=1/3x+b交于点C，及x轴上动点E构成△ACE示意图', 300);
  setImg('math8a_cq_fin_26_q25', 'assets/exams/math8a-cq-fin-2026/q25.png', '第25题图：等腰直角△ABC中动点D在线段BC上（图①）及线段BC延长线上（图②）构成△ADE与CE示意图', 430);

  // #435 jn-7-math-a-changqing-fin-2026 (18 PNGs)
  setImg('math7a_cq_fin_26_q3_stem', 'assets/exams/math7a-cq-fin-2026/q3_stem.png', '第3题主图：由6个小正方体搭成的几何体及从正面看方向箭头', 210);
  setImg('math7a_cq_fin_26_q3_a',    'assets/exams/math7a-cq-fin-2026/q3_a.png',    '第3题选项A形状图', 120);
  setImg('math7a_cq_fin_26_q3_b',    'assets/exams/math7a-cq-fin-2026/q3_b.png',    '第3题选项B形状图', 150);
  setImg('math7a_cq_fin_26_q3_c',    'assets/exams/math7a-cq-fin-2026/q3_c.png',    '第3题选项C形状图', 125);
  setImg('math7a_cq_fin_26_q3_d',    'assets/exams/math7a-cq-fin-2026/q3_d.png',    '第3题选项D形状图', 150);
  setImg('math7a_cq_fin_26_q5',      'assets/exams/math7a-cq-fin-2026/q5.png',      '第5题图：标有“建设美丽中国”字样的正方体表面展开图', 220);
  setImg('math7a_cq_fin_26_q7',      'assets/exams/math7a-cq-fin-2026/q7.png',      '第7题图：方位角示意图（射线OA北偏东10°20′、射线OB西北方向）', 220);
  setImg('math7a_cq_fin_26_q8',      'assets/exams/math7a-cq-fin-2026/q8.png',      '第8题图：线段AB及其上两点O、P位置示意图', 360);
  setImg('math7a_cq_fin_26_q10',     'assets/exams/math7a-cq-fin-2026/q10.png',     '第10题图：长方形纸片ABCD两次折叠示意图（点E、F、G及角平分线DG）', 240);
  setImg('math7a_cq_fin_26_q13',     'assets/exams/math7a-cq-fin-2026/q13.png',     '第13题图：公共顶点O处的直角∠AOC与直角∠DOB重叠示意图', 250);
  setImg('math7a_cq_fin_26_q15',     'assets/exams/math7a-cq-fin-2026/q15.png',     '第15题图：按规律摆放“●”和线段的第1幅图至第4幅图', 560);
  setImg('math7a_cq_fin_26_q19',     'assets/exams/math7a-cq-fin-2026/q19.png',     '第19题图：线段AC上依次排列的点A、D、B、C位置示意图', 420);
  setImg('math7a_cq_fin_26_q20',     'assets/exams/math7a-cq-fin-2026/q20.png',     '第20题图：直线AB上点O及射线OC、OD、OE与45°角示意图', 300);
  setImg('math7a_cq_fin_26_q21',     'assets/exams/math7a-cq-fin-2026/q21.png',     '第21题图：长方形地块中间修建“T”型阴影文化广场尺寸示意图', 260);
  setImg('math7a_cq_fin_26_q22',     'assets/exams/math7a-cq-fin-2026/q22.png',     '第22题图：七年级学生1分钟跳绳成绩不完整频数分布直方图', 440);
  setImg('math7a_cq_fin_26_q22_ans', 'assets/exams/math7a-cq-fin-2026/q22_ans.png', '第22题参考作图：补全140～160组频数为80后的完整频数分布直方图', 440);
  setImg('math7a_cq_fin_26_q24',     'assets/exams/math7a-cq-fin-2026/q24.png',     '第24题图：长方形ABCD外侧所作阴影正方形CFGH与正方形CEMN示意图', 270);
  setImg('math7a_cq_fin_26_q25',     'assets/exams/math7a-cq-fin-2026/q25.png',     '第25题图：直线AB下方射线OC、OD、OE及旋转射线OM位置图1、图2、图3', 580);

  // #436 jn-8-math-b-tianqiao-mid-2026 (9 PNGs)
  setImg('math8b_tq_mid26_q1',      'assets/papers/jn-8-math-b-tianqiao-mid-2026/q01_opt.png', '第1题选项图：4个AI图标（A、B、C、D）', 560);
  setImg('math8b_tq_mid26_q6',      'assets/papers/jn-8-math-b-tianqiao-mid-2026/q06.png',     '第6题图：Rt△ABC绕点A逆时针旋转得到△ADE，点D落在BC上', 240);
  setImg('math8b_tq_mid26_q8',      'assets/papers/jn-8-math-b-tianqiao-mid-2026/q08.png',     '第8题图：直线y=ax+b与直线y=mx+n交于点(1,2)', 260);
  setImg('math8b_tq_mid26_q10',     'assets/papers/jn-8-math-b-tianqiao-mid-2026/q10.png',     '第10题图：平面直角坐标系中正方形OABC绕原点O逆时针旋转45°得到正方形OA₁B₁C₁', 230);
  setImg('math8b_tq_mid26_q14',     'assets/papers/jn-8-math-b-tianqiao-mid-2026/q14.png',     '第14题图：直角三角形ABC沿BC方向平移到达△DEF位置，阴影部分为直角梯形ACED', 320);
  setImg('math8b_tq_mid26_q15',     'assets/papers/jn-8-math-b-tianqiao-mid-2026/q15.png',     '第15题图：等边△ABC中点E在高BD上运动，CE绕点C顺时针旋转60°得到CF', 220);
  setImg('math8b_tq_mid26_q21',     'assets/papers/jn-8-math-b-tianqiao-mid-2026/q21.png',     '第21题图：平面直角坐标系网格中的△ABC（A(1,3)、B(4,4)、C(2,1)）', 250);
  setImg('math8b_tq_mid26_q21_ans', 'assets/papers/jn-8-math-b-tianqiao-mid-2026/q21_ans.png', '第21题参考作图：向左平移5格得△A₁B₁C₁，绕原点旋转180°得△A₂B₂C₂，对称中心为(-2.5,0)', 360);
  setImg('math8b_tq_mid26_q25',     'assets/papers/jn-8-math-b-tianqiao-mid-2026/q25.png',     '第25题图：图①等边△ABC内点P旋转模型、图②等腰直角△ABC中45°半角模型、图③Rt△ABC内120°点O旋转模型', 560);

  // #437 jn-8-math-b-licheng-mid-2026 (16 PNGs)
  setImg('math8b_lc_mid_26_q1_a', 'assets/papers/jn-8-math-b-licheng-mid-2026/q1_a.png', '第1题选项A图：中国航天相关图案A', 115);
  setImg('math8b_lc_mid_26_q1_b', 'assets/papers/jn-8-math-b-licheng-mid-2026/q1_b.png', '第1题选项B图：中国航天相关图案B', 112);
  setImg('math8b_lc_mid_26_q1_c', 'assets/papers/jn-8-math-b-licheng-mid-2026/q1_c.png', '第1题选项C图：中国航天相关图案C', 160);
  setImg('math8b_lc_mid_26_q1_d', 'assets/papers/jn-8-math-b-licheng-mid-2026/q1_d.png', '第1题选项D图：中国航天相关图案D', 108);
  setImg('math8b_lc_mid_26_q5',   'assets/papers/jn-8-math-b-licheng-mid-2026/q5.png',   '第5题图：平行四边形ABCD中尺规作∠BAD角平分线AG延长交BC于E的示意图', 240);
  setImg('math8b_lc_mid_26_q6',   'assets/papers/jn-8-math-b-licheng-mid-2026/q6.png',   '第6题图：四边形BCDE中延长CD、BE相交于点A构成的直角三角形ABC示意图', 185);
  setImg('math8b_lc_mid_26_q7',   'assets/papers/jn-8-math-b-licheng-mid-2026/q7.png',   '第7题图：直线l₁：y=k₁x+b与直线l₂：y=k₂x在同一平面直角坐标系中交于点(-1,-2)的图象', 220);
  setImg('math8b_lc_mid_26_q9',   'assets/papers/jn-8-math-b-licheng-mid-2026/q9.png',   '第9题图：平行四边形ABCD边AB、AD上取点P、Q，DP与BQ相交于R并连接PC、RC的示意图', 310);
  setImg('math8b_lc_mid_26_q12',  'assets/papers/jn-8-math-b-licheng-mid-2026/q12.png',  '第12题图：菊花1角硬币外圆内接正九边形示意图', 170);
  setImg('math8b_lc_mid_26_q14',  'assets/papers/jn-8-math-b-licheng-mid-2026/q14.png',  '第14题图：△ABC绕点A逆时针旋转40°得到△ADE，点D落在BC上且DE交AC于点F的示意图', 240);
  setImg('math8b_lc_mid_26_q15',  'assets/papers/jn-8-math-b-licheng-mid-2026/q15.png',  '第15题图：等腰△ABC中线段BA沿BC翻折得BA′，点D在BC上、E为AD中点、DF⊥BA′于F的示意图', 330);
  setImg('math8b_lc_mid_26_q17',  'assets/papers/jn-8-math-b-licheng-mid-2026/q17.png',  '第17题图：标有刻度-4到4的空白数轴', 400);
  setImg('math8b_lc_mid_26_q20',  'assets/papers/jn-8-math-b-licheng-mid-2026/q20.png',  '第20题图：平行四边形ABCD对角线AC上依次有点A、E、F、C并连接BE、DF的示意图', 260);
  setImg('math8b_lc_mid_26_q21',  'assets/papers/jn-8-math-b-licheng-mid-2026/q21.png',  '第21题图：-6到6平面直角坐标系网格及顶点为A(-2,2)、B(-1,4)、C(-4,5)的△ABC', 330);
  setImg('math8b_lc_mid_26_q23',  'assets/papers/jn-8-math-b-licheng-mid-2026/q23.png',  '第23题图：三个Rt△ABC（∠C=90°）示意图，含两幅作图与一幅备用图', 620);
  setImg('math8b_lc_mid_26_q24',  'assets/papers/jn-8-math-b-licheng-mid-2026/q24.png',  '第24题图：包含图1、图2、图3（等边三角形旋转构造）与图4（等腰直角三角形旋转构造）的四联示意图', 660);

  // #438 jn-7-math-a-changqing-mid-2025 (17 PNGs)
  setImg('math7a_cq_mid_25_q2_a',    'assets/papers/jn-7-math-a-changqing-mid-2025/q2_a.png',    '第2题选项A图：竖直放置的三棱柱', 140);
  setImg('math7a_cq_mid_25_q2_b',    'assets/papers/jn-7-math-a-changqing-mid-2025/q2_b.png',    '第2题选项B图：竖直放置的圆柱', 140);
  setImg('math7a_cq_mid_25_q2_c',    'assets/papers/jn-7-math-a-changqing-mid-2025/q2_c.png',    '第2题选项C图：竖直放置的圆锥', 140);
  setImg('math7a_cq_mid_25_q2_d',    'assets/papers/jn-7-math-a-changqing-mid-2025/q2_d.png',    '第2题选项D图：竖直放置的长方体', 140);
  setImg('math7a_cq_mid_25_q6',      'assets/papers/jn-7-math-a-changqing-mid-2025/q6.png',      '第6题图：方格纸上写有“数、学、很、好、玩”五个字的无盖正方体展开图', 210);
  setImg('math7a_cq_mid_25_q8',      'assets/papers/jn-7-math-a-changqing-mid-2025/q8.png',      '第8题图：标有-1、a、0、1、b对应点位置的数轴', 360);
  setImg('math7a_cq_mid_25_q9',      'assets/papers/jn-7-math-a-changqing-mid-2025/q9.png',      '第9题图：图①与图②大长方形中放入4个相同小长方形后的阴影部分', 400);
  setImg('math7a_cq_mid_25_q12',     'assets/papers/jn-7-math-a-changqing-mid-2025/q12.png',     '第12题图：①平板弹墨线、②建筑工人砌墙、③会场摆直茶杯、④弯河道改直', 620);
  setImg('math7a_cq_mid_25_q15',     'assets/papers/jn-7-math-a-changqing-mid-2025/q15.png',     '第15题图：账号xuexiao的四组密码规律算式与无线网络图标', 400);
  setImg('math7a_cq_mid_25_q20',     'assets/papers/jn-7-math-a-changqing-mid-2025/q20.png',     '第20题图：刻度从-6到6的空白数轴', 540);
  setImg('math7a_cq_mid_25_q20_ans', 'assets/papers/jn-7-math-a-changqing-mid-2025/q20_ans.png', '第20题参考作图：数轴上标出-3、-5/2、0、-(-2)、|-3.5|、+5六个点', 540);
  setImg('math7a_cq_mid_25_q21',     'assets/papers/jn-7-math-a-changqing-mid-2025/q21.png',     '第21题图：由几个相同小正方体搭出的几何体及从正面、左边、上面看的空白方格纸', 660);
  setImg('math7a_cq_mid_25_q21_ans', 'assets/papers/jn-7-math-a-changqing-mid-2025/q21_ans.png', '第21题参考作图：从正面看（高2-1-3）、从左边看（高3-1）、从上面看（上3格下左2格）三视图', 660);
  setImg('math7a_cq_mid_25_q22',     'assets/papers/jn-7-math-a-changqing-mid-2025/q22.png',     '第22题图：长为m、宽为n的长方形空地，中心留出圆形喷泉区域，左右两边各留长b宽a的长方形休息区', 280);
  setImg('math7a_cq_mid_25_q24',     'assets/papers/jn-7-math-a-changqing-mid-2025/q24.png',     '第24题图：边长为1的正方形分割示意图①与图②', 460);
  setImg('math7a_cq_mid_25_q24_ans', 'assets/papers/jn-7-math-a-changqing-mid-2025/q24_ans.png', '第24题第(3)问参考图解：边长为1的正方形每次取剩余部分1/3的面积分割示意', 280);
  setImg('math7a_cq_mid_25_q25',     'assets/papers/jn-7-math-a-changqing-mid-2025/q25.png',     '第25题图：数轴上点A表示-1、点B表示3', 460);

  // #439 jn-8-math-b-changqing-mid-2026 (20 PNGs)
  setImg('math8b_cq_mid_26_q1_a',  'assets/papers/jn-8-math-b-changqing-mid-2026/q1_a.png',  '第1题选项A图：四方回字对称中国传统纹样', 150);
  setImg('math8b_cq_mid_26_q1_b',  'assets/papers/jn-8-math-b-changqing-mid-2026/q1_b.png',  '第1题选项B图：三向旋转对称传统几何纹样', 150);
  setImg('math8b_cq_mid_26_q1_c',  'assets/papers/jn-8-math-b-changqing-mid-2026/q1_c.png',  '第1题选项C图：左右轴对称如意云头纹样', 150);
  setImg('math8b_cq_mid_26_q1_d',  'assets/papers/jn-8-math-b-changqing-mid-2026/q1_d.png',  '第1题选项D图：非对称卷云祥云纹样', 160);
  setImg('math8b_cq_mid_26_q2_a',  'assets/papers/jn-8-math-b-changqing-mid-2026/q2_a.png',  '第2题选项A数轴图：-2处空心圆圈向右延伸（x > -2）', 220);
  setImg('math8b_cq_mid_26_q2_b',  'assets/papers/jn-8-math-b-changqing-mid-2026/q2_b.png',  '第2题选项B数轴图：-2处实心圆点向左延伸（x ≤ -2）', 220);
  setImg('math8b_cq_mid_26_q2_c',  'assets/papers/jn-8-math-b-changqing-mid-2026/q2_c.png',  '第2题选项C数轴图：-2处空心圆圈向左延伸（x < -2）', 220);
  setImg('math8b_cq_mid_26_q2_d',  'assets/papers/jn-8-math-b-changqing-mid-2026/q2_d.png',  '第2题选项D数轴图：-2处实心圆点向右延伸（x ≥ -2）', 220);
  setImg('math8b_cq_mid_26_q8',    'assets/papers/jn-8-math-b-changqing-mid-2026/q8.png',    '第8题图：△ABC绕点A逆时针旋转150°得到△AB′C′，B、C、B′三点共线', 320);
  setImg('math8b_cq_mid_26_q9',    'assets/papers/jn-8-math-b-changqing-mid-2026/q9.png',    '第9题图：直线l₁: y=x+n与直线l₂: y=kx+m交于第一象限点P（横坐标为3）', 340);
  setImg('math8b_cq_mid_26_q10',   'assets/papers/jn-8-math-b-changqing-mid-2026/q10.png',   '第10题图：Rt△OAB绕原点O依次顺时针旋转45°得到△OA₁B₁、△OA₂B₂示意图', 320);
  setImg('math8b_cq_mid_26_q13',   'assets/papers/jn-8-math-b-changqing-mid-2026/q13.png',   '第13题图：△ABC沿BC方向平移得到△DEF，连接AD后的双三角形阴影区域', 360);
  setImg('math8b_cq_mid_26_q15',   'assets/papers/jn-8-math-b-changqing-mid-2026/q15.png',   '第15题图：Rt△ABC内点P随△APB绕点A逆时针旋转60°得△AP′B′且C、P、P′、B′共线', 300);
  setImg('math8b_cq_mid_26_q18',   'assets/papers/jn-8-math-b-changqing-mid-2026/q18.png',   '第18题图：Rt△AMB绕点B顺时针旋转90°得到△CNB并连接AC', 320);
  setImg('math8b_cq_mid_26_q19',   'assets/papers/jn-8-math-b-changqing-mid-2026/q19.png',   '第19题图：平面直角坐标系网格（-5至5）中的△ABC（A(1,1)、B(4,2)、C(3,4)）', 360);
  setImg('math8b_cq_mid_26_q23',   'assets/papers/jn-8-math-b-changqing-mid-2026/q23.png',   '第23题图：棱长a正方体挖去棱长b正方体后切割成三块长方体的立体图(1)(2)(3)', 560);
  setImg('math8b_cq_mid_26_q24',   'assets/papers/jn-8-math-b-changqing-mid-2026/q24.png',   '第24题图：直线l₁与x轴交于A、与直线l₂交于B，直线l₂交坐标轴于C、D，连接AD', 360);
  setImg('math8b_cq_mid_26_q25_1', 'assets/papers/jn-8-math-b-changqing-mid-2026/q25_1.png', '第25题图1：共顶点等腰△ABC与等腰△ADE（AB=AC，AD=AE，∠BAC=∠DAE）', 260);
  setImg('math8b_cq_mid_26_q25_2', 'assets/papers/jn-8-math-b-changqing-mid-2026/q25_2.png', '第25题图2：等腰直角△ABC与△ADE中点D落在BC延长线上', 280);
  setImg('math8b_cq_mid_26_q25_3', 'assets/papers/jn-8-math-b-changqing-mid-2026/q25_3.png', '第25题图3：坐标系中M(4,0)、y轴动点N与MN下方等腰直角△NMP及线段OP', 280);

  // #440 jn-7-math-b-licheng-mid-2026 (20 PNGs)
  setImg('math7b_lc_mid_26_q1_a', 'assets/papers/jn-7-math-b-licheng-mid-2026/q1_a.png', '第1题选项A图：三角旋转纹饰图案A', 115);
  setImg('math7b_lc_mid_26_q1_b', 'assets/papers/jn-7-math-b-licheng-mid-2026/q1_b.png', '第1题选项B图：双环斜杠图案B', 100);
  setImg('math7b_lc_mid_26_q1_c', 'assets/papers/jn-7-math-b-licheng-mid-2026/q1_c.png', '第1题选项C图：涡旋风车纹样图案C', 115);
  setImg('math7b_lc_mid_26_q1_d', 'assets/papers/jn-7-math-b-licheng-mid-2026/q1_d.png', '第1题选项D图：辐射圆环方心图案D', 115);
  setImg('math7b_lc_mid_26_q4',   'assets/papers/jn-7-math-b-licheng-mid-2026/q4.png',   '第4题图：三位同学折叠△ABC得到线段AD的图①、图②、图③折纸示意图', 520);
  setImg('math7b_lc_mid_26_q5',   'assets/papers/jn-7-math-b-licheng-mid-2026/q5.png',   '第5题图：边长为5cm的正方形二维码示意图', 195);
  setImg('math7b_lc_mid_26_q6',   'assets/papers/jn-7-math-b-licheng-mid-2026/q6.png',   '第6题图：长方形纸条两侧折叠后满足AB∥CD并标出∠1与∠2的示意图', 260);
  setImg('math7b_lc_mid_26_q7',   'assets/papers/jn-7-math-b-licheng-mid-2026/q7.png',   '第7题图：长14厘米铁棒在4厘米处①截断并标出②③④⑤候选截点的示意图', 560);
  setImg('math7b_lc_mid_26_q8',   'assets/papers/jn-7-math-b-licheng-mid-2026/q8.png',   '第8题图：边长为a-4的正方形M与长为a-2、宽为a-6的长方形N示意图', 360);
  setImg('math7b_lc_mid_26_q9',   'assets/papers/jn-7-math-b-licheng-mid-2026/q9.png',   '第9题图：荡秋千实景与几何模型（OA⊥地面、BD⊥OA、CE⊥OA、∠BOC=90°）示意图', 310);
  setImg('math7b_lc_mid_26_q10',  'assets/papers/jn-7-math-b-licheng-mid-2026/q10.png',  '第10题图：Rt△ABC边BC上动点P关于直线AB、AC的对称点P₁、P₂及连线P₁P₂示意图', 240);
  setImg('math7b_lc_mid_26_q12',  'assets/papers/jn-7-math-b-licheng-mid-2026/q12.png',  '第12题图：Rt△ABC（∠C=90°）中AD平分∠BAC交BC于D的示意图', 220);
  setImg('math7b_lc_mid_26_q14',  'assets/papers/jn-7-math-b-licheng-mid-2026/q14.png',  '第14题图：抖空竹运动员姿势图1与平行线AB∥CD折线几何抽象图2', 310);
  setImg('math7b_lc_mid_26_q15',  'assets/papers/jn-7-math-b-licheng-mid-2026/q15.png',  '第15题图：AC=AB=BD且∠ABD=90°构成的△ABC与△BCD示意图', 240);
  setImg('math7b_lc_mid_26_q18',  'assets/papers/jn-7-math-b-licheng-mid-2026/q18.png',  '第18题图：AB∥CD且点E在BD上、标有∠1与∠2的四边形及三角形示意图', 200);
  setImg('math7b_lc_mid_26_q19',  'assets/papers/jn-7-math-b-licheng-mid-2026/q19.png',  '第19题图：△ABC中EF垂直平分AB交BC于E、AD⊥BC且D为CE中点的示意图', 210);
  setImg('math7b_lc_mid_26_q20',  'assets/papers/jn-7-math-b-licheng-mid-2026/q20.png',  '第20题图：14×6正方形网格中的竖直直线l与格点线段AB示意图', 380);
  setImg('math7b_lc_mid_26_q22',  'assets/papers/jn-7-math-b-licheng-mid-2026/q22.png',  '第22题图：完全平方拼图图1、大正方形ABCD分区S₁至S₄图2及阴影HMGD与EMC图3', 560);
  setImg('math7b_lc_mid_26_q23',  'assets/papers/jn-7-math-b-licheng-mid-2026/q23.png',  '第23题图：含图1、图2、图3及备用图的∠AOB=60°角平分线与平行线动点F四联图', 640);
  setImg('math7b_lc_mid_26_q24',  'assets/papers/jn-7-math-b-licheng-mid-2026/q24.png',  '第24题图：等腰直角△ABC中AD⊥AE且AD=AE的图1与备用图', 600);

  // #441 jn-7-math-b-zhangqiu-mid-2025 (17 PNGs)
  setImg('math7b_zq_mid_25_q6',    'assets/papers/jn-7-math-b-zhangqiu-mid-2025/q6.png',    '第6题图：青花瓷花瓶实物图①与抽象轮廓几何图②（AG∥EF，AB∥DE）', 440);
  setImg('math7b_zq_mid_25_q8',    'assets/papers/jn-7-math-b-zhangqiu-mid-2025/q8.png',    '第8题图：折叠拦道闸实物图1与抽象几何图2（BA⊥AE，CD∥AE）', 520);
  setImg('math7b_zq_mid_25_q12',   'assets/papers/jn-7-math-b-zhangqiu-mid-2025/q12.png',   '第12题图：躺椅实物图与简化结构示意图（AB∥CD，DM∥OE，OE⊥OF）', 520);
  setImg('math7b_zq_mid_25_q13',   'assets/papers/jn-7-math-b-zhangqiu-mid-2025/q13.png',   '第13题图：劳动实践基地图1与边长为m、n两正方形重叠模型图2', 500);
  setImg('math7b_zq_mid_25_q15',   'assets/papers/jn-7-math-b-zhangqiu-mid-2025/q15.png',   '第15题图：平行线AB∥CD∥EF、AE平分∠BAC与AC⊥CE含∠1至∠4示意图', 360);
  setImg('math7b_zq_mid_25_q19',   'assets/papers/jn-7-math-b-zhangqiu-mid-2025/q19.png',   '第19题表：摸球试验统计数据表（摸球次数n、摸到白球次数m与频率m/n）', 560);
  setImg('math7b_zq_mid_25_q20',   'assets/papers/jn-7-math-b-zhangqiu-mid-2025/q20.png',   '第20题图：AB∥EF、EP⊥EQ与∠1、∠2、∠3证明填空几何图', 360);
  setImg('math7b_zq_mid_25_q21_1', 'assets/papers/jn-7-math-b-zhangqiu-mid-2025/q21_1.png', '第21题图1：四边形ABCD中点E在BC上、点F在AE上连接DF示意图', 300);
  setImg('math7b_zq_mid_25_q21_2', 'assets/papers/jn-7-math-b-zhangqiu-mid-2025/q21_2.png', '第21题图2：路灯维护工程车工作示意图（工作篮底部与支撑平台平行及∠1、∠2、∠3）', 420);
  setImg('math7b_zq_mid_25_q22',   'assets/papers/jn-7-math-b-zhangqiu-mid-2025/q22.png',   '第22题图：图1回字形福建土楼与图2山西大院实景图及占地面积尺寸示意图', 560);
  setImg('math7b_zq_mid_25_q23',   'assets/papers/jn-7-math-b-zhangqiu-mid-2025/q23.png',   '第23题图：点A在EF上、点P和Q在BC上，EQ交AB于M交FP于N，FP交AC于G', 380);
  setImg('math7b_zq_mid_25_q24_1', 'assets/papers/jn-7-math-b-zhangqiu-mid-2025/q24_1.png', '第24题素材图与任务1拼法①②③④等面积法验证乘法公式示意图', 580);
  setImg('math7b_zq_mid_25_q24_2', 'assets/papers/jn-7-math-b-zhangqiu-mid-2025/q24_2.png', '第24题任务2图：四张长方形纸片围成大正方形与中间阴影小正方形拼图', 260);
  setImg('math7b_zq_mid_25_q24_4', 'assets/papers/jn-7-math-b-zhangqiu-mid-2025/q24_4.png', '第24题任务4图：边长a的正方形ABCD与边长b的正方形EFGH阴影部分示意图', 300);
  setImg('math7b_zq_mid_25_q25_1', 'assets/papers/jn-7-math-b-zhangqiu-mid-2025/q25_1.png', '第25题图1：直线EF分别交AB、CD于E、F，EM平分∠AEF交CD于M', 340);
  setImg('math7b_zq_mid_25_q25_2', 'assets/papers/jn-7-math-b-zhangqiu-mid-2025/q25_2.png', '第25题图2：点G在点F右侧，EH平分∠FEG交CD于H，过H作HN∥EM交AB于N', 340);
  setImg('math7b_zq_mid_25_q25_3', 'assets/papers/jn-7-math-b-zhangqiu-mid-2025/q25_3.png', '第25题备用图：直线AB、CD、截线EF与角平分线EM基础框架图', 340);

  // #442 jn-7-math-b-changqing-fin-2025 (26 PNGs)
  setImg('math7b_cq_fin_25_q1_a',  'assets/papers/jn-7-math-b-changqing-fin-2025/q1_a.png',  '第1题选项A图：正面双手举重体育运动图标', 140);
  setImg('math7b_cq_fin_25_q1_b',  'assets/papers/jn-7-math-b-changqing-fin-2025/q1_b.png',  '第1题选项B图：侧身托球投篮体育运动图标', 140);
  setImg('math7b_cq_fin_25_q1_c',  'assets/papers/jn-7-math-b-changqing-fin-2025/q1_c.png',  '第1题选项C图：侧坐划船体育运动图标', 160);
  setImg('math7b_cq_fin_25_q1_d',  'assets/papers/jn-7-math-b-changqing-fin-2025/q1_d.png',  '第1题选项D图：骑自行车体育运动图标', 150);
  setImg('math7b_cq_fin_25_q4',    'assets/papers/jn-7-math-b-changqing-fin-2025/q4.png',    '第4题图：吸管杯结构示意图（AB∥CD，PN∥AB，吸管底端M在CD上并在P处折弯）', 320);
  setImg('math7b_cq_fin_25_q5',    'assets/papers/jn-7-math-b-changqing-fin-2025/q5.png',    '第5题图：共线底边A-D-C-F上的△ABC与△DEF', 340);
  setImg('math7b_cq_fin_25_q6',    'assets/papers/jn-7-math-b-changqing-fin-2025/q6.png',    '第6题图：Rt△ABC中以A、B为圆心作垂直平分线MN交BC于D并连接AD', 360);
  setImg('math7b_cq_fin_25_q7',    'assets/papers/jn-7-math-b-changqing-fin-2025/q7.png',    '第7题图：测量A、B间距离的方案Ⅰ（图1）与方案Ⅱ（图2）示意图', 480);
  setImg('math7b_cq_fin_25_q8',    'assets/papers/jn-7-math-b-changqing-fin-2025/q8.png',    '第8题图：等腰△ABC底边AB上的中线CD与∠ABC平分线BE交于点E', 320);
  setImg('math7b_cq_fin_25_q9',    'assets/papers/jn-7-math-b-changqing-fin-2025/q9.png',    '第9题图：长方形ABCD动点E示意图（图1）与△ABE面积S随时间t变化折线图（图2）', 480);
  setImg('math7b_cq_fin_25_q12',   'assets/papers/jn-7-math-b-changqing-fin-2025/q12.png',   '第12题图：关于直线l对称的△ABC与△DEF', 280);
  setImg('math7b_cq_fin_25_q13',   'assets/papers/jn-7-math-b-changqing-fin-2025/q13.png',   '第13题图：3×3正方形网格飞镖游戏板阴影区域图', 240);
  setImg('math7b_cq_fin_25_q14',   'assets/papers/jn-7-math-b-changqing-fin-2025/q14.png',   '第14题数据表：轿车行驶路程s（km）与油箱剩余油量Q（L）对应表', 520);
  setImg('math7b_cq_fin_25_q15',   'assets/papers/jn-7-math-b-changqing-fin-2025/q15.png',   '第15题图：△ABC中D为AB中点，动点P在AC上、动点Q在BC上构成△PDQ', 320);
  setImg('math7b_cq_fin_25_q18',   'assets/papers/jn-7-math-b-changqing-fin-2025/q18.png',   '第18题图：Rt△ABC内点D、E在AB上，F在BC上，G在AC上', 320);
  setImg('math7b_cq_fin_25_q19',   'assets/papers/jn-7-math-b-changqing-fin-2025/q19.png',   '第19题图：9×9正方形网格中的△ABC与水平直线MN', 340);
  setImg('math7b_cq_fin_25_q20',   'assets/papers/jn-7-math-b-changqing-fin-2025/q20.png',   '第20题图：共顶点C的交叉三角形△ACB与△ECD', 320);
  setImg('math7b_cq_fin_25_q21',   'assets/papers/jn-7-math-b-changqing-fin-2025/q21.png',   '第21题图：20等分转盘（红2份、绿4份、黄5份、无色9份）', 300);
  setImg('math7b_cq_fin_25_q22',   'assets/papers/jn-7-math-b-changqing-fin-2025/q22.png',   '第22题图：甲、乙两龙舟队划行路程y（米）与划行时间x（分）图象', 420);
  setImg('math7b_cq_fin_25_q23_1', 'assets/papers/jn-7-math-b-changqing-fin-2025/q23_1.png', '第23题图1：Rt△ABC及边AC上的动点P', 260);
  setImg('math7b_cq_fin_25_q23_2', 'assets/papers/jn-7-math-b-changqing-fin-2025/q23_2.png', '第23题图2：Rt△ABC上的双动点P、Q与Rt△DEF对比图', 400);
  setImg('math7b_cq_fin_25_q24_1', 'assets/papers/jn-7-math-b-changqing-fin-2025/q24_1.png', '第24题图1：边长为a+b的正方形面积分割图', 240);
  setImg('math7b_cq_fin_25_q24_2', 'assets/papers/jn-7-math-b-changqing-fin-2025/q24_2.png', '第24题图2：两块全等直角三角板A、O、D共线摆放并连接AC、BD', 280);
  setImg('math7b_cq_fin_25_q25_1', 'assets/papers/jn-7-math-b-changqing-fin-2025/q25_1.png', '第25题图1：两块45°直角三角板共顶点B且D、B、C共线摆放', 280);
  setImg('math7b_cq_fin_25_q25_2', 'assets/papers/jn-7-math-b-changqing-fin-2025/q25_2.png', '第25题图2：三角板DBE绕点B顺时针旋转后连接AD、CE', 280);
  setImg('math7b_cq_fin_25_q25_3', 'assets/papers/jn-7-math-b-changqing-fin-2025/q25_3.png', '第25题图3：四边形ABCD中∠BAD=90°、AB=AD、∠ACD=45°', 300);

  // #444 jn-7-math-b-changqing-mid-2026 (24 PNGs)
  setImg('math7b_cq_mid_26_q5',    'assets/papers/jn-7-math-b-changqing-mid-2026/q5.png',    '第5题图：平行线AB∥CD被截线EF所截，EB平分∠FED，标注∠1与∠2', 320);
  setImg('math7b_cq_mid_26_q6',    'assets/papers/jn-7-math-b-changqing-mid-2026/q6.png',    '第6题图：嘉嘉与淇淇玩跷跷板示意图，支点O、水平虚线CD及两端竖直线段', 380);
  setImg('math7b_cq_mid_26_q7',    'assets/papers/jn-7-math-b-changqing-mid-2026/q7.png',    '第7题图：角平分仪ABCD置于∠PRQ上，点A与顶点R重合，过A、C画射线AE', 280);
  setImg('math7b_cq_mid_26_q8',    'assets/papers/jn-7-math-b-changqing-mid-2026/q8.png',    '第8题图：天然气主管道直线l同侧的A、B两个小区位置示意图', 280);
  setImg('math7b_cq_mid_26_q8_a',  'assets/papers/jn-7-math-b-changqing-mid-2026/q8_a.png',  '第8题选项A图：过A、B两点的直线斜交主管道l', 210);
  setImg('math7b_cq_mid_26_q8_b',  'assets/papers/jn-7-math-b-changqing-mid-2026/q8_b.png',  '第8题选项B图：连接AB并过点B向主管道l作垂线段', 210);
  setImg('math7b_cq_mid_26_q8_c',  'assets/papers/jn-7-math-b-changqing-mid-2026/q8_c.png',  '第8题选项C图：连接AB并过点A向主管道l作垂线段', 210);
  setImg('math7b_cq_mid_26_q8_d',  'assets/papers/jn-7-math-b-changqing-mid-2026/q8_d.png',  '第8题选项D图：过点B向l作垂线段并沿直角折线连接B与A', 210);
  setImg('math7b_cq_mid_26_q9',    'assets/papers/jn-7-math-b-changqing-mid-2026/q9.png',    '第9题图：四边形ABCD与延长线上点F，DE平分∠ADC交BC于E，连接AD、AF', 340);
  setImg('math7b_cq_mid_26_q12',   'assets/papers/jn-7-math-b-changqing-mid-2026/q12.png',   '第12题图：共边AB的△ABC与△ABD（AC=AD）', 310);
  setImg('math7b_cq_mid_26_q13',   'assets/papers/jn-7-math-b-changqing-mid-2026/q13.png',   '第13题图：4×4小正方形飞镖游戏板及其6个半格阴影三角形区域', 270);
  setImg('math7b_cq_mid_26_q14',   'assets/papers/jn-7-math-b-changqing-mid-2026/q14.png',   '第14题图：△ABC内部点P满足BP平分∠ABC且AP⊥BP，连接PC', 340);
  setImg('math7b_cq_mid_26_q15',   'assets/papers/jn-7-math-b-changqing-mid-2026/q15.png',   '第15题图：直线MN⊥PQ于O，∠BAO与∠OAG的角平分线分别交∠BOQ平分线所在直线于E、F', 340);
  setImg('math7b_cq_mid_26_q18',   'assets/papers/jn-7-math-b-changqing-mid-2026/q18.png',   '第18题图：△ABC中AD⊥BC于D，AE平分∠DAC', 330);
  setImg('math7b_cq_mid_26_q19',   'assets/papers/jn-7-math-b-changqing-mid-2026/q19.png',   '第19题图：AB∥CD，F在CD上，AF延长线与BC延长线交于E，标注∠1、∠2、∠3、∠4', 340);
  setImg('math7b_cq_mid_26_q21',   'assets/papers/jn-7-math-b-changqing-mid-2026/q21.png',   '第21题图：三幅8×8空白正方形网格中的格点△ABC（图①、图②、图③）', 580);
  setImg('math7b_cq_mid_26_q22',   'assets/papers/jn-7-math-b-changqing-mid-2026/q22.png',   '第22题图：共线四点A、B、C、D构成的△EAC与△FBD（EA∥FB）', 340);
  setImg('math7b_cq_mid_26_q23',   'assets/papers/jn-7-math-b-changqing-mid-2026/q23.png',   '第23题图：等边△ABC与射线BC上的动点P、Q示意图及备用图', 540);
  setImg('math7b_cq_mid_26_q24_1', 'assets/papers/jn-7-math-b-changqing-mid-2026/q24_1.png', '第24题图1：平行线AB∥CD间的折线EF—FG示意图', 300);
  setImg('math7b_cq_mid_26_q24_2', 'assets/papers/jn-7-math-b-changqing-mid-2026/q24_2.png', '第24题图2：直线AB∥CD，∠PFQ=∠EFG=90°，直线MN∥FG交FQ于点K', 320);
  setImg('math7b_cq_mid_26_q24_3', 'assets/papers/jn-7-math-b-changqing-mid-2026/q24_3.png', '第24题图3：在图2基础上满足∠NKQ=∠AEF探究∠CPF与∠EFK的关系', 320);
  setImg('math7b_cq_mid_26_q25_1', 'assets/papers/jn-7-math-b-changqing-mid-2026/q25_1.png', '第25题图①：直线m上三点D、A、E与AB⊥AC的一线三垂直模型', 290);
  setImg('math7b_cq_mid_26_q25_2', 'assets/papers/jn-7-math-b-changqing-mid-2026/q25_2.png', '第25题图②：直线m上三点D、A、E与钝角∠BDA=∠AEC=∠BAC的一线三等角模型', 310);
  setImg('math7b_cq_mid_26_q25_3', 'assets/papers/jn-7-math-b-changqing-mid-2026/q25_3.png', '第25题图③：锐角∠BDA=∠AEC中点A沿DE运动、点C沿EF运动的动点全等示意图', 310);

  // #445 jn-9-math-a-changqing-mid-2026 (23 PNGs)
  setImg('math9a_cq_mid_26_q1_stem', 'assets/papers/jn-9-math-a-changqing-mid-2026/q1_stem.png', '第1题立体图：水平放置带顶部前后贯通凹槽的月壤砖', 280);
  setImg('math9a_cq_mid_26_q1_a',    'assets/papers/jn-9-math-a-changqing-mid-2026/q1_a.png',    '第1题选项A图：实线矩形中间带一条水平实线', 130);
  setImg('math9a_cq_mid_26_q1_b',    'assets/papers/jn-9-math-a-changqing-mid-2026/q1_b.png',    '第1题选项B图：实线矩形中间带一条水平虚线', 130);
  setImg('math9a_cq_mid_26_q1_c',    'assets/papers/jn-9-math-a-changqing-mid-2026/q1_c.png',    '第1题选项C图：上半部外框虚线、下半部实线矩形', 130);
  setImg('math9a_cq_mid_26_q1_d',    'assets/papers/jn-9-math-a-changqing-mid-2026/q1_d.png',    '第1题选项D图：无内部线条的实线矩形', 130);
  setImg('math9a_cq_mid_26_q3',      'assets/papers/jn-9-math-a-changqing-mid-2026/q3.png',      '第3题图：相似四边形ABCD与四边形EFGH（∠B=70°，∠E=80°，∠G=90°）', 360);
  setImg('math9a_cq_mid_26_q7',      'assets/papers/jn-9-math-a-changqing-mid-2026/q7.png',      '第7题图：竖向花艺造型黄金分割示意（花材高AC、花器高BC、整体高AB）', 210);
  setImg('math9a_cq_mid_26_q8',      'assets/papers/jn-9-math-a-changqing-mid-2026/q8.png',      '第8题图：正面分别印有甲骨文美、丽、山、河的四张卡片', 420);
  setImg('math9a_cq_mid_26_q9',      'assets/papers/jn-9-math-a-changqing-mid-2026/q9.png',      '第9题图：等边△ABC三边上的点D、E、F连线构△BDF与△CED', 220);
  setImg('math9a_cq_mid_26_q10',     'assets/papers/jn-9-math-a-changqing-mid-2026/q10.png',     '第10题图：抛物线y=ax²+bx+c过点A(5,0)交y轴于C，对称轴x=2，顶点M连CM、AM', 280);
  setImg('math9a_cq_mid_26_q14',     'assets/papers/jn-9-math-a-changqing-mid-2026/q14.png',     '第14题图：等腰直角△EFG（∠FEG=90°）内接矩形ABCD', 300);
  setImg('math9a_cq_mid_26_q15',     'assets/papers/jn-9-math-a-changqing-mid-2026/q15.png',     '第15题图：正方形ABCD中E、F为AB三等分点，P为对角线AC上动点', 250);
  setImg('math9a_cq_mid_26_q17',     'assets/papers/jn-9-math-a-changqing-mid-2026/q17.png',     '第17题图：平行线a∥b∥c分别交直线m、n于A、B、C与D、E、F', 320);
  setImg('math9a_cq_mid_26_q18',     'assets/papers/jn-9-math-a-changqing-mid-2026/q18.png',     '第18题图：△ABC中点D、E分别在AB、AC上并连接DE', 300);
  setImg('math9a_cq_mid_26_q19',     'assets/papers/jn-9-math-a-changqing-mid-2026/q19.png',     '第19题图：平面直角坐标系网格中的△ABC（A(-3,1)、B(-2,-2)、C(-1,2)）', 350);
  setImg('math9a_cq_mid_26_q20',     'assets/papers/jn-9-math-a-changqing-mid-2026/q20.png',     '第20题图：图1长清园博园景观桥实景与图2抛物线桥拱截面OBA坐标系', 520);
  setImg('math9a_cq_mid_26_q21',     'assets/papers/jn-9-math-a-changqing-mid-2026/q21.png',     '第21题图：初中生平均每天睡眠时间条形统计图与扇形统计图', 560);
  setImg('math9a_cq_mid_26_q22_123', 'assets/papers/jn-9-math-a-changqing-mid-2026/q22_123.png', '第22题图1-3：利用影子、利用镜子、利用标杆测量操场旗杆高度示意图', 620);
  setImg('math9a_cq_mid_26_q22_4',   'assets/papers/jn-9-math-a-changqing-mid-2026/q22_4.png',   '第22题图4：园博园孔子像实景与两次平移标杆测量雕塑高度示意图', 520);
  setImg('math9a_cq_mid_26_q24',     'assets/papers/jn-9-math-a-changqing-mid-2026/q24.png',     '第24题图：抛物线y=ax²+bx+3过A、B、C及动点M垂线交BC于N、交抛物线于P与备用图', 480);
  setImg('math9a_cq_mid_26_q25_1',   'assets/papers/jn-9-math-a-changqing-mid-2026/q25_1.png',   '第25题图1：正方形ABCD中△CDE沿CE对称得△CFE，延长EF交AB于P并连接PC', 260);
  setImg('math9a_cq_mid_26_q25_2',   'assets/papers/jn-9-math-a-changqing-mid-2026/q25_2.png',   '第25题图2：正方形ABCD中DE/AE=3/2，连接AC交EF于点G', 260);
  setImg('math9a_cq_mid_26_q25_3',   'assets/papers/jn-9-math-a-changqing-mid-2026/q25_3.png',   '第25题图3：正方形ABCD中BD交CE于M，连接BF并延长交AD于N', 260);

  // #446 jn-8-math-b-changqing-fin-2026 (20 PNGs)
  setImg('math8b_cq_fin_26_q1_a',  'assets/papers/jn-8-math-b-changqing-fin-2026/q1_a.png',  '第1题选项A图：四周12个触点对称排布的地球网络人工智能图标', 150);
  setImg('math8b_cq_fin_26_q1_b',  'assets/papers/jn-8-math-b-changqing-fin-2026/q1_b.png',  '第1题选项B图：人头侧面剪影与脑部电路人工智能图标', 150);
  setImg('math8b_cq_fin_26_q1_c',  'assets/papers/jn-8-math-b-changqing-fin-2026/q1_c.png',  '第1题选项C图：工业机械臂人工智能图标', 150);
  setImg('math8b_cq_fin_26_q1_d',  'assets/papers/jn-8-math-b-changqing-fin-2026/q1_d.png',  '第1题选项D图：多边形折面大脑人工智能图标', 150);
  setImg('math8b_cq_fin_26_q2',    'assets/papers/jn-8-math-b-changqing-fin-2026/q2.png',    '第2题图：数轴上标有刻度-3至3以及有理数m（在-3与-2之间）、n（在1与2之间）的位置', 340);
  setImg('math8b_cq_fin_26_q6',    'assets/papers/jn-8-math-b-changqing-fin-2026/q6.png',    '第6题图：图1为菱形中国结装饰实物图，图2为对角线AC、BD相交的菱形ABCD示意图', 440);
  setImg('math8b_cq_fin_26_q8',    'assets/papers/jn-8-math-b-changqing-fin-2026/q8.png',    '第8题图：矩形ABCD的对角线AC、BD交于点O', 300);
  setImg('math8b_cq_fin_26_q9',    'assets/papers/jn-8-math-b-changqing-fin-2026/q9.png',    '第9题图：△ABC绕点C顺时针旋转90°得到△EDC，点A、D、E在同一直线上', 300);
  setImg('math8b_cq_fin_26_q10',   'assets/papers/jn-8-math-b-changqing-fin-2026/q10.png',   '第10题图：正方形ABCD中E为AB中点，M在BC上、N在CD上，连接EM、MN、NA', 280);
  setImg('math8b_cq_fin_26_q13',   'assets/papers/jn-8-math-b-changqing-fin-2026/q13.png',   '第13题图：图1为跷跷板实物图，图2为Rt△ABC及中位线支撑杆EF示意图', 440);
  setImg('math8b_cq_fin_26_q14',   'assets/papers/jn-8-math-b-changqing-fin-2026/q14.png',   '第14题图：一次函数y=kx+b的图象经过点(2, 3)且随x增大而增大', 280);
  setImg('math8b_cq_fin_26_q15',   'assets/papers/jn-8-math-b-changqing-fin-2026/q15.png',   '第15题图：坐标系内菱形ABCD及CD垂直平分线MN的尺规作图痕迹（经过点A交CD于E，连接BE）', 320);
  setImg('math8b_cq_fin_26_q18',   'assets/papers/jn-8-math-b-changqing-fin-2026/q18.png',   '第18题图：菱形ABCD中点E、F分别在BC、CD上，连接AE、AF', 300);
  setImg('math8b_cq_fin_26_q20',   'assets/papers/jn-8-math-b-changqing-fin-2026/q20.png',   '第20题图：14×10方格纸中的格点三角形△ABC与定点O', 420);
  setImg('math8b_cq_fin_26_q21',   'assets/papers/jn-8-math-b-changqing-fin-2026/q21.png',   '第21题图：△ABC中D在AB上、F为AC中点，CE∥AB交DF延长线于E，连接AE、CD', 360);
  setImg('math8b_cq_fin_26_q23',   'assets/papers/jn-8-math-b-changqing-fin-2026/q23.png',   '第23题图：在线段AB同侧分别以AB、BE为边作正方形ABCD与正方形BEFG，连接DE、BD', 280);
  setImg('math8b_cq_fin_26_q24',   'assets/papers/jn-8-math-b-changqing-fin-2026/q24.png',   '第24题图：直角梯形ABCD（AB∥CD，∠ADC=90°）中动点P在AB上、动点Q在BC上', 340);
  setImg('math8b_cq_fin_26_q25_1', 'assets/papers/jn-8-math-b-changqing-fin-2026/q25_1.png', '第25题图1与图2：图1为Rt△ABC斜边中线OB，图2为延长BO至D构造虚线矩形ABCD', 460);
  setImg('math8b_cq_fin_26_q25_2', 'assets/papers/jn-8-math-b-changqing-fin-2026/q25_2.png', '第25题图(3)：Rt△ABC中BD为斜边中线，CE⊥BD于E，AF∥BD交CE延长线于F且FG=BD，连接BG、DF', 340);
  setImg('math8b_cq_fin_26_q25_3', 'assets/papers/jn-8-math-b-changqing-fin-2026/q25_3.png', '第25题图(4)：四边形ABCD中∠BAD=∠BCD=90°，E为BD中点，连接AC、AE', 320);

  // #447 jn-9-chem-a-shizhong-fin-2026 (16 PNGs)
  setImg('chem9a_sz_fin_26_q4_a',      'assets/papers/jn-9-chem-a-shizhong-fin-2026/q4_a.png',      '第4题选项A消防安全标志：禁止吸烟（红圈斜杠与香烟图案）', 160);
  setImg('chem9a_sz_fin_26_q4_b',      'assets/papers/jn-9-chem-a-shizhong-fin-2026/q4_b.png',      '第4题选项B消防安全标志：禁止烟火（红圈斜杠与燃着火柴图案）', 160);
  setImg('chem9a_sz_fin_26_q4_c',      'assets/papers/jn-9-chem-a-shizhong-fin-2026/q4_c.png',      '第4题选项C消防安全标志：禁止燃放鞭炮（红圈斜杠与燃放鞭炮图案）', 160);
  setImg('chem9a_sz_fin_26_q4_d',      'assets/papers/jn-9-chem-a-shizhong-fin-2026/q4_d.png',      '第4题选项D消防安全标志：禁止存放易燃物（红圈斜杠与油桶火焰图案）', 160);
  setImg('chem9a_sz_fin_26_q6',        'assets/papers/jn-9-chem-a-shizhong-fin-2026/q6.png',        '第6题图：铈元素周期表信息格（58 Ce 铈 140.1）与铈原子结构示意图（+58，2 8 18 20 8 2）', 460);
  setImg('chem9a_sz_fin_26_q12',       'assets/papers/jn-9-chem-a-shizhong-fin-2026/q12.png',       '第12题图：探究燃烧条件的微型实验装置（H₂O₂溶液注射器、通入CO₂、MnO₂、80℃热水烧杯、U形管红磷与白磷、湿棉花）', 560);
  setImg('chem9a_sz_fin_26_q13',       'assets/papers/jn-9-chem-a-shizhong-fin-2026/q13.png',       '第13题图：四组实验装置①气密性检查、②双注射器炭粉燃烧、③电解水装置（a接+、b接−、中间管c）、④5%与10% H₂O₂催化对比', 600);
  setImg('chem9a_sz_fin_26_q14',       'assets/papers/jn-9-chem-a-shizhong-fin-2026/q14.png',       '第14题图：芯片材料高纯硅工业制备流程图（石英砂→粗硅→SiHCl₃(粗)→SiHCl₃(纯)→Si及HCl、H₂双循环回路）', 620);
  setImg('chem9a_sz_fin_26_q16_mic',   'assets/papers/jn-9-chem-a-shizhong-fin-2026/q16_mic.png',   '第16题(2)④图：氮化钴催化加热条件下CO₂与H₂转化为甲醇和水的微观模拟示意图（甲、乙、丙、丁及氢、氧、碳原子图例）', 580);
  setImg('chem9a_sz_fin_26_q17_app',   'assets/papers/jn-9-chem-a-shizhong-fin-2026/q17_app.png',   '第17题(2)图：自制CO模拟工业炼铁A～F六级串联实验装置（稀盐酸/石灰石、饱和碳酸氢钠溶液、浓硫酸、炭粉、氧化铁、氢氧化钠溶液）', 660);
  setImg('chem9a_sz_fin_26_q18_1',     'assets/papers/jn-9-chem-a-shizhong-fin-2026/q18_1.png',     '第18题(1)图：H形连通双试管探究NaOH溶液与浓盐酸反应装置（a管NaOH溶液/酚酞/pH传感器，b管滴加浓盐酸）', 380);
  setImg('chem9a_sz_fin_26_q18_3',     'assets/papers/jn-9-chem-a-shizhong-fin-2026/q18_3.png',     '第18题(3)图：测定变质氢氧化钠固体中碳酸钠质量分数A～E串联装置（碱石灰、样品与足量稀H₂SO₄、浓硫酸、NaOH浓溶液、澄清石灰水）', 660);
  setImg('chem9a_sz_fin_26_q19_flow',  'assets/papers/jn-9-chem-a-shizhong-fin-2026/q19_flow.png',  '第19题Ⅱ图：KNO₃化肥样品A成分探究流程图（加Ba(OH)₂过滤得气体B、滤液C、沉淀D及后续检验步骤Ⅱ～Ⅳ）', 640);
  setImg('chem9a_sz_fin_26_q20_sol',   'assets/papers/jn-9-chem-a-shizhong-fin-2026/q20_sol.png',   '第20题(2)图：硝酸钾和氯化钾的溶解度曲线（标注t₁℃时硝酸钾溶解度为25g及交点t₂℃）', 380);
  setImg('chem9a_sz_fin_26_q20_mg',    'assets/papers/jn-9-chem-a-shizhong-fin-2026/q20_mg.png',    '第20题(3)图：海水或卤水经Ⅰ熟石灰、Ⅱ盐酸、Ⅲ通电提取金属镁工艺流程图', 580);
  setImg('chem9a_sz_fin_26_q20_curve', 'assets/papers/jn-9-chem-a-shizhong-fin-2026/q20_curve.png', '第20题(4)图：向氯化镁溶液加入Ca(OH)₂溶液生成沉淀质量关系折线图（拐点A(m₁, 5.8)与平台点B(m₂, 5.8)）', 380);

  // #448 jn-9-chem-a-lixia-mid-2026 (18 PNGs)
  setImg('chem9a_lx_mid_26_q1_a', 'assets/papers/jn-9-chem-a-lixia-mid-2026/q1_a.png', '第1题选项A图：倾倒液体（瓶塞正放在桌面上）', 155);
  setImg('chem9a_lx_mid_26_q1_b', 'assets/papers/jn-9-chem-a-lixia-mid-2026/q1_b.png', '第1题选项B图：取用固体粉末（试管横放、药匙送入底部）', 165);
  setImg('chem9a_lx_mid_26_q1_c', 'assets/papers/jn-9-chem-a-lixia-mid-2026/q1_c.png', '第1题选项C图：加热液体（试管内液体体积超过1/3）', 155);
  setImg('chem9a_lx_mid_26_q1_d', 'assets/papers/jn-9-chem-a-lixia-mid-2026/q1_d.png', '第1题选项D图：读取量筒内液体体积（视线水平对准凹液面上沿）', 135);
  setImg('chem9a_lx_mid_26_q2_a', 'assets/papers/jn-9-chem-a-lixia-mid-2026/q2_a.png', '第2题选项A图：绿色植物光合作用', 150);
  setImg('chem9a_lx_mid_26_q2_b', 'assets/papers/jn-9-chem-a-lixia-mid-2026/q2_b.png', '第2题选项B图：冰雪融化', 150);
  setImg('chem9a_lx_mid_26_q2_c', 'assets/papers/jn-9-chem-a-lixia-mid-2026/q2_c.png', '第2题选项C图：镁条燃烧', 140);
  setImg('chem9a_lx_mid_26_q2_d', 'assets/papers/jn-9-chem-a-lixia-mid-2026/q2_d.png', '第2题选项D图：钢铁生锈', 145);
  setImg('chem9a_lx_mid_26_q4',   'assets/papers/jn-9-chem-a-lixia-mid-2026/q4.png',   '第4题图：氟元素在周期表中的信息格（9 F 氟 19.00）及氟原子结构示意图（+9 2 7）', 260);
  setImg('chem9a_lx_mid_26_q8',   'assets/papers/jn-9-chem-a-lixia-mid-2026/q8.png',   '第8题图：《本草纲目》三七植物插图', 180);
  setImg('chem9a_lx_mid_26_q10',  'assets/papers/jn-9-chem-a-lixia-mid-2026/q10.png',  '第10题图：家用燃料变迁示意图（柴草→蜂窝煤→液化石油气→天然气）', 620);
  setImg('chem9a_lx_mid_26_q12',  'assets/papers/jn-9-chem-a-lixia-mid-2026/q12.png',  '第12题图：甲醇燃烧反应微观过程示意图（甲+乙—点燃→丙+丁，附氢、氧、碳原子图例）', 580);
  setImg('chem9a_lx_mid_26_q14',  'assets/papers/jn-9-chem-a-lixia-mid-2026/q14.png',  '第14题图：图1红磷燃烧测定空气中氧气体积分数装置与图2集气瓶内氧气体积分数随时间变化曲线（平台约8.6%）', 580);
  setImg('chem9a_lx_mid_26_q15',  'assets/papers/jn-9-chem-a-lixia-mid-2026/q15.png',  '第15题图：密闭容器中1.00g CO₂和H₂混合物反应总质量及生成物H₂O（0.72g）、X（m）质量随时间变化曲线', 320);
  setImg('chem9a_lx_mid_26_q17',  'assets/papers/jn-9-chem-a-lixia-mid-2026/q17.png',  '第17题图：新职业“电解水制氢工”示意图与（1）②电解水装置示意图（负极a/A、正极B/b、电极）', 560);
  setImg('chem9a_lx_mid_26_q18',  'assets/papers/jn-9-chem-a-lixia-mid-2026/q18.png',  '第18题图：中国空间站示意图与固体燃料氧气发生器（氧烛）实物图', 540);
  setImg('chem9a_lx_mid_26_q19',  'assets/papers/jn-9-chem-a-lixia-mid-2026/q19.png',  '第19题图：（1）实验室制取氧气发生与收集装置（A～E）；（2）过氧化氢制氧与燃烧条件探究装置（甲、乙）', 640);
  setImg('chem9a_lx_mid_26_q20',  'assets/papers/jn-9-chem-a-lixia-mid-2026/q20.png',  '第20题图：（1）硝酸钾溶液性质实验过程（a～d）；（2）配制硝酸钾溶液步骤（Ⅰ～Ⅵ）；（3）验证质量守恒定律装置（A、B）', 660);

  // #449 jn-9-chem-a-lixia-fin-2026 (14 PNGs)
  setImg('chem9a_lx_fin_26_q1',   'assets/papers/jn-9-chem-a-lixia-fin-2026/q1.png',   '第1题图：济南轨道交通4号线地铁列车实景图', 320);
  setImg('chem9a_lx_fin_26_q4_a', 'assets/papers/jn-9-chem-a-lixia-fin-2026/q4_a.png', '第4题选项A图：加热液体（试管倾斜45°、液体不超过1/3、外焰加热）', 150);
  setImg('chem9a_lx_fin_26_q4_b', 'assets/papers/jn-9-chem-a-lixia-fin-2026/q4_b.png', '第4题选项B图：稀释浓硫酸（将水倒入盛有浓硫酸的烧杯中）', 160);
  setImg('chem9a_lx_fin_26_q4_c', 'assets/papers/jn-9-chem-a-lixia-fin-2026/q4_c.png', '第4题选项C图：配制氯化钠溶液（在量筒内加氯化钠与水溶解）', 145);
  setImg('chem9a_lx_fin_26_q4_d', 'assets/papers/jn-9-chem-a-lixia-fin-2026/q4_d.png', '第4题选项D图：滴加液体（胶头滴管倾斜伸入试管内壁）', 110);
  setImg('chem9a_lx_fin_26_q5',   'assets/papers/jn-9-chem-a-lixia-fin-2026/q5.png',   '第5题图：钠元素（11 Na 22.99）与硫元素（16 S 32.06）周期表信息及原子结构示意图', 420);
  setImg('chem9a_lx_fin_26_q9',   'assets/papers/jn-9-chem-a-lixia-fin-2026/q9.png',   '第9题图：甲烷与氧气在一定条件下生成一氧化碳和氢气的微观变化示意图（甲+乙→丙+丁及原子图例）', 580);
  setImg('chem9a_lx_fin_26_q10',  'assets/papers/jn-9-chem-a-lixia-fin-2026/q10.png',  '第10题图：图1蜡烛与白磷燃烧及O₂浓度传感器装置，图2集气瓶内O₂浓度随时间变化图像（0~t₁及t₁后）', 460);
  setImg('chem9a_lx_fin_26_q13',  'assets/papers/jn-9-chem-a-lixia-fin-2026/q13.png',  '第13题图：硝酸钾（KNO₃）和氯化钠（NaCl）固体的溶解度曲线（交点P位于t₁℃，t₂℃时KNO₃溶解度为80g）', 300);
  setImg('chem9a_lx_fin_26_q14',  'assets/papers/jn-9-chem-a-lixia-fin-2026/q14.png',  '第14题图：锌粉和银粉混合物加入Fe(NO₃)₂溶液充分反应过滤后滤液滴加NaCl溶液、滤渣加稀盐酸流程图', 620);
  setImg('chem9a_lx_fin_26_q15',  'assets/papers/jn-9-chem-a-lixia-fin-2026/q15.png',  '第15题图：图1以空气为原料合成硝酸铵工业流程（步骤①~⑤）与图2硝酸铵包装说明（GB44022-2024，含氮量≥30%）', 660);
  setImg('chem9a_lx_fin_26_q16',  'assets/papers/jn-9-chem-a-lixia-fin-2026/q16.png',  '第16题图：济南泉城广场标志性景观“泉标”实景图', 190);
  setImg('chem9a_lx_fin_26_q18',  'assets/papers/jn-9-chem-a-lixia-fin-2026/q18.png',  '第18题图：10g鸡蛋壳与足量稀盐酸反应前后电子天平示数对比图（反应前269.96g，反应后265.78g）', 580);
  setImg('chem9a_lx_fin_26_q19',  'assets/papers/jn-9-chem-a-lixia-fin-2026/q19.png',  '第19题图：实验室常见气体制备、净化、干燥、收集及实验探究仪器装置图（A~H）', 660);

  // #450 jn-9-chem-a-huaiyin-fin-2026 (15 PNGs)
  setImg('chem9a_hy_fin_26_q2_a', 'assets/papers/jn-9-chem-a-huaiyin-fin-2026/q2_a.png', '第2题选项A标志：圆圈斜杠内燃着的火柴图标（禁止烟火）', 130);
  setImg('chem9a_hy_fin_26_q2_b', 'assets/papers/jn-9-chem-a-huaiyin-fin-2026/q2_b.png', '第2题选项B标志：圆圈斜杠内火柴盒图标（禁止带火种）', 130);
  setImg('chem9a_hy_fin_26_q2_c', 'assets/papers/jn-9-chem-a-huaiyin-fin-2026/q2_c.png', '第2题选项C标志：圆圈斜杠内油桶图标（禁止放易燃物）', 130);
  setImg('chem9a_hy_fin_26_q2_d', 'assets/papers/jn-9-chem-a-huaiyin-fin-2026/q2_d.png', '第2题选项D标志：圆圈斜杠内冒烟香烟图标（禁止吸烟）', 130);
  setImg('chem9a_hy_fin_26_q4',   'assets/papers/jn-9-chem-a-huaiyin-fin-2026/q4.png',   '第4题图：元素周期表片段（16 S 硫 32.06、33 As 砷 74.92、Se 硒 78.96）与硫原子结构示意图（+16，2、8、6）', 360);
  setImg('chem9a_hy_fin_26_q7',   'assets/papers/jn-9-chem-a-huaiyin-fin-2026/q7.png',   '第7题图：海水中化学资源双扇形图（水96.5%、溶解的盐3.5%及Cl⁻、Na⁺、SO₄²⁻、Mg²⁺、其他占比）', 520);
  setImg('chem9a_hy_fin_26_q10',  'assets/papers/jn-9-chem-a-huaiyin-fin-2026/q10.png',  '第10题图：纳米纤维催化二氧化碳转化为甲醇（CH₃OH）微观模拟示意图（甲+乙→丙+丁及氢、碳、氧原子图例）', 560);
  setImg('chem9a_hy_fin_26_q11',  'assets/papers/jn-9-chem-a-huaiyin-fin-2026/q11.png',  '第11题图：图1为变质NaOH溶液滴加BaCl₂溶液pH传感装置，图2为溶液pH随时间变化曲线（含a点）', 540);
  setImg('chem9a_hy_fin_26_q14',  'assets/papers/jn-9-chem-a-huaiyin-fin-2026/q14.png',  '第14题图：NaCl与Na₂CO₃的溶解度曲线图（标明t₁℃交点及t₂℃时Na₂CO₃溶解度为40g）', 320);
  setImg('chem9a_hy_fin_26_q15',  'assets/papers/jn-9-chem-a-huaiyin-fin-2026/q15.png',  '第15题图：向Ba(OH)₂溶液中缓慢滴加稀硫酸验证溶液导电能力的小灯泡串联电路实验装置', 290);
  setImg('chem9a_hy_fin_26_q16',  'assets/papers/jn-9-chem-a-huaiyin-fin-2026/q16.png',  '第16题三联图：图1西汉青铜雁鱼灯实物与剖面结构、图2火折子、图3甲乙丙丁四支试管探究铜锈蚀条件实验', 680);
  setImg('chem9a_hy_fin_26_q17',  'assets/papers/jn-9-chem-a-huaiyin-fin-2026/q17.png',  '第17题三联图：“奋斗者”号全海深载人潜水器、金刚石与石墨结构模型、空间站与地球上蜡烛燃烧对比图', 660);
  setImg('chem9a_hy_fin_26_q18',  'assets/papers/jn-9-chem-a-huaiyin-fin-2026/q18.png',  '第18题双联图：上方为实验室气体制备、净化、干燥与收集装置A～E；下方为一氧化碳还原氧化铁模拟炼铁a、b、c装置', 640);
  setImg('chem9a_hy_fin_26_q19',  'assets/papers/jn-9-chem-a-huaiyin-fin-2026/q19.png',  '第19题双联图：上方为果蔬洗涤盐产品配料与使用贮存信息框；下方为固体混合物A、B步骤Ⅰ～Ⅲ实验探究流程图', 660);
  setImg('chem9a_hy_fin_26_q20',  'assets/papers/jn-9-chem-a-huaiyin-fin-2026/q20.png',  '第20题双联图：左为太阳能电池电解水制绿氢装置（a管接正极、b管接负极）；右为氨气经步骤Ⅰ、Ⅱ释放氢气流程图', 640);

  // #451 jn-9-chem-a-tianqiao-fin-2026 (13 PNGs)
  setImg('chem9a_tq_fin_26_q3_a', 'assets/papers/jn-9-chem-a-tianqiao-fin-2026/q3_a.png', '第3题选项A图：液体的量取（俯视量筒凹液面读数示意图）', 155);
  setImg('chem9a_tq_fin_26_q3_b', 'assets/papers/jn-9-chem-a-tianqiao-fin-2026/q3_b.png', '第3题选项B图：用胶头滴管取液体（竖直悬空滴加液体示意图）', 115);
  setImg('chem9a_tq_fin_26_q3_c', 'assets/papers/jn-9-chem-a-tianqiao-fin-2026/q3_c.png', '第3题选项C图：加热试管中液体（酒精灯外焰加热倾斜试管示意图）', 165);
  setImg('chem9a_tq_fin_26_q3_d', 'assets/papers/jn-9-chem-a-tianqiao-fin-2026/q3_d.png', '第3题选项D图：稀释浓硫酸（将浓硫酸缓慢注入水中并不断搅拌示意图）', 165);
  setImg('chem9a_tq_fin_26_q4',   'assets/papers/jn-9-chem-a-tianqiao-fin-2026/q4.png',   '第4题图：元素周期表部分信息（16 S硫、33 As砷、Se硒）以及硫原子结构示意图（+16，2 8 6）', 400);
  setImg('chem9a_tq_fin_26_q8',   'assets/papers/jn-9-chem-a-tianqiao-fin-2026/q8.png',   '第8题图：我国古代使用的“火折子”结构示意图（竹筒帽、竹筒）', 160);
  setImg('chem9a_tq_fin_26_q11',  'assets/papers/jn-9-chem-a-tianqiao-fin-2026/q11.png',  '第11题图：科学家利用“人造树叶”在光照下合成乙醇（C₂H₅OH）的微观示意图及碳、氧、氢原子图例', 380);
  setImg('chem9a_tq_fin_26_q14',  'assets/papers/jn-9-chem-a-tianqiao-fin-2026/q14.png',  '第14题图：碳酸钠、氯化钠和碳酸氢钠的溶解度曲线图（标明(10, 12.2)及t₁、t₂刻度）', 290);
  setImg('chem9a_tq_fin_26_q15',  'assets/papers/jn-9-chem-a-tianqiao-fin-2026/q15.png',  '第15题图：气体X依次通过A（澄清石灰水）、B（碱石灰）、气体燃烧装置、C（浓硫酸）、D（NaOH溶液）及后续装置示意图', 560);
  setImg('chem9a_tq_fin_26_q17',  'assets/papers/jn-9-chem-a-tianqiao-fin-2026/q17.png',  '第17题图：LiFePO₄粉末电阻（mΩ）随石墨烯含量（0~6%）变化曲线图（标明A、B、C三点，B点位于4%）', 380);
  setImg('chem9a_tq_fin_26_q18',  'assets/papers/jn-9-chem-a-tianqiao-fin-2026/q18.png',  '第18题图：实验室常见气体制备、净化、干燥、收集和还原实验仪器A～F（含浓硫酸B、氢氧化钠溶液C、饱和碳酸氢钠溶液D、氧化铁粉末E）', 680);
  setImg('chem9a_tq_fin_26_q19',  'assets/papers/jn-9-chem-a-tianqiao-fin-2026/q19.png',  '第19题图：金属、非金属、氧化物、酸、碱、盐不同类别物质之间反应（序号①～⑧）的知识网络图', 440);
  setImg('chem9a_tq_fin_26_q20',  'assets/papers/jn-9-chem-a-tianqiao-fin-2026/q20.png',  '第20题图：（1）蒸馏法淡化海水装置a、b；（2）“盐田法”海水晒盐生产流程图；（3）沉淀质量与加入5% NaOH溶液质量关系曲线（A点80g、B点120g）', 660);

  // #452 jn-9-chem-a-licheng-fin-2026 (14 PNGs)
  setImg('chem9a_lc_fin_26_q4',   'assets/papers/jn-9-chem-a-licheng-fin-2026/q4.png',   '第4题图：钛元素在元素周期表中的信息（22 Ti 钛 47.87）及钛原子结构示意图（+22 2 8 10 x）', 320);
  setImg('chem9a_lc_fin_26_q7',   'assets/papers/jn-9-chem-a-licheng-fin-2026/q7.png',   '第7题图：铜粉加热测定空气中氧气含量的实验装置（注射器、硬质玻璃管、铜粉、酒精灯、气球）', 360);
  setImg('chem9a_lc_fin_26_q9_a', 'assets/papers/jn-9-chem-a-licheng-fin-2026/q9_a.png', '第9题选项A图：托盘天平敞口烧杯中稀盐酸与碳酸钠粉末反应探究质量守恒装置', 190);
  setImg('chem9a_lc_fin_26_q9_b', 'assets/papers/jn-9-chem-a-licheng-fin-2026/q9_b.png', '第9题选项B图：通入CO₂依次流经干燥的紫色石蕊纸花与湿润的紫色石蕊纸花装置', 190);
  setImg('chem9a_lc_fin_26_q9_c', 'assets/papers/jn-9-chem-a-licheng-fin-2026/q9_c.png', '第9题选项C图：空气与蒸馏水铁钉对照植物油液封蒸馏水铁钉探究铁生锈条件装置', 190);
  setImg('chem9a_lc_fin_26_q9_d', 'assets/papers/jn-9-chem-a-licheng-fin-2026/q9_d.png', '第9题选项D图：等量5%的稀盐酸分别与锌片、铜片反应比较金属活动性装置', 170);
  setImg('chem9a_lc_fin_26_q10',  'assets/papers/jn-9-chem-a-licheng-fin-2026/q10.png',  '第10题图：稀盐酸和氢氧化钠溶液中和反应数字传感实验装置实景图及溶液pH随加入稀盐酸体积变化曲线（标有a、b、c与0、7、10、20）', 420);
  setImg('chem9a_lc_fin_26_q11',  'assets/papers/jn-9-chem-a-licheng-fin-2026/q11.png',  '第11题图：CH₄与CO₂在催化剂作用下干气重整生成H₂与CO的微观示意图及氢、氧、碳原子图例', 560);
  setImg('chem9a_lc_fin_26_q15',  'assets/papers/jn-9-chem-a-licheng-fin-2026/q15.png',  '第15题图：NaCl和KNO₃的溶解度曲线图（标有31.6与0、t₁、t₂、t₃）', 300);
  setImg('chem9a_lc_fin_26_q16',  'assets/papers/jn-9-chem-a-licheng-fin-2026/q16.png',  '第16题图：《天工开物》再生纸制造流程图（废纸经步骤1加氢氧化钾、步骤2打浆、步骤3抄纸得湿纸与废液，湿纸经步骤4晒干成纸）', 600);
  setImg('chem9a_lc_fin_26_q17',  'assets/papers/jn-9-chem-a-licheng-fin-2026/q17.png',  '第17题图：火炬燃料变迁时间轴（2004年雅典奥运会天然气、2008年北京奥运会丙烷、2022年北京冬奥会氢气、2023年杭州亚运会甲醇）', 620);
  setImg('chem9a_lc_fin_26_q18',  'assets/papers/jn-9-chem-a-licheng-fin-2026/q18.png',  '第18题图：上方为实验室气体制备净化收集与CO还原氧化铁仪器A～F；下方为甲、乙、丙、丁四支试管探究H₂O₂分解速率影响因素对比装置', 640);
  setImg('chem9a_lc_fin_26_q19',  'assets/papers/jn-9-chem-a-licheng-fin-2026/q19.png',  '第19题图：固体样品A和固体样品B经步骤Ⅰ（加适量稀硫酸过滤）、步骤Ⅱ（加适量NaOH溶液）、步骤Ⅲ（加适量AgNO₃溶液过滤）双线实验推断流程图', 620);
  setImg('chem9a_lc_fin_26_q20',  'assets/papers/jn-9-chem-a-licheng-fin-2026/q20.png',  '第20题图：左侧为粗盐提纯生产NaCl及应用Ⅰ（生理盐水）、应用Ⅱ（烧碱）、应用Ⅲ（小苏打）流程图；右侧为碳酸钠样品滴加CaCl₂溶液产生沉淀质量变化曲线（标有A点50g、B点100g）', 640);

  // #453 jn-9-chem-a-jinan-fin-2025 (16 PNGs)
  setImg('chem9a_jn_fin_25_q1_a',  'assets/papers/jn-9-chem-a-jinan-fin-2025/q1_a.png',  '第1题选项A：篆刻印章实物图', 135);
  setImg('chem9a_jn_fin_25_q1_b',  'assets/papers/jn-9-chem-a-jinan-fin-2025/q1_b.png',  '第1题选项B：葡萄酿酒实物图', 135);
  setImg('chem9a_jn_fin_25_q1_c',  'assets/papers/jn-9-chem-a-jinan-fin-2025/q1_c.png',  '第1题选项C：木炭燃烧实物图', 140);
  setImg('chem9a_jn_fin_25_q1_d',  'assets/papers/jn-9-chem-a-jinan-fin-2025/q1_d.png',  '第1题选项D：冶炼钢铁实物图', 140);
  setImg('chem9a_jn_fin_25_q5',    'assets/papers/jn-9-chem-a-jinan-fin-2025/q5.png',    '第5题图：氦（2 He 4.003）与镁（12 Mg 24.31）元素周期表单元格及原子结构示意图', 520);
  setImg('chem9a_jn_fin_25_q9',    'assets/papers/jn-9-chem-a-jinan-fin-2025/q9.png',    '第9题图：车用氨发动机化学反应（NH₃与O₂反应生成N₂和H₂O）微观模拟示意图与原子图例', 560);
  setImg('chem9a_jn_fin_25_q11',   'assets/papers/jn-9-chem-a-jinan-fin-2025/q11.png',   '第11题图：利用N₂与H₂O经Li—Li₃N—LiOH循环合成NH₃的反应过程示意图', 270);
  setImg('chem9a_jn_fin_25_q13',   'assets/papers/jn-9-chem-a-jinan-fin-2025/q13.png',   '第13题图：从海水或卤水加石灰乳经操作A、试剂B、通电提取金属镁的工艺流程图', 620);
  setImg('chem9a_jn_fin_25_q14_a', 'assets/papers/jn-9-chem-a-jinan-fin-2025/q14_a.png', '第14题选项A图：稀盐酸、石灰石与有孔塑料隔板及弹簧夹组成的制气控制装置', 175);
  setImg('chem9a_jn_fin_25_q14_b', 'assets/papers/jn-9-chem-a-jinan-fin-2025/q14_b.png', '第14题选项B图：硫分别在盛有空气与氧气（底部有水）的集气瓶中燃烧对比装置', 190);
  setImg('chem9a_jn_fin_25_q14_c', 'assets/papers/jn-9-chem-a-jinan-fin-2025/q14_c.png', '第14题选项C图：5% H₂O₂溶液与10% H₂O₂溶液加MnO₂分别用带火星木条检验对比装置', 185);
  setImg('chem9a_jn_fin_25_q14_d', 'assets/papers/jn-9-chem-a-jinan-fin-2025/q14_d.png', '第14题选项D图：铜片上白磷与80℃热水中白磷燃烧条件对比装置', 160);
  setImg('chem9a_jn_fin_25_q17',   'assets/papers/jn-9-chem-a-jinan-fin-2025/q17.png',   '第17题图：（1）屠呦呦；（2）徐光宪；（3）Na₂CO₃、NaCl溶解度曲线（标t₁、t₂及21.8、36）与侯德榜', 680);
  setImg('chem9a_jn_fin_25_q18',   'assets/papers/jn-9-chem-a-jinan-fin-2025/q18.png',   '第18题图：（1）（2）实验室气体制备、净化、干燥、收集及探究仪器A～F；（3）锌片、铜片、CuSO₄溶液与电流表组成的简易化学电池装置', 680);
  setImg('chem9a_jn_fin_25_q19',   'assets/papers/jn-9-chem-a-jinan-fin-2025/q19.png',   '第19题图：（3）③稀盐酸与氢氧化钠溶液反应pH变化曲线（标a、b、c与7）；（4）无色溶液A经步骤Ⅰ、Ⅱ、Ⅲ成分探究实验流程图', 680);
  setImg('chem9a_jn_fin_25_q20',   'assets/papers/jn-9-chem-a-jinan-fin-2025/q20.png',   '第20题图：（2）商代青铜器后母戊鼎；（5）电子秤称量铜锌合金加100g稀硫酸反应前后（410.50g→510.10g）示意图', 540);

  // #454 jn-9-chem-a-shizhong-mid-2026 (21 PNGs)
  setImg('chem9a_sz_mid_26_q3_a',  'assets/papers/jn-9-chem-a-shizhong-mid-2026/q3_a.png',  '第3题选项A危险品标志：腐蚀性物质（两支试管滴液腐蚀物体表面与手背）', 155);
  setImg('chem9a_sz_mid_26_q3_b',  'assets/papers/jn-9-chem-a-shizhong-mid-2026/q3_b.png',  '第3题选项B危险品标志：剧毒/毒性物质（骷髅头与交叉股骨）', 155);
  setImg('chem9a_sz_mid_26_q3_c',  'assets/papers/jn-9-chem-a-shizhong-mid-2026/q3_c.png',  '第3题选项C危险品标志：易燃物质（火焰图案）', 155);
  setImg('chem9a_sz_mid_26_q3_d',  'assets/papers/jn-9-chem-a-shizhong-mid-2026/q3_d.png',  '第3题选项D危险品标志：爆炸性物质（爆炸飞溅图案）', 155);
  setImg('chem9a_sz_mid_26_q6_a',  'assets/papers/jn-9-chem-a-shizhong-mid-2026/q6_a.png',  '第6题选项A实验操作图：将试管直立于桌面用力向下压入橡皮塞', 175);
  setImg('chem9a_sz_mid_26_q6_b',  'assets/papers/jn-9-chem-a-shizhong-mid-2026/q6_b.png',  '第6题选项B实验操作图：手握试管、导管伸入烧杯水中观察气泡检验气密性', 215);
  setImg('chem9a_sz_mid_26_q6_c',  'assets/papers/jn-9-chem-a-shizhong-mid-2026/q6_c.png',  '第6题选项C实验操作图：胶头滴管伸入试管口内部滴加液体', 145);
  setImg('chem9a_sz_mid_26_q6_d',  'assets/papers/jn-9-chem-a-shizhong-mid-2026/q6_d.png',  '第6题选项D实验操作图：酒精灯加热试管内约占三分之二容积的液体', 175);
  setImg('chem9a_sz_mid_26_q7',    'assets/papers/jn-9-chem-a-shizhong-mid-2026/q7.png',    '第7题实景图：济南水乡水面盛开的荷花景观', 260);
  setImg('chem9a_sz_mid_26_q8',    'assets/papers/jn-9-chem-a-shizhong-mid-2026/q8.png',    '第8题图：四种物质A、B、C、D的微观粒子示意图及氢原子、氮原子、氧原子图例', 580);
  setImg('chem9a_sz_mid_26_q12',   'assets/papers/jn-9-chem-a-shizhong-mid-2026/q12.png',   '第12题图：N₂O₄与N₂H₄点燃生成N₂和H₂O的微观模拟示意图（甲、乙、丙、丁及氮、氧、氢原子图例）', 600);
  setImg('chem9a_sz_mid_26_q14_a', 'assets/papers/jn-9-chem-a-shizhong-mid-2026/q14_a.png', '第14题选项A装置图：用木炭在集气瓶中燃烧测定空气中氧气含量（弹簧夹、空气、木炭、水）', 215);
  setImg('chem9a_sz_mid_26_q14_b', 'assets/papers/jn-9-chem-a-shizhong-mid-2026/q14_b.png', '第14题选项B装置图：将带火星的木条伸入盛有氧气的集气瓶内部', 195);
  setImg('chem9a_sz_mid_26_q14_c', 'assets/papers/jn-9-chem-a-shizhong-mid-2026/q14_c.png', '第14题选项C装置图：托盘天平左盘烧杯中向水中倒入食盐', 215);
  setImg('chem9a_sz_mid_26_q14_d', 'assets/papers/jn-9-chem-a-shizhong-mid-2026/q14_d.png', '第14题选项D装置图：铜片上白磷与红磷、80℃热水中白磷及倒扣烧杯探究燃烧条件', 205);
  setImg('chem9a_sz_mid_26_q15',   'assets/papers/jn-9-chem-a-shizhong-mid-2026/q15.png',   '第15题图：图1压强传感器数字化实验装置及图2二氧化锰（曲线①）与氧化铜（曲线②）催化过氧化氢分解压强随时间变化曲线', 560);
  setImg('chem9a_sz_mid_26_q16',   'assets/papers/jn-9-chem-a-shizhong-mid-2026/q16.png',   '第16题图：图1铝原子结构示意图（+13 2 8 X）及图2元素周期表局部示意图（标有He、X、Y、Z）', 430);
  setImg('chem9a_sz_mid_26_q17',   'assets/papers/jn-9-chem-a-shizhong-mid-2026/q17.png',   '第17题图：上方为家用燃料变迁流程图（柴草→煤炭→液化石油气→管道天然气→未来燃料）；下方为块煤制蜂窝煤、液化石油气钢瓶及H₂氢能源实景图', 660);
  setImg('chem9a_sz_mid_26_q18',   'assets/papers/jn-9-chem-a-shizhong-mid-2026/q18.png',   '第18题图：左侧为工业分离液态空气制氧气流程图；右侧为向上排空气法（A）与向下排空气法（B）收集气体装置', 620);
  setImg('chem9a_sz_mid_26_q19',   'assets/papers/jn-9-chem-a-shizhong-mid-2026/q19.png',   '第19题图：济南泉水与黄河实景、黄河水制自来水操作流程图、实验室仪器A～D及电解水装置示意图（电极a、b与电源）', 620);
  setImg('chem9a_sz_mid_26_q20',   'assets/papers/jn-9-chem-a-shizhong-mid-2026/q20.png',   '第20题图：上方为配制氯化钠溶液的五步操作示意图；下方为100g水中依次加入三份20g氯化钾的烧杯A～D溶解质量关系图', 640);

  // #456 jn-9-chem-a-gaoxin-fin-2026 (22 PNGs)
  setImg('chem9a_gx_fin_26_q2_a', 'assets/papers/jn-9-chem-a-gaoxin-fin-2026/q2_a.png', '第2题选项A图：爆炸品危险化学品标志（1类）', 135);
  setImg('chem9a_gx_fin_26_q2_b', 'assets/papers/jn-9-chem-a-gaoxin-fin-2026/q2_b.png', '第2题选项B图：易于自燃物质危险化学品标志', 135);
  setImg('chem9a_gx_fin_26_q2_c', 'assets/papers/jn-9-chem-a-gaoxin-fin-2026/q2_c.png', '第2题选项C图：毒性物质危险化学品标志（6类）', 135);
  setImg('chem9a_gx_fin_26_q2_d', 'assets/papers/jn-9-chem-a-gaoxin-fin-2026/q2_d.png', '第2题选项D图：腐蚀品危险化学品标志（8类）', 135);
  setImg('chem9a_gx_fin_26_q3_a', 'assets/papers/jn-9-chem-a-gaoxin-fin-2026/q3_a.png', '第3题选项A图：用镊子将pH试纸直接浸入烧杯溶液中测定pH', 155);
  setImg('chem9a_gx_fin_26_q3_b', 'assets/papers/jn-9-chem-a-gaoxin-fin-2026/q3_b.png', '第3题选项B图：将浓硫酸沿烧杯内壁缓慢倒入水中并用玻璃棒不断搅拌稀释', 155);
  setImg('chem9a_gx_fin_26_q3_c', 'assets/papers/jn-9-chem-a-gaoxin-fin-2026/q3_c.png', '第3题选项C图：手持试管上下振荡液体', 155);
  setImg('chem9a_gx_fin_26_q3_d', 'assets/papers/jn-9-chem-a-gaoxin-fin-2026/q3_d.png', '第3题选项D图：给试管中超过容积1/3的液体加热且大拇指按压短柄', 155);
  setImg('chem9a_gx_fin_26_q5',   'assets/papers/jn-9-chem-a-gaoxin-fin-2026/q5.png',   '第5题图：钠元素（11 Na 22.99）和硫元素（16 S 32.06）周期表信息格及原子结构示意图', 340);
  setImg('chem9a_gx_fin_26_q7',   'assets/papers/jn-9-chem-a-gaoxin-fin-2026/q7.png',   '第7题图：CO与H₂O在一定条件下合成乙酸和氧气的微观反应示意图及氢、氧、碳原子图例', 560);
  setImg('chem9a_gx_fin_26_q9_a', 'assets/papers/jn-9-chem-a-gaoxin-fin-2026/q9_a.png', '第9题选项A图：铁钉分别置于潮湿空气和干燥空气中的对比实验装置', 165);
  setImg('chem9a_gx_fin_26_q9_b', 'assets/papers/jn-9-chem-a-gaoxin-fin-2026/q9_b.png', '第9题选项B图：盛满CO₂的两只软塑料瓶分别加入等体积水和澄清石灰水的对比实验装置', 175);
  setImg('chem9a_gx_fin_26_q9_c', 'assets/papers/jn-9-chem-a-gaoxin-fin-2026/q9_c.png', '第9题选项C图：热水上方薄铜片分别放置白磷和红磷的燃烧条件对比装置', 165);
  setImg('chem9a_gx_fin_26_q9_d', 'assets/papers/jn-9-chem-a-gaoxin-fin-2026/q9_d.png', '第9题选项D图：10%盐酸分别与铁片和锌粒反应的对比实验装置', 155);
  setImg('chem9a_gx_fin_26_q12',  'assets/papers/jn-9-chem-a-gaoxin-fin-2026/q12.png',  '第12题图：硼酸的溶解度随温度变化曲线图（标注a(t₁,10)与b(t₂,30)）', 280);
  setImg('chem9a_gx_fin_26_q14',  'assets/papers/jn-9-chem-a-gaoxin-fin-2026/q14.png',  '第14题图：CO₂捕集加氢制甲醇与电解水循环转化流程图（反应①、反应②）', 260);
  setImg('chem9a_gx_fin_26_q15',  'assets/papers/jn-9-chem-a-gaoxin-fin-2026/q15.png',  '第15题图：测定9.5g Na₂CO₃和NaHCO₃混合物各元素含量的甲乙丙丁戊串联实验装置图', 560);
  setImg('chem9a_gx_fin_26_q16',  'assets/papers/jn-9-chem-a-gaoxin-fin-2026/q16.png',  '第16题图：多旋翼无人机实景插图', 280);
  setImg('chem9a_gx_fin_26_q17',  'assets/papers/jn-9-chem-a-gaoxin-fin-2026/q17.png',  '第17题图：（1）（2）NaOH与CO₂压强装置曲线及Ba(OH)₂与稀盐酸pH、温度曲线（图1～图4）；（3）电导率曲线（图5）与微观粒子变化（图6）；（4）粗盐水除杂流程', 660);
  setImg('chem9a_gx_fin_26_q18',  'assets/papers/jn-9-chem-a-gaoxin-fin-2026/q18.png',  '第18题图：（1）实验室常见气体制备、干燥与收集装置（A～F）；（2）久置镁条与盐酸反应气体成分检验装置（A～F）', 660);
  setImg('chem9a_gx_fin_26_q19',  'assets/papers/jn-9-chem-a-gaoxin-fin-2026/q19.png',  '第19题图：（1）花圃土壤五点取样位置示意图（A、B、C）；（2）固体混合物A、B成分探究实验流程图', 640);
  setImg('chem9a_gx_fin_26_q20',  'assets/papers/jn-9-chem-a-gaoxin-fin-2026/q20.png',  '第20题图：（1）工业用石灰石制备高纯碳酸钙工艺流程；（2）高炉炼铁主要反应过程；（3）加入稀盐酸质量与剩余固体质量关系曲线', 660);

  // #457 jn-9-chem-a-changqing-fin-2025 (22 PNGs)
  setImg('chem9a_cq_fin_25_q1_a',  'assets/papers/jn-9-chem-a-changqing-fin-2025/q1_a.png',  '第1题选项A图：甲骨刻字', 150);
  setImg('chem9a_cq_fin_25_q1_b',  'assets/papers/jn-9-chem-a-changqing-fin-2025/q1_b.png',  '第1题选项B图：烧制陶瓷', 150);
  setImg('chem9a_cq_fin_25_q1_c',  'assets/papers/jn-9-chem-a-changqing-fin-2025/q1_c.png',  '第1题选项C图：粮食酿酒', 150);
  setImg('chem9a_cq_fin_25_q1_d',  'assets/papers/jn-9-chem-a-changqing-fin-2025/q1_d.png',  '第1题选项D图：火药爆炸', 150);
  setImg('chem9a_cq_fin_25_q2_a',  'assets/papers/jn-9-chem-a-changqing-fin-2025/q2_a.png',  '第2题选项A图：胶头滴管伸入试管内滴加液体', 95);
  setImg('chem9a_cq_fin_25_q2_b',  'assets/papers/jn-9-chem-a-changqing-fin-2025/q2_b.png',  '第2题选项B图：将水倒入浓硫酸中稀释', 155);
  setImg('chem9a_cq_fin_25_q2_c',  'assets/papers/jn-9-chem-a-changqing-fin-2025/q2_c.png',  '第2题选项C图：平视量筒凹液面最低处量取液体', 145);
  setImg('chem9a_cq_fin_25_q2_d',  'assets/papers/jn-9-chem-a-changqing-fin-2025/q2_d.png',  '第2题选项D图：给试管中超过容积1/3的液体加热', 175);
  setImg('chem9a_cq_fin_25_q6',    'assets/papers/jn-9-chem-a-changqing-fin-2025/q6.png',    '第6题图：氮原子（+7 2 5）和镓原子（+y 2 8 18 x）结构示意图及镓元素周期表信息格（31 Ga 镓 69.72）', 500);
  setImg('chem9a_cq_fin_25_q7',    'assets/papers/jn-9-chem-a-changqing-fin-2025/q7.png',    '第7题图：中国古代竹筒“火折子”实物图', 230);
  setImg('chem9a_cq_fin_25_q9',    'assets/papers/jn-9-chem-a-changqing-fin-2025/q9.png',    '第9题图：新型复合光催化剂C₃N₄/CQDs利用太阳光分解水（反应Ⅰ吸附脱附、反应Ⅱ）原理示意图及原子图例', 560);
  setImg('chem9a_cq_fin_25_q10_a', 'assets/papers/jn-9-chem-a-changqing-fin-2025/q10_a.png', '第10题选项A图：生成CO₂质量/g随时间/t变化曲线（块状斜率大于粉末状）', 175);
  setImg('chem9a_cq_fin_25_q10_b', 'assets/papers/jn-9-chem-a-changqing-fin-2025/q10_b.png', '第10题选项B图：溶液pH随水的质量/g变化曲线（由大于7降至小于7）', 175);
  setImg('chem9a_cq_fin_25_q10_c', 'assets/papers/jn-9-chem-a-changqing-fin-2025/q10_c.png', '第10题选项C图：固体中锰元素质量分数/%随时间/s变化水平直线', 180);
  setImg('chem9a_cq_fin_25_q10_d', 'assets/papers/jn-9-chem-a-changqing-fin-2025/q10_d.png', '第10题选项D图：滴加装置及溶液pH随V/mL变化曲线（由a点>7经b点=7降至c点<7）', 200);
  setImg('chem9a_cq_fin_25_q11',   'assets/papers/jn-9-chem-a-changqing-fin-2025/q11.png',   '第11题图：化学反应微观模拟示意图（甲SiCl₄ + 2乙H₂ —一定条件→ 丙Si + x丁HCl及氢、氯、硅原子图例）', 600);
  setImg('chem9a_cq_fin_25_q14',   'assets/papers/jn-9-chem-a-changqing-fin-2025/q14.png',   '第14题图：废液A加ag铁粉过滤得滤液B（滴加少量稀盐酸无明显现象）与滤渣C（滴加少量稀盐酸产生无色气体）流程图', 560);
  setImg('chem9a_cq_fin_25_q16',   'assets/papers/jn-9-chem-a-changqing-fin-2025/q16.png',   '第16题(2)插图：②乙醇汽油示意图与③农业施肥示意图', 540);
  setImg('chem9a_cq_fin_25_q17',   'assets/papers/jn-9-chem-a-changqing-fin-2025/q17.png',   '第17题图：（1）海水制镁流程图；（2）海水晒盐流程图与莺歌海盐场实景；（3）海水制碱流程图及Na₂CO₃和NaCl溶解度曲线', 660);
  setImg('chem9a_cq_fin_25_q18',   'assets/papers/jn-9-chem-a-changqing-fin-2025/q18.png',   '第18题【实验探究3】图：CO还原久置铁粉样品测定氧化铁含量的A～D串联实验装置（铁粉样品、浓硫酸、碱石灰U形管与干燥管、尾气处理装置）', 640);
  setImg('chem9a_cq_fin_25_q19',   'assets/papers/jn-9-chem-a-changqing-fin-2025/q19.png',   '第19题(2)图：固体混合物A加适量稀H₂SO₄经步骤①～④检验得气体B（白色沉淀E）、滤液C（滤液F与蓝色沉淀G）、沉淀D（加稀硝酸不溶解）流程图', 600);
  setImg('chem9a_cq_fin_25_q20',   'assets/papers/jn-9-chem-a-changqing-fin-2025/q20.png',   '第20题(2)图2：向铜和氧化铜混合物中逐滴加入稀硫酸，剩余固体质量/g随稀硫酸质量/g变化曲线（由20g降至4g，拐点为49g）', 360);

  // #458 jn-9-chem-a-tianqiao-mid-2025 (14 PNGs)
  setImg('chem9a_tq_mid_25_q1_a', 'assets/papers/jn-9-chem-a-tianqiao-mid-2025/q1_a.png', '第1题选项A图：医用酒精（酒精挥发）', 145);
  setImg('chem9a_tq_mid_25_q1_b', 'assets/papers/jn-9-chem-a-tianqiao-mid-2025/q1_b.png', '第1题选项B图：铁锅生锈', 155);
  setImg('chem9a_tq_mid_25_q1_c', 'assets/papers/jn-9-chem-a-tianqiao-mid-2025/q1_c.png', '第1题选项C图：木炭燃烧', 150);
  setImg('chem9a_tq_mid_25_q1_d', 'assets/papers/jn-9-chem-a-tianqiao-mid-2025/q1_d.png', '第1题选项D图：植物光合作用', 155);
  setImg('chem9a_tq_mid_25_q9_a', 'assets/papers/jn-9-chem-a-tianqiao-mid-2025/q9_a.png', '第9题选项A图：由4个同种浅灰双原子分子构成的单质微观模型', 165);
  setImg('chem9a_tq_mid_25_q9_b', 'assets/papers/jn-9-chem-a-tianqiao-mid-2025/q9_b.png', '第9题选项B图：由5个同种黑色双原子分子构成的单质微观模型', 165);
  setImg('chem9a_tq_mid_25_q9_c', 'assets/papers/jn-9-chem-a-tianqiao-mid-2025/q9_c.png', '第9题选项C图：含三种不同分子的混合物微观模型', 165);
  setImg('chem9a_tq_mid_25_q9_d', 'assets/papers/jn-9-chem-a-tianqiao-mid-2025/q9_d.png', '第9题选项D图：由3个相同“1浅灰2黑”三原子分子构成的纯净物（可表示氧化物）微观模型', 165);
  setImg('chem9a_tq_mid_25_q11',  'assets/papers/jn-9-chem-a-tianqiao-mid-2025/q11.png',  '第11题图：氨气处理汽车尾气污染物反应微观模拟示意图（甲+乙—催化剂→丙+丁，附氢、氧、氮原子图例）', 560);
  setImg('chem9a_tq_mid_25_q12',  'assets/papers/jn-9-chem-a-tianqiao-mid-2025/q12.png',  '第12题图：图1无催化剂加热氯酸钾高温/氧气传感器实验装置与图2氧气含量随温度变化曲线', 620);
  setImg('chem9a_tq_mid_25_q14',  'assets/papers/jn-9-chem-a-tianqiao-mid-2025/q14.png',  '第14题图：五种粒子结构示意图 a（+17 2 8 7）、b（+12 2 8）、c（+18 2 8 8）、d（+11 2 8 1）、e（+17 2 8 8）', 580);
  setImg('chem9a_tq_mid_25_q18',  'assets/papers/jn-9-chem-a-tianqiao-mid-2025/q18.png',  '第18题图：实验室常见气体制备与收集部分仪器装置（A固体加热型、B固液常温型、C向下排空气法、D向上排空气法）', 560);
  setImg('chem9a_tq_mid_25_q19',  'assets/papers/jn-9-chem-a-tianqiao-mid-2025/q19.png',  '第19题图：（1）食品脱氧剂探究成分流程图与（1）①步骤Ⅰ过滤操作示意图（漏斗下端管口未紧靠烧杯内壁）', 600);
  setImg('chem9a_tq_mid_25_q20',  'assets/papers/jn-9-chem-a-tianqiao-mid-2025/q20.png',  '第20题图：（1）NaOH与CuCl₂溶液混合验证质量守恒装置与（2）过氧化钠与水反应电子秤称量装置', 580);

  // #460 jn-9-phy-a-changqing-fin-2024 (28 PNGs)
  setImg('phy9a_cq_fin_24_q2',      'assets/papers/jn-9-phy-a-changqing-fin-2024/q2.png',      '第2题图：文昌公园四季四幅实景照（①春天文昌山的薄雾、②夏天玫瑰叶上的露、③秋天草叶上的霜、④冬天变小的雪人）', 620);
  setImg('phy9a_cq_fin_24_q4_a',    'assets/papers/jn-9-phy-a-changqing-fin-2024/q4_a.png',    '第4题选项A图：四冲程汽油机进气门打开、排气门关闭、活塞向下运动的吸气冲程示意图', 135);
  setImg('phy9a_cq_fin_24_q4_b',    'assets/papers/jn-9-phy-a-changqing-fin-2024/q4_b.png',    '第4题选项B图：四冲程汽油机进气门关闭、排气门打开、活塞向上运动的排气冲程示意图', 135);
  setImg('phy9a_cq_fin_24_q4_c',    'assets/papers/jn-9-phy-a-changqing-fin-2024/q4_c.png',    '第4题选项C图：四冲程汽油机两气门关闭、火花塞点火、活塞向下运动的做功冲程示意图', 135);
  setImg('phy9a_cq_fin_24_q4_d',    'assets/papers/jn-9-phy-a-changqing-fin-2024/q4_d.png',    '第4题选项D图：四冲程汽油机两气门关闭、活塞向上运动的压缩冲程示意图', 135);
  setImg('phy9a_cq_fin_24_q5_a',    'assets/papers/jn-9-phy-a-changqing-fin-2024/q5_a.png',    '第5题选项A图：S1与S3串联后再与S2并联控制灯泡L的电路图', 210);
  setImg('phy9a_cq_fin_24_q5_b',    'assets/papers/jn-9-phy-a-changqing-fin-2024/q5_b.png',    '第5题选项B图：S1、S2、S3三开关全部串联控制灯泡L的电路图', 210);
  setImg('phy9a_cq_fin_24_q5_c',    'assets/papers/jn-9-phy-a-changqing-fin-2024/q5_c.png',    '第5题选项C图：S1与S2并联后再与干路开关S3、电源U及灯泡L串联的电路图', 210);
  setImg('phy9a_cq_fin_24_q5_d',    'assets/papers/jn-9-phy-a-changqing-fin-2024/q5_d.png',    '第5题选项D图：S1、S2、S3三开关互相并联控制灯泡L的电路图', 210);
  setImg('phy9a_cq_fin_24_q6',      'assets/papers/jn-9-phy-a-changqing-fin-2024/q6.png',      '第6题图：三合一充电器同时给三部手机充电实物图', 280);
  setImg('phy9a_cq_fin_24_q8',      'assets/papers/jn-9-phy-a-changqing-fin-2024/q8.png',      '第8题图：磁悬浮蓝牙音箱悬浮于底座上方实物图', 220);
  setImg('phy9a_cq_fin_24_q10',     'assets/papers/jn-9-phy-a-changqing-fin-2024/q10.png',     '第10题图：餐厅内送餐机器人工作场景实物图', 250);
  setImg('phy9a_cq_fin_24_q12',     'assets/papers/jn-9-phy-a-changqing-fin-2024/q12.png',     '第12题图：含干电池、开关、灯泡L1与L2、电流表A1与A2的并联电路实物连接图', 420);
  setImg('phy9a_cq_fin_24_q14',     'assets/papers/jn-9-phy-a-changqing-fin-2024/q14.png',     '第14题图：自嗨锅分层结构示意图（标注盒盖、饭盒、加热锅）', 280);
  setImg('phy9a_cq_fin_24_q15',     'assets/papers/jn-9-phy-a-changqing-fin-2024/q15.png',     '第15题图：四幅实验图（甲水蒸气推塞、乙汽油机做功冲程、丙橡胶棒触验电器、丁焦耳定律U形管装置）', 600);
  setImg('phy9a_cq_fin_24_q16',     'assets/papers/jn-9-phy-a-changqing-fin-2024/q16.png',     '第16题图：探究冰熔化规律实验图（甲水浴加热装置、乙零下温度计示数、丙温度-时间熔化图像）', 620);
  setImg('phy9a_cq_fin_24_q18',     'assets/papers/jn-9-phy-a-changqing-fin-2024/q18.png',     '第18题图：干电池连接锡纸引燃实验实物图（甲）及中间窄两边宽锡纸ab、bc段示意图（乙）', 580);
  setImg('phy9a_cq_fin_24_q19',     'assets/papers/jn-9-phy-a-changqing-fin-2024/q19.png',     '第19题图：自动扶梯实物图（甲）及含压敏电阻R与电磁继电器的控制与工作电路图（乙）', 620);
  setImg('phy9a_cq_fin_24_q20',     'assets/papers/jn-9-phy-a-changqing-fin-2024/q20.png',     '第20题图：安全带未系提示系统待补全虚线框电路图（底部已画保护电阻R与电源）', 310);
  setImg('phy9a_cq_fin_24_q20_ans', 'assets/papers/jn-9-phy-a-changqing-fin-2024/q20_ans.png', '第20题参考作图：开关S1、指示灯L与保护电阻R串联，开关S2并联在L两端', 280);
  setImg('phy9a_cq_fin_24_q21',     'assets/papers/jn-9-phy-a-changqing-fin-2024/q21.png',     '第21题图：待标注火零线及连线的家庭电路图（测电笔接触下方导线氖管发光，下方有螺口灯泡与拉线开关）', 360);
  setImg('phy9a_cq_fin_24_q21_ans', 'assets/papers/jn-9-phy-a-changqing-fin-2024/q21_ans.png', '第21题参考接线图：上方为零线、下方为火线，火线经拉线开关接灯泡顶部触点，螺旋套接零线', 330);
  setImg('phy9a_cq_fin_24_q23',     'assets/papers/jn-9-phy-a-changqing-fin-2024/q23.png',     '第23题图：定值电阻R1、滑动变阻器R2、开关、电流表A与电源串联电路图', 270);
  setImg('phy9a_cq_fin_24_q24',     'assets/papers/jn-9-phy-a-changqing-fin-2024/q24.png',     '第24题图：电烤箱并联简化电路图（甲，220V、S、S1、R1、R2）与工作电流随时间变化图像（乙）', 560);
  setImg('phy9a_cq_fin_24_q25',     'assets/papers/jn-9-phy-a-changqing-fin-2024/q25.png',     '第25题图：奥斯特实验三幅对比图（甲通电、乙断电、丙改变电流方向）', 600);
  setImg('phy9a_cq_fin_24_q26',     'assets/papers/jn-9-phy-a-changqing-fin-2024/q26.png',     '第26题图：探究串联电路电压特点电路图（L1、L2串联，A、B、C三点及并联在L1两端的电压表V）', 290);
  setImg('phy9a_cq_fin_24_q27',     'assets/papers/jn-9-phy-a-changqing-fin-2024/q27.png',     '第27题图：测小灯泡电阻待连线实物图（甲）与小灯泡I-U关系曲线图（乙）', 500);
  setImg('phy9a_cq_fin_24_q27_ans', 'assets/papers/jn-9-phy-a-changqing-fin-2024/q27_ans.png', '第27题参考连线图：电源正极（右侧干电池顶端）连接至滑动变阻器右下接线柱', 280);

  // #455 jn-9-chem-a-huaiyin-mid-2026 (19 PNGs)
  setImg('chem9a_hy_mid_26_q1_a',  'assets/papers/jn-9-chem-a-huaiyin-mid-2026/q1_a.png',  '第1题选项A图：绿色植物光合作用实物图', 220);
  setImg('chem9a_hy_mid_26_q1_b',  'assets/papers/jn-9-chem-a-huaiyin-mid-2026/q1_b.png',  '第1题选项B图：瓷碗破碎实物图', 220);
  setImg('chem9a_hy_mid_26_q1_c',  'assets/papers/jn-9-chem-a-huaiyin-mid-2026/q1_c.png',  '第1题选项C图：葡萄酿酒实物图', 220);
  setImg('chem9a_hy_mid_26_q1_d',  'assets/papers/jn-9-chem-a-huaiyin-mid-2026/q1_d.png',  '第1题选项D图：钢铁生锈实物图', 220);
  setImg('chem9a_hy_mid_26_q3_a',  'assets/papers/jn-9-chem-a-huaiyin-mid-2026/q3_a.png',  '第3题选项A图：给试管中大量液体加热实验操作示意图', 190);
  setImg('chem9a_hy_mid_26_q3_b',  'assets/papers/jn-9-chem-a-huaiyin-mid-2026/q3_b.png',  '第3题选项B图：用燃着的酒精灯引燃另一只酒精灯实验操作示意图', 190);
  setImg('chem9a_hy_mid_26_q3_c',  'assets/papers/jn-9-chem-a-huaiyin-mid-2026/q3_c.png',  '第3题选项C图：向试管倾倒液体时瓶塞正放桌面实验操作示意图', 190);
  setImg('chem9a_hy_mid_26_q3_d',  'assets/papers/jn-9-chem-a-huaiyin-mid-2026/q3_d.png',  '第3题选项D图：手握试管利用热胀冷缩检查装置气密性示意图', 190);
  setImg('chem9a_hy_mid_26_q6',    'assets/papers/jn-9-chem-a-huaiyin-mid-2026/q6.png',    '第6题图：钠元素周期表信息格（11 Na 钠 22.989）与钠原子结构示意图（+11 2 8 1）', 300);
  setImg('chem9a_hy_mid_26_q9',    'assets/papers/jn-9-chem-a-huaiyin-mid-2026/q9.png',    '第9题图：1911年卢瑟福α粒子轰击金箔散射实验示意图（α粒子折回、发生偏转、未发生偏转）', 420);
  setImg('chem9a_hy_mid_26_q13',   'assets/papers/jn-9-chem-a-huaiyin-mid-2026/q13.png',   '第13题图：樟脑酒精“天气瓶”在10℃（甲）、20℃（乙）、30℃（丙）时的溶解与结晶状态示意图', 360);
  setImg('chem9a_hy_mid_26_q15_a', 'assets/papers/jn-9-chem-a-huaiyin-mid-2026/q15_a.png', '第15题选项A图：常温下向KCl不饱和溶液中加入KCl固体时溶液质量随加入KCl质量变化图像', 230);
  setImg('chem9a_hy_mid_26_q15_b', 'assets/papers/jn-9-chem-a-huaiyin-mid-2026/q15_b.png', '第15题选项B图：水通电分解时氢气与氧气质量随时间变化图像（斜率比2∶1）', 230);
  setImg('chem9a_hy_mid_26_q15_c', 'assets/papers/jn-9-chem-a-huaiyin-mid-2026/q15_c.png', '第15题选项C图：木炭在充满氧气的密闭容器中燃烧时物质总质量随时间变化图像', 230);
  setImg('chem9a_hy_mid_26_q15_d', 'assets/papers/jn-9-chem-a-huaiyin-mid-2026/q15_d.png', '第15题选项D图：红磷在盛有空气的密闭容器中燃烧时磷元素质量随时间降至零的图像', 230);
  setImg('chem9a_hy_mid_26_q17',   'assets/papers/jn-9-chem-a-huaiyin-mid-2026/q17.png',   '第17题图：电解水实验装置示意图（含左右活塞、a管与b管气体液面及电源）', 280);
  setImg('chem9a_hy_mid_26_q18',   'assets/papers/jn-9-chem-a-huaiyin-mid-2026/q18.png',   '第18题图：上方为气体制备与收集装置A～E；中部为MnO₂与FeCl₃催化过氧化氢分解实验装置与氧气体积分数曲线（图1～图3）；下方为铁丝与硫在氧气中燃烧实验装置', 680);
  setImg('chem9a_hy_mid_26_q19',   'assets/papers/jn-9-chem-a-huaiyin-mid-2026/q19.png',   '第19题图：上方为验证质量守恒定律实验一、实验二天平对比图；中部为甲醛（CH₂O）燃烧反应微观模拟示意图及原子图例；下方为燃烧法探究某固体物质元素组成实验装置', 640);
  setImg('chem9a_hy_mid_26_q20',   'assets/papers/jn-9-chem-a-huaiyin-mid-2026/q20.png',   '第20题图：图1为拉瓦锡测定空气中氧气含量装置（曲颈瓶、玻璃钟罩、汞槽）；图2为铜粉加热测定空气中氧气含量装置（注射器、硬质玻璃管、铜粉、橡胶塞、气球）', 660);

  // #461 jn-9-chem-a-licheng-mid-2026 (17 PNGs)
  setImg('v-lc9acm26-q1-a', 'assets/papers/jn-9-chem-a-licheng-mid-2026/q1_a.png', '第1题选项A图：绿色植物光合作用实物图', 220);
  setImg('v-lc9acm26-q1-b', 'assets/papers/jn-9-chem-a-licheng-mid-2026/q1_b.png', '第1题选项B图：运载火箭发射实物图', 220);
  setImg('v-lc9acm26-q1-c', 'assets/papers/jn-9-chem-a-licheng-mid-2026/q1_c.png', '第1题选项C图：高温钢铁冶炼实物图', 220);
  setImg('v-lc9acm26-q1-d', 'assets/papers/jn-9-chem-a-licheng-mid-2026/q1_d.png', '第1题选项D图：冰块融化实物图', 220);
  setImg('v-lc9acm26-q4-a', 'assets/papers/jn-9-chem-a-licheng-mid-2026/q4_a.png', '第4题选项A图：用燃着的酒精灯引燃另一只酒精灯实验操作示意图', 190);
  setImg('v-lc9acm26-q4-b', 'assets/papers/jn-9-chem-a-licheng-mid-2026/q4_b.png', '第4题选项B图：向试管倾倒液体时瓶塞正放桌面实验操作示意图', 190);
  setImg('v-lc9acm26-q4-c', 'assets/papers/jn-9-chem-a-licheng-mid-2026/q4_c.png', '第4题选项C图：手握试管利用热胀冷缩检查装置气密性示意图', 190);
  setImg('v-lc9acm26-q4-d', 'assets/papers/jn-9-chem-a-licheng-mid-2026/q4_d.png', '第4题选项D图：给试管中过量液体加热实验操作示意图', 190);
  setImg('v-lc9acm26-q5',   'assets/papers/jn-9-chem-a-licheng-mid-2026/q5.png',   '第5题图：钙元素周期表信息格（20 Ca 钙 40.08）与钙原子结构示意图（+20 2 8 8 2）', 320);
  setImg('v-lc9acm26-q9',   'assets/papers/jn-9-chem-a-licheng-mid-2026/q9.png',   '第9题图：铜粉加热测定空气中氧气含量实验装置图（注射器、硬质玻璃管、铜粉、气球、酒精灯）', 320);
  setImg('v-lc9acm26-q11',  'assets/papers/jn-9-chem-a-licheng-mid-2026/q11.png',  '第11题图：一氧化碳与氧气点燃生成二氧化碳的化学反应微观模拟示意图（甲、乙、丙及碳原子、氧原子图例）', 580);
  setImg('v-lc9acm26-q13',  'assets/papers/jn-9-chem-a-licheng-mid-2026/q13.png',  '第13题图：电解水实验装置示意图（含左右活塞、a管与b管气体液面及正负电源）', 220);
  setImg('v-lc9acm26-q15',  'assets/papers/jn-9-chem-a-licheng-mid-2026/q15.png',  '第15题图：红磷测氧数字化实验三联图（图1测量氧气含量的装置、图2氧气含量随时间变化图、图3压强随时间变化图）', 680);
  setImg('v-lc9acm26-q18',  'assets/papers/jn-9-chem-a-licheng-mid-2026/q18.png',  '第18题图：某品牌补钙剂（Caltrate）瓶身实物图及部分产品说明书（含碳酸钙1.5g、维生素D₃等成分与用法）', 620);
  setImg('v-lc9acm26-q19',  'assets/papers/jn-9-chem-a-licheng-mid-2026/q19.png',  '第19题图：验证质量守恒定律两组天平装置对比图（甲：白磷密闭气球锥形瓶；乙：稀盐酸与石灰石粉末敞口烧杯）', 520);
  setImg('v-lc9acm26-q20',  'assets/papers/jn-9-chem-a-licheng-mid-2026/q20.png',  '第20题图：上方为实验室常见气体制备与收集装置A～E；下方为硫、铁丝、木炭在氧气中燃烧实验1～实验3', 640);
  setImg('v-lc9acm26-q21',  'assets/papers/jn-9-chem-a-licheng-mid-2026/q21.png',  '第21题图：图1过氧化氢分解压强传感器实验装置；图2不同用量二氧化锰（0.04g、0.08g、0.12g）压强随时间变化曲线', 640);

  // #464 jn-9-chem-a-haichuan-dec-2026 (16 PNGs)
  setImg('v-hc9acdec26-q4-a',  'assets/papers/jn-9-chem-a-haichuan-dec-2026/q4_a.png',  '第4题选项A图：量筒量取液体读数示意图（刻度30至60mL）', 180);
  setImg('v-hc9acdec26-q4-b',  'assets/papers/jn-9-chem-a-haichuan-dec-2026/q4_b.png',  '第4题选项B图：二氧化碳验满时将燃着的木条伸入集气瓶内示意图', 180);
  setImg('v-hc9acdec26-q4-c',  'assets/papers/jn-9-chem-a-haichuan-dec-2026/q4_c.png',  '第4题选项C图：胶头滴管垂直悬空于试管口正上方滴加液体示意图', 180);
  setImg('v-hc9acdec26-q4-d',  'assets/papers/jn-9-chem-a-haichuan-dec-2026/q4_d.png',  '第4题选项D图：用镊子将pH试纸直接浸入待测溶液示意图', 180);
  setImg('v-hc9acdec26-q6',    'assets/papers/jn-9-chem-a-haichuan-dec-2026/q6.png',    '第6题图：铷元素周期表信息格（37 Rb 铷 85.47）与铷原子（+37 2 8 N 8 1）、钠原子（+11 2 8 1）结构示意图', 440);
  setImg('v-hc9acdec26-q7',    'assets/papers/jn-9-chem-a-haichuan-dec-2026/q7.png',    '第7题图：太阳能热化学循环反应制取氢气流程图（Zn、ZnO、O₂、H₂O、H₂及反应Ⅰ 2027℃、反应Ⅱ 1127℃）', 360);
  setImg('v-hc9acdec26-q11',   'assets/papers/jn-9-chem-a-haichuan-dec-2026/q11.png',   '第11题图：太阳能人工光合成燃料反应微观模拟示意图（甲、乙、丙、丁及氢、氧、碳原子图例）', 620);
  setImg('v-hc9acdec26-q13',   'assets/papers/jn-9-chem-a-haichuan-dec-2026/q13.png',   '第13题图：甲、乙、丙三种物质在不同温度（t₁、t₂、t₃）下的溶解度曲线图', 320);
  setImg('v-hc9acdec26-q14-a', 'assets/papers/jn-9-chem-a-haichuan-dec-2026/q14_a.png', '第14题选项A图：二氧化锰质量随反应时间变化图像', 210);
  setImg('v-hc9acdec26-q14-b', 'assets/papers/jn-9-chem-a-haichuan-dec-2026/q14_b.png', '第14题选项B图：水质量随反应时间变化图像', 210);
  setImg('v-hc9acdec26-q14-c', 'assets/papers/jn-9-chem-a-haichuan-dec-2026/q14_c.png', '第14题选项C图：过氧化氢质量随反应时间变化图像', 210);
  setImg('v-hc9acdec26-q14-d', 'assets/papers/jn-9-chem-a-haichuan-dec-2026/q14_d.png', '第14题选项D图：生成氧气质量随反应时间变化图像', 210);
  setImg('v-hc9acdec26-q17',   'assets/papers/jn-9-chem-a-haichuan-dec-2026/q17.png',   '第17题图：左为黄河水过滤实验装置图；右为图2相同质量生石灰与自热粉加水后温度随时间变化曲线', 620);
  setImg('v-hc9acdec26-q18',   'assets/papers/jn-9-chem-a-haichuan-dec-2026/q18.png',   '第18题图：实验室气体制备、干燥、除杂、收集与塑料试样燃烧探究装置A～F', 640);
  setImg('v-hc9acdec26-q19',   'assets/papers/jn-9-chem-a-haichuan-dec-2026/q19.png',   '第19题图：固体混合物A加稀H₂SO₄溶液与NaOH溶液推断实验流程图（含气体B、滤液C、沉淀D、白色沉淀E、滤液F、蓝色沉淀G）', 680);
  setImg('v-hc9acdec26-q20',   'assets/papers/jn-9-chem-a-haichuan-dec-2026/q20.png',   '第20题图：图1蒸馏法淡化海水模拟实验装置（试管a、b）；图2溶液总质量随滴入NaOH溶液质量变化曲线（A点、B点、40g）', 640);

  // #465 jn-8-phy-b-tianqiao-mid-2024 (25 PNGs)
  setImg('v-tq8bpm24-q2-a',  'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q2_a.png',  '第2题选项A图：尖头安全锤实物图', 180);
  setImg('v-tq8bpm24-q2-b',  'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q2_b.png',  '第2题选项B图：铺设在枕木上的铁轨实物图', 220);
  setImg('v-tq8bpm24-q2-c',  'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q2_c.png',  '第2题选项C图：宽背带书包实物图', 180);
  setImg('v-tq8bpm24-q2-d',  'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q2_d.png',  '第2题选项D图：装有宽大履带的坦克模型图', 210);
  setImg('v-tq8bpm24-q3',    'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q3.png',    '第3题图：1684年帕斯卡裂桶实验示意图', 180);
  setImg('v-tq8bpm24-q4',    'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q4.png',    '第4题图：水平桌面缓慢推动长木板（图甲、图乙）示意图', 420);
  setImg('v-tq8bpm24-q6',    'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q6.png',    '第6题图：倒置塑料瓶盆景自动给水装置示意图', 300);
  setImg('v-tq8bpm24-q7',    'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q7.png',    '第7题图：装有同种液体的甲、乙玻璃容器示意图', 210);
  setImg('v-tq8bpm24-q9',    'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q9.png',    '第9题图：用气球将帽子送到楼上的情景示意图', 190);
  setImg('v-tq8bpm24-q10',   'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q10.png',   '第10题图：辽宁号航空母舰战斗机起飞实物图', 340);
  setImg('v-tq8bpm24-q11',   'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q11.png',   '第11题图：水中漂浮的西红柿与沉底的石头示意图', 280);
  setImg('v-tq8bpm24-q12',   'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q12.png',   '第12题图：标有A、B两处的剪刀示意图', 240);
  setImg('v-tq8bpm24-q13-a', 'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q13_a.png', '第13题选项A图：园艺剪刀实物图', 190);
  setImg('v-tq8bpm24-q13-b', 'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q13_b.png', '第13题选项B图：手持筷子实物图', 200);
  setImg('v-tq8bpm24-q13-c', 'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q13_c.png', '第13题选项C图：核桃夹实物图', 220);
  setImg('v-tq8bpm24-q13-d', 'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q13_d.png', '第13题选项D图：瓶盖起子实物图', 200);
  setImg('v-tq8bpm24-q15',   'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q15.png',   '第15题图：司机利用动滑轮拉出陷入泥潭的汽车示意图', 340);
  setImg('v-tq8bpm24-q18',   'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q18.png',   '第18题图：国产C919大型商用客机正面实物图', 360);
  setImg('v-tq8bpm24-q23',   'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q23.png',   '第23题图：图甲济南南部山区渗漏带与趵突泉成因示意图、图乙活塞式抽水机示意图', 500);
  setImg('v-tq8bpm24-q25',   'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q25.png',   '第25题图：静止在斜面上的物体A示意图', 300);
  setImg('v-tq8bpm24-q26',   'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q26.png',   '第26题图：漂浮在水面上的小黄鸭示意图', 260);
  setImg('v-tq8bpm24-q29',   'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q29.png',   '第29题图：国产15式轻型坦克实物图', 360);
  setImg('v-tq8bpm24-q30',   'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q30.png',   '第30题图：U形管液体压强计探究液体内部压强特点实验图（图A至图F）', 680);
  setImg('v-tq8bpm24-q31',   'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q31.png',   '第31题图：上方为探究影响浮力大小因素图甲与图乙（1～5）；下方为探究阿基米德原理实验步骤图A～D', 660);
  setImg('v-tq8bpm24-q32',   'assets/papers/jn-8-phy-b-tianqiao-mid-2024/q32.png',   '第32题图：探究杠杆平衡条件实验图甲（调平前）与图乙（水平平衡挂钩码）', 560);

  // #473 jn-8-cn-a-laiwu-mid-2026 (2 PNGs)
  setImg('v-lw8acnm26-q5', 'assets/papers/jn-8-cn-a-laiwu-mid-2026/q5.png', '第5题图表：“亚运会获奖运动员关注维度人数占比”七、八、九年级柱状统计图', 520);
  setImg('v-lw8acnm26-m4', 'assets/papers/jn-8-cn-a-laiwu-mid-2026/m4.png', '材料四图表：《关于落实职工带薪休假促进旅游出行的调查分析表》三组水平占比条形图', 480);

  // #474 jn-8-cn-a-licheng-mid-2026 (1 PNGs)
  setImg('cn8a_lc_mid_26_m1_obs', 'assets/papers/jn-8-cn-a-licheng-mid-2026/m1_obs.png', '四（一）材料一配图：四类天地空气象观测设备示意图（风云气象卫星每5分钟传回“大气CT影像图”、探空气球每12小时升空采集垂直气象数据、540多部天气雷达每6分钟更新回波图捕捉云滴和雨滴、7.6万多个地面自动气象站实时监测温湿度与风速等数据）', 660);

  // #475 jn-8-cn-a-shizhong-mid-2026 (1 PNGs)
  setImg('cn8a_sz_mid_26_m1_chart', 'assets/papers/jn-8-cn-a-shizhong-mid-2026/m1_chart.png', '材料一柱状图：“成为中国人”话题海外网络平台月均播放量增长趋势（2025年4月0.3亿次至2026年3月40亿次）', 520);

  // #476 jn-9-cn-a-gaoxin-dec-2025 (1 PNGs)
  setImg('v-gx9acn25-q5', 'assets/papers/jn-9-cn-a-gaoxin-dec-2025/q5.png', '第5题原卷配图：图表1《人们庆祝传统节日方式》（十年前与十年后比例对比柱状图）与图表2《庆祝传统节日的意义（可多选）》（扇形统计图）', 620);

  // #478 jn-8-cn-a-tianqiao-mid-2026 (1 PNGs)
  setImg('jn-8-cn-a-tianqiao-mid-2026:m2_chart', 'assets/papers/jn-8-cn-a-tianqiao-mid-2026/fig_m2_chart.png', '材料二图表：2021—2026年中国人形机器人产业规模及预测（产业规模柱状图与增长率折线图）', 520);

  // #479 jn-9-chem-a-changqing-mid-2026 (17 PNGs)
  setImg('v-cq9acm26-q4',    'assets/papers/jn-9-chem-a-changqing-mid-2026/q4.png',    '第4题图：铝元素周期表信息格（13 Al 铝 26.98）与铝原子结构示意图（+13 2 8 x）', 320);
  setImg('v-cq9acm26-q6-a',  'assets/papers/jn-9-chem-a-changqing-mid-2026/q6_a.png',  '第6题选项A：加热液体实验操作示意图', 190);
  setImg('v-cq9acm26-q6-b',  'assets/papers/jn-9-chem-a-changqing-mid-2026/q6_b.png',  '第6题选项B：滴加液体实验操作示意图', 190);
  setImg('v-cq9acm26-q6-c',  'assets/papers/jn-9-chem-a-changqing-mid-2026/q6_c.png',  '第6题选项C：倾倒液体实验操作示意图', 190);
  setImg('v-cq9acm26-q6-d',  'assets/papers/jn-9-chem-a-changqing-mid-2026/q6_d.png',  '第6题选项D：加热固体实验操作示意图', 190);
  setImg('v-cq9acm26-q8',    'assets/papers/jn-9-chem-a-changqing-mid-2026/q8.png',    '第8题图：图1氢气在空气中燃烧干冷烧杯检验水雾示意图；图2电解水实验装置示意图（活塞、a管、b管及电源正负极）', 380);
  setImg('v-cq9acm26-q10',   'assets/papers/jn-9-chem-a-changqing-mid-2026/q10.png',   '第10题图：红磷燃烧氧气浓度传感器实验装置及氧气体积分数（21%、15%、9%、3%、0，含a、b两点）随时间变化曲线', 400);
  setImg('v-cq9acm26-q11',   'assets/papers/jn-9-chem-a-changqing-mid-2026/q11.png',   '第11题图：某化学反应微观模拟示意图（反应前、原子拆分、反应后及不同元素原子图例）', 580);
  setImg('v-cq9acm26-q13',   'assets/papers/jn-9-chem-a-changqing-mid-2026/q13.png',   '第13题图：以太阳能为热源通过Fe₃O₄与FeO热化学循环分解水制取氢气的流程图（过程Ⅰ、过程Ⅱ、O₂、H₂O、H₂）', 340);
  setImg('v-cq9acm26-q14-a', 'assets/papers/jn-9-chem-a-changqing-mid-2026/q14_a.png', '第14题选项A图：气体体积随时间变化图像（O₂为4mL、H₂为2mL）', 220);
  setImg('v-cq9acm26-q14-b', 'assets/papers/jn-9-chem-a-changqing-mid-2026/q14_b.png', '第14题选项B图：氧气质量随加入过氧化氢质量变化先增后平图像', 220);
  setImg('v-cq9acm26-q14-c', 'assets/papers/jn-9-chem-a-changqing-mid-2026/q14_c.png', '第14题选项C图：固体质量从原点出发随时间先增后平图像', 220);
  setImg('v-cq9acm26-q14-d', 'assets/papers/jn-9-chem-a-changqing-mid-2026/q14_d.png', '第14题选项D图：固体中氧元素质量随时间由大于0处逐渐减小至大于0定值图像', 220);
  setImg('v-cq9acm26-q17',   'assets/papers/jn-9-chem-a-changqing-mid-2026/q17.png',   '第17题图：上方为山泉水净化实验流程图；中部为（3）圆形滤纸折叠示意图A～D；下方为（5）操作③蒸馏原装置（a蒸馏烧瓶、b冷凝管、c锥形瓶）与改进装置示意图', 660);
  setImg('v-cq9acm26-q18',   'assets/papers/jn-9-chem-a-changqing-mid-2026/q18.png',   '第18题图：上方为（1）实验室常见气体制备与收集装置A～E（含指定仪器a、b）；下方为（2）铁丝与木炭在氧气中燃烧实验一、实验二装置图', 640);
  setImg('v-cq9acm26-q19',   'assets/papers/jn-9-chem-a-changqing-mid-2026/q19.png',   '第19题图：A～H八种物质转化关系流程图（反应①加热、反应②E、反应③G点燃）', 380);
  setImg('v-cq9acm26-q20',   'assets/papers/jn-9-chem-a-changqing-mid-2026/q20.png',   '第20题图：上方为（1）配制50g质量分数为5%氯化钠溶液操作示意图A～E；下方为（2）过氧化氢分解反应装置与装置内物质总质量（100.5g降至95.7g）随时间变化曲线', 640);

  // #480 jn-9-phy-a-changqing-mid-2026 (23 PNGs)
  setImg('v-cq9apm26-q6-a', 'assets/papers/jn-9-phy-a-changqing-mid-2026/q6_a.png', '第6题选项A四冲程内燃机冲程示意图', 175);
  setImg('v-cq9apm26-q6-b', 'assets/papers/jn-9-phy-a-changqing-mid-2026/q6_b.png', '第6题选项B四冲程内燃机冲程示意图', 175);
  setImg('v-cq9apm26-q6-c', 'assets/papers/jn-9-phy-a-changqing-mid-2026/q6_c.png', '第6题选项C四冲程内燃机冲程示意图', 175);
  setImg('v-cq9apm26-q6-d', 'assets/papers/jn-9-phy-a-changqing-mid-2026/q6_d.png', '第6题选项D四冲程内燃机冲程示意图', 175);
  setImg('v-cq9apm26-q8',   'assets/papers/jn-9-phy-a-changqing-mid-2026/q8.png',   '第8题图：宾馆房卡插槽取电装置实物图', 190);
  setImg('v-cq9apm26-q9-a', 'assets/papers/jn-9-phy-a-changqing-mid-2026/q9_a.png', '第9题选项A电路图', 210);
  setImg('v-cq9apm26-q9-b', 'assets/papers/jn-9-phy-a-changqing-mid-2026/q9_b.png', '第9题选项B电路图', 210);
  setImg('v-cq9apm26-q9-c', 'assets/papers/jn-9-phy-a-changqing-mid-2026/q9_c.png', '第9题选项C电路图', 190);
  setImg('v-cq9apm26-q9-d', 'assets/papers/jn-9-phy-a-changqing-mid-2026/q9_d.png', '第9题选项D电路图', 190);
  setImg('v-cq9apm26-q10',  'assets/papers/jn-9-phy-a-changqing-mid-2026/q10.png',  '第10题图：含开关S₁、S₂、灯泡L₁、L₂与电流表的实物连接图', 320);
  setImg('v-cq9apm26-q12',  'assets/papers/jn-9-phy-a-changqing-mid-2026/q12.png',  '第12题图：电表指针偏转表盘示意图', 280);
  setImg('v-cq9apm26-q14',  'assets/papers/jn-9-phy-a-changqing-mid-2026/q14.png',  '第14题图：防盗报警文物展示台结构与电路示意图', 400);
  setImg('v-cq9apm26-q15',  'assets/papers/jn-9-phy-a-changqing-mid-2026/q15.png',  '第15题图：图1加热实验装置与图2甲、乙液体温度随时间变化图像', 380);
  setImg('v-cq9apm26-q17',  'assets/papers/jn-9-phy-a-changqing-mid-2026/q17.png',  '第17题图：水火箭外观图（a）与内部结构图（b）', 380);
  setImg('v-cq9apm26-q18',  'assets/papers/jn-9-phy-a-changqing-mid-2026/q18.png',  '第18题图：图甲电路图与图乙电流表指针示数图', 420);
  setImg('v-cq9apm26-q19',  'assets/papers/jn-9-phy-a-changqing-mid-2026/q19.png',  '第19题图：家用调光台灯与旋钮电位器内部结构示意图', 420);
  setImg('v-cq9apm26-q20',  'assets/papers/jn-9-phy-a-changqing-mid-2026/q20.png',  '第20题图：含电池组、开关、电流表与灯泡L₁、L₂的实验电路实物连接图', 300);
  setImg('v-cq9apm26-q22',  'assets/papers/jn-9-phy-a-changqing-mid-2026/q22.png',  '第22题图：氢燃料电池大巴车实物图', 290);
  setImg('v-cq9apm26-q23',  'assets/papers/jn-9-phy-a-changqing-mid-2026/q23.png',  '第23题图：含灯泡L₁、L₂与电流表A₁、A₂、A的电路图', 250);
  setImg('v-cq9apm26-q24',  'assets/papers/jn-9-phy-a-changqing-mid-2026/q24.png',  '第24题图：3D打印笔绘画场景图（a）与简化加热电路图（b）', 440);
  setImg('v-cq9apm26-q25',  'assets/papers/jn-9-phy-a-changqing-mid-2026/q25.png',  '第25题图：探究水沸腾实验装置图甲、温度计示数图乙与沸腾图像图丙', 560);
  setImg('v-cq9apm26-q26',  'assets/papers/jn-9-phy-a-changqing-mid-2026/q26.png',  '第26题图：比较不同液体比热容与不同燃料热值实验装置甲乙丙及温度时间图像丁', 640);
  setImg('v-cq9apm26-q27',  'assets/papers/jn-9-phy-a-changqing-mid-2026/q27.png',  '第27题图：探究电流与电阻关系电路图（a）、待补全实物图（b）与电压表示数图（c）', 600);

  // #481 jn-9-eng-a-changqing-mid-2026 (11 PNGs)
  setImg('eng9a_cq_mid_26_read_a', 'assets/papers/jn-9-eng-a-changqing-mid-2026/read_a.png', '阅读理解A篇配图：四款AI学习应用（Quizlet、Duolingo、Khanmigo、Xiaoyuan AI）图标、文字介绍与点赞评论分享交互栏', 680);
  setImg('eng9a_cq_mid_26_read_b', 'assets/papers/jn-9-eng-a-changqing-mid-2026/read_b.png', '阅读理解B篇配图：年轻女农机手驾驶拖拉机在农田劳作的黑白插图', 280);
  setImg('eng9a_cq_mid_26_q35_a', 'assets/papers/jn-9-eng-a-changqing-mid-2026/q35_a.png', '第35题篇章结构示意图：第1段在上方总领下方并列的第2、3、4段', 140);
  setImg('eng9a_cq_mid_26_q35_b', 'assets/papers/jn-9-eng-a-changqing-mid-2026/q35_b.png', '第35题篇章结构示意图：上方并列的第2、3、4段汇入下方第1段', 130);
  setImg('eng9a_cq_mid_26_q35_c', 'assets/papers/jn-9-eng-a-changqing-mid-2026/q35_c.png', '第35题篇章结构示意图：第1、2、3、4段横向依次相连', 170);
  setImg('eng9a_cq_mid_26_q35_d', 'assets/papers/jn-9-eng-a-changqing-mid-2026/q35_d.png', '第35题篇章结构示意图：第1段引出第2段，再向下分出第3、4段', 120);
  setImg('eng9a_cq_mid_26_q76', 'assets/papers/jn-9-eng-a-changqing-mid-2026/q76.png', '第76题情境运用配图：著名农业科学家袁隆平肖像简笔画', 200);
  setImg('eng9a_cq_mid_26_q77', 'assets/papers/jn-9-eng-a-changqing-mid-2026/q77.png', '第77题情境运用配图：五名学生围坐在一起开展小组合作讨论', 200);
  setImg('eng9a_cq_mid_26_q78', 'assets/papers/jn-9-eng-a-changqing-mid-2026/q78.png', '第78题情境运用配图：一名男生在实验桌前操作烧瓶与酒精灯做物理实验', 200);
  setImg('eng9a_cq_mid_26_q79', 'assets/papers/jn-9-eng-a-changqing-mid-2026/q79.png', '第79题情境运用配图：一名男子举起标有Memory字样的杠铃进行锻炼', 210);
  setImg('eng9a_cq_mid_26_q80', 'assets/papers/jn-9-eng-a-changqing-mid-2026/q80.png', '第80题情境运用配图：古代工匠在案前造纸的传统插画', 200);

  // #483 jn-9-cn-a-jinan-fin-2025 (2 PNGs)
  setImg('jn-9-cn-a-jinan-fin-2025:q4_charts', 'assets/papers/jn-9-cn-a-jinan-fin-2025/q4_charts.png', '第4题原卷双统计图表：左图为《学生参加红色研学活动情况》扇形统计图（了解且参加过24.52%、了解但没参加过35.33%、不了解且没参加过40.15%），右图为《学生对红色研学活动的态度》柱状统计图（十分期待65.35%、比较期待26.41%、一般8.24%、不期待0%）', 620);
  setImg('jn-9-cn-a-jinan-fin-2025:m2_chart', 'assets/papers/jn-9-cn-a-jinan-fin-2025/m2_chart.png', '材料二原卷图表：《2021—2026年中国人形机器人产业规模及预测》柱折组合图（2021—2026E规模分别为15.7、12.0、39.1、92.1、166.3、243.2亿元，增长率分别为23.50%、33.60%、85.70%、135.90%、80.60%、46.20%）', 520);

  // #484 jn-9-his-a-licheng-mid-2026 (7 PNGs)
  setImg('jn-9-his-a-licheng-mid-2026:q1', 'assets/papers/jn-9-his-a-licheng-mid-2026/q1.png', '第1题原卷配图：古埃及金字塔、两河流域乌尔金字形神塔、古罗马金字塔陵墓与玛雅人羽蛇神金字塔四幅实物照片及文字说明对照表', 680);
  setImg('jn-9-his-a-licheng-mid-2026:q12', 'assets/papers/jn-9-his-a-licheng-mid-2026/q12.png', '第12题原卷配图：近代欧洲殖民国家“三角贸易”路线示意图（美洲、欧洲、非洲，出程手工业品、中程待填方框、归程金银或特产）', 320);
  setImg('jn-9-his-a-licheng-mid-2026:q13', 'assets/papers/jn-9-his-a-licheng-mid-2026/q13.png', '第13题原卷配图：校本教材《欧洲百年》部分目录（第一章圈地运动、第二章人文主义、第三章扬帆出海、第四章血腥罪恶）', 520);
  setImg('jn-9-his-a-licheng-mid-2026:q17', 'assets/papers/jn-9-his-a-licheng-mid-2026/q17.png', '第17题原卷配图：英国资产阶级革命、美国独立战争与法国大革命三圆交集“影响”示意图', 260);
  setImg('jn-9-his-a-licheng-mid-2026:q19', 'assets/papers/jn-9-his-a-licheng-mid-2026/q19.png', '第19题原卷配图：19世纪英国和爱尔兰“叫醒工”用短棍敲门与长杆敲窗叫醒工人起床上班的两幅历史黑白照片', 460);
  setImg('jn-9-his-a-licheng-mid-2026:q26_1', 'assets/papers/jn-9-his-a-licheng-mid-2026/q26_1.png', '第26(1)题原卷配图：图1《新航路开辟示意图》（含迪亚士、达·伽马、哥伦布1492年及麦哲伦船队航行路线图例与待答航线A、B）', 640);
  setImg('jn-9-his-a-licheng-mid-2026:q26_2', 'assets/papers/jn-9-his-a-licheng-mid-2026/q26_2.png', '第26(2)题原卷配图：材料二三幅历史地图（图2《文艺复兴运动示意图》、图3《新航路开辟后人口的迁徙和物种的传播》、图4《18世纪中期欧洲国家的殖民地示意图》）', 680);

  // #485 jn-9-df-a-licheng-mid-2026 (2 PNGs)
  setImg('v-lc9adf26-q12', 'assets/papers/jn-9-df-a-licheng-mid-2026/q12.png', '第12题原卷漫画：两名佩戴安全帽的工程人员手持规划图纸考察老旧小区，左上角配文“我国将新增实施100万套城中村改造和危旧房改造”', 360);
  setImg('v-lc9adf26-q25', 'assets/papers/jn-9-df-a-licheng-mid-2026/q25.png', '第25题原卷漫画：左侧拟人化法典书《城市居民委员会组织法》手持写有“健全基层自治、推进民主协商、依法化解纠纷”的盾牌，指向右侧“人民调解委员会”窗口前在“调解民间纠纷”“社会力量参与社区服务”引导下握手言和的居民', 400);

  // #486 jn-9-his-a-huaiyin-mid-2026 (10 PNGs)
  setImg('v-hy9ahm26-q1',     'assets/papers/jn-9-his-a-huaiyin-mid-2026/q1.png',     '第1题图1：《汉谟拉比法典》石柱', 170);
  setImg('v-hy9ahm26-q4-a',   'assets/papers/jn-9-his-a-huaiyin-mid-2026/q4_a.png',   '第4题选项A：建筑遗址历史照片', 185);
  setImg('v-hy9ahm26-q4-b',   'assets/papers/jn-9-his-a-huaiyin-mid-2026/q4_b.png',   '第4题选项B：古代文学名著书影', 160);
  setImg('v-hy9ahm26-q4-c',   'assets/papers/jn-9-his-a-huaiyin-mid-2026/q4_c.png',   '第4题选项C：古代建筑遗址历史照片', 180);
  setImg('v-hy9ahm26-q4-d',   'assets/papers/jn-9-his-a-huaiyin-mid-2026/q4_d.png',   '第4题选项D：古代雕塑作品照片', 150);
  setImg('v-hy9ahm26-q10',    'assets/papers/jn-9-his-a-huaiyin-mid-2026/q10.png',    '第10题图2：“西欧经济和社会的发展”专题思维导图', 520);
  setImg('v-hy9ahm26-q14',    'assets/papers/jn-9-his-a-huaiyin-mid-2026/q14.png',    '第14题图3：1775—1783年美国独立战争时间轴', 520);
  setImg('v-hy9ahm26-q25',    'assets/papers/jn-9-his-a-huaiyin-mid-2026/q25.png',    '第25题图4：第二次工业革命新式交通工具（早期汽车与飞机）', 440);
  setImg('v-hy9ahm26-q26-f5', 'assets/papers/jn-9-his-a-huaiyin-mid-2026/q26_f5.png', '第26题图5：全彩《新航路开辟示意图》（含①②③④航线及图例）', 620);
  setImg('v-hy9ahm26-q29-m2', 'assets/papers/jn-9-his-a-huaiyin-mid-2026/q29_m2.png', '第29题材料二史料①：贵族宣读“解放”农奴的法令', 280);

  // #487 jn-9-his-a-changqing-mid-2026 (11 PNGs)
  setImg('v-cq9ahism26-q7-a',   'assets/papers/jn-9-his-a-changqing-mid-2026/q7_a.png',   '第7题选项A人物肖像图', 150);
  setImg('v-cq9ahism26-q7-b',   'assets/papers/jn-9-his-a-changqing-mid-2026/q7_b.png',   '第7题选项B人物肖像图', 150);
  setImg('v-cq9ahism26-q7-c',   'assets/papers/jn-9-his-a-changqing-mid-2026/q7_c.png',   '第7题选项C人物肖像图', 150);
  setImg('v-cq9ahism26-q7-d',   'assets/papers/jn-9-his-a-changqing-mid-2026/q7_d.png',   '第7题选项D人物肖像图', 150);
  setImg('v-cq9ahism26-q10',    'assets/papers/jn-9-his-a-changqing-mid-2026/q10.png',    '第10题折线图：1519—1630年墨西哥中部印第安人人口变化情况（单位：万人）', 420);
  setImg('v-cq9ahism26-q13',    'assets/papers/jn-9-his-a-changqing-mid-2026/q13.png',    '第13题图：美国现行流通的1美元纸币正面图案及说明（乔治·华盛顿肖像与V形环绕的13颗星星）', 480);
  setImg('v-cq9ahism26-q15',    'assets/papers/jn-9-his-a-changqing-mid-2026/q15.png',    '第15题图：世界近代史早期资产阶级革命历史场景图', 260);
  setImg('v-cq9ahism26-q17',    'assets/papers/jn-9-his-a-changqing-mid-2026/q17.png',    '第17题组图：威廉和玛丽加冕、波士顿倾茶事件、攻占巴士底狱、路易十六被处死', 640);
  setImg('v-cq9ahism26-q24',    'assets/papers/jn-9-his-a-changqing-mid-2026/q24.png',    '第24题时间轴：俄国发展之路（建立统一国家—①1697—逐步近代化—②1861—走向资本主义—③1917—建立社会主义）', 660);
  setImg('v-cq9ahism26-q26-m2', 'assets/papers/jn-9-his-a-changqing-mid-2026/q26_m2.png', '第26题材料二配图：图1美国设立哥伦布日、图2智利示威者抗议哥伦布日', 580);
  setImg('v-cq9ahism26-q29',    'assets/papers/jn-9-his-a-changqing-mid-2026/q29.png',    '第29题探究材料三组图片：第一组瓦特改进的蒸汽机与斯蒂芬森试验蒸汽机车、第二组工人砸毁机器与英国宪章运动中的群众集会、第三组马克思与《共产党宣言》书影', 520);

  // #488 jn-9-df-a-changqing-mid-2026 (2 PNGs)
  setImg('df9a_cq_mid_26_q21', 'assets/papers/jn-9-df-a-changqing-mid-2026/q21_history.png', '第21题原卷组图：纪念船、开国大典、十一届三中全会、天宫空间站四幅历史照片及图注', 680);
  setImg('df9a_cq_mid_26_q27', 'assets/papers/jn-9-df-a-changqing-mid-2026/q27_six_principles.png', '第27题原卷示意图：“六个必须坚持”（1必须坚持人民至上、2必须坚持自信自立、3必须坚持守正创新、4必须坚持问题导向、5必须坚持系统观念、6必须坚持胸怀天下）', 520);

  // #489 jn-9-his-a-shizhong-fin-2026 (8 PNGs)
  setImg('v-sz9ahisf26-q1',     'assets/papers/jn-9-his-a-shizhong-fin-2026/q1.png',     '第1题图1资料卡：主要内容（政治：推行县制；经济：鼓励耕织；军事：奖励军功）', 320);
  setImg('v-sz9ahisf26-q4',     'assets/papers/jn-9-his-a-shizhong-fin-2026/q4.png',     '第4题文物组图：图2小篆体十二字砖、图3“半两”青铜钱及钱范、图4铜量', 580);
  setImg('v-sz9ahisf26-q7',     'assets/papers/jn-9-his-a-shizhong-fin-2026/q7.png',     '第7题图5：南北朝时期的马头鹿形金步摇示意图', 180);
  setImg('v-sz9ahisf26-q14',    'assets/papers/jn-9-his-a-shizhong-fin-2026/q14.png',    '第14题图6：中世纪西欧封建庄园布局示意图', 340);
  setImg('v-sz9ahisf26-q16',    'assets/papers/jn-9-his-a-shizhong-fin-2026/q16.png',    '第16题图7：英国君主立宪制政体结构图示（国王、首相、议会、下院、上院）', 340);
  setImg('v-sz9ahisf26-q26-m1', 'assets/papers/jn-9-his-a-shizhong-fin-2026/q26_m1.png', '第26题材料一图文资料：隋唐选官制度史料、图10大运河示意图与皮日休诗、图11唐朝阎立本《步辇图》（局部）、图12日本奈良唐招提寺内的鉴真像与图13玄奘西行求法邮票', 640);
  setImg('v-sz9ahisf26-q28-m1', 'assets/papers/jn-9-his-a-shizhong-fin-2026/q28_m1.png', '第28题材料一图文资料：图14国家复兴管理局蓝鹰徽章与说明、图15美国政府雇佣工人修筑公路与国家工程管理署说明', 620);
  setImg('v-sz9ahisf26-q29-m1', 'assets/papers/jn-9-his-a-shizhong-fin-2026/q29_m1.png', '第29题材料一时间轴图示：1914年一战爆发、1919年巴黎和会召开、1921年华盛顿会议召开、1939年二战爆发、1945年雅尔塔会议召开、1947年冷战开始、1991年苏联解体', 600);

  // #490 jn-9-df-a-shizhong-fin-2026 (4 PNGs)
  setImg('jn-9-df-a-shizhong-fin-2026:q10', 'assets/papers/jn-9-df-a-shizhong-fin-2026/q10.png', '第10题原卷漫画《“好差评”》：五档评价按钮（很好、好、一般、差、很差）与双手点选示意图，配文“对政府的服务满意 可以‘点个赞’”“如果不满意 可以‘给差评’”', 360);
  setImg('jn-9-df-a-shizhong-fin-2026:q17', 'assets/papers/jn-9-df-a-shizhong-fin-2026/q17.png', '第17题原卷图：儿歌《石榴籽》（阿月词、徐敬曲，1=F 3/4拍）简谱选段与歌词', 330);
  setImg('jn-9-df-a-shizhong-fin-2026:q22', 'assets/papers/jn-9-df-a-shizhong-fin-2026/q22.png', '第22题原卷图：《建议》学习笔记时间轴示意图（01笔记一党中央总揽全局科学决策、02笔记二“十五五”时期推动高质量发展主题、03笔记三保障和改善民生办好人民满意教育与基本公共服务均等化）', 640);
  setImg('jn-9-df-a-shizhong-fin-2026:q25', 'assets/papers/jn-9-df-a-shizhong-fin-2026/q25.png', '第25题原卷图：《济南市轨道交通线网图（示意）》Jinan Rail Transit System Map', 400);

  // #491 jn-9-his-a-tianqiao-fin-2026 (15 PNGs)
  setImg('his9a_tq_fin_26_q1_a',  'assets/papers/jn-9-his-a-tianqiao-fin-2026/q1_a.png',          '第1题选项A配图：古埃及金字塔照片', 190);
  setImg('his9a_tq_fin_26_q1_b',  'assets/papers/jn-9-his-a-tianqiao-fin-2026/q1_b.png',          '第1题选项B配图：释迦牟尼佛像照片', 170);
  setImg('his9a_tq_fin_26_q1_c',  'assets/papers/jn-9-his-a-tianqiao-fin-2026/q1_c.png',          '第1题选项C配图：罗马大竞技场照片', 210);
  setImg('his9a_tq_fin_26_q1_d',  'assets/papers/jn-9-his-a-tianqiao-fin-2026/q1_d.png',          '第1题选项D配图：古希腊雕塑《掷铁饼者》照片', 160);
  setImg('his9a_tq_fin_26_q9',    'assets/papers/jn-9-his-a-tianqiao-fin-2026/q9_fig1.png',       '第9题图1：历史知识小卡片（关键词含亚历山大二世废除农奴制、林肯《解放黑人奴隶宣言》、明治维新“殖产兴业”）', 480);
  setImg('his9a_tq_fin_26_q12',   'assets/papers/jn-9-his-a-tianqiao-fin-2026/q12_fig2.png',      '第12题图2：国际共产主义运动发展示意图（1848年《共产党宣言》发表、1871年巴黎公社运动、1917年▲、二战后多国建立社会主义制度）', 620);
  setImg('his9a_tq_fin_26_q16',   'assets/papers/jn-9-his-a-tianqiao-fin-2026/q16_fig3.png',      '第16题图3：欧盟旗帜与100欧元纸币图', 460);
  setImg('his9a_tq_fin_26_q19',   'assets/papers/jn-9-his-a-tianqiao-fin-2026/q19_fig4.png',      '第19题图4：“当今世界之变”思维导图（含政治之变①、经济之变、文化之变、社会之变）', 540);
  setImg('his9a_tq_fin_26_q21_a', 'assets/papers/jn-9-his-a-tianqiao-fin-2026/q21_a.png',         '第21题选项A配图：刻有文字的甲骨照片', 150);
  setImg('his9a_tq_fin_26_q21_b', 'assets/papers/jn-9-his-a-tianqiao-fin-2026/q21_b.png',         '第21题选项B配图：毛公鼎及铭文照片', 165);
  setImg('his9a_tq_fin_26_q21_c', 'assets/papers/jn-9-his-a-tianqiao-fin-2026/q21_c.png',         '第21题选项C配图：秦半两钱币照片', 155);
  setImg('his9a_tq_fin_26_q21_d', 'assets/papers/jn-9-his-a-tianqiao-fin-2026/q21_d.png',         '第21题选项D配图：居延汉简照片', 160);
  setImg('his9a_tq_fin_26_q26',   'assets/papers/jn-9-his-a-tianqiao-fin-2026/q26_fig5_6.png',    '第26题材料一图5与图6：近代西方主要国家政体结构及依据文件示意图', 620);
  setImg('his9a_tq_fin_26_q27',   'assets/papers/jn-9-his-a-tianqiao-fin-2026/q27_fig7.png',      '第27题材料二图7：第二次工业革命时期交通发明历史照片', 240);
  setImg('his9a_tq_fin_26_q29',   'assets/papers/jn-9-his-a-tianqiao-fin-2026/q29_fig8_9_10.png', '第29题材料二配图：图8曲辕犁、图9筒车与图10玄奘西行路线图', 480);

  // #492 jn-8-his-a-licheng-fin-2026 (10 PNGs)
  setImg('v-lc8ahf26-q1',  'assets/papers/jn-8-his-a-licheng-fin-2026/q1.png',  '第1题图：1857—1860年英法联军入侵路线与第二次鸦片战争形势图', 270);
  setImg('v-lc8ahf26-q6',  'assets/papers/jn-8-his-a-licheng-fin-2026/q6.png',  '第6题图：康有为、《时务报》、谭嗣同殉难图三幅历史图片', 480);
  setImg('v-lc8ahf26-q8',  'assets/papers/jn-8-his-a-licheng-fin-2026/q8.png',  '第8题图：《南京条约》《天津条约》《北京条约》《马关条约》《辛丑条约》关系示意图（①）', 520);
  setImg('v-lc8ahf26-q9',  'assets/papers/jn-8-his-a-licheng-fin-2026/q9.png',  '第9题图：1906—1911年中国同盟会武装起义年代尺（萍浏醴、安庆绍兴、钦廉上思、河口、黄花岗起义）', 560);
  setImg('v-lc8ahf26-q19', 'assets/papers/jn-8-his-a-licheng-fin-2026/q19.png', '第19题图：华北八路军进攻与破击铁路形势图（百团大战形势图）', 340);
  setImg('v-lc8ahf26-q20', 'assets/papers/jn-8-his-a-licheng-fin-2026/q20.png', '第20题图：中国抗击日军人数（约240万人）及世界反法西斯战争中各国持续作战时间（中国14年）柱状图', 560);
  setImg('v-lc8ahf26-q23', 'assets/papers/jn-8-his-a-licheng-fin-2026/q23.png', '第23题图：宣传《中国土地法大纲》与翻身农民领取土地证历史照片', 480);
  setImg('v-lc8ahf26-q24', 'assets/papers/jn-8-his-a-licheng-fin-2026/q24.png', '第24题图：晋冀鲁豫解放军渡过黄河跃进中原大别山军事行动示意图', 220);
  setImg('v-lc8ahf26-q27', 'assets/papers/jn-8-his-a-licheng-fin-2026/q27.png', '第27(1)题图：新文化运动—五四运动—马克思主义的传播—各地共产党早期组织建立—中国共产党诞生思维导图', 520);
  setImg('v-lc8ahf26-q28', 'assets/papers/jn-8-his-a-licheng-fin-2026/q28.png', '第28(2)题图：中国工农红军长征路线全彩示意图', 480);
})();
