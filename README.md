# 在 GitHub 的机器上录制发音

推送到 `claude/audio-run` 分支就会自动运行（Actions → 录制发音），录好的音频在 `claude/audio-out` 分支。

- 录音方法和 `claude/english-analysis` 分支的 `tools/tts/README.md` 完全相同：同一个模型、同一个音色 af_heart、同样的语速 0.95、同样的固定种子。
- 每台机器先跑 `selftest.py`，再重录 `check/` 里的 81 段已有音频，和原版逐字节比较。有一个字节不同，这台机器就一段也不录。
- `ids.txt`：要录的试卷。`sources.env`：录音脚本和试卷用哪一次提交。`workers.json`：开几台机器。有 `PROBE` 文件时只试机器，不录音。
- 每套试卷：录音（`gen_audio.py --changed`）→ 识别校对（`verify.py --changed`）→ 查音量、长度、破音，识别对不上的换更强的模型再听（`second.py`）→ 存到 `claude/audio-out`。
- `claude/audio-out` 里：`done/` 录完的，`fail/` 出错的，`second/` 需要人工看的，`machines/` 每台机器的检查结果，`log/` 日志。
