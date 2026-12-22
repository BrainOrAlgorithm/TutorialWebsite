# 在 GitHub 的机器上录制发音

推送到 `claude/audio-run` 分支就会自动运行（Actions → 录制发音），录好的音频在 `claude/audio-out` 分支。

- 录音方法和 `claude/english-analysis` 分支的 `tools/tts/README.md` 完全相同：同一个模型、同一个音色 af_heart、同样的语速 0.95、同样的固定种子。
- 每台机器先用旧版程序重录 `check/` 里的 81 段已有音频，和原版逐字节比较，再跑新版的 `selftest.py`。有一个字节不同，这台机器就一段也不录。
- `all.txt`：全部英语试卷。`units.js` 把要录的内容分成小份：每套试卷的句子一份，全站不重复的单词每 240 个一份。机器自己一份一份领，直到领完。
- `sources.env`：录音程序和试卷用哪一次提交。`workers.json`：开几台机器（大约一半会因为处理器型号不合格而退出）。有 `PROBE` 文件时只试机器，不录音。
- 每一份：录音（`gen_audio.py`）→ 过关检查（`listen.py`：单词由两个识别模型各听一遍，查杂声、音量、首尾；不过关的换种子重录）→ 存到 `claude/audio-out`。
- 改 `PHONES`：`phones.sh` 逐个音素核对全部录音，结果在 `ph2/`（`ph/` 是重录以前的第一次）。改 `REDO`：`redo.sh` 重录 `redo/*.js` 清单里的片段，每段最多试 8 个种子，三道检查都过才停，结果在 `redo/<份>/`，人工看过再并入 `audio/`。
- 全部录完后 `records.sh` 逐套核对，缺一段都会写到 `missing/`。
- `claude/audio-out` 里：`audio/` 音频，`done/` 录完的，`fail/` 出错的，`rec/` 每一段的检查数据，`records/` 每套试卷的记录，`machines/` 每台机器的检查结果，`log/` 日志。
