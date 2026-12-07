/* ---------- scène du menu du Chapitre III : le Veilleur seul, la ramure du Bois-Sourd devinée dans la brume ----------
   Maquette validée le 7 décembre 2026 (docs/planches/c3-menu-intro-outro.html). Construite comme celles des Chapitres I et II (61-menu-scene.js) :
   calques calculés une seule fois au premier affichage du menu ; 30 images/s au plus ; boucle arrêtée dès que le menu se ferme.
   Mouvement réduit : une seule image fixe, yeux allumés. Aucun Math.random. Le fond est le décor du combat (decor, sans la tour ni l'arbre) ;
   titre et boutons sont ceux du menu commun (LB.menu), rien n'est dessiné ici pour eux. Un indice sur le boss sans le montrer : des andouillers
   qui se dissolvent dans la brume, un regard entre eux, d'autres regards dans les troncs. */
const MS3_T={
  S:1.5,fps:30,fixe:7,                           /* résolution du calque (1,5 pixel par unité), cadence maximale, instant montré en mouvement réduit (s) */
  veilleur:{x:170,pose:'idle',scale:1.35,ombre:'rgba(0,0,0,.4)'},
  ramure:{x:752,y:238,lune:{r:230,r2:120,a:.42,a2:.3},                  /* base du front, halo de brume derrière */
    calques:[[14,.55],[6,.85],[0,.97]],                                 /* [flou en unités, opacité] */
    fondu:[.5,.66],crane:{rx:62,ry:50,dy:46},
    yeux:{y:300,s:1.55,d:19,tilt:.2,a:1,mont:1.6,desc:1.2,decal:1.5},
    voile:{y:372,sy:.4,r:240,a:.85,rgb:'8,34,28'}},
  troncs:[[262,338,.5,.55],[372,352,.42,.5],[560,322,.55,.6],[640,368,.62,.7],[884,372,.55,.6],[170,300,.4,.35]],   /* [x, y, échelle, opacité] des paires d'yeux, clignotement décalé */
  brume:[[300,5,'120,190,160',.20,3,3],[340,6,'110,180,150',.26,9,5]],   /* y, nombre, couleur, opacité, graine, vitesse */
  ombre:.10
};
const MSC3=(()=>{
  const S=MS3_T.S,CW=Math.round(W*S),CH=Math.round(H*S),menu=document.getElementById('menu'),cv=document.getElementById('mScene');
  if(!menu||!cv)return null;
  cv.width=CW;cv.height=CH;
  const c=cv.getContext('2d'),R=MS3_T.ramure;
  let ram=null,veil=null,raf=0,last=0,t0=0,vivant=false;
  /* la ramure : deux andouillers à tines qui se ramifient (bois sombre), floutés en trois couches puis effacés vers le bas */
  function calculer(){
    const r=rng(11),segs=[];
    function br(x,y,a,L,w,d,side){const N=9;let cx=x,cy=y,ca=a;const P=[[x,y]];for(let i=0;i<N;i++){ca+=side*(.085-i*.006)+(r()-.5)*.07;cx+=Math.cos(ca)*L/N;cy+=Math.sin(ca)*L/N;P.push([cx,cy])}segs.push({P,w});
      if(d>0)for(const k of[3,5,7]){const q=P[k],sd=(k%2?1:-1)*side;br(q[0],q[1],ca+sd*(.55+r()*.35),L*(.46+r()*.12),w*.5,d-1,-sd*.8)}}
    br(R.x-26,R.y,-1.9,330,24,3,1);br(R.x+26,R.y,-1.24,330,24,3,-1);br(R.x-38,R.y+8,-2.55,150,12,2,1);br(R.x+38,R.y+8,-.6,150,12,2,-1);
    const sil=FX3.mk(CW,CH),s=sil.getContext('2d');s.setTransform(S,0,0,S,0,0);s.lineCap='round';s.strokeStyle='#020806';
    for(const{P,w}of segs)for(let i=1;i<P.length;i++){s.lineWidth=Math.max(1.4,w*(1-i/P.length*.8));s.beginPath();s.moveTo(P[i-1][0],P[i-1][1]);s.lineTo(P[i][0],P[i][1]);s.stroke()}
    ram=R.calques.map(([px,al])=>{const e=FX3.mk(CW,CH),x=e.getContext('2d');
      x.globalAlpha=al;x.drawImage(sil,0,0);
      if(px){x.globalAlpha=al;x.setTransform(S,0,0,S,0,0);x.fillStyle='#020806';x.beginPath();x.ellipse(R.x,R.y+R.crane.dy,R.crane.rx,R.crane.ry,0,0,7);x.fill();x.setTransform(1,0,0,1,0,0)}   /* le crâne n'existe que flou */
      const f=px?FX3.blur(e,px*S):e,o=FX3.mk(CW,CH),y=o.getContext('2d');y.drawImage(f,0,0);
      y.globalCompositeOperation='destination-in';const g=y.createLinearGradient(0,0,0,CH);g.addColorStop(0,'#000');g.addColorStop(R.fondu[0],'#000');g.addColorStop(R.fondu[1],'rgba(0,0,0,0)');y.fillStyle=g;y.fillRect(0,0,CW,CH);return o});
    /* le Veilleur seul, pieds au sol, avec son ombre : dessiné une fois (pose fixe) */
    veil=FX3.mk(CW,CH);const v=veil.getContext('2d'),V=MS3_T.veilleur;
    v.setTransform(S,0,0,S,0,0);v.fillStyle=V.ombre;v.beginPath();v.ellipse(V.x,FX3.GYW+42,44,7,0,0,7);v.fill();
    LB.drawWatcher(v,V.x,FX3.GYW+40,V.pose,0,{scale:V.scale,glow:.3})
  }
  function image(t,fixe){
    c.setTransform(S,0,0,S,0,0);
    decor(c,W,H,t,{noBoss:true});
    MS3_T.brume.slice(0,1).forEach(b=>FX3.mist(c,t,b[0],b[1],b[2],b[3],b[4],b[5]));
    FX3.glow(c,R.x,R.y-2,R.lune.r,'225,250,160',R.lune.a);FX3.glow(c,R.x,R.y-2,R.lune.r2,'240,255,190',R.lune.a2);
    c.setTransform(1,0,0,1,0,0);for(const e of ram)c.drawImage(e,0,0);c.setTransform(S,0,0,S,0,0);
    MS3_T.troncs.forEach((e,i)=>FX3.eyes(c,e[0],e[1],e[2],e[3]*(fixe?1:FX3.oeil(t*.9+i*3.1+1.4)),14));
    const Y=R.yeux;FX3.eyes(c,R.x,Y.y,Y.s,Y.a*(fixe?1:FX3.oeil(t+Y.decal,Y.mont,Y.desc)),Y.d,Y.tilt);
    c.save();c.translate(R.x,R.voile.y);c.scale(1,R.voile.sy);FX3.glow(c,0,0,R.voile.r,R.voile.rgb,R.voile.a);c.restore();
    MS3_T.brume.slice(1).forEach(b=>FX3.mist(c,t,b[0],b[1],b[2],b[3],b[4],b[5]));
    FX3.tone(c,'rgba(0,6,4,'+MS3_T.ombre+')');
    c.setTransform(1,0,0,1,0,0);c.drawImage(veil,0,0)}
  function boucle(ts){
    if(ts-last<1000/MS3_T.fps)return;
    last=ts;image((ts-t0)/1000)}
  function marche(){
    if(!ram)calculer();
    if(LB.motion.reduced()){image(MS3_T.fixe,true);return}
    if(raf)return;
    t0=performance.now();last=0;raf=LB.loop.add(boucle)}
  function arret(){if(raf){LB.loop.remove(raf);raf=0}}
  function maj(){
    const ouvert=!menu.hidden&&!document.hidden;
    if(ouvert===vivant)return;
    vivant=ouvert;if(ouvert)marche();else arret()}
  new MutationObserver(maj).observe(menu,{attributes:true,attributeFilter:['hidden']});
  document.addEventListener('visibilitychange',maj);
  maj();
  return{maj};
})();
