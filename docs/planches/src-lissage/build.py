# Planche « personnages d'une seule pièce » (lissage des jointures), un fichier par chapitre : le vrai chapitre construit
# (site/chN/index.html) + patch-cN.py (accroches : l'Après, aucune forme redessinée) + bar-cN.js (bandeau Avant / Après, phases, loupe).
# Usage : python3 build.py c1|c2|c3 [dépôt] [sortie] [--cap]   (--cap : __ev pour capturer, jamais dans la planche livrée)
# Depuis l'intégration au jeu (20 déc.), ces accroches ne s'appliquent plus au site actuel : reconstruire depuis le site du commit 1b6e0c6.
import sys,pathlib,re
a=[x for x in sys.argv[1:] if not x.startswith('--')];cap='--cap' in sys.argv
ch=a[0];n=ch[1]
R=pathlib.Path(a[1] if len(a)>1 else '/home/user/lumenbell');H=pathlib.Path(__file__).resolve().parent
s=(R/('site/ch%s/index.html'%n)).read_text(encoding='utf-8')
def rep(x,y,k=1):
  global s
  assert s.count(x)==k,(x[:80],s.count(x));s=s.replace(x,y)
exec((H/('patch-%s.py'%ch)).read_text(encoding='utf-8'))
END={'1':'LB.loop.add(frame);\n})();\n</script>'}.get(n,'applyLang();LB.loop.add(loop);')
add=(H/'bar.js').read_text(encoding='utf-8')+'\n'+(H/('bar-%s.js'%ch)).read_text(encoding='utf-8')+'\n'+('window.__ev=s=>eval(s);' if cap else '')
rep(END,add+END)
s=re.sub(r'<title>[^<]*</title>','<title>Planche · Personnages d\'une seule pièce · C%s</title>'%n,s,count=1)
o=pathlib.Path(a[2] if len(a)>2 else H.parent/('lissage-%s.html'%ch));o.write_text(s,encoding='utf-8');print(o,len(s))
