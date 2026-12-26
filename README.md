# 泉城题库 · 济南初中真题

网址：https://brainoralgorithm.github.io/TutorialWebsite/ （由 gh-pages 分支发布）

988 套济南各区真题（英语 259、数学 232、语文 172、物理 140、化学 77、历史 47、道法 35、地理 14、生物 12），共 39,047 题。在线作答、自动批改、逐题解析、错题重做、专项练习、济南学府 3D 地图与档案、单词本、Word 下载。

## 接手这个网站先看这里

**第一份要读的是仓库根目录的 `交接文件.md`**：它写明先读哪些文件、每件事怎么做、现在做到哪里。

`docs/handoff/` 是完整的交接说明书：版面、字体、颜色、数据格式，每一科每一种题型怎么写精讲（都有真题范例），上线步骤，可以直接复制的提示词。

- `交接说明书.md` 给 AI 读；`交接说明书.docx`、`交接说明书.pdf` 是同样的内容。
- `待做清单.md`：还没有精讲的试卷，由 `node tools/coverage.js` 生成，做完一批重新运行。
- 改说明书：改 `docs/handoff/src/*.md`，再运行 `node docs/handoff/build.js`（本机要先起 `python3 -m http.server 8123`）。
- 各科写作规范在 `tools/en_guide.md`、`tools/analysis_guide_*.md`、`tools/sit_guide.md`、`tools/guides/`；英语工具在 `tools/en/`，画图在 `tools/figure/`，语法说明在 `tools/grammar/`，发布用 `tools/publish.sh`、`tools/live.sh`，截图用 `tools/shot.js`，查 Word 用 `tools/word_check.js`。

## 新增或修改试卷后必须做的两步

首页不再逐个引入 `papers/*.js`，而是读索引，打开哪套才下载哪套。所以只加文件不会显示，要重新生成索引：

```bash
node tools/build_index.js
node tools/build_pages.js
```

- `build_index.js` 读 `papers/*.js`、`data.js`、`illustrations-*.js`，生成 `data/`（索引、配图、专项练习目录、划词词典）。
- `build_pages.js` 生成 `p/`（每套试卷一个可被搜索的网页）和 `sitemap.xml`。
- 两个脚本都不会改动试卷文件。生成后把 `data/`、`p/`、`sitemap.xml` 一起提交，并把 `index.html` 里 `data/index.js?v=` 的数字加 1。
- 来不及生成时，可以临时在 `index.html` 里用 `<script src="papers/xxx.js"></script>` 引入，页面也能打开。

## 文件

| 文件 | 作用 |
| --- | --- |
| `index.html` `app.js` | 首页、专项练习、济南学府、错题本、我的、网址路由 |
| `schools-view.js` `data/schools.js` | 济南初中学府（主八区 220 所初中档案 + 官方精准 3D 交互地图，按需懒加载） |
| `highschools-view.js` `data/highschools.js` | 济南高中学府（58 所主八区高中 + 2024–2026 官方分数线/位次 + 官方高考拔尖档案 + 6 科分差诊断与 716 套真题精准配卷，按需懒加载） |
| `zongping-view.js` | 济南推荐生 / 2026 综合评价招生（免中考通道）独立频道（12 校 1,392 名额、3D 地图、官方笔面试考法、资格与把握度评估及补救规划） |
| `exam-engine.js` | 试卷页：作答、批改、解析、成绩、模拟考试、Word 导出 |
| `paper-core.js` | 试卷数据整理、配图对应、标点排版 |
| `qc-data.js` | 按需加载试卷与配图 |
| `topics.js` | 自动判断每道题的知识点（网页和脚本共用） |
| `vocab-book.js` `qc-audio.js` | 单词本；发音播放 |
| `ui.js` `site.css` | 提示、确认框；全站样式（一份，含白色、护眼、夜间三套背景） |
| `assets/fonts/` | 自带字体，按用字切片，由 `tools/fonts/build_fonts.py` 生成 |
| `tools/tts/` | 英语发音的生成方法，见其中的 README |

`styles.css`、`redesign.css`、`textbooks.js` 是旧版文件，页面已不再使用。

## 解析的数据写法

- `q.solution`：分步解答。`answer`、`knowledge[{name,content}]`、`idea`、`figures`、`options[{key,correct,reason}]`、`steps[{title,work[],why}]`、`check`、`scoring[]`、`pitfalls[]`、`summary`。有它时不再显示 `q.analysis`。
- `q.analysis`：文字解析。每行一步，`**① 读题**：……` 会排成左侧步骤名、右侧正文；`- A 错误：……` 会排成“逐项看”。
- 作文：`sec.modelEssay` 范文，`sec.writingGuide` 写作指导。

## 本地预览

```bash
python3 -m http.server 8123
```

## 逐题精讲（analysis/）

`analysis/<试卷 id>.js` 存放这套试卷的精讲内容，打开试卷时自动并入，不改动 `papers/` 里的原卷文件。样例：`analysis/jn-9-cn-b-shizhong-ym1-2026.js`（语文）、`analysis/jn-9-phy-shizhong-ym1-2026.js`（物理）。

- `q["题号"]`：`answer` 答案；`knowledge` 只写与这道题最贴合的考点；`idea` 思路；`options` 逐项判断；`steps` 解题步骤；`scoring` 评分；`pitfalls` 易错；`summary` 方法；`figures` 图解；`stemIssue` 原卷有误时的说明。两个大题题号相同时，键写成 `大题 id|题号`。
- `s["大题 id"]`：`translation` 文言文、古诗逐句翻译；`essay` 作文范文与逐段点评；`writingGuide` 审题、选材、构思、写法、满分理由。
- 改过 `papers/` 后运行 `node tools/check_papers.js`：题干、输入提示里不能出现答案（例如“如 BE”正好就是答案），也不能有口号式用语。
- 写作要求：`tools/analysis_guide_phy.md`（物理）、`tools/analysis_guide_cn.md`（语文）。每套一人写、另一人核对。
- 备料与审稿：`node tools/analysis_kit.js pack <试卷 id> <目录>` 把原卷整理成纯文字、配图拼成几张；`… review <试卷 id> <目录>` 把原题和精讲逐题并排，并拼出全部图解（需要本机起着网站）。
- 写完运行 `node tools/check_analysis.js <试卷 id>`（查漏题、答案与逐项判断是否一致、译文与原文是否对得上，并重算每个算式；“？”是疑点，要逐条看），再运行 `node tools/build_index.js`。
