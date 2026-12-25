# (texte du jeu, texte de la planche) : chaque texte n'existe qu'une fois
[
# 1. le saut du Veilleur
("function heros(c,t){const [x,y,m]=place(t),g=GEST(t),N=LB.watcherTour(1);if(m){","function heros(c,t){if(AV.on&&AV.saut&&t>T.court-.02)return AV.saut(c,t);const [x,y,m]=place(t),g=GEST(t),N=LB.watcherTour(1);if(m){"),
# 2 à 5. le sol qui casse
("pBridge=()=>{pEns();return bgBridge}","pBridge=()=>{pEns();return AV.pont?AV.pont(bgBridge):bgBridge}"),
("c.drawImage(pBridge(),0,0,W,H);\n  const feu=","c.drawImage(pBridge(),0,0,W,H);AV.on&&AV.solE1(c,t);\n  const feu="),
("if(u>0&&u<1.6){c.save();c.translate(IMP,D+3);","if(AV.on)AV.apresE1(c,t);else if(u>0&&u<1.6){c.save();c.translate(IMP,D+3);"),
("const k=(1-ez((u-.6)/2.6))*ez(u/.08);if(k>0){let i=0;","const k=(1-ez((u-.6)/2.6))*ez(u/.08);if(k>0&&!AV.on){let i=0;"),
("abime(c,n)},P.LAYER))","abime(c,n);AV.on&&AV.froid(c,n)},P.LAYER))"),
#    rage : la braise est au fond des joints ouverts, entre les dalles déjà cassées ; un calque à part, qui s'éteint
("if(n>1){const pj=(x,y)=>P.LU[0]+","if(n>1&&!AV.braise){const pj=(x,y)=>P.LU[0]+"),
("[q[3][0]-2,q[3][1]+1.6]],'#150a1c');\n","[q[3][0]-2,q[3][1]+1.6]],AV.braise?AV.braise(k,i):'#150a1c');if(AV.braise)c.globalCompositeOperation='destination-out';\n"),
("['#6d4a62','#8d6472','#4a3050'][g%3])}return}","['#6d4a62','#8d6472','#4a3050'][g%3])}c.globalCompositeOperation='source-over';return}"),
("[lerp(q[3][0],q[2][0],.25+.5*HZ(i,8)),q[2][1]]);lit(c,[a,b,e],1.8,'#150a1c')}","[lerp(q[3][0],q[2][0],.25+.5*HZ(i,8)),q[2][1]]);if(AV.braise)c.globalCompositeOperation='source-over';lit(c,[a,b,e],AV.braise?1.5:1.8,AV.braise?AV.braise(k,i):'#150a1c')}if(AV.braise){c.globalCompositeOperation='source-over';return}"),
("G=c.createRadialGradient(0,0,16,0,0,r);G.addColorStop(0,'rgba(18,6,12,.84)')","G=c.createRadialGradient(0,0,16,0,0,r);if(AV.braise)return c.restore(),c.restore();G.addColorStop(0,'rgba(18,6,12,.84)')"),
("return{vide(){","return{sol,vide(){") if False else ("VIVANT.sol(1);drawBoss();","VIVANT.sol(1);AV.on&&AV.rageSol(ctx);drawBoss();"),
("return{rage,pont,fond,chocPont(","return{sol,vide(){for(const n in CUIT)delete CUIT[n]},rage,pont,fond,chocPont("),
("pose(c,L.sol);lum(c,t)","pose(c,L.sol);lum(c,t);AV.solTour&&AV.solTour(c,c=>pose(c,L.sol))"),
("if(t>T.choc){const u=t-T.choc,o=ez(u/.12),f=1-ez((u-2.6)/1.2);","if(AV.on)AV.apresE3(c,t);else if(t>T.choc){const u=t-T.choc,o=ez(u/.12),f=1-ez((u-2.6)/1.2);"),
("if(o.sous)o.sous();BRI(c);if(o.sol)o.sol();","if(o.sous)o.sous();BRI(c);AV.on&&AV.vif(c);if(o.sol)o.sol();"),
("if(lt>I){const u=lt-I,o=ez(u/.12),f=1-.5*ez((u-1)/1.5);","if(AV.on)AV.apresIntro(c,lt);else if(lt>I){const u=lt-I,o=ez(u/.12),f=1-.5*ez((u-1)/1.5);"),
# 6. les flammes de la rage, accrochées au dos du corps qui bouge
("if(P.rageF>.01){ctx.save();ctx.translate(X0,Y0);ctx.scale(s,s);COLFX.rageDerriere(ctx,tt,P.rageF);ctx.restore()}","if(P.rageF>.01&&!AV.on){ctx.save();ctx.translate(X0,Y0);ctx.scale(s,s);COLFX.rageDerriere(ctx,tt,P.rageF);ctx.restore()}"),
("if(ph===1)feuDos(k,M,t)};","if(ph===1)feuDos(k,M,t);else if(ph===2&&AV.on)AV.feuDos(k,M,t)};"),
("const X0=Q.bx+17+P.dx,Y0=Q.by+185*s+P.dy;\n  QR.front","const X0=Q.bx+17+P.dx,Y0=Q.by+185*s+P.dy;AV.rf=P.rageF;\n  QR.front"),
# 7. les tornades naissent de la lave
("fdTornade(ctx,x,gy+4,hh,ww,tt+h.at,d<0?1:1-v*v,true);","if(AV.on)AV.tornade(ctx,x,gy+4,hh,ww,tt+h.at,d);else fdTornade(ctx,x,gy+4,hh,ww,tt+h.at,d<0?1:1-v*v,true);"),
# 8. le bras de lave
("const lim=t<T.monte+.38;","const lim=t<T.monte+.38;AV.axe=[Wd(p.H),Wd(o.far)];"),
("x.lineWidth=74+e;x.strokeStyle='#000';x.beginPath();x.moveTo(a[0]-8,a[1]+80);x.lineTo(a[0]-8,a[1]+14);","x.lineWidth=(AV.on?60:74)+e;x.strokeStyle='#000';x.beginPath();if(AV.on&&e<30)x.moveTo(a[0]-26,a[1]+30);else{x.moveTo(a[0]-8,a[1]+80);x.lineTo(a[0]-8,a[1]+14)}"),
("function enduit(x,O,f,t){if(f>=1.35)return;","function enduit(x,O,f,t){if(f>=1.35)return;if(AV.on)return AV.enduit(x,O,f,t);"),
("&&p.Y<L+250){const w=t<T.monte+.1?26:96,","&&p.Y<L+250){if(AV.on){const q=ez((t-T.monte)/.45);c.save();AV.lac(c);AV.pied(c,lerp(Wd(o.far)[0]-20,O[0]-6,q),L-2,t-T.sort,t,1+.75*q,(t-T.bond+.02)/.12);c.restore()}const w=AV.on?0:t<T.monte+.1?26:96,"),
("gerbeL(c,430,L+7,m/.8,100,120,7,t,.35);","if(AV.on)AV.gerbe(c,448,L+7,m/.62,84,92,7,t);else gerbeL(c,430,L+7,m/.8,100,120,7,t,.35);"),
# la main devant le rebord : la même image du corps, déjà peinte, au lieu de tout redessiner une seconde fois
("c.rect(180,120,166,L-120);c.clip();const x=calque('a',c);","c.rect(180,120,166,L-120);c.clip();if(AV.on&&f<1.35&&AV.corps){colle(c,AV.corps);c.restore()}else{const x=calque('a',c);"),
("vers(x,c);enduit(x,O,f,t);colle(c,x);c.restore()}","vers(x,c);enduit(x,O,f,t);colle(c,x);c.restore()}}"),
("x.globalCompositeOperation='source-over'}colle(c,x)}else{","x.globalCompositeOperation='source-over'}AV.corps=x;colle(c,x)}else{"),
("gerbeL(c,366,L+6,u/.7,46,110,3,t,.5);gouttes(c,366,L-10,u,22,400,61);","if(AV.on){const X_=Wd(o.far)[0]-28;AV.gerbe(c,X_,L+7,(u+.07)/.42,40,120,3,t);gouttes(c,X_,L-6,u+.05,9,330,61)}else{gerbeL(c,366,L+6,u/.7,46,110,3,t,.5);gouttes(c,366,L-10,u,22,400,61)}"),
(".46*ez((t-TA-.05)/.35)*(1-ez((t-T.sort+.05)/.12))",".46*ez((t-TA-.05)/.35)*(1-ez((t-T.sort+(AV.on?.24:.05))/.12))"),
("gerbeL(c,470,L+6,u/.75,140,230,2,t,.6);gerbeL(c,520,L+10,(u-.06)/.8,190,100,4,t,.5);","if(AV.on)AV.arrache(c,u,t,T.ouvre-T.bond,X0);else{gerbeL(c,470,L+6,u/.75,140,230,2,t,.6);gerbeL(c,520,L+10,(u-.06)/.8,190,100,4,t,.5)}"),
("o.lan==null?1:o.lan,o.x==null?PX:o.x);BRD.front(t,c)","o.lan==null?1:o.lan,o.x==null?PX:o.x);AV.creuxSol&&AV.creuxSol(c);BRD.front(t,c)"),
#    le premier plan de lave, ses gerbes et ses coulures
("{gerbeL,gouttes,rides}=FONDE,L=QLAKE","{gouttes}=FONDE,rides=(c,...a)=>{c.save();if(AV.on)AV.lac(c);FONDE.rides(c,...a);c.restore()},gerbeL=(...a)=>AV.on?AV.gerbe(...a):FONDE.gerbeL(...a),L=QLAKE"),
("if(a[1]<L-10)X.coulee(","if(AV.on){if(a[1]<L-10&&i!==2&&i!==5)AV.coulure(c,a,w,t,i,(1-e)*ez((t-T.monte-.1)/.3))}else if(a[1]<L-10)X.coulee("),
(" ondul(c,t,ez((t-TA-.15)/.35),60*ez((t-T.monte-.25)/.5));"," if(!AV.on)ondul(c,t,ez((t-TA-.15)/.35),60*ez((t-T.monte-.25)/.5));"),
(" if(t<T.sort+.1){const a=ez((t-TA-.1)/.3);"," if(AV.on&&t<T.sort+.3){const a=ez((t-TA-.1)/.3);[T.lueur+.05,T.lueur+.5].forEach((b,i)=>{if(t>b)rides(c,lerp(690,366,ez((b-T.lueur)/(T.sort-T.lueur-.02))),t-b,.4)});AV.bosse(c,nx+16*ez((t-T.sort+.3)/.3),t,bat,a*(1-ez((t-T.sort-.02)/.2)),ez((t-T.sort+.25)/.25))}else if(t<T.sort+.1){const a=ez((t-TA-.1)/.3);"),
# la neige du Clocher tombe dans le lieu : la caméra la porte, un peu plus vite que le sol, au lieu de la laisser collée à l'écran
("BEL3.neige(c,tm);BEL3.vig(c);\n if(nuit>0)","if(AV.on)AV.flocons(c,tm,k,SEC,t);else BEL3.neige(c,tm);BEL3.vig(c);\n if(nuit>0)"),
("  c.restore();BEL3.neige(c,tm);BEL3.vig(c);\n  cadreFin","  c.restore();if(AV.on)AV.flocons(c,tm,reduce?{z:1,x:480,y:270}:CAM(t),SEC,t);else BEL3.neige(c,tm);BEL3.vig(c);\n  cadreFin"),
# 9. les mains de l'intro
("p.dos=DEF.ailes(C4B,lt,{x:34,y:-238,k:.86});","p.dos=DEF.ailes(C4B,lt,{x:34,y:-238,k:.86});const EM={CX,DECK,CS:CS_,A4,ZH,ZN,p};if(AV.on&&!devant)p.ry+=AV.creux(lt,A4);"),
("c.globalAlpha=1;if(!devant)d()}});","c.globalAlpha=1;if(!devant&&!(AV.on&&lt<A4.hisse-.1))d();AV.on&&AV.mains(c,lt,t,EM,0)}});"),
("if(!devant)for(const [at,Z,m] of [[A4.g1,ZH,-1],[A4.g2,ZN,1]])if(","if(AV.on)AV.mains(c,lt,t,EM,1);else if(!devant)for(const [at,Z,m] of [[A4.g1,ZH,-1],[A4.g2,ZN,1]])if("),
# 10. la neige sur lui
(" neigeSurW(c,o,t);"," if(AV.on){const E={corps,p,T,X3,CS,D};AV.neige(c,o,t,E);AV.paquets(c,o,t,E)}else neigeSurW(c,o,t);"),
# 11. le nuage de cendre
("k3nuee(c,tm,k3ez((q-.45)/.3)*(1-k3ez((q-fin-.1)/.4)));","if(AV.on)AV.nuee(c,tm,q,fin,H,a);else k3nuee(c,tm,k3ez((q-.45)/.3)*(1-k3ez((q-fin-.1)/.4)));"),
]
