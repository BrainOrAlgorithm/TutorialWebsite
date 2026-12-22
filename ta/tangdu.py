p='/home/user/tw-site/papers/jn-9-eng-a-tianqiao-fin-2026.js'
s=open(p,encoding='utf-8').read()
assert s.count('汤渡陶业公司')==1
s=s.replace('汤渡陶业公司','汤渡陶业生产合作社')
a='''              "zh": "陶器；陶艺"
            }
          ],
          "grammar": [
            {
              "g": "复合宾语·help sb. (to) do",
              "part": "helped the government set up"'''
assert s.count(a)==1
s=s.replace(a,a.replace('''陶艺"
            }
''','''陶艺"
            },
            {
              "w": "Co.",
              "pos": "abbr.",
              "zh": "公司（这里指合作社）"
            }
'''))
open(p,'w',encoding='utf-8').write(s)
