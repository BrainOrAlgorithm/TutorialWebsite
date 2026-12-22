/**
 * 泉城题库 · 试卷数据核心（浏览器与 Node 共用）
 * 负责：统一各批次试卷的字段写法、解析配图编号、统计题数与配图数。
 * 浏览器里由 qc-data.js / exam-engine.js 使用；Node 里由 tools/build_index.js 用来生成索引。
 */
(function (root) {
  const window = root;

  const PAPER_PROVENANCE_FALLBACK = {
    "jn-7-en-huaiyin-2026": { sourceOrg: "济南市槐荫区教研室", examDate: "2026年1月 · 七上期末统考", examType: "区统考期末" },
    "jn-7-en-tianqiao-2026": { sourceOrg: "济南市天桥区教研室", examDate: "2026年1月 · 七上期末统考", examType: "区统考期末" },
    "jn-7-en-tongkao-2026": { sourceOrg: "济南高新区教研室", examDate: "2026年1月 · 七上期末统考", examType: "区统考期末" },
    "jn-7-en-suyang-2026": { sourceOrg: "济南市章丘区教研室", examDate: "2026年1月 · 七上素养发展评估", examType: "区统考期末" },
    "jn-7-en-homework-2026": { sourceOrg: "济南市初中英语教研精选汇编", examDate: "2026年11月 · 七上专项作业精编", examType: "名校专项卷" },
    "jn-8-en-tianqiao-2026": { sourceOrg: "济南市天桥区教研室", examDate: "2026年1月 · 八上期末统考", examType: "区统考期末" },
    "jn-8-en-zhangqiu-2026": { sourceOrg: "济南市章丘区教研室", examDate: "2026年1月 · 八上期末统考", examType: "区统考期末" },
    "jn-8-en-tongkao-2026": { sourceOrg: "济南市东南片区联合教研组", examDate: "2026年1月 · 八上期末质量检测", examType: "片区统考期末" }
  };

  function getPaperProvenance(paper) {
    if (!paper) return { district: "济南市", sourceOrg: "济南教研真题", examDate: "", examType: "真题套卷", year: "2026" };
    const fb = PAPER_PROVENANCE_FALLBACK[paper.id] || {};
    const district = paper.district === "济南统考" ? "济南市统考" : (paper.district || "济南市统考");
    const year = String(paper.year || "2026");
    const sourceOrg = paper.sourceOrg || fb.sourceOrg || (district === "济南市统考" ? "济南市教育教学研究院" : `济南市${district}教研室`);
    const examDate = paper.examDate || fb.examDate || `${year}年 · ${paper.term || "学业检测"}`;
    const examType = paper.examType || fb.examType || (/中考/.test(paper.title || "") ? "中考真题" : /期中/.test(paper.term || paper.title || "") ? "期中真题" : /期末/.test(paper.term || paper.title || "") ? "期末真题" : "同步真题");
    return { district, sourceOrg, examDate, examType, year };
  }

  function normalizePaper(paper) {
      if (!paper || paper._normalized) return paper;
      paper._normalized = true;

      if (paper.district === "济南统考") paper.district = "济南市统考";
      paper.year = String(paper.year || "2026");

      if (!paper.stage) {
        paper.stage = /^高/.test(paper.grade || "") ? "gaokao" : "zhongkao";
      }
      if (!paper.stageLabel) {
        paper.stageLabel = paper.stage === "gaokao" ? "济南高考 · 高中" : "济南中考 · 初中";
      }

      const prov = getPaperProvenance(paper);
      paper.district = prov.district;
      paper.sourceOrg = prov.sourceOrg;
      paper.examDate = prov.examDate;
      paper.examType = prov.examType;

      if (!paper.summary) {
        paper.summary = paper.sourceNote || "";
      }
      if (!paper.examTime) {
        if (paper.duration) {
          paper.examTime = `笔试 ${paper.duration} 分钟${paper.totalScore ? `（满分 ${paper.totalScore} 分）` : ""}`;
        } else if (paper.totalScore) {
          paper.examTime = `笔试满分 ${paper.totalScore} 分`;
        } else {
          paper.examTime = "标准笔试时间";
        }
      }
      if (!paper.shortTitle) {
        paper.shortTitle = `${paper.year}${paper.district}${paper.grade}${paper.subject}`;
      }

      (paper.sections || []).forEach((sec) => {
        if (!sec) return;
        if (sec.type === "sentence" || sec.type === "short" || sec.type === "blank") sec.type = "fill";
        else if (sec.type === "multi") sec.type = "multi_mcq";
        else if (sec.type === "seven_five" || sec.type === "gapfill") sec.type = "gap75";
        else if (sec.type === "essay") sec.type = "writing";
        else if (sec.type === "mcq" && (/完形/.test(sec.title || "") || /cloze/i.test(sec.id || ""))) {
          sec.type = "cloze";
        }

        // 语文的简答题在数据里标成了 draw（作图），实际要写文字：改成可作答、对照答案自评
        if (paper.subject === "语文") (sec.questions || []).forEach((q) => { if (q && q.mode === "draw") { q.mode = "open"; q._subj = true; } });
        if (!sec.instruction && sec.subtitle) {
          sec.instruction = sec.subtitle;
        }
        if (!sec.visualId && sec.passageVisual) {
          sec.visualId = sec.passageVisual;
        }

        if (Array.isArray(sec.passage)) {
          const joined = sec.passage.filter((p) => p !== null && p !== undefined && String(p).trim() !== "").join("\n\n");
          if (sec.passageTitle && joined && !joined.startsWith(sec.passageTitle) && !joined.startsWith(`**${sec.passageTitle}**`)) {
            sec.passage = `**${sec.passageTitle}**\n\n${joined}`;
          } else {
            sec.passage = joined;
          }
        }

        if (paper.subject === "英语") { sec.plainTitle = plainTitle(sec.title); sec.headTells = headTells(sec); }

        if (!sec.optionBank && Array.isArray(sec.sharedOptions) && sec.sharedOptions.length > 0) {
          sec.optionBank = sec.sharedOptions.map((o) => {
            if (typeof o === "string") return o;
            return `${o.key}. ${o.text || ""}`.trim();
          });
        }

        const qList = sec.questions || [];
        if (sec.type === "writing" && qList.length > 0) {
          const q0 = qList[0];
          if (!sec.passage && q0.stem) sec.passage = q0.stem;
          if (!sec.modelEssay) sec.modelEssay = q0.sampleAnswer || q0.answer || "";
          if (!sec.visualId && (q0.visual || q0.imageId)) sec.visualId = q0.visual || q0.imageId;
          if (!sec.handout && (q0.handout || q0.analysis || q0.knowledgePoint)) {
            const corePts = [];
            if (q0.analysis) corePts.push(q0.analysis);
            if (q0.handout && q0.handout.core && q0.handout.core !== q0.analysis) corePts.push(q0.handout.core);
            const trapText = q0.handout && q0.handout.trap && !/^无[。.]?$/.test(String(q0.handout.trap).trim()) ? q0.handout.trap : "";
            sec.handout = {
              title: `${q0.knowledgePoint || getShortSectionTitle(sec.title)} · 写作讲义`,
              corePoints: corePts,
              vocabulary: (q0.handout && Array.isArray(q0.handout.vocab)) ? q0.handout.vocab : [],
              tips: trapText
            };
          }
          return;
        }

        const secCorePoints = [];
        const secVocabSet = new Set();
        const secTraps = [];

        qList.forEach((q) => {
          if (!q) return;
          if (q.num === undefined || q.num === null || q.num === "") {
            q.num = q.id;
          }
          if (!q.imageId && q.visual) {
            q.imageId = q.visual;
          }
          if (!q.keyPoint && q.knowledgePoint) {
            q.keyPoint = q.knowledgePoint;
          }

          // 去除题干开头与题号徽章重复的编号（如 "21. "）
          if (typeof q.stem === "string" && q.num !== undefined && q.num !== null) {
            const escNum = String(q.num).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            const stripped = q.stem.replace(new RegExp(`^\\s*${escNum}\\s*[.、．:：]\\s*`), "").trim();
            if (stripped) {
              q.stem = stripped;
            } else if (/^\s*\d+\s*[.、．:：]?\s*$/.test(q.stem)) {
              q.stem = sec.type === "gap75"
                ? `请选择填入第 ${q.num} 空的最佳选项：`
                : sec.type === "cloze"
                ? `请选择填入第 ${q.num} 空的最佳词汇：`
                : `请完成第 ${q.num} 题：`;
            }
          }

          // 合并 accept 同义答案数组至 "|" 分隔字符串
          if (Array.isArray(q.accept) && q.accept.length > 0) {
            const merged = [];
            const seen = new Set();
            const pushAns = (s) => {
              const t = String(s || "").trim();
              if (t && !seen.has(t)) {
                seen.add(t);
                merged.push(t);
              }
            };
            String(q.answer || "").split("|").forEach(pushAns);
            q.accept.forEach(pushAns);
            q.answer = merged.join("|");
          }

          // 规范化对象选项 [{ key, text, visual }] -> "A. text" 并保留 _optionVisuals
          if (Array.isArray(q.options) && q.options.some((o) => o && typeof o === "object")) {
            const optVisuals = {};
            q.options = q.options.map((o) => {
              if (typeof o === "string") return o;
              const k = String(o.key || "").trim().toUpperCase();
              if (o.visual) optVisuals[k] = o.visual;
              return `${k}. ${o.text || ""}`.trim();
            });
            if (Object.keys(optVisuals).length > 0) {
              q._optionVisuals = optVisuals;
            }
          }

          // 还原选句 / 匹配题：按共享选项池长度生成精确字母按钮（5选5 / 6选5 / 7选5）
          if (sec.type === "gap75" && (!q.options || q.options.length === 0) && Array.isArray(sec.optionBank) && sec.optionBank.length > 0) {
            q.options = sec.optionBank.map((o) => getOptionLetter(o)).filter(Boolean);
          }

          // 汇集逐题 handout（core / trap / vocab）用于题下提示与大题讲义自动合成
          if (q.handout && typeof q.handout === "object") {
            const coreStr = String(q.handout.core || "").trim();
            const trapStr = String(q.handout.trap || "").trim();
            const validTrap = trapStr && !/^无[。.]?$/.test(trapStr);
            if (validTrap) q.trap = trapStr;
            if (coreStr) q.core = coreStr;
            if (coreStr && secCorePoints.length < 7) {
              secCorePoints.push(`第${q.num}题 · ${coreStr}`);
            }
            if (validTrap && secTraps.length < 3) {
              secTraps.push(`第${q.num}题：${trapStr}`);
            }
            if (Array.isArray(q.handout.vocab)) {
              q.handout.vocab.forEach((v) => {
                const tv = String(v || "").trim();
                if (tv && secVocabSet.size < 16) secVocabSet.add(tv);
              });
            }
          }
        });

        // 若大题尚无独立 sec.handout，从逐题讲义自动聚合为讲义卡
        if (!sec.handout && (secCorePoints.length > 0 || secVocabSet.size > 0 || secTraps.length > 0)) {
          sec.handout = {
            auto: true, // 由逐题讲义汇总而来：页面上已在每道题下展示，只用于 Word 讲义
            title: `${getShortSectionTitle(sec.title)} · 核心考点与高频词块讲义`,
            corePoints: secCorePoints,
            vocabulary: Array.from(secVocabSet),
            tips: secTraps.join("；")
          };
        }
      });
    return paper;
  }

  function getSectionVisualId(paper, sec) {
    if (sec.visualId) return sec.visualId;
    if (sec.passageVisual) return sec.passageVisual;
    const map = window.JINAN_PAPER_VISUAL_MAP && window.JINAN_PAPER_VISUAL_MAP.sections;
    return map ? map[`${paper.id}::${sec.id}`] || "" : "";
  }

  function getQuestionVisualId(paper, sec, q) {
    if (q.imageId) return q.imageId;
    if (q.visual) return q.visual;
    const map = window.JINAN_PAPER_VISUAL_MAP && window.JINAN_PAPER_VISUAL_MAP.questions;
    return map ? map[`${paper.id}::${sec.id}::${q.num}`] || "" : "";
  }

  function getOptionVisualMap(paper, sec, q) {
    if (q && q._optionVisuals && Object.keys(q._optionVisuals).length > 0) return q._optionVisuals;
    const map = window.JINAN_PAPER_VISUAL_MAP && window.JINAN_PAPER_VISUAL_MAP.options;
    return map ? map[`${paper.id}::${sec.id}::${q.num}`] || null : null;
  }

  function getAnswerVisualId(paper, sec, q) {
    if (q.answerVisual) return q.answerVisual;
    const map = window.JINAN_PAPER_VISUAL_MAP && window.JINAN_PAPER_VISUAL_MAP.answers;
    return map ? map[`${paper.id}::${sec.id}::${q.num}`] || "" : "";
  }

  function getIllustrationSVG(id) {
    if (!id || !window.JINAN_ILLUSTRATIONS) return "";
    return window.JINAN_ILLUSTRATIONS[id] || "";
  }

  function getOptionLetter(optStr) {
    const m = String(optStr || "").trim().match(/^([A-Za-z])(?:\s*[.、:：]|\s|$)/);
    return m ? m[1].toUpperCase() : String(optStr || "").trim().toUpperCase();
  }

  function getOptionBody(optStr) {
    return String(optStr || "").trim().replace(/^[A-Za-z]\s*[.、:：]\s*/, "");
  }

  function getPaperMetaCounts(paper) {
    let qCount = 0;
    let writingCount = 0;
    let handoutCount = 0;
    const visualIds = new Set();

    (paper.sections || []).forEach((sec) => {
      const sv = getSectionVisualId(paper, sec);
      if (sv && getIllustrationSVG(sv)) visualIds.add(sv);
      if (sec.type === "writing") {
        writingCount += 1;
      } else {
        (sec.questions || []).forEach((q) => {
          qCount += 1;
          const qv = getQuestionVisualId(paper, sec, q);
          if (qv && getIllustrationSVG(qv)) visualIds.add(qv);
          const av = getAnswerVisualId(paper, sec, q);
          if (av && getIllustrationSVG(av)) visualIds.add(av);
          const ov = getOptionVisualMap(paper, sec, q);
          if (ov) Object.values(ov).forEach((id) => { if (getIllustrationSVG(id)) visualIds.add(id); });
        });
      }
      if (sec.handout) handoutCount += 1;
    });

    return {
      sectionCount: (paper.sections || []).length,
      qCount,
      writingCount,
      handoutCount,
      visualCount: visualIds.size
    };
  }

  // 大题短标题：去掉分值说明和“二（一）”“第二节”这类层级，书名号、引号里的间隔号不当分隔符
  // 英语大题名后面的中文大意（“C篇（与众不同的猩猩学校）”）会提前透露文章内容：做题时只显示题型名
  function plainTitle(title) {
    const t = String(title || "");
    if (/听力|作文|书面表达第二节|第二节 书面/.test(t)) return t;
    const m = t.match(/^(.*?(?:完形填空(?:\s*[A-E]\s?篇)?|补全对话(?:\s*·\s*七选五)?|[五六七]选五|阅读填空|阅读填词|短文填空|选词填空|语法填空|词汇语法(?:填空|运用)|情[境景]运用|(?:标题|图文|信息)匹配|阅读还原(?:\s*·\s*[五六七]选五)?|[A-E]\s?篇|第\s?\d\s?篇))(.*)$/);
    if (!m || !m[2].trim()) return t;
    const note = (m[2].match(/（[^（）]*(?:\d+\s*(?:小)?题|每小题|\d+\s*分|适当|正确形式)[^（）]*）\s*$/) || [""])[0].trim();
    return m[1] + (/[：:]|原卷|还原/.test(note) ? "" : note);
  }
  // 文章上方由网站加的标题（“C · A School with a Difference”）是不是等于标题题、主旨题的答案
  const HEAD = /^\s*\*\*\s*(?:(?:Passage\s+)?[A-E](?:\s?篇)?\s*·\s*)([^*\n]+?)\s*\*\*\s*/;
  function headOf(sec) {
    const p = String(sec.passage || ""), h = p.match(HEAD); if (h) return h;
    const t = sec.passageTitle && `**${sec.passageTitle}**`;
    return t && p.startsWith(t) ? [t, String(sec.passageTitle).replace(/^\s*Cloze\s*·\s*/i, "")] : null;
  }
  function headTells(sec) {
    const h = headOf(sec);
    if (!h) return false;
    const stop = new Set("a an the of to in on for and or is are be how what why it its with from by at as that this your their our".split(" "));
    const words = (x) => new Set(String(x || "").replace(/<[^>]+>|\*\*/g, "").toLowerCase().replace(/[^a-z ']+/g, " ").split(/\s+/).filter((y) => y && !stop.has(y)).map((y) => y.replace(/(ing|ed|es|s)$/, "")));
    const T = words(h[1]);
    // 完形、填空：标题里有某一空的答案
    if (/完形|填空|填词/.test(sec.title || "") && (sec.questions || []).some((q) => {
      let a = String((q && q.answer) || "").split("|")[0].trim();
      if (/^[A-G]$/.test(a)) { const o = (q.options || []).find((x) => (typeof x === "object" ? x.key : String(x).trim()[0]) === a); a = o ? (typeof o === "object" ? o.text : String(o).slice(2)) : ""; }
      const w = [...words(a)]; return w.length > 0 && w.length < 4 && w.every((x) => T.has(x));
    })) return true;
    return (sec.questions || []).some((q) => {
      const st = String((q && q.stem) || "");
      if (/\btitle\b/i.test(st)) return true;
      if (!/main(?:ly)?\b|purpose|mostly|talk about|about\?/i.test(st)) return false;
      const sc = (q.options || []).map((o) => { const k = typeof o === "object" ? o.key : String(o).trim()[0], w = words(typeof o === "object" ? o.text : String(o).slice(2)); return [k, [...w].filter((x) => T.has(x)).length / Math.max(1, Math.min(T.size, w.size))]; });
      const a = sc.find((x) => x[0] === String(q.answer).trim());
      return Boolean(a && a[1] >= 0.5 && a[1] > Math.max(0, ...sc.filter((x) => x !== a).map((x) => x[1])));
    });
  }
  // 还没交卷时看到的原文
  const plainPassage = (sec) => (sec.headTells ? String(sec.passage).slice(headOf(sec)[0].length).replace(/^\s+/, "") : sec.passage);

  function getShortSectionTitle(title) {
    const keep = String(title || "").replace(/《[^》]*》|“[^”]*”|【[^】]*】/g, (m) => m.replace(/·/g, "\u0001"));
    const clean = keep.replace(/（(?![一二三四五六七八九十]+）)[^（）]*(?:（[^（）]*）[^（）]*)*）/g, "").trim();
    const parts = clean.split("·").map((x) => x.trim()).filter(Boolean);
    const strip = (t) => t.replace(/^第[一二三四五六七八九十]+(?:节|部分)\s*/, "").replace(/^[一二三四五六七八九十]+(?:（[一二三四五六七八九十]+）)+[、．.\s]*/, "").replace(/^（[一二三四五六七八九十]+）\s*(?=\S)/, "").replace(/^第\s*\d+(?:\s*[-–~～]\s*\d+)?\s*题\s*(?=\S)/, "").trim();
    let t = "";
    if (parts.length >= 2) t = strip(parts[parts.length - 1]);
    // 作文题的末段常是英文题目，改用前一段的中文名
    if (parts.length >= 2 && !/[\u4e00-\u9fff]/.test(t) && !/^[A-Z]$/.test(t)) t = strip(parts[parts.length - 2]) || parts[0];
    if (!t) t = strip(parts[0] || clean) || parts[0] || clean;
    return t.replace(/\u0001/g, "·").replace(/[：:]$/, "");
  }


  // ==================== 标点与符号排版（只影响显示，不改动数据与判题） ====================
  // 中文用全角标点、英文用弯引号、数学用真正的减号；跳过标签、公式、下划线空格与 [[n|词]] 标记。
  const HAN = "\\u3400-\\u9fff";
  const RE_HAN_COMMA = new RegExp(`([${HAN}）】》”])[ ]*([,;:?!])[ ]*(?=[${HAN}（【《“①-⑳])`, "g");
  const FULL = { ",": "，", ";": "；", ":": "：", "?": "？", "!": "！" };
  const RE_HAN_PAREN = new RegExp(`([${HAN}，。；：、])\\(([^()\\n]*[${HAN}][^()\\n]*)\\)`, "g");
  const RE_HAN_DOTS = new RegExp(`(?:([${HAN}，。、”])\\.{3,}|\\.{3,}(?=[${HAN}]))`, "g");
  function typo(str, subject) {
    const src = String(str == null ? "" : str);
    if (!src) return "";
    const isMath = subject === "数学" || subject === "物理" || subject === "化学";
    let open = false, prev = "";
    const segs = src.split(/(<\/?[a-zA-Z][\w-]*(?:\s+[\w:-]+(?:="[^"]*")?)*\s*\/?>|\$\$?[^$]+\$\$?|_{2,}\d*_*|\[\[\d+\|)/);
    return segs.map((seg, i) => {
      if (i % 2) { if (seg[0] !== "<") prev = "x"; return seg; }
      let t = seg.replace(RE_HAN_COMMA, (m, a, b) => a + FULL[b]).replace(RE_HAN_PAREN, "$1（$2）").replace(RE_HAN_DOTS, (m, a) => (a || "") + "……").replace(/\.{3}(?!\.)/g, "…").replace(/(\S)\s?--+\s?(?=\S)/g, "$1—");
      let out = "";
      for (let k = 0; k < t.length; k++) {
        const c = t[k], p = k ? t[k - 1] : prev;
        if (c === "\n") { open = false; out += c; continue; }
        if (c === '"') {
          // 一句话只占引文的一头时，数个数会配反；左右能看出方向的先看左右：左边空、右边有字是前引号，反过来是后引号
          const n = k + 1 < t.length ? t[k + 1] : segs[i + 1] === undefined ? "" : /^</.test(segs[i + 1]) ? null : "x";
          const L = !p || /[\s(（\[“‘—]/.test(p), R = n === "" || (n !== null && /[\s,.;:!?)\]，。；：！？、）…—]/.test(n));
          if (n !== null && L !== R) open = R;
          out += open ? "”" : "“"; open = !open; continue;
        }
        if (c === "“") open = true; else if (c === "”") open = false;
        if (c === "'") {
          if (isMath) { out += /[A-Za-z₀-₉0-9]/.test(p) ? "′" : "’"; continue; }
          out += (!p || /[\s(（“"—]/.test(p)) && /[A-Za-z]/.test(t[k + 1] || "") && !/^'(?:s|t|m|re|ve|ll|d|em|til)\b/.test(t.slice(k)) ? "‘" : "’";
          continue;
        }
        out += c;
      }
      if (t) prev = t[t.length - 1];
      if (isMath) { const S = segs; if (i && /^\$/.test(S[i - 1])) out = out.replace(/^ - (?=[\dA-Za-z(√π|]|$)/, " − "); if (/^\$/.test(S[i + 1] || "")) out = out.replace(/([\dA-Za-z²³⁴)\]πα-ω|]) - $/, "$1 − "); }
      if (isMath) out = out.replace(/([\dA-Za-z²³⁴)\]πα-ω°′|]) - (?=[\dA-Za-z(√π.α-ω|\[])/g, (m, p, off, all) => (/(?:\d:\d\d|(?:19|20)\d\d)$/.test(all.slice(0, off + 1)) ? m : p + " − "));
      if (isMath) out = out.replace(/(^|[\s(（\[=,，、；;<>≤≥+×÷:：/|]|[\dA-Za-z²³⁴)\]πα-ω°′])-(?=[\dA-Za-z(√π.α-ω])/g, (m, a, off, all) => (/(?:19|20)\d\d$/.test(all.slice(0, off + 1)) && /^-?(?:19|20)\d\d/.test(all.slice(off + a.length + 1)) ? m : a + "−"));
      return out;
    }).join("").replace(/[A-Za-z]’(?=[A-Za-z])/g, (m) => m[0] + "ʼ"); // 英文单词里的撇号用窄的那种，不然会被中文标点字体撑宽
  }

  root.QCCore = { plainPassage, typo, normalizePaper, getPaperProvenance, getSectionVisualId, getQuestionVisualId, getOptionVisualMap, getAnswerVisualId, getIllustrationSVG, getOptionLetter, getOptionBody, getPaperMetaCounts, getShortSectionTitle };
})(typeof window !== "undefined" ? window : globalThis);
