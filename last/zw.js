const Z={'sec-read-a':{4:{'share sth. with sb.':'分享'},7:{lose:'丢'},11:{'fall off':'从其中一匹马上摔了下来',hurt:'伤'},13:{"save one's life":'救了他的命'},15:{keep:'养',sheep:'羊'},16:{hole:'洞'},17:{wolf:'狼',through:'从'},18:{fill:'补上'},19:{another:'又'},28:{whole:'全'},29:{god:'神仙'}},
'sec-read-b':{4:{field:'地',grow:'种'},9:{still:'还'},14:{'ask for':'要'},18:{nothing:'没有东西'},19:{'knock at':'敲'}},
'sec-read-c':{4:{kind:'种'},5:{enjoyable:'愉快'},8:{laugh:'笑'},9:{'go with':'配着'},17:{during:'的时候'}},
'sec-read-d':{3:{province:'省'},5:{'pick up':'捡'},8:{over:'多'},9:{hit:'撞'},10:{thorn:'刺'},16:{million:'万'}},
'sec-75':{1:{cloud:'云'},2:{village:'村'},7:{grandparent:'爷爷奶奶'},8:{like:'像'},17:{'be close to':'离大自然很近'}},
'sec-dialogue':{1:{call:''},4:{strong:'很晒'},7:{water:'浇',"how often":'多久'},8:{'three times a week':'每周锻炼三次'},12:{'say thanks to':'谢谢'}},
'sec-cloze':{8:{expensive:'贵'},9:{even:'连'},12:{still:'还'},14:{dead:'枯',leaf:'叶',water:'浇了水'},15:{finish:'干完'},17:{'need to do':'用'},20:{hide:'藏'},25:{mouth:'嘴',around:'绕着'},28:{laugh:'笑'},34:{'say sorry about':'为花的事道了歉'}},
'sec-grammar-fill':{1:{player:'手'},4:{terrible:'很难听'},7:{'talk to':'和年轻人说了说'},9:{'be tired of':'听腻了'},13:{'stop doing':'停下来不'},14:{"to one's surprise":'令他们大吃一惊的是'},16:{become:'成'},21:{'no … at all':'根本不会有'}},
'sec-writing':{3:{spring:'泉'},4:{stream:'水',ground:'地下'},6:{'talk with':'和一些游客聊了聊'},8:{try:'尝'},9:{taste:'味道',sweet:'甜'}}};
const o={};for(const s in Z)for(const n in Z[s])for(const w in Z[s][n])o[`${s}|${n}|${w}`]=Z[s][n][w];require('fs').writeFileSync(__dirname+'/zw.json',JSON.stringify(o));
