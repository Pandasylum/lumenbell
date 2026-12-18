/* Planche lot 5 VFX (C1, sorts et contres) : la proposition, glissée dans l'IIFE du vrai Chapitre I. Avant = jeu actuel, Après = ces fonctions.
   Aucune durée de combat touchée : seuls les dessins changent (et l'atterrissage des étincelles, qui ne joue sur rien). */
(function(){
const VB={sol:{life:[.45,.8],glisse:.15},fermeture:{jet:.2,faille:.3},creme:'#fff2d0',poussiere:'#9a8a9e'};
const A={drawFx,drawFx2,drawChainTell,drawFlame,drawJets,drawRock};
/* étincelles : celles qui retombent se posent sur le tablier et s'éteignent en braise (au lieu de disparaître en l'air) ; plus de blanc pur */
function poser(S,sol){for(const s of S){if(s.ld||!(s.g>100)||s.col===VB.poussiere||s.vy<=0||s.y<sol)continue;
  s.ld=1;s.y=sol-1;s.vy=0;s.g=0;s.vx*=VB.sol.glisse;s.life=s.max=rand(VB.sol.life[0],VB.sol.life[1])}}
function etincelles(S){for(const s of S){const a=clamp01(s.life/s.max);ctx.globalAlpha=a;
  if(s.ld){const w=s.sz*1.5,h=Math.max(1.5,s.sz*.5);ctx.fillStyle=a>.75?'#ffe08a':a>.4?'#ff9a35':'#a83418';ctx.fillRect(s.x-w/2,s.y-h,w,h)}
  else{ctx.fillStyle=s.col==='#ffffff'?VB.creme:s.col;ctx.fillRect(s.x-s.sz/2,s.y-s.sz/2,s.sz,s.sz)}}
  ctx.globalAlpha=1}
/* phase I : impact en étoile d'or (comme les phases II et III) au lieu de l'anneau bleu */
function etoiles(S){for(const r of S){const u=1-r.life/r.max;ctx.save();ctx.globalAlpha=1-u;COLFX.etoile(ctx,r.x,r.y,24+90*u,8,u*1.5,'#ffe9a0',.38);COLFX.etoile(ctx,r.x,r.y,10+40*u,8,-u,'#fffbea',.4);ctx.restore()}}
window.__vfxB={
  drawFx(){poser(G.sparks,DECK);const R0=G.rings;G.rings=[];const S0=G.sparks;G.sparks=[];A.drawFx();G.rings=R0;G.sparks=S0;etincelles(G.sparks);etoiles(G.rings)},
  drawFx2(){if(R)poser(R.sparks,DECK);if(!R&&!Q)return A.drawFx2();const S=R||Q,s0=S.sparks;S.sparks=[];A.drawFx2();S.sparks=s0;
    /* la fin de phase II garde son étincelle sur trois */
    if(S===Q&&Q.mode==='lake'){let n=0;etincelles(s0.filter(()=>!(n++%3)))}else etincelles(s0)},
  /* souffles enchaînés : plus de « ! » ni de halo ; la gueule se fend de braise et aspire (le signe des jets de fureur), il grandit jusqu'au souffle */
  drawChainTell(x,y,t){const b=G.boss;fente(colMouthW,clamp01(t/(b.fli||T.fli)),reduce?0:G.time,1)},
  /* le souffle part : la fente se referme pendant qu'il sort */
  drawFlame(){const b=G.boss;if(b.dbf&&b.s==='fl_out'&&b.t<VB.fermeture.jet){const u=b.t/VB.fermeture.jet;fente(colMouthW,1-u*.5,reduce?0:G.time,1-u)}A.drawFlame()},
  /* jets de fureur : la fissure ne disparaît plus d'un coup quand le jet part, elle se referme ; la faille du ciel aussi quand le bloc tombe */
  drawJets(){const b=G.boss,F=G.fy;if(F&&b.s==='fy_j'&&b.t<VB.fermeture.jet){const u=b.t/VB.fermeture.jet;fente(JET_O[F.i%4],1-u*.5,reduce?0:G.time,1-u)}A.drawJets()},
  drawRock(){const b=G.boss;A.drawRock();if(b.s==='rk_j'&&b.t<VB.fermeture.faille){const u=b.t/VB.fermeture.faille;faille(RKX[b.rki||0],1-u,reduce?0:G.time)}}
};
/* la fente de jetCharge avec une opacité (les flammes du kit posent la leur) */
function fente(o,k,t,al){if(al<=0)return;const r=6+22*k;let sd=11;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
  ctx.save();ctx.globalAlpha=al;ctx.lineCap='round';ctx.lineJoin='miter';
  [[9,'#12040e'],[5,'#e9561b'],[1.8,'#ffe08a']].forEach(([w,col])=>{sd=11;ctx.strokeStyle=col;ctx.lineWidth=w*(.5+.5*k);ctx.beginPath();
    for(let i=0;i<5;i++){const an=i*1.2566+rn()*.5,L=r*(1+rn()*.8);ctx.moveTo(o[0],o[1]);ctx.lineTo(o[0]+Math.cos(an+.3)*L*.5,o[1]+Math.sin(an+.3)*L*.5);ctx.lineTo(o[0]+Math.cos(an)*L,o[1]+Math.sin(an)*L)}ctx.stroke()});
  COLFX.etoile(ctx,o[0],o[1],(8+12*k)*(.85+.15*Math.sin(t*30)),8,t*2,'#ff9a35',.45);
  COLFX.etoile(ctx,o[0],o[1],(4+7*k)*(.85+.15*Math.sin(t*30+1)),8,-t*2,'#fff6d8',.45);
  for(let i=0;i<3;i++)COLFX.flamme(ctx,o[0]+(i-1)*9,o[1]+6,5+3*k,(8+26*k)*(.8+.2*Math.sin(t*16+i*2)),(i-1)*6,t*14+i,al);
  if(!reduce&&al>.9)for(let i=0;i<12;i++){const an=i*2.4,ph=(t*1.8+i*.137)%1,d=(1-ph)*(70+30*k)+8,x=o[0]+Math.cos(an)*d,y=o[1]+Math.sin(an)*d*.8,s=2+3*ph;
    COLFX.poly(ctx,[[x,y-s],[x+s*.7,y],[x,y+s],[x-s*.7,y]],i%3?'#ff9a35':'#ffe08a')}
  ctx.restore()}
/* la faille du ciel (drawRock, rk_t) qui se referme : k de 1 à 0, mêmes tracés */
function faille(x,k,t){if(k<=0)return;const w=40+120*k;let sd=23;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const P=[];for(let i=0;i<=8;i++)P.push([x-w+2*w*i/8,10+(i%2?14:-2)*k+rn()*6]);
  ctx.save();ctx.globalAlpha=k;ctx.lineCap='round';ctx.lineJoin='miter';
  [[16,'#12040e'],[10,'#8e2418'],[5,'#e9561b'],[2,'#ffe08a']].forEach(([lw,col])=>{ctx.strokeStyle=col;ctx.lineWidth=lw*(.4+.6*k);ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke()});
  ctx.save();ctx.scale(1,-1);for(let i=1;i<8;i+=2)COLFX.flamme(ctx,P[i][0],-P[i][1]+2,7+5*k,(16+40*k)*(.8+.2*Math.sin(t*15+i)),Math.sin(t*3+i)*6,t*13+i,k);ctx.restore();
  ctx.restore()}
window.__vfxA=A;window.__vB=true;
window.__vfxSet=b=>{window.__vB=b;const S=b?window.__vfxB:A;drawFx=S.drawFx;drawFx2=S.drawFx2;drawChainTell=S.drawChainTell;drawFlame=S.drawFlame;drawJets=S.drawJets;drawRock=S.drawRock};
window.__vfxSet(true);
/* boutons de la planche (phase I en cours) : lancer un sort précis sans attendre le tirage */
window.__vfxSort={chaine:()=>{if(G.mode==='play')startComboFlame('head')},fureur:()=>{if(G.mode==='play')startFury(1)},orbe:()=>{if(G.mode==='play')startOrb()}};
window.__dbg=()=>({G,Q,R,T,goPhase,applyDiff});
})();
