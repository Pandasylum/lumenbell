# essai.py racine sortie : la page nue pour filmer
import sys,pathlib
R=pathlib.Path(sys.argv[1]);H=pathlib.Path(__file__).resolve().parent
s=(R/'site/ch3/index.html').read_text(encoding='utf-8')
def rep(x,y,n=1):
    global s
    assert s.count(x)==n,(x[:90],s.count(x));s=s.replace(x,y)
lire=lambda n:(H/n).read_text(encoding='utf-8') if (H/n).exists() else ''
exec(lire('accroches.py'))
e=pathlib.Path('/tmp/w/entree.html').read_text();a=e.index('\n{const T0=60;try{LB.feats');b=e.index('phase(1)}',a)+9
rep('applyLang();LB.loop.add(loop);','applyLang();'+e[a:b]);pathlib.Path(sys.argv[2]).write_text(s)
