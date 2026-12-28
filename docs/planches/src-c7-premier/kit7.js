/* ================= C7 · kit des planches (The First Bell) =================
   S'appuie sur kit4.js et kit6.js : mêmes pièces peintes, mêmes mains, mêmes étoffes. Ici : les matières du chapitre (ivoire, marbre, nuit) et la lanterne à teinte.
   Le blanc d'origine contient toutes les teintes : une seule source blanche, des reflets de nacre, jamais de gris plat. */
const K7=(()=>{const {R,T,cl,ez,lp,rn,lg,poly,piece,galon,ligne,brise,TAU}=K6;
Object.assign(R,{
  ivoire:['#15172b','#343852','#666980','#9f9ca2','#d2c8b8','#f1e8d5','#fffdf5'],
  marbre:['#0c0e1d','#1f2339','#3b405e','#666c88','#9b9bab','#d0c7bd','#fbf3e3'],
  nuit:['#070917','#111736','#202d63','#3a4d92','#6c84c2','#bccaea','#f3f6ff'],
  acier7:['#090b18','#1b2036','#363d58','#5f6883','#959db0','#cfd2d6','#fdfaf0'],
  or7:['#1d1511','#46331f','#7b5b31','#b48c4c','#e2c484','#fff2cd'],
  peau7:['#2b2030','#5b4450','#946f70','#c69c8c','#e8c8b0','#fbe9d6'],
  brun:['#120c10','#2a1c1e','#4a322c','#70503e','#9c7858','#cdae88','#f2e2c4'],
  blanc:['#3c4a86','#8296d2','#c6d3f4','#eef3ff','#ffffff','#ffffff']});
/* les teintes des tours : rampe du verre et halo */
const TE={I:['#6a2408','#c65a18','#ff9a3c','#ffc874','#fff0cf','#ffffff'],II:['#064048','#0f8890','#35cfc8','#8ff0e2','#dcfff8','#ffffff'],III:['#2f4208','#6c8c1c','#a9cc40','#d6ec86','#f7ffd8','#ffffff'],IV:['#1f4f86','#4f94c8','#94cdea','#cbeaf8','#f4fcff','#ffffff'],V:['#3c3e46','#787c86','#b4b8c0','#dcdfe4','#f8f9fa','#ffffff'],VI:['#2a0f5c','#5a25b0','#8f4ff0','#bb8bff','#e2cbff','#ffffff'],VII:['#4a5a98','#93a6de','#d3defa','#f4f7ff','#ffffff','#ffffff']};
const HA={I:'255,150,70',II:'70,220,210',III:'180,220,90',IV:'150,210,245',V:'205,208,216',VI:'170,110,255',VII:'232,240,255'};
const avec=(n,f)=>{const a=R.lum;R.lum=TE[n];f();R.lum=a};
/* pouls du Lumen : vivant (il bat) ou copie (fixe) */
const pouls=(t,vif)=>vif===0?.62:.42+.58*Math.pow(.5+.5*Math.sin(t*2.7),1.700);
const lanterne=(c,x,y,s,k,n,o)=>{o=o||{};if(k>0&&o.halo!==0)LB.da.glow(c,x-Math.sin(o.a||0)*31*s,y+31*s,(o.r||70)*s,HA[n],.6*k);avec(n,()=>K6.lanterne(c,x,y,s,k,{...o,halo:0}))};
/* emblème de l'ordre */
const embleme=(c,x,y,s,v,r)=>{c.save();c.translate(x,y);c.scale(s,s);c.lineJoin='round';for(const [w,q] of [[3.400,.06],[1.800,v||.62]]){c.strokeStyle=T(r||'or7',q);c.lineWidth=w;c.beginPath();c.moveTo(-5,8);c.lineTo(-7,-6);c.lineTo(0,-14);c.lineTo(7,-6);c.lineTo(5,8);c.closePath();c.moveTo(0,-5);c.lineTo(0,3);c.stroke()}c.restore()};
/* le même, tissé dans une étoffe (LB.tisse) : tout symbole sur un tissu passe par là ; embleme reste pour le métal et la pierre */
const TISSU={l:[[[[-5,8],[-7,-6],[0,-14],[7,-6],[5,8]],1],[[[0,-5],[0,3]],0]],w:2,pas:1.2,ton:l=>T('or7',cl(.44+l*.8)),creux:'rgba(48,34,34,.7)'};
/* une pierre taillée : la pierre commune (LB.pierre) dans une rampe du chapitre. f(u, v) sa face (v vers le haut), l et h sa taille en unités, v sa clarté, q un tirage, g le côté du jour (1 : à droite). Vue de biais, elle se mesure telle qu'on la voit : sinon ses piqûres se tassent */
const hexa=(r,v)=>{const R=K6.R[r],k=cl(v)*(R.length-1),i=Math.min(R.length-2,k|0),a=R[i],b=R[i+1];return'#'+[1,3,5].map(n=>Math.round(lp(parseInt(a.slice(n,n+2),16),parseInt(b.slice(n,n+2),16),k-i)).toString(16).padStart(2,'0')).join('')},trois=h=>[1,3,5].map(n=>parseInt(h.slice(n,n+2),16)).join();
function taille(c,f,l,h,v,q,g,o){o=o||{};const m=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])*1.1;l=Math.min(l,Math.max(5,m(f(0,.5),f(1,.5))));h=Math.min(h,Math.max(4,m(f(.5,0),f(.5,1))));const r=o.r||'temple',e=o.e||.26;LB.pierre(c,f,l,h,.5,q,g||1,{pal:[hexa(r,v-e),hexa(r,v),hexa(r,v+e*.85)],lis:trois(hexa(r,Math.min(1,v+.34))),nuit:trois(hexa(r,Math.max(.04,(v-.3)*.75))),fele:o.fele==null?.1:o.fele,trous:taille.trous})}
/* ---- le laiton ancien ---- une pièce forgée : un bord au jour, un bord à l'ombre, un plat martelé, l'usure ; jamais un trait doré.
   jante(c,p,n,pr,o) : une bande qui suit une courbe ; p(t,k) le point, t le long (0 à 1), k en travers (0 dehors, 1 dedans) ; pr = [[k0,k1,pente]] ses faces, pente 1 tournée vers le dehors, -1 vers le dedans, 0 à plat */
const JO=[-.55,-.83],bruit=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const jante=(c,p,n,pr,o)=>{o=o||{};const R=o.r||'or7',v=o.v==null?.5:o.v,sd=o.sd||1;for(const [k0,k1,s] of pr)for(let i=0;i<n;i++){const a=i/n,b=Math.min(1,(i+1.12)/n),A=p(a,k0),B=p(b,k0),C=p(b,k1),D=p(a,k1),e=p(a,0),f=p(a,1),l=Math.hypot(e[0]-f[0],e[1]-f[1])||1,d=((e[0]-f[0])*JO[0]+(e[1]-f[1])*JO[1])/l,u=i/n*(o.taches||9),j=Math.floor(u),w=u-j,m=lp(bruit(j,sd),bruit(j+1,sd),w*w*(3-2*w));c.fillStyle=T(R,cl(v+(s?s*d*.4:.05)+(m-.5)*.2+(bruit(i,sd+7)-.5)*.05));c.beginPath();c.moveTo(...A);c.lineTo(...B);c.lineTo(...C);c.lineTo(...D);c.fill()}};
/* une tête de rivet et son ombre */const rivet=(c,x,y,q,R,v)=>{R=R||'or7';v=v==null?.56:v;c.fillStyle=T(R,.06,.7);c.beginPath();c.arc(x+q*.35,y+q*.5,q*1.12,0,TAU);c.fill();const g=c.createRadialGradient(x-q*.4,y-q*.5,q*.1,x,y,q);g.addColorStop(0,T(R,cl(v+.3)));g.addColorStop(.5,T(R,v));g.addColorStop(1,T(R,v-.34));c.fillStyle=g;c.beginPath();c.arc(x,y,q,0,TAU);c.fill()};
/* le signe de l'ordre forgé en relief : chaque branche a deux pans, l'ombre tombe sous elle */
const relief=(c,x,y,s,o)=>{o=o||{};const R=o.r||'or7',v=o.v==null?.56:o.v,e=o.e||1.7,S=[[-5,8],[-7,-6],[0,-14],[7,-6],[5,8]],ce=[0,-2.4],of=(p,d)=>{const k=1+d/Math.hypot(p[0]-ce[0],p[1]-ce[1]);return[ce[0]+(p[0]-ce[0])*k,ce[1]+(p[1]-ce[1])*k]},pl=(L,col)=>{c.fillStyle=col;c.beginPath();L.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.fill()};c.save();c.translate(x,y);c.scale(s,s);
  const br=(dx,dy,f)=>{c.save();c.translate(dx,dy);for(let i=0;i<5;i++){const a=S[i],b=S[(i+1)%5],nx=b[1]-a[1],ny=a[0]-b[0],l=Math.hypot(nx,ny),d=(nx*JO[0]+ny*JO[1])/l;f(a,b,d)}c.restore()};
  br(1.1,1.8,(a,b)=>pl([of(a,e),of(b,e),of(b,-e),of(a,-e)],T(R,.03,.75)));br(0,0,(a,b,d)=>{pl([of(a,e),of(b,e),b,a],T(R,cl(v+d*.36)));pl([a,b,of(b,-e),of(a,-e)],T(R,cl(v-d*.3)))});
  for(const [dx,dy,L,V] of [[1,1.5,[[-1.2,-5.4],[0,-6.8],[1.2,-5.4],[1.2,3.2],[0,4.4],[-1.2,3.2]],null],[0,0,[[-1.2,-5.4],[0,-6.8],[0,4.4],[-1.2,3.2]],v+.26],[0,0,[[1.2,-5.4],[0,-6.8],[0,4.4],[1.2,3.2]],v-.2]])pl(L.map(p=>[p[0]+dx,p[1]+dy]),V==null?T(R,.03,.7):T(R,cl(V)));c.restore()};
/* un médaillon scellé dans la pierre : sa jante, quatre rivets, un fond creusé où la jante porte son ombre. o.fond(c) peint le fond (rayon .74 R), o.motif(c) ce qui est en relief ; o.ky l'aplatit */
const medaille=(c,x,y,R,o)=>{o=o||{};const r=o.r||'or7',v=o.v==null?.5:o.v,sd=o.sd||(x*3+y|0),n=o.n||56;c.save();c.translate(x,y);c.scale(1,o.ky||1);const g=c.createRadialGradient(R*.08,R*.14,R*.8,R*.08,R*.14,R*1.24);g.addColorStop(0,'rgba(6,6,22,.7)');g.addColorStop(1,'rgba(6,6,22,0)');c.fillStyle=g;c.beginPath();c.arc(R*.08,R*.14,R*1.24,0,TAU);c.fill();
  c.fillStyle=T('nuit',.16);c.beginPath();c.arc(0,0,R*.8,0,TAU);c.fill();c.save();c.beginPath();c.arc(0,0,R*.78,0,TAU);c.clip();if(o.fond)o.fond(c,R);else{const G=c.createLinearGradient(-R*.5,-R*.7,R*.4,R*.7);G.addColorStop(0,T('nuit',.2));G.addColorStop(1,T('nuit',.46));c.fillStyle=G;c.fillRect(-R,-R,2*R,2*R);for(let i=0;i<16;i++){const a=bruit(i,sd)*TAU,q=Math.sqrt(bruit(i,sd+1))*R*.7,l=R*(.05+.16*bruit(i,sd+2));c.fillStyle=T('nuit',i%3?.52:.14,.4);c.beginPath();c.ellipse(Math.cos(a)*q,Math.sin(a)*q,l,l*.3,-.5+.5*bruit(i,sd+3),0,TAU);c.fill()}}
  /* l'ombre de la jante dans le creux */const h=c.createRadialGradient(R*.1,R*.16,R*.5,R*.1,R*.16,R*.95);h.addColorStop(0,'rgba(4,4,18,0)');h.addColorStop(1,'rgba(4,4,18,.85)');c.fillStyle=h;c.fillRect(-R,-R,2*R,2*R);c.restore();if(o.motif!==0)(o.motif||(c=>relief(c,0,R*.1,R/25,{r,v:v+.06})))(c,R);
  const p=(t,k)=>{const a=t*TAU,q=R*(1-.24*k)*(1+.008*Math.sin(a*5+sd));return[Math.cos(a)*q,Math.sin(a)*q]};jante(c,p,n,[[0,.24,1],[.24,.7,0],[.7,1,-1]],{r,v,sd});
  /* le reflet, cassé, là où la jante regarde le jour */c.strokeStyle=T(r,.94,.8);c.lineWidth=R*.028;c.lineCap='round';for(const [a,b] of [[3.5,3.9],[4.02,4.5],[4.66,4.8]]){c.beginPath();c.arc(0,0,R*.945,a,b);c.stroke()}for(let i=0;i<9;i++){const a=bruit(i,sd+4)*TAU,q=R*(.8+.16*bruit(i,sd+5));c.fillStyle=T(r,.12,.55);c.beginPath();c.arc(Math.cos(a)*q,Math.sin(a)*q,R*(.012+.014*bruit(i,sd+6)),0,TAU);c.fill()}
  if(R>12)for(let i=0;i<4;i++){const a=(i+.5)*TAU/4;rivet(c,Math.cos(a)*R*.885,Math.sin(a)*R*.885,R*.055,r,v+.06)}c.restore()};
return{taille,jante,rivet,relief,medaille,TE,HA,avec,pouls,lanterne,embleme,TISSU}})();
