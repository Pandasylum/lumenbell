# Planche « HUD de combat, lot 9 » : barres de vie, compteur, repères de rage. Avant / Après dans le vrai jeu.
# Le chapitre construit (site/chN/index.html) + apres.js (l'Après, écrit comme il le serait dans shared/) + bar.js (bandeau).
# Usage : python3 build.py c1|c2|c3 [dépôt] [sortie] [--cap]   (--cap : __ev pour filmer, jamais dans la planche livrée)
import sys,pathlib,re
a=[x for x in sys.argv[1:] if not x.startswith('--')];cap='--cap' in sys.argv
ch=a[0];R=pathlib.Path(a[1] if len(a)>1 else '/home/user/lumenbell');H=pathlib.Path(__file__).resolve().parent
s=(R/('site/ch'+ch[1]+'/index.html')).read_text(encoding='utf-8')
END={'c1':'LB.loop.add(frame);\n})();','c2':'S.d=DIFFS.normal;S.phase=2;applyLang();LB.loop.add(loop);','c3':'applyLang();LB.loop.add(loop);'}[ch]
assert s.count(END)==1,(END,s.count(END))
add='const PL_CH="'+ch+'";\n'+(H/'apres.js').read_text(encoding='utf-8')+'\n'+(H/'bar.js').read_text(encoding='utf-8')+'\n'+('window.__ev=s=>eval(s);' if cap else '')
s=s.replace(END,add+END)
s=re.sub(r'<title>[^<]*</title>','<title>Planche · HUD de combat · Chapitre '+'I'*int(ch[1])+'</title>',s,count=1)
o=pathlib.Path(a[2] if len(a)>2 else H.parent/('hud-vfx-'+ch+'.html'));o.write_text(s,encoding='utf-8');print(o,len(s))
