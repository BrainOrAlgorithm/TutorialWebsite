"""Helper for writing grammar notes.  Usage in work/grammar/<paperId>.py (run with PYTHONPATH=tools/grammar):

    from gl import Paper
    p = Paper("jn-9-zhongkao-2026")
    p.add("sec-read-b#1", [
        ("定语从句·where", "where my son studied", "非限制性定语从句，修饰……"),
    ])
    ...
    p.save()          # fills in the exact English sentence, writes work/grammar/<id>.json, runs validate.js
"""
import json, os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))

class Paper:
    def __init__(self, pid):
        self.pid = pid
        raw = subprocess.run(["node", os.path.join(HERE, "dump.js"), pid, "--json"], capture_output=True, text=True, check=True).stdout
        self.sent = {x["key"]: x for x in json.loads(raw)}
        self.data = {}
    def add(self, key, points):
        if key not in self.sent:
            sys.exit(f"no sentence {key}")
        if key in self.data:
            sys.exit(f"{key} added twice")
        self.data[key] = {"en": self.sent[key]["en"], "points": [{"g": g, "part": part, "note": note} for (g, part, note) in points]}
    def save(self):
        order = list(self.sent)
        out = {k: self.data[k] for k in order if k in self.data}
        path = os.path.join(HERE, "..", "..", "work", "grammar", self.pid + ".json")
        json.dump(out, open(path, "w"), ensure_ascii=False, indent=1)
        r = subprocess.run(["node", os.path.join(HERE, "validate.js"), self.pid], capture_output=True, text=True)
        print(r.stdout + r.stderr)
