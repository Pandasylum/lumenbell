/* ---------- scène du menu du Chapitre III : le Veilleur seul, la ramure du Bois-Sourd sur la lune ----------
   Planche validée le 8 déc. 2026 (docs/planches/c3-cine-da.html) : la ramure de cerf se découpe nette sur la lune mate, floue plus bas,
   mangée par la brume (comme le Colosse devant la lune au menu du Chapitre I). Plus de halo vert. Regards dans le bois, derrière les troncs.
   Fond = décor du combat (DEC, 12-da.js) sans la tour, le cortège ni la vignette, posée après le Veilleur (échelle 1, x 230, pieds y 432).
   Calques calculés une seule fois au premier affichage du menu ; 30 images/s au plus ; boucle arrêtée dès que le menu se ferme.
   Mouvement réduit : une seule image fixe, yeux allumés. Aucun Math.random. Titre et boutons : menu commun (LB.menu), rien n'est dessiné ici. */
const MS3_T={
  libere:3,S:1.5,fps:30,fixe:7,                                                  /* résolution du calque (1,5 pixel par unité), cadence maximale, instant montré en mouvement réduit (s) */
  ramure:{y:262,a:.5,calques:[[10,236,262,300,350],[4,null,200,262,318],[0,null,40,228,276]]},   /* base du front ; [flou, début, plein, plein, fin du fondu vertical] du flou au net ; opacité du plus flou */
  yeux:{y:284,s:1,d:14,decal:1.5,mont:1.6,desc:1.2},                    /* regard entre les bois */
  brume:{y:318,n:7,a:.42,graine:5,sp:3},
  troncs:{a:.8,k:.9,pas:3.1,decal:1.4}                                  /* regards dans le bois (SC3.WOOD), clignotement décalé */
};
const MSC3=(()=>{
  const S=MS3_T.S,CW=Math.round(W*S),CH=Math.round(H*S),menu=document.getElementById('menu'),cv=document.getElementById('mScene');
  if(!menu||!cv)return null;
  cv.width=CW;cv.height=CH;
  const c=cv.getContext('2d'),{MOON,WOOD,scene,eyes,mist,veil,VX}=SC3;
  /* ctx.filter manque à certains WebKit : flou par réductions puis agrandissements (méthode des Chapitres I et II) */
  const FILTRE=typeof document.createElement('canvas').getContext('2d').filter==='string';
  function FX3blur(src,r){const CW=src.width,CH=src.height;let w=CW,h=CH,e=src;const t=Math.max(1,Math.round(r)),pas=[];
    for(let k=1;k<t;k*=2){w=Math.max(8,Math.round(w/2));h=Math.max(8,Math.round(h/2));pas.push([w,h])}
    pas.forEach(([a,b])=>{const n=LB.da.mk(a,b),x=n.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(e,0,0,a,b);e=n});
    for(let i=pas.length-2;i>=-1;i--){const a=i<0?CW:pas[i][0],b=i<0?CH:pas[i][1],n=LB.da.mk(a,b),x=n.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(e,0,0,a,b);e=n}
    return e}
  let ram=null,raf=0,last=0,t0=0,vivant=false;
  function ramure(){const BX=MOON[0],BY=MS3_T.ramure.y,segs=[];
    /* bois de cerf : deux merrains qui s'ouvrent puis remontent, andouillers vers le haut et vers l'intérieur */
    const bz=(a,m,b,n)=>{const P=[];for(let i=0;i<=n;i++){const u=i/n;P.push([(1-u)*(1-u)*a[0]+2*(1-u)*u*m[0]+u*u*b[0],(1-u)*(1-u)*a[1]+2*(1-u)*u*m[1]+u*u*b[1]])}return P};
    for(const s of[-1,1]){const beam=bz([BX+s*16,BY-8],[BX+s*112,BY-70],[BX+s*78,BY-190],14);segs.push({P:beam,w:11});
      [[.12,-.2,30],[.34,.35,44],[.54,.5,40],[.72,.62,32],[.86,.75,22]].forEach(([f,ang,l],j)=>{const q=beam[Math.round(f*14)],a=-Math.PI/2+s*(j===0?1.1:-ang*.55),L2=l;
        segs.push({P:bz(q,[q[0]+Math.cos(a)*L2*.5+s*(j===0?6:-4),q[1]+Math.sin(a)*L2*.55],[q[0]+Math.cos(a)*L2,q[1]+Math.sin(a)*L2],6),w:j===0?6:5.5})})}
    const COL='#0c1611';
    const sil=LB.cacheLayer(W,H,s=>{s.lineCap='round';s.strokeStyle=COL;for(const{P,w}of segs)for(let i=1;i<P.length;i++){s.lineWidth=Math.max(1.4,w*(1-i/P.length*.75));s.beginPath();s.moveTo(P[i-1][0],P[i-1][1]);s.lineTo(P[i][0],P[i][1]);s.stroke()}
      s.fillStyle=COL;s.beginPath();s.moveTo(BX-27,BY-4);s.quadraticCurveTo(BX-30,BY+34,BX-11,BY+82);s.quadraticCurveTo(BX,BY+92,BX+11,BY+82);s.quadraticCurveTo(BX+30,BY+34,BX+27,BY-4);s.quadraticCurveTo(BX,BY-18,BX-27,BY-4);s.fill();
      for(const g of[-1,1]){s.beginPath();s.moveTo(BX+g*24,BY+2);s.quadraticCurveTo(BX+g*44,BY-12,BX+g*66,BY-4);s.quadraticCurveTo(BX+g*48,BY+14,BX+g*24,BY+16);s.fill()}},{k:2,jet:true});
    const fade=(src,blur,y0,y1,y2,y3)=>LB.cacheLayer(W,H,x=>{if(blur&&!FILTRE){x.setTransform(1,0,0,1,0,0);x.drawImage(FX3blur(src,blur*2),0,0);x.setTransform(2,0,0,2,0,0)}else{x.filter=blur?'blur('+blur+'px)':'none';x.drawImage(src,0,0,W,H);x.filter='none'}x.globalCompositeOperation='destination-in';
      const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(0,0,0,'+(y0==null?1:0)+')');if(y0!=null)g.addColorStop(y0/H,'rgba(0,0,0,0)');g.addColorStop(y1/H,'#000');g.addColorStop(y2/H,'#000');g.addColorStop(y3/H,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H)},{k:2,jet:true});
    return MS3_T.ramure.calques.map(q=>fade(sil,...q))}
  /* les trois calques de la ramure (flou, mi-flou, net) ne bougent pas : fondus une fois en un seul, posé en une copie par image au lieu de trois */
  function calculer(){const [a,b,d]=ramure();ram=LB.cacheLayer(W,H,x=>{x.globalAlpha=MS3_T.ramure.a;x.drawImage(a,0,0,W,H);x.globalAlpha=1;x.drawImage(b,0,0,W,H);x.drawImage(d,0,0,W,H)},{k:a.width/W,round:Math.round,jet:true})}
  function image(t,fixe){
    const R=MS3_T.ramure,Y=MS3_T.yeux,B=MS3_T.brume,T=MS3_T.troncs;
    c.setTransform(S,0,0,S,0,0);
    scene(c,t,{noBoss:true,far:(c,t)=>{c.drawImage(ram,0,0,W,H);
      eyes(c,MOON[0],Y.y,Y.s,fixe?1:FX3.oeil(t+Y.decal,Y.mont,Y.desc),Y.d);
      mist(c,t,B.y,B.n,B.a,B.graine,B.sp);
      WOOD.forEach((e,i)=>eyes(c,e[0],e[1],e[2],T.a*(fixe?1:FX3.oeil(t*T.k+i*T.pas+T.decal)),12))}});
    veil(c,VX,'idle',t);DEC.front(c)}
  function boucle(ts){
    if(ts-last<1000/MS3_T.fps)return;
    last=ts;image((ts-t0)/1000)}
  let vide=0;
  const libere=()=>{vide=0;if(vivant)return;ram=null;cv.width=cv.height=1};   /* mémoire : menu fermé depuis MS3_T.libere s, calques et canvas rendus ; rouvert, ils sont recalculés */
  function marche(){
    if(vide){clearTimeout(vide);vide=0}
    if(cv.width!==CW){cv.width=CW;cv.height=CH}
    if(!ram)calculer();
    if(LB.motion.reduced()){image(MS3_T.fixe,true);return}
    if(raf)return;
    t0=performance.now();last=0;raf=LB.loop.add(boucle)}
  function arret(){if(raf){LB.loop.remove(raf);raf=0}}
  function maj(){
    const ouvert=!menu.hidden&&!document.hidden;
    if(ouvert===vivant)return;
    vivant=ouvert;if(ouvert)marche();else{arret();if(!document.hidden&&!vide)vide=setTimeout(libere,MS3_T.libere*1000)}}
  LB.mem.onLost(()=>{if(!ram)return;ram=null;if(vivant){calculer();if(!raf)image(MS3_T.fixe,true)}});   /* calques vidés par le navigateur : refaits ; mouvement réduit : l'image fixe est reposée */
  new MutationObserver(maj).observe(menu,{attributes:true,attributeFilter:['hidden']});
  document.addEventListener('visibilitychange',maj);
  maj();
  return{maj};
})();
