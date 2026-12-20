# Planche C1 P3 Difficile (v5) : bombe de braise lancée à la main au lieu de la boule de feu. Le vrai Chapitre I construit (site/ch1/index.html = Avant) + bombe.js (Après) + bar.js.
# Usage : python3 build.py [dépôt] [sortie] [--cap]
import sys,pathlib
a=[x for x in sys.argv[1:] if not x.startswith('--')];cap='--cap' in sys.argv
R=pathlib.Path(a[0] if a else '/home/user/lumenbell');H=pathlib.Path(__file__).parent
s=(R/'site/ch1/index.html').read_text(encoding='utf-8')
def rep(x,y):
  global s
  assert s.count(x)==1,(x,s.count(x));s=s.replace(x,y)
# Après : la bombe suit pierres, grêle, ondes et souffle ; son écart vient de BOMBE (bombe.js) ; Avant : le jeu tel quel
rep("FEU.p3.includes(kind)&&!R.feu","(window.__bm&&window.__bm.on?BOMBE.apres[kind]!=null:FEU.p3.includes(kind))&&!R.feu")
rep("hits.push({k:'fire',at:hits[hits.length-1].at+FEU.gap,","hits.push({k:'fire',at:hits[hits.length-1].at+(window.__bm&&window.__bm.on?BOMBE.apres[kind]+bmLead():FEU.gap),")
add=(H/'bombe.js').read_text(encoding='utf-8')+'\n'+(H/'bar.js').read_text(encoding='utf-8')+'\n'+('window.__ev=s=>eval(s);' if cap else '')
rep('LB.loop.add(frame);\n})();\n</script>',add+'LB.loop.add(frame);\n})();\n</script>')
if cap:s=s.replace('<script>','<script>(function(){const Q=[];window.requestAnimationFrame=cb=>{Q.push(cb);return Q.length};window.__tick=ts=>{const L=Q.splice(0);for(const f of L)f(ts)}})();</script><script>',1)
s=s.replace('<title>','<title>Planche · C1 P3 Difficile · bombe · ',1)
o=pathlib.Path(a[1] if len(a)>1 else H.parent/'c1-bombes.html');o.write_text(s,encoding='utf-8');print(o,len(s))
