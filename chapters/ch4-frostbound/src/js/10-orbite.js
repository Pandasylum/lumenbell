/* ---------- ORB : ce qui entoure le Veilleur tourne vraiment autour de lui (décision docs/decisions/2026-12-23-c4-orbites.md) ----------
   L'orbite est vue un peu d'en haut. z = -1 au plus loin : plus petit, plus sombre, peint AVANT le Veilleur ; z = 1 au plus près : plus grand, plus clair, peint APRÈS.
   L'anneau se ferme quand il faut tenir ; pendant le tenir, tout accélère et se resserre. Rien ne traverse le Veilleur. */
const ORB=(()=>{const TAU=Math.PI*2,sin=Math.sin,cos=Math.cos,cl=(v,a,b)=>Math.max(a==null?0:a,Math.min(b==null?1:b,v)),w=(t,a,b)=>cl((t-a)/((b-a)||1)),sm=v=>v*v*(3-2*v),lp=(a,b,u)=>a+(b-a)*u,HZ=(i,k)=>{const x=sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)},AP=.3,O={cl,w,sm,lp,HZ};
/* un point de l'orbite : centre, sol, angle, rayon, hauteur ; rend x, y, z */
O.pt=(cx,sol,a,R,h)=>{const z=sin(a);return[cx+cos(a)*R*(1+.07*z),sol-h+z*R*AP,z]};
O.prof=z=>1+.42*z;
/* longs traits de vent couchés sur l'orbite, effilés aux deux bouts ; dos : la moitié lointaine */
O.vents=(c,cx,sol,t,o,dos)=>{if(o.al<=0)return;for(let i=0;i<o.n;i++){const e=HZ(i,1),q=HZ(i,2),a0=i/o.n*TAU+e*.5+o.a*(1+.1*q),R=o.R+e*30,h=8+((i*4)%o.n)/o.n*o.H,L=.75+q*.5,n=9,up=[],dn=[];
  for(let k=0;k<=n;k++){const g=a0-L*k/n,P=O.pt(cx,sol,g,R,h+k*1.5);if((P[2]<0)!==!!dos){if(up.length)break;continue}const y=sin(Math.PI*Math.min(1,k/n*1.15+.02))*(2.2+2.8*O.prof(P[2]));up.push([P[0],P[1]-y*.5]);dn.push([P[0],P[1]+y*.5])}
  if(up.length<2)continue;c.fillStyle='rgba('+(dos?'74,122,164,':'214,238,248,')+(dos?.5:.62)*o.al+')';c.beginPath();up.forEach((p,k)=>k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));dn.reverse().forEach(p=>c.lineTo(p[0],p[1]));c.closePath();c.fill()}};
/* l'ombre que l'anneau pose sur la dalle */
O.ombre=(c,cx,sol,R,al)=>{if(al<=0)return;c.fillStyle='rgba(3,9,24,'+al+')';c.beginPath();c.ellipse(cx,sol+2,R*1.12,R*1.12*AP,0,0,TAU);c.ellipse(cx,sol+2,R*.72,R*.72*AP,0,0,TAU,true);c.fill('evenodd')};

return O})();
