/* ---------- LB.chaine : la chaîne commune (K6.chaine du C6 fait foi, Kevin 27 déc. 2026 : « y a pleins de chaines moches qui traines ») ----------
   Un maillon de face, un de champ, qui passent l'un dans l'autre ; éclairée d'en haut, sans cerne.
   LB.chaine(T) : la chaîne dans la palette du chapitre, T(rôle, v, a) -> couleur, rôles 'fer', 'rouille', 'ombre', v de 0 (ombre) à 1 (clair).
   LB.chaine.de(base, clair, reflet) : la même, tirée des deux tons d'un endroit (son fer, sa lumière) ; reflet : liseré d'une lumière venue d'en dessous.
   .fil(c,P,s,v,o) le long de points (s demi-longueur d'un maillon ; o.sol ombre au sol, o.pres détail de près, o.reflet) ; .maille(c,x,y,a,s,v,face,pres) un maillon seul ;
   .bz(c,L,s,o) sur une courbe de Bézier ; .attache(c,x,y,s,v) platine rivée et son anneau, à un bout ; .crochet(c,x,y,s,v) croc au bout d'une chaîne qui pend ; .couche(c,x,y,s,v) anneau scellé à plat dans le sol. */
LB.chaine=(()=>{const TAU=Math.PI*2,cl=v=>v<0?0:v>1?1:v,lp=(a,b,u)=>a+(b-a)*u,{rn}=LB.da,
  bz=(r,k)=>{const q=1-k,a=q*q*q,b=3*q*q*k,d=3*q*k*k,e=k*k*k;return[a*r[0][0]+b*r[1][0]+d*r[2][0]+e*r[3][0],a*r[0][1]+b*r[1][1]+d*r[2][1]+e*r[3][1]]};
const forge=T=>{let ref=null;const PI=Math.PI,R=(c,p,w,col)=>{c.lineWidth=w;c.strokeStyle=col;c.stroke(p)};
/* maillon : p son tracé, s sa taille, a son angle dans le monde (la lumière vient d'en haut) */
const ferL=(c,p,w,v,a,al)=>{const ux=-Math.sin(a),uy=-Math.cos(a),t=(k,e,col)=>{c.save();c.translate(ux*w*e,uy*w*e);R(c,p,w*k,col);c.restore()};c.lineCap='round';/* maillon tout petit : trois tons suffisent, le reste ne se voit pas et coûte */if(w<2){t(1.08,-.24,'rgba(7,4,16,'+.4*al+')');t(1,0,T('fer',v*.6));t(.45,.2,T('fer',Math.min(1,v*1.2)));return}t(1.08,-.24,'rgba(7,4,16,'+.4*al+')');t(1,0,T('fer',v*.5));t(.74,.1,T('fer',v*.86));c.setLineDash([w*1.3,w*2.1,w*.6,w*2.9]);t(.4,-.14,T('rouille',.36,.62));c.setLineDash([]);t(.26,.24,T('fer',Math.min(1,v*1.4),.85));if(ref)t(.16,-.36,ref)};
/* vu de près : fer forgé piqué de rouille, sans cerne ; l'ombre qu'un maillon porte sur l'autre reste mince */const ferP=(c,p,w,v,a,al)=>{const ux=-Math.sin(a),uy=-Math.cos(a),t=(k,e,col,D,o)=>{c.save();c.translate(ux*w*e,uy*w*e);if(D){c.lineCap='butt';c.setLineDash(D.map(d=>d*w));c.lineDashOffset=(o+a*9)*w}R(c,p,w*k,col);c.restore()};c.lineCap='round';t(1.1,-.1,T('ombre',.02,.55*al));t(1,0,T('fer',v*.42));t(.8,.08,T('fer',v*.72));t(.5,.16,T('fer',v*1.02));
  t(.46,-.2,T('rouille',.34,.75),[1.3,.7,.5,1.9,.9,1.1],0);t(.3,.02,T('rouille',.5,.6),[.5,1.4,.9,.6,.3,2.1],3);t(.16,-.3,T('rouille',.62,.6),[.3,.8,.6,1.7],1);t(.12,.12,T('ombre',.05,.6),[.14,.9,.1,1.6,.2,.5],2);t(.13,.3,T('fer',Math.min(1,v*1.75),.8),[1.1,.35,.6,1.5,.2,.7],4)};
const fer=ferL,F_={},face=s=>{const k=s.toFixed(1);if(F_[k])return F_[k];const l=s*.95,h=s*.5,p=new Path2D();p.moveTo(-l+h,-h);p.lineTo(l-h,-h);p.arc(l-h,0,h,-PI/2,PI/2);p.lineTo(-l+h,h);p.arc(-l+h,0,h,PI/2,PI*1.5);p.closePath();return F_[k]=p},champ=(s,A,Z)=>{const p=new Path2D();p.moveTo(s*A,0);p.lineTo(s*Z,0);return p};
const pose=(c,m,f)=>{c.save();c.translate(m[0],m[1]);c.rotate(m[2]);f();c.restore()};
const tresse=(c,M,s,v,fer_)=>{const fer=fer_||ferL;const w=s*.34,al=c.globalAlpha;const z=M.saut||0;M.forEach((m,i)=>{if((i+z)%2)pose(c,m,()=>fer(c,champ(s,-.84,.84),w*1.12,v*.84,m[2],1))});M.forEach((m,i)=>{if(!((i+z)%2))pose(c,m,()=>fer(c,face(s),w,v,m[2],1))});
  /* chaque maillon de champ ressort par-dessus son voisin de droite */M.forEach((m,i)=>{if((i+z)%2&&i<M.length-1)pose(c,m,()=>fer(c,champ(s,.2,.62),w*1.12,v*.84,m[2],0))})};
function fil(c,P,s,v,o){o=o||{};v=v||.45;ref=o.reflet||null;const D=[0];for(let i=1;i<P.length;i++)D.push(D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const tot=D[D.length-1],M=[];let n=Math.max(1,Math.round(tot/(s*1.56))),j=0,p0=tot/n/2,pas=tot/n;
  /* o.ancre : point d'où l'on compte, o.ph : ce qui a défilé dans la main ; les maillons glissent, ils ne se resserrent pas */if(o.ph!=null){pas=s*1.56;p0=(D[o.ancre||0]-o.ph)%(2*pas);if(p0<0)p0+=2*pas;p0-=2*pas;n=Math.ceil((tot-p0)/pas)}
  for(let i=0;i<n;i++){const d=p0+i*pas;if(d<0||d>tot){if(d<0)M.saut=i+1;continue}while(j<D.length-2&&D[j+1]<d)j++;const f=(d-D[j])/((D[j+1]-D[j])||1),A=P[j],B=P[j+1];M.push([lp(A[0],B[0],f),lp(A[1],B[1],f),Math.atan2(B[1]-A[1],B[0]-A[0])])}
  if(o.pres)for(const [dx,dy,e,al] of [[7,13,.62,.16],[5,10,.5,.2],[3,7,.36,.26]]){c.strokeStyle='rgba(5,3,12,'+al+')';c.lineWidth=s*e*1.5;c.lineCap='round';c.lineJoin='round';c.beginPath();M.forEach((m,i)=>i?c.lineTo(m[0]+dx,m[1]+dy):c.moveTo(m[0]+dx,m[1]+dy));c.stroke()}if(o.sol!=null){c.fillStyle='rgba(5,4,10,.42)';for(const [x,y] of M){const h=o.sol-y;if(h>120)continue;c.beginPath();c.ellipse(x+3,o.sol+2,s*(1.25-h/260),s*.3,0,0,TAU);c.globalAlpha*=1;c.fill()}}
  tresse(c,M,s,v,o.pres&&ferP);ref=null;/* rongée : la rouille prend aux angles, jamais pareil */if(o.rouille){const r=rn(41);for(let i=0;i<M.length;i++)for(let k=0;k<4;k++){const [x,y,a]=M[i],de=(i+(M.saut||0))%2,u=(r()-.5)*(de?1.3:.9)*s,d=de?0:(r()<.5?-1:1)*s*.5;c.fillStyle=T('rouille',.3+.4*r(),.6);c.beginPath();c.ellipse(x+Math.cos(a)*u-Math.sin(a)*d,y+Math.sin(a)*u+Math.cos(a)*d,s*(.1+.2*r()),s*(.07+.06*r()),a,0,TAU);c.fill()}}return M}
const pts=(L,n)=>{const P=[];for(let i=0;i<=n;i++)P.push(bz(L,i/n).slice(0,2));return P};
function tour(c,L,s,v){const Q=pts(L,24),p=new Path2D();Q.forEach((q,i)=>i?p.lineTo(q[0]+s*.25,q[1]+s*.45):p.moveTo(q[0]+s*.25,q[1]+s*.45));c.lineCap='butt';c.lineJoin='round';R(c,p,s*2,'rgba(5,3,10,.3)');R(c,p,s*1.35,'rgba(5,3,10,.5)');
  let l=0;for(let i=1;i<Q.length;i++)l+=Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]);const n=Math.max(3,Math.round(l*PI/2/(s*1.56)))|1,w=s*.34,M=[];
  for(let i=0;i<n;i++){const th=((i+.5)/n-.5)*PI,u=(Math.sin(th)+1)/2,q=bz(L,u),a=bz(L,Math.max(0,u-.03)),b=bz(L,Math.min(1,u+.03));M.push([q[0],q[1],Math.atan2(b[1]-a[1],b[0]-a[0]),Math.cos(th)])}
  for(const f of [1,0])M.forEach((m,i)=>{if(i%2!==f)return;pose(c,m,()=>{c.scale(Math.max(.3,m[3]),1);const V=v*lp(.5,1,m[3]);f?fer(c,champ(s,-.84,.84),w*1.12,V*.84,m[2],1):fer(c,face(s),w,V,m[2],1)})})}
/* un maillon seul ; f : 1 de face, 0 de champ */const maille=(c,x,y,a,s,v,f,p,reflet)=>{ref=reflet||null;pose(c,[x,y,a],()=>(p?ferP:fer)(c,f?face(s):champ(s,-.84,.84),s*.34*(f?1:1.12),v,a,1));ref=null};
/* au bout d'une chaîne qui pend : un croc forgé, qui pèse (x,y : le dernier maillon) */
function crochet(c,x,y,s,v){v=v||.45;const w=s*.4,a=new Path2D();a.moveTo(x,y);a.lineTo(x,y+s*1.1);fer(c,a,w*1.5,v,1.57,1);const p=new Path2D();p.moveTo(x,y+s*1.1);p.bezierCurveTo(x+s*1.25,y+s*1.5,x+s*.9,y+s*3,x-s*.1,y+s*2.75);p.quadraticCurveTo(x-s*.65,y+s*2.55,x-s*.6,y+s*1.95);fer(c,p,w,v,0,1)}
/* un bout : l'anneau scellé du catalogue (LB.vol.matieres6, fers), à la taille du maillon ; (x,y) : le premier maillon, pris dans l'anneau */
let MUR=null;function attache(c,x,y,s,v){MUR=MUR||LB.vol.matieres6({T,TAU,cl,lp,rn,lg:LB.da.lg,poly:(c,P,f)=>{c.fillStyle=f;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.fill()}}).anneauMur6;
  const k=s/5.5;c.save();c.translate(x,y-6.2*k);c.scale(k,k);MUR(c,0,0,v||.45);c.restore()}
function couche(c,x,y,s,v){v=v||.45;c.save();c.translate(x,y);c.scale(1,.42);const d=new Path2D();d.arc(0,s*.3,s*1.5,0,TAU);c.fillStyle='rgba(5,3,10,.4)';c.fill(d);const p=new Path2D();p.arc(0,0,s*1.25,0,TAU);c.fillStyle=T('fer',v*.55);c.fill(p);const a=new Path2D();a.arc(0,-s*.2,s*.78,0,TAU);fer(c,a,s*.42,v,0,1);c.restore()}
const courbe=(c,L,s,o)=>fil(c,pts(L,40),s,o&&o.v,o);
return{maille,fil,tour,pts,fer,ferP,pose,champ,face,tresse,attache,crochet,couche,bz:courbe}};
/* une instance par palette, gardée : LB.chaine(T) peut s'appeler à chaque image */
const DE=new WeakMap(),make=T=>{let m=DE.get(T);if(!m)DE.set(T,m=forge(T));return m};
/* les tons d'un endroit : de la nuit au reflet, en passant par son fer et sa lumière */
const lit=h=>{if(h[0]==='#'){const n=h.length<5?h.slice(1).replace(/./g,'$&$&'):h.slice(1);return[0,2,4].map(i=>parseInt(n.slice(i,i+2),16))}return h.match(/[\d.]+/g).slice(0,3).map(Number)},
  rampe=R=>v=>{v=cl(v)*(R.length-1);const i=Math.min(R.length-2,v|0),u=v-i;return[0,1,2].map(k=>Math.round(lp(R[i][k],R[i+1][k],u)))},melange=(a,b,u)=>a.map((x,i)=>lp(x,b[i],u)),
  teinte=(base,clair)=>{const b=lit(base),h=lit(clair),n=[8,5,14],F=rampe([melange(b,n,.75),melange(b,n,.45),b,melange(b,h,.4),melange(b,h,.75),h,melange(h,[255,255,255],.6)]),R=rampe([[34,14,10],[72,34,22],melange(b,[128,62,36],.55),melange(h,[168,100,66],.5),melange(h,[196,140,100],.35)]),
    O=rampe([n,melange(b,n,.6)]),M=new Map();return(r,v,a)=>{const k=r+(v*40|0)+'/'+a;let s=M.get(k);if(!s)M.set(k,s='rgba('+(r==='fer'?F:r==='rouille'?R:O)(v).join(',')+','+(a==null?1:a)+')');return s}};
const FAITES=new Map();make.de=(base,clair)=>{const k=base+'|'+clair;let m=FAITES.get(k);if(!m)FAITES.set(k,m=make(teinte(base,clair)));return m};
return make})();
