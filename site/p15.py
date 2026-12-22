f='/home/user/tw-site/qc-data.js'; s=open(f,encoding='utf8').read()
a='  function applyEn(p) {'; assert s.count(a)==1
s=s.replace(a,r'''  // 旧讲解里的行话换成零基础也能懂的说法（新讲法的稿子本来就不写这些词）
  const PLAIN = [
    [/原词复现与代词衔接/g, "同一个词再次出现，代词接着上文"],
    [/原词、同根词或同义词复现/g, "相同的词、同一家族的词或意思相近的词"], [/原词(?:复现)?(?:或|与|和|、)同义(?:词)?复现/g, "相同或意思相近的词"],
    [/原词复现(?:或|和)(?:简单)?同义(?:替换|转换)/g, "用原来的词，或者换一个意思相近的词"], [/同根复现/g, "是同一家族的词"],
    [/([A-Za-z’'ʼ”"）]) ?原词复现/g, "$1 再次出现"], [/原词复现/g, "同一个词再次出现"], [/复现(?= ?[A-Za-z“])/g, "又用了"], [/复现词/g, "再次出现的词"], [/复现型/g, "照搬型"], [/复现与指代/g, "词的重复和代词所指"], [/复现/g, "再次出现"],
    [/同义(?:替换|转换)为/g, "换了一种说法，变成"], [/(注意|找|抓|警惕|理解|掌握)同义(?:替换|转换)/g, "$1意思相同、说法不同的词"], [/同义(?:替换|转换)是/g, "意思相同、说法不同的词是"], [/的同义(?:替换|转换)/g, "的另一种说法"], [/同义(?:替换|转换)/g, "意思相同、说法不同"],
    [/首尾呼应/g, "开头和结尾互相对应"], [/承上启下/g, "连接上文和下文"],
    [/数字张冠李戴/g, "数字对错了对象"], [/张冠李戴/g, "把甲的事说成了乙的事"],
    [/(?:属于|是)([“”]?)以偏概全([“”]?)/g, "只说了一部分"], [/以偏概全/g, "只说了一部分"], [/(?:又|都|就)?是([“]?)无中生有([”]?)/g, "原文没有说过"], [/无中生有/g, "原文没有说过"], [/偷换概念/g, "把一个东西换成了另一个"],
    [/合适的指代对象/g, "它能指的词"], [/ ?的指代对象/g, "所指的词"], [/指代对象/g, "所指的词"],
    [/可以回指的名词/g, "能被代词代替的名词"], [/回指词/g, "代替前文的词"], [/(要|能|可以|用来|用 [A-Za-z]+ )回指/g, "$1指"], [/回指/g, "指的是"],
  ];
  const plain = (t) => (typeof t === "string" && /复现|同义|呼应|承上|张冠|以偏|无中|偷换|指代对象|回指/.test(t) ? PLAIN.reduce((x, [re, to]) => x.replace(re, to), t) : t);
  function plainEn(p) {
    const deep = (v) => (typeof v === "string" ? plain(v) : Array.isArray(v) ? v.map(deep) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deep(x)])) : v);
    (p.sections || []).forEach((s) => { if (s.handout) s.handout = deep(s.handout); (s.questions || []).forEach((q) => { if (q.analysis) q.analysis = deep(q.analysis); }); });
  }
'''+a)
b='window.QCCore.normalizePaper(p); applyEn(p);'; assert s.count(b)==1
s=s.replace(b,'window.QCCore.normalizePaper(p); if (/英语/.test(p.subject || "")) plainEn(p); applyEn(p);'); open(f,'w',encoding='utf8').write(s)
