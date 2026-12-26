# Assemble la planche c4-p3.html (autonome) : P3 du C4, le Scribe de givre puis le Grand Blanc.
# Usage : python3 build.py [chemin du dépôt] [sortie]  (défaut /home/user/lumenbell). Lit le dépôt, ne l'écrit pas.
# Veilleur = shared/js/20-watcher.js tel quel (échelle 1, comme au C1). Kit = shared/js/22-da-kit.js.
# decor.js : archives et vide (méthode des décors du C1) ; boss.js : plume, Scribe, Grand Blanc ; main.js : plans et lecture.
import sys,pathlib
R=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '/home/user/lumenbell')
H=pathlib.Path(__file__).parent
rd=lambda p:(R/p).read_text(encoding='utf-8')
shared=''.join(rd('shared/js/'+f) for f in ['00-lb.js','08-lang.js','16-hero.js','19-tisse.js','20-watcher.js','22-da-kit.js'])
own=''.join((H/f).read_text(encoding='utf-8')+'\n' for f in ['decor.js','boss.js','main.js'])
js=f"""(()=>{{'use strict';
{shared}
LB.lang.cur='fr';LB.motion={{reduced:()=>false}};LB.DA_T.max=40;
{own}
}})();"""
fonts=''
try: fonts=rd('build/fonts.css')
except Exception: pass
page=(H/'page.html').read_text(encoding='utf-8').replace('/*FONTS*/',fonts).replace('/*JS*/',js)
out=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else H.parent/'c4-p3.html'
out.write_text(page,encoding='utf-8');print(out,len(page))
