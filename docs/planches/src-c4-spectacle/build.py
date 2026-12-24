# build.py [sortie] : planche « le spectacle du chapitre IV », bâtie sur le vrai jeu (site/ch4/index.html) ; rien d'ici ne va dans le jeu avant validation
import sys,pathlib,re
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2]
s=(R/'site/ch4/index.html').read_text(encoding='utf-8')
def rep(x,y,n=1):
    global s
    assert s.count(x)==n,(x[:110],s.count(x));s=s.replace(x,y)
lire=lambda n:(H/n).read_text(encoding='utf-8')
exec(lire('accroches.py'))
i=s.index("const P3=(()=>{\n");s=s[:i]+lire('outils.js')+'\n'+s[i:]
# les derniers contres viennent du fil « Varier les contres finaux des boss » (../src-contres-finaux, repris sans y toucher) : ils se posent par-dessus nos scènes, la fin les suit d'un seul tenant
CF=H.parent/'src-contres-finaux';cf=lambda n:(CF/n).read_text(encoding='utf-8')
A2="const FD2=LB.foudre.make('255,232,170');";rep(A2,cf('outils.js')+cf('contres4.js')+cf('fissures4.js')+A2)
vu=set()
for a,b in eval(cf('accroches4.py'))+eval(cf('accroches5.py')):
    if a not in vu: vu.add(a);rep(a,b)
END='LB.menu.show(false);applyLang();'
plus=''.join(lire(n)+'\n' for n in ['combat.js','phases.js','planche.js'] if (H/n).exists())
if '--nu' in sys.argv: plus=''.join(lire(n)+'\n' for n in ['combat.js','phases.js'] if (H/n).exists())+'PREMIER();window.__ev=x=>eval(x);window.requestAnimationFrame=()=>0;'
import base64
son='' if '--nu' in sys.argv else 'const ZIC={'+','.join('"%s":"%s"'%(n,base64.b64encode((R/('shared/sounds/musique-c4-%s.mp3'%n)).read_bytes()).decode()) for n in ['intro','outro','p3-gb1','p3-gb2','p3-lune','p3-fin','s-p1in','s-p1out','s-p2in','s-p2out','s-p3in'])+'};'
rep(END,END+'\n'+son+'\n'+plus+'\n')
# une seule page : les polices dedans, sinon rien ne suit quand on la publie ou qu'on la joint
s,n=re.subn(r'<link[^>]*fonts\.css[^>]*>',lambda m:'<style>'+(R/'site/fonts.css').read_text(encoding='utf-8')+'</style>',s);assert n==1,n
s=s.replace('<script src="../sons.js"></script>','')
s=re.sub(r'<title>[^<]*</title>','<title>Chapitre IV · Le Grand Blanc et les cinématiques</title><meta name="claude:search" content="Planche avant / après de quatorze scènes animées du chapitre IV d\'un jeu : combat, cinématiques, entrées et fins de phase. On choisit une scène, on compare Avant et Après, on clique dans la barre des gestes, on met en pause ou au ralenti.">',s,count=1)
a=[x for x in sys.argv[1:] if not x.startswith('--')];o=pathlib.Path(a[0]) if a else H.parent/'c4-spectacle.html';o.write_text(s,encoding='utf-8');print(o,len(s))
