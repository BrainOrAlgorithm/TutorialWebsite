cd /tmp/claude-0/s/505180673132/scratchpad/site/w5
for f in "$@"; do
python3 -I -c "
import zipfile,sys
from xml.dom import minidom
z=zipfile.ZipFile(sys.argv[1]);bad=z.testzip();n=[x for x in z.namelist() if x.endswith('.xml') or x.endswith('.rels')]
[minidom.parseString(z.read(x)) for x in n];d=z.read('word/document.xml').decode();print('zip',bad,'xml ok',len(n),'pics',d.count('<w:drawing>'),'formulas',d.count('<m:oMath>'),'missing',d.count('配图没有加载'))" "$f.docx"
timeout 80 soffice --headless --convert-to pdf "$f.docx" >/dev/null 2>&1
pdftoppm -r 70 -png "$f.pdf" "$f"; echo "$f $(pdfinfo "$f.pdf" | grep Pages)"
done
