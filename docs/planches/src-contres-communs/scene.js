/* Contres communs : la scène de démonstration. Le vrai pont, le vrai Colosse au repos ou touché, le vrai Veilleur ; seuls les effets communs changent entre avant et après. */
const CC=(()=>{
  const cl=v=>v<0?0:v>1?1:v,sm=u=>{u=cl(u);return u*u*(3-2*u)},lp=(a,b,u)=>a+(b-a)*u;
  const AX=()=>(LB.ailes.rw(cv)-cv.width)/2;
  const F=document.createElement('canvas'),fc=F.getContext('2d');
  /* le fond et le boss, dessinés une fois par image, partagés par les deux côtés. o : {t, coup : secondes depuis le coup reçu par le boss (-1 : aucun), nuit, cam} */
  function fond(o){
    if(!G||G.mode!=='play'){R=null;Q=null;newGame();G.mode='play'}
    G.time=20+o.t;G.boss.wait=99;G.shake=0;G.hurt=0;G.flash=0;G.pl.s='ready';
    if(o.coup>=0&&o.coup<.95){G.boss.s='stagger';G.boss.t=Math.min(T.stagger||.75,o.coup)}else{G.boss.s='idle';G.boss.t=o.t}
    const rw=LB.ailes.rw(cv);if(F.width!==rw||F.height!==cv.height){F.width=rw;F.height=cv.height}
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);ctx.save();
    ctx.drawImage(pFar(),0,0,W,H);BRD.sky(G.time);BRD.mist((G.time*.012)%1);drawEmbers(0,70,1);ctx.drawImage(pBridge(),0,0,W,H);
    BRD.lum(G.time,ctx,0,feuSol(),lanSol(),PX);BRD.front(G.time);if(o.nuit>0)fxNuit(o.nuit);
    drawBoss();ctx.restore();fc.setTransform(1,0,0,1,0,0);fc.clearRect(0,0,F.width,F.height);fc.drawImage(cv,0,0);}
  /* un côté : le fond commun, puis dessin(ctx) par-dessus, avec la secousse et le voile communs */
  function cote(dessin,o){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);const s=(o&&o.sec||0)*dpr,tt=(o&&o.t||0)*60|0,dx=s*Math.sin(tt*2.4),dy=s*Math.cos(tt*3.1);ctx.drawImage(F,dx-AX(),dy);
    ctx.setTransform(dpr,0,0,dpr,dx,dy);ctx.save();dessin(ctx);ctx.restore();if(o&&o.voile>0){ctx.fillStyle='rgba(255,246,214,'+o.voile+')';ctx.fillRect(-60,-60,W+120,H+120)}}
  return{AX,cl,sm,lp,fond,cote}})();
