global.window={};require('/home/user/tw-site/papers/jn-9-zhongkao-phy-2023.js');
const s=JSON.stringify(window,(k,v)=>typeof v==='string'&&v.length>1500&&/svg|base64/.test(v)?'[BIG '+v.length+']':v,1);console.log(s);
