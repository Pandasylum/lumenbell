/* ---------- la fin de la phase I : la défaite des Égarés (planche validée docs/planches/c3-defaites.html, 23 déc. 2026).
   Chacun encaisse l'onde à son passage et tombe à sa façon ; seul leur bois casse, ils finissent endormis, ils respirent.
   Tout est une fonction de u, temps depuis le contre. Instants et caméra : SP.p1.end (06-tables.js) ; corps : EG (25-egares-corps.js) ; appelé par 29-egares-bande.js. ---------- */
const FIN1=(()=>{
const {mix,sm,cl}=EG,E=P1.end,ein=x=>{x=cl(x);return x*x},GEN=i=>-EG.N9[i].hip-37;
/* gestes. Clés : [temps depuis l'onde, pose, élan] ; élan : 0 doux, 1 chute (de plus en plus vite), 2 coup sec.
   g genou à terre, as assis, co à plat ventre, r bras levé, a bras tendu, b buste penché, n tête basse, h bassin, tw épaules, d pas glissé (px), l et lf pieds levés, m bouche, e yeux, w racines */
const CH={
 /* le bûcheron, le plus proche : il résiste. Il se redresse, fait un pas vers la lanterne, tend la main, ses genoux lâchent, il s'étend */
 0:[[.16,{h:30,b:-.36,tw:-1.2,r:.55,n:-.35,m:1,g:.12,lf:12,e:.9},2],[.5,{h:16,b:.12,tw:.4,r:.2,n:.15,g:.3,lf:0,w:.1}],[.95,{h:8,b:.3,tw:0,r:0,n:.35,g:.34,m:.3,e:.45}],[1.45,{h:-2,b:.02,g:.06,n:-.1,e:.8,a:.1}],[1.8,{d:4,h:-8,l:13,a:.16,r:.08,b:-.1,tw:.6}],[2.1,{d:6,h:-4,l:0,a:.3,r:.12,b:-.14,m:.7,n:-.2}],[2.5,{a:.36,r:.14,b:-.1,e:.6}],[2.86,{g:1,h:-6,a:.3,r:.12,b:.02,n:0,tw:.3,e:.4},1],[2.98,{b:.14,n:.2,g:1}],[3.35,{b:0,a:.4,r:.16,n:-.15,e:.35,m:.2}],[3.8,{b:.1,a:.26,r:.06,n:.1,e:.12}],[4.25,{co:1,r:0,a:.1,b:.3,n:.3,e:0,m:.1,tw:0},1],[4.7,{a:0}]],
 /* la voilée : l'onde la fait tourner, elle tombe à genoux, se rattrape sur les mains, puis se couche */
 1:[[.18,{h:26,b:-.3,tw:-1.8,r:.7,n:-.3,m:1,lf:10,e:.8},2],[.55,{h:4,b:.2,tw:1.1,r:.15,g:.45,lf:0,d:10}],[.86,{g:1,h:-8,b:.3,tw:.5,n:.3,r:0,e:.4},1],[1.0,{b:.46,n:.45}],[1.5,{b:.3,n:.1,a:.25,tw:0,m:.2}],[1.95,{b:.42,n:.35,a:.1,e:.1}],[2.4,{co:1,a:0,n:.3,e:0,m:.1},1]],
 /* le ventru : il recule, deux pas, et s'assoit de tout son poids */
 2:[[.2,{h:26,b:-.26,tw:-.9,r:.6,n:-.3,m:1,lf:14,e:.8},2],[.48,{h:34,d:10,b:-.2,tw:.5,lf:0,l:10,g:.2}],[.7,{h:36,b:-.24,l:0,g:.34,r:.5}],[1.06,{as:1,g:0,h:0,r:.12,b:0,tw:0,e:.35},1],[1.24,{as:.93,r:.05}],[1.42,{as:1,r:0,m:.2}],[2.6,{n:0,e:0}]],
 /* le meneur : il tient, un genou, puis les deux ; il reste à genoux, la tête tombe la dernière */
 3:[[.17,{h:24,b:-.32,tw:-1.3,r:.6,n:-.35,m:1,e:.85},2],[.6,{h:6,b:.16,tw:.3,r:.1,n:.1,g:.42}],[1.15,{h:2,b:.1,g:.36,tw:-.2,n:-.05,e:.6,m:.4}],[1.62,{g:1,h:-6,b:.24,n:.2,e:.35},1],[1.76,{b:.4,n:.34}],[2.3,{b:.22,n:0,m:.2}],[3.0,{b:.3,n:.2,e:.08}],[3.5,{b:.52,n:.62,e:0,m:.1},1],[3.75,{b:.5,n:.56}]],
 /* le tordu : sa massue l'emporte, il s'étale en avant */
 4:[[.2,{h:22,b:-.3,tw:-1.5,r:.5,n:-.3,m:1,lf:10,e:.8},2],[.5,{h:-8,b:.3,tw:1.4,r:.1,g:.3,lf:0}],[.95,{g:1,h:-14,b:.3,tw:.6,n:.1,e:.35},1],[1.3,{co:1,tw:0,b:.3,m:.3},1],[2.5,{e:0,m:.1}]],
 /* la vieille au châle : elle se plie, s'assoit doucement, comme on s'endort */
 5:[[.2,{h:16,b:-.2,tw:-.8,r:.4,n:-.25,m:.8,e:.8},2],[.7,{h:12,b:.14,g:.4,r:.1,tw:0,n:.1}],[1.5,{h:16,b:.1,g:.55,e:.4,m:.2}],[2.0,{as:1,g:0,h:0,b:0,r:0},1],[2.14,{as:.95}],[2.3,{as:1}],[3,{e:0}]],
 /* le porteur de lyre : le plus haut, ses deux cornes cèdent, il descend lentement sur les genoux */
 6:[[.2,{h:24,b:-.34,tw:-1,r:.75,n:-.4,m:1,e:.85},2],[.7,{h:10,b:-.1,tw:.6,r:.5,g:.2}],[1.35,{h:4,b:.05,r:.15,tw:0,g:.45,n:.1,e:.5,m:.3}],[1.8,{g:1,h:-6,b:.16,r:0,n:.2},1],[1.95,{b:.3,n:.32}],[2.8,{b:.36,n:.4,e:.05}],[3.3,{b:.56,n:.66,e:0,m:.1},1]],
 /* le creux : il bascule en arrière contre ses racines */
 7:[[.2,{h:28,b:-.38,tw:-1,r:.6,n:-.4,m:1,lf:12,e:.7},2],[.45,{h:34,b:-.3,g:.3,lf:0,r:.5}],[.85,{as:1,g:0,h:0,b:0,r:.1,tw:0,e:.3},1],[1.0,{as:.94}],[1.15,{as:1,r:0,m:.15}],[2.2,{e:0}]],
 /* le chapeau : il chancelle le plus longtemps, d'un pied sur l'autre, puis s'agenouille */
 8:[[.2,{h:20,b:-.3,tw:-1.2,r:.5,n:-.3,m:1,lf:10,e:.8},2],[.6,{h:-8,b:.2,tw:.9,r:.2,lf:0,g:.15,d:-8}],[1.05,{h:14,b:-.12,tw:-.7,l:9,d:2,m:.5}],[1.5,{h:-4,b:.16,tw:.4,l:0,g:.3,e:.5}],[2.05,{g:1,h:-8,b:.2,tw:0,r:0,n:.2,e:.3},1],[2.2,{b:.36,n:.36}],[2.9,{b:.5,n:.6,e:0,m:.1}]]};
/* racines du dos qui se rompent : temps depuis l'onde, par racine (les troncs coupés tiennent) */
const RO={0:[.1,2.88],1:[.08,.2,.9,.34,1.02],2:[.12,null,1.08],3:[.14,1.64,.4],4:[.1,.22,.97],5:[1.98,.16],6:[.16,.62],7:[null,.12,.9],8:[.14,.24,2.07,.7]};
const Z={g:0,as:0,co:0,r:0,a:0,b:0,n:0,h:0,tw:0,d:0,l:0,lf:0,m:.35,e:1,w:0},EA=[sm,ein,x=>1-Math.pow(1-cl(x),2.4)];
/* suite des clés : chaque valeur garde la dernière donnée */
const SUI={};for(const i in CH){let p=Object.assign({},Z);SUI[i]=[[0,p,0]];for(const [t,o,e]of CH[i]){p=Object.assign({},p,o);SUI[i].push([t,p,e||0])}}
const lit=(i,p)=>{const K=SUI[i];if(p<=0)return Object.assign({},Z);let n=1;while(n<K.length&&K[n][0]<p)n++;if(n>=K.length)return Object.assign({},K[K.length-1][1]);const A=K[n-1],B=K[n],q=EA[B[2]]((p-A[0])/(B[0]-A[0])),o={};for(const z in Z)o[z]=mix(A[1][z],B[1][z],q);return o};
const hit=i=>E.boom+TRZ.fallD(SL[i].x-HXF,E);
/* l'attente sous le dôme : ils reculent d'un appui, se protègent les yeux, tremblent */
function pose(i,u){const p=u-hit(i),o=lit(i,p);if(FILM&&FILM.geste)FILM.geste(i,u,o);const c=sm((u-.5-i%3*.12)/.8)*(1-sm(p/.12)),v=c*Math.sin(u*31+i*2);
  o.h+=9*c+v*.8;o.b-=.12*c;o.tw-=.7*c;o.r=Math.max(o.r,.36*c*(i%2?1:.75));o.n-=.12*c;o.g+=.1*c;
  const dort=sm((p-3.4)/1),G=GEN(i),so=dort*(.5+.5*Math.sin(u*(1.5+i*.07)+i*1.9)),vol=Math.max(o.co,o.as),trem=p>0&&p<1.4?Math.sin(p*46+i)*(1-p/1.4):0;
  return{mN:o.mN,hx:o.h+trem*1.6,crouch:G*o.g-1.6*so*(1-vol),bow:o.b+.012*so,tw:o.tw,raise:o.r,reach:o.a,nod:o.n-.05*so*(1-vol),pas:44*o.g*(1-vol),pasF:12*o.g*(1-vol),lev:o.l,levF:o.lf,mouth:o.m+.1*so,eyes:o.e,assis:o.as,couche:o.co,ouv:.5*o.r+.5*o.a,rac:-.08*o.b-.02*trem,calme:0,gon:5.2*so,spk:1,sol:1,dx:o.d,dy:i<3?-13*vol:0,dort:sm((.34-o.e)/.3),cas:RO[i].map(t=>t!=null&&p>t?1:0),g_:o.g,vol}}
/* G, b : ombre portée ; o : le corps */
function chute(i,t){const o=pose(i,t-S.koT);return{G:false,k:o.g_,b:Math.max(o.couche*.8,o.assis*.5),o}}
const ov=t=>{const v={rg:0,tellK:0};for(const i of IDS){const o=pose(i,t-S.koT);v[i]={dx:o.dx,dy:o.dy}}return v};
/* la racine rompue : la même pièce, coupée en deux par un bord d'échardes ; la souche reste au dos, le reste tombe */
const CUT=26,bord=(c,R,dehors)=>{const p=R.p[1],a=Math.atan2(p[1],p[0]),n=6,w=Math.max(40,R.w[0]*1.5),P=[];for(let j=0;j<=n;j++){const y=(j/n-.5)*w,x=CUT+(j%2?9:-5)*(R.w[0]/26);P.push([x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)])}
  const q=(x,y)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)],L=dehors?[q(420,w*6),q(420,-w*6)]:[q(CUT,w*.9),q(-90,w*.9),q(-90,-w*.9),q(CUT,-w*.9)];
  c.beginPath();if(dehors){c.moveTo(...q(CUT+8,-w*4));P.forEach(z=>c.lineTo(...z));c.lineTo(...q(CUT+8,w*4))}else P.forEach((z,j)=>j?c.lineTo(...z):c.moveTo(...z));L.forEach(z=>c.lineTo(...z));c.closePath();return{a,P}};
/* bois clair au cœur de la cassure */
const coeur=(c,R,a,s)=>{const w=R.w[0]*.36;c.save();c.rotate(a);c.translate(CUT-2*s,0);c.fillStyle='#8f7448';c.beginPath();c.moveTo(-6*s,-w);for(let j=0;j<=5;j++)c.lineTo((j%2?8:-1)*s,-w+j/5*w*2);c.lineTo(-6*s,w);c.quadraticCurveTo(-1*s,0,-6*s,-w);c.fill();c.fillStyle='#c0a266';c.beginPath();c.moveTo(-3*s,-w*.55);for(let j=0;j<=4;j++)c.lineTo((j%2?5:0)*s,-w*.55+j/4*w*1.1);c.closePath();c.fill();c.restore()};
/* souche et pièce tombée : cuites chacune une fois, cassure comprise (EG.pose) */
const souche=(c,k,i,dr,bx)=>{const R=EG.N9[k].rac[i];EG.pose('S'+k+'.'+i,bx,g=>{g.save();const {a}=bord(g,R,false);g.clip();dr(g);g.restore();coeur(g,R,a,1)})},
  bout=(k,i,dr,bx)=>{const R=EG.N9[k].rac[i];EG.pose('T'+k+'.'+i,bx,g=>{g.save();const {a}=bord(g,R,true);g.clip();dr(g);g.restore();coeur(g,R,a,-1)})};
/* tout est cuit d'avance pendant que le dôme se charge (ms par image) */
let pret=null;const amorce=(ms,K)=>{if(pret===S.koT||!EG.amorce(ms,()=>{X.scale(K,K);for(const i of IDS){const Q=SL[i],s=Q.s*SZ[i]*EKH;HZ=hzE(Q);RO[i].forEach((t,j)=>{if(t==null)return;const [bx,dr]=EG.racine(i,j,'');EG.ctx(X,K*s);souche(X,i,j,dr,bx);bout(i,j,dr,bx);couche(vol1(i,j))});HZ=0}}))return;pret=S.koT};
/* les racines tombées : elles partent de leur vraie place, tournent, touchent le sol à plat, rebondissent, restent */
const VOL={};
function vol1(i,j){const c='k'+i+'.'+j;if(VOL[c])return VOL[c];const Q=SL[i],s=Q.s*SZ[i]*EKH,R=EG.N9[i].rac[j],tb=hit(i)+RO[i][j],o=pose(i,tb),q=EG.sq(i,Object.assign({k:i},o),S.koT+tb),L=R.p,m=L[Math.min(L.length-1,2)],b=q.L([R.b[0]+5*q.tw,R.b[1]-q.gon*1.2]),A0=q.an+(o.rac||0),
    sd=i*11+j*5,ph=Math.atan2(L[L.length-1][1],L[L.length-1][0]),dr=i===0||RN(sd)>.42?1:-1,A1=dr>0?-ph+.05:(ph<-1.57?-Math.PI-ph:-Math.PI-ph)-.05,x0=Q.x+(EKX+b[0])*s+(o.dx||0),y0=Q.y+b[1]*s,rt=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)],cm=rt(m[0]*s,m[1]*s,A0),
    X0=x0+cm[0],Y0=y0+cm[1],vx=(i===0?1:j%2?-1:1)*(18+RN(sd+1)*46)*s+22,vy=-(60+RN(sd+2)*110)*s,g=760,sol=Q.y-3+(j-1)*5*Q.s;const T=(-vy+Math.sqrt(vy*vy+2*g*Math.max(10,sol-Y0)))/g;
  return VOL[c]={i,j,s,R,m,A0,A1,X0,Y0,vx,vy,g,sol,T,tb,y:sol-4}}
function morceau(z,u){const v=u-z.tb;if(v<0)return;const q=cl(v/z.T),w=v-z.T;let x=z.X0+z.vx*Math.min(v,z.T),y=z.Y0+z.vy*v+z.g*v*v/2,a=mix(z.A0,z.A1,q*(.6+.4*q));if(w>0){const e=Math.exp(-w*5);x+=z.vx*.22*(1-e);y=z.sol-Math.abs(Math.sin(w*9))*13*z.s*e;a=z.A1+Math.sin(w*9)*.16*e}
  /* à plat : la pièce repose sur son point le plus bas */if(q>.55){let b=-1e9;for(const p of z.R.p.slice(1)){const Y=(p[0]-z.m[0])*Math.sin(a)+(p[1]-z.m[1])*Math.cos(a);b=Math.max(b,Y)}y-=(b*z.s+3)*sm((q-.55)/.45)}
  const o=cl(1-(z.sol-y)/150);el(x+4,z.sol+2,(30+34*q)*z.s,5*z.s,'rgba(0,0,0,'+.42*o+')');
  X.save();X.translate(x,y);HZ=hzE(SL[z.i]);EG.ctx(X,K1E()*z.s);if(w>1.4){X.scale(z.s,z.s);couche(z)}else{X.rotate(a);X.scale(z.s,z.s);X.translate(-z.m[0],-z.m[1]);const [bx,dr]=EG.racine(z.i,z.j,'');bout(z.i,z.j,dr,bx)}HZ=0;X.restore()}
/* au repos : la même pièce, cuite déjà couchée, donc presque sans vide autour */
function couche(z){const [bx,dr]=EG.racine(z.i,z.j,''),c=Math.cos(z.A1),n=Math.sin(z.A1),R=[[0,0],[1,0],[0,1],[1,1]].map(([u,v])=>{const x=bx[0]+u*bx[2]-z.m[0],y=bx[1]+v*bx[3]-z.m[1];return[x*c-y*n,x*n+y*c]}),x0=Math.min(...R.map(p=>p[0])),y0=Math.min(...R.map(p=>p[1])),x1=Math.max(...R.map(p=>p[0])),y1=Math.max(...R.map(p=>p[1]));
  EG.pose('U'+z.i+'.'+z.j,[x0,y0,x1-x0,y1-y0],g=>{g.rotate(z.A1);g.translate(-z.m[0],-z.m[1]);g.save();const {a}=bord(g,z.R,true);g.clip();dr(g);g.restore();coeur(g,z.R,a,-1)})}
/* il dort : la paupière d'écorce descend dans l'orbite, une seule ligne fermée ; plus de trou noir */
const O1=new Path2D('M-21 -29 C-14 -31 -5 -30 -3 -24 C-2 -18 -8 -14 -14 -15 C-19 -16 -23 -21 -21 -29Z'),O2=new Path2D('M-29 -28 C-26 -29 -25 -26 -25 -23 C-25 -20 -27 -18 -29 -19 C-30 -22 -30 -26 -29 -28Z');
function paup(c,k,q,teinte){const P=EG.PEAU[EG.N9[k].peau],y=-15*(1-q);for(const [O,x0,x1,b]of[[O1,-22,-2,-16.6],[O2,-30,-24.6,-19.6]]){c.save();c.clip(O);c.translate(0,y);c.fillStyle=teinte(P[1]);c.fillRect(x0-1,-32,x1-x0+2,17);c.fillStyle=teinte(P[2]);c.beginPath();c.moveTo(x0-1,-33);c.lineTo(x1+1,-33);c.lineTo(x1+1,b-5);c.quadraticCurveTo((x0+x1)/2,b+1.5,x0-1,b-3.5);c.closePath();c.fill();c.strokeStyle=teinte(P[0]);c.lineWidth=1.9;c.lineCap='round';c.beginPath();c.moveTo(x0,b-3.4);c.quadraticCurveTo((x0+x1)/2,b+1.7,x1,b-4.8);c.stroke();c.strokeStyle=teinte(P[3]);c.lineWidth=.9;c.globalAlpha*=.6;c.beginPath();c.moveTo(x0+3,b-8);c.quadraticCurveTo((x0+x1)/2,b-5.5,x1-3,b-9);c.stroke();c.restore()}}
/* une racine déjà cassée par une rage ne tombe pas une seconde fois */
const reste=(i,j)=>RO[i][j]!=null&&!EG.EB.rx(i,j,EG.EB.nr(i,0));
const pieces=t=>{const u=t-S.koT,r=[];for(const i of IDS)RO[i].forEach((tt,j)=>{if(!reste(i,j))return;const z=vol1(i,j);if(u>=z.tb)r.push({y:z.y-(EG.sq?6:0),fn:()=>morceau(z,u)})});return r};
/* une fois couchés, ils ne font plus que respirer : chacun est repeint une image sur deux dès qu'il est couché, une sur quatre quand il dort, à son tour ; entre deux, son image suit la caméra */
/* BDS : la place de chaque corps couché, relevée au dessin [x, y, largeur, hauteur] ; un geste changé (CH) = la relever de nouveau */
const DO=[],BDS=[[-210,-122,342,159],[-202,-102,344,138],[-101,-206,269,239],[-160,-223,219,263],[-209,-131,339,168],[-99,-184,247,213],[-196,-266,253,309],[-111,-202,336,235],[-179,-193,235,235]],GEL=Object.keys(SUI).map(i=>{const K=SUI[i];return K[K.length-1][0]+.12});
LB.mem.set('c3-fin1',{uses:['p1'],free:()=>{for(const l of DO)if(l)LB.mem.zero(l.cv);DO.length=0}});
let NF=0;const image=()=>{NF++};
function dormeur(i,t,sz,peint){const BD=BDS[i], v=t-S.koT-hit(i)-GEL[i];if(v<0||FILM&&FILM.geste&&i===0)return false;const nc=v<1?2:4;LB.mem.use('c3-fin1');const r=K1E()*sz*1.15,l=DO[i]||(DO[i]={cv:document.createElement('canvas'),t:-9}),w=Math.ceil(BD[2]*r),h=Math.ceil(BD[3]*r);
  if(l.koT!==S.koT||l.cv.width!==w||l.cv.height!==h||Math.abs(t-l.t)>.25||(NF+i)%nc===0){if(l.cv.width!==w||l.cv.height!==h){l.cv.width=w;l.cv.height=h}const X0=X;X=l.cv.getContext('2d');X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,w,h);X.setTransform(r,0,0,r,-BD[0]*r,-BD[1]*r);peint();X=X0;l.t=t;l.koT=S.koT}
  X.drawImage(l.cv,BD[0],BD[1],w/r,h/r);return true}
/* feuilles soulevées par l'onde, copeaux aux ruptures, terre aux chocs, yeux qui s'éteignent */
const FE=Array.from({length:54},(_,i)=>({x:330+RN(i*3)*640,y:462+RN(i*3+1)*74,h:40+RN(i*3+2)*190,v:.6+RN(i+91)*1.1,p:RN(i+17)*6.3,c:i%4}));
const TC=['#5e4a22','#7d5f2a','#3f4a22','#8a4a24'];
function feuilles(u,devant){const n=LB.lowMem?26:FE.length;for(let i=0;i<n;i++){const f=FE[i];if((f.y>505)!==devant)continue;const t0=E.boom+Math.max(0,f.x-HXF-E.r1)/E.speed,v=u-t0;if(v<0)continue;const T=1.6+f.v*1.9,q=cl(v/T),up=Math.sin(Math.PI*Math.pow(q,.42)),x=f.x+(1-Math.pow(1-q,2.2))*(70+f.h*.7)+Math.sin(v*2.6+f.p)*16*up,y=f.y-f.h*up,z=(2.6+f.y/160)*(devant?1.25:.95),r=f.p+v*3.2*(1-q)+Math.sin(v*3+f.p)*.7*up;
    X.save();X.globalAlpha=sm(v/.12);X.translate(x,y);X.rotate(r);X.scale(1,mix(.34,.35+.65*Math.abs(Math.cos(v*4+f.p)),up));X.fillStyle=TC[f.c];X.beginPath();X.moveTo(-z*1.7,0);X.quadraticCurveTo(0,-z*1.5,z*1.9,0);X.quadraticCurveTo(0,z*1.5,-z*1.7,0);X.fill();X.restore()}}
const CHOC={0:[2.86,4.2],1:[.86,2.4],2:[1.06],3:[1.62],4:[.95,1.3],5:[2],6:[1.8],7:[.85],8:[2.05]};
function apres(u){for(const i of IDS){const Q=SL[i],h=hit(i),o=pose(i,u);for(const k of CHOC[i]){const v=u-h-k;if(v>0&&v<1){const w=o.couche>.5?[-50,45]:[-14];w.forEach((x,n)=>puff(Q.x+x*Q.s+(o.dx||0),Q.y+4,(v-n*.05)/.95,Q.s*.95))}}
    RO[i].forEach((tt,j)=>{if(!reste(i,j))return;const z=vol1(i,j),v=u-z.tb;if(v>=0&&v<.8)eclats(X,z.X0,z.Y0+16*z.s,v,7,['#c0a266','#8a6b3c','#3f301e'],210,i*9+j,Q.y+8,600)})}
  feuilles(u,true)}
/* le Veilleur : il abaisse la lanterne, puis fait quelques pas vers le premier d'entre eux */
const PAS=E.pas;
function hero(u){const B=E.boom,[a,b]=E.marche;if(u<B+.9)return null;if(u<a-.35)return{pose:'raise',o:{k:1-sm((u-B-.9)/1.6)}};const q=cl((u-a)/(b-a)),e=q*q*(3-2*q);return q>0&&q<1?{pose:'walk',o:{vit:PAS/(b-a)*6*q*(1-q)},dx:PAS*e}:{pose:'idle',o:{lamp:1},dx:PAS*e}}
/* caméra : d'un seul mouvement, sur eux, puis vers la main tendue, puis un recul pour la cloche */
const CAM=E.cam;
function cam(u){let n=1;while(n<CAM.length-1&&CAM[n][0]<u)n++;const A=CAM[n-1],B=CAM[n],q=sm((u-A[0])/(B[0]-A[0]));return[mix(A[1],B[1],q),mix(A[2],B[2],q),mix(A[3],B[3],q)]}
/* la lanterne pose sa lumière au sol : trois aplats, pas de halo */
const lueur=(u,L)=>{const k=sm((u-7)/1.4);if(k<=0)return;X.save();for(const [r,a]of[[150,.035],[96,.04],[52,.04]]){X.fillStyle='rgba(255,186,96,'+a*k+')';X.beginPath();X.ellipse(L[0]+70,HYF-2,r,r*.3,0,0,TAU);X.fill()}X.restore()};
/* le réseau de racines se retire sous terre */
const reseau=t=>{const u=t-S.koT;return u<E.boom?1:1-sm((u-E.boom-.1)/1.7)};
return{amorce,image,dormeur,paup,pose,chute,ov,souche,pieces,apres,feuilles,hero,cam,lueur,reseau,hit,sol:i=>hit(i)+CHOC[i][0]}})();
