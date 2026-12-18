# Planche lot 5 (sorts et contres du C1) : le vrai Chapitre I construit (site/ch1/index.html = Avant) + vfx.js (Après) + bar.js.
# Usage : python3 build.py [dépôt] [sortie]
import sys,pathlib
R=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '/home/user/lumenbell');H=pathlib.Path(__file__).parent
s=(R/'site/ch1/index.html').read_text(encoding='utf-8')
def rep(a,b):
  global s
  assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
# éclair d'impact : blanc pur -> crème chaude (même opacité, même durée)
for v in ['G.flash*.5',"Q.flash*(Q.mode==='lake'?.22:1)",'R.flash']:
  rep("ctx.fillStyle='rgba(255,255,255,'+"+v+"+')'","ctx.fillStyle=(window.__vB?'rgba(255,236,196,':'rgba(255,255,255,')+"+v+"+')'")
add=(H/'vfx.js').read_text(encoding='utf-8')+'\n'+(H/'bar.js').read_text(encoding='utf-8')+'\n'
rep('LB.loop.add(frame);\n})();\n</script>',add+'LB.loop.add(frame);\n})();\n</script>')
s=s.replace('<title>','<title>Planche · Sorts C1 · ',1)
o=pathlib.Path(sys.argv[2] if len(sys.argv)>2 else H.parent/'c1-sorts-vfx.html');o.write_text(s,encoding='utf-8');print(o,len(s))
