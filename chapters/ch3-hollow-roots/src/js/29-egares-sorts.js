/* ---------- SO : sorts, contres, rages et vortex de la phase I (planche validée docs/planches/c3-egares.html). Mêmes gestes, mêmes instants, mêmes trajets qu'avant ; dessin seul.
   Règle commune : rien n'apparaît d'un coup. Chaque sort naît du corps du lanceur et reste d'un seul tenant jusqu'à l'impact ; chaque contre part de la lanterne (ou de ce que le joueur a esquivé) et y reste relié. Pièces cuites par EG (ensemble LB.mem « c3-eg2 »). ---------- */
const SO=(()=>{const {vol,trait,plein,BOIS,membre,cr,sm,cl,mix,pose}=EG,FX_=LB.fx;
const ME=new WeakMap(),me=o=>{let m=ME.get(o);if(!m)ME.set(o,m={});return m};
/* pièce cuite posée : netteté calée sur l'écran, par demi-cran */
const rs=()=>Math.ceil(ctxMain.canvas.width/W*1.25*2)/2;
function spr(c,key,box,fn,x,y,rot,sx,sy,al){if(al!=null&&al<=0)return;const h=HZ;HZ=0;EG.ctx(c,rs());c.save();if(al!=null)c.globalAlpha*=al;c.translate(x,y);if(rot)c.rotate(rot);c.scale(sx,sy==null?sx:sy);pose(key,box,fn);c.restore();HZ=h}
const hex=(a,b,u)=>{u=cl(u);const q=k=>Math.round(mix(parseInt(a.slice(k,k+2),16),parseInt(b.slice(k,k+2),16),u)).toString(16).padStart(2,'0');return'#'+q(1)+q(3)+q(5)};
const BR=['#8e4a12','#e08a24','#ffc65a','#fff2c0'],brule=(P,u)=>u<=0?P:P.map((c,i)=>hex(c,BR[i],u));
/* tons des rubans : écorce, épine, flamme */
const TR={bois:[[15,'#0f1510',1],[10,'#2b2015',.86],[5,'#5f4b30',.6],[1.6,'#d6d6a0',.42]],epine:[[10,'#1a1d10',1],[6,'#5a5338',.85],[2.6,'#d9ee7e',.6]],
  flam:[[6,'#b5521a',1],[4.2,'#ffae2a',.9],[2,'#fff0b8',.7]],fort:[[13,'#a83c1c',1],[9,'#f2a43a',.82],[4.4,'#fff0b8',.58]],fin:[[4,'#c9701c',1],[2.2,'#ffe08a',.75]]};
const traj=(a,m,b)=>[v=>(1-v)*(1-v)*a[0]+2*(1-v)*v*m[0]+v*v*b[0],v=>(1-v)*(1-v)*a[1]+2*(1-v)*v*m[1]+v*v*b[1]];
/* flammèche de la matière commune : son cœur devant, sa pointe qui traîne derrière le mouvement */
function goutte(c,x,y,an,r,a){if(a<=0||r<.3)return;const o=c.globalAlpha;c.globalAlpha=o*a*Math.min(1,r/1.2);LB.matiere.flammeche(c,x,y,an+Math.PI,r*4.6,r*7,TN);c.globalAlpha=o}
/* ruban du jeu dont la tête finit en goutte de feu (quand aucun projectile ne la porte) */
function feu(px,py,v0,v1,z,t,T){if(z<.06||v1-v0<.02)return;FX_.ruban(X,px,py,v0,v1,z,t,T);const a=Math.max(0,v1-.02),b=Math.min(1,v1+.001);goutte(X,px(v1),py(v1),Math.atan2(py(b)-py(a),px(b)-px(a)),T[0][0]*z*.74,1)}
const OND_F=['#e8952a','#fff0b8'];
/* onde de lumière : un anneau en croissant qui s'amincit en s'ouvrant (jamais un cercle nu) */
function onde(c,x,y,r,k,u,al){if(u<=0||u>=1)return;const R=r*ez(u),g=c.globalAlpha;c.globalAlpha=g*(al==null?1:al);LB.fx.onde(c,x,y,R,R*k,u,Math.min(20,r*.2)+3,OND_F,r);c.globalAlpha=g}
/* choc : traits effilés qui jaillissent puis se retirent par la queue */
function rayons(c,p,u,R,n,seed,cols){if(u<=0||u>=1)return;LB.matiere.rais(c,p[0],p[1],R*sm((u-.22)/.78),R*ez(cl(u*1.6)),n,seed*.7,R*.09*(1-u),cols)}
/* braises qui retombent ou montent */
function braisesV(c,p,u,n,R,seed,up,sol){if(u<=0||u>=1)return;const q=rndS(seed+9),G=[];if(LB.lowMem)n>>=1;for(let i=0;i<n;i++){const a=q()*TAU,v=R*(.35+q()),f=ez(cl(u*1.15)),x=p[0]+Math.cos(a)*v*f+Math.sin(u*7+i)*5*u,y=Math.min(sol==null?1e9:sol-2,p[1]+Math.sin(a)*v*f*.8+(up?-70*u*u*(1+q()):150*u*u*q())),r=(1.2+q()*2.4)*(1-u);G.push([x,y,r*1.15,i+u*9])}LB.matiere.grains(c,'or',G,.9,Math.min(1,(1-u)*2))}
/* coup au but sur un égaré : un seul grand geste de lumière */
function frappe(c,p,v,R,seed,sol,nu){if(v<0)return;LB.matiere.boom(c,p[0],p[1],v,R*.95,{ton:'or',bord:'feu',dur:.54,seed:3+seed%7,ne:0,sansF:1});braisesV(c,p,v/1.1,26,R*1.25,seed,true,sol)}

/* ===== les pièces cuites ===== */
/* plaque d'écorce : vraie planche arrachée au tronc, bouts déchirés, longs sillons, mousse, fente de sève */
const PLQ='M-43 -8 L-37 -14 L-41 -19 L-28 -23 L-24 -20 L-8 -25 L6 -22 L20 -25 L31 -20 L39 -21 L36 -13 L45 -7 L38 -1 L43 8 L34 12 L37 18 L22 20 L10 24 L-6 21 L-20 25 L-29 19 L-38 21 L-36 11 L-44 5 L-38 -1Z',BXP=[-52,-34,104,68];
const plqE=c=>vol(c,PLQ,BOIS,{s:9,l:5,r:2,ra:.85,wa:.5,det:c=>{for(const [d,w]of[['M-40 -13 C-20 -18 8 -12 40 -15',2.6],['M-38 -3 C-18 -9 10 0 42 -5',3.2],['M-41 7 C-16 2 14 11 40 6',3],['M-36 16 C-14 11 10 18 34 14',2.4]]){trait(c,d,BOIS[0],w,.9);trait(c,d,BOIS[3],w*.42,.0)}
  for(const d of['M-39 -15.4 C-20 -20.4 8 -14.4 39 -17.4','M-37 -5.8 C-18 -11.8 10 -2.8 41 -7.8','M-40 4.2 C-16 -.8 14 8.2 39 3.2','M-35 13.6 C-14 8.6 10 15.6 33 11.6'])trait(c,d,BOIS[3],1.3,.85);
  for(const [x,y]of[[-24,-9],[4,-6],[22,2],[-10,9],[14,13],[-28,12]])trait(c,'M'+x+' '+y+' l3 5',BOIS[0],1.6,.8);
  plein(c,'M-42 -20 C-30 -26 -18 -22 -14 -17 C-18 -11 -26 -13 -30 -9 C-36 -8 -42 -12 -42 -20Z','#33482a');plein(c,'M-39 -20 C-31 -24 -22 -21 -18 -18 C-24 -15 -30 -16 -36 -14Z','#5a7843');plein(c,'M20 14 C26 10 34 11 36 16 C32 21 22 21 20 14Z','#33482a')}});
const plqI=c=>vol(c,PLQ,['#4a3a22','#7c6540','#b09563','#d8c08c'],{s:10,l:5,r:1.8,ra:.9,det:c=>{for(const d of['M-38 -12 C-14 -8 14 -14 40 -10','M-40 0 C-14 4 12 -2 42 2','M-37 11 C-12 14 14 8 38 11'])trait(c,d,'#7c6540',1.8,.8)}});
const plqS=c=>plein(c,PLQ,'#1a120a');
const plqV=c=>EG.seve(c,[[-32,3],[-12,-3],[10,4],[34,-4]],()=>25,[[.04,.42,0],[.55,.92,.1]],5,BOIS);
/* la plaque tourne sur sa longueur : face d'écorce, tranche, face pâle */
function plaque(c,x,y,rot,s,ph,k,al){const C=Math.cos(ph),Q=Math.sin(ph),e=6*Math.abs(Q)*s,sg=C>=0?1:-1,h=Math.max(.09,Math.abs(C));c.save();if(al!=null)c.globalAlpha*=al;c.translate(x,y);c.rotate(rot);for(const z of[1,.5])spr(c,'plS',BXP,plqS,0,e*z*(Q*sg>=0?1:-1),0,s,h*s);if(C>=0){spr(c,'plE',BXP,plqE,0,0,0,s,h*s);if(k>0)spr(c,'plV',BXP,plqV,0,0,0,s,h*s,k)}else spr(c,'plI',BXP,plqI,0,0,0,s,h*s);c.restore()}
const plqF=c=>plein(c,PLQ,'#7c6540');
/* les doigts qui passent devant la plaque et la tiennent par le bas */
const DGT=[[-13,29,-15,18,-11,7],[-4,31,-5,18,-2,4],[5,30,6,18,8,6],[15,30,19,23,20,14]];
function doigts(c,k,a){if(a<=0)return;const P=EG.PEAU[EG.N9[k%9].peau];for(const [x0,y0,x1,y1,x2,y2]of DGT){const u=mix(.35,1,a);membre(c,cr([[x0,y0],[x1,mix(y0,y1,u)],[mix(x1,x2,u),mix(y0,y2,u)]],5),v=>{const w=3.4*(1-.72*v*v);return[w,w]},[P[0],P[1],P[2],P[3]],{r:.9})}}
const ECL=['M-15 -4 L-6 -9 L4 -7 L16 -3 L8 1 L12 5 L-2 7 L-12 5 L-8 0Z','M-12 -7 L2 -9 L13 -2 L6 3 L-3 8 L-10 4 L-14 0Z','M-18 -2 L-4 -5 L18 -3 L5 1 L10 4 L-8 4Z'];
const BXC=[-24,-14,48,28],eclat=j=>c=>vol(c,ECL[j],j===1?['#4a3a22','#7c6540','#b09563','#d8c08c']:BOIS,{s:4,l:2.4,r:1.3,ra:.8,det:c=>{trait(c,'M-10 -1 L10 0',j===1?'#7c6540':BOIS[0],1.3,.8)}});
/* épine : corne de ronce, moignon arraché, goutte de sève ; la même en braise pour le contre */
const COR='M-19 -8 C-6 -10 7 -8.4 18 -3 C26 1 32 7 37 14 C28 10 19 7.6 8 7.4 C-3 7.2 -11 8 -19 8.4 C-16 3 -16 -3 -19 -8Z',MOI='M-15 -9 C-20 -12 -26 -11 -29 -6 L-26 -3 L-31 1 L-26 4 L-28 8.6 C-24 12 -18 11.6 -14 9 C-11.6 4 -11.6 -4 -15 -9Z',BXE=[-42,-20,86,44];
const epi=c=>{vol(c,COR,['#5a5338','#9b9068','#d2c69c','#f4ecce'],{s:5,l:2.2,r:1.3,ra:.9,wa:.5,det:c=>{trait(c,'M-14 -1 C0 -1.6 14 0 26 7','#8f8662',1.3,.8);trait(c,'M-14 3.4 C-4 3 6 3.4 16 5','#5a5338',1.1,.6)}});vol(c,MOI,BOIS,{s:4,l:2.4,r:1.4,ra:.8,det:c=>{trait(c,'M-27 -5 L-15 -5 M-27 3 L-14 2',BOIS[0],1.4,.8)}});plein(c,'M24 .4 C30 4.6 34 10 37 14 C32 11.6 27 9.8 22 8.8 C25 6 25.6 3 24 .4Z',VE[2]);plein(c,'M30.6 6.4 C33.4 9 35.6 12 37 14 C34 12.4 31.4 11.4 29.6 10.8Z',VE[3])};
/* rendue : la même épine, corne et bois gardés, que la lumière traverse par ses veines et par la pointe */
const epiA=c=>{vol(c,COR,['#7a4418','#c08a3c','#f0cd84','#fff4d2'],{s:5,l:2.6,r:1.5,ra:.9,wa:.5,det:c=>{trait(c,'M-17 -3 C-4 -4.4 10 -2 25 7','#fff0b8',1.5,.95);trait(c,'M-16 3.8 C-4 3 8 3.8 20 6.6','#ffbe55',1.7,.9);trait(c,'M-8 -7 C2 -7.4 12 -5 19 -1','#8a4a18',1.1,.55)}});vol(c,MOI,['#3a1c0c','#6b3416','#a86428','#f2b45a'],{s:4,l:2.2,r:1.3,ra:.8,det:c=>{trait(c,'M-27 -5 L-15 -5 M-27 3 L-14 2','#ffcf7a',1.4,.85)}});plein(c,'M22 -.6 C29 3.6 34 9.6 37 14 C31 11 24 8.6 17 7.8Z','#fffbea')};
const epine=(c,x,y,an,s,al,am)=>{const f=Math.cos(an)<0?-1:1;c.save();c.translate(x,y);c.rotate(an);c.scale(1,f);const u=am===true?1:am||0;if(u<1)spr(c,'ep',BXE,epi,0,0,0,s,s,al);if(u>0)spr(c,'epA',BXE,epiA,0,0,0,s,s,(al==null?1:al)*u);c.restore()};
/* rose : trois couronnes de pétales en volume, cœur roulé, sépales ; fanée, la même en brun */
const RO=[['#7d5a5c','#b08e8c','#e2cbbf','#f8eee4'],['#8a4e58','#b56e78','#dc9aa0','#f3c9c6']],ROF=[['#2e231a','#4d3b2c','#6d5844','#8f7a60'],['#33211a','#523628','#71503c','#94705a']],BXR=[-24,-24,48,48];
const petale='M0 1 C-8 -2 -11 -12 -5 -17 C-2 -19 2 -19 5 -17 C11 -12 8 -2 0 1Z';
const BXT=[-9,-20,18,22],petP=c=>vol(c,petale,RO[0],{s:4,l:2.4,r:1,w:0}),petR=c=>vol(c,petale,RO[1],{s:4,l:2.4,r:1,w:0}),petF=c=>vol(c,petale,ROF[0],{s:4,l:2.4,r:1,w:0});
const rose=F=>c=>{const R=F?ROF:RO,S_=F?['#1f1a10','#3a3220','#57492e','#75643f']:['#1a2c14','#2f4a22','#4f7a34','#7ba352'];
  for(let i=0;i<5;i++){c.save();c.rotate(i*TAU/5+.6);vol(c,'M0 0 C-4 -8 -3 -15 0 -22 C3 -15 4 -8 0 0Z',S_,{s:2,l:1.2,r:.8});c.restore()}
  for(let i=0;i<5;i++){c.save();c.rotate(i*TAU/5+(F?.1:0));c.scale(1,F?.86:1);vol(c,petale,R[0],{s:4,l:2.4,r:1.1,ra:.7,w:0});c.restore()}
  for(let i=0;i<5;i++){c.save();c.rotate(i*TAU/5+.62);c.scale(.68,.68);vol(c,petale,[R[0][0],R[1][1],R[1][2],R[1][3]],{s:4,l:3,r:1.2,ra:.6,w:0});c.restore()}
  c.fillStyle=R[1][1];c.beginPath();c.arc(0,0,4.6,0,TAU);c.fill();trait(c,'M-3 1 C-3 -4 4 -4 3 1 C2 4 -1 3 -1 1',R[1][0],1.4);trait(c,'M-3.4 -1.4 C-2 -4 2 -4 3 -2',R[1][3],1)};
const roseV=(c,x,y,rot,s,w,al)=>{w=cl(w||0);if(s<=0)return;if(w<1)spr(c,'ro',BXR,rose(0),x,y,rot,s,s,(al==null?1:al)*(w>0?1-sm((w-.4)/.6):1));if(w>0)spr(c,'roF',BXR,rose(1),x,y,rot,s,s,(al==null?1:al)*sm(w/.6))};
/* bouton de rose qui s'ouvre dans la main */
function eclot(c,x,y,rot,s,g){if(g<=0)return;const o=sm((g-.35)/.65),b=1-sm((g-.45)/.4);if(b>0)spr(c,'bo',[-12,-26,24,32],c=>{vol(c,'M0 3 C-9 0 -9 -11 0 -21 C9 -11 9 0 0 3Z',RO[1],{s:4,l:2.4,r:1.2,w:0,det:c=>trait(c,'M-2 1 C-4 -8 1 -14 2 -18',RO[1][0],1.2,.8)});vol(c,'M0 4 C-8 2 -9 -5 -7 -10 C-3 -7 -1 -4 0 0 C2 -4 4 -7 7 -10 C9 -5 8 2 0 4Z',['#1a2c14','#2f4a22','#4f7a34','#7ba352'],{s:2,l:1.4,r:.9})},x,y,-.5,s*sm(g/.45)*.95,null,b);if(o>0)roseV(c,x,y,rot-(1-o)*2.2,s*(.35+.65*o),0,cl(o*2.5))}
const feuille=j=>c=>vol(c,'M0 0 C3 -8 12 -11 21 -5 C15 3 6 5 0 0Z',j?['#12201a','#203427','#4a6638','#7a9654']:['#0e1a14','#1b2a22','#34493a','#587050'],{s:3,l:1.6,r:1,ra:.8,det:c=>trait(c,'M1 0 C7 -4 13 -5 19 -5','#12201a',.9,.7)});
const piquant=c=>vol(c,'M-5 1 C-3 -5 -1 -12 7 -18 C5 -9 6 -3 5 1Z',['#5a5338','#8f8662','#c9bd94','#efe6c6'],{s:2.4,l:1.4,r:.9,ra:.8});

/* ===== lianes et ronces : une corde en volume, un brin qui s'enroule, feuilles et piquants ===== */
const LI=['#0e1109','#1d2413','#37431f','#5c6d33'],LS=['#120d07','#2a2014','#4a3a24','#6e5a3a'];
function corde(c,pts,w0,w1,P,o){o=o||{};if(pts.length<2)return;const Z=pts.length<9?cr(pts,3):pts,g=c.globalAlpha,hz=HZ;HZ=0;membre(c,Z,u=>{const w=(w0+(w1-w0)*u)/2;return[w,w]},P,{r:o.r==null?1.2:o.r,f:o.f});
  /* le second brin : il passe devant, puis derrière */
  if(!o.nu){c.lineCap='round';c.lineJoin='round';for(const [k,col]of[[.42,P[0]],[.24,P[3]]]){c.strokeStyle=col;c.beginPath();const n=Z.length;let up=false;for(let i=0;i<n;i++){const a=Z[Math.max(0,i-1)],b=Z[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,ph=i*.95,q=Math.sin(ph),w=(w0+(w1-w0)*i/(n-1))*.5*q;if(Math.cos(ph)<-.15){up=false;continue}const x=Z[i][0]-dy/l*w,y=Z[i][1]+dx/l*w;up?c.lineTo(x,y):c.moveTo(x,y);up=true}c.lineWidth=Math.max(.8,(w0+w1)*.5*k);c.stroke()}}
  if(o.feu!==false){let acc=0,n=0;for(let i=1;i<Z.length-1;i++){const a=Z[i-1],b=Z[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);acc+=L;if(acc<(o.pas||24))continue;acc=0;n++;const an=Math.atan2(b[1]-a[1],b[0]-a[0]),sd=n%2?1:-1;if(n%3)spr(c,'pq',[-10,-22,24,28],piquant,b[0]+Math.sin(an)*w0*.3*sd,b[1]-Math.cos(an)*w0*.3*sd,an+(sd>0?0:Math.PI),(o.fs||.62)*(sd>0?1:-1),o.fs||.62,o.am?0:null);else spr(c,'fe'+(n%2),[-4,-15,30,24],feuille(n%2),b[0],b[1],an+(sd>0?-.7:.9)+Math.sin(TN*3+n)*.08,o.fs?o.fs*1.25:.8,(o.fs?o.fs*1.25:.8)*(sd>0?1:-1),P===LS?.6:null)}}
  HZ=hz;c.globalAlpha=g}
/* anneau du lasso : l'arrière d'abord, l'avant ensuite, épaisseur selon la profondeur */
function anneau(c,C,rx,ry,ph,t){const N=26,pt=a=>[C[0]+Math.cos(a)*rx,C[1]+Math.sin(a)*ry+Math.sin(a*2+t*9)*1.6];for(const f of[1,0]){const P=[];for(let i=0;i<=N/2+1;i++){const a=(f?Math.PI:0)+(i-.5)/(N/2)*Math.PI;P.push(pt(a))}corde(c,P,f?6:8.4,f?6:8.4,LI,{f:f&&ry<rx,fs:.6})}
  return pt(ph)}
const liana=(c,pts,al,dry)=>{c.save();if(al!=null)c.globalAlpha*=al;corde(c,pts,8.4,7,dry?LS:LI);c.restore()};
/* tige de la ronce en colimaçon : volume, fil du bois, piquants cuits ; elle s'embrase de bas en haut au contre */
const vineS=(P0,w0,w1,front,burn)=>{if(P0.length>1)LB.matiere.ronce(X,P0,w0*.5,{seed:Math.abs(Math.round(P0[0][0]*.3+P0.length))%60,chaud:burn>.5?burn-.35:0,w1:Math.max(.5,w1*.5),nu2:1,ton:['#0d0d07','#262210','#49411f','#756a37','#a59a5e','#dcd6a2']})};
/* impact sur la garde : traits effilés, éclats de la matière du sort */
const impactV=(c,p,d,cols,seed)=>{if(d<0)return;rayons(c,p,d/.34,62,11,seed,[cols[0],'#fffbea']);if(d<.14)LB.matiere.lueur(c,p[0],p[1],46,'255,240,196',.9*(1-d/.14));eclats(c,p[0],p[1],d,16,cols,240,seed,HYF+4)};
const slabBits=(c,x0,y0,d,seed,al)=>{const r=rndS(seed);for(let i=0;i<8;i++){const vx=(r()-.3)*210,vy=-90-r()*170,sol=HYF+6-(i%4)*2,g=700,T1=(-vy+Math.sqrt(vy*vy+4*g*(sol-y0)))/(2*g),q=d-T1,vb=60+r()*50,Tb=vb/g;let gx,gy,rot=r()*6,w=9*(i%2?1:-1);
    if(q<0){gx=x0+vx*d;gy=y0+vy*d+g*d*d;rot+=d*w}else{const e=Math.min(q,Tb);gx=x0+vx*T1+vx*.35*e;gy=sol-vb*e+g*e*e;rot=mix(rot+T1*w,Math.round((rot+T1*w)/Math.PI)*Math.PI+(r()-.5)*.3,sm(q/Tb))}
    spr(c,'ec'+(i%3),BXC,eclat(i%3),gx,gy,rot,.7+r()*.6,null,al)}};

/* ===== écorce : une plaque se décolle de son avant-bras, monte dans la main, qui se referme dessus ===== */
const armeP=(i,o)=>{const s=SL[i].s*SZ[i]*EKH,q=EG.sq(i,Object.assign({},EXT[i],o),TN),Q=p=>[SL[i].x+EKX*s+(o&&o.dx||0)+s*p[0],SL[i].y+s*p[1]];return{sn:Q(q.sn),en:Q(q.en),hn:Q(q.hn),s}};
/* elle part de derrière : tant qu'elle n'a pas dépassé un égaré plus proche que son lanceur, elle se dessine dans son dos (drawBoss, dos = 1), puis devant */
const auDos=(i,x,q)=>IDS.some(k=>(SL[k].y>SL[i].y||SL[k].s>SL[i].s&&q>.2)&&x>SL[k].x-84*SL[k].s),ecY=(th,t)=>{const i=th.src;return t>th.ti-.8*P1.ecorce.vol?Math.min(...IDS.filter(k=>SL[k].s>SL[i].s).map(k=>SL[k].y-.5),SL[i].y+.5):SL[i].y+.5};
const drawEcorce=(th,t,ov,dos)=>{const A=th.ti,i=th.src,d=t-A,m=me(th),L=A-P1.ecorce.vol;dos=!!dos;
  if(t>L-.73&&t<L){const a=armeP(i,ov[i]||{}),H=handW(i,ov[i]||{},TN),hp=[H[0]+4,H[1]-15],u0=t-(L-.73),rot=-.16+Math.sin(t*3)*.05*(1-sm((t-L+.3)/.3))+.5*sm((t-L+.2)/.2),S1=.95;m.h=hp;m.r=rot;if(auDos(i,hp[0])===dos){
    /* la plaque entière se décolle de l'avant-bras, glisse jusqu'à la paume en se redressant ; sa tranche de bois frais dessous ; jamais devant le visage */
    const q=sm(u0/.6),b=Math.sin(q*Math.PI*.5),x0=mix(a.en[0],a.hn[0],.45),y0=mix(a.en[1],a.hn[1],.45),r0=Math.atan2(a.hn[1]-a.en[1],a.hn[0]-a.en[0])+Math.PI,h=mix(.42,1,b),sz=S1*mix(.62,1,b),e=5*(1-q)+1.5;
    X.save();X.globalAlpha*=sm(u0/.1);X.translate(mix(x0,hp[0],q)-20*Math.sin(q*Math.PI),mix(y0,hp[1],q));X.rotate(mix(r0>Math.PI?r0-Math.PI*2:r0,rot,q));for(const z of[1,.5])spr(X,'plF',BXP,plqF,0,e*z,0,sz,h*sz);spr(X,'plE',BXP,plqE,0,0,0,sz,h*sz);X.restore();
    {const g=sm((u0-.54)/.12);if(g>0){X.save();X.translate(hp[0],hp[1]);X.rotate(rot);X.scale(a.s,a.s);EG.ctx(X,rs());const h=HZ;HZ=0;doigts(X,i,g);HZ=h;X.restore()}}
    const v=sm((u0-.5)/.22);if(v>0){X.save();X.translate(hp[0],hp[1]);X.rotate(rot);spr(X,'plV',BXP,plqV,0,0,0,S1,S1,v*(.75+.25*Math.sin(t*20)));X.restore()}
    /* poussière d'écorce qui tombe du dos */
    const r=rndS(((A*10)|0)+7);for(let n=0;n<(LB.lowMem?4:9);n++){const s0=r()*.4,z=(u0-s0)/.55,x=a.sn[0]+(16+r()*52)*a.s,y=a.sn[1]+r()*50*a.s;if(z>0&&z<1){X.save();X.globalAlpha*=1-z;X.translate(x+(r()-.3)*22*z,y+110*z*z);X.rotate(z*6+n);X.fillStyle=n%2?'#5f4b30':'#3f301e';X.fillRect(-3,-1.4,6,2.8);X.restore()}else{r()}}}}
  if(t>=L&&t<A){const h0=th.h0||(th.h0=(()=>{/* la main telle qu'elle est quand elle lâche : la pose elle-même */const z=L-.02,o=bossOv(z);elan(z,o);const H0=handW(i,o[i]||{},z);return[H0[0]+4,H0[1]-15]})()),q=(t-L)/P1.ecorce.vol,ei=q*q*.35+q*.65,mm=[lerp(h0[0],PIMP[0],i===3?.5:.12),Math.min(h0[1],PIMP[1])-(i===3?70:270)]/* celui qui lance de derrière lance en cloche, par-dessus la tête du premier */,[fx,fy]=traj(h0,mm,PIMP),[x1,y1]=versLui(th,t,[fx(ei),fy(ei)]),/* la main l'emmène au début du geste, puis la lâche */lz=1,HM=lz<1?handW(i,ov[i]||{},TN):null,x=HM?mix(HM[0]+4,x1,lz):x1,y=HM?Math.min(y1,mix(HM[1]-15,y1,lz)):y1;/* jamais plus bas que l'arc : la main redescend sans elle */
    if(auDos(i,h0[0],q)===dos){FX_.ruban(X,fx,fy,Math.max(0,ei-.5),ei,sm(q*5),t*.6,TR.bois);
    const r=rndS(((A*10)|0)+3);for(let n=0;n<(LB.lowMem?3:7);n++){const v=ei-.08-n*.06;if(v<0)break;const w=(r()-.5)*24*(ei-v)*4;X.save();X.globalAlpha*=1-n/8;X.translate(fx(v),fy(v)+w+30*(ei-v));X.rotate(t*9+n*2);X.fillStyle=n%2?'#b09563':'#5f4b30';X.fillRect(-4+n*.3,-1.6,8-n*.6,3.2);X.restore()}}
    if(auDos(i,x,q)===dos)plaque(X,x,y,(m.r==null?.34:m.r)*(1-q)-9.28*q,.95+.12*Math.sin(q*Math.PI),.75*Math.sin(q*Math.PI*3),1)/* elle tournoie à plat et penche, jamais par la tranche : on la lit tout du long */}
  if(dos)return;
  if(th.res==='ok'&&d>=0){shieldHit(X,d);impactV(X,PIMP,d,[VE[3],BK[2],BK[3],VE[2]],11);slabBits(X,PIMP[0],PIMP[1],d,7,(d<2?1:Math.max(0,1-(d-2)/.5))*fadeOf(th,t))}
  if(th.res==='miss'&&d>=0){if(d<HITG){const p=hitGlide(PIMP,d);plaque(X,p[0],p[1],-9.28-d*12,.95,.75*Math.sin(d*12),1)}missFx(X,PIMP,d,[VE[3],BK[2],'#c33'],12);if(d>=HITG)slabBits(X,HITV[0],HITV[1],d-HITG,9,Math.max(0,1-(d-1.2)/.5)*fadeOf(th,t))}};

/* la rose touchée rend son épine : elle sort de son cœur au moment où les pétales volent, recule en tournant, se cale pointe vers lui, puis part. Même objet, même endroit, sans temps mort */
const dard=(th,t)=>{const Z=P1.roses.rose,u=t-th.t0,D=th.ti-Z.dard-th.t0,Q=[HXF+Z.arme[0],HYF+Z.arme[1]],vise=Math.atan2(PIMP[1]-Q[1],PIMP[0]-Q[0]),R=[Q[0]-Math.cos(vise)*Z.recul,Q[1]-Math.sin(vise)*Z.recul];if(u<0)return;
  const [bx,by]=traj(PIMP,[PIMP[0]+58,PIMP[1]-130],Q),part=v=>1-Math.pow(1-cl(v/Z.sort),2.2),vol_=v=>{const q=cl((v-D)/Z.dard);return q*(.45+.55*q)};
  const ou=v=>{if(v>=D){const e=vol_(v);return[lerp(R[0],PIMP[0],e),lerp(R[1],PIMP[1],e),vise,1.5]}
    const e=part(v),r=sm((v-Z.sort)/Math.max(.05,D-Z.sort));return[bx(e)+(R[0]-Q[0])*r,by(e)+(R[1]-Q[1])*r,vise+TAU*1.25*(1-e)+(v>=Z.sort?Math.sin(v*70)*.035:0),1.5*(.35+.65*sm(v/.16))]};
  const pied=v=>{const [x,y,a,s]=ou(v);return[x-Math.cos(a)*24*s,y-Math.sin(a)*24*s,a,s]},[x,y,a,s]=ou(u),bp=pied(u);
  if(u<Z.sort){const e=part(u);FX_.ruban(X,bx,by,Math.max(0,e-.45),e,.9*(1-u/Z.sort*.6),t,TR.epine)}else if(u>=D){const e=vol_(u);FX_.ruban(X,v=>lerp(R[0],PIMP[0],v),v=>lerp(R[1],PIMP[1],v),Math.max(0,e-.5),e,sm((u-D)/.06),t,TR.epine)}
  /* la corolle reste au pied de l'épine et se défait pétale à pétale pendant qu'elle vise */
  for(let i=0;i<7;i++){const n=i%2?'peR':'pe',fn=i%2?petR:petP,g0=Z.petale[0]+i*Z.petale[1],g=u-g0,o=(i-3)*.42;if(g<0)spr(X,n,BXT,fn,bp[0]+Math.cos(a)*7,bp[1]+Math.sin(a)*7,a-Math.PI/2+o,.92*s*.8);
    else if(g<.75){const b=pied(g0),d=b[2]+Math.PI+o;spr(X,n,BXT,fn,b[0]+Math.cos(d)*46*(1-Math.exp(-g*4))+Math.sin(g*8+i)*6,b[1]+Math.sin(d)*30*(1-Math.exp(-g*4))+22*g+130*g*g,d+g*6*(i%2?1:-1),.85,.85*(.3+.7*Math.abs(Math.cos(g*7+i))),1-cl((g-.45)/.3))}}
  epine(X,x,y,a,s);
  /* la sève perle à la pointe pendant qu'elle vise */const w=u<D?sm((u-Z.sort*.7)/.2):0,f=Math.cos(a)<0?-1:1;if(w>0){const px=x+Math.cos(a)*36*s-Math.sin(a)*14*s*f,py=y+Math.sin(a)*36*s+Math.cos(a)*14*s*f;X.fillStyle=VE[3];X.beginPath();X.arc(px,py,3.6*w,0,TAU);X.fill();X.fillStyle='#fdffe4';X.beginPath();X.arc(px,py,1.7*w,0,TAU);X.fill()}};
/* ===== épine et rose : une goutte de sève monte dans le bras ; dans la paume, elle durcit en épine ou s'ouvre en rose ===== */
const drawThorn=(th,t,ov)=>{const A=th.ti,d=t-A,k=th.k,sd=((A*10)|0)%97,m=me(th);
  if(k==='back'){if(d<0)dard(th,t)}
  else{const L=A-.55;
    if(Math.max(t,th.pause||0)>L-.8&&t<L){const T=Math.max(t,th.pause||0),o=ov[th.src]||{},a=armeP(th.src,o),H=handW(th.src,o,TN),dn=Math.atan2(PIMP[1]-H[1],PIMP[0]-H[0]);m.h=[H[0]-9,H[1]-11];
      const u=(T-(L-.8))/.48;if(u<1){/* la sève monte de l'épaule à la main */const Z=EG.ligne(a.sn,a.en,a.hn,.34),n=Z.length-1,at=v=>{v=cl(v)*n;const i=Math.min(n-1,v|0);return lp2(Z[i],Z[i+1],v-i)},e=sm(u),e0=Math.max(0,e-.34);X.save();X.lineCap='round';for(const [w,col]of[[5.5,'#26380f'],[3,VE[2]],[1.2,VE[3]]]){X.strokeStyle=col;X.lineWidth=w;X.beginPath();for(let n=0;n<=6;n++){const p=at(mix(e0,e,n/6));n?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1])}X.stroke()}const h=at(e);X.fillStyle=VE[3];X.beginPath();X.arc(h[0],h[1],3.4,0,TAU);X.fill();X.restore()}
      const g=cl((T-(L-.38))/.36);if(g>0){if(k==='thorn'){const e=1-Math.pow(1-g,2.4),r=1+.12*Math.sin(cl((g-.6)/.4)*Math.PI);X.save();X.translate(m.h[0]+16*(1-e),m.h[1]);X.rotate(dn);X.scale(1,-1);spr(X,'ep',BXE,epi,-10*(1-e),0,0,1.4*e*r,1.4*Math.pow(e,.55)*r);X.restore();m.a=dn}else eclot(X,m.h[0],m.h[1]+6*(1-g),t*.9,1.5,g)}}
    const h0=m.h||(()=>{const H=handW(th.src,{raise:1,reach:0},TN);return[H[0]-10,H[1]-12]})();
    if(t>=L&&t<A){const q=(t-L)/.55;
      if(k==='thorn'){const fx=v=>lerp(h0[0],PIMP[0],v),fy=v=>lerp(h0[1],PIMP[1],v)-Math.sin(v*Math.PI)*30,a1=Math.atan2(fy(Math.min(1,q+.03))-fy(Math.max(0,q-.03)),fx(Math.min(1,q+.03))-fx(Math.max(0,q-.03)));
        FX_.ruban(X,fx,fy,Math.max(0,q-.34),q,sm(q*7),t,TR.epine);const a=m.a==null?a1:m.a+Math.atan2(Math.sin(a1-m.a),Math.cos(a1-m.a))*sm(q*5);epine(X,...versLui(th,t,[fx(q),fy(q)]),a,1.4)}
      else if(!(th.res==='err'&&t>=th.okT)){const f=v=>[lerp(h0[0],PIMP[0],v),lerp(h0[1],PIMP[1],v)-Math.sin(v*Math.PI)*50+Math.sin(v*Math.PI*3)*10];
        for(let j=1;j<6;j++){const v=q-j*.075;if(v<0)break;const p=f(v);spr(X,'pe',BXT,petP,p[0]+Math.sin(t*6+j*2)*6,p[1]+j*3.4+Math.cos(t*5+j)*4,t*5+j*1.9,.62-j*.05,(.62-j*.05)*(.35+.65*Math.abs(Math.cos(t*4+j))),1-j/7)}
        const p=f(q);roseV(X,p[0],p[1],t*2.4,1.5,0,1)}}
    if(k==='rose'&&th.res==='err'&&t>=th.okT){const q=clp((th.okT-L)/.55,0,1);roseBurst(X,[lerp(h0[0],PIMP[0],q),lerp(h0[1],PIMP[1],q)-Math.sin(q*Math.PI)*50],t-th.okT,sd);return}
    if(k==='rose'&&d>=0){if(th.res==='ok'&&d<1.35){/* laissée passer : elle glisse au-delà de lui, fane et tombe d'un seul mouvement */const p0=[PIMP[0],PIMP[1]],vx=(PIMP[0]-h0[0])/.55,q=1-Math.exp(-d*3.2),x=p0[0]+vx/3.2*q*.9,y=Math.min(HYF+2,p0[1]+10*d+95*d*d);roseV(X,x,y,A*2.4+t*2.4-(t-A)*1.2,1.5*(1-.12*cl(d)),cl((d-.1)/.5),1-cl((d-.95)/.4));for(let i=0;i<5;i++){const z=d-.2-i*.09;if(z<0||z>.9)continue;spr(X,'peF',BXT,petF,x+20+i*9-30*z+Math.sin(z*7+i)*8,Math.min(HYF+3,y-12+40*z+70*z*z),z*5+i,.6,.6*(.3+.7*Math.abs(Math.cos(z*5+i))),1-cl((z-.5)/.4))}}
      return}}
  if(d<0)return;
  if(th.res==='ok'){shieldHit(X,d);impactV(X,PIMP,d,[VE[3],BK[2],BK[3]],21+sd);const [land,an]=thornLand(th),q=cl(d/.45),p=bz2(PIMP,[PIMP[0]+34,PIMP[1]-74],land,q),c=cfxOf(th.ser,'shards'),e=d-.45,viv=e>0&&e<.6?-Math.abs(Math.sin(e*13))*Math.exp(-e*8):0,al=(c&&t>=c.t0?0:1)*fadeOf(th,t);   /* elle retombe de tout son long, rebondit une fois, reste couchée sur son ombre */
    if(q>.5&&al>0){X.save();X.globalAlpha*=al*sm(cl((q-.5)/.5));X.fillStyle='rgba(8,24,34,.42)';X.beginPath();X.ellipse(land[0]+4,land[1]+17,42,4.6,0,0,TAU);X.fill();X.restore()}
    epine(X,p[0],p[1]+9*viv,lerp(Math.PI,an-TAU,q)+.16*viv,1.3,al)}
  else if(th.res==='miss'){if(d<HITG){const p=hitGlide(PIMP,d);epine(X,p[0],p[1],Math.PI,1.4)}missFx(X,PIMP,d,[VE[3],'#c33'],22)}};
/* rose bloquée : elle s'ouvre et se défait en pétales qui tournent */
const roseBurst=(c,p,d,seed)=>{if(d<0||d>1.4)return;shieldHit(c,d);rayons(c,p,d/.4,70,12,seed,['#e2a9a8','#fff4ec']);if(d<.16)roseV(c,p[0],p[1],TN*2.4,1.5+d*5,0,1-d/.16);const r=rndS(seed*13+7);for(let i=0;i<20;i++){const a=i/20*TAU+r()*.3,v=120+r()*170,f=(1-Math.exp(-d*4))/4*1.9,x=p[0]+Math.cos(a)*v*f+Math.sin(d*5+i)*9*d,y=Math.min(HYF+4,p[1]+Math.sin(a)*v*f*.8+70*d*d*(1+r()));spr(c,'pe'+(i%3?'':'R'),BXT,i%3?petP:petR,x,y,a+d*7*(i%2?1:-1),.5+r()*.35,(.5)*(.3+.7*Math.abs(Math.cos(d*8+i))),1-cl((d-.75)/.6))}};

/* ===== liane : elle se déroule du poing, tourne au-dessus de lui, part et se referme ; tombée, elle garde sa forme ===== */
const drawLiane=(th,t,ov)=>{const A=th.ti,H=handW(th.src,ov[th.src]||{},TN),d=t-A,m=me(th),L=A-.5,h=[H[0]-2,H[1]-2];
  if(t>A-1.55&&t<L){const g=ez(cl((t-(A-1.55))/.42)),C=[H[0]+8,H[1]-10-34*g],ph=t*13,rx=62*g,ry=17*g;m.C=C;
    if(g>.04){const kn=[C[0]+Math.cos(ph)*rx,C[1]+Math.sin(ph)*ry],dev=Math.sin(ph)<0,brin=()=>corde(X,cr([h,[lerp(h[0],kn[0],.35)+Math.cos(ph-.9)*14*g,lerp(h[1],kn[1],.6)],kn],5),6.5,7.5,LI,{feu:false});if(dev)brin();anneau(X,C,rx,ry,ph,t);if(!dev)brin();
      /* le sillage du nœud */X.save();X.lineCap='round';for(let j=0;j<7;j++){const a=ph-.12-j*.13;X.globalAlpha=.5*(1-j/7)*g;X.strokeStyle='#d6d6a0';X.lineWidth=2.6-j*.3;X.beginPath();X.ellipse(C[0],C[1],rx+7,ry+3,0,a-.12,a);X.stroke()}X.restore()}}
  if(t>=L&&t<A){const q=(t-L)/.5,qq=q*q*.3+q*.7,C0=m.C||[H[0]+8,H[1]-44],mm=[lerp(C0[0],PIMP[0],.5),Math.min(C0[1],PIMP[1])-80],C=bz2(C0,mm,PIMP,qq),rx=lerp(62,24,sm(q)),ry=lerp(17,50,sm(q)),rope=[];
    for(let i=0;i<=14;i++){const u=i/14;rope.push([lerp(h[0],C[0]+rx*.9,u),lerp(h[1],C[1],u)+Math.sin(u*Math.PI)*34*(1-q)+Math.sin(u*9-t*22)*9*(1-q)*u*(1-u)*4])}
    corde(X,rope,6.5,8,LI,{fs:.6});anneau(X,C,rx,ry,t*13,t)}
  if(th.res==='ok'&&d>=0&&d<.45){shieldHit(X,d);impactV(X,PIMP,d,[VE[3],'#5f8a2a',BK[2]],61);const q=d/.45,P0=lianePath(th),rope=[];for(let i=0;i<=16;i++){const u=i/16,z=u*12,n=Math.min(11,z|0),g=lp2(P0[n],P0[n+1],z-n),air=[lerp(PIMP[0]-8+30*Math.sin(u*9)*(1-u),H[0],u),lerp(PIMP[1],H[1],u)+Math.sin(u*Math.PI)*30],f=cl(q*1.35-u*.3),e=f*f;rope.push([lerp(air[0],g[0],ez(f)),lerp(air[1],g[1],e)-Math.sin(f*Math.PI)*8])}corde(X,rope,8.2,7,LI)}
  if(th.res==='miss'&&d>=0&&d<1){const g=hitGlide(PIMP,d),q=cl(d/HITG),rx=lerp(24,29*(1-d*.14),q),ry=lerp(50,11,q);X.save();X.globalAlpha*=1-cl((d-.75)/.25);for(const y of[-14,8,28])anneau(X,[g[0],g[1]+y*q+6],rx*(1-(y+14)*.002),ry,t*4,t);X.restore()}};
const drawLianeR=(th,t)=>{if(th.res==='skip'||!th.par||th.par.res!=='ok')return;const A=th.ti,d=t-A,P0=lianePath(th.par),H=handW(th.src,{},TN),foot=[HXF+70,HYF-34],E=P0[P0.length-1];
  /* le bout reste dans sa main dès qu'il la ramasse */
  const ram=sm((t-(A-.8))/.3)*(1-sm((d-.15)/.4)),end=lp2(E,[H[0],H[1]],ram);
  if(t>A-.8&&t<A-.45){const k=(t-(A-.8))/.35,pts=P0.map((p,i)=>{const u=i/12,w=lerp(p[1],lerp(P0[0][1],end[1],Math.pow(u,2.6)),ram);return[lerp(p[0],end[0],Math.pow(u,6)),w+Math.sin(t*46-i*1.1)*3.4*k*(1-u*.6)]});corde(X,pts,8.4,7,LI);
    /* la sève court vers le bout : le signal */X.save();X.lineCap='round';const f=(k*1.4)%1,n=12*(1-f);X.strokeStyle=VE[3];X.lineWidth=2.4;X.globalAlpha*=k;X.beginPath();for(let j=0;j<=5;j++){const z=cl((n-j*.45)/12)*11.99,i=z|0,p=lp2(pts[i],pts[i+1]||pts[i],z-i);j?X.lineTo(p[0],p[1]-1):X.moveTo(p[0],p[1]-1)}X.stroke();X.restore();for(let i=0;i<3;i++)spr(X,'fe'+(i%2),[-4,-15,30,24],feuille(i%2),pts[i*3+1][0],pts[i*3+1][1]-8*k-Math.abs(Math.sin(t*30+i))*5*k,t*4+i,.6,.6,k*.8)}
  const tire=(tip,b,lp)=>{const pts=[],mm=[lerp(tip[0],b[0],.45),lerp(tip[1],b[1],.45)+18*lp];for(let i=0;i<=14;i++)pts.push(bz2(tip,mm,b,i/14));return pts};
  if(t>=A-.45&&t<A){const q=(t-(A-.45))/.45,e=q*q,fx=v=>lerp(P0[0][0],foot[0],v*v),fy=v=>lerp(P0[0][1],foot[1],v*v)-Math.sin(v*Math.PI)*30;corde(X,tire([fx(q),fy(q)],end,1-e),8.6,7,LI);
    /* elle rase la mousse : feuilles et terre soulevées */const r=rndS(((A*10)|0)+5);for(let i=0;i<(LB.lowMem?5:12);i++){const s0=r()*.8,z=(q-s0)/.35,x=fx(s0)+r()*60,v=r();if(z>0&&z<1){X.save();X.globalAlpha*=1-z;X.translate(x+14*z,HYF+5-50*v*z+60*z*z);X.rotate(z*7+i);X.fillStyle=i%3?'#34493a':'#5f4b30';X.beginPath();X.ellipse(0,0,4.4,2,0,0,TAU);X.fill();X.restore()}}}
  if(d>=0&&th.res==='ok'){shieldHit(X,d);impactV(X,foot,d,[VE[3],'#5f8a2a',BK[2]],63);if(d<.5){const q=cl(d/.24),e=ez(q),pts=tire(foot,end,0).map((p,i)=>{const u=i/14,z=u*12,n=Math.min(11,z|0),g=lp2(P0[n],P0[n+1],z-n);return[lerp(p[0],g[0],e),lerp(p[1],g[1],q*q)-Math.sin(q*Math.PI)*26*(1-u)]});corde(X,pts,8.6,7,LI)}}
  if(d>=0&&th.res==='miss'&&d<1){impactV(X,foot,d,[VE[3],'#c33'],64);X.save();X.globalAlpha*=1-cl((d-.6)/.4);const g=ez(cl(d/.14));for(const y of[0,12])anneau(X,[lerp(foot[0],foot[0]-42,g),foot[1]+18*g+y*g],lerp(8,25,g),lerp(3,8,g),t*4,t);X.restore()}};

/* ronce du Semis : trois tiges en volume */
const ronce=(c,x,y,h,ph,seed,burn)=>{if(h<=0)return;const r=rndS(seed),X0=X;X=c;c.save();c.translate(x,y);
  for(let k=0;k<5;k++){const mx_=(k-2)*13,s=(4+(k*37%5))*Math.min(1,h*2.5);c.fillStyle='#1c2114';c.beginPath();c.ellipse(mx_,2,s*1.3,s*.7,0,0,TAU);c.fill();c.fillStyle='#2e3520';c.beginPath();c.ellipse(mx_-1,1-s*.2,s*.8,s*.34,0,0,TAU);c.fill()}
  for(let k=0;k<3;k++){const sd=k-1,H=(118+r()*34)*(1-Math.abs(sd)*.22)*h,bend=(sd*26-10+(r()-.5)*10)*(.6+.4*h),cu=sd>0?1:-1,a=[sd*9,2],m=[sd*14+bend*.2-14,-H*.5],e=[bend+Math.sin(ph+k)*3,-H],P3=[];for(let i=0;i<=10;i++)P3.push(bz2(a,m,e,i/10));P3.push([e[0]+cu*12*h,e[1]-2*h],[e[0]+cu*22*h,e[1]+14*h]);LB.matiere.ronce(c,P3,12-Math.abs(sd)*2.5,{seed:k+3,chaud:burn>.5?burn-.35:0})}
  c.restore();X=X0};

/* ===== les contres ===== */
/* cloche de lumière : bronze doré, gorge, anse, battant qui suit */
const clo=c=>{const G=['#8e4a12','#d08322','#ffbe4a','#fff0b8'];vol(c,'M-9 -2 C-9 -14 9 -14 9 -2 L4 0 C4 -8 -4 -8 -4 0Z',G,{s:2.4,l:1.6,r:1,ra:.4});vol(c,'M-14 0 C-24 8 -28 26 -31 46 C-33 62 -40 72 -50 82 C-34 90 34 90 50 82 C40 72 33 62 31 46 C28 26 24 8 14 0 C6 -4 -6 -4 -14 0Z',G,{s:15,l:9,r:2,ra:.35,wa:0,det:c=>{for(const [d,w,q]of[['M-30 44 C-12 51 12 51 30 44',3,1],['M-32 50 C-12 57 12 57 32 50',1.6,0],['M-26 18 C-10 24 10 24 26 18',2,1],['M-46 78 C-22 87 22 87 46 78',3,0]])trait(c,d,G[q],w,.9);trait(c,'M-17 8 C-22 26 -24 44 -32 66','#fffbea',5,.85);plein(c,'M0 22 C5 28 7 31 6 35 C5 39 -5 39 -6 35 C-7 31 -3 29 0 22Z',G[0],.7)}});c.fillStyle='#7a3c0e';c.beginPath();c.ellipse(0,84,42,4.4,0,0,TAU);c.fill()};
function cloche(c,x,y,s,al,rot,jig,bat){if(al<=0)return;c.save();c.globalAlpha*=al;c.translate(x,y);c.rotate(rot||0);c.save();c.rotate((bat||0));c.fillStyle='#ffd97a';c.strokeStyle='#d08322';c.lineWidth=3*s;c.beginPath();c.moveTo(0,60*s);c.lineTo(0,88*s);c.stroke();c.beginPath();c.arc(0,93*s,7*s,0,TAU);c.fill();c.restore();spr(c,'clo',[-58,-24,116,120],clo,0,0,0,s*(1+(jig||0)),s*(1-(jig||0)*.6));c.restore()}
const srcOK=(ser,f)=>{const o=ser.th.filter(x=>x.res==='ok'&&f(x));return o.length?o[o.length-1]:null};
const CTR={
  fin(){},r1(u,L){GC3.egares.devant(X,u,TN,L,CTN.meche(L))},   /* rage 1 : la voûte leur retombe dessus (29-contres-rage.js) */   /* dernier assaut : son contre est la cinématique de fin (drawEnd) */
  bell(u,L,ser){const th=srcOK(ser,x=>x.k==='ecorce'),src=th?th.src:LD,tb=TOWER,T0=chest(src),top=[T0[0],T0[1]-236],by=T0[1]-120;
    /* la lueur file de la lanterne à la cloche de la tour, qui balance */
    const q=cl(u/.15);if(u<.3){const [fx,fy]=traj(L,[lerp(L[0],tb[0],.35),Math.min(L[1],tb[1])-70],tb);const a=sm(q),b=sm(cl((u-.09)/.17));FX_.ruban(X,fx,fy,b*.98,a,1,TN,TR.fort);if(q<1)goutte(X,fx(a),fy(a),Math.atan2(fy(a)-fy(Math.max(0,a-.03)),fx(a)-fx(Math.max(0,a-.03))),6,1)}
    if(u>.12){onde(X,tb[0],tb[1],54,1,(u-.12)/.55,.9);onde(X,tb[0],tb[1],54,1,(u-.3)/.55,.6);rayons(X,tb,(u-.12)/.3,34,9,5,['#f2a43a','#fffbea'])}
    /* son double d'or s'en détache, glisse au-dessus de l'égaré, puis tombe */
    if(u>.12){const g=cl((u-.12)/.18),e=sm(g),fall=cl((u-.3)/(KI-.3)),f2=fall*fall,md=[lerp(tb[0],top[0],.5),Math.min(tb[1],top[1])-46],p=bz2([tb[0],tb[1]-10],md,top,e),y=u<KI?lerp(p[1],by,f2):by,x=p[0],s=lerp(.34,1.25,e),v=u-KI,al=u<KI?cl((u-.12)/.05):1-sm((v-.32)/.34),dir=x<0?0:Math.sign(top[0]-tb[0]);
      if(g<1){const [fx,fy]=traj([tb[0],tb[1]+20],md,[top[0],top[1]+60]);FX_.ruban(X,fx,fy,Math.max(0,e-.45),e*.96,1.5,TN,TR.fort)}
      else if(fall>0&&fall<1)for(const o of[-34,0,34])FX_.ruban(X,()=>x+o,z=>lerp(top[1]-20,y+20,z),Math.max(0,.55-fall*.4),1,.7*fall,TN+o,TR.fin);
      const osc=v>0?Math.sin(v*26)*Math.exp(-v*3.4):0;cloche(X,x,y-(v>.3?26*sm((v-.3)/.4):0),s,al,(g<1?-.42*Math.sin(g*Math.PI)*dir:.0)+osc*.16,v>0?Math.sin(v*70)*.05*Math.exp(-v*5)+.16*Math.exp(-v*24):-.05*fall,-osc*.7+(g<1?.5*Math.sin(g*Math.PI)*dir:0));
      if(v>=0){const c=[T0[0],by+96];frappe(X,c,v,120,17,SL[src].y,1);for(let i=0;i<2;i++)onde(X,T0[0],by+100,190,.2,(v-i*.16)/.65,.9);if(v>.32)braisesV(X,[T0[0],by+46],(v-.32)/.8,22,80,29,true);eclats(X,T0[0],T0[1],v,14,[AMB[2],BOIS[2],AMB[1],BOIS[3]],300,17,SL[src].y)}}},
  shards(u,L,ser){const K=okOf(ser,x=>x.k==='thorn'||x.k==='back').map(th=>{const [p,an]=thornLand(th);return[p,an-TAU,th.src]});
    K.forEach(([p,an,src],i)=>{const T0=chest(src),at=[L[0],L[1]];
      /* une étincelle de la lanterne sur chaque épine plantée : elle prend, se soulève, pointe vers son lanceur */
      if(u<.12){const [fx,fy]=traj(at,[lerp(at[0],p[0],.5),at[1]-26],[p[0],p[1]-10]),q=sm(u/.1);FX_.ruban(X,fx,fy,Math.max(0,q-.4),q,.8,TN,TR.fin)}
      const br=sm((u-.06)/.1),rise=ez(cl((u-.05)/.15)),st=[p[0]+10*rise,p[1]-44*rise-i*7*rise],a2=Math.atan2(T0[1]-st[1]-70,T0[0]-st[0]),D0=((a2-an)%TAU+TAU*1.5)%TAU-Math.PI,L0=.2+i*.022,mm=[lerp(st[0],T0[0],.45),Math.min(st[1],T0[1])-62-i*18],[fx,fy]=traj(st,mm,T0);
      if(u<L0){epine(X,st[0],st[1],an+D0*rise,1.3,1,br);if(br>.1)for(let j=0;j<3;j++)goutte(X,st[0]-8+j*9,st[1]-9-6*Math.abs(Math.sin(TN*16+j*2)),-Math.PI/2+.3*Math.sin(TN*9+j),4.2*br*(1-.2*j),.95)}
      else if(u<KI){const q=cl((u-L0)/(KI-L0)),e=q*q*.45+q*.55,an2=Math.atan2(fy(Math.min(1,e+.03))-fy(Math.max(0,e-.02)),fx(Math.min(1,e+.03))-fx(Math.max(0,e-.02)));FX_.ruban(X,fx,fy,Math.max(0,e-.46),e,1.05,TN+i,TR.fort);
        for(const o of[-1,1]){const w=v=>Math.sin(v*11+i)*15*o*Math.sin(v*Math.PI);FX_.ruban(X,v=>fx(v)+w(v)*.4,v=>fy(v)+w(v),Math.max(0,e-.3),e,.6,TN,TR.fin)}epine(X,fx(e),fy(e),an2,1.3,1,1)}});
    if(u>=KI)[...new Set(K.map(k=>k[2]))].forEach((src,j)=>{const T0=chest(src),v=u-KI;frappe(X,T0,v,115,41+j,SL[src].y);eclats(X,T0[0],T0[1],v,14,[AMB[2],AMB[1],BOIS[2]],290,41+j,SL[src].y)})},
  ray(u,L,ser){const th=srcOK(ser,x=>x.k==='liane'||x.k==='lianeB');if(!th)return;const Q=SL[th.src],T0=chest(th.src),P0=[[L[0]+4,L[1]+6],[HXF+52,HYF-26],[HXF+66,HYF+4]].concat(lianePath(th)),N=P0.length-1,at=v=>{const z=cl(v)*N,i=Math.min(N-1,z|0);return lp2(P0[i],P0[i+1],z-i)};
    /* la liane tombée sert de mèche : le feu y court, du Veilleur jusqu'à celui qui l'a lancée */
    const f=cl(u/KI),e=f*f*.35+f*.65,z=1-sm((u-KI)/.75);
    if(z>0){for(let i=N*3;i>=2;i--){const v=i/(N*3);if(v>e||v<.1)continue;const p=at(v),age=(e-v)*KI+Math.max(0,u-KI),h=(26*Math.exp(-age*5)+9)*z*(.75+.3*Math.sin(TN*17+i*2.1));FX_.flamme?flammeA(X,p[0],p[1]+3,6.5*z,h,5*Math.sin(TN*7+i),TN*13+i,.95):0}
      if(f<1){FX_.ruban(X,v=>at(v)[0],v=>at(v)[1]-4,Math.max(0,e-.3),e,1.5,TN,TR.fort);const p=at(e);goutte(X,p[0],p[1]-6,Math.atan2(at(Math.min(1,e+.03))[1]-p[1],at(Math.min(1,e+.03))[0]-p[0]),9,1)}}
    if(u>=KI){const v=u-KI,w=cl(v/.42),G=[Q.x-24,Q.y];/* le feu monte en vrille autour de lui : la tornade commune */
      {const k=Math.min(1,ez(w))*(1-sm((v-.35)/.5));LB.matiere.tornade(X,G[0],G[1]+4,285*Q.s/1.2*k,66*Q.s/1.2*(.5+.5*k),TN,cl(k*1.3),'feu')}
      frappe(X,T0,v,125,71,Q.y);onde(X,G[0],G[1],130,.2,v/.7);eclats(X,Q.x-40,Q.y-6,v,12,[AMB[2],'#5f8a2a',AMB[1]],250,71,Q.y+4)}},
  r2(u,L){CF3.dev(X,L)}};   /* rage 2 : l'arbre du chemin (29-contres-rages.js) */
/* ===== la fin : les flammes convergent, le bouclier enfle, l'onde roule sur eux ===== */
const drawEnd=(t,L)=>{if(S.mode!=='ko')return;const E=P1.end,u=t-S.koT;GF1.charge(X,u,L,E.channel);
  if(u>E.channel-.25&&u<E.boom){const v=cl((u-E.channel)/(E.boom-E.channel)),r=lerp(E.r0,E.r1,ez(v)),n=LB.lowMem?9:18;
    for(let i=0;i<n;i++){const z=((i*.618)%1)*.55,q=(u-E.channel+.25-z)/.75;if(q<=0||q>=1)continue;const a=-Math.PI*(.04+.92*((i*.381)%1)),R=r+230,f=y=>{const w=a+(1-y)*.55*(i%2?1:-1),rr=R*(1-y)+6;return[L[0]+Math.cos(w)*rr,L[1]+Math.sin(w)*rr*.8]},e=q*q*.7+q*.3;feu(y=>f(y)[0],y=>f(y)[1],Math.max(0,e-.24),e,1.1,t+i,TR.fort)}
    if(v>0){ONDEF.bouclier(r,v,t);
      for(let i=0;i<10;i++){const q=(u*1.4+i*.1)%1,a=Math.PI*(1+((i*.381)%1));goutte(X,HXF+Math.cos(a)*(r+4),HYF+Math.sin(a)*(r+4)-30*q,-Math.PI/2,6*(1-q)*v,.9)}}}
  if(u>=E.boom&&u<E.boom+1.6){const v=u-E.boom;
    /* l'onde : un mur de flammes qui balaie le bois, l'anneau au-dessus, la terre qui saute */
    ONDEF.onde(v,E,t);
    for(let i=0;i<2;i++)onde(X,HXF,HYF+4,900,.16,(v-i*.2)/1,.8);rayons(X,[HXF+44,HYF-96],v/.45,170,13,123,['#f2a43a','#fffbea']);braisesV(X,[HXF+80,HYF-90],v/1.6,44,520,123,true,HYF+6)}
  if(u>E.glas&&u<E.glas+5){const v=u-E.glas,tb=TOWER;for(let i=0;i<3;i++)onde(X,tb[0],tb[1],66,1,(v-i*E.ecart)/1.4,.9)}};
/* pièces des sorts, cuites d'avance pendant l'entrée (EG.amorce) */
const amorce=()=>{const c=X;GC3.cuire(1);for(const f of[0,1,2.6])plaque(c,0,0,0,1,f,1);spr(c,'plF',BXP,plqF,0,0,0,1);for(let j=0;j<3;j++)spr(c,'ec'+j,BXC,eclat(j),0,0,0,1);epine(c,0,0,0,1,1,.5);roseV(c,0,0,0,1,.5,1);eclot(c,0,0,0,1,.5);cloche(c,0,0,1,1,0,0,0);
  for(let j=0;j<2;j++)spr(c,'fe'+j,[-4,-15,30,24],feuille(j),0,0,0,1);spr(c,'pq',[-10,-22,24,28],piquant,0,0,0,1);spr(c,'pe',BXT,petP,0,0,0,1);spr(c,'peR',BXT,petR,0,0,0,1)};
return{doigts,goutte,frappe,armeP,rayons,braisesV,traj,TR,chest,ecY,epine,roseV,liana,ronce,vineS,impactV,roseBurst,drawEcorce,drawThorn,drawLiane,drawLianeR,CTR,drawEnd,amorce}})();
const {epine,roseV,liana,ronce,vineS,impactV,roseBurst,drawEcorce,drawThorn,drawLiane,drawLianeR,CTR,drawEnd}=SO;
