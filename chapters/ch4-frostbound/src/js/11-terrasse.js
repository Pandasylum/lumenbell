/* ---------- P1D : la terrasse de la tour IV (planche docs/planches/c4-p1-da.html) ----------
   La lune se lève derrière la rambarde, à droite : elle éclaire la mer de nuages, les dalles, le dos des Frères. La lanterne du Veilleur est la seule chaleur.
   Vraie fuite : ce qui est posé au sol glisse à la vitesse de son rang (PX), les pieds ne patinent pas. La terrasse est sans fin : lointains et rambarde sont des bandes qui se répètent.
   Chaque pièce est cuite à son premier usage (Q) ; P1D.prepare() en cuit une par appel, d'avance, pour que l'entrée en phase n'attende rien. */
const P1D=(()=>{
const {E,R,T,V,TAU,cl,lp,rn,lg,poly,B,ramp,ligne,brise,forme,rangs,neige,glacons,pic,tour,voile}=K4;
const LU=[668,172,146],VP=[480,246],Y0=404,YA=366,YF=466,SA=(YA-VP[1])/(Y0-VP[1]),SF=(YF-VP[1])/(Y0-VP[1]);
const S=y=>(y-VP[1])/(Y0-VP[1]),PX=(u,y)=>VP[0]+(u-VP[0])*S(y);      /* u : place à l'écran au rang Y0 */
const PB=1240,PF=1180;                                       /* périodes des bandes cuites : rambarde, face avant */
const kMax=()=>Math.min(LB.dpr,2),kLoin=()=>Math.min(1.5,kMax());
const PL=1472,PN=1300;                                                  /* périodes des lointains (cimes, tours) et de la mer de nuages */
function ciel(){const L=LU;return LB.cacheLayer(960+2*E,400,c=>{c.translate(E,0);const r=rn(5),X0=-E,W2=960+2*E;
  c.fillStyle=lg(c,0,0,0,384,[[0,'#07102e'],[.26,'#0f2a5e'],[.5,'#1f548d'],[.7,'#4a8db6'],[.86,'#93c6d2'],[1,'#dcebdc']]);c.fillRect(X0,0,W2,400);
  B(c,null,[X0-60,10,W2+60,120],34,'rgba(70,120,210,.07)',41,-.06,270,16);B(c,null,[X0-60,120,W2+60,120],36,'rgba(130,200,226,.08)',43,-.05,240,14);B(c,null,[X0-60,220,W2+60,120],34,'rgba(236,250,232,.12)',47,-.03,220,9);B(c,null,[X0-60,60,W2+60,180],20,'rgba(4,12,44,.10)',49,-.07,260,18);
  for(let i=0;i<170;i++){const x=X0+r()*W2,y=r()*r()*210;c.fillStyle='rgba(238,248,246,'+(.15+r()*.6)+')';c.fillRect(x,y,r()<.9?1:2,1)}
  LB.da.glow(c,L[0],L[1],L[2]*1.75,'196,230,232',.34);V.lune(c,L[0],L[1],L[2],['#f6f3dc','#d3e3e0','#8fb8cd','#41739f'],9);
  const N=(x,y,w,h,s,a,b,d)=>LB.da.banc(c,x,y,w,h,s,a,b,d,L);
  N(250,226,430,54,11,'#2d5f92','#8fc2d2','rgba(20,54,104,.55)');N(900,238,340,60,23,'#3f79a5','#d3ebe2','rgba(26,66,116,.5)');N(470,122,210,20,37,'#1b4680','#6da3c2','rgba(12,34,80,.5)');N(-60,168,260,40,31,'#1f4d85','#5f97ba','rgba(14,38,86,.55)');N(1080,150,230,34,71,'#2a5e93','#a3cfda','rgba(14,38,86,.5)');
  },{k:kLoin()})}
/* cimes : deux plans, cuits ensemble par parallaxe ; ce qui dépasse d'un bord revient de l'autre */
const tuile=(w,x,m,f)=>{for(const k of [-1,0,1]){const X=x+k*w;if(X>-m&&X<w+m)f(X)}};
function cimes(){const w=PL;return LB.cacheLayer(w,220,c=>{c.translate(0,-170);const r=rn(31);let n=0;
  const rang=(x0,x1,o)=>{for(let x=x0;x<x1;){const h=o.h[0]+(o.q?r()*r():r())*o.h[1],l=o.w[0]+r()*o.w[1],s=100+n++*7;tuile(w,x,l,X=>pic(c,X,o.y,l,h,rn(s),o));x+=o.pas[0]+r()*o.pas[1]}};
  rang(0,w-70,{y:372,w:[150,80],h:[84,120],q:1,pas:[88,70],m:.46,k:.15,r:'loin',a:.7});
  c.save();c.globalCompositeOperation='source-atop';voile(c,250,372,'#cfe6dc',0,.82,0,w);c.restore();
  rang(30,w-110,{y:380,w:[170,90],h:[60,74],pas:[150,120],m:.24,k:.17,r:'loin',a:.85});
  c.save();c.globalCompositeOperation='source-atop';voile(c,296,384,'#a9d3da',0,.8,0,w);c.restore()},{k:kLoin()})}
/* tours basses de l'ordre, courtine à arches et mer de nuages */
function tours(){const w=PL;return LB.cacheLayer(w,240,c=>{c.translate(0,-160);const r=rn(77);
  const A=[];for(let x=120;x<w-190;x+=300+r()*170)A.push([x,.62+r()*.42]);
  const y=334;c.fillStyle=T('pierre',.42);c.fillRect(0,y,w,70);for(let x=8;x<w;x+=46){c.fillStyle='#8fc0cf';c.beginPath();c.moveTo(x,410);c.lineTo(x,y+24);c.quadraticCurveTo(x+15,y+4,x+30,y+24);c.lineTo(x+30,410);c.fill();c.fillStyle=T('pierre',.74);c.fillRect(x+30,y+18,3,60);c.fillStyle=T('pierre',.26);c.fillRect(x+40,y+18,4,60)}
  c.fillStyle=T('pierre',.6);c.fillRect(0,y+1,w,3);neige(c,0,w,y,4,5,1);
  for(const [x,s] of A)tour(c,x,392,s,{fin:1.15,R:LB.vol.teinte(R.pierre,'#4f8bb0',.34),Rt:LB.vol.teinte(R.pierre,'#3d78a4',.3)});
  c.save();c.globalCompositeOperation='source-atop';voile(c,280,384,'#a9d3da',0,.86,0,w);c.restore()},{k:kLoin()})}
const RN=['#3d78a8','#5b97bc','#86b9cf','#b4d9de','#e0f0e4','#fbfcee'];
function nuages(){const w=PN+200;return LB.cacheLayer(w,120,c=>{V.nuee(c,{w,h:120,z:23,R:RN,seed:12,lx:w*.55,larg:w*.75,b:.3,dos:3});c.globalCompositeOperation='destination-in';c.fillStyle=lg(c,0,0,w,0,[[0,'rgba(0,0,0,0)'],[200/w,'#000'],[1-200/w,'#000'],[1,'rgba(0,0,0,0)']]);c.fillRect(0,0,w,120)},{k:kLoin()})}
/* ---------- rambarde : garde-corps ajouré d'ogives, piliers, gardiens de pierre, travée tombée ---------- */
const lumB=(x,y)=>.3+.1*Math.sin(x*.011)+(372-y)/60*.12;
function garde(c,x0,y,sans,sd){/* gardien de pierre : capuche penchée sur une lanterne de pierre tenue à deux mains */
  c.save();c.translate(x0,y);const t=(v,a)=>T('pierre',v,a);
  rangs(c,forme([[-24,0],[-24,-13],[-19,-18],[19,-18],[24,-13],[24,0]]),[-24,-18,48,18],9,20,(x)=>.36+x*.008,sd);neige(c,-23,23,-18,4,sd,1);
  const corps=new Path2D('M-19 -16C-20 -44 -19 -66 -14 -80C-10 -90 12 -91 16 -80C21 -64 21 -42 20 -16Z');c.fillStyle=t(.34);c.fill(corps);c.save();c.clip(corps);
  /* drapé : plis verticaux, creux sombres et arêtes de lune */
  for(const [a,b,w,v] of [[-15,-19,7,.16],[-8,-10,6,.24],[-1,-1,5,.14],[6,8,6,.3],[12,15,7,.62],[17,20,5,.82]]){poly(c,[[a*.8,-84],[a*.8+w*.5,-84],[b+w,-14],[b-w*.3,-14]],t(v))}
  for(const [a,b] of [[-11,-14],[3,4],[10,12],[15,18]])ligne(c,[[a*.85,-82],[(a+b)/2,-50],[b,-16]],t(.74,.5),1.1);
  B(c,null,[-20,-90,40,76],20,t(1,.16),sd,-1.5,16,1.8);B(c,null,[-20,-90,40,76],20,t(0,.24),sd+3,-1.5,18,2.4);c.restore();
  /* manches, mains et lanterne */
  poly(c,[[-17,-72],[-9,-74],[-3,-52],[-8,-44],[-18,-52]],t(.24));poly(c,[[16,-74],[9,-75],[3,-52],[8,-43],[19,-52]],t(.58));poly(c,[[16,-74],[19,-52],[15,-49],[12,-72]],t(.86));
  c.fillStyle=t(.14);c.fillRect(-6,-57,12,19);c.fillStyle=t(.05);c.fillRect(-3.6,-53,7.2,11);c.fillStyle=t(.6);c.fillRect(-7.5,-59,15,3);c.fillRect(-7.5,-39,15,3.4);c.fillStyle=t(.85);c.fillRect(-7.5,-59,15,1);c.fillStyle=t(.46);c.fillRect(3.6,-56,2.4,17);
  for(const s of [-1,1])for(let k=0;k<3;k++){c.fillStyle=t(s>0?.7-k*.08:.36-k*.05);c.beginPath();c.ellipse(s*5.6,-51+k*3.6,3.2,1.8,s*.2,0,TAU);c.fill()}
  if(!sans){c.fillStyle=t(.3);const h=new Path2D('M-14 -78C-19 -92 -15 -108 -2 -115C2 -117 6 -116 8 -113C16 -106 17 -92 13 -79C6 -74 -7 -74 -14 -78Z');c.fill(h);c.save();c.clip(h);poly(c,[[2,-118],[22,-112],[18,-74],[7,-76],[10,-96]],t(.62));poly(c,[[9,-114],[20,-104],[16,-76],[12,-78],[13,-98]],t(.88));B(c,null,[-18,-118,38,44],12,t(0,.25),sd+5,-1.2,16,2);c.restore();
    c.fillStyle=t(.02);c.fill(new Path2D('M-13 -80C-16 -92 -12 -103 -4 -105C3 -103 5 -92 2 -80C-3 -77 -9 -77 -13 -80Z'));ligne(c,[[-4,-106],[4,-102],[4,-88],[2,-79]],t(.72),1.8);neige(c,-9,12,-111,5,sd+7,1);glacons(c,-10,3,-104,7,sd+9,3)}
  else{poly(c,[[-13,-80],[-7,-87],[-2,-82],[4,-89],[10,-83],[14,-80],[8,-76],[-8,-76]],t(.7));poly(c,[[-13,-80],[-7,-87],[-2,-82],[-4,-77]],t(.4))}
  neige(c,-19,-7,-77,5,sd+11,1);neige(c,7,20,-77,6,sd+13,1);c.restore()}
function rambarde(){const h0=172;return LB.cacheLayer(PB,YA+10-h0,c=>{c.translate(0,-h0);const b=YA+4,top=b-50,sd=7;
  /* travées : dalle percée d'ogives */
  const PIL=[0,155,310,465,620,775,930,1085,1240];
  for(let i=0;i<PIL.length-1;i++){const a=PIL[i]+14,z=PIL[i+1]-14,w=z-a,tb=i===3;const p=new Path2D();p.rect(a,top+8,w,b-top-8);const n=5,pw=w/n;
    for(let k=0;k<n;k++){const x=a+pw*(k+.5),q=pw*.33;p.moveTo(x-q,b-9);p.lineTo(x-q,top+28);p.quadraticCurveTo(x-q*.9,top+18,x,top+13);p.quadraticCurveTo(x+q*.9,top+18,x+q,top+28);p.lineTo(x+q,b-9);p.closePath()}
    c.save();if(tb){/* travée tombée : bord cassé */const g=new Path2D();g.moveTo(a-2,top-30);g.lineTo(a+34,top-30);g.lineTo(a+40,top+14);g.lineTo(a+30,top+24);g.lineTo(a+37,top+36);g.lineTo(a+26,b);g.lineTo(a-2,b);g.closePath();g.moveTo(z+2,top-30);g.lineTo(z-26,top-30);g.lineTo(z-30,top+12);g.lineTo(z-20,top+27);g.lineTo(z-28,b);g.lineTo(z+2,b);g.closePath();c.clip(g)}
    c.fillStyle=T('pierre',.3);c.fill(p,'evenodd');c.save();c.clip(p,'evenodd');rangs(c,null,[a,top+8,w,b-top],17,40,lumB,sd+i,{bruit:.08});
    c.restore();
    /* épaisseur des ogives : joue de lune à gauche du vide (la lune est à droite, elle éclaire la joue qui la regarde), appui clair */
    for(let k=0;k<n;k++){const x=a+pw*(k+.5),q=pw*.33;c.fillStyle=T('pierre',.82);c.beginPath();c.moveTo(x-q,b-9);c.lineTo(x-q,top+28);c.quadraticCurveTo(x-q*.9,top+18,x,top+13);c.lineTo(x,top+17);c.quadraticCurveTo(x-q*.55,top+21,x-q+4,top+30);c.lineTo(x-q+4,b-9);c.fill();c.fillStyle=T('pierre',.12);c.fillRect(x+q-2.4,top+28,2.4,b-top-37);neige(c,x-q,x+q,b-9,3.6,sd+i*7+k,1)}
    /* main courante */
    const mc=forme([[a-2,top-2],[z+2,top-2],[z+2,top+9],[a-2,top+9]]);rangs(c,mc,[a-2,top-2,w+4,11],12,62,()=>.5,sd+i*3);c.fillStyle=T('pierre',.1,.8);c.fillRect(a-2,top+9,w+4,2.4);neige(c,a-4,z+4,top-1,7,sd+i*5,1);glacons(c,a,z,top+9,15,sd+i*11,9);c.restore()}
  c.fillStyle=T('pierre',.2);c.fillRect(0,b-6,PB,14);
  /* piliers à trois faces, chapeau de neige ; deux gardiens, une lanterne de pierre brisée */
  PIL.forEach((x,i)=>{const w=15;rangs(c,forme([[x-w,b+4],[x-w,top-14],[x+w,top-14],[x+w,b+4]]),[x-w,top-14,w*2,b-top+18],16,30,()=>.4,31+(i%8));poly(c,[[x+w-6,b+4],[x+w-6,top-14],[x+w,top-14],[x+w,b+4]],T('pierre',.82));poly(c,[[x-w,b+4],[x-w,top-14],[x-w+5,top-14],[x-w+5,b+4]],T('pierre',.14));
    poly(c,[[x-w-4,top-14],[x+w+4,top-14],[x+w+2,top-21],[x-w-2,top-21]],T('pierre',.62));c.fillStyle=T('pierre',.95);c.fillRect(x-w-2,top-21,w*2+4,1.4);c.fillStyle=T('pierre',.06,.7);c.fillRect(x-w,top-14,w*2,2.4);
    if(i!==1&&i!==5){neige(c,x-w-3,x+w+3,top-20,8,41+(i%8),1);glacons(c,x-w-3,x+w+3,top-14,13,51+(i%8),6)}});
  garde(c,155,top-19,false,301);garde(c,775,top-19,true,302)},{k:kMax()})}
/* ---------- face avant : l'épaisseur de la terrasse, la neige qui déborde, les draperies de glace ---------- */
function face(){return LB.cacheLayer(PF,84,c=>{c.translate(0,-(YF-8));const y=YF;
  rangs(c,null,[0,y+2,PF,84],20,64,(x,yy)=>.36-(yy-y)/80*.24,91,{bruit:.12});voile(c,y+10,y+78,'#071229',0,.72,0,PF);
  const r=rn(19);for(let i=0;i<5;i++){const x=70+i*236+r()*60,w=46+r()*60;for(let k=0;k<Math.round(w/7);k++){const xx=x+k*7,l=(18+44*Math.sin(Math.PI*k/(w/7)))*(.6+r()*.6);poly(c,[[xx-5,y+1],[xx+5,y+1],[xx+3,y+l*.5],[xx+.5,y+l],[xx-3,y+l*.5]],T('glace',.24+.1*r()));poly(c,[[xx,y+1],[xx+5,y+1],[xx+3,y+l*.5],[xx+.5,y+l]],T('glace',.52+.16*r()))}}
  glacons(c,0,PF,y+3,20,23,12);neige(c,-10,PF+10,y+1,7,29,1)},{k:kMax()})}
/* premier plan : deux blocs du parapet brisé, chaîne gelée ; indigo, jamais noirs */
function blocs(){return[0,1].map(i=>LB.cacheLayer(150,96,c=>{c.translate(12,20);const w=i?116:96;poly(c,[[0,80],[0,8],[w*.5,3],[w,10],[w,80]],T('pierre',.13));rangs(c,forme([[0,80],[0,8],[w,8],[w,80]]),[0,8,w,72],19,46,(x,y)=>.2-y*.0012,61+i,{bruit:.06});
  poly(c,[[w-9,9],[w,10],[w+7,16],[w+7,80],[w-9,80]],T('pierre',.36));brise(c,[[w-9,10],[w-9,80]],T('pierre',.62,.6),1);neige(c,-4,w+6,9,12,71+i,1);glacons(c,4,w-12,14,17,81+i,8)},{k:kLoin()}))}
/* ---------- réverbère : crosse de fer forgé ; sa lanterne pend, pleine de glace ---------- */
function reverbere(){return LB.cacheLayer(96,246,c=>{c.translate(66,-126);const b=366,t=146;
  c.lineCap='round';brise(c,[[0,b],[0,t+18]],T('fer',.22),8);brise(c,[[2.6,b],[2.6,t+18]],T('fer',.86),1.4);brise(c,[[-2.8,b],[-2.8,t+18]],T('fer',.06),2);
  for(const y of [b-24,b-70,t+66,t+24]){poly(c,[[-7,y],[7,y],[6,y-7],[-6,y-7]],T('fer',.34));c.fillStyle=T('fer',.92);c.fillRect(1,y-7,5,1.4)}
  poly(c,[[-13,b],[13,b],[8,b-20],[-8,b-20]],T('fer',.26));poly(c,[[4,b],[13,b],[8,b-20],[3,b-20]],T('fer',.62));
  const cr=[[0,t+20],[0,t+2],[-10,t-12],[-28,t-12],[-41,t-2],[-40,t+8],[-34,t+9]];ligne(c,cr,T('fer',.2),6.4);ligne(c,cr.map(p=>[p[0]+.8,p[1]-1.8]),T('fer',.8),1.3);ligne(c,[[-1,t+40],[-14,t+30],[-20,t+10],[-14,t-4]],T('fer',.2),3.2);ligne(c,[[-22,t+4],[-15,t+10],[-10,t+4]],T('fer',.3),2.2);
  neige(c,-33,-6,t-13,5,3,1);poly(c,[[-3,t+2],[0,t-14],[3,t+2]],T('fer',.5));glacons(c,-36,-6,t-8,10,5,5)},{k:kMax()})}
function fanalGele(){return LB.cacheLayer(34,60,c=>{c.translate(17,4);brise(c,[[0,0],[0,9]],T('fer',.4),1.8);poly(c,[[-10,18],[0,8],[10,18]],T('fer',.24));poly(c,[[1,9],[10,18],[4,18]],T('fer',.7));
  poly(c,[[-8,18],[8,18],[6.6,39],[-6.6,39]],T('glace',.34));poly(c,[[0,18],[8,18],[6.6,39],[1,39]],T('glace',.72));poly(c,[[-6,20],[-1,20],[-2,30],[-5.4,34]],T('glace',.55));poly(c,[[2,20],[5,20],[3,33]],T('glace',.96));
  c.fillStyle=T('fer',.18);c.fillRect(-9,17,18,2.6);c.fillRect(-8,38,16,3.4);c.fillRect(-1,18,1.8,21);c.fillStyle=T('fer',.8);c.fillRect(-9,17,18,.9);glacons(c,-8,8,41,13,9,3.4);neige(c,-8,8,13,3,11,1)},{k:kMax()})}
/* ---------- façade de la tour, au bout ---------- */
const FW=720;
function facade(){return LB.cacheLayer(FW,YA+10,c=>{const Y=YA+4,dx=96,dw=124,cx=dx+dw/2,top=Y-196,sp=top+64;c.translate(48,0);
  rangs(c,null,[-6,-20,FW,Y+24],27,66,(x,y)=>.34-.10*cl(x/420)+.08*cl(1-Math.abs(x-20)/60)+(y>Y-60?-.04:0),41,{bruit:.1});
  /* angle de la tour : chaînage et retour vers la lune */
  for(let y=Y,i=0;y>-20;y-=30,i++){const w=i%2?34:22;poly(c,[[-6,y],[-6,y-28.6],[w,y-28.6],[w,y]],T('pierre',.5+.05*(i%3)));c.fillStyle=T('pierre',.9);c.fillRect(-6,y-28.6,w+6,1.4);c.fillStyle=T('pierre',.12,.7);c.fillRect(-6,y-1.4,w+6,1.4)}
  /* contreforts */
  for(const [x,w] of [[318,46],[520,46]]){rangs(c,forme([[x,Y],[x,60],[x+w,60],[x+w,Y]]),[x,60,w,Y],25,46,()=>.4,51+x);poly(c,[[x,Y],[x,60],[x+9,60],[x+9,Y]],T('pierre',.66));poly(c,[[x+w-8,Y],[x+w-8,60],[x+w,60],[x+w,Y]],T('pierre',.14));poly(c,[[x-4,60],[x+w/2,34],[x+w+4,60]],T('pierre',.52));neige(c,x-4,x+w+4,58,10,53+x,-1);poly(c,[[x-6,Y],[x-6,Y-40],[x+w+6,Y-40],[x+w+6,Y]],T('pierre',.36));neige(c,x-7,x+w+7,Y-40,8,57+x,-1)}
  /* corniche haute, sous la neige */
  c.fillStyle=T('pierre',.58);c.fillRect(-10,22,FW,13);c.fillStyle=T('pierre',.1,.8);c.fillRect(-10,35,FW,5);neige(c,-12,FW,22,9,63,-1);glacons(c,-8,FW,36,32,65,11);
  /* deux baies aveugles, gelées */
  for(const x of [402,608]){const p=new Path2D('M'+(x-20)+' 236V146Q'+(x-18)+' 116 '+x+' 100Q'+(x+18)+' 116 '+(x+20)+' 146V236Z');c.fillStyle=T('pierre',.62);c.save();c.translate(x,170);c.scale(1.24,1.13);c.translate(-x,-170);c.fill(p);c.restore();c.fillStyle=T('pierre',.03);c.fill(p);c.save();c.clip(p);poly(c,[[x-20,250],[x-20,90],[x-12,90],[x-12,250]],T('pierre',.1));for(let k=0;k<7;k++)poly(c,[[x-20+k*6.4,100],[x-14+k*6.4,100],[x-17+k*6.4,140+((k*37)%60)]],T('glace',.3+.08*(k%3)));c.fillStyle=T('fer',.3);c.fillRect(x-1.2,96,2.4,150);c.fillRect(x-22,170,44,2.4);c.restore();neige(c,x-26,x+26,240,8,67+x,-1)}
  /* portail : trois voussures en retrait, claveaux, clef à lanterne */
  const og=(m,y0)=>{const p=new Path2D();p.moveTo(dx-m,y0);p.lineTo(dx-m,sp);p.quadraticCurveTo(dx-m+2,top+6-m*.7,cx,top-m*1.35);p.quadraticCurveTo(dx+dw+m-2,top+6-m*.7,dx+dw+m,sp);p.lineTo(dx+dw+m,y0);p.closePath();return p};
  [[34,.56],[27,.2],[24,.46],[16,.14],[13,.6],[4,.1]].forEach(([m,v],i)=>{const p=og(m,Y);c.fillStyle=T('pierre',v);c.fill(p);if(i%2===0){c.save();c.clip(p);for(let k=0;k<=18;k++){const a=Math.PI+k*Math.PI/18;brise(c,[[cx+Math.cos(a)*30,sp+Math.sin(a)*50],[cx+Math.cos(a)*170,sp+Math.sin(a)*210]],T('pierre',.08,.6),1.2)}for(let y=sp;y<Y;y+=25)brise(c,[[dx-40,y],[dx+dw+40,y]],T('pierre',.08,.5),1.2);B(c,null,[dx-40,top-50,dw+80,Y-top+50],30,T('pierre',1,.16),71+i,-1,18,2.6);c.restore()}
    c.save();c.clip(forme([[dx-60,0],[cx+6,0],[cx+6,Y],[dx-60,Y]]));c.strokeStyle=T('pierre',.96,i%2?.25:.8);c.lineWidth=1.3;c.stroke(p);c.restore()});
  c.save();c.globalCompositeOperation='destination-out';c.fill(og(0,Y+1));c.restore();
  /* neige et glace sur l'archivolte, seuil */
  c.save();c.translate(cx,0);for(const s of [-1,1])for(let k=0;k<5;k++){const u=k/5,x=s*(8+u*78),y=top-42+u*u*66;c.save();c.translate(x,y);c.rotate(s*(.3+u*.55));neige(c,-11,11,0,7,81+k*3+s,-1);c.restore()}c.restore();glacons(c,dx+2,dx+dw-2,top+46,20,83,8)
  },{k:kMax()})}
function interieur(){return LB.cacheLayer(150,210,c=>{const Y=208;c.fillStyle=lg(c,0,0,0,Y,[[0,'#040914'],[.7,'#091a30'],[1,'#123150']]);c.fillRect(0,0,150,210);   /* les archives devinées : allée, rayonnages, reflet de lune au sol */
  for(const s of [-1,1])for(let k=0;k<4;k++){const x=75+s*(20+k*15),h=70+k*34;poly(c,[[x,Y-24+k*7],[x,Y-24-h],[x+s*13,Y-24-h-20],[x+s*13,Y-20+k*8]],T('pierre',.1+k*.045));for(let y=0;y<h;y+=15)brise(c,[[x,Y-30-y],[x+s*13,Y-30-y*1.12]],T('pierre',.36,.5),1)}
  poly(c,[[63,Y-26],[87,Y-26],[128,Y+2],[22,Y+2]],T('pierre',.32));for(let k=0;k<4;k++)brise(c,[[60-k*9,Y-22+k*6],[90+k*9,Y-22+k*6]],T('pierre',.6,.5),1)},{k:kMax()})}
function battant(){return LB.cacheLayer(64,176,c=>{rangs(c,null,[0,0,64,176],300,13,(x)=>.34+.12*Math.sin(x),13,{r:'bois',bruit:.12,an:1.5});voile(c,0,176,'#0b2145',.34,.5,0,64);
  for(const y of [18,84,146]){poly(c,[[0,y],[60,y+1],[63,y+5],[60,y+9],[0,y+10]],T('fer',.3));c.fillStyle=T('fer',.86);c.fillRect(0,y,60,1.2);for(let k=0;k<5;k++){c.fillStyle=T('fer',.76);c.beginPath();c.arc(7+k*12,y+5,1.7,0,TAU);c.fill()}ligne(c,[[34,y],[42,y-10],[50,y-8]],T('fer',.3),2.4);ligne(c,[[34,y+10],[42,y+20],[50,y+18]],T('fer',.3),2.4)}
  neige(c,-2,66,176,16,15,1);},{k:kMax()})}
function roue(){return LB.cacheLayer(64,64,c=>{c.translate(32,32);const f=v=>T('fer',v);c.strokeStyle=f(.2);c.lineWidth=7;c.beginPath();c.arc(0,0,22,0,TAU);c.stroke();c.strokeStyle=f(.5);c.lineWidth=2.4;c.beginPath();c.arc(0,0,20.4,0,TAU);c.stroke();
  for(let k=0;k<8;k++){c.save();c.rotate(k*TAU/8);poly(c,[[-2,0],[2,0],[1.6,21],[-1.6,21]],f(.26));poly(c,[[.4,0],[2,0],[1.6,21],[.4,21]],f(.66));poly(c,[[-3.6,24],[3.6,24],[2.4,31],[-2.4,31]],f(.34));c.restore()}c.fillStyle=f(.36);c.beginPath();c.arc(0,0,7,0,TAU);c.fill();c.fillStyle=f(.86);c.beginPath();c.arc(1.6,-1.8,2.6,0,TAU);c.fill()},{k:kMax()})}
/* recettes : nom -> pièce. usage : partout (menu et phase), ou la porte seule, au bout de la phase */
const nu=(s,i)=>LB.cacheLayer(340,110,q=>{LB.da.cumulus(q,170,76,290,64,s,i?'#4f88b0':'#28598f',i?'#d9ede4':'#7fb4ca','rgba(14,42,92,.35)',[400,-60]);q.globalCompositeOperation='destination-out';q.fillStyle='#000';q.beginPath();q.moveTo(0,110);q.lineTo(0,74);for(let z=0;z<9;z++){const X=z*340/9;q.quadraticCurveTo(X+19,64+((z*5)%4)*5,X+38,76+((z*3)%3)*3)}q.lineTo(340,110);q.fill()},{k:1.25});
const REC={ciel,cimes,tours,nua:nuages,ramb:rambarde,face,blocs,rev:reverbere,fan:fanalGele,nu:()=>[nu(3,0),nu(8,1)],vig:()=>LB.cacheLayer(480,270,c=>{const g=c.createRadialGradient(246,130,130,240,140,300);g.addColorStop(0,'rgba(3,10,34,0)');g.addColorStop(1,'rgba(3,10,34,.62)');c.fillStyle=g;c.fillRect(0,0,480,270)},{k:.5}),
  fac:facade,int:interieur,bat:battant,roue},PORTE=['fac','int','bat','roue'];
let C={};LB.mem.set('terrasse',{uses:['menu','intro','p1','outro'],free(){for(const k in C)[].concat(C[k]).forEach(LB.mem.zero);C={}}});
const Q={};for(const k in REC)Object.defineProperty(Q,k,{get(){LB.mem.use('terrasse');return C[k]||(C[k]=REC[k]())}});
/* cuit une pièce qui manque et rend vrai, ou rend faux si tout est prêt */
function prepare(porte){for(const k in REC)if(!C[k]&&PORTE.includes(k)===!!porte){void Q[k];return true}return false}
/* bande répétée : période P (unités d'écran), décalage o, hauteur h posée en y ; f : fondu des bouts, qui se recouvrent */
function bande(c,e,P,o,y,h,f){f=f||0;const x0=-E-((((o-E)%P)+P)%P)-(f&&P);for(let x=x0;x<960+E;x+=P){   /* seule la part visible est copiée, coupée au pixel de la pièce */
  const w=P+f,k=e.width/w,a=Math.max(0,Math.floor((-E-x)*k)),b=Math.min(e.width,Math.ceil((960+E-x)*k));if(b>a)c.drawImage(e,a,0,b-a,e.height,x+a/k,y,(b-a)/k,h)}}
const HS=(a,b)=>{let x=Math.imul(a*73856093^b*19349663,2654435761)>>>0;return(x%1000)/1000};
/* palette des dalles : clarté de lune (24 crans) × chaleur de lanterne (8 crans), calculée une fois */
const PAL=[];for(let h=0;h<8;h++)for(let i=0;i<24;i++){const m=ramp(['#0f2b55','#2c5f91','#6199bb','#a9d1da','#eef6ea'],i/23),q=h/7;PAL.push('rgb('+[m[0]+(255-m[0])*Math.min(1,q*1.05),m[1]+(204-m[1])*Math.min(1,q*.78),m[2]+(112-m[2])*Math.min(1,q*.9)].map(Math.round).join(',')+')')}
/* quadrillage du sol : rangs en fuite, joints qui filent vers VP ; tons par dalle, arêtes et creux groupés */
const RG=[0,.13,.29,.48,.71,1].map(u=>YA+(YF-YA)*u),TL=76;
function dalles(c,cam,lan){c.save();c.beginPath();c.rect(-E,YA,960+2*E,YF-YA);c.clip();c.fillStyle='#123058';c.fillRect(-E,YA,960+2*E,YF-YA);
  const cl_=new Path2D(),om=new Path2D(),to=new Path2D(),so=new Path2D(),ng=new Path2D(),ng2=new Path2D(),fi=new Path2D();
  for(let i=0;i<RG.length-1;i++){const ya=RG[i]+.8,yb=RG[i+1]-.9,ym=(ya+yb)/2,s0=S(ya),off=(i%2)*TL/2+i*13,lo=(-E-VP[0])/s0+VP[0],hi=(960+E-VP[0])/s0+VP[0];
    for(let k=Math.floor((cam+lo-off)/TL)-1;k<=Math.ceil((cam+hi-off)/TL);k++){const u0=k*TL+off-cam,u1=u0+TL,a=PX(u0,ya)+.8,b=PX(u1,ya)-.8,d=PX(u1,yb)-1,e=PX(u0,yb)+1;if(d<-E||e>960+E)continue;
      const h=HS(k,i),xm=(a+b+d+e)/4,m=1-Math.min(1,Math.abs(xm-LU[0]-(ym-YA)*.1)/(430+i*30)),q=Math.hypot((xm-lan)/190,(ym-412)/62),w=q<1?Math.round((1-q)*(1-q)*.75*7+1.6*(1-q)+h*.7):0,v=Math.round((.2+.52*m*m*(3-2*m)+.13*(h-.5)-.02*i)*23);
      c.fillStyle=PAL[Math.max(0,Math.min(7,w))*24+Math.max(0,Math.min(23,v))];c.beginPath();c.moveTo(a,ya);c.lineTo(b,ya);c.lineTo(d,yb);c.lineTo(e,yb);c.closePath();c.fill();
      cl_.moveTo(a+1,ya+.7);cl_.lineTo(b-1,ya+.7);cl_.lineTo(d-.6,yb-1);om.moveTo(e+1,yb-.8);om.lineTo(d-1,yb-.8);
      const h2=HS(k+9,i+3),h3=HS(k+31,i+7),X=(z,y)=>PX(u0+TL*z,y);
      /* touches de pinceau couchées dans la dalle */
      for(let j=0;j<2;j++){const z=.1+.5*HS(k+j*5,i+11),y=lp(ya,yb,.25+.5*HS(k+j*3,i+17));(j?so:to).moveTo(X(z,y),y);(j?so:to).lineTo(X(z+.18+.2*h2,y),y-.6)}
      if(h2>.52){const w1=.14+.3*h3,z=.1+.5*h,y=yb-(yb-ya)*.12,hh=(yb-ya)*(.2+.2*h3);ng.moveTo(X(z-w1,y),y);ng.quadraticCurveTo(X(z-w1*.4,y),y-hh*1.5,X(z+w1*.3,y),y-hh);ng.quadraticCurveTo(X(z+w1*1.1,y),y-hh*.6,X(z+w1*1.2,y),y);ng.quadraticCurveTo(X(z,y),y+hh*.7,X(z-w1,y),y);ng2.moveTo(X(z-w1*.5,y),y-hh*.3);ng2.quadraticCurveTo(X(z,y),y-hh*1.15,X(z+w1*.8,y),y-hh*.35);ng2.quadraticCurveTo(X(z+w1*.2,y),y-hh*.1,X(z-w1*.5,y),y-hh*.3)}
      if(h3>.8){fi.moveTo(X(.3,ya),ya);fi.lineTo(X(.42,ym),ym);fi.lineTo(X(.36,ym+3),ym+3);fi.lineTo(X(.55,yb),yb)}}}
  c.lineCap='butt';c.strokeStyle='rgba(6,20,52,.42)';c.lineWidth=1.5;c.stroke(om);c.lineCap='round';c.strokeStyle='rgba(8,28,66,.2)';c.lineWidth=3;c.stroke(so);c.strokeStyle='rgba(240,252,240,.2)';c.lineWidth=2.4;c.stroke(to);c.strokeStyle='rgba(236,250,240,.5)';c.lineWidth=1;c.stroke(cl_);c.strokeStyle='rgba(6,20,52,.5)';c.lineWidth=1.1;c.stroke(fi);c.fillStyle='rgba(158,204,220,.85)';c.fill(ng);c.fillStyle='rgba(246,252,240,.9)';c.fill(ng2);
  /* ombre de la rambarde, portée vers nous par la lune basse : la main courante, puis chaque pilier */
  c.fillStyle='rgba(8,26,66,.44)';c.fillRect(-E,YA,960+2*E,6);for(let k=Math.floor((cam*SA-E-60)/155)-1;k<(cam*SA+960+E)/155+2;k++){const x=k*155-cam*SA+VP[0]*(1-SA);if(x<-E-60||x>1000+E)continue;const p=y=>LU[0]+(x-LU[0])*(1+(y-YA)*.0052);c.beginPath();c.moveTo(x-15,YA);c.lineTo(x+15,YA);c.lineTo(p(YF)+21,YF);c.lineTo(p(YF)-21,YF);c.fill()}
  c.restore();
  /* congères au pied de la rambarde */
  c.fillStyle='#86b9cf';c.beginPath();const cg=(g,dy)=>{for(let k=Math.floor((cam*SA-E-120)/150)-1;k<(cam*SA+960+E)/150+1;k++){const h=HS(k,77),x=k*150+h*80-cam*SA,w=(46+h*56)*g;c.moveTo(x-w,YA+5+dy);c.quadraticCurveTo(x-w*.4,YA-(9+h*7)*g+dy,x+w*.2,YA-(4+h*8)*g+dy);c.quadraticCurveTo(x+w*.7,YA-1+dy,x+w,YA+5+dy);c.quadraticCurveTo(x,YA+10+dy,x-w,YA+5+dy)}};cg(1,0);c.fill();c.fillStyle='#eef7ec';c.beginPath();cg(.72,-1.6);c.fill()}
function fond(c,t,cam,o){o=o||{};const A=Q;c.drawImage(o.voute||A.ciel,-E,0,960+2*E,400);
  /* étoiles qui scintillent, nuages en volume devant la lune */
  {const r=rn(77);c.fillStyle='#f4fbf0';for(let i=0;i<16;i++){const x=-E+r()*(960+2*E),y=r()*r()*150,f=.5+r()*1.3;c.globalAlpha=.15+.6*(.5+.5*Math.sin(t*f+i*2.1));c.fillRect(x,y,2,2)}c.globalAlpha=1}
  [[70,320,5,.9,0],[262,420,3.4,1,1]].forEach(([y,w,v,a,k],i)=>{const h=w*.32,span=960+2*E+w*1.2,x=960+E-((i*span*.36+span*.2+t*v+cam*.02)%span);c.globalAlpha=a;c.drawImage(A.nu[k],x,y-h*.6,w,h)});c.globalAlpha=1;
  if(o.ciel)o.ciel();   /* ce qui vole derrière les cimes (menu) */
  bande(c,A.cimes,PL,cam*.035,170,220);
  bande(c,A.nua,PN,cam*.05+t*2.2,292,120,200);
  bande(c,A.tours,PL,cam*.075,160,240);
  bande(c,A.nua,PN,cam*.1+520-Math.sin(t*.05)*40,326,110,200);
  if(!o.sansOiseaux)oiseaux(c,t)}
/* choucas : trois traits d'aile, loin */
function oiseaux(c,t){c.strokeStyle='rgba(10,30,70,.8)';c.lineWidth=1.6;c.lineCap='round';c.beginPath();for(let i=0;i<5;i++){const u=((t*.012+i*.02)%1.2)-.1,x=1120-u*1300+Math.sin(i*4)*24,y=118+i*9+Math.sin(t*.5+i)*7,f=Math.sin(t*(5+i*.4)+i*2)*3.4,s=.8+.1*i;c.moveTo(x-7*s,y-f);c.quadraticCurveTo(x-3*s,y-1.6,x,y);c.quadraticCurveTo(x+3*s,y-1.6,x+7*s,y-f)}c.stroke()}
function lanternePendue(c,x,y,t,i){const g=.5+.5*Math.sin(t*.37+i*1.7),a=Math.sin(t*1.25+i)*(.05+.13*g)-.05*g;c.save();c.translate(x,y);c.rotate(a);c.drawImage(Q.fan,-17,-4,34,60);c.restore()}
/* bannière de l'ordre : drap raide de gel, plis qui respirent, bas déchiré ; l'emblème est passé */
const PLI4=[.34,.5,.28,.46,.62],EMB4={l:[[[[-6,9],[-7,-4],[0,-12],[7,-4],[6,9]],1],[[[0,-4],[0,5]],0]],w:1.6,pas:1.1,ton:l=>T('or',.61+l*.95,.8)};
function banniere(c,x,y,t,i){const g=.5+.5*Math.sin(t*.37+i*1.7),n=5,w=38,h=92,X=(k,u)=>x+k/n*w+Math.sin(t*1.7-u*2.6+k*.5+i)*(1+3.4*g)*u,Y=(k,u)=>y+u*(h+[0,-12,8,-18,4,-9][k])+Math.sin(k*1.4)*1.5;
  for(let k=0;k<n;k++){const v=PLI4[k]+.05*Math.sin(t*1.7+k);c.fillStyle=T('robe',v);c.beginPath();c.moveTo(X(k,0),Y(k,0));c.lineTo(X(k+1,0),Y(k+1,0));c.quadraticCurveTo(X(k+1,.5)+1,Y(k+1,.5),X(k+1,1),Y(k+1,1));c.lineTo((X(k,1)+X(k+1,1))/2,Math.max(Y(k,1),Y(k+1,1))+6);c.lineTo(X(k,1),Y(k,1));c.quadraticCurveTo(X(k,.5)+1,Y(k,.5),X(k,0),Y(k,0));c.fill()}
  /* l'emblème, tissé dans les cinq plis : même courbe que leurs bords */const q=(k,u)=>(1-u)*(1-u)*X(k,0)+2*u*(1-u)*(X(k,.5)+1)+u*u*X(k,1);LB.tisse(c,EMB4,(a,b)=>{const k=2.5+a/w*n,u=.4+b/h,i=k|0,r=k-i;return[q(k,u),y+h*u-.4*Math.cos(r*TAU),PLI4[i]-.41+.05*Math.sin(t*1.7+i)+(r<.14?.1:r>.84?-.1:0)]},EMB4);
  brise(c,[[x-3,y],[x+w+3,y]],T('fer',.3),3.4);c.fillStyle=T('neige',.95);c.fillRect(x-2,y-3.4,w+4,2.6)}
/* mécanisme de la porte : mêmes places et mêmes temps que la planche validée */
function porte(c,t,wx,ds){const dx=wx+96,dw=124,Y=YA+4,top=Y-196,sp=top+64,TY=sp-22,op=ds.open,pull=ds.pull;
  c.save();const p=new Path2D();p.moveTo(dx,Y+1);p.lineTo(dx,sp);p.quadraticCurveTo(dx+2,top+6,dx+dw/2,top);p.quadraticCurveTo(dx+dw-2,top+6,dx+dw,sp);p.lineTo(dx+dw,Y+1);p.closePath();c.clip(p);c.drawImage(Q.int,dx-13,top-2,150,Y-top+4);
  if(op>.02){c.globalAlpha=.5*op;poly(c,[[dx+40,Y-50],[dx+84,Y-50],[dx+120,Y+2],[dx+6,Y+2]],T('glace',.6));c.globalAlpha=1}
  /* tympan de bois ferré */
  c.fillStyle=T('bois',.24);c.fillRect(dx,top-4,dw,TY-top+4);for(let k=1;k<8;k++){c.fillStyle=T('bois',.08);c.fillRect(dx+k*dw/8,top,1.6,TY-top)}c.fillStyle='rgba(12,38,84,.4)';c.fillRect(dx,top-4,dw,TY-top+4);c.fillStyle=T('fer',.24);c.fillRect(dx,TY-7,dw,7);c.fillStyle=T('fer',.84);c.fillRect(dx,TY-7,dw,1.2);c.restore();
  const th=op*1.25,half=dw/2,wf=half*Math.cos(th),dn=half*Math.sin(th)*.22,ring=[];
  for(const sd of [-1,1]){const hx=sd<0?dx:dx+dw,n=8;for(let i=0;i<n;i++){const u=i/n,xa=hx-sd*wf*u,xb=hx-sd*wf*(u+1/n),d0=dn*(u+.5/n);c.drawImage(Q.bat,i*Q.bat.width/n,0,Q.bat.width/n,Q.bat.height,Math.min(xa,xb)-.3,TY+d0,Math.abs(xb-xa)+.6,Y-TY)}
    if(op>.02){c.globalAlpha=op*(sd<0?.42:.12);poly(c,[[hx,TY],[hx,Y],[hx-sd*wf,Y+dn],[hx-sd*wf,TY+dn]],T('pierre',.02));c.globalAlpha=1;brise(c,[[hx-sd*wf,TY+dn],[hx-sd*wf,Y+dn]],T('glace',.9),1.6)}ring.push([hx-sd*wf+sd*7,lp(TY,Y,.42)+dn])}
  const WH=[dx+dw/2,top-62],PL=[[dx-26,TY+6],[dx+dw+26,TY+6]],sag=12*(1-pull),jolt=ds.lt>2.8&&ds.lt<3.4?Math.sin(ds.lt*60)*1.5*(1-(ds.lt-2.8)/.6):0;
  PL.forEach((q,i)=>{const s=i?1:-1;poly(c,[[q[0]-6,q[1]-18],[q[0]+6,q[1]-18],[q[0]+4,q[1]],[q[0]-4,q[1]]],T('fer',.24));chaine(c,[WH[0]+s*18,WH[1]+11],[q[0],q[1]-8],sag*.5+jolt,1-pull);chaine(c,[q[0]-s*7,q[1]+2],ring[i],sag*.7+jolt,1-pull);
    c.fillStyle=T('fer',.2);c.beginPath();c.arc(q[0],q[1],8.6,0,TAU);c.fill();c.strokeStyle=T('fer',.8);c.lineWidth=1.3;c.beginPath();c.arc(q[0],q[1],7.6,-2.2,.4);c.stroke();c.fillStyle=T('fer',.6);c.beginPath();c.arc(q[0],q[1],2.6,0,TAU);c.fill();c.strokeStyle=T('fer',.5);c.lineWidth=2.8;c.beginPath();c.arc(ring[i][0],ring[i][1],5.4,0,TAU);c.stroke();c.strokeStyle=T('fer',.95);c.lineWidth=1;c.beginPath();c.arc(ring[i][0],ring[i][1],6.2,-2,.3);c.stroke()});
  poly(c,[[WH[0]-32,WH[1]-7],[WH[0]+32,WH[1]-7],[WH[0]+27,WH[1]+7],[WH[0]-27,WH[1]+7]],T('fer',.16));c.save();c.translate(WH[0],WH[1]);c.rotate(pull*.8+op*5.5);c.drawImage(Q.roue,-32,-32,64,64);c.restore();
  neige(c,WH[0]-13,WH[0]+13,WH[1]-28,5,5,-1);
  const d=ds.lt-2.8;if(d>.2)LB.fx.gerbe(c,WH[0],WH[1],(d-.2)/.9,20,90,T('glace',.95),5);PL.forEach((q,i)=>{if(d>.05)LB.fx.gerbe(c,(q[0]+ring[i][0])/2,(q[1]+ring[i][1])/2,(d-i*.05)/.7,12,60,T('glace',.9),i*3+7)})}
/* chaîne forgée : maillons de face et de champ, le givre s'en va quand elle se tend */
function chaine(c,a,b,sag,giv){const n=Math.max(4,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/7));const f=new Path2D(),g=new Path2D(),l=new Path2D();let q=a;for(let i=1;i<=n;i++){const u=i/n,p=[lp(a[0],b[0],u),lp(a[1],b[1],u)+Math.sin(u*Math.PI)*sag],mx_=(p[0]+q[0])/2,my=(p[1]+q[1])/2,an=Math.atan2(p[1]-q[1],p[0]-q[0]);
    if(i%2){f.moveTo(q[0]-Math.cos(an)*1.2,q[1]-Math.sin(an)*1.2);f.lineTo(p[0]+Math.cos(an)*1.2,p[1]+Math.sin(an)*1.2)}else{g.moveTo(mx_+Math.cos(an)*5,my+Math.sin(an)*5);g.ellipse(mx_,my,5,3.2,an,0,TAU)}l.moveTo(q[0]+Math.sin(an)*1.4,q[1]-Math.cos(an)*1.4);l.lineTo(mx_+Math.sin(an)*1.6,my-Math.cos(an)*1.6);q=p}
  c.lineCap='round';c.strokeStyle=T('fer',.2);c.lineWidth=3.6;c.stroke(f);c.lineWidth=2.4;c.stroke(g);c.strokeStyle=giv>.05?T('neige',.9,.3+.6*giv):T('fer',.8);c.lineWidth=1.1;c.stroke(l)}
/* ds : porte (pull, open, lt) ; au besoin mats : places des réverbères, voute : autre calque de ciel (intro) ; lan : x de la lanterne à l'écran ; END : place de la porte ; ciel() : dessiné entre le ciel et les cimes */
function decor(c,t,cam,ds,lan,END,ciel){fond(c,t,cam,{ciel,voute:ds.voute});const oB=cam*SA-VP[0]*(1-SA);
  const wx=PX(END-cam,YA);
  c.save();if(wx<960+E){c.beginPath();c.rect(-E,0,wx+E,540);c.clip()}
  bande(c,Q.ramb,PB,oB,172,YA+10-172);
  const pose=(i,u)=>{const x=PX(u-cam,YA);if(x<-E-60||x>960+E+60||END-u<60)return;if(CF4.p1.reverbere(c,i,x,t))return;
    c.drawImage(Q.rev,x-66,126,96,246);lanternePendue(c,x-34,154,t,i);if(i%2===0)banniere(c,x+5,176,t,i)};
  if(ds.mats)ds.mats.forEach((u,i)=>pose(i,u));else for(let i=Math.floor((cam-700)/480);i<=Math.ceil((cam+1500)/480);i++)pose(i,300+480*i);   /* un réverbère tous les 480 */
  c.restore();
  if(wx<960+E+60){c.drawImage(Q.fac,wx-48,0,FW,YA+10);porte(c,t,wx,ds)}
  dalles(c,cam,lan==null?-9e3:lan);
  if(wx<960+E+60){const p=[[wx+70,YA+2],[wx+246,YA+2],[wx+256,YA+13],[wx+60,YA+13]];poly(c,p,T('pierre',.72));poly(c,[p[3],p[2],[p[2][0],p[2][1]+6],[p[3][0],p[3][1]+6]],T('pierre',.3));brise(c,[p[0],p[1]],T('pierre',1),1.4)}
  bande(c,Q.face,PF,cam*SF-VP[0]*(1-SF),YF-8,84)}
/* premier plan, plus rapide que la terrasse */
function avant(c,t,cam){const every=560,o=cam*1.72;for(let k=Math.floor((o-E-220)/every);k<=Math.ceil((o+960+E)/every);k++){const x=k*every-o+HS(k,3)*90,i=k&1,y=462+HS(k,5)*14;const x2=(k+1)*every-o+HS(k+1,3)*90,y2=462+HS(k+1,5)*14;
    const n=18,q=[];for(let j=0;j<=n;j++){const u=j/n;q.push([lp(x+100,x2+14,u),lp(y+40,y2+40,u)+Math.sin(u*Math.PI)*(36+Math.sin(t*.8+k)*2.5)])}const pl=new Path2D(),an=new Path2D(),ng=new Path2D();   /* maillons de champ, de face, et leur neige : trois tracés pour toute la chaîne */
    for(let j=0;j<n;j++){const a=q[j],b=q[j+1],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,d=Math.hypot(b[0]-a[0],b[1]-a[1]),X=(b[0]-a[0])/d,Y=(b[1]-a[1])/d,l=d/2+2.4,v=j%2?-3:-6.6;if(mx<-E-l||mx>960+E+l)continue;
      if(j%2){pl.moveTo(mx-X*l,my-Y*l);pl.lineTo(mx+X*l,my+Y*l)}else{an.moveTo(mx+X*l,my+Y*l);an.ellipse(mx,my,l,5.4,Math.atan2(Y,X),0,TAU)}
      ng.moveTo(mx-X*l*.7-Y*v,my-Y*l*.7+X*v);ng.lineTo(mx+X*l*.7-Y*v,my+Y*l*.7+X*v)}
    c.lineCap='butt';c.strokeStyle=T('fer',.12);c.lineWidth=4;c.stroke(an);c.lineWidth=5;c.stroke(pl);c.strokeStyle=T('neige',.62,.7);c.lineWidth=1.3;c.stroke(ng);
    c.drawImage(Q.blocs[i],x-12,y,150,96)}}
return{prepare,decor,fond,dalles,avant,garde,chaine,banniere,ciel,PX,S,LU,VP,YA,YF,SA,SF,HS,E,Q,RG,TL,PAL}})();
