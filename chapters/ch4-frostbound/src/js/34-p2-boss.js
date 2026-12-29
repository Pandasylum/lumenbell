/* ---------- la Sentinelle (planche docs/planches/c4-p2-da.html, bouton Après) : une armure de Veilleur vide, soudée au sol par le gel ----------
   SE4 : repère à ses pieds, tournée vers la gauche. Jambes, buste, gel, heaume, épaulières, bras et épée sont cuits une fois ; en direct, seulement leurs places (deux jambes et deux bras sur pivots, l'épée tenue à deux mains).
   Ses blessures sont dans 34-p2-blessures.js, ses gestes dans 34-p2-gestes.js, sa fin dans 35-p2-fin.js. */
const SE4=(()=>{const {T,TAU,cl,lp,lg,poly,B,ligne,brise,neige,glacons}=K4,{enneige,enneigeCristal}=LB.matiere,cristal=(c,x,y,a,l,w,v)=>{K4.cristal(c,x,y,a,l,w,v);enneigeCristal(c,x,y,a,l,w)},{P2,PP,fillP,lerpA}=O2,{SX}=P2G,GY=VY,ez=es,kB=()=>Math.min(LB.dpr,1.6);
const SB={w:375,h:390,ox:180,oy:372};
const HM={w:190,h:240,ox:85,oy:190};
/* la tête : un timbre d'une seule tôle qui descend en bec sous le menton ; la vue en T, ses deux fentes froncées ; le regard, tout au fond */
const HELM=P2('M31 5Q38 -18 34 -41Q27 -67 3 -74Q-21 -78 -36 -60Q-45 -46 -45 -28L-42 -7L-30 9L-19 18L-8 9Q10 3 31 5Z');
const TOP=P2('M-45 -34L-25 -24L-17 -24L16 -40L18 -29L-4 -18L-13 -13L-15 8L-20 12L-25 7L-26 -13L-44 -22Z');
const REGARD=[[[-42,-29],[-28,-22],[-29,-19.4],[-39,-24]],[[-12,-22],[13,-34],[9,-28.4],[-9,-19.4]]];
const SW={w:360,h:80,ox:76,oy:40},SW_L=240,PRISE=29,UA=78,FA=68,SHN=[-70,-252],SHF=[44,-252],COU=[-8,-280],PIED=[[-66,-14],[48,-14]];   /* chevilles, prises dans la glace : avant, arrière */
/* plaque d'acier : la tôle forgée commune (LB.forge), puis ce que le combat et le gel lui ont fait : des rayures courtes, du givre resté dans l'ombre du bas */
const FO=LB.forge(T),SILH=window.__sil||'A';
function plaque(c,d,bb,v,o){o=o||{};const p=typeof d==='string'?P2(d):d,m=Math.min(bb[2],bb[3]);v=v==null?.5:v;FO.piece(c,p,bb,v,{r:'acier',w:m*.1,n:5,ar:o.far?.8:1,...o});
  if(o.r||m<24)return p;const r=LB.da.rn(Math.abs(bb[0]*13+bb[1]*5|0)+7),N=Math.min(5,1+bb[2]*bb[3]/2600|0);c.save();c.clip(p);c.lineCap='butt';
  for(let i=0;i<N;i++){const x=bb[0]+bb[2]*(.12+.76*r()),y=bb[1]+bb[3]*(.12+.7*r()),l=4+9*r(),a=-.95+.5*r(),X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;c.lineWidth=1;c.strokeStyle=T('acier',Math.max(0,v-.36),.75);c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();c.lineWidth=.7;c.strokeStyle=T('acier',Math.min(1,v+.34),o.far?.4:.7);c.beginPath();c.moveTo(x+.7,y+.8);c.lineTo(X+.2,Y+1);c.stroke()}
  c.restore();return p}
/* filets et rivets : la dorure commune, d'un laiton passé, éteint par le froid ; les pièces de l'épaule lointaine sont dessinées en miroir, leur jour vient donc de l'autre côté */
const OR_=LB.laiton.de(['#15110f','#3a2c1e','#6a5030','#9a7840','#c6a562','#eedcaa']),{filet:galon,clous}=OR_,MIR={jour:[.55,-.83]};
/* le jour de la rosace vient de la gauche : le côté droit d'une masse tombe dans la nuit de la salle. De (x0, y0), au jour, à (x1, y1) */
/* ombre franche, à bord net : le côté que la rosace n'éclaire pas, ou ce qu'une pièce porte sur l'autre */const ombre=(c,P,a)=>{c.save();c.globalCompositeOperation='source-atop';poly(c,P,T('acier',0,a));c.restore()};
const modele=(c,x0,y0,x1,y1,a,d)=>{c.save();if(d)c.clip(P2(d));c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,x0,y0,x1,y1,[[0,`rgba(196,232,240,${.2*a})`],[.3,'rgba(196,232,240,0)'],[.46,'rgba(4,9,24,0)'],[1,`rgba(4,9,24,${.74*a})`]]);c.fillRect(-900,-900,1800,1800);c.restore()};
/* des glaçons, un par un, là où l'eau a coulé : [x, y, longueur] */
const pend=(c,L)=>{for(const [x,y,l] of L){const w=1.2+l*.08;poly(c,[[x-w,y-.6],[x+w,y-.6],[x+.4,y+l]],T('glace',.46));poly(c,[[x-w*.2,y-.6],[x+w,y-.6],[x+.4,y+l]],T('glace',.82))}};
/* du givre pris dans un creux, le long de P : des plaques courtes et inégales, jamais un trait */
const givre=(c,P,sd,h)=>{const r=LB.da.rn(sd),n=P.length-1;c.save();for(let i=0;i<n;i++)for(let k=0;k<3;k++){if(r()<.42)continue;const u=(k+r()*.5)/3,w=.12+.2*r(),a=P[i],b=P[i+1],q=t=>[lp(a[0],b[0],t),lp(a[1],b[1],t)],A=q(u),Z=q(Math.min(1,u+w)),M=q(Math.min(1,u+w*.45)),e=(h||4)*(.5+r());poly(c,[A,[M[0],M[1]-e*.35],Z,[lp(M[0],Z[0],.4),M[1]+e],[lp(A[0],M[0],.6),M[1]+e*.55]],T('glace',.5+.3*r(),.6));poly(c,[A,[M[0],M[1]-e*.35],Z,[M[0],M[1]+e*.3]],T('neige',.78,.7))}c.restore()};
/* joint : la rainure entre deux lames de l'armure, jamais une blessure */
const joint=(c,P,w)=>{ligne(c,P,T('acier',.02),w||2);ligne(c,P.map(q=>[q[0]+.5,q[1]+(w||2)*.75]),T('acier',.8,.7),.9)};
/* breche : la tôle a cédé. Le vide de l'armure au fond, la tranche du métal d'un côté, les lèvres pliées en facettes de l'autre, la tôle enfoncée autour, et le gel qui en sort.
   P : son tracé ; l : demi-largeur au plus ouvert ; sd : graine ; G : cristaux [où sur le tracé (0 à 1), angle, longueur, largeur] */
function breche(c,P,l,sd,G){const Q=LB.fx.casse(P,l*3,l*1.7,sd),n=Q.length-1,h=(i,k)=>{const x=Math.sin(i*127.1+k*311.7+sd*17.3)*43758.5453;return x-Math.floor(x)},A=[],D=[],OA=[],OD=[];
  Q.forEach((q,i)=>{const a=Q[Math.max(0,i-1)],b=Q[Math.min(n,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=-(b[1]-a[1])/d,y=(b[0]-a[0])/d,m=i&&i<n?Math.pow(Math.sin(Math.PI*Math.pow(i/n,.8)),.7):0,w=l*m,p=w*(.6+.75*h(i,1)),q2=w*(.6+.75*h(i,2)),e=(m?l*.5:0)+w*(.9+1.5*h(i,3)),f=(m?l*.4:0)+w*(.7+1.3*h(i,4));
    A.push([q[0]+x*p,q[1]+y*p]);D.push([q[0]-x*q2,q[1]-y*q2]);OA.push([q[0]+x*(p+e),q[1]+y*(p+e)]);OD.push([q[0]-x*(q2+f),q[1]-y*(q2+f)])});
  const mi=(a,b,k)=>[lp(a[0],b[0],k),lp(a[1],b[1],k)],bord=(I,O,s)=>{for(let i=0;i<n;i++){const dx=I[i+1][0]-I[i][0],dy=I[i+1][1]-I[i][1],d=Math.hypot(dx,dy)||1,j=(dy*.86-dx*-.5)/d*s,v=.46+.34*j;poly(c,[I[i],I[i+1],O[i+1],O[i]],T('acier',cl(v)));poly(c,[I[i],O[i],mi(O[i],O[i+1],.55)],T('acier',cl(v+(h(i,5+s)>.5?.2:-.2))))}};
  c.save();c.globalCompositeOperation='source-atop';
  /* la tôle enfoncée autour : un creux plat, dans l'ombre du côté du jour, éclairé en face */const creux=(I,O,k,v,a)=>poly(c,I.concat(I.map((p,i)=>mi(p,O[i],i%2?k:k*.62)).reverse()),T('acier',v,a));creux(A,OA,2.9,.95,.42);creux(D,OD,2.9,.2,.4);
  bord(A,OA,1);bord(D,OD,-1);poly(c,A.concat(D.slice().reverse()),'#020817');
  /* la tranche : l'épaisseur de la tôle, côté où tombe le jour */poly(c,D.concat(D.map((p,i)=>mi(p,A[i],.2+.22*h(i,6))).reverse()),T('acier',.34));poly(c,D.concat(D.map((p,i)=>mi(p,OD[i],.12+.3*h(i,7))).reverse()),T('acier',.86));c.restore();
  for(const [u,a,L,w] of G||[]){const q=Q[Math.round(u*n)];LB.matiere.cristal(c,q[0],q[1],a,L,w,.04)}}
/* mailles : rangs d'anneaux */
function mailles(c,p,b,v){c.fillStyle=T('acier',v-.12);c.fill(p);c.save();c.clip(p);for(let y=b[1],j=0;y<b[1]+b[3];y+=4.4,j++){const P=new Path2D();for(let x=b[0]+(j%2)*2.6;x<b[0]+b[2];x+=5.2){P.moveTo(x-2.4,y);P.arc(x,y,2.4,Math.PI,0,true)}c.strokeStyle=T('acier',v+.22-.1*(j/(b[3]/4.4)));c.lineWidth=1.2;c.stroke(P)}c.fillStyle=lg(c,b[0],0,b[0]+b[2],0,[[0,'rgba(7,13,30,0)'],[1,'rgba(7,13,30,.6)']]);c.fillRect(...b);c.restore()}
/* le corps, morceau par morceau : jambes, buste, gel ; les mêmes pièces servent de son entrée à sa fin */
const FAR={far:1};
/* jambe arrière, puis jambe avant : cuissot à lames, genouillère à oreille, grève à arête, soleret articulé. [dessin, puis pour la pièce seule : largeur, hauteur, pivot dans l'image, pivot sur le corps (au signe près)] */
const JAMBES={
  cl:[c=>{plaque(c,'M-3 -158L47 -158Q50 -122 43 -94L4 -94Q-4 -122 -3 -158Z',[-4,-158,54,64],.42,FAR)},80,100,40,14,-22,158],
  gl:[c=>{plaque(c,'M4 -86Q-8 -62 9 -12L41 -12Q57 -60 44 -86Z',[-7,-86,63,74],.44,{far:1,seed:1});joint(c,[[24,-80],[26,-46],[25,-16]],1.8);ombre(c,[[30,-90],[34,-62],[26,-40],[33,-10],[62,-10],[62,-90]],.46);ombre(c,[[-4,-70],[8,-60],[24,-52],[42,-60],[54,-72],[54,-92],[-4,-92]],.4);plaque(c,'M3 -31Q25 -22 47 -31L51 -12L-1 -12Z',[-1,-31,52,19],.44,{far:1,w:3})},80,110,40,14,-24,90],
  kl:[c=>{poly(c,[[2,-84],[10,-66],[24,-57],[40,-66],[46,-84]],T('acier',0,.55));plaque(c,'M-3 -90Q22 -113 49 -91Q47 -70 23 -62Q0 -70 -3 -90Z',[-3,-113,52,51],.6,{...FAR,seed:1});ligne(c,[[23,-103],[22,-84],[24,-66]],T('acier',.82,.9),1.5);clous(c,[[25,-86]],.38);enneige(c,[[-1,-92],[10,-98.5],[23,-102],[36,-98.8],[47,-92.6]],{h:3,lap:3.4,fin:6,v:-.12,sd:43})},80,70,40,34,-24,90],
  sl:[c=>{plaque(c,'M4 -20L42 -22Q54 -14 60 1L-12 1Q-8 -14 4 -20Z',[-12,-22,72,23],.44,{far:1,w:3});for(const x of [10,26,42])joint(c,[[x,-19],[x-3,-1]],1.6)},80,40,40,14,-25,14],
  cn:[c=>{plaque(c,'M-74 -158L-18 -158Q-11 -122 -21 -94L-65 -94Q-77 -122 -74 -158Z',[-77,-158,66,64],.48,{seed:1});joint(c,[[-73,-130],[-44,-123],[-15,-130]],2);joint(c,[[-71,-112],[-44,-105],[-17,-112]],2)},80,100,40,14,44,158],
  gn:[c=>{plaque(c,'M-67 -88Q-79 -56 -62 -12L-26 -12Q-9 -50 -13 -66Q-14 -82 -22 -90Z',[-78,-90,67,78],.52,{seed:1});poly(c,[[-53,-84],[-48,-84],[-50,-30],[-55,-30]],T('acier',.8,.6));breche(c,[[-36,-74],[-33,-60],[-41,-46],[-35,-27]],3.3,12,[[.72,-.35,11,3],[.62,.3,8,2.4],[.35,.55,7,2.2]]);ombre(c,[[-30,-92],[-25,-66],[-34,-44],[-26,-24],[-32,-10],[0,-10],[0,-92]],.5);ombre(c,[[-72,-72],[-60,-60],[-43,-50],[-24,-58],[-10,-72],[-10,-92],[-72,-92]],.4);plaque(c,'M-69 -31Q-44 -22 -18 -32L-15 -12L-73 -12Z',[-70,-31,53,19],.54,{w:3});galon(c,[[-69,-30],[-45,-22],[-18,-31]],2.2,.42)},90,110,55,14,45,90],
  kn:[c=>{poly(c,[[-70,-84],[-60,-62],[-44,-54],[-26,-62],[-18,-84]],T('acier',0,.55));plaque(c,'M-76 -94Q-46 -118 -13 -96Q-14 -70 -44 -60Q-74 -70 -76 -94Z',[-76,-118,63,58],.56,{seed:1});ligne(c,[[-46,-109],[-48,-88],[-44,-65]],T('acier',.95,.9),1.6);clous(c,[[-45,-89]],.4);modele(c,-80,-110,-16,-66,.7);enneige(c,[[-74,-96],[-60,-104],[-45,-107],[-30,-104],[-15,-97.4]],{h:3.4,lap:4,fin:7,sd:41})},90,70,50,34,45,90],
  sn:[c=>{plaque(c,'M-66 -23L-22 -23Q-12 -12 -10 1L-116 1Q-104 -16 -66 -23Z',[-116,-23,106,24],.56,{w:3.500});for(const x of [-80,-64,-47,-32])joint(c,[[x,-20],[x-7,-1]],1.8)},126,40,84,14,42,14]};
const dosP2=c=>{const C=cristal;
  /* couronne de gel : les cristaux ont percé le dos */
  for(const [x,y,a,l,w,v] of [[-62,-258,-.9,50,7,-.14],[60,-252,.92,74,9,-.1],[48,-266,.52,96,11,-.04],[-50,-268,-.5,58,8,-.08],[30,-272,.24,58,8,.04]])C(c,x,y,a,l,w,v);
  /* lanterne morte, pleine de glace, à la hanche *//* sa potence, rivée au ceinturon, et ses trois maillons */poly(c,[[30,-184],[76,-178],[82,-171],[79,-166],[74,-172],[30,-175]],T('fer',.26));ligne(c,[[32,-183],[76,-177.5]],T('fer',.7),1.4);for(let i=0;i<4;i++){c.strokeStyle=T('fer',.2);c.lineWidth=3;c.beginPath();c.ellipse(79,-164+i*7.4,i%2?1.2:3.2,4.6,0,0,TAU);c.stroke();c.strokeStyle=T('fer',.62);c.lineWidth=1.2;c.beginPath();c.ellipse(78.6,-164.4+i*7.4,i%2?1.2:3.2,4.6,0,2.4,5);c.stroke()}c.save();c.translate(25,28);
  poly(c,[[36,-150],[70,-150],[60,-163],[46,-163]],T('fer',.3));poly(c,[[55,-163],[60,-163],[70,-150],[58,-150]],T('fer',.16));poly(c,[[39,-150],[67,-150],[64,-116],[42,-116]],T('glace',.26));poly(c,[[42,-148],[52,-148],[50,-122],[44,-119]],T('glace',.86));poly(c,[[55,-148],[60,-146],[56,-130]],T('glace',.66));for(const x of [40,53,65]){c.fillStyle=T('fer',.18);c.fillRect(x,-150,2,34)}c.fillStyle=T('fer',.34);c.fillRect(37,-118,32,5);enneige(c,[[38,-151],[47,-162.6],[59,-162.6],[69,-151]],{h:3.4,lap:3,fin:3,pente:[.3,.95],sd:7});glacons(c,38,68,-113,14,5,5);c.restore()};
/* le tabard : un pan de drap bleu passé, pris debout par le gel, déchiré en langues */
const tabard=c=>{const X=[-38,-26,-14,-2,10,21],L=[-80,-74,-77,-72,-77,-82];for(let i=0;i<5;i++)le(c,[X[i]*.86,-166],[X[i],-130],[X[i]-2,L[i]],[X[i+1]*.86,-166],[X[i+1],-130],[X[i+1]-2,L[i+1]],[.72,.6,.68,.56,.5][i],i+3)};
const bustP2=c=>{const F=FAR;
  /* jupe de mailles, tabard, tassettes à trois lames */
  mailles(c,P2('M-70 -166L48 -166L50 -120Q34 -108 22 -118Q8 -104 -8 -116Q-24 -104 -38 -116Q-56 -106 -72 -122Z'),[-74,-168,126,64],.3);tabard(c);
  for(let i=2;i>=0;i--){const y=-168+i*16;plaque(c,`M${6+i} ${y}L${50+i*2} ${y}L${54+i*2} ${y+16}Q${32+i} ${y+25} ${9+i} ${y+18}Z`,[6,y,52,24],.5-.03*i,{...F,w:3});galon(c,[[10+i,y+17.500],[32+i,y+20.500],[53+i*2,y+15.500]],1.8,.36)}
  for(let i=2;i>=0;i--){const y=-168+i*17;plaque(c,`M${-81-i*2} ${y}L-20 ${y}L${-19-i*2} ${y+18}Q-50 ${y+30} ${-85-i*2} ${y+17}Z`,[-88,y,70,27],.58-.03*i,{w:4});galon(c,[[-84-i*2,y+16.500],[-51,y+23],[-20-i*2,y+17.500]],2.2,.46);givre(c,[[-80,y+4],[-52,y+5],[-24,y+4]],i*7+31,4)}
  plaque(c,'M-60 -194L40 -194L50 -160Q-10 -148 -72 -160Z',[-72,-194,122,46],.54,{w:5});joint(c,[[-65,-178],[-10,-170],[45,-178]],2.2);galon(c,[[-71,-161],[-10,-150],[49,-161]],2.4,.46);
  /* la patte de la potence, rivée au ceinturon */plaque(c,'M30 -187L50 -185L52 -169L31 -170Z',[30,-187,22,18],.36,{w:3});clous(c,[[35,-182],[36,-174],[47,-181]],.44,1.8);
  /* cuirasse : poitrail bombé, martelé, cannelures en gerbe, pansière en pointe */
  plaque(c,'M-60 -270Q-88 -240 -80 -211Q-68 -190 -50 -184L32 -184Q48 -196 53 -222Q57 -250 43 -270Q-8 -290 -60 -270Z',[-88,-290,145,106],.57,{w:12,n:6,seed:1});
  for(const [x0,x1] of [[-62,-54],[-49,-43],[14,-16],[33,-5]])joint(c,[[x0,-262],[lp(x0,x1,.4)-3,-238],[x1-1,-216]],2.6);
  /* l'arête du poitrail : deux pans */poly(c,[[-24,-282],[-38,-248],[-36,-216],[-14,-216],[-8,-250],[-8,-284]],T('acier',.2,.42));ligne(c,[[-25,-280],[-38,-248],[-36,-224]],T('acier',.03),2.6);brise(c,[[-27.500,-272],[-34,-258],[-40,-247]],T('acier',.9),1.6);brise(c,[[-40,-240],[-39,-229]],T('acier',.8),1.3);
  plaque(c,'M-76 -211Q-52 -216 -36 -248Q-20 -216 51 -213Q46 -196 32 -184L-50 -184Q-68 -194 -76 -211Z',[-76,-248,127,64],.52,{w:7,n:5,seed:1});galon(c,[[-76,-210],[-52,-216],[-36,-246],[-20,-216],[50,-213]],2.4,.42);clous(c,[[-62,-201],[-44,-205],[-26,-205],[-5,-204],[16,-202],[36,-202]],.5);givre(c,[[-60,-188],[-40,-186],[-8,-187],[22,-188]],19,6);
  /* l'ombre que les épaulières portent sur le buste */{c.save();c.globalCompositeOperation='source-atop';for(const [x,y] of [[-84,-256],[58,-252]]){const g=c.createRadialGradient(x,y,8,x,y,44);g.addColorStop(0,'rgba(4,9,24,.85)');g.addColorStop(.6,'rgba(4,9,24,.5)');g.addColorStop(1,'rgba(4,9,24,0)');c.fillStyle=g;c.fillRect(x-46,y-46,92,92)}c.restore()}
  /* un creux dans l'acier, le signe des Veilleurs (LB.signe) en laiton serti dedans */{const x=12,y=-238,[E,FL]=[LB.signe.P,LB.signe.F].map(L=>L.map(p=>[x+p[0]*1.9,y+p[1]*1.9+.6]));poly(c,E,T('acier',.1));galon(c,FL,3,.5);galon(c,E,3,.52,null,{droit:1,ferme:1,sd:3})}
  /* ceinture, gorgerin à trois lames */
  plaque(c,'M-60 -197Q-8 -191 47 -198L44 -184Q-8 -178 -58 -184Z',[-60,-198,107,20],.3,{r:'bois',n:2,w:2});ombre(c,[[-61,-199],[-50,-199],[-47,-190],[-50,-177],[-61,-177]],.4);ombre(c,[[48,-200],[34,-200],[31,-190],[35,-177],[48,-177]],.5);galon(c,[[-31.5,-196.5],[-16.5,-196.5],[-16.5,-183.5],[-31.5,-183.5]],3.6,.42,null,{droit:1,ferme:1,sd:6});galon(c,[[-24,-195],[-24,-185]],2.2,.44);
  modele(c,-90,-290,74,-150,.62,'M-92 -262L-60 -274L43 -274L58 -240V-40H-92Z');
  plaque(c,'M-50 -268Q-10 -302 36 -276L32 -254Q-10 -272 -46 -250Z',[-50,-302,86,58],.52,{w:5});galon(c,[[-46,-251],[-10,-270],[32,-255]],2.4,.48);joint(c,[[-47,-262],[-10,-280],[33,-266]],2);modele(c,-60,-300,60,-250,.7,'M-50 -268Q-10 -302 36 -276L32 -254Q-10 -272 -46 -250Z');
  /* l'ombre du heaume sur le col et le poitrail, celle de la cuirasse sur la jupe, puis tout le flanc du fond */ombre(c,[[-26,-284],[34,-276],[52,-258],[40,-240],[22,-247],[2,-243],[-22,-256]],.55);ombre(c,[[-70,-184],[50,-184],[54,-174],[-8,-166],[-72,-174]],.42);ombre(c,[[43,-268],[36,-262],[27,-236],[35,-212],[24,-186],[36,-170],[30,-150],[38,-110],[58,-110],[57,-250]],.5);ombre(c,[[-34,-166],[-30,-150],[-36,-134],[-30,-112],[-16,-112],[-16,-166]],.32);};
const givreP2=c=>{
  /* l'acier fendu par le gel, givre qui remonte des jambes */
  
  c.save();c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,-150,0,0,[[0,'rgba(134,207,224,0)'],[1,'rgba(134,207,224,.3)']]);c.fillRect(-SB.ox,-150,SB.w,150);c.fillStyle=lg(c,-60,0,150,0,[[0,'rgba(7,13,30,0)'],[1,'rgba(7,13,30,.34)']]);c.fillRect(-60,-SB.oy,SB.w,SB.h);c.restore();
  pend(c,[[-76,-118,15],[-68,-114,8],[-45,-113,22],[-29,-118,10],[12,-119,9],[21,-114,18],[45,-116,12],[-60,-153,9],[-28,-149,15],[6,-150,11],[36,-155,8]]);};
const gelP2=c=>{const C=LB.matiere.cristal;
  /* le gel la soude au sol : deux grands blocs qui la tiennent aux chevilles, leurs rejets couchés dehors, presque rien entre les pieds */
  for(const [x,a,l,w,v] of [[-18,-.2,22,6,.02],[-7,.16,31,6,.04],[14,-.05,17,5,.06],[-76,.34,30,8,.02],[-116,-.3,40,8,-.02],[-102,-.13,84,13,.04],[-86,.1,47,9,.08],[-124,-.72,46,9,.05],[-138,-1.02,24,6,.1],[-131,-.5,20,5,.12],[-108,.12,24,7,.12],[66,-.3,26,7,.02],[78,-.02,43,9,.02],[93,.16,71,12,.04],[107,.5,34,8,.08],[117,.74,46,8,.04],[132,1.08,24,6,.1],[101,.02,22,7,.12]])C(c,x,3,a,l,w,v);
  enneige(c,[[-152,7],[-128,3],[-96,-4],[-62,-7],[-26,-1],[12,-1],[48,-6],[84,-5],[116,2],[142,7]],{h:13,lap:11,fin:24,sd:45,givre:.5,coule:0});};
/* l'épaule lointaine est dessinée en miroir : son jour vient de l'autre côté, un ton plus bas */const LOIN_=mir=>mir?{cote:1,v:-.1}:{};
/* la neige tassée au pied des deux chaînes */const bouts=c=>{enneige(c,[[-170,6],[-160,2.5],[-149,1],[-138,3],[-130,6]],{h:6,lap:9,fin:8,pente:[.3,.8],sd:49,coule:0,givre:.5});enneige(c,[[144,6],[154,2.5],[165,1],[176,3],[184,6]],{h:6,lap:9,fin:8,pente:[.3,.8],sd:52,coule:0,givre:.5})};
/* où la coque est posée (x, y, échelle), et les dents de sa dernière lame, d'où pendent ses glaçons */
const PA=[-84,-250,.6],DENTS=[[-82,-190,15],[-52,-184,22],[-24,-192,12],[-66,-187,8],[-102,-196,9]];
const PB={x:-168,xl:-39,y:-350,w:175,h:182};
/* mir : celle du fond ; nu : sans les glaçons de ses pointes (bras levé, ils pendent à part) */
const signeOr=(c,x,y,k,v,o)=>{const [E,FL]=[LB.signe.P,LB.signe.F].map(L=>L.map(p=>[x+p[0]*k,y+p[1]*k]));poly(c,E,T('acier',.12,.8));galon(c,FL,1.5*k,v,null,o);galon(c,E,1.5*k,v+.03,null,{droit:1,ferme:1,sd:3,...o})};
const epauliere=(mir,nu)=>LB.cacheLayer(PB.w,PB.h,c=>{c.translate(mir?-PB.xl:-PB.x,-PB.y);if(mir){c.translate(-26,0);c.scale(-1,1)}c.translate(PA[0],PA[1]);c.scale(PA[2],PA[2]);c.translate(50,252);const o=mir?{far:1,sx:1}:{},v=mir?.44:.6,L=LOIN_(mir),or=mir?.4:.5,M=mir?MIR:{},porte=P=>{/* l'ombre qu'une lame porte sur la suivante */c.save();c.globalCompositeOperation='source-atop';ligne(c,P,T('acier',0,.34),12);ligne(c,P,T('acier',0,.42),6);c.restore()};
  if(SILH==='C'){/* un pavois sur l'épaule, crénelé comme la tour qu'elle garde */
   if(!mir)for(const q of [[-96,-262,-.7,54,8,0],[-108,-236,-1.15,44,7,.04]])cristal(c,...q);
   plaque(c,'M-110 -206Q-56 -184 -8 -204L-13 -180Q-56 -163 -106 -180Z',[-110,-206,102,44],v-.07,{...o,w:5});galon(c,[[-105,-181],[-56,-166],[-14,-181]],2.6,or,null,M);porte([[-112,-186],[-58,-172],[-6,-190]]);plaque(c,'M-30 -290Q-24 -318 -4 -314Q6 -290 -8 -262Q-14 -282 -30 -290Z',[-30,-318,36,56],v,{...o,w:4});
   const D='M-116 -192L-122 -292L-105 -296L-104 -284L-93 -286L-92 -300L-73 -303L-72 -291L-60 -292L-59 -305L-39 -305L-38 -292L-20 -288Q-8 -250 -6 -198Q-58 -174 -116 -192Z';plaque(c,D,[-122,-305,118,132],v,{...o,w:11,n:6});
   galon(c,[[-115,-272],[-60,-278],[-15,-272]],2.6,or,null,M);galon(c,[[-115,-194],[-58,-178],[-7,-199]],3.4,or,null,M);signeOr(c,-62,-228,2.5,or,M);clous(c,[[-108,-264],[-20,-264],[-106,-206],[-18,-208]],or);
   enneige(c,[[-122,-291],[-113,-296],[-105,-296.500]],{h:5,lap:6,fin:3,sd:mir?31:23,...L});enneige(c,[[-92,-300],[-82,-303],[-73,-303.500]],{h:6,lap:7,fin:3,sd:mir?32:24,...L});enneige(c,[[-59,-305],[-49,-306.500],[-39,-305]],{h:5,lap:6,fin:3,sd:mir?34:26,...L});
   modele(c,mir?-14:-122,-300,mir?-128:6,-190,mir?.9:.7,D)}
  else{/* une longue spallière : cinq lames qui descendent et s'évasent, chacune son bord doré */
   const glace=SILH==='B'&&!mir;
   if(SILH!=='B'&&!mir)for(const q of [[-92,-268,-.8,46,7,0],[-104,-244,-1.2,34,6,.04]])cristal(c,...q);
   if(glace)for(const q of [[-104,-214,-1.42,40,9,-.04],[-100,-240,-1.12,62,12,0],[-86,-262,-.74,84,14,.02],[-62,-280,-.34,104,15,.05],[-40,-284,-.04,60,10,.02]])cristal(c,...q);
   /* le côté nuit de chaque lame : son bord se couche avec elle, plus large vers le bas */const nuit=(d,xa,xb,ya,yb,i)=>{const X=u=>mir?xa+(xb-xa)*u:xb-(xb-xa)*u,y=(ya+yb)/2;c.save();c.clip(P2(d));for(const [k,a] of [[.36,.3],[.2,.34]]){c.fillStyle=T('acier',0,a);c.beginPath();c.moveTo(X(-.2),ya-4);c.lineTo(X(k-.07+.02*(i%2)),ya-4);c.quadraticCurveTo(X(k-.05),y,X(k+.07),yb+4);c.lineTo(X(-.2),yb+4);c.fill()}c.restore()};
   const R=[[-88,-292,-4,-262,-98],[-100,-264,-2,-240,-112],[-112,-242,0,-217,-121],[-120,-219,-3,-193,-124],[-122,-195,-9,-166,-116]];
   for(let i=3;i>=1;i--){const [x0,y0,x1,y1,x2]=R[i];plaque(c,`M${x0} ${y0}Q-50 ${y0+16} ${x1} ${y0+2}L${x1-1} ${y1+1}Q-52 ${y1+15} ${x2} ${y1}Q${x2-1} ${(y0+y1)/2} ${x0} ${y0}Z`,[x2,y0,x1-x2,y1-y0+16],v-.02*i,{...o,w:4.5,n:5});nuit(`M${x0} ${y0}Q-50 ${y0+16} ${x1} ${y0+2}L${x1-1} ${y1+1}Q-52 ${y1+15} ${x2} ${y1}Q${x2-1} ${(y0+y1)/2} ${x0} ${y0}Z`,x2,x1,y0,y1+16,i);galon(c,[[x2+1,y1-.5],[-52,y1+12.500],[x1-1,y1]],2.6,or,null,M);porte([[x2+4,y0+4],[-50,y0+19],[x1,y0+5]])}
   plaque(c,'M-98 -262Q-92 -292 -58 -299Q-20 -302 -4 -264Q-50 -248 -98 -262Z',[-98,-302,94,54],v+.03,{...o,w:8,n:6});nuit('M-98 -262Q-92 -292 -58 -299Q-20 -302 -4 -264Q-50 -248 -98 -262Z',-98,-4,-302,-250,0);galon(c,[[-97,-263],[-50,-251],[-5,-265]],3,or,null,M);clous(c,[[-80,-268],[-50,-262],[-20,-268]],or);
   /* la garde du cou, haute et droite */plaque(c,'M-34 -292Q-28 -324 -6 -322Q4 -294 -10 -264Q-18 -284 -34 -292Z',[-34,-324,38,60],v+.03,{...o,w:4});galon(c,[[-33,-293],[-25,-318],[-7,-321]],2.2,or,null,M);
   if(glace){/* la gangue : des blocs pris les uns dans les autres, qui ont mangé le haut de la coque ; le bas des lames reste nu */
    for(const [P,v] of [[[[-104,-250],[-92,-284],[-74,-297],[-66,-272],[-84,-244]],.7],[[[-74,-297],[-48,-302],[-30,-296],[-42,-274],[-66,-272]],.84],[[[-66,-272],[-42,-274],[-34,-252],[-54,-240],[-70,-250]],.46],[[[-104,-250],[-84,-244],[-88,-214],[-108,-206],[-120,-226]],.56],[[[-84,-244],[-70,-250],[-54,-240],[-62,-212],[-88,-214]],.32],[[[-108,-206],[-88,-214],[-84,-190],[-104,-176],[-122,-196]],.4],[[[-88,-214],[-62,-212],[-74,-192],[-84,-190]],.22]]){poly(c,P,T('glace',v));brise(c,[P[0],P[1],P[2]],T('glace',Math.min(1,v+.24),.7),1);const m=P.reduce((a,q)=>[a[0]+q[0]/P.length,a[1]+q[1]/P.length],[0,0]);poly(c,[P[0],P[1],m],T('glace',Math.min(1,v+.12),.8));poly(c,[P[2],P[3],m],T('glace',Math.max(0,v-.14),.7))}
    for(const q of [[-100,-222,-1.35,34,8,.02],[-80,-246,-.75,42,10,.06],[-58,-262,-.15,32,8,.1]])cristal(c,...q)}
   else enneige(c,[[-95,-270],[-86,-285],[-72,-294],[-58,-299],[-44,-300],[-36,-298]],{h:7,lap:10,fin:8,sd:mir?31:23,...L});
   modele(c,mir?-14:-122,-300,mir?-128:6,-190,glace?.4:mir?.9:.7,'M-98 -262Q-92 -292 -58 -299Q-20 -302 -4 -264L0 -217L-9 -166Q-56 -145 -116 -166L-124 -193L-112 -240Z')}
  if(!nu)pend(c,DENTS.map(q=>[q[0],q[1]+4,q[2]*(SILH==='B'&&!mir?1.7:1)]))},{k:kB()});
/* cubitière : une coque à arête qui coiffe la pointe du coude (x vers le dehors), creusée du côté du pli pour laisser voir les deux moitiés du bras */
function coude(o,v){return LB.cacheLayer(60,60,c=>{c.translate(30,30);const p=P2('M-11 -17Q4 -21.500 15 -13Q22.500 -6 22.500 0Q22.500 6 15 13Q4 21.500 -11 17Q-5 9 -6 0Q-5 -9 -11 -17Z');plaque(c,p,[-12,-23,38,46],v+.02,{...o,sx:o.far?-1:1,w:2.2,n:4});c.save();c.clip(p);
  poly(c,[[-7,0],[24,0],[17,14],[2,22],[-12,18]],T('acier',Math.max(0,v-.3),.42));poly(c,[[-6,-1],[22,-1],[12,-6],[-5,-7]],T('acier',Math.min(1,v+.3),o.far?.35:.6));c.restore();c.strokeStyle=T('acier',o.far?.2:.34);c.lineWidth=1.1;c.stroke(p);ligne(c,[[-5,0],[9,-.6],[21.500,0]],T('acier',o.far?.66:.98,.9),1.3);
  /* son bord roulé, en acier */ligne(c,[[-10.500,-16.500],[-5,-8.500],[-5.500,0],[-5,8.500],[-10.500,16.500]],T('acier',Math.max(0,v-.34)),3.4);ligne(c,[[-10.500,-16.500],[-5.600,-8.500],[-6.200,0],[-5.600,8.500],[-10.500,16.500]],T('acier',Math.min(1,v+.22)),1.5);clous(c,[[3,-12.500],[3,12.500]],o.far?.4:.62)},{k:kB()})}
/* la main fermée sur la fusée : x suit la lame, le pouce du côté de la garde, le poignet arrive par y négatif (poing() la tourne du côté du coude).
   Le dos de la main : une plaque à deux pans, une bosse par jointure ; quatre doigts à trois lames qui passent sur la fusée et plongent derrière ; le pouce se couche le long d'elle */
const POI=17,MA=76;   /* de la fusée au poignet ; côté de l'image */
const gantelet=(o,v,far)=>LB.cacheLayer(MA,MA,c=>{c.translate(MA/2,MA/2);const e=far?1:1.08;c.scale(e,e);const A=(w,a)=>T('acier',cl(v+w*(far?.75:1)),a);
  /* une lame de doigt : de a à b, demi-largeur w ; son ombre, son ton, son jour à gauche, son arête basse */
  const ph=(a,b,w,z,t)=>{const x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y),u=[x/l,y/l],n=[-u[1],u[0]],q=(k,m)=>[a[0]+u[0]*k+n[0]*m,a[1]+u[1]*k+n[1]*m],F=(g,m,h)=>[q(-1.6,-m*.9),q(l*.4,-m*1.08),q(l*.86,-m),q(l+1.6,-m*.5),q(l+1.8,m*.5),q(l*.86,m),q(l*.4,m*1.08),q(-1.6,m*.9)];
    poly(c,F(0,w+.9),T('acier',.03));poly(c,F(0,w),A(z));/* le côté du jour : celui qui regarde la gauche ou le haut du dessin */poly(c,[q(-1.2,w*.86),q(l*.4,w*1.02),q(l*.86,w*.94),q(l+1.2,w*.4),q(l*.8,w*.15),q(0,w*.1)],A(z+(t||.2)));poly(c,[q(-1,-w*.86),q(l*.8,-w*.94),q(l*.8,-w*.45),q(0,-w*.4)],A(z-.18))};
  /* le pouce, derrière la main */ph([8,-13],[15.500,-7],3.8,-.06);ph([15.500,-7],[16.800,4],3.4,.06);
  const X=[10.200,3.500,-3.300,-9.800],Y=[7.600,9.400,8.800,6.600],W=[3.500,3.600,3.500,3.100];
  for(let i=3;i>=0;i--){const x=X[i],y=Y[i];ph([x*.97,y],[x*.9,y+5.400],W[i]*.86,-.24,.1);ph([x,.6],[x*.97,y],W[i]*.95,-.02);ph([x*1.02,-6.500],[x,.8],W[i],.12)}
  /* le dos de la main */const D='M-9 -23L9 -23.500Q14 -17 14.600 -8.500Q8 -4.200 .4 -4Q-8 -3.800 -13.600 -7Q-13 -17 -9 -23Z';c.fillStyle=T('acier',.04);c.save();c.translate(.5,1.300);c.fill(P2(D));c.restore();plaque(c,D,[-14,-24,29,20],v+.02,{...o,w:2,n:4});c.save();c.clip(P2(D));poly(c,[[-14,-24],[0,-24],[1,-3],[-15,-3]],A(.2,.5));for(const x of [-6.500,.2,6.800]){ligne(c,[[x*.72,-20],[x,-8]],A(-.32,.8),1.2);ligne(c,[[x*.72+1,-19.500],[x+1,-8]],A(.24,.6),.7)}c.restore();
  /* une bosse par jointure */for(let i=0;i<4;i++){const x=X[i]*1.02;c.fillStyle=T('acier',.05);c.beginPath();c.ellipse(x+.3,-6.200,3.200,2.700,0,0,TAU);c.fill();c.fillStyle=A(.04);c.beginPath();c.ellipse(x,-6.800,3,2.500,0,0,TAU);c.fill();c.fillStyle=A(.34);c.beginPath();c.ellipse(x-.6,-7.500,1.700,1.200,-.3,0,TAU);c.fill()}
  galon(c,[[-9.600,-20.500],[0,-19],[9.800,-20.800]],1.8,far?.38:.48)},{k:kB()});
/* la manchette : une cloche au bout de l'avant-bras, qui coiffe le poignet ; x vers la main, le poignet à 0 */
const manchette=(o,v,far)=>LB.cacheLayer(44,48,c=>{c.translate(32,24);poly(c,[[1,-17],[8,-15],[8,15],[1,17]],T('acier',.03,.6));plaque(c,'M-26 -11.500Q-12 -12 3 -18.500Q8 0 3 18.500Q-12 12 -26 11.500Q-22 0 -26 -11.500Z',[-26,-19,34,38],v+.04,{...o,an:0,w:3,n:5});brise(c,[[-24,-3],[4,-4]],T('acier',far?.62:.92,.8),1.3);galon(c,[[2.500,-17.500],[6.200,0],[2.500,17.500]],2.600,far?.4:.52);galon(c,[[-24.500,-11],[-21.500,0],[-24.500,11]],1.900,far?.36:.46);clous(c,[[-9,-9],[-9,9]],far?.38:.5,1.700)},{k:kB()});
const bras=far=>{const o=far?{far:1}:{},v=far?.36:.56,mk=(w,h,f)=>LB.cacheLayer(w,h,c=>{c.translate(14,h/2);f(c)},{k:kB()});return{
  upper:mk(UA+28,40,c=>{plaque(c,`M3 -14Q${UA/2} -18 ${UA+4} -13V13Q${UA/2} 18 3 14Q-9 9 -9 0Q-9 -9 3 -14Z`,[-8,-18,UA+12,36],v-.04,{...o,an:0,seed:1});joint(c,[[UA*.3,-16],[UA*.3+3,0],[UA*.3,16]],1.8);/* deux lames glissent l'une sous l'autre avant le coude */plaque(c,`M${UA*.5} -17.500Q${UA*.66} -19 ${UA*.8} -16.500Q${UA*.8+4} 0 ${UA*.8} 16.500Q${UA*.66} 19 ${UA*.5} 17.500Q${UA*.5+4} 0 ${UA*.5} -17.500Z`,[UA*.5,-19,UA*.35,38],v,{...o,an:0,w:2.4});ligne(c,[[UA*.12,-6],[UA*.42,-7]],T('acier',far?.6:.95,.8),1.5);/* l'épaulière lui fait de l'ombre */ombre(c,[[-12,-22],[UA*.56,-22],[UA*.5,0],[UA*.56,22],[-12,22]],.42)}),
  fore:mk(FA+30,40,c=>{plaque(c,`M-6 -13Q${FA/2} -15.500 ${FA-2} -9.500V9.500Q${FA/2} 15.500 -6 13Z`,[-6,-17,FA+14,34],v-.02,{...o,an:0,seed:1});ligne(c,[[2,-5],[FA-8,-4]],T('acier',far?.6:.95,.8),1.5);ombre(c,[[-8,5],[FA*.5,7],[FA+4,3],[FA+4,20],[-8,20]],.34)}),
  fist:gantelet(o,v-.02,far),man:manchette(o,v,far),
  cou:coude(o,v)}};
/* heaume : barbute à crête, ouverture en T bordée d'or, vide ; la neige tient sur le dôme, les glaçons pendent des joues */
const heaume=c=>{plaque(c,'M4 -6Q28 -12 44 2L41 17Q22 10 4 13Z',[4,-10,40,30],.42,{far:1});
  const noir=(P,a)=>{poly(c,P,'#01030a');const x=P.map(q=>q[0]),y=P.map(q=>q[1]),g=lg(c,Math.min(...x),0,Math.max(...x),0,[[0,'rgba(120,200,226,0)'],[.5,`rgba(120,200,226,${a})`],[1,'rgba(120,200,226,0)']]);c.save();c.beginPath();P.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.clip();c.fillStyle=g;c.fillRect(Math.min(...x),Math.min(...y)+1.6,99,Math.max(...y)-Math.min(...y));c.restore()},pans=(H,P)=>{c.save();c.clip(P2(H));for(const [L,v,a] of P)poly(c,L,T('acier',v,a));c.restore()},trous=(L)=>{for(const [x,y] of L){c.fillStyle='#030814';c.beginPath();c.ellipse(x,y,1.7,2.1,0,0,TAU);c.fill();c.fillStyle=T('acier',.86,.7);c.fillRect(x-1.2,y+2,2.4,.8)}};
  if(SILH==='A'){/* le grand heaume : haut, fermé, une croix d'or fendue ; le gel a poussé dessus en couronne */
   for(const q of [[-34,-80,-.62,40,7,-.04],[-18,-88,-.28,58,8,.02],[2,-90,.02,76,10,.04],[18,-88,.3,60,9,-.02],[30,-78,.66,46,8,-.06]])cristal(c,...q);
   const H='M-43 -64L-33 -86Q-10 -94 16 -88L34 -72L38 -22L33 6Q12 8 -16 24L-38 10L-46 -20Z';plaque(c,H,[-46,-94,84,118],.6,{w:9,n:6});pans(H,[[[[-22,-100],[-50,-90],[-50,20],[-18,30]],.8,.55],[[[14,-100],[44,-90],[44,10],[22,10]],.2,.6],[[[-20,-30],[40,-40],[40,10],[-16,28]],.4,.35]]);for(const q of [.8]){c.save();c.globalAlpha=.55;c.restore()}
   /* la croix : une bande d'or qui borde la vue */plaque(c,'M-26 -92L-16 -92L-13 24L-22 21Z',[-26,-92,13,116],.4,{w:2});galon(c,[[-25.500,-91],[-22,20]],2.4,.56,null,{droit:1});galon(c,[[-16,-91],[-13,22]],2.4,.44,null,{droit:1});
   poly(c,[[-46,-50],[-22,-43],[36,-53],[37,-38],[-21,-28],[-46,-36]],T('acier',.3));galon(c,[[-45.500,-50],[-22,-43],[36,-53]],2.6,.56,null,{droit:1});galon(c,[[-45.500,-36],[-21,-28],[37,-38]],2.6,.46,null,{droit:1});noir([[-45,-45],[-24,-38.5],[-24,-33.5],[-45,-40]],.5);noir([[-17,-38],[33,-47],[33,-42],[-17,-33]],.75);
   trous([[-2,-12],[8,-14],[18,-16],[3,-4],[13,-6],[23,-8],[-34,-12],[-39,-14],[-35,-3]]);clous(c,[[32,-64],[33,-20],[30,-2]],.46);modele(c,-46,-90,52,-24,.75,H);
   for(const [P,v] of [[[[-34,-84],[-24,-93],[-12,-90],[-16,-76],[-28,-72]],.7],[[[-12,-90],[4,-96],[14,-90],[8,-74],[-4,-68],[-16,-76]],.52],[[[14,-90],[26,-86],[34,-74],[22,-70],[8,-74]],.34],[[[-28,-72],[-16,-76],[-20,-60]],.44],[[[8,-74],[22,-70],[17,-56]],.26]]){poly(c,P,T('glace',v));poly(c,[P[0],P[1],P[2]],T('glace',Math.min(1,v+.2),.7))}for(const q of [[-30,-80,-.5,24,6,.06],[-18,-84,-.2,36,7,.1],[2,-86,.05,44,8,.08],[18,-82,.36,34,7,.02],[29,-74,.8,24,5,-.04]])cristal(c,...q);}
  else if(SILH==='B'){/* le heaume rond, sa visière rabattue, une seule longue fente ; la glace du bras lui prend la tempe */
   for(const q of [[-32,-66,-.95,36,8,0],[-24,-76,-.55,50,9,.04],[-9,-84,-.2,36,7,.02]])cristal(c,...q);
   const H='M-41 -36Q-42 -86 -3 -90Q36 -86 38 -40Q40 -12 27 4Q10 6 -4 16L-34 14Z';plaque(c,H,[-42,-90,80,106],.6,{w:9,n:6});/* la crête : une nervure et son or */plaque(c,'M-26 -80Q-6 -98 20 -84Q38 -70 40 -34L33 -34Q30 -64 14 -76Q-4 -86 -20 -72Z',[-26,-98,66,64],.5,{w:3});galon(c,[[-24,-79],[-4,-91],[18,-82],[33,-62],[37,-36]],2.4,.52);
   const F='M-46 -44Q-20 -52 24 -50L30 -20Q12 0 -24 14Q-42 8 -54 -8Q-54 -28 -46 -44Z';poly(c,[[22,-46],[33,-20],[14,4],[-18,18],[-24,14],[28,-22]],T('acier',.05,.6));plaque(c,F,[-54,-52,84,66],.64,{w:7,n:6});pans(F,[[[[-24,-60],[-60,-60],[-60,14],[-24,18]],.82,.45],[[[-24,-22],[34,-34],[30,6],[-22,20]],.3,.45]]);
   poly(c,[[-50,-37],[-24,-31],[26,-42],[27,-31],[-24,-19],[-52,-27]],T('acier',.26));noir([[-50,-33.500],[-24,-27.500],[24,-38],[24,-33.500],[-24,-22.500],[-51,-29]],.8);galon(c,[[-46,-44],[-22,-49],[24,-49.500]],2.6,.54);brise(c,[[-24,-19],[-24,12]],T('acier',.95),1.6);
   trous([[-12,-9],[-2,-12],[8,-15],[-14,-1],[-4,-4],[6,-7],[-34,-10],[-42,-14],[-35,-1]]);/* le pivot de la visière */c.save();c.translate(25,-37);poly(c,[0,1,2,3,4,5,6,7].map(i=>[Math.cos(i*TAU/8)*8,Math.sin(i*TAU/8)*8]),T('acier',.1));K4.OR&&galon(c,[0,1,2,3,4,5,6,7].map(i=>[Math.cos(i*TAU/8)*6.500,Math.sin(i*TAU/8)*6.500]),2.4,.5,null,{ferme:1,sd:4});clous(c,[[0,0]],.56,3);c.restore();modele(c,-46,-90,52,-24,.75,H);
   brise(c,[[-24,-52],[-10,-54],[-4,-64],[8,-66]],T('acier',.05),1.800);for(const [P,v] of [[[[-42,-44],[-41,-64],[-32,-62],[-32,-50]],.72],[[[-41,-64],[-29,-80],[-22,-68],[-32,-62]],.86],[[[-29,-80],[-12,-87],[-12,-72],[-22,-68]],.6],[[[-32,-62],[-22,-68],[-12,-72],[-16,-58],[-32,-50]],.4],[[[-42,-44],[-32,-50],[-16,-58],[-26,-47]],.26]])poly(c,P,T('glace',v));for(const q of [[-34,-58,-1.05,24,6,.02],[-26,-66,-.6,32,7,.08],[-15,-74,-.2,24,6,.06]])cristal(c,...q);enneige(c,[[-6,-90],[6,-90],[17,-85],[26,-77]],{h:4,lap:6,fin:6,sd:11})}
  else{/* la tour : un heaume droit coiffé d'une couronne crénelée, la vue juste dessous */
   for(const q of [[-16,-72,-.2,64,10,0],[4,-74,.05,84,12,.04],[21,-72,.3,62,10,-.03],[-28,-74,-.42,40,7,-.04],[33,-72,.5,38,7,-.06]])cristal(c,...q);
   const H='M-45 -56L-40 -72L34 -74L38 -54L39 -14L33 6Q10 8 -14 26L-37 11L-49 -16Z';plaque(c,H,[-49,-74,88,100],.6,{w:9,n:6});pans(H,[[[[-22,-80],[-54,-80],[-54,16],[-16,30]],.82,.5],[[[18,-80],[44,-80],[44,10],[24,10]],.2,.55],[[[-20,-18],[40,-26],[40,10],[-14,30]],.36,.4]]);brise(c,[[-23,-34],[-19,2],[-15,23]],T('acier',.96),1.8);
   poly(c,[[-46,-52],[-23,-45],[37,-54],[38,-42],[-22,-32],[-48,-40]],T('acier',.24));noir([[-46.500,-47.500],[-23,-41],[35,-50],[35,-45],[-23,-35.500],[-47,-42.500]],.8);
   /* la nasale descend en pointe */plaque(c,'M-30 -58L-16 -60L-17 -20L-22 -8L-27 -20Z',[-30,-60,14,52],.66,{w:2});galon(c,[[-29,-57],[-26.500,-20],[-22,-9],[-17.500,-20],[-17,-58]],2,.52,null,{droit:1});
   const K='M-46 -56L-50 -92L-37 -95L-35 -84L-25 -86L-24 -98L-6 -100L-5 -88L8 -88L9 -100L26 -97L26 -85L33 -84L34 -97L50 -92L40 -56Q-4 -64 -46 -56Z';plaque(c,K,[-50,-100,96,44],.58,{w:5,n:6});galon(c,[[-46,-58],[-4,-65],[39,-58]],3.2,.54);galon(c,[[-48,-78],[-4,-83],[42,-77]],2,.44);clous(c,[[-36,-69],[-15,-72.500],[9,-73],[30,-69]],.54);
   trous([[-6,-14],[4,-16],[14,-18],[24,-20],[-2,-6],[8,-8],[18,-10],[-34,-10],[-41,-13],[-34,0]]);clous(c,[[33,-32],[32,-4]],.46);modele(c,-46,-90,54,-24,.75,H+K);{c.save();c.clip(P2(H+K));ombre(c,[[20,-104],[24,-70],[16,-58],[22,-44],[13,-22],[17,0],[8,16],[60,20],[60,-104]],.5);ombre(c,[[-46,-55],[-4,-62],[40,-55],[40,-49],[-22,-43],[-46,-49]],.4);c.restore()}
   enneige(c,[[-49,-92],[-43,-95],[-37,-95.500]],{h:4,lap:5,fin:3,sd:11});enneige(c,[[-24,-98],[-15,-100.500],[-6,-100.500]],{h:5,lap:6,fin:3,sd:12});enneige(c,[[9,-100],[17,-100],[26,-97.500]],{h:4,lap:5,fin:3,sd:14});enneige(c,[[34,-97],[42,-95.500],[49,-92]],{h:4,lap:5,fin:3,sd:15})}
  pend(c,[[-38,9,9],[-27,16,7]])};
/* pommeau forgé, vu droit (la fusée part vers le bas) : une poire à sept pans qui s'évase depuis le collier, sa tranche à l'ombre, un éclat de glace taillé pris dans son chaton, le bouton où la soie est rivée */
const POM=[[-4.6,8.6],[-9.6,-2.4],[-7.4,-9],[0,-11.4],[7.4,-9],[9.6,-2.4],[4.6,8.6]],GEL_P=['#173a5e','#33749f','#69b0cf','#a6dae6','#eaf9f7'];
const pommeau=c=>{const O=OR_,n=POM.length,pan=(x,y)=>{let b=1e9,k=0;for(let i=0;i<n;i++){const p=POM[i],q=POM[(i+1)%n],dx=q[0]-p[0],dy=q[1]-p[1],d=((x-p[0])*-dy+(y-p[1])*dx)/Math.hypot(dx,dy);if(d<b){b=d;k=i}}return[b,k]},tr=(dx,dy)=>POM.map(p=>[p[0]+dx,p[1]+dy]);
  O.bague(c,0,7.6,5.8,4.6,.42,null,{co:1.1,sd:5});
  /* le bouton de rivure, puis l'épaisseur de la pièce */poly(c,[[-2.8,-10.4],[-2.2,-13.2],[2.2,-13.2],[2.8,-10.4]],T('passe',0.14));poly(c,[[-2.8,-10.4],[-2.2,-13.2],[.3,-13.2],[0,-10.4]],T('passe',0.37));poly(c,tr(1.7,1.5),T('passe',0.04));poly(c,tr(1.1,.9),T('passe',0.14));
  /* la face : un chanfrein, une gorge, le plat martelé où la glace est prise */LB.joyau.cisele(c,{x:-11,y:-13,l:22,h:23,k:4,T:v=>T('passe',v*.8),v:.44,sd:9,bord:(x,y)=>pan(x,y)[0],haut:(x,y)=>{const b=pan(x,y)[0];return b<1.9?b*.9:b<2.5?1.71-(b-1.9)*1.2:1.2},bout:(x,y)=>pan(x,y)[1],pierres:[{x:0,y:-2.6,r:4.3,ry:1.22,tons:GEL_P,n:6,droit:1,a0:Math.PI/6,g:4,ag:0,sd:4}]});
  /* le givre a pris une épaule et coule le long du pan */poly(c,[[-9.8,-3.4],[-8,-9.8],[-2.6,-12],[1.6,-11.9],[-1,-10],[-3.6,-9.6],[-5.6,-7.4],[-7,-6.4],[-7.8,-1.4]],T('neige',.6));poly(c,[[-9.4,-5],[-7.8,-9.9],[-2.4,-12.2],[.6,-12],[-3,-10.8],[-6.4,-8.6],[-8,-5.6]],T('neige',.97))};
/* grande épée : gouttière, tranchant de gel, garde tombante, pommeau en lanterne */
const lameL=x=>x<196?17-5*(x-10)/186:Math.max(0,12*(240-x)/44);
const epee=()=>LB.cacheLayer(SW.w,SW.h,c=>{c.translate(SW.ox,SW.oy);const A=(v,a)=>T('acier',v,a),h=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)},N=22,bord=s=>{const P=[];for(let i=0;i<=N;i++){const x=10+230*i/N,e=i&&i<N&&h(i,s+4)>.68?2.6*h(i,s+6):0;P.push([x+(h(i,s+8)-.5)*5*(i&&i<N?1:0),s*(lameL(x)-e)])}return P},H=bord(-1),B_=bord(1),axe=x=>[x,0],R=H.concat(B_.slice().reverse());
  /* deux pans, l'un au jour, l'autre dans l'ombre ; le biseau du fil ; la gouttière */
  poly(c,R,A(.16));poly(c,H.concat([[240,0],[10,0]]),A(.5));c.save();c.beginPath();R.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.clip();
  poly(c,H.concat(H.map(q=>[q[0]-2,q[1]+5.500]).reverse()),A(.74));poly(c,B_.concat(B_.map(q=>[q[0]-2,q[1]-5.500]).reverse()),A(.3));
  for(let i=0;i<15;i++){const x=16+14*i+8*h(i,1),s=h(i,2)<.5?-1:1,w=9+12*h(i,3),y=s*(4.6+2*h(i,4)),k=4+4*h(i,5);poly(c,[[x,y],[x+w*.6,y-s*.6],[x+w,y+s*k*.5],[x+w*.45,y+s*k],[x-3,y+s*k*.7]],A((s<0?.5:.2)+(h(i,7)-.4)*.26,.75))}
  poly(c,[[10,-4.500],[172,-3.200],[186,0],[10,0]],A(.1));poly(c,[[10,0],[186,0],[172,3.200],[10,4.500]],A(.36));brise(c,[[12,4.700],[172,3.400],[190,0]],A(.72,.7),1);poly(c,[[198,-12],[240,0],[186,0]],A(.88));poly(c,[[198,12],[240,0],[186,0]],A(.34));
  for(let i=0;i<9;i++){const x=24+20*i+9*h(i,11),y=(h(i,12)-.5)*20,l=5+9*h(i,13);brise(c,[[x,y],[x+l,y+l*.5]],A(.06,.7),.9);brise(c,[[x+.4,y+1],[x+l+.4,y+l*.5+1]],A(.86,.5),.7)}
  /* le givre pris au talon */givre(c,[[12,-13],[40,-11],[70,-12]],71,6);givre(c,[[14,2],[44,3],[84,2.500]],72,4);givre(c,[[100,-9],[150,-8]],73,5);c.restore();
  for(let i=2;i<N-1;i++)if(h(i,21)>.68)brise(c,[H[i],[lp(H[i][0],H[i+1][0],.7),lp(H[i][1],H[i+1][1],.7)]],A(.9),1.1);
  /* fusée gainée de cuir gelé */poly(c,[[-50,-5.6],[11,-5.6],[11,5.6],[-50,5.6]],T('bois',.08));for(let x=-48;x<8;x+=6){brise(c,[[x,-5],[x+4,5]],T('bois',.36),2);brise(c,[[x,-5],[x+1.6,-1]],T('bois',.7),1.2)}
  /* la garde : une barre forgée, deux quillons tombants qui finissent en pointe, l'écusson au milieu */
  plaque(c,'M-1 -10L3 -26L10 -36L30 -39L20 -30L15 -20L16 0L15 20L20 30L30 39L10 36L3 26L-1 10Z',[-1,-39,31,78],.5,{w:3});plaque(c,'M-3 -11L12 -13L24 0L12 13L-3 11Z',[-3,-13,27,26],.56,{w:3});clous(c,[[6,0]],.44,2.6);clous(c,[[9,-26],[9,26]],.4,1.8);
  c.save();c.translate(-60,0);c.rotate(-Math.PI/2);pommeau(c);c.restore()},{k:kB()});
/* la poser, main en 0, 0, lame vers x ; pan clair du côté de la rosace, quel que soit l'angle */
const poseEpee=(c,A)=>{c.save();if(.83*Math.cos(A)-.55*Math.sin(A)<0)c.scale(1,-1);c.drawImage(Q.epee,-SW.ox,-SW.oy,SW.w,SW.h);c.restore()};
/* lambeau de cape bleue : plis lourds, ourlet déchiré, pris par le givre ; LES : les lés de gauche partis avec l'épaule */
const LES=5;
/* un lé : quatre tons posés d'un creux à l'autre, l'arête au jour, l'ourlet mangé et givré. haut, coude de la courbe et bas de ses deux bords ; i le tirage */
const LE_=[[0,.24,-.09],[.24,.56,.02],[.56,.8,.07],[.8,1,-.03]];
function le(c,a,ma,A,b,mb,Z,lum,i){const m=Math.max(A[1],Z[1])+9,P=(p,q,w)=>[lp(p[0],q[0],w),lp(p[1],q[1],w)],bas=w=>{const p=P(A,Z,w);p[1]=lp(p[1],m,1-Math.abs(2*w-1))-(w>0&&w<1?5*Math.abs(Math.sin(i*5.3+w*11)):0);return p};
  for(const [u,v,d] of LE_){const h=P(a,b,u),k=P(ma,mb,u),q=bas(u),H=P(a,b,v),K=P(ma,mb,v),W=bas(v),e=v<1?.5:.4;c.fillStyle=T('drap',lum+d);c.beginPath();c.moveTo(...h);c.lineTo(H[0]+e,H[1]);c.quadraticCurveTo(K[0]+e,K[1],W[0]+e,W[1]);c.lineTo(...q);c.quadraticCurveTo(k[0],k[1],h[0],h[1]);c.fill()}
  /* le givre a pris l'ourlet, plus haut sur l'arête que dans le creux */{const N=16;for(const [k2,al] of [[1.25,.2],[.62,.34]]){c.fillStyle=T('glace',.6,al);c.beginPath();for(let j=0;j<=N;j++){const q=bas(j/N);j?c.lineTo(...q):c.moveTo(...q)}for(let j=N;j>=0;j--){const w=j/N,q=bas(w),k=P(ma,mb,w),l=k2*(.07+Math.sin(Math.PI*w)*(.08*Math.abs(Math.sin(i*2.7+w*7))+(j%2?.05:0)*(.5+.5*Math.sin(i*3.1+j*1.7))));c.lineTo(lp(q[0],k[0],l),lp(q[1],k[1],l))}c.fill()}}
  const p=(w,t)=>{const h=P(a,b,w),k=P(ma,mb,w),q=bas(w),r=1-t;return[r*r*h[0]+2*r*t*k[0]+t*t*q[0],r*r*h[1]+2*r*t*k[1]+t*t*q[1]]};
  /* l'arête : une touche qui s'effile, puis un pli mort dans l'ombre */c.fillStyle=T('drap',lum+.2,.7);c.beginPath();c.moveTo(...p(.6,.3));c.quadraticCurveTo(...p(.54,.62),...p(.6,.93));c.quadraticCurveTo(...p(.72,.62),...p(.6,.3));c.fill();c.fillStyle=T('drap',lum-.2,.6);c.beginPath();c.moveTo(...p(.2,.42));c.quadraticCurveTo(...p(.12,.7),...p(.2,.98));c.quadraticCurveTo(...p(.34,.7),...p(.2,.42));c.fill();
  }
const TONS_LE=[.5,.4,.46,.33,.28,.22,.26,.2,.27,.34,.26];
const cape=(c,TT,bl)=>{const s=k=>Math.sin(TT*.8+k)*3,n=11,X0_=-126,X1=132,L=[-132,-104,-122,-82,-96,-64,-80,-46,-66,-38,-72,-118];c.save();c.translate(SX,GY);for(let i=bl>1?LES:0;i<n;i++){const W=k=>k/n+(k&&k<n?.032*Math.sin(k*2.6):0),u=W(i),v=W(i+1),a=lp(-72,58,u),b=lp(-72,58,v),A=lp(X0_,X1,u)+s(i*.5),Bq=lp(X0_,X1,v)+s(i*.5+.5);
    le(c,[a,-268],[lp(a,A,.6),-196],[A,L[i]],[b,-268],[lp(b,Bq,.6),-196],[Bq,L[i+1]],TONS_LE[i],i)}c.restore()};
const casque=()=>LB.cacheLayer(HM.w,HM.h,c=>{c.translate(HM.ox,HM.oy);heaume(c)},{k:kB()});
/* ---------- poses : H main sur la fusée, A angle de la lame, c penché du heaume ---------- */
const PO={rest:{H:[-26,-180],A:1.57,c:0},thW:{H:[14,-232],A:2.62,c:-.04},thE:{H:[-96,-222],A:2.57,c:-.08},lowB:{H:[-78,-142],A:2.72,c:-.1},low:{H:[-92,-130],A:2.6,c:-.12},
  over:{H:[-28,-258],A:-.62,c:.07},slam:{H:[-90,-186],A:2.73,c:-.08},perce:{H:[-184,-126],A:2.72,c:-.2},lift:{H:[-26,-238],A:1.57,c:.04},stab:{H:[-20,-172],A:1.57,c:-.07},aim:{H:[-58,-206],A:2.22,c:-.05},salute:{H:[-36,-238],A:-1.57,c:.05},
  pese:{H:[-92,-194],A:2.64,c:-.07},pese2:{H:[-94,-180],A:2.77,c:-.11},cede:{H:[-74,-206],A:2.36,c:.03},retombe:{H:[-86,-150],A:2.62,c:-.07},   /* la grande taille appuie sur le dôme, sa glace éclate, la lame retombe */
  cmd:{H:[-52,-232],A:-1.95,c:-.04},recoil:{H:[-50,-206],A:1.9,c:.14},bowed:{H:[-20,-190],A:1.57,c:.24},wake:{H:[-20,-190],A:1.57,c:-.05},wrench:{H:[-30,-262],A:1.62,c:.02}};
/* estoc vers une vitre : la pointe finit au cœur de la vitre */
function versVitre(p){const b=[590,236],d=Math.hypot(b[0]-p[0],b[1]-p[1]),x=p[0]+(b[0]-p[0])/d*236,y=p[1]+(b[1]-p[1])/d*236,A=Math.atan2(p[1]-y,p[0]-x);return{e:{H:[x-SX,y-GY],A,c:-.08},w:{H:[x-SX+78,y-GY-12],A:A+.06,c:-.03}}}
/* ---------- calques, cuits à la demande ---------- */
const BU=[-124,-354,262,328],BG=[-174,-82,360,100];   /* cadres du buste et du gel, au plus juste : x, y, largeur, hauteur */
const cadree=(b,f)=>{const i=LB.cacheLayer(b[2],b[3],c=>{c.translate(-b[0],-b[1]);f(c)},{k:kB()});i.cadre=b;return i},calque=(c,k)=>c.drawImage(Q[k],...Q[k].cadre);
const REC={ep:()=>epauliere(false),epn:()=>epauliere(false,1),epl:()=>epauliere(true),epln:()=>epauliere(true,1),entier:casque,epee,pres:()=>bras(false),loin:()=>bras(true),buste:()=>cadree(BU,c=>{dosP2(c);bustP2(c);givreP2(c)}),gel:()=>cadree(BG,c=>{gelP2(c);bouts(c)}),
  jambes:()=>{const J={};for(const k in JAMBES){const [f,w,h,ox,oy,x,y]=JAMBES[k],i=LB.cacheLayer(w,h,c=>{c.translate(ox,oy);c.save();c.translate(x,y);f(c);c.restore()},{k:kB()});i.o=[ox,oy,w,h];J[k]=i}return J}};
let C={};const cuits=x=>x.getContext?[x]:Object.values(x);LB.mem.set('sentinelle',{uses:['p2'],free(){for(const k in C)cuits(C[k]).forEach(LB.mem.zero);C={}}});
const Q={},range=o=>{for(const k in o)Object.defineProperty(Q,k,{get(){LB.mem.use('sentinelle');return C[k]||(C[k]=o[k]())}})};range(REC);
/* cuites quand elles servent, hors de la file d'attente. nuit : la toile vide de l'armure fondue dans la nuit (rage 2) ; tas : la neige au pied de la lame plantée, toute petite */range({nuit:()=>LB.cacheLayer(SIL.w,SIL.h,()=>{},{k:.7,jet:true}),tas:()=>cadree([-26,-14,52,26],c=>enneige(c,[[-22,4],[-13,1],[-2,-.5],[10,1],[22,4]],{h:6,lap:8,fin:9,sd:55,coule:0,givre:.5}))});
const jette=k=>{if(C[k]){cuits(C[k]).forEach(LB.mem.zero);delete C[k]}};   /* rend une pièce qu'on ne reverra plus */
/* cuit la pièce suivante, une par image ; L : une liste de PL4, sinon tout ce qu'il faut pour la voir entière */
function prepare(L){for(const k in L||REC)if(!C[k]){void Q[k];return true}return false}
/* ---------- la dresser ---------- */
const membre=(c,im,w,P,a)=>{c.save();c.translate(P[0],P[1]);c.rotate(a);c.drawImage(im,-14,-20,w,40);c.restore()};
/* le poignet : à côté de la fusée, du côté d'où vient l'avant-bras ; il passe d'un côté à l'autre sans sauter */
/* la patte de la chaîne, rivée à la hanche, dans l'acier de l'armure */const patte=()=>cadree([-14,-14,28,28],c=>{plaque(c,'M-10 -9L8 -11L11 6L3 11L-9 9Z',[-10,-11,21,22],.4,{w:3,n:5});clous(c,[[-6,-5],[5,-7],[-5,5],[7,4]],.44,1.6);c.strokeStyle=T('acier',.1);c.lineWidth=4.4;c.beginPath();c.arc(0,2,4,0,TAU);c.stroke();c.strokeStyle=T('acier',.62);c.lineWidth=2;c.beginPath();c.arc(-.5,1.5,4,2,5.4);c.stroke()});range({patte});const platine2=(c,p)=>c.drawImage(Q.patte,p[0]-14,p[1]-14,28,28);
const incline=(E,H,A)=>{/* le dos de la main se tourne vers l'avant-bras, autant que la fusée le permet */const x=Math.sin(A),y=-Math.cos(A),u=E[0]-H[0],v=E[1]-H[1],m=u*x+v*y,s=m<0?-1:1,d=Math.atan2(x*s*v-y*s*u,Math.abs(m));return A+Math.max(-.42,Math.min(.42,d*.55))*cl(Math.abs(m)/16)};
const poignet=(E,H,A0)=>{const A=incline(E,H,A0), x=Math.sin(A),y=-Math.cos(A),q=Math.max(-1,Math.min(1,((E[0]-H[0])*x+(E[1]-H[1])*y)/16))*POI;return[H[0]+x*q,H[1]+y*q]};
/* le poing sur la fusée, puis la manchette par-dessus son poignet, dans l'axe de l'avant-bras */
const poing=(c,L,H,A0,E)=>{const A=E?incline(E,H,A0):A0;c.save();c.translate(H[0],H[1]);c.rotate(A);if(E&&(H[0]-E[0])*Math.sin(A)-(H[1]-E[1])*Math.cos(A)>0)c.scale(1,-1);c.drawImage(L.fist,-MA/2,-MA/2,MA,MA);c.restore();if(!E)return;const W=poignet(E,H,A0);c.save();c.translate(W[0],W[1]);c.rotate(Math.atan2(W[1]-E[1],W[0]-E[0]));c.drawImage(L.man,-32,-24,44,48);c.restore()};
/* coude qui plie vers le bas, main ramenée à portée. Quand le bas change de côté, il passe devant l'épaule au lieu de sauter : le bras se raccourcit vers nous ; k : de 0 (de face) à 1 (de profil) ; V : le côté où va le coude (vers le bas sinon) */
function plie(S,H,a,b,V){const dx=H[0]-S[0],dy=H[1]-S[1],d=Math.hypot(dx,dy)||1,dd=Math.max(Math.abs(a-b)+4,Math.min(a+b-1,d)),M=[S[0]+dx/d*dd,S[1]+dy/d*dd],an=Math.atan2(dy,dx),q=Math.acos(Math.max(-1,Math.min(1,(a*a+dd*dd-b*b)/(2*a*dd)))),e=s=>[S[0]+Math.cos(an+s*q)*a,S[1]+Math.sin(an+s*q)*a],p=e(1),r=e(-1),w=ez(cl((V?(p[0]-r[0])*V[0]+(p[1]-r[1])*V[1]:p[1]-r[1])/(V?50:90)+.5));return{E:[lp(r[0],p[0],w),lp(r[1],p[1],w)],M,k:Math.abs(2*w-1)}}
/* un os de a à b, raccourci s'il vient vers nous ; puis la cubitière en E, tournée vers le dehors du pli */
function os(c,i,l,L,a,b){c.save();c.translate(a[0],a[1]);c.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));c.scale(Math.max(.35,Math.hypot(b[0]-a[0],b[1]-a[1])/l),1);membre(c,i,L,[0,0],0);c.restore()}
function cubitiere(c,i,S,E,M,k){const a1=Math.atan2(S[1]-E[1],S[0]-E[0]),a2=Math.atan2(M[1]-E[1],M[0]-E[0]);let b=(a1+a2)/2;if(Math.abs(a1-a2)>Math.PI)b+=Math.PI;c.save();c.translate(E[0],E[1]);c.rotate(b+Math.PI);c.scale(Math.max(.4,k)*1.16,1.12);c.drawImage(i,-30,-30,60,60);c.restore()}
function brasA(c,L,S,H,V,A){if(A!=null)H=poignet(plie(S,H,UA,FA,V).E,H,A);const {E,M,k}=plie(S,H,UA,FA,V);os(c,L.upper,UA,UA+28,S,E);os(c,L.fore,FA,FA+30,E,M);cubitiere(c,L.cou,S,E,M,k);return E}
/* l'épaulière suit le bras : de combien elle tourne sur l'épaule S pour que son bord regarde le coude E ; r : la bascule du buste */
const suitBras=(E,S,r,far)=>{let a=Math.atan2(E[1]-S[1],E[0]-S[0]);if(a<-1.57)a+=TAU;if(far){const x=a-r-1.57;/* coude levé vers le dehors : toute la coque pivote avec lui */return x<-1.1?Math.max(-1.12,-.35+(x+1.1)*1.9):Math.max(-.35,Math.min(.5,x*.5))}const x=a-r-1.75;return x<-1.1?Math.max(-.85,-.5+(x+1.1)*1.75):Math.max(-.5,Math.min(.72,x*.5))};
/* les glaçons du bord d'une épaulière (s : -1 devant, 1 au fond) quand elle pivote de a : ils pendent toujours droit, cassés court là où le bord se dresse */
const pendent=(c,S,a,s)=>{if(Math.abs(a)>.3)return;const ca=Math.cos(a),sa=Math.sin(a);pend(c,DENTS.map(([X_,Y_,l])=>{const X=PA[2]*(X_+50)+PA[0],x=s>0?-26-X-SHF[0]:X-SHN[0],y=PA[2]*(Y_+252)+PA[1]-SHF[1];return[S[0]+x*ca-y*sa,S[1]+x*sa+y*ca,l*PA[2]*ca]}))};
/* bras levé, la coque se recentre sur lui et ses lames rentrent l'une sous l'autre : on voit le haut du bras en sortir. s : -1 devant, 1 au fond */
const rentre=a=>cl((-a-.25)/.7),coiffe=(c,P,a,s,f)=>{const k=a>0?cl((a-.18)/.27):rentre(a);c.save();c.translate(P[0],P[1]);c.rotate(a);if(a<0)c.translate(-s*11*k,0);c.scale(1,1-.24*k);c.translate(-P[0],-P[1]);f();c.restore()};
const autour=(c,P,a,f)=>{c.save();c.translate(P[0],P[1]);c.rotate(a);c.translate(-P[0],-P[1]);f();c.restore()};
/* ---------- une pièce du harnois qui part et retombe
   [dessin (pivot en 0, 0), départ x, y, vitesse x, y, sol, angle de départ, angle posé, retard] ---------- */
const vide=(c,x,y,rx,a0,a1)=>{c.fillStyle='#020817';c.beginPath();c.ellipse(x,y,rx,7,0,0,TAU);c.fill();c.strokeStyle=T('acier',.9,.7);c.lineWidth=1.4;c.beginPath();c.ellipse(x,y,rx,7,0,a0,a1);c.stroke()};
const haut=L=>c=>membre(c,(L==='pres'?PL4.proche(2):Q[L]).upper,UA+28,[-UA/2,0],0),bas=L=>c=>{membre(c,Q[L].fore,FA+30,[-FA/2,0],0);poing(c,Q[L],[FA/2+POI,0],-Math.PI/2)},paul=(c,k,x)=>c.drawImage(Q[k],(k==='epsol'?PB.x:PB.xl)-x,PB.y+252,PB.w,PB.h);
const ARRACHE=[c=>paul(c,'epsol',-70),-70,-252,250,-250,-15,0,1.2,0];   /* l'épaulière de la seconde blessure : elle vole derrière l'armure, vers la porte */
function piece(c,p,u){const G=1500,d=Math.max(0,u-p[8]),tl=(-p[4]+Math.sqrt(p[4]*p[4]+2*G*Math.max(1,p[5]-p[2])))/G,v=Math.min(d,tl),q=v/tl,r=d-tl,bo=r>0?-14*Math.abs(Math.sin(r*11))*Math.exp(-r*7):0;   /* posée : un petit rebond qui s'amortit */
  c.save();c.translate(SX+p[1]+p[3]*v+(r>0?p[3]*.12*(1-Math.exp(-r*5)):0),GY+p[2]+p[4]*v+.5*G*v*v+bo);c.rotate(lp(p[6],p[7],q*q*(3-2*q)));p[0](c);c.restore()}
const arrachee=(c,u)=>{PL4.ombreSol(c,SX+190,GY+5,110,cl((u-.5)/.3));piece(c,ARRACHE,u);PL4.poseTas(c,2,u)};
/* ---------- silhouette : l'armure fondue dans la nuit ---------- */
const SIL={w:700,h:520,ox:350,oy:500};
function peint(x,st,bl,col){x.save();x.translate(SIL.ox-SX,SIL.oy-GY);armure(x,st,bl,false);x.restore();x.save();x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,SIL.w,SIL.h);x.restore()}
function nocturne(c,st,bl,a){const e=Q.nuit,x=e.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,e.width,e.height);x.setTransform(e.width/SIL.w,0,0,e.width/SIL.w,0,0);peint(x,st,bl,'#050e26');const g=c.globalAlpha;c.globalAlpha=g*a;c.drawImage(e,SX-SIL.ox,GY-SIL.oy,SIL.w,SIL.h);c.globalAlpha=g}
const sol=c=>fillP(c,P2('M560 418L700 420Q820 436 900 474L720 482Q640 452 560 418Z'),'rgba(4,14,40,.42)');
