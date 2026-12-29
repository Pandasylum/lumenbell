/* ---------- la Sentinelle (planche docs/planches/c4-p2-da.html, bouton Après) : une armure de Veilleur vide, soudée au sol par le gel ----------
   SE4 : repère à ses pieds, tournée vers la gauche. Jambes, buste, gel, heaume, épaulières, bras et épée sont cuits une fois ; en direct, seulement leurs places (deux jambes et deux bras sur pivots, l'épée tenue à deux mains).
   Ses blessures sont dans 34-p2-blessures.js, ses gestes dans 34-p2-gestes.js, sa fin dans 35-p2-fin.js. */
const SE4=(()=>{const {T,TAU,cl,lp,lg,poly,B,ligne,brise,neige,glacons}=K4,{enneige,enneigeCristal}=LB.matiere,cristal=(c,x,y,a,l,w,v)=>{K4.cristal(c,x,y,a,l,w,v);enneigeCristal(c,x,y,a,l,w)},{P2,PP,fillP,lerpA}=O2,{SX}=P2G,GY=VY,ez=es,kB=()=>Math.min(LB.dpr,1.6);
const SB={w:375,h:390,ox:180,oy:372};
const HM={w:190,h:190,ox:85,oy:140};
/* la tête : un timbre d'une seule tôle qui descend en bec sous le menton ; la vue en T, ses deux fentes froncées ; le regard, tout au fond */
const HELM=P2('M31 5Q38 -18 34 -41Q27 -67 3 -74Q-21 -78 -36 -60Q-45 -46 -45 -28L-42 -7L-30 9L-19 18L-8 9Q10 3 31 5Z');
const TOP=P2('M-45 -34L-25 -24L-17 -24L16 -40L18 -29L-4 -18L-13 -13L-15 8L-20 12L-25 7L-26 -13L-44 -22Z');
const REGARD=[[[-42,-29],[-28,-22],[-29,-19.4],[-39,-24]],[[-12,-22],[13,-34],[9,-28.4],[-9,-19.4]]];
const SW={w:360,h:80,ox:76,oy:40},SW_L=240,PRISE=26,UA=78,FA=68,SHN=[-70,-252],SHF=[44,-252],COU=[-8,-280],PIED=[[-66,-14],[48,-14]];   /* chevilles, prises dans la glace : avant, arrière */
/* plaque d'acier : la tôle forgée commune (LB.forge), puis ce que le combat et le gel lui ont fait : des rayures courtes, du givre resté dans l'ombre du bas */
const FO=LB.forge(T);
function plaque(c,d,bb,v,o){o=o||{};const p=typeof d==='string'?P2(d):d,m=Math.min(bb[2],bb[3]);v=v==null?.5:v;FO.piece(c,p,bb,v,{r:'acier',w:m*.1,n:5,ar:o.far?.8:1,...o});
  if(o.r||m<24)return p;const r=LB.da.rn(Math.abs(bb[0]*13+bb[1]*5|0)+7),N=Math.min(9,2+bb[2]*bb[3]/1300|0);c.save();c.clip(p);c.lineCap='butt';
  for(let i=0;i<N;i++){const x=bb[0]+bb[2]*(.12+.76*r()),y=bb[1]+bb[3]*(.12+.7*r()),l=4+9*r(),a=-.95+.5*r(),X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;c.lineWidth=1;c.strokeStyle=T('acier',Math.max(0,v-.36),.75);c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();c.lineWidth=.7;c.strokeStyle=T('acier',Math.min(1,v+.34),o.far?.4:.7);c.beginPath();c.moveTo(x+.7,y+.8);c.lineTo(X+.2,Y+1);c.stroke()}
  c.restore();return p}
/* filets et rivets : la dorure commune, d'un laiton passé, éteint par le froid ; les pièces de l'épaule lointaine sont dessinées en miroir, leur jour vient donc de l'autre côté */
const OR_=LB.laiton.de(['#0b0d14','#26262b','#4a4538','#7b6c4c','#a8966c','#d3cba9']),{filet:galon,clous}=OR_,MIR={jour:[.55,-.83]};
/* le jour de la rosace vient de la gauche : le côté droit d'une masse tombe dans la nuit de la salle. De (x0, y0), au jour, à (x1, y1) */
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
  gl:[c=>{plaque(c,'M4 -86Q-8 -62 9 -12L41 -12Q57 -60 44 -86Z',[-7,-86,63,74],.44,{far:1,croute:1,q:15,vide:.5,seed:14});joint(c,[[24,-80],[26,-46],[25,-16]],1.8);plaque(c,'M3 -31Q25 -22 47 -31L51 -12L-1 -12Z',[-1,-31,52,19],.44,{far:1,w:3})},80,110,40,14,-24,90],
  kl:[c=>{plaque(c,'M34 -99Q60 -102 58 -78Q44 -76 34 -83Z',[34,-102,26,26],.46,FAR);plaque(c,'M-3 -90Q22 -113 49 -91Q47 -70 23 -62Q0 -70 -3 -90Z',[-3,-113,52,51],.5,FAR);enneige(c,[[-1,-92],[10,-98.5],[23,-102],[36,-98.8],[47,-92.6]],{h:3,lap:3.4,fin:6,v:-.12,sd:43})},80,70,40,34,-24,90],
  sl:[c=>{plaque(c,'M4 -20L42 -22Q54 -14 60 1L-12 1Q-8 -14 4 -20Z',[-12,-22,72,23],.44,{far:1,w:3});for(const x of [10,26,42])joint(c,[[x,-19],[x-3,-1]],1.6)},80,40,40,14,-25,14],
  cn:[c=>{plaque(c,'M-74 -158L-18 -158Q-11 -122 -21 -94L-65 -94Q-77 -122 -74 -158Z',[-77,-158,66,64],.48,{croute:1,q:16,vide:.45,seed:8});joint(c,[[-73,-130],[-44,-123],[-15,-130]],2);joint(c,[[-71,-112],[-44,-105],[-17,-112]],2)},80,100,40,14,44,158],
  gn:[c=>{plaque(c,'M-67 -88Q-79 -56 -62 -12L-26 -12Q-9 -50 -13 -66Q-14 -82 -22 -90Z',[-78,-90,67,78],.52,{croute:1,q:15,vide:.45,seed:4});poly(c,[[-53,-84],[-48,-84],[-50,-30],[-55,-30]],T('acier',.8,.6));breche(c,[[-36,-74],[-33,-60],[-41,-46],[-35,-27]],3.3,12,[[.72,-.35,11,3],[.62,.3,8,2.4],[.35,.55,7,2.2]]);plaque(c,'M-69 -31Q-44 -22 -18 -32L-15 -12L-73 -12Z',[-70,-31,53,19],.54,{w:3});galon(c,[[-69,-30],[-45,-22],[-18,-31]],2.2,.42)},90,110,55,14,45,90],
  kn:[c=>{plaque(c,'M-66 -99Q-95 -103 -93 -72Q-75 -70 -60 -82Z',[-95,-103,35,33],.56);plaque(c,'M-76 -94Q-46 -118 -13 -96Q-14 -70 -44 -60Q-74 -70 -76 -94Z',[-76,-118,63,58],.56,{croute:1,q:14,vide:.4,seed:3});ligne(c,[[-46,-109],[-48,-88],[-44,-65]],T('acier',.95,.9),1.6);clous(c,[[-45,-89]],.4);modele(c,-80,-110,-16,-66,.7);enneige(c,[[-74,-96],[-60,-104],[-45,-107],[-30,-104],[-15,-97.4]],{h:3.4,lap:4,fin:7,sd:41})},90,70,50,34,45,90],
  sn:[c=>{plaque(c,'M-66 -23L-22 -23Q-12 -12 -10 1L-116 1Q-104 -16 -66 -23Z',[-116,-23,106,24],.56,{w:3.500});for(const x of [-80,-64,-47,-32])joint(c,[[x,-20],[x-7,-1]],1.8)},126,40,84,14,42,14]};
const dosP2=c=>{const C=cristal;
  /* couronne de gel : les cristaux ont percé le dos */
  for(const [x,y,a,l,w,v] of [[-62,-258,-.9,50,7,-.14],[60,-252,.92,74,9,-.1],[48,-266,.52,96,11,-.04],[-50,-268,-.5,58,8,-.08],[72,-240,1.24,44,7,.04],[30,-272,.24,58,8,.04]])C(c,x,y,a,l,w,v);
  /* lanterne morte, pleine de glace, à la hanche */
  brise(c,[[44,-172],[54,-152]],T('fer',.5),2.4);poly(c,[[36,-150],[70,-150],[60,-163],[46,-163]],T('fer',.3));poly(c,[[55,-163],[60,-163],[70,-150],[58,-150]],T('fer',.16));poly(c,[[39,-150],[67,-150],[64,-116],[42,-116]],T('glace',.26));poly(c,[[42,-148],[52,-148],[50,-122],[44,-119]],T('glace',.86));poly(c,[[55,-148],[60,-146],[56,-130]],T('glace',.66));for(const x of [40,53,65]){c.fillStyle=T('fer',.18);c.fillRect(x,-150,2,34)}c.fillStyle=T('fer',.34);c.fillRect(37,-118,32,5);enneige(c,[[38,-151],[47,-162.6],[59,-162.6],[69,-151]],{h:3.4,lap:3,fin:3,pente:[.3,.95],sd:7});glacons(c,38,68,-113,14,5,5);};
/* le tabard : un pan de drap bleu passé, pris debout par le gel, déchiré en langues */
const tabard=c=>{const X=[-36,-22,-7,8,21,32],L=[-92,-66,-84,-58,-88,-80];for(let i=0;i<5;i++)le(c,[X[i]*.86,-166],[X[i],-130],[X[i]-2,L[i]],[X[i+1]*.86,-166],[X[i+1],-130],[X[i+1]-2,L[i+1]],[.42,.3,.4,.26,.2][i],i+3)};
const bustP2=c=>{const F=FAR;
  /* jupe de mailles, tabard, tassettes à trois lames */
  mailles(c,P2('M-70 -166L48 -166L50 -120Q34 -108 22 -118Q8 -104 -8 -116Q-24 -104 -38 -116Q-56 -106 -72 -122Z'),[-74,-168,126,64],.3);tabard(c);
  for(let i=2;i>=0;i--){const y=-168+i*16;plaque(c,`M${6+i} ${y}L${50+i*2} ${y}L${54+i*2} ${y+17}Q${40+i} ${y+25} ${i?27:33} ${y+22}L${i?24:28} ${y+17}L${i?19:23} ${y+22}L${9+i} ${y+18}Z`,[6,y,52,24],.56-.03*i,{...F,w:3});givre(c,[[12,y+4],[34,y+5],[50,y+3]],i*7+41,3)}
  for(let i=2;i>=0;i--){const y=-168+i*17,q=[-40,-58,-34][i];plaque(c,`M${-81-i*2} ${y}L-20 ${y}L${-19-i*2} ${y+19}Q${q+12} ${y+27} ${q+5} ${y+26}L${q} ${y+19}L${q-5} ${y+25}Q${-74} ${y+25} ${-85-i*2} ${y+17}Z`,[-88,y,70,27],.56-.03*i,{w:4,croute:1,q:15,vide:.6,seed:i+21});givre(c,[[-80,y+4],[-52,y+5],[-24,y+4]],i*7+31,4)}
  galon(c,[[-79,-164],[-50,-161.5],[-22,-164]],2.2,.42);
  plaque(c,'M-60 -194L40 -194L50 -160L36 -154L22 -159L6 -149L-10 -157L-28 -148L-44 -156L-58 -152L-72 -161Z',[-72,-194,122,46],.5,{w:5});joint(c,[[-65,-178],[-10,-170],[45,-178]],2.4);givre(c,[[-64,-177],[-36,-172],[-10,-169],[20,-172]],5,5);
  /* cuirasse : poitrail bombé, martelé, cannelures en gerbe, pansière en pointe */
  plaque(c,'M-60 -270Q-88 -240 -80 -211Q-68 -190 -50 -184L32 -184Q48 -196 53 -222Q57 -250 43 -270Q-8 -290 -60 -270Z',[-88,-290,145,106],.57,{w:12,n:6,croute:1,q:22,vide:.45,seed:5});
  for(const [x0,x1] of [[-62,-54],[-49,-43],[14,-16],[33,-5]])joint(c,[[x0,-262],[lp(x0,x1,.4)-3,-238],[x1-1,-216]],2.6);
  /* l'arête du poitrail : deux pans */poly(c,[[-24,-282],[-38,-248],[-36,-216],[-14,-216],[-8,-250],[-8,-284]],T('acier',.2,.42));ligne(c,[[-25,-280],[-38,-248],[-36,-224]],T('acier',.03),2.6);brise(c,[[-27.500,-272],[-34,-258],[-40,-247]],T('acier',.9),1.6);brise(c,[[-40,-240],[-39,-229]],T('acier',.8),1.3);
  plaque(c,'M-76 -211Q-52 -216 -36 -248Q-20 -216 51 -213Q46 -196 32 -184L-50 -184Q-68 -194 -76 -211Z',[-76,-248,127,64],.52,{w:7,n:5,croute:1,q:19,vide:.5,seed:12});galon(c,[[-76,-210],[-52,-216],[-36,-246],[-20,-216],[50,-213]],2.4,.42);clous(c,[[-62,-201],[-26,-205],[16,-202]],.42);givre(c,[[-60,-188],[-40,-186],[-8,-187],[22,-188]],19,6);
  /* un creux dans l'acier, le signe des Veilleurs (LB.signe) en laiton serti dedans */{const x=-6,y=-250,[E,FL]=[LB.signe.P,LB.signe.F].map(L=>L.map(p=>[x+p[0]*1.23,y+p[1]*1.23+.6]));poly(c,E,T('acier',.1));poly(c,[[x-4.4,y+8],E[4],E[3],[x+5,y-3]],T('acier',.28));galon(c,FL,2.2,.44);galon(c,E,2.4,.46,null,{droit:1,ferme:1,sd:3})}
  /* ceinture, gorgerin à trois lames */
  plaque(c,'M-55 -196L36 -196L38 -184L-57 -184Z',[-57,-196,95,12],.3,{r:'bois',n:2,w:2});galon(c,[[-31.5,-196.5],[-16.5,-196.5],[-16.5,-183.5],[-31.5,-183.5]],3.6,.42,null,{droit:1,ferme:1,sd:6});galon(c,[[-24,-195],[-24,-185]],2.2,.44);
  modele(c,-90,-290,74,-150,.8,'M-92 -262L-60 -274L43 -274L58 -240V-40H-92Z');
  plaque(c,'M-50 -268Q-10 -302 36 -276L32 -252L22 -258L10 -246L-6 -258L-20 -244L-34 -254L-46 -246Z',[-50,-302,86,58],.44,{w:5});joint(c,[[-47,-262],[-10,-280],[33,-266]],2);modele(c,-60,-300,60,-250,.7);};
const givreP2=c=>{
  /* l'acier fendu par le gel, givre qui remonte des jambes */
  breche(c,[[-60,-243],[-50,-231],[-54,-220],[-44,-208]],2.8,3,[[.7,-.35,9,2.6],[.55,.4,7,2.2]]);breche(c,[[25,-259],[18,-244],[26,-233],[17,-220]],2.5,8,[[.6,.35,8,2.4]]);
  c.save();c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,-150,0,0,[[0,'rgba(134,207,224,0)'],[1,'rgba(134,207,224,.3)']]);c.fillRect(-SB.ox,-150,SB.w,150);c.fillStyle=lg(c,-60,0,150,0,[[0,'rgba(7,13,30,0)'],[1,'rgba(7,13,30,.34)']]);c.fillRect(-60,-SB.oy,SB.w,SB.h);c.restore();
  pend(c,[[-76,-118,15],[-68,-114,8],[-45,-113,22],[-29,-118,10],[12,-119,9],[21,-114,18],[45,-116,12],[-60,-153,9],[-28,-149,15],[6,-150,11],[36,-155,8]]);};
const gelP2=c=>{const C=LB.matiere.cristal;
  /* le gel la soude au sol : deux grands blocs qui la tiennent aux chevilles, leurs rejets couchés dehors, presque rien entre les pieds */
  for(const [x,a,l,w,v] of [[-18,-.2,22,6,.02],[-7,.16,31,6,.04],[14,-.05,17,5,.06],[-76,.34,30,8,.02],[-116,-.3,40,8,-.02],[-102,-.13,84,13,.04],[-86,.1,47,9,.08],[-124,-.72,46,9,.05],[-138,-1.02,24,6,.1],[-131,-.5,20,5,.12],[-108,.12,24,7,.12],[66,-.3,26,7,.02],[78,-.02,43,9,.02],[93,.16,71,12,.04],[107,.5,34,8,.08],[117,.74,46,8,.04],[132,1.08,24,6,.1],[101,.02,22,7,.12]])C(c,x,3,a,l,w,v);
  enneige(c,[[-152,7],[-128,3],[-96,-4],[-62,-7],[-26,-1],[12,-1],[48,-6],[84,-5],[116,2],[142,7]],{h:13,lap:11,fin:24,sd:45,givre:.5,coule:0});};
/* l'épaule lointaine est dessinée en miroir : son jour vient de l'autre côté, un ton plus bas */const LOIN_=mir=>mir?{cote:1,v:-.1}:{};
/* la neige tassée au pied des deux chaînes */const bouts=c=>{enneige(c,[[-170,6],[-160,2.5],[-149,1],[-138,3],[-130,6]],{h:6,lap:9,fin:8,pente:[.3,.8],sd:49,coule:0,givre:.5});enneige(c,[[144,6],[154,2.5],[165,1],[176,3],[184,6]],{h:6,lap:9,fin:8,pente:[.3,.8],sd:52,coule:0,givre:.5})};
/* où la coque est posée (x, y, échelle), et les dents de sa dernière lame, d'où pendent ses glaçons */
const PA=[-77,-253,.77],DENTS=[[-80,-170,17],[-50,-166,24],[-22,-176,13],[-64,-179,8],[-96,-188,10]];
const PB={x:-168,xl:-39,y:-350,w:175,h:182};
/* mir : celle du fond ; nu : sans les glaçons de ses pointes (bras levé, ils pendent à part) */
const epauliere=(mir,nu)=>LB.cacheLayer(PB.w,PB.h,c=>{c.translate(mir?-PB.xl:-PB.x,-PB.y);if(mir){c.translate(-26,0);c.scale(-1,1)}c.translate(PA[0],PA[1]);c.scale(PA[2],PA[2]);c.translate(50,252);const o=mir?{far:1,sx:1}:{},v=mir?.42:.58,L=LOIN_(mir),porte=P=>{/* l'ombre qu'une lame porte sur la suivante */c.save();c.globalCompositeOperation='source-atop';ligne(c,P,T('acier',0,.45),9);c.restore()};
  /* deux pointes forgées dans le dos de la coque, le gel sorti de leur emmanchure */
  for(const [x,y,h,a] of [[-92,-268,46,-.82],[-66,-288,62,-.3]]){cristal(c,x+8,y+4,a+.34,h*.8,7,-.04);c.save();c.translate(x,y);c.rotate(a);plaque(c,`M-13 16L-6 ${-h*.7}L-3 ${-h}L2 ${-h*.74}L8 ${-h*.86}L13 16Z`,[-13,-h,26,h+16],v+.02,{...o,w:4});c.restore()}
  cristal(c,-104,-252,-1.24,26,6,.04);
  /* deux lames qui glissent l'une sous l'autre, leur bord cassé en dents */
  plaque(c,'M-98 -212Q-52 -190 -8 -208L-10 -184L-22 -174L-33 -182L-50 -164L-66 -179L-80 -169L-97 -186Z',[-98,-212,90,48],v-.08,{...o,w:5});givre(c,[[-94,-196],[-70,-188],[-44,-186],[-16,-194]],mir?61:62,5);
  porte([[-104,-202],[-82,-184],[-50,-178],[-20,-187],[-4,-198]]);plaque(c,'M-106 -232Q-52 -206 -3 -226L-5 -201L-19 -191L-32 -199L-50 -182L-68 -198L-85 -188L-104 -206Z',[-106,-232,103,50],v-.03,{...o,w:5});givre(c,[[-100,-216],[-74,-206],[-46,-203],[-12,-213]],mir?63:64,5);
  /* la coque */porte([[-106,-224],[-78,-214],[-52,-209],[-28,-211],[-4,-218]]);
  plaque(c,'M-106 -228Q-118 -268 -82 -290Q-34 -312 -9 -278Q4 -252 -4 -222Q-52 -202 -106 -228Z',[-118,-312,122,110],v,{...o,w:12,n:6,croute:1,q:21,vide:.45,seed:mir?7:9});for(const P of [[[-96,-236],[-92,-260],[-72,-280]],[[-66,-222],[-62,-256],[-44,-288]],[[-32,-222],[-26,-252],[-22,-280]]])joint(c,P,2.4);
  galon(c,[[-105,-229],[-78,-219],[-52,-215.5],[-28,-217],[-4,-223]],3,mir?.32:.42,null,mir&&MIR);clous(c,[[-88,-229],[-52,-220],[-18,-224]],mir?.3:.4);
  /* la haute garde, le long du cou */plaque(c,'M-46 -294L-40 -309L-31 -303L-20 -312L-8 -292Q-2 -276 -10 -258Q-24 -284 -46 -294Z',[-46,-312,44,54],v+.03,{...o,w:4});
  enneige(c,[[-107,-254],[-102,-268],[-90,-281.5],[-74,-291],[-58,-297.5],[-46,-299.5],[-38,-297]],{h:9,lap:13,fin:8,mur:[0,1],tas:[[-80,6,.35],[-60,5,.4]],sd:mir?31:23,...L});
  modele(c,mir?-14:-122,-300,mir?-128:6,-190,mir?1.1:.85,'M-106 -228Q-118 -268 -82 -290Q-34 -312 -9 -278Q4 -252 -4 -222L-5 -201L-10 -184L-22 -174L-33 -182L-50 -164L-66 -179L-80 -169L-97 -186L-104 -206Z');if(!nu)pend(c,DENTS)},{k:kB()});
/* cubitière : une coque à arête qui coiffe la pointe du coude (x vers le dehors), creusée du côté du pli pour laisser voir les deux moitiés du bras */
function coude(o,v){return LB.cacheLayer(60,60,c=>{c.translate(30,30);const p=P2('M-11 -17Q4 -21.500 15 -13Q22.500 -6 22.500 0Q22.500 6 15 13Q4 21.500 -11 17Q-5 9 -6 0Q-5 -9 -11 -17Z');plaque(c,p,[-12,-23,38,46],v+.02,{...o,w:2.6,n:3});c.save();c.clip(p);
  poly(c,[[-7,0],[24,0],[17,14],[2,22],[-12,18]],T('acier',Math.max(0,v-.3),.42));poly(c,[[-6,-1],[22,-1],[12,-6],[-5,-7]],T('acier',Math.min(1,v+.3),o.far?.35:.6));c.restore();ligne(c,[[-5,0],[9,-.6],[21.500,0]],T('acier',o.far?.66:.98,.9),1.3);
  /* son bord roulé, en acier */ligne(c,[[-10.500,-16.500],[-5,-8.500],[-5.500,0],[-5,8.500],[-10.500,16.500]],T('acier',Math.max(0,v-.34)),3.4);ligne(c,[[-10.500,-16.500],[-5.600,-8.500],[-6.200,0],[-5.600,8.500],[-10.500,16.500]],T('acier',Math.min(1,v+.22)),1.5);clous(c,[[3,-12.500],[3,12.500]],o.far?.4:.62)},{k:kB()})}
/* gantelet fermé sur la poignée : x suit la lame, l'index et le pouce du côté de la garde ; le poignet arrive par y négatif (poing() le tourne du côté du coude).
   Le dos d'une plaque, quatre doigts à deux lames qui passent par-dessus la poignée, le pouce couché contre l'index */
const gantelet=(o,v,far)=>LB.cacheLayer(48,48,c=>{c.translate(24,24);c.scale(1.2,1.2);const A=(w,a)=>T('acier',Math.max(0,Math.min(1,v+w*(far?.7:1))),a),forme=(d,w,cl_)=>{const p=P2(d);c.fillStyle=A(w);c.fill(p);if(cl_){c.save();c.clip(p);c.fillStyle=A(w+.2);c.fill(P2(cl_));c.restore()}c.strokeStyle=T('acier',.12);c.lineWidth=.8;c.lineJoin='round';c.stroke(p)};
  /* petit doigt d'abord : chacun recouvre le suivant */
  for(let i=3;i>=0;i--){const x=[8.4,2.8,-2.8,-8.2][i],l=[9.6,11.4,10.8,8.4][i],r=i>2?2.7:3;
    forme(`M${x-r} 3L${x-r+.5} ${l-1.4}Q${x} ${l+2.4} ${x+r-.5} ${l-1.4}L${x+r} 3Z`,-.2,`M${x-r} 3H${x-.4}V${l}H${x-r}Z`);
    forme(`M${x-r} -5L${x-r-.1} 3.600Q${x} 6.800 ${x+r+.1} 3.600L${x+r} -5Z`,.02,`M${x-r} -5H${x+.3}L${x-.3} 7H${x-r-1}Z`)}
  forme('M9.500 -12Q16.500 -11 16.200 -3Q15.600 2.500 12.600 5.400Q9.800 4.600 10.600 .4Q11.400 -4 9 -8Z',.2,'M9 -12L14 -11Q14 -3 11.500 5L8 3Z');
  forme('M-11.500 -13L9.500 -14.500L12.600 -7Q12.400 -3.600 9.600 -2.400Q8 -4.600 5.700 -2.200Q3 -4.600 0 -2Q-3 -4.400 -5.500 -1.900Q-8.500 -4 -11.400 -2.200L-13 -7Z',.08,'M-13 -15L10 -15L4 -7.500L-13 -5.500Z');
  for(const [x,y] of [[8.2,-4.6],[2.8,-4.2],[-2.8,-4],[-8.4,-4.2]]){c.fillStyle=A(.44);c.beginPath();c.ellipse(x-.4,y,1.7,1.2,0,0,TAU);c.fill()}},{k:kB()});
const bras=far=>{const o=far?{far:1}:{},v=far?.36:.56,mk=(w,h,f)=>LB.cacheLayer(w,h,c=>{c.translate(14,h/2);f(c)},{k:kB()});return{
  upper:mk(UA+28,40,c=>{plaque(c,`M-8 -15Q${UA/2} -18 ${UA+4} -13V13Q${UA/2} 18 -8 15Z`,[-8,-18,UA+12,36],v-.04,{...o,an:0,croute:1,q:14,vide:.5,seed:6});joint(c,[[UA*.3,-16],[UA*.3+3,0],[UA*.3,16]],1.8);/* deux lames glissent l'une sous l'autre avant le coude */plaque(c,`M${UA*.5} -17.500Q${UA*.66} -19 ${UA*.8} -16.500Q${UA*.8+4} 0 ${UA*.8} 16.500Q${UA*.66} 19 ${UA*.5} 17.500Q${UA*.5+4} 0 ${UA*.5} -17.500Z`,[UA*.5,-19,UA*.35,38],v,{...o,an:0,w:2.4});ligne(c,[[UA*.12,-6],[UA*.42,-7]],T('acier',far?.6:.95,.8),1.5)}),
  fore:mk(FA+30,40,c=>{plaque(c,`M-6 -13Q${FA/2} -15 ${FA-6} -11L${FA+8} -17V17L${FA-6} 11Q${FA/2} 15 -6 13Z`,[-6,-17,FA+14,34],v-.02,{...o,an:0,croute:1,q:13,vide:.5,seed:16});ligne(c,[[2,-5],[FA-8,-4]],T('acier',far?.6:.95,.8),1.5);galon(c,[[FA+6,-15.5],[FA+8,0],[FA+6,15.5]],2.4,far?.38:.56);joint(c,[[FA-6,-11],[FA-6,11]],1.6)}),
  fist:gantelet(o,v-(far?0:.07),far),
  cou:coude(o,v)}};
/* heaume : barbute à crête, ouverture en T bordée d'or, vide ; la neige tient sur le dôme, les glaçons pendent des joues */
const heaume=c=>{plaque(c,'M4 -6Q28 -12 44 2L41 17L30 12L18 20L4 13Z',[4,-10,40,30],.36,{far:1});
  /* le cimier : trois lames forgées couchées vers l'arrière, prises par le gel */
  cristal(c,34,-58,.86,46,7,-.02);cristal(c,24,-68,.5,34,6,.06);
  for(const [d,b,v] of [['M8 -64Q42 -62 80 -72Q67 -64 63 -57L67 -53Q50 -44 42 -30L33 -16Q34 -46 8 -64Z',[8,-72,72,58],.42],['M-8 -70Q32 -72 74 -98Q62 -82 58 -73L63 -69Q45 -58 36 -40Q22 -62 -8 -70Z',[-8,-98,82,60],.5],['M-38 -55Q-16 -80 46 -109Q35 -92 32 -83L37 -79Q24 -70 19 -58Q-12 -72 -38 -55Z',[-38,-109,84,56],.6]])plaque(c,d,b,v,{w:4.5});
  c.save();plaque(c,HELM,[-45,-78,83,96],.5,{w:9,n:6});c.clip(HELM);
  /* le front : deux pans de part et d'autre de l'arête ; la joue droite dans la nuit, la gauche au jour */
  poly(c,[[-50,-64],[-24,-80],[-21,-26],[-50,-40]],T('acier',.72,.8));poly(c,[[-24,-80],[40,-76],[40,-44],[16,-40],[-21,-26]],T('acier',.27,.62));poly(c,[[8,-76],[40,-70],[40,10],[24,8],[26,-30]],T('acier',.08,.6));
  poly(c,[[-14,-14],[-4,-19],[19,-30],[27,8],[-8,12],[-16,16]],T('acier',.22,.72));poly(c,[[-48,-24],[-26,-13],[-25,8],[-20,18],[-46,-2]],T('acier',.68,.85));
  poly(c,[[-26.500,-80],[-21.500,-80],[-18.500,-27],[-24,-27]],T('acier',.12));poly(c,[[-28,-80],[-24.500,-80],[-22,-28],[-26,-28]],T('acier',.92));
  /* le souffle : des fentes en biais, bouchées de givre */for(let i=0;i<3;i++){poly(c,[[-7+i*2,-8+i*6.500],[17-i,-17.500+i*6.500],[16-i,-14+i*6.500],[-6+i*2,-4+i*6.500]],'#020612');brise(c,[[-6+i*2,-3.4+i*6.500],[16-i,-13.4+i*6.500]],T('acier',.7,.7),.9)}for(let i=0;i<2;i++)poly(c,[[-41,-10+i*6.500],[-31,-5.500+i*6.500],[-31,-3+i*6.500],[-40,-7+i*6.500]],'#020612');c.restore();
  /* la vue : un vide, et tout au fond deux lueurs froides */fillP(c,TOP,'#01030a');c.save();c.clip(TOP);const g=c.createRadialGradient(-14,-26,1,-14,-26,34);g.addColorStop(0,'rgba(70,150,196,.5)');g.addColorStop(1,'rgba(20,60,110,0)');c.fillStyle=g;c.fillRect(-50,-60,80,60);for(const P of REGARD){poly(c,P,'#5fb2d0');poly(c,P.map((q,i)=>[lp(q[0],(P[0][0]+P[2][0])/2,.3),lp(q[1],(P[0][1]+P[2][1])/2,.42)]),'#d9f4f3')}c.restore();
  /* les sourcils : une seule barre de fer froncée, son filet de laiton passé */plaque(c,'M-50 -47L-25 -35L-18 -35L20 -54L22 -42L-17 -24.500L-25 -24.500L-49 -36Z',[-50,-54,72,30],.56,{w:3});galon(c,[[-49,-36.500],[-25,-25.500],[-17,-25.500],[21,-42.500]],2,.44,null,{droit:1});
  brise(c,[[-13,-13],[-15,8]],T('acier',.6),1.2);clous(c,[[23,-20],[26,-4]],.36);modele(c,-50,-80,50,-20,.8);
  enneige(c,[[-35,-60],[-27,-68],[-17,-76],[-6,-82]],{h:4,lap:6,fin:6,sd:11});enneige(c,[[-14,-79],[4,-89],[22,-98]],{h:3,lap:5,fin:6,sd:13});for(const [x,y,l] of [[-43,-7,15],[-34,4,19],[-27,11,12]])for(const [d,w] of [[0,.5],[1,.9]])poly(c,[[x-(d?0:2.4),y],[x+2.4,y],[x+.2,y+l]],T('glace',w))};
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
  /* le givre a pris l'ourlet, plus haut sur l'arête que dans le creux */{const N=6,g=w=>{const q=bas(w),k=P(ma,mb,w),l=.1+.13*Math.abs(Math.sin(i*2.7+w*9));return[lp(q[0],k[0],l),lp(q[1],k[1],l)]};c.fillStyle=T('glace',.62,.42);c.beginPath();for(let j=0;j<=N;j++){const q=bas(j/N);j?c.lineTo(...q):c.moveTo(...q)}for(let j=N;j>=0;j--)c.lineTo(...g(j/N));c.fill()}
  const p=(w,t)=>{const h=P(a,b,w),k=P(ma,mb,w),q=bas(w),r=1-t;return[r*r*h[0]+2*r*t*k[0]+t*t*q[0],r*r*h[1]+2*r*t*k[1]+t*t*q[1]]};
  /* l'arête : une touche qui s'effile, puis un pli mort dans l'ombre */c.fillStyle=T('drap',lum+.2,.7);c.beginPath();c.moveTo(...p(.6,.3));c.quadraticCurveTo(...p(.54,.62),...p(.6,.93));c.quadraticCurveTo(...p(.72,.62),...p(.6,.3));c.fill();c.fillStyle=T('drap',lum-.2,.6);c.beginPath();c.moveTo(...p(.2,.42));c.quadraticCurveTo(...p(.12,.7),...p(.2,.98));c.quadraticCurveTo(...p(.34,.7),...p(.2,.42));c.fill();
  poly(c,[[A[0]-2.4,A[1]-2],[A[0]+2.6,A[1]-1],[A[0]+.4,A[1]+8+(i%3)*4]],T('glace',.8))}
const TONS_LE=[.5,.4,.46,.33,.28,.22,.26,.2,.27,.34,.26];
const cape=(c,TT,bl)=>{const s=k=>Math.sin(TT*.8+k)*3,n=11,X0_=-126,X1=132,L=[-132,-104,-122,-82,-96,-64,-80,-46,-66,-38,-72,-118];c.save();c.translate(SX,GY);for(let i=bl>1?LES:0;i<n;i++){const W=k=>k/n+(k&&k<n?.032*Math.sin(k*2.6):0),u=W(i),v=W(i+1),a=lp(-72,58,u),b=lp(-72,58,v),A=lp(X0_,X1,u)+s(i*.5),Bq=lp(X0_,X1,v)+s(i*.5+.5);
    le(c,[a,-268],[lp(a,A,.6),-196],[A,L[i]],[b,-268],[lp(b,Bq,.6),-196],[Bq,L[i+1]],TONS_LE[i],i)}c.restore()};
const casque=()=>LB.cacheLayer(HM.w,HM.h,c=>{c.translate(HM.ox,HM.oy);heaume(c)},{k:kB()});
/* ---------- poses : H main sur la fusée, A angle de la lame, c penché du heaume ---------- */
const PO={rest:{H:[-20,-190],A:1.57,c:0},thW:{H:[14,-232],A:2.62,c:-.04},thE:{H:[-96,-222],A:2.57,c:-.08},lowB:{H:[-78,-142],A:2.72,c:-.1},low:{H:[-92,-130],A:2.6,c:-.12},
  over:{H:[-28,-258],A:-.62,c:.07},slam:{H:[-90,-186],A:2.73,c:-.08},perce:{H:[-184,-126],A:2.72,c:-.2},lift:{H:[-26,-238],A:1.57,c:.04},stab:{H:[-20,-172],A:1.57,c:-.07},aim:{H:[-58,-206],A:2.22,c:-.05},salute:{H:[-36,-238],A:-1.57,c:.05},
  pese:{H:[-92,-194],A:2.64,c:-.07},pese2:{H:[-94,-180],A:2.77,c:-.11},cede:{H:[-74,-206],A:2.36,c:.03},retombe:{H:[-86,-150],A:2.62,c:-.07},   /* la grande taille appuie sur le dôme, sa glace éclate, la lame retombe */
  cmd:{H:[-52,-232],A:-1.95,c:-.04},recoil:{H:[-50,-206],A:1.9,c:.14},bowed:{H:[-20,-190],A:1.57,c:.24},wake:{H:[-20,-190],A:1.57,c:-.05},wrench:{H:[-30,-262],A:1.62,c:.02}};
/* estoc vers une vitre : la pointe finit au cœur de la vitre */
function versVitre(p){const b=[590,236],d=Math.hypot(b[0]-p[0],b[1]-p[1]),x=p[0]+(b[0]-p[0])/d*236,y=p[1]+(b[1]-p[1])/d*236,A=Math.atan2(p[1]-y,p[0]-x);return{e:{H:[x-SX,y-GY],A,c:-.08},w:{H:[x-SX+78,y-GY-12],A:A+.06,c:-.03}}}
/* ---------- calques, cuits à la demande ---------- */
const BU=[-114,-354,228,328],BG=[-174,-82,360,100];   /* cadres du buste et du gel, au plus juste : x, y, largeur, hauteur */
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
const membre=(c,im,w,P,a)=>{c.save();c.translate(P[0],P[1]);c.rotate(a);c.drawImage(im,-14,-20,w,40);c.restore()},poing=(c,L,H,A,E)=>{c.save();c.translate(H[0],H[1]);c.rotate(A);if(E&&(H[0]-E[0])*Math.sin(A)-(H[1]-E[1])*Math.cos(A)>0)c.scale(1,-1);c.drawImage(L.fist,-24,-24,48,48);c.restore()};
/* coude qui plie vers le bas, main ramenée à portée. Quand le bas change de côté, il passe devant l'épaule au lieu de sauter : le bras se raccourcit vers nous ; k : de 0 (de face) à 1 (de profil) ; V : le côté où va le coude (vers le bas sinon) */
function plie(S,H,a,b,V){const dx=H[0]-S[0],dy=H[1]-S[1],d=Math.hypot(dx,dy)||1,dd=Math.max(Math.abs(a-b)+4,Math.min(a+b-1,d)),M=[S[0]+dx/d*dd,S[1]+dy/d*dd],an=Math.atan2(dy,dx),q=Math.acos(Math.max(-1,Math.min(1,(a*a+dd*dd-b*b)/(2*a*dd)))),e=s=>[S[0]+Math.cos(an+s*q)*a,S[1]+Math.sin(an+s*q)*a],p=e(1),r=e(-1),w=ez(cl((V?(p[0]-r[0])*V[0]+(p[1]-r[1])*V[1]:p[1]-r[1])/(V?50:90)+.5));return{E:[lp(r[0],p[0],w),lp(r[1],p[1],w)],M,k:Math.abs(2*w-1)}}
/* un os de a à b, raccourci s'il vient vers nous ; puis la cubitière en E, tournée vers le dehors du pli */
function os(c,i,l,L,a,b){c.save();c.translate(a[0],a[1]);c.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));c.scale(Math.max(.35,Math.hypot(b[0]-a[0],b[1]-a[1])/l),1);membre(c,i,L,[0,0],0);c.restore()}
function cubitiere(c,i,S,E,M,k){const a1=Math.atan2(S[1]-E[1],S[0]-E[0]),a2=Math.atan2(M[1]-E[1],M[0]-E[0]);let b=(a1+a2)/2;if(Math.abs(a1-a2)>Math.PI)b+=Math.PI;c.save();c.translate(E[0],E[1]);c.rotate(b+Math.PI);c.scale(Math.max(.4,k)*1.16,1.12);c.drawImage(i,-30,-30,60,60);c.restore()}
function brasA(c,L,S,H,V){const {E,M,k}=plie(S,H,UA,FA,V);os(c,L.upper,UA,UA+28,S,E);os(c,L.fore,FA,FA+30,E,M);cubitiere(c,L.cou,S,E,M,k);return E}
/* l'épaulière suit le bras : de combien elle tourne sur l'épaule S pour que son bord regarde le coude E ; r : la bascule du buste */
const suitBras=(E,S,r,far)=>{let a=Math.atan2(E[1]-S[1],E[0]-S[0]);if(a<-1.57)a+=TAU;if(far){const x=a-r-1.57;/* coude levé vers le dehors : toute la coque pivote avec lui */return x<-1.1?Math.max(-1.7,-.35+(x+1.1)*1.9):Math.max(-.35,Math.min(.5,x*.5))}const x=a-r-1.75;return x<-1.3?Math.max(-1.25,-.5+(x+1.3)*1.5):Math.max(-.5,Math.min(.45,x*(x>0?.35:.5)))};
/* les glaçons du bord d'une épaulière (s : -1 devant, 1 au fond) quand elle pivote de a : ils pendent toujours droit, cassés court là où le bord se dresse */
const pendent=(c,S,a,s)=>{const ca=Math.cos(a),sa=Math.sin(a);pend(c,DENTS.map(([X_,Y_,l])=>{const X=PA[2]*(X_+50)+PA[0],x=s>0?-26-X-SHF[0]:X-SHN[0],y=PA[2]*(Y_+252)+PA[1]-SHF[1];return[S[0]+x*ca-y*sa,S[1]+x*sa+y*ca,l*PA[2]*Math.max(.35,ca)]}))};
const autour=(c,P,a,f)=>{c.save();c.translate(P[0],P[1]);c.rotate(a);c.translate(-P[0],-P[1]);f();c.restore()};
/* ---------- une pièce du harnois qui part et retombe
   [dessin (pivot en 0, 0), départ x, y, vitesse x, y, sol, angle de départ, angle posé, retard] ---------- */
const vide=(c,x,y,rx,a0,a1)=>{c.fillStyle='#020817';c.beginPath();c.ellipse(x,y,rx,7,0,0,TAU);c.fill();c.strokeStyle=T('acier',.9,.7);c.lineWidth=1.4;c.beginPath();c.ellipse(x,y,rx,7,0,a0,a1);c.stroke()};
const haut=L=>c=>membre(c,(L==='pres'?PL4.proche(2):Q[L]).upper,UA+28,[-UA/2,0],0),bas=L=>c=>{membre(c,Q[L].fore,FA+30,[-FA/2,0],0);poing(c,Q[L],[FA/2+4,0],-Math.PI/2)},paul=(c,k,x)=>c.drawImage(Q[k],(k==='epsol'?PB.x:PB.xl)-x,PB.y+252,PB.w,PB.h);
const ARRACHE=[c=>paul(c,'epsol',-70),-70,-252,250,-250,-15,0,1.2,0];   /* l'épaulière de la seconde blessure : elle vole derrière l'armure, vers la porte */
function piece(c,p,u){const G=1500,d=Math.max(0,u-p[8]),tl=(-p[4]+Math.sqrt(p[4]*p[4]+2*G*Math.max(1,p[5]-p[2])))/G,v=Math.min(d,tl),q=v/tl,r=d-tl,bo=r>0?-14*Math.abs(Math.sin(r*11))*Math.exp(-r*7):0;   /* posée : un petit rebond qui s'amortit */
  c.save();c.translate(SX+p[1]+p[3]*v+(r>0?p[3]*.12*(1-Math.exp(-r*5)):0),GY+p[2]+p[4]*v+.5*G*v*v+bo);c.rotate(lp(p[6],p[7],q*q*(3-2*q)));p[0](c);c.restore()}
const arrachee=(c,u)=>{PL4.ombreSol(c,SX+190,GY+5,110,cl((u-.5)/.3));piece(c,ARRACHE,u);PL4.poseTas(c,2,u)};
/* ---------- silhouette : l'armure fondue dans la nuit ---------- */
const SIL={w:700,h:520,ox:350,oy:500};
function peint(x,st,bl,col){x.save();x.translate(SIL.ox-SX,SIL.oy-GY);armure(x,st,bl,false);x.restore();x.save();x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,SIL.w,SIL.h);x.restore()}
function nocturne(c,st,bl,a){const e=Q.nuit,x=e.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,e.width,e.height);x.setTransform(e.width/SIL.w,0,0,e.width/SIL.w,0,0);peint(x,st,bl,'#050e26');const g=c.globalAlpha;c.globalAlpha=g*a;c.drawImage(e,SX-SIL.ox,GY-SIL.oy,SIL.w,SIL.h);c.globalAlpha=g}
const sol=c=>fillP(c,P2('M560 418L700 420Q820 436 900 474L720 482Q640 452 560 418Z'),'rgba(4,14,40,.42)');
