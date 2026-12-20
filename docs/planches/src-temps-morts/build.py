# Planche « Temps morts dans les sorts » (C2 et C3) : le vrai chapitre construit (site/chN/index.html, où l'Après est codé) + patch-cN.py (sort forcé) + bar.js (bandeau : Avant = table creux à zéro).
# Usage : python3 build.py [dépôt] [dossier de sortie] [--cap]   (--cap : horloge pas à pas et __ev pour capturer, jamais dans la planche livrée)
import sys,pathlib,re
a=[x for x in sys.argv[1:] if not x.startswith('--')];cap='--cap' in sys.argv
R=pathlib.Path(a[0] if a else '/home/user/lumenbell');H=pathlib.Path(__file__).resolve().parent;O=pathlib.Path(a[1]) if len(a)>1 else H.parent
ENDS={2:'S.d=DIFFS.normal;S.phase=2;applyLang();LB.loop.add(loop);',3:'applyLang();LB.loop.add(loop);'}
for n in (2,3):
  s=(R/('site/ch%d/index.html'%n)).read_text(encoding='utf-8')
  def rep(x,y,k=1):
    global s
    assert s.count(x)==k,(x[:90],s.count(x));s=s.replace(x,y)
  exec((H/('patch-c%d.py'%n)).read_text(encoding='utf-8'))
  add=(H/'bar.js').read_text(encoding='utf-8')+'\n'+('window.__ev=s=>eval(s);' if cap else '')
  rep(ENDS[n],add+ENDS[n])
  if cap:s=s.replace('<script>','<script>(function(){const Q=[];let N=0;window.requestAnimationFrame=cb=>{Q.push(cb);return Q.length};performance.now=()=>N;window.__tick=ts=>{N=ts;const L=Q.splice(0);for(const f of L)f(ts)}})();</script><script>',1)
  s=re.sub(r'<title>[^<]*</title>','<title>Planche · Temps morts des sorts · C%d</title>'%n,s,count=1)
  o=O/('temps-morts-c%d.html'%n);o.write_text(s,encoding='utf-8');print(o,len(s))
