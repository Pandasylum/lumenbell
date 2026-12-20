# Planche « sorts restants » (C2 éclats de miroir de la Voix ; C3 bras de la rage de la masse, ronces du Semis) :
# le vrai chapitre construit (site/chN/index.html = Avant) + cN.js (Après) + bar.js (comparateur).
# Les accroches visent le jeu d'AVANT la PR 388 : reconstruire sur un site antérieur (les sorts sont en jeu depuis).
# Usage : python3 build.py [dépôt] [dossier de sortie] [--cap]   (--cap : horloge pas à pas et __ev pour capturer, jamais dans la planche livrée)
import sys,pathlib
a=[x for x in sys.argv[1:] if not x.startswith('--')];cap='--cap' in sys.argv
R=pathlib.Path(a[0] if a else '/home/user/lumenbell');H=pathlib.Path(__file__).parent;O=pathlib.Path(a[1]) if len(a)>1 else H.parent
sys.path.insert(0,str(H));import patch
def page(n,reps,end,title):
  s=(R/f'site/ch{n}/index.html').read_text(encoding='utf-8')
  for x,y in reps:
    assert s.count(x)==1,(n,x[:70],s.count(x));s=s.replace(x,y)
  add=(H/f'c{n}.js').read_text(encoding='utf-8')+'\n'+(H/'bar.js').read_text(encoding='utf-8')+'\n'+('window.__ev=s=>eval(s);' if cap else '')
  assert s.count(end)==1,(n,'end');s=s.replace(end,add+end)
  if cap:s=s.replace('<script>','<script>(function(){const Q=[];window.requestAnimationFrame=cb=>{Q.push(cb);return Q.length};window.__tick=ts=>{const L=Q.splice(0);for(const f of L)f(ts)}})();</script><script>',1)
  s=s.replace('<title>','<title>Planche · '+title+' · ',1)
  o=O/(f'sorts-restants-c{n}'+('-cap' if cap else '')+'.html');o.write_text(s,encoding='utf-8');print(o,len(s))
page(2,patch.C2,"S.d=DIFFS.normal;S.phase=2;applyLang();LB.loop.add(loop);","Éclats de miroir de la Voix")
page(3,patch.C3,"applyLang();LB.loop.add(loop);","Bras de rage et ronces du Semis")
