/* ---------- DA du C3 : le paysage du Bois-Sourd, en volume et vivant (planche validée docs/planches/c3-decors-vivants.html, 19 déc. 2026 ;
   décision docs/decisions/2026-12-19-decors-c3-vivants.md). Méthode de la refonte du C1 (docs/decisions/2026-12-18-decors-c1-vivants.md) :
   1. un tableau entier : premier plan (troncs noirs, fougères, racines), plan du combat (parvis ruiné vu de dessus), plan moyen (muret, tour, grand arbre),
      lointain (deux rangs de troncs dans la brume, village sur sa colline, crêtes, lune) ;
   2. un point de fuite (VP, sur la porte de la tour, ligne d'horizon HZ) : dalles, chemin, bornes et racines fuient vers lui ;
   3. toute masse a trois faces (tour à pans, piliers, bornes, dalles soulevées) et un pied posé ; la lune est derrière, les ombres portées viennent vers nous ;
   4. plans séparés par la brume, les plus proches sont les plus sombres ;
   5. la vie : peu de pièces, froides et lentes, réglées dans DV_T ; rien de chaud ne bouge hors bougies, fenêtres du village et lanterne ; mouvement réduit : horloge à 0, vols coupés ;
   6. tout le fixe est cuit en calques (LB.cacheLayer, variantes libérées par LB.mem) ; en gros plan de cinématique (zoom > DEC_T.zoom) le fond et la tour sont peints directement, nets.
   Pièces validées reprises de 12-da.js (DEC.kit) : cloche et battant, voûte, offrandes, Sonneur, lucioles. Un seul lieu pour les trois phases (LORE) ; il change d'état (DV_T.ph) :
   I la nuit calme, II le vent se lève, III le sol se soulève autour de la souche. ---------- */
const DV=(()=>{
const W=960,H=540,GY=432,HZ=418,VP=[451,418],TAU=Math.PI*2,rn=LB.da.rn,B=LB.da.brush,DX=DEC.kit;
/* ailes (LB.ailes, paysage sur téléphone) : ciel, lointain, bois et sol prolongés de AX unités de chaque côté ; AX = 0 ailleurs (dessin inchangé) */
const AX=LB.ailes.X,XL=-AX,XR=W+AX,XW=W+2*AX,wing=(a,b)=>AX?a.concat(b.filter(q=>q[0]>XL+12&&q[0]<XR-12)):a;
const MOON=DEC.MOON,TX=DEC.TX,TB=430,TP=DEC.TP,RIM=DEC.RIM;
let L=null,lastT=0,ringT=-99;
const DV_T={
  stars:{n:11,f:[.6,1.4]},
  clouds:[[136,300,3.2,.36,0],[216,360,2,.4,1],[84,240,4.6,.26,0]],      /* y, largeur, vitesse (px/s), opacité, sprite */
  birds:{n:5,every:29,dur:14,size:4,flap:7,y:150},
  win:{f:2.1,a:.5},smoke:[{x:72,y:352,f:.3,K:{n:6,life:15,rise:38,drift:-20,r:[1.5,7]}},{x:213,y:360,f:.26,K:{n:5,life:17,rise:30,drift:-16,r:[1.2,6]}}],
  mist:[[352,34,.2,.008],[396,30,.26,.011],[426,22,.3,.007]],             /* bancs entre les plans : y, hauteur, opacité, vitesse */
  sway:[[.37,.29,4.6,2.2],[.43,.31,6.4,2.8]],lianes:[[150,0,210],[566,0,150],[826,0,120],[330,0,96],[42,0,250]],
  owl:{x:203,y:163,blink:4.3,turn:.23,out:1.5,away:6.5,back:1.4},
  herbe:{f:1.1,amp:.16},mare:{n:4,v:7},luc:1,feuilles:7,pous:30,
  berceuse:1.8,pas:.45,cort:{n:4,v:.02,y0:452,s0:.3,ds:.0095,lane:[.3,.62,.45,.76],box:[-80,-132,68,16]},   /* box : rectangle du villageois à l'échelle 1 (x0, y0, x1, y1 ; aura comprise) */

  ph:{1:{vent:1,brume:1,feuilles:1,nuage:1},2:{vent:1.7,brume:1.35,feuilles:2.2,nuage:1.5},3:{vent:1.3,brume:1.6,feuilles:1.4,nuage:1.9}},
  voile:[[700,392,680,250,.62,5],[560,270,380,400,.5,-4],[500,330,300,300,.4,3],[830,430,560,150,.5,7],[690,476,820,96,.5,-6],[640,452,560,70,.4,4]]};   /* phase III : brume pâle levée derrière la souche et le cerf, pour qu'ils se détachent (x, y, largeur, hauteur, opacité, dérive en px) */
const lin=(c,x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(q=>g.addColorStop(q[0],q[1]));return g};
const poly=(c,pts,col)=>{c.fillStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};
const pth=pts=>{const p=new Path2D();pts.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath();return p};
const line=(c,pts,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()};
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const mix=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u],rgb=a=>'rgb('+(a[0]|0)+','+(a[1]|0)+','+(a[2]|0)+')';
const clp=(v,a,b)=>v<a?a:v>b?b:v;
/* fuite : pf = échelle au sol à la hauteur y (1 au bas de l'écran), gx = x donné au bas de l'écran ramené à la hauteur y, yz = hauteur d'une profondeur z */
const pf=y=>(y-HZ)/(H-HZ),gx=(xn,y)=>VP[0]+(xn-VP[0])*pf(y),yz=z=>HZ+(H-HZ)/z;
const PAL={sky:[[0,'#08141d'],[.3,'#11323c'],[.56,'#244d48'],[.8,'#4f6a4a'],[1,'#8b8552']],moon:['#c9c398','#a6a07b','#7b7c60'],halo:'190,194,140',
  ridge:['#5a6b51','#465a49','#33463b'],stone:['#46513c','#3c4734','#525d45','#343e2f'],moss:['#3d5630','#4f6b3a'],warm:'255,186,98',vein:'196,220,118'};
const SOLM=[708,452];                                            /* pied de la lune au sol : les ombres portées en partent */

/* ---------- ciel et lune (lune mate validée, reprise telle quelle) ---------- */
function paintSky(c){const r=rn(5);
  c.fillStyle=lin(c,0,0,0,GY,PAL.sky);c.fillRect(XL,0,XW,H);
  B(c,null,[XL,150,XW,220],14,'rgba(214,214,160,.03)',41,.03,220,7);
  for(let i=0;i<110;i++){const x=r()*W,y=r()*r()*240;c.fillStyle='rgba(236,240,214,'+(.12+r()*.55)+')';c.fillRect(x,y,r()<.9?1:2,1)}
  if(AX){const q=rn(55);for(let i=0;i<Math.round(110*AX/480);i++){const u=q()*2*AX;c.fillStyle='rgba(236,240,214,'+(.12+q()*.55)+')';c.fillRect(u<AX?XL+u:W+u-AX,q()*q()*240,q()<.9?1:2,1)}}
  const [mx,my,mr]=MOON;[[2.3,.05],[1.8,.06],[1.38,.08]].forEach(([k,a])=>{c.fillStyle='rgba('+PAL.halo+','+a+')';c.beginPath();c.arc(mx,my,mr*k,0,TAU);c.fill()});
  const m=new Path2D();m.arc(mx,my,mr,0,TAU);c.fillStyle=lin(c,0,my-mr,0,my+mr,[[0,PAL.moon[0]],[.6,PAL.moon[1]],[1,PAL.moon[2]]]);c.fill(m);
  B(c,m,[mx-mr,my-mr,mr*2,mr*2],52,'rgba(120,124,90,.2)',9,-.5,46,8);B(c,m,[mx-mr,my-mr,mr*2,mr*2],40,'rgba(96,100,74,.2)',19,.9,34,10);B(c,m,[mx-mr*.2,my-mr*.9,mr,mr],18,'rgba(228,224,184,.18)',23,-.3,30,7)}
const forest=(c,base,amp,seed,col,o)=>{o=o||{};const r=rn(seed),p=new Path2D(),st0=o.st||26;p.moveTo(XL-30,H+20);let x=XL-30;p.lineTo(x,base);
  while(x<XR+30){const st=st0+r()*st0*1.4,h=amp*(.55+r()*.9),ny=base+(r()-.5)*amp*.7;
    if(r()<(o.pine||.3)){const cx=x+st/2,top=ny-h*1.9;p.lineTo(x+st*.18,ny-h*.45);p.lineTo(cx-st*.2,ny-h*1.05);p.lineTo(cx-st*.07,ny-h*1.02);p.lineTo(cx,top);p.lineTo(cx+st*.07,ny-h*1.02);p.lineTo(cx+st*.2,ny-h*1.05);p.lineTo(x+st*.82,ny-h*.45);p.lineTo(x+st,ny)}
    else{p.quadraticCurveTo(x+st*.08,ny-h*1.15,x+st*.45,ny-h*.92);p.quadraticCurveTo(x+st*.78,ny-h*1.4,x+st,ny)}
    x+=st}
  p.lineTo(XR+30,H+20);p.closePath();c.fillStyle=col;c.fill(p);return p};
/* ---------- lointain : crêtes boisées, colline du village (maisons à pignon, toit tourné vers la lune) ---------- */
const HOUSES=wing([[34,368,17],[62,376,21],[92,364,15],[128,378,23],[166,371,17],[204,382,20],[244,378,15]],[[-24,371,16],[-60,375,19],[-98,368,14],[-136,374,17]]);
function paintFar(c){
  let p=forest(c,326,22,3,PAL.ridge[0],{st:22,pine:.35});c.save();c.clip(p);B(c,null,[XL,290,XW,60],30,'rgba(214,214,160,.06)',301,.1,60,5);c.restore();
  c.save();c.beginPath();c.rect(480,0,W-480+AX,GY);c.clip();c.strokeStyle=RIM(.14);c.lineWidth=1.2;c.stroke(p);c.restore();
  p=forest(c,366,22,8,PAL.ridge[1],{st:28,pine:.3});c.save();c.clip(p);B(c,null,[XL,340,XW,60],26,'rgba(20,34,28,.22)',321,.1,50,6);c.restore();
  c.save();c.beginPath();c.rect(480,0,W-480+AX,GY);c.clip();c.strokeStyle=RIM(.15);c.lineWidth=1.2;c.stroke(p);c.restore();
  /* colline du village */
  const hill=new Path2D();hill.moveTo(XL-20,H);if(AX){hill.lineTo(XL-20,378);hill.quadraticCurveTo(XL*.5-20,356,-20,366)}else hill.lineTo(-20,366);hill.quadraticCurveTo(60,340,150,352);hill.quadraticCurveTo(250,362,330,396);hill.lineTo(420,420);hill.lineTo(420,H);hill.closePath();c.fillStyle='#4c5f4b';c.fill(hill);
  c.save();c.clip(hill);B(c,null,[XL,350,420-XL,70],30,'rgba(214,214,160,.07)',311,.25,50,5);B(c,null,[XL,370,420-XL,60],24,'rgba(20,34,28,.2)',313,.2,46,6);c.restore();
  c.strokeStyle=RIM(.16);c.lineWidth=1.2;c.stroke(hill);
  HOUSES.forEach(([x,y,w],i)=>{const h=w*.5,rh=w*.5,d=w*.55;
    poly(c,[[x-w/2,y],[x-w/2,y-h],[x,y-h-rh],[x+w/2,y-h],[x+w/2,y]],'#2c3d34');                               /* pignon (face) */
    poly(c,[[x+w/2,y],[x+w/2,y-h],[x+w/2+d,y-h-2],[x+w/2+d,y-2]],'#3a4c3f');                                   /* long pan (flanc) */
    poly(c,[[x,y-h-rh],[x+w/2,y-h],[x+w/2+d,y-h-2],[x+d,y-h-rh-2]],'#7f8a68');                                 /* toit côté lune */
    poly(c,[[x-w/2-1.5,y-h+1],[x,y-h-rh],[x+1.6,y-h-rh+1.4],[x-w/2,y-h+2.6]],'#1e2c25');                       /* rive du toit, côté ombre */
    c.fillStyle='#22312a';c.fillRect(x+d*.6,y-h-rh-6,3,6);c.fillStyle='#7f8a68';c.fillRect(x+d*.6+2,y-h-rh-6,1,5);
    c.fillStyle='rgba(8,14,10,.5)';c.fillRect(x-w/2-3,y-1,w+d+5,2)});
}
/* ---------- deux rangs de troncs : le rang lointain pâle et fin, le rang moyen sombre, pied évasé ; rien devant la lune ni la tour ---------- */
function trunks(c,list,col,rimA,seed,bark){const r=rn(seed);
  list.forEach(([x,w,base,lean])=>{const A=[],Bq=[],N=9;for(let i=0;i<=N;i++){const u=i/N,y=-12+u*(base+12),wob=Math.sin(u*5+x)*w*.12,ww=w*(.72+.28*u)+(u>.86?(u-.86)/.14*w*.55:0),cx=x+lean*(1-u)*60+wob;A.push([cx-ww/2,y]);Bq.push([cx+ww/2,y])}
    const p=pth(A.concat(Bq.slice().reverse()));c.fillStyle=col;c.fill(p);
    if(bark){c.save();c.clip(p);B(c,null,[x-w-40,0,w*2+80,base],Math.round(w*4),'rgba(40,58,46,.5)',seed+x,-1.57,34,2.4);B(c,null,[x-w-40,0,w*2+80,base],Math.round(w*2.4),'rgba(0,0,0,.4)',seed+x+1,-1.57,30,2.4);
      const lit=x<MOON[0]?Bq:A;c.strokeStyle='rgba(150,165,115,.09)';c.lineWidth=w*.5;c.beginPath();lit.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();c.restore()}
    const e=x<MOON[0]?Bq:A;c.strokeStyle=RIM(rimA);c.lineWidth=bark?1.5:1;c.beginPath();e.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();
    if(bark&&r()<.8){const y=120+r()*200,s=x<MOON[0]?-1:1,l=18+r()*26;line(c,[[x,y],[x+s*l*.6,y-l*.3],[x+s*l,y-l*.75]],col,w*.3);line(c,[[x+s*l*.6,y-l*.3],[x+s*l*.75,y-l*.8]],col,w*.16)}})}
const ROW_A=wing([[84,8,426,-.03],[122,5,423,.05],[226,6,424,-.02],[346,5,424,-.01],[556,7,425,.02],[594,4,423,-.04],[856,6,426,.02]],[[-22,6,425,.03],[-70,7,424,-.02],[-128,5,426,.04],[1004,7,425,-.03],[1058,5,423,.02],[1110,6,426,-.01]]);
const ROW_B=wing([[150,17,438,.04],[340,13,437,.02],[574,16,438,-.03],[838,14,438,.03]],[[-52,16,438,.03],[-138,14,437,-.02],[1030,15,438,-.03],[1112,13,437,.02]]);
function paintWoodA(c){const p=forest(c,404,15,13,PAL.ridge[2],{st:30,pine:.28});c.save();c.beginPath();c.rect(470,0,W-470+AX,GY);c.clip();c.strokeStyle=RIM(.14);c.lineWidth=1.2;c.stroke(p);c.restore();
  trunks(c,ROW_A,'#3d5446',.1,201,false)}
function paintWoodB(c){trunks(c,ROW_B,'#17241d',.2,231,true);
  /* lisière : buissons et fougères au bord du parvis, pointes éclairées côté lune */
  const r=rn(241),p=new Path2D();p.moveTo(XL-10,446);let x=XL-10;p.lineTo(x,430);while(x<XR+10){const st=14+r()*26,h=5+r()*13;p.quadraticCurveTo(x+st*.2,430-h*1.1,x+st*.5,430-h);p.quadraticCurveTo(x+st*.8,430-h*1.2,x+st,430-r()*3);x+=st}p.lineTo(XR+10,446);p.closePath();
  c.fillStyle='#111c15';c.fill(p);c.save();c.clip(p);B(c,null,[XL,410,XW,30],160,'rgba(44,66,48,.5)',243,-1.2,9,2);c.restore();
  c.save();c.beginPath();c.rect(500,0,W-500+AX,H);c.clip();c.strokeStyle=RIM(.2);c.lineWidth=1;c.stroke(p);c.restore()}

/* ---------- la tour des Racines : même silhouette, fût à pans (pan d'ombre, face, pan de lune), assises pierre à pierre, socle, niche, baie de la cloche ---------- */
function paintTower(c){const r=rn(31),hb=84,ht=57,yT=TB-315,yC=TB-336,hc=65;
  const hw=y=>ht+(hb-ht)*(y-yT)/(TB-yT),fx=(f,y)=>TX+f*hw(y);
  const F=[[-1,-.4,'#0a130f',0],[-.4,.4,'#17261e',1],[.4,1,'#31453a',2]];
  /* ombre de la tour dans la brume, à sa gauche (elle a une épaisseur) */
  F.forEach(([a,b,col,fi])=>{const p=pth([[fx(a,TB),TB],[fx(a,yT),yT],[fx(b,yT),yT],[fx(b,TB),TB]]);c.fillStyle=col;c.fill(p);c.save();c.clip(p);
    let y=TB;while(y>yT){const h=12+r()*5,y1=y-h,ws=(fi===1?24:15)*(.85+.3*(y-yT)/315);let x=fx(a,y)-r()*ws;
      while(x<fx(b,y)+2){const w=ws*(.7+r()*.7),q=r();if(q<.26){c.fillStyle='rgba(196,210,160,'+(.015+r()*.035+fi*.01)+')';c.fillRect(x+1,y1+1,w-1,h-1)}else if(q<.5){c.fillStyle='rgba(0,6,3,'+(.05+r()*.1)+')';c.fillRect(x+1,y1+1,w-1,h-1)}
        c.fillStyle='rgba(3,8,5,.4)';c.fillRect(x,y1,1,h);if(fi){c.fillStyle=RIM(fi===2?.1:.045);c.fillRect(x+1.5,y1+1,w-3,.8)}x+=w}
      c.fillStyle='rgba(3,8,5,.6)';c.fillRect(TX-100,y1-.6,200,1.2);y=y1}
    B(c,null,[TX-90,yT,180,320],fi===1?44:22,'rgba(64,86,68,.3)',33+fi,-1.5,20,3.5);B(c,null,[TX-90,yT,180,320],20,'rgba(4,10,7,.35)',36+fi,-1.5,18,4);
    if(fi===2){c.fillStyle=lin(c,fx(.4,300),0,fx(1,300),0,[[0,'rgba(214,214,160,0)'],[1,'rgba(214,214,160,.12)']]);c.fillRect(TX,yT,120,320)}
    c.restore()});
  line(c,[[fx(.4,TB),TB],[fx(.4,yT),yT]],RIM(.24),1.2);line(c,[[fx(-.4,TB),TB],[fx(-.4,yT),yT]],'rgba(2,6,4,.6)',1.2);line(c,[[fx(1,TB),TB],[fx(1,yT),yT]],RIM(.42),2);
  /* collerette à trois pans, modillons, dessus moussu */
  c.fillStyle='rgba(2,6,4,.5)';c.fillRect(TX-ht,yT,ht*2,5);
  [[-1,-.4,'#0f1a14'],[-.4,.4,'#1e2f25'],[.4,1,'#3b5041']].forEach(([a,b,col])=>poly(c,[[TX+a*hc,yT],[TX+a*hc,yC],[TX+b*hc,yC],[TX+b*hc,yT]],col));
  for(let i=0;i<11;i++){const x=TX-hc+6+i*(hc*2-12)/10;c.fillStyle='#0a130e';c.fillRect(x-2.5,yT,5,6);c.fillStyle=RIM(x>TX?.22:.08);c.fillRect(x+1.5,yT,1,6)}
  c.fillStyle='rgba(3,8,5,.55)';c.fillRect(TX-hc,yC+10,hc*2,1.2);line(c,[[TX-hc*.4,yC],[TX+hc,yC]],RIM(.34),1.6);line(c,[[TX+hc,yC],[TX+hc,yT]],RIM(.42),1.8);line(c,[[TX+hc*.4,yC],[TX+hc*.4,yT]],RIM(.18),1);
  /* baie de la cloche : claveaux, embrasure gauche éclairée par la lune, appui */
  const a0=TP(TX-11,-128),a1=TP(TX-11,-150),a2=TP(TX,-166),a3=TP(TX+11,-150),a4=TP(TX+11,-128),ar=new Path2D();ar.moveTo(...a0);ar.lineTo(...a1);ar.quadraticCurveTo(...a2,...a3);ar.lineTo(...a4);ar.closePath();
  c.save();c.strokeStyle='rgba(196,210,160,.09)';c.lineWidth=9;c.stroke(ar);c.strokeStyle='rgba(3,8,5,.5)';c.lineWidth=1;for(let i=0;i<9;i++){const an=Math.PI+i/8*Math.PI,cx=TX,cy=a1[1]+4,r0=24,r1=33;c.beginPath();c.moveTo(cx+Math.cos(an)*r0,cy+Math.sin(an)*r0*.8);c.lineTo(cx+Math.cos(an)*r1,cy+Math.sin(an)*r1*.8);c.stroke()}c.restore();
  c.fillStyle='#060d0a';c.fill(ar);c.save();c.clip(ar);c.fillStyle='#22332a';c.fillRect(a0[0],a1[1]-20,5,80);c.strokeStyle='#22332a';c.lineWidth=7;c.beginPath();c.moveTo(a1[0],a1[1]);c.quadraticCurveTo(a2[0],a2[1],TX,(a1[1]+a2[1])/2-1);c.stroke();c.fillStyle='#0d1712';c.fillRect(a0[0]+5,a1[1]-20,1.2,80);c.restore();
  c.fillStyle='#34483a';c.fillRect(a0[0]-4,a0[1]-1,a4[0]-a0[0]+8,3.5);c.fillStyle='rgba(2,6,4,.5)';c.fillRect(a0[0]-4,a0[1]+2.5,a4[0]-a0[0]+8,3);line(c,[a3,a4],RIM(.3),1.5);
  /* meurtrières */
  [[TX-14,236],[TX+16,318]].forEach(([x,y])=>{c.fillStyle='#050b08';c.fillRect(x-2,y,5,18);c.fillStyle='#22332a';c.fillRect(x-2,y,1.5,18);c.fillStyle='rgba(196,210,160,.12)';c.fillRect(x-4,y+18,9,1.5)});
  /* socle à deux degrés (dessus visible : on le voit de haut) */
  [[98,422,TB+2],[110,427,TB+4]].forEach(([w,y0,y1])=>{[[-1,-.4,'#0c1611'],[-.4,.4,'#1b2b22'],[.4,1,'#354a3b']].forEach(([a,b,col])=>poly(c,[[TX+a*w,y1],[TX+a*w,y0],[TX+b*w,y0],[TX+b*w,y1]],col));
    poly(c,[[TX-w,y0],[TX-w+6,y0-2.5],[TX+w-6,y0-2.5],[TX+w,y0]],'#4a5c46');line(c,[[TX-w+6,y0-2.5],[TX+w-6,y0-2.5]],RIM(.3),1)});
  /* niche du pied (elle faiblit en vert, en direct) : embrasure et claveaux */
  const ni=nichePath();c.save();c.strokeStyle='rgba(196,210,160,.08)';c.lineWidth=8;c.stroke(ni);c.restore();c.fillStyle='#070f0b';c.fill(ni);c.save();c.clip(ni);c.fillStyle='#1c2c22';c.fillRect(TX-19,250,5,190);c.restore();
  /* mousse sur la collerette et les assises (aplats) */
  for(let i=0;i<8;i++){const px=TX-hc+6+r()*(hc*2-12),py=yC,w=6+r()*9;poly(c,[[px-w,py],[px-w*.5,py-3],[px+w*.5,py-2.5],[px+w,py],[px+w*.2,py+4+r()*7],[px-w*.4,py+3]],i%2?'#2c4126':'#3a522f')}
  for(let i=0;i<12;i++){const y=TB-30-r()*230,h2=hw(y),px=TX-h2+6+r()*(h2*2-12),w=6+r()*10;poly(c,[[px-w,y+1],[px-w*.6,y-2.5],[px-w*.1,y-1.5],[px+w*.4,y-3],[px+w,y+1],[px+w*.3,y+4+r()*5],[px-w*.3,y+3+r()*3]],r()<.5?'#26381f':'#30462a')}
  /* racines qui montent le long du fût : corps sombre, dos éclairé côté lune, ombre sur la pierre */
  [[-104,92,28,34],[-66,56,16,12],[-36,36,10,5],[42,64,15,-9],[82,128,30,-44],[112,52,15,-24]].forEach(([dx,h,w0,dr],i)=>{const x0=TX+dx,N=12,A=[],Bq=[];for(let q=0;q<=N;q++){const u=q/N,x=x0+dr*(1-Math.pow(1-u,2.4))+Math.sin(u*6+i*1.7)*4*u,y=TB+8-u*h,w=w0*Math.pow(1-u,1.3)+1.5;A.push([x-w/2,y]);Bq.push([x+w/2,y])}
    poly(c,A.map(q=>[q[0]-3,q[1]+1]).concat(Bq.slice().reverse()),'rgba(0,0,0,.35)');poly(c,A.concat(Bq.slice().reverse()),'#0b150f');
    line(c,Bq.map(q=>[q[0]-2.4,q[1]]),'rgba(60,84,60,.5)',2);line(c,Bq,RIM(.24),1)})}
const nichePath=()=>{const p=new Path2D(),TK=2.1;p.moveTo(TX-9*TK,TB+4);p.lineTo(TX-9*TK,TB-58*TK);p.quadraticCurveTo(TX,TB-74*TK,TX+9*TK,TB-58*TK);p.lineTo(TX+9*TK,TB+4);p.closePath();return p};

/* ---------- arbres du plan moyen et du premier plan : fût arrondi (bande de lumière qui tourne, liseré), écorce, nœuds, contreforts ---------- */
function paintTrees(c,noBr){
  const trunk=(pts,col,seed,edge,wrap,rimA)=>{const p=pth(pts);c.fillStyle=col;c.fill(p);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;pts.forEach(q=>{x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});
    c.save();c.clip(p);B(c,null,[x0,y0,x1-x0,y1-y0],Math.round((x1-x0)*(y1-y0)/230),'rgba(36,52,40,.5)',seed,-1.57,38,3.2);B(c,null,[x0,y0,x1-x0,y1-y0],Math.round((x1-x0)*(y1-y0)/420),'rgba(0,0,0,.45)',seed+1,-1.57,44,3);
    c.lineJoin='round';[[wrap*2,.05],[wrap,.07],[wrap*.4,.08]].forEach(([w,a])=>{c.strokeStyle='rgba(150,165,115,'+a+')';c.lineWidth=w;c.beginPath();edge.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()});c.restore();
    line(c,edge,RIM(rimA),rimA>.25?2.2:1.6)};
  const knot=(x,y,rx,ry)=>{c.fillStyle='rgba(0,0,0,.5)';c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fill();c.strokeStyle=RIM(.14);c.lineWidth=1;c.beginPath();c.ellipse(x,y,rx+1.5,ry+1.5,0,Math.PI*1.1,Math.PI*1.9);c.stroke()};
  const br=(pts,w0,w1,col)=>{const N=pts.length,A=[],Bq=[];for(let i=0;i<N;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(N-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*i/(N-1))/2;A.push([pts[i][0]-dy/l*w,pts[i][1]+dx/l*w]);Bq.push([pts[i][0]+dy/l*w,pts[i][1]-dx/l*w])}
    poly(c,A.concat(Bq.reverse()),col||'#0a110d');line(c,A,RIM(.22),1.1)};
  /* tronc moyen, entre le Veilleur et la tour : pied évasé posé sur le parvis, branche du hibou */
  br([[266,190],[232,176],[204,172],[178,160]],9,2,'#1b2a22');br([[232,176],[222,160],[218,146]],3.5,1,'#1b2a22');
  trunk([[262,-10],[284,-10],[288,200],[291,380],[296,418],[318,444],[240,444],[254,418],[259,380],[260,200]],'#1b2a22',51,[[284,-10],[288,200],[291,380],[296,418],[318,444]],13,.24);
  knot(272,250,5,8);knot(280,352,4,6);
  /* grand arbre creux à droite, à contre-jour : la lumière tourne sur son flanc gauche ; contreforts */
  trunk([[836,462],[858,446],[872,424],[884,380],[892,250],[880,120],[892,-10],[990,-10],[990,470]],'#0a110d',61,[[836,462],[858,446],[872,424],[884,380],[892,250],[880,120],[892,-10]],20,.32);
  knot(930,210,7,11);knot(952,120,5,8);
  c.fillStyle='#040906';c.beginPath();c.moveTo(888,GY+8);c.quadraticCurveTo(892,372,914,360);c.quadraticCurveTo(936,372,940,GY+8);c.closePath();c.fill();
  c.strokeStyle='rgba(255,186,98,.16)';c.lineWidth=2;c.beginPath();c.moveTo(939,GY+6);c.quadraticCurveTo(935,374,915,362);c.stroke();
  c.strokeStyle='rgba(30,44,34,.8)';c.lineWidth=2;[[878,300,24],[874,330,30],[902,348,22]].forEach(([x,y,rr])=>{c.beginPath();c.arc(x+30,y+60,rr+50,Math.PI*1.08,Math.PI*1.42);c.stroke()});
  /* la branche maîtresse passe devant la lune (même tracé : BRANCH la reprend une fois cassée) */
  if(noBr){br([[892,150],[840,128],[790,104]],22,12.6)}
  else{br([[892,150],[840,128],[790,104],[742,92],[700,84],[664,70],[640,56]],22,3);br([[742,92],[726,112],[716,128]],5,1.2);br([[700,84],[684,66],[676,50]],4,1)}
  br([[790,104],[772,80],[760,58],[752,40]],7,1.5);br([[884,240],[846,232],[818,214]],10,2);
  /* avant-plan gauche : tronc presque noir, lierre, amadouviers pâles */
  trunk([[-30,-10],[54,-10],[48,180],[56,360],[70,470],[96,H+10],[-30,H+10]],'#060b08',71,[[54,-10],[48,180],[56,360],[70,470],[96,H+10]],10,.12);
  const r=rn(73);for(let i=0;i<46;i++){const y=30+r()*440,x=18+r()*34+(y>360?(y-360)*.12:0),s=3+r()*3.5,a=r()*TAU;c.fillStyle=r()<.5?'#122019':'#1a2c20';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*s*1.4-Math.sin(a)*s,y+Math.sin(a)*s*1.4+Math.cos(a)*s,x+Math.cos(a)*s*2.2,y+Math.sin(a)*s*2.2);c.quadraticCurveTo(x+Math.cos(a)*s*1.4+Math.sin(a)*s,y+Math.sin(a)*s*1.4-Math.cos(a)*s,x,y);c.fill();
    if(r()<.3){c.strokeStyle=RIM(.2);c.lineWidth=.8;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*s*2.2,y+Math.sin(a)*s*2.2);c.stroke()}}
  [[52,238,9],[55,300,12],[58,318,8],[64,412,11]].forEach(([x,y,w])=>{c.fillStyle='#0b120d';c.beginPath();c.ellipse(x,y+1.5,w,3.4,0,0,Math.PI);c.fill();c.fillStyle='#7e8a68';c.beginPath();c.ellipse(x,y,w,3,0,Math.PI,TAU);c.fill();c.fillStyle='#a9b08a';c.fillRect(x-w*.5,y-2.6,w*1.2,.9)})}

/* ---------- le parvis : dalles ruinées qui fuient vers la porte de la tour, herbe, racines en relief, bornes à trois faces, ombres portées ---------- */
const RTS=(()=>{const r0=rn(77),V=[];
  for(let i=0;i<4;i++){const pts=[];let x=870-r0()*30,y=GY+10+r0()*10;for(let k=0;k<9;k++){pts.push([x,y]);x-=14+r0()*22+Math.sin(k*1.3+i)*8;y+=2+r0()*(5+k*1.6);if(y>H-6)break}V.push({pts,vein:true,k:1})}
  V.push({pts:[[60,524],[104,514],[150,520],[204,511],[262,520],[318,516]],k:.9},{pts:[[392,434],[372,441],[344,446],[312,457],[276,462]],k:1.1},{pts:[[512,434],[530,441],[560,447],[598,451]],k:1.1},
    {pts:[[262,441],[230,449],[196,452],[150,462]],k:1},{pts:[[304,443],[330,452],[352,455]],k:.8});return V})();
const WALL=[[92,150,22,27,1,1],[172,312,29,25,1,1],[326,395,26,31,1,0],[507,728,31,26,0,1],[792,864,22,29,1,0]];   /* x0, x1, hauteur aux deux bouts, bout ruiné à gauche, à droite */
const BORNES=[[226,2.5],[676,2.5],[226,3.3],[676,3.3]];
const shadowTo=(x,y,len)=>{const dx=x-SOLM[0],dy=(y-HZ)*3.2,l=Math.hypot(dx,dy)||1;return[x+dx/l*len,y+dy/l*len*.3+len*.1]};
function paintGround(c,nb){const r=rn(17);
  c.fillStyle=lin(c,0,426,0,H,[[0,'#3a4a35'],[.14,'#2a3a2c'],[.55,'#18241a'],[1,'#0b120c']]);c.fillRect(XL,429,XW,H-429);
  /* herbe rase : plaques sombres */
  for(let i=0;i<26+Math.round(26*AX/480);i++){const x=XL+r()*XW,yy=GY+6+r()*(H-GY-8),u=pf(yy),w=(40+r()*70)*(.4+u),h=2+u*9,pts=[];for(let q=0;q<14;q++){const a=q/14*TAU,rr=.7+r()*.5;pts.push([x+Math.cos(a)*w*rr,yy+Math.sin(a)*h*rr])}poly(c,pts,r()<.5?'rgba(14,22,15,.5)':'rgba(46,62,40,.28)')}
  /* dalles : rangs de profondeur égale, joints décalés, chaque pierre a son ton, son arête de lune et son épaisseur */
  const sc=[hex('#46513c'),hex('#3c4734'),hex('#525d45'),hex('#343e2f')],farC=hex('#566650'),nearC=hex('#0c120c'),litC=hex('#8f9a70'),court=new Path2D();
  const rows=[];let z=.9;for(let i=0;i<18;i++){rows.push(z);z*=1.15}
  for(let i=rows.length-2;i>=0;i--){const y0=yz(rows[i+1]),y1=Math.min(H+6,yz(rows[i])),zm=(rows[i]+rows[i+1])/2;if(y0<GY-.5)continue;
    const p0=pf(y0),xa=VP[0]+(XL-30-VP[0])/p0,xb=VP[0]+(XR+30-VP[0])/p0;let xn=xa-r()*140;
    while(xn<xb){const inP0=xn>270&&xn<610,w=inP0?74+r()*52:56+r()*70,mid=xn+w/2,inPath=mid>284&&mid<618,n=Math.sin(mid*.0105+zm*2.1)+Math.sin(mid*.023-zm*3.7),
        pr=inPath?.94:(zm>1.2&&zm<3.7)?(n>1.05?.08:.8):zm<1.2?.55:(Math.abs(mid-451)<620?.42:.14);
      if(r()<pr){const g=4+r()*3,gy=(y1-y0)*.07,q=[[gx(xn+g,y0),y0+gy],[gx(xn+w-g,y0),y0+gy],[gx(xn+w-g,y1),y1-gy],[gx(xn+g,y1),y1-gy]],cx=(q[0][0]+q[2][0])/2,cy=(y0+y1)/2,pp=pf(cy);
        if(q[1][0]>XL-20&&q[0][0]<XR+20){const lit=clp(1-Math.hypot((cx-SOLM[0])/300,(cy-SOLM[1])/46),0,1),sh=inShadow(cx,cy)?.55:1;
          let col=mix(sc[r()*4|0],farC,Math.pow(1-pp,2)*.7);col=mix(col,nearC,pp*.36);col=mix(col,litC,lit*.5*sh);if(inPath)col=mix(col,litC,.12*sh);if(sh<1)col=mix(col,nearC,.3);
          const th=1+pp*3.4;poly(c,[[q[3][0],q[3][1]],[q[2][0],q[2][1]],[q[2][0]+(q[2][0]-VP[0])*.004*th,q[2][1]+th],[q[3][0]+(q[3][0]-VP[0])*.004*th,q[3][1]+th]],'rgba(3,6,4,.75)');
          /* coin ébréché */
          const k=r()*4|0,cut=r()<.4?3+pp*9:0,P=q.map(a=>a.slice());if(cut){const a=P[k],b=P[(k+1)%4],d=P[(k+3)%4],l1=Math.hypot(b[0]-a[0],b[1]-a[1])||1,l2=Math.hypot(d[0]-a[0],d[1]-a[1])||1;P.splice(k,1,[a[0]+(d[0]-a[0])/l2*Math.min(cut,l2*.5),a[1]+(d[1]-a[1])/l2*Math.min(cut,l2*.5)],[a[0]+(b[0]-a[0])/l1*cut,a[1]+(b[1]-a[1])/l1*cut])}
          poly(c,P,rgb(col));court.moveTo(P[0][0],P[0][1]);for(let j=1;j<P.length;j++)court.lineTo(P[j][0],P[j][1]);court.closePath();
          c.fillStyle=RIM((.1+.22*lit)*sh+.03);c.fillRect(q[0][0]+1+pp*2,q[0][1],q[1][0]-q[0][0]-2-pp*4,.7+pp*.9);
          if(r()<.22){const ax=q[0][0]+(q[1][0]-q[0][0])*(.2+r()*.6);line(c,[[ax,q[0][1]],[ax+(r()-.5)*10*pp-3,cy+(r()-.5)*2],[ax+(r()-.5)*22*pp,q[2][1]]],'rgba(3,7,4,.6)',.6+pp)}
          if(r()<.3){const mx=q[0][0]+(q[1][0]-q[0][0])*r(),my=r()<.5?q[0][1]+1:q[2][1]-1,mw=(8+r()*16)*(.3+pp),mh=(2+r()*3)*(.3+pp),pts=[];for(let j=0;j<10;j++){const a=j/10*TAU,rr=.7+r()*.5;pts.push([mx+Math.cos(a)*mw*rr,my+Math.sin(a)*mh*rr])}poly(c,pts,r()<.5?'rgba(61,86,48,.75)':'rgba(79,107,58,.6)')}}}
      xn+=w}}
  B(c,court,[XL,GY,XW,H-GY],240,'rgba(214,220,170,.05)',171,.05,16,2.2);B(c,court,[XL,GY,XW,H-GY],200,'rgba(4,9,6,.14)',173,.1,14,2.6);
  /* bordures du chemin : pierres levées d'un rien, dessus à la lune ; deux lignes qui fuient vers la porte */
  for(let i=rows.length-2;i>=0;i--){const y0=yz(rows[i+1]),y1=Math.min(H+6,yz(rows[i]));if(y0<GY-.5)continue;const pp=pf((y0+y1)/2),gy=(y1-y0)*.08;
    [[262,282],[620,640]].forEach(([a,b])=>{const q=[[gx(a,y0),y0+gy],[gx(b,y0),y0+gy],[gx(b,y1),y1-gy],[gx(a,y1),y1-gy]],up=1.2+pp*4.5,sh=inShadow((q[0][0]+q[2][0])/2,(y0+y1)/2)?.5:1,t=q.map(p=>[p[0],p[1]-up]);
      poly(c,q,'rgba(3,6,4,.8)');poly(c,[t[3],t[2],q[2],q[3]],rgb(mix(hex('#263325'),nearC,pp*.4)));poly(c,t,rgb(mix(mix(hex('#5d6b50'),farC,(1-pp)*.5),nearC,(1-sh)*.55)));line(c,[t[0],t[1]],RIM(.3*sh+.05),.8+pp*.5)})}
  /* ombres portées (la lune est derrière) : tour, tronc moyen ; elles viennent vers nous et vers la gauche */
  c.fillStyle='rgba(3,8,6,.24)';SHADOWS.forEach(s=>{c.beginPath();s.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()});
  /* herbe entre les dalles : touffes à l'échelle de la profondeur, pointes claires côté lune */
  for(let i=0;i<96+Math.round(96*AX/480);i++){const x=XL+r()*XW,yy=GY+4+Math.pow(r(),1.5)*(H-GY-6),u=pf(yy),n=4+(r()*5|0),hh=(2.5+u*13)*(.7+r()*.6),lit=Math.hypot(x-SOLM[0],(yy-SOLM[1])*3)<330&&!inShadow(x,yy);
    c.lineCap='round';for(let q=0;q<n;q++){const bx=x+(q-n/2)*(.8+u*2.6),a=-1.57+(q-n/2)*.18+(r()-.5)*.3,l=hh*(.6+r()*.5);c.strokeStyle=q%3?PAL.moss[0]:'#22331d';c.lineWidth=.7+u*1.6;c.beginPath();c.moveTo(bx,yy);c.quadraticCurveTo(bx+Math.cos(a)*l*.5,yy+Math.sin(a)*l*.6,bx+Math.cos(a)*l,yy+Math.sin(a)*l);c.stroke();
      if(lit&&q%2){c.strokeStyle=RIM(.35);c.lineWidth=.8;c.beginPath();c.moveTo(bx+Math.cos(a)*l*.7,yy+Math.sin(a)*l*.7);c.lineTo(bx+Math.cos(a)*l,yy+Math.sin(a)*l);c.stroke()}}}
  /* feuilles mortes */
  for(let i=0;i<70+Math.round(70*AX/480);i++){const x=XL+r()*XW,yy=GY+6+Math.pow(r(),1.3)*(H-GY-8),u=pf(yy);c.fillStyle=['rgba(120,112,62,.5)','rgba(86,96,58,.5)','rgba(150,128,70,.4)'][i%3];c.beginPath();c.ellipse(x,yy,(1.5+u*4),(.6+u*1.3),r()*3,0,TAU);c.fill()}
  /* mare : le ciel pâle s'y couche, berge sombre devant */
  const mp=new Path2D();mp.moveTo(92,506);mp.bezierCurveTo(110,497,170,496,214,501);mp.bezierCurveTo(232,505,214,513,176,514);mp.bezierCurveTo(140,516,98,514,92,506);mp.closePath();
  c.fillStyle='#04090a';c.save();c.translate(0,2.5);c.fill(mp);c.restore();c.fillStyle=lin(c,0,496,0,516,[[0,'#5b7a68'],[1,'#2a4540']]);c.fill(mp);c.save();c.clip(mp);c.fillStyle='rgba(5,10,8,.55)';c.fillRect(120,494,14,24);c.fillRect(190,494,8,24);c.restore();c.strokeStyle=RIM(.25);c.lineWidth=1;c.beginPath();c.moveTo(104,500.5);c.bezierCurveTo(130,497,170,496.5,206,500.5);c.stroke();
  /* racines : ombre de contact, corps, dos éclairé, arête de lune */
  RTS.forEach(R=>{const P=R.pts;c.lineCap='round';c.lineJoin='round';const ws=P.map(p=>(3+pf(p[1])*11)*R.k);
    for(let j=0;j<P.length-1;j++){const w=(ws[j]+ws[j+1])/2;line(c,[[P[j][0]-2,P[j][1]+w*.45+1.5],[P[j+1][0]-2,P[j+1][1]+w*.45+1.5]],'rgba(0,0,0,.38)',w)}
    for(let j=0;j<P.length-1;j++){const w=(ws[j]+ws[j+1])/2;line(c,[P[j],P[j+1]],'#0b130d',w)}
    for(let j=0;j<P.length-1;j++){const w=(ws[j]+ws[j+1])/2;line(c,[[P[j][0],P[j][1]-w*.2],[P[j+1][0],P[j+1][1]-w*.2]],'rgba(40,58,42,.9)',w*.36)}
    line(c,P.map((p,j)=>[p[0],p[1]-ws[j]*.42]),RIM(.22),1.1)});
  /* contreforts du grand arbre et du tronc de gauche, au premier plan */
  [[[990,468],[936,474],[892,492],[862,520],[850,546],[990,546]],[[836,462],[812,468],[790,476],[826,474],[858,470]]].forEach((pts,i)=>{poly(c,pts.map(p=>[p[0]-3,p[1]+3]),'rgba(0,0,0,.4)');poly(c,pts,'#070c09');line(c,pts.slice(0,i?3:5),RIM(.26),1.6)});
  poly(c,[[60,500],[98,506],[128,522],[150,546],[40,546]],'#050906');line(c,[[60,500],[98,506],[128,522],[150,546]],RIM(.12),1.4);
  /* muret de l'enclos de la tour : ruiné, moussu, ouvert sur le chemin ; dessus à la lune, assises pierre à pierre, ombre vers nous */
  {const WY=444.5,rw=rn(57),stone=[hex('#33402f'),hex('#2a3628'),hex('#3d4a39'),hex('#232e22')];
    c.fillStyle='rgba(3,8,6,.3)';WALL.forEach(([x0,x1])=>c.fillRect(x0-4,WY-1,x1-x0+4,6));
    WALL.forEach(([x0,x1,h0,h1,e0,e1],si)=>{let x=x0;while(x<x1-1){const w=Math.min(x1-x,9+rw()*9),u=(x-x0)/(x1-x0),hh=(h0+(h1-h0)*u)*(1-(e0?Math.max(0,1-(x-x0)/22)*.7:0)-(e1?Math.max(0,1-(x1-x-w)/22)*.7:0))+(rw()-.5)*3,n=Math.max(1,Math.round(hh/6.5)),lit=x>470?1:.6;
        for(let k=0;k<n;k++){const y1=WY-k*hh/n,y0=WY-(k+1)*hh/n,off=k%2?w*.5:0;c.fillStyle=rgb(mix(stone[rw()*4|0],hex('#0c120c'),inShadow(x,WY+3)?.3:0));c.fillRect(x-off*0,y0,w,y1-y0);c.fillStyle='rgba(3,7,4,.55)';c.fillRect(x,y0,w,.8);c.fillRect(x+(k%2?w*.5:0),y0,.8,y1-y0)}
        c.fillStyle=lit<1?'#5d6c52':'#808d6a';c.fillRect(x,WY-hh-3.2,w,3.4);c.fillStyle=RIM(.45*lit);c.fillRect(x,WY-hh-3.2,w,.9);c.fillStyle='rgba(3,7,4,.5)';c.fillRect(x,WY-hh-3.2,.7,3.4);
        if(rw()<.3){c.fillStyle=rw()<.5?'#3d5630':'#2c4126';c.beginPath();c.ellipse(x+w/2,WY-hh-1,w*.6,2.4,0,0,TAU);c.fill();c.fillRect(x+w*.3,WY-hh,2,3+rw()*5)}
        x+=w}
      B(c,null,[x0,WY-Math.max(h0,h1),x1-x0,Math.max(h0,h1)],Math.round((x1-x0)/5),'rgba(4,9,6,.3)',570+si,-1.3,8,2)});
    /* éboulis au pied des brèches */
    [[166,448],[176,452],[318,449],[742,450],[760,447],[778,452],[730,455]].forEach(([x,y],i)=>{const w=5+rw()*6;poly(c,[[x-w,y],[x-w*.6,y-w*.7],[x+w*.5,y-w*.8],[x+w,y]],i%2?'#2f3b2c':'#3a4735');poly(c,[[x-w*.6,y-w*.7],[x+w*.5,y-w*.8],[x+w*.3,y-w*.55],[x-w*.4,y-w*.5]],'#66755a')});
    /* piliers de la porte : trois faces, chaperon */
    [[404,1],[498,-1]].forEach(([x,sd])=>{const w=19,h=56,fw=8*sd;poly(c,[[x-w/2-3,WY+1],[x+w/2+3,WY+1],[x+w/2-20,WY+16],[x-w/2-36,WY+16]],'rgba(3,8,6,.3)');
      poly(c,[[x+sd*w/2,WY],[x+sd*w/2+fw,WY-2],[x+sd*w/2+fw,WY-h+1],[x+sd*w/2,WY-h]],sd>0?'#44553f':'#101912');poly(c,[[x-w/2,WY],[x+w/2,WY],[x+w/2,WY-h],[x-w/2,WY-h]],'#283526');
      for(let k=1;k<8;k++){c.fillStyle='rgba(3,7,4,.5)';c.fillRect(x-w/2,WY-k*7,w,.8);c.fillRect(x-w/2+(k%2?6:12),WY-k*7,.8,7)}
      poly(c,[[x-w/2-2.5,WY-h],[x+w/2+2.5+Math.max(0,fw),WY-h],[x+w/2+2.5+Math.max(0,fw),WY-h-5],[x-w/2-2.5+Math.min(0,fw),WY-h-5]],'#3a4936');c.fillStyle=RIM(.4);c.fillRect(x-w/2-2.5+Math.min(0,fw),WY-h-5,w+5+Math.abs(fw),1);
      line(c,[[x+w/2,WY],[x+w/2,WY-h]],RIM(sd>0?.3:.12),1);c.fillStyle='#3d5630';c.beginPath();c.ellipse(x-2,WY-h-5,7,2.2,0,Math.PI,TAU);c.fill()})}
  /* bornes du chemin : trois faces, pied dans l'herbe, ombre portée vers nous ; plus petites vers la tour */
  BORNES.slice().reverse().forEach(([xn,zz],i)=>{const y=yz(zz),x=gx(xn,y),s=1/zz,h=(xn<400?112:102)*s*(1+((i*7)%3)*.08),w=44*s,left=x<VP[0],fw=w*.42*(left?1:-1),up=fw*.0+Math.abs(fw)*.22;
    const t0=shadowTo(x-w/2,y,h*1.5),t1=shadowTo(x+w/2,y,h*1.5);poly(c,[[x-w/2,y],[x+w/2,y],t1,t0],'rgba(3,8,6,.34)');
    const fb=left?x+w/2:x-w/2,top=y-h,lean=(i%3-1)*w*.06;
    poly(c,[[fb,y],[fb+fw,y-up],[fb+fw+lean,top-up*.4+2],[fb+lean,top]],left?'#3b4a37':'#121b14');                      /* flanc tourné vers le point de fuite */
    poly(c,[[x-w/2,y],[x+w/2,y],[x+w/2+lean,top],[x-w/2+lean+w*.12,top-2*s]],'#263325');                              /* face */
    poly(c,[[x-w/2+lean+w*.12,top-2*s],[x+w/2+lean,top],[fb+fw+lean,top-up*.4+2],[x-w/2+lean+w*.12+fw,top-up*.4-2*s]],'#66755a');  /* dessus, à la lune */
    c.save();c.beginPath();c.rect(x-w/2-2,top-4,w+4,h+4);c.clip();B(c,null,[x-w/2,top,w,h],Math.round(10*s*3),'rgba(4,9,6,.4)',400+i,-1.4,14*s*2,2);B(c,null,[x-w/2,top,w,h*.5],Math.round(8*s*3),'rgba(61,86,48,.7)',420+i,.2,10*s*2,2.4);c.restore();
    line(c,[[x-w/2+lean+w*.12,top-2*s],[x+w/2+lean,top]],RIM(.4),1);
    poly(c,[[x-w/2-3*s*3,y+1],[x-w/2,y-4*s*3],[x,y-2*s*3],[x+w/2,y-5*s*3],[x+w/2+4*s*3,y+1.5]],'#1a281b')});
  /* lisière du bas : fougères et herbe hautes, presque noires (jamais devant les combattants : coins seulement) */
  fern(c,24+XL,548,62,-1.25,81);fern(c,54+XL,548,50,-.95,82);fern(c,4+XL,548,70,-1.5,83);fern(c,930+AX,548,56,-1.9,84);fern(c,952+AX,548,66,-1.6,85);fern(c,906+AX,548,40,-2.15,86);   /* coins de l'écran (ailes comprises) */
  if(!nb)DX.paintOffer(c)}
function fern(c,x,y,len,ang,seed){const r=rn(seed),N=12,P=[];for(let i=0;i<=N;i++){const u=i/N,a=ang+u*u*(ang<-1.57?-.9:.9);P.push([x+Math.cos(ang)*len*u+Math.cos(a)*len*.12*u,y+Math.sin(ang)*len*u+u*u*len*.3])}
  line(c,P,'#050a07',2);for(let i=2;i<N;i++){const u=i/N,l=len*.26*(1-u*.7),p=P[i],d=Math.atan2(P[i+1][1]-P[i-1][1],P[i+1][0]-P[i-1][0]);for(const s of[-1,1]){const a=d+s*1.1;poly(c,[[p[0],p[1]],[p[0]+Math.cos(a)*l-Math.cos(d)*2,p[1]+Math.sin(a)*l-Math.sin(d)*2],[p[0]+Math.cos(a)*l*.9+Math.cos(d)*3,p[1]+Math.sin(a)*l*.9+Math.sin(d)*3]],i%2?'#07100a':'#0a150d')}}
  line(c,P.slice(4),RIM(.12),.8)}
/* ombres portées fixes : la tour (large) et le tronc moyen ; un point y est-il ? (les dalles y sont plus sombres) */
const SHADOWS=[[[367,431],[535,431],[150,H+4],[-260,H+4],[-10,452]],[[240,444],[318,444],[60,H+4],[-140,H+4]]];
function inShadow(x,y){for(const s of SHADOWS){let ins=false;for(let i=0,j=s.length-1;i<s.length;j=i++){const a=s[i],b=s[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])ins=!ins}if(ins)return true}return false}

/* ---------- phase III : la souche a soulevé le parvis ; dalles dressées à trois faces, terre retournée, fissures ---------- */
const HV={c:[700,478],rx:176,ry:30};
const CRACKS=(()=>{const r=rn(131),V=[];for(let i=0;i<9;i++){const a=Math.PI+.25+i/8*(Math.PI-.5)+(r()-.5)*.2,P=[];let rr=.72;for(let k=0;k<6;k++){P.push([HV.c[0]+Math.cos(a+Math.sin(k*1.7+i)*.09)*HV.rx*rr,HV.c[1]+Math.sin(a)*HV.ry*rr*(1+rr*.25)]);rr+=.2+r()*.16}V.push(P)}
  [[.16,1],[.45,1.25],[2.7,1.2],[2.98,1]].forEach(([a,k0])=>{const P=[];let rr=.8;for(let k=0;k<5;k++){P.push([HV.c[0]+Math.cos(a)*HV.rx*rr,HV.c[1]+Math.sin(a)*HV.ry*rr*1.5*k0]);rr+=.2+r()*.1}V.push(P)});return V})();
function paintHeave(c){const r=rn(133);
  CRACKS.forEach(P=>{line(c,P,'rgba(2,5,3,.8)',2.4);line(c,P.map(p=>[p[0],p[1]-1.2]),RIM(.14),.8)});
  for(let i=0;i<11;i++){const a=Math.PI*1.02+i/10*Math.PI*.96,bx=HV.c[0]+Math.cos(a)*HV.rx*(.92+r()*.14),by=HV.c[1]+Math.sin(a)*HV.ry*(.9+r()*.3),s=.5+pf(by)*1.5,w=(30+r()*22)*s,h=(12+r()*18)*s,out=Math.cos(a),dp=6*s;
    /* terre retournée au pied */
    for(let k=0;k<5;k++){c.fillStyle=k%2?'#0a100b':'#131b12';c.beginPath();c.ellipse(bx+(r()-.5)*w*1.3,by+2+r()*3,3*s+r()*4*s,1.6*s+r()*1.5,0,0,TAU);c.fill()}
    const x0=bx-w/2,x1=bx+w/2,tip=out*h*.55,lit=bx>HV.c[0];
    poly(c,[[x0,by],[x1,by],[x1+tip,by-h],[x0+tip,by-h*.86]],lit?'#1b271c':'#263325');                                  /* dessous de la dalle, tourné vers nous */
    poly(c,[[x0+tip,by-h*.86],[x1+tip,by-h],[x1+tip+dp*out*.4,by-h-dp*.7],[x0+tip+dp*out*.4,by-h*.86-dp*.7]],'#6d7b5e');   /* chant, à la lune */
    poly(c,out>0?[[x1,by],[x1+tip,by-h],[x1+tip+dp*.5,by-h-dp*.7],[x1+dp*.5,by-dp*.3]]:[[x0,by],[x0+tip,by-h*.86],[x0+tip-dp*.5,by-h*.86-dp*.7],[x0-dp*.5,by-dp*.3]],out>0?'#3d4c39':'#0e1610');
    line(c,[[x0+tip+dp*out*.4,by-h*.86-dp*.7],[x1+tip+dp*out*.4,by-h-dp*.7]],RIM(.4),1);
    c.save();c.beginPath();c.rect(x0-20,by-h-10,w+40,h+10);c.clip();B(c,null,[x0,by-h,w,h],8,'rgba(4,9,6,.45)',500+i,-1.2,10*s,2);c.restore()}}

/* ---------- sprites recopiés (jamais redessinés) ---------- */
function nuage(col,hi,lo,seed){return LB.cacheLayer(320,96,q=>{const r=rn(seed),sh=new Path2D();
  for(let i=0;i<7;i++){const x=50+r()*220,y=34+i*5+r()*4,rx=50+r()*70,ry=3+r()*5;sh.moveTo(x+rx,y);sh.ellipse(x,y,rx,ry,0,0,TAU)}
  q.save();q.fillStyle=col;q.fill(sh);q.clip(sh);B(q,null,[0,26,320,20],22,hi,3+seed,.02,50,2);B(q,null,[0,50,320,22],18,lo,4+seed,.02,56,3);q.restore();
  q.globalCompositeOperation='destination-out';q.fillStyle=lin(q,0,0,320,0,[[0,'rgba(0,0,0,1)'],[.18,'rgba(0,0,0,0)'],[.82,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,0,320,96)},{k:1})}
const puff=rgbs=>LB.cacheLayer(64,32,c=>{const g=c.createRadialGradient(32,16,0,32,16,32);g.addColorStop(0,'rgba('+rgbs+',1)');g.addColorStop(1,'rgba('+rgbs+',0)');c.translate(32,16);c.scale(1,.5);c.translate(-32,-16);c.fillStyle=g;c.fillRect(0,-16,64,64)},{k:1});
/* variantes construites à la demande (sans la tour : menu et scènes ; branche cassée et sol soulevé : combat), libérées hors de leurs écrans (LB.mem) */
const VAR=(k,set,make)=>{LB.mem.use(set);return L[k]||(L[k]=make())};
const dropVar=ks=>()=>{if(L)for(const k of ks){LB.mem.zero(L[k]);L[k]=null}};
LB.mem.set('c3-nb',{uses:['menu','intro','outro'],free:dropVar(['midNB','groundNB'])});
LB.mem.set('c3-br',{uses:[],free:dropVar(['midBr','heave'])});
const F2=448,G0=380,gLay=f=>LB.ailes.layer(W,H-G0,cc=>{cc.translate(0,-G0);f(cc)},{k:DEC_T.k});   /* calques du sol : à partir de G0 (piliers et muret dépassent la ligne de sol) */
function build(){const k=DEC_T.k;L={
  sky:LB.ailes.layer(W,H,cc=>{paintSky(cc);paintFar(cc)},{k}),wood:LB.ailes.layer(W,F2,cc=>{paintWoodA(cc);paintWoodB(cc)},{k}),
  can:[0,1].map(n=>LB.ailes.layer(W+40,230,c=>{c.translate(20,0);DX.paintCanopy(c,n)},{k})),
  nu:[nuage('#1d3536','rgba(190,200,160,.3)','rgba(4,12,12,.4)',7),nuage('#234040','rgba(190,200,160,.26)','rgba(4,12,12,.4)',12)],
  mid:LB.ailes.layer(W,H,cc=>{paintTower(cc);paintTrees(cc)},{k}),ground:gLay(cc=>paintGround(cc)),mist:puff('178,198,164'),warm:DEC.warm()}}
const MIST=DV_T.mist.map(([y,h,a],b)=>Array.from({length:9},(_,i)=>{const r=rn(100+b*4+i*7);return{x:r()*1200,y:y+(r()-.5)*h,w:120+r()*200,h:h*.6,a}}));
const mist=(c,t,b,k)=>{const sp=DV_T.mist[b][3],off=((t*sp)%1+1)%1,o2=b%2?1-off:off;const S=1200+2*AX;MIST[b].forEach(m=>{const x=((m.x+o2*S)%S)-120-AX,w=m.w*2,h=m.h*2;c.globalAlpha=Math.min(1,m.a*k);c.drawImage(L.mist,x-w/2,m.y-h/2,w,h)});c.globalAlpha=1};

/* ---------- la vie ---------- */
function hibou(c,t){const O=DV_T.owl,u=t-ringT;let x=O.x,y=O.y,fly=0;
  if(u>=0&&u<O.out){const k=u/O.out;x-=k*k*170;y-=k*130+Math.sin(k*3)*14;fly=1}else if(u>=O.out&&u<O.away)return;else if(u>=O.away&&u<O.away+O.back){const k=1-(u-O.away)/O.back;x-=k*k*170;y-=k*130;fly=1}
  c.save();c.translate(x,y);
  if(fly){const f=Math.sin(t*11);c.fillStyle='#0a120e';c.beginPath();c.ellipse(0,-6,4.5,5.5,0,0,TAU);c.fill();poly(c,[[-3,-7],[-17,-7-f*9],[-10,-3]],'#0a120e');poly(c,[[3,-7],[17,-7-f*9],[10,-3]],'#0a120e')}
  else{const tn=Math.sin(t*O.turn*TAU*.2)*1.4,bl=(t%O.blink)<.14;c.fillStyle='#0a120e';c.beginPath();c.ellipse(0,-7,5.2,7.6,0,0,TAU);c.fill();c.beginPath();c.arc(tn*.5,-15.5,4.6,0,TAU);c.fill();poly(c,[[tn*.5-4.4,-17],[tn*.5-4.6,-22],[tn*.5-1.6,-19]],'#0a120e');poly(c,[[tn*.5+4.4,-17],[tn*.5+4.6,-22],[tn*.5+1.6,-19]],'#0a120e');
    c.strokeStyle=RIM(.3);c.lineWidth=1;c.beginPath();c.arc(tn*.5,-15.5,4.6,-1.2,.5);c.stroke();c.beginPath();c.ellipse(0,-7,5.2,7.6,0,-.9,1.1);c.stroke();
    if(!bl){c.fillStyle='rgba(226,230,170,.9)';c.fillRect(tn-2.4,-16.6,1.5,1.5);c.fillRect(tn+1.1,-16.6,1.5,1.5)}}
  c.restore()}
function oiseaux(c,K,t,col){const tt=t%K.every;if(tt>=K.dur)return;const k=tt/K.dur,dir=Math.floor(t/K.every)%2?1:-1,bx=dir>0?-40+k*(W+80):W+40-k*(W+80),by=K.y-40*Math.sin(k*Math.PI);
  c.strokeStyle=col;c.lineWidth=1.3;c.lineCap='round';
  for(let i=0;i<K.n;i++){const x=bx-dir*(i*13+(i%2)*5),y=by+((i*7)%11-5)*1.6+Math.sin(t*1.3+i)*2,z=K.size*(.8+(i%3)*.15),a=.25+.5*Math.sin(t*K.flap+i*1.7);
    c.beginPath();c.moveTo(x-z,y-z*a);c.quadraticCurveTo(x-z*.4,y-z*.1,x,y);c.quadraticCurveTo(x+z*.4,y-z*.1,x+z,y-z*a);c.stroke()}}
let vOff=null,vCtx=null;
/* chaque villageois est peint déjà retourné dans son tampon, et seul le rectangle qui le contient (DV_T.cort.box, à l'échelle s) est effacé, teinté et posé :
   même image, sans copie retournée de tout le tampon */
let vBox=[0,0,240,240];
function cortege(c,t){const C=DV_T.cort,X=C.box;if(!vOff){vOff=document.createElement('canvas');vOff.width=240;vOff.height=240;vCtx=vOff.getContext('2d')}
  for(let i=0;i<C.n;i++){const u=((t*C.v+i/C.n)%1),y=C.y0+(GY+2-C.y0)*u,s=C.s0+C.ds*(y-GY),v=(y-GY)/(C.y0-GY),a=gx(300,y),b=gx(600,y),x=a+(b-a)*C.lane[i%C.lane.length];
    const x0=Math.max(0,Math.floor(120-X[2]*s)-2),x1=Math.min(240,Math.ceil(120-X[0]*s)+2),y0=Math.max(0,Math.floor(220+X[1]*s)-2),y1=Math.min(240,Math.ceil(220+X[3]*s)+2),bw=x1-x0,bh=y1-y0;
    vCtx.setTransform(1,0,0,1,0,0);vCtx.clearRect(vBox[0],vBox[1],vBox[2],vBox[3]);vCtx.clearRect(x0,y0,bw,bh);vBox=[x0,y0,bw,bh];
    vCtx.save();vCtx.translate(120,220);vCtx.scale(-1,1);villageois(vCtx,0,0,s,t+i*2,{ph:t*4+i*1.3,k:i});vCtx.restore();
    vCtx.globalCompositeOperation='source-atop';vCtx.fillStyle='rgba(56,84,68,'+(.62*(1-clp(v,0,1)))+')';vCtx.fillRect(x0,y0,bw,bh);vCtx.globalCompositeOperation='source-over';
    c.save();c.globalAlpha=Math.min(1,u*6,(1-u)*7);c.translate(x,y);c.drawImage(vOff,x0,y0,bw,bh,x0-120,y0-220,bw,bh);c.restore()}}
const TUFTS=(()=>{const r=rn(611),V=[];[[118,470],[340,492],[540,500],[610,462],[820,506],[468,448],[172,446],[700,524],[400,528],[868,478]].forEach(([x,y])=>V.push({x,y,n:5+(r()*3|0),ph:r()*6,k:.8+r()*.5}));return V})();
const CANDLES=[[872,452],[896,446],[921,449],[944,455],[858,466],[934,470],[905,462]],HOLLOW=[910,436];

/* ---------- calques fixes posés pixel pour pixel (planche boss-pre-rendus, 20 déc.) ----------
   Sur l'arène (#c), sans zoom ni secousse, les calques fixes (ciel, bois, tour et arbres, sol) sont peints une fois à la finesse exacte de l'écran
   et posés tels quels (copie sans rééchantillonnage) ; sinon, les calques d'avant (DEC_T.k) comme avant. Libérés hors des combats (LB.mem). */
const DEVL={on:true,m:{}};
LB.mem.set('c3-devl',{uses:['p1','p2','p3'],free:()=>{for(const k in DEVL.m)LB.mem.zero(DEVL.m[k].e);DEVL.m={}}});
function dev(c,key,clip,paint){if(!DEVL.on||!c.canvas||c.canvas!==LB.$('c'))return false;const m=c.getTransform();if(Math.abs(m.b)>1e-9||Math.abs(m.c)>1e-9)return false;
  const cv=c.canvas,cw=LB.ailes.rw(cv),ch=cv.height,ex=m.e+(LB.ailes.E||0)*cv.width/W,ey=m.f,rx=Math.round(ex),ry=Math.round(ey);
  if(Math.abs(ex-rx)>1e-3||Math.abs(ey-ry)>1e-3)return false;
  LB.mem.use('c3-devl');const sig=m.a+','+m.d+','+cw+','+ch;let D=DEVL.m[key];
  if(!D||D.sig!==sig){if(D)LB.mem.zero(D.e);const e=document.createElement('canvas');e.width=cw;e.height=ch;const x=e.getContext('2d');x.setTransform(m.a,0,0,m.d,rx,ry);
    x.beginPath();x.rect(clip[0],clip[1],clip[2],clip[3]);x.clip();paint(x);D=DEVL.m[key]={e,sig,rx,ry}}
  c.save();LB.ailes.raw(c);c.drawImage(D.e,rx-D.rx,ry-D.ry);c.restore();return true}

/* ---------- une image ---------- */
let rmV=false,rmAt=-1e9;
function draw(c,t,o){o=o||{};if(!L)build();lastT=t;const nb=!!o.noBoss,ph=(typeof S!=='undefined'&&S&&S.ph)||1,PH=DV_T.ph[nb?1:ph]||DV_T.ph[1],tr=t;
  const now=performance.now();if(now-rmAt>1000){rmAt=now;rmV=!!(LB.motion&&LB.motion.reduced())}if(rmV)t=0;   /* mouvement réduit : le décor se fige (la cloche et les scènes gardent leur horloge) */
  const m=c.getTransform(),zoom=c.canvas&&c.canvas.width?m.a/(c.canvas.width/W):1,live=zoom>DEC_T.zoom;
  const can=(n,x,y)=>{if(live){c.save();c.translate(x,y);DX.paintCanopy(c,n);c.restore()}else c.drawImage(L.can[n],x-20,y,W+40,230)};
  if(live){paintSky(c);paintFar(c)}else if(!dev(c,'sky',[XL,0,XW,H],x=>{paintSky(x);paintFar(x)}))c.drawImage(L.sky,0,0,W,H);   /* ciel, lune, crêtes et village : un seul calque (les nuages passent au-dessus des crêtes) */
  /* étoiles qui scintillent, nuages mats devant la lune, vol d'oiseaux */
  const rs=rn(7);for(let i=0;i<DV_T.stars.n;i++){const x=40+XL+rs()*(880+2*AX),y=14+rs()*150,f=DV_T.stars.f[0]+rs()*(DV_T.stars.f[1]-DV_T.stars.f[0]),a=.35+.65*Math.pow(.5+.5*Math.sin(t*f+i*2.1),2);if(Math.hypot(x-MOON[0],y-MOON[1])<MOON[2]+20)continue;c.fillStyle='rgba(236,240,214,'+a+')';c.fillRect(x-.5,y-2,1,4);c.fillRect(x-2,y-.5,4,1)}
  DV_T.clouds.forEach(([y,w,sp,a,k],i)=>{const h=w*.3,span=W+2*AX+w*1.4,x=span-((i*span*.37+t*sp*PH.nuage)%span)-w*1.2-AX;c.globalAlpha=Math.min(.85,a*(.8+.2*PH.nuage));c.drawImage(L.nu[k],x,y-h*.6,w,h)});c.globalAlpha=1;
  if(!rmV)oiseaux(c,DV_T.birds,t,'#0c1712');
  /* le village : fenêtres qui vacillent, deux cheminées qui fument */
  HOUSES.forEach(([x,y,w],i)=>{const f=.6+.4*Math.sin(t*DV_T.win.f+i*1.7);c.globalAlpha=DV_T.win.a*f;c.drawImage(L.warm,x-8,y-w*.3-8,16,16);c.globalAlpha=1;c.fillStyle='rgba(255,214,140,'+(.55+.4*f)+')';c.fillRect(x-1.2,y-w*.3-1.6,2.4,3.2)});
  DV_T.smoke.forEach(s=>LB.fx.fumee(c,s.K,t,s.x,s.y,s.f));c.globalAlpha=1;
  mist(c,t,0,PH.brume);if(o.far)o.far(c,tr);
  mist(c,t,1,PH.brume);
  const sw=DV_T.sway,v=PH.vent;
  can(0,Math.sin(t*sw[0][0]*v)*sw[0][2]*v,Math.sin(t*sw[0][1]*v)*sw[0][3]*v);
  if(live){paintWoodA(c);paintWoodB(c)}else if(!dev(c,'wood',[XL,0,XW,F2],x=>{paintWoodA(x);paintWoodB(x)}))c.drawImage(L.wood,0,0,W,F2);mist(c,t,2,PH.brume);
  if(o.back)o.back(c,tr);
  if(nb){if(live)paintTrees(c);else c.drawImage(VAR('midNB','c3-nb',()=>LB.ailes.layer(W,H,cc=>paintTrees(cc),{k:DEC_T.k})),0,0,W,H)}
  else{const brk=!!o.branch;if(live){paintTower(c);paintTrees(c,brk)}else if(!dev(c,brk?'midBr':'mid',[XL,0,XW,H],x=>{paintTower(x);paintTrees(x,brk)}))c.drawImage(brk?VAR('midBr','c3-br',()=>LB.ailes.layer(W,H,cc=>{paintTower(cc);paintTrees(cc,true)},{k:DEC_T.k})):L.mid,0,0,W,H);
    if(brk)o.branch(c,tr);DX.bell2(c,tr);
    const b=Math.pow(.5+.5*Math.sin(t*TAU/DV_T.berceuse),2);c.fillStyle='rgba(185,207,90,'+((ph===3?.1:.05)+.06*b)+')';c.fill(NICHE)}
  hibou(c,rmV?ringT+DV_T.owl.away+DV_T.owl.back+1:tr);
  /* lianes pendues de la voûte */
  DV_T.lianes.forEach(([x,y0,len],i)=>{const s=Math.sin(t*.55*v+i*1.4)*5*v,pts=[];for(let q=0;q<=10;q++){const u=q/10;pts.push([x+s*u*u+Math.sin(u*4+i)*4,y0+u*len])}
    const A=[],Bq=[];pts.forEach((p,q)=>{const w=(13-q*1.1)/2*(i>2?.6:1);A.push([p[0]-w,p[1]]);Bq.push([p[0]+w,p[1]])});poly(c,A.concat(Bq.reverse()),'#0a140f');
    c.strokeStyle=RIM(.18);c.lineWidth=1;c.beginPath();pts.forEach((p,q)=>{const w=(13-q*1.1)/2*(i>2?.6:1),X2=p[0]+(x<MOON[0]?w:-w);q?c.lineTo(X2,p[1]):c.moveTo(X2,p[1])});c.stroke()});
  can(1,Math.sin(t*sw[1][0]*v+1.3)*sw[1][2]*v,Math.sin(t*sw[1][1]*v+.7)*sw[1][3]*v);
  /* le sol */
  if(nb||!dev(c,'ground',[XL,G0,XW,H-G0],x=>paintGround(x)))c.drawImage(nb?VAR('groundNB','c3-nb',()=>gLay(cc=>paintGround(cc,true))):L.ground,0,G0,W,H-G0);   /* le sol reste un calque, même en gros plan (trop de pierres pour une image) */
  if(ph===3&&!nb){c.drawImage(VAR('heave','c3-br',()=>gLay(paintHeave)),0,G0,W,H-G0);
    const pu=Math.pow(.5+.5*Math.sin(t*TAU/DV_T.pas),3);c.lineCap='round';CRACKS.forEach((P,i)=>line(c,P.slice(0,4),'rgba('+PAL.vein+','+(.1+.3*Math.pow(.5+.5*Math.sin(t*TAU/DV_T.pas-i*.5),3))+')',1.2))}
  /* veines des racines, au pas de la berceuse */
  RTS.forEach((R,i)=>{if(!R.vein)return;const pts=R.pts,pu=Math.pow(.5+.5*Math.sin(t*TAU/DV_T.pas-i*.7),3),u=pf(pts[pts.length-1][1]);c.strokeStyle='rgba('+PAL.vein+','+((ph===3?.14:.08)+.32*pu)+')';c.lineWidth=1.3+u;c.lineCap='round';c.beginPath();pts.forEach((p,j)=>j?c.lineTo(p[0],p[1]-1):c.moveTo(p[0],p[1]-1));c.stroke()});
  /* mare : rides lentes ; herbes qui plient au vent */
  for(let i=0;i<DV_T.mare.n;i++){const u=((t*DV_T.mare.v/90)+i/DV_T.mare.n)%1,x=112+u*92,y=501+i*2.6,a=Math.sin(u*Math.PI);c.fillStyle='rgba(214,220,170,'+(.3*a)+')';c.fillRect(x,y,10+i*3,.9)}
  c.lineCap='round';TUFTS.forEach(T=>{const u=pf(T.y),bend=Math.sin(t*DV_T.herbe.f*v+T.ph)*DV_T.herbe.amp*v+.08*v;for(let q=0;q<T.n;q++){const bx=T.x+(q-T.n/2)*(1+u*2.6),a=-1.57+(q-T.n/2)*.16+bend,l=(5+u*15)*T.k*(.7+((q*37)%10)/20);c.strokeStyle=q%3?'#34492c':'#1c2a19';c.lineWidth=.8+u*1.6;c.beginPath();c.moveTo(bx,T.y);c.quadraticCurveTo(bx+Math.cos(a-bend*.5)*l*.5,T.y+Math.sin(a)*l*.6,bx+Math.cos(a)*l,T.y+Math.sin(a)*l);c.stroke()}});
  if(!nb){
    const fh=.85+.15*Math.sin(t*7.3);c.globalAlpha=.55*fh;c.drawImage(L.warm,HOLLOW[0]-60,HOLLOW[1]-70,120,110);c.globalAlpha=1;
    CANDLES.forEach(([x,y],i)=>{const f=.75+.25*Math.sin(t*9+i*2.3);c.globalAlpha=.6*f;c.drawImage(L.warm,x-16,y-32,32,32);c.globalAlpha=1;
      c.fillStyle='rgba(255,226,150,'+f+')';c.beginPath();c.ellipse(x,y-18,1.8,4*f,Math.sin(t*5+i)*.15,0,TAU);c.fill();c.fillStyle='#fffbe6';c.fillRect(x-.5,y-19,1,2)});
    if(!o.noCortege)cortege(c,tr);
    if(!o.noSonneur)for(let n=0;n<5;n++){const u=((t/DV_T.berceuse)+n*.2)%1,nx=912+Math.sin(u*6+n)*19,ny=GY+52-61-u*95;c.fillStyle='rgba(234,244,186,'+(.75*(1-u))+')';c.beginPath();c.ellipse(nx,ny,4.4,3.1,-.5,0,TAU);c.fill();c.fillRect(nx+3.2,ny-15,1.6,15)}}
  if(ph===3&&!nb){DV_T.voile.forEach(([x,y,w,h,a,dr],i)=>{c.globalAlpha=a;c.drawImage(L.mist,x-w/2+Math.sin(t*.11+i*1.9)*dr,y-h/2,w,h)});c.globalAlpha=1}
  /* air : poussières dans le clair de lune, feuilles qui tombent */
  const r=rn(99);for(let i=0;i<DV_T.pous;i++){const px=(r()*XW+t*(4+r()*8))%XW+XL,py=(r()*GY+Math.sin(t*.7+i)*14+H)%GY,near=Math.max(0,1-Math.hypot(px-MOON[0],py-MOON[1])/420);c.fillStyle='rgba(226,230,180,'+(.1+.4*near)+')';c.fillRect(px,py,1.4,1.4)}
  const nf=rmV?0:Math.round(DV_T.feuilles*PH.feuilles);for(let i=0;i<nf;i++){const s=rn(300+i),x0=XL+s()*XW,sp=12+s()*10,u=((t*sp/600)+s())%1,x=x0+Math.sin(t*.9+i)*30+u*60*v,y=u*(GY+70)-30,a=t*2+i;
    c.save();c.translate(((x-XL)%XW+XW)%XW+XL,y);c.rotate(Math.sin(a)*1.2);c.fillStyle=i%2?'#203427':'#4a6040';c.beginPath();c.ellipse(0,0,4,1.8,0,0,TAU);c.fill();c.restore()}
  if(!o.noCortege)DX.fire2(c,t);
  /* brume basse sur le parvis */
  for(let k=0;k<6;k++){const x=((k*230+t*(8+k%3*3))%(1400+2*AX))-220-AX,y=GY+8+Math.sin(t*.2+k)*6+(k%2)*14;c.globalAlpha=Math.min(.4,.2*PH.brume);c.drawImage(L.mist,x-180,y-34,360,72)}c.globalAlpha=1;
  if(!o.noVig)DEC.front(c);
  return GY}
const NICHE=nichePath();
return{DEVL,draw,ring:a=>{if(a&&a.length&&Math.min.apply(null,a.filter(u=>u>=0).concat([9]))<.08&&lastT-ringT>DV_T.owl.away+DV_T.owl.back)ringT=lastT},T:DV_T}})();
