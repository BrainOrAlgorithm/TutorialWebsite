import sys
from PIL import Image
D='/tmp/claude-0/s/505180673132/scratchpad/keys/'
i=Image.open(D+sys.argv[1]); i.crop((0,0,i.size[0],int(sys.argv[3]))).save(D+sys.argv[2])
