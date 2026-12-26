/* ---------- LB.vol, suite : bâti en perspective ----------
   Kevin, 26 déc. 2026, sur la tour violette : « profondeur de la tour horrible », « il est posé comme ça ».
   Tout part d'un seul œil : une ligne d'horizon (hy), une distance (d). Chaque pierre, porte, fenêtre ou créneau est posé dans l'espace, puis projeté : même taille de pierre partout, même fuite.
   vue(o)      : le repère d'une scène ; x, y pied de la tour à l'écran, s échelle, hy horizon, d distance de l'œil, a angle de la tour
   nappe(...)  : une surface en rangs de pierres (mur, fût rond, toit)
   baie(...)   : LA fenêtre éclairée : arc en relief, épaisseur du mur léchée par la lumière, pièce avec un fond, ce qui est dedans, puis l'appui devant
   tour6, rempart6 : la tour de la porte et son rempart (Chapitres V et VI). Tout se cuit une fois. */
{const {TAU,cl,lp,rn,poly,ramp,css,mx}=LB.vol;
const lisse_=(u,a,b)=>{u=cl((u-a)/(b-a));return u*u*(3-2*u)};
const vue=o=>{const s=o.s,E=(o.y-o.hy)/s,d=o.d||1150,f=d*s,ca=Math.cos(o.a||0),sa=Math.sin(o.a||0),vx=o.vx==null?o.x:o.vx,x0=(o.x-vx)/s;
  const M=(X,Y,Z)=>{const q=f/(d+Z);return[vx+(x0+X)*q,o.hy+(E-Y)*q]};/* repère du lieu : X à droite, Y en haut, Z vers le fond */
  return{o,s,d,E,M,ech:Z=>d/(d+Z),P:(X,Y,Z)=>M(X*ca+Z*sa,Y,-X*sa+Z*ca),prof:(X,Z)=>-X*sa+Z*ca}};
/* sens d'un quadrilatère à l'écran : positif = tourné vers nous (coins bas gauche, haut gauche, haut droit, bas droit) */
const face_=Q=>{let a=0;for(let i=0;i<Q.length;i++){const p=Q[i],q=Q[(i+1)%Q.length];a+=p[0]*q[1]-q[0]*p[1]}return a>0};
const trace=(c,L,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();L.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()};
/* S(u,v) : point de l'écran ; W, H : taille vraie ; o.ton(u,v) : clarté ; o.voile(u,v) : [couleur, force] de l'air devant ; o.bord : chemin que les pierres ne quittent pas */
function nappe(c,S,W,H,o){const r=rn(o.seed||5),R=o.R,hh=o.hh||8,sw=o.sw||15,J=o.j||.55,no=o.bruit==null?.1:o.bruit,N=o.n||1,C=(v,u,y,a)=>{let k=ramp(R,v);if(o.voile){const [q,f]=o.voile(u,y);k=mx(k,q,f)}return css(k,a)};
  const L=[];for(let i=0;i<=8;i++)L.push(S(0,H*i/8));for(let i=1;i<=N*2;i++)L.push(S(W*i/N/2,H));for(let i=7;i>=0;i--)L.push(S(W,H*i/8));for(let i=N*2-1;i>0;i--)L.push(S(W*i/N/2,0));
  c.save();if(o.bord)c.clip(o.bord);poly(c,L,C(o.fond==null?.05:o.fond,W/2,H/2));
  for(let v=0;v<H-.3;){const h=Math.min(hh*(.86+r()*.28),H-v),a=v+J*.5,b=v+h-J*.5;let u=-r()*sw;while(u<W){const w=sw*(.62+r()*.76),x0=Math.max(0,u+J*.5),x1=Math.min(W,u+w-J*.5),m=(x0+x1)/2,n=r(),e=r();u+=w;if(x1-x0<.8)continue;
      const t=cl(o.ton(m,(a+b)/2)+(n-.5)*no),A=S(x0,a),B=S(x0,b),D=S(x1,b),F=S(x1,a),px=Math.abs(A[1]-B[1]);
      if(o.ecaille){const q=S(m,a-hh*.2);poly(c,[A,B,D,F,q],C(t,m,v))}else poly(c,[[A[0],A[1]-e*px*.06],B,D,F],C(t,m,v));
      if(px<2)continue;/* l'arête du dessus prend le jour, le dessous garde l'ombre */trace(c,[B,D],C(t+.17,m,v,.75),Math.max(.45,px*.09));if(e<.6)trace(c,[A,F],C(t-.13,m,v,.6),Math.max(.45,px*.1));
      if(n<.3){const q=lp(x0,x1,.2+e*.5),z=lp(a,b,.35+e*.3);poly(c,[S(q,z),S(Math.min(x1,q+w*.24),z+h*.06),S(Math.min(x1,q+w*.18),z-h*.24),S(q,z-h*.26)],C(t+(e<.3?.09:-.09),m,v,.6))}}
    v+=h}
  c.restore()}
/* boîte dans le repère de p : seules ses faces visibles ; t = [face, flanc droit, dessus, flanc gauche, dessous] */
function boite(c,p,x0,x1,y0,y1,z0,z1,col,t,lis){const q=(L,v)=>{const Q=L.map(k=>p(...k));if(v!=null&&face_(Q)){poly(c,Q,col(v));return Q}};
  q([[x0,y0,z0],[x0,y0,z1],[x1,y0,z1],[x1,y0,z0]].reverse(),t[4]==null?t[1]*.5:t[4]);q([[x0,y1,z0],[x0,y1,z1],[x1,y1,z1],[x1,y1,z0]],t[2]);q([[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[x0,y0,z0]],t[3]==null?t[0]:t[3]);q([[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]],t[1]);
  const F=q([[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[x1,y0,z0]],t[0]);if(F&&lis)trace(c,[F[1],F[2]],col(t[0]+.32,.85),lis);return F}
/* contour d'une ogive, pied en (x, y), demi-largeur w, hauteur h */
const arc=(x,y,w,h,n)=>{const L=[[x-w,y]],N=n||7,m=Math.min(h*.5,w*1.75),a=h-m,q=(m*m+w*w)/(2*w),t=Math.asin(m/q);for(let i=0;i<=N;i++){const e=t*i/N;L.push([x-w+q*(1-Math.cos(e)),y+a+q*Math.sin(e)])}for(let i=N-1;i>=0;i--){const q=L[1+i];L.push([2*x-q[0],q[1]])}L.push([x+w,y]);return L};
const chemin=Q=>{const p=new Path2D();Q.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath();return p};
/* un creux dans un mur : A contour (x, y), ep épaisseur ; dedans(c) peint ce qui est au fond ; ton(n) : clarté du tableau selon son orientation nx, ny */
function creux(c,p,A,ep,z,dedans,tab){const F=A.map(([x,y])=>p(x,y,z)),B=A.map(([x,y])=>p(x,y,z+ep)),av=chemin(F);c.save();c.clip(av);dedans(c,chemin(B));
  for(let i=0;i<A.length;i++){const j=(i+1)%A.length,Q=[F[i],B[i],B[j],F[j]];/* le contour tourne dans le sens gauche, haut, droite : un pan est vu quand il regarde vers nous */if(face_(Q))continue;const dx=A[j][0]-A[i][0],dy=A[j][1]-A[i][1],l=Math.hypot(dx,dy)||1;const g=c.createLinearGradient(...lpP(F[i],F[j]),...lpP(B[i],B[j])),K=tab(dy/l,-dx/l);g.addColorStop(0,K[0]);g.addColorStop(1,K[1]);poly(c,Q,g);trace(c,[B[i],B[j]],K[2]||K[1],.7)}
  c.restore();return av}
const lpP=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
/* LA fenêtre éclairée. p(x, y, z) : du mur (z 0 au nu du mur, vers le fond) à l'écran ; x, y pied, w demi-largeur, h hauteur.
   o : R pierre, L lumière, k force 0 à 1, ep épaisseur, v clarté du mur, dans(c, p) ce qui est dans la pièce, ap hauteur de l'appui, lampe [x, y] dans la pièce. Rend le jour (ce qu'on voit de la pièce) et la lampe à l'écran */
function baie(c,p,x,y,w,h,o){const {R,L}=o,k=o.k==null?1:o.k,ep=o.ep||7,v=o.v==null?.4:o.v,S=(a,q)=>css(ramp(R,a),q==null?1:q),U=(a,q)=>css(ramp(L,a),q==null?1:q),ap=o.ap==null?h*.16:o.ap,A=arc(x,y,w,h),px=Math.abs(p(x,y,0)[1]-p(x,y+1,0)[1]);
  /* l'arc : trois rangs qui sortent du mur, l'ombre dessous */for(const [e,z,t] of [[w*.52,0,v-.24],[w*.46,-1.6,v+.2],[w*.2,-.8,v-.06]]){const Q=arc(x,y-1,w+e,h+e*1.25).map(([a,b])=>p(a,b,z));poly(c,Q,S(t));if(t>v)trace(c,Q.slice(0,Math.ceil(Q.length*.62)),S(v+.5,.85),px*.55)}
  const la=o.lampe||[x,y+h*.56],G=p(la[0],la[1],ep+12),r=Math.abs(p(x,y+h,0)[1]-p(x,y,0)[1]);let jour;
  creux(c,p,A,ep,0,(c,B)=>{jour=B;const g=c.createRadialGradient(G[0],G[1],0,G[0],G[1],r*.95);g.addColorStop(0,U(.5+.46*k));g.addColorStop(.22,U(.42+.36*k));g.addColorStop(.6,U(.3+.2*k));g.addColorStop(1,U(.12+.1*k));c.fillStyle=g;c.fill(B);
    c.save();c.clip(B);/* le fond de la pièce : sa voûte, et le mur d'en face, plus sombre */{const V=arc(x,y-4,w*1.5,h*.9).map(([a,b])=>p(a,b,ep+34));trace(c,V,U(.16+.14*k,.7),px*1.3);poly(c,[p(x-w*3,y+h*1.2,ep+20),p(x+w*3,y+h*1.2,ep+20),p(x+w*3,y+h*.92,ep+20),p(x-w*3,y+h*.92,ep+20)],U(.1,.55))}if(o.dans)o.dans(c,p);c.restore()},
   (nx,ny)=>/* le tableau : clair au fond, là où la lumière arrive, pierre au bord */[mel(R,L,v-.06-.1*Math.max(0,ny),.3+.24*k,.25+.2*k),mel(R,L,v+.12,.5+.3*k,.5+.3*k),U(.55+.35*k,.9)]);
  /* l'appui : une dalle qui déborde, dessus éclairé, face de pierre, ombre dessous */if(ap>0){const x0=x-w*1.34,x1=x+w*1.34,D=(Q,f)=>poly(c,Q.map(q=>p(...q)),f);D([[x0,y-3,0],[x1,y-3,0],[x1+1,y-8,0],[x0+2,y-8,0]],'rgba(5,3,14,.5)');D([[x0+1,y+ap,-1],[x0+1,y+ap,ep],[x1-1,y+ap,ep],[x1-1,y+ap,-1]],mel(R,L,v+.3,.6+.3*k,.35+.35*k));D([[x0+1,y,-1],[x0+1,y+ap,-1],[x1-1,y+ap,-1],[x1-1,y,-1]],S(v+.02));D([[x0,y-3,-3],[x0,y+.6,-3],[x1,y+.6,-3],[x1,y-3,-3]],S(v+.14));const a=p(x0+1,y+ap,-1),b=p(x1-1,y+ap,-1);trace(c,[a,b],mel(R,L,.9,.9,.4*k),px*.9);trace(c,[p(x0,y+.6,-3),p(x1,y+.6,-3)],S(v+.46,.9),px*.6)}
  /* la lumière déborde : sur l'arc et la pierre autour, sans rayon */if(k>0){c.save();c.globalCompositeOperation='screen';const g=c.createRadialGradient(G[0],G[1],r*.3,G[0],G[1],r*1.15);g.addColorStop(0,U(.5,.26*k));g.addColorStop(1,U(.4,0));c.fillStyle=g;c.fillRect(G[0]-r*1.2,G[1]-r*1.2,r*2.4,r*2.4);c.restore()}
  const Z=arc(x,y+ap,w,h-ap).map(([a,b])=>p(a,b,ep));return{jour:chemin(Z),lampe:G,r,p,x,y:y+ap,w,h:h-ap,ep}}
const mel=(R,L,v,l,k)=>css(mx(ramp(R,v),ramp(L,l),cl(k)));
/* fût rond : cx, cz centre, q(y) rayon ; lum -1 (gauche) à 1 : d'où vient le jour */
function fut(c,V,cx,cz,q,y0,y1,o){const Z=V.prof(cx,cz),O=V.P(cx,0,cz),k=V.ech(Z)*V.s,hy=V.o.hy,sy=(Y)=>hy+(V.E-Y)*k,H=y1-y0,q0=q(y0),W=Math.PI*q0,S=(u,v)=>{const a=-Math.PI/2+u/W*Math.PI,Y=y0+v,z=q(Y),e=1/(1-Math.cos(a)*z/(V.d+Z));return[O[0]+Math.sin(a)*z*k,lp(hy,sy(Y),e)]};
  nappe(c,S,W,H,{n:7,...o,ton:(u,v)=>{const a=-Math.PI/2+u/W*Math.PI,n=Math.sin(a)*(o.cote||-1);return o.v+.05*Math.cos(a)+.42*Math.pow(cl((n+.2)/1.2),1.6)-.2*Math.pow(cl(-n),1.4)+(o.plus?o.plus(v):0)}});return S}
const anneau=(c,S,W,v,col,w)=>{const L=[];for(let i=0;i<=14;i++)L.push(S(W*i/14,v));trace(c,L,col,w)};
/* tourelle ronde : fût, encorbellement, bandeau, toit d'ardoises, épi */
function tourelle6(c,V,x,z,r,h,o){const {R}=o,S=(v,a)=>css(ramp(R.pierre,v),a==null?1:a),k=V.ech(V.prof(x,z))*V.s,b={R:R.pierre,hh:o.hh||8,sw:o.sw||13,cote:o.cote,voile:o.voile};
  const f=fut(c,V,x,z,Y=>r*(1+.16*cl(1-Y/14)),0,h,{...b,v:o.v,seed:o.seed,plus:v=>-.16*lisse_(v,h-14,h)-.08*cl(1-v/20)});
  fut(c,V,x,z,Y=>lp(r,r*1.24,cl((Y-h)/7)),h,h+7,{...b,hh:3.6,sw:6,v:o.v-.08,seed:o.seed+1});const g=fut(c,V,x,z,()=>r*1.24,h+7,h+18,{...b,hh:5.6,sw:9,v:o.v+.05,seed:o.seed+2});anneau(c,g,Math.PI*r*1.24,11,S(o.v+.4,.8),k*.8);
  const H=r*2.9,t=fut(c,V,x,z,Y=>{const u=cl((Y-h-17)/H);return Math.max(.5,r*1.5*(1-u)*(1-.24*Math.sin(Math.PI*u)))},h+17,h+17+H,{...b,R:R.toit,hh:5,sw:6.4,j:.4,ecaille:1,bruit:.13,v:o.v-.08,seed:o.seed+3});
  {const e=V.P(x,h+17+H,z);trace(c,[e,[e[0],e[1]-9*k]],css(ramp(R.fer,.3)),1.5*k)}
  if(o.fen)for(const [Y,a] of o.fen){const n=Math.PI*r,P_=(X,Y_,Z_)=>{const s=f(cl(.5+a/Math.PI)*n+X,Y_),i=f(cl(.5+a/Math.PI)*n+X+Z_*.35,Y_);return i};creux(c,P_,arc(0,Y,1.7,11,4),4,0,(c,B)=>{c.fillStyle=css(ramp(R.lum,.3+.4*(o.k||0)));c.fill(B)},()=>[S(o.v-.2),S(o.v+.2)])}}
/* le rempart : pts [X, Z] du plus loin au plus près, dans le repère du lieu ; un seul mur, rangs continus, une tourelle à chaque coude */
function rempart6(c,V,pts,o){const {R}=o,h=o.h||104,S=(v,a,vo)=>{let k=ramp(R.pierre,v);if(vo)k=mx(k,...vo);return css(k,a)};
  for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],g=a[0]<b[0],A=g?a:b,B=g?b:a,l=Math.hypot(B[0]-A[0],B[1]-A[1]),at=(u,Y)=>V.M(lp(A[0],B[0],u/l),Y,lp(A[1],B[1],u/l)),zz=u=>lp(A[1],B[1],u/l),vo=o.air?u=>o.air(zz(u)):null,nx=(B[1]-A[1])/l,v=(o.v||.34)+(o.jour||-1)*-.0+.2*nx*(o.jour||-1)*-1;
    const om=u=>o.ombre?o.ombre(lp(A[0],B[0],u/l)):0,near=V.ech(zz(l/2)),gros=near<.5?1.7:1;/* au loin, deux pierres n'en font plus qu'une à l'œil */
    nappe(c,at,l,h,{R:R.pierre,hh:8*gros,sw:15*gros,j:.55*gros,seed:(o.seed||71)+i*3,voile:vo&&(u=>vo(u)),ton:(u,Y)=>v+.1*Y/h-.12*lisse_(Y,h-20,h-8)*(Y<h-8)-.1*cl(1-Y/16)-om(u)});
    /* cordon, puis créneaux avec leur épaisseur (dessus et joue) */const bd=(y0,y1,av,t)=>{const P=[[0,y0],[0,y1],[l,y1],[l,y0]].map(([u,y])=>{const n=[-(B[1]-A[1])/l,(B[0]-A[0])/l];return V.M(lp(A[0],B[0],u/l)-n[0]*av,y,lp(A[1],B[1],u/l)-n[1]*av)});poly(c,P,S(t,1,vo&&vo(l/2)));trace(c,[P[1],P[2]],S(t+.3,.8,vo&&vo(l/2)),V.s*near*.8)};bd(h-13,h-11,2,v+.06);bd(h-15,h-13,0,v-.22);
    const n=Math.max(1,Math.round(l/19)),pas=l/n,N=[-(B[1]-A[1])/l,(B[0]-A[0])/l],M=(u,Y,e)=>V.M(lp(A[0],B[0],u/l)+N[0]*e,Y,lp(A[1],B[1],u/l)+N[1]*e),ord=[...Array(n).keys()];if(A[1]<B[1])ord.reverse();for(const j of ord){const u0=(j+.18)*pas,u1=(j+.82)*pas,q=vo&&vo(u0),t=v+.1-om(u0),px=V.s*V.ech(zz(u0)),F=(L,k)=>poly(c,L.map(z=>M(...z)),S(k,1,q));
      F([[u0,h,0],[u0,h+13,0],[u0,h+13,9],[u0,h,9]],t-.2);F([[u1,h,0],[u1,h+13,0],[u1,h+13,9],[u1,h,9]],t-.22);if(V.E>h+13)F([[u0,h+13,0],[u1,h+13,0],[u1,h+13,9],[u0,h+13,9]],t+.3);F([[u0,h-1,0],[u0,h+13,0],[u1,h+13,0],[u1,h-1,0]],t);if(px>.45)trace(c,[M(u0,h+6.5,0),M(u1,h+6.5,0)],S(t-.2,.7,q),px*.6);F([[u0-1,h+11,-1],[u0-1,h+14,-1],[u1+1,h+14,-1],[u1+1,h+11,-1]],t+.2)}
    /* le pied dans l'ombre */{const P=[[0,0],[0,9],[l,9],[l,0]].map(([u,y])=>at(u,y));poly(c,P,'rgba(5,3,14,.28)')}
    if(o.tours!==0&&i<pts.length-1&&(i>0||o.bout)){const [X,Z]=a;tourelle6(c,{...V,P:V.M,prof:(X,Z)=>Z},X,Z,o.r||15,h*1.08,{R,v:v-.02,cote:o.jour||-1,seed:211+i*9,k:o.k,fen:[[h*.62,-.4]],hh:8*gros,sw:13*gros,voile:o.air?()=>o.air(Z):null})}}}
/* la tour de la porte. o : ce que vue() veut, plus R {pierre, toit, lum, fer, corne}, k lumière, jour -1 (gauche) ou 1, porte 0 : sans, gr : porte agrandie (vue de la rue), murs {g, d} : rempart de chaque côté, air(z) */
const CH=[[-21,6.6,40],[0,8.4,46],[21,6.6,40]];
function tour6(c,o){let porte=null;const petits=[],V=vue({a:.46,...o}),{P,s}=V,R=o.R,k=o.k==null?1:o.k,J=o.jour||-1,S=(v,a)=>css(ramp(R.pierre,v),a==null?1:a),U=(v,a)=>css(ramp(R.lum,v),a==null?1:a),gr=o.gr||0,HG=74+gr;
  const vF=J<0?.5:.24,vD=J<0?.17:.46;/* clarté de la façade et du flanc */
  const mur=(x0,x1,y0,y1,z0,z1,sd,p)=>{p=p||{};const h=y1-y0,occ=v=>-.2*lisse_(v,h-(p.ap||16),h)-.1*cl(1-v/(p.pi||18));if(face_([[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[x1,y0,z0]].map(q=>P(...q))))nappe(c,(u,v)=>P(x0+u,y0+v,z0),x1-x0,h,{R:R.pierre,hh:p.hh||8,sw:p.sw||15,seed:sd,ton:(u,v)=>vF+J*-.2*(.5-u/(x1-x0))+occ(v)+.05*v/h});
    if(face_([[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]].map(q=>P(...q))))nappe(c,(u,v)=>P(x1,y0+v,z0+u),z1-z0,h,{R:R.pierre,hh:p.hh||8,sw:p.sw||15,seed:sd+1,ton:(u,v)=>vD+.05*(1-u/(z1-z0))+occ(v)});trace(c,[P(x1,y0,z0),P(x1,y1,z0)],S(Math.max(vF,vD)+.34,.7),s*.9);if(J<0)trace(c,[P(x0,y0,z0),P(x0,y1,z0)],S(.95,.6),s*.9)};
  const bx=(x0,x1,y0,y1,z0,z1,dv,lis)=>boite(c,P,x0,x1,y0,y1,z0,z1,S,[vF+dv,vD+dv*.8,vF+dv+.26,vF+dv,.03],lis==null?s*.7:lis);
  const flancP=(x)=>(X,Y,Z)=>P(x-Z,Y,X);
  /* le rempart passe derrière */if(o.murs){const m=o.murs,om=J<0?X=>.24*(1-lisse_(X,60,190)):X=>.24*(1-lisse_(-X,60,190));if(m.g)rempart6(c,V,m.g,{R,jour:J,air:o.air,k,seed:81,v:.36,ombre:J<0?null:om,...m.o});if(m.d)rempart6(c,V,m.d,{R,jour:J,air:o.air,k,seed:91,v:.3,ombre:J<0?om:null,...m.o})}
  if(o.sol!==0){const Q=[[-70,-62],[66,-62],[60,40],[150,70],[110,-30]].map(([x,z])=>P(x,0,z));c.save();c.filter='none';poly(c,Q,'rgba(5,3,14,.34)');c.restore()}
  /* corps de garde */const gx=54,gz=-50;mur(-gx,gx,0,HG,gz,32,11);
  /* sa terrasse, puis la corniche sur corbeaux et les créneaux */{const Q=[[-gx,gz],[-gx,32],[gx,32],[gx,gz]].map(([x,z])=>P(x,HG,z));if(V.E>HG)poly(c,Q,S(vF-.1))}
  const cor=(x0,x1,z0,z1,y,h,n,m)=>{/* corbeaux du flanc, de la façade, puis la dalle */for(let i=0;i<m;i++){const z=lp(z1-4,z0+1,i/(m-1));bx(x1,x1+3.4,y-h*1.1,y,z,z+3,-.04,0)}for(let i=0;i<n;i++){const x=lp(x0+.5,x1-3.5,i/(n-1));bx(x,x+3,y-h*1.1,y,z0-3.4,z0,.02,0)}bx(x0-3.6,x1+3.6,y,y+h*.62,z0-3.6,z1,.12,s*1)};
  /* ---------- la porte, creusée ---------- */if(o.porte!==0){const g=1+gr/62,p=(X,Y,Z)=>P(X*g,Y*g,gz+Z),SS=(L,z)=>L.map(([x,y])=>p(x,y,z));for(const [w,h,z,t] of [[24.5,64,-.2,vF-.26],[23,62,-3,vF+.18],[18.5,56,-1.5,vF-.08]]){const Q=SS(arc(0,0,w,h,10),z);poly(c,Q,S(t));if(t>vF)trace(c,Q.slice(0,14),S(.92,.85),s*1.1)}
    /* claveaux */for(let i=1;i<10;i++){const A=arc(0,0,23,62,10),B=arc(0,0,18.5,56,10),j=1+i*2;if(j<A.length)trace(c,[p(...A[j],-3),p(...B[j],-3)],S(vF-.22,.8),s*.7)}
    porte=creux(c,p,arc(0,0,16.5,52,10),11,0,(c,B)=>{c.fillStyle=css(ramp(R.corne,.16));c.fill(B);c.save();c.clip(B);for(let i=-4;i<5;i++){const x=i*4;poly(c,[p(x+.3,0,11),p(x+.3,54,11),p(x+3.6,54,11),p(x+3.6,0,11)],css(ramp(R.corne,.2+.06*((i*i)%3))));trace(c,[p(x+.4,0,11),p(x+.4,54,11)],css(ramp(R.corne,.42),.6),s*.5)}for(const Y of [9,24,38]){boite(c,(X,Y_,Z)=>p(X,Y_,Z),-17,17,Y,Y+3,10,11,(v,a)=>css(ramp(R.fer,v),a),[.42,.2,.6],s*.5);for(let i=-3;i<4;i++){const q=p(i*4.6+1,Y+1.5,10);c.fillStyle=css(ramp(R.fer,.8));c.fillRect(q[0]-s*.5,q[1]-s*.5,s,s)}}
        /* le jour violet entre les battants, et ce qu'il pose sur le bois */{const a=p(0,0,11),b=p(0,51,11),q=c.createLinearGradient(a[0]-7*s,0,a[0]+7*s,0);q.addColorStop(0,U(.5,0));q.addColorStop(.5,U(.6,.5));q.addColorStop(1,U(.5,0));c.fillStyle=q;c.fillRect(a[0]-7*s,b[1],14*s,a[1]-b[1]);trace(c,[a,b],U(.74),1.5*s)}
        /* l'ombre du linteau */const t=p(0,52,11),u=p(0,30,11),q=c.createLinearGradient(0,t[1],0,u[1]);q.addColorStop(0,'rgba(4,2,12,.7)');q.addColorStop(1,'rgba(4,2,12,0)');c.fillStyle=q;c.fill(B);c.restore()},
      (nx,ny)=>[S(vF+.1-.24*Math.abs(ny)),S(vF-.2),S(vF-.24)]);
    /* seuil */boite(c,(X,Y,Z)=>p(X,Y,Z),-20,20,0,2,-7,0,S,[vF+.06,vD,vF+.34],s*.8)}
  cor(-gx,gx,gz,32,HG-3,6,17,9);
  /* ---------- le fût ---------- */const a=33;/* la tourelle d'escalier sort de l'angle du fond */
  mur(-a,a,HG-2,200,-a,a,3,{ap:22,pi:26});
  /* l'ombre que le fût pose sur la terrasse et le corps de garde pose au pied */
  const fente=(p,x,y,v)=>petits.push(creux(c,p,arc(x,y,2.6,18,5),6,0,(c,B)=>{c.fillStyle=U(.34+.34*k);c.fill(B)},()=>[S(v-.12),mel(R.pierre,R.lum,v+.1,.5+.3*k,.45),U(.6,.7)]));const pF=(X,Y,Z)=>P(X,Y,-a+Z),pD=(X,Y,Z)=>P(a-Z,Y,X);
  for(const [x,y] of [[-11,HG+26],[12,HG+48],[-11,HG+74]])if(y<172){poly(c,arc(x,y-1,4.4,21.5,5).map(([X,Y])=>P(X,Y,-a-.6)),S(vF+.14));fente(pF,x,y,vF)}fente(pD,-2,HG+52,vD);
  /* contreforts : ils sortent du mur, biseau en haut */const cf=(x0,x1,z0,z1)=>{bx(x0,x1,HG,184,z0,z1,.1);nappe(c,(u,v)=>P(x0+u,HG+11+v,z0),x1-x0,173-HG,{R:R.pierre,hh:11,sw:22,j:.45,bruit:.09,seed:51+x0|0,ton:(u,v)=>vF+.1-.05*u/9});trace(c,[P(x0,HG+11,z0),P(x0,184,z0)],S(vF+.42,.8),s*.8);bx(x0-1.2,x1+1.2,HG,HG+11,z0-1.2,z1,.14)};const biseau=(L,v)=>poly(c,L.map(q=>P(...q)),S(v));
  for(const z of [16,-10]){bx(a,a+5,HG,182,z,z+9,.05);biseau([[a+5,182,z],[a+5,182,z+9],[a,192,z+9],[a,192,z]],vD+.24)}
  for(const x of [-a-1.5,-4.5,a-7.5]){cf(x,x+9,-a-5,-a);biseau([[x,184,-a-5],[x,195,-a],[x+9,195,-a],[x+9,184,-a-5]],vF+.36);biseau([[x+9,184,-a-5],[x+9,195,-a],[x+9,184,-a]],vD+.05)}
  {const y=HG+.8;for(let z=26;z>gz+6;z-=13)bx(gx-3,gx+3.4,y,y+10,z-6.5,z,.04);for(let i=0;i<9;i++){const x=lp(-gx-3,gx-4.6,i/8);bx(x,x+8,y,y+10,gz-3.4,gz+2.6,.1)}}
  /* tourelle d'angle, à gauche : prise dans le coin du corps de garde */tourelle6(c,V,-gx-1,gz+8,13,HG+34,{R,v:vF-.16,cote:J,seed:37,k,fen:[[HG*.8,-.25]]});
  tourelle6(c,V,a+3,a-1,12,HG+92,{R,v:vD+.02,cote:J,seed:31,k,fen:[[HG+34,.1]]});
  /* ---------- la chambre de la cloche ---------- */cor(-a-1,a+1,-a-1,a+1,199,6.5,11,9);const b=a+2;mur(-b,b,203,271,-b,b,21,{ap:14,pi:1,hh:7,sw:12});
  const B=[],pf=(X,Y,Z)=>P(X,Y,-b+Z),pd=(X,Y,Z)=>P(b-Z,Y,X),bo={R:R.pierre,L:R.lum,k,ep:7};for(const [z,w,h] of [[17,6.2,38],[-17,6.2,38]])B.push(baie(c,pd,z,207,w,h,{...bo,v:vD,lampe:[lp(z,0,.6),232]}));
  for(const [x,w,h] of CH)B.push(baie(c,pf,x,207,w,h,{...bo,v:vF,lampe:[x*.5-9*Math.tan(V.o.a),232],dans:(c,p)=>{if(x===0&&!o.vide){/* la grande lanterne, au fond de la pièce */const q=(X,Y)=>p(X-22*Math.tan(V.o.a),Y,22);poly(c,[q(-4,240),q(4,240),q(3,226),q(-3,226)],U(1,.55+.4*k));trace(c,[q(0,262),q(0,244)],css(ramp(R.fer,.05)),s*.9);poly(c,[q(-5.6,240),q(0,247),q(5.6,240)],css(ramp(R.fer,.08)));poly(c,[q(-4.6,226),q(4.6,226),q(3.6,223),q(-3.6,223)],css(ramp(R.fer,.08)))}if(o.dans)o.dans(c,p,x)}}));
  cor(-b,b,-b,b,268,6,12,10);
  /* ---------- le toit : quatre pans d'ardoises, évasés au bas ---------- */{const m=b+6,y0=275,H=80,q=v=>{const u=v/H;return m*(1-u)*(1-.16*Math.sin(Math.PI*u))+.6},pan=(S_,v,sd)=>nappe(c,S_,m*2,H,{R:R.toit,hh:6.4,sw:8,j:.45,ecaille:1,bruit:.13,seed:sd,ton:(u,y)=>v+.12*y/H-.1*cl(1-y/8)});
    /* le dessous de l'avant-toit */poly(c,[[-m,-m],[m,-m],[m,m],[b,b],[b,-b],[-b,-b]].map(([x,z])=>P(x,y0-1,z)),css(ramp(R.toit,.05)));
    pan((u,v)=>P(q(v),y0+v,lp(-q(v),q(v),u/m/2)),J<0?.14:.42,43);pan((u,v)=>P(lp(-q(v),q(v),u/m/2),y0+v,-q(v)),J<0?.44:.24,41);
    for(const [e,g,v,w] of [[-1,-1,J<0?1:.5,1.5],[1,-1,.8,1.2],[1,1,J<0?.4:1,1.2]]){const L=[];for(let i=0;i<=8;i++)L.push(P(e*q(H*i/8),y0+H*i/8,g*q(H*i/8)));trace(c,L,css(ramp(R.toit,v),.85),w*s)}
    boite(c,P,-m-1,m+1,y0-2.4,y0+.6,-m-1,m+1,(v,a)=>css(ramp(R.toit,v),a),[J<0?.34:.16,J<0?.12:.34,.5],s*.8);
    /* lucarnes : joue, façade, petit toit, creux éclairé */for(const [x,y] of [[-14,16],[13,16]]){const z=-q(y),z1=-q(y+17),Y=y0+y,t=(L,v)=>poly(c,L.map(p=>P(...p)),css(ramp(R.toit,v)));t([[x+6,Y,z-3],[x+6,Y+11,z-3],[x+6,Y+11,z1+3]],.12);t([[x-6,Y-1,z-3],[x-6,Y+11,z-3],[x,Y+19,z-3],[x+6,Y+11,z-3],[x+6,Y-1,z-3]],J<0?.5:.3);creux(c,(X,Y_,Z)=>P(X,Y_,z-3+Z),arc(x,Y+1,3,12,4),4,0,(c,B)=>{c.fillStyle=U(.34+.4*k);c.fill(B)},()=>[css(ramp(R.toit,.2)),U(.5,.8)]);t([[x-8,Y+9,z-5],[x,Y+20.5,z-5],[x,Y+20.5,z1+8],[x-8,Y+9,z1]],J<0?.72:.4);t([[x+8,Y+9,z-5],[x,Y+20.5,z-5],[x,Y+20.5,z1+8],[x+8,Y+9,z1]],J<0?.24:.6);trace(c,[P(x-8,Y+9,z-5),P(x,Y+20.5,z-5),P(x+8,Y+9,z-5)],css(ramp(R.toit,.95),.8),s*.8)}
    /* épi de fer */const e=P(0,y0+H-2,0);trace(c,[e,[e[0],e[1]-24*s]],css(ramp(R.fer,.16)),2.4*s);trace(c,[[e[0]-.6*s,e[1]],[e[0]-.6*s,e[1]-24*s]],css(ramp(R.fer,.75)),.8*s);poly(c,[[e[0]-5*s,e[1]-13*s],[e[0],e[1]-17*s],[e[0]+5*s,e[1]-13*s],[e[0],e[1]-9*s]],css(ramp(R.fer,.6)));poly(c,[[e[0],e[1]-17*s],[e[0]+5*s,e[1]-13*s],[e[0],e[1]-9*s]],css(ramp(R.fer,.24)))}
  return{V,B,petits,porte,centre:P(0,232,0)}}
/* la lumière qui bat : par-dessus la tour cuite, dans le jour de ses fenêtres seulement, puis autour ; T rendu par tour6 (ou par reperes) */
function phare6(c,T,k,L,lueur){if(k<=.01)return;const [X,Y]=T.centre,s=T.V.s;lueur(c,X,Y,220*s,.42*k);lueur(c,X,Y,90*s,.4*k);c.save();c.globalCompositeOperation='screen';for(const b of T.B){const g=c.createRadialGradient(...b.lampe,0,...b.lampe,b.r*.8);g.addColorStop(0,css(ramp(L,.86),.8*k));g.addColorStop(.35,css(ramp(L,.62),.5*k));g.addColorStop(1,css(ramp(L,.4),0));c.fillStyle=g;c.fill(b.jour)}c.restore()}
/* une maison du village vue de trois quarts, d'un peu plus haut : pignon, long mur, un versant et l'épaisseur du toit. d : 1 le long mur est à droite, -1 à gauche. Mêmes réponses que B6.maison */
const maison6=(c,x,y,w,h,s,v,o)=>{const T=(r,v,a)=>css(ramp(o.R[r],v),a==null?1:a),ligne=trace,ogive=(x,y,w,h)=>chemin(arc(x,-y,w,h).map(([a,b])=>[a,-b]));const d=o.d||1,r=rn(s*13+7),a=w*.46,b=w*.6,e=w/60,X=u=>d>0?x+u:x+w-u,mo=a*.62,fu=.2,/* le fond remonte : on regarde de haut */P=(u,k,z)=>[X(u+z*b),y-k-z*b*fu],lu=d>0?.02:.16,Q=(L,f)=>poly(c,L,f),li=(L,f,z)=>ligne(c,L,f,Math.max(.5,z*e));
  /* ombre au sol */c.fillStyle='rgba(5,3,14,.42)';Q([P(-3*e,0,0),P(a+2*e,-2*e,0),P(a+6*e,0,1),P(a,0,1.02),P(0,0,.3)],c.fillStyle);
  /* le long mur, à l'ombre, et l'ombre du toit dessus */Q([P(a,0,0),P(a,0,1),P(a,h,1),P(a,h,0)],T('pierre',v*.5+lu));for(let j=1;j<4;j++)li([P(a,h*j/4,0),P(a,h*j/4,1)],T('pierre',v*.5+lu-.1,.8),.6);for(const z of [.02,.5,.98])Q([P(a,0,z-.025),P(a,0,z+.025),P(a,h,z+.025),P(a,h,z-.025)],T('corne',v*.6));Q([P(a,h,0),P(a,h,1),P(a,h*.7,1),P(a,h*.7,0)],'rgba(5,3,14,.55)');
  /* le pignon, vers nous */const F=[P(0,0,0),P(a,0,0),P(a,h,0),P(a/2,h+mo,0),P(0,h,0)];Q(F,T('pierre',v+.1));for(let j=1;j<5;j++)li([P(0,h*j/4.5,0),P(a,h*j/4.5,0)],T('pierre',v-.02,.75),.55);for(let j=0;j<9;j++){const u=a*(.08+.84*r()),k=h*(.05+.85*r());Q([P(u,k,0),P(u+4*e,k,0),P(u+4*e,k+3*e,0),P(u,k+3*e,0)],T('pierre',v+.16*r(),.7))}
  for(const L of [[P(0,0,0),P(0,h,0)],[P(a,0,0),P(a,h,0)],[P(0,h,0),P(a,h,0)],[P(a/2,h,0),P(a/2,h+mo,0)]])li(L,T('corne',v),2.4);
  /* le versant : des rangs d'ardoises, chacun avec son ombre ; il déborde du mur */const og=.055,bz=3.4*e,R0=(z,k)=>{const u=lp(a+bz,a/2,k),kk=lp(h-bz*1.1,h+mo+1.5*e,k);return P(u,kk,z)},n=w>60?8:w>40?6:5,rv=d>0?.2:.5;Q([R0(-og,0),R0(1+og,0),R0(1+og,1),R0(-og,1)],T('etole',.06));
  for(let j=0;j<n;j++){const k0=j/n,k1=(j+1)/n,m=w>60?11:w>40?8:6;for(let i=0;i<m;i++){const z0=lp(-og,1+og,cl((i+(j%2)*.5-.25)/m)),z1=lp(-og,1+og,cl((i+.94+(j%2)*.5-.25)/m));if(z1-z0<.01)continue;Q([R0(z0,k0+.02),R0(z1,k0+.02),R0(z1,k1),R0(z0,k1)],T('etole',rv+.14*k0+(r()-.5)*.1))}li([R0(-og,k0+.02),R0(1+og,k0+.02)],T('etole',rv+.32,.6),.5)}
  if(o.arr&&r()<.55){/* des ardoises parties, la charpente dessous ; loin de la cheminée */const H=[R0(.06,.62),R0(.1,.4),R0(.17,.42),R0(.19,.24),R0(.3,.22),R0(.34,.38),R0(.42,.4),R0(.44,.6),R0(.36,.66),R0(.33,.8),R0(.2,.78),R0(.17,.64)];Q(H,T('ombre',.05));c.save();c.beginPath();H.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.clip();for(const z of [.13,.25,.37])li([R0(z,0),R0(z,1)],T('corne',.34),1.3);li([R0(0,.5),R0(.5,.5)],T('corne',.26),1);c.restore();li(H.slice(0,9),T('etole',.12,.9),1);li([H[8],H[9],H[10],H[11],H[0]],T('etole',.7,.7),.7)}
  /* la tranche du toit : bas du versant, rives du pignon des deux côtés, faîtage clair */li([R0(-og,0),R0(1+og,0)],T('corne',.2),2.2);li([R0(-og,0),R0(1+og,0)].map(q=>[q[0],q[1]-1*e]),T('etole',.8,.6),.8);const g=(u,k)=>P(u,k,-og),so=g(a/2,h+mo+1.5*e);Q([g(-bz,h-bz*1.1),so,g(a+bz,h-bz*1.1),g(a+bz*.6,h-bz*2),g(a/2,h+mo-3.4*e),g(-bz*.6,h-bz*2)],T('corne',v+.02));Q([g(-bz*.6,h-bz*2),g(a/2,h+mo-3.4*e),g(a+bz*.6,h-bz*2),g(a-1*e,h-bz*3),g(a/2,h+mo-7*e),g(1*e,h-bz*3)],'rgba(5,3,14,.5)');li([g(-bz,h-bz*1.1),so],T('etole',.92,.85),1.2);li([so,g(a+bz,h-bz*1.1)],T('etole',.7,.7),.9);li([so,R0(1+og,1)],T('etole',.95,.85),1.5);
  /* la cheminée, deux faces, assise sur le versant */const z=.62,B_=R0(z,.72),cw=5*e,ch=13*e,dd=d;Q([[B_[0]-cw*.6*dd,B_[1]+2*e],[B_[0]+cw*.5*dd,B_[1]+3*e],[B_[0]+cw*.5*dd,B_[1]-ch],[B_[0]-cw*.6*dd,B_[1]-ch]],T('pierre',v+.16));Q([[B_[0]+cw*.5*dd,B_[1]+3*e],[B_[0]+cw*1.2*dd,B_[1]+1*e],[B_[0]+cw*1.2*dd,B_[1]-ch-1*e],[B_[0]+cw*.5*dd,B_[1]-ch]],T('pierre',v*.4));li([[B_[0]-cw*.8*dd,B_[1]-ch],[B_[0]+cw*.5*dd,B_[1]-ch],[B_[0]+cw*1.4*dd,B_[1]-ch-1*e]],T('pierre',.85),1.8);
  /* fenêtres : deux au pignon, une au long mur ; porte au pignon des maisons proches */if(w>48){const q=P(a*.68,0,0);c.fillStyle=T('corne',.08);c.fill(ogive(q[0],q[1],5.4*e,20*e));c.fillStyle=T('corne',.26);c.fill(ogive(q[0],q[1],4.2*e,18*e))}
  const f1=P(a*.3,h*.42,0),f2=P(a,h*.4,.5),f3=P(a*.5,h*1.02,0),R_=[[f1[0],f1[1],e*.42],[f2[0],f2[1],e*.34]];if(w>48)R_.push([f3[0],f3[1],e*.3]);R_.ch=[B_[0]+cw*.2*dd,B_[1]-ch-2*e];return R_};
/* le bout des terres, vu de loin : la pente, le rempart qui vient de l'horizon et y repart, la tour à son angle. Un seul sol : tout pied tombe dessus. R comme tour6 */
const TERRES={hy:296,g:[[-2300,2300],[-1250,1050],[-640,460],[-250,120],[-50,6]],d:[[2100,2300],[1150,1150],[560,520],[250,190],[50,22]]};
const terres6=(c,x,y,s,o)=>{const V=vue({x,y,s,hy:TERRES.hy}),R=o.R,S=(v,a)=>css(ramp(R.pierre,v),a),A=Z=>['#6a4c9a',.62*cl((Z-60)/1500)],au=(P,Y)=>P.map(([X,Z])=>V.M(X,Y,Z)),G=[...au(TERRES.g,5),...au(TERRES.d,5).reverse()];
  G.unshift([-200,G[0][1]]);G.push([1160,G[G.length-1][1]]);const g=c.createLinearGradient(0,340,0,545);g.addColorStop(0,css(mx(ramp(R.pierre,.3),'#6a4c9a',.4)));g.addColorStop(.3,S(.25));g.addColorStop(1,S(.15));poly(c,[...G,[1160,560],[-200,560]],g);LB.vol.B(c,null,[-190,y-20,1340,190],230,S(.6,.09),5,-.05,60,4);LB.vol.B(c,null,[-190,y,1340,170],180,'rgba(5,3,14,.2)',6,-.05,70,5);
  return tour6(c,{x,y,s,hy:TERRES.hy,k:o.k,R,air:A,murs:{g:TERRES.g,d:TERRES.d}})};
/* quelqu'un dans la pièce, derrière l'appui de la fenêtre i : f(c) le peint du haut de la tête (y 0) à l'appui (y 100), x 0 au milieu ; H ce qu'on en voit. Le mur, l'arc et l'appui passent devant */
const auJour=(c,T,i,H,dx,f)=>{const b=T.B[i],Z=15,X=b.x-Z*Math.tan(T.V.o.a)+dx,q=b.p(X,b.y-.5,Z),e=b.p(X,b.y-.5+H,Z),z=(q[1]-e[1])/100;c.save();c.clip(b.jour);c.translate(q[0],e[1]);c.scale(z,z);f(c);c.restore()};
Object.assign(LB.vol,{maison6,terres6,auJour,vue,nappe,boite,creux,arc,chemin,baie,fut,tourelle6,rempart6,tour6,phare6})}
