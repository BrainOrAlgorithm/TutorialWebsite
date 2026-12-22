p='/home/user/tutorialwebsite/tools/tts/README.md';s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:60],s.count(a));s=s.replace(a,b)
i=s.index('---\n\n## 目录')
s=s[:i]+'''> **2026-12-22 起的新做法（和下文不一致时以这里为准）**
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

'''+s[i:]
r('| 编码 | MP3，ffmpeg 调用 LAME 3.100，VBR `-q:a 8`，不写任何标签信息 | `encode_mp3()` |','| 编码 | Opus，ffmpeg 调用 libopus 1.4，单词 48 kbps、句子 32 kbps，不写任何标签信息 | `encode()` |')
r('| `verify.py` | 用 Whisper 转写校对 |','| `listen.py` | 过关检查：两个识别模型听、查杂声，不过关的换种子重录 |\n| `alt_seeds.json` | 哪些片段用了 1～3 号种子 |\n| `verify.py` | 旧的校对脚本（MP3 时期用的，留作参考） |')
r('输出 **24 kHz 单声道 MP3（LAME VBR 质量 8）**；生成后用 **Whisper** 语音识别逐词校对。','输出 **24 kHz 单声道 Opus**；生成后用两个 **Whisper** 语音识别模型逐段校对。')
open(p,'w',encoding='utf8').write(s)
