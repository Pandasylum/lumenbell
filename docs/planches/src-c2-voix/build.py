# Planche « La Voix » (C2, phase I) : le vrai C2 construit (site/ch2/index.html) + patch.py (accroches) + voix.js (l'Après) + bar.js (bandeau).
# Usage : python3 build.py [dépôt] [sortie] [--cap]   (dépôt au commit 84e3b45, avant la nouvelle Voix ; --cap : horloge pas à pas et __ev, jamais dans la planche livrée)
import sys,pathlib,re
a=[x for x in sys.argv[1:] if not x.startswith('--')];cap='--cap' in sys.argv
R=pathlib.Path(a[0] if a else '/home/user/lumenbell');H=pathlib.Path(__file__).resolve().parent
s=(R/'site/ch2/index.html').read_text(encoding='utf-8')
def rep(x,y,n=1):
  global s
  assert s.count(x)==n,(x[:90],s.count(x));s=s.replace(x,y)
if (H/'patch.py').exists():exec((H/'patch.py').read_text(encoding='utf-8'))
END='S.d=DIFFS.normal;S.phase=2;applyLang();LB.loop.add(loop);'
rd=lambda n:(H/n).read_text(encoding='utf-8')+'\n' if (H/n).exists() else ''
rep(END,rd('corps.js')+rd('sorts.js')+rd('contres.js')+rd('bar.js')+('window.__ev=s=>eval(s);' if cap else '')+END)
if cap:s=s.replace('<script>','<script>(function(){const Q=[];let V=1000;performance.now=()=>V;window.requestAnimationFrame=cb=>{Q.push(cb);return Q.length};window.__tick=(n,d)=>{for(let i=0;i<n;i++){V+=d||1000/60;const L=Q.splice(0);for(const f of L)f(V)}}})();</script><script>',1)
s=re.sub(r'<title>[^<]*</title>','<title>Planche · La Voix · Chapitre II</title>',s,count=1)
o=pathlib.Path(a[1] if len(a)>1 else H.parent/'c2-voix.html');o.write_text(s,encoding='utf-8');print(o,len(s))
