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
const ens5=(nom,uses)=>{const F=[],use=()=>LB.mem.use(nom),rend=v=>{if(!v||typeof v!=='object')return;if(v.getContext)LB.mem.zero(v);else Object.values(v).forEach(rend)};LB.mem.set(nom,{uses,free(){for(const f of F)f()}});
  return{use,oubli(f){F.push(f)},
    cuve(REC,Q,sous){let C={};Q=Q||{};F.push(()=>{for(const k in C)rend(C[k]);C={}});for(const k in REC)Object.defineProperty(Q,k,{get(){use();return C[k]||(C[k]=sous?sous(REC[k]):REC[k]())}});Object.defineProperties(Q,{cuit:{value:k=>!!C[k]},jette:{value:n=>{for(const k of n.split(' ')){rend(C[k]);delete C[k]}}}});return Q}}};
const GEANT5=ens5('c5-geant',['p1','p2','p3']),ARGENTE5=ens5('c5-argente',['p1','p2','p3']),CRYPTE5=ens5('c5-crypte',['p1']),UNI5=ens5('c5-cendre-argent',['p3']),CHAMBRE5=ens5('c5-chambre',['p3','outro']);
/* cuit d'avance, une pièce par appel ; rend false quand tout l'est. L : [[Q, 'a b c'], ...] */
const devance5=L=>{for(const [Q,k] of L)for(const n of k.split(' '))if(!Q.cuit(n)){Q[n];return true}return false};
/* outils du kit commun (kit4 des planches) : tons, tracés souples ou brisés, rangs de pierres */
const K4=(()=>{
const D=LB.da,V=LB.vol,{TAU,cl,ez,lp,rn,lg,poly,brush:B}=D,{ramp,css,mx}=V;
const R={
  pierre:['#071229','#10244a','#1d3d6b','#356391','#5f96b8','#a3cfdc','#e8f5ee'],
  chaud:['#3a1c12','#8a4a20','#d98a38','#ffc768','#fff0c0']};
const T=(r,v,a)=>css(ramp(R[r],v),a==null?1:a);
const lisse=(c,P,ferme)=>{const n=P.length;c.beginPath();if(ferme){c.moveTo((P[n-1][0]+P[0][0])/2,(P[n-1][1]+P[0][1])/2);for(let i=0;i<n;i++){const q=P[(i+1)%n];c.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+q[0])/2,(P[i][1]+q[1])/2)}c.closePath()}
  else{c.moveTo(P[0][0],P[0][1]);for(let i=1;i<n-1;i++)c.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);c.lineTo(P[n-1][0],P[n-1][1])}};
const ligne=(c,P,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';lisse(c,P);c.stroke()};
const brise=(c,P,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()};
const forme=pts=>{const p=new Path2D();pts.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath();return p};
/* rangs de pierres dans une forme : ton par bloc (vf(x,y) de 0 à 1), arête claire dessus, joint sombre, éclats, touches */
function rangs(c,p,b,hh,sw,vf,seed,o){o=o||{};const r=rn(seed),rr=o.r||'pierre',J=o.j||1.4;c.save();if(p)c.clip(p);c.fillStyle=T(rr,o.joint==null?.06:o.joint);c.fillRect(b[0],b[1],b[2],b[3]);
  for(let y=b[1]-r()*hh*.4;y<b[1]+b[3];){const h=hh*(.84+r()*.32);for(let x=b[0]-r()*sw;x<b[0]+b[2];){const w=sw*(.6+r()*.8),m=x+w/2,v=vf(m,y+h/2)+(r()-.5)*(o.bruit==null?.1:o.bruit),j=J/2;
      const q=[[x+j,y+j+r()],[x+w-j,y+j+r()],[x+w-j-r(),y+h-j],[x+j+r(),y+h-j]];poly(c,q,T(rr,v));
      c.fillStyle=T(rr,v+.2,.75);c.fillRect(x+j+1,y+j+.3,w-J-2,J*.8);if(r()<.6){c.fillStyle=T(rr,v-.12,.6);c.fillRect(x+j+1,y+h-J*1.6,w-J-2,J)}
      if(r()<.35){const u=x+w*(.2+r()*.5);c.fillStyle=T(rr,v+(r()<.5?.12:-.12),.6);poly(c,[[u,y+h*.35],[u+w*.24,y+h*.3],[u+w*.18,y+h*.6],[u-2,y+h*.62]],c.fillStyle)}
      x+=w}y+=h}
  B(c,null,b,Math.round(b[2]*b[3]/900),T(rr,.95,o.touche==null?.13:o.touche),seed*3+1,o.an==null?-.3:o.an,hh*1.6,hh*.16);B(c,null,b,Math.round(b[2]*b[3]/800),T(rr,0,.2),seed*5+1,o.an==null?-.3:o.an,hh*1.8,hh*.22);c.restore()}
return{R,T,D,V,TAU,cl,ez,lp,rn,lg,poly,B,css,ramp,mx,lisse,ligne,brise,forme,rangs}})();
/* ================= C5 · kit des planches (Ashen Vigil) =================
   Même méthode que le C4 (kit4.js, repris tel quel) : une rampe par matière, plans nets, arête claire côté source, touches dans la forme.
   La cendre : gris neutre à ombres chaudes, mate, sans facette brillante. Seul le Lumen (rampe argent) brille. */
const K5=(()=>{
const {TAU,cl,ez,lp,rn,lg,poly,brush:B}=LB.da,{ramp,css}=LB.vol,{lisse,ligne,brise,forme}=K4;
const R={
  cendre:['#151217','#29252b','#454147','#6e696c','#9d9896','#cbc7c2','#f3f0ea'],
  suie:['#0b0a0e','#18161b','#29262c','#413d43','#625d62','#8b8687'],
  argent:['#2b2e35','#596069','#8f979f','#c9ced3','#eef1f3','#ffffff'],
  acier:['#0b090b','#1d191c','#363136','#595357','#8b8584','#c4bfba','#f3f0ea'],
  fer:['#0a0a0d','#1a1a1f','#302f36','#525158','#85848a','#c6c5c8'],
  drap:['#101114','#1f2126','#373a40','#5a5d64','#868a8f','#b7b9ba','#e4e4e2'],
  lin:['#2c2826','#544e49','#857d74','#b3aa9d','#d9d1c3','#f2ece0'],
  cuir:['#120d0e','#271c1b','#433230','#66504a','#947a6e','#bfa798'],
  laiton:['#1a1512','#3b322a','#655747','#92826a','#bfb093','#e8dec6'],
  peau:['#2d2223','#5c4844','#927268','#bd9b8b','#dcc0ae','#f3e2d4'],
  poil:['#4b484e','#7d7a80','#acaaad','#d5d3d2','#f4f2ee','#ffffff'],
  pierre:['#0e1119','#1e242f','#323b49','#4f5a67','#79858c','#b0b7b6','#f0eee6']};
const T=(r,v,a)=>css(ramp(R[r],v),a==null?1:a),P=d=>typeof d==='string'?new Path2D(d):d;
/* touches d'une pièce : celles de LB.da.brush, tracées par lots de même force et même largeur (un bras vivant en compte deux mille par image) */
function touches(c,b,n,col,seed,an,len,w){const r=rn(seed),G=n<10?2:4,L=[];for(let i=0;i<n;i++){const x=b[0]+r()*b[2],y=b[1]+r()*b[3],l=len*(.4+r()),a=an+(r()-.5)*.5,al=.25+r()*.75,la=w*(.4+r()),g=L[i%G]=L[i%G]||{p:new Path2D(),al,la},dx=Math.cos(a)*l,dy=Math.sin(a)*l;g.p.moveTo(x,y);g.p.quadraticCurveTo(x+dx*.5+(r()-.5)*5,y+dy*.5,x+dx,y+dy)}
  const ga=c.globalAlpha;c.lineCap='round';c.strokeStyle=col;for(const g of L){c.globalAlpha=ga*g.al;c.lineWidth=g.la;c.stroke(g.p)}c.globalAlpha=ga}
/* pièce peinte : ton d'ombre, couches de plus en plus claires vers la source (en haut à gauche), arêtes, touches */
function piece(c,d,bb,v,o){o=o||{};const p=P(d),r=o.r||'cendre',n=o.n||4,s=o.w||Math.min(bb[2],bb[3])*.085,f=o.far?.55:1,sx=o.sx==null?-1:o.sx,sd=(Math.abs(bb[0]*7+bb[1]*3)+301)|0;
  c.fillStyle=T(r,v-.3*f);c.fill(p);c.save();c.clip(p);for(let k=1;k<=n;k++){c.save();c.translate(sx*k*s,-k*s*.55);c.fillStyle=T(r,v-.3*f+k/n*.42*f);c.fill(p);c.restore()}
  if(o.croute)croute(c,bb,v,o);
  touches(c,bb,Math.round(bb[2]*bb[3]/190)+3,T(r,1,.09),sd,o.an==null?-1.2:o.an,15,2.2);touches(c,bb,Math.round(bb[2]*bb[3]/220)+3,T(r,0,.2),sd+9,o.an==null?-1.05:o.an,13,2.6);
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
function etoffe(c,L,n,o){const r=rn(o.seed),W=o.r||'drap',U=[0];for(let i=0;i<n;i++)U.push(U[i]+.6+r());for(let i=0;i<=n;i++)U[i]/=U[n];const N=16;
  const bd=(a,b,pt,col)=>{c.beginPath();for(let i=0;i<=N;i++){const q=bz(a,i/N);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}if(pt){const A=bz(a,1),Z=bz(b,1),m=[lp(A[0],Z[0],.5),lp(A[1],Z[1],.5)];c.quadraticCurveTo(lp(A[0],m[0],.8)+pt[0]*.2,m[1]+pt[1]*.55,m[0]+pt[0],m[1]+pt[1]);c.quadraticCurveTo(lp(Z[0],m[0],.6)+pt[0]*.3,m[1]+pt[1]*.35,Z[0],Z[1])}for(let i=N;i>=0;i--){const q=bz(b,i/N);c.lineTo(q[0],q[1])}c.closePath();c.fillStyle=col;c.fill()};
  for(let i=0;i<n;i++){const a=rang(L,U[i]),b=rang(L,U[i+1]),m=(U[i]+U[i+1])/2,v=o.v(m)+(r()-.5)*.07,A=bz(a,0),Z=bz(a,1),F=o.f==null?.7:o.f,bas=o.bas||0,g=(d0,d1)=>lg(c,A[0],A[1],Z[0],Z[1],[[0,T(W,v+d0)],[.6,T(W,v+d1)],[1,T(W,v+d1+bas)]]),pt=o.pt?[(r()-.5)*5+(o.px||0),o.pt*(.4+r()*.9)]:null;
    bd(a,b,pt,g(-.16,-.2));bd(mel(a,b,.02),mel(a,b,.7),pt&&[pt[0]*.6,pt[1]*.6],g(-.03,-.03));bd(mel(a,b,.04),mel(a,b,.3),pt&&[pt[0]*.4,pt[1]*.3],g(.06+.08*F,.05+.1*F));
    if(F>.2){const e=mel(a,b,.04),k0=.03+r()*.2,k1=.5+r()*.45,w=o.ar||1.5;c.beginPath();for(let j=0;j<=N;j++){const q=bz(e,lp(k0,k1,j/N));j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}for(let j=N;j>=0;j--){const q=bz(e,lp(k0,k1,j/N));c.lineTo(q[0]+w*Math.sin(Math.PI*j/N),q[1])}c.fillStyle=T(W,Math.min(1,v+.22+.2*F),.9);c.fill()}}}
const galon=(c,L,w,v)=>{v=v||.5;ligne(c,L,T('laiton',.05),w+1.6);ligne(c,L,T('laiton',v),w);ligne(c,L.map(q=>[q[0]-.4,q[1]-w*.26]),T('laiton',v+.34),w*.34)};
const fente=(c,L,w,r)=>{ligne(c,L,T(r||'cendre',.02),w||2);ligne(c,L.map(q=>[q[0]-.4,q[1]+(w||2)*.75]),T(r||'cendre',.8,.6),.9)};
/* volume d'un corps entier : jour en haut à gauche, ombre en bas à droite, reflet froid au ras de l'ombre */
function volume(c,x0,y0,x1,y1,a){c.save();c.globalCompositeOperation='source-atop';const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'rgba(240,238,232,'+.2*a+')');g.addColorStop(.34,'rgba(240,238,232,0)');g.addColorStop(.52,'rgba(14,12,20,0)');g.addColorStop(1,'rgba(14,12,20,'+.66*a+')');c.fillStyle=g;c.fillRect(-900,-900,1800,1800);c.restore()}
/* cendre posée : bourrelet mat, poudreux ; bord doux, jamais de glaçon */
function depot(c,x0,x1,y,h,seed){const r=rn(seed),n=Math.max(4,Math.round((x1-x0)/13)),H=[],q=[];for(let i=0;i<=n;i++){const u=i/n;H.push([lp(x0,x1,u),y-h*Math.pow(Math.sin(Math.PI*(.03+.94*u)),.6)*(.6+r()*.5)])}for(let i=0;i<=5;i++)q.push([lp(x1+4,x0-4,i/5),y+2+r()*2]);const Z=H.concat(q);
  lisse(c,Z,1);c.fillStyle=T('cendre',.32);c.fill();c.save();c.clip();c.translate(-2,-h*.28);lisse(c,Z,1);c.fillStyle=T('cendre',.52);c.fill();c.translate(-2,-h*.26);lisse(c,Z,1);c.fillStyle=T('cendre',.73);c.fill();c.restore();
  c.fillStyle=T('cendre',.5,.8);for(let i=0;i<n*1.4;i++){const x=lp(x0-10,x1+10,r()),s=.7+r()*1.5;c.fillRect(x,y+r()*4,s*1.6,s)}}
/* cendre qui épouse une forme : P suit le dessus de la forme, h épaisseur ; le bas coule en langues molles */
function nappe(c,P,h,seed){const r=rn(seed),n=26,at=u=>{const k=u*(P.length-1),i=Math.min(P.length-2,k|0),f=k-i,a=P[Math.max(0,i-1)],b=P[i],d=P[i+1],e=P[Math.min(P.length-1,i+2)],q=j=>.5*((2*b[j])+(d[j]-a[j])*f+(2*a[j]-5*b[j]+4*d[j]-e[j])*f*f+(3*b[j]-a[j]-3*d[j]+e[j])*f*f*f);return[q(0),q(1)]};
  const ha=[],W=[];for(let i=0;i<=n;i++){const u=i/n,e=Math.pow(Math.sin(Math.PI*(.02+.96*u)),.55);ha.push(e);W.push(.55+.45*Math.sin(i*1.7+seed)+(r()-.5)*.4)}
  const ban=(k0,k1,v)=>{const H=[],Z=[];for(let i=0;i<=n;i++){const q=at(i/n);H.push([q[0],q[1]-h*k0*ha[i]]);Z.push([q[0],q[1]+h*k1*ha[i]*(.7+.9*W[i])])}lisse(c,H.concat(Z.reverse()),1);c.fillStyle=T('cendre',v);c.fill()};
  ban(.34,1.25,.36);ban(.36,.9,.54);ban(.38,.42,.75);c.fillStyle=T('cendre',.66,.8);for(let i=0;i<n;i++){const q=at(r()),z=(.7+r()*1.4)*Math.min(1,h/11);c.fillRect(q[0],q[1]+h*(1+r()*1.3),z*1.5,z)}}
/* lanterne de l'ordre : mêmes formes que LB.drawLantern, fer terni ; k 0 (vide) à 1 (Lumen argent). (x,y) centre du verre */
function lanterne(c,x,y,s,k,o){o=o||{};c.save();c.translate(x,y);c.rotate(o.a||0);c.scale(s,s);
  if(k>0&&o.halo!==0){const q=c.createRadialGradient(0,0,3,0,0,46);q.addColorStop(0,'rgba(238,242,246,'+.6*k+')');q.addColorStop(.35,'rgba(214,220,226,'+.24*k+')');q.addColorStop(1,'rgba(201,206,211,0)');c.fillStyle=q;c.fillRect(-46,-46,92,92)}
  const v=new Path2D('M-10.6 -9H10.600L8.8 12H-8.800Z');if(k>0){const g=c.createRadialGradient(0,2,1,0,1,15);g.addColorStop(0,T('argent',.4+.6*k));g.addColorStop(.5,T('argent',.25+.6*k));g.addColorStop(1,T('argent',.1+.42*k));c.fillStyle=g}else c.fillStyle=T('suie',.06);c.fill(v);
  if(k>0){const t=o.t||0,h=1+.08*Math.sin(t*9)+.05*Math.sin(t*15);for(const [w,z,q] of [[1.2,1,.8],[.6,.6,1]]){c.fillStyle=T('argent',q,k);c.beginPath();c.moveTo(Math.sin(t*5)*z,10-18*h*z);c.quadraticCurveTo(6*w,10-6*z,0,11);c.quadraticCurveTo(-6*w,10-6*z,Math.sin(t*5)*z,10-18*h*z);c.fill()}}
  else{poly(c,[[-9.6,-8],[-4,-8],[-7,10],[-8.2,10]],T('argent',.3,.35));poly(c,[[3,-8],[5,-8],[1,11],[-.5,11]],T('argent',.4,.25))}
  if(o.fele){/* éteinte, le verre est noir : la fêlure accroche le jour */const f=k>0?T('fer',.02):T('argent',.62,.9);brise(c,[[-8,-6],[-2,-1],[-4,4],[3,10]],f,1.1);brise(c,[[-2,-1],[6,-5]],f,.9)}
  /* o.ch 0 à 1 : elle a avalé la lumière du Veilleur. Le verre passe à l'or, la flamme monte, le chapeau se soulève */
  const ch=o.ch||0;if(ch>.01){const t=o.t||0,b=.5+.5*Math.sin(t*8),h=c.createRadialGradient(0,0,2,0,0,84+9*b);h.addColorStop(0,'rgba(255,226,160,'+.85*ch+')');h.addColorStop(.32,'rgba(250,178,84,'+.44*ch+')');h.addColorStop(1,'rgba(190,96,34,0)');c.fillStyle=h;c.fillRect(-94,-94,188,188);
    const g=c.createRadialGradient(0,1,1,0,1,16);g.addColorStop(0,'#fffdf4');g.addColorStop(.42,'#ffe6a6');g.addColorStop(.75,'#f7ae4c');g.addColorStop(1,'#b4601f');c.save();c.globalAlpha*=Math.min(1,ch*1.5);c.fillStyle=g;c.fill(v);poly(c,[[-7,-8],[-9,-9-9*ch],[9,-9-9*ch],[7,-8]],'#ffdf9a');c.fillStyle='#fffdf4';c.beginPath();c.moveTo(0,-12-7*ch-2*b);c.bezierCurveTo(7,-4,6,9,0,10.5);c.bezierCurveTo(-6,9,-7,-4,0,-12-7*ch-2*b);c.fill();c.restore()}
  const m=(d,w,z)=>{c.strokeStyle=T('fer',z);c.lineWidth=w;c.lineCap='round';c.stroke(new Path2D(d))};m('M-10.6 -9L-8.8 12M10.6 -9L8.8 12',1.9,.2);m('M-4.9 -9L-4.2 12.400M4.9 -9L4.2 12.4',1.2,.3);m('M-10.9 -8L-9 11.6',.8,.85);
  const toit=['M-14 -8.600Q-8.6 -11.6 -6.2 -17.400H6.200Q8.6 -11.6 14 -8.600Q0 -5.6 -14 -8.600Z','M-6.8 -17Q-3 -20.6 -1.6 -26H1.600Q3 -20.6 6.8 -17Q0 -15.4 -6.8 -17Z','M-10.6 11.400Q0 14.4 10.6 11.400L8 16.400Q0 18.8 -8 16.400Z'];
  toit.forEach((d,i)=>{const p=new Path2D(d);c.save();if(i<2&&ch>0){c.translate(0,-6.5*ch+.5*ch*Math.sin((o.t||0)*21));c.rotate(-.09*ch)}c.fillStyle=T('fer',.5);c.fill(p);c.save();c.clip(p);c.fillStyle=T('fer',.76);c.fillRect(-14,-27,11,46);c.fillStyle=T('fer',.26);c.fillRect(5,-27,12,46);c.restore();c.restore()});
  if(ch<.05)m('M-14 -8.600Q0 -5.4 14 -8.6',1.2,.8);m('M-10.6 11.400Q0 14.4 10.6 11.4',1,.75);c.strokeStyle=T('fer',.6);c.lineWidth=1.8;c.beginPath();c.arc(0,-30,3.4,0,TAU);c.stroke();c.restore()}
/* maillon et chaîne de fer */
function chaine(c,L,s,n,v){for(let i=0;i<n;i++){const u=(i+.5)/n,p=bz(L,u),q=bz(L,Math.min(1,u+.02)),a=Math.atan2(q[1]-p[1],q[0]-p[0]);c.save();c.translate(p[0],p[1]);c.rotate(a);const f=i%2;for(const [w,z,d] of [[s*.62,.04,0],[s*.38,v||.4,0],[s*.12,(v||.4)+.4,-s*.1]]){c.strokeStyle=T('fer',z);c.lineWidth=w;c.beginPath();c.ellipse(0,d,s*1.05,f?s*.2:s*.62,0,0,TAU);c.stroke()}c.restore()}}
return{R,T,P,piece,croute,volume,bz,mel,rang,etoffe,galon,fente,depot,nappe,lanterne,chaine,TAU,cl,ez,lp,rn,lg,poly,B,lisse,ligne,brise,forme}})();
