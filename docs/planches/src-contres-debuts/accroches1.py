[
("return{build,mist,archGlow,","return{_:{dalles,FY,NY,LU,XL,XR,LAYER},build,mist,archGlow,"),
# la rage : la pose, les jambes, ce qui est peint sous lui et par-dessus
("  DYN.cam(G,1);\n","  DYN.cam(G,1);if(CD.on)CD.geant.cam(ctx,CD.u);\n"),
("dx+=R.dx*COL_S;","let rotC=0;if(CD.on){const q=CD.geant.corps(R,CD.u);dy=q.dy;dx=0;rotC=q.rot}dx+=R.dx*COL_S;"),
("ctx.save();ctx.translate(X0,Y0);ctx.scale(s,s);\n  const rig=GST.dessine(ctx,{lean:p[0]","if(CD.on)CD.geant.jambes(legs,CD.u);ctx.save();ctx.translate(X0,Y0);ctx.rotate(rotC);ctx.scale(s,s);\n  const rig=GST.dessine(ctx,{lean:p[0]"),
("  drawRpEvents(rig,toW,X0,Y0,s);","  if(!CD.on)drawRpEvents(rig,toW,X0,Y0,s);"),
("  drawBoss();drawPlayer();","  if(CD.on)CD.geant.sous(ctx,CD.u);drawBoss();if(CD.on)CD.geant.sur(ctx,CD.u);if(!(CD.on&&CD.geant.heros(ctx,CD.u)))drawPlayer();"),
("SRT.bague();drawBarrier","if(!CD.on)SRT.bague();drawBarrier"),
# l'ultime : la scène de fin, à son instant à elle
("const p=pose(t),q=t-T.frappe;c.save();cadre(c,t,CAM,SEC);","const p=pose(t),q=t-T.frappe,cu=CD.u;c.save();if(CD.on)CD.lame.cam(c,cu);cadre(c,t,CAM,SEC);"),
("c.drawImage(pBridge(),0,0,W,H);BRD.lum(reduce?0:G.time,c,0,feuSol()","if(CD.on)CD.lame.pont(c,cu);else c.drawImage(pBridge(),0,0,W,H);BRD.lum(reduce?0:G.time,c,0,feuSol()"),
("  if(q>=0)BREACH.draw(q);","  if(CD.on)CD.lame.sous(c,cu);if(q>=0)BREACH.draw(q);"),
("const g=COLOSSE.vif(c,p);c.restore();\n  const co=Wd(g.coeur),A=(x,y)=>Wd(g.A(x,y));\n  BLES.chute(c,G,","let g;if(CD.on)CD.lame.corps(c,x=>{g=COLOSSE.vif(x,p)},cu,t,()=>g,()=>COLOSSE.os(pose(FP.coup)));else g=COLOSSE.vif(c,p);c.restore();\n  const co=Wd(g.coeur),A=(x,y)=>Wd(g.A(x,y));\n  BLES.chute(c,G,"),
("LAN=heros(c,t);","LAN=CD.on&&CD.lame.heros(c,cu)||heros(c,t);if(CD.on)CD.lame.devant(c,cu,co);"),
("if(t<T.tir+.06)charge(c,LAN","if(t<T.tir+.06&&!(CD.on&&cu>.62))charge(c,LAN"),
("if(t>T.tir&&t<T.fini+.16){const a=1-Math.pow(1-cl((t-T.tir)/(T.coup-T.tir)),1.6),f=cl((t-T.tir)/.06)*(1-ez((t-T.fini+.04)/.18)),P=A(","if(!CD.on&&t>T.tir&&t<T.fini+.16){const a=1-Math.pow(1-cl((t-T.tir)/(T.coup-T.tir)),1.6),f=cl((t-T.tir)/.06)*(1-ez((t-T.fini+.04)/.18)),P=A("),
("c.lineTo(x,top-56);c.stroke();fanion(c,x,top-56,K.flag,t,2+i*1.7,'#7d5068');","if(!(CD.coupe&&i)){c.lineTo(x,top-56);c.stroke();fanion(c,x,top-56,K.flag,t,2+i*1.7,'#7d5068')}"),
("jaw,hurt:G.recoil>.3,","jaw,hurt:!CD.on&&G.recoil>.3,"),
# l'éclair blanc du coup : la pierre frappe sans blanchir tout le corps
("flash:Math.max(o.flash||0,u>=0&&u<.06?.55:0)","flash:Math.max(o.flash||0,!CD.on&&u>=0&&u<.06?.55:0)"),
]
