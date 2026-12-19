/* Planche « VFX des boss, lot 8 » · Chapitre I · l'Après (dans l'IIFE du chapitre). Rien de cela n'est dans le jeu.
   Le C1 fait foi : seulement ce qui casse les trois règles (ça naît de la matière à l'écran, un seul mouvement long glissé,
   rien de caché sous un éclair ni dans une coupe). Aucune valeur de combat. Temps de l'Après : table BV.T. */
const BV=(()=>{
  const T={
    p1:{dist:320,pas:5,duree:.72,appui:.6,lourd:1.9,lever:10,tasse:9,retour:.5,secousse:8,cri:4.0,fin:5.0},   /* cinq pas lents : le pied se lève à peine, tombe d'un coup, puis il s'arrête ; corps bas, regard fixe, yeux qui s'embrasent ; puis le cri (+1 s) */
    p2:{eclat:[.4,.09]}};                                                               /* taille des trois éclats du coup final (jeu : 1, 1.45, 1.9) */
  let on=true;
  const sm=k=>k*k*(3-2*k),c01=v=>Math.max(0,Math.min(1,v));
  /* --- phase I : la marche. Pied lointain puis pied proche, comme ses pas du combat ; le corps est porté par les pieds --- */
  function pieds(t){
    const P=T.p1,h=P.dist/(P.pas-1),o={f:P.dist,n:P.dist,lift:{f:0,n:0},pose:-1,k:null};
    for(let i=0;i<P.pas;i++){const k=i%2?'n':'f',d=(i===0||i===P.pas-1)?h:2*h,u=c01((t-i*P.duree)/(P.duree*P.appui));
      o[k]-=d*Math.pow(u,P.lourd);if(u>0&&u<1){o.lift[k]=P.lever*Math.sin(Math.PI*Math.pow(u,.7));o.k=k}if(u>=1)o.pose=i}
    return o}
  const ix=t=>{const p=pieds(t);return(p.f+p.n)/2};
  function pas(CW,V,tm,ixNow){
    const P=T.p1,t=G.it,p=pieds(t);
    if(CW.bvG!==G){CW.bvG=G;CW.bvN=-1}
    if(p.pose>CW.bvN){CW.bvN=p.pose;const k=p.pose%2?'n':'f';CW.pose=tm;CW.bvT=tm;
      CW.dust.push({x:BX+V.ox+p[k]+(k==='f'?-44:46),t:tm});if(!reduce)G.shake=Math.max(G.shake||0,P.secousse);try{footfall(true)}catch(e){}}
    CW.dust=CW.dust.filter(q=>tm-q.t<.6);
    CW.fF=p.f;CW.fN=p.n;CW.mv=null;CW.lt=tm;CW.lix=ixNow;CW.menace=1;CW.eyes=c01(t/(P.pas*P.duree));
    const dip=CW.bvT!=null?P.tasse*Math.pow(Math.max(0,1-(tm-CW.bvT)/P.retour),2):0;
    return{lift:p.lift,wx:0,dip,walking:p.k?1:0,leg:k=>(k==='f'?p.f:p.n)-ixNow}}
  return{ch:'c1',T,ix,pas,set:v=>{on=!!v},get on(){return on}}})();
