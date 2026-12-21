/* ---------- Boss de la phase III : la souche du Bois-Sourd (forme I), puis le cerf de bois (forme II). Ici : outils, couleurs d'accent et poses par défaut, lus par les scènes (48-p3-fx.js).
   Le dessin est dans 45-p3-corps.js (planche docs/planches/c3-p3-refonte.html, décision 2026-12-21-c3-souche-cerf). Aucun Math.random : graines.
   Paliers du cerf (pal) : 2 cerf, 3 poitrail ouvert et floraison, 4 bois brisé, épines, fleurs fanées. ---------- */
const B3=(()=>{
const rnd=s=>{s=Math.abs(s|0)%2147483646+1;return()=>(s=(s*16807)%2147483647)/2147483647};
const cl=(v,a,b)=>v<a?a:v>b?b:v,sm=u=>{u=cl(u,0,1);return u*u*(3-2*u)},ez=u=>1-Math.pow(1-cl(u,0,1),3),ei=u=>{u=cl(u,0,1);return u*u};
const pg=(t,a,b)=>cl((t-a)/(b-a),0,1),bump=(t,a,b,c)=>t<=a||t>=c?0:t<b?sm((t-a)/(b-a)):1-sm((t-b)/(c-b));
const beat=t=>Math.pow(.5+.5*Math.sin(t*TAU/.45),3);
const L2=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)];
const PET=['#cfe0b0','#e3d2c4','#b8c99a'],WILT=['#5a4630','#46382a','#6b5638'];
const AMB=['rgba(255,190,80,.5)','#ffae2a','#ffe08a','#fffbea'];
/* tracés */
function polyP(pts){const p=new Path2D();pts.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath();return p}

function bzp(a,m,b,n){const P=[];for(let i=0;i<=n;i++){const u=i/n;P.push([(1-u)*(1-u)*a[0]+2*(1-u)*u*m[0]+u*u*b[0],(1-u)*(1-u)*a[1]+2*(1-u)*u*m[1]+u*u*b[1]])}return P}
/* bande effilée le long d'une polyligne (même sens de tracé partout : les unions restent pleines) */
function strip(P,w0,w1,pow){const N=P.length,A=[],B=[];for(let i=0;i<N;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(N-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,u=i/(N-1),w=(w0+(w1-w0)*Math.pow(u,pow||1))/2;
  A.push([P[i][0]-dy/l*w,P[i][1]+dx/l*w]);B.push([P[i][0]+dy/l*w,P[i][1]-dx/l*w])}return A.concat(B.reverse())}
/* clignement irrégulier (cycle des Chapitres I et II) */
const CYC=[[5.2,1.4],[2.6,.9],[7.8,2.2],[3.4,.6],[4.4,1.8],[2.1,1.1]].map(([a,b])=>[a+b-.16,.16]),CL=CYC.reduce((s,[a,b])=>s+a+b,0);
function blink(t){t=((t%CL)+CL)%CL;for(const[on,off]of CYC){if(t<on)return 1;t-=on;if(t<off)return Math.abs(t/off*2-1);t-=off}return 1}
const SC=.84;   /* échelle du cerf */
/* pose par défaut du cerf ; tout est surchargé par les scènes */
function stagPose(o){return Object.assign({x:700,y:498,sc:SC,bx:0,drop:0,pitch:0,neck:0,head:0,feet:{},pal:2,bloom:0,open:0,grow:0,eyes:1,vein:0,rage:0,jaw:0,ear:0,antN:null,lie:0,t:0,ink:0,moss:1,trail:0},o||{})}
function stumpPose(o){return Object.assign({x:700,y:474,t:0,lift:0,shake:0,lean:0,rise:0,antRise:0,eyes:1,vein:0,crack:0,split:0,armL:null,armR:null,trail:0,tear:0,alpha:1},o||{})}
/* éclats d'écorce : volent puis restent au sol (sol local y) */

function makeChunks(seed,n,x,y,spread,gy0,t0,col){const r=rnd(seed),L=[];for(let i=0;i<n;i++){const vx=(r()-.5)*spread,vy=-120-r()*220,gy=gy0+r()*30,s=5+r()*11;
  const pts=[[-s,-s*.4],[s*.8,-s*.6],[s,s*.3],[-s*.3,s*.5]];const disc=vy*vy+4*380*(gy-y),land=(-vy+Math.sqrt(Math.max(0,disc)))/(2*380);
  L.push({x:x+(r()-.5)*40,y,vx,vy,gy,land,r0:r()*6,vr:(r()-.5)*12,rest:(r()-.5)*.6,pts,col:col||(i%3?'#1e2116':'#2c2c1d'),t0:t0+r()*.15})}return L}

return{stagPose,stumpPose,makeChunks,blink,AMB,PET,WILT,polyP,strip,bzp,rnd,beat,pg,bump,sm,ez,ei,cl,L2,SC}
})();
