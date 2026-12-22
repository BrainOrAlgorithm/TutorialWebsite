import json,re,glob
S=json.load(open('all/alls.items.json'))['items'];seen=set()
for i in S:
    t=i['text']
    for m in re.finditer(r"(?<![.!?:,;\"'”’(—-]) (The|A|An|It|He|She|They|We|You|There|This|That|These|Those|When|What|How|Why|Who|If|In|On|At|For|But|And|So|As|To|Do|Don't|Many|Some|Most|My|Our|Your|His|Her|Their|Its|One|Camping|First|Then|Now|After|Before|While|Because|With|By|From|Try|Take|Make|Keep|Use|Go|Get|Let|Learn|Read|Be|Is|Are|Can|Never|Always|Not|Every|Each|All|Here|Where|Although|Though|However|Once|Since|Even|Just) (?=[a-z])",t):
        w=t[max(0,m.start()-40):m.end()+30]
        if i['key'] not in seen: seen.add(i['key']);print(i['key'],'|',w)
