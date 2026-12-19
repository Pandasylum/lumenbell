# Points d'accroche dans le chapitre construit (exécuté par build.py : rep). Chaque remplacement exige le nombre d'occurrences attendu.
# ---- commun : un pas par image, caméra des temps forts après la secousse, gerbe avant de refermer la scène ----
rep("function draw(){\n  ctx.setTransform(SC,0,0,SC,0,0);","function draw(){\n  ctx.setTransform(SC,0,0,SC,0,0);DYN.pas();")
rep("if(S.shake>.3)ctx.translate((Math.random()-.5)*S.shake,(Math.random()-.5)*S.shake);\n  const ph=S.phase;","if(S.shake>.3)ctx.translate((Math.random()-.5)*S.shake,(Math.random()-.5)*S.shake);\n  DYN.cam();\n  const ph=S.phase;")
rep("if(S.punchT!=null&&!S.cine)","if(S.punchT!=null&&!S.cine&&!DYN.tfOn())")
rep("  drawHelp();\n  ctx.globalAlpha=1;ctx.restore();ctx.restore();","  DYN.braises();\n  drawHelp();\n  ctx.globalAlpha=1;ctx.restore();ctx.restore();")
# ---- Phase I · la Voix ----
rep("function voicePos(i){const v=VPOS[i];return{x:v.x,y:v.y+Math.sin(rt*1.6+i*2)*8}}","function voicePos(i){const v=VPOS[i],d=i?0:DYN.voix();return{x:v.x+d*DYN_T.voix.dx,y:v.y+Math.sin(rt*1.6+i*2)*8+d*DYN_T.voix.dy}}")
rep("  if(cast&&!found){add('bg'","  if(i===0&&!ill){const d=DYN.voix(),V=DYN_T.voix;if(d>0){add('serre',V.serre*d);add('tete',V.tete*d);add('vent',V.vent*d);add('bg',V.bg*d);add('bd',V.bd*d);add('buste',V.buste*d)}}\n  if(cast&&!found){add('bg'")
rep("const a=rt*.7+k*Math.PI*2/7","const a=rt*.7+DYN.tour()+k*Math.PI*2/7",2)
# ---- Phase II · l'Ancien ----
rep("const w=rm;","const w=rm*(1+DYN.k()*DYN_T.ancien.meca);")
rep("hr:A.toll*Math.sin(gt*60)*.09+.28*rk+(LM?LM.tr:0)","hr:A.toll*Math.sin(gt*60)*.09+.28*rk+(LM?LM.tr:0)+(idle?DYN.ancien().hr:0)")
rep("bb:(S.bodyBob||0)-6*rk+(LM?LM.br:0)","bb:(S.bodyBob||0)-6*rk+(LM?LM.br:0)+(idle?DYN.ancien().bb:0)")
rep("flare:LM?Math.max(rf,LM.coeur):rf","flare:Math.max(LM?Math.max(rf,LM.coeur):rf,idle?DYN.ancien().coeur:0)")
# ---- Phase III · le Phare (forme I) ----
rep("    s.pose3=E_pose3;","    s.pose3=E_pose3;s.dyn=DYN.phare();")
rep("    D.tour(ctx,rt,e);ctx.restore();","    {const d=e.dyn||0;if(d){ctx.translate(D.TX,MG);ctx.rotate(DYN_T.phare.penche*d);ctx.translate(-D.TX,-MG)}}\n    D.tour(ctx,rt,e);ctx.restore();")
# ---- Phase III · la Sans-Fond (forme II) ----
rep("s.med=m=>meds.forEach(f=>f(m));","{const d=DYN.sansfond(),Z=DYN_T.sansfond;if(d>0){meds.unshift(m=>{m.r*=1+Z.r*d*(.6+.4*Math.sin(rt*Z.f));m.x+=Z.x*d;m.y+=Z.y*d;m.o+=Z.o*d});s.tent=Math.max(s.tent,.75+Z.tent*d)}}s.med=m=>meds.forEach(f=>f(m));")
