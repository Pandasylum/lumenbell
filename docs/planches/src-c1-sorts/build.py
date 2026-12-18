# Planche lot 5 (sorts et contres du C1) : le vrai Chapitre I construit (site/ch1/index.html = Avant) + vfx.js (Après) + bar.js.
# Usage : python3 build.py [dépôt] [sortie]
import sys,pathlib
R=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '/home/user/lumenbell');H=pathlib.Path(__file__).parent
s=(R/'site/ch1/index.html').read_text(encoding='utf-8')
def rep(a,b):
  global s
  assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
# éclair d'impact : blanc pur -> crème chaude ; phase I plus discret (l'étoile d'ambre porte le coup)
for v,f in [('G.flash*.5','*(G.ringFx?1:.4)'),("Q.flash*(Q.mode==='lake'?.22:1)",''),('R.flash','')]:
  rep("ctx.fillStyle='rgba(255,255,255,'+"+v+"+')'","ctx.fillStyle=window.__vB?'rgba(255,236,196,'+"+v+f+"+')':'rgba(255,255,255,'+"+v+"+')'")
# coup reçu : voile rouge vif -> voile lie-de-vin
for S in 'GQR':
  rep("ctx.fillStyle='rgba(255,40,30,'+("+S+".hurt*.45)+')'","ctx.fillStyle=window.__vB?'rgba(110,14,34,'+("+S+".hurt*.5)+')':'rgba(255,40,30,'+("+S+".hurt*.45)+')'")
# phase I, rendu du Colosse : chaleur du poing en flammes découpées (plus de halo), traînée du crochet en braises, traînée du marteau en tons de feu
rep("if(pz.heat>.5){","if(pz.heat>.5&&window.__vB)window.__vfxP.poing(h,pz.heat);else if(pz.heat>.5){")
rep("if(b.s==='strike'||b.s==='rebound'||b.s==='rewind'){\n    G.trail.push","window.__vfxP&&(window.__vfxP.tip=tip);if(b.s==='strike'||b.s==='rebound'||b.s==='rewind'){\n    G.trail.push")
rep("G.trail.forEach((q,i)=>{","if(window.__vB)window.__vfxP.trail(G.trail);else G.trail.forEach((q,i)=>{")
rep("ctx.fillStyle='rgba(255,170,70,'+(i/G.swTrail.length*.4)+')';","ctx.fillStyle=window.__vB?(i%2?'rgba(212,80,31,':'rgba(255,154,53,')+(i/G.swTrail.length*.5)+')':'rgba(255,170,70,'+(i/G.swTrail.length*.4)+')';")
# contres : l'étoile du coup porté devient celle de LB.impact (ambre, deux ondes), commune à la série
rep("if(u<R.st[1]){const v=u/R.st[1];","if(window.__vB)window.__vfxP.coup(x,y,u,R.st[0]*sc/96);else if(u<R.st[1]){const v=u/R.st[1];")
# élan du contre du souffle : plus de traits de vitesse blancs, la lanterne sème des braises (drawFx)
rep("fx:mvn==='lunge'||mvn==='halo',","fx:window.__vB?mvn==='halo':(mvn==='lunge'||mvn==='halo'),")
add=(H/'vfx.js').read_text(encoding='utf-8')+'\n'+(H/'bar.js').read_text(encoding='utf-8')+'\n'
rep('LB.loop.add(frame);\n})();\n</script>',add+'LB.loop.add(frame);\n})();\n</script>')
s=s.replace('<title>','<title>Planche · Sorts C1 · ',1)
o=pathlib.Path(sys.argv[2] if len(sys.argv)>2 else H.parent/'c1-sorts-vfx.html');o.write_text(s,encoding='utf-8');print(o,len(s))
