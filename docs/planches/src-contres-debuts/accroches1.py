[
# la rage 2 : il quitte le sol, même quand un geste du jeu tient ses pieds
("sy=((dp?lerp(WY,au[1],dp):WY)-ey)/s;E.p=garde(p,WX,WY);","sy=((dp?lerp(WY,au[1],dp):WY)-ey)/s+(ph===1&&CD.on&&CD.k==='po2'?CD.R().vol(p,CD.u)/s:0);E.p=garde(p,WX,WY);"),
# la rage : la pose, les jambes, ce qui est peint sous lui et par-dessus
("  DYN.cam(G,1);\n","  DYN.cam(G,1);if(CD.on)CD.R().cam(ctx,CD.u);\n"),
("dx+=R.dx*COL_S;","let rotC=0;if(CD.on){const q=CD.R().corps(R,CD.u);dy=q.dy;dx=0;rotC=q.rot}dx+=R.dx*COL_S;"),
("ctx.save();ctx.translate(X0,Y0);ctx.scale(s,s);\n  const rig=GST.dessine(ctx,{lean:p[0]","if(CD.on)CD.R().jambes(legs,CD.u);ctx.save();ctx.translate(X0,Y0);ctx.rotate(rotC);ctx.scale(s,s);\n  const rig=GST.dessine(ctx,{lean:p[0]"),
("  drawRpEvents(rig,toW,X0,Y0,s);","  if(CD.on)CD.apres(ctx,rig,toW,s);else drawRpEvents(rig,toW,X0,Y0,s);"),
("  VIVANT.sol(1);drawBoss();VIVANT.apres(1);MARQUES.chocPont();drawPlayer();","  if(CD.on)CD.R().sous(ctx,CD.u);if(!(CD.on&&CD.k==='po2'&&CD.u>=.98))VIVANT.sol(1);drawBoss();if(!CD.on)VIVANT.apres(1);if(!(CD.on&&CD.k==='po2'&&CD.u>=.98))MARQUES.chocPont();if(CD.on)CD.R().sur(ctx,CD.u);if(!(CD.on&&CD.R().heros(ctx,CD.u)))drawPlayer();"),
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
# le corps casse pour de vrai, au point touché : les crans du jeu, une moitié par coup
("return{vif,os,voute,draw,","return{outils:()=>({PLC,ouvreP,arrache,cuit,sans,fente,breche,BASE,SP:()=>SP,CR}),vif,os,voute,draw,"),
("if(!sil&&j>.5){c.fillStyle='#5a120e';c.beginPath();c.moveTo(-76,-204);","if(!sil&&CD.on&&PLAIES.la)PLAIES.gueule(c,j);else if(!sil&&j>.5){c.fillStyle='#5a120e';c.beginPath();c.moveTo(-76,-204);"),
("if(!sil&&j>.5){const G=(L,col)=>{","if(!sil&&CD.on&&PLAIES.la)PLAIES.gueule(c,j);else if(!sil&&j>.5){const G=(L,col)=>{"),
("SP=jeu(n);try{const g=libre","SP=CD.on&&CD.k==='pu'?CD.geant.etat(jeu,n):jeu(n);if(CD.on)SP=PLAIES.sur(SP,CD.plaies());try{const g=libre"),
("{const T=BLES.T,G=BLES.G;for(const k in BLES.CRAN)","{const T=S.T||BLES.T,G=BLES.G;for(const k in BLES.CRAN)"),
("n=BLES.CRAN[k],L=COLOSSE.eclats(n);","n=BLES.CRAN[k],L=(S.sel||(q=>q))(COLOSSE.eclats(n));"),
("else if(z>=0){c.fillStyle='rgba(8,4,22,.38)'","else if(z>=0&&!(S.trou&&S.trou(x*s,i))){c.fillStyle='rgba(8,4,22,.38)'"),
("      c.translate(x,y);c.rotate(r);c.translate(-C[0],-C[1]);","      if(S.trou&&z>=0){const h=S.trou(x*s,i);y+=h/s;r+=h*.008}c.translate(x,y);c.rotate(r);c.translate(-C[0],-C[1]);"),
("  BLES.chute(c,G,{pt:g.A,hpt:g.T,fa:{W:g.loin},na:{W:g.proche}},Wd,S,D+20*S,false);","  {const rg_={pt:g.A,hpt:g.T,fa:{W:g.loin},na:{W:g.proche}},ch_=o=>BLES.chute(c,o,rg_,Wd,S,D+20*S,false);if(ge)ge.chutes(cu,ch_,HOLE_X);else ch_(G)}"),
# la Fonderie, rage : le creuset poussé par l'esprit (fonderie1.js)
("function fdCr1(t,sw){","fdCr1.jeu=(t,sw)=>fdCr1(t,sw,1);function fdCr1(t,sw,jeu_){if(CD.on&&!jeu_&&Q&&Q.cn)return CD.fonte.cr(t-1.05);"),
("function fdPoseRip(o,c){","function fdPoseRip(o,c){if(CD.on)return CD.fonte.pose(o,c);"),
("function fdCr2(t){","function fdCr2(t){if(CD.on&&Q&&Q.cn)return CD.fonte.cr(t-1.05);"),
("function fdFx2(c,t,tt,g,F0,K,LF){","function fdFx2(c,t,tt,g,F0,K,LF){if(CD.on)return CD.fonte.fx(c,t,tt,g,F0,K,LF);"),
("function fdFx1(c,t,tt,g,F,K,LF){","function fdFx1(c,t,tt,g,F,K,LF){if(CD.on)return CD.fonte.fx(c,t,tt,g,F,K,LF);"),
("  DYN.cam(Q,2);\n","  DYN.cam(Q,2);if(CD.on)CD.fonte.cam(ctx,CD.fonte.u);\n"),
("  drawBoss2();VIVANT.apres(2);","  if(CD.on)CD.fonte.sous(ctx,CD.fonte.u);drawBoss2();VIVANT.apres(2);"),
("SP=jeu(n);try{const q=posture","SP=CD.on&&(CD.k==='fo'||CD.k==='fo2')?CD.fonte.etat(jeu,n):jeu(n);if(CD.on)SP=PLAIES.sur(SP,CD.plaies());try{const q=posture"),
("pBridge=()=>{pEns();return bgBridge}","pBridge=()=>{pEns();return CD.bras.pont(bgBridge)}"),
# rage 2 du pont : soulevé, ses flammes du sol meurent, elles ne le suivent pas en l'air
("function rageSol(c,t,f){if(!(f>.01))return;","function rageSol(c,t,f){if(CD.on&&CD.k==='po2')f*=1-LB.grands.w(CD.u,.9,1.04);if(!(f>.01))return;"),
("for(const [n,q] of [p.F,p.P].entries()){const y=Math.min(-1,q[1]+(n?25:35));","if(!(CD.on&&CD.k==='po2'&&CD.u>=.94+.12))for(const [n,q] of [p.F,p.P].entries()){if(CD.on&&CD.k==='po2'&&CD.u>.94)c.globalAlpha=1-(CD.u-.94)/.12;const y=Math.min(-1,q[1]+(n?25:35));"),
# où sa main est dessinée, corps penché compris
("return{lx,ly,shake:rm?0:(A.shake||0)*ZR*sc}","{const h=g.hand||[46,-66];LB.prise=[G.X+h[0]*G.SX*cr-h[1]*G.SY*sr,G.Y+h[0]*G.SX*sr+h[1]*G.SY*cr,cr,sr,G.SX,G.SY,G.X,G.Y,G.R]}return{lx,ly,shake:rm?0:(A.shake||0)*ZR*sc}"),
]
