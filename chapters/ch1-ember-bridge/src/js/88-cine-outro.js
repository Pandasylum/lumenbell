/* Outro de la vraie fin : le lore après la bataille, jusqu'au lien avec Silent Bells. Rejouable depuis le menu une fois débloquée.
   Nouvelle direction artistique (maquette docs/decisions/da/ch1-intro-outro.js, décision 2026-11-28-ch1-intro-outro.md) : mêmes six plans, mêmes durées.
   Aides de dessin communes : DA (80-cine-intro.js). La statue est calculée une seule fois (au lancement de l'outro), les calques une seule fois. */
const OUTRO=(()=>{
  const cx=LB.cine.mount().cx;   /* cadre commun LB.cine (shared/js/24-cine.js) ; pas de drapeau : rejouée depuis le menu */
  const {TAU,cl,ez,lp,rn,mk,lg,glow,rect,poly,path,brush,ridge,mist,stars,moon,snow,vign,village,cam}=DA;
  const SC=[
    {d:9.5,en:"The great bell has fallen silent. Atop the Bell Tower, the Ember Colossus is now only a statue of black stone, kneeling before the bell. Lit by the Watcher, the beacon now keeps watch over him.",fr:"La grande cloche s'est tue. Au sommet du Clocher, le Colosse de braise n'est plus qu'une statue de pierre noire, à genoux face à la cloche. Allumé par le Veilleur, le fanal veille désormais sur lui."},
    {d:6.5,en:"In the valleys, the villages are still asleep. They will never know what was at stake that night, above their roofs.",fr:"Dans les vallées, les villages dorment encore. Ils ne sauront jamais ce qui s'est joué cette nuit au-dessus de leurs toits."},
    {d:9.5,en:"One by one, the Bound Spires answered the call. From peak to peak, their bells carried the news across the mountains, and beneath every tower, the stone trembled.",fr:"Une à une, les Flèches liées ont répondu à l'appel. De sommet en sommet, leurs cloches ont porté la nouvelle à travers les montagnes, et sous chaque tour, la pierre a tremblé."},
    {d:8,en:"Every bell answered. Every one but one. Far out at sea, the Drowned Lighthouse stayed silent, as if the depths had imposed silence on it.",fr:"Toutes les cloches ont répondu. Toutes, sauf une. Au large, le Phare Noyé est resté muet, comme si les profondeurs lui avaient imposé le silence."},
    {d:6,en:"At dawn, lantern in hand, the Watcher set out for the coast.",fr:"À l'aube, lanterne à la main, le Veilleur s'est mis en route vers la côte."},
    {d:7,col:LB.CH_COL[2],en:"Chapter II · Silent Bells. To be continued.",fr:"Chapitre II · Silent Bells. À suivre."}
  ];
const KD=58;
const PIERRE={...K3_DOS,tombe:1,kneel:1,drop:KD,lean:-.17,tete:.85,off:[-32,94],nn:[-50,-4],plie:0,sx:1,dF:0,dN:0,jaw:0,eteint:.55,fissure:.1,flash:0,rage:0,brise:true};
let STAT=null;
function statue(){if(STAT)return STAT;const B=3,e=mk(720*B,570*B),x=e.getContext('2d');x.setTransform(B,0,0,B,420*B,440*B);
  const rig=COLOSSE.draw(x,{...PIERRE,t:3,warm:.05,out:1,kdk:KD,sansMarteau:true,sag:20,ham:{P:[94,-256],a:-62,g:50,wN:0,wF:0,s:1,r:1},
    back:ap=>{const g=new DOMMatrix().translate(0,-124+PIERRE.drop).rotate(PIERRE.lean*180/Math.PI).translate(0,124);for(const sd of [-1,1]){x.save();const q=g.transformPoint(new DOMPoint(sd*34,-238));x.translate(q.x,q.y);x.scale(sd,1);x.rotate(.14+(sd>0?.5:.62));const k=sd>0?.66:.68;x.scale(k,k*.9);x.drawImage(COLOSSE.aile(sd<0,true),-20,-200,420,280);x.restore()}}});
  const g=mk(e.width,e.height),y=g.getContext('2d');y.filter='grayscale(1) brightness(1.18) contrast(1.02)';y.drawImage(e,0,0);y.filter='none';
  y.globalCompositeOperation='source-atop';y.fillStyle='rgba(120,130,175,.2)';y.fillRect(0,0,g.width,g.height);
  /* liseré chaud côté fanal */
  y.fillStyle=lg(y,0,0,g.width*.62,0,[[0,'rgba(255,170,90,.35)'],[1,'rgba(255,170,90,0)']]);y.fillRect(0,0,g.width,g.height);
  STAT={cv:g,B,main:rig.na?rig.fa.W:[0,0],rig};return STAT}
function drawStatue(c,x,y,s){const S=statue();c.save();c.translate(x,y);c.scale(s,s);c.drawImage(S.cv,-420,-440,720,570);c.restore()}
function anneau(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.lineWidth=9;c.strokeStyle='#0d0718';c.beginPath();c.ellipse(0,0,19,12,-.2,0,TAU);c.stroke();c.lineWidth=5;c.strokeStyle='#b7a6bc';c.stroke();c.lineWidth=1.6;c.strokeStyle='#fff0c8';c.beginPath();c.ellipse(0,0,19,12,-.2,3.4,5.6);c.stroke();
  c.strokeStyle='#3a2a44';c.lineWidth=1.2;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(i*4,9);c.lineTo(i*4+2,13);c.stroke()}glow(c,0,0,40,'255,226,150',.4);c.restore()}
function flamme(c,x,y,t,s){glow(c,x,y-14*s,150*s,'255,180,90',.6+.05*Math.sin(t*9));[[1,'#e9761f'],[.68,'#ffb84a'],[.38,'#fff0b8']].forEach(([k,col])=>{const w=17*k*s,h=52*k*s*(1+.12*Math.sin(t*11+k*7)),q=Math.sin(t*8)*4*k*s;poly(c,[[x-w,y-h*.22],[x-w*.55,y-h*.62],[x+q,y-h],[x+w*.6,y-h*.55],[x+w,y-h*.22],[x+w*.5,y],[x-w*.5,y]],col)})}
const aube=(c,k)=>{rect(c,-200,-200,1360,940,lg(c,0,-20,0,440,[[0,'#232c55'],[.45,'#565884'],[.74,'#a4849c'],[1,'#ecb89a']]))};
/* la cloche du Clocher (dessin commun BEL3), balancée par le vent et son battant comme en P3 : une horloge est prêtée le temps du tracé */
function bellSwing(c,t){const o=R;R={time:t};BEL3.bell(c,reduce?0:BEL3.sway(t));R=o}
/* 1 : la pierre au matin */
function oStatue(c,p,t){
  const S=statue(),SX=600,SY=452,SS=1.16,h=S.rig.fa.W,HX=SX+h[0]*SS,HY=SY+h[1]*SS;
  const u=ez((p-.36)/.56),z=lp(3.3,1,u);
  c.save();cam(c,z,lp(HX+14,470,u),lp(HY-6,292,u),480,270);
  aube(c);stars(c,t,50,150,6,.5);glow(c,820,372,360,'255,200,150',.6);
  ridge(c,360,28,91,'#8a7394');mist(c,376,44,'228,190,204',.6,t*8,1);ridge(c,404,20,97,'#5a4c72');mist(c,422,40,'170,150,190',.7,-t*9,2);ridge(c,452,10,103,'#2c2748');
  rect(c,-100,SY,1160,300,lg(c,0,SY,0,560,[[0,'#3a3860'],[1,'#12102a']]));rect(c,-100,SY,1160,4,'#dfe4f6');
  for(let x=-20;x<1000;x+=74){rect(c,x,SY+16,40,30,'rgba(14,10,34,.6)');rect(c,x,SY+16,40,2,'rgba(214,220,250,.45)')}
  /* le beffroi du Clocher (calque du jeu) et la cloche, en amorce */
  c.save();c.beginPath();c.rect(-100,-100,1160,SY+100);c.clip();c.translate(306,78);c.scale(1.5,1.5);c.translate(-398,-108);BEL3.beffroi(c);c.restore();
  c.save();c.translate(306,78);c.scale(1.5,1.5);c.translate(-BELL[0],-BELL[1]+18);bellSwing(c,t);c.restore();
  const F=[150,SY];path(c,`M${F[0]-10} ${F[1]}L${F[0]-6} ${F[1]-62}H${F[0]+6}L${F[0]+10} ${F[1]}Z M${F[0]-26} ${F[1]-80}H${F[0]+26}L${F[0]+14} ${F[1]-62}H${F[0]-14}Z`,'#1a1430');flamme(c,F[0],F[1]-78,t,1);
  c.fillStyle='rgba(10,6,24,.5)';c.beginPath();c.ellipse(SX,SY+3,170,7,0,0,TAU);c.fill();
  drawStatue(c,SX,SY,SS);anneau(c,HX-4,HY+4,.9);
  /* neige posée au pied de la pierre */
  for(const [x,w,hh] of [[SX-170,56,7],[SX-40,90,10],[SX+110,70,9]]){c.fillStyle='#e6e9f8';c.beginPath();c.ellipse(x,SY+2,w,hh,0,Math.PI,0);c.fill()}
  glow(c,HX+6,HY-6,16+6*Math.sin(t*2.4),'255,240,200',.5*Math.max(0,Math.sin(t*1.3))**4);
  c.restore();snow(c,t,.9);vign(c,.45);
}
/* 2 : les vallées dorment, le Clocher minuscule au-dessus */
function oVal(c,p,t){
  c.save();cam(c,1.14-.1*ez(p),480+30*(.5-p),300+16*p,480,270);
  aube(c);moon(c,170,96,34,['#f2e6e0','#d8c2cc','#b49cb8'],'230,200,220');
  ridge(c,214,34,111,'#8f7898');
  /* le Clocher, sur son sommet, avec sa petite lumière */
  poly(c,[[540,300],[640,166],[668,150],[694,168],[800,300]],'#6a5880');rect(c,654,112,26,42,'#3a3058');poly(c,[[648,113],[667,82],[686,113]],'#3a3058');rect(c,661,122,12,17,'#2a2244');glow(c,667,131,22,'255,200,110',.85+.1*Math.sin(t*5));rect(c,665,129,4,5,'#ffe9a8');
  mist(c,256,52,'232,196,208',.7,t*6,1);ridge(c,300,26,117,'#66547c');mist(c,330,40,'200,170,200',.65,-t*8,2);
  ridge(c,360,16,121,'#453a62');village(c,232,392,13,23,t,1.2,.8);village(c,700,380,11,29,t,1,.6);
  mist(c,420,34,'170,150,190',.55,t*10,3);ridge(c,446,18,127,'#2a2446');village(c,455,490,10,31,t,1.7,1);
  mist(c,520,40,'120,100,150',.5,-t*12,4);c.restore();snow(c,t,.35);vign(c,.45);
}
/* 3 : de sommet en sommet, les Flèches répondent, la pierre tremble */
const SPIRES=[[300,250,13],[720,196,17],[1150,262,11],[1580,180,19],[2010,236,14]];
function fleche(c,x,top,w,lit,t){const M=new Path2D(`M${x-w*11} 560L${x-w*8} ${top+w*22}L${x-w*6.4} ${top+w*20}L${x-w*4.6} ${top+w*13}L${x-w*2.6} ${top+w*10.6}L${x+w*2.8} ${top+w*10.2}L${x+w*4} ${top+w*14}L${x+w*5.8} ${top+w*15.5}L${x+w*8} ${top+w*23}L${x+w*12} 560Z`);c.fillStyle='#2c2348';c.fill(M);brush(c,M,[x-w*10,top+w*10,w*22,330],70,'rgba(190,170,230,.2)',w*3,1.3,34,4);brush(c,M,[x-w*10,top+w*10,w*22,330],40,'rgba(8,4,24,.55)',w*5,1.9,44,6);rect(c,x-w*2.6,top+w*10.5,w*5.4,3,'rgba(220,226,255,.6)');
  path(c,`M${x-w*1.5} ${top+w*11}L${x-w} ${top+w*4}L${x-w*1.5} ${top+w*3.6}L${x-w*.7} ${top+w*2.6}Q${x-w*.2} ${top+w} ${x} ${top-w*1.4}Q${x+w*.2} ${top+w} ${x+w*.7} ${top+w*2.6}L${x+w*1.5} ${top+w*3.6}L${x+w} ${top+w*4}L${x+w*1.5} ${top+w*11}Z`,'#1a1432');
  if(lit>0){glow(c,x,top+w*5,w*9,'255,214,130',.9*lit);rect(c,x-w*.3,top+w*4.2,w*.6,w*1.6,'#fff3c8')}else rect(c,x-w*.3,top+w*4.2,w*.6,w*1.6,'#3a3050')}
function oFleches(c,p,t,lt,d){
  const trem=ez((p-.68)/.08),sec=reduce?0:trem*(p<.97?3.5:0);
  c.save();c.translate(Math.sin(t*61)*sec,Math.cos(t*53)*sec);
  const sc=ez(p/.72)*1530;
  rect(c,-20,-20,1000,580,lg(c,0,0,0,440,[[0,'#10183c'],[.5,'#33346a'],[.8,'#6a5282'],[1,'#b8808e']]));
  stars(c,t,110,220,12,.8);moon(c,790-sc*.05,100,48,['#f0e4f4','#cfb8d8','#a88cb4'],'220,200,235');
  c.save();c.translate(-sc*.2,0);ridge(c,290,40,131,'#6a5486',1500);c.restore();mist(c,330,60,'200,170,210',.55,-sc*.4+t*6,1);
  c.save();c.translate(-sc*.45,0);ridge(c,372,34,137,'#463a66',2000);c.restore();mist(c,390,46,'170,150,200',.6,-sc*.7,2);
  c.save();c.translate(-sc,0);SPIRES.forEach(([x,top,w],i)=>{const at=[.05,.13,.30,.46,.62][i],a=ez((p-at)/.06);fleche(c,x,top,w,a,t);
    const v=(p-at)*d/1.6;if(v>0&&v<1)for(let k=0;k<2;k++){const vv=v-k*.18;if(vv>0){c.strokeStyle=`rgba(255,230,170,${.7*(1-vv)})`;c.lineWidth=3*(1-vv)+1;c.beginPath();c.arc(x,top+w*5,44+130*vv,0,TAU);c.stroke()}}
    /* la pierre tremble au pied de la tour */
    if(trem>0){const r=rn(200+i);for(let k=0;k<16;k++){const u=(t*(.7+r()*.8)+r())%1,xx=x+(r()-.5)*w*11,yy=top+w*12+r()*60;rect(c,xx+Math.sin(t*30+k)*2,yy+u*u*130,3+r()*7,3+r()*5,`rgba(214,196,235,${trem*(1-u*u)})`)}
      glow(c,x,top+w*17,w*7,'255,120,45',trem*(.22+.14*Math.sin(t*7+i)))}});
  c.restore();
  mist(c,470,60,'140,120,180',.75,-sc*1.1+t*12,3);c.fillStyle=lg(c,0,460,0,560,[[0,'rgba(24,18,48,0)'],[1,'#100c24']]);c.fillRect(-20,460,1000,100);
  c.restore();vign(c,.55);
}
/* 4 : au large, le Phare reste muet */
function oPhare(c,p,t){
  const HZ=318,u=ez(p/.9);
  c.save();cam(c,1+.55*u,lp(480,600,u),lp(270,300,u),480,270);
  rect(c,-100,-100,1160,HZ+100,lg(c,0,0,0,HZ,[[0,'#080e24'],[.55,'#1e2a50'],[.85,'#3a4a68'],[1,'#6a7488']]));
  stars(c,t,80,180,14,.6);moon(c,196,92,30,['#e8eef8','#c0cce0','#98a8c4'],'170,200,230');
  mist(c,HZ-26,38,'110,130,160',.7,t*6,1);
  rect(c,-100,HZ,1160,360,lg(c,0,HZ,0,540,[[0,'#2a3a5a'],[.3,'#14203c'],[1,'#050914']]));
  const r=rn(66);c.lineCap='round';for(let i=0;i<170;i++){const k=r(),y=HZ+4+k*k*230,l=8+k*60,x=((r()*1200+t*(5+k*22))%1200)-120;c.strokeStyle=`rgba(190,210,240,${.05+.1*r()})`;c.lineWidth=.8+k*2.4;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+l/2,y-2-k*3,x+l,y);c.stroke()}
  /* le phare : sa lampe faiblit puis s'éteint */
  const lamp=(1-ez((p-.4)/.42))*(Math.sin(t*5.2)>-.6?1:.35);
  c.save();c.translate(646,HZ+8);c.scale(1.15,1.15);c.rotate(.12);
  poly(c,[[-15,4],[-8,-86],[8,-86],[15,4]],'#0b1022');rect(c,-12,-95,24,9,'#0b1022');rect(c,-8,-112,16,17,'#141c36');poly(c,[[-12,-112],[0,-128],[12,-112]],'#0b1022');
  if(lamp>.02){glow(c,0,-103,74,'120,255,225',.8*lamp);rect(c,-5,-109,10,11,`rgba(190,255,240,${lamp})`)}rect(c,3,-86,2,86,'rgba(150,170,210,.35)');c.restore();
  if(lamp>.02){for(let i=0;i<16;i++)rect(c,628+Math.sin(t*3+i)*6-(14-i*.5)/2,HZ+14+i*7,14-i*.5,1.6,`rgba(120,255,225,${.35*lamp*(1-i/16)})`)}
  poly(c,[[590,HZ+14],[618,HZ-2],[640,HZ+8],[676,HZ+1],[706,HZ+14]],'#0b1022');
  mist(c,HZ+14,16,'130,150,185',.6,-t*7,2);c.restore();
  /* premier plan : le Veilleur de dos sur le parapet du Clocher */
  rect(c,-10,478,980,70,'#1b1c3a');for(let x=0;x<960;x+=110){rect(c,x+14,452,58,28,'#1b1c3a');rect(c,x+14,450,58,3,'rgba(224,232,255,.7)')}rect(c,0,477,960,3,'rgba(224,232,255,.5)');
  for(let x=0;x<960;x+=62)rect(c,x,508,2,40,'rgba(6,6,20,.7)');
  LB.drawWatcher(c,238,478,'idle',t,{id:74,ink:'#070a18',scale:1.15,lamp:.9+.1*Math.sin(t*3)});
  snow(c,t,.6);vign(c,.6);
}
/* 5 : à l'aube, vers la côte */
function oAube(c,p,t){
  const HZ=282,s=ez(p*1.02);
  c.save();cam(c,1.1-.1*ez(p),480,290,480,270);
  rect(c,-100,-100,1160,HZ+101,lg(c,0,0,0,HZ,[[0,'#2a3462'],[.45,'#6a6090'],[.75,'#c88a8a'],[1,'#ffd2a0']]));
  const sy=HZ+30-62*ez(p);glow(c,730,sy,330,'255,205,140',.75);c.save();c.beginPath();c.rect(-100,-100,1160,HZ+100);c.clip();moon(c,730,sy,46,['#fff6dc','#ffe0a8','#ffbc80'],'255,220,160');c.restore();
  mist(c,HZ-70,26,'255,196,170',.5,t*5,1);
  rect(c,-100,HZ,1160,300,lg(c,0,HZ,0,470,[[0,'#c89aa0'],[.25,'#6a6a94'],[1,'#2a3258']]));
  const r=rn(88);for(let i=0;i<90;i++){const y=HZ+3+r()*r()*150,w=8+r()*30,x=730+(r()-.5)*(60+(y-HZ)*2.2);rect(c,x-w/2+Math.sin(t*2+i)*3,y,w,1.4,`rgba(255,226,180,${.15+.4*r()*(1-(y-HZ)/170)})`)}
  /* la côte et le phare éteint au large */
  c.save();c.translate(846,HZ+3);c.rotate(.12);poly(c,[[-5,0],[-3,-30],[3,-30],[5,0]],'#3a3050');rect(c,-4,-36,8,6,'#3a3050');poly(c,[[-5,-36],[0,-43],[5,-36]],'#3a3050');c.restore();
  ridge(c,330,14,139,'rgba(88,72,112,.0)');
  path(c,'M-100 292Q90 276 210 320Q330 356 470 356Q560 366 600 398L520 600H-100Z','#4c3e66');
  mist(c,372,34,'214,170,190',.55,-t*8,2);
  const G1=new Path2D('M-100 356Q110 350 240 400Q420 452 640 462Q820 478 1060 540V640H-100Z');c.fillStyle=lg(c,0,350,0,540,[[0,'#332a50'],[1,'#12102a']]);c.fill(G1);
  brush(c,G1,[-60,350,1000,200],260,'rgba(255,190,160,.14)',44,.2,22,3);
  /* le sentier */
  c.strokeStyle='rgba(230,196,190,.35)';c.lineCap='round';c.lineWidth=13;c.beginPath();c.moveTo(20,372);c.bezierCurveTo(180,392,250,430,420,446);c.bezierCurveTo(520,456,590,450,640,466);c.stroke();
  const B=(a,b,cc,d,u)=>{const v=1-u;return v*v*v*a+3*v*v*u*b+3*v*u*u*cc+u*u*u*d};
  const x=B(20,180,250,420,.12+.86*s),y=B(372,392,430,446,.12+.86*s),k=.62+.34*s;
  c.fillStyle='rgba(12,8,26,.5)';c.beginPath();c.ellipse(x+4,y+2,30*k,4*k,0,0,TAU);c.fill();
  LB.drawWatcher(c,x,y,'walk',t,{id:75,scale:k,glow:.45});
  for(let i=0;i<26;i++){const rr=rn(300+i),gx=rr()*960,gy=440+rr()*110;c.strokeStyle='#17122c';c.lineWidth=2;for(let j=-2;j<=2;j++){c.beginPath();c.moveTo(gx+j*3,gy+8);c.quadraticCurveTo(gx+j*5,gy-6,gx+j*8+Math.sin(t*1.5+i)*3,gy-14);c.stroke()}}
  c.restore();vign(c,.42);
}
/* 6 : à suivre */
function oSuite(c,p,t,lt){
  rect(c,0,0,960,540,lg(c,0,0,0,540,[[0,'#02040c'],[.45,'#062030'],[1,'#07414a']]));
  c.save();c.globalCompositeOperation='screen';for(let i=0;i<6;i++){const x=140+i*140+Math.sin(t*.5+i)*30;poly(c,[[x,-20],[x+34,-20],[x-60+i*8,560],[x-170+i*8,560]],'rgba(70,200,190,.05)')}c.restore();
  const yb=lp(250,372,ez(lt/5));
  c.save();c.translate(480,yb);c.rotate(Math.sin(t*.8)*.11);c.scale(.82,.82);c.translate(-BELL[0],-BELL[1]-40);c.filter='brightness(.55) saturate(.6) hue-rotate(110deg)';BEL3.bell(c,0);c.restore();
  glow(c,480,yb+30,150,'110,255,225',.16+.1*Math.sin(t*2));
  const r=rn(121);for(let i=0;i<46;i++){const x=r()*960,u=(r()+t*(.04+r()*.07))%1,y=560-u*580;c.strokeStyle=`rgba(160,255,235,${.35*Math.sin(u*Math.PI)})`;c.lineWidth=1.2;c.beginPath();c.arc(x+Math.sin(t*1.4+i)*8,y,1.5+r()*3.5,0,TAU);c.stroke()}
  mist(c,530,70,'20,80,90',.7,t*10,3);vign(c,.55);
  LB.nextCard(c,lt,{n:2,name:'Silent Bells',col:LB.CH_COL[2]});
}
  const DRAW=[(p,t,lt,st,c)=>oStatue(c,p,t),(p,t,lt,st,c)=>oVal(c,p,t),(p,t,lt,st,c,d)=>oFleches(c,p,t,lt,d),(p,t,lt,st,c)=>oPhare(c,p,t),(p,t,lt,st,c)=>oAube(c,p,t),(p,t,lt,st,c)=>oSuite(c,p,t,lt)];
  /* bande-son : un seul fichier (sounds/musique-outro.mp3), du début à la fin ou à « Passer » (bandeSon : 64-music.js) */
  const SON=bandeSon('musique-outro');
  return LB.cine.create({key:'outro',onStart:()=>{statue();BEL3.build();SON.start()},onEnd:()=>{SON.stop();STAT=null;LB.da.free()},scenes:SC.map((s,i)=>Object.assign({draw:(p,t,lt,st,c)=>DRAW[i](p,t,lt,st,c,s.d)},s))});
})();
