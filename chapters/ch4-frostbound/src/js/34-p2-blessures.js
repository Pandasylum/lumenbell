/* ---------- les blessures de la Sentinelle (suite de SE4 ; planche docs/planches/c4-sentinelle-blessures-2.html, décision docs/decisions/2026-12-23-blessures-v2.md) ----------
   Une armure vide : chaque plaie ouvre sur du noir et du gel qui a poussé dedans. bl = 1, après la rage 1 : le heaume ouvert, le col et la tassette arrachés, elle s'affaisse sur son épée ;
   bl = 2, après la rage 2, ou au contre de l'ultime sans rage 2 : plus de visage, l'épaule nue, la poitrine, le bras et la jambe ouverts ; elle ne tient plus que par son épée. */
const PL4=(()=>{const H=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const traj=(c,L)=>{c.beginPath();L.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]))},pol=(c,L,col)=>{traj(c,L);c.closePath();c.fillStyle=col;c.fill()};
const NOIR='#020817',ACIER=()=>[T('acier',.26),T('acier',.6),'#e8fbf6'];
/* peint derrière ce qui est déjà là */
const sous=(c,b,fn)=>{const m=c.getTransform(),k=Math.hypot(m.a,m.b),e=document.createElement('canvas');e.width=Math.ceil(b[2]*k);e.height=Math.ceil(b[3]*k);const x=e.getContext('2d');x.setTransform(k,0,0,k,-b[0]*k,-b[1]*k);x.lineCap=x.lineJoin='round';fn(x);c.save();c.globalCompositeOperation='destination-over';c.drawImage(e,b[0],b[1],e.width/k,e.height/k);c.restore();e.width=e.height=0};
/* enlève la tôle entre le bord arraché b et le dehors F, peint dessous, puis la tranche du métal, inégale, et ses langues tordues */
function mord(c,box,b,F,dessous,w){const K=ACIER();c.save();c.globalCompositeOperation='destination-out';pol(c,[...b,...F],'#000');c.restore();if(dessous)sous(c,box,x=>{dessous(x);x.globalCompositeOperation='source-atop';traj(x,b);x.strokeStyle='rgba(1,4,14,.6)';x.lineWidth=w*5;x.stroke()});
  const G=F.reduce((a,q)=>[a[0]+q[0]/F.length,a[1]+q[1]/F.length],[0,0]),n=b.length,dir=m=>{const x=G[0]-m[0],y=G[1]-m[1],d=Math.hypot(x,y)||1;return[x/d,y/d]},I=b.map((m,i)=>{const d=dir(m),l=i&&i<n-1?w*(.6+1.9*H(i,w)):0;return[m[0]-d[0]*l,m[1]-d[1]*l]});
  c.save();c.globalCompositeOperation='source-atop';c.lineCap=c.lineJoin='round';traj(c,I);c.strokeStyle='rgba(2,8,23,.8)';c.lineWidth=w;c.stroke();pol(c,[...b,...I.slice().reverse()],K[1]);for(let i=1;i<n-1;i++)pol(c,[b[i],I[i],[(I[i][0]+I[i+1][0])/2,(I[i][1]+I[i+1][1])/2]],K[i%2?0:2]);traj(c,b);c.strokeStyle=K[2];c.lineWidth=1.2;c.stroke();c.restore();
  for(let i=2;i<n-1;i+=2){const m=b[i],a=b[i-1],e=b[i+1],d=dir(m),l=w*(1.2+2*H(i,3)),p=[m[0]+d[0]*l+d[1]*l*.5,m[1]+d[1]*l-d[0]*l*.5],q=[lp(m[0],a[0],.4),lp(m[1],a[1],.4)];pol(c,[q,p,[lp(m[0],e[0],.4),lp(m[1],e[1],.4)]],K[0]);pol(c,[q,p,m],K[1])}}
const froid=(c,x,y,r,a)=>{const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,`rgba(150,226,240,${a})`);g.addColorStop(.5,`rgba(46,120,176,${a*.45})`);g.addColorStop(1,'rgba(10,30,80,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
/* ---- le corps, coupé à la ceinture pour qu'il puisse plier ---- */
const TA=-186,PX=-10,COUPE=-198,BH={w:228,h:182,ox:114,oy:354},BB={w:SB.w,h:222,ox:SB.ox,oy:204};
const image=c=>c.drawImage(Q.corps,-SB.ox,-SB.oy,SB.w,SB.h),BOX=[-SB.ox,-SB.oy,SB.w,SB.h],BAS=[[-200,-184],[-62,-184],[-10,-177],[42,-184],[260,-184]];
/* ce qu'on voit par la poitrine ouverte : la dossière, le vide, le gel qui a poussé dedans */
const dedans=c=>{pol(c,[[-52,-270],[-72,-256],[-78,-232],[-72,-206],[-52,-184],[30,-184],[30,-288],[-20,-286]],T('acier',.1));pol(c,[[-46,-264],[-62,-248],[-67,-230],[-60,-206],[-44,-190],[24,-190],[24,-280]],NOIR);froid(c,-34,-206,46,.55);
  for(const y of [-256,-238,-220])brise(c,[[-66,y+4],[-46,y-3],[-6,y+2]],T('acier',.2),2);
  for(const [x,y,a,l,w,v] of [[-52,-190,-.34,40,7,-.1],[-14,-190,.3,34,7,-.12],[-38,-188,-.06,58,8,.02],[-24,-189,.14,42,6,.1],[-60,-196,-.7,22,5,.08],[-8,-266,2.7,26,5,-.05]])cristal(c,x,y,a,l,w,v);brise(c,[[-52,-270],[-72,-256],[-78,-232],[-72,-206],[-52,-184]],T('acier',.66),2)};
/* le haut : le col, puis la poitrine */
function ouvreHaut(c,n){mord(c,BOX,[[-114,-262],[-98,-276],[-84,-282],[-76,-300],[-64,-306],[-58,-330]],[[-58,-356],[-114,-356]],null,2);
  if(n<2)mord(c,BOX,[[-58,-246],[-47,-256],[-41,-247],[-31,-258],[-25,-249],[-14,-262],[-9,-276],[-3,-300]],[[-3,-312],[-58,-312]],dedans,2.6);
  else mord(c,BOX,[[2,-300],[-6,-281],[4,-268],[-9,-255],[1,-243],[-10,-231],[0,-219],[-13,-209],[-6,-198],[-22,-190],[-30,-172]],[[-125,-172],[-125,-352],[2,-352]],dedans,3);
  if(n>1){for(const P of [[[4,-268],[16,-258],[13,-246],[28,-238]],[[0,-219],[14,-214],[22,-202]]])fente(c,P,2.2)}else fente(c,[[-31,-258],[-27,-240],[-34,-226],[-26,-212]],2.4)}
/* la tassette arrachée : la maille déchirée pend dessous */
const ouvreBas=c=>mord(c,BOX,[[-90,-152],[-76,-147],[-68,-136],[-56,-140],[-49,-128],[-38,-132],[-30,-120],[-20,-124]],[[-20,-104],[-92,-104]],c=>{mailles(c,P2('M-82 -160L-14 -160L-16 -112L-24 -98L-32 -110L-43 -92L-51 -108L-62 -101L-68 -116L-79 -112Z'),[-84,-160,72,70],.4)},2.6);
/* la jambe : vide et gel sous la grève ; vu : dessiner ce qu'il y a dedans */
const ouvreJambe=(c,vu)=>mord(c,BOX,[[-96,-104],[-70,-112],[-60,-99],[-48,-101],[-52,-86],[-42,-74],[-51,-62],[-43,-49],[-52,-37],[-47,-24],[-62,-20]],[[-96,-20]],vu&&(c=>{pol(c,[[-62,-108],[-24,-108],[-24,-14],[-56,-14],[-64,-48]],T('acier',.12));pol(c,[[-56,-104],[-24,-104],[-24,-16],[-50,-16],[-57,-48]],NOIR);froid(c,-48,-34,30,.6);cristal(c,-46,-18,-.16,44,7,-.04);cristal(c,-38,-18,.2,30,6,.06);brise(c,[[-62,-106],[-64,-48],[-56,-16]],T('acier',.6),1.8)}),2.8);
/* le gel a gagné au pied de la jambe ouverte */
const gelDePlus=c=>{for(const [x,a,l,w,v] of [[-112,-.6,34,8,-.1],[-92,-.35,40,9,-.04],[-72,-.12,30,8,.02]])cristal(c,x,2,a,l,w,v);neige(c,-150,-30,5,14,81,-1)};
const hautN=n=>LB.cacheLayer(BH.w,BH.h,c=>{c.translate(BH.ox,BH.oy);image(c);ouvreHaut(c,n);c.globalCompositeOperation='destination-out';pol(c,[...BAS,[260,-150],[-200,-150]],'#000')},{k:kB()});
const basN=n=>LB.cacheLayer(BB.w,BB.h,c=>{c.translate(BB.ox,BB.oy);image(c);c.save();c.globalCompositeOperation='destination-out';c.fillRect(-SB.ox,-SB.oy,SB.w,SB.oy+COUPE);c.restore();ouvreBas(c);if(n>1){ouvreJambe(c,true);gelDePlus(c)}P1D.chaine(c,[-150,2],[-62,-170],14,1)},{k:kB()});
/* ---- heaume ---- */
const BRK1=[[-48,-30],[-35,-33],[-29,-42],[-20,-36],[-12,-46],[-3,-40],[6,-52],[14,-48],[23,-62],[36,-62]],BRK2=[[-14,18],[-9,4],[-17,-7],[-6,-15],[-13,-27],[-1,-34],[2,-47],[13,-46],[21,-60],[36,-62]];
const FH=n=>n<2?[[36,-92],[-56,-92]]:[[36,-92],[-58,-92],[-58,18]];
const creux=c=>{pol(c,[[-20,-8],[-28,-24],[-24,-46],[-8,-62],[12,-62],[28,-46],[32,-8],[10,4]],T('acier',.14));pol(c,[[-14,-8],[-22,-24],[-18,-43],[-4,-56],[12,-56],[26,-42],[28,-6],[8,2]],NOIR);froid(c,0,-18,26,.5);cristal(c,-8,-2,-.3,26,5,0);cristal(c,2,-2,.12,34,6,.04);cristal(c,12,-4,.42,22,5,-.08);brise(c,[[-20,-8],[-28,-24],[-24,-46],[-8,-62],[12,-62],[26,-50]],T('acier',.62),2)};
const casqueN=n=>LB.cacheLayer(HM.w,HM.h,c=>{c.translate(HM.ox,HM.oy);heaume(c);mord(c,[-HM.ox,-HM.oy,HM.w,HM.h],n<2?BRK1:BRK2,FH(n),creux,2.4);if(n>1)fente(c,[[-6,-15],[8,-12],[14,-2]],1.8)},{k:kB()});
/* ---- ce qui part : découpé dans les vraies pièces ---- */
const brut=(c,L,fn,w)=>{const e=K=>{traj(c,L);c.closePath()};c.save();c.translate(1.4,2.2);pol(c,L,'rgba(2,8,23,.9)');c.restore();c.save();e();c.clip();fn(c);traj(c,L.slice(w));c.lineJoin='round';c.strokeStyle=T('acier',.3);c.lineWidth=5;c.stroke();c.strokeStyle='#e8fbf6';c.lineWidth=1.6;c.stroke();c.restore()};
const bitN=(w,h,x,y,L,fn,s)=>LB.cacheLayer(w,h,c=>{c.translate(w/2-x,h/2-y);brut(c,L,fn,s)},{k:kB()});
/* L1, L2 : les pièces de chaque état ; cuites entre deux figures, peu avant de servir (cuisineP2) */
const L1={h1:()=>hautN(1),
  b1:()=>basN(1),
  c1:()=>casqueN(1),
  p1:()=>bitN(92,66,-2,-58,[[-38,-40],[-29,-42],[-20,-36],[-12,-46],[-3,-40],[6,-52],[14,-48],[23,-62],[34,-62],[24,-74],[4,-82],[-18,-80],[-34,-62]],heaume,0),
  p3:()=>bitN(76,60,-54,-132,[[-86,-150],[-60,-146],[-22,-150],[-20,-128],[-32,-119],[-44,-126],[-54,-112],[-72,-118],[-82,-132]],image,4),
  p6:()=>LB.cacheLayer(40,60,c=>{c.translate(18,52);cristal(c,0,0,.08,46,9,.02)},{k:kB()})},
 L2={h2:()=>hautN(2),
  b2:()=>basN(2),
  u2:()=>LB.cacheLayer(UA+28,40,c=>{c.translate(14,20);c.drawImage(Q.pres.upper,-14,-20,UA+28,40);mord(c,[-14,-20,UA+28,40],[[-14,-15],[-3,-7],[5,-12],[11,0],[21,-5],[26,7],[36,3],[43,19]],[[43,30],[-24,30],[-24,-15]],c=>{pol(c,[[0,-14],[44,-14],[44,13],[4,12]],T('acier',.14));pol(c,[[4,-12],[44,-12],[44,8],[7,8]],NOIR);cristal(c,42,2,-1.5,26,6,.02);cristal(c,42,-4,-1.8,18,5,.1);brise(c,[[4,12],[44,13]],T('acier',.62),1.8)},2.4)},{k:kB()}),
  c2:()=>casqueN(2),
  p2:()=>bitN(60,84,-26,-22,[[-15,8],[-9,0],[-17,-7],[-6,-15],[-13,-27],[-1,-34],[-12,-44],[-38,-46],[-44,-22],[-36,6],[-26,10]],heaume,0),
  p4:()=>bitN(96,110,-44,-232,[[-60,-270],[-22,-282],[-8,-268],[-14,-252],[-4,-240],[-14,-226],[-30,-212],[-42,-196],[-64,-190],[-80,-212],[-84,-240]],image,2),
  p5:()=>bitN(76,70,-56,-88,[[-88,-98],[-68,-110],[-44,-112],[-30,-100],[-34,-82],[-48,-72],[-56,-60],[-68,-70],[-82,-76]],image,3)};
const im=(c,k,w,h)=>c.drawImage(Q[k],-w/2,-h/2,w,h),JET=[null,
  [[c=>im(c,'p1',92,66),-14,-336,-150,-330,-9,0,2.7+TAU,0],[c=>im(c,'p3',76,60),-54,-134,-190,-250,-9,0,-2.9,.05],[c=>im(c,'p6',40,60),-88,-300,-230,-260,-8,-.6,-1.7-TAU,.02],[c=>im(c,'p6',34,50),-60,-310,150,-330,-7,-.3,1.6+TAU,.04]],
  [[c=>im(c,'p4',96,110),-44,-232,-240,-300,-16,0,-1.8,.02],[c=>im(c,'p2',60,84),-34,-300,-140,-420,-11,0,-1.7-TAU,0],[c=>im(c,'p5',76,70),-58,-88,-250,-220,-10,0,2.9,.07],[c=>im(c,'p6',34,50),-20,-250,130,-300,-7,.4,1.7,.05]]];
/* u1, u2 : temps depuis chaque choc ; les morceaux volent, retombent et restent au sol */
function vole(c,bl,u1,u2){if(!bl)return;JET[1].forEach(p=>piece(c,p,u1));if(bl>1)JET[2].forEach(p=>piece(c,p,u2));const u=bl>1?u2:u1;if(u<0||u>1.3)return;
  /* éclats de glace et de fer */
  const o=bl>1?[-34,-236]:[-14,-318],A=c.globalAlpha;for(let i=0;i<34;i++){const a=H(i,3)*TAU,v=140+360*H(i,5),x=SX+o[0]+Math.cos(a)*v*u,y=GY+o[1]+(Math.sin(a)*v-150)*u+520*u*u;if(y>GY+6)continue;const z=(2+3.4*H(i,7))*(1-u/1.5);c.save();c.globalAlpha=A*(1-cl((u-.8)/.5));c.translate(x,y);c.rotate(a+u*9);pol(c,[[-z*2,0],[0,-z*.8],[z*2.4,z*.2],[-z*.4,z*.9]],['#e8fbf6','#86cfe0','#3f96bf',T('acier',.7),T('or',.6)][i%5]);c.restore()}}
/* ---- posture : inclinaison, affaissement, heaume, glissement du heaume ; à demi quand elle frappe, pour garder ses gestes lisibles ---- */
const PQ=[[0,0,0,0,0],[-.065,4,-.13,-3,2],[-.19,12,-.22,-7,6]];let R=PQ[0],g=1,tp=0;
function plie(bl){if(!bl){R=PQ[0];return}const G=S.g,u=gt-(bl>1?G.tB:G.tS),dt=Math.min(.05,Math.max(0,gt-tp)),occ=G.etat==='serie'||G.etat==='contre';tp=gt;g+=((occ?.55:1)-g)*Math.min(1,dt*4);
  const e=u<0||u>5?1:ez(cl((u-.5)/1.2)),k=u<0||u>3?0:Math.sin(Math.min(1,u/.08)*Math.PI/2)*Math.exp(-Math.max(0,u-.12)*2.6),tr=u<0||u>2?0:Math.exp(-u*3.4)*Math.sin(u*50),q=i=>lp(PQ[bl-1][i],PQ[bl][i],e)*g;
  const s=Math.sin(gt*1.1)*.006*bl;R=[q(0)+s+.13*k+.012*tr,q(1)-3*k+Math.sin(gt*1.1+.6)*.8*bl,q(2)+.3*k+.05*tr+Math.sin(gt*.8)*.015*bl,q(3)+7*k,q(4)]}
/* place d'un point du buste plié, et du cou */
const P=p=>{const x=p[0]-PX,y=p[1]-TA,co=Math.cos(R[0]),si=Math.sin(R[0]);return[PX+x*co-y*si,TA+x*si+y*co+R[1]]},nuque=()=>P([COU[0]+R[3],COU[1]+R[4]]),tete=()=>R[0]+R[2];
function corps(c,bl){if(!bl){image(c);return}c.drawImage(Q['b'+bl],-BB.ox,-BB.oy,BB.w,BB.h);c.save();c.translate(PX,TA+R[1]);c.rotate(R[0]);c.translate(-PX,-TA);c.drawImage(Q['h'+bl],-BH.ox,-BH.oy,BH.w,BH.h);c.restore()}
const tetiere=(c,bl)=>{c.scale(.95,.95);c.drawImage(bl?Q['c'+bl]:Q.entier,-HM.ox,-HM.oy,HM.w,HM.h)};
/* l'épaule nue : la maille, le bord arraché */
const epaule=c=>{mailles(c,P2('M-90 -246Q-92 -268 -70 -272Q-48 -268 -50 -240Q-60 -226 -78 -230Z'),[-92,-274,46,50],.34);brise(c,[[-90,-248],[-82,-262],[-70,-258],[-60,-268],[-50,-256]],T('acier',.9),1.8)};
const proche=bl=>bl>1?{upper:Q.u2,fore:Q.pres.fore,cou:Q.pres.cou,fist:Q.pres.fist}:Q.pres;
/* le froid qui coule de la poitrine ouverte */
function souffle(c){const A=c.globalAlpha,o=P([-44,-206]);for(let k=0;k<4;k++){const u=(gt*.3+k/4)%1;c.globalAlpha=A*.45*Math.sin(u*Math.PI);LB.fx.virgule(c,o[0]-8-u*22,o[1]+8+u*u*92,8+u*18,7+u*10,2+k,4.9+k,4,k%2?'#dff6f4':'#86cfe0')}c.globalAlpha=A}
/* rend les pièces qu'on ne reverra plus : celles de l'entrée, puis celles d'avant chaque blessure */
const allege=bl=>{if(!bl)['buste','gel'].forEach(jette);if(bl>0)['corps','entier'].forEach(jette);if(bl>1)['h1','b1','c1'].forEach(jette)};
/* ---- les pièces de sa fin ---- */
const LF={busteF:()=>cadree(BU,c=>{dosP2(c);bustP2(c);givreP2(c);ouvreHaut(c,2);ouvreBas(c)}),
  gelF:()=>cadree(BG,c=>{gelP2(c);gelDePlus(c);neige(c,-166,-134,5,10,87,-1);neige(c,146,182,5,10,89,-1)}),
  jambesF:()=>{const J={};for(const k of ['gn','kn']){const [f,w,h,ox,oy,x,y]=JAMBES[k],i=LB.cacheLayer(w,h,c=>{c.translate(ox+x,oy+y);f(c);ouvreJambe(c,k==='gn')},{k:kB()});i.o=[ox,oy,w,h];J[k]=i}return J}};
[L1,L2,LF].forEach(range);LF.jambes=RECE.jambes;Object.assign(LF,L2);
return{plie,P,nuque,tete,corps,tetiere,epaule,proche,souffle,vole,allege,L1,L2,LF,BAS,COUPE,R:()=>R}})();
