# build.py racine sortie : planche « intro et outro du chapitre IV », bâtie sur le vrai jeu (site/ch4/index.html) ; rien d'ici ne va dans le jeu avant validation
import sys,pathlib,re
R=pathlib.Path(sys.argv[1]);H=pathlib.Path(__file__).resolve().parent
s=(R/'site/ch4/index.html').read_text(encoding='utf-8')
def rep(x,y,n=1):
    global s
    assert s.count(x)==n,(x[:90],s.count(x));s=s.replace(x,y)
lire=lambda n:(H/n).read_text(encoding='utf-8')
exec(lire('accroches.py'))
END='LB.menu.show(false);applyLang();'
rep(END,END+'\n'+(lire('planche.js') if (H/'planche.js').exists() else 'window.__ev=x=>eval(x);')+'\n')
s=re.sub(r'<title>[^<]*</title>','<title>Chapitre IV · Intro et outro</title>',s,count=1)
o=pathlib.Path(sys.argv[2]);o.write_text(s,encoding='utf-8');print(o,len(s))
