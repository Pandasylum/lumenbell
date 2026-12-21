/* ---------- planche C4 · scène du menu (Frostbound) : le Veilleur seul sur la terrasse, l'ombre du Grand Blanc nage dans le ciel ----------
   Même recette que le menu du C3 (chapters/ch3-hollow-roots/src/js/61-menu-scene.js) : fond = décor du combat de la phase I (planche P1 validée)
   sans les Frères, Veilleur du jeu à sa place (x 250, pieds 410), un indice du boss sans le montrer.
   L'indice : seul l'aileron sort, net sur la lune ; le dos se devine, flou, dans un banc de brume ; ses yeux pâles percent la brume (comme la ramure du C3 et le Colosse du C1).
   C'est la silhouette exacte du Grand Blanc de la planche P3 (shark), aileron = la plume ; seuls ses yeux pâles percent l'ombre.
   Calques calculés une seule fois (MS4_T.nf images d'un cycle de nage) ; 30 images/s au plus ; mouvement réduit : une image fixe. Aucun Math.random.
   Titre et boutons : menu commun (LB.menu), rien n'est dessiné ici. */
const MS4_T={
  S:1.5,fps:30,fixe:9,                                       /* résolution (pixels par unité), cadence max, instant montré en mouvement réduit (s) */
  ombre:{k:.78,y:246,col:'#0d1722',nf:16,cyc:3.125,          /* échelle du Grand Blanc, hauteur du dos, teinte de l'ombre, images du cycle de nage, durée d'un battement (spine du P3) */
    net:[-78,-52],flou:[9,.32,0],                         /* seul l'aileron est net (fondu de net[0] à net[1] au-dessus de l'échine) ; le dos, flou et pâle, se perd dans la brume (rayon, opacité, fondu jusqu'à) */
    tour:30,passe:[770,690],plonge:[.7,.84],remonte:[.9,1],fond:120,
    banc:[[236,30,.6,4,12],[262,34,.75,-3,13],[290,30,.7,5,14]]}   /* banc de brume devant lui, sur le bas de la lune : y, hauteur, opacité, dérive, graine (LB.da.mist) */,   /* un tour = 24 s : il traverse la lune (x de passe[0] à passe[1]), plonge sous la brume, remonte à droite */
  yeux:{a:1,pas:7.3,clin:.35,r:.9}                        /* yeux pâles : opacité, un clignement toutes les pas s (durée clin), taille */
};
const MSC4=(()=>{
  const S=MS4_T.S,O=MS4_T.ombre,CW=Math.round(W*S),CH=Math.round(H*S),cv=document.getElementById('mScene');
  cv.width=CW;cv.height=CH;const c=cv.getContext('2d');
  const D=LB.da,{cl,ez,lp}=D,SL=P3.BOSS_T.shark.len;
  /* repère du requin hors écran : origine (OX,OY) = point d'accroche de shark() */
  const FW=820,FH=470,OX=330,OY=250;let frames=null;
  function frame(t){
    const k=S,sh=LB.da.mk(FW*k,FH*k),x=sh.getContext('2d');x.setTransform(k,0,0,k,0,0);
    P3.shark(x,OX,OY,{t,a:0,jaw:.15,warm:0});
    x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-in';x.fillStyle=O.col;x.fillRect(0,0,FW*k,FH*k);
    /* le flou : même silhouette, floutée, plus claire, qui se perd vers le bas */
    const out=LB.da.mk(FW*k,FH*k),o=out.getContext('2d');
    const mask=(cv2,y0,y1)=>{const m=cv2.getContext('2d');m.globalCompositeOperation='destination-in';const g=m.createLinearGradient(0,(OY+y0)*k,0,(OY+y1)*k);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');m.fillStyle=g;m.fillRect(0,0,FW*k,FH*k);return cv2};
    const fl=LB.da.mk(FW*k,FH*k),f=fl.getContext('2d');f.filter='blur('+(O.flou[0]*k)+'px)';f.drawImage(sh,0,0);f.filter='none';
    o.globalAlpha=O.flou[1];o.drawImage(mask(fl,O.net[0],O.flou[2]),0,0);o.globalAlpha=1;
    const net=LB.da.mk(FW*k,FH*k),nx=net.getContext('2d');nx.drawImage(sh,0,0);nx.clearRect((OX+SL*.2)*k,0,FW*k,FH*k);   /* net : l'aileron seul, pas la queue */
    o.drawImage(mask(net,O.net[0],O.net[1]),0,0);
    return out}
  function calculer(){frames=[];for(let i=0;i<O.nf;i++)frames.push(frame(i/O.nf*O.cyc))}
  /* position dans le tour : traverse la lune vers la gauche, plonge, repart à droite sous la brume, remonte */
  function place(t){const u=((t/O.tour)%1+1)%1,[x0,x1]=O.passe,[p0,p1]=O.plonge,[r0,r1]=O.remonte;
    const x=u<p1?lp(x0,x1,u/p1):u<r0?lp(x1-40,x0+60,(u-p1)/(r0-p1)):lp(x0+60,x0,(u-r0)/(r1-r0));
    const dive=u<p0?0:u<p1?ez((u-p0)/(p1-p0)):u<r0?1:1-ez((u-r0)/(r1-r0));
    return{x,y:O.y+dive*O.fond+Math.sin(t*.5)*3,a:dive*(u<r0?.12:-.1)}}
  function requin(c,t){if(!frames)calculer();const p=place(t),n=O.nf,f=((t/O.cyc)%1+1)%1*n,i=Math.floor(f)%n,j=(i+1)%n,w=f-Math.floor(f),k=O.k;
    c.save();c.translate(p.x,p.y);c.rotate(p.a);c.scale(k,k);c.translate(-OX,-OY);
    c.drawImage(frames[i],0,0,FW,FH);c.globalAlpha=w;c.drawImage(frames[j],0,0,FW,FH);c.globalAlpha=1;
    c.restore()}
  /* les yeux, dessinés après le banc de brume : ils la percent */
  function yeux(c,t){const p=place(t),n=O.nf,f=((t/O.cyc)%1+1)%1*n,k=O.k;c.save();c.translate(p.x,p.y);c.rotate(p.a);c.scale(k,k);c.translate(-OX,-OY);
    /* les yeux du Grand Blanc (rangée pâle de la planche P3) : seuls points clairs, clignent lentement */
    const Y=MS4_T.yeux,b=t%Y.pas,op=Y.a*(b<Y.clin?1-Math.sin(b/Y.clin*Math.PI):1)*cl(1-(p.y-O.y)/60);
    if(op>.02){const ph=f/n*O.cyc;c.fillStyle='rgba(214,232,244,'+op+')';
      P3.BOSS_T.shark.eyes.forEach(([u,dy,s0])=>{const ex=OX-SL*.45+u*SL,ey=OY+P3.spine(u,ph)+dy;c.beginPath();c.ellipse(ex,ey,s0*Y.r,s0*Y.r*.55,-.3,0,Math.PI*2);c.fill()})}
    c.restore()}
  /* décor de la phase I (planche P1), dans son ordre, l'ombre glissée entre le ciel et les nuages de lune */
  function image(t){const Q=P1,O=MS4_T.ombre;c.setTransform(S,0,0,S,0,0);
    c.drawImage(Q.L.sky,0,0,W,H);requin(c,t);O.banc.forEach(([y,h,a,v,g])=>D.mist(c,y,h,'150,170,192',a,t*v,g));yeux(c,t);Q.moonClouds(c,t);
    c.globalAlpha=.75;c.drawImage(Q.L.far,-60,0,1300,H);c.globalAlpha=1;
    Q.mist(c,t,0,0);Q.midPlane(c,t,0);c.drawImage(Q.L.deck,0,0,W,H);Q.floorP(c,0);Q.balVolume(c,0);
    Q.POSTS.forEach((px,i)=>{if(px<W+60)Q.lampPost(c,px,t,i)});Q.gusts(c,t,0);
    Q.hero(c,t,Q.VX,'idle');Q.mist(c,t,0,1);Q.snow(c,t,0);c.drawImage(Q.L.vig,0,0,W,H)}
  let last=0,t0=0,still=null;
  function boucle(ts){if(still!=null){image(still);return}if(ts-last<1000/MS4_T.fps)return;last=ts;image((ts-t0)/1000)}
  calculer();
  if(LB.motion.reduced())image(MS4_T.fixe);else{t0=performance.now();LB.loop.add(boucle)}
  /* capture de la planche : window.__still(t) fige la scène à l'instant t ; __still(null) relance */
  window.__still=v=>{still=v;if(v!=null)image(v)};
  return{image};
})();
