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
return{taille,TE,HA,avec,pouls,lanterne,embleme,TISSU}})();
