/* ================= PHASE III : décor du sommet du Clocher, recomposé en trois plans le 18 décembre =================
   (planche docs/planches/c1-decors-vivants.html, méthode dans 21-decor-kit.js, réglages DK.T.p3)
   PREMIER PLAN : la terrasse (dalles en fuite, parapet à créneaux enneigés d'un bord à l'autre, rebord, mur à modillons et glaçons), le fanal.
   PLAN MOYEN : le beffroi derrière le parapet (pavillon à quatre piliers, pignon de pierre percé d'une ogive, rampants enneigés, bannières, corde), le pied dans la brume ; sa cloche en volume.
   LOINTAIN : ciel, lune peinte, pics enneigés, mer de nuages en trois bancs, tours de l'ordre qui en sortent.
   Vie : la cloche se balance au vent et son battant suit avec retard, corbeaux qui s'envolent quand elle sonne, neige de la poutre, nuages devant la lune, étoile filante, oiseaux, brume sur les nuages,
   fanions, neige soufflée sur les dalles. Le repère de la maquette (sol à 452) est décalé de DY3 pour que la plateforme tombe sur DECK : positions de jeu, timings, sons et logique ne bougent pas.
   Calques fixes cuits une fois par BEL3.build() à l'entrée de la phase (beginP3), jamais en combat ; ni filtre ni ombre portée ; mouvement réduit : tout figé. */
const DY3=DECK-452;                 /* maquette -> jeu (vertical) */
/* la cloche : pivot en BELL[1]-18 ; ondes, contres et final partent de là. En jeu elle est dessinée à l'échelle du beffroi (DK.T.p3.recul.s) ; BEL3.bell la dessine grandeur maquette (final, outro). */
const BELL=[398+DK.T.p3.recul.dx,DK.T.p3.recul.o[1]+(108-DK.T.p3.recul.o[1])*DK.T.p3.recul.s+18];
const FANAL3=[68,470+DY3];          /* fanal : socle posé au premier plan, à gauche */
const BEL3=(()=>{
  const {TAU,rnd,P,B,lg,rect,poly,nuage,puff,nuages,fanion,oiseaux}=DK,K=DK.T.p3,NE='#cfd8f2',LI='rgba(214,200,244,.55)',PC='#47466e',PO='#1a1934';
  const calq=(fn,dx)=>LB.cacheLayer(W,H,c=>{c.translate(dx||0,DY3);fn(c)},LAYER);
  const blob=(rgb,a)=>LB.cacheLayer(64,64,c=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');c.fillStyle=g;c.fillRect(0,0,64,64)},LAYER);
  let L=null;
  /* mémoire (LB.mem) : calques du sommet libérés hors de la phase III (et du menu ouvert pendant elle : la reprise ne rebâtit rien en combat) ; build() les refait au besoin */
  LB.mem.set('c1-belfry',{uses:['p3','menu'],free:()=>{if(L){for(const k in L){const v=L[k];if(Array.isArray(v))v.forEach(LB.mem.zero);else LB.mem.zero(v)}L=null}}});
  /* brumes basses et neige : tirages faits une fois */
  const brume=y=>Array.from({length:9},(_,i)=>{const r=rnd(100+i*7+(y|0)),x=r()*1200,w=110+r()*190;return{x,w,dy:(r()-.5)}});
  const BR=[brume(388),brume(420)];
  const FL=(()=>{const r=rnd(77),a=[];for(let i=0;i<70;i++)a.push({x:r()*1000,vx:18+r()*30,y:r()*560,vy:12+r()*26,a:.2+r()*.55,s:.6+r()*1.5});return a})();
  const CL='M-24 14Q-34 40 -40 72Q-46 90 -62 102H62Q46 90 40 72Q34 40 24 14Q0 4 -24 14Z';
  const sway=t=>K.sway.a*Math.sin(t*K.sway.f)+K.sway.a2*Math.sin(t*K.sway.f2+1);
  /* pierre du sommet : assises à joints décalés, pierres une à une (claires ou sombres), flanc d'ombre à gauche, liseré de lune à droite */
  function mur(c,x,y,w,h,seed,hc){const r=rnd(seed);hc=hc||17;rect(c,x,y,w,h,'#2b2a4c');c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
    for(let j=0,yy=y;yy<y+h;j++,yy+=hc){let xx=x-r()*30;while(xx<x+w){const ww=24+r()*26;c.fillStyle='rgba('+(r()<.5?'128,120,180':'8,6,28')+','+(.1+r()*.2)+')';c.beginPath();c.roundRect(xx+1.2,yy+1.2,ww-2.4,hc-2.4,2.5);c.fill();xx+=ww}rect(c,x,yy+hc-1,w,1,'rgba(8,6,26,.5)')}
    B(c,null,[x,y,w,h],Math.max(4,w*h/900|0),'rgba(214,200,244,.06)',seed+3,1.5,34,5);rect(c,x,y,w*.26,h,'rgba(8,6,26,.34)');rect(c,x+w-3,y,3,h,'rgba(214,200,244,.55)');c.restore()}
  /* la grande cloche en volume : mouton de bois ferré, anse, robe à quatre tons qui suivent le galbe, filets courbes, lèvre épaisse, dedans sombre vu de dessous ;
     le battant pend dans la bouche et balance à son propre rythme (en retard sur la cloche, il bute sur la lèvre) */
  const CLP=P(CL),angAt=t=>{let v=reduce?0:sway(t);if(R&&R.bellAt!=null){const a=t-R.bellAt;if(a>0)v+=(R.bellA||.3)*Math.exp(-a*.9)*Math.sin(a*5.2)}return v};
  function cloche(c,ang,s){const C=K.clap,t=R?R.time:0;s=s||1;
    let rel=reduce?0:C.gain*angAt(t-C.lag)-ang+C.idle*Math.sin(t*1.3+2);rel=Math.max(-C.max,Math.min(C.max,rel));
    c.save();c.translate(BELL[0],BELL[1]-18);c.scale(s,s);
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
  /* le beffroi est au plan moyen, derrière le parapet : son calque (dessiné grandeur maquette) est réduit autour de K.recul.o et décalé de K.recul.dx ; BELL suit */
  const recul=c=>{const Q=K.recul;c.translate(Q.o[0]+Q.dx,Q.o[1]);c.scale(Q.s,Q.s);c.translate(-Q.o[0],-Q.o[1])};
  /* ciel : nuages mats devant la lune (à la place des filets d'avant) */
  function sky(c,t){
    {const r=rnd(77);c.fillStyle='#eef2ff';for(let i=0;i<K.stars.n;i++){const x=r()*(W+2*LB.ailes.X)-LB.ailes.X,y=r()*r()*190,f=K.stars.f[0]+r()*K.stars.f[1];c.globalAlpha=.2+.6*(.5+.5*Math.sin(t*f+i*2.1));c.fillRect(x,y,2,2)}c.globalAlpha=1}
    if(!reduce){const S=K.shoot,n=Math.floor(t/S.every),u=(t-n*S.every)/S.dur;if(u<1){const r=rnd(11+n*7),x0=60+r()*360,y0=14+r()*70,e=1-(1-u)*(1-u),x=x0+170*e,y=y0+64*e,a=Math.sin(u*Math.PI);
        c.strokeStyle='rgba(238,242,255,'+(.8*a)+')';c.lineWidth=1.6;c.lineCap='round';c.beginPath();c.moveTo(x-46*a,y-17*a);c.lineTo(x,y);c.stroke();c.fillStyle='rgba(255,255,255,'+a+')';c.fillRect(x-1,y-1,2.4,2.4)}
      oiseaux(c,K.birds,t,'rgba(20,16,44,.75)')}
    nuages(c,K.clouds,L.cl,t)}
  /* brume qui dérive sur la mer de nuages, devant les pics et les tours */
  function sea(c,t){for(let i=0;i<K.sea.length;i++){const [y,w,sp,a]=K.sea[i],AX=LB.ailes.X,span=W+2*AX+w*2,x=span-((i*span*.37+t*sp)%span)-w-AX;c.globalAlpha=a;c.drawImage(L.wisp,x-w/2,y-13,w,26)}c.globalAlpha=1}
  /* entre le beffroi et la grande cloche : flancs des piliers, neige qui tombe de la poutre quand elle sonne */
  function mid(c,t){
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
  function front(c,t){const F=K.flag;rect(c,F.x-1,F.y,2,66,'#17112a');rect(c,K.flag2[0]-1,K.flag2[1],2,62,'#17112a');fanion(c,K.flag2[0],K.flag2[1]+1,F,t,2.4,'#5a4a86');
    /* fenêtres des tours de l'ordre : la flamme vacille */
    K.tours.forEach(([x,k],i)=>{const w=.5+.5*Math.sin(t*K.win.f+i*1.9)*Math.sin(t*K.win.f*2.7+i);c.fillStyle='rgba(255,244,210,'+(K.win.a*w)+')';c.fillRect(x-3.5*k,K.toursY-89*k,7*k,15*k)});
    fanion(c,F.x,F.y+1,F,t,.6,'#5a4a86');
    const a=R&&R.bellAt!=null?R.time-R.bellAt:99;K.crows.forEach((o,i)=>corbeau(c,o,t,a-i*.12<0?0:a-i*.12,i));
    for(let i=0;i<K.wisps.length;i++){const [y,w,sp,al]=K.wisps[i],AX=LB.ailes.X,span=W+2*AX+w*2,x=span-((i*span*.41+t*sp)%span)-w-AX;c.globalAlpha=al;c.drawImage(L.wisp,x-w/2,y-8,w,16)}c.globalAlpha=1}
  function build(){
    LB.mem.use('c1-belfry');if(L)return L;
    L={};

    L.cl=[nuage('#3a2f60','rgba(214,200,244,.24)','rgba(8,6,26,.4)',2),nuage('#4a3a6c','rgba(214,200,244,.2)','rgba(8,6,26,.34)',7)];
    L.wisp=puff('220,228,250');
    /* ---- arrière-plan refait dans la langue du pont : lune peinte, crêtes à liseré, tours en volume, viaducs ---- */
    const D3=DY3,HI='226,214,250',LO='8,6,26';
    /* ailes (LB.ailes, paysage sur téléphone) : ciel, lointain et sol prolongés de X unités de chaque côté ; X = 0 ailleurs */
    const X=LB.ailes.X,XL=-X,XR=W+X,XW=W+2*X;
    const crete=(c,base,amp,seed,col,k)=>{const r=rnd(seed),p=new Path2D();p.moveTo(0,540);let y=base,x=0;p.lineTo(0,y);while(x<960){const st=22+r()*46,ny=base+(r()-.6)*amp*2.6;p.quadraticCurveTo(x+st*.55,(y+ny)/2+(r()-.35)*10,x+st,ny);x+=st;y=ny}p.lineTo(1000,540);p.closePath();c.fillStyle=col;c.fill(p);
      c.save();c.clip(p);B(c,null,[0,base-amp*1.4,960,amp*2.4],24,'rgba('+HI+','+(.07*k)+')',seed*3,.16,amp*2.6,4);B(c,null,[0,base+amp*.4,960,amp*4],26,'rgba('+LO+','+(.18*k)+')',seed*5,.12,amp*3.2,8);c.strokeStyle='rgba('+HI+','+(.34*k)+')';c.lineWidth=2.2;c.stroke(p);c.restore()};
    L.ciel=LB.ailes.layer(W,H,c=>{c.translate(0,D3);const r=rnd(5);
      c.fillStyle=lg(c,0,0,0,420,[[0,'#090e28'],[.36,'#1d2350'],[.66,'#4a3a68'],[.86,'#8a5a78'],[1,'#d3948a']]);c.fillRect(XL,-D3-2,XW,600);
      B(c,null,[XL,150,XW,230],16,'rgba('+HI+',.035)',41,.03,210,7);
      for(let i=0;i<170;i++){c.fillStyle='rgba(230,238,255,'+(.15+r()*.65)+')';c.fillRect(r()*960,r()*r()*260,r()<.9?1:2,1)}
      if(X){const q=rnd(55);for(let i=0;i<Math.round(170*X/480);i++){c.fillStyle='rgba(230,238,255,'+(.15+q()*.65)+')';const u=q()*2*X;c.fillRect(u<X?XL+u:W+u-X,q()*q()*260,q()<.9?1:2,1)}}
      colGlow(c,700,200,330,'200,150,190',.28);
      const m=new Path2D();m.arc(700,200,150,0,TAU);c.fillStyle=lg(c,0,50,0,350,[[0,'#d0b6d2'],[.6,'#a284a8'],[1,'#7a5a86']]);c.fill(m);
      c.save();c.clip(m);c.fillStyle='rgba(108,84,140,.3)';[[-.42,-.28,.3],[.28,.06,.22],[-.1,.4,.2],[.2,-.5,.12],[.55,.42,.14]].forEach(([x,y,s2])=>{c.beginPath();c.ellipse(700+x*150,200+y*150,s2*150,s2*106,.4,0,TAU);c.fill()});
      c.strokeStyle='rgba(240,232,255,.5)';c.lineWidth=3;c.beginPath();c.arc(700,200,148.5,3.5,5.4);c.stroke();c.restore();
      B(c,m,[550,50,300,300],110,'rgba(128,104,156,.26)',9,0,62,9)},LAYER);
    L.loin=LB.ailes.layer(W,H,c=>{
      /* pics : facette de lune à droite de chaque sommet, neige à la pointe */
      const pics=(base,amp,seed,col,k)=>{const r=rnd(seed),pt=[[XL-40,base]];let x=XL-40;while(x<XR+40){const w=70+r()*90,h=amp*(.45+r()*.55);pt.push([x+w*(.4+r()*.2),base-h],[x+w,base-h*(.1+r()*.3)]);x+=w}
        poly(c,[[XL-40,540],...pt,[XR+40,540]],col);for(let i=1;i<pt.length-1;i+=2){const a=pt[i],b=pt[i+1],h=base-a[1];poly(c,[a,b,[a[0]+(b[0]-a[0])*.25,b[1]+h*.5],[a[0]-3,a[1]+h*.55]],'rgba('+HI+','+(.12*k)+')');poly(c,[a,[a[0]+(b[0]-a[0])*.3,a[1]+h*.28],[a[0]+2,a[1]+h*.2],[a[0]-h*.12,a[1]+h*.24]],'rgba(224,230,255,'+(.5*k)+')')}};
      /* banc de nuages : dessus en bosses, liseré de lune, dessous plat ; les plus proches sont les plus sombres */
      const banc=(y,amp,seed,col,k)=>{const r=rnd(seed),p=new Path2D();p.moveTo(XL-60,540);p.lineTo(XL-60,y);let x=XL-60;while(x<XR+50){const w=50+r()*90,h=amp*(.35+r()*.65);p.quadraticCurveTo(x+w*.5,y-h*2,x+w,y+(r()-.5)*3);x+=w}p.lineTo(XR+50,540);p.closePath();c.fillStyle=col;c.fill(p);
        c.save();c.clip(p);B(c,null,[XL,y-amp,XW,amp*1.6],18,'rgba('+HI+','+(.1*k)+')',seed*3,.02,90,3);B(c,null,[XL,y+amp*.6,XW,26],18,'rgba('+LO+','+(.12*k)+')',seed*5,.02,110,6);c.strokeStyle='rgba('+HI+','+(.42*k)+')';c.lineWidth=2.4;c.stroke(p);c.restore()};
      pics(304,92,3,'#7a5886',.7);
      /* tours de l'ordre, vraiment au loin : petites, pâles, le pied dans la mer de nuages (K.tours : x, échelle) */
      K.tours.forEach(([x,k])=>{const w=12,st=0,lit=x<700?1:-1,p=P('M'+(x-w)+' 470L'+(x-w*.78)+' '+(st+62)+'L'+(x-w*1.15)+' '+(st+56)+'L'+(x-w*.55)+' '+(st+42)+'Q'+(x-w*.15)+' '+(st+22)+' '+x+' '+st+'Q'+(x+w*.15)+' '+(st+22)+' '+(x+w*.55)+' '+(st+42)+'L'+(x+w*1.15)+' '+(st+56)+'L'+(x+w*.78)+' '+(st+62)+'L'+(x+w)+' 470Z');
        c.save();c.translate(x,K.toursY);c.scale(k,k);c.translate(-x,-170);c.fillStyle='#54407a';c.fill(p);c.save();c.clip(p);
        rect(c,lit>0?x+w*.2:x-w*1.4,st,w*1.2,470,'rgba('+HI+',.16)');rect(c,lit>0?x+w*.62:x-w*1.22,st,w*.6,470,'rgba('+HI+',.24)');rect(c,lit>0?x-w*1.3:x+w*.55,st,w*.75,470,'rgba('+LO+',.34)');
        for(let y=st+66;y<300;y+=w*.52){rect(c,x-w*1.3,y,w*2.6,1,'rgba('+LO+',.3)');for(let i=0;i<3;i++)rect(c,x-w+((y*7+i*11)%(w*2)),y,1,w*.52,'rgba('+LO+',.2)')}
        rect(c,x-w*1.3,st+56,w*2.6,2,'rgba('+HI+',.5)');rect(c,x-w*1.3,st+61,w*2.6,3,'rgba('+LO+',.4)');c.restore();
        colGlow(c,x,st+86,22,'255,205,130',.4);c.fillStyle='rgba(255,220,160,.9)';c.fill(P('M'+(x-3.5)+' '+(st+96)+'V'+(st+81)+'Q'+x+' '+(st+72)+' '+(x+3.5)+' '+(st+81)+'V'+(st+96)+'Z'));c.restore()});
      banc(298,9,5,'#9274a0',.7);pics(316,54,17,'#62487a',.9);
      banc(313,12,11,'#6c5690',.85);banc(328,15,23,'#483a6c',1)},LAYER)
    L.beff=LB.cacheLayer(W,H+80,c=>{c.translate(0,80);   /* 80 px de marge en haut : le toit dépasse l'écran avant le recul */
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
    L.sol=LB.ailes.layer(W,H,c=>{const r=rnd(23),FY=362,NY=454,VP=[480,236],fx=(x,y)=>VP[0]+(x-VP[0])*(y-VP[1])/(NY-VP[1]),fx2=(x,y)=>VP[0]+(x-VP[0])*(y-VP[1])/(FY-VP[1]);
      /* parapet du fond, d'un bord à l'autre : dessus enneigé, face, créneaux à trois faces (le beffroi s'élève derrière lui) */
      mur(c,XL,344,XW,20,40,10);rect(c,XL,339,XW,5,'#8f93c0');rect(c,XL,338,XW,2.5,NE);
      for(let x=8-46*Math.ceil(X/46);x<XR-20;x+=46){const h=24+r()*8,y=339-h,sd=x+13<VP[0]?1:-1;mur(c,x,y,26,h,50+x,11);
        if(sd>0){poly(c,[[x+26,339],[x+26,y],[x+32,y+3],[x+32,339]],'#55548a')}else{poly(c,[[x,339],[x,y],[x-6,y+3],[x-6,339]],'#131229')}
        c.fillStyle=NE;c.beginPath();c.moveTo(x-1,y+1);c.quadraticCurveTo(x+13,y-7,x+27,y+1);c.lineTo(sd>0?x+32:x+27,y+(sd>0?4:1));c.lineTo(sd>0?x-1:x-6,y+(sd>0?1:4));c.closePath();c.fill()}
      /* dalles en fuite : plus claires au loin (lune rasante), pierres une à une, joints sombres à arête claire */
      c.fillStyle=lg(c,0,FY,0,NY,[[0,'#9498c8'],[.22,'#686ba0'],[1,'#3a3a66']]);c.fillRect(XL,FY,XW,NY-FY);
      const rg=[FY,369,378,389,403,421,438,NY];
      for(let j=0;j<rg.length-1;j++){const y0=rg[j],y1=rg[j+1],pas=56+j*9;
        for(let x=-((j*37)%pas)-pas*(3+Math.ceil(X*2.6/pas));x<W+pas*3+X*2.6;x+=pas){const a=fx(x,y0),b=fx(x+pas,y0),d=fx(x+pas,y1),e=fx(x,y1);
          poly(c,[[a+1,y0+1],[b-1,y0+1],[d-1.5,y1-1],[e+1.5,y1-1]],['rgba(206,214,250,.10)','rgba(14,12,40,.18)','rgba(120,110,176,.12)','rgba(14,12,40,.05)'][r()*4|0]);
          c.strokeStyle='rgba(18,16,46,.6)';c.lineWidth=1+j*.2;c.beginPath();c.moveTo(a,y0);c.lineTo(e,y1);c.stroke()}
        rect(c,XL,y1-1,XW,1+j*.2,'rgba(18,16,46,.6)');rect(c,XL,y1+j*.2,XW,1,'rgba(224,230,255,.2)')}
      rect(c,XL,FY,XW,5,'rgba(10,8,30,.4)');
      /* neige : congères au pied du parapet, plaques sur les dalles */
      c.fillStyle=NE;[[100,364,230,6],[860,364,220,6],[470,364,260,4]].forEach(([x,y,w,h])=>{c.beginPath();c.ellipse(x,y,w*.5,h,0,0,Math.PI);c.fill()});
      [[300,372,60],[560,370,52],[40,372,120],[900,376,110],[150,446,90],[800,448,130],[610,430,60]].forEach(([x,y,w])=>{c.fillStyle='rgba(214,222,248,.82)';c.beginPath();c.ellipse(x,y,w*.5,3.2,0,0,TAU);c.fill();c.fillStyle='rgba(120,128,180,.35)';c.beginPath();c.ellipse(x+2,y+1.6,w*.42,1.6,0,0,Math.PI);c.fill()});
      /* rebord proche : dessus enneigé, face, larmier ; mur de la tour, modillons à trois faces, glaçons */
      rect(c,XL,NY,XW,4,NE);rect(c,XL,NY+4,XW,10,'#6d70a0');rect(c,XL,NY+4,XW,1.5,'rgba(120,128,180,.6)');rect(c,XL,NY+14,XW,4,PO);for(let x=XL-10;x<XR;x+=40+r()*44)rect(c,x,NY+4,1.2,10,'rgba(14,12,40,.5)');
      mur(c,XL,NY+18,XW,H-NY-18+4,77,16);
      for(let x=26-86*Math.ceil(X/86);x<XR;x+=86){const sd=x+13<VP[0]?1:-1;poly(c,[[x,NY+14],[x+26,NY+14],[x+23,NY+34],[x+13,NY+46],[x+3,NY+34]],PC);poly(c,sd>0?[[x+26,NY+14],[x+31,NY+16],[x+27,NY+35],[x+23,NY+34]]:[[x,NY+14],[x-5,NY+16],[x-1,NY+35],[x+3,NY+34]],sd>0?'#5c5b92':'#131229');rect(c,x,NY+14,26,2,LI)}
      for(let x=XL+8;x<XR;x+=22+r()*50){const h=6+r()*16;poly(c,[[x-2.2,NY+17],[x+2.2,NY+17],[x,NY+17+h]],'rgba(207,216,242,.75)')}
      c.fillStyle=lg(c,0,NY+18,0,H,[[0,'rgba(8,6,26,.1)'],[1,'rgba(8,6,26,.78)']]);c.fillRect(XL,NY+18,XW,H-NY-18)},LAYER);
    /* fanal éteint, posé sur son socle de pierre (premier plan sombre) */
    L.fanal=calq(c=>{const x=68,y=470;
      mur(c,x-24,y-14,48,26,91,13);rect(c,x-28,y-17,56,5,PC);rect(c,x-28,y-18,56,2,NE);
      c.fillStyle='#231a34';c.fill(P('M'+(x-9)+' '+(y-17)+'L'+(x-6)+' '+(y-66)+'H'+(x+6)+'L'+(x+9)+' '+(y-17)+'Z'));rect(c,x+4,y-66,2,49,LI);
      c.fillStyle='#2c1d38';c.fill(P('M'+(x-24)+' '+(y-82)+'H'+(x+24)+'L'+(x+14)+' '+(y-66)+'H'+(x-14)+'Z'))});
    /* vignettage et lueurs (voûte du beffroi, braise du Colosse sur les dalles), brumes */
    L.vig=LB.cacheLayer(W,H,c=>{const v=c.createRadialGradient(480,270,260,480,290,620);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(6,4,18,.6)');c.fillStyle=v;c.fillRect(0,0,W,H)},Object.assign({},LAYER,{k:Math.max(.5,LB.dpr/4)}));   /* dégradé doux : cuit au quart de la finesse, étiré */
    L.voute=blob('150,120,170',.2);L.braise=blob('255,128,60',.42);
    L.brume=[blob('206,168,204',.42),blob('178,150,196',.55)];
    return L;
  }
  function brumes(c,k,y,h,off){const b=L.brume[k];const AX=LB.ailes.X,S=1200+2*AX;for(const m of BR[k]){const x=((m.x+off*S)%S)-120-AX,yy=y+DY3+m.dy*h,rx=m.w,ry=h*.55;c.drawImage(b,x-rx,yy-ry,2*rx,2*ry)}}
  /* fanal : calque éteint (le final y dessine sa flamme, 49-p3-end.js) */
  function fanal(c){c.drawImage(L.fanal,0,0,W,H);rect(c,FANAL3[0]-24,FANAL3[1]-84,48,3,'#6e5a82')}
  function draw(c,tm,sansFanal){build();
    c.drawImage(L.ciel,0,0,W,H);sky(c,tm);
    c.drawImage(L.loin,0,0,W,H);sea(c,tm);
    brumes(c,0,388,40,(tm*.012)%1);brumes(c,1,420,38,1-(tm*.016)%1);
    c.save();recul(c);c.drawImage(L.beff,0,-80,W,H+80);mid(c,tm);c.restore();
    cloche(c,bellAng(),K.recul.s);
    c.drawImage(L.voute,BELL[0]-200,250+DY3-240,400,480);
    c.drawImage(L.sol,0,0,W,H);
    c.save();c.beginPath();c.rect(-LB.ailes.X,404+DY3,W+2*LB.ailes.X,92);c.clip();c.drawImage(L.braise,R.bx-240,DECK-53,480,106);c.restore();
    if(!sansFanal)fanal(c);front(c,tm)}
  /* neige qui tombe et vignettage (par-dessus tout, hors secousse pour le vignettage) */
  function neige(c,tm){for(const f of FL){const AX=LB.ailes.X,S=1000+2*AX,x=((f.x-tm*f.vx)%S+S)%S-20-AX,y=(f.y+tm*f.vy)%560;c.fillStyle='rgba(225,234,255,'+f.a+')';c.beginPath();c.arc(x,y,f.s,0,TAU);c.fill()}}
  function vig(c){build();c.drawImage(L.vig,0,0,W,H)}
  /* pour le final : le ciel et le lointain seuls (plan large), la cloche grandeur maquette qui pend à sa poutre (plan final, outro) */
  function plans(c){build();c.drawImage(L.ciel,0,0,W,H);c.drawImage(L.loin,0,0,W,H)}
  /* le beffroi entier (pavillon, toit, piliers, poutre), le calque du jeu tel quel, grandeur maquette : pivot de la cloche en (398,108) de ce calque (outro) */
  function beffroi(c){build();c.drawImage(L.beff,0,-80,W,H+80)}
  function bell(c,ang){build();cloche(c,ang,1)}
  return{build,draw,fanal:c=>{build();fanal(c)},neige,vig,plans,bell,sway,beffroi};
})();
/* angle de la grande cloche : le vent la balance un peu (BEL3.sway), un coup la lance */
function bellAng(){const s0=reduce?0:BEL3.sway(R.time);if(R.bellAt==null)return s0;const a=R.time-R.bellAt;return (R.bellA||.3)*Math.exp(-a*.9)*Math.sin(a*5.2)+s0}
function ringBell(amp,v){
  v=v==null?1:v;R.bellAt=R.time;R.bellA=amp;(R.bellW=R.bellW||[]).push(R.time);if(amp>.4)R.bellW.push(R.time+.35);
  snd('cloche-c1',v,{layer:true});
}
/* bouche de la cloche (pivot en BELL[1]-18, bord à 104 px grandeur maquette, réduit comme le beffroi) : départ des ondes */
function bellMouth(){const a=bellAng(),l=104*DK.T.p3.recul.s;return[BELL[0]-Math.sin(a)*l,BELL[1]-18+Math.cos(a)*l]}
function drawBellWaves(){
  if(!R.bellW)return;
  const m=bellMouth();
  R.bellW=R.bellW.filter(t0=>R.time-t0<2.2);
  ctx.save();
  for(const t0 of R.bellW){const u=(R.time-t0)/2.2;if(u<0)continue;
    ctx.strokeStyle='rgba(255,236,190,'+(.7*(1-u))+')';ctx.lineWidth=5*(1-u)+1;ctx.beginPath();ctx.ellipse(m[0],m[1]-50,30+620*u,20+380*u,0,0,6.283);ctx.stroke()}
  ctx.restore();
}
function r3Background(){BEL3.draw(ctx,reduce?0:R.time,true)}   /* le fanal est au premier plan : posé après le Veilleur (drawHero3) */
/* au sol : flaque laissée par les blocs sous le Colosse, neige fondue aux impacts (la lueur de braise est dans BEL3.draw) */
function r3Ground(){
  const bx=R.bx;
  const wet=Math.min(1,.35+R.blocks*.08);
  ctx.fillStyle='rgba(30,50,90,'+(.5*wet)+')';
  ctx.beginPath();ctx.ellipse(bx,DECK+12,130+R.blocks*6,14,0,0,6.283);ctx.fill();
  /* neige fondue à l'impact : une tache humide qui sèche et disparaît en quelques secondes */
  R.melts=R.melts.filter(m=>m.t<3.2);
  for(const m of R.melts){
    const u=Math.min(1,m.t/.5),f=1-clamp01((m.t-1.6)/1.6);
    ctx.fillStyle='rgba(40,48,80,'+(.45*u*f)+')';ctx.beginPath();ctx.ellipse(m.x,DECK+8,34*u+8,6*u+2,0,0,6.283);ctx.fill();
    ctx.fillStyle='rgba(255,150,60,'+(.45*(1-u))+')';ctx.beginPath();ctx.ellipse(m.x,DECK+8,40*u,7*u,0,0,6.283);ctx.fill();
  }
}
