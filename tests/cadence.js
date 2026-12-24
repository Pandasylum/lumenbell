// Cadence de LB.loop (shared/js/10-loop.js) : l'écran et la durée des images sont simulés, sans navigateur. node cadence.js
// Une image demandée part au premier rafraîchissement qui suit la fin de la précédente, comme dans Chrome. Attendu : des écarts réguliers à 60, 90, 120 et 144 Hz, même quand une image prend
// un peu plus ou un peu moins qu'un rafraîchissement à 120 Hz (8,3 ms) : c'est là que le jeu saccadait (24 déc. 2026).
const fs=require('fs'),path=require('path'),src=fs.readFileSync(path.join(__dirname,'../shared/js/10-loop.js'),'utf8');
const T={duree:6000,depart:700};   // ms simulées ; le temps de mesurer l'écran, non jugé
function joue(hz,travail){let cb=null,now=0,fin=0,k=0;const t=[],LB={},v=1000/hz,w={requestAnimationFrame:f=>(cb=f,1),cancelAnimationFrame(){cb=null}};
  new Function('LB','window','performance',src)(LB,w,{now:()=>now});LB.loop.add(n=>{t.push(n);fin=n+travail(n)});
  for(;;){k=Math.max(k+1,Math.ceil(fin/v-1e-6));now=k*v;if(now>T.duree)break;const f=cb;cb=null;f(now)}
  return t.filter(x=>x>T.depart).map((x,i,a)=>i?x-a[i-1]:null).slice(1)}
const hasard=(a,b)=>{let s=1;return()=>a+(b-a)*(s=s*16807%2147483647)/2147483647},errs=[];
for(const [hz,nom,travail,attendu] of [[120,'légères, 4 ms',()=>4,16.7],[120,'lourdes, 11 ms',()=>11,16.7],[120,'de 7 à 11 ms',hasard(7,11),16.7],[120,'5 puis 12 ms, une seconde sur deux',t=>(t/1000|0)%2?12:5,16.7],
  [144,'légères, 4 ms',()=>4,13.9],[90,'légères, 5 ms',()=>5,11.1],[60,'de 9 à 14 ms',hasard(9,14),16.7]]){
  const D=joue(hz,travail),faux=D.filter(d=>Math.abs(d-attendu)>.1).length;console.log(hz+' Hz, images '+nom+' :',D.length,'écarts, dont',faux,'irréguliers');if(faux||!D.length)errs.push(hz+' Hz, images '+nom+' : '+faux+' écarts sur '+D.length+' ne font pas '+attendu+' ms')}
console.log('errs',JSON.stringify(errs));process.exitCode=errs.length?1:0;
