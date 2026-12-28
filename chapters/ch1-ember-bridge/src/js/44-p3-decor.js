/* ================= PHASE III : le sommet du Clocher =================
   Redessiné le 21 décembre (planche docs/planches/c1-fonds.html, décision docs/decisions/2026-12-21-c1-fonds.md) ; matières : 23-decor-matiere.js, réglages : DK.T.p3.
   Une seule source de lumière froide : la lune, derrière le Colosse. Elle éclaire les pics, la mer de nuages, le beffroi, la cloche et la terrasse dalle par dalle ; les ombres viennent vers nous.
   PREMIER PLAN : la terrasse (dalles en fuite, parapet à créneaux enneigés, rebord, mâchicoulis), le fanal éteint. PLAN MOYEN : le beffroi derrière le parapet, sa cloche, ses bannières, sa corde.
   LOINTAIN : ciel, lune peinte, deux chaînes de pics, mer de nuages ; les tours de l'ordre pas encore découvertes : silhouettes sombres, baie grise.
   Vie : la cloche se balance et son battant suit avec retard, corbeaux qui s'envolent quand elle sonne, neige en trois profondeurs, nuages, étoile filante, oiseaux, fanions.
   Calques cuits une fois par BEL3.build() à l'entrée de la phase (beginP3), jamais en combat ; mouvement réduit : tout figé. */
const DY3=DECK-452;                 /* maquette du final (49-p3-end.js) -> jeu (vertical) */
/* la cloche : repère en BELL[1]-18 ; ondes, contres et final partent de là. En jeu elle est dessinée à l'échelle du beffroi (DK.T.p3.recul.s) ; BEL3.pieces.cloche la dessine à une autre échelle (tableau final, outro). */
const BELL=[398+DK.T.p3.recul.dx,DK.T.p3.recul.o[1]+(108-DK.T.p3.recul.o[1])*DK.T.p3.recul.s+18];
/* où elle pend vraiment : sous la poutre du milieu, au centre de la charpente (DK.T.p3.pend, grandeur maquette) ; x, y : son axe, s : son échelle en jeu */
const PEND3={x:BELL[0],y:BELL[1]-18+DK.T.p3.pend.y*DK.T.p3.recul.s,s:DK.T.p3.recul.s*DK.T.p3.pend.k};
const FANAL3=[68,470+DY3];          /* fanal : socle posé au premier plan, à gauche */
const BEL3=(()=>{
  const {TAU,rnd,P,B,lg,rect,poly,puff,fanion,oiseaux}=DK,{nappe}=LB.da,{tr,ligne,bande,pose,mur,coussin,plaque}=KT,{nue,mont}=BRP,K=DK.T.p3;
  const X=LB.ailes.X+(LB.ailes.X%2),XL=-X,LU=[700,158,150],FY=362,NY=454,VP=[480,236],DY=DECK;let XR=W+X,XW=XR-XL,PLUS=0;   /* PLUS : terrasse prolongée à droite (terrasseLarge) */
  let L=null;
  LB.mem.set('c1-belfry',{uses:['p3','menu'],free:()=>{if(!L)return;for(const k in L){const v=L[k];(Array.isArray(v)?v:[v]).forEach(q=>{if(q&&q.e)LB.mem.zero(q.e);else if(q&&q.getContext)LB.mem.zero(q)})}L=IT=null}});
  const NUIT={ciel:[[0,'#080d29'],[.3,'#182050'],[.56,'#3d3870'],[.78,'#7d5887'],[.93,'#c1839a'],[1,'#dba0a0']],lune:['#f4e6ea','#d2b4ce','#9f80aa','#6c5688'],
    p1:{sh:'#5c4a7c',mo:'#7a6494',lit:'#a785ac',ns:'#7c74aa',nm6:'#b09cc6',nl:'#dcc6e0',rim:'rgba(255,236,246,.75)'},p2:{sh:'#342c5a',mo:'#4e4276',lit:'#75609a',ns:'#56528e',nm6:'#8c80b8',nl:'#cbbfe4',rim:'rgba(246,230,250,.7)'},
    mer:[['232,198,212','146,114,160'],['206,174,204','108,88,140'],['170,146,190','72,62,108']],brume:'226,170,180',
    tour:{mur:['#141030','#2c2550','#6f659a'],toit:['#120e2a','#29234a','#655a90'],neige:['#3f3a70','#7d76ac','#d4c8ea'],lis:'236,222,250',fond:'#0b0820'}};
  /* ciel et lune */
  function ciel(c,C=NUIT,l=LU){c.fillStyle=lg(c,0,0,0,345,C.ciel);c.fillRect(XL,0,XW,540);
    B(c,null,[XL-60,10,XW+60,110],30,'rgba(104,120,214,.03)',41,-.06,260,16);B(c,null,[XL-60,110,XW+60,120],34,'rgba(196,130,176,.03)',43,-.05,240,13);B(c,null,[XL-60,215,XW+60,110],30,'rgba(255,206,196,.035)',47,-.03,220,9);
    const r=rnd(5);for(let i=0;i<190;i++){c.fillStyle='rgba(236,238,255,'+(.15+r()*.65)+')';c.fillRect(XL+r()*XW,r()*r()*230,r()<.9?1:2,1)}
    colGlow(c,l[0],l[1],l[2]*1.65,'206,150,190',.2);LB.vol.lune(c,l[0],l[1],l[2],C.lune,9)}
  /* lointain : deux chaînes de pics, trois nappes de nuages en volume, tours pas encore découvertes en silhouette */
  function loin(c,C=NUIT){
    [[-70,232,230,31],[60,212,210,3],[196,236,190,7],[330,222,230,11],[470,244,190,13],[590,230,200,17],[760,246,220,19],[900,218,230,23],[1030,236,220,29]].forEach(([x,y,w,s])=>mont(c,x,y,w*1.12,370-y,s,LU,C.p1,.36));
    if(X)[[-170,226,220,37],[1130,222,220,41]].forEach(([x,y,w,s])=>mont(c,x,y,w*1.12,370-y,s,LU,C.p1,.36));
    c.fillStyle=lg(c,0,236,0,322,[[0,'rgba('+C.brume+',0)'],[1,'rgba('+C.brume+',.66)']]);c.fillRect(XL,230,XW,130);
    const mer=(y,h,sd,q,pas)=>BRP.mer(c,XL,XR,[[y,h,pas,...q]],372,sd);
    mer(286,28,5,C.mer[0],190);
    [[-120,262,130,43],[118,236,240,47],[430,276,150,53],[905,250,220,59],[1090,262,150,61]].forEach(([x,y,w,s])=>mont(c,x,y,w*1.12,360-y,s,LU,C.p2,.4));
    K.tours.forEach(([x,k],i)=>BRP.spire(c,x,K.toursY+6,K.toursY+6-176*k,C.tour,x<LU[0]?1:-1,i+2));
    c.fillStyle=lg(c,0,262,0,330,[[0,'rgba('+C.brume+',0)'],[1,'rgba('+C.brume+',.34)']]);c.fillRect(XL,262,XW,90);
    mer(306,28,17,C.mer[1],200);mer(328,26,29,C.mer[2],210)}
  /* ---- beffroi, grandeur maquette : quatre piliers sur base, arc à claveaux, toit de lauzes sous la neige. La lune vient de la droite ---- */
  const ST={cols:['#3b3966','#27264a'],cl:'222,208,246',fo:'10,8,30'},SD={cols:['#201e42','#17152f'],cl:'150,140,200',fo:'6,4,20',a:.7};
  /* le chêne du beffroi : le bois commun (shared/js/33-bois.js), dans la nuit du sommet ; la lune vient de la droite */
  const CH=LB.bois.de({bois:['#120a16','#2a1a28','#4a3138','#6e4c4a','#a07a70','#f2d6c6'],fer:['#0b0914','#17142a','#2f2b4c','#58527e','#928cba','#e8ddf6']}),posB=(c,p,v,s,o)=>{const a=Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]),b=Math.hypot(p[0][0]-p[3][0],p[0][1]-p[3][1]);CH.planche(c,LB.bois.pose([p[0],p[3],p[2],p[1]]),a*1.4,b*1.4,v,s,o||{})},bouB=(c,p,v,s)=>CH.bout(c,LB.bois.pose([p[0],p[3],p[2],p[1]]),v,s);
  /* la façade du beffroi, devant la cloche : la sablière, puis les piliers */
  /* sablière de chêne : face, dessous, bouts sculptés, ferrures */
  function facade(c){
    posB(c,[[262,110],[534,110],[534,126],[262,126]],.4,23);poly(c,[[262,126],[534,126],[530,132],[266,132]],'#0f0a18');rect(c,262,110,272,1.6,'rgba(255,222,204,.55)');rect(c,266,131,264,1,'rgba(150,130,190,.25)');
    [286,362,428,500].forEach(x=>{rect(c,x,107,9,25,'#14101f');rect(c,x+7,107,1.6,25,'rgba(232,214,246,.6)');c.fillStyle='#8d86ae';c.beginPath();c.arc(x+4.4,113,1.5,0,TAU);c.arc(x+4.4,124,1.5,0,TAU);c.fill()});
    [[300,1],[496,-1]].forEach(([x,s])=>{const p=[[x,166],[x+s*36,131],[x+s*47,131],[x,177]];poly(c,[[x,177],[x+s*47,131],[x+s*47,134],[x,181]],'#0b0714');posB(c,p,s<0?.46:.3,s+31);ligne(c,s<0?[p[1],p[0]]:[p[0],p[1]],s<0?'rgba(255,220,202,.6)':'rgba(255,214,196,.25)',1.2)});
    /* ses glaçons */
    {const r=rnd(13);for(let x=314;x<486;x+=6+r()*15){const h=(5+r()*15)*(Math.abs(x-398)<16?.45:1);poly(c,[[x-2,130],[x+2,130],[x+.2,130+h]],'#8f9ad6');poly(c,[[x,130],[x+2,130],[x+.2,130+h]],'#f0f2ff')}}
    /* piliers de façade : base moulurée, fût en pierre, flanc intérieur, chapiteau ; neige sur chaque retrait */
    [[254,-1,31],[498,1,67]].forEach(([x,s,sd])=>{const w=44,xi=s<0?x+w:x,f=s<0?13:-13;
      poly(c,[[xi,131],[xi+f,131],[xi+f,442],[xi,442]],s<0?'#6c689c':'#120f28');for(let y=138;y<440;y+=16)poly(c,[[xi,y],[xi+f,y-.5],[xi+f,y+.8],[xi,y+1.3]],'rgba(8,6,26,.5)');
      if(s<0)rect(c,xi+f-1.6,131,1.6,312,'rgba(244,230,252,.7)');
      mur(c,x,131,w,312,Object.assign({seed:sd,h:16,w:[15,30],lum:'d'},ST));
      /* deux colonnettes rondes aux arêtes, prises dans le pilier, avec leur ombre, leurs tambours et leurs bagues */
      for(const cx of[x+4.5,x+w-4.5]){const e=5,g=lg(c,cx-e,0,cx+e,0,[[0,'#1a1836'],[.3,'#34315c'],[.66,'#6f6b9f'],[.86,'#b7aeda'],[1,'#7d78aa']]);c.fillStyle=lg(c,cx-e-9,0,cx-e,0,[[0,'rgba(6,4,20,0)'],[1,'rgba(6,4,20,.62)']]);if(cx>x+w/2)c.fillRect(cx-e-9,132,9,312);rect(c,cx-e,131,e*2,312,g);for(let y=146+(sd%5);y<440;y+=21){c.strokeStyle='rgba(8,6,26,.55)';c.lineWidth=1.1;c.beginPath();c.moveTo(cx-e,y);c.quadraticCurveTo(cx,y+2.4,cx+e,y);c.stroke();c.strokeStyle='rgba(236,224,250,.3)';c.lineWidth=.7;c.beginPath();c.moveTo(cx,y+2.1);c.quadraticCurveTo(cx+3,y+1.8,cx+e,y+.9);c.stroke()}
        for(const y of[137,256,277,384,404]){rect(c,cx-e-1.6,y,e*2+3.2,4,g);rect(c,cx-e-1.6,y+4,e*2+3.2,1.6,'rgba(6,4,20,.6)');rect(c,cx,y,e+1.4,1,'rgba(244,232,252,.6)')}}
      c.fillStyle=lg(c,0,132,0,150,[[0,'rgba(6,4,20,.62)'],[1,'rgba(6,4,20,0)']]);c.fillRect(x,132,w,18);
      /* chapiteau : tailloir épais, cavet qui rentre, astragale, corbeaux ; son flanc vers l'intérieur */
      {const G=(y,h,o,a,b)=>{c.fillStyle=lg(c,x-o,0,x+w+o,0,[[0,a],[1,b]]);c.fillRect(x-o,y,w+o*2,h)};G(118,6,8,'#454272','#8d87ba');rect(c,x-8,123.4,w+16,1.8,'rgba(6,4,20,.7)');for(let i=0;i<4;i++)G(125+i*1.6,1.7,6.5-i*1.5,['#2b2850','#353160','#3e3b6c','#474478'][i],['#4f4b80','#625e93','#746fa4','#8781b4'][i]);G(131.4,2.6,2.8,'#3d3a6a','#a39bcb');rect(c,x-2.8,134,w+5.6,1.6,'rgba(6,4,20,.7)');for(let i=0;i<5;i++){const X=x+3+i*9;poly(c,[[X,125],[X+4,125],[X+3.4,131.4],[X+.6,131.4]],'#55528a');rect(c,X+3,125,1,5.6,'rgba(236,224,250,.55)');poly(c,[[X-3,125],[X,125],[X+.6,131.4],[X-1,131.4]],'rgba(6,4,20,.5)')}rect(c,x-8,118,w+16,1,'rgba(244,232,252,.5)');const k=s<0?x+w+8:x-8,d=s<0?9:-9;poly(c,[[k,118],[k+d,119.5],[k+d,125],[k,124]],s<0?'#8d87ba':'#16132c')}
      coussin(c,x-8,x+w+8,119,6,sd+2);
      [262,390].forEach((y,i)=>{c.fillStyle=lg(c,0,y+9,0,y+24,[[0,'rgba(6,4,20,.6)'],[1,'rgba(6,4,20,0)']]);c.fillRect(x-1,y+9,w+2,15);poly(c,[[x-1,y-5],[x+w+1,y-5],[x+w+5,y+2],[x-5,y+2]],'#7d78ac');c.fillStyle=lg(c,x-5,0,x+w+5,0,[[0,'#34315c'],[1,'#8a84b8']]);c.fillRect(x-5,y+2,w+10,6);rect(c,x-5,y+8,w+10,1.8,'rgba(6,4,20,.75)');coussin(c,x-5,x+w+5,y+.5,3.4,sd+5+i,{fe:1.2})})});}
  /* ce qui passe devant la cloche, au bout de sa volée aussi : la poutre de façade, ses aisseliers, ses glaçons, les deux piliers */
  const DEVB=[280,106,516,252],/* en jeu, sans le vide du milieu : la poutre, puis l'aisselier et le pilier de chaque côté */DEVP=[[284,106,512,152],[284,152,328,182],[468,152,512,182],[284,182,312,252],[484,182,512,252]];
  function devant(c){c.save();c.beginPath();c.rect(DEVB[0],DEVB[1],DEVB[2]-DEVB[0],DEVB[3]-DEVB[1]);c.clip();facade(c);c.restore()}
  function beffroi(c){
    /* piliers et arc du fond, dans l'ombre */
    [[312,30,71],[494,30,73]].forEach(([x,w,s])=>{mur(c,x,104,w,336,Object.assign({seed:s,h:15,w:[13,24]},SD));rect(c,x+w-2,104,2,336,'rgba(200,184,236,.35)')});
    rect(c,306,96,226,14,'#17112a');rect(c,306,96,226,1.6,'rgba(255,214,190,.2)');
    /* la charpente en profondeur, vue d'en bas : la poutre du fond, les longerons qui y mènent, la poutre du milieu qui porte la cloche ; plus loin = plus bas et plus sombre */
    posB(c,[[330,144],[508,144],[508,155],[330,155]],.1,83);rect(c,330,155,178,2.4,'#07050f');
    poly(c,[[306,120],[346,143],[346,157],[306,134]],'#1b1428');poly(c,[[306,132],[346,155],[346,157.4],[306,135]],'#07050f');poly(c,[[498,120],[494,143],[494,157],[498,134]],'#2c2138');
    posB(c,[[300,131],[506,131],[506,144.5],[300,144.5]],.24,89);rect(c,300,144.5,206,2.6,'#0a0714');rect(c,300,143.6,206,.9,'rgba(214,190,214,.22)');c.fillStyle=lg(c,0,131,0,141,[[0,'rgba(6,4,18,.62)'],[1,'rgba(6,4,18,0)']]);c.fillRect(300,131,206,10);
    /* pignon : pierre, ogive */
    const OG='M300 112Q312 52 398 26Q484 52 496 112Z',O=P(OG),T=new Path2D('M246 112L398 -16L550 112Z '+OG);
    c.save();c.clip(T,'evenodd');mur(c,246,-20,304,134,Object.assign({seed:97,h:14,w:[18,34]},ST));c.fillStyle=lg(c,246,0,550,0,[[0,'rgba(8,6,28,.5)'],[.5,'rgba(8,6,28,.1)'],[1,'rgba(232,214,246,.2)']]);c.fillRect(246,-20,304,134);c.restore();
    /* dedans du toit, vu par l'ogive : chevrons */
    c.save();c.globalCompositeOperation='destination-over';c.clip(O);c.fillStyle='#120e26';c.fillRect(296,20,204,94);{c.globalCompositeOperation='source-over';c.beginPath();c.rect(290,20,216,76);c.clip();/* voliges qui fuient vers le faîte, puis les chevrons, leur flanc et leur face */for(let i=0;i<9;i++){const x0=296+i*22.7,x1=x0+22.2,g=x=>398+(x-398)*.35;poly(c,[[g(x0),30],[g(x1),30],[x1,114],[x0,114]],['#231e42','#1d1838','#28234a'][i%3])}[330,364,398,432,466].forEach((x,i)=>{const g=398+(x-398)*.35,k=x<398?1:-1;poly(c,[[g-2,30],[g+2,30],[x+5,114],[x-5,114]],i>2?'#4a4270':'#352f58');poly(c,[[g+k*2,30],[g+k*4,30],[x+k*10,114],[x+k*5,114]],'#0d0a1c');ligne(c,[[g+2,30],[x+5,114]],'rgba(214,196,236,'+(i>2?.4:.2)+')',.9)})}c.restore();
    c.save();c.clip(O);c.strokeStyle='#5c5890';c.lineWidth=13;c.stroke(P('M300 112Q312 52 398 26'));c.strokeStyle='#17132e';c.stroke(P('M398 26Q484 52 496 112'));c.restore();
    /* claveaux */
    {const qb=(a,b,d,t)=>{const u=1-t;return[u*u*a[0]+2*u*t*b[0]+t*t*d[0],u*u*a[1]+2*u*t*b[1]+t*t*d[1]]};[[[300,112],[312,52],[398,26]],[[398,26],[484,52],[496,112]]].forEach((g,k)=>{for(let n=0;n<7;n++){const t0=n/7+.01,t1=(n+1)/7-.01,nr=t=>{const p=qb(...g,t),e=qb(...g,Math.min(1,t+.01)),d=qb(...g,Math.max(0,t-.01)),dx=e[0]-d[0],dy=e[1]-d[1],l=Math.hypot(dx,dy);return[p,[p[0]+dy/l*15,p[1]-dx/l*15]]},a=nr(t0),b=nr(t1);
        poly(c,[a[0],a[1],b[1],b[0]],k?['#6e6a9e','#5b588c','#7b76a8'][n%3]:['#403e6c','#34325c','#494674'][n%3]);ligne(c,[a[1],b[1]],'rgba(238,224,250,'+(k?.7:.28)+')',1.3)}});}
    /* oculus au-dessus de la clef : pierre percée */
    /* rampants : lauzes épaisses, about, neige en coussins */
    poly(c,[[222,114],[398,-32],[398,-15],[246,118]],'#1a1734');poly(c,[[574,114],[398,-32],[398,-15],[550,118]],'#35325c');
    /* le toit déborde vers nous : son ombre sur le pignon, le dessous en voliges, les bouts des pannes, la planche de rive */
    for(const s of[-1,1]){const X=x=>398+s*x,q=(a,b)=>[X(176*(1-a)-b*.62),114-146*a+b*.98];/* a : du bas au faîte ; b : vers l'intérieur */
      poly(c,[q(-.02,17),q(1,17),[398,24],[X(176*(1-.02)-26),131]],'rgba(6,4,20,.15)');poly(c,[q(-.02,17),q(1,17),[398,12],[X(176*(1-.02)-20),124]],'rgba(6,4,20,.24)');
      poly(c,[q(0,4),q(1,4),q(1,17),q(0,17)],s<0?'#120f28':'#1d1938');for(let i=0;i<14;i++){const a=i/14;ligne(c,[q(a,5),q(a+.018,17)],'rgba(4,3,14,.7)',1);ligne(c,[q(a+.008,5),q(a+.026,17)],'rgba(170,152,206,'+(s<0?.1:.2)+')',.7)}
      for(const [i,a] of [.13,.4,.68].entries()){const p=q(a,11),w=8.5,h=10;poly(c,[[p[0]-w/2+1,p[1]-h/2+2],[p[0]+w/2+3,p[1]-h/2+2],[p[0]+w/2+3,p[1]+h/2+5],[p[0]-w/2+1,p[1]+h/2+5]],'rgba(4,3,14,.55)');bouB(c,[[p[0]-w/2,p[1]-h/2],[p[0]+w/2,p[1]-h/2],[p[0]+w/2,p[1]+h/2],[p[0]-w/2,p[1]+h/2]],s<0?.4:.6,i+s*3+5);rect(c,p[0]+w/2-1,p[1]-h/2,1,h,'rgba(238,222,250,'+(s<0?.35:.75)+')');rect(c,p[0]-w/2,p[1]+h/2,w,1.8,'#0a0716')}
      const R=[q(-.015,0),q(1,0),q(1,6.5),q(-.015,6.5)];posB(c,s<0?R:[R[1],R[0],R[3],R[2]],s<0?.3:.46,s+61);ligne(c,[R[3],R[2]],'rgba(4,3,14,.8)',1.6)}
    const nt=(sg)=>{const h=[],b=[],r=rnd(sg>0?5:9);for(let i=0;i<=14;i++){const u=i/14,x=398+sg*(180-184*u),y=112-150*u;h.push([x+sg*2,y-8-r()*5-(i%3===0?3:0)]);b.push([x-sg*1,y+3+r()*5])}
      const p=tr([...h,...b.slice().reverse()]);c.fillStyle=sg>0?'#b9bfe6':'#6f77b4';c.fill(p);c.save();c.clip(p);c.translate(sg*-1,-5);c.fillStyle=sg>0?'#f2f1ff':'#a9b0de';c.fill(p);c.restore();ligne(c,h,sg>0?'rgba(255,252,255,.95)':'rgba(214,218,250,.6)',1.6)};if(DEGATS.n>1)DEGATS.toit(c,poly);else{nt(-1);nt(1);{/* le tas du faîte : trois masses qui se chevauchent, leur ventre bleu, une lèvre qui pend, l'ombre portée sur les deux pans */
      const T_=q=>{c.fillStyle=q;c.fill(P('M375 -28C374 -35 380 -38 386 -40C388 -48 396 -52 403 -50C410 -49 412 -44 415 -40C421 -39 425 -33 423 -27C420 -22 415 -26 411 -23C407 -19 402 -25 397 -22C392 -18 388 -25 384 -23C380 -21 376 -24 375 -28Z'))};c.save();c.translate(-3,6);T_('rgba(30,30,84,.3)');c.restore();T_('#6f77b4');c.save();c.clip(P('M375 -28C374 -35 380 -38 386 -40C388 -48 396 -52 403 -50C410 -49 412 -44 415 -40C421 -39 425 -33 423 -27C420 -22 415 -26 411 -23C407 -19 402 -25 397 -22C392 -18 388 -25 384 -23C380 -21 376 -24 375 -28Z'));
      for(const [x,y,a,b,k] of [[388,-33,14,8,'#a9b0de'],[415,-32,11,8,'#b9bfe6'],[402,-41,14,11,'#c9cfee'],[405,-43,11,8,'#e4e7fb'],[417,-35,8,5.5,'#e4e7fb'],[391,-36,9,4.5,'#c9cfee'],[408,-45.500,7,4.5,'#f7f6ff']]){c.fillStyle=k;c.beginPath();c.ellipse(x,y,a,b,-.12,0,TAU);c.fill()}
      ligne(c,[[388,-31],[394,-29],[401,-31],[409,-28]],'rgba(92,100,170,.4)',1.6);c.restore();c.strokeStyle='rgba(255,253,255,.95)';c.lineWidth=1.3;c.lineCap='round';c.stroke(P('M397 -50.500C405 -52 411 -46 415 -40C420 -39 423.500 -34 423 -29'))}}rect(c,396.6,-66,2.8,24,'#17132a');poly(c,[[398,-76],[403,-66],[398,-60],[393,-66]],'#2c2748');
    /* la clé de l'arc sort du mur : deux joues, un about sculpté, son ombre, sa neige */
    poly(c,[[381,8],[415,8],[420,16],[411,37],[388,34]],'rgba(6,4,20,.42)');poly(c,[[388,31],[408,31],[414,5],[382,5]],'#5a5789');poly(c,[[382,5],[386,8],[390,29],[388,31]],'#454272');poly(c,[[398,8],[410,8],[405.4,29],[398,29]],'#726da0');poly(c,[[414,5],[410,8],[405.4,29],[408,31]],'#a49cc8');poly(c,[[388,31],[390,29],[405.4,29],[408,31]],'#2a2750');ligne(c,[[386,8],[410,8]],'rgba(240,230,252,.7)',1);
    poly(c,[[380,6],[416,6],[414,9],[382,9]],'rgba(8,6,26,.35)');coussin(c,379.5,416.5,6,6.5,3);
    facade(c);
    /* pied noyé dans la brume des nuages */
    c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,286,0,420,[[0,'rgba(96,80,140,0)'],[1,'rgba(112,92,150,.86)']]);c.fillRect(200,286,400,180);c.globalCompositeOperation='source-over'}
  /* ---- la cloche, tournée au tour : tons qui suivent le galbe, frise en relief ; bronze éclairé à droite par la lune, réchauffé en bas à gauche par la lanterne ---- */
  const PR=[[12,15],[15,21.5],[20,26],[30,29.5],[44,32.5],[58,35.5],[70,39],[82,45],[92,53],[99,60],[103,63]],lar=y=>{for(let i=1;i<PR.length;i++)if(y<=PR[i][0]){const a=PR[i-1],b=PR[i],u=(y-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*u}return 63};
  /* C : ses huit tons, du creux au jour ; la lune la prend à droite, la lanterne la réchauffe à gauche. Matière : LB.bronze */
  const ORC=['#1d1019','#3a2226','#5c3b2a','#7d532e','#a37439','#c99a4e','#e8c47e','#fbe7bb'],tonC=C=>k=>{const u=Math.max(0,Math.min(1,k))*7,i=Math.min(6,u|0),h=q=>[1,3,5].map(z=>parseInt(q.slice(z,z+2),16)),a=h(C[i]),b=h(C[i+1]);return'rgb('+a.map((v,z)=>Math.round(v+(b[z]-v)*(u-i)))+')'};
  function robe(c,C){const Z=LB.bronze,r=rnd(4),ton=tonC(C||ORC),B={W:lar,ton,r,A:(a,y,e)=>{const w=lar(y)+(e||0);return[w*Math.sin(a),y+Math.cos(a)*lar(y)*.085]},jour:a=>{const m=Math.sin(a),k=Math.max(0,1-Math.abs(m-.5)/.86);return .16+.76*Math.pow(k,1.3)+(m<-.72?(-.72-m)*1.1:0)}},nu=a=>'rgba(16,6,14,'+a+')';
    c.save();c.clip(tr([...PR.map(([y,w])=>[-w-.4,y+(y>100?1:0)]),...Array.from({length:17},(_,i)=>{const a=-Math.PI/2+Math.PI*i/16;return[63.4*Math.sin(a),103+Math.cos(a)*5.4]}),...PR.map(([y,w])=>[w+.4,y]).reverse(),[9,10.4],[-9,10.4]]));
    Z.pans(c,B,8,108);c.fillStyle=ton(.42);c.beginPath();c.ellipse(0,13,15,4,0,0,TAU);c.fill();c.fillStyle=ton(.62);c.beginPath();c.ellipse(4,12.4,8,1.8,0,0,TAU);c.fill();
    c.fillStyle=lg(c,0,12,0,108,[[0,nu(0)],[.62,nu(0)],[1,nu(.26)]]);c.fillRect(-66,8,132,102);
    Z.martele(c,B,14,88,430,230);
    /* la patine naît sous les moulures : brune surtout, un peu de vert éteint, jamais verte */
    for(const [a,y,l,m] of[[-.8,31,24,8],[-.15,31,30,9],[.5,31,22,7],[1,31,26,6],[-.5,90,11,8],[.3,90,11,8],[.95,90,10,5]])Z.coule(c,B,a,y,l,'44,20,26',m,1.35);
    for(const [a,y,l,m] of[[-1,31,26,6],[.2,31,18,5],[.85,65,12,5],[-.35,65,14,6]])Z.coule(c,B,a,y,l,'112,150,132',m,.9);
    for(const [y,g] of[[24,.9],[29,1.6],[60,1.5],[64,.7],[84,.7],[89,2]])Z.moulure(c,B,y,g);
    /* frise : petites flammes en relief entre deux filets. Chacune porte son ombre, son flanc sombre et son bord au jour ; l'usure en a rongé */
    for(let i=-7;i<=7;i++){const a=i*.205,p=B.A(a,74),k=Math.cos(a),j=B.jour(a),x=p[0],y=p[1],F=(q,z,e)=>[[x+q-3.1*k*e,y+z+5],[x+q-2*k*e,y+z-.6],[x+q+.3*k*e,y+z-6*e],[x+q+2.5*k*e,y+z-.4],[x+q+3.1*k*e,y+z+5]],u=r();
      poly(c,F(-1.1*k,.9,1.12),nu(.5));poly(c,F(0,0,1),ton(j*.6+.05));poly(c,[[x+.3*k,y-6],[x+2.5*k,y-.4],[x+3.1*k,y+5],[x+.7*k,y+5],[x+.2*k,y-.6]],ton(j+.17));if(u>.25)ligne(c,[[x+.5*k,y-5.6],[x+2.5*k,y-.4]].concat(u>.6?[[x+3*k,y+4]]:[]),ton(j+.42),.7)}
    /* usée là où on la touche, quelques coups */
    for(const [a,y,w,h] of[[.62,46,5,2.2],[.2,53,3.4,1.4],[-.55,43,3.6,1.6],[.75,97,5,1.2],[-.3,98,6,1.2]]){const p=B.A(a,y);c.fillStyle=ton(B.jour(a)+.2);c.globalAlpha=.4;c.beginPath();c.ellipse(p[0],p[1],w*Math.cos(a),h,.2,0,TAU);c.fill();c.globalAlpha=1}
    for(const [a,y] of[[.4,40],[-.2,56],[.9,52],[.55,80]]){const p=B.A(a,y);c.fillStyle=nu(.45);c.beginPath();c.ellipse(p[0],p[1],1.5,1,.5,0,TAU);c.fill();c.fillStyle=ton(B.jour(a)+.3);c.fillRect(p[0]-1.2,p[1]+.9,2,.5)}
    c.restore()}
  /* la lèvre avant, qui passe devant le battant : l'épaisseur du métal, grenue, éclairée par bouts */
  function levreC(c,C){const ton=tonC(C||ORC),r=rnd(9),n=64,al=(q,m)=>{let v=0;return Array.from({length:n+1},()=>v+=(r()-.5)*q-v*m)},v=al(.07,.2),us=al(.5,.3);for(let i=0;i<n;i++){const a=Math.PI*i/n,b=Math.PI*(i+1.3)/n,m=Math.cos((a+b)/2),k=.12+.62*Math.pow(Math.max(0,1-Math.abs(m-.5)/.86),1.5)+v[i],q=(t,e,d)=>[Math.cos(t)*(60.6+e),7.4*Math.sin(t)+d],h=1.1*Math.max(0,Math.min(1,us[i]+.75)),h1=1.1*Math.max(0,Math.min(1,us[i+1]+.75));
      poly(c,[q(a,1.6,-2.4),q(b,1.6,-2.4),q(b,1.2,.6),q(a,1.2,.6)],ton(k));poly(c,[q(a,1.2,.4),q(b,1.2,.4),q(b,-1.4,2.8),q(a,-1.4,2.8)],ton(k*.42));/* le fil au jour, plus ou moins usé */poly(c,[q(a,1.7,-2.6),q(b,1.7,-2.6),q(b,1.6,-2.6+h1),q(a,1.6,-2.6+h)],ton(k+.26))}
    for(let i=0;i<9;i++){const a=.2+2.7*r();c.fillStyle='rgba(16,6,14,.4)';c.beginPath();c.ellipse(Math.cos(a)*61.6,7.4*Math.sin(a)-1+r(),1+r(),.5,0,0,TAU);c.fill()}}
  const FERC=LB.laiton.de(['#0c0605','#2e1b12','#6a4a2e','#a87d4c','#d8b070','#f0dcae']).T;
  const sway=t=>K.sway.a*Math.sin(t*K.sway.f)+K.sway.a2*Math.sin(t*K.sway.f2+1);
  /* le battant : il a son poids. La cloche part, il reste en arrière et la paroi vient le chercher ; elle ralentit, il continue et frappe l'autre bord en bout de volée ; il repart, frappe moins fort, puis pend.
     Rend b (LB.battant) : -1 et 1 les deux bords, 0 le milieu, dans le repère de la cloche. K.clap : pre, le premier coup après le lancer (s) ; vol, la volée où il touche encore (rad) ; f, la cadence de la cloche (rad/s) */
  function battantAt(t){if(reduce)return 0;const Z=K.clap,PI=Math.PI,cl=v=>Math.max(0,Math.min(1,v)),repos=Z.idle*Math.sin(t*1.3+2),
      /* d'un coup au suivant : il quitte vite le bord, traverse, arrive lancé */va=(s,z,p)=>s*p*(1-2*(z+.06*Math.sin(2*PI*z))),force=e=>Math.pow(cl(e/Z.vol),.7),r=R&&RIP.cours();
    if(r&&r.k==='cloche'&&RIP.cloche()!=null){const T=RIP_T.cloche,a=T.sonne[0],p=T.sonne[1]-a,d=(r.u-a)/p;if(d<0){const g=cl((r.u-T.recule[0])/(T.recule[1]-T.recule[0])),h=cl((r.u-T.recule[1])/(a-T.recule[1]));return h>0?-.45+1.45*h*h:-.45*g*g*(3-2*g)+repos*(1-g)}
      const n=Math.floor(d),e=.98*Math.exp(-Math.max(0,d-1)*.2)*(1-cl((r.u-6.5)/2.5));return va(n%2?-1:1,d-n,force(e))+repos*(1-force(e))}
    const a=R&&R.bellAt!=null?t-R.bellAt:-1,A=R&&R.bellA||.3;if(a<0)return repos;const q=PI/Z.f,t1=q/2+.05,e=force(A*Math.exp(-a*.9));
    if(a<Z.pre)return e*Math.pow(a/Z.pre,1.6);if(a<t1)return va(1,(a-Z.pre)/(t1-Z.pre),e);const d=(a-t1)/q,n=Math.floor(d);return va(n%2?1:-1,d-n,e)+repos*(1-e)}
  /* pivot : l'axe du mouton, sous la poutre du milieu (K.pend) ; seule : hors du beffroi, à son pivot d'origine et en vraie grandeur */
  function cloche(c,ang,s,sp,seule){s=s||1;
    const pd=seule?{y:0,k:1}:K.pend;c.save();c.translate(BELL[0],BELL[1]-18+pd.y*s);c.scale(s*pd.k,s*pd.k);c.rotate(ang);
    {const k=sp.height/168;c.drawImage(sp,6*k,6*k,132*k,126*k,-66,-14,132,126)}
    /* le battant commun, dans l'ombre de la bouche : jamais dehors, le bord avant passe devant lui */
    LB.battant(c,FERC,seule?0:battantAt(R?R.time:0),103.5,59,7.2,.58,.8);
    /* lèvre avant : cuite sous la robe, dans le même calque */
    {const k=sp.height/168;c.drawImage(sp,6*k,145*k,132*k,18*k,-66,97,132,18)}
    c.restore()}
  /* q : finesse, pour un plan serré */
  const spCloche=(C,seule,q)=>LB.cacheLayer(144,168,c=>{c.save();c.beginPath();c.rect(0,0,144,140);c.clip();c.translate(72,20);
    poly(c,[[-36,-13],[36,-13],[31,9],[-31,9]],'#3c2834');poly(c,[[-36,-13],[36,-13],[35,-8],[-35,-8]],'#7c5a5c');poly(c,[[10,-8],[35,-8],[31,9],[8,9]],'rgba(255,214,190,.18)');for(let i=0;i<4;i++)rect(c,-32,-5+i*3.4,64,.9,'rgba(14,6,18,.4)');
    [-23,17].forEach(x=>{rect(c,x,-14,7,24,'#17121f');rect(c,x+5,-14,1.6,24,'rgba(236,222,250,.6)')});if(seule)coussin(c,-37,37,-12.5,5,4);
    for(const [x0,x1,h,w,k] of[[-9,9,8,2.6,.3],[-6,7,7,2.4,.5]])LB.bronze.anse(c,tonC(C||ORC),x0,x1,14,h,w,k);robe(c,C);
    /* sous le toit : l'ombre de la charpente sur son épaule, un peu de nuit sur toute la robe */if(!seule){c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,-14,0,74,[[0,'rgba(12,8,30,.34)'],[.25,'rgba(12,8,30,.32)'],[.36,'rgba(12,8,30,.36)'],[.8,'rgba(12,8,30,0)']]);c.fillRect(-72,-20,144,140);c.globalCompositeOperation='source-over'}
    c.restore();c.save();c.beginPath();c.rect(0,140,144,28);c.clip();c.translate(72,151.5);levreC(c,C);c.restore();c.save();c.translate(72,20);{const ton=tonC(C||ORC),q=lg(c,-58,0,58,0,[[0,'#0f0710'],[.45,ton(.1)],[.78,ton(.3)],[1,'#170b14']]);/* la bouche : la paroi du fond, plus noire vers le haut */c.fillStyle=q;c.beginPath();c.ellipse(0,103.5,59,7,0,0,TAU);c.fill();c.fillStyle=lg(c,0,96,0,110,[[0,'rgba(8,3,12,.85)'],[.55,'rgba(8,3,12,.35)'],[1,'rgba(8,3,12,0)']]);c.beginPath();c.ellipse(0,103.5,59,7,0,0,TAU);c.fill()}c.restore()},{k:LB.dpr*(q||.86)});
  /* ---- terrasse ---- */
  const fx=(x,y)=>VP[0]+(x-VP[0])*(y-VP[1])/(NY-VP[1]),RG=[FY,369,378,389,403,421,438,NY];
  function dalles(cb){for(let j=0;j<RG.length-1;j++){const y0=RG[j],y1=RG[j+1],pas=60+j*9,n=Math.ceil(3+X*2.8/pas);for(let x=-((j*37)%pas)-pas*n;x<W+pas*n+PLUS*1.8;x+=pas){const a=fx(x,y0),b=fx(x+pas,y0),d=fx(x+pas,y1),e=fx(x,y1),m=(a+b+d+e)/4;if(m<XL-60||m>XR+60)continue;cb([[a+1,y0+1],[b-1,y0+1],[d-1.4,y1-1],[e+1.4,y1-1]],m,(y0+y1)/2,j)}}}
  const cren=cb=>{for(let x=8-46*Math.ceil(X/46);x<XR;x+=46)cb(x,rnd(200+Math.round(x+X))())};
  /* la même terrasse, d unités de plus à droite : les pierres d'avant ne changent pas (SOMMET, 78-cine-kit.js) */
  const terrasseLarge=(c,d)=>{XR+=d;XW+=d;PLUS=d;try{terrasse(c)}finally{XR-=d;XW-=d;PLUS=0}};
  function terrasse(c){const S0={cols:['#4a4880','#34325f'],cl:'224,212,248',fo:'10,8,32'};
    /* parapet : créneaux à trois faces, coussins de neige ; il prend la lune à contre-jour : dessus éclatant, face dans l'ombre bleue */
    cren((x,u)=>{const ab=DEGATS.merlon(c,x),h=25+u*8,y=340-h,s=x+13<VP[0]?1:-1,ch=u>.82;mur(c,x,y,28,h+2,Object.assign({seed:50+Math.abs(x|0),h:11,w:[10,20]},S0));
      poly(c,s>0?[[x+28,341],[x+28,y],[x+34,y+3],[x+34,341]]:[[x,341],[x,y],[x-6,y+3],[x-6,341]],x>LU[0]?(s>0?'#1a1836':'#8d88be'):(s>0?'#7d79b0':'#1a1836'));
      const nv=Math.abs(x+14-LU[0])<170;coussin(c,s>0?x-2:x-7,s>0?x+35:x+30,y+2,ch?5:8.5,300+Math.abs(x|0),{cl:nv?'#f6ecfb':'#dfe2fa',om:'#7a80ba'});if(ab)DEGATS.fin(c,x)});
    mur(c,XL,342,XW,21,{seed:40,h:10,w:[24,48],cols:['#454377','#2b2952'],cl:'224,212,248',fo:'10,8,32'});coussin(c,XL-10,XR+10,344,5.4,77,{pas:34,fe:2.4});
    /* dalles */
    c.fillStyle=lg(c,0,FY,0,NY,[[0,'#8286c0'],[.3,'#5c5f9c'],[1,'#33346a']]);c.fillRect(XL,FY,XW,NY-FY);
    c.save();c.beginPath();c.rect(XL,FY,XW,NY-FY);c.clip();const r=rnd(83);
    dalles((q,x,y,j)=>{const d=Math.abs(x-LU[0])/(330+j*24),k=Math.max(0,1-d),v=x>XR-PLUS+60?.35:r();poly(c,q,k>.7?'rgba(248,224,242,'+(.34+.14*v)+')':k>.4?'rgba(226,202,238,'+(.19+.1*v)+')':k>.12?'rgba(190,178,232,'+(.11+.08*v)+')':'rgba(12,10,44,'+(.08+.16*v)+')');
      c.strokeStyle='rgba(16,13,44,.62)';c.lineWidth=1+j*.16;c.beginPath();c.moveTo(q[0][0]-1,q[0][1]-1);c.lineTo(q[3][0]-1.5,q[3][1]+1);c.stroke();rect(c,q[3][0]-1,q[3][1],q[2][0]-q[3][0]+2,1+j*.18,'rgba(16,13,44,.62)');
      c.strokeStyle='rgba(248,240,255,'+(.14+.36*k)+')';c.lineWidth=1.1;c.beginPath();c.moveTo(q[0][0]+1,q[0][1]+.5);c.lineTo(q[1][0]-1,q[1][1]+.5);c.stroke();
      if(v<.07&&j>1)ligne(c,[[q[0][0]+14,q[0][1]+1],[q[0][0]+21,y-3],[q[0][0]+19,y+1],[q[0][0]+30,q[2][1]-1]],'rgba(14,11,40,.5)',1.1)});
    B(c,null,[XL,FY,XW,NY-FY],200,'rgba(14,10,48,.16)',61,.02,40,4);B(c,null,[LU[0]-320,FY+2,640,NY-FY-4],150,'rgba(255,240,250,.12)',67,.02,34,3);
    /* ombres des créneaux, en éventail depuis la lune, vers nous */
    const hz=246,pj=(x,y)=>LU[0]+(x-LU[0])*(y-hz)/(FY-hz);rect(c,XL,FY,XW,6,'rgba(15,11,50,.5)');cren(x=>DEGATS.etat(x)>1||poly(c,[[pj(x,FY+5),FY+5],[pj(x+30,FY+5),FY+5],[pj(x+29,FY+25),FY+25],[pj(x+2,FY+25),FY+25]],'rgba(16,12,52,.42)'));
    /* neige : congère au pied du parapet, plaques entre les dalles, traces de vent */
    const N='#e4e6fc',O='rgba(76,78,140,.75)',Li='rgba(255,252,255,.55)';
    const de=x=>x<XR-PLUS+40?r():.5;for(let x=XL-30,i=0;x<XR+40;i++){plaque(c,x,FY+2,110+de(x)*70,4+de(x)*4,400+i,N,O,Li);x+=70+de(x)*60}
    [[128,378,130,5.5],[430,380,92,4.4],[566,374,70,3.6],[884,382,150,5.5],[38,414,110,6.5],[166,444,120,6.5],[512,440,86,4.6],[640,446,120,5],[846,443,170,7],[952,410,100,6]].concat(X?[[-90,392,140,6],[-110,438,120,7],[1060,396,130,6],[1070,440,130,7]]:[]).forEach(([x,y,w,h],i)=>{if(DEGATS.n&&Math.abs(x-712)<(DEGATS.n>1?300:170)&&y<449)return;plaque(c,x,y,w,h,500+i,N,O,Li);if(w>100)plaque(c,x+w*.62,y+h*.7,w*.22,h*.4,530+i,N,O)});
    c.restore();
    /* mur de la tour : mâchicoulis (arcs entre corbeaux), dans le bleu */
    mur(c,XL,NY+16,XW,H-NY-14,{seed:77,h:16,w:[26,58],cols:['#312f5c','#100e26'],cl:'176,164,222',fo:'8,6,26'});
    for(let x=26-86*Math.ceil(X/86);x<XR+80;x+=86){const s=x+13<VP[0]?1:-1,a=P('M'+(x+27)+' '+(NY+20)+'V'+(NY+44)+'Q'+(x+30)+' '+(NY+24)+' '+(x+56)+' '+(NY+22)+'Q'+(x+83)+' '+(NY+24)+' '+(x+86)+' '+(NY+44)+'V'+(NY+20)+'Z');c.fillStyle='rgba(8,6,26,.55)';c.fill(P('M'+(x+27)+' '+(NY+62)+'V'+(NY+44)+'Q'+(x+30)+' '+(NY+24)+' '+(x+56)+' '+(NY+22)+'Q'+(x+83)+' '+(NY+24)+' '+(x+86)+' '+(NY+44)+'V'+(NY+62)+'Z'));c.fillStyle='#45437a';c.fill(a);c.strokeStyle='rgba(224,210,248,.3)';c.lineWidth=1.3;c.stroke(P('M'+(x+27)+' '+(NY+44)+'Q'+(x+30)+' '+(NY+24)+' '+(x+56)+' '+(NY+22)+'Q'+(x+83)+' '+(NY+24)+' '+(x+86)+' '+(NY+44)));
      poly(c,s>0?[[x+27,NY+16],[x+33,NY+18],[x+30,NY+43],[x+24,NY+54],[x+19,NY+56],[x+24,NY+44]]:[[x,NY+16],[x-6,NY+18],[x-3,NY+43],[x+3,NY+54],[x+8,NY+56],[x+3,NY+44]],s>0?'#6a669c':'#15132c');poly(c,[[x,NY+16],[x+27,NY+16],[x+24,NY+44],[x+19,NY+56],[x+8,NY+56],[x+3,NY+44]],'#4f4c84');poly(c,[[x+2,NY+30],[x+25,NY+30],[x+24.6,NY+33],[x+2.4,NY+33]],'rgba(8,6,26,.5)');rect(c,x+1,NY+17,25,1.6,'rgba(236,224,250,.5)')}
    /* rebord : bandeau de pierre, bourrelet de neige, glaçons à deux faces */
    rect(c,XL,NY+4,XW,13,'#6f6da6');for(let x=XL-10;x<XR;x+=40+r()*44)rect(c,x,NY+4,1.3,13,'rgba(14,12,40,.5)');B(c,null,[XL,NY+5,XW,11],60,'rgba(14,12,44,.2)',91,0,40,3);rect(c,XL,NY+15.6,XW,2.4,'rgba(8,6,26,.6)');
    for(let x=XL+8;x<XR;x+=14+r()*44){const h=6+r()*20,w=1.8+h*.07;if(DEGATS.n>1&&x>646&&x<796)continue;poly(c,[[x-w,NY+17],[x+w,NY+17],[x+.3,NY+17+h]],'#7f89c8');poly(c,[[x,NY+17],[x+w,NY+17],[x+.3,NY+17+h]],'#eef0ff')}
    coussin(c,XL-14,XR+14,NY+4,7,78,{pas:30,fe:3.6,cl:'#e6e8fd',om:'#7b82bd'});
    {const g=lg(c,LU[0]-420,0,LU[0]+300,0,[[0,'rgba(255,236,246,0)'],[.6,'rgba(255,240,250,.55)'],[1,'rgba(255,236,246,0)']]);c.fillStyle=g;c.fillRect(XL,NY-3,XW,3)}
    c.fillStyle=lg(c,0,NY+24,0,H,[[0,'rgba(8,6,28,0)'],[1,'rgba(8,6,28,.72)']]);c.fillRect(XL,NY+24,XW,H-NY-24);
    /* avant-plan : deux merlons proches, coiffés de neige */
    if(DEGATS.n)DEGATS.sol(c,{dalles,poly,FY,NY});const bloc=(x0,s,y)=>{c.save();c.translate(x0,0);c.scale(s,1);mur(c,-8,y,64,H+4-y,{seed:61+y,h:15,w:[20,34],cols:['#2f2d5c','#15132e'],cl:'190,180,232',fo:'6,4,22',a:.8});poly(c,[[56,y+4],[70,y+10],[74,H+4],[56,H+4]],s<0?'#4b4880':'#33315f');
      coussin(c,-12,72,y+6,13,60+y,{pas:17,fe:5,cl:'#cfd4f4',om:'#666da8'});c.restore()};bloc(XL,1,496);bloc(XR,-1,472)}
  /* fanal : brasier de fer éteint sur son socle */
  function fanal(c){const x=FANAL3[0],y=FANAL3[1];
    c.fillStyle='rgba(12,9,42,.45)';c.beginPath();c.ellipse(x-8,y+13,40,6,0,0,TAU);c.fill();mur(c,x-23,y-13,40,26,{seed:91,h:13,w:[14,24],cols:['#4c4a82','#302e5c']});poly(c,[[x+17,y-13],[x+25,y-16],[x+25,y+9],[x+17,y+13]],'#7f7bb2');coussin(c,x-26,x+27,y-12,6,92);
    poly(c,[[x-8,y-16],[x-4,y-62],[x+4,y-62],[x+8,y-16]],'#1d1730');poly(c,[[x+1,y-62],[x+4,y-62],[x+8,y-16],[x+3,y-16]],'#6d6490');[[-26,8.5],[-44,7]].forEach(([d,w])=>{rect(c,x-w,y+d,2*w,4,'#2a2342');rect(c,x+w*.2,y+d,w*.8,4,'#8b82ae')});
    poly(c,[[x-26,y-82],[x+26,y-82],[x+15,y-62],[x-15,y-62]],'#241c38');poly(c,[[x+6,y-82],[x+26,y-82],[x+15,y-62],[x+4,y-62]],'#4e466c');[-18,-9,0,9,18].forEach(d=>ligne(c,[[x+d*1.28,y-82],[x+d*.72,y-62]],'#120d20',2.4));rect(c,x-28,y-85,56,5,'#33294a');rect(c,x-28,y-85,56,1.5,'rgba(240,226,250,.6)');[-28,24].forEach(d=>poly(c,[[x+d,y-85],[x+d+2,y-94],[x+d+4,y-85]],'#33294a'));
    c.fillStyle='#171024';c.beginPath();c.ellipse(x,y-84,22,3.4,0,Math.PI,TAU);c.fill();[[-9,3],[1,4],[11,3]].forEach(([d,q])=>{c.fillStyle='#2c2136';c.beginPath();c.ellipse(x+d,y-86,6,q,0,0,TAU);c.fill()})}
  let IT=null;   /* cuisson en cours (LB.prep) : build() la finit */
  function build(){LB.mem.use('c1-belfry');if(L&&!IT)return L;for(const _ of IT||cuisson());IT=null}
  function prepare(){if(!L)IT=cuisson();return IT||[][Symbol.iterator]()}
  function* cuisson(){LB.mem.use('c1-belfry');L={};const k=LB.dpr,Q=K.recul;
    yield;L.ciel=bande(XL,0,XR,346,c=>ciel(c,NUIT),k);yield;L.loin=bande(XL,196,XR,346,c=>loin(c,NUIT),k);
    yield;du('beff',0);yield;du('sol',0);yield;L.fan=bande(24,326,112,448,fanal,k);yield;L.clo=spCloche();L.dev=[];for(const b of DEVP){yield;L.dev.push(bande(...b,devant,LB.dpr*K.recul.s))}
    const nu=(a,b,s)=>LB.cacheLayer(340,110,q=>nue(q,170,32,236,42,s,a,b),{k:1.4});
    yield;L.nu=[nu('172,142,186','72,62,110',3),nu('206,170,194','92,76,126',8)];yield;L.wisp=puff('226,228,252');yield;L.mer=puff('236,200,220');
    yield;L.vig=LB.cacheLayer(W,H,c=>{const v=c.createRadialGradient(500,262,280,480,290,640);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(6,4,24,.56)');c.fillStyle=v;c.fillRect(0,0,W,H)},{round:Math.floor,k:Math.max(.5,k/4)});
    for(const n of ['lan','bra']){yield;const S=K.sol[n];L[n]=nappe(dalles,S.x,DY+3,S.rx,S.ry,S.cols,{y0:FY,y1:NY})}
    IT=null}
  /* le beffroi ('beff') et la terrasse ('sol') dans l'état n du lieu (DEGATS, 43) : un calque par état, le beffroi ne change qu'à 2. Dessiné, un état rend les autres, sauf le suivant ; abimer : l'état suivant, cuit d'avance, un calque par image */
  const CU={beff:()=>bande(210,-82,588,430,beffroi,LB.dpr*K.recul.s),sol:()=>bande(XL,300,XR,540,terrasse,LB.dpr)};
  function du(nom,n){const vu=n==null;if(vu)n=DEGATS.vu();const suit=n+1;if(nom==='beff')n=n>1?2:0;const k=nom+(n||'');if(vu)for(const m of['','1','2'])if(L[nom+m]&&+m!==n&&+m!==suit){LB.mem.zero(L[nom+m].e||L[nom+m]);L[nom+m]=null}return L[k]||(L[k]=DEGATS.avec(n,CU[nom]))}
  function* abimer(){const n=DEGATS.vu()+1;if(n>2||!L||IT)return;du('sol',n);yield;if(L&&!IT)du('beff',n)}
  /* ---- vie ---- */
  function sky(c,t){{const r=rnd(77);c.fillStyle='#f2f0ff';for(let i=0;i<K.stars.n;i++){const x=XL+r()*XW,y=r()*r()*170,f=K.stars.f[0]+r()*K.stars.f[1];c.globalAlpha=.2+.6*(.5+.5*Math.sin(t*f+i*2.1));c.fillRect(x,y,2,2)}c.globalAlpha=1}
    if(!reduce){const S=K.shoot,n=Math.floor(t/S.every),u=(t-n*S.every)/S.dur;if(u<1){const r=rnd(11+n*7),x0=60+r()*360,y0=14+r()*70,e=1-(1-u)*(1-u),x=x0+170*e,y=y0+64*e,a=Math.sin(u*Math.PI);poly(c,[[x-60*a,y-22*a],[x,y-1.2],[x+2,y+1],[x-1,y+1.4]],'rgba(244,240,255,'+.85*a+')')}
      oiseaux(c,K.birds,t,'rgba(28,20,54,.85)')}
    K.clouds.forEach(([y,w,v,a,k],i)=>{const h=w*.32,sp=XW+w*1.3,x=XL+sp-((i*sp*.5+sp*.2+t*v)%sp)-w*1.15;c.globalAlpha=a;c.drawImage(L.nu[k],x,y-h*.6,w,h)});c.globalAlpha=1}
  /* bouffées lentes sur la mer de nuages */
  function mer(c,t){K.mer.forEach(([y,w,v,a],i)=>{const sp=XW+w*2;for(let j=0;j<2;j++){const x=XL+(((i*.31+j*.5)*sp+t*v)%sp+sp)%sp-w;c.globalAlpha=a;c.drawImage(L.mer,x-w/2,y-15,w,30)}});c.globalAlpha=1}
  /* cloche des bannières, en lés étroits : chacun a le ton de son pli */
  const CLO=(()=>{const haut=x=>{const u=Math.min(7,Math.abs(x));let k=0;while(k<1&&10.8*k-3.8*k*k<u)k+=.02;return -8+4*k+13*k*k},X=[-7,-4.7,-2.4,0,2.5,5.1,7],P=[];
    for(let i=0;i<6;i++){const a=X[i],b=X[i+1]+(i<5?.25:0),Q=[];for(let j=0;j<=4;j++){const x=a+(b-a)*j/4;Q.push([x,haut(x)])}P.push(Q.concat([[b,9],[a,9]]))}
    for(const s of [-1,1]){const Q=[];for(let i=0;i<=8;i++){const g=s*Math.PI*i/8;Q.push([Math.sin(g)*2.2+(i%8?0:.1),12-Math.cos(g)*2.2])}P.push(Q)}return{p:P}})(),
    FIL={w:1,pas:3,ton:l=>{const k=Math.max(0,Math.min(1,.56+l));return'rgb('+[[112,232],[86,206],[62,132]].map(([a,b])=>Math.round(a+(b-a)*k))+')'}};
  /* la vie du beffroi : la corde (vieBeff), derrière la cloche ; les bannières et la neige secouée (vieDevant), sur les piliers, devant elle */
  function vieBeff(c,t){const a=R&&R.bellAt!=null?R.time-R.bellAt:99,amp=R?(R.bellA||.3):0;
    /* la corde, nouée à la poutre du milieu, derrière la façade : trois torons qui tournent, une courbe qui traîne derrière le geste ; au bout un noeud et ses fils défaits */
    {const Q=K.rope,ec=a<20?28*amp*Math.exp(-a*.9)*Math.sin(a*5.2-.6):0,sw=v=>(reduce?.4:Math.sin(t*Q.f-v*1.3)+.35*Math.sin(t*Q.f*2.3-v*2.6))*Q.amp*2.2*v*v+ec*v*(1.3-.3*v),L_=Q.len*.9,n=22,A=[];for(let i=0;i<=n;i++){const v=i/n;A.push([Q.x+sw(v),128+(L_-24)*v])}
      const tr_=(col,w,d)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();A.forEach((p,i)=>i?c.lineTo(p[0]+d,p[1]):c.moveTo(p[0]+d,p[1]));c.stroke()};c.save();c.lineCap='butt';c.lineJoin='round';tr_('#1a1224',4.6,0);tr_('#5d4a5e',3.2,0);c.setLineDash([4.4,1.5]);tr_('#87707f',2.3,.3);c.setLineDash([2.4,3.5]);tr_('#c3aebc',1,.9);c.restore();
      const e=A[n],h=Math.atan2(e[0]-A[n-1][0],e[1]-A[n-1][1]);c.save();c.translate(...e);c.rotate(-h);c.lineCap='round';for(const [d,l,k] of [[-3.6,17,0],[-1.7,21,1],[.2,23,0],[2,20,1],[3.8,16,2]]){c.strokeStyle=['#5d4a5e','#8d7888','#d9c6d6'][k];c.lineWidth=1.3;c.beginPath();c.moveTo(d*.35,5);c.quadraticCurveTo(d*.6,12,d+sw(1)*-.12+Math.sin(t*1.7+d)*.7,l);c.stroke()}
      for(const [x,y,p,q,k] of [[0,1.5,5.6,6.6,'#1a1224'],[0,1.3,4.5,5.5,'#5d4a5e']]){c.fillStyle=k;c.beginPath();c.ellipse(x,y,p,q,0,0,TAU);c.fill()}c.strokeStyle='#a48e9c';c.lineWidth=1.7;for(const y of [-2.2,1,4.2]){c.beginPath();c.moveTo(-3.6,y+1.2);c.quadraticCurveTo(0,y+1.8,3.7,y-1.6);c.stroke()}c.strokeStyle='#f0dff0';c.lineWidth=.9;c.beginPath();c.moveTo(1,-3.6);c.quadraticCurveTo(4.6,-1,4,3);c.stroke();c.restore()}
    }
  function vieDevant(c,t){const a=R&&R.bellAt!=null?R.time-R.bellAt:99,amp=R?(R.bellA||.3):0;
    /* bannières : quatre plis qui prennent la lune tour à tour */
    [[261,0],[505,1.7]].forEach(([x,ph])=>{const F=K.banner,w=30,y0=146,h=x>500&&DEGATS.vu()>1?62:104,N=4,o=(u,v)=>x+w*u+Math.sin(t*F.f+ph+v*2.2+u*.8)*F.amp*v*1.3;
      for(let i=0;i<N;i++){const u0=i/N,u1=(i+1)/N,l=.5+.5*Math.sin(t*F.f*.8+ph+i*1.9),e=u=>h-26+26*(1-Math.abs(u-.5)*2<0?0:Math.abs(u-.5)*2)+Math.sin(t*F.f*1.4+ph+u*3)*2;
        poly(c,[[o(u0,0),y0],[o(u1,0),y0],[o(u1,.5),y0+h*.5],[o(u1,1),y0+e(u1)],[o(u0,1),y0+e(u0)],[o(u0,.5),y0+h*.5]],i%2?'#35327a':'#282560');if(l>.4)poly(c,[[o(u1,0)-2.4,y0],[o(u1,0),y0],[o(u1,.5),y0+h*.5],[o(u1,1),y0+e(u1)],[o(u1,1)-3,y0+e(u1)-3],[o(u1,.5)-3,y0+h*.5]],'rgba(214,204,250,'+.32*l+')')}
      c.strokeStyle='#b8a06a';c.lineWidth=1.4;for(const u of [.09,.91]){c.beginPath();c.moveTo(o(u,0),y0+2);c.quadraticCurveTo(o(u,.5),y0+h*.5,o(u,.92),y0+h*.86);c.stroke()}
      /* la cloche est tissée dedans : elle ondule et prend l'ombre ou la lune du pli où elle passe (LB.tisse) */
      LB.tisse(c,CLO,(a,b)=>{const u=.5+a/w,j=u*N|0,z=u*N-j,B=44+b,v=B/h,e=q=>h-26+26*Math.abs(q-.5)*2+Math.sin(t*F.f*1.4+ph+q*3)*2,k=v<.5?v*2:(B-h*.5)/(e(u)-h*.5),x0=o(u,v<.5?0:.5),x1=o(u,v<.5?.5:1),[d,r]=LB.tisse.pli(z);
        return[x0+(x1-x0)*k,y0+B+r*.35,(j%2?.1:-.14)+d*.5+(z>.66?.42*(.5+.5*Math.sin(t*F.f*.8+ph+j*1.9)):0)]},FIL);rect(c,x-3,y0-3,w+6,4.4,'#1a1224');rect(c,x-3,y0-3,w+6,1.2,'rgba(240,226,250,.6)')});
    if(!reduce&&a<1.4&&amp>.2&&DEGATS.vu()<2){const r=rnd(7+((R.bellAt*10)|0));c.fillStyle='#e6e8fd';for(let i=0;i<14;i++){const x=286+r()*224,d=r()*.3,k=a-d;if(k<0)continue;const y=110+26*k+330*k*k;if(y>380)continue;c.beginPath();c.ellipse(x-18*k,y,1.4+r()*2.2,1+r()*1.6,k*4,0,TAU);c.fill()}}}
  function corbeau(c,o,t,a,i){const C=K.crow;let x=o.x,y=o.y,fl=0,dir=-1;
    if(!reduce){if(a<C.out){const k=a/C.out,e=k*k;x=o.x-(o.x+60)*e;y=o.y-(150+i*40)*Math.sin(k*1.5)-30*e;fl=1}else if(a<C.away)return;else if(a<C.away+C.back){const k=(a-C.away)/C.back,e=1-(1-k)*(1-k);x=-50+(o.x+50)*e;y=o.y-(120+i*30)*(1-e)-26*Math.sin(k*Math.PI);fl=1;dir=1}}
    c.save();c.translate(x,y);c.scale(o.s*(fl?dir:(Math.sin(t*.37+i*3)>.55?-1:1)),o.s);const N='#141126',A='#3f3a66',Lm='rgba(232,220,250,.7)';
    if(fl){const w=Math.sin(t*16+i);poly(c,[[-16,-3],[-8,-7],[3,-8],[9,-7],[13,-5],[8,-3],[0,-1],[-8,-1]],N);poly(c,[[3,-6],[-3,-7-15*w],[-15,-6-11*w],[-9,-4],[-2,-3]],N);poly(c,[[1,-6],[-4,-7-11*w],[-10,-6-8*w],[-3,-4]],A)}
    else{const b=Math.max(0,Math.sin(t*1.1+i*2))*.6;c.fillStyle=N;c.beginPath();c.moveTo(-14,0);c.quadraticCurveTo(-8,-9-b,0,-11.5-b);c.quadraticCurveTo(1,-15.6-b,5.4,-15.2-b);c.quadraticCurveTo(8.6,-14.8-b,9,-12.4-b);c.lineTo(14,-10.8-b);c.lineTo(8.6,-10-b);c.quadraticCurveTo(7.6,-3-b,1,-1.6);c.quadraticCurveTo(-5,-1,-14,0);c.fill();c.fillStyle=A;c.beginPath();c.moveTo(-10,-1.4);c.quadraticCurveTo(-4,-8-b,3,-8.4-b);c.quadraticCurveTo(2,-3.4,-10,-1.4);c.fill();c.strokeStyle=Lm;c.lineWidth=1.1;c.beginPath();c.moveTo(-8,-6-b);c.quadraticCurveTo(-3,-10.6-b,.4,-11.8-b);c.quadraticCurveTo(1.6,-15.4-b,5.4,-15-b);c.stroke();rect(c,-.6,-2,1.2,3,N);rect(c,2.6,-2,1.2,3,N)}
    c.restore()}
  /* ombres de lune et lumières posées sur les dalles */
  const OV=[[-26,0],[-60,14],[-44,50],[-22,84],[-15,112],[2,130],[18,120],[22,92],[24,60],[28,0]],OC=[[-60,0],[-44,70],[-70,120],[-96,190],[-80,240],[60,250],[92,190],[70,120],[56,60],[90,0],[40,-2],[10,60],[-6,0]];
  function ombre(c,x,k,p,a){const dx=x-LU[0],dy=DY-246,l=Math.hypot(dx,dy),ux=dx/l*k*1.2,uy=dy/l*k*.62;c.fillStyle='rgba(14,10,48,'+a+')';c.beginPath();p.forEach((q,i)=>{const X_=x+q[0]+ux*q[1],Y=DY+4+uy*q[1];i?c.lineTo(X_,Y):c.moveTo(X_,Y)});c.closePath();c.fill()}
  function lum(c,t){const V=.5+.5*Math.sin(t*.21);c.save();c.beginPath();c.rect(XL,FY,XW,NY-FY);c.clip();if(!reduce){c.fillStyle='rgba(18,14,58,'+.16*V+')';c.fillRect(XL,FY,XW,NY-FY)}   /* un nuage passe devant la lune : la terrasse respire */
    const ix=R?R.bx-BX:0,p=(l,a,d)=>{c.globalAlpha=a;c.drawImage(l.e,l.x+d,l.y,l.w,l.h);c.globalAlpha=1};if(R&&R.boss)p(L.bra,(.78+.2*Math.sin(t*2.2))*Math.max(0,1-Math.abs(ix)/200),0);p(L.lan,reduce?1:.93+.07*Math.sin(t*5.1)*Math.sin(t*3.3+1),0);
    if(R){ombre(c,PX,.74,OV,.42);ombre(c,R.bx-26,.55,OC,.4)}c.restore()}
  function front(c,t){const F=K.flag;[[F.x,F.y,66,.6],[K.flag2[0],K.flag2[1],62,2.4]].forEach(([x,y,h,p])=>{rect(c,x-1.4,y,2.8,h,'#1a1430');rect(c,x+.6,y,.9,h,'rgba(236,222,250,.6)');fanion(c,x,y+1,F,t,p,'#6a5a9c')});
    const a=R&&R.bellAt!=null?R.time-R.bellAt:99;K.crows.forEach((o,i)=>{if(i)corbeau(c,o,t,a-i*.12<0?0:a-i*.12,i)});
    for(let i=0;i<K.wisps.length;i++){const [y,w,sp,al]=K.wisps[i],s=XW+w*2,x=XL+s-((i*s*.41+t*sp)%s)-w;c.globalAlpha=al;c.drawImage(L.wisp,x-w/2,y-8,w,16)}c.globalAlpha=1}
  /* neige : trois profondeurs ; près de la lanterne les flocons prennent sa couleur. g : grosseur des flocons, réduite quand la caméra est très proche */
  const FL=K.neige.n.map((n,j)=>{const r=rnd(77+j*9),a=[];for(let i=0;i<n;i++)a.push([r()*1000,r()*560,K.neige.r[j][0]+r()*(K.neige.r[j][1]-K.neige.r[j][0]),.7+r()*.6,r()*6]);return a});
  function neige(c,t,g=1){const N=K.neige,S=XW+40,LX=PX+62,LY=DY-148;for(let j=0;j<3;j++){for(const pass of [0,1]){c.fillStyle=pass?'#ffe2a6':'#e9ecff';c.globalAlpha=pass?.95:N.a[j];c.beginPath();for(const f of FL[j]){const x=((f[0]*S/1000-t*N.vx[j]*f[3]+Math.sin(t*.9+f[4])*6)%S+S)%S+XL-20,y=(f[1]+t*N.vy[j]*f[3])%570-14,ch=j<2&&(x-LX)*(x-LX)+(y-LY)*(y-LY)<5200;if(ch!==!!pass)continue;c.moveTo(x+f[2]*g,y);c.arc(x,y,f[2]*g,0,TAU)}c.fill()}}c.globalAlpha=1}
  function poutreAvant(c,t){const Q=K.recul;c.save();c.translate(Q.o[0]+Q.dx,Q.o[1]);c.scale(Q.s,Q.s);c.translate(-Q.o[0],-Q.o[1]);L.dev.forEach(l=>pose(c,l));vieDevant(c,t);c.restore()}
  /* q : ouverture du trou de son arrivée (TRACES, 27-casse.js) ; ouvert, il reste jusqu'à la fin du chapitre */
  function draw(c,t,q=1){build();pose(c,L.ciel);sky(c,t);pose(c,L.loin);mer(c,t);const Q=K.recul;
    c.save();c.translate(Q.o[0]+Q.dx,Q.o[1]);c.scale(Q.s,Q.s);c.translate(-Q.o[0],-Q.o[1]);pose(c,du('beff'));vieBeff(c,t);c.restore();RIP.sonne(c,()=>cloche(c,bellAng(),Q.s,L.clo));poutreAvant(c,t);
    pose(c,du('sol'));lum(c,t);TRACES.pose(c,'e3',q);if(R&&R.fendu!=null)TRACES.pose(c,'f3',TRACES.ouvre(R.time-R.fendu));RIP.auSol(c);front(c,t)}
  /* le fanal est au premier plan : posé après le Veilleur ; un corbeau y perche, sauf pendant le final (la flamme y prend) */
  function fanalDevant(c){build();pose(c,L.fan);if(R&&R.fin)return;const t=R?R.time:0,a=R&&R.bellAt!=null?R.time-R.bellAt:99;corbeau(c,K.crows[0],reduce?0:t,a,0)}
  function vig(c){build();const E=c.canvas.__ax&&LB.ailes.E||0;c.drawImage(L.vig,-E,0,W+2*E,H)}   /* sur un calque élargi (fondu de la statue) : jusqu'aux bords de l'écran, comme sur l'arène */
  /* pieces : les dessins du Clocher sans leurs calques, pour l'outro (88) et le tableau final (49), qui cuisent les leurs */
  /* plan : les calques un à un, pour recomposer un plan à caméra libre (49-p3-vie.js) */
  return{plan:{get L(){build();return L},pose:(c,l)=>pose(c,l),du:(nom,n)=>{build();return du(nom,n)},sky,mer,vieBeff,poutreAvant,lum,front,K},build,prepare,abimer,draw,fanal:fanalDevant,neige,vig,sway,pieces:{ciel,loin,beffroi,terrasse,terrasseLarge,dalles,fanal,vieBeff,vieDevant,cloche,spCloche,devant,DEVB}};
})();
/* angle de la grande cloche : le vent la balance un peu (BEL3.sway), un coup la lance */
function bellAng(){const f=RIP.cloche();if(f!=null)return f;const s0=reduce?0:BEL3.sway(R.time);if(R.bellAt==null)return s0;const a=R.time-R.bellAt;return (R.bellA||.3)*Math.exp(-a*.9)*Math.sin(a*5.2)+s0}
function ringBell(amp,v){
  v=v==null?1:v;R.bellAt=R.time;R.bellA=amp;(R.bellW=R.bellW||[]).push(R.time);if(amp>.4)R.bellW.push(R.time+.35);
  snd('cloche-c1',v,{layer:true});
}
/* bouche de la cloche (pivot PEND3, bord à 104 px grandeur maquette, réduit comme le beffroi) : départ des ondes */
function bellMouth(){const a=bellAng(),l=104*PEND3.s;return[PEND3.x-Math.sin(a)*l,PEND3.y+Math.cos(a)*l]}
function drawBellWaves(){
  if(!R.bellW)return;
  const m=bellMouth();
  R.bellW=R.bellW.filter(t0=>R.time-t0<2.2);
  ctx.save();
  for(const t0 of R.bellW){const u=(R.time-t0)/2.2;if(u<0)continue;
    LB.fx.onde(ctx,m[0],m[1]-50,30+620*u,20+380*u,u,13,K3SON,u*.6+m[0])}
  ctx.restore();
}
function r3Background(){BEL3.draw(ctx,reduce?0:R.time)}   /* le fanal est au premier plan : posé après le Veilleur (drawHero3) */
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
