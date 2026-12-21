import sys,glob
from PIL import Image,ImageDraw
# sheet.py out cols scale crop|- files...
out,cols,sc,crop=sys.argv[1],int(sys.argv[2]),float(sys.argv[3]),sys.argv[4];fs=sys.argv[5:]
im=[]
for f in fs:
    i=Image.open(f).convert('RGB')
    if crop!='-':
        k=i.width/960;x,y,w,h=[float(v)*k for v in crop.split(',')];i=i.crop((int(x),int(y),int(x+w),int(y+h)))
    i=i.resize((int(i.width*sc),int(i.height*sc)));im.append(i)
w,h=im[0].size;r=-(-len(im)//cols);S=Image.new('RGB',(w*cols,h*r))
for n,i in enumerate(im):S.paste(i,(n%cols*w,n//cols*h))
S.save(out,quality=90);print(S.size)
