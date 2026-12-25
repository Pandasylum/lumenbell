/* ---------- SO : sorts, contres, rages et vortex de la phase I (planche validée docs/planches/c3-egares.html). Mêmes gestes, mêmes instants, mêmes trajets qu'avant ; dessin seul.
   Règle commune : rien n'apparaît d'un coup. Chaque sort naît du corps du lanceur et reste d'un seul tenant jusqu'à l'impact ; chaque contre part de la lanterne (ou de ce que le joueur a esquivé) et y reste relié.
   Vortex : la boule avale la flamme de la bougie, grossit à chaque goutte reçue, puis la rend. Pièces cuites par EG (ensemble LB.mem « c3-eg2 »). ---------- */
const SO=(()=>{const {vol,trait,plein,BOIS,membre,cr,sm,cl,mix,pose,SEVE}=EG,FX_=LB.fx;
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
/* petite flamme en goutte, couchée selon son mouvement */
function goutte(c,x,y,an,r,a){if(a<=0||r<.3)return;const o=c.globalAlpha,C=Math.cos(an),Q=Math.sin(an);c.globalAlpha=o*a;for(const [k,l,col]of[[1,2.7,'#c9601c'],[.68,1.9,'#ffb648'],[.34,1,'#fff3c4']]){const q=r*k,L=r*l;c.fillStyle=col;c.beginPath();c.moveTo(x-C*L,y-Q*L);c.quadraticCurveTo(x-C*q*.5-Q*q*1.1,y-Q*q*.5+C*q*1.1,x+C*q*.6-Q*q*.75,y+Q*q*.6+C*q*.75);c.quadraticCurveTo(x+C*q*1.25,y+Q*q*1.25,x+C*q*.6+Q*q*.75,y+Q*q*.6-C*q*.75);c.quadraticCurveTo(x-C*q*.5+Q*q*1.1,y-Q*q*.5-C*q*1.1,x-C*L,y-Q*L);c.fill()}c.globalAlpha=o}
/* ruban du jeu dont la tête finit en goutte de feu (quand aucun projectile ne la porte) */
function feu(px,py,v0,v1,z,t,T){if(z<.06||v1-v0<.02)return;FX_.ruban(X,px,py,v0,v1,z,t,T);const a=Math.max(0,v1-.02),b=Math.min(1,v1+.001);goutte(X,px(v1),py(v1),Math.atan2(py(b)-py(a),px(b)-px(a)),T[0][0]*z*.74,1)}
/* onde de lumière : un anneau en croissant qui s'amincit en s'ouvrant (jamais un cercle nu) */
function onde(c,x,y,r,k,u,al){if(u<=0||u>=1)return;const R=r*ez(u),w=(1-u)*(1-u)*Math.min(20,r*.2)+.5;c.save();c.globalAlpha*=(al==null?1:al)*(1-u*u);for(const [z,col]of[[1,'#e8952a'],[.45,'#fff0b8']]){c.fillStyle=col;c.beginPath();c.ellipse(x,y,R+w*z,(R+w*z)*k,0,0,TAU);c.ellipse(x+w*z*.25,y-w*z*.75*k,Math.max(.1,R),Math.max(.1,R*k),0,0,TAU,true);c.fill()}c.restore()}
/* choc : traits effilés qui jaillissent puis se retirent par la queue */
function rayons(c,p,u,R,n,seed,cols){if(u<=0||u>=1)return;const q=rndS(seed+3),a=ez(cl(u*1.6)),b=sm((u-.22)/.78);c.save();for(let i=0;i<n;i++){const an=i/n*TAU+(q()-.5)*.4,L=R*(.5+.6*q()),r0=L*b,r1=L*a,w=R*.075*(1-u)*(i%3?.7:1.2);if(r1-r0<2)continue;const C=Math.cos(an),Q=Math.sin(an);
    for(const [k,col]of[[1,cols[0]],[.45,cols[1]]]){c.fillStyle=col;c.beginPath();c.moveTo(p[0]+C*r0,p[1]+Q*r0);const m=mix(r0,r1,.35);c.lineTo(p[0]+C*m-Q*w*k,p[1]+Q*m+C*w*k);c.lineTo(p[0]+C*r1,p[1]+Q*r1);c.lineTo(p[0]+C*m+Q*w*k,p[1]+Q*m-C*w*k);c.closePath();c.fill()}}c.restore()}
/* braises qui retombent ou montent */
function braisesV(c,p,u,n,R,seed,up,sol){if(u<=0||u>=1)return;const q=rndS(seed+9),o=c.globalAlpha;if(LB.lowMem)n>>=1;for(let i=0;i<n;i++){const a=q()*TAU,v=R*(.35+q()),f=ez(cl(u*1.15)),x=p[0]+Math.cos(a)*v*f+Math.sin(u*7+i)*5*u,y=Math.min(sol==null?1e9:sol-2,p[1]+Math.sin(a)*v*f*.8+(up?-70*u*u*(1+q()):150*u*u*q())),r=(1.2+q()*2.4)*(1-u);c.globalAlpha=o*Math.min(1,(1-u)*2);c.fillStyle=i%3?'#ffb648':'#fff0b8';c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}c.globalAlpha=o}
/* coup au but sur un égaré : un seul grand geste de lumière */
function frappe(c,p,v,R,seed,sol,nu){if(v<0)return;rayons(c,p,v/.5,R*1.15,15,seed,['#f2a43a','#fffbea']);if(v<.16){const k=1-v/.16;c.fillStyle='#fffbea';c.beginPath();c.arc(p[0],p[1],R*.3*k,0,TAU);c.fill()}braisesV(c,p,v/1.1,26,R*1.25,seed,true,sol)}

/* ===== les pièces cuites ===== */
/* plaque d'écorce : vraie planche arrachée au tronc, bouts déchirés, longs sillons, mousse, fente de sève */
const PLQ='M-43 -8 L-37 -14 L-41 -19 L-28 -23 L-24 -20 L-8 -25 L6 -22 L20 -25 L31 -20 L39 -21 L36 -13 L45 -7 L38 -1 L43 8 L34 12 L37 18 L22 20 L10 24 L-6 21 L-20 25 L-29 19 L-38 21 L-36 11 L-44 5 L-38 -1Z',BXP=[-52,-34,104,68];
const plqE=c=>vol(c,PLQ,BOIS,{s:9,l:5,r:2,ra:.85,wa:.5,det:c=>{for(const [d,w]of[['M-40 -13 C-20 -18 8 -12 40 -15',2.6],['M-38 -3 C-18 -9 10 0 42 -5',3.2],['M-41 7 C-16 2 14 11 40 6',3],['M-36 16 C-14 11 10 18 34 14',2.4]]){trait(c,d,BOIS[0],w,.9);trait(c,d,BOIS[3],w*.42,.0)}
  for(const d of['M-39 -15.4 C-20 -20.4 8 -14.4 39 -17.4','M-37 -5.8 C-18 -11.8 10 -2.8 41 -7.8','M-40 4.2 C-16 -.8 14 8.2 39 3.2','M-35 13.6 C-14 8.6 10 15.6 33 11.6'])trait(c,d,BOIS[3],1.3,.85);
  for(const [x,y]of[[-24,-9],[4,-6],[22,2],[-10,9],[14,13],[-28,12]])trait(c,'M'+x+' '+y+' l3 5',BOIS[0],1.6,.8);
  plein(c,'M-42 -20 C-30 -26 -18 -22 -14 -17 C-18 -11 -26 -13 -30 -9 C-36 -8 -42 -12 -42 -20Z','#33482a');plein(c,'M-39 -20 C-31 -24 -22 -21 -18 -18 C-24 -15 -30 -16 -36 -14Z','#5a7843');plein(c,'M20 14 C26 10 34 11 36 16 C32 21 22 21 20 14Z','#33482a')}});
const plqI=c=>vol(c,PLQ,['#4a3a22','#7c6540','#b09563','#d8c08c'],{s:10,l:5,r:1.8,ra:.9,det:c=>{for(const d of['M-38 -12 C-14 -8 14 -14 40 -10','M-40 0 C-14 4 12 -2 42 2','M-37 11 C-12 14 14 8 38 11'])trait(c,d,'#7c6540',1.8,.8)}});
const plqS=c=>plein(c,PLQ,'#1a120a');
const plqV=c=>{for(const [w,col]of[[5,'#26380f'],[2.8,VE[2]],[1.1,VE[3]]])trait(c,'M-27 3 L-12 -3 L-3 6 L9 -4 L18 1 L31 -4 M-3 6 L2 14 M9 -4 L12 -13',col,w)};
/* la plaque tourne sur sa longueur : face d'écorce, tranche, face pâle */
function plaque(c,x,y,rot,s,ph,k,al){const C=Math.cos(ph),Q=Math.sin(ph),e=6*Math.abs(Q)*s,sg=C>=0?1:-1,h=Math.max(.09,Math.abs(C));c.save();if(al!=null)c.globalAlpha*=al;c.translate(x,y);c.rotate(rot);for(const z of[1,.5])spr(c,'plS',BXP,plqS,0,e*z*(Q*sg>=0?1:-1),0,s,h*s);if(C>=0){spr(c,'plE',BXP,plqE,0,0,0,s,h*s);if(k>0)spr(c,'plV',BXP,plqV,0,0,0,s,h*s,k)}else spr(c,'plI',BXP,plqI,0,0,0,s,h*s);c.restore()}
/* un lé de la plaque (assemblage dans la main) */
const LEX=[-52,-28,-11,8,26,52];
function le(c,j,dx,dy,rot,s){spr(c,'plL'+j,[LEX[j]-8,-34,LEX[j+1]-LEX[j]+16,68],c=>{c.beginPath();c.moveTo(LEX[j]+(j?3:0),-40);c.lineTo(LEX[j]-(j?3:0),-8);c.lineTo(LEX[j]+(j?4:0),10);c.lineTo(LEX[j]-(j?2:0),40);c.lineTo(LEX[j+1]-(j<4?2:0),40);c.lineTo(LEX[j+1]+(j<4?4:0),10);c.lineTo(LEX[j+1]-(j<4?3:0),-8);c.lineTo(LEX[j+1]+(j<4?3:0),-40);c.closePath();c.clip();plqE(c)},dx,dy,rot,s)}
const ECL=['M-15 -4 L-6 -9 L4 -7 L16 -3 L8 1 L12 5 L-2 7 L-12 5 L-8 0Z','M-12 -7 L2 -9 L13 -2 L6 3 L-3 8 L-10 4 L-14 0Z','M-18 -2 L-4 -5 L18 -3 L5 1 L10 4 L-8 4Z'];
const BXC=[-24,-14,48,28],eclat=j=>c=>vol(c,ECL[j],j===1?['#4a3a22','#7c6540','#b09563','#d8c08c']:BOIS,{s:4,l:2.4,r:1.3,ra:.8,det:c=>{trait(c,'M-10 -1 L10 0',j===1?'#7c6540':BOIS[0],1.3,.8)}});
/* épine : corne de ronce, moignon arraché, goutte de sève ; la même en braise pour le contre */
const COR='M-19 -8 C-6 -10 7 -8.4 18 -3 C26 1 32 7 37 14 C28 10 19 7.6 8 7.4 C-3 7.2 -11 8 -19 8.4 C-16 3 -16 -3 -19 -8Z',MOI='M-15 -9 C-20 -12 -26 -11 -29 -6 L-26 -3 L-31 1 L-26 4 L-28 8.6 C-24 12 -18 11.6 -14 9 C-11.6 4 -11.6 -4 -15 -9Z',BXE=[-42,-20,86,44];
const epi=c=>{vol(c,COR,['#5a5338','#9b9068','#d2c69c','#f4ecce'],{s:5,l:2.2,r:1.3,ra:.9,wa:.5,det:c=>{trait(c,'M-14 -1 C0 -1.6 14 0 26 7','#8f8662',1.3,.8);trait(c,'M-14 3.4 C-4 3 6 3.4 16 5','#5a5338',1.1,.6)}});vol(c,MOI,BOIS,{s:4,l:2.4,r:1.4,ra:.8,det:c=>{trait(c,'M-27 -5 L-15 -5 M-27 3 L-14 2',BOIS[0],1.4,.8)}});plein(c,'M24 .4 C30 4.6 34 10 37 14 C32 11.6 27 9.8 22 8.8 C25 6 25.6 3 24 .4Z',VE[2]);plein(c,'M30.6 6.4 C33.4 9 35.6 12 37 14 C34 12.4 31.4 11.4 29.6 10.8Z',VE[3])};
const epiA=c=>{vol(c,COR,BR,{s:5,l:2.6,r:1.4,ra:.4});vol(c,MOI,['#5a2408','#8e3c12','#c9701c','#ffae2a'],{s:4,l:2,r:1,ra:.3});plein(c,'M22 -.6 C29 3.6 34 9.6 37 14 C31 11 24 8.6 17 7.8Z','#fffbea')};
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
const vineS=(P0,w0,w1,front,burn,th)=>{if(P0.length<2)return;const Z=P0.length<4?cr(P0,3):P0,P=brule(front?['#0f1009','#23240f','#413f1f','#6b6735']:['#0a0b06','#14150a','#24240f','#343318'],burn);
  membre(X,Z,u=>{const w=(w0+(w1-w0)*u)/2;return[w,w]},P,{f:!front,r:front?1.7:1});
  if(front&&w0>6){X.save();X.strokeStyle=P[0];X.lineWidth=1.3;X.lineCap='round';X.globalAlpha*=.7;X.beginPath();for(const o of[-.16,.2])Z.forEach((p,i)=>{const w=(w0+(w1-w0)*i/(Z.length-1))*o;i>0&&i<Z.length-1?X.lineTo(p[0]+w,p[1]):X.moveTo(p[0]+w,p[1])});X.stroke();X.restore()}
  if(th)for(let i=1;i<Z.length-1;i+=2){const p=Z[i],q=Z[i+1],an=Math.atan2(q[1]-p[1],q[0]-p[0]),sd=i%4<2?1:-1,w=(w0+(w1-w0)*i/(Z.length-1))*.42,s=.5+w0*.014;spr(X,'pq',[-10,-22,24,28],piquant,p[0]+Math.sin(an)*w*sd,p[1]-Math.cos(an)*w*sd,an+(sd>0?0:Math.PI),s*(sd>0?1:-1),s,1-cl(burn));if(burn>0)spr(X,'pqA',[-10,-22,24,28],c=>vol(c,'M-5 1 C-3 -5 -1 -12 7 -18 C5 -9 6 -3 5 1Z',BR,{s:2.4,l:1.4,r:.9,ra:.3}),p[0]+Math.sin(an)*w*sd,p[1]-Math.cos(an)*w*sd,an+(sd>0?0:Math.PI),s*(sd>0?1:-1),s,cl(burn))}};
/* racine qui pousse un villageois (procession) */
const racinePousse=(c,P,w0,w1)=>{membre(c,P,u=>{const w=(w0+(w1-w0)*u)/2*(1+.09*Math.sin(u*21));return[w,w]},BOIS,{r:1.5});c.save();c.strokeStyle=SEVE;c.lineWidth=1.6;c.lineCap='round';c.globalAlpha*=.7;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.restore()};
/* impact sur la garde : traits effilés, éclats de la matière du sort */
/* le relâcher : une seule poussée de lumière, ronde, qui s'amincit en avançant */
const relFx=(c,tau,t0)=>{const d=tau-t0;if(d<0||d>.7)return;const u=d/.7,e=ez(u);c.save();c.globalAlpha*=1-u*u;c.lineWidth=5*(1-u)+.8;c.strokeStyle='#ffd06e';c.beginPath();c.arc(HXF,HYF,DOMER+40*e,Math.PI,0);c.stroke();
  for(const [,z,col]of[[0,1,'#e8952a'],[0,.6,'#ffd06e'],[0,.26,'#fffbea']]){const R=DOMER+12+130*e,w=(17*(1-u)+1.5)*z;c.fillStyle=col;c.beginPath();const N=26,a0=-.95+.42*u,a1=-.01;for(let i=0;i<=N;i++){const v=i/N,a=mix(a0,a1,v),o=R+w*.5*Math.sin(v*Math.PI);i?c.lineTo(HXF+Math.cos(a)*o,HYF+Math.sin(a)*o):c.moveTo(HXF+Math.cos(a)*o,HYF+Math.sin(a)*o)}for(let i=N;i>=0;i--){const v=i/N,a=mix(a0,a1,v),o=R-w*.9*Math.sin(v*Math.PI);c.lineTo(HXF+Math.cos(a)*o,HYF+Math.sin(a)*o)}c.closePath();c.fill()}
  for(let i=0;i<9;i++){const v=(i*.618)%1,a=mix(-1.05,-.05,v),R=DOMER+(120+90*v)*e;goutte(c,HXF+Math.cos(a)*R,HYF+Math.sin(a)*R-20*u*u,a,4*(1-u),.9)}c.restore()};
const impactV=(c,p,d,cols,seed)=>{if(d<0)return;rayons(c,p,d/.34,62,11,seed,[cols[0],'#fffbea']);if(d<.1){c.fillStyle='#fffbea';c.beginPath();c.arc(p[0],p[1],20*(1-d/.1),0,TAU);c.fill()}eclats(c,p[0],p[1],d,16,cols,240,seed,HYF+4)};
const slabBits=(c,x0,y0,d,seed,al)=>{const r=rndS(seed);for(let i=0;i<8;i++){const vx=(r()-.3)*210,vy=-90-r()*170,sol=HYF+6-(i%4)*2,g=700,T1=(-vy+Math.sqrt(vy*vy+4*g*(sol-y0)))/(2*g),q=d-T1,vb=60+r()*50,Tb=vb/g;let gx,gy,rot=r()*6,w=9*(i%2?1:-1);
    if(q<0){gx=x0+vx*d;gy=y0+vy*d+g*d*d;rot+=d*w}else{const e=Math.min(q,Tb);gx=x0+vx*T1+vx*.35*e;gy=sol-vb*e+g*e*e;rot=mix(rot+T1*w,Math.round((rot+T1*w)/Math.PI)*Math.PI+(r()-.5)*.3,sm(q/Tb))}
    spr(c,'ec'+(i%3),BXC,eclat(i%3),gx,gy,rot,.7+r()*.6,null,al)}};

/* ===== écorce : les lés se détachent de son dos, filent en spirale le long du bras et s'ajustent dans la main ===== */
const armeP=(i,o)=>{const s=SL[i].s*SZ[i]*EKH,q=EG.sq(i,Object.assign({},EXT[i],o),TN),Q=p=>[SL[i].x+EKX*s+(o&&o.dx||0)+s*p[0],SL[i].y+s*p[1]];return{sn:Q(q.sn),en:Q(q.en),hn:Q(q.hn),s}};
const teinteL=[BOIS[0],BOIS[1],BOIS[2],BOIS[3]];
const drawEcorce=(th,t,ov)=>{const A=th.ti,i=th.src,d=t-A,m=me(th),L=A-.42;
  if(t>A-1.15&&t<L){const a=armeP(i,ov[i]||{}),H=handW(i,ov[i]||{},TN),hp=[H[0]+4,H[1]-15],u0=t-(A-1.15),rot=-.16+Math.sin(t*3)*.05+.5*sm((t-L+.2)/.2),S1=.95;m.h=hp;m.r=rot;
    for(let j=0;j<5;j++){const jo=[2,1,3,0,4][j],z=u0-j*.07,q=cl(z/.44);if(q<=0)continue;const cx=(LEX[jo]+LEX[jo+1])/2*S1,to=[hp[0]+Math.cos(rot)*cx,hp[1]+Math.sin(rot)*cx],back=[a.sn[0]+(34+j*5)*a.s,a.sn[1]+(6+j*13)*a.s];
      if(q<1){/* le lé vole : un copeau qui se déroule, tourne autour du bras */
        const f=v=>{v=cl(v);const k=Math.sin(v*Math.PI),an=v*7+j*1.3,b=v<.5?lp2(back,[a.sn[0]+4,a.sn[1]-26*a.s],sm(v*2)):lp2([a.sn[0]+4,a.sn[1]-26*a.s],to,sm(v*2-1));return[b[0]+Math.cos(an)*24*k*a.s,b[1]+Math.sin(an)*13*k*a.s-10*k]},P=[],q1=q*q*(3-2*q),q0=Math.max(0,q1-.26*Math.sin(q*Math.PI)-.05);for(let n=0;n<=9;n++)P.push(f(mix(q0,q1,n/9)));
        const tw=Math.abs(Math.cos(q*7+j)),pal=Math.cos(q*7+j)>0?teinteL:['#4a3a22','#7c6540','#b09563','#d8c08c'];const w=(7+7*q)*(.35+.65*tw);membre(X,P,v=>{const h=w*Math.pow(Math.sin(cl(.08+v*.9)*Math.PI),.6);return[h,h]},pal,{r:1.4})}
      else{/* il s'ajuste : petit rebond */const g=cl((z-.44)/.16),e=1-(1-g)*(1-g),bo=Math.sin(g*Math.PI)*3;X.save();X.translate(hp[0],hp[1]);X.rotate(rot);le(X,jo,(1-e)*(jo-2)*7,-bo,(1-e)*(j%2?.35:-.35),S1);X.restore()}}
    const v=sm((u0-.5)/.22);if(v>0){X.save();X.translate(hp[0],hp[1]);X.rotate(rot);spr(X,'plV',BXP,plqV,0,0,0,S1,S1,v*(.75+.25*Math.sin(t*20)));X.restore()}
    /* poussière d'écorce qui tombe du dos */
    const r=rndS(((A*10)|0)+7);for(let n=0;n<(LB.lowMem?4:9);n++){const s0=r()*.4,z=(u0-s0)/.55,x=a.sn[0]+(16+r()*52)*a.s,y=a.sn[1]+r()*50*a.s;if(z>0&&z<1){X.save();X.globalAlpha*=1-z;X.translate(x+(r()-.3)*22*z,y+110*z*z);X.rotate(z*6+n);X.fillStyle=n%2?'#5f4b30':'#3f301e';X.fillRect(-3,-1.4,6,2.8);X.restore()}else{r()}}}
  if(t>=L&&t<A){const h0=m.h||(()=>{const H0=handW(i,{raise:1},TN);return[H0[0]+4,H0[1]-15]})(),q=(t-L)/.42,ei=q*q*.35+q*.65,mm=[lerp(h0[0],PIMP[0],.5),Math.min(h0[1],PIMP[1])-70],[fx,fy]=traj(h0,mm,PIMP),x=fx(ei),y=fy(ei);
    FX_.ruban(X,fx,fy,Math.max(0,ei-.5),ei,sm(q*5),t*.6,TR.bois);
    const r=rndS(((A*10)|0)+3);for(let n=0;n<(LB.lowMem?3:7);n++){const v=ei-.08-n*.06;if(v<0)break;const w=(r()-.5)*24*(ei-v)*4;X.save();X.globalAlpha*=1-n/8;X.translate(fx(v),fy(v)+w+30*(ei-v));X.rotate(t*9+n*2);X.fillStyle=n%2?'#b09563':'#5f4b30';X.fillRect(-4+n*.3,-1.6,8-n*.6,3.2);X.restore()}
    plaque(X,x,y,(m.r==null?-.16:m.r)*(1-q)+Math.PI*.95*Math.min(1,q*1.05)*-1+.0*q,.95+.12*Math.sin(q*Math.PI),t<L?0:q*Math.PI*5,1)}
  if(th.res==='ok'&&d>=0){shieldHit(X,d);impactV(X,PIMP,d,[VE[3],BK[2],BK[3],VE[2]],11);slabBits(X,PIMP[0],PIMP[1],d,7,(d<2?1:Math.max(0,1-(d-2)/.5))*fadeOf(th,t))}
  if(th.res==='miss'&&d>=0){if(d<HITG){const p=hitGlide(PIMP,d);plaque(X,p[0],p[1],-3-d*8,.95,Math.PI*5+d*22,1)}missFx(X,PIMP,d,[VE[3],BK[2],'#c33'],12);if(d>=HITG)slabBits(X,HITV[0],HITV[1],d-HITG,9,Math.max(0,1-(d-1.2)/.5)*fadeOf(th,t))}};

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
        FX_.ruban(X,fx,fy,Math.max(0,q-.34),q,sm(q*7),t,TR.epine);const a=m.a==null?a1:m.a+Math.atan2(Math.sin(a1-m.a),Math.cos(a1-m.a))*sm(q*5);epine(X,fx(q),fy(q),a,1.4)}
      else if(!(th.res==='err'&&t>=th.okT)){const f=v=>[lerp(h0[0],PIMP[0],v),lerp(h0[1],PIMP[1],v)-Math.sin(v*Math.PI)*50+Math.sin(v*Math.PI*3)*10];
        for(let j=1;j<6;j++){const v=q-j*.075;if(v<0)break;const p=f(v);spr(X,'pe',BXT,petP,p[0]+Math.sin(t*6+j*2)*6,p[1]+j*3.4+Math.cos(t*5+j)*4,t*5+j*1.9,.62-j*.05,(.62-j*.05)*(.35+.65*Math.abs(Math.cos(t*4+j))),1-j/7)}
        const p=f(q);roseV(X,p[0],p[1],t*2.4,1.5,0,1)}}
    if(k==='rose'&&th.res==='err'&&t>=th.okT){const q=clp((th.okT-L)/.55,0,1);roseBurst(X,[lerp(h0[0],PIMP[0],q),lerp(h0[1],PIMP[1],q)-Math.sin(q*Math.PI)*50],t-th.okT,sd);return}
    if(k==='rose'&&d>=0){if(th.res==='ok'&&d<1.35){/* laissée passer : elle glisse au-delà de lui, fane et tombe d'un seul mouvement */const p0=[PIMP[0],PIMP[1]],vx=(PIMP[0]-h0[0])/.55,q=1-Math.exp(-d*3.2),x=p0[0]+vx/3.2*q*.9,y=Math.min(HYF+2,p0[1]+10*d+95*d*d);roseV(X,x,y,A*2.4+t*2.4-(t-A)*1.2,1.5*(1-.12*cl(d)),cl((d-.1)/.5),1-cl((d-.95)/.4));for(let i=0;i<5;i++){const z=d-.2-i*.09;if(z<0||z>.9)continue;spr(X,'peF',BXT,petF,x+20+i*9-30*z+Math.sin(z*7+i)*8,Math.min(HYF+3,y-12+40*z+70*z*z),z*5+i,.6,.6*(.3+.7*Math.abs(Math.cos(z*5+i))),1-cl((z-.5)/.4))}}
      return}}
  if(d<0)return;
  if(th.res==='ok'){shieldHit(X,d);impactV(X,PIMP,d,[VE[3],BK[2],BK[3]],21+sd);const [land,an]=thornLand(th),q=cl(d/.45),p=bz2(PIMP,[PIMP[0]+34,PIMP[1]-74],land,q),c=cfxOf(th.ser,'shards'),viv=d>.45&&d<.8?Math.sin((d-.45)*60)*.12*Math.exp(-(d-.45)*9):0;
    epine(X,p[0],p[1],lerp(Math.PI,an-TAU,q)+viv,1.3,(c&&t>=c.t0?0:1)*fadeOf(th,t))}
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
  for(let k=0;k<3;k++){const sd=k-1,H=(118+r()*34)*(1-Math.abs(sd)*.22)*h,bend=(sd*26-10+(r()-.5)*10)*(.6+.4*h),cu=sd>0?1:-1,a=[sd*9,2],m=[sd*14+bend*.2-14,-H*.5],e=[bend+Math.sin(ph+k)*3,-H],P3=[];for(let i=0;i<=10;i++)P3.push(bz2(a,m,e,i/10));P3.push([e[0]+cu*12*h,e[1]-2*h],[e[0]+cu*22*h,e[1]+14*h]);vineS(P3,24-Math.abs(sd)*5,1.5,true,burn||0,true)}
  c.restore();X=X0};

/* ===== le villageois, son sommeil, sa bougie ===== */
const CB=()=>[CONTACT-34,HYF-122];
/* état du vortex : k avancée continue (0 : flamme sur la mèche, 1 : toute dans la boule) */
function vor(th,t){if(th.vy==null||S.ph===2)return null;const Dg=dgv(),res=th.res,rT=res?resT(th):null,F=Math.max(.25,Math.min(.9,th.ti-Dg.act-th.vy));let k=cl((t-th.vy)/F),al=1,d=-1,u=0;const full=k>=1&&th.vyEnd==null;
  if(th.vyEnd!=null&&!res){k=cl((th.vyEnd-th.vy)/F);u=cl((t-th.vyEnd)/.3);if(u>=1)return null;k*=1-sm(u)}
  else if(res){k=Math.min(k,cl((rT-th.vy)/F));d=t-rT;if(d>.9)return null;if(res!=='ok')al=1-cl(d/.3)}
  return{k,al,d,F,full:full&&d<0,tf:t-th.vy-F,C:CB(),ret:u}}
/* chemin de la flamme : de la mèche à la boule, puis un tour et demi autour d'elle */
const chem=(b,C,t)=>{const E=[C[0]+15,C[1]-7],m=[lerp(b[0],E[0],.45)+6,Math.min(b[1],E[1])-20];return v=>{if(v<=.62){const u=v/.62;return bz2(b,m,E,u)}const u=(v-.62)/.38,a=-.45-u*7.2,R=16.5*(1-u*.62);return[C[0]+Math.cos(a)*R,C[1]+Math.sin(a)*R*.86]}};
const drawWalker=(th,t,w,held)=>{const r=th.res,d=r?t-resT(th):-1,hid=th.k==='hid',k=(th.ser?th.ser.id*3:0)+(th.i||0),x=w.x,y=w.y+CTN.pied(th,d),s=w.s,ph=w.still?0:w.ph!=null?w.ph:x*.065,id='w'+(th.ser?th.ser.id:0)+'.'+(th.i||0)+'.'+((th.ti*10)|0),m=me(th),V=!hid?vor(th,t):null;
  /* la flamme penche, s'étire, quitte la mèche */
  let fl=1,pen=null;if(V&&(d<0||r!=='ok')){const q=V.k;fl=1-sm((q-.62)/.3);const b=m.b||[x-30,y-60],a=Math.atan2(V.C[1]-b[1],V.C[0]-b[0]),z=15*sm(q/.3);pen=[Math.cos(a)*z,Math.sin(a)*z*.7-2*z*.2]}
  if(!r){const o={id,k,ph,still:w.still?1:0,lit:0,fl,pen};if(held&&!hid&&th.ti-t<1.6)o.lit=cl(1-(th.ti-t)/1.6);
    if(hid){const lp=w.leap!=null,c2=t-(th.ti-(lp?leapT().pre:1));o.roots=c2>0&&c2<.8?ezo(c2/.5):c2>=.8?1:0;o.grab=lp?ez(cl(w.leap*2.2)):bump(t,th.ti-.3,th.ti-.05,th.ti+.2);o.still=lp||t>th.ti-.3?1:o.still;o.crouch=(w.crouch||0)*1.6;o.fl=1-sm(o.roots*2);if(lp)o.saut=Math.sin(cl(w.leap*1.04)*Math.PI)}
    if(hid&&w.jy){X.fillStyle='rgba(0,0,0,'+(.3*(1-w.jy/leapT().h*.6))+')';X.beginPath();X.ellipse(x,y+1,26*s*(1-w.jy/leapT().h*.35),4.5*s,0,0,7);X.fill()}
    const nuit=S.ph===1&&th.ser&&th.ser.rage?1:0;o.nuit=nuit*o.fl;if(hid&&nuit&&o.roots>0)o.seve=o.roots;const R=villageois(X,x,y-(w.jy||0),s,t,o);if(R)m.b=R.b;return}
  if(r==='ok'&&!hid){/* il s'apaise : genoux qui plient, assis, étendu ; la bougie descend de sa main au sol */
    const dx=46*ezo(d/.5),lie=cl((d-.04)/.85),vx=x+dx,g=[vx-14*s,y-1];if(!m.b0)m.b0=m.b||[x-28*s,y-60*s];
    /* sa flamme : prise par la boule, elle lui revient */const T1=.5,rl=th.vy==null||(V==null&&d>.9)?1:sm((d-T1)/.22),ctr=cflam(th,t);
    villageois(X,vx,y,s,t,{id,k,ph:0,still:1,lie,lit:Math.max(0,1-d),noCandle:true});
    const u=cl(d/.42),bp=[lerp(m.b0[0],g[0],sm(u)),lerp(m.b0[1]+15*s,g[1],u*u)-Math.sin(u*Math.PI)*6];m.g=[g[0],g[1]-16*s];VI.bougie(X,bp[0],bp[1],t,candleOut(th,t)?0:rl*ctr,Math.max(0,1-d)*.8+(rl<1?.6*rl:0),k,null,s);flowers(X,vx+40*s,y,d-.4,k);return}
  if(r==='bad'){villageois(X,x+8*ezo(d/.3),y,s,t,{id,k,ph:0,still:1,fall:ezo(d/.55),out:1,fl:0});return}
  if(!hid){const g=d<.9?bump(d,0,.12,.9):0;villageois(X,lerp(x,x-30,g),y,s,t,{id,k,ph:0,still:1,grab:g,fl:fl*(1-cl((d-.3)/.3))});return}
  /* égaré caché bloqué : la garde le rejette, ses racines éclatent, il roule en arrière et la mousse le reprend */
  if(r==='ok'){const ch=[x-14*s,y-62*s];shieldHit(X,d);impactV(X,ch,d,[VE[3],BK[2],BK[3],VE[2]],53+k);rayons(X,ch,d/.4,80,12,53+k,['#f2a43a','#fffbea']);
    const q=ez(cl(d/.6)),en=sm((d-.75)/.55);if(en<1){X.save();X.beginPath();X.rect(-W,-H,3*W,H+y+3);X.clip();villageois(X,x+78*q,y-34*Math.sin(cl(d/.42)*Math.PI)+26*en*s,s,t,{id,k,ph:0,roots:1-sm(d/.7),still:1,lie:cl(d/.62),noCandle:true,fl:0});X.restore()}if(d>.7)puff(x+110,y,(d-.7)/.8,1);
    /* éclats de racines qui restent un moment */const z=rndS(51+k);for(let i=0;i<9;i++){const vx=(z()-.25)*230,vy=-120-z()*150,sol=y+3-(i%3)*2,T1=(-vy+Math.sqrt(vy*vy+4*700*(sol-ch[1])))/1400,q=Math.min(d,T1),al=1-cl((d-1.3)/.6);spr(X,'ec'+(i%3?0:2),BXC,eclat(i%3?0:2),ch[0]+vx*q,ch[1]+vy*q+700*q*q,z()*6+q*9*(i%2?1:-1)*(1),.45+z()*.4,null,al)}return}
  villageois(X,x,y,s,t,{id,k,ph,roots:1,still:1,grab:bump(d,0,.1,.7),fl:0});if(d>=0&&d<.5)impactV(X,[HXF+30,HYF-90],d,[VE[3],'#c33',BK[2]],57+k)};
/* ce contre part de la boule qui vient d'éclater : la flamme va au contre, elle reviendra ensuite à sa bougie */
function prend(th){const c=S.cfx;return!!c&&c.ser===th.ser&&(c.kind==='wave'||c.kind==='petals')&&th.vy!=null&&okOf(c.ser,x=>x.k==='vill').pop()===th}
/* la flamme d'un villageois couché pendant les contres qui la lui empruntent : elle part, puis revient */
function cflam(th,t){const c=S.cfx;if(!c||c.ser!==th.ser||!(c.kind==='wave'||c.kind==='petals'))return 1;const u=t-c.t0;return u<0?1:1-sm(u/.12)*(1-sm((u-1.08)/.2))}
/* le vortex : un filet de feu continu relie la mèche à la boule, des flammes y glissent, puis la queue quitte la mèche et tout s'enroule */
const walkerVortex=(th,t)=>{const V=vor(th,t),m=me(th);if(!V)return;const C=V.C,b=m.b||[C[0]+60,C[1]+30],f=chem(m.bf||b,C,t),k=V.k,sd=th.ti*100|0,d=V.d;if(d<0)m.bf=b;
  /* la boule naît étincelle quand la flamme l'atteint, puis grossit de ce qu'elle avale : une poussée par goutte reçue */
  let av=0,gb=0;for(let i=0;i<MVN;i++){const p=(k-i/MVN*.52)/.46;av+=sm((p-.72)/.28);gb=Math.max(gb,p>.8&&p<1.25?Math.sin((p-.8)/.45*Math.PI):0)}av/=MVN;const nz=sm((k-.3)/.12);
  const rb=MVR*nz*(.3+1.0*Math.pow(av,.75)+.12*gb*(k<1?1:0))*(1+(V.full?.05*Math.sin(V.tf*7):0)),sh=(V.full?Math.sin(t*50)*1.2:0)-7*av,ok=th.res==='ok'&&d>=0;
  if(!ok){const v1=cl(k/.5),v0=sm((k-.6)/.4)*.96;if(v1-v0>.03){X.save();X.globalAlpha*=V.al;const L=Math.min(v1,.98);FX_.ruban(X,v=>f(v)[0],v=>f(v)[1],v0,L,(.62+.5*Math.sin(cl(k)*Math.PI))*(1-.5*sm((k-.85)/.15)),t,TR.flam);X.restore()}
    if(rb>1){const o=X.globalAlpha;X.globalAlpha=o*V.al;for(const [q,col]of[[1.04,'#8e3c12'],[.8,'#d9731c'],[.5,'#ffb648']]){X.fillStyle=col;X.beginPath();X.arc(C[0]+sh-rb*.12*(1-q),C[1]-rb*.12*(1-q),rb*q,0,TAU);X.fill()}X.globalAlpha=o}if(rb>1)noyau(X,'flame',C[0]+sh,C[1],rb,{al:V.al,seed:sd,time:t,gy:HYF});
    for(let i=0;i<MVN;i++){const r=((i*.618)%1),s0=i/MVN*.52,p=cl((k-s0)/.46);if(p<=0)continue;const e=p*p*(1.6-.6*p);let q=f(Math.min(1,e)),q2=f(Math.min(1,e+.02));if(p>=1){const a=-7.65-t*(3.6+r)-i*2.4,R=Math.max(rb,MVR*.4)*(.35+r*.7);q=[C[0]+sh+Math.cos(a)*R,C[1]+Math.sin(a)*R*.86];q2=[q[0]+Math.sin(a)*4,q[1]-Math.cos(a)*4]}else{const w=Math.sin(e*9+i*2+t*5)*5*Math.sin(e*Math.PI);q=[q[0]+w*.4,q[1]+w];q2=[q2[0]+w*.4,q2[1]+w]}goutte(X,q[0],q[1],Math.atan2(q2[1]-q[1],q2[0]-q[0]),(1.7+r*1.3)*(.7+.3*Math.min(1,p*4)),V.al)}
    if(rb>1){X.save();X.globalAlpha*=V.al;noyauDessus(X,'flame',C[0]+sh,C[1],rb,V.full?cl(V.tf/.5):0,sd);X.restore()}return}
  /* relâché à temps : elle éclate ; une flamme repart et rallume sa bougie */
  rayons(X,C,d/.36,46,9,sd,['#f2a43a','#fffbea']);for(let i=0;i<MVN;i++){const r=((i*.618)%1),a=i/MVN*TAU+r,v=(60+110*r)*(1-Math.exp(-d*5)),x=C[0]+Math.cos(a)*v,y=C[1]+Math.sin(a)*v*.8+110*d*d;goutte(X,x,y,Math.atan2(Math.sin(a)*(1-d)+d*1.4,Math.cos(a)),(2.4+r*1.4)*(1-d/.75),1-cl((d-.3)/.4))}
  if(d<.54&&m.g&&!prend(th)){const g=m.g,q=sm(cl((d-.02)/.5)),[fx,fy]=traj(C,[lerp(C[0],g[0],.5),Math.min(C[1],g[1])-64],g);FX_.ruban(X,fx,fy,Math.max(0,q-.34),q,.9,t,TR.flam);goutte(X,fx(q),fy(q),Math.atan2(fy(q)-fy(Math.max(0,q-.03)),fx(q)-fx(Math.max(0,q-.03))),4.4,1)}};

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
    if(u>=KI){const v=u-KI,w=cl(v/.42),G=[Q.x-24,Q.y];/* le feu monte en vrille autour de lui */
      for(const o of[0,2.1,4.2]){const g=y=>o+y*8.5,RX=62*Q.s/1.2,hh=275*Q.s/1.2;feu(y=>G[0]+Math.cos(g(y))*RX*(1-y*.55),y=>G[1]-y*hh+Math.sin(g(y))*10,sm((v-.16)/.5)*.98,ez(w),1.15*(1-sm((v-.35)/.45)),TN+o,TR.fort)}
      frappe(X,T0,v,125,71,Q.y);onde(X,G[0],G[1],130,.2,v/.7);eclats(X,Q.x-40,Q.y-6,v,12,[AMB[2],'#5f8a2a',AMB[1]],250,71,Q.y+4)}},
  wave(u,L,ser){const TH=okOf(ser,x=>x.k==='vill'),V=TH.map(sleepAt),x0=HXF+44,x1=SL[LD].x+30,f=cl(u/KI),e=f*f*.3+f*.7,xf=lerp(x0,x1,e),z=1-sm((u-KI)/.5),T0=chest(LD);
    /* une houle de feu bas roule sur la mousse ; au passage, chaque bougie lui donne sa flamme */
    if(z>0){const h=lerp(34,86,sm(f*1.3))*z,y=HYF+6;X.save();for(const [k,col]of[[1,'#b5521a'],[.8,'#f08a28'],[.56,'#ffc65a'],[.3,'#fffbea']]){const H_=h*k,Lg=150*k*(.4+.6*f),X0_=xf+16*k,w=Math.sin(TN*19+k*4)*3;X.fillStyle=col;X.beginPath();X.moveTo(xf-Lg-30*k,y);X.bezierCurveTo(xf-Lg*.6,y-H_*.12+w,xf-Lg*.42,y-H_*.62+w,xf-H_*.32,y-H_*.98);X.bezierCurveTo(xf+H_*.1,y-H_*1.22,xf+H_*.62,y-H_*1.0,xf+H_*.62,y-H_*.6);X.bezierCurveTo(xf+H_*.42,y-H_*.8,xf+H_*.12,y-H_*.76,xf+H_*.1,y-H_*.46);X.bezierCurveTo(xf+H_*.1,y-H_*.2,X0_+H_*.18,y-H_*.08,X0_+H_*.42,y);X.closePath();X.fill()}
      for(let i=0;i<7;i++){const q=(TN*2.6+i/7)%1;goutte(X,xf-10-q*120,y-h*(.9-.5*q)-20*q+Math.sin(i*3+TN*9)*5,-.5-q,4.5*(1-q)*z,.9)}X.restore()}
    V.forEach(([vx,vy,s],j)=>{const c0=[vx-14*s,vy-17*s],tP=KI*cl((c0[0]-x0)/(x1-x0)),q=cl((u-Math.max(0,tP-.12))/.22);if(q>0&&q<1&&u<KI){const to=[xf-6,HYF-58],a=prend(TH[j])?CB():c0,[fx,fy]=traj(a,[lerp(a[0],to[0],.3),a[1]-(a===c0?70:20)],to);FX_.ruban(X,fx,fy,Math.max(0,q-.45),q,.9,TN,TR.flam);goutte(X,fx(q),fy(q),Math.atan2(fy(q)-fy(Math.max(0,q-.04)),fx(q)-fx(Math.max(0,q-.04))),5,1)}
      retour(u,c0,j)});
    if(u>=KI){const v=u-KI;for(const i of IDS){const Q=SL[i],w=v-Math.abs(Q.x-x1)/900;for(const o of[0,3.1])if(w>0)feu(y=>Q.x-18+Math.cos(o+y*6)*40*Q.s*(1-y*.5),y=>Q.y-y*150*Q.s,sm((w-.12)/.5)*.98,ez(cl(w/.35)),.95*(1-sm((w-.3)/.4)),TN+o+i,TR.fort);onde(X,Q.x-18,Q.y,95*Q.s,.2,w/.6,.8);braisesV(X,[Q.x-20,Q.y-60*Q.s],w/1.2,LB.lowMem?3:7,70,i*7+1,true,Q.y)}frappe(X,T0,v,100,77,SL[LD].y)}},
  petals(u,L,ser){const th=srcOK(ser,x=>x.k==='vill'),T0=chest(LD),V=th?sleepAt(th):null,c0=V?[V[0]-14*V[2],V[1]-17*V[2]]:null;
    if(c0){if(u<.26){const a=prend(th)?CB():c0,[fx,fy]=traj(a,[lerp(a[0],L[0],.5),Math.min(L[1],a[1])-(a===c0?56:20)],L),q=sm(u/.18),b=sm((u-.1)/.15);FX_.ruban(X,fx,fy,b*.98,q,1,TN,TR.flam);if(q<1)goutte(X,fx(q),fy(q),Math.atan2(fy(q)-fy(Math.max(0,q-.04)),fx(q)-fx(Math.max(0,q-.04))),5.4,1)}retour(u,c0,0)}
    if(u>.14&&u<.4)rayons(X,L,(u-.14)/.26,42,9,3,['#f2a43a','#fffbea']);
    /* la lanterne la rend au centuple : trois tresses de feu et leurs pétales */
    const mm=[lerp(L[0],T0[0],.5),Math.min(L[1],T0[1])-88],[fx,fy]=traj(L,mm,T0),q=cl((u-.16)/(KI-.16)),e=q*q*.35+q*.65;
    if(u>.16&&u<KI+.28){const tl=u<KI?Math.max(0,e-.55):.45+.54*sm((u-KI)/.28);for(let j=0;j<3;j++){const w=v=>j*2.094+v*9-u*6,R=v=>25*Math.sin(cl(v)*Math.PI);feu(v=>fx(v)+Math.cos(w(v))*R(v)*.5,v=>fy(v)+Math.sin(w(v))*R(v),tl,Math.max(tl+.021,e),1.1,TN+j,TR.fort)}}
    for(let i=0;i<(LB.lowMem?12:24);i++){const r=(i*.618)%1,v=cl((u-.17-i*.0045)/(KI-.16));if(v<=0)continue;let x,y,a,r1=4.4+r*2;if(v<1){const g=v*v*.35+v*.65,w=i*2.4+g*10-u*5,R=(24+r*14)*Math.sin(g*Math.PI);x=fx(g)+Math.cos(w)*R*.6;y=fy(g)+Math.sin(w)*R;a=Math.atan2(fy(Math.min(1,g+.03))-fy(Math.max(0,g-.03)),fx(Math.min(1,g+.03))-fx(Math.max(0,g-.03)))}
      else{const z=u-KI;if(z>1.05)continue;const w=i/24*TAU+z*(5-2*z),R=mix(18,60+38*r,ez(cl(z/.35)))*(1-.5*sm((z-.35)/.6));x=T0[0]+Math.cos(w)*R;y=T0[1]+Math.sin(w)*R*.42+(r-.5)*60*cl(z*3)-(40+90*r)*z*z;a=Math.atan2(Math.cos(w)*.42-.5*z,-Math.sin(w));r1*=1-sm((z-.25-r*.2)/.5)}goutte(X,x,y,a,r1,1)}
    if(u>=KI)frappe(X,T0,u-KI,110,87,SL[LD].y)},
  r2(u,L,ser){okOf(ser,x=>x.k==='vill').map(sleepAt).forEach(([x,y,s],j)=>{const p=[x-14*s,y-17*s],a=cl((u-.08-j*.06)/.26),[fx,fy]=traj(L,[lerp(L[0],p[0],.5),L[1]-44],p);if(a>0&&a<1)FX_.ruban(X,fx,fy,Math.max(0,sm(a)-.4),sm(a),.8,TN+j,TR.flam);rayons(X,p,(u-.33-j*.06)/.35,30,8,j+3,['#f2a43a','#fffbea'])});counterP1(u,L,false)}};
/* la flamme empruntée revient à sa bougie */
function retour(u,c0,j){const q=cl((u-.72-j*.05)/.4);if(q<=0||q>=1)return;const T0=chest(LD),e=sm(q),[fx,fy]=traj(T0,[lerp(T0[0],c0[0],.5),T0[1]-60],c0);FX_.ruban(X,fx,fy,Math.max(0,e-.22),e,.7,TN,TR.flam);goutte(X,fx(e),fy(e),Math.atan2(fy(e)-fy(Math.max(0,e-.03)),fx(e)-fx(Math.max(0,e-.03))),4,1)}
/* contre de rage : la charge et la foudre sont celles du jeu (GF1) ; le feu court au sol jusqu'au meneur */
const counterP1=(u,L,ult,pend)=>{const Q=SL[LD],tg=[Q.x-14,Q.y-200*Q.s],hit=ult?P1.end.boom:P1.riposte.hitRage,run=ult?P1.end.channel:BIGR.run;GF1.charge(X,u,L,run);
  if(!ult&&u>.28&&u<hit+.5){const f=cl((u-.28)/.5),e=sm(f),z=1-sm((u-hit)/.45),a=[L[0]+10,HYF+5],bx=Q.x-34,at=pend?CTN.meche(L):v=>[lerp(a[0],bx,v),HYF+5+Math.sin(v*13)*3];for(let i=0;i<22;i++){const v=i/21;if(v>e)break;const p=at(v),h=(20*Math.exp(-(e-v)*2.2*(f<1?1:.6))+8)*z*(.75+.3*Math.sin(TN*17+i*2.1));flammeA(X,p[0],p[1]+2,6*z,h,4*Math.sin(TN*7+i),TN*13+i,.95)}if(f<1)FX_.ruban(X,v=>at(v)[0],v=>at(v)[1]-4,Math.max(0,e-.3),e,1.4,TN,TR.fort)}
  if(!ult){GF1.apotheose(X,u,hit,tg,HYF+4);GF1.foudre(X,u,hit,tg,ult,HYF+4);if(u>=hit){frappe(X,tg,u-hit,120,61,HYF+10);eclats(X,tg[0],tg[1],u-hit,20,[BOIS[2],BOIS[3],VE[2],AMB[2]],320,61,HYF+10)}}};

/* ===== la fin : les flammes convergent, le bouclier enfle, l'onde roule sur eux ===== */
const drawEnd=(t,L)=>{if(S.mode!=='ko')return;const E=P1.end,u=t-S.koT;counterP1(u,L,true);
  if(u>E.channel-.25&&u<E.boom){const v=cl((u-E.channel)/(E.boom-E.channel)),r=lerp(E.r0,E.r1,ez(v)),n=LB.lowMem?9:18;
    for(let i=0;i<n;i++){const z=((i*.618)%1)*.55,q=(u-E.channel+.25-z)/.75;if(q<=0||q>=1)continue;const a=-Math.PI*(.04+.92*((i*.381)%1)),R=r+230,f=y=>{const w=a+(1-y)*.55*(i%2?1:-1),rr=R*(1-y)+6;return[L[0]+Math.cos(w)*rr,L[1]+Math.sin(w)*rr*.8]},e=q*q*.7+q*.3;feu(y=>f(y)[0],y=>f(y)[1],Math.max(0,e-.24),e,1.1,t+i,TR.fort)}
    if(v>0){const sh=Math.sin(t*50)*2*v;X.save();X.translate(HXF+sh,HYF);/* dôme : une paroi de lumière, bord qui ondule comme une flamme */
      const paroi=(R,w,col,a)=>{X.globalAlpha=a;X.fillStyle=col;X.beginPath();const N=72;for(let i=0;i<=N;i++){const b=Math.PI+i/N*Math.PI,o=R+w*(.6+.28*Math.sin(i*.62+t*14)+.12*Math.sin(i*1.1-t*19))*Math.sin(i/N*Math.PI*.96+.06);i?X.lineTo(Math.cos(b)*o,Math.sin(b)*o):X.moveTo(Math.cos(b)*o,Math.sin(b)*o)}for(let i=N;i>=0;i--){const b=Math.PI+i/N*Math.PI,o=R-w*.5;X.lineTo(Math.cos(b)*o,Math.sin(b)*o)}X.closePath();X.fill()};
      X.globalAlpha=.1*v;X.fillStyle='#ffc65a';X.beginPath();X.arc(0,0,r,Math.PI,0);X.closePath();X.fill();paroi(r,20*v+4,'#c9601c',.75*v);paroi(r,12*v+3,'#ffae2a',.9*v);paroi(r,5*v+1.4,'#fff6d8',v);X.restore();
      for(let i=0;i<10;i++){const q=(u*1.4+i*.1)%1,a=Math.PI*(1+((i*.381)%1));goutte(X,HXF+Math.cos(a)*(r+4),HYF+Math.sin(a)*(r+4)-30*q,-Math.PI/2,6*(1-q)*v,.9)}}}
  if(u>=E.boom&&u<E.boom+1.6){const v=u-E.boom,R=E.r1+E.speed*v,z=1-sm(v/1.1);
    /* l'onde : un mur de flammes qui balaie le bois, l'anneau au-dessus, la terre qui saute */
    if(z>0&&R<1500){X.save();const N=60;for(let k=0;k<3;k++){const rr=R-k*56,w=(46-k*12)*z;if(rr<=0)continue;for(const [m_,col,a]of[[1,'#b5521a',.6],[.62,'#ffae2a',.85],[.26,'#fff6d8',1]]){X.globalAlpha=a*z*(1-k*.24);X.fillStyle=col;X.beginPath();for(let i=0;i<=N;i++){const b=Math.PI+i/N*Math.PI,o=rr+w*m_*(.55+.33*Math.sin(i*.7+k+t*17)+.12*Math.sin(i*1.3-t*23));i?X.lineTo(HXF+Math.cos(b)*o,HYF+Math.sin(b)*o*.62):X.moveTo(HXF+Math.cos(b)*o,HYF+Math.sin(b)*o*.62)}for(let i=N;i>=0;i--){const b=Math.PI+i/N*Math.PI,o=rr-w*m_*.7;X.lineTo(HXF+Math.cos(b)*o,HYF+Math.sin(b)*o*.62)}X.closePath();X.fill()}}
      const xf=HXF+R*.92;for(let i=0;i<9;i++){const x=xf-i*34;if(x>1040||x<HXF+40)continue;flammeA(X,x,HYF+26-i*3,26*z,(170-i*15)*z*(.8+.25*Math.sin(t*21+i*2)),46,t*15+i,.95)}X.restore()}
    for(let i=0;i<2;i++)onde(X,HXF,HYF+4,900,.16,(v-i*.2)/1,.8);rayons(X,[HXF+44,HYF-96],v/.45,170,13,123,['#f2a43a','#fffbea']);braisesV(X,[HXF+80,HYF-90],v/1.6,44,520,123,true,HYF+6)}
  if(u>E.glas&&u<E.glas+5){const v=u-E.glas,tb=TOWER;for(let i=0;i<3;i++)onde(X,tb[0],tb[1],66,1,(v-i*E.ecart)/1.4,.9)}};
/* pièces des sorts, cuites d'avance pendant l'entrée (EG.amorce) */
const amorce=()=>{const c=X;GC3.cuire(1);for(const f of[0,1,2.6])plaque(c,0,0,0,1,f,1);for(let j=0;j<5;j++)le(c,j,0,0,0,1);for(let j=0;j<3;j++)spr(c,'ec'+j,BXC,eclat(j),0,0,0,1);epine(c,0,0,0,1,1,.5);roseV(c,0,0,0,1,.5,1);eclot(c,0,0,0,1,.5);cloche(c,0,0,1,1,0,0,0);
  for(let j=0;j<2;j++)spr(c,'fe'+j,[-4,-15,30,24],feuille(j),0,0,0,1);spr(c,'pq',[-10,-22,24,28],piquant,0,0,0,1);spr(c,'pe',BXT,petP,0,0,0,1);spr(c,'peR',BXT,petR,0,0,0,1)};
return{epine,roseV,liana,ronce,vineS,racinePousse,impactV,roseBurst,relFx,drawEcorce,drawThorn,drawLiane,drawLianeR,drawWalker,walkerVortex,CTR,drawEnd,amorce}})();
const {epine,roseV,liana,ronce,vineS,racinePousse,impactV,roseBurst,relFx,drawEcorce,drawThorn,drawLiane,drawLianeR,drawWalker,walkerVortex,CTR,drawEnd}=SO;
