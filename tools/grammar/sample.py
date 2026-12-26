# 语法点样例（2026 济南中考英语）。运行：PYTHONPATH=tools/grammar python3 tools/grammar/sample.py
from gl import Paper
p = Paper("jn-9-zhongkao-2026")

# ---------------- 阅读 A ----------------
p.add("sec-read-a#5", [  # Round 2: Half of the performers move on to compete for the final.
    ("主谓一致·half of + 名词", "Half of the performers move",
     "half of + 名词作主语时，谓语的单复数由 of 后面的名词决定。performers 是复数，所以谓语用 move，不用 moves。分数、百分数 + of + 名词也遵循这一规则。"),
])
p.add("sec-read-a#8", [  # In the first round, you should hand in your recording without showing your face.
    ("动名词·作介词宾语", "without showing your face",
     "without 是介词，后面的动词要用动名词 showing，表示“不做某事”的方式。介词后面接动词，一律用 -ing 形式。"),
    ("短语动词·hand in", "hand in your recording",
     "hand in 意为“上交”，是“动词 + 副词”型短语。宾语是名词时可放在中间或后面；宾语是代词时必须放中间，如 hand it in，不能说 hand in it。"),
])
p.add("sec-read-a#21", [  # Wear tidy clothes and arrive 15 minutes early before the event gets started.
    ("时间状语从句·before", "before the event gets started",
     "before 引导时间状语从句。活动开始是将来的事，但时间状语从句要用一般现在时表示将来（主将从现），所以用 gets，不用 will get。get started 意为“开始”。"),
])

# ---------------- 阅读 B ----------------
p.add("sec-read-b#1", [
    ("定语从句·where", "where my son studied",
     "非限制性定语从句，修饰先行词 Wilson Primary School。先行词表示地点，从句中缺地点状语（在那所学校上学），所以用关系副词 where；前面有逗号，是对学校的补充说明。"),
    ("同位语", "Mrs. Miller, the head teacher of Wilson Primary School",
     "the head teacher of Wilson Primary School 是 Mrs. Miller 的同位语，用逗号隔开，补充说明她的身份。同位语和它说明的名词指的是同一个人。"),
])
p.add("sec-read-b#2", [  # At Wilson, Mrs. Miller was known for her strictness.
    ("固定句型·be known for", "was known for her strictness",
     "be known for 意为“因……而出名”，for 后接出名的原因。注意区别 be known as（作为……而出名，as 后接身份）。这里 her strictness 是出名的原因，所以用 for。"),
])
p.add("sec-read-b#3", [  # For this reason, the moment I heard her name, my heart was in my mouth.
    ("时间状语从句·the moment", "the moment I heard her name",
     "the moment 在这里用作连词，相当于 as soon as，引导时间状语从句，意思是“一……就……”。主从句都发生在过去，都用一般过去时。"),
])
p.add("sec-read-b#4", [  # My son Brian was in fourth grade then, and he had always been a good kid.
    ("过去完成时", "had always been",
     "had + 过去分词是过去完成时，表示到“那时”（过去某一时间）为止一直如此。初中阶段要能认出：在过去的时间里再往前推，用 had done。"),
])
p.add("sec-read-b#6", [  # Then Mrs. Miller said calmly, "Brian was sent to my office today."
    ("被动语态·一般过去时", "was sent",
     "一般过去时的被动语态，结构是 was/were + 过去分词。Brian 是“被送去”办公室的，不是自己去的，所以用被动。"),
])
p.add("sec-read-b#11", [  # "She told me Brian stayed after class to help Vivian, his classmate, clean up some spilled papers," ...
    ("宾语从句·省略 that", "told me Brian stayed after class",
     "tell sb. + 宾语从句：Brian stayed after class … 是 told 的直接宾语，前面省略了连接词 that。主句是一般过去时，从句也用一般过去时。"),
    ("动词不定式·目的状语", "to help Vivian, his classmate, clean up some spilled papers",
     "不定式 to help … 说明 Brian 留下来的目的。help sb. (to) do 中的 to 常省略，所以说 help Vivian clean up；中间的 his classmate 是 Vivian 的同位语。"),
    ("过去分词·作前置定语", "spilled papers",
     "过去分词 spilled 放在名词前作定语，表示被动和完成：纸张是“被弄撒了的”。"),
])
p.add("sec-read-b#12", [  # "He's always polite and willing to help others. We felt you should know that."
    ("固定句型·be willing to do", "willing to help others",
     "be willing to do sth. 意为“乐意做某事”，willing 后接不定式。He's 是 He is 的缩写，always polite 和 willing to help others 并列作表语。"),
    ("宾语从句·省略 that", "We felt you should know that",
     "you should know that 是 felt 的宾语从句，省略了引导词 that；句末的 that 不是连接词，而是代词，指“这件事”（Brian 帮助同学的事）。"),
])
p.add("sec-read-b#13", [  # Her words warmed my heart.
    ("词性转换·warm 作动词", "warmed my heart",
     "warm 常作形容词（温暖的），这里作动词，意为“使温暖”，过去式 warmed 作谓语，后接宾语 my heart。判断词性要看它在句中的位置和作用。"),
])
p.add("sec-read-b#14", [  # Like many parents, I was used to hearing from school when something went wrong.
    ("固定句型·be used to doing", "was used to hearing from school",
     "be used to doing 意为“习惯于做某事”，to 是介词，后接动名词 hearing。注意区分 used to do（过去常常做）和 be used to do（被用来做）。"),
])
p.add("sec-read-b#15", [  # This time, the phone call brought me something different.
    ("双宾语结构", "brought me something different",
     "bring sb. sth. 是双宾语结构：me 是间接宾语（人），something different 是直接宾语（物），也可改为 brought something different to me。"),
    ("形容词·修饰不定代词", "something different",
     "形容词修饰 something、anything、nothing 等不定代词时，要放在不定代词后面，所以说 something different，不说 different something。"),
])
p.add("sec-read-b#16", [  # That evening, Brian came home with a small certificate (证书) from school.
    ("副词·home", "came home",
     "home 在这里是副词，意为“回家；在家”，前面不加介词 to，所以说 come home、go home、get home。"),
])
p.add("sec-read-b#17", [  # When I asked why he had helped the student, he simply said, "She looked upset, so I wanted to help."
    ("宾语从句·why", "why he had helped the student",
     "why 引导宾语从句，作 asked 的宾语，用陈述语序 he had helped，不能写成 why had he helped。帮助同学发生在“我问”之前，是过去的过去，所以用过去完成时。"),
    ("系动词·look + adj.", "She looked upset",
     "look 在这里是系动词，意为“看起来”，后接形容词 upset 作表语，不能用副词。类似的系动词还有 seem、sound、feel、get、become 等。"),
])
p.add("sec-read-b#18", [  # Later, I learned that Mrs. Miller had just started a family-school project to strengthen ...
    ("宾语从句·that", "that Mrs. Miller had just started a family-school project",
     "that 引导宾语从句，作 learned 的宾语，说明“我得知的内容”。宾语从句中的 that 常可省略。"),
    ("过去完成时", "had just started",
     "发起项目发生在“我得知”（learned）之前，是过去的过去，所以用过去完成时 had + 过去分词；just 放在 had 和过去分词之间，意为“刚刚”。"),
])
p.add("sec-read-b#19", [  # Teachers were encouraged to focus on students' character—...
    ("被动语态·一般过去时", "were encouraged to focus on",
     "encourage sb. to do sth. 变成被动语态就是 sb. be encouraged to do sth.，不定式的 to 要保留。老师们是“被鼓励”的一方，所以用 were encouraged。"),
    ("名词所有格", "students' character",
     "以 -s 结尾的复数名词构成所有格时只加撇号，所以是 students'；单数名词加 's，如本文末句的 a child's future。"),
])
p.add("sec-read-b#20", [  # Parents would receive phone calls so they could celebrate these moments together with the school.
    ("目的状语从句·so (that)", "so they could celebrate these moments together with the school",
     "so 在这里相当于 so that，引导目的状语从句，意为“以便，为了”，从句中常带 can/could 等情态动词；全句是过去的语境，所以用 could。"),
    ("过去将来时", "would receive",
     "would + 动词原形在过去的语境中表示“将会”，是过去将来时：按照这个项目的安排，家长们将会接到电话。"),
])
p.add("sec-read-b#21", [  # A kind action may seem small, but support from both family and school can gradually shape a child's future.
    ("系动词·seem + adj.", "may seem small",
     "seem 是系动词，意为“看起来，似乎”，后接形容词 small 作表语；may 表示推测，意为“可能”。"),
    ("连词·both … and", "both family and school",
     "both A and B 意为“A 和 B 两者都”，连接两个并列成分。注意：both … and … 连接两个主语时，谓语要用复数。"),
])

# ---------------- 阅读 C ----------------
p.add("sec-read-c#1", [  # Have you ever tried magazine collaging (拼贴画)?
    ("现在完成时·ever", "Have you ever tried",
     "现在完成时 have/has + 过去分词，和 ever 连用询问“曾经有没有做过”某事，表示经历。回答用 Yes, I have. / No, I haven't."),
])
p.add("sec-read-c#2", [  # There's a reason why it is making a big comeback.
    ("定语从句·why", "a reason why it is making a big comeback",
     "why 引导定语从句，修饰先行词 reason。先行词是表示原因的 reason，从句中缺原因状语，所以用关系副词 why（= for which）。"),
    ("现在进行时", "is making a big comeback",
     "现在进行时 is/am/are + doing 在这里表示当前这段时间正在发生的变化：拼贴画正在重新流行起来。"),
])
p.add("sec-read-c#3", [  # It provides an easy way to relax and make something by hand while staying away from phones and computers.
    ("动词不定式·作后置定语", "an easy way to relax and make something by hand",
     "不定式 to relax and make … 放在名词 way 后面作定语，说明是什么样的方式。the way to do sth. 意为“做某事的方法”。"),
    ("省略句·while + doing", "while staying away from phones and computers",
     "while 后面直接接动词 -ing 形式，是状语从句的省略说法，意为“在……的同时”；staying 的动作者是做拼贴画的人。"),
])
p.add("sec-read-c#4", [  # This art form, including cutting pictures out of magazines and putting them onto a piece of paper, is full of fun.
    ("动名词·作介词宾语", "including cutting pictures out of magazines and putting them onto a piece of paper",
     "including 在这里是介词，意为“包括”，后面的 cutting 和 putting 是动名词，并列作它的宾语，说明这种艺术形式包括哪些步骤。"),
    ("主谓一致·插入成分", "This art form, … is full of fun",
     "主语 This art form 和谓语之间插入了 including … 短语，谓语要和真正的主语 art form（单数）一致，所以用 is。"),
])
p.add("sec-read-c#5", [  # One of the best things about magazine collaging is how easy it is to start.
    ("最高级·one of the + 最高级", "One of the best things about magazine collaging is",
     "one of the + 形容词最高级 + 复数名词，意为“最……的……之一”，名词要用复数 things；它作主语时中心词是 one，谓语用单数 is。"),
    ("表语从句·how", "how easy it is to start",
     "how 引导表语从句，放在系动词 is 后面，说明“好处”是什么。从句用陈述语序 how easy it is，不能写成 how easy is it。"),
])
p.add("sec-read-c#6", [  # Unlike other hobbies that require expensive materials or training, you can start collaging with just a magazine, glue, and a pair of scissors.
    ("定语从句·that", "other hobbies that require expensive materials or training",
     "that 引导定语从句，修饰先行词 hobbies，在从句中作主语。关系词作主语时，从句谓语与先行词一致：hobbies 是复数，所以用 require。"),
    ("可数名词与不可数名词·a pair of", "a pair of scissors",
     "scissors（剪刀）总以复数形式出现，计数时用 a pair of scissors；它作主语时谓语看 pair，如 A pair of scissors is on the desk."),
])
p.add("sec-read-c#8", [  # If you don't have magazines at home, find cheap or free ones at thrift stores (慈善商店).
    ("条件状语从句·if", "If you don't have magazines at home",
     "if 意为“如果”，引导条件状语从句，从句用一般现在时；这里主句 find … 是祈使句，用来提出建议。"),
    ("代词·ones", "cheap or free ones",
     "ones 代替前面提到的复数名词 magazines，避免重复；代替单数可数名词时用 one。"),
])
p.add("sec-read-c#10", [  # "These things can make your works more personalized," says Ms. Drewett, a professional collage artist.
    ("复合宾语·make sth. + adj.", "make your works more personalized",
     "make + 宾语 + 形容词，形容词作宾语补足语，意为“使……变得……”，这里补足语是比较级 more personalized。works 意为“作品”，是可数名词。"),
    ("倒装句·直接引语后", "says Ms. Drewett",
     "直接引语放在前面时，后面的“主语 + says”常倒装成 says + 主语，即 says Ms. Drewett；如果主语是代词，一般不倒装，如 she says。后面的 a professional collage artist 是她的同位语。"),
])
p.add("sec-read-c#11", [  # Once you have materials ready to go, it's time to start cutting.
    ("固定句型·It's time to do", "it's time to start cutting",
     "It's time to do sth. 意为“该做某事了”，也可以说 It's time for sth.。start 后接动名词 cutting，表示开始做某事。"),
    ("复合宾语·have sth. + adj.", "have materials ready to go",
     "have + 宾语 + 形容词，ready 作宾语补足语，说明材料的状态是“准备好了”。once 引导状语从句，意为“一旦”。"),
])
p.add("sec-read-c#12", [  # What you need to do is to cut out all the pictures that interest you.
    ("主语从句·what", "What you need to do",
     "What you need to do 是 what 引导的主语从句，what 在从句中作 do 的宾语，意为“……的事情”。从句作主语，谓语用单数 is。"),
    ("动词不定式·作表语", "is to cut out",
     "不定式 to cut out … 作表语，说明要做的具体内容。主语里含有 do 时，作表语的不定式可以省略 to，说成 is cut out 也对。"),
    ("定语从句·that", "all the pictures that interest you",
     "that 引导定语从句，修饰 pictures，在从句中作主语。先行词被 all 修饰时，关系代词只用 that，不用 which。"),
])
p.add("sec-read-c#13", [  # Then consider having a theme to plan your pictures.
    ("动名词·consider doing", "consider having a theme",
     "consider 后接动名词作宾语，表示“考虑做某事”，不能说 consider to have。这句是省略主语 you 的祈使句。"),
])
p.add("sec-read-c#18", [  # When the pictures are well prepared, map them out on your paper.
    ("被动语态·一般现在时", "are well prepared",
     "图片是“被准备”的，用一般现在时的被动 are + 过去分词；副词 well 放在 be 动词与过去分词之间。主句 map them out … 是祈使句。"),
    ("短语动词·map out", "map them out",
     "map out 是“动词 + 副词”型短语，宾语是代词 them 时必须放在中间，不能说 map out them。"),
])
p.add("sec-read-c#21", [  # It may take a few tries to get it right.
    ("固定句型·It takes … to do", "It may take a few tries to get it right",
     "It takes (sb.) + 时间/次数 + to do sth. 意为“做某事需要……”，it 是形式主语，真正的主语是 to get it right。get it right 中 right 作宾语补足语。"),
])
p.add("sec-read-c#22", [  # Just follow your heart and enjoy yourself," as Drewett shares.
    ("反身代词·enjoy oneself", "enjoy yourself",
     "enjoy oneself 意为“玩得开心，过得愉快”。反身代词要和所指的人一致：这里是对 you 说的祈使句，所以用 yourself。"),
])
p.add("sec-read-c#23", [  # Finally, when everything looks good, use the glue to stick them on the paper, and your work of art comes to life.
    ("祈使句·祈使句 + and + 陈述句", "use the glue to stick them on the paper, and your work of art comes to life",
     "“祈使句 + and + 陈述句”表示“做了前面的事，就会有后面的结果”，相当于 If you use the glue …, your work of art will come to life。"),
    ("动词不定式·目的状语", "to stick them on the paper",
     "use sth. to do sth. 意为“用某物来做某事”，不定式 to stick … 作目的状语，说明用胶水的目的。"),
    ("不定代词·everything", "everything looks good",
     "everything 作主语时看作单数，谓语用 looks；look 是系动词，后接形容词 good。"),
])
p.add("sec-read-c#24", [  # Magazine collaging is less about perfection and more about enjoying the act of making and self-expression.
    ("比较级·less … more …", "less about perfection and more about enjoying",
     "less … more … 意为“与其说……不如说……”：不太在于完美，而更在于享受过程。less 是 little 的比较级，more 是 much 的比较级。"),
    ("动名词·作介词宾语", "about enjoying the act of making",
     "介词 about 后接动名词 enjoying；making 也是动名词，作介词 of 的宾语。介词后面的动词要用 -ing 形式。"),
])
p.add("sec-read-c#25", [  # The beauty of this hobby is that anyone can create their own works with just a few materials and an active imagination.
    ("表语从句·that", "that anyone can create their own works",
     "that 引导表语从句，放在系动词 is 后面，说明主语 The beauty of this hobby 的内容。that 在从句中不作成分，一般不省略。"),
    ("可数名词与不可数名词·a few", "a few materials",
     "a few 修饰可数名词复数，意为“一些，几个”；修饰不可数名词要用 a little。"),
])

# ---------------- 阅读 D ----------------
p.add("sec-read-d#1", [  # On a hot summer afternoon, cities and towns are usually hotter than the nearby countryside areas.
    ("比较级·than", "hotter than the nearby countryside areas",
     "形容词比较级 + than 表示两者比较。hot 以“一个元音字母 + 一个辅音字母”结尾，变比较级要双写 t 再加 -er：hotter。"),
    ("介词·on", "On a hot summer afternoon",
     "泛指上午、下午用 in the afternoon；但具体到某一天或某种天气的上午、下午时用 on，如 on a hot summer afternoon。"),
])
p.add("sec-read-d#3", [  # Some cities can be as much as 7℃ hotter.
    ("比较级·数量 + 比较级", "as much as 7℃ hotter",
     "表示相差多少时，把数量放在比较级前面：7℃ hotter（高 7℃）。as much as 修饰数量，意为“多达”，强调数量大。"),
])
p.add("sec-read-d#4", [  # Scientists call this the "urban heat island" effect (城市热岛效应).
    ("复合宾语·call + 宾语 + 名词", 'call this the "urban heat island" effect',
     "call + 宾语 + 名词，名词作宾语补足语，意为“把……称为……”：this 是宾语，the urban heat island effect 是宾语补足语。"),
])
p.add("sec-read-d#5", [  # This effect is closely connected with the materials used in city buildings, which usually take in ...
    ("过去分词·作后置定语", "the materials used in city buildings",
     "过去分词短语 used in city buildings 放在 materials 后面作定语，相当于 which are used in city buildings，表示被动：材料是“被使用的”。"),
    ("定语从句·which", "which usually take in large amounts of heat from sunlight during the day",
     "which 引导非限制性定语从句，修饰先行词 materials，在从句中作主语；先行词是复数，所以谓语用 take。非限制性定语从句前有逗号，不能用 that 引导。"),
])
p.add("sec-read-d#6", [  # Instead of cooling quickly after sunset, these materials slowly give out the stored heat back into the air.
    ("动名词·instead of doing", "Instead of cooling quickly after sunset",
     "instead of 是介词短语，意为“而不是”，后接动名词 cooling。注意 instead 单独使用时是副词，常放在句首或句末。"),
    ("过去分词·作前置定语", "the stored heat",
     "过去分词 stored 放在名词前作定语，表示被动和完成：“（白天）被储存起来的热量”。"),
])
p.add("sec-read-d#7", [  # As a result, cities remain warm for a lot longer.
    ("系动词·remain + adj.", "remain warm",
     "remain 是系动词，意为“保持；仍然是”，后接形容词 warm 作表语，不能用副词。"),
    ("比较级·a lot 修饰", "a lot longer",
     "a lot、much、far、even、a little 等可以放在比较级前面表示程度：a lot longer（长得多）。very 不能修饰比较级。"),
])
p.add("sec-read-d#8", [  # In certain situations, high temperatures can even be deadly.
    ("形容词·-ly 结尾", "deadly",
     "deadly 是形容词，意为“致命的”，在系动词 be 后作表语。以 -ly 结尾的词不一定是副词，friendly、lovely、lonely、deadly 等都是形容词。"),
])
p.add("sec-read-d#9", [  # To cut urban heat, many cities have turned to trees, which work like natural air conditioners in two main ways.
    ("动词不定式·目的状语", "To cut urban heat",
     "不定式短语放在句首作目的状语，说明许多城市求助于树木的目的。"),
    ("现在完成时", "have turned to trees",
     "现在完成时 have/has + 过去分词，表示过去发生的动作对现在有影响：这些城市已经求助于树木，现在正用树来降温。"),
    ("定语从句·which", "which work like natural air conditioners in two main ways",
     "which 引导非限制性定语从句，修饰先行词 trees，在从句中作主语；先行词是复数，所以谓语用 work。"),
])
p.add("sec-read-d#10", [  # First, they provide shade (树荫), preventing streets and buildings from heating up too much.
    ("现在分词·作状语", "preventing streets and buildings from heating up too much",
     "现在分词短语 preventing … 作状语，表示“提供树荫”带来的结果，它的逻辑主语是 they（树）。用分词可以避免再加一个谓语动词。"),
    ("固定句型·prevent … from doing", "preventing … from heating up",
     "prevent sb./sth. from doing sth. 意为“阻止/防止……做某事”，from 是介词，后接动名词 heating up。"),
])
p.add("sec-read-d#11", [  # Second, trees cool the air through a process called transpiration—water inside the leaves enters the air, lowering temperatures nearby.
    ("过去分词·作后置定语", "a process called transpiration",
     "过去分词 called 放在名词 process 后面作定语，相当于 which is called transpiration，意为“被叫作……的”。"),
    ("现在分词·作状语", "lowering temperatures nearby",
     "现在分词短语 lowering … 作状语，表示前面的动作（水分进入空气）带来的结果：从而降低周围的温度。"),
])
p.add("sec-read-d#12", [  # To understand how effective trees really are, researchers studied ... and the findings were surprising.
    ("宾语从句·how", "how effective trees really are",
     "how effective 引导宾语从句，作 understand 的宾语，要用陈述语序：主语 trees 在前，系动词 are 在后，不能写成 how effective are trees。句首的 To understand … 是目的状语。"),
    ("形容词·-ing 与 -ed", "the findings were surprising",
     "surprising 意为“令人惊讶的”，说明事物的特点；surprised 意为“感到惊讶的”，说明人的感受。主语 findings 是物，所以用 surprising。"),
])
p.add("sec-read-d#13", [  # Trees reduce the "urban heat island" effect by almost 50% all over the world.
    ("介词·by 表幅度", "by almost 50%",
     "reduce … by + 数量 表示“减少了多少”（变化的幅度）；reduce … to + 数量 表示“减少到多少”（变化后的结果）。"),
])
p.add("sec-read-d#14", [  # Since cities are usually 1–3℃ hotter than nearby countryside areas, trees can lower ..., which can have an influence on ...
    ("原因状语从句·since", "Since cities are usually 1–3℃ hotter than nearby countryside areas",
     "since 在这里意为“因为，既然”，引导原因状语从句，说明已知的事实。since 还可以意为“自从”，引导时间状语从句，要根据句意判断。"),
    ("定语从句·which 指代前句", "which can have an influence on city heat",
     "which 引导非限制性定语从句，指代前面整个主句的内容（树木能使气温降低 0.5～1.5℃ 这件事）。这种指代整句的用法不能用 that。"),
])
p.add("sec-read-d#15", [  # However, scientists warn that planting trees alone cannot completely solve the problem.
    ("宾语从句·that", "that planting trees alone cannot completely solve the problem",
     "that 引导宾语从句，作 warn 的宾语，说明科学家警告的内容。"),
    ("动名词·作主语", "planting trees alone",
     "从句的主语是动名词短语 planting trees，alone 放在后面意为“仅仅，单单”。动名词作主语时看作单数。"),
])
p.add("sec-read-d#16", [  # Even with large planting projects, urban trees may cut down only a bit of heat by the middle of this century.
    ("介词·by + 时间", "by the middle of this century",
     "by + 时间点 意为“到……时为止”，强调在那个时间之前。by + 过去时间常与过去完成时连用，by now 常与现在完成时连用。"),
    ("可数名词与不可数名词·a bit of", "a bit of heat",
     "a bit of 意为“一点儿”，后接不可数名词，heat 是不可数名词；前面的 only 强调数量很少。"),
])
p.add("sec-read-d#17", [  # Because of this, experts believe cities need more solutions.
    ("介词·because of", "Because of this",
     "because of 是介词短语，后接名词、代词或动名词；because 是连词，后接句子。这里 this 是代词，所以用 because of。"),
    ("宾语从句·省略 that", "experts believe cities need more solutions",
     "cities need more solutions 是 believe 的宾语从句，前面省略了 that。宾语从句由 that 引导时，that 常可省略。"),
])
p.add("sec-read-d#19", [  # At the same time, ways of cutting greenhouse gas (气体) remain necessary.
    ("主谓一致·中心词", "ways of cutting greenhouse gas … remain necessary",
     "主语的中心词是 ways（复数），of cutting greenhouse gas 是修饰它的介词短语，所以谓语用 remain，不用 remains。remain 是系动词，后接形容词 necessary。"),
    ("动名词·作介词宾语", "of cutting greenhouse gas",
     "介词 of 后接动名词 cutting；the way(s) of doing sth. 意为“做某事的方法”。"),
])
p.add("sec-read-d#21", [  # They cool cities, improve air quality and make urban life more comfortable.
    ("复合宾语·make sth. + adj.", "make urban life more comfortable",
     "make + 宾语 + 形容词，形容词作宾语补足语，意为“使……变得……”。comfortable 是多音节词，比较级是 more comfortable。"),
])
p.add("sec-read-d#22", [  # But in a warming world, they work best as part of a larger plan rather than as the only answer.
    ("现在分词·作前置定语", "a warming world",
     "现在分词 warming 放在名词前作定语，表示主动和正在进行：“正在变暖的世界”。"),
    ("最高级·副词最高级", "work best",
     "best 在这里是副词 well 的最高级，修饰动词 work；副词最高级前的 the 可以省略。"),
    ("固定句型·rather than", "as part of a larger plan rather than as the only answer",
     "rather than 意为“而不是”，连接两个并列成分，前后形式要一致：as part of a larger plan 与 as the only answer 对应。"),
])

# ---------------- 七选五 ----------------
p.add("sec-7choose5#1", [  # Life is full of challenges, but every difficulty also creates a chance to grow and discover the strength you didn't know you had.
    ("动词不定式·作后置定语", "a chance to grow and discover",
     "不定式 to grow and discover … 放在名词 chance 后面作定语；a chance to do sth. 意为“做某事的机会”。"),
    ("定语从句·省略关系词", "the strength you didn't know you had",
     "strength 后面是省略了关系词 that/which 的定语从句，关系词在从句中作 had 的宾语（你不知道自己拥有这种力量）。关系词在从句中作宾语时可以省略。"),
])
p.add("sec-7choose5#3", [  # By following these ways, you are sure to make it.
    ("动名词·by doing", "By following these ways",
     "by 是介词，后接动名词 following，表示方式、手段，意为“通过做……”。"),
    ("固定句型·be sure to do", "you are sure to make it",
     "be sure to do sth. 意为“一定会做某事”，表示说话人的推断；make it 意为“成功，做到”。"),
])
p.add("sec-7choose5#5", [  # That is to say, asking for help from others is very important.
    ("动名词·作主语", "asking for help from others is very important",
     "动名词短语 asking for help from others 作主语，表示“向别人求助这件事”，谓语用单数 is。That is to say 是插入语，意为“也就是说”。"),
])
p.add("sec-7choose5#6", [  # You can turn to your friends, family and community to get the support you need to keep moving forward.
    ("动词不定式·目的状语", "to get the support",
     "不定式 to get the support … 作目的状语，说明向亲友求助的目的；turn to sb. 意为“向某人求助”。"),
    ("定语从句·省略关系词", "the support you need",
     "you need … 是省略了关系词 that/which 的定语从句，修饰 support；关系词在从句中作 need 的宾语，所以可以省略。"),
    ("动名词·keep doing", "keep moving forward",
     "keep doing sth. 意为“一直/持续做某事”，keep 后接动名词 moving，不接不定式。"),
])
p.add("sec-7choose5#7", [  # Acts of self-care may help you overcome challenges too.
    ("复合宾语·help sb. (to) do", "help you overcome challenges",
     "help sb. (to) do sth. 意为“帮助某人做某事”，不定式作宾语补足语，to 可以省略，所以是 help you overcome。"),
])
p.add("sec-7choose5#8", [  # Getting enough rest, eating well, and exercising more are helpful ways to take care of yourself during difficult moments.
    ("动名词·作主语", "Getting enough rest, eating well, and exercising more are",
     "三个动名词短语并列作主语。单个动名词作主语时谓语用单数；几个动名词用 and 连接、表示几件不同的事时，谓语用复数，所以这里用 are。"),
    ("动词不定式·作后置定语", "helpful ways to take care of yourself",
     "不定式 to take care of yourself 放在 ways 后面作定语，说明是什么方法；the way(s) to do sth. 意为“做某事的方法”。"),
])
p.add("sec-7choose5#9", [  # According to Healthline, activities like mindful breathing, listening to your favorite music, or going outside to change your focus can also help you a lot.
    ("动名词·作介词宾语", "like mindful breathing, listening to your favorite music, or going outside",
     "like 在这里是介词，意为“像，例如”，后面的 breathing、listening、going 都是动名词，并列作它的宾语，举例说明 activities。"),
    ("动词不定式·目的状语", "to change your focus",
     "不定式 to change your focus 作目的状语，说明到户外去的目的：转移注意力。"),
])
p.add("sec-7choose5#11", [  # Another important way is to put your heart into what you can control.
    ("动词不定式·作表语", "is to put your heart into",
     "不定式 to put … 放在系动词 is 后作表语，说明“另一个重要方法”的具体内容。主语是 way、plan、job、dream 等名词时，常用不定式作表语。"),
    ("宾语从句·what", "what you can control",
     "what 引导宾语从句，作介词 into 的宾语；what 在从句中作 control 的宾语，意为“……的事情”。从句用陈述语序。"),
])
p.add("sec-7choose5#12", [  # In life, it's easy to get worried about what you can't master.
    ("it 作形式主语", "it's easy to get worried",
     "it 是形式主语，真正的主语是不定式 to get worried about …。句型 It is + 形容词 + to do sth. 意为“做某事是……的”。"),
    ("宾语从句·what", "what you can't master",
     "what 引导宾语从句，作介词 about 的宾语；what 在从句中作 master 的宾语。"),
])
p.add("sec-7choose5#13", [  # So why not focus on the things you can do?
    ("固定句型·Why not do", "why not focus on",
     "Why not do sth.? 用来提建议，意为“为什么不……呢”，not 后接动词原形，相当于 Why don't you do sth.?"),
    ("定语从句·省略关系词", "the things you can do",
     "you can do 是省略了关系词 that 的定语从句，修饰 things，关系词在从句中作 do 的宾语。"),
])
p.add("sec-7choose5#14", [  # That can help you keep going rather than feeling helpless.
    ("复合宾语·help sb. (to) do", "help you keep going",
     "help sb. (to) do 中 to 可以省略，keep going 作宾语补足语；keep doing 表示“一直做某事”，keep going 意为“坚持下去”。"),
    ("固定句型·rather than", "rather than feeling helpless",
     "rather than 意为“而不是”，连接两个对比的部分；这里 feeling helpless 与前面的 going 形式一致，都用 -ing。"),
])
p.add("sec-7choose5#15", [  # Think of challenges as locked doors: staring at the door won't open it, but looking for the key—through your actions—just might.
    ("固定句型·think of … as …", "Think of challenges as locked doors",
     "think of A as B 意为“把 A 看作 B”，同义表达有 regard A as B。locked 是过去分词作定语，表示“被锁上的”。"),
    ("动名词·作主语", "staring at the door won't open it",
     "动名词短语 staring at the door 作主语，表示“盯着门看这件事”；后半句的 looking for the key 也是动名词作主语。"),
    ("省略句", "just might",
     "just might 后面省略了与前文相同的 open it，完整形式是 just might open it。为避免重复，情态动词后可以省略前面已出现的动词短语。"),
])
p.add("sec-7choose5#16", [  # Your mindset (思维模式) also plays a big role in how you face challenges.
    ("宾语从句·how", "how you face challenges",
     "how 引导宾语从句，作介词 in 的宾语，用陈述语序 how you face，不能用 how do you face。play a big role in … 意为“在……中起重要作用”。"),
])
p.add("sec-7choose5#17", [  # Developing a growth mindset makes you believe that your abilities can improve through effort.
    ("动名词·作主语", "Developing a growth mindset makes",
     "动名词短语 Developing a growth mindset 作主语，看作单数，所以谓语用 makes。"),
    ("使役动词·make sb. do", "makes you believe",
     "make sb. do sth. 意为“使某人做某事”，宾语后接不带 to 的不定式 believe；变成被动时要加 to：be made to do。"),
    ("宾语从句·that", "that your abilities can improve through effort",
     "that 引导宾语从句，作 believe 的宾语，说明“相信的内容”。"),
])
p.add("sec-7choose5#19", [  # Accept that they are a normal part of life, and you can face them more bravely and actively.
    ("祈使句·祈使句 + and + 陈述句", "Accept that they are a normal part of life, and you can face them",
     "“祈使句 + and + 陈述句”表示条件和结果，相当于 If you accept …, you can face them …。"),
    ("宾语从句·that", "that they are a normal part of life",
     "that 引导宾语从句，作 accept 的宾语；从句中的 they 指前文的 difficulties。"),
    ("比较级·副词比较级", "more bravely and actively",
     "bravely、actively 是副词，修饰动词 face；以 -ly 结尾的多音节副词用 more 构成比较级。"),
])
p.add("sec-7choose5#20", [  # Remember, you have the ability to overcome challenges in life.
    ("动词不定式·作后置定语", "the ability to overcome challenges",
     "不定式 to overcome challenges 作后置定语，修饰 ability；have the ability to do sth. 意为“有能力做某事”。"),
])
p.add("sec-7choose5#21", [  # By staying calm and focused, you can deal with even the most difficult situations with confidence and strength.
    ("动名词·by doing", "By staying calm and focused",
     "by + 动名词表示方式，意为“通过……”。stay 是系动词，后接形容词 calm 和 focused 作表语。"),
    ("最高级", "even the most difficult situations",
     "difficult 是多音节形容词，最高级是 the most difficult；even 修饰整个名词短语，意为“甚至，即使是”。"),
])

# ---------------- 补全对话 ----------------
p.add("sec-dialogue#1", [  # I'd like to borrow some books, but I don't know how. Could you help me?
    ("固定句型·would like to do", "I'd like to borrow",
     "I'd = I would。would like to do sth. 意为“想要做某事”，语气比 want to do 更委婉。"),
    ("省略句·疑问词后省略", "I don't know how",
     "I don't know how 后面省略了 to borrow them，完整意思是“我不知道怎么借”。“疑问词 + 不定式”可以作 know 的宾语。"),
])
p.add("sec-dialogue#3", [  # Sounds cool! How does it work?
    ("系动词·sound + adj.", "Sounds cool",
     "这是省略主语 That 的口语句，完整形式是 That sounds cool。sound 是系动词，意为“听起来”，后接形容词 cool。"),
])
p.add("sec-dialogue#4", [  # The robot in the self-service area can help scan (扫描) your library card and the book you'd like to borrow.
    ("动词不定式·help (to) do", "help scan",
     "help (to) do sth. 意为“帮助做某事”，不定式的 to 可以省略，所以 help 后直接跟动词原形 scan。"),
    ("定语从句·省略关系词", "the book you'd like to borrow",
     "you'd like to borrow 是省略了关系词 that/which 的定语从句，修饰 book，关系词在从句中作 borrow 的宾语。"),
])
p.add("sec-dialogue#5", [  # Great! Then what about returning?
    ("固定句型·What about doing", "what about returning",
     "What about …? 用来询问情况或提建议，about 是介词，后接名词或动名词，所以用 returning。"),
])
p.add("sec-dialogue#6", [  # Just put your book right here. And the robot can work it out for you.
    ("短语动词·work out", "work it out",
     "work out 意为“解决，处理”，是“动词 + 副词”型短语，代词 it 作宾语时必须放在中间。"),
])
p.add("sec-dialogue#8", [  # Of course. And you can keep them for two weeks.
    ("介词·for + 时间段", "keep them for two weeks",
     "for + 一段时间 表示动作持续多久。keep 是延续性动词，意为“保存，借用（一段时间）”，可以和时间段连用；问能借多久常说 How long can I keep the book?"),
])
p.add("sec-dialogue#9", [  # That should be enough for me. But what if I'm late returning?
    ("固定句型·What if …?", "what if I'm late returning",
     "What if …? 意为“要是……怎么办”，后面的句子用一般现在时表示将来可能发生的情况。"),
])

# ---------------- 完形填空 ----------------
p.add("sec-cloze#1", [  # When I was a child, being alone never made me afraid.
    ("动名词·作主语", "being alone",
     "动名词短语 being alone 作句子的主语，表示“独自一人这件事”。动名词作主语时，谓语动词用单数。"),
    ("复合宾语·make sb. + adj.", "made me afraid",
     "make + 宾语 + 形容词，形容词作宾语补足语，说明宾语的状态，意思是“使某人……”。这里要用形容词 afraid，不能用副词。"),
])
p.add("sec-cloze#3", [  # To me, every corner seemed to hide a surprise.
    ("固定句型·seem to do", "seemed to hide",
     "seem to do sth. 意为“似乎做某事”，seem 后接不定式；也可以改写为 It seemed that every corner hid a surprise。"),
])
p.add("sec-cloze#4", [  # I enjoyed walking through quiet streets and discovering something new on my own.
    ("动名词·enjoy doing", "enjoyed walking through quiet streets and discovering",
     "enjoy 后接动名词作宾语，表示“喜欢做某事”；这里 walking 和 discovering 两个动名词用 and 并列。something new 中形容词要放在不定代词后面。"),
])
p.add("sec-cloze#5", [  # At that time, nothing was better than spending time alone.
    ("比较级·否定词表最高级", "nothing was better than spending time alone",
     "第 52 空：“nothing + 比较级 + than …”字面是“没有什么比……更好”，实际表达最高级：独处是最美好的。than 在这里是介词，后面接动名词 spending。"),
])
p.add("sec-cloze#7", [  # My life became full of people and activities because there were always club meetings, sports games, and group dinners.
    ("原因状语从句·because", "because there were always club meetings, sports games, and group dinners",
     "because 引导原因状语从句，说明生活变得热闹的原因。because 和 so 不能在同一个句子里同时使用。"),
    ("系动词·become + adj.", "became full of people and activities",
     "become 是系动词，后接形容词短语 full of … 作表语；be/become full of 意为“充满”。"),
])
p.add("sec-cloze#8", [  # Everyone around me seemed busy making friends and building connections, so I began to wonder if every moment should be spent with others.
    ("固定句型·be busy doing", "busy making friends and building connections",
     "be busy (in) doing sth. 表示“忙于做某事”，busy 后接动名词，不接不定式。这里 seemed 是系动词，seemed busy 相当于 were busy。"),
    ("宾语从句·if", "if every moment should be spent with others",
     "if 引导宾语从句，作 wonder 的宾语，意思是“是否”，从句用陈述语序。从句里的 should be spent 是含情态动词的被动语态（should + be + 过去分词）。"),
])
p.add("sec-cloze#9", [  # At the same time, study pressure was growing.
    ("过去进行时", "was growing",
     "过去进行时 was/were + doing，表示过去那段时间里正在发生、逐渐变化的情况：学习压力越来越大。"),
])
p.add("sec-cloze#10", [  # There were exams and worries about the future.
    ("There be 句型", "There were exams and worries",
     "There be 句型表示“有”，be 的单复数由紧跟其后的名词决定（就近原则）：exams 是复数，又是过去的事，所以用 were。"),
    ("介词·worry about", "worries about the future",
     "第 57 空：worry 作名词“担忧”时，常说 worries about sth.（对……的担忧），与动词短语 worry about sth. 的搭配一致。"),
])
p.add("sec-cloze#11", [  # In order to avoid facing these uneasy feelings alone, I even joined in activities that did not truly interest me.
    ("动词不定式·目的状语", "In order to avoid",
     "in order to do sth. 意为“为了做某事”，作目的状语，比单用 to do 更强调目的；否定形式是 in order not to do。"),
    ("动名词·avoid doing", "avoid facing these uneasy feelings alone",
     "avoid 后接动名词作宾语，表示“避免做某事”，不能说 avoid to face。"),
    ("定语从句·that", "activities that did not truly interest me",
     "that 引导定语从句，修饰 activities，在从句中作主语。interest 在这里是动词，意为“使感兴趣”。"),
])
p.add("sec-cloze#12", [  # Deep inside, a voice kept asking, "Is this really what you want?"
    ("动名词·keep doing", "kept asking",
     "keep doing sth. 意为“一直/不停地做某事”，keep 后接动名词 asking。"),
    ("表语从句·what", "what you want",
     "what 引导表语从句，在系动词 is 后作表语，what 在从句中作 want 的宾语。疑问句只把主句的 is 提前，从句 what you want 仍用陈述语序。"),
])
p.add("sec-cloze#13", [  # But I didn't care about it because I thought staying with others would make me happier.
    ("宾语从句·省略 that", "I thought staying with others would make me happier",
     "staying with others would make me happier 是 thought 的宾语从句，省略了 that。主句是过去时，从句说的是“当时认为将来会怎样”，用过去将来时 would make。"),
    ("动名词·作主语", "staying with others",
     "从句中动名词短语 staying with others 作主语，表示“和别人待在一起这件事”。"),
    ("复合宾语·make sb. + adj.", "make me happier",
     "make + 宾语 + 形容词，这里宾语补足语用比较级 happier，意为“使我更快乐”。"),
])
p.add("sec-cloze#14", [  # Things got different again during my third year at university.
    ("系动词·get + adj.", "got different",
     "get 在这里是系动词，意为“变得”，后接形容词 different 作表语。类似的系动词还有 become、turn、grow。"),
])
p.add("sec-cloze#15", [  # During the internship (实习期), I had to go on business alone.
    ("情态动词·have to", "had to go on business alone",
     "have to 表示由于客观情况“不得不”，它有时态变化，过去式是 had to；must 多表示说话人主观上认为“必须”。"),
])
p.add("sec-cloze#16", [  # I was busy working in the daytime, while I enjoyed every evening freely listening to music, ...
    ("固定句型·be busy doing", "was busy working",
     "be busy (in) doing sth. 意为“忙于做某事”，busy 后接动名词 working。"),
    ("连词·while 表对比", "while I enjoyed every evening",
     "while 在这里是并列连词，意为“而，然而”，表示前后两部分的对比：白天忙于工作，晚上却很自在。"),
])
p.add("sec-cloze#17", [  # I suddenly realized this was the first time that I had spent my time alone since university.
    ("固定句型·the first time that", "this was the first time that I had spent my time alone",
     "This/It was the first time that … 意为“这是第一次……”：主句用 was 时，that 从句用过去完成时 had done；主句用 is 时，从句用现在完成时。"),
    ("宾语从句·省略 that", "realized this was the first time",
     "this was the first time … 是 realized 的宾语从句，前面省略了 that。"),
])
p.add("sec-cloze#19", [  # What I have experienced helps me understand being alone doesn't mean being lonely.
    ("主语从句·what", "What I have experienced helps",
     "What I have experienced 是 what 引导的主语从句，what 在从句中作 experienced 的宾语。主语从句作主语，谓语用单数 helps。"),
    ("宾语从句·省略 that", "being alone doesn't mean being lonely",
     "这是 understand 的宾语从句（省略 that）：动名词 being alone 作主语，being lonely 作 mean 的宾语。mean doing 意为“意味着……”，mean to do 意为“打算做……”。"),
])
p.add("sec-cloze#20", [  # Instead, it gives us a chance to listen to our hearts and better understand ourselves.
    ("双宾语结构", "gives us a chance",
     "give sb. sth. 是双宾语结构，us 是间接宾语（人），a chance 是直接宾语（物）。"),
    ("动词不定式·作后置定语", "a chance to listen to our hearts and better understand ourselves",
     "不定式 to listen … and (to) better understand … 作后置定语，修饰 chance；and 后的第二个不定式省略了 to。"),
])
p.add("sec-cloze#21", [  # ... but the belief of being the person I really want to be leads me to find peace, courage, and confidence.
    ("动名词·作介词宾语", "the belief of being the person",
     "介词 of 后接动名词 being，说明 belief 的内容：“成为……的人”这一信念。"),
    ("定语从句·省略关系词", "the person I really want to be",
     "I really want to be 是省略了关系词 that 的定语从句，修饰 person；关系词在从句中作 be 的表语。"),
    ("复合宾语·lead sb. to do", "leads me to find",
     "lead sb. to do sth. 意为“引导/促使某人做某事”，不定式作宾语补足语。主语的中心词是 belief（单数），所以谓语用 leads。"),
])

# ---------------- 阅读填空 ----------------
p.add("sec-grammar-fill#1", [  # Gardens, usually places of beauty and nature, are loved by many people.
    ("被动语态·一般现在时", "are loved by many people",
     "园林是“被喜爱”的，用一般现在时的被动 are + 过去分词，by 引出动作的执行者 many people。"),
    ("同位语", "usually places of beauty and nature",
     "usually places of beauty and nature 是 Gardens 的同位语，用逗号隔开，补充说明园林是什么样的地方。"),
])
p.add("sec-grammar-fill#2", [  # Different from western gardens, Chinese ones are created to express the idea of ...
    ("被动语态·一般现在时", "are created",
     "中国园林是“被建造”的，用一般现在时的被动 are created；主语中的 ones 代替前面的复数名词 gardens。"),
    ("动词不定式·目的状语", "to express the idea",
     "不定式 to express … 作目的状语，说明建造中国园林的目的。"),
])
p.add("sec-grammar-fill#3", [  # And the idea means that people should live together with nature in a peaceful way.
    ("一般现在时·第三人称单数", "the idea means",
     "第 66 空：这句客观说明理念的含义，用一般现在时；主语 the idea 是第三人称单数，所以 mean 要加 -s，填 means。"),
    ("宾语从句·that", "that people should live together with nature in a peaceful way",
     "that 引导宾语从句，作 means 的宾语，说明这一理念的具体内容。"),
])
p.add("sec-grammar-fill#4", [  # With this idea, gardens in China certainly create pleasant environments.
    ("词性转换·形容词变副词", "certainly create",
     "第 67 空：句子主谓宾已完整，空格在谓语动词 create 前，修饰动词要用副词，所以把形容词 certain 变为副词 certainly。"),
])
p.add("sec-grammar-fill#5", [  # Designers use water, stones, trees and traditional buildings to mix Chinese culture into nature.
    ("动词不定式·目的状语", "to mix Chinese culture into nature",
     "第 68 空：句中已有谓语 use，mix 不能再作谓语；这里表示“用这些东西的目的”，所以用不定式 to mix 作目的状语。use sth. to do sth. 意为“用某物来做某事”。"),
])
p.add("sec-grammar-fill#6", [  # Many gardens date back hundreds of years, but their beauty is admired today.
    ("被动语态·一般现在时", "is admired",
     "第 69 空：beauty 是被人欣赏的对象，要用被动语态；today 说的是现在，用一般现在时的被动 is/am/are + 过去分词，主语 beauty 是单数，所以用 is admired。"),
])
p.add("sec-grammar-fill#7", [  # Visitors lose themselves in the fascinating scenes and designs.
    ("反身代词·lose oneself in", "lose themselves in",
     "lose oneself in sth. 意为“沉醉于，专心于”，反身代词要与主语一致：主语 Visitors 是复数，所以用 themselves。"),
    ("形容词·-ing 形容词", "the fascinating scenes",
     "fascinating 意为“迷人的”，-ing 形容词描述事物的特点；-ed 形容词描述人的感受，如 fascinated（着迷的）。"),
])
p.add("sec-grammar-fill#8", [  # While they are walking through the gardens, they often feel amazed.
    ("现在进行时", "are walking",
     "第 70 空：while 意为“当……的时候”，强调动作正在进行，从句常用进行时；主句是一般现在时 often feel，主语 they 是复数，所以填 are walking。"),
    ("形容词·-ed 形容词", "feel amazed",
     "feel 是系动词，后接形容词作表语。amazed 描述人的感受（感到惊叹的），amazing 描述事物的特点（令人惊叹的）。"),
])
p.add("sec-grammar-fill#9", [  # Chinese gardens have carried the spirit to many countries over the years.
    ("现在完成时", "have carried",
     "第 71 空：over the years（多年来）是现在完成时的标志，表示从过去持续到现在的动作；主语 Chinese gardens 是复数，所以用 have carried。"),
])
p.add("sec-grammar-fill#10", [  # ... Chinese experts helped build a Chinese-style garden named Ming Xuan ..., and another Chinese garden was created in Paris as well.
    ("冠词·不定冠词", "a Chinese-style garden",
     "第 72 空：garden 是单数可数名词，这里第一次提到，泛指“一座”中式园林，用不定冠词；Chinese 以辅音音素开头，所以用 a。"),
    ("并列句·and", "and another Chinese garden was created in Paris as well",
     "第 73 空：空格前后是两个完整的句子，需要连词连接；后句用 another 和 as well 表示“另外，也”，是并列关系，所以用 and。"),
    ("过去分词·作后置定语", "named Ming Xuan",
     "过去分词 named 放在 garden 后面作定语，相当于 which was named Ming Xuan，意为“名为……的”。"),
])
p.add("sec-grammar-fill#11", [  # Nowadays, Chinese gardens are regarded as symbols of beauty and wisdom.
    ("可数名词与不可数名词·复数", "symbols of beauty and wisdom",
     "第 74 空：symbol 是可数名词，前面没有冠词，主语 Chinese gardens 又是复数，所以用复数 symbols。"),
    ("被动语态·be regarded as", "are regarded as",
     "regard A as B（把 A 看作 B）的被动形式是 A be regarded as B。中国园林是“被看作”象征的，所以用被动。"),
])
p.add("sec-grammar-fill#12", [  # More than 60 Chinese gardens can be found in over 40 countries, which makes it possible for more people to enjoy much greener cities ...
    ("比较级·much 修饰比较级", "much greener",
     "第 75 空：much 修饰比较级，表示“……得多”，所以 green 要变成比较级 greener。much、far、even、a lot 都能修饰比较级，very 不能。"),
    ("it 作形式宾语", "makes it possible for more people to enjoy",
     "make it + 形容词 + for sb. to do sth. 中，it 是形式宾语，真正的宾语是后面的不定式 to enjoy …，possible 是宾语补足语。"),
    ("定语从句·which 指代前句", "which makes it possible",
     "which 引导非限制性定语从句，指代前面整个句子的内容（这么多国家都有中国园林这件事），所以谓语用单数 makes。"),
])

# ---------------- 书面表达 ----------------
p.add("sec-writing#2", [  # Glad to receive your e-mail.
    ("省略句", "Glad to receive your e-mail",
     "书信常用省略句，完整形式是 I'm glad to receive your e-mail。be glad to do sth. 中的不定式说明高兴的原因。"),
])
p.add("sec-writing#3", [  # I'm writing to tell you something about the photos titled "Champions Hand in Hand".
    ("固定句型·I'm writing to …", "I'm writing to tell you",
     "书信常用开头句，用现在进行时表示“我此刻写这封信”，不定式 to tell you … 说明写信的目的。"),
    ("过去分词·作后置定语", 'titled "Champions Hand in Hand"',
     "过去分词短语 titled … 放在名词 photos 后面作定语，相当于 which are titled …，表示被动（照片“被命名为”）。作文里用分词作后置定语，句子更简洁。"),
])
p.add("sec-writing#4", [  # It happened during the girls' 800-meter race at our spring sports meeting.
    ("名词所有格", "the girls' 800-meter race",
     "girls 是以 -s 结尾的复数名词，构成所有格时只加撇号：girls'。"),
    ("构词法·复合形容词", "800-meter",
     "800-meter 是用连字符构成的复合形容词，作定语修饰 race，其中的名词要用单数 meter，不能写成 800-meters。"),
])
p.add("sec-writing#5", [  # No. 152 was leading the race, with No. 245 close behind.
    ("过去进行时", "was leading",
     "过去进行时 was/were + 现在分词，描述过去某一时刻正在进行的动作，适合在记叙中交代当时的场景。"),
    ("with 复合结构", "with No. 245 close behind",
     "with + 名词 + 副词（close behind），作伴随状语，补充说明当时的情况：245 号紧跟在后。用它可以把两句话合成一句，是作文加分句式。"),
])
p.add("sec-writing#6", [  # Unluckily, No. 152 suddenly fell over.
    ("副词·修饰全句", "Unluckily",
     "Unluckily 放在句首，修饰整个句子，表达说话人的看法（不幸的是）。作文中用 Luckily、Unluckily、Surprisingly 等开头，可以让叙述更生动。"),
])
p.add("sec-writing#7", [  # Instead of running past her, No. 245 stopped at once.
    ("动名词·instead of doing", "Instead of running past her",
     "instead of 是介词短语，后接动名词 running，意为“没有……而是……”。run 变 -ing 形式要双写 n。"),
])
p.add("sec-writing#8", [  # She held out her hand and pulled her up.
    ("短语动词·pull up", "pulled her up",
     "pull up 意为“拉起”，是“动词 + 副词”型短语，宾语是代词 her 时要放在中间。"),
])
p.add("sec-writing#9", [  # Supporting each other, they crossed the finishing line side by side.
    ("现在分词·作伴随状语", "Supporting each other",
     "现在分词短语 Supporting each other 作伴随状语，它的逻辑主语就是句子的主语 they，两者是主动关系，所以用 -ing 形式。作文中常用这种句式代替一个并列句。"),
])
p.add("sec-writing#10", [  # Everyone watching cheered for them.
    ("现在分词·作后置定语", "Everyone watching",
     "现在分词 watching 放在 everyone 后面作定语，相当于 who was watching，表示主动和正在进行。"),
])
p.add("sec-writing#12", [  # To me, a true champion is not just the fastest runner, but the one who never leaves others behind.
    ("固定句型·not just … but …", "not just the fastest runner, but the one",
     "not just … but … 相当于 not only … but (also) …，意为“不仅……而且……”，前后连接的成分要对应：the fastest runner 与 the one … 都是名词短语。"),
    ("定语从句·who", "the one who never leaves others behind",
     "who 引导定语从句，修饰指人的先行词 the one，在从句中作主语；先行词是单数，所以谓语用 leaves。"),
])
p.add("sec-writing#13", [  # Winning matters, but kindness and friendship matter more.
    ("动名词·作主语", "Winning matters",
     "动名词 Winning 作主语，谓语用单数 matters；后半句主语 kindness and friendship 是两样东西，谓语用复数 matter。matter 在这里是动词，意为“要紧”。"),
    ("比较级·副词比较级", "matter more",
     "more 是副词 much 的比较级，修饰动词 matter，意为“更重要”，句末省略了 than winning。"),
])
p.add("sec-writing#14", [  # What do you think of the story?
    ("特殊疑问句·What … think of", "What do you think of the story?",
     "What do you think of …? 用来询问对方的看法，相当于 How do you like …?，注意不能说 How do you think of …?"),
])
p.add("sec-writing#15", [  # Looking forward to your reply!
    ("固定句型·look forward to", "Looking forward to your reply",
     "书信结尾常用省略句，完整形式是 I'm looking forward to your reply。look forward to 中的 to 是介词，后接名词或动名词。"),
])

p.save()
