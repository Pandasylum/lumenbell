/* ---------- Boss de la P1 : les neuf égarés, de trois quarts, reliés par des racines (planche validée docs/planches/c3-boss-p1.html, 7 déc. 2026). Dessin seul : l'état vient de S (20-p1-logic.js). ---------- */
let X=null;
const TAU=6.2832,FOG=[30,58,44];let HZ=0;
const RN=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const beat=t=>Math.pow(.5+.5*Math.sin(t*Math.PI*2/.45),3);
/* brume : mélange de toute couleur vers le vert profond (profondeur des rangées) */
const MXC=new Map();   /* mx mémorisé par (brume, couleur) : même résultat, sans relire la couleur à chaque tracé */
function mx(c){if(!HZ||!c||typeof c!=='string')return c;const key=HZ+'|'+c;let v=MXC.get(key);if(v===undefined){v=mx0(c);if(MXC.size>4000)MXC.clear();MXC.set(key,v)}return v}
function mx0(c){let r,g,b,a=1,m;
  if(c[0]==='#'){const n=c.length===4?c.replace(/./g,(d,i)=>i?d+d:'#'):c;r=parseInt(n.slice(1,3),16);g=parseInt(n.slice(3,5),16);b=parseInt(n.slice(5,7),16)}
  else if((m=c.match(/rgba?\(([^)]+)\)/))){const p=m[1].split(',');r=+p[0];g=+p[1];b=+p[2];if(p.length>3)a=+p[3]}else return c;
  const h=HZ;return'rgba('+Math.round(r+(FOG[0]-r)*h)+','+Math.round(g+(FOG[1]-g)*h)+','+Math.round(b+(FOG[2]-b)*h)+','+a+')'}
function qp(p,f,s,w){X.beginPath();p.forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]));X.closePath();X.fillStyle=mx(f);X.fill();if(s){X.strokeStyle=mx(s);X.lineWidth=w||2;X.stroke()}}
function line(p,c,w){X.strokeStyle=mx(c);X.lineWidth=w;X.lineCap='round';X.lineJoin='round';X.beginPath();p.forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]));X.stroke()}
function glw(x,y,r,c0,c1){const g=X.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,c0);g.addColorStop(1,c1);X.fillStyle=g;X.beginPath();X.arc(x,y,r,0,TAU);X.fill()}
function dt(x,y,r,c){X.fillStyle=mx(c);X.beginPath();X.arc(x,y,r,0,TAU);X.fill()}
function el(x,y,rx,ry,c,rot){X.fillStyle=mx(c);X.beginPath();X.ellipse(x,y,rx,ry,rot||0,0,TAU);X.fill()}
function bz(a,c,b,u){return[(1-u)*(1-u)*a[0]+2*(1-u)*u*c[0]+u*u*b[0],(1-u)*(1-u)*a[1]+2*(1-u)*u*c[1]+u*u*b[1]]}
function nr(a,c,b,u){const dx=2*(1-u)*(c[0]-a[0])+2*u*(b[0]-c[0]),dy=2*(1-u)*(c[1]-a[1])+2*u*(b[1]-c[1]),l=Math.hypot(dx,dy)||1;return[-dy/l,dx/l]}
function limb(a,c,b,w0,w1,f,rim){const N=14,P=[],Q=[];for(let i=0;i<=N;i++){const u=i/N,p=bz(a,c,b,u),n=nr(a,c,b,u),w=(w0+(w1-w0)*u)/2;P.push([p[0]+n[0]*w,p[1]+n[1]*w]);Q.push([p[0]-n[0]*w,p[1]-n[1]*w])}
  X.beginPath();P.concat(Q.slice().reverse()).forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]));X.closePath();X.fillStyle=mx(f);X.fill();
  /* bouts arrondis : deux jointures de membre se fondent (disque au départ et à l'arrivée) au lieu de se couper net */
  if(w0>=8){const r0=w0/2;X.beginPath();X.arc(a[0],a[1],r0*.98,0,TAU);X.fill()}if(w1>=8){const r1=w1/2;X.beginPath();X.arc(b[0],b[1],r1*.98,0,TAU);X.fill()}
  if(rim)line(P,rim,Math.max(1,w0/10))}
function rib(P,w0,w1,f,rim){const L=P.length,A=[],B=[];for(let i=0;i<L;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(L-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*i/(L-1))/2;A.push([P[i][0]-dy/l*w,P[i][1]+dx/l*w]);B.push([P[i][0]+dy/l*w,P[i][1]-dx/l*w])}
  X.beginPath();A.concat(B.reverse()).forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]));X.closePath();X.fillStyle=mx(f);X.fill();if(rim)line(A,rim,1.6)}
const lerp=(a,b,u)=>a+(b-a)*u;
const RS0=[0,.25,0,.5,.1,0,.4,.15,.55],SZ=[1,1.04,.96,1.05,.98,1.03,.97,1.02,1];
const EYE='#d9ee7e';

const SL=[
 {x:500,y:528,s:1.48},{x:735,y:534,s:1.36},{x:938,y:528,s:1.26},
 {x:610,y:494,s:1.1},{x:850,y:500,s:1.02},{x:720,y:474,s:.92},
 {x:815,y:458,s:.82},{x:915,y:450,s:.76},{x:660,y:462,s:.86}];
const clp=(v,a,b)=>v<a?a:v>b?b:v,ezo=u=>1-Math.pow(1-clp(u,0,1),3),pg=(T,a,b)=>clp((T-a)/(b-a),0,1);
const SPORES=Array.from({length:46},(_,i)=>({x:380+RN(i)*580,y:RN(i+7)*430+60,v:6+RN(i+3)*14,p:i}));
