[
# la rage : la pose, les jambes, ce qui est peint sous lui et par-dessus
("  DYN.cam(G,1);\n","  DYN.cam(G,1);if(CD.on)CD.bras.cam(ctx,CD.u);\n"),
("dx+=R.dx*COL_S;","let rotC=0;if(CD.on){const q=CD.bras.corps(R,CD.u);dy=q.dy;dx=0;rotC=q.rot}dx+=R.dx*COL_S;"),
("ctx.save();ctx.translate(X0,Y0);ctx.scale(s,s);\n  const rig=GST.dessine(ctx,{lean:p[0]","if(CD.on)CD.bras.jambes(legs,CD.u);ctx.save();ctx.translate(X0,Y0);ctx.rotate(rotC);ctx.scale(s,s);\n  const rig=GST.dessine(ctx,{lean:p[0]"),
("  drawRpEvents(rig,toW,X0,Y0,s);","  if(!CD.on)drawRpEvents(rig,toW,X0,Y0,s);"),
("  VIVANT.sol(1);drawBoss();VIVANT.apres(1);MARQUES.chocPont();drawPlayer();","  if(CD.on)CD.bras.sous(ctx,CD.u);VIVANT.sol(1);drawBoss();if(!CD.on)VIVANT.apres(1);MARQUES.chocPont();if(CD.on)CD.bras.sur(ctx,CD.u);if(!(CD.on&&CD.bras.heros(ctx,CD.u)))drawPlayer();"),
("SRT.bague();drawBarrier","if(!CD.on)SRT.bague();drawBarrier"),
# l'ultime : le géant dans la scène de fin
("const p=pose(t),q=t-T.frappe;c.save();cadre(c,t,CAM,SEC);","const p=pose(t),q=t-T.frappe,cu=CD.u,ge=CD.on&&CD.geant;c.save();if(ge)ge.cam(c,cu);cadre(c,t,ge?ge.camera(CAM,cu):CAM,ge?SEC.filter(s=>s[0]>2.5):SEC);"),
("  if(q>=0)BREACH.draw(q);","  if(ge)ge.sous(c,cu);if(q>=0)BREACH.draw(q);"),
("\n  c.translate(X0,D);c.scale(S,S);const g=COLOSSE.vif(c,p);c.restore();","\n  c.translate(X0,D);c.scale(S,S);if(ge)ge.vol(c,cu,p,S);const g=ge?ge.corps(c,x=>COLOSSE.vif(x,p),cu):COLOSSE.vif(c,p);c.restore();"),
("LAN=heros(c,t);","if(ge){ge.sur(c,cu);if(!ge.heros(c,cu))LAN=heros(c,t)}else LAN=heros(c,t);"),
("if(t<T.tir+.06)charge(c,LAN","if(t<T.tir+.06&&!ge)charge(c,LAN"),
("if(t>T.tir&&t<T.fini+.16){const a=1-","if(!ge&&t>T.tir&&t<T.fini+.16){const a=1-"),
("if(t>T.coup+.05&&t<T.fini)rouleau","if(!ge&&t>T.coup+.05&&t<T.fini)rouleau"),
("  heurt(c,D,X0+112*S,t-T.pas-.06,.7,31);","  if(!ge)heurt(c,D,X0+112*S,t-T.pas-.06,.7,31);"),
("jaw,hurt:G.recoil>.3,","jaw,hurt:!CD.on&&G.recoil>.3,"),
# l'éclair blanc du coup : la pierre frappe sans blanchir tout le corps
("flash:Math.max(o.flash||0,u>=0&&u<.06?.55:0)","flash:Math.max(o.flash||0,!CD.on&&u>=0&&u<.06?.55:0)"),
]
