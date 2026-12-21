/* ---------- scène du menu du Chapitre II : le décor du combat, le Phare deviné, le Veilleur seul ----------
   Maquette validée le 1er décembre 2026 (docs/decisions/da/c2-menu.js). Construite comme celle du Chapitre I (61-menu-scene.js) :
   calques calculés une seule fois au premier affichage du menu ; 30 images/s au plus ; boucle arrêtée dès que le menu se ferme.
   Mouvement réduit : une seule image fixe, yeux allumés. Aucun Math.random. Le ciel, la mer et les récifs sont ceux du combat (DA3().decor,
   sans le bâton et sans le Phare de pierre lointain) ; l'ombre du Phare s'insère entre les nuages et la mer. */
const MS2_T={
  S:1.5,                                   /* résolution du calque : 1,5 pixel par unité, quel que soit l'écran (fluidité mobile) */
  fps:30,                                  /* cadence maximale */
  libere:3,                                /* secondes de menu fermé avant de libérer les calques du menu (mémoire) */
  fixe:7,                                  /* instant montré en mouvement réduit (s) */
  veilleur:{x:124,pose:'idle'},   /* pieds au sol (GY) ; lanterne et cloche viennent du Veilleur commun */
  phare:{x:786,y:441,s:.9,couleur:'rgb(7,34,45)'},        /* silhouette du Phare de pierre du jeu, agrandie à droite du titre */
  calques:{                                /* [flou en unités, fondu vertical] ; 2 repères = plein puis effacé, 4 = apparaît, plein, s'efface ; a = opacité */
    masse:{flou:14,fondu:[150,260,360,440],a:.55},
    floue:{flou:6,fondu:[300,410],a:.85},
    nette:{flou:0,fondu:[240,340],a:.97}},
  brume:{n:8,x0:260,tour:1500,v:[3.2,-5],k:1.6,y:250,dy:42,w:170,dw:40,a:.34,c:'86,158,152',ech:.24},   /* bancs sous le Phare : v = unités par seconde */
  cycle:[[5.2,1.4],[2.6,.9],[7.8,2.2],[3.4,.6],[4.4,1.8],[2.1,1.1]],monte:1.1,descend:.9,decal:1.5,   /* yeux du Chapitre I : [allumé, éteint] */
  lampe:{y:192,faisceauY:470,derive:[560,120,.45],halo:80,barre:150,fil:214,
    filaments:['M-22 0Q-66 6 -52 70Q-46 130 -66 185','M22 0Q66 6 52 70Q46 130 66 185','M-26 -4Q-62 -22 -84 14','M26 -4Q62 -22 84 14']}
};
const MSC2=(()=>{
  const S=MS2_T.S,CW=Math.round(W*S),CH=Math.round(H*S),menu=document.getElementById('menu'),cv=document.getElementById('mScene');
  if(!menu||!cv)return null;
  cv.width=CW;cv.height=CH;
  const c=cv.getContext('2d'),CX=MS2_T.phare.x,LY=MS2_T.lampe.y;
  let ombre=null,veil=null,sp=null,raf=0,last=0,t0=0,vivant=false;
  const mk=(w,h)=>{const e=DA3().X.nouvCalque();e.width=w;e.height=h;return e};   /* point de création unique des calques (42-p3-da.js) */
  /* effacement vertical : alpha 1 -> 0 entre deux y (repères 960 x 540) */
  function fondu(e,r){
    const x=e.getContext('2d'),g=x.createLinearGradient(0,0,0,CH),p=y=>Math.max(0,Math.min(1,y*S/CH));
    if(r.length===2){g.addColorStop(0,'#000');g.addColorStop(p(r[0]),'#000');g.addColorStop(p(r[1]),'rgba(0,0,0,0)')}
    else{g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(p(r[0]),'rgba(0,0,0,0)');g.addColorStop(p(r[1]),'#000');g.addColorStop(p(r[2]),'#000');g.addColorStop(p(r[3]),'rgba(0,0,0,0)')}
    x.globalCompositeOperation='destination-in';x.fillStyle=g;x.fillRect(0,0,CW,CH);x.globalCompositeOperation='source-over';return e}
  /* flou sans ctx.filter (absent de Safari) : réductions puis agrandissements lissés, par moitiés (méthode du Chapitre I) */
  function flou(src,r){
    let w=CW,h=CH,e=src;const t=Math.max(1,Math.round(r*S)),pas=[];
    for(let k=1;k<t;k*=2){w=Math.max(8,Math.round(w/2));h=Math.max(8,Math.round(h/2));pas.push([w,h])}
    pas.forEach(([a,b])=>{const n=mk(a,b),x=n.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(e,0,0,a,b);e=n});
    for(let i=pas.length-2;i>=-1;i--){const a=i<0?CW:pas[i][0],b=i<0?CH:pas[i][1],n=mk(a,b),x=n.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(e,0,0,a,b);e=n}
    return e}
  function copie(e){const n=mk(CW,CH);n.getContext('2d').drawImage(e,0,0);return n}
  /* la forme du Phare de pierre du jeu (fût, galerie, beffroi vide, flèche), teintée en ombre */
  function silhouette(){
    const P=MS2_T.phare,e=mk(CW,CH),x=e.getContext('2d');
    x.drawImage(DA3().phare(P.x,P.y,P.s,{}),0,0,CW,CH);
    x.globalCompositeOperation='source-in';x.fillStyle=P.couleur;x.fillRect(0,0,CW,CH);return e}
  const rond=(w,h,fn)=>{const e=mk(Math.ceil(w*S),Math.ceil(h*S)),x=e.getContext('2d');fn(x);return e};
  function calculer(){
    const D=DA3(),sil=silhouette(),Q=MS2_T.calques;
    /* ombre : les trois calques (masse diffuse, silhouette floue, silhouette nette) fondus en un seul, une fois */
    ombre=mk(CW,CH);const o=ombre.getContext('2d');
    ['masse','floue','nette'].forEach(k=>{const q=Q[k];o.globalAlpha=q.a;o.drawImage(fondu(q.flou?flou(sil,q.flou):copie(sil),q.fondu),0,0)});
    /* ombre du Veilleur : dessinée une fois ; le Veilleur lui-même est dessiné à chaque image (image) */
    veil=mk(CW,CH);const v=veil.getContext('2d'),V=MS2_T.veilleur;
    v.setTransform(S,0,0,S,0,0);LB.watcherShadow(v,V.x,GY,.4);
    /* sprites des éléments animés : bancs de brume, halo de la lampe, barre de lumière */
    const B=MS2_T.brume;sp={brume:[]};
    for(let j=0;j<4;j++){const w=B.w+j*B.dw;
      sp.brume.push({w,e:rond(2*w,2*w*B.ech,x=>{x.setTransform(S,0,0,S*B.ech,w*S,w*B.ech*S);const r=x.createRadialGradient(0,0,0,0,0,w);r.addColorStop(0,'rgba('+B.c+','+B.a+')');r.addColorStop(1,'rgba('+B.c+',0)');x.fillStyle=r;x.fillRect(-w,-w,2*w,2*w)})})}
    const L=MS2_T.lampe;
    sp.halo=rond(2*L.halo,2*L.halo,x=>{x.setTransform(S,0,0,S,0,0);const h=x.createRadialGradient(L.halo,L.halo,0,L.halo,L.halo,L.halo);
      h.addColorStop(0,'rgba(220,255,255,.9)');h.addColorStop(.28,'rgba(95,230,255,.45)');h.addColorStop(1,'rgba(42,168,255,0)');x.fillStyle=h;x.fillRect(0,0,2*L.halo,2*L.halo)});
    sp.barre=rond(2*L.barre,10,x=>{x.setTransform(S,0,0,S,0,0);const g=x.createLinearGradient(0,0,2*L.barre,0);
      g.addColorStop(0,'rgba(150,240,255,0)');g.addColorStop(.5,'rgba(240,255,255,.85)');g.addColorStop(1,'rgba(150,240,255,0)');
      x.fillStyle=g;x.beginPath();x.moveTo(0,5);x.lineTo(L.barre,0);x.lineTo(2*L.barre,5);x.lineTo(L.barre,10);x.fill()});
    sp.fil=L.filaments.map(d=>new Path2D(d));
  }
  /* luminosité des yeux à l'instant t : boucle irrégulière, fondus lissés (même cycle que le Chapitre I) */
  const cyc=MS2_T.cycle,lng=cyc.reduce((s,[a,b])=>s+a+b,0),lis=u=>u*u*(3-2*u);
  function oeil(t){
    t%=lng;const M=MS2_T.monte,Dn=MS2_T.descend;
    for(const [on,off] of cyc){
      if(t<on)return t<M&&on>M?lis(t/M):1;
      t-=on;
      if(t<off)return t<Dn?1-lis(t/Dn):0;
      t-=off}
    return 1}
  /* dessinée par le décor, entre les nuages et la mer (repère 960 x 540, transformation de l'échelle déjà posée) */
  function sousNuages(x,t){
    x.drawImage(ombre,0,0,W,H);
    const B=MS2_T.brume;
    for(let i=0;i<B.n;i++){
      const s=sp.brume[i%4],px=((i*197+t*B.v[i%2]*B.k)%B.tour+B.tour)%B.tour-B.x0,py=B.y+(i%4)*B.dy;
      x.drawImage(s.e,px-s.w,py-s.w*B.ech,2*s.w,2*s.w*B.ech)}
    /* la lumière volée dans le beffroi vide : filaments, faisceau, lueur ; le réveil suit le rythme des yeux */
    const L=MS2_T.lampe,e=oeil(t+MS2_T.decal),k=.18+.82*e;
    x.save();x.strokeStyle='rgba(150,240,255,'+(.18+.4*e)+')';x.lineWidth=1.6;x.lineCap='round';
    sp.fil.forEach((p,i)=>{x.save();x.translate(CX+Math.sin(t*.8+i*1.7)*2,L.fil);x.stroke(p);x.restore()});
    x.globalCompositeOperation='screen';
    if(e>.003){const bx=L.derive[0]+Math.sin(t*L.derive[2])*L.derive[1],f=x.createLinearGradient(CX,LY,bx,L.faisceauY);
      f.addColorStop(0,'rgba(216,251,255,'+.45*e+')');f.addColorStop(1,'rgba(111,232,255,0)');
      x.fillStyle=f;x.beginPath();x.moveTo(CX,LY-4);x.lineTo(bx-80,L.faisceauY);x.lineTo(bx+80,L.faisceauY);x.closePath();x.fill()}
    x.globalAlpha=k;x.drawImage(sp.halo,CX-L.halo,LY-L.halo,2*L.halo,2*L.halo);
    if(e>.003){x.globalAlpha=e;x.translate(CX,LY);x.scale(e,1);x.drawImage(sp.barre,-L.barre,-5,2*L.barre,10)}
    x.restore()}
  function image(t){
    c.setTransform(S,0,0,S,0,0);
    DA3().decor(c,t,0,true,{sansPhare:1,ombre:sousNuages});
    c.setTransform(1,0,0,1,0,0);c.drawImage(veil,0,0);
    /* le Veilleur vit au repos (respiration, cape, lanterne) : dessiné à chaque image, l'ombre reste dans le calque */
    c.setTransform(S,0,0,S,0,0);LB.drawWatcher(c,MS2_T.veilleur.x,GY,MS2_T.veilleur.pose,t,{glow:.25})}
  function boucle(ts){
    if(ts-last<1000/MS2_T.fps)return;
    last=ts;image((ts-t0)/1000)}
  let vide=0;
  const libere=()=>{vide=0;if(vivant)return;ombre=veil=sp=null;cv.width=cv.height=1};   /* mémoire : menu fermé depuis MS2_T.libere s, calques et canvas rendus ; rouvert, ils sont recalculés */
  function marche(){
    if(vide){clearTimeout(vide);vide=0}
    if(cv.width!==CW){cv.width=CW;cv.height=CH}
    if(!ombre)calculer();
    if(LB.motion.reduced()){image(MS2_T.fixe);return}
    if(raf)return;
    t0=performance.now();last=0;raf=LB.loop.add(boucle)}
  function arret(){if(raf){LB.loop.remove(raf);raf=0}}
  function maj(){
    const ouvert=!menu.hidden&&!document.hidden;
    if(ouvert===vivant)return;
    vivant=ouvert;if(ouvert)marche();else{arret();if(!document.hidden&&!vide)vide=setTimeout(libere,MS2_T.libere*1000)}}
  LB.mem.onLost(()=>{if(!ombre)return;ombre=veil=sp=null;if(vivant){calculer();if(!raf)image(MS2_T.fixe)}});   /* calques vidés par le navigateur : refaits */
  new MutationObserver(maj).observe(menu,{attributes:true,attributeFilter:['hidden']});
  document.addEventListener('visibilitychange',maj);
  maj();
  return{maj};
})();
