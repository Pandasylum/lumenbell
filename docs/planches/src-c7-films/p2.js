/* ---------- plan 2 : la vraie tour du Hub, de près. La caméra monte le long du fût, du pied perdu dans les nuages jusqu'au dôme crevé devant la lune ---------- */
/* des nuages qui passent, chacun à sa hauteur et à sa distance : devant la tour, derrière elle, tout près de nous */
const PASSE=(()=>{const r=rn(131),L=[];for(let i=0;i<30;i++){const j=i%4;L.push({z:[-70,-120,95,-300][j]+(r()-.5)*40,h:j===2?lp(20,300,r()):j===3?lp(-30,40,r()):lp(-10,150,Math.pow(r(),1.4)),x:(r()-.5)*900,v:(r()<.5?-1:1)*(9+r()*12),k:[.8,1,1.1,.62][j]*(.7+.6*r()),f:(r()*NF)|0,g:r()<.5,j})}return L})();
function plan2(c,t){const e=so(t/8);cam({x:lp(-110,34,e),z:lp(-500,-268,e),h:lp(58,284,e),vy:lp(352,300,e),vx:lp(590,452,e)});const xt=CA.p(0,0,0)[0],lx=lp(480,xt,.8)+26;
 ciel(c,{lx,z:1.25});const L=[];for(const [n,x,z] of SIX)if(z>0)L.push([z+500,()=>tourN(c,n,x*1.4,-6,z+500,t,1)]);
 L.push([0,()=>tour7(c,0,-14,0,t)]);oiseaux(c,t,0,330,0,120,7,L);
 for(const q of PASSE){const x=((q.x+q.v*t+2700)%1800)-900,l=250*q.k,b=cl(1-Math.abs(q.h-CA.h)/520);L.push([q.z,()=>pose(c,B.P[q.j===3?2:1][Math.abs(x)<200?2:1][q.f],x,q.h-24,q.z,l*1.36,l*.5+6*Math.sin(t*.5+q.x),{g:q.g,a:cl((900-Math.abs(x))/200)})])}
 scene(c,t,L,{h:0,lx,pres:150,ref:{x:0,z:-360}});air(c,t);vign(c,.5)}
