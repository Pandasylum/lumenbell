/* ---------- Phase III redessinée (planche docs/planches/c2-phare-sans-fond.html, validée le 21 déc. 2026) : outils de dessin communs, objet NV ----------
   Lots de fichiers : 48-p3-dessin (outils), 48-p3-tour-pieces (pièces du Phare, faites des pièces ANCIEN de l'Ancien), 48-p3-tentacule, 48-p3-tour (la tour vivante),
   48-p3-meduse (la Sans-Fond), 49-p3-sorts, 49-p3-contres, 49-p3-cine (entrée, passage, mort). Repère : celui des maquettes (sol G = 424, tour TX = 686).
   42, 45 et leurs « game » gardent les temps, les gestes et les points d'impact ; ils appellent NV pour dessiner.
   rev() dessine à la main un corps tourné (cloche, anneau, fût, membre) : un profil, des plans de ton nets, un trait d'encre, un liseré. Aucune 3D. */
const NV={};
(function(){
const TAU=Math.PI*2,PI=Math.PI,cl=v=>v<0?0:v>1?1:v,lp=(a,b,k)=>a+(b-a)*k,S01=(t,a,d)=>cl((t-a)/d),es=k=>{k=cl(k);return k*k*(3-2*k)},eo=k=>1-(1-cl(k))*(1-cl(k));
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647,H1=(i,k=0)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const G=424,TX=686,RAD=PI/180;
/* tons : bronze, laiton (filets), fer, os ; encre commune */
/* trait : fin et teinté dans la matière, comme la nouvelle Voix (jamais un cerne noir épais) */
const ENC='#160a16',KE=.4;
/* les tons sont ceux de l'Ancien de Rouille (ANCIEN : BR près, BL loin, FE fer) : le Phare est fait de lui */
const BRZ={encre:'#1b0e19',base:'#7c3d35',nuit:'#1b0e19',ombre:'#45222c',clair:'#9b4d3a',vif:'#cf835a',froid:'#4a3444',refl:'#5b4a58',lis:'#a6e3cc'};
const BRF={encre:'#140c18',base:'#42242f',nuit:'#140c18',ombre:'#25152a',clair:'#643637',vif:'#8c5447',froid:'#2c2236',refl:'#3d3a4c',lis:'#8fc9b6'};
const LAI={encre:'#1b0e19',base:'#9b4d3a',nuit:'#391c28',ombre:'#673131',clair:'#cf835a',vif:'#f8cda2',froid:'#5a3a40',refl:'#7a5a58',lis:'#ffe6c8'};
const FER={encre:'#130f1b',base:'#544a63',nuit:'#1a1526',ombre:'#332b45',clair:'#675e76',vif:'#9c92a6',froid:'#322c44',refl:'#4e5a70',lis:'#ddd3dd'};
const VDG='#4f9384',VDC='#86ccb6';
/* bandes de ton d'un corps tourné, en degrés depuis la face ; l = angle de la lumière (elle tourne avec la pièce) ; un reflet de mer remonte du côté de l'ombre */
const bandes=l=>{const s=l>25?-1:1,L=[];const f=(a,b,k)=>{a=Math.max(-90,Math.min(90,a));b=Math.max(-90,Math.min(90,b));if(b-a>1.5)L.push([a,b,k])};
  f(l-34,l+30,'clair');f(l-11,l+9,'vif');f(l+66,l+240,'ombre');f(l+100,l+240,'nuit');f(l-240,l-70,'ombre');f(l-240,l-102,'nuit');if(s>0)f(74,84,'refl');else f(-84,-74,'refl');return L};
/* rev : P = [[y, rayon], …] du haut vers le bas ; e(y) = aplatissement signé du cercle (négatif : vu d'en dessous) ;
   o = {t tons, enc largeur du trait, l angle de lumière, dedans(c) dessin rogné, sansTrait, sansLis, lisD liseré à droite} */
function rev(c,P,e,o={}){const T=o.t||BRZ,n=P.length,E=typeof e==='function'?e:()=>e,l=o.l??-44;
  /* les plans clairs partent en pointe du col et s'ouvrent vers la bouche, comme les plis de la Voix */
  const ouvre=(a,b,k,i)=>{if(k!=='vif'&&k!=='clair')return[a*RAD,b*RAD];const u=i/(n-1),m=k==='vif'?.06+.94*u:.5+.5*u,q=(a+b)/2,h=(b-a)/2*m;return[(q-h)*RAD,(q+h)*RAD]};
  const X=(i,a)=>P[i][1]*Math.sin(a),Y=(i,a)=>P[i][0]+E(P[i][0])*P[i][1]*Math.cos(a),e0=E(P[0][0]),e1=E(P[n-1][0]);
  const sil=()=>{c.beginPath();for(let i=n-1;i>=0;i--)i===n-1?c.moveTo(-P[i][1],P[i][0]):c.lineTo(-P[i][1],P[i][0]);
    c.ellipse(0,P[0][0],P[0][1],Math.max(.01,Math.abs(e0)*P[0][1]),0,PI,TAU);for(let i=1;i<n;i++)c.lineTo(P[i][1],P[i][0]);
    c.ellipse(0,P[n-1][0],P[n-1][1],Math.max(.01,Math.abs(e1)*P[n-1][1]),0,0,PI,e1<0);c.closePath()};
  c.lineJoin='round';sil();if(!o.sansTrait){c.strokeStyle=T.encre||ENC;c.lineWidth=(o.enc||2.2)*2*KE;c.stroke()}c.fillStyle=T.base;c.fill();
  if(!o.dedans){/* sans découpe : chaque plan suit exactement les bords haut et bas */
    const r0=P[0][1],r1=P[n-1][1],h0=Math.abs(e0)*r0,h1=e1*r1;for(const[a,b,k]of bandes(l)){const[A,B]=ouvre(a,b,k,0),[A1,B1]=ouvre(a,b,k,n-1),m=Math.max(1,Math.ceil((b-a)/14));c.beginPath();
      for(let j=0;j<=m;j++){const u=lp(A,B,j/m);c.lineTo(r0*Math.sin(u),P[0][0]-h0*Math.cos(u))}for(let i=0;i<n-1;i++){const g=ouvre(a,b,k,i)[1];c.lineTo(X(i,g),Y(i,g))}for(let j=m;j>=0;j--){const u=lp(A1,B1,j/m);c.lineTo(r1*Math.sin(u),P[n-1][0]+h1*Math.cos(u))}for(let i=n-2;i>=0;i--){const g=ouvre(a,b,k,i)[0];c.lineTo(X(i,g),Y(i,g))}c.closePath();c.fillStyle=T[k];c.fill()}
    /* pièce vivante : la nuit descend du col, un seul dégradé */
    if(o.peint&&P[n-1][0]-P[0][0]>14){const g=c.createLinearGradient(0,P[0][0],0,P[n-1][0]);g.addColorStop(0,'rgba(22,20,52,.62)');g.addColorStop(.55,'rgba(30,24,54,.16)');g.addColorStop(1,'rgba(255,196,130,.12)');sil();c.fillStyle=g;c.fill()}}
  else{c.save();sil();c.clip();
  for(const[a,b,k]of bandes(l)){const G=i=>ouvre(a,b,k,i),[A,B]=G(0),[A1,B1]=G(n-1),gx=a<=-90?4:0,dx=b>=90?4:0,yb=P[n-1][0]+Math.abs(e1)*P[n-1][1]+4;c.beginPath();
    c.moveTo(X(0,A)-gx,Y(0,A)-Math.abs(e0)*P[0][1]*2-2);for(let i=0;i<n;i++)c.lineTo(X(i,G(i)[0])-gx,Y(i,G(i)[0]));c.lineTo(X(n-1,A1)-gx,yb);c.lineTo(X(n-1,B1)+dx,yb);
    for(let i=n-1;i>=0;i--)c.lineTo(X(i,G(i)[1])+dx,Y(i,G(i)[1]));c.lineTo(X(0,B)+dx,Y(0,B)-Math.abs(e0)*P[0][1]*2-2);c.closePath();c.fillStyle=T[k];c.fill()}
  o.dedans(c);c.restore()}
  if(!o.sansLis){const g=l>25?1:-1;c.strokeStyle=T.lis;c.lineWidth=o.lw||1.3;c.lineCap='round';c.beginPath();for(let i=0;i<n;i++){const x=g*(P[i][1]-1),y=P[i][0];i?c.lineTo(x,y):c.moveTo(x,y)}for(let i=0;i<n;i++){const x=-g*(P[i][1]-.8),y=P[i][0];i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}}
/* corps tourné posé entre deux points ; P : [[u 0..1, rayon], …] ; la lumière reste en haut à gauche de l'écran */
function membre(c,x0,y0,x1,y1,P,o={}){const L=Math.hypot(x1-x0,y1-y0),a=Math.atan2(-(x1-x0),y1-y0),lx=-.55*Math.cos(a)-.83*Math.sin(a);c.save();c.translate(x0,y0);c.rotate(a);
  rev(c,P.map(([u,r])=>[u*L,r]),o.e??.16,{l:Math.asin(cl(lx*.5+.5)*2-1)/RAD*.72,...o});if(o.apres)o.apres(c,L);c.restore()}
/* bille d'articulation */
function bille(c,x,y,r,T=BRZ,clou=true){const d=(dx,dy,k,col)=>{c.fillStyle=col;c.beginPath();c.arc(x+dx*r,y+dy*r,r*k,0,TAU);c.fill()};d(0,0,1+1.1/r,T.encre||ENC);d(0,0,1,T.nuit);c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();d(-.1,-.1,.98,T.ombre);d(-.2,-.22,.9,T.base);d(-.34,-.36,.58,T.clair);d(-.45,-.47,.26,T.vif);c.restore();
  c.strokeStyle=T.lis;c.lineWidth=1.2;c.beginPath();c.arc(x,y,r-.8,PI*1.02,PI*1.5);c.stroke();
  if(clou){d(.04,.05,.38,LAI.encre);d(.02,.02,.34,LAI.base);d(-.04,-.05,.22,LAI.clair);d(-.08,-.1,.1,LAI.vif)}}
/* chaîne : maillons nets, un sur deux de profil */
function chaine(c,p,n,s,T=BRZ,de=1,a=n){const f=u=>{const v=1-u;return[0,1].map(k=>v*v*v*p[0][k]+3*v*v*u*p[1][k]+3*v*u*u*p[2][k]+u*u*u*p[3][k])};let q=f(0);
  if(de>1)q=f((de-1)/n);for(let i=de;i<=a;i++){const r=f(i/n),pl=i%2;c.save();c.translate((q[0]+r[0])/2,(q[1]+r[1])/2);c.rotate(Math.atan2(r[1]-q[1],r[0]-q[0]));const L=Math.hypot(r[0]-q[0],r[1]-q[1])*.72,h=pl?s*.62:s*.12;
    c.beginPath();c.ellipse(0,0,L,h,0,0,TAU);c.strokeStyle=T.encre||ENC;c.lineWidth=s*.64;c.stroke();c.strokeStyle=pl?T.base:T.ombre;c.lineWidth=s*.46;c.stroke();c.beginPath();c.ellipse(0,-.2,L,h,0,PI*1.05,PI*1.85);c.strokeStyle=pl?T.vif:T.clair;c.lineWidth=s*.2;c.stroke();c.restore();q=r}}
/* filet de laiton sur un corps tourné : arc visible à la hauteur y, rayon r, épaisseur w */
function filet(c,y,r,e,w,T=LAI){const a=Math.abs(e)*r,h=e<0,A=(f,g)=>{c.beginPath();const p=f*RAD,q=g*RAD;/* angles de face : -90 gauche, 90 droite */for(let i=0;i<=10;i++){const u=lp(p,q,i/10),x=r*Math.sin(u),yy=y+(h?-1:1)*a*Math.cos(u);i?c.lineTo(x,yy):c.moveTo(x,yy)}};
  c.lineCap='butt';A(-90,90);c.strokeStyle=T.encre||ENC;c.lineWidth=w+1.3;c.stroke();c.strokeStyle=T.base;c.lineWidth=w;c.stroke();A(28,90);c.strokeStyle=T.ombre;c.stroke();if(w>=2.2){A(62,90);c.strokeStyle=T.nuit;c.stroke()}
  c.save();c.translate(0,-w*.2);A(-80,2);c.strokeStyle=T.clair;c.lineWidth=w*.5;c.stroke();if(w>=2.2){A(-62,-24);c.strokeStyle=T.vif;c.lineWidth=w*.34;c.stroke()}c.restore()}
/* rivets d'un corps tourné : n sur le tour, décalés de rot ; vrais clous qui passent de face puis de dos */
function rivets(c,y,r,e,n,rot,s,T=LAI){/* un seul tracé par ton : cinq remplissages pour tout le tour */
  const V=[];for(let i=0;i<n;i++){const a=rot+i*TAU/n,z=Math.cos(a);if(z<.12)continue;V.push([r*Math.sin(a),y+e*r*z,s*(.35+.65*z)])}
  const P=(f,col,d)=>{let n=0;c.beginPath();for(const v of V)if(f==null||(v[0]>r*.45)===f){d(v);n++}if(n){c.fillStyle=col;c.fill()}},E=(x,y,a,b)=>{c.moveTo(x+a,y);c.ellipse(x,y,a,b,0,0,TAU)};
  P(null,T.encre||ENC,v=>E(v[0],v[1]+.5,v[2]+.5,s+.5));for(const f of[false,true]){P(f,f?T.ombre:T.base,v=>E(v[0],v[1],v[2],s));P(f,f?T.base:T.vif,v=>E(v[0]-v[2]*.25,v[1]-s*.3,v[2]*.45,s*.4))}}
/* vert-de-gris qui coule d'un filet */
function vert(c,y,r,e,L){c.lineCap='round';for(const[d,h,w]of L){const a=d*RAD,x=r*Math.sin(a),yy=y+e*r*Math.cos(a);c.globalAlpha=.55;c.strokeStyle=VDG;c.lineWidth=w*Math.cos(a);c.beginPath();c.moveTo(x,yy);c.quadraticCurveTo(x+1.5,yy+h*.5,x+Math.sin(a)*h*.12,yy+h);c.stroke();c.globalAlpha=.6;c.strokeStyle=VDC;c.lineWidth=w*.28;c.beginPath();c.moveTo(x-w*.25,yy);c.lineTo(x-w*.2,yy+h*.6);c.stroke()}c.globalAlpha=1}
/* plaque : forme libre, un ton, des plans nets, encre, liseré : d = tracé SVG ; plans = [[tracé, couleur]] ; lis = tracé du bord éclairé */
/* le trait d'une plaque : sa couleur, poussée vers la nuit */
const EC=new Map(),encre=h=>{let e=EC.get(h);if(!e){const n=/^#[0-9a-f]{6}$/i.test(h)?parseInt(h.slice(1),16):0x203040,m=(v,b)=>Math.round(v*.2+b*.8);EC.set(h,e=`rgb(${m(n>>16&255,16)},${m(n>>8&255,18)},${m(n&255,32)})`)}return e};
const PT=new Map(),P2=d=>{let p=PT.get(d);if(!p)PT.set(d,p=new Path2D(d));return p};
function plaque(c,d,col,plans=[],lis=null,enc=2.2,lc=BRZ.lis){const p=P2(d);c.lineJoin='round';c.lineCap='round';c.strokeStyle=encre(col);c.lineWidth=enc*2*KE;c.stroke(p);c.fillStyle=col;c.fill(p);if(plans.length){c.save();c.clip(p);for(const[q,k,w]of plans){if(w){c.strokeStyle=k;c.lineWidth=w;c.stroke(P2(q))}else{c.fillStyle=k;c.fill(P2(q))}}c.restore()}if(lis){c.strokeStyle=lc;c.lineWidth=1.2;c.stroke(P2(lis))}}
/* courbe lisse par les milieux ; pts = [x, y, …] */
function lisse(c,p,n,rev_){const q=i=>rev_?(n-1-i)*2:i*2;c.lineTo(p[q(0)],p[q(0)+1]);for(let i=1;i<n-1;i++){const a=q(i),b=q(i+1);c.quadraticCurveTo(p[a],p[a+1],(p[a]+p[b])/2,(p[a+1]+p[b+1])/2)}c.lineTo(p[q(n-1)],p[q(n-1)+1])}
/* lueur : un seul sprite par couleur, mis à l'échelle (au lieu d'un dégradé créé à chaque image) */
/* mémoire (LB.mem) : tout calque gardé passe par toile() ; memo() et reserve() déclarent ce qu'il faut oublier quand l'ensemble est libéré (le prochain accès refait) */
const TR=LB.mem.tracker(),OUBLI=[];
const memo=fn=>{let v=null;OUBLI.push(()=>{v=null});return()=>v||(v=fn())},reserve=m=>{OUBLI.push(()=>m.clear());return m};
const libere=()=>{TR.free();for(const f of OUBLI)f()};LB.mem.set('phare-pieces',{uses:['menu','intro','outro','p3'],free:libere});LIS2.fr.push(libere);
const LU=reserve(new Map());
function toile(w,h){LB.mem.use('phare-pieces');const e=TR.add(document.createElement('canvas'));e.width=Math.max(1,Math.ceil(w));e.height=Math.max(1,Math.ceil(h));return e}
function lueur(c,x,y,r,rgb,a,ry){if(!(r>0)||!(a>0))return;let e=LU.get(rgb);if(!e){e=toile(96,96);const q=e.getContext('2d'),g=q.createRadialGradient(48,48,0,48,48,48);g.addColorStop(0,`rgba(${rgb},1)`);g.addColorStop(.35,`rgba(${rgb},.5)`);g.addColorStop(.7,`rgba(${rgb},.14)`);g.addColorStop(1,`rgba(${rgb},0)`);q.fillStyle=g;q.fillRect(0,0,96,96);LU.set(rgb,e)}
  const o=c.globalAlpha;c.globalAlpha=o*cl(a);c.drawImage(e,x-r,y-(ry||r),2*r,2*(ry||r));c.globalAlpha=o}
/* ruban effilé : pts [[x,y],…] de la queue à la tête, tons [[demi-largeur, couleur]], fin : part de la largeur à la tête ; q : flottement */
const BA=new Float32Array(96),BB=new Float32Array(96);
function ruban(c,pts,tons,o={}){const n=Math.min(pts.length,46);if(n<3)return;const t=o.t||0;for(const[w,col,l=1]of tons){const i0=Math.floor((n-1)*(1-l)),m=n-i0;if(m<3)continue;
    for(let j=0;j<m;j++){const i=i0+j,p=pts[i],a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,u=j/(m-1),h=w*Math.pow(u,o.p||.8)*(u>.86?Math.sqrt(cl((1-u)/.14+.12)):1)*(1+(o.v??.12)*Math.sin(j*1.9-t*22));
      BA[j*2]=p[0]-dy/L*h;BA[j*2+1]=p[1]+dx/L*h;BB[j*2]=p[0]+dy/L*h;BB[j*2+1]=p[1]-dx/L*h}
    c.fillStyle=col;c.beginPath();c.moveTo(BA[0],BA[1]);lisse(c,BA,m);lisse(c,BB,m,true);c.closePath();c.fill()}}
/* pièce cuite : (ox, oy, w, h) dans son repère ; s finesse */
const KP=1.9;
function cuire(ox,oy,w,h,fn,s=KP,mat){const g=document.createElement('canvas');g.width=Math.ceil(w*s);g.height=Math.ceil(h*s);const q=g.getContext('2d',{willReadFrequently:true});q.setTransform(s,0,0,s,-ox*s,-oy*s);fn(q);if(mat)peindre(q,ox,oy,w,h,s,mat.g||1,mat);
  /* la marge vide est coupée : elle coûtait autant à poser que le dessin */
  const W=g.width,H=g.height,D=new Uint32Array(q.getImageData(0,0,W,H).data.buffer);let x0=W,y0=H,x1=-1,y1=-1;for(let y=0;y<H;y++)for(let x=0,i=y*W;x<W;x++,i++)if(D[i]>>>24){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;y1=y}
  if(x1<0){x0=y0=0;x1=y1=0}x0=Math.max(0,x0-2);y0=Math.max(0,y0-2);x1=Math.min(W-1,x1+2);y1=Math.min(H-1,y1+2);const e=toile(x1-x0+1,y1-y0+1);e.getContext('2d').drawImage(g,-x0,-y0);g.width=g.height=0;return{e,ox:ox+x0/s,oy:oy+y0/s,w:e.width/s,h:e.height/s}}
/* lot : plusieurs pièces immobiles posées en un seul calque, cuit au pixel près de l'écran (même image, une copie au lieu de dix) ;
   dès que quelque chose bouge (clé ou repère changé), dessin direct. cle : ce dont l'image dépend ; (x, y, w, h) : cadre local */
const LOTS=reserve(new Map());const pareil=(a,b)=>{if(!a||a.length!==b.length)return false;for(let i=0;i<b.length;i++)if(typeof b[i]==='number'?!(Math.abs(a[i]-b[i])<1):a[i]!==b[i])return false;return true};
/* cle : noms et nombres ; un nombre compte pour 1 quand l'écart commence à se voir (un huitième de pixel) */
function lot(id,c,cle,x,y,w,h,fn){const m=c.getTransform(),fe=m.e-Math.floor(m.e),ff=m.f-Math.floor(m.f),k=[...cle,m.a*2000,m.d*2000];/* un tremblement d'écran déplace le calque au pixel entier : pas besoin de le refaire */let L=LOTS.get(id);if(!L)LOTS.set(id,L={n:0,k:null,ok:false,e:null});
  if(!pareil(L.k,k)){L.k=k;L.n=0;L.ok=false}else L.n++;if(L.n<3||c.globalAlpha!==1||Math.abs(m.b)+Math.abs(m.c)>1e-6)return fn(c);
  if(!L.ok){L.fe=fe;L.ff=ff;L.X=Math.floor(x*m.a+fe)-2;L.Y=Math.floor(y*m.d+ff)-2;const W=Math.ceil(w*m.a)+5,H=Math.ceil(h*m.d)+5;if(!L.e)L.e=toile(W,H);else{L.e.width=W;L.e.height=H}const q=L.e.getContext('2d');q.setTransform(m.a,0,0,m.d,fe-L.X,ff-L.Y);fn(q);L.ok=true}
  c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(L.e,Math.round(m.e-L.fe)+L.X,Math.round(m.f-L.ff)+L.Y);c.restore()}
/* cale : petit calque refait à chaque image, au pixel près ; fn y peint avec « source-atop » au lieu d'une découpe (la découpe lissée coûte cher) */
const CALES=reserve(new Map());function cale(id,c,x,y,w,h,fn,garde){const m=c.getTransform();let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[u,v]of[[x,y],[x+w,y],[x,y+h],[x+w,y+h]]){const X=u*m.a+v*m.c+m.e,Y=u*m.b+v*m.d+m.f;x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y)}
  x0=Math.floor(x0)-1;y0=Math.floor(y0)-1;const W=Math.ceil(x1)-x0+1,H=Math.ceil(y1)-y0+1;let e=CALES.get(id);if(!e)CALES.set(id,e=toile(W+24,H+24));if(garde){const k=garde+'|'+W+'|'+H+'|'+m.a+'|'+(m.e-x0).toFixed(1)+'|'+(m.f-y0).toFixed(1);if(e.k===k&&!e.saute){e.saute=1;c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(e,0,0,W,H,x0,y0,W,H);c.restore();return}e.k=k;e.saute=0}const q=e.getContext('2d');if(e.width<W||e.height<H||e.width>2*W+48){e.width=W+24;e.height=H+24}else{q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,e.width,e.height)}
  /* garde : un détail minuscule et lent n'est refait qu'une image sur deux */
  q.setTransform(m.a,m.b,m.c,m.d,m.e-x0,m.f-y0);q.globalAlpha=1;q.globalCompositeOperation='source-over';fn(q);c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(e,0,0,W,H,x0,y0,W,H);c.restore()}
/* matière : touches de pinceau posées sur une pièce cuite, en « overlay » : la couleur vit, l'encre reste noire. Tout est cuit, rien ne coûte par image.
   o = {a sens des touches (rad), rouille, vert : quantité} */
function peindre(q,x,y,w,h,s,seed,o={}){const e=document.createElement('canvas');e.width=q.canvas.width;e.height=q.canvas.height;const c=e.getContext('2d'),r=rnd(seed*97+13),A=o.a??1.45,S=w*h/1000;c.setTransform(s,0,0,s,-x*s,-y*s);
  const passe=(n,col,l,ep,da,gx)=>{c.fillStyle=col;for(let i=0;i<n;i++){const u=r(),v=r(),px=x+w*(gx?gx(u):u),py=y+h*v,L=l*(.45+r()),W=ep*(.4+r()*.9),a=A+(r()-.5)*da,ca=Math.cos(a),sa=Math.sin(a),k=(r()-.5)*L*.22;c.globalAlpha=.45+.55*r();
      /* une touche : corps effilé, poils qui se séparent au bout */
      c.beginPath();c.moveTo(px-ca*L*.5,py-sa*L*.5);c.quadraticCurveTo(px-sa*(W+k),py+ca*(W+k),px+ca*L*.5-sa*W*.5,py+sa*L*.5+ca*W*.5);c.lineTo(px+ca*L*.34,py+sa*L*.34);c.lineTo(px+ca*L*.46+sa*W*.45,py+sa*L*.46-ca*W*.45);c.quadraticCurveTo(px+sa*(W-k)*.8,py-ca*(W-k)*.8,px-ca*L*.5,py-sa*L*.5);c.fill()}};
  /* d'abord un dégradé doux le long de la forme (lune en haut à gauche, nuit bleue en bas à droite), puis de longues touches, peu nombreuses */
  const dg=c.createLinearGradient(x+w*.12,y+h*.1,x+w*.8,y+h*.95);dg.addColorStop(0,'rgba(255,226,186,.34)');dg.addColorStop(.36,'rgba(255,190,130,.08)');dg.addColorStop(.58,'rgba(24,26,66,.24)');dg.addColorStop(1,'rgba(14,18,56,.66)');c.fillStyle=dg;c.fillRect(x,y,w,h);
  passe(S*.75,'rgba(255,205,140,.26)',58,4.2,.16,u=>u*u*.95);passe(S*.8,'rgba(16,26,54,.36)',62,4.8,.16,u=>1-u*u*.9);passe(S*.55*(o.rouille??1),'rgba(240,112,48,.30)',34,7,.5);passe(S*.3*(o.vert??1),'rgba(70,200,176,.24)',44,3,.14);
  c.globalAlpha=1;c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='destination-in';c.drawImage(q.canvas,0,0);q.save();q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='overlay';q.globalAlpha=o.f??1;q.drawImage(e,0,0);q.globalCompositeOperation='source-atop';q.globalAlpha=.22*(o.f??1);q.drawImage(e,0,0);q.restore();e.width=e.height=0}
const clePose=(p,N)=>{const s=[];for(const n of N){const q=p[n];if(q)s.push(n,q.x*8,q.y*8,(q.r||0)*900,(q.sx??1)*500,(q.sy??1)*500)}return s};
const poser=(c,b)=>c.drawImage(b.e,b.ox,b.oy,b.w,b.h);
/* étoile de lumière à quatre branches fines */
function eclat(c,x,y,r,col,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.fillStyle=col;c.beginPath();for(let i=0;i<8;i++){const a=i*PI/4,q=i%2?r*.13:(i%4?r*.62:r);i?c.lineTo(Math.cos(a)*q,Math.sin(a)*q):c.moveTo(q,0)}c.closePath();c.fill();c.restore()}
Object.assign(NV,{KE,encre,TAU,PI,cl,lp,S01,es,eo,rnd,H1,G,TX,RAD,ENC,BRZ,BRF,LAI,FER,VDG,VDC,rev,membre,bille,chaine,filet,rivets,vert,plaque,P2,lisse,lueur,ruban,toile,cuire,poser,eclat,lot,cale,clePose,peindre,memo,reserve,vive:()=>LB.mem.use('phare-pieces')});
})();
