# Planches « VFX des boss, lot 8 » : entrées et fins de phase des Chapitres I et II, Avant / Après dans le vrai jeu.
# Le chapitre construit (site/chN/index.html) + patch-cN.py (points d'accroche) + apres-cN.js (l'Après) + bar.js (bandeau commun).
# Usage : python3 build.py c1|c2 [dépôt] [sortie] [--cap]   (--cap : horloge pas à pas et __ev pour filmer, jamais dans la planche livrée)
import sys,pathlib,re
a=[x for x in sys.argv[1:] if not x.startswith('--')];cap='--cap' in sys.argv
ch=a[0];R=pathlib.Path(a[1] if len(a)>1 else '/home/user/lumenbell');H=pathlib.Path(__file__).resolve().parent
s=(R/('site/ch'+ch[1]+'/index.html')).read_text(encoding='utf-8')
def rep(x,y,n=1):
  global s
  assert s.count(x)==n,(x[:90],s.count(x));s=s.replace(x,y)
exec((H/('patch-'+ch+'.py')).read_text(encoding='utf-8'))
END={'c1':'LB.loop.add(frame);\n})();','c2':'S.d=DIFFS.normal;S.phase=2;applyLang();LB.loop.add(loop);'}[ch]
add=(H/('apres-'+ch+'.js')).read_text(encoding='utf-8')+'\n'+(H/'bar.js').read_text(encoding='utf-8')+'\n'+('window.__ev=s=>eval(s);' if cap else '')
rep(END,add+END)
if cap:s=s.replace('<script>','<script>(function(){const Q=[];let V=1000;performance.now=()=>V;window.requestAnimationFrame=cb=>{Q.push(cb);return Q.length};window.__tick=n=>{for(let i=0;i<n;i++){V+=1000/60;const L=Q.splice(0);for(const f of L)f(V)}}})();</script><script>',1)
s=re.sub(r'<title>[^<]*</title>','<title>Planche · VFX des boss · Chapitre '+('I' if ch=='c1' else 'II')+'</title>',s,count=1)
o=pathlib.Path(a[2] if len(a)>2 else H.parent/('boss-vfx-'+ch+'.html'));o.write_text(s,encoding='utf-8');print(o,len(s))
