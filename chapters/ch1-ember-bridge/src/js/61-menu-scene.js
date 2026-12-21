/* ---------- scène du menu : le pont tel qu'en jeu, Veilleur seul, Colosse deviné devant la lune ----------
   Dessinée par le code (canvas #mscene, repères 960 x 540) ; décor et silhouette calculés une seule fois, au premier affichage du menu.
   Au rythme du menu seulement : brume qui dérive, yeux qui s'allument et s'éteignent (boucle arrêtée dès que le menu se ferme).
   Mouvement réduit : une seule image, brume fixe, yeux allumés. Aucun Math.random : graines fixes (les braises du menu gardent leur tirage). */
const MS_T={
  S:1.5,                                   /* résolution du calque : 1,5 pixel par unité, quel que soit l'écran (fluidité mobile) */
  fps:30,                                  /* cadence maximale de la brume et des yeux */
  libere:3,                                /* secondes de menu fermé avant de libérer les calques du menu (mémoire) */
  veilleur:{x:124,pose:'idle'},            /* pieds au sol (DECK) ; la lanterne et la cloche viennent du Veilleur commun */
  colosse:{x:745,y:336,s:.8,pose:COL_P.repos,k:1.18,ox:718,oy:150,couleur:'rgb(30,12,34)'},   /* silhouette du jeu, agrandie k autour de (ox,oy) */
  nette:[165,210],                         /* calque net : plein jusqu'au premier y, effacé au second (cornes, haut de la tête) */
  floue:{flou:6,fondu:[215,278]},          /* calque flou (rayon en unités) : plein puis effacé avant y=280 */
  masse:{couleur:'rgb(44,20,48)',a:.5,flou:14,fondu:[200,285,340,430]},   /* masse diffuse dessous : apparaît, plein, s'efface */
  brume:[
    {y:235,h:70,n:9,a:.34,v:3.2,graine:11},   /* bancs rgb(128,80,112) ; v = unités par seconde, signe = sens */
    {y:320,h:80,n:10,a:.3,v:-5,graine:23}],
  brumeC:'128,80,112',
  nuit:{x:480,y:225,rx:330,ry:200,c:'30,16,52',a:.62},   /* ombre du ciel derrière les textes du menu : centre, rayons, couleur, opacité */
  yeux:{c:'#ffe282',p:[[692,146],[733,146]],halo:24,a:.55,
    /* [allumé, éteint] en secondes ; boucle, irrégulière ; fondus lents */
    cycle:[[5.2,1.4],[2.6,.9],[7.8,2.2],[3.4,.6],[4.4,1.8],[2.1,1.1]],monte:1.1,descend:.9}
};
(()=>{
  const S=MS_T.S,CW=Math.round(W*S),CH=Math.round(H*S),menu=document.getElementById('menu'),cv=document.getElementById('mscene');
  if(!menu||!cv)return null;
  cv.width=CW;cv.height=CH;
  const c=cv.getContext('2d');
  let far=null,near=null,bandes=null,halo=null,raf=0,last=0,t0=0,vivant=false;
  const mk=(w,h)=>{const e=document.createElement('canvas');e.width=w;e.height=h;return e};
  const graine=a=>()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  /* effacement vertical : alpha 1 -> 0 entre deux y (repères 960 x 540) ; 4 repères = montée, plein, descente */
  function fondu(e,r){
    const x=e.getContext('2d'),g=x.createLinearGradient(0,0,0,CH),p=y=>Math.max(0,Math.min(1,y*S/CH));
    if(r.length===2){g.addColorStop(0,'#000');g.addColorStop(p(r[0]),'#000');g.addColorStop(p(r[1]),'rgba(0,0,0,0)')}
    else{g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(p(r[0]),'rgba(0,0,0,0)');g.addColorStop(p(r[1]),'#000');g.addColorStop(p(r[2]),'#000');g.addColorStop(p(r[3]),'rgba(0,0,0,0)')}
    x.globalCompositeOperation='destination-in';x.fillStyle=g;x.fillRect(0,0,CW,CH);x.globalCompositeOperation='source-over';return e}
  /* flou sans ctx.filter (absent de Safari) : réductions puis agrandissements lissés, par moitiés */
  function flou(src,r){
    let w=CW,h=CH,e=src;const t=Math.max(1,Math.round(r*S)),pas=[];
    for(let k=1;k<t;k*=2){w=Math.max(8,Math.round(w/2));h=Math.max(8,Math.round(h/2));pas.push([w,h])}
    pas.forEach(([a,b])=>{const n=mk(a,b),x=n.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(e,0,0,a,b);e=n});
    for(let i=pas.length-2;i>=-1;i--){const a=i<0?CW:pas[i][0],b=i<0?CH:pas[i][1],n=mk(a,b),x=n.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(e,0,0,a,b);e=n}
    return e}
  function teinte(e,col){const x=e.getContext('2d');x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,CW,CH);x.globalCompositeOperation='source-over';return e}
  /* la silhouette du Colosse, dessinée par le jeu (cornes, tête ; ni ailes ni armes), à son repère de menu */
  function silhouette(){
    const e=mk(CW,CH),x=e.getContext('2d'),C=MS_T.colosse,p=C.pose;
    x.setTransform(S,0,0,S,0,0);x.translate(C.ox,C.oy);x.scale(C.k,C.k);x.translate(-C.ox,-C.oy);
    x.translate(C.x,C.y);x.scale(C.s,C.s);
    COLOSSE.draw(x,{lean:p[0],drop:p[1],sx:p[2],dF:p[3],dN:p[4],off:[p[5],p[6]],t:0,warm:1,smoke:0,look:0,eyes:0});
    return e}
  function decor(){
    const sil=silhouette(),C=MS_T.colosse;
    /* lointain : ciel, lune, montagnes du jeu ; puis la masse diffuse, la silhouette floue, la silhouette nette sur les cornes */
    far=mk(CW,CH);const f=far.getContext('2d');
    f.drawImage(pFar(),0,0,CW,CH);
    /* nuit douce derrière le titre et les textes : la lune y reste visible sans manger les lettres */
    {const N=MS_T.nuit;f.save();f.scale(S,S*N.ry/N.rx);const y=N.y*N.rx/N.ry,g=f.createRadialGradient(N.x,y,N.rx*.35,N.x,y,N.rx);g.addColorStop(0,'rgba('+N.c+','+N.a+')');g.addColorStop(1,'rgba('+N.c+',0)');f.fillStyle=g;f.fillRect(N.x-N.rx,y-N.rx,N.rx*2,N.rx*2);f.restore()}
    f.globalAlpha=MS_T.masse.a;f.drawImage(fondu(teinte(flou(sil,MS_T.masse.flou),MS_T.masse.couleur),MS_T.masse.fondu),0,0);f.globalAlpha=1;
    f.drawImage(fondu(teinte(flou(sil,MS_T.floue.flou),C.couleur),MS_T.floue.fondu),0,0);
    f.drawImage(fondu(teinte(mk2(sil),C.couleur),MS_T.nette),0,0);
    /* premier plan : pont, lueur des arches, ombre du Veilleur (le décor du jeu, sans le Colosse) */
    near=mk(CW,CH);const n=near.getContext('2d');
    n.drawImage(pBridge(),0,0,CW,CH);
    n.save();n.setTransform(S,0,0,S,0,0);BRD.archGlow(0,n);
    const V=MS_T.veilleur;
    LB.watcherShadow(n,V.x,DECK);
    n.restore();
    /* bancs de brume : bandes sans couture, dessinées une fois, seulement décalées ensuite */
    bandes=MS_T.brume.map(b=>{
      const h=Math.round((b.h+60)*S),e=mk(CW,h),x=e.getContext('2d'),r=graine(b.graine);
      for(let i=0;i<b.n;i++){
        const px=r()*W,py=(h/S)/2+(r()-.5)*b.h*.6,w=140+r()*220,hh=b.h*(.55+r()*.4);
        [-W,0,W].forEach(d=>{x.save();x.setTransform(S,0,0,S,0,0);x.translate(px+d,py);x.scale(1,hh/w);
          const g=x.createRadialGradient(0,0,0,0,0,w/2);g.addColorStop(0,'rgba('+MS_T.brumeC+','+(b.a*(.7+r()*.3))+')');g.addColorStop(1,'rgba('+MS_T.brumeC+',0)');
          x.fillStyle=g;x.fillRect(-w/2,-w/2,w,w);x.restore()})}
      return {e,h:h/S}});
    /* halo des yeux */
    const Y=MS_T.yeux,R=Math.round(Y.halo*S);halo=mk(R*2,R*2);const g=halo.getContext('2d'),gr=g.createRadialGradient(R,R,0,R,R,R);
    gr.addColorStop(0,'rgba(255,226,130,'+Y.a+')');gr.addColorStop(.35,'rgba(255,226,130,'+Y.a*.35+')');gr.addColorStop(1,'rgba(255,226,130,0)');g.fillStyle=gr;g.fillRect(0,0,R*2,R*2)}
  const mk2=e=>{const n=mk(CW,CH);n.getContext('2d').drawImage(e,0,0);return n};
  /* luminosité des yeux à l'instant t : boucle irrégulière, fondus doux (lissés) */
  const cyc=MS_T.yeux.cycle,lng=cyc.reduce((s,[a,b])=>s+a+b,0),lis=u=>u*u*(3-2*u);
  function oeil(t){
    t%=lng;const Y=MS_T.yeux;
    for(const [on,off] of cyc){
      if(t<on){return t<Y.monte&&on>Y.monte?lis(t/Y.monte):1}
      t-=on;
      if(t<off)return t<Y.descend?1-lis(t/Y.descend):0;
      t-=off}
    return 1}
  function yeux(e){
    if(e<=.003)return;
    const Y=MS_T.yeux,R=Y.halo*S;
    c.save();c.globalCompositeOperation='lighter';c.globalAlpha=e;
    Y.p.forEach(([px,py])=>c.drawImage(halo,px*S-R,py*S-R,R*2,R*2));
    c.restore();
    c.save();c.setTransform(S,0,0,S,0,0);c.globalAlpha=e;c.fillStyle=Y.c;
    Y.p.forEach(([px,py],i)=>{const m=i?-1:1;c.beginPath();c.moveTo(px-8*m,py-2.6);c.lineTo(px+9*m,py+1.6);c.lineTo(px-6*m,py+.3);c.closePath();c.fill()});
    c.restore()}
  function image(t,fixe){
    c.setTransform(1,0,0,1,0,0);
    c.drawImage(far,0,0);
    if(!fixe){c.save();c.setTransform(S,0,0,S,0,0);BRD.sky(t,c);c.restore()}   /* la vie du pont, comme en jeu : nuages, oiseaux, fumée, fanion */
    MS_T.brume.forEach((b,i)=>{
      const B=bandes[i],dx=fixe?0:((t*b.v%W)+W)%W,y=(b.y-B.h/2)*S,w=CW;
      c.drawImage(B.e,dx*S-w,y);c.drawImage(B.e,dx*S,y)});
    c.drawImage(near,0,0);
    if(!fixe){c.save();c.setTransform(S,0,0,S,0,0);BRD.front(t,c,true);c.restore()}   /* fanions, chaînes, cendre, braises des arches */
    /* le Veilleur vit au repos (respiration, cape, lanterne) : dessiné à chaque image, l'ombre reste dans le calque */
    c.save();c.setTransform(S,0,0,S,0,0);LB.drawWatcher(c,MS_T.veilleur.x,DECK,MS_T.veilleur.pose,t,{glow:.25});c.restore();
    yeux(fixe?1:oeil(t))}
  function boucle(ts){
    if(ts-last<1000/MS_T.fps)return;
    last=ts;image((ts-t0)/1000,false)}
  let vide=0;
  const libere=()=>{vide=0;if(vivant)return;far=near=bandes=halo=null;cv.width=cv.height=1};   /* mémoire : menu fermé depuis MS_T.libere s, calques et canvas rendus ; rouvert, ils sont recalculés */
  function marche(){
    if(vide){clearTimeout(vide);vide=0}
    if(cv.width!==CW){cv.width=CW;cv.height=CH}
    if(!far)decor();
    if(LB.motion.reduced()){image(0,true);return}
    if(raf)return;
    t0=performance.now();last=0;raf=LB.loop.add(boucle)}
  function arret(){if(raf){LB.loop.remove(raf);raf=0}}
  function maj(){
    const ouvert=!menu.hidden&&!document.hidden;
    if(ouvert===vivant)return;
    vivant=ouvert;if(ouvert)marche();else{arret();if(!document.hidden&&!vide)vide=setTimeout(libere,MS_T.libere*1000)}}
  LB.mem.onLost(()=>{if(!far)return;far=near=bandes=halo=null;if(vivant){decor();if(!raf)image(0,true)}});   /* calques vidés par le navigateur : refaits */
  new MutationObserver(maj).observe(menu,{attributes:true,attributeFilter:['hidden']});
  document.addEventListener('visibilitychange',maj);
  maj();
  return{maj};
})();
