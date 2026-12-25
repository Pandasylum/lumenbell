/* ---------- outro de la vraie fin : le lore après la bataille, jusqu'au lien avec Silent Bells ; rejouable depuis le menu une fois débloquée ----------
   Décors redessinés le 21 décembre (planche docs/planches/c1-fonds.html, décision docs/decisions/2026-12-21-c1-fonds.md) ; mêmes six plans, mêmes durées, mêmes places : la nuit s'éteint, l'aube gagne.
   Matières : KT (23), calques et villages : CK (78), Clocher : BEL3.pieces (44). La statue est calculée une seule fois, au lancement. Cadre commun LB.cine ; pas de drapeau : rejouée depuis le menu. */
const OUTRO=(()=>{
  const {TAU,rnd,B,lg,rect,poly,oiseaux}=DK,{tr,ligne,mur,pic,coussin,plaque,lune}=KT,{cumulus,banc,vign,fleche}=LB.da,{ez,lp,mk,glow,cam}=LB.da,{XA,XB}=CK,XW=XB-XA,CL=BEL3.pieces;
  const SC=[
    {d:9.5,en:"The great bell has fallen silent. Atop the Bell Tower, the Ember Colossus is now only a statue of black stone, kneeling before the bell. Lit by the Watcher, the beacon now keeps watch over him.",fr:"La grande cloche s'est tue. Au sommet du Clocher, le Colosse de braise n'est plus qu'une statue de pierre noire, à genoux face à la cloche. Allumé par le Veilleur, le fanal veille désormais sur lui."},
    {d:6.5,en:"In the valleys, the villages are still asleep. They will never know what was at stake that night, above their roofs.",fr:"Dans les vallées, les villages dorment encore. Ils ne sauront jamais ce qui s'est joué cette nuit au-dessus de leurs toits."},
    {d:9.5,en:"One by one, the Bound Spires answered the call. From peak to peak, their bells carried the news across the mountains, and beneath every tower, the stone trembled.",fr:"Une à une, les Flèches liées ont répondu à l'appel. De sommet en sommet, leurs cloches ont porté la nouvelle à travers les montagnes, et sous chaque tour, la pierre a tremblé."},
    {d:8,en:"Every bell answered. Every one but one. Far out at sea, the Drowned Lighthouse stayed silent, as if the depths had imposed silence on it.",fr:"Toutes les cloches ont répondu. Toutes, sauf une. Au large, le Phare Noyé est resté muet, comme si les profondeurs lui avaient imposé le silence."},
    {d:6,en:"At dawn, lantern in hand, the Watcher set out for the coast.",fr:"À l'aube, lanterne à la main, le Veilleur s'est mis en route vers la côte."},
    {d:7,col:LB.CH_COL[2],en:"Chapter II · Silent Bells. To be continued.",fr:"Chapitre II · Silent Bells. À suivre."}
  ];
const KD=58;
const PIERRE={...K3_DOS,tombe:1,kneel:1,drop:KD,lean:-.17,tete:.85,off:[-32,94],nn:[-50,-4],plie:0,sx:1,dF:0,dN:0,jaw:0,eteint:.55,fissure:.1,flash:0,rage:0,brise:true,enclume:true,bl:{g:1,s:1,b:1,t:1,pl:[2,3,4,5,6]}};
let STAT=null;
function statue(){if(STAT)return STAT;const B=3,e=mk(720*B,570*B),x=e.getContext('2d');x.setTransform(B,0,0,B,420*B,440*B);
  const rig=COLOSSE.draw(x,{...PIERRE,t:3,warm:.05,out:1,kdk:KD,sansMarteau:true,sag:20,ham:{P:[94,-256],a:-62,g:50,wN:0,wF:0,s:1,r:1},
    back:ap=>{const g=new DOMMatrix().translate(0,-124+PIERRE.drop).rotate(PIERRE.lean*180/Math.PI).translate(0,124);for(const sd of [-1,1]){x.save();const q=g.transformPoint(new DOMPoint(sd*34,-238));x.translate(q.x,q.y);x.scale(sd,1);x.rotate(.14+(sd>0?.5:.62));const k=sd>0?.66:.68;x.scale(k,k*.9);COLOSSE.aileV(x,sd<0,true,{l1:.1,l2:.18,pli:.42,creux:.18});x.restore()}}});
  const g=mk(e.width,e.height),y=g.getContext('2d');y.filter='grayscale(1) brightness(1.18) contrast(1.02)';y.drawImage(e,0,0);y.filter='none';
  y.globalCompositeOperation='source-atop';y.globalCompositeOperation='multiply';y.fillStyle='#a7a2cf';y.fillRect(0,0,g.width,g.height);y.globalCompositeOperation='destination-in';y.drawImage(e,0,0);y.globalCompositeOperation='source-atop';   /* pierre noire dans l'ombre violette de l'aube, comme les murs du Clocher */
  /* liseré chaud côté fanal */
  y.fillStyle=lg(y,0,0,g.width*.62,0,[[0,'rgba(255,170,90,.35)'],[1,'rgba(255,170,90,0)']]);y.fillRect(0,0,g.width,g.height);
  LB.mem.zero(e);STAT={cv:g,B,main:rig.na?rig.fa.W:[0,0],rig};return STAT}
function drawStatue(c,x,y,s){const S=statue();c.save();c.translate(x,y);c.scale(s,s);c.drawImage(S.cv,-420,-440,720,570);c.restore()}
const OND_F=['#f0c98c','#fff2d0'];
function anneau(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.lineWidth=9;c.strokeStyle='#0d0718';c.beginPath();c.ellipse(0,0,19,12,-.2,0,TAU);c.stroke();c.lineWidth=5;c.strokeStyle='#b7a6bc';c.stroke();c.lineWidth=1.6;c.strokeStyle='#fff0c8';c.beginPath();c.ellipse(0,0,19,12,-.2,3.4,5.6);c.stroke();
  c.strokeStyle='#3a2a44';c.lineWidth=1.2;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(i*4,9);c.lineTo(i*4+2,13);c.stroke()}glow(c,0,0,40,'255,226,150',.4);c.restore()}

  /* neige légère, deux profondeurs */
  const FL=(()=>{const r=rnd(77);return[...Array(54)].map((_,i)=>[r()*1320-180,r()*600,i%3?1+r():1.8+r()*1.2,.6+r()*.8,r()*6])})();
  function neige(c,t,a){c.fillStyle='#eef0ff';for(const pr of [0,1]){c.globalAlpha=a*(pr?.75:.5);c.beginPath();FL.forEach((f,i)=>{if((i%3?0:1)!==pr)return;const x=((f[0]-t*(pr?26:12)*f[3]+Math.sin(t*.8+f[4])*7+180)%1320+1320)%1320-180,y=(f[1]+t*(pr?34:18)*f[3])%580-20;c.moveTo(x+f[2],y);c.arc(x,y,f[2],0,TAU)});c.fill()}c.globalAlpha=1}
  /* ciel d'aube brossé : bleu qui tient encore en haut, or au ras de l'horizon */
  const CA=[[0,'#1d2856'],[.34,'#4a4f86'],[.6,'#94799f'],[.8,'#dc9f9c'],[.93,'#ffcb9c'],[1,'#ffe0b0']];
  function cielAube(c,y1,L,et){c.fillStyle=lg(c,0,-40,0,y1,CA);c.fillRect(XA,-80,XW,y1+90);CK.brosse(c,-30,y1,'rgba(120,136,220,.06)','rgba(255,196,170,.10)');if(et)CK.etoiles(c,et,6,150,'240,240,255')}
  const AUBE={p1:{sh:'#7b739f',mid:'rgba(108,98,144,.6)',lit:'#d29fa6',ns:'#a19ac6',nl:'#fbe0d4',nm:'rgba(168,158,200,.7)',rim:'rgba(255,246,232,.85)'},p2:{sh:'#544d80',mid:'rgba(72,64,108,.7)',lit:'#a9809c',ns:'#7d7ab0',nl:'#f0cfcb',nm:'rgba(128,122,172,.75)',rim:'rgba(255,238,222,.8)'},
    mer:[['#cfa3b0','#ffe6cf','rgba(156,116,150,.45)'],['#a886aa','#fbd0c0','rgba(112,88,138,.5)'],['#7a6d9e','#e2b6ba','rgba(74,64,110,.55)']],brume:'255,206,176'};
  /* ------------------------------------------------ 1 : la pierre au matin ------------------------------------------------ */
  const SX=600,SY=SOMMET.SOL,SS=1.16,DT=SOMMET.DT;
  const AUBE1={beff:[306,78,1.5],
    fond(c){cielAube(c,372,null,60);colGlow(c,820,372,330,'255,208,150',.42);const Ls=[840,330];
      banc(c,150,170,360,54,12,'#6d6596','#d9a4a4','rgba(70,64,112,.5)',Ls);banc(c,760,120,420,50,22,'#7a6f9e','#f0b8a6','rgba(80,72,120,.45)',Ls);banc(c,1010,236,300,46,31,'#a98aa8','#ffd6b8','rgba(112,92,138,.45)',Ls);
      c.save();c.translate(0,40);CL.loin(c,AUBE);c.restore()},
    voileBeff(c){c.fillStyle=lg(c,60,0,600,0,[[0,'rgba(255,196,150,.05)'],[1,'rgba(255,196,150,.24)']]);c.fillRect(XA,-120,XW,600)},
    voileSol(c){c.fillStyle='rgba(255,178,140,.13)';c.fillRect(XA,330,XW,300);c.fillStyle=lg(c,300,0,1000,0,[[0,'rgba(255,196,146,0)'],[1,'rgba(255,196,146,.26)']]);c.fillRect(XA,330,XW,300);
      /* ombre longue de la statue, couchée vers nous à gauche par l'aube */
      c.beginPath();c.rect(XA,362+DT,XW,92);c.clip();poly(c,[[SX+170,SY-2],[SX+60,SY-8],[SX-90,SY-4],[SX-190,SY+6],[SX-330,SY+22],[SX-300,SY+34],[SX-180,SY+30],[SX-60,SY+34],[SX+60,SY+20],[SX+190,SY+8]],'rgba(26,18,62,.42)')},
    robe:['#4a2f38','#6d4740','#93643f','#b88448','#d9a656','#f2cb82','#ffecc0','#fff6e8']};
  /* ------------------------------------------------ 2 : les vallées dorment ------------------------------------------------ */
  let V2=null;
  function clocher2(c){const x=667,y=152;mur(c,x-11,y-38,22,46,{cols:['#6c6596','#3f3a68'],cl:'255,226,214',fo:'14,10,40',h:5.4,w:[5,10],seed:9,lum:'d',ar:.8});poly(c,[[x-11,y-38],[x-15,y-37],[x-15,y+8],[x-11,y+8]],'#2b2750');rect(c,x-15,y-42,32,5,'#8a82b0');rect(c,x-15,y-42,32,1.2,'#ffeadc');
    rect(c,x-10,y-60,20,19,'#ffbe68');rect(c,x-4,y-60,8,19,'#ffe6a6');poly(c,[[x-4.4,y-44],[x-3.4,y-51],[x,y-54.6],[x+3.4,y-51],[x+4.4,y-44]],'#4a2a38');for(const a of [-11,7.6])rect(c,x+a,y-60,3.6,19,a<0?'#3f3a68':'#9c90b8');rect(c,x-14,y-63,28,4,'#6c6596');poly(c,[[x-16,y-62],[x,y-92],[x+16,y-62]],'#fff2ec');poly(c,[[x-16,y-62],[x,y-92],[x-3,y-62]],'#a5a3d2');rect(c,x-.6,y-99,1.2,9,'#2b2750');coussin(c,x-19,x+17,y+10,4,5,{cl:'#fff0ea',om:'#a79cc6'})}
  /* sommet à replat, pour poser une tour : pic tronqué, roche nue sous la neige, tranche du replat, neige tassée vue un peu de dessus. (x,y) milieu du replat ; k échelle ; sd fait varier les arêtes ; lumière à droite */
  const R2={ns:'#7d7ab0',nl:'#f0cfcb',rim:'rgba(255,238,222,.8)',o:['rgba(96,90,148,.5)','rgba(150,146,200,.6)'],r:['#625a90','#544d80'],s:['rgba(140,130,180,.62)','rgba(214,160,164,.5)'],c:['#a9809c','#7f6490'],t:['#544d80','#a9809c'],n:['#fff0ea','#a5a3d2']},
    R3={ns:'#474384',nl:'#b2abde',rim:'rgba(236,228,255,.8)',o:['rgba(44,38,92,.5)','rgba(92,86,154,.6)'],r:['#2c2558','#221c46'],s:['rgba(84,78,146,.62)','rgba(150,134,196,.55)'],c:['#54487e','#362d62'],t:['#2a2352','#5d5088'],n:['#dcd4f6','#7d78b8']};
  function roc(c,x,y,k,C,sd){const J=(u,v,q)=>v<10?0:(Math.sin(u*12.9+v*78.2+sd*37.7+q)*43758.5453%1)*Math.min(7,v*.12)*(sd?1:0),P=a=>a.map(([u,v])=>[x+(u+J(u,v,0))*k,y+(v+J(u,v,3))*k]),pl=(q,col)=>poly(c,P(q),col),
      G=[[-31,3],[-37,14],[-49,23],[-55,38],[-73,52],[-84,70],[-106,88],[-122,112],[-170,150],[-190,230]],D=[[33,3],[38,13],[51,25],[56,37],[76,54],[86,73],[109,90],[128,114],[176,150],[196,230]],A=[[3,6],[-7,24],[7,44],[-6,66],[12,88],[2,116],[8,150],[0,230]];
    const S=tr(P([...G.slice().reverse(),...D]));c.save();c.fillStyle=C.ns;c.fill(S);c.clip(S);pl([...A,...D.slice().reverse()],C.nl);
    /* versant à l'ombre : facettes, puis roche nue */
    [[[-31,3],[-12,6],[-20,30],[-49,23]],[[-20,30],[-7,24],[-14,58],[-36,64]],[[-55,38],[-36,64],[-60,92],[-84,70]],[[-14,58],[-6,66],[-22,104],[-40,88]]].forEach((q,i)=>pl(q,C.o[i%2]));
    [[[-27,10],[-21,9],[-24,27],[-33,38],[-31,22]],[[-52,44],[-43,40],[-46,62],[-60,78],[-58,58]],[[-17,40],[-11,34],[-15,62],[-25,80],[-23,58]],[[-34,76],[-26,72],[-30,100],[-44,120],[-42,94]],[[-78,82],[-68,74],[-74,104],[-92,120]],[[-8,80],[-2,76],[-6,110],[-18,124]]].forEach((q,i)=>pl(q,C.r[i%2]));
    /* versant au soleil ou à la lune : ombres des arêtes, puis roche */
    [[[3,6],[17,20],[9,38],[-7,24]],[[7,44],[26,56],[14,80],[-6,66]],[[12,88],[34,98],[20,124],[2,116]],[[38,13],[30,30],[44,48],[51,25]],[[56,37],[50,62],[66,84],[76,54]]].forEach((q,i)=>pl(q,C.s[i>2?1:0]));
    [[[20,12],[27,11],[29,24],[37,42],[26,34]],[[36,48],[44,46],[46,66],[58,86],[43,76]],[[22,62],[28,60],[32,82],[42,100],[27,92]],[[70,72],[78,70],[84,92],[98,112],[79,102]]].forEach(q=>{pl(q,C.c[0]);pl([q[0],q[4],q[3]],C.c[1])});
    ligne(c,P(D),C.rim,2.2*Math.min(1,k));c.restore();
    pl([[-34,1],[36,1],[33,6],[22,8],[17,9.9],[8,8],[-6,9],[-12,9.9],[-20,8],[-30,7]],C.t[0]);pl([[4,7],[36,1],[33,6],[22,8],[17,9.9],[8,8]],C.t[1]);
    pl([[-35,1],[-29,-3],[-10,-5],[14,-5],[31,-3],[37,1],[27,4],[12,3.4],[-2,5],[-18,3.6]],C.n[0]);pl([[-35,1],[-29,-3],[-8,-3.6],[-8,3.6],[-18,3.6]],C.n[1])}
  /* la montagne du Clocher, ses deux épaules devant */
  function mont2(c,L){const x=667,y=168;roc(c,x,y,1,R2,0);c.save();c.translate(x,y+1);c.scale(1.08,1.08);c.translate(-x,-160);clocher2(c);c.restore();
    pic(c,x-88,y+42,150,190,43,L,AUBE.p2,.6);pic(c,x+96,y+34,170,200,47,L,AUBE.p2,.6)}
  function oVal(c,p,t){CK.scene('o2');const [z,x,y]=reduce?[1.1,480,308]:BRAISES.cam(p),Lo=[1100,250];
    CK.plan(c,z,x,y,.3,c=>{CK.put(c,'ciel',[XA,-70,XB,420],c=>{cielAube(c,330,null,90);lune(c,[170,96,34],{t:['#f4e6e2','#d6c2d2','#a99cc4'],m:['rgba(150,128,176,.32)','rgba(136,116,168,.34)'],b:['rgba(255,250,250,.14)','rgba(120,108,164,.12)'],r:'rgba(255,252,250,.85)'});banc(c,360,150,380,48,12,'#665f94','#cf9ea4','rgba(66,60,108,.5)',Lo);banc(c,980,120,340,50,22,'#857aa4','#f8c0a8','rgba(84,76,122,.45)',Lo);banc(c,60,236,300,44,31,'#a287aa','#ffcfb4','rgba(110,90,136,.45)',Lo)});CK.scint(c,t,12,8,120)});
    CK.plan(c,z,x,y,.8,c=>CK.put(c,'loin',[XA,60,XB,470],c=>{[[-120,222,300,3],[40,190,300,7],[190,236,240,11],[330,206,300,13],[860,204,320,5],[980,238,240,15],[1100,188,320,23]].forEach(([a,b,w,s])=>pic(c,a,b,w,420-b,s,Lo,AUBE.p1,.32));CK.voile(c,230,330,'255,206,178',.7);
        mont2(c,Lo);CK.voile(c,262,360,'238,184,180',.75);
        for(const [yy,k,q] of [[304,5,AUBE.mer[0]],[330,17,AUBE.mer[1]],[356,29,AUBE.mer[1]]]){const r=rnd(k);for(let a=XA-40;a<XB+80;a+=96*(.7+r()*.6))cumulus(c,a,yy+(r()-.5)*6,200+r()*80,38*(.8+r()*.6),k+(a|0)+300,q[0],q[1],q[2],Lo);rect(c,XA,yy-1,XW,160,q[0])}}));
    CK.plan(c,z,x,y,1,c=>{CK.put(c,'val',[XA,300,XB,640],c=>{const a=[],M=(L,o)=>L.forEach(([mx,my,s,k,g])=>a.push(CK.maison(c,mx,my,s,k,{dir:1,pan:g,neige:1,cols:['#5b5488','#363160','#8c7ba4','#1c183c']}))),nu=(yy,k,q,h)=>{const r=rnd(k);for(let b=XA-40;b<XB+80;b+=100*(.7+r()*.6))cumulus(c,b,yy+(r()-.5)*8,210,h*(.7+r()*.7),k+(b|0)+300,q[0],q[1],q[2],Lo)};
        const W1=['#eedbe0','#a9a2cc','#8580b4','rgba(255,240,236,.12)','rgba(60,52,104,.12)'],W2=['#d9cbdd','#8a85b8','#625d96','rgba(255,236,232,.1)','rgba(40,34,80,.14)'];
        CK.crete(c,CK.onde(121,XA,XB,364,17,110),W1,121,1,640,'rgba(255,248,240,.85)');CK.foret(c,XA,130,368,34,13,7,1,'#4a4478','rgba(240,206,208,.8)');CK.foret(c,350,600,372,30,15,9,1,'#4a4478','rgba(240,206,208,.8)');CK.foret(c,860,XB,366,36,13,11,1,'#4a4478','rgba(240,206,208,.8)');
        M([[176,392,.8,3,1],[214,384,.74,5,-1],[252,396,.86,8,1],[290,388,.76,11,1],[664,388,.72,14,1],[702,380,.7,16,-1],[738,392,.8,19,1]]);nu(424,3,['#a795c0','#efc6c4','rgba(112,100,150,.5)'],34);
        CK.crete(c,CK.onde(127,XA,XB,452,15,130),W2,127,1,640,'rgba(255,240,232,.8)');CK.foret(c,XA,300,460,50,18,17,1,'#302a5c','rgba(214,186,206,.75)');CK.foret(c,650,XB,460,54,19,27,1,'#302a5c','rgba(226,192,204,.75)');
        M([[352,480,1.3,21,1],[404,468,1.15,23,-1],[446,490,1.42,26,1],[508,476,1.2,29,1],[566,492,1.36,33,-1],[610,474,1.1,37,1]]);
        /* chemin de neige tassée entre les maisons */ V2=a});
      if(V2)CK.vieVillage(c,V2,t,['#9a8db8','#c3adc6'])});
    CK.plan(c,z,x,y,1.7,c=>CK.put(c,'pre',[XA,370,XB,660],c=>{CK.crete(c,[[XA,494],[-60,500],[90,516],[260,534],[480,542],[700,534],[850,514],[980,500],[XB,492]],['#a39cca','#5c568e','#38325f','rgba(255,236,232,.08)','rgba(24,18,60,.16)'],83,1,660,'rgba(255,232,226,.8)');CK.foret(c,XA,170,514,88,26,17,1,'#1d183f','rgba(190,168,204,.75)');CK.foret(c,850,XB,508,96,27,29,1,'#1d183f','rgba(206,176,204,.75)')}));
    if(!reduce)BRAISES.dessine(c,p,t,z,x,y,V2);neige(c,t,.6);vign(c,.4)}
  /* ------------------------------------------------ 3 : de sommet en sommet ------------------------------------------------ */
  const SP=[[300,250,13],[720,196,17],[1150,262,11],[1580,180,19],[2010,236,14]],AT=[.05,.13,.30,.46,.62],L3=[790,100,48];
  const NU3={p1:{sh:'#4f4680',mid:'rgba(70,60,112,.65)',lit:'#8a74a8',ns:'#6f68a6',nl:'#d6c2e4',nm:'rgba(118,110,170,.7)',rim:'rgba(244,232,255,.75)'},p2:{sh:'#352e62',mid:'rgba(48,42,88,.75)',lit:'#6d5e96',ns:'#5a5694',nl:'#c2b6e2',nm:'rgba(100,96,156,.75)',rim:'rgba(240,230,255,.75)'},p3:{sh:'#221c46',mid:'rgba(34,28,66,.8)',lit:'#54487e',ns:'#474384',nl:'#b2abde',nm:'rgba(84,80,140,.8)',rim:'rgba(236,228,255,.8)'}};
  /* un sommet et sa tour, cuits ensemble ; la tour est une silhouette (forme commune LB.da.fleche), son arête prend la lune, sa baie est grise tant qu'elle n'a pas répondu */
  const pied=(top,w)=>top+w*11,sc3=(top,w)=>(w*12.4)/186;
  function sommet(i){const [x,top,w]=SP[i],Y=pied(top,w),q=w*24;return CK.cal('s'+i,[x-q*.62,top-w*2,x+q*.62,620],c=>{const k=w/12.5,Lu=[x+400,top-60];roc(c,x,Y,k,R3,i+1);[[-94,40,140,180],[98,52,150,190]].forEach(([u,v,l,h],j)=>{if(i%3!==(j?1:2))pic(c,x+u*k,Y+v*k,l*k,h*k,60+i*2+j,Lu,NU3.p3,.6)});
      fleche(c,x,Y+w*.12,top-w*1.4,'#130f2c','#74778a');const s=sc3(top,w);c.save();c.translate(x,Y-8*s);c.scale(s,s);const l='rgba(226,216,255,.75)';poly(c,[[1,-177],[20,-129],[17.4,-129]],l);rect(c,13.6,-126,1.6,112,l);poly(c,[[14,-14],[22,2],[20,2]],l);c.restore()})}
  const BAIE=new Path2D('M-9 -95V-112Q-9 -122 0 -122Q9 -122 9 -112V-95Z');
  const nuee=(n,q,sd,L)=>CK.spr(n,520,150,c=>{cumulus(c,260,104,420,80,sd,q[0],q[1],q[2],L);cumulus(c,150,118,240,50,sd+3,q[0],q[1],q[2],L);cumulus(c,390,120,220,46,sd+7,q[0],q[1],q[2],L);c.globalCompositeOperation='destination-out';c.fillStyle=lg(c,0,96,0,124,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);c.fillRect(0,96,520,54)},LB.dpr*.8);
  function rang(c,e,y,pas,off,s,a){c.globalAlpha=a||1;const o=((off%pas)+pas)%pas;for(let x=XA-520*s+o-pas;x<XB+pas;x+=pas)c.drawImage(e.e||e,x,y,520*s,150*s);c.globalAlpha=1}
  function oFleches(c,p,t,lt,d,cloche){CK.scene('o3');const trem=ez((p-.68)/.08),sec=reduce?0:trem*(p<.97?3.5:0),sc=ez(p/.72)*1530;
    c.save();c.translate(Math.sin(t*61)*sec,Math.cos(t*53)*sec);
    CK.put(c,'ciel',[XA,-20,XB,560],c=>{c.fillStyle=lg(c,0,0,0,440,[[0,'#0d1438'],[.4,'#2c2d63'],[.7,'#5d4a82'],[.9,'#a8788f'],[1,'#d3a093']]);c.fillRect(XA,-20,XW,600);CK.brosse(c,-10,420,'rgba(110,124,220,.06)','rgba(236,170,186,.08)');CK.etoiles(c,190,12,260,'240,240,255')});CK.scint(c,t,26,12,190);
    c.save();c.translate(-sc*.05,0);CK.put(c,'lune',[640,20,1260,190],c=>{colGlow(c,L3[0],L3[1],L3[2]*2,'206,170,214',.2);lune(c,L3,{t:['#f4e8f4','#d2bcdc','#a08fbc'],m:['rgba(142,122,176,.34)','rgba(128,108,166,.38)'],b:['rgba(255,250,255,.14)','rgba(120,100,160,.13)'],r:'rgba(255,250,255,.9)'});banc(c,1010,150,300,48,22,'#544c86','#a58ab8','rgba(50,44,92,.5)',L3)});c.restore();
    c.save();c.translate(-sc*.2,0);CK.put(c,'loin',[XA,180,XB+320,470],c=>{for(let x=XA-40,i=0;x<XB+400;x+=96+(i*37)%60,i++)pic(c,x,236+(i*53)%64,280+(i*71)%200,250,3+i*4,[x+300,100],NU3.p1,.34);c.fillStyle='rgba(120,94,150,.34)';c.globalCompositeOperation='source-atop';c.fillRect(XA,180,XW+360,300);c.globalCompositeOperation='source-over';c.fillStyle=lg(c,0,262,0,392,[[0,'rgba(214,160,186,0)'],[1,'rgba(214,160,186,.85)']]);c.fillRect(XA,260,XW+360,220)},.8);c.restore();
    rang(c,nuee('n1',['#8a72a4','#e6bfcc','rgba(92,74,128,.5)'],5,[420,-60]),312,300,-sc*.3+t*5,1);
    c.save();c.translate(-sc*.45,0);CK.put(c,'mil',[XA,290,XB+700,520],c=>{for(let x=XA-20,i=0;x<XB+760;x+=150+(i*61)%110,i++)pic(c,x,326+(i*43)%50,320+(i*47)%160,220,103+i*4,[x+300,100],NU3.p2,.5);c.fillStyle=lg(c,0,380,0,480,[[0,'rgba(140,110,168,0)'],[1,'rgba(140,110,168,.85)']]);c.fillRect(XA,378,XW+740,150)},.8);c.restore();
    rang(c,nuee('n2',['#6a5c94','#c9a6c8','rgba(66,56,108,.5)'],11,[420,-60]),378,330,-sc*.62-t*6,1.1);
    c.save();c.translate(-sc,0);SP.forEach(([x,top,w],i)=>{if(x-sc<XA-260||x-sc>XB+260)return;KT.pose(c,sommet(i));const Y=pied(top,w),s=sc3(top,w),a=ez((p-AT[i])/.05),by=Y-8*s;
      /* la baie s'allume : c'est le seul endroit de la tour qui change */
      if(a>0){c.save();c.translate(x,by);c.scale(s,s);c.globalAlpha=a;const v=.5+.5*Math.sin(t*3+i*2);
          c.fillStyle='#f4ab4e';c.fill(BAIE);c.save();c.clip(BAIE);c.fillStyle='#ffd88c';c.beginPath();c.ellipse(0,-104,8,15+v,0,0,TAU);c.fill();c.fillStyle='#fff4d2';c.beginPath();c.ellipse(0,-104,4.6,9,0,0,TAU);c.fill();c.translate(0,-113);c.rotate(cloche(i));c.translate(0,113);poly(c,[[-5.4,-99],[-4,-106],[-1.4,-112],[1.4,-112],[4,-106],[5.4,-99]],'#7a3a2c');c.restore();
          c.globalAlpha=a*(.5+.12*v);poly(c,[[-9,-94.4],[9,-94.4],[13,-91.6],[-13,-91.6]],'#ffbe68');c.globalAlpha=a;c.restore();
          c.fillStyle='rgba(255,206,130,'+.16*a+')';c.beginPath();c.ellipse(x,by-108*s,30*s,26*s,0,0,TAU);c.fill();c.fillStyle='rgba(255,214,140,'+.2*a+')';c.beginPath();c.ellipse(x,by-108*s,17*s,17*s,0,0,TAU);c.fill()}
      /* le son part de la cloche : deux ondes au pinceau ; les oiseaux du toit s'envolent */
      const v=(p-AT[i])*d/1.8;if(v>0&&v<1){for(let k=0;k<2;k++){const q=v-k*.2;if(q>0)LB.fx.onde(c,x,by-108*s,24*s+96*q,24*s+96*q,q,6-k*2,OND_F,k*1.7+i)}}
      const o=(p-AT[i])*d-.1;if(!reduce&&o>0&&o<4)for(let k=0;k<6;k++){const dx=(k%2?1:-1)*(10+k*5)*o*(1+k*.1),y0=by-150*s-(26+k*9)*o+4*o*o,fl=Math.sin(t*15+k*1.7),q=4+k*.4;c.strokeStyle='#17122f';c.lineWidth=1.8;c.globalAlpha=Math.min(1,(4-o));c.beginPath();c.moveTo(x+dx-q,y0-q*.7*fl);c.quadraticCurveTo(x+dx-q*.3,y0-1,x+dx,y0);c.quadraticCurveTo(x+dx+q*.3,y0-1,x+dx+q,y0-q*.7*fl);c.stroke();c.globalAlpha=1}
      /* la pierre tremble : fentes de braise dans le roc, pierres et neige qui dévalent */
      if(trem>0){const r=rnd(200+i);c.save();c.lineJoin='round';for(let k=0;k<5;k++){let a_=[x+(k-2)*w*1.15+(r()-.5)*w*.6,Y+w*1.8+Math.abs(k-2)*w*1.3+r()*w],P0=[a_];for(let j=0;j<5;j++){a_=[a_[0]+(j%2?1:-1)*(.3+r()*.6)*w+(k-2)*w*.3,a_[1]+w*(.5+r()*.8)];P0.push(a_)}const br=trem*(.55+.45*Math.sin(t*6+k*1.4+i));for(const [q,col] of [[4,'#160c26'],[2,'#d4501f'],[.8,'#ffc674']]){c.globalAlpha=q>4?trem*.8:br;ligne(c,P0,col,q)}}c.restore();
        if(!reduce)for(let k=0;k<20;k++){const u=(t*(.5+r()*.6)+r())%1,sd=r()<.5?-1:1,q=(2+r()*w*.36)*(1-u*.4),X=x+sd*(w*2+r()*w*2+u*w*5),Y_=Y+r()*w*3+u*u*170;if(k%3){c.save();c.translate(X,Y_);c.rotate(t*3*sd+k);poly(c,[[-q,q*.5],[-q*.6,-q*.7],[q*.6,-q*.8],[q,q*.3]],'#2b2450');poly(c,[[-q*.6,-q*.7],[q*.6,-q*.8],[q,q*.3],[0,-q*.1]],'#9a8cc0');c.restore()}else{c.fillStyle='#dcd6f4';c.globalAlpha=trem*(1-u);c.beginPath();c.ellipse(X,Y_,q*1.6,q,0,0,TAU);c.fill();c.globalAlpha=1}}}});c.restore();
    rang(c,nuee('n3',['#4a4078','#9682b6','rgba(44,36,80,.55)'],17,[420,-60]),420,360,-sc*1.15+t*9,1.3);
    c.fillStyle=lg(c,0,470,0,560,[[0,'rgba(38,30,70,0)'],[.5,'#2f2756'],[1,'#1a1438']]);c.fillRect(XA,470,XW,100);rang(c,nuee('n4',['#2f2756','#6c5c94','rgba(24,18,54,.6)'],23,[420,-60]),452,420,-sc*1.5+t*13,1.5);
    c.restore();vign(c,.45)}
  /* ------------------------------------------------ 4 : le Phare reste muet ------------------------------------------------ */
  const HZ=318,L4=[196,92,30],T_='rgba(120,255,225,';
  function mer4(c,t,L,tons,cl_){ /* houle : rangées de vagues mates, plus hautes et plus lentes devant ; crêtes accrochées sous la lune */
    const n=tons.length;for(let i=0;i<n;i++){const k=i/(n-1),y=HZ+4+Math.pow(k,1.7)*200,am=.6+k*7,pas=26+k*44,v=t*(.35+k*.25)*(i%2?1:-1)*24*(.4+k);c.fillStyle=tons[i];c.beginPath();c.moveTo(XA-60,HZ+260);const o=((v%pas)+pas)%pas;for(let x=XA-60+o-pas;x<XB+60;x+=pas){const q=Math.sin(x*.013-v*.013+i*1.9)*am*.5;c.lineTo(x,y+q);c.quadraticCurveTo(x+pas*.55,y+q-am*1.5,x+pas*.8,y+q-am*.9);c.lineTo(x+pas,y+q)}c.lineTo(XB+60,HZ+260);c.closePath();c.fill();
      if(L){const w=16+k*120;c.fillStyle=cl_;for(let j=0;j<5;j++){const x=L[0]+(j-2)*w*.42+Math.sin(t*1.3+j*2+i)*w*.12,l=(8+k*46)*(.5+.5*Math.sin(t*1.1+j*1.7+i*2.3));if(l<2)continue;c.globalAlpha=.8-.35*Math.abs(j-2)/2;c.beginPath();c.ellipse(x,y+am*.4+2,l,.7+k*1.7,0,0,TAU);c.fill()}c.globalAlpha=1}}}
  function phare4(c,lamp,t){ /* dessin validé (fût, galerie, lanterne, coiffe), même contour ; côté lune éclairé, sommet rempli, vitre grisâtre quand il s'éteint */
    const N='#0d1328';poly(c,[[-15,6],[-8,-86],[8,-86],[15,6]],N);poly(c,[[-15,6],[-8,-86],[-5,-86],[-9.5,6]],'#5f759a');poly(c,[[-9.5,6],[-5,-86],[-1,-86],[-2,6]],'#26345a');for(let y=-74,i=0;y<0;y+=13,i++){const w=8+(y+86)*.076;rect(c,-w,y,w*2,1,'rgba(6,8,24,.6)')}
    rect(c,-12,-95,24,9,'#141c38');rect(c,-12,-95,8,9,'#6f86ab');rect(c,-12,-95,24,1.4,'#b9cbe6');rect(c,-8,-112,16,17,'#0d1328');rect(c,-5.6,-110,11.2,13,lamp>.02?'#1f8f86':'#5c6074');if(lamp>.02){c.globalAlpha=lamp;rect(c,-5.6,-110,11.2,13,'#3fd8c4');rect(c,-3,-109,6,11,'#d8fff4');c.globalAlpha=1}else rect(c,-5.6,-110,4,13,'#777c92');rect(c,-.6,-110,1.2,13,N);
    poly(c,[[-12,-112],[0,-128],[12,-112]],N);poly(c,[[-12,-112],[0,-128],[-4,-112]],'#6f86ab');rect(c,-.6,-134,1.2,7,N)}
  function oPhare(c,p,t,ombre,veil){CK.scene('o4');const u=ez(p/.9),z=1+.55*u,fx=lp(480,600,u),fy=lp(270,300,u);
    CK.plan(c,z,fx,fy,.7,c=>{CK.put(c,'ciel',[XA,-100,XB,HZ+40],c=>{c.fillStyle=lg(c,0,-60,0,HZ+10,[[0,'#080f2b'],[.45,'#1c2a56'],[.78,'#42567f'],[1,'#8a9ab2']]);c.fillRect(XA,-100,XW,HZ+160);CK.brosse(c,-40,HZ,'rgba(96,130,220,.06)','rgba(170,196,226,.08)');CK.etoiles(c,190,14,230,'230,240,255');colGlow(c,L4[0],L4[1],L4[2]*2.2,'170,200,230',.2);lune(c,L4,{t:['#eef4fb','#c4d2e6','#8fa2c4'],m:['rgba(124,146,184,.34)','rgba(110,132,172,.38)'],b:['rgba(255,255,255,.14)','rgba(100,122,164,.13)'],r:'rgba(255,255,255,.9)'});
        banc(c,430,176,420,54,12,'#2c3d68','#6f8ab2','rgba(24,36,70,.5)',L4);banc(c,900,120,360,50,22,'#243360','#5a739e','rgba(20,30,62,.5)',L4);banc(c,70,250,320,46,31,'#4d6189','#a5b9d2','rgba(48,62,98,.45)',L4);banc(c,820,292,460,44,37,'#5a6e94','#a9bbd0','rgba(56,72,108,.45)',L4)});CK.scint(c,t,18,14,150)});
    c.save();cam(c,z,fx,fy);rect(c,XA,HZ-1,XW,8,'#6d82a4');mer4(c,t,L4,['#5a7098','#445a86','#324974','#253a64','#1a2c54','#122044','#0c1734'],'rgba(214,230,250,.75)');ombre(c);
    const lamp=(1-ez((p-.4)/.42))*(Math.sin(t*5.2)>-.6?1:.35);
    /* l'écueil : roche, écume */
    c.save();c.translate(646,HZ+8);c.scale(1.15,1.15);c.rotate(.12);phare4(c,lamp,t);c.restore();
    poly(c,[[584,HZ+16],[600,HZ+4],[616,HZ-3],[632,HZ+5],[650,HZ+2],[668,HZ-1],[684,HZ+6],[700,HZ+8],[714,HZ+16]],'#0d1328');poly(c,[[584,HZ+16],[600,HZ+4],[616,HZ-3],[620,HZ+5],[606,HZ+14]],'#566c92');poly(c,[[632,HZ+5],[650,HZ+2],[646,HZ+12],[634,HZ+14]],'#3a4c76');
    for(let i=0;i<7;i++){const x=586+i*20,q=.5+.5*Math.sin(t*1.6+i*1.9);c.fillStyle='rgba(222,234,250,'+(.45+.4*q)+')';c.beginPath();c.ellipse(x,HZ+16+q*1.2,8+5*q,1.3+q,0,0,TAU);c.fill()}
    if(lamp>.02)for(let i=0;i<12;i++){const w=(12-i*.55)*(.7+.3*Math.sin(t*3+i));rect(c,634+Math.sin(t*2.2+i)*4-w/2,HZ+22+i*8,w,1.8,T_+.55*lamp*(1-i/12)+')')}
    /* bruine au ras de l'eau */
    {const q=CK.S().br||(CK.S().br=DK.puff('176,200,226'));for(let i=0;i<5;i++){const w=420+i*50,S=XW+w,x=XA-w/2+((i*.23*S-t*(6+i*2))%S+S)%S;c.globalAlpha=.3;c.drawImage(q,x-w/2,HZ-8+i*3,w,30)}c.globalAlpha=1}
    c.restore();
    /* premier plan : le chemin de ronde du Clocher, sous la neige ; le Veilleur, de dos */
    c.save();if(CK.legende())c.translate(0,-72);
    CK.put(c,'ronde',[XA,424,XB,616],c=>{const S0={cols:['#4b5a8c','#27315c'],cl:'214,228,252',fo:'8,10,36'};for(let x=14-110*2;x<XB;x+=110){const s=x+29<480?1:-1;mur(c,x,446,58,40,{...S0,seed:60+x+400,h:12,w:[14,26]});poly(c,s>0?[[x+58,446],[x+66,449],[x+66,486],[x+58,486]]:[[x,446],[x-8,449],[x-8,486],[x,486]],s>0?'#1b2348':'#8496c0');coussin(c,s>0?x-3:x-11,s>0?x+69:x+61,448,9,300+x+400,{cl:'#e4ecfc',om:'#7d8cbc'})}
      mur(c,XA,474,XW,12,{...S0,seed:44,h:12,w:[26,50]});c.fillStyle=lg(c,0,484,0,540,[[0,'#6878a8'],[.4,'#46548a'],[1,'#232c58']]);c.fillRect(XA,484,XW,136);
      const r=rnd(83),g=[484,493,507,526,548,574,616],f=(x,y)=>480+(x-480)*(y-400)/148;for(let j=0;j<6;j++){const pas=88+j*8;for(let x=-600-((j*37)%pas);x<1560;x+=pas){const a=f(x,g[j]),b=f(x+pas,g[j]),d=f(x+pas,g[j+1]),e=f(x,g[j+1]),v=r();poly(c,[[a+1,g[j]+1],[b-1,g[j]+1],[d-1.5,g[j+1]-1],[e+1.5,g[j+1]-1]],v<.5?'rgba(210,224,250,'+(.06+.2*v)+')':'rgba(10,12,44,'+(.1+.18*(v-.5))+')');ligne(c,[[a,g[j]],[e,g[j+1]]],'rgba(12,14,44,.6)',1.2+j*.2);ligne(c,[[a+2,g[j]+1],[b-2,g[j]+1]],'rgba(232,240,255,.3)',1)}}
      [[-60,500,150,7],[96,522,170,9],[420,500,120,6],[640,524,190,10],[860,498,150,7],[1060,518,170,9]].forEach(([x,y,w,h],i)=>plaque(c,x,y,w,h,500+i,'#dfe8fb','rgba(80,94,150,.75)','rgba(255,255,255,.55)'));
      c.fillStyle='rgba(8,10,40,.4)';c.beginPath();c.ellipse(262,500,58,6,.03,0,TAU);c.fill();
      c.fillStyle='rgba(255,190,110,.3)';c.beginPath();c.ellipse(286,500,96,11,0,0,TAU);c.fill();c.fillStyle='rgba(255,204,128,.32)';c.beginPath();c.ellipse(290,499,52,6,0,0,TAU);c.fill()});
    veil(c,238,498,{id:74,dos:true,scale:1.15});c.restore();
    neige(c,t,.7);vign(c,.45)}
  /* ------------------------------------------------ 5 : à l'aube, vers la côte ------------------------------------------------ */
  const HA=282;
  function oAube(c,p,t,s,veil){CK.scene('o5');const z=1.1-.1*ez(p),SO=[730,HA+30-62*ez(p),46];
    CK.plan(c,z,480,290,.5,c=>{CK.put(c,'ciel',[XA,-80,XB,HA+30],c=>{cielAube(c,HA,null,30);const Ls=[730,300];colGlow(c,730,HA,360,'255,214,150',.5);banc(c,240,150,460,54,12,'#6f689c','#e4a8a4','rgba(74,68,114,.45)',Ls);banc(c,960,110,380,48,22,'#7d739f','#f6b8a0','rgba(84,76,120,.45)',Ls);banc(c,520,222,420,40,31,'#c08f9e','#ffdcb0','rgba(140,100,130,.4)',Ls);banc(c,60,246,340,36,37,'#b98ca2','#ffcfae','rgba(130,96,134,.4)',Ls);banc(c,1000,232,300,36,41,'#d09c9c','#ffe6b8','rgba(150,106,130,.35)',Ls)});
      c.save();c.beginPath();c.rect(XA,-80,XW,HA+81);c.clip();c.fillStyle='rgba(255,226,170,.28)';c.beginPath();c.arc(SO[0],SO[1],82,0,TAU);c.fill();c.fillStyle='rgba(255,232,184,.4)';c.beginPath();c.arc(SO[0],SO[1],62,0,TAU);c.fill();c.fillStyle=lg(c,0,SO[1]-46,0,SO[1]+46,[[0,'#fffbe8'],[.6,'#ffe9b4'],[1,'#ffc986']]);c.beginPath();c.arc(SO[0],SO[1],46,0,TAU);c.fill();c.restore();if(!reduce)oiseaux(c,DK.T.p3.birds,t,'rgba(60,46,92,.85)')});
    c.save();cam(c,z,480,290);
    /* mer d'aube : lames mates, chemin d'or sous le soleil */
    rect(c,XA,HA,XW,300,lg(c,0,HA,0,460,[[0,'#eab4a4'],[.2,'#a98ba8'],[.55,'#5f6496'],[1,'#343d70']]));
    for(let i=0;i<9;i++){const k=i/8,y=HA+5+k*k*130;c.fillStyle='rgba('+(i%2?'74,78,130':'255,214,190')+','+(.10+.08*k)+')';for(let j=0;j<9;j++){const S=XW+260,x=XA-130+(((j*.117+i*.31)*S+t*(3+k*9)*(i%2?1:-1))%S+S)%S,l=30+k*70;poly(c,[[x-l,y],[x-l*.2,y-1.2-k*2.4],[x+l,y],[x+l*.1,y+1.2+k*2.6]],c.fillStyle)}}
    for(let i=0;i<24;i++){const k=i/23,y=HA+2+k*k*120,w=(20+k*74)*(.6+.4*Math.sin(t*1.7+i*2.4));c.globalAlpha=(1-k*.75)*.9;rect(c,730+Math.sin(t*.9+i*1.3)*(3+k*14)-w/2,y,w,1.2+k*1.8,i%3?'#ffe6b0':'#fff8e0')}c.globalAlpha=1;
    CK.put(c,'cote',[XA,230,XB,660],c=>{
      /* le phare au large : silhouette sombre, rien ne l'annonce */
      c.save();c.translate(846,HA+3);c.rotate(.12);poly(c,[[-5,0],[-3,-30],[3,-30],[5,0]],'#3a3050');rect(c,-4,-36,8,6,'#3a3050');poly(c,[[-5,-36],[0,-43],[5,-36]],'#3a3050');rect(c,-5,-1,1.4,1,'#ffd9b0');c.restore();poly(c,[[826,HA+4],[838,HA],[852,HA+1],[868,HA+4]],'#3a3050');
      /* caps successifs, falaises tournées vers le soleil */
      const RO=(x,y,k)=>{poly(c,[[x-17*k,y+5*k],[x-11*k,y-13*k],[x-3*k,y-21*k],[x+5*k,y-17*k],[x+12*k,y-5*k],[x+19*k,y+5*k]],'#54467a');poly(c,[[x-3*k,y-21*k],[x+5*k,y-17*k],[x+12*k,y-5*k],[x+19*k,y+5*k],[x+3*k,y+5*k],[x+1*k,y-8*k]],'#e2a294');poly(c,[[x-11*k,y-13*k],[x-3*k,y-21*k],[x+5*k,y-17*k],[x-2*k,y-12*k]],'#ffe2ce')};
      CK.crete(c,[[XA,254],[-90,246],[40,250],[130,258],[215,268],[285,284],[312,293]],['#f2c9b8','#b592ae','#8f7aa4','rgba(255,240,226,.12)','rgba(80,60,120,.12)'],31,1,294,'rgba(255,246,234,.9)');CK.foret(c,-120,190,258,17,11,33,1,'#6f5f8c','rgba(255,220,200,.7)');for(let i=0;i<7;i++)RO(210+i*17,291,.3+(i%3)*.12);
      c.fillStyle=lg(c,0,262,0,300,[[0,'rgba(248,196,176,0)'],[1,'rgba(248,196,176,.55)']]);c.globalCompositeOperation='source-atop';c.fillRect(XA,262,510,33);c.globalCompositeOperation='source-over';
      CK.crete(c,[[XA,300],[-70,290],[60,290],[170,304],[280,322],[380,338],[470,362],[540,388],[590,420],[628,452],[650,472]],['#f0b9a6','#94779f','#5f5189','rgba(255,232,214,.13)','rgba(48,36,88,.15)'],57,1,474,'rgba(255,240,224,.95)');
      CK.foret(c,XA,90,300,38,14,71,1,'#40365f','rgba(255,206,186,.8)');CK.foret(c,170,420,x=>312+(x-170)*.18,25,17,73,1,'#4b3f6c','rgba(255,206,186,.8)');[[606,440,.62],[624,452,.9],[652,462,.7],[676,462,.42]].forEach(q=>RO(...q));
      for(const [x,y,w] of [[640,464,70],[684,466,40]]){c.fillStyle='rgba(255,240,228,.7)';c.beginPath();c.ellipse(x,y,w*.6,2.4,0,0,TAU);c.fill()}
      /* le pré : la neige s'y retire, l'herbe prend l'or rasant */
      const G=new Path2D('M-190 344L-100 350Q110 350 240 398Q420 450 640 460Q820 476 1150 536V660H-190Z');c.fillStyle=lg(c,0,350,0,560,[[0,'#6c5a84'],[.5,'#453a68'],[1,'#241d48']]);c.fill(G);c.save();c.clip(G);B(c,G,[XA,346,XW,240],300,'rgba(255,200,166,.12)',44,.22,34,3.4);B(c,G,[XA,346,XW,240],280,'rgba(22,14,54,.18)',45,.2,44,5);
      c.strokeStyle='#9c7f98';c.lineWidth=12;c.stroke(G);c.strokeStyle='#ffd2b4';c.lineWidth=3.4;c.stroke(G);
      [[-90,384,150,7],[60,496,170,9],[-120,470,150,10],[330,480,110,6]].forEach(([x,y,w,h],i)=>plaque(c,x,y,w,h,540+i,'#cdbfdc','rgba(108,96,152,.8)','rgba(255,244,234,.7)'));
      /* sentier : ruban de terre qui s'élargit vers nous, ornières, bord éclairé */
      {const b=(a,q,cc,d,u)=>{const v=1-u;return v*v*v*a+3*v*v*u*q+3*v*u*u*cc+u*u*u*d},X=u=>u<.8?b(-20,180,250,420,u/.8):b(420,560,700,900,(u-.8)/.2),Y=u=>u<.8?b(366,392,430,446,u/.8):b(446,458,490,650,(u-.8)/.2),W_=u=>4+13*u*u+(u>.8?(u-.8)*190:0),A=[],Z=[];for(let i=0;i<=40;i++){const u=i/40,w=W_(u);A.push([X(u)+w*.3,Y(u)-w*.62]);Z.push([X(u)-w*.3,Y(u)+w*.62])}
        poly(c,[...A,...Z.slice().reverse()],'#8d6f86');poly(c,[...A.map((q,i)=>[q[0]*.75+Z[i][0]*.25,q[1]*.75+Z[i][1]*.25]),...Z.map((q,i)=>[q[0]*.7+A[i][0]*.3,q[1]*.7+A[i][1]*.3]).reverse()],'#c2988f');ligne(c,A,'rgba(255,224,194,.85)',1.6);ligne(c,Z,'rgba(30,20,60,.55)',2.4);const r=rnd(5);for(let i=6;i<40;i++){const u=i/40,w=W_(u),q=(r()-.5)*w;c.fillStyle=i%2?'rgba(70,46,82,.4)':'rgba(255,232,206,.45)';c.beginPath();c.ellipse(X(u)+q,Y(u)+q*.6,1.6+w*.1,.8+w*.05,.2,0,TAU);c.fill()}}
      /* pierres levées, bornes du chemin */
      [[210,384,9],[372,428,12],[566,436,14]].forEach(([x,y,k])=>{poly(c,[[x-k*.5,y],[x-k*.42,y-k*1.7],[x+k*.1,y-k*2],[x+k*.5,y-k*1.5],[x+k*.56,y]],'#4b4070');poly(c,[[x+k*.1,y-k*2],[x+k*.5,y-k*1.5],[x+k*.56,y],[x+k*.16,y]],'#f0b8a2');coussin(c,x-k*.55,x+k*.6,y-k*1.75,k*.3,x,{cl:'#fff2ea',om:'#a594c0'});poly(c,[[x-k*.5,y],[x+k*.56,y],[x-k*2.2,y+k*.8],[x-k*3.6,y+k*.6]],'rgba(28,18,62,.35)')});
      c.restore();CK.foret(c,XA,-20,400,96,30,17,1,'#2c2450','rgba(255,196,170,.8)');CK.foret(c,-40,60,366,44,24,19,1,'#3a305c','rgba(255,206,180,.8)')});
    const b=(a,q,cc,d,u)=>{const v=1-u;return v*v*v*a+3*v*v*u*q+3*v*u*u*cc+u*u*u*d},x=b(20,180,250,420,.12+.86*s),y=b(372,392,430,446,.12+.86*s),k=.62+.34*s;
    poly(c,[[x-10*k,y+1],[x+14*k,y+1],[x-60*k,y+13*k],[x-128*k,y+17*k],[x-118*k,y+10*k],[x-60*k,y+6*k]],'rgba(28,18,62,.45)');
    veil(c,x,y,{scale:k,glow:.45});
    /* herbes hautes au premier plan, elles ploient au vent du large */
    for(let i=0;i<34;i++){const r=rnd(300+i),gx=XA+r()*XW,gy=486+r()*66+(gx>640?16:0),h=12+r()*16;for(let j=-2;j<=2;j++){const w=Math.sin(t*1.5+gx*.02+j)*4,ex=gx+j*6+w;c.strokeStyle=j>0?'#e2a690':'#2c2450';c.lineWidth=j>0?1.4:2.2;c.beginPath();c.moveTo(gx+j*2.4,gy+8);c.quadraticCurveTo(gx+j*3.6,gy-h*.4,ex,gy-h);c.stroke()}}
    c.restore();vign(c,.34)}
  /* ------------------------------------------------ 6 : à suivre ------------------------------------------------ */
  function oSuite(c,p,t,lt,pose,apres){CK.scene('o6');
    CK.put(c,'eau',[XA,0,XB,540],c=>{c.fillStyle=lg(c,0,0,0,540,[[0,'#0f5a66'],[.16,'#0a3f50'],[.5,'#06273a'],[1,'#041624']]);c.fillRect(XA,0,XW,540);B(c,null,[XA,0,XW,200],50,'rgba(120,240,225,.04)',5,.03,220,12);B(c,null,[XA,160,XW,380],60,'rgba(0,8,20,.16)',6,.02,240,16)},.7);
    /* rais de lumière qui tombent de la surface : aplats, trois largeurs, lents */
    for(let i=0;i<7;i++){const x=40+i*150+Math.sin(t*.35+i*1.7)*26,w=22+(i*17)%34,a=.05+.03*Math.sin(t*.6+i*2);poly(c,[[x,-10],[x+w,-10],[x-90+w*2.2,560],[x-190,560]],'rgba(130,240,226,'+a+')');poly(c,[[x+w*.3,-10],[x+w*.7,-10],[x-110+w*1.3,560],[x-150,560]],'rgba(170,255,240,'+a*.8+')')}
    CK.put(c,'ruines',[XA,250,XB,540],c=>{ /* la ville noyée, trois profondeurs */
      const arc=(x,y,s,a,b)=>{c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=a;const q=new Path2D('M-60 0V-120H60V0H34V-52Q30 -92 0 -94Q-30 -92 -34 -52V0Z');c.fill(q);c.save();c.clip(q);rect(c,-60,-120,8,120,b);rect(c,26,-90,8,90,b);rect(c,-60,-120,120,5,b);for(let k=-104;k<0;k+=16)rect(c,-60,k,120,1.2,'rgba(2,14,26,.5)');c.restore();poly(c,[[-68,-120],[-20,-128],[10,-122],[70,-130],[68,-116],[-68,-114]],b);c.restore()},col=(x,y,h,w,a,b,inc)=>{c.save();c.translate(x,y);c.rotate(inc||0);rect(c,-w/2,-h,w,h,a);rect(c,-w/2,-h,w*.26,h,b);poly(c,[[-w*.8,-h],[-w*.7,-h-w*.5],[w*.5,-h-w*.7],[w*.8,-h]],a);rect(c,-w*.8,-h-1,w*1.6,2,b);rect(c,-w*.8,-w*.4,w*1.6,w*.4,a);for(let k=w;k<h;k+=w*1.1)rect(c,-w/2,-k,w,1.2,'rgba(2,14,26,.45)');c.restore()};
      arc(110,470,.9,'#0b3a4a','#1a5f6c');arc(250,476,.7,'#0b3a4a','#1a5f6c');arc(760,474,.86,'#0b3a4a','#1a5f6c');col(880,480,110,17,'#0b3a4a','#1a5f6c',.06);col(-60,480,120,18,'#0b3a4a','#1a5f6c');col(1040,480,130,18,'#0b3a4a','#1a5f6c',-.05);c.fillStyle=lg(c,0,380,0,500,[[0,'rgba(10,70,84,0)'],[1,'rgba(10,70,84,.7)']]);c.fillRect(XA,380,XW,120);
      CK.crete(c,CK.onde(9,XA,XB,488,10,110),['#1c6470','#0b3a4a','#07293a','rgba(150,240,226,.07)','rgba(0,10,22,.2)'],9,-1,560,'rgba(120,220,210,.4)');col(196,502,96,24,'#082c3c','#1f7078',-.05);col(660,506,66,26,'#082c3c','#1f7078',.09);col(330,512,44,24,'#082c3c','#1f7078');poly(c,[[700,512],[704,494],[812,500],[816,520]],'#082c3c');poly(c,[[704,494],[812,500],[812,504],[704,499]],'#2a848a');
      CK.crete(c,CK.onde(19,XA,XB,516,8,130),['#0f4654','#062434','#041826','rgba(130,230,216,.05)','rgba(0,8,18,.2)'],19,-1,560,'rgba(110,210,200,.35)')});
    /* algues */
    for(let i=0;i<22;i++){const r=rnd(400+i),x=XA+r()*XW,y=520+r()*20,h=34+r()*60;if(x>390&&x<570)continue;for(let j=-1;j<=1;j++){const w=Math.sin(t*.8+x*.01+j)*10;c.strokeStyle=j?'#0a3b45':'#17626a';c.lineWidth=j?4:2.6;c.lineCap='round';c.beginPath();c.moveTo(x+j*5,y);c.bezierCurveTo(x+j*7-w*.4,y-h*.4,x+j*9+w,y-h*.6,x+j*8+w*1.4,y-h*(1-.2*Math.abs(j)));c.stroke()}}
    /* la cloche descend dans le silence, sa chaîne rompue la suit */
    const [yb,a]=pose;const e=CK.spr('clo',200,200,c=>{c.save();c.translate(100-BELL[0],46-BELL[1]);const o=R;R={time:0};CL.cloche(c,0,1,CL.spCloche(['#0b2b3a','#114452','#1a5f66','#2a8078','#4aa58e','#7cc9a6','#c4f2d0','#e8fff2']));R=o;c.restore();c.globalCompositeOperation='source-atop';c.fillStyle='rgba(8,64,80,.34)';c.fillRect(0,0,200,200)},LB.dpr);
    c.save();c.translate(480,yb-22);c.rotate(a);c.scale(.92,.92);c.drawImage(e.e||e,-100,-28,200,200);c.restore();
    {const pts=[[480,yb-34],[482+Math.sin(t*.9)*4,yb-54],[488+Math.sin(t*.9+.6)*8,yb-72],[486+Math.sin(t*.9+1.2)*12,yb-88]];fdChaine(c,pts,5,5.4,'#0d3c48','rgba(150,236,220,.7)')}
    /* bulles : anneau, reflet ; en chapelets depuis la cloche */
    const r=rnd(121);for(let i=0;i<40;i++){const pr=i<14,x0=pr?452+r()*56:XA+r()*XW,u=(r()+t*(.05+r()*.07))%1,y=pr?yb+60-u*430:560-u*580,s=(1+r()*3.6)*(.6+u*.5),x=x0+Math.sin(t*1.4+i)*8*(.4+u);c.globalAlpha=.75*Math.sin(u*Math.PI);c.strokeStyle='#8fe6d8';c.lineWidth=1.1;c.beginPath();c.arc(x,y,s,0,TAU);c.stroke();c.fillStyle='#e6fff8';c.beginPath();c.arc(x-s*.35,y-s*.35,s*.26,0,TAU);c.fill()}c.globalAlpha=1;
    apres();vign(c,.5);LB.nextCard(c,lt,{n:2,name:'Silent Bells',col:LB.CH_COL[2]})}
  /* ------------------------------------------------ les plans animés (planche docs/planches/c1-outro.html, décision docs/decisions/2026-12-23-c1-intro-outro.md) : mêmes textes, durées et instants ; la statue et le plan 2 ne changent pas ------------------------------------------------ */
const PLANS=(()=>{const PI=Math.PI,sin=Math.sin,cos=Math.cos,cl=u=>u<0?0:u>1?1:u,choc=(t,a,d)=>t>=a&&t<a+d?1-(t-a)/d:0,E_=(t,a,d)=>ez((t-a)/d);
 
 /* corbeau : posé (v = 0) ou en vol (battement w) ; m : sens */
 function corbeau(c,x,y,k,m,v,w,te){c.save();c.translate(x,y);c.scale(k*m,k);c.fillStyle='#120b22';
  if(v<.5){poly(c,[[-13,-5],[-24,1],[-22,4],[-9,-1]],'#120b22');c.beginPath();c.ellipse(-3,-7,11,6.4,-.42,0,TAU);c.fill();c.beginPath();c.ellipse(6+te*1.5,-14.5+te,4.8,4.4,0,0,TAU);c.fill();poly(c,[[9+te*1.5,-17+te],[17+te*2,-13+te*1.6],[9+te*1.5,-12+te]],'#2a2038');c.strokeStyle='#120b22';c.lineWidth=1.4;c.beginPath();c.moveTo(-3,-2);c.lineTo(-2,1);c.moveTo(1,-2);c.lineTo(2,1);c.stroke();c.strokeStyle='rgba(255,214,180,.55)';c.lineWidth=1.1;c.beginPath();c.moveTo(-12,-9);c.quadraticCurveTo(-2,-15,4,-17);c.stroke()}
  else{c.beginPath();c.ellipse(0,-6,12,4.6,-.12,0,TAU);c.fill();poly(c,[[-10,-6],[-22,-3],[-21,-9]],'#120b22');c.beginPath();c.ellipse(12,-8.5,4.4,3.8,0,0,TAU);c.fill();poly(c,[[15,-10],[22,-7.5],[15,-6.5]],'#2a2038');for(const [s,col] of [[-1,'#241a38'],[1,'#120b22']]){c.save();c.translate(1,-8);c.scale(1,-w*.9+(s<0?.12:0));c.fillStyle=col;c.beginPath();c.moveTo(7,0);c.quadraticCurveTo(4,16,-4,30);c.lineTo(-8,25);c.lineTo(-12,28);c.lineTo(-13,21);c.lineTo(-17,22);c.quadraticCurveTo(-12,8,-9,0);c.closePath();c.fill();c.restore()}}
  c.restore()}
 /* ---- 1 : le fanal brûle déjà, le Veilleur est resté à côté (fin de la phase III). La neige se pose, un corbeau aussi ; une bourrasque couche le feu, il tient, le Veilleur s'incline ---- */
 const M1={corb:3.5,pose:4.45,vent:5.75,envol:5.95,incline:7.2,releve:8.5},FXF=150,FYF=SOMMET.SOL-90;
 const raf=lt=>E_(lt,M1.vent,.3)*(1-E_(lt,M1.vent+.75,.7));
 const G1=piste([[0,{hx:28,hy:-92,sa:-1.48,le:.02,te:-.06,gl:.8,ca:.2,ve:1.2}],[M1.vent,{hx:28,hy:-92,sa:-1.48,le:.02,te:-.06,ca:.2,ve:1.2}],[M1.vent+.32,{hx:31,hy:-90,sa:-1.42,le:.09,te:.1,gl:.6,ca:.75,ve:1.25}],[M1.vent+.8,{hx:31,hy:-90,sa:-1.42,le:.08,te:.08,ca:.7,ve:1.25}],[M1.incline-.1,{hx:28,hy:-92,sa:-1.48,le:.02,te:-.06,gl:.8,ca:.25,ve:1.2}],[M1.incline+.55,{hx:31,hy:-83,sa:-1.45,le:.12,te:.24,gl:.7}],[M1.releve,{hx:31,hy:-83,sa:-1.45,le:.12,te:.24}],[9.3,{hx:28,hy:-92,sa:-1.48,le:.02,te:-.04,gl:.85}]]);
 function pierre(c,p,t,lt){CK.scene('o1');const S=statue(),h=S.rig.fa.W,HX=SX+h[0]*SS,HY=SY+h[1]*SS,u=ez((lt-1.7)/4.5),z=lp(3.3,1.04,u)-.04*ez((lt-6.4)/3),rf=reduce?0:raf(lt),pic_=1-.45*rf+.3*Math.max(0,sin(cl((lt-M1.vent-1.05)/.8)*PI));AUBE1.main=[HX,HY];
  c.save();cam(c,z,lp(HX+14,464,u),lp(HY-6,CK.legende()?329:292,u));
  /* la bourrasque couche les flammes vers la statue et emporte les braises */
  AUBE1.feu={vent:rf,h:pic_};SOMMET.draw(c,t,z,reduce?0:BEL3.sway(t),AUBE1);
  colGlow(c,FXF+30*rf,FYF-24,150*pic_,'255,170,84',.3);
  drawStatue(c,SX,SY,SS);
  /* la chaleur du feu vient border la pierre */
  anneau(c,HX-4,HY+4,.9);
  coussin(c,SX-214,SX-150,SY-3,9,91,{cl:'#fbeef0',om:'#a593bd'});coussin(c,SX+96,SX+176,SY-1,10,97,{cl:'#fbeef0',om:'#a593bd'});coussin(c,SX-34,SX+16,SY-3,7,95,{cl:'#fbeef0',om:'#a593bd'});
  {const a=Math.max(0,sin(t*1.3))**4,q=(5+11*a);if(a>.05){c.fillStyle='rgba(255,248,222,'+a+')';c.beginPath();for(let i=0;i<8;i++){const g=i/8*TAU+.2,d=i%2?q*.16:q;c.lineTo(HX+8+cos(g)*d,HY-4+sin(g)*d)}c.fill()}}
  /* la lueur du fanal danse sur la main de pierre */
  colGlow(c,HX-60,HY+16,120,'255,160,80',.13*pic_*(.8+.2*sin(t*7.3)*sin(t*4.1)));
  /* le corbeau arrive, se pose sur la corne, regarde, puis s'envole avec la bourrasque */
  {const X0=CORNE[0],Y0=CORNE[1];if(lt>M1.corb&&lt<M1.pose){const v=(lt-M1.corb)/(M1.pose-M1.corb),e=1-(1-v)*(1-v);corbeau(c,lp(X0+330,X0,e),lp(Y0-190,Y0,e)-26*sin(v*PI)*(1-v),.95,-1,1,sin(t*(17-5*v)))}
   else if(lt>=M1.pose&&lt<M1.envol)corbeau(c,X0,Y0+2*choc(lt,M1.pose,.25),.95,-1,0,0,lt%1.5>1.1?1:0);
   else if(lt>=M1.envol&&lt<M1.envol+2){const v=lt-M1.envol;corbeau(c,X0+40*v+190*v*v,Y0-150*v-40*v*v,.95,1,1,sin(t*19))}
   if(lt>M1.pose&&!reduce){const r=rnd(6);for(const t0 of [M1.pose,M1.envol])for(let i=0;i<12;i++){const u_=lt-t0-r()*.12,x=X0+(r()-.5)*26,k=1+r()*2;if(u_>0&&u_<1){c.fillStyle='rgba(255,240,240,'+(1-u_)+')';c.beginPath();c.arc(x+(r()-.5)*20*u_,Y0+6+150*u_*u_,k,0,TAU);c.fill()}}}}
  /* le Veilleur, là où la phase III l'a laissé */
  {const xv=FXF-92,y=SOMMET.SOL,g=G1(lt);c.fillStyle='rgba(26,18,62,.4)';c.beginPath();c.ellipse(xv,y+2,30,4.6,0,0,TAU);c.fill();LB.drawWatcher(c,xv,y,'idle',t,{id:81,glow:g.gl,lit:1,breath:true,hand:[g.hx,g.hy],sa:g.sa,L:76,anim:{lean:g.le,tete:g.te,cape:g.ca,vent:g.ve}})}
  /* la bourrasque : la neige des dalles file au ras du sol, le feu lâche ses étincelles */
  {const u=lt-M1.vent;if(u>0&&u<2.2&&!reduce){const r=rnd(44);for(let i=0;i<90;i++){const a=r(),b=r(),q=u-r()*.7,v=520+460*a;if(q<=0||q>1.5)continue;const x=-60+b*420+v*q,y=SOMMET.SOL+22-b*20-(16+74*a*a)*sin(cl(q/1.3)*PI)-r()*90*a,k=(1+2.2*r())*(1-q/1.6);c.fillStyle='rgba(248,240,250,'+.85*(1-q/1.5)+')';c.beginPath();c.ellipse(x,y,k*(2.6+2*a),k*.8,-.06,0,TAU);c.fill()}
    for(let i=0;i<26;i++){const q=u-r()*.8,a=r(),b=r();if(q<=0||q>.9)continue;const x=FXF+(260+240*a)*q,y=FYF-14-70*b*q-26*sin(q*9+i),k=(1.2+1.9*b)*(1-q/.9);c.fillStyle=i%3?'#ff9a3c':'#ffe6a0';c.beginPath();c.ellipse(x,y,k*2.1,k*.8,-.1,0,TAU);c.fill()}}}
  c.restore();neige(c,t,.9);vign(c,.38)}
 const CORNE=[668,197];
 /* ---- 3 : chaque cloche secoue la neige de sa tour ; à la fin le tremblement décroche les pentes ---- */
 function fleches(c,p,t,lt){const d=9.5,sc=ez(p/.72)*1530,trem=ez((p-.68)/.08),sec=reduce?0:trem*(p<.97?3.5:0);const cloche=i=>{const u=(p-AT[i])*d;return reduce||u<-.1?0:.62*sin(u*7.5)*Math.exp(-Math.max(0,u)*.22)*E_(u,-.1,.2)};oFleches(c,p,t,lt,d,cloche);if(reduce)return;
  c.save();c.beginPath();c.rect(XA,-20,XW,470);c.clip();c.translate(sin(t*61)*sec-sc,cos(t*53)*sec);
  SP.forEach(([x,top,w],i)=>{if(x-sc<XA-260||x-sc>XB+260)return;const Y=pied(top,w),s=sc3(top,w),by=Y-8*s,u=(p-AT[i])*d,r=rnd(700+i);
   /* la neige du toit part en poudre, puis tombe le long de la tour */
   if(u>0&&u<2.4)for(let k=0;k<34;k++){const sd=r()<.5?-1:1,q=r(),h=r(),v=u-h*.25;if(v<=0)continue;const y=by-(176-46*q)*s+150*v*v+20*v,X_=x+sd*(4+18*q)*s+sd*v*(14+34*h),g=(1.2+2.8*r())*(1-v/2.6);if(g<.2||y>Y+40)continue;c.fillStyle=k%4?'rgba(232,226,250,'+.9*(1-v/2.4)+')':'rgba(150,142,204,'+.9*(1-v/2.4)+')';c.beginPath();c.ellipse(X_,y,g*1.3,g,0,0,TAU);c.fill()}
   /* coulées : deux langues de neige descendent les flancs */
   const a=(p-.7)*d;if(a>0)for(const sd of [-1,1]){const l=E_(a,.2*(sd+1)*.5,1.5);for(let k=0;k<18;k++){const v=l*(.25+.75*k/17),j=sin(k*3.1+t*9)*3,X_=x+sd*(w*2.4+v*w*6.2)+j,y=Y+w*1.2+v*w*8.6+j*.6,g=(3+w*.42*r())*(.5+.7*v)*Math.min(1,l*3);c.fillStyle=k%3?'rgba(226,220,248,.86)':'rgba(140,132,196,.8)';c.beginPath();c.ellipse(X_,y,g*1.25,g*.8,0,0,TAU);c.fill()}}});
  c.restore()}
 /* ---- 4 : il appelle avec sa lanterne, le Phare répond, puis une ombre passe sous l'eau et l'éteint ---- */
 const M4={arrive:1.5,ombre:2.2,eteint:4.9};
 function phare(c,p,t,lt){const ombre=c=>{const u=(lt-M4.ombre)/3.6;if(u<=0||u>1.5)return;const x=lp(1080,640,1-Math.pow(1-cl(u),1.8)),y=HZ+48-14*cl(u),k=Math.min(1,u*3)*(1-ez((u-1.05)/.4)),l=170+70*cl(u);
   /* l'ombre : un dos immense, sous la surface ; la houle se creuse au-dessus */
   c.save();c.globalAlpha=k;for(const [q,col] of [[1,'rgba(6,12,34,.34)'],[.78,'rgba(5,10,30,.42)'],[.5,'rgba(3,7,24,.5)']]){c.fillStyle=col;c.beginPath();for(let i=0;i<=30;i++){const a=i/30*TAU;c.lineTo(x+cos(a)*l*q*(1+.06*sin(a*3+t)),y+sin(a)*(15+8*cl(u))*q*(1+.1*sin(a*5-t*1.4)))}c.fill()}
   c.strokeStyle='rgba(196,216,244,.5)';c.lineCap='round';for(let i=0;i<5;i++){const a=(t*.35+i/5)%1;c.globalAlpha=k*(1-a)*.8;c.lineWidth=1.8*(1-a)+.4;c.beginPath();c.ellipse(x,y-4,l*(.7+.6*a),(14+16*a),0,PI*(.08+.1*(i%3)),PI*(.62+.1*(i%2)));c.stroke()}
   /* longs bras qui remontent vers l'écueil, à fleur d'eau */
   c.globalAlpha=k*.75;c.strokeStyle='#070d26';for(let i=0;i<3;i++){const e=ez((lt-3.7-i*.22)/1.1);if(e<=0)continue;c.lineWidth=5-i;c.beginPath();const x0=x+40+i*34;c.moveTo(x0+60,y+6+i*5);c.quadraticCurveTo(x0,y-10+i*6,lp(x0+40,638+i*22,e),lp(y+4,HZ+20+i*3,e)+3*sin(t*2+i));c.stroke()}c.restore()};
  const veil=(c,x,y,o)=>{const m=lt<M4.arrive,e=cl(lt/M4.arrive),pas=m?Math.abs(sin(lt*7.6))*2.4:0,app=m?0:Math.max(0,sin((lt-M4.arrive)*4.2))*(lt<M4.arrive+2.2?1:0),bal=m?sin(lt*7.6)*.018:0,rec=ez((lt-M4.eteint-.2)/.5);c.save();c.translate(lp(x-190,x,e)-10*rec,y-pas);c.rotate(bal-.03*rec);LB.drawWatcher(c,0,0,'idle',t,{...o,lamp:Math.min(1.35,(.72+.55*app)*(1-.25*rec)+.05*sin(t*3))});c.restore();
   if(app>.02)colGlow(c,x+52,y-150,70+60*app,'255,206,120',.42*app)};
  oPhare(c,p,t,ombre,veil)}
 /* ---- 5 : il s'arrête à la borne, salue le large de sa lanterne, puis reprend sa route ---- */
 const M5={arret:2.35,part:4.05};
 const G5=piste([[M5.arret-.1,{hx:28,hy:-92,sa:-1.48,le:.03,te:0,gl:.45,ca:.4,ve:1.8}],[M5.arret+.25,{hx:26,hy:-90,sa:-1.55,le:-.02,te:-.03}],[M5.arret+.75,{hx:37,hy:-116,sa:-1.16,le:.09,te:-.1,gl:.95,ca:1,ve:3}],[M5.arret+1.2,{hx:37,hy:-115,sa:-1.18,le:.08,te:-.08,gl:.95,ca:.9,ve:3}],[M5.part-.04,{hx:28,hy:-92,sa:-1.47,le:.04,te:0,gl:.5,ca:.5,ve:2}]]);
 function aube(c,p,t,lt){const s0=lt=>lt<M5.arret?.46*lt/M5.arret:lt<M5.part?.46:.46+.5*(lt-M5.part)/(6-M5.part);
  const veil=(c,x,y,o)=>{if(lt<M5.arret||lt>M5.part)return LB.drawWatcher(c,x,y,'walk',t,{...o,id:85,vit:62});const g=G5(lt);LB.drawWatcher(c,x,y,'idle',t,{...o,id:85,breath:true,glow:g.gl,lit:g.gl>.6,hand:[g.hx,g.hy],sa:g.sa,L:76,anim:{lean:g.le,tete:g.te,cape:g.ca,vent:g.ve}})};
  oAube(c,p,t,s0(lt),veil);
  if(reduce)return;const z=1.1-.1*ez(p);
  /* mouettes : elles passent devant le soleil ; graines et neige que le vent du large soulève */
  c.save();cam(c,z,480,290);const r=rnd(52);for(let i=0;i<7;i++){const a=r(),b=r(),u=lt*(34+20*a)+i*34,x=1010-u-60*a,y=150+b*95+sin(lt*1.3+i)*9,k=3.4+3*a,w=sin(t*(6+2*a)+i*1.9)*(sin(t*.9+i)>-.2?1:.2);c.strokeStyle='rgba(74,54,96,.85)';c.lineWidth=1.7;c.lineCap='round';c.beginPath();c.moveTo(x-k*2.1,y-w*k*.9);c.quadraticCurveTo(x-k*.8,y-k*.6,x,y);c.quadraticCurveTo(x+k*.8,y-k*.6,x+k*2.1,y-w*k*.9);c.stroke()}
  for(let i=0;i<34;i++){const a=r(),b=r(),q=r(),v=((lt*(.1+.12*a)+b)%1),x=1120-v*1300,y=360+q*150-46*sin(v*PI)*a+sin(t*2+i)*5;c.fillStyle='rgba(255,'+(226+a*20|0)+',210,'+.75*sin(v*PI)+')';c.beginPath();c.ellipse(x,y,1+1.6*a,.8+a,0,0,TAU);c.fill()}c.restore()}
 /* ---- 6 : la cloche touche le fond ; la vase se soulève, les poissons s'enfuient ---- */
 const M6={fond:4.55};
 function suite(c,p,t,lt){const pose=[lt<M6.fond?lp(236,398,Math.pow(lt/M6.fond,1.25)):398+3*choc(lt,M6.fond,.3),lt<M6.fond?sin(t*.8)*.13:lp(.05,.2,ez((lt-M6.fond)/.7))+.05*sin((lt-M6.fond)*7)*Math.exp(-(lt-M6.fond)*3)];
  const apres=()=>{if(reduce)return;
   /* le banc : il tourne autour d'elle, puis se disperse au choc */
   const r=rnd(88),f=lt-M6.fond;for(let i=0;i<26;i++){const a0=r()*TAU,R=120+r()*110,h=r(),v=.55+.25*r(),a=a0+t*v,fu=f>0?1-Math.exp(-f*2.6):0,x=480+cos(a)*(R+fu*(260+200*h)),y=300+h*90+sin(a)*26-fu*60*h,dx=lp(-sin(a),cos(a),fu)>0?1:-1,k=(.7+.5*sin(a)*.5+.3)*(1-.3*h);c.save();c.globalAlpha=.75*(1-.6*fu);c.translate(x,y);c.scale(dx*k,k);const q=sin(t*(9+14*fu)+i*2)*2.4;c.fillStyle=i%3?'#2f8f8c':'#8fe6d8';c.beginPath();c.moveTo(9,0);c.quadraticCurveTo(2,-4.4,-6,-.4);c.lineTo(-12,-3.6+q);c.lineTo(-10.4,q*.6);c.lineTo(-12,3.8+q);c.lineTo(-6,.6);c.quadraticCurveTo(2,4.2,9,0);c.fill();c.restore()}
   if(f>0){/* vase : bouffées qui roulent au fond, puis retombent */const q=rnd(17),S_=CK.S(),P_=[S_.va||(S_.va=DK.puff('44,122,126')),S_.vb||(S_.vb=DK.puff('112,190,178'))];for(let i=0;i<30;i++){const d=q(),g=q(),sd=i%2?1:-1,u=cl(f/(1.9+1.6*g)),e=1-Math.pow(1-u,2.6),x=486+sd*(16+e*(40+210*d)),y=512-e*(10+46*g)*(1-.5*u),R=(8+24*g)*(.35+.9*e)*(1-u*u*.55);if(u>=1)continue;c.globalAlpha=.8*(1-u)*Math.min(1,u*8);c.drawImage(P_[i%3?0:1],x-R*2.3,y-R*1.3,R*4.6,R*2.6)}c.globalAlpha=1;
    for(let i=0;i<26;i++){const u=(f-q()*.5)/(1.6+q()),x=470+(q()-.5)*70,k=1.6+4*q();if(u<=0||u>=1)continue;const y=470-u*330,X_=x+sin(t*2+i)*9*u;c.globalAlpha=.85*(1-u);c.strokeStyle='#a8f0e2';c.lineWidth=1.2;c.beginPath();c.arc(X_,y,k*(.7+u*.6),0,TAU);c.stroke();c.fillStyle='#e6fff8';c.beginPath();c.arc(X_-k*.3,y-k*.3,k*.25,0,TAU);c.fill()}c.globalAlpha=1;
   }};
  oSuite(c,p,t,lt,pose,apres)}
 return[pierre,oVal,fleches,phare,aube,suite]})();

  /* bande-son : un seul fichier (sounds/musique-outro.mp3), du début à la fin ou à « Passer » (bandeSon : 64-music.js) */
  const SON=bandeSon('musique-outro');
  /* taille : la statue · prepare : les calques du premier plan, avant que la mort du Colosse s'y fonde · reste : le dernier plan, qui vit encore dans l'arène sous la carte de fin */
  const FIL=SC.slice(0,-1).reduce((a,s)=>a+s.d,0),fixe=c=>{c.setTransform(dpr,0,0,dpr,0,0);c.globalAlpha=1};
  function prepare(){LB.mem.attend('cine');const e=mk(960*LB.dpr,540*LB.dpr);PLANS[0](e.getContext('2d'),0,0,0);LB.mem.zero(e)}
  function reste(c,lt){const n=SC.length-1;fixe(c);c.save();PLANS[n](c,Math.min(1,lt/SC[n].d),FIL+lt,lt);c.restore()}
  const O=LB.cine.create({key:'outro',onStart:()=>{statue();SON.start()},onEnd:()=>{SON.stop();if(STAT)LB.mem.zero(STAT.cv);STAT=null;if(!R||!R.outro)CK.vide();LB.da.free()},scenes:SC.map((s,i)=>Object.assign({draw:(p,t,lt,st,c)=>PLANS[i](c,p,t,lt)},s))});
  return Object.assign(O,{taille:statue,prepare,reste});
})();
