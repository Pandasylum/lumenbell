/* pistes : chaque partie du corps a ses propres images clés, à ses propres instants (le bassin part, la tête suit). [t, {champs}, accent] ;
   accent 'i' : le geste accélère et arrive à pleine vitesse (un choc) ; 'o' : il part vite et s'amortit ; sinon la vitesse coule d'une clé à l'autre sans arrêt ni dépassement. */
function piste(K){const C={};K.forEach(([t,o,e])=>{for(const k in o){const v=o[k];(Array.isArray(v)?v:[v]).forEach((x,i)=>{const n=Array.isArray(v)?k+'|'+i:k;(C[n]||(C[n]=[])).push([t,x,e])})}});for(const k in C)C[k].sort((a,b)=>a[0]-b[0]);
  const pte=(a,b)=>a*b<=0?0:2*a*b/(a+b);
  const val=(L,t)=>{const n=L.length;if(t<=L[0][0])return L[0][1];if(t>=L[n-1][0])return L[n-1][1];let i=1;while(t>L[i][0])i++;const A=L[i-1],B=L[i],h=B[0]-A[0],u=(t-A[0])/h,d=B[1]-A[1];if(B[2]==='i')return A[1]+d*Math.pow(u,2.1);if(B[2]==='o')return A[1]+d*(1-Math.pow(1-u,2.4));
    const s=d/h,Z=L[i-2],D=L[i+1],m0=Z&&A[2]!=='i'?pte((A[1]-Z[1])/(A[0]-Z[0]),s):0,m1=D&&D[2]!=='i'?pte(s,(D[1]-B[1])/(D[0]-B[0])):0,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*A[1]+(u3-2*u2+u)*h*m0+(3*u2-2*u3)*B[1]+(u3-u2)*h*m1};
  return t=>{const o={};for(const k in C){const i=k.indexOf('|');if(i<0)o[k]=val(C[k],t);else{const q=k.slice(0,i);(o[q]||(o[q]=[]))[+k.slice(i+1)]=val(C[k],t)}}return o}}
