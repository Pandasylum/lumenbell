# Planche « C3 plus dynamique » : le vrai Chapitre III construit (site/ch3/index.html, où les pauses et les temps forts sont codés) + bar.js (bandeau : Avant = les tables à zéro).
# Usage : python3 build.py [dépôt] [sortie] [--cap]   (--cap : horloge pas à pas et __ev pour capturer, jamais dans la planche livrée)
import sys,pathlib,re
a=[x for x in sys.argv[1:] if not x.startswith('--')];cap='--cap' in sys.argv
R=pathlib.Path(a[0] if a else '/home/user/lumenbell');H=pathlib.Path(__file__).resolve().parent
s=(R/'site/ch3/index.html').read_text(encoding='utf-8')
def rep(x,y,n=1):
  global s
  assert s.count(x)==n,(x[:80],s.count(x));s=s.replace(x,y)
END='applyLang();LB.loop.add(loop);'
add=(H/'bar.js').read_text(encoding='utf-8')+'\n'+('window.__ev=s=>eval(s);' if cap else '')
rep(END,add+END)
if cap:s=s.replace('<script>','<script>(function(){const Q=[];let N=0;window.requestAnimationFrame=cb=>{Q.push(cb);return Q.length};performance.now=()=>N;window.__tick=ts=>{N=ts;const L=Q.splice(0);for(const f of L)f(ts)}})();</script><script>',1)
s=re.sub(r'<title>[^<]*</title>','<title>Planche · C3 plus dynamique</title>',s,count=1)
o=pathlib.Path(a[1] if len(a)>1 else H.parent/'c3-dynamique.html');o.write_text(s,encoding='utf-8');print(o,len(s))
