# Planche « Le Phare et la Sans-Fond » (C2, phase III) : le C2 construit au commit f8e3e88 (site/ch2/index.html) + patch.py (accroches) + les dessins Après + bar.js (bandeau).
# Usage : python3 build.py [dépôt] [sortie] [--cap]   (--cap : horloge pas à pas et __ev, jamais dans la planche livrée)
import sys,pathlib
a=[x for x in sys.argv[1:] if not x.startswith('--')];cap='--cap' in sys.argv
R=pathlib.Path(a[0] if a else '/home/user/lumenbell');H=pathlib.Path(__file__).parent
s=(R/'site/ch2/index.html').read_text(encoding='utf-8')
def rep(x,y,n=1):
  global s
  assert n>0 and s.count(x)==n,(x[:90],s.count(x),n);s=s.replace(x,y)
# ancien/ : le nouvel Ancien (copie de planches/src-c2-ancien, v5 validée) : ses pièces font le Phare, sa fin ouvre l'entrée
_H=H;H=_H/'ancien';(H/'apres.js').write_text('\n'.join((H/f).read_text(encoding='utf-8') for f in ['p1.js','p2.js','p3.js','p4.js']),encoding='utf-8')
exec((H/'patch.py').read_text(encoding='utf-8'));H=_H
exec((H/'patch.py').read_text(encoding='utf-8'))
# fond/ : les nouveaux récifs du C2 (copie de planches/src-c2-fonds, fil des fonds), pour accorder les couleurs
add='\n'.join((H/f).read_text(encoding='utf-8') for f in ['fond/00-kit.js','fond/10-phare.js','fond/30-recifs.js','fond/98-accroche.js','outils.js','phare.js','tentacule.js','tour.js','sansfond.js','sorts1.js','sorts2.js','cine.js','fond.js','bar.js'] if (H/f).exists())+'\n'+('window.__ev=s=>eval(s);' if cap else '')
end='S.d=DIFFS.normal;S.phase=2;applyLang();LB.loop.add(loop);'
rep(end,add+end)
if cap:s=s.replace('<script>','<script>(function(){window.AudioContext=window.webkitAudioContext=undefined;const Q=[];let N=0;window.requestAnimationFrame=cb=>{Q.push(cb);return Q.length};performance.now=()=>N;window.__tick=ts=>{N=ts;const L=Q.splice(0);for(const f of L)f(ts)}})();</script><script>',1)
s=s.replace('<title>','<title>Planche · Le Phare et la Sans-Fond · ',1)
o=pathlib.Path(a[1] if len(a)>1 else H.parent/'c2-phare-sans-fond.html');o.write_text(s,encoding='utf-8');print(o,len(s))
