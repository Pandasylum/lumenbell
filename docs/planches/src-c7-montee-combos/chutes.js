/* ================= CHU : la chute des géants, après le contre =================
   Même instant, même durée que la casse commune (OM.casse) ; chaque géant tombe à sa façon : son geantN.js donne chute(c, O, u, h, o).
   O le corps peint, figé au choc ; u secondes depuis le choc ; h le point touché ; o.I ses points (tete, foyer…) ; o.cle change à chaque combat. Rend 1 quand il n'en reste rien. */
const CHU=(()=>{const D=1.75;
/* un bout du corps, découpé dans P, déplacé de m [dx, dy, angle, pivot x, pivot y, échelle x, échelle y] */
const bout=(c,O,P,m,al)=>{if(al<=0)return;c.save();c.globalAlpha*=al==null?1:al;c.translate(m[3]+m[0],m[4]+m[1]);c.rotate(m[2]);c.scale(m[5]==null?1:m[5],m[6]==null?1:m[6]);c.translate(-m[3],-m[4]);c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip();OM.pose(c,O);c.restore()};
/* la lumière du coup dans une fente, qui s'éteint. dans : seulement sur ce qui est déjà peint */
const fente=(c,L,k,dans)=>{if(k<=0)return;c.save();c.globalCompositeOperation=dans?'source-atop':'screen';c.lineJoin='round';for(const [l,a,q] of [[16,.16,'#ffb84a'],[7,.36,'#ffcf7a'],[2.4,.95,'#fffdf0']]){c.globalAlpha=a*k;c.strokeStyle=q;c.lineWidth=l;c.beginPath();L.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}c.restore()};
/* des points pris dans sa vraie silhouette, tirés une fois par chute */
let PT={};const points=(O,n,cle)=>{if(PT.cle===cle&&PT.n===n)return PT.L;const e=document.createElement('canvas'),W=e.width=72,H=e.height=72,g=e.getContext('2d',{willReadFrequently:true});g.drawImage(O.e,0,0,O.W,O.H,0,0,W,H);const d=g.getImageData(0,0,W,H).data,A=[],L=[];for(let i=0;i<W*H;i++)if(d[i*4+3]>150)A.push(i);for(let i=0;i<n&&A.length;i++){const k=A[Math.floor(HZ(i,301)*A.length)];L.push([O.B[0]+(k%W+HZ(i,302))*O.W/O.d/W,O.B[1]+(Math.floor(k/W)+HZ(i,303))*O.H/O.d/H])}PT={cle,n,L};return L};
/* le corps rongé : part(x, y) l'instant où chaque endroit s'en va ; le bord prend la lumière col. Grille fine, bords brisés */
const ronge=(c,O,u,part,col)=>{const N=26,M=22,B=O.B,w_=(B[2]-B[0])/N,h_=(B[3]-B[1])/M,V=(i,j)=>[B[0]+w_*(i+(HZ(i*31+j,311)-.5)*.8),B[1]+h_*(j+(HZ(i*17+j*7,312)-.5)*.8)];let reste=0;const R=OM.calque('ronge',B,O.d,g=>{OM.pose(g,O);const P=[],F=[];for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=V(i,j),b=V(i+1,j),d=V(i+1,j+1),e=V(i,j+1),v=u-part((a[0]+d[0])/2,(a[1]+d[1])/2)-.08*HZ(i*N+j,313);if(v>0)P.push([a,b,d,e]);else{reste=1;if(v>-.13)F.push([a,b,d,e,1+v/.13])}}
 g.globalCompositeOperation='source-atop';for(const q of F){g.globalAlpha=.85*q[4]*q[4];g.fillStyle=col;g.beginPath();q.slice(0,4).forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.fill()}g.globalAlpha=1;g.globalCompositeOperation='destination-out';g.fillStyle='#000';g.strokeStyle='#000';g.lineWidth=.9;for(const q of P){g.beginPath();q.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fill();g.stroke()}});if(reste)OM.pose(c,R);return!reste};
/* une ligne brisée de haut en bas, la coupure */
const coupure=(x0,y0,x1,y1,n,am,sd)=>Array.from({length:n+1},(_,i)=>[lp(x0,x1,i/n)+(i%2?1:-1)*am*(.4+.6*HZ(i,sd)),lp(y0,y1,i/n)]);
return{D,bout,fente,points,ronge,coupure}})();
