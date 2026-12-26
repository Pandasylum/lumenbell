# Assemble la planche c4-cines.html (autonome) : intro et outro du Chapitre IV (Frostbound), à valider avant tout code.
# Usage : python3 build.py [chemin du dépôt] [sortie]  (défaut /home/user/lumenbell). Lit le dépôt, ne l'écrit pas.
# Réutilise sans copie : shared/js (Veilleur, kit DA, LB.title, LB.nextCard de 24-cine.js), les planches validées
# src-c4-p1 (terrasse, Frères, ciel, cimes) et src-c4-p3 (archives, Scribe, pupitre), chacune dans sa portée.
# Seul cines.js est neuf : les dix plans.
import sys,pathlib,re
R=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '/home/user/lumenbell')
H=pathlib.Path(__file__).parent
P=R/'docs/planches'
rd=lambda p:(R/p).read_text(encoding='utf-8')
shared=''.join(rd('shared/js/'+f) for f in ['00-lb.js','08-lang.js','16-hero.js','19-tisse.js','20-watcher.js','22-da-kit.js','24-cine.js'])
# P1 : main.js sans sa lecture (DOM), puis decor-c1.js ; son canvas devient un canvas hors page
p1=(P/'src-c4-p1/main.js').read_text(encoding='utf-8')
p1=p1[:p1.index('let cur=0,lt=0')].replace("document.getElementById('cv')","document.createElement('canvas')")
p1+=(P/'src-c4-p1/decor-c1.js').read_text(encoding='utf-8')
p1+="\nbuild();SHOW_HUD=false;\nreturn{decor,drawBros,drawBro,BROS,POSE,hero,mist,snow,moonClouds,L,C,VX,VY,BY,DECK_T,broLantern,tourP1};"
# P3 : décor, boss, et les plans (sans la lecture)
p3m=(P/'src-c4-p3/main.js').read_text(encoding='utf-8')
p3m=p3m[:p3m.index('/* ======================= lecture')]
p3=''.join((P/('src-c4-p3/'+f)).read_text(encoding='utf-8')+'\n' for f in ['decor.js','boss.js'])+p3m
p3+="\nreturn{vane,roomBack,roomFront,pupitre,scribe,breath,hero,ARCH,FRONT,VX,HY,GY,snow,leaf,PAPER,INK,COLD,WARM};"
own=(H/'cines.js').read_text(encoding='utf-8')
js=f"""(()=>{{'use strict';
{shared}
LB.lang.cur='fr';LB.motion={{reduced:()=>false}};LB.DA_T.max=60;
const P1=(()=>{{
{p1}
}})();
const P3=(()=>{{
{p3}
}})();
{own}
}})();"""
fonts=''
try: fonts=rd('build/fonts.css')
except Exception: pass
page=(H/'page.html').read_text(encoding='utf-8').replace('/*FONTS*/',fonts).replace('/*JS*/',js)
out=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else P/'c4-cines.html'
out.write_text(page,encoding='utf-8');print(out,len(page))
