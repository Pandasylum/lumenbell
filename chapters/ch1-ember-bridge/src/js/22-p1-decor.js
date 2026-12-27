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
  function ridge(c,base,amp,seed,col,k){const r=rnd(seed),p=new Path2D();p.moveTo(XL,H+30);if(XL<0){const q=rnd(seed+500);let xx=XL,yy=base+(q()-.6)*amp*2;p.lineTo(XL,yy);while(xx<-22){const st=Math.min(22+q()*46,-xx),ny=xx+st>=0?base:base+(q()-.6)*amp*2.6;p.quadraticCurveTo(xx+st*.55,(yy+ny)/2+(q()-.35)*10,xx+st,ny);xx+=st;yy=ny}p.lineTo(0,base)}let y=base,x=0;p.lineTo(0,y);while(x<XR){const st=22+r()*46,ny=base+(r()-.6)*amp*2.6;p.quadraticCurveTo(x+st*.55,(y+ny)/2+(r()-.35)*10,x+st,ny);x+=st;y=ny}p.lineTo(XR+40,H+30);p.closePath();c.fillStyle=col;c.fill(p);
    c.save();c.clip(p);B(c,null,[XL,base-amp*1.4,XW,amp*2.4],24,'rgba(255,196,180,'+(.07*k)+')',seed*3,.16,amp*2.6,4);B(c,null,[XL,base+amp*.4,XW,amp*4],26,'rgba(14,6,24,'+(.16*k)+')',seed*5,.12,amp*3.2,8);
    c.strokeStyle='rgba(255,204,180,'+(.3*k)+')';c.lineWidth=2.2;c.stroke(p);c.restore();return p}
  const LU=K.lune,RANGS=[FY,383,392,403,417,433,NY];               /* lune : [x, y, rayon] ; rangées de dalles du tablier */
  /* dalles du tablier : cb(quad, centre x, centre y, rangée) */
function dalles(cb){for(let j=0;j<RANGS.length-1;j++){const y0=RANGS[j],y1=RANGS[j+1],pas=58+j*9;
  for(let x=-((j*37)%pas)-pas*Math.ceil(3-XL*2.4/pas);x<XR+pas*Math.ceil(3-XL*2.4/pas);x+=pas){const a=fx(x,y0),b=fx(x+pas,y0),d=fx(x+pas,y1),e=fx(x,y1),m=(a+b+d+e)/4;
    if(m<XL-60||m>XR+60)continue;cb([[a+1,y0+1],[b-1,y0+1],[d-1.5,y1-1],[e+1.5,y1-1]],m,(y0+y1)/2,j)}}}
  /* crête du jeu, éclairée : la même ligne décalée laisse un versant clair du côté de la lune, puis un versant d'ombre */
function cretes(c,base,amp,seed,cols,k){const [lit,mid,sh]=cols,p=ridge(c,base,amp,seed,lit,0);c.save();c.clip(p);
  c.save();c.translate(-amp*.62,amp*.2);c.fillStyle=mid;c.fill(p);c.restore();c.save();c.translate(-amp*1.7,amp*.75);c.fillStyle=sh;c.fill(p);c.restore();
  B(c,null,[XL,base-amp,XW,amp*3],46,'rgba(255,206,180,'+.09*k+')',seed*3,.5,amp*1.5,3);B(c,null,[XL,base-amp*.4,XW,amp*3.4],46,'rgba(20,10,40,'+.13*k+')',seed*5,.45,amp*1.8,5);
  c.strokeStyle='rgba(255,220,192,'+.55*k+')';c.lineWidth=2;c.stroke(p);c.restore()}
  const TOUR=(()=>{const q=new Path2D();q.addPath(spirePath(112,112,27),new DOMMatrix([1,0,0,1,0,DY]));return q})();   /* la tour, pour que les nuages passent derrière */
  const CIEL=new Path2D();CIEL.rect(XL,0,XW,H);CIEL.addPath(TOUR);
  function build(){
    /* ---- lointain : ciel, lune peinte, crêtes à liseré, tours de l'ordre en volume, cheminées de la Fonderie ---- */
    bgFar=LB.ailes.layer(W,H,c=>{const r=rnd(5),L=LU;
      c.fillStyle=lg(c,0,0,0,392,[[0,'#0b1130'],[.3,'#20244e'],[.55,'#46335f'],[.76,'#7e4a63'],[.92,'#b8736b'],[1,'#cd8d76']]);c.fillRect(XL,0,XW,H);
      /* ciel brossé : longues touches presque plates, chaudes près de l'horizon, froides en haut */
      B(c,null,[XL-60,20,XW+60,130],30,'rgba(96,112,200,.05)',41,-.06,260,16);B(c,null,[XL-60,130,XW+60,130],34,'rgba(214,130,150,.07)',43,-.05,240,13);B(c,null,[XL-60,230,XW+60,110],30,'rgba(255,196,158,.1)',47,-.03,220,9);
      for(let i=0;i<150;i++){const x=XL+r()*XW,y=r()*r()*220;c.fillStyle='rgba(255,238,220,'+(.15+r()*.6)+')';c.fillRect(x,y,r()<.9?1:2,1)}
      /* lune : disque mat, mers peintes, bord clair ; pas de halo additif */
      const m=new Path2D();m.arc(L[0],L[1],L[2],0,TAU);
      colGlow(c,L[0],L[1],L[2]*1.7,'214,140,120',.2);
      c.fillStyle=lg(c,0,L[1]-L[2],0,L[1]+L[2],[[0,'#e6c09f'],[.55,'#cf9a86'],[1,'#ad6f72']]);c.fill(m);
      c.save();c.clip(m);[[-.4,-.3,.34,.24,.3],[-.1,-.52,.2,.12,0],[.3,-.2,.26,.2,.5],[-.52,.22,.2,.26,.1],[.05,.28,.3,.17,-.2],[.5,.34,.18,.22,.4],[-.18,.62,.24,.1,0],[.62,-.12,.1,.16,0]].forEach(([x,y,a,b,q],i)=>{c.fillStyle=i%2?'rgba(178,112,112,.34)':'rgba(166,100,110,.4)';c.beginPath();c.ellipse(L[0]+x*L[2],L[1]+y*L[2],a*L[2],b*L[2],q,0,TAU);c.fill();});
      B(c,null,[L[0]-L[2],L[1]-L[2],L[2]*2,L[2]*2],120,'rgba(255,230,200,.13)',9,-.35,54,9);B(c,null,[L[0]-L[2],L[1],L[2]*2,L[2]],70,'rgba(150,84,104,.13)',19,-.35,60,10);
      c.strokeStyle='rgba(255,240,216,.75)';c.lineWidth=3;c.beginPath();c.arc(L[0],L[1],L[2]-1.5,3.4,5.9);c.stroke();c.restore();
      /* bancs de nuages mats, du plus lointain au plus proche */
      banc(c,268,262,420,58,11,'#5d3f66','#b27a7a','rgba(66,42,84,.55)',L);banc(c,905,262,300,64,23,'#6b4567','#c08a7e','rgba(66,42,84,.55)',L);if(XL<0)banc(c,XL+40,240,240,50,31,'#54395f','#96666c','rgba(50,34,76,.55)',L);
      c.translate(0,DY);
      cretes(c,316,28,3,['#c58c80','#96637a','rgba(118,74,108,.55)'],.8);
      c.fillStyle=lg(c,0,300,0,372,[[0,'rgba(226,150,128,0)'],[1,'rgba(226,150,128,.62)']]);c.fillRect(XL,296,XW,90);
      const tour=(x,top,w,col,a,k)=>{const p=spirePath(x,top,w);c.fillStyle=col;c.fill(p);c.save();c.clip(p);
        rect(c,x+w*.2,top,w*1.2,420-top,'rgba(255,186,160,'+(.2*k)+')');rect(c,x+w*.6,top,w*.7,420-top,'rgba(255,214,184,'+(.34*k)+')');rect(c,x-w*1.3,top,w*.75,420-top,'rgba(14,8,34,'+(.4*k)+')');
        if(k>.8){B(c,null,[x-w,top+60,w*2,250],60,'rgba(12,6,26,.2)',21,0,14,4);B(c,null,[x+w*.1,top+60,w,250],46,'rgba(255,206,176,.2)',27,0,11,3.4)}
        for(let y=top+66;y<420;y+=w*.52){rect(c,x-w*1.3,y,w*2.6,1,'rgba(12,6,22,'+(.3*k)+')');for(let i=0;i<3;i++)rect(c,x-w+((y*7+i*11)%(w*2)),y,1,w*.52,'rgba(12,6,22,'+(.2*k)+')')}
        rect(c,x-w*1.3,top+56,w*2.6,2,'rgba(255,222,196,'+(.6*k)+')');rect(c,x-w*1.3,top+61,w*2.6,4,'rgba(10,4,20,'+(.5*k)+')');c.restore();
        c.strokeStyle='rgba(255,222,192,'+(.7*k)+')';c.lineWidth=1.6;c.beginPath();c.moveTo(x+1,top+3);c.quadraticCurveTo(x+w*.17,top+22,x+w*.55,top+42);c.lineTo(x+w*1.13,top+56);c.moveTo(x+w*.79,top+64);c.lineTo(x+w*.98,418);c.stroke();
        c.fillStyle='rgba(255,196,120,'+a*.3+')';c.beginPath();c.arc(x,top+84,13,0,TAU);c.fill();c.fillStyle='rgba(255,214,150,'+(a+.25)+')';c.fill(P('M'+(x-4)+' '+(top+96)+'V'+(top+80)+'Q'+x+' '+(top+70)+' '+(x+4)+' '+(top+80)+'V'+(top+96)+'Z'))};
      tour(432,232,9,'#8d5a70',.2,.6);if(XR>W+60)tour(W+58,262,7,'#8d5a70',.12,.5);
      {const x0=128,x1=436,y=322,n=9,w=(x1-x0)/n;rect(c,x0,y,x1-x0,60,'#6e4664');for(let i=0;i<n;i++){const a=x0+i*w+w*.16,b=x0+(i+1)*w-w*.16;c.fillStyle='#c07c74';c.beginPath();c.moveTo(a,400);c.lineTo(a,y+9+w*.34);c.quadraticCurveTo((a+b)/2,y+6-w*.1,b,y+9+w*.34);c.lineTo(b,400);c.fill();rect(c,b-1.6,y+9+w*.34,1.6,60,'rgba(255,214,186,.5)')}rect(c,x0,y,x1-x0,2,'rgba(255,222,196,.7)');rect(c,x0,y+4,x1-x0,1.4,'rgba(30,14,44,.4)')}
      cretes(c,354,23,8,['#96606e','#64405f','rgba(74,46,80,.6)'],.9);
      tour(112,112,27,'#3a2a50',.5,1);
      [[196,328,7],[222,334,5]].forEach(([x,y,w])=>{poly(c,[[x-w,400],[x-w*.7,y],[x+w*.7,y],[x+w,400]],'#4a2f4e');rect(c,x-w*.9,y-3,w*1.8,4,'#5e3c5a');rect(c,x+w*.25,y,w*.4,60,'rgba(255,210,186,.4)')});
      c.fillStyle=lg(c,0,338,0,392,[[0,'rgba(196,120,122,0)'],[1,'rgba(196,120,122,.5)']]);c.fillRect(XL,338,XW,56);
      cretes(c,390,17,13,['#6d465f','#3c294a','rgba(40,27,56,.6)'],.9);
    },LAYER);
    /* ---- le pont : parapet du fond (dessus, face, créneaux, brèches), pylônes, tablier en fuite, rebord proche, mur à arches, avant-plan ---- */
    bgBridge=LB.ailes.layer(W,H,c=>{const r=rnd(17);
      /* parapet du fond : face 356..FY, dessus éclairé 351..356 ; deux brèches */
      const BRE=[[404,452],[826,858]],inB=x=>BRE.some(b=>x>b[0]-6&&x<b[1]+6);
      rect(c,XL,356,XW,FY-356,'#2e1f38');
      for(let x=XL-8;x<XR;x+=26+r()*16){const w=22+r()*14;rect(c,x+1,358,w-2,8,r()<.5?'rgba(150,100,130,.16)':'rgba(14,8,22,.26)');rect(c,x+9,367,w-2,8,r()<.5?'rgba(150,100,130,.12)':'rgba(14,8,22,.24)')}
      rect(c,XL,351,XW,5,'#6a465c');rect(c,XL,351,XW,1.5,'rgba(255,206,176,.42)');rect(c,XL,FY-2,XW,2,'rgba(10,4,18,.5)');
      /* créneaux : face, dessus, flanc tourné vers le point de fuite */
      for(let x=10-62*Math.ceil(-XL/62);x<XR;x+=62){if(inB(x)||inB(x+30)||PYL.some(p=>Math.abs(x+15-p[0])<34))continue;const h=13+r()*3,w=30,s=x+15<VP[0]?1:-1,ch=r()<.3;
        const face=ch?[[x,351],[x,351-h+4],[x+8,351-h],[x+w-9,351-h+1],[x+w,351-h+7],[x+w,351]]:[[x,351],[x,351-h],[x+w,351-h],[x+w,351]];
        poly(c,face,'#33223e');poly(c,s>0?[[x+w,351],[x+w,351-h+(ch?7:0)],[x+w+4,351-h+2+(ch?7:0)],[x+w+4,351]]:[[x,351],[x,351-h+(ch?4:0)],[x-4,351-h+2+(ch?4:0)],[x-4,351]],s>0?'#1c1226':'#49304e');
        rect(c,x+(ch?8:0),351-h,w-(ch?17:0),2,'rgba(255,206,176,.5)');rect(c,x+3,351-h+5,w-6,1,'rgba(12,6,22,.3)')}
    },LAYER);
    /* les brèches découpent vraiment le parapet : on les vide (le lointain et la brume passent au travers) */
    {const q=bgBridge.getContext('2d');q.save();q.globalCompositeOperation='destination-out';q.fillStyle='#000';const k=LB.ailes.k(bgBridge),ox=-XL*k;q.setTransform(k,0,0,k,ox,0);
      [[404,452],[826,858]].forEach(([a,b])=>{q.beginPath();[[a,349],[a+5,362],[a+14,367],[b-16,369],[b-6,361],[b,349]].forEach((p,i)=>i?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));q.closePath();q.fill()});q.restore();
      q.setTransform(k,0,0,k,ox,0);bridge2(q);lune(q)}
    const nu=(col,lit,sh,s)=>LB.cacheLayer(340,110,q=>{cumulus(q,170,76,290,64,s,col,lit,sh,[400,-60]);q.globalCompositeOperation='destination-out';q.fillStyle=lg(q,0,58,0,86,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,58,340,60)},{k:1.5});
    spr={cl:[nu('#4d3860','#a87580','rgba(30,18,54,.3)',3),nu('#5b3f64','#c98f86','rgba(30,18,54,.3)',8)],wisp:puff('214,170,176'),mist:puff('238,168,146'),
      glow:LB.cacheLayer(128,128,c=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,150,60,1)');g.addColorStop(.4,'rgba(255,110,40,.4)');g.addColorStop(1,'rgba(255,90,30,0)');c.fillStyle=g;c.fillRect(0,0,128,128)},{k:1})};
    /* lumières posées au sol, dalle par dalle (aplats, trois tons) : cuites une fois, recopiées avec une opacité par lum() */
    const S=K.sol;sol={};for(const k in S)sol[k]=nappe(dalles,S[k].x,DECK+3,S[k].rx,S[k].ry,S[k].cols,{y0:FY,y1:NY});
  }
  function bridge2(c){const r=rnd(29);
    /* pylônes du fond : fût à assises (face + flanc vers le point de fuite), chapiteau, potence et cage de lanterne éteinte */
    PYL.forEach(([x,m])=>{const w=15,top=258,s=x<VP[0]?1:-1;
      poly(c,[[x-w,FY+2],[x-w+2,top],[x+w-2,top],[x+w,FY+2]],'#2c1d38');
      poly(c,s>0?[[x+w,FY+2],[x+w-2,top],[x+w+7,top+3],[x+w+9,FY+2]]:[[x-w,FY+2],[x-w+2,top],[x-w-7,top+3],[x-w-9,FY+2]],m===s?'#5a3c54':'#170e20');
      for(let y=top+12;y<FY;y+=13){rect(c,x-w,y,w*2,1,'rgba(10,4,18,.45)');rect(c,x-w+((y*5)%20)+4,y,1,13,'rgba(10,4,18,.3)')}
      rect(c,m>0?x+w-4:x-w+1,top,3,FY-top,'rgba(255,206,176,.36)');rect(c,m>0?x-w:x+w-9,top,9,FY-top,'rgba(8,4,16,.3)');
      poly(c,[[x-w-5,top],[x-w-3,top-8],[x+w+3,top-8],[x+w+5,top]],'#3e2a48');rect(c,x-w-3,top-8,w*2+6,2,'rgba(255,206,176,.5)');
      poly(c,[[x-9,top-8],[x-6,top-24],[x+6,top-24],[x+9,top-8]],'#2c1d38');poly(c,[[x-11,top-24],[x,top-38],[x+11,top-24]],'#231630');rect(c,x-11,top-25,22,2,'rgba(255,206,176,.4)');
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
    [[412,381,5],[426,384,3.5],[441,380,4],[452,387,2.6],[834,381,4],[850,384,3]].forEach(([x,y,s],i)=>{poly(c,[[x-s,y],[x-s*.5,y-s*.9],[x+s*.6,y-s*.8],[x+s,y]],'#2a1b34');poly(c,[[x-s*.5,y-s*.9],[x+s*.6,y-s*.8],[x+s*.2,y-s*.4]],'rgba(255,206,176,.4)')});
    /* rebord proche : dessus clair, face, larmier sombre */
    rect(c,XL,NY,XW,4,'#8a6076');rect(c,XL,NY,XW,1.5,'rgba(255,214,186,.55)');rect(c,XL,NY+4,XW,9,'#523650');rect(c,XL,NY+13,XW,3,'#150c1e');
    for(let x=XL-10;x<XR;x+=44+r()*40)rect(c,x,NY+4,1.2,9,'rgba(14,6,22,.5)');
    /* mur : maçonnerie, arches à claveaux (intérieur sombre, la lueur vit en direct) */
    const WY=NY+16;c.fillStyle=lg(c,0,WY,0,H,[[0,'#392640'],[1,'#120a18']]);c.fillRect(XL,WY,XW,H-WY);
    let y=WY+2;for(let row=0;row<5;row++){let x=XL-r()*50;const h=14+r()*4;while(x<XR){const w=30+r()*52;c.fillStyle='rgba('+(r()<.5?'150,100,130':'20,10,28')+','+(.1+r()*.2)+')';c.beginPath();c.roundRect(x+1.5,y+1.5,w-3,h-3,3);c.fill();x+=w}y+=h}
    ARCH_P.forEach(t=>{c.fillStyle=lg(c,0,WY+8,0,H,[[0,'#10071a'],[.6,'#3a1424'],[1,'#5a1c20']]);c.fill(t)});
    ARCH.forEach(p=>{const f=u=>{const v=1-u;return[0,1].map(k=>v*v*v*p[0][k]+3*v*v*u*p[1][k]+3*v*u*u*p[2][k]+u*u*u*p[3][k])};
      for(let i=0;i<13;i++){const u0=.02+i*.074,u1=u0+.068,a=f(u0),b=f(u1),n=(q,k)=>{const d=f(Math.min(1,k+.01)),e=f(Math.max(0,k-.01)),dx=d[0]-e[0],dy=d[1]-e[1],l=Math.hypot(dx,dy);return[q[0]+dy/l*14,q[1]-dx/l*14]},a2=n(a,u0),b2=n(b,u1);
        c.fillStyle=['#6a4050','#5a364a','#774a56'][r()*3|0];c.beginPath();c.moveTo(...a);c.lineTo(...a2);c.lineTo(...b2);c.lineTo(...b);c.fill();
        c.strokeStyle='rgba(255,196,150,.3)';c.lineWidth=1;c.beginPath();c.moveTo(...a2);c.lineTo(...b2);c.stroke();
        c.strokeStyle='rgba(255,130,60,.5)';c.lineWidth=1.6;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()}});
    /* piles entre les arches : contreforts en saillie (face claire en haut, flanc vers le point de fuite) */
    [[365,1],[663,-1]].concat(LB.ailes.X?[[67,1],[961,-1]]:[]).forEach(([x,s])=>{poly(c,[[x-17,WY],[x+17,WY],[x+22,H],[x-22,H]],'#3c2844');poly(c,s>0?[[x+17,WY],[x+24,WY+3],[x+30,H],[x+22,H]]:[[x-17,WY],[x-24,WY+3],[x-30,H],[x-22,H]],'#1a0f22');rect(c,x-17,WY,34,2,'rgba(255,200,170,.3)');for(let yy=WY+14;yy<H;yy+=15)rect(c,x-20,yy,40,1,'rgba(12,6,22,.4)')});
  }
  /* la lune sur le pont (cuit par-dessus bgBridge) : dalles éclairées selon leur distance à la lune, ombres des créneaux et des pylônes vers nous, arches en volume, merlons de l'avant-plan */
  function lune(c){const L=LU,r=rnd(83),hz=250;
    /* le parapet prend la lune sur ses dessus et projette son ombre crénelée vers nous */
    c.save();c.globalCompositeOperation='source-atop';
    c.save();c.beginPath();c.rect(XL,FY,XW,NY-FY);c.clip();
    dalles((q,x,y,j)=>{const d=Math.abs(x-L[0])/(300+j*26),k=Math.max(0,1-d),v=r();poly(c,q,k>.72?'rgba(244,178,150,'+(.30+.1*v)+')':k>.42?'rgba(232,160,146,'+(.2+.08*v)+')':k>.14?'rgba(206,140,146,'+(.11+.06*v)+')':'rgba(24,14,46,'+(.1+.12*v)+')');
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
    {const g=c.createLinearGradient(L[0]-420,0,L[0]+420,0);[[0,0],[.3,.35],[.5,.8],[.7,.35],[1,0]].forEach(([u,a])=>g.addColorStop(u,'rgba(255,228,198,'+a+')'));c.fillStyle=g;c.fillRect(XL,351,XW,2.4);c.fillRect(XL,NY,XW,2.4)}
    /* mur : touches de pinceau sur les pierres, bas noyé dans le bleu */
    B(c,null,[XL,NY+18,XW,H-NY-18],240,'rgba(150,100,140,.11)',71,.03,30,6);B(c,null,[XL,NY+22,XW,H-NY-22],200,'rgba(12,6,30,.2)',73,.03,36,7);
    ARCH_P.forEach((t,i)=>{const p=ARCH[i],cx=(p[0][0]+p[3][0])/2;c.save();c.clip(t);   /* arches : épaisseur de la voûte, puis le feu de la Fonderie en trois aplats */
      c.fillStyle='#190b20';c.fillRect(cx-140,NY,280,H-NY);c.translate(cx,H+44);c.scale(.85,.85);c.translate(-cx,-(H+44));c.fillStyle=lg(c,0,NY+20,0,H+20,[[0,'#2a0f20'],[.5,'#5c2024'],[1,'#a8461f']]);c.fill(t);
      c.strokeStyle='rgba(255,150,84,.55)';c.lineWidth=2.2;c.stroke(t);c.restore()});
    c.restore();
    /* avant-plan : merlons brisés du parapet proche, en volume (dessus de lune, face, flanc), indigo et non noirs */
    const bloc=(p,x0,s)=>{c.save();c.translate(x0,0);c.scale(s,1);poly(c,[[-6,H+4],[-6,440],[34,436],[52,450],[60,470],[80,478],[88,H+4]],'#1d1330');
      poly(c,[[-6,440],[34,436],[52,450],[40,455],[26,447],[-6,449]],'#8a5f74');poly(c,[[60,470],[80,478],[74,484],[54,477]],'#6d4a66');poly(c,[[34,436],[52,450],[60,470],[80,478],[88,H+4],[66,H+4],[52,488],[40,455]],'#30203f');
      c.fillStyle='rgba(10,5,24,.5)';[[4,466,30,1.6],[-4,490,46,1.6],[14,516,40,1.6]].forEach(q=>c.fillRect(...q));c.fillRect(20,467,1.6,23);c.fillRect(34,491,1.6,25);
      c.strokeStyle='rgba(255,226,198,.7)';c.lineWidth=1.6;c.beginPath();c.moveTo(-6,440);c.lineTo(34,436);c.lineTo(52,450);c.moveTo(60,470);c.lineTo(80,478);c.stroke();c.restore()};
    bloc(0,XL,1);bloc(0,XR,-1);
  }
  /* derrière le pont : étoiles qui scintillent, nuages devant la lune, oiseaux, fumée des cheminées, fenêtre et fanion de la tour */
  function sky(t,c){c=c||ctx;
    {const r=rnd(77);c.fillStyle='#fff0dc';for(let i=0;i<K.stars.n;i++){const x=r()*W,y=r()*r()*150,f=K.stars.f[0]+r()*K.stars.f[1];c.globalAlpha=.2+.6*(.5+.5*Math.sin(t*f+i*2.1));c.fillRect(x,y,2,2)}c.globalAlpha=1}
    c.save();c.clip(CIEL,'evenodd');   /* les nuages passent derrière la tour */
    K.clouds.forEach(([y,w,v,a,k],i)=>{const h=w*.32,span=XW+w*1.3,x=XL+span-((i*span*.52+span*.12+t*v)%span)-w*1.15;c.globalAlpha=a;c.drawImage(spr.cl[k],x,y-h*.6,w,h)});c.restore();c.globalAlpha=1;
    if(!reduce)oiseaux(c,K.birds,t,'rgba(28,16,44,.9)');
    c.save();c.beginPath();c.rect(0,0,W,350);c.clip();for(const m of [0,1])K.smoke.forEach((s,j)=>{for(let i=0;i<9;i++){const v=((t/17+i/9+j*.3)%1),R=(4+v*20)*Math.min(1,v*5)*(1-v*v),x=s.x-54*Math.pow(v,1.4)+Math.sin(t*.6+i*2)*3*v,y=s.y-v*(j?66:92);
      c.fillStyle=m?'#6f4d6b':'#5a3e62';c.beginPath();m?c.ellipse(x+R*.4,y-R*.32,R*.7,R*.5,0,0,TAU):c.ellipse(x,y,R*1.25,R,0,0,TAU);c.fill()}});c.restore();   /* fumée mate, pleine : elle s'éteint en rapetissant */
    const w=.5+.5*Math.sin(t*K.win.f)*Math.sin(t*K.win.f*2.7+1);c.fillStyle='rgba(255,236,190,'+(K.win.a*w)+')';c.fillRect(108,192+DY,8,16);
    c.strokeStyle='#1c1226';c.lineWidth=1.2;c.beginPath();c.moveTo(112,112+DY);c.lineTo(112,96+DY);c.stroke();fanion(c,112,96+DY,K.flag,t,0,'#7d5068')}
  /* devant le pont : lueur des arches (celle d'avant, déplacée), braises qui montent des arches, chaînes et fanions des pylônes, cendre qui glisse sur le tablier, ombres au sol */
  function arches(c,h){ARCH.forEach((p,i)=>{c.save();c.clip(ARCH_P[i]);c.globalCompositeOperation='screen';c.globalAlpha=.55*h;const cx=(p[0][0]+p[3][0])/2;c.drawImage(spr.glow,cx-150,H-96,300,190);c.restore()})}
  function front(t,c,menu){c=c||ctx;if(!menu)arches(c,reduce?.9:.9+.1*Math.sin(t*4.2));
    PYL.forEach(([x],i)=>{const s=x<VP[0]?1:-1,top=258;c.strokeStyle='#1c1226';c.lineWidth=1.3;c.beginPath();c.moveTo(x,top-38);c.lineTo(x,top-56);c.stroke();fanion(c,x,top-56,K.flag,t,2+i*1.7,'#7d5068');
      const sw=Math.sin(t*K.chain.f+i*2)*K.chain.amp,x0=x-s*3;fdCuite(c,'pylone',x0,top+60,-Math.atan(sw/46),[-18,-14,36,80],g=>fdPend(g,[[0,0],[0,18],[0,36],[0,46]],4.2,'#3a2540','rgba(255,216,186,.6)'))});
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
LB.mem.set('c1-bridge',{uses:['p1','p2','menu'],free:()=>{for(const c of [bgFar,bgBridge,vig])LB.mem.zero(c);bgFar=bgBridge=vig=null;BRD.free()}});
function pEns(){if(!bgFar)buildStatic();else LB.mem.use('c1-bridge')}
const pFar=()=>{pEns();return bgFar},pBridge=()=>{pEns();return bgBridge},pVig=()=>{pEns();return vig};
function buildStatic(){
  BRD.build();
  /* vignette : dégradé doux, cuit au quart de la finesse puis étiré (même image, un quart des octets) */
  vig=LB.cacheLayer(W,H,c=>{const g=c.createRadialGradient(W*.52,H*.5,H*.5,W*.5,H*.52,H*1.02);g.addColorStop(0,'rgba(8,6,30,0)');g.addColorStop(1,'rgba(8,6,30,.62)');c.fillStyle=g;c.fillRect(0,0,W,H)},{round:Math.floor,k:Math.max(.5,LB.dpr/4)});
  LB.mem.use('c1-bridge');
}
