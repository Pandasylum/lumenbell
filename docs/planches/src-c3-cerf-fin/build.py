# build.py racine sortie : la planche « fin du Cerf », bâtie sur le vrai jeu (site/ch3/index.html) ; rien de ce dossier ne va dans le jeu avant validation
import sys,pathlib,re
R=pathlib.Path(sys.argv[1]);H=pathlib.Path(__file__).resolve().parent
s=(R/'site/ch3/index.html').read_text(encoding='utf-8')
def rep(x,y,n=1):
    global s
    assert s.count(x)==n,(x[:90],s.count(x));s=s.replace(x,y)
lire=lambda n:(H/n).read_text(encoding='utf-8') if (H/n).exists() else ''
exec(lire('accroches.py'))
END='applyLang();LB.loop.add(loop);'
rep(END,'applyLang();\n'+lire('planche.js')+'\n')
s=re.sub(r'<title>[^<]*</title>',"<title>Chapitre III · La fin du Cerf</title>",s,count=1)
o=pathlib.Path(sys.argv[2]);o.write_text(s,encoding='utf-8');print(o,len(s))
