# 配图显示多宽，是怎么量出来的

目标：图里的字和题目的字差不多大，不用点开就看得清，也不会大得占满一屏。

新加了图以后，在仓库根目录跑：

```bash
python3 -m venv work/ocr && work/ocr/bin/pip install rapidocr-onnxruntime opencv-python-headless numpy
mkdir -p work/fig && printf '%s\n' assets/exams/<新图目录>/*.* > work/fig/list.txt
work/ocr/bin/python tools/figsize/ocr.py work/fig/list.txt 0 1 work/fig/o0.jsonl          # 认图里的字，量字高和白边
work/ocr/bin/python tools/figsize/letters.py work/fig/list.txt 0 1 work/fig/cc0.jsonl     # 补几何图里零星的 A、B、C
work/ocr/bin/python tools/figsize/merge.py work/fig                                       # 并进 tools/figsize.json
work/ocr/bin/python tools/figsize/cropcheck.py 0 1                                        # 裁白边没有裁掉笔画
node tools/build_index.js                                                                 # 写进 data/vis 的 data-fk、data-cr
```

- 宽度的公式在 `tools/figsize.js` 的 `width`；几张图拼一起的由 `exam-engine.js` 的 `figLay` 排。
- 忘了量也不会坏：没有数据的图，页面按形状估一个宽度。
