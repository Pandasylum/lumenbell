/* ================= C7 · le sommet de la tour, les pièces =================
   Le lointain (lune derrière la grande cloche, mer de nuages nacrée, la Couronne : six tours allumées ou muettes), la cloche et le septième portrait.
   La salle elle-même est dans salle.js : une seule pour tout le chapitre (Kevin, 23 déc. 2026). */
const S7=(()=>{const {R,T,TAU,cl,ez,lp,rn,lg,poly,B,ligne,brise,piece,bz,galon,chaine}=K6,{embleme,TISSU}=K7,W=960,H=540,GY=452,AI=170,F={};
const plein=(f,k)=>LB.cacheLayer(W+2*AI,H,c=>{c.translate(AI,0);f(c)},{jet:true,k:Math.min(LB.dpr,k||1.600)}),met=(c,L,dx,dy)=>c.drawImage(L,-AI+(dx||0),dy||0,W+2*AI,H);
const enMarbre=f=>{const a=R.pierre;R.pierre=R.marbre;f();R.pierre=a};
const LU=[785,214],RL=132,CX=785;                             /* lune, cloche */
/* ---------- lointain ---------- */
function ciel(c){c.fillStyle=lg(c,0,0,0,400,[[0,'#070a22'],[.3,'#141c48'],[.58,'#3a4a82'],[.8,'#8d9cc4'],[1,'#f0e2d2']]);c.fillRect(-AI,0,1300,H);LB.da.stars(c,0,190,280,21,.8);
  /* des voiles de nuages très hauts, sans bord : le ciel n'est jamais un lavis nu */for(const [x,y,w,h,s,a,b,al] of [[-150,40,520,34,71,'64,78,140','30,40,92',.4],[330,86,460,30,72,'92,104,160','44,56,108',.38],[-90,232,560,34,73,'120,136,188','70,84,140',.42],[420,268,420,26,74,'186,190,218','116,128,176',.42],[860,60,360,34,75,'104,112,164','52,62,114',.4],[900,262,330,30,76,'196,196,218','126,136,182',.42],[-160,318,640,30,77,'214,206,214','160,168,200',.45],[380,338,780,28,78,'240,226,216','186,184,206',.45]])LB.vol.nues(c,x,y,w,h,s,a,b,al,1);
  /* la lune éclaire l'air autour d'elle : trois lavis, pas un halo */for(const [q,a] of [[430,.2],[300,.22],[205,.26]]){const g=c.createRadialGradient(LU[0],LU[1],RL*.8,LU[0],LU[1],q);g.addColorStop(0,`rgba(226,226,240,${a})`);g.addColorStop(1,'rgba(226,226,240,0)');c.fillStyle=g;c.fillRect(-AI,0,1300,480)}
  for(const q of [[-60,150,330,40,11],[150,84,260,30,13],[720,120,330,42,17],[640,226,260,30,19],[230,250,300,30,23]])LB.vol.nues(c,q[0]-q[2]*.5,q[1]-q[3],q[2],q[3]*1.3,q[4],'150,160,204','44,57,112',.9,1);
  LB.vol.lune(c,LU[0],LU[1],RL,['#fffaf0','#efe6e0','#c9c6da','#7f86b4'],9)}
/* mer de nuages : rampe nacrée, une nuance sous chaque tour */
const NAC=['#26305f','#4c5890','#8791bd','#c0c1d6','#e9e0de','#fff8ec'];
const HN=40,nue=(z,sd,b,h,larg)=>LB.cacheLayer(1500,h+HN,c=>{/* marge : les crêtes montent au-dessus de la bande */c.translate(0,HN);LB.vol.nuee(c,{w:1500,h,z,R:NAC,seed:sd,b,lx:LU[0]+270,larg:larg||620,dos:2,fond:'#2a3568'});
  c.save();c.globalCompositeOperation='source-atop';for(const [x,rgb,a] of [[120,'255,170,110',.4],[330,'90,215,205',.3],[540,'190,225,120',.26],[850,'150,205,245',.3],[1090,'255,205,190',.3],[1290,'180,130,255',.4]]){const g=c.createRadialGradient(x,h*.25,4,x,h*.25,170);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(x-170,-HN,340,h+HN)}c.restore()},{jet:true,k:1.300});
/* la Couronne : x, pied, échelle, teinte, allumée */
const CO=[[-40,376,.62,'VI',1],[262,358,.5,'I',1],[348,342,.4,'II',0],[568,338,.42,'III',1],[892,344,.44,'V',0],[455,340,.4,'IV',0]];
const tours=c=>{for(const [x,y,s,n,k] of CO){K4.tour(c,x,y+20*s,s,{side:x<LU[0]?1:-1,R:['#141b42','#232d5e','#3d4a80','#6b78a8','#a8b0cd','#e4dfe2','#fff8ec'],Rt:['#101638','#1c2552','#344074','#5c699c','#98a1c4','#d6d3de','#fff6ea'],neige:0,fin:1.500,baie:k?K7.TE[n][3]:'#0c1130'})}
  c.save();c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,250,0,372,[[0,'rgba(150,165,205,.12)'],[1,'rgba(190,195,220,.62)']]);c.fillRect(-AI,150,1300,240);c.restore()};
/* ---------- la chambre ---------- */
/* arc brisé ouvert ; A : demi-largeur, h naissance, s sommet */
const arc=(x,w,yb,yn,ys)=>new Path2D(`M${x-w} ${yb}L${x-w} ${yn}Q${x-w} ${lp(yn,ys,.62)} ${x} ${ys}Q${x+w} ${lp(yn,ys,.62)} ${x+w} ${yn}L${x+w} ${yb}Z`);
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
  for(let i=0;i<15;i++){const a=-1.260+i*.18,X=Math.sin(a)*PROF(196),Y=191+Math.cos(a)*9-9;c.save();c.translate(X,Y);c.scale(Math.cos(a),1);embleme(c,0,1,.5,.62);c.restore()}
  c.restore();
  /* sept noms, et une huitième ligne effacée */for(let i=0;i<8;i++)gravure(c,46+i*13.200,8,i+3,i===7);
  /* bouche : on voit l'intérieur */c.fillStyle='#090a1a';c.beginPath();c.ellipse(0,221,PROF(214)*.94,16,0,0,Math.PI);c.ellipse(0,221,PROF(214)*.94,5,0,Math.PI,0,true);c.fill();
  /* liseré de lune */for(const g of [-1,1]){const L=[];for(let i=1;i<=30;i++){const y=214*i/30;L.push([g*(PROF(y)-1.300),y])}brise(c,L,'rgba(255,248,232,.95)',2.400);brise(c,L.map(q=>[q[0]-g*3,q[1]]),'rgba(214,190,150,.45)',3)}
  c.strokeStyle='rgba(255,240,214,.75)';c.lineWidth=1.600;c.beginPath();c.ellipse(0,214,PROF(214)-1,22,0,.12,Math.PI-.12);c.stroke()},{k:Math.min(LB.dpr,2)*1.200});
/* la cloche est au-dessus de nos yeux : on voit dans sa bouche. L'ellipse sombre s'ouvre sous la lèvre avant ; le battant pend dedans, devant la paroi du fond. son : lueur de 0 à 1 */
/* b : course du battant dans la cloche, de -1 (il touche la lèvre gauche) à 1 (la droite) ; la boule pend à hauteur de la lèvre */
function sonne(c,b,son){b=Math.max(-1,Math.min(1,b));c.drawImage(F.cloche,-135,-16,270,280);const Y=219,X=PROF(214)-3,h=19,E=(d,f0,f1)=>{c.beginPath();c.ellipse(0,Y+d,X,h,0,f0==null?0:f0,f1==null?TAU:f1)};
  c.fillStyle=T('or7',.06);c.beginPath();c.ellipse(0,Y+1.5,X+4,h+4.5,0,0,TAU);c.fill();c.fillStyle=T('or7',.5);c.beginPath();c.ellipse(0,Y,X+3,h+3.2,0,0,TAU);c.fill();
  /* dedans : la paroi du fond prend la lumière du sol */c.save();E(0);c.clip();c.fillStyle=lg(c,0,Y-h,0,Y+h,[[0,'#05050f'],[.45,'#15101c'],[1,'#5a4330']]);c.fillRect(-X,Y-h,2*X,2*h);for(const [d,v,w] of [[-5,.3,2],[-10,.2,1.6]]){c.strokeStyle=T('or7',v);c.lineWidth=w;c.beginPath();c.ellipse(0,Y+d,X*.96,h,0,.1,Math.PI-.1);c.stroke()}if(son>0){c.fillStyle=`rgba(255,246,222,${.4*son})`;c.fillRect(-X,Y-h,2*X,2*h)}c.restore();
  c.strokeStyle=T('or7',.95);c.lineWidth=1.8;E(2,.06,Math.PI-.06);c.stroke();
  /* battant : tige forgée, boule, bout */c.save();/* tout ce qui remonte dans la cloche est caché par la lèvre avant */c.beginPath();c.moveTo(-X-9,Y+80);c.lineTo(-X-9,Y);c.ellipse(0,Y-1.5,X+1,h,0,Math.PI,TAU);c.lineTo(X+9,Y);c.lineTo(X+9,Y+80);c.closePath();c.clip();const LT=1600;c.translate(0,Y+1-LT);c.rotate(-Math.asin(b*(X-19)/LT));c.translate(0,LT-139);const M=lg(c,-5,0,5,0,[[0,T('fer',.72)],[.4,T('fer',.36)],[1,T('fer',.08)]]);poly(c,[[-3.4,60],[3.4,60],[5,130],[-5,130]],M);piece(c,'M-15 139Q-15 124 0 123Q15 124 15 139Q14 153 0 154Q-14 153 -15 139Z',.42,{r:'fer',w:4,n:6});piece(c,'M-5 152L5 152L5 157Q0 160 -5 157Z',.34,{r:'fer',w:1.6});c.fillStyle=T('fer',.98,.85);c.beginPath();c.ellipse(-6,132,3.4,2.3,-.6,0,TAU);c.fill();c.restore();
  /* la lèvre avant repasse sur la tige */c.lineCap='butt';for(const [d,v,w] of [[-1.4,.08,6],[-1.6,.56,4],[-3,.96,1.3]]){c.strokeStyle=T('or7',v);c.lineWidth=w;E(d,Math.PI+.03,TAU-.03);c.stroke()}}
/* ---------- le septième portrait ---------- cadre centré en (0,0), toile 132 x 214 ; il y est jeune, la cape encore bleue */
function toile(c,t,o){const w=66,h=107;c.save();c.beginPath();c.rect(-w,-h,2*w,2*h);c.clip();c.drawImage(F.toile,-w,-h,2*w,2*h);c.translate(17,146);PR.premier(c,0,0,t,{s:.94,cr:'nuit',j:1,sansC:1,vent:.15,h:[-14,-108],lev:.35,a:.06,mn:1,...o});c.restore();c.save();c.beginPath();c.rect(-w,-h,2*w,2*h);c.clip();c.drawImage(F.vernis,-w,-h,2*w,2*h);c.restore()}
const fondToile=()=>LB.cacheLayer(132,214,c=>{c.fillStyle=lg(c,0,0,0,214,[[0,'#1a2148'],[.5,'#56608a'],[1,'#c9b8a4']]);c.fillRect(0,0,132,214);B(c,null,[0,0,132,214],70,'rgba(255,236,206,.14)',5,-.5,60,12);B(c,null,[0,0,132,214],60,'rgba(14,18,50,.26)',9,-.6,60,14);K4.tour(c,22,206,.62,{side:1,neige:0,R:['#1a2148','#2c3664','#4c5888','#7f88ac','#b9b8c8','#ece2d6','#fff6e4'],Rt:['#1a2148','#2c3664','#4c5888','#7f88ac','#b9b8c8','#ece2d6','#fff6e4'],baie:'#fff6e0'})},{k:3});
const vernis=()=>LB.cacheLayer(132,214,c=>{const r=rn(9);c.strokeStyle='rgba(20,16,30,.2)';c.lineWidth=.6;for(let i=0;i<34;i++){let x=r()*132,y=r()*214;c.beginPath();c.moveTo(x,y);for(let j=0;j<4;j++){x+=(r()-.5)*16;y+=(r()-.5)*16;c.lineTo(x,y)}c.stroke()}const g=c.createRadialGradient(60,90,40,66,107,140);g.addColorStop(0,'rgba(255,230,180,.07)');g.addColorStop(1,'rgba(16,10,26,.55)');c.fillStyle=g;c.fillRect(0,0,132,214);poly(c,[[0,0],[40,0],[0,70]],'rgba(255,255,255,.08)')},{k:3});
/* le cadre des tableaux, d'un seul tenant, ciselé dans le laiton (LB.joyau) : ses moulures font le tour des quatre chatons des coins et de celui du bas, et montent autour de l'écusson. (0,0) le milieu de la toile, w et h ses demi-côtés, e la largeur. tons : la pierre de la tour, en bas */
const CADRES={};function cadre(c,w,h,e,v,om,tons){if(om!==0){/* son ombre sur le mur, jamais sur la toile */c.save();const q=new Path2D();q.rect(-w-e-20,-h-e-20,2*(w+e)+60,2*(h+e)+60);q.rect(-w,-h,2*w,2*h);c.clip(q,'evenodd');c.fillStyle='rgba(6,8,24,.5)';c.fillRect(-w-e+7,-h-e+9,2*(w+e),2*(h+e));c.restore()}
  const W=w+e/2,H=h+e/2,RC=e*.94,RB=e*.9,q=e*1.36,R=e*2.3,y0=-h-e*.9,max=(a,b,k)=>{const u=Math.max(0,k-Math.abs(a-b));return Math.max(a,b)+u*u/(4*k)},
   boss=(x,y)=>Math.max(RC-Math.hypot(Math.abs(x)-W,Math.abs(y)-H),RB-Math.hypot(x,y-H)),
   ogive=(x,y)=>y>y0?(y<-h?q-Math.abs(x):-99):R-Math.hypot(Math.abs(x)+R-q,y-y0),
   ext=(x,y)=>{const k=e-Math.max(Math.abs(x)-w,Math.abs(y)-h);return max(max(k,boss(x,y),2.6),y<-h?ogive(x,y):-99,2.6)},int=(x,y)=>max(Math.max(Math.abs(x)-w,Math.abs(y)-h),boss(x,y),2.2),
   /* le signe de l'ordre, en relief au fond de l'écusson */SG=[[-5,8],[-7,-6],[0,-14],[7,-6],[5,8]].map(p=>[p[0]*.94,p[1]*.94+y0-e*.2]),seg=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=cl(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy));return Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t)},
   signe=(x,y)=>{let d=99;for(let i=0;i<5;i++)d=Math.min(d,seg(x,y,SG[i],SG[(i+1)%5]));return Math.min(d,seg(x,y,[0,y0-e*.2-5],[0,y0-e*.2+2.6])+.35)},
   haut=(x,y)=>{const o=ext(x,y),i=int(x,y);let z=o<2.6?o*.8:o<3.7?2.1:o<4.4?.9:1.5;if(i<3.4)z=Math.min(z,i<2.2?i*.62:i<2.8?1.36:.85);if(o>4.4&&y<-h-e*.3){const g=ogive(x,y);if(g>4.6){z-=1.5*cl((g-4.6)/.9);const s=signe(x,y);if(s<1.9)z+=Math.min(2.2,.5+(1.9-s)*1.25)*cl((1.9-s)*3)}}return z},
   o={T:V=>T('or7',V),v:v||.55,k:2,sd:5,bord:(x,y)=>Math.min(ext(x,y),int(x,y)),haut,/* le fond de l'écusson, patiné */fonce:(x,y)=>y<-h-e*.3&&ogive(x,y)>5.2&&signe(x,y)>1.9?.17:0,bout:(x,y)=>Math.abs(x)/w>Math.abs(y)/h?Math.floor(y/23+40.3)+(x>0?60:0):Math.floor(x/21+30.4)+(y>0?90:120)},
   P=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([X,Y],i)=>({x:X*W,y:Y*H,r:e*.45,tons:'saphir',sd:21+i*7})),cle=[w,h,e,v].join();
  let L=CADRES[cle];if(!L){const lx=2*(w+e+8),ly=2*(h+e)+40;L=CADRES[cle]=document.createElement('canvas');L.width=lx*3;L.height=ly*3;const g=L.getContext('2d');g.scale(3,3);g.translate(lx/2,h+e+34);LB.joyau.cisele(g,Object.assign({x:-lx/2,y:-h-e-34,l:lx,h:ly,pierres:P},o));L.lx=lx;L.ly=ly}
  c.drawImage(L,-L.lx/2,-h-e-34,L.lx,L.ly);
  LB.joyau.cisele(c,Object.assign({x:-20,y:H-16,l:40,h:32,pierres:[{x:0,y:H,r:e*.44,tons:tons||'quartz',sd:5,n:7}]},o))}
/* ---------- vivant ---------- */
/* longue bannière de l'ordre, blanchie */
/* la lanterne des drapeaux : cadre fin, mèche haute, elle se lit de loin */
const FANAL={l:[TISSU.l[0],[[[0,-7],[0,4.5]],0]]};
/* une seule silhouette, du haut aux pointes déchirées : plis, liserés et ombres la suivent d'un trait, sans tranche */
const oriflamme=(c,x,y,w,h,t,ph,v)=>{const X=(u,s)=>x+s*w/2+Math.sin(t*1.250+ph-u*3.400)*12*u*u+u*u*16,Y=u=>y+h*u,BAS=1+24/h,N=26,
    onde=u=>Math.cos(t*1.250+ph-u*3.400)*Math.min(1,u),pd=u=>.12*Math.sin(t*1.250+ph-u*3.400)*Math.min(1,u),
    bord=(f,a,b)=>{const P=[];for(let i=0;i<=N;i++){const u=a+(b-a)*i/N;P.push([X(u,f(u)),Y(u)])}return P},
    pan=(f,g,col)=>poly(c,bord(f,0,BAS).concat(bord(g,0,BAS).reverse()),col),
    ton=(r,k)=>lg(c,0,y,0,Y(BAS),Array.from({length:9},(_,i)=>[i/8,T(r,k+onde(BAS*i/8)*.16)])),
    DE=[[1,10],[.5,5],[0,16],[-.5,5],[-1,22]],PL_=[[-.62,-.2,.13],[.2,.52,.1]];
  c.save();c.beginPath();const S=bord(()=>1,0,1+DE[0][1]/h).concat(DE.slice(1,4).map(([s,d])=>[X(1+d/h,s),Y(1+d/h)]),bord(()=>-1,0,1+DE[4][1]/h).reverse());S.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip();
  pan(()=>-1.1,()=>1.1,ton('ivoire',v));pan(()=>-1.1,()=>-.5,ton('ivoire',v-.16));
  /* deux plis souples, qui vont jusqu'aux pointes */for(const [a,b,o] of PL_)pan(u=>a+pd(u),u=>b+pd(u)-.1*u,`rgba(40,40,84,${o})`);
  pan(()=>.86,()=>1.1,ton('nuit',.46));pan(()=>-1.1,()=>-.86,ton('nuit',.34));c.restore();
  /* l'emblème tissé dedans : il suit la même onde que l'étoffe */
  {const k=w/22;LB.tisse(c,FANAL,(a,b)=>{const u=.42+b*k/h,s=a*k*2/w,d=pd(u);let l=onde(u)*.3;for(const [p,q,o] of PL_)if(s>p+d&&s<q+d-.1*u)l-=o*1.3;return[X(u,s),Y(u),l]},{...TISSU,w:1.3*k})}galon(c,[[x-w*.66,y],[x+w*.66,y]],4,.5,'fer')};
/* tout le fond ; o.v : bord du cadre */
function fond(c,t,o){o=o||{};met(c,F.ciel);const d=Math.sin(t*.05)*40;
  c.drawImage(F.n0,-270-70+d*.4,284-HN,1500,250+HN);met(c,F.tours);
  /* fanaux de la Couronne */for(const [x,y,s,n,k] of CO)if(k){const Y=y+12*s-109*s,rp=o.rep?o.rep(x):0,p=Math.min(1,.6+.4*Math.sin(t*1.300+x)*(1-rp)+.4*rp);LB.da.glow(c,x,Y,(40*s+14)*(1+1.600*rp),K7.HA[n],Math.min(1,.85*p+.15*rp));if(rp>.02){for(let i=0;i<2;i++){const q=(1-rp)*46*s*2+i*9;c.strokeStyle=`rgba(${K7.HA[n]},${rp*(.8-.35*i)})`;c.lineWidth=2.200-i;c.beginPath();c.ellipse(x,Y,12+q*1.250,6+q*.6,0,0,TAU);c.stroke()}}c.fillStyle='#fff';c.globalAlpha=.8*p;c.fillRect(x-1.200,Y-3*s,2.400,7*s);c.globalAlpha=1}
  c.drawImage(F.n1,-270+20-d,322-HN,1500,220+HN);D6.vols(c,t,250,214,6,.8);c.drawImage(F.n2,-270-30+d*1.600,362-HN,1500,190+HN);
  /* le son passe sur la mer de nuages : des crêtes claires, qui s'éloignent */for(const e of o.ondes||[])if(e>0&&e<1){const R_=70+e*860,a=Math.pow(1-e,1.300);c.save();c.beginPath();c.rect(-AI,296,1300,130);c.clip();for(const [dr,w,al] of [[0,7,.5],[-10,2.500,.95],[-34,4,.26]]){c.strokeStyle=`rgba(255,250,238,${al*a})`;c.lineWidth=w*(1+e);c.beginPath();c.ellipse(CX,352,Math.max(1,R_+dr),Math.max(1,(R_+dr)*.15),0,0,TAU);c.stroke()}c.restore()}}
/* premier plan et air */
function avant(c,t){const r=rn(51);for(let i=0;i<44;i++){const x=-AI+((r()*1300+t*(5+r()*9))%1300),y=((r()*H-t*(2+r()*5))%H+H)%H,z=.7+r()*1.700,s=.5+.5*Math.sin(t*(1+r())+i),q=Math.max(0,1-Math.abs(x-CX)/520);c.fillStyle=`rgba(255,248,232,${(.12+.6*q)*s})`;c.fillRect(x+Math.sin(t*.6+i)*9,y,z,z)}
  D6.brume(c,500,34,.1,t*9,'210,215,240',5)}
function init(){F.ciel=plein(ciel);F.haut=LB.cacheLayer(1300,142,c=>{c.fillStyle=lg(c,0,0,0,142,[[0,'#04061a'],[1,'#070a22']]);c.fillRect(0,0,1300,142);const r=rn(6);for(let i=0;i<60;i++){c.fillStyle=`rgba(255,250,236,${.2+.5*r()})`;c.fillRect(r()*1300,r()*142,1.3,1.3)}/* le halo de la lune continue ici */for(const [q,a] of [[430,.2],[300,.22],[205,.26]]){const g=c.createRadialGradient(LU[0]+AI,LU[1]+140,RL*.8,LU[0]+AI,LU[1]+140,q);g.addColorStop(0,`rgba(226,226,240,${a})`);g.addColorStop(1,'rgba(226,226,240,0)');c.fillStyle=g;c.fillRect(0,0,1300,142)}});
  F.n0=nue(26,5,.34,250);F.n1=nue(38,8,.28,220);F.n2=nue(54,13,.2,190,560);F.tours=plein(tours);F.cloche=cloche();F.toile=fondToile();F.vernis=vernis();
  F.cadre=LB.cacheLayer(200,300,c=>{c.translate(100,160);cadre(c,66,107,15,null,0)/* son ombre est peinte sur le mur, dans salle.js */},{k:2});}
return{init,fond,avant,sonne,cadre,toile,enMarbre,plein,met,oriflamme,F,CX,LU,arc,CO}})();
