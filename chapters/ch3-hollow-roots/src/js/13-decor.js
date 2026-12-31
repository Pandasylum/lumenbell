/* ---------- le paysage du C3 (DV) : même lieu pour les trois phases, l'intro et l'outro ----------
   Planche validée le 22 déc. 2026 : docs/planches/c3-fonds-cines.html ; décision docs/decisions/2026-12-22-c3-fonds-cines.md.
   draw(c,t,o) (options : voir 12-da.js) ; o.ph force la lumière. Quatre lumières (PALS) : I nuit claire, II vent vert bronze, III nuit froide,
   la plus sombre, 4 l'aube de l'outro. Ça s'assombrit à chaque phase ; la lune, le liseré et le lointain restent clairs derrière le boss.
   Les arbres (bois), le feuillage (touffe), le ciel, la tour et le parvis sont peints une fois par calque (lay), à la finesse du canvas, puis posés
   au pixel entier et sans lissage quand le repère le permet (pose). Ensemble LB.mem « c3-fond ». Temps et comptes : DV_T. */
const DV=(()=>{
const W=960,H=540,GY=432,HZ=418,VP=[451,418],TAU=Math.PI*2,rn=s=>LB.da.rn(s<0?7-s:s),B=LB.da.brush,AX=LB.ailes.X,XL=-AX,XR=W+AX,XW=W+2*AX;
const MOON=DEC.MOON,[MX,MY,MR]=MOON,TX=DEC.TX,TB=430,TP=DEC.TP,SOL=[708,440];
const wing=(a,b)=>AX?a.concat(b.filter(q=>q[0]>XL-30&&q[0]<XR+30)):a;
const DV_T={
  stars:12,clouds:[[118,330,4,1,0],[214,400,2.6,.9,1],[70,250,6,.9,0]],
  birds:{n:5,every:29,dur:14,size:4,flap:7,y:140},
  win:{f:2.1},smoke:[{x:75,y:350,f:.55,K:{n:7,life:15,rise:52,drift:-26,r:[1.6,8]}},{x:216,y:358,f:.5,K:{n:6,life:17,rise:42,drift:-20,r:[1.3,7]}}],
  mist:[[372,30,.34,5],[418,22,.36,8],[446,18,.3,12]],
  sway:[[.37,4.6,.006],[.43,6.4,.009]],owl:{x:203,y:163,blink:4.3,turn:.23,out:1.5,away:6.5,back:1.4},
  herbe:{f:1.1,amp:.16},feuilles:8,pous:18,luc:13,berceuse:1.8,pas:.45,
  cort:{n:4,v:.02,y0:452,s0:.3,ds:.0095,lane:[.3,.62,.45,.76]},
  ph:{1:{vent:1,brume:1,feuilles:1,nuage:1,voile:.0},2:{vent:1.8,brume:.9,feuilles:2.6,nuage:2.6,voile:.15},3:{vent:1.2,brume:1.1,feuilles:1.2,nuage:1.4,voile:1}},
  kCine:1.7};
/* ---- les trois lumières ---- */
const P1_={sky:[[0,'#0d1f38'],[.28,'#1d4457'],[.52,'#3d6f6d'],[.76,'#88a182'],[1,'#d2ca94']],moon:['#f4ecc2','#e0d5a4','#bfb589'],mer:['rgba(168,160,118,.42)','rgba(150,146,108,.36)'],
  lueur:['196,206,150',.2],rim:'240,236,190',brume:'198,212,170',
  cl:['#2f5863','#7c9a8c','rgba(16,44,58,.4)'],cl2:['#527a74','#a9b792','rgba(28,66,72,.36)'],
  r1:['#bcc496','#93aa88','#7f9c82'],r2:['#93aa82','#658776','#53786d'],r3:['#6d8f78','#406860','#335a56'],
  hill:['#9fb185','#5d8272','#4a7166'],wA:['#47706a','#365d5a','#86a588'],wB:['#24494b','#193a3f','#6e937c'],
  mid:['#1d3c41','#122b32','#7a9a7c'],fg:['#0f242c','#0a1a22','#3c5f5a'],
  lb:['#17383d','#22504d','#3a6f60','#84a877'],lf:['#0d252d','#153740','#24524d','#568063'],
  st:['#23434a','#466a66','#929f82'],stj:'rgba(10,28,34,.5)',mousse:['#3c6448','#5f8a55','#93ad66'],
  sol:['#c3c092','#93a27d','#64806f','#3f625c','#2a4a4c'],terre:'#3c5a4c',omb:'rgba(12,32,44,.46)',herbe:['#24483d','#3d6a4c','#8dab6a'],eau:['#a9b893','#2f5d62']};
const P2_={...P1_,sky:[[0,'#0b1a24'],[.28,'#1a3a3e'],[.52,'#3a5d4e'],[.76,'#7f8c5e'],[1,'#c9b476']],moon:['#f0e3b2','#dcc890','#b3a474'],mer:['rgba(160,142,92,.42)','rgba(142,130,86,.36)'],
  lueur:['196,190,122',.18],rim:'240,226,168',brume:'186,192,138',
  cl:['#2b4a48','#93996e','rgba(14,34,38,.5)'],cl2:['#4a6655','#b9b27c','rgba(22,48,46,.42)'],
  r1:['#b3b27c','#889872','#728a6a'],r2:['#8b9a6c','#5b7860','#4b6a58'],r3:['#66805e','#3a5a4c','#2f4e46'],
  hill:['#97a06f','#567458','#456250'],wA:['#40625a','#304f4a','#84946a'],wB:['#213f3e','#17302f','#6d8560'],
  mid:['#1b3536','#112627','#7a8c62'],fg:['#0e2023','#09171b','#3e574a'],
  lb:['#16302f','#234640','#3f6450','#8c9a62'],lf:['#0c2124','#163434','#294c42','#5d7850'],
  st:['#223e40','#44605a','#959672'],mousse:['#3f5e3c','#66803f','#9aa552'],sol:['#c2b684','#918f69','#5f7560','#3a574c','#264140'],terre:'#38513f',omb:'rgba(10,26,32,.5)',herbe:['#24432f','#46653a','#98a05a'],eau:['#aaa67a','#2f544e']};
/* III : la nuit la plus sombre et la plus froide. Dérivée de la I : tout baisse, sauf la lune, le liseré et le lointain, qui restent plus hauts pour découper le boss */
const froid=(v,m)=>Array.isArray(v)?v.map(q=>Array.isArray(q)?[q[0],froid(q[1],m)]:froid(q,m)):typeof v!=='string'?v:v[0]==='#'?'#'+[1,3,5].map((i,j)=>Math.round(Math.min(255,parseInt(v.substr(i,2),16)*m[j])).toString(16).padStart(2,'0')).join(''):v;
const NUIT={sky:[.52,.63,.8],moon:[.88,.95,1.12],cl:[.56,.68,.84],cl2:[.54,.66,.82],r1:[.52,.65,.82],r2:[.5,.62,.79],r3:[.5,.61,.76],hill:[.5,.62,.79],wA:[.52,.61,.75],wB:[.58,.64,.76],mid:[.64,.68,.8],fg:[.7,.72,.82],lb:[.62,.66,.8],lf:[.66,.7,.82],st:[.62,.68,.82],mousse:[.56,.64,.76],sol:[.5,.62,.8],terre:[.56,.64,.8],herbe:[.56,.64,.76],eau:[.56,.68,.88]};
const P3_={...P1_,lueur:['168,196,206',.2],rim:'206,226,226',brume:'112,146,156',omb:'rgba(6,18,32,.5)',mer:['rgba(112,128,134,.42)','rgba(100,118,126,.36)']};for(const k in NUIT)P3_[k]=froid(P1_[k],NUIT[k]);
const P4_={...P1_,sky:[[0,'#5b7f93'],[.28,'#86a3a5'],[.52,'#b5bfa9'],[.76,'#e3cfa2'],[1,'#f3dca6']],moon:['#f8f3dd','#efe8cf','#e3dcc0'],mer:['rgba(196,196,172,.4)','rgba(188,190,168,.34)'],
  lueur:['255,238,196',.3],rim:'255,242,204',brume:'240,226,186',
  cl:['#93a9a8','#eadcb6','rgba(98,128,136,.35)'],cl2:['#c3bfa4','#fbeac0','rgba(140,152,140,.32)'],
  r1:['#e6d9aa','#c3c49e','#aab594'],r2:['#c3c497','#93a986','#7e9a80'],r3:['#a3b083','#6f8f74','#5c7f6c'],hill:['#cfcb98','#8fa87e','#76946f'],
  wA:['#7e9a80','#64836f','#c0c194'],wB:['#486a5f','#34544f','#a4b085'],mid:['#33544f','#223f41','#a9b182'],fg:['#1c3838','#13292c','#6b8468'],
  lb:['#35584c','#4c7558','#7a9b60','#c0c674'],lf:['#203f3c','#2f5747','#557b50','#9cac5f'],st:['#4a6664','#7a8f7e','#c4bd92'],mousse:['#4f7848','#7d9c51','#b9c06a'],
  sol:['#e0d2a0','#bcb788','#8fa07c','#688472','#476660'],terre:'#5d7a58',omb:'rgba(44,72,78,.32)',herbe:['#3a6242','#628a4b','#b6bd66'],eau:['#e6d9b0','#7fa09a']};
const PALS={1:P1_,2:P2_,3:P3_,4:P4_};let C=P1_;const RIM=a=>'rgba('+C.rim+','+a+')',BR=a=>'rgba('+C.brume+','+a+')';

/* ---- outils ---- */
const lin=LB.da.lg,poly=LB.da.poly,cl=(v,a,b)=>v<a?a:v>b?b:v,lp=(a,b,u)=>a+(b-a)*u;
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)],mix=(a,b,u)=>{const x=hex(a),y=hex(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*u).toString(16).padStart(2,'0')).join('')};
const line=(c,pts,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()};
/* courbe lisse par une suite de points */
const suite=(p,Q,first)=>{if(first)p.moveTo(Q[0][0],Q[0][1]);else p.lineTo(Q[0][0],Q[0][1]);for(let i=1;i<Q.length-1;i++)p.quadraticCurveTo(Q[i][0],Q[i][1],(Q[i][0]+Q[i+1][0])/2,(Q[i][1]+Q[i+1][1])/2);const z=Q[Q.length-1];p.lineTo(z[0],z[1])};
/* courbe échantillonnée (Catmull) : quelques points donnés, n points rendus */
const cour=(K,n)=>{const R=[];for(let i=0;i<=n;i++){const u=i/n*(K.length-1),j=Math.min(K.length-2,u|0),v=u-j,a=K[Math.max(0,j-1)],b=K[j],d=K[j+1],e=K[Math.min(K.length-1,j+2)],f=k=>.5*(2*b[k]+(d[k]-a[k])*v+(2*a[k]-5*b[k]+4*d[k]-e[k])*v*v+(3*b[k]-a[k]-3*d[k]+e[k])*v*v*v);R.push([f(0),f(1),f(2)])}return R};
/* bois rond : P = points [x, y, largeur] ; bandes d'ombre et de lune qui suivent la pièce, veines effilées, liseré. T = [base, ombre, lune] ; o = {s: côté de la lune (±1, automatique), rim, w, vei: veines} */
/* écorce : lanières en colonnes sur le cylindre, cassées à des hauteurs irrégulières ; ton selon la place (ombre, demi-teinte, flanc de lune), fente sombre dessous, arête claire dessus */
function ecorce(c,P,N,n,s,T,seed,fort){const r=rn(seed*3+17),W0=Math.max(...P.slice(1,n).map(p=>p[2])),wm=P[n>>1][2],m=cl(Math.round(wm/4.2),4,12),R=[mix(T[1],'#040c12',.42),T[1],mix(T[0],T[1],.45),T[0],mix(T[0],T[2],.45),T[2],mix(T[2],'#f0ecc4',.3)],nuit=cl((60-hex(T[0])[1])/60,0,1)*.1,ton=k=>{k=cl(k+nuit,0,1)*(R.length-1);const i=Math.min(R.length-2,k|0);return mix(R[i],R[i+1],k-i)};
  const pt=(u,v)=>{const q=cl(u,0,1)*n,i=Math.min(n-1,q|0),f=q-i,a=P[i],b=P[i+1],x=lp(a[0],b[0],f),y=lp(a[1],b[1],f),w=lp(a[2],b[2],f)/2*v*s;return[x+lp(N[i][0],N[i+1][0],f)*w,y+lp(N[i][1],N[i+1][1],f)*w]};
  let Lg=0;for(let i=1;i<=n;i++)Lg+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);
  for(let j=0;j<m;j++){const a0=Math.sin((-1+2*j/m)*1.42)/Math.sin(1.42),a1=Math.sin((-1+2*(j+1)/m)*1.42)/Math.sin(1.42),vm=(a0+a1)/2,lum=.2+.2*(1-vm*vm)+(vm>.12?.5*Math.pow((vm-.12)/.88,1.35):0)-(vm<-.45?.13:0);let u=-r()*.08;
    while(u<1){const l=(wm*(1.1+r()*2.3))/Lg,u1=u+l,d=(a1-a0),q=.5+r()*.5,L=[],Z=[],K=5,sl=(r()-.5)*l*.22;for(let k=0;k<=K;k++){const f=k/K,e=Math.sin(f*Math.PI)*.5+.5,w=d*.5*(.55+.42*e),x=vm+Math.sin(f*3+j)*d*.07;L.push(pt(u+l*f,x-w));Z.push(pt(u+l*f+sl,x+w))}
      const p=new Path2D();suite(p,L,true);suite(p,Z.slice().reverse());p.closePath();c.save();c.translate(s*N[n>>1][0]*-.9,1.1);c.globalAlpha=.55*fort;c.fillStyle=R[0];c.fill(p);c.restore();c.globalAlpha=fort;c.fillStyle=ton(lum+(q-.75)*.16);c.fill(p);
      if(vm>.1||r()<.25){c.globalAlpha=fort*(vm>.1?.75:.4);c.strokeStyle=ton(lum+.24);c.lineWidth=Math.max(.6,wm*.022);c.lineCap='round';const e=new Path2D();suite(e,Z.slice(0,2+Math.floor(r()*4)),true);c.stroke(e)}
      u=u1+(.4+r()*.8)*wm*.05/Lg}}
  c.globalAlpha=1;void W0}
function bois(c,K,n,T,o){o=o||{};const P=cour(K,n),r=rn(o.seed||7),N=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return[-dy/l,dx/l]});
  const m=P[n>>1],s=o.s||((MX-m[0])*N[n>>1][0]+(MY-m[1])*N[n>>1][1]>0?1:-1),at=(i,v)=>[P[i][0]+N[i][0]*P[i][2]/2*v*s,P[i][1]+N[i][1]*P[i][2]/2*v*s];
  const bande=(v0,v1,wb,i0,i1)=>{const A=[],Z=[];for(let i=i0||0;i<=(i1==null?n:i1);i++){A.push(at(i,typeof v0==='function'?v0(i):v0+wb*Math.sin(i*1.3+(o.seed||0))));Z.push(at(i,typeof v1==='function'?v1(i):v1))}const p=new Path2D();suite(p,A,true);suite(p,Z.reverse());p.closePath();return p};
  const all=bande(-1,1,0);c.fillStyle=T[0];c.fill(all);c.save();c.clip(all);
  c.fillStyle=T[1];c.fill(bande(-.3,-1.2,.12));c.globalAlpha=.55;c.fillStyle=T[2];c.fill(bande(.5,1.2,.1));c.globalAlpha=.6;c.fill(bande(.8,1.2,.06));c.globalAlpha=1;
  const nv=o.vei==null?Math.round(n*1.1):o.vei;for(let k=0;k<nv;k++){const v=-.9+r()*1.75,i0=Math.floor(r()*(n-3)),i1=Math.min(n,i0+3+Math.floor(r()*n*.35)),e=.035+r()*.05,L=i1-i0,w=i=>e*Math.sin((i-i0)/L*Math.PI),f=i=>v+.06*Math.sin(i*.8+k);
    c.globalAlpha=v>.3?.5:.55;c.fillStyle=v>.15&&r()<.6?T[2]:T[1];c.fill(bande(i=>f(i)-w(i),i=>f(i)+w(i),0,i0,i1))}
  c.globalAlpha=1;{const wm=P[n>>1][2];if(wm>=8.5&&n>=10&&o.ec!==0)ecorce(c,P,N,n,s,T,o.seed||7,o.ec||.7)}
  c.restore();
  if(o.rim!==0){const A=[];for(let i=0;i<=n;i++)A.push(at(i,.97));const p=new Path2D();suite(p,A,true);if(o.fon){const e=A[0],f=A[n],g=c.createLinearGradient(...e,...f);g.addColorStop(0,RIM(0));g.addColorStop(o.fon,RIM(0));g.addColorStop(Math.min(.8,o.fon+.4),RIM(o.rim||.5));g.addColorStop(1,RIM((o.rim||.5)*.35));c.strokeStyle=g}else c.strokeStyle=RIM(o.rim||.5);c.lineWidth=o.w||1.4;c.lineCap='round';c.stroke(p)}
  return{P,at,all}}
/* touffe de feuillage : lobes à bord de feuilles, trois tons décalés vers la lune, quelques feuilles claires. T = [sombre, moyen, clair, accroche] */
function lobe(p,x,y,R,r,k){const m=Math.max(6,Math.round(R/(k||5))),j=r()*TAU;for(let i=0;i<=m;i++){const a=j+i/m*TAU,d=R*(.84+r()*.06),px=x+Math.cos(a)*d,py=y+Math.sin(a)*d;if(!i){p.moveTo(px,py);continue}
    const am=a-TAU/m*.42,q=R*(1.06+r()*.16);p.quadraticCurveTo(x+Math.cos(a-TAU/m*.85)*R*1.12,y+Math.sin(a-TAU/m*.85)*R*1.12,x+Math.cos(am)*q,y+Math.sin(am)*q);p.quadraticCurveTo(x+Math.cos(a-TAU/m*.18)*R*1.0,y+Math.sin(a-TAU/m*.18)*R*1.0,px,py)}p.closePath()}
function touffe(c,x,y,rx,ry,seed,T,n,k,O){const r=rn(seed),L=[],l=Math.hypot(MX-x,MY-y)||1,ux=(MX-x)/l,uy=Math.min(-.12,(MY-y)/l)*.9;
  for(let i=0;i<n;i++){const a=i/n*TAU+r()*.7,q=.35+r()*.5;L.push([x+Math.cos(a)*rx*q,y+Math.sin(a)*ry*q,Math.min(rx,ry)*(.46+r()*.3)])}L.push([x,y,Math.min(rx,ry)*.8]);
  const S=new Path2D();L.forEach(q=>lobe(S,q[0],q[1],q[2],r,k));c.fillStyle=T[0];c.fill(S);c.save();c.clip(S);
  const cou=(d,z,col,al,f)=>{const p=new Path2D();L.forEach(q=>{if(f&&!f(q))return;lobe(p,q[0]+ux*q[2]*d,q[1]+uy*q[2]*d,q[2]*z,r,k)});c.globalAlpha=al;c.fillStyle=col;c.fill(p);c.globalAlpha=1};
  cou(.3,.8,T[1],1);cou(.55,.52,T[2],(O&&O.c)||.8,q=>(q[0]-x)*ux+(q[1]-y)*uy>-rx*.25);
  /* le feuillage se lit feuille à feuille : paquets sombres dans les creux, moyens puis clairs vers la lune */
  if(rx>=28&&(k||5)>=6)L.forEach((q,li)=>{const nb=Math.round(q[2]*q[2]*.02);for(const [t,d0,d1,al] of[[0,.3,1,.35],[1,.2,.95,.55],[2,.1,.95,.6],[3,.5,1,.4]]){const p=new Path2D();for(let i=0;i<nb*(t===3?.45:1);i++){const a=t===0?Math.atan2(-uy,-ux)+(r()-.5)*2.6:Math.atan2(uy,ux)+(r()-.5)*(t===1?5:2.3),d=q[2]*(d0+(d1-d0)*Math.sqrt(r())),X=q[0]+Math.cos(a)*d,Y=q[1]+Math.sin(a)*d,z=3+r()*2.6,g=1.35+(r()-.5)*1.7;p.moveTo(X,Y);p.quadraticCurveTo(X+Math.cos(g-.6)*z*.9,Y+Math.sin(g-.6)*z*.9,X+Math.cos(g)*z*1.7,Y+Math.sin(g)*z*1.7);p.quadraticCurveTo(X+Math.cos(g+.6)*z*.9,Y+Math.sin(g+.6)*z*.9,X,Y)}c.globalAlpha=al;c.fillStyle=t===0?mix(T[0],'#040c12',.35):T[t];c.fill(p)}});c.globalAlpha=1;c.restore();
  if(!(O&&O.nr)){const p=new Path2D();L.forEach(q=>{if((q[0]-x)*ux+(q[1]-y)*uy<rx*.1)return;for(let i=0;i<3;i++){const a=Math.atan2(uy,ux)+(r()-.5)*1.7,d=q[2]*(.86+r()*.12),px=q[0]+Math.cos(a)*d,py=q[1]+Math.sin(a)*d,z=(k||5)*(.5+r()*.45),b=a+(r()-.5)*1.6;p.moveTo(px,py);p.quadraticCurveTo(px+Math.cos(b-.6)*z*.8,py+Math.sin(b-.6)*z*.8,px+Math.cos(b)*z*1.5,py+Math.sin(b)*z*1.5);p.quadraticCurveTo(px+Math.cos(b+.6)*z*.8,py+Math.sin(b+.6)*z*.8,px,py)}});c.globalAlpha=.75;c.fillStyle=T[3];c.fill(p);c.globalAlpha=1}}
/* le côté de la lune s'éclaire dans la brume : dégradé posé dans une forme */
const versLune=(c,p,a,R)=>{const g=c.createRadialGradient(MX,MY+120,30,MX,MY+120,R||420);g.addColorStop(0,BR(a));g.addColorStop(1,BR(0));c.fillStyle=g;c.fill(p)};
const pied=(c,y0,y1,a,x0,x1)=>{c.fillStyle=lin(c,0,y0,0,y1,[[0,BR(0)],[1,BR(a)]]);c.fillRect(x0==null?XL:x0,y0,x1==null?XW:x1-x0,y1-y0)};

/* ---- ciel, lune, lointain ---- */
function sapin(p,x,y,h,w){p.moveTo(x-w*.12,y+6);const n=5;for(let i=0;i<n;i++){const u=i/n,yy=y-h*(.08+u*.86),ww=w*.5*(1-u*.86);p.lineTo(x-ww,yy+h*.05);p.quadraticCurveTo(x-ww*.45,yy-h*.03,x-ww*.42,yy-h*.09)}p.lineTo(x,y-h);for(let i=n-1;i>=0;i--){const u=i/n,yy=y-h*(.08+u*.86),ww=w*.5*(1-u*.86);p.lineTo(x+ww*.42,yy-h*.09);p.quadraticCurveTo(x+ww*.45,yy-h*.03,x+ww,yy+h*.05)}p.lineTo(x+w*.12,y+6);p.closePath()}
function foret(c,base,h,seed,T,o){o=o||{};const XL=o.x0==null?-AX:o.x0,XR=o.x1==null?W+AX:o.x1,XW=XR-XL;const r=rn(seed),p=new Path2D(),pas=o.pas||20;let x=XL-40;
  p.moveTo(XL-60,H);p.lineTo(XL-60,base);for(let q=XL-60;q<XR+60;q+=60)p.quadraticCurveTo(q+30,base-h*.22*(1+Math.sin(q*.013+seed)),q+60,base-h*.05*Math.sin(q*.02));p.lineTo(XR+60,H);p.closePath();
  while(x<XR+40){const y=base+2+Math.sin(x*.011+seed)*h*.16,k=.62+r()*.62;if(r()<(o.pin||.55))sapin(p,x,y+4,h*k*1.5,h*(.5+r()*.2));else{const R=h*(.24+r()*.16);p.rect(x-1.2,y-h*k*.6,2.4,h*k*.6+6);for(let i=0;i<4;i++)lobe(p,x+(i-1.5)*R*.62,y-h*k*.62-(i%3?R*.36:0),R*(.7+r()*.3),r,o.k||4)}x+=pas*(.6+r()*.8)}
  c.fillStyle=T[0];c.fill(p,'nonzero');c.save();c.clip(p);const d=h*.09;for(const s of[[-1,1]]){c.save();c.translate(-d,d*.8);c.fillStyle=T[1];c.fill(p);c.restore();c.save();c.beginPath();c.rect(XL-60,base-h*.35,XW+120,H);c.clip();c.translate(-d*2.6,d*3.4);c.fillStyle=T[2];c.fill(p);c.restore()}
  c.restore();versLune(c,p,o.lu==null?.5:o.lu);return p}
const HOUSES=wing([[34,370,18],[63,378,23],[95,366,17],[130,381,25],[168,374,19],[206,386,22],[246,384,16]],[[-26,373,18],[-64,379,22],[-104,370,17],[-142,378,20]]);
/* une maison du village : la maison commune (LB.vol.maison6) dans la brume du val, la lune à droite ; peinte trois fois plus grand puis réduite. x, y : sa fenêtre est à (x, y-.3w), là où la lueur vacille */
function maison(c,[x,y,w],i){const m=(a,b,u)=>mix(a,b,u),R={pierre:[m(C.wB[1],C.r3[2],.3),C.r3[2],C.r3[1],C.r3[0],C.r2[0],C.r1[0]],corne:[C.wB[1],m(C.wB[0],'#4a3a28',.35),m(C.r3[1],'#7a6242',.35),m(C.r3[0],'#a08a5c',.35),m(C.r2[0],'#d2bd86',.4)],etole:[C.wB[0],C.r3[2],m(C.r3[1],C.wA[0],.4),C.r3[0],m(C.r2[0],C.sol[0],.3),C.sol[0]],ombre:[C.wB[1],C.wB[0]],fer:[C.wB[1],C.r3[1]],laiton:[C.wB[0],C.r2[0]],lum:['#c8652a','#ffd98e'],rouille:[C.wB[0],C.r3[0]]};
  const k=1/3,W_=w*1.3/k,n=i||0;c.save();c.translate(x,y);c.scale(k,k);LB.vol.maison6(c,-W_*.138,0,W_,W_*.5,31+n*7,.42,{R,d:1,lune:-1,type:n%4===2?1:0});c.restore()}
function lune(c,MX,MY,MR){
  LB.da.glow(c,MX,MY,MR*1.9,C.lueur[0],C.lueur[1]);
  LB.vol.lune(c,MX,MY,MR,[mix(C.moon[0],'#ffffff',.25),C.moon[0],C.moon[1],mix(C.moon[2],C.cl2[0],.62)],9)}
/* une nuée sans trait (LB.vol.nues) ; x son milieu, y son bas ; T [corps, bord de lune] */
const nue=(c,x,y,w,h,sd,T,al)=>LB.vol.nues(c,x-w/2,y-h*.95,w,h*1.15,sd,hex(mix(T[0],T[1],.52)).join(),hex(mix(T[0],C.sky[1][1],.3)).join(),al||.92,1);
function* paintSky(c){const r=rn(5);c.fillStyle=lin(c,0,0,0,GY,C.sky);c.fillRect(XL,0,XW,H);
  B(c,null,[XL-60,10,XW+60,130],30,'rgba(120,180,190,.045)',41,-.05,260,16);B(c,null,[XL-60,130,XW+60,130],34,BR(.05),43,-.05,240,13);yield;B(c,null,[XL-60,230,XW+60,110],28,RIM(.07),47,-.03,220,9);
  for(let i=0;i<Math.round(130*XW/W);i++){const x=XL+r()*XW,y=r()*r()*230;c.fillStyle='rgba(240,242,222,'+(.12+r()*.55)+')';c.fillRect(x,y,r()<.9?1:2,1)}
  yield;lune(c,MX,MY,MR);yield;
  nue(c,196,306,330,92,11,C.cl2);nue(c,404,318,250,70,29,C.cl2);yield;nue(c,905,312,400,100,23,C.cl2);nue(c,600,322,330,64,37,C.cl2);if(AX)nue(c,XL+40,250,260,46,31,C.cl)}
function* paintFar(c){
  foret(c,342,34,3,C.r1,{pas:15,k:3,lu:.55});pied(c,318,372,.55);yield;
  foret(c,366,44,8,C.r2,{pas:20,k:3.4,lu:.45});pied(c,346,398,.4);yield;
  const hill=new Path2D();hill.moveTo(XL-20,H);hill.lineTo(XL-20,378);if(AX)hill.quadraticCurveTo(XL*.5-20,356,-20,368);hill.quadraticCurveTo(60,344,150,356);hill.quadraticCurveTo(250,366,330,400);hill.lineTo(440,424);hill.lineTo(440,H);hill.closePath();
  c.fillStyle=C.hill[0];c.fill(hill);c.save();c.clip(hill);c.translate(-3,4);c.fillStyle=C.hill[1];c.fill(hill);c.translate(-20,20);c.fillStyle=C.hill[2];c.fill(hill);c.restore();
  /* chemin du village, champs en bandes */
  c.save();c.clip(hill);c.strokeStyle=mix(C.hill[1],C.sol[0],.5);c.lineCap='round';[[7,0],[3,1]].forEach(([w,k])=>{c.globalAlpha=k?.5:.55;c.lineWidth=w;c.beginPath();c.moveTo(430,430);c.quadraticCurveTo(300,424,262,404);c.quadraticCurveTo(220,388,140,392);c.quadraticCurveTo(60,392,XL,398);c.stroke()});c.globalAlpha=1;B(c,null,[XL,372,360-XL,50],26,RIM(.09),311,.16,60,3);c.restore();yield;
  HOUSES.forEach((h,i)=>maison(c,h,i));yield;pied(c,376,424,.4);
}
/* ---- rangs d'arbres dans la brume : fût en volume, fourches, pied évasé ---- */
function arbre(c,x,w,base,lean,T,o){o=o||{};const r=rn(o.seed||Math.round(x*7+900)),top=-20,K=[];const dx=lean*90,cx=u=>x+dx*(1-u)+Math.sin(u*5.2+x)*w*.34;
  for(let i=0;i<=8;i++){const u=i/8;K.push([cx(u),lp(top,base,u),w*(.72+.24*u+(u>.8?Math.pow((u-.8)/.2,2)*.75:0))])}
  /* fourches et rameaux */
  const nb=o.nb==null?3:o.nb;for(let i=0;i<nb;i++){const u=.16+i*.17+r()*.06,s=(i+(o.pa||0))%2?1:-1,l=w*(3.2+r()*3.4),y=lp(top,base,u),x0=cx(u),B1=[[x0,y+w*.3,w*.46],[x0+s*l*.45,y-l*.16,w*.32],[x0+s*l*.8,y-l*.46,w*.2],[x0+s*l,y-l*.8,w*.07]];
    bois(c,B1,8,T,{seed:x+i,rim:(o.rim||.4)*.8,vei:0,w:1});if(l>w*4){const m=B1[1];bois(c,[[m[0],m[1],w*.22],[m[0]+s*l*.2,m[1]+l*.02,w*.14],[m[0]+s*l*.42,m[1]-l*.1,w*.05]],6,T,{seed:x+i+5,rim:.2,vei:0,w:.8})}}
  /* contreforts */
  [[-1,.95],[1,.95],[.3,.6]].forEach(([s,k],i)=>{const l=w*1.5*k;bois(c,[[x+s*w*.18,base-w*1.7*k,w*.34],[x+s*w*.5,base-w*.5*k,w*.36],[x+s*(w*.45+l*.55),base+1,w*.26],[x+s*(w*.4+l),base+3,w*.08]],8,T,{seed:x+i*3,rim:(o.rim||.4)*.7,vei:0,w:1})});
  const q=bois(c,K,16,T,{seed:Math.round(x)+3,rim:o.rim||.4,vei:o.vei==null?10:o.vei,w:o.w||1.3});
  if(o.n)o.n.forEach(([u,z])=>noeud(c,cx(u)+w*.04,lp(top,base,u),w*z,w*z*1.5,T));return q}
function noeud(c,x,y,rx,ry,T){c.fillStyle=T[2];c.globalAlpha=.6;c.beginPath();c.ellipse(x,y,rx*1.5,ry*1.32,0,0,TAU);c.fill();c.globalAlpha=1;c.fillStyle=T[0];c.beginPath();c.ellipse(x-rx*.14,y+ry*.08,rx*1.3,ry*1.16,0,0,TAU);c.fill();c.fillStyle=mix(T[1],'#050d12',.45);c.beginPath();c.ellipse(x,y,rx*.86,ry*.82,0,0,TAU);c.fill();c.strokeStyle=RIM(.4);c.lineWidth=1;c.beginPath();c.ellipse(x,y,rx*.9,ry*.86,0,.3,1.9);c.stroke()}
const RA=wing([[92,9,424,-.05],[137,6,422,.07],[232,7,424,-.04],[352,7,424,.03],[574,8,425,.03],[866,8,426,-.04]],[[-26,8,425,.05],[-84,7,424,-.05],[-134,6,426,.05],[1002,8,425,-.05],[1062,6,423,.05],[1112,7,426,-.03]]);
const RB_=wing([[158,20,438,.06],[338,15,437,-.04],[588,16,438,-.05]],[[-62,19,438,.05],[-146,16,437,-.04],[1034,18,438,-.05],[1116,15,437,.04]]);
function buissons(c,y,h,seed,T,x0,x1,k){const r=rn(seed);let x=x0;while(x<x1){const w=26+r()*34,z=h*(.6+r()*.7);touffe(c,x,y-z*.28,w,z*.62,seed+Math.round(x),T,5,k||4,{c:.7});x+=w*(.8+r()*.6)}}
function* paintWood(c){
  foret(c,402,30,13,C.r3,{pas:24,pin:.35,k:4,lu:.42});pied(c,380,430,.34);yield;
  for(const [i,[x,w,b,l]]of RA.entries()){LD.coupe(c,x,w,b,l,LD.brule(x)?LD.noir(C.wA):C.wA,{nb:3,pa:i%2,rim:.34,vei:4,w:1},arbre);yield}pied(c,250,430,.42);yield;
  buissons(c,428,20,341,[C.wA[1],C.wA[0],C.wA[2],C.r1[0]],XL-10,XR+10,3.4);yield;pied(c,404,436,.4);yield;
  for(const [i,[x,w,b,l]]of RB_.entries()){LD.coupe(c,x,w,b,l,LD.brule(x)?LD.noir(C.wB):C.wB,{nb:3,pa:i%2+1,rim:.5,vei:9,n:i%2?[]:[[.52,.2]]},arbre);yield}
  c.save();c.beginPath();c.rect(XL,300,XW,150);c.clip();pied(c,330,446,.3);c.restore();yield;
  buissons(c,440,19,371,[C.wB[1],C.wB[0],C.wA[0],C.wA[2]],XL-10,372,3.6);yield;buissons(c,440,19,377,[C.wB[1],C.wB[0],C.wA[0],C.wA[2]],540,XR+10,3.6)}

/* ---- la tour des Racines : même silhouette, trois pans, pierres par paquets, lierre, racines qui la tiennent ---- */
const HB=84,HT=57,YT=TB-315,YC=TB-338,HC=66,hw=y=>HT+(HB-HT)*(y-YT)/(TB-YT),fx=(f,y)=>TX+f*hw(y);
const nichePath=()=>{const p=new Path2D(),TK=2.1;p.moveTo(TX-9*TK,TB+4);p.lineTo(TX-9*TK,TB-58*TK);p.quadraticCurveTo(TX,TB-74*TK,TX+9*TK,TB-58*TK);p.lineTo(TX+9*TK,TB+4);p.closePath();return p};
const baie=()=>{/* droite, comme l'ouverture bâtie (ouvre3) */const [x0,y0]=TP(TX-11,-128),w=TX-x0,y1=TP(TX,-150)[1],y2=TP(TX,-166)[1],p=new Path2D();p.moveTo(TX-w,y0);p.lineTo(TX-w,y1);p.quadraticCurveTo(TX,y2,TX+w,y1);p.lineTo(TX+w,y0);p.closePath();return p};
function lierre(c,pts,seed,k){const r=rn(seed),P=cour(pts.map(p=>[p[0],p[1],0]),Math.round(pts.length*7));c.strokeStyle=mix(C.mousse[0],C.fg[0],.5);c.lineWidth=1.8;const s=new Path2D();suite(s,P,true);c.stroke(s);
  P.forEach((q,i)=>{for(let j=0;j<2;j++){const a=r()*TAU,z=(3.2+r()*3.4)*(k||1)*(1-.35*i/P.length),x=q[0]+(r()-.5)*9*(k||1),y=q[1]+(r()-.5)*5;c.fillStyle=C.mousse[r()<.45?0:r()<.8?1:2];c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a-.8)*z,y+Math.sin(a-.8)*z,x+Math.cos(a)*z*1.5,y+Math.sin(a)*z*1.5);c.quadraticCurveTo(x+Math.cos(a+.8)*z,y+Math.sin(a+.8)*z,x,y);c.fill()}})}
/* une ouverture bâtie dans la face de la tour : claveaux en relief et leur ombre, épaisseur du mur vue du côté gauche, qui prend la lune, assises du tableau, appui qui déborde.
   x, y pied ; w demi-largeur ; h hauteur droite ; fl flèche de l'arc ; ep épaisseur ; b largeur des pierres ; fond(c, A, p) peint ce qui est au bout */
function ouvre3(c,x,y,w,h,fl,ep,b,sd,fond){const {creux}=LB.vol,r=rn(sd),p=(X,Y,Z)=>[x+X*(1-Z/260)+Z*.4,y-Y+(y-Y>TB-70?-1:1)*Z*.1],con=(w,h,k)=>{const L=[];for(let i=0;i<4;i++)L.push([-w,h*i/4]);for(let i=0;i<=8;i++){const t=i/8,u=1-t;L.push([-w*u*u+w*t*t,h*(u*u+t*t)+2*u*t*(h+k)])}for(let i=3;i>=0;i--)L.push([w,h*i/4]);return L},A=con(w,h,fl),E=con(w+b,h+b*.2,fl+b*1.7),n=A.length,K=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
  poly(c,E.map(([X,Y])=>p(X-2.2,Y-1.8,0)),'rgba(8,24,32,.42)');poly(c,E.map(q=>p(...q,0)),mix(C.st[0],'#0b1c24',.45));
  for(let i=0;i<n-1;i++){const cote=i<3||i>n-5,m=cote?Math.max(1,Math.round(h/4/15)):1;for(let j=0;j<m;j++){const v=.34+.24*r()+(i>=n/2?.2:0),g=.05,a=K(E[i],E[i+1],(j+g)/m),e=K(E[i],E[i+1],(j+1-g)/m),d=K(A[i],A[i+1],(j+1-g)/m),k=K(A[i],A[i+1],(j+g)/m),f=mix(C.st[1],C.st[2],v);poly(c,[a,e,d,k].map(q=>p(...q,-1)),f);line(c,[p(...a,-1),p(...e,-1)],RIM(i>=n/2?.5:.26),1);line(c,[p(...k,-1),p(...d,-1)],'rgba(8,24,32,.4)',.9)}}
  creux(c,p,A,ep,-1,(c,B)=>{c.save();c.clip(B);fond(c,A,p);c.restore()},(nx,ny)=>[mix(C.st[1],C.st[2],.62-.5*Math.abs(ny)),mix(C.st[1],C.st[0],.3+.3*Math.abs(ny)),RIM(.35)]);
  {const m=Math.max(1,Math.round(h/16));for(let j=1;j<m;j++){const Y=h*j/m;line(c,[p(-w,Y,-1),p(-w,Y,ep)],C.stj,1)}}
  /* l'appui */{const e=b+2.5,a=p(-w-e,0,-2),d=p(w+e,0,-2),k=Math.min(6,2+w*.2);poly(c,[[a[0]+3,a[1]+k],[d[0],d[1]+k],[d[0]-2,d[1]+k*1.9],[a[0]+5,a[1]+k*1.9]],'rgba(8,24,32,.4)');poly(c,[[a[0],a[1]],[d[0],d[1]],[d[0]-.6,d[1]+k],[a[0]+.6,a[1]+k]],mix(C.st[1],C.st[0],.3));poly(c,[[a[0],a[1]],[a[0]+2.5,a[1]-k*.5],[d[0]-2.5,d[1]-k*.5],[d[0],d[1]]],mix(C.st[2],C.sol[0],.3));line(c,[[a[0]+2.5,a[1]-k*.5],[d[0]-2.5,d[1]-k*.5]],RIM(.6),1)}}
function* paintTower(c){const r=rn(31),F=[[-1,-.4,C.st[0]],[-.4,.4,C.st[1]],[.4,1,C.st[2]]];
  /* trois pans, les mêmes rangs qui font le tour ; sur les côtés ils filent vers l'horizon. Chaque pierre a sa face, ses arêtes, son ton */
  const TI=(f,y)=>y+Math.max(0,(Math.abs(f)-.4)/.6)*(HZ-y)*.024,RG_=[];{let y=TB;while(y>YT+9){const h=13.5+r()*3.6;RG_.push([y,y-h<YT+9?YT-1:y-h]);y-=h}}
  for(const [fi,[a,b,col]]of F.entries()){const p=new Path2D();p.moveTo(fx(a,TB),TB);p.lineTo(fx(a,YT),TI(a,YT));p.lineTo(fx(b,YT),TI(b,YT));p.lineTo(fx(b,TB),TB);p.closePath();c.fillStyle=mix(col,'#0b1c24',.55);c.fill(p);c.save();c.clip(p);
    PI3.pan(c,(u,y)=>{const f=lp(a,b,u);return[fx(f,y),TI(f,y)]},RG_,{sd:310+fi,lp:fi===1?19:21,l:y=>(b-a)*hw(y)*(fi===1?1:1.3),v:[.13,.2,.2][fi],g:(u,y)=>[.13+.1*u,.38+.13*u,.86+.12*u][fi]+.05*(TB-y)/300-(y>TB-26?.07:0)});
    /* le temps : coulées sombres sous la saillie, brume au pied */
    B(c,null,[TX-90,YT,180,320],16,fi===2?RIM(.08):BR(.04),33+fi,-1.5,60,9);B(c,null,[TX-90,YT,180,150],15,'rgba(8,26,34,.13)',36+fi,-1.55,62,6);c.fillStyle=lin(c,0,YT,0,YT+34,[[0,'rgba(8,24,32,.5)'],[1,'rgba(8,24,32,0)']]);c.fillRect(TX-90,YT,180,34);c.restore();yield}
  line(c,[[fx(.4,TB),TB],[fx(.4,YT),YT]],RIM(.2),1);line(c,[[fx(1,TB),TB],[fx(1,YT),TI(1,YT)]],RIM(.7),1.6);
  /* le haut : corbeaux, cordon, parapet et merlons, chacun ses pierres ; vu d'en bas, on voit leur dessous et leur flanc, jamais leur dessus */
  const K3=[.16,.46,.92],fa=d=>d<-HC*.4?0:d<HC*.4?1:2,HA=(d,y)=>[TX+d,TI(d/HC,y)];
  poly(c,[HA(-HC,YC+2),HA(-HC*.4,YC+2),HA(HC*.4,YC+2),HA(HC,YC+2),HA(HC,YT+1),HA(HC*.4,YT+1),HA(-HC*.4,YT+1),HA(-HC,YT+1)],PI3.ton(.03));
  for(let i=0;i<9;i++){const d=-HC+9+i*(HC*2-18)/8,f=fa(d),k=K3[f],q=rn(520+i);poly(c,[HA(d-5,YT),HA(d+3.4,YT),HA(d+1,YT+16),HA(d-5.4,YT+13)],'rgba(8,24,32,.42)');PI3.taille(c,[HA(d-2.4,YT+8.6),HA(d+2.4,YT+8.6),HA(d+3.8,YT-.5),HA(d-3.8,YT-.5)],k*.86,q,3);line(c,[HA(d+2.3,YT+8.4),HA(d+3.6,YT)],RIM(f===2?.6:.2),.8)}
  [[-1,-.4],[-.4,.4],[.4,1]].forEach(([a,b],f)=>{const S_=(u,y)=>HA(lp(a,b,u)*HC,y),l=()=>(b-a)*HC*(f===1?1:1.3);PI3.pan(c,S_,[[YT-4.4,YC+.6]],{sd:540+f,lp:17,l,v:.2,g:()=>K3[f],z:2.4});PI3.pan(c,(u,y)=>{const e=lp(a,b,u)*(HC+1.8);return[TX+e,TI(e/HC,y)]},[[YT+.6,YT-4.2]],{sd:550+f,lp:22,l,v:.12,g:()=>K3[f]+.1,z:3})});
  [[-66,18,10],[-36,16,7],[-6,20,9],[28,15,6],[50,16,11]].forEach(([d,w,h],i)=>{const f=fa(d+w/2),q=rn(560+i),e=d+w/2<0?1:-1,x0=e>0?d+w:d,t=2.6*q();/* la joue qu'on voit dans le créneau */poly(c,[HA(x0,YC+.6),HA(x0+e*3.2,YC-.6),HA(x0+e*3,YC-h*.86),HA(x0,YC-h)],PI3.ton(e>0?.1:.05));
    PI3.taille(c,[HA(d,YC+.4),HA(d+w,YC+.4),HA(d+w-.4,YC-h-(i%2?t:0)),HA(d+.4,YC-h-(i%2?0:t))],K3[f]+.05,q,2.2);if(w>15.5)line(c,[HA(d+w*.52,YC),HA(d+w*.5,YC-h*.9)],'rgba(8,24,32,.6)',.8)});
  line(c,[HA(HC,YC),HA(HC,YT)],RIM(.7),1.6);
  /* baie, meurtrière et porte murée : la même ouverture bâtie, chacune à sa taille */
  {const [x0,y0]=TP(TX-11,-128),y1=TP(TX,-150)[1],y2=TP(TX,-166)[1],w=TX-x0;ouvre3(c,TX,y0,w,y0-y1,y1-y2,13,6.5,101,(c,A,p)=>{/* le ciel de l'autre côté, la poutre, l'ombre du haut */c.fillStyle='#0b1d26';c.fillRect(TX-60,y2-20,140,140);const a=p(0,(y0-y1)*.95,22),k=mix('#0b1d26',C.st[0],.5);poly(c,[[TX-40,a[1]],[TX+50,a[1]],[TX+50,a[1]+5],[TX-40,a[1]+5]],k);line(c,[[TX-40,a[1]+5],[TX+50,a[1]+5]],RIM(.18),1)})}
  ouvre3(c,TX,262,3.2,17,3.5,7,3.6,102,c=>{c.fillStyle='#0b1d26';c.fillRect(TX-20,220,50,60)});
  ouvre3(c,TX,TB+3,18.9,124.8,33.6,15,8.5,103,(c,A,p)=>{/* le mur qui bouche la porte : de grosses pierres, chacune sa face, son arête, son joint creux, et une qui a bougé */c.fillStyle='#081820';c.fillRect(TX-60,TB-170,140,190);const q=rn(77);let y=-4,row=0;while(y<150){const h=16+q()*6,n=2,of=row%2?.34:-.1;for(let i=0;i<=n;i++){const u0=(-1.25+(i+of)*1.05)*20,u1=u0+20,rec=q()<.2?2.6:0,v=.34+.3*q()+(rec?-.16:0),P=(X,Y)=>p(X,Y,15+rec),f=mix('#0c2029',C.st[1],v),j=1.1,a=P(u0+j,y+j),b=P(u0+j,y+h-j),d=P(u1-j,y+h-j),e=P(u1-j,y+j);poly(c,[[a[0]+1.4,a[1]],[a[0],a[1]-2],[b[0],b[1]+2],[b[0]+1.6,b[1]],[d[0]-1.6,d[1]],[d[0],d[1]+2],[e[0],e[1]-2],[e[0]-1.6,e[1]]],f);line(c,[[b[0]+1.4,b[1]+.4],[d[0]-1.6,d[1]+.4]],mix(f,C.st[2],.42),1.1);line(c,[[d[0]-.4,d[1]+2],[e[0]-.4,e[1]-2]],mix(f,C.st[2],.3),1);line(c,[[a[0]+1.4,a[1]-.3],[e[0]-1.6,e[1]-.3]],'rgba(5,18,25,.6)',1.2)}y+=h;row++}
    /* l'ombre de l'arc, couchée en travers ; la lune qui entre au ras du sol */{const T0=p(0,150,15)[1],T1=p(0,62,15)[1],g=c.createLinearGradient(0,T0,0,T1);g.addColorStop(0,'rgba(5,18,26,.82)');g.addColorStop(1,'rgba(5,18,26,0)');c.fillStyle=g;c.fillRect(TX-40,T0-20,100,T1-T0+20);poly(c,[[TX+7,TB-140],[TX+34,TB-140],[TX+34,TB+8],[TX+19,TB+8]],'rgba(5,18,26,.34)')}
    PI3.mousse(c,TX-3,TB+2,30,7,951,0)});
  /* deux marches : la face pierre par pierre, le dessus qui prend la lune */
  [[104,421,TB+2],[118,427,TB+5]].forEach(([w,y0,y1],j)=>{poly(c,[[TX-w,y0+.4],[TX-w+8,y0-3.4],[TX+w-8,y0-3.4],[TX+w,y0+.4]],mix(C.st[2],C.sol[1],.3));B(c,null,[TX-w+6,y0-3.4,2*w-12,3.4],16,'rgba(8,24,32,.16)',580+j,0,18,1.2);PI3.pan(c,(u,y)=>[TX-w+2*w*u,y],[[y1,y0]],{sd:570+j,lp:27,l:()=>2*w,v:.16,z:2.4,g:u=>lp(.16,.62,u)});line(c,[[TX-10,y0-3.2],[TX+w-8,y0-3.2]],RIM(.5),.8)});
  yield;/* mousse et lierre */
  lierre(c,[[TX-62,YC-2],[TX-55,YC+34],[TX-60,YC+78],[TX-50,YC+120],[TX-56,YC+160]],71,1.05);lierre(c,[[TX-40,YC],[TX-34,YC+22],[TX-38,YC+48]],72,.9);lierre(c,[[TX+58,YC-1],[TX+52,YC+26],[TX+56,YC+56]],73,.85);lierre(c,[[TX+74,TB-30],[TX+60,TB-84],[TX+64,TB-128],[TX+52,TB-164]],74,.95);
  for(let i=0;i<9;i++){const x=TX-HC+8+i*15+r()*6;if(i%4===3)continue;PI3.mousse(c,x,TI((x-TX)/HC,YC+1.5),11+r()*8,4+r()*2,940+i,.3)}
  yield;/* racines */
  const T=[mix(C.mid[0],C.st[0],.25),C.mid[1],mix(C.mid[2],C.sol[1],.2)];
  const Q=(K,n,seed,sd,vei)=>bois(c,K.map(q=>[TX+q[0],TB+q[1],q[2]]),n,T,{seed,rim:.6,vei:vei==null?6:vei,s:sd,w:1.3});
  Q([[-82,-76,4],[-58,-98,6.4],[-52,-126,4],[-38,-140,1]],10,91,1,2);Q([[-69,-168,2.4],[-80,-186,3],[-76,-204,1]],8,92,1,0);Q([[90,-70,4],[62,-92,7],[52,-122,4.6],[34,-134,1.2]],10,95,1,2);Q([[72,-172,2.4],[84,-196,3],[80,-214,1]],8,96,1,0);
  Q([[-172,12,10],[-134,2,24],[-104,-22,25],[-84,-62,19],[-80,-104,13],[-66,-138,9],[-68,-176,6],[-54,-206,3.4],[-58,-226,1]],26,90,1,9);yield;
  Q([[-112,10,8],[-78,2,15],[-56,-18,13],[-52,-44,9],[-38,-62,5],[-40,-84,1.4]],16,93,1,4);
  Q([[176,12,10],[142,4,25],[110,-18,27],[88,-58,20],[86,-102,14],[70,-140,10],[72,-184,6.4],[56,-218,4],[60,-244,1.2]],28,94,1,10);yield;
  Q([[104,11,7],[72,3,13],[54,-14,11],[46,-38,8],[32,-52,4.6],[34,-70,1.2]],16,97,1,4);Q([[128,-6,12],[118,-44,9],[104,-74,6],[108,-104,2]],12,98,1,3);
  c.save();c.translate(TX,440);c.scale(1,.42);const pg=c.createRadialGradient(0,0,20,0,0,170);pg.addColorStop(0,BR(.3));pg.addColorStop(1,BR(0));c.fillStyle=pg;c.fillRect(-170,-170,340,170);c.restore()}

/* ---- arbres du plan moyen, grand arbre creux, tronc de l'avant-plan ---- */
/* les trois troncs proches : peints deux fois à l'identique, le fût derrière le parvis, le pied devant (paintPieds) */
const TR3=[[[[18,-20,70],[24,120,62],[16,250,66],[26,380,80],[24,470,116],[20,560,190]],24,{seed:71,rim:.45,vei:34,w:1.8,s:1,ec:.95}],[[[262,-20,24],[272,80,26],[268,180,27],[277,290,29],[274,380,33],[276,446,54]],22,{seed:51,rim:.7,vei:20,w:1.7}],[[[942,-20,96],[938,90,104],[944,210,102],[946,320,112],[944,400,132],[940,474,196]],26,{seed:61,rim:.8,vei:44,w:2.2,s:1,ec:.95}]];
const tronc=(c,i)=>bois(c,TR3[i][0],TR3[i][1],i===1?C.mid:C.fg,TR3[i][2]);
/* le creux du grand arbre : lèvre d'écorce, fond, lueur ; ses bougies sont en direct */
function creux(c){const Fg=C.fg;
  {const p=new Path2D();p.moveTo(886,446);p.bezierCurveTo(884,404,892,366,914,354);p.bezierCurveTo(938,364,946,404,944,446);p.closePath();c.strokeStyle=mix(Fg[0],Fg[2],.6);c.lineWidth=9;c.stroke(p);c.strokeStyle=Fg[1];c.lineWidth=4;c.stroke(p);c.fillStyle='#07131a';c.fill(p);c.save();c.clip(p);poly(c,[[930,360],[946,400],[948,450],[934,450]],'#3b3322');poly(c,[[938,380],[948,410],[948,450],[941,450]],'#6e5732');c.restore();c.strokeStyle=RIM(.55);c.lineWidth=1.3;c.beginPath();c.moveTo(881,442);c.bezierCurveTo(879,402,888,360,913,349);c.stroke()}
}
/* les pieds : le fût descend jusqu'au sol, s'évase, et ses racines partent sur les dalles, chacune avec son ombre et sa mousse */
function* paintPieds(c){const F=C.fg,M=C.mid,pied_=(i,P)=>{c.save();c.beginPath();c.moveTo(P[0][0],427);P.forEach(q=>c.lineTo(q[0],q[1]));c.lineTo(P[P.length-1][0],427);c.closePath();c.clip();tronc(c,i);if(i===2)creux(c);c.restore()};
  pied_(1,[[230,438],[276,446],[322,438]]);yield;   /* l'arbre du hibou est derrière le muret */
  poly(c,[[820,446],[1010,450],[1000,476],[800,470]],C.omb);pied_(2,[[840,440],[866,452],[900,455],[950,462],[984,462],[1022,440]]);PI3.racines(c,[[[1002,352,2],[1004,402,15],[1014,440,30],[1044,462,17],[1092,476,3]],[[968,366,2],[968,412,16],[974,452,28],[996,474,16],[1034,490,3]]],F,1446,{rim:.5,w:1.6,s:-1,nu:1});yield;
  poly(c,[[-60,470],[70,466],[40,506],[-90,508]],C.omb);pied_(0,[[-70,470],[-40,484],[-6,492],[34,494],[64,484],[104,464]]);
  PI3.racines(c,[[[-9,352,2],[-12,408,16],[-22,454,34],[-56,486,20],[-122,506,3]],[[60,346,2],[62,404,15],[72,450,31],[102,478,18],[152,494,3]],[[8,378,2],[8,436,20],[4,486,38],[-12,520,25],[-24,560,8]],[[34,366,2],[36,426,20],[46,474,40],[74,506,25],[106,526,13],[152,542,3]]],F,1450,{rim:.45,w:1.6,nu:1});yield}
/* le tronc de l'avant-plan gauche en silhouette (fût, pied, racines, lierre) : même tracé que paintTrees et paintPieds, pour le repasser devant le Veilleur qui arrive (SILG, snapG, rendG) */
function* paintSilG(c){const Fg=C.fg,P=[[-70,470],[-40,484],[-6,492],[34,494],[64,484],[104,464]];
  tronc(c,0);noeud(c,30,206,8,12,Fg);PI3.amadou(c,52,240,11,1);PI3.amadou(c,56,302,14,1);PI3.amadou(c,60,322,9,1);PI3.amadou(c,70,414,12,1);lierre(c,[[40,-6],[34,60],[44,130],[36,196]],75,1.3);yield;
  c.save();c.beginPath();c.moveTo(P[0][0],427);P.forEach(q=>c.lineTo(q[0],q[1]));c.lineTo(P[P.length-1][0],427);c.closePath();c.clip();tronc(c,0);c.restore();
  PI3.racines(c,[[[-9,352,2],[-12,408,16],[-22,454,34],[-56,486,20],[-122,506,3]],[[60,346,2],[62,404,15],[72,450,31],[102,478,18],[152,494,3]],[[8,378,2],[8,436,20],[4,486,38],[-12,520,25],[-24,560,8]],[[34,366,2],[36,426,20],[46,474,40],[74,506,25],[106,526,13],[152,542,3]]],Fg,1450,{rim:.45,w:1.6,nu:1})}
let SILG=null,SG=null;
/* avant le Veilleur : l'image du décor, réduite au tronc de gauche ; après lui : on la repose, le tronc passe devant (même pixels que le décor, aucun raccord) */
function snapG(c){if(!SILG)return;const cv=c.canvas,w=LB.plein.w(c),h=cv.height,mk=()=>{const e=document.createElement('canvas');e.width=w;e.height=h;return e};   /* la vraie toile, ailes comprises (LB.plein) */
  if(!SG||SG.w!==w||SG.h!==h){if(SG)SG.a.width=SG.m.width=0;SG={w,h,a:mk(),m:mk()}}
  const a=SG.a.getContext('2d'),m=SG.m.getContext('2d');
  m.setTransform(1,0,0,1,0,0);m.clearRect(0,0,w,h);m.setTransform(LB.plein.m(c));SILG(m);
  a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='copy';CanvasRenderingContext2D.prototype.drawImage.call(a,cv,0,0);a.globalCompositeOperation='destination-in';a.drawImage(SG.m,0,0);a.globalCompositeOperation='source-over';SG.ok=true}
function rendG(c){if(!SG||!SG.ok)return;c.save();LB.plein.raw(c);CanvasRenderingContext2D.prototype.drawImage.call(c,SG.a,0,0);c.restore();SG.ok=false}
function libereG(){if(SG){SG.a.width=SG.m.width=0;SG=null}}
function* paintTrees(c,noBr){const M=C.mid,Fg=C.fg;
  /* tronc entre le Veilleur et la tour, branche du hibou */
  bois(c,[[272,196,17],[240,180,12],[208,173,8],[176,158,3]],12,M,{seed:41,rim:.6,vei:3});bois(c,[[236,179,7],[224,162,4.4],[217,142,1.4]],8,M,{seed:42,rim:.4,vei:0});
  bois(c,[[266,92,14],[296,74,9],[322,40,6],[336,2,3]],10,M,{seed:47,rim:.55,vei:2});
  tronc(c,1);noeud(c,275,256,5,8,M);noeud(c,270,352,4,6,M);yield;
  /* grand arbre creux : à contre-jour, la lune tourne sur son flanc gauche */
  bois(c,[[958,120,40],[916,140,31],[870,140,25],[830,122,19],[790,104,13]],16,Fg,{seed:62,rim:.75,vei:8,w:1.7});
  if(!noBr){bois(c,[[792,105,13.4],[742,92,9.6],[700,84,7],[664,70,5],[640,56,2]],12,Fg,{seed:63,rim:.75,vei:4,w:1.5});bois(c,[[742,92,5],[726,112,3],[716,130,1]],6,Fg,{seed:64,rim:.4,vei:0});bois(c,[[700,84,4],[684,66,2.6],[676,48,1]],6,Fg,{seed:65,rim:.4,vei:0});
    [[716,131,15,12,81],[675,46,16,12,82],[638,54,20,13,83],[668,68,13,10,84]].forEach(q=>PI3.rameau(c,...q))}yield;
  bois(c,[[792,105,8],[774,80,5.6],[760,56,3.4],[750,34,1.2]],8,Fg,{seed:66,rim:.55,vei:0});bois(c,[[896,250,13],[850,233,8],[816,212,3]],8,Fg,{seed:67,rim:.6,vei:2});PI3.rameau(c,812,210,18,12,85);PI3.rameau(c,750,32,21,14,86);yield;
  tronc(c,2);
  noeud(c,926,214,8,12,Fg);noeud(c,948,112,6,9,Fg);yield;
  creux(c);
  /* amadouviers */
  const amad=(x,y,w,s)=>PI3.amadou(c,x,y,w,s);
  amad(890,300,13,-1);amad(888,322,9,-1);amad(893,282,8,-1);
  yield;/* avant-plan gauche */
  tronc(c,0);noeud(c,30,206,8,12,Fg);amad(52,240,11,1);amad(56,302,14,1);amad(60,322,9,1);amad(70,414,12,1);
  lierre(c,[[40,-6],[34,60],[44,130],[36,196]],75,1.3);
}

/* ---- le parvis ---- */
const pf=y=>(y-HZ)/(H-HZ),gx=(xn,y)=>VP[0]+(xn-VP[0])*pf(y),yz=z=>HZ+(H-HZ)/z;
const RANGS=(()=>{const R=[];let z=.86;for(let i=0;i<13;i++){R.push(z);z*=1.215}return R})();
/* dalles(cb) : quadrilatère, centre, rang, tirage ; mêmes dalles pour le sol cuit et pour les nappes de lumière */
function dalles(cb){const r=rn(17);for(let i=RANGS.length-2;i>=0;i--){const y0=yz(RANGS[i+1]),y1=Math.min(H+8,yz(RANGS[i]));if(y0<GY-1)continue;const p0=pf(y0),xa=VP[0]+(XL-40-VP[0])/p0,xb=VP[0]+(XR+40-VP[0])/p0;let xn=Math.floor(xa/150)*150-r()*90;
    while(xn<xb){const w=78+r()*70,g=2.4+r()*1.6,gy=(y1-y0)*.045,k=r(),q=[[gx(xn+g,y0),y0+gy],[gx(xn+w-g,y0),y0+gy],[gx(xn+w-g,y1),y1-gy],[gx(xn+g,y1),y1-gy]];cb(q,(q[0][0]+q[2][0])/2,(y0+y1)/2,i,k,xn+w/2);xn+=w}}}
/* ombres portées : tout ce qui est debout devant la lune projette vers nous, depuis son pied */
const omb=(x0,x1,y,l0,k)=>{const f=(x,l)=>{const dx=x-SOL[0],dy=Math.max(6,(y-SOL[1]+16));const n=Math.hypot(dx,dy*3.4)||1;return[x+dx/n*l*1.5,y+dy*3.4/n*l*.55+l*.16]};return[[x0,y],[x1,y],f(x1,l0),f(x0,l0)]};
const OMB=()=>[[[367,431],[535,431],[196,H+8],[-250,H+8],[-60,470]],[[244,446],[306,446],[92,H+8],[-60,H+8]],[[584,439],[600,439],[520,H+8],[430,H+8]],...(AX?[[[1022,440],[1048,440],[1300,H],[1200,H]]]:[])];
const RTS=(()=>{const V=[];[[[924,452],[882,470],[838,476],[790,470],[742,482],[694,480],[650,492]],[[936,458],[908,472],[872,486],[826,500],[772,502],[716,516],[668,514]],[[990,462],[948,482],[900,500],[852,522],[806,528],[748,544]],[[866,462],[828,460],[796,464],[764,460]]].forEach((p,i)=>V.push({p,w:[20,24,26,11][i]}));return V})();
const WALL=[[92,150,24,29,1,1],[172,318,31,27,1,1],[330,395,28,33,1,0],[507,730,33,28,0,1],[792,866,24,31,1,0]];
const BORNES=[[226,2.5],[676,2.5],[226,3.4],[676,3.4]];
function coussin(c,x,y,rx,ry,seed,a,b){const r=rn(seed);c.save();c.translate(x,y);c.scale(1,ry/rx);const p=new Path2D(),q=new Path2D();for(let i=0;i<4;i++){const u=(i-1.5)*.5*rx,R=rx*(.34+r()*.26);lobe(p,u,(r()-.5)*rx*.5,R,r,3);lobe(q,u+R*.22,-R*.3,R*.6,r,3)}c.fillStyle=a;c.fill(p);c.clip(p);c.fillStyle=b;c.fill(q);c.restore()}
function touffeHerbe(c,x,y,s,seed,n){const r=rn(seed);for(let q=0;q<n;q++){const bx=x+(q-n/2)*1.9*s,a=-1.57+(q-n/2)*.17+(r()-.5)*.3,l=(9+r()*9)*s,w=1.5*s,tx=bx+Math.cos(a)*l,ty=y+Math.sin(a)*l;c.fillStyle=C.herbe[q%3===0?0:q%3];c.beginPath();c.moveTo(bx-w,y);c.quadraticCurveTo(bx-w*.4+Math.cos(a)*l*.4,y-l*.6,tx,ty);c.quadraticCurveTo(bx+w+Math.cos(a)*l*.3,y-l*.5,bx+w,y);c.fill()}}
function* paintGround(c){const r=rn(23),L=SOL;
  c.save();c.beginPath();c.rect(XL,429,XW,H-429);c.clip();
  c.fillStyle=lin(c,0,428,0,H,[[0,mix(C.terre,C.r3[0],.6)],[.25,C.terre],[1,mix(C.terre,C.fg[0],.55)]]);c.fillRect(XL,428,XW,H-428);
  yield;const lum=(x,y)=>cl(1-Math.hypot((x-L[0])/(430+(y-GY)*2.4),(y-L[1]-6)/120),0,1);
  dalles((q,x,y,i,k,xn)=>{const chemin=xn>250&&xn<652,p=pf(y),abs=chemin?.03:y>506?.42:.2+.16*Math.sin(xn*.011+i);if(k<abs)return;if(q[1][0]<XL-20||q[0][0]>XR+20)return;
    const u=lum(x,y),v=(k*7.3)%1,n=u*3.3+(chemin?.35:0)+v*.7-.2,S=C.sol;let col=n>2.7?S[0]:n>1.9?mix(S[1],S[0],v*.5):n>1.1?mix(S[2],S[1],v*.6):n>.4?mix(S[3],S[2],v*.7):mix(S[4],S[3],v*.8);if(p<.3)col=mix(col,C.r2[0],(.3-p)*1.2);
    const th=1.2+p*4.6,e=(q[2][0]-VP[0])*.006*th,e3=(q[3][0]-VP[0])*.006*th;poly(c,[[q[3][0],q[3][1]],[q[2][0],q[2][1]],[q[2][0]+e,q[2][1]+th],[q[3][0]+e3,q[3][1]+th]],mix(S[4],'#081820',.45));
    /* dalle aux coins usés */
    const R=q.map((a,j)=>{const b=q[(j+1)%4],d=q[(j+3)%4],f=.05+((k*31+j*.37)%1)*.1;return[[a[0]+(d[0]-a[0])*f*(j%2?1:1),a[1]+(d[1]-a[1])*f],[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f],a]});
    const pa=new Path2D();R.forEach((a,j)=>{j?pa.lineTo(a[0][0],a[0][1]):pa.moveTo(a[0][0],a[0][1]);pa.quadraticCurveTo(a[2][0],a[2][1],a[1][0],a[1][1])});pa.closePath();c.fillStyle=col;c.fill(pa);
    c.save();c.clip(pa);const h=q[2][1]-q[0][1],lw=q[1][0]-q[0][0];
    c.fillStyle=mix(col,S[0],.28);c.globalAlpha=.55;poly(c,[q[0],q[1],[q[1][0],q[1][1]+h*.3],[q[0][0]+lw*(.2+v*.5),q[0][1]+h*(.16+v*.3)],[q[0][0],q[0][1]+h*.22]],mix(col,S[0],.3));c.globalAlpha=1;
    if(v<.3){const ax=q[0][0]+lw*(.3+v);line(c,[[ax,q[0][1]],[ax+8*p-5,y-h*.1],[ax+20*p-8,y+h*.12],[ax+14*p,q[2][1]]],'rgba(12,32,40,.5)',.8+p)}
    c.restore();c.strokeStyle=RIM((.16+.6*u)*(.4+.6*v));c.lineWidth=.8+p;c.beginPath();c.moveTo(R[0][1][0],R[0][1][1]+.4);c.lineTo(R[1][0][0],R[1][0][1]+.4);c.stroke();
    if(k>.86){const mx=q[k>.93?0:1][0]+(k>.93?1:-1)*lw*.14,my=q[k>.9?0:2][1],z=.4+p;coussin(c,mx,my,17*z,3.8*z,900+i*7+Math.round(k*99),mix(C.mousse[0],C.sol[3],.3),mix(C.mousse[1],C.sol[2],.35))}});
  yield;/* matière : grandes touches presque plates */
  B(c,null,[XL,GY+4,XW,H-GY],150,'rgba(14,38,48,.1)',171,.03,70,7);B(c,null,[L[0]-330,GY+4,640,80],80,RIM(.09),173,.02,60,4);yield;
  /* ombres de la tour et des troncs, franches */
  c.fillStyle=C.omb;OMB().forEach(s=>poly(c,s,C.omb));
  c.restore();
  yield;/* herbes entre les dalles */
  for(let i=0;i<Math.round(70*XW/W);i++){if(i&&i%24===0)yield;const x=XL+r()*XW,y=GY+8+Math.pow(r(),1.4)*(H-GY-12),p=pf(y);if(Math.abs((x-VP[0])/p)<150&&r()<.7)continue;touffeHerbe(c,x,y,.35+p*.95,700+i,5+(r()*4|0))}
  for(let i=0;i<Math.round(56*XW/W);i++){const x=XL+r()*XW,y=GY+8+Math.pow(r(),1.2)*(H-GY-10),p=pf(y);c.fillStyle=['#8d8a55','#6f7f52','#a8925a'][i%3];c.globalAlpha=.7;c.beginPath();c.ellipse(x,y,1.6+p*4.4,.7+p*1.5,r()*3,0,TAU);c.fill()}c.globalAlpha=1;yield;
  /* mare */
  {const m=new Path2D();m.moveTo(84,508);m.bezierCurveTo(96,493,150,495,176,492);m.bezierCurveTo(214,489,246,498,236,507);m.bezierCurveTo(226,517,186,515,158,519);m.bezierCurveTo(122,523,82,520,84,508);m.closePath();c.save();c.translate(0,3.6);c.fillStyle=mix(C.fg[1],C.terre,.3);c.fill(m);c.restore();c.fillStyle=lin(c,0,491,0,520,[[0,C.eau[0]],[.5,mix(C.eau[0],C.eau[1],.55)],[1,C.eau[1]]]);c.fill(m);c.save();c.clip(m);
    c.fillStyle=mix(C.mid[0],C.eau[1],.35);for(const [x,w] of[[104,15],[206,10]]){c.beginPath();c.moveTo(x,488);for(let i=0;i<=6;i++)c.lineTo(x+(i%2?3:-2)-i*1.5,489+i*5.5);for(let i=6;i>=0;i--)c.lineTo(x+w+(i%2?3:-2)-i*1.5,489+i*5.5);c.fill()}
    c.fillStyle=RIM(.55);[[140,499,44,1.6],[152,503,24,1.3],[134,507,16,1.1],[160,511,20,1]].forEach(([x,y,w,h])=>{c.beginPath();c.ellipse(x+w/2,y,w/2,h,0,0,TAU);c.fill()});c.restore();c.strokeStyle=RIM(.6);c.lineWidth=1.2;c.beginPath();c.moveTo(94,499.5);c.bezierCurveTo(118,494.5,150,495,176,492.6);c.bezierCurveTo(204,490.4,228,494.6,235,500);c.stroke();
    [[90,509,1.1],[104,517,1],[214,512,1],[226,505,.8]].forEach(([x,y,s],i)=>touffeHerbe(c,x,y,s,760+i,8));[[120,518,9],[178,519,7],[230,510,6]].forEach(([x,y,w])=>{poly(c,[[x-w,y+3],[x-w*.7,y-w*.6],[x+w*.5,y-w*.7],[x+w,y+3]],C.sol[3]);poly(c,[[x-w*.7,y-w*.6],[x+w*.5,y-w*.7],[x+w*.6,y-w*.3],[x-w*.4,y-w*.2]],C.sol[1])})}
}
function paintBornes(c){BORNES.slice().reverse().forEach(([xn,zz],i)=>{if(LIEU.E.mur&&xn<400)return;   /* parties avec le muret */
    const y=yz(zz),x=gx(xn,y),s=1/zz,h=(xn<400?116:106)*s,w=48*s,left=x<VP[0],sd=left?1:-1,fw=w*.4*sd;poly(c,omb(x-w/2,x+w/2,y,h*1.5),C.omb);
    /* une pierre levée : deux blocs, sa face, son flanc, son dessus bombé */const yh=y-h;PI3.bloc(c,x-w/2,x+w/2,y,yh,sd,w*.4,{sd:660+i,n:2,k:left?[.38,.8,.9]:[.42,.13,.66],r:-1.2*s*2,z:2});
    {const u=yh+(HZ-yh)*w*.4/90;poly(c,[[x-w/2+(left?0:-w*.4),yh+.6],[x-w*.32,yh-h*.055],[x+w*.3,yh-h*.05],[x+w/2+(left?w*.4:0),u+.6],[x+w/2,yh+.8]],mix(C.st[2],C.sol[0],.45));line(c,[[x-w*.32,yh-h*.055],[x+w*.3,yh-h*.05]],RIM(.55),.9)}
    PI3.mousse(c,x-w*.26,yh+h*.02,w*.66,h*.12,670+i,.5);PI3.mousse(c,x+w*.1,y,w*1.0,h*.1,680+i,0);
    touffeHerbe(c,x-w*.45,y+1.5,.35+s*1.1,820+i,6);touffeHerbe(c,x+w*.5,y+2,.35+s*.9,830+i,5)});}
/* les pierres d'un muret, rang par rang (k, bords a et b, pied y, hauteur h, tirage f, usure t, top : rien dessus) ; le muret que le Cerf arrache (29-contres-muret.js) lit les mêmes */
const rangsMur=(x0,x1,h0,h1,e0,e1,si)=>{const r=rn(570+si),h=(h0+h1)/8,R=x=>4-(e0&&x-x0<34?3.6*(1-(x-x0)/34):0)-(e1&&x1-x<34?3.6*(1-(x1-x)/34):0),L=[];
  for(let k=0;k<4;k++){let x=x0-(k%2)*5;while(x<x1-3){const w=Math.min(x1-x,12+r()*13),a=Math.max(x,x0),b=x+w,f=r(),t=r()*(k===3?1.2:.5);if(b-a>4&&R((a+b)/2)>=k+.55)L.push({k,a,b,y:446-h*k,h,f,t,top:k===3||R((a+b)/2)<k+1.55});x+=w}}return L};
function* paintDebout(c){
  yield*paintPieds(c);
  /* racines du grand arbre, en relief sur les dalles */
  RTS.forEach(({p,w},i)=>{const K=p.map((q,j)=>[q[0],q[1],j===p.length-1?1.5:w*(j?1-j/p.length*.72:.3)]);const s=new Path2D(),S=cour(K,20);const A=S.map(q=>[q[0]-4,q[1]+q[2]*.55]);c.strokeStyle=C.omb;c.lineCap='round';for(let j=1;j<A.length;j++)line(c,[A[j-1],A[j]],C.omb,S[j][2]*.5);bois(c,K,18,[mix(C.mid[0],C.fg[0],.4),C.fg[1],mix(C.mid[2],C.sol[0],.25)],{seed:130+i,rim:.75,vei:7,w:1.5,s:1});void s});yield;
  /* muret ruiné : pierres rondes, dessus de lune, ombre au pied */
  LD.murs().forEach(([x0,x1,h0,h1,e0,e1],si)=>{if(LIEU.E.mur&&si===2){CF3.MUR.trou(c);return}const WY=446,rw=rn(570+si);poly(c,[[x0-6,WY-1],[x1,WY-1],[x1-12+(x1-SOL[0])*.05,WY+8],[x0-18+(x0-SOL[0])*.05,WY+8]],C.omb);const lit=x0>470;
    /* trois rangs de moellons et des couvertines qui débordent, tous à plat ; aux bouts ruinés les rangs s'arrêtent en gradins */
    const kl=lit?.62:.4;for(const {k,a,b,y,h:hr,f,t,top} of rangsMur(x0,x1,h0,h1,e0,e1,si)){const d=k===3?1.2:0;poly(c,[[a,y],[b,y],[b,y-hr],[a,y-hr]],PI3.ton(.05));
        if(top)poly(c,[[a-d+3.6,y-hr-2.2],[b+d+2.2,y-hr-2.2],[b+d,y-hr+.5],[a-d,y-hr+.5]],mix(C.st[2],C.sol[0],lit?.45:.2));
        PI3.taille(c,[[a+.35-d,y-.3],[b-.35+d,y-.3],[b-.35+d,y-hr+.2],[a+.35-d,y-hr+.2+t]],cl(kl+(k===3?.16:0)+(f-.5)*.3-(k===0?.1:0),.04,1),rw,3);if(top&&f<.3)PI3.mousse(c,(a+b)/2,y-hr-.6,(b-a)*1.05,4.6,Math.round(a*3)+k,.2);else if(!k&&f<.3)PI3.mousse(c,(a+b)/2,WY+.4,(b-a),4,Math.round(a*5),0)}});
  [[166,450,7],[178,454,5],[322,451,7],[744,452,9],[764,449,6],[782,455,7],[732,457,5]].forEach(([x,y,w])=>{poly(c,[[x-w-3,y+1],[x+w,y+1],[x+w-6,y+4],[x-w-9,y+4]],C.omb);poly(c,[[x-w,y],[x-w*.7,y-w*.7],[x+w*.5,y-w*.85],[x+w,y]],C.st[1]);poly(c,[[x-w*.7,y-w*.7],[x+w*.5,y-w*.85],[x+w*.6,y-w*.45],[x-w*.4,y-w*.3]],mix(C.st[2],C.sol[0],.3))});
  yield;/* piliers de la porte */
  [[402,1],[500,-1]].forEach(([x,sd])=>{const w=21,h=60,fw=9*sd,WY=447;poly(c,[[x-w/2-2,WY],[x+w/2+2,WY],[x+w/2-32,WY+22],[x-w/2-54,WY+22]],C.omb);
    PI3.bloc(c,x-w/2,x+w/2,WY,WY-h,sd,Math.abs(fw),{sd:610+x,n:5,k:sd>0?[.34,.74,.7]:[.36,.12,.5]});
    /* le chapeau : une dalle qui déborde, son ombre, sa pointe usée à deux pentes */
    const a=x-w/2-3.5+Math.min(0,fw),b=x+w/2+3.5+Math.max(0,fw),m=x+sd*w/2+(sd>0?2:-2),q=rn(630+x);poly(c,[[a+2.5,WY-h],[b-2.5,WY-h],[b-3.5,WY-h+4.5],[a+3.5,WY-h+4.5]],'rgba(8,24,32,.45)');
    const F_=sd>0?[[a,m,.46],[m,b,.86]]:[[a,m,.14],[m,b,.5]];F_.forEach(([u,v,k])=>PI3.taille(c,[[u+.2,WY-h+.4],[v-.2,WY-h+.4],[v-.2,WY-h-6],[u+.2,WY-h-6]],k,q,3));
    const pt=[x+fw*.4,WY-h-19];poly(c,[[a+2,WY-h-6],[m,WY-h-6],pt],PI3.ton(F_[0][2]+.04));poly(c,[[m,WY-h-6],[b-2,WY-h-6],pt],PI3.ton(F_[1][2]+.04));line(c,[[m,WY-h-6],pt],RIM(.3),.8);line(c,[pt,[b-2,WY-h-6]],RIM(.6),1);for(let i=0;i<5;i++){const u=q(),X=lp(a+6,b-6,u),Y=WY-h-7-4*q();line(c,[[X,Y],[X+2+3*q(),Y+.6]],'rgba(8,24,32,.35)',.7)}
    PI3.mousse(c,x-5,WY-h-7,15,6,640+x,.5);PI3.mousse(c,x-w*.3,WY,13,5,650+x,0);touffeHerbe(c,x-w/2-1,WY+2,.6,800+x,5)});
  /* bornes du chemin */
  paintBornes(c);yield;
  /* fougères des coins */
  [[22+XL,552,86,-1.2,81],[62+XL,556,66,-.9,82],[2+XL,552,94,-1.5,83],[934+AX,554,80,-1.95,84],[962+AX,554,92,-1.6,85],[898+AX,556,58,-2.2,86]].forEach(q=>fougere(c,...q));yield;
  offrandes(c)}
function fougere(c,x,y,len,ang,seed){const N=13,P=[],s=ang<-1.57?-1:1;for(let i=0;i<=N;i++){const u=i/N;P.push([x+Math.cos(ang)*len*u+s*u*u*len*.32,y+Math.sin(ang)*len*u+u*u*u*len*.42])}
  c.lineCap='round';line(c,P,C.fg[1],2.4);for(let i=1;i<N;i++){const u=i/N,l=len*.3*Math.sin((1-u*.86)*1.9),p=P[i],d=Math.atan2(P[i+1][1]-P[i-1][1],P[i+1][0]-P[i-1][0]);for(const k of[-1,1]){const a=d+k*1.15,x1=p[0]+Math.cos(a)*l,y1=p[1]+Math.sin(a)*l+l*.18,m=[p[0]+Math.cos(a-k*.35)*l*.55,p[1]+Math.sin(a-k*.35)*l*.55],n=[p[0]+Math.cos(a+k*.3)*l*.5,p[1]+Math.sin(a+k*.3)*l*.5+2];c.fillStyle=k*s<0?C.lf[2]:C.lf[1];c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo(m[0],m[1],x1,y1);c.quadraticCurveTo(n[0],n[1],p[0],p[1]);c.fill()}}
  line(c,P,RIM(.28),.9)}
/* ---- offrandes : gerbes, fleurs, bougies ; le Sonneur est peint en direct ---- */
const CANDLES=[[868,462,13],[880,455,9],[897,449,15],[921,452,11],[938,458,14],[952,464,9],[906,464,8]];
const gerbe=(c,x,y,s)=>PI3.gerbe(c,x,y,s);
function offrandes(c){const r=rn(19);[[806,452,1.05],[838,447,1.15],[968,470,1.3],[824,462,1.25],[986,480,1.45]].forEach(q=>gerbe(c,...q));
  for(let i=0;i<20;i++){const x=776+r()*150,y=GY+18+r()*42,z=.6+pf(y)*1.3,col=[['#dfe2c4','#f7f6de'],['#c9d2a8','#eef0cc'],['#d9c7a0','#f2e6c6']][i%3];c.fillStyle=C.herbe[1];c.beginPath();c.ellipse(x-2*z,y+2*z,4*z,1.4*z,.4,0,TAU);c.fill();for(let q=0;q<5;q++){const a=q*TAU/5+i;c.fillStyle=col[Math.sin(a)<0?1:0];c.beginPath();c.ellipse(x+Math.cos(a)*2.6*z,y+Math.sin(a)*1.6*z,2.4*z,1.4*z,a,0,TAU);c.fill()}c.fillStyle='#c4923a';c.beginPath();c.arc(x,y,1.1*z,0,TAU);c.fill()}
  CANDLES.forEach(([x,y,h])=>PI3.bougie(c,x,y,h))}

/* ---- phase III : le sol soulevé ---- */
const HV={c:[700,480],rx:182,ry:30};
const CRK=(()=>{const r=rn(131),V=[];for(let i=0;i<10;i++){const a=Math.PI*(1.02+i/9*.96)+(i%2)*.08,P=[];let q=.7;for(let k=0;k<6;k++){P.push([HV.c[0]+Math.cos(a+Math.sin(k*1.7+i)*.09)*HV.rx*q,HV.c[1]+Math.sin(a)*HV.ry*q*(1+q*.25)]);q+=.2+r()*.16}V.push(P)}[[.16,1],[.5,1.25],[2.66,1.2],[2.98,1]].forEach(([a,k0])=>{const P=[];let q=.8;for(let k=0;k<5;k++){P.push([HV.c[0]+Math.cos(a)*HV.rx*q,HV.c[1]+Math.sin(a)*HV.ry*q*1.5*k0]);q+=.2+r()*.1}V.push(P)});return V})();
/* une dalle que la racine a levée, vue de trois quarts : la face, la tranche épaisse, le flanc ; le bas reste pris dans la terre. bx, by son pied ; w, h sa face ; o son penchant (-1 à 1) ; k sa clarté ; sd son tirage */
function dalleLevee(c,bx,by,w,h,o,s,k,sd){const r=rn(sd),q=rn(sd+1),x0=bx-w/2,x1=bx+w/2,ti=o*h*.55,e=(6+3*r())*s,ex=e*.5*(o>0?1:-1),ey=-e*.62,hg=h*(.8+.2*r()),hd=h*(.8+.2*r()),G=[x0+ti,by-hg],D=[x1+ti,by-hd],cas=r()<.6?(o>0?0:1):-1;
  /* ombre au sol, dans le sens de la lune, et le trou qu'elle laisse */poly(c,[[x0-3*s,by],[x1+3*s,by],[x1-10*s,by+8*s],[x0-20*s,by+7*s]],C.omb);poly(c,[[x0-5*s,by+1],[x0+w*.3,by-3*s],[x1+5*s,by],[x1-w*.2,by+4*s],[x0+w*.3,by+5*s]],mix(C.terre,'#050d12',.7));
  /* le flanc, puis le dessus : l'épaisseur */const g=o>0;PI3.taille(c,g?[[x1,by],[x1+ex,by+ey*.4],[D[0]+ex,D[1]+ey],D]:[[x0+ex,by+ey*.4],[x0,by],G,[G[0]+ex,G[1]+ey]],k*(g?.95:.4),q,3);
  if(cas<0){PI3.taille(c,[[x0,by],[x1,by],D,G],k,q,2.4);PI3.taille(c,[G,D,[D[0]+ex,D[1]+ey],[G[0]+ex,G[1]+ey]],Math.min(1,k+.34),q,3)}
  else{/* un coin a sauté : la face s'arrête sur une cassure, la tranche suit la cassure */const m=.42+.2*r(),M=[lp(G[0],D[0],m),lp(G[1],D[1],m)],b=cas?[lp(x1,D[0],.55),lp(by,D[1],.55)]:[lp(x0,G[0],.55),lp(by,G[1],.55)],F=lp(x0,x1,m);
    PI3.taille(c,cas?[[x0,by],[F,by],M,G]:[[F,by],[x1,by],D,M],k,q,2.4);PI3.taille(c,cas?[[F,by],[x1,by],b,M]:[[x0,by],[F,by],M,b],k-.05,q,2.4);
    const T=(a,z,v)=>PI3.taille(c,[a,z,[z[0]+ex,z[1]+ey],[a[0]+ex,a[1]+ey]],Math.min(1,k+v),q,3);cas?(T(G,M,.34),T(M,b,.2)):(T(M,D,.34),T(b,M,.16));
    /* l'éclat tombé, à son pied */const z=w*.2,X=cas?x1+z*.7:x0-z*1.1;poly(c,[[X-z*.6,by+5*s],[X+z*.8,by+5*s],[X+z*.3,by+8*s],[X-z*.9,by+8*s]],C.omb);PI3.taille(c,[[X-z*.6,by+5*s],[X+z*.6,by+6*s],[X+z*.4,by-1*s],[X-z*.3,by-2.5*s]],k+.08,q,3)}
  /* l'arête du haut prend la lune */if(cas<0)line(c,[[G[0]+ex,G[1]+ey],[D[0]+ex,D[1]+ey]],RIM(.5),1);
  /* la terre qu'elle a soulevée : mottes à facettes, tassées contre le pied */for(let i=0;i<9;i++){const u=(i+.5)/9,X=x0+w*(u*1.16-.08)+(r()-.5)*4*s,z=(2+r()*3.4)*s*(1.2-Math.abs(u-.5)),Y=by+1.5*s+r()*2.5*s,a=mix(C.terre,C.fg[0],.35+.3*r());poly(c,[[X-z*1.3,Y+z*.4],[X-z*.8,Y-z*.6],[X+z*.2,Y-z],[X+z*1.1,Y-z*.3],[X+z*1.3,Y+z*.5]],a);poly(c,[[X-z*.1,Y-z*.5],[X+z*.2,Y-z],[X+z*1.1,Y-z*.3],[X+z*.6,Y]],mix(a,C.sol[1],.22))}}
function paintHeave(c){const r=rn(133);
  /* les fentes : un creux de terre qui s'affine, sa lèvre éclairée du côté de la lune seulement */CRK.forEach((P,i)=>{const n=P.length-1,q=rn(140+i),L=P.map((p,k)=>[p[0],p[1],(4.6*(1-k/n)+.4)*(.7+.6*q())]),A=L.map(p=>[p[0]-p[2]*.7,p[1]-p[2]*.4]),Z=L.map(p=>[p[0]+p[2]*.7,p[1]+p[2]*.5]);poly(c,[...A,...Z.slice().reverse()],mix(C.fg[1],'#050d12',.5));for(let k=1;k<=n;k++)line(c,[Z[k-1],Z[k]],RIM(.3*(1-k/n)+.05),.8)});
  [...Array(12)].map((_,i)=>{const a=Math.PI*(1.02+i/11*.96),bx=HV.c[0]+Math.cos(a)*HV.rx*(.94+r()*.14),by=HV.c[1]+Math.sin(a)*HV.ry*(.9+r()*.3),s=.55+pf(by)*1.5;return{i,bx,by,s,w:(34+r()*26)*s,h:(15+r()*22)*s,o:Math.cos(a)}}).sort((a,b)=>a.by-b.by).forEach(({i,bx,by,s,w,h,o})=>{dalleLevee(c,bx,by,w,h,o,s,bx>HV.c[0]-60?.74:.58,1500+i*7);if(i%3===0)touffeHerbe(c,bx-w*.45,by+2,.5*s,850+i,5)})}
/* ---- voûte : deux nappes de feuillage ---- */
const VOUTE=[wing([[-10,14,96,62],[70,34,84,58],[150,30,80,54],[222,18,70,44],[300,8,70,38],[372,-2,58,28],[446,-8,60,24],[520,-10,54,24],[600,-14,60,24],[840,-10,60,30],[900,14,70,52],[968,26,76,66],[116,74,44,34],[24,84,52,40],[946,86,44,36]],[[-90,24,80,58],[-160,34,80,60],[1040,24,80,58],[1110,36,80,62]]),
  wing([[-14,6,84,58],[58,2,74,44],[132,-6,66,36],[206,-12,60,28],[-6,62,48,36],[930,-8,64,36],[980,14,70,56],[966,70,40,34]],[[-86,8,80,54],[-160,18,80,60],[1050,10,80,56],[1120,22,80,62]])];
function paintVoute(c,n){VOUTE[n].forEach(([x,y,rx,ry],i)=>LD.feuil(n)([x])&&touffe(c,x,y,rx,ry,(n?910:900)+i*13,n?C.lf:C.lb,8,n?8:7,{c:.75}))}

/* ---- calques : un seul jeu, à la finesse du canvas qui dessine ; posé pixel pour pixel quand le repère le permet, sinon étiré ---- */
/* AV : jeu de la phase qui vient, cuit pendant la carte de victoire (LB.prep) ; adopté au premier dessin qui a sa signature */
const OUTILS={HZ,MOON,cour,suite,bois,touffe,poly,line,mix,B,rn,cl,lp,W,H,GY,TB,TX,YT,YC,HT,HC,WALL,dalles,pf,omb,coussin,RIM,C:()=>C},PI3=OUTILS.pi=PIECES3(OUTILS),LD=LIEU.atelier(OUTILS);   /* l'état du lieu : 12-lieu.js */
let L={},SIG='',spr={},AV=null;const vide=J=>{for(const k in J.L)LB.mem.zero(J.L[k].e);for(const k in J.spr)if(J.spr[k]&&J.spr[k].width)LB.mem.zero(J.spr[k])},jeu=J=>{({L,SIG,spr}=J||{L:{},SIG:'',spr:{}})},PARC=new Map,VU=new WeakSet,/* PARC : un film passe par plusieurs lumières ; leurs jeux sont cuits avant lui et attendent ici, chacun rendu quand son plan est passé (VU) */free=()=>{vide({L,spr});if(AV)vide(AV);AV=null;PARC.forEach(vide);PARC.clear();jeu()};LB.mem.set('c3-fond',{uses:['p1','p2','p3','intro','outro'],free});
LB.mem.set('c3-fond-av',{uses:['p1','p2','p3','intro','outro'],free:()=>{if(AV)vide(AV);AV=null}});   /* préparé au menu puis film lancé : rendu à la porte */
function lay(c,key,x0,y0,x1,y1,paint,F){key=LIEU.cle(key);const u=F.u;let D=L[key];
  if(!D){LB.prep.point();const X0=Math.floor(x0*u+F.off),Y0=Math.floor(y0*u),e=document.createElement('canvas');e.width=Math.ceil(x1*u+F.off)-X0;e.height=Math.ceil(y1*u)-Y0;const q=e.getContext('2d');q.setTransform(u,0,0,u,F.off-X0,-Y0);const p=paint(q);LB.mem.watch(e);D=L[key]={e,X0,Y0,p:p&&p.next?p:null};if(!D.p)LB.prep.peint(e)}
  while(D.p){LB.prep.point();if(D.p.next().done){D.p=null;LB.prep.peint(D.e)}}   /* peinture en étapes (yield) : une préparation peut s'arrêter entre deux ; sinon tout d'un trait, comme avant */
  return D}
function pose(c,D,F){if(F.net){c.save();LB.ailes.raw(c);c.imageSmoothingEnabled=false;c.drawImage(D.e,D.X0,D.Y0);c.restore()}else c.drawImage(D.e,(D.X0-F.off)/F.u,D.Y0/F.u,D.e.width/F.u,D.e.height/F.u)}
function repere(c,o){const cv=c.canvas,ar=cv===LB.$('c')&&!o.cine,m=c.getTransform();let u,off=0,net=false;
  if(ar){u=cv.width/W;off=(LB.ailes.E||0)*u;net=Math.abs(m.b)<1e-6&&Math.abs(m.c)<1e-6&&Math.abs(m.a/u-1)<1e-5&&Math.abs(m.e)<1e-3&&Math.abs(m.f)<1e-3}
  else u=Math.min(LB.DPR_MAX||2,(o.K||cv.width/W))*(o.cine?DV_T.kCine:1);
  return{u,off,net,ar}}
function sprites(ph){if(spr.ph===ph)return;LB.prep.point();spr.ph=ph;
  const nu=(T,s)=>LB.cacheLayer(340,110,q=>{nue(q,170,88,220,46,s,T,1);/* effilé aux deux bouts : il passe devant la lune */const g=q.createLinearGradient(56,0,284,0);[[0,0],[.34,1],[.66,1],[1,0]].forEach(([u,a])=>g.addColorStop(u,'rgba(0,0,0,'+a+')'));q.globalCompositeOperation='destination-in';q.fillStyle=g;q.fillRect(0,0,340,110)},{k:1.4});
  spr.nu0=nu(C.cl,3);spr.nu1=nu(C.cl2,8);
  spr.br=LB.cacheLayer(256,64,q=>{const r=rn(9);for(let i=0;i<9;i++){const x=50+r()*156,y=36+(r()-.5)*14,w=46+r()*34;q.save();q.translate(x,y);q.scale(1,.24);const g=q.createRadialGradient(0,0,0,0,0,w);g.addColorStop(0,BR(.5));g.addColorStop(.5,BR(.26));g.addColorStop(1,BR(0));q.fillStyle=g;q.fillRect(-w,-w,2*w,2*w);q.restore()}},{k:1});
  /* rameau pendu : tige, feuilles en deux tons */
  spr.ra=LB.cacheLayer(90,170,q=>PI3.liane(q),{k:2})}

/* ---- la vie ---- */
let lastT=0,ringT=-99;const NICHE=nichePath();
function oiseaux(c,t){const K=DV_T.birds,tt=t%K.every;if(tt>=K.dur)return;const k=tt/K.dur,dir=Math.floor(t/K.every)%2?1:-1,bx=dir>0?-40+k*(W+80):W+40-k*(W+80),by=K.y-40*Math.sin(k*Math.PI);c.strokeStyle=C.mid[0];c.lineWidth=1.5;c.lineCap='round';
  for(let i=0;i<K.n;i++){const x=bx-dir*(i*13+(i%2)*5),y=by+((i*7)%11-5)*1.6+Math.sin(t*1.3+i)*2,z=K.size*(.8+(i%3)*.15),a=.25+.5*Math.sin(t*K.flap+i*1.7);c.beginPath();c.moveTo(x-z,y-z*a);c.quadraticCurveTo(x-z*.4,y-z*.1,x,y);c.quadraticCurveTo(x+z*.4,y-z*.1,x+z,y-z*a);c.stroke()}}
function hibou(c,t){const O=DV_T.owl,u=t-ringT;let x=O.x,y=O.y+9,fly=0;if(u>=0&&u<O.out){const k=u/O.out;x-=k*k*170;y-=k*130+Math.sin(k*3)*14;fly=1}else if(u>=O.out&&u<O.away)return;else if(u>=O.away&&u<O.away+O.back){const k=1-(u-O.away)/O.back;x-=k*k*170;y-=k*130;fly=1}
  c.save();c.translate(x,y);c.scale(1.25,1.25);const A=C.mid[1],D=mix(C.mid[0],'#6a5a3c',.5),E=mix(C.mid[2],'#c2a878',.4);
  if(fly){const f=Math.sin(t*11);for(const s of[-1,1]){c.fillStyle=s>0?D:A;c.beginPath();c.moveTo(s*2,-8);c.quadraticCurveTo(s*10,-12-f*9,s*19,-7-f*10);c.quadraticCurveTo(s*12,-3-f*3,s*3,-3);c.fill()}c.fillStyle=A;c.beginPath();c.ellipse(0,-6,4.4,5.6,0,0,TAU);c.fill()}
  else{const tn=Math.sin(t*O.turn*TAU*.2)*1.7,bl=(t%O.blink)<.14,re=1+.03*Math.sin(t*1.7);c.save();c.scale(1,re);c.fillStyle=A;c.beginPath();c.ellipse(0,-7.4,5.6,8,0,0,TAU);c.fill();c.fillStyle=D;c.beginPath();c.ellipse(1.6,-7,3.6,6.4,0,0,TAU);c.fill();c.strokeStyle=E;c.lineWidth=.7;for(let i=0;i<3;i++){c.beginPath();c.arc(1.8,-10+i*2.8,2,.4,2.7);c.stroke()}
    c.fillStyle=A;c.beginPath();c.moveTo(tn*.5-5,-13);c.quadraticCurveTo(tn*.5-6.6,-21,tn*.5-4.6,-24);c.quadraticCurveTo(tn*.5,-20,tn*.5+4.6,-24);c.quadraticCurveTo(tn*.5+6.6,-21,tn*.5+5,-13);c.quadraticCurveTo(tn*.5,-10,tn*.5-5,-13);c.fill();c.fillStyle=D;c.beginPath();c.ellipse(tn-1.9,-16.4,2.5,2.7,0,0,TAU);c.ellipse(tn+2,-16.4,2.5,2.7,0,0,TAU);c.fill();
    if(!bl){c.fillStyle='#f0e6a4';c.beginPath();c.arc(tn-1.8,-16.4,1.5,0,TAU);c.moveTo(tn+3.4,-16.4);c.arc(tn+1.9,-16.4,1.5,0,TAU);c.fill();c.fillStyle='#0a1a22';c.fillRect(tn-2.1,-17,.9,1.2);c.fillRect(tn+1.6,-17,.9,1.2)}c.fillStyle='#c8a860';c.beginPath();c.moveTo(tn-.8,-14.8);c.lineTo(tn+.9,-14.8);c.lineTo(tn,-13);c.fill();c.strokeStyle=RIM(.8);c.lineWidth=.9;c.beginPath();c.arc(tn*.5,-17,5.4,-.9,.5);c.stroke();c.beginPath();c.ellipse(0,-7.4,5.6,8,0,-.7,.9);c.stroke();c.restore()}
  c.restore()}
const TUFTS=(()=>{const r=rn(611),V=[];[[118,472],[336,496],[546,502],[618,464],[826,512],[466,450],[172,448],[704,530],[400,534],[60,482],[300,528]].forEach(([x,y])=>V.push({x,y,n:7+(r()*3|0),ph:r()*6,k:.8+r()*.5}));return V})();
const flamme=(c,x,y,h,t,i)=>{const f=.86+.14*Math.sin(t*9+i*2.3)*Math.sin(t*5.1+i),l=Math.sin(t*4+i*1.7)*h*.12;[['#e08a34',1,1],['#ffc866',.68,.76],['#fff3c8',.36,.46]].forEach(([col,w,k])=>{const hh=h*k*f,ww=h*.26*w;c.fillStyle=col;c.beginPath();c.moveTo(x-ww,y-hh*.28);c.quadraticCurveTo(x-ww*.7,y-hh*.62,x+l*k,y-hh);c.quadraticCurveTo(x+ww*.95,y-hh*.55,x+ww,y-hh*.28);c.quadraticCurveTo(x+ww*.7,y+h*.04,x,y+h*.04);c.quadraticCurveTo(x-ww*.7,y+h*.04,x-ww,y-hh*.28);c.fill()})};
let rmV=false,rmAt=-1e9;
/* couverture de la lune par les nuages (0 à 1) : le parvis respire avec elle */
function nuages(c,t,PH,dess){let cov=0;DV_T.clouds.forEach(([y,w,v,a,k],i)=>{const h=w*.32,span=XW+w*1.3,x=span-((i*span*.41+span*.2+t*v*PH.nuage)%span)-w*1.15-AX;if(dess){c.globalAlpha=a;c.drawImage(spr['nu'+k],x,y-h*.6,w,h)}const d=Math.abs(x+w/2-MX);if(Math.abs(y-MY)<MR)cov=Math.max(cov,1-d/(w*.7))});c.globalAlpha=1;return cl(cov,0,1)}
/* o.ici : l'état suivant de cette phase-ci se prépare parmi les calques en cours */
function draw(c,t,o){if(!LB.prep.actif()||o&&o.ici)return peint(c,t,o);
  LB.mem.use('c3-fond-av');const G={L,SIG,spr},t0=lastT;jeu(AV);AV=null;try{return peint(c,t,o)}finally{AV={L,SIG,spr};({L,SIG,spr}=G);lastT=t0}}
function peint(c,t,o){o=o||{};lastT=t;const LE=o.cine?LIEU.dans(o.lieu||{},()=>LIEU.regle(t)):LIEU.regle(t),vif=LE.deg&&LE.da<LIEU.T.pose;const ph=o.ph||(S&&S.ph)||1,PH=DV_T.ph[ph]||DV_T.ph[1],tr=t;C=PALS[ph];
  const now=performance.now();if(now-rmAt>1000){rmAt=now;rmV=!!(LB.motion&&LB.motion.reduced())}if(rmV)t=0;
  const F=repere(c,o),sig=[F.u,F.off,C===P1_?1:ph].join();LB.mem.use('c3-fond');if(sig!==SIG){if(o.cine&&(PARC.size||LB.prep.actif())){if(SIG)VU.has(L)?vide({L,spr}):PARC.set(SIG,{L,SIG,spr});if(AV)PARC.set(AV.SIG,AV);AV=null;const P=PARC.get(sig);PARC.delete(sig);jeu(P)}else{const A=AV;AV=null;free();if(A&&A.SIG===sig)jeu(A);else if(A)vide(A)}SIG=sig}if(!LB.prep.actif())VU.add(L);sprites(C===P1_?1:ph);
  const eco=LB.lowMem,v=PH.vent,brk=!!o.branch;
  pose(c,lay(c,'ciel',XL,0,XR,GY+16,function*(q){yield*paintSky(q);yield;yield*paintFar(q)},F),F);
  const rs=rn(7);c.fillStyle='#f4f4da';for(let i=0;i<DV_T.stars;i++){const x=40+XL+rs()*(880+2*AX),y=10+rs()*130,f=.6+rs()*.9,a=.25+.75*Math.pow(.5+.5*Math.sin(t*f+i*2.1),2);if(Math.hypot(x-MX,y-MY)<MR+20)continue;c.globalAlpha=a;c.beginPath();c.rect(x-.6,y-2.4,1.2,4.8);c.rect(x-2.4,y-.6,4.8,1.2);c.fill()}   /* une croix = un seul tracé (le centre n'est plus mêlé deux fois) */c.globalAlpha=1;
  const cov=Math.max(nuages(c,t,PH,true),o.cov||0);if(!rmV)oiseaux(c,t);
  HOUSES.forEach(([x,y,w],i)=>{const f=.7+.3*Math.sin(t*DV_T.win.f+i*1.7)*Math.sin(t*1.3+i);c.fillStyle='#ffd58a';c.globalAlpha=.6+.4*f;c.fillRect(x-1.5,y-w*.3-2,3,4);c.globalAlpha=.16*f;c.beginPath();c.arc(x,y-w*.3,6,0,TAU);c.fill();c.globalAlpha=1});
  /* la fumée : un filet continu qui monte, s'élargit, penche au vent et se défait */
  DV_T.smoke.forEach((s,j)=>{const n=9,K=s.K,P=u=>[s.x+K.drift*Math.pow(u,1.4)*v+Math.sin(t*.8+j*2-u*5)*2.4*u,s.y-u*K.rise,K.r[0]*.7+K.r[1]*.6*Math.pow(u,.8)*(.86+.14*Math.sin(u*17-t*2+j))];
    for(const [col,d,q,al] of [[C.r2[1],0,1,.6],[C.r1[0],.3,.6,.5]])for(let i=0;i<n;i++){const a=P(i/n),b=P((i+1)/n);c.globalAlpha=al*Math.pow(1-i/n,1.1);poly(c,[[a[0]+(d-q)*a[2],a[1]],[b[0]+(d-q)*b[2],b[1]],[b[0]+(d+q)*b[2],b[1]],[a[0]+(d+q)*a[2],a[1]]],col)}c.globalAlpha=1});
  const bancs=(b,n)=>{const [y,h,a,sp]=DV_T.mist[b],S2=XW+520;for(let i=0;i<n;i++){const r=rn(100+b*40+i*7),w=300+r()*260,x=((r()*S2+t*sp*(b%2?-1:1)*(.7+r()*.6))%S2+S2)%S2-300+XL,yy=y+(r()-.5)*h+Math.sin(t*.25+i)*3;c.globalAlpha=Math.min(1,a*PH.brume*(.7+r()*.6));c.drawImage(spr.br,x,yy-h*1.7,w,h*3.4)}c.globalAlpha=1};
  bancs(0,eco?2:4);if(o.far)o.far(c,tr);
  pose(c,lay(c,'bois',XL,0,XR,450,function*(q){yield*paintWood(q);yield;paintVoute(q,0)},F),F);   /* feuillage du fond : peint avec le bois ; celui de devant et les rameaux se balancent */
  const vo=(n,ph0)=>{const D=lay(c,'v'+n,XL-20,-30,XR+20,150,q=>paintVoute(q,n),F),s=DV_T.sway[n];c.save();const k=BN.FC.choc.v;c.transform(1,0,Math.sin(t*s[0]*v+ph0)*s[2]*4*v+k*.02,1,Math.sin(t*s[0]*v*.8+ph0+1)*s[1]*.6*v+k*5,k*3);c.drawImage(D.e,(D.X0-F.off)/F.u,D.Y0/F.u,D.e.width/F.u,D.e.height/F.u);c.restore()};
  if(LE.deg){   /* cimes rompues : couchées, elles sont cuites ; celles qui tombent se peignent en direct */
    const n=vif?LE.deg:LE.deg+1;if(n>1)pose(c,lay(c,'cimes'+n,60,160,1100,GY+14,q=>LD.cimes(q,true,n),F),F);if(vif)LD.cimes(c,false,LE.deg)}
  bancs(1,eco?2:4);if(o.back)o.back(c,tr);const fo=o.cine?null:{tuile:(...a)=>lay(c,...a),pose:(D,G)=>pose(c,D,G),garde,F,t,ph,e:LE};if(fo){FORET.fond(c,fo);ARBRES.plan(c,fo,0)}
  pose(c,lay(c,brk?'milBr':'mil',XL,0,XR,H,function*(q){yield*paintTower(q);LD.tour(q);yield;yield*paintTrees(q,brk)},F),F);
  if(o.lan!==0){const mk_=brk?'milBr':'mil',D=lay(c,'ch'+mk_,176,190,430,450,q=>{const M=L[LIEU.cle(mk_)],u=F.u,x0=(M.X0-F.off)/u,put=()=>q.drawImage(M.e,x0,M.Y0/u,M.e.width/u,M.e.height/u);put();q.globalCompositeOperation='overlay';q.fillStyle='rgba(255,176,92,.9)';q.fillRect(170,180,270,280);q.globalCompositeOperation='screen';q.fillStyle='#4a2c10';q.fillRect(170,180,270,280);q.globalCompositeOperation='destination-in';put();const g=q.createRadialGradient(300,338,6,300,338,122);g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(.45,'rgba(0,0,0,.55)');g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(170,180,270,280)},F);c.globalAlpha=(o.lan==null?1:o.lan)*(.9+.1*Math.sin(t*5.1)*Math.sin(t*3.3+1));pose(c,D,F);c.globalAlpha=1}   /* la lanterne prend le tronc et la pierre proches : même dessin, réchauffé une fois pour toutes */
  if(fo)ARBRES.plan(c,fo,1);else if(LE.arbre)CF3.arbre(c,ph);   /* film de fin : l'arbre abattu en Difficile, sa souche reste */
  if(brk)o.branch(c,tr);if(o.baie)o.baie(c,tr);{const p=TP(TX,-160);c.save();c.clip(baie());c.translate(p[0],p[1]);c.scale(.84,.84);c.translate(-p[0],-p[1]);DEC.bell2(c,tr);c.restore()}   /* la cloche tient dans sa baie, sans mordre les montants */
   const b=Math.pow(.5+.5*Math.sin(t*TAU/DV_T.berceuse),2);c.fillStyle='rgba(185,207,90,'+((ph===3?.16:.07)+.08*b)+')';c.fill(NICHE)
  hibou(c,rmV?ringT+99:tr);
  [[148,-6,1.25,0],[330,-30,.8,1],[566,-34,.85,2],[838,-26,.7,3],[60,40,1.05,4]].forEach(([x,y,s,i])=>{if(LE.deg&&(i===2||i===3||LE.deg>2&&i===1))return;c.save();c.translate(x,y);c.rotate(Math.sin(t*.7*v+i*1.4)*.05*v+Math.sin(t*1.9*v+i)*.012*v);c.scale(s*(i%2?-1:1),s);c.drawImage(spr.ra,-45,0,90,170);c.restore()});
  vo(1,1.3);
  pose(c,lay(c,'sol',XL,384,XR,H,function*(q){yield*paintGround(q);LD.sol(q)},F),F);
  if(ph===3&&!o.calme){CRK.forEach((P,i)=>line(c,P.slice(0,4),'rgba(196,220,118,'+(.16+.4*Math.pow(.5+.5*Math.sin(t*TAU/DV_T.pas*.5-i*.5),3))+')',1.4))}
  /* la lune sur le parvis : elle baisse quand un nuage passe ; la lanterne du Veilleur chauffe ses dalles */
  const nap=(k,cx,cy,rx,ry,cols)=>{if(!L[k]){LB.prep.point();const N=LB.da.nappe(dalles,cx,cy,rx,ry,cols,{y0:GY,y1:H,k:Math.min(1.5,F.u)});L[k]=N}return L[k]};
  const im=(N,a,dx)=>{if(a<.02)return;c.globalAlpha=Math.min(1,a);c.drawImage(N.e,N.x+(dx||0),N.y,N.w,N.h)};
  im(nap('nL',700,474,330,66,[RIM(.26),RIM(.17),RIM(.09)]),(1-cov*.85)*(LE.deg>1?.35:1));if(cov>.03){c.globalAlpha=cov*.2;c.fillStyle=C.fg[0];c.fillRect(XL,GY,XW,H-GY)}
  if(o.nappes)o.nappes.forEach(q=>im(nap(q[0],q[1],q[2],q[3],q[4],q[5]),q[6]));
  if(o.lan!==0)im(nap('nV',282,474,170,48,['rgba(255,204,122,.5)','rgba(246,184,110,.32)','rgba(226,160,100,.17)']),(o.lan==null?1:o.lan)*(.93+.07*Math.sin(t*5.1)*Math.sin(t*3.3+1)));c.globalAlpha=1;if(ph===3&&!o.calme){const q=c.createLinearGradient(0,352,0,476);q.addColorStop(0,'rgba(14,38,50,0)');q.addColorStop(.55,'rgba(14,38,50,.46)');q.addColorStop(1,'rgba(14,38,50,0)');c.fillStyle=q;c.fillRect(XL,352,XW,124)}   /* couloir des sorts plus sombre en phase III : les vesses pâles s'y détachent */
  LD.braise(c,tr);if(o.avantDeb)o.avantDeb(c,tr);   /* ce qui passe derrière le muret et les gerbes (intro du chapitre) */
  pose(c,lay(c,o.calme?'debC':'deb',XL,340,XR,H,function*(q){yield*paintDebout(q);if(ph===3&&!o.calme)paintHeave(q)},F),F);
  if(LE.mur===2)pose(c,lay(c,'murR',...CF3_T.restes,CF3.muretReste,F),F);
  /* marques au sol : fentes et pierres posées, cuites ensemble ; les pierres qui tombent, en direct */
  if(LE.marq||LE.deg){const n=vif?LE.deg:LE.deg+1;pose(c,lay(c,'marq'+LE.marq+'.'+n,...(LE.deg||LE.marq>1?[230,384,XR,H]:[430,450,670,500]),q=>{LD.pierres(q,true,n);MARQ.sol(q,LE.marq)},F),F);if(vif)LD.pierres(c,false,LE.deg)}
  if(o.perso){o.perso(c,tr);pose(c,lay(c,'bor',320,380,590,500,paintBornes,F),F)}
  RTS.forEach((R,i)=>{const pu=Math.pow(.5+.5*Math.sin(t*TAU/DV_T.pas*.4-i*.7),3),S=R.S||(R.S=cour(R.p.map(q=>[q[0],q[1],0]),16));c.strokeStyle='rgba(196,220,118,'+((ph===3?.2:.08)+.34*pu)+')';c.lineWidth=1.8;c.lineCap='round';c.beginPath();S.forEach((q,j)=>j?c.lineTo(q[0],q[1]+1):c.moveTo(q[0],q[1]+1));c.stroke()});
  for(let i=0;i<4;i++){const u=((t*.08)+i/4)%1,x=108+u*92,y=501+i*3.4;c.fillStyle=RIM(.55*Math.sin(u*Math.PI));c.fillRect(x,y,12+i*3,1.1)}
  TUFTS.forEach(T=>{const u=pf(T.y),bend=Math.sin(t*DV_T.herbe.f*v+T.ph+T.x*.01)*DV_T.herbe.amp*v+.08*v;for(let q=0;q<T.n;q++){const bx=T.x+(q-T.n/2)*(1+u*2.8),a=-1.57+(q-T.n/2)*.15+bend,l=(6+u*18)*T.k*(.7+((q*37)%10)/20),w=.6+u*1.3,tx=bx+Math.cos(a)*l,ty=T.y+Math.sin(a)*l,mx=bx+Math.cos(a-bend*.6)*l*.5,my=T.y+Math.sin(a)*l*.6;c.fillStyle=C.herbe[q%3];c.beginPath();c.moveTo(bx-w,T.y);c.quadraticCurveTo(mx-w*.6,my,tx,ty);c.quadraticCurveTo(mx+w*.8,my,bx+w,T.y);c.fill()}});
  {const wa=DEC.warm(),fh=.85+.15*Math.sin(t*7.3);c.globalAlpha=.5*fh;c.drawImage(wa,866,372,96,92);c.globalAlpha=1;CANDLES.forEach(([x,y,h],i)=>flamme(c,x,y-h-1,8.5,t,i));
    if(!o.noCortege)cortege(c,tr);if(!o.noSonneur){sonn(c,t,F);PERSO.notes(c,900,GY-8,t,.7)}}
  if(PH.voile>.2&&!o.calme){[[700,372,600,250,.7,5],[830,428,480,130,.5,7]].forEach(([x,y,w,h,a,d],i)=>{c.globalAlpha=a;c.drawImage(spr.br,x-w/2+Math.sin(t*.11+i*1.9)*d*3,y-h/2,w,h)});c.globalAlpha=1}
  const r=rn(99);c.fillStyle='#f0eec4';for(let i=0;i<(eco?8:DV_T.pous);i++){const x=(r()*XW+t*(4+r()*8)*v)%XW+XL,y=(r()*GY+Math.sin(t*.7+i)*14+H)%GY,n=Math.max(0,1-Math.hypot(x-MX,y-MY-60)/380);c.globalAlpha=.1+.6*n;c.fillRect(x,y,1.6,1.6)}c.globalAlpha=1;
  const nf=rmV?0:Math.round(DV_T.feuilles*PH.feuilles);for(let i=0;i<nf;i++){const s=rn(300+i),x0=XL+s()*XW,sp=(13+s()*12)*(.7+.3*v),u=((t*sp/600)+s())%1,x=x0+Math.sin(t*.9+i)*30+u*110*(v-.6),y=u*(GY+80)-30,a=t*2.2+i,z=.8+s()*.5,k=Math.cos(a*1.3);c.save();c.translate(((x-XL)%XW+XW)%XW+XL,y);c.rotate(Math.sin(a)*1.1);c.scale(z,z*(.35+.65*Math.abs(k)));c.fillStyle=k>0?['#8aa05a','#a8965a','#6d8a58'][i%3]:['#4f6f48','#6e6440','#3f6048'][i%3];c.beginPath();c.moveTo(-6,0);c.quadraticCurveTo(-1,-4.6,6,0);c.quadraticCurveTo(-1,4.6,-6,0);c.fill();c.restore()}
  if(o.luc!==0){const wa=DEC.warm();for(let i=0;i<(eco?7:DV_T.luc);i++){const q=rn(500+i),x=(q()*W+Math.sin(t*(.25+q()*.2)+i*2)*46+t*(2+q()*3))%W,y=GY-60+q()*(H-GY+36)+Math.sin(t*(.6+q()*.5)+i)*12,bl=Math.max(0,Math.sin(t*(.9+q()*.8)+i*1.9)),z=.6+.6*(y-GY+60)/(H-GY+90);if(bl<.04)continue;c.globalAlpha=.6*bl;c.drawImage(wa,x-8*z,y-8*z,16*z,16*z);c.globalAlpha=bl;c.fillStyle='#fff4b8';c.beginPath();c.arc(x,y,1.3*z,0,TAU);c.fill()}c.globalAlpha=1}
  bancs(2,eco?2:4);
  if(!o.noVig&&!LB.prep.actif())front(c);
  SILG=q=>{pose(q,lay(q,'tr0',XL,-30,200,H,paintSilG,F),F);if(fo){FORET.masque(true);try{FORET.devant(q,Object.assign({},fo,{pose:(D,G)=>pose(q,D,G)}))}finally{FORET.masque(false)}}};
  if(fo){FORET.devant(c,fo);menage(LE,vif)}return GY}
/* la forêt ne garde que sa taille du moment, et les suivantes déjà cuites */
function garde(k0,g){if(LB.prep.actif()||LIEU.fixe)return;for(const k in L)if(k.startsWith(k0)&&parseFloat(k.slice(3))<g){LB.mem.zero(L[k].e);delete L[k]}}
/* un état passé ne revient pas : ses calques sont rendus dès que le suivant est posé */
function menage(LE,vif){if(vif||!LE.deg||LB.prep.actif()||LIEU.fixe)return;for(const k in L){const i=k.indexOf('#'),m=/^(?:cimes|marq\d\.)(\d)$/.exec(k),n=m?m[1]-1:i<0?(L[k+'#'+LE.deg]?0:9):+k.slice(i+1);if(n<LE.deg||LE.mur&&/^debC?(#|$)/.test(k)){LB.mem.zero(L[k].e);delete L[k]}}}
/* vignette : dans l'arène elle est fixe à l'écran, ailes comprises, quelle que soit la caméra (sinon un trait net paraît au bord pendant le zoom des rugissements) ; copiée une fois à la finesse de l'écran */
let vg=null,VD=null;LB.mem.set('c3-vig',{uses:['p1','p2','p3'],free:()=>{if(VD)LB.mem.zero(VD.e);VD=null}});
function front(c){if(!vg)vg=LB.cacheLayer(W,H,q=>{const g=q.createRadialGradient(W*.52,H*.52,H*.56,W*.5,H*.5,H*1.06);g.addColorStop(0,'rgba(6,20,30,0)');g.addColorStop(1,'rgba(4,14,22,.72)');q.fillStyle=g;q.fillRect(0,0,W,H)},{k:.5});
  const cv=c.canvas;if(cv!==LB.$('c')){c.drawImage(vg,0,0,W,H);return}
  const w=LB.ailes.rw(cv),h=cv.height;LB.mem.use('c3-vig');if(!VD||VD.e.width!==w||VD.e.height!==h){if(VD)LB.mem.zero(VD.e);const e=document.createElement('canvas');e.width=w;e.height=h;e.getContext('2d').drawImage(vg,0,0,w,h);LB.mem.watch(e);VD={e}}
  c.save();LB.ailes.raw(c);c.drawImage(VD.e,0,0);c.restore()}
/* le Sonneur du combat : petit calque repeint 20 fois par seconde (il est loin et lent) au lieu d'être redessiné à chaque image */
function sonn(c,t,F){const u=F.u,id=u+'|'+Math.floor(t*20);let q=spr.so;if(!q){q=spr.so=document.createElement('canvas');LB.mem.watch(q)}
  const w=Math.ceil(84*u),h=Math.ceil(92*u);if(spr.soId!==id||!q.width){if(q.width!==w||q.height!==h){q.width=w;q.height=h}const x=q.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);x.setTransform(u,0,0,u,-866*u,-(GY-34)*u);PERSO.sonneur(x,912,GY+50,.82,t,{});spr.soId=id}
  c.drawImage(q,866,GY-34,w/u,h/u)}
function cortege(c,t){const K=DV_T.cort;for(let i=0;i<K.n;i++){const u=((t*K.v+i/K.n)%1),y=K.y0+(GY+2-K.y0)*u,s=K.s0+K.ds*(y-GY),a=gx(300,y),b=gx(600,y),x=a+(b-a)*K.lane[i%4];c.globalAlpha=Math.min(1,u*6,(1-u)*7);PERSO.vill(c,x,y,s,t,{k:i,ph:t*4+i*1.3,gris:.55,dos:1});c.globalAlpha=1}}
return{outils:OUTILS,snapG,rendG,libereG,draw,front,dalles,reste:c=>LD.reste(c),ring:a=>{if(a&&a.length&&Math.min.apply(null,a.filter(u=>u>=0).concat([9]))<.08&&lastT-ringT>8)ringT=lastT},envol:t=>{ringT=t},pal:()=>C,
  /* pièces du décor pour une autre scène (menu) : fn reçoit la palette de la phase ph et les outils */
  pieces:(ph,fn)=>{const c0=C;C=PALS[ph];try{return fn(C,{lune,foret,arbre,bois,touffe,touffeHerbe,maison,noeud,mix,nue,pi:PI3})}finally{C=c0}},bois,gerbe,flamme,suite,mix,baie,murRage:()=>rangsMur(...WALL[2],2)}})();
