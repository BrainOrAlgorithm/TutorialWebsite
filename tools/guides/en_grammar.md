# 逐句语法点（grammar notes）— spec

The site shows every English passage of each paper sentence by sentence (逐句翻译: English, Chinese, 生词).
We are adding, under a sentence, the **key grammar points** a 初中 student should learn from it.
The user's requirement: the grammar points must be **accurate**, clearly explained, and useful;
a wrong label is far worse than no label.

## What you produce

One Python file per paper, `work/grammar/<paperId>.py` (complete sample: `tools/grammar/sample.py`):

```python
from gl import Paper
p = Paper("jn-9-zhongkao-2026")
p.add("sec-read-b#1", [
    ("定语从句·where", "where my son studied",
     "非限制性定语从句，修饰先行词 Wilson Primary School。先行词表示地点，从句中缺地点状语（在那所学校上学），所以用关系副词 where；前面有逗号，是对学校的补充说明。"),
])
p.save()      # fills in the exact sentence, writes work/grammar/<paperId>.json and runs validate.js
```

Run it from the repo root: `PYTHONPATH=tools/grammar python3 work/grammar/<paperId>.py`.
Fix every ERROR the validator prints; read every WARN. When it is clean, run `node tools/grammar/merge.js <paperId>`
(writes the notes into the paper file). Do not commit or push.

`node tools/grammar/dump.js <paperId>` lists the sentences: `sec-id#i | English | 中文`. `⟦52:nothing⟧` marks a blank
of the paper filled with its answer (blank 52, answer "nothing"); in the stored sentence it is just `nothing`.

## Each point: (g, part, note)

- **g** — the grammar point name. The part before `·` must be one of the names in `tools/grammar/terms.js`
  (standard 初中 terms). After `·` add a short sub-label (≤ 20 characters) when it helps:
  `定语从句·where`, `动词不定式·目的状语`, `被动语态·一般过去时`, `固定句型·so…that`, `动名词·作主语`.
- **part** — the exact words of the sentence that carry the point (copy them; case and punctuation must match).
  Keep it to the clause/phrase in question. For a split structure, join the pieces with `…` in order:
  `so excited … that`, `not only … but also`.
- **note** — Chinese, 1–3 short sentences (about 30–120 characters):
  1. what the structure is **in this sentence** (what it modifies / what role it plays);
  2. the rule — **why** this form is used here;
  3. optionally a common mistake or an exam tip.
  Do not just repeat the name; do not translate the sentence again; do not explain word meanings
  (生词 already does that). Plain text: no `$`, no HTML. You may use quotes “” and the English words.
- At most **3 points** per sentence, most important first.

## Which sentences get points

Only sentences with something worth teaching. Do not label for the sake of labelling.

- **Do tag**: clauses (宾语/定语/状语/主语/表语/同位语从句), non-finite verbs (不定式/动名词/分词 and
  their function), passive voice, 完成时/进行时/将来时 where the tense choice matters, comparison
  (比较级/最高级/原级比较, “否定词 + 比较级”), it 作形式主语/宾语, 强调句, 倒装, 感叹句, 反意疑问句,
  There be, 复合宾语 (make/let/keep/find + 宾语 + 补语), 使役/感官动词, with 复合结构, 同位语,
  useful 固定句型 (too…to, so…that, It takes sb. … to do, spend … (in) doing, used to do, be used to doing,
  had better do, would rather, be busy doing, as soon as, not … until, the + 比较级, the + 比较级 …).
- **Grade**: look at the paper's grade (dump.js header). For 七年级 papers basic points are worth tagging
  (一般现在时第三人称单数, 现在进行时, There be, can/must, 祈使句, 名词所有格, 一般过去时 irregular verbs),
  because that is what 七年级 students are learning. For 九年级 papers skip trivial ones (a plain 一般现在时
  sentence, a plain 主谓宾 sentence).
- **Filled blanks**: in 语法填空 / 阅读填空 / 短文填空 sections (fill-in with a word form), every blank whose
  answer is decided by grammar MUST get a point that explains it, and the note starts with “第 N 空：”
  (e.g. 第 69 空：beauty 是被欣赏的对象……). In 完形填空, tag a blank only when grammar (not meaning)
  decides the answer. Other important points in the same sentence may follow.
- **Model essays (sec-writing / 书面表达)**: tag the structures students should imitate (从句, 非谓语,
  with 复合结构, It is … that/to …, not only … but also, 感叹句, 书信常用句型). This is very valuable.
- **Skip**: headings, labels and lists (“Time: …”, “Place: …”, “1st Prize: …”), greetings (“Dear Dennis,”),
  fragments, sentences with nothing beyond basic grammar for the grade.

Typical coverage: 九年级 50–70 % of sentences, 七年级 60–80 %. Quality over quantity.

## Accuracy — check every point against these traps

- that / which / who / what / when / where / if / whether: decide the clause type by its role.
  - 宾语从句: the clause is the object of a verb/prep (I think that…, I wonder if…, tell me where…).
  - 定语从句: it modifies a noun before it and the relative word plays a role inside the clause
    (the book that I bought — that = 宾语; the place where … — where = 地点状语).
  - 同位语从句: it explains the content of an abstract noun (the idea that …, the news that …); that plays no role.
  - 状语从句: when/if/because/although/so that/until/as soon as/than … modify the main clause.
  - if = 是否 → 宾语从句; if = 如果 → 条件状语从句 (主将从现).
  - 宾语从句 uses 陈述语序 (where he lives, not where does he live).
- -ing: 动名词 (主语/宾语/表语/介词宾语, noun-like) vs 现在分词 (进行时, 定语, 状语, 宾补).
  enjoy/finish/mind/keep/practise/be busy + doing → 动名词.
- -ed: 被动语态 (be + done) vs 过去分词作定语/表语 vs 形容词 (interested/excited/surprised = feelings, 系表结构).
  “be known for / be made of / be covered with” are passive-form set phrases — call them 被动语态 only if
  explaining the passive form helps; otherwise 固定句型 or skip.
- to do: say the function — 主语/宾语/宾补/定语/表语/目的状语/结果状语, or after it/形式主语.
  want/decide/plan/hope/try to do = 宾语; ask/tell sb. to do = 宾补; something to eat = 后置定语.
- Tenses: name the tense that is actually there (had done = 过去完成时; have/has done = 现在完成时;
  was doing = 过去进行时; will/be going to = 一般将来时; would do in a past context = 过去将来时).
- Comparison: “nothing is better than …”, “no other …” express the 最高级 meaning with a 比较级.
- 主谓一致: only when the verb form is a real point (each/every …, neither … nor …, the number of …).
- Never invent: if you are not sure of the analysis, leave the point out.
- The point must agree with the paper's Chinese translation of the sentence.

After writing a paper, **re-read every point once more against its sentence** (the clause type, the function
of the non-finite verb, the tense name, the part text) before running merge.js.

## Examples (2026 中考英语, jn-9-zhongkao-2026)

```python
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
p.add("sec-cloze#1", [  # When I was a child, being alone never made me afraid.
    ("动名词·作主语", "being alone",
     "动名词短语 being alone 作句子的主语，表示“独自一人这件事”。动名词作主语时，谓语动词用单数。"),
    ("复合宾语·make sb. + adj.", "made me afraid",
     "make + 宾语 + 形容词，形容词作宾语补足语，说明宾语的状态，意思是“使某人……”。这里要用形容词 afraid，不能用副词。"),
])
p.add("sec-cloze#5", [  # At that time, ⟦52:nothing⟧ was better than spending time alone.
    ("比较级·否定词表最高级", "nothing was better than spending time alone",
     "第 52 空：“nothing + 比较级 + than …”字面是“没有什么比……更好”，实际表达最高级：独处是最美好的。than 在这里是介词，后面接动名词 spending。"),
])
p.add("sec-cloze#8", [  # Everyone around me seemed busy making friends and building connections, ⟦55:so⟧ I began to wonder if every moment should be spent with others.
    ("固定句型·be busy doing", "busy making friends and building connections",
     "be busy (in) doing sth. 表示“忙于做某事”，busy 后接动名词，不接不定式。这里 seemed 是系动词，seemed busy 相当于 were busy。"),
    ("宾语从句·if", "if every moment should be spent with others",
     "if 引导宾语从句，作 wonder 的宾语，意思是“是否”，从句用陈述语序。从句里的 should be spent 是含情态动词的被动语态（should + be + 过去分词）。"),
])
p.add("sec-grammar-fill#5", [  # Designers use water, stones, trees and traditional buildings ⟦68:to mix⟧ Chinese culture into nature.
    ("动词不定式·目的状语", "to mix Chinese culture into nature",
     "第 68 空：句中已有谓语 use，mix 不能再作谓语；这里表示“用这些东西的目的”，所以用不定式 to mix 作目的状语。use sth. to do sth. 意为“用某物来做某事”。"),
])
p.add("sec-grammar-fill#6", [  # Many gardens date back hundreds of years, but their beauty ⟦69:is admired⟧ today.
    ("被动语态·一般现在时", "is admired",
     "第 69 空：beauty 是被人欣赏的对象，要用被动语态；today 说的是现在，用一般现在时的被动 is/am/are + 过去分词，主语 beauty 是单数，所以用 is admired。"),
])
p.add("sec-writing#3", [  # I'm writing to tell you something about the photos titled "Champions Hand in Hand".
    ("固定句型·I'm writing to …", "I'm writing to tell you",
     "书信常用开头句，用现在进行时表示“我此刻写这封信”，不定式 to tell you … 说明写信的目的。"),
    ("过去分词·作后置定语", 'titled "Champions Hand in Hand"',
     "过去分词短语 titled … 放在名词 photos 后面作定语，相当于 which are titled …，表示被动（照片“被命名为”）。作文里用分词作后置定语，句子更简洁。"),
])
p.add("sec-writing#5", [  # No. 152 was leading the race, with No. 245 close behind.
    ("过去进行时", "was leading",
     "过去进行时 was/were + 现在分词，描述过去某一时刻正在进行的动作，适合在记叙中交代当时的场景。"),
    ("with 复合结构", "with No. 245 close behind",
     "with + 名词 + 副词（close behind），作伴随状语，补充说明当时的情况：245 号紧跟在后。用它可以把两句话合成一句，是作文加分句式。"),
])
```

Sentences from the same paper that get **no** points: `sec-read-a#1` (“Time: …” label),
`sec-read-b#5` (“Even so, a mother's imagination still ran wild in seconds.” — nothing beyond basic grammar),
`sec-read-b#8` (“I held my breath and waited for the worst.”), `sec-writing#0` (“Dear Dennis,”).
