# Planche « boss du C3 » (lot 8 VFX) : le vrai Chapitre III construit (site/ch3/index.html) + sorts de décor du C3 déjà proposés
# (src-sorts-decor, pris tels quels, jamais redessinés ici) + boss.js (Après) + bar.js (bandeau et comparateur).
# Usage : python3 build.py [dépôt] [sortie] [--cap]   (--cap : __ev pour capturer, jamais dans la planche livrée)
import sys,pathlib,subprocess,tempfile
a=[x for x in sys.argv[1:] if not x.startswith('--')];cap='--cap' in sys.argv
R=pathlib.Path(a[0] if a else '/home/user/lumenbell');H=pathlib.Path(__file__).resolve().parent
SD=H.parent/'src-sorts-decor'
if not SD.exists():SD=pathlib.Path('/mnt/project-files/planches/src-sorts-decor')
tmp=pathlib.Path(tempfile.mkdtemp())
subprocess.run([sys.executable,str(SD/'build.py'),str(R),str(tmp),'--c3'],check=True,stdout=subprocess.DEVNULL)
s=(tmp/'sorts-decor-c3.html').read_text(encoding='utf-8')
def rep(x,y,n=1):
  global s
  assert s.count(x)==n,(x[:70],s.count(x));s=s.replace(x,y)
exec((H/'patch.py').read_text(encoding='utf-8'))
END='applyLang();LB.loop.add(loop);'
add=(H/'boss.js').read_text(encoding='utf-8')+'\n'+(H/'bar.js').read_text(encoding='utf-8')+'\n'+('window.__ev=s=>eval(s);' if cap else '')
rep(END,add+END)
s=s.replace('<title>Planche · Sorts de décor C3 · ','<title>Planche · Boss C3 · ',1)
o=pathlib.Path(a[1] if len(a)>1 else H.parent/'c3-boss-finition.html');o.write_text(s,encoding='utf-8');print(o,len(s))
