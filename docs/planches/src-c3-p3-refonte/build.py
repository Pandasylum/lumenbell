import sys,pathlib
a=[x for x in sys.argv[1:] if not x.startswith('--')];cap='--cap' in sys.argv
R=pathlib.Path(a[0]);H=pathlib.Path(__file__).resolve().parent
s=(R/'site/ch3/index.html').read_text(encoding='utf-8')
def rep(x,y,n=1):
  global s
  assert s.count(x)==n,(x[:90],s.count(x));s=s.replace(x,y)
if (H/'patch.py').exists(): exec((H/'patch.py').read_text(encoding='utf-8'))
END='applyLang();LB.loop.add(loop);'
add=(H/'decor2.js').read_text(encoding='utf-8')+'\n'
if (H/'bar.js').exists(): add+=(H/'bar.js').read_text(encoding='utf-8')+'\n'
if cap: add+='window.__ev=s=>eval(s);'
rep(END,add+END)
import re
s=re.sub(r'<title>[^<]*</title>','<title>Planche · La souche et le cerf</title>',s,1)
o=pathlib.Path(a[1]);o.write_text(s,encoding='utf-8');print(o,len(s))
