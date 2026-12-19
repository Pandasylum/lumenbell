/* Planche lot 5 VFX (C1, sorts et contres), version Fable v2. Glissé dans l'IIFE du vrai Chapitre I : Avant = jeu actuel, Après = ces fonctions.
   Direction (retours de Kevin du 18 déc. : seule la phase III plaît) : toute la phase I parle la langue de la phase III.
   - impacts : l'étoile courte et les éclats de matière de la phase III (k3contact), plus d'anneau bleu, de lames ni de rayons ;
   - contre du souffle : le Veilleur ne quitte plus sa place, trois comètes partent de la lanterne (le contre du souffle de la phase III) ;
   - crochet : la boule rebondit sur la garde et accélère jusqu'à son visage, un seul impact ;
   - coup reçu : le Veilleur recule sans s'écraser (plus d'effet caoutchouc) ;
   - la nuit se referme derrière les personnages à l'impact (plus de voile blanc qui grise l'écran) ;
   - le feu annonce le feu (fissure de braise, boule qui s'embrase : plus de « ! » ni de « !! »), le souffle paré se fend sur la garde, les étincelles se posent.
   Aucune durée de combat touchée. Réglages dans VB. */
const VB={nuit:{k:1.15,max:.62,rgb:'9,7,24'},blesse:{k:2.2,rgb:'120,10,22'},
  sol:{vie:[.5,.95],glisse:.15},
  coup:{k:1.3},
  cometes:{n:3,depart:.04,ecart:.06,vol:.26,arc:[-64,-26,-96],cible:ORB_T},
  blesse2:{sy:0,damp:11},
  fendu:{vie:.3,haut:[14,-128],bas:[34,70]},
  ferme:{jet:.22,faille:.3},
  boule:{temps:[.28,.7],larg:.22}};
const A={drawFx,drawFx2,drawChainTell,drawDblTell,drawFlame,drawJets,drawRock};
const OR=['#fffbea','#ffe9a0','#ffd66a','#f2b640','#d9a23c'],FEU=['#ffe08a','#ff9a35','#d4501f','#8e2418'],PIERRE=['#654055','#2c1534','#3a1b38'];
let vOn=true;const on=()=>vOn;
const tm=()=>reduce?0:(R||Q||G).time||0;
/* ---- la nuit se referme (remplace le voile blanc) ; coup reçu : la braise mord les bords de l'image (remplace le voile rouge plein écran) ---- */
function nuit(f){if(!vOn||!(f>0))return;ctx.fillStyle='rgba('+VB.nuit.rgb+','+Math.min(VB.nuit.max,f*VB.nuit.k)+')';ctx.fillRect(-30,-30,W+60,H+60)}
let BL=null;
function blesse(h){if(!(h>0))return;if(!BL){BL=document.createElement('canvas');BL.width=240;BL.height=135;const x=BL.getContext('2d'),g=x.createRadialGradient(120,67,40,120,67,150);
    g.addColorStop(0,'rgba('+VB.blesse.rgb+',0)');g.addColorStop(.55,'rgba('+VB.blesse.rgb+',.35)');g.addColorStop(1,'rgba('+VB.blesse.rgb+',.95)');x.fillStyle=g;x.fillRect(0,0,240,135)}
  ctx.save();ctx.globalAlpha=Math.min(1,h*VB.blesse.k);ctx.drawImage(BL,0,0,W,H);ctx.restore()}
/* ---- étincelles : éclats taillés (plus de carrés), tons de la lanterne et de la braise (plus de bleu ni de blanc pur) ; celles qui retombent se posent et refroidissent ---- */
const TEINTE={};
function teinte(c){let v=TEINTE[c];if(v)return v;v=c;if(c[0]==='#'&&c.length===7){const r=parseInt(c.slice(1,3),16),g=parseInt(c.slice(3,5),16),b=parseInt(c.slice(5,7),16);
    if(b>r+8)v=g>220?OR[1]:OR[3];else if(r>245&&g>245&&b>235)v=OR[0]}return TEINTE[c]=v}
function poser(S,sol){for(const s of S){if(s.ld||!(s.g>100)||s.col==='#9a8a9e'||s.vy<=0||s.y<sol)continue;
  s.ld=1;s.y=sol-1;s.vy=0;s.g=0;s.vx*=VB.sol.glisse;s.life=s.max=rand(VB.sol.vie[0],VB.sol.vie[1])}}
function etincelles(S,pas){let n=0;for(const s of S){if(pas&&(n++%pas))continue;const a=clamp01(s.life/s.max);ctx.globalAlpha=a;
  if(s.ld){const w=s.sz*1.6,h=Math.max(1.5,s.sz*.55);ctx.fillStyle=a>.7?FEU[0]:a>.38?FEU[1]:'#a83418';ctx.beginPath();ctx.moveTo(s.x-w,s.y);ctx.lineTo(s.x,s.y-h);ctx.lineTo(s.x+w,s.y);ctx.lineTo(s.x,s.y+h*.5);ctx.fill()}
  else if(s.col==='#9a8a9e'){if(sansDash())continue;ctx.fillStyle=s.col;ctx.fillRect(s.x-s.sz/2,s.y-s.sz/2,s.sz,s.sz)}
  else{const d=s.sz*1.15,q=s.x*.07+s.life*11;ctx.fillStyle=teinte(s.col);ctx.beginPath();ctx.moveTo(s.x+Math.cos(q)*d,s.y+Math.sin(q)*d);ctx.lineTo(s.x+Math.cos(q+2.3)*d*.8,s.y+Math.sin(q+2.3)*d*.8);ctx.lineTo(s.x+Math.cos(q+4.1)*d*.6,s.y+Math.sin(q+4.1)*d*.6);ctx.fill()}}
  ctx.globalAlpha=1}
const sansDash=()=>{const p=G.pl;return !Q&&!R&&(p.s==='dash'||p.s==='stab'||p.s==='back')};
function semer(S,x,y,n,vx){for(let i=0;i<n;i++){const L=rand(.5,.9);addSpark(S,{x:x+rand(-4,4),y:y+rand(-4,4),vx:(vx||0)+rand(-40,40),vy:rand(-90,10),g:420,life:L,max:L,col:OR[1+i%3],sz:rand(2.5,4.5)})}}
/* ---- parade (coup bloqué, phase I) : l'étoile d'or et de crème des phases II et III (même dessin que drawFx2), rien d'autre ---- */
function parades(L){for(const r of L){if(r.x>PX+260)continue;const u=1-r.life/r.max;
  ctx.save();ctx.globalAlpha=1-u;COLFX.etoile(ctx,r.x,r.y,24+90*u,8,u*1.5,'#ffe9a0',.38);COLFX.etoile(ctx,r.x,r.y,10+40*u,8,-u,'#fffbea',.4);ctx.restore()}}
/* ---- coup porté d'un contre : le contact de la phase III (k3contact : étoile courte, éclats de lumière et de pierre qui retombent) ; R = ligne de COL_H ---- */
function coup(x,y,u,R,sc){k3contact(ctx,[x,y],u,R.st[0]*VB.coup.k*sc,R.ec[3],CN3_COUPS)}
/* ---- contre du souffle : trois comètes de la lanterne au torse (celles du contre du souffle en phase III), le Veilleur reste à sa place ---- */
let cm={t:9,mark:0};
function cometes(){const b=G.boss,C=VB.cometes;if(b.s==='fl_stab'){cm.t=b.t;cm.mark=G.time;cm.bt=b.t}else if(cm.t<2)cm.t=cm.bt+(G.time-cm.mark);if(cm.t>1.4)return;
  const A=cm.A=(b.s==='fl_stab'&&WL)?WL.slice():(cm.A||WL||[PX+48,DECK-166]),t=cm.t,tmm=tm();
  k3charge(ctx,A,t/(C.depart+C.ecart*C.n),tmm);
  for(let i=0;i<C.n;i++){const u=(t-C.depart-i*C.ecart)/C.vol;if(u<0)continue;const pos=v=>[A[0]+(C.cible[0]+(i-1)*10-A[0])*v*v*(3-2*v)*.999+0,A[1]+(C.cible[1]+(i-1)*14-A[1])*v+C.arc[i]*Math.sin(v*Math.PI)];
    if(u<1){for(let j=6;j>0;j--){const v=u-j*.05;if(v>0){const q=pos(v);COLFX.etoile(ctx,q[0],q[1],13-j*1.5,4,j+tmm*9,'rgba(255,224,130,'+(.8-j*.11)+')',.4)}}const q=pos(u);COLFX.etoile(ctx,q[0],q[1],17,6,tmm*11,'#f2b640',.55);COLFX.etoile(ctx,q[0],q[1],9,6,-tmm*9,'#fffbea',.6)}
    else if(i<C.n-1){const d=(t-C.depart-i*C.ecart-C.vol),q=pos(1);if(d<.18)COLFX.etoile(ctx,q[0],q[1],42*(1-d*4),8,i,'#fff3b0',.4);if(!reduce)COLFX.eclats(ctx,q[0],q[1],d,9,['#ffe58a','#ff9a35','#6a3a50'],230,30+i,DECK+5)}}}
/* ---- fissure de braise à k décroissant : elle se referme au lieu de disparaître ---- */
function faille(x,k,t){if(k<=0)return;const w=40+120*k;let sd=23;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const P=[];for(let i=0;i<=8;i++)P.push([x-w+2*w*i/8,10+(i%2?14:-2)*k+rn()*6]);
  ctx.save();ctx.globalAlpha=k;ctx.lineCap='round';ctx.lineJoin='miter';
  [[16,'#12040e'],[10,FEU[3]],[5,'#e9561b'],[2,FEU[0]]].forEach(([lw,col])=>{ctx.strokeStyle=col;ctx.lineWidth=lw*(.4+.6*k);ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke()});
  ctx.restore()}
/* ---- flammes qui lèchent un point (boule du double crochet) : n langues en couronne ---- */
function couronne(p,r,h,n,ph,a){for(let i=0;i<n;i++){const an=-1.2+i*(2.4/(n-1));ctx.save();ctx.translate(p[0],p[1]);ctx.rotate(an);COLFX.flamme(ctx,0,-r*.5,r*.42,h*(.8+.2*Math.sin(ph*1.3+i*2)),0,ph+i*1.7,a);ctx.restore()}}
const EV=[];let fPrev='',fendu=null,jfPrev=null;
function fendre(t0,gros){fendu={t0,gros}}
function drawFendu(){if(!fendu)return;const F=VB.fendu,u=(G.time-fendu.t0)/F.vie;if(u>=1||u<0){fendu=null;return}
  const k=fendu.gros?1:.6,e=eo(u),a=1-u*u,o=[BAR[0]+4,BAR[1]];
  COLFX.jet(ctx,o,[o[0]+F.haut[0]*e*k,o[1]+F.haut[1]*e*k],(12+16*e)*k,tm(),a);
  COLFX.jet(ctx,o,[o[0]+F.bas[0]*e*k,Math.min(DECK-2,o[1]+F.bas[1]*e*k)],(10+12*e)*k,tm()+3,a)}
const OUT={
  drawFx(){poser(G.sparks,DECK);const p=G.pl;
    const R0=G.rings,S0=G.sparks;G.rings=[];G.sparks=[];A.drawFx();G.rings=R0;G.sparks=S0;
    for(const e of EV)if(e.k==='pierre'&&!reduce)COLFX.eclats(ctx,e.x,e.y,G.time-e.t0,18,[PIERRE[0],PIERRE[1],FEU[1],PIERRE[2]],270,7,DECK+2);
    etincelles(G.sparks);parades(G.rings);cometes()},
  drawFx2(){const S=R||Q;if(!S)return A.drawFx2();if(R)poser(R.sparks,DECK);const s0=S.sparks;S.sparks=[];A.drawFx2();S.sparks=s0;etincelles(s0,S===Q&&Q.mode==='lake'?3:0)},
  /* souffles enchaînés : la gueule se fend de braise et aspire les braises, comme un jet de fureur (plus de « ! » ni de halo bleu) */
  drawChainTell(x,y,t){jetCharge([x+4,y+2],clamp01(t/.28),tm())},
  /* double crochet : la boule à pointes s'embrase deux fois pendant l'élan, un embrasement par coup à venir (plus de « !! ») */
  drawDblTell(t){const b=G.boss,P=PT.tip;if(!P)return;const B=VB.boule;let k;
    if(b.s==='windup'){const u=t/T.windup;k=Math.max(Math.exp(-Math.pow((u-B.temps[0])/B.larg,2)),Math.exp(-Math.pow((u-B.temps[1])/B.larg,2)))}else k=.75;
    const ph=tm()*14;couronne(P,30,26+44*k,5,ph,clamp01(.35+k));COLFX.etoile(ctx,P[0],P[1],(10+14*k),8,ph*.15,FEU[1],.45);COLFX.etoile(ctx,P[0],P[1],(5+8*k),8,-ph*.15,'#fff6d8',.45)},
  /* souffle paré : il s'écrase sur la garde et se fend en deux langues (rien ne disparaît en une image) */
  drawFlame(){const b=G.boss;if(fPrev==='fl_out'&&b.s!=='fl_out'&&b.s!=='fl_rec')fendre(G.time,true);fPrev=b.s;A.drawFlame();drawFendu()},
  drawJets(){const b=G.boss,F=G.fy;
    if(G.jf&&G.jf!==jfPrev&&F&&F.ok[F.i-1])fendre(G.time,false);jfPrev=G.jf;
    if(F&&b.s==='fy_j'&&b.t<VB.ferme.jet){const k=1-b.t/VB.ferme.jet;ctx.save();ctx.globalAlpha=k;jetCharge(JET_O[F.i%4],k,tm());ctx.restore()}
    A.drawJets();if(b.s!=='fl_out'&&!(b.s==='fl_stab'&&b.t<.25))drawFendu()},
  drawRock(){const b=G.boss;A.drawRock();if(b.s==='rk_j'&&b.t<VB.ferme.faille)faille(RKX[b.rki||0],1-b.t/VB.ferme.faille,tm())}
};
const lh=legHit;legHit=function(){const n=G.sparks.length;lh.apply(this,arguments);if(vOn){G.wound=0;for(let i=n;i<G.sparks.length;i++){G.sparks[i].x+=ORB_T[0]-(BX-62);G.sparks[i].y+=ORB_T[1]-(DECK-58)}}};
const rr=resolveRock;resolveRock=function(){EV.push({k:'pierre',x:RK[0],y:RK[1],t0:G.time});if(EV.length>6)EV.shift();return rr.apply(this,arguments)};
/* points du rendu lus par les remplacements de texte de build.py */
const PT={tip:null,on,nuit,blesse,coup,face:()=>[colMouthW[0]-(G.ix||0)+2,colMouthW[1]-10]};window.__vfxP=PT;
const H0=Object.assign({},LB.WATCHER_T.anim.hurt),P0=LB.WATCHER_POSES.hurt;
function vfxSet(b){vOn=b;const S=b?OUT:A;drawFx=S.drawFx;drawFx2=S.drawFx2;drawChainTell=S.drawChainTell;drawDblTell=S.drawDblTell;drawFlame=S.drawFlame;drawJets=S.drawJets;drawRock=S.drawRock;
  const H=LB.WATCHER_T.anim.hurt;H.sy=b?VB.blesse2.sy:H0.sy;H.damp=b?VB.blesse2.damp:H0.damp;LB.WATCHER_POSES.hurt=b?(k=>Object.assign(P0(k),{sy:1})):P0}
vfxSet(true);
