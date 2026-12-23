# build.py racine sortie : planche « ce qui tourne autour du Veilleur », bâtie sur le vrai jeu (site/ch4/index.html) ; rien d'ici ne va dans le jeu avant validation
import sys,pathlib,re
R=pathlib.Path(sys.argv[1]);H=pathlib.Path(__file__).resolve().parent;PL=sys.argv[3] if len(sys.argv)>3 else 'planche.js'
s=(R/'site/ch4/index.html').read_text(encoding='utf-8')
def rep(x,y,n=1):
    global s
    assert s.count(x)==n,(x[:90],s.count(x));s=s.replace(x,y)
def lire(n):
    p=H/n
    return (p if p.exists() else H.parent/'src-c4-sorts'/n).read_text(encoding='utf-8')
exec(lire('accroches.py'))
END='LB.menu.show(false);applyLang();'
rep(END,END+'\n'+'{'+lire('scenes.js')+lire(PL)+'}'+'\n')
s=re.sub(r'<title>[^<]*</title>','<title>Chapitre IV · Ce qui tourne autour du Veilleur</title>',s,count=1)
o=pathlib.Path(sys.argv[2]);o.write_text(s,encoding='utf-8');print(o,len(s))
