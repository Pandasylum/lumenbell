# Assemble la planche c4-p1-gameplay.html (autonome) : le gameplay en marche continue de la phase I du Chapitre IV.
# Usage : python3 build.py [chemin du dépôt] [sortie]. Lit le dépôt, ne l'écrit pas (sauf la sortie).
# Décor, Frères, porte = ../src-c4-p1/main.js et decor-c1.js (planche validée), repris tels quels, sans copie ;
# Veilleur = shared/js/20-watcher.js tel quel. Seul gameplay.js est nouveau (marche, sorts, rages, ultime, fin). Rien n'est codé en jeu.
import sys,pathlib
R=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '/home/user/lumenbell')
H=pathlib.Path(__file__).parent;S=H.parent/'src-c4-p1'
rd=lambda p:(R/p).read_text(encoding='utf-8')
shared=''.join(rd('shared/js/'+f) for f in ['00-lb.js','08-lang.js','16-hero.js','19-tisse.js','20-watcher.js','22-da-kit.js'])
m=(S/'main.js').read_text(encoding='utf-8')
a=m.index('/* ---------- scènes ---------- */');b=m.index('/* porte des archives et son mécanisme');c=m.index('/* ---------- lecture ---------- */')
base=(m[:a]+m[b:c]).replace('const END=','let END=')
assert 'let END=' in base
js=f"""(()=>{{'use strict';
{shared}
LB.lang.cur='fr';LB.motion={{reduced:()=>false}};
{base}
{(S/'decor-c1.js').read_text(encoding='utf-8')}
{(H/'gameplay.js').read_text(encoding='utf-8')}
}})();"""
page=(H/'page.html').read_text(encoding='utf-8').replace('/*JS*/',js)
out=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else H.parent/'c4-p1-gameplay.html';out.write_text(page,encoding='utf-8');print(out,len(page))
