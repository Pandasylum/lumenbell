# Planche « décors vivants du C3 » : le vrai Chapitre III construit (site/ch3/index.html = Avant) + decor.js (Après) + bar.js (bandeau).
# Usage : python3 build.py [dépôt] [sortie] [--cap]   (--cap : __ev pour capturer, jamais dans la planche livrée)
import sys,pathlib,re
a=[x for x in sys.argv[1:] if not x.startswith('--')];cap='--cap' in sys.argv
R=pathlib.Path(a[0] if a else '/home/user/lumenbell');H=pathlib.Path(__file__).resolve().parent
s=(R/'site/ch3/index.html').read_text(encoding='utf-8')
def rep(x,y,n=1):
  global s
  assert s.count(x)==n,(x[:80],s.count(x));s=s.replace(x,y)
exec((H/'patch.py').read_text(encoding='utf-8'))
END='applyLang();LB.loop.add(loop);'
add=(H/'decor.js').read_text(encoding='utf-8')+'\n'+(H/'bar.js').read_text(encoding='utf-8')+'\n'+('window.__ev=s=>eval(s);' if cap else '')
rep(END,add+END)
s=re.sub(r'<title>[^<]*</title>','<title>Planche · Décors vivants du C3</title>',s,count=1)
o=pathlib.Path(a[1] if len(a)>1 else H.parent/'c3-decors-vivants.html');o.write_text(s,encoding='utf-8');print(o,len(s))
