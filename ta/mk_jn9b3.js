const fs=require('fs');const d=__dirname+'/jn-9-eng-b-tianqiao-mock3-2026/';
const A=JSON.parse(fs.readFileSync(d+'a.json','utf8'));
for(const f of A){
 if(f.k==='sec-1-g3/8')f.new='它已经成了这样一件无与伦比的东西';
}
A.push(
{k:'sec-1-g1/2',old:'让我有机会参加了一年一度',new:'让我有机会参加一年一度',why:'“有机会参加了”是病句；the chance to join 是“参加的机会”'},
{k:'sec-1-g2/7',old:'在 2027 年之前',new:'最迟到 2027 年',why:'by 2027 是“最迟到 2027 年”，“2027 年之前”不包括 2027 年'},
{k:'sec-5/9',old:'渔民们捕的鱼也太多了',new:'此外，渔民们捕的鱼太多了',why:'also 是“此外、还”；“也太多了”会读成感叹“实在太多了”'});
fs.writeFileSync(d+'fix.json',JSON.stringify(A,null,1));
