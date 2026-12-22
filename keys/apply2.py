p='/home/user/tw-site/exam-engine.js'; s=open(p,encoding='utf8').read()
# 选择题里讲选项用的 A、B、C、D 不当成图上的点
a='''          if (NOT_VAR.has(v)) return m;'''
assert a in s; s=s.replace(a,a+'''
          if (optTalk && /^[A-D]$/.test(v)) return m;''')
a='''  function mathy(html) {'''
assert a in s; s=s.replace(a,'''  let optTalk = false; // 正在排选择题的讲解，而且题里没有用 A～D 给点命名
'''+a)
a='''    const s = kSolution(q.solution);'''
assert a in s; s=s.replace(a,a+'''
    optTalk = subjectNow() === "数学" && (q.options || []).length > 1 && !/[A-Z]{2,}|(?:点|∠|△|边|角|圆|⊙|直线|线段)\\s*[A-D]|(?:^|[^A-Za-z])[A-D](?=[,，、(（₁₂']|\\s*[(（])/.test([q.stem, ...q.options.map((o) => getOptionBody(o))].join("\\n").replace(/\\\\[a-zA-Z]+/g, " "));''')
a='''        ${cn ? "" : row("方法", s.summary ? `<p>${T(s.summary)}</p>` : "", "is-kp")}
      </div>`;
  }'''
assert a in s; s=s.replace(a,a.replace('''      </div>`;
  }''','''      </div>`;
    } finally { optTalk = false; }
  }'''))
a='''    const cn = subjectNow() === "语文", T = (x) => kHTML('''
assert a in s; s=s.replace(a,'''    try {
'''+a)
s=s.replace('''<i class="kn">${n || "求"}</i>''','''<i class="kn">${n || "问"}</i>''')
a='''  function ansBody(q) {
'''
assert a in s; s=s.replace(a,'''  function ansBody(sec, q) {
    if (getOptionVisualMap(engineState.paper, sec, q)[String(q.solution.answer).trim()]) return "";
''').replace("${ansBody(q)}","${ansBody(sec, q)}")
open(p,'w',encoding='utf8').write(s)
