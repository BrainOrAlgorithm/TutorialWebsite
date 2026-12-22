import re
D='/home/user/tutorialwebsite/tools/tts/'
p=D+'README.md';s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:60],s.count(a));s=s.replace(a,b)
r('| 校对模型 | faster-whisper `small.en`（`Systran/faster-whisper-small.en`，提交号 `d1d751a5f8271d482d14ca55d9e2deeebbae577f`） | `verify.py` |',
  '| 校对模型 | faster-whisper `small.en`（提交号 `d1d751a5f8271d482d14ca55d9e2deeebbae577f`）和 `medium.en`（提交号 `a29b04bd15381511a9af671baec01072039215e3`） | `listen.py` |')
r('| ffmpeg `7:6.1.1-3ubuntu5`，libmp3lame `3.100` |','| ffmpeg `7:6.1.1-3ubuntu5`，libopus0 `1.4-1build1` |')
r('3. 计算每个 MP3 的 sha256','3. 计算每个音频文件的 sha256')
r('- **已经存在的 MP3 不会被覆盖。**','- **已经存在的音频不会被覆盖。**')
a=s.index('**第 2 步：校对**');b=s.index('**第 4 步：查识别模型查不出来的错误**')
s=s[:a]+'''**第 2 步：过关检查**

```bash
tools/tts/.venv/bin/python tools/tts/listen.py jn-9-zhongkao-2026
```

- 单词：`small.en` 和 `medium.en` 两个识别模型各听一遍，**两个都要听对**。前面拼一段同一声音的 “Next word.”
  （`carrier_next_word.f32`），因为孤立的一个词连人都容易听错。句子：先用 `small.en`，对不上的再用 `medium.en`。
- “听对” = 文字相同，或只差空格、缩写，或者音标完全相同（son / sun 听起来就是一样的）。
- 同时检查声音本身：开头结尾是否安静、有没有底噪、爆音、单词前的杂音、过长的停顿、过长或过短。
- 不过关的自动换 1、2、3 号种子重录，第一个过关的采用。用了几号种子写在 `<试卷id>.listen.json` 的 `alt` 里，
  汇总到 `alt_seeds.json`，以后照样能逐字节重录。
- 每段的识别结果和声音数据都在 `<试卷id>.listen.json`。

**第 3 步：处理没过关的（日志里 `LEFT` 开头的行）**

没过关**不一定**是读错了，也可能是识别模型听错。逐条核对音标和识别结果：

- 确实读错了：改 `readings.py` 或 `gen_audio.py` 里的规则（第 11 节），重新录这一段，再检查一遍。
- 读得没错：把文件名写进 `approved.json`。没过关又没写进去的片段不会放到网站上。

'''+s[b:]
r('ONEDNN_MAX_CPU_ISA=AVX2`。这样不管机器支不支持 AVX-512，走的都是同一套 AVX2 计算路径。','ONEDNN_MAX_CPU_ISA=AVX2`。这样不管机器支不支持 AVX-512，走的都是同一套 AVX2 计算路径。\n   即使这样，不同型号的处理器仍可能有极小差别（2026-12-22 在 GitHub 的机器上实测，见开头第 5 条），所以每台机器都要先过自检。')
r('6. **固定编码器**：ffmpeg 6.1.1-3ubuntu5 + LAME 3.100，参数固定，不写任何标签信息。','6. **固定编码器**：ffmpeg 6.1.1-3ubuntu5 + libopus 1.4，参数固定（`-flags bitexact`），不写任何标签信息。')
a=s.index('## 8. 批量生成');b=s.index('## 9. 文件命名规则')
s=s[:a]+'''## 8. 批量生成

**在 GitHub 的机器上（推荐）**：`claude/audio-run` 分支里有全部脚本和说明（`README.md`）。
把 `sources.env` 里的提交号改成要用的录音程序和试卷，推送上去就会自动运行：领任务 → 录音 → 过关检查 → 存到 `claude/audio-out` 分支，
最后逐套试卷核对，缺一段都会写到 `missing/`。

**在自己的机器上**：把试卷 id 一行一个写进文本文件（`#` 开头的行会被跳过），然后：

```bash
tools/tts/run_all.sh ids.txt
```

会依次对每套试卷执行“生成 → 过关检查”，日志在 `tools/tts/logs/`（不提交）。

'''+s[b:]
s=s.replace('8位十六进制>.mp3`','8位十六进制>.opus`').replace('`audio/w/<键>.mp3`','`audio/w/<键>.opus`').replace('`take-part-in.mp3`','`take-part-in.opus`').replace('xxxxxxxx.mp3`','xxxxxxxx.opus`').replace('`record_v.mp3`','`record_v.opus`')
r('window.QC_AUDIO = {"w":"单词键1','window.QC_AUDIO = {"x":"opus","w":"单词键1')
r('网站只播放清单里有的文件，不在清单里的退回浏览器自带朗读。','`x` 是文件扩展名。网站只播放清单里有的文件，不在清单里的退回浏览器自带朗读。\n旧版苹果系统（18.4 以前）的浏览器放不了 Opus 文件，`qc-audio.js` 会自动用 `vendor/ogg-opus-decoder.min.js` 转换后播放，音质不变。')
a=s.index('1. 生成并校对完（第 5 或第 8 节）');b=s.index('3. 把 `index.html` 里的 `audio/manifest.js?v=N` 加 1。')
s=s[:a]+'''1. 生成并检查完（第 5 或第 8 节），处理完所有 `LEFT` 行。
2. 重建清单：

   ```bash
   python3 tools/tts/build_manifest.py audio <过关记录目录> <每套试卷的记录目录>
   ```

   只收过关的片段和 `approved.json` 里人工核对过的片段，并逐套核对试卷里要读的每一段都在清单里，缺的会打印出来。
'''+s[b:]
r('`audio/`（新 MP3 和 `manifest.js`）','`audio/`（音频和 `manifest.js`）')
r('**读对了的 MP3 永远不重新生成、不覆盖。**','**读对了的音频永远不重新生成、不覆盖。**')
open(p,'w',encoding='utf8').write(s)
p=D+'run_all.sh';t=open(p).read()
t=t.replace('批量生成 + 校对（README §8）','批量生成 + 过关检查（README §8）').replace('verify.json','listen.json').replace('verify.py','listen.py').replace('verify.log','listen.log').replace('VERIFY FAIL','LISTEN FAIL').replace("$(grep -c 'wer=' ","$(grep -c '^LEFT' ").replace('to review by ear','to look at').replace('verify result','listen result')
open(p,'w').write(t)
