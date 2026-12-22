/* ---------- scène du menu (planche docs/planches/c4-menu.html, décision 2026-12-21-c4-menu.md), au rendu refait de la phase I ----------
   Le Veilleur seul sur la terrasse ; un indice du boss sans le montrer : l'aileron du Grand Blanc glisse devant la lune, net ; le dos se perd dans un banc de brume, des yeux pâles la percent.
   Un tour = `tour` s : il traverse la lune, plonge sous la brume, remonte à droite. La phase III dessinera la bête entière : ici, seulement son ombre. */
const MS4_T={fixe:9,ombre:{k:.78,y:246,col:'#0a1d40',rive:'#9cc6d6',net:[-78,-50],dos:.5,tour:30,passe:[770,690],plonge:[.7,.84],remonte:[.9,1],fond:120},
  banc:[[226,.5,5,3],[256,.75,-4,12],[286,.7,6,23]],         /* brume devant lui : y, opacité, dérive, graine */
  yeux:{pas:7.3,clin:.35,l:440,P:[[.062,-5,3.2],[.086,-27,4.4],[.12,-31,5.2],[.152,-25,3.6],[.137,-9,2.6],[.172,-37,2.8],[.046,-14,2.2]]}};
LB.menuScene('mScene',A=>{const O=MS4_T.ombre,Y=MS4_T.yeux,SL=Y.l,FA=.33,{css}=LB.vol;
  const PLUME=[[0,0],[.1,-.34],[.24,-.66],[.4,-.9],[.52,-1],[.6,-.97],[.66,-.78],[.74,-.5],[.86,-.2],[1,0]];   /* contour de la plume : l'aileron EST la plume du Scribe */
  const haut=u=>u<.3?66*Math.pow(Math.sin(u/.3*Math.PI/2),.62):Math.max(3,66*Math.pow(1-(u-.3)/.66,1.35)),dos=(u,t)=>Math.sin(TAU*(u*.85-t*.32))*u*u*16+Math.sin(t*.8)*2;
  let fin=null,corps=null,br=null,nuit=null,x=168;
  /* l'aileron : net en haut, fondu dans la brume au ras du dos ; barbes déchirées, un filet de lune sur le bord d'attaque */
  function aileron(){return LB.cacheLayer(140,190,c=>{c.translate(12,140);const P=PLUME.map(([u,v])=>[u*104,v*122]);c.beginPath();c.moveTo(-8,40);P.forEach(p=>c.lineTo(...p));c.lineTo(112,40);c.closePath();c.fillStyle=O.col;c.fill();
      c.save();c.globalCompositeOperation='source-atop';const r=rnd(41);for(let i=0;i<13;i++){const a=P[1+Math.floor(i/3.4)],y=a[1]+(i%3)*9;c.strokeStyle=i%2?'#14305c':'#05112a';c.lineWidth=1.6+r()*2;c.beginPath();c.moveTo(a[0]+4,y);c.quadraticCurveTo(a[0]+26,y+8,a[0]+52+r()*22,y+30+r()*16);c.stroke()}
      c.strokeStyle=O.rive;c.globalAlpha=.75;c.lineWidth=2.4;c.lineJoin='round';c.beginPath();P.slice(0,5).forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke();c.restore();
      c.globalCompositeOperation='destination-out';for(const [u,v,l] of [[.7,-.62,16],[.8,-.34,20],[.92,-.1,18]]){c.beginPath();c.moveTo(u*104+8,v*122-3);c.lineTo(u*104-l,v*122+15);c.lineTo(u*104+8,v*122+5);c.fill()}
      c.globalCompositeOperation='destination-in';c.fillStyle=LB.vol.lg(c,0,O.net[0]+62,0,O.net[1]+88,[[0,'#000'],[1,'rgba(0,0,0,0)']]);c.fillRect(-20,-150,160,210)},{k:1.4})}
  /* le dos : même silhouette, floue, pâle, qui se perd vers le bas */
  function echine(){return LB.cacheLayer(SL+60,190,c=>{const d=mkOmbre();c.filter='blur(7px)';c.drawImage(d,0,0,SL+60,190);c.filter='none';c.globalCompositeOperation='destination-in';c.fillStyle=LB.vol.lg(c,0,50,0,130,[[0,'#000'],[1,'rgba(0,0,0,0)']]);c.fillRect(0,0,SL+60,190)},{k:.75})}
  function mkOmbre(){return LB.cacheLayer(SL+60,190,c=>{c.translate(30,100);c.beginPath();for(let i=0;i<=30;i++){const u=i/30;c.lineTo(u*SL,-haut(u))}for(let i=30;i>=0;i--){const u=i/30;c.lineTo(u*SL,haut(u)*.82)}c.fillStyle=O.col;c.fill()},{k:.75})}
  function place(t){const u=((t/O.tour)%1+1)%1,[a,b]=O.passe,[p0,p1]=O.plonge,[r0,r1]=O.remonte,X=u<p1?lerp(a,b,u/p1):u<r0?lerp(b-40,a+60,(u-p1)/(r0-p1)):lerp(a+60,a,(u-r0)/(r1-r0)),d=u<p0?0:u<p1?ez((u-p0)/(p1-p0)):u<r0?1:1-ez((u-r0)/(r1-r0));
    return{x:X,y:O.y+d*O.fond+Math.sin(t*.5)*3,a:d*(u<r0?.12:-.1),d}}
  function bete(c,t){const p=place(t);if(p.d>.98)return;c.save();c.translate(p.x,p.y);c.rotate(p.a);c.scale(O.k,O.k);c.translate(-SL*.45,0);
    const g=c.globalAlpha,n=12,w=SL+60;c.globalAlpha=g*O.dos;const kx=corps.width/w;for(let i=0;i<n;i++){const a=w*i/n,y=dos(cl((a-30)/SL),t);c.drawImage(corps,a*kx,0,corps.width/n,corps.height,a-30,y-100,w/n+.6,190)}   /* il ondule par bandes, sans rien repeindre */
    c.globalAlpha=g;c.translate(SL*FA,dos(FA,t)-haut(FA)+8);c.drawImage(fin,-12,-140,140,190);c.restore()}
  function yeux(c,t,R){const p=place(t),b=t%Y.pas,o=(!R&&b<Y.clin?1-Math.sin(b/Y.clin*Math.PI):1)*cl(1-p.d*2);if(o<=.02)return;c.save();c.translate(p.x,p.y);c.rotate(p.a);c.scale(O.k,O.k);c.translate(-SL*.45,0);c.globalAlpha=o;
    for(const [u,dy,s] of Y.P){const X=u*SL,y=dos(u,t)+dy;c.fillStyle='rgba(10,29,64,.55)';c.beginPath();c.ellipse(X,y,s+2.4,s*.7+2,-.3,0,TAU);c.fill();c.fillStyle='#e6f6f4';c.beginPath();c.ellipse(X,y,s,s*.6*Math.max(.15,o),-.3,0,TAU);c.fill()}c.restore()}
  return{max:P1D.E-10,
    build(){x=168-146*Math.min(1,A.E/120);fin=aileron();corps=echine();br=A.brume('150,190,214',3,420,60,14,.34);   /* écran large : le Veilleur s'écarte des boutons */
      nuit=LB.cacheLayer(480,270,c=>{const g=c.createRadialGradient(0,0,.25,0,0,1);g.addColorStop(0,'rgba(5,16,46,.5)');g.addColorStop(1,'rgba(5,16,46,0)');c.translate(240,100);c.scale(170,86);c.fillStyle=g;c.fillRect(-1,-1,2,2)},{k:.5})},   /* nuit douce derrière le titre, comme aux autres chapitres */
    libere(){fin=corps=br=nuit=null},
    lent(c,t,R){P1D.decor(c,t,0,{pull:0,open:0,lt:0},x+48,1e9,()=>{bete(c,t);for(const [y,a,v,s] of MS4_T.banc)A.file(br,R?0:t,y,v,3,a,s);yeux(c,t,R)});c.drawImage(nuit,0,0,960,540)},
    vif(c,t,R){const y=VY;c.fillStyle='rgba(8,26,66,.36)';c.beginPath();c.moveTo(x-20,y);c.quadraticCurveTo(x,y-5,x+20,y);c.lineTo(x-24,y+40);c.quadraticCurveTo(x-44,y+46,x-62,y+40);c.closePath();c.fill();
      LB.watcherShadow(c,x,y);LB.drawWatcher(c,x,y,'idle',t,{glow:.45,breath:!R});G4.neigeAir(c,R?MS4_T.fixe:t,0);P1D.avant(c,t,0)}}});
