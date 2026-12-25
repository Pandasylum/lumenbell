# Planche « le C2 plus spectaculaire » : le C2 construit (site/ch2/index.html), les cinq idées posées par-dessus, et la barre des temps.
# Usage : python3 build.py [sortie]. Rien ici n'entre dans le jeu avant validation.
import sys,pathlib,re
H=pathlib.Path(__file__).parent;R=H.parents[2]
s=(R/'site/ch2/index.html').read_text(encoding='utf-8')
def rep(x,y,n=1):
  global s
  assert s.count(x)==n,(x[:80],s.count(x));s=s.replace(x,y)
def lis(n):return(H/n).read_text(encoding='utf-8')
exec(lis('prises.py'))
JS=['outils.js','ancien.js','rages.js','voix.js','rouille.js','plans.js','scenes.js','page.js']
rep("LB.loop.add(loop);",'\n'.join(lis(n) for n in JS if (H/n).exists()))
s=re.sub(r'<title>.*?</title>','<title>C2 plus spectaculaire</title><meta name="claude:search" content="LumenBell, planche animée avant et après du chapitre II : coups finaux, réveils de rage, nuage de rouille, intro et outro">',s,count=1,flags=re.S)
o=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else H.parent/'c2-spectacle.html');o.write_text(s,encoding='utf-8');print(o,len(s))
