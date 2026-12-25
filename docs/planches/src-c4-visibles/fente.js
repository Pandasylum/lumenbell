/* ---------- FT : une fente dans une matière, commune aux trois scènes (la méthode d'EL.fente, docs/planches/src-contres-rages/elements.js) ----------
   Le vide, la paroi du fond qu'on aperçoit, l'arête proche qui prend la lumière. Au codage : dans shared/js/23-fx-kit.js, une seule fois pour tous les chapitres. */
const FT=(()=>{const {HZ,lp}=LB.grands;
/* P : ses points à l'écran ; l(i, u) : demi-largeur au point i ; T : [vide, paroi, arête] ; e : écrasement du sol vu de biais */
function fente(c,P,l,T,sd,e){const n=P.length-1;if(n<1)return;const U=[],B=[],m=[];for(let i=0;i<=n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,h=l(i,i/n)*(.55+.9*HZ(P[i][2]==null?i:P[i][2],sd)),nx=-dy/d*h,ny=dx/d*h*e,s=ny>0?1:-1;U.push([P[i][0]-nx*s,P[i][1]-Math.abs(ny)-h*.18]);B.push([P[i][0]+nx*s,P[i][1]+Math.abs(ny)+h*.18]);m.push(h)}
  const f=(A,col)=>{c.fillStyle=col;c.beginPath();A.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};
  f(U.concat(B.slice().reverse()),T[0]);f(U.concat(U.map((p,i)=>[lp(p[0],B[i][0],.42),lp(p[1],B[i][1],.42)]).reverse()),T[1]);
  c.fillStyle=T[2];c.beginPath();B.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));for(let i=n;i>=0;i--)c.lineTo(B[i][0]-.3,B[i][1]+Math.min(1.5,.35+m[i]*.32));c.closePath();c.fill()}
/* coupe une ligne brisée en pas courts et inégaux : les bords d'une cassure ne sont jamais droits */
function casse(P,pas,j,sd){const L=[];for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(d/pas));for(let k=0;k<n;k++){const u=k/n,q=k?(HZ(i*31+k,sd)-.5)*j:0;L.push([lp(a[0],b[0],u)-(b[1]-a[1])/(d||1)*q,lp(a[1],b[1],u)+(b[0]-a[0])/(d||1)*q,i*31+k])}}L.push(P[P.length-1].concat(999));return L}
return{fente,casse}})();
