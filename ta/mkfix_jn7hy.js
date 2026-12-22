const fs=require('fs'),d=__dirname+'/jn-7-huaiyin-mid-2026/';
let a=JSON.parse(fs.readFileSync(d+'a.json','utf8'));
for(const f of a){ if(f.k==='sec-cloze/q60'){f.old='______她不自己来';f.new='她______不来';f.why='原文没有“自己”；空格位置和第 13 句“她为什么不来”一致';} }
a.push(
{k:'sec-read-c/7',old:'于是，我',new:'然后，我',why:'Then 只表示先后，“于是”带有因果'},
{k:'sec-read-c/q32A',old:'跑得飞快去',new:'快跑去',why:'fast 是“快”，“飞快”加重了程度'},
{k:'sec-read-d/5',old:'向父母学到了',new:'从父母那里学到了',why:'learn ... from ... 是“从……学到”，“向父母学到”搭配不当'},
{k:'sec-read-d/5/w2',old:'向……学习……',new:'从……那里学到……',why:'和句子一致，这里是学到习惯'},
{k:'sec-cloze/5',old:'盯着蛋糕看了很久',new:'看着那些蛋糕很久了',why:'the cakes 是“那些蛋糕”；watching 是“看着”；和第 53 空的句子用词一致'}
);
fs.writeFileSync(d+'fix.json',JSON.stringify(a,null,1));console.log(a.length);
