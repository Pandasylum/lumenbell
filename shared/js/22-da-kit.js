/* Kit de dessin commun aux cinématiques (LB.da) : aides génériques (mathématiques, aplats, lueurs, pinceaux, crêtes, brume, étoiles, lune, braises, caméra, vignette).
   Les images préparées hors écran (puff de brume, tracés de crêtes) sont créées à la demande, par scène, et libérées par LB.da.free() (onEnd de la cinématique). */
LB.da=(()=>{
const TAU=Math.PI*2;
const cl=v=>v<0?0:v>1?1:v,ez=v=>{v=cl(v);return v*v*(3-2*v)},lp=(a,b,u)=>a+(b-a)*u;
const rn=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const mk=(w,h)=>{const e=document.createElement('canvas');e.width=w;e.height=h;return e};
const lg=(c,x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(s=>g.addColorStop(s[0],s[1]));return g};
/* Pré-rendu hors écran (une fois par clé) des lueurs et de la vignette, recopiés ensuite par drawImage : même dégradé (mêmes arrêts), alpha posé par globalAlpha.
   Bornes : DA_T.max images, DA_T.glow et DA_T.vign pour la taille ; au-delà (ou alpha > 1) le dégradé est dessiné directement comme avant. LB.da.free() les libère. */
LB.DA_T={glow:256,vign:[480,270],max:12};
const SP=new Map();
const sprite=(key,w,h,paint)=>{let s=SP.get(key);if(s)return s;if(SP.size>=LB.DA_T.max)return null;s=mk(w,h);paint(s.getContext('2d'),w,h);SP.set(key,s);return s};
const glow=(c,x,y,r,rgb,a)=>{if(a<=0||r<=0)return;
  const n=LB.DA_T.glow,s=a>1?null:sprite('g'+rgb,n,n,(q,w)=>{const m=w/2,g=q.createRadialGradient(m,m,0,m,m,m);g.addColorStop(0,`rgba(${rgb},1)`);g.addColorStop(.4,`rgba(${rgb},.35)`);g.addColorStop(1,`rgba(${rgb},0)`);q.fillStyle=g;q.fillRect(0,0,w,w)});
  if(s){const o=c.globalAlpha;c.globalAlpha=o*a;c.drawImage(s,x-r,y-r,2*r,2*r);c.globalAlpha=o;return}
  const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.4,`rgba(${rgb},${a*.35})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
const rect=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
const poly=(c,p,col)=>{c.fillStyle=col;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill()};
const path=(c,d,col)=>{c.fillStyle=col;c.fill(new Path2D(d))};
const brush=(c,pa,box,n,col,seed,ang,len,w)=>{const r=rn(seed);c.save();if(pa)c.clip(pa);c.lineCap='round';for(let i=0;i<n;i++){const x=box[0]+r()*box[2],y=box[1]+r()*box[3],l=len*(.4+r()),a=ang+(r()-.5)*.5;c.strokeStyle=col;c.globalAlpha=.25+r()*.75;c.lineWidth=w*(.4+r());c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*l*.5+(r()-.5)*5,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}c.restore()};
const WE=()=>LB.cine?LB.cine.wing():0;   /* ailes de l'image de cinématique (paysage bas), 0 sinon */
const soft=(base,amp,seed,w=960)=>{const r=rn(seed*13+1),p=new Path2D();const pts=[];for(let x=-200;x<w+300;x+=70+r()*60)pts.push([x,base+(r()-.55)*amp*2]);
  {const E=WE();if(E){const q=rn(seed*7+3);let x=pts[0][0];while(x>-200-E-60){x-=70+q()*60;pts.unshift([x,base+(q()-.55)*amp*2])}x=pts[pts.length-1][0];while(x<w+300+E+60){x+=70+q()*60;pts.push([x,base+(q()-.55)*amp*2])}}}
  p.moveTo(pts[0][0],900);p.lineTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],m=(a[0]+b[0])/2;p.bezierCurveTo(a[0]+(b[0]-a[0])*.35,a[1],m,b[1]+(r()-.5)*10,b[0],b[1])}p.lineTo(pts[pts.length-1][0],900);p.closePath();return p};
let R_={};const ridge=(c,base,amp,seed,col,w)=>{const k=base+'|'+amp+'|'+seed+'|'+WE();const p=R_[k]||(R_[k]=soft(base,amp,seed,w));c.fillStyle=col;c.fill(p);return p};
let puff=null;const mist=(c,y,h,rgb,a,off,seed=3)=>{const k=rgb;puff=puff||{};if(!puff[k]){const e=mk(64,64),x=e.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,`rgba(${rgb},1)`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.fillRect(0,0,64,64);puff[k]=e}
 const r=rn(seed+7);c.save();c.globalAlpha=a;for(let i=0;i<11;i++){const x0=r()*1400,w=110+r()*200,d=r()-.5,x=((x0+off)%1400+1400)%1400-220;c.drawImage(puff[k],x-w,y+d*h-h*.6,w*2,h*1.2)}
 const E=WE();if(E){const q=rn(seed+41);for(let i=0;i<Math.ceil(E/60);i++){const w=110+q()*200,d=q()-.5,u=((q()*E+off*.9)%E+E)%E;for(const x of [-u,960+u])c.drawImage(puff[k],x-w,y+d*h-h*.6,w*2,h*1.2)}}c.restore()};
const stars=(c,t,n,ymax,seed=5,a=1)=>{const r=rn(seed);for(let i=0;i<n;i++){const x=r()*960,y=r()*r()*ymax,s=r()<.9?1.2:2.2;c.fillStyle=`rgba(236,230,255,${a*(.15+r()*.6)*(.75+.25*Math.sin(t*1.7+i))})`;c.fillRect(x,y,s,s)}
  const E=WE();if(E){const q=rn(seed*5+11),m=Math.round(n*E/960);for(let j=0;j<2*m;j++){const x=j<m?-E+q()*E:960+q()*E,y=q()*q()*ymax,s=q()<.9?1.2:2.2;c.fillStyle=`rgba(236,230,255,${a*(.15+q()*.6)*(.75+.25*Math.sin(t*1.7+j))})`;c.fillRect(x,y,s,s)}}};
const moon=(c,x,y,R,cols,halo,seed=9)=>{glow(c,x,y,R*2.4,halo,.45);const m=new Path2D();m.arc(x,y,R,0,TAU);c.fillStyle=lg(c,0,y-R,0,y+R,[[0,cols[0]],[.6,cols[1]],[1,cols[2]]]);c.fill(m);brush(c,m,[x-R,y-R,R*2,R*2],Math.round(R*.7),'rgba(120,80,120,.22)',seed,0,R*.4,R*.06)};
const embers=(c,t,n,x0,w,y0,h,seed,a=1)=>{const r=rn(seed);for(let i=0;i<n;i++){const x=x0+r()*w,v=.03+r()*.07,ph=r(),u=(ph+t*v)%1;c.fillStyle=`rgba(255,${150+r()*70|0},80,${a*Math.sin(u*Math.PI)*.85})`;const s=1+r()*1.8;c.fillRect(x+Math.sin(t*.8+i)*12,y0-u*h,s,s)}};
const cam=(c,z,fx,fy,tx=480,ty=270)=>{c.translate(tx,ty);c.scale(z,z);c.translate(-fx,-fy)};
const vign=(c,a=.6)=>{const [w,h]=LB.DA_T.vign,k=w/960,s=a>1?null:sprite('v',w,h,q=>{const g=q.createRadialGradient(480*k,260*k,200*k,480*k,270*k,640*k);g.addColorStop(0,'rgba(4,2,10,0)');g.addColorStop(1,'rgba(4,2,10,1)');q.fillStyle=g;q.fillRect(0,0,w,h)});
  const E=LB.cine?LB.cine.wing():0;   /* ailes de l'image de cinématique (paysage bas) : la vignette s'étire jusqu'aux bords */
  if(s){const o=c.globalAlpha;c.globalAlpha=o*a;c.drawImage(s,-E,0,960+2*E,540);c.globalAlpha=o;return}
  const g=c.createRadialGradient(480,260,200,480,270,640);g.addColorStop(0,'rgba(4,2,10,0)');g.addColorStop(1,`rgba(4,2,10,${a})`);rect(c,-E,0,960+2*E,540,g)};
/* Flèche : forme de la tour du hub (site/src/js/10-hub.js, spire), en silhouette. Pied en by, pointe en ty ; win = couleur de la baie sombre du haut (facultatif). Une seule forme pour toutes les cinématiques. */
const FLECHE=new Path2D('M-27 8L-26 -4L-21 -7L-15 -80L-22 -86L-22 -92L-15 -93L-15 -122L-20 -125L-20 -128Q-6 -141 -1.5 -170L0 -178L1.5 -170Q6 -141 20 -128L20 -125L15 -122L15 -93L22 -92L22 -86L15 -80L21 -7L26 -4L27 8Z'),FLECHE_BAIE=new Path2D('M-9 -95V-112Q-9 -122 0 -122Q9 -122 9 -112V-95Z');
const fleche=(c,x,by,ty,col,win)=>{const s=(by-ty)/186;c.save();c.translate(x,by-8*s);c.scale(s,s);c.fillStyle=col;c.fill(FLECHE);if(win){c.fillStyle=win;c.fill(FLECHE_BAIE)}c.restore()};
const free=()=>{puff=null;R_={};SP.forEach(e=>{e.width=e.height=0});SP.clear()};
return {TAU,cl,ez,lp,rn,mk,lg,glow,rect,poly,path,brush,ridge,mist,stars,moon,embers,cam,vign,fleche,free};
})();
