/* ---- demi-tour du coup de queue, face à nous : début et durée de chaque pièce, en s ; d = 0 au début du pivot (Z.P0 à l'aller, Z.R0 au retour). Les impacts ne bougent pas. ---- */
const Q3D={tete:[-.12,.25],buste:[-.05,.27],bassin:[0,.26],pied1:[0,.15],pied2:[.1,.16],leve:34,ailes:.35};
const q3u=(t,d,[a,l])=>{const u=k3cl((t-d-a)/l);return .45*u+.55*u*u*(3-2*u)};
/* a de chaque pièce : -1 trois quarts gauche, 1 trois quarts droit ; le pied vers lequel il tourne part d'abord, les genoux s'ouvrent */
function col3Tour(Z,t){const f=(k,k2)=>-1+2*(q3u(t,Z.P0,Q3D[k])-q3u(t,Z.R0,Q3D[k2||k])),pied=(k,k2)=>{const a=f(k,k2),b=Math.sin(Math.PI*(a+1)/2);return{a,x:0,y:Q3D.leve*b}};
  const b=f('buste'),e=.012,v=(q3u(t+e,Z.P0,Q3D.buste)-q3u(t-e,Z.P0,Q3D.buste)-q3u(t+e,Z.R0,Q3D.buste)+q3u(t-e,Z.R0,Q3D.buste))/e;
  return{h:f('tete'),b,s:f('bassin'),fr:pied('pied2','pied1'),fl:pied('pied1','pied2'),v}}
/* la queue, à l'écran : elle reste en arrière pendant qu'il tourne, puis passe derrière lui et claque à l'impact ; au retour elle suit le bassin */
function col3TourQ(Z,t,x0,lean){const M=P=>P.map(p=>[-p[0],p[1]]),R0=[[30,-130],[30+(120-lean*40)*.82,-56],[103.8,18],[195.6,-26]],mx=(A,B,u)=>A.map((p,i)=>[k3l(p[0],B[i][0],u),k3l(p[1],B[i][1],u)]),fx=col3QFx(x0),S0=Z.P0-Q3T.gath;
  if(t<Z.P1){const D1=[[30,-130],[150,-110],[190,-92],[205,-190]],A=M(col3QPts(Z,Z.P1,fx)),u=k3ez((t-S0)/Q3T.gath),w=k3ez((t-Z.P0)/(Z.P1-Z.P0));return mx(mx(R0,D1,u),A,w)}
  if(t<Z.R0)return M(col3QPts(Z,t,fx));
  const u=k3ez((t-Z.R0-.02)/.27),A=M(col3QPts(Z,Z.R0,fx)),C=[[0,-128],[10,-60],[20,-4],[30,-46]];return u<.5?mx(A,C,u*2):mx(C,R0,u*2-1)}
