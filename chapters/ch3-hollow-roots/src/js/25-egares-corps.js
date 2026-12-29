/* ---------- EG : les neuf égarés, un dessin par personne (planche validée docs/planches/c3-egares.html, 21 déc. 2026 ; décision docs/decisions/2026-12-21-egares.md).
   Fixe (tronc, tête, racines, plaques, pieds) : cuit une fois par égaré, à sa taille d'écran (ensemble LB.mem « c3-eg2 »). Vivant (bras, jambes, cou, mains, tissus, mèches, yeux) : tracé à chaque image.
   Lumière : la lune derrière, en haut à droite (liseré froid) ; la lanterne à gauche (plan clair, filet chaud). Elle ne tourne pas avec les membres.
   EG.egare(o) dessine dans X, pieds en 0. o : id (0 à 8 : la personne), t, mo (0 villageois, 1 égaré), raise, reach, bow, tw, hx, crouch, nod, mouth, eyes, rage, beat, spk (racines) ;
   poses couche, assis, pend ; mir (tourné vers la droite), anc (origine à la ceinture) ; sj (sans la jambe du fond), sv (en rage, sève dans une racine sur deux). ---------- */
const EG=(()=>{
const cl=(v,a,b)=>{a=a==null?0:a;b=b==null?1:b;return v<a?a:v>b?b:v},mix=(a,b,u)=>a+(b-a)*u,sm=x=>{x=cl(x);return x*x*(3-2*x)},TA=6.2832;
const RIM='#d6d6a0',WARM='#ffbe6e',SEVE='#b9cf5a';
/* tons : [ombre profonde, ombre, aplat, clair] */
const BOIS=['#130e09','#251b11','#3f301e','#5f4b30'],BOISL=['#120d08','#1c150d','#2b2015','#3c2f1e'];
const DRAP={brun:['#1d150e','#33261a','#523f2b','#745b3e'],prune:['#17121d','#2b2235','#463957','#66557b'],canard:['#0d1a1a','#18302f','#28504e','#3f7370'],
  rouille:['#20120c','#3d2218','#63382a','#8a5440'],olive:['#17190e','#2c2f1b','#494d2d','#6c7145'],ardoise:['#13171c','#232b34','#3b4856','#596a7b'],
  paille:['#221c12','#40351f','#6b5b38','#978357'],lin:['#24211a','#47412f','#79704f','#a79c74']};
const PEAU=[['#211d14','#413a28','#716848','#a0956c'],['#1d2017','#39422f','#62704f','#8fa078'],['#241f14','#463c27','#7a6b46','#ab9a68']];
/* accord au fond : les deux tons d'ombre prennent le bleu-vert de la nuit, l'aplat et le clair gardent leur couleur (un peu plus francs) */
const _h=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),_m=(a,b,u)=>{const A=_h(a),B=_h(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*u).toString(16).padStart(2,'0')).join('')},
  _sat=(h,k)=>{const A=_h(h),g=(A[0]*.3+A[1]*.59+A[2]*.11);return'#'+A.map(v=>Math.max(0,Math.min(255,Math.round(g+(v-g)*k))).toString(16).padStart(2,'0')).join('')},
  nuit=P=>{P[0]=_m(P[0],'#0f2a34',.42);P[1]=_m(P[1],'#1d4450',.3);P[2]=_sat(P[2],1.1);P[3]=_sat(P[3],1.08)};
nuit(BOIS);nuit(BOISL);for(const k in DRAP)nuit(DRAP[k]);PEAU.forEach(nuit);
/* matière peinte : LB.da.matiere, dans les tons de la pièce (clair côté lanterne, ombre et reflet froid côté lune) ; cuite avec la pièce */
const al_=(h,a)=>{const q=_h(h);return'rgba('+q[0]+','+q[1]+','+q[2]+','+a+')'};
function touches(c,p,d,P){const a=c.globalAlpha,w=P===BOIS||P===BOISL,b=LB.da.bornes(d);
  /* le volume d'abord : clair en haut côté lanterne, la nuit en bas */
  const g=c.createLinearGradient(b[0],b[1],b[0]+b[2]*.4,b[1]+b[3]);g.addColorStop(0,al_(P[3],.34));g.addColorStop(.42,al_(P[2],0));g.addColorStop(1,al_(P[0],.5));c.fillStyle=g;c.fill(p);
  /* puis la touche, fondue, et des poils de pinceau fins dans le sens de la pièce */
  LB.da.matiere(c,p,d,{lum:al_(P[3],.13),omb:al_(P[1],.2),froid:'rgba(96,150,150,'+(w?.05:.1)+')',acc:al_(_m(P[3],'#fff0c0',.3),.18)});
  if(b[2]*b[3]>350&&!PEAU.includes(P)&&!w){const m=Math.min(b[2],b[3]),an=b[3]>b[2]*1.2?1.42:b[2]>b[3]*1.3?.1:.95,n=Math.min(26,Math.round(b[2]*b[3]/170)),q=Math.round(Math.abs(b[0]*5+b[1]*11))%997+3;
    LB.da.brush(c,p,[b[0],b[1],b[2]*.75,b[3]*.8],n,al_(P[3],.4),q,an,m*.42,.75);LB.da.brush(c,p,b,n,al_(P[0],.42),q+5,an,m*.42,.85)}c.globalAlpha=a}
let G=null,RES=1,LT=0,MI=1;
/* cran de lumière : une pièce penchée de a est cuite avec l'ombre et le liseré remis d'aplomb (la lune ne tourne pas avec le corps) */
const cran=a=>{LT=Math.abs(a)<.34?0:Math.round(a/.5)*.5};
const M=new Map();
LB.mem.set('c3-eg2',{uses:['p1','p2'],free:()=>{for(const s of M.values())if(s)LB.mem.zero(s.e);M.clear()}});
/* ---- cuisson ---- */
let S2=null;
function bande(c,p,dx,dy,col,a){dx*=MI;if(LT){const k=Math.cos(LT),n=Math.sin(LT),x=dx*k+dy*n;dy=dy*k-dx*n;dx=x}const W=c.canvas.width,H=c.canvas.height;if(!S2){S2=document.createElement('canvas')}if(S2.width<W||S2.height<H){S2.width=Math.max(W,S2.width);S2.height=Math.max(H,S2.height)}
  const s=S2.getContext('2d');s.setTransform(1,0,0,1,0,0);s.globalCompositeOperation='source-over';s.clearRect(0,0,S2.width,S2.height);const m=c.getTransform();s.setTransform(m);s.fillStyle=col;s.fill(p);s.globalCompositeOperation='destination-out';s.fillStyle='#000';s.translate(dx,dy);s.fill(p);
  c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha*=a==null?1:a;c.drawImage(S2,0,0);c.restore()}
const PH=d=>typeof d==='string'?new Path2D(d):d;
/* une pièce en volume : aplat, ombre du côté de la lune (dos), plan clair côté lanterne, filet chaud, liseré de lune */
function vol(c,d,P,o){o=o||{};const p=PH(d),s=o.s==null?9:o.s,l=o.l==null?5:o.l;c.fillStyle=P[2];c.fill(p);
  if(s){bande(c,p,-s,-s*.22,P[1]);bande(c,p,-s*.42,-s*.12,P[0])}if(l)bande(c,p,l,l*.35,P[3]);
  if(o.t!==0){const q=o.bx||(typeof d==='string'?d:null);if(q)touches(c,p,q,P)}
  if(o.det){c.save();c.clip(p);o.det(c,p);c.restore()}
  if(o.w!==0)bande(c,p,o.w||1.2,.2,WARM,o.wa==null?.34:o.wa);if(o.r!==0){const z=(o.r||1.7)*.58;bande(c,p,-z,z*1.05,RIM,Math.min(.9,(o.ra==null?.62:o.ra)+.08))}return p}
const trait=(c,d,col,w,a)=>{c.save();if(a!=null)c.globalAlpha*=a;c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(PH(d));c.restore()};
const plein=(c,d,col,a)=>{c.save();if(a!=null)c.globalAlpha*=a;c.fillStyle=col;c.fill(PH(d));c.restore()};
/* pièce creuse (racines, cornes) : on ne pose que ses pavés utiles, coupés en deux tant que le vide se resserre ; 1 pixel commun à la couture */
/* un pavé de plus coûte autant que 700 pixels : on ne coupe que si le vide enlevé rapporte plus */
const PAV=700;
function paves(d,W,R,L,n){const [x0,y0,x1,y1]=R;let a=1e9,b=1e9,c=-1,e=-1;for(let y=y0;y<=y1;y++){const q=y*W;for(let x=x0;x<=x1;x++)if(d[q+x]>>>24){if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;e=y}}if(c<0)return 0;const A=(c-a+1)*(e-b+1)+PAV;
  if(n<7&&A>PAV*2.4){const v=c-a>e-b,m=v?(a+c)>>1:(b+e)>>1,P=[],s=paves(d,W,v?[a,b,m,e]:[a,b,c,m],P,n+1)+paves(d,W,v?[m,b,c,e]:[a,m,c,e],P,n+1);if(s<A*.97){L.push(...P);return s}}L.push([a,b,c-a+1,e-b+1]);return A}
/* brouillons de cuisson vidés tout de suite : ils ne retiennent aucune mémoire */
const rendre=e=>{LB.mem.zero(e);LB.mem.zero(S2)};
function cuit(key,box,fn,tout){LB.mem.use('c3-eg2');const kk=key+'|'+HZ+'|'+RES+(LT?'|'+LT:'')+(MI<0?'m':'');let s=M.get(kk);if(s!==undefined)return s;if(AM&&!tout&&performance.now()>AM){AR=true;return null}LB.prep.point();
  const e=document.createElement('canvas');e.width=Math.ceil(box[2]*RES);e.height=Math.ceil(box[3]*RES);const c=e.getContext('2d',{willReadFrequently:true});c.setTransform(RES,0,0,RES,-box[0]*RES,-box[1]*RES);fn(c);
  if(HZ){c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';c.fillStyle='rgba('+FOG+','+HZ+')';c.fillRect(0,0,e.width,e.height)}
  const W=e.width,H=e.height,d=new Uint32Array(c.getImageData(0,0,W,H).data.buffer);let x0=W,y0=H,x1=-1,y1=-1;for(let y=0;y<H;y++){const q=y*W;for(let i=0;i<W;i++)if(d[q+i]>>>24){if(i<x0)x0=i;if(i>x1)x1=i;if(y<y0)y0=y;y1=y}}
  if(x1<0){rendre(e);M.set(kk,null);return null}
  const o=document.createElement('canvas');o.width=x1-x0+1;o.height=y1-y0+1;o.getContext('2d').drawImage(e,-x0,-y0);rendre(e);
  s={e:o,x:box[0]+x0/RES,y:box[1]+y0/RES,w:o.width/RES,h:o.height/RES,r:1/RES};{const L=[];paves(d,W,[x0,y0,x1,y1],L,0);if(L.length>1)s.p=L.map(q=>[q[0]-x0,q[1]-y0,q[2],q[3]]);}M.set(kk,s);return s}
/* pas d'à-coup : deux pièces remises d'aplomb par image au plus ; en attendant son tour, la pièce garde sa lumière de repos (la préparation, LB.prep, ne cuit que celle-là) */
let FT=-1,BN=0;
/* cuisson d'avance (24 ms de pièces ne tombent plus dans une seule image) : EG.amorce(ms,fn) joue fn à blanc et ne cuit que pendant ms ; renvoie true quand il ne manque plus rien */
let AM=0,AR=false,AC=null;
function amorce(ms,fn){if(!AC){AC=document.createElement('canvas');AC.width=AC.height=1}const X0=X,G0=G,R0=RES,H0=HZ,O0=OC;X=G=AC.getContext('2d');X.setTransform(1,0,0,1,-1e4,-1e4);AM=performance.now()+ms;AR=false;OC=null;try{fn()}finally{AM=0;X=X0;G=G0;RES=R0;HZ=H0;OC=O0}return !AR}
/* au loin dans la brume, les filets de moins d'un pixel ne se voient pas : on ne les trace pas */
const LOIN=()=>HZ>.16;
/* pièces cachées : OC = surfaces pleines (buste, jupe) des égarés placés devant, en pixels ; ce qui tombe entier dedans n'est pas dessiné */
let OC=null;
/* ENT : pièces posées entières ; penchées ou agrandies par une caméra, les pavés laissaient voir leurs coutures */
let ENT=false;
const dans=(P,Q)=>{for(let i=0;i<4;i++){const a=Q[i],b=Q[(i+1)&3],ex=b[0]-a[0],ey=b[1]-a[1];for(let j=0;j<8;j+=2)if(ex*(P[j+1]-a[1])-ey*(P[j]-a[0])<0)return false}return true};
const cache=(m,x,y,w,h)=>{const ax=m.a*x+m.c*y+m.e,ay=m.b*x+m.d*y+m.f,bx=m.a*w,by=m.b*w,cx=m.c*h,cy=m.d*h,P=[ax,ay,ax+bx,ay+by,ax+bx+cx,ay+by+cy,ax+cx,ay+cy];for(const Q of OC)if(dans(P,Q))return true;return false};
const cacheL=(L,e)=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of L){if(p[0]<a)a=p[0];if(p[0]>c)c=p[0];if(p[1]<b)b=p[1];if(p[1]>d)d=p[1]}return cache(G.getTransform(),a-e,b-e,c-a+2*e,d-b+2*e)};

const pose=(key,box,fn)=>{let s;if(LT&&!M.has(key+'|'+HZ+'|'+RES+'|'+LT+(MI<0?'m':''))&&(LB.prep.actif()||++BN>2)){const z=LT;LT=0;s=cuit(key,box,fn);LT=z}else s=cuit(key,box,fn);if(!s)return;let oc=OC&&OC.length?G.getTransform():null;if(oc&&cache(oc,s.x,s.y,s.w,s.h))return;if(ENT)oc=null;const r=s.r;if(oc&&s.w*s.h>2400){const CS=26,W=s.e.width,H=s.e.height,R=[];let vu=0,tot=0;
      for(const q of s.p||[[0,0,W,H]]){const mx_=Math.max(1,Math.round(q[2]*r/CS)),my=Math.max(1,Math.round(q[3]*r/CS));for(let j=0;j<my;j++){let run=null;for(let i=0;i<mx_;i++){const x0=q[0]+Math.floor(q[2]*i/mx_),x1=Math.min(q[0]+q[2],q[0]+Math.floor(q[2]*(i+1)/mx_)+1),y0=q[1]+Math.floor(q[3]*j/my),y1=Math.min(q[1]+q[3],q[1]+Math.floor(q[3]*(j+1)/my)+1);tot++;if(cache(oc,s.x+x0*r,s.y+y0*r,(x1-x0)*r,(y1-y0)*r)){run=null;continue}vu++;if(run)run[2]=x1-run[0];else R.push(run=[x0,y0,x1-x0,y1-y0])}}}
      if(vu===0)return;if((tot-vu)*CS*CS/r/r>(R.length-(s.p?s.p.length:1))*PAV*1.2){for(const q of R)G.drawImage(s.e,q[0],q[1],q[2],q[3],s.x+q[0]*r,s.y+q[1]*r,q[2]*r,q[3]*r);return}}
  if(!s.p||ENT){G.drawImage(s.e,s.x,s.y,s.w,s.h);return}for(const q of s.p)if(!oc||!cache(oc,s.x+q[0]*r,s.y+q[1]*r,q[2]*r,q[3]*r))G.drawImage(s.e,q[0],q[1],q[2],q[3],s.x+q[0]*r,s.y+q[1]*r,q[2]*r,q[3]*r)};
/* ---- lignes souples ---- */
const cr=(P,n)=>{const R=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(let j=0;j<n;j++){const t=j/n,t2=t*t,t3=t2*t,f=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t2+(3*b[k]-a[k]-3*c[k]+d[k])*t3);R.push([f(0),f(1)])}}R.push(P[P.length-1].slice());return R};
function bords(L,wf){const n=L.length,A=[],B=[];for(let i=0;i<n;i++){const a=L[Math.max(0,i-1)],b=L[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=wf(i/(n-1)),nx=-dy/l,ny=dx/l;A.push([L[i][0]+nx*w[0],L[i][1]+ny*w[0],nx,ny]);B.push([L[i][0]-nx*w[1],L[i][1]-ny*w[1],-nx,-ny])}return[A,B]}
function suite(p,Q,mv){const n=Q.length;if(mv)p.moveTo(Q[0][0],Q[0][1]);else p.lineTo(Q[0][0],Q[0][1]);for(let i=1;i<n-1;i++)p.quadraticCurveTo(Q[i][0],Q[i][1],(Q[i][0]+Q[i+1][0])/2,(Q[i][1]+Q[i+1][1])/2);p.lineTo(Q[n-1][0],Q[n-1][1])}
/* ruban fermé ajouté à un tracé */
function rubanP(p,L,w0,w1,nœud,ef){const [A,B]=bords(L,u=>{const w=(w0+(w1-w0)*Math.pow(u,.8))/2*(nœud?1+nœud*Math.sin(u*17+w0):1)*(ef?Math.sqrt(Math.min(1,(u+.004)/.16)):1);return[w,w]});suite(p,A,true);suite(p,B.reverse(),false);p.closePath()}
/* largeurs clés [[u,gauche,droite]…] */
const prof=K=>u=>{let i=0;while(i<K.length-2&&u>K[i+1][0])i++;const a=K[i],b=K[i+1],q=sm((u-a[0])/(b[0]-a[0]));return[mix(a[1],b[1],q),mix(a[2],b[2],q)]};
/* membre vivant : un seul contour ; ombre, clair et liseré glissent d'un bord à l'autre selon l'orientation (la lumière reste en place) */
function membre(c,L,wf,P,o){o=o||{};if(OC&&OC.length&&cacheL(L,18))return[L,L];let [A,B]=bords(L,wf),n=L.length;const AA=A,BB=B;if(o.i0>0){A=A.slice(o.i0);B=B.slice(o.i0);n-=o.i0;if(n<2)return[AA,BB]}
  c.fillStyle=mx(P[o.f?1:2]);c.beginPath();suite(c,A,true);suite(c,B.slice().reverse(),false);c.closePath();c.fill();
  const plan=(lx,ly,k,col,al)=>{c.fillStyle=col;c.beginPath();for(const [E,F]of[[A,B],[B,A]]){let on=false;const I=[];for(let i=0;i<n;i++){const d=cl(E[i][2]*lx*MI+E[i][3]*ly)*k,x=E[i][0]+(F[i][0]-E[i][0])*d,y=E[i][1]+(F[i][1]-E[i][1])*d;I.push([x,y]);if(d>.02)on=true}
      if(!on)continue;suite(c,E,true);suite(c,I.reverse(),false);c.closePath()}if(al!=null){c.save();c.globalAlpha*=al;c.fill();c.restore()}else c.fill()};
  plan(.86,.5,o.f?.4:.5,mx(P[o.f?0:1]));if(!o.f)plan(-.94,-.34,.26,mx(P[3]));
  if(o.det&&!LOIN()){c.save();o.det(c,AA,BB,L);c.restore()}
  /* liseré : filet d'épaisseur variable */
  const fil=(lx,ly,w,col,al)=>{c.save();c.globalAlpha*=al;c.fillStyle=mx(col);c.beginPath();for(const E of[A,B]){let on=false;const I=[];for(let i=0;i<n;i++){const d=cl(E[i][2]*lx*MI+E[i][3]*ly)*w;if(d>.05)on=true;I.push([E[i][0]-E[i][2]*d,E[i][1]-E[i][3]*d])}if(!on)continue;suite(c,E,true);suite(c,I.reverse(),false);c.closePath()}c.fill();c.restore()};
  fil(.5,-.86,(o.r==null?1.9:o.r)*.6,RIM,o.f?.4:.68);if(!o.f&&!LOIN())fil(-1,.1,1.3,WARM,.3);return[AA,BB]}
/* faisceau : plusieurs racines de même teinte, peintes ensemble (cinq remplissages en tout au lieu de cinq par racine) */
function faisceau(c,Ls,P,o){const BD=Ls.map(([L,wf])=>bords(L,wf));o=o||{};
  c.fillStyle=mx(P[2]);c.beginPath();for(const [A,B]of BD){suite(c,A,true);suite(c,B.slice().reverse(),false);c.closePath()}c.fill();
  const plan=(lx,ly,k,col)=>{c.fillStyle=col;c.beginPath();for(const [A,B]of BD)for(const [E,F]of[[A,B],[B,A]]){let on=false;const I=[];for(let i=0;i<E.length;i++){const d=cl(E[i][2]*lx*MI+E[i][3]*ly)*k;I.push([E[i][0]+(F[i][0]-E[i][0])*d,E[i][1]+(F[i][1]-E[i][1])*d]);if(d>.02)on=true}if(!on)continue;suite(c,E,true);suite(c,I.reverse(),false);c.closePath()}c.fill()};
  plan(.86,.5,.5,mx(P[1]));plan(-.94,-.34,.26,mx(P[3]));
  const ga=c.globalAlpha,fil=(lx,ly,w,col,al)=>{c.globalAlpha=ga*al;c.fillStyle=mx(col);c.beginPath();for(const BB of BD)for(const E of BB){let on=false;const I=[];for(let i=0;i<E.length;i++){const d=cl(E[i][2]*lx*MI+E[i][3]*ly)*w;if(d>.05)on=true;I.push([E[i][0]-E[i][2]*d,E[i][1]-E[i][3]*d])}if(!on)continue;suite(c,E,true);suite(c,I.reverse(),false);c.closePath()}c.fill()};
  fil(.5,-.86,o.r==null?1.9:o.r,RIM,.6);fil(-1,.1,1.3,WARM,.3);c.globalAlpha=ga}
/* articulation à deux os : coude arrondi, une seule ligne ; sens = côté du pli ; s'allonge si la cible est trop loin (le bois pousse) */
function plie(a,b,l1,l2,sens){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;const q=Math.max(1,d*1.015/(l1+l2));l1*=q;l2*=q;d=Math.max(d,Math.abs(l1-l2)+2);const ca=cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),an=Math.atan2(dy,dx)+sens*Math.acos(ca);return[a[0]+Math.cos(an)*l1,a[1]+Math.sin(an)*l1]}
function ligne(a,e,b,r){r=r||.3;const m1=[mix(e[0],a[0],r),mix(e[1],a[1],r)],m2=[mix(e[0],b[0],r),mix(e[1],b[1],r)],L=[];for(let i=0;i<5;i++)L.push([mix(a[0],m1[0],i/5),mix(a[1],m1[1],i/5)]);for(let i=0;i<=5;i++){const u=i/5,v=1-u;L.push([v*v*m1[0]+2*v*u*e[0]+u*u*m2[0],v*v*m1[1]+2*v*u*e[1]+u*u*m2[1]])}for(let i=1;i<=5;i++)L.push([mix(m2[0],b[0],i/5),mix(m2[1],b[1],i/5)]);return L}
/* main de racines : paume et cinq doigts à deux phalanges ; ouv = écartés, serre = refermés */
const DOI=[[-.6,.7,6.8],[-.24,.94,7],[.1,1,7],[.42,.86,6.4],[1.02,.56,7]];
function main(c,h,an,z,P,ouv,serre,f,ph){if(OC&&OC.length&&cacheL([h],z*1.25))return;const F=[];
  for(let i=0;i<5;i++){const D=DOI[i],sg=i===4?-1:1,a=an+D[0]*(.5+.6*ouv),l=z*D[1]*(1-.2*serre),b=a-sg*(.14+.68*serre)+.06*Math.sin(ph+i*1.3),b2=b-sg*(.2+.7*serre),
      p0=[h[0]+Math.cos(a)*z*.2,h[1]+Math.sin(a)*z*.2],p1=[p0[0]+Math.cos(a)*l*.46,p0[1]+Math.sin(a)*l*.46],p2=[p1[0]+Math.cos(b)*l*.36,p1[1]+Math.sin(b)*l*.36],p3=[p2[0]+Math.cos(b2)*l*.54,p2[1]+Math.sin(b2)*l*.54];F.push([p0,p1,p2,p3,D[2]*z/30,b2])}
  const col=mx(P[f?1:2]);c.save();c.lineCap='round';c.lineJoin='round';c.strokeStyle=col;c.fillStyle=col;const w=5.1*z/30;
  const un=LOIN();c.lineWidth=un?w*.92:w;c.beginPath();for(const q of F){c.moveTo(h[0],h[1]);c.lineTo(q[0][0],q[0][1]);c.lineTo(q[1][0],q[1][1]);if(un)c.lineTo(q[2][0],q[2][1])}c.stroke();if(!un){
  c.lineWidth=w*.8;c.beginPath();for(const q of F){c.moveTo(q[1][0],q[1][1]);c.lineTo(q[2][0],q[2][1])}c.stroke();}
  /* griffes : des pointes de racine */
  c.beginPath();for(const [,,p2,p3,,b2]of F){const nx=-Math.sin(b2)*w*.38,ny=Math.cos(b2)*w*.38;c.moveTo(p2[0]+nx,p2[1]+ny);c.lineTo(p3[0],p3[1]);c.lineTo(p2[0]-nx,p2[1]-ny);c.closePath()}c.fillStyle=mx(f?P[1]:_m(P[3],'#f2e9c8',.4));if(!f){c.fill();c.beginPath()}
  c.fillStyle=col;if(f)c.moveTo(h[0]+Math.cos(an)*z*.46,h[1]+Math.sin(an)*z*.46);c.ellipse(h[0]+Math.cos(an)*z*.1,h[1]+Math.sin(an)*z*.1,z*.36,z*.28,an,0,TA);c.fill();
  if(!f&&!LOIN()){c.strokeStyle=mx(P[1]);c.lineWidth=w*.22;c.globalAlpha*=.8;c.beginPath();for(const [p0,p1,p2]of F){c.moveTo(p0[0]+w*.3,p0[1]+w*.42);c.lineTo(p1[0]+w*.3,p1[1]+w*.42);c.lineTo(p2[0]+w*.2,p2[1]+w*.3)}c.stroke();
    c.strokeStyle=mx(P[3]);c.beginPath();for(const [p0,p1,p2]of F){c.moveTo(p0[0]-w*.16,p0[1]-w*.34);c.lineTo(p1[0]-w*.16,p1[1]-w*.34);c.lineTo(p2[0]-w*.1,p2[1]-w*.24)}c.stroke()}
  c.restore()}
/* ---- tissu qui tombe : ourlet en lambeaux, doublure, plis ; T = {A,B taille gauche et droite, y ourlet, x0,x1, n, sx balancement, P, dech} ---- */
/* plis inégaux : largeur et longueur propres à chaque pli */
const uJ=(k,i,n)=>i<=0||i>=n?cl(i/n):(i+(RN(k*13+i*5.7)-.5)*1.15)/n;
function ourlet(T,t){const n=T.n,H=[];for(let i=0;i<=n;i++){const u=uJ(T.k,i,n),z0=RN(T.k*7+i*3.1),z=z0*z0*1.5,b=i%2;H.push([mix(T.x0,T.x1,u)+T.sx*(.6+.5*Math.abs(u-.5))+Math.sin(t*1.7+i*.9+T.k)*1.3*(1+T.v),T.y+(b?T.dech*(.5+z*.9):-T.dech*.35)+Math.sin(u*Math.PI)*4+Math.sin(t*2.1-i*.8)*.9*(1+T.v)])}if(T.W)for(let i=0;i<=n;i++)H[i]=T.W(H[i][0],H[i][1]);return H}
/* T.ge : genou à terre, l'étoffe se casse sur le genou et s'étale derrière ; T.co : à plat ventre, elle retombe des hanches jusqu'au sol */
/* tissu à plis : chaque pli a sa face claire (côté lanterne) et sa face d'ombre, clair à la taille et sombre à l'ourlet, un fil de lumière sur l'arête */
const TJ=new Map();
function tonsJ(P){const id=P[2]+HZ;let q=TJ.get(id);if(!q){if(TJ.size>80)TJ.clear();TJ.set(id,q=[[_m(P[2],P[3],.3),_m(P[2],P[1],.62)],[_m(P[3],'#fff0c8',.16),_m(P[2],P[3],.12)],[P[1],_m(P[1],P[0],.6)],[_m(P[1],P[0],.5),P[0]]].map(e=>e.map(mx)));q.fil=mx(_m(P[3],'#fff0c8',.35))}return q}
function jupe(c,T,t){let H=ourlet(T,t),A=T.A,B=T.B;const n=H.length,P=T.P,g=MI,ge=T.ge||0,co=T.co||0;
  if(ge)H=H.map((h,i)=>{const u=i/(n-1);return[h[0]+ge*(-5+30*u*u),h[1]+ge*3*Math.sin(i*2.3+T.k)]});if(co)H=H.map((h,i)=>[h[0]+co*(6*Math.sin(i*1.9+T.k)+9*Math.sin(i/(n-1)*Math.PI)),h[1]]);
  const gx=-21*ge,V=tonsJ(P),mid=(a,b,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u)],wa=u=>mid(A,B,u),
    m0=wa(.5),m1=H[n>>1],GR=e=>{const q=c.createLinearGradient(m0[0],m0[1],m1[0],m1[1]);q.addColorStop(.08,e[0]);q.addColorStop(1,e[1]);return q};
  c.beginPath();c.moveTo(A[0],A[1]);c.quadraticCurveTo(A[0]-3*g+T.sx*.2+gx,mix(A[1],H[0][1],.55)-ge*5+co*4,H[0][0],H[0][1]);for(let i=1;i<n;i++){const a=H[i-1],b=H[i];c.quadraticCurveTo(mix(a[0],b[0],i%2?.7:.3),mix(a[1],b[1],i%2?.3:.7),b[0],b[1])}c.quadraticCurveTo(B[0]+4*g+T.sx*.2-ge*3,mix(B[1],H[n-1][1],.5)-co*7,B[0],B[1]);c.closePath();c.fillStyle=GR(V[0]);c.fill();
  /* une arête, de la taille (plis serrés) à l'ourlet */
  const W=[];for(let i=0;i<n;i++){const u=g>0?uJ(T.k,i,n-1):1-uJ(T.k,n-1-i,n-1),a=wa(.5+(u-.5)*.93),h=H[i],k=(u-.5)*7*g;W.push([a,[mix(a[0],h[0],.45)+k+gx*(1-u)+ge*4*Math.sin(i*2.1+T.k),mix(a[1],h[1],.5)-ge*5*(1-u)+co*3*Math.sin(i*2.1+T.k)*(1-u)],h])}
  const face=(i,j,e)=>{const p=W[i],q=W[j],z=[mix(p[0][0],q[0][0],e),mix(p[0][1],q[0][1],e)];c.moveTo(p[0][0],p[0][1]);c.quadraticCurveTo(p[1][0],p[1][1],p[2][0],p[2][1]);c.lineTo(q[2][0],q[2][1]);c.quadraticCurveTo(q[1][0],q[1][1],z[0],z[1]);c.closePath()};
  c.beginPath();for(let i=1;i<n-1;i+=2)if((g>0?i:n-1-i)/(n-1)<.6)face(i,i-g,.8);c.fillStyle=V[1][1];c.fill();
  c.beginPath();for(let i=1;i<n-1;i+=2)if((g>0?i:n-1-i)/(n-1)<.68)face(i,i+g,.85);c.fillStyle=V[2][0];c.fill();
  c.beginPath();for(let i=1;i<n-1;i+=2)if((g>0?i:n-1-i)/(n-1)>=.68)face(i,i+g,1);c.fillStyle=V[3][1];c.fill();
  c.save();const ga=c.globalAlpha;c.lineCap='round';
  if(!LOIN()){c.globalAlpha=ga*.5;c.strokeStyle=V.fil;c.lineWidth=.85;c.beginPath();for(let i=1;i<n-1;i+=2)if(i/(n-1)<.8){const p=W[i];c.moveTo(p[0][0],p[0][1]+3);c.quadraticCurveTo(p[1][0],p[1][1],p[2][0],p[2][1])}c.stroke()}
  c.globalAlpha=ga*.68*(T.hd>0?1-cl(T.hd*1.4):1);c.strokeStyle=mx(RIM);c.lineWidth=1.1;c.beginPath();c.moveTo(B[0],B[1]);c.quadraticCurveTo(B[0]+4*g+T.sx*.2-ge*3,mix(B[1],H[n-1][1],.5)-co*7,H[n-1][0],H[n-1][1]);c.stroke();
  c.globalAlpha=ga*.36;c.strokeStyle=mx(T.hd>.5?RIM:WARM);c.lineWidth=.9;c.beginPath();c.moveTo(A[0],A[1]);c.quadraticCurveTo(A[0]-3*g+T.sx*.2+gx,mix(A[1],H[0][1],.55)-ge*5+co*4,H[0][0],H[0][1]);c.stroke();c.restore();return H}
/* pan d'écharpe : il s'évase, trois effilés au bout, un pli ; il se couche au sol s'il le touche */
function pan(c,a,l,sx,t,w0,w1,ph,P,sol){const lb=Math.min(l,Math.max(8,sol-a[1])),bx=(l-lb)*.9,s=Math.sin(t*1.5+ph)*.05*l+sx+bx,e=[a[0]+s,a[1]+lb],m=[a[0]+s*.2,a[1]+lb*.55],f=(k,q)=>[e[0]+w1*k,e[1]+q*(bx>4?.2:1)];
  c.fillStyle=mx(P[2]);c.beginPath();c.moveTo(a[0]-w0/2,a[1]-3);c.quadraticCurveTo(m[0]-w1*.42,m[1],...f(-.5,0));for(const [k,q]of[[-.36,7],[-.2,1],[-.02,9],[.14,2],[.34,6],[.5,-2]])c.lineTo(...f(k,q));c.quadraticCurveTo(m[0]+w1*.42,m[1],a[0]+w0/2,a[1]-3);c.closePath();c.fill();
  c.fillStyle=mx(P[1]);c.beginPath();c.moveTo(a[0]+w0*.1,a[1]-3);c.quadraticCurveTo(m[0]+w1*.05,m[1],...f(.06,3));c.lineTo(...f(.14,2));c.lineTo(...f(.34,6));c.lineTo(...f(.5,-2));c.quadraticCurveTo(m[0]+w1*.42,m[1],a[0]+w0/2,a[1]-3);c.closePath();c.fill();
  c.lineCap='round';c.lineWidth=1;c.strokeStyle=mx(_m(P[3],'#fff0c8',.2));c.beginPath();c.moveTo(a[0]-w0*.3,a[1]);c.quadraticCurveTo(m[0]-w1*.3,m[1],...f(-.36,3));c.stroke()}
const feuil=(c,a,l,sx,t,w,ph)=>{const s=Math.sin(t*1.5+ph)*.06*l+sx,e=[a[0]+s,a[1]+l];c.moveTo(a[0],a[1]);c.quadraticCurveTo(a[0]+s*.2-w,a[1]+l*.4,e[0],e[1]);c.quadraticCurveTo(a[0]+s*.2+w,a[1]+l*.5,a[0],a[1])};
/* mèche ou pan qui pend : a, longueur, vent, largeur */
function meche(c,a,l,sx,t,w0,w1,ph,crb){c.moveTo(a[0]-w0/2,a[1]);const s=Math.sin(t*1.5+ph)*.06*l+sx,e=[a[0]+s+(crb||0),a[1]+l],m=[a[0]+s*.25-(crb||0)*.4,a[1]+l*.55];c.quadraticCurveTo(m[0]-w0*.45,m[1],e[0]-w1/2,e[1]);c.lineTo(e[0]+w1/2,e[1]+w1*.4);c.quadraticCurveTo(m[0]+w0*.5,m[1],a[0]+w0/2,a[1]);c.closePath();return e}
/* ---------- les neuf : charpente, port, tissu, racines, tête, tics. Repère du buste : bassin en 0, x vers le dos, y vers le bas ---------- */
/* racines du dos : b pied, p ligne, w [pied, pointe], br rameaux [u, côté, longueur, largeur], c coupe franche */
const N9=[
 /* 0 le bûcheron : le plus massif, tête rentrée, joug de deux troncs */
 {nom:'bucheron',drap:'brun',peau:0,hip:-82,lean:0.27,sway:1.4,f:.62,rsp:1.25,w:1.30,bosse:13,ventre:4,cou:-4,tete:1.1,hr:-.02,hN:[-64,-14],hF:[-44,-26],bras:1.14,main:33,taille:-8,our:-34,dech:17,larg:1.12,pas:-22,pasF:24,coif:'capuche',plaque:'manteau',
  rac:[{b:[36,-84],p:[[0,0],[30,-34],[54,-86],[44,-150]],w:[34,3],br:[[.42,1,50,11],[.66,-1,44,8],[.82,1,26,5]]},{b:[2,-104],p:[[0,0],[10,-36],[-6,-86],[-40,-120]],w:[25,2.5],br:[[.5,1,42,8],[.74,-1,26,5]]},{b:[24,-100],p:[[0,0],[10,-34],[18,-60]],w:[22,15],coupe:1}]},
 /* 1 la voilée : haute, longue robe, cheveux de radicelles, éventail de racines fines */
 {nom:'voilee',drap:'prune',peau:1,hip:-92,lean:0.20,sway:3.4,f:.8,rsp:1.5,w:0.91,bosse:2,ventre:-2,cou:8,tete:1,hr:.06,hN:[-52,-6],hF:[-40,-18],bras:1.08,main:31,taille:-14,our:-21,dech:11,larg:1.34,pas:-13,pasF:15,coif:'voile',plaque:'fine',
  rac:[{b:[20,-86],p:[[0,0],[34,-28],[74,-44],[112,-36]],w:[15,2],br:[[.6,1,30,5]]},{b:[20,-92],p:[[0,0],[28,-44],[62,-82],[98,-104]],w:[16,2],br:[[.55,1,34,5],[.75,-1,22,4]]},{b:[17,-98],p:[[0,0],[16,-54],[36,-106],[56,-152]],w:[17,2],br:[[.5,1,32,6],[.72,-1,26,4]]},{b:[12,-102],p:[[0,0],[0,-54],[4,-112],[2,-166]],w:[17,2],br:[[.46,-1,30,6],[.7,1,28,4]]},{b:[6,-102],p:[[0,0],[-12,-44],[-28,-86],[-52,-118]],w:[14,2],br:[[.6,-1,26,4]]}]},
 /* 2 le ventru : large, ceinture basse, capuche pointue, souche courte à champignons */
 {nom:'ventru',drap:'canard',peau:2,hip:-72,lean:0.23,sway:1.8,f:.7,rsp:1.7,w:1.40,bosse:7,ventre:20,cou:-2,tete:1.06,hr:-.04,hN:[-66,-20],hF:[-46,-34],bras:.98,main:31,taille:0,our:-30,dech:13,larg:1.3,pas:-24,pasF:24,coif:'pointue',plaque:'champis',
  rac:[{b:[38,-78],p:[[0,0],[26,-22],[44,-58],[40,-98]],w:[30,3],br:[[.5,1,38,10],[.78,-1,24,6]]},{b:[18,-98],p:[[0,0],[12,-30],[16,-58]],w:[32,21],coupe:1},{b:[-2,-104],p:[[0,0],[-4,-28],[-22,-62],[-18,-92]],w:[20,2.5],br:[[.55,1,34,7]]}]},
 /* 3 le meneur : le plus proche de l'ancien dessin, crête de bois, écharpe */
 {nom:'meneur',drap:'rouille',peau:0,hip:-86,lean:0.29,sway:2.2,f:1.1,rsp:1.6,w:1.08,bosse:7,ventre:-3,cou:3,tete:1.1,hr:0,hN:[-68,-26],hF:[-54,-58],bras:1.06,main:33,taille:-8,our:-30,dech:18,larg:1.05,pas:-18,pasF:21,coif:'crete',plaque:'ecorce',echarpe:1,
  rac:[{b:[30,-80],p:[[0,0],[34,-34],[58,-82],[92,-140]],w:[24,2],br:[[.45,1,46,9],[.7,-1,36,6]]},{b:[22,-94],p:[[0,0],[16,-52],[34,-112],[48,-176]],w:[25,2],br:[[.4,-1,44,9],[.62,1,42,7],[.82,-1,22,4]]},{b:[6,-102],p:[[0,0],[-2,-44],[8,-92],[-8,-136]],w:[19,2],br:[[.55,-1,34,6],[.76,1,24,4]]}]},
 /* 4 le tordu : cou long, épaule basse, bras arrière devenu massue de racines, racines couchées par le vent */
 {nom:'tordu',drap:'olive',peau:1,hip:-80,lean:0.41,sway:2.6,f:.55,rsp:1.15,w:1.03,bosse:16,ventre:-6,cou:17,tete:1.02,hr:-.2,hN:[-58,10],hF:[-58,20],bras:1.22,main:32,massue:1,taille:-6,our:-38,dech:15,larg:1,pas:-24,pasF:20,coif:'chauve',plaque:'ecorce',
  rac:[{b:[40,-70],p:[[0,0],[42,-10],[84,-34],[128,-30]],w:[22,2],br:[[.5,1,36,7],[.74,-1,24,4]]},{b:[34,-90],p:[[0,0],[38,-28],[80,-66],[134,-82]],w:[25,2],br:[[.42,1,48,9],[.66,1,34,6],[.82,-1,20,4]]},{b:[18,-104],p:[[0,0],[22,-36],[58,-72],[96,-122]],w:[20,2],br:[[.55,-1,38,6]]}]},
 /* 5 la vieille au châle : petite, courbée, fichu noué, une seule crosse de racine enroulée */
 {nom:'chale',drap:'ardoise',peau:2,hip:-72,lean:0.39,sway:1.6,f:.9,rsp:1.9,w:1.06,bosse:15,ventre:3,cou:4,tete:1.1,hr:.02,hN:[-60,-42],hF:[-56,-50],bras:.94,main:29,taille:-10,our:-10,dech:8,larg:1.26,pas:-14,pasF:15,coif:'fichu',plaque:'chale',
  rac:[{b:[34,-88],p:[[0,0],[30,-40],[40,-96],[8,-138],[-36,-122],[-34,-86],[-8,-88]],w:[28,4],br:[[.28,1,40,8],[.44,1,30,6],[.56,1,20,5]]},{b:[42,-66],p:[[0,0],[26,-16],[48,-46]],w:[18,2],br:[]}]},
 /* 6 le porteur de lyre : grand, manteau ouvert, deux cornes symétriques et mousse pendue */
 {nom:'lyre',drap:'lin',peau:1,hip:-92,lean:0.22,sway:2,f:.66,rsp:1.35,w:1.10,bosse:5,ventre:-2,cou:6,tete:1,hr:.02,hN:[-50,-4],hF:[-38,-14],bras:1.12,main:32,taille:-10,our:-14,dech:14,larg:1.16,pas:-17,pasF:19,coif:'nue',plaque:'ecorce',mousse:1,
  rac:[{b:[28,-90],p:[[0,0],[46,-22],[72,-74],[56,-128],[74,-166]],w:[25,2],br:[[.5,-1,30,7],[.72,1,30,5]]},{b:[8,-102],p:[[0,0],[-26,-30],[-44,-78],[-22,-126],[-36,-164]],w:[22,2],br:[[.5,1,30,6],[.74,-1,26,4]]}]},
 /* 7 le creux : poitrine ouverte, tronc brisé dans le dos */
 {nom:'creux',drap:'brun',peau:2,hip:-84,lean:0.27,sway:1.8,f:1.3,rsp:2.1,w:1.14,bosse:9,ventre:-4,cou:2,tete:1.04,hr:-.08,hN:[-66,-34],hF:[-50,-70],bras:1,main:32,taille:-6,our:-40,dech:19,larg:1,pas:-20,pasF:22,coif:'nid',plaque:'ecorce',creux:1,
  rac:[{b:[26,-90],p:[[0,0],[12,-44],[22,-104]],w:[42,31],coupe:2,trou:1},{b:[42,-74],p:[[0,0],[28,-18],[54,-54],[84,-66]],w:[18,2],br:[[.6,-1,26,5]]},{b:[0,-104],p:[[0,0],[-16,-28],[-18,-66]],w:[14,2],br:[]}]},
 /* 8 le chapeau : maigre, large chapeau de paille crevé, fagot dans le dos */
 {nom:'chapeau',drap:'paille',peau:0,hip:-90,lean:0.24,sway:2.6,f:.95,rsp:1.7,w:0.93,bosse:5,ventre:-4,cou:5,tete:1,hr:0,hN:[-56,-18],hF:[-44,-40],bras:1.1,main:32,taille:-10,our:-26,dech:12,larg:1.1,pas:-15,pasF:18,coif:'chapeau',plaque:'poncho',fagot:1,
  rac:[{b:[34,-62],p:[[0,0],[34,-62],[62,-140]],w:[13,3],br:[[.6,1,24,4]]},{b:[30,-66],p:[[0,0],[22,-66],[38,-160]],w:[14,3],br:[[.7,-1,24,4]]},{b:[24,-68],p:[[0,0],[12,-70],[12,-168]],w:[14,3],br:[[.66,1,26,4]]},{b:[18,-70],p:[[0,0],[0,-60],[-14,-138]],w:[12,3],br:[[.62,-1,22,4]]}]}];
/* ---- pièces cuites ---- */
function racP(R){const p=new Path2D(),L=cr(R.p,9),br=[];
  if(R.coupe){const cp=R.frais?0:R.coupe,[A,B]=bords(L,u=>{const w=mix(R.w[0],R.w[1],u)/2*(1+.05*Math.sin(u*9));return[w,w]});suite(p,A,true);const a=A[A.length-1],b=B[B.length-1];if(cp===2){p.lineTo(mix(a[0],b[0],.1),a[1]-26);p.lineTo(mix(a[0],b[0],.3),a[1]-9);p.lineTo(mix(a[0],b[0],.46),a[1]-38);p.lineTo(mix(a[0],b[0],.62),b[1]-12);p.lineTo(mix(a[0],b[0],.84),b[1]-24)}suite(p,B.reverse(),false);p.closePath()}
  else rubanP(p,L,R.w[0],R.w[1],.07);
  for(const [u,cô,l,w]of R.br||[]){const i=Math.round(u*(L.length-1)),a=L[i],b=L[Math.min(L.length-1,i+1)],an=Math.atan2(b[1]-a[1],b[0]-a[0]),q=an+cô*.75,q2=an+cô*.28,s=[a[0]-Math.cos(an)*w*.5,a[1]-Math.sin(an)*w*.5],B=cr([s,[a[0]+Math.cos(q)*l*.42,a[1]+Math.sin(q)*l*.42],[a[0]+Math.cos(q)*l*.62+Math.cos(q2)*l*.42,a[1]+Math.sin(q)*l*.62+Math.sin(q2)*l*.42]],5);rubanP(p,B,w*1.25,1.2,.05);br.push(B)}
  return{p,L,br}}
/* bois frais au bout d'une racine cassée : e = le bout, q = un point juste avant, w = demi-largeur */
function fraisE(c,e,q,w){const an=Math.atan2(e[1]-q[1],e[0]-q[0])+Math.PI/2;c.save();c.translate(e[0],e[1]);c.rotate(an);
      const D=[[-w,5],[-w*.86,-5],[-w*.5,2],[-w*.2,-22],[w*.1,-3],[w*.36,-13],[w*.6,1],[w*.9,-8],[w,5]],f=(L,col)=>{c.fillStyle=col;c.beginPath();L.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};
      f(D,'#c0a266');f(D.map(([x,y])=>[x*.8+w*.18,y*.8+2]),'#8a6b3c');c.lineCap='round';for(let i=0;i<5;i++){const x=-w*.7+i*w*.35;c.strokeStyle=i%2?'#54391c':'#ecd9a4';c.lineWidth=1.3;c.beginPath();c.moveTo(x,6);c.lineTo(x+.4,[-1,-15,0,-7,-1][i]);c.stroke()}
      c.strokeStyle='#f7eabf';c.lineWidth=1.2;c.beginPath();D.slice(0,5).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.restore()}
/* la sève de la rage : elle sourd de vraies fentes de l'écorce (la fente commune), un creux sombre, sa lèvre de bois, la sève au fond, une goutte au bas. I : [début, fin, écart au milieu] en parts de la ligne L ; w(u) : largeur du bois ; f : teinte de brume */
function seve(c,L,w,I,sd,pal,f){const n=L.length-1,F=LB.fx,m=f||(x=>x);I.forEach(([a,b,o],q)=>{const P=[];for(let j=0;j<=5;j++){const z=(a+(b-a)*j/5)*n,i=Math.min(n-1,Math.floor(z)),v=z-i,A=L[i],B=L[i+1],l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,h=w(z/n)*o;P.push([mix(A[0],B[0],v)-(B[1]-A[1])/l*h,mix(A[1],B[1],v)+(B[0]-A[0])/l*h])}
    const W0=w((a+b)/2),W=W0>30?30+(W0-30)*.35:W0,Q=F.casse(P,Math.max(4.5,W*.15),W*.075,sd+q),g=z=>(i,u)=>W*z*Math.pow(Math.sin(Math.PI*Math.min(1,u*.96+.02)),.75);F.fente(c,Q,g(.165),['#050602',pal[1],pal[3]].map(m),sd+q,1);F.fente(c,Q,g(.075),[SEVE,'#3c5a18','#e6f8a0'].map(m),sd+q,1);
    const e=P[0][1]>P[5][1]?P[1]:P[4],r=Math.max(1,W*.05),y=e[1]-r;for(const [z,l,col]of[[1,7,'#54761f'],[.42,5.2,SEVE]]){c.fillStyle=m(col);c.beginPath();c.moveTo(e[0]-r*z*1.3,y);c.quadraticCurveTo(e[0]-r*z*.7,y+r*l*.5,e[0]-r*z*.6,y+r*l*.8);c.quadraticCurveTo(e[0]-r*z*.2,y+r*l*1.04,e[0]+r*z*.45,y+r*l*.82);c.quadraticCurveTo(e[0]+r*z*.3,y+r*l*.4,e[0]+r*z*1.3,y);c.fill()}})}
const boxR={};
function racine(k,i,x){const R=x?EB.rR(k,i,x):N9[k].rac[i],b=boxR[k+'.'+i+(x||'')]||(boxR[k+'.'+i+(x||'')]=(()=>{let a=0,b=0,c=0,d=0;for(const q of R.p){a=Math.min(a,q[0]);b=Math.min(b,q[1]);c=Math.max(c,q[0]);d=Math.max(d,q[1])}return[a-62,b-62,c-a+124,d-b+100]})());
  return[b,c=>{const Q=racP(R),pal=i%2?BOISL:BOIS;
    vol(c,Q.p,pal,{bx:R.bb||(R.bb=(()=>{return'M'+R.p.map(q=>(q[0]-R.w[0]*.6)+' '+(q[1]-4)+' L'+(q[0]+R.w[0]*.6)+' '+(q[1]+4)).join(' L')})()),s:R.w[0]*.3,l:R.w[0]*.1,r:1.8,ra:.56,wa:.12,det:(c,p)=>{
      /* fil du bois : deux sillons qui suivent la racine, un nœud */
      const n=Q.L.length;for(const [o,w,a]of[[-.18,1.5,.7],[.2,1.2,.55]]){c.strokeStyle=pal[0];c.lineWidth=w;c.globalAlpha=a;c.lineCap='round';c.beginPath();for(let j=1;j<n*.78;j++){const u=j/(n-1),h=mix(R.w[0],R.w[1],u)*o,a=Q.L[j-1],b=Q.L[j],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=b[0]-(b[1]-a[1])/l*h+Math.sin(j*1.7)*.8,y=b[1]+(b[0]-a[0])/l*h;j===1?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()}c.globalAlpha=1;
      if(R.trou){c.fillStyle='#070503';c.beginPath();c.ellipse(9,-56,9,15,.12,0,TA);c.fill();c.strokeStyle=pal[3];c.lineWidth=2;c.beginPath();c.ellipse(9,-56,10,16,.12,1.7,4.4);c.stroke()}
      if(R.coupe===1){const e=Q.L[n-1];c.save();c.translate(e[0],e[1]);c.fillStyle='#8d7549';c.beginPath();c.ellipse(-1,1,R.w[1]*.5,5,.25,0,TA);c.fill();c.strokeStyle='#4a381f';c.lineWidth=1.1;for(const r of[.62,.3]){c.beginPath();c.ellipse(-1,1,R.w[1]*.5*r,5*r,.25,0,TA);c.stroke()}c.restore()}}});
    if(R.v2)EB.bout(c,Q.L[Q.L.length-1],Q.L[Q.L.length-3],R.w[1]/2);
    if(R.coupe===1){const e=Q.L[Q.L.length-1];c.save();c.translate(e[0],e[1]);c.fillStyle='#8d7549';c.beginPath();c.ellipse(0,0,R.w[1]*.5,5.5,.2,0,TA);c.fill();c.strokeStyle='#4a381f';c.lineWidth=1.2;for(const r of[.66,.34]){c.beginPath();c.ellipse(0,0,R.w[1]*.5*r,5.5*r,.2,0,TA);c.stroke()}c.strokeStyle=RIM;c.globalAlpha=.6;c.beginPath();c.ellipse(0,0,R.w[1]*.5,5.5,.2,3.6,6.1);c.stroke();c.restore()}
  },c=>{const Q=racP(R),pal=i%2?BOISL:BOIS,w=u=>mix(R.w[0],R.w[1],u);seve(c,Q.L,w,[[.1,.27,-.14],[.33,.47,.13],[.53,.66,-.08],[.72,.82,.06]],k*9+i,pal);Q.br.forEach((B,j)=>seve(c,B,u=>mix((R.br[j][3]||8)*1.25,3,u),[[.28,.62,0]],k*9+i+j+4,pal))}]}
/* tronc : le tissu du buste, une seule masse ; la taille passe sous la ceinture */
function tronc(D){const w=D.w,h=D.bosse,v=D.ventre;return 'M'+(-15*w)+' -106 C'+(-29*w)+' -101 '+(-36*w)+' -88 '+(-35*w)+' -74 C'+(-34*w)+' -58 '+(-27*w-v*.7)+' -48 '+(-26*w-v)+' -32 C'+(-26*w-v)+' -18 '+(-27*w-v*.6)+' -8 '+(-29*w)+' 3 C'+(-10*w)+' 9 '+(14*w)+' 9 '+(33*w)+' 1 C'+(33*w)+' -14 '+(31*w)+' -28 '+(34*w+h*.3)+' -42 C'+(38*w+h)+' -60 '+(39*w+h)+' -82 '+(31*w+h*.8)+' -97 C'+(23*w+h*.4)+' -110 '+(4*w)+' -114 '+(-15*w)+' -106Z'}
function dTronc(k){const D=N9[k],P=DRAP[D.drap],w=D.w,v=D.ventre;return c=>{const zt=D.taille;c.beginPath();c.moveTo(-100,-170);c.lineTo(120,-170);c.lineTo(120,zt-3);c.quadraticCurveTo(3,zt+15,-100,zt+1);c.closePath();c.save();c.clip();vol(c,tronc(D),P,{s:20*w,l:7,r:2.1,ra:.7,det:(c)=>{
    /* plis du buste : tirés de l'épaule vers la ceinture */
    c.lineCap='round';for(const [d,a,lw]of[['M'+(-22*w)+' -92 C'+(-10*w)+' -72 '+(-6*w)+' -40 '+(-12*w)+' -4',.8,4],['M'+(6*w)+' -96 C'+(12*w)+' -66 '+(6*w)+' -34 '+(8*w)+' 2',.9,5],['M'+(20*w)+' -80 C'+(22*w)+' -56 '+(18*w)+' -30 '+(21*w)+' 0',.7,4]]){trait(c,d,P[1],lw,a);trait(c,d,P[0],lw*.35,a*.7)}
    for(let i=0;i<9;i++){const u=i/8,x=mix(-25,27,u)*w-(u<.5?v*.35*(1-u*2):0),x0=mix(-15,26,u)*w,y0=-98+18*Math.abs(u-.4),y1=-2-26*RN(k*9+i),q=mix(x0,x,.6)+(RN(k+i*3)-.5)*7;trait(c,'M'+x0+' '+y0+' C'+q+' '+mix(y0,y1,.35)+' '+q+' '+mix(y0,y1,.7)+' '+x+' '+y1,P[0],1.3,.5);if(u<.72)trait(c,'M'+(x0-1.6)+' '+y0+' C'+(q-1.6)+' '+mix(y0,y1,.35)+' '+(q-1.6)+' '+mix(y0,y1,.7)+' '+(x-1.6)+' '+y1,_m(P[3],'#fff0c8',.2),.8,.6)}
    trait(c,'M'+(-29*w-v*.4)+' -60 C'+(-22*w-v*.3)+' -48 '+(-19*w-v*.6)+' -30 '+(-21*w-v*.4)+' -6',P[3],2.2,.55);
    if(v>8){trait(c,'M'+(-25*w-v)+' -20 C'+(-10*w)+' -6 '+(12*w)+' -8 '+(26*w)+' -20',P[0],3,.55)}
    /* ombre de la tête et du bras sur la poitrine */
    plein(c,'M'+(-30*w)+' -108 C'+(-30*w)+' -88 '+(4*w)+' -84 '+(18*w)+' -104Z','#050402',.42)}});c.restore();
  }}
/* la déchirure : cage d'écorce, sève au fond */
/* chacun la sienne : [tour, largeur, hauteur, forme, nombre de côtes, pente des côtes, côte cassée] */
const TROU=['M-12 -21 C-6 -26 6 -22 9 -13 C12 -3 8 10 0 20 C-4 24 -8 17 -11 10 C-16 -1 -16 -14 -12 -21Z','M-13 -12 L-6 -22 L-1 -16 L7 -23 C13 -12 11 0 13 9 L5 12 L2 21 L-6 13 L-12 15 C-17 6 -11 -3 -13 -12Z','M-4 -25 C2 -20 5 -12 4 -3 L9 5 C8 15 3 20 -2 25 C-4 16 -9 12 -9 3 L-13 -5 C-12 -14 -9 -20 -4 -25Z'],
  PL=[[.1,1.15,.86,1,3,0,1],[-.12,.8,1.12,2,4,2,-1],[-.05,1.3,.8,0,3,-2,0],[0,1,1,0,4,0,-1],[.32,.86,1.1,2,4,3,2],[-.2,.9,.8,1,3,1,-1],[.18,1,.95,0,4,-3,1],[0,1,1,1,5,0,2],[-.28,.95,.9,2,3,2,0]],
  surPlaie=(c,k)=>{const Q=PL[k];c.rotate(Q[0]);c.scale(Q[1],Q[2])};
function dPlaie(k){const D=N9[k],g=D.creux?1.45:1,Q=PL[k],n=Q[4],pas=36/n;return c=>{c.save();c.scale(g,g);surPlaie(c,k);const d=TROU[Q[3]];c.save();c.translate(-1.4,.6);trait(c,d,DRAP[D.drap][3],3.4,.8);c.restore();plein(c,d,'#080503');c.save();c.clip(PH(d));plein(c,'M-20 -30 H14 V-14 C4 -18 -8 -18 -20 -12Z','#000',.5);
    for(let i=0;i<n;i++){const y=-14+i*pas,p=Q[5],x=i===Q[6]?-5:11-i*1.5;trait(c,'M-17 '+(y+3-p)+' C-10 '+(y-3-p*.5)+' '+Math.min(0,x-5)+' '+(y-2)+' '+x+' '+(y+5+p),'#3a2f1c',pas*.5);trait(c,'M-17 '+(y+2-p)+' C-10 '+(y-4-p*.5)+' '+Math.min(0,x-5)+' '+(y-3)+' '+(x-1)+' '+(y+4+p),i<n/2?'#a99d70':'#857a54',pas*.21)}c.restore();trait(c,d,'#000',1.4,.6);c.restore()}}
/* ceinture : corde ou cuir, nouée, sur le devant */
function dCeinture(k){const D=N9[k],w=D.w,v=D.ventre;return c=>{const a=-31*w-v*.55,b=35*w,d='M'+a+' -5 C'+(a*.4)+' 4 '+(b*.4)+' 4 '+b+' -7 L'+(b+.5)+' 1 C'+(b*.4)+' 12 '+(a*.4)+' 12 '+(a+.6)+' 4Z';
  vol(c,d,['#0d0805','#22160c','#3c2917','#6a4c2c'],{s:18,l:9,r:1.4,det:c=>{for(let i=0;i<12;i++){const x=mix(a,b,i/11);trait(c,'M'+x+' -8 L'+(x+4)+' 14','#160d06',1.3,.6)}}});
  if(k===2){vol(c,'M-46 -4 L-28 -1 L-28 14 L-45 11Z',['#4a3412','#7a5a22','#b08a3a','#e0bc66'],{s:5,l:2,r:1.2});plein(c,'M-41 0 L-33 2 L-33 9 L-41 7Z','#1a1006')}
  else{vol(c,'M'+(-19*w)+' -1 C'+(-13*w)+' -5 '+(-8*w)+' -1 '+(-9*w)+' 5 C'+(-12*w)+' 11 '+(-20*w)+' 9 '+(-19*w)+' -1Z',['#160d06','#2d1e10','#553c22','#8a6a40'],{s:3,l:2,r:1.2});vol(c,'M'+(-16*w)+' 7 C'+(-18*w)+' 16 '+(-15*w)+' 24 '+(-18*w)+' 32 L'+(-13*w)+' 30 C'+(-11*w)+' 20 '+(-13*w)+' 14 '+(-12*w)+' 7Z',['#160d06','#2d1e10','#4b351d','#7a5c36'],{s:2,l:1.6,r:1})}}}
/* épaulière et manteau : ce qui couvre la racine du bras de devant et la bosse */
function dPlaque(k,x){const D=N9[k],h=D.bosse,t=x?'rompue':D.plaque;return c=>{
  /* écorce arrachée : il n'en reste que le bord, l'étoffe reparaît */
  if(t==='rompue'){const P=DRAP[D.drap];
    vol(c,'M6 -109 C22 -114 42 -100 '+(45+h)+' -80 C'+(46+h)+' -66 '+(38+h)+' -56 30 -54 C18 -60 8 -72 4 -84 C2 -96 2 -104 6 -109Z',P,{s:12,l:5,r:1.6,ra:.7,det:c=>{for(const d of['M12 -106 C16 -92 20 -76 28 -60','M26 -106 C32 -92 36 -78 38 -62']){trait(c,d,P[1],4,.85);trait(c,d,P[0],1.4,.7)}}});
    vol(c,'M10 -111 C24 -114 38 -106 44 -94 L36 -97 L33 -88 L26 -98 L20 -90 L16 -101 L8 -97Z',BOIS,{s:6,l:3,r:2,ra:.8});trait(c,'M44 -94 L36 -97 L33 -88 L26 -98 L20 -90 L16 -101 L8 -97','#c9ab6c',1.5,.95);
    return}
  if(t==='ecorce'||t==='champis'||t==='manteau'){
    if(t==='manteau'){const P=['#120d09','#231910','#3a2a1b','#5e472e'];vol(c,'M-26 -112 C-10 -124 26 -124 '+(44+h)+' -104 C'+(58+h)+' -90 '+(58+h)+' -66 '+(50+h)+' -46 L'+(42+h)+' -56 L'+(38+h)+' -38 L'+(28+h)+' -54 L22 -40 L14 -60 L2 -52 L-4 -72 L-18 -70 L-20 -84 L-33 -86 C-36 -98 -33 -106 -26 -112Z',P,{s:20,l:6,r:2.3,ra:.75,det:c=>{for(let i=0;i<15;i++){const x=-28+i*6.2,y=-104+Math.abs(i-6)*1.6+(i%3)*9;trait(c,'M'+x+' '+y+' q3 9 0 17',i%2?P[0]:P[3],1.7,.55)}}})}
    const x=t==='manteau'?6:0;
    vol(c,'M'+(12+x)+' -110 C'+(30+x)+' -110 '+(42+h+x)+' -98 '+(47+h+x)+' -78 C'+(48+h+x)+' -66 '+(42+h+x)+' -56 '+(34+h+x)+' -52 C'+(29+x)+' -64 '+(20+x)+' -70 '+(8+x)+' -72 C'+(3+x)+' -84 '+(4+x)+' -100 '+(12+x)+' -110Z',BOIS,{s:13,l:6,r:2.4,ra:.8,det:c=>{for(const [d,a]of[['M'+(16+x)+' -108 C'+(14+x)+' -96 '+(18+x)+' -84 '+(22+x)+' -70',.8],['M'+(28+x)+' -106 C'+(27+x)+' -92 '+(32+x)+' -78 '+(36+x)+' -58',.8],['M'+(39+x)+' -98 C'+(39+x)+' -86 '+(43+x)+' -76 '+(45+x)+' -66',.6]])trait(c,d,BOIS[0],2.2,a);trait(c,'M'+(10+x)+' -103 C'+(8+x)+' -94 '+(10+x)+' -84 '+(14+x)+' -76',BOIS[3],1.6,.7)}});
    if(t==='champis')for(const [x,y,s]of[[34,-92,1.25],[46,-76,1],[22,-104,.85]]){c.save();c.translate(x,y);c.scale(s,s);vol(c,'M-13 1 C-13 -9 11 -11 15 0 C10 5 -8 6 -13 1Z',['#3b2c1a','#6a5231','#a5875a','#dcc394'],{s:7,l:3,r:1.5,ra:.9});trait(c,'M-10 3 C-4 6 6 6 12 2','#3a2a18',1.6,.8);c.restore()}}
  else if(t==='fine'){vol(c,'M2 -109 C16 -112 30 -104 34 -88 C28 -84 20 -86 12 -80 C6 -88 0 -98 2 -109Z',BOIS,{s:8,l:4,r:2,ra:.8});vol(c,'M14 -90 C26 -92 36 -84 37 -70 C32 -68 24 -70 19 -64 C14 -72 12 -82 14 -90Z',BOIS,{s:7,l:3,r:2,ra:.8})}
  else if(t==='chale'){const P=DRAP.rouille;vol(c,'M-28 -108 C-6 -122 34 -120 '+(48+h)+' -92 C'+(54+h)+' -70 44 -44 24 -34 C8 -38 -12 -50 -24 -66 C-34 -80 -36 -98 -28 -108Z',P,{s:20,l:7,r:2.2,ra:.75,det:c=>{for(const d of['M-20 -108 C-2 -88 14 -62 22 -38','M4 -116 C16 -94 28 -70 32 -46','M26 -112 C38 -94 46 -76 46 -60']){trait(c,d,P[1],5,.85);trait(c,d,P[0],1.6,.7)}trait(c,'M-31 -92 C-22 -72 -2 -52 22 -42',P[3],2,.7);trait(c,'M-31 -84 C-22 -64 -2 -45 21 -36','#b98a5a',1.2,.5)}});
    for(let i=0;i<9;i++){const u=i/8,x=mix(-24,30,u),y=-66+Math.sin(u*1.9)*36;trait(c,'M'+x+' '+y+' l-1 9',i%2?P[2]:P[3],2)}}
  else if(t==='poncho'){const P=DRAP.lin;vol(c,'M-24 -110 C-4 -122 24 -118 '+(38+h)+' -98 C'+(48+h)+' -78 '+(48+h)+' -52 '+(40+h)+' -34 L33 -46 L27 -28 L18 -44 L9 -26 L1 -44 L-9 -30 L-15 -48 L-27 -42 C-36 -62 -36 -96 -24 -110Z',P,{s:20,l:7,r:2.2,ra:.7,det:c=>{for(const d of['M-14 -110 C-16 -88 -14 -66 -12 -44','M4 -114 C4 -90 4 -66 6 -40','M20 -110 C24 -88 24 -66 24 -40'])trait(c,d,P[1],4,.8);trait(c,'M-34 -66 C-14 -56 14 -56 46 -64',DRAP.rouille[2],5,.9);trait(c,'M-34 -58 C-14 -48 14 -48 46 -56',DRAP.rouille[1],2,.9)}})}
  }}
/* pied de racines : trois orteils longs qui mordent le sol, un talon */
function dPied(f){const P=f?BOISL:BOIS;return c=>{const p=new Path2D();for(const L of[[[4,-9],[-9,-7],[-22,-2],[-37,1.5]],[[3,-6],[-8,-3],[-18,2],[-29,5]],[[5,-7],[0,0],[-6,4],[-14,7]],[[0,-8],[9,-3],[17,1.5]]])rubanP(p,cr(L,6),13,1.6,.06);rubanP(p,[[1,-20],[2,-12],[1,-4]],15,17);vol(c,p,P,{s:7,l:3,r:f?1.2:1.9,ra:f?.35:.7,wa:f?.1:.34,det:c=>{trait(c,'M0 -14 C-8 -8 -18 -3 -28 0',P[0],1.4,.8);trait(c,'M3 -10 C-4 -3 -12 1 -20 3',P[0],1.2,.7)}})}}
/* ---- têtes : crâne de bois en trois quarts, orbites creuses, pommette, dents ; mâchoire à part ---- */
const TETE='M8 3 C16 -3 19 -15 17 -28 C14 -43 0 -51 -13 -47 C-23 -44 -28 -37 -28 -30 C-31 -27 -31 -24 -28 -21 C-28 -17 -34 -13 -33 -10 C-32 -8 -30 -8 -29 -7 L-28 -1 C-21 1 -13 0 -6 -2 C-3 0 3 5 8 3Z',
  MACH='M4 -10 C8 -3 6 5 -2 9 C-9 13 -18 14 -24 10 C-28 7 -28 3 -27 0 C-21 4 -13 3 -8 -1 C-5 -4 -2 -9 4 -10Z';
function dCrane(k){const D=N9[k],P=PEAU[D.peau];return c=>{
  vol(c,TETE,P,{s:14,l:5,r:1.9,ra:.55,wa:.55,det:c=>{
    /* tempe creusée, joue rentrée sous la pommette */
    plein(c,'M2 -30 C9 -28 12 -18 9 -8 C4 -12 0 -20 2 -30Z',P[0],.55);plein(c,'M-13 -12 C-5 -15 3 -11 6 -2 C-1 -1 -9 -2 -15 -3 C-16 -7 -15 -10 -13 -12Z',P[0],.8);trait(c,'M-21 -14 C-15 -17 -7 -17 1 -12',P[3],2.4,.85);
    /* fissures de bois sur le front */
    trait(c,'M-4 -46 C-7 -41 -5 -38 -8 -33',P[1],1.6,.9);trait(c,'M6 -44 C4 -38 7 -34 5 -29',P[1],1.4,.8);trait(c,'M-17 -45 C-19 -41 -17 -39 -19 -36',P[1],1.2,.7)}});
  /* orbites */
  plein(c,'M-21 -29 C-14 -31 -5 -30 -3 -24 C-2 -18 -8 -14 -14 -15 C-19 -16 -23 -21 -21 -29Z','#070402');plein(c,'M-29 -28 C-26 -29 -25 -26 -25 -23 C-25 -20 -27 -18 -29 -19 C-30 -22 -30 -26 -29 -28Z','#070402');
  /* arcade : une seule lame d'écorce qui écrase le regard */
  vol(c,'M-33 -28 C-27 -36 -12 -37 3 -31 C8 -29 11 -26 12 -22 C5 -25 -2 -24 -7 -26 C-15 -29 -24 -28 -32 -23Z',BOIS,{s:7,l:4,r:1.3,ra:.6,wa:.5});
  /* nez creux, gencive et dents du haut */
  plein(c,'M-32 -13 C-29 -16 -27 -13 -27 -9 C-29 -9 -31 -10 -32 -13Z','#0a0603',.9);
  for(let i=0;i<6;i++){const x=-27.4+i*4,y=-1.4+Math.sin(i*.55)*1.5,l=[5.4,4.2,5.8,3.4,4.6,3][i];plein(c,'M'+x+' '+(y-1)+' L'+(x+3)+' '+(y-.8)+' L'+(x+1.5)+' '+(y+l)+'Z',i%2?'#a59f77':'#c7c199')}}}
function dMach(k){const P=PEAU[N9[k].peau];return c=>{for(let i=0;i<5;i++){const x=-25+i*3.9,y=4+Math.sin(i*.7+.4)*-1.2;plein(c,'M'+x+' '+(y+1.6)+' L'+(x+2.8)+' '+(y+1.4)+' L'+(x+1.3)+' '+(y-4+(i%2))+'Z','#8f895f')}
  vol(c,MACH,P,{s:10,l:3,r:1.4,ra:.35,wa:.5,det:c=>{trait(c,'M-20 12 C-19 9 -20 7 -21 5',P[0],1.2,.7);trait(c,'M-10 11 C-9 8 -8 6 -7 2',P[0],1.2,.7)}})}}
/* coiffes : derrière (0) et devant (1) la tête */
const COIF={
 capuche:[c=>vol(c,'M20 16 C32 4 34 -20 26 -38 C16 -58 -10 -62 -24 -48 C-14 -44 -4 -30 -2 -8 C0 6 10 18 20 16Z',DRAP.brun,{s:12,l:0,r:2.2}),
   c=>vol(c,'M-26 -45 C-20 -60 4 -66 20 -50 C32 -36 33 -8 24 14 C18 22 6 20 0 12 C8 6 12 -6 11 -18 C10 -32 0 -42 -14 -42 C-19 -42 -23 -40 -26 -45Z',['#1a130d','#2f2318','#4a3825','#6d5437'],{s:9,l:5,r:2.3,ra:.75,wa:.4,det:c=>{trait(c,'M-16 -52 C4 -54 18 -40 19 -14 C19 -4 16 6 11 14','#1a130d',2.6,.7);trait(c,'M-22 -46 C-4 -50 9 -38 14 -20','#7d6240',1.6,.7)}})],
 voile:[c=>{const p=new Path2D();for(const L of[[[6,-44],[26,-34],[32,-6],[28,34]],[[4,-46],[20,-28],[22,4],[18,44]],[[0,-46],[14,-24],[14,8],[9,36]]])rubanP(p,cr(L,7),15,4,.05,1);vol(c,p,BOISL,{s:4,l:2,r:1.8,ra:.6})},
   c=>{const p=new Path2D();for(const L of[[[-24,-40],[-10,-50],[6,-51],[20,-38],[23,-10],[19,16]],[[-26,-38],[-12,-47],[2,-46],[12,-36],[14,-12],[11,10]],[[-27,-37],[-16,-43],[-6,-43],[2,-36],[6,-20]]])rubanP(p,cr(L,7),12,3,.06,1);vol(c,p,BOIS,{s:4,l:2.4,r:1.8,ra:.75});
     /* couronne de brindilles */vol(c,'M-29 -36 C-20 -46 0 -46 14 -36 L13 -31 C0 -40 -18 -40 -28 -31Z',DRAP.lin,{s:5,l:3,r:1.3});for(const [x,y,a]of[[-20,-42,-.5],[-8,-45,-.1],[4,-43,.25]]){c.save();c.translate(x,y);c.rotate(a);vol(c,'M-3 2 C-5 -5 -1 -11 0 -15 C2 -10 5 -4 3 2Z',DRAP.lin,{s:2,l:1.5,r:1});c.restore()}}],
 pointue:[c=>vol(c,'M20 14 C36 2 40 -22 54 -42 C34 -46 16 -62 -8 -56 L-2 -8Z',DRAP.canard,{s:10,l:0,r:2}),
   c=>vol(c,'M-27 -42 C-20 -58 0 -64 18 -56 C32 -52 44 -46 62 -26 C48 -30 36 -26 31 -12 C28 4 24 16 12 18 C2 18 -2 12 -2 8 C8 4 12 -8 11 -18 C9 -34 -2 -42 -14 -41 C-20 -41 -24 -38 -27 -42Z',DRAP.canard,{s:9,l:5,r:2.3,ra:.75,wa:.4,det:c=>{trait(c,'M-14 -52 C8 -54 22 -38 20 -10 C19 2 14 10 8 15',DRAP.canard[0],2.6,.7);trait(c,'M20 -50 C30 -44 38 -38 46 -30',DRAP.canard[0],2,.6)}})],
 crete:[c=>{const p=new Path2D();for(const L of[[[8,-36],[24,-28],[30,-8],[30,14]],[[8,-30],[20,-14],[22,8],[19,24]]])rubanP(p,cr(L,7),17,4,.05);vol(c,p,BOISL,{s:5,l:2,r:1.8,ra:.6})},
   c=>{const p=new Path2D();rubanP(p,cr([[-24,-41],[-8,-50],[10,-46],[20,-30],[22,-8],[17,8]],9),15,5,.05,1);for(const L of[[[-14,-46],[-19,-60],[-17,-78]],[[-3,-50],[-1,-68],[10,-86]],[[9,-46],[19,-60],[34,-70]]])rubanP(p,cr(L,6),12,1.4,.04);vol(c,p,BOIS,{s:4.5,l:2.6,r:2,ra:.8,det:c=>{trait(c,'M-20 -42 C-6 -48 10 -44 18 -24',BOIS[0],1.6,.7)}})}],
 chauve:[null,c=>{/* crâne nu fendu, une pousse */trait(c,'M-2 -48 C-4 -42 1 -39 -2 -33 C-4 -30 -1 -28 -3 -25','#0a0603',2.6,.95);const p=new Path2D();for(const L of[[[2,-41],[8,-56],[10,-62],[6,-76]],[[8,-58],[18,-66],[22,-78]],[[13,-30],[19,-42],[28,-46],[40,-42]]])rubanP(p,cr(L,6),9,1.2,.04);vol(c,p,BOIS,{s:3,l:2,r:1.8,ra:.8});vol(c,'M12 -40 C22 -34 22 -10 14 4 C10 -4 8 -24 12 -40Z',BOIS,{s:5,l:2,r:1.8})}],
 fichu:[c=>vol(c,'M14 -4 C26 0 38 -2 46 8 C36 10 30 12 34 24 C24 18 16 10 10 6Z',DRAP.ardoise,{s:6,l:0,r:1.8}),
   c=>vol(c,'M-28 -38 C-22 -58 4 -62 20 -46 C30 -34 28 -10 18 4 C8 12 -2 16 -10 17 C-4 10 4 2 8 -8 C12 -22 6 -36 -8 -38 C-16 -40 -22 -36 -28 -38Z',DRAP.ardoise,{s:9,l:5,r:2.2,ra:.75,wa:.4,det:c=>{trait(c,'M-20 -46 C2 -52 18 -36 16 -12 C14 0 4 10 -4 14',DRAP.ardoise[0],2.2,.7);for(const [x,y]of[[-12,-49],[2,-49],[14,-39],[19,-24],[15,-8]]){c.fillStyle='#93a3b0';c.globalAlpha=.7;c.beginPath();c.arc(x,y,1.7,0,TA);c.fill()}}})],
 nue:[c=>{const p=new Path2D();for(const L of[[[8,-34],[24,-20],[26,2],[32,22]],[[10,-28],[18,-6],[18,16],[24,30]]])rubanP(p,cr(L,7),14,3,.05);vol(c,p,['#17190e','#2a2f1a','#454c2a','#68703f'],{s:4,l:2,r:1.8,ra:.6})},
   c=>{const p=new Path2D();rubanP(p,cr([[-22,-42],[-6,-51],[12,-45],[20,-26],[18,-6]],9),13,6,.05,1);vol(c,p,['#17190e','#2a2f1a','#454c2a','#68703f'],{s:4,l:2.4,r:2,ra:.75,det:c=>{trait(c,'M-18 -43 C-4 -49 12 -42 17 -20','#17190e',1.5,.7)}})}],
 nid:[null,c=>{const p=new Path2D();for(let i=0;i<9;i++){const a=-2.75+i*.36,x=-3+Math.cos(a)*20,y=-30+Math.sin(a)*18,l=i%2?17:26;rubanP(p,cr([[x*.6-2,y*.7-8],[x,y],[x+Math.cos(a+.25)*l,y+Math.sin(a+.25)*l]],5),9,1.2,.04)}vol(c,p,BOIS,{s:3,l:2,r:1.7,ra:.8})}],
 chapeau:[null,c=>{const P=DRAP.paille;vol(c,'M-19 -42 C-17 -60 -8 -67 4 -66 C16 -65 22 -54 22 -36 C8 -30 -8 -34 -19 -42Z',P,{s:9,l:5,r:2,ra:.75,det:c=>{trait(c,'M-19 -44 C-6 -36 10 -34 22 -40',DRAP.rouille[2],6,.95);trait(c,'M4 -66 L1 -53 L6 -48','#120b05',2.2,.9)}});
   vol(c,'M-54 -31 C-40 -41 -20 -45 0 -41 C22 -37 40 -26 50 -9 C42 -12 37 -10 33 -12 L27 -4 L22 -15 C8 -24 -14 -30 -32 -28 L-37 -21 L-41 -28 C-46 -28 -50 -28 -54 -31Z',P,{s:9,l:4,r:2.2,ra:.8,wa:.5,det:c=>{for(let i=0;i<11;i++)trait(c,'M'+(-44+i*8)+' '+(-26+Math.max(0,i-4)*2)+' L'+(-32+i*5.4)+' '+(-44+i*1.4),i%2?P[1]:P[3],1.3,.55)}})}]};
/* lueur d'œil, cuite */
const LU=()=>{const s=cuit('lueur',[-13,-13,26,26],c=>{const g=c.createRadialGradient(0,0,0,0,0,12);g.addColorStop(0,'rgba(185,207,90,.75)');g.addColorStop(.45,'rgba(185,207,90,.26)');g.addColorStop(1,'rgba(185,207,90,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,11.8,0,TA);c.fill()},1);return s};
function oeil(x,y,rx,ry,a,rg,clg){if(a<=.02)return;const l=LU(),z=(rx*4.6+rg*7)*(.7+.3*a);if(l){const o=G.globalAlpha;G.globalAlpha=o*Math.min(1,a);G.drawImage(l.e,x-z/2,y-z/2,z,z);G.globalAlpha=o}
  ry*=clg;if(ry<.25)return;const o=G.globalAlpha;G.globalAlpha=o*Math.min(1,a);G.fillStyle=EYE;G.beginPath();G.moveTo(x-rx,y+ry*.45);G.quadraticCurveTo(x-rx*.1,y-ry*1.5,x+rx,y-ry*.5);G.quadraticCurveTo(x+rx*.3,y+ry*1.4,x-rx,y+ry*.45);G.fill();G.fillStyle='#fbffe2';G.beginPath();G.ellipse(x-rx*.1,y-ry*.02,rx*.42,ry*.42,-.2,0,TA);G.fill();G.globalAlpha=o}
/* ---------- squelette : pose pure (mêmes entrées = même pose), sert aussi au départ des sorts ---------- */
const rot=(p,a)=>[p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a)];
/* tics : la vie propre de chacun, sur sa boucle L (s) ; renvoie des écarts de pose */
const puls=(u,a,b,c,d)=>sm((u-a)/(b-a))*(1-sm((u-c)/(d-c)));
const TIC=[
 {L:9,f:u=>{const a=puls(u,1,2.2,3.4,4.8),b=puls(u,6,6.5,6.9,7.6);return{gon:.9*a,hr:.16*a-.1*b,cy:-5*a+4*b,nx:-3*b,mo:.5*a,rac:.1*b}}},   /* il se redresse, gonfle le dos, souffle */
 {L:11,f:u=>{const a=Math.sin(u/11*TA),b=puls(u,5,6.6,7.6,9.4);return{px:4*a,hr:.12*Math.sin(u/11*TA+.8),nx:-10*b,ny:-46*b,fx:-14*b,fy:-30*b,ou:.5*b}}},   /* elle berce, puis lève les mains devant son visage */
 {L:8,f:u=>{const a=puls(u,1.2,1.9,3.6,4.3),g=Math.sin(u*9)*a;return{nx:34*a+g*3,ny:-14*a,hr:-.08*a,gon:.4*a,px:-1.5*g*.5,mo:.3*a}}},   /* il se frotte la panse */
 {L:7,f:u=>{const a=puls(u,2,2.7,3.5,4.4),b=puls(u,5,5.3,5.6,6.1);return{nx:-22*a,ny:-20*a,ou:a,hr:.14*b-.05*a,px:-3*a}}},   /* il tend la main vers le Veilleur */
 {L:10,f:u=>{const a=puls(u,2,2.35,5.6,6.6),b=puls(u,7.2,7.8,8.2,9);return{hr:.5*a,cx:5*a,cy:-4*a,fx:8*b,fy:-22*b,px:3*b,cre:3*b}}},   /* la tête bascule d'un coup, la massue se soulève */
 {L:8,f:u=>{const a=puls(u,.8,1.4,4.4,5.2),g=Math.sin(u*7)*a;return{nx:-2+g*4,ny:g*2.5,fx:-g*4,fy:-g*2,hr:-.06*a+.02*g,ou:-.4*a}}},   /* elle se frotte les mains */
 {L:12,f:u=>{const a=puls(u,2,3.4,6,8);return{hr:.42*a,cx:7*a,cy:-7*a,rac:-.05*a,fx:-6*a,ny:-8*a}}},   /* il lève la tête vers la lune */
 {L:5.5,f:u=>{const a=puls(u,1.5,1.58,1.66,1.9)+puls(u,1.95,2.02,2.1,2.4)+.7*puls(u,4,4.07,4.13,4.4);return{hr:.22*a,cx:3*a,px:-2*a,nx:-8*a,ny:-10*a,rac:.12*a,ou:a}}},   /* des spasmes brefs */
 {L:9,f:u=>{const a=puls(u,1.4,2.2,3.6,4.4),b=puls(u,6,6.2,6.35,6.6)+puls(u,6.7,6.9,7.05,7.3);return{hr:-.24*a,nx:-6*a,pl:b*5,px:1.5*b}}}];   /* il baisse son chapeau, tape du pied */
function sq(k,o,t){const D=N9[k],mo=o.mo==null?1:o.mo,rs=o.raise||0,rc=o.reach||0,tw=o.tw||0,lie=o.lie||0,vP=cl(o.pend||0),vC=cl(o.couche||0),vD=cl(o.assis||0),vol=Math.max(vP,vC,vD),calm=(1-cl(rs*1.4+rc*2))*(1-cl(lie*4))*(1-cl(vol*3))*(o.calme==null?1:o.calme)*sm((mo-.85)/.15),
    U=TIC[k],u=((t+k*2.7)%U.L+U.L)%U.L,T=U.f(u),q=n=>(T[n]||0)*calm,w=Math.sin(t*D.f+k*1.7),br=Math.sin(t*D.rsp+k*.9),ma=sm((mo-.04)/.7);
  /* corps lâché : pend (soulevé par le dos, tout pend), couche (à plat ventre), assis (affalé en arrière sur ses racines). Chaque articulation suit la pesanteur, la figure n'est jamais tournée d'un bloc */
  const sw=o.swing||0,vm=(b,p,c,d)=>{b=mix(b,p,vP);b=mix(b,c,vC);return mix(b,d,vD)},vv=(b,p,c,d)=>[vm(b[0],p[0],c[0],d[0]),vm(b[1],p[1],c[1],d[1])];
  const P=vv([-2+w*D.sway*calm+q('px')-tw*2+(o.hx||0),mix(-54,D.hip,ma)+(o.crouch||0)+q('cre')-br*.7+Math.abs(w)*.6*calm],[-2+(o.hx||0),D.hip],[20,-27-3*D.w],[8,-25-5*D.w]),
    lean=mix(.05,D.lean,ma)+rc*.18-rs*.1+(o.bow||0)+w*.014*calm,an=vm(-lean,-(o.pit==null?1.12:o.pit)+sw*.35,-1.5,.86),L=p=>{const r=rot(p,an);return[P[0]+r[0],P[1]+r[1]]},gon=br*.5+q('gon')*2.2+(o.gon||0),ech=mix(.62,1,ma);
  /* épaules : elles tournent autour de l'axe du dos (devant et derrière glissent en sens inverse) */
  /* bras levé : l'épaule recule sous le col, le coude reste plus bas que le menton et l'avant-bras monte devant le visage, jamais par-dessus la bouche ; le bois s'allonge pour porter la main au-dessus de la tête */
  const lv=sm(rs/.7),Sn=[(mix(-15,-4,lv)*D.w-9*tw)*ech,(-84-gon*1.4+lv*6+(k===4?8:0))*ech],Sf=[(17*D.w+8*tw)*ech,(-86-gon-rs*8)*ech],arc=Math.sin(cl(rs)*Math.PI),al=mix(.5,1,sm((mo-.2)/.5)),rl=1-Math.pow(1-cl(rs),1.6),b1=mix(52*D.bras*al,Math.max(56*D.bras*al,Sn[0]+(9*D.w+75+D.cou*.8)*ech),rl),b2=56*D.bras*al*(1+.4*rl),
    hN=[mix(mix(-20,D.hN[0],ma)+q('nx')+(o.mN?o.mN[0]:0),Sn[0]-b1*.98-b2*.14,rl)-arc*6-rc*mix(128,34,lv),mix(mix(-34,D.hN[1],ma)+(o.mN?o.mN[1]:0)+q('ny')+br*1.6,Sn[1]+b1*.1-b2*.96,rl)-rc*4],hF=[mix(mix(-16,D.hF[0],ma)+q('fx')+(o.mF?o.mF[0]:0),-58,rs)-arc*46-rc*64+w*2*calm,mix(mix(-36,D.hF[1],ma)+(o.mF?o.mF[1]:0)+q('fy')-br*1.4,-170,rs)+rc*8];
  const N=[(-9*D.w-3*tw)*ech,-101*ech-gon],H=[N[0]-(15+D.cou*.8)*mix(.5,1,ma)-4*tw+q('cx')+(o.tx||0),N[1]-(9+D.cou*.55)+q('cy')+(o.ty||0)];
  const f1=[mix(-9,D.pas,ma)+(o.pas||0),0],f2=[mix(9,D.pasF,ma)+(o.pasF||0),-5],pl=q('pl');
  const l1=52*D.bras*al,l2=56*D.bras*al,sn=L(Sn),sf=L(Sf),lb=(l1+l2),sB=o.swB==null?sw:o.swB,
    hn=vv(L(hN),[sn[0]-Math.sin(sB+.16)*lb*.95,sn[1]+Math.cos(sB+.16)*lb*.95],[sn[0]-lb*.78,-15],[P[0]-26,-17]),hf=vv(L(hF),[sf[0]-Math.sin(sB*.7-.1)*lb*.9,sf[1]+Math.cos(sB*.7-.1)*lb*.9],[sf[0]-lb*.42,-13],[sf[0]+20,-15]),pli2=(a,b,l1,l2)=>{const e=plie(a,b,l1,l2,-1);if(!vC)return e;const g=plie(a,b,l1,l2,1),z=sm(vC);return[mix(e[0],g[0],z),mix(e[1],g[1],z)]},en=pli2(sn,hn,mix(b1,l1,vol),mix(b2,l2,vol)),ef=pli2(sf,hf,l1,l2);
  if(o.sol){hn[1]=Math.min(hn[1],-13);hf[1]=Math.min(hf[1],-13)}const hv=1-.55*vol,hj=[P[0]-9*D.w*hv,P[1]+2],hk=[P[0]+11*D.w*hv,P[1]],lj=((Math.abs(D.hip)-14)*.5+.9)*mix((40+0)/(Math.abs(D.hip)-14),1,ma),lp=lj*2,sJ=o.swJ==null?sw:o.swJ,
    a1=vv([f1[0]+1,f1[1]-14-(o.lev||0)-pl*.2],[hj[0]-Math.sin(sJ-.1)*lp*.96,hj[1]+Math.cos(sJ-.1)*lp*.96],[hj[0]+lp*.95,-11],[hj[0]-lp*.93,-13]),a2=vv([f2[0]+1,f2[1]-14-(o.levF||0)],[hk[0]-Math.sin(sJ*.8-.34)*lp*.9,hk[1]+Math.cos(sJ*.8-.34)*lp*.9],[hk[0]+lp*.8,-14],[hk[0]-lp*.62,-14]),
    pr1=vm(0,-.95,-2.75,.85),pr2=vm(0,-.8,-2.6,.2),Hw=L(H),NN=L(N),tetD=vv(Hw,[NN[0]-15,NN[1]+13+D.cou*.5],[NN[0]-21,Math.min(-23,NN[1]+4)],[NN[0]-17,NN[1]-3]),
    hd=vm(0,sJ*.8+.04,-1.42,1.05);
  return{D,P,an,L,lean,gon,ma,ech,al,sn,sf,hn,hf,en,ef,N:NN,H:tetD,vol,vC,vD,pr1,pr2,hd,hrW:vm(0,-.85+sw*.5,-.3,-.62),hr:(D.hr+.1)*ma+q('hr')-(o.nod||0)-w*.02*calm,ou:cl(.45+q('ou')*.5+rs*.25+rc*.35+(o.ouv||0)),serre:cl(.32-rs*.2-rc*.2+(o.serre||0)),mo:q('mo'),rac:q('rac')+.62*vC+.42*vP-.1*vD,
    hj,hk,a1,a2,g1:plie(hj,a1,lj,lj,1),g2:plie(hk,a2,lj,lj,1),f1,f2,pl,lev:(o.lev||0)*(1-vol),levF:(o.levF||0)*(1-vol),br,tw}}
/* main de devant dans le repère de l'écran (départ des sorts) */
function mainW(i,o,t){const s=SL[i].s*SZ[i]*.9,q=sq(i,o,t),d=dirM(q.en,q.hn);return[SL[i].x+15*s+(o.dx||0)+s*((o.lung||0)+q.hn[0]+d[0]*16),SL[i].y+s*(q.hn[1]+d[1]*16)]}
const dirM=(a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1;return[x/l,y/l]};
/* ---- retard des tissus, racines et tête : ressorts, un jeu par égaré dessiné ---- */
const RS=new Map();
function ress(id,t,q){let s=RS.get(id);const X=q.P[0]+q.an*-90,Y=q.H[0],Z=q.hn[1];if(!s||t<s.t-.001||t-s.t>.4){s={t,x:X,y:Y,z:Z,a:0,va:0,b:0,vb:0,m:0,vm:0,vx:0};if(!LB.prep.actif())RS.set(id,s);return s}
  let dt=t-s.t;if(dt<=0)return s;const vx=(X-s.x)/dt,vy=(Y-s.y)/dt,vz=(Z-s.z)/dt;s.x=X;s.y=Y;s.z=Z;s.t=t;const n=Math.ceil(dt/.017),h=dt/n;
  for(let i=0;i<n;i++){s.va+=(-s.a*62-s.va*7.5-cl(vx,-400,400)*2.6)*h;s.a+=s.va*h;s.vb+=(-s.b*95-s.vb*9-cl(vy,-500,500)*.055)*h;s.b+=s.vb*h;s.vm+=(-s.m*80-s.vm*8-cl(vz,-600,600)*.02)*h;s.m+=s.vm*h}
  s.a=cl(s.a,-26,26);s.b=cl(s.b,-.34,.34);s.m=cl(s.m,-.5,.5);return s}
/* profils des membres */
const BRAS=prof([[0,5,5],[.12,12.5,11],[.34,9,8.5],[.47,7.6,8.6],[.55,9.4,9.4],[.7,8.6,7.8],[.9,5.4,5.2],[1,5.6,5.6]]),MANCHE=prof([[0,6,6],[.1,14.5,13],[.3,17,15.5],[.62,12.8,12.6],[.82,11.6,12],[1,13.4,14.2]]),
  JAMBE=prof([[0,15,14],[.25,14.4,12],[.44,9.6,8.6],[.5,10.6,8.8],[.62,8.6,11],[.82,6.2,6.8],[1,7,7]]),MASSUE=prof([[0,11,10],[.3,10,9],[.5,11,11],[.68,15,14],[.86,21,19],[1,17,15]]);
const partL=(L,u)=>L.slice(0,Math.max(3,Math.round(u*(L.length-1))+1));
/* lambeaux au bord d'une manche */
function lambeaux(c,L,wf,P,ph,t,f,sx){if(OC&&OC.length&&cacheL([L[L.length-1]],34))return;const n=L.length,a=L[n-2],b=L[n-1],d=dirM(a,b),w=wf(1),nx=-d[1],ny=d[0];c.fillStyle=mx(P[f?1:2]);c.beginPath();const K=[-1,-.45,.1,.62,1],Q=K.map((q,i)=>[b[0]+nx*q*(q<0?-w[0]:w[0])*(q<0?-1:1),b[1]+ny*q*w[0]]);
  c.moveTo(Q[0][0]-d[0]*3,Q[0][1]-d[1]*3);for(let i=0;i<4;i++){const l=[10,15,8,13][i],m=[mix(Q[i][0],Q[i+1][0],.5)+d[0]*l*.55+sx*.3,mix(Q[i][1],Q[i+1][1],.5)+d[1]*l*.55+l*.5+Math.sin(t*2+ph+i)*1.2];c.lineTo(Q[i][0],Q[i][1]);c.lineTo(m[0],m[1])}c.lineTo(Q[4][0],Q[4][1]);c.lineTo(Q[4][0]-d[0]*3,Q[4][1]-d[1]*3);c.closePath();c.fill()}
/* ================= blessures des Égarés, v2 (dans EG) =================
   Seul le bois casse : écorce, racines, couronne, massue. Dessous reparaît le villageois : sa chemise, sa joue, ses cheveux, sa main. n = 0, 1 ou 2, retard d'un souffle pour ceux qui suivent le meneur. */
const EB=(()=>{const H=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const FR=['#4a3419','#8f6d3b','#e2c78c'],PEAUV=['#33291f','#74604a','#b3946b','#e2c79a'],LIN=['#2f3231','#66675a','#a59f86','#d8d0b2'],ETO=k=>{const P=DRAP[N9[k].drap];return[P[0],P[2],P[3]]};
const ret=(k,n)=>k===3?0:.3,nb=k=>!S?0:S.ph===2?2:S.ph===1&&S.ble?S.ble.filter((a,n)=>a!=null&&gt>=a+ret(k,n)).length:0;
/* nr : niveau des racines. À la défaite, seules comptent les rages déjà passées : les racines encore entières tombent avec la scène de fin (FIN1) */
const fin=()=>!!S&&S.ph===1&&enFin(1),nr=(k,n)=>fin()&&S.ble?S.ble.filter(a=>a!=null&&a<S.koT).length:n;
const dech=(P,g,am,pas)=>{const R=[P[0]];for(let i=1;i<P.length;i++){const A=P[i-1],B=P[i],l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,m=Math.max(1,Math.round(l/pas/2.2));for(let j=1;j<=m;j++){const v=j/m,k=j<m?(H(i*7+j,g)-.5)*am*.7:0;R.push([mix(A[0],B[0],v)-(B[1]-A[1])/l*k,mix(A[1],B[1],v)+(B[0]-A[0])/l*k])}}return R};
const traj=(c,L)=>{c.beginPath();L.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]))},pol=(c,L,col)=>{traj(c,L);c.closePath();c.fillStyle=col;c.fill()};
const sous=(c,B,fn)=>{const m=c.getTransform(),k=Math.hypot(m.a,m.b),e=document.createElement('canvas');e.width=Math.ceil(B[2]*k);e.height=Math.ceil(B[3]*k);const x=e.getContext('2d');x.setTransform(k,0,0,k,-B[0]*k,-B[1]*k);x.lineCap=x.lineJoin='round';fn(x);c.save();c.globalCompositeOperation='destination-over';c.drawImage(e,B[0],B[1],e.width/k,e.height/k);c.restore();e.width=e.height=0};
/* mord : enlève la matière entre le bord arraché B et le dehors F, peint dessous, puis la tranche fraîche et ses échardes */
const mord=(c,box,B,F,dessous,w,T)=>{T=T||FR;c.save();c.globalCompositeOperation='destination-out';pol(c,[...B,...F],'#000');c.restore();if(dessous)sous(c,box,c=>{dessous(c);c.globalCompositeOperation='source-atop';traj(c,B);c.strokeStyle='rgba(5,4,3,.5)';c.lineWidth=w*5;c.stroke()});
  const O=F.reduce((a,q)=>[a[0]+q[0]/F.length,a[1]+q[1]/F.length],[0,0]),n=B.length,dir=m=>{const x=O[0]-m[0],y=O[1]-m[1],d=Math.hypot(x,y)||1;return[x/d,y/d]};
  const I=B.map((m,i)=>{const d=dir(m),l=i&&i<n-1?w*(.5+2.3*H(i,w+2)*H(i,5)):0;return[m[0]-d[0]*l,m[1]-d[1]*l]});
  c.save();c.globalCompositeOperation='source-atop';c.lineCap=c.lineJoin='round';traj(c,I);c.strokeStyle='rgba(6,4,3,.8)';c.lineWidth=w*.9;c.stroke();pol(c,[...B,...I.slice().reverse()],T[1]);
  for(let i=1;i<n-1;i++){const a=B[i],b=I[i],k=B[i+1];pol(c,[a,b,[mix(b[0],k[0],.5),mix(b[1],k[1],.5)]],T[i%2?0:2])}traj(c,B);c.strokeStyle=T[2];c.globalAlpha=.55;c.lineWidth=.8;c.stroke();c.restore();
  for(let i=2;i<n-1;i+=3){const m=B[i],a=B[i-1],b=B[i+1],d=dir(m),l=w*(1+2.4*H(i,w)),p=[m[0]+d[0]*l,m[1]+d[1]*l];pol(c,[[mix(m[0],a[0],.35),mix(m[1],a[1],.35)],p,[mix(m[0],b[0],.35),mix(m[1],b[1],.35)]],T[1])}};
const rubans=(c,L,P,r)=>{const p=new Path2D();for(const [l,a,b]of L)rubanP(p,cr(l,7),a,b,.06,1);vol(c,p,P||BOIS,{s:4,l:2.2,r:r==null?1.7:r,ra:.7})};
const fente=(c,d,w)=>{trait(c,d,'#080503',w||2.4,.95);c.save();c.translate(-.9,.5);trait(c,d,'#ecd9a4',.8,.55);c.restore()};
/* ---- le buste : l'écorce part du dos, la chemise du villageois reparaît, tenue par des côtes de racines ---- */
const TB=[-90,-150,190,180];
const chemise=(c,x,k)=>{plein(c,'M-20 -112 C0 -118 '+(x-4)+' -108 '+(x+2)+' -92 C'+(x+5)+' -70 '+(x+2)+' -40 '+(x-4)+' -8 L-22 -8Z','#070605');
  vol(c,'M-20 -110 C0 -115 '+(x-7)+' -105 '+(x-2)+' -90 C'+(x+4)+' -70 '+(x+1)+' -40 '+(x-5)+' -8 L-22 -8Z',LIN,{s:12,l:0,r:2,ra:.7,det:c=>{for(const [a,b,w]of[[.25,.1,2.6],[.55,.45,3],[.85,.8,2.4]]){const p=x*a,q=x*b;trait(c,'M'+p+' -104 C'+(p+6)+' -80 '+(q-2)+' -44 '+q+' -8',LIN[1],w,.85);trait(c,'M'+(p-2)+' -104 C'+(p+4)+' -80 '+(q-4)+' -44 '+(q-2)+' -8',LIN[3],1,.7)}
    /* couture d'épaule, reprise d'une pièce */trait(c,'M4 -108 C'+(x*.5)+' -98 '+(x*.8)+' -92 '+x+' -84',LIN[1],1.5,.9)}})};
const T3=[null,c=>{mord(c,TB,dech([[34,-122],[27,-106],[35,-97],[23,-88],[31,-77],[19,-70],[24,-60],[36,-53],[52,-46]],3,5,5),[[92,-46],[92,-122]],c=>{chemise(c,37,3);rubans(c,[[[[14,-101],[34,-110],[46,-98],[48,-84],[40,-60]],9,6],[[[22,-92],[36,-86],[47,-74]],6,3]])},2.7);fente(c,'M12 -108 L16 -98 L11 -90 L17 -80',2)},
 c=>{mord(c,TB,dech([[2,-122],[7,-108],[-2,-98],[9,-88],[-1,-76],[10,-66],[1,-54],[12,-44],[8,-33],[24,-26],[56,-17]],4,6,5),[[92,-17],[92,-126]],c=>{chemise(c,31,3);rubans(c,[[[[-8,-98],[20,-117],[41,-103],[46,-82]],10,4],[[[-4,-84],[16,-90],[34,-80],[40,-62],[32,-44]],8,3],[[[4,-42],[20,-37],[36,-44]],7,3]]);rubans(c,[[[[38,-104],[52,-112],[56,-126]],7,1.4],[[[37,-66],[52,-64],[60,-72]],7,1.4]])},2.9);
  fente(c,'M-16 -100 L-10 -90 L-17 -80 L-9 -70',2.2)}];
const T4=[null,c=>{mord(c,TB,dech([[14,-126],[15,-110],[23,-103],[17,-94],[29,-88],[24,-77],[38,-72],[36,-62],[52,-58],[66,-50]],6,5,5),[[94,-50],[94,-126]],c=>{chemise(c,44,4);rubans(c,[[[[8,-100],[34,-112],[52,-94],[56,-70]],9,5],[[[28,-90],[42,-84],[54,-88]],6,2]])},2.7);fente(c,'M10 -100 L8 -90 L14 -82',2)},
 c=>{mord(c,TB,dech([[-2,-124],[5,-110],[-4,-100],[7,-90],[0,-79],[13,-70],[4,-58],[17,-49],[11,-38],[28,-30],[64,-26]],8,6,5),[[94,-26],[94,-126]],c=>{chemise(c,38,4);rubans(c,[[[[-10,-100],[22,-120],[48,-104],[54,-80],[46,-58]],10,4],[[[0,-88],[20,-94],[42,-82],[50,-62]],7,3],[[[8,-56],[26,-50],[44,-58]],8,3]]);rubans(c,[[[[50,-90],[62,-98],[64,-112]],7,1.4],[[[30,-116],[36,-128],[32,-140]],7,1.4]])},2.9);fente(c,'M-18 -96 L-12 -86 L-18 -76 L-11 -66',2.2)}];
/* la vieille : le châle se déchire par le bas, puis tout le dos cède */
const T5=[null,c=>{mord(c,TB,dech([[6,-26],[10,-44],[4,-54],[17,-62],[12,-72],[27,-76],[34,-88],[50,-86],[70,-94]],5,6,4),[[94,-94],[94,-26]],c=>{chemise(c,42,5);rubans(c,[[[[44,-100],[54,-84],[52,-58],[38,-36]],9,4],[[[10,-62],[30,-56],[50,-62]],7,3]])},2.3,ETO(5).map((z,i)=>i?DRAP.rouille[i+1]:z));
  for(const [x,y,l]of[[8,-46,16],[16,-60,13],[28,-74,15]])trait(c,'M'+x+' '+y+' q3 '+l*.5+' -1 '+l,DRAP.rouille[2],1.6)},
 c=>{mord(c,TB,dech([[-4,-22],[2,-40],[-8,-52],[4,-62],[-5,-74],[7,-84],[-1,-96],[8,-106],[4,-126]],7,7,4),[[94,-126],[94,-22]],c=>{chemise(c,37,5);rubans(c,[[[[-6,-100],[26,-118],[48,-102],[54,-78],[46,-52]],11,4],[[[-6,-86],[18,-92],[42,-80],[50,-60]],8,3],[[[-2,-52],[20,-46],[40,-54]],8,3]]);rubans(c,[[[[50,-92],[64,-96],[70,-108]],7,1.4],[[[46,-60],[60,-56],[66,-64]],7,1.4]])},2.6,[DRAP.rouille[0],DRAP.rouille[2],DRAP.rouille[3]]);
  for(const [x,y,l]of[[-4,-46,20],[0,-66,16],[2,-88,14],[-1,-34,14]])trait(c,'M'+x+' '+y+' q4 '+l*.5+' 0 '+l,DRAP.rouille[2],1.7)}];
const TOR={3:T3,4:T4,5:T5},torse=(k,n)=>n&&TOR[k]?TOR[k][n]:null;
/* ---- la tête : un coin de visage, une oreille, des cheveux sous l'écorce ---- */
const KB=[-70,-100,150,150];
const homme=(c,ch)=>{vol(c,'M-16 -40 C-4 -47 14 -42 18 -28 C21 -14 16 -2 5 5 C-2 8 -12 5 -16 -2Z',PEAUV,{s:4,l:0,r:0,wa:0,t:0,det:c=>{plein(c,'M-18 4 C-8 2 2 0 6 -8 L12 2 L2 10 L-16 10Z',PEAUV[1],.7);plein(c,'M-14 -16 C-8 -20 0 -19 3 -14 C0 -9 -8 -8 -14 -11Z',PEAUV[3],.55)}});
  /* oreille */vol(c,'M2 -21 C7 -26 13 -22 12 -15 C11 -9 7 -5 4 -7 C2 -10 0 -16 2 -21Z',PEAUV,{s:2.4,l:1.8,r:0,t:0,wa:0});trait(c,'M5 -19 C9 -21 10 -16 7 -13 C6 -11 7 -10 6 -9',PEAUV[1],1.3,.9);
  /* cheveux : une seule masse ramenée derrière l'oreille, mèches fines */
  vol(c,'M-18 -38 C-8 -52 16 -48 23 -32 C28 -18 25 -2 19 12 L15 4 L12 10 C13 0 15 -8 13 -17 C12 -25 5 -28 0 -25 C-2 -20 -3 -15 -5 -13 C-8 -20 -12 -30 -18 -38Z',ch,{s:5,l:3,r:1.2,ra:.5,wa:0,t:0,det:c=>{for(let i=0;i<9;i++){const u=i/8,d='M'+mix(-14,14,u)+' '+mix(-38,-46,Math.sin(u*2.6))+' C'+mix(-6,24,u)+' '+mix(-32,-40,u)+' '+mix(8,26,u)+' '+mix(-26,-18,u)+' '+mix(12,22,u)+' '+mix(-2,10,u);trait(c,d,i%2?ch[1]:ch[3],i%2?1.4:.9,.75)}}})};
const CH={3:['#15161a','#2a2927','#443f38','#756a58'],4:['#1d1c1a','#3d3a33','#625b4c','#978c74'],5:['#3a3f42','#6d7475','#a2a7a2','#d3d6cc']};
const JOUE={3:[[30,-34],[15,-33],[7,-29],[10,-21],[1,-16],[5,-9],[-3,-5],[0,6]],4:[[30,-38],[16,-36],[5,-32],[8,-24],[-1,-17],[4,-10],[-4,-4],[2,7]],5:[[8,-58],[4,-46],[10,-38],[1,-31],[7,-22],[0,-15],[5,-8],[-2,-2],[2,8]]};
const joue=(c,k,g)=>mord(c,KB,dech(JOUE[k],g,3,3),k===5?[[60,8],[60,-58]]:[[60,6],[60,-36]],c=>homme(c,CH[k]),2);
const corne=(c,B,F)=>mord(c,KB,B,F,null,2.2);
const H3a=c=>corne(c,[[13,-62],[17,-57],[20,-63],[23,-55],[27,-60],[30,-50]],[[46,-58],[46,-82],[18,-80]]),H3b=c=>{corne(c,[[-26,-60],[-20,-57],[-17,-64],[-14,-56],[-8,-60]],[[-10,-90],[-28,-90]]);corne(c,[[-8,-64],[-3,-60],[0,-67],[4,-61],[9,-64]],[[20,-96],[-6,-96]])},
 H4a=c=>corne(c,[[0,-60],[5,-57],[8,-64],[12,-58],[16,-60]],[[34,-88],[0,-88]]),H4b=c=>corne(c,[[20,-56],[23,-46],[26,-49],[25,-38]],[[56,-34],[56,-58]]);
const TT={3:[null,c=>{H3a(c);fente(c,'M-8 -45 L-4 -37 L-9 -31 L-3 -27',2)},c=>{H3a(c);H3b(c);joue(c,3,2);fente(c,'M-16 -46 L-11 -39 L-17 -33',2)}],
 4:[null,c=>{H4a(c);fente(c,'M8 -34 L3 -28 L7 -20 L2 -13',2)},c=>{H4a(c);H4b(c);joue(c,4,3)}],
 5:[null,c=>{mord(c,KB,dech([[14,-60],[13,-48],[20,-42],[14,-35],[24,-30],[34,-26]],3,4,4),[[60,-26],[60,-60]],c=>homme(c,CH[5]),1.6,[DRAP.ardoise[0],DRAP.ardoise[2],DRAP.ardoise[3]]);fente(c,'M-9 -12 L-4 -7 L-8 -2',1.8)},c=>joue(c,5,4)]};
const tete=(k,n)=>n&&TT[k]?TT[k][n]:null;
/* ---- les racines : [niveau, points gardés, largeur, bout, pend] ; la plus forte brisure en dernier ---- */
const RC={3:{1:[[1,2,18,[26,-74],0]],0:[[2,2,17,[43,-50],0]],2:[[2,2,14,[0,-58],0]]},4:{1:[[1,2,18,[56,-46],1]],0:[[2,2,15,[56,-14],0]],2:[[2,2,14,[33,-50],0]]},5:{0:[[1,3,17,[36,-112],1],[2,2,20,[38,-64],0]]}};
for(const k in RC)for(const i in RC[k])for(const z of RC[k][i]){const R=N9[k].rac[i];z.R={b:R.b,p:R.p.slice(0,z[1]).concat([z[3]]),w:[R.w[0],z[2]],br:(R.br||[]).filter(b=>0),coupe:2,frais:1,v2:1}}
const rx=(k,i,n)=>{const L=RC[k]&&RC[k][i];if(!L)return'';let r='';L.forEach((z,j)=>{if(n>=z[0])r='b'+j});return r},rR=(k,i,x)=>RC[k][i][+x[1]].R;
/* cassure d'une racine : longues échardes inégales, l'écorce pelée d'un côté */
const bout=(c,e,q,w)=>{c.save();c.translate(e[0],e[1]);c.rotate(Math.atan2(e[1]-q[1],e[0]-q[0])+Math.PI/2);const g=Math.round(Math.abs(e[0]*3+e[1])),sd=H(1,g)>.5?1:-1,X=x=>x*sd;
  /* le cœur du bois : une grande écharde d'un côté, le reste s'effiloche */
  const n=9,D=[[X(-w),12]],E=[];for(let i=0;i<n;i++){const v=(i+.5)/n,x=mix(-w*.95,w*.9,v),l=(34*Math.pow(1-v,1.7)+7*H(i,g)+(i%2?0:6*H(i,g+2)))*w/8.5;E.push([x,l]);D.push([X(x-w*.13),-l*.35+3],[X(x+w*(.05-.1*v)),-l])}D.push([X(w),12]);
  pol(c,D.map(p=>[p[0]*1.06+1.1,p[1]+1.4]),'#171009');pol(c,D,FR[1]);c.save();traj(c,D);c.closePath();c.clip();
  for(let i=0;i<14;i++){const x=mix(-w,w,i/13),l=44*w/8.5;c.strokeStyle=['#5f4524',FR[2],'#7a5b30','#a58148','#4f3819'][i%5];c.lineWidth=i%5===1?1:1.7;c.beginPath();c.moveTo(X(x),14);c.quadraticCurveTo(X(x+(H(i,g)-.5)*3),-l*.3,X(x-w*.1),-l);c.stroke()}
  const G2=c.createLinearGradient(0,14,0,-14);G2.addColorStop(0,'rgba(20,12,6,.8)');G2.addColorStop(1,'rgba(20,12,6,0)');c.fillStyle=G2;c.fillRect(-w*2,-14,w*4,30);c.restore();
  /* l'écorce monte en dents inégales sur le bois et rebique d'un côté */
  const K=[[X(-w*1.08),22],[X(-w*1.12),2]];for(let i=0;i<7;i++){const v=i/6,x=mix(-w*1.05,w*1.05,v);K.push([X(x),6+7*Math.sin(v*3.1)+(i%2?-9*H(i,g+5)-2:4*H(i,g+1))])}K.push([X(w*1.7),-3],[X(w*1.3),9],[X(w*1.06),24]);pol(c,K,BOIS[2]);
  c.save();traj(c,K);c.closePath();c.clip();for(let i=0;i<5;i++){const x=mix(-w*.8,w*.9,i/4);c.strokeStyle=BOIS[i%2?1:3];c.lineWidth=1.5;c.beginPath();c.moveTo(x,24);c.lineTo(x+1,-4);c.stroke()}pol(c,[[w*.35,26],[w*.5,-12],[w*2,-12],[w*2,26]],'rgba(12,16,16,.5)');c.restore();traj(c,K.slice(1,-2));c.strokeStyle='#120c07';c.lineWidth=1.3;c.stroke();c.restore()};
/* le morceau tombé : la vraie racine, coupée au même endroit ; cassure en 0 */
const queue=(k,i,j)=>{const z=RC[k][i][j],pr=j?z&&RC[k][i][j-1]:null,e=z[3],R0=N9[k].rac[i],p0=R0.p[z[1]-1];return[[-190,-190,380,380],c=>{c.translate(-e[0],-e[1]);racine(k,i,pr?'b'+(j-1):'')[1](c);c.globalCompositeOperation='destination-out';c.lineCap='butt';c.lineJoin='round';c.strokeStyle='#000';c.lineWidth=R0.w[0]*2.6;traj(c,cr([[0,30]].concat(z.R.p),9));c.stroke();
   c.globalCompositeOperation='source-over';const q=R0.p[z[1]]||[e[0]+(e[0]-p0[0]),e[1]+(e[1]-p0[1])],l=Math.hypot(q[0]-e[0],q[1]-e[1])||1;c.save();c.translate(0,0);bout(c,[e[0]-(q[0]-e[0])/l*2,e[1]-(q[1]-e[1])/l*2],[q[0],q[1]],z[2]*.42);c.restore()}]};
/* morceaux coupés dans le vrai dessin */
const brut=(c,L,ox,oy,fn,w)=>{c.save();c.translate(1.4,2.2);pol(c,L,'rgba(5,3,3,.9)');c.restore();c.save();traj(c,L);c.closePath();c.clip();c.save();c.translate(-ox,-oy);fn(c);c.restore();c.lineJoin='round';traj(c,L.slice(w));c.strokeStyle=FR[1];c.lineWidth=4.4;c.stroke();c.strokeStyle=FR[0];c.lineWidth=1.1;c.stroke();c.restore()};
const PL=k=>c=>{dTronc(k)(c);dPlaque(k)(c)},Q1=[[-15,-24],[-3,-27],[9,-20],[15,-6],[12,12],[3,22],[-3,12],[-11,15],[-17,3]],Q2=[[-17,-9],[-5,-14],[6,-10],[18,-12],[20,2],[9,6],[5,13],[-6,8],[-15,11],[-20,2]];
const BIT={p3:c=>brut(c,Q1,32,-80,PL(3),5),q3:c=>brut(c,Q2,20,-96,PL(3),5),p4:c=>brut(c,Q1,34,-80,PL(4),5),q4:c=>brut(c,Q2,24,-96,PL(4),5),
  c3:c=>{const p=new Path2D();rubanP(p,cr([[0,16],[1,0],[7,-18],[18,-34]],6),13,1.4,.04);vol(c,p,BOIS,{s:4,l:2.4,r:1.8});c.save();c.translate(0,16);c.scale(.62,.62);bout(c,[0,0],[1,-12],8);c.restore()},
  j3:c=>brut(c,[[-9,-15],[3,-17],[10,-6],[7,8],[0,15],[-3,6],[-10,4]],4,-16,c=>{dCrane(3)(c);COIF.crete[1](c)},3),
  ma:c=>{const p=new Path2D();for(let i=0;i<5;i++){const a=-1.1+i*.55;rubanP(p,[[0,0],[Math.cos(a)*15,Math.sin(a)*15],[Math.cos(a+.3)*31,Math.sin(a+.3)*31]],15,2)}rubanP(p,[[-22,2],[0,0]],22,24);vol(c,p,BOIS,{s:5,l:3,r:2});bout(c,[-22,2],[-10,1],11)}};
const bit=(c,k)=>{if(k[0]==='R'){const [,a,i,j]=k.split('.'),[b,f]=queue(a,i,+j);pose('eb'+k,b,f)}else pose('eb'+k,[-60,-60,120,120],BIT[k])};
/* racine cassée net qui pend encore à ses fibres : elle retombe le long du dos et balance */
const pend=(c,k,i,n,an,s,t)=>{const L=RC[k]&&RC[k][i];if(!L)return;const z=L[0];if(!z[4]||n!==z[0])return;const e=z[3],Pz=N9[k].rac[i].p.slice(z[1]),q=Pz.length?Pz.reduce((a,p)=>[a[0]+p[0]/Pz.length,a[1]+p[1]/Pz.length],[0,0]):e,v=Math.atan2(q[1]-e[1],q[0]-e[0]),u=S&&S.ph===1&&S.ble&&S.ble[n-1]!=null?gt-S.ble[n-1]-ret(k):9,f=1-Math.exp(-Math.max(0,u)*4)*Math.cos(Math.max(0,u)*7),b=v+(1.18-an-v)*f+.06*Math.sin(t*1.5+k)+s.a*.006;
  c.save();c.translate(e[0],e[1]);for(const o of[-4,0,5]){trait(c,'M'+o+' 2 Q'+(o+5)+' 6 '+(o*.6+4)+' 10','#7d5d31',1.8);}c.translate(3,5);c.rotate(b-v);bit(c,'R.'+k+'.'+i+'.0');c.restore()};
/* ---- la posture : plus bas, plus courbé, la main au genou ou sur une canne de racine ---- */
const PO={3:[null,{crouch:9,bow:.08,hx:5,nod:.06,mN:[8,8],mF:[14,44],pasF:5},{crouch:25,bow:.17,hx:8,nod:-.05,tw:.35,mN:[30,14],mF:[20,56],pasF:13,pas:-5}],
 4:[null,{crouch:8,bow:-.05,hx:4,nod:-.1,tw:.4,mN:[10,-14]},{crouch:20,bow:.05,hx:6,nod:-.06,tw:.5,mN:[40,-34],mF:[22,8],pasF:12}],
 5:[null,{crouch:7,bow:.05,hx:4,nod:.04,mN:[12,-6],mF:[6,20]},{crouch:15,bow:.1,hx:7,nod:-.12,mN:[8,8],mF:[14,34],pas:-3,pasF:7}]};
const PB=(o,k,t)=>{const f=fin(),n=f?nr(k):nb(k),g=f?1-sm((t-S.koT)/.7):1;if(!n||!PO[k]||g<=0)return o;const u=S.ph===1&&S.ble?t-S.ble[n-1]-ret(k):9,e=sm((u-.3)/1.1),A=PO[k][n-1]||{},B=PO[k][n],R=Object.assign({},o),occ=1-.6*Math.max(cl((o.raise||0)*2),cl((o.reach||0)*2)),z=u>2?0:Math.exp(-u*3)*Math.sin(u*40);
  for(const q of['crouch','bow','hx','nod','tw','pas','pasF'])R[q]=(o[q]||0)+g*mix(A[q]||0,B[q]||0,e)*(q[0]==='p'?1:occ);for(const q of['mN','mF']){const a=A[q]||[0,0],b=B[q]||[0,0];R[q]=[g*mix(a[0],b[0],e)*occ,g*mix(a[1],b[1],e)*occ]}
  R.hx+=2.4*z;R.nod+=.05*z;R.gon=(o.gon||0)+(n>1?1.1:.5)*Math.sin(t*(n>1?3.4:2.7)+k);R.rac=(o.rac||0)+.05*z;return R};
/* la canne : le bout de sa propre crosse, ramassé */
const canne=(c,k,n,h,an)=>{if(k!==5||n<2)return;const l=Math.min(74,Math.max(44,-h[1]+15));c.save();c.translate(h[0]-3,h[1]);const p=new Path2D();rubanP(p,cr([[9,-15],[1,-17],[-3,-8],[1,l*.35],[-3,l*.7],[-1,l-13]],8),9,5,.09);c.fillStyle=mx(BOIS[2]);c.fill(p);c.lineWidth=1.2;c.strokeStyle=mx(BOIS[0]);c.stroke(p);trait(c,'M-1 -10 C3 '+l*.3+' -4 '+l*.6+' -2 '+(l-16),BOIS[3],1.8,.9);trait(c,'M3 -10 C6 '+l*.3+' 0 '+l*.6+' 1.4 '+(l-16),RIM,1,.5);pol(c,[[5,-18],[10,-22],[12,-15],[16,-14],[10,-10]],FR[1]);c.restore()};
/* ce qui reste du gantelet : un anneau d'écorce éclaté au coude */
const reste=(c,LA)=>{const n=LA.length,a=LA[Math.round(n*.5)],b=LA[Math.round(n*.62)],d=dirM(a,b),R=(x,y)=>[a[0]+d[0]*x-d[1]*y,a[1]+d[1]*x+d[0]*y];pol(c,[R(-5,-9),R(5,-12),R(12,-9),R(8,-4),R(16,-1),R(9,3),R(13,8),R(3,11),R(-5,8)],mx(BOIS[2]));traj(c,[R(12,-9),R(8,-4),R(16,-1),R(9,3),R(13,8)]);c.strokeStyle=mx(FR[1]);c.lineWidth=2.2;c.stroke();traj(c,[R(-3,-10),R(5,-12),R(12,-9)]);c.strokeStyle=mx(BOIS[3]);c.lineWidth=1.3;c.stroke()};
/* goutte de sève */
const goutte=(c,x,y,t,f,h)=>{const u=((t*.5+f)%1),r=u<.45?u/.45:1,yy=y+(u<.45?r*4:4+Math.pow((u-.45)/.55,2)*h),A=c.globalAlpha;c.globalAlpha=A*(u>.85?(1-u)/.15:1);c.fillStyle='#8fa63c';c.beginPath();c.moveTo(x,yy-5*r);c.quadraticCurveTo(x+2.6*r,yy+1,x,yy+2.6*r);c.quadraticCurveTo(x-2.6*r,yy+1,x,yy-5*r);c.fill();c.globalAlpha=A};
/* ---- le choc : [personne, morceau, départ (repère du buste), vitesse, tour] ---- */
const JET=[[[3,'R.3.1.0',[48,-168],[150,-250],3.4],[3,'p3',[50,-84],[210,-300],-7],[3,'q3',[36,-104],[110,-400],8],[3,'c3',[-10,-190],[-60,-330],-9],[4,'p4',[52,-90],[190,-280],7],[4,'q4',[34,-104],[60,-380],-8],[4,'c3',[-40,-150],[-110,-290],8],[5,'q4',[46,-60],[150,-260],-8]],
 [[3,'R.3.0.0',[70,-120],[210,-260],-3.8],[3,'R.3.2.0',[4,-150],[-150,-330],4.2],[3,'p3',[36,-84],[240,-250],8],[3,'q3',[20,-60],[-120,-300],-9],[3,'q3',[40,-104],[90,-430],7],[3,'c3',[-24,-190],[-170,-290],10],[3,'c3',[-10,-190],[-40,-420],-8],[3,'j3',[-6,-150],[-90,-240],7],
  [4,'R.4.0.0',[84,-90],[190,-240],3.6],[4,'R.4.1.0',[80,-120],[130,-170],2.4],[4,'R.4.2.0',[52,-150],[90,-360],-4],[4,'ma',[-70,-50],[-150,-250],-6],[4,'p4',[44,-84],[230,-280],8],[5,'R.5.0.0',[60,-150],[170,-290],4],[5,'q4',[44,-90],[200,-240],-8],[5,'p4',[40,-70],[90,-360],7]]];
const choc=(t,pos,q9)=>{if(S.ph!==1||!S.ble)return;const g=950,c=X;S.ble.forEach((a0,n)=>{if(a0==null)return;for(const k of q9){const u=t-a0-ret(k,n);if(u<0||u>4.6)continue;const [bx,by,s,q]=pos(k,a0+ret(k,n)),sol=by+8;
   eclats(c,bx+30*s,by-150*s,u,n?16:12,[FR[2],FR[1],'#7d5d31','#3f301e','#b9cf5a'],n?300:240,40+k*9+n,sol,700);
   JET[n].forEach(([kk,b,o,v,r2],i)=>{if(kk!==k||b[0]==='R'&&a0>=S.koT&&fin())return;const w=q.L(o),p=[bx+w[0]*s,by+w[1]*s],pl=b[0]==='R'?6:9,s0=sol+(i*7)%13,h=s0-pl*s-p[1],t1=(-v[1]+Math.sqrt(v[1]*v[1]+2*g*Math.max(1,h)))/g,vb=(v[1]+g*t1)*.26,t2=2*vb/g,al=1-cl((u-3.6)/.9);if(al<=0)return;let x,y,a;
     if(u<t1){x=p[0]+v[0]*u;y=p[1]+v[1]*u+.5*g*u*u;a=r2*u}else{const z=Math.min(u-t1,t2),r=r2*t1,m=b[0]==='R'?(()=>{const [,A,I]=b.split('.'),P=N9[A].rac[I],Z=RC[A][I][0],e=P.p[P.p.length-1];return -Math.atan2(e[1]-Z[3][1],e[0]-Z[3][0])})():b==='c3'?1.25:0,f=m+Math.round((r-m)/Math.PI)*Math.PI+(i%2?.1:-.08);x=p[0]+v[0]*t1+v[0]*.32*z;y=s0-pl*s-(vb*z-.5*g*z*z);a=mix(r,f,sm(z/t2))}
     c.save();c.globalAlpha*=al;if(u>=t1){c.fillStyle='rgba(1,4,6,.5)';c.beginPath();c.ellipse(x,s0+1,26*s,4,0,0,TA);c.fill()}c.translate(x,y);c.rotate(a);c.scale(s*(b[1]==='3'||b[1]==='4'?b[0]==='c'?1:.82:1),s*(b[1]==='3'||b[1]==='4'?b[0]==='c'?1:.82:1));G=c;RES=Math.min(2.6,Math.ceil(ctxMain.canvas.width/W*s*4)/4);bit(c,b);c.restore()})}})};
/* cuisson d'avance des morceaux de la personne k, à la taille s de sa place */
const cuire=(k,s)=>{G=X;RES=Math.min(2.6,Math.ceil(ctxMain.canvas.width/W*s*4)/4);for(const J of JET)for(const z of J)if(z[0]===k)bit(X,z[1])};
return{nb,nr,cuire,torse,tete,rx,rR,bout,pend,PB,canne,reste,goutte,choc,CH}})();
const res=new Map();
function finesse(id,o){const m=G.getTransform(),mx0=LB.lowMem?1.5:2.6;let r=Math.min(mx0,o.res||Math.hypot(m.a,m.b)/(ZG*ZE)),p=res.get(id);if(p&&r<=p*1.12&&r>=p*.55)return p;r=Math.min(mx0,Math.ceil(r*4)/4);if(!LB.prep.actif())res.set(id,r);return r}
/* point d'attache dans le dos, à la ceinture, dans le repère de la figure (miroir compris) */
function ceinture(o,t){const k=o.k%9,q=sq(k,o,t==null?o.t:t),D=N9[k],p=q.L([25*D.w,D.taille-2]);return[o.mir?-p[0]:p[0],p[1]]}
/* o.mir : tourné vers la droite, la lune reste à droite ; o.anc : l'origine est la ceinture (ceinture()) au lieu du sol */
function egare(o){if(!o.mir&&!o.anc)return corps(o);X.save();if(o.anc){const p=ceinture(o);X.translate(-p[0],-p[1])}if(o.mir){X.scale(-1,1);MI=-1}try{return corps(o)}finally{MI=1;X.restore()}}
/* encolure : le col déchiré passe devant le pied du cou, une ombre dessous ; il prend la couleur de ce qui couvre l'épaule */
function dCol(k){const D=N9[k],w=D.w,t=D.plaque,P=t==='chale'?DRAP.rouille:t==='poncho'?DRAP.lin:t==='manteau'?['#120d09','#231910','#3a2a1b','#5e472e']:DRAP[D.drap],b=9-D.cou*.2;return c=>{const X=x=>x*w;
  plein(c,'M'+X(-27)+' -103 C'+X(-20)+' -96 '+X(-2)+' -92 '+X(7)+' -100 L'+X(9)+' -95 C'+X(4)+' '+(-80+b*.2)+' '+X(-18)+' -80 '+X(-29)+' -94Z','#050402',.55);
  vol(c,'M'+X(-29)+' -99 C'+X(-21)+' -88 '+X(-3)+' -84 '+X(7)+' -97 C'+X(11)+' -98 '+X(13)+' -93 '+X(10)+' -88 L'+X(7)+' -81 L'+X(3)+' -83 L'+X(-2)+' -75 L'+X(-7)+' -78 L'+X(-12)+' -71 L'+X(-16)+' -77 L'+X(-22)+' -75 L'+X(-24)+' -83 C'+X(-31)+' -86 '+X(-33)+' -94 '+X(-29)+' -99Z',P,{s:5,l:3.4,r:1.3,ra:.4,wa:.5,det:c=>{trait(c,'M'+X(-27)+' -94 C'+X(-19)+' -84 '+X(-1)+' -80 '+X(10)+' -92',P[0],1.3,.65);trait(c,'M'+X(-28)+' -97.5 C'+X(-20)+' -87 '+X(-2)+' -83 '+X(8)+' -95.5',_m(P[3],'#fff0c8',.3),1,.75)}})}}
/* écharpe : elle fait le tour du cou et passe sous le menton. Elle se pose sur l'épaule, mais la tête et la mâchoire restent devant elle (sorties du tracé), gueule ouverte comprise */
let PHT=null;
function horsTete(c,q,hr,hs,jw){if(!PHT)PHT=[new Path2D(TETE),new Path2D(MACH)];const m=new DOMMatrix().translate(q.H[0],q.H[1]).rotate(hr*180/Math.PI).scale(hs),g=m.translate(3,-5).rotate(-jw*.62*180/Math.PI).translate(-3,5),b=new Path2D(),W=(M,x,y)=>[M.a*x+M.c*y+M.e,M.b*x+M.d*y+M.f];
  [[-29,-7],[9,-9]].forEach((p,i)=>{const w=W(m,...p);i?b.lineTo(...w):b.moveTo(...w)});[[5,-2],[-1,7],[-27,8]].forEach(p=>b.lineTo(...W(g,...p)));b.closePath();
  for(const [P,M]of[[PHT[0],m],[PHT[1],g],[b,null]]){const z=new Path2D();z.rect(-400,-500,800,700);z.addPath(P,M||undefined);c.clip(z,'evenodd')}}
function echarpe(c,q,k,t,vent,rg,g,vl,D,hr,hs,jw){const P=DRAP.canard,f=q.an*.75+.2,O=[q.N[0]-3,q.N[1]+10],nd=rot([20,13],f),a=[O[0]+nd[0]*g,O[1]+nd[1]*g],sol=-3;c.save();horsTete(c,q,hr,hs,jw);
  pan(c,[a[0]+4,a[1]+3],56*g,vent*1.8+9+rg*8,t,8,15,2,[P[0],P[0],P[1],P[2]],sol);pan(c,[a[0]-2,a[1]+4],44*g,vent*1.5+1+rg*5,t,8,15,0,P,sol);
  c.save();c.translate(O[0],O[1]);c.rotate(f);if(vl)cran((q.an+D.lean)*.7);c.scale(mix(.2,1,g),mix(.2,1,g));
  /* tour du fond : l'intérieur, dans l'ombre ; tour de devant : il remonte des deux côtés derrière la tête */
  pose('S'+k,[-56,-56,106,96],c=>{vol(c,'M-30 -26 C-28 -12 -14 -4 2 -6 C16 -8 24 -16 28 -28 C34 -28 37 -20 35 -13 C24 4 -4 10 -22 2 C-34 -4 -38 -16 -36 -26 C-35 -30 -31 -30 -30 -26Z',[P[0],P[0],P[1],P[2]],{s:6,l:3,r:1.3,ra:.5});
    vol(c,'M-37 -20 C-34 -4 -18 4 -2 3 C14 2 26 -6 34 -17 C39 -14 40 -5 36 1 C26 15 6 20 -10 18 C-28 16 -42 4 -44 -14 C-44 -22 -39 -26 -37 -20Z',P,{s:8,l:4.5,r:1.6,det:c=>{for(const [d,w,a]of[['M-40 -14 C-36 2 -18 10 -2 9 C16 8 28 0 37 -10',1.6,.75],['M-36 2 C-26 12 -8 15 6 14 C18 13 27 9 33 3',1.2,.6],['M-20 5 C-18 10 -14 14 -8 17',1.1,.5]])trait(c,d,P[0],w,a);trait(c,'M-39 -17 C-35 -1 -18 7 -2 6 C15 5 28 -3 36 -13',_m(P[3],'#fff0c8',.25),1,.7);trait(c,'M-32 6 C-20 14 -6 16 8 15',P[3],.9,.6)}});
    vol(c,'M13 4 C18 -1 28 1 30 9 C31 17 24 23 17 21 C10 19 8 9 13 4Z',P,{s:5,l:3,r:1.4,det:c=>{trait(c,'M15 6 C19 10 20 15 19 20',P[0],1.3,.8);trait(c,'M22 4 C25 8 26 13 24 18',P[0],1.1,.7)}})});LT=0;c.restore();c.restore()}
/* le couvre-chef du villageois sur la tête de l'égaré : sa place et sa pente ; il glisse vers la nuque avant de tomber (HT : début du glissé, lâcher) */
const HT=[.12,.36];
function hatM(q,k,mo,hr){const hs=1.17*N9[k].tete*mix(.8,1,q.ma),w=sm((mo-HT[0])/(HT[1]-HT[0])),p=rot([(-2+15*w*w)*hs,(-3-7*w+5*w*w)*hs],hr);return[q.H[0]+p[0],q.H[1]+p[1],hr+.95*w*w]}
/* chapeau : il tient jusqu'au lâcher (la chute est jouée par l'arrivée) ; capuchon et fichu : ils glissent sur la nuque, se tassent en col baissé et l'écorce les recouvre */
function coiffeV(c,q,k,mo,hr,o,D){if(!o.hk||!EG.coiffe)return;const mou=k%3!==2;if(mo>=(mou?.74:HT[1]))return;const h=hatM(q,k,mo,hr);let x=h[0],y=h[1],a=h[2],sx=1,sy=1;
  if(mou){const w=sm((mo-HT[0]-.03)/.24),f=sm((mo-.46)/.28),n=rot([13,2],q.an),b=hatM(q,k,0,hr);x=mix(b[0],q.N[0]+n[0],w);y=mix(b[1],q.N[1]+n[1],w)-5*Math.sin(Math.PI*w);a=mix(b[2],q.an+1.02,w);sx=mix(1,.86,w)*(1-.6*f);sy=mix(1,.62,w)*(1-.45*f)}
  c.save();c.translate(x,y);c.rotate(a);c.scale(o.hk*sx,o.hk*sy);if(o.hM)o.hM.m=c.getTransform();else EG.coiffe(k,D.drap);c.restore()}
function corps(o){G=X;if(o.t!==FT&&!LB.prep.actif()){FT=o.t;BN=0}const k=o.k%9,id=o.id==null?'p'+k:o.id;RES=finesse(id,o);const D=N9[k],NB=o.nb!=null?o.nb:k>2&&k<6?EB.nb(k):0,NR=o.nb!=null?o.nb:EB.nr(k,NB),P=DRAP[D.drap],SK=PEAU[D.peau],t=o.t,rg=o.rage||0,b=o.beat||0,mo=o.mo==null?1:o.mo,q=sq(k,o,t),s=ress(id,t,q),c=G,ma=q.ma,
    pousse=(a,z)=>Math.max(.001,sm((mo-a)/(z-a))),gPl=pousse(.34,.66),gPlaie=pousse(.46,.72),gTet=pousse(.2,.62),spk=o.spk==null?1:o.spk,lie=o.lie||0,L=q.L;
  const bat=.6+.4*b,vent=s.a;
  /* son propre buste et sa tête cachent aussi le pied des racines, l'épaule et le bras du fond */
  const OC0=OC,PL=!q.vol&&mo>=1?plein2(o,q):null;if(PL)OC=(OC0||[]).concat(PL);
  /* ---- plan arrière : bras du fond, jambe du fond, racines ---- */
  const LF=ligne(q.sf,q.ef,q.hf,.34),df=dirM(q.ef,q.hf),mus=D.massue&&mo>.6&&NB<2;
  membre(c,LF,mus?MASSUE:u=>{const w=BRAS(u);return[w[0]*.92*mix(.7,1,ma),w[1]*.92*mix(.7,1,ma)]},mus?BOIS:SK,{f:1,r:1.5,i0:4});
  if(mus){/* la massue : poing de racines nouées */const h=q.hf;c.fillStyle=mx(BOIS[1]);c.beginPath();const p=new Path2D();for(let i=0;i<5;i++){const a=Math.atan2(df[1],df[0])-1.1+i*.55;rubanP(p,[[h[0],h[1]],[h[0]+Math.cos(a)*15,h[1]+Math.sin(a)*15],[h[0]+Math.cos(a+.3)*30,h[1]+Math.sin(a+.3)*30]],15,2)}c.fill(p);c.save();c.globalAlpha*=.4;c.strokeStyle=mx(RIM);c.lineWidth=1.1;c.stroke(p);c.restore();c.fill(p)}
  else main(c,[q.hf[0]+df[0]*4,q.hf[1]+df[1]*4],Math.atan2(df[1],df[0])+.1,D.main*.8*mix(.42,1,gTet),SK,q.ou,q.serre+.1,1,t*1.2+k);
  {const LM=partL(LF,.56);membre(c,LM,MANCHE,P,{f:1,r:1.4});lambeaux(c,LM,MANCHE,P,k+2,t,1,vent)}
  /* jambe : seul ce qui dépasse de l'ourlet se voit */
  const yT=mix(-5,D.our,ma)-D.dech*.4-16,sousT=L=>{if(q.vol||mo<1)return 0;let i=0;while(i<L.length-2&&L[i+1][1]<yT)i++;return i};
  const LJ2=ligne(q.hk,q.g2,q.a2,.3);/* o.sj : sans la jambe du fond ; o.sv : en rage, la sève dans une racine du dos sur deux (masse du chef, P2) */if(!o.sj)membre(c,LJ2,JAMBE,BOIS,{f:1,r:1.1,i0:sousT(LJ2)});c.save();if(q.vol){c.translate(q.a2[0],q.a2[1]);c.rotate(q.pr2);c.translate(-1,14);cran(q.pr2)}else c.translate(q.f2[0],q.f2[1]-q.levF);c.scale(mix(.55,1,ma),mix(.7,1,ma));pose('F'+k,[-60,-50,110,80],dPied(1));LT=0;c.restore();
  /* doublure du vêtement, vue entre les jambes */
  const lon=mix(-5,D.our,ma),tA=L([(-28*D.w-D.ventre*.55)*q.ech,(D.taille+3)*q.ech]),tB=L([33*D.w*q.ech,(D.taille+1)*q.ech]),la=D.larg*mix(.72,1,ma),hx0=Math.min(mix(tA[0],q.f1[0],.3)-13*la+(1-ma)*6,mix(tA[0]-6,q.g1[0]-9,ma)),hx1=mix(tB[0],q.f2[0],.3)+16*la-(1-ma)*6,yS=Math.min(-3,lon+(o.crouch||0)*.55),tC=[(tA[0]+tB[0])/2,(tA[1]+tB[1])/2],vl=q.vol,lg=D.our-D.hip-D.taille-6,
    X0=mix(hx0-tC[0],-18*D.w*la,vl),X1=mix(hx1-tC[0],18*D.w*la,vl),yO=mix(yS-tC[1],lg,vl),hW=vl?(x,y)=>{const p=rot([x,y],q.hd);const Y=Math.min(tC[1]+p[1],3+240*(1-cl(q.vC+q.vD)));return[tC[0]+p[0],Y<0?Y*(1-.3*sm(q.vC)):Y]}:(x,y)=>[tC[0]+x,tC[1]+y];
  c.fillStyle=mx(P[0]);c.beginPath();c.moveTo(tA[0]+4,tA[1]);{const a=hW(X0+6+vent*.8,yO-6),b=hW(mix(X0,X1,.5)+vent,yO-17),e=hW(X1-5+vent*.9-22*q.vC,yO-7);c.lineTo(a[0],a[1]);c.quadraticCurveTo(b[0],b[1],e[0],e[1])}c.lineTo(tB[0]-2,tB[1]);c.closePath();c.fill();
  /* racines du dos : chacune tourne sur son pied, avec un retard ; en rage elles se hérissent */
  c.save();c.translate(q.P[0],q.P[1]);c.rotate(q.an);
  if(o.vrac&&mo<.74){const v=1-sm((mo-.5)/.22);c.save();c.translate(15,-70*q.ech);c.rotate(D.lean*ma);c.scale(o.hk*v,o.hk*v);VI_RAC(c,1,t);c.restore()}const R=D.rac;
  for(let i=0;i<R.length;i++){const r=R[i],g=pousse(.5+i*.05,.82+i*.04)*spk*(1+.1*rg);if(mo<.5)break;const x=EB.rx(k,i,NR),[bx,dr,vn]=racine(k,i,x),sw=Math.sin(t*(.8+.13*i)+k+i*1.4)*.018+s.a*.0042*(1+i*.25)+q.rac*(i%2?1:.6)+(o.rac||0)*(i%2?1.2:.7)+rg*((i-(R.length-1)/2)*-.07+Math.sin(t*23+i*2)*.008),tw=q.tw;if(vl)cran(q.an+D.lean+sw);
    c.save();c.translate(r.b[0]+5*tw,(r.b[1]-q.gon*1.2));c.rotate(sw);c.scale(g,g);if(o.cas&&o.cas[i]&&!x)FIN1.souche(c,k,i,dr,bx);else pose('R'+k+'.'+i+x,bx,dr);if(rg>.03&&!(o.sv&&i%2)){const a=c.globalAlpha;c.globalAlpha=a*rg*bat;pose('V'+k+'.'+i+x,bx,vn);c.globalAlpha=a}LT=0;if(NR)EB.pend(c,k,i,NR,q.an+sw,s,t);c.restore();
    if(D.mousse&&mo>=.9){const Q=r.p.map(p=>vl?rot(p,sw):p),mP=(x,y,l,sx,t,w,_,ph)=>{c.save();c.translate(x,y);if(vl)c.rotate(-q.an-D.lean);feuil(c,[0,0],l,sx,t,w,ph);c.restore()};c.fillStyle=mx('#33401f');c.beginPath();for(const [j,l]of[[1,30],[2,40],[3,22]]){const p0=Q[j];mP(r.b[0]+p0[0]-2,r.b[1]+p0[1]-5,(l+5)*(o.cas&&o.cas[i]?.01:spk),-s.a*.8+2,t,6.5,1.5,i+j*2)}c.fill();c.fillStyle=mx('#566b34');c.beginPath();for(const [j,l]of[[1,20],[2,28]]){const p0=Q[j];mP(r.b[0]+p0[0]-3,r.b[1]+p0[1]-4,l*(o.cas&&o.cas[i]?.01:spk),-s.a*.8,t,3.2,1,i+j*2)}c.fill()}}
  if(D.fagot&&mo>.6){c.save();c.translate(28,-76);c.rotate(s.a*.004);pose('G',[-24,-20,60,44],c=>vol(c,'M-13 -4 C0 -10 20 -8 27 2 L25 11 C16 2 0 0 -14 6Z',['#160d06','#2d1e10','#5a4426','#8f7040'],{s:4,l:2,r:1.4}));c.restore()}
  c.restore();
  /* ---- jambe de devant, puis le vêtement ---- */
  const LJ=ligne(q.hj,q.g1,q.a1,.3);membre(c,LJ,JAMBE,BOIS,{i0:sousT(LJ),det:(c,A,B)=>{c.strokeStyle=mx(BOIS[0]);c.lineWidth=1.5;c.lineCap='round';c.beginPath();for(const z of[.36,.62]){for(let i=8;i<15;i++){const x=mix(A[i][0],B[i][0],z),y=mix(A[i][1],B[i][1],z);i===8?c.moveTo(x,y):c.lineTo(x,y)}}c.stroke()}});
  c.save();if(q.vol){c.translate(q.a1[0],q.a1[1]);c.rotate(q.pr1);c.translate(-1,14);cran(q.pr1)}else c.translate(q.f1[0],q.f1[1]-q.lev);if(q.pl)c.rotate(q.pl*.03);c.scale(mix(.55,1,ma),mix(.7,1,ma));pose('P'+k,[-60,-50,110,80],dPied(0));LT=0;c.restore();
  const J={k,A:tA,B:tB,y:yO,x0:X0,x1:X1,W:hW,hd:q.hd*vl,ge:sm((cl((o.crouch||0)/(-D.hip-37))-.35)/.65)*(1-vl),co:sm(q.vC),n:D.larg>1.2?16:14,sx:vent*1.15+Math.sin(t*1.2+k)*1.4,v:Math.min(2,Math.abs(s.va)*.004),P,dech:mix(1.5,D.dech*(1-.25*NB),sm((mo-.3)/.4))};jupe(c,J,t);
  OC=OC0;
  /* ---- buste ---- */
  c.save();c.translate(q.P[0],q.P[1]);c.rotate(q.an);if(vl)cran(q.an+D.lean);c.scale(q.ech,q.ech*(1+q.gon*.0045));
  /* au repos, buste, plaie, ceinture et plaque ne font qu'une pièce (une seule pose) ; ils ne se séparent que quand les épaules tournent */
  const atw=Math.abs(q.tw),un=mo>=1&&(NB>0||atw<.03),gs=sm(atw/.25),plaie=D.plaque!=='chale'&&D.plaque!=='poncho';
  if(un)pose('U'+k+(NB?'_b'+NB:''),[-90,-150,190,180],c=>{dTronc(k)(c);if(plaie){c.save();c.translate((D.creux?-10:-9)*D.w,-60);dPlaie(k)(c);c.restore()}c.save();c.translate(0,D.taille);dCeinture(k)(c);c.restore();dPlaque(k)(c);if(NB)EB.torse(k,NB)(c)});else pose('T'+k,[-80,-150,170,180],dTronc(k));
  if(plaie&&mo>.44){c.save();c.translate((D.creux?-10:-9)*D.w-3*q.tw,-60);c.scale(gPlaie*(1+q.gon*.012*gs),gPlaie);if(!un)pose('D'+k,[-34,-42,64,80],dPlaie(k));
    const a=c.globalAlpha,v=cl((D.creux?.55+.3*Math.sin(t*2.6):.25)+.7*rg*bat);c.globalAlpha=a*v;surPlaie(c,k);pose('DV'+(D.creux?1:0),[-30,-30,50,64],c=>{const g=D.creux?1.35:1;c.scale(g,g);for(const [w,col]of[[4.4,'#26380f'],[2.4,SEVE],[.9,'#f2ffc4']])trait(c,'M-3 -14 C-7 -6 1 0 -4 8 C-5 11 -4 13 -4 15 M-3 -4 C1 -5 3 -8 5 -7',col,w)});c.globalAlpha=a;c.restore()}
  if(!un){c.save();c.translate(-1*q.tw,D.taille);pose('C'+k,[-70,-30,140,80],dCeinture(k));c.restore()}
  if(mo>.36&&!un){c.save();c.translate(24-q.tw*3,-80);c.scale(gPl,gPl);c.translate(-24,80-q.gon*1.3*gs);pose('E'+k,[-60,-150,150,140],dPlaque(k));c.restore()}
  LT=0;c.restore();
  /* ---- cou, tête ---- */
  const LN=cr([[q.N[0]+6,q.N[1]+10],[mix(q.N[0],q.H[0],.5)+2,mix(q.N[1],q.H[1],.5)-1-D.cou*.2],[q.H[0]+3,q.H[1]-3]],5);
  membre(c,LN,u=>{const w=mix(15,10.5,u)*mix(.62,1,ma);return[w,w]},SK,{r:1.2,det:(c,A,B)=>{c.strokeStyle=mx(SK[0]);c.lineWidth=1.8;c.globalAlpha*=.8;c.beginPath();for(const z of[.35,.68])for(let i=1;i<10;i++){const x=mix(A[i][0],B[i][0],z),y=mix(A[i][1],B[i][1],z);i===1?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()}});
  c.save();c.translate(q.P[0],q.P[1]);c.rotate(q.an);if(vl)cran(q.an+D.lean);c.scale(q.ech,q.ech*(1+q.gon*.0045));pose('O'+k,[-60,-130,120,70],dCol(k));LT=0;c.restore();
  const hs=1.17*D.tete*mix(.8,1,ma),CO=COIF[D.coif],hr0=-(q.hr*1)-D.lean*.5-(o.bow||0)*.45+s.b,hr=vl?mix(hr0,q.hrW+s.b,vl):hr0;
  /* un capuchon qui a glissé passe derrière la tête */const cou=k%3!==2&&mo>mix(HT[0],HT[1],.62);if(cou)coiffeV(c,q,k,mo,hr,o,D);
  c.save();c.translate(q.H[0],q.H[1]);c.rotate(hr);if(vl)cran(hr+D.hr+.1+D.lean*.5);c.scale(hs,hs);
  if(CO[0]&&mo>.3){if(PL)OC=(OC0||[]).concat([PL[1]]);c.save();c.rotate(-s.b*.8+s.a*.006);c.scale(gTet,gTet);pose('Z'+k,[-60,-90,130,150],CO[0]);c.restore();OC=OC0}
  /* nuque : mèches */
  if(D.coif!=='voile'&&mo>.5){c.fillStyle=mx(BOIS[1]);c.beginPath();for(let i=0;i<4;i++)meche(c,[6+i*4,-6+i*-3],(17+RN(k*3+i)*13)*gTet,s.a*-.5,t,5.5,1,i*1.4+k,3);c.fill()}
  const jw=cl(mix(.16,1,cl((o.mouth==null?.2:o.mouth)+q.mo))+.14*rg*b+(lie?-.1:0),0,1.1)*mix(.2,1,gTet);
  c.save();c.translate(3,-5);c.fillStyle='#060302';c.beginPath();c.moveTo(-31,2);c.lineTo(-6,-1);c.lineTo(1,3);const cj=Math.cos(-jw*.62),sj=Math.sin(-jw*.62),pj=(x,y)=>c.lineTo(x*cj-y*sj,x*sj+y*cj);pj(-6,9);pj(-28,12);c.closePath();c.fill();c.rotate(-jw*.62);c.translate(-3,5);pose('J'+k,[-50,-30,80,60],dMach(k));c.restore();
  const tun=mo>=1&&!!CO[1]&&D.coif!=='chapeau';pose((tun?'K':'H')+k+(NB?'_b'+NB:''),tun?[-70,-100,150,150]:[-56,-70,96,96],c=>{dCrane(k)(c);if(tun)CO[1](c);if(NB)EB.tete(k,NB)(c)});
  const ey=(o.eyes==null?1:o.eyes)*pousse(.78,1),cli=lie?1:(()=>{const u=(t*.23+k*.37)%1;return u<.028?Math.abs(1-u/.014):1})(),eg=(.78+.22*rg)*ey;
  oeil(-12.4,-22,5.2+rg*.8,3.1+rg*.6,eg,rg,cli*(.35+.65*cl(ey)));oeil(-27.2,-23,2.2,2.5+rg*.4,eg*.92,rg,cli*(.35+.65*cl(ey)));
  if(o.dort>.01)FIN1.paup(c,k,o.dort,mx);if(CO[1]&&!tun){c.save();const cg=gTet,cp=D.coif==='capuche'||D.coif==='pointue'||D.coif==='fichu'?[18,2]:[0,-38];if(D.coif==='chapeau')c.rotate(s.b*-.35);if(cg<1){c.translate(...cp);c.scale(Math.max(.02,cg),Math.max(.02,cg));c.translate(-cp[0],-cp[1])}if(cg>.02)pose('Y'+k,[-70,-100,150,150],CO[1]);c.restore()}
  LT=0;c.restore();
  if(!cou)coiffeV(c,q,k,mo,hr,o,D);
  if(D.coif==='fichu'&&mo>.62){const n=[q.H[0]+4,q.H[1]+9];c.fillStyle=mx(DRAP.ardoise[1]);c.beginPath();meche(c,[n[0]+1,n[1]],19,vent*.8,t,8,6,1,4);meche(c,[n[0]-6,n[1]+1],16,vent*.8,t,8,6,2,-3);c.fill();el(n[0]-3,n[1],5,4,DRAP.ardoise[2])}
  /* ---- bras de devant : une seule ligne de l'épaule au poignet, manche déchirée, main ---- */
  {const LO=ligne(q.sn,q.en,q.hn,.34).slice(0,11).map(p=>[p[0]+5,p[1]+5]),[A,B]=bords(LO,u=>{const w=MANCHE(u*.6);return[w[0]*.9,w[1]]});c.fillStyle='rgba(6,5,3,'+.34*(1-cl((o.raise||0)*3))*(1-cl((o.reach||0)*3))+')';c.beginPath();suite(c,A,true);suite(c,B.reverse(),false);c.closePath();c.fill()}
  const LA=ligne(q.sn,q.en,q.hn,.34),da=dirM(q.en,q.hn),gB=mix(.68,1,ma);
  membre(c,LA,u=>{const w=BRAS(u);return[w[0]*gB,w[1]*gB]},SK,{i0:4,det:(c,A,B)=>{c.save();c.globalAlpha*=.75;c.strokeStyle=mx(SK[0]);c.lineWidth=1.5;c.lineCap='round';c.beginPath();for(const z of[.38,.66])for(let i=9;i<15;i++){const x=mix(A[i][0],B[i][0],z),y=mix(A[i][1],B[i][1],z);i===9?c.moveTo(x,y):c.lineTo(x,y)}c.stroke();c.restore()}});
  /* gantelet d'écorce qui gagne l'avant-bras */
  if(NB>1)EB.reste(c,LA);if(gPl>.05&&NB<2){const n=LA.length,LG=LA.slice(Math.round(n*.52),Math.round(n*(.52+.38*gPl))+1);if(LG.length>2)membre(c,LG,prof([[0,1.5,9],[.22,10.5,12],[.55,12.5,9.5],[.82,9,9.5],[1,8,1.5]]),BOIS,{r:2,det:(c,A,B)=>{c.strokeStyle=mx(BOIS[0]);c.lineWidth=1.5;c.lineCap='round';c.beginPath();for(const z of[.36,.68])for(let i=1;i<A.length-1;i++){const x=mix(A[i][0],B[i][0],z),y=mix(A[i][1],B[i][1],z);i===1?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()}})}
  if(rg>.03){c.save();c.globalAlpha*=rg*bat;seve(c,LA,u=>{const w=BRAS(u);return(w[0]+w[1])*gB},[[.42,.56,-.1],[.62,.74,.12],[.8,.9,-.04]],k,SK,mx);c.restore()}
  EB.canne(c,k,NB,[q.hn[0]+da[0]*12,q.hn[1]+da[1]*12]);main(c,[q.hn[0]+da[0]*4,q.hn[1]+da[1]*4],Math.atan2(da[1],da[0])-.05,D.main*mix(.42,1,gTet),SK,q.ou,q.serre,0,t*1.4+k);
  {const LM=partL(LA,mix(.86,.56,sm((mo-.25)/.4)));membre(c,LM,MANCHE,P,{r:2,det:(c,A,B)=>{const n=A.length,g0=c.globalAlpha;if(HZ>.1)return;c.lineCap='round';for(const [z,i0,i1,col,al,w]of[[.26,1,5,_m(P[3],'#fff0c8',.25),.6,.9],[.5,1,6,P[0],.6,1.3]]){c.globalAlpha=g0*al;c.strokeStyle=mx(col);c.lineWidth=w;c.beginPath();for(let i=i0;i<=Math.min(n-1,i1);i++){const x=mix(A[i][0],B[i][0],z),y=mix(A[i][1],B[i][1],z);i===i0?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()}}});lambeaux(c,LM,MANCHE,P,k,t,0,vent)}
  if(D.plaque==='chale'||D.plaque==='poncho'||D.plaque==='manteau'){/* le bord du châle retombe sur l'épaule */const a=q.sn;c.save();c.translate(a[0],a[1]);c.rotate(q.an*.5);if(vl)cran((q.an+D.lean)*.5);const PP=D.plaque==='chale'?DRAP.rouille:D.plaque==='poncho'?DRAP.lin:['#120d09','#231910','#3a2a1b','#5e472e'];pose('B'+k,[-40,-40,80,80],c=>{vol(c,'M-15 -3 C-9 -14 8 -21 30 -23 C39 -18 40 -4 36 6 L28 1 L22 15 L14 5 L6 20 L0 8 L-8 17 L-11 7 L-18 10 C-20 5 -19 1 -15 -3Z',PP,{s:9,l:5,r:1.9,det:c=>{trait(c,'M-4 -18 C-6 -6 -4 4 -3 12',PP[0],1.8,.6);trait(c,'M8 -17 C9 -6 9 2 8 11',PP[0],1.8,.6)}});/* le bord du dos se fond dans l'étoffe : une seule pièce, pas un carreau posé */const g=c.createLinearGradient(2,0,25,-3);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'#000');c.globalCompositeOperation='destination-out';c.fillStyle=g;c.fillRect(2,-40,46,80);c.globalCompositeOperation='source-over'});LT=0;c.restore()}
  if(D.echarpe&&mo>.37)echarpe(c,q,k,t,vent,rg,gPl,vl,D,hr,hs,jw);
  return q}
/* surfaces pleines d'un égaré debout, en pixels (le repère de la figure est posé) */
function plein2(o,q0){const k=o.k%9,q=q0||sq(k,o,o.t),D=N9[k],w=D.w,m=X.getTransform(),W=p=>[m.a*p[0]+m.c*p[1]+m.e,m.b*p[0]+m.d*p[1]+m.f],T=[[-20*w,-98],[24*w,-98],[28*w,-2],[-22*w,-2]].map(p=>W(q.L([p[0],p[1]*1]))),
    a=q.L([-29*w-D.ventre*.55,D.taille+7]),b=q.L([33*w,D.taille+5]),la=D.larg,x0=Math.min(mix(a[0],q.f1[0],.3)-13*la,q.g1[0]-9),x1=mix(b[0],q.f2[0],.3)+16*la,y=Math.min(-3,D.our+(o.crouch||0)*.55)-D.dech*.4-5;const hs=1.17*D.tete,hr=-q.hr-D.lean*.5-(o.bow||0)*.45,TT=[[-23,-36],[9,-43],[13,-9],[-10,-5]].map(p=>{const z=rot([p[0]*hs,p[1]*hs],hr);return W([q.H[0]+z[0],q.H[1]+z[1]])}),B1=[q.L([-23*w,-45]),q.L([28*w,-45]),[mix(b[0],x1,.45)-8,mix(b[1],y,.45)],[mix(a[0],x0,.45)+8,mix(a[1],y,.45)]].map(W);return[T,TT,B1,[W([a[0]+6,a[1]]),W([b[0]-6,b[1]]),W([x1-10,y]),W([x0+10,y])]]}
/* morceau de racine tombé, cassure claire en 0 (39-fin-chef.js) */
const MOR={p:[[0,0],[7,-30],[-3,-62],[10,-98]],w:[17,2.5],br:[[.42,1,34,7],[.7,-1,24,5]]};
function morceau(c,i,x,y,a,s){G=c;c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);pose('MO'+(i%2),[-60,-125,120,150],c=>{vol(c,racP(MOR).p,i%2?BOISL:BOIS,{s:5,l:2,r:1.8,ra:.56,wa:.12});fraisE(c,[0,0],[1.2,-6],8.5)});c.restore()}
return{EB,racine,egare,morceau,amorce,HT,hatM,ceinture,plein2,devant:v=>{OC=v},entier:v=>{ENT=v},sq,mainW,N9,DRAP,PEAU,BOIS,BOISL,RIM,SEVE,seve,vol,trait,plein,cuit,bande,cr,rubanP,membre,ligne,plie,main,prof,jupe,mix,sm,cl,puls,dirM,M,faisceau,oeil,ctx:(c,r)=>{G=c;if(r)RES=r},pose}})();
