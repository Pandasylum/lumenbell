/* ---------- la Sentinelle (planche docs/planches/c4-p2-da.html, bouton Après) : une armure de Veilleur vide, soudée au sol par le gel ----------
   SE4 : repère à ses pieds, tournée vers la gauche. Corps, heaume, épaulières, bras et épée sont cuits une fois ; en direct, seulement leurs places (deux bras sur pivots, l'épée tenue à deux mains).
   Blessée pour de bon : après la rage 1 le heaume est fendu et son morceau reste au sol ; après la rage 2 (Difficile) l'épaulière gauche est arrachée et la cuirasse fendue ; au dernier contre, tout tombe, les jambes restent debout. */
const SE4=(()=>{const {T,TAU,cl,lp,rn,lg,poly,B,ligne,brise,neige,glacons,cristal}=K4,{S01,P2,PP,fillP,lerpA}=O2,{SX}=P2G,GY=VY,ez=es,kB=()=>Math.min(LB.dpr,1.6);
const SB={w:375,h:390,ox:180,oy:372};
const HM={w:150,h:120,ox:70,oy:96};
const HELM=P2('M30 6Q24 -6 29 -24Q32 -54 6 -68Q-18 -76 -30 -60Q-34 -54 -37 -47L-31 -42Q-38 -32 -40 -22Q-38 -6 -30 5Q-20 -1 -10 -2Q8 -4 30 6Z');
const TOP=P2('M-36 -47L-12 -46L-12 -41L-31 -40Q-34 -26 -28 4L-32 5Q-38 -10 -37 -26Q-36 -36 -33 -42Z');
/* cassure nette : tout le haut avant du dôme part d'un bloc */
const BRK=[[-40,-40],[-31,-39],[-25,-45],[-17,-43],[-10,-51],[-2,-49],[6,-57],[14,-59],[22,-67],[34,-68]];
const HOLE=[[-50,-84],[-50,-40]].concat(BRK,[[40,-84]]);
const SW={w:360,h:80,ox:76,oy:40},SW_L=240,PRISE=26,UA=66,FA=60,SHN=[-70,-252],SHF=[44,-252],COU=[-8,-280];
/* plaque d'acier : ton d'ombre, couches de plus en plus claires qui glissent vers la rosace (en haut à gauche), arête vive, touches */
function plaque(c,d,bb,v,o){o=o||{};const p=typeof d==='string'?P2(d):d,r=o.r||'acier',s=o.w||Math.min(bb[2],bb[3])*.085,n=o.n||4,sd=(bb[0]*7+bb[1]*3+301)|0,far=o.far?.6:1;v=v==null?.5:v;
  c.fillStyle=T(r,v-.36*far);c.fill(p);c.save();c.clip(p);for(let k=1;k<=n;k++){c.save();c.translate(-k*s,-k*s*.55);c.fillStyle=T(r,v-.36*far+k/n*.5*far);c.fill(p);c.restore()}
  const big=[bb[0]-60,bb[1]-60,bb[2]+120,bb[3]+120],band=(dx,dy,col)=>{const q=new Path2D();q.rect(...big);q.addPath(p,new DOMMatrix().translate(dx,dy));c.fillStyle=col;c.fill(q,'evenodd')};
  band(s*.55,s*.3,T(r,v+.02));                                                                /* bord qui tourne, sous l'arête */
  B(c,null,bb,Math.round(bb[2]*bb[3]/170)+3,T(r,1,.1),sd,o.an==null?-1.25:o.an,15,2);B(c,null,bb,Math.round(bb[2]*bb[3]/200)+3,T(r,0,.2),sd+9,o.an==null?-1.1:o.an,13,2.4);
  band(-1.6,-1,T(r,v-.1,.8));band(1.7,1.1,T(r,Math.min(1,v+.46*far+.04)));c.restore();return p}
const galon=(c,P,w,v)=>{v=v||.5;ligne(c,P,T('or',.08),w+1.6);ligne(c,P,T('or',v),w);ligne(c,P.map(q=>[q[0]-.4,q[1]-w*.26]),T('or',v+.34),w*.34)};
const clous=(c,L,v)=>{for(const [x,y] of L){c.fillStyle=T('acier',.04);c.beginPath();c.arc(x+.6,y+.8,2.4,0,TAU);c.fill();c.fillStyle=T('or',v||.6);c.beginPath();c.arc(x,y,1.9,0,TAU);c.fill();c.fillStyle=T('or',1);c.fillRect(x-1,y-1.2,1,1)}};
const fente=(c,P,w)=>{ligne(c,P,T('acier',.02),w||2);ligne(c,P.map(q=>[q[0]+.5,q[1]+(w||2)*.75]),T('acier',.78,.7),.9)};
/* mailles : rangs d'anneaux */
function mailles(c,p,b,v){c.fillStyle=T('acier',v-.12);c.fill(p);c.save();c.clip(p);for(let y=b[1],j=0;y<b[1]+b[3];y+=4.4,j++){const P=new Path2D();for(let x=b[0]+(j%2)*2.6;x<b[0]+b[2];x+=5.2){P.moveTo(x-2.4,y);P.arc(x,y,2.4,Math.PI,0,true)}c.strokeStyle=T('acier',v+.22-.1*(j/(b[3]/4.4)));c.lineWidth=1.2;c.stroke(P)}c.fillStyle=lg(c,b[0],0,b[0]+b[2],0,[[0,'rgba(7,13,30,0)'],[1,'rgba(7,13,30,.6)']]);c.fillRect(...b);c.restore()}
const corps=()=>LB.cacheLayer(SB.w,SB.h,c=>{c.translate(SB.ox,SB.oy);const F={far:1},C=cristal;
  P1D.chaine(c,[160,2],[42,-156],10,1);
  /* couronne de gel : les cristaux ont percé le dos */
  for(const [x,y,a,l,w,v] of [[-60,-262,-.72,58,8,-.16],[56,-258,.74,64,9,-.1],[-46,-274,-.36,74,9,-.1],[42,-272,.4,82,10,-.02],[-72,-250,-1.08,38,7,-.06],[70,-246,1.12,44,7,.04],[26,-280,.16,52,7,.06],[-32,-280,-.12,46,6,-.02]])C(c,x,y,a,l,w,v);
  /* lanterne morte, pleine de glace, à la hanche */
  brise(c,[[44,-172],[54,-152]],T('fer',.5),2.4);poly(c,[[36,-150],[70,-150],[60,-163],[46,-163]],T('fer',.3));poly(c,[[55,-163],[60,-163],[70,-150],[58,-150]],T('fer',.16));poly(c,[[39,-150],[67,-150],[64,-116],[42,-116]],T('glace',.26));poly(c,[[42,-148],[52,-148],[50,-122],[44,-119]],T('glace',.86));poly(c,[[55,-148],[60,-146],[56,-130]],T('glace',.66));for(const x of [40,53,65]){c.fillStyle=T('fer',.18);c.fillRect(x,-150,2,34)}c.fillStyle=T('fer',.34);c.fillRect(37,-118,32,5);neige(c,38,68,-161,4,3,-1);glacons(c,38,68,-113,14,5,5);
  /* jambe arrière, puis jambe avant : cuissot à lames, genouillère à oreille, grève à arête, soleret articulé */
  plaque(c,'M2 -158L42 -158Q44 -122 37 -94L9 -94Q2 -122 2 -158Z',[2,-158,42,64],.36,F);plaque(c,'M9 -86Q3 -50 13 -12L36 -12Q46 -50 38 -86Z',[3,-86,43,74],.36,F);fente(c,[[24,-80],[25,-46],[24,-16]],1.6);plaque(c,'M30 -98Q52 -100 50 -80Q38 -78 30 -84Z',[30,-100,22,22],.42,F);plaque(c,'M4 -90Q22 -110 43 -91Q41 -72 23 -66Q6 -72 4 -90Z',[4,-110,39,44],.42,F);plaque(c,'M10 -16L38 -16L50 1L4 1Z',[4,-16,46,17],.34,F);
  plaque(c,'M-68 -158L-22 -158Q-17 -122 -27 -94L-59 -94Q-70 -122 -68 -158Z',[-70,-158,53,64],.52);fente(c,[[-66,-130],[-44,-124],[-21,-130]],2);fente(c,[[-64,-112],[-44,-106],[-23,-112]],2);
  plaque(c,'M-60 -88Q-68 -48 -58 -12L-30 -12Q-19 -44 -20 -66Q-20 -82 -28 -90Z',[-68,-90,49,78],.54);poly(c,[[-50,-84],[-45,-84],[-47,-16],[-52,-16]],T('acier',.84,.75));galon(c,[[-59,-22],[-45,-19],[-28,-23]],2.4);
  plaque(c,'M-64 -98Q-90 -102 -88 -74Q-72 -72 -58 -82Z',[-90,-102,32,30],.56);plaque(c,'M-70 -94Q-46 -116 -19 -96Q-20 -72 -44 -64Q-68 -72 -70 -94Z',[-70,-116,51,52],.62);ligne(c,[[-46,-108],[-48,-88],[-44,-68]],T('acier',.95,.9),1.6);clous(c,[[-45,-89]]);
  plaque(c,'M-60 -18L-28 -18L-20 1L-98 1Q-94 -12 -60 -18Z',[-98,-18,78,19],.54);for(const x of [-66,-52,-39])fente(c,[[x,-15],[x-5,-1]],1.5);
  /* jupe de mailles, braconnière, tassettes à trois lames */
  mailles(c,P2('M-70 -166L48 -166L50 -120Q34 -108 22 -118Q8 -104 -8 -116Q-24 -104 -38 -116Q-56 -106 -72 -122Z'),[-74,-168,126,64],.36);
  plaque(c,'M4 -166L50 -166L54 -124Q34 -114 10 -122Z',[4,-166,50,50],.42,F);fente(c,[[6,-150],[52,-151]],1.8);fente(c,[[8,-136],[53,-138]],1.8);galon(c,[[10,-122],[34,-116],[54,-125]],2,.4);
  plaque(c,'M-80 -166L-22 -166L-20 -142L-26 -116Q-50 -106 -76 -122L-84 -146Z',[-84,-166,64,58],.56);fente(c,[[-83,-150],[-52,-146],[-20,-150]],2);fente(c,[[-80,-135],[-52,-130],[-23,-134]],2);galon(c,[[-75,-121],[-50,-109],[-27,-117]],2.6);clous(c,[[-52,-158],[-72,-158],[-32,-158]]);
  plaque(c,'M-60 -194L40 -194L50 -160Q-10 -148 -72 -160Z',[-72,-194,122,44],.5);fente(c,[[-65,-178],[-10,-170],[45,-178]],2.2);galon(c,[[-71,-161],[-10,-150],[49,-161]],2.6);
  /* cuirasse : poitrail bombé, cannelures qui montent en gerbe, pansière en pointe */
  plaque(c,'M-60 -270Q-88 -240 -80 -211Q-68 -190 -50 -184L32 -184Q48 -196 53 -222Q57 -250 43 -270Q-8 -290 -60 -270Z',[-88,-290,145,106],.56,{w:9,n:5});
  for(const [x0,x1] of [[-62,-54],[-52,-46],[-41,-38],[6,-22],[20,-14],[33,-6]]){fente(c,[[x0,-262],[lp(x0,x1,.4)-3,-238],[x1-1,-216]],2)}
  ligne(c,[[-24,-280],[-36,-248],[-34,-224]],T('acier',.02),3);ligne(c,[[-26.5,-280],[-38.5,-248],[-36.5,-224]],T('acier',1),1.7);
  plaque(c,'M-76 -211Q-52 -216 -36 -248Q-20 -216 51 -213Q46 -196 32 -184L-50 -184Q-68 -194 -76 -211Z',[-76,-248,127,64],.5,{w:6});galon(c,[[-77,-211],[-52,-217],[-36,-248],[-20,-217],[51,-214]],3);clous(c,[[-62,-203],[-46,-207],[-26,-207],[-6,-205],[16,-204],[38,-204]]);
  /* emblème passé de l'ordre */
  {const x=-6,y=-250;c.lineJoin='round';for(const [w,v] of [[3.4,.06],[1.9,.66]]){c.strokeStyle=T('or',v);c.lineWidth=w;c.beginPath();c.moveTo(x-6,y+9);c.lineTo(x-7,y-5);c.lineTo(x,y-14);c.lineTo(x+7,y-5);c.lineTo(x+6,y+9);c.closePath();c.moveTo(x,y-4);c.lineTo(x,y+5);c.stroke()}}
  /* ceinture, gorgerin à trois lames */
  plaque(c,'M-55 -196L36 -196L38 -184L-57 -184Z',[-57,-196,95,12],.3,{r:'bois',n:2,w:2});poly(c,[[-34,-199],[-14,-199],[-14,-181],[-34,-181]],T('or',.16));poly(c,[[-32,-197],[-16,-197],[-16,-183],[-32,-183]],T('or',.56));poly(c,[[-28,-193],[-20,-193],[-20,-187],[-28,-187]],T('or',.12));
  plaque(c,'M-46 -270Q-10 -300 30 -278L27 -258Q-10 -276 -43 -254Z',[-46,-300,76,46],.52);fente(c,[[-45,-264],[-10,-284],[29,-269]],2);galon(c,[[-46,-271],[-26,-282],[-8,-287],[14,-284],[30,-278]],2.4);
  /* fentes de gel dans l'acier, givre qui remonte des jambes */
  for(const P of [[[-60,-240],[-50,-228],[-54,-218],[-44,-206]],[[24,-258],[18,-242],[26,-232],[16,-222]],[[-40,-78],[-34,-60],[-42,-44],[-36,-30]]]){LB.fx.brisure(c,P,1,2.4,'#0b1c3a',.4);LB.fx.brisure(c,P,1,1.3,'#c9f0f2',.4)}
  c.save();c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,-150,0,0,[[0,'rgba(134,207,224,0)'],[1,'rgba(134,207,224,.3)']]);c.fillRect(-SB.ox,-150,SB.w,150);c.fillStyle=lg(c,-60,0,150,0,[[0,'rgba(7,13,30,0)'],[1,'rgba(7,13,30,.34)']]);c.fillRect(-60,-SB.oy,SB.w,SB.h);c.restore();
  glacons(c,-78,46,-119,24,71,7);glacons(c,-62,44,-159,12,73,9);glacons(c,-88,-60,-74,16,75,5);
  /* le gel la soude au sol : cristaux montés sur les pieds, congère */
  for(const [x,a,l,w,v] of [[-112,-.6,34,8,-.1],[-92,-.35,52,9,-.04],[-72,-.12,66,9,.02],[64,.2,60,10,-.1],[84,.42,48,9,-.04],[108,.66,34,8,.02],[-18,-.08,44,8,-.12],[2,.1,54,8,-.06],[-124,-.9,22,6,.06],[124,.95,24,6,.08],[-56,.16,40,7,.08],[46,-.1,40,7,.06]])C(c,x,2,a,l,w,v);
  neige(c,-150,140,5,20,81,-1);neige(c,-112,-34,0,12,83,-1);neige(c,26,104,1,11,85,-1);P1D.chaine(c,[-150,2],[-62,-170],14,1);neige(c,-166,-134,5,10,87,-1);neige(c,146,182,5,10,89,-1)},{k:kB()});
/* une épaulière dans son petit calque : (x, y) coin haut gauche, repère des pieds ; mir : la lointaine */
const PB={x:-135,xl:-16,y:-335,w:125,h:152};
const epauliere=mir=>LB.cacheLayer(PB.w,PB.h,c=>{c.translate(mir?-PB.xl:-PB.x,-PB.y);if(mir){c.translate(-26,0);c.scale(-1,1)}c.translate(-70,-254);c.scale(.86,.86);c.translate(50,252);const o=mir?{far:1}:{},v=mir?.38:.6;
  plaque(c,'M-84 -218Q-56 -204 -22 -212L-24 -192Q-56 -182 -82 -198Z',[-84,-218,62,36],v-.06,o);galon(c,[[-82,-199],[-56,-185],[-25,-193]],2,mir?.36:.5);plaque(c,'M-88 -234Q-56 -218 -18 -226L-20 -207Q-56 -198 -86 -214Z',[-88,-234,70,36],v-.03,o);
  plaque(c,'M-88 -234Q-96 -272 -60 -288Q-26 -296 -12 -268Q-8 -246 -17 -224Q-54 -214 -88 -234Z',[-96,-296,88,82],v,{...o,w:7,n:5});for(const P of [[[-84,-246],[-72,-268],[-50,-280]],[[-70,-236],[-60,-262],[-42,-280]],[[-48,-230],[-42,-256],[-30,-278]]])fente(c,P,1.8);
  plaque(c,'M-34 -282Q-24 -310 -8 -302Q-4 -282 -16 -264Z',[-34,-310,30,46],v+.04,o);galon(c,[[-33,-282],[-23,-303],[-8,-302]],2,mir?.36:.56);galon(c,[[-88,-235],[-54,-220],[-17,-227]],3,mir?.38:.54);clous(c,[[-76,-233],[-54,-224],[-32,-226]],mir?.4:.62);
  cristal(c,-74,-276,-.7,40,7,-.06);cristal(c,-60,-284,-.34,52,8,.02);cristal(c,-46,-287,.02,34,6,.08);cristal(c,-84,-262,-1.1,26,6,.06);neige(c,-90,-26,-274,12,mir?91:93,-1);glacons(c,-84,-24,-198,20,mir?95:97,6)},{k:kB()});
function coude(o,v){return LB.cacheLayer(60,60,c=>{c.translate(30,30);plaque(c,'M-10 -13Q8 -24 27 -6Q30 0 27 6Q8 24 -10 13Z',[-10,-24,40,48],v-.04,o);const p=new Path2D();p.ellipse(0,0,14,13,0,0,TAU);plaque(c,p,[-14,-13,28,26],v+.06,o);galon(c,[[22,-9],[28,0],[22,9]],1.8,o.far?.38:.54);clous(c,[[0,0]],o.far?.4:.66)},{k:kB()})}
const bras=far=>{const o=far?{far:1}:{},v=far?.36:.56,mk=(w,h,f)=>LB.cacheLayer(w,h,c=>{c.translate(14,h/2);f(c)},{k:kB()});return{
  upper:mk(UA+28,40,c=>{plaque(c,`M-8 -15Q${UA/2} -18 ${UA+4} -13V13Q${UA/2} 18 -8 15Z`,[-8,-18,UA+12,36],v,{...o,an:0});for(const x of [.28,.52,.76])fente(c,[[UA*x,-16],[UA*x+3,0],[UA*x,16]],1.8)}),
  fore:mk(FA+30,40,c=>{plaque(c,`M-6 -13Q${FA/2} -15 ${FA-6} -11L${FA+8} -17V17L${FA-6} 11Q${FA/2} 15 -6 13Z`,[-6,-17,FA+14,34],v+.02,{...o,an:0});ligne(c,[[2,-5],[FA-8,-4]],T('acier',far?.6:.95,.8),1.5);galon(c,[[FA+6,-15.5],[FA+8,0],[FA+6,15.5]],2.4,far?.38:.56);fente(c,[[FA-6,-11],[FA-6,11]],1.6)}),
  fist:mk(44,40,c=>{plaque(c,'M-14 -14L8 -16L17 -9L17 9L-10 15L-17 2Z',[-17,-16,34,31],v+.04,o);for(const [x,h] of [[-6,12],[1,13],[8,12]]){fente(c,[[x,-h],[x+1.5,h-3]],1.6)}plaque(c,'M-13 -17L5 -20L9 -12L-10 -9Z',[-13,-20,22,11],v+.14,{...o,n:2,w:2})}),
  cou:coude(o,v)}};
/* heaume : barbute à crête, ouverture en T bordée d'or, vide ; la neige tient sur le dôme, les glaçons pendent des joues */
const heaume=(c,broken)=>{plaque(c,'M6 -8Q28 -10 40 4L37 15Q20 9 4 12Z',[4,-10,36,25],.4,{far:1});fente(c,[[7,2],[38,8]],1.4);
  c.save();c.beginPath();c.rect(-60,-96,122,102);c.clip();plaque(c,HELM,[-40,-78,76,87],.6,{w:7,n:5});c.restore();c.save();c.clip(HELM);
  poly(c,[[-30,-60],[-37,-47],[-31,-42],[-40,-22],[-30,5],[-22,2],[-28,-22],[-22,-44],[-8,-72],[-22,-72]],T('acier',.8,.75));poly(c,[[8,-64],[36,-40],[36,6],[16,2],[22,-26]],T('acier',.12,.5));
  fente(c,[[-8,-46],[14,-44],[29,-34]],2);fente(c,[[-2,-20],[12,-16],[28,-18]],1.8);for(let i=0;i<4;i++){c.fillStyle=T('acier',.02);c.beginPath();c.ellipse(4+i*6,-29+i*.8,1.7,3.4,.1,0,TAU);c.fill()}c.restore();
  /* crête */
  c.save();c.beginPath();c.moveTo(-30,-62);c.quadraticCurveTo(-8,-86,16,-74);c.quadraticCurveTo(34,-60,36,-32);c.lineTo(30,-33);c.quadraticCurveTo(27,-56,12,-66);c.quadraticCurveTo(-6,-74,-26,-57);c.closePath();c.fillStyle=T('acier',.3);c.fill();c.restore();galon(c,[[-29,-60],[-8,-77],[14,-70],[29,-52],[33,-33]],2.4,.56);
  c.save();c.lineJoin='round';for(const [w,v] of [[7.4,.06],[4.8,.44],[1.6,.86]]){c.lineWidth=w;c.strokeStyle=T('or',v);c.stroke(TOP)}c.restore();c.save();c.clip(HELM);fillP(c,TOP,'#01030a');c.save();c.clip(TOP);poly(c,[[-40,-48],[-10,-48],[-10,-44],[-30,-43]],'rgba(28,72,120,.6)');c.restore();c.restore();clous(c,[[2,-51],[20,-12],[14,-3]]);
  neige(c,-26,27,-66,9,101,-1);for(const [x,y,l] of [[-37,-14,15],[-32,2,20],[-25,4,13],[-39,-22,10]]){poly(c,[[x-2.6,y],[x+2.6,y],[x,y+l]],T('glace',.5));poly(c,[[x-2.6,y],[x-.2,y],[x,y+l]],T('glace',.95))}
  if(broken){const hp=PP(HOLE);c.save();c.globalCompositeOperation='destination-out';fillP(c,hp,'#000');c.restore();c.save();c.clip(HELM);c.clip(hp);const far=BRK.map(([x,y])=>[x+4,y-8]).reverse();fillP(c,PP(BRK.concat(far)),T('acier',.1));brise(c,far,T('acier',.7),1.5);c.restore();c.save();c.clip(HELM);brise(c,BRK,T('acier',.02),5);c.translate(0,2);brise(c,BRK,'#e8fbf6',1.8);c.restore()}};
/* grande épée : gouttière, tranchant de gel, garde tombante, pommeau en lanterne */
const epee=()=>LB.cacheLayer(SW.w,SW.h,c=>{c.translate(SW.ox,SW.oy);const A=v=>T('acier',v);
  poly(c,[[10,-12],[196,-9],[SW_L,0],[196,9],[10,12]],A(.3));poly(c,[[10,-12],[196,-9],[SW_L,0],[10,0]],A(.78));poly(c,[[10,-4],[176,-3],[186,0],[10,0]],A(.36));poly(c,[[10,0],[186,0],[176,3],[10,4]],A(.58));poly(c,[[196,-9],[SW_L,0],[186,0]],A(.96));poly(c,[[196,9],[SW_L,0],[186,0]],A(.44));B(c,PP([[10,-12],[196,-9],[SW_L,0],[196,9],[10,12]]),[10,-12,230,24],34,A(1).replace(',1)',',.3)'),81,0,26,1.4);
  brise(c,[[12,-11.6],[196,-8.8],[SW_L,0]],'#fbfff6',1.5);
  /* croûte de gel sur le tranchant */
  for(const [x,l,h,v] of [[40,34,7,.9],[86,26,5,.8],[122,40,8,.94],[166,24,5,.86]]){poly(c,[[x,-11],[x+l*.3,-11-h],[x+l*.55,-9.6-h*.5],[x+l,-9.5],[x+l*.5,-6]],T('glace',v));poly(c,[[x+l*.3,-11-h],[x+l*.55,-9.6-h*.5],[x+l*.5,-6]],T('glace',v-.34))}for(const [x,l] of [[58,13],[104,18],[148,11],[182,15]])poly(c,[[x-4,10],[x+4,10],[x+1,10+l]],T('glace',.72));
  poly(c,[[-50,-5.4],[6,-5.4],[6,5.4],[-50,5.4]],T('bois',.12));for(let x=-48;x<4;x+=6){brise(c,[[x,-5],[x+4,5]],T('bois',.5),2);brise(c,[[x,-5],[x+1.6,-1]],T('bois',.86),1.2)}
  plaque(c,'M2 -36Q14 -30 13 -9L13 9Q14 30 2 36L16 37Q25 24 24 9L24 -9Q25 -24 16 -37Z',[2,-37,23,74],.56,{w:3});galon(c,[[17,-34],[22,-20],[22,20],[17,34]],2.2);
  plaque(c,'M-70 0L-60 -11L-48 -5V5L-60 11Z',[-70,-11,22,22],.6,{w:2.4,r:'or'});poly(c,[[-63,-4],[-55,-4],[-55,4],[-63,4]],T('glace',.7))},{k:kB()});
/* lambeau de cape bleue : plis lourds, ourlet déchiré, pris par le givre */
const cape=(c,TT)=>{const s=k=>Math.sin(TT*.8+k)*3,n=11,X0_=-92,X1=88,L=[-150,-176,-158,-122,-108,-128,-98,-118,-94,-126,-142,-186];c.save();c.translate(SX,GY);for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,a=lp(-64,50,u),b=lp(-64,50,v),A=lp(X0_,X1,u)+s(i*.5),Bq=lp(X0_,X1,v)+s(i*.5+.5),ya=L[i],yb=L[i+1],lum=[.62,.34,.5,.2,.32,.14,.26,.4,.2,.5,.3][i];c.fillStyle=T('cape',lum);c.beginPath();c.moveTo(a,-268);c.lineTo(b,-268);c.quadraticCurveTo(lp(b,Bq,.85),-222,Bq,yb);c.lineTo((A+Bq)/2,Math.max(ya,yb)+9);c.lineTo(A,ya);c.quadraticCurveTo(lp(a,A,.85),-222,a,-268);c.fill();c.strokeStyle=T('cape',lum+.3,.8);c.lineWidth=1.3;c.beginPath();c.moveTo(lp(a,A,.4),-250);c.quadraticCurveTo(lp(a,A,.9),-218,A,ya);c.stroke();
    poly(c,[[A-2.4,ya-2],[A+2.6,ya-1],[A+.4,ya+8+(i%3)*4]],T('glace',.8))}c.restore()};
const casque=f=>LB.cacheLayer(HM.w,HM.h,c=>{c.translate(HM.ox,HM.oy);heaume(c,f)},{k:kB()});
const morceau=()=>LB.cacheLayer(70,50,c=>{c.translate(39,85);const hp=PP(HOLE);c.save();c.clip(hp);plaque(c,HELM,[-40,-78,76,87],.6,{w:7,n:5});galon(c,[[-29,-60],[-8,-77],[14,-70],[29,-52]],2.4,.56);neige(c,-26,27,-66,9,101,-1);c.restore();c.save();c.clip(HELM);brise(c,BRK,'#e8fbf6',1.8);c.restore()},{k:kB()});
/* ---------- poses : H main sur la fusée, A angle de la lame, c penché du heaume ---------- */
const PO={rest:{H:[-20,-190],A:1.57,c:0},thW:{H:[14,-232],A:2.62,c:-.04},thE:{H:[-96,-222],A:2.57,c:-.08},lowB:{H:[-78,-142],A:2.72,c:-.1},low:{H:[-92,-130],A:2.6,c:-.12},
  over:{H:[-28,-258],A:-.62,c:.07},slam:{H:[-90,-186],A:2.73,c:-.08},lift:{H:[-26,-238],A:1.57,c:.04},stab:{H:[-20,-172],A:1.57,c:-.07},aim:{H:[-58,-206],A:2.22,c:-.05},salute:{H:[-36,-238],A:-1.57,c:.05},
  cmd:{H:[-52,-232],A:-1.95,c:-.04},recoil:{H:[-50,-206],A:1.9,c:.14},bowed:{H:[-20,-190],A:1.57,c:.24},wake:{H:[-20,-190],A:1.57,c:-.05},wrench:{H:[-30,-262],A:1.62,c:.02}};
/* estoc vers une vitre : la pointe finit au cœur de la vitre */
function versVitre(p){const b=[566,196],d=Math.hypot(b[0]-p[0],b[1]-p[1]),x=p[0]+(b[0]-p[0])/d*236,y=p[1]+(b[1]-p[1])/d*236,A=Math.atan2(p[1]-y,p[0]-x);return{e:{H:[x-SX,y-GY],A,c:-.08},w:{H:[x-SX+78,y-GY-12],A:A+.06,c:-.03}}}
/* pose à l'instant t d'une suite de clés [instant, pose, courbe (1 douce, 2 sèche), sens] ; vit : l'armure respire, le heaume cherche */
function pose(L,t,T0,vit){let i=1;while(i<L.length-1&&L[i][0]<t)i++;const k0=L[i-1],k1=L[i]||k0,P=p=>typeof p==='string'?PO[p]:p,a=P(k0[1]),b=P(k1[1]);let u=cl((t-k0[0])/Math.max(1e-6,k1[0]-k0[0]));u=k1[2]===2?u*u:ez(u);
  return{H:[lp(a.H[0],b.H[0],u)+Math.sin(T0*.9)*1.4*vit,lp(a.H[1],b.H[1],u)+Math.sin(T0*1.3)*2*vit],A:lerpA(a.A,b.A,u,k1[3])+Math.sin(T0*.8)*.008*vit,c:lp(a.c,b.c,u)+Math.sin(T0*.6)*.018*vit}}
/* les clés d'une scène : chaque coup arme puis frappe pile à son impact (b.t) ; de : la pose d'où l'on part */
function cles(sc,de){const L=[[sc.d0||0,de||'rest']],add=(t,p,cv,dir)=>{if(t>L[L.length-1][0])L.push([t,p,cv,dir])},tient=t=>{const p=L[L.length-1];if(t>p[0])L.push([t,p[1]])},E=P2T.entree,A=E.arrache;
  if(sc.k==='entree'){L[0]=[0,'bowed'];add(E.marche+.3,'bowed');add(E.marche+1.3,'wake',1);add(A-.5,'wake');add(A-.12,'stab',1);add(A+.12,'wrench',2);add(A+.8,'wrench');add(A+1.6,'aim',1);add(A+2.9,'aim');add(A+4,'rest',1);return L}
  if(sc.k==='rage1')add((sc.d0||0)+1.2,'salute',1);else if(sc.b[0]&&sc.b[0].t-P2S[sc.b[0].k].arme>.8)add(.8,'rest',1);
  for(const b of sc.b){const t=b.t,k=b.k,ar=t-P2S[k].arme;if(!P2S[k].arme||k==='retour')continue;
    if(k==='estoc'){tient(ar);add(t-.22,'thW',1);add(t,'thE',2);add(t+.25,'thE')}
    else if(k==='ras'){tient(ar);add(t-.2,'lowB',1);add(t,'low',2);add(t+.3,'low')}
    else if(k==='leurre'){const p=b.v!=null?versVitre(P2D.PANES[b.v].c):{w:PO.lowB,e:PO.low};tient(ar);add(t-.22,p.w,1);add(t,p.e,2);add(t+.3,p.e)}
    else if(k==='taille'){tient(ar);add(t-.32,'over',1);add(t-.16,'over');add(t,'slam',2,-1);add(t+.35,'slam')}
    else if(k==='onde'){const s=t-P2T.onde;tient(s-.55);add(s-.18,'lift',1);add(s,'stab',2);add(t+.25,'stab')}
    else if(k==='ombre'){tient(ar);add(t-.55,'aim',1);add(t+.15,'aim')}
    else if(k==='renvoi'){tient(ar);add(t-.1,'aim',1);add(t+.2,'aim')}
    else{tient(ar);add(t,'cmd',2);add(t+.3,'salute',1)}}
  if(sc.th!=null){tient(sc.th);add(sc.th+.07,'recoil',2);add(sc.th+.9,'recoil');add(sc.th+1.7,'rest',1)}else{tient(L[L.length-1][0]+.2);add(L[L.length-1][0]+.8,'rest',1)}
  return L}
/* ---------- calques, cuits à la demande ---------- */
const REC={corps,ep:()=>epauliere(false),epl:()=>epauliere(true),entier:()=>casque(false),fendu:()=>casque(true),bout:morceau,epee,pres:()=>bras(false),loin:()=>bras(true),ombre:()=>ombre('#061430',.6),givre:()=>ombre('#86cfe0',.6),nuit:()=>LB.cacheLayer(SIL.w,SIL.h,()=>{},{k:.7,jet:true})};
let C={};const cuits=x=>x.getContext?[x]:Object.values(x);LB.mem.set('sentinelle',{uses:['p2'],free(){for(const k in C)cuits(C[k]).forEach(LB.mem.zero);C={}}});
const Q={};for(const k in REC)Object.defineProperty(Q,k,{get(){LB.mem.use('sentinelle');return C[k]||(C[k]=REC[k]())}});
function prepare(){for(const k in REC)if(!C[k]){void Q[k];return true}return false}
/* ---------- la dresser ---------- */
const TOMBE=.62;   /* chute du morceau de heaume (s) */
const membre=(c,im,w,P,a)=>{c.save();c.translate(P[0],P[1]);c.rotate(a);c.drawImage(im,-14,-20,w,40);c.restore()},poing=(c,L,H,A)=>membre(c,L.fist,44,H,A);
/* coude qui plie vers le bas, main ramenée à portée */
function plie(S,H,a,b){const dx=H[0]-S[0],dy=H[1]-S[1],d=Math.hypot(dx,dy)||1,dd=Math.max(Math.abs(a-b)+4,Math.min(a+b-1,d)),M=[S[0]+dx/d*dd,S[1]+dy/d*dd],an=Math.atan2(dy,dx),q=Math.acos(Math.max(-1,Math.min(1,(a*a+dd*dd-b*b)/(2*a*dd)))),e=s=>[S[0]+Math.cos(an+s*q)*a,S[1]+Math.sin(an+s*q)*a],p=e(1),r=e(-1);return{E:p[1]>r[1]?p:r,M}}
function brasA(c,L,S,H){const {E,M}=plie(S,H,UA,FA),a1=Math.atan2(S[1]-E[1],S[0]-E[0]),a2=Math.atan2(M[1]-E[1],M[0]-E[0]);membre(c,L.upper,UA+28,S,Math.atan2(E[1]-S[1],E[0]-S[0]));membre(c,L.fore,FA+30,E,a2);let b=(a1+a2)/2;if(Math.abs(a1-a2)>Math.PI)b+=Math.PI;c.save();c.translate(E[0],E[1]);c.rotate(b+Math.PI);c.drawImage(L.cou,-30,-30,60,60);c.restore();return E}
const autour=(c,P,a,f)=>{c.save();c.translate(P[0],P[1]);c.rotate(a);c.translate(-P[0],-P[1]);f();c.restore()};
const FENTES=[[[-56,-262],[-44,-246],[-52,-232],[-34,-218],[-42,-200]],[[-44,-246],[-22,-240],[-12,-226]],[[-34,-218],[-14,-206],[-20,-190]]];
/* st : la pose ; bl : blessures (1 heaume fendu, 2 épaulière arrachée et cuirasse fendue) ; vif : 1 au moment où le heaume se fend, puis 0 ; froid : le souffle qui coule du heaume */
function armure(c,st,bl,vif,froid){c.save();c.translate(SX,GY);const {A,H}=st,ca=Math.cos(A),sa=Math.sin(A),Hl=[H[0]-ca*PRISE,H[1]-sa*PRISE];c.drawImage(Q.corps,-SB.ox,-SB.oy,SB.w,SB.h);
  if(bl>1)for(const P of FENTES){LB.fx.brisure(c,P,1,4,'#020817',.4);LB.fx.brisure(c,P,1,1.4,'#e8fbf6',.4)}
  const el=brasA(c,Q.loin,SHF,Hl);autour(c,SHF,Math.max(-.35,Math.min(.2,(Math.atan2(el[1]-SHF[1],el[0]-SHF[0])-1.57)*.3)),()=>c.drawImage(Q.epl,PB.xl,PB.y,PB.w,PB.h));
  c.save();c.translate(COU[0],COU[1]);c.rotate(st.c);c.scale(.95,.95);c.drawImage(bl?Q.fendu:Q.entier,-HM.ox,-HM.oy,HM.w,HM.h);if(vif>0){c.save();c.clip(HELM);brise(c,BRK,'rgba(255,248,226,'+vif+')',1+4*vif);c.restore()}c.restore();
  if(bl>1){mailles(c,P2('M-90 -246Q-92 -268 -70 -272Q-48 -268 -50 -240Q-60 -226 -78 -230Z'),[-92,-274,46,50],.34);brise(c,[[-90,-248],[-82,-262],[-70,-258],[-60,-268],[-50,-256]],T('acier',.9),1.8)}   /* l'épaule nue : la maille, le bord arraché */
  const ep=brasA(c,Q.pres,SHN,H);let ua=Math.atan2(ep[1]-SHN[1],ep[0]-SHN[0]);if(ua<0)ua+=TAU;if(bl<2)autour(c,SHN,Math.max(-.15,Math.min(.45,(ua-1.75)*.35)),()=>c.drawImage(Q.ep,PB.x,PB.y,PB.w,PB.h));
  /* l'épée passe devant les épaulières, les poings se referment dessus ; plantée, sa pointe disparaît dans la glace */
  c.save();c.beginPath();c.rect(-600,-700,1200,697);c.clip();c.translate(H[0],H[1]);c.rotate(A);c.drawImage(Q.epee,-SW.ox,-SW.oy,SW.w,SW.h);c.restore();poing(c,Q.loin,Hl,A);poing(c,Q.pres,H,A);
  if(sa>.2){const k=(-3-H[1])/sa;if(k>0&&k<SW_L)neige(c,H[0]+ca*k-18,H[0]+ca*k+18,3,9,7,-1)}
  if(froid)for(let k=0;k<4;k++){const u=(gt*.28*(bl?1.6:1)+k/4)%1,g=c.globalAlpha;c.globalAlpha=g*.5*Math.sin(u*Math.PI);LB.fx.virgule(c,COU[0]-32-u*26,COU[1]-18+u*u*76,8+u*16,6+u*10,2+k,4.9+k,4,k%2?'#dff6f4':'#86cfe0');c.globalAlpha=g}
  c.restore()}
/* le morceau de heaume : il saute, tombe et reste au sol */
function bout(c,u){const v=Math.min(u,TOMBE),pose=u>=TOMBE;c.save();c.translate(SX+COU[0]-4-110*v,GY+Math.min(COU[1]-57-60*v+900*v*v,-6));c.rotate(pose?2.6:v*9);if(pose)c.scale(1,.7);c.drawImage(Q.bout,-35,-25,70,50);c.restore()}
/* ---------- l'armure brisée : chaque pièce est une vraie pièce du harnois. La taille est le joint de la ceinture : les jambes restent debout et l'armure s'ouvre sur du vide.
   [dessin (pivot en 0, 0), départ x, y, vitesse x, y, sol, angle de départ, angle posé, retard] ---------- */
const vide=(c,x,y,rx,a0,a1)=>{c.fillStyle='#020817';c.beginPath();c.ellipse(x,y,rx,7,0,0,TAU);c.fill();c.strokeStyle=T('acier',.9,.7);c.lineWidth=1.4;c.beginPath();c.ellipse(x,y,rx,7,0,a0,a1);c.stroke()};
const haut=L=>c=>membre(c,Q[L].upper,UA+28,[-UA/2,0],0),bas=L=>c=>{membre(c,Q[L].fore,FA+30,[-FA/2,0],0);poing(c,Q[L],[FA/2+4,0],0)},paul=(c,k,x)=>c.drawImage(Q[k],(k==='ep'?PB.x:PB.xl)-x,PB.y+252,PB.w,PB.h);
const ARRACHE=[c=>paul(c,'ep',-70),-70,-252,250,-250,-15,0,1.2,0];   /* l'épaulière de la rage 2 : elle vole derrière l'armure, vers la porte */
const PIECES=[[c=>paul(c,'epl',44),44,-252,190,-260,-15,0,1.15,.04],[haut('loin'),42,-222,130,-90,-9,1.4,-.2,.06],[bas('loin'),20,-198,236,-210,-9,2.4,3.3,.08],
  [c=>{c.save();c.beginPath();c.rect(-110,-70,220,116);c.clip();c.drawImage(Q.corps,-SB.ox+10,-SB.oy+230,SB.w,SB.h);c.restore();vide(c,0,45,46,Math.PI,TAU)},-10,-230,-96,-130,-40,0,-1.5,.1],
  [c=>c.drawImage(Q.epee,-SW.ox,-SW.oy,SW.w,SW.h),-50,-206,-150,-360,-7,1.9,3.2+TAU,0],[haut('pres'),-82,-222,-150,-70,-9,1.7,.15,.05],[bas('pres'),-66,-198,-250,-170,-9,2.2,-.25,.07],
  [c=>paul(c,'ep',-70),-70,-252,-200,-230,-15,0,-1,.03],[c=>{c.scale(.95,.95);c.drawImage(Q.fendu,-HM.ox,-HM.oy+32,HM.w,HM.h)},-8,-312,-230,-400,-20,.14,-2.5,0]];
function piece(c,p,u){const G=1500,d=Math.max(0,u-p[8]),tl=(-p[4]+Math.sqrt(p[4]*p[4]+2*G*Math.max(1,p[5]-p[2])))/G,v=Math.min(d,tl),q=v/tl,r=d-tl,bo=r>0?-14*Math.abs(Math.sin(r*11))*Math.exp(-r*7):0;   /* posée : un petit rebond qui s'amortit */
  c.save();c.translate(SX+p[1]+p[3]*v+(r>0?p[3]*.12*(1-Math.exp(-r*5)):0),GY+p[2]+p[4]*v+.5*G*v*v+bo);c.rotate(lp(p[6],p[7],q*q*(3-2*q)));p[0](c);c.restore()}
const arrachee=(c,u)=>piece(c,ARRACHE,u);
function brisee(c,u,bl){c.save();c.translate(SX,GY);c.save();c.beginPath();c.rect(-SB.ox,-186,SB.w,204);c.clip();c.drawImage(Q.corps,-SB.ox,-SB.oy,SB.w,SB.h);c.restore();vide(c,-10,-186,47,0,Math.PI);c.restore();PIECES.forEach((p,i)=>{if(i!==7||bl<2)piece(c,p,u)})}
/* ---------- silhouettes : l'ombre qui se détache et rampe (encre, liseré de givre), l'armure fondue dans la nuit ---------- */
const SIL={w:700,h:520,ox:350,oy:500};
function peint(x,st,bl,col){x.save();x.translate(SIL.ox-SX,SIL.oy-GY);armure(x,st,bl,0,false);x.restore();x.save();x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,SIL.w,SIL.h);x.restore()}
const ombre=(col,k)=>LB.cacheLayer(SIL.w,SIL.h,x=>peint(x,PO.rest,0,col),{k,jet:true});
function nocturne(c,st,bl,a){const e=Q.nuit,x=e.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,e.width,e.height);x.setTransform(e.width/SIL.w,0,0,e.width/SIL.w,0,0);peint(x,st,bl,'#050e26');const g=c.globalAlpha;c.globalAlpha=g*a;c.drawImage(e,SX-SIL.ox,GY-SIL.oy,SIL.w,SIL.h);c.globalAlpha=g}
/* l'ombre rampe, tête vers le Veilleur, pieds en fx ; passé xc (le pied du vortex) elle est happée : son bord se déchire en pointe */
function rampe(c,fx,al,xc){if(al<=0)return;const kx=.6,ky=.2,fy=GY+4,g=c.globalAlpha;c.save();if(xc!=null){const P=[[xc-4,fy]];for(let i=1;i<=6;i++)P.push([xc+i*26-(i%2?7:0),fy-3-i*i*1.7-(i%2?3:0)]);P.push([xc+1200,GY-90],[xc+1200,GY+110]);for(let i=6;i>0;i--)P.push([xc+i*26-(i%2?0:8),fy+3+i*i*1.7+(i%2?0:3)]);c.clip(PP(P))}
  for(const [e,a,x,y] of [[Q.givre,.8,-5,-2],[Q.ombre,.94,0,0]]){c.save();c.globalAlpha=g*al*a;c.translate(x,y);c.transform(0,ky,kx,0,fx-SIL.oy*kx,fy-SIL.ox*ky);c.drawImage(e,0,0,SIL.w,SIL.h);c.restore()}c.restore()}
const sol=c=>fillP(c,P2('M560 418L700 420Q820 436 900 474L720 482Q640 452 560 418Z'),'rgba(4,14,40,.42)');
return{prepare,pose,cles,armure,cape,bout,arrachee,brisee,nocturne,rampe,sol,poing:st=>[SX+st.H[0],GY+st.H[1]]}})();
