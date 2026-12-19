# Planche « décors vivants du C2 » : le vrai Chapitre II construit (site/ch2/index.html = Avant) + les fichiers NN-*.js (Après) + bar.js (bandeau).
# Les décors sont en jeu depuis la PR 384 (17-decors.js) : la planche se construit sur le site d'avant cette PR.
# Usage : python3 build.py [dépôt] [sortie] [--cap]   (--cap : horloge pas à pas et __ev pour capturer, jamais dans la planche livrée)
import sys,pathlib
a=[x for x in sys.argv[1:] if not x.startswith('--')];cap='--cap' in sys.argv
R=pathlib.Path(a[0] if a else '/home/user/lumenbell');H=pathlib.Path(__file__).parent
s=(R/'site/ch2/index.html').read_text(encoding='utf-8')
def rep(x,y,n=1):
  global s
  assert s.count(x)==n,(x,s.count(x));s=s.replace(x,y)
exec((H/'patch.py').read_text(encoding='utf-8'))
add='\n'.join(p.read_text(encoding='utf-8') for p in sorted(H.glob('[0-9][0-9]-*.js')))+'\n'+(H/'bar.js').read_text(encoding='utf-8')+'\n'+('window.__ev=s=>eval(s);' if cap else '')
end='S.d=DIFFS.normal;S.phase=2;applyLang();LB.loop.add(loop);'
rep(end,add+end)
if cap:s=s.replace('<script>','<script>(function(){const Q=[];window.requestAnimationFrame=cb=>{Q.push(cb);return Q.length};window.__tick=ts=>{const L=Q.splice(0);for(const f of L)f(ts)}})();</script><script>',1)
s=s.replace('<title>','<title>Planche · Décors C2 · ',1)
o=pathlib.Path(a[1] if len(a)>1 else H.parent/'c2-decors-vivants.html');o.write_text(s,encoding='utf-8');print(o,len(s))
