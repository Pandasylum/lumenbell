/* ================= PHASE III : le sommet du Clocher =================
   Redessiné le 21 décembre (planche docs/planches/c1-fonds.html, décision docs/decisions/2026-12-21-c1-fonds.md) ; matières : 23-decor-matiere.js, réglages : DK.T.p3.
   Une seule source de lumière froide : la lune, derrière le Colosse. Elle éclaire les pics, la mer de nuages, le beffroi, la cloche et la terrasse dalle par dalle ; les ombres viennent vers nous.
   PREMIER PLAN : la terrasse (dalles en fuite, parapet à créneaux enneigés, rebord, mâchicoulis), le fanal éteint. PLAN MOYEN : le beffroi derrière le parapet, sa cloche, ses bannières, sa corde.
   LOINTAIN : ciel, lune peinte, deux chaînes de pics, mer de nuages ; les tours de l'ordre pas encore découvertes : silhouettes sombres, baie grise.
   Vie : la cloche se balance et son battant suit avec retard, corbeaux qui s'envolent quand elle sonne, neige en trois profondeurs, nuages, étoile filante, oiseaux, fanions.
   Calques cuits une fois par BEL3.build() à l'entrée de la phase (beginP3), jamais en combat ; mouvement réduit : tout figé. */
const DY3=DECK-452;                 /* maquette du final (49-p3-end.js) -> jeu (vertical) */
/* la cloche : pivot en BELL[1]-18 ; ondes, contres et final partent de là. En jeu elle est dessinée à l'échelle du beffroi (DK.T.p3.recul.s) ; BEL3.pieces.cloche la dessine à une autre échelle (tableau final, outro). */
const BELL=[398+DK.T.p3.recul.dx,DK.T.p3.recul.o[1]+(108-DK.T.p3.recul.o[1])*DK.T.p3.recul.s+18];
const FANAL3=[68,470+DY3];          /* fanal : socle posé au premier plan, à gauche */
const BEL3=(()=>{
  const {TAU,rnd,P,B,lg,rect,poly,puff,fanion,oiseaux}=DK,{cumulus,nappe,fleche}=LB.da,{tr,ligne,bande,pose,mur,pic,coussin,plaque,lune}=KT,K=DK.T.p3;
  const X=LB.ailes.X+(LB.ailes.X%2),XL=-X,LU=[700,158,150],FY=362,NY=454,VP=[480,236],DY=DECK;let XR=W+X,XW=XR-XL,PLUS=0;   /* PLUS : terrasse prolongée à droite (terrasseLarge) */
  let L=null;
  LB.mem.set('c1-belfry',{uses:['p3','menu'],free:()=>{if(!L)return;for(const k in L){const v=L[k];(Array.isArray(v)?v:[v]).forEach(q=>{if(q&&q.e)LB.mem.zero(q.e);else if(q&&q.getContext)LB.mem.zero(q)})}L=IT=null}});
  const NUIT={ciel:[[0,'#080d29'],[.3,'#182050'],[.56,'#3d3870'],[.78,'#7d5887'],[.93,'#c1839a'],[1,'#dba0a0']],lune:{t:['#f0dfe6','#cfb0cd','#9b7ba6'],m:['rgba(146,112,158,.32)','rgba(132,98,150,.36)'],b:['rgba(255,244,250,.13)','rgba(120,88,142,.13)'],r:'rgba(255,248,255,.85)'},
    p1:{sh:'#6a5488',mid:'rgba(94,74,124,.6)',lit:'#a785ac',ns:'#8f82b8',nl:'#dcc6e0',nm:'rgba(150,134,190,.7)',rim:'rgba(255,236,246,.75)'},p2:{sh:'#38305f',mid:'rgba(52,42,86,.75)',lit:'#75609a',ns:'#5f5c98',nl:'#cbbfe4',nm:'rgba(110,104,166,.75)',rim:'rgba(246,230,250,.7)'},
    mer:[['#a583ae','#edcfd8','rgba(126,96,148,.5)'],['#7d659a','#d9b9d2','rgba(84,66,118,.55)'],['#544a80','#b7a0ca','rgba(52,44,88,.6)']],brume:'226,170,180'};
  /* ciel et lune */
  function ciel(c,C=NUIT,l=LU){c.fillStyle=lg(c,0,0,0,345,C.ciel);c.fillRect(XL,0,XW,540);
    B(c,null,[XL-60,10,XW+60,110],30,'rgba(104,120,214,.06)',41,-.06,260,16);B(c,null,[XL-60,110,XW+60,120],34,'rgba(196,130,176,.07)',43,-.05,240,13);B(c,null,[XL-60,215,XW+60,110],30,'rgba(255,206,196,.1)',47,-.03,220,9);
    const r=rnd(5);for(let i=0;i<190;i++){c.fillStyle='rgba(236,238,255,'+(.15+r()*.65)+')';c.fillRect(XL+r()*XW,r()*r()*230,r()<.9?1:2,1)}
    colGlow(c,l[0],l[1],l[2]*1.65,'206,150,190',.2);lune(c,l,C.lune)}
  /* lointain : deux chaînes de pics, trois nappes de nuages en volume, tours pas encore découvertes en silhouette */
  function loin(c,C=NUIT){
    [[-70,232,230,31],[60,212,210,3],[196,236,190,7],[330,222,230,11],[470,244,190,13],[590,230,200,17],[760,246,220,19],[900,218,230,23],[1030,236,220,29]].forEach(([x,y,w,s])=>pic(c,x,y,w,370-y,s,LU,C.p1,.3));
    if(X)[[-170,226,220,37],[1130,222,220,41]].forEach(([x,y,w,s])=>pic(c,x,y,w,370-y,s,LU,C.p1,.3));
    c.fillStyle=lg(c,0,236,0,322,[[0,'rgba('+C.brume+',0)'],[1,'rgba('+C.brume+',.66)']]);c.fillRect(XL,230,XW,130);
    const mer=(y,h,sd,q,pas)=>{const r=rnd(sd);for(let x=XL-40;x<XR+80;x+=pas*(.7+r()*.6)){const w=pas*(1.7+r()*.9);cumulus(c,x,y+(r()-.5)*5,w,h*(.8+r()*.6),sd+Math.round(x),q[0],q[1],q[2],LU)}rect(c,XL,y-1,XW,370-y,q[0])};
    mer(302,34,5,C.mer[0],120);
    [[-120,262,130,43],[118,236,240,47],[430,276,150,53],[905,250,220,59],[1090,262,150,61]].forEach(([x,y,w,s])=>pic(c,x,y,w,360-y,s,LU,C.p2,.34));
    K.tours.forEach(([x,k])=>{const h=176*k;fleche(c,x,K.toursY+6,K.toursY+6-h,'#1e1638','#77738a');c.fillStyle='rgba(244,226,248,.55)';const s=(x<LU[0]?1:-1),q=h/186;poly(c,[[x+s*1*q,K.toursY-h+8],[x+s*20*q,K.toursY-h*.72+2],[x+s*17.4*q,K.toursY-h*.72+2]],'rgba(244,226,248,.6)');rect(c,x+s*13.4*q-.6,K.toursY-h*.69,1.3,h*.6,'rgba(244,226,248,.5)')});
    c.fillStyle=lg(c,0,262,0,330,[[0,'rgba('+C.brume+',0)'],[1,'rgba('+C.brume+',.34)']]);c.fillRect(XL,262,XW,90);
    mer(320,30,17,C.mer[1],110);mer(340,26,29,C.mer[2],96)}
  /* ---- beffroi, grandeur maquette : quatre piliers sur base, arc à claveaux, toit de lauzes sous la neige. La lune vient de la droite ---- */
  const ST={cols:['#3b3966','#27264a'],cl:'222,208,246',fo:'10,8,30'},SD={cols:['#201e42','#17152f'],cl:'150,140,200',fo:'6,4,20',a:.7};
  function beffroi(c){
    /* piliers et arc du fond, dans l'ombre */
    [[312,30,71],[494,30,73]].forEach(([x,w,s])=>{mur(c,x,104,w,336,Object.assign({seed:s,h:15,w:[13,24]},SD));rect(c,x+w-2,104,2,336,'rgba(200,184,236,.35)')});
    rect(c,306,96,226,14,'#17112a');rect(c,306,96,226,1.6,'rgba(255,214,190,.2)');
    /* pignon : pierre, ogive */
    const OG='M300 112Q312 52 398 26Q484 52 496 112Z',O=P(OG),T=new Path2D('M246 112L398 -16L550 112Z '+OG);
    c.save();c.clip(T,'evenodd');mur(c,246,-20,304,134,Object.assign({seed:97,h:14,w:[18,34]},ST));c.fillStyle=lg(c,246,0,550,0,[[0,'rgba(8,6,28,.5)'],[.5,'rgba(8,6,28,.1)'],[1,'rgba(232,214,246,.2)']]);c.fillRect(246,-20,304,134);c.restore();
    /* dedans du toit, vu par l'ogive : chevrons */
    c.save();c.globalCompositeOperation='destination-over';c.clip(O);c.fillStyle='#120e26';c.fillRect(296,20,204,94);[330,364,398,432,466].forEach((x,i)=>poly(c,[[398+(x-398)*.35,30],[398+(x-398)*.35+4,30],[x+6,114],[x-2,114]],i>2?'#2e294f':'#221d40'));c.restore();
    c.save();c.clip(O);c.strokeStyle='#5c5890';c.lineWidth=13;c.stroke(P('M300 112Q312 52 398 26'));c.strokeStyle='#17132e';c.stroke(P('M398 26Q484 52 496 112'));c.restore();
    /* claveaux */
    {const qb=(a,b,d,t)=>{const u=1-t;return[u*u*a[0]+2*u*t*b[0]+t*t*d[0],u*u*a[1]+2*u*t*b[1]+t*t*d[1]]};[[[300,112],[312,52],[398,26]],[[398,26],[484,52],[496,112]]].forEach((g,k)=>{for(let n=0;n<7;n++){const t0=n/7+.01,t1=(n+1)/7-.01,nr=t=>{const p=qb(...g,t),e=qb(...g,Math.min(1,t+.01)),d=qb(...g,Math.max(0,t-.01)),dx=e[0]-d[0],dy=e[1]-d[1],l=Math.hypot(dx,dy);return[p,[p[0]+dy/l*15,p[1]-dx/l*15]]},a=nr(t0),b=nr(t1);
        poly(c,[a[0],a[1],b[1],b[0]],k?['#6e6a9e','#5b588c','#7b76a8'][n%3]:['#403e6c','#34325c','#494674'][n%3]);ligne(c,[a[1],b[1]],'rgba(238,224,250,'+(k?.7:.28)+')',1.3)}});
      poly(c,[[388,29],[408,29],[413,4],[383,4]],'#6e6a9e');poly(c,[[398,29],[408,29],[413,4],[398,4]],'#8c86b8');coussin(c,381,415,5,5,3)}
    /* oculus au-dessus de la clef : pierre percée */
    /* rampants : lauzes épaisses, about, neige en coussins */
    poly(c,[[222,114],[398,-32],[398,-15],[246,118]],'#1a1734');poly(c,[[574,114],[398,-32],[398,-15],[550,118]],'#35325c');
    for(let i=1;i<9;i++){const u=i/9;ligne(c,[[222+176*u,114-146*u],[246+152*u,118-133*u]],'rgba(6,4,20,.5)',1.4);ligne(c,[[574-176*u,114-146*u],[550-152*u,118-133*u]],'rgba(6,4,20,.4)',1.4)}
    const nt=(sg)=>{const h=[],b=[],r=rnd(sg>0?5:9);for(let i=0;i<=14;i++){const u=i/14,x=398+sg*(180-184*u),y=112-150*u;h.push([x+sg*2,y-8-r()*5-(i%3===0?3:0)]);b.push([x-sg*1,y+3+r()*5])}
      const p=tr([...h,...b.slice().reverse()]);c.fillStyle=sg>0?'#b9bfe6':'#6f77b4';c.fill(p);c.save();c.clip(p);c.translate(sg*-1,-5);c.fillStyle=sg>0?'#f2f1ff':'#a9b0de';c.fill(p);c.restore();ligne(c,h,sg>0?'rgba(255,252,255,.95)':'rgba(214,218,250,.6)',1.6)};if(DEGATS.n>1)DEGATS.toit(c,poly);else{nt(-1);nt(1);c.fillStyle='#e9ebff';c.beginPath();c.ellipse(398,-40,15,8,0,0,TAU);c.fill()}rect(c,396.6,-66,2.8,24,'#17132a');poly(c,[[398,-76],[403,-66],[398,-60],[393,-66]],'#2c2748');
    /* sablière de chêne : face, dessous, bouts sculptés, ferrures */
    rect(c,262,110,272,19,'#3a2634');c.save();c.beginPath();c.rect(262,110,272,19);c.clip();B(c,null,[262,110,272,19],34,'rgba(255,206,176,.13)',5,0,56,1.7);B(c,null,[262,112,272,17],26,'rgba(10,4,16,.3)',6,0,60,2);c.restore();rect(c,262,110,272,2,'rgba(255,222,204,.5)');rect(c,262,126,272,5,'#1b101f');
    [286,362,428,500].forEach(x=>{rect(c,x,107,9,25,'#14101f');rect(c,x+7,107,1.6,25,'rgba(232,214,246,.6)');c.fillStyle='#8d86ae';c.beginPath();c.arc(x+4.4,113,1.5,0,TAU);c.arc(x+4.4,124,1.5,0,TAU);c.fill()});
    [[300,1],[496,-1]].forEach(([x,s])=>{poly(c,[[x,130],[x+s*34,130],[x,176]],'#281a2c');ligne(c,[[x+s*34,130],[x,176]],s<0?'rgba(255,214,196,.4)':'rgba(255,214,196,.2)',1.4)});
    /* piliers de façade : base moulurée, fût en pierre, flanc intérieur, chapiteau ; neige sur chaque retrait */
    [[254,-1,31],[498,1,67]].forEach(([x,s,sd])=>{const w=44,xi=s<0?x+w:x,f=s<0?13:-13;
      poly(c,[[xi,131],[xi+f,131],[xi+f,442],[xi,442]],s<0?'#6c689c':'#120f28');for(let y=138;y<440;y+=16)poly(c,[[xi,y],[xi+f,y-.5],[xi+f,y+.8],[xi,y+1.3]],'rgba(8,6,26,.5)');
      if(s<0)rect(c,xi+f-1.6,131,1.6,312,'rgba(244,230,252,.7)');
      mur(c,x,131,w,312,Object.assign({seed:sd,h:16,w:[15,30],lum:'d'},ST));
      rect(c,x-6,118,w+12,14,'#4d4a7c');rect(c,x-6,129.6,w+12,3,'rgba(8,6,26,.55)');rect(c,x+w*.4,118,w*.6+6,12,'rgba(226,210,248,.22)');coussin(c,x-8,x+w+8,119,6,sd+2);
      [262,390].forEach((y,i)=>{rect(c,x-4,y,w+8,8,'#55518a');rect(c,x-4,y+7,w+8,2.4,'rgba(8,6,26,.5)');coussin(c,x-5,x+w+5,y+.5,3.4,sd+5+i,{fe:1.2})})});
    /* glaçons sous la sablière */
    {const r=rnd(13);for(let x=314;x<486;x+=6+r()*15){const h=5+r()*15;poly(c,[[x-2,130],[x+2,130],[x+.2,130+h]],'#8f9ad6');poly(c,[[x,130],[x+2,130],[x+.2,130+h]],'#f0f2ff')}}
    /* pied noyé dans la brume des nuages */
    c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,286,0,420,[[0,'rgba(96,80,140,0)'],[1,'rgba(112,92,150,.86)']]);c.fillRect(200,286,400,180);c.globalCompositeOperation='source-over'}
  /* ---- la cloche, tournée au tour : tons qui suivent le galbe, frise en relief ; bronze éclairé à droite par la lune, réchauffé en bas à gauche par la lanterne ---- */
  const PR=[[12,15],[15,21.5],[20,26],[30,29.5],[44,32.5],[58,35.5],[70,39],[82,45],[92,53],[99,60],[103,63]],lar=y=>{for(let i=1;i<PR.length;i++)if(y<=PR[i][0]){const a=PR[i-1],b=PR[i],u=(y-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*u}return 63};
  function robe(c,C){C=C||['#33202c','#4d3130','#6d4833','#8f623a','#b58446','#dbb066','#f6dfa6','#fff4e6'];
    const st=[[-1,-.9,2],[-.9,-.74,1],[-.74,-.5,0],[-.5,-.22,1],[-.22,.06,2],[.06,.3,3],[.3,.5,4],[.5,.62,5],[.62,.74,6],[.74,.86,4],[.86,.95,3],[.95,1,7]];
    st.forEach(([a,b,k])=>{const p=[],q=[];PR.forEach(([y])=>{const w=lar(y),d=Math.sin(Math.acos(Math.max(-1,Math.min(1,(a+b)/2))))*w*.085;p.push([a*w-.3,y+d]);q.push([b*w+.3,y+d])});poly(c,[...p,...q.reverse()],C[k])});
    c.fillStyle=C[4];c.beginPath();c.ellipse(0,13,15,4,0,0,TAU);c.fill();c.fillStyle=C[6];c.beginPath();c.ellipse(4,12.4,9,2.2,0,0,TAU);c.fill();
    const an=(y,e,cl)=>{const w=lar(y)-.4;c.lineWidth=e;c.strokeStyle=cl;c.beginPath();c.ellipse(0,y,w,w*.085,0,0,Math.PI);c.stroke()};
    [[24,1.6],[29,3],[60,3],[64,1.4],[84,1.4],[88.5,4]].forEach(([y,e])=>{an(y+e*.7,1.6,'rgba(36,16,24,.6)');an(y,e,'rgba(120,76,48,.85)');c.save();c.beginPath();c.rect(-6,0,80,120);c.clip();an(y-e*.25,Math.max(.8,e*.42),'rgba(255,232,180,.75)');c.restore()});
    /* frise : petites flammes en relief entre deux filets, resserrées vers les bords */
    for(let i=-7;i<=7;i++){const a=i*.205,u=Math.sin(a),w=lar(74),x=u*w,y=74+Math.cos(a)*w*.085,k=Math.cos(a);poly(c,[[x-3.2*k,y+5],[x-1.6*k,y-1],[x+.2*k,y-6],[x+2.4*k,y],[x+3.2*k,y+5]],'rgba(44,22,26,.55)');poly(c,[[x-1.8*k,y+5],[x-.8*k,y],[x+.6*k,y-4.4],[x+2.2*k,y+.6],[x+2.4*k,y+5]],u>-.1?'rgba(255,226,166,.8)':'rgba(190,130,80,.6)')}
    /* patine : coulures vert-de-gris éteint et touches */
    const S=tr([...PR.map(([y,w])=>[-w,y]),...PR.map(([y,w])=>[w,y]).reverse()]);c.save();c.clip(S);B(c,null,[-62,14,124,92],44,'rgba(255,226,170,.08)',7,1.5,22,2.6);B(c,null,[-62,30,124,76],40,'rgba(40,20,34,.13)',8,1.5,26,3);B(c,null,[-60,30,60,70],14,'rgba(112,140,138,.16)',11,1.5,20,2.4);c.restore()}
  const sway=t=>K.sway.a*Math.sin(t*K.sway.f)+K.sway.a2*Math.sin(t*K.sway.f2+1);
  const angAt=t=>{const f=RIP.cloche();if(f!=null)return f;let v=reduce?0:sway(t);if(R&&R.bellAt!=null){const a=t-R.bellAt;if(a>0)v+=(R.bellA||.3)*Math.exp(-a*.9)*Math.sin(a*5.2)}return v};
  function cloche(c,ang,s,sp){const Z=K.clap,t=R?R.time:0;s=s||1;let rel=reduce?0:Z.gain*angAt(t-Z.lag)-ang+Z.idle*Math.sin(t*1.3+2);rel=Math.max(-Z.max,Math.min(Z.max,rel));
    c.save();c.translate(BELL[0],BELL[1]-18);c.scale(s,s);c.rotate(ang);
    /* dedans : bouche vue par-dessous, battant */
    c.drawImage(sp,-72,-20,144,140);
    c.fillStyle='#1c0f1c';c.beginPath();c.ellipse(0,103.5,58,5.6,0,0,TAU);c.fill();c.fillStyle='#54322c';c.beginPath();c.ellipse(-6,102,46,3.2,0,Math.PI,TAU);c.fill();
    /* le battant reste dans la bouche : découpé à l'ouverture, la lèvre avant passe devant */
    c.save();c.beginPath();c.ellipse(0,103.5,60.6,7.4,0,0,TAU);c.clip();c.translate(0,103-Z.len);c.rotate(rel);c.save();c.beginPath();c.rect(-70,Z.len-4,140,40);c.clip();rect(c,-2.6,0,5.2,Z.len+3,'#1c1220');rect(c,.8,0,1.2,Z.len+3,'#8a7a8c');c.restore();
    c.fillStyle='#1c1220';c.beginPath();c.arc(0,Z.len+2.4,8.2,0,TAU);c.fill();c.fillStyle='#4e3a44';c.beginPath();c.arc(1.6,Z.len+1.4,6,0,TAU);c.fill();c.fillStyle='#a08898';c.beginPath();c.arc(3.4,Z.len-.2,2.8,0,TAU);c.fill();c.fillStyle='#fff2f4';c.beginPath();c.arc(4.4,Z.len-1.2,1.1,0,TAU);c.fill();c.restore();
    /* lèvre avant */
    c.strokeStyle='#5a3630';c.lineWidth=5.4;c.beginPath();c.ellipse(0,103.5,60.6,7.4,0,0,Math.PI);c.stroke();c.strokeStyle='#c89650';c.lineWidth=2.2;c.beginPath();c.ellipse(0,102.6,60.8,7.4,0,.02,Math.PI*.8);c.stroke();c.strokeStyle='#fff0cc';c.lineWidth=1.8;c.beginPath();c.ellipse(0,102.4,61,7.4,0,.08,Math.PI*.38);c.stroke();
    c.restore()}
  const spCloche=C=>LB.cacheLayer(144,140,c=>{c.translate(72,20);
    poly(c,[[-36,-13],[36,-13],[31,9],[-31,9]],'#3c2834');poly(c,[[-36,-13],[36,-13],[35,-8],[-35,-8]],'#7c5a5c');poly(c,[[10,-8],[35,-8],[31,9],[8,9]],'rgba(255,214,190,.18)');for(let i=0;i<4;i++)rect(c,-32,-5+i*3.4,64,.9,'rgba(14,6,18,.4)');
    [-23,17].forEach(x=>{rect(c,x,-14,7,24,'#17121f');rect(c,x+5,-14,1.6,24,'rgba(236,222,250,.6)')});coussin(c,-37,37,-12.5,5,4);
    c.strokeStyle='#2c1a22';c.lineWidth=6;c.beginPath();c.arc(0,13,7,Math.PI,0);c.stroke();c.strokeStyle='#a87848';c.lineWidth=2.4;c.beginPath();c.arc(0,13,7,Math.PI*1.25,Math.PI*1.95);c.stroke();robe(c,C)},{k:LB.dpr*.86});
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
    yield;du('beff',0);yield;du('sol',0);yield;L.fan=bande(24,326,112,448,fanal,k);yield;L.clo=spCloche();
    const nu=(col,lit,sh,s)=>LB.cacheLayer(340,110,q=>{cumulus(q,170,76,290,60,s,col,lit,sh,[420,-60]);q.globalCompositeOperation='destination-out';q.fillStyle=lg(q,0,56,0,84,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,56,340,60)},{k:1.4});
    yield;L.nu=[nu('#3f3768','#a58ab4','rgba(24,20,60,.35)',3),nu('#54457a','#c9a6c0','rgba(24,20,60,.3)',8)];yield;L.wisp=puff('226,228,252');yield;L.mer=puff('236,200,220');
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
  function vieBeff(c,t){const a=R&&R.bellAt!=null?R.time-R.bellAt:99,amp=R?(R.bellA||.3):0;
    {const Q=K.rope,sw=Math.sin(t*Q.f)*Q.amp+(a<20?28*amp*Math.exp(-a*.9)*Math.sin(a*5.2-.6):0);for(const [d,w,col] of [[0,3,'#1a1224'],[.8,1,'rgba(240,222,240,.5)']]){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(Q.x+d,104);c.quadraticCurveTo(Q.x+d+sw*.3,104+Q.len*.5,Q.x+d+sw,104+Q.len*.95);c.stroke()}}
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
  /* q : ouverture du trou de son arrivée (TRACES, 27-casse.js) ; ouvert, il reste jusqu'à la fin du chapitre */
  function draw(c,t,q=1){build();pose(c,L.ciel);sky(c,t);pose(c,L.loin);mer(c,t);const Q=K.recul;
    c.save();c.translate(Q.o[0]+Q.dx,Q.o[1]);c.scale(Q.s,Q.s);c.translate(-Q.o[0],-Q.o[1]);pose(c,du('beff'));vieBeff(c,t);c.restore();RIP.sonne(c,()=>cloche(c,bellAng(),Q.s,L.clo));
    pose(c,du('sol'));lum(c,t);TRACES.pose(c,'e3',q);if(R&&R.fendu!=null)TRACES.pose(c,'f3',TRACES.ouvre(R.time-R.fendu));RIP.auSol(c);front(c,t)}
  /* le fanal est au premier plan : posé après le Veilleur ; un corbeau y perche, sauf pendant le final (la flamme y prend) */
  function fanalDevant(c){build();pose(c,L.fan);if(R&&R.fin)return;const t=R?R.time:0,a=R&&R.bellAt!=null?R.time-R.bellAt:99;corbeau(c,K.crows[0],reduce?0:t,a,0)}
  function vig(c){build();const E=c.canvas.__ax&&LB.ailes.E||0;c.drawImage(L.vig,-E,0,W+2*E,H)}   /* sur un calque élargi (fondu de la statue) : jusqu'aux bords de l'écran, comme sur l'arène */
  /* pieces : les dessins du Clocher sans leurs calques, pour l'outro (88) et le tableau final (49), qui cuisent les leurs */
  /* plan : les calques un à un, pour recomposer un plan à caméra libre (49-p3-vie.js) */
  return{plan:{get L(){build();return L},pose:(c,l)=>pose(c,l),du:(nom,n)=>{build();return du(nom,n)},sky,mer,vieBeff,lum,front,K},build,prepare,abimer,draw,fanal:fanalDevant,neige,vig,sway,pieces:{ciel,loin,beffroi,terrasse,terrasseLarge,dalles,fanal,vieBeff,cloche,spCloche}};
})();
/* angle de la grande cloche : le vent la balance un peu (BEL3.sway), un coup la lance */
function bellAng(){const f=RIP.cloche();if(f!=null)return f;const s0=reduce?0:BEL3.sway(R.time);if(R.bellAt==null)return s0;const a=R.time-R.bellAt;return (R.bellA||.3)*Math.exp(-a*.9)*Math.sin(a*5.2)+s0}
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
