/* ---------- P1D : la terrasse de la tour IV (planche docs/planches/c4-p1-da.html) ----------
   La lune se lève derrière la rambarde, à droite : elle éclaire la mer de nuages, les dalles, le dos des Frères. La lanterne du Veilleur est la seule chaleur.
   Vraie fuite : ce qui est posé au sol glisse à la vitesse de son rang (PX), les pieds ne patinent pas. La terrasse est sans fin : lointains et rambarde sont des bandes qui se répètent.
   Chaque pièce est cuite à son premier usage (Q) ; P1D.prepare() en cuit une par appel, d'avance, pour que l'entrée en phase n'attende rien. */
const P1D=(()=>{
const {E,R,T,V,TAU,cl,lp,rn,lg,poly,B,ramp,ligne,brise,forme,rangs,bloc,neige,glacons,pic,tour,voile}=K4;
const LU=[668,172,146],VP=[480,246],Y0=404,YA=366,YF=466,SA=(YA-VP[1])/(Y0-VP[1]),SF=(YF-VP[1])/(Y0-VP[1]);
const S=y=>(y-VP[1])/(Y0-VP[1]),PX=(u,y)=>VP[0]+(u-VP[0])*S(y);      /* u : place à l'écran au rang Y0 */
const PB=1240,PF=1180;                                       /* périodes des bandes cuites : rambarde, face avant */
const kMax=()=>Math.min(LB.dpr,2),kLoin=()=>Math.min(1.5,kMax());
const PL=1472,PN=1300;                                                  /* périodes des lointains (cimes, tours) et de la mer de nuages */
function ciel(){const L=LU;return LB.cacheLayer(960+2*E,400,c=>{c.translate(E,0);const r=rn(5),X0=-E,W2=960+2*E;
  c.fillStyle=lg(c,0,0,0,384,[[0,'#07102e'],[.26,'#0f2a5e'],[.5,'#1f548d'],[.7,'#4a8db6'],[.86,'#93c6d2'],[1,'#dcebdc']]);c.fillRect(X0,0,W2,400);
  B(c,null,[X0-60,10,W2+60,120],34,'rgba(70,120,210,.07)',41,-.06,270,16);B(c,null,[X0-60,120,W2+60,120],36,'rgba(130,200,226,.08)',43,-.05,240,14);B(c,null,[X0-60,220,W2+60,120],34,'rgba(236,250,232,.05)',47,-.03,220,9);B(c,null,[X0-60,60,W2+60,180],20,'rgba(4,12,44,.10)',49,-.07,260,18);
  for(let i=0;i<170;i++){const x=X0+r()*W2,y=r()*r()*210;c.fillStyle='rgba(238,248,246,'+(.15+r()*.6)+')';c.fillRect(x,y,r()<.9?1:2,1)}
  LB.da.glow(c,L[0],L[1],L[2]*1.75,'196,230,232',.34);V.lune(c,L[0],L[1],L[2],['#f6f3dc','#d3e3e0','#8fb8cd','#41739f'],9);
  /* nuées sans trait, le jour sur le dos (LB.vol.nues) */const N=(x,y,w,h,s,a,b,al)=>V.nues(c,x-w/2,y-h*.7,w,h*1.8,s,a,b,al,1);
  N(250,226,430,44,11,'126,180,204','34,84,136',.85);N(900,238,340,46,23,'196,224,222','62,122,164',.85);N(470,122,230,18,37,'84,132,172','22,60,112',.7);N(-60,168,260,32,31,'88,146,180','26,70,122',.8);N(1080,150,240,28,71,'146,190,208','40,96,148',.8);
  },{k:kLoin()})}
/* cimes : deux plans, cuits ensemble par parallaxe ; ce qui dépasse d'un bord revient de l'autre */
const tuile=(w,x,m,f)=>{for(const k of [-1,0,1]){const X=x+k*w;if(X>-m&&X<w+m)f(X)}};
function cimes(){const w=PL;return LB.cacheLayer(w,220,c=>{c.translate(0,-170);const r=rn(31);let n=0;
  const rang=(x0,x1,o)=>{for(let x=x0;x<x1;){const h=o.h[0]+(o.q?r()*r():r())*o.h[1],l=o.w[0]+r()*o.w[1],s=100+n++*7;tuile(w,x,l,X=>pic(c,X,o.y,l,h,rn(s),o));x+=o.pas[0]+r()*o.pas[1]}};
  rang(0,w-150,{y:384,w:[230,150],h:[70,112],q:1,pas:[92,70],m:.5,k:.2,r:'loin',ne:.42});
  c.save();c.globalCompositeOperation='source-atop';voile(c,262,372,'#a9cfd9',.1,.9,0,w);c.restore();
  rang(30,w-150,{y:388,w:[210,150],h:[44,66],pas:[120,110],m:.27,k:.2,r:'loin',ne:.34});
  c.save();c.globalCompositeOperation='source-atop';voile(c,296,384,'#a9d3da',0,.8,0,w);c.restore()},{k:kLoin()})}
/* tours basses de l'ordre, courtine à arches et mer de nuages */
function tours(){const w=PL;return LB.cacheLayer(w,240,c=>{c.translate(0,-160);const r=rn(77);
  const A=[];for(let x=120;x<w-190;x+=300+r()*170)A.push([x,.62+r()*.42]);
  const y=334;c.fillStyle=T('pierre',.42);c.fillRect(0,y,w,70);for(let x=8;x<w;x+=46){c.fillStyle='#8fc0cf';c.beginPath();c.moveTo(x,410);c.lineTo(x,y+24);c.quadraticCurveTo(x+15,y+4,x+30,y+24);c.lineTo(x+30,410);c.fill();c.fillStyle=T('pierre',.74);c.fillRect(x+30,y+18,3,60);c.fillStyle=T('pierre',.26);c.fillRect(x+40,y+18,4,60)}
  c.fillStyle=T('pierre',.6);c.fillRect(0,y+1,w,3);neige(c,0,w,y,4,5,1);
  for(const [x,s] of A)tour(c,x,392,s,{fin:1.15,R:LB.vol.teinte(R.pierre,'#4f8bb0',.34),Rt:LB.vol.teinte(R.pierre,'#3d78a4',.3)});
  c.save();c.globalCompositeOperation='source-atop';voile(c,280,384,'#a9d3da',0,.86,0,w);c.restore()},{k:kLoin()})}
const RN=['#3d78a8','#5b97bc','#86b9cf','#b4d9de','#e0f0e4','#fbfcee'];
function nuages(){const w=PN+200;return LB.cacheLayer(w,120,c=>{V.houle(c,{x0:0,x1:w,y:44,h:30,rangs:3,R:RN,seed:12,lx:w*.55,larg:w*.75});c.globalCompositeOperation='destination-in';c.fillStyle=lg(c,0,0,w,0,[[0,'rgba(0,0,0,0)'],[200/w,'#000'],[1-200/w,'#000'],[1,'rgba(0,0,0,0)']]);c.fillRect(0,0,w,120)},{k:kLoin()})}
/* ---------- rambarde : garde-corps ajouré d'ogives, piliers, gardiens de pierre, travée tombée ; taillée pierre par pierre ---------- */
const lumB=(x,y)=>.3+.1*Math.sin(x*.011)+(372-y)/60*.12;
/* une pierre droite, coins (x, y) en haut à gauche ; un rang de pierres de l à l+dl */
const pr=(c,q,x,y,w,h,v)=>bloc(c,(a,z)=>[x+w*a,y+h*(1-z)],w,h,v,q);
const rg=(c,q,x0,x1,y,h,l,dl,v)=>{for(let x=x0;x<x1-1;){let w=l+dl*q();if(x+w>x1-l*.6)w=x1-x;pr(c,q,x+.5,y,w-1,h,v(x+w/2)+(q()-.5)*.1);x+=w}};
function garde(c,x0,y,sans,sd){/* gardien de pierre : moine encapuchonné, une lanterne de pierre pendue à ses mains jointes ; la lune le prend par la droite */
  const t=(v,a)=>T('pierre',v,a),q=rn(sd),P=d=>new Path2D(d);c.save();c.translate(x0,y);
  c.fillStyle=t(.04);c.fillRect(-23,-18,46,18);rg(c,q,-24,24,-12,12,16,14,x=>.34+x*.008);rg(c,q,-21,21,-18.5,6,18,12,x=>.5+x*.01);neige(c,-20,20,-18,3,sd,1);
  const drap=(p,b,L)=>{/* une masse drapée : l'ombre à gauche, le jour à droite, ses plis creusés */c.fillStyle=lg(c,b[0],0,b[1],0,[[0,t(.12)],[.34,t(.26)],[.68,t(.44)],[.9,t(.78)],[1,t(.6)]]);c.fill(p);c.save();c.clip(p);for(const [A,w,v] of L){const n=A.length;/* un pli : creux d'un côté, arête de l'autre */
      const G=A.map((e,i)=>[e[0]-w*(i/(n-1)*.7+.3),e[1]]),D=A.map((e,i)=>[e[0]+w*.55*(i/(n-1)*.7+.3),e[1]]);poly(c,[...A,...G.reverse()],t(v-.2,.85));poly(c,[...A,...D.reverse()],t(v+.16,.9));ligne(c,A.map(e=>[e[0]+.4,e[1]]),t(v+.42,.55),.8)}
    B(c,null,[b[0],-120,b[1]-b[0],110],16,t(1,.1),sd+b[1],-1.45,13,1.5);B(c,null,[b[0],-120,b[1]-b[0],110],14,t(0,.2),sd+3+b[1],-1.45,14,2);for(let i=0;i<26;i++){c.fillStyle=t(q()<.6?.04:.9,.35);c.fillRect(lp(b[0],b[1],q()),-116+100*q(),.8+q(),.8)}c.restore()};
  /* robe, ourlet qui casse sur le socle */
  drap(P('M-20 -17.5C-21 -34 -19 -58 -15 -76C-9 -86 10 -87 15 -77C20 -58 22 -36 21 -17.5C17 -15.5 13 -18.5 9 -16.5C4 -15 0 -18 -5 -16.4C-10 -15 -15 -18.4 -20 -17.5Z'),[-21,22],[[[[-11,-72],[-14,-44],[-16,-16]],5,.24],[[[-5,-52],[-8,-34],[-9,-16]],5,.28],[[[1,-40],[0,-28],[-1,-15]],4.4,.34],[[[8,-52],[8,-34],[8,-15]],5,.42],[[[13,-70],[14,-44],[15,-15]],4,.6]]);
  /* la lanterne, prise dans l'ombre des manches */
  c.fillStyle=t(.03,.6);c.fill(P('M-9 -58H9L10 -28H-10Z'));{const L=[[-6.4,.2],[-2.2,.34],[2.2,.5],[6.4,.78]];c.fillStyle=t(.03);c.fillRect(-6,-46,12,15);poly(c,[[-2.6,-34],[-1.6,-43],[0,-45],[1.8,-42],[2.6,-34]],T('glace',.42));poly(c,[[.2,-34],[0,-45],[1.8,-42],[2.6,-34]],T('glace',.7));for(const [x,v] of L){c.fillStyle=t(v);c.fillRect(x-.9,-46,1.8,15)}
    poly(c,[[-9,-46],[-5,-50.5],[5,-50.5],[9,-46]],t(.42));poly(c,[[1,-50.5],[5,-50.5],[9,-46],[3,-46]],t(.74));c.fillStyle=t(.9);c.fillRect(-5,-51,10,.9);c.fillStyle=t(.1);c.fillRect(-9,-46,18,1.4);pr(c,q,-8,-31.6,16,3.8,.52);ligne(c,[[0,-51],[0,-55]],t(.5),2);neige(c,-6,7,-50.5,2.2,sd+5,1);glacons(c,-7,7,-27.6,6,sd+6,3)}
  /* deux manches qui tombent des épaules, mains croisées sur l'anneau */
  drap(P('M-15 -78C-20 -68 -20 -56 -17 -47C-13 -43 -8 -45 -5 -52L-2 -59C-6 -61 -9 -67 -10 -75Z'),[-20,-1],[[[[-14,-74],[-15,-60],[-12,-46]],4,.3],[[[-10,-68],[-9,-58],[-7,-49]],3.4,.36]]);
  drap(P('M15 -79C20 -69 21 -57 18 -47C14 -42 9 -44 6 -52L2 -59C6 -61 9 -67 10 -76Z'),[0,22],[[[[13,-74],[14,-60],[13,-45]],4,.56],[[[9,-68],[8,-58],[8,-49]],3.4,.48]]);
  poly(c,[[-6,-51],[-1.6,-59.6],[-3,-60.6],[-8,-53]],t(.06));poly(c,[[6.6,-51],[2,-59.6],[3.4,-60.6],[8.6,-53]],t(.14));
  for(const [x,v] of [[-3.6,.38],[3.8,.7]])for(let k=0;k<4;k++){c.fillStyle=t(v-k*.05);c.beginPath();c.ellipse(x*(1-k*.1),-59+k*2,3.1-k*.2,1.35,x>0?.3:-.3,0,TAU);c.fill();c.fillStyle=t(v+.22,.7);c.fillRect(x-1.6,-59.7+k*2,2.6,.5)}
  if(!sans){/* la capuche, penchée : sa bouche d'ombre, l'épaisseur de son bord */
    drap(P('M-15 -74C-19 -86 -18 -102 -7 -112C-2 -117 5 -118 9 -114C17 -105 18 -88 15 -75C8 -70 -7 -69 -15 -74Z'),[-19,18],[[[[2,-114],[8,-98],[9,-76]],5,.46],[[[8,-112],[13,-98],[13,-78]],3.6,.62]]);
    c.fillStyle=t(.5);c.fill(P('M-14.6 -76C-18 -90 -14 -103 -6 -106.4C3 -105 7 -92 3.6 -76C-1 -72.6 -9 -72.6 -14.6 -76Z'));c.fillStyle=lg(c,0,-106,0,-74,[[0,t(.0)],[.6,t(.03)],[1,t(.14)]]);c.fill(P('M-13 -76.6C-15.6 -90 -12.4 -101 -6 -104C1 -102 4.4 -91 1.6 -76.6C-2 -74 -8.4 -74 -13 -76.6Z'));
    /* un menton de pierre, deviné */poly(c,[[-8,-82],[-4.6,-79],[-1,-82.4],[-1.6,-86],[-7.4,-86]],t(.17));ligne(c,[[-6,-106],[1,-103],[4.4,-92],[3.4,-78]],t(.86),1);neige(c,-9,13,-112,4,sd+7,1);glacons(c,-12,2,-103.6,6,sd+9,3)}
  else{/* tête tombée : le cou cassé montre sa tranche */poly(c,[[-13,-76],[-10,-83],[-5,-80],[-1,-87],[5,-82],[10,-85],[14,-76],[6,-72],[-6,-72]],t(.2));poly(c,[[-10,-83],[-5,-80],[-1,-87],[5,-82],[10,-85],[7,-77],[0,-75],[-7,-77]],t(.74));poly(c,[[-1,-87],[5,-82],[2,-76],[-3,-78]],t(.56));ligne(c,[[-10,-83],[-5,-80],[-1,-87],[5,-82],[10,-85]],t(1,.8),.9);brise(c,[[2,-76],[4,-68],[1,-62]],t(.02,.8),1)}
  neige(c,-18,-10,-76,3.6,sd+11,1);neige(c,10,19,-77,4,sd+13,1);glacons(c,-18,-8,-46,8,sd+15,4);glacons(c,8,18,-46,8,sd+17,4);c.restore()}
function rambarde(){const h0=172;return LB.cacheLayer(PB,YA+10-h0,c=>{c.translate(0,-h0);const b=YA+4,top=b-50,sd=7,t=(v,a)=>T('pierre',v,a);
  const PIL=[0,155,310,465,620,775,930,1085,1240];
  for(let i=0;i<PIL.length-1;i++){const a=PIL[i]+14,z=PIL[i+1]-14,w=z-a,tb=i===3,q=rn(211+i*17),n=5,pw=w/n,H=pw*.31,s0=top+31;
    c.save();if(tb){/* travée tombée : bord cassé */const g=new Path2D();g.moveTo(a-2,top-30);g.lineTo(a+34,top-30);g.lineTo(a+40,top+14);g.lineTo(a+30,top+24);g.lineTo(a+37,top+36);g.lineTo(a+26,b);g.lineTo(a-2,b);g.closePath();g.moveTo(z+2,top-30);g.lineTo(z-26,top-30);g.lineTo(z-30,top+12);g.lineTo(z-20,top+27);g.lineTo(z-28,b);g.lineTo(z+2,b);g.closePath();c.clip(g)}
    /* ce qu'on voit par les ogives baigne dans l'air bleu : le garde-corps se lit d'abord */c.fillStyle=lg(c,0,top+12,0,b-6,[[0,t(.5,.3)],[1,t(.4,.72)]]);c.fillRect(a,top+10,w,b-top-14);
    /* le tympan : deux pierres par ogive, taillées à la courbe */const vide=new Path2D(),pl=new Path2D();pl.rect(a,top+8,w,s0-top-8);for(let k=0;k<n;k++){const x=a+pw*(k+.5);for(const p of [vide,pl]){p.moveTo(x-H,s0+.1);p.quadraticCurveTo(x-H*.96,top+19,x,top+13);p.quadraticCurveTo(x+H*.96,top+19,x+H,s0+.1);p.closePath()}}
    c.save();c.clip(pl,'evenodd');c.fillStyle=t(.05);c.fillRect(a,top+8,w,s0-top);for(let k=0;k<n;k++)for(const e of [0,1])pr(c,q,a+pw*(k+e*.5)+.4,top+8,pw*.5-.8,s0-top-8.4,lumB(a+pw*(k+.5),top+16)+.04+(q()-.5)*.1);c.fillStyle=lg(c,0,top+8,0,top+15,[[0,t(0,.6)],[1,t(0,0)]]);c.fillRect(a,top+8,w,8);c.restore();
    /* l'épaisseur des arcs : l'intrados pris par la lune à gauche, sombre à droite */for(let k=0;k<n;k++){const x=a+pw*(k+.5);c.fillStyle=t(.66);c.beginPath();c.moveTo(x-H,s0);c.quadraticCurveTo(x-H*.96,top+19,x,top+13);c.lineTo(x,top+16.4);c.quadraticCurveTo(x-H*.6,top+21.5,x-H+2.8,s0);c.fill();c.fillStyle=t(.12);c.beginPath();c.moveTo(x+H,s0);c.quadraticCurveTo(x+H*.96,top+19,x,top+13);c.lineTo(x,top+15.2);c.quadraticCurveTo(x+H*.7,top+20.5,x+H-1.8,s0);c.fill()}
    /* les meneaux : base, fût à deux pans, chapiteau */for(let k=0;k<=n;k++){const x=a+pw*k,m=pw*.5-H,l=k===0?x:x-m,r=k===n?x:x+m;if(r-l<2)continue;const v=lumB(x,b-20);pr(c,q,l,s0+2.4,(r-l)*.62,b-9-s0-5.4,v-.02);pr(c,q,l+(r-l)*.62,s0+2.4,(r-l)*.38,b-9-s0-5.4,v+.34);c.fillStyle=t(0,.35);c.fillRect(l,s0+2.4,r-l,1.6);pr(c,q,l-1.2,s0-1,r-l+2.4,3.6,v+.18);pr(c,q,l-1.4,b-12.6,r-l+2.8,3.8,v+.12)}
    /* le socle, son appui sous la neige */rg(c,q,a,z,b-9,6,26,22,()=>.36);for(let k=0;k<n;k++){const x=a+pw*(k+.5);neige(c,x-H+1,x+H-1,b-8.6,2.6,sd+i*7+k,1)}
    /* main courante : un nez mouluré, posé en débord */rg(c,q,a-2,z+2,top+3.4,5.4,40,34,()=>.34);rg(c,q,a-2,z+2,top-2,6,40,34,()=>.56);c.fillStyle=t(0,.55);c.fillRect(a,top+8.8,w,1.6);neige(c,a-4,z+4,top-1,6.4,sd+i*5,1);glacons(c,a,z,top+8.6,13,sd+i*11,11);
    if(tb){/* la tranche cassée prend le jour */brise(c,[[a+33,top-3],[a+39.4,top+14],[a+29.4,top+24],[a+36.4,top+36],[a+25.6,b]],t(.78),2.2);brise(c,[[z-26,top-3],[z-29.6,top+12],[z-19.6,top+27],[z-27.6,b]],t(.2),2.2)}c.restore();
    if(tb){for(const [x,y,l,h,v] of [[a+44,b-8,17,9,.4],[a+60,b-5,11,6,.5],[z-40,b-9,15,10,.34]]){pr(c,q,x,y,l,h,v);neige(c,x,x+l,y,2.6,sd+x,1)}}}
  c.fillStyle=T('pierre',.2);c.fillRect(0,b-3,PB,14);
  /* piliers : quatre assises, la face de lune en retour, chapeau débordant ; deux gardiens, une lanterne de pierre brisée */
  PIL.forEach((x,i)=>{const w=15,q=rn(431+(i%8)*13),H=(b+4-top+14)/4,f=9;c.fillStyle=t(.03);c.fillRect(x-w,top-14,2*w,b-top+18);for(let k=0;k<4;k++){const y=top-14+k*H,v=.4-.03*k+(q()-.5)*.08;pr(c,q,x-w+.4,y+.4,2*w-f-.6,H-.8,v);bloc(c,(u,e)=>[x+w-f+(f-.3)*u,y+.6+(H-1.2)*(1-e)-1.2*u],f,H,.76-.03*k+(q()-.5)*.08,q)}
    c.fillStyle=lg(c,0,top-14,0,top-6,[[0,t(0,.6)],[1,t(0,0)]]);c.fillRect(x-w,top-14,2*w,8);pr(c,q,x-w-2,b-4,2*w+4-f,8,.38);pr(c,q,x+w+2-f,b-4,f,8,.72);
    pr(c,q,x-w-2.4,top-17.4,2*w+4.8-f,3.8,.36);pr(c,q,x+w+2.4-f,top-17.4,f,3.8,.72);pr(c,q,x-w-4,top-22,2*w+8-f,5,.56);pr(c,q,x+w+4-f,top-22,f,5,.88);
    if(i!==1&&i!==5){neige(c,x-w-3,x+w+3,top-21,7.4,41+(i%8),1);glacons(c,x-w-3,x+w+3,top-13.6,12,51+(i%8),6)}});
  garde(c,155,top-20,false,301);garde(c,775,top-20,true,302)},{k:kMax()})}
/* ---------- face avant : le nez des dalles, l'épaisseur de la terrasse, la neige qui déborde, les draperies de glace ---------- */
function face(){return LB.cacheLayer(PF,84,c=>{c.translate(0,-(YF-8));const y=YF,q=rn(617);
  rangs(c,null,[0,y+12,PF,72],20,58,(x,yy)=>.36-(yy-y)/80*.2,91,{bruit:.13});c.fillStyle=T('pierre',.03);c.fillRect(0,y-1,PF,14);rg(c,q,0,PF,y+1,10.5,62,44,()=>.5);c.fillStyle=lg(c,0,y+12,0,y+26,[[0,T('pierre',0,.85)],[1,T('pierre',0,0)]]);c.fillRect(0,y+12,PF,14);voile(c,y+16,y+78,'#071229',0,.66,0,PF);
  const r=rn(19);for(let i=0;i<5;i++){const x=70+i*236+r()*60,w=46+r()*60,n=Math.round(w/8);for(let k=0;k<n;k++){const xx=x+k*8+(r()-.5)*3,l=(18+44*Math.sin(Math.PI*k/(w/8)))*(.5+r()*.7),d=3.4+l*.05;poly(c,[[xx-d,y+3],[xx+d,y+3],[xx+d*.62,y+l*.4],[xx+d*.34,y+l*.72],[xx+.4,y+l],[xx-d*.4,y+l*.7],[xx-d*.72,y+l*.36]],T('glace',.24+.1*r()));poly(c,[[xx+.4,y+3],[xx+d,y+3],[xx+d*.62,y+l*.4],[xx+d*.34,y+l*.72],[xx+.4,y+l]],T('glace',.5+.16*r()));ligne(c,[[xx+d*.55,y+5],[xx+d*.3,y+l*.45],[xx+.6,y+l*.8]],T('glace',.98,.7),.8);if(r()<.5)poly(c,[[xx-d*.5,y+l*.2],[xx+d*.1,y+l*.26],[xx-d*.2,y+l*.42]],T('glace',.74,.6))}}
  glacons(c,0,PF,y+4,18,23,13);neige(c,-10,PF+10,y+1,7,29,1)},{k:kMax()})}
/* premier plan : deux blocs du parapet brisé, chaîne gelée ; indigo, jamais noirs */
function blocs(){return[0,1].map(i=>LB.cacheLayer(150,96,c=>{c.translate(12,20);const w=i?116:96,q=rn(61+i),f=16;c.fillStyle=T('pierre',.03);c.fillRect(0,10,w+7,70);for(let k=0;k<4;k++){const y=14+k*18,o=k%2?.38:.6;let x=0;for(const l of [o,1-o]){const L=(w-9)*l;pr(c,q,x+.6,y,L-1.2,17,.23-.02*k+(q()-.5)*.07);x+=L}
    bloc(c,(u,e)=>[w-9+f*u,y+.4+16.4*(1-e)-2*u],f,17,.5-.03*k+(q()-.5)*.08,q)}
  c.fillStyle=T('pierre',.03);c.fillRect(-4,12,w+13,3);pr(c,q,-5,6,w-3,7.4,.32);bloc(c,(u,e)=>[w-8+(f+3)*u,6+7.4*(1-e)-2*u],f,8,.62,q);/* l'anneau où la chaîne s'accroche, scellé dans le flanc */K4.CH().attache(c,w-1,22,5.6,.36);K4.CH().maille(c,w+6,23,.05,8,.5,1);neige(c,-6,w+10,8,12,71+i,1);glacons(c,0,w-12,13,16,81+i,9)},{k:kLoin()}))}
/* la chaîne gelée entre deux blocs (LB.chaine), cuite une fois : 560 de large, flèche 36 ; sa neige sur le dessus */
function chaineAvant(){return LB.cacheLayer(480,64,c=>{const P=[];for(let j=0;j<=40;j++){const u=j/40;P.push([4+472*u,12+Math.sin(u*Math.PI)*36])}LB.chaine.de('#1d3654','#7fa9c0').fil(c,P,8.4,.5);const r=rn(33);for(let j=1;j<40;j++)if(r()<.62){const [x,y]=P[j],l=3+4*r();neige(c,x-l,x+l,y-3.6,2.2+1.4*r(),j,1)}for(let j=3;j<39;j+=4)if(r()<.6)glacons(c,P[j][0]-3,P[j][0]+4,P[j][1]+4,9,j,4)},{k:kLoin()})}
/* une congère : dos arrondi par le vent, creux bleu, crête au jour */
const congere=s=>LB.cacheLayer(220,40,c=>{const r=rn(s),L=[];for(let i=0;i<=22;i++){const u=i/22,e=Math.pow(Math.sin(Math.PI*u),1.15)*(1-.35*u);L.push([6+208*u,33-24*e*(1+.05*Math.sin(u*13+s))])}const p=forme([...L,[200,37],[110,39.4],[20,37]]);c.fillStyle=lg(c,0,8,0,39,[[0,T('neige',.98)],[.42,T('neige',.8)],[.78,T('neige',.5)],[1,T('neige',.3)]]);c.fill(p);c.save();c.clip(p);
  /* le versant sous le vent reste à l'ombre, les vagues de neige suivent la pente */poly(c,[[6,33],[40,24],[84,13],[96,22],[88,30],[60,36],[6,40]],T('neige',.42,.5));for(let i=0;i<9;i++){const x=30+150*r(),y=18+16*r(),l=16+26*r();ligne(c,[[x-l,y+3],[x,y-1.4],[x+l,y+2]],T('neige',r()<.5?1:.34,.4),1+1.2*r())}B(c,null,[0,6,220,34],16,T('neige',1,.3),s*3,-.08,24,2);c.restore()},{k:kMax()});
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
  const q=rn(733),t=(v,a)=>T('pierre',v,a);
  /* angle de la tour : chaînage, une pierre longue, une courte, et leur retour vers la lune */
  for(let y=Y,i=0;y>-20;y-=30,i++){const w=i%2?34:22;c.fillStyle=t(.04);c.fillRect(-6,y-30,w+7,30);bloc(c,(u,v)=>[-6+9*u,y-.6-28.8*v],9,29,.74+.04*(i%3),q,-1);bloc(c,(u,v)=>[3.4+(w-3.4)*u,y-.6-28.8*v],w-3,29,.46+.05*(i%3),q,-1)}
  /* contreforts : assises, flanc de lune, flanc d'ombre, glacis de pierre sous la neige, socle */
  for(const [x,w] of [[318,46],[520,46]]){for(const [x0,y0,x1] of [[x,60,x+w],[x-6,Y-40,x+w+6]]){c.fillStyle=t(.04);c.fillRect(x0,y0,x1-x0,Y-y0);const n=Math.round((Y-y0)/24),h=(Y-y0)/n;for(let k=0;k<n;k++){const y=y0+k*h,z=k%2?.4:.62,m=x1-x0-18;pr(c,q,x0+.4,y+.5,9,h-1,.62+(q()-.5)*.08);pr(c,q,x0+9.6,y+.5,m*z-.8,h-1,.4+(q()-.5)*.09);pr(c,q,x0+9.6+m*z,y+.5,m*(1-z)-.8,h-1,.38+(q()-.5)*.09);pr(c,q,x1-8.6,y+.5,8.2,h-1,.16+(q()-.5)*.06)}}
    c.fillStyle=lg(c,0,60,0,72,[[0,t(0,.6)],[1,t(0,0)]]);c.fillRect(x,60,w,12);poly(c,[[x-4,60],[x+w/2,34],[x+w+4,60]],t(.1));for(const e of [-1,1])for(let k=0;k<2;k++){const X=x+w/2,d=w/2+4;bloc(c,(u,v)=>{const a=(k+v*.96)/2,r=e<0?1-u:u;return[X+e*d*(1-a)*r,60-26*a]},d*(1-k*.5),13,e<0?.6:.34,q,-1)}
    neige(c,x-4,x+w+4,58,10,53+x,-1);neige(c,x-7,x+w+7,Y-40,8,57+x,-1)}
  /* corniche haute, sous la neige : un nez, une gorge, des corbeaux */
  c.fillStyle=t(.04);c.fillRect(-10,22,FW,20);rg(c,q,-10,FW,22,8.6,54,40,()=>.58);rg(c,q,-7,FW,30.8,5.6,40,30,()=>.36);for(let x=2;x<FW;x+=29)pr(c,q,x,36.6,11,9,.34);c.fillStyle=lg(c,0,37,0,54,[[0,t(0,.7)],[1,t(0,0)]]);c.fillRect(-6,37,FW,17);neige(c,-12,FW,22,9,63,-1);glacons(c,-8,FW,36,32,65,11);
  /* deux baies aveugles, gelées */
  for(const x of [402,608]){const p=new Path2D('M'+(x-20)+' 236V146Q'+(x-18)+' 116 '+x+' 100Q'+(x+18)+' 116 '+(x+20)+' 146V236Z');c.fillStyle=T('pierre',.62);c.save();c.translate(x,170);c.scale(1.24,1.13);c.translate(-x,-170);c.fill(p);c.restore();c.fillStyle=T('pierre',.03);c.fill(p);c.save();c.clip(p);poly(c,[[x-20,250],[x-20,90],[x-12,90],[x-12,250]],T('pierre',.1));for(let k=0;k<7;k++)poly(c,[[x-20+k*6.4,100],[x-14+k*6.4,100],[x-17+k*6.4,140+((k*37)%60)]],T('glace',.3+.08*(k%3)));c.fillStyle=T('fer',.3);c.fillRect(x-1.2,96,2.4,150);c.fillRect(x-22,170,44,2.4);c.restore();neige(c,x-26,x+26,240,8,67+x,-1)}
  /* portail : trois voussures en retrait, claveaux, clef à lanterne */
  const og=(m,y0)=>{const p=new Path2D();p.moveTo(dx-m,y0);p.lineTo(dx-m,sp);p.quadraticCurveTo(dx-m+2,top+6-m*.7,cx,top-m*1.35);p.quadraticCurveTo(dx+dw+m-2,top+6-m*.7,dx+dw+m,sp);p.lineTo(dx+dw+m,y0);p.closePath();return p};
  /* chaque voussure : un creux noir, puis ses claveaux et ses piédroits taillés un à un ; pt(m, u) court sur la courbe d'og, de la gauche à la droite */
  const pt=(m,u)=>{const g=u<.5,k=g?u*2:2-u*2,a=1-k,X=a*a*-m+2*a*k*(2-m)+k*k*dw/2,yy=a*a*sp+2*a*k*(top+6-m*.7)+k*k*(top-m*1.35);return[g?dx+X:dx+dw-X,yy]};
  c.fillStyle=t(.1);c.fill(og(35,Y));
  [[34.6,27.4,.56,9],[24.6,16.4,.47,8],[13.6,4.4,.6,7]].forEach(([mo,mi,v,n],i)=>{c.save();const p=new Path2D(og(mo,Y));p.addPath(og(mi,Y));c.fillStyle=t(.05);c.fill(p,'evenodd');
    for(let k=0;k<n*2;k++){const a=(k+.03)/(2*n),b=(k+.97)/(2*n),m=(a+b)/2;bloc(c,(u,z)=>pt(lp(mi,mo,z),a+(b-a)*u),15,mo-mi,v-.24*m+(q()-.5)*.1,q,-1)}
    for(const e of [0,1])for(let y=sp,k=0;y<Y-1;y+=25.5,k++){const h=Math.min(25,Y-y),x=e?dx+dw+mi:dx-mo;pr(c,q,x+.4,y+.5,mo-mi-.8,h-1,v-(e?.24:0)+(q()-.5)*.09)}
    /* l'ombre que l'ordre du dehors jette sur celui du dedans */if(i){c.clip(p,'evenodd');c.strokeStyle=t(0,.4);c.lineWidth=4;c.stroke(og(mo,Y))}c.restore()});
  /* chapiteaux et bases des piédroits, la clef */for(const e of [0,1]){const x=e?dx+dw+2:dx-37;pr(c,q,x,sp-5,35,6,e?.4:.66);pr(c,q,x+(e?0:2),sp+1.4,33,3.4,e?.24:.44);pr(c,q,x-(e?0:2),Y-12,37,12,e?.3:.5)}
  bloc(c,(u,v)=>[cx+(u-.5)*(15+9*v),top-3-43*v],20,42,.62,q,-1);
  c.save();c.globalCompositeOperation='destination-out';c.fill(og(0,Y+1));c.restore();
  /* neige et glace sur l'archivolte, seuil */
  c.save();c.translate(cx,0);for(const s of [-1,1])for(let k=0;k<5;k++){const u=k/5,x=s*(8+u*78),y=top-42+u*u*66;c.save();c.translate(x,y);c.rotate(s*(.3+u*.55));neige(c,-11,11,0,7,81+k*3+s,-1);c.restore()}c.restore();glacons(c,dx+2,dx+dw-2,top+46,20,83,8)
  },{k:kMax()})}
function interieur(){return LB.cacheLayer(150,210,c=>{const Y=208;c.fillStyle=lg(c,0,0,0,Y,[[0,'#040914'],[.7,'#091a30'],[1,'#123150']]);c.fillRect(0,0,150,210);   /* les archives devinées : allée, rayonnages, reflet de lune au sol */
  for(const s of [-1,1])for(let k=0;k<4;k++){const x=75+s*(20+k*15),h=70+k*34;poly(c,[[x,Y-24+k*7],[x,Y-24-h],[x+s*13,Y-24-h-20],[x+s*13,Y-20+k*8]],T('pierre',.1+k*.045));for(let y=0;y<h;y+=15)brise(c,[[x,Y-30-y],[x+s*13,Y-30-y*1.12]],T('pierre',.36,.5),1)}
  poly(c,[[63,Y-26],[87,Y-26],[128,Y+2],[22,Y+2]],T('pierre',.32));for(let k=0;k<4;k++)brise(c,[[60-k*9,Y-22+k*6],[90+k*9,Y-22+k*6]],T('pierre',.6,.5),1)},{k:kMax()})}
function battant(){const {BO}=K4,rp=LB.bois.rectP;return LB.cacheLayer(64,176,c=>{c.fillStyle='#04060e';c.fillRect(0,0,64,176);for(let k=0;k<5;k++)BO.planche(c,rp(k*12.8+.4,-1,12,178),178,12,.36+.05*(k%2)-.02*k,41+k,{j:0});
  /* une traverse en haut et en bas, clouée par-dessus */for(const y of [2,158]){c.fillStyle='rgba(3,6,16,.5)';c.fillRect(0,y+13,64,3.4);BO.planche(c,rp(0,y,64,13),64,13,.42,51+y,{j:0});for(const x of [7,20,33,46,58])BO.clou(c,x,y+6.4,1.7,.55,x+y)}
  /* pentures : la bande finit en fer de lance */for(const y of [30,84,134]){c.fillStyle='rgba(3,6,16,.45)';c.fillRect(0,y+9,46,3);BO.bande(c,rp(0,y,60,9),60,9,.38,61+y,{pointe:18,clous:[.1,.3,.5],q:1.9,coule:0})}
  voile(c,0,176,'#0b2145',.22,.34,0,64);neige(c,-2,66,176,15,15,1)},{k:kMax()})}
function tympan(){const {BO}=K4,rp=LB.bois.rectP;return LB.cacheLayer(124,60,c=>{for(let k=0;k<9;k++)BO.planche(c,rp(k*13.8+.3,-1,13.2,62),62,13,.3+.04*(k%2),71+k,{j:0});voile(c,0,60,'#0b2145',.5,.2,0,124);BO.bande(c,rp(0,38,124,8),124,8,.36,81,{clous:[.08,.24,.4,.6,.76,.92],q:1.8,coule:0})},{k:kMax()})}
/* le seuil : deux longues pierres usées au milieu, vues de dessus, et leur nez */
function seuil(){return LB.cacheLayer(204,22,c=>{const q=rn(93),X=(u,y)=>lp(14-y*.9,190+y*.9,u);c.fillStyle=T('pierre',.05);c.fillRect(3,1,198,20);for(const [a,b] of [[0,.42],[.425,1]]){bloc(c,(u,v)=>{const y=1+11.4*(1-v),w=lp(a,b,u);return[X(w,y),y+1.2*Math.sin(Math.PI*w)*(1-v)]},80,12,.66+(q()-.5)*.06,q);bloc(c,(u,v)=>{const w=lp(a,b,u);return[X(w,12),13+6.6*(1-v)+1.2*Math.sin(Math.PI*w)]},80,7,.36,q)}},{k:kMax()})}
function roue(){return LB.cacheLayer(64,64,c=>{c.translate(32,32);const f=v=>T('fer',v);c.strokeStyle=f(.2);c.lineWidth=7;c.beginPath();c.arc(0,0,22,0,TAU);c.stroke();c.strokeStyle=f(.5);c.lineWidth=2.4;c.beginPath();c.arc(0,0,20.4,0,TAU);c.stroke();
  for(let k=0;k<8;k++){c.save();c.rotate(k*TAU/8);poly(c,[[-2,0],[2,0],[1.6,21],[-1.6,21]],f(.26));poly(c,[[.4,0],[2,0],[1.6,21],[.4,21]],f(.66));poly(c,[[-3.6,24],[3.6,24],[2.4,31],[-2.4,31]],f(.34));c.restore()}c.fillStyle=f(.36);c.beginPath();c.arc(0,0,7,0,TAU);c.fill();c.fillStyle=f(.86);c.beginPath();c.arc(1.6,-1.8,2.6,0,TAU);c.fill()},{k:kMax()})}
/* recettes : nom -> pièce. usage : partout (menu et phase), ou la porte seule, au bout de la phase */
const nu=(s,i)=>LB.cacheLayer(340,110,q=>V.nues(q,45,40,250,46,s,i?'206,230,224':'112,166,194',i?'70,128,168':'34,82,134',1,1),{k:1.5});
const REC={ciel,cong:()=>[congere(3),congere(8)],chn:chaineAvant,cimes,tours,nua:nuages,ramb:rambarde,face,blocs,rev:reverbere,fan:fanalGele,nu:()=>[nu(3,0),nu(8,1)],vig:()=>LB.cacheLayer(480,270,c=>{const g=c.createRadialGradient(246,130,130,240,140,300);g.addColorStop(0,'rgba(3,10,34,0)');g.addColorStop(1,'rgba(3,10,34,.62)');c.fillStyle=g;c.fillRect(0,0,480,270)},{k:.5}),
  fac:facade,int:interieur,bat:battant,roue,tym:tympan,seuil},PORTE=['fac','int','bat','roue','tym','seuil'];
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
function dalles(c,cam,lan,lim){lim=lim||9e9;c.save();c.beginPath();c.rect(-E,YA,960+2*E,YF-YA);c.clip();c.fillStyle='#123058';c.fillRect(-E,YA,960+2*E,YF-YA);
  const cl_=new Path2D(),om=new Path2D(),to=new Path2D(),so=new Path2D(),ng=new Path2D(),ng2=new Path2D(),fi=new Path2D(),ch=new Path2D();
  for(let i=0;i<RG.length-1;i++){const ya=RG[i]+.8,yb=RG[i+1]-.9,ym=(ya+yb)/2,s0=S(ya),off=(i%2)*TL/2+i*13,lo=(-E-VP[0])/s0+VP[0],hi=(960+E-VP[0])/s0+VP[0];
    for(let k=Math.floor((cam+lo-off)/TL)-1;k<=Math.ceil((cam+hi-off)/TL);k++){const u0=k*TL+off-cam,u1=u0+TL,a=PX(u0,ya)+.8,b=PX(u1,ya)-.8,d=PX(u1,yb)-1,e=PX(u0,yb)+1;if(d<-E||e>960+E)continue;
      const h=HS(k,i),xm=(a+b+d+e)/4,m=1-Math.min(1,Math.abs(xm-LU[0]-(ym-YA)*.1)/(430+i*30)),q=Math.hypot((xm-lan)/190,(ym-412)/62),w=q<1?Math.round((1-q)*(1-q)*.75*7+1.6*(1-q)+h*.7):0,v=Math.round((.2+.52*m*m*(3-2*m)+.13*(h-.5)-.02*i)*23);
      c.fillStyle=PAL[Math.max(0,Math.min(7,w))*24+Math.max(0,Math.min(23,v))];c.beginPath();c.moveTo(a,ya);c.lineTo(b,ya);c.lineTo(d,yb);c.lineTo(e,yb);c.closePath();c.fill();
      cl_.moveTo(a+1,ya+.7);cl_.lineTo(b-1,ya+.7);cl_.lineTo(d-.6,yb-1);om.moveTo(e+1,yb-.8);om.lineTo(d-1,yb-.8);
      const h2=HS(k+9,i+3),h3=HS(k+31,i+7),X=(z,y)=>PX(u0+TL*z,y);
      /* méplats usés, taillés dans la dalle : un clair, un creux */
      for(let j=0;j<2;j++){const z=.06+.5*HS(k+j*5,i+11),l=.2+.22*h2,y=lp(ya,yb,.16+.3*HS(k+j*3,i+17)),y2=y+(yb-ya)*(.26+.2*h3),p=j?so:to;p.moveTo(X(z,y),y);p.lineTo(X(z+l*.9,y),y+.4);p.lineTo(X(z+l,y2),y2);p.lineTo(X(z+l*.3,y2),y2-.7);p.closePath()}
      /* l'épaisseur : le chanfrein du bas et celui de droite dans l'ombre */ch.moveTo(e,yb);ch.lineTo(d,yb);ch.lineTo(d-2.4,yb-2.6-i*.3);ch.lineTo(e+2.4,yb-2.6-i*.3);ch.closePath();ch.moveTo(b,ya);ch.lineTo(d,yb);ch.lineTo(d-3,yb-2);ch.lineTo(b-2.6,ya+1.4);ch.closePath()
      if(h2>.52){const w1=.14+.3*h3,z=.1+.5*h,y=yb-(yb-ya)*.12,hh=(yb-ya)*(.2+.2*h3);ng.moveTo(X(z-w1,y),y);ng.quadraticCurveTo(X(z-w1*.4,y),y-hh*1.5,X(z+w1*.3,y),y-hh);ng.quadraticCurveTo(X(z+w1*1.1,y),y-hh*.6,X(z+w1*1.2,y),y);ng.quadraticCurveTo(X(z,y),y+hh*.7,X(z-w1,y),y);ng2.moveTo(X(z-w1*.5,y),y-hh*.3);ng2.quadraticCurveTo(X(z,y),y-hh*1.15,X(z+w1*.8,y),y-hh*.35);ng2.quadraticCurveTo(X(z+w1*.2,y),y-hh*.1,X(z-w1*.5,y),y-hh*.3)}
      if(h3>.8){fi.moveTo(X(.3,ya),ya);fi.lineTo(X(.42,ym),ym);fi.lineTo(X(.36,ym+3),ym+3);fi.lineTo(X(.55,yb),yb)}}}
  c.lineCap='butt';c.strokeStyle='rgba(6,20,52,.42)';c.lineWidth=1.5;c.stroke(om);c.fillStyle='rgba(6,22,58,.2)';c.fill(ch);c.fillStyle='rgba(8,28,66,.13)';c.fill(so);c.fillStyle='rgba(240,252,240,.1)';c.fill(to);c.strokeStyle='rgba(236,250,240,.5)';c.lineWidth=1;c.stroke(cl_);c.strokeStyle='rgba(6,20,52,.5)';c.lineWidth=1.1;c.stroke(fi);c.fillStyle='rgba(158,204,220,.85)';c.fill(ng);c.fillStyle='rgba(246,252,240,.9)';c.fill(ng2);
  /* ombre de la rambarde, portée vers nous par la lune basse : la main courante, puis chaque pilier */
  c.fillStyle='rgba(8,26,66,.44)';c.fillRect(-E,YA,960+2*E,6);for(let k=Math.floor((cam*SA-E-60)/155)-1;k<(cam*SA+960+E)/155+2;k++){const x=k*155-cam*SA+VP[0]*(1-SA);if(x<-E-60||x>1000+E)continue;const p=y=>LU[0]+(x-LU[0])*(1+(y-YA)*.0052);c.beginPath();c.moveTo(x-15,YA);c.lineTo(x+15,YA);c.lineTo(p(YF)+21,YF);c.lineTo(p(YF)-21,YF);c.fill()}
  c.restore();
  /* congères au pied de la rambarde */
  for(let k=Math.floor((cam*SA-E-120)/150)-1;k<(cam*SA+960+E)/150+1;k++){const h=HS(k,77),x=k*150+h*80-cam*SA,w=46+h*56;if(x<-E-w-6||x>960+E+w+6||x+w>lim)continue;c.drawImage(Q.cong[k&1],x-w*1.06,YA-14-h*8,w*2.12,24+h*8)}}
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
const PLI4=[.34,.5,.28,.46,.62],EMB4={l:LB.signe.de(1.12,1).l,w:1.6,pas:1.1,ton:l=>T('or',.61+l*.95,.8)};
function banniere(c,x,y,t,i){const g=.5+.5*Math.sin(t*.37+i*1.7),n=5,w=38,h=92,X=(k,u)=>x+k/n*w+Math.sin(t*1.7-u*2.6+k*.5+i)*(1+3.4*g)*u,Y=(k,u)=>y+u*(h+[0,-12,8,-18,4,-9][k])+Math.sin(k*1.4)*1.5;
  for(let k=0;k<n;k++){const v=PLI4[k]+.05*Math.sin(t*1.7+k);c.fillStyle=T('robe',v);c.beginPath();c.moveTo(X(k,0),Y(k,0));c.lineTo(X(k+1,0),Y(k+1,0));c.quadraticCurveTo(X(k+1,.5)+1,Y(k+1,.5),X(k+1,1),Y(k+1,1));c.lineTo((X(k,1)+X(k+1,1))/2,Math.max(Y(k,1),Y(k+1,1))+6);c.lineTo(X(k,1),Y(k,1));c.quadraticCurveTo(X(k,.5)+1,Y(k,.5),X(k,0),Y(k,0));c.fill()}
  /* le creux de chaque pli tient l'ombre, son dos un filet de lune */c.fillStyle=T('robe',.04,.55);c.beginPath();for(let k=1;k<n;k++){const e=PLI4[k]<PLI4[k-1]?1:-1;c.moveTo(X(k,0),Y(k,0));c.quadraticCurveTo(X(k,.5)+1,Y(k,.5),X(k,1),Y(k,1));c.quadraticCurveTo(X(k,.5)+1+e*3.4,Y(k,.5),X(k,0)+e*1.2,Y(k,0))}c.fill();c.strokeStyle=T('robe',.86,.5);c.lineWidth=.8;c.beginPath();for(let k=1;k<n;k+=2){c.moveTo(X(k,.03),Y(k,.03));c.quadraticCurveTo(X(k,.5)+1,Y(k,.5),X(k,.97),Y(k,.97))}c.stroke();
  /* l'emblème, tissé dans les cinq plis : même courbe que leurs bords */const q=(k,u)=>(1-u)*(1-u)*X(k,0)+2*u*(1-u)*(X(k,.5)+1)+u*u*X(k,1);LB.tisse(c,EMB4,(a,b)=>{const k=2.5+a/w*n,u=.4+b/h,i=k|0,r=k-i;return[q(k,u),y+h*u-.4*Math.cos(r*TAU),PLI4[i]-.41+.05*Math.sin(t*1.7+i)+(r<.14?.1:r>.84?-.1:0)]},EMB4);
  brise(c,[[x-3,y],[x+w+3,y]],T('fer',.3),3.4);c.fillStyle=T('neige',.95);c.fillRect(x-2,y-3.4,w+4,2.6)}
/* mécanisme de la porte : mêmes places et mêmes temps que la planche validée */
/* où la porte vient d'être dessinée, en pixels de l'image : la lumière part de là */
const SEUIL=[0,0];
function porte(c,t,wx,ds){const dx=wx+96,dw=124,Y=YA+4,top=Y-196,sp=top+64,TY=sp-22,op=ds.open,pull=ds.pull;{const m=c.getTransform(),X=dx+dw/2;SEUIL[0]=m.a*X+m.c*Y+m.e;SEUIL[1]=m.b*X+m.d*Y+m.f}
  c.save();const p=new Path2D();p.moveTo(dx,Y+1);p.lineTo(dx,sp);p.quadraticCurveTo(dx+2,top+6,dx+dw/2,top);p.quadraticCurveTo(dx+dw-2,top+6,dx+dw,sp);p.lineTo(dx+dw,Y+1);p.closePath();c.clip(p);c.drawImage(Q.int,dx-13,top-2,150,Y-top+4);
  if(op>.02){c.globalAlpha=.5*op;poly(c,[[dx+40,Y-50],[dx+84,Y-50],[dx+120,Y+2],[dx+6,Y+2]],T('glace',.6));c.globalAlpha=1}
  /* tympan de bois ferré */
  c.drawImage(Q.tym,dx,top-4,dw,60);c.restore();
  const th=op*1.25,half=dw/2,wf=half*Math.cos(th),dn=half*Math.sin(th)*.22,ring=[];
  for(const sd of [-1,1]){const hx=sd<0?dx:dx+dw,n=8;c.save();if(sd>0){c.translate(2*dx+dw,0);c.scale(-1,1)}   /* le vantail de droite est le gauche, retourné */for(let i=0;i<n;i++){const u=i/n,d0=dn*(u+.5/n);c.drawImage(Q.bat,i*Q.bat.width/n,0,Q.bat.width/n,Q.bat.height,dx+wf*u-.3,TY+d0,wf/n+.6,Y-TY)}c.restore();
    if(op>.02){c.globalAlpha=op*(sd<0?.42:.12);poly(c,[[hx,TY],[hx,Y],[hx-sd*wf,Y+dn],[hx-sd*wf,TY+dn]],T('pierre',.02));c.globalAlpha=1;brise(c,[[hx-sd*wf,TY+dn],[hx-sd*wf,Y+dn]],T('glace',.9),1.6)}ring.push([hx-sd*wf+sd*7,lp(TY,Y,.42)+dn])}
  const WH=[dx+dw/2,top-62],PL=[[dx-26,TY+6],[dx+dw+26,TY+6]],sag=12*(1-pull),jolt=ds.lt>2.8&&ds.lt<3.4?Math.sin(ds.lt*60)*1.5*(1-(ds.lt-2.8)/.6):0;
  PL.forEach((q,i)=>{const s=i?1:-1;poly(c,[[q[0]-6,q[1]-18],[q[0]+6,q[1]-18],[q[0]+4,q[1]],[q[0]-4,q[1]]],T('fer',.24));chaine(c,[WH[0]+s*18,WH[1]+11],[q[0],q[1]-8],sag*.5+jolt,1-pull);chaine(c,[q[0]-s*7,q[1]+2],ring[i],sag*.7+jolt,1-pull);
    c.fillStyle=T('fer',.2);c.beginPath();c.arc(q[0],q[1],8.6,0,TAU);c.fill();c.strokeStyle=T('fer',.8);c.lineWidth=1.3;c.beginPath();c.arc(q[0],q[1],7.6,-2.2,.4);c.stroke();c.fillStyle=T('fer',.6);c.beginPath();c.arc(q[0],q[1],2.6,0,TAU);c.fill();c.strokeStyle=T('fer',.5);c.lineWidth=2.8;c.beginPath();c.arc(ring[i][0],ring[i][1],5.4,0,TAU);c.stroke();c.strokeStyle=T('fer',.95);c.lineWidth=1;c.beginPath();c.arc(ring[i][0],ring[i][1],6.2,-2,.3);c.stroke()});
  poly(c,[[WH[0]-32,WH[1]-7],[WH[0]+32,WH[1]-7],[WH[0]+27,WH[1]+7],[WH[0]-27,WH[1]+7]],T('fer',.16));c.save();c.translate(WH[0],WH[1]);c.rotate(pull*.8+op*5.5);c.drawImage(Q.roue,-32,-32,64,64);c.restore();
  c.drawImage(Q.neiR||(Q.neiR=LB.cacheLayer(40,20,g=>neige(g,7,33,11,5,5,-1),{k:kMax()})),WH[0]-20,WH[1]-39,40,20);
  const d=ds.lt-2.8;if(d>.2)LB.fx.gerbe(c,WH[0],WH[1],(d-.2)/.9,20,90,T('glace',.95),5);PL.forEach((q,i)=>{if(d>.05)LB.fx.gerbe(c,(q[0]+ring[i][0])/2,(q[1]+ring[i][1])/2,(d-i*.05)/.7,12,60,T('glace',.9),i*3+7)})}
/* la chaîne commune, dans le fer du C4 : gros maillons forgés vus de près, sans pointillé ; les touches de rouille y sont des coups de marteau bleu nuit.
   Kevin, 29 déc. 2026 : « Les épaissirs étaient une bonne chose, juste la réalisation qui va pas ». sn : nombre de paquets de neige que ses maillons portent */
const forge4=r=>LB.chaine((k,v,a)=>k==='ombre'?T(r,0,a):k==='rouille'?T(r,.12+.42*v,a):T(r,v,a)),FER4=forge4('fer'),CH4={s:6.6,fil:.37,v:.66,sent:[.74,.52]};
const fer4=()=>LB.chaine.de(T('fer',.42),T('fer',.92));
/* l'acier de la salle (31-p2-salle.js) n'est pas encore là au chargement */let AC4=null,FLOC=null;const floc=()=>FLOC||(FLOC=[0,1,2].map(i=>LB.cacheLayer(16,12,c=>{const l=2+.5*i;c.translate(8,7);neige(c,-l,l,0,1.3+.2*i,40+i,1)},{k:kLoin()})));
function tend(c,K,a,b,sag,v,sn){const P=[];for(let i=0;i<=32;i++){const u=i/32;P.push([lp(a[0],b[0],u),lp(a[1],b[1],u)+Math.sin(u*Math.PI)*sag])}
  const M=K.fil(c,P,CH4.s,v,{pres:'cuit',ep:CH4.fil});if(sn)for(let i=1;i<sn;i++){const m=M[Math.round(i/sn*M.length+(i%2?1:-1))];if(m)c.drawImage(floc()[i%3],m[0]-8,m[1]-CH4.s*.56-7,16,12)}}
const chaine=(c,a,b,sag,giv)=>tend(c,FER4,a,b,sag,CH4.v,0);
/* les chaînes de la Sentinelle : l'acier de son armure ; loin : celle qui passe derrière ses jambes, plus éteinte */
const entrave=(c,a,b,sag,loin)=>tend(c,AC4||(AC4=forge4('acier')),a,b,sag,CH4.sent[loin?1:0],4);
/* ce qui la retient : au sol, un œillet de fer scellé dans la dalle ; au harnois, une platine rivée et son anneau */
function scelle(c,p){const K=fer4(),a=new Path2D();K.couche(c,p[0],p[1]+2,6.4,.5);a.ellipse(p[0],p[1]-8,5.6,7.6,0,0,TAU);K.fer(c,a,3.2,.6,0,1)}
const platine=(c,p)=>fer4().attache(c,p[0],p[1],6.4,.62);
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
  dalles(c,cam,lan==null?-9e3:lan,wx+56);
  if(wx<960+E+60){c.drawImage(Q.seuil,wx+56,YA+1,204,22)}
  bande(c,Q.face,PF,cam*SF-VP[0]*(1-SF),YF-8,84)}
/* premier plan, plus rapide que la terrasse */
function avant(c,t,cam){const every=560,o=cam*1.72;for(let k=Math.floor((o-E-220)/every);k<=Math.ceil((o+960+E)/every);k++){const x=k*every-o+HS(k,3)*90,i=k&1,y=462+HS(k,5)*14;const x2=(k+1)*every-o+HS(k+1,3)*90,y2=462+HS(k+1,5)*14;
    c.save();c.transform(1,(y2-y)/(x2-x-86),0,1,x+100,y+28);const l=x2-x-86;c.drawImage(Q.chn,-l*.008,0,l*1.017,64*(1+Math.sin(t*.8+k)*.03));c.restore();
    c.drawImage(Q.blocs[i],x-12,y,150,96)}}
return{SEUIL,prepare,decor,fond,dalles,avant,garde,chaine,entrave,scelle,platine,banniere,ciel,PX,S,LU,VP,YA,YF,SA,SF,HS,E,Q,RG,TL,PAL}})();
