/* Planche « décors vivants du C1 » (proposition, rien n'est dans le jeu). Injecté dans l'IIFE du Chapitre I construit.
   Méthode (réutilisable C2, C3) : 1. un point de fuite par scène (VP), toute masse a trois faces (dessus éclairé par la lune, face, flanc tourné vers VP) ;
   2. plans du fond vers l'avant, chacun plus sombre et plus net, séparés par une brume ; 3. tout le fixe cuit en calques (LB.cacheLayer) ;
   4. la vie = peu de pièces, froides et lentes (sprites recopiés, quelques tracés), réglées dans DEC_T ; rien de chaud ne bouge hors la braise et la lanterne ;
   5. mouvement réduit : horloge à 0, vols et chutes coupés. */
const DEC=window.__dec=(()=>{
const TAU=Math.PI*2,rnd=LB.fx.rnd,P=d=>new Path2D(d),B=LB.da.brush,cl=LB.fx.cl;
let on=true;
const DEC_T={
  p1:{vp:[480,246],far:376,near:452,
    stars:{n:10,f:[.7,1.5]},
    clouds:[[120,330,6,.62,0],[196,420,3.6,.7,1],[70,250,9,.45,0]],          /* y, largeur, vitesse (px/s), opacité, sprite */
    birds:{n:6,every:21,dur:12,size:5,flap:8,y:140},
    smoke:[{x:196,y:314,f:.36,K:{n:10,life:15,rise:92,drift:-44,r:[4,17]}},{x:222,y:320,f:.28,K:{n:8,life:17,rise:70,drift:-34,r:[3,13]}}],
    flag:{len:18,h:6.5,f:5,amp:2.4},win:{f:2.3,a:.32},
    wisps:[[388,170,20,.16],[419,230,31,.13],[443,190,25,.15]],               /* y, largeur, vitesse, opacité */
    sparks:{n:4,life:3.4,rise:64,spread:110},
    chain:{f:1.2,amp:5}},
  p2:{flame:{f:7},drip:[[404,128,6.5,0],[604,112,9,2.2],[1098,150,7.5,4.1]],  /* x, y de la pointe, période (s), décalage */
    cart:{every:26,dur:15,y:338},shimmer:{n:7,v:9},fires:[[244,556,12,30],[366,556,12,30],[721,556,14,34]]},
  p3:{sway:{a:.03,f:.9,a2:.012,f2:1.7},
    clap:{lag:.2,gain:1.7,max:.5,len:44,idle:.05},                          /* battant : retard (s), ampleur, butée (rad), longueur, souffle du vent */
    clouds:[[92,360,5,.6,0],[168,460,3,.66,1],[40,280,8,.42,0]],
    crows:[{x:68,y:345,s:1.15},{x:137,y:341,s:.9},{x:306,y:101,s:.7}],crow:{out:1.5,away:5.2,back:1.3},
    wisps:[[372,180,70,.2],[398,260,96,.16],[436,220,84,.18]],
    flag:{x:113,y:276,len:24,h:8,f:5.5,amp:3},flag2:[895,280],
    stars:{n:12,f:[.7,1.5]},shoot:{every:17,dur:.8},birds:{n:5,every:23,dur:13,size:4,flap:8,y:196},
    sea:[[296,300,7,.2],[311,380,11,.2],[325,340,16,.24],[304,260,5,.16]],     /* brume qui dérive sur la mer de nuages : y, largeur, vitesse, opacité */
    garland:{a:[357,146],b:[113,282],sag:92,n:12,f:4.2},rope:{x:446,len:250,f:.8,amp:5},banner:{f:2.2,amp:3},recul:{s:.74,o:[398,165],dx:34},tours:[[92,.5],[862,.46],[604,.3],[212,.36]],toursY:306,win:{f:2.1,a:.3}}};
const lg=(c,x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(s=>g.addColorStop(s[0],s[1]));return g};
const rect=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
const poly=(c,p,col)=>{c.fillStyle=col;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill()};
/* nuage mat (silhouette de bosses, touche claire en haut, sombre en bas, bords fondus) : recopié, jamais redessiné */
function nuage(col,hi,lo,seed){return LB.cacheLayer(320,96,q=>{const r=rnd(seed),sh=new Path2D();
  for(let i=0;i<9;i++){const x=30+i*32+r()*14,rx=30+r()*26,ry=12+r()*16*Math.sin((i+.5)/9*Math.PI);sh.ellipse(x,62,rx,ry,0,0,TAU)}
  q.save();q.beginPath();q.rect(0,0,320,66);q.clip();q.fillStyle=col;q.fill(sh);q.clip(sh);B(q,null,[0,30,320,20],26,hi,3+seed,.05,40,3);B(q,null,[0,50,320,18],20,lo,4+seed,.05,46,5);q.restore();
  q.globalCompositeOperation='destination-out';q.fillStyle=lg(q,0,0,320,0,[[0,'rgba(0,0,0,1)'],[.18,'rgba(0,0,0,0)'],[.82,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,0,320,96)},{k:1})}
const puff=rgb=>LB.cacheLayer(64,32,c=>{const g=c.createRadialGradient(32,16,0,32,16,32);g.addColorStop(0,'rgba('+rgb+',1)');g.addColorStop(1,'rgba('+rgb+',0)');c.translate(32,16);c.scale(1,.5);c.translate(-32,-16);c.fillStyle=g;c.fillRect(0,-16,64,64)},{k:1});
function nuages(c,list,spr,t){for(let i=0;i<list.length;i++){const [y,w,sp,a,k]=list[i],h=w*.3,span=W+w*1.4,x=span-((i*span*.37+t*sp)%span)-w*1.2;c.globalAlpha=a;c.drawImage(spr[k],x,y-h*.6,w,h)}c.globalAlpha=1}
function fanion(c,x,y,F,t,ph,col){const w1=Math.sin(t*F.f+ph)*F.amp,w2=Math.sin(t*F.f*1.3+ph+1.4)*F.amp,L=-F.len;
  c.fillStyle=col;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+L*.5,y+w1,x+L,y+3+w2);c.quadraticCurveTo(x+L*.5,y+w1*.8+F.h*.5,x,y+F.h);c.closePath();c.fill();
  c.fillStyle='rgba(8,4,18,.35)';c.beginPath();c.moveTo(x,y+F.h*.6);c.quadraticCurveTo(x+L*.5,y+w1*.8+F.h*.5,x+L,y+3+w2);c.quadraticCurveTo(x+L*.5,y+w1+F.h*.5,x,y+F.h);c.closePath();c.fill()}
function oiseaux(c,K,t,col){const tt=t%K.every;if(tt>=K.dur)return;const k=tt/K.dur,dir=Math.floor(t/K.every)%2?1:-1,bx=dir>0?-40+k*(W+80):W+40-k*(W+80),by=K.y-40*Math.sin(k*Math.PI);
  c.strokeStyle=col;c.lineWidth=1.4;c.lineCap='round';
  for(let i=0;i<K.n;i++){const x=bx-dir*(i*13+(i%2)*5),y=by+((i*7)%11-5)*1.6+Math.sin(t*1.3+i)*2,z=K.size*(.8+(i%3)*.15),a=.25+.5*Math.sin(t*K.flap+i*1.7);
    c.beginPath();c.moveTo(x-z,y-z*a);c.quadraticCurveTo(x-z*.4,y-z*.1,x,y);c.quadraticCurveTo(x+z*.4,y-z*.1,x+z,y-z*a);c.stroke()}}

/* ================= PHASE I : le pont, vu de trois quarts haut (dessus du tablier visible, les deux combattants au milieu) ================= */
const P1=(()=>{const K=DEC_T.p1,VP=K.vp,FY=K.far,NY=K.near;
  let N=null,O=null,spr=null;
  const fx=(x,y)=>VP[0]+(x-VP[0])*(y-VP[1])/(NY-VP[1]);            /* fuite : x donné au bord proche, ramené à la hauteur y */
  const ARCH=[[[112,584],[146,455],[296,452],[322,584]],[[408,584],[438,452],[592,454],[620,584]],[[706,584],[742,452],[890,457],[908,584]]];
  const archP=p=>{const t=new Path2D();t.moveTo(...p[0]);t.bezierCurveTo(...p[1],...p[2],...p[3]);t.closePath();return t},ARCH_P=ARCH.map(archP);
  const PYL=[[46,1],[914,-1]];                                     /* pylônes : x, côté de la lune (flanc éclairé) */
  const spirePath=(x,top,w)=>P('M'+(x-w)+' 420L'+(x-w*.78)+' '+(top+62)+'L'+(x-w*1.15)+' '+(top+56)+'L'+(x-w*.55)+' '+(top+42)+'Q'+(x-w*.15)+' '+(top+22)+' '+x+' '+top+'Q'+(x+w*.15)+' '+(top+22)+' '+(x+w*.55)+' '+(top+42)+'L'+(x+w*1.15)+' '+(top+56)+'L'+(x+w*.78)+' '+(top+62)+'L'+(x+w)+' 420Z');
  function ridge(c,base,amp,seed,col,k){const r=rnd(seed),p=new Path2D();p.moveTo(0,H+30);let y=base,x=0;p.lineTo(0,y);while(x<W){const st=22+r()*46,ny=base+(r()-.6)*amp*2.6;p.quadraticCurveTo(x+st*.55,(y+ny)/2+(r()-.35)*10,x+st,ny);x+=st;y=ny}p.lineTo(W+40,H+30);p.closePath();c.fillStyle=col;c.fill(p);
    c.save();c.clip(p);B(c,null,[0,base-amp*1.4,W,amp*2.4],24,'rgba(255,196,180,'+(.07*k)+')',seed*3,.16,amp*2.6,4);B(c,null,[0,base+amp*.4,W,amp*4],26,'rgba(14,6,24,'+(.16*k)+')',seed*5,.12,amp*3.2,8);
    c.strokeStyle='rgba(255,204,180,'+(.3*k)+')';c.lineWidth=2.2;c.stroke(p);c.restore();return p}
  function build(){
    N={};
    /* ---- lointain : ciel, lune peinte, crêtes à liseré, tours de l'ordre en volume, cheminées de la Fonderie ---- */
    N.far=LB.cacheLayer(W,H,c=>{const r=rnd(5),DY=DECK-424;
      c.fillStyle=lg(c,0,0,0,400,[[0,'#0d1229'],[.35,'#27264a'],[.62,'#55345a'],[.82,'#85485a'],[1,'#a85a5e']]);c.fillRect(0,0,W,H);
      B(c,null,[0,120,W,230],16,'rgba(255,190,170,.035)',41,.03,210,7);
      for(let i=0;i<130;i++){const x=r()*W,y=r()*r()*230;c.fillStyle='rgba(255,235,215,'+(.15+r()*.6)+')';c.fillRect(x,y,r()<.9?1:2,1)}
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
      tour(432,232,9,'#7a4a66',.2,.6);ridge(c,318,26,3,'#7a4a66',.7);
      /* viaduc lointain qui relie les tours (arches de plus en plus petites vers le fond) */
      {const va=(x0,x1,y,n,col)=>{const w=(x1-x0)/n;rect(c,x0,y,x1-x0,400-y,col);for(let i=0;i<n;i++){const a=x0+i*w+w*.16,b=x0+(i+1)*w-w*.16;c.save();c.globalCompositeOperation='destination-out';c.restore();
          c.fillStyle='#8a5266';c.beginPath();c.moveTo(a,400);c.lineTo(a,y+9+w*.34);c.quadraticCurveTo((a+b)/2,y+6-w*.1,b,y+9+w*.34);c.lineTo(b,400);c.fill()}rect(c,x0,y,x1-x0,1.6,'rgba(255,210,186,.4)');rect(c,x0,y+4,x1-x0,1.2,'rgba(20,8,30,.3)')};
        va(128,436,322,9,'#6a4460')}
      tour(112,112,27,'#3d2b48',.5,1);
      /* cheminées de la Fonderie derrière la seconde crête (leur fumée vit en direct) */
      [[196,328,7],[222,334,5]].forEach(([x,y,w])=>{poly(c,[[x-w,400],[x-w*.7,y],[x+w*.7,y],[x+w,400]],'#4a2f4e');rect(c,x-w*.9,y-3,w*1.8,4,'#5e3c5a');rect(c,x+w*.25,y,w*.4,60,'rgba(255,200,180,.18)')});
      ridge(c,356,22,8,'#58385a',.9);ridge(c,390,16,13,'#3a2745',1);
    },LAYER);
    /* ---- le pont : parapet du fond (dessus, face, créneaux, brèches), pylônes, tablier en fuite, rebord proche, mur à arches, avant-plan ---- */
    N.bridge=LB.cacheLayer(W,H,c=>{const r=rnd(17);
      /* parapet du fond : face 356..FY, dessus éclairé 351..356 ; deux brèches */
      const BRE=[[404,452],[826,858]],inB=x=>BRE.some(b=>x>b[0]-6&&x<b[1]+6);
      rect(c,0,356,W,FY-356,'#2e1f38');
      for(let x=-8;x<W;x+=26+r()*16){const w=22+r()*14;rect(c,x+1,358,w-2,8,r()<.5?'rgba(150,100,130,.16)':'rgba(14,8,22,.26)');rect(c,x+9,367,w-2,8,r()<.5?'rgba(150,100,130,.12)':'rgba(14,8,22,.24)')}
      rect(c,0,351,W,5,'#6a465c');rect(c,0,351,W,1.5,'rgba(255,206,176,.42)');rect(c,0,FY-2,W,2,'rgba(10,4,18,.5)');
      /* créneaux : face, dessus, flanc tourné vers le point de fuite */
      for(let x=10;x<W;x+=62){if(inB(x)||inB(x+30)||PYL.some(p=>Math.abs(x+15-p[0])<34))continue;const h=13+r()*3,w=30,s=x+15<VP[0]?1:-1,ch=r()<.3;
        const face=ch?[[x,351],[x,351-h+4],[x+8,351-h],[x+w-9,351-h+1],[x+w,351-h+7],[x+w,351]]:[[x,351],[x,351-h],[x+w,351-h],[x+w,351]];
        poly(c,face,'#33223e');poly(c,s>0?[[x+w,351],[x+w,351-h+(ch?7:0)],[x+w+4,351-h+2+(ch?7:0)],[x+w+4,351]]:[[x,351],[x,351-h+(ch?4:0)],[x-4,351-h+2+(ch?4:0)],[x-4,351]],s>0?'#1c1226':'#49304e');
        rect(c,x+(ch?8:0),351-h,w-(ch?17:0),2,'rgba(255,206,176,.5)');rect(c,x+3,351-h+5,w-6,1,'rgba(12,6,22,.3)')}
      BRE.forEach(([a,b])=>{poly(c,[[a,350],[a+5,362],[a+14,366],[b-16,368],[b-6,361],[b,350]],'#000');});
    },LAYER);
    /* les brèches découpent vraiment le parapet : on les vide (le lointain et la brume passent au travers) */
    {const q=N.bridge.getContext('2d');q.save();q.globalCompositeOperation='destination-out';q.fillStyle='#000';const k=N.bridge.width/W;q.setTransform(k,0,0,k,0,0);
      [[404,452],[826,858]].forEach(([a,b])=>{q.beginPath();[[a,349],[a+5,362],[a+14,367],[b-16,369],[b-6,361],[b,349]].forEach((p,i)=>i?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));q.closePath();q.fill()});q.restore();
      q.setTransform(k,0,0,k,0,0);bridge2(q)}
    spr={cl:[nuage('#3a2748','rgba(255,190,170,.26)','rgba(10,4,22,.4)',1),nuage('#46304f','rgba(255,196,176,.22)','rgba(10,4,22,.36)',5)],wisp:puff('214,170,176'),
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
    c.fillStyle=lg(c,0,FY,0,NY,[[0,'#7c566c'],[.22,'#5f4058'],[1,'#3e2a46']]);c.fillRect(0,FY,W,NY-FY);
    const rangs=[FY,383,392,403,417,433,NY];
    for(let j=0;j<rangs.length-1;j++){const y0=rangs[j],y1=rangs[j+1],pas=58+j*9;
      for(let x=-((j*37)%pas)-pas*3;x<W+pas*3;x+=pas){const a=fx(x,y0),b=fx(x+pas,y0),d=fx(x+pas,y1),e=fx(x,y1);
        poly(c,[[a+1,y0+1],[b-1,y0+1],[d-1.5,y1-1],[e+1.5,y1-1]],['rgba(255,196,180,.07)','rgba(16,8,26,.16)','rgba(140,96,130,.10)','rgba(16,8,26,.05)'][r()*4|0]);
        c.strokeStyle='rgba(18,8,26,.55)';c.lineWidth=1+j*.2;c.beginPath();c.moveTo(a,y0);c.lineTo(e,y1);c.stroke()}
      rect(c,0,y1-1,W,1+j*.2,'rgba(18,8,26,.55)');rect(c,0,y1+j*.2,W,1,'rgba(255,200,170,.16)')}
    rect(c,0,FY,W,5,'rgba(12,6,22,.38)');                                   /* ombre du parapet sur le tablier */
    /* dalles usées, flaques de cendre, gravats tombés des brèches (ce qui tombe reste) */
    [[150,398,60],[520,426,90],[330,440,70],[820,400,54],[690,444,80]].forEach(([x,y,w])=>{c.fillStyle='rgba(16,8,26,.22)';c.beginPath();c.ellipse(x,y,w*.5,3.4,0,0,TAU);c.fill()});
    [[412,381,5],[426,384,3.5],[441,380,4],[452,387,2.6],[834,381,4],[850,384,3]].forEach(([x,y,s],i)=>{poly(c,[[x-s,y],[x-s*.5,y-s*.9],[x+s*.6,y-s*.8],[x+s,y]],'#2a1b34');poly(c,[[x-s*.5,y-s*.9],[x+s*.6,y-s*.8],[x+s*.2,y-s*.4]],'rgba(255,206,176,.4)')});
    /* rebord proche : dessus clair, face, larmier sombre */
    rect(c,0,NY,W,4,'#8a6076');rect(c,0,NY,W,1.5,'rgba(255,214,186,.55)');rect(c,0,NY+4,W,9,'#523650');rect(c,0,NY+13,W,3,'#150c1e');
    for(let x=-10;x<W;x+=44+r()*40)rect(c,x,NY+4,1.2,9,'rgba(14,6,22,.5)');
    /* mur : maçonnerie, arches à claveaux (intérieur sombre, la lueur vit en direct) */
    const WY=NY+16;c.fillStyle=lg(c,0,WY,0,H,[[0,'#392640'],[1,'#120a18']]);c.fillRect(0,WY,W,H-WY);
    let y=WY+2;for(let row=0;row<5;row++){let x=-r()*50;const h=14+r()*4;while(x<W){const w=30+r()*52;c.fillStyle='rgba('+(r()<.5?'150,100,130':'20,10,28')+','+(.1+r()*.2)+')';c.beginPath();c.roundRect(x+1.5,y+1.5,w-3,h-3,3);c.fill();x+=w}y+=h}
    ARCH_P.forEach(t=>{c.fillStyle=lg(c,0,WY+8,0,H,[[0,'#10071a'],[.6,'#3a1424'],[1,'#5a1c20']]);c.fill(t)});
    ARCH.forEach(p=>{const f=u=>{const v=1-u;return[0,1].map(k=>v*v*v*p[0][k]+3*v*v*u*p[1][k]+3*v*u*u*p[2][k]+u*u*u*p[3][k])};
      for(let i=0;i<13;i++){const u0=.02+i*.074,u1=u0+.068,a=f(u0),b=f(u1),n=(q,k)=>{const d=f(Math.min(1,k+.01)),e=f(Math.max(0,k-.01)),dx=d[0]-e[0],dy=d[1]-e[1],l=Math.hypot(dx,dy);return[q[0]+dy/l*14,q[1]-dx/l*14]},a2=n(a,u0),b2=n(b,u1);
        c.fillStyle=['#6a4050','#5a364a','#774a56'][r()*3|0];c.beginPath();c.moveTo(...a);c.lineTo(...a2);c.lineTo(...b2);c.lineTo(...b);c.fill();
        c.strokeStyle='rgba(255,196,150,.3)';c.lineWidth=1;c.beginPath();c.moveTo(...a2);c.lineTo(...b2);c.stroke();
        c.strokeStyle='rgba(255,130,60,.5)';c.lineWidth=1.6;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()}});
    /* piles entre les arches : contreforts en saillie (face claire en haut, flanc vers le point de fuite) */
    [[365,1],[663,-1]].forEach(([x,s])=>{poly(c,[[x-17,WY],[x+17,WY],[x+22,H],[x-22,H]],'#3c2844');poly(c,s>0?[[x+17,WY],[x+24,WY+3],[x+30,H],[x+22,H]]:[[x-17,WY],[x-24,WY+3],[x-30,H],[x-22,H]],'#1a0f22');rect(c,x-17,WY,34,2,'rgba(255,200,170,.3)');for(let yy=WY+14;yy<H;yy+=15)rect(c,x-20,yy,40,1,'rgba(12,6,22,.4)')});
    /* avant-plan : deux moignons du parapet proche, sombres, liseré de braise dessous (plan le plus proche) */
    poly(c,[[-4,H+4],[-4,424],[30,420],[40,428],[56,430],[62,446],[78,452],[84,H+4]],'#150c1e');poly(c,[[-4,424],[30,420],[40,428],[56,430],[54,434],[-4,429]],'#4a3250');rect(c,-4,423,34,1.5,'rgba(255,214,186,.5)');
    poly(c,[[884,H+4],[890,450],[906,440],[912,426],[940,420],[964,424],[964,H+4]],'#150c1e');poly(c,[[906,440],[912,426],[940,420],[964,424],[964,429],[914,432]],'#4a3250');rect(c,914,421,50,1.5,'rgba(255,214,186,.5)');
  }
  function swap(){if(!N)build();if(bgFar!==N.far){O={far:bgFar,bridge:bgBridge};bgFar=N.far;bgBridge=N.bridge}}
  function unswap(){if(O&&bgFar===N.far){bgFar=O.far;bgBridge=O.bridge}}
  /* derrière le pont : étoiles qui scintillent, nuages devant la lune, oiseaux, fumée des cheminées, fenêtre et fanion de la tour */
  function sky(t,c){swap();c=c||ctx;const DY=DECK-424;
    {const r=rnd(77);c.fillStyle='#fff0dc';for(let i=0;i<K.stars.n;i++){const x=r()*W,y=r()*r()*200,f=K.stars.f[0]+r()*K.stars.f[1];c.globalAlpha=.2+.6*(.5+.5*Math.sin(t*f+i*2.1));c.fillRect(x,y,2,2)}c.globalAlpha=1}
    nuages(c,K.clouds,spr.cl,t);
    if(!reduce)oiseaux(c,K.birds,t,'rgba(22,12,34,.85)');
    c.save();c.beginPath();c.rect(0,0,W,350);c.clip();for(const s of K.smoke){LB.fx.fumee(c,s.K,t,s.x,s.y,s.f)}c.restore();c.globalAlpha=1;
    const w=.5+.5*Math.sin(t*K.win.f)*Math.sin(t*K.win.f*2.7+1);c.fillStyle='rgba(255,236,190,'+(K.win.a*w)+')';c.fillRect(108,192+DY,8,16);
    c.strokeStyle='#1c1226';c.lineWidth=1.2;c.beginPath();c.moveTo(112,112+DY);c.lineTo(112,96+DY);c.stroke();fanion(c,112,96+DY,K.flag,t,0,'#6a4a62')}
  /* devant le pont : lueur des arches (celle d'avant, déplacée), braises qui montent des arches, chaînes et fanions des pylônes, cendre qui glisse sur le tablier, ombres au sol */
  function glow(c,h){ARCH.forEach((p,i)=>{c.save();c.clip(ARCH_P[i]);c.globalCompositeOperation='screen';c.globalAlpha=.55*h;const cx=(p[0][0]+p[3][0])/2;c.drawImage(spr.glow,cx-150,H-96,300,190);c.restore()})}
  function front(t,ix,c,menu){c=c||ctx;if(!menu)glow(c,reduce?.9:.9+.1*Math.sin(t*4.2));
    PYL.forEach(([x],i)=>{const s=x<VP[0]?1:-1,top=258;c.strokeStyle='#1c1226';c.lineWidth=1.3;c.beginPath();c.moveTo(x,top-38);c.lineTo(x,top-56);c.stroke();fanion(c,x,top-56,K.flag,t,2+i*1.7,'#6a4a62');
      const sw=Math.sin(t*K.chain.f+i*2)*K.chain.amp,x0=x-s*15;fdChaine(c,[[x0,top+60],[x0,top+78],[x0+sw*.5,top+96],[x0+sw,top+112]],6,4.2,'#3a2540','rgba(255,206,176,.4)')});
    if(!menu){c.fillStyle='rgba(14,6,22,.34)';c.beginPath();c.ellipse(PX+4,DECK+5,50,7,0,0,TAU);c.fill();c.beginPath();c.ellipse(BX+ix-10,DECK+7,150,12,0,0,TAU);c.fill()}
    for(let i=0;i<K.wisps.length;i++){const [y,w,sp,a]=K.wisps[i],span=W+w*2,x=span-((i*span*.41+t*sp)%span)-w;c.globalAlpha=a;c.drawImage(spr.wisp,x-w/2,y-9,w,18)}c.globalAlpha=1;
    if(!reduce)ARCH.forEach((p,i)=>LB.fx.braises(c,K.sparks,t+i*1.3,(p[0][0]+p[3][0])/2,H-6,.9,2.5,31+i));c.globalAlpha=1}
  return{sky,front,glow,swap,unswap}})();

/* ================= PHASE II : la Fonderie tourne encore toute seule (repère « monde » de la maquette, dans la transformation de fdAmbiance) ================= */
const P2=(()=>{const K=DEC_T.p2;let cog=null;
  function build(){cog=LB.cacheLayer(256,256,c=>{c.translate(128,128);c.fillStyle='#170b22';for(let i=0;i<14;i++){c.rotate(TAU/14);c.fillRect(-13,-126,26,30)}c.beginPath();c.arc(0,0,104,0,TAU);c.arc(0,0,70,0,TAU,true);c.fill();for(let i=0;i<5;i++){c.rotate(TAU/5);c.fillRect(-11,-74,22,74)}c.beginPath();c.arc(0,0,24,0,TAU);c.fill();
      c.strokeStyle='rgba(255,140,90,.34)';c.lineWidth=3;c.beginPath();c.arc(0,0,103,0,TAU);c.stroke();c.strokeStyle='rgba(255,140,90,.2)';c.lineWidth=2;c.beginPath();c.arc(0,0,71,0,TAU);c.stroke();c.fillStyle='#6a3a52';c.beginPath();c.arc(0,0,9,0,TAU);c.fill()},{k:1})}
  function back(c,t){if(!cog)build();
    /* reflets qui glissent sur le lac du fond */
    for(let i=0;i<K.shimmer.n;i++){const x=((i*211+t*K.shimmer.v*(1+i%3*.4))%1300)-30,y=551+(i*13)%40,a=.5+.5*Math.sin(t*1.3+i*2);c.globalAlpha=.5*a;c.fillStyle='#ffe0a8';c.fillRect(x,y,26+(i%3)*14,2)}c.globalAlpha=1;
    /* wagonnet de minerai sur la passerelle du fond, entre les deux piliers */
    if(!reduce){const tt=t%K.cart.every;if(tt<K.cart.dur){const x=190+(tt/K.cart.dur)*610,y=K.cart.y+18,j=Math.sin(t*22)*.6;c.save();c.beginPath();c.rect(200,300,576,70);c.clip();
      poly(c,[[x-15,y-13+j],[x+15,y-13+j],[x+11,y-2+j],[x-11,y-2+j]],'#2a1432');poly(c,[[x-12,y-13+j],[x-6,y-19+j],[x+2,y-16+j],[x+8,y-20+j],[x+12,y-13+j]],'#e08a58');poly(c,[[x-6,y-19+j],[x+2,y-16+j],[x-2,y-14+j]],'#ffd08a');
      rect(c,x-15,y-13+j,30,1.5,'rgba(255,150,110,.6)');c.fillStyle='#14091a';c.beginPath();c.arc(x-8,y-1,3.2,0,TAU);c.arc(x+8,y-1,3.2,0,TAU);c.fill();c.restore()}}
    /* feux des ateliers et de la gueule du haut fourneau : flammes découpées du kit commun */
    K.fires.forEach(([x,y,w,h],i)=>LB.fx.flamme(c,x,y,w,h*(.8+.2*Math.sin(t*3.1+i*2)),0,t*K.flame.f+i*1.7,.9));
    LB.fx.flamme(c,912,598,20,58+8*Math.sin(t*2.3),4,t*K.flame.f+1,.95);LB.fx.flamme(c,982,598,20,52+8*Math.sin(t*2.9+2),-4,t*K.flame.f+3,.95);LB.fx.flamme(c,946,598,30,92+12*Math.sin(t*1.9),0,t*K.flame.f,.95);
    if(!reduce)LB.fx.braises(c,{n:7,life:2.6,rise:150,spread:90},t,946,520,.9,3.4,53);c.globalAlpha=1;
    /* stalactites qui gouttent : la goutte gonfle à la pointe, tombe, fait un rond sur la lave */
    K.drip.forEach(([x,y,per,off],i)=>{poly(c,[[x-15,60],[x+15,60],[x+5,y-28],[x,y],[x-6,y-34]],'#160b26');poly(c,[[x-6,y-34],[x,y],[x-1,y-40]],'rgba(255,150,110,.3)');
      if(reduce)return;const u=((t+off)%per),fall=1.15,sw=1.4;
      if(u<sw){const k=u/sw;c.fillStyle='#ffb060';c.beginPath();c.arc(x,y+2*k,1+3*k,0,TAU);c.fill()}
      else if(u<sw+fall){const k=(u-sw)/fall,yy=y+3+(600-y-3)*k*k;poly(c,[[x,yy-12-10*k],[x+3.4,yy],[x,yy+4],[x-3.4,yy]],'#ff9a35');poly(c,[[x,yy-5],[x+1.8,yy],[x,yy+2.5],[x-1.8,yy]],'#ffe08a')}
      else if(u<sw+fall+.7){const k=(u-sw-fall)/.7;c.strokeStyle='rgba(255,224,138,'+(1-k)+')';c.lineWidth=2.5*(1-k)+.5;c.beginPath();c.ellipse(x,600,6+34*k,1.5+6*k,0,0,TAU);c.stroke();
        for(let j=-1;j<=1;j+=2){const dx=j*(6+18*k),dy=-22*Math.sin(k*Math.PI);c.fillStyle='#ffd070';c.fillRect(x+dx,598+dy,3,3)}}});
    /* avant-plan : grande roue dentée dans l'ombre, qui tourne lentement (plan le plus proche, liseré de braise) */
    c.save();c.translate(34,168);c.rotate(-t*.16);c.drawImage(cog,-128,-128,256,256);c.restore()}
  /* rebord refait (repère de l'écran) : dessus dallé en fuite, bloc du pont à trois faces (le Veilleur au milieu du dessus), flanc éclairé par la lave, face maçonnée */
  let rebL=null;
  function reb(){if(rebL)return rebL;const E=QEDGE,F=QFLOOR,L=QLAKE,N0=F+40,VP=[520,300],x0=QH[0]-52,x1=QH[0]+64,ty=QH[1]+44;
    const fx=(x,y)=>VP[0]+(x-VP[0])*(y-VP[1])/(N0-VP[1]);
    return rebL=LB.cacheLayer(W,H,c=>{const r=rnd(61);
      /* dessus : dalles en fuite, plus chaudes vers la lave */
      const top=P('M-6 '+F+'H'+(E-4)+'L'+(E-22)+' '+N0+'H-6Z');c.fillStyle=lg(c,0,F,0,N0,[[0,'#6a3446'],[.3,'#4e2638'],[1,'#371a2a']]);c.fill(top);c.save();c.clip(top);
      const rg=[F,F+7,F+16,F+27,N0];for(let j=0;j<4;j++){const y0=rg[j],y1=rg[j+1],pas=50+j*9;for(let x=-((j*31)%pas)-pas*4;x<E+pas*3;x+=pas){const a=fx(x,y0),b=fx(x+pas,y0),d=fx(x+pas,y1),e=fx(x,y1);
          poly(c,[[a+1,y0+1],[b-1,y0+1],[d-1.5,y1-1],[e+1.5,y1-1]],['rgba(255,170,130,.08)','rgba(16,4,18,.2)','rgba(150,80,100,.1)','rgba(16,4,18,.06)'][r()*4|0]);c.strokeStyle='rgba(18,6,20,.6)';c.lineWidth=1+j*.25;c.beginPath();c.moveTo(a,y0);c.lineTo(e,y1);c.stroke()}
        rect(c,-6,y1-1,E+20,1+j*.25,'rgba(18,6,20,.6)');rect(c,-6,y1+j*.25,E+20,1,'rgba(255,160,120,.14)')}
      c.fillStyle=lg(c,90,0,E,0,[[0,'rgba(255,120,60,0)'],[1,'rgba(255,120,60,.26)']]);c.fillRect(90,F,E,N0-F);rect(c,-6,F,E,5,'rgba(10,2,14,.42)');c.restore();
      /* flanc tourné vers la lave (éclairé), face du rebord : lèvre claire, maçonnerie */
      poly(c,[[E-22,N0],[E-4,F],[E-2,L+3],[E-16,H+6],[E-22,H+6]],'#9a4430');poly(c,[[E-22,N0],[E-4,F],[E-3,F+5],[E-20,N0+5]],'rgba(255,190,130,.6)');
      rect(c,-6,N0,E-16,H+6-N0,'#24101e');let y=N0+5;for(let row=0;row<4;row++){let x=-r()*40;const h=11+r()*3;while(x<E-24){const w=Math.min(34+r()*40,E-22-x);c.fillStyle='rgba('+(r()<.5?'120,60,84':'8,2,12')+','+(.14+r()*.22)+')';c.beginPath();c.roundRect(x+1.5,y+1.5,w-3,h-3,3);c.fill();x+=w}y+=h}
      rect(c,-6,N0,E-16,4,'#c06e6e');rect(c,-6,N0,E-16,1.5,'rgba(255,206,170,.6)');rect(c,-6,N0+4,E-16,2,'rgba(10,2,14,.55)');
      c.fillStyle=lg(c,0,N0+6,0,H,[[0,'rgba(8,2,12,0)'],[1,'rgba(8,2,12,.6)']]);c.fillRect(-6,N0+6,E-16,H-N0);
      /* gravats et ombre du bloc sur les dalles */
      c.fillStyle='rgba(10,2,14,.4)';c.beginPath();c.ellipse((x0+x1)/2+4,F+22,78,9,0,0,TAU);c.fill();
      [[x0-22,F+20,6],[x0-10,F+27,4],[x1+26,F+24,5],[x1+38,F+16,3.5],[120,F+30,4]].forEach(([x,yy,q])=>{poly(c,[[x-q,yy],[x-q*.5,yy-q*.9],[x+q*.6,yy-q*.8],[x+q,yy]],'#2a1220');poly(c,[[x-q*.5,yy-q*.9],[x+q*.6,yy-q*.8],[x+q*.2,yy-q*.4]],'rgba(255,170,130,.45)')});
      /* bloc du pont tombé : dessus (le Veilleur s'y tient au milieu), face à assises, flanc vers la lave */
      const by=F+20,t0=ty-10,t1=ty+10;
      poly(c,[[x1,t1],[x1+11,t0+1],[x1+12,by-14],[x1+2,by]],'#8a3e36');for(let yy=t1+30;yy<by-6;yy+=34)poly(c,[[x1,yy],[x1+11.5,yy-15],[x1+11.5,yy-13.5],[x1,yy+1.5]],'rgba(20,6,16,.5)');rect(c,x1+10.5,t0+1,1.5,by-14-t0,'rgba(255,200,150,.5)');
      poly(c,[[x0-3,by],[x0,t1],[x1,t1],[x1+2,by]],'#3c1e30');c.save();c.beginPath();c.rect(x0-3,t1,x1-x0+5,by-t1);c.clip();
      for(let yy=t1+30,j=0;yy<by;yy+=34,j++){rect(c,x0-3,yy,x1-x0+6,1.6,'rgba(12,4,12,.7)');rect(c,x0-3,yy+1.6,x1-x0+6,1,'rgba(255,170,130,.12)');for(let x=x0+18+(j%2)*26;x<x1;x+=52)rect(c,x,yy-32,1.4,32,'rgba(12,4,12,.5)')}
      B(c,null,[x0,t1,x1-x0,by-t1],14,'rgba(255,160,130,.07)',19,1.5,40,5);rect(c,x0-3,t1,40,by-t1,'rgba(7,0,18,.3)');c.restore();
      poly(c,[[x0,t1],[x0+9,t0],[x1+11,t0+1],[x1,t1]],'#935452');poly(c,[[x0,t1],[x1,t1],[x1,t1-1.6],[x0+1,t1-1.6]],'rgba(255,214,180,.6)');
      c.strokeStyle='#1d0c18';c.lineWidth=2;c.beginPath();c.moveTo(x1-24,t0+3);c.lineTo(x1-29,t1);c.lineTo(x1-32,t1+16);c.lineTo(x1-24,t1+32);c.stroke();
      poly(c,[[x1-40,t0+2],[x1-30,t0+2],[x1-34,t1-3]],'rgba(20,6,16,.35)');
    },LAYER)}
  return{back,reb}})();

/* ================= PHASE III : le Clocher (repère de l'écran) ================= */
const P3=(()=>{const K=DEC_T.p3;let N=null;
  const CL='M-24 14Q-34 40 -40 72Q-46 90 -62 102H62Q46 90 40 72Q34 40 24 14Q0 4 -24 14Z';
  const TW=[[74,226,9],[884,238,10],[596,300,5],[196,268,6]];
  const sway=t=>K.sway.a*Math.sin(t*K.sway.f)+K.sway.a2*Math.sin(t*K.sway.f2+1);
  function build(){N={};
    N.cl=[nuage('#3a2f60','rgba(214,200,244,.24)','rgba(8,6,26,.4)',2),nuage('#4a3a6c','rgba(214,200,244,.2)','rgba(8,6,26,.34)',7)];
    N.wisp=puff('220,228,250');
    /* ---- arrière-plan refait dans la langue du pont : lune peinte, crêtes à liseré, tours en volume, viaducs ---- */
    const D3=DY3,HI='226,214,250',LO='8,6,26';
    const crete=(c,base,amp,seed,col,k)=>{const r=rnd(seed),p=new Path2D();p.moveTo(0,540);let y=base,x=0;p.lineTo(0,y);while(x<960){const st=22+r()*46,ny=base+(r()-.6)*amp*2.6;p.quadraticCurveTo(x+st*.55,(y+ny)/2+(r()-.35)*10,x+st,ny);x+=st;y=ny}p.lineTo(1000,540);p.closePath();c.fillStyle=col;c.fill(p);
      c.save();c.clip(p);B(c,null,[0,base-amp*1.4,960,amp*2.4],24,'rgba('+HI+','+(.07*k)+')',seed*3,.16,amp*2.6,4);B(c,null,[0,base+amp*.4,960,amp*4],26,'rgba('+LO+','+(.18*k)+')',seed*5,.12,amp*3.2,8);c.strokeStyle='rgba('+HI+','+(.34*k)+')';c.lineWidth=2.2;c.stroke(p);c.restore()};
    N.ciel=LB.cacheLayer(W,H,c=>{c.translate(0,D3);const r=rnd(5);
      c.fillStyle=lg(c,0,0,0,420,[[0,'#090e28'],[.36,'#1d2350'],[.66,'#4a3a68'],[.86,'#8a5a78'],[1,'#d3948a']]);c.fillRect(0,-D3-2,960,600);
      B(c,null,[0,150,960,230],16,'rgba('+HI+',.035)',41,.03,210,7);
      for(let i=0;i<170;i++){c.fillStyle='rgba(230,238,255,'+(.15+r()*.65)+')';c.fillRect(r()*960,r()*r()*260,r()<.9?1:2,1)}
      colGlow(c,700,200,330,'200,150,190',.28);
      const m=new Path2D();m.arc(700,200,150,0,TAU);c.fillStyle=lg(c,0,50,0,350,[[0,'#d0b6d2'],[.6,'#a284a8'],[1,'#7a5a86']]);c.fill(m);
      c.save();c.clip(m);c.fillStyle='rgba(108,84,140,.3)';[[-.42,-.28,.3],[.28,.06,.22],[-.1,.4,.2],[.2,-.5,.12],[.55,.42,.14]].forEach(([x,y,s2])=>{c.beginPath();c.ellipse(700+x*150,200+y*150,s2*150,s2*106,.4,0,TAU);c.fill()});
      c.strokeStyle='rgba(240,232,255,.5)';c.lineWidth=3;c.beginPath();c.arc(700,200,148.5,3.5,5.4);c.stroke();c.restore();
      B(c,m,[550,50,300,300],110,'rgba(128,104,156,.26)',9,0,62,9)},LAYER);
    N.loin=LB.cacheLayer(W,H,c=>{
      /* pics : facette de lune à droite de chaque sommet, neige à la pointe */
      const pics=(base,amp,seed,col,k)=>{const r=rnd(seed),pt=[[-40,base]];let x=-40;while(x<1000){const w=70+r()*90,h=amp*(.45+r()*.55);pt.push([x+w*(.4+r()*.2),base-h],[x+w,base-h*(.1+r()*.3)]);x+=w}
        poly(c,[[-40,540],...pt,[1000,540]],col);for(let i=1;i<pt.length-1;i+=2){const a=pt[i],b=pt[i+1],h=base-a[1];poly(c,[a,b,[a[0]+(b[0]-a[0])*.25,b[1]+h*.5],[a[0]-3,a[1]+h*.55]],'rgba('+HI+','+(.12*k)+')');poly(c,[a,[a[0]+(b[0]-a[0])*.3,a[1]+h*.28],[a[0]+2,a[1]+h*.2],[a[0]-h*.12,a[1]+h*.24]],'rgba(224,230,255,'+(.5*k)+')')}};
      /* banc de nuages : dessus en bosses, liseré de lune, dessous plat ; les plus proches sont les plus sombres */
      const banc=(y,amp,seed,col,k)=>{const r=rnd(seed),p=new Path2D();p.moveTo(-60,540);p.lineTo(-60,y);let x=-60;while(x<1010){const w=50+r()*90,h=amp*(.35+r()*.65);p.quadraticCurveTo(x+w*.5,y-h*2,x+w,y+(r()-.5)*3);x+=w}p.lineTo(1010,540);p.closePath();c.fillStyle=col;c.fill(p);
        c.save();c.clip(p);B(c,null,[0,y-amp,960,amp*1.6],18,'rgba('+HI+','+(.1*k)+')',seed*3,.02,90,3);B(c,null,[0,y+amp*.6,960,26],18,'rgba('+LO+','+(.12*k)+')',seed*5,.02,110,6);c.strokeStyle='rgba('+HI+','+(.42*k)+')';c.lineWidth=2.4;c.stroke(p);c.restore()};
      pics(304,92,3,'#7a5886',.7);
      /* tours de l'ordre, vraiment au loin : petites, pâles, le pied dans la mer de nuages (K.tours : x, échelle) */
      K.tours.forEach(([x,k])=>{const w=9,st=0,lit=x<700?1:-1,p=P('M'+(x-w)+' 470L'+(x-w*.78)+' '+(st+62)+'L'+(x-w*1.15)+' '+(st+56)+'L'+(x-w*.55)+' '+(st+42)+'Q'+(x-w*.15)+' '+(st+22)+' '+x+' '+st+'Q'+(x+w*.15)+' '+(st+22)+' '+(x+w*.55)+' '+(st+42)+'L'+(x+w*1.15)+' '+(st+56)+'L'+(x+w*.78)+' '+(st+62)+'L'+(x+w)+' 470Z');
        c.save();c.translate(x,K.toursY);c.scale(k,k);c.translate(-x,-160);c.fillStyle='#6a5488';c.fill(p);c.save();c.clip(p);
        rect(c,lit>0?x+w*.3:x-w*1.3,st,w,470,'rgba('+HI+',.16)');rect(c,lit>0?x-w*1.3:x+w*.4,st,w*.9,470,'rgba('+LO+',.2)');rect(c,x-w*1.3,st+56,w*2.6,2,'rgba('+HI+',.4)');c.restore();
        c.fillStyle='rgba(255,220,160,.85)';c.fill(P('M'+(x-3)+' '+(st+96)+'V'+(st+82)+'Q'+x+' '+(st+74)+' '+(x+3)+' '+(st+82)+'V'+(st+96)+'Z'));c.restore()});
      banc(298,9,5,'#9274a0',.7);pics(316,54,17,'#62487a',.9);
      banc(313,12,11,'#6c5690',.85);banc(328,15,23,'#483a6c',1)},LAYER)}
  /* la grande cloche en volume : mouton de bois ferré, anse, robe à quatre tons qui suivent le galbe, filets courbes, lèvre épaisse, dedans sombre vu de dessous ;
     le battant pend dans la bouche et balance à son propre rythme (en retard sur la cloche, il bute sur la lèvre) */
  const CLP=P(CL),angAt=t=>{let v=reduce?0:sway(t);if(R&&R.bellAt!=null){const a=t-R.bellAt;if(a>0)v+=(R.bellA||.3)*Math.exp(-a*.9)*Math.sin(a*5.2)}return v};
  function cloche(c,ang){const C=K.clap,t=R?R.time:0;
    let rel=reduce?0:C.gain*angAt(t-C.lag)-ang+C.idle*Math.sin(t*1.3+2);rel=Math.max(-C.max,Math.min(C.max,rel));
    c.save();c.translate(398,BELL[1]-18);
    /* mouton (bois) et ferrures : il tourne avec la cloche */
    c.rotate(ang);
    poly(c,[[-34,-12],[34,-12],[30,8],[-30,8]],'#2e1c26');poly(c,[[-34,-12],[34,-12],[33,-8],[-33,-8]],'#5a3a40');poly(c,[[14,-8],[33,-8],[30,8],[12,8]],'rgba(255,200,160,.14)');
    [-22,22].forEach(x=>{rect(c,x-3,-13,6,22,'#15101c');rect(c,x+1,-13,1.5,22,'rgba(226,214,250,.4)')});
    c.strokeStyle='#3a2620';c.lineWidth=5;c.beginPath();c.arc(0,12,7,Math.PI,0);c.stroke();c.strokeStyle='#8a6038';c.lineWidth=2;c.beginPath();c.arc(0,12,7,Math.PI*1.2,Math.PI*1.9);c.stroke();
    /* robe */
    c.fillStyle='#8a6038';c.fill(CLP);c.save();c.clip(CLP);
    c.save();c.translate(-26,0);c.scale(.5,1);c.fillStyle='#46302c';c.fill(CLP);c.restore();
    c.save();c.translate(-8,0);c.scale(.34,1);c.fillStyle='#6a4832';c.fill(CLP);c.restore();
    c.save();c.translate(30,0);c.scale(.4,1);c.fillStyle='#c8934c';c.fill(CLP);c.restore();
    c.save();c.translate(42,0);c.scale(.13,1);c.fillStyle='#f0d6a0';c.fill(CLP);c.restore();
    c.lineCap='butt';[[36,31,3,'rgba(50,26,24,.55)',3],[66,39,4.5,'rgba(50,26,24,.6)',4],[72,41,4.5,'rgba(255,226,170,.4)',1.5],[88,50,5.5,'rgba(50,26,24,.55)',3],[93,54,6,'rgba(255,226,170,.45)',1.5]].forEach(([y,rx,ry,col,w])=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(0,y,rx,ry,0,0,Math.PI);c.stroke()});
    c.restore();
    c.fillStyle='rgba(255,236,200,.5)';c.beginPath();c.ellipse(4,15,17,3,0,Math.PI,TAU);c.fill();
    /* lèvre et dedans */
    c.fillStyle='#b8843e';c.beginPath();c.ellipse(0,102,62,10,0,0,TAU);c.fill();c.fillStyle='#f2d8a0';c.beginPath();c.ellipse(0,102,62,10,0,-.9,1.1);c.ellipse(0,101,57,7,0,1.1,-.9,true);c.fill();
    c.fillStyle='#24121c';c.beginPath();c.ellipse(0,101.5,56,6.6,0,0,TAU);c.fill();c.fillStyle='#4a2a24';c.beginPath();c.ellipse(8,100,44,4,0,Math.PI,TAU);c.fill();
    /* battant */
    c.save();c.translate(0,101-C.len);c.rotate(rel);c.save();c.beginPath();c.rect(-70,C.len-5,140,40);c.clip();rect(c,-2.5,0,5,C.len+2,'#1c1218');c.restore();
    c.fillStyle='#1c1218';c.beginPath();c.arc(0,C.len+7,8.5,0,TAU);c.fill();c.fillStyle='#5a4038';c.beginPath();c.arc(2.5,C.len+5,5,0,TAU);c.fill();c.fillStyle='#c8a070';c.beginPath();c.arc(4,C.len+3.5,2,0,TAU);c.fill();c.restore();
    c.restore()}
  /* le beffroi recule : même dessin, plus petit autour d'un point proche de la cloche (elle reste à sa place à l'écran, les ondes partent toujours d'elle) */
  const recul=c=>{const Q=K.recul;c.translate(Q.o[0]+Q.dx,Q.o[1]);c.scale(Q.s,Q.s);c.translate(-Q.o[0],-Q.o[1])};
  const ciel=()=>{if(!N)build();return N.ciel},loin=()=>{if(!N)build();return N.loin},drawBeff=c=>{if(!N)build();c.drawImage(N.beff||build2().beff,0,-80,W,H+80)},sol=()=>{if(!N)build();return N.sol||build2().sol};
  /* pierre du sommet : assises à joints décalés, pierres une à une (claires ou sombres), flanc d'ombre à gauche, liseré de lune à droite */
  function mur(c,x,y,w,h,seed,hc){const r=rnd(seed);hc=hc||17;rect(c,x,y,w,h,'#2b2a4c');c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
    for(let j=0,yy=y;yy<y+h;j++,yy+=hc){let xx=x-r()*30;while(xx<x+w){const ww=24+r()*26;c.fillStyle='rgba('+(r()<.5?'128,120,180':'8,6,28')+','+(.1+r()*.2)+')';c.beginPath();c.roundRect(xx+1.2,yy+1.2,ww-2.4,hc-2.4,2.5);c.fill();xx+=ww}rect(c,x,yy+hc-1,w,1,'rgba(8,6,26,.5)')}
    B(c,null,[x,y,w,h],Math.max(4,w*h/900|0),'rgba(214,200,244,.06)',seed+3,1.5,34,5);rect(c,x,y,w*.26,h,'rgba(8,6,26,.34)');rect(c,x+w-3,y,3,h,'rgba(214,200,244,.55)');c.restore()}
  function build2(){const NE='#cfd8f2',LI='rgba(214,200,244,.55)',PC='#47466e',PO='#1a1934';
    N.beff=LB.cacheLayer(W,H+80,c=>{c.translate(0,80);   /* 80 px de marge en haut : le toit dépasse l'écran avant le recul */
      /* le beffroi est un vrai pavillon : deux piliers et une poutre au fond (plus petits, dans l'ombre), sablière qui file vers eux, dessous du toit */
      poly(c,[[276,88],[520,88],[529,100],[291,100]],'#120d1c');
      [[291,33,71],[496,33,73]].forEach(([x,w,sd])=>{mur(c,x,105,w,330,sd,16);rect(c,x,105,w,330,'rgba(10,8,30,.42)');rect(c,x-4,100,w+8,8,'#34335a');rect(c,x-4,100,w+8,1.5,'rgba(214,200,244,.4)')});
      rect(c,291,94,238,15,'#1c1320');rect(c,291,94,238,2,'rgba(255,196,150,.16)');
      poly(c,[[297,72],[324,95],[324,108],[297,90]],'#231726');poly(c,[[297,72],[324,95],[324,97],[297,75]],'rgba(255,196,150,.25)');
      c.save();c.translate(-42,DY3);const pa=(d,col)=>{c.fillStyle=col;c.fill(P(d))};
      /* le haut : un vrai toit. Pignon de pierre percé d'une ogive (claveaux, intrados visible côté gauche), rampants d'ardoise épais coiffés de neige,
         et, vu par l'ogive, le pignon du fond et le dessous du toit (plus petits, dans l'ombre) */
      {const OG='M338 124Q352 62 440 38Q528 62 542 124Z',O=P(OG),T=new Path2D('M284 124L440 -4L596 124Z '+OG);
        c.save();c.clip(T,'evenodd');mur(c,284,-6,312,132,97,15);rect(c,440,-6,156,132,'rgba(214,200,244,.07)');c.restore();
        /* intrados : l'épaisseur de l'arc, éclairée, visible à gauche et en haut */
        c.save();c.clip(O);c.fillStyle='#5a5990';c.fillRect(330,30,220,100);rect(c,330,30,220,100,'rgba(8,6,26,.0)');c.globalCompositeOperation='destination-out';c.translate(9,4);c.fillStyle='#000';c.fill(O);c.restore();
        /* claveaux */
        const q=(a,b,d,t)=>{const u=1-t;return[u*u*a[0]+2*u*t*b[0]+t*t*d[0],u*u*a[1]+2*u*t*b[1]+t*t*d[1]]},SG=[[[338,124],[352,62],[440,38]],[[440,38],[528,62],[542,124]]];
        SG.forEach((g,k)=>{for(let n=0;n<6;n++){const t0=n/6+.012,t1=(n+1)/6-.012,A=q(...g,t0),Bq=q(...g,t1),nr=(t,pt)=>{const e=q(...g,Math.min(1,t+.01)),d=q(...g,Math.max(0,t-.01)),dx=e[0]-d[0],dy=e[1]-d[1],l=Math.hypot(dx,dy);return[pt[0]+dy/l*12,pt[1]-dx/l*12]},A2=nr(t0,A),B2=nr(t1,Bq);
            poly(c,[A,A2,B2,Bq],['#4a4974','#3c3b62','#525080'][(n+k)%3]);c.strokeStyle='rgba(226,214,250,'+(k?.55:.3)+')';c.lineWidth=1.2;c.beginPath();c.moveTo(A2[0],A2[1]);c.lineTo(B2[0],B2[1]);c.stroke()}});
        poly(c,[[432,40],[448,40],[452,20],[428,20]],'#5a5990');rect(c,428,20,24,2,NE);
        /* rampants : chant d'ardoise, neige dessus, liseré de lune à droite, about des rives */
        poly(c,[[262,122],[440,-15],[440,-3],[282,128]],'#1e1a38');poly(c,[[618,122],[440,-15],[440,-3],[598,128]],'#2a2648');
        poly(c,[[258,120],[440,-21],[440,-14],[264,125]],NE);poly(c,[[622,120],[440,-21],[440,-14],[616,125]],'#e4eafc');
        poly(c,[[262,122],[282,128],[282,136],[262,131]],'#131229');poly(c,[[618,122],[598,128],[598,136],[618,131]],'#3a3862');
        [[300,96,16],[352,56,12],[540,64,14],[588,102,15]].forEach(([x,y,w])=>{c.fillStyle=NE;c.beginPath();c.ellipse(x,y,w,4.5,x<440?-.66:.66,0,TAU);c.fill()});
        /* derrière (dessiné sous ce qui existe) : pignon du fond et dessous du toit, ramenés vers le point de fuite */
        c.globalCompositeOperation='destination-over';
        c.save();c.translate(522,278);c.scale(.853,.853);c.translate(-522,-278);c.fillStyle='#17142c';c.fill(T,'evenodd');c.save();c.clip(O);c.fillStyle='#24214a';c.fillRect(330,30,220,100);c.globalCompositeOperation='destination-out';c.translate(7,3);c.fill(O);c.restore();c.restore();
        const bk=p=>[522+(p[0]-522)*.853,278+(p[1]-278)*.853];poly(c,[[282,128],[440,-3],bk([440,-3]),bk([282,128])],'#0f0c20');poly(c,[[598,128],[440,-3],bk([440,-3]),bk([598,128])],'#1a1730');
        c.globalCompositeOperation='source-over'}
      /* poutre de chêne : dessous sombre, fil du bois, ferrures */
      rect(c,318,112,244,20,'#2a1b2c');rect(c,318,112,244,4,'rgba(255,196,150,.3)');rect(c,318,127,244,5,'rgba(8,4,16,.5)');B(c,null,[318,114,244,14],16,'rgba(255,190,150,.1)',5,0,60,1.6);
      {const r=rnd(13);for(let x=322;x<560;x+=7+r()*16){const h=4+r()*13;poly(c,[[x-1.8,132],[x+1.8,132],[x,132+h]],'rgba(207,216,242,.78)')}[[268,126],[276,128],[606,128],[612,126]].forEach(([x,y])=>poly(c,[[x-2,y+4],[x+2,y+4],[x,y+16]],'rgba(207,216,242,.78)'))}
      [326,398,478,546].forEach(x=>{rect(c,x,109,9,26,'#150d1c');rect(c,x+7,109,2,26,'rgba(214,170,170,.5)')});
      pa('M338 132L370 132L338 176Z','#241828');pa('M542 132L510 132L542 176Z','#241828');
      [[300,31],[541,67]].forEach(([x,sd])=>{mur(c,x,124,39,360,sd,19);
        rect(c,x-7,118,53,13,PC);rect(c,x-7,118,53,3,NE);rect(c,x-7,129,53,2,'rgba(8,6,26,.5)');
        });c.restore();
      /* flancs des piliers de façade, tournés vers le milieu */
      poly(c,[[297,95],[308,95],[308,440],[297,440]],'#55548a');rect(c,307,95,1.5,345,'rgba(226,214,250,.5)');for(let y=101;y<440;y+=19)rect(c,297,y,11,1,'rgba(14,12,40,.4)');
      poly(c,[[499,95],[488,95],[488,440],[499,440]],'#131229');for(let y=101;y<440;y+=19)rect(c,488,y,11,1,'rgba(90,86,140,.25)');
      /* plan moyen : léger voile, pied noyé dans la brume des nuages */
      c.globalCompositeOperation='source-atop';c.fillStyle='rgba(120,100,168,.1)';c.fillRect(0,-80,W,H+80);c.fillStyle=lg(c,0,300,0,440,[[0,'rgba(108,86,144,0)'],[1,'rgba(108,86,144,.8)']]);c.fillRect(0,300,W,240);c.globalCompositeOperation='source-over'},LAYER);
    N.sol=LB.cacheLayer(W,H,c=>{const r=rnd(23),FY=362,NY=454,VP=[480,236],fx=(x,y)=>VP[0]+(x-VP[0])*(y-VP[1])/(NY-VP[1]),fx2=(x,y)=>VP[0]+(x-VP[0])*(y-VP[1])/(FY-VP[1]);
      /* parapet du fond, d'un bord à l'autre : dessus enneigé, face, créneaux à trois faces (le beffroi s'élève derrière lui) */
      mur(c,0,344,W,20,40,10);rect(c,0,339,W,5,'#8f93c0');rect(c,0,338,W,2.5,NE);
      for(let x=8;x<W-20;x+=46){const h=24+r()*8,y=339-h,sd=x+13<VP[0]?1:-1;mur(c,x,y,26,h,50+x,11);
        if(sd>0){poly(c,[[x+26,339],[x+26,y],[x+32,y+3],[x+32,339]],'#55548a')}else{poly(c,[[x,339],[x,y],[x-6,y+3],[x-6,339]],'#131229')}
        c.fillStyle=NE;c.beginPath();c.moveTo(x-1,y+1);c.quadraticCurveTo(x+13,y-7,x+27,y+1);c.lineTo(sd>0?x+32:x+27,y+(sd>0?4:1));c.lineTo(sd>0?x-1:x-6,y+(sd>0?1:4));c.closePath();c.fill()}
      /* dalles en fuite : plus claires au loin (lune rasante), pierres une à une, joints sombres à arête claire */
      c.fillStyle=lg(c,0,FY,0,NY,[[0,'#9498c8'],[.22,'#686ba0'],[1,'#3a3a66']]);c.fillRect(0,FY,W,NY-FY);
      const rg=[FY,369,378,389,403,421,438,NY];
      for(let j=0;j<rg.length-1;j++){const y0=rg[j],y1=rg[j+1],pas=56+j*9;
        for(let x=-((j*37)%pas)-pas*3;x<W+pas*3;x+=pas){const a=fx(x,y0),b=fx(x+pas,y0),d=fx(x+pas,y1),e=fx(x,y1);
          poly(c,[[a+1,y0+1],[b-1,y0+1],[d-1.5,y1-1],[e+1.5,y1-1]],['rgba(206,214,250,.10)','rgba(14,12,40,.18)','rgba(120,110,176,.12)','rgba(14,12,40,.05)'][r()*4|0]);
          c.strokeStyle='rgba(18,16,46,.6)';c.lineWidth=1+j*.2;c.beginPath();c.moveTo(a,y0);c.lineTo(e,y1);c.stroke()}
        rect(c,0,y1-1,W,1+j*.2,'rgba(18,16,46,.6)');rect(c,0,y1+j*.2,W,1,'rgba(224,230,255,.2)')}
      rect(c,0,FY,W,5,'rgba(10,8,30,.4)');
      /* neige : congères au pied du parapet, plaques sur les dalles */
      c.fillStyle=NE;[[100,364,230,6],[860,364,220,6],[470,364,260,4]].forEach(([x,y,w,h])=>{c.beginPath();c.ellipse(x,y,w*.5,h,0,0,Math.PI);c.fill()});
      [[300,372,60],[560,370,52],[40,372,120],[900,376,110],[150,446,90],[800,448,130],[610,430,60]].forEach(([x,y,w])=>{c.fillStyle='rgba(214,222,248,.82)';c.beginPath();c.ellipse(x,y,w*.5,3.2,0,0,TAU);c.fill();c.fillStyle='rgba(120,128,180,.35)';c.beginPath();c.ellipse(x+2,y+1.6,w*.42,1.6,0,0,Math.PI);c.fill()});
      /* rebord proche : dessus enneigé, face, larmier ; mur de la tour, modillons à trois faces, glaçons */
      rect(c,0,NY,W,4,NE);rect(c,0,NY+4,W,10,'#6d70a0');rect(c,0,NY+4,W,1.5,'rgba(120,128,180,.6)');rect(c,0,NY+14,W,4,PO);for(let x=-10;x<W;x+=40+r()*44)rect(c,x,NY+4,1.2,10,'rgba(14,12,40,.5)');
      mur(c,0,NY+18,W,H-NY-18+4,77,16);
      for(let x=26;x<W;x+=86){const sd=x+13<VP[0]?1:-1;poly(c,[[x,NY+14],[x+26,NY+14],[x+23,NY+34],[x+13,NY+46],[x+3,NY+34]],PC);poly(c,sd>0?[[x+26,NY+14],[x+31,NY+16],[x+27,NY+35],[x+23,NY+34]]:[[x,NY+14],[x-5,NY+16],[x-1,NY+35],[x+3,NY+34]],sd>0?'#5c5b92':'#131229');rect(c,x,NY+14,26,2,LI)}
      for(let x=8;x<W;x+=22+r()*50){const h=6+r()*16;poly(c,[[x-2.2,NY+17],[x+2.2,NY+17],[x,NY+17+h]],'rgba(207,216,242,.75)')}
      c.fillStyle=lg(c,0,NY+18,0,H,[[0,'rgba(8,6,26,.1)'],[1,'rgba(8,6,26,.78)']]);c.fillRect(0,NY+18,W,H-NY-18)},LAYER);
    return N}
  /* ciel : nuages mats devant la lune (à la place des filets d'avant) */
  function sky(c,t){if(!N)build();
    {const r=rnd(77);c.fillStyle='#eef2ff';for(let i=0;i<K.stars.n;i++){const x=r()*W,y=r()*r()*190,f=K.stars.f[0]+r()*K.stars.f[1];c.globalAlpha=.2+.6*(.5+.5*Math.sin(t*f+i*2.1));c.fillRect(x,y,2,2)}c.globalAlpha=1}
    if(!reduce){const S=K.shoot,n=Math.floor(t/S.every),u=(t-n*S.every)/S.dur;if(u<1){const r=rnd(11+n*7),x0=60+r()*360,y0=14+r()*70,e=1-(1-u)*(1-u),x=x0+170*e,y=y0+64*e,a=Math.sin(u*Math.PI);
        c.strokeStyle='rgba(238,242,255,'+(.8*a)+')';c.lineWidth=1.6;c.lineCap='round';c.beginPath();c.moveTo(x-46*a,y-17*a);c.lineTo(x,y);c.stroke();c.fillStyle='rgba(255,255,255,'+a+')';c.fillRect(x-1,y-1,2.4,2.4)}
      oiseaux(c,K.birds,t,'rgba(20,16,44,.75)')}
    nuages(c,K.clouds,N.cl,t)}
  /* brume qui dérive sur la mer de nuages, devant les pics et les tours */
  function sea(c,t){if(!N)build();for(let i=0;i<K.sea.length;i++){const [y,w,sp,a]=K.sea[i],span=W+w*2,x=span-((i*span*.37+t*sp)%span)-w;c.globalAlpha=a;c.drawImage(N.wisp,x-w/2,y-13,w,26)}c.globalAlpha=1}
  /* entre le beffroi et la grande cloche : flancs des piliers, neige qui tombe de la poutre quand elle sonne */
  function mid(c,t){if(!N)build();
    {const Q=K.rope,sw=Math.sin(t*Q.f)*Q.amp+(R&&R.bellAt!=null?28*(R.bellA||.3)*Math.exp(-(R.time-R.bellAt)*.9)*Math.sin((R.time-R.bellAt)*5.2-.6):0);c.strokeStyle='#17101e';c.lineWidth=2.4;c.lineCap='round';c.beginPath();c.moveTo(Q.x,92);c.quadraticCurveTo(Q.x+sw*.3,92+Q.len*.5,Q.x+sw,92+Q.len);c.stroke();
      c.strokeStyle='rgba(226,214,250,.3)';c.lineWidth=.8;c.beginPath();c.moveTo(Q.x+1,92);c.quadraticCurveTo(Q.x+1+sw*.3,92+Q.len*.5,Q.x+1+sw,92+Q.len);c.stroke()}
    [[263,0],[504,1.7]].forEach(([x,ph])=>{const Bn=K.banner,w=29,y0=104,y1=236,a=Math.sin(t*Bn.f+ph)*Bn.amp,b=Math.sin(t*Bn.f*1.4+ph+1)*Bn.amp;
      poly(c,[[x,y0],[x+w,y0],[x+w+a*.4,y1-30],[x+w+a,y1+b],[x+w*.5+a*.8,y1-13+b*.5],[x+a,y1-b],[x+a*.4,y1-30]],'#2e2a62');
      poly(c,[[x+w-5,y0],[x+w,y0],[x+w+a*.4,y1-30],[x+w+a,y1+b],[x+w-5+a,y1-4+b]],'rgba(214,200,244,.16)');
      c.strokeStyle='#a89668';c.lineWidth=1.4;c.beginPath();c.moveTo(x+3,y0+3);c.lineTo(x+3+a*.4,y1-32);c.moveTo(x+w-3,y0+3);c.lineTo(x+w-3+a*.4,y1-32);c.stroke();
      /* emblème : la petite cloche du titre, en ocre éteint */
      c.fillStyle='#a89668';c.beginPath();c.moveTo(x+w*.5-6+a*.2,y0+52);c.quadraticCurveTo(x+w*.5-5+a*.2,y0+38,x+w*.5+a*.2,y0+36);c.quadraticCurveTo(x+w*.5+5+a*.2,y0+38,x+w*.5+6+a*.2,y0+52);c.closePath();c.fill();c.beginPath();c.arc(x+w*.5+a*.2,y0+55,2,0,TAU);c.fill();
      rect(c,x-2,y0-2,w+4,4,'#17101e')});
    const a=R&&R.bellAt!=null?R.time-R.bellAt:99,amp=R?(R.bellA||.3):0;
    if(!reduce&&a<1.3&&amp>.2){const r=rnd(7+((R.bellAt*10)|0));c.fillStyle='rgba(207,216,242,.85)';for(let i=0;i<9;i++){const x=286+r()*224,d=r()*.3,k=a-d;if(k<0)continue;const y=72+26*k+330*k*k;if(y>360)continue;c.beginPath();c.arc(x-18*k,y,1.2+r()*1.6,0,TAU);c.fill()}}}
  /* un corbeau : posé (il tourne la tête), s'envole quand la cloche sonne, revient se poser */
  function corbeau(c,o,t,a,i){const C=K.crow;let x=o.x,y=o.y,fl=0,dir=-1;
    if(!reduce){if(a<C.out){const k=a/C.out,e=k*k;x=o.x-(o.x+60)*e;y=o.y-(150+i*40)*Math.sin(k*1.5)-30*e;fl=1}else if(a<C.away)return;else if(a<C.away+C.back){const k=(a-C.away)/C.back,e=1-(1-k)*(1-k);x=-50+(o.x+50)*e;y=o.y-(120+i*30)*(1-e)-26*Math.sin(k*Math.PI);fl=1;dir=1}}
    c.save();c.translate(x,y);c.scale(o.s*(fl?dir:(Math.sin(t*.37+i*3)>.55?-1:1)),o.s);c.fillStyle='#12101f';
    if(fl){const w=Math.sin(t*16+i);c.beginPath();c.ellipse(0,-4,8,3.4,0,0,TAU);c.fill();poly(c,[[6,-5],[12,-6],[7,-2]],'#12101f');poly(c,[[-2,-5],[-8,-5-13*w],[-13,-4-8*w],[3,-3]],'#12101f');poly(c,[[-1,-4],[-5,-4-10*w],[2,-3]],'#2a2742');poly(c,[[-7,-4],[-15,-3],[-8,-1]],'#12101f')}
    else{const b=Math.max(0,Math.sin(t*1.1+i*2))*.6;c.beginPath();c.ellipse(0,-6-b,6.5,4.6,-.35,0,TAU);c.fill();c.beginPath();c.arc(5,-11-b,3.4,0,TAU);c.fill();poly(c,[[7.5,-12-b],[13,-10.5-b],[7.5,-9-b]],'#12101f');poly(c,[[-4,-5-b],[-13,-1],[-5,-2-b]],'#12101f');
      c.strokeStyle='rgba(214,200,244,.55)';c.lineWidth=1;c.beginPath();c.arc(5,-11-b,3.4,3.6,5.6);c.stroke();c.beginPath();c.ellipse(0,-6-b,6.5,4.6,-.35,3.5,5.3);c.stroke();rect(c,-1,-2,1,3,'#12101f');rect(c,2,-2,1,3,'#12101f')}
    c.restore()}
  /* devant : fanion sur le parapet, corbeaux, neige soufflée qui file sur les dalles */
  function front(c,t){if(!N)build();const F=K.flag;rect(c,F.x-1,F.y,2,66,'#17112a');rect(c,K.flag2[0]-1,K.flag2[1],2,62,'#17112a');fanion(c,K.flag2[0],K.flag2[1]+1,F,t,2.4,'#5a4a86');
    {const G=K.garland,sg=G.sag+Math.sin(t*.8)*5,cx=(G.a[0]+G.b[0])/2+Math.sin(t*.6)*4,cy=(G.a[1]+G.b[1])/2+sg,pt=u=>{const v=1-u;return[v*v*G.a[0]+2*v*u*cx+u*u*G.b[0],v*v*G.a[1]+2*v*u*cy+u*u*G.b[1]]};
      c.strokeStyle='#17112a';c.lineWidth=1.1;c.beginPath();c.moveTo(G.a[0],G.a[1]);c.quadraticCurveTo(cx,cy,G.b[0],G.b[1]);c.stroke();
      for(let i=1;i<=G.n;i++){const p=pt(i/(G.n+1)),w=reduce?0:Math.sin(t*G.f+i*1.3)*3.2;c.fillStyle=['#5a4a86','#8478a8','#3e3a6e','#9a8a78'][i%4];c.beginPath();c.moveTo(p[0]-3.6,p[1]);c.lineTo(p[0]+3.6,p[1]);c.lineTo(p[0]-w,p[1]+10);c.closePath();c.fill()}}
    /* fenêtres des tours de l'ordre : la flamme vacille */
    K.tours.forEach(([x,k],i)=>{const w=.5+.5*Math.sin(t*K.win.f+i*1.9)*Math.sin(t*K.win.f*2.7+i);c.fillStyle='rgba(255,244,210,'+(K.win.a*w)+')';c.fillRect(x-3*k,K.toursY-78*k,6*k,14*k)});
    fanion(c,F.x,F.y+1,F,t,.6,'#5a4a86');
    const a=R&&R.bellAt!=null?R.time-R.bellAt:99;K.crows.forEach((o,i)=>corbeau(c,o,t,a-i*.12<0?0:a-i*.12,i));
    for(let i=0;i<K.wisps.length;i++){const [y,w,sp,al]=K.wisps[i],span=W+w*2,x=span-((i*span*.41+t*sp)%span)-w;c.globalAlpha=al;c.drawImage(N.wisp,x-w/2,y-8,w,16)}c.globalAlpha=1}
  return{sky,mid,front,sway,cloche,ciel,loin,drawBeff,sol,recul,sea}})();

BELL[0]=398+DEC_T.p3.recul.dx;
return{on:()=>on,set(b){on=!!b;BELL[0]=398+(on?DEC_T.p3.recul.dx:0);if(on)P1.swap();else P1.unswap()},T:DEC_T,P1,P2,P3};
})();
