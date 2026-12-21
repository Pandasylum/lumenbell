/* ---------- static layers ---------- */
let bgFar,bgBridge,vig; /* calques hors écran, créés une fois par buildStatic (LB.cacheLayer ; taille tronquée comme avant : round:Math.floor) */
const LAYER={round:Math.floor};
/* Décor du pont (phase I), refait en volume le 18 décembre (planche docs/planches/c1-decors-vivants.html, méthode dans 21-decor-kit.js).
   Le pont est vu de trois quarts haut : dessus du tablier visible, dalles en fuite, les deux combattants au milieu (pieds à DECK, entre le bord loin K.far et le bord proche K.near).
   Fixe : bgFar (ciel, lune peinte, crêtes à liseré, tour de l'ordre, viaduc, cheminées de la Fonderie), bgBridge (parapet à créneaux et brèches, pylônes, tablier, rebord, mur à arches, avant-plan).
   En direct, léger : sky() derrière le pont (étoiles, nuages devant la lune, oiseaux, fumée, fenêtre, fanion), mist(), front() devant (lueur et braises des arches, fanions et chaînes des pylônes,
   cendre qui glisse, ombres au sol). Mouvement réduit : horloge à 0. */
const BRD=(()=>{
  const {TAU,rnd,P,B,lg,rect,poly,nuage,puff,nuages,fanion,oiseaux}=DK,K=DK.T.p1,VP=K.vp,FY=K.far,NY=K.near,DY=DECK-424,XL=LB.ailes.XL,XR=LB.ailes.XR,XW=XR-XL;   /* XL..XR : largeur du décor (ailes du paysage mobile, LB.ailes) */
  let spr=null;
  const fx=(x,y)=>VP[0]+(x-VP[0])*(y-VP[1])/(NY-VP[1]);            /* fuite : x donné au bord proche, ramené à la hauteur y */
  const ARCH=[[[112,584],[146,455],[296,452],[322,584]],[[408,584],[438,452],[592,454],[620,584]],[[706,584],[742,452],[890,457],[908,584]]];
  if(LB.ailes.X)ARCH.push(ARCH[0].map(([x,y])=>[x-298,y]),ARCH[2].map(([x,y])=>[x+298,y]));   /* arches des ailes, même pas que le mur */
  const archP=p=>{const t=new Path2D();t.moveTo(...p[0]);t.bezierCurveTo(...p[1],...p[2],...p[3]);t.closePath();return t},ARCH_P=ARCH.map(archP);
  const PYL=[[46,1],[914,-1]];                                     /* pylônes : x, côté de la lune (flanc éclairé) */
  const spirePath=(x,top,w)=>P('M'+(x-w)+' 420L'+(x-w*.78)+' '+(top+62)+'L'+(x-w*1.15)+' '+(top+56)+'L'+(x-w*.55)+' '+(top+42)+'Q'+(x-w*.15)+' '+(top+22)+' '+x+' '+top+'Q'+(x+w*.15)+' '+(top+22)+' '+(x+w*.55)+' '+(top+42)+'L'+(x+w*1.15)+' '+(top+56)+'L'+(x+w*.78)+' '+(top+62)+'L'+(x+w)+' 420Z');
  function ridge(c,base,amp,seed,col,k){const r=rnd(seed),p=new Path2D();p.moveTo(XL,H+30);if(XL<0){const q=rnd(seed+500);let xx=XL,yy=base+(q()-.6)*amp*2;p.lineTo(XL,yy);while(xx<-22){const st=Math.min(22+q()*46,-xx),ny=xx+st>=0?base:base+(q()-.6)*amp*2.6;p.quadraticCurveTo(xx+st*.55,(yy+ny)/2+(q()-.35)*10,xx+st,ny);xx+=st;yy=ny}p.lineTo(0,base)}let y=base,x=0;p.lineTo(0,y);while(x<XR){const st=22+r()*46,ny=base+(r()-.6)*amp*2.6;p.quadraticCurveTo(x+st*.55,(y+ny)/2+(r()-.35)*10,x+st,ny);x+=st;y=ny}p.lineTo(XR+40,H+30);p.closePath();c.fillStyle=col;c.fill(p);
    c.save();c.clip(p);B(c,null,[XL,base-amp*1.4,XW,amp*2.4],24,'rgba(255,196,180,'+(.07*k)+')',seed*3,.16,amp*2.6,4);B(c,null,[XL,base+amp*.4,XW,amp*4],26,'rgba(14,6,24,'+(.16*k)+')',seed*5,.12,amp*3.2,8);
    c.strokeStyle='rgba(255,204,180,'+(.3*k)+')';c.lineWidth=2.2;c.stroke(p);c.restore();return p}
  function build(){
    /* ---- lointain : ciel, lune peinte, crêtes à liseré, tours de l'ordre en volume, cheminées de la Fonderie ---- */
    bgFar=LB.ailes.layer(W,H,c=>{const r=rnd(5);
      c.fillStyle=lg(c,0,0,0,400,[[0,'#0d1229'],[.35,'#27264a'],[.62,'#55345a'],[.82,'#85485a'],[1,'#a85a5e']]);c.fillRect(XL,0,XW,H);
      B(c,null,[0,120,W,230],16,'rgba(255,190,170,.035)',41,.03,210,7);
      for(let i=0;i<130;i++){const x=r()*W,y=r()*r()*230;c.fillStyle='rgba(255,235,215,'+(.15+r()*.6)+')';c.fillRect(x,y,r()<.9?1:2,1)}
      {const q=rnd(55);for(let i=0;i<Math.round(130*(XW-W)/W);i++){const x=q()*(XW-W),y=q()*q()*230;c.fillStyle='rgba(255,235,215,'+(.15+q()*.6)+')';c.fillRect(x<-XL?XL+x:W+x+XL,y,q()<.9?1:2,1)}}   /* étoiles des ailes */
      c.translate(0,DY);
      colGlow(c,662,196,330,'200,120,96',.28);
      const moon=new Path2D();moon.arc(662,196,142,0,TAU);c.fillStyle=lg(c,0,54,0,338,[[0,'#d6a692'],[.6,'#b27a7c'],[1,'#8c5672']]);c.fill(moon);
      c.save();c.clip(moon);c.fillStyle='rgba(134,84,108,.3)';[[-.42,-.28,.3],[.28,.06,.22],[-.1,.4,.2],[.2,-.5,.12],[.55,.42,.14]].forEach(([x,y,s])=>{c.beginPath();c.ellipse(662+x*142,196+y*142,s*142,s*100,.4,0,TAU);c.fill()});
      c.strokeStyle='rgba(255,224,200,.5)';c.lineWidth=3;c.beginPath();c.arc(662,196,140.5,3.5,5.4);c.stroke();c.restore();
      B(c,moon,[520,54,284,284],90,'rgba(150,96,110,.3)',9,0,60,9);
      /* tour : même silhouette qu'avant (flèche de l'ordre), en volume : assises, flanc de lune clair, flanc d'ombre, collerette, fenêtre */
      const tour=(x,top,w,col,a,k)=>{const p=spirePath(x,top,w);c.fillStyle=col;c.fill(p);c.save();c.clip(p);
        rect(c,x+w*.2,top,w*1.2,420-top,'rgba(255,190,170,'+(.16*k)+')');rect(c,x+w*.62,top,w*.6,420-top,'rgba(255,214,190,'+(.2*k)+')');rect(c,x-w*1.3,top,w*.75,420-top,'rgba(10,4,20,'+(.34*k)+')');
        for(let y=top+66;y<420;y+=w*.52){rect(c,x-w*1.3,y,w*2.6,1,'rgba(12,6,22,'+(.3*k)+')');for(let i=0;i<3;i++)rect(c,x-w+((y*7+i*11)%(w*2)),y,1,w*.52,'rgba(12,6,22,'+(.2*k)+')')}
        rect(c,x-w*1.3,top+56,w*2.6,2,'rgba(255,214,190,'+(.4*k)+')');rect(c,x-w*1.3,top+61,w*2.6,3,'rgba(10,4,20,'+(.4*k)+')');c.restore();
        colGlow(c,x,top+84,30,'255,205,130',a);c.fillStyle='rgba(255,214,150,'+(a+.2)+')';c.fill(P('M'+(x-4)+' '+(top+96)+'V'+(top+80)+'Q'+x+' '+(top+70)+' '+(x+4)+' '+(top+80)+'V'+(top+96)+'Z'))};
      tour(432,232,9,'#7a4a66',.2,.6);if(XR>W+60)tour(W+58,262,7,'#7a4a66',.12,.5);ridge(c,318,26,3,'#7a4a66',.7);
      /* viaduc lointain qui relie les tours (arches de plus en plus petites vers le fond) */
      {const va=(x0,x1,y,n,col)=>{const w=(x1-x0)/n;rect(c,x0,y,x1-x0,400-y,col);for(let i=0;i<n;i++){const a=x0+i*w+w*.16,b=x0+(i+1)*w-w*.16;          c.fillStyle='#8a5266';c.beginPath();c.moveTo(a,400);c.lineTo(a,y+9+w*.34);c.quadraticCurveTo((a+b)/2,y+6-w*.1,b,y+9+w*.34);c.lineTo(b,400);c.fill()}rect(c,x0,y,x1-x0,1.6,'rgba(255,210,186,.4)');rect(c,x0,y+4,x1-x0,1.2,'rgba(20,8,30,.3)')};
        va(128,436,322,9,'#6a4460')}
      tour(112,112,27,'#3d2b48',.5,1);
      /* cheminées de la Fonderie derrière la seconde crête (leur fumée vit en direct) */
      [[196,328,7],[222,334,5]].forEach(([x,y,w])=>{poly(c,[[x-w,400],[x-w*.7,y],[x+w*.7,y],[x+w,400]],'#4a2f4e');rect(c,x-w*.9,y-3,w*1.8,4,'#5e3c5a');rect(c,x+w*.25,y,w*.4,60,'rgba(255,200,180,.18)')});
      ridge(c,356,22,8,'#58385a',.9);ridge(c,390,16,13,'#3a2745',1);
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
      q.setTransform(k,0,0,k,ox,0);bridge2(q)}
    spr={cl:[nuage('#3a2748','rgba(255,190,170,.26)','rgba(10,4,22,.4)',1),nuage('#46304f','rgba(255,196,176,.22)','rgba(10,4,22,.36)',5)],wisp:puff('214,170,176'),mist:puff('238,168,146'),
      glow:LB.cacheLayer(128,128,c=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,150,60,1)');g.addColorStop(.4,'rgba(255,110,40,.4)');g.addColorStop(1,'rgba(255,90,30,0)');c.fillStyle=g;c.fillRect(0,0,128,128)},{k:1})};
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
      const bx=x+s*30;c.strokeStyle='#150c1e';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(x+s*w,top+26);c.lineTo(bx,top+20);c.moveTo(x+s*w,top+44);c.lineTo(x+s*24,top+22);c.stroke();
      c.lineWidth=1.2;c.beginPath();c.moveTo(bx,top+20);c.lineTo(bx,top+34);c.stroke();
      poly(c,[[bx-6,top+34],[bx,top+29],[bx+6,top+34]],'#150c1e');rect(c,bx-5,top+34,10,13,'rgba(21,12,30,.55)');c.strokeStyle='#150c1e';c.lineWidth=1.3;c.strokeRect(bx-5,top+34,10,13);c.beginPath();c.moveTo(bx,top+34);c.lineTo(bx,top+47);c.stroke();rect(c,bx-6,top+47,12,2.5,'#150c1e');
      rect(c,bx-5,top+34,10,1,'rgba(255,206,176,.4)')});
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
    /* avant-plan : deux moignons du parapet proche, sombres, liseré de braise dessous (plan le plus proche) */
    c.save();c.translate(XL,0);poly(c,[[-4,H+4],[-4,424],[30,420],[40,428],[56,430],[62,446],[78,452],[84,H+4]],'#150c1e');poly(c,[[-4,424],[30,420],[40,428],[56,430],[54,434],[-4,429]],'#4a3250');rect(c,-4,423,34,1.5,'rgba(255,214,186,.5)');c.restore();
    c.save();c.translate(XR-W,0);poly(c,[[884,H+4],[890,450],[906,440],[912,426],[940,420],[964,424],[964,H+4]],'#150c1e');poly(c,[[906,440],[912,426],[940,420],[964,424],[964,429],[914,432]],'#4a3250');rect(c,914,421,50,1.5,'rgba(255,214,186,.5)');c.restore();
  }
  /* derrière le pont : étoiles qui scintillent, nuages devant la lune, oiseaux, fumée des cheminées, fenêtre et fanion de la tour */
  function sky(t,c){c=c||ctx;
    {const r=rnd(77);c.fillStyle='#fff0dc';for(let i=0;i<K.stars.n;i++){const x=r()*W,y=r()*r()*200,f=K.stars.f[0]+r()*K.stars.f[1];c.globalAlpha=.2+.6*(.5+.5*Math.sin(t*f+i*2.1));c.fillRect(x,y,2,2)}c.globalAlpha=1}
    nuages(c,K.clouds,spr.cl,t);
    if(!reduce)oiseaux(c,K.birds,t,'rgba(22,12,34,.85)');
    c.save();c.beginPath();c.rect(0,0,W,350);c.clip();for(const s of K.smoke){LB.fx.fumee(c,s.K,t,s.x,s.y,s.f)}c.restore();c.globalAlpha=1;
    const w=.5+.5*Math.sin(t*K.win.f)*Math.sin(t*K.win.f*2.7+1);c.fillStyle='rgba(255,236,190,'+(K.win.a*w)+')';c.fillRect(108,192+DY,8,16);
    c.strokeStyle='#1c1226';c.lineWidth=1.2;c.beginPath();c.moveTo(112,112+DY);c.lineTo(112,96+DY);c.stroke();fanion(c,112,96+DY,K.flag,t,0,'#6a4a62')}
  /* devant le pont : lueur des arches (celle d'avant, déplacée), braises qui montent des arches, chaînes et fanions des pylônes, cendre qui glisse sur le tablier, ombres au sol */
  function arches(c,h){ARCH.forEach((p,i)=>{c.save();c.clip(ARCH_P[i]);c.globalCompositeOperation='screen';c.globalAlpha=.55*h;const cx=(p[0][0]+p[3][0])/2;c.drawImage(spr.glow,cx-150,H-96,300,190);c.restore()})}
  function front(t,ix,c,menu){c=c||ctx;if(!menu)arches(c,reduce?.9:.9+.1*Math.sin(t*4.2));
    PYL.forEach(([x],i)=>{const s=x<VP[0]?1:-1,top=258;c.strokeStyle='#1c1226';c.lineWidth=1.3;c.beginPath();c.moveTo(x,top-38);c.lineTo(x,top-56);c.stroke();fanion(c,x,top-56,K.flag,t,2+i*1.7,'#6a4a62');
      const sw=Math.sin(t*K.chain.f+i*2)*K.chain.amp,x0=x-s*15;fdChaine(c,[[x0,top+60],[x0,top+78],[x0+sw*.5,top+96],[x0+sw,top+112]],6,4.2,'#3a2540','rgba(255,206,176,.4)')});
    if(!menu){c.fillStyle='rgba(14,6,22,.34)';c.beginPath();c.ellipse(PX+4,DECK+5,50,7,0,0,TAU);c.fill();c.beginPath();c.ellipse(BX+ix-10,DECK+7,150,12,0,0,TAU);c.fill()}
    for(let i=0;i<K.wisps.length;i++){const [y,w,sp,a]=K.wisps[i],span=W+w*2,x=span-((i*span*.41+t*sp)%span)-w;c.globalAlpha=a;c.drawImage(spr.wisp,x-w/2,y-9,w,18)}c.globalAlpha=1;
    if(!reduce)ARCH.forEach((p,i)=>LB.fx.braises(c,K.sparks,t+i*1.3,(p[0][0]+p[3][0])/2,H-6,.9,2.5,31+i));c.globalAlpha=1}
  /* brume entre le lointain et le pont : 2 bandes de 9 bouffées, tirées une fois, seul le décalage x bouge ; t en [0,1[ (fixe si mouvement réduit) */
  const mistBand=(y,h,a,seed)=>Array.from({length:9},(_,i)=>{const r=rnd(seed+i*7);return{x:r()*1200,y:y+(r()-.5)*h,w:110+r()*190,h:h*.55,a}});
  const MIST=[mistBand(352+DY,56,.34,100),mistBand(396+DY,46,.3,104)];
  function mist(t){ctx.save();MIST.forEach((band,bi)=>{const off=bi?1-t:t;band.forEach(m=>{const x=((m.x+off*1200)%1200)-120,w=m.w*2,h=m.h*2;ctx.globalAlpha=m.a;ctx.drawImage(spr.mist,x-w/2,m.y-h/2,w,h)})});ctx.restore()}
  /* lueur chaude sous les arches, seule (menu, cinématique d'intro) : tgt = contexte cible */
  function archGlow(time,tgt){arches(tgt||ctx,reduce?.9:.9+.1*Math.sin(time*4.2))}
  return{build,mist,archGlow,sky,front};
})();
/* mémoire (LB.mem) : calques du pont (ciel, pont, vignette) libérés pendant la phase III (25 Mo à dpr 2, inutiles au sommet), refaits au prochain accès ;
   accès toujours par pFar() / pBridge() / pVig() */
LB.mem.set('c1-bridge',{uses:['p1','p2','menu'],free:()=>{for(const c of [bgFar,bgBridge,vig])LB.mem.zero(c);bgFar=bgBridge=vig=null}});
function pEns(){if(!bgFar)buildStatic();else LB.mem.use('c1-bridge')}
const pFar=()=>{pEns();return bgFar},pBridge=()=>{pEns();return bgBridge},pVig=()=>{pEns();return vig};
function buildStatic(){
  BRD.build();
  /* vignette : dégradé doux, cuit au quart de la finesse puis étiré (même image, un quart des octets) */
  vig=LB.cacheLayer(W,H,c=>{
    const vg=c.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.9);
    vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');
    c.fillStyle=vg;c.fillRect(0,0,W,H);
  },{round:Math.floor,k:Math.max(.5,LB.dpr/4)});
  LB.mem.use('c1-bridge');
}
