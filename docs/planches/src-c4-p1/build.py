# Assemble la planche c4-p1.html (autonome) : la phase I du Chapitre IV (les Frères de givre, sur la terrasse).
# Usage : python3 build.py [chemin du dépôt]  (défaut /home/user/lumenbell). Lit le dépôt, ne l'écrit pas.
# Veilleur = shared/js/20-watcher.js tel quel (échelle 1 du C1, x 250, pieds y 410 = DECK du C1). Décor, Frères, sorts = main.js (planche seule, rien n'est codé en jeu).
import sys,pathlib
R=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '/home/user/lumenbell')
H=pathlib.Path(__file__).parent
rd=lambda p:(R/p).read_text(encoding='utf-8')
shared=''.join(rd('shared/js/'+f) for f in ['00-lb.js','08-lang.js','16-hero.js','19-tisse.js','20-watcher.js','22-da-kit.js'])
js=f"""(()=>{{'use strict';
{shared}
LB.lang.cur='fr';LB.motion={{reduced:()=>false}};
{(H/'main.js').read_text(encoding='utf-8')}
{(H/'decor-c1.js').read_text(encoding='utf-8')}
}})();"""
page=(H/'page.html').read_text(encoding='utf-8').replace('/*JS*/',js)
out=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else H.parent/'c4-p1.html';out.write_text(page,encoding='utf-8');print(out,len(page))
