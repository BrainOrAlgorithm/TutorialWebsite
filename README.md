# 在 GitHub 的机器上录制发音

推送到 `claude/audio-run` 分支就会自动运行（Actions → 录制发音），录好的音频在 `claude/audio-out` 分支。

**平时不用手改这个分支。** 在网站仓库里运行两条命令就行（说明见 `main` 分支的 `tools/tts/README.md` 第 8、10 节）：

```bash
node tools/tts/batch.js --push     # 找出还没有录音的句子、单词、短语，分成小份推到这里，自动开录
node tools/tts/collect.js          # 看进度；录完以后加 --take 把过关的音频收进网站
```

- 录音方法和 `main` 分支的 `tools/tts/README.md` 完全相同：同一个模型、同一个音色 af_heart、同样的语速 0.95、同样的固定种子。
- 每台机器先用旧版程序重录 `check/` 里的 81 段已有音频，和原版逐字节比较，再跑新版的 `selftest.py`。有一个字节不同，这台机器就一段也不录。
- `RECORD`：这一批的名字（N2、N3…）和用的提交号，改了它才会运行。`units/`：这一批要录的内容，`N2-S-<试卷>` 是一套试卷的句子，`N2-W-001…` 是单词和短语，每份 160 个；`units/order.txt` 是先后次序（大的先录），`units/env` 是每段最多换几个种子。机器自己一份一份领，直到领完。
- `all.txt`：这一批涉及的试卷。`sources.env`：录音程序和试卷用哪一次提交。`workers.json`：开几台机器（大约一半会因为处理器型号不合格而退出）。有 `PROBE` 文件时只试机器，不录音。
- 每一份：录音（`gen_audio.py`）→ 过关检查（`listen.py`：两个识别模型听、逐个音素核对、查杂声、音量、首尾；不过关的换种子重录）→ 存到 `claude/audio-out`。
- 改 `PHONES`：`phones.sh` 逐个音素核对全部录音，结果在 `ph2/`（`listen.py` 里已经有这项检查，一般不用单独跑）。改 `REDO`：`redo.sh` 重录 `redo/*.js` 清单里的片段（2026-12-22 第一批用过；现在没过关的片段直接再跑一次 `batch.js --push --seeds 16`）。
- 全部录完后 `records.sh` 逐套核对，缺一段都会写到 `missing/`。
- `claude/audio-out` 里：`audio/` 音频，`done/` 录完的，`fail/` 出错的，`rec/` 每一段的检查数据，`records/` 每套试卷的记录，`machines/` 每台机器的检查结果，`log/` 日志。
