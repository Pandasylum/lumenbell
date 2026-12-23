/* ---------- outils communs aux trois phases (les mêmes que dans les planches des entrées et des films) ---------- */
let P3GE=null;
const OUT=(()=>{const S1=(t,a,d)=>Math.max(0,Math.min(1,(t-a)/d)),e3=v=>v*v*(3-2*v);
/* courbe par points [instant, valeur, allure] : a = accélère, d = freine, l = droite, rien = doux */
const pis=L=>t=>{if(t<=L[0][0])return L[0][1];const n=L.length;if(t>=L[n-1][0])return L[n-1][1];let i=1;while(L[i][0]<t)i++;const a=L[i-1],b=L[i],m=b[2];let u=(t-a[0])/(b[0]-a[0]);u=m==='a'?u*u:m==='d'?1-(1-u)*(1-u):m==='l'?u:e3(u);return a[1]+(b[1]-a[1])*u};
/* choc amorti ; bosse */
const am=(t,t0,A,w,k)=>t<t0?0:A*Math.sin((t-t0)*w)*Math.exp(-(t-t0)*k),bo=(t,a,d)=>Math.sin(Math.PI*S1(t,a,d));
/* neige qui tombe par paquets */
const paquets=(c,x,y,d,w,g)=>{if(d<0||d>1.1)return;const q=K4.rn(g);for(let i=0;i<11;i++){const x0=(q()-.5)*w,v=(q()-.5)*60,t=d-q()*.3,r=.9+q()*q()*2.8;if(t<0)continue;const Y=y-10*t+330*t*t+q()*10;if(Y>y+170)continue;c.fillStyle=i%3?'rgba(246,252,250,.95)':'rgba(176,212,228,.95)';c.beginPath();c.ellipse(x+x0+v*t,Y,r*1.2,r,x0,0,TAU);c.fill()}};
return{S1,e3,pis,am,bo,paquets}})();
