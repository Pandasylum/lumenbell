# build.py racine sortie [phase] : la planche « défaites des phases I et II », bâtie sur le vrai jeu ; rien de ce dossier ne va dans le jeu avant validation
import sys,pathlib,re
R=pathlib.Path(sys.argv[1]);H=pathlib.Path(__file__).resolve().parent
s=(R/'site/ch3/index.html').read_text(encoding='utf-8')
def rep(x,y,n=1):
    global s
    assert s.count(x)==n,(x[:90],s.count(x));s=s.replace(x,y)
lire=lambda n:(H/n).read_text(encoding='utf-8') if (H/n).exists() else ''
exec(lire('accroches.py'))
rep('applyLang();LB.loop.add(loop);','applyLang();\n'+lire('planche.js')+'\n')
s=re.sub(r'<title>[^<]*</title>',"<title>Chapitre III · Les défaites des phases I et II</title>",s,count=1)
o=pathlib.Path(sys.argv[2]);o.write_text(s,encoding='utf-8');print(o,len(s))
