# Planche « Aide visuelle sort par sort » : Avant / Après dans le vrai jeu, l'aide cochée d'office.
# Le chapitre construit (site/chN/index.html) + apres.js (la frise commune et un adaptateur par chapitre) + bar.js (bandeau).
# Usage : python3 build.py c1|c2|c3 [dépôt] [sortie] [--cap]   (--cap : __ev pour filmer, jamais dans la planche livrée)
import sys,pathlib,re
a=[x for x in sys.argv[1:] if not x.startswith('--')];cap='--cap' in sys.argv
ch=a[0];H=pathlib.Path(__file__).resolve().parent;R=pathlib.Path(a[1] if len(a)>1 else H.parents[2])
s=(R/('site/ch'+ch[1]+'/index.html')).read_text(encoding='utf-8')
END={'c1':'LB.loop.add(frame);\n})();','c2':'S.d=DIFFS.normal;S.phase=2;applyLang();LB.loop.add(loop);','c3':'applyLang();LB.loop.add(loop);'}[ch]
assert s.count(END)==1,(END,s.count(END))
add='const PL_CH="'+ch+'";\n'+(H/'apres.js').read_text(encoding='utf-8')+'\n'+(H/'bar.js').read_text(encoding='utf-8')+'\n'+('window.__ev=s=>eval(s);' if cap else '')
s=s.replace(END,add+END)
s=re.sub(r'<title>[^<]*</title>','<title>Planche · Aide visuelle · Chapitre '+'I'*int(ch[1])+'</title>',s,count=1)
o=pathlib.Path(a[2] if len(a)>2 else H.parent/('aide-visuelle-'+ch+'.html'));o.write_text(s,encoding='utf-8');print(o,len(s))
