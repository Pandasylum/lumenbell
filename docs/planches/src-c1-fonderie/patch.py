# Points d'accroche dans le chapitre construit (exécuté par build.py : rep)
# Après : le calque du fond de la Fonderie est celui de FDN
rep("ctx.drawImage(FD.back,0,0,W,H);","ctx.drawImage(FDN.on()?FDN.back():FD.back,0,0,W,H);")
# Décor seul : combattants, coups et repères masqués (planche seulement)
rep("  drawBoss2();\n  ctx.restore();\n  drawLake(true);\n  drawHits2();\n  drawHero2();\n  drawCnFx();\n  fdRipFx();\n  drawHints2();\n  drawFx2();drawPfx();","  if(!window.__nu)drawBoss2();\n  ctx.restore();\n  drawLake(true);\n  if(!window.__nu){drawHits2();\n  drawHero2();\n  drawCnFx();\n  fdRipFx();\n  drawHints2();\n  drawFx2();drawPfx()}")
# Appui du Veilleur : tronçon du pont pris dans le décor (bouton « Bloc »)
rep("ctx.drawImage(FD.reb,0,0,W,H);","ctx.drawImage(FDN.bloc()?FDN.reb():FD.reb,0,0,W,H);")
