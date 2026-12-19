# Planche « Fonderie : mur du fond et four » (C1, phase II) : le vrai Chapitre I construit (site/ch1/index.html = Avant) + decor.js (Après) + bar.js (bandeau).
# Usage : python3 build.py [dépôt] [sortie] [--cap]   (--cap : horloge pas à pas pour capturer, jamais dans la planche livrée)
import sys,pathlib
a=[x for x in sys.argv[1:] if not x.startswith('--')];cap='--cap' in sys.argv
R=pathlib.Path(a[0] if a else '/home/user/lumenbell');H=pathlib.Path(__file__).parent
s=(R/'site/ch1/index.html').read_text(encoding='utf-8')
def rep(x,y,n=1):
  global s
  assert s.count(x)==n,(x,s.count(x));s=s.replace(x,y)
exec((H/'patch.py').read_text(encoding='utf-8')) if (H/'patch.py').exists() else None
add=''.join((H/f).read_text(encoding='utf-8')+'\n' for f in ['decor.js','bar.js'] if (H/f).exists())+('window.__ev=s=>eval(s);' if cap else '')
rep('LB.loop.add(frame);\n})();\n</script>',add+'LB.loop.add(frame);\n})();\n</script>')
if cap:s=s.replace('<script>','<script>(function(){const Q=[];window.requestAnimationFrame=cb=>{Q.push(cb);return Q.length};window.__tick=ts=>{const L=Q.splice(0);for(const f of L)f(ts)}})();</script><script>',1)
s=s.replace('<title>','<title>Planche · Fonderie C1 · ',1)
o=pathlib.Path(a[1] if len(a)>1 else H.parent/'c1-fonderie-fond.html');o.write_text(s,encoding='utf-8');print(o,len(s))
