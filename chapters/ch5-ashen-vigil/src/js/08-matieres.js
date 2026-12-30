/* ---------- matières du chapitre : outils de peinture et toiles de travail ----------
   Les dessins viennent des planches validées du C5 (docs/planches/src-c5-*), repris tels quels : mêmes noms, une seule portée pour tout le chapitre. */
/* pixels bruts de l'écran, ailes comprises (LB.ailes décale le monde sur l'arène) : à prendre dès qu'on peint à part puis qu'on recolle */
const LW=c=>LB.ailes.rw(c.canvas),RAW=c=>LB.ailes.raw(c),MC=c=>{const m=c.getTransform();if(c.canvas.id==='c')m.e+=(LB.ailes.E||0)*c.canvas.width/960;return m};
/* toiles de travail à la taille de l'écran, partagées par numéro, rendues dès que plus personne ne s'en sert */
let TOILES5=[];LB.mem.set('toiles5',{uses:[],free(){TOILES5.forEach(LB.mem.zero);TOILES5=[]}});
const toile5=(i,c,q)=>{LB.mem.use('toiles5');const e=TOILES5[i]||(TOILES5[i]=LB.mem.watch(document.createElement('canvas'))),w=Math.ceil(LW(c)/(q||1)),h=Math.ceil(c.canvas.height/(q||1)),x=e.getContext('2d');
  if(e.width!==w||e.height!==h){e.width=w;e.height=h}else x.reset?x.reset():(e.width=w);return x};
/* ne travailler que là où il y a quelque chose : [x0, y0, x1, y1] du plan, m sa transformation, q le rapport de la toile */
const borne5=(x,m,B,q)=>{q=q||1;x.setTransform(1,0,0,1,0,0);x.beginPath();x.rect(Math.floor((B[0]*m.a+m.e)/q),Math.floor((B[1]*m.d+m.f)/q),Math.ceil((B[2]-B[0])*m.a/q)+1,Math.ceil((B[3]-B[1])*m.d/q)+1);x.clip();return x};
/* dessins cuits à leur premier usage et rendus au changement d'écran. ens5(nom, écrans) = un ensemble de LB.mem ;
   .cuve(recettes, Q) : Q.x se cuit quand on le lit ; Q.jette('x y') rend ces pièces, refaites si on les relit ; .oubli(f) : f vide un cache lié */
/* préparation sous un texte : un dessin à blanc est rejoué, une pièce de plus à chaque fois (LB.prep.point) ; une pièce demandée par une autre se cuit avec elle */
const PIECE5={oui:false,n:0,fait(f){if(this.oui&&!this.n)LB.prep.point();this.n++;try{return f()}finally{this.n--}},une(f){this.oui=true;try{f()}finally{this.oui=false;this.n=0}},
  /* un très grand dessin en plusieurs temps : g(c) rend un itérateur, un yield par temps ; hors d'une préparation, tout d'un trait */
  suite(cuire,g){let it;const L=cuire(c=>{it=g(c);it.next()});L.suite=it;return L},
  finit(L){while(L&&L.suite){if(this.oui&&!this.n)LB.prep.point();this.n++;try{if(L.suite.next().done)L.suite=null}finally{this.n--}LB.prep.peint(L)}return L}};
const ens5=(nom,uses)=>{const F=[],use=()=>LB.mem.use(nom),rend=v=>{if(!v||typeof v!=='object')return;if(v.getContext)LB.mem.zero(v);else Object.values(v).forEach(rend)};LB.mem.set(nom,{uses,free(){for(const f of F)f()}});
  return{use,oubli(f){F.push(f)},
    cuve(REC,Q,sous){let C={};Q=Q||{};F.push(()=>{for(const k in C)rend(C[k]);C={}});for(const k in REC)Object.defineProperty(Q,k,{get(){use();const L=C[k]||(C[k]=PIECE5.fait(sous?()=>sous(REC[k]):REC[k]));return L.suite?PIECE5.finit(L):L}});Object.defineProperties(Q,{cuit:{value:k=>!!C[k]},jette:{value:n=>{for(const k of n.split(' ')){rend(C[k]);delete C[k]}}}});return Q}}};
const GEANT5=ens5('c5-geant',['p1','p2','p3']),ARGENTE5=ens5('c5-argente',['p1','p2','p3']),CRYPTE5=ens5('c5-crypte',['p1','outro']),UNI5=ens5('c5-cendre-argent',['p3']),CHAMBRE5=ens5('c5-chambre',['p3']);
/* cuit d'avance, une pièce par appel ; rend false quand tout l'est. L : [[Q, 'a b c'], ...] */
const devance5=L=>{for(const [Q,k] of L)for(const n of k.split(' '))if(!Q.cuit(n)){Q[n];return true}return false};
/* outils du kit commun (kit4 des planches) : tons, tracés souples ou brisés, rangs de pierres */
const K4=(()=>{
const D=LB.da,V=LB.vol,{TAU,cl,ez,lp,rn,lg,poly,brush:B}=D,{ramp,css,mx}=V;
const R={
  pierre:['#071229','#10244a','#1d3d6b','#356391','#5f96b8','#a3cfdc','#e8f5ee'],
  chaud:['#3a1c12','#8a4a20','#d98a38','#ffc768','#fff0c0']};
const T=(r,v,a)=>css(ramp(R[r],v),a==null?1:a);
const {lisse}=LB.vol.trace;
const ligne=(c,P,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';lisse(c,P);c.stroke()};
const brise=(c,P,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()};
const {forme}=LB.vol.trace;
/* rangs de pierres dans une forme : ton par bloc (vf(x,y) de 0 à 1), arête claire dessus, joint sombre, éclats, touches */
function rangs(c,p,b,hh,sw,vf,seed,o){o=o||{};const r=rn(seed),rr=o.r||'pierre',J=o.j||1.4;c.save();if(p)c.clip(p);c.fillStyle=T(rr,o.joint==null?.06:o.joint);c.fillRect(b[0],b[1],b[2],b[3]);
  for(let y=b[1]-r()*hh*.4;y<b[1]+b[3];){const h=hh*(.84+r()*.32);for(let x=b[0]-r()*sw;x<b[0]+b[2];){const w=sw*(.6+r()*.8),m=x+w/2,v=vf(m,y+h/2)+(r()-.5)*(o.bruit==null?.1:o.bruit),j=J/2;
      const q=[[x+j,y+j+r()],[x+w-j,y+j+r()],[x+w-j-r(),y+h-j],[x+j+r(),y+h-j]];if(o.creux){/* le joint est un creux de la même pierre, pas un trait */c.fillStyle=T(rr,Math.max(.02,v-o.creux));c.fillRect(x,y,w+.5,h+.5)}poly(c,q,T(rr,v));
      c.fillStyle=T(rr,v+.2,.75);c.fillRect(x+j+1,y+j+.3,w-J-2,J*.8);if(r()<.6){c.fillStyle=T(rr,v-.12,.6);c.fillRect(x+j+1,y+h-J*1.6,w-J-2,J)}
      if(r()<.35){const u=x+w*(.2+r()*.5);c.fillStyle=T(rr,v+(r()<.5?.12:-.12),.6);poly(c,[[u,y+h*.35],[u+w*.24,y+h*.3],[u+w*.18,y+h*.6],[u-2,y+h*.62]],c.fillStyle)}
      x+=w}y+=h}
  B(c,null,b,Math.round(b[2]*b[3]/900),T(rr,.95,o.touche==null?.13:o.touche),seed*3+1,o.an==null?-.2:o.an,hh*.9,hh*.13);B(c,null,b,Math.round(b[2]*b[3]/800),T(rr,0,.075),seed*5+1,o.an==null?-.2:o.an,hh*1.1,hh*.2);c.restore()}
return{R,T,D,V,TAU,cl,ez,lp,rn,lg,poly,B,css,ramp,mx,lisse,ligne,brise,forme,rangs}})();
/* ================= C5 · kit des planches (Ashen Vigil) =================
   Même méthode que le C4 (kit4.js, repris tel quel) : une rampe par matière, plans nets, arête claire côté source, touches dans la forme.
   La cendre : gris neutre à ombres chaudes, mate, sans facette brillante. Seul le Lumen (rampe argent) brille. */
const K5=(()=>{
const {TAU,cl,ez,lp,rn,lg,poly,brush:B}=LB.da,{ramp,css}=LB.vol,{lisse,ligne,brise,forme}=K4;
const R={
  cendre:LB.vol.R5.cendre,
  suie:LB.vol.R5.suie,
  argent:['#2b2e35','#596069','#8f979f','#c9ced3','#eef1f3','#ffffff'],
  acier:LB.vol.R5.acier,
  fer:LB.vol.R5.fer,
  rouille:['#150e0d','#2f1f1b','#4c332b','#6b4b3e','#8f6d5c','#b89a88'],
  bois:['#110d0c','#241b18','#3d2f29','#5b4a41','#7f6c60','#a89689','#cfc2b5'],
  drap:['#101114','#1f2126','#373a40','#5a5d64','#868a8f','#b7b9ba','#e4e4e2'],
  lin:['#2c2826','#544e49','#857d74','#b3aa9d','#d9d1c3','#f2ece0'],
  cuir:['#120d0e','#271c1b','#433230','#66504a','#947a6e','#bfa798'],
  laiton:['#1a1512','#3b322a','#655747','#92826a','#bfb093','#e8dec6'],
  peau:['#2d2223','#5c4844','#927268','#bd9b8b','#dcc0ae','#f3e2d4'],
  poil:['#4b484e','#7d7a80','#acaaad','#d5d3d2','#f4f2ee','#ffffff'],
  pierre:LB.vol.R5.pierre};
const T=(r,v,a)=>css(ramp(R[r],v),a==null?1:a),P=d=>typeof d==='string'?new Path2D(d):d;
/* touches d'une pièce : celles de LB.da.brush, tracées par lots de même force et même largeur (un bras vivant en compte deux mille par image) */
function touches(c,b,n,col,seed,an,len,w,lots){const r=rn(seed),G=lots||(n<10?2:4),L=[];for(let i=0;i<n;i++){const x=b[0]+r()*b[2],y=b[1]+r()*b[3],l=len*(.4+r()),a=an+(r()-.5)*.5,al=.25+r()*.75,la=w*(.4+r()),g=L[i%G]=L[i%G]||{p:new Path2D(),al,la},dx=Math.cos(a)*l,dy=Math.sin(a)*l;g.p.moveTo(x,y);g.p.quadraticCurveTo(x+dx*.5+(r()-.5)*5,y+dy*.5,x+dx,y+dy)}
  const ga=c.globalAlpha;c.lineCap='round';c.strokeStyle=col;for(const g of L){c.globalAlpha=ga*g.al;c.lineWidth=g.la;c.stroke(g.p)}c.globalAlpha=ga}
/* pièce peinte : ton d'ombre, couches de plus en plus claires vers la source (en haut à gauche), arêtes, touches */
function piece(c,d,bb,v,o){o=o||{};const p=P(d),r=o.r||'cendre',n=o.n||4,s=o.w||Math.min(bb[2],bb[3])*.085,f=o.far?.55:1,sx=o.sx==null?-1:o.sx,sd=(Math.abs(bb[0]*7+bb[1]*3)+301)|0;
  c.fillStyle=T(r,v-.3*f);c.fill(p);c.save();c.clip(p);for(let k=1;k<=n;k++){c.save();c.translate(sx*k*s,-k*s*.55);c.fillStyle=T(r,v-.3*f+k/n*.42*f);c.fill(p);c.restore()}
  if(o.croute)croute(c,bb,v,o);
  touches(c,bb,Math.round(bb[2]*bb[3]/190)+3,T(r,1,.09),sd,o.an==null?-1.2:o.an,15,2.2,o.lots);touches(c,bb,Math.round(bb[2]*bb[3]/220)+3,T(r,0,.2),sd+9,o.an==null?-1.05:o.an,13,2.6,o.lots);
  const big=[bb[0]-60,bb[1]-60,bb[2]+120,bb[3]+120],band=(dx,dy,col)=>{const q=new Path2D();q.rect(...big);q.addPath(p,new DOMMatrix().translate(dx,dy));c.fillStyle=col;c.fill(q,'evenodd')};
  band(sx*1.7,-1.1,T(r,v-.34*f,.8));band(-sx*1.7,1.1,T(r,Math.min(1,v+.34*f),o.ar==null?.9:o.ar));c.restore();return p}
/* cendre durcie : plaques de boue sèche, chacune son ton ; joint sombre, ou de lumière (o.jl) quand le Lumen passe dessous */
function croute(c,b,v,o){const r=rn(o.seed||5),q=o.q||17,X=Math.ceil(b[2]/q)+2,Y=Math.ceil(b[3]/q)+2,G=[];for(let j=0;j<=Y;j++){G.push([]);for(let i=0;i<=X;i++)G[j].push([b[0]+(i-1+(j%2)*.5)*q+(r()-.5)*q*.52,b[1]+(j-1)*q+(r()-.5)*q*.52])}
  for(let j=0;j<Y;j++)for(let i=0;i<X;i++){const vi=r()<(o.vide==null?.3:o.vide);const a=G[j][i],e=G[j][i+1],f=G[j+1][i+1],g=G[j+1][i],m=[(a[0]+e[0]+f[0]+g[0])/4,(a[1]+e[1]+f[1]+g[1])/4],k=.86,S=[a,e,f,g].map(z=>[m[0]+(z[0]-m[0])*k,m[1]+(z[1]-m[1])*k]);
    const jl=o.jl&&o.jl(m[0],m[1]);if(vi&&!(jl>0))continue;if(jl>0){c.strokeStyle=T('argent',.35+.65*jl,Math.min(1,.25+jl));c.lineWidth=1.1+2.3*jl}else{c.strokeStyle=T(o.r||'cendre',Math.max(0,v-.34),.5);c.lineWidth=1.2}
    c.beginPath();S.forEach((z,n)=>n?c.lineTo(z[0],z[1]):c.moveTo(z[0],z[1]));c.closePath();c.stroke();
    const d=(r()-.5);c.fillStyle=T(o.r||'cendre',d>0?Math.min(1,v+.3):Math.max(0,v-.3),.16+.5*Math.abs(d));c.fill();c.strokeStyle=T(o.r||'cendre',Math.min(1,v+.34),.3+.3*r());c.lineWidth=.9;c.beginPath();c.moveTo(...S[3]);c.lineTo(...S[0]);c.lineTo(...S[1]);c.stroke()}}
/* étoffe à plis (recette du Scribe du C4) : la famille de courbes L donne le tombé */
const bz=(r,k)=>{const q=1-k,a=q*q*q,b=3*q*q*k,d=3*q*k*k,e=k*k*k;return[a*r[0][0]+b*r[1][0]+d*r[2][0]+e*r[3][0],a*r[0][1]+b*r[1][1]+d*r[2][1]+e*r[3][1]]},mel=(a,b,u)=>a.map((p,i)=>[lp(p[0],b[i][0],u),lp(p[1],b[i][1],u)]),rang=(L,u)=>{const n=L.length-1,i=Math.min(n-1,u*n|0);return mel(L[i],L[i+1],u*n-i)};
function etoffe(c,L,n,o){const r=rn(o.seed),W=o.r||'drap',U=[0];for(let i=0;i<n;i++)U.push(U[i]+.6+r());for(let i=0;i<=n;i++)U[i]/=U[n];const N=16,V=[];
  const bd=(a,b,pt,col)=>{c.beginPath();for(let i=0;i<=N;i++){const q=bz(a,i/N);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}if(pt){const A=bz(a,1),Z=bz(b,1),m=[lp(A[0],Z[0],.5),lp(A[1],Z[1],.5)];c.quadraticCurveTo(lp(A[0],m[0],.8)+pt[0]*.2,m[1]+pt[1]*.55,m[0]+pt[0],m[1]+pt[1]);c.quadraticCurveTo(lp(Z[0],m[0],.6)+pt[0]*.3,m[1]+pt[1]*.35,Z[0],Z[1])}for(let i=N;i>=0;i--){const q=bz(b,i/N);c.lineTo(q[0],q[1])}c.closePath();c.fillStyle=col;c.fill()};
  for(let i=0;i<n;i++){const a=rang(L,U[i]),b=rang(L,U[i+1]),m=(U[i]+U[i+1])/2,v=o.v(m)+(r()-.5)*.07,A=bz(a,0),Z=bz(a,1),F=o.f==null?.7:o.f,bas=o.bas||0,g=(d0,d1)=>lg(c,A[0],A[1],Z[0],Z[1],[[0,T(W,v+d0)],[.6,T(W,v+d1)],[1,T(W,v+d1+bas)]]),pt=o.pt?[(r()-.5)*5+(o.px||0),o.pt*(.4+r()*.9)]:null;
    V.push(v);bd(a,b,pt,g(-.16,-.2));bd(mel(a,b,.02),mel(a,b,.7),pt&&[pt[0]*.6,pt[1]*.6],g(-.03,-.03));bd(mel(a,b,.04),mel(a,b,.3),pt&&[pt[0]*.4,pt[1]*.3],g(.06+.08*F,.05+.1*F));
    if(F>.2){const e=mel(a,b,.04),k0=.03+r()*.2,k1=.5+r()*.45,w=o.ar||1.5;c.beginPath();for(let j=0;j<=N;j++){const q=bz(e,lp(k0,k1,j/N));j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}for(let j=N;j>=0;j--){const q=bz(e,lp(k0,k1,j/N));c.lineTo(q[0]+w*Math.sin(Math.PI*j/N),q[1])}c.fillStyle=T(W,Math.min(1,v+.22+.2*F),.9);c.fill()}}return{L,U,V}/* pour LB.tisse.etoffe */}
/* la dorure : la commune (LB.laiton) */const galon=LB.laiton(T).filet;
const fente=(c,L,w,r)=>{ligne(c,L,T(r||'cendre',.02),w||2);ligne(c,L.map(q=>[q[0]-.4,q[1]+(w||2)*.75]),T(r||'cendre',.8,.6),.9)};
/* volume d'un corps entier : jour en haut à gauche, ombre en bas à droite, reflet froid au ras de l'ombre */
function volume(c,x0,y0,x1,y1,a){c.save();c.globalCompositeOperation='source-atop';const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'rgba(240,238,232,'+.2*a+')');g.addColorStop(.34,'rgba(240,238,232,0)');g.addColorStop(.52,'rgba(14,12,20,0)');g.addColorStop(1,'rgba(14,12,20,'+.66*a+')');c.fillStyle=g;c.fillRect(-900,-900,1800,1800);c.restore()}
/* ---- cendre ---- elle se dépose sur le dessus des formes, en tas inégaux : un corps, une crête claire du côté du jour, une ombre dessous, du grain, et çà et là un filet qui déborde. Jamais de feston.
   courbe : ligne lisse par les points P, u de 0 à 1 */
const courbe=P=>u=>{const k=cl(u)*(P.length-1),i=Math.min(P.length-2,k|0),f=k-i,a=P[Math.max(0,i-1)],b=P[i],d=P[i+1],e=P[Math.min(P.length-1,i+2)],q=j=>.5*((2*b[j])+(d[j]-a[j])*f+(2*a[j]-5*b[j]+4*d[j]-e[j])*f*f+(3*b[j]-a[j]-3*d[j]+e[j])*f*f*f);return[q(0),q(1)]};
const {onde,grain}=LB.vol.trace;   /* bruit doux, grain : shared/js/33-lointains.js */
const trait=(c,L)=>{c.beginPath();L.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]))};
/* monceau : H et B, haut et bas du tas (mêmes abscisses) ; v ton ; s côté du jour (-1 gauche, 1 droite) */
function monceau(c,H,B,v,r,s,o){o=o||{};const n=H.length-1,q=onde(r),w=Math.hypot(H[n][0]-H[0][0],H[n][1]-H[0][1]),e=i=>B[i][1]-H[i][1],hm=Math.max(...H.map((_,i)=>e(i))),pente=H.map((p,i)=>{const a=H[Math.max(0,i-2)],b=H[Math.min(n,i+2)];return cl(.5+s*(b[1]-a[1])/(Math.abs(b[0]-a[0])+.01)*.9)});
  const nap=(k,ton,al)=>{const Z=H.map((p,i)=>{const z=cl(k*(.45+1.1*pente[i])+.16*q(i/n*(1+k)+k*3)+(o.ride?.07*q(i/n*(5+4*k)+k*9):0));return[lp(p[0],B[i][0],z),p[1]+e(i)*z]});trait(c,H.concat(Z.reverse()));c.fillStyle=T('cendre',ton,al);c.fill()};
  c.save();trait(c,H.concat(B.slice().reverse()));c.closePath();c.fillStyle=T('cendre',v-.3);c.fill();c.clip();if(o.fondu){/* un manteau de toit : sa clarté baisse d'un trait continu, sans étages ; seule la lèvre du bas, ronde, tourne à l'ombre */const Z=k=>H.map((p,i)=>[lp(p[0],B[i][0],k),p[1]+e(i)*k]),P=26;for(let j=0;j<P;j++){const a=j/P,b=Math.min(1,(j+1.6)/P),q_=a<.84?lp(.2,-.02,Math.pow(a/.84,.8)):lp(-.02,-.3,(a-.84)/.16);trait(c,Z(a).concat(Z(b).reverse()));c.fillStyle=T('cendre',v+q_);c.fill()}
    /* bosses du vent, larges et molles */for(let i=0;i<16;i++){const u=r(),m=Math.min(n-1,u*n|0),k=.1+.66*r(),x=lp(H[m][0],B[m][0],k),y=H[m][1]+e(m)*k,R=w*(.05+.08*r());ombre(c,x,y,R,R*.24,.13);c.save();c.translate(x-R*.2*-s,y-R*.16);c.scale(1,.22);const g=c.createRadialGradient(0,0,0,0,0,R);g.addColorStop(0,T('cendre',v+.32,.3));g.addColorStop(1,T('cendre',v+.32,0));c.fillStyle=g;c.beginPath();c.arc(0,0,R,0,TAU);c.fill();c.restore()}
  }else for(const [k,d] of [[.94,-.22],[.78,-.13],[.6,-.04],[.43,.05],[.27,.13],[.13,.2]])nap(k,v+d);
  /* rides du vent : elles suivent la forme, se cassent, jamais d'un bord à l'autre */if(o.ride)for(let j=0;j<o.ride;j++){const k=.12+.8*(j+.6*r())/o.ride,a=r()*.92,b=a+.03+.1*r()*(1+r()),L=[];for(let i=0;i<=10;i++){const u=Math.min(1,lp(a,b,i/10)),z=u*n,m=Math.min(n-1,z|0),y0=lp(H[m][1],H[m+1][1],z-m),x0=lp(H[m][0],H[m+1][0],z-m),h=lp(e(m),e(m+1),z-m);L.push([x0,y0+h*cl(k+.05*q(u*3+j))])}const g=lg(c,L[0][0],0,L[10][0],0,[[0,T('cendre',v-.26,0)],[.5,T('cendre',v-.26,.34)],[1,T('cendre',v-.26,0)]]),G=lg(c,L[0][0],0,L[10][0],0,[[0,T('cendre',v+.3,0)],[.5,T('cendre',v+.3,.34)],[1,T('cendre',v+.3,0)]]);ligne(c,L,g,(1.1+.02*hm)*(.5+.7*r()));ligne(c,L.map(p=>[p[0],p[1]+1.3+.02*hm]),G,1)}
  /* grain : la poudre accroche */const N=Math.min(o.ride?2600:900,w*hm/9)|0,pt=()=>{const i=r()*n|0,f=r();return[lp(H[i][0],H[i+1][0],f),lp(H[i][1],B[i][1],Math.pow(r(),.8)),(.25+.55*r()*r())*(o.z||1)]};grain(c,N,pt,T('cendre',v+.34,.5));grain(c,N,pt,T('cendre',v-.34,.42));c.restore()}
/* tas posé le long de P (le dessus d'une forme), h épaisseur. o : v ton, s côté du jour, sol 1 posé à plat par terre, deb filets qui débordent */
function tas(c,P,h,seed,o){o=o||{};const r=rn(Math.abs(seed)*13+7),at=courbe(P),A=at(0),Z=at(1),w=Math.max(1,Math.hypot(Z[0]-A[0],Z[1]-A[1])),n=Math.max(14,Math.min(46,Math.round(w/3.5))),q=onde(r),v=o.v==null?.62:o.v,s=o.s||-1,M=[],D=[];
  for(let i=0,m=2+Math.min(4,w/70)+r()*1.5|0;i<m;i++)M.push([.08+.84*r(),.07+.2*r(),.35+.65*r()]);M[0][2]=1;for(let i=0,m=o.sol?0:o.deb==null?1+(w/60+r()|0):o.deb;i<m;i++)D.push([.06+.88*r(),(.012+.02*r())*Math.max(1,30/w),.35+.75*r()]);
  const ep=u=>Math.pow(Math.max(0,Math.sin(Math.PI*u)),.42)*(.3+.75*Math.min(1,M.reduce((a,[x,l,k])=>a+k*Math.exp(-(u-x)*(u-x)/(2*l*l)),0)))*(1+.13*q(u*2)),de=u=>D.reduce((a,[x,l,k])=>a+k*Math.exp(-(u-x)*(u-x)/(2*l*l)),0),H=[],B=[];
  for(let i=0;i<=n;i++){const u=i/n,p=at(u);H.push([p[0],p[1]-h*ep(u)]);B.push([p[0],p[1]+(o.sol?1.2+.8*q(u*5):h*(.1+.06*q(u*4)+.95*de(u))+.5)])}
  if(o.sol){const m=[(A[0]+Z[0])/2,A[1]+1];ombre(c,m[0]-s*w*.06,m[1],w*.6,Math.max(2,h*.4),.4)}else{trait(c,B.concat(B.slice().reverse().map(p=>[p[0]-s*.8,p[1]+h*.16+.8])));c.fillStyle='rgba(4,5,10,.34)';c.fill()}
  monceau(c,H,B,v,r,s);
  /* les grains qui ont roulé */grain(c,Math.min(60,w/2.6)|0,()=>{const g=!o.sol&&D.length&&r()<.6?D[r()*D.length|0][0]+(r()-.5)*.05:-.04+1.08*r(),p=at(g),d=r()*r();return o.sol?[lp(A[0],Z[0],g)+(g<.02||g>.98?(r()-.5)*14:0),p[1]+1+4*d,.4+.8*r()]:[p[0],p[1]+h*(.4+1.5*d),(.3+.6*r())*Math.min(1,h/7)]},T('cendre',v-.04,.8))}
const depot=(c,x0,x1,y,h,seed,v)=>tas(c,[[x0,y],[lp(x0,x1,.5),y],[x1,y]],h*1.25,seed,{sol:1,v}),nappe=(c,P,h,seed,o)=>tas(c,P,h*.95,seed,o);
/* ombre au contact : fondue, plus dense au ras de l'objet */
function ombre(c,x,y,rx,ry,a){c.save();c.translate(x,y);c.scale(1,ry/rx);const g=c.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,'rgba(4,5,10,'+a+')');g.addColorStop(.45,'rgba(4,5,10,'+a*.72+')');g.addColorStop(.75,'rgba(4,5,10,'+a*.24+')');g.addColorStop(1,'rgba(4,5,10,0)');c.fillStyle=g;c.fillRect(-rx,-rx,2*rx,2*rx);c.restore()}
/* arête usée : le jour y accroche par longueurs inégales, elle a perdu des éclats */const arete=(c,L,m,v,w,seed)=>{const r=rn(Math.abs(seed*53|0)+3),D=[0];for(let i=1;i<L.length;i++)D.push(D[i-1]+Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));const Z=D[D.length-1],p=d=>{let i=1;while(i<D.length-1&&D[i]<d)i++;const u=(d-D[i-1])/(D[i]-D[i-1]||1);return[lp(L[i-1][0],L[i][0],u),lp(L[i-1][1],L[i][1],u)]};for(let d=0;d<Z;){const e=Math.min(Z,d+14+46*r()),M=[];for(let k=0;k<=5;k++)M.push(p(lp(d,e,k/5)));K5.ligne(c,M,T(m,cl(v-.26*r()),.6+.35*r()),w*(.55+.6*r()));if(r()<.4){/* l'éclat parti suit l'arête, il ne la déborde pas */const a=p(e),z=1.4+2*r(),f=M[4],l=Math.hypot(a[0]-f[0],a[1]-f[1])||1,tx=(a[0]-f[0])/l,ty=(a[1]-f[1])/l;poly(c,[[a[0]-tx*z*1.5,a[1]-ty*z*1.5],[a[0]-tx*z*.4-ty*.7,a[1]-ty*z*.4+tx*.7],[a[0]+tx*z*1.3,a[1]+ty*z*1.3],[a[0]+ty*.5,a[1]-tx*.5]],T(m,cl(v-.4),.75))}d=e+(r()<.4?3+5*r():0)}};
/* ---- fer forgé ---- la seule ferronnerie du C5 (barres, rampes, roues, anneaux) : un plat de fer battu, jamais un tube. Une face, deux chanfreins, des arêtes ;
   le marteau l'a laissé en facettes, la rouille mord les bords. L : sa ligne, w : sa largeur, v : clarté ; o.ferme : la ligne se referme, o.nu : bouts cachés (scellés ou pris), sinon on voit la section. Tout se cuit dans un calque */
function forge(c,L,w,v,seed,o){o=o||{};const r=rn(Math.abs(Math.round(seed*13+7))),F=o.ferme,S=[0];for(let i=1;i<L.length;i++)S.push(S[i-1]+Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));const lg_=S[S.length-1];if(!(lg_>.01))return;
  const at=q=>{q=F?((q%lg_)+lg_)%lg_:Math.max(0,Math.min(lg_,q));let i=1;while(i<S.length-1&&S[i]<q)i++;const u=(q-S[i-1])/((S[i]-S[i-1])||1);return[lp(L[i-1][0],L[i][0],u),lp(L[i-1][1],L[i][1],u)]},E=Math.max(.6,w*.3),st=q=>{const a=at(q-E),b=at(q+E),p=at(q),h=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return{p,n:[(b[1]-a[1])/h,(a[0]-b[0])/h]}};
  /* les coups : chaque chauffe laisse une facette, un peu plus large ou plus mince */const Q=[],pas=Math.max(2.2,w*(F?.95:1.25));for(let q=0;q<lg_;q+=pas*(.6+.9*r()))Q.push(Object.assign(st(q),{q,h:w*.5*(1+.2*(r()-.5)),t:(r()-.5)*.16}));if(!F)Q.push(Object.assign(st(lg_),{q:lg_,h:w*.5,t:0}));const N=F?Q.length:Q.length-1,P=(k,e,d)=>{const z=Q[k%Q.length];return[z.p[0]+z.n[0]*z.h*e+(d||0)*.7,z.p[1]+z.n[1]*z.h*e+(d||0)]},ep=Math.min(2,w*.24),jour=z=>-.52*z.n[0]-.85*z.n[1];
  /* l'épaisseur, vue par-dessous */for(let k=0;k<N;k++){const q=[P(k,1.04,ep),P(k+1,1.04,ep),P(k+1,-1.04,ep),P(k,-1.04,ep)];poly(c,q,T('fer',.03));poly(c,[P(k,1),P(k+1,1),P(k+1,-1),P(k,-1)],T('fer',cl(v-.08)));if(k){c.strokeStyle=T('fer',cl(v-.08));c.lineWidth=.7;c.lineCap='butt';c.beginPath();c.moveTo(...P(k,.96));c.lineTo(...P(k,-.96));c.stroke()}}
  const petit=w<2.6,B=petit?.2:.44;for(let k=0;k<N;k++){const z=Q[k],y=Q[(k+1)%Q.length],d=(jour(z)+jour(y))/2,m=k+1;const f=(a,b,t)=>{const q=[P(k,a),P(m,a),P(m,b),P(k,b)];poly(c,q,T('fer',cl(t)));if(!petit){c.strokeStyle=T('fer',cl(t));c.lineWidth=.35;c.stroke()}};
    f(1,B,v+.06+(d>0?.42:.24)*d+z.t*.5);f(-B,-1,v+.06-(d<0?.42:.24)*d+z.t*.5);f(B,-B,v+z.t)}
  /* creux du marteau, sur la face */if(w>4.4)for(let k=0;k<N;k++){if(r()<.45)continue;const z=st(Q[k].q+pas*r()),e=(r()-.5)*w*.5,x=z.p[0]+z.n[0]*e,y=z.p[1]+z.n[1]*e,l=w*(.12+.14*r()),a=[-z.n[1],z.n[0]],q=[];for(let g=0;g<6;g++){const b=g/6*TAU,m=.7+.5*r();q.push([x+a[0]*Math.cos(b)*l*1.5*m+z.n[0]*Math.sin(b)*l*m,y+a[1]*Math.cos(b)*l*1.5*m+z.n[1]*Math.sin(b)*l*m])}poly(c,q,T('fer',cl(v+(r()<.6?-.12:.1)),.55))}
  /* la rouille mord par les bords */for(let g=0,n=lg_/(w*2.1+3);g<n;g++){const q=lg_*r(),l=w*(.4+1.3*r()),s=r()<.5?1:-1,A=[],C=[];for(let k=0;k<=4;k++){const z=st(q+l*k/4),e=w*.5*s;A.push([z.p[0]+z.n[0]*e,z.p[1]+z.n[1]*e]);const u=e*(1-(.25+.75*r())*Math.sin(Math.PI*k/4));C.unshift([z.p[0]+z.n[0]*u,z.p[1]+z.n[1]*u])}if(F||q+l<lg_)poly(c,A.concat(C),T('rouille',.2+.3*r(),.62))}
  /* l'arête n'accroche le jour que là où elle a frotté */for(let k=0;k<N;k++){const z=Q[k],s=jour(z)>0?1:-1,d=Math.abs(jour(z));if(r()>.1+.3*d)continue;const a=P(k,s*(petit?.7:B)),b=P(k+1,s*(petit?.7:B)),u=.1+.3*r(),e=.5+.45*r();ligne(c,[[lp(a[0],b[0],u),lp(a[1],b[1],u)],[lp(a[0],b[0],e),lp(a[1],b[1],e)]],T('fer',cl(v+.46),.7),Math.max(.45,Math.min(.9,w*.1)))}
  /* la section, au bout */if(!F&&!o.nu)for(const k of [0,N]){const s=k?1:-1,z=Q[k],a=[-z.n[1]*s,z.n[0]*s],q=[P(k,1),[P(k,.5)[0]+a[0]*w*.16*r(),P(k,.5)[1]+a[1]*w*.16*r()],[P(k,-.2)[0]+a[0]*w*.3*r(),P(k,-.2)[1]+a[1]*w*.3*r()],P(k,-1),[P(k,-.8)[0]-a[0]*w*.2,P(k,-.8)[1]-a[1]*w*.2],[P(k,.8)[0]-a[0]*w*.2,P(k,.8)[1]-a[1]*w*.2]];poly(c,q,T('fer',cl(v+.22)));poly(c,[q[1],q[2],q[4]],T('rouille',.3,.7))}}
/* le collier qui serre deux fers : un plat rabattu à chaud, son ombre, deux rivets. a : l'axe du fer serré, l : longueur du collier, w : sa portée en travers */
function collier(c,x,y,a,l,w,v,seed){const r=rn(Math.abs(Math.round(seed*7+3))),f=(X,Y)=>{const C=Math.cos(a),S=Math.sin(a);return[x+X*C-Y*S,y+X*S+Y*C]},h=w/2,b=l/2,j=()=>(r()-.5)*l*.1,q=[[-b+j(),-h],[b+j(),-h+j()],[b+j(),h],[-b+j(),h+j()]].map(p=>f(...p));poly(c,q.map(p=>[p[0]+1,p[1]+1.5]),'rgba(5,6,11,.5)');poly(c,q,T('fer',v));const m=(i,k,u)=>[lp(q[i][0],q[k][0],u),lp(q[i][1],q[k][1],u)];
  /* chanfreins : chaque bord selon le jour */for(let i=0;i<4;i++){const k=(i+1)%4,A=q[i],Z=q[k],n=[(Z[1]-A[1]),-(Z[0]-A[0])],d=Math.hypot(...n)||1,g=(-.52*n[0]-.85*n[1])/d;poly(c,[A,Z,m(k,(k+2)%4,.16),m(i,(i+2)%4,.16)],T('fer',cl(v+.3*g)))}
  poly(c,[m(0,2,.3+.2*r()),m(1,3,.35),m(2,0,.4)],T('rouille',.28,.5));for(const s of w>5?[-1,1]:[0]){const p=f((r()-.5)*l*.12,s*h*.5),R=Math.max(.7,Math.min(l*.24,1.7));c.fillStyle=T('fer',.03,.8);c.beginPath();c.arc(p[0]+.4,p[1]+.6,R*1.15,0,TAU);c.fill();poly(c,[0,1,2,3,4,5].map(i=>[p[0]+Math.cos(i*1.047+s)*R*(.85+.25*r()),p[1]+Math.sin(i*1.047+s)*R*(.85+.25*r())]),T('fer',cl(v+.12)));poly(c,[[p[0]-R*.7,p[1]],[p[0]-R*.3,p[1]-R*.75],[p[0]+R*.35,p[1]-R*.6]],T('fer',cl(v+.42)))}}
/* là où le fer entre dans la pierre : le trou, le plomb coulé autour */
function scelle(c,x,y,R,seed){const r=rn(Math.abs(Math.round(seed*5+1))),q=k=>[0,1,2,3,4,5,6,7].map(i=>{const b=i/8*TAU,l=R*k*(.8+.4*r());return[x+Math.cos(b)*l*.8,y+Math.sin(b)*l]});poly(c,q(1.25),T('pierre',.03,.85));poly(c,q(.95),T('fer',.24));poly(c,[[x-R*.7,y-R*.2],[x-R*.2,y-R*.85],[x+R*.5,y-R*.7],[x,y-R*.45]],T('fer',.5,.8))}
/* le verre d'une baie : un carreau dans son plomb. q : ses quatre coins ; le plomb a son épaisseur, le givre prend par les coins du bas */
function carreau(c,q,seed,o){o=o||{};const r=rn(seed*11+5),m=(a,b,u)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)],[a,b,d,e]=q,h=Math.abs(e[1]-a[1]);poly(c,q,T('pierre',.5+.25*r(),.05+.09*r()));if(r()<.6){const u=.1+.5*r(),w=.08+.14*r();poly(c,[m(a,b,u+w),m(a,b,u+w*2),m(e,d,u-.02),m(e,d,Math.max(0,u-.02-w))],'rgba(246,248,246,'+(.1+.1*r()).toFixed(2)+')')}
  if(o.givre)for(const [p,s] of [[e,1],[d,-1]]){const R=h*(.24+.34*r())*o.givre;if(r()<.25)continue;/* des palmes courtes et serrées, plus denses dans le coin */for(const [k,al] of [[1,.22],[.74,.26],[.44,.34]]){const L=[p];for(let i=0;i<=16;i++){const t=i/16*Math.PI/2,l=R*k*(.8+.45*Math.pow(Math.abs(Math.cos(t*2)),1.5))*(i%2?.8+.1*r():.96+.24*r());L.push([p[0]+s*Math.cos(t)*l*1.3,p[1]-Math.sin(t)*l])}poly(c,L,T('argent',.97,al))}for(let i=0;i<7;i++){const t=r()*Math.PI/2,l=R*(.3+.6*r()),g=R*.16,X=p[0]+s*Math.cos(t)*l*1.2,Y=p[1]-Math.sin(t)*l;ligne(c,[[X,Y],[X+s*Math.cos(t)*g,Y-Math.sin(t)*g]],T('argent',1,.6),.5)}}
  if(!o.nu)for(let i=0;i<4;i++){const A=q[i],Z=q[(i+1)%4];ligne(c,[A,m(A,Z,.5),Z],T('fer',.1),1.7);if(i%3===0)ligne(c,[m(A,Z,.08),m(A,Z,.3+.4*r())].map(p=>[p[0]+.5,p[1]+.5]),T('fer',.62,.7),.6)}}
/* un anneau du même fer, à cuire */
function rond(c,x,y,rx,ry,w,v,o){o=o||{};const a0=o.a0||0,a1=o.a1==null?TAU:o.a1,ro=o.ro||0,n=Math.max(16,Math.ceil((a1-a0)*Math.max(rx,ry)/2)),L=[];for(let i=0;i<=n;i++){const a=lp(a0,a1,i/n),X=Math.cos(a)*rx,Y=Math.sin(a)*ry;L.push([x+X*Math.cos(ro)-Y*Math.sin(ro),y+X*Math.sin(ro)+Y*Math.cos(ro)])}forge(c,L,w,v,o.seed||Math.round(x*3+y),{ferme:a1-a0>TAU-.01})}
/* les petits anneaux redessinés à chaque image (chaîne qui balance, anse de lanterne) : trois traits, pas de facettes */
function tore(c,x,y,rx,ry,w,v,o){o=o||{};const a0=o.a0||0,a1=o.a1==null?TAU:o.a1,ro=o.ro||0,S=(l,col,dx,dy,b0,b1)=>{c.strokeStyle=col;c.lineWidth=l;c.beginPath();c.ellipse(x+dx*w,y+dy*w,rx,ry,ro,b0==null?a0:b0,b1==null?a1:b1);c.stroke()};c.lineCap=o.a1==null?'butt':'round';
  S(w,T('fer',v*.28),0,0);S(w*.78,T('fer',v*.62),-.06,-.08);S(w*.5,T('fer',v),-.12,-.15);
  if(o.seed){const r=rn(Math.abs(o.seed));for(let i=0;i<(o.nr||5);i++){const b=lp(a0,a1,r()),l=.15+.5*r();for(let k=0;k<3;k++)S(w*(.12+.2*r()),T('rouille',.22+.34*r(),.4),(r()-.6)*.4,(r()-.5)*.44,b+k*.07*r(),Math.min(a1,b+l*(.4+.6*r())))}for(let i=0;i<(o.nr||5);i++){const b=lp(a0,a1,r());S(Math.max(.5,w*.07),T('fer',r()<.5?v+.4:v*.2,.7),(r()-.6)*.4,(r()-.6)*.4,b,Math.min(a1,b+.12+.25*r()))}}
  /* le fil de lumière, cassé par l'usure */const L=[[3.3,4.1],[4.25,5],[5.15,5.5]];for(const [p,q] of L){const b=Math.max(a0,p-ro),e=Math.min(a1,q-ro);if(e>b)S(w*.13,T('fer',Math.min(1,v+.46),.9),-.24,-.28,b,e)}if(ry>w*.6)S(w*.1,T('fer',v+.3,.6),-.2,-.26,Math.max(a0,.5),Math.min(a1,1.9))}
/* lanterne de l'ordre : mêmes formes que LB.drawLantern, fer terni ; k 0 (vide) à 1 (Lumen argent). (x,y) centre du verre */
function lanterne(c,x,y,s,k,o){o=o||{};c.save();c.translate(x,y);c.rotate(o.a||0);c.scale(s,s);
  if(k>0&&o.halo!==0){const q=c.createRadialGradient(0,0,3,0,0,46);q.addColorStop(0,'rgba(238,242,246,'+.6*k+')');q.addColorStop(.35,'rgba(214,220,226,'+.24*k+')');q.addColorStop(1,'rgba(201,206,211,0)');c.fillStyle=q;c.fillRect(-46,-46,92,92)}
  const v=new Path2D('M-10.6 -9H10.600L8.8 12H-8.800Z');if(k>0){const g=c.createRadialGradient(0,2,1,0,1,15);g.addColorStop(0,T('argent',.4+.6*k));g.addColorStop(.5,T('argent',.25+.6*k));g.addColorStop(1,T('argent',.1+.42*k));c.fillStyle=g}else c.fillStyle=T('suie',.06);c.fill(v);
  if(k>0){const t=o.t||0,h=1+.08*Math.sin(t*9)+.05*Math.sin(t*15);for(const [w,z,q] of [[1.2,1,.8],[.6,.6,1]]){c.fillStyle=T('argent',q,k);c.beginPath();c.moveTo(Math.sin(t*5)*z,10-18*h*z);c.quadraticCurveTo(6*w,10-6*z,0,11);c.quadraticCurveTo(-6*w,10-6*z,Math.sin(t*5)*z,10-18*h*z);c.fill()}}
  else{poly(c,[[-9.6,-8],[-4,-8],[-7,10],[-8.2,10]],T('argent',.3,.35));poly(c,[[3,-8],[5,-8],[1,11],[-.5,11]],T('argent',.4,.25))}
  if(o.fele){/* éteinte, le verre est noir : la fêlure accroche le jour */const f=k>0?T('fer',.02):T('argent',.5,.7),F=(L,w)=>{const n=L.length-1;for(let i=0;i<n;i++){const a=L[i],b=L[i+1],e=w*(1-i/n)*.5,g=w*(1-(i+1)/n)*.5;poly(c,[[a[0]-e,a[1]+e*.3],[a[0]+e,a[1]-e*.3],[b[0]+g,b[1]-g*.3],[b[0]-g,b[1]+g*.3]],f)}};/* étoile de choc : un point frappé, des fêlures qui s'amincissent, un éclat manque */F([[-2,-1],[-3.6,2.200],[-2.900,5],[.6,10.500]],1.200);F([[-2,-1],[-5,-3.400],[-8.600,-6.200]],1);F([[-2,-1],[2.200,-2.300],[6.600,-6]],.9);F([[-2,-1],[-6.500,.8],[-8.800,3.600]],.8);F([[-3.600,2.200],[1.800,3.600],[6,3]],.7);poly(c,[[-2,-1],[-3.600,2.200],[-.2,1.500]],k>0?T('suie',.05,.6):T('suie',.0))}
  /* o.ch 0 à 1 : elle a avalé la lumière du Veilleur. Le verre passe à l'or, la flamme monte, le chapeau se soulève */
  const ch=o.ch||0;if(ch>.01){const t=o.t||0,b=.5+.5*Math.sin(t*8),h=c.createRadialGradient(0,0,2,0,0,84+9*b);h.addColorStop(0,'rgba(255,226,160,'+.85*ch+')');h.addColorStop(.32,'rgba(250,178,84,'+.44*ch+')');h.addColorStop(1,'rgba(190,96,34,0)');c.fillStyle=h;c.fillRect(-94,-94,188,188);
    const g=c.createRadialGradient(0,1,1,0,1,16);g.addColorStop(0,'#fffdf4');g.addColorStop(.42,'#ffe6a6');g.addColorStop(.75,'#f7ae4c');g.addColorStop(1,'#b4601f');c.save();c.globalAlpha*=Math.min(1,ch*1.5);c.fillStyle=g;c.fill(v);poly(c,[[-7,-8],[-9,-9-9*ch],[9,-9-9*ch],[7,-8]],'#ffdf9a');c.fillStyle='#fffdf4';c.beginPath();c.moveTo(0,-12-7*ch-2*b);c.bezierCurveTo(7,-4,6,9,0,10.5);c.bezierCurveTo(-6,9,-7,-4,0,-12-7*ch-2*b);c.fill();c.restore()}
  const m=(d,w,z)=>{c.strokeStyle=T('fer',z);c.lineWidth=w;c.lineCap='round';c.stroke(new Path2D(d))};m('M-10.6 -9L-8.8 12M10.6 -9L8.8 12',1.9,.2);m('M-4.9 -9L-4.2 12.400M4.9 -9L4.2 12.4',1.2,.3);m('M-10.9 -8L-9 11.6',.8,.85);
  const toit=['M-14 -8.600Q-8.6 -11.6 -6.2 -17.400H6.200Q8.6 -11.6 14 -8.600Q0 -5.6 -14 -8.600Z','M-6.8 -17Q-3 -20.6 -1.6 -26H1.600Q3 -20.6 6.8 -17Q0 -15.4 -6.8 -17Z','M-10.6 11.400Q0 14.4 10.6 11.400L8 16.400Q0 18.8 -8 16.400Z'];
  toit.forEach((d,i)=>{const p=new Path2D(d);c.save();if(i<2&&ch>0){c.translate(0,-6.5*ch+.5*ch*Math.sin((o.t||0)*21));c.rotate(-.09*ch)}c.fillStyle=T('fer',.5);c.fill(p);c.save();c.clip(p);c.fillStyle=T('fer',.68);c.fillRect(-14,-27,10,46);c.fillStyle=T('fer',.24);c.fillRect(4.5,-27,12,46);/* fer patiné : rouille dans les creux, coups */c.fillStyle=T('rouille',.42,.42);for(const [x,y,a,b] of [[-7,-11,4,1.300],[6,-10,3.600,1.700],[2,-19,1.800,2.600],[-4,15,4.500,1.200],[5,14,3,1.500]]){c.beginPath();c.ellipse(x,y,a,b,-.3,0,TAU);c.fill()}c.fillStyle=T('fer',.92,.5);for(const [x,y,l] of [[-9,-10,3],[-3.500,-16,1.600],[-5,13.500,2.400]])c.fillRect(x,y,l,.6);c.restore();c.restore()});
  if(ch<.05)m('M-14 -8.600Q0 -5.4 14 -8.6',1.2,.8);m('M-10.6 11.400Q0 14.4 10.6 11.4',1,.75);LB.anse(c,LB.chaine(T),8.6,-11.6,-33.4,2.1,.55);c.restore()}
/* la chaîne commune, dans le fer du C5, le long d'une courbe : n maillons */
function chaine(c,L,s,n,v){const K=LB.chaine(T),P=K.pts(L,32);let l=0;for(let i=1;i<P.length;i++)l+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);K.fil(c,P,l/n/1.34,v||.4,{ep:.42})}
/* ce qui tient une chaîne à une armure ou à une arme : une rosace rivée, et son anneau ; (x,y) : le premier maillon */
function oeillet(c,x,y,s,v){v=v||.45;const K=LB.chaine(T),y0=y-s*.7,p=new Path2D();for(const [r,z,d] of [[1.22,.05,.1],[1.08,v*.75,0],[.8,v*1.15,-.07]]){c.fillStyle=T('fer',z);c.beginPath();for(let i=0;i<16;i++){const q=i/16*TAU,m=r*s*(i%2?.95:1);c.lineTo(x+Math.cos(q)*m+d*s,y0+Math.sin(q)*m+d*s)}c.fill()}
  p.ellipse(x,y0+s*.45,s*.62,s*.78,0,0,TAU);K.fer(c,p,s*.36,v,0,1);const q=new Path2D();q.moveTo(x-s*.5,y0-s*.12);q.lineTo(x+s*.5,y0-s*.12);K.fer(c,q,s*.42,v*1.2,0,1)}
return{arete,R,T,P,piece,croute,volume,bz,mel,rang,etoffe,galon,fente,depot,nappe,tas,monceau,onde,courbe,grain,trait,ombre,forge,collier,scelle,carreau,rond,tore,lanterne,chaine,oeillet,TAU,cl,ez,lp,rn,lg,poly,B,lisse,ligne,brise,forme}})();
