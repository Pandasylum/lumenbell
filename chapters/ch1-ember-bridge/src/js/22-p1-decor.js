/* ---------- static layers ---------- */
let bgFar,bgBridge,vig; /* calques hors écran, créés une fois par buildStatic (LB.cacheLayer ; taille tronquée comme avant : round:Math.floor) */
const LAYER={round:Math.floor};
/* Décor du pont (phase I), refait en volume le 18 décembre (planche docs/archive/planches/c1-decors-vivants.html, méthode dans 21-decor-kit.js).
   Le pont est vu de trois quarts haut : dessus du tablier visible, dalles en fuite, les deux combattants au milieu (pieds à DECK, entre le bord loin K.far et le bord proche K.near).
   Éclairé par la lune le 21 décembre (planche docs/planches/c1-p1-da-plus.html, méthode docs/decisions/2026-12-21-refonte-da.md) : la lune (K.lune) est derrière la tête du Colosse et éclaire vraiment la scène.
   Fixe : bgFar (ciel brossé, lune peinte, bancs de nuages, crêtes à versants, tours, viaduc, cheminées), bgBridge (parapet à créneaux et brèches, pylônes, tablier, rebord, mur à arches, puis lune() :
   lumière dalle par dalle, ombres des créneaux et des pylônes, avant-plan en volume), sol (lumières posées sur les dalles : lanterne, braise du Colosse, souffle).
   En direct, léger : sky() derrière le pont (étoiles, nuages en volume, oiseaux, fumée, fenêtre, fanion), mist(), lum() les lumières au sol et les ombres portées, front() devant (lueur et braises des arches,
   fanions et chaînes des pylônes, cendre qui glisse). Mouvement réduit : horloge à 0. */
const BRD=(()=>{
  const {TAU,rnd,P,B,lg,rect,poly,puff,fanion,oiseaux}=DK,{cumulus,banc,nappe}=LB.da,K=DK.T.p1,VP=K.vp,FY=K.far,NY=K.near,DY=DECK-424,XL=LB.ailes.XL,XR=LB.ailes.XR,XW=XR-XL;   /* XL..XR : largeur du décor (ailes du paysage mobile, LB.ailes) */
  let spr=null,sol=null;
  const fx=(x,y)=>VP[0]+(x-VP[0])*(y-VP[1])/(NY-VP[1]);            /* fuite : x donné au bord proche, ramené à la hauteur y */
  const ARCH=[[[112,584],[146,455],[296,452],[322,584]],[[408,584],[438,452],[592,454],[620,584]],[[706,584],[742,452],[890,457],[908,584]]];
  if(LB.ailes.X)ARCH.push(ARCH[0].map(([x,y])=>[x-298,y]),ARCH[2].map(([x,y])=>[x+298,y]));   /* arches des ailes, même pas que le mur */
  const archP=p=>{const t=new Path2D();t.moveTo(...p[0]);t.bezierCurveTo(...p[1],...p[2],...p[3]);t.closePath();return t},ARCH_P=ARCH.map(archP);
  const PYL=[[46,1],[914,-1]];                                     /* pylônes : x, côté de la lune (flanc éclairé) */
  const spirePath=(x,top,w)=>P('M'+(x-w)+' 420L'+(x-w*.78)+' '+(top+62)+'L'+(x-w*1.15)+' '+(top+56)+'L'+(x-w*.55)+' '+(top+42)+'Q'+(x-w*.15)+' '+(top+22)+' '+x+' '+top+'Q'+(x+w*.15)+' '+(top+22)+' '+(x+w*.55)+' '+(top+42)+'L'+(x+w*1.15)+' '+(top+56)+'L'+(x+w*.78)+' '+(top+62)+'L'+(x+w)+' 420Z');
  function ridge(c,base,amp,seed,col,k){const r=rnd(seed),p=new Path2D(),pts=p.pts=[];p.moveTo(XL,H+30);if(XL<0){const q=rnd(seed+500);let xx=XL,yy=base+(q()-.6)*amp*2;p.lineTo(XL,yy);while(xx<-22){const st=Math.min(22+q()*46,-xx),ny=xx+st>=0?base:base+(q()-.6)*amp*2.6;p.quadraticCurveTo(xx+st*.55,(yy+ny)/2+(q()-.35)*10,xx+st,ny);pts.push([xx+st,ny]);xx+=st;yy=ny}p.lineTo(0,base)}let y=base,x=0;p.lineTo(0,y);while(x<XR){const st=22+r()*46,ny=base+(r()-.6)*amp*2.6;p.quadraticCurveTo(x+st*.55,(y+ny)/2+(r()-.35)*10,x+st,ny);pts.push([x+st,ny]);x+=st;y=ny}p.lineTo(XR+40,H+30);p.closePath();c.fillStyle=col;c.fill(p);
    c.save();c.clip(p);B(c,null,[XL,base-amp*1.4,XW,amp*2.4],24,'rgba(255,196,180,'+(.07*k)+')',seed*3,.16,amp*2.6,4);B(c,null,[XL,base+amp*.4,XW,amp*4],26,'rgba(14,6,24,'+(.16*k)+')',seed*5,.12,amp*3.2,8);
    c.strokeStyle='rgba(255,204,180,'+(.3*k)+')';c.lineWidth=2.2;c.stroke(p);c.restore();return p}
  const LU=K.lune,RANGS=[FY,383,392,403,417,433,NY];               /* lune : [x, y, rayon] ; rangées de dalles du tablier */
  /* dalles du tablier : cb(quad, centre x, centre y, rangée) */
function dalles(cb){for(let j=0;j<RANGS.length-1;j++){const y0=RANGS[j],y1=RANGS[j+1],pas=58+j*9;
  for(let x=-((j*37)%pas)-pas*Math.ceil(3-XL*2.4/pas);x<XR+pas*Math.ceil(3-XL*2.4/pas);x+=pas){const a=fx(x,y0),b=fx(x+pas,y0),d=fx(x+pas,y1),e=fx(x,y1),m=(a+b+d+e)/4;
    if(m<XL-60||m>XR+60)continue;cb([[a+1,y0+1],[b-1,y0+1],[d-1.5,y1-1],[e+1.5,y1-1]],m,(y0+y1)/2,j)}}}
  /* crête du jeu, éclairée : des versants taillés facette par facette (BRP.versants), clairs du côté de la lune ; cols = [ombre, moyen, clair] */
function cretes(c,base,amp,seed,cols,k){const p=ridge(c,base,amp,seed,cols[1],0);c.save();c.clip(p);
  BRP.versants(c,p.pts,amp,seed,cols);
  c.strokeStyle='rgba(255,220,192,'+.55*k+')';c.lineWidth=1.3;c.stroke(p);c.restore()}
  const TOUR=(()=>{const q=new Path2D();q.addPath(spirePath(112,112,27),new DOMMatrix([1,0,0,1,0,DY]));return q})();   /* la tour, pour que les nuages passent derrière */
  const FEN=(()=>{const q=new Path2D();q.addPath(BRP.FEN(112,112,1),new DOMMatrix([1,0,0,1,0,DY]));return q})();
  const CIEL=new Path2D();CIEL.rect(XL,0,XW,H);CIEL.addPath(TOUR);
  function build(){
    /* ---- lointain : ciel, lune peinte, crêtes à liseré, tours de l'ordre en volume, cheminées de la Fonderie ---- */
    bgFar=LB.ailes.layer(W,H,c=>{const r=rnd(5),L=LU;
      c.fillStyle=lg(c,0,0,0,392,[[0,'#0b1130'],[.3,'#20244e'],[.55,'#46335f'],[.76,'#7e4a63'],[.92,'#b8736b'],[1,'#cd8d76']]);c.fillRect(XL,0,XW,H);
      /* ciel brossé : longues touches presque plates, chaudes près de l'horizon, froides en haut */
      B(c,null,[XL-60,20,XW+60,130],30,'rgba(96,112,200,.03)',41,-.06,260,16);B(c,null,[XL-60,130,XW+60,130],34,'rgba(214,130,150,.03)',43,-.05,240,13);B(c,null,[XL-60,230,XW+60,110],30,'rgba(255,196,158,.04)',47,-.03,220,9);
      for(let i=0;i<150;i++){const x=XL+r()*XW,y=r()*r()*220;c.fillStyle='rgba(255,238,220,'+(.15+r()*.6)+')';c.fillRect(x,y,r()<.9?1:2,1)}
      /* la lune commune du jeu, dans les tons du pont ; pas de halo additif */
      colGlow(c,L[0],L[1],L[2]*1.7,'214,140,120',.2);
      LB.vol.lune(c,L[0],L[1],L[2],['#f6d6b2','#deac92','#be827a','#804e62'],9);
      /* bancs de nuages mats, du plus lointain au plus proche */
      for(const [x,y,w,h,sd,a] of [[268,262,420,40,11,1],[905,262,300,44,23,.95]].concat(XL<0?[[XL+40,240,240,34,31,.9]]:[]))LB.vol.nues(c,x-w/2,y,w,h,sd,'206,140,132','74,50,104',a,1);
      c.translate(0,DY);
      cretes(c,316,28,3,['#6f4468','#99667b','#dca08c'],.8);
      /* la crête de la citadelle des Veilleurs : mêmes tons, mêmes versants, même brume que ses voisines */{const pts=[[222,376],[229,342],[231,322],[233,308],[237,298],[252,297],[272,296.5],[294,297.5],[305,298],[309,309],[312,322],[318,342],[326,376]],p=new Path2D(),cols=['#6f4468','#99667b','#dca08c'];p.moveTo(222,H+30);for(const q of pts)p.lineTo(...q);p.lineTo(326,H+30);p.closePath();c.fillStyle=cols[1];c.fill(p);c.save();c.clip(p);BRP.versants(c,pts,28,19,cols);/* la neige : les mêmes faces, en clair, sur tout le plateau, le bas en dents inégales qui descendent par endroits sur les flancs, et quelques plaques plus bas */{c.save();const n=new Path2D();[[215,280],[335,280],[335,311],[323,306],[317,322],[313,308],[306,303],[297,306],[293,302],[283,304],[279,309],[272,302],[263,305],[258,300],[249,303],[243,308],[239,322],[234,307],[226,311],[215,307]].forEach((q,i)=>i?n.lineTo(...q):n.moveTo(...q));n.closePath();for(const P of[[[244,321],[251,318],[256,324],[249,327]],[[298,322],[304,319],[307,328],[301,331]],[[266,316],[272,314],[270,321]]]){P.forEach((q,i)=>i?n.lineTo(...q):n.moveTo(...q));n.closePath()}c.clip(n);BRP.versants(c,pts,28,19,['#96708f','#b98ea4','#e4bcba']);c.restore()}c.strokeStyle='rgba(255,220,192,.44)';c.lineWidth=1.3;c.stroke(p);c.restore()}
      c.fillStyle=lg(c,0,300,0,372,[[0,'rgba(226,150,128,0)'],[1,'rgba(226,150,128,.62)']]);c.fillRect(XL,296,XW,90);
      BRP.tour(c,432,232,9,{fen:.6});if(XR>W+60)BRP.tour(c,W+58,238,7,{fen:.4});
      CITA.loin(c,{x:270,y:298,s:.4,jour:1,neige:{ns:'#6f4468',nm6:'#99667b',nl:'#e6b09c'},air:'176,112,128',a:.3});
      BRP.viaduc(c);
      cretes(c,354,23,8,['#462a4c','#6e4562','#b57a7a'],.9);
      BRP.tour(c,112,112,27,{fen:.8});
      for(const [x,y,w] of [[196,328,7],[222,334,5]])BRP.cheminee(c,x,y,w);
      c.fillStyle=lg(c,0,338,0,392,[[0,'rgba(196,120,122,0)'],[1,'rgba(196,120,122,.5)']]);c.fillRect(XL,338,XW,56);
      cretes(c,390,17,13,['#281a3a','#46304f','#8a5b6c'],.9);
    },LAYER);
    /* ---- le pont : parapet du fond (dessus, face, créneaux, brèches), pylônes, tablier en fuite, rebord proche, mur à arches, avant-plan ---- */
    bgBridge=LB.ailes.layer(W,H,c=>{const r=rnd(17);
      /* parapet du fond : face 356..FY, dessus éclairé 351..356 ; deux brèches */
      BRP.parapet(c,PYL,r);
    },LAYER);
    /* les brèches découpent vraiment le parapet : on les vide (le lointain et la brume passent au travers) */
    {const q=bgBridge.getContext('2d'),k=LB.ailes.k(bgBridge);q.setTransform(k,0,0,k,-XL*k,0);BRP.BRE.forEach((b,i)=>BRP.breche(q,b,i));bridge2(q);lune(q)}
    /* le calque ne garde que la bande peinte : de 42 à 86 sur une hauteur de 110 */const nu=(a,b,s)=>LB.cacheLayer(340,44,q=>{q.translate(0,-42);LB.vol.nues(q,45,56,250,34,s,a,b,1,1)},{k:1.5});
    spr={vol:[3,8,14].map(BRP.volute),cl:[nu('176,122,134','66,46,98',3),nu('214,150,138','78,52,104',8)],wisp:puff('214,170,176'),mist:puff('238,168,146'),
      glow:LB.cacheLayer(128,128,c=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,150,60,1)');g.addColorStop(.4,'rgba(255,110,40,.4)');g.addColorStop(1,'rgba(255,90,30,0)');c.fillStyle=g;c.fillRect(0,0,128,128)},{k:1})};
    /* lumières posées au sol, dalle par dalle (aplats, trois tons) : cuites une fois, recopiées avec une opacité par lum() */
    const S=K.sol;sol={};for(const k in S)sol[k]=nappe(dalles,S[k].x,DECK+3,S[k].rx,S[k].ry,S[k].cols,{y0:FY,y1:NY});
  }
  function bridge2(c){const r=rnd(29);
    /* piles du fond (BRP.pile), potence et cage de lanterne éteinte */
    PYL.forEach(([x])=>{const w=15,top=258,s=x<VP[0]?1:-1;BRP.pile(c,x,top,s);
      /* potence de fer vers le milieu du pont, cage de lanterne éteinte au bout de sa chaîne */
      const bx=x+s*30,G=LB.chaine.de('#2c1c32','#a4727a'),fer=(d,w,a)=>G.ferP(c,new Path2D(d),w,.6,a,1);/* la potence, du fer des chaînes */fer(`M${x+s*w} ${top+26}L${bx+s*2} ${top+20}`,4,0);fer(`M${x+s*w} ${top+44}L${x+s*24} ${top+22}`,3.2,s*.7);fer(`M${x+s*(w+1)} ${top+22}L${x+s*(w+1)} ${top+49}`,4.6,-s*Math.PI/2);G.fil(c,[[bx,top+21],[bx,top+25],[bx,top+28],[bx,top+31]],2.6,.6);
      /* la cage, éteinte : toit à deux pans, fond, verre sombre et son reflet, quatre montants de fer, socle */{const y=top+30;
        poly(c,[[bx-3.5,y+5],[bx+3.5,y+5],[bx+3.5,y+17],[bx-3.5,y+17]],'#1a1022');poly(c,[[bx-6,y+5],[bx+6,y+5],[bx+5,y+17],[bx-5,y+17]],'rgba(92,70,112,.5)');poly(c,[[bx-4.5,y+6],[bx-2,y+6],[bx-4,y+15]],'rgba(230,200,220,.35)');
        fer(`M${bx-2.5} ${y+5}L${bx-2.5} ${y+16}`,.8,-Math.PI/2);for(const d of[-5.6,0,5.6])fer(`M${bx+d} ${y+5}L${bx+d*.86} ${y+17}`,d?1.8:1.2,-Math.PI/2);
        poly(c,[[bx-8,y+5.500],[bx-2,y],[bx,y],[bx,y+5.500]],'#7a526c');poly(c,[[bx,y],[bx+2,y],[bx+8,y+5.500],[bx,y+5.500]],'#3a2442');rect(c,bx-8,y+5,16,1.6,'#24152c');rect(c,bx-8,y+5,8,.7,'rgba(255,206,176,.6)');rect(c,bx-1.500,y-1.500,3,2,'#5c3c58');
        poly(c,[[bx-6.500,y+16.500],[bx+6.500,y+16.500],[bx+5,y+19.500],[bx-5,y+19.500]],'#3a2442');rect(c,bx-6.500,y+16.500,13,.8,'rgba(255,206,176,.55)');rect(c,bx-1.200,y+19.500,2.400,2.500,'#24152c')}});
    /* tablier : dalles en fuite vers le point de fuite, plus claires au loin (lune rasante), joints sombres à arête claire */
    c.fillStyle=lg(c,0,FY,0,NY,[[0,'#7c566c'],[.22,'#5f4058'],[1,'#3e2a46']]);c.fillRect(XL,FY,XW,NY-FY);
    const rangs=[FY,383,392,403,417,433,NY];
    for(let j=0;j<rangs.length-1;j++){const y0=rangs[j],y1=rangs[j+1],pas=58+j*9;
      for(let x=-((j*37)%pas)-pas*Math.ceil(3-XL*2.4/pas);x<XR+pas*Math.ceil(3-XL*2.4/pas);x+=pas){const a=fx(x,y0),b=fx(x+pas,y0),d=fx(x+pas,y1),e=fx(x,y1);
        poly(c,[[a+1,y0+1],[b-1,y0+1],[d-1.5,y1-1],[e+1.5,y1-1]],['rgba(255,196,180,.07)','rgba(16,8,26,.16)','rgba(140,96,130,.10)','rgba(16,8,26,.05)'][r()*4|0]);
        c.strokeStyle='rgba(18,8,26,.55)';c.lineWidth=1+j*.2;c.beginPath();c.moveTo(a,y0);c.lineTo(e,y1);c.stroke()}
      rect(c,XL,y1-1,XW,1+j*.2,'rgba(18,8,26,.55)');rect(c,XL,y1+j*.2,XW,1,'rgba(255,200,170,.16)')}
    rect(c,XL,FY,XW,5,'rgba(12,6,22,.38)');                                   /* ombre du parapet sur le tablier */
    /* dalles usées, flaques de cendre, gravats tombés des brèches (ce qui tombe reste) */
    [[150,398,60],[520,426,90],[330,440,70],[820,400,54],[690,444,80]].forEach(([x,y,w])=>{c.fillStyle='rgba(16,8,26,.22)';c.beginPath();c.ellipse(x,y,w*.5,3.4,0,0,TAU);c.fill()});
    {const q=rnd(97);for(const [x,y,s] of [[412,381,5],[426,384,3.5],[441,380,4],[452,387,2.6],[834,381,4],[850,384,3]])BRP.gravat(c,q,x,y,s*.9)}
    BRP.mur(c,ARCH,ARCH_P,[[365,1],[663,-1]].concat(LB.ailes.X?[[67,1],[961,-1]]:[]));
  }
  /* la lune sur le pont (cuit par-dessus bgBridge) : dalles éclairées selon leur distance à la lune, ombres des créneaux et des pylônes vers nous, arches en volume, merlons de l'avant-plan */
  function lune(c){const L=LU,r=rnd(83),hz=250;
    /* le parapet prend la lune sur ses dessus et projette son ombre crénelée vers nous */
    c.save();c.globalCompositeOperation='source-atop';
    c.save();c.beginPath();c.rect(XL,FY,XW,NY-FY);c.clip();
    dalles((q,x,y,j)=>{const d=Math.abs(x-L[0])/(300+j*26),k=Math.max(0,1-d),v=r();BRP.dalle(c,q,j,r);poly(c,q,k>.72?'rgba(244,178,150,'+(.30+.1*v)+')':k>.42?'rgba(232,160,146,'+(.2+.08*v)+')':k>.14?'rgba(206,140,146,'+(.11+.06*v)+')':'rgba(24,14,46,'+(.1+.12*v)+')');
      if(k>.1){c.strokeStyle='rgba(255,226,198,'+(.16+.34*k)+')';c.lineWidth=1.1;c.beginPath();c.moveTo(q[0][0]+1,q[0][1]+.4);c.lineTo(q[1][0]-1,q[1][1]+.4);c.stroke()}});
    B(c,null,[XL,FY,XW,NY-FY],190,'rgba(28,14,44,.17)',61,.02,40,4);B(c,null,[L[0]-300,FY+3,600,NY-FY-6],130,'rgba(255,214,184,.13)',67,.02,34,3);
    const BRE=[[404,452],[826,858]],inB=x=>BRE.some(b=>x>b[0]-6&&x<b[1]+6),pj=(x,y)=>L[0]+(x-L[0])*(y-hz)/(FY-hz);
    c.fillStyle='rgba(24,11,42,.46)';c.beginPath();c.moveTo(XL,FY);c.lineTo(XR,FY);c.lineTo(XR,FY+7);for(let x=XR;x>XL;x-=30)c.lineTo(x,FY+7);c.lineTo(XL,FY+7);c.closePath();c.fill();
    for(let x=10-62*Math.ceil(-XL/62);x<XR;x+=62){if(inB(x)||inB(x+30))continue;poly(c,[[pj(x,FY+6),FY+6],[pj(x+30,FY+6),FY+6],[pj(x+30,FY+21),FY+21],[pj(x+2,FY+21),FY+21]],'rgba(24,11,42,.4)')}
    PYL.forEach(([x])=>poly(c,[[x-15,FY],[x+15,FY],[pj(x+15,NY),NY],[pj(x-15,NY),NY]],'rgba(24,11,42,.42)'));
    c.restore();
    /* fissures, touffes de mousse sèche entre les dalles : peu, au pinceau */
    c.strokeStyle='rgba(20,8,30,.6)';c.lineWidth=1.2;[[300,396],[486,420],[596,386],[772,428]].forEach(([x,y],i)=>{c.beginPath();c.moveTo(x,y);c.lineTo(x+14,y+4);c.lineTo(x+22,y+2);c.lineTo(x+38,y+9);c.moveTo(x+14,y+4);c.lineTo(x+18,y+10);c.stroke()});
    /* dessus du parapet et du rebord : accroche de lune, forte sous la lune, éteinte aux bords */
    {const g=c.createLinearGradient(L[0]-420,0,L[0]+420,0);[[0,0],[.3,.2],[.5,.5],[.7,.2],[1,0]].forEach(([u,a])=>g.addColorStop(u,'rgba(255,228,198,'+a+')'));c.fillStyle=g;c.fillRect(XL,NY-.4,XW,1.4)}
    c.restore();BRP.blocs(c)}
  /* derrière le pont : étoiles qui scintillent, nuages devant la lune, oiseaux, fumée des cheminées, fenêtre et fanion de la tour */
  /* la fumée des cheminées : des volutes cuites (BRP.volute), dans les mauves du ciel ; serrées à la bouche, elles s'ouvrent, tournent et se perdent en montant */
  function volutes(c,s,t){for(let i=s.n-1;i>=0;i--){const v=(t/s.life+i/s.n)%1,u=Math.pow(v,.8),R=s.r[0]+(s.r[1]-s.r[0])*u,x=s.x+s.drift*Math.pow(u,1.35)+Math.sin(t*.5+i*1.9)*4*u,y=s.y-s.rise*u;c.save();c.globalAlpha=s.f*Math.min(1,v*9)*Math.pow(1-v,1.15);c.translate(x,y);c.rotate(i*2.4+t*.12*(i%2?1:-1)*.5);c.drawImage(spr.vol[i%3],-R*1.5,-R*1.5,R*3,R*3);c.restore()}}
  function sky(t,c){c=c||ctx;
    {const r=rnd(77);c.fillStyle='#fff0dc';for(let i=0;i<K.stars.n;i++){const x=r()*W,y=r()*r()*150,f=K.stars.f[0]+r()*K.stars.f[1];c.globalAlpha=.2+.6*(.5+.5*Math.sin(t*f+i*2.1));c.fillRect(x,y,2,2)}c.globalAlpha=1}
    c.save();c.clip(CIEL,'evenodd');   /* les nuages passent derrière la tour */
    K.clouds.forEach(([y,w,v,a,k],i)=>{const h=w*.32,span=XW+w*1.3,x=XL+span-((i*span*.52+span*.12+t*v)%span)-w*1.15;c.globalAlpha=a;c.drawImage(spr.cl[k],x,y-h*.6+h*42/110,w,h*44/110)});c.restore();c.globalAlpha=1;
    if(!reduce)oiseaux(c,K.birds,t,'rgba(28,16,44,.9)');
    c.save();c.beginPath();c.rect(XL,0,XW,350);c.clip();K.smoke.forEach((s,j)=>volutes(c,s,t+j*5));c.restore();
    const w=.5+.5*Math.sin(t*K.win.f)*Math.sin(t*K.win.f*2.7+1);c.fillStyle='rgba(255,236,190,'+(K.win.a*w)+')';c.fill(FEN);
    c.strokeStyle='#1c1226';c.lineWidth=1.2;c.beginPath();c.moveTo(112,112+DY);c.lineTo(112,96+DY);c.stroke();fanion(c,112,96+DY,K.flag,t,0,'#7d5068')}
  /* devant le pont : lueur des arches (celle d'avant, déplacée), braises qui montent des arches, chaînes et fanions des pylônes, cendre qui glisse sur le tablier, ombres au sol */
  function arches(c,h){ARCH.forEach((p,i)=>{c.save();c.clip(ARCH_P[i]);c.clip(BRP.HORS,'evenodd');c.globalCompositeOperation='screen';c.globalAlpha=.55*h;const cx=(p[0][0]+p[3][0])/2;c.drawImage(spr.glow,cx-150,H-96,300,190);c.restore()})}
  function front(t,c,menu){c=c||ctx;if(!menu)arches(c,reduce?.9:.9+.1*Math.sin(t*4.2));
    PYL.forEach(([x],i)=>{const s=x<VP[0]?1:-1,top=258;c.strokeStyle='#1c1226';c.lineWidth=1.3;c.beginPath();c.moveTo(x,top-38);c.lineTo(x,top-56);c.stroke();fanion(c,x,top-56,K.flag,t,2+i*1.7,'#7d5068');
      const sw=Math.sin(t*K.chain.f+i*2)*K.chain.amp,x0=x-s*3;fdPend(c,[[x0,top+60],[x0,top+78],[x0+sw*.5,top+96],[x0+sw,top+106]],4.2,'#3a2540','rgba(255,216,186,.6)')});
    for(let i=0;i<K.wisps.length;i++){const [y,w,sp,a]=K.wisps[i],span=XW+w*2,x=XL+span-((i*span*.41+t*sp)%span)-w;c.globalAlpha=a;c.drawImage(spr.wisp,x-w/2,y-9,w,18)}c.globalAlpha=1;
    if(!reduce)ARCH.forEach((p,i)=>LB.fx.braises(c,K.sparks,t+i*1.3,(p[0][0]+p[3][0])/2,H-6,.9,2.5,31+i));c.globalAlpha=1}
  /* lumières au sol et ombres portées par la lune : c cible, ix décalage du Colosse (null : absent), feu souffle (0 à 1), lan lanterne (0 à 1), x place du Veilleur. Bande du tablier seulement */
  const OMB_V=[[-26,0],[-60,14],[-44,50],[-22,84],[-15,112],[2,130],[18,120],[22,92],[24,60],[28,0]],OMB_C=[[-60,0],[-44,70],[-70,120],[-96,190],[-80,240],[60,250],[92,190],[70,120],[56,60],[90,0],[40,-2],[10,60],[-6,0]];
  function pose(c,e,a,dx){if(a<.01)return;c.globalAlpha=Math.min(1,a);c.drawImage(e.e,e.x+dx,e.y,e.w,e.h)}
  function ombre(c,x,k,pts,a){const dx=x-LU[0],dy=DECK-250,l=Math.hypot(dx,dy),ux=dx/l*k*1.25,uy=dy/l*k*.62;c.fillStyle='rgba(22,9,40,'+a+')';c.beginPath();for(let i=0;i<pts.length;i++){const p=pts[i],X=x+p[0]+ux*p[1],Y=DECK+4+uy*p[1];i?c.lineTo(X,Y):c.moveTo(X,Y)}c.closePath();c.fill()}
  function lum(t,c,ix,feu,lan,x){pEns();c.save();
    if(ix!=null)pose(c,sol.col,(.8+.2*Math.sin(t*2.2))*Math.max(0,1-Math.abs(ix)/160),0);
    pose(c,sol.lan,lan*(reduce?1:.94+.06*Math.sin(t*5.1)*Math.sin(t*3.3+1)),x-PX);pose(c,sol.feu,feu,0);c.globalAlpha=1;
    c.beginPath();c.rect(XL,FY,XW,NY-FY);c.clip();ombre(c,x,.74,OMB_V,.5*(1-.4*feu));if(ix!=null)ombre(c,BX+ix-34,.55,OMB_C,.46);c.restore()}
  /* brume entre le lointain et le pont : 2 bandes de 9 bouffées, tirées une fois, seul le décalage x bouge ; t en [0,1[ (fixe si mouvement réduit) */
  const mistBand=(y,h,a,seed)=>Array.from({length:9},(_,i)=>{const r=rnd(seed+i*7);return{x:r()*1200,y:y+(r()-.5)*h,w:110+r()*190,h:h*.55,a}});
  const MIST=[mistBand(352+DY,56,.34,100),mistBand(396+DY,46,.3,104)];
  /* chaque bande est cuite une fois (motif de 1200, finesse .5 : ce ne sont que des dégradés), puis recopiée décalée ; elle couvre aussi les ailes */
  const MP=1200,MY=[320,364].map(y=>y+DY-30),MH=140;let mb=null;
  function mist(t){pEns();if(!mb)mb=MIST.map((band,bi)=>LB.cacheLayer(MP,MH,q=>{for(const m of band){q.globalAlpha=m.a;for(const d of [-MP,0,MP])q.drawImage(spr.mist,m.x+d-m.w,m.y-MY[bi]-m.h,m.w*2,m.h*2)}},{k:.5}));
    for(let bi=0;bi<2;bi++){let x=((bi?1-t:t)*MP-120)%MP;while(x>XL)x-=MP;for(;x<XR;x+=MP)ctx.drawImage(mb[bi],x,MY[bi],MP,MH)}}
  /* lueur chaude sous les arches, seule (menu, cinématique d'intro) : tgt = contexte cible */
  function archGlow(time,tgt){arches(tgt||ctx,reduce?.9:.9+.1*Math.sin(time*4.2))}
  return{outils:{dalles,rect,poly,FY,NY,LU,LAYER},build,mist,archGlow,sky,front,lum,free(){if(sol)for(const k in sol)LB.mem.zero(sol[k].e);if(mb)mb.forEach(LB.mem.zero);sol=mb=null}};
})();
/* mémoire (LB.mem) : calques du pont (ciel, pont, vignette) libérés pendant la phase III (25 Mo à dpr 2, inutiles au sommet), refaits au prochain accès ;
   accès toujours par pFar() / pBridge() / pVig() */
LB.mem.set('c1-bridge',{uses:['p1','p2','menu','intro'],free:()=>{for(const c of [bgFar,bgBridge,vig])LB.mem.zero(c);bgFar=bgBridge=vig=null;BRD.free()}});
function pEns(){if(!bgFar)buildStatic();else LB.mem.use('c1-bridge')}
const pFar=()=>{pEns();return bgFar},pBridge=()=>{pEns();return bgBridge},pVig=()=>{pEns();return vig};
function buildStatic(){
  BRD.build();
  /* vignette : dégradé doux, cuit au quart de la finesse puis étiré (même image, un quart des octets) */
  vig=LB.cacheLayer(W,H,c=>{const g=c.createRadialGradient(W*.52,H*.5,H*.5,W*.5,H*.52,H*1.02);g.addColorStop(0,'rgba(8,6,30,0)');g.addColorStop(1,'rgba(8,6,30,.62)');c.fillStyle=g;c.fillRect(0,0,W,H)},{round:Math.floor,k:Math.max(.5,LB.dpr/4)});
  LB.mem.use('c1-bridge');
}
