/* ---------- intro et outro du Chapitre III (cadre commun LB.cine, shared/js/24-cine.js, comme aux Chapitres I et II) ----------
   Planche validée le 8 déc. 2026 (docs/planches/c3-cine-da.html) : mêmes plans, durées et légendes que la maquette du 7 déc., recalés sur le
   décor dans la DA du C1 (lune mate grande source, égarés et Sonneur à contre-jour, une touche chaude ; pas de halo ni de rayon). Intro : 5 plans,
   le dernier porte le titre (LB.title). Outro : 6 plans ; le 5 (le nord) et le carton « à suivre » (LB.nextCard) sont inchangés. Une légende par
   plan (HTML sous l'image), les paroles de la berceuse en graphie de chanson (song:true). Durées dans CINE3_D, autres temps dans CT (les sons de
   84-sfx.js les lisent). Décor, Veilleur et villageois du combat (DEC et SC3, 60-da-scenes.js). Aucun Math.random.
   Drapeaux « vue » : lb-ch3-intro (écrit à la fin ou au passage) ; l'outro n'a pas de drapeau (rejouable depuis le menu). */
const CINE3_D={intro:[6,7,7,7,6],outro:[6,7,6,7,7,7]};
const CT={
  a:{z:[1,1.15],fx:[480,470],fy:[270,250],ombre:[.06,.3]},                                                      /* A : la forêt, la tour qui veille */
  b:{z:1.5,fx:[360,440],fy:360,t0:.2,step:1.15,walk:3.2,drop:.4,grow:.6,from:512,u:[.2,.5,.8],to:[[418,438],[455,437],[492,439]],sheaf:14},   /* B : le cortège monte le chemin, gerbes au pied */
  c:{z:[2.9,1.75],fy:[132,372],fx1:690,hold:.4},                                                                /* C : cloche muette puis Sonneur (hold : part du plan sans bouger) */
  d:{z:1.9,fx:505,fy:392,perdu:2.5,debut:2.7,duree:3.2,yeux:[3.6,.5,1.2],y:466,x:520,grow:.18,tremble:40,pas:[396,640],yv:456,
     bois:[[338,377],[398,391],[606,384],[668,396]]},                                                            /* D : la nuit, un villageois se perd */
  e:{walk:3.6,from:-70,titre:.6,yeux:[1.4,.35,1]},                                                              /* E : le Veilleur entre à sa place de combat */
  o1:{z:1.7,fx:400,fy:340,ig:3.1,igD:.6,spark:[2.4,.8],ring:[3.1,1.4],clochette:[3.6,1.2],lever:1.6,baisse:[4.6,1.2]},   /* outro 1 : la lanterne */
  o2:{t0:1.2,step:.55,marche:5.8,x:[470,560,640,720,420,780]},                                                  /* outro 2 : le matin, les égarés rentrent au loin */
  o3:{mont:[.6,3.2],cercle:[1.2,.22,.5],n:14,rx:196,ry:10,cy:442},                                              /* outro 3 : la tour, le cercle de bougies */
  o4:{zoom:4.4,glas:[.9,3.2],clochette:[.9,3.2,5.2],duree:1.6},                                                 /* outro 4 : le Sonneur */
  o5:{zoom:7},                                                                                                  /* outro 5 : le nord */
  o6:{montee:2.5,oscille:6}                                                                                     /* outro 6 : carton */
};
const CINE3=(()=>{
  const {glow,clampCam,cam,vig,mist}=FX3;
  const {GY,VX,RIM,TX,TP,sm,pv,pathX,shade,lift,scene,warm,eyes,WOOD,veil,vill,sheaf,LP,lanterne,ring,sonneur,notes,SON,bellRoots}=SC3;
  const camS=SC3.cam,mistS=SC3.mist;
  /* ---------- intro ---------- */
  const intro=[
   /* A : la forêt, la tour qui veille, la lumière qui faiblit ; le petit cortège du décor est retiré (les villageois arrivent au plan B) */
   (p,t,lt,st,c)=>{const A=CT.a;camS(c,lerp(A.z[0],A.z[1],sm(p)),lerp(A.fx[0],A.fx[1],p),lerp(A.fy[0],A.fy[1],p));scene(c,t);c.restore();shade(c,A.ombre[0]+A.ombre[1]*sm(p));DEC.front(c)},
   /* B : le cortège monte le chemin des offrandes et rapetisse avec la distance ; gerbes posées au pied de la tour (berceuse, 1re partie) */
   (p,t,lt,st,c)=>{const B=CT.b;camS(c,B.z,lerp(B.fx[0],B.fx[1],sm(p)),B.fy);scene(c,t);
     const P=B.u.map((u,i)=>{const t0=B.t0+i*B.step,q=clp((lt-t0)/B.walk,0,1),y=lerp(B.from,B.to[i][1],sm(q)),x=lerp(pathX(B.from,u),B.to[i][0],sm(q)),mv=q>0&&q<1;return{i,x,y,mv,t0,tx:B.to[i][0],ty:B.to[i][1]}});
     P.sort((a,b)=>a.y-b.y).forEach(({i,x,y,mv,t0,tx,ty})=>{if(lt<t0)return;const d=clp((lt-(t0+B.walk+B.drop))/B.grow,0,1);if(d>0)sheaf(c,tx+B.sheaf,ty+2,pv(ty)*(.95*sm(d)+.05));
       vill(c,x,y,pv(y),lt,{k:i,ph:lt*5.2+i,still:!mv,a:clp((lt-t0)/.4,0,1)},true)});
     c.restore();shade(c,.12);DEC.front(c)},
   /* C : la cloche muette sous ses racines, puis, plus bas, le Sonneur à contre-jour qui chante (berceuse, fin) */
   (p,t,lt,st,c)=>{const K=CT.c,u=sm((p-K.hold)/(1-K.hold));camS(c,lerp(K.z[0],K.z[1],u),lerp(TX,K.fx1,u),lerp(K.fy[0],K.fy[1],u));scene(c,t,{noSonneur:true});
     bellRoots(c,t);sonneur(c,SON.x,SON.y,SON.s,t);notes(c,SON.x-2,SON.y-SON.s*44-8,t,.9);
     c.restore();shade(c,.06);DEC.front(c)},
   /* D : un villageois se perd ; ses racines et les regards du bois disent qu'il se perd (plus de grande lueur verte) */
   (p,t,lt,st,c)=>{const D=CT.d,tr=sm((lt-D.debut)/D.duree),out=lt>D.perdu;
     camS(c,D.z,D.fx,D.fy);scene(c,t,{far:(c,t)=>D.bois.forEach((e,i)=>eyes(c,e[0],e[1],.55,.9*sm((lt-D.yeux[0]-i*D.yeux[1])/D.yeux[2]),12))});
     vill(c,D.pas[0],D.yv,pv(D.yv),t,{k:1,still:true},false);vill(c,D.pas[1],D.yv,pv(D.yv),t,{k:2,still:true},true);
     const sh=tr>0&&tr<1?Math.sin(lt*D.tremble)*1.6*tr:0,gr=pv(D.y)*(1+D.grow*tr);
     c.save();c.translate(sh,0);vill(c,D.x,D.y,gr,t,{k:0,still:true,roots:tr,out},false);c.restore();
     c.restore();shade(c,.2+.1*tr);DEC.front(c)},
   /* E : le Veilleur entre à sa place de combat (x 230, échelle 1) ; titre */
   (p,t,lt,st,c)=>{const E=CT.e;scene(c,t,{far:(c,t)=>WOOD.forEach((e,i)=>eyes(c,e[0],e[1],e[2],.7*sm((lt-E.yeux[0]-i*E.yeux[1])/E.yeux[2]),12))});
     const u=clp(lt/E.walk,0,1);veil(c,lerp(E.from,VX,sm(u)),u<1?'walk':'idle',lt);
     shade(c,.12-.08*sm(lt/3));DEC.front(c);
     LB.title(c,lt,E.titre,{col:LB.CH_COL[3],sub:_('Chapter III · Hollow Roots','Chapitre III · Hollow Roots')})}
  ];
  /* ---------- outro ---------- */
  const outro=[
   /* 1 : la lanterne de la tour (laiton mat), éteinte ; l'étincelle part de la lanterne du Veilleur ; lueur en petit sprite, ondes fines */
   (p,t,lt,st,c)=>{const O=CT.o1;camS(c,O.z,O.fx,O.fy);scene(c,t);
     const ig=sm((lt-O.ig)/O.igD);lanterne(c,ig,t);
     const k=sm(lt/O.lever)*(1-sm((lt-O.baisse[0])/O.baisse[1])),r=veil(c,VX,'raise',t,{k});
     const L=r&&r.lx!=null?[VX+r.lx,GY+r.ly]:[VX+60,GY-150];
     const u=clp((lt-O.spark[0])/O.spark[1],0,1);if(u>0&&u<1){const px=lerp(L[0],LP.x,u),py=lerp(L[1],LP.y+21*LP.s,u)-Math.sin(u*Math.PI)*40;warm(c,px,py,14,.9);c.fillStyle='#fff3d0';c.beginPath();c.arc(px,py,2.2,0,TAU);c.fill()}
     const w=clp((lt-O.ring[0])/O.ring[1],0,1);ring(c,LP.x,LP.y+21*LP.s,8+w*70,'255,214,140',(1-w)*.6,1.6,.6);
     const cw=clp((lt-O.clochette[0])/O.clochette[1],0,1);if(cw>0&&cw<1)for(let i=0;i<2;i++)ring(c,VX+52,GY-112,6+cw*22+i*8,'226,214,160',(1-cw)*.55,1.2);
     c.restore();shade(c,.16-.1*ig);DEC.front(c)},
   /* 2 : le matin éclaircit (voile pâle, brume qui se lève) ; les égarés rentrent au loin, derrière les troncs et le Veilleur */
   (p,t,lt,st,c)=>{const O=CT.o2;
     camS(c,lerp(1,1.12,sm(p)),lerp(520,430,p),lerp(290,300,p));
     scene(c,t,{back:(c,t)=>O.x.forEach((x0,i)=>{const q=clp((lt-(O.t0+i*O.step))/O.marche,0,1),x=x0-q*(x0+120),y=433+(i%3),mv=q>0&&q<1;if(x>-60)vill(c,x,y,.42+(i%3)*.03,t,{k:i%3,ph:lt*3.4+i,still:!mv,out:true},false)})});
     lanterne(c,.9,t);veil(c,VX,'idle',t);c.restore();
     lift(c,.04+.1*sm(p));mistS(c,t,420,6,.22*(1-.5*sm(p)),21,4);DEC.front(c)},
   /* 3 : la lumière monte le long de la tour (liseré qui vire au chaud), puis l'arche et la cloche ; un cercle de bougies se ferme (berceuse, 2e partie) */
   (p,t,lt,st,c)=>{const O=CT.o3,up=sm((lt-O.mont[0])/O.mont[1]),N=O.n,CX=TX,CY=O.cy,RX=O.rx,RY=O.ry;
     const cand=(c,i)=>{const a=i/N*TAU+.4,u=sm((lt-O.cercle[0]-i*O.cercle[1])/O.cercle[2]);if(u<=0)return;const x=CX+Math.cos(a)*RX,y=CY+Math.sin(a)*RY,f=.85+.15*Math.sin(t*12+i);
       warm(c,x,y-8,12,.5*u);c.fillStyle='#d8ccaa';c.fillRect(x-1.2,y-7,2.4,7);c.fillStyle='rgba(255,236,190,'+u+')';c.beginPath();c.ellipse(x,y-10,1.6,3.4*f,0,0,TAU);c.fill()};
     camS(c,1.15,460,270);
     scene(c,t,{back:(c)=>{for(let i=0;i<N;i++)if(Math.sin(i/N*TAU+.4)<0)cand(c,i)}});
     {const yTop=lerp(430,96,up);c.save();c.beginPath();c.rect(0,yTop,W,H);c.clip();
         const e0=TP(TX+40,0),e1=TP(TX+27,-150);c.strokeStyle='rgba(255,206,130,'+(.55*Math.min(1,up*3))+')';c.lineWidth=2.4;c.beginPath();c.moveTo(e0[0],e0[1]);c.lineTo(e1[0],e1[1]);c.stroke();
         const lit=new Path2D();[[12,0],[9,-150],[27,-150],[40,0]].map(q=>TP(TX+q[0],q[1])).forEach((p,i)=>i?lit.lineTo(p[0],p[1]):lit.moveTo(p[0],p[1]));lit.closePath();c.fillStyle='rgba(255,196,120,'+(.07*Math.min(1,up*3))+')';c.fill(lit);c.restore();
         const b=sm((up-.7)/.3);if(b>0){const a0=TP(TX-11,-128),a1=TP(TX-11,-150),a2=TP(TX,-166),a3=TP(TX+11,-150),a4=TP(TX+11,-128);c.fillStyle='rgba(120,92,40,'+.8*b+')';c.beginPath();c.moveTo(...a0);c.lineTo(...a1);c.quadraticCurveTo(...a2,...a3);c.lineTo(...a4);c.fill();
           const h0=TP(TX+4,-146);c.fillStyle='rgba(255,230,170,'+.6*b+')';c.fillRect(h0[0],h0[1],2.4,26);warm(c,TX,TP(TX,-140)[1],40,.35*b)}}
     for(let i=0;i<N;i++)if(Math.sin(i/N*TAU+.4)>=0)cand(c,i);
     const rr=sm((lt-O.cercle[0]-N*O.cercle[1])/1.2);if(rr>0&&rr<1)ring(c,CX,CY,RX*(1+(1-rr)*.06),'255,214,140',.4*Math.sin(rr*Math.PI),1.4,RY/RX);
     lanterne(c,1,t);c.restore();shade(c,.1*(1-up));DEC.front(c)},
   /* 4 : le glas en ondes fines autour de la cloche seulement, sans halo ; le Sonneur à contre-jour */
   (p,t,lt,st,c)=>{const O=CT.o4,u=sm(lt/O.zoom);camS(c,lerp(2.5,1.5,u),lerp(TX,690,u),lerp(140,330,u));scene(c,t,{noSonneur:true});
     lanterne(c,1,t);const bell=[TX,TP(TX,-140)[1]];
     O.glas.forEach(n=>{const d=lt-n;if(d>0&&d<O.duree){const b=d/O.duree;for(let i=0;i<3;i++)ring(c,bell[0],bell[1],14+b*(80+i*24),'255,222,150',(1-b)*(.6-i*.16),2.2-i*.5,.9);
       const h0=TP(TX+4,-146);c.fillStyle='rgba(255,232,176,'+.7*(1-b)+')';c.fillRect(h0[0],h0[1],2.4,26)}});
     let chime=-1;O.clochette.forEach(n=>{const d=lt-n;if(d>0&&d<1.1)chime=d/1.1});
     sonneur(c,SON.x,SON.y,SON.s,t,{chime});notes(c,SON.x-2,SON.y-SON.s*44-8,t,.9);
     c.restore();shade(c,.06);DEC.front(c)},
   /* 5 : le nord, fermé au monde par le froid : une autre tour, sa lueur qui faiblit (inchangé) */
   (p,t,lt,st,c)=>{const [z,fx,fy]=clampCam(lerp(1.0,1.12,sm(lt/CT.o5.zoom)),lerp(480,560,sm(lt/CT.o5.zoom)),270);cam(c,z,fx,fy);frost(c,lt,t);c.restore()},
   /* 6 : à suivre (LB.nextCard), même format qu'aux Chapitres I et II ; l'emblème deviné du chapitre suivant : un livre de glace ouvert (inchangé) */
   (p,t,lt,st,c)=>{LB.nextCard(c,lt,{n:4,name:'Frostbound',col:LB.CH_COL[4],decor:c=>livre(c,lt,t)})}
  ];
  function frost(c,lt,t){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#04080f');g.addColorStop(.6,'#0b1a2a');g.addColorStop(1,'#17304a');c.fillStyle=g;c.fillRect(0,0,W,H);
    glow(c,480,330,380,'120,180,230',.22);
    const r=rng(4);for(let L=0;L<3;L++){c.fillStyle=['#0d2236','#0a1a2a','#07121e'][L];c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=40){c.lineTo(x,400+L*30+Math.sin(x*.011+L*2)*26+(r()-.5)*14)}c.lineTo(W,H);c.fill()}
    c.save();c.translate(640,420);c.fillStyle='rgba(8,20,34,.9)';c.beginPath();c.moveTo(-26,0);c.lineTo(-18,-200);c.lineTo(-28,-214);c.lineTo(0,-290);c.lineTo(28,-214);c.lineTo(18,-200);c.lineTo(26,0);c.fill();
    const f=Math.max(0,.4+.3*Math.sin(t*2.3)*Math.sin(t*.7)-.12*lt/7);glow(c,0,-170,90,'160,215,255',.5*f);c.fillStyle='rgba(215,240,255,'+(.8*f)+')';c.fillRect(-4,-176,8,22);c.restore();
    mist(c,t,395,7,'150,190,225',.3,8,6);
    for(let i=0;i<110;i++){const q=rng(i+3),x=(q()*W+t*(18+q()*22)+Math.sin(t+i)*14)%W,y=(q()*H+t*(24+q()*30))%H;c.fillStyle='rgba(225,240,255,'+(.25+q()*.5)+')';c.beginPath();c.arc(x,y,.8+q()*1.6,0,7);c.fill()}
    vig(c,.55)}
  /* fond du carton « à suivre » (le texte est LB.nextCard, comme aux Chapitres I et II) : fond sombre bleu glace, le livre de glace ouvert, flocons */
  function livre(c,lt,t){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#02040a');g.addColorStop(.5,'#06121e');g.addColorStop(1,'#0c2a3a');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.save();c.globalCompositeOperation='screen';for(let i=0;i<6;i++){const x=140+i*140+Math.sin(t*.5+i)*30;c.fillStyle='rgba(120,190,240,.04)';c.beginPath();c.moveTo(x,-20);c.lineTo(x+34,-20);c.lineTo(x-60+i*8,560);c.lineTo(x-170+i*8,560);c.fill()}c.restore();
    const bob=Math.sin(t*.9)*5,by=345+bob,fl=Math.sin(t*1.3)*2.5;c.save();c.globalAlpha=sm(lt/CT.o6.montee);
    glow(c,480,by-30,270,'150,210,255',.2+.06*Math.sin(t*1.6));glow(c,480,by-80,130,'225,246,255',.16);
    const Q=(a,b,cc,u)=>[(1-u)*(1-u)*a[0]+2*(1-u)*u*b[0]+u*u*cc[0],(1-u)*(1-u)*a[1]+2*(1-u)*u*b[1]+u*u*cc[1]];
    const top=(s,u)=>Q([480,by-14],[480+s*90,by-66+(s>0?fl:0)],[480+s*172,by-44+(s>0?fl*1.6:0)],u),bot=(s,u)=>Q([480,by+36],[480+s*90,by+6],[480+s*176,by+34],u),P=(s,u,v)=>{const A=top(s,u),B=bot(s,u);return[A[0]+(B[0]-A[0])*v,A[1]+(B[1]-A[1])*v]};
    const poly=pt=>{c.beginPath();for(let i=0;i<=20;i++){const p=pt(i/20);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}};
    c.fillStyle='#07182a';c.beginPath();c.moveTo(480,by+54);c.quadraticCurveTo(390,by+34,296,by+52);c.lineTo(292,by+64);c.quadraticCurveTo(390,by+48,480,by+68);c.quadraticCurveTo(570,by+48,668,by+64);c.lineTo(664,by+52);c.quadraticCurveTo(570,by+34,480,by+54);c.fill();
    c.fillStyle='#0d2a44';c.beginPath();c.moveTo(480,by+44);c.quadraticCurveTo(388,by+22,300,by+36);c.lineTo(286,by-34);c.quadraticCurveTo(300,by-52,320,by-52);c.lineTo(334,by-50);c.quadraticCurveTo(480,by-90,626,by-50);c.lineTo(640,by-52);c.quadraticCurveTo(660,by-52,674,by-34);c.lineTo(660,by+36);c.quadraticCurveTo(572,by+22,480,by+44);c.fill();
    c.strokeStyle='rgba(150,210,255,.55)';c.lineWidth=2;c.stroke();
    for(const s of[-1,1]){
      for(let k=3;k>=1;k--){c.save();c.translate(s*k*1.6,k*2.2);poly(u=>P(s,u,1));c.strokeStyle='rgba(205,236,255,'+(.55-k*.12)+')';c.lineWidth=1.3;c.stroke();c.restore()}
      c.beginPath();for(let i=0;i<=20;i++){const p=top(s,i/20);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}for(let i=20;i>=0;i--){const p=bot(s,i/20);c.lineTo(p[0],p[1])}c.closePath();
      const gr=c.createLinearGradient(480+s*172,0,480,0);gr.addColorStop(0,'rgba(140,195,240,.62)');gr.addColorStop(.7,'rgba(205,236,255,.82)');gr.addColorStop(1,'rgba(150,200,235,.7)');c.fillStyle=gr;c.fill();c.strokeStyle='rgba(235,250,255,.9)';c.lineWidth=1.6;c.stroke();
      c.save();c.clip();c.fillStyle='rgba(255,255,255,.2)';c.beginPath();c.moveTo(480+s*60,by-80);c.lineTo(480+s*92,by-80);c.lineTo(480+s*30,by+60);c.lineTo(480+s*8,by+60);c.fill();c.fillStyle='rgba(255,255,255,.12)';c.beginPath();c.moveTo(480+s*118,by-80);c.lineTo(480+s*128,by-80);c.lineTo(480+s*86,by+60);c.lineTo(480+s*76,by+60);c.fill();c.restore()}
    c.strokeStyle='rgba(40,90,140,.6)';c.lineWidth=1.5;c.lineCap='round';
    for(let k=0;k<6;k++){const v=.2+k*.11,u0=.2,u1=[.86,.9,.7,.88,.8,.55][k];c.beginPath();for(let i=0;i<=12;i++){const p=P(-1,u0+(u1-u0)*i/12,v);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke()}
    {const m=P(1,.46,.4);c.save();c.translate(m[0],m[1]);c.strokeStyle='rgba(30,85,140,.75)';c.lineWidth=1.8;for(let k=0;k<6;k++){c.save();c.rotate(k*Math.PI/3+t*.05);c.beginPath();c.moveTo(0,0);c.lineTo(0,-22);c.moveTo(0,-12);c.lineTo(-6,-18);c.moveTo(0,-12);c.lineTo(6,-18);c.stroke();c.restore()}c.restore();
     for(let k=0;k<2;k++){c.beginPath();for(let i=0;i<=10;i++){const p=P(1,.2+(.5-k*.12)*i/10,.78+k*.1);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke()}}
    c.strokeStyle='rgba(190,230,255,.9)';c.lineWidth=2.4;c.beginPath();c.moveTo(488,by+34);c.quadraticCurveTo(494,by+56,486,by+72);c.stroke();
    const rr=rng(33);for(let i=0;i<18;i++){const s=i%2?1:-1,p=top(s,.12+rr()*.85),h=7+rr()*16;c.fillStyle='rgba(240,252,255,'+(.6+.3*Math.sin(t*2+i))+')';c.beginPath();c.moveTo(p[0]-3,p[1]+2);c.lineTo(p[0]+(rr()-.5)*4,p[1]-h);c.lineTo(p[0]+3,p[1]+2);c.fill()}
    c.restore();
    for(let i=0;i<46;i++){const q=rng(121+i),x=q()*W,u=(q()+t*(.04+q()*.07))%1,y=560-u*580;c.fillStyle='rgba(225,240,255,'+(.4*Math.sin(u*Math.PI))+')';c.beginPath();c.arc(x+Math.sin(t*1.4+i)*8,y,1+q()*2,0,7);c.fill()}
    mist(c,t,520,6,'60,120,160',.4,8,4);vig(c,.55)}
  /* légendes : les paroles de la berceuse (song) sont les 1re et 2e parties du chant du village ; formulations proposées, à confirmer par le projet Lore */
  const CAP={
   intro:[["In the heart of the forest, a village looks after a tower. No one remembers why. They only say it brings good fortune, and that abandoning it would bring bad luck.","Au cœur de la forêt, un village garde une tour. Personne ne sait plus pourquoi. On dit seulement qu'elle porte chance et que l'abandonner porterait malheur."],
     ['Seven brave souls stood united against adversity.',"Sept vaillants s'unirent contre l'adversité.",1],
     ['And the six followed the strongest, forever.','Et les six suivirent le plus fort, à jamais.',1],
     ["Every evening, the tower bell called the villagers home. But one night, it fell silent. Some were in the forest. They did not find their way back.","Chaque soir, la cloche de la tour appelait les villageois à rentrer. Mais une nuit, elle s'est tue. Certains étaient dans la forêt. Ils n'ont pas retrouvé leur chemin."],
     ['','']],
   outro:[["The Watcher relights the tower's dead lantern with the flame from his own. Both burn with the same flame.","Le Veilleur rallume la lanterne éteinte de la tour avec la flamme de sa propre lanterne. Les deux brûlent de la même flamme."],
     ["By morning, the light has returned to the lost ones. They remember nothing and return to the village. There, people will say the tower brought them good fortune.","Au matin, la lumière est revenue aux égarés. Ils ne se souviennent de rien et rentrent au village. Là-bas, on dira que la tour leur a porté chance."],
     ['They closed a ring around the enemy, so that it would never flee.',"Ils firent cercle autour de l'ennemi, pour qu'il ne s'enfuie jamais.",1],
     ["The one who sang was a Bellringer. He rings the tower bell and sings what the village repeats without understanding. He will never leave it.","Celui qui chantait était un Sonneur. Il fait sonner la cloche de la tour et chante ce que le village répète sans le comprendre. Il ne la quittera plus."],
     ["Far to the north, in a land the cold has cut off from the world, another tower is failing. No one climbs it to keep watch anymore. People have forgotten why it stands there.","Loin au nord, dans une contrée que le froid a coupée du monde, une autre tour faiblit. Plus personne ne monte la garder. On a oublié pourquoi elle est là."],
     ['Chapter IV · Frostbound. To be continued.','Chapitre IV · Frostbound. À suivre.']]};
  const mkScenes=(k,sh)=>()=>CINE3_D[k].map((d,i)=>({d,en:CAP[k][i][0],fr:CAP[k][i][1],song:!!CAP[k][i][2],col:k==='outro'&&i===5?LB.CH_COL[4]:'',draw:sh[i],cue:cues3(k,i)}));
  return{
    intro:LB.cine.create({key:'intro',scenes:mkScenes('intro',intro)}),
    outro:LB.cine.create({tale:'outro',scenes:mkScenes('outro',outro)})}   /* tale : « Toute l'histoire » (shared/js/31-feats.js), l'outro n'a pas de clé de vue */
})();
const INTRO3=CINE3.intro,OUTRO3=CINE3.outro;
