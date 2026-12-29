/* ---------- les blessures de la Sentinelle (suite de SE4 ; planche docs/planches/c4-sentinelle-blessures-2.html, décision docs/decisions/2026-12-23-blessures-v2.md) ----------
   Une armure vide : chaque plaie ouvre sur du noir et du gel qui a poussé dedans. bl = 1, après la rage 1 : le heaume ouvert, le col et la tassette arrachés, elle s'affaisse sur son épée ;
   bl = 2, après la rage 2, ou au contre de l'ultime sans rage 2 : plus de visage, l'épaule nue, la poitrine, le bras et la jambe ouverts ; elle ne tient plus que par son épée. */
const PL4=(()=>{const H=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const traj=(c,L)=>{c.beginPath();L.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]))},pol=(c,L,col)=>{traj(c,L);c.closePath();c.fillStyle=col;c.fill()};
const NOIR='#020817',ACIER=()=>[T('acier',.24),T('acier',.5),T('acier',.68)];
/* le jour sur une tranche arrachée : quelques éclats courts, là où elle regarde le ciel ; jamais un trait qui fait le tour */
const arete=(c,L,ferme)=>{c.save();c.lineCap='butt';c.strokeStyle=T('acier',.8);c.lineWidth=1.1;const n=L.length;for(let i=0;i<n-(ferme?0:1);i++){const a=L[i],b=L[(i+1)%n],x=b[0]-a[0],y=b[1]-a[1],h=H(i,n+3);if(Math.abs(x)<Math.abs(y)*.5||h<.4)continue;const u=.12+.2*h,v=.5+.3*H(i,9);c.beginPath();c.moveTo(a[0]+x*u,a[1]+y*u);c.lineTo(a[0]+x*v,a[1]+y*v);c.stroke()}c.restore()};
/* peint derrière ce qui est déjà là */
const sous=(c,b,fn)=>{const m=c.getTransform(),k=Math.hypot(m.a,m.b),e=document.createElement('canvas');e.width=Math.ceil(b[2]*k);e.height=Math.ceil(b[3]*k);const x=e.getContext('2d');x.setTransform(k,0,0,k,-b[0]*k,-b[1]*k);x.lineCap=x.lineJoin='round';fn(x);c.save();c.globalCompositeOperation='destination-over';c.drawImage(e,b[0],b[1],e.width/k,e.height/k);c.restore();e.width=e.height=0};
/* enlève la tôle entre le bord arraché b et le dehors F, peint dessous, puis la tranche du métal, inégale, et ses langues tordues */
function mord(c,box,b,F,dessous,w){const K=ACIER();c.save();c.globalCompositeOperation='destination-out';pol(c,[...b,...F],'#000');c.restore();if(dessous)sous(c,box,x=>{dessous(x);x.globalCompositeOperation='source-atop';traj(x,b);x.strokeStyle='rgba(1,4,14,.6)';x.lineWidth=w*5;x.stroke()});
  const G=F.reduce((a,q)=>[a[0]+q[0]/F.length,a[1]+q[1]/F.length],[0,0]),n=b.length,dir=m=>{const x=G[0]-m[0],y=G[1]-m[1],d=Math.hypot(x,y)||1;return[x/d,y/d]},I=b.map((m,i)=>{const d=dir(m),l=i&&i<n-1?w*(.6+1.9*H(i,w)):0;return[m[0]-d[0]*l,m[1]-d[1]*l]});
  c.save();c.globalCompositeOperation='source-atop';c.lineCap=c.lineJoin='round';traj(c,I);c.strokeStyle='rgba(2,8,23,.8)';c.lineWidth=w;c.stroke();pol(c,[...b,...I.slice().reverse()],K[1]);for(let i=1;i<n-1;i++)pol(c,[b[i],I[i],[(I[i][0]+I[i+1][0])/2,(I[i][1]+I[i+1][1])/2]],K[i%2?0:2]);arete(c,b);c.restore();
  for(let i=2;i<n-1;i+=2){const m=b[i],a=b[i-1],e=b[i+1],d=dir(m),l=w*(1.2+2*H(i,3)),p=[m[0]+d[0]*l+d[1]*l*.5,m[1]+d[1]*l-d[0]*l*.5],q=[lp(m[0],a[0],.4),lp(m[1],a[1],.4)];pol(c,[q,p,[lp(m[0],e[0],.4),lp(m[1],e[1],.4)]],K[0]);pol(c,[q,p,m],K[1])}}
const froid=(c,x,y,r,a)=>{const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,`rgba(150,226,240,${a})`);g.addColorStop(.5,`rgba(46,120,176,${a*.45})`);g.addColorStop(1,'rgba(10,30,80,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
/* ---- le corps ---- */
const BOX=[-SB.ox,-SB.oy,SB.w,SB.h],torse=c=>{bustP2(c);bordsGeles(c)},jambeN=c=>{JAMBES.gn[0](c);JAMBES.kn[0](c)};
/* ce qu'on voit par la poitrine ouverte : la dossière, le vide, le gel qui a poussé dedans */
/* le col : un manchon de mailles vide, tenu par la dossière, sur lequel pose le heaume ; son bord du devant est déchiré avec la tôle */
const col=(c,n)=>{c.fillStyle=NOIR;c.fill(P2('M-34 -262Q-32 -284 -26 -302Q-2 -309 23 -302Q28 -284 33 -262Z'));ligne(c,[[-26,-302],[-14,-306],[-2,-307],[12,-306],[23,-302]],T('acier',.4),1.6);const p=P2(n>1?'M-31 -276Q-30 -290 -26 -302Q-17 -296 -2 -295Q14 -296 23 -302Q27 -290 30 -272L20 -276L12 -268L5 -275L-3 -267L-11 -276L-18 -269L-25 -278Z':'M-36 -258Q-33 -282 -26 -302Q-17 -296 -2 -295Q14 -296 23 -302Q28 -282 36 -262L26 -264L19 -254L12 -262L4 -250L-5 -260L-13 -247L-20 -257L-28 -246Z');mailles(c,p,[-38,-306,76,62],n>1?.24:.42);
  c.save();c.clip(p);c.fillStyle=lg(c,-34,0,34,0,[[0,'rgba(134,207,224,.26)'],[.35,'rgba(134,207,224,0)'],[1,'rgba(2,8,23,.5)']]);c.fillRect(-38,-306,76,62);c.restore();brise(c,[[-26,-302],[-17,-296],[-2,-295],[14,-296],[23,-302]],T('acier',.56),2.2)};
const dedans=(c,n)=>{/* la taille, derrière */pol(c,[[-56,-190],[34,-190],[40,-162],[-66,-162]],T('acier',.16));for(const y of [-182,-172])ligne(c,[[-62,y],[-14,y+6],[36,y]],T('acier',.03),2.4);pol(c,[[-52,-270],[-72,-256],[-78,-232],[-72,-206],[-52,-184],[30,-184],[30,-288],[-20,-286]],T('acier',.1));pol(c,[[-46,-264],[-62,-248],[-67,-230],[-60,-206],[-44,-190],[24,-190],[24,-280]],NOIR);froid(c,-34,-206,46,.55);
  for(const y of [-256,-238,-220])brise(c,[[-66,y+4],[-46,y-3],[-6,y+2]],T('acier',.2),2);
  for(const [x,y,a,l,w,v] of [[-52,-190,-.34,40,7,-.1],[-14,-190,.3,34,7,-.12],[-38,-188,-.06,58,8,.02],[-24,-189,.14,42,6,.1],[-60,-196,-.7,22,5,.08],[-8,-266,2.7,26,5,-.05]])cristal(c,x,y,a,l,w,v);col(c,n);brise(c,[[-52,-270],[-72,-256],[-78,-232],[-72,-206],[-52,-184]],T('acier',.66),2)};
/* le haut : le col, puis la poitrine */
function ouvreHaut(c,n){mord(c,BOX,[[-114,-262],[-98,-276],[-84,-282],[-76,-300],[-64,-306],[-58,-330]],[[-58,-356],[-114,-356]],null,2);
  if(n<2)mord(c,BOX,[[-58,-246],[-47,-256],[-41,-247],[-31,-258],[-25,-249],[-14,-262],[-9,-276],[-3,-300]],[[-3,-312],[-58,-312]],dedans,2.6);
  else mord(c,BOX,[[2,-300],[-6,-281],[4,-268],[-9,-255],[1,-243],[-10,-231],[0,-219],[-13,-209],[-6,-198],[-22,-190],[-30,-172]],[[-125,-172],[-125,-352],[2,-352]],c=>dedans(c,2),3);
  if(n>1){breche(c,[[4,-268],[16,-258],[13,-246],[28,-238]],2.6,4,[[.45,.4,8,2.4]]);breche(c,[[0,-219],[14,-214],[22,-202]],2.2,6)}else breche(c,[[-31,-258],[-27,-240],[-34,-226],[-26,-212]],2.8,5,[[.7,-.3,9,2.6],[.5,.35,7,2.2]])}
/* la tassette arrachée : la maille déchirée pend dessous */
const ouvreBas=c=>mord(c,BOX,[[-90,-152],[-76,-147],[-68,-136],[-56,-140],[-49,-128],[-38,-132],[-30,-120],[-20,-124]],[[-20,-104],[-92,-104]],null,2.6);
/* la jambe : vide et gel sous la grève ; vu : dessiner ce qu'il y a dedans */
const ouvreJambe=(c,vu)=>mord(c,BOX,[[-96,-104],[-70,-112],[-60,-99],[-48,-101],[-52,-86],[-42,-74],[-51,-62],[-43,-49],[-52,-37],[-47,-24],[-62,-20]],[[-96,-20]],vu&&(c=>{pol(c,[[-62,-108],[-24,-108],[-24,-14],[-56,-14],[-64,-48]],T('acier',.12));pol(c,[[-56,-104],[-24,-104],[-24,-16],[-50,-16],[-57,-48]],NOIR);froid(c,-48,-34,30,.6);cristal(c,-46,-18,-.16,44,7,-.04);cristal(c,-38,-18,.2,30,6,.06);brise(c,[[-62,-106],[-64,-48],[-56,-16]],T('acier',.6),1.8)}),2.8);
/* le gel a gagné au pied de la jambe ouverte */
const gelDePlus=c=>{for(const [x,a,l,w,v] of [[-112,-.6,34,8,-.1],[-92,-.35,40,9,-.04],[-72,-.12,30,8,.02]])cristal(c,x,2,a,l,w,v);LB.matiere.enneige(c,[[-152,8],[-122,2],[-90,-7],[-62,-8],[-30,5]],{h:8,lap:8,fin:16,sd:47,givre:.4,coule:0})};
const busteN=n=>cadree(BU,c=>{dosP2(c);torse(c);ouvreHaut(c,n);ouvreBas(c)});
/* ---- heaume ---- */
const BRK1=[[-62,-33],[-46,-29],[-35,-33],[-29,-42],[-20,-36],[-12,-46],[-3,-40],[6,-52],[14,-48],[23,-62],[36,-62]],BRK2=[[-14,18],[-9,4],[-17,-7],[-6,-15],[-13,-27],[-1,-34],[2,-47],[13,-46],[21,-60],[36,-62]];
const FH=n=>n<2?[[90,-62],[90,-188],[-60,-188]]:[[90,-62],[90,-188],[-60,-188],[-60,40],[-14,40]];
const creux=c=>{pol(c,[[-15,-2],[-23,-14],[-21,-24],[-31,-38],[-24,-49],[-21,-61],[-8,-60],[0,-70],[13,-66],[27,-52],[32,-8],[10,4]],T('acier',.2));pol(c,[[-14,-8],[-22,-24],[-18,-43],[-4,-56],[12,-56],[26,-42],[28,-6],[8,2]],NOIR);froid(c,0,-18,26,.5);cristal(c,-8,-2,-.3,26,5,0);cristal(c,2,-2,.12,34,6,.04);cristal(c,12,-4,.42,22,5,-.08);{/* la tôle de la nuque, vue par la tranche : un ruban d'acier inégal, tourné vers la rosace */const O=[[-15,-2],[-23,-14],[-21,-24],[-31,-38],[-24,-49],[-21,-61],[-8,-60],[0,-70],[13,-66],[27,-52]],I=[[-14,-6],[-18.500,-15],[-16,-25],[-25.500,-37],[-19,-46],[-16.500,-55.500],[-6,-55],[1,-64],[11,-61.500],[23,-50]];for(let i=0;i<9;i++)pol(c,[O[i],O[i+1],I[i+1],I[i]],T('acier',[.5,.66,.44,.78,.6,.86,.72,.8,.5][i]))}};
const casqueN=n=>LB.cacheLayer(HM.w,HM.h,c=>{c.translate(HM.ox,HM.oy);heaume(c);mord(c,[-HM.ox,-HM.oy,HM.w,HM.h],n<2?BRK1:BRK2,FH(n),creux,2.4);if(n>1){breche(c,[[-6,-15],[8,-12],[14,-2]],2,7);/* il baisse la tête : le jour de la rosace prend le dessus du timbre et le cimier */c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,-34,-86,26,-14,[[0,'rgba(176,220,234,.16)'],[.5,'rgba(150,200,220,.1)'],[1,'rgba(150,200,220,0)']]);c.fillRect(-90,-140,200,190);const G=c.createLinearGradient(20,-100,40,-30);G.addColorStop(0,'rgba(176,220,234,.26)');G.addColorStop(1,'rgba(176,220,234,0)');c.fillStyle=G;c.fillRect(8,-140,100,120);c.globalCompositeOperation='source-over'}},{k:kB()});
/* ---- ce qui part : découpé dans les vraies pièces ---- */
/* tombé au sol, l'acier perd le jour de la rosace : ses tons descendent, plus bas vers les dalles */
const terni=(c,L)=>{c.save();c.globalCompositeOperation='multiply';if(L)pol(c,L,'#7690b6');else{c.fillStyle='#8ba6c8';c.fillRect(0,0,PB.w,PB.h)}c.restore()};
const brut=(c,L,fn,w)=>{const e=K=>{traj(c,L);c.closePath()};c.save();c.translate(1.4,2.2);pol(c,L,'rgba(2,8,23,.9)');c.restore();c.save();e();c.clip();fn(c);traj(c,L.slice(w));c.lineJoin='round';c.strokeStyle=T('acier',.3);c.lineWidth=5;c.stroke();arete(c,L.slice(w));terni(c,L);c.restore()};
const bitN=(w,h,x,y,L,fn,s)=>LB.cacheLayer(w,h,c=>{c.translate(w/2-x,h/2-y);brut(c,L,fn,s)},{k:kB()});
/* L1, L2 : les pièces de chaque état ; cuites entre deux figures, peu avant de servir (cuisineP2) */
const L1={buste1:()=>busteN(1),
  c1:()=>casqueN(1),
  /* le haut du heaume, arraché d'un bloc */p1:()=>LB.cacheLayer(124,102,c=>{c.translate(62,125);heaume(c);c.globalCompositeOperation='destination-out';pol(c,[...BRK1,[80,-62],[80,60],[-80,60],[-80,-33]],'#000');c.globalCompositeOperation='source-atop';traj(c,BRK1);c.strokeStyle=T('acier',.04,.85);c.lineWidth=6;c.stroke();traj(c,BRK1);c.strokeStyle=T('acier',.46);c.lineWidth=3.6;c.stroke();arete(c,BRK1);c.fillStyle='rgba(6,16,46,.34)';c.fillRect(-80,-140,160,160)},{k:kB()}),
  p3:()=>bitN(76,60,-54,-132,[[-86,-150],[-60,-146],[-22,-150],[-20,-128],[-32,-119],[-44,-126],[-54,-112],[-72,-118],[-82,-132]],torse,4),
  p6:()=>LB.cacheLayer(40,60,c=>{c.translate(18,52);cristal(c,0,0,.08,46,9,.02)},{k:kB()})},
 L2={buste2:()=>busteN(2),
  gel2:()=>cadree(BG,c=>{gelP2(c);gelDePlus(c);bouts(c)}),
  jambes2:()=>{const J={};for(const k of ['gn','kn']){const [f,w,h,ox,oy,x,y]=JAMBES[k],i=LB.cacheLayer(w,h,c=>{c.translate(ox+x,oy+y);f(c);ouvreJambe(c,k==='gn')},{k:kB()});i.o=[ox,oy,w,h];J[k]=i}return J},
  u2:()=>LB.cacheLayer(UA+28,40,c=>{c.translate(14,20);c.drawImage(Q.pres.upper,-14,-20,UA+28,40);mord(c,[-14,-20,UA+28,40],[[-14,-15],[-3,-7],[5,-12],[11,0],[21,-5],[26,7],[36,3],[43,19]],[[43,30],[-24,30],[-24,-15]],c=>{pol(c,[[0,-14],[44,-14],[44,13],[4,12]],T('acier',.14));pol(c,[[4,-12],[44,-12],[44,8],[7,8]],NOIR);cristal(c,42,2,-1.5,26,6,.02);cristal(c,42,-4,-1.8,18,5,.1);brise(c,[[4,12],[44,13]],T('acier',.62),1.8)},2.4)},{k:kB()}),
  c2:()=>casqueN(2),
  p2:()=>bitN(60,84,-26,-22,[[-15,8],[-9,0],[-17,-7],[-6,-15],[-13,-27],[-1,-34],[-12,-44],[-38,-46],[-44,-22],[-36,6],[-26,10]],heaume,0),
  p4:()=>bitN(96,110,-44,-232,[[-60,-270],[-22,-282],[-8,-268],[-14,-252],[-4,-240],[-14,-226],[-30,-212],[-42,-196],[-64,-190],[-80,-212],[-84,-240]],torse,2),
  p5:()=>bitN(76,70,-56,-88,[[-88,-98],[-68,-110],[-44,-112],[-30,-100],[-34,-82],[-48,-72],[-56,-60],[-68,-70],[-82,-76]],jambeN,3)};
L2.epsol=()=>LB.cacheLayer(PB.w,PB.h,c=>{c.drawImage(Q.ep,0,0,PB.w,PB.h);terni(c);c.globalCompositeOperation='destination-in';c.drawImage(Q.ep,0,0,PB.w,PB.h)},{k:kB()});
/* ce qui les tient au sol : une ombre dessous, la neige soulevée qui retombe devant ; [x0, x1, y, hauteur, germe], pour le tas de gauche, le fer du lustre et l'épaulière */
const TAS=[null,[[-312,-262,8,6,21],[-280,-172,13,10,33],[-190,-104,9,7,45]],[[118,196,9,12,71],[176,262,7,11,83]]],CT=[null,[-350,-30,260,90],[100,-30,180,70]];
const tas=n=>()=>{const [x,y,w,h]=CT[n];return LB.cacheLayer(w,h,c=>{c.translate(-x,-y);for(const [a,b,Y,H_,sd] of TAS[n]){const m=b-a;LB.matiere.enneige(c,[[a,Y+3],[a+m*.18,Y-2],[a+m*.42,Y-5],[a+m*.7,Y-3],[b,Y+3]],{h:H_,lap:H_*.7,fin:m*.2,sd,givre:.4,coule:0})}},{k:kB()})};
L1.tas1=tas(1);L2.tas2=tas(2);
const ombreSol=(c,x,y,rx,k)=>{c.save();c.globalAlpha*=k;c.translate(x,y);c.scale(1,.17);const g=c.createRadialGradient(0,0,rx*.3,0,0,rx);g.addColorStop(0,'rgba(2,8,23,.72)');g.addColorStop(.6,'rgba(2,8,23,.42)');g.addColorStop(1,'rgba(2,8,23,0)');c.fillStyle=g;c.fillRect(-rx,-rx,2*rx,2*rx);c.restore()},poseTas=(c,n,u)=>{const k=ez(cl((u-.75)/.45)),t=CT[n];if(k<=0)return;c.save();c.translate(SX+t[0],GY+t[1]);const y=-t[1]+14;c.translate(0,y*(1-k));c.scale(1,k);c.drawImage(Q['tas'+n],0,0,t[2],t[3]);c.restore()};
const im=(c,k,w,h)=>c.drawImage(Q[k],-w/2,-h/2,w,h),JET=[null,
  [[c=>im(c,'p1',115,95),-14,-344,-150,-330,-30,0,1.28+TAU,0],[c=>im(c,'p3',76,60),-54,-134,-190,-250,-9,0,-2.9,.05],[c=>im(c,'p6',40,60),-88,-300,-230,-260,-8,-.6,-1.7-TAU,.02],[c=>im(c,'p6',34,50),-60,-310,150,-330,-7,-.3,1.6+TAU,.04]],
  [[c=>im(c,'p4',96,110),-44,-232,-240,-300,-16,0,-1.8,.02],[c=>im(c,'p2',60,84),-34,-300,-140,-420,-11,0,-1.7-TAU,0],[c=>im(c,'p5',76,70),-58,-88,-250,-220,-10,0,2.9,.07],[c=>im(c,'p6',34,50),-20,-250,130,-300,-7,.4,1.7,.05]]];
/* u1, u2 : temps depuis chaque choc ; les morceaux volent, retombent et restent au sol */
function vole(c,bl,u1,u2){if(!bl)return;ombreSol(c,SX-212,GY+4,130,cl((u1-.5)/.3));JET[1].forEach(p=>piece(c,p,u1));if(bl>1)JET[2].forEach(p=>piece(c,p,u2));poseTas(c,1,u1);const u=bl>1?u2:u1;if(u<0||u>1.3)return;
  /* éclats de glace et de fer */
  const o=bl>1?[-34,-236]:[-14,-318],A=c.globalAlpha;for(let i=0;i<34;i++){const a=H(i,3)*TAU,v=140+360*H(i,5),x=SX+o[0]+Math.cos(a)*v*u,y=GY+o[1]+(Math.sin(a)*v-150)*u+520*u*u;if(y>GY+6)continue;const z=(2+3.4*H(i,7))*(1-u/1.5);c.save();c.globalAlpha=A*(1-cl((u-.8)/.5));c.translate(x,y);c.rotate(a+u*9);pol(c,[[-z*2,0],[0,-z*.8],[z*2.4,z*.2],[-z*.4,z*.9]],['#e8fbf6','#86cfe0','#3f96bf',T('acier',.7),T('or',.6)][i%5]);c.restore()}}
/* ---- posture : inclinaison, affaissement, heaume, glissement du heaume ; à demi quand elle frappe, pour garder ses gestes lisibles ---- */
const PQ=[[0,0,0,0,0],[-.065,4,-.13,-3,2],[-.19,12,-.22,-7,6]];let R=PQ[0],g=1,tp=0;
function plie(bl){if(!bl){R=PQ[0];return}const G=S.g,u=gt-(bl>1?G.tB:G.tS),dt=Math.min(.05,Math.max(0,gt-tp)),occ=G.etat==='serie'||G.etat==='contre';tp=gt;g+=((occ?.55:1)-g)*Math.min(1,dt*4);
  const e=u<0||u>5?1:ez(cl((u-.5)/1.2)),k=u<0||u>3?0:Math.sin(Math.min(1,u/.08)*Math.PI/2)*Math.exp(-Math.max(0,u-.12)*2.6),tr=u<0||u>2?0:Math.exp(-u*3.4)*Math.sin(u*50),q=i=>lp(PQ[bl-1][i],PQ[bl][i],e)*g;
  const s=Math.sin(gt*1.1)*.006*bl;R=[q(0)+s+.05*k+.012*tr,q(1)-3*k+Math.sin(gt*1.1+.6)*.8*bl,q(2)+.12*k+.05*tr+Math.sin(gt*.8)*.015*bl,q(3)+7*k,q(4)]}
const tetiere=(c,bl)=>{c.translate(0,-5);c.scale(.93,.93);c.drawImage(bl?Q['c'+bl]:Q.entier,-HM.ox,-HM.oy,HM.w,HM.h)};
/* l'épaule nue : la maille, le bord arraché */
const epaule=c=>{/* ce qui la tient encore au col : un pan de cotte, tendu */const L=P2('M-84 -260Q-62 -284 -30 -295L-22 -282L-29 -276L-36 -266L-43 -262L-47 -250L-54 -238L-76 -232Z');mailles(c,L,[-86,-298,66,68],.26,{n:2,k:.8});c.save();c.clip(L);c.fillStyle=lg(c,-70,0,-24,0,[[0,'rgba(2,8,23,0)'],[1,'rgba(2,8,23,.62)']]);c.fillRect(-86,-298,66,68);c.restore();mailles(c,P2('M-90 -246Q-92 -268 -70 -272Q-48 -268 -50 -240Q-60 -226 -78 -230Z'),[-92,-274,46,50],.34);brise(c,[[-90,-248],[-82,-262],[-70,-258],[-60,-268],[-50,-256]],T('acier',.54),2)};
const proche=bl=>bl>1?{upper:Q.u2,fore:Q.pres.fore,cou:Q.pres.cou,mail:Q.pres.mail,fist:Q.pres.fist,man:Q.pres.man}:Q.pres;
/* rend les pièces qui ne servent plus : à un nouveau combat celles des blessures, puis celles d'avant chaque blessure */
const allege=bl=>{if(!bl)Object.keys({...L1,...L2}).forEach(jette);if(bl>0)['buste','entier'].forEach(jette);if(bl>1)['buste1','c1','gel','ep','epn'].forEach(jette)};
[L1,L2].forEach(range);
return{Q,breche,brut,cadree,BU,pol,traj,piece,T,plie,tetiere,epaule,proche,arete,terni,ombreSol,poseTas,vole,allege,L1,L2,R:()=>R}})();
