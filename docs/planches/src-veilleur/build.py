# Planche lot 4 (Veilleur, passage d'une pose à l'autre) : le vrai Chapitre I construit (site/ch1/index.html, Veilleur actuel = Avant)
# + shared/js/20-watcher.js de la branche (Après) + bar.js. Usage : python3 build.py [dépôt] [sortie]
import sys,pathlib
R=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '/home/user/lumenbell');H=pathlib.Path(__file__).parent
s=(R/'site/ch1/index.html').read_text(encoding='utf-8')
w=(R/'shared/js/20-watcher.js').read_text(encoding='utf-8')
# LB vit dans l'IIFE du chapitre : la proposition est glissée dedans, juste avant le départ de la boucle
add='window.__wAvant=LB.drawWatcher;window.__LB=LB;\n(function(){\n'+w+'\n})();\n'+(H/'bar.js').read_text(encoding='utf-8')+'\n'
A='LB.loop.add(frame);\n})();\n</script>'
assert s.count(A)==1,s.count(A)
s=s.replace(A,add+A)
s=s.replace('<title>','<title>Planche · Veilleur · ',1)
o=pathlib.Path(sys.argv[2] if len(sys.argv)>2 else H.parent/'veilleur-vfx.html');o.write_text(s,encoding='utf-8');print(o,len(s))
