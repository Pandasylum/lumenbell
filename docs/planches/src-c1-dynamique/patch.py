# Points d'accroche dans le chapitre construit (exécuté par build.py : rep). Aucune fenêtre, aucune annonce, aucun dégât touché.
# Piste 2 : pause entre deux attaques du pont (Facile et Normal) alignée sur la Fonderie et le Clocher
rep("b.wait=DIFF.hard?rand(DIFF.waitMin,DIFF.waitMax):rand(1.2,2.2);","b.wait=DIFF.hard?rand(DIFF.waitMin,DIFF.waitMax):rand(...DYN.wait(1,[1.2,2.2]));")
# Piste 1 : la pause est habitée (dessin seul)
rep("  return {hand,tip,sag,heat};","  return DYN.chaine({hand,tip,sag,heat},b,G);")
rep("b=Q.boss,P=fdPose(),s=FD_S;","b=Q.boss,P=DYN.vol(fdPose(),b,Q),s=FD_S;")
rep("  const o=col3Pose(ob);","  const o=DYN.garde(col3Pose(ob),R);")
# Piste 3 : caméra et gerbe de braises aux temps forts (dessin seul)
rep("  if(G.shake>0&&!reduce)ctx.translate(rand(-1,1)*G.shake,rand(-1,1)*G.shake);","  if(G.shake>0&&!reduce)ctx.translate(rand(-1,1)*G.shake,rand(-1,1)*G.shake);\n  DYN.cam(ctx,G,1);")
rep("  fdRec();\n  qBackground();","  DYN.cam(ctx,Q,2);\n  fdRec();\n  qBackground();")
rep("  if(R.shake>0&&!reduce)ctx.translate(rand(-1,1)*R.shake,rand(-1,1)*R.shake);","  if(R.shake>0&&!reduce)ctx.translate(rand(-1,1)*R.shake,rand(-1,1)*R.shake);\n  DYN.cam(ctx,R,3);")
rep("  drawEmbers(0,18,.9);\n  ctx.restore();","  drawEmbers(0,18,.9);\n  DYN.fx(ctx);\n  ctx.restore();")
rep("  drawFx2();drawPfx();\n  ctx.restore();\n  ctx.drawImage(vig,0,0,W,H);","  drawFx2();drawPfx();\n  DYN.fx(ctx);\n  ctx.restore();\n  ctx.drawImage(vig,0,0,W,H);")
rep("  BEL3.neige(ctx,reduce?0:R.time);\n  ctx.restore();","  BEL3.neige(ctx,reduce?0:R.time);\n  DYN.fx(ctx);\n  ctx.restore();")
