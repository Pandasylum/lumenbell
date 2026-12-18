/* Kit commun des effets de feu (LB.fx) : flamme découpée, fumée, braises, étincelle. Sortis du C1 (COLFX.flamme) et du hub (VFX_T) au lot 2 de la refonte VFX.
   Aplats nets, aucun flou, aucun canvas ni tableau créé pendant une image. Le temps t vient de l'appelant (0 = figé, mouvement réduit).
   Les réglages (nombre, durée, portée) restent dans la table de l'appelant (hub : VFX_T.fire, VFX_T.spark ; C1 : tables du boss). */
LB.fx=(()=>{
const cl=v=>v<0?0:v>1?1:v,TAU=Math.PI*2;
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
/* flamme découpée, trois tons et un cœur clair : (x, y) pied, w largeur, h hauteur, l inclinaison, ph phase du vacillement, a opacité (1 par défaut) */
function flamme(c,x,y,w,h,l,ph,a){if(h<2)return;c.save();c.globalAlpha=a==null?1:a;
  [[1,'#8e2418'],[.7,'#d4501f'],[.38,'#ff9a35'],[.16,'#ffe08a']].forEach(([s,col],j)=>{const q=Math.sin(ph+j)*w*.5,hh=h*(s*.75+.25),ww=w*s;
    c.fillStyle=col;c.beginPath();c.moveTo(x-ww,y);c.lineTo(x-ww*.85+q*.2,y-hh*.38);c.lineTo(x-ww*.25,y-hh*.34);c.lineTo(x+l*s+q,y-hh);c.lineTo(x+ww*.3+l*.4*s,y-hh*.55);c.lineTo(x+ww*.95,y-hh*.62);c.lineTo(x+ww*.7,y-hh*.3);c.lineTo(x+ww,y);c.closePath();c.fill()});
  c.restore()}
/* fumée mate : K = {n, life, rise, drift, r:[min,max]}, (x0, y0) pied de la colonne, f intensité (0 à 1), t horloge, s0 décalage horizontal de départ */
function fumee(c,K,t,x0,y0,f){for(let i=0;i<K.n;i++){const v=((t/K.life+i/K.n)%1),r=K.r[0]+v*(K.r[1]-K.r[0]),sx=x0+Math.pow(v,1.4)*K.drift+Math.sin(t*.7+i*2)*3*v,sy=y0-v*K.rise,a=Math.min(1,v*6)*(1-v)*f;
  c.globalAlpha=.75*a;c.fillStyle='#161a2b';c.beginPath();c.arc(sx,sy,r,0,TAU);c.fill();c.globalAlpha=.5*a;c.fillStyle='#39405c';c.beginPath();c.arc(sx-r*.25,sy-r*.3,r*.55,0,TAU);c.fill()}}
/* braises : carrés qui montent et s'éteignent. K = {n, life, rise, spread}, y0 : hauteur de départ, px : côté d'un carré (en pixels de l'écran / échelle), seed fixe */
function braises(c,K,t,x0,y0,f,px,seed){const r=rnd(seed||31);for(let i=0;i<K.n;i++){const v=((t/K.life+r())%1),ex=x0+(r()-.5)*K.spread+Math.sin(t*1.3+i)*4*v+v*10,ey=y0-v*K.rise-r()*24;
  c.globalAlpha=(1-v)*f;c.fillStyle=i%2?'#ffe08a':'#ff9a35';c.fillRect(ex,ey,px,px)}}
/* point + halo (le signe du hub) : glow(c,x,y,r,rgb,a) est la lueur de l'appelant */
function point(c,glow,x,y,r,halo,rgb,a){glow(c,x,y,halo,rgb,.55*a);c.globalAlpha=a;c.fillStyle='rgb('+rgb+')';c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.globalAlpha=1}
/* étincelle : comète de A à B par un arc de contrôle (Cx, Cy), e avancement lissé (0 à 1), K = {tail, r, halo}, U échelle, fade opacité */
function etincelle(c,glow,A,B,Cx,Cy,e,K,U,rgb,fade){for(let i=K.tail;i>=0;i--){const v=e-i*.012;if(v<0)continue;const q=1-v,px=q*q*A.x+2*q*v*Cx+v*v*B.x,py=q*q*A.y+2*q*v*Cy+v*v*B.y;
  if(i)point(c,glow,px,py,K.r*U*(1-i/K.tail)*.8,0,rgb,.5*(1-i/K.tail)*fade);else point(c,glow,px,py,K.r*U,K.halo*U,rgb,fade)}}
return {flamme,fumee,braises,point,etincelle,rnd,cl};
})();
