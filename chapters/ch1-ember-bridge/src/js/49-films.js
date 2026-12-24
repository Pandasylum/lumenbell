/* ---------- les scènes de phase du Chapitre I en vidéo (LB.film, shared/js/42-film.js) : ce que le jeu pose par-dessus, et ce qui se charge d'avance ---------- */
const FILMS=(()=>{
  /* entrée : sous la vidéo, le décor et le boss du combat se cuisent un peu par image, sinon le jeu se figerait à la fin ; le nom du boss arrive avec son cri */
  const cuit={},SOUS={p1in:()=>[()=>COLOSSE.prepare(1),pFar,pBridge],p2in:()=>[()=>COLOSSE.prepare(2),FDN.prepare],p3in:()=>[()=>COLOSSE.prepare(3),BEL3.prepare]};
  function entree(k,t,E,eye){
    const S=R||Q||G;if(cuit[k]!==S){cuit[k]=S;LB.prep.lance(LB.mem.screen(),SOUS[k]())}
    if(LB.film.image(k,ctx,t))LB.scene.nom(ctx,t-E.cri,eye,CHAPTER.boss(),CHAPTER.color,E.fin-t)}
  /* fin : la dernière image du combat se fond dans la vidéo ; court (Épreuve) : la scène s'arrête là, au noir */
  function fin(k,t,t0,court){
    if(!LB.film.image(k,ctx,t))return;ctx.setTransform(dpr,0,0,dpr,0,0);RACCORD.pose(ctx,!LB.film.cur||LB.film.cur.vu);
    if(court)DEF.noir(ctx,es(clamp01((t-t0-court+.5)/.45)))}
  /* scènes chargées d'avance, selon l'écran (sceneNow, 64-music.js) : deux à la fois ; en Épreuve, les fins seules */
  const SUITE={menu:['intro','p1in'],intro:['intro','p1in'],phase1:['p1out','p2in'],phase2:['p2out','p3in'],phase3:['p3out','outro'],outro:['p3out','outro']};
  const suite=sc=>LB.film.suite(SUITE[sc].filter(k=>k==='intro'?sc==='intro'||!CINE.seen():k==='outro'?!RUN.on&&(sc==='outro'||!OUTRO.seen()):!(RUN.on&&k.endsWith('in'))));
  return{entree,fin,suite}})();
