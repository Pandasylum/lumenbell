# Points d'accroche dans le chapitre construit (exécuté par build.py : rep). Chaque remplacement exige une occurrence unique.
# ---- Phase I · la salle des miroirs (bg2) ----
rep("  bgLayer('2a',0,GY+2,mirFrame);\n  salleVie();","  if(DEC.on()){DEC.SALLE.fond(ctx);DEC.SALLE.vie(ctx,rt)}else bgLayer('2a',0,GY+2,mirFrame);\n  salleVie();")
rep("for(const[x,l,per,am]of ROPES){","for(const[x,l,per,am]of (DEC.on()?[]:ROPES)){")
rep("  bgLayer('2c',GY-4,H,mirFloor);","  if(DEC.on())DEC.SALLE.sol(ctx);else bgLayer('2c',GY-4,H,mirFloor);")
rep("  if(ph===2)drawOrbs();","  if(ph===2){if(DEC.on()){DEC.SALLE.avant(ctx);DEC.SALLE.vieAvant(ctx,rt)}drawOrbs()}")
# ---- Phase III · les récifs (decor de 42-p3-da.js : combats des deux formes, cinématiques de la phase) ----
rep("ciel(c,t,0,0,Object.assign({rivage:1},o));if(!sansBaton)","if(DEC.on()&&!o)DEC.RECIFS.decor(c,t);else ciel(c,t,0,0,Object.assign({rivage:1},o));if(!sansBaton)")
# ---- Phase II · la cale (bg1) ----
rep("  bgLayer(fin?'1e':'1a',0,GY+2,fin?CALE.layerAFin:CALE.layerA);","  if(DEC.on()){DEC.CALE.fond(ctx);DEC.CALE.vie(ctx,rt)}else bgLayer(fin?'1e':'1a',0,GY+2,fin?CALE.layerAFin:CALE.layerA);")
rep("  CA.ceiling();\n  ctx.lineCap='butt';ctx.lineWidth=3;\n  bgLayer('1c',GY-4,H,CALE.layerC);","  CA.ceiling();\n  ctx.lineCap='butt';ctx.lineWidth=3;\n  if(DEC.on()){DEC.CALE.haut(ctx);DEC.CALE.sol(ctx)}else bgLayer('1c',GY-4,H,CALE.layerC);")
rep("  if(ph===1&&!S.cine){drawRustHaze();","  if(ph===1&&DEC.on()){ctx.save();ctx.translate(0,-ACT_DY[1]);DEC.CALE.avant(ctx);DEC.CALE.vieAvant(ctx,rt);ctx.restore()}\n  if(ph===1&&!S.cine){drawRustHaze();")
