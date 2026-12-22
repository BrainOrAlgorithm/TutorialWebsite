T='/home/user/tutorialwebsite/tools/tts/gen_audio.py'
s=open(T).read()
for a,b in [
('''lambda m: m.group(1) + " " + (n2w(ROMAN[m.group(2)]) if m.group(2) in ROMAN else m.group(2)), s)   # Shenzhou XXI
''','''lambda m: m.group(1) + " " + (n2w(ROMAN[m.group(2)]) if m.group(2) in ROMAN else m.group(2)), s)   # Shenzhou XXI
    s = re.sub(r"\\b(Hall|Apprentice|Oracle) (I{1,3}|IV)(?=\\s*[:.,])", lambda m: m.group(1) + " " + n2w(["I", "II", "III", "IV"].index(m.group(2)) + 1), s)   # Hall IV: hall four
    s = re.sub(r"(?<=[A-Za-z0-9]) (?=(?:Writer|Location|Class|Grade|Birthday|Dad): )", ". ", s)      # "Clay Art Location: ...", "PETER PAN Writer: ...": a pause between the two
    s = re.sub(r"^(" + "|".join(HEADINGS) + r") (?=[A-Z])", r"\\1. ", s)
'''),
('''SPECIAL_S = {   #''','''HEADINGS = ["Welcome to China's Art Museum", "Flying kites", "Enjoying flowers", "Healthy school lunch", "A big farm", "No littering", "Say no to drawing",
            "Just look with your eyes", "No fire in forests", "Be a nice person"]     # headings that stand in one line with the first sentence of the paragraph
SPECIAL_S = {   #'''),
]:
    assert s.count(a)==1,a[:60]; s=s.replace(a,b)
open(T,'w').write(s)
