# Planche lot 5 (sorts et contres du C1, version Fable) : le vrai Chapitre I construit (site/ch1/index.html = Avant) + vfx.js (Après) + bar.js (comparateur).
# Usage : python3 build.py [dépôt] [sortie] [--cap]   (--cap : crochets de capture, jamais dans la planche livrée)
import sys,pathlib
a=[x for x in sys.argv[1:] if not x.startswith('--')];cap='--cap' in sys.argv
R=pathlib.Path(a[0] if a else '/home/user/lumenbell');H=pathlib.Path(__file__).parent
s=(R/'site/ch1/index.html').read_text(encoding='utf-8')
def rep(x,y):
  global s
  assert s.count(x)==1,(x,s.count(x));s=s.replace(x,y)
V='window.__vfxP'
# 1. l'éclair blanc plein écran devient une nuit qui se referme derrière les personnages (les trois phases)
for S,f in [('G','G.flash*.5'),('Q',"Q.flash*(Q.mode==='lake'?.22:1)"),('R','R.flash')]:
  rep("if("+S+".flash>0){ctx.fillStyle='rgba(255,255,255,'+"+f+"+')'","if("+S+".flash>0&&!"+V+".on()){ctx.fillStyle='rgba(255,255,255,'+"+f+"+')'")
rep("BRD.archGlow(G.time);drawSombre();","BRD.archGlow(G.time);drawSombre();"+V+".nuit(G.flash);")
rep("  ctx.save();ctx.translate(0,qDive());\n  drawBoss2();","  "+V+".nuit(Q.flash*(Q.mode==='lake'?.3:1));ctx.save();ctx.translate(0,qDive());\n  drawBoss2();")
rep("  col3Ciel();\n  drawBoss3();","  col3Ciel();"+V+".nuit(R.flash);\n  drawBoss3();")
# 2. coup reçu : le voile rouge plein écran devient une morsure de braise sur les bords
for S in 'GQR':
  rep("if("+S+".hurt>0){ctx.fillStyle='rgba(255,40,30,'+("+S+".hurt*.45)+')';ctx.fillRect(0,0,W,H)}","if("+S+".hurt>0){if("+V+".on())"+V+".blesse("+S+".hurt);else{ctx.fillStyle='rgba(255,40,30,'+("+S+".hurt*.45)+')';ctx.fillRect(0,0,W,H)}}")
# 3. phase I : pointe de la boule (double crochet), coup porté des contres dans la langue du contre de la rage, étoile du crochet paré reprise par la parade
rep("if(b.s==='strike'||b.s==='rebound'||b.s==='rewind'){\n    G.trail.push",V+".tip=tip;if(b.s==='strike'||b.s==='rebound'||b.s==='rewind'){\n    G.trail.push")
rep("if(u<R.st[1]){const v=u/R.st[1];","if("+V+".on())"+V+".coup(x,y,u,R,sc);else if(u<R.st[1]){const v=u/R.st[1];")
rep("if(e.k==='crochet'){","if(e.k==='crochet'){if("+V+".on())continue;")
# 5. contre du souffle sans dash : le Veilleur reste à sa place, lanterne levée (les états et les durées du jeu ne changent pas)
rep("const p=G.pl,lift=liftAmt(),up=p.s==='act'||p.s==='cast'||p.s==='ring'||p.s==='final';","const p=G.pl,lift=liftAmt(),vD="+V+".on()&&(p.s==='dash'||p.s==='stab'||p.s==='back'),up=p.s==='act'||p.s==='cast'||p.s==='ring'||p.s==='final'||(vD&&p.s!=='back');if(vD)p.x=PX;")
rep("let r=up?clamp01(p.t/.08):0;","let r=up?(vD&&p.s==='stab'?1:clamp01(p.t/.08)):0;")
rep("const mvn=RP.G===G?RP.mvn:'',mvk=","const mvn=RP.G===G&&!(vD&&RP.mvn==='lunge')?RP.mvn:'',mvk=")
rep("dashing?'counter'","dashing?(vD?(p.s==='back'?'idle':'cast'):'counter')")
# 6. crochet : la boule rebondit sur la garde et accélère jusqu'à son visage (plus jusqu'au sommet du crâne en ralentissant)
rep("const e=es(clamp01(t/T.rebound));\n      tip=lerp2(BAR,HEAD,e);","const vo="+V+".on(),e=vo?Math.pow(clamp01(t/T.rebound),1.8):es(clamp01(t/T.rebound));\n      tip=lerp2(BAR,vo?"+V+".face():HEAD,e);")
rep("tip=lerp2(HEAD,[hand[0]-24,hand[1]+110]","tip=lerp2("+V+".on()?"+V+".face():HEAD,[hand[0]-24,hand[1]+110]")
# 7. coup reçu : plus de tassement du Veilleur (phases I et III)
rep("rot2:low?.12:0,sy:low?.82:1,","rot2:low?.12:0,sy:low&&!"+V+".on()?.82:1,")
rep("rot2:low?.12:0,sx:1,sy:low?.82:1,","rot2:low?.12:0,sx:1,sy:low&&!"+V+".on()?.82:1,")
# 8. phase II : après la riposte du creuset, le creuset reste devant le Colosse (ses ailes passent derrière)
assert s.count("devant:t>1.1&&t<90")==2;s=s.replace("devant:t>1.1&&t<90","devant:t>1.1&&(t<90||"+V+".on())")
rep("const c0=Q.cn,g=QR.geo;if(!c0||!QR.rg||!g||!QR.front)return;","const c0=Q.cn,g=QR.geo;if("+V+".on()&&g&&g.devant&&!(c0&&QR.rg&&QR.front)){ctx.save();ctx.translate(0,fdFY());ctx.scale(FD.ZW,FD.ZW);fdCrDraw(ctx,g);ctx.restore();return}if(!c0||!QR.rg||!g||!QR.front)return;")
add=(H/'vfx.js').read_text(encoding='utf-8')+'\n'+(H/'bar.js').read_text(encoding='utf-8')+'\n'+('window.__ev=s=>eval(s);' if cap else '')
rep('LB.loop.add(frame);\n})();\n</script>',add+'LB.loop.add(frame);\n})();\n</script>')
if cap:s=s.replace('<script>','<script>(function(){const Q=[];window.requestAnimationFrame=cb=>{Q.push(cb);return Q.length};window.__tick=ts=>{const L=Q.splice(0);for(const f of L)f(ts)}})();</script><script>',1)
s=s.replace('<title>','<title>Planche · Sorts C1 · ',1)
o=pathlib.Path(a[1] if len(a)>1 else H.parent/'c1-sorts-vfx.html');o.write_text(s,encoding='utf-8');print(o,len(s))
