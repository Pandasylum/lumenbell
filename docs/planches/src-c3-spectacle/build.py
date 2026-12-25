# build.py racine sortie [--essai] : la planche « C3 plus spectaculaire », bâtie sur le vrai jeu ; rien de ce dossier ne va dans le jeu avant validation
import sys,pathlib,re
a=[x for x in sys.argv[1:] if not x.startswith('--')];R=pathlib.Path(a[0]);H=pathlib.Path(__file__).resolve().parent
s=(R/'site/ch3/index.html').read_text(encoding='utf-8')
def rep(x,y,n=1):
    global s
    assert s.count(x)==n,(x[:90],s.count(x));s=s.replace(x,y)
lire=lambda n:(H/n).read_text(encoding='utf-8') if (H/n).exists() else ''
if (H/'accroches.py').exists():exec(lire('accroches.py'))
rep('applyLang();LB.loop.add(loop);','applyLang();\n'+lire('scenes.js')+''.join(lire(n) for n in ['outils.js','s1-naissance.js','s2-egares.js','s3-cerf.js','s4-chef.js','s5-films.js','s6-foret.js','s7-difficile.js','fin.js'])+('window.__at=at;window.__ev=s=>eval(s);' if '--essai' in sys.argv else '')+'\n')
s=re.sub(r'<title>[^<]*</title>',"<title>Chapitre III · Le spectacle</title>",s,count=1)
o=pathlib.Path(a[1]);o.write_text(s,encoding='utf-8');print(o,len(s))
