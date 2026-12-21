# ---- décor ----
rep("  return{build,mist,archGlow,sky,front};",rd('decor.js')+"  return{build,mist,archGlow,sky,front,D2};")
# ---- Colosse : touches, liseré, coudes, poings, ailes, couronne ----
rep("  function tr(c,d,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(P(d))}\n  function feu(",
 rd('perso.js')+"  function tr(c,d,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(P(d))}\n  function feu(")
rep("plans.forEach(([d2,col,f])=>{c.save();if(f)c.filter=`blur(${f*K}px)`;c.fillStyle=col;c.fill(P(d2));c.restore()});c.restore();return p}",
 "plans.forEach(([d2,col,f])=>{c.save();if(f)c.filter=`blur(${f*K}px)`;c.fillStyle=col;c.fill(P(d2));c.restore()});c.restore();if(AP.c)touches(c,p,d);return p}")
rep("x.globalCompositeOperation='source-in';x.fillStyle=LIS.col;x.fillRect(0,0,e.width,e.height);LIS.S.set(img,e)",
 "x.globalCompositeOperation='source-in';x.fillStyle=LIS.col;if(AP.c)x.fillStyle=lisere(x,e);x.fillRect(0,0,e.width,e.height);LIS.S.set(img,e)")
rep("  let SP=null;\n","  let SP=null;\n"+rd('col2.js'))
rep("    c.fillStyle=FER;c.beginPath();c.arc(E[0],E[1],15,0,TAU);c.fill();","    if(AP.c){coude(c,S,E,W,n,far);return {S,E,W,an:a2}}\n    c.fillStyle=FER;c.beginPath();c.arc(E[0],E[1],15,0,TAU);c.fill();")
rep("  function couronne(c,ph,warm,fz){fz=fz==null?1:fz;","  function couronne(c,ph,warm,fz){fz=fz==null?1:fz;if(AP.c)return couronne2(c,ph,warm,fz);")
rep("const k=(loin?1:0)+'|'+(ronge?1:0);return AILES3[k]||ailes3(ronge?1:0)[k]}","const k=(loin?1:0)+'|'+(ronge?1:0);if(AP.c)return AILES3['n'+k]||(AILES3['n'+k]=aile2(!!loin,!!ronge));return AILES3[k]||ailes3(ronge?1:0)[k]}")
rep("  function draw(c,o){\n    if(!SP)build();","  function draw(c,o){\n    SP=SPS[AP.c]||null;if(!SP){build();if(AP.c)build2();SPS[AP.c]=SP}")
rep("  function rageDerriere(","  /* planche */\n  function rageDerriere(") if s.count("  function rageDerriere(")==1 else None
# ---- Veilleur ----
rep("    if(!fla){c.save();c.clip(CP[0]);c.fillStyle=P.lit;c.fill(CP[1]);c.fillStyle=P.sh;c.fill(CP[2]);c.fillStyle=P.lit;c.fill(Pd(capeLit2));c.restore()}",
 "    if(!fla){c.save();c.clip(CP[0]);c.fillStyle=P.lit;c.fill(CP[1]);c.fillStyle=P.sh;c.fill(CP[2]);c.fillStyle=P.lit;c.fill(Pd(capeLit2));if(AP.v&&!Wh)cape2(c,o.cw||0,o.cv||0,rim);c.restore()}")
rep("    pc(c,B9.belt,P.belt,[B9.beltHi,P.beltHi]);","    if(AP.v&&!Wh)robe2(c,rim);\n    pc(c,B9.belt,P.belt,[B9.beltHi,P.beltHi]);")
rep("    pc(c,B9.hood,P.hood,[B9.hoodLit,P.lit,B9.hoodSh,P.hoodSh]);tr(c,B9.trim,P.trim,3);","    pc(c,B9.hood,P.hood,[B9.hoodLit,P.lit,B9.hoodSh,P.hoodSh]);if(AP.v&&P===PAL.n)cap2(c);tr(c,B9.trim,P.trim,3);if(AP.v&&P===PAL.n)trim2(c);")
rep("  const RIM=[1.3,-.9];",rd('veil2.js')+"  const RIM=[1.3,-.9];")
rep("    c.strokeStyle=P.armLit;c.lineWidth=1.6*k;path(0,-3.4*k);c.stroke();","    c.strokeStyle=P.armLit;c.lineWidth=1.6*k;path(0,-3.4*k);c.stroke();if(AP.v&&P===PAL.n){c.strokeStyle='rgba(8,6,30,.4)';c.lineWidth=2.6*k;path(-.4*k,3*k);c.stroke();c.strokeStyle='rgba(255,206,130,'+(.3+.5*rim)+')';c.lineWidth=1.5*k;path(.6*k,-4.2*k);c.stroke()}")
# ---- sort ----
rep("function flameShape(front,al,wide,M0){",rd('sort2.js')+"function flameShape(front,al,wide,M0){if(AP.s)return jet2(ctx,M0||colMouthW,front,20+wide*50,reduce?0:G.time,al);")
rep("function drawFendu(){\n","function drawFendu(){\n  if(AP.s)return fendu2();\n")
rep("  for(const r of G.rings){\n    const u=1-r.life/r.max;\n    ctx.save();ctx.globalAlpha=1-u;COLFX.etoile(ctx,r.x,r.y,24+90*u","  if(AP.s)parade2();else for(const r of G.rings){\n    const u=1-r.life/r.max;\n    ctx.save();ctx.globalAlpha=1-u;COLFX.etoile(ctx,r.x,r.y,24+90*u")
rep("  const b=G.boss,C=VFX.cometes,tm=reduce?0:G.time;","  if(AP.s)return cometes2();\n  const b=G.boss,C=VFX.cometes,tm=reduce?0:G.time;")
# ---- image ----
rep("  ctx.drawImage(pFar(),0,0,W,H);\n  BRD.sky(reduce?0:G.time);BRD.mist(reduce?0:(G.time*.012)%1);","  const N2=BRD.D2,tn=reduce?0:G.time;if(AP.d)N2.go();\n  if(AP.d){ctx.drawImage(N2.far(),0,0,W,H);N2.sky(tn)}else{ctx.drawImage(pFar(),0,0,W,H);BRD.sky(tn)}BRD.mist(reduce?0:(G.time*.012)%1);")
rep("  ctx.drawImage(pBridge(),0,0,W,H);\n  BRD.front(reduce?0:G.time,G.ix||0);drawSombre();fxNuit(G.flash);","  if(AP.d){ctx.drawImage(N2.bri(),0,0,W,H);N2.sol(tn,G.ix||0,AP.s?feuSol():0,lanSol());N2.front(tn)}else{ctx.drawImage(pBridge(),0,0,W,H);BRD.front(tn,G.ix||0)}drawSombre();fxNuit(G.flash);")
rep("  ctx.drawImage(pVig(),0,0,W,H);\n  fxBlesse(G.hurt);","  ctx.drawImage(AP.d?N2.vig():pVig(),0,0,W,H);\n  fxBlesse(G.hurt);")
