/* ---------- plan 1 : au-dessus des nuages. Une montagne de nuages au milieu des six tours ; elle s'effondre, la septième était dedans ---------- */
const SIX=[[1,-222,-440],[2,-505,90],[3,-330,640],[4,372,760],[5,575,170],[6,268,-400]];
const PILE=(()=>{const r=rn(23),L=[];for(let j=0;j<9;j++){const h=j*46,n=j<3?6:j<6?5:3,la=lp(230,70,j/8);for(let i=0;i<n;i++){const u=n>1?i/(n-1)*2-1:0;L.push({x:u*la+(r()-.5)*40,h:h+(r()-.5)*26,z:-70-(1-Math.abs(u))*60-r()*40+(8-j)*-4,k:lp(1.05,.72,j/8)*(.85+r()*.3),f:(r()*NF)|0,g:r()<.5,t:lp(3.3,1.5,j/8)+r()*.8+Math.abs(u)*.25,sx:(u+(r()-.5)*.5)*(50+r()*70),ph:r()*6})}
 /* et derrière la tour, pour que la masse soit pleine */if(j<8)for(let i=0;i<3;i++)L.push({x:(i-1)*la*.75,h:h+20*r(),z:90+r()*50,k:.95,f:(r()*NF)|0,g:i>1,t:lp(3.8,2.3,j/8)+r()*.7,sx:(i-1)*70,ph:r()*6})}return L})();
/* chute d'un nuage : il se détache, glisse, prend de la vitesse, s'étale en touchant la mer */
const tombe=u=>u<=0?0:u<1.1?46*u*u:46*1.21+101*(u-1.1);
/* les ressauts de la tour : ce que les nuages y avaient posé coule encore, longtemps */
const RESS=[[311,38,2.3],[250,43,2.7],[144,35,3.4],[44,46,4]];
const COUL=(()=>{const r=rn(77),L=[];RESS.forEach(([h,R,t0],j)=>{for(let i=0;i<34;i++){const a=(r()*2-1)*1.45;L.push({a,h,R,b:t0+Math.pow(r(),1.5)*5.4,v:.8+r()*.5,z:.5+r()*.6,f:(r()*NF)|0,g:r()<.5})}});return L})();
function coule(c,t,X,h0,Z,dev,k=1){for(const q of COUL){const u=t-q.b;if(u<0||u>2.6||Math.abs(Math.sin(q.a))>.8||(Math.cos(q.a)>0)!==dev)continue;const y=q.h-(16*u+62*u*u*q.v),f=Math.min(cl(u*4),cl((2.6-u)/.9),cl((y+26)/34));if(f<=0)continue;const l=lp(26,64,cl(u/1.6))*q.z*k;pose(c,B.N[1][2][q.f],X+(Math.sin(q.a)*q.R+q.a*u*13),h0+y-l*.12,Z-(dev?44:-44),l*1.36,l*(.5+.42*cl(u))*1.0,{a:f*.95,g:q.g})}}
function plan1(c,t){const e=so(t/9.4);cam({x:lp(-90,14,e),z:lp(-1560,-1040,e),h:lp(290,158,e),vy:lp(190,268,e)});
 /* la lune est derrière la tour, à l'infini : elle suit l'axe de la tour, à peine en retard */const xt=CA.p(0,0,0)[0],lx=lp(480,xt,.72);ciel(c,{lx,z:lp(.98,1.05,e)});
 const L=[];for(const [n,x,z] of SIX)L.push([z,()=>tourN(c,n,x,z>500?26:-10,z,t,1)]);
 L.push([2,()=>coule(c,t,0,-14,0,false)],[1,()=>tour7(c,0,-14,0,t)],[-46,()=>coule(c,t,0,-14,0,true)]);
 for(const q of PILE){const u=t-q.t,d=tombe(u),h=q.h-d,plat=cl((40-h)/70);if(h<-120)continue;const a=cl((h+110)/80),x=q.x+q.sx*(1-Math.exp(-Math.max(0,u)*.8))+Math.sin(t*.35+q.ph)*4,ka=q.k*(1+.35*cl(u/2)),l=250*ka*(1+.35*plat*cl(u)),ht=120*ka*(1-.4*plat*cl(u))*(1+.03*Math.sin(t*.7+q.ph));L.push([q.z,()=>pose(c,B.P[1][Math.abs(x)<120?2:1][q.f],x,h-26,q.z,l*1.2,ht*1.5,{a,g:q.g})])}
 scene(c,t,L,{h:0,lx,ref:{x:0,z:-1250}});
 air(c,t);vign(c,.42)}
/* l'air de la nuit : poussière de lumière, à plusieurs distances */
const GRAINS=(()=>{const r=rn(5);return Array.from({length:46},()=>[r(),r(),r(),r()])})();
function air(c,t,a=1){for(const [x,y,z,p] of GRAINS){const Z=CA.z+60+z*760,s=F/(Z-CA.z),X=CA.x+(((x*1500+t*(6+9*p)-CA.x*.0)%1500)-750)*(.3+z*.9),h=CA.h+(((y*700+t*(5+7*p))%700)-350)*(.25+z*.75),q=CA.p(X,h,Z);c.globalAlpha=a*(.12+.4*p)*(.6+.4*Math.sin(t*1.3+p*20));c.fillStyle='#e6ecff';c.beginPath();c.arc(q[0],q[1],.7+.9*p*s*.35,0,TAU);c.fill()}c.globalAlpha=1}
