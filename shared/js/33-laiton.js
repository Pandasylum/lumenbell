/* ---------- LB.laiton : la dorure commune (Kevin, 28 déc. 2026 : « contours qui font autocolant ou l'effet dorée qui fait bizarre ») ----------
   Du laiton ancien, plat : une tranche, une ombre, un bord au jour, l'usure. Jamais un tube : pas de bout rond, pas de reflet qui court d'un bout à l'autre, pas de boule à point blanc.
   LB.laiton(T, r) : dans la palette du chapitre, T(rôle, v, a) -> couleur, r son rôle doré ('laiton' d'ordinaire) ; la teinte est donc celle du lieu.
   LB.laiton.de([tons, du sombre au clair], reflet) : la même, tirée des tons d'un endroit ; reflet : la couleur de sa lumière sur les bords.
   .filet(c,P,w,v,r,o) une bande posée le long de points, w sa largeur, v son ton. Mêmes arguments que l'ancien `galon`. 4 traits, 3 sous 2,2 de large (`galon` en coûtait 3).
      o.droit : sans arrondir les angles ; o.ferme : elle se referme ; o.sd : son usure ; o.ombre 0 : sans ombre (posée sur du vide) ; o.jour [x,y] : d'où vient la lumière.
   .clous(c,P,v,q,r) des rivets forgés, d'un coup, q leur rayon. Mêmes arguments que l'ancien `clous`. .rivet(c,x,y,q,v,r) un seul.
   .bague(c,x,y,l,h,v,r,o) un collier autour d'un fût : l sa demi-largeur, h sa hauteur, o.co ce qu'il bombe vers le bas, o.sd.
   .bord(c,R,o) la jante d'un médaillon, centrée en 0,0 : o.r, o.v, o.sd, o.n (facettes).
   .jante(c,p,n,pr,o) une bande qui suit une courbe ; p(t,k) le point, t le long (0 à 1), k en travers (0 dehors, 1 dedans) ; pr = [[k0,k1,pente]] ses faces, pente 1 tournée vers le dehors, -1 vers le dedans, 0 à plat. */
LB.laiton=(()=>{const TAU=Math.PI*2,cl=v=>v<0?0:v>1?1:v,lp=(a,b,u)=>a+(b-a)*u,JO=[-.55,-.83],
  bruit=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
/* le tracé, arrondi par ses milieux, et de quel côté regarde chaque bout */
const pas=(P,o)=>{const n=P.length,L=[];if(o.droit||n<3){for(const p of P)L.push(p);if(o.ferme)L.push(P[0])}else{const q=(a,b,d,m)=>{for(let i=1;i<=m;i++){const u=i/m,k=1-u;L.push([k*k*a[0]+2*k*u*b[0]+u*u*d[0],k*k*a[1]+2*k*u*b[1]+u*u*d[1]])}},mi=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  if(o.ferme){L.push(mi(P[n-1],P[0]));for(let i=0;i<n;i++)q(mi(P[(i+n-1)%n],P[i]),P[i],mi(P[i],P[(i+1)%n]),6)}else{L.push(P[0]);for(let i=1;i<n-1;i++)q(i===1?P[0]:mi(P[i-1],P[i]),P[i],i===n-2?P[n-1]:mi(P[i],P[i+1]),n<5?9:6)}}return L};
const forge=(T,R0,reflet)=>{R0=R0||'laiton';
 const filet=(c,P,w,v,r,o)=>{o=o||{};r=r||R0;v=v||.5;const L=pas(P,o),n=L.length;if(n<2)return;const J=o.jour||JO,sd=o.sd||n+w*7|0,fin=w<2.2,e=w*.36,
   /* le côté de chaque tronçon et ce qu'il regarde */N=L.slice(1).map((b,i)=>{const a=L[i],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1,nx=-y/l,ny=x/l;return[nx,ny,nx*J[0]+ny*J[1]]}),   D=[0];for(let i=1;i<n;i++)D.push(D[i-1]+Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));const tot=D[n-1];
  const tout=(dx,dy,col,l)=>{c.strokeStyle=col;c.lineWidth=l;c.beginPath();for(let i=0;i<n;i++)c[i?'lineTo':'moveTo'](L[i][0]+dx,L[i][1]+dy);if(o.ferme)c.closePath();c.stroke()},
   /* un bout de bord, de d0 à d1 : cote 1 du côté du jour, -1 du côté de l'ombre, 0 au milieu */bout=(d0,d1,cote,k)=>{let m=0;for(let i=1;i<n;i++){if(D[i]<=d0||D[i-1]>=d1)continue;const a=N[i-1],g=(a[2]<0?-1:1)*cote*k,q=(D[i]-D[i-1])||1;for(const u of [Math.max(0,(d0-D[i-1])/q),Math.min(1,(d1-D[i-1])/q)])c[m++?'lineTo':'moveTo'](lp(L[i-1][0],L[i][0],u)+a[0]*g,lp(L[i-1][1],L[i][1],u)+a[1]*g)}};
  c.save();c.lineCap='butt';c.lineJoin='round';
  /* la tranche et l'ombre qu'elle porte */if(o.ombre!==0)tout(w*.08,w*.14,T(r,.05),w+Math.min(1.6,.7+w*.16));
  tout(0,0,T(r,v),w);
  /* l'ombre du bord bas, puis le jour : des bouts courts, rongés, plus serrés là où la bande se tourne vers la lumière */if(!fin){c.strokeStyle=T(r,cl(v-.26));c.lineWidth=w*.24;c.beginPath();const g=Math.max(5,w*4.5);for(let d=0,i=0;d<tot-.5;i++){const l=g*(.5+1.5*bruit(i,sd));bout(d,Math.min(tot,d+l),-1,e);d+=l+g*.22*bruit(i,sd+1)}c.stroke()}
  {const g=Math.max(5,w*5);c.strokeStyle=reflet||T(r,cl(v+.27));c.lineWidth=Math.max(.45,w*.2);c.beginPath();for(let d=g*.4*bruit(3,sd),i=0;d<tot-.5;i++){let j=1;while(j<n-1&&D[j]<d)j++;const f=Math.abs(N[j-1][2]),l=g*(.25+1.1*bruit(i,sd+2))*(.35+f);if(bruit(i,sd+3)<.3+.6*f)bout(d,Math.min(tot,d+l),1,e);d+=l+g*(.25+.9*bruit(i,sd+4))*(1.35-f)}c.stroke()}
  c.restore()};
 /* un rivet forgé : une tête aplatie au marteau, ses pans, son ombre. Tous d'un coup : trois tracés pour la rangée */
 const clous=(c,P,v,q,r)=>{r=r||R0;v=v||.56;q=q||2.1;const tour=(k,dx,dy,f)=>{for(let i=0;i<P.length;i++){const [x,y]=P[i],a0=bruit(i,5)*TAU;f(x+dx*q,y+dy*q,a0,i,k*q)}},pan=(x,y,a0,i,R)=>{for(let j=0;j<7;j++){const a=a0+j*TAU/7,l=R*(.9+.18*bruit(i*7+j,9));c[j?'lineTo':'moveTo'](x+Math.cos(a)*l,y+Math.sin(a)*l)}c.closePath()};
  c.fillStyle=T(r,.05,.8);c.beginPath();tour(1.16,.24,.4,pan);c.fill();c.fillStyle=T(r,cl(v-.2));c.beginPath();tour(1,0,0,pan);c.fill();c.fillStyle=T(r,v);c.beginPath();tour(.74,-.12,-.16,pan);c.fill();
  /* le pan tourné vers le jour */if(q>1.2){c.fillStyle=reflet||T(r,cl(v+.24));c.beginPath();tour(1,0,0,(x,y,a0,i,R)=>{const a=-2.16+.3*(bruit(i,11)-.5);c.moveTo(x+Math.cos(a-.62)*R*.9,y+Math.sin(a-.62)*R*.9);c.lineTo(x+Math.cos(a)*R*.98,y+Math.sin(a)*R*.98);c.lineTo(x+Math.cos(a+.62)*R*.9,y+Math.sin(a+.62)*R*.9);c.lineTo(x+Math.cos(a+.45)*R*.6,y+Math.sin(a+.45)*R*.6);c.lineTo(x+Math.cos(a-.45)*R*.6,y+Math.sin(a-.45)*R*.6);c.closePath()});c.fill()}};
 const rivet=(c,x,y,q,v,r)=>{c.save();c.translate(x,y);clous(c,[[0,0]],v,q,r);c.restore()};
 const jante=(c,p,n,pr,o)=>{o=o||{};const R=o.r||R0,v=o.v==null?.5:o.v,sd=o.sd||1;for(const [k0,k1,s] of pr)for(let i=0;i<n;i++){const a=i/n,b=Math.min(1,(i+1.12)/n),A=p(a,k0),B=p(b,k0),C=p(b,k1),D=p(a,k1),e=p(a,0),f=p(a,1),l=Math.hypot(e[0]-f[0],e[1]-f[1])||1,d=((e[0]-f[0])*JO[0]+(e[1]-f[1])*JO[1])/l,u=i/n*(o.taches||9),j=Math.floor(u),w=u-j,m=lp(bruit(j,sd),bruit(j+1,sd),w*w*(3-2*w));c.fillStyle=T(R,cl(v+(s?s*d*.4:.05)+(m-.5)*.2+(bruit(i,sd+7)-.5)*.05));c.beginPath();c.moveTo(...A);c.lineTo(...B);c.lineTo(...C);c.lineTo(...D);c.fill()}};
 const bord=(c,R,o)=>{o=o||{};const r=o.r||R0,v=o.v==null?.5:o.v,sd=o.sd||1;jante(c,(t,k)=>{const a=t*TAU,q=R*(1-.24*k)*(1+.008*Math.sin(a*5+sd));return[Math.cos(a)*q,Math.sin(a)*q]},o.n||56,[[0,.24,1],[.24,.7,0],[.7,1,-1]],{r,v,sd});
  /* le reflet, cassé, là où la jante regarde le jour */c.strokeStyle=reflet||T(r,.94,.8);c.lineWidth=R*.028;c.lineCap='butt';c.beginPath();for(const [a,b] of [[3.5,3.9],[4.02,4.5],[4.66,4.8]]){c.moveTo(Math.cos(a)*R*.945,Math.sin(a)*R*.945);c.arc(0,0,R*.945,a,b)}c.stroke();c.fillStyle=T(r,.12,.55);c.beginPath();for(let i=0;i<9;i++){const a=bruit(i,sd+4)*TAU,q=R*(.8+.16*bruit(i,sd+5)),x=Math.cos(a)*q,y=Math.sin(a)*q,g=R*(.012+.014*bruit(i,sd+6));c.moveTo(x+g,y);c.arc(x,y,g,0,TAU)}c.fill();
  if(R>12)clous(c,[0,1,2,3].map(i=>{const a=(i+.5)*TAU/4;return[Math.cos(a)*R*.885,Math.sin(a)*R*.885]}),v+.06,R*.06,r)};
 const bague=(c,x,y,l,h,v,r,o)=>{o=o||{};r=r||R0;v=v||.5;const co=o.co==null?h*.3:o.co,sd=o.sd||7,n=o.n||12,p=(t,k)=>{const a=(t-.5)*Math.PI;return[x+Math.sin(a)*l,y+h*k+Math.cos(a)*co]},face=(k0,k1,f)=>{for(let i=0;i<n;i++){const a=i/n,b=Math.min(1,(i+1.1)/n);c.fillStyle=T(r,cl(f((a+b)/2,i)));c.beginPath();c.moveTo(...p(a,k0));c.lineTo(...p(b,k0));c.lineTo(...p(b,k1));c.lineTo(...p(a,k1));c.fill()}},G=o.g==null?.36:o.g/* où tombe le jour, 0 à gauche, 1 à droite */;
  face(-.04,1.34,()=>.05);face(0,1,(t,i)=>v+.16-Math.abs(t-G)*.62+(bruit(i,sd)-.5)*.1);face(0,.2,(t,i)=>v+.34-Math.abs(t-G)*.8-(bruit(i,sd+1)<.3?.2:0));face(.8,1,(t,i)=>v-.2-Math.abs(t-G)*.3)};
 return{filet,galon:filet,clous,rivet,bague,bord,jante,T,r:R0}};
const F=(T,r,reflet)=>forge(T,r,reflet);
F.de=(L,reflet)=>{const h=L.map(q=>[1,3,5].map(k=>parseInt(q.slice(k,k+2),16)));return forge((r,v,a)=>{const t=cl(v)*(h.length-1),i=Math.min(h.length-2,t|0),q=h[i].map((x,k)=>Math.round(lp(x,h[i+1][k],t-i))).join();return a==null?`rgb(${q})`:`rgba(${q},${a})`},'laiton',reflet)};
return F})();
