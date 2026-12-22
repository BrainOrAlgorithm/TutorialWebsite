from PIL import Image
import re,io
N='/tmp/claude-0/s/505180673132/scratchpad/draw/new/';D='assets/exams/'
note='（原图印得太黑看不清，这幅图是照答案重新画的。）'
J=[('eng8a-hy-fin-2026','q76','eng8a_hy_fin_26_q76','第76题图：小女孩和爷爷奶奶在公园','jn-8-eng-a-huaiyin-fin-2026','图印得太黑，只能大致看出有树和人影，左上角写着 Ella。官方答案说的是 grandparents（爷爷奶奶）。','图里有三个人在公园里，中间的小女孩是 Ella。她左右两边是头发花白的爷爷和奶奶，三个人手拉着手。'),
('eng8a-hy-fin-2026','q77','eng8a_hy_fin_26_q77','第77题图：男孩拿着扫帚','jn-8-eng-a-huaiyin-fin-2026','图印得很不清楚，看不出人在做什么。官方答案说的是 sweep the floor（扫地）。','图里有一个男孩拿着扫帚，正在把地上的碎纸和灰尘扫到一起，旁边放着簸箕。他在扫地。'),
('eng8a-hy-fin-2026','q78','eng8a_hy_fin_26_q78','第78题图：案板上的西红柿和刀','jn-8-eng-a-huaiyin-fin-2026','图印得太黑，看不清细节。A 句里已经说了是 tomatoes（西红柿），官方答案说的是把西红柿切碎。','图里有一块案板，一只手按着西红柿，另一只手拿着刀在切。案板上已经有切好的片和小块。'),
('eng8a-hy-fin-2026','q80','eng8a_hy_fin_26_q80','第80题图：高楼前面有很多人','jn-8-eng-a-huaiyin-fin-2026','图里是密密麻麻的一大群人。图印得比较黑，只能看出人很多。','图里是一座城市：后面是高楼和列车，前面站着密密麻麻的一大群人。'),
('eng8b-hy-mid-2026','q76','eng8b_hy_mid_26_q76','第76题图：雪山上的运动','jn-8-eng-b-huaiyin-mid-2026','图印得不太清楚。能看出远处有山，前面是一大片白色的地方，像是雪地。这幅图画的是滑雪。','图里有一个人戴着帽子和护目镜，脚踩滑雪板，手拿滑雪杖，正从雪坡上滑下来。他在滑雪。'),
('eng8b-hy-mid-2026','q80','eng8b_hy_mid_26_q80','第80题图：两个男孩面对面大声说话','jn-8-eng-b-huaiyin-mid-2026','图印得比较黑。能看出有两个人面对面，右边的人张着嘴，伸着手臂，像是在吵架。','图里有两个男孩面对面站着，都皱着眉、张大嘴。左边的用手指着对方，右边的举着拳头。他们在吵架。'),
('eng8b-gx-fin-2026','q77','eng8b_gx_fin_2026_q77','第77题图：志愿者和四个垃圾桶','jn-8-eng-b-gaoxin-fin-2026','图印得比较黑。能看出一排贴着标签的大箱子，箱子上面堆满了东西，画的是垃圾分类。','图里有一位志愿者，一只手拿着塑料瓶，另一只手拿着吃剩的苹果。前面有四个垃圾桶，分别写着可回收物、厨余垃圾、有害垃圾、其他垃圾。这位志愿者在给垃圾分类。')]
f='illustrations-hd-overrides.js';s=open(f,encoding='utf8').read()
for d,q,k,alt,pid,old,new in J:
    im=Image.open(N+f'{d}__{q}_new.png').convert('RGB').quantize(192,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE);im.save(f'{D}{d}/{q}_redraw.png',optimize=True)
    m=re.findall(r"  setImg\(\[?'"+k+r"'\]?,\s*'[^']+',\s*'[^']+',\s*\d+\);",s);assert len(m)==1,(k,m)
    s=s.replace(m[0],f"  setImg('{k}', 'assets/exams/{d}/{q}_redraw.png?v=1', '{alt}', 320);")
    p=f'papers/{pid}.js';t=open(p,encoding='utf8').read();assert t.count(old)==1,old;open(p,'w',encoding='utf8').write(t.replace(old,new+note))
open(f,'w',encoding='utf8').write(s)
