# 泉城题库 · 济南初中真题

网址：https://brainoralgorithm.github.io/TutorialWebsite/ （由 gh-pages 分支发布）

377 套济南各区真题（数学 122、英语 118、物理 94、语文 37、化学 3、历史/地理/生物各 1），共 15,858 题。在线作答、自动批改、逐题解析、错题重做、专项练习、单词本、Word 下载。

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
| `index.html` `app.js` | 首页、专项练习、错题本、我的、网址路由 |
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
