# 泉城题库 · 英语发音生成说明（从头到尾）

网站上所有自制的英语发音（单词发音、例句朗读、整篇连读）都由本目录的脚本生成。
本文写给以后接手的人或其他 AI：**照着本文一步一步做，就能生成和网站上同一个声音、同样格式的音频；
在符合第 2 节要求的机器上，生成结果和原版逐字节完全相同（一个比特都不差）。**

> 一句话：开源朗读模型 **Kokoro-82M**（固定版本 `f3ff357…`），音色 **af_heart**（美式英语女声），
> 语速 **0.95**，每段音频用**固定随机种子**、**固定 2 个线程**、**CPU 指令集限定 AVX2** 生成，
> 输出 **24 kHz 单声道 Opus**；生成后用两个 **Whisper** 语音识别模型逐段校对。
> 生成任何要上网站的音频之前，必须先跑 `selftest.py` 并看到 `SELFTEST PASSED`。

> **2026-12-22 起的新做法（和下文不一致时以这里为准）**
>
> 1. **格式**：从 MP3（VBR 8 档，38 kbps）换成 **Opus**（单词 48 kbps，句子 32 kbps，扩展名 `.opus`）。模型、音色、语速、种子都没变，
>    只是保存得更细：和模型原声比的语音质量分（PESQ，满分 4.64）从 3.72 提高到 4.45～4.55，文件没有变大。
> 2. **单词**：引导语换成 “Now, listen to this one.”，单词前至少有 145 毫秒干净的停顿（原来的引导语有时不到 20 毫秒，单词开头显得突兀）。
> 3. **首尾和音量**（`finish()`）：单词前后固定留 0.08 / 0.15 秒安静，句子 0.06 / 0.18 秒；每段按同一个说话音量（−22 dB）整体放大或缩小，不做压缩。
> 4. **过关检查**（`listen.py`，代替 `verify.py`）：单词由两个识别模型各听一遍，两个都要对；再查杂声、爆音、停顿、长度、首尾是否安静。
>    不过关的自动换种子重录（最多 3 次），用了几号种子记在 `alt_seeds.json`，以后照样能逐字节重录。
> 5. **在 GitHub 的机器上录**：推送到 `claude/audio-run` 分支就会自动运行，不需要自己的电脑，也不需要人看着。
>    每台机器先用旧版程序重录 81 段原来的音频，和原版逐字节对比，再跑 `selftest.py`；有一个字节不同就不许录。
>    实测：新款 Intel（Xeon 6900、Platinum 8573C 等）完全相同；AMD 和 Platinum 8370C 有极小差别，会被自动排除。
>    录好的音频和检查结果在 `claude/audio-out` 分支。

---

## 目录

1. [这套发音是怎么来的（参数总表）](#1-这套发音是怎么来的参数总表)
2. [需要什么样的机器](#2-需要什么样的机器)
3. [从零安装（逐条命令）](#3-从零安装逐条命令)
4. [自检：确认能生成一模一样的音频](#4-自检确认能生成一模一样的音频)
5. [给一套试卷生成发音并校对](#5-给一套试卷生成发音并校对)
6. [为什么能做到逐字节相同（原理和实验）](#6-为什么能做到逐字节相同原理和实验)
7. [自检没通过怎么办](#7-自检没通过怎么办)
8. [批量生成](#8-批量生成)
9. [文件命名规则，以及网站怎样找到音频](#9-文件命名规则以及网站怎样找到音频)
10. [上线到网站](#10-上线到网站)
11. [文字是怎样变成朗读内容的（全部处理规则）](#11-文字是怎样变成朗读内容的全部处理规则)
12. [铁律与已有音频的说明](#12-铁律与已有音频的说明)
13. [本目录文件清单](#13-本目录文件清单)

---

## 1. 这套发音是怎么来的（参数总表）

| 项目 | 取值 | 在哪里定的 |
|---|---|---|
| 朗读模型 | Kokoro-82M（开源，Hugging Face：`hexgrad/Kokoro-82M`） | `gen_audio.py` 的 `MODEL_REPO` |
| 模型版本 | Hugging Face 提交号 `f3ff3571791e39611d31c381e3a41a3af07b4987` | `MODEL_REVISION` |
| 模型文件 | `kokoro-v1_0.pth`（327,212,226 字节）、`config.json`（2,351 字节） | `MODEL_FILES`（带 sha256，见下） |
| 音色 | `af_heart`（美式英语女声），文件 `voices/af_heart.pt`（523,425 字节） | `VOICE` |
| 口音 | 美式英语（Kokoro 的 `lang_code="a"`） | `KPipeline(lang_code="a")` |
| 语速 | 单词 0.95，句子 0.95 | `SPEED_WORD`、`SPEED_SENT` |
| 采样率 / 声道 | 24,000 Hz，单声道 | `SR` |
| 编码 | Opus，ffmpeg 调用 libopus 1.4，单词 48 kbps、句子 32 kbps，不写任何标签信息 | `encode()` |
| 随机种子 | 每段音频一个固定种子 = FNV-1a 32 位哈希（`"w:"`/`"s:"` + 文件名键） | `clip_seed()` |
| 线程数 | 固定 2 个 | `THREADS = 2` |
| CPU 指令集 | 限定 AVX2（`ATEN_CPU_CAPABILITY=avx2`、`MKL_CBWR=AVX2,STRICT`、`ONEDNN_MAX_CPU_ISA=AVX2`） | `gen_audio.py` 开头 |
| 注音 | misaki 0.9.4（Kokoro 自带的英语注音）+ spaCy `en_core_web_sm` 3.7.1；查不到的词用 espeak-ng 兜底 | `requirements.lock.txt` |
| 中文人名 | 按英语母语者读拼音的方式注音（`pinyin.py`） | 第 11 节 |
| 校对模型 | faster-whisper `small.en`（提交号 `d1d751a5f8271d482d14ca55d9e2deeebbae577f`）和 `medium.en`（提交号 `a29b04bd15381511a9af671baec01072039215e3`） | `listen.py` |
| 音素核对模型 | `facebook/wav2vec2-lv-60-espeak-cv-ft`（提交号 `ae45363bf3413b374fecd9dc8bc1df0e24c3b7f4`），只听音素、不认识单词 | `phones.py` |

模型文件的 sha256（脚本每次运行都会核对，不一致就直接停止）：

```
5abb01e2403b072bf03d04fde160443e209d7a0dad49a423be15196b9b43c17f  config.json
496dba118d1a58f5f3db2efc88dbdc216e0483fc89fe6e47ee1f2c53f18ad1e4  kokoro-v1_0.pth
0ab5709b8ffab19bfd849cd11d98f75b60af7733253ad0d67b12382a102cb4ff  voices/af_heart.pt
```

模型不放在仓库里（主文件 327 MB，超过 GitHub 单文件 100 MB 的上限）。脚本第一次运行时会按上面的
**固定提交号**从 Hugging Face 自动下载，并逐字节核对 sha256。所以即使模型作者以后更新了仓库，
这里下载到的也永远是同一份文件。不需要显卡，不需要任何账号或密钥，免费。

## 2. 需要什么样的机器

要**逐字节相同**，下面每一条都要满足（参考机器的实际情况写在括号里）：

| 要求 | 说明 |
|---|---|
| CPU 架构 x86-64，支持 AVX2 | 2013 年以后的大多数 Intel、2015 年以后的大多数 AMD 处理器都支持。Linux 上 `grep -o avx2 /proc/cpuinfo` 有输出即可。（参考机：Intel Xeon 2.30 GHz，4 核） |
| 操作系统 Ubuntu 24.04 | 为了拿到同一版本的 ffmpeg。（参考机：Ubuntu 24.04.5 LTS） |
| ffmpeg `7:6.1.1-3ubuntu5`，libopus0 `1.4-1build1` | Ubuntu 24.04 自带的版本，`apt-get install ffmpeg` 即可；`ffmpeg -version` 第一行应是 `ffmpeg version 6.1.1-3ubuntu5` |
| Python 3.12.x | 参考机 3.12.3 |
| Node.js | 只用来读取试卷文件，版本不影响结果（参考机 v22） |
| 磁盘 | 约 2 GB（Python 依赖约 1.6 GB，模型约 330 MB） |

不满足时，例如**苹果 M 系列芯片、ARM 服务器**，算出来的数字很可能有极小差别（听不出来，但字节不同；未实测），
自检会不通过。这种情况请换一台 x86-64 的 Linux 机器或云服务器来生成。

## 3. 从零安装（逐条命令）

以下命令都在**仓库根目录**执行。

**第 1 步：装系统工具**

```bash
sudo apt-get update && sudo apt-get install -y ffmpeg nodejs curl
```

**第 2 步：装 uv（Python 包管理工具，参考环境用的是 uv 0.11.32）**

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

**第 3 步：建独立的 Python 环境**（放在 `tools/tts/.venv`，已被 `.gitignore` 忽略，不会提交）

```bash
uv venv --python 3.12 tools/tts/.venv
```

**第 4 步：按锁定清单原样安装全部依赖**（100 个包，每个都锁定到具体版本）

```bash
uv pip install --python tools/tts/.venv/bin/python --no-deps --index-strategy unsafe-best-match -r tools/tts/requirements.lock.txt
```

- `--no-deps`：只装清单上的包，一个不多一个不少。不加的话 uv 会多装 `spacy-curated-transformers`，
  它和这里的 torch 不兼容。
- `--index-strategy unsafe-best-match`：torch 要从 PyTorch 官方的 CPU 版源下载（清单第一行已写好地址），
  其余包从 PyPI 下载，这个参数让 uv 同时使用两个源。
- spaCy 英语模型 `en_core_web_sm 3.7.1` 从 GitHub 官方发布页下载，清单里带了 sha256 校验。

**第 5 步：自检**（第一次运行会自动下载约 330 MB 的模型）

```bash
tools/tts/.venv/bin/python tools/tts/selftest.py
```

看到 `SELFTEST PASSED` 才算装好。第 3～5 步已在 2026-12-20 实测：全新建的环境、重新下载的模型，自检逐字节通过。

## 4. 自检：确认能生成一模一样的音频

`selftest.py` 做三件事：

1. 检查环境：CPU 架构和 AVX2、Python 版本、关键依赖的版本（和锁定清单对比）、ffmpeg 版本。
2. 用 `gen_audio.py` 把 `selftest/paper.js` 里的测试内容生成到一个临时文件夹（不会碰网站的 `audio/`）：
   3 个句子、5 个单词/短语。内容覆盖普通句子、中文人名（Ms. Li、Wang Fang）、时间 7:30 a.m.、
   温度 25℃、单位 3 km、短语 take part in、同形异音词 record（名词/动词各一个文件），以及 accept、competition。
3. 计算每个音频文件的 sha256，和 `selftest/expected.json`（在参考机上生成的标准答案）逐个对比。

全部一致就输出 `SELFTEST PASSED`，说明这台机器生成的音频和原版逐字节相同，可以放心生成。
**不要**为了让自检通过而重写 `expected.json`（`--write-expected` 只供维护者在参考机上使用）。
自检不通过说明环境有差别，见第 7 节。

## 5. 给一套试卷生成发音并校对

试卷 id 就是网站里试卷的 `id`，例如 `jn-9-zhongkao-2026`（试卷文件在 `papers/`）。

**第 1 步：生成**

```bash
tools/tts/.venv/bin/python tools/tts/gen_audio.py jn-9-zhongkao-2026
```

- 单词/短语来自试卷的逐句翻译生词表（`translation[].words`）、讲义词汇表（`handout.vocabulary`）、
  作文重点词汇（`writingGuide.keyVocab`）；句子来自逐句翻译的英文原句（`translation[].en`）。
  这一步由 `extract.js` 完成。
- 单词写到 `audio/w/`（所有试卷共用，已有的不会重复生成）；句子写到 `audio/s/<试卷id>/`。
- 每段音频具体读了什么（朗读文本 + 音标）记录在 `tools/tts/records/<试卷id>.items.json`，要随音频一起提交。
- **已经存在的音频不会被覆盖。** 只想补生成文字有变化的片段，用 `--changed`（加 `--dry` 只列出不生成）。
- 速度参考：一套试卷约 300 段音频，在 4 核机器上 8～12 分钟。

**第 2 步：过关检查**

```bash
tools/tts/.venv/bin/python tools/tts/listen.py jn-9-zhongkao-2026
```

- 单词：`small.en` 和 `medium.en` 两个识别模型各听一遍，**两个都要听对**。前面拼一段同一声音的 “Next word.”
  （`carrier_next_word.f32`），因为孤立的一个词连人都容易听错。句子：先用 `small.en`，对不上的再用 `medium.en`。
- “听对” = 文字相同，或只差空格、缩写，或者音标完全相同（son / sun 听起来就是一样的）。
- 同时检查声音本身：开头结尾是否安静、有没有底噪、爆音、单词前的杂音、过长的停顿、过长或过短。
- 再逐个音素核对（`phones.py`）：把应有的音标和录音强制对齐，该有的音一个不能少、不能多。识别模型认识单词，会把读错的词
  “自动听对”（AI-powered 读成 A-A powered、photo 少了最后一个音，它照样写对），这个模型不会。正常的弱读、连读不算错，
  哪些算正常写在 `phones.py` 的表里。
- 识别模型没听对、但每个音素都对的（riding / writing 同音，人名地名），换过种子仍没有更好的，就算过关，`by` 记 `phones`。
- 停顿和句尾不能有小杂音（`phones.py` 的 `hiss()`）：停顿前最后一个音是元音、n、m、ŋ、l、r 时，声音停下来以后不应该再有“嘶”的一声
  （everyone 后面带一点 z）。识别模型听不出来，要看频谱，大约千分之三的句子有。
- 单词的音素核对前面也拼 “Next word.”：模型对孤零零一个词的元音拿不准（shell、chess、bush 都会被它听成别的音），拼上以后全部听对。
- 不过关的自动换 1、2、3 号种子重录（`--seeds 8` 可以多试），再不行就换一种录法，记作 `L0`～`L3`：先念一句引子
  （和单词的录法一样，第 4 节），再从停顿处剪下来。很短的句子单独念，怎么换种子都可能带杂音，用引子就干净了。
- 句子以 n 结尾时，偶尔会多出一点舌头弹开的尾音，听着像 “learnd”，换种子也去不掉。这时在编号后面加 `E<毫秒>`，
  例如 `0E800`：用 0 号种子录，从成品的第 800 毫秒起 20 毫秒内淡出（见 `gen_audio.py` 的 `fade_end`）。毫秒数取尾音开始前一点，看声谱图定。
  第一个过关的采用。用了几号种子写在 `<试卷id>.listen.json` 的 `alt` 里，
  汇总到 `alt_seeds.json`，以后照样能逐字节重录。
- 每段的识别结果和声音数据都在 `<试卷id>.listen.json`。

**第 3 步：处理没过关的（日志里 `LEFT` 开头的行）**

没过关**不一定**是读错了，也可能是识别模型听错。逐条核对音标和识别结果：

- 确实读错了：改 `readings.py` 或 `gen_audio.py` 里的规则（第 11 节），重新录这一段，再检查一遍。
- 读得没错：把文件名写进 `approved.json`。没过关又没写进去的片段不会放到网站上。

**第 4 步：查识别模型查不出来的错误**

Whisper 校对有两个盲区：它拿来对比的是**转换以后**的朗读文本，所以“把年份读成电话号码”这种转换错误它看不出来；
它还会自动“听对”，把读错的词写成正确的拼写（例如 `read` 过去时、现在时读反了，它照样写 read）。所以还要跑：

```bash
uv pip install --python tools/tts/.venv/bin/python --no-deps cmudict==1.1.3   # 只有这一步要用的词典，不影响生成结果
tools/tts/.venv/bin/python tools/tts/check_readings.py ids.txt
```

它把全部试卷里每个词的音标列出来做三项检查，约 2 分钟：

1. **改写**：列出朗读文本和原文不一样的句子和词条，逐条看改得对不对；
2. **词典**：每个词的音标和 CMU 发音词典比较，列出对不上的（弱读、变体、中文人名对不上是正常的，其余的写进 `readings.py`）；
3. **多音词**：同一个词出现两种读音时，把每一处的上下文列出来（read、live、use、record、close 等），逐条核对。

规则改了以后，必须证明**已经录好的一段都不变**：改之前、改之后各跑一次 `check_readings.py <旧试卷清单> <输出目录>`，
用 `python3 tools/tts/compare_readings.py <旧目录> <新目录>` 比较，“朗读文本”和“音标”两行都是 0 才可以提交
（2026-12-26 加新规则时就是这样做的：39,313 条全部不变）。有变化的，要么把规则写窄（只对新句子生效，写进 `CONTEXT`），
要么把变了的那几段一起重录。自检内容受影响时，还要重新生成 `selftest/expected.json`，并在提交说明里写清楚。

## 6. 为什么能做到逐字节相同（原理和实验）

Kokoro 的声码器在生成声音时会加入一点**随机噪声**和**随机初相位**（源码 `kokoro/istftnet.py`
里的 `torch.rand` / `torch.randn_like`）。所以同一句话不做任何处理连生成两次，波形就不一样：
听起来是同一个声音，但文件不同。

2026-12-20 在参考机上的实测（同一句话，比较生成的原始波形）：

| 条件 | 两次结果是否完全相同 |
|---|---|
| 不固定种子 | **不同**（最大采样点差 0.10～0.20） |
| 固定种子，2 线程，连跑两次（两个独立进程） | **完全相同** |
| 固定种子，但线程数分别为 1、2、4 | 三者互不相同 |
| 固定种子，但 CPU 指令集用 AVX-512 和限定 AVX2 | 二者不同 |

因此 `gen_audio.py` 做了下面几件事，缺一不可：

1. **每段音频一个固定种子**：`torch.manual_seed(clip_seed(kind, key))`，种子由这段音频自己的文件名键算出。
   所以单独重生成某一段，结果也和整套一起生成时完全一样，和生成顺序无关。
2. **固定 2 个线程**：`THREADS = 2`，不读外部设置。多线程累加的顺序不同，浮点结果就会差一点点。
3. **限定 AVX2 指令集**：在导入 numpy/torch 之前设置 `ATEN_CPU_CAPABILITY=avx2`、`MKL_CBWR=AVX2,STRICT`、
   `ONEDNN_MAX_CPU_ISA=AVX2`。这样不管机器支不支持 AVX-512，走的都是同一套 AVX2 计算路径。
   即使这样，不同型号的处理器仍可能有极小差别（2026-12-22 在 GitHub 的机器上实测，见开头第 5 条），所以每台机器都要先过自检。
4. **固定模型文件**：按提交号下载，逐字节核对 sha256。
5. **固定全部依赖版本**：`requirements.lock.txt`，`--no-deps` 原样安装。注音（misaki、spaCy、espeak-ng）
   的版本也锁死了，读音判断不会变。
6. **固定编码器**：ffmpeg 6.1.1-3ubuntu5 + libopus 1.4，参数固定（`-flags bitexact`），不写任何标签信息。

## 7. 自检没通过怎么办

按顺序检查：

1. `selftest.py` 第 1 部分打印的 FAIL 行：依赖版本、Python 版本、ffmpeg 版本不对的，按第 3 节重装。
2. 是不是 x86-64 + AVX2 的 CPU（苹果 M 系列、ARM 不行）。
3. 有没有改过 `gen_audio.py`、`pinyin.py`、`extract.js`，或 `selftest/paper.js`。
4. 模型文件 sha256 不对时脚本会直接报 `MODEL FILE MISMATCH`：删掉 Hugging Face 缓存
   （默认在 `~/.cache/huggingface/hub/models--hexgrad--Kokoro-82M`）重新下载。

仍然不通过：**不要用这台机器给网站生成音频。** 换一台满足第 2 节的机器（例如 Ubuntu 24.04 的 x86-64 云服务器）。

## 8. 批量生成

**在 GitHub 的机器上（推荐）**：`claude/audio-run` 分支里有全部脚本和说明（`README.md`）。
把 `sources.env` 里的提交号改成要用的录音程序和试卷，推送上去就会自动运行：领任务 → 录音 → 过关检查 → 存到 `claude/audio-out` 分支，
最后逐套试卷核对，缺一段都会写到 `missing/`。

**在自己的机器上**：把试卷 id 一行一个写进文本文件（`#` 开头的行会被跳过），然后：

```bash
tools/tts/run_all.sh ids.txt
```

会依次对每套试卷执行“生成 → 过关检查”，日志在 `tools/tts/logs/`（不提交）。

## 9. 文件命名规则，以及网站怎样找到音频

网站播放发音的代码是仓库根目录的 `qc-audio.js`，它和 `gen_audio.py` 用**完全相同**的规则算文件名。
两边必须一起改。

**句子** → `audio/s/<试卷id>/<8位十六进制>.opus`

1. 取逐句翻译里的英文原句，先清理网站的标记：`[[编号|文字]]` 换成文字，去掉 `<u>`、`</u>` 和 `**`，
   连续空白合成一个空格，去掉首尾空白（`extract.js` 的 `cleanEn` = `qc-audio.js` 的 `cleanEn`）。
2. 规范化：弯引号 `’‘` 换成 `'`，`“”` 换成 `"`，空白再合并一次（`norm_sentence` = `normSentence`）。
3. 对结果的 UTF-8 字节做 **FNV-1a 32 位哈希**（初值 `0x811C9DC5`，乘数 `0x01000193`），
   写成 8 位小写十六进制，就是文件名。

**单词/短语** → `audio/w/<键>.opus`（`word_key` = `qc-audio.js` 的 `wordKeys`）

- slug：转小写，弯撇号换直撇号，非字母数字的连续字符换成 `-`，去掉首尾 `-`，最多 80 个字符。
- 词条规范化以后**只含小写字母、数字和单个空格**时，键就是 slug。例如 `take part in` → `take-part-in.opus`。
- 其他词条（有省略号、撇号、大写、斜杠、加号等），键是 `slug~哈希`，哈希是词条原文的 FNV-1a（算法同上）。
  例如 `learn … from …` → `learn-from~xxxxxxxx.opus`。
  原因：`learn from` 和 `learn … from …` 的 slug 相同、读法不同，以前后生成的会盖掉先生成的。
- 网站找不到 `slug~哈希` 时，只有“仅首字母大写”的词条（`Catch`）才会退回小写词条的录音。
- **同形异音词**：单个词且词性是名词/动词/形容词时，脚本分别在 “the …”/“to …”/“very …” 后面注一次音。
  如果和默认读音不同，就另存为 `<slug>_n` / `_v` / `_adj`。例如 record 的动词读音存为 `record_v.opus`。
  网站播放时先找带词性的文件，没有再找不带词性的。
- 试卷里没标词性的多音词，不带词性的文件读哪一种由 `readings.py` 的 `DEFAULT` 决定（例如 `refuse 拒绝` 读动词）。

**清单** `audio/manifest.js`

```js
window.QC_AUDIO = {"x":"opus","w":"单词键1 单词键2 …","s":{"试卷id":"句子键1 句子键2 …"}};
```

`x` 是文件扩展名。网站只播放清单里有的文件，不在清单里的退回浏览器自带朗读。
旧版苹果系统（18.4 以前）的浏览器放不了 Opus 文件，`qc-audio.js` 会自动用 `vendor/ogg-opus-decoder.min.js` 转换后播放，音质不变。清单由 `build_manifest.py` 生成，不要手改。
`index.html` 引用清单时带版本号 `audio/manifest.js?v=N`，每次更新清单都要把 N 加 1，否则浏览器会用旧缓存。

## 10. 上线到网站

1. 生成并检查完（第 5 或第 8 节），处理完所有 `LEFT` 行。
2. 重建清单：

   ```bash
   python3 tools/tts/build_manifest.py audio <过关记录目录> <每套试卷的记录目录>
   ```

   只收过关的片段和 `approved.json` 里人工核对过的片段，并逐套核对试卷里要读的每一段都在清单里，缺的会打印出来。
3. 把 `index.html` 里的 `audio/manifest.js?v=N` 加 1。
4. 一起提交并推送：`audio/`（音频和 `manifest.js`）、`index.html`、`tools/tts/records/`。
5. 网站由 `gh-pages` 分支发布：把同样的 `audio/` 和 `index.html` 同步到 `gh-pages` 分支并推送，网站才会更新。

## 11. 文字是怎样变成朗读内容的（全部处理规则）

文字规则在 `gen_audio.py`，读音规则在 `readings.py` 和 `pinyin.py`。改任何一条都会改变生成结果，见第 5 节末尾。

**句子**（`speech_text_sentence`）

- 删掉括号里的中文注释，例如 `participant (参与者)` → `participant`。
- `【标题】` → `标题.`。
- 去掉句首的列表编号，例如 `2. Sign up…` 不读 “two”。去掉 •●★ 等符号，`|` 换成句号。
- 数字范围 `2–4` → `2 to 4`；`a.m.-` → `a.m. to`。
- 温度：`25℃` / `25°C` → `25 degrees Celsius`，`°F` → `degrees Fahrenheit`，单独的 `°` → `degrees`。
- 时间：`7:30` → `seven thirty`，`8:05` → `eight oh five`，`9:00` → `nine o'clock`（带 a.m./p.m. 时不加 o'clock）。
- 单位：`km kg cm mm ml m g mph km/h` 读全称，例如 `3 km` → `3 kilometers`。
- 破折号换成逗号停顿，`&` → `and`，删掉剩下的中文字符和下划线空格（`____`），末尾没有标点的补句号。
- 邮箱和网址按口语读：`@` → at，`.` → dot，`-` → dash；3 位以上的数字逐位读（`163` → one six three）；
  点后面不超过 3 个字母的后缀（cn、edu、ca）逐个字母读，com/org/net/gov/info 照常读。
- 电话号码逐位读，分段处停顿：`688-6629` → six eight eight, six six two nine。7 位以上的连续数字也逐位读。
  不到 7 位、前面又没有 call/phone/tel/at 等词的，当作数字范围处理（`100-200 people`）。
- `¥25` / `￥25` → `25 yuan`（不读成 “yen”），`¥12.50` → `12.5 yuan`；`/person`、`/day` 等 → `per person`。
- 数字间的 `~` 和 `-` 读 to（`10~17` → 10 to 17，`May 1-5` → May 1 to 5）。
- 两边有空格的 `/` 换成逗号停顿；`< > ≥ ≤` 读 less than / more than / at least / at most；
  `4×100` → 4 by 100；`#33` → number 33；`m²` → square meters。
- 删掉 `*书名*` 的星号、`[ ]`、☑☐♡▲△⚠☀✕ 等符号；箭头换成逗号停顿，括号里只有箭头时整个删掉。
- 完形填空留下的 `a(n)` 按后一个词的首字母读成 an 或 a。
- 括号里中英文混排的只留英文：`(BCI脑机接口)` → (BCI)。去掉注释时，后面紧跟字母的留一个空格。
- 填空后括号里的提示词不读：`He wants to be a writer (write)` → a writer（`drop_hint`）。
- 原文故意留空的地方（`____`、`▲`）读 blank。
- 日期、年份：`2012-9-10` → September 10th, 2012；生卒年 `(960-1279)` → nine sixty to twelve seventy-nine；
  `206 BC-AD 220` 中间读 to；`20-20-20` 逐个读。没写 a.m./p.m. 的 13～23 点读成 “two p.m.” 这种说法。
- `10:00 AM`、`9 A.M.`、`8 am` 统一成 a.m./p.m.；`9:00 a.m.–12:00 p.m.` 中间读 to；`17th - 20th` 读 to。
- `No. 3` → number three；`Shenzhou XXI`、`Chart I` 的罗马数字读成数字；`109/244/153`、区号 `0531` 逐位读；`-20` → minus 20。
- `JOIN US` 之类大写的 US 是 “us”，不读字母；`Sir/Madam` → Sir or Madam。
- 个别没法用通用规则读好的整句，写在 `SPECIAL_S` 表里（例如 BMI 公式）。
- **2026-12-26 新增的写法**（函数 `spell_out`，在其他规则之前执行）：`https://` 不读；不带 www 的网址（`maps.com`、`wya.net/apsummercamp`）也按口语读，斜杠读 slash；
  地址里连写的词按 `GLUED` 表分开（`teenwritingcompetition` → teen writing competition）；`WeChat: IW886…` 先读字母再逐位读数字；
  `(480) 892-5874`、`1800 6221 4422`、`010-683×××74` 逐位读；`Mon.—Sat.`、`Monday-Friday`、`July 11-July 14`、`1st Apr. - 31st Oct.` 中间读 to；
  `1.1m—1.4m` → 1.1 to 1.4 meters；`240 km/h` → kilometers per hour；`17:00 p.m.` → five p.m.；`4*100` → 4 by 100；`S(38/40)` → S, 38 or 40；
  `Shenzhou-V`、`Chang'e-III` → Shenzhou five、Chang'e three；`(287-212 BC)` → two eighty-seven to two twelve BC。

**单词/短语**（`speech_text_word`）

- `sb.` → somebody，`sth.` → something，`sb.'s` → somebody's。
- 结尾的 `+ n.` / `+ doing` 之类的说明去掉。
- 省略号占位读作 something：`between ... and ...` → between something and something。冠词后面的、
  整个词条里唯一一个而且在结尾的，去掉。
- 疑问句型：`How much ...?` → How much?；`How about ...?` → How about something?；`Why don't we ...?` → Why don't we?
- `A / B` 两种说法都读：`hamburger / burger` → hamburger or burger；`sb/sth` → somebody or something。
- 括号：可省略的词直接连着读（`help (to) do` → help to do）；`(= …)` 和全称前面加停顿（`DIY (do it yourself)`）。
- 句型里的 `+ adj.` / `+ n.` 等占位：只有一个而且在结尾时去掉；其他情况读出名称并用逗号停顿，
  例如 `find it + adj. + to do sth` → find it, adjective, to do something。
  中文占位词按 `GRAM` 表读成英文（时间 → time，宾语 → something，比较级 → comparative 等）。
- 词条后面误带的词性和中文（`68-year-old adj. 68岁的`）去掉；`sp.` → somewhere；`↔` → 逗号停顿。

**读音修正**（`phonemize`，表格在 `readings.py`）

- 和 CMU 发音词典逐词比较后，词典注音有错的词写在 `SAY`（obstacle、installation、mouths、Fujian、Shenzhen 等）。
- **read**：读 /riːd/ 还是 /red/ 由 `fix_read` 看前后的词决定（have read、he read → /red/；I often read、to read → /riːd/），
  不用词性标注的结果，因为它经常把两者弄反。
- **used to**：`used to do`（过去常常）和 `be/get used to`（习惯于）读 /juːst/；`be used to do`（被用来做）读 /juːzd/（`fix_used`）。
- 其他多音词（close、live、content、projects、increase 等）读错的地方，按句子写在 `CONTEXT` 表里，用 `*` 标出那个词。
- 单独出现的常见中文姓（Yang、Xu、Yin、Peng 等，见 `NAMES`）按拼音读。
- 全大写的普通单词（USERS、TOM'S）按单词读，不逐个读字母。
- **中文人名、地名**按英语母语者读拼音的方式注音（`pinyin.py`，最多 3 个音节，最后一个音节重读）。
  只在下面几种情况才用拼音读法：
  - 英语词典里查不到的大写词；
  - `Mr./Mrs./Ms./Miss/Dr.` 后面的常见姓氏（例如 Ms. Li）；
  - “姓 + 大写拼音名”连在一起（例如 Wang Fang）；
  - 后面跟 Dynasty 的词（例如 Tang Dynasty）。
- `Hong Kong`、`tai chi` 用英语里的固定读法，不按拼音读。
- 判断“是不是拼音”用的是普通话真实音节表（`VALID`）。以 a、o、e 开头的音节不能接在别的音节后面
  （拼音要写隔音符号，如 Xi'an），所以 Mia、Tue、Joe 不会被当成拼音。
- 形似拼音、其实是外国人名地名的词列在 `NOT_PINYIN`（Linda、Luke、Julie、Heidi 等），按英语读。
- 小写词只有列在 `LOWER_PINYIN` 里才按拼音读（guzheng、erhu、suona、zongzi、jiaozi 等）；
  拼音的所有格（`Wang's`）读成拼音加 z。
- 词典没有、备用规则又会猜错的专名写在 `SAY`（Qomolangma、Thiago、Csikszentmihalyi、Macao 等），直接给出音标。
- 星期、月份、`Jr.`、`Tel`、`6-km` 这类缩写先展开成完整的词（`say_abbr`、`UNITS`）。
- 不带点的 `Ms` 读 /mɪz/，不读成字母 M S。
- `accept` 系列词的开头读清楚的 /æk/，让学生和 except /ɪk/ 区分开。

**单词的特殊生成方式**（`synth_word`）

单独念一个词时，模型容易出现不自然的情况：词首词尾有气声、face 听成 vase、since 念成 “sinsa”。
所以每个词都放在一句引导语后面一起念：“Say the word. <单词>.”。然后用模型自己给出的音素时间戳，
找到两句之间最安静的位置切开，只保留单词部分。

**裁剪和淡入淡出**（`trim`）

- 以 −45 dB（相对本段最大音量）为界，去掉首尾静音。
- 单词前留 0.06 秒、后留 0.10 秒；句子前留 0.05 秒、后留 0.15 秒。
- 首尾各做 8 毫秒淡入淡出，避免爆音。

## 12. 铁律与已有音频的说明

1. **读对了的音频永远不重新生成、不覆盖。** 网站上的文件就是原版。只有确认读错的才删掉重做。`gen_audio.py` 默认跳过已存在的文件，不要随便加 `--force`。
2. 生成任何要上网站的音频前，先跑 `selftest.py`，必须 `SELFTEST PASSED`。
3. 不换模型、不换音色、不改语速和任何参数。要改，必须先得到网站负责人同意。
4. **2026-12-20 加入“固定种子 + 固定线程 + AVX2”之前**生成、并且已经上线的音频，是用旧方法生成的：
   中考 2026 那套的 180 句和 450 个单词。它们用的是同一个模型、同一个音色、同样的语速和规则，
   **听起来是同一个声音**，但无法逐字节重新生成出来。所以它们作为原版永久保存在仓库里，按第 1 条不重新生成。
   例外：2026-12-22 查出 3 段读错（`be used to doing` 两个词条、“I was used to hearing…” 一句，/juːst/ 读成了 /juːzd/），
   以及 33 个含省略号、撇号等的词条要换成带哈希的文件名，这些已经用新方法重做。
   当时还没上线的旧方法音频已经全部删掉，用新方法重新生成。除上面这些原版外，其余每一段音频都可以在
   任何满足第 2 节的机器上逐字节重现。
5. 可以同时开两个生成进程（例如两套试卷并行，各用 2 个线程）。两个进程碰巧生成同一个单词时，
   因为结果逐字节相同，并且文件是先写临时文件再改名，所以不会出错。

## 13. 本目录文件清单

| 文件 | 作用 |
|---|---|
| `README.md` | 本说明 |
| `gen_audio.py` | 生成单词和句子音频（全部参数和规则都在这里） |
| `listen.py` | 过关检查：两个识别模型听、查杂声，不过关的换种子重录 |
| `phones.py` | 逐个音素核对，查出识别模型会自动“听对”的错误；也可单独运行，核对整套试卷 |
| `alt_seeds.json` | 哪些片段用了 1 号以后的种子、引子录法（`L`）或结尾淡出（`E`） |
| `approved.json` | 人工核对过、确认没读错的片段 |
| `outdated.json` | 录好以后才改了读法的句子和词（朗读文本 → 旧音标，去掉空格）。`collect.js --take` 不收按旧读法录的，下一批自动重录 |
| `verify.py` | 旧的校对脚本（MP3 时期用的，留作参考） |
| `extract.js` | 从 `papers/<试卷>.js` 取出要读的句子和单词 |
| `pinyin.py` | 中文拼音 → 英语式读音 |
| `readings.py` | 读音修正表：词典注错的词、多音词、逐句指定的读法 |
| `check_readings.py` | 列出全部改写、和词典对不上的音标、多音词的上下文，供人工核对 |
| `compare_readings.py` | 改规则前后各跑一次 `check_readings.py`，用它证明已经录好的内容一段都没变 |
| `batch.js` | 找出还没有录音的句子、单词、短语，分成小份，推到 `claude/audio-run` 分支，GitHub 自动开录（第 8 节） |
| `collect.js` | 看录音进度；录完以后把过关的音频收进 `audio/`，更新清单和版本号（第 10 节） |
| `build_manifest.py` | 重建 `audio/manifest.js` |
| `run_all.sh` | 批量“生成 → 校对” |
| `selftest.py`、`selftest/paper.js`、`selftest/expected.json` | 逐字节自检 |
| `requirements.lock.txt` | 全部 Python 依赖的锁定版本 |
| `carrier_next_word.f32` | 校对单词时拼在前面的 “Next word.”（同一音色，16 kHz float32，只用于校对，不影响生成结果） |
| `records/` | 每套试卷要读什么、怎么读的记录（`*.items.json`），随音频一起提交 |
| `.venv/`、`logs/` | 本机环境和日志，不提交 |
