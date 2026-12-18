/* Planche lot 5 VFX v2 (C1, sorts et contres) : refonte d'ensemble, glissée dans l'IIFE du vrai Chapitre I. Avant = jeu actuel, Après = ces fonctions.
   Grammaire : la nuit reste la nuit. Deux lumières seulement : le feu du Colosse (menace, rouge-orange) et la lanterne du Veilleur (ambre-crème).
   Plus de voile blanc ni de silhouette blanchie, plus de halo en dégradé, plus de bleu ni de « ! » : l'impact se lit par l'arrêt sur image,
   la secousse, une étoile d'ambre locale (celle de LB.impact, commune à la série) et la matière qui retombe et reste un instant au sol.
   Aucune durée de combat touchée : seuls les dessins changent. */
(function(){
const VB={sol:{life:[.5,.9],glisse:.15},fermeture:{jet:.2,faille:.3},flash:.4,teinte:.3,
  emis:{orbe:55,elan:70},parade:{r:46,vie:.3}};
const A={drawFx,drawFx2,drawChainTell,drawDblTell,drawFlame,drawJets,drawRock,drawRing,drawOrb,faceFire,colReact};
const AMB=['#fff2d0','#ffd27a','#f2b640','#d9a23c'],FEU=['#ffe08a','#ff9a35','#d4501f','#8e2418'];
const COUL={'#ffffff':'#fff2d0','#f2f6ff':'#fff2d0','#bfeaff':'#ffd27a','#6fd3ff':'#f2b640','#fff0b0':'#ffe9a0'};
let tPrev=null;const dtv=()=>{const t=performance.now()/1000,d=tPrev==null?0:Math.min(.05,t-tPrev);tPrev=t;return d};
let acc={o:0,e:0};
/* ---- étincelles : celles qui retombent se posent et s'éteignent en braise ; le bleu et le blanc pur passent à l'ambre de la lanterne ---- */
function poser(S,sol){for(const s of S){if(s.ld||!(s.g>100)||s.col==='#9a8a9e'||s.vy<=0||s.y<sol)continue;
  s.ld=1;s.y=sol-1;s.vy=0;s.g=0;s.vx*=VB.sol.glisse;s.life=s.max=rand(VB.sol.life[0],VB.sol.life[1])}}
function etincelles(S){for(const s of S){const a=clamp01(s.life/s.max);ctx.globalAlpha=a;
  if(s.ld){const w=s.sz*1.5,h=Math.max(1.5,s.sz*.5);ctx.fillStyle=a>.75?'#ffe08a':a>.4?'#ff9a35':'#a83418';ctx.fillRect(s.x-w/2,s.y-h,w,h)}
  else{ctx.fillStyle=COUL[s.col]||s.col;ctx.fillRect(s.x-s.sz/2,s.y-s.sz/2,s.sz,s.sz)}}
  ctx.globalAlpha=1}
function emettre(S,x,y,n,cols,vx){for(let i=0;i<n;i++){const L=rand(.5,.9);addSpark(S,{x:x+rand(-4,4),y:y+rand(-4,4),vx:(vx||0)+rand(-40,40),vy:rand(-90,10),g:420,life:L,max:L,col:cols[i%cols.length],sz:rand(2.5,4.5)})}}
/* ---- parade (coup bloqué) : petite étoile d'ambre qui s'ouvre et se referme, rien d'autre ; la matière du coup fait le reste ---- */
function parades(S){for(const r of S){const u=1-r.life/r.max;ctx.save();ctx.globalAlpha=1-u*u;
  COLFX.etoile(ctx,r.x,r.y,VB.parade.r*(.6+.4*eo(clamp01(u*3)))*(1-u*.5),8,.3+u,AMB[2],.36);COLFX.etoile(ctx,r.x,r.y,VB.parade.r*.45*(1-u),8,-.2-u,AMB[0],.38);ctx.restore()}}
/* ---- coup porté d'un contre : l'étoile d'ambre et les deux ondes de LB.impact (la matière du Colosse vient de ses éclats) ---- */
function coup(x,y,d,k){const T=LB.impact.T;if(d<0||d>.6)return;
  if(d<T.starLife){const v=d/T.starLife;COLFX.etoile(ctx,x,y,T.star*k*(1-v*.6),12,.2,'rgba(255,190,80,'+(.85*(1-v))+')',.32);COLFX.etoile(ctx,x,y,T.star*k*.55*(1-v),12,.45,'rgba(255,236,170,'+(1-v)+')',.34);COLFX.etoile(ctx,x,y,T.star*k*.22*(1-v),4,.2,'#fffbea',.3)}
  for(let i=0;i<2;i++){const q=clamp01((d-i*.08)/.5);if(q>0&&q<1){ctx.strokeStyle='rgba(255,226,150,'+(1-q)+')';ctx.lineWidth=(7-i*3)*(1-q)+1;ctx.beginPath();ctx.ellipse(x,y,(30+150*q)*k,(20+90*q)*k,0,0,6.283);ctx.stroke()}}}
/* ---- fente de braise (le signe du feu) : la pierre se fend et aspire les braises ; o centre, k 0 à 1, al opacité ---- */
function fente(o,k,t,al,n){if(al<=0)return;const r=6+22*k;let sd=11;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
  ctx.save();ctx.globalAlpha=al;ctx.lineCap='round';ctx.lineJoin='miter';
  [[9,'#12040e'],[5,'#e9561b'],[1.8,'#ffe08a']].forEach(([w,col])=>{sd=11;ctx.strokeStyle=col;ctx.lineWidth=w*(.5+.5*k);ctx.beginPath();
    for(let i=0;i<5;i++){const an=i*1.2566+rn()*.5,L=r*(1+rn()*.8);ctx.moveTo(o[0],o[1]);ctx.lineTo(o[0]+Math.cos(an+.3)*L*.5,o[1]+Math.sin(an+.3)*L*.5);ctx.lineTo(o[0]+Math.cos(an)*L,o[1]+Math.sin(an)*L)}ctx.stroke()});
  COLFX.etoile(ctx,o[0],o[1],(8+12*k)*(.85+.15*Math.sin(t*30)),8,t*2,'#ff9a35',.45);
  COLFX.etoile(ctx,o[0],o[1],(4+7*k)*(.85+.15*Math.sin(t*30+1)),8,-t*2,'#fff6d8',.45);
  const nf=n==null?3:n;for(let i=0;i<nf;i++){const a=(i-(nf-1)/2)*.5;COLFX.flamme(ctx,o[0]+Math.sin(a)*12,o[1]+6-Math.abs(a)*4,5+3*k,(8+26*k)*(.8+.2*Math.sin(t*16+i*2)),a*14,t*14+i,al)}
  if(!reduce&&al>.9)for(let i=0;i<12;i++){const an=i*2.4,ph=(t*1.8+i*.137)%1,d=(1-ph)*(70+30*k)+8,x=o[0]+Math.cos(an)*d,y=o[1]+Math.sin(an)*d*.8,s=2+3*ph;
    COLFX.poly(ctx,[[x,y-s],[x+s*.7,y],[x,y+s],[x-s*.7,y]],i%3?'#ff9a35':'#ffe08a')}
  ctx.restore()}
function faille(x,k,t){if(k<=0)return;const w=40+120*k;let sd=23;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const P=[];for(let i=0;i<=8;i++)P.push([x-w+2*w*i/8,10+(i%2?14:-2)*k+rn()*6]);
  ctx.save();ctx.globalAlpha=k;ctx.lineCap='round';ctx.lineJoin='miter';
  [[16,'#12040e'],[10,'#8e2418'],[5,'#e9561b'],[2,'#ffe08a']].forEach(([lw,col])=>{ctx.strokeStyle=col;ctx.lineWidth=lw*(.4+.6*k);ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke()});
  ctx.save();ctx.scale(1,-1);for(let i=1;i<8;i+=2)COLFX.flamme(ctx,P[i][0],-P[i][1]+2,7+5*k,(16+40*k)*(.8+.2*Math.sin(t*15+i)),Math.sin(t*3+i)*6,t*13+i,k);ctx.restore();
  ctx.restore()}
/* ---- orbe de la lanterne : quatre tons d'ambre et un cœur crème, en aplats ; la lumière se rassemble en braises, la traînée retombe sur le pont ---- */
function octo(x,y,r,rot,col){const p=[];for(let i=0;i<8;i++){const a=rot+i*Math.PI/4;p.push([x+Math.cos(a)*r,y+Math.sin(a)*r])}COLFX.poly(ctx,p,col)}
function orbe(x,y,r,rot){COLFX.etoile(ctx,x,y,r*1.55,4,rot*.4,'rgba(217,162,60,.55)',.28);octo(x,y,r,rot,AMB[3]);octo(x,y,r*.8,-rot*.7,AMB[2]);octo(x,y,r*.56,rot*.5,AMB[1]);
  COLFX.poly(ctx,[[x-r*.42,y-r*.05],[x-r*.12,y-r*.42],[x+r*.16,y-r*.12],[x-r*.1,y+r*.1]],AMB[0])}
const OUT={
  drawFx(){const d=dtv();poser(G.sparks,DECK);const p=G.pl;
    if((p.s==='dash'||p.s==='stab')&&WL&&!reduce){acc.e+=d*VB.emis.elan;const n=acc.e|0;acc.e-=n;emettre(G.sparks,WL[0],WL[1],n,AMB.slice(0,3),-120)}
    const R0=G.rings,S0=G.sparks;G.rings=[];G.sparks=[];A.drawFx();G.rings=R0;G.sparks=S0;etincelles(G.sparks);parades(G.rings);
    for(const e of EV)if(e.k==='pierre'&&!reduce)COLFX.eclats(ctx,e.x,e.y,G.time-e.t0,16,['#654055','#2c1534','#ff9a35','#3a1b38'],260,7,DECK+2);},
  drawFx2(){if(R)poser(R.sparks,DECK);const S=R||Q;if(!S)return A.drawFx2();const s0=S.sparks;S.sparks=[];A.drawFx2();S.sparks=s0;
    if(S===Q&&Q.mode==='lake'){let n=0;etincelles(s0.filter(()=>!(n++%3)))}else etincelles(s0)},
  /* le signe du souffle est la gueule elle-même (faceFire) : plus de « ! » */
  drawChainTell(){},
  /* double crochet : la boule à pointes s'embrase deux fois pendant l'élan, au rythme des deux coups (plus de « !! ») */
  drawDblTell(t){const b=G.boss,P=EXP.tip;if(!P)return;const tm=reduce?0:G.time;
    let k=0;if(b.s==='windup'){const u=t/T.windup;k=Math.max(Math.sin(Math.PI*clamp01(u/.45)),clamp01((u-.5)/.5))}else k=1-clamp01(t/.15);
    fente(P,.4+.6*k,tm,clamp01(k*1.4),2)},
  drawFlame(){A.drawFlame()},
  drawJets(){const b=G.boss,F=G.fy;if(F&&b.s==='fy_j'&&b.t<VB.fermeture.jet){const u=b.t/VB.fermeture.jet;fente(JET_O[F.i%4],1-u*.5,reduce?0:G.time,1-u)}A.drawJets()},
  drawRock(){const b=G.boss;A.drawRock();if(b.s==='rk_j'&&b.t<VB.fermeture.faille){const u=b.t/VB.fermeture.faille;faille(RKX[b.rki||0],1-u,reduce?0:G.time)}},
  /* l'annonce du souffle : la gueule se fend de braise, des flammes découpées en lèchent les bords ; elle grandit jusqu'au souffle, puis se referme (plus de halo en dégradé) */
  faceFire(cx,cy,k,q){if(k<=0)return;const tm=G.time;fente([cx,cy],k,reduce?0:tm,q<1?1:k,5)},
  /* le Colosse touché : la teinte claire de la silhouette devient un frisson, l'étoile d'ambre porte le coup */
  colReact(){const o=A.colReact();o.flash*=VB.teinte;return o},
  drawOrb(){const p=G.pl;if(p.s!=='cast')return;
    const charge=p.t<T.cast,cr=charge||!RP.orbO?(WL||[PX+48,DECK-166]):RP.orbO;if(charge)RP.orbO=cr;
    let pos,r,q=0;
    if(charge){pos=cr;r=4+20*eo(p.t/T.cast)}else{q=clamp01((p.t-T.cast)/T.orb);pos=lerp2(cr,ORB_T,es(q));pos[1]-=70*Math.sin(Math.PI*q);r=24}
    if(charge&&!reduce){const a=eo(p.t/T.cast);let sd=4;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
      for(let i=0;i<12;i++){const an=rn()*6.283,ph=(p.t*1.6+rn())%1,dd=(1-ph)*72,x=cr[0]+Math.cos(an)*dd,y=cr[1]+Math.sin(an)*dd,s=2+3*ph;ctx.globalAlpha=a*ph;
        COLFX.poly(ctx,[[x,y-s],[x+s*.7,y],[x,y+s],[x-s*.7,y]],AMB[i%3])}ctx.globalAlpha=1}
    if(!charge){for(let i=1;i<=4;i++){const qq=Math.max(0,q-i*.045),tp=lerp2(cr,ORB_T,es(qq));tp[1]-=70*Math.sin(Math.PI*qq);ctx.globalAlpha=.7-i*.15;octo(tp[0],tp[1],r*(.75-i*.13),qq*6,AMB[i%2?2:1])}ctx.globalAlpha=1;
      if(!reduce){const n=Math.random()<.85?2:1;emettre(G.sparks,pos[0],pos[1],n,AMB.slice(0,3),-60)}}
    orbe(pos[0],pos[1],r,G.time*3)},
  drawRing(){const RF=G.ringFx;if(!RF)return;
    const t=RF.t,tm=reduce?0:t,x0=G.pl.x+34,xe=BX-80,e=es(clamp01(t/.55)),xf=x0+(xe-x0)*e,fade=1-clamp01((t-.55)/.75);
    if(t<.3){const u=t/.3;COLFX.etoile(ctx,x0,DECK-8,80*(1-u*.6),12,.2,AMB[3],.36);COLFX.etoile(ctx,x0,DECK-8,36*(1-u),12,.5,AMB[0],.4);
      for(let i=0;i<9;i++){const a=-3.14+i*.39+.2,L=(50+30*(i%3))*(1-u*.5);fdEnt(ctx,x0,DECK-4,x0+Math.cos(a)*L,DECK-4+Math.sin(a)*L*.9,6,i%2?AMB[1]:AMB[3])}}
    /* la fissure de lumière court dans le tablier, puis refroidit en braise */
    if(t<1.3&&fade>0){ctx.save();ctx.globalAlpha=fade;ctx.lineJoin='round';ctx.lineCap='round';const ch=t>.55?1-fade:0;
      for(const [col,w] of [['#2a0f1c',9],[ch>.5?'#d4501f':AMB[3],5],[ch>.5?'#ff9a35':AMB[0],1.8]]){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x0,DECK-2);for(let x=x0+26,i=1;x<xf;x+=26,i++)ctx.lineTo(x,DECK-2+((i*37)%7-3)*1.6);ctx.lineTo(xf,DECK-2);ctx.stroke()}
      ctx.restore()}
    for(let k=0;k<3;k++){const q=clamp01((t-k*.07)/.55);if(q<=0||q>=1)continue;const x=x0+(xe-x0)*es(q),rad=20+(48+18*k)*q,cy=DECK-rad*.62;
      ctx.save();ctx.globalAlpha=1-q*q*q;fdCroissant(ctx,x,cy,0,rad,AMB[3],.16);fdCroissant(ctx,x,cy,0,rad*.97,AMB[1],.09);fdCroissant(ctx,x,cy,0,rad*.95,AMB[0],.035);ctx.restore()}
    if(t>=.55){const u=clamp01((t-.55)/.55),ga=1-u;
      ctx.save();ctx.globalAlpha=.8*ga;COLFX.poly(ctx,[[xe-16*ga,DECK],[xe-5*ga,-10],[xe+5*ga,-10],[xe+16*ga,DECK]],AMB[3]);COLFX.poly(ctx,[[xe-6*ga,DECK],[xe-2*ga,-10],[xe+2*ga,-10],[xe+6*ga,DECK]],AMB[0]);ctx.restore();
      ctx.save();ctx.globalAlpha=ga;for(let i=0;i<12;i++){const a=i*6.283/12+.2,L=(60+50*(i%3))*es(clamp01(u*2.2));fdEnt(ctx,xe,DECK-120,xe+Math.cos(a)*L,DECK-120+Math.sin(a)*L,7,i%2?AMB[1]:FEU[1])}ctx.restore();
      for(let i=0;i<8;i++){const fx=BX-120+i*30+Math.sin(tm*9+i)*10*u,fy=DECK-30-(i%3)*55-u*(120+40*(i%2)),f=1-u;COLFX.flamme(ctx,fx,fy,12+(i%3)*3,(70+30*(i%3))*f,(i%2?9:-9),tm*14+i*1.9,Math.max(0,f))}
      if(!reduce){COLFX.eclats(ctx,xe,DECK-2,t-.55,26,['#ffd27a','#654055','#ff9a35','#2c1534'],360,17,DECK+2,800*.38);COLFX.eclats(ctx,x0,DECK-2,t,12,['#ffd27a','#654055'],220,19,DECK+2,800*.38)}}}
};
/* événements de la planche (rocher bloqué ou reçu : éclats de pierre qui retombent) */
const EV=[];
const rr=resolveRock;resolveRock=function(){EV.push({k:'pierre',x:RK[0],y:RK[1],t0:G.time});if(EV.length>6)EV.shift();return rr.apply(this,arguments)};
/* points du rendu exposés aux remplacements de texte de build.py */
const EXP={tip:null,
  poing(h,heat){const tm=reduce?0:G.time,k=clamp01((heat-.5)*2);for(let i=0;i<3;i++)COLFX.flamme(ctx,h[0]+(i-1)*8,h[1]+4,5+2*k,(10+16*k)*(.8+.2*Math.sin(tm*15+i*2)),(i-1)*5,tm*13+i,k)},
  trail(L){L.forEach((q,i)=>{const k=i/L.length,s=2+i*.8;ctx.globalAlpha=k*.9;COLFX.poly(ctx,[[q[0],q[1]-s],[q[0]+s*.7,q[1]],[q[0],q[1]+s],[q[0]-s*.7,q[1]]],i%2?FEU[1]:FEU[0])});ctx.globalAlpha=1},
  coup(x,y,u,k){coup(x,y,u,k)}};
window.__vfxP=EXP;window.__vfxA=A;window.__vB=true;
const NOMS=Object.keys(A);
window.__vfxSet=b=>{window.__vB=b;const S=b?OUT:A;drawFx=S.drawFx;drawFx2=S.drawFx2;drawChainTell=S.drawChainTell;drawDblTell=S.drawDblTell;drawFlame=S.drawFlame;drawJets=S.drawJets;drawRock=S.drawRock;drawRing=S.drawRing;drawOrb=S.drawOrb;faceFire=S.faceFire;colReact=S.colReact};
window.__vfxSet(true);
/* boutons de la planche (phase I en cours) : lancer un sort précis sans attendre le tirage */
window.__vfxSort={chaine:()=>{if(G.mode==='play')startComboFlame('head')},fureur:()=>{if(G.mode==='play')startFury(1)},orbe:()=>{if(G.mode==='play')startOrb()},crochet:()=>{if(G.mode==='play'){const b=G.boss;b.t=0;clearMods(b);b.s='windup';b.dbl=true;snd('chaine');dblTell()}},marteau:()=>{if(G.mode==='play'){const b=G.boss;b.t=0;clearMods(b);b.s='sw1w';G.sw.p1=G.sw.p2=G.sw.p3=false;snd('epee')}}};
window.__ev=s=>eval(s);
window.__dbg=()=>({G,Q,R,T,goPhase,applyDiff});
})();
