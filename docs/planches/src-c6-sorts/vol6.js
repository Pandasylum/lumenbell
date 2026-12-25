/* ================= Le dragon qui vire =================
   (Kevin, 25 déc., 15 h 02 : « bizarre quand il fait le tour et revient, la perspective est chelou, sa direction aussi »)
   Il ne sort plus du cadre : il tourne dans la brèche, sous nos yeux. P.th est son cap : 0 il regarde à gauche, 90 vers nous, 180 à droite, 270 (ou -90) il s'éloigne.
   De profil, c'est NR, resserré à mesure qu'il tourne. Entre deux profils, des poses dessinées de face et de dos : tête, poitrail, croupe, cavalier, chaque pièce à sa place autour du corps, la plus proche devant.
   P.ec : taille selon la distance ; tout rapetisse vers l'horizon et prend la couleur de la nuée. */
const VOL6=(()=>{const {cale,poly,eclat,lp,cl,T}=K6,pose=K6.pose,Q={},CX=100,SEUIL=.6,RAD=Math.PI/180;
const mi=L=>L.map(p=>[-p[0],p[1]]),deux=(c,L,m,v,o)=>{eclat(c,L,m,v+.05,o);eclat(c,mi(L),[-m[0],m[1]],v-.05,o)};
const cornes=(c,x,y,a,l,w,k,v)=>{NO.corne(c,x,y,a,l,w,k,v-.06);NO.corne(c,-x,y,Math.PI-a,l,w,-k,v+.06)};
/* la tête de face, gueule ouverte ou fermée. Origine : entre les yeux */
const crane=()=>cale(300,260,150,150,c=>{cornes(c,17,-26,-1.02,112,9.5,.0022,.4);cornes(c,26,-12,-.5,84,8,.002,.34);cornes(c,30,10,.12,58,7,-.003,.28);
  deux(c,[[14,-20],[36,-14],[40,10],[30,34],[16,26],[10,2]],[25,6],.26,{ar:1.4});eclat(c,[[-20,-34],[0,-46],[20,-34],[15,-12],[0,-5],[-15,-12]],[0,-26],.5,{ar:1.4});
  deux(c,[[4,-16],[34,-24],[38,-12],[12,-1]],[20,-14],.44,{ar:1.3});},3);
const museau=()=>cale(120,110,60,30,c=>{eclat(c,[[-11,-12],[11,-12],[19,14],[15,32],[0,37],[-15,32],[-19,14]],[0,6],.5,{ar:1.4});deux(c,[[4,16],[17,14],[14,30],[3,33]],[10,23],.36,{ar:1.2});for(const s of [-1,1]){poly(c,[[s*5,20],[s*11,17],[s*10,24]],T('obs',.02));}for(const x of [-15,-9,9,15])NO.corne(c,x,30,Math.PI/2,x*x>100?17:12,3.2,0,.86)},3);
const machoire=()=>cale(120,90,60,20,c=>{eclat(c,[[-20,-6],[-13,8],[13,8],[20,-6],[17,18],[0,28],[-17,18]],[0,14],.34,{ar:1.4});for(const x of [-13,-6,6,13])NO.corne(c,x,7,-Math.PI/2,12,2.8,0,.74);cornes(c,12,18,1.1,18,4,0,.3)},3);
/* le poitrail : trois rangs de lames qui descendent, le creux sombre au milieu */
const poitrail=()=>cale(240,250,120,125,c=>{NO.plaques(c,[[-70,-74],[-30,-98],[30,-98],[70,-74],[80,-10],[58,60],[18,96],[-18,96],[-58,60],[-80,-10]],[-84,-100,168,200],24,.6,(x,y)=>.52-.0026*(y+90)-.0000034*x*x*x-.0016*x-.00002*x*x,37,{luit:1});
  for(let i=0;i<5;i++){const y=-70+i*32,w=30-3.4*i;eclat(c,[[-w,y-13],[0,y-20],[w,y-13],[w*.7,y+13],[0,y+25],[-w*.7,y+13]],[0,y],.56-.075*i,{ar:1.4})}},2);
/* la croupe vue de dos : deux cuisses et l'échine au milieu */
const croupe=()=>cale(260,230,130,115,c=>{NO.plaques(c,[[-78,-40],[-36,-84],[36,-84],[78,-40],[86,24],[52,72],[-52,72],[-86,24]],[-90,-88,180,164],25,.5,(x,y)=>.5-.0032*(y+80)-.0014*x-.00002*x*x,43,{luit:1});for(let i=0;i<4;i++)eclat(c,[[-15,-86+i*30],[0,-100+i*30],[15,-86+i*30],[9,-62+i*30],[-9,-62+i*30]],[0,-82+i*30],.6-.07*i,{ar:1.5})},2);
/* le cavalier de face : couronne, visage partagé, épaulières, mains à la chaîne. Origine : la selle */
const capeR=dos=>cale(230,240,115,200,c=>{const L=[[-44,-128],[-20,-142],[20,-142],[44,-128],[70,-50],[82,16],[60,4],[44,28],[22,8],[2,32],[-20,8],[-42,28],[-60,2],[-82,18],[-70,-50]];const g=c.createLinearGradient(-60,-140,60,20);g.addColorStop(0,T('ombre',.36));g.addColorStop(.5,T('ombre',.22));g.addColorStop(1,T('ombre',.08));poly(c,L,g);for(const x of [-52,-30,-9,14,36,57])poly(c,[[x*.55,-136],[x*.55+7,-136],[x*1.2+9,8],[x*1.2-2,4]],T('ombre',dos?.46:.3,.6))},2);
const buste=dos=>cale(190,250,95,215,c=>{if(!dos){deux(c,[[4,-64],[30,-66],[46,-26],[54,2],[34,8],[16,-18]],[32,-28],.2,{r:'fer',ar:1.2})}eclat(c,[[-34,-124],[34,-124],[30,-66],[18,-46],[-18,-46],[-30,-66]],[0,-92],.2,{r:'fer',ar:1.3});if(!dos)for(let i=0;i<3;i++)eclat(c,[[-20+3*i,-112+i*20],[20-3*i,-112+i*20],[14-3*i,-96+i*20],[0,-90+i*20],[-14+3*i,-96+i*20]],[0,-104+i*20],.32-.05*i,{r:'fer'});
  deux(c,[[26,-132],[48,-138],[66,-118],[62,-94],[40,-90],[26,-106]],[46,-116],.34,{r:'fer',ar:1.4});cornes(c,50,-132,-1.1,34,7,.004,.34);
  if(!dos)deux(c,[[40,-94],[58,-96],[52,-64],[22,-52],[14,-62],[34,-74]],[40,-76],.22,{r:'fer',ar:1.2});
  /* la tête */if(dos)eclat(c,[[-17,-160],[17,-160],[21,-136],[10,-120],[-10,-120],[-21,-136]],[0,-142],.7,{r:'poil'});else{poly(c,[[-17,-164],[1,-166],[1,-122],[-9,-124],[-16,-142]],T('peau',.55));poly(c,[[1,-166],[17,-164],[17,-140],[9,-122],[1,-120]],T('ombre',.16));poly(c,[[-12,-148],[-4,-150],[-5,-145]],T('lum',.95));poly(c,[[4,-150],[13,-150],[10,-143]],T('lum',.95));poly(c,[[-8,-128],[8,-128],[5,-100],[0,-88],[-5,-102]],T('ombre',.2))}
  poly(c,[[-21,-160],[21,-160],[22,-172],[-22,-172]],T('fer',.34));for(const [x,h] of [[-18,24],[-9,30],[0,36],[9,30],[18,24]])NO.corne(c,x,-168,-Math.PI/2+x*.014,h,4.6,0,.5)},3);
function init(){if(Q.crane)return;Q.crane=crane();Q.museau=museau();Q.mach=machoire();Q.poitrail=poitrail();Q.croupe=croupe();Q.cape=capeR(0);Q.capeD=capeR(1);Q.buste=buste(0);Q.busteD=buste(1)}
function tete(c,x,y,s,a,g,t){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);pose(c,Q.crane);if(g>.1){const h=34*g;const gr=c.createLinearGradient(0,14,0,34+h);gr.addColorStop(0,T('lum',.1));gr.addColorStop(.6,T('lum',.42));gr.addColorStop(1,T('ombre',.06));c.fillStyle=gr;c.beginPath();c.moveTo(-17,12);c.lineTo(17,12);c.lineTo(20,20+h*.7);c.lineTo(10,28+h);c.lineTo(-10,28+h);c.lineTo(-20,20+h*.7);c.fill()}pose(c,Q.mach,0,16+34*g);pose(c,Q.museau);for(const s_ of [-1,1]){poly(c,[[s_*9,-3],[s_*27,-13],[s_*25,-3],[s_*15,2]],T('lum',.8));poly(c,[[s_*17,-8],[s_*20,-9],[s_*19,0],[s_*17,0]],T('obs',.02))}LB.da.glow(c,0,-5,46,'170,110,255',.5);c.restore()}
/* de trois quarts, de face ou de dos ; mêmes coordonnées que NR.draw */
function vire(c,P,t,co,si){init();const b=Math.sin(t*1.05)*4,Y=GY-P.alt,s=.92,L_=(x,y)=>[(x-P.x)/s,(y-Y)/s],H=L_(P.x+P.hx,GY+P.hy),X=(x,z)=>CX+(x-CX)*co+(z||0)*si,K=x=>1-(x-CX)*si/950,sg=co>=0?1:-1,w=Math.max(.5,Math.abs(co)),q=P.q||0;
  c.save();c.translate(P.x,Y);c.scale(s,s);c.translate(CX,-150);c.rotate((P.rl||0)-(P.ro||0)*co);c.translate(-CX,150);
  const queue=()=>{const e=K(420),d=si<0?1:-.35;NO.echine(c,[[X(236),-120+b],[X(330)+18*si,-86+30*d+q*.2],[X(400)-34*si*Math.cos(t*1.4),-60+74*d+q*.6],[X(452)+46*Math.sin(t*1.6),-96+120*d+q]],13,34*e,5*e,{v:.24,cr:-sg})},
  patteR=()=>{for(const z of [-44,44])DN.arriere(c,[X(200,z),-146+b],[X(200,z)+26*sg*Math.abs(co)+z*.25*si,-34+5*bat(z)],z*si<0,1)},bat=z=>Math.sin(t*3+z),
  patteA=()=>{for(const z of [-50,50]){const x=X(10,z),y=-168+b;c.save();c.translate(x,y);c.scale((z*si<0?-1:1)*.95*K(10),K(10));pose(c,DN.Q['jambe'+(z*si<0&&si>0?'':'')],0,0,1.28);pose(c,DN.Q.canon,18,66,1.9);pose(c,DN.Q.pied,6,116,-.5);pose(c,DN.Q.rotule,0,0,.2);c.restore()}},
  corps=()=>{c.save();c.translate(CX,b);c.scale(w*sg,1);c.translate(-CX,0);pose(c,DN.Q.corps);c.restore()},
  /* une aile de chaque côté du corps ; en virant dos à nous, elles changent de bord, dressées */ailes=()=>{const a=si>0?1:cl((co+si+.2)/.5)*2-1,o=(m,z,bt)=>{const x=X(60,z);NO.aile(c,[x,-228+b],{t,a:-.74+bt,mir:m,k:1.02,far:0,dech:.3,vn:1,tp:bt*.4,B:[x+m*52,-150+b]})};const mm=v=>Math.abs(v)<.12?(v<0?-.12:.12):v;o(mm(-a),-34,P.a2||0);o(mm(a),34,P.a1||0)},
  cav=()=>{const x=X(36),d=si<0;c.save();c.translate(x,-262+b);c.rotate((P.rl||0)*-.35);c.scale(lp(.78,1,Math.abs(si))*(sg),1);pose(c,d?Q.capeD:Q.cape);pose(c,d?Q.busteD:Q.buste);if(d)pose(c,Q.capeD,0,8,0,.86,.9);c.restore()},
  f=Math.max(0,si),hx=lp(X(H[0]),CX+(H[0]-CX)*co,1),hy=H[1]+58*f,cou=()=>{const e=K(-60);NO.echine(c,[[X(-10),-176+b],[X(-70),-196+b],[lp(X(-70),hx,.6),lp(-196,hy,.55)-26],[hx+16*co,hy+6]],9,54*lp(1,.8,Math.abs(si)),29*e,{v:.38,cr:sg})},
  tt=()=>{const e=K(H[0])*1.05;if(si>0&&Math.abs(co)<.44)tete(c,hx,hy,e*1.16,-.35*co,P.g||.2,t);else if(si>0){c.save();c.translate(hx,hy);c.scale(sg*lp(.62,1,Math.abs(co)),1);NO.face(c,[0,0],P.ha,e,t,{g:P.g,oe:1});c.restore()}else{c.save();c.translate(hx,hy);c.scale(e*.9,e*.9);pose(c,Q.crane);c.restore()}};
  if(si>=0){queue();patteR();corps();ailes();cav();{const k=Math.abs(si);c.save();c.translate(X(-46),-146+b);c.scale(lp(.6,1.02,k),1.04);pose(c,Q.poitrail);c.restore()}patteA();cou();tt()}
  else{tt();cou();patteA();corps();cav();ailes();patteR();{const k=Math.abs(si);c.save();c.translate(X(214),-146+b);c.scale(lp(.6,1.02,k),1.02);pose(c,Q.croupe);c.restore()}queue()}
  c.restore()}
let toileV=null;
/* à la place de NR.draw quand il vole : cap, taille, voile, ombre au sol */
function draw(c,P,t,o){const th=(P.th||0)*RAD,co=Math.cos(th),si=Math.sin(th),e=P.ec==null?1:P.ec,de=n=>{if(co>.999)return NR.draw(n,P,t,o);const px=P.x+.92*CX;if(Math.abs(co)<SEUIL){vire(n,P,t,co,si);return NR.geo(P,t)}n.save();n.translate(px,0);n.scale(co,1);n.translate(-px,0);const G=NR.draw(n,P,t,{...o,ml:si<0?lp(-.1,1,cl((Math.abs(co)-SEUIL)/.34)):1});n.restore();return G};
  if(e>.998&&co>.999)return de(c);const n=toile(toileV,c);toileV=n.canvas;n.save();n.translate(D6.BX,330);n.scale(e,e);n.translate(-D6.BX,-330);const G=de(n);n.restore();n.save();n.setTransform(1,0,0,1,0,0);n.globalCompositeOperation='source-atop';n.fillStyle=`rgba(46,24,88,${.72*(1-e)})`;n.fillRect(0,0,toileV.width,toileV.height);n.restore();
  /* l'ombre : sur la dalle seulement, sous lui, plus étroite quand il se présente de face */if(P.vol>.5&&e>.62){const h=cl(P.alt/420),x=D6.BX+e*(P.x+92-D6.BX),y=330+e*(GY+3-330),k=S(e,.62,.74);c.save();c.fillStyle=`rgba(4,2,9,${.62*(1-.6*h)*k})`;for(const q of [1,.72]){c.beginPath();c.ellipse(x,y,270*e*q*lp(.55,1,Math.abs(co))*(1-.25*h),13*e*q,0,0,TAU);c.fill()}c.restore()}
  c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(toileV,0,0);c.restore();return G}
/* une pose de vol, dite en écran : sx, sy centre du corps, e taille, th cap */
const en=(sx,sy,e,th,o)=>{const x=(sx-D6.BX)/e+D6.BX-92,alt=GY-150-330-(sy-330)/e;return{vol:1,ec:e,th,x,alt,hx:-206,hy:-alt-214,ha:-.06,ro:0,rl:0,g:.25,cav:0,nx:0,ny:0,fx:0,fy:0,...(o||{})}};
return{draw,vire,en,init}})();
