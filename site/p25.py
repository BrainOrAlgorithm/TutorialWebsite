s=open('docall.js',encoding='utf8').read()
a="mc=D.querySelectorAll('.mx,.fr').length;"; assert s.count(a)==1
s=s.replace(a,"lone=[...D.querySelectorAll('.mx')].filter(e=>/^\\s*(?:[=<>+\\-−×÷±·≠≈≤≥]|\\\\(?:ne|neq|approx|leq?|geq?|times|div|pm|cdot|lt|gt))\\s*$/.test(e.getAttribute('data-tex')||e.textContent)).length,mc=D.querySelectorAll('.mx,.fr').length-lone;")
open('docall.js','w',encoding='utf8').write(s)
