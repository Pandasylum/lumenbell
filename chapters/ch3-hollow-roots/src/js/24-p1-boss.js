/* ---------- Boss de la P1 : les neuf égarés, de trois quarts, reliés par des racines (planche validée docs/archive/planches/c3-boss-p1.html, 7 déc. 2026). Dessin seul : l'état vient de S (20-p1-logic.js). ---------- */
let X=null;
const TAU=6.2832,FOG=[30,58,44];let HZ=0;
/* zoom de la caméra pendant l'entrée de la phase II (28-p1-render.js) : les pièces gardent la finesse du combat, le gros plan n'en cuit pas un second jeu (8 Mo de calques) */
let ZG=1,ZE=1;   /* ZE : la même chose pour les seuls égarés, dans les gros plans du chef (51-scene-chef.js), où ils sont derrière lui dans l'ombre */
const RN=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const beat=t=>Math.pow(.5+.5*Math.sin(t*Math.PI*2/.45),3);
/* brume : mélange de toute couleur vers le vert profond (profondeur des rangées) */
const MXC=new Map();   /* mx mémorisé par (brume, couleur) : même résultat, sans relire la couleur à chaque tracé */
function mx(c){if(!HZ||!c||typeof c!=='string')return c;const key=HZ+'|'+c;let v=MXC.get(key);if(v===undefined){v=mx0(c);if(MXC.size>4000)MXC.clear();MXC.set(key,v)}return v}
function mx0(c){let r,g,b,a=1,m;
  if(c[0]==='#'){const n=c.length===4?c.replace(/./g,(d,i)=>i?d+d:'#'):c;r=parseInt(n.slice(1,3),16);g=parseInt(n.slice(3,5),16);b=parseInt(n.slice(5,7),16)}
  else if((m=c.match(/rgba?\(([^)]+)\)/))){const p=m[1].split(',');r=+p[0];g=+p[1];b=+p[2];if(p.length>3)a=+p[3]}else return c;
  const h=HZ;return'rgba('+Math.round(r+(FOG[0]-r)*h)+','+Math.round(g+(FOG[1]-g)*h)+','+Math.round(b+(FOG[2]-b)*h)+','+a+')'}
function el(x,y,rx,ry,c,rot){X.fillStyle=mx(c);X.beginPath();X.ellipse(x,y,rx,ry,rot||0,0,TAU);X.fill()}
const lerp=(a,b,u)=>a+(b-a)*u;
const SZ=[1,1.04,.96,1.05,.98,1.03,.97,1.02,1];
const EYE='#d9ee7e';

const SL=[
 {x:500,y:528,s:1.48},{x:735,y:534,s:1.36},{x:938,y:528,s:1.26},
 {x:610,y:494,s:1.1},{x:850,y:500,s:1.02},{x:720,y:474,s:.92},
 {x:815,y:458,s:.82},{x:915,y:450,s:.76},{x:660,y:462,s:.86}];
const clp=(v,a,b)=>v<a?a:v>b?b:v,ezo=u=>1-Math.pow(1-clp(u,0,1),3),pg=(T,a,b)=>clp((T-a)/(b-a),0,1);
const SPORES=Array.from({length:46},(_,i)=>({x:380+RN(i)*580,y:RN(i+7)*430+60,v:6+RN(i+3)*14,p:i}));
