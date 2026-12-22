const fs=require('fs');const {load}=require('./lib.js');const X=load('jn-8-eng-b-licheng-fin-2026');const s=X.P.sections.find(x=>x.id==='sec-1-g2');
s.subtitle='共5小题，每小题2分，满分10分。编者注：本篇改编自 2023 年四川眉山中考题，本站收录的文本在第 1 段和第 2 段之间缺了一段（写的是屏保照片里小时候的作者），第 32 题的依据就在那一段里：It was how I spent a lot of my winter afternoons as a girl, hugging Coco and reading an old book.（小时候，我的许多个冬日下午就是这样度过的：抱着 Coco，读一本旧书。）';
const at=X.src.search(/window\.(?:JINAN|EXAM)_PAPERS\.push\(/);fs.writeFileSync(X.f,X.src.slice(0,at)+'window.JINAN_PAPERS.push('+JSON.stringify(X.P,null,2)+');\n');
