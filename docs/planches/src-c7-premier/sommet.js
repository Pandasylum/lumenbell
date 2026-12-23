/* ================= C7 · le sommet de la tour =================
   Une chambre ouverte, au-dessus des nuages. La lune se lève derrière la grande cloche : elle ourle le bronze, blanchit la mer de nuages, se couche sur les dalles.
   Le blanc contient toutes les teintes : la mer de nuages est nacrée, une nuance sous chaque tour. Autour, la Couronne : six tours, allumées ou muettes. ind 0 : sans les indices. */
const S7=(()=>{const {R,T,TAU,cl,ez,lp,rn,lg,poly,B,ligne,brise,piece,bz,galon,chaine}=K6,{embleme}=K7,W=960,H=540,GY=452,AI=170,F={};
const plein=(f,k)=>LB.cacheLayer(W+2*AI,H,c=>{c.translate(AI,0);f(c)},{jet:true,k:Math.min(LB.dpr,k||1.600)}),met=(c,L,dx,dy)=>c.drawImage(L,-AI+(dx||0),dy||0,W+2*AI,H);
const enMarbre=f=>{const a=R.pierre;R.pierre=R.marbre;f();R.pierre=a};
const LU=[424,176],RL=138,CX=424;                             /* lune, cloche */
/* ---------- lointain ---------- */
function ciel(c){D6.ciel(c,[[0,'#070a22'],[.3,'#141c48'],[.58,'#3a4a82'],[.8,'#8d9cc4'],[1,'#f0e2d2']],{h:400,et:190,s:21});
  /* la lune éclaire l'air autour d'elle : trois lavis, pas un halo */for(const [q,a] of [[430,.2],[300,.22],[205,.26]]){const g=c.createRadialGradient(LU[0],LU[1],RL*.8,LU[0],LU[1],q);g.addColorStop(0,`rgba(226,226,240,${a})`);g.addColorStop(1,'rgba(226,226,240,0)');c.fillStyle=g;c.fillRect(-AI,0,1300,480)}
  for(const q of [[-60,150,330,40,11],[150,84,260,30,13],[720,120,330,42,17],[640,226,260,30,19],[230,250,300,30,23]])LB.da.banc(c,...q,'#4a5a92','#fbe9d6','#2c3970',LU);
  LB.vol.lune(c,LU[0],LU[1],RL,['#fffaf0','#efe6e0','#c9c6da','#7f86b4'],9)}
/* mer de nuages : rampe nacrée, une nuance sous chaque tour */
const NAC=['#26305f','#4c5890','#8791bd','#c0c1d6','#e9e0de','#fff8ec'];
const nue=(z,sd,b,h,larg)=>LB.cacheLayer(1500,h,c=>{LB.vol.nuee(c,{w:1500,h,z,R:NAC,seed:sd,b,lx:LU[0]+270,larg:larg||620,dos:2,fond:'#2a3568'});
  c.save();c.globalCompositeOperation='source-atop';for(const [x,rgb,a] of [[120,'255,170,110',.4],[330,'90,215,205',.3],[540,'190,225,120',.26],[850,'150,205,245',.3],[1090,'255,205,190',.3],[1290,'180,130,255',.4]]){const g=c.createRadialGradient(x,h*.25,4,x,h*.25,170);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(x-170,0,340,h)}c.restore()},{jet:true,k:1.300});
/* la Couronne : x, pied, échelle, teinte, allumée */
const CO=[[-112,372,.6,'VI',1],[48,352,.5,'I',1],[196,336,.4,'II',0],[592,334,.42,'III',1],[668,342,.44,'V',0],[1092,366,.58,'IV',0]];
const tours=c=>{for(const [x,y,s,n,k] of CO){K4.tour(c,x,y+20*s,s,{side:x<LU[0]?1:-1,R:['#141b42','#232d5e','#3d4a80','#6b78a8','#a8b0cd','#e4dfe2','#fff8ec'],Rt:['#101638','#1c2552','#344074','#5c699c','#98a1c4','#d6d3de','#fff6ea'],neige:0,fin:1.500,baie:k?K7.TE[n][3]:'#0c1130'})}
  c.save();c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,250,0,372,[[0,'rgba(150,165,205,.12)'],[1,'rgba(190,195,220,.62)']]);c.fillRect(-AI,150,1300,240);c.restore()};
/* ---------- la chambre ---------- */
/* arc brisé ouvert ; A : demi-largeur, h naissance, s sommet */
const arc=(x,w,yb,yn,ys)=>new Path2D(`M${x-w} ${yb}L${x-w} ${yn}Q${x-w} ${lp(yn,ys,.62)} ${x} ${ys}Q${x+w} ${lp(yn,ys,.62)} ${x+w} ${yn}L${x+w} ${yb}Z`);
const PO=[868,226];const OUV=[[CX,266,-46,150],[-72,132,28,196]];                /* baies ouvertes : axe, demi-largeur, sommet, naissance */
function murs(c){enMarbre(()=>{
  const vf=(x,y)=>{const d=Math.min(Math.abs(x-158),Math.abs(x-690));return .2+.26*Math.pow(Math.max(0,1-d/90),1.500)+.05*(1-y/420)};
  c.save();const p=new Path2D();p.rect(-AI,-4,1300,416);for(const [x,w,ys,yn] of OUV)p.addPath(arc(x,w,414,yn,ys));c.clip(p,'evenodd');
  B6.mur(c,null,[-AI,-10,1300,430],30,66,vf,21,{bruit:.07});
  /* pan de droite : la salle s'enfonce, la lumière y vient de la gauche */c.fillStyle=lg(c,700,0,1130,0,[[0,'rgba(10,12,34,0)'],[1,'rgba(10,12,34,.5)']]);c.fillRect(700,-10,430,430);c.fillStyle=lg(c,0,0,0,150,[[0,'rgba(8,10,30,.72)'],[1,'rgba(8,10,30,0)']]);c.fillRect(-AI,-10,1300,160);c.restore();
  /* la lune se couche sur le mur, en ogive penchée ; le portrait est dedans */c.save();c.globalCompositeOperation='overlay';c.transform(1,.1,0,1,0,-86);for(const [z,a] of [[118,.2],[104,.3],[92,.34]]){c.fillStyle=`rgba(255,238,208,${a})`;c.fill(arc(PO[0]+6,z,404,190,20-(z-92)))}c.restore();
  /* voussures : trois rouleaux de claveaux */for(const [x,w,ys,yn] of OUV)for(const [m,e,v] of [[34,17,.34],[17,16,.5],[3,12,.7]]){const n=46,P0=[],pt=(k,z)=>{const g=k<.5?-1:1,u=g<0?k*2:(1-k)*2,W_=w+z,a=1-u;/* quadratique du montant au sommet */const Y=(1-u)*(1-u)*yn+2*(1-u)*u*lp(yn,ys-z,.62)+u*u*(ys-z),X=(1-u)*(1-u)*W_+2*(1-u)*u*W_;return[x+g*X,Y]};
    for(let i=0;i<n;i++){const a=pt(i/n,m-e*.5),b=pt((i+1)/n,m-e*.5),A=pt(i/n,m+e*.5),Z=pt((i+1)/n,m+e*.5),d=i/n<.5?-.12:.02,q=v+d+((i*7)%4-1.500)*.03+.14*(i/n>.5?Math.pow(1-Math.abs(i/n-.75)*4,2):0);poly(c,[a,b,Z,A],T('marbre',.05));const s=(p,o,k)=>[lp(p[0],o[0],k),lp(p[1],o[1],k)];poly(c,[s(a,b,.05),s(b,a,.05),s(Z,A,.05),s(A,Z,.05)],T('marbre',q));brise(c,[s(a,b,.05),s(b,a,.05)],T('marbre',Math.min(1,q+.36),.85),1.300)}
    for(const g of [-1,1]){const X=x+g*(w+m);for(let y=yn,i=0;y<404;y+=29,i++){const h=Math.min(28,406-y);poly(c,[[X-e*.5,y],[X+e*.5,y],[X+e*.5,y+h],[X-e*.5,y+h]],T('marbre',v+(g>0?.05:-.12)+((i*5)%3-1)*.04));const xi=g>0?X-e*.5:X+e*.5-1.400;c.fillStyle=T('marbre',Math.min(1,v+.42),.85);c.fillRect(xi,y,1.400,h)}}}
  /* piles : faisceaux de colonnettes, chapiteaux, bases */for(const [x,l] of [[128,1],[724,-1]]){for(const [d,w,v] of [[-22,9,l>0?.3:.62],[22,9,l>0?.62:.3],[0,15,l>0?.46:.46]]){const X=x+d,q=c.createLinearGradient(X-w,0,X+w,0);piece(c,`M${X-w} 398L${X-w} 158L${X+w} 158L${X+w} 398Z`,v,{r:'marbre',w:w*.32,n:5,sx:l>0?1:-1,an:1.500,t:.5,e:1.800});piece(c,`M${X-w} 158Q${X-w-1} 146 ${X-w-7} 138L${X+w+7} 138Q${X+w+1} 146 ${X+w} 158Z`,v+.14,{r:'marbre',w:2.600,sx:l>0?1:-1});piece(c,`M${X-w-6} 404L${X-w-5} 392L${X-w} 386L${X+w} 386L${X+w+5} 392L${X+w+6} 404Z`,v+.1,{r:'marbre',w:2.600,sx:l>0?1:-1})}
    piece(c,`M${x-44} 138L${x-47} 124L${x+47} 124L${x+44} 138Z`,.58,{r:'marbre',w:3,sx:l>0?1:-1});/* corbeille de feuilles */for(let i=-2;i<3;i++)piece(c,`M${x+i*16-7} 158Q${x+i*16-8} 148 ${x+i*16} 140Q${x+i*16+8} 148 ${x+i*16+7} 158Q${x+i*16} 152 ${x+i*16-7} 158Z`,.52,{r:'marbre',w:1.500,t:0});piece(c,`M${x-48} 412L${x-46} 402L${x+46} 402L${x+48} 412Z`,.42,{r:'marbre',w:2.600})}})}
/* joug de la cloche : poutre de chêne, ferrures */
function joug(c){piece(c,'M92 -8L764 -8L764 22L92 22Z',.3,{r:'corne',w:5,n:4,an:0});for(const x of [CX-92,CX+92])piece(c,`M${x-13} -10L${x+13} -10L${x+13} 28L${x-13} 28Z`,.42,{r:'fer',w:2.600});
  for(const x of [CX-34,CX+34]){piece(c,`M${x-7} -8L${x+7} -8L${x+7} 44L${x-7} 44Z`,.46,{r:'fer',w:2});for(const y of [4,34]){c.fillStyle=T('fer',.05);c.beginPath();c.arc(x+.6,y+1,3.400,0,TAU);c.fill();c.fillStyle=T('fer',.8);c.beginPath();c.arc(x,y,2.400,0,TAU);c.fill()}}piece(c,`M${CX-50} 26L${CX+50} 26L${CX+44} 50L${CX-44} 50Z`,.34,{r:'fer',w:3})}
/* ---------- la grande cloche ---------- sommet en (0,0), bouche à y 214, demi-largeur 118 */
const PROF=y=>{const u=y/214;return u<.1?38+u*120:u<.62?lp(50,74,(u-.1)/.52)+6*Math.sin((u-.1)/.52*Math.PI)*-.6:74+44*Math.pow((u-.62)/.38,1.700)};
const contour=k=>{const D=[],G=[];for(let i=0;i<=40;i++){const y=214*i/40;D.push([PROF(y)*k,y]);G.push([-PROF(y)*k,y])}const p=new Path2D();p.moveTo(-26,-3);p.quadraticCurveTo(0,-10,26,-3);D.forEach(q=>p.lineTo(...q));p.quadraticCurveTo(PROF(214)*k,222,PROF(214)*k*.93,224);p.quadraticCurveTo(0,250,-PROF(214)*k*.93,224);p.quadraticCurveTo(-PROF(214)*k,222,-PROF(214)*k,214);G.reverse().forEach(q=>p.lineTo(...q));p.closePath();return p};
/* l'écriture de l'ordre : les signes anguleux de la cloche du Chapitre II (GLY, 35-ancien-corps.js), les mêmes au IV ; aucun nom lisible */
const GLY=['M-4 8L0 -8L4 8M-3 3H3','M-3 8V-8L4 -2L-2 1','M-4 -7L4 7M4 -7L-1 1','M-3 8V-7H3L0 -1','M0 -8L5 0L0 8L-5 0Z','M-4 7L-1 -8L2 2L5 -7','M-4 -6H4M0 -6V8M-4 3L4 1'].map(d=>new Path2D(d));
const RU=(c,x,y,h,s,col,w)=>{const k=h/17;c.save();c.translate(x,y);c.scale(k,k);c.strokeStyle=col;c.lineWidth=w/k;c.lineCap='round';c.lineJoin='round';c.stroke(GLY[(s*5+(s*s>>2))%7]);c.restore()};
/* une ligne gravée, posée sur la panse : les lettres se serrent vers les bords */
function gravure(c,y,h,s,ef){const Rr=PROF(y),L=[];let th=-.74;const r=rn(s*17+3),n=ef?10:8+Math.floor(r()*3);for(let i=0;i<n;i++)L.push(-.72+1.440*(i+.5)/n);c.save();
  L.forEach((a,i)=>{const X=Math.sin(a)*Rr,Y=y+Math.cos(a)*7-7,k=Math.cos(a);c.save();c.translate(X,Y);c.scale(k,1);if(ef&&i%4===2){}RU(c,-2,1.400,h,s*20+i,T('or7',.96,ef?.16:.5),1.100);RU(c,-2,0,h,s*20+i,ef?'rgba(8,8,22,.34)':'rgba(6,6,18,.92)',1.900);c.restore()});
  if(ef){/* effacée au burin : coups obliques, métal à nu */const q=rn(77);for(let i=0;i<46;i++){const a=-.8+q()*1.600,X=Math.sin(a)*Rr,Y=y+Math.cos(a)*7-7+(q()-.5)*h*1.300,l=5+q()*10,g=-.5+q()*.5;brise(c,[[X-l*.5,Y-l*g*.5],[X+l*.5,Y+l*g*.5]],q()<.5?T('or7',.74,.5):'rgba(6,6,18,.5)',.8+q()*1.300)}}c.restore()}
const cloche=()=>LB.cacheLayer(270,280,c=>{c.translate(135,16);const p=contour(1);
  /* anses */for(const x of [-18,0,18]){c.strokeStyle=T('or7',.03);c.lineWidth=9;c.beginPath();c.arc(x,-4,9,Math.PI,TAU);c.stroke();c.strokeStyle=T('or7',.4);c.lineWidth=5.500;c.stroke();c.strokeStyle=T('or7',.9);c.lineWidth=1.400;c.beginPath();c.arc(x,-5.500,10,Math.PI*1.050,Math.PI*1.600);c.stroke()}
  c.fillStyle=T('or7',.1);c.fill(p);c.save();c.clip(p);
  /* contre-jour : corps sombre, deux flancs ourlés par la lune, reflet du sol dessous */const Rr=['#0d0d1e','#1f1a2a','#3f3238','#75593f','#b98f58','#f0d8a4','#fffaf0'],tn=(v,a)=>K4.css(K4.ramp(Rr,v),a==null?1:a);
  for(let j=0;j<112;j++){const y=-8+j*2.150,q=PROF(Math.max(0,Math.min(214,y)));const N=72;for(let i=0;i<N;i++){const a=-Math.PI/2+Math.PI*i/N,b=a+Math.PI/N,m=(a+b)/2,bo=Math.pow(Math.abs(Math.sin(m)),7),v=.2+.1*Math.cos(m)+.62*bo+.16*Math.pow(Math.max(0,Math.cos(m+.55)),10)+(y>176?.1:0);poly(c,[[Math.sin(a)*q-.4,y],[Math.sin(b)*q+.4,y],[Math.sin(b)*q+.4,y+2.600],[Math.sin(a)*q-.4,y+2.600]],tn(v))}}
  B(c,null,[-120,-8,240,240],150,tn(.62,.12),31,1.400,44,4);B(c,null,[-120,-8,240,240],120,tn(0,.22),37,1.400,50,6);/* patine */B(c,null,[-120,20,240,200],46,'rgba(120,190,190,.10)',41,1.500,40,7);
  /* filets et frises */const an=(y,w,v)=>{for(const [d,z,l] of [[0,.02,w+2.400],[-.6,v,w],[-w*.45,v+.34,w*.3]]){c.strokeStyle=tn(z);c.lineWidth=l;c.beginPath();c.ellipse(0,y+d-9,PROF(y),9,0,0,Math.PI);c.stroke()}};an(16,2.600,.5);an(30,1.500,.42);an(146,1.600,.42);an(170,3.600,.56);an(180,1.500,.44);an(212,4.600,.6);
  /* frise : la Couronne, six points et un septième */for(let i=0;i<7;i++){const a=-.96+i*.32,X=Math.sin(a)*PROF(23),Y=23+Math.cos(a)*9-9;c.save();c.translate(X,Y);c.scale(Math.cos(a),1);c.fillStyle=tn(.02);c.beginPath();c.arc(0,1,i===3?4.600:3.200,0,TAU);c.fill();c.fillStyle=tn(i===3?.98:.66);c.beginPath();c.arc(-.4,.2,i===3?3.200:2,0,TAU);c.fill();c.restore()}
  for(let i=0;i<15;i++){const a=-1.260+i*.18,X=Math.sin(a)*PROF(196),Y=197+Math.cos(a)*9-9;c.save();c.translate(X,Y);c.scale(Math.cos(a),1);embleme(c,0,1,.56,.62);c.restore()}
  c.restore();
  /* sept noms, et une huitième ligne effacée */for(let i=0;i<8;i++)gravure(c,46+i*13.200,8,i+3,i===7);
  /* bouche : on voit l'intérieur */c.fillStyle='#090a1a';c.beginPath();c.ellipse(0,221,PROF(214)*.94,16,0,0,Math.PI);c.ellipse(0,221,PROF(214)*.94,5,0,Math.PI,0,true);c.fill();
  /* liseré de lune */for(const g of [-1,1]){const L=[];for(let i=1;i<=30;i++){const y=214*i/30;L.push([g*(PROF(y)-1.300),y])}brise(c,L,'rgba(255,248,232,.95)',2.400);brise(c,L.map(q=>[q[0]-g*3,q[1]]),'rgba(214,190,150,.45)',3)}
  c.strokeStyle='rgba(255,240,214,.75)';c.lineWidth=1.600;c.beginPath();c.ellipse(0,214,PROF(214)-1,22,0,.12,Math.PI-.12);c.stroke()},{k:Math.min(LB.dpr,2)*1.200});
/* battant : pend sous la bouche */
const battant=(c,a)=>{c.save();c.translate(0,60);c.rotate(a);poly(c,[[-3.500,120],[3.500,120],[4.500,176],[-4.500,176]],T('fer',.2));poly(c,[[-3.500,120],[-1,120],[-1.500,176],[-4.500,176]],T('fer',.7));piece(c,'M-12 188Q-14 174 0 172Q14 174 12 188Q10 200 0 202Q-10 200 -12 188Z',.36,{r:'fer',w:3});c.restore()};
/* ---------- le sol ---------- */
const SC=[CX+10,476,212,.23];                                /* sceau : centre, rayon, écrasement */
const ANN=[958,458];
function solo(c){enMarbre(()=>{
  D6.sol(c,404,(x,y)=>{const u=(y-404)/136,cx=lp(CX,CX-70,u),w=lp(250,420,u);return .25+.42*Math.pow(Math.max(0,1-Math.abs(x-cx)/w),1.100)+.1*Math.max(0,1-Math.abs(x+60)/170)},33,{h:10,dh:7,fx:CX});
  /* cercle de marbre sombre incrusté, sept logements */c.save();c.translate(SC[0],SC[1]);c.scale(1,SC[3]);for(const [q,w,col] of [[1,26,T('nuit',.2,.86)],[1.065,3,T('or7',.62)],[.935,3,T('or7',.56)],[.62,2.600,T('or7',.45)],[.3,14,T('nuit',.22,.8)],[.335,2.600,T('or7',.56)]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(0,0,SC[2]*q,0,TAU);c.stroke()}
  for(let i=0;i<6;i++){const a=i/6*TAU-.52;for(const d of [-.05,.05]){c.strokeStyle=T('or7',.5,.8);c.lineWidth=2.400;c.beginPath();c.moveTo(Math.cos(a+d)*SC[2]*.92,Math.sin(a+d)*SC[2]*.92);c.lineTo(Math.cos(a+d*2.600)*SC[2]*.35,Math.sin(a+d*2.600)*SC[2]*.35);c.stroke()}}c.restore();
  puitsFixe(c);
  /* rigole de laiton : de l'anneau au sceau */for(const [w,v] of [[6,.04],[3,.5],[1,.92]])ligne(c,RIG,T('or7',v),w);
  D6.lavis(c,CX,430,420,.3,'255,240,220',.42);D6.lavis(c,980,440,260,.4,'20,24,70',.5);
  /* balustrade basse : on voit la mer de nuages par-dessus */for(const [a,b] of [[-196,64],[190,658]])B6.balustre(c,a,b,412,a<0?40:36,x=>.36+.2*Math.max(0,1-Math.abs(x-CX)/300));for(const x of [190,424,658])B6.pilier(c,x,414,10,44,.46);
  c.fillStyle=lg(c,0,486,0,540,[[0,'rgba(8,10,30,0)'],[1,'rgba(8,10,30,.62)']]);c.fillRect(-AI,486,1300,54)})}
const RIG=[[ANN[0],464],[930,486],[790,490],[SC[0]+SC[2]*1.050,484]];
/* banc de pierre au pied du portrait */
const banc=c=>enMarbre(()=>{const x=856,y=452;piece(c,`M${x-58} ${y}L${x-54} ${y-56}L${x+54} ${y-56}L${x+58} ${y}Z`,.36,{r:'marbre',w:4});c.fillStyle=T('marbre',.05);c.fill(B6.ogive(x-26,y,13,42));c.fill(B6.ogive(x+26,y,13,42));piece(c,`M${x-66} ${y-56}L${x-64} ${y-67}L${x+64} ${y-67}L${x+66} ${y-56}Z`,.62,{r:'marbre',w:3});poly(c,[[x-64,y-67],[x+64,y-67],[x+64,y-65],[x-64,y-65]],T('marbre',1,.9));/* creusé par les années : la place où il s'assoit */c.fillStyle=T('marbre',.42);c.beginPath();c.ellipse(x-8,y-66,34,3.400,0,0,Math.PI);c.fill()});
/* ---------- le septième portrait ---------- cadre centré en (0,0), toile 132 x 214 ; il y est jeune, la cape encore bleue */
function toile(c,t,o){const w=66,h=107;c.save();c.beginPath();c.rect(-w,-h,2*w,2*h);c.clip();c.drawImage(F.toile,-w,-h,2*w,2*h);c.translate(17,146);PR.premier(c,0,0,t,{s:.94,cr:'nuit',j:1,sansC:1,vent:.15,h:[-14,-108],lev:.35,a:.06,...o});c.restore();c.save();c.beginPath();c.rect(-w,-h,2*w,2*h);c.clip();c.drawImage(F.vernis,-w,-h,2*w,2*h);c.restore()}
const fondToile=()=>LB.cacheLayer(132,214,c=>{c.fillStyle=lg(c,0,0,0,214,[[0,'#1a2148'],[.5,'#56608a'],[1,'#c9b8a4']]);c.fillRect(0,0,132,214);B(c,null,[0,0,132,214],70,'rgba(255,236,206,.14)',5,-.5,60,12);B(c,null,[0,0,132,214],60,'rgba(14,18,50,.26)',9,-.6,60,14);K4.tour(c,22,206,.62,{side:1,neige:0,R:['#1a2148','#2c3664','#4c5888','#7f88ac','#b9b8c8','#ece2d6','#fff6e4'],Rt:['#1a2148','#2c3664','#4c5888','#7f88ac','#b9b8c8','#ece2d6','#fff6e4'],baie:'#fff6e0'})},{k:3});
const vernis=()=>LB.cacheLayer(132,214,c=>{const r=rn(9);c.strokeStyle='rgba(20,16,30,.2)';c.lineWidth=.6;for(let i=0;i<34;i++){let x=r()*132,y=r()*214;c.beginPath();c.moveTo(x,y);for(let j=0;j<4;j++){x+=(r()-.5)*16;y+=(r()-.5)*16;c.lineTo(x,y)}c.stroke()}const g=c.createRadialGradient(60,90,40,66,107,140);g.addColorStop(0,'rgba(255,230,180,.07)');g.addColorStop(1,'rgba(16,10,26,.55)');c.fillStyle=g;c.fillRect(0,0,132,214);poly(c,[[0,0],[40,0],[0,70]],'rgba(255,255,255,.08)')},{k:3});
function cadre(c,w,h,e,v){/* baguette de laiton moulurée, coins à l'emblème */const V=v||.5;c.fillStyle='rgba(6,8,24,.5)';c.fillRect(-w-e+7,-h-e+9,2*(w+e),2*(h+e));
  for(const [d,k,dv] of [[e,e*.4,0],[e*.6,e*.35,-.2],[e*.25,e*.25,.18]]){const a=w+d,b=h+d,i=w+d-k,j=h+d-k;poly(c,[[-a,-b],[a,-b],[i,-j],[-i,-j]],T('or7',V+dv+.28));poly(c,[[-a,-b],[-i,-j],[-i,j],[-a,b]],T('or7',V+dv+.2));poly(c,[[a,-b],[a,b],[i,j],[i,-j]],T('or7',V+dv-.22));poly(c,[[-a,b],[a,b],[i,j],[-i,j]],T('or7',V+dv-.12))}
  brise(c,[[-w-e,h+e],[-w-e,-h-e],[w+e,-h-e]],T('or7',1,.8),1.200);for(const [X,Y] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const x=X*(w+e*.5),y=Y*(h+e*.5),q=e*.95;piece(c,`M${x-q} ${y}L${x} ${y-q}L${x+q} ${y}L${x} ${y+q}Z`,V+.1,{r:'or7',w:2,t:0});c.fillStyle=T('nuit',.3);c.beginPath();c.arc(x,y,q*.34,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,.8)';c.fillRect(x-q*.2,y-q*.2,q*.14,q*.14)}
  const q=e*1.500;piece(c,`M${-q} ${-h-e}Q${-q*.8} ${-h-e-q*1.300} 0 ${-h-e-q*1.700}Q${q*.8} ${-h-e-q*1.300} ${q} ${-h-e}Z`,V+.06,{r:'or7',w:3});embleme(c,0,-h-e-q*.55,e*.062,.95)}
/* ---------- vivant ---------- */
/* le puits, sous le sceau : une dalle ferrée le ferme (l'Umbryn en sort, docs/decisions/2026-12-23-umbryn-apparence.md). Cuit avec le sol, l'ombre qui filtre est vivante */
function puitsFixe(c){const [x,y,r0,k]=SC,r=r0*.3;c.save();c.translate(x,y);c.scale(1,k);c.fillStyle='#05060f';c.beginPath();c.arc(0,0,r*1.060,0,TAU);c.fill();
  for(let i=0;i<4;i++){const a=i*TAU/4+.5,b=a+TAU/4-.06;const L=[[Math.cos((a+b)/2)*4,Math.sin((a+b)/2)*4]];for(let j=0;j<=8;j++){const q=lp(a+.03,b,j/8);L.push([Math.cos(q)*r*.97,Math.sin(q)*r*.97])}poly(c,L,T('marbre',.24+.06*(i%3)));brise(c,L.slice(1),T('marbre',.7,.6),1.800)}
  for(const a of [.5,2.071]){const dx=Math.cos(a)*r*1.160,dy=Math.sin(a)*r*1.160;for(const [w,v] of [[13,.03],[9,.32],[2.400,.8]])brise(c,[[-dx,-dy],[dx,dy]],T('fer',v),w)}for(const [w,v] of [[12,.03],[8,.42],[2,.9]]){c.strokeStyle=T('fer',v);c.lineWidth=w;c.beginPath();c.arc(0,0,r*.24,0,TAU);c.stroke()}c.restore()}
function puits(c,t,lum,coup){const [x,y,r0,k]=SC,r=r0*.3,f=(1-.75*lum)*(1+.8*(coup||0));/* des filets d'ombre passent par les joints, et se retirent quand la lumière fait le tour */
  for(let i=0;i<9;i++){const a=.5+i*TAU/9+(i%3)*.2,q=r*(.35+.6*((i*5)%7)/7),X=x+Math.cos(a)*q,Y=y+Math.sin(a)*q*k,l=(13+((i*7)%5)*5)*f*(.6+.4*Math.sin(t*.9+i*2));if(l>2)K6.ruban(c,K6.chaineT(X,Y,-1.570+.35*Math.sin(t*.7+i),l,{t,n:9,amp:.6,vit:1.300,ph:i*1.300,curl:.7*(i%2?1:-1)}),2.300,{r:'nuit',v:.02,mou:0,eff:.9})}}
/* longue bannière de l'ordre, blanchie */
const oriflamme=(c,x,y,w,h,t,ph,v)=>{const N=16,X=(u,s)=>x+s*w/2+Math.sin(t*1.250+ph-u*3.400)*12*u*u+u*u*16,q=[];for(let i=0;i<N;i++){const a=i/N,b=(i+1)/N,d=Math.cos(t*1.250+ph-a*3.400)*.16*a;poly(c,[[X(a,-1),y+h*a],[X(a,1),y+h*a],[X(b,1),y+h*b+.7],[X(b,-1),y+h*b+.7]],T('ivoire',v+d));poly(c,[[X(a,-1),y+h*a],[X(a,-.5),y+h*a],[X(b,-.5),y+h*b+.7],[X(b,-1),y+h*b+.7]],T('ivoire',v-.16+d));poly(c,[[X(a,.86),y+h*a],[X(a,1),y+h*a],[X(b,1),y+h*b+.7],[X(b,.86),y+h*b+.7]],T('nuit',.46+d));poly(c,[[X(a,-1),y+h*a],[X(a,-.86),y+h*a],[X(b,-.86),y+h*b+.7],[X(b,-1),y+h*b+.7]],T('nuit',.34+d))}
  const L=[[X(1,-1),y+h],[X(1,1),y+h]];for(let i=4;i>=0;i--){L.push([X(1,-1+i*.5)+(i%2?0:2),y+h+(i%2?5:22-i*3)])}poly(c,L,T('ivoire',v-.12));embleme(c,X(.42,0),y+h*.42,w/22,.62);galon(c,[[x-w*.66,y],[x+w*.66,y]],4,.5,'fer')};
const pulse=t=>K7.pouls(t,1);
/* la lumière sort de l'anneau, suit la rigole et fait le tour du sceau : les places des tours gardées s'éveillent, les autres restent muettes */
const PLA=[['I',1],['II',0],['III',1],['IV',0],['V',0],['VI',.7]];
function sceau(c,t,k){if(k<=0)return;const u=(((t*2.700+1.571)/TAU-.72)%1+1)%1;c.save();c.globalCompositeOperation='screen';for(let i=0;i<8;i++){const v=u*2.600-i*.05;if(v>0&&v<1){const n=v*(RIG.length-1),j=Math.min(RIG.length-2,n|0),p=[lp(RIG[j][0],RIG[j+1][0],n-j),lp(RIG[j][1],RIG[j+1][1],n-j)];LB.da.glow(c,p[0],p[1],20-i,'236,242,255',(.8-i*.09)*k)}}
  const a1=cl((u-.36)/.5),fi=u>.86?1-(u-.86)/.14:1;c.translate(SC[0],SC[1]);c.scale(1,SC[3]);if(a1>0){for(const [w,al] of [[26,.2],[10,.4],[3,.95]]){c.strokeStyle=`rgba(232,240,255,${al*fi*k})`;c.lineWidth=w;for(const g of [-1,1]){c.beginPath();c.arc(0,0,SC[2],0,g*Math.PI*a1,g<0);c.stroke()}}}c.restore();
  PLA.forEach(([n,on],i)=>{const a=i/6*TAU+.52,x=SC[0]+Math.cos(a)*SC[2],y=SC[1]+Math.sin(a)*SC[2]*SC[3],d=Math.abs(((a+Math.PI)%TAU)-Math.PI)/Math.PI,e=on*(.35+.65*(a1>d?fi:0))*k;c.save();c.translate(x,y);c.scale(1,.34);c.fillStyle=T('or7',.1);c.beginPath();c.arc(0,0,13,0,TAU);c.fill();c.fillStyle=T('or7',.66);c.beginPath();c.arc(0,0,11,0,TAU);c.fill();c.fillStyle=on?K7.TE[n][Math.round(1+2*e)]:'#0b0e24';c.beginPath();c.arc(0,0,8,0,TAU);c.fill();c.restore();if(e>.05){LB.da.glow(c,x,y,34,K7.HA[n],.55*e)}})}
/* tout le fond ; o.v : bord du cadre */
function fond(c,t,o){o=o||{};met(c,F.ciel);const d=Math.sin(t*.05)*40;
  c.drawImage(F.n0,-270-70+d*.4,284,1500,250);met(c,F.tours);
  /* fanaux de la Couronne */for(const [x,y,s,n,k] of CO)if(k){const Y=y+12*s-109*s,rp=o.rep?o.rep(x):0,p=Math.min(1,.6+.4*Math.sin(t*1.300+x)*(1-rp)+.4*rp);LB.da.glow(c,x,Y,(40*s+14)*(1+1.600*rp),K7.HA[n],Math.min(1,.85*p+.15*rp));if(rp>.02){for(let i=0;i<2;i++){const q=(1-rp)*46*s*2+i*9;c.strokeStyle=`rgba(${K7.HA[n]},${rp*(.8-.35*i)})`;c.lineWidth=2.200-i;c.beginPath();c.ellipse(x,Y,12+q*1.250,6+q*.6,0,0,TAU);c.stroke()}}c.fillStyle='#fff';c.globalAlpha=.8*p;c.fillRect(x-1.200,Y-3*s,2.400,7*s);c.globalAlpha=1}
  c.drawImage(F.n1,-270+20-d,322,1500,220);D6.vols(c,t,250,214,6,.8);c.drawImage(F.n2,-270-30+d*1.600,362,1500,190);
  /* le son passe sur la mer de nuages : des crêtes claires, qui s'éloignent */for(const e of o.ondes||[])if(e>0&&e<1){const R_=70+e*860,a=Math.pow(1-e,1.300);c.save();c.beginPath();c.rect(-AI,296,1300,130);c.clip();for(const [dr,w,al] of [[0,7,.5],[-10,2.500,.95],[-34,4,.26]]){c.strokeStyle=`rgba(255,250,238,${al*a})`;c.lineWidth=w*(1+e);c.beginPath();c.ellipse(CX,352,Math.max(1,R_+dr),Math.max(1,(R_+dr)*.15),0,0,TAU);c.stroke()}c.restore()}
  oriflamme(c,-6,70,40,170,t,.4,.66)}
function cloch(c,t,o){const a=(o&&o.ba!=null)?o.ba:.011*Math.sin(t*.8);c.save();c.translate(CX,48);c.rotate(a);battant(c,o&&o.bt!=null?o.bt:-a*2.500);c.drawImage(F.cloche,-135,-16,270,280);c.restore()}
function decor(c,t,o){o=o||{};fond(c,t,o);met(c,F.murs);
  /* rais de lune : trois lames obliques dans la poussière */c.save();c.globalCompositeOperation='screen';for(const [x,w,a] of [[CX-172,54,.10],[CX+150,46,.12],[CX+206,20,.09]]){const k=a*(.8+.2*Math.sin(t*.5+x)),g=c.createLinearGradient(0,40,0,520);g.addColorStop(0,'rgba(255,244,226,0)');g.addColorStop(.45,`rgba(255,244,226,${k})`);g.addColorStop(1,'rgba(255,244,226,0)');c.fillStyle=g;const D=(x-CX)*.75;c.beginPath();c.moveTo(x-w*.5,40);c.lineTo(x+w*.5,40);c.lineTo(x+D+w*1.300,520);c.lineTo(x+D-w*1.100,520);c.fill()}c.restore();
  met(c,F.joug);cloch(c,t,o);
  /* le portrait */c.save();c.translate(...PO);if(o.toile!==0)toile(c,t*.8,o.po);c.drawImage(F.cadre,-100,-160,200,300);c.restore();
  met(c,F.sol);/* ombre de la cloche sur les dalles */{const a=(o.ba!=null?o.ba:.011*Math.sin(t*.8))*420;c.fillStyle='rgba(16,18,48,.34)';c.beginPath();c.ellipse(CX-26-a,470,128,22,0,0,TAU);c.fill()}
  {const u=(((t*2.700+1.571)/TAU-.72)%1+1)%1;puits(c,t,(o.sc==null?1:o.sc)*Math.sin(Math.PI*cl((u-.3)/.7)),o.coup)}sceau(c,t,o.sc==null?1:o.sc);if(o.coup>0){c.save();c.globalCompositeOperation='screen';c.translate(SC[0],SC[1]);c.scale(1,SC[3]);for(const [w,al] of [[30,.22],[10,.5],[3,1]]){c.strokeStyle=`rgba(236,242,255,${al*o.coup})`;c.lineWidth=w;c.beginPath();c.arc(0,0,SC[2]*lp(1.500,1,o.coup),0,TAU);c.stroke()}c.restore()}{c.fillStyle='rgba(8,10,28,.45)';c.beginPath();c.ellipse(866,452,82,6,0,0,TAU);c.fill()}c.drawImage(F.banc,770,370,180,90);PR.scelle(c,...ANN);
  oriflamme(c,1046,40,44,210,t,2.100,.46)}
/* premier plan et air */
function avant(c,t){const r=rn(51);for(let i=0;i<44;i++){const x=-AI+((r()*1300+t*(5+r()*9))%1300),y=((r()*H-t*(2+r()*5))%H+H)%H,z=.7+r()*1.700,s=.5+.5*Math.sin(t*(1+r())+i),q=Math.max(0,1-Math.abs(x-CX)/520);c.fillStyle=`rgba(255,248,232,${(.12+.6*q)*s})`;c.fillRect(x+Math.sin(t*.6+i)*9,y,z,z)}
  D6.brume(c,500,34,.1,t*9,'210,215,240',5);D6.vign(c,.46)}
function init(){F.ciel=plein(ciel);F.n0=nue(26,5,.34,250);F.n1=nue(38,8,.28,220);F.n2=nue(54,13,.2,190,560);F.tours=plein(tours);F.murs=plein(murs);F.joug=plein(joug);F.cloche=cloche();F.toile=fondToile();F.vernis=vernis();
  F.cadre=LB.cacheLayer(200,300,c=>{c.translate(100,160);const p=new Path2D();p.rect(-100,-160,200,300);p.rect(-66,-107,132,214);c.clip(p,'evenodd');cadre(c,66,107,15)},{k:2});F.sol=plein(solo);F.banc=LB.cacheLayer(180,90,c=>{c.translate(-770,-370);banc(c)},{k:2})}
return{init,decor,fond,avant,cloch,sceau,cadre,toile,enMarbre,plein,met,oriflamme,embleme,F,CX,GY,AI,LU,ANN,PO,arc,PROF,CO}})();
