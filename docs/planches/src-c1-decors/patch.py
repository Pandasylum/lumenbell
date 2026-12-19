# Points d'accroche dans le chapitre construit (exécuté par build.py : rep, D)
# Phase I
rep("ctx.drawImage(bgFar,0,0,W,H);\n  BRD.mist(reduce?0:(G.time*.012)%1);","ctx.drawImage(bgFar,0,0,W,H);\n  if(DEC.on())DEC.P1.sky(reduce?0:G.time);BRD.mist(reduce?0:(G.time*.012)%1);")
rep("ctx.drawImage(bgBridge,0,0,W,H);\n  BRD.archGlow(G.time);","ctx.drawImage(bgBridge,0,0,W,H);\n  if(DEC.on())DEC.P1.front(reduce?0:G.time,G.ix||0);else BRD.archGlow(G.time);")
rep("ctx.drawImage(bgFar,x0*sk,(DECK-52)*sk,(x1-x0)*sk,52*sk,x0,DECK-52,x1-x0,52);","{const hh=DEC.on()?76:52;ctx.drawImage(bgFar,x0*sk,(DECK-hh)*sk,(x1-x0)*sk,hh*sk,x0,DECK-hh,x1-x0,hh)}")

# Phase II
rep("fdAmbiance(ctx,t);ctx.restore();","fdAmbiance(ctx,t);if(DEC.on())DEC.P2.back(ctx,t);ctx.restore();")
# Phase III
rep("for(const n of NUAGES){","if(DEC.on())DEC.P3.sky(c,tm);for(const n of (DEC.on()?[]:NUAGES)){")
rep("c.drawImage(L.beffroi,0,0,W,H);\n    cloche(c,bellAng());","c.drawImage(L.beffroi,0,0,W,H);if(DEC.on())DEC.P3.mid(c,tm);\n    cloche(c,bellAng());")
rep("    fanal(c)}\n","    fanal(c);if(DEC.on())DEC.P3.front(c,tm)}\n")
rep("function bellAng(){if(R.bellAt==null)return 0;","function bellAng(){const s0=DEC.on()&&!reduce?DEC.P3.sway(R.time):0;if(R.bellAt==null)return s0;")
rep("*Math.exp(-a*.9)*Math.sin(a*5.2)}","*Math.exp(-a*.9)*Math.sin(a*5.2)+s0}")

# Menu du chapitre : même pont en volume (calques refaits à la bascule), vie légère
rep("f.drawImage(bgFar,0,0,CW,CH);","if(DEC.on())DEC.P1.swap();else DEC.P1.unswap();f.drawImage(bgFar,0,0,CW,CH);")
rep("n.save();n.setTransform(S,0,0,S,0,0);BRD.archGlow(0,n);","n.save();n.setTransform(S,0,0,S,0,0);if(DEC.on())DEC.P1.glow(n,.9);else BRD.archGlow(0,n);")
rep("if(!far)decor();","if(!far||far.__d!==DEC.on()){decor();far.__d=DEC.on()}")
rep("last=ts;image((ts-t0)/1000,false)}","last=ts;if(far&&far.__d!==DEC.on()){decor();far.__d=DEC.on()}image((ts-t0)/1000,false)}")
rep("    c.drawImage(far,0,0);\n    MS_T.brume","    c.drawImage(far,0,0);if(DEC.on()&&!fixe){c.save();c.setTransform(S,0,0,S,0,0);DEC.P1.sky(t,c);c.restore()}\n    MS_T.brume")
rep("    c.drawImage(near,0,0);\n","    c.drawImage(near,0,0);if(DEC.on()&&!fixe){c.save();c.setTransform(S,0,0,S,0,0);DEC.P1.front(t,0,c,true);c.restore()}\n")

# Phase III, v2 : arrière-plan refait, grande cloche en volume, battant indépendant
rep("c.drawImage(L.ciel,0,0,W,H);\n    if(DEC.on())DEC.P3.sky(c,tm);","c.drawImage(DEC.on()?DEC.P3.ciel():L.ciel,0,0,W,H);\n    if(DEC.on())DEC.P3.sky(c,tm);")
rep("c.drawImage(L.loin,0,0,W,H);\n","c.drawImage(DEC.on()?DEC.P3.loin():L.loin,0,0,W,H);\n")
rep("function cloche(c,ang){c.save();","function cloche(c,ang){if(DEC.on()){DEC.P3.cloche(c,ang);return}c.save();")

# v3 : rebord de la Fonderie, beffroi et sol du Clocher refaits (perspective et pierre du pont)
rep("ctx.drawImage(FD.reb,0,0,W,H);","ctx.drawImage(DEC.on()?DEC.P2.reb():FD.reb,0,0,W,H);")
rep("c.drawImage(L.beffroi,0,0,W,H);if(DEC.on())","c.drawImage(DEC.on()?DEC.P3.beff():L.beffroi,0,0,W,H);if(DEC.on())")
rep("c.drawImage(L.sol,0,0,W,H);\n","c.drawImage(DEC.on()?DEC.P3.sol():L.sol,0,0,W,H);\n")

# v4 : le beffroi et sa cloche reculent (plateforme plus profonde)
rep("c.drawImage(DEC.on()?DEC.P3.beff():L.beffroi,0,0,W,H);","c.save();if(DEC.on())DEC.P3.recul(c);c.drawImage(DEC.on()?DEC.P3.beff():L.beffroi,0,0,W,H);")
rep("    cloche(c,bellAng());\n","    cloche(c,bellAng());c.restore();\n")

# v7 : le calque du beffroi a une marge en haut (toit entier)
rep("c.drawImage(DEC.on()?DEC.P3.beff():L.beffroi,0,0,W,H);","if(DEC.on())DEC.P3.drawBeff(c);else c.drawImage(L.beffroi,0,0,W,H);")

# v8 : brume vivante sur la mer de nuages (après le lointain)
rep("brumes(c,0,388,40,(tm*.012)%1);","if(DEC.on())DEC.P3.sea(c,tm);brumes(c,0,388,40,(tm*.012)%1);")
