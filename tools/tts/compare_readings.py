"""改朗读规则以后，证明已经录好的内容一段都没变（README §5）。
Usage: python3 tools/tts/compare_readings.py <改之前的输出目录> <改之后的输出目录>      （两个目录都由 check_readings.py 写出）
"""
import json, sys
a, b = [dict((t, k) for t, k in json.load(open(d + "/tokens.json", encoding="utf-8"))) for d in sys.argv[1:3]]
gone, new = sorted(set(a) - set(b)), sorted(set(b) - set(a))
for t in gone: print(" -", t[:220])
for t in new: print(" +", t[:220])
n = 0
for t in a:
    if t in b and [x[1] for x in a[t]] != [x[1] for x in b[t]]:
        n += 1; print(" *", [(x[0], x[1], y[1]) for x, y in zip(a[t], b[t]) if x[1] != y[1]], t[:120])
print(f"一共 {len(a)} / {len(b)} 条；朗读文本不同：{len(gone) + len(new)}；音标不同：{n}")
sys.exit(bool(gone or new or n))
