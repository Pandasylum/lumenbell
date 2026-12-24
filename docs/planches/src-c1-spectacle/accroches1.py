[
# le Clocher : ses calques, pour recomposer un plan
("  return{build,prepare,draw,fanal:fanalDevant,","  return{_:{get L(){build();return L},pose:(c,l)=>pose(c,l),sky,mer,vieBeff,lum,front,K,LU,NUIT,XL,XR},build,prepare,draw,fanal:fanalDevant,"),
# la Fonderie : la caméra de la fin, ses outils
("cadre(c,t,CAM,SEC);fdRec();FDN.back();\n  {const k=Math.max(","cadre(c,t,AV.on&&AV.camF||CAM,SEC);fdRec();FDN.back();AV.on&&AV.fondF&&AV.fondF(c,t);\n  {const k=Math.max("),
("return{gerbeL,gouttes,rides,","return{_:{CORPS,pose,orig,heros,CAM,SEC,S,L,X0,Y0},gerbeL,gouttes,rides,"),
# le décor marqué du pont et de la Fonderie
("pBridge=()=>{pEns();return bgBridge}","pBridge=()=>{pEns();return AV.on&&AV.pont?AV.pont(bgBridge):bgBridge}"),
("return{build,mist,archGlow,","return{_:{dalles,rect,poly,FY,NY,LU,XL,XR,LAYER},build,mist,archGlow,"),
("pose(ctx,L.fond);QR.geo=","pose(ctx,L.fond);AV.on&&AV.marq&&AV.marq(ctx,0,t);QR.geo="),
("lave(t);\n","lave(t);AV.on&&AV.marq&&AV.marq(c,1,t);\n"),
("pose(c,L.reb);fdRebordAnim(t)","pose(c,L.reb);AV.on&&AV.marq&&AV.marq(c,2,t);fdRebordAnim(t)"),
# de l'intro au pont : l'entrée part du face-à-face, sans la marche
("function pose(t){const p=CORPS(t);p.t=t;p.nAv=1;p.fDer=p.bDer=t<T.arme+.065;","function pose(t){const e1=AV.on&&AV.e1,p=e1?e1.corps(CORPS,t):CORPS(t);p.t=t;p.nAv=1;p.fDer=p.bDer=!e1&&t<T.arme+.065;"),
("function scene(c,t){const p=pose(t);c.save();cadre(c,t,CAM,SEC);\n  c.drawImage(pFar(),0,0,W,H);BRD.sky(","function scene(c,t){const p=pose(t),e1=AV.on&&AV.e1;c.save();cadre(c,t,e1?e1.cam(CAM):CAM,e1?SEC.slice(6):SEC);\n  c.drawImage(pFar(),0,0,W,H);BRD.sky("),
("const u=t-t0-.01*o.h;if(u<0||u>.6)continue;","const u=t-t0-.01*o.h;if(u<0||u>.6||AV.on&&AV.e1&&t0<4.2)continue;"),
("T.pas.forEach((t0,i)=>{heurt(c,D,PAS[i],t-t0,","T.pas.forEach((t0,i)=>{if(!(AV.on&&AV.e1))heurt(c,D,PAS[i],t-t0,"),
("if(u>0&&u<.5&&i<5)FXN","if(u>0&&u<.5&&i<5&&!(AV.on&&AV.e1))FXN"),
("x=marche?-60+(PX+60)*cl(t/ARR):PX+recul(t)","x=marche?-60+(PX+60)*cl(t/ARR):PX+recul(t)+(AV.on&&AV.e1?AV.e1.dx(t):0)"),
("v=q=>Wd(CORPS(q).bt)","v=q=>Wd((AV.on&&AV.e1?AV.e1.corps(CORPS,q):CORPS(q)).bt)"),
# les villages de l'outro
("const z=1.14-.1*ez(p),x=480+30*(.5-p),y=300+16*p,","const[z,x,y]=AV.on&&AV.vcam?AV.vcam(p):[1.14-.1*ez(p),480+30*(.5-p),300+16*p],"),
("neige(c,t,.6);vign(c,.4)}","if(AV.on&&AV.val)AV.val(c,p,t,z,x,y,V2);neige(c,t,.6);vign(c,.4)}"),
("return Object.assign(O,{taille:statue,prepare,reste})","return Object.assign(O,{_:PLANS,taille:statue,prepare,reste})"),
# le combat : gestes de repos, coup encaissé, rayon du marteau
("r=ph===1?pont():ph===2?fonderie():tour()","r=AV.on&&AV.geste&&AV.geste(ph)||(ph===1?pont():ph===2?fonderie():tour())"),
("if(ph===1)feuCorps(c,r,p,t);c.restore();","if(ph===1)feuCorps(c,r,p,t);c.restore();AV.rig={r,p,s,X:ex+sx*s,Y:ey+sy*s};"),
("const o=DYN.garde(GST.clocher(col3Pose,ob));","const o=DYN.garde(GST.clocher(col3Pose,ob));if(AV.on&&AV.enc)AV.enc(o);"),
("k3rayon(c,L,kh,(u-T+CN3.rayon)/CN3.rayonD,1.05);","if(AV.on)kh.splice(0,2,...k.torse);k3rayon(c,L,kh,(u-T+CN3.rayon)/CN3.rayonD,1.05);"),
("return S&&S.k==='plant'&&S.kind!=='whip'?k.head.slice():null","return S&&S.k==='plant'&&S.kind!=='whip'?(AV.on?k.torse:k.head).slice():null"),
("  drawBoss();drawPlayer();","  AV.on&&AV.sol&&AV.sol(1);drawBoss();AV.on&&AV.apres&&AV.apres(1);drawPlayer();"),
("  drawBoss2();\n","  drawBoss2();AV.on&&AV.apres&&AV.apres(2);\n"),
("  drawBoss3();\n","  AV.on&&AV.sol&&AV.sol(3);drawBoss3();AV.on&&AV.apres&&AV.apres(3);\n"),
# décor abîmé (degats1.js)
("cren((x,u)=>{const h=25+u*8,","cren((x,u)=>{const D_=CFK.deg?CFK.dg.merlon(c,x):0;const h=25+u*8,"),
("{cl:nv?'#f6ecfb':'#dfe2fa',om:'#7a80ba'})});","{cl:nv?'#f6ecfb':'#dfe2fa',om:'#7a80ba'});if(D_)CFK.dg.fin(c,x)});"),
("cren(x=>poly(c,[[pj(x,FY+5)","cren(x=>CFK.dg.etat(x)>1||poly(c,[[pj(x,FY+5)"),
(".forEach(([x,y,w,h],i)=>{plaque(c,x,y,w,h,500+i,N,O,Li);",".forEach(([x,y,w,h],i)=>{if(CFK.deg&&Math.abs(x-712)<(CFK.deg>1?300:170)&&y<449)return;plaque(c,x,y,w,h,500+i,N,O,Li);"),
("const bloc=(x0,s,y)=>{c.save();c.translate(x0,0)","if(CFK.deg)CFK.dg.sol(c,{dalles,poly,FY,NY});const bloc=(x0,s,y)=>{c.save();c.translate(x0,0)"),
("};nt(-1);nt(1);\n    c.fillStyle='#e9ebff';c.beginPath();c.ellipse(398,-40,15,8,0,0,TAU);c.fill();","};if(CFK.deg>1)CFK.dg.toit(c,poly);else{nt(-1);nt(1);c.fillStyle='#e9ebff';c.beginPath();c.ellipse(398,-40,15,8,0,0,TAU);c.fill()}"),
("const F=K.banner,w=30,y0=146,h=104,","const F=K.banner,w=30,y0=146,h=CFK.deg>1&&x>500?62:104,"),
("pose(c,L.beff);vieBeff","pose(c,CFK.pose_(L,'beff',()=>bande(210,-82,588,430,beffroi,LB.dpr*Q.s)));vieBeff"),
("pose(c,L.sol);lum(c,t)","pose(c,CFK.pose_(L,'sol',()=>bande(XL,300,XR,540,terrasse,LB.dpr)));lum(c,t)"),
("for(let x=XL+8;x<XR;x+=14+r()*44){const h=6+r()*20,w=1.8+h*.07;","for(let x=XL+8;x<XR;x+=14+r()*44){const h=6+r()*20,w=1.8+h*.07;if(CFK.deg>1&&x>646&&x<796)continue;"),
("if(!reduce&&a<1.4&&amp>.2){","if(!reduce&&a<1.4&&amp>.2&&!(CFK.deg>1)){"),
]
