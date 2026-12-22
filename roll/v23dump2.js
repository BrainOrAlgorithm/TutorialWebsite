global.window={};require('/home/user/tw-site/papers/jn-9-zhongkao-phy-2023.js');
const P=window.JINAN_PAPERS[0];
P.sections.forEach(s=>{console.log('##',s.id,s.title,s.instruction||s.desc||'');(s.questions||[]).forEach(q=>{console.log('---',q.num,q.score||'',q.stem);(q.options||[]).forEach(o=>console.log('   ',typeof o==='string'?o:JSON.stringify(o)));const r={...q};['num','stem','options','analysis','explanation','solution'].forEach(k=>delete r[k]);console.log(JSON.stringify(r).slice(0,900));});});
