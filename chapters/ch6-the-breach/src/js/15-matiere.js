/* ================= Matière des sorts du C6 : la poussière de pierre, le fer, la flamme violette =================
   Reprise de la matière de la planche C5 (src-c5-p1/cendre.js), à la teinte du chapitre. Mate, trois tons, aucun contour ; seule la lumière violette brille. */
K6.R.poudre=['#100c1a','#282136','#483e57','#70637e','#9c8da6','#cabdcd','#f0e7ee'];
const CD=(()=>{const {T,TAU,cl,lp,rn,poly,brise,lisse,ligne}=K6,PI=Math.PI,H2=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)},ez=u=>{u=cl(u);return u*u*(3-2*u)};
/* ton de la cendre selon l'endroit : plein jour sous la brèche, pénombre ailleurs, un peu de chaud près du Veilleur */
const jour=x=>.5+.1*ez((x-420)/160)*(1-ez((x-860)/120));
/* la poussière, les grains et la bouffée de tout le jeu (LB.matiere, shared/js/29-matiere.js), à la teinte du chapitre */
const M=LB.matiere;
function nuage(c,B,v,a){M.nuage(c,K6.R.poudre,B,v,a)}
/* grains : éclats de cendre en l'air, P = [x, y, taille, angle] */
function grains(c,P,v,a){M.grains(c,K6.R.poudre,P,v,a)}
/* bouffée : la poussière chassée roule à ras de la dalle, monte en se déchirant, et des grains retombent. d âge (s), l largeur, h hauteur, o.vx dérive, o.dur */
function bouffee(c,x,y,d,l,h,seed,o){o=o||{};M.bouffee(c,K6.R.poudre,x,y,d,l,h,seed,{dur:o.dur,vx:o.vx,v:(o.v==null?jour(x):o.v)-.06,g:o.g||26})}
/* ce que le bout du bâton emporte : la cendre décrochée le long du geste, qui retombe. f(t) -> bout */
function emporte(c,t,t0,t1,f,k,seed){if(t<t0||t>t1+.8)return;const G=[],F=[],N=22;for(let i=0;i<=N;i++){const s=lp(t0,t1,i/N),d=t-s;if(d<0)break;const p=f(s),q=f(s-.02),vx=(p[0]-q[0])/.02,vy=(p[1]-q[1])/.02,m=cl((Math.hypot(vx,vy)-220)/900);if(m<.05)continue;
    for(let j=0;j<Math.round(3+3*k);j++){const a=H2(i*7+j,seed)-.5,b=H2(i*7+j,seed+1),e=1-Math.exp(-d*6),vie=.35+.45*b;if(d>vie)continue;const u=d/vie,x=p[0]+a*(10+30*u)*k+vx*.05*b*e,y=p[1]+(b-.5)*(8+20*u)+vy*.04*b*e+230*d*d;(j%4?G:F).push([x,y,(j%4?1.2+2.4*b:.2+.26*b)*(1-u*.55)*Math.sqrt(k),i+j+d*9])}}
  grains(c,G,.74,.9);for(const q of F)flocon(c,q[0],q[1],q[3],q[2])}
/* sillon : sous la course, ce sont les vraies dalles du lieu qui se soulèvent et basculent (pierre6.js) ; elles retombent à leur place. P points, u part parcourue ; o.al : ce qui reste levé */
function sillon(c,P,u,t,seed,o){o=o||{};const al=o.al==null?1:o.al;if(u<=0||al<=0)return;const n=P.length-1,at=k=>{const m=cl(k)*n,i=Math.min(n-1,m|0),f=m-i;return[lp(P[i][0],P[i+1][0],f),lp(P[i][1],P[i+1][1],f)]},p=at(u),x0=P[0][0],L=Math.min(x0,p[0]),R=Math.max(x0,p[0]),e=u<1?0:40;
  /* le front : les dalles s'ouvrent à mesure qu'il passe */c.save();c.beginPath();c.moveTo(L-e,380);c.lineTo(R+40,380);c.lineTo(R+40,560);c.lineTo(L-e-26,560);c.closePath();c.clip();soulevees(c,P,seed,al);c.restore();
  /* à la tête, des morceaux sautent */if(u<1)for(let i=0;i<14;i++){const k=u-.02-.022*i;if(k<0)break;const q=at(k),d=(u-k)*7,a=H2(i+(k*30|0),seed),h=(26+44*a)*4*cl(d)*(1-cl(d)),z=(4+6*H2(i,seed+1))*(1-.4*cl(d));if(d<1)morceau(c,q[0]+(a-.5)*26,q[1]+2-h,0,[z,z*.7,z*.6],[d*5+i,d*4+i*2,i],'pierre',.36,seed+i)}}
/* la crête qui court dans le sillon : boules qui montent à la tête et s'affaissent derrière */
function crete(c,P,u,t,h,seed){if(u<=0||u>=1.35)return;const n=P.length-1,at=k=>{const m=cl(k)*n,i=Math.min(n-1,m|0),f=m-i;return[lp(P[i][0],P[i+1][0],f),lp(P[i][1],P[i+1][1],f)]},B=[],G=[],f=u>1?1-(u-1)/.35:1;for(let i=0;i<26;i++){const k=u-i*.017;if(k<0||k>1)continue;const p=at(k),e=Math.exp(-i*.12)*f,z=H2(i+Math.floor(k*40),seed),r=(5+h*.28*z)*(.35+.65*e)*Math.min(1,(i+1.5)/3);B.push([p[0]+(z-.5)*14,p[1]-h*e*(.2+.75*H2(i+Math.floor(k*40),seed+2))-r*.3,r]);if(i<9)G.push([p[0]-12+(z-.5)*50,p[1]-h*e*(.7+1.1*z),1.4+2*z,i+t*9])}nuage(c,B,jour(at(cl(u))[0]));grains(c,G,.85)}
/* flocon de cendre : petite plaque mate, deux tons (élément du vortex) */
function flocon(c,x,y,a,s){c.save();c.translate(x,y);c.rotate(a);c.scale(s*2.100,s*2.1);poly(c,[[-7,-1],[-3,-4],[3,-3],[7,0],[3,3.6],[-4,3]],T('poudre',.26));poly(c,[[-7,-1],[-3,-4],[3,-3],[6,-.6],[1,.8],[-4,1]],T('poudre',.6));c.restore()}
/* tourbillon : filets et flocons de cendre qui tournent autour de (x, y), rayon r ; dev : la moitié de devant */
function tourbillon(c,t,x,y,r,dev,v,a){if(r<3)return;c.save();c.globalAlpha*=a==null?1:a;for(let i=0;i<22;i++){const z=H2(i,51),w=H2(i,52),R=r*(.34+.78*z),b=i*2.399+t*(5.4-2.6*z),l=.7+.8*w,m=Math.sin(b+l*.5);if((m>0)!==!!dev)continue;LB.fx.virgule(c,x,y+(w-.5)*r*.7,R,R*(.34+.12*w),b,b+l,(3+r*.13*w),T('poudre',cl(v+(dev?.1:-.2)+(i%3-1)*.1)))}
  const F=[];for(let i=0;i<26;i++){const z=H2(i,55),b=i*2.399+t*(6-3*z),R=r*(.5+.75*z);if((Math.sin(b)>0)!==!!dev)continue;F.push([x+Math.cos(b)*R,y+Math.sin(b)*R*.4+(H2(i,56)-.5)*r*.9,b,.22+.3*H2(i,57)])}for(const q of F)flocon(c,...q);c.restore()}
const VX=LB.vortex.make();VX.NOY.t.poudre=['#1c1628','#4a4058','#8a7b96','#efe6ee'];
/* chaîne-fouet : K = [[t, [p0, p1, p2, p3]], …] formes clés ; chaque point suit avec un retard qui grandit vers le bout */
const cle=(K,t)=>{if(t<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++){const [a,A,e]=K[i],[b,Z]=K[i+1];if(t<b){const u=(t-a)/(b-a),k=e==='in'?u*u:e==='out'?1-(1-u)*(1-u):e==='lin'?u:ez(u);return A.map((p,j)=>[lp(p[0],Z[j][0],k),lp(p[1],Z[j][1],k)])}}return K[K.length-1][1]};
const bz=(r,k)=>{const q=1-k,a=q*q*q,b=3*q*q*k,d=3*q*k*k,e=k*k*k;return[a*r[0][0]+b*r[1][0]+d*r[2][0]+e*r[3][0],a*r[0][1]+b*r[1][1]+d*r[2][1]+e*r[3][1]]};
function fouet(KY,t,lag,anc,sol){const P=[],N=40;for(let i=0;i<=N;i++){const u=i/N,p=bz(cle(KY,t-lag*u),u);if(sol)p[1]=Math.min(p[1],sol);P.push(p)}if(anc){const dx=anc[0]-P[0][0],dy=anc[1]-P[0][1];P.forEach((p,i)=>{const w=Math.pow(1-i/N,3);p[0]+=dx*w;p[1]+=dy*w})}return P}
/* maillons le long d'une ligne de points : pas constant, un de face, un de champ ; ombre au sol si sol est donné */
function maillons(c,P,s,v,o){return CH6.fil(c,P,s*.92,v,o);o=o||{};const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const tot=L[L.length-1],pas=s*1.62,n=Math.max(1,Math.floor(tot/pas)),M=[];let j=0;for(let i=0;i<=n;i++){const d=Math.min(tot,i*tot/n);while(j<L.length-2&&L[j+1]<d)j++;const f=(d-L[j])/((L[j+1]-L[j])||1);M.push([lp(P[j][0],P[j+1][0],f),lp(P[j][1],P[j+1][1],f),Math.atan2(P[j+1][1]-P[j][1],P[j+1][0]-P[j][0])])}
  if(o.sol){c.fillStyle='rgba(5,5,9,.34)';c.beginPath();for(const [x,y] of M){const h=o.sol-y;if(h>230)continue;c.moveTo(x+s,o.sol+2);c.ellipse(x,o.sol+2,s*(1.1-h/400),s*.26,0,0,TAU)}c.fill()}
  M.forEach(([x,y,a],i)=>{const f=i%2;c.save();c.translate(x,y);c.rotate(a);for(const [w,z,d] of [[s*.5,v*.42,0],[s*.38,v*.86,-s*.04],[s*.12,v+.26,-s*.1]]){c.strokeStyle=T('fer',z);c.lineWidth=w;c.beginPath();c.ellipse(0,d,s*1.05,f?s*.2:s*.62,0,0,TAU);c.stroke()}c.restore()});return M}
/* choc sur la garde : ce qui frappe repart vers lui ; lumière chaude de la lanterne au contact, cendre renvoyée */
function choc(c,x,y,d,k,seed){if(d<0||d>.9)return;const e=cl(d/.12),f=1-cl(d/.32);if(f>0)impact6(c,x,y,d,.5+.3*k,seed+3,-.12);LB.fx.gerbe(c,x+6,y,cl(d/.7),14,110*k,'#ffd58a',seed+3)}
return{tourbillon,nuage,grains,bouffee,emporte,sillon,crete,flocon,VX,fouet,maillons,choc,jour,H2,ez,bz,cle}})();
