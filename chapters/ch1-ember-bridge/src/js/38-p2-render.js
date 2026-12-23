/* ---------- rendu phase II ---------- */
const qflame=(x,y,w,h,ph)=>{const t=R?R.time:Q?Q.time:G.time;FXN.flamme(ctx,x,y,w*.8,h,Math.sin(t*3+ph)*4,t*11+ph)};
/* ===== Phase II : la Fonderie. Le décor (calques, lave, vie) est dans 36-p2-decor.js (FDN) ; ici, les pièces dessinées à la main par-dessus : chaînes, creuset, ailes, Colosse ===== */
const FD={ZW:DK.T.p2.zw};
const FD_BORD='rgba(255,160,110,.55)';
function fdP(c,pts,col){c.fillStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()}
function fdR(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function fdRiv(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,6.283);c.fill()}
/* chaîne simple : maillons alternés de face et de profil, le long d'une courbe de Bézier */
function fdChaine(c,p,n,s,col,hi){const f=u=>{const v=1-u;return [0,1].map(k=>v*v*v*p[0][k]+3*v*v*u*p[1][k]+3*v*u*u*p[2][k]+u*u*u*p[3][k])};let q=f(0);
  for(let i=1;i<=n;i++){const r=f(i/n),plat=i%2;c.save();c.translate((q[0]+r[0])/2,(q[1]+r[1])/2);c.rotate(Math.atan2(r[1]-q[1],r[0]-q[0]));
    c.strokeStyle='#14091a';c.lineWidth=s*.72;c.beginPath();c.ellipse(0,0,s,plat?s*.66:s*.15,0,0,6.283);c.stroke();c.strokeStyle=col;c.lineWidth=s*.4;c.stroke();
    c.strokeStyle=hi;c.lineWidth=s*.13;c.beginPath();c.ellipse(0,-.6,s,plat?s*.66:s*.15,0,3.3,5.5);c.stroke();c.restore();q=r}}
/* chaîne rompue, anneau cédé, carcan ouvert, petite lanterne orange qui pulse : visibles tout le combat (repère monde) */
function fdRompu(c,x,y,r,rot,ep){c.save();c.translate(x,y);c.rotate(rot);c.lineCap='butt';[['#14070f',ep+5],['#8a5260',ep]].forEach(([col,w])=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(0,0,r,r*1.15,0,.62,6.283-.62);c.stroke()});c.strokeStyle='#f0b49a';c.lineWidth=ep*.24;c.beginPath();c.ellipse(0,-2,r,r*1.15,0,Math.PI,Math.PI*1.7);c.stroke();
  [.62,-.62].forEach(a=>{const px=Math.cos(a)*r,py=Math.sin(a)*r*1.15;fdP(c,[[px-ep*.5,py-2],[px,py+(a>0?-9:9)],[px+2,py],[px+ep*.55,py+(a>0?-5:5)],[px+ep*.5,py+3]],'#f0b49a')});c.restore()}
function fdRebordAnim(t){
  ctx.save();ctx.translate(0,QFLOOR-592*FD.ZW);ctx.scale(FD.ZW,FD.ZW);
  const s=Math.sin(t*1.1)*4;
  ctx.strokeStyle='#14070f';ctx.lineWidth=15;ctx.beginPath();ctx.arc(74,350,19,0,6.283);ctx.stroke();ctx.strokeStyle='#7a4656';ctx.lineWidth=9;ctx.stroke();
  fdChaine(ctx,[[74,366],[70,412],[82+s*.5,444],[88+s,486]],7,14,'#7a4a5e','#f0b49a');fdRompu(ctx,89+s,506,15,Math.PI/2+.1,9);
  fdChaine(ctx,[[30,590],[52,578],[70,598],[104,590]],5,12,'#6a3e52','#e0a08a');fdRompu(ctx,40,574,25,-.5,13);
  /* petite lanterne orange à côté de la chaîne : faible, pulsation lente */
  const p=.5+.5*Math.sin(t*6.283*.35);colGlow(ctx,132,572,52+10*p,'255,122,42',.34+.24*p);
  ctx.translate(132,574);ctx.scale(1.35,1.35);ctx.translate(-438,-578);
  fdP(ctx,[[430,568],[446,568],[443,590],[433,590]],'rgb('+(200+40*p|0)+','+(96+28*p|0)+',34)');fdP(ctx,[[427,563],[438,555],[449,563],[449,568],[427,568]],'#2a141c');fdP(ctx,[[430,590],[446,590],[448,595],[428,595]],'#2a141c');
  ctx.strokeStyle='#2a141c';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(434,568);ctx.lineTo(435,590);ctx.moveTo(442,568);ctx.lineTo(441,590);ctx.stroke();
  ctx.restore();
}
/* rocher lancé (phases II et III) : bloc de la pierre du Colosse, à facettes (face éclairée, face d'ombre, liseré chaud), veiné de braise quand il est brûlant ;
   aplats nets, ni flou ni ombre portée. r : rayon, rot : rotation, hot : veines de braise */
const qrock=(x,y,r,rot,hot)=>FXN.pierre(ctx,x,y,r,rot,'feu',hot?1:0,2);
/* traînée d'un rocher brûlant : braises découpées qui s'éteignent derrière lui (remplace les ronds flous) */
const qrockTrail=(pts,r)=>FXN.sillage(ctx,pts,r*.95,reduce?0:Q?Q.time:0);
function wingAngle(){
  let ang=Math.sin(Q.time*2.3)*.07;
  const a=Q.atk,b=Q.boss;
  if(a&&a.kind==='wings'){
    const ws=a.hits.filter(h=>h.k==='wave'),last=ws[ws.length-1].at;
    const raise=clamp01(a.t/.5)*(1-clamp01((a.t-(last-.3))/.5));
    ang-=.4*fdE(raise);
    ws.forEach(h=>{const d=(a.t-(h.at-.55))/.16;ang+=.85*Math.exp(-d*d)})
  }
  if(b.s==='rage')ang-=.3*Math.sin(clamp01(b.t/b.dur)*3.14);
  if(Q.mode==='lake'&&Q.erupt)ang+=Math.sin(Q.time*14)*.4-.2;
  return ang;
}
/* ===== Le Colosse en vol : le même qu'en phase I (COLOSSE, lot 2) avec ailes, griffes aux deux mains, boule en bandoulière ; la queue garde la longueur de la phase I ===== */
/* es du jeu n'est pas borné (hors de 0 à 1 il explose) : tout lissage de ce fichier passe par fdE */
const fdE=u=>es(clamp01(u));
const FD_S=.85;            /* échelle de pose : le cœur du Colosse reste à (Q.bx-17, Q.by), comme les cibles du jeu */
const FD_HAM={P:[94,-256],a:-62,g:50,wN:0,wF:0,s:1,r:1}; /* masse dans le dos, boule en bandoulière */
const Q_FEU=[-32,-26];   /* gueule du Colosse, d'où part la boule de feu (depuis Q.bx, Q.by) */
const QR={q:null,kind:'',cr:0,rg:0,cnO:null,geo:null,front:null,coeur:null,tete:null,buste:null};
/* courbe par morceaux, adoucie : K = [[temps, valeur], ...] */
function fdKv(x,K){if(x<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(x<=K[i][0])return K[i-1][1]+(K[i][1]-K[i-1][1])*fdE((x-K[i-1][0])/(K[i][0]-K[i-1][0]));return K[K.length-1][1]}
/* mémoire de l'attaque qui précède une riposte (Q.atk est vidé avant Q.cn) */
function fdRec(){
  if(QR.q!==Q){QR.q=Q;QR.kind='';QR.cr=0;QR.rg=0;QR.cnO=null;QR.geo=null;QR.rel={}}
  const a=Q.atk;if(a)QR.kind=a.kind; /* la riposte dépend de l'attaque initiale (a.kind), jamais de la queue qui la termine */
  /* riposte qui termine une rage : le numéro de la rage vient de la logique (Q.cn.rg) ; le dernier assaut garde la riposte ordinaire */
  const c=Q.cn;
  if(c&&QR.cnO!==c)QR.cnO=c;
  else if(!c&&QR.cnO){if(QR.rg)QR.cr=Math.min(2,QR.rg);QR.cnO=null}
  QR.rg=c?(c.rg||0):0;
}
/* ===== Le creuset du palan et les ripostes de fin de rage (maquette fonderie-creuset-reference-v4, scènes FS[5] et FS[6]) =====
   Fin de la 1re rage : le creuset avance, cogne le Colosse, le rayon sectionne un câble, la lave se verse sur lui ; le creuset revient vide, pendu à un seul câble.
   Fin de la 2e rage (Difficile) : le creuset vide arrive en pendouillant, le cogne, le rayon coupe le dernier câble, il lui tombe sur la tête et sombre avec lui.
   L'animation de la maquette (6 s) est resserrée dans la durée de la riposte du jeu (fdRef) ; dégâts, fenêtres et durées du jeu ne changent pas.
   Etat du creuset (QR.cr) : 0 plein au repos, 1 vide à un seul câble, 2 absent (reste le chariot et les bouts de chaîne) ; remis à neuf quand la phase recommence. */
const FD_XB=800; /* abscisse du chariot quand il cogne le Colosse (repère monde) */
const fdFY=()=>QFLOOR-592*FD.ZW;
const fdW=p=>[p[0]/FD.ZW,(p[1]-fdFY())/FD.ZW];
const fdG=p=>[p[0]*FD.ZW,fdFY()+p[1]*FD.ZW];
const fdLV=()=>(QLAKE-fdFY())/FD.ZW;
function fdLien(c,a,b){fdChaine(c,[a,[a[0]+(b[0]-a[0])/3,a[1]+(b[1]-a[1])/3],[a[0]+(b[0]-a[0])*2/3,a[1]+(b[1]-a[1])*2/3],b],Math.max(2,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/13)),9,'#5a3250','rgba(255,170,120,.85)')}
/* coulée du creuset plein dans la lave (repos seulement) */
function fdFilet(c,t){
  colGlow(c,514,300,90,'255,160,80',.55);
  LB.fx.coulee(c,[502,292],[456,570],0,1,10,t);
  /* pied de la coulée : la lave du lac se soulève en bourrelets clairs, gouttes en cloche */
  for(let j=0;j<3;j++)LB.fx.virgule(c,456,570,40-j*13+Math.sin(t*9+j)*2,7-j*2,3.3+j*.25,6.1-j*.2,7-j*1.5,LB.fx.LAVE[2+j]);
  for(let i=0;i<7;i++){const u=(t*1.3+i*.143)%1,k=(i%2?1:-1)*(1+i%3);LB.fx.goutte(c,456+k*12*u,568-Math.sin(u*Math.PI)*(16+(i%3)*13),3.4*(1-u*.4),-k*.3*(1-2*u),1)}
}
/* géométrie du chariot, des câbles et du creuset, scène 1 (t = temps de la maquette ; sw = balancement au repos) */
/* riposte du creuset : instant où le Colosse remonte de la lave (le « leve » de fdPoseRip) ; le creuset repasse alors derrière lui, ses ailes passent devant */
const FD_LEVE={1:5,2:5.05};
function fdCr1(t,sw){
  const B_=1.75,T=2.55,Y=300,S=.86;
  const X=fdKv(t,[[0,584],[1.05,584],[1.2,566],[B_,FD_XB],[B_+.2,FD_XB-26],[B_+.5,FD_XB],[4.2,FD_XB],[5.1,584]]);
  const bal=fdKv(t,[[0,-.3],[1.05,-.3],[1.2,-.12],[1.5,-.5],[B_,.24],[B_+.25,-.16],[B_+.48,.08],[T,0]]);
  const P=[X+52,Y-46],w=t-T,e=fdE((t-4.2)/.7);
  const tour=w>0?(-1.95*fdE(w/.32)+(w>.32?.24*Math.sin((w-.32)*8)*Math.exp(-(w-.32)*1.8):0))*(1-e)+(-.85+.22*Math.sin((t-4.2)*5.5)*Math.exp(-Math.max(0,t-4.2)*1.1)+(sw||0))*e:0;
  const rot=(x,y,a)=>[P[0]+(x-P[0])*Math.cos(a)-(y-P[1])*Math.sin(a),P[1]+(x-P[0])*Math.sin(a)+(y-P[1])*Math.cos(a)];
  const G_=rot(X-52,Y-46,tour),C=rot(X,Y,tour),bord=(dx,dy)=>[X+dx*Math.cos(bal)-dy*Math.sin(bal),Y+dx*Math.sin(bal)+dy*Math.cos(bal)];
  const A=[X-48,175],Bp=[X+48,175],cab=[[Bp,w<0?bord(52,-46):P,1]];
  if(w<0)cab.push([A,bord(-52,-46),1]);else{const s_=Math.sin(w*9)*.5*Math.exp(-w*1.5);cab.push([A,[X-48+Math.sin(s_)*34,175+Math.cos(s_)*34],0]);cab.push([G_,[G_[0],G_[1]+34],0])}
  return {X,Y,cab,cuve:{C,ang:w<0?bal:tour,S,plein:w<.4},devant:t>1.1&&t<FD_LEVE[1],filet:0,bec:rot(X-66*S-12,Y-40,tour),bump:[X+58,Y+6],cut:[X-50,Y-68]};
}
/* scène 2 : le creuset vide pend à un seul câble, arrive en pendouillant, cogne ; le rayon coupe le câble */
function fdCr2(t){
  const B_=1.75,T=2.5,S=.86;
  const X=fdKv(t,[[0,584],[1,584],[1.2,552],[B_,FD_XB],[B_+.22,FD_XB-30],[B_+.55,FD_XB]]);
  const phi=fdKv(t,[[0,0],[1,0],[1.2,.12],[1.45,-.55],[B_,.34],[B_+.25,-.2],[B_+.5,.1],[T,0]])+(t<1?.05*Math.sin(t*3.1):0);
  const Bp=[X+48,175],A=[X-48,175],P=[Bp[0]+Math.sin(phi)*102,Bp[1]+Math.cos(phi)*102],pend=-.85-phi;
  const centre=a=>[P[0]-52*Math.cos(a)-46*Math.sin(a),P[1]-52*Math.sin(a)+46*Math.cos(a)];
  const cab=[[A,[A[0],209],0],[Bp,t<T?P:[Bp[0]+Math.sin((t-T)*9)*8*Math.exp(-(t-T)*1.5),211],t<T?1:0]];
  return {X,Y:300,cab,cuve:t<T?{C:centre(pend),ang:pend,S,plein:false}:null,devant:t>1.1&&t<FD_LEVE[2],filet:0,centre,pend,bump:[X+58,306],cut:[X+49,219]};
}
function fdCrGeo(tt){
  if(QR.rg&&Q.cn)return QR.rg===1?fdCr1(fdRef(Q.cn)):fdCr2(fdRef(Q.cn));
  if(QR.cr===0){const g=fdCr1(0);g.filet=1;return g}
  return QR.cr===1?fdCr1(99,.02*Math.sin(tt*1.3)):fdCr2(99);
}
function fdCrDraw(c,g){
  const X=g.X;
  /* chariot : à cheval sur le rail (galets sur la semelle haute, deux flasques devant la poutre), caisson sous la poutre où les câbles s'attachent */
  [-40,40].forEach(d=>{fdRiv(c,X+d,92,9,'#2a1230');fdRiv(c,X+d,92,3,'#c8786a')});
  fdR(c,X-56,98,112,6,'#4a2448');[-56,48].forEach(d=>{fdR(c,X+d,98,8,66,'#4a2448');fdR(c,X+d,98,3,66,FD_BORD)});
  fdR(c,X-70,153,140,24,'#4a2448');fdR(c,X-70,153,140,5,FD_BORD);[-48,48].forEach(d=>{fdRiv(c,X+d,172,11,'#2a1230');fdRiv(c,X+d,172,4,'#c8786a')});
  g.cab.forEach(([a,b,riv])=>{fdLien(c,a,b);if(riv)fdRiv(c,b[0],b[1],8,'#1c0a22')});
  if(g.cuve){const q=g.cuve;c.save();c.translate(q.C[0],q.C[1]);c.rotate(q.ang);c.scale(q.S,q.S);FDN.cuve(c,q.plein);c.restore()}
}
/* derrière le Colosse : le chariot (un seul, sur le rail), ses câbles, le creuset s'il y est, sa coulée tant qu'il est plein */
function fdCrBack(c,t){const g=QR.geo||fdCr1(0);if(g.filet>0)fdFilet(c,t);if(!g.devant)fdCrDraw(c,g)}
/* temps de la maquette (s) pour la riposte en cours : en temps réel, la maquette démarre à 1,05 s (DG.rip : éclat de dégât à 2,8 s / 2,85 s de la maquette) */
function fdRef(c){return c.t+1.05}
/* pose du Colosse pendant ces deux ripostes (dy en pixels écran) */
function fdPoseRip(o,c){
  const t=fdRef(c),ch=COLFX.choc,B_=1.75;
  const bas=fdE((t-B_)/.26),tt=reduce?0:Q.time;
  if(QR.rg===1){
    const V=2.8,h=fdE((t-V)/.22)*(1-fdE((t-5)/.7)),froid=fdE((t-V-.1)/.5),leve=fdE((t-5)/.7);
    o.rage=1-froid;o.rageF=.8*(1-froid);o.fissure=Math.max(o.fissure*(1-froid),ch(t,V,1.4,.35));
    o.dy+=130*bas*(1-leve)+24*h-16*ch(t,B_,.3,.05);o.dx+=14*h+34*ch(t,B_,.55,.1);
    o.lean=.36*h+.2*ch(t,B_,.6,.1);o.tete=.5*h+.3*ch(t,B_,.6,.1)+(t>V&&t<V+1?Math.sin(tt*38)*.03*(1-(t-V)):0);
    o.flap=-.5*h;o.wA=-.85*h;o.wS=1-.1*h;o.off=[-62+28*h,92];o.nn=[0,-12*h];o.griffe=.55;
    o.eteint=.5*froid*(1-leve);o.flash=t>V&&t<V+.07?.5:0;
  }else{
    const V=2.85,h=fdE((t-V)/.2)*(1-fdE((t-4.85)/.8)),enf=fdE((t-V)/.55)*(1-fdE((t-4.75)/.9)),leve=fdE((t-5.05)/.8),froid=fdE((t-V-.1)/.5);
    o.rage=1-froid;o.rageF=.8*(1-froid);o.fissure=Math.max(o.fissure*(1-froid),ch(t,V,1.5,.4));
    o.dy+=130*bas*(1-leve)+75*enf-16*ch(t,B_,.3,.05);o.dx+=16*h+40*ch(t,B_,.8,.1);
    o.lean=.42*h+.24*ch(t,B_,.8,.1);o.tete=.62*h+.34*ch(t,B_,.8,.1)+(t>V&&t<V+1.1?Math.sin(tt*38)*.035*(1.1-(t-V)):0);
    o.flap=-.65*h;o.wA=-1*h;o.wS=1-.14*h;o.off=[-62+36*h,92+8*h];o.nn=[-8*h,-4*h];o.griffe=.55;
    o.eteint=.45*h;o.flash=t>V&&t<V+.08?.65:0;
  }
}
/* la fonte sur le Colosse : une seule nappe, de l'épaule lointaine à la tête puis à l'épaule proche. Colonnes [repère (0 buste, 1 tête), dessus, bas], coulées [colonne, demi-largeur, longueur], dans le repère du corps */
const FD_MANT=[[0,-114,-237,-112,-229],[0,-94,-245,-94,-223],[0,-80,-252,-80,-226],[1,-92,-246,-92,-228],[1,-76,-266,-74,-246],[1,-50,-279,-50,-254],[1,-22,-282,-24,-256],[1,0,-272,-4,-244],[1,10,-252,4,-228],[0,28,-222,22,-206],[0,52,-236,48,-210],[0,86,-246,82,-216],[0,120,-242,116,-214],[0,144,-232,140,-223]],
  FD_COUL=[[.7,5,26],[2.1,6,40],[3.4,4,16],[4.6,4.5,22],[6.1,4.5,18],[7.5,6,34],[9.3,6.5,44],[10.4,4.5,22],[11.3,7,46],[12.3,5,26]];
/* les coulées qui touchent le lac s'y fondent : coupées à sa ligne, un bourrelet de fonte claire et un anneau plat au contact */
const FD_BOUT=[],X0_FD=300,X1_FD=1500;
function fdManteau(c,e,d,g,t){const a=QR.buste(0,-200),b=QR.buste(10,-200),k=Math.hypot(b[0]-a[0],b[1]-a[1])/10,Z=FD.ZW,Y=fdFY(),lac=x=>(FDN.surf(x*Z,t)-Y)/Z;
  c.save();c.beginPath();c.moveTo(X1_FD,-400);c.lineTo(X0_FD,-400);for(let x=X0_FD;x<=X1_FD;x+=12)c.lineTo(x,lac(x)+1);c.closePath();c.clip();FD_BOUT.length=0;
  LB.fx.manteau(c,FD_MANT.map(([r,...p])=>{const f=r?QR.tete:QR.buste;return[...f(p[0],p[1]),...f(p[2],p[3])]}),FD_COUL,5,e,d,g,t,k,(x,y,w)=>FD_BOUT.push(x,y,w));c.restore();
  for(let i=0;i<FD_BOUT.length;i+=3){const x=FD_BOUT[i],y=lac(x)+1,q=fdE((FD_BOUT[i+1]-y)/8),w=FD_BOUT[i+2]*(1.7+.12*Math.sin(t*5+i))*q;if(q<=.02)continue;
    for(let j=0;j<3;j++){c.fillStyle=['#b8371b','#ffa844','#ffe39a'][j];const h=[1,.72,.36][j];c.beginPath();c.moveTo(x-w*h*1.5,y+2);c.quadraticCurveTo(x-w*h*.9,y-w*.62*h,x-w*h*.25,y-w*.42*h);c.quadraticCurveTo(x+w*h*.6,y-w*.8*h,x+w*h*1.5,y+2);c.quadraticCurveTo(x,y+w*.6*h+1,x-w*h*1.5,y+2);c.fill()}}}
/* effets de la riposte (repère monde de la maquette) */
const fdRayon=(c,a,b,u,big)=>FXN.rayon(c,a,b,u,24*big);
const fdCharge=(c,u,t,L)=>FXN.charge(c,L,u,t);
const fdFume=(c,x,y,u,n,seed)=>FXN.fumee(c,x,y,u,n,seed,{l:58,vent:20,h:118,r0:9,r1:34,c:'#6a4c6c',k:'#977392'});
function fdFx1(c,t,tt,g,F,K,LF){
  const B_=1.75,T=2.55,V=2.8,X=g.X,Y=g.Y,LV=fdLV(),ec=reduce?()=>{}:COLFX.eclats,fu=reduce?()=>{}:fdFume,leve=fdE((t-5)/.7),w=t-T,ip=g.bump,cut=g.cut;
  if(t>1.3&&t<B_)for(let j=-1;j<=1;j++)fdEnt(c,X-170,Y+j*30,X-84,Y+j*28,5,'rgba(255,200,160,.55)');
  const v_=t-B_;if(v_>0&&v_<.26){COLFX.etoile(c,ip[0],ip[1],105*(1-v_*3),11,.3,'#ffe9a0',.38);COLFX.etoile(c,ip[0],ip[1],48*(1-v_*3),9,.4,'#fffbea',.4)}ec(c,ip[0],ip[1],v_,20,['#f0b49a','#ff9a35','#ffe08a'],400,90,LV+30,520);
  fdCharge(c,(t-2.05)/.45,tt,LF);fdRayon(c,LF,cut,(t-T+.05)/.4,.9);
  if(w>0&&w<.3)COLFX.etoile(c,cut[0],cut[1],56*(1-w*3),9,.3,'#ffe9a0',.4);ec(c,cut[0],cut[1],w,14,['#8a5260','#f0b49a','#ffe08a'],300,91,LV+30,520);
  /* la fonte : une nappe qui part du bec et s'écrase sur le Colosse */
  const u=t-T-.12,fin=Math.min(1,Math.max(0,(t-4.0)/.35));
  if(u>0&&fin<1){const cib=QR.tete(-52,-268),th=Math.min(1,u/.16);LB.fx.coulee(c,[g.bec[0],g.bec[1]-6],cib,fin,th,29,tt);
    if(th>=1){const k=1-fin;for(let i=0;i<6;i++){const q=(tt*2.1+i*.167)%1,d=(i%2?1:-1)*(1+i%3);LB.fx.goutte(c,cib[0]+d*26*q,cib[1]-Math.sin(q*Math.PI)*(24+(i%3)*16)+30*q*q,6*(1-q*.5)*k,-d*.25*(1-2*q),1)}}}
  /* nappes sur la tête et les épaules, puis croûte qui éclate quand il se redresse */
  const v=t-V;if(v>0){const a=1-leve,gel=fdE((v-.6)/.9),dr=fdE(v/1.1);c.save();c.globalAlpha=a;
    /* la fonte épouse la tête et les épaules, file en langues épaisses, puis fige en croûte encore fendue de braise */
    fdManteau(c,fdE((v-.02)/.42),dr,gel,tt);c.restore();
    const I=QR.tete(-52,-268);LB.fx.eclabousse(c,I[0],I[1]+6,v/.55,50,130,1);
    if(v<.25)COLFX.etoile(c,I[0],I[1],120*(1-v*2.6),12,tt*3,'#ffe9a0',.4);
    ec(c,I[0],I[1],v,34,['#ffe08a','#ff9a35','#d4501f'],460,93,LV+30,640);ec(c,I[0],I[1],v-.25,24,['#ff9a35','#d4501f'],360,94,LV+30,640);
    fu(c,I[0]-30,I[1]-30,v-.45,9,41,'150,120,140');fu(c,K[0]+60,K[1],v-.8,8,42,'120,96,130')}
  if(t>5){ec(c,F[0],F[1],t-5,22,['#3a2438','#6a4256','#ff9a35'],320,95,LV+30,520);ec(c,K[0],K[1]-40,t-5.08,22,['#3a2438','#6a4256'],300,96,LV+30,520)}
}
function fdFx2(c,t,tt,g,F0,K,LF){
  const B_=1.75,T=2.5,V=2.85,Q_=3.85,X=g.X,LV=fdLV(),ec=reduce?()=>{}:COLFX.eclats,fu=reduce?()=>{}:fdFume,ip=g.bump,cut=g.cut,F=[F0[0]+4,F0[1]-26],H=g.centre(g.pend);
  let C=H,ang=g.pend;
  if(t>=T&&t<V){const u=(t-T)/(V-T);C=[H[0]+(F[0]-H[0])*u,H[1]+(F[1]-H[1])*u*u];ang=g.pend+(-2.85-g.pend)*(u*u*.4+u*.6)}
  else if(t>=V&&t<Q_){const r=t-V;C=[F[0],F[1]-26*Math.sin(Math.min(1,r/.3)*Math.PI)];ang=-2.85+.28*Math.sin(r*11)*Math.exp(-r*3)}
  else if(t>=Q_){const u=Math.min(1,(t-Q_)/.5),v=Math.min(1,Math.max(0,(t-Q_-.5)/.9));C=[F[0]-190*fdE(u)-14*v,F[1]+(LV-6-F[1])*u*u+110*v*v];ang=-2.85-1.5*u-.35*v}
  if(t>=T&&t<V)for(let j=-1;j<=1;j++)fdEnt(c,C[0]+j*30,C[1]-120,C[0]+j*28,C[1]-52,5,'rgba(255,200,160,.55)');
  if(t>1.3&&t<B_)for(let j=-1;j<=1;j++)fdEnt(c,X-170,300+j*30,X-80,300+j*28,5,'rgba(255,200,160,.55)');
  const v_=t-B_;if(v_>0&&v_<.26){COLFX.etoile(c,ip[0],ip[1],115*(1-v_*3),11,.3,'#ffe9a0',.38);COLFX.etoile(c,ip[0],ip[1],52*(1-v_*3),9,.4,'#fffbea',.4)}ec(c,ip[0],ip[1],v_,22,['#f0b49a','#ff9a35','#ffe08a'],420,190,LV+30,520);
  if(t>=T&&t<Q_+1.4){c.save();if(t>Q_+.3){c.beginPath();c.rect(-40,-80,1400,LV+80+8);c.clip()}c.translate(C[0],C[1]);c.rotate(ang);c.scale(.86,.86);FDN.cuve(c,false);c.restore()}
  fdCharge(c,(t-2.0)/.45,tt,LF);fdRayon(c,LF,cut,(t-T+.05)/.34,.9);
  if(t>=T&&t<T+.3)COLFX.etoile(c,cut[0],cut[1],50*(1-(t-T)*3),9,.3,'#ffe9a0',.4);ec(c,cut[0],cut[1]+2,t-T,14,['#8a5260','#f0b49a','#ffe08a'],300,191,LV+30,520);
  const v=t-V;if(v>0){if(v<.28){COLFX.etoile(c,F[0],F[1],170*(1-v*2.4),12,tt*2,'#ffe9a0',.38);COLFX.etoile(c,F[0],F[1]+20,80*(1-v*2.6),9,.4,'#fffbea',.4)}
    ec(c,F[0],F[1]+20,v,38,['#8a5260','#4a2142','#ff9a35','#ffe08a'],520,193,LV+30,700);fu(c,F[0]-60,F[1]+30,v-.05,7,51,'130,90,100');fu(c,F[0]+60,F[1]+30,v-.1,7,52,'130,90,100');
    LB.fx.eclabousse(c,K[0]-6,LV,(v-.12)/.95,150,180,2);
    ec(c,K[0],LV,v-.15,30,['#ffe08a','#ff9a35','#d4501f'],460,194,LV+10,700)}
  const q=t-Q_-.45;if(q>0){const x=F[0]-195;LB.fx.eclabousse(c,x,LV,q/.7,80,150,4);
    ec(c,x,LV,q,22,['#ffe08a','#ff9a35'],360,195,LV+10,700)}
}
/* croissant de lumière : arc extérieur et arc intérieur décalé vers l'arrière (a : sens du déplacement, R : rayon, ep : épaisseur relative) */
const fdCroissant=(...a)=>FXN.croissant(...a);
function fdRipFx(){
  const c0=Q.cn,g=QR.geo;if(!c0||!QR.rg||!g||!QR.front)return;
  const t=fdRef(c0),tt=reduce?0:Q.time;
  ctx.save();ctx.translate(0,fdFY());ctx.scale(FD.ZW,FD.ZW);
  if(g.devant)fdCrDraw(ctx,g);
  const F=fdW([QR.front[0],QR.front[1]]),K=fdW(QR.coeur),LF=fdW(qSwordTip());
  if(QR.rg===1)fdFx1(ctx,t,tt,g,F,K,LF);else fdFx2(ctx,t,tt,g,F,K,LF);
  ctx.restore();
}
const fdTornade=(...a)=>FXN.tornade(...a);
/* pose du Colosse : attaques (dessin seulement : les coups, les durées et les positions du jeu ne changent pas) */
function fdPose(){
  const t=Q.time,b=Q.boss,a=Q.atk,c=Q.cn,tt=reduce?0:t;
  const o={lean:Math.sin(tt*1.7)*.03,drop:2*Math.sin(tt*2.1),sx:1,dF:0,dN:0,off:[-62,92],nn:[0,0],tete:0,plie:0,dx:0,dy:0,jaw:0,griffe:.55,rage:0,fissure:0,flash:0,eteint:0,held:null,heldK:1,rot:0,flap:0,rageF:0,tornade:0,wA:0,wS:1};
  if(Q.enraged){o.fissure=.4;o.rage=.45;o.rageF=.55}
  /* au repos il vit : il respire, tourne la tête, bouge les mains et les griffes, les ailes battent doucement */
  {const br=Math.sin(tt*1.9),sw=Math.sin(tt*1.15);o.sx=1+.012*br;o.dN=3*br;o.dF=-2.5*br;o.tete=.05*sw+.03*Math.sin(tt*2.7);
   o.off[0]+=4*Math.sin(tt*1.3);o.off[1]+=5*Math.sin(tt*1.7);o.nn[0]+=3*Math.sin(tt*1.5+1);o.nn[1]+=4*Math.sin(tt*1.9+2);o.griffe=.55+.1*Math.sin(tt*2.3);o.flap=.9*Math.sin(tt*2.4);o.drop=2*Math.sin(tt*2.1)+2.5*Math.sin(tt*2.4+1.2)}
  const hand=(side,x,y)=>{if(side==='A'){o.off[0]+=x;o.off[1]+=y}else{o.nn[0]+=x;o.nn[1]+=y}};
  if(a&&a.kind==='claws'){
    /* il fond sur le bloc, une main après l'autre : repli, coup, retour */
    /* chaque coup agit sur sa main ; le corps suit la plus forte des élans en cours (max continu : jamais de saut quand deux coups se recouvrent) */
    let S=0,Pl=0;
    a.hits.forEach((h,i)=>{if(!h.k.startsWith('claw'))return;const d=a.t-h.at,v=fdKv(d,[[-.9,0],[-.55,-.4],[-.3,-.5],[0,1],[.35,.25],[.75,0]]),p=Math.max(0,-v),s=Math.max(0,v);
      S=Math.max(S,s);Pl=Math.max(Pl,p);
      if(i%2===0)hand('A',-60*s+80*p,-60*s-200*p);else hand('B',-130*s+16*p,-70*s-150*p)});
    o.dx=-230*S+30*Pl;o.dy=10*S;o.lean=-.34*S+.26*Pl;o.tete=.2*S;o.griffe=.55+.75*Math.max(S,Pl);
  }else if(a&&a.kind==='wings'){
    /* il se ramasse, lève les ailes, les rabat : le corps suit chaque coup */
    const ws=a.hits.filter(h=>h.k==='wave');let sl=0;ws.forEach(h=>{const d=(a.t-(h.at-.55))/.16;sl=Math.max(sl,Math.exp(-d*d))});
    const up=fdKv(a.t,[[0,0],[.5,1],[ws[ws.length-1].at-.2,1],[ws[ws.length-1].at+.4,0]]);
    o.lean=.1*up-.2*sl;o.dx=-34*sl;o.flap=-.4*up;o.off=[-40,66];o.nn=[30,-30];
  }else if(a&&a.kind==='rocks'){
    /* une main arrache le bloc, le brandit, le lance */
    a.hits.forEach((h,i)=>{if(h.k!=='rock')return;const side=i%2?'B':'A',ts=h.at-1.0,te=h.at-.45,u=a.t;
      let k=0,f=0;if(u>=ts-.3&&u<te){k=fdE((u-(ts-.3))/.3);f=1}else if(u>=te&&u<te+.15)k=1-.4*((u-te)/.15);else if(u>=te+.15&&u<te+.55)k=.6*(1-fdE((u-te-.15)/.4));
      const th=u>=te&&u<te+.15?(u-te)/.15:u>=te+.15?1:0;
      if(k>0){hand(side,side==='A'?(-20-110*th)*k:(-50-110*th)*k,(-200+100*th)*k);o.lean+=(.14-.3*th)*k*.6;o.dx-=18*th*k}
      if(f&&u<te){o.held=side;o.heldK=fdE((u-(ts-.3))/.25)}});
  }else if(a&&a.kind==='roar'){
    const cri=fdE((a.t-.15)/.2)*(1-fdE((a.t-(a.end-.3))/.3));
    o.jaw=14;o.lean=.17*cri;o.tete=.3*cri;o.sx=1+.07*cri;o.off=[-92,40];o.nn=[46,-62];o.flap=.8*cri;o.griffe=.9;
  }
  if(b.s==='rage'){
    const mont=fdE(b.t/.5),cri=fdE((b.t-.5)/.18)*(1-fdE((b.t-(b.dur-.45))/.4));
    o.plie=.5*mont*(1-fdE((b.t-.45)/.15));o.lean=-.16*mont*(1-cri)+.17*cri;o.tete=-.2*mont*(1-cri)+.3*cri;o.sx=1+.08*cri;o.jaw=14*cri;
    o.rage=fdE(b.t/.7);o.fissure=Math.max(o.fissure,o.rage);o.rageF=fdE((b.t-.45)/.25)*(1-.45*fdE((b.t-(b.dur-.4))/.4));
    o.off=[-62-30*cri,92-52*cri];o.nn=[34*cri,-56*cri];o.griffe=.55+.6*cri;
    o.tornade=fdE((b.t-.5)/.6)*(1-fdE((b.t-b.dur+.3)/.4));
  }
  if(c&&QR.rg)fdPoseRip(o,c);
  else if(c){
    /* riposte : le Colosse encaisse (même courbe que la phase I : montée en 80 ms, tenue, retour) */
    const hitT=c.k==='final'?1.55:{stab:.35,head:.55,beam:.85}[c.k],ch=COLFX.choc(c.t,hitT,c.k==='final'?1.2:.8,c.k==='final'?.7:.35),k=c.k==='final'?1.4:1;
    o.dx+=46*ch*k;o.dy+=14*ch*k;o.tete+=.34*ch*k;o.lean+=.2*ch*k;o.flash=c.t>hitT&&c.t<hitT+.07?.45:0;o.fissure=Math.max(o.fissure,COLFX.choc(c.t,hitT,1.1,.5)*(c.k==='final'?1:.7));
    hand('A',8*ch,10*ch);hand('B',30*ch,40*ch);
    if(c.k==='final'){const ex=fdE((c.t-1.55)/.5);o.fissure=Math.max(o.fissure,ex);o.eteint=fdE((c.t-2.6)/.5);o.flap=-.4*fdE((c.t-2.3)/.6);
      /* sensation de dégât : il tremble, clignote, ses ailes claquent */
      const tr=COLFX.choc(c.t,1.55,1.3,.4);o.dx+=(reduce?0:Math.sin(c.t*70)*8*tr);o.dy+=reduce?0:Math.cos(c.t*63)*5*tr;if(c.t>1.6&&c.t<2.3&&Math.floor(c.t*9)%2)o.flash=Math.max(o.flash,.28);o.flap=-.9*tr;o.rageF=Math.max(o.rageF,.9*tr)}
  }
  if(Q.mode==='intro'){
    const t=Q.t,e=eo(clamp01(t/2.0));
    o.lean=-.16*(1-e);o.dy+=0;o.wA=-.12+.5*Math.sin(t*(11-3.5*clamp01(t/2.4)))*(1-clamp01((t-2.2)/.6));o.off=[-30,50];o.nn=[40,-30];o.griffe=.9;o.jaw=t>1.3&&t<1.9?14:0;o.tete=-.2*(1-e);o.rageF=.5*(1-e);
  }
  if(Q.mode==='lake'){
    /* fin : il plonge ailes repliées, légèrement penché ; il se pose doucement dans la lave (genoux fléchis) ; puis il se redresse, déploie les ailes et repart */
    const lt=Q.lt,sp=Q.splash,d=sp?lt-sp:0,fall=fdE(lt/1.4),e=Math.max(0,d-1.0);
    o.rot=-.45*fall*(1-fdE(d/.5)); /* il se redresse au contact : il s'enfonce debout, pas de travers */{const k=fdE(d/.4);o.wA=(-.35*(1-k)-.5*k)*fall*(1-fdE(e/.5))+(sp?0:.08*fall*Math.sin(tt*14))} /* en tombant les ailes se lèvent et frémissent ; elles se replient au contact */o.flap=Math.sin(tt*10)*.6*fdE((e-.15)/.3);
    o.plie=.3*fdE(d/.3)*(1-fdE((d-.6)/.4));o.eteint=.3*fall*(1-fdE(e/.4));
    o.fissure=1;o.rage=.5+.5*fdE(e/.5);o.rageF=Math.max(.3*fall,.8*fdE(e/.5));o.tete=.1*fall-.3*fdE(e/.6);o.griffe=.55;
    o.off=[-40,70];o.nn=[10,-10];
  }
  return o;
}
/* flamme qui part vers le bas (traînée d'un corps qui monte) */
function fdFlameDown(c,x,y,w,h,l,ph,a){c.save();c.translate(x,y);c.rotate(3.14159);COLFX.flamme(c,0,0,w,h,l,ph,a);c.restore()}
/* plaques d'armure arrachées par le coup ultime : elles volent, tournent et retombent */
function fdPlates(c,cx,cy,u){if(u<=0||u>=1)return;c.save();c.globalAlpha=1-u*u;
  for(let i=0;i<8;i++){const a=i*.8+.3,v=230+(i%3)*70;FXN.pierre(c,cx+Math.cos(a)*v*u,cy+Math.sin(a)*v*u*.8+640*u*u,9+(i%3)*4,a+u*(i%2?9:-9),'feu',i%2,i)}
  c.restore()}
/* le Colosse et son monde : entrée (descente en battant des ailes, traînée de feu, souffle des ailes, atterrissage du Veilleur), chute (traînée, éclaboussure de lave, vapeur),
   sortie (jaillissement du four, colonnes de feu, traînée vers la cheminée). Aplats nets, aucun flou ; mouvement réduit : pas d'éclats. */
function fdBossFx(P,X0,Y0,s,tt){
  const cx=X0-20*s,cy=Y0-185*s,LV=QLAKE;
  if(Q.mode==='intro'){
    const t=Q.t,sp=1-eo(clamp01(t/2.0));
    if(sp>.03)for(let i=0;i<10;i++)COLFX.flamme(ctx,cx+(i-5)*22+Math.sin(tt*9+i)*6,cy-70-i*34*sp,16,(60+50*sp),(i%2?6:-6),tt*13+i,sp*(1-i/12));
    [.9,1.25,1.7,2.25].forEach((b,k)=>{const u=(t-b)/.45;if(u>0&&u<1&&!reduce)COLFX.eclats(ctx,cx,LV,u*.5,10,['#ff9a35','#8a4c4a'],200,41+k,LV+4,420)}); /* chaque battement soulève des braises */
  }
  if(Q.mode==='lake'){
    const lt=Q.lt,sp=Q.splash,d=sp?lt-sp:0;
    if(sp){
      /* contact : une seule couronne douce de gouttes de lave */
      LB.fx.eclabousse(ctx,cx,LV,d/.9,104,105,3);
      if(d>=1.0){const e=d-1.0,k=fdE(e/.5);
        /* il ressort : la lave ruisselle de son corps, quelques flammes dans son sillage, un peu de fumée à la cheminée */
        const fi=fdE((e-.35)/.85);
        for(let i=0;i<5;i++){const x=cx+[-52,40,-20,62,6][i],y=cy+[34,40,62,20,70][i];LB.fx.coulee(ctx,[x,y],[x-7+i%3*5,LV+4],Math.max(0,fi*1.15-i%3*.06),Math.min(1,e/.22+.2),[11,12,16,8,19][i],tt+i*.37)}
        for(let i=0;i<4;i++)fdFlameDown(ctx,cx+(i-1.5)*24,Y0+20+i*12,12,70*k*(1-i/5),(i%2?5:-5),tt*13+i,k*(1-i/5));
        fdPuff(ctx,738,6,e-.6,6,77);fdPuff(ctx,722,6,e-.8,6,78)}
    }
  }
}
/* il vole : jambes pendantes qui balancent un peu, plus nettement à l'entrée */
function fdLegs(tt){const k=Q.mode==='intro'?1.6:1,w=Math.sin(tt*2.4);return {f:[-5-4*k*w,(16+6*w)*k,.05],n:[5+3*k*w,(14+6*Math.sin(tt*2.4+1))*k,-.04]}}
function drawBoss2(){
  const t=Q.time,tt=reduce?0:t,b=Q.boss,P=DYN.vol(fdPose(),b),s=FD_S;
  const X0=Q.bx+17+P.dx,Y0=Q.by+185*s+P.dy;
  QR.front=[X0-40*s,Y0-248*s];QR.coeur=[X0-20*s,Y0-185*s];
  const wa=wingAngle(),wo=Q.mode==='intro'?1:(Q.mode==='lake'&&(!Q.splash||Q.lt-Q.splash<1.0))?(Q.splash?1-.7*fdE((Q.lt-Q.splash)/.5):1):Q.wo; /* à la chute les ailes restent ouvertes (elles se replient seulement dans la lave) */
  const T2=tailTip(),fol=1-T2.strike,tip=[(T2.tip[0]+P.dx*fol-X0)/s,(T2.tip[1]+P.dy*fol-Y0)/s];
  const R0=[30,-130];let tp=tip;
  const qP=[R0,[R0[0]+(tp[0]-R0[0])*.35,R0[1]+(tp[1]-R0[1])*.3+36*(1-T2.strike)],[R0[0]+(tp[0]-R0[0])*.7,R0[1]+(tp[1]-R0[1])*.75+58*(1-T2.strike)],tp];
    ctx.save();
  if(P.rot){const Cx=X0-20*s,Cy=Y0-185*s;ctx.translate(Cx,Cy);ctx.rotate(P.rot);ctx.translate(-Cx,-Cy)}
  if(P.rageF>.01){ctx.save();ctx.translate(X0,Y0);ctx.scale(s,s);COLFX.rageDerriere(ctx,tt,P.rageF);ctx.restore()}
  ctx.translate(X0,Y0);ctx.scale(s,s);
  const rig=COLOSSE.draw(ctx,{lean:P.lean,drop:P.drop,sx:P.sx,dF:P.dF,dN:P.dN,off:P.off,nn:P.nn,ham:FD_HAM,qP,look:-.05,eyes:Q.enraged?.5:.15,breath:tt,smoke:1,legs:fdLegs(tt),
    plie:P.plie,tete:P.tete,fissure:P.fissure,rage:P.rage,eteint:P.eteint,flash:P.flash,tip:null,sag:0,heat:0,vol:1,griffe:P.griffe,t:tt,warm:Q.enraged?1.4:1,jaw:P.jaw,hurt:Q.recoil>.3,wound:0,bl:Q.bl,
    back:applyM=>{
      ctx.save();applyM();ctx.scale(.92/s,.92/s);   /* une paire d'ailes articulées */
      for(const sd of [1,-1]){ctx.save();ctx.translate(sd*46,-262);COLOSSE.aileVol(ctx,sd,wa*.9+.12+P.flap*.3+P.wA,P.wS*1.02,wo);ctx.restore()}
      ctx.restore()},
    front:rig=>{
      const W=f=>(x,y)=>{const p=f(x,y);return fdW([X0+p[0]*s,Y0+p[1]*s])};QR.tete=W((x,y)=>rig.hpt(-46+(x+46)*1.08,-230+(y+230)*1.08));QR.buste=W(rig.pt);   /* repères de la tête et du buste, pour la lave qui les épouse */
      if(P.held){const h=P.held==='A'?rig.fa.W:rig.na.W,k=.35+.65*P.heldK;QR.rel[P.held]=[X0+h[0]*s-8,Y0+h[1]*s-26];qrock(h[0]-8,h[1]-26,30*k,tt*3,true)}
    }});
  ctx.restore();
  BLES.chute(ctx,Q,rig,q=>[X0+q[0]*s,Y0+q[1]*s],s,QLAKE+4,true);
  if(P.rageF>.01){ctx.save();ctx.translate(X0,Y0);ctx.scale(s,s);COLFX.rageSol(ctx,tt,P.rageF);ctx.restore()}
  /* rage : tornades de feu aux ailes */
  if(P.tornade>.02&&!reduce){const g=P.tornade;fdTornade(ctx,Q.bx-250,Q.by+10,170*g,38*g,t);fdTornade(ctx,Q.bx+226,Q.by-6,160*g,36*g,t+2.1)}
  else if(P.tornade>.02){const g=P.tornade;fdTornade(ctx,Q.bx-250,Q.by+10,170*g,38*g,0);fdTornade(ctx,Q.bx+226,Q.by-6,160*g,36*g,0)}
  fdBossFx(P,X0,Y0,s,tt);
  /* feu et lueur au bout de la queue */
  if(T2.fire>0){const q=[X0+tp[0]*s,Y0+tp[1]*s],f=T2.fire;colGlow(ctx,q[0],q[1],52*f,'255,200,100',.55);COLFX.flamme(ctx,q[0],q[1]+10,12,(46+10*Math.sin(tt*10))*f,-6,tt*14)}
}

function tailTip(){
  const x=Q.bx,y=Q.by,a=Q.atk;
  let tip=[x+175+Math.sin(Q.time*2)*16,y+135+Math.cos(Q.time*2.3)*14],fire=Q.enraged?.5:0,strike=0;
  if(a){
    const th=a.hits.filter(x=>x.k==='tail'),h=th.find(x=>a.t<x.at+.4)||th[th.length-1]||a.hits[a.hits.length-1];
    if(h.k==='tail'){
      const d=a.t-h.at,up=[x+130,y-170],hit=[QH[0]+30,QH[1]+10];
      if(d>-.55&&d<=-.14){tip=lerp2(tip,up,fdE(clamp01((d+.55)/.4)));fire=1}
      else if(d>-.14&&d<=0){tip=lerp2(up,hit,ei(clamp01((d+.14)/.14)));fire=1;strike=1}
      else if(d>0&&d<.4){tip=lerp2(hit,tip,fdE(d/.4));fire=1-d/.4*.5;strike=1-d/.4}
    }
  }
  return{tip,fire,strike};
}
/* entaille : fuseau effilé (trait de lame ou de lumière) */
const fdEnt=(...a)=>FXN.fuseau(...a);
/* trois entailles de griffes sur le bloc du Veilleur */
const fdTrois=(c,x,y,s,u)=>FXN.trois(c,x,y,s,u,150,17);
const fdPuff=(c,x,y,u,n,seed)=>{if(!reduce)FXN.fumee(c,x,y,u,n,seed,{l:44,vent:16,h:96,r0:7,r1:26,c:'#54385a',k:'#7a5876'})};
/* les coups du Colosse : griffes, tornades de feu des ailes, débris, boule de feu, cri et ses chutes */
function drawHits2(){
  const a=Q.atk;if(!a)return;
  const tt=reduce?0:Q.time,gy=QH[1]+46;
  if(a.kind==='roar'&&!reduce){ctx.fillStyle='rgba(120,95,100,.55)';for(let i=0;i<16;i++){const x=(i*61+Math.sin(Q.time*3+i)*20+30)%W,y=(Q.time*(260+i*14)+i*47)%(H*.7);ctx.fillRect(x,y,3+i%3,3+i%3)}}
  for(const h of a.hits){
    const d=a.t-h.at;
    if(h.k==='clawA'||h.k==='clawB'){
      if(d<-.1||d>.6)continue;
      fdTrois(ctx,QH[0]+22,QH[1]+10,h.k==='clawA'?1:-1,(d+.06)/.5);
      if(!reduce&&d>=0)COLFX.eclats(ctx,QH[0]+10,gy,d,14,['#ffe08a','#ff9a35','#8a4c4a'],260,51+(h.k==='clawA'?0:1),gy+8,520);
    }else if(h.k==='wave'){
      /* tornade de feu qui roule sur le sol jusqu'au bloc, puis le dépasse */
      if(d<-.55||d>.55)continue;
      const u=Math.min(1,(d+.55)/.55),v=Math.max(0,d/.55),x=d<0?(Q.bx-110)+(QH[0]+30-(Q.bx-110))*(u*u*.35+u*.65):(QH[0]+30)-(QH[0]-80)*v,
        hh=d<0?150*fdE(u*1.8):150*(1-v*.75),ww=d<0?34*fdE(u*1.8):34*(1-v*.6);
      fdTornade(ctx,x,gy+4,hh,ww,tt+h.at,d<0?1:1-v*v,true);
      if(!reduce)COLFX.eclats(ctx,x+14,gy+4,(Q.time*2.2)%.5,6,['#ff9a35','#ffe08a'],150,60,gy+8,420);
    }else if(h.k==='rock'){
      if(d<-.45||d>.5)continue;
      const e0=[QH[0]+30,QH[1]+20],rl=QR.rel&&QR.rel[a.hits.indexOf(h)%2?'B':'A'];
      if(d<0){
        const u=(d+.45)/.45,s0=rl?[rl[0],rl[1]]:[Q.bx-120,Q.by-90];
        {const T=[];for(let i=1;i<=5;i++){const uu=Math.max(0,u-i*.06),q=lerp2(s0,e0,uu);q[1]-=60*Math.sin(Math.PI*uu);T.push(q)}qrockTrail(T,22)}
        const pos=lerp2(s0,e0,u);pos[1]-=60*Math.sin(Math.PI*u);qrock(pos[0],pos[1],26,tt*14,true);qflame(pos[0]+10,pos[1]-18,10,34,3,'rgba(255,170,70,.85)');
      }else{
        /* le bloc se fracasse sur celui du Veilleur */
        if(d<.14)COLFX.etoile(ctx,e0[0],e0[1],80*(1-d*5),9,.3,'#ff9a35',.45);
        if(!reduce)COLFX.eclats(ctx,e0[0],e0[1],d,26,['#7a4048','#2a1224','#ff9a35','#4a2438'],320,70,gy+8,520);
        fdPuff(ctx,e0[0],e0[1]+6,d,5,17);
      }
    }else if(h.k==='fall'){
      if(d<-.8||d>.5)continue;
      const x=QH[0]+26,gyy=QH[1]-6;
      if(d>=-.42&&d<=.02){
        const u=clamp01((d+.42)/.42),y=d<0?-50+(gyy+50)*u*u:gyy+d*1100;
        qrockTrail([1,2,3,4].map(i=>[x+(i%2?5:-5),y-i*22]),22);
        qrock(x,y,28,tt*7+x,true);
      }
      if(d>.0&&!reduce)COLFX.eclats(ctx,x,gy,d,16,['#7a4048','#2a1224','#ff9a35'],260,100,gy+8,520);
      if(d<-.12){ /* flèche : orange, puis rouge quand il faut esquiver */
        const red=d>=-.3,al=red?.95:.35+.35*Math.abs(Math.sin(Q.time*18));
        ctx.save();ctx.fillStyle=red?(LB.access.get('dalton')?'rgba('+LB.access.T.violetRgb+','+al+')':'rgba(255,45,40,'+al+')'):'rgba(255,150,50,'+al+')';ctx.beginPath();ctx.moveTo(x-12,26);ctx.lineTo(x+12,26);ctx.lineTo(x,52);ctx.closePath();ctx.fill();ctx.restore();
      }
    }else if(h.k==='fire'){
      /* boule de feu (Difficile) : même style que les tornades, aplats découpés ; annoncée à la gueule (FEU.tell) par une étoile qui grandit, puis vol (FEU.fly) */
      if(d<-(FEU.tell+FEU.fly)||d>.04)continue;if(d>=-FEU.fly){FXN.boule(ctx,[Q.bx+Q_FEU[0],Q.by+Q_FEU[1]],[QH[0]+26,QH[1]-2],clamp01((d+FEU.fly)/FEU.fly),tt);continue}
      const s0=[Q.bx+Q_FEU[0],Q.by+Q_FEU[1]];
      if(d<-FEU.fly){const g=clamp01((d+FEU.tell+FEU.fly)/FEU.tell);COLFX.etoile(ctx,s0[0],s0[1],10+36*g,10,tt*7,'#ff9a35',.5);COLFX.etoile(ctx,s0[0],s0[1],(10+36*g)*.5,8,-tt*9,'#ffe08a',.55);continue}
      const u=clamp01((d+FEU.fly)/FEU.fly),e0=[QH[0]+26,QH[1]-2],pos=lerp2(s0,e0,u);
      for(let i=5;i>=1;i--){const q=lerp2(s0,e0,Math.max(0,u-i*.06));ctx.fillStyle='rgba(255,150,50,'+(.34-i*.05)+')';ctx.beginPath();ctx.arc(q[0],q[1],15-i*2,0,6.283);ctx.fill()}
      colGlow(ctx,pos[0],pos[1],40,'255,170,80',.6);
      COLFX.flamme(ctx,pos[0]+8,pos[1]+4,14,38,-10,tt*14);
      ctx.fillStyle='#ffe9a0';ctx.beginPath();ctx.arc(pos[0],pos[1],9,0,6.283);ctx.fill();ctx.fillStyle='#fffbea';ctx.beginPath();ctx.arc(pos[0]-2,pos[1]-2,4,0,6.283);ctx.fill();
    }
  }
}

function heroPose(){
  const p=Q.pl,c=Q.cn;
  let x=Q.hx,y=Q.hy,rot=0,sa=-.12,glow=0;
  if(c){
    const t=c.t;
    if(c.k==='stab'){
      /* pas en avant (28 px, 1er novembre : la robe reste sur le bloc), rayon droit sur le torse */
      const adv=t<.3?eo(t/.3):t<.7?1:1-fdE(clamp01((t-.7)/.45));x+=28*adv;rot=-.04*adv;
    }else if(c.k==='head'){
      /* le Veilleur reste sur son bloc : seul son rayon monte vers la tête (1er novembre) */
      glow=t>=.3&&t<.85?.6:0;
    }else if(c.k==='beam'){
      glow=clamp01(t/.75);
      if(t>1.3)glow=Math.max(0,1-(t-1.3)/.3);
    }else if(c.k==='final'){
      /* coup ultime : le Veilleur reste au sol, un pas en avant sur son bloc ; seul le rayon vise (1er novembre) */
      if(t<1.1){glow=t/1.1}
      else{const u=fdE(clamp01((t-1.1)/.45));x+=28*u;glow=t<1.55?1:Math.max(.5,1-(t-1.55)/3)}
    }
    if(QR.rg){x=Q.hx;rot=0;glow=clamp01((c.t-.9)/.5)*(c.t<2.3?1:Math.max(0,1-(c.t-2.3)/.5))}
    const tgt=qBeamTarget(c);if(tgt)sa=Math.atan2(tgt[1]-(y+WH[1]),tgt[0]-(x+WH[0]));else sa=-.7;
  }else if(qSideK()>0){
    /* esquive : pas de côté sur le bloc (pose dodgeSide du Chapitre II), inclinaison autour des pieds (corps décalé de 44 px) */
    const k=qSideK(),r=DG.side.rot*k;x+=DG.side.dx*k+44*Math.sin(r);y+=44-44*Math.cos(r);rot=r;
  }else if(p.s==='hurt'){
    const u=Math.min(1,p.t/p.rd);x-=34*(1-u);rot=-.35*(1-u);
  }else if(p.s==='down'){
    /* défaite : le Veilleur s'effondre du bloc sur le rebord (DG.drop plus bas) */
    x-=Math.min(p.t,.8)*40;y+=Math.min(DG.drop,p.t*140);rot=-Math.min(1.45,p.t*5);
  }
  /* fin : le Veilleur revient debout sur son bloc et regarde le Colosse plonger, puis s'envoler */
  if(Q.mode==='lake'){const e=fdE(clamp01(Q.lt/.6));x+=(Q.hx-x)*e;y+=(Q.hy-y)*e;sa=-1.15;glow=Q.erupt?.8:.35;rot=0}
  return{x,y,rot,sa,glow};
}
const WH=[34,-8];
/* avancement du pas de côté (0 à 1 à 0, sur DG.side.dur depuis l'appui) ; 0 hors esquive, pendant un coup reçu, un contre ou la défaite */
function qSideAge(){const p=Q.pl;return p.s==='act'?p.t:Q.time-Q.sideT}
function qSideK(){const p=Q.pl,g=qSideAge();return Q.cn||p.s==='hurt'||p.s==='down'||Q.mode==='lake'||g<0||g>=DG.side.dur?0:Math.sin(Math.PI*g/DG.side.dur)}
/* intensité du rayon de contre (phase II) à l'instant t */
function qBeamAl(c){const t=c.t;if(c.k==='stab')return t>=.28&&t<.62?(t<.35?(t-.28)/.07:1-(t-.35)/.27):0;if(c.k==='head')return t>=.48&&t<.85?(t<.55?(t-.48)/.07:1-(t-.55)/.3):0;if(c.k==='final')return t>=1.45&&t<3.5?Math.min(1,(t-1.45)/.1)*(t<3.2?1:1-(t-3.2)/.3):0;return 0}
function qSwordTip(){const h=heroPose();return[h.x+WH[0]+Math.cos(h.sa)*80,h.y+WH[1]+Math.sin(h.sa)*80]}
function drawHero2(){
  const h=heroPose(),t=Q.time,p=Q.pl,c=Q.cn;
  /* le Veilleur commun (LB.drawWatcher), corps réduit pendant la chute dans le puits ; la phase donne sa géométrie */
  const c2=Q.cn,hitk=c2?qBeamAl(c2):0;
  const sk=qSideK(),pose=c?'counter':sk>0?'dodgeSide':p.s==='hurt'?'hurt':p.s==='down'?'fall':'idle';
  const opt={k:sk,dx:0,dy:0,rot:h.rot,rot2:0,sx:1,sy:1,breath:!c,body:{dy:44,s:.8},aura:h.glow,
    glow:Math.max(.35,h.glow,hitk),lanternCol:LB.watcherLanternCol(Q.pl,h.glow>0||hitk>0)};
  /* bâton planté au repos (garde commune) ; pointé vers la cible pendant un contre et devant le lac */
  if(c||Q.mode==='lake')Object.assign(opt,{hand:WH,sa:h.sa,L:80});
  /* image rémanente du pas de côté, vers sa place de départ, comme au Chapitre II */
  if(sk>0&&qSideAge()<DG.side.ghost){ctx.save();ctx.globalAlpha=DG.side.ga;LB.drawWatcher(ctx,h.x+DG.side.gx,h.y,pose,t,Object.assign({},opt,{aura:0}));ctx.restore()}
  const ent=Q.mode==='intro';if(ent)RET.entree(h,opt,Q.t);   /* il se reçoit pieds en avant et amortit */
  LB.drawWatcher(ctx,h.x,h.y,pose,t,opt);if(ent)RET.poussEntree(Q.t);
}
function drawFx2(){
  const S=R||Q;
  if(R)fxPoser(R.sparks,DECK);
  fxEtincelles(S.sparks,S===Q&&Q.mode==='lake'?3:0); /* fin de phase II : une étincelle sur trois */
  ctx.globalAlpha=1;
  /* effets d'impact dans la DA actuelle : aplats nets (étoiles d'or et de crème, flammes découpées), plus d'anneaux, de dégradés ni de bleu ; mêmes effets pour les phases II et III */
  for(const r of S.rings){
    const u=1-r.life/r.max;
    ctx.save();ctx.globalAlpha=1-u;COLFX.etoile(ctx,r.x,r.y,24+90*u,8,u*1.5,'#ffe9a0',.38);COLFX.etoile(ctx,r.x,r.y,10+40*u,8,-u,'#fffbea',.4);ctx.restore();
  }
  for(const f of S.fbs){
    const u=f.t/.7,al=Math.max(0,1-u*u),tm=reduce?0:f.t;
    ctx.save();ctx.translate(f.x,f.y);
    ctx.globalAlpha=al;COLFX.etoile(ctx,0,0,70*f.big*(1-u*.5),10,u,'rgba(255,214,110,.6)',.4);COLFX.etoile(ctx,0,0,34*f.big*(1-u),10,-u,'#fffbea',.4);
    ctx.globalAlpha=1;FXN.gerbe(ctx,u,f.big,tm);
    ctx.restore();
  }
  for(const e of S.exps){
    const u=e.t/.9,rr=(30+300*eo(u))*e.s,al=Math.max(0,1-u*1.1);
    ctx.save();ctx.globalAlpha=al;COLFX.etoile(ctx,e.x,e.y,rr*.8,12,u*2,'rgba(255,214,110,.55)',.4);COLFX.etoile(ctx,e.x,e.y,rr*.5,12,-u,'#ffe9a0',.4);COLFX.etoile(ctx,e.x,e.y,rr*.25,10,u,'#fffbea',.45);ctx.restore();
  }
  ctx.textAlign='center';
  for(const f of S.floats){
    const u=1-f.life/f.max;
    ctx.globalAlpha=clamp01(f.life/f.max*1.6);
    ctx.font='800 '+Math.round(f.sz*(1+.45*Math.max(0,1-u*7)))+'px '+DISPLAY;ctx.fillStyle=f.col;
    ctx.lineWidth=5;ctx.lineJoin='round';ctx.strokeStyle='rgba(0,0,0,.7)';ctx.strokeText(f.txt,f.x+f.sz*2,f.y-26*u);
    ctx.fillText(f.txt,f.x+f.sz*2,f.y-26*u);
  }
  ctx.globalAlpha=1;ctx.textAlign='start';
}
function drawHints2(){
  if(!LB.help.on()||Q.mode!=='play')return;
  const p=Q.pl,a=Q.atk;
  if(a&&p.s!=='counter'){
    const A=HD('dodge').act;   /* la frise : toute la série (LB.cue.track) */
    LB.cue.track(ctx,QH[0],QH[1]-165,a.hits.filter(x=>!x.done).map(h=>cueTap(h.at-a.t,A)),A,false);
  }
  LB.drawRecoveryBar(ctx,QH[0],QH[1]+44,p); /* barre de récupération sous les pieds : repère d'aide, jamais rouge (la lanterne l'est) */
}


/* ripostes après esquive parfaite (dessin seulement, dans les durées du jeu : estoc .35 / fin 1.15, tête .55 / 1.45, rayon .85 / 1.65, coup ultime 1.55) :
   griffes = éclat à bout portant ; ailes = aile déchirée par le rayon ; débris = bloc renvoyé au bâton ; cri = rayon dans la gueule (le jeu n'a pas de riposte au cri) ;
   attaque finie par la queue = queue clouée et éteinte ; coup ultime = la lumière sort par les fissures */
const FD_LUX=['rgba(255,206,104,.55)','#ffe9a0','#fffbea'];
function drawCnFx(){
  const c=Q.cn;if(!c||QR.rg)return; /* fin de rage : la riposte du creuset a ses propres effets (fdRipFx) */
  const tt=reduce?0:Q.time,tip=qSwordTip(),to=qBeamTarget(c);
  {const al=qBeamAl(c);if(al>0&&!(c.k==='head'&&QR.kind==='wings')){const w=c.k==='final'?26*(1+.08*Math.sin(tt*50)):16;lanternBeam(tip,to,w,al)}}
  if(c.k==='beam'){
    /* contre des débris : la lumière monte vers la voûte, puis trois colonnes tombent d'en haut sur le Colosse, au moment de l'éclat de dégât */
    if(c.t>=.2&&c.t<.62){const u=fdE((c.t-.2)/.3);ctx.save();ctx.globalAlpha=u<1?1:Math.max(0,1-(c.t-.5)/.12);COLFX.poly(ctx,[[tip[0]-4,tip[1]],[tip[0]-2,tip[1]-(tip[1]+10)*u],[tip[0]+2,tip[1]-(tip[1]+10)*u],[tip[0]+4,tip[1]]],'#ffe9a0');ctx.restore()}
    for(let k=0;k<3;k++){const t0=.5+k*.1,u=(c.t-t0)/.45;if(u<=0||u>=1)continue;const x=to[0]+(k-1)*62,w=22*(1-u*.4),yb=to[1]+34-Math.abs(k-1)*20;
      FXN.rayon(ctx,[x+18,-30],[x,yb],.02+u*.96,w*1.5);
      if(u>.3){const v=(u-.3)/.7;COLFX.etoile(ctx,x,yb,70*(1-v),10,.2,'#ffe58a',.4);if(!reduce)COLFX.eclats(ctx,x,yb,v*.8,10,['#7a4048','#ffe58a','#4a2438'],260,71+k,null,500)}}
  }
  if(c.k==='stab'&&c.t>=.35&&c.t<1.1){
    /* contre des griffes : la lumière frappe la main, les griffes éclatent et volent */
    const u=(c.t-.35)/.7,H=[to[0]-70,to[1]+40];ctx.save();ctx.globalAlpha=1-u*u;
    for(let i=0;i<3;i++){const a=-2.4+i*.55,x=H[0]+Math.cos(a)*170*u,y=H[1]+Math.sin(a)*170*u+420*u*u,r=a+u*(i%2?11:-11);
      COLFX.poly(ctx,[[x+Math.cos(r)*24,y+Math.sin(r)*24],[x+Math.cos(r+2.6)*7,y+Math.sin(r+2.6)*7],[x+Math.cos(r+3.7)*6,y+Math.sin(r+3.7)*6]],'#e7c9a2');COLFX.poly(ctx,[[x+Math.cos(r)*24,y+Math.sin(r)*24],[x+Math.cos(r+2.6)*7,y+Math.sin(r+2.6)*7],[x,y]],'#9a6a5e')}
    ctx.restore()}
  if(c.k==='head'&&QR.kind==='wings'&&c.t>=.55&&c.t<1.3){
    /* contre des ailes : le souffle de la lame rabat les ailes, une gerbe de flammes jaillit des pointes */
    const u=(c.t-.55)/.75,g=1-u;[[Q.bx-235,Q.by-70],[Q.bx+215,Q.by-80]].forEach(([x,y],i)=>{COLFX.flamme(ctx,x,y,18,(110+40*i)*g,i?12:-12,tt*14+i,Math.max(0,g));COLFX.flamme(ctx,x+(i?24:-24),y+26,12,70*g,i?10:-10,tt*16+i,Math.max(0,g))})}
  if(c.k==='stab'&&c.t>=.3&&c.t<.8){
    /* éclat à bout portant : l'estoc touche la poitrine, la griffe saute */
    const u=(c.t-.35)/.45;
    if(c.t<.62){COLFX.etoile(ctx,to[0],to[1],90*(1-Math.max(0,u)*.6),10,.2,'#ffd66a',.4);COLFX.etoile(ctx,to[0],to[1],48*(1-Math.max(0,u)),10,.5,'#fffbea')}
    if(!reduce&&u>0)COLFX.eclats(ctx,to[0],to[1],u*.8,22,['#ffe58a','#6a3a50','#ff9a35','#2c1534'],300,9,null,500);
  }
  if(c.k==='head'&&QR.kind==='wings'&&c.t>=.1&&c.t<.8){
    /* contre des ailes : une lame de lumière en croissant part de la lanterne, fend les flammes et vient frapper la tête */
    const u=Math.min(1,(c.t-.1)/.45),e=fdE(u),dx=to[0]-tip[0],dy=to[1]-tip[1],an=Math.atan2(dy,dx),al=c.t<.55?1:Math.max(0,1-(c.t-.55)/.25);
    ctx.save();
    for(let i=4;i>=0;i--){const v=Math.max(0,e-i*.07),x=tip[0]+dx*v,y=tip[1]+dy*v,R=24+70*v;ctx.globalAlpha=al*(i?.18:1);fdCroissant(ctx,x,y,an,R,'rgba(255,214,110,.6)',.5);if(!i){fdCroissant(ctx,x,y,an,R*.86,'#ffe9a0',.42);fdCroissant(ctx,x,y,an,R*.6,'#fffbea',.3)}}
    ctx.restore();
    if(c.t>.5){COLFX.etoile(ctx,to[0],to[1],80*Math.max(0,1-(c.t-.5)*3.3),10,.2,'#ffd66a',.4);if(!reduce)COLFX.eclats(ctx,to[0],to[1],c.t-.52,16,['#ffe58a','#fffbea','#ff9a35'],260,88,null,420)}
  }
  if(c.k==='final'&&c.t>=1.55&&c.t<3.6){
    /* le coup ultime : plaques d'armure arrachées, flammes qui sortent des fissures, arc de lumière à l'impact */
    {const u=(c.t-1.55)/1.2,cx=Q.bx-20,cy=Q.by-4;fdPlates(ctx,cx,cy,u);
     const jf=Math.max(0,1-(c.t-1.6)/1.6);[[-30,-60],[20,-20],[-60,10],[35,50],[-10,-110],[60,-80]].forEach(([x,y],i)=>COLFX.flamme(ctx,cx+x,cy+y,10,70*jf,(i%2?8:-8),tt*15+i,jf));
     if(c.t<1.95){const v=(c.t-1.55)/.4;COLFX.etoile(ctx,cx,cy,260*(1-v*.6),16,.1,'rgba(255,214,110,.5)',.4)}}
    /* la lumière ressort par les fissures du Colosse */
    const jet=fdE((c.t-1.6)/.4)*(1-fdE((c.t-3.0)/.5)),cx=Q.bx-20,cy=Q.by-4;
    if(jet>0){
      LB.fx.lames(ctx,cx,cy,14,300*jet,11,.5+Math.sin(tt*3)*.05,17*jet,FD_LUX);
      COLFX.etoile(ctx,cx,cy,40+30*jet+Math.sin(tt*30)*6,10,tt*4,'#fffbea',.4);
    }
  }
}
function qBeamTarget(c){
  if(QR.rg&&QR.geo&&QR.front)return c.dmg?QR.front:fdG(QR.geo.cut); /* fin de rage : le rayon vise le câble, l'éclat de dégât la tête où tombe la lave */
  return c.k==='head'?[Q.bx,Q.by-92]:c.k==='beam'?[Q.bx-30,Q.by-4]:c.k==='final'?[Q.bx-20,Q.by-4]:[Q.bx-30,Q.by-4];
}
function renderQ(){
  qLayout();
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.clearRect(0,0,W,H);
  ctx.save();
  if(Q.shake>0&&!reduce&&LB.access.get('shake')){const sk=Q.mode==='lake'?.35:1;ctx.translate(rand(-1,1)*Q.shake*sk,rand(-1,1)*Q.shake*sk)} /* fin de phase II : secousse adoucie */
  if(Q.cn&&Q.cn.k==='final'&&!reduce){const k=COLFX.choc(Q.cn.t,1.55,1,.2)*7;ctx.translate(rand(-1,1)*k,rand(-1,1)*k)} /* le coup ultime secoue l'écran en plus */
  DYN.cam(Q,2);
  fdRec();
  FDN.back();
  /* rage : voile sombre pendant le cri */
  if(Q.boss.s==='rage'){const b=Q.boss,v=.45*fdE(b.t/.5)*(1-fdE((b.t-(b.dur-.4))/.4));if(v>.01){ctx.fillStyle='rgba(40,4,14,'+v+')';ctx.fillRect(-20,-20,W+40,H+40)}}
  fxNuit(Q.flash*(Q.mode==='lake'?.3:1));
  ctx.save();ctx.translate(0,qDive());
  drawBoss2();
  ctx.restore();
  FDN.dessus();
  drawHits2();
  drawHero2();
  drawCnFx();
  fdRipFx();
  drawHints2();
  drawFx2();drawPfx();
  DYN.braises();
  ctx.restore();
  ctx.drawImage(pVig(),0,0,W,H);
  fxBlesse(Q.hurt);
  let fade=0;
  if(Q.mode==='intro')fade=1-clamp01(Q.t/.7);
  if(Q.mode==='lake'&&Q.splash)fade=clamp01((Q.lt-Q.splash-1.9)/.9);
  if(fade>0){ctx.fillStyle='rgba(0,0,0,'+fade+')';ctx.fillRect(0,0,W,H)}
  if(Q.mode==='intro')planEntree(ctx,Q2_IN,Q.t,Q2_IN.nom,LORE[2].eye);
}
