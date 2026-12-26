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
const free=()=>{puff=null;SP.forEach(e=>{e.width=e.height=0});SP.clear()};
/* ---- matière et lumière de la refonte (21 déc. 2026, planche docs/planches/c1-p1-da-plus.html, méthode docs/decisions/2026-12-21-refonte-da.md) ----
   Tout ici se cuit une fois dans un calque ; rien de plus à chaque image. */
/* boîte englobante d'un tracé SVG simple (M L C Q) : [x, y, l, h] */
const bornes=d=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const m of d.matchAll(/([MLCQHVA])([^MLCQHVAZ]*)/g)){if('HVA'.includes(m[1]))continue;const n=(m[2].match(/-?\d*\.?\d+/g)||[]).map(Number);for(let i=0;i+1<n.length;i+=2){x0=Math.min(x0,n[i]);x1=Math.max(x1,n[i]);y0=Math.min(y0,n[i+1]);y1=Math.max(y1,n[i+1])}}return[x0,y0,x1-x0,y1-y0]};
/* touches de pinceau dans une pièce (p = Path2D de d) : côté lumière, côté ombre, reflet froid, accroche. M = {lum, omb, froid, acc} (couleurs) ; la lumière vient de la gauche et du haut */
const matiere=(c,p,d,M)=>{const b=bornes(d),S=b[2]*b[3];if(!(S>500))return;const w=Math.min(b[2],b[3]),r=rn(Math.round(Math.abs(b[0]*7+b[1]*3+S))%9973+2),s=()=>Math.floor(r()*9000)+1,
  n=Math.min(15,Math.round(S/300)),an=b[3]>b[2]*1.3?1.35:b[2]>b[3]*1.3?.12:.8;
  brush(c,p,[b[0],b[1],b[2]*.62,b[3]*.6],n,M.lum,s(),an,w*.6,Math.max(3,w*.13));brush(c,p,[b[0]+b[2]*.4,b[1]+b[3]*.3,b[2]*.6,b[3]*.7],n,M.omb,s(),an,w*.66,Math.max(3.4,w*.15));
  brush(c,p,[b[0]+b[2]*.45,b[1]+b[3]*.55,b[2]*.5,b[3]*.42],Math.round(n*.4),M.froid,s(),an,w*.5,Math.max(2.4,w*.09));brush(c,p,[b[0],b[1],b[2]*.5,b[3]*.35],Math.round(n*.3),M.acc,s(),an,w*.24,Math.max(1,w*.026))};
/* nuage à la gouache : une masse mate ; la même forme décalée à l'opposé de la lune L laisse un bord clair, puis un ventre sombre */
const cumulus=(c,x,y,w,h,seed,col,lit,sh,L)=>{const r=rn(seed),n=Math.round(4+w/62),S=new Path2D();
  for(let i=0;i<n;i++){const u=(i+.5)/n,e=Math.pow(Math.sin(u*Math.PI),.8),q=h*(.16+.4*e*(.55+r()*.7)),a=x+(u-.5)*w,b=y-q*.35;S.moveTo(a+q*2,b);S.ellipse(a,b,q*(1.5+r()*.7),q,0,0,TAU)}
  const l=Math.hypot(L[0]-x,L[1]-y)||1,ux=(L[0]-x)/l*.35,uy=Math.min(-.55,(L[1]-y)/l),k=h*.1;
  c.save();c.beginPath();c.rect(x-w,y-h*2,w*2,h*2);c.clip();c.clip(S);c.fillStyle=lit;c.fillRect(x-w,y-h*2,w*2,h*2);
  c.save();c.translate(-ux*k,-uy*k);c.fillStyle=col;c.fill(S);c.restore();c.save();c.translate(-ux*k*3,-uy*k*3.6);c.fillStyle=sh;c.fill(S);c.restore();
  brush(c,null,[x-w*.5,y-h*.5,w,h*.45],Math.round(w/16),sh,seed+5,.02,w*.12,h*.05);c.restore()};
/* le même, posé dans un ciel cuit, base fondue dans la brume */
const banc=(c,x,y,w,h,seed,col,lit,sh,L)=>{const e=LB.cacheLayer(w*1.5,h*2.4,q=>{cumulus(q,w*.75,h*1.8,w,h,seed,col,lit,sh,[L[0]-x+w*.75,L[1]-y+h*1.8]);q.globalCompositeOperation='destination-out';q.fillStyle=lg(q,0,h*1.42,0,h*1.8,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,h*1.42,w*1.5,h)});
  c.drawImage(e,x-w*.75,y-h*1.8,w*1.5,h*2.4);e.width=e.height=0};
/* lumière posée sur un sol dallé, dalle par dalle, en trois aplats : dalles(cb) appelle cb(quadrilatère, x, y) pour chaque dalle ; (cx, cy, rx, ry) la tache ; O = {y0, y1, k} bande du sol, finesse.
   Renvoie {e, x, y, w, h}, calque réduit à la tache, à recopier avec une opacité (lanterne, braise d'un boss, souffle) : jamais un dégradé rond */
const nappe=(dalles,cx,cy,rx,ry,cols,O)=>{const x0=Math.floor(cx-rx-14),y0=Math.floor(Math.max(O.y0,cy-ry-8)),w=Math.ceil(2*rx+28),h=Math.ceil(Math.min(O.y1,cy+ry+8))-y0;
  return{x:x0,y:y0,w,h,e:LB.cacheLayer(w,h,c=>{c.translate(-x0,-y0);c.beginPath();c.rect(x0,O.y0,w,O.y1-O.y0);c.clip();
    dalles((q,x,y)=>{const N=3,a0=q[0][0],l=q[1][0]-q[0][0],e0=q[3][0],f=q[2][0]-q[3][0];for(let i=0;i<N;i++){const p0=a0+l*i/N,p1=a0+l*(i+1)/N,p2=e0+f*(i+1)/N,p3=e0+f*i/N,m=(p0+p1+p2+p3)/4,d=Math.hypot((m-cx)/rx,(y-cy)/ry);
      if(d<1)poly(c,[[p0,q[0][1]],[p1,q[0][1]],[p2,q[2][1]],[p3,q[2][1]]],d<.42?cols[0]:d<.72?cols[1]:cols[2])}})},{k:O.k})}};
return {bornes,matiere,cumulus,banc,nappe,TAU,cl,ez,lp,rn,mk,lg,glow,rect,poly,path,brush,mist,stars,moon,embers,cam,vign,fleche,free};
})();
/* toile de travail de la taille du vrai canvas, ailes comprises : w(c) sa largeur, m(c) la matrice vraie, raw(c) les pixels bruts.
   c.canvas.width et c.getTransform() ne rendent que l'arène : une toile faite avec eux coupe l'image en 16:9 sur téléphone. */
LB.plein={w:c=>LB.ailes?LB.ailes.rw(c.canvas):c.canvas.width,m:c=>CanvasRenderingContext2D.prototype.getTransform.call(c),raw:c=>CanvasRenderingContext2D.prototype.setTransform.call(c,1,0,0,1,0,0)};
/* poussière et cendre en voiles : jamais des boules, des écailles ni des croissants, aucun bord. LB.voiles(T(v, a), cale) rend {nuage, meches} ; T = la rampe du chapitre, cale(l, h, ox, oy, dessin, finesse) = sa toile cuite (L._b).
   nuage(c, B, v, a) : B = amas [x, y, r, n, sens] ; n = numéro stable (son dessin en dépend), v ton, a opacité.
   o.traine 1 : le voile s'étire en filets couchés du côté où il roule (cendre du Chapitre V) ; absent : tache déchirée (Chapitre VI). */
LB.voiles=(T,cale,o)=>{const {cl,rn,TAU}=LB.da,H=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)},M={},tr=o&&o.traine,N=tr?6:4,NT=tr?12:20;
  const tache=(c,x,y,R,col)=>{const g=c.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,col(1));g.addColorStop(.45,col(.55));g.addColorStop(1,col(0));c.fillStyle=g;c.beginPath();c.arc(x,y,R,0,TAU);c.fill()};
  const rond=(c,r,V)=>{for(let i=0;i<34;i++){const a=r()*TAU,d=34*Math.sqrt(r()),y=Math.sin(a)*d*.8;tache(c,Math.cos(a)*d,y,9+13*r(),k=>T(cl(V+.05-y*.0042+(r()-.5)*.05),.2*k))}
    /* déchirures et filets, dans le sens où elle roule */c.globalCompositeOperation='destination-out';for(let i=0;i<11;i++){const a=r()*TAU,d=20+26*r();tache(c,Math.cos(a)*d,Math.sin(a)*d*.85,5+9*r(),k=>`rgba(0,0,0,${.5*k})`)}c.globalCompositeOperation='source-atop';for(let i=0;i<16;i++){const a=r()*TAU,d=8+26*r(),b=r()*TAU;c.strokeStyle=T(cl(V+(i%2?.13:-.13)),.16);c.lineWidth=1.5+3*r();c.lineCap='round';c.beginPath();c.arc(Math.cos(a)*10,Math.sin(a)*8,d,b,b+.6+r());c.stroke()}c.globalCompositeOperation='source-over'};
  /* la traîne : une tête qui s'enroule à droite, des filets qui s'effilent vers la gauche ; le jour vient du haut */
  const file=(c,r,V)=>{for(let i=0;i<46;i++){const u=Math.pow(r(),1.5),x=30-84*u,h=(17-9*u)*(r()*2-1),y=h+6*u;tache(c,x,y,(8+12*r())*(1-.45*u),k=>T(cl(V+.03-h*.011+(r()-.5)*.04),(.24-.1*u)*k))}
    c.lineCap='round';for(let i=0;i<42;i++){const q=(i+r())/42*2-1,l=.35+.65*r(),X=28+14*Math.sqrt(Math.max(0,1-q*q))*r(),Y=q*17,x1=X-(38+58*r())*l,y1=Y*.62+7+5*r(),n=7,w=1+3.4*r()*r(),v=cl(V+(q<0?.08:-.05)-.08*q+(r()-.5)*.07);/* le filet : d'un seul tenant, effilé aux deux bouts, une fois large et pâle, une fois serré */const A=[],D=[];
      for(let j=0;j<=n;j++){const e=j/n,b=1-e,x=b*b*X+2*b*e*(X-8-14*l)+e*e*x1,y=b*b*Y+2*b*e*(Y-7*q*q-4*l)+e*e*y1,z=w*(.12+.62*Math.sin(Math.PI*Math.min(1,e*.92+.06)));A.push([x,y-z]);D.unshift([x,y+z])}
      const g=c.createLinearGradient(X,0,x1,0);g.addColorStop(0,T(v,.03));g.addColorStop(.45,T(v,.2));g.addColorStop(1,T(v,.02));c.fillStyle=g;c.beginPath();A.concat(D).forEach((p,k)=>k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.fill()}
    c.globalCompositeOperation='destination-out';for(let i=0;i<8;i++)tache(c,24-86*r(),(r()<.5?-1:1)*(13+10*r()),5+8*r(),k=>`rgba(0,0,0,${.42*k})`);c.globalCompositeOperation='source-over'};
  const voile=(v,n)=>{const q=Math.max(0,Math.min(NT,Math.round(v*NT))),K=q*N+n;return M[K]||(M[K]=tr?cale(136,76,78,38,c=>file(c,rn(n*97+11),q/12),1):cale(104,89,51,46,c=>rond(c,rn(n*97+11),q/NT),.6)/* une matière floue n'a pas besoin de plus */)};
  const nuage=(c,B,v,a)=>{if(!B.length)return;c.save();const g0=c.globalAlpha*(a==null?1:a),gros=tr&&B.length>9;B.forEach(([x,y,r,m,s],j)=>{const i=tr&&m!=null?m:j;/* un nuage fourni : moins d'amas, plus gros ; toujours les mêmes, d'après leur numéro */if(gros){if(i%5===1||i%5===3)return;r*=1.2}if(r<.8)return;const h=H(i,43),L=voile(v+.12*(H(i,29)-.5),i%N);c.globalAlpha=g0*(.62+.25*H(i,31));c.save();c.translate(x,y);
    if(tr){const k=r/20*(.95+.4*h);c.rotate((h-.5)*.5*(s||1));const kx=k*1.12,ky=k*(.8+.3*H(i,37)),z=L._b;c.scale(s||(i%2?1:-1),1);c.drawImage(L,z[0]*kx,z[1]*ky,z[2]*kx,z[3]*ky)}else{const k=r/60*(2.5+.9*h),w=(h-.5)*1.4+(x-y)*.004;const z=L._b,kx=k*1.45,ky=k*.82;c.rotate(w*.6);c.scale(i%2?1:-1,1);c.drawImage(L,z[0]*kx,z[1]*ky,z[2]*kx,z[3]*ky)}
    c.restore()});c.restore()};
  return{nuage,voile}};
