/* ---------- Vharos plus jeune, qui surveille le novice (docs/planches/entrainement-vharos.html ; docs/decisions/2026-12-24-vharos-cour.md) ----------
   Le même homme que le Doyen du Chapitre VI (nez, sourcils, étole, trousseau), droit, cheveux noirs, tempe qui grisonne. Il ne parle pas, rien ne le nomme.
   Étoffes et mains reprises du dessin du C6 (docs/planches/src-c6-persos, kit6.js et etoffes.js) : le jour où ce chapitre est codé, les mettre dans shared/ et les prendre là.
   VJ : le dessin, calques cuits à l'entrée de la cour, vidés à la sortie. VEILLE : sa place, ses manies, ce qu'il pense des gestes. */
const VJ=(()=>{const {TAU,cl,ez,lp,rn,lg,poly,ramp,css,B}=LB.vol;let Q={};
const lisse=(c,P,ferme)=>{const n=P.length;c.beginPath();if(ferme){c.moveTo((P[n-1][0]+P[0][0])/2,(P[n-1][1]+P[0][1])/2);for(let i=0;i<n;i++){const q=P[(i+1)%n];c.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+q[0])/2,(P[i][1]+q[1])/2)}c.closePath()}
  else{c.moveTo(P[0][0],P[0][1]);for(let i=1;i<n-1;i++)c.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);c.lineTo(P[n-1][0],P[n-1][1])}};
const ligne=(c,P,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';lisse(c,P);c.stroke()};
const brise=(c,P,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()};
const R={
  etole:['#130b20','#2b1a45','#4b3170','#7253a0','#9f83c8','#cdbbe6','#f1eafa'],
  ombre:['#07050d','#150e24','#2b1c47','#4c3278','#7552ae','#b096e2','#f3eaff'],
  fer:['#09080d','#191820','#302f3a','#53525f','#878794','#c4c5ce','#f1f1f5'],
  laiton:['#1a1318','#3c2e33','#66514c','#937a68','#bfa78c','#e8d9bb'],
  lin:['#2b2530','#544b57','#857a82','#b4a9ab','#dbd2cf','#f3ede8'],
  bure:['#110a19','#241730','#3f2b49','#614762','#8f6d7f','#c9a5a0','#ffdfc6'],
  peau:['#2c1a26','#5c3b44','#986762','#c8937f','#e9c1a4','#fde9d2'],
  poil:['#0f0a12','#21171f','#3b2c37','#5d4854','#8d7680','#cbb7bb'],
  gris:['#3a323e','#6d6370','#a096a0','#cdc4c8','#ede7e6','#ffffff']};
const T=(r,v,a)=>css(ramp(R[r],v),a==null?1:a),P=d=>typeof d==='string'?new Path2D(d):d;
const boite=d=>{const n=(d.match(/-?\d*\.?\d+/g)||[]).map(Number);let a=1e9,b=1e9,e=-1e9,f=-1e9;for(let i=0;i+1<n.length;i+=2){a=Math.min(a,n[i]);e=Math.max(e,n[i]);b=Math.min(b,n[i+1]);f=Math.max(f,n[i+1])}return[a,b,e-a,f-b]};
/* pièce peinte ; d : tracé absolu M L Q C Z */
function piece(c,d,v,o){o=o||{};const p=P(d),bb=o.bb||boite(d),r=o.r||'acier',n=o.n||4,s=o.w||Math.min(bb[2],bb[3])*.085,f=o.far?.55:1,sx=o.sx||-1,sd=(Math.abs(bb[0]*7+bb[1]*3)+301)|0;
  c.fillStyle=T(r,v-.3*f);c.fill(p);c.save();c.clip(p);for(let k=1;k<=n;k++){c.save();c.translate(sx*k*s,-k*s*.55);c.fillStyle=T(r,v-.3*f+k/n*.42*f);c.fill(p);c.restore()}
  const q=o.t==null?1:o.t;if(q){B(c,null,bb,Math.round(q*bb[2]*bb[3]/190)+3,T(r,1,.09),sd,o.an==null?-1.2:o.an,15,2.2);B(c,null,bb,Math.round(q*bb[2]*bb[3]/220)+3,T(r,0,.2),sd+9,o.an==null?-1.05:o.an,13,2.6)}
  const g=[bb[0]-60,bb[1]-60,bb[2]+120,bb[3]+120],band=(dx,dy,col)=>{const z=new Path2D();z.rect(...g);z.addPath(p,new DOMMatrix().translate(dx,dy));c.fillStyle=col;c.fill(z,'evenodd')},e=o.e||1.6;
  band(sx*e,-e*.65,T(r,v-.34*f,.8));band(-sx*e,e*.65,T(r,Math.min(1,v+.34*f),o.ar==null?.9:o.ar));if(o.sur)o.sur();c.restore();return p}
const pose=(c,L,x,y)=>c.drawImage(L,L._b[0]+(x||0),L._b[1]+(y||0),L._b[2],L._b[3]);
const bz=(r,k)=>{const q=1-k,a=q*q*q,b=3*q*q*k,d=3*q*k*k,e=k*k*k;return[a*r[0][0]+b*r[1][0]+d*r[2][0]+e*r[3][0],a*r[0][1]+b*r[1][1]+d*r[2][1]+e*r[3][1]]};
const mel=(a,b,u)=>a.map((p,i)=>[lp(p[0],b[i][0],u),lp(p[1],b[i][1],u)]),rang=(L,u)=>{const n=L.length-1,i=Math.min(n-1,u*n|0);return mel(L[i],L[i+1],u*n-i)};
/* étoffe à plis : L famille de courbes du bord gauche au bord droit, n plis */
function etoffe(c,L,n,o){const r=rn(o.seed),W=o.r||'bure',U=[0];for(let i=0;i<n;i++)U.push(U[i]+.6+r());for(let i=0;i<=n;i++)U[i]/=U[n];const N=16;
  const bd=(a,b,pt,col)=>{c.beginPath();for(let i=0;i<=N;i++){const q=bz(a,i/N);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}if(pt){const A=bz(a,1),Z=bz(b,1),m=[lp(A[0],Z[0],.5),lp(A[1],Z[1],.5)];c.quadraticCurveTo(lp(A[0],m[0],.8)+pt[0]*.2,m[1]+pt[1]*.55,m[0]+pt[0],m[1]+pt[1]);c.quadraticCurveTo(lp(Z[0],m[0],.6)+pt[0]*.3,m[1]+pt[1]*.35,Z[0],Z[1])}for(let i=N;i>=0;i--){const q=bz(b,i/N);c.lineTo(q[0],q[1])}c.closePath();c.fillStyle=col;c.fill()};
  for(let i=0;i<n;i++){const a=rang(L,U[i]),b=rang(L,U[i+1]),m=(U[i]+U[i+1])/2,v=o.v(m)+(r()-.5)*.07,A=bz(a,0),Z=bz(a,1),F=o.f==null?.7:o.f,bas=o.bas||0,g=(d0,d1)=>lg(c,A[0],A[1],Z[0],Z[1],[[0,T(W,v+d0)],[.6,T(W,v+d1)],[1,T(W,v+d1+bas)]]),pt=o.pt?[(r()-.5)*5+(o.px||0),o.pt*(.4+r()*.9)]:null;
    bd(a,b,pt,g(-.16,-.2));bd(mel(a,b,.02),mel(a,b,.7),pt&&[pt[0]*.6,pt[1]*.6],g(-.03,-.03));bd(mel(a,b,.04),mel(a,b,.3),pt&&[pt[0]*.4,pt[1]*.3],g(.06+.08*F,.05+.1*F));
    if(F>.2){const e=mel(a,b,.04),k0=.03+r()*.2,k1=.5+r()*.45,w=o.ar||1.5;c.beginPath();for(let j=0;j<=N;j++){const q=bz(e,lp(k0,k1,j/N));j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}for(let j=N;j>=0;j--){const q=bz(e,lp(k0,k1,j/N));c.lineTo(q[0]+w*Math.sin(Math.PI*j/N),q[1])}c.fillStyle=T(W,Math.min(1,v+.22+.2*F),.9);c.fill()}}}
const galon=(c,L,w,v,r)=>{r=r||'laiton';v=v||.5;ligne(c,L,T(r,.05),w+1.6);ligne(c,L,T(r,v),w);ligne(c,L.map(q=>[q[0]-.4,q[1]-w*.26]),T(r,v+.34),w*.34)};
/* ---------- mains ---------- poignet à l'origine, x vers les doigts ; on voit le dos. s=1 : pouce côté +y, s=-1 : côté -y.
   Doigts en trois phalanges, dessinés de la griffe vers la jointure ; m : matière, g : matière des griffes, L : longueur des doigts, G : griffes, ep : épaisseur */
const seg=(c,x,y,a,l,w0,w1,m,v)=>{c.save();c.translate(x,y);c.rotate(a);const up=Math.cos(a+.6)>=0?-1:1,g=(k,dy)=>{c.beginPath();c.moveTo(-w0*.55,-w0*k+dy);c.quadraticCurveTo(l*.3,-w0*k*.86+dy,l*.86,-w1*k*1.06+dy);c.quadraticCurveTo(l+w1*.8,0+dy,l*.86,w1*k*1.06+dy);c.quadraticCurveTo(l*.3,w0*k*.86+dy,-w0*.55,w0*k+dy);c.quadraticCurveTo(-w0*1.1,dy,-w0*.55,-w0*k+dy);c.fill()};
  c.fillStyle=T(m,v-.34);g(1,0);c.fillStyle=T(m,v-.04);g(.72,up*w0*.22);c.fillStyle=T(m,v+.2);c.beginPath();c.ellipse(l*.42,up*w0*.5,l*.42,w0*.22,0,0,TAU);c.fill();c.restore()};
function main(c,x,y,a,s,o){const m=o.m||'peau',v=o.v==null?.6:o.v,L=o.L||1,ep=o.ep||1,f=o.f==null?.5:o.f,e=o.e==null?.5:o.e,t=o.t||0,k=o.k||1;c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);
  const doigt=(px,py,b,l,w,pl,dv)=>{const S=[[px,py,b]];for(let i=0;i<3;i++){const q=S[i],A=q[2]+pl[i];S[i]=[q[0],q[1],A];S.push([q[0]+Math.cos(A)*l[i],q[1]+Math.sin(A)*l[i],A])}for(let i=2;i>=0;i--)seg(c,S[i][0],S[i][1],S[i][2],l[i],w*(1-i*.13),w*(.86-i*.12),m,v+dv-.03*i)};
  /* pouce sous la paume */doigt(4,s*6*ep,s*(.75+.35*e),[8*L,7*L,5*L],3*ep,[0,-s*.25*f,-s*.35*f],-.08);
  const D=[[16,-6.4*s,.86,2.5],[18.4,-2.3*s,1,2.8],[18.6,2.2*s,1.04,2.9],[16.6,6.4*s,.94,2.8]];
  for(let i=0;i<4;i++){const [X,Y,l,w]=D[i],q=f+.07*Math.sin(t*1.2-i*.7)*(o.vie==null?1:o.vie),r=(i-1.5)*s*(.06+.17*e);doigt(X,Y,r,[9.4*l*L,7.4*l*L,5.6*l*L],w*ep,[s*.2*q,s*.8*q,s*.75*q],-.05+.03*i)}
  /* dos : un os par doigt */const p='M-7 -5.6Q4 -9.4 16 -9Q21 -6 21.4 0Q21 7 16.6 9Q4 9.4 -7 5.6Q-9 0 -7 -5.6Z';c.save();c.scale(1,ep);piece(c,p,v,{r:m,w:1.5,n:4,t:.3,e:1});for(let i=0;i<4;i++){const y=D[i][1]*.96;c.strokeStyle=T(m,v-.34,.6);c.lineWidth=1.1;c.beginPath();c.moveTo(1,(y+1.9)*.55);c.lineTo(13.5,y+1.9);c.stroke();c.fillStyle=T(m,v+.26,.8);c.beginPath();c.ellipse(16.6,y-.5,2.1,1.7,0,0,TAU);c.fill()}c.restore();c.restore()}
/* coude d'un bras à deux os : pli +1 ou -1 */
const coude=(S,H,a,b,pli)=>{const dx=H[0]-S[0],dy=H[1]-S[1],d=Math.max(.01,Math.min(a+b-.5,Math.hypot(dx,dy))),q=Math.acos(cl((a*a+d*d-b*b)/(2*a*d)*.5+.5)*2-1),g=Math.atan2(dy,dx)+pli*q;return[S[0]+Math.cos(g)*a,S[1]+Math.sin(g)*a]};
const osP=(A,Z,wa,wm,wz)=>{const l=Math.hypot(Z[0]-A[0],Z[1]-A[1])||1,u=[(Z[0]-A[0])/l,(Z[1]-A[1])/l],n=[-u[1],u[0]],at=(k,w)=>[A[0]+u[0]*l*k+n[0]*w,A[1]+u[1]*l*k+n[1]*w],f=q=>q[0].toFixed(1)+' '+q[1].toFixed(1);return{at,d:`M${f(at(0,wa))}Q${f(at(.4,wm*1.12))} ${f(at(1,wz))}L${f(at(1,-wz))}Q${f(at(.4,-wm*1.12))} ${f(at(0,-wa))}Z`}};
const un=(A,Z)=>{const l=Math.hypot(Z[0]-A[0],Z[1]-A[1])||1;return[(Z[0]-A[0])/l,(Z[1]-A[1])/l]},ad=(A,n,k,g)=>[A[0]+n[0]*k,A[1]+n[1]*k+(g||0)],trace=(c,P)=>{c.beginPath();P.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q))};
/* manche large : une seule pièce de laine de l'épaule au poignet, les plis tournent au coude, l'ouverture tombe */
function manche(c,S,E,H,v,t,o){o=o||{};const far=o.far,u1=un(S,E),u2=un(E,H),n1=[-u1[1],u1[0]],n2=[-u2[1],u2[0]];
  /* côté qui pend : le bas de l'avant-bras, ou l'extérieur du coude quand il est vertical */const ex=[E[0]-(S[0]+H[0])/2,E[1]-(S[1]+H[1])/2],s=(Math.abs(n2[1])>.3?n2[1]:n2[0]*ex[0]+n2[1]*ex[1])>0?1:-1,m0=[n1[0]+n2[0],n1[1]+n2[1]],ml=Math.hypot(...m0),m=ml>.3?[m0[0]/ml,m0[1]/ml]:n2;
  const M=H,k=Math.sin(t*1.400)*1.200,W=o.w||1,haut=ad(ad(M,u2,-3),n2,-7.500*s),bas=[M[0]-u2[0]*5+n2[0]*s*11*W+k,M[1]-u2[1]*5+n2[1]*s*11*W+14*W];
  const f=(A,B,Z)=>{const C=[(B[0]-.125*(A[0]+Z[0]))/.75,(B[1]-.125*(A[1]+Z[1]))/.75];return[A,C,C,Z]},mi=[lp(haut[0],bas[0],.5),lp(haut[1],bas[1],.5)];
  const F=[f(ad(S,n1,-13*s),ad(E,m,-8*s),haut),f(ad(S,n1,-2*s),ad(E,m,3*s,1),mi),f(ad(S,n1,13*s),ad(E,m,12.500*s,3),bas)];
  etoffe(c,F,far?3:4,{r:o.r||'bure',seed:o.seed||21,v:u=>v+.1-.32*u,f:far?.3:.5,ar:far?.9:1.200});
  /* plis serrés au creux du coude */const cr=ad(E,m,-6*s);for(const [a,l] of [[-.5,11],[0,14],[.5,10]]){const A=Math.atan2(m[1]*s,m[0]*s)+a;ligne(c,[cr,[cr[0]+Math.cos(A)*l*.5,cr[1]+Math.sin(A)*l*.5+.8],[cr[0]+Math.cos(A)*l,cr[1]+Math.sin(A)*l+2]],T(o.r||'bure',v-.36,.55),1.300)}
  /* ouverture */const a=Math.atan2(bas[1]-haut[1],bas[0]-haut[0]),g=[Math.sin(a),-Math.cos(a)],q=g[0]*u2[0]+g[1]*u2[1]>0?1:-1,b1=[mi[0]+g[0]*q*5.500,mi[1]+g[1]*q*5.500],b0=[mi[0]-g[0]*q*4.500,mi[1]-g[1]*q*4.500];
  c.beginPath();c.moveTo(...haut);c.quadraticCurveTo(...b1,...bas);c.quadraticCurveTo(...b0,...haut);c.fillStyle=T('ombre',.05);c.fill();c.strokeStyle=T('etole',far?.2:.3);c.lineWidth=1.500;c.beginPath();c.moveTo(...haut);c.quadraticCurveTo(...b1,...bas);c.stroke();
  /* poignet de lin */const z=osP(ad(H,u2,-7),ad(H,u2,1),5.400,5.200,5);piece(c,z.d,far?.4:.56,{r:'lin',w:1.200,n:3,t:0,e:.8});
  galon(c,[haut,[lp(mi[0],b0[0],.5)+(haut[0]-mi[0])*.5,lp(mi[1],b0[1],.5)+(haut[1]-mi[1])*.5],[lp(mi[0],b0[0],.6),lp(mi[1],b0[1],.6)],[lp(mi[0],b0[0],.5)+(bas[0]-mi[0])*.5,lp(mi[1],b0[1],.5)+(bas[1]-mi[1])*.5],bas],1.600,far?.34:.52);return{haut,bas,mi,s}}
const brode=(c,x,y,s,a)=>{c.save();c.translate(x,y);c.rotate(a||0);c.scale(s,s);c.lineJoin='round';for(const [w,q] of [[2.8,.08],[1.5,.7]]){c.strokeStyle=T('laiton',q);c.lineWidth=w;c.beginPath();c.moveTo(-4.500,7);c.lineTo(-6,-5);c.lineTo(0,-12);c.lineTo(6,-5);c.lineTo(4.500,7);c.closePath();c.moveTo(0,-4);c.lineTo(0,3);c.stroke()}c.restore()};
/* étole : un pan plissé, brodé, frangé */
const panE=(c,A,B,v,seed)=>{const G=mel(A,B,.5);etoffe(c,[A,G,B],4,{r:'etole',seed,v:u=>v+.06-.16*u,f:.45,ar:1.100});const a=A[3],b=B[3];brode(c,(a[0]+b[0])/2,(a[1]+b[1])/2-13,.8,.04);galon(c,[a,[lp(a[0],b[0],.5),lp(a[1],b[1],.5)+.8],b],1.600,.5);for(let i=0;i<5;i++){const x=lp(a[0],b[0],.06+i*.22),y=lp(a[1],b[1],.06+i*.22);ligne(c,[[x,y+1],[x-.8,y+8]],T('laiton',.5),1.100)}};
const corde=(c,P,def)=>{ligne(c,P.map(p=>[p[0],p[1]+1]),T('lin',.1),5);ligne(c,P,T('lin',.55),3);const L=[];for(let i=1;i<P.length;i++)for(let j=0;j<7;j++)L.push([lp(P[i-1][0],P[i][0],j/7),lp(P[i-1][1],P[i][1],j/7)]);for(const [x,y] of L)ligne(c,[[x-1.200,y-1.400],[x+1.200,y+1.600]],T('lin',.15,.8),.9)};
const cles=(c,x,y)=>{c.strokeStyle=T('fer',.08);c.lineWidth=2.800;c.beginPath();c.arc(x+.5,y+.7,6,0,TAU);c.stroke();c.strokeStyle=T('fer',.7);c.lineWidth=1.5;c.beginPath();c.arc(x,y,6,0,TAU);c.stroke();for(const [a,l] of [[-.3,17],[.05,20],[.4,16]]){c.save();c.translate(x,y+5);c.rotate(a);c.fillStyle=T('fer',.1);c.fillRect(-1.6,0,3.4,l+1);c.fillStyle=T('fer',.66);c.fillRect(-1.1,0,1.5,l);c.fillRect(-1,l-5,5,1.7);c.fillRect(-1,l-1.7,4.400,1.7);c.restore()}};
/* calques cuits plus fins que l'écran : la cour les agrandit */const cale=(w,h,ox,oy,f)=>{const L=LB.cacheLayer(w,h,c=>{c.translate(ox,oy);f(c)},{k:FIN});L._b=[-ox,-oy,w,h];return L},FIN=2.6;
/* mèche : une lame courbe, un reflet franc au milieu */
const meche=(c,L,w,v,r)=>{const N=12,A=[],Z=[],G=[];for(let i=0;i<=N;i++){const k=i/N,q=bz(L,k),e=bz(L,Math.min(1,k+.03)),b=bz(L,Math.max(0,k-.03)),l=Math.hypot(e[0]-b[0],e[1]-b[1])||1,W=w*Math.pow(Math.sin(Math.PI*(.2+.8*k)),.8);A.push([q[0]-(e[1]-b[1])/l*W,q[1]+(e[0]-b[0])/l*W]);Z.push([q[0]+(e[1]-b[1])/l*W,q[1]-(e[0]-b[0])/l*W]);if(i&&i<N)G.push([q[0]-w*.35,q[1]])}poly(c,[...A,...Z.reverse()],T(r||'poil',v));ligne(c,G,T(r||'poil',Math.min(1,v+.3)),Math.max(.6,w*.22))};
/* ---------- tête ---------- base du cou à l'origine */
const VIS='M-20 -39Q-22 -52 -11 -60Q4 -68 17 -58Q26 -48 22 -32Q19 -18 9 -8Q-1 -1 -11 -4Q-18 -7 -17.500 -13Q-20 -15.5 -17 -19Q-19 -18.5 -24 -18Q-27.5 -21 -24.5 -28Q-21 -33 -20 -39Z';
const tete=()=>cale(110,110,56,86,c=>{
  piece(c,'M-9 -16L14 -20L17 6L-10 4Z',.36,{r:'peau',w:2});
  piece(c,VIS,.62,{r:'peau',w:3.4,n:5,sur(){
    c.fillStyle=T('peau',.3,.45);c.fill(P('M7 -46Q17 -44 18 -30Q14 -14 3 -5L-4 -9Q4 -18 4 -30Z'));
    c.fillStyle=T('peau',.16,.55);c.fill(P('M-19.500 -38.500Q-10 -41 -2 -37Q-1 -32 -7 -31Q-15 -30.500 -18.500 -33Z'));
    c.fillStyle=T('peau',.98,.6);c.fill(P('M-17 -52Q-9 -59 2 -58Q-7 -53 -14 -45Z'));c.fillStyle=T('peau',.94,.6);c.fill(P('M-15 -27.500Q-7 -29 -1 -25Q-8 -20.500 -13.500 -22.500Z'));
    for(const [d,a] of [['M-16 -48.500Q-9 -50.500 -2 -48',.35],['M-13 -23Q-7.500 -20 -6.500 -13',.5]]){c.strokeStyle=T('peau',.12,a);c.lineWidth=1;c.lineCap='round';c.stroke(P(d))}}});
  /* nez busqué, le même */poly(c,[[-19.5,-39],[-14,-34],[-14.5,-22],[-18.500,-18.500],[-24,-17.500],[-26.500,-22]],T('peau',.62));poly(c,[[-19.5,-39],[-17,-35],[-20.500,-24],[-26.500,-22],[-24.500,-28.500]],T('peau',.97));brise(c,[[-24.500,-17.800],[-19.500,-18.200],[-15,-21]],T('peau',.06,.8),1.2);
  /* barbe courte, taillée : elle suit la mâchoire */
  const BA='M-17.500 -14.500Q-13 -16 -8.500 -13.500Q-4 -12 0 -16Q6 -21 9 -30L14.500 -30Q15.500 -17 8 -7Q0 3 -10 5.500Q-17 4 -19.500 -4Q-20.500 -10 -17.500 -14.500Z';
  piece(c,BA,.42,{r:'poil',w:2.2,n:4,e:1.1});c.save();c.clip(P(BA));const r=rn(12);for(let i=0;i<26;i++){const u=r(),x=lp(-17,11,u),y=lp(-9,-22,u*u)+r()*12,l=4+r()*4;c.strokeStyle=T('poil',r()<.4?.78:.16,.6);c.lineWidth=.8;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-1,y+l*.6,x-2.500-u*2,y+l);c.stroke()}
  /* deux mèches grises au menton */for(const [x,l] of [[-12,9],[-8.500,10]])meche(c,[[x,-6],[x-.8,-2],[x-1.500,2],[x-2.500,l-3]],.9,.2,'gris');c.restore();
  /* bouche, dans la barbe */poly(c,[[-19,-13.600],[-13.500,-14.200],[-8.500,-12],[-13,-11]],T('peau',.34));ligne(c,[[-18.800,-13.200],[-13,-12.900],[-8,-11.600]],T('peau',.02),1.2);
  /* moustache */meche(c,[[-19,-18],[-15,-18.600],[-9,-16.500],[-6,-9]],1.900,.5);
  /* cheveux noirs, plaqués en arrière depuis le front, mèche par mèche ; ils se rejoignent sur la nuque */
  const CH='M-13.500 -53Q-15 -60 -8 -65Q2 -71 14 -68Q27 -64 30 -48Q31.500 -34 26 -20Q23 -12 17 -14Q14.500 -20 14.500 -27L12 -40Q8 -43 7 -49Q0 -49.500 -4 -54Q-9 -51 -13.500 -53Z';
  piece(c,CH,.36,{r:'poil',w:3,n:4,t:.3,e:1.2});
  for(const [L,w,v] of [[[[-12,-55],[-6,-68],[14,-70],[27,-52]],3,.5],[[[-9,-55],[2,-65],[18,-62],[27,-40]],2.800,.3],[[[-4,-55],[7,-60],[19,-52],[25,-28]],2.800,.56],[[[2,-51],[11,-53],[19,-42],[22,-20]],2.600,.26],[[[8,-47],[14,-45],[17.500,-34],[18,-17]],2.200,.46],[[[16,-67],[27,-62],[31,-46],[26,-24]],2.200,.4]])meche(c,L,w,v);
  /* la tempe grisonne : trois fils clairs dans le noir */for(const [L,w,v] of [[[[6,-50],[12,-48],[15.500,-39],[17,-26]],1,.42],[[[8,-45],[12.500,-43],[15,-35],[16,-24]],1.300,.62],[[[4,-52],[13,-53],[19,-43],[21,-28]],.7,.3]])meche(c,L,w,v,'gris');
  /* oreille */c.fillStyle=T('peau',.56);c.beginPath();c.ellipse(9,-33,4.2,6.6,-.2,0,TAU);c.fill();c.strokeStyle=T('peau',.9);c.lineWidth=1.200;c.beginPath();c.ellipse(9,-33,3.800,6.200,-.2,2.400,5.400);c.stroke();c.fillStyle=T('peau',.18);c.beginPath();c.ellipse(9.300,-32.600,1.700,3.500,-.2,0,TAU);c.fill()},3);
/* le catogan, à part : il balance */
const cato=()=>cale(40,50,8,28,c=>{meche(c,[[21,-22],[27,-17],[26,-6],[31,4]],3.200,.3);meche(c,[[20,-20],[24,-14],[24,-4],[27,2]],2,.52);ligne(c,[[17.500,-17],[22.500,-15.500],[27,-18.500]],T('laiton',.55),2);});
/* ---------- robe ---------- droite, sans pièce ni accroc */
const LI=[[[-18,-122],[-23,-84],[-25,-40],[-31,-3]],[[0,-128],[-5,-84],[-3,-40],[-6,0]],[[20,-128],[27,-84],[30,-40],[34,-1]],[[28,-118],[38,-84],[43,-40],[55,-2]]];
const robe=()=>cale(170,170,75,160,c=>{
  etoffe(c,LI,10,{r:'bure',seed:14,v:u=>.68-.36*u,pt:4,f:.8,ar:1.4});
  c.save();c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,-34,0,2,[[0,T('ombre',.1,0)],[1,T('ombre',.06,.55)]]);c.fillRect(-90,-36,190,40);c.restore();
  panE(c,[[-20,-116],[-22,-86],[-24,-52],[-28,-20]],[[-7,-118],[-10,-86],[-11,-52],[-12,-19]],.6,3);panE(c,[[-1,-120],[-2,-86],[-2,-52],[-4,-16]],[[12,-120],[11,-86],[12,-52],[14,-15]],.48,8);
  corde(c,[[-25,-79],[-12,-75],[4,-73],[19,-76],[34,-82]])},3);
/* la pointe du pied et le trousseau, à part : l'un tape, l'autre pend */
const pied=()=>cale(50,20,45,14,c=>{piece(c,'M-24 -8L-10 -10L-8 1L-39 1Q-37 -6 -24 -8Z',.34,{r:'bure',w:2});}),clef=()=>cale(40,44,20,8,c=>cles(c,0,6));
/* mantelet court, posé droit sur les épaules ; col violet, agrafe */
const mant=()=>cale(130,80,62,155,c=>{c.save();c.translate(1,5);c.fillStyle='rgba(8,5,14,.4)';c.fill(new Path2D('M-25 -124Q-28 -108 -29 -99L0 -93L36 -95L42 -108Q38 -136 16 -140Z'));c.restore();
  etoffe(c,[[[-15,-135],[-25,-130],[-30,-117],[-30,-102]],[[-6,-136],[-10,-124],[-12,-110],[-13,-97]],[[9,-139],[14,-126],[15,-112],[15,-95]],[[18,-141],[34,-135],[41,-120],[42,-102]]],8,{r:'bure',seed:34,v:u=>.82-.34*u,pt:4,f:.85,ar:1.5})},3);
const col=()=>cale(80,50,40,165,c=>{piece(c,'M-21 -128Q-6 -122 11 -128Q22 -133 23 -147Q15 -140 8 -138.500Q-6 -133.500 -18 -135.500Q-23 -133 -21 -128Z',.5,{r:'etole',w:2});galon(c,[[-21,-128.500],[-6,-123.500],[11,-129],[21.500,-140]],1.600,.55);
  c.fillStyle=T('laiton',.08);c.beginPath();c.arc(-11,-125,4.400,0,TAU);c.fill();c.fillStyle=T('laiton',.72);c.beginPath();c.arc(-11.500,-125.500,3.200,0,TAU);c.fill();c.fillStyle=T('laiton',.98);c.beginPath();c.arc(-12.300,-126.400,1.200,0,TAU);c.fill()},3);
/* le pan du mantelet qui recouvre l'épaule et la naissance de la manche */
const vol=()=>cale(80,70,-2,158,c=>{etoffe(c,[[[7,-137],[4,-128],[3,-117],[2,-108]],[[14,-141],[18,-130],[21,-117],[22,-103]],[[20,-143],[34,-137],[42,-121],[45,-101]]],5,{r:'bure',seed:29,v:u=>.72-.3*u,f:.75,ar:1.300,pt:4});c.save();c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,-120,0,-100,[[0,T('ombre',.05,0)],[1,T('ombre',.05,.36)]]);c.fillRect(0,-122,70,30);c.restore()});
/* une étoffe cuite qui ondule : bandes cisaillées, le bord d'une bande est toujours celui de la suivante. dx(y) : décalage à la hauteur y */
function onde(c,L,x,y,n,dx,sy){const [bx,by,w,h]=L._b,k=L.width/w,H=L.height/n;c.save();c.translate(x,y);if(sy)c.scale(1,sy);for(let i=0;i<n;i++){const y0=by+h*i/n,y1=by+h*(i+1)/n,a=dx(y0),b=(dx(y1)-a)/(y1-y0),p=i<n-1?1.500:0;c.save();c.transform(1,0,b,1,a-b*y0,0);c.drawImage(L,0,i*H,L.width,Math.min(H+p*k,L.height-i*H),bx,y0,w,Math.min(h/n+p,by+h-y0));c.restore()}c.restore()}
/* bras au repos : manches cuites, elles suivent le souffle ; redessinées seulement quand le bras se lève */
const S1=[-13,-118],E1=[-27,-91],H1=[9,-93],S2=[20,-120],H2=[-11,-92],loin=()=>cale(100,76,50,130,c=>manche(c,S1,E1,H1,.44,0,{far:1,seed:12})),pres=()=>cale(110,84,45,136,c=>manche(c,S2,coude(S2,H2,29,31,-1),H2,.56,0,{seed:21,w:.9}));
/* le bas de la manche se balance à peine, l'épaule reste en place */
const BAL=1.2/34,bras=(c,L,S,bb,t)=>{const k=Math.sin(t*1.4)*BAL;c.save();c.transform(1,0,k,1,-k*S[1],bb*.7);pose(c,L);c.restore()};
function init(){Q.loin=loin();Q.pres=pres();Q.cato=cato();Q.pied=pied();Q.clef=clef();Q.vol=vol();Q.tete=tete();Q.robe=robe();Q.mant=mant();Q.col=col()}
/* o : clos 0 à 1, rx ry regard, hoche (penche la tête), sour (sourcil levé), front 0 à 1 (main au front), barbe 0 à 1 (main à la barbe), soupir,
   appui -1 à 1 (d'un pied sur l'autre), penche (le buste s'avance), doigts et pied 0 à 1 (il tapote), epaules (elles montent), vent 0 à 1 */
/* clignements : jamais réguliers, parfois deux de suite */
const paupiere=t=>{const n=Math.floor(t/3.700),q=rn(n*13+5),d=.4+q()*2.600,db=q()<.3,u=t-n*3.700-d,f=u=>u>0&&u<.17?Math.sin(Math.PI*u/.17):0;return 1-Math.max(f(u),db?f(u-.26):0)};
function visage(c,t,o){pose(c,Q.tete);{c.save();c.translate(21,-19);c.rotate(o.cat||0);pose(c,Q.cato,-21,19);c.restore()}const k=(1-(o.clos||0))*paupiere(t);
  if(k>.15){c.fillStyle=T('gris',.94);c.beginPath();c.ellipse(-10.500,-34-.7*(o.ouvre||0),3.700+.5*(o.ouvre||0),(2.200+1.500*(o.ouvre||0))*k,-.05,0,TAU);c.fill();const x=-11.300+Math.max(-1.700,Math.min(1.700,o.rx||0)),y=-34.100+(o.ry||0);c.fillStyle='#1c1018';c.beginPath();c.arc(x,y,1.800*k,0,TAU);c.fill();c.fillStyle='#ffe6b0';c.fillRect(x-1,y-1,.9,.9)}
  ligne(c,[[-15.500,-34.200],[-10.500,(-36.600-2.400*(o.ouvre||0))*k-32.600*(1-k)],[-5,-33.600]],T('peau',.03),1.4);
  /* sourcil lourd, il se lève */if(o.bouche>.05){c.fillStyle=T('peau',.02);c.beginPath();c.ellipse(-13.200,-12.300+1.200*o.bouche,3.400,2.700*o.bouche,-.1,0,TAU);c.fill()}const s=-2.600*(o.sour||0)+1.300*(o.clos||0)*(1-(o.sour||0));poly(c,[[-21.500,-39.500+s*.6],[-13,-43.500+s],[-1,-40.500+s],[-3,-37.800+s],[-12,-40+s],[-20,-36.800+s*.6]],T('poil',.3));brise(c,[[-21.500,-39.500+s*.6],[-13,-43.500+s],[-1,-40.500+s]],T('poil',.9),.9)}
function dessine(c,x,y,t,o){o=o||{};const s=o.s||.9,fr=o.front||0,ba=o.barbe||0,g=Math.max(fr,ba),ap=o.appui||0,pe=o.penche||0,ve=o.vent==null?.4:o.vent;
  /* souffle : on inspire plus vite qu'on n'expire ; le buste part, les épaules, la tête et les bras suivent en retard */
  const sf=u=>{const p=((u/4.300)%1+1)%1;return p<.4?ez(p/.4):1-ez((p-.4)/.6)},b=-2.400*sf(t)-1.800*(o.epaules||0)+2*(o.soupir||0),be=-2.400*sf(t-.18)-4.500*(o.epaules||0)+2.600*(o.soupir||0),bb=-1.900*sf(t-.32)+1.800*(o.soupir||0);
  c.save();c.translate(x,y);
  /* son ombre file devant lui, à l'opposé de la lune, comme les autres */{const g=c.createLinearGradient(0,0,0,70);g.addColorStop(0,'rgba(16,7,28,.5)');g.addColorStop(1,'rgba(16,7,28,0)');c.fillStyle=g;c.beginPath();c.moveTo(-44*s,0);c.lineTo(34*s,0);c.quadraticCurveTo(-60,34,-130,70);c.lineTo(-215,70);c.quadraticCurveTo(-120,34,-44*s,0);c.fill()}
  c.fillStyle='rgba(16,7,28,.5)';c.beginPath();c.ellipse(-4,1,48*s,6*s,0,0,TAU);c.fill();c.scale(-s,s);
  /* le bassin passe d'un pied sur l'autre ; le bas de la robe ondule, retenu au sol */
  const hx=5*ap,bas=y=>cl((y+74)/74),haut=y=>cl(-y/84),dR=y=>hx*ez(haut(y))-2.500*pe*haut(y)+bas(y)*bas(y)*((1.100+2.600*ve)*Math.sin(t*1.900-bas(y)*2.600)+2.200*ve);
  c.save();c.translate(-10,0);c.rotate(.2*(o.pied||0));pose(c,Q.pied,10,0);c.restore();onde(c,Q.robe,0,0,10,dR);
  /* clés : elles pendent, elles partent après la hanche */{const a=.05*Math.sin(t*2.300)+.05*ve*Math.sin(t*3.700+1)+.07*(o.elan||0);c.save();c.translate(21+dR(-72),-72);c.rotate(a);pose(c,Q.clef);c.restore()}
  /* tout le buste tourne autour de la ceinture */c.translate(hx,0);c.translate(2,-78);c.rotate(-.03*ap-.13*pe);c.translate(-2,78);
  bras(c,Q.loin,S1,bb,t);
  const tx=-6+1.500*fr-1.500*pe,ty=-136+be*.9+2.500*fr+1.500*(o.hoche||0),ra=-.02+.02*ap+.08*pe-.3*(o.hoche||0)-.16*fr+.05*ba+.012*Math.sin(t*.6)+(o.tete||0);
  const vM=y=>{const q=cl((y+134)/34);return q*q*((.5+1.500*ve)*Math.sin(t*2.100-q*1.600)+1.200*ve)};onde(c,Q.mant,0,b,5,vM);
  c.save();c.translate(tx,ty);c.rotate(ra);c.scale(.78,.78);visage(c,t,Object.assign({},o,{cat:-ra*.8-.1*ve+.05*Math.sin(t*1.700)+.05*ve*Math.sin(t*3.100)}));c.restore();pose(c,Q.col,0,(b+be)/2);
  /* bras proche : au repos sur l'autre avant-bras ; il monte au front ou à la barbe */
  const A=(X,Y)=>[tx+(X*Math.cos(ra)-Y*Math.sin(ra))*.78,ty+(X*Math.sin(ra)+Y*Math.cos(ra))*.78],R0=[H2[0],H2[1]+bb*.7],HF=A(-13,-34),HB=A(-13,3+3*Math.sin(t*2.600)*ba),hf=fr>=ba?[HF[0]-1,HF[1]+15]:[HB[0]+2,HB[1]+9],h=[lp(R0[0],hf[0],g)-7*Math.sin(Math.PI*g),lp(R0[1],hf[1],g)],S=[S2[0],S2[1]+be],e=coude(S,h,29,31,-1),dg=(o.doigts||0)*(1-g);
  if(g>.002)manche(c,S,e,h,.56,t+2,{seed:21,w:.9});else bras(c,Q.pres,S2,bb,t+2);onde(c,Q.vol,0,be,5,y=>1.100*vM(y+3));
  main(c,h[0],h[1],lp(-3.420,fr>=ba?-1.750:-1.900,g),1,{v:.62,k:.56,m:'peau',f:lp(.42,fr>=ba?.35:.55,g)-.12*dg,e:.12,t:dg>.02?t*9:t,vie:dg>.02?5*dg:.8});
  c.restore()}
function libere(){for(const n in Q)Q[n].width=0;Q={}}
LB.mem.onLost(libere);   /* vidés par le navigateur : recuits à l'image suivante */
return{init,dessine,libere,get pret(){return!!Q.tete}}})();
/* Vharos veille : où il se tient, ce qui le fait réagir. Un geste sans appui ne le fait jamais réagir (il ne juge pas qui n'essaie pas).
   VT : secondes ; x, z : sa place, devant l'angle de la tour. Il ne touche pas la plinthe, ne cache ni la porte ni les chats, et le novice qui esquive (84 px en arrière) ne passe pas devant lui */
const VEILLE=(()=>{const {cl,ez}=LB.vol,VT={x:105,z:-60,taille:.92,apres:.35,oui:1.500,non:1.700,front:2.600,barbe:2.800,serie:3},w=(u,d,m,n)=>ez(u/m)*(1-ez((u-d+n)/n));
let vu=null,juge=false,suite=0,G=null;
/* fin du geste : réussi, raté, ou rien encore */
function lit(J){const r=[].concat(J.res),fait=r.every(x=>x);if(J.g==='jump'?J.res2:fait){const ok=r.every(x=>x&&x!=='rate')&&(J.g!=='jump'||J.res2==='ok');return ok?(J.g==='parfait'&&r.every(x=>x==='parfait')?'parfait':'oui'):'non'}return J.touche>0?'non':null}
function suit(J){if(vu!==J){vu=J;juge=false}if(juge||!J.app.length)return;const q=lit(J);if(!q)return;juge=true;if(J.dern&&q!=='non'){suite=0;return}const t=J.b+J.u+VT.apres;
  suite=q==='non'?Math.min(suite,0)-1:Math.max(suite,0)+1;const k=q==='parfait'||suite>=VT.serie?'barbe':q==='oui'?'oui':suite<=-VT.serie?'front':'non';if(k==='barbe'||k==='front')suite=0;G={k,t}}
/* ---------- ce qu'il fait en attendant ---------- */
/* d'un pied sur l'autre : il reste, puis bascule en une seconde */
const appui=t=>{const P=6.300,n=Math.floor(t/P),q=i=>{const r=LB.vol.rn(i*17+3)();return(i%2?1:-1)*(.35+.65*r)};return q(n)+(q(n+1)-q(n))*ez((t-n*P-(P-1.200))/1.200)};
/* une petite manie à la fois, jamais dans le même ordre */
const MANIES=['doigts','pied','ciel','epaules','chat','barbe0'],PM=5.200,manie=t=>{const n=Math.floor(t/PM);const N=MANIES.length,o=Math.floor(n/N),q=LB.vol.rn(o*31+7);q();return[MANIES[((n%N)*(q()<.5?1:N-1)+Math.floor(q()*N))%N],t-n*PM-1]};
/* le regard va par à-coups : une cible, un saut bref, une pause */
const saute=t=>{const P=1.700,n=Math.floor(t/P),q=i=>{const r=LB.vol.rn(i*7+2);r();return[(r()-.5)*1.300,(r()-.5)*.6]},A=q(n-1),B=q(n),k=ez((t-n*P)/.09);return[A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k]};
/* le prochain coup : il se penche pour mieux voir, ses yeux vont du mannequin au novice */
const coups=J=>J.S?J.S.map(s=>s.h):J.T.hits||[J.T.hit].concat(J.T.gros?[J.T.gros.hit]:[]);
let pli=0,avant=0;
function peint(c,J,t,fixe){if(!VJ.pret)VJ.init();if(fixe)G=null;else suit(J);const o={s:VT.taille*COUR_D.F(VT.z),vent:COUR_D.vent(t)},u=G?J.b+J.u-G.t:-1,d=G?VT[G.k]:0,re=u>0&&u<d,n=J.u;
  let at=0,vu_=0;for(const h of coups(J)){at=Math.max(at,ez((n-h+1.100)/.8)*(1-ez((n-h-.3)/.8)));vu_=Math.max(vu_,ez((n-h+.16)/.16)*(1-ez((n-h-.7)/.5)))}
  o.appui=appui(t);o.elan=appui(t)-appui(t-.35);o.penche=.45*at;o.sour=.35*at;const S=saute(t);o.rx=(S[0]-.5)*(1-at)-1*at+.6*vu_;o.ry=S[1]*(1-at)+.9*vu_;o.hoche=.16*vu_;o.tete=-.018*S[0]*(1-at);
  /* le novice prend le coup : un Doyen ne sursaute pas (Kevin, 24 déc.). Ses paupières se plissent, son sourcil descend, sans hâte ; le corps ne bouge pas */
  const m=J.touche>0?n-J.touche:-1;{const dt=cl((t-avant)*4)/4;avant=t;pli+=((m>=0&&m<.8?1:0)-pli)*(1-Math.exp(-dt*7));if(fixe)pli=0;o.clos=.45*pli;o.sour*=1-pli}
  if(re){if(G.k==='oui'){o.hoche+=w(u,.75,.22,.35)+.6*w(u-.65,.7,.2,.4)}
    else if(G.k==='non'){const a=w(u,d,.35,.5);o.clos=Math.max(o.clos||0,a);o.hoche+=.7*a;o.soupir=a}
    else if(G.k==='front'){const a=w(u,d,.5,.6);o.front=a;o.clos=Math.max(o.clos||0,cl(a*1.500));o.soupir=a}
    else{const a=w(u,d,.55,.6);o.barbe=a;o.sour=Math.max(o.sour,a);o.tete+=.04*a}}
  /* sa manie s'efface devant un coup ou une réaction, puis revient en douceur */if(!fixe){const [k,v]=manie(t),q=(1-at)*(G?u<d?1-ez((u+VT.apres)/VT.apres):ez((u-d)/.4):1),f=l=>v>0&&v<l?w(v,l,.4,.5)*q:0;
    if(k==='doigts')o.doigts=f(2.600);else if(k==='pied')o.pied=f(2.400)*Math.pow(Math.max(0,Math.sin(v*8)),.7);
    else if(k==='ciel'){const a=f(3.200);o.tete+=.27*a;o.ry-=1*a;o.sour=Math.max(o.sour,.5*a)}
    else if(k==='epaules'){const a=f(1.500);o.epaules=Math.max(o.epaules||0,.9*a);o.penche-=.7*a;o.tete+=.05*a}
    else if(k==='chat'){const a=f(2.800);o.rx=o.rx*(1-a)-1.500*a;o.sour=Math.max(o.sour,.9*a);o.tete+=.1*a}
    else{const a=f(3);o.barbe=Math.max(o.barbe||0,a);o.tete+=.03*a}}
  if(J.g==='final'&&!fixe)COMBO.doyen(o,J.u);const p=COUR_D.P(VT.x,VT.z,0);VJ.dessine(c,p[0],p[1],t,o)}
/* la cour se ferme : calques vidés, il oublie */
function libere(){VJ.libere();vu=G=null;juge=false;suite=pli=avant=0}
return{peint,libere,get dit(){return G&&G.k}}})();
