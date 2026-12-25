/* Kit commun des effets de feu (LB.fx) : flamme découpée, fumée, braises, étincelle. Sortis du C1 (COLFX.flamme) et du hub (VFX_T) au lot 2 de la refonte VFX.
   Aplats nets, aucun flou, aucun canvas ni tableau créé pendant une image. Le temps t vient de l'appelant (0 = figé, mouvement réduit).
   Les réglages (nombre, durée, portée) restent dans la table de l'appelant (hub : VFX_T.fire, VFX_T.spark ; C1 : tables du boss). */
LB.fx=(()=>{
const cl=v=>v<0?0:v>1?1:v,TAU=Math.PI*2;
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
/* flamme découpée, trois tons et un cœur clair : (x, y) pied, w largeur, h hauteur, l inclinaison, ph phase du vacillement, a opacité (1 par défaut) */
function flamme(c,x,y,w,h,l,ph,a){if(h<2)return;c.save();c.globalAlpha=a==null?1:a;
  [[1,'#8e2418'],[.7,'#d4501f'],[.38,'#ff9a35'],[.16,'#ffe08a']].forEach(([s,col],j)=>{const q=Math.sin(ph+j)*w*.5,hh=h*(s*.75+.25),ww=w*s;
    c.fillStyle=col;c.beginPath();c.moveTo(x-ww,y);c.lineTo(x-ww*.85+q*.2,y-hh*.38);c.lineTo(x-ww*.25,y-hh*.34);c.lineTo(x+l*s+q,y-hh);c.lineTo(x+ww*.3+l*.4*s,y-hh*.55);c.lineTo(x+ww*.95,y-hh*.62);c.lineTo(x+ww*.7,y-hh*.3);c.lineTo(x+ww,y);c.closePath();c.fill()});
  c.restore()}
/* fumée mate : K = {n, life, rise, drift, r:[min,max]}, (x0, y0) pied de la colonne, f intensité (0 à 1), t horloge, s0 décalage horizontal de départ */
function fumee(c,K,t,x0,y0,f){for(let i=0;i<K.n;i++){const v=((t/K.life+i/K.n)%1),r=K.r[0]+v*(K.r[1]-K.r[0]),sx=x0+Math.pow(v,1.4)*K.drift+Math.sin(t*.7+i*2)*3*v,sy=y0-v*K.rise,a=Math.min(1,v*6)*(1-v)*f;
  c.globalAlpha=.75*a;c.fillStyle='#161a2b';c.beginPath();c.arc(sx,sy,r,0,TAU);c.fill();c.globalAlpha=.5*a;c.fillStyle='#39405c';c.beginPath();c.arc(sx-r*.25,sy-r*.3,r*.55,0,TAU);c.fill()}}
/* braises : carrés qui montent et s'éteignent. K = {n, life, rise, spread}, y0 : hauteur de départ, px : côté d'un carré (en pixels de l'écran / échelle), seed fixe */
function braises(c,K,t,x0,y0,f,px,seed){const r=rnd(seed||31);for(let i=0;i<K.n;i++){const v=((t/K.life+r())%1),ex=x0+(r()-.5)*K.spread+Math.sin(t*1.3+i)*4*v+v*10,ey=y0-v*K.rise-r()*24;
  c.globalAlpha=(1-v)*f;c.fillStyle=i%2?'#ffe08a':'#ff9a35';c.fillRect(ex,ey,px,px)}}
/* ---- le feu qui roule (refonte de la DA, 21 déc. 2026, planche docs/planches/c1-p1-da-plus.html) : jet, langue et ruban en quatre tons mats, bords en vagues.
   Aucun tableau ni canvas créé pendant une image (bords écrits dans EH / EB). Mode économe (LB.lowMem) : ni fumée ni langues détachées. */
const TONS=['#8e2418','#d4501f','#ff9a35','#ffe08a'],LARG=[1,.78,.54,.27],NV=7,EH=new Float32Array(32),EB=new Float32Array(32),
  BOUT=[.72,.34,.3,.22,.34,.62,-.08,.3,-.14,.56,-.5,.2,-.6,.36];   /* pointes du front : écart, avance (parts de la largeur) */
/* jet : nappe qui roule de o vers f (points), wd demi-largeur au front, t horloge (0 : figé), a opacité. Fumée mate au-dessus, chaque vague se casse vers la gueule */
function jet(c,o,f,wd,t,a){const dx=f[0]-o[0],dy=f[1]-o[1],L=Math.hypot(dx,dy);if(L<4)return;const ux=dx/L,uy=dy/L,nx=-uy,ny=ux,eco=LB.lowMem;
  c.save();c.globalAlpha=cl(a==null?1:a);
  if(!eco)for(let i=0;i<6;i++){const v=.24+i*.13,q=(t*1.6+i*.37)%1,w=wd*v*.7,r=(8+wd*.34*v)*(1-q*.35);c.fillStyle=i%2?'#3b1c36':'#54263a';c.beginPath();c.ellipse(o[0]+dx*v+nx*w-ux*q*14,o[1]+dy*v+ny*w-q*22-wd*.24*v,r*1.35,r,0,0,TAU);c.fill()}
  for(let j=0;j<4;j++){const w=LARG[j],l=1-j*.045,N=NV,fw=wd*w;
    for(let i=0;i<=N;i++){const v=i/N*l,ph=t*21-i*2.1+j*.6,W0=(5+Math.pow(v,.8)*wd)*w,sw=Math.sin(t*17-v*8)*7*v,h=W0*(1+.13*Math.sin(ph))+sw,b=-W0*(1+.13*Math.sin(ph+2.4))+sw,x=o[0]+dx*v,y=o[1]+dy*v;
      EH[i*2]=x+nx*h;EH[i*2+1]=y+ny*h;EB[i*2]=x+nx*b;EB[i*2+1]=y+ny*b}
    c.fillStyle=TONS[j];c.beginPath();c.moveTo(EH[0],EH[1]);
    for(let i=1;i<=N;i++){const k=fw*(.12+.2*i/N),x=EH[i*2],y=EH[i*2+1];c.quadraticCurveTo((EH[i*2-2]+x)/2+nx*k+ux*k*.5,(EH[i*2-1]+y)/2+ny*k+uy*k*.5,x+nx*k*.25-ux*k*.3,y+ny*k*.25-uy*k*.3);c.lineTo(x,y)}
    const s=Math.sin(t*17-l*8)*7*l,ex=o[0]+dx*l+nx*s,ey=o[1]+dy*l+ny*s;
    for(let i=0;i<14;i+=2){const p=BOUT[i],z=BOUT[i+1]*(1+.18*Math.sin(t*24+i+j));c.lineTo(ex+nx*fw*p+ux*fw*z,ey+ny*fw*p+uy*fw*z)}
    c.lineTo(EB[N*2],EB[N*2+1]);
    for(let i=N-1;i>=0;i--){const k=fw*(.12+.2*(i+1)/N),x=EB[i*2],y=EB[i*2+1];c.quadraticCurveTo((EB[i*2+2]+x)/2-nx*k+ux*k*.5,(EB[i*2+3]+y)/2-ny*k+uy*k*.5,x,y)}
    c.closePath();c.fill()}
  if(!eco)for(let i=0;i<8;i++){const q=(t*2.4+i*.29)%1,v=.25+.7*((i*.37+q*.3)%1),sd=i%2?1:-1,w=sd*(wd*v*(1.05+q*.5)+5),x=o[0]+dx*v+nx*w,y=o[1]+dy*v+ny*w,z=(11-q*9)*(.5+v*.6);
    c.fillStyle=TONS[i%3?1:2];c.beginPath();c.moveTo(x+ux*z,y+uy*z);c.quadraticCurveTo(x+nx*z*.6*sd,y+ny*z*.6*sd,x-ux*z*1.5+nx*z*sd,y-uy*z*1.5+ny*z*sd);c.quadraticCurveTo(x-ux*z*.2,y-uy*z*.2,x+ux*z,y+uy*z);c.fill()}
  c.restore()}
const bz=(P,k,u)=>{const v=1-u;return v*v*v*P[0][k]+3*v*v*u*P[1][k]+3*v*u*u*P[2][k]+u*u*u*P[3][k]};
/* langue de feu le long d'une courbe P (4 points) : part visible k0..k1, demi-largeur wd, z épaisseur (0 à 1). Un souffle paré se fend ainsi sur la garde */
const LTON=[1,.72,.46,.22];
function langue(c,P,wd,k0,k1,z,t){if(k1-k0<.05||z<.05)return;const N=9;
  for(let j=0;j<4;j++){const e1=k1-(k1-k0)*j*.07;
    for(let i=0;i<=N;i++){const x=i/N,u=k0+(e1-k0)*x,a=Math.min(1,u+.02),b=Math.max(0,u-.02),an=Math.atan2(bz(P,1,a)-bz(P,1,b),bz(P,0,a)-bz(P,0,b)),px=bz(P,0,u),py=bz(P,1,u),
        W=wd*LTON[j]*z*Math.pow(Math.sin(Math.min(1,.18+x*.82)*Math.PI),.7),h=W*(1+.22*Math.sin(t*22-i*1.9+j)),g=W*(1+.22*Math.sin(t*22-i*1.9+j+2.2)),s=Math.sin(an),o=Math.cos(an);
      EH[i*2]=px-s*h;EH[i*2+1]=py+o*h;EB[i*2]=px+s*g;EB[i*2+1]=py-o*g}
    contour(c,N,TONS[j])}}
/* contour lisse fermé : EH à l'aller, EB au retour */
function contour(c,N,col){const n=N+1,X=i=>i<n?EH[i*2]:EB[(2*n-1-i)*2],Y=i=>i<n?EH[i*2+1]:EB[(2*n-1-i)*2+1];c.fillStyle=col;c.beginPath();c.moveTo((X(0)+X(2*n-1))/2,(Y(0)+Y(2*n-1))/2);
  for(let i=0;i<2*n;i++){const k=(i+1)%(2*n);c.quadraticCurveTo(X(i),Y(i),(X(i)+X(k))/2,(Y(i)+Y(k))/2)}c.closePath();c.fill()}
/* ruban derrière un projectile : px(v), py(v) trajet (v de 0 à 1), de v0 (queue, fine) à v1 (tête), z épaisseur (0 à 1), tons [[demi-largeur, couleur, part de la longueur]] */
const RUBAN={or:[[11,'#a83c1c',1],[8,'#f2a43a',.8],[4,'#fff0b8',.55]],feu:[[13,'#8e2418',1],[9,'#d4501f',.82],[5,'#ff9a35',.6],[2.4,'#ffe08a',.4]]};
function ruban(c,px,py,v0,v1,z,t,tons){if(z<.05)return;const N=9;for(const [w,col,l] of tons||RUBAN.or){const s=v1-(v1-v0)*l;if(v1-s<.02)continue;
    for(let j=0;j<=N;j++){const v=s+(v1-s)*j/N,a=Math.min(1,v+.01),b=Math.max(0,v-.01),an=Math.atan2(py(a)-py(b),px(a)-px(b)),h=w*z*Math.pow(j/N,1.3)*(1+.2*Math.sin(j*2.3+t*20)),x=px(v),y=py(v),si=Math.sin(an)*h,co=Math.cos(an)*h;
      EH[j*2]=x-si;EH[j*2+1]=y+co;EB[j*2]=x+si;EB[j*2+1]=y-co}
    c.fillStyle=col;c.beginPath();c.moveTo(EH[0],EH[1]);for(let j=1;j<=N;j++)c.lineTo(EH[j*2],EH[j*2+1]);for(let j=N;j>=0;j--)c.lineTo(EB[j*2],EB[j*2+1]);c.closePath();c.fill()}}
/* traînée d'une arme : S = liste de segments [x1, y1, x2, y2], du plus ancien au plus récent ; trois tons de feu qui s'effilent vers la queue (aplats, pas de voile) */
function trainee(c,S){const n=S.length;if(n<2)return;for(let j=0;j<3;j++){const k=[1,.62,.3][j],m=(a,i,z)=>a[i+2]+(a[i]-a[i+2])*k*z;c.fillStyle=TONS[j+(j?1:0)];c.globalAlpha=[.55,.6,.7][j];c.beginPath();c.moveTo(S[0][2],S[0][3]);
    for(let i=1;i<n;i++)c.lineTo(S[i][2],S[i][3]);for(let i=n-1;i>=0;i--){const z=i/(n-1);c.lineTo(m(S[i],0,z),m(S[i],1,z))}c.closePath();c.fill()}c.globalAlpha=1}
/* le même pour un objet lancé ou balancé : P = points [x, y, …] du plus ancien au plus récent, w demi-largeur à la tête */
function filet(c,P,w){const n=Math.min(P.length,16),z=P.length-n;if(n<3)return;for(let j=0;j<3;j++){const k=[1,.62,.3][j];c.fillStyle=TONS[j+(j?1:0)];c.globalAlpha=[.55,.6,.7][j];
    for(let i=0;i<n;i++){const p=P[z+i],a=P[z+Math.max(0,i-1)],b=P[z+Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,h=w*k*i/(n-1);EH[i*2]=p[0]-dy/l*h;EH[i*2+1]=p[1]+dx/l*h;EB[i*2]=p[0]+dy/l*h;EB[i*2+1]=p[1]-dx/l*h}
    c.beginPath();c.moveTo(EH[0],EH[1]);for(let i=1;i<n;i++)c.lineTo(EH[i*2],EH[i*2+1]);for(let i=n-1;i>=0;i--)c.lineTo(EB[i*2],EB[i*2+1]);c.closePath();c.fill()}c.globalAlpha=1}
/* ---- lumière et lave peintes (contrôle de cohérence, 22 déc. 2026, planche docs/planches/coherence-effets.html) : onde, virgule, lames, coulée, manteau, éclaboussure.
   Formes pleines à bords lisses, effilées, en deux à cinq tons ; jamais d'anneau au trait ni de disque flou. Réutilise un seul tampon : rien n'est créé pendant une image. */
const PB=new Float32Array(420);let pn=0;
const pt=(x,y)=>{if(pn<418){PB[pn++]=x;PB[pn++]=y}};
/* contour fermé lissé par les milieux ; le tampon est vidé */
function lisse(c,col){const n=pn>>1;pn=0;if(n<3)return;c.fillStyle=col;c.beginPath();c.moveTo((PB[2*n-2]+PB[0])/2,(PB[2*n-1]+PB[1])/2);for(let i=0;i<n;i++){const k=(i+1)%n;c.quadraticCurveTo(PB[2*i],PB[2*i+1],(PB[2*i]+PB[2*k])/2,(PB[2*i+1]+PB[2*k+1])/2)}c.closePath();c.fill()}
/* brisure : ligne brisée pleine, effilée (fissure, éclair). P points [x, y] ; u part tracée ; w demi-largeur ; f 0 : fine aux deux bouts, 1 : large au départ, entre les deux : s'affine moins */
function brisure(c,P,u,w,col,f){const n=P.length-1,m=n*Math.min(1,u);if(m<=0||w<.15)return;const N=Math.ceil(m);c.fillStyle=col;c.beginPath();
  for(let q=0;q<2;q++)for(let j=0;j<=N;j++){const i=q?N-j:j,k=Math.min(i,m),a=Math.min(n-1,Math.floor(k)),v=k-a,A=P[a],B=P[a+1],D=P[Math.max(0,a-1)],
      dx=i&&i<N&&v===0?B[0]-D[0]:B[0]-A[0],dy=i&&i<N&&v===0?B[1]-D[1]:B[1]-A[1],L=Math.hypot(dx,dy)||1,h=w*(i===N?0:f?1-.85*f*k/m:i?1-.7*Math.abs(2*k/m-1):0)*(q?-1:1),x=A[0]+(B[0]-A[0])*v-dy/L*h,y=A[1]+(B[1]-A[1])*v+dx/L*h;
    q||j?c.lineTo(x,y):c.moveTo(x,y)}c.closePath();c.fill()}
/* orage : éclair bleu-blanc d'un point a à un point b (n segments, écart amp, w épaisseur) ; rend ses points, pour y greffer les branches */
const ORAGE=['rgba(120,146,255,.4)','#b9c6ff','#ffffff'];
function orage(c,a,b,seed,n,amp,w){const r=rnd(seed),p=[a];for(let i=1;i<n;i++)p.push([a[0]+(b[0]-a[0])*i/n+(r()-.5)*amp,a[1]+(b[1]-a[1])*i/n+(r()-.5)*amp*.3]);p.push(b);brisure(c,p,1,w*1.7,ORAGE[0],.6);brisure(c,p,1,w*.95,ORAGE[1],.6);brisure(c,p,1,w*.5,ORAGE[2],.6);return p}
/* éclair : la ligne pousse de a vers b (o.k 0 à 1), fourche (o.br), s'amincit ; o.seed fixe le tracé, o.T ses trois tons, o.al opacité ; rend la pointe */
const EZ=new Float32Array(40),EY=new Float32Array(40),ORS=['rgba(255,176,60,.34)','#ffd066','#fffbe8'],HZ=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
function zigzag(Z,ax,ay,bx,by,seed,amp,n){const dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;for(let i=0;i<=n;i++){const u=i/n,q=i&&i<n,j=q?((HZ(i,seed)-.5)*2*amp+(HZ(i>>1,seed+4)-.5)*amp*1.3)*Math.sin(Math.PI*Math.min(1,u*1.15)*.9+.15):0,v=u+(q?(HZ(i,seed+2)-.5)*.5/n:0);Z[i*2]=ax+dx*v+nx*j;Z[i*2+1]=ay+dy*v+ny*j}}
function trait(c,Z,n,m,w,p1){const N=Math.min(n,Math.floor(m)),f=m-N,ex=N<n?Z[N*2]+(Z[N*2+2]-Z[N*2])*f:Z[n*2],ey=N<n?Z[N*2+1]+(Z[N*2+3]-Z[N*2+1])*f:Z[n*2+1];for(let s=1;s>=-1;s-=2){for(let j=0;j<=N;j++){const i=s>0?j:N-j,q=Math.min(n-1,i),dx=Z[q*2+2]-Z[q*2],dy=Z[q*2+3]-Z[q*2+1],l=Math.hypot(dx,dy)||1,h=w*(1+(p1-1)*i/n)*s,x=Z[i*2]-dy/l*h,y=Z[i*2+1]+dx/l*h;s>0&&!j?c.moveTo(x,y):c.lineTo(x,y)}if(s>0)c.lineTo(ex,ey)}c.closePath();TIP[0]=ex;TIP[1]=ey}
const TIP=[0,0];
function eclair(c,a,b,o){const k=o.k==null?1:cl(o.k),al=(o.al==null?1:cl(o.al))*LB.access.foudre();if(k<=0||al<=0)return b;const w=o.w||4,L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(4,Math.min(16,Math.round(L/24))),sd=o.seed||1,T=o.T||ORS,br=o.br==null?3:o.br,g=c.globalAlpha,amp=Math.min(26,L*.075)*(o.amp||1),an0=Math.atan2(b[1]-a[1],b[0]-a[0]);let tx=b[0],ty=b[1];c.globalAlpha=g*al;zigzag(EZ,a[0],a[1],b[0],b[1],sd,amp,n);
  for(let p=0;p<3;p++){const W=w*[2.5,1,.45][p];c.fillStyle=T[p];c.beginPath();trait(c,EZ,n,k*n,W,.55);tx=TIP[0];ty=TIP[1];
    for(let r=0;r<br;r++){const i=1+Math.floor((n-2)*(r+.6)/br),u=i/n;if(k<u)continue;const an=an0+(r%2?1:-1)*(.5+.5*HZ(r,sd)),l=L*(.13+.13*HZ(r,sd+3))*cl((k-u)*3),x=EZ[i*2],y=EZ[i*2+1];if(l<6)continue;zigzag(EY,x,y,x+Math.cos(an)*l,y+Math.sin(an)*l,sd+r*7+20,amp*.5,5);trait(c,EY,5,5,W*.55,.1)}c.fill()}
  c.globalAlpha=g;TIP[0]=tx;TIP[1]=ty;return TIP}
/* gerbe : aiguilles effilées et petits losanges qui s'écartent et retombent (un seul remplissage) ; k 0 à 1, d portée */
function gerbe(c,x,y,k,n,d,col,seed){if(k<=0||k>=1)return;seed=seed==null?1:seed;const e=1-(1-k)*(1-k),f=1-k;c.fillStyle=col;c.beginPath();for(let i=0;i<n;i++){const a=(i*2.399+seed)%TAU,r=d*e*(.4+.6*HZ(i,seed)),ca=Math.cos(a),sa=Math.sin(a)*.8,px=x+ca*r,py=y+sa*r+k*k*30*(.6+HZ(i,3));
    if(i%4===3){const s=(1.6+2.6*HZ(i,5))*f+.3,q=a+k*9,u=Math.cos(q)*s,v=Math.sin(q)*s;c.moveTo(px+u,py+v);c.lineTo(px-v*.6,py+u*.6);c.lineTo(px-u,py-v);c.lineTo(px+v*.6,py-u*.6);c.closePath()}
    else{const l=(7+d*.13*(1+HZ(i,7)))*f+1,w=(1.1+1.2*HZ(i,9))*f+.25;c.moveTo(px+ca*l,py+sa*l);c.lineTo(px-sa*w,py+ca*w);c.lineTo(px-ca*l*.55,py-sa*l*.55);c.lineTo(px+sa*w,py-ca*w);c.closePath()}}c.fill()}
/* éclat d'impact : langues de lumière effilées, de longueurs inégales, un peu courbées dans le même sens (sortie du C1, FXN) */
const ETO=[1.14,.5,.84,.6,1,.44,.74];
function etoile(c,x,y,r,nb,rot,col,k){if(!(r>0))return;const kk=(k==null?.42:k)*.46;c.fillStyle=col;c.beginPath();
  for(let i=0;i<=nb;i++){const a=rot+i*TAU/nb,d=r*ETO[i%nb%7],b=a+.1*Math.sin(i%nb*2.3),px=x+Math.cos(b)*d,py=y+Math.sin(b)*d;if(!i){c.moveTo(px,py);continue}const m=a-Math.PI/nb;c.quadraticCurveTo(x+Math.cos(m)*r*kk,y+Math.sin(m)*r*kk,px,py)}c.closePath();c.fill()}
/* virgule : arc de pinceau effilé aux deux bouts, de a0 à a1 sur l'ellipse (rx, ry), ep épaisseur au plus fort ; z rayon d'arrivée (part du départ : une spirale si z n'est pas 1) */
function virgule(c,x,y,rx,ry,a0,a1,ep,col,z){if(ep<.3||rx<1)return;const N=Math.max(6,Math.min(16,Math.ceil(Math.abs(a1-a0)*7)));for(let q=0;q<2;q++)for(let i=0;i<=N;i++){const u=(q?N-i:i)/N,a=a0+(a1-a0)*u,e=ep*Math.pow(Math.sin(Math.PI*(.02+.96*u)),.8)*(q?-.42:.58);const s=z==null?1:1+(z-1)*u;pt(x+Math.cos(a)*(rx*s+e),y+Math.sin(a)*(ry*s+e*(.35+.65*Math.min(1,ry/rx))))}lisse(c,col)}
/* onde : un cercle en coups de pinceau qui se chevauchent, épais et fins, chacun avec son filet clair. e avancement (0 à 1) : elle s'amincit et se rompt en s'ouvrant ; T = [ton, clair] */
const ONDE=[[0,2.5,1],[2.1,1.7,.62],[3.6,2.2,.86],[5.5,1.25,.5]];
function onde(c,x,y,rx,ry,e,ep,T,ph){if(e<=0||e>=1||rx<2)return;const f=1-e,g=c.globalAlpha;c.globalAlpha=g*Math.min(1,f*2.2);
  for(let i=0;i<4;i++){const [a,l,k]=ONDE[i],s=a+(ph||0)+e*.5,L=l*(1-.45*e),w=ep*k*(.3+.7*f),d=(i%2?-1:1)*ep*.35;virgule(c,x,y,rx+d,ry+d*ry/rx,s,s+L,w,T[0]);virgule(c,x,y,rx+d-w*.06,ry+(d-w*.06)*ry/rx,s+L*.14,s+L*.8,w*.42,T[1])}c.globalAlpha=g}
/* lames : gerbe de lumière, pétales effilés et courbes, longs et courts ; r0 pied, r1 pointe, h largeur, T tons du dehors au cœur */
function lames(c,x,y,r0,r1,n,rot,h,T){if(r1-r0<2||h<.3)return;const J=T.length;for(let j=0;j<J;j++){const k=1-j/J*.62;c.fillStyle=T[j];c.beginPath();
    for(let i=0;i<n;i++){const a=rot+i*TAU/n+.22*Math.sin(i*4.1),q=[1,.52,.78,.42,.9,.6][i%6],l=r0+(r1-r0)*q*(1-j*.1),w=h*k*(.55+.45*q),C=Math.cos(a),S=Math.sin(a),m=r0+(l-r0)*.3,v=(i%2?1:-1)*(l-r0)*.05,ex=x+C*l-S*v,ey=y+S*l+C*v;
      c.moveTo(x+C*r0,y+S*r0);c.quadraticCurveTo(x+C*m-S*w*1.5,y+S*m+C*w*1.5,ex,ey);c.quadraticCurveTo(x+C*m+S*w*1.5,y+S*m-C*w*1.5,x+C*r0,y+S*r0)}c.fill()}}
/* foyer : cœur de lumière peint, bord en pétales courts qui respirent (à la place d'un disque ou d'un halo) */
function foyer(c,x,y,r,t,T){if(r<1)return;for(let j=0;j<T.length;j++){const R=r*(1-j*.27);for(let i=0;i<14;i++){const a=i*TAU/14+t*(j%2?-.6:.5),k=i%2?1.1+.09*Math.sin(t*9+i*2.3):.93;pt(x+Math.cos(a)*R*k,y+Math.sin(a)*R*k)}lisse(c,T[j])}}
/* coulée de lave : du bec a au point b. k0, k1 part visible (la tête tombe, puis la queue se tarit), w demi-largeur au bec. Corde de métal épais : flanc d'ombre, trois tons, veine claire, renflements qui descendent */
const LAVE=['#6e1a16','#b8371b','#ee6e24','#ffa844','#ffe39a'],LL=[1,.86,.66,.42,.17],LD=[.12,0,-.08,-.16,-.24];
function coulee(c,a,b,k0,k1,w,t){if(k1-k0<.03||w<.5)return;const N=13,dx=b[0]-a[0],dy=b[1]-a[1],sec=k0>0?1-k0*.55:1,tete=k1<1;
  for(let j=0;j<5;j++){const e1=k1-(tete?j*.012:0),e0=k0+(k0>0?j*.018:0);if(e1-e0<.02)continue;
    for(let q=0;q<2;q++)for(let i=0;i<=N;i++){const u=(q?N-i:i)/N,v=e0+(e1-e0)*u,x=a[0]+dx*Math.sqrt(v)+Math.sin(v*5.2-t*3.1)*w*.13*v,y=a[1]+dy*v,
        col=(.3+.7*Math.pow(Math.min(1,v*1.7),.8))*(1.02-.4*Math.sin(Math.PI*Math.min(1,v*1.12))+.18*Math.pow(v,5)),bos=1+.17*Math.sin(v*11-t*12)+.09*Math.sin(v*23-t*19+j),
        bt=(tete?Math.pow(Math.min(1,(1-u)*5+.05),.5)*(1+.35*Math.exp(-Math.pow((1-u)*7-1.1,2))):1)*(k0>0?Math.pow(Math.min(1,u*2.6+.06),.7):1),h=w*LL[j]*col*bos*bt*sec;
      pt(x+w*LD[j]+(q?1:-1)*h,y)}
    if(tete){const y=a[1]+dy*e1+w*.5*LL[j];pt(a[0]+dx*Math.sqrt(e1)+w*LD[j],y)}lisse(c,LAVE[j])}
  /* scories sombres emportées par la coulée, gouttes qui s'en détachent */
  c.fillStyle='rgba(142,36,24,.55)';for(let i=0;i<4;i++){const v=k0+((i*.27+t*1.5)%1)*(k1-k0),x=a[0]+dx*Math.sqrt(v)+w*[.3,-.42,.42,-.2][i],y=a[1]+dy*v;c.beginPath();c.ellipse(x,y,w*.06,w*.34,.08,0,TAU);c.fill()}
  if(!LB.lowMem)for(let i=0;i<5;i++){const v=(t*1.25+i*.2)%1;if(v<k0||v>k1)continue;goutte(c,a[0]+dx*Math.sqrt(v)+(i%2?1:-1)*w*(1.15+.8*v),a[1]+dy*v,w*.17*(1-v*.4),0,1)}}
/* goutte de lave : larme pleine, penchée de l, deux tons et un point clair */
function goutte(c,x,y,r,l,a,P){if(r<.5||a<=0)return;for(let j=0;j<3;j++){const k=[1,.66,.3][j];c.fillStyle=(P||LAVE)[1+j+(j>1?1:0)];c.beginPath();c.moveTo(x-l*r*2.6*k,y-r*2.8*k);c.bezierCurveTo(x+r*1.3*k,y-r*.7*k,x+r*1.2*k,y+r*k,x,y+r*k);c.bezierCurveTo(x-r*1.2*k,y+r*k,x-r*1.3*k,y-r*.7*k,x-l*r*2.6*k,y-r*2.8*k);c.fill()}}
/* manteau : une seule nappe de lave sur un corps. P : colonnes de gauche à droite [x,y du dessus, x,y du bas], G : coulées [colonne, demi-largeur, longueur] ; o colonne où tombe la lave, e étalement depuis o, d descente des coulées, g refroidissement (0 brûlante, 1 croûte encore fendue de braise), k échelle, bout(x,y,demi-largeur) appelé à la pointe de chaque coulée */
const TIEDE=['#2c0f1e','#5a1a1c','#94301c','#cf5a22','#f09a40'],CROUTE=['#160c1c','#2a1a2e','#3c2638','#513244','#7c4c58'],mxc=(a,b,u)=>{let s='rgb(';for(let i=1;i<6;i+=2){const p=parseInt(a.slice(i,i+2),16),q=parseInt(b.slice(i,i+2),16);s+=Math.round(p+(q-p)*u)+(i<5?',':')')}return s};
/* fentes de la croûte : lignes brisées, effilées aux bouts (x, y, épaisseur) */
const FENTES=[[[-9,-14,0],[-3,-6,1],[-7,2,1],[2,9,.8],[-1,22,0]],[[8,-10,0],[1,-2,1],[5,7,1],[-3,14,0]],[[-14,2,0],[-5,-3,.9],[3,3,1],[12,-4,0]],[[0,-12,0],[4,-1,1],[-3,6,1],[3,18,.7],[0,30,0]],[[10,-6,0],[2,0,1],[-8,-3,.8],[-13,6,0]]];
function manteau(c,P,G,o,e,d,g,t,k,bout){if(e<=.02)return;const n=P.length-1,f0=o*(1-e),f1=o+(n-o)*e,
    col=f=>{const i=Math.min(n-1,f|0),u=f-i,a=P[i],b=P[i+1],m=Math.min(1,(f-f0)/.9,(f1-f)/.9);return[0,1,2,3].map(q=>a[q]+(b[q]-a[q])*u).concat(Math.sqrt(Math.max(0,m)))};
  for(let j=0;j<5;j++){const L=[1.1,1,.8,.5,.26][j],h=[-2.4,0,2.2,3.6,4.6][j]*k,x=[.8,0,-.8,-1.8,-2.6][j]*k,bas=f=>{const q=col(f);return[q[0]+(q[2]-q[0])*L+x,q[1]+h*(j?1:.4)+Math.max(1,((q[3]-q[1])*L-h)*q[4])]};
    for(let i=0;i<=n*2;i++){const q=col(f0+(f1-f0)*i/(n*2));pt(q[0]+x,q[1]+h+(1-q[4])*4*k)}
    let der=f1;const B=(f,dx,dy)=>{const p=bas(f);pt(p[0]+dx,p[1]+dy)};
    for(let i=G.length-1;i>=0;i--){const [f,w,l]=G[i];if(f<f0+.25||f>f1-.25)continue;const ll=l*k*d*[1.04,1,.86,.6,.3][j],b=w*k*[1.16,1,.72,.42,.2][j],tr=Math.sin(t*2.1+i*1.7)*.5*(1-g);
      if(j===1&&bout){const p=bas(f);bout(p[0]+tr,p[1]+ll+b*.8,b)}if(der-f>.7)B((der+f)/2,0,-1.5*k);if(j<4){B(f,b*1.5,0);B(f,b*.8,ll*.4);B(f,b*.86+tr,ll*.76);B(f,b*.7+tr,ll);B(f,tr,ll+b*.8);B(f,-b*.7+tr,ll);B(f,-b*.86+tr,ll*.76);B(f,-b*.8,ll*.4);B(f,-b*1.5,0)}else B(f,0,b);der=f}
    if(der-f0>.7)B((der+f0)/2,0,0);
    lisse(c,g<=.01?LAVE[j]:g>=.99?CROUTE[j]:g<.5?mxc(LAVE[j],TIEDE[j],g*2):mxc(TIEDE[j],CROUTE[j],g*2-1))}
  if(g>.35){const a=(g-.35)/.65*(.65+.35*Math.sin(t*5)),A=c.globalAlpha;c.globalAlpha=A*a;for(let q=0;q<2;q++){c.fillStyle=q?'#ffc070':'#d4501f';c.beginPath();for(let i=0;i<G.length;i+=1){const f=G[i][0]+.12;if(f>f1-.4||f<f0+.4)continue;const F=FENTES[i%5],m=col(f),X=m[0]+(m[2]-m[0])*.6,Y=m[1]+(m[3]-m[1])*.62,z=.62*k,E=(q?.45:1.15)*k;F.forEach(([X1,Y1,l],r)=>r?c.lineTo(X+X1*z-E*l,Y+Y1*z):c.moveTo(X+X1*z,Y+Y1*z));for(let r=F.length-2;r>0;r--)c.lineTo(X+F[r][0]*z+E*F[r][2],Y+F[r][1]*z+.4*k);c.closePath()}c.fill()}c.globalAlpha=A}}
/* éclaboussure : langues épaisses à bout rond qui montent, se penchent et retombent, gouttes qui s'en arrachent. u de 0 à 1, w demi-largeur au pied, h hauteur, P cinq tons du dehors au cœur (la lave par défaut) */
function eclabousse(c,x,y,u,w,h,sd,P){if(u<=0||u>=1)return;const G=c.globalAlpha;c.globalAlpha=G*Math.min(1,(1-u)*3.2);const m=Math.sin(Math.PI*Math.pow(u,.72)),M=7,o=.75+.45*u;
  for(let j=0;j<4;j++){const k=[1,.84,.6,.32][j];pt(x-w*o*k*1.12,y+7);pt(x-w*o*k*1.08,y-h*m*.05);
    for(let i=0;i<M;i++){const v=i/(M-1)*2-1,r=((i*4+sd*3)%7)/7,hh=h*m*(.3+.8*r)*(1-.4*v*v)*(j?k*.92:1),b=w*.135*(1.15-.4*u)*(.45+.55*k),X=x+v*w*o*.92,l=v*w*.42*u*(.6+r);
      pt(X-b*1.1,y-hh*.12);pt(X-b*.62+l*.3,y-hh*.5);pt(X-b*.42+l*.8,y-hh*.88);pt(X+l*1.25,y-hh*1.14);pt(X+b*.5+l*.95,y-hh*.84);pt(X+b*.6+l*.35,y-hh*.46)}
    pt(x+w*o*k*1.08,y-h*m*.05);pt(x+w*o*k*1.12,y+7);lisse(c,(P||LAVE)[j+(j>2?1:0)])}
  for(let i=0;i<9;i++){const v=((i*5)%9)/4-1,q=((i*4+sd)%9)/9,vv=u-.12;if(vv<=0)break;const X=x+v*w*(.7+1.5*vv),Y=y-h*(1+.7*q)*4*vv*(1-vv)*.95;if(Y<y)goutte(c,X,Y,(2.4+3.2*q)*(1-.4*u),-v*(.5-vv),1,P)}c.globalAlpha=G}
/* point + halo (le signe du hub) : glow(c,x,y,r,rgb,a) est la lueur de l'appelant */
function point(c,glow,x,y,r,halo,rgb,a){glow(c,x,y,halo,rgb,.55*a);c.globalAlpha=a;c.fillStyle='rgb('+rgb+')';c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.globalAlpha=1}
/* étincelle : comète de A à B par un arc de contrôle (Cx, Cy), e avancement lissé (0 à 1), K = {tail, r, halo}, U échelle, fade opacité */
function etincelle(c,glow,A,B,Cx,Cy,e,K,U,rgb,fade){for(let i=K.tail;i>=0;i--){const v=e-i*.012;if(v<0)continue;const q=1-v,px=q*q*A.x+2*q*v*Cx+v*v*B.x,py=q*q*A.y+2*q*v*Cy+v*v*B.y;
  if(i)point(c,glow,px,py,K.r*U*(1-i/K.tail)*.8,0,rgb,.5*(1-i/K.tail)*fade);else point(c,glow,px,py,K.r*U,K.halo*U,rgb,fade)}}
/* ---- changements d'écran glissés (lot 3 VFX) : un panneau monte de rise px en fondu (in s) et se retire plus vite (out s) ; le noir entre deux pages glisse.
   Réglages ici, jamais en dur chez l'appelant. Mouvement réduit : coupe sèche comme avant. Planche validée : docs/planches/ecrans-vfx.html */
const SCR={in:.26,out:.18,rise:10,black:{in:.3,out:.55},ease:{out:'cubic-bezier(.2,.8,.3,1)',in:'cubic-bezier(.5,0,1,1)'}};
const still=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const HID=Object.getOwnPropertyDescriptor(HTMLElement.prototype,'hidden');
/* glide(el, {noIn}) : el.hidden = bool glisse (le getter dit « masqué » dès que la sortie commence). Sans API d'animation : coupe sèche. */
function glide(el,o){if(!el||!el.animate||el.__glide)return el;el.__glide=1;o=o||{};let an=null,pend=false;
  Object.defineProperty(el,'hidden',{configurable:true,get(){return pend||HID.get.call(el)},set(v){v=!!v;
    if(still()){if(an){an.cancel();an=null}pend=false;HID.set.call(el,v);return}
    if(an){an.cancel();an=null}
    if(!v){pend=false;const was=HID.get.call(el);HID.set.call(el,false);if(!o.noIn&&was)an=el.animate([{opacity:0,translate:'0 '+SCR.rise+'px'},{opacity:1,translate:'0 0'}],{duration:SCR.in*1000,easing:SCR.ease.out});return}
    if(HID.get.call(el))return;pend=true;
    const a=an=el.animate([{opacity:1,translate:'0 0'},{opacity:0,translate:'0 '+SCR.rise/2+'px'}],{duration:SCR.out*1000,easing:SCR.ease.in,fill:'forwards'});
    a.onfinish=()=>{if(an!==a)return;a.cancel();an=null;pend=false;HID.set.call(el,true)}}});return el}
/* voile de page : noir qui glisse. arrive() : la page se lève du noir (appelé à la levée du voile premier rendu) ; leave(fn) : noir puis fn (changement de page). */
let vl=null;const veil=()=>{if(!vl){vl=document.createElement('div');vl.style.cssText='position:fixed;inset:0;background:#05060b;opacity:0;pointer-events:none;z-index:9999';document.body.appendChild(vl)}return vl};
function arrive(){if(still()||!document.body||!document.body.animate)return;const v=veil();v.style.opacity=1;const a=v.animate([{opacity:1},{opacity:0}],{duration:SCR.black.out*1000,easing:SCR.ease.out,fill:'forwards'});a.onfinish=()=>{v.style.opacity=0;a.cancel()}}
function leave(fn){if(still()||!document.body||!document.body.animate){fn();return}const v=veil(),a=v.animate([{opacity:0},{opacity:1}],{duration:SCR.black.in*1000,easing:SCR.ease.in,fill:'forwards'});a.onfinish=()=>{v.style.opacity=1;fn()}}
/* voile de nuit : à l'impact la nuit se referme derrière les personnages, à la place d'un éclair blanc plein écran (C1, lot 5 ; C2, lot 8). À appeler après le décor, avant les personnages.
   a force de l'éclair (0 à 1), N = {k, max, rgb} dans la table de l'appelant. En repère écran : couvre le cadre quels que soient la caméra et le tremblement. */
function nuit(c,a,N){if(!(a>0))return;c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle='rgba('+N.rgb+','+Math.min(N.max,a*N.k)*LB.access.voile()+')';c.fillRect(0,0,c.canvas.width,c.canvas.height);c.restore()}
/* temps forts (commun, décision du 19 déc. 2026, planche docs/planches/c1-dynamique.html) : la caméra se resserre d'un coup sec quand le boss est touché (coup),
   lentement pendant un cri de rage (rage), et une gerbe de braises mates jaillit du boss au contre. Dessin seul, heure réelle (ils vivent pendant l'arrêt sur image).
   TEMPS : z = resserrement (part de l'échelle), att / tenue / dec en secondes, k = force d'ensemble (0 coupe tout) ; gerbe : nombre, vie (s), vitesse (px/s), poids, rayon (px), vent.
   Un chapitre crée son objet une fois (LB.fx.temps()), appelle cam(c, fx, fy, fixe) après la secousse de son rendu (fx, fy : point visé, entre les deux combattants)
   et braises(c) avant de refermer la scène ; fixe = mouvement réduit (ni caméra ni gerbe). */
const TEMPS={k:1,coup:{z:.055,att:.05,dec:.5},rage:{z:.045,att:.45,tenue:.9,dec:.8},gerbe:{n:36,vie:[.55,1.2],v:[150,420],g:310,r:[1.8,4.2],vent:-90,teinte:[255,[140,212],60]}};   /* teinte [R,V,B] : un nombre, ou [min,max] qui varie d'une braise à l'autre ; défaut C1 (braise), C2 et C3 passent la leur à temps(teinte) */
function temps(teinte){const TN=teinte||TEMPS.gerbe.teinte,tv=(v,u)=>typeof v==='number'?v:Math.round(v[0]+(v[1]-v[0])*u);const P=[],now=()=>performance.now()/1000,sm=x=>{x=cl(x);return x*x*(3-2*x)};let tc=-9,tr=-9,kz=1;
  return LB.fx_tf={   /* LB.fx_tf : les temps forts du chapitre ouvert (un seul par page), pour LB.parfait */
    reset(){tc=tr=-9;kz=1;P.length=0},
    tape(k){if(!(TEMPS.k>0))return;tc=now();kz=k},   /* le même resserrement sans gerbe, k = part de la force du coup (parfait, second coup d'un critique : LB.parfait) */
    coup(x,y,fixe){if(!(TEMPS.k>0))return;tc=now();kz=1;if(fixe)return;const g=TEMPS.gerbe;
      for(let i=0;i<g.n;i++){const an=-Math.PI*(.12+.76*Math.random()),v=g.v[0]+(g.v[1]-g.v[0])*Math.random();
        P.push({x:x+(Math.random()-.5)*50,y:y+(Math.random()-.5)*60,vx:Math.cos(an)*v+g.vent,vy:Math.sin(an)*v,t0:tc,vie:g.vie[0]+(g.vie[1]-g.vie[0])*Math.random(),s:g.r[0]+(g.r[1]-g.r[0])*Math.random(),u:(i%5)/4})}},
    rage(){tr=now()},
    cam(c,fx,fy,fixe){if(fixe||!(TEMPS.k>0))return;const C=TEMPS.coup,R=TEMPS.rage,n=now(),e=n-tc,q=n-tr;
      const z=1+TEMPS.k*(C.z*kz*(e<0?0:e<C.att?e/C.att:Math.exp(-(e-C.att)/C.dec*3.2))+R.z*(q<0?0:sm(q/R.att)*(1-sm((q-R.att-R.tenue)/R.dec))));
      if(z<1.0005)return;c.translate(fx,fy);c.scale(z,z);c.translate(-fx,-fy)},
    braises(c){if(!P.length)return;const n=now(),g=TEMPS.gerbe;
      for(let i=P.length-1;i>=0;i--){const p=P[i],e=n-p.t0;if(e>p.vie){P.splice(i,1);continue}
        const u=e/p.vie;c.fillStyle='rgba('+tv(TN[0],p.u)+','+tv(TN[1],p.u)+','+tv(TN[2],p.u)+','+(1-u*u)+')';c.beginPath();c.arc(p.x+p.vx*e*(1-.35*u),p.y+p.vy*e+.5*g.g*e*e,p.s*(1-.5*u),0,TAU);c.fill()}}}}
/* poudre de neige soulevée : une vague lobée, pleine, deux tons, qui s'ouvre puis se couche (d secondes depuis le départ, l demi-largeur, h hauteur) */
function poudre(c,x,y,d,l,h,seed,dur){dur=dur||.9;const u=d/dur;if(u<=0||u>=1)return;const e=1-(1-u)*(1-u),f=1-u,g=c.globalAlpha,n=6;
  for(let j=0;j<2;j++){const L=l*e*(j?.8:1.05);for(let i=0;i<=n;i++){const s=i/n*2-1,q=.55+.45*Math.abs(Math.sin(i*2.7+seed)),H=h*Math.sin(Math.PI*Math.min(1,u*1.35))*(1-s*s*.85)*q*(j?.62:1);
      pt(x+s*L*(1+.08*(i%2)),y-H+(j?1:0));if(i<n)pt(x+(s+1/n)*L,y-H*.45+(j?1:0))}
    pt(x+L*.6,y+4*f);pt(x-L*.6,y+4*f);c.globalAlpha=g*Math.min(1,f*2.2)*(j?.95:.8);lisse(c,j?'#f8fcf1':'#9ccadb')}
  c.globalAlpha=g*Math.min(1,f*2);gerbe(c,x,y-6,Math.min(.99,u*1.15),12,l*1.1,'#f7fffa',seed);c.globalAlpha=g}
/* élan d'un saut chargé dans la neige (Kevin, 22 déc. 2026 : pas de vortex pour un saut, rien n'est renvoyé). Autour des pieds (x, y) : la neige se soulève en tournant pendant la charge
   (de t0 à tp), reste suspendue, immobile, une fois le saut prêt, puis une bouffée part sous le bond et les flocons retombent (dès tr ; 1e9 tant que l'on tient).
   devant : faux = ce qui passe derrière le personnage, vrai = devant. o.bond faux : relâché sans saut, la neige retombe seulement. */
const NEIGE_T={n:46,etale:.5,monte:.5,tour:2.6,rx:[30,66],h:[14,66],r:[1.1,3.1],tombe:.6,vague:[[60,46,'#7fb4cf',.9],[55,37,'#bfe0ea',.95],[48,24,'#f8fcf1',1]],bouffee:[96,46]};   /* vague : [demi-largeur, hauteur, ton, opacité] */
function neigeSaut(c,x,y,t,o,devant){const N=NEIGE_T,{t0,tp,tr,seed}=o,D=tp-t0,q=t-tr;if(t<=t0||q>=1)return;const g=c.globalAlpha,p=cl((Math.min(t,tr)-t0)/D),tourne=N.tour*(1-(1-p)*(1-p)),f=q>0?1-cl(q/N.tombe):1,ez=v=>1-(1-v)*(1-v),sg=devant?1:-1;
  /* la neige qui se dresse autour des pieds : langues couchées dans le sens du tourbillon, plus hautes derrière, trois tons, rien sur les côtés */
  if(f>0)for(const [L0,H,col,al] of N.vague){const L=L0*(.45+.55*ez(p))*(1+.4*(1-f)),M=devant?6:7,b=L/M*1.25,Y=v=>y+sg*Math.sqrt(1-v*v)*L*.17;pt(x-L,y+1);
    for(let i=0;i<M;i++){const v=((i+.5)/M*2-1)*.92,hh=H*ez(p)*f*(devant?.62:1)*(1-.55*v*v)*(.55+.45*Math.abs(Math.sin(i*2.1+seed+tourne*1.2))),X=x+v*L,B=Y(v),l=sg*-(6+hh*.45)+v*5;
      pt(X-b*.6,B-hh*.12);pt(X-b*.34+l*.3,B-hh*.55);pt(X+l*.85,B-hh*.96);pt(X+l*1.15,B-hh);pt(X+b*.2+l*.5,B-hh*.6);pt(X+b*.45,B-hh*.16)}
    pt(x+L,y+1);for(let i=4;i>=0;i--){const v=(i/4*2-1)*.86;pt(x+v*L,Y(v)+4)}c.globalAlpha=g*f*al*Math.min(1,p*4);lisse(c,col)}
  for(let i=0;i<N.n;i++){const b=N.etale*i/N.n,u=cl((p-b)/N.monte);if(u<=0)continue;const a=i*2.399+seed+tourne,s=Math.sin(a);if((s>0)!==!!devant)continue;
    const R=lp2(N.rx,HZ(i,seed+1)),e=ez(u),h=lp2(N.h,HZ(i,seed+2))*e,k=q>0?q:0,X=x+Math.cos(a)*R*(.6+.4*e)*(1+1.1*k),Y=Math.min(y+s*R*.24+4,y+s*R*.24-h-90*k*(o.bond===false?0:1)+420*k*k),r=lp2(N.r,HZ(i,seed+3))*(.5+.5*e)*(.4+.6*f);
    c.globalAlpha=g*Math.min(1,u*3)*f;c.fillStyle='#9ccadb';c.beginPath();c.ellipse(X+r*.2,Y+r*.25,r*1.05,r*.9,i,0,TAU);c.fill();c.fillStyle='#f8fcf1';c.beginPath();c.ellipse(X-r*.12,Y-r*.18,r*.82,r*.7,i,0,TAU);c.fill()}
  c.globalAlpha=g;if(devant&&q>0&&o.bond!==false)poudre(c,x,y+4,q,N.bouffee[0],N.bouffee[1],seed,.75)}
const lp2=(a,u)=>a[0]+(a[1]-a[0])*u;
/* une fente dans une matière, pour tous les chapitres (docs/planches/c4-visibles.html) : le vide, la paroi du fond qu'on aperçoit, l'arête proche qui prend la lumière. Jamais un trait posé. */
const lpF=(a,b,k)=>a+(b-a)*k;
/* P : ses points à l'écran ; l(i, u) : demi-largeur au point i ; T : [vide, paroi, arête] ; e : écrasement du sol vu de biais */
function fente(c,P,l,T,sd,e){const n=P.length-1;if(n<1)return;const U=[],B=[],m=[];for(let i=0;i<=n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,h=l(i,i/n)*(.55+.9*HZ(P[i][2]==null?i:P[i][2],sd)),nx=-dy/d*h,ny=dx/d*h*e,s=ny>0?1:-1;U.push([P[i][0]-nx*s,P[i][1]-Math.abs(ny)-h*.18]);B.push([P[i][0]+nx*s,P[i][1]+Math.abs(ny)+h*.18]);m.push(h)}
  const f=(A,col)=>{c.fillStyle=col;c.beginPath();A.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};
  f(U.concat(B.slice().reverse()),T[0]);f(U.concat(U.map((p,i)=>[lpF(p[0],B[i][0],.42),lpF(p[1],B[i][1],.42)]).reverse()),T[1]);
  c.fillStyle=T[2];c.beginPath();B.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));for(let i=n;i>=0;i--)c.lineTo(B[i][0]-.3,B[i][1]+Math.min(1.5,.35+m[i]*.32));c.closePath();c.fill()}
/* coupe une ligne brisée en pas courts et inégaux : les bords d'une cassure ne sont jamais droits */
function casse(P,pas,j,sd){const L=[];for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(d/pas));for(let k=0;k<n;k++){const u=k/n,q=k?(HZ(i*31+k,sd)-.5)*j:0;L.push([lpF(a[0],b[0],u)-(b[1]-a[1])/(d||1)*q,lpF(a[1],b[1],u)+(b[0]-a[0])/(d||1)*q,i*31+k])}}L.push(P[P.length-1].concat(999));return L}
return {fente,casse,onde,poudre,neigeSaut,brisure,orage,eclair,gerbe,etoile,virgule,lames,foyer,coulee,goutte,manteau,eclabousse,LAVE,jet,langue,ruban,RUBAN,trainee,filet,flamme,fumee,braises,point,etincelle,nuit,rnd,cl,glide,arrive,leave,temps,TEMPS};
})();
