/* ===== Colosse, phase II (Fonderie), rage (idée de Kevin, 25 déc.) : l'esprit pousse le creuset de la pointe de son bâton, il roule sur son rail et cogne le Colosse, qui part dans le four ; le tir du Veilleur tranche un câble, le palan file, et la cuve tombe sur lui de tout son poids.
   Le métal coule à côté, dans le lac : c'est la fonte de la cuve qui le blesse, jamais le feu. u : secondes depuis le départ du contre ; le dégât du jeu reste à 1,75. ===== */
CD.fonte=(()=>{const{cl,sm,eo,lp,w,HZ,sec,braises}=LB.grands,TAU=Math.PI*2,PI=Math.PI,T={pousse:.46,cogne:.74,four:.9,tire:1.5,tombe:1.75,jette:3.9,fin:4.85},REP=584,LOIN=800;
 const D2=()=>CD.k==='fo2',E1={K:2.15,sol:QFLOOR-2,L:60,ne:[0,.26],part:[1.15,1.75],cour:.1,cles:[[0,22,-106,-1.7,0,.3,1,214],[.3,-2,-104,-2.5,-.24,.6,1.6,204],[.36,-2,-104,-2.55,-.25,.5,1.4,204],[T.pousse,30,-106,-.72,.2,1.7,5,226,1],[T.cogne-.06,46,-108,-.62,.3,2,6,292],[1,46,-106,-.66,.24,.9,2.6,298],[2,38,-108,-.9,.1,.3,1,296]]},
 E2={K:2.5,sol:QFLOOR-2,L:56,ne:[0,.24],part:[1.2,1.8],cour:0,cles:[[0,18,-104,-1.6,0,.3,1,214],[.28,-14,-96,-.5,-.26,.7,1.8,186],[.46,-20,-94,-.42,-.32,.6,1.6,178],[T.cogne,50,-92,-.3,.36,2.4,7,356,1],[.92,54,-92,-.28,.4,1.6,5,374],[1.2,44,-98,-.5,.2,.7,2,374],[2,34,-104,-.9,.1,.3,1,372]]};let E=E1;
 const FER=['#24132e','#5e3050','#a4566a','#ffc08c'],BRI=['#2a1636','#54304c','#7d4a58','#b57668'],FEU=['#d4501f','#ff9a35','#ffe08a'];
 const poly=(c,P,col)=>{c.fillStyle=col;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};
 /* le creuset, dans le repère de la maquette */
 const POSE_=[944,436],ANG=-2.02;/* où la cuve s'arrête : sur sa nuque */
 const repos=()=>{const g=fdCr1.jeu(99,0);return g};
 /* rage 2 : le creuset vide pend à son dernier câble ; le choc fait plier le rail, il file vers le Colosse, puis il tombe */
 const deca=(g,dx)=>{const m=p=>[p[0]+dx,p[1]];return{...g,X:g.X+dx,cab:g.cab.map(([a,b,k])=>[m(a),m(b),k]),cuve:{...g.cuve,C:m(g.cuve.C)}}};
 const pend=u=>{const k=w(u,T.four+.04,1.44),v=Math.max(0,u-T.cogne);return deca(fdCr1.jeu(99,(u<T.cogne?.02*Math.sin(u*5):.34*Math.exp(-v*1.1)*Math.sin(v*9))),(LOIN+26-REP)*Math.pow(k,1.35)-22*Math.max(0,u-1.44>0?Math.sin(PI*w(u,1.44,1.6)):0))};
 function cr2(u){const d=u-T.tire;if(d<0)return{...pend(u),devant:u>.12&&!(D2()&&u>.67&&u<1.42)/* l'esprit passe devant la cuve : jamais elle sur son visage */,filet:0,cut:[LOIN+74,Y_C]};const g=pend(T.tire-.001),q=w(u,T.tire+.02,T.tombe),v=u-T.tombe,B=g.cab[0][0],s_=Math.sin(d*9)*.5*Math.exp(-d*1.5),mou=[[B,[B[0]+Math.sin(s_)*30,B[1]+46],0]];let C,ang;
  if(v<0){C=[lp(g.cuve.C[0],POSE_[0],q),lp(g.cuve.C[1],POSE_[1],q*q)];ang=lp(g.cuve.ang,ANG,Math.pow(q,1.2))}else{const r=Math.abs(Math.sin(v*9))*Math.exp(-v*5);C=[POSE_[0]-6*w(v,0,2),POSE_[1]-24*r+tremble(u)*2.4-10*sm(w(u,3.2,3.85))];ang=ANG+.2*Math.sin(v*12)*Math.exp(-v*4)+tremble(u)*.012}
  return{X:g.X,Y:300,cab:mou,cuve:u<T.jette?{C,ang,S:.86,plein:false}:null,devant:u<4.3&&!(D2()&&u>.67&&u<1.42),filet:0,cut:[LOIN+74,Y_C]}}
 const Y_C=222;
 function cr(u){if(D2())return cr2(u);if(u>=T.tire)return fdCr1.jeu(u+1.05,0);const t=u+1.05,g0=repos();
  const X=fdKv(u,[[0,REP],[T.pousse-.02,REP]]),k=w(u,T.pousse,T.cogne),x=u<T.pousse?REP:u<T.cogne?lp(REP,LOIN,Math.pow(k,1.25)):u<T.jette?LOIN-34*Math.sin(PI*w(u,T.cogne,T.cogne+.5))*(1-.3*k):lp(LOIN,REP,sm(w(u,T.jette+.05,T.fin)));
  const Y=300,S=.86,bal=u<T.pousse?-.04*Math.sin(u*5):u<T.cogne?lp(.02,-.42,sm(k*1.6))+.62*Math.pow(k,5):.3*Math.exp(-(u-T.cogne)*3)*Math.cos((u-T.cogne)*11);
  const A=[x-48,175],Bp=[x+48,175],d=u-T.tire,rot=(q,a,C)=>[C[0]+q[0]*Math.cos(a)-q[1]*Math.sin(a),C[1]+q[0]*Math.sin(a)+q[1]*Math.cos(a)];
  if(d<0){const C=[x,Y],b=q=>rot(q,bal,C);return{X:x,Y,cab:[[Bp,b([52,-46]),1],[A,b([-52,-46]),1]],cuve:{C,ang:bal,S,plein:true},devant:u>.12&&!(D2()&&u>.67&&u<1.42)/* l'esprit passe devant la cuve : jamais elle sur son visage */,filet:0,cut:[x-50,Y-68]}}
  let C,ang,ten=1;const q=w(u,T.tire+.03,T.tombe),v=u-T.tombe;
  if(v<0){C=[lp(LOIN,POSE_[0],q),lp(Y,POSE_[1],q*q)];ang=lp(0,ANG,Math.pow(q,1.2))}
  else if(u<T.jette){const r=Math.abs(Math.sin(v*9))*Math.exp(-v*5);C=[POSE_[0]-6*w(v,0,2),POSE_[1]-24*r+tremble(u)*2.4-10*sm(w(u,3.2,3.85))];ang=ANG+.2*Math.sin(v*12)*Math.exp(-v*4)+tremble(u)*.012;ten=0}
  else{const z=w(u,T.jette,T.fin),e=sm(z),f=g0.cuve;C=[lp(POSE_[0]-6,f.C[0],e)-60*Math.sin(PI*z)*(1-z),lp(POSE_[1]-10,f.C[1],eo(z*1.7))-70*Math.sin(PI*Math.min(1,z*1.3))*(1-z)];ang=lp(ANG,f.ang,e)+.5*Math.sin(z*9)*(1-z)}
  const P=rot([52*S,-46*S],ang,C),L=[-52*S,-46*S],G=rot(L,ang,C),s_=Math.sin(d*9)*.5*Math.exp(-d*1.5),mou=ten?0:1;
  const cab=[[A,[A[0]+Math.sin(s_)*34,175+Math.cos(s_)*34],0]];if(mou){const m=[(Bp[0]+P[0])/2+26,(Bp[1]+P[1])/2+10];cab.push([Bp,m,0],[m,P,1])}else cab.push([Bp,P,1]);
  return{X:x,Y,cab,cuve:{C,ang,S,plein:u<T.tombe+.5},devant:u<4.3&&!(D2()&&u>.67&&u<1.42),filet:0,cut:[LOIN-50,Y-68],bec:rot([-78*S,-54*S],ang,C),gueule:rot([-10,-58*S],ang,C)}}
 const tremble=u=>u>2.6&&u<T.jette?Math.sin(u*47)*sm(w(u,2.6,3.6)):0;
 /* ce qu'il subit, coup par coup */
 function pose(o,c){const u=c.t,a=w(u,T.cogne,T.cogne+.06),bas=eo(w(u,T.four+.02,1.32)),v=u-T.tombe,ec=v<0?0:Math.min(1,v/.05),le=sm(w(u,T.jette-.12,T.jette+.35)),fin=sm(w(u,4.5,5.4)),j=(1-le);
  const re=u<T.cogne?0:eo(w(u,T.cogne,T.four))*(1-.8*sm(w(u,1.1,1.6))),cr_=u<T.cogne?sm(w(u,.2,T.cogne)):0;
  o.rage=u<T.cogne?1:0;o.rageF=u<T.cogne?.8:0;o.tornade=0;o.fissure=Math.max(.4,u<T.cogne?1:1.1*Math.exp(-(u-T.cogne)*2),v<0?0:1.2*Math.exp(-v*.8));
  o.dx+=74*re*j+(v>=0?Math.sin(u*70)*9*Math.exp(-v*6):0);o.dy+=(118*bas+24*ec)*j-14*tremble(u)*0-26*Math.sin(PI*w(u,T.jette-.1,T.jette+.6));
  o.lean=-.12*cr_-.34*a*(1-bas)*j+.1*bas*(1-ec)*j+.5*ec*j-.3*Math.sin(PI*w(u,T.jette-.05,4.5));
  o.tete=-.2*cr_-.62*a*(1-bas)*j+(-.42*sm(w(u,1.3,1.55))*(1-ec)+.82*ec)*j+tremble(u)*.03;
  o.plie=(.5*bas+.5*ec)*j;o.jaw=u<T.cogne?6*cr_:u<1.2?18:v<0?14:v<.5?20:lp(6,16,w(u,2.8,T.jette))*j+18*Math.sin(PI*w(u,T.jette-.1,4.6));
  o.off=[-62-50*cr_-40*a*(1-bas)+30*ec*j,92-70*cr_-90*a*(1-bas)*j+10*ec*j-150*Math.sin(PI*w(u,T.jette-.25,4.4))];o.nn=[20*cr_-10*ec*j,-20*cr_-50*a*(1-bas)*j-8*ec*j-120*Math.sin(PI*w(u,T.jette-.25,4.4))];
  o.flap=-.6*ec*j;o.wA=-(.5*a*(1-bas)+.95*ec)*j;o.wS=1-.12*ec*j;o.eteint=.5*ec*j*(1-w(u,2.6,3.8));o.flash=0;o.griffe=.55}
 /* le four garde la trace : briques parties, feu couvert dans le trou */
 const TROU=[[-30,-16],[-20,-19],[-6,-22],[9,-19],[20,-21],[31,-13],[35,-2],[29,7],[32,16],[17,21],[4,17],[-9,22],[-22,17],[-33,8],[-29,-3]],OX=757,OY=163;
 function decor(c,u){if(u<T.four&&!D2())return;const q=D2()?1+.22*eo(w(u,T.four,T.four+.07)):eo(w(u,T.four,T.four+.07));c.save();c.translate(OX,OY);c.scale(q,q);poly(c,TROU.map(p=>[p[0]*1.08,p[1]*1.1]),'#1c0c22');c.save();c.beginPath();TROU.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.clip();const G=c.createRadialGradient(4,16,2,4,10,40);G.addColorStop(0,'#c65a2a');G.addColorStop(.45,'#6a2526');G.addColorStop(1,'#23102a');c.fillStyle=G;c.fillRect(-45,-35,90,70);
  /* l'épaisseur du mur */for(let i=0;i<9;i++){const x=-34+i*8.4,y=-22+4*HZ(i,3);poly(c,[[x,y-6],[x+7.6,y-6],[x+7,y+5+4*HZ(i,4)],[x+.6,y+5]],BRI[i%2])}poly(c,[[28,-20],[40,-20],[40,24],[24,24],[30,8]],BRI[0]);c.restore();
  /* les briques du bord, disjointes */TROU.forEach((p,i)=>{if(i%2)return;const a=Math.atan2(p[1],p[0]);c.save();c.translate(p[0]*1.16,p[1]*1.2);c.rotate((HZ(i,5)-.5)*.6);poly(c,[[-8,-4.6],[8,-4.6],[8,4.6],[-8,4.6]],BRI[1+i%2]);poly(c,[[-8,-4.6],[8,-4.6],[7,-2.8],[-7.4,-2.8]],BRI[3]);c.restore()});
  c.lineCap=c.lineJoin='round';[[[34,-12],[46,-18],[50,-27],[63,-30]],[[-30,-14],[-42,-20],[-40,-30]],[[-33,9],[-46,14],[-55,10],[-66,17]],[[30,18],[42,22],[49,19]]].forEach(P=>{for(const[l,col,o]of[[2.6,'#1c0c22',0],[.9,'rgba(255,190,150,.5)',1.6]]){c.lineWidth=l;c.strokeStyle=col;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]+o):c.moveTo(p[0],p[1]+o));c.stroke()}});c.restore()}
 /* briques, éclats de fonte ou de roche : ils volent, tombent dans la lave et y font leur gerbe */
 function vol(c,p,d,n,v,sd,an,ou,T_,z){if(d<0||d>2.2)return;for(let i=0;i<n;i++){const a=an+(HZ(i,sd)-.5)*ou,s=v*(.35+.75*HZ(i,sd+1)),vx=Math.cos(a)*s,vy=Math.sin(a)*s,g=980,x=p[0]+vx*d,y=p[1]+vy*d+g*d*d/2,h=QLAKE+4-p[1],t1=(-vy+Math.sqrt(vy*vy+2*g*h))/g;if(d>t1){const q=(d-t1)/.4,X=p[0]+vx*t1;if(q<1&&X>QEDGE)for(let j=-1;j<2;j++){c.fillStyle=FEU[1+(j&1)];c.globalAlpha=1-q;c.beginPath();c.ellipse(X+j*11*q,QLAKE+2-20*Math.sin(q*PI)*(j?.7:1),2.2,4.2*(1-q)+1,0,0,TAU);c.fill();c.globalAlpha=1}continue}
   const r=d*(5+9*HZ(i,sd+2))*(i%2?1:-1),k=z*(.55+.8*HZ(i,sd+3));c.save();c.translate(x,y);c.rotate(r);poly(c,[[-k*1.2,k*.5],[-k,-k*.5],[k*.3,-k*.75],[k*1.2,-k*.1],[k*.7,k*.65]],T_[1+i%2]);poly(c,[[-k,-k*.5],[k*.3,-k*.75],[k*.1,-k*.1],[-k*.8,k*.05]],T_[3]);poly(c,[[k*.1,-k*.1],[k*1.2,-k*.1],[k*.7,k*.65]],T_[0]);c.restore()}}
 /* derrière lui : l'esprit, puis la nuit autour du four */
 function sous(c,u){if(Q){Q.sparks=[];Q.fbs=[];Q.exps=[];Q.rings=[];Q.floats=[]}E=D2()?E2:E1;const v=ESP.vie(E,u);if(v>0){c.fillStyle='rgba(16,6,30,'+.34*v+')';c.fillRect(-60,-60,W+120,H+120)}decor(c,u);if(v>0)ESP.corps(c,u,E)}
 const lame=u=>{const b=ESP.bout(E,u),m=ESP.main(E,u);return[[lp(b[0],m[0],-.06),lp(b[1],m[1],-.06)],[lp(b[0],m[0],.45),lp(b[1],m[1],.45)]]};
 function sur(c,u,g,tt,LF){const Z=fdG,ip=Z([852,296]);
  /* le bâton de l'esprit pousse */if(u<1.75){const L=qSwordTip();if(u<.4)EL.lien(c,L,u,E);ESP.sillage(c,u,E,.37,T.cogne,lame,.2)}
  {const d=u-T.pousse,p=ESP.bout(E,T.pousse);if(!D2()&&d>=0&&d<1.2){EL.traits(c,[p[0]+14,p[1]],d,16,560,11,0,2.4,FEU);braises(c,p[0]+14,p[1],d,18,260,7,0,1.6,1)}}
  /* la cuve le cogne, il part dans le four */{const d=u-T.cogne;EL.traits(c,ip,d,34,820,21,-.4,2.8,FEU);vol(c,ip,d,24,430,23,-.6,2.6,FER,6);braises(c,ip[0],ip[1],d,34,420,25,-.8,2.4,1.1)}
  {const d=u-T.four;vol(c,[OX,OY],d,30,330,31,-1.3,3,BRI,9);braises(c,OX,OY,d,30,300,33,-1.2,2.6,1);fum(c,OX,OY+10,d,8,1)}
  /* le câble saute */{const d=u-T.tire,p=Z(g.cut);vol(c,p,d,12,300,41,-1.2,4,FER,4);braises(c,p[0],p[1],d,16,260,43,-1.2,4,.8)}
  if(!D2()){lave2(c,u);return}
  /* le rail plie sous le choc : rivets et poussière */{const d=u-T.four;for(const x of[640,760]){const p=Z([x,110]);vol(c,p,d,9,220,x,PI/2,2.2,FER,4)}}
  /* elle lui tombe dessus, vide : le poids */const d=u-T.tombe,p=Z([POSE_[0]-6,POSE_[1]+34]);if(d>=0){for(const s of[-1,1])EL.traits(c,[p[0]+s*46,p[1]+16],d,15,900,51+s,s>0?-.35:-2.8,.95,['#a4566a','#ffc08c','#fff2d8']);vol(c,p,d,42,560,53,-PI/2,3.6,['#24101f','#54304c','#7d4a58','#d08a70'],8);fum(c,p[0],p[1]+30,d,12,2);
   /* le lac s'ouvre sous lui */LB.fx.eclabousse(c,p[0]-150,QLAKE+3,(d-.03)/.6,46,84,2);LB.fx.eclabousse(c,p[0]+118,QLAKE+3,(d-.09)/.7,62,70,5);vol(c,[p[0]-120,QLAKE],d-.06,16,470,57,-1.9,1.2,FEU.concat('#fff0ba'),4);vol(c,[p[0]+110,QLAKE],d-.06,16,470,59,-1.2,1.2,FEU.concat('#fff0ba'),4)}
  if(u>T.jette){const e=u-T.jette-.05;EL.traits(c,p,e,18,520,61,-1.9,2,['#a4566a','#ffc08c']);vol(c,p,e,18,380,63,-1.7,2.4,['#24101f','#54304c','#7d4a58','#d08a70'],6)}}
 /* la croûte refroidie saute quand il se redresse */
 function lave2(c,u){const e=u-T.jette-.05;if(e<0)return;const p=fdG([POSE_[0]-20,POSE_[1]]);EL.traits(c,p,e,14,460,61,-1.6,2.6,['#a4566a','#ffc08c']);vol(c,p,e,34,440,63,-1.6,3,['#1c1020','#33203a','#54304c','#8a5a66'],9);braises(c,p[0],p[1],e,30,380,65,-1.6,2.8,1.1)}
 const fum=(c,x,y,u,n,k)=>{if(u<0||u>1.6)return;const q=u/1.6,A=c.globalAlpha;for(let i=0;i<n;i++){const a=-PI*(.05+.9*HZ(i,k+70)),d=(30+110*HZ(i,k+71))*eo(q*1.3),R=(18+26*HZ(i,k+72))*(.5+.9*eo(q));c.globalAlpha=A*.5*(1-sm(q))*Math.min(1,u*20);c.drawImage(LB.grands.bouffee(['#3a2140','#6e4658','#b27c78'],i%4),x+Math.cos(a)*d-R,y+Math.sin(a)*d*.7-R,2*R,2*R)}c.globalAlpha=A};
 /* le métal : il quitte la gueule quand elle bascule et file dans le lac, devant lui */
 function coule(c,u,g,tt){if(D2()||!g.bec)return;const LV=fdLV(),a=T.tire+.12,d=u-a,f=w(u,2.95,3.3);
  /* comme avant : la nappe part du bec, s'écrase sur sa tête, coule sur ses épaules et fige. Elle l'écrase et l'éteint ; ce qui l'a cassé, c'est la cuve et le four */
  if(d>0&&f<1){const I=QR.tete(-52,-268),th=Math.min(1,d/.16);LB.fx.coulee(c,[g.bec[0],g.bec[1]-6],I,f,th,34,tt);if(th>=1)for(let i=0;i<8;i++){const q=(tt*2.1+i*.125)%1,s=(i%2?1:-1)*(1+i%3);LB.fx.goutte(c,I[0]+s*28*q,I[1]-Math.sin(q*PI)*(26+(i%3)*18)+30*q*q,6.5*(1-q*.5)*(1-f),-s*.25*(1-2*q),1)}}
  const v=u-T.tombe;if(v>0){c.save();c.globalAlpha*=1-eo(w(u,T.jette+.05,T.jette+.5));fdManteau(c,eo(w(v,.02,.5)),eo(w(v,0,1.1)),eo(w(v,.8,1.8)),tt);c.restore();const I=QR.tete(-52,-268),K=QR.buste(0,-150);LB.fx.eclabousse(c,I[0],I[1]+6,v/.55,44,70,1);LB.fx.eclabousse(c,K[0]-90,LV,(v-.3)/.8,60,90,3);LB.fx.eclabousse(c,K[0]+100,LV,(v-.42)/.8,54,80,6);fdFume(c,I[0]-30,I[1]-30,v-.5,9,41);fdFume(c,K[0]+60,K[1],v-.85,8,42)}}
 /* rage 2 : il s'en débarrasse, elle roule dans le lac et sombre */
 function cuveLac(c,u,tt){if(!D2()||u<T.jette)return;const LV=fdLV(),q=w(u,T.jette,T.jette+.5),z=w(u,T.jette+.5,5.4);if(z<1){c.save();c.beginPath();c.rect(-60,-120,1500,LV+126);c.clip();c.translate(lp(POSE_[0]-6,POSE_[0]-230,q)-16*z,lp(POSE_[1]-10,LV-14,q*q)-110*Math.sin(PI*q)+96*z*z);c.rotate(ANG-2.1*q-.5*z);c.scale(.86,.86);FDN.cuve(c,false);c.restore()}LB.fx.eclabousse(c,POSE_[0]-230,LV,(u-T.jette-.46)/.75,86,150,4)}
 /* le jeu rend déjà la charge et le rayon ; tout le reste vient d'ici */
 function fx(c,t,tt,g,F,K,LF){const u=t-1.05;coule(c,u,g,tt);cuveLac(c,u,tt);fdCharge(c,(u-1.02)/.45,tt,LF);fdRayon(c,LF,D2()?[LOIN+74,Y_C]:[LOIN-50,232],(u-T.tire+.05)/.36,1);c.save();c.scale(1/FD.ZW,1/FD.ZW);c.translate(0,-fdFY());sur(c,u,g,tt,LF);EL.lumiere(c,680,330,Math.max(.5*cl(sec(u,[T.cogne],1)),.7*Math.exp(-Math.max(0,u-T.tombe)*1.8)*(u>=T.tombe)),420,'255,196,120');c.restore()}
 function cam(c,u){const h=[[T.pousse,.35],[T.cogne,.8],[T.tombe,1.25],[T.jette,.4]].reduce((a,[t,k])=>u>=t?a+k*Math.exp(-(u-t)*6.5):a,0),z=1+.09*sm(w(u,.2,T.cogne))*(1-sm(w(u,3.6,4.8)))+.04*h,v=u-T.tombe;c.translate(600,300);c.scale(z,z);c.translate(-600+Math.sin(u*83)*8*h,-300+Math.cos(u*71)*7*h+(v>0?18*Math.exp(-v*8)*Math.cos(v*32):0))}
 /* son crâne cède au premier choc, son épaule sous la cuve : les vraies pièces cassées du jeu */
 const etat=(jeu,n)=>{if(!D2()){const u=Q&&Q.cn?Q.cn.t:9;if(u<T.cogne)return jeu(n);const X=Object.create(jeu(n));X.corL=jeu(2).corL;return X}const u=Q&&Q.cn?Q.cn.t:9;if(u<T.cogne)return jeu(n);const D=jeu(2),X=Object.create(jeu(n));for(const k of u<T.tombe?['corL']:['corL','tet','tetB','mac'])X[k]=D[k];return X};
 /* le Veilleur guide la poussée, puis revient à sa pose : le tir est le sien */const GP=[1.02,1.22];CD.GU.fo={E:E1,C:[T.pousse,T.cogne],part:GP};CD.GU.fo2={E:E2,C:[T.cogne],part:GP};
 return{T,cr,pose,sous,decor,fx,cam,etat,get u(){return Q&&Q.cn?Q.cn.t:9}}})();
