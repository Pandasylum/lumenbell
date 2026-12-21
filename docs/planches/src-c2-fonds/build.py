# Planche « fonds et cinés du C2, refonte » : le vrai Chapitre II construit (site/ch2/index.html = Avant) + les fichiers NN-*.js (Après) + bar.js (bandeau).
# Usage : python3 build.py [dépôt] [sortie] [--cap]   (--cap : horloge pas à pas et __ev pour capturer et mesurer, jamais dans la planche livrée)
import sys,pathlib
a=[x for x in sys.argv[1:] if not x.startswith('--')];cap='--cap' in sys.argv
H=pathlib.Path(__file__).resolve().parent;R=pathlib.Path(a[0]) if a else H.parents[2]
s=(R/'site/ch2/index.html').read_text(encoding='utf-8')
def rep(x,y,n=1):
  global s
  assert s.count(x)==n,(x[:120],s.count(x));s=s.replace(x,y)
if (H/'patch.py').exists():exec((H/'patch.py').read_text(encoding='utf-8'))
add='\n'.join(p.read_text(encoding='utf-8') for p in sorted(H.glob('[0-9][0-9]-*.js')))+'\n'+((H/'bar.js').read_text(encoding='utf-8') if (H/'bar.js').exists() else '')+'\n'+('window.__ev=s=>eval(s);' if cap else '')
end='S.d=DIFFS.normal;S.phase=2;applyLang();LB.loop.add(loop);'
rep(end,add+end)
if cap:s=s.replace('<script>','<script>(function(){const Q=[];window.requestAnimationFrame=cb=>{Q.push(cb);return Q.length};window.__tick=ts=>{const L=Q.splice(0);for(const f of L)f(ts)}})();</script><script>',1)
s=s.replace('<script>','<script>try{localStorage.getItem("lb-lang")||localStorage.setItem("lb-lang","fr")}catch(e){}</script><script>',1)
s=s.replace('<title>','<title>Planche · Fonds et cinés C2 · ',1)
o=pathlib.Path(a[1] if len(a)>1 else H.parent/'c2-fonds.html');o.write_text(s,encoding='utf-8');print(o,len(s))
