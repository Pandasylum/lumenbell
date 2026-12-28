/* ================= C6 · kit des planches (The Breach) =================
   Même méthode que les C4 et C5 : une rampe par matière, plans nets, arête claire côté source, touches dans la forme. S'appuie sur LB.da, LB.vol et kit4.js.
   Nouveau ici : la chair de l'Umbryn (tentacules vivants, œil étranger) et l'obsidienne à facettes. Seule la lumière violette brille. */
const K6=(()=>{
const {TAU,cl,ez,lp,rn,lg,poly,brush:B}=LB.da,{ramp,css}=LB.vol,{lisse,ligne,brise}=K4;
const R={
  bure:['#0d0a13','#1e1826','#372e40','#594d61','#83768a','#b1a5b2','#e2d9e0'],
  etole:['#130b20','#2b1a45','#4b3170','#7253a0','#9f83c8','#cdbbe6','#f1eafa'],
  ombre:['#07050d','#150e24','#2b1c47','#4c3278','#7552ae','#b096e2','#f3eaff'],
  lum:['#2a0f5c','#5a25b0','#8f4ff0','#bb8bff','#e2cbff','#ffffff'],
  acier:['#07060b','#16141e','#2b2937','#4a495d','#75768d','#b0b3c6','#f0f1f8'],
  obs:['#040309','#0c0a17','#191829','#2d2f4c','#535a88','#9aa4d8','#f4f6ff'],
  fer:['#09080d','#191820','#302f3a','#53525f','#878794','#c4c5ce','#f1f1f5'],
  rouille:['#1a0f12','#36201f','#573730','#7c5245','#a07a66','#c7a690'],
  laiton:['#1a1318','#3c2e33','#66514c','#937a68','#bfa78c','#e8d9bb'],
  peau:['#2a1f2b','#554351','#8a7078','#b79a99','#d9c2ba','#f4e6dc'],
  poil:['#4d485a','#7f7a8c','#aeaab8','#d7d4de','#f5f3f7','#ffffff'],
  lin:['#2b2530','#544b57','#857a82','#b4a9ab','#dbd2cf','#f3ede8'],
  corne:['#120e18','#2a2230','#4b3f4d','#776874','#a99ba0','#dccfcb'],
  pierre:['#0b0c18','#191b2c','#2c3047','#474c66','#6d7189','#a2a3b4','#e9e6ea']};
const T=(r,v,a)=>css(ramp(R[r],v),a==null?1:a),P=d=>typeof d==='string'?new Path2D(d):d,kM=m=>Math.min(LB.dpr,m||2);
const boite=d=>{const n=(d.match(/-?\d*\.?\d+/g)||[]).map(Number);let a=1e9,b=1e9,e=-1e9,f=-1e9;for(let i=0;i+1<n.length;i+=2){a=Math.min(a,n[i]);e=Math.max(e,n[i]);b=Math.min(b,n[i+1]);f=Math.max(f,n[i+1])}return[a,b,e-a,f-b]};
/* pièce peinte ; d : tracé absolu M L Q C Z */
function piece(c,d,v,o){o=o||{};const p=P(d),bb=o.bb||boite(d),r=o.r||'acier',n=o.n||4,s=o.w||Math.min(bb[2],bb[3])*.085,f=o.far?.55:1,sx=o.sx||-1,sd=(Math.abs(bb[0]*7+bb[1]*3)+301)|0;
  c.fillStyle=T(r,v-.3*f);c.fill(p);c.save();c.clip(p);for(let k=1;k<=n;k++){c.save();c.translate(sx*k*s,-k*s*.55);c.fillStyle=T(r,v-.3*f+k/n*.42*f);c.fill(p);c.restore()}
  const q=o.t==null?1:o.t;if(q){B(c,null,bb,Math.round(q*bb[2]*bb[3]/190)+3,T(r,1,.09),sd,o.an==null?-1.2:o.an,15,2.2);B(c,null,bb,Math.round(q*bb[2]*bb[3]/220)+3,T(r,0,.2),sd+9,o.an==null?-1.05:o.an,13,2.6)}
  const g=[bb[0]-60,bb[1]-60,bb[2]+120,bb[3]+120],band=(dx,dy,col)=>{const z=new Path2D();z.rect(...g);z.addPath(p,new DOMMatrix().translate(dx,dy));c.fillStyle=col;c.fill(z,'evenodd')},e=o.e||1.6;
  band(sx*e,-e*.65,T(r,v-.34*f,.8));band(-sx*e,e*.65,T(r,Math.min(1,v+.34*f),o.ar==null?.9:o.ar));if(o.sur)o.sur();c.restore();return p}
/* calque cuit : boîte (w,h), origine (ox,oy) */
const cale=(w,h,ox,oy,f,k)=>{const L=LB.cacheLayer(w,h,c=>{c.translate(ox,oy);f(c)},{k:kM(k)});L._b=[-ox,-oy,w,h];return L};
/* un faisceau de lumière sans bord, cuit une fois par teinte et par forme : il s'éteint sur les côtés et vers le bout, jamais un triangle plein. (x, y) source, a angle, l longueur, w0 et w1 demi-largeurs à la source et au bout, al force. À appeler dans un bloc 'screen' */
const FX={},faisceau=(c,x,y,a,l,w0,w1,al,rgb)=>{if(al<=.01||l<2)return;const W=Math.max(w0,w1,.5),r0=Math.max(1,Math.round(w0/W*6)),r1=Math.max(1,Math.round(w1/W*6)),K=rgb+r0+'/'+r1,L=FX[K]||(FX[K]=cale(128,64,0,32,c=>{for(let i=0;i<64;i++){const u=(i+.5)/64,h=30*lp(r0,r1,u)/6,m=Math.min(1,u*9)*Math.pow(1-u,1.35)*(1-.35*u),g=c.createLinearGradient(0,-h,0,h);for(let k=0;k<=8;k++){const v=k/4-1;g.addColorStop(k/8,`rgba(${rgb},${m*Math.pow(1-v*v,2.2)})`)}c.fillStyle=g;c.fillRect(i*2,-h,2,2*h)}},1));
  const g0=c.globalAlpha;c.globalAlpha=g0*Math.min(1,al);c.save();c.translate(x,y);c.rotate(a);c.scale(l/128,W*1.35/30);c.drawImage(L,...L._b);c.restore();c.globalAlpha=g0};
const pose=(c,L,x,y,a,sx,sy)=>{if(x==null){c.drawImage(L,...L._b);return}c.save();c.translate(x,y);if(a)c.rotate(a);if(sx)c.scale(sx,sy||sx);c.drawImage(L,...L._b);c.restore()};
const bz=(r,k)=>{const q=1-k,a=q*q*q,b=3*q*q*k,d=3*q*k*k,e=k*k*k;return[a*r[0][0]+b*r[1][0]+d*r[2][0]+e*r[3][0],a*r[0][1]+b*r[1][1]+d*r[2][1]+e*r[3][1]]};
const mel=(a,b,u)=>a.map((p,i)=>[lp(p[0],b[i][0],u),lp(p[1],b[i][1],u)]),rang=(L,u)=>{const n=L.length-1,i=Math.min(n-1,u*n|0);return mel(L[i],L[i+1],u*n-i)};
/* étoffe à plis : L famille de courbes du bord gauche au bord droit, n plis */
function etoffe(c,L,n,o){const r=rn(o.seed),W=o.r||'bure',U=[0];for(let i=0;i<n;i++)U.push(U[i]+.6+r());for(let i=0;i<=n;i++)U[i]/=U[n];const N=16,V=[];
  const bd=(a,b,pt,col)=>{c.beginPath();for(let i=0;i<=N;i++){const q=bz(a,i/N);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}if(pt){const A=bz(a,1),Z=bz(b,1),m=[lp(A[0],Z[0],.5),lp(A[1],Z[1],.5)];c.quadraticCurveTo(lp(A[0],m[0],.8)+pt[0]*.2,m[1]+pt[1]*.55,m[0]+pt[0],m[1]+pt[1]);c.quadraticCurveTo(lp(Z[0],m[0],.6)+pt[0]*.3,m[1]+pt[1]*.35,Z[0],Z[1])}for(let i=N;i>=0;i--){const q=bz(b,i/N);c.lineTo(q[0],q[1])}c.closePath();c.fillStyle=col;c.fill()};
  for(let i=0;i<n;i++){const a=rang(L,U[i]),b=rang(L,U[i+1]),m=(U[i]+U[i+1])/2,v=V[i]=o.v(m)+(r()-.5)*.07,A=bz(a,0),Z=bz(a,1),F=o.f==null?.7:o.f,bas=o.bas||0,g=(d0,d1)=>lg(c,A[0],A[1],Z[0],Z[1],[[0,T(W,v+d0)],[.6,T(W,v+d1)],[1,T(W,v+d1+bas)]]),pt=o.pt?[(r()-.5)*5+(o.px||0),o.pt*(.4+r()*.9)]:null;
    bd(a,b,pt,g(-.16,-.2));bd(mel(a,b,.02),mel(a,b,.7),pt&&[pt[0]*.6,pt[1]*.6],g(-.03,-.03));bd(mel(a,b,.04),mel(a,b,.3),pt&&[pt[0]*.4,pt[1]*.3],g(.06+.08*F,.05+.1*F));
    if(F>.2){const e=mel(a,b,.04),k0=.03+r()*.2,k1=.5+r()*.45,w=o.ar||1.5;c.beginPath();for(let j=0;j<=N;j++){const q=bz(e,lp(k0,k1,j/N));j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}for(let j=N;j>=0;j--){const q=bz(e,lp(k0,k1,j/N));c.lineTo(q[0]+w*Math.sin(Math.PI*j/N),q[1])}c.fillStyle=T(W,Math.min(1,v+.22+.2*F),.9);c.fill()}}return{L,U,V}}
/* l'or peint dans l'étoffe : une bande de u0 à u1 le long des plis de S (rendu par etoffe), aux mêmes ombres qu'eux ; ni contour ni reflet posé. o.v clarté, o.eff bouts en pointe */
const orPlis=(c,S,u0,u1,o)=>{o=o||{};const n=S.V.length,mo=S.V.reduce((a,b)=>a+b,0)/n,v0=o.v==null?.5:o.v,e=u=>u1-(u1-u0)*(o.eff?Math.pow(Math.sin(Math.PI*cl(u)),.5):1);
  for(let i=0;i<n;i++){const A=rang(S.L,S.U[i]),B=rang(S.L,S.U[i+1]),v=v0+(S.V[i]-mo)*.9;for(const [k0,k1,d] of [[0,1,-.13],[.02,.72,0],[.04,.32,.08]]){const a=mel(A,B,k0),b=mel(A,B,k1),t0=e(lp(S.U[i],S.U[i+1],k0)),t1=e(lp(S.U[i],S.U[i+1],k1)),L=[];for(let j=0;j<=3;j++)L.push(bz(a,lp(t0,u1,j/3)));for(let j=3;j>=0;j--)L.push(bz(b,lp(t1,u1,j/3)));poly(c,L,T('laiton',cl(v+d)))}}};
/* la dorure et les rivets sont ceux de shared (LB.laiton) : une bande de laiton usé, jamais un tube */
let LA_;const laiton=()=>LA_||(LA_=LB.laiton(T)),galon=(c,L,w,v,r)=>laiton().filet(c,L,w,v,r),rivet=(c,x,y,r,v,m)=>laiton().rivet(c,x,y,r,v,m||'acier'),clous=(c,L,r,v)=>laiton().clous(c,L,v,r);
/* sangle de cuir qui fait le tour d'un membre : x place, y0 à y1 d'un bord à l'autre, l largeur, k bombé */
const sangle=(c,x,y0,y1,l,k,v,far)=>{const m=(y0+y1)/2,d=(a,b)=>`M${x+a} ${y0}Q${x+a+k} ${m} ${x+a} ${y1}L${x+b} ${y1}Q${x+b+k} ${m} ${x+b} ${y0}Z`;c.fillStyle=T('ombre',0,.7);c.fill(new Path2D(d(-1.2,l+2.4)));piece(c,d(0,l),v,{r:'corne',w:1.4,n:3,t:.5,far,ar:.45});for(const z of [1.4,l-1.4])for(let i=0;i<6;i++){const u=(i+.3)/6,a=y=>[x+z+k*2*y*(1-y),lp(y0,y1,y)];ligne(c,[a(u),a(u+.08)],T('corne',v+.3,.5),.7)}};
/* une plaque : son ombre portée, son épaisseur, puis son dessus ; pan : le côté qui tourne le dos au jour */
const plaq=(c,D,v,far,pan,o)=>{const p=new Path2D(D);c.save();c.translate(1.2,2.4);c.fillStyle=T('ombre',0,.6);c.fill(p);c.restore();c.save();c.translate(.4,1.1);c.fillStyle=T('acier',v+.18);c.fill(p);c.restore();piece(c,D,v,{w:2.6,n:6,t:.7,an:.15,far,ar:.7,...o,sur(){if(pan)poly(c,pan,T('acier',v-.22,.42));if(o&&o.sur)o.sur()}})};
const fen=(c,L,w,r)=>{r=r||'acier';ligne(c,L,T(r,.01),w||2.2);ligne(c,L.map(q=>[q[0]-.5,q[1]+(w||2.2)*.8]),T(r,.86,.7),1)};
const lueur=(c,x,y,r,a,rgb)=>{rgb=rgb||'154,92,255';LB.da.glow(c,x,y,r,rgb,a)};

/* ---------- tentacule de l'Umbryn : une chaîne d'angles, l'onde court de la base vers la pointe ----------
   x,y base ; a angle ; l longueur ; w demi-largeur ; o : t, curl (enroulement), amp (onde), ph, v clarté, suc ventouses (-1 ou 1 : côté), n, r rampe, bout(P) */
function chaineT(x,y,a,l,o){const n=o.n||18,s=l/n,t=o.t||0,P=[[x,y,a]];let A=a;for(let i=1;i<=n;i++){const u=i/n;A=a+(o.curl||0)*Math.pow(u,o.pw||1.6)+(o.amp==null?.35:o.amp)*u*Math.sin(t*(o.vit||1.5)-u*(o.k||4)+(o.ph||0))+(o.s||0)*Math.sin(u*Math.PI);x+=Math.cos(A)*s;y+=Math.sin(A)*s;P.push([x,y,A])}return P}
function ruban(c,P,w,o){const gros=w>=9,n=P.length-1,r=o.r||'ombre',v=o.v==null?.4:o.v,L=o.lum||[-.6,-.8],W=i=>w*Math.pow(1-i/n,o.eff||.8)*(o.bulb?1+.18*Math.sin(i*1.9):1)*(o.wi?o.wi[i]:1)*(o.nait?1+o.nait*Math.pow(Math.max(0,1-i*o.pas/(w*2.4)),2):1)+(o.min||.5),
  bord=(k0,k1,col)=>{c.fillStyle=col;c.beginPath();for(let i=0;i<=n;i++){const p=P[i],z=W(i)*k0;i?c.lineTo(p[0]-Math.sin(p[2])*z,p[1]+Math.cos(p[2])*z):c.moveTo(p[0]-Math.sin(p[2])*z,p[1]+Math.cos(p[2])*z)}for(let i=n;i>=0;i--){const p=P[i],z=W(i)*k1;c.lineTo(p[0]-Math.sin(p[2])*z,p[1]+Math.cos(p[2])*z)}c.fill()};
  bord(-1,1,T(r,v-.3));
  /* modelé : la bande claire reste du côté de la source, quel que soit l'enroulement */
  for(const [k,z,dv,al] of [[.86,.05,-.1,1],[.8,.42,.1,1],[.7,.56,.3,.9]]){c.fillStyle=T(r,v+dv,al);c.beginPath();const S=P.map((p,i)=>{const nx=-Math.sin(p[2]),ny=Math.cos(p[2]),d=nx*L[0]+ny*L[1],q=Math.max(-1,Math.min(1,d*3));return[p,nx*q,ny*q,W(i),Math.min(1,Math.abs(d)*3)]});/* sur un gros bras, le jour ne court pas d'un bout à l'autre : il se rompt sur les muscles */const Z=S.map((_,i)=>gros&&dv>0?lp(k,z,cl((dv>.2?-.15:.35)+.75*Math.sin(i*1.31)+.45*Math.sin(i*2.77+1))):z);S.forEach(([p,a,b,w],i)=>i?c.lineTo(p[0]+a*w*k,p[1]+b*w*k):c.moveTo(p[0]+a*w*k,p[1]+b*w*k));for(let i=n;i>=0;i--){const [p,a,b,w]=S[i];c.lineTo(p[0]+a*w*Z[i],p[1]+b*w*Z[i])}c.fill()}
  /* et la peau se plisse en travers, du côté du dos */if(gros){const E=[[],[]];let d=0;for(let i=2;i<n-1;i++){const p=P[i],w=W(i);d+=Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1]);if(w<5||d<w*(.55+.4*Math.abs(Math.sin(i*4.1))))continue;d=0;const u=[Math.cos(p[2]),Math.sin(p[2])],m=[-u[1],u[0]],s=o.suc?-o.suc:(m[0]*L[0]+m[1]*L[1]>0?1:-1),at=(a,b)=>[p[0]+m[0]*s*w*a+u[0]*w*b,p[1]+m[1]*s*w*a+u[1]*w*b],h=.05+.05*Math.abs(Math.sin(i*2.3)),j=.28+.3*Math.abs(Math.sin(i*1.7));E[0].push([at(.97,-.12),at(.6,h*1.5),at(j,.1),at(.6,-h*.6)]);E[1].push([at(.9,-.02),at(.62,h*1.5+.1),at(j+.1,.16),at(.62,h*1.5)])}E.forEach((G,k)=>{c.fillStyle=k?T(r,v+.3,.6):T(r,v-.28,.85);c.beginPath();for(const [a,b,e,f] of G){c.moveTo(...a);c.quadraticCurveTo(...b,...e);c.quadraticCurveTo(...f,...a)}c.fill()})}
  /* ventouses : le ventre du bras est une chair plus pâle ; des coussins y gonflent en quinconce, de plus en plus petits. Large bourrelet, éclairé d'un seul côté, creux étroit et doux. Leur pas suit leur taille : jamais une file d'anneaux égaux */
  if(o.suc&&w>2.4){const s=o.suc,m0=Math.max(2,n-2),bande=(k0,k1,col)=>{c.fillStyle=col;c.beginPath();for(let i=0;i<=m0;i++){const p=P[i],z=W(i)*k0*s;i?c.lineTo(p[0]-Math.sin(p[2])*z,p[1]+Math.cos(p[2])*z):c.moveTo(p[0]-Math.sin(p[2])*z,p[1]+Math.cos(p[2])*z)}for(let i=m0;i>=0;i--){const p=P[i],z=W(i)*k1*s;c.lineTo(p[0]-Math.sin(p[2])*z,p[1]+Math.cos(p[2])*z)}c.fill()};
   bande(.02,.95,T(r,v-.12));bande(.12,.88,T(r,v+.02));const V=[];let d=9e9,m=0,x0=P[1][0],y0=P[1][1];
   for(let i=1;i<n-1;i++){const p=P[i],z=W(i),g=m%2,q=z*(g?.25:.36);if(q<.7)break;d+=Math.hypot(p[0]-x0,p[1]-y0);x0=p[0];y0=p[1];if(d<z*.6)continue;d=0;m++;const k=(g?.24:.62)*s,X=p[0]-Math.sin(p[2])*z*k,Y=p[1]+Math.cos(p[2])*z*k;V.push([X,Y,q,p[2]])}
   /* une couleur, un seul tracé pour tout le bras */const e=(u,f,h,col,q0)=>{c.fillStyle=col;c.beginPath();for(const [X,Y,q,a] of V){if(q<=(q0||0))continue;const x=X+L[0]*q*u,y=Y+L[1]*q*u;c.moveTo(x+Math.cos(a)*q*f,y+Math.sin(a)*q*f);c.ellipse(x,y,q*f,q*h,a,0,TAU)}c.fill()};
    e(-.34,1.2,1.02,T(r,v-.24));e(0,1.12,.94,T(r,v+.08));e(.16,.92,.74,T(r,v+.24));e(.36,.62,.46,T(r,v+.4),1.6);e(.02,.5,.38,o.lueS?T('lum',.4+.3*o.lueS):T(r,v-.22));e(-.12,.34,.22,o.lueS?T('lum',.8,o.lueS):T(r,v+.06),2.6)}
  /* reflets mouillés : des virgules effilées, posées sur le dos */
  if(o.mou!==0&&!gros){c.fillStyle=T(r,1,.7);c.beginPath();for(let i=1;i<n-3;i+=5){if(W(i)<1.6)break;/* jamais sur les ventouses */if(o.suc&&w>2.4&&(-Math.sin(P[i][2])*L[0]+Math.cos(P[i][2])*L[1])*o.suc>0)continue;const f=(j,k)=>{const p=P[j],nx=-Math.sin(p[2]),ny=Math.cos(p[2]),d=nx*L[0]+ny*L[1]>0?1:-1;return[p[0]+nx*W(j)*k*d,p[1]+ny*W(j)*k*d]},A=f(i,.66),B=f(i+1,.78),C=f(i+2,.64),D=f(i+1,.54);c.moveTo(...A);c.quadraticCurveTo(...B,...C);c.quadraticCurveTo(...D,...A)}c.fill()}
  return P}
/* la racine d'un tentacule : LB.racine (shared), dans les couleurs du chapitre. o.rac : rampe de la peau d'où il sort, vr : sa clarté ; sans rac, il sort de la chair de l'Umbryn ; col : base élargie, ou resserrée si négatif */
const racine=(c,x,y,a,w,o)=>{const r=o.rac||'ombre',u=o.v==null?.4:o.v,v=o.vr==null?u-.05:o.vr;LB.racine(c,x,y,a,w,(d,al)=>T(r,v+d,al),(d,al)=>T('ombre',Math.max(0,u+d),al),!o.rac)};
const tent=(c,x,y,a,l,w,o)=>{const P=chaineT(x,y,a,l,o);if(o.rac===0||l<w*2.5)return ruban(c,P,w,o);ruban(c,P,w,{...o,nait:o.col||.2,pas:l/(P.length-1)});racine(c,x,y,P[0][2],w*(1+(o.col||.12))+(o.min||.5),o);return P};
/* un trait qui part plein et finit en pointe : veines, mèches. deb : il part aussi en pointe */
const effile=(c,L,w,col,deb)=>{const S=[L[0]],n=L.length-1;for(let i=1;i<n;i++){const m=q=>[(L[i][0]+q[0])/2,(L[i][1]+q[1])/2],a=i>1?m(L[i-1]):L[0],b=i<n-1?m(L[i+1]):L[n];for(let j=1;j<6;j++){const k=j/5,p=1-k;S.push([p*p*a[0]+2*p*k*L[i][0]+k*k*b[0],p*p*a[1]+2*p*k*L[i][1]+k*k*b[1]])}}if(n<2)S.push(L[1]);
  const N=S.length-1,A=[],B=[];S.forEach((p,i)=>{const e=S[Math.min(N,i+1)],b=S[Math.max(0,i-1)],l=Math.hypot(e[0]-b[0],e[1]-b[1])||1,z=w/2*Math.pow(1-i/N,.7)*(deb?Math.min(1,Math.sqrt(.02+i/N/deb)):1);A.push([p[0]-(e[1]-b[1])/l*z,p[1]+(e[0]-b[0])/l*z]);B.push([p[0]+(e[1]-b[1])/l*z,p[1]-(e[0]-b[0])/l*z])});poly(c,[...A,...B.reverse()],col)};
/* œil étranger : paupière de chair, iris violet, pupille en fente ; ou 0 à 1, rx,ry regard */
/* œil : celui de la porte (LB.oeil), en petit, sa pupille en fente. Deux pièces cuites à la première ouverture : le globe et ses veines ; l'iris, qui suit le regard. La cornée ne bouge pas. ou : ouverture ; rx, ry : regard */
/* q : grain de la pièce, plus fin pour un œil peint en grand (derrière la porte), sinon l'iris est flou */
const OE={},oeC=(c,n,q,x,y,f)=>{let L=OE[n+q];if(!L||!L.width)L=OE[n+q]=cale(26*q,26*q,13*q,13*q,g=>{g.scale(.3*q,.3*q);f(g)});c.save();c.translate(x,y);c.scale(1/q,1/q);pose(c,L);c.restore()};
function oeil(c,x,y,s,ou,rx,ry,a,o){c.save();c.translate(x,y);c.rotate(a||0);c.scale(s,s);const h=7.6*ou,am=(e,k)=>{const q=h*k;c.beginPath();c.moveTo(-10.5-e,.2);c.bezierCurveTo(-5.5,-q-e*1.25,4.5,-q*1.06-e*1.25,10.5+e,-.3);c.bezierCurveTo(5.5,q*.94+e,-4.5,q*1.04+e,-10.5-e,.2)};
  /* l'orbite en creux, puis les deux paupières : ourlet épais, dos éclairé */c.fillStyle=T('ombre',.06);c.beginPath();c.ellipse(0,0,13.4,10.8,0,0,TAU);c.fill();c.fillStyle=T('ombre',.2);am(2.6,1);c.fill();ligne(c,[[-11.5,-2],[-6,-3.4-h*.82],[3.5,-3.6-h*.84],[10.8,-2.3]],T('ombre',.6,.9),1.1);ligne(c,[[-8,2.6+h*.6],[0,3.2+h*.8],[8,2.3+h*.6]],T('ombre',.4,.7),.8);c.fillStyle=T('ombre',.02);am(.9,1);c.fill();
  if(h>.4){c.save();am(0,1);c.clip();const X=rx*4,Y=ry*2,q=s>2?5:1.5;oeC(c,'g',q,0,0,g=>LB.oeil.globe(g,0,0,34,{tons:['#f6eefc','#d9c8ea','#9a7cc0','#3a2460']}));oeC(c,'i',q,X,Y,g=>{LB.oeil.iris(g,0,0,20,T);{const z=g.createRadialGradient(0,4,3,0,4,17);z.addColorStop(0,T('lum',.95,.75));z.addColorStop(1,T('lum',.6,0));g.fillStyle=z;g.beginPath();g.arc(0,0,18,0,TAU);g.fill()}LB.oeil.fente(g,0,0,20,6,T)});
    /* l'ombre de la paupière sur le globe */c.strokeStyle='rgba(10,3,26,.26)';for(const w of [3.6,1.6]){c.lineWidth=w;am(0,1);c.stroke()}c.save();c.scale(.3,.3);LB.oeil.mouille(c,X*1.4,Y*1.4,34,Math.min(1,ou*1.4));c.restore();c.restore();ligne(c,[[-6.5,h*.62],[0,h*.77],[6,h*.58]],T('ombre',.95,.6*Math.min(1,ou)),.55)}
  c.restore()}
const cligne=(t,P,d)=>{const u=((t+d)%P)/.2;return u<1?1-Math.sin(Math.PI*u):1};
/* geste rare : 0, monte à 1 et revient, tous les P s à partir de d, pendant l s */
const tic=(t,P,d,l)=>{const u=((t-d)%P+P)%P/l;return u<1?Math.sin(Math.PI*u)**2:0};
/* éclat d'obsidienne : facettes franches ; L contour, m sommet intérieur */
function eclat(c,L,m,v,o){o=o||{};const n=L.length,lx=-.62,ly=-.78,r=o.r||'obs';for(let i=0;i<n;i++){const a=L[i],b=L[(i+1)%n],ex=b[0]-a[0],ey=b[1]-a[1],l=Math.hypot(ex,ey)||1;let nx=ey/l,ny=-ex/l;const q=[(a[0]+b[0])/2-m[0],(a[1]+b[1])/2-m[1]];if(nx*q[0]+ny*q[1]<0){nx=-nx;ny=-ny}const d=nx*lx+ny*ly,k=(d>0?.16+.4*d*d:.1*d)*(o.ct==null?1:o.ct);const col=T(r,cl(v+k+((i*7)%5-2)*.018));c.fillStyle=col;c.strokeStyle=col;c.lineWidth=.6;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(m[0],m[1]);c.closePath();c.fill();c.stroke();
    if(d>.25){c.strokeStyle=T(r,Math.min(1,v+.5*(o.ct||1)),.55+.45*d);c.lineWidth=o.ar||1.2;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}}
  /* reflet de verre */if(o.ref!==0){const a=L[0],b=L[1];c.fillStyle=T(r,.9,.32);c.beginPath();c.moveTo(lp(a[0],m[0],.25),lp(a[1],m[1],.25));c.lineTo(lp(b[0],m[0],.35),lp(b[1],m[1],.35));c.lineTo(lp(b[0],m[0],.6),lp(b[1],m[1],.6));c.closePath();c.fill()}}
/* blessure : fêlure sombre où luit l'Umbryn */
const fis=(c,L,w,k)=>k===0?brise(c,L,T('ombre',0),w||2.4):BL.fente(c,L,(w||2.4)*.95);
/* chaîne le long d'une courbe de Bézier, s taille d'un maillon */
function chaine(c,L,s,n,v){v=v||.45;for(let i=0;i<n;i++){const u=(i+.5)/n,p=bz(L,u),q=bz(L,Math.min(1,u+.02)),b=bz(L,Math.max(0,u-.02)),a=Math.atan2(q[1]-b[1],q[0]-b[0]);c.save();c.translate(p[0],p[1]);c.rotate(a);const f=i%2;for(const [w,z,d] of [[s*.62,.03,0],[s*.38,v,0],[s*.12,v+.42,-s*.1]]){c.strokeStyle=T('fer',z);c.lineWidth=w;c.beginPath();c.ellipse(0,d,s*1.05,f?s*.2:s*.62,0,0,TAU);c.stroke()}c.restore()}}
/* lanterne de l'ordre, lumière violette qui bat ; k 0 (vide) à 1. (x,y) : anneau, elle pend dessous */
function lanterne(c,x,y,s,k,o){o=o||{};const t=o.t||0;c.save();c.translate(x,y);c.rotate(o.a||0);c.scale(s,s);c.translate(0,31);
  if(k>0&&o.halo!==0){lueur(c,0,1,62,.62*k)}
  const v=P('M-10.6 -9L10.6 -9L8.8 12L-8.8 12Z');if(k>0){const g=c.createRadialGradient(0,2,1,0,1,15);g.addColorStop(0,T('lum',.35+.6*k));g.addColorStop(.5,T('lum',.2+.42*k));g.addColorStop(1,T('lum',.05+.3*k));c.fillStyle=g}else c.fillStyle=T('ombre',.04);c.fill(v);
  if(k>0){const h=.8+.35*k+.06*Math.sin(t*9);for(const [w,z,q] of [[1.2,1,.72],[.6,.6,1]]){c.fillStyle=T('lum',q,Math.min(1,k*1.4));c.beginPath();c.moveTo(Math.sin(t*5)*z,10-18*h*z);c.quadraticCurveTo(6*w,10-6*z,0,11);c.quadraticCurveTo(-6*w,10-6*z,Math.sin(t*5)*z,10-18*h*z);c.fill()}}else poly(c,[[-9.6,-8],[-4,-8],[-7,10],[-8.2,10]],T('fer',.6,.3));
  /* cas 1 : le verre étoilé ; 2 : une vitre manque */if(o.cas){c.save();c.clip(v);if(o.cas>1){poly(c,[[-10,-9],[-3.500,-9],[-5.200,-2],[-3.600,2],[-6.500,6],[-9.500,1]],T('ombre',.03));ligne(c,[[-3.500,-9],[-5.200,-2],[-3.600,2],[-6.500,6],[-9.500,1]],'#fff',.9)}const I=[3,-1];for(const L of [[[9,-8]],[[1,-9]],[[9,3]],[[5,6],[4,12]],[[-3,3],[-5,11]],[[-3,-4]]])ligne(c,[I,...L],T('lum',.95,.8),.6);ligne(c,[[6.500,-5],[2,-6],[-.5,-2],[.5,2],[4,3],[6.700,.8]],T('lum',.95,.45),.5);c.restore()}
  const m=(d,w,z)=>{c.strokeStyle=T('fer',z);c.lineWidth=w;c.lineCap='round';c.stroke(P(d))};m('M-10.6 -9L-8.8 12M10.6 -9L8.8 12',1.9,.2);m('M-4.9 -9L-4.2 12.4M4.9 -9L4.2 12.4',1.2,.3);m('M-10.9 -8L-9 11.6',.8,.85);
  for(const d of ['M-14 -8.6Q-8.6 -11.6 -6.2 -17.4L6.2 -17.4Q8.6 -11.6 14 -8.6Q0 -5.6 -14 -8.6Z','M-6.8 -17Q-3 -20.6 -1.6 -26L1.6 -26Q3 -20.6 6.8 -17Q0 -15.4 -6.8 -17Z','M-10.6 11.4Q0 14.4 10.6 11.4L8 16.4Q0 18.8 -8 16.4Z']){const p=P(d);c.fillStyle=T('laiton',.42);c.fill(p);c.save();c.clip(p);c.fillStyle=T('laiton',.76);c.fillRect(-14,-27,11,46);c.fillStyle=T('laiton',.16);c.fillRect(5,-27,12,46);c.restore()}
  m('M-14 -8.6Q0 -5.4 14 -8.6',1.2,.8);c.strokeStyle=T('laiton',.6);c.lineWidth=1.9;c.beginPath();c.arc(0,-30,3.6,0,TAU);c.stroke();c.restore()}

/* ---------- mains ---------- poignet à l'origine, x vers les doigts ; on voit le dos. s=1 : pouce côté +y, s=-1 : côté -y.
   Doigts en trois phalanges, dessinés de la griffe vers la jointure ; m : matière, g : matière des griffes, L : longueur des doigts, G : griffes, ep : épaisseur */
const seg=(c,x,y,a,l,w0,w1,m,v)=>{c.save();c.translate(x,y);c.rotate(a);const up=Math.cos(a+.6)>=0?-1:1,g=(k,dy)=>{c.beginPath();c.moveTo(-w0*.55,-w0*k+dy);c.quadraticCurveTo(l*.3,-w0*k*.86+dy,l*.86,-w1*k*1.06+dy);c.quadraticCurveTo(l+w1*.8,0+dy,l*.86,w1*k*1.06+dy);c.quadraticCurveTo(l*.3,w0*k*.86+dy,-w0*.55,w0*k+dy);c.quadraticCurveTo(-w0*1.1,dy,-w0*.55,-w0*k+dy);c.fill()};
  c.fillStyle=T(m,v-.34);g(1,0);c.fillStyle=T(m,v-.04);g(.72,up*w0*.22);if(m==='chair'){/* une peau : deux touches coupées et les plis de la jointure, pas un reflet */for(const [x,d,q] of [[.12,.3,.17],[.5,.22,.12]]){c.fillStyle=T(m,v+q);c.beginPath();c.moveTo(l*x,up*w0*.34);c.quadraticCurveTo(l*(x+d*.5),up*w0*.86,l*(x+d),up*w1*.4);c.quadraticCurveTo(l*(x+d*.5),up*w0*.5,l*x,up*w0*.34);c.fill()}c.strokeStyle=T(m,v-.26,.75);c.lineWidth=.45;for(const x of [.86,.95]){c.beginPath();c.moveTo(l*x,-w1*.8);c.quadraticCurveTo(l*x+w1*.4,0,l*x,w1*.8);c.stroke()}}else{c.fillStyle=T(m,v+.2);c.beginPath();c.ellipse(l*.42,up*w0*.5,l*.42,w0*.22,0,0,TAU);c.fill();}c.restore()};
const griffe=(c,x,y,a,l,w,k,m,v)=>{c.save();c.translate(x,y);c.rotate(a);const d=(q,z)=>{c.beginPath();c.moveTo(-w*.6,-w*q);c.quadraticCurveTo(l*.5,-w*q*.9,l,k*l*.34);c.quadraticCurveTo(l*.4,w*q*.7+k*l*.06,-w*.6,w*q);c.fill()};c.fillStyle=T(m,v-.3);d(1);const up=Math.cos(a+.6)>=0?-1:1;c.translate(0,up*w*.18);c.fillStyle=T(m,v+.22);d(.5);c.restore()};
function main(c,x,y,a,s,o){const m=o.m||'peau',v=o.v==null?.6:o.v,L=o.L||1,ep=o.ep||1,G=o.G||0,f=o.f==null?.5:o.f,e=o.e==null?.5:o.e,t=o.t||0,k=o.k||1;c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);
  const doigt=(px,py,b,l,w,pl,dv)=>{const S=[[px,py,b]];for(let i=0;i<3;i++){const q=S[i],A=q[2]+pl[i];S[i]=[q[0],q[1],A];S.push([q[0]+Math.cos(A)*l[i],q[1]+Math.sin(A)*l[i],A])}const z=S[3];if(G)griffe(c,z[0],z[1],z[2]+Math.sign(pl[2]||1)*.1,G,w*.72,Math.sign(pl[2]||1),o.g||'corne',.62);for(let i=2;i>=0;i--)seg(c,S[i][0],S[i][1],S[i][2],l[i],w*(1-i*.13),w*(.86-i*.12),m,v+dv-.03*i)};
  /* pouce sous la paume */doigt(4,s*6*ep,s*(.75+.35*e),[8*L,7*L,5*L],3*ep,[0,-s*.25*f,-s*.35*f],-.08);
  const D=[[16,-6.4*s,.86,2.5],[18.4,-2.3*s,1,2.8],[18.6,2.2*s,1.04,2.9],[16.6,6.4*s,.94,2.8]];
  for(let i=0;i<4;i++){const [X,Y,l,w]=D[i],q=f+.07*Math.sin(t*1.2-i*.7)*(o.vie==null?1:o.vie),r=(i-1.5)*s*(.06+.17*e);doigt(X,Y,r,[9.4*l*L,7.4*l*L,5.6*l*L],w*ep,[s*.2*q,s*.8*q,s*.75*q],-.05+.03*i)}
  /* o.dos : un dos déjà peint, à l'échelle 2.3 */if(o.dos){pose(c,o.dos,0,0,0,1/2.3,ep/2.3);c.restore();return}
  /* dos : un os par doigt */const p='M-7 -5.6Q4 -9.4 16 -9Q21 -6 21.4 0Q21 7 16.6 9Q4 9.4 -7 5.6Q-9 0 -7 -5.6Z';c.save();c.scale(1,ep);piece(c,p,v,{r:m,w:1.5,n:4,t:.3,e:1});for(let i=0;i<4;i++){const y=D[i][1]*.96;c.strokeStyle=T(m,v-.34,.6);c.lineWidth=1.1;c.beginPath();c.moveTo(1,(y+1.9)*.55);c.lineTo(13.5,y+1.9);c.stroke();c.fillStyle=T(m,v+.26,.8);c.beginPath();c.ellipse(16.6,y-.5,2.1,1.7,0,0,TAU);c.fill()}c.restore();c.restore()}
/* poing fermé autour d'une anse ou d'une chaîne qui pend : axe du poignet x, la prise est en (11,0) */
function poing(c,x,y,a,s,o){const m=o.m||'peau',v=o.v==null?.6:o.v,k=o.k||1,G=o.G||0;c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);
  piece(c,'M-7 -5.6Q2 -9 11 -8.6Q17 -7 17 0Q17 7 11 8.6Q2 9 -7 5.6Q-9 0 -7 -5.6Z',v,{r:m,w:1.5,n:4,t:.3,e:1});
  for(let i=0;i<4;i++){const Y=(-6.2+i*4.1)*s;if(G)griffe(c,11,Y,Math.PI-.1*s,G*.5,1.7,s,o.g||'corne',.62);seg(c,13.4,Y,Math.PI*.94*1,6.4,2.4,2,m,v-.1);c.fillStyle=T(m,v-.32);c.beginPath();c.ellipse(13.6,Y,3.6,2.3,0,0,TAU);c.fill();c.fillStyle=T(m,v+.1);c.beginPath();c.ellipse(13.2,Y-.4,2.9,1.8,0,0,TAU);c.fill();c.fillStyle=T(m,v+.32,.8);c.beginPath();c.ellipse(12.4,Y-.8,1.5,.8,0,0,TAU);c.fill()}
  seg(c,1,6.6*s,-.35*s,9,2.8,2.3,m,v+.04);c.restore()}
/* coude d'un bras à deux os : pli +1 ou -1 */
const coude=(S,H,a,b,pli)=>{const dx=H[0]-S[0],dy=H[1]-S[1],d=Math.max(.01,Math.min(a+b-.5,Math.hypot(dx,dy))),q=Math.acos(cl((a*a+d*d-b*b)/(2*a*d)*.5+.5)*2-1),g=Math.atan2(dy,dx)+pli*q;return[S[0]+Math.cos(g)*a,S[1]+Math.sin(g)*a]};
const osP=(A,Z,wa,wm,wz)=>{const l=Math.hypot(Z[0]-A[0],Z[1]-A[1])||1,u=[(Z[0]-A[0])/l,(Z[1]-A[1])/l],n=[-u[1],u[0]],at=(k,w)=>[A[0]+u[0]*l*k+n[0]*w,A[1]+u[1]*l*k+n[1]*w],f=q=>q[0].toFixed(1)+' '+q[1].toFixed(1);return{at,d:`M${f(at(0,wa))}Q${f(at(.4,wm*1.12))} ${f(at(1,wz))}L${f(at(1,-wz))}Q${f(at(.4,-wm*1.12))} ${f(at(0,-wa))}Z`}};
return{R,T,P,piece,cale,faisceau,pose,bz,mel,rang,etoffe,orPlis,galon,rivet,clous,sangle,plaq,fen,lueur,chaineT,ruban,racine,tent,effile,oeil,cligne,tic,fis,eclat,chaine,lanterne,seg,griffe,main,poing,coude,osP,TAU,cl,ez,lp,rn,lg,poly,B,lisse,ligne,brise}})();
