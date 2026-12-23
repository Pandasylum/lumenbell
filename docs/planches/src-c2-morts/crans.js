/* le mouvement de l'Ancien, commun à ses gestes et à ses contres */
const CRANS=(()=>{const sm=k=>k*k*(3-2*k),lourd=k=>k*k*k;
  /* c'est une machine : elle n'accélère pas en douceur. Elle arme cran par cran (un coup sec, un petit recul de cliquet, une tenue), lâche d'un bloc, et s'arrête net en vibrant */
  const PAS=.13,crans=(k,d)=>{if(d<.09)return sm(k);const n=Math.max(1,Math.round(d/PAS)),u=k*n,i=Math.min(n-1,Math.floor(u)),f=u-i,m=.52,v=f<m?(f/m)**2*(3-2*f/m):1+.10*Math.sin((f-m)/(1-m)*Math.PI*2)*(1-(f-m)/(1-m));return(i+v)/n},
    butee=(k,d)=>{const m=Math.min(.7,.075/Math.max(d,.01));return k<m?1-(1-k/m)**2:1+.07*Math.sin((k-m)*d*70)*Math.exp(-(k-m)*d*16)*(1-k)};
  /* clés : [temps, valeur, allure] ; allure : rien = par crans, 1 = départ sec et butée, 2 = de plus en plus vite */
  const cle=(t,l)=>{if(t<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(t<=l[i][0]){const d=l[i][0]-l[i-1][0],k=(t-l[i-1][0])/d,a=l[i][2];return l[i-1][1]+(l[i][1]-l[i-1][1])*(a===1?butee(k,d):a===2?lourd(k):crans(k,d))}return l[l.length-1][1]};
  return cle})();
