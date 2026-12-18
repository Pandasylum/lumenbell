/* Planche lot 5 VFX (C1, sorts et contres), version Fable. Glissé dans l'IIFE du vrai Chapitre I : Avant = jeu actuel, Après = ces fonctions.
   Direction « la nuit et la lanterne » :
   - la puissance vient du contraste, pas du blanc : à l'impact la nuit se referme derrière les personnages (voile de nuit sous le Colosse et le Veilleur),
     le coup est la seule chose claire. Plus de voile blanc qui grise tout l'écran. Même mécanique que le voile sombre du cri de rage (drawSombre) ;
   - une seule langue pour tous les coups : celle du contre de la rage (étoile d'or découpée, lames, éclats de pierre), à trois tailles : parade, contre, rage ;
   - le feu du Colosse annonce le feu : la fissure de braise des jets de fureur sert aussi au souffle enchaîné et à la boule du double crochet (plus de « ! » ni de « !! », plus de bleu) ;
   - rien ne disparaît en une image : le souffle paré s'écrase et se fend sur la garde, les fissures se referment, les étincelles tombent, se posent et refroidissent.
   Aucune durée de combat touchée. Réglages dans VB. */
const VB={nuit:{k:1.15,max:.62,rgb:'9,7,24'},blesse:{k:2.2,rgb:'120,10,22'},
  sol:{vie:[.5,.95],glisse:.15},
  parade:{r:[26,74],lames:5,L:[58,34]},
  coup:{k:1.45,vie:.36,lames:10},
  fendu:{vie:.3,haut:[14,-128],bas:[34,70]},
  ferme:{jet:.22,faille:.3},
  boule:{temps:[.28,.7],larg:.22}};
const A={drawFx,drawFx2,drawChainTell,drawDblTell,drawFlame,drawJets,drawRock,drawOrb};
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
  else if(s.col==='#9a8a9e'){ctx.fillStyle=s.col;ctx.fillRect(s.x-s.sz/2,s.y-s.sz/2,s.sz,s.sz)}
  else{const d=s.sz*1.15,q=s.x*.07+s.life*11;ctx.fillStyle=teinte(s.col);ctx.beginPath();ctx.moveTo(s.x+Math.cos(q)*d,s.y+Math.sin(q)*d);ctx.lineTo(s.x+Math.cos(q+2.3)*d*.8,s.y+Math.sin(q+2.3)*d*.8);ctx.lineTo(s.x+Math.cos(q+4.1)*d*.6,s.y+Math.sin(q+4.1)*d*.6);ctx.fill()}}
  ctx.globalAlpha=1}
function semer(S,x,y,n,vx){for(let i=0;i<n;i++){const L=rand(.5,.9);addSpark(S,{x:x+rand(-4,4),y:y+rand(-4,4),vx:(vx||0)+rand(-40,40),vy:rand(-90,10),g:420,life:L,max:L,col:OR[1+i%3],sz:rand(2.5,4.5)})}}
/* ---- parade (coup bloqué, phase I) : l'étoile d'or et de crème des phases II et III, et des lames qui renvoient le coup loin du Veilleur ---- */
function parades(L){const P=VB.parade;for(const r of L){const u=1-r.life/r.max,garde=r.x<PX+260,o=eo(clamp01(u*3.2)),f=1-u*u*u,R0=(P.r[0]+P.r[1]*o)*f;
  if(garde)for(let i=0;i<P.lames;i++){const a=(i-(P.lames-1)/2)*.42,l=((P.L[0]+P.L[1]*(i%2))*o+14),d=l*(1-f)*.8;fdEnt(ctx,r.x+8+Math.cos(a)*d,r.y+Math.sin(a)*d,r.x+8+Math.cos(a)*l,r.y+Math.sin(a)*l,6*f,i%2?OR[1]:OR[4])}
  COLFX.etoile(ctx,r.x,r.y,R0,8,u*1.5,u>.6?OR[3]:OR[1],.38);COLFX.etoile(ctx,r.x,r.y,R0*.45,8,-u,OR[0],.4)}}
/* ---- coup porté d'un contre : la langue du contre de la rage, à sa taille (R = ligne de COL_H : st = [rayon, durée]) ; les éclats de pierre du Colosse retombent ---- */
function coup(x,y,u,R,sc,seed){const C=VB.coup,S=R.st[0]*C.k*sc;
  if(u<C.vie){const v=u/C.vie;
    const f=1-v*v*v;for(let i=0;i<C.lames;i++){const a=i*6.283/C.lames+.3,l=S*(.75+.35*(i%3))*es(clamp01(v*2.6)),d=l*(1-f)*.85;fdEnt(ctx,x+Math.cos(a)*d,y+Math.sin(a)*d,x+Math.cos(a)*l,y+Math.sin(a)*l,7*sc*f,i%2?OR[1]:FEU[1])}
    COLFX.etoile(ctx,x,y,S*(1-v*.6),12,.2,OR[2],.4);COLFX.etoile(ctx,x,y,S*.5*(1-v),12,.5,OR[0],.4)}
  if(!reduce)COLFX.eclats(ctx,x,y,u,Math.round(R.ec[0]*.7),PIERRE,R.ec[2]*1.25,(seed||R.ec[3])+3,DECK+4)}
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
    etincelles(G.sparks);parades(G.rings)},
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
  drawRock(){const b=G.boss;A.drawRock();if(b.s==='rk_j'&&b.t<VB.ferme.faille)faille(RKX[b.rki||0],1-b.t/VB.ferme.faille,tm())},
  /* orbe de la lanterne : la lumière se rassemble en éclats taillés, l'orbe laisse un ruban d'ambre et sème des braises qui retombent sur le pont */
  drawOrb(){const p=G.pl;if(p.s!=='cast')return;
    const charge=p.t<T.cast,cr=charge||!RP.orbO?(WL||[PX+48,DECK-166]):RP.orbO;if(charge)RP.orbO=cr;
    const at=q=>{const v=lerp2(cr,ORB_T,es(q));v[1]-=70*Math.sin(Math.PI*q);return v};
    if(charge){const a=eo(p.t/T.cast),r=4+20*a;
      if(!reduce){let sd=4;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
        for(let i=0;i<12;i++){const an=rn()*6.283,ph=(p.t*1.6+rn())%1,d=(1-ph)*72,x=cr[0]+Math.cos(an)*d,y=cr[1]+Math.sin(an)*d,s=2+3.5*ph;ctx.globalAlpha=a*ph;
          COLFX.poly(ctx,[[x+Math.cos(an)*s*2.2,y+Math.sin(an)*s*2.2],[x-Math.sin(an)*s*.6,y+Math.cos(an)*s*.6],[x-Math.cos(an)*s,y-Math.sin(an)*s],[x+Math.sin(an)*s*.6,y-Math.cos(an)*s*.6]],OR[1+i%3])}ctx.globalAlpha=1}
      orbeFlat(cr[0],cr[1],r,G.time*7);return}
    const q=clamp01((p.t-T.cast)/T.orb),pos=at(q),r=24;
    const pts=[];for(let i=0;i<=8;i++)pts.push(at(Math.max(0,q-i*.045)));
    [[r*.95,OR[4]],[r*.62,OR[2]],[r*.3,OR[0]]].forEach(([w,col])=>{const g=[],d=[];
      pts.forEach((pp,i)=>{const nx=pts[Math.max(0,i-1)],pv=pts[Math.min(pts.length-1,i+1)],an=Math.atan2(pv[1]-nx[1],pv[0]-nx[0]),ww=w*(1-i/pts.length)*(i%2?1.1:.8);
        g.push([pp[0]-Math.sin(an)*ww,pp[1]+Math.cos(an)*ww]);d.push([pp[0]+Math.sin(an)*ww,pp[1]-Math.cos(an)*ww])});
      COLFX.poly(ctx,[...g,...d.reverse()],col)});
    if(!reduce&&!LB.impact.hold(0))semer(G.sparks,pos[0],pos[1],Math.random()<.7?2:1,-70);
    orbeFlat(pos[0],pos[1],r,G.time*7)}
};
const rr=resolveRock;resolveRock=function(){EV.push({k:'pierre',x:RK[0],y:RK[1],t0:G.time});if(EV.length>6)EV.shift();return rr.apply(this,arguments)};
/* points du rendu lus par les remplacements de texte de build.py */
const PT={tip:null,on,nuit,blesse,coup};window.__vfxP=PT;
function vfxSet(b){vOn=b;const S=b?OUT:A;drawFx=S.drawFx;drawFx2=S.drawFx2;drawChainTell=S.drawChainTell;drawDblTell=S.drawDblTell;drawFlame=S.drawFlame;drawJets=S.drawJets;drawRock=S.drawRock;drawOrb=S.drawOrb}
vfxSet(true);
