const fs=require('fs'),vm=require('vm');const D='/home/user/tw-site/data/en/jn-9-eng-a-zhangqiu-mid-2026.js';const w={};w.window=w;vm.runInNewContext(fs.readFileSync(D,'utf8'),w);const A=w.QC_EN['jn-9-eng-a-zhangqiu-mid-2026'];
for(const n of ['41','42'])console.log(n,JSON.stringify(A[n].m),'\n  ',JSON.stringify(A[n].l));
if(process.argv[2]){A['41'].m[1][0]='3|it';A['42'].m[1][0]='8|it';fs.writeFileSync(D,`(window.QC_EN = window.QC_EN || {})["jn-9-eng-a-zhangqiu-mid-2026"] = ${JSON.stringify(A,null,1)};\n`)}
