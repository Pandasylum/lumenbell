# Planche « Parfait et critique lisibles » : le vrai Chapitre I construit (site/ch1/index.html) + bar.js (bandeau).
# Usage : python3 build.py [dépôt] [sortie] [--cap]   (--cap : horloge pas à pas pour capturer, jamais dans la planche livrée)
import sys,pathlib
a=[x for x in sys.argv[1:] if not x.startswith('--')];cap='--cap' in sys.argv
R=pathlib.Path(a[0] if a else '/home/user/lumenbell');H=pathlib.Path(__file__).resolve().parent
s=(R/'site/ch1/index.html').read_text(encoding='utf-8')
x='LB.loop.add(frame);\n})();\n</script>'
assert s.count(x)==1,s.count(x)
add=(H/'bar.js').read_text(encoding='utf-8')+'\n'+('window.__ev=s=>eval(s);' if cap else '')
s=s.replace(x,add+x)
if cap:s=s.replace('<script>','<script>(function(){const Q=[];let N=0;window.requestAnimationFrame=cb=>{Q.push(cb);return Q.length};performance.now=()=>N;window.__tick=ts=>{N=ts;const L=Q.splice(0);for(const f of L)f(ts)}})();</script><script>',1)
# le son dans la page : les groupes du combat sont collés dans la planche (un seul fichier à ouvrir), le chargeur les lit sur place
y="s.src=PACK_DIR+g+'.js';"
assert s.count(y)==1,s.count(y)
s=s.replace(y,"{const e=document.getElementById('pk-'+g);s.src=e?URL.createObjectURL(new Blob([e.textContent],{type:'text/javascript'})):PACK_DIR+g+'.js'}")
pk=''.join('<script type="text/plain" id="pk-'+g+'">'+(R/'site/ch1/sounds'/(g+'.js')).read_text(encoding='utf-8')+'</script>\n' for g in ['commun','phase1','phase2','phase3'])
s=s.replace('<script>',pk+'<script>',1)
s=s.replace('<title>','<title>Planche · Parfait et critique · ',1)
o=pathlib.Path(a[1] if len(a)>1 else H.parent/'parfait-critique.html');o.write_text(s,encoding='utf-8');print(o,len(s))
