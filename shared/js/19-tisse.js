/* ---------- LB.tisse : un emblème tissé dans son étoffe (règle de Kevin, 26 déc. 2026 : jamais posé dessus) ----------
   LB.tisse(c, E, f, o) : E le dessin à plat, f(x, y) -> [X, Y, l] sa place dans l'étoffe et la lumière qu'elle a là (0 : son ton moyen, - à l'ombre, + au jour).
     Le fil a sa largeur dans l'étoffe : il plie, se pince et change de ton avec elle.
   E = {l:[[points, fermé]...], p:[points...]} : traits et aplats. Un même objet garde sa découpe, le déclarer une fois.
   o : w largeur du fil, ton(l) sa couleur (fonction déclarée une fois, ses tons sont gardés), aplat(l) celle des aplats, creux le bord où il s'enfonce (couleur ou rien), points les points de broderie (couleur ou rien), pas longueur d'un segment, cran écart entre deux tons.
   LB.tisse.pli(u) -> [lumière, relief] d'un pli, u de 0 à 1 d'une arête à l'autre.
   LB.tisse.etoffe(c, E, S, o) : sur une étoffe à plis du kit (S rendu par etoffe()) ; o.u place en largeur (0 à 1), o.y hauteur du centre, o.relief creux des plis.
   Le signe des Veilleurs : LB.signe, plus bas. */
LB.tisse=(()=>{
const DEC=new WeakMap(),TON=new WeakMap(),CRAN=.05,cl=v=>v<0?0:v>1?1:v;
const ton=(f,k,z)=>{let m=TON.get(f);if(!m)TON.set(f,m=new Map());let v=m.get(k);if(v==null)m.set(k,v=f(k*z));return v};
/* un trait découpé : à chaque pas, ses deux bords, à plat ; coins en onglet */
const bande=(P,ferme,w,pas)=>{const n=P.length,S=[],h=w/2,seg=i=>{const a=P[(i+n)%n],b=P[(i+1+n)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l,l]},m=ferme?n:n-1;
  const coin=i=>{const p=P[i%n],b=ferme||i<m?seg(i%n):seg(m-1),a=ferme||i>0?seg(i-1):b,x=-a[1]-b[1],y=a[0]+b[0],q=x*x+y*y||1,k=Math.min(1.7,2/Math.sqrt(q))/Math.sqrt(q);return[p,x*k*h,y*k*h]};
  for(let i=0;i<m;i++){const a=coin(i),b=coin(i+1),k=Math.max(1,Math.ceil(seg(i)[2]/pas));for(let j=i?1:0;j<=k;j++){const u=j/k,x=a[0][0]+(b[0][0]-a[0][0])*u,y=a[0][1]+(b[0][1]-a[0][1])*u,p=j===k?b:j?null:a,s=seg(i),X=p?p[1]:-s[1]*h,Y=p?p[2]:s[0]*h;S.push([x+X,y+Y,x-X,y-Y])}}return S};
const plat=(P,pas)=>{const S=[];P.forEach((a,i)=>{const b=P[(i+1)%P.length],k=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/pas));for(let j=0;j<k;j++)S.push([a[0]+(b[0]-a[0])*j/k,a[1]+(b[1]-a[1])*j/k])});return S};
const decoupe=(E,w,pas)=>{let m=DEC.get(E);if(!m)DEC.set(E,m={});const k=w+'|'+pas;return m[k]||(m[k]={l:(E.l||[]).map(([P,f])=>bande(P,f,w,pas)),p:(E.p||[]).map(P=>plat(P,pas))})};
const suit=(c,P)=>{c.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length;i++)c.lineTo(P[i][0],P[i][1])};
function tisse(c,E,f,o){const D=decoupe(E,o.w,o.pas||1.3),R=new Map(),z=o.cran||CRAN;c.save();c.lineJoin='round';c.lineCap='butt';
  const L=D.l.map(S=>S.map(s=>[f(s[0],s[1]),f(s[2],s[3])]));
  if(o.creux){c.strokeStyle=o.creux;c.lineWidth=o.w*.5;c.beginPath();for(const S of L){suit(c,S.map(s=>s[0]));suit(c,S.map(s=>s[1]))}c.stroke()}
  /* les morceaux de même ton se peignent ensemble */
  for(const S of L)for(let i=0,k0=null,a=0;i<S.length;i++){const k=i<S.length-1?Math.round((S[i][0][2]+S[i][1][2]+S[i+1][0][2]+S[i+1][1][2])/4/z):null;if(k===k0&&k!==null)continue;if(k0!==null){let q=R.get(k0);if(!q)R.set(k0,q=[]);const M=S.slice(a,i+1);/* il mord un peu sur le précédent : pas de jour entre deux tons */if(a){const e=S[a-1],g=S[a],m=j=>[g[j][0]+(e[j][0]-g[j][0])*.14,g[j][1]+(e[j][1]-g[j][1])*.14];M.unshift([m(0),m(1)])}q.push(M.map(s=>s[0]).concat(M.map(s=>s[1]).reverse()))}k0=k;a=i}
  for(const [k,q] of R){c.fillStyle=ton(o.ton,k,z);c.beginPath();for(const M of q)suit(c,M);c.fill()}
  for(const P of D.p){let l=0;const M=P.map(p=>{const q=f(p[0],p[1]);l+=q[2];return q});c.fillStyle=ton(o.aplat||o.ton,Math.round(l/M.length/z),z);c.beginPath();suit(c,M);c.fill()}
  if(o.points){c.strokeStyle=o.points;c.lineWidth=o.w*.36;c.setLineDash([o.w*.55,o.w*.42]);c.beginPath();for(const S of L)suit(c,S.map(([a,b])=>[(a[0]+b[0])/2,(a[1]+b[1])/2]));c.stroke()}
  c.restore()}
tisse.pli=u=>[u<.32?.17:u<.68?.02:-.2,Math.cos(u*6.283)];
/* L familles de courbes, U bords des plis, V leur ton : ce que rend etoffe() des kits */
tisse.etoffe=(c,E,S,o)=>{const {L,U,V}=S,n=L.length-1,moy=V.reduce((a,b)=>a+b,0)/V.length,rel=o.relief==null?.7:o.relief,
  at=(u,k)=>{const i=Math.max(0,Math.min(n-1,u*n|0)),z=u*n-i,q=1-k,B=[q*q*q,3*q*q*k,3*q*k*k,k*k*k];let x=0,y=0;for(let j=0;j<4;j++){x+=B[j]*(L[i][j][0]+(L[i+1][j][0]-L[i][j][0])*z);y+=B[j]*(L[i][j][1]+(L[i+1][j][1]-L[i][j][1])*z)}return[x,y]},
  haut=y=>{let a=0,b=1;for(let i=0;i<18;i++){const m=(a+b)/2;at(o.u,m)[1]<y?a=m:b=m}return a},k0=haut(o.y),A=at(0,k0),Z=at(1,k0),l=Math.hypot(Z[0]-A[0],Z[1]-A[1])||1;
  tisse(c,E,(x,y)=>{const u=cl(o.u+x*(o.s||1)/l),k=haut(o.y+y*(o.s||1)),p=at(u,k);let i=0;while(i<V.length-1&&u>U[i+1])i++;const [d,r]=tisse.pli((u-U[i])/(U[i+1]-U[i]));return[p[0],p[1]+r*rel,V[i]-moy+d]},o)};
return tisse})();
/* ---------- LB.signe : le signe des Veilleurs, un seul dessin pour tout le jeu (Kevin, 28 déc. 2026 : « Prend celui du tabard de Vharos ») ----------
   Une lanterne : cinq côtés, la flamme au milieu. Jamais recopiée ; chaque matière a sa façon de la porter. k : l'échelle (1 : 12 de large, 19 de haut), l'origine au milieu.
   P les cinq coins, F la flamme.
   Tissé, brodé : .de(k, y) -> le dessin que LB.tisse attend, descendu de y ; brodé = avec o.points.
   Forgé : .forge(c, x, y, k, T, o) en relief sur une pièce de métal, chaque barre à deux pans ; T(v) la couleur du métal, o.v son ton, o.e la demi-largeur des barres.
   Gravé : .grave(c, x, y, k, T, o) en creux dans la pierre ou le fer, une rigole en V ; T(v) la couleur de la matière, o.v son ton, o.e la demi-largeur, o.flamme : la flamme seule.
   .trace(c, k) le tracé nu, pour un burin qui a déjà sa façon. */
LB.signe=(()=>{const P=[[-4.5,7],[-6,-5],[0,-12],[6,-5],[4.5,7]],F=[[0,-4],[0,3]],JO=[-.55,-.83],MEM=new Map(),cl=v=>v<0?0:v>1?1:v;
const de=(k,y)=>{y=y||0;const q=k+'|'+y;let m=MEM.get(q);if(!m){const f=L=>L.map(p=>[p[0]*k,p[1]*k+y]);MEM.set(q,m={l:[[f(P),1],[f(F),0]]})}return m};
/* les cinq coins écartés de d (en onglet) : + dehors, - dedans */
const ecart=d=>P.map((p,i)=>{const n=j=>{const a=P[(j+5)%5],b=P[(j+6)%5],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[1]-a[1])/l,(a[0]-b[0])/l]},a=n(i-1),b=n(i),z=d/(1+a[0]*b[0]+a[1]*b[1]);return[p[0]+(a[0]+b[0])*z,p[1]+(a[1]+b[1])*z]});
const pan=(c,L,t)=>{c.fillStyle=t;c.beginPath();L.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.fill()};
/* chaque côté : ses deux bords, et comme il regarde la lumière (1 : en face) */
const tour=(D,I,f)=>{for(let i=0;i<5;i++){const j=(i+1)%5,a=P[i],b=P[j],l=Math.hypot(b[0]-a[0],b[1]-a[1]);f([D[i],D[j]],[I[i],I[j]],[a,b],((b[1]-a[1])*JO[0]+(a[0]-b[0])*JO[1])/l)}};
const lame=(e,h)=>[[-e,F[0][1]],[0,F[0][1]-h],[e,F[0][1]],[e,F[1][1]],[0,F[1][1]+h],[-e,F[1][1]]];
function forge(c,x,y,k,T,o){o=o||{};const v=o.v==null?.56:o.v,e=o.e||1.45,D=ecart(e),I=ecart(-e),L=lame(e*.72,1.2);c.save();c.translate(x,y);c.scale(k,k);
  /* son ombre sur la pièce, puis les deux pans de chaque barre */c.save();c.translate(.95,1.55);tour(D,I,(d,i)=>pan(c,[d[0],d[1],i[1],i[0]],T(.03,.75)));pan(c,L,T(.03,.7));c.restore();
  tour(D,I,(d,i,m,q)=>{pan(c,[d[0],d[1],m[1],m[0]],T(cl(v+q*.36)));pan(c,[m[0],m[1],i[1],i[0]],T(cl(v-q*.3)))});pan(c,[L[0],L[1],L[4],L[5]],T(cl(v+.26)));pan(c,[L[1],L[2],L[3],L[4]],T(cl(v-.2)));c.restore()}
function grave(c,x,y,k,T,o){o=o||{};const v=o.v==null?.3:o.v,e=o.e||1.3,L=lame(e*.8,.9);c.save();c.translate(x,y);c.scale(k,k);
  /* le pan tourné vers la lumière la prend, l'autre reste dans l'ombre ; la lèvre du bas accroche un peu de jour */if(!o.flamme){const D=ecart(e),I=ecart(-e);tour(D,I,(d,i,m,q)=>{pan(c,[d[0],d[1],m[1],m[0]],T(cl(v-.16-q*.3)));pan(c,[m[0],m[1],i[1],i[0]],T(cl(v-.16+q*.3)))});
    const l=ecart(e+.45);tour(l,D,(a,b,m,q)=>{if(q<-.3)pan(c,[a[0],a[1],b[1],b[0]],T(cl(v+.42),.85))})}
  pan(c,[L[0],L[1],L[4],L[5]],T(cl(v-.27)));pan(c,[L[1],L[2],L[3],L[4]],T(cl(v+.14)));c.restore()}
const trace=(c,k)=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0]*k,p[1]*k):c.moveTo(p[0]*k,p[1]*k));c.closePath();c.moveTo(F[0][0]*k,F[0][1]*k);c.lineTo(F[1][0]*k,F[1][1]*k)};
return{P,F,de,forge,grave,trace}})();
