/* ---------- la Sentinelle (planche docs/planches/c4-p2-da.html, bouton Après) : une armure de Veilleur vide, soudée au sol par le gel ----------
   SE4 : repère à ses pieds, tournée vers la gauche. Jambes, buste, gel, heaume, épaulières, bras et épée sont cuits une fois ; en direct, seulement leurs places (deux jambes et deux bras sur pivots, l'épée tenue à deux mains).
   Ses blessures sont dans 34-p2-blessures.js, ses gestes dans 34-p2-gestes.js, sa fin dans 35-p2-fin.js. */
const SE4=(()=>{const {T,TAU,cl,lp,lg,poly,B,ligne,brise,neige,glacons}=K4,{enneige,enneigeCristal}=LB.matiere,cristal=(c,x,y,a,l,w,v)=>{K4.cristal(c,x,y,a,l,w,v);enneigeCristal(c,x,y,a,l,w)},{P2,PP,fillP,lerpA}=O2,{SX}=P2G,GY=VY,ez=es,kB=()=>Math.min(LB.dpr,1.6);
const SB={w:375,h:390,ox:180,oy:372};
const HM={w:150,h:120,ox:70,oy:96};
const HELM=P2('M30 6Q24 -6 29 -24Q32 -54 6 -68Q-18 -76 -30 -60Q-34 -54 -37 -47L-31 -42Q-38 -32 -40 -22Q-38 -6 -30 5Q-20 -1 -10 -2Q8 -4 30 6Z');
const TOP=P2('M-36 -47L-12 -46L-12 -41L-31 -40Q-34 -26 -28 4L-32 5Q-38 -10 -37 -26Q-36 -36 -33 -42Z');
/* son bord de laiton : au ras de l'ouverture, en dehors */
const BORD_T=[[-37.4,-48.5],[-10.5,-47.5],[-10.5,-39.5],[-29.6,-38.6],[-31,-30],[-31,-21],[-29.4,-9],[-26.2,5.4],[-33,6.4],[-37.4,-5],[-39,-16],[-38.6,-27],[-37.4,-35],[-34.6,-41.4]];
const SW={w:360,h:80,ox:76,oy:40},SW_L=240,PRISE=26,UA=78,FA=68,SHN=[-70,-252],SHF=[44,-252],COU=[-8,-280],PIED=[[-66,-14],[48,-14]];   /* chevilles, prises dans la glace : avant, arrière */
/* plaque d'acier : ton d'ombre, couches de plus en plus claires qui glissent vers la rosace (en haut à gauche), arête vive, touches */
function plaque(c,d,bb,v,o){o=o||{};const p=typeof d==='string'?P2(d):d,r=o.r||'acier',s=o.w||Math.min(bb[2],bb[3])*.085,n=o.n||4,sd=(bb[0]*7+bb[1]*3+301)|0,far=o.far?.6:1;v=v==null?.5:v;
  c.fillStyle=T(r,v-.36*far);c.fill(p);c.save();c.clip(p);for(let k=1;k<=n;k++){c.save();c.translate(-k*s,-k*s*.55);c.fillStyle=T(r,v-.36*far+k/n*.5*far);c.fill(p);c.restore()}
  const big=[bb[0]-60,bb[1]-60,bb[2]+120,bb[3]+120],band=(dx,dy,col)=>{const q=new Path2D();q.rect(...big);q.addPath(p,new DOMMatrix().translate(dx,dy));c.fillStyle=col;c.fill(q,'evenodd')};
  band(s*.55,s*.3,T(r,v+.02));                                                                /* bord qui tourne, sous l'arête */
  B(c,null,bb,Math.round(bb[2]*bb[3]/170)+3,T(r,1,.1),sd,o.an==null?-1.25:o.an,15,2);B(c,null,bb,Math.round(bb[2]*bb[3]/200)+3,T(r,0,.2),sd+9,o.an==null?-1.1:o.an,13,2.4);
  band(-1.6,-1,T(r,v-.1,.8));band(1.7,1.1,T(r,Math.min(1,v+.46*far+.04)));c.restore();return p}
/* filets et rivets : la dorure commune (K4.OR) ; les pièces de l'épaule lointaine sont dessinées en miroir, leur jour vient donc de l'autre côté */
const {filet:galon,clous}=K4.OR,MIR={jour:[.55,-.83]};
/* joint : la rainure entre deux lames de l'armure, jamais une blessure */
const joint=(c,P,w)=>{ligne(c,P,T('acier',.02),w||2);ligne(c,P.map(q=>[q[0]+.5,q[1]+(w||2)*.75]),T('acier',.78,.7),.9)};
/* breche : la tôle a cédé. Le vide de l'armure au fond, la tranche du métal d'un côté, les lèvres pliées en facettes de l'autre, la tôle enfoncée autour, et le gel qui en sort.
   P : son tracé ; l : demi-largeur au plus ouvert ; sd : graine ; G : cristaux [où sur le tracé (0 à 1), angle, longueur, largeur] */
function breche(c,P,l,sd,G){const Q=LB.fx.casse(P,l*3,l*1.7,sd),n=Q.length-1,h=(i,k)=>{const x=Math.sin(i*127.1+k*311.7+sd*17.3)*43758.5453;return x-Math.floor(x)},A=[],D=[],OA=[],OD=[];
  Q.forEach((q,i)=>{const a=Q[Math.max(0,i-1)],b=Q[Math.min(n,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=-(b[1]-a[1])/d,y=(b[0]-a[0])/d,m=i&&i<n?Math.pow(Math.sin(Math.PI*Math.pow(i/n,.8)),.7):0,w=l*m,p=w*(.6+.75*h(i,1)),q2=w*(.6+.75*h(i,2)),e=(m?l*.5:0)+w*(.9+1.5*h(i,3)),f=(m?l*.4:0)+w*(.7+1.3*h(i,4));
    A.push([q[0]+x*p,q[1]+y*p]);D.push([q[0]-x*q2,q[1]-y*q2]);OA.push([q[0]+x*(p+e),q[1]+y*(p+e)]);OD.push([q[0]-x*(q2+f),q[1]-y*(q2+f)])});
  const mi=(a,b,k)=>[lp(a[0],b[0],k),lp(a[1],b[1],k)],bord=(I,O,s)=>{for(let i=0;i<n;i++){const dx=I[i+1][0]-I[i][0],dy=I[i+1][1]-I[i][1],d=Math.hypot(dx,dy)||1,j=(dy*.86-dx*-.5)/d*s,v=.46+.34*j;poly(c,[I[i],I[i+1],O[i+1],O[i]],T('acier',cl(v)));poly(c,[I[i],O[i],mi(O[i],O[i+1],.55)],T('acier',cl(v+(h(i,5+s)>.5?.2:-.2))))}};
  c.save();c.globalCompositeOperation='source-atop';
  /* la tôle enfoncée autour : un creux plat, dans l'ombre du côté du jour, éclairé en face */const creux=(I,O,k,v,a)=>poly(c,I.concat(I.map((p,i)=>mi(p,O[i],i%2?k:k*.62)).reverse()),T('acier',v,a));creux(A,OA,2.9,.95,.42);creux(D,OD,2.9,.2,.4);
  bord(A,OA,1);bord(D,OD,-1);poly(c,A.concat(D.slice().reverse()),'#020817');
  /* la tranche : l'épaisseur de la tôle, côté où tombe le jour */poly(c,D.concat(D.map((p,i)=>mi(p,A[i],.2+.22*h(i,6))).reverse()),T('acier',.34));poly(c,D.concat(D.map((p,i)=>mi(p,OD[i],.12+.3*h(i,7))).reverse()),'#e8fbf6');c.restore();
  for(const [u,a,L,w] of G||[]){const q=Q[Math.round(u*n)];LB.matiere.cristal(c,q[0],q[1],a,L,w,.04)}}
/* mailles : rangs d'anneaux */
function mailles(c,p,b,v){c.fillStyle=T('acier',v-.12);c.fill(p);c.save();c.clip(p);for(let y=b[1],j=0;y<b[1]+b[3];y+=4.4,j++){const P=new Path2D();for(let x=b[0]+(j%2)*2.6;x<b[0]+b[2];x+=5.2){P.moveTo(x-2.4,y);P.arc(x,y,2.4,Math.PI,0,true)}c.strokeStyle=T('acier',v+.22-.1*(j/(b[3]/4.4)));c.lineWidth=1.2;c.stroke(P)}c.fillStyle=lg(c,b[0],0,b[0]+b[2],0,[[0,'rgba(7,13,30,0)'],[1,'rgba(7,13,30,.6)']]);c.fillRect(...b);c.restore()}
/* le corps, morceau par morceau : jambes, buste, gel ; les mêmes pièces servent de son entrée à sa fin */
const FAR={far:1};
/* jambe arrière, puis jambe avant : cuissot à lames, genouillère à oreille, grève à arête, soleret articulé. [dessin, puis pour la pièce seule : largeur, hauteur, pivot dans l'image, pivot sur le corps (au signe près)] */
const JAMBES={
  cl:[c=>{plaque(c,'M2 -158L42 -158Q44 -122 37 -94L9 -94Q2 -122 2 -158Z',[2,-158,42,64],.36,FAR)},80,100,40,14,-22,158],
  gl:[c=>{plaque(c,'M9 -86Q3 -50 13 -12L36 -12Q46 -50 38 -86Z',[3,-86,43,74],.36,FAR);joint(c,[[24,-80],[25,-46],[24,-16]],1.6)},80,110,40,14,-24,90],
  kl:[c=>{plaque(c,'M30 -98Q52 -100 50 -80Q38 -78 30 -84Z',[30,-100,22,22],.42,FAR);plaque(c,'M4 -90Q22 -110 43 -91Q41 -72 23 -66Q6 -72 4 -90Z',[4,-110,39,44],.42,FAR);enneige(c,[[6,-92],[14,-97],[23,-100.4],[33,-97.4],[41,-92.4]],{h:3,lap:3.4,fin:6,v:-.12,sd:43})},80,70,40,34,-24,90],
  sl:[c=>{plaque(c,'M10 -16L38 -16L50 1L4 1Z',[4,-16,46,17],.34,FAR)},80,40,40,14,-25,14],
  cn:[c=>{plaque(c,'M-68 -158L-22 -158Q-17 -122 -27 -94L-59 -94Q-70 -122 -68 -158Z',[-70,-158,53,64],.52);joint(c,[[-66,-130],[-44,-124],[-21,-130]],2);joint(c,[[-64,-112],[-44,-106],[-23,-112]],2)},80,100,40,14,44,158],
  gn:[c=>{plaque(c,'M-60 -88Q-68 -48 -58 -12L-30 -12Q-19 -44 -20 -66Q-20 -82 -28 -90Z',[-68,-90,49,78],.54);poly(c,[[-50,-84],[-45,-84],[-47,-16],[-52,-16]],T('acier',.84,.75));breche(c,[[-36,-74],[-33,-60],[-41,-46],[-35,-27]],3.3,12,[[.72,-.35,11,3],[.62,.3,8,2.4],[.35,.55,7,2.2]]);galon(c,[[-59,-22],[-45,-19],[-28,-23]],2.4)},90,110,55,14,45,90],
  kn:[c=>{plaque(c,'M-64 -98Q-90 -102 -88 -74Q-72 -72 -58 -82Z',[-90,-102,32,30],.56);plaque(c,'M-70 -94Q-46 -116 -19 -96Q-20 -72 -44 -64Q-68 -72 -70 -94Z',[-70,-116,51,52],.62);ligne(c,[[-46,-108],[-48,-88],[-44,-68]],T('acier',.95,.9),1.6);clous(c,[[-45,-89]]);enneige(c,[[-68,-96],[-57,-103.4],[-45,-105.6],[-32,-103],[-21,-97.4]],{h:3.4,lap:4,fin:7,sd:41})},90,70,50,34,45,90],
  sn:[c=>{plaque(c,'M-60 -18L-28 -18L-20 1L-98 1Q-94 -12 -60 -18Z',[-98,-18,78,19],.54);for(const x of [-66,-52,-39])joint(c,[[x,-15],[x-5,-1]],1.5)},100,40,66,14,42,14]};
const dosP2=c=>{const C=cristal;
  /* couronne de gel : les cristaux ont percé le dos */
  for(const [x,y,a,l,w,v] of [[-60,-262,-.72,58,8,-.16],[56,-258,.74,64,9,-.1],[-46,-274,-.36,74,9,-.1],[42,-272,.4,82,10,-.02],[-72,-250,-1.08,38,7,-.06],[70,-246,1.12,44,7,.04],[26,-280,.16,52,7,.06],[-32,-280,-.12,46,6,-.02]])C(c,x,y,a,l,w,v);
  /* lanterne morte, pleine de glace, à la hanche */
  brise(c,[[44,-172],[54,-152]],T('fer',.5),2.4);poly(c,[[36,-150],[70,-150],[60,-163],[46,-163]],T('fer',.3));poly(c,[[55,-163],[60,-163],[70,-150],[58,-150]],T('fer',.16));poly(c,[[39,-150],[67,-150],[64,-116],[42,-116]],T('glace',.26));poly(c,[[42,-148],[52,-148],[50,-122],[44,-119]],T('glace',.86));poly(c,[[55,-148],[60,-146],[56,-130]],T('glace',.66));for(const x of [40,53,65]){c.fillStyle=T('fer',.18);c.fillRect(x,-150,2,34)}c.fillStyle=T('fer',.34);c.fillRect(37,-118,32,5);enneige(c,[[38,-151],[47,-162.6],[59,-162.6],[69,-151]],{h:3.4,lap:3,fin:3,pente:[.3,.95],sd:7});glacons(c,38,68,-113,14,5,5);};
const bustP2=c=>{const F=FAR;
  /* jupe de mailles, braconnière, tassettes à trois lames */
  mailles(c,P2('M-70 -166L48 -166L50 -120Q34 -108 22 -118Q8 -104 -8 -116Q-24 -104 -38 -116Q-56 -106 -72 -122Z'),[-74,-168,126,64],.36);
  plaque(c,'M4 -166L50 -166L54 -124Q34 -114 10 -122Z',[4,-166,50,50],.42,F);joint(c,[[6,-150],[52,-151]],1.8);joint(c,[[8,-136],[53,-138]],1.8);galon(c,[[10,-122],[34,-116],[54,-125]],2,.4);
  plaque(c,'M-80 -166L-22 -166L-20 -142L-26 -116Q-50 -106 -76 -122L-84 -146Z',[-84,-166,64,58],.56);joint(c,[[-83,-150],[-52,-146],[-20,-150]],2);joint(c,[[-80,-135],[-52,-130],[-23,-134]],2);galon(c,[[-75,-121],[-50,-109],[-27,-117]],2.6);clous(c,[[-52,-158],[-72,-158],[-32,-158]]);
  plaque(c,'M-60 -194L40 -194L50 -160Q-10 -148 -72 -160Z',[-72,-194,122,44],.5);joint(c,[[-65,-178],[-10,-170],[45,-178]],2.2);galon(c,[[-71,-161],[-10,-150],[49,-161]],2.6);
  /* cuirasse : poitrail bombé, cannelures qui montent en gerbe, pansière en pointe */
  plaque(c,'M-60 -270Q-88 -240 -80 -211Q-68 -190 -50 -184L32 -184Q48 -196 53 -222Q57 -250 43 -270Q-8 -290 -60 -270Z',[-88,-290,145,106],.56,{w:9,n:5});
  for(const [x0,x1] of [[-62,-54],[-52,-46],[-41,-38],[6,-22],[20,-14],[33,-6]]){joint(c,[[x0,-262],[lp(x0,x1,.4)-3,-238],[x1-1,-216]],2)}
  ligne(c,[[-24,-280],[-36,-248],[-34,-224]],T('acier',.02),3);ligne(c,[[-26.5,-280],[-38.5,-248],[-36.5,-224]],T('acier',1),1.7);
  plaque(c,'M-76 -211Q-52 -216 -36 -248Q-20 -216 51 -213Q46 -196 32 -184L-50 -184Q-68 -194 -76 -211Z',[-76,-248,127,64],.5,{w:6});galon(c,[[-77,-211],[-52,-217],[-36,-248],[-20,-217],[51,-214]],3);clous(c,[[-62,-203],[-46,-207],[-26,-207],[-6,-205],[16,-204],[38,-204]]);
  /* emblème passé de l'ordre */
  /* un creux dans l'acier, le signe des Veilleurs (LB.signe) en laiton serti dedans */{const x=-6,y=-250,[E,FL]=[LB.signe.P,LB.signe.F].map(L=>L.map(p=>[x+p[0]*1.23,y+p[1]*1.23+.6]));poly(c,E,T('acier',.14));poly(c,[[x-4.4,y+8],E[4],E[3],[x+5,y-3]],T('acier',.34));galon(c,FL,2.2,.44);galon(c,E,2.4,.48,null,{droit:1,ferme:1,sd:3})}
  /* ceinture, gorgerin à trois lames */
  plaque(c,'M-55 -196L36 -196L38 -184L-57 -184Z',[-57,-196,95,12],.3,{r:'bois',n:2,w:2});galon(c,[[-31.5,-196.5],[-16.5,-196.5],[-16.5,-183.5],[-31.5,-183.5]],4,.46,null,{droit:1,ferme:1,sd:6});galon(c,[[-24,-195],[-24,-185]],2.2,.5);
  plaque(c,'M-46 -270Q-10 -300 30 -278L27 -258Q-10 -276 -43 -254Z',[-46,-300,76,46],.52);joint(c,[[-45,-264],[-10,-284],[29,-269]],2);galon(c,[[-46,-271],[-26,-282],[-8,-287],[14,-284],[30,-278]],2.4);};
const givreP2=c=>{
  /* l'acier fendu par le gel, givre qui remonte des jambes */
  breche(c,[[-60,-243],[-50,-231],[-54,-220],[-44,-208]],2.8,3,[[.7,-.35,9,2.6],[.55,.4,7,2.2]]);breche(c,[[25,-259],[18,-244],[26,-233],[17,-220]],2.5,8,[[.6,.35,8,2.4]]);
  c.save();c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,-150,0,0,[[0,'rgba(134,207,224,0)'],[1,'rgba(134,207,224,.3)']]);c.fillRect(-SB.ox,-150,SB.w,150);c.fillStyle=lg(c,-60,0,150,0,[[0,'rgba(7,13,30,0)'],[1,'rgba(7,13,30,.34)']]);c.fillRect(-60,-SB.oy,SB.w,SB.h);c.restore();
  glacons(c,-78,46,-119,24,71,7);glacons(c,-62,44,-159,12,73,9);};
const gelP2=c=>{const C=LB.matiere.cristal;
  /* le gel la soude au sol : deux grands blocs qui la tiennent aux chevilles, leurs rejets couchés dehors, presque rien entre les pieds */
  for(const [x,a,l,w,v] of [[-18,-.2,22,6,.02],[-7,.16,31,6,.04],[14,-.05,17,5,.06],[-76,.34,30,8,.02],[-116,-.3,40,8,-.02],[-102,-.13,84,13,.04],[-86,.1,47,9,.08],[-124,-.72,46,9,.05],[-138,-1.02,24,6,.1],[-131,-.5,20,5,.12],[-108,.12,24,7,.12],[66,-.3,26,7,.02],[78,-.02,43,9,.02],[93,.16,71,12,.04],[107,.5,34,8,.08],[117,.74,46,8,.04],[132,1.08,24,6,.1],[101,.02,22,7,.12]])C(c,x,3,a,l,w,v);
  enneige(c,[[-152,7],[-128,3],[-96,-4],[-62,-7],[-26,-1],[12,-1],[48,-6],[84,-5],[116,2],[142,7]],{h:13,lap:11,fin:24,sd:45,givre:.5,coule:0});};
/* l'épaule lointaine est dessinée en miroir : son jour vient de l'autre côté, un ton plus bas */const LOIN_=mir=>mir?{cote:1,v:-.1}:{};
/* la neige tassée au pied des deux chaînes */const bouts=c=>{enneige(c,[[-170,6],[-160,2.5],[-149,1],[-138,3],[-130,6]],{h:6,lap:9,fin:8,pente:[.3,.8],sd:49,coule:0,givre:.5});enneige(c,[[144,6],[154,2.5],[165,1],[176,3],[184,6]],{h:6,lap:9,fin:8,pente:[.3,.8],sd:52,coule:0,givre:.5})};
const PB={x:-135,xl:-16,y:-335,w:125,h:152};
/* mir : celle du fond ; nu : sans les glaçons de son bord (bras levé, ils pendent à part) */
const epauliere=(mir,nu)=>LB.cacheLayer(PB.w,PB.h,c=>{c.translate(mir?-PB.xl:-PB.x,-PB.y);if(mir){c.translate(-26,0);c.scale(-1,1)}c.translate(-70,-254);c.scale(.86,.86);c.translate(50,252);const o=mir?{far:1}:{},v=mir?.38:.6;
  plaque(c,'M-84 -218Q-56 -204 -22 -212L-24 -192Q-56 -182 -82 -198Z',[-84,-218,62,36],v-.06,o);galon(c,[[-82,-199],[-56,-185],[-25,-193]],2.2,mir?.36:.46,null,mir&&MIR);plaque(c,'M-88 -234Q-56 -218 -18 -226L-20 -207Q-56 -198 -86 -214Z',[-88,-234,70,36],v-.03,o);
  plaque(c,'M-88 -234Q-96 -272 -60 -288Q-26 -296 -12 -268Q-8 -246 -17 -224Q-54 -214 -88 -234Z',[-96,-296,88,82],v,{...o,w:7,n:5});for(const P of [[[-84,-246],[-72,-268],[-50,-280]],[[-70,-236],[-60,-262],[-42,-280]],[[-48,-230],[-42,-256],[-30,-278]]])joint(c,P,1.8);
  plaque(c,'M-34 -282Q-24 -310 -8 -302Q-4 -282 -16 -264Z',[-34,-310,30,46],v+.04,o);galon(c,[[-33,-282],[-23,-303],[-8,-302]],2.2,mir?.36:.5,null,mir&&MIR);galon(c,[[-88,-235],[-54,-220],[-17,-227]],3.2,mir?.36:.48,null,mir&&MIR);clous(c,[[-76,-233],[-54,-224],[-32,-226]],mir?.4:.62);
  cristal(c,-74,-276,-.7,40,7,-.06);cristal(c,-60,-284,-.34,52,8,.02);cristal(c,-46,-287,.02,34,6,.08);cristal(c,-84,-262,-1.1,26,6,.06);enneige(c,[[-87,-258],[-83,-268.5],[-75,-278.6],[-60,-287.5],[-45,-289.5],[-35,-288.6],[-29,-291]],{h:9,lap:13,fin:8,mur:[0,1],tas:[[-74,6,.35],[-60,6,.4],[-46,5,.35]],sd:mir?31:23,...LOIN_(mir)});enneige(c,[[-30,-290],[-27.5,-295.5],[-22.5,-301],[-15.5,-303.6],[-8,-302]],{h:3,lap:3.6,fin:4,sd:mir?33:25,coule:1,...LOIN_(mir)});if(!nu)glacons(c,-84,-24,-198,20,mir?95:97,6)},{k:kB()});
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
  upper:mk(UA+28,40,c=>{plaque(c,`M-8 -15Q${UA/2} -18 ${UA+4} -13V13Q${UA/2} 18 -8 15Z`,[-8,-18,UA+12,36],v,{...o,an:0});joint(c,[[UA*.3,-16],[UA*.3+3,0],[UA*.3,16]],1.8);/* deux lames glissent l'une sous l'autre avant le coude */plaque(c,`M${UA*.5} -17.500Q${UA*.66} -19 ${UA*.8} -16.500Q${UA*.8+4} 0 ${UA*.8} 16.500Q${UA*.66} 19 ${UA*.5} 17.500Q${UA*.5+4} 0 ${UA*.5} -17.500Z`,[UA*.5,-19,UA*.35,38],v+.05,{...o,an:0,w:2.4});ligne(c,[[UA*.12,-6],[UA*.42,-7]],T('acier',far?.6:.95,.8),1.5)}),
  fore:mk(FA+30,40,c=>{plaque(c,`M-6 -13Q${FA/2} -15 ${FA-6} -11L${FA+8} -17V17L${FA-6} 11Q${FA/2} 15 -6 13Z`,[-6,-17,FA+14,34],v+.02,{...o,an:0});ligne(c,[[2,-5],[FA-8,-4]],T('acier',far?.6:.95,.8),1.5);galon(c,[[FA+6,-15.5],[FA+8,0],[FA+6,15.5]],2.4,far?.38:.56);joint(c,[[FA-6,-11],[FA-6,11]],1.6)}),
  fist:gantelet(o,v,far),
  cou:coude(o,v)}};
/* heaume : barbute à crête, ouverture en T bordée d'or, vide ; la neige tient sur le dôme, les glaçons pendent des joues */
const heaume=c=>{plaque(c,'M6 -8Q28 -10 40 4L37 15Q20 9 4 12Z',[4,-10,36,25],.4,{far:1});joint(c,[[7,2],[38,8]],1.4);
  c.save();c.beginPath();c.rect(-60,-96,122,102);c.clip();plaque(c,HELM,[-40,-78,76,87],.6,{w:7,n:5});c.restore();c.save();c.clip(HELM);
  poly(c,[[-30,-60],[-37,-47],[-31,-42],[-40,-22],[-30,5],[-22,2],[-28,-22],[-22,-44],[-8,-72],[-22,-72]],T('acier',.8,.75));poly(c,[[8,-64],[36,-40],[36,6],[16,2],[22,-26]],T('acier',.12,.5));
  joint(c,[[-8,-46],[14,-44],[29,-34]],2);joint(c,[[-2,-20],[12,-16],[28,-18]],1.8);for(let i=0;i<4;i++){c.fillStyle=T('acier',.02);c.beginPath();c.ellipse(4+i*6,-29+i*.8,1.7,3.4,.1,0,TAU);c.fill()}c.restore();
  /* crête */
  c.save();c.beginPath();c.moveTo(-30,-62);c.quadraticCurveTo(-8,-86,16,-74);c.quadraticCurveTo(34,-60,36,-32);c.lineTo(30,-33);c.quadraticCurveTo(27,-56,12,-66);c.quadraticCurveTo(-6,-74,-26,-57);c.closePath();c.fillStyle=T('acier',.3);c.fill();c.restore();galon(c,[[-29,-60],[-8,-77],[14,-70],[29,-52],[33,-33]],2.4,.56);
  galon(c,BORD_T,3.2,.46,null,{droit:1,ferme:1,sd:8});c.save();c.clip(HELM);fillP(c,TOP,'#01030a');c.save();c.clip(TOP);poly(c,[[-40,-48],[-10,-48],[-10,-44],[-30,-43]],'rgba(28,72,120,.6)');c.restore();c.restore();clous(c,[[2,-51],[20,-12],[14,-3]]);
  enneige(c,[[-29,-62.5],[-19,-72],[-7.5,-78],[4,-78.7],[16,-75],[24,-67],[30,-57]],{h:7,lap:9,fin:9,sd:11});for(const [x,y,l] of [[-37,-14,15],[-32,2,20],[-25,4,13],[-39,-22,10]]){poly(c,[[x-2.6,y],[x+2.6,y],[x,y+l]],T('glace',.5));poly(c,[[x-2.6,y],[x-.2,y],[x,y+l]],T('glace',.95))}};
/* pommeau forgé, vu droit (la fusée part vers le bas) : une poire à sept pans qui s'évase depuis le collier, sa tranche à l'ombre, un éclat de glace taillé pris dans son chaton, le bouton où la soie est rivée */
const POM=[[-4.6,8.6],[-9.6,-2.4],[-7.4,-9],[0,-11.4],[7.4,-9],[9.6,-2.4],[4.6,8.6]],GEL_P=['#173a5e','#33749f','#69b0cf','#a6dae6','#eaf9f7'];
const pommeau=c=>{const O=K4.OR,n=POM.length,pan=(x,y)=>{let b=1e9,k=0;for(let i=0;i<n;i++){const p=POM[i],q=POM[(i+1)%n],dx=q[0]-p[0],dy=q[1]-p[1],d=((x-p[0])*-dy+(y-p[1])*dx)/Math.hypot(dx,dy);if(d<b){b=d;k=i}}return[b,k]},tr=(dx,dy)=>POM.map(p=>[p[0]+dx,p[1]+dy]);
  O.bague(c,0,7.6,5.8,4.6,.42,null,{co:1.1,sd:5});
  /* le bouton de rivure, puis l'épaisseur de la pièce */poly(c,[[-2.8,-10.4],[-2.2,-13.2],[2.2,-13.2],[2.8,-10.4]],T('or',.2));poly(c,[[-2.8,-10.4],[-2.2,-13.2],[.3,-13.2],[0,-10.4]],T('or',.52));poly(c,tr(1.7,1.5),T('or',.05));poly(c,tr(1.1,.9),T('or',.2));
  /* la face : un chanfrein, une gorge, le plat martelé où la glace est prise */LB.joyau.cisele(c,{x:-11,y:-13,l:22,h:23,k:4,T:v=>T('or',v),v:.44,sd:9,bord:(x,y)=>pan(x,y)[0],haut:(x,y)=>{const b=pan(x,y)[0];return b<1.9?b*.9:b<2.5?1.71-(b-1.9)*1.2:1.2},bout:(x,y)=>pan(x,y)[1],pierres:[{x:0,y:-2.6,r:4.3,ry:1.22,tons:GEL_P,n:6,droit:1,a0:Math.PI/6,g:4,ag:0,sd:4}]});
  /* le givre a pris une épaule et coule le long du pan */poly(c,[[-9.8,-3.4],[-8,-9.8],[-2.6,-12],[1.6,-11.9],[-1,-10],[-3.6,-9.6],[-5.6,-7.4],[-7,-6.4],[-7.8,-1.4]],T('neige',.6));poly(c,[[-9.4,-5],[-7.8,-9.9],[-2.4,-12.2],[.6,-12],[-3,-10.8],[-6.4,-8.6],[-8,-5.6]],T('neige',.97))};
/* grande épée : gouttière, tranchant de gel, garde tombante, pommeau en lanterne */
const epee=()=>LB.cacheLayer(SW.w,SW.h,c=>{c.translate(SW.ox,SW.oy);const A=v=>T('acier',v);
  poly(c,[[10,-12],[196,-9],[SW_L,0],[196,9],[10,12]],A(.3));poly(c,[[10,-12],[196,-9],[SW_L,0],[10,0]],A(.78));poly(c,[[10,-4],[176,-3],[186,0],[10,0]],A(.36));poly(c,[[10,0],[186,0],[176,3],[10,4]],A(.58));poly(c,[[196,-9],[SW_L,0],[186,0]],A(.96));poly(c,[[196,9],[SW_L,0],[186,0]],A(.44));B(c,PP([[10,-12],[196,-9],[SW_L,0],[196,9],[10,12]]),[10,-12,230,24],34,A(1).replace(',1)',',.3)'),81,0,26,1.4);
  brise(c,[[12,-11.6],[196,-8.8],[SW_L,0]],A(.9),1.2);
  /* croûte de gel sur le tranchant */
  for(const [x,l,h,v] of [[40,34,7,.9],[86,26,5,.8],[122,40,8,.94],[166,24,5,.86]]){poly(c,[[x,-11],[x+l*.3,-11-h],[x+l*.55,-9.6-h*.5],[x+l,-9.5],[x+l*.5,-6]],T('glace',v));poly(c,[[x+l*.3,-11-h],[x+l*.55,-9.6-h*.5],[x+l*.5,-6]],T('glace',v-.34))}for(const [x,l] of [[58,13],[104,18],[148,11],[182,15]])poly(c,[[x-4,10],[x+4,10],[x+1,10+l]],T('glace',.72));
  poly(c,[[-50,-5.4],[11,-5.4],[11,5.4],[-50,5.4]],T('bois',.12));for(let x=-48;x<8;x+=6){brise(c,[[x,-5],[x+4,5]],T('bois',.5),2);brise(c,[[x,-5],[x+1.6,-1]],T('bois',.86),1.2)}
  plaque(c,'M2 -36Q14 -30 13 -9L13 9Q14 30 2 36L16 37Q25 24 24 9L24 -9Q25 -24 16 -37Z',[2,-37,23,74],.56,{w:3});galon(c,[[17,-34],[22,-20],[22,20],[17,34]],2.2);
  c.save();c.translate(-60,0);c.rotate(-Math.PI/2);pommeau(c);c.restore()},{k:kB()});
/* lambeau de cape bleue : plis lourds, ourlet déchiré, pris par le givre ; LES : les lés de gauche partis avec l'épaule */
const LES=5;
/* un lé : quatre tons posés d'un creux à l'autre, l'arête au jour, l'ourlet mangé et givré. haut, coude de la courbe et bas de ses deux bords ; i le tirage */
const LE_=[[0,.24,-.09],[.24,.56,.02],[.56,.8,.07],[.8,1,-.03]];
function le(c,a,ma,A,b,mb,Z,lum,i){const m=Math.max(A[1],Z[1])+9,P=(p,q,w)=>[lp(p[0],q[0],w),lp(p[1],q[1],w)],bas=w=>{const p=P(A,Z,w);p[1]=lp(p[1],m,1-Math.abs(2*w-1))-(w>0&&w<1?5*Math.abs(Math.sin(i*5.3+w*11)):0);return p};
  for(const [u,v,d] of LE_){const h=P(a,b,u),k=P(ma,mb,u),q=bas(u),H=P(a,b,v),K=P(ma,mb,v),W=bas(v),e=v<1?.5:.4;c.fillStyle=T('cape',lum+d);c.beginPath();c.moveTo(...h);c.lineTo(H[0]+e,H[1]);c.quadraticCurveTo(K[0]+e,K[1],W[0]+e,W[1]);c.lineTo(...q);c.quadraticCurveTo(k[0],k[1],h[0],h[1]);c.fill()}
  /* le givre a pris l'ourlet, plus haut sur l'arête que dans le creux */{const N=6,g=w=>{const q=bas(w),k=P(ma,mb,w),l=.1+.13*Math.abs(Math.sin(i*2.7+w*9));return[lp(q[0],k[0],l),lp(q[1],k[1],l)]};c.fillStyle=T('glace',.62,.42);c.beginPath();for(let j=0;j<=N;j++){const q=bas(j/N);j?c.lineTo(...q):c.moveTo(...q)}for(let j=N;j>=0;j--)c.lineTo(...g(j/N));c.fill()}
  const p=(w,t)=>{const h=P(a,b,w),k=P(ma,mb,w),q=bas(w),r=1-t;return[r*r*h[0]+2*r*t*k[0]+t*t*q[0],r*r*h[1]+2*r*t*k[1]+t*t*q[1]]};
  /* l'arête : une touche qui s'effile, puis un pli mort dans l'ombre */c.fillStyle=T('cape',lum+.2,.7);c.beginPath();c.moveTo(...p(.6,.3));c.quadraticCurveTo(...p(.54,.62),...p(.6,.93));c.quadraticCurveTo(...p(.72,.62),...p(.6,.3));c.fill();c.fillStyle=T('cape',lum-.2,.6);c.beginPath();c.moveTo(...p(.2,.42));c.quadraticCurveTo(...p(.12,.7),...p(.2,.98));c.quadraticCurveTo(...p(.34,.7),...p(.2,.42));c.fill();
  poly(c,[[A[0]-2.4,A[1]-2],[A[0]+2.6,A[1]-1],[A[0]+.4,A[1]+8+(i%3)*4]],T('glace',.8))}
const TONS_LE=[.52,.36,.44,.24,.3,.18,.26,.34,.22,.4,.3];
const cape=(c,TT,bl)=>{const s=k=>Math.sin(TT*.8+k)*3,n=11,X0_=-92,X1=88,L=[-150,-176,-158,-122,-108,-128,-98,-118,-94,-126,-142,-186];c.save();c.translate(SX,GY);for(let i=bl>1?LES:0;i<n;i++){const u=i/n,v=(i+1)/n,a=lp(-64,50,u),b=lp(-64,50,v),A=lp(X0_,X1,u)+s(i*.5),Bq=lp(X0_,X1,v)+s(i*.5+.5);
    le(c,[a,-268],[lp(a,A,.85),-222],[A,L[i]],[b,-268],[lp(b,Bq,.85),-222],[Bq,L[i+1]],TONS_LE[i],i)}c.restore()};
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
function cubitiere(c,i,S,E,M,k){const a1=Math.atan2(S[1]-E[1],S[0]-E[0]),a2=Math.atan2(M[1]-E[1],M[0]-E[0]);let b=(a1+a2)/2;if(Math.abs(a1-a2)>Math.PI)b+=Math.PI;c.save();c.translate(E[0],E[1]);c.rotate(b+Math.PI);c.scale(Math.max(.4,k),1);c.drawImage(i,-30,-30,60,60);c.restore()}
function brasA(c,L,S,H,V){const {E,M,k}=plie(S,H,UA,FA,V);os(c,L.upper,UA,UA+28,S,E);os(c,L.fore,FA,FA+30,E,M);cubitiere(c,L.cou,S,E,M,k);return E}
/* l'épaulière suit le bras : de combien elle tourne sur l'épaule S pour que son bord regarde le coude E ; r : la bascule du buste */
const suitBras=(E,S,r,far)=>{let a=Math.atan2(E[1]-S[1],E[0]-S[0]);if(a<-1.57)a+=TAU;if(far){const x=a-r-1.57;/* coude levé vers le dehors : toute la coque pivote avec lui */return x<-1.1?Math.max(-1.7,-.35+(x+1.1)*1.9):Math.max(-.35,Math.min(.5,x*.5))}const x=a-r-1.75;return x<-1.3?Math.max(-1.25,-.5+(x+1.3)*1.5):Math.max(-.5,Math.min(.45,x*(x>0?.35:.5)))};
/* les glaçons du bord d'une épaulière (s : -1 devant, 1 au fond) quand elle pivote de a : ils pendent toujours droit, cassés court là où le bord se dresse */
const pendent=(c,S,a,s)=>{const ca=Math.cos(a),sa=Math.sin(a);for(let i=0;i<8;i++){const h=Math.abs(Math.sin(i*7.3+1)),X=.86*(-34+8*i)-70,x=s>0?-26-X-SHF[0]:X-SHN[0],y=.86*54-254-SHF[1],p=[S[0]+x*ca-y*sa,S[1]+x*sa+y*ca],l=(5+12*h)*Math.max(.3,ca),w=1.3+l*.07;poly(c,[[p[0]-w,p[1]],[p[0]+w,p[1]],[p[0]+.3,p[1]+l]],T('glace',.5));poly(c,[[p[0],p[1]],[p[0]+w,p[1]],[p[0]+.3,p[1]+l]],T('glace',.86))}};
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
