/* ---------- outro de la vraie fin : le lore après la bataille, jusqu'au lien avec Silent Bells ; rejouable depuis le menu une fois débloquée ----------
   Décors redessinés le 21 décembre (planche docs/planches/c1-fonds.html, décision docs/decisions/2026-12-21-c1-fonds.md) ; mêmes six plans, mêmes durées, mêmes places : la nuit s'éteint, l'aube gagne.
   Matières : KT (23), calques et villages : CK (78), Clocher : BEL3.pieces (44). La statue est calculée une seule fois, au lancement. Cadre commun LB.cine ; pas de drapeau : rejouée depuis le menu. */
const OUTRO=(()=>{
  const {TAU,rnd,B,lg,rect,poly,oiseaux}=DK,{ligne,mur,coussin}=KT,{vign}=LB.da,{cl,ez,lp,mk,glow,cam}=LB.da,{XA,XB}=CK,XW=XB-XA,CL=BEL3.pieces,{nue,mont,mer,sommet:sommet_}=BRP,{pins,pre,clocher,congere}=VALLEE,lune=(c,L,T)=>LB.vol.lune(c,L[0],L[1],L[2],T,9);
  const SC=[
    {d:9.5,en:"The great bell has gone silent. At the top of the Bell Tower, the Ember Colossus is now just a statue of black stone, kneeling before the bell. The Watcher has lit the beacon, and it keeps watch over him.",fr:"La grande cloche s'est tue. Au sommet du Clocher, le Colosse de braise n'est plus qu'une statue de pierre noire, à genoux face à la cloche. Allumé par le Veilleur, le fanal veille désormais sur lui."},
    {d:6.5,en:"In the valleys, the villages are still asleep. They will never know what happened above their roofs that night.",fr:"Dans les vallées, les villages dorment encore. Ils ne sauront jamais ce qui s'est joué cette nuit au-dessus de leurs toits."},
    {d:9.5,en:"One by one, the Bound Spires answered the call. From peak to peak, their bells carried the news across the mountains, and beneath every tower, the stone trembled.",fr:"Une à une, les Flèches liées ont répondu à l'appel. De sommet en sommet, leurs cloches ont porté la nouvelle à travers les montagnes, et sous chaque tour, la pierre a tremblé."},
    {d:8,en:"Every bell answered. All but one. Far out at sea, the Drowned Lighthouse stayed silent, as if the depths had silenced it.",fr:"Toutes les cloches ont répondu. Toutes, sauf une. Au large, le Phare Noyé est resté muet, comme si les profondeurs lui avaient imposé le silence."},
    {d:6,en:"At dawn, lantern in hand, the Watcher set out for the coast.",fr:"À l'aube, lanterne à la main, le Veilleur s'est mis en route vers la côte."},
    {d:7,col:LB.CH_COL[2],en:"Chapter II · Silent Bells. To be continued.",fr:"Chapitre II · Silent Bells. À suivre."}
  ];
let STAT=null;LB.mem.onLost(()=>{STAT=null});
LB.mem.set('c1-statue',{uses:['cine'],legue:['p3'],free(){if(STAT)LB.mem.zero(STAT.cv);STAT=null}});
  function statue(){LB.mem.use('c1-statue');if(STAT)return STAT;const B=3,e=mk(720*B,570*B),x=e.getContext('2d');x.setTransform(B,0,0,B,420*B,440*B);
  const rig=FINV.reste.corps(x);   /* le corps même de la dernière image du combat : ailes tranchées, plaies ouvertes */
  const g=mk(e.width,e.height),y=g.getContext('2d');y.filter='grayscale(1) brightness(1.18) contrast(1.02)';y.drawImage(e,0,0);y.filter='none';
  y.globalCompositeOperation='source-atop';y.globalCompositeOperation='multiply';y.fillStyle='#a7a2cf';y.fillRect(0,0,g.width,g.height);y.globalCompositeOperation='destination-in';y.drawImage(e,0,0);y.globalCompositeOperation='source-atop';   /* pierre noire dans l'ombre violette de l'aube, comme les murs du Clocher */
  /* liseré chaud côté fanal */
  y.fillStyle=lg(y,0,0,g.width*.62,0,[[0,'rgba(255,170,90,.35)'],[1,'rgba(255,170,90,0)']]);y.fillRect(0,0,g.width,g.height);
  LB.mem.zero(e);STAT={cv:g,B,rig};return STAT}
function drawStatue(c,x,y,s){const S=statue();c.save();c.translate(x,y);c.scale(s,s);c.drawImage(S.cv,-420,-440,720,570);c.restore()}
const OND_F=['#f0c98c','#fff2d0'];

  /* neige légère, deux profondeurs */
  const FL=(()=>{const r=rnd(77);return[...Array(54)].map((_,i)=>[r()*1320-180,r()*600,i%3?1+r():1.8+r()*1.2,.6+r()*.8,r()*6])})();
  function neige(c,t,a){c.fillStyle='#eef0ff';for(const pr of [0,1]){c.globalAlpha=a*(pr?.75:.5);c.beginPath();FL.forEach((f,i)=>{if((i%3?0:1)!==pr)return;const x=((f[0]-t*(pr?26:12)*f[3]+Math.sin(t*.8+f[4])*7+180)%1320+1320)%1320-180,y=(f[1]+t*(pr?34:18)*f[3])%580-20;c.moveTo(x+f[2],y);c.arc(x,y,f[2],0,TAU)});c.fill()}c.globalAlpha=1}
  /* ciel d'aube brossé : bleu qui tient encore en haut, or au ras de l'horizon */
  const CA=[[0,'#1d2856'],[.34,'#4a4f86'],[.6,'#94799f'],[.8,'#dc9f9c'],[.93,'#ffcb9c'],[1,'#ffe0b0']];
  function cielAube(c,y1,L,et){c.fillStyle=lg(c,0,-40,0,y1,CA);c.fillRect(XA,-80,XW,y1+90);CK.brosse(c,-30,y1,'rgba(120,136,220,.03)','rgba(255,196,170,.035)');if(et)CK.etoiles(c,et,6,150,'240,240,255')}
  const AUBE={p1:{sh:'#7b739f',mo:'#97849f',lit:'#d29fa6',ns:'#8079ae',nm6:'#b9a2c2',nl:'#fbe0d4',rim:'rgba(255,246,232,.85)'},p2:{sh:'#544d80',mo:'#7a668c',lit:'#b98a9e',ns:'#7a76ac',nm6:'#b4a2c6',nl:'#f3d6d0',rim:'rgba(255,238,222,.8)'},
    mer:[['255,222,204','186,144,166'],['246,204,196','150,120,160'],['222,180,190','118,100,150']],brume:'255,206,176',tour:{mur:['#241d48','#443a6a','#a07f9c'],toit:['#1f193f','#3e3562','#94759a'],neige:['#5f588e','#a596be','#f6dcd6'],lis:'255,226,208',fond:'#17112f'}};
  /* ------------------------------------------------ 1 : la pierre au matin ------------------------------------------------ */
  const SX=600,SY=SOMMET.SOL,SS=1.16,DT=SOMMET.DT;
  const AUBE1={beff:[306,78,1.5],stat:[SX,SS],z0:3.3,
    fond(c){cielAube(c,372,null,60);colGlow(c,820,372,330,'255,208,150',.42);
      nue(c,150,146,360,34,12,'214,164,170','104,92,142');nue(c,760,98,420,32,22,'240,186,172','116,102,150');nue(c,1010,214,300,32,31,'255,214,188','160,128,158');
      c.save();c.translate(0,40);CL.loin(c,AUBE);c.restore()},
    voileBeff(c){c.fillStyle=lg(c,60,0,600,0,[[0,'rgba(255,196,150,.05)'],[1,'rgba(255,196,150,.24)']]);c.fillRect(XA,-120,XW,760)},
    voileSol(c){c.fillStyle='rgba(255,178,140,.13)';c.fillRect(XA,330,XW,300);c.fillStyle=lg(c,300,0,1000,0,[[0,'rgba(255,196,146,0)'],[1,'rgba(255,196,146,.26)']]);c.fillRect(XA,330,XW,300);
      /* ombre longue de la statue, couchée vers nous à gauche par l'aube */
      c.beginPath();c.rect(XA,362+DT,XW,92);c.clip();poly(c,[[SX+170,SY-2],[SX+60,SY-8],[SX-90,SY-4],[SX-190,SY+6],[SX-330,SY+22],[SX-300,SY+34],[SX-180,SY+30],[SX-60,SY+34],[SX+60,SY+20],[SX+190,SY+8]],'rgba(26,18,62,.42)')},
    robe:['#4a2f38','#6d4740','#93643f','#b88448','#d9a656','#f2cb82','#ffecc0','#fff6e8']};
  /* ------------------------------------------------ 2 : les vallées dorment ------------------------------------------------ */
  let V2=null;
  /* les tons de l'aube sur les pièces de l'intro (VALLEE) : pierre, ardoise et neige violettes, le jour rose */
  const JOUR={mur:['#27224a','#6a6092','#e4bcb8'],toit:['#1e1a40','#5a5284','#d2aebc'],neige:['#8d86b8','#d6c6de','#fff4ee'],cong:['#8d86b8','#d0c0dc','#fff2ec']},
    CONG3={cong:['#474384','#8a80ba','#dcd4f6'],caillou:['#17122f','#6d6296']},
    SAP={pre:['#120e2a','#2c2650','#a992b8'],mi:['#1f1a42','#3f3868','#c4a6be']},
    HN=['rgba(60,50,110,.1)','#4b4478','#e0c6d2','rgba(96,84,140,.5)','rgba(66,56,110,.5)'],HP=['rgba(20,12,48,.14)','#352c5a','#e2a89c','rgba(240,184,160,.42)','rgba(26,18,58,.45)'];
  /* la montagne du Clocher (BRP.sommet, forme choisie par Kevin), la congère au pied de la tour, ses deux épaules devant */
  function mont2(c,L){const x=667,y=168;sommet_(c,x,y-1,1,42,1,AUBE.p2);c.save();c.translate(x,y);c.scale(-.76,.76);congere(c,JOUR);c.restore();c.save();c.translate(x,y+1);c.scale(-.225,.225);clocher(c,JOUR);c.restore();
    mont(c,x-88,y+42,165,190,43,L,AUBE.p2,.5);mont(c,x+100,y+34,185,200,47,L,AUBE.p2,.5)}
  function oVal(c,p,t){CK.scene('o2');const [z,x,y]=reduce?[1.1,480,308]:BRAISES.cam(p),Lo=[1100,250];
    CK.plan(c,z,x,y,.3,c=>{CK.put(c,'ciel',[XA,-70,XB,420],c=>{cielAube(c,330,null,90);lune(c,[170,96,34],['#f8ece8','#dccad6','#b0a0c8','#8078a8']);nue(c,360,128,380,32,12,'206,160,172','98,90,140');nue(c,980,98,340,32,22,'246,194,176','126,112,158');nue(c,60,214,300,30,31,'255,210,186','156,128,164')});CK.scint(c,t,12,8,120)});
    CK.plan(c,z,x,y,.8,c=>CK.put(c,'loin',[XA,60,XB,470],c=>{[[-120,222,300,3],[40,190,300,7],[190,236,240,11],[330,206,300,13],[860,204,320,5],[980,238,240,15],[1100,188,320,23]].forEach(([a,b,w,s])=>mont(c,a+w*.0,b,w*1.15,420-b,s,Lo,AUBE.p1,.34));CK.voile(c,240,340,'255,206,178',.5);
        mont2(c,Lo);CK.voile(c,262,360,'238,184,180',.75);
        mer(c,XA,XB,[[292,26,190,...AUBE.mer[0]],[316,30,210,...AUBE.mer[1]],[342,32,230,...AUBE.mer[1]]],470,5)}));
    CK.plan(c,z,x,y,1,c=>{CK.put(c,'val',[XA,300,XB,640],c=>{const a=[],M=L=>L.forEach(m=>a.push(CK.logis(c,...m,1)));
        const W1=['#eedbe0','#a9a2cc','#8580b4','rgba(255,240,236,.12)','rgba(60,52,104,.12)'],W2=['#d9cbdd','#8a85b8','#625d96','rgba(255,236,232,.1)','rgba(40,34,80,.14)'];
        pre(c,CK.crete(c,CK.onde(121,XA,XB,364,17,110),W1,121,1,640,'rgba(255,248,240,.85)'),[XA,372,XB,424],170,31,.45,HN);CK.foret(c,XA,130,368,34,13,7,1,'#4a4478','rgba(240,206,208,.8)');CK.foret(c,350,600,372,30,15,9,1,'#4a4478','rgba(240,206,208,.8)');CK.foret(c,860,XB,366,36,13,11,1,'#4a4478','rgba(240,206,208,.8)');
        M([[150,392,30,3,1],[190,383,26,5,-1],[232,398,32,8,1],[277,388,27,11,-1],[648,388,27,14,1],[690,380,25,16,-1],[729,392,30,19,1]]);mer(c,XA,XB,[[412,26,240,'240,206,208','160,142,186']],470,3);
        pre(c,CK.crete(c,CK.onde(127,XA,XB,452,15,130),W2,127,1,640,'rgba(255,240,232,.8)'),[XA,462,XB,560],260,37,.75,HN);pins(c,XA,300,460,50,18,17,1,SAP.mi);pins(c,700,XB,460,54,19,27,1,SAP.mi);
        /* chaque maison a son terrain, le chemin de neige tassée passe entre elles */CK.route(c,[[760,560],[690,520],[610,508],[540,498],[492,492],[440,484],[424,474],[414,464],[396,456]],15,6,41,CK.NEIGE);
        M([[388,470,34,23,-1],[500,474,37,29,1],[318,480,42,21,1],[606,482,42,37,-1],[432,506,50,26,-1],[540,514,52,33,1]]);[[484,488,.13,1],[668,512,.15,-1]].forEach(q=>CK.fanal(c,...q));V2=a});
      if(V2)CK.vie(c,V2,t,['#8a7eae','#cdb8cc'])});
    CK.plan(c,z,x,y,1.7,c=>CK.put(c,'pre',[XA,370,XB,660],c=>{pre(c,CK.crete(c,[[XA,494],[-60,500],[90,516],[260,534],[480,542],[700,534],[850,514],[980,500],[XB,492]],['#a39cca','#5c568e','#38325f','rgba(255,236,232,.08)','rgba(24,18,60,.16)'],83,1,660,'rgba(255,232,226,.8)'),[XA,500,XB,560],220,41,1.1,HN);pins(c,XA,170,514,88,26,17,1,SAP.pre);pins(c,850,XB,508,96,27,29,1,SAP.pre)}));
    if(!reduce)BRAISES.dessine(c,p,t,z,x,y,V2);neige(c,t,.6);vign(c,.4)}
  /* ------------------------------------------------ 3 : de sommet en sommet ------------------------------------------------ */
  const SP=[[300,250,13],[720,196,17],[1150,262,11],[1580,180,19],[2010,236,14]],AT=[.05,.13,.30,.46,.62],L3=[790,100,48];
  const NU3={p1:{sh:'#4f4680',mo:'#665690',lit:'#8a74a8',ns:'#6a63a2',nm6:'#9e8ec4',nl:'#d6c2e4',rim:'rgba(244,232,255,.75)'},p2:{sh:'#352e62',mo:'#4c417a',lit:'#6d5e96',ns:'#56528f',nm6:'#8a7fba',nl:'#c2b6e2',rim:'rgba(240,230,255,.75)'},p3:{sh:'#221c46',mo:'#383060',lit:'#54487e',ns:'#474384',nm6:'#7a70b0',nl:'#b2abde',rim:'rgba(236,228,255,.8)'}};
  /* un sommet et sa tour, cuits ensemble : la Flèche commune (BRP.spire), sombre tant qu'elle n'a pas répondu */
  const pied=(top,w)=>top+w*11,sc3=(top,w)=>(w*12.4)/186;
  const TOUR3={mur:['#110d2a','#29224c','#70669c'],toit:['#0f0b26','#262046','#665c92'],neige:['#3b366c','#7a73aa','#d2c8ea'],lis:'232,222,255',fond:'#090619'};
  function sommet(i){const [x,top,w]=SP[i],Y=pied(top,w),q=w*24;return CK.cal('s'+i,[x-q*.62,top-w*2,x+q*.62,620],c=>{const k=w/12.5,Lu=[x+400,top-60];sommet_(c,x,Y,k,i+1,1,NU3.p3);[[-94,40,140,180],[98,52,150,190]].forEach(([u,v,l,h],j)=>{if(i%3!==(j?1:2))mont(c,x+u*k,Y+v*k,l*k*1.1,h*k,60+i*2+j,Lu,NU3.p3,.5)});
      c.save();c.translate(x,Y+k);c.scale(-.78*k,.78*k);congere(c,CONG3);c.restore();BRP.spire(c,x,Y+w*.12,top-w*1.4,TOUR3,1,i+7)})}
  /* un rang de nuages qui défile : la mer commune (BRP.nue) dans une image qui se raccorde à elle-même */
  const nuee=(n,q,sd)=>CK.spr(n,520,150,c=>{for(const [x,y,w,h,d] of [[170,46,200,38,0],[350,50,200,36,5],[260,64,340,42,9],[130,74,170,32,13],[400,76,170,32,17]])nue(c,x,y,w,h,sd+d,q[0],q[1]);c.globalCompositeOperation='destination-out';c.fillStyle=lg(c,0,92,0,126,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);c.fillRect(0,92,520,58)},LB.dpr*.8);
  function rang(c,e,y,pas,off,s,a){c.globalAlpha=a||1;const o=((off%pas)+pas)%pas;for(let x=XA-520*s+o-pas;x<XB+pas;x+=pas)c.drawImage(e.e||e,x,y,520*s,150*s);c.globalAlpha=1}
  function oFleches(c,p,t,lt,d,cloche){CK.scene('o3');const trem=ez((p-.68)/.08),sec=reduce||!LB.access.get('shake')?0:trem*(p<.97?3.5:0),sc=ez(p/.72)*1530;
    c.save();c.translate(Math.sin(t*61)*sec,Math.cos(t*53)*sec);
    CK.put(c,'ciel',[XA,-20,XB,560],c=>{c.fillStyle=lg(c,0,0,0,440,[[0,'#0d1438'],[.4,'#2c2d63'],[.7,'#5d4a82'],[.9,'#a8788f'],[1,'#d3a093']]);c.fillRect(XA,-20,XW,600);CK.brosse(c,-10,420,'rgba(110,124,220,.03)','rgba(236,170,186,.03)');CK.etoiles(c,190,12,260,'240,240,255')});CK.scint(c,t,26,12,190);
    c.save();c.translate(-sc*.05,0);CK.put(c,'lune',[640,20,1260,190],c=>{colGlow(c,L3[0],L3[1],L3[2]*2,'206,170,214',.2);lune(c,L3,['#f6eaf4','#d4bedc','#a08fbc','#6c5c94']);nue(c,1010,130,300,32,22,'168,142,190','78,70,122')});c.restore();
    c.save();c.translate(-sc*.2,0);CK.put(c,'loin',[XA,180,XB+320,470],c=>{for(let x=XA-40,i=0;x<XB+400;x+=96+(i*37)%60,i++)mont(c,x,236+(i*53)%64,300+(i*71)%200,250,3+i*4,[x+300,100],NU3.p1,.34);c.fillStyle='rgba(120,94,150,.34)';c.globalCompositeOperation='source-atop';c.fillRect(XA,180,XW+360,300);c.globalCompositeOperation='source-over';c.fillStyle=lg(c,0,262,0,392,[[0,'rgba(214,160,186,0)'],[1,'rgba(214,160,186,.85)']]);c.fillRect(XA,260,XW+360,220)},.8);c.restore();
    rang(c,nuee('n1',['226,186,204','134,110,158'],5),312,300,-sc*.3+t*5,1);
    c.save();c.translate(-sc*.45,0);CK.put(c,'mil',[XA,290,XB+700,520],c=>{for(let x=XA-20,i=0;x<XB+760;x+=150+(i*61)%110,i++)mont(c,x,326+(i*43)%50,340+(i*47)%160,220,103+i*4,[x+300,100],NU3.p2,.5);c.fillStyle=lg(c,0,380,0,480,[[0,'rgba(140,110,168,0)'],[1,'rgba(140,110,168,.85)']]);c.fillRect(XA,378,XW+740,150)},.8);c.restore();
    rang(c,nuee('n2',['190,158,196','98,84,138'],11),378,330,-sc*.62-t*6,1.1);
    c.save();c.translate(-sc,0);SP.forEach(([x,top,w],i)=>{if(x-sc<XA-260||x-sc>XB+260)return;KT.pose(c,sommet(i));const Y=pied(top,w),s=sc3(top,w),a=ez((p-AT[i])/.05),by=Y-8*s;
      /* la baie s'allume : c'est le seul endroit de la tour qui change */
      if(a>0){const v=.5+.5*Math.sin(t*3+i*2);c.save();c.translate(x,by);c.scale(s,s);c.globalAlpha=a;BRP.spireSonne(c,cloche(i),1);c.restore();colGlow(c,x,by-106*s,46*s,'255,196,112',(.42+.08*v)*a)}
      /* le son part de la cloche : deux ondes au pinceau ; les oiseaux du toit s'envolent */
      const v=(p-AT[i])*d/1.8;if(v>0&&v<1){for(let k=0;k<2;k++){const q=v-k*.2;if(q>0)LB.fx.onde(c,x,by-108*s,24*s+96*q,24*s+96*q,q,6-k*2,OND_F,k*1.7+i)}}
      const o=(p-AT[i])*d-.1;if(!reduce&&o>0&&o<4)for(let k=0;k<6;k++){const dx=(k%2?1:-1)*(10+k*5)*o*(1+k*.1),y0=by-150*s-(26+k*9)*o+4*o*o,fl=Math.sin(t*15+k*1.7),q=4+k*.4;c.strokeStyle='#17122f';c.lineWidth=1.8;c.globalAlpha=Math.min(1,(4-o));c.beginPath();c.moveTo(x+dx-q,y0-q*.7*fl);c.quadraticCurveTo(x+dx-q*.3,y0-1,x+dx,y0);c.quadraticCurveTo(x+dx+q*.3,y0-1,x+dx+q,y0-q*.7*fl);c.stroke();c.globalAlpha=1}
      /* la pierre tremble : fentes de braise dans le roc, pierres et neige qui dévalent */
      if(trem>0){const r=rnd(200+i);c.save();c.lineJoin='round';for(let k=0;k<5;k++){let a_=[x+(k-2)*w*1.15+(r()-.5)*w*.6,Y+w*1.8+Math.abs(k-2)*w*1.3+r()*w];const P0=[a_];for(let j=0;j<5;j++){a_=[a_[0]+(r()-.5)*.8*w+(k-2)*w*.34,a_[1]+w*(.6+r()*.7)];P0.push(a_)}const sd=k*7+i*3,C=LB.fx.casse(P0,w*.34,w*.34,sd),n=Math.max(2,Math.ceil(C.length*trem)),D=C.slice(0,n),br=.55+.45*Math.sin(t*6+k*1.4+i),l=(_,u)=>w*.14*(u<.15?.3+u*4.7:1-.8*u)*trem;
        /* une branche plus fine quitte la fente à mi-chemin */const m=C[Math.floor(C.length*.4)],E=LB.fx.casse([m,[m[0]+(k%2?1:-1)*w*.9,m[1]+w*.7],[m[0]+(k%2?1:-1)*w*1.2,m[1]+w*1.6]],w*.34,w*.3,sd+1);
        for(const [P,z] of [[D,1],[E,trem>.6?.5:0]]){if(!z)continue;LB.fx.fente(c,P,(a,u)=>z*l(a,u),['#0f0a22','#3a2438','rgba(226,216,255,.5)'],sd,.95);c.globalAlpha=br;LB.fx.fente(c,P,(a,u)=>z*.55*l(a,u),['#ff9c46','#a8341a','rgba(255,150,80,.35)'],sd,.95);c.globalAlpha=1}}c.restore();
        if(!reduce){const N=[];for(let k=0;k<20;k++){const u=(t*(.5+r()*.6)+r())%1,sd=r()<.5?-1:1,q=(2+r()*w*.36)*(1-u*.4),X=x+sd*(w*2+r()*w*2+u*w*5),Y_=Y+r()*w*3+u*u*170;if(k%3)LB.pierre.vole(c,k+i,X,Y_,t*3*sd+k,q*1.15*Math.min(1,trem*2,u*9,(1-u)*9));else N.push([X,Y_,q*1.7*Math.min(1,u*8)*(1-u),k])}LB.matiere.paquets(c,'neige',N,.72,trem)}}});c.restore();
    rang(c,nuee('n3',['146,126,180','68,58,108'],17),420,360,-sc*1.15+t*9,1.3);
    c.fillStyle=lg(c,0,470,0,560,[[0,'rgba(38,30,70,0)'],[.5,'#2f2756'],[1,'#1a1438']]);c.fillRect(XA,470,XW,100);rang(c,nuee('n4',['98,84,138','42,34,78'],23),452,420,-sc*1.5+t*13,1.5);
    c.restore();vign(c,.45)}
  /* ------------------------------------------------ 4 : le Phare reste muet ------------------------------------------------ */
  const HZ=318,L4=[196,92,30],T_='rgba(120,255,225,';
  /* la mer : quatre nappes cuites qui se croisent, lame par lame ; petites et serrées au large, longues devant. Chaque lame a son dos au jour et son creux ; le chemin de lumière scintille par-dessus.
     M : {n nom, y horizon, x où tombe la lumière, a sa largeur au large, tons de l'ombre au clair, k0 et k1 la clarté au large et devant, lis (rvb) l'arête, or la couleur du chemin} */
  const NAPPES=[[0,20,.55],[15,54,1.1],[46,118,2],[104,232,3.2]],PH4={pal:['#121b3e','#3f5482','#b4c8e6'],rim:'#dce8fa',jo:'#0a1130',lis:'214,230,252',s:-1,nu:1,toit:['#0e1636','#33466f','#9fb4d6'],boisJ:'#4a4454',fer:'#7f88a8',mousse:'rgba(60,96,110,.3)'},CONG4={cong:['#4a5a92','#97a8d4','#eaf1fd'],caillou:['#1e2a58','#7486b8']};
  const MER4={n:'mer',y:HZ,x:L4[0],a:14,tons:['#0b1433','#2b4272','#8fa8cc'],k0:.62,k1:.12,lis:'222,234,252',or:'#e6effd'};
  function nappe4(c,i,M){const [y0,y1,am]=NAPPES[i],r=rnd(61+i*17),D=y=>cl(y/230),K=d=>M.k0+(M.k1-M.k0)*Math.pow(d,.55),n=[520,460,330,230][i],L=[],to=k=>BRP.ton(M.tons,cl(k));
    {const P=[];for(let x=XA-60;x<=XB+60;x+=14)P.push([x,M.y+y0+(i?am*2.4*(r()-.5):0)]);poly(c,[...P,[XB+60,M.y+y1+30],[XA-60,M.y+y1+30]],lg(c,0,M.y+y0,0,M.y+y1,[[0,to(K(D(y0)))],[1,to(K(D(y1)))]]))}
    /* de longues ondes, par plaques, sous les lames */for(let j=0;j<46;j++){const v=y0+3+(y1-y0)*r(),d=D(v),x=XA+r()*XW,l=(50+d*190)*(.6+.8*r()),h=(1.2+d*9)*(.6+.8*r()),q=r()<.5;poly(c,[[x-l,M.y+v],[x-l*.4,M.y+v-h*.7],[x+l*.2,M.y+v-h*.5],[x+l,M.y+v],[x+l*.3,M.y+v+h*.6],[x-l*.5,M.y+v+h*.5]],q?'rgba('+M.lis+',.05)':'rgba(4,8,34,.1)')}
    for(let j=0;j<n;j++)L.push(y0+(y1-y0)*Math.pow(r(),1.15));L.sort((a,b)=>a-b);
    for(const v of L){const d=D(v),x=XA-50+r()*(XW+100),y=M.y+v,l=(7+d*64)*(.6+.9*r()),h=(.7+d*7.5)*(.55+.8*r()),q=(r()-.5)*.3,w=M.a+d*150,m=Math.max(0,1-Math.abs(x-M.x)/w/1.6),k=K(d)+(r()-.5)*.14,s=x>M.x?-1:1,X=u=>x-s*l*(u+q*(1-Math.abs(u)));
      poly(c,[[X(-1),y],[X(-.45),y-h*.55],[X(-.02),y-h],[X(.4),y-h*.5],[X(1),y],[X(.3),y+h*.38],[X(-.5),y+h*.3]],to(k-.1));
      poly(c,[[X(1),y],[X(.45),y-h*.5],[X(-.02),y-h],[X(-.06),y-h*.35],[X(.3),y+h*.05]],to(k+.13+.42*m));
      if(r()<.45+m){c.strokeStyle='rgba('+M.lis+','+(.16+.3*r()+.4*m)+')';c.lineWidth=.5+d*1.1;c.beginPath();c.moveTo(X(.62),y-h*.42);c.lineTo(X(-.02),y-h-.2);c.lineTo(X(-.2),y-h*.78);c.stroke()}}}
  function mer4(c,t,M,b0,al){for(let i=0;i<4;i++){const [y0,y1,am]=NAPPES[i],s=i%2?1:-1;if(M.y+y0>b0)continue;c.save();c.translate(Math.sin(t*.42+i*1.9)*am*5*s,Math.sin(t*.8+i*1.3)*am*.55*(i?1:0));CK.put(c,M.n+i,[XA-46,M.y+y0-(i?9:0),XB+46,M.y+y1+22],c=>nappe4(c,i,M),i>2?.8:1);c.restore()}
    c.fillStyle=M.or;for(let i=0;i<34;i++){const d=Math.pow(((i*.618)%1),1.6),b=Math.sin(t*1.7+i*2.3);if(b<-.2)continue;const y=M.y+3+d*190,x=M.x+(((i*.377)%1)-.5)*(M.a*1.9+d*150)+Math.sin(t*.7+i)*3,l=(3+d*20)*(.5+.5*b),h=.5+d*1.5;c.globalAlpha=(.3+.5*b)*(1-d*.55)*(al||1);c.beginPath();c.moveTo(x-l,y);c.quadraticCurveTo(x,y-h,x+l,y);c.quadraticCurveTo(x,y+h,x-l,y);c.fill()}c.globalAlpha=1}
  /* le Phare du Chapitre II, la même tour (LB.phare) : il penche ; sa lumière verte au beffroi, qui s'éteint. K4 : son échelle, à la taille du dessin d'avant */
  const K4=.374;
  function phare4(c,lamp,t){c.save();c.translate(646,HZ+9);c.rotate(.12);c.scale(K4,K4);CK.put(c,'phare',[-90,-422,90,16],c=>LB.phare(c,PH4),K4*1.7);
    if(lamp>.02){/* le feu entre les piles, sous la poutre ; il éclaire leur joue */c.save();c.globalAlpha=lamp;c.beginPath();c.rect(-26,-307,52,46);c.clip();const g=c.createRadialGradient(0,-281,2,0,-281,30);g.addColorStop(0,'#eafff8');g.addColorStop(.28,'#8ff5e0');g.addColorStop(.6,'rgba(52,196,178,.8)');g.addColorStop(1,'rgba(24,120,116,.45)');c.fillStyle=g;c.fillRect(-26,-307,52,46);c.fillStyle='#f4fffb';c.beginPath();const o=2*Math.sin(t*7);c.moveTo(-6.500,-271);c.quadraticCurveTo(-9,-281,-1+o*.6,-297-o);c.quadraticCurveTo(9,-282,6.500,-271);c.quadraticCurveTo(0,-266,-6.500,-271);c.fill();c.restore()}
    c.restore();if(lamp>.02){const x=646+Math.sin(.12)*288*K4,y=HZ+9-Math.cos(.12)*288*K4;colGlow(c,x,y,64,'120,255,225',.55*lamp);colGlow(c,x,y,190,'90,220,200',.16*lamp)}}
  /* l'écueil et ses voisins : les récifs du Chapitre II (LB.recif) */
  const RP4=['#0c1434','#34486f','#a6bbdc'];
  function ecueil4(c){for(const [x,y,w,h,s,p] of [[566,HZ+13,9,6,5,1],[748,HZ+15,12,8,9,1],[650,HZ+17,62,25,14,0],[592,HZ+18,17,10,3,1],[700,HZ+19,20,11,7,1]])LB.recif(c,x,y,w,h,s,RP4,'214,230,252',-1,0,null,p)}
  function oPhare(c,p,t,ombre,veil){CK.scene('o4');const u=ez(p/.9),z=1+.55*u,fx=lp(480,600,u),fy=lp(270,300,u);
    CK.plan(c,z,fx,fy,.7,c=>{CK.put(c,'ciel',[XA,-100,XB,HZ+40],c=>{c.fillStyle=lg(c,0,-60,0,HZ+10,[[0,'#080f2b'],[.45,'#1c2a56'],[.78,'#42567f'],[1,'#8a9ab2']]);c.fillRect(XA,-100,XW,HZ+160);CK.brosse(c,-40,HZ,'rgba(96,130,220,.03)','rgba(170,196,226,.03)');CK.etoiles(c,190,14,230,'230,240,255');colGlow(c,L4[0],L4[1],L4[2]*2.2,'170,200,230',.2);lune(c,L4,['#f0f5fb','#c6d4e8','#8fa2c4','#566c96']);
        nue(c,430,152,420,34,12,'116,142,184','46,64,106');nue(c,900,98,360,32,22,'92,116,162','38,54,98');nue(c,70,230,320,30,31,'166,186,212','82,102,142');nue(c,820,272,460,28,37,'172,190,212','96,116,152')});CK.scint(c,t,18,14,150)});
    c.save();cam(c,z,fx,fy);mer4(c,t,MER4,540);ombre(c);
    const lamp=(1-ez((p-.4)/.42))*(Math.sin(t*5.2)>-.6?1:.35);
    /* l'écueil : roche, écume */
    phare4(c,lamp,t);CK.put(c,'ecueil',[548,HZ-20,768,HZ+24],ecueil4,1.6);
    /* l'écume au pied de la roche : deux franges rompues, l'une monte quand l'autre se retire */
    for(let k=0;k<2;k++){const q=.5+.5*Math.sin(t*1.3+k*3.14);c.save();c.globalAlpha=.35+.6*q;c.translate(0,(1-q)*1.6);CK.put(c,'ecume'+k,[540,HZ+6,772,HZ+30],c=>{const r=rnd(71+k*9);for(let i=0;i<54;i++){const u=r(),x=580+142*u+(r()-.5)*8,y=HZ+18+2.6*Math.sin(u*Math.PI)+r()*3.4,l=2.5+r()*8,h=.7+r()*1.5;poly(c,[[x-l,y],[x-l*.3,y-h],[x+l*.4,y-h*.7],[x+l,y+.2],[x+l*.2,y+h*.7],[x-l*.6,y+h*.5]],r()<.6?'#e6effd':'#a9bddf')}for(const [x,w] of [[566,11],[748,14]])for(let i=0;i<8;i++){const X=x+(r()-.5)*w*2,l=2+r()*5;poly(c,[[X-l,HZ+14.5+r()],[X,HZ+13.6],[X+l,HZ+14.6+r()],[X,HZ+16]],'#cfdcf2')}},1.6);c.restore()}
    if(lamp>.02)for(let i=0;i<15;i++){const d=i/14,l=(5+d*17)*(.65+.35*Math.sin(t*3+i*2.1)),x=652+Math.sin(t*1.6+i*1.7)*(2+d*7),y=HZ+24+d*d*86+i*1.5,h=.6+d*1.5;c.fillStyle=T_+.62*lamp*(1-d*.85)+')';c.beginPath();c.moveTo(x-l,y);c.quadraticCurveTo(x-l*.2,y-h*1.6,x+l,y);c.quadraticCurveTo(x+l*.2,y+h*1.6,x-l,y);c.fill()}
    /* bruine au ras de l'eau */
    {const q=CK.S().br||(CK.S().br=DK.puff('176,200,226'));for(let i=0;i<5;i++){const w=420+i*50,S=XW+w,x=XA-w/2+((i*.23*S-t*(6+i*2))%S+S)%S;c.globalAlpha=.3;c.drawImage(q,x-w/2,HZ-8+i*3,w,30)}c.globalAlpha=1}
    c.restore();
    /* premier plan : le chemin de ronde du Clocher, sous la neige ; le Veilleur, de dos */
    c.save();if(CK.legende())c.translate(0,-72);
    CK.put(c,'ronde',[XA,424,XB,616],c=>{const S0={cols:['#4b5a8c','#27315c'],cl:'214,228,252',fo:'8,10,36'};for(let x=14-110*2;x<XB;x+=110){const s=x+29<480?1:-1;mur(c,x,446,58,40,{...S0,seed:60+x+400,h:12,w:[14,26]});poly(c,s>0?[[x+58,446],[x+66,449],[x+66,486],[x+58,486]]:[[x,446],[x-8,449],[x-8,486],[x,486]],s>0?'#1b2348':'#8496c0');coussin(c,s>0?x-3:x-11,s>0?x+69:x+61,448,9,300+x+400,{cl:'#e4ecfc',om:'#7d8cbc'})}
      mur(c,XA,474,XW,12,{...S0,seed:44,h:12,w:[26,50]});c.fillStyle=lg(c,0,484,0,540,[[0,'#6878a8'],[.4,'#46548a'],[1,'#232c58']]);c.fillRect(XA,484,XW,136);
      const r=rnd(83),g=[484,493,507,526,548,574,616],f=(x,y)=>480+(x-480)*(y-400)/148;for(let j=0;j<6;j++){const pas=88+j*8;for(let x=-600-((j*37)%pas);x<1560;x+=pas){const a=f(x,g[j]),b=f(x+pas,g[j]),d=f(x+pas,g[j+1]),e=f(x,g[j+1]),v=r();poly(c,[[a+1,g[j]+1],[b-1,g[j]+1],[d-1.5,g[j+1]-1],[e+1.5,g[j+1]-1]],v<.5?'rgba(210,224,250,'+(.06+.2*v)+')':'rgba(10,12,44,'+(.1+.18*(v-.5))+')');ligne(c,[[a,g[j]],[e,g[j+1]]],'rgba(12,14,44,.6)',1.2+j*.2);ligne(c,[[a+2,g[j]+1],[b-2,g[j]+1]],'rgba(232,240,255,.3)',1)}}
      [[-60,498,2.9,.62],[96,521,-3.2,.8],[420,499,2.3,.55],[640,523,3.6,.85],[860,497,-2.8,.62],[1060,516,3.2,.8]].forEach(([x,y,k,h])=>{c.save();c.translate(x,y);c.scale(-k,h);congere(c,CONG4);c.restore()});
      c.fillStyle='rgba(8,10,40,.4)';c.beginPath();c.ellipse(262,500,58,6,.03,0,TAU);c.fill();
      c.fillStyle='rgba(255,190,110,.3)';c.beginPath();c.ellipse(286,500,96,11,0,0,TAU);c.fill();c.fillStyle='rgba(255,204,128,.32)';c.beginPath();c.ellipse(290,499,52,6,0,0,TAU);c.fill()});
    veil(c,238,498,{id:74,dos:true,scale:1.15});c.restore();
    neige(c,t,.7);vign(c,.45)}
  /* ------------------------------------------------ 5 : à l'aube, vers la côte ------------------------------------------------ */
  const HA=282,PH5={pal:['#33294c','#5b4a6c','#c79a94'],rim:'#ffd9b0',jo:'#2a2044',lis:'255,220,184',s:-1,nu:1,toit:['#2c2346','#4c3e60','#a87f88'],boisJ:'#4a3a4c',fer:'#8a6a70'},MER5={n:'mer',y:HA,x:730,a:40,tons:['#2b3368','#7c6f9e','#ffd9b8'],k0:.8,k1:.16,lis:'255,226,200',or:'#fff0cc'};
  function oAube(c,p,t,s,veil){CK.scene('o5');const z=1.1-.1*ez(p),SO=[730,HA+30-62*ez(p),46];
    CK.plan(c,z,480,290,.5,c=>{CK.put(c,'ciel',[XA,-80,XB,HA+30],c=>{cielAube(c,HA,null,30);colGlow(c,730,HA,360,'255,214,150',.5);nue(c,240,126,460,34,12,'228,170,172','112,100,148');nue(c,960,88,380,32,22,'248,188,168','122,108,152');nue(c,520,202,420,28,31,'255,222,184','190,142,160');nue(c,60,228,340,26,37,'255,210,182','176,136,162');nue(c,1000,214,300,26,41,'255,230,190','206,154,158')});
      c.save();c.beginPath();c.rect(XA,-80,XW,HA+81);c.clip();c.fillStyle='rgba(255,226,170,.28)';c.beginPath();c.arc(SO[0],SO[1],82,0,TAU);c.fill();c.fillStyle='rgba(255,232,184,.4)';c.beginPath();c.arc(SO[0],SO[1],62,0,TAU);c.fill();c.fillStyle=lg(c,0,SO[1]-46,0,SO[1]+46,[[0,'#fffbe8'],[.6,'#ffe9b4'],[1,'#ffc986']]);c.beginPath();c.arc(SO[0],SO[1],46,0,TAU);c.fill();c.restore();if(!reduce)oiseaux(c,DK.T.p3.birds,t,'rgba(60,46,92,.85)')});
    c.save();cam(c,z,480,290);
    /* la même mer, à l'aube : chemin d'or sous le soleil */
    mer4(c,t,MER5,540,1.2);
    CK.put(c,'cote',[XA,230,XB,660],c=>{
      /* le phare au large : silhouette sombre, rien ne l'annonce */
      c.save();c.translate(846,HA+3);c.rotate(.12);c.scale(.104,.104);LB.phare(c,PH5);c.restore();LB.recif(c,847,HA+4.5,21,6,14,PH5.toit,PH5.lis,-1,0,null,0);
      /* caps successifs, falaises tournées vers le soleil */
const RO=(x,y,k)=>mont(c,x,y-23*k,40*k,29*k,x*3|0,[1100,250],{sh:'#54467a',mo:'#8a6c8e',lit:'#f0b49e',ns:'#8a7cae',nm6:'#d8bcca',nl:'#fff0e2',rim:'rgba(255,236,214,.8)'},.3);
      CK.crete(c,[[XA,254],[-90,246],[40,250],[130,258],[215,268],[285,284],[312,293]],['#f2c9b8','#b592ae','#8f7aa4','rgba(255,240,226,.12)','rgba(80,60,120,.12)'],31,1,294,'rgba(255,246,234,.9)');CK.foret(c,-120,190,258,17,11,33,1,'#6f5f8c','rgba(255,220,200,.7)');for(let i=0;i<7;i++)RO(210+i*17,291,.3+(i%3)*.12);
      c.fillStyle=lg(c,0,262,0,300,[[0,'rgba(248,196,176,0)'],[1,'rgba(248,196,176,.55)']]);c.globalCompositeOperation='source-atop';c.fillRect(XA,262,510,33);c.globalCompositeOperation='source-over';
      const HA5=CK.crete(c,[[XA,300],[-70,290],[60,290],[170,304],[280,322],[380,338],[470,362],[540,388],[590,420],[628,452],[650,472]],['#f0b9a6','#94779f','#5f5189','rgba(255,232,214,.13)','rgba(48,36,88,.15)'],57,1,474,'rgba(255,240,224,.95)');pre(c,HA5,[XA,300,600,440],150,59,.6,['rgba(120,84,130,.1)','#7a628e','#ffe0cc','rgba(255,232,214,.5)','rgba(110,80,130,.4)']);
      pins(c,XA,90,300,38,14,71,1,['#352b54','#5a4a74','#f0b4a4']);CK.foret(c,170,420,x=>312+(x-170)*.18,25,17,73,1,'#4b3f6c','rgba(255,206,186,.8)');[[606,440,.62],[624,452,.9],[652,462,.7],[676,462,.42]].forEach(q=>RO(...q));
      for(const [x,y,w] of [[640,464,70],[684,466,40]]){c.fillStyle='rgba(255,240,228,.7)';c.beginPath();c.ellipse(x,y,w*.6,2.4,0,0,TAU);c.fill()}
      /* le pré : la neige s'y retire, l'herbe prend l'or rasant */
      const G=new Path2D('M-190 344L-100 350Q110 350 240 398Q420 450 640 460Q820 476 1150 536V660H-190Z');c.fillStyle=lg(c,0,350,0,560,[[0,'#6c5a84'],[.5,'#453a68'],[1,'#241d48']]);c.fill(G);c.save();c.clip(G);B(c,G,[XA,346,XW,240],300,'rgba(255,200,166,.12)',44,.22,34,3.4);B(c,G,[XA,346,XW,240],280,'rgba(22,14,54,.18)',45,.2,44,5);
      c.strokeStyle='#9c7f98';c.lineWidth=12;c.stroke(G);c.strokeStyle='#ffd2b4';c.lineWidth=3.4;c.stroke(G);
      [[-90,388,2,.7],[70,500,2.6,.9],[-120,478,2.2,.8],[330,488,1.7,.6]].forEach(([x,y,k,h])=>{c.save();c.translate(x,y);c.scale(-k,h);congere(c,JOUR);c.restore()});
      pre(c,G,[XA,360,XB,560],330,58,1,HP);
      /* sentier : ruban de terre qui s'élargit vers nous, ornières, bord éclairé */
      {const b=(a,q,cc,d,u)=>{const v=1-u;return v*v*v*a+3*v*v*u*q+3*v*u*u*cc+u*u*u*d},voie=(X,Y)=>{const L=[];for(let i=0;i<=6;i++){const u=i/6,q=[b(...X,u),b(...Y,u)];if(i%2){const [x0,y0]=[b(...X,u-1/6),b(...Y,u-1/6)],[x1,y1]=[b(...X,u+1/6),b(...Y,u+1/6)];L.push([2*q[0]-(x0+x1)/2,2*q[1]-(y0+y1)/2])}else L.push(q)}return L};
        CK.route(c,voie([-20,180,250,420],[366,392,430,446]),7,17,45);CK.route(c,voie([420,560,700,900],[446,458,490,650]),17,64,49)}
      /* pierres levées, bornes du chemin */
      [[210,384,9],[372,428,12],[566,436,14]].forEach(([x,y,k])=>{poly(c,[[x-k*.5,y],[x-k*.42,y-k*1.7],[x+k*.1,y-k*2],[x+k*.5,y-k*1.5],[x+k*.56,y]],'#4b4070');poly(c,[[x+k*.1,y-k*2],[x+k*.5,y-k*1.5],[x+k*.56,y],[x+k*.16,y]],'#f0b8a2');coussin(c,x-k*.55,x+k*.6,y-k*1.75,k*.3,x,{cl:'#fff2ea',om:'#a594c0'});poly(c,[[x-k*.5,y],[x+k*.56,y],[x-k*2.2,y+k*.8],[x-k*3.6,y+k*.6]],'rgba(28,18,62,.35)')});
      c.restore();pins(c,-40,60,366,44,24,19,1,['#241c44','#443866','#e8aa9c']);pins(c,XA,-20,400,96,30,17,1,['#1a1436','#3a3058','#dc9c92'])});
    const b=(a,q,cc,d,u)=>{const v=1-u;return v*v*v*a+3*v*v*u*q+3*v*u*u*cc+u*u*u*d},x=b(20,180,250,420,.12+.86*s),y=b(372,392,430,446,.12+.86*s),k=.62+.34*s;
    poly(c,[[x-10*k,y+1],[x+14*k,y+1],[x-60*k,y+13*k],[x-128*k,y+17*k],[x-118*k,y+10*k],[x-60*k,y+6*k]],'rgba(28,18,62,.45)');
    veil(c,x,y,{scale:k,glow:.45});
    /* herbes hautes au premier plan, elles ploient au vent du large */
    for(let i=0;i<34;i++){const r=rnd(300+i),gx=XA+r()*XW,gy=486+r()*66+(gx>640?16:0),h=12+r()*16;for(let j=-2;j<=2;j++){const w=Math.sin(t*1.5+gx*.02+j)*4,ex=gx+j*6+w;c.strokeStyle=j>0?'#e2a690':'#2c2450';c.lineWidth=j>0?1.4:2.2;c.beginPath();c.moveTo(gx+j*2.4,gy+8);c.quadraticCurveTo(gx+j*3.6,gy-h*.4,ex,gy-h);c.stroke()}}
    c.restore();vign(c,.34)}
  /* ------------------------------------------------ 6 : à suivre ------------------------------------------------ */
  function oSuite(c,p,t,lt,pose,apres){CK.scene('o6');
    CK.put(c,'eau',[XA,0,XB,540],c=>{c.fillStyle=lg(c,0,0,0,540,[[0,'#0f5a66'],[.16,'#0a3f50'],[.5,'#06273a'],[1,'#041624']]);c.fillRect(XA,0,XW,540);B(c,null,[XA,0,XW,200],50,'rgba(120,240,225,.04)',5,.03,220,12);B(c,null,[XA,160,XW,380],60,'rgba(0,8,20,.16)',6,.02,240,16)},.7);
    /* la lumière tombe de la surface en faisceaux qui se perdent en descendant (LB.matiere.rayon) */
    for(let i=0;i<6;i++){const x=30+i*176+Math.sin(t*.35+i*1.7)*26,w=16+(i*17)%22;LB.matiere.rayon(c,[x+40,-30],[x-120,430+40*(i%3)],w*.7,w*2.3,.2+.07*Math.sin(t*.6+i*2),t*.18+i,'claire',{perdu:1})}
    CK.put(c,'ruines',[XA,250,XB,540],c=>{ /* la ville noyée, trois profondeurs */
      const Z=2.5,EAU=v=>({pal:v?['#04202c','#0f4654','#3a8f94']:['#051c2a','#0b3646','#1d626e'],lis:'150,236,222',nuit:'2,14,26'}),taille=(P,k,o,q,g)=>{const f=(u,v)=>[0,1].map(e=>((P[3][e]*(1-u)+P[2][e]*u)*(1-v)+(P[0][e]*(1-u)+P[1][e]*u)*v)*Z);LB.pierre(c,f,Math.max(7,Math.hypot(P[1][0]-P[0][0],P[1][1]-P[0][1])*Z),Math.max(7,Math.hypot(P[3][0]-P[0][0],P[3][1]-P[0][1])*Z),k,q,g||-1,o)},pose=(fn,x,y,s,r)=>{c.save();c.translate(x,y);c.rotate(r||0);c.scale(s/Z,s/Z);fn();c.restore()},
      /* une porte noyée : assises de vraies pierres, claveaux, un angle déjà tombé ; dessous, le noir de l'ouverture */
      arc=(x,y,s,sd)=>pose(()=>{const q=rnd(sd),o=EAU(0),R=33,yc=-52,bord=y=>y>yc?R:Math.sqrt(Math.max(0,R*R-(y-yc)*(y-yc)));c.fillStyle='rgba(2,14,24,.6)';c.beginPath();c.moveTo(-R*Z,0);c.lineTo(-R*Z,yc*Z);c.arc(0,yc*Z,R*Z,PI_,0);c.lineTo(R*Z,0);c.fill();
        for(let j=0;j<9;j++){const y1=-j*13,y0=y1-12.4,hb=bord((y0+y1)/2)+(y0<yc-R-11?-1e3:(y1<=yc?11:0));for(let X=-60+(j%2?-5:0);X<58;){const l=15+9*q(),a=Math.max(-60,X),b=Math.min(60,X+l);X+=l+.6;if(b-a<4)continue;if(j>6&&(sd%2?a:-b)>14+16*q()-(j-7)*18)continue;for(const [u,v] of hb<0?[[a,b]]:[[a,Math.min(b,-hb)],[Math.max(a,hb),b]])if(v-u>3)taille([[u,y0],[v,y0],[v,y1],[u,y1]],.36+.06*j/9+.22*q()+(u<-40?.12:0),o,q)}}
        for(let i=0;i<9;i++){const a=PI_+i/9*PI_+.02,b=PI_+(i+1)/9*PI_-.02,p=(g,r)=>[Math.cos(g)*r,yc+Math.sin(g)*r],r1=R+10+(i===4?3:0);taille([p(a,r1),p(b,r1),p(b,R),p(a,R)],.5+.16*q(),o,q)}},x,y,s),PI_=Math.PI,
      /* une colonne : ses tambours, son chapiteau, sa base */
      col=(x,y,h,w,inc,v,sd)=>pose(()=>{const q=rnd(sd),o=EAU(v);for(let k=0,Y=-w*.4;Y>-h+w*.6;k++){const e=Math.min(w*(.9+.4*q()),Y+h);for(let i=0;i<3;i++){const a=[-.5,-.2,.24,.5];taille([[a[i]*w,Y-e+.6],[a[i+1]*w,Y-e+.6],[a[i+1]*w,Y],[a[i]*w,Y]],[.66,.46,.24][i]+.1*q(),o,q)}Y-=e}
        taille([[-w*.82,-h-w*.36],[w*.6,-h-w*.36+4*q()],[w*.8,-h+w*.1],[-w*.78,-h+w*.1]],.62,o,q);taille([[-w*.72,-w*.42],[w*.72,-w*.42],[w*.84,2],[-w*.84,2]],.42,o,q)},x,y,1,inc);
      arc(110,470,.9,3);arc(250,476,.7,8);arc(760,474,.86,12);col(880,480,110,17,.06,0,21);col(-60,480,120,18,0,0,22);col(1040,480,130,18,-.05,0,23);c.fillStyle=lg(c,0,380,0,500,[[0,'rgba(10,70,84,0)'],[1,'rgba(10,70,84,.7)']]);c.fillRect(XA,380,XW,120);
      CK.crete(c,CK.onde(9,XA,XB,488,10,110),['#1c6470','#0b3a4a','#07293a','rgba(150,240,226,.07)','rgba(0,10,22,.2)'],9,-1,560,'rgba(120,220,210,.2)');col(196,502,96,24,-.05,1,24);col(660,506,66,26,.09,1,25);col(330,512,44,24,0,1,26);[[728,505,52,20,.05],[776,508,40,17,-.08],[806,512,24,13,.2]].forEach(([x,y,l,h,a],i)=>LB.pierre.bloc(c,i+1,x,y,a,l,h,EAU(1)));
      CK.crete(c,CK.onde(19,XA,XB,516,8,130),['#0f4654','#062434','#041826','rgba(130,230,216,.05)','rgba(0,8,18,.2)'],19,-1,560,'rgba(110,210,200,.18)')});
    /* algues */
    for(let i=0;i<22;i++){const r=rnd(400+i),x=XA+r()*XW,y=520+r()*20,h=34+r()*60;if(x>390&&x<570)continue;for(let j=-1;j<=1;j++){const w=Math.sin(t*.8+x*.01+j)*10;c.strokeStyle=j?'#0a3b45':'#17626a';c.lineWidth=j?4:2.6;c.lineCap='round';c.beginPath();c.moveTo(x+j*5,y);c.bezierCurveTo(x+j*7-w*.4,y-h*.4,x+j*9+w,y-h*.6,x+j*8+w*1.4,y-h*(1-.2*Math.abs(j)));c.stroke()}}
    /* la cloche descend dans le silence, sa chaîne rompue la suit */
    const [yb,a]=pose;const e=CK.spr('clo',200,200,c=>{c.save();c.translate(100-BELL[0],46-BELL[1]);const o=R;R={time:0};CL.cloche(c,0,1,CL.spCloche(['#0b2b3a','#114452','#1a5f66','#2a8078','#4aa58e','#7cc9a6','#c4f2d0','#e8fff2'],1),1);R=o;c.restore();c.globalCompositeOperation='source-atop';c.fillStyle='rgba(8,64,80,.34)';c.fillRect(0,0,200,200)},LB.dpr);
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
 function pierre(c,p,t,lt){CK.scene('o1');const S=statue(),h=S.rig.loin,HX=SX+h[0]*SS,HY=SY+h[1]*SS,u=ez((lt-1.7)/4.5),z=lp(3.3,1.04,u)-.04*ez((lt-6.4)/3),rf=reduce?0:raf(lt),pic_=1-.45*rf+.3*Math.max(0,sin(cl((lt-M1.vent-1.05)/.8)*PI));AUBE1.main=[HX,HY];
  c.save();cam(c,z,lp(HX+14,464,u),lp(HY-6,CK.legende()?329:292,u));
  /* la bourrasque couche les flammes vers la statue et emporte les braises */
  AUBE1.feu={vent:rf,h:pic_};SOMMET.draw(c,t,z,reduce?0:BEL3.sway(t),AUBE1);
  colGlow(c,FXF+30*rf,FYF-24,150*pic_,'255,170,84',.3);
  drawStatue(c,SX,SY,SS);
  /* la chaleur du feu vient border la pierre */
  LB.anneauNom(c,HX,HY,SS/C3);
  SOMMET.devant(c,AUBE1);
  {const a=Math.max(0,sin(t*1.3))**4,q=(5+11*a);if(a>.05){c.fillStyle='rgba(255,248,222,'+a+')';c.beginPath();for(let i=0;i<8;i++){const g=i/8*TAU+.2,d=i%2?q*.16:q;c.lineTo(HX-8+cos(g)*d,HY-13+sin(g)*d)}c.fill()}}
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
 function fleches(c,p,t,lt){const d=9.5,sc=ez(p/.72)*1530,trem=ez((p-.68)/.08),sec=reduce||!LB.access.get('shake')?0:trem*(p<.97?3.5:0);const cloche=i=>{const u=(p-AT[i])*d;return reduce||u<-.1?0:.62*sin(u*7.5)*Math.exp(-Math.max(0,u)*.22)*E_(u,-.1,.2)};oFleches(c,p,t,lt,d,cloche);if(reduce)return;
  c.save();c.beginPath();c.rect(XA,-20,XW,512);c.clip();c.translate(sin(t*61)*sec-sc,cos(t*53)*sec);
  /* la neige se perd dans la mer de nuages, elle n'y est pas coupée */const fond=y=>cl((484-y)/46);
  SP.forEach(([x,top,w],i)=>{if(x-sc<XA-260||x-sc>XB+260)return;const Y=pied(top,w),s=sc3(top,w),by=Y-8*s,u=(p-AT[i])*d,r=rnd(700+i);
   /* la neige du toit part en poudre, puis tombe le long de la tour */
   if(u>0&&u<2.4){const N=[];for(let k=0;k<34;k++){const sd=r()<.5?-1:1,q=r(),h=r(),v=u-h*.25;if(v<=0)continue;const y=by-(176-46*q)*s+150*v*v+20*v,X_=x+sd*(4+18*q)*s+sd*v*(14+34*h),g=(1.2+2.8*r())*(1-v/2.6)*fond(y);if(g<.2||y>Y+40)continue;N.push([X_,y,g*(k%4?1.5:2.3)*(1-v/2.6),k])}LB.matiere.paquets(c,'neige',N,.72,1-ez((u-1.5)/.9))}
   /* coulées : deux langues de neige descendent les flancs */
   const a=(p-.7)*d;if(a>0)for(const sd of [-1,1]){const l=E_(a,.2*(sd+1)*.5,1.5),N=[];for(let k=0;k<18;k++){const v=l*(.25+.75*k/17),j=sin(k*3.1+t*9)*3,X_=x+sd*(w*2.4+v*w*6.2)+j,y=Y+w*1.2+v*w*8.6+j*.6,g=(3+w*.42*r())*(.5+.7*v)*Math.min(1,l*3)*fond(y);N.push([X_,y,g*1.25,k+(sd+1)*20])}LB.matiere.paquets(c,'neige',N,.72,Math.min(1,a*4),2)}});
  c.restore()}
 /* ---- 4 : il appelle avec sa lanterne, le Phare répond, puis une ombre passe sous l'eau et l'éteint ---- */
 const M4={arrive:1.5,ombre:2.2,eteint:4.9};
 function phare(c,p,t,lt){const ombre=c=>{const u=(lt-M4.ombre)/3.6;if(u<=0||u>1.5)return;const x=lp(1080,640,1-Math.pow(1-cl(u),1.8)),y=HZ+48-14*cl(u),k=Math.min(1,u*3)*(1-ez((u-1.05)/.4)),l=170+70*cl(u);
   /* l'ombre : un dos immense, sous la surface ; la houle se creuse au-dessus */
   c.save();c.globalAlpha=k;{const h=(15+8*cl(u))/l;c.save();c.translate(x,y);c.scale(1,h);const g=c.createRadialGradient(0,0,l*.1,0,0,l*1.08);g.addColorStop(0,'rgba(3,6,22,.86)');g.addColorStop(.5,'rgba(4,8,26,.66)');g.addColorStop(.8,'rgba(6,12,34,.34)');g.addColorStop(1,'rgba(6,12,34,0)');c.fillStyle=g;c.beginPath();for(let i=0;i<=30;i++){const a=i/30*TAU;c.lineTo(cos(a)*l*1.04*(1+.05*sin(a*3+t)),sin(a)*l*1.04*(1+.09*sin(a*5-t*1.4)))}c.fill();c.restore()}
   /* l'eau s'ouvre devant son dos : des lames rompues, pas des cercles */for(let i=0;i<4;i++){const a=(t*.35+i/4)%1,R=l*(.72+.5*a),H=(13+15*a);c.globalAlpha=k*Math.sin(PI*a)*.6;c.fillStyle='#c4d8f4';for(let j=0;j<9;j++){const v=PI*(.1+.09*j)+.1*sin(i*3+j*5),X=x+cos(v)*R,Y=y-3+sin(v)*H,w=(9+6*sin(j*7+i*2))*(1.2-a*.5);c.beginPath();c.moveTo(X-w,Y+.3*cos(v)*w*.3);c.quadraticCurveTo(X,Y-1.7*(1-a)-.5,X+w,Y-.3*cos(v)*w*.3);c.quadraticCurveTo(X,Y+.7,X-w,Y+.3*cos(v)*w*.3);c.fill()}}
   /* longs bras qui remontent vers l'écueil, à fleur d'eau */
   c.globalAlpha=k*.75;c.fillStyle='#070d26';for(let i=0;i<3;i++){const e=ez((lt-3.7-i*.22)/1.1);if(e<=0)continue;const x0=x+40+i*34,A=[x0+60,y+6+i*5],Q_=[x0,y-10+i*6],Z_=[lp(x0+40,638+i*22,e),lp(y+4,HZ+20+i*3,e)+3*sin(t*2+i)],H=[],B_=[];for(let j=0;j<=14;j++){const q=j/14,m=1-q,w=(3.4-i*.5)*(1-q*.85)*Math.min(1,.3+q*5),o=1.6*sin(q*9-t*3+i)*q;H.push([m*m*A[0]+2*m*q*Q_[0]+q*q*Z_[0],m*m*A[1]+2*m*q*Q_[1]+q*q*Z_[1]-w+o]);B_.unshift([H[j][0],H[j][1]+w*1.7])}[...H,...B_].forEach((p,j)=>j?c.lineTo(...p):(c.beginPath(),c.moveTo(...p)));c.fill()}c.restore()};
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
  /* taille : la statue · prepare : les calques des deux premiers plans, un peu par image, avant que la mort du Colosse s'y fonde · reste : le dernier plan, qui vit encore dans l'arène sous la carte de fin */
  const FIL=SC.slice(0,-1).reduce((a,s)=>a+s.d,0),fixe=c=>{c.setTransform(dpr,0,0,dpr,0,0);c.globalAlpha=1};
  function reste(c,lt){const n=SC.length-1;fixe(c);c.save();PLANS[n](c,Math.min(1,lt/SC[n].d),FIL+lt,lt);c.restore()}
  const O=LB.cine.create({key:'outro',ecran:'cine',amorce:[()=>{statue()},[0,0],[0,3.85],[1,0],[1,3],[2,0],[2,.5],[2,1.45],[2,2.95],[3,0],[3,4],[4,0],[4,3],[5,0],[5,1],[5,3]],onStart:()=>{statue();SON.start()},onEnd:()=>{SON.stop();if(STAT)LB.mem.zero(STAT.cv);STAT=null;if(!R||!R.outro)CK.vide();LB.da.free()},scenes:SC.map((s,i)=>Object.assign({draw:(p,t,lt,st,c)=>PLANS[i](c,p,t,lt)},s))});
  return Object.assign(O,{taille:statue,reste});
})();
