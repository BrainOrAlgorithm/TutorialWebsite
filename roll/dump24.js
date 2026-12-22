global.window={};require('/home/user/tw-site/papers/jn-9-zhongkao-phy-2024.js');
const p=window.JINAN_PAPERS[0];for(const s of p.sections){console.log('=== ',s.id,s.title,'|',s.instruction, Object.keys(s).join());for(const q of s.questions){const o={...q};console.log(JSON.stringify(o,(k,v)=>typeof v=='string'&&v.length>1500?v.slice(0,1500)+'...':v,1));}}
