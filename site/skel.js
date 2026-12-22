const fs=require('fs'),vm=require('vm');const w={JINAN_PAPERS:[]};w.window=w;vm.runInNewContext(fs.readFileSync(process.argv[2],'utf8'),w);const cut=+process.argv[3]||160;
const sh=(o,d)=>{if(typeof o==='string')return o.length>cut?o.slice(0,cut)+'…['+o.length+']':o;if(Array.isArray(o)){const n=d<3?2:2;return o.slice(0,n).map(x=>sh(x,d+1)).concat(o.length>n?['…共'+o.length+'项']:[])}if(o&&typeof o==='object'){const r={};for(const k in o)r[k]=k==='sections'?o[k].map(x=>sh(x,d+1)):sh(o[k],d+1);return r}return o};
console.log(JSON.stringify(sh(w.JINAN_PAPERS[0],0),null,1))
