/* ---------- l'Ancien de Rouille, redessiné (refonte de la DA, 21 déc. 2026) ----------
   Même interface que l'ancien dessin (draw, CROWN, place, held). Repère : x = 0 au centre du corps, y = 0 au sol, il regarde vers la gauche.
   2.5D dessiné à la main : cloches galbées dont les détails tournent autour de l'axe, bras, doigts et jambes articulés, chaînes, cape et algues qui pendent.
   Un mécanisme : il ne respire pas, il avance cran par cran. Tout est cuit une fois en pièces, puis placé (aucun calque plein, aucun flou par image). */
const ANCIEN=(()=>{
const PI=Math.PI,TAU=PI*2,D=LB.da,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max,hyp=Math.hypot,at2=Math.atan2;
const rn=D.rn,PM=new Map(),P=d=>{let p=PM.get(d);if(!p)PM.set(d,p=new Path2D(d));return p};
const cl=v=>v<0?0:v>1?1:v,sm=v=>{v=cl(v);return v*v*(3-2*v)},ad=(a,b)=>{let d=(a-b)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return d};
/* ---- tons : du plus sombre au plus clair ; près, loin, fer ---- */
/* un seul cuivre pour l'Ancien, le Phare, l'ancre, les chaînes et les débris (Kevin, 29 décembre 2026 : « surtout côté métal que ça me choque ») : BL est le même, dans l'ombre */
const BR=['#1b0e19','#391c28','#5e2d2f','#8a4637','#b26a4c','#d39a74'],BL=['#170d19','#2d1826','#50282e','#743c34','#9b5b45','#b98263'],FE=['#130f1b','#272138','#423a52','#675e76','#9c92a6','#ddd3dd'];
const VG=['#234f4c','#3f8175','#79bfa9'],FROID='#a6e6d2',ENCRE='#160a16';
const LUM=[-.74,-.67];
/* ---- cuisson des pièces ---- */
const SPR={m:new Map(),k:1.6};LB.mem.onLost(()=>SPR.m.clear());
const lg=D.lg;
function crop(e,x,bx,by,K){const W=e.width,H=e.height,d=new Uint32Array(x.getImageData(0,0,W,H).data.buffer);let x0=W,y0=H,x1=-1,y1=-1;
  for(let y=0;y<H;y++){const r=y*W;let a=-1,b=-1;for(let i=0;i<W;i++)if(d[r+i]>>>24){a=i;break}if(a<0)continue;for(let i=W-1;i>=a;i--)if(d[r+i]>>>24){b=i;break}
    if(a<x0)x0=a;if(b>x1)x1=b;if(y<y0)y0=y;y1=y}
  if(x1<0)return{e:null};const o=D.mk(x1-x0+3,y1-y0+3);o.getContext('2d').drawImage(e,1-x0,1-y0);return{e:o,x:bx+(x0-1)/K,y:by+(y0-1)/K,w:o.width/K,h:o.height/K}}
/* bake(clé, boîte, fn(c, lumière)) : une pièce dans son repère */
function bake(key,B,fn,l,k){let s=SPR.m.get(key);if(s)return s;const K=k||SPR.k,e=D.mk(Math.ceil(B[2]*K),Math.ceil(B[3]*K)),x=e.getContext('2d',{willReadFrequently:true});x.setTransform(K,0,0,K,-B[0]*K,-B[1]*K);x.lineJoin='round';x.lineCap='round';fn(x,l||LUM);x.setTransform(1,0,0,1,0,0);s=crop(e,x,B[0],B[1],K);e.width=e.height=0;SPR.m.set(key,s);return s}
let HOT=0;
const im=(c,s)=>{if(!s.e)return;c.drawImage(s.e,s.x,s.y,s.w,s.h);if(HOT>0){const o=c.globalCompositeOperation,a=c.globalAlpha;c.globalCompositeOperation='lighter';c.globalAlpha=a*HOT;c.drawImage(s.e,s.x,s.y,s.w,s.h);c.globalCompositeOperation=o;c.globalAlpha=a}};
const put=(c,key,k)=>{const q=PIECES[key],s=bake(key,q[0],q[1],null,k);if(ANCIEN.vibre&&ANCIEN.vibre(c,key,s,im))return;im(c,s)};   // vibre : la pièce sonne pendant sa rage (52-rages.js)
/* pièce qui tourne beaucoup : deux éclairages cuits (lumière d'un côté, de l'autre), fondus selon l'angle : la lumière, elle, ne tourne pas */
const put2=(c,key,an)=>{const q=PIECES[key],w=sm(.5-.5*cos(an));if(w<.97)im(c,bake(key,q[0],q[1],LUM));if(w>.03){const a=c.globalAlpha;c.globalAlpha=a*w;im(c,bake(key+'*',q[0],q[1],[-LUM[0],-LUM[1]]));c.globalAlpha=a}};
const tr=(c,d,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.stroke(typeof d==='string'?P(d):d)};
/* ---- rendu de la Voix : de grands pans en dégradé, des plis d'ombre francs, un fil de lumière sur les arêtes ; ni contour noir, ni grain ---- */
const LUNE='166,227,204',CHAUD='255,222,188';
const dec=(p,x,y)=>{const q=new Path2D();q.rect(-900,-900,1800,1800);q.addPath(p,{a:1,b:0,c:0,d:1,e:x,f:y});return q};
/* boîte d'un tracé absolu : lit aussi H, V et A, que LB.da.bornes ignore (un rectangle « M H V H Z » y a une boîte vide, son dégradé ne peint rien) */
const bornes=d=>{let X=0,Y=0,x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const v=(x,y)=>{X=x;Y=y;x0=min(x0,x);x1=max(x1,x);y0=min(y0,y);y1=max(y1,y)};
  for(const m of d.matchAll(/([MLCQHVA])([^MLCQHVAZ]*)/g)){const n=(m[2].match(/-?\d*\.?\d+/g)||[]).map(Number);
    if(m[1]==='H')n.forEach(x=>v(x,Y));else if(m[1]==='V')n.forEach(y=>v(X,y));else if(m[1]==='A')for(let i=5;i+1<n.length;i+=7)v(n[i],n[i+1]);else for(let i=0;i+1<n.length;i+=2)v(n[i],n[i+1])}
  return[x0,y0,x1-x0,y1-y0]};
/* l'usure du cuivre, la même partout (corps, bras, ancre, tour, éclats) : éraflures courtes, creusées, leur bord éclairé dessous ; taches de patine mates */
function usure(c,b,m){const r=rn(abs(b[0]*7+b[1]*13+b[2]*31+b[3]*17|0)+1),n=min(9,3+(b[2]*b[3]/1500|0));c.save();c.lineCap='round';
  for(let i=0;i<n;i++){const x=b[0]+b[2]*(.12+.76*r()),y=b[1]+b[3]*(.12+.76*r()),s=min(9,m*.16)*(.6+.8*r());if(i%3===0){c.globalAlpha=.3;c.fillStyle='#3a1c26';c.beginPath();for(let k=0;k<8;k++){const a=k/8*TAU,q=s*(.7+.6*r());c.lineTo(x+cos(a)*q*1.3,y+sin(a)*q*.7)}c.closePath();c.fill();continue}
    const a=-.75+.5*r(),l=s*(.7+.9*r()),dx=cos(a)*l,dy=sin(a)*l;c.globalAlpha=.7;c.strokeStyle='#2d1420';c.lineWidth=1.5;c.beginPath();c.moveTo(x-dx,y-dy);c.lineTo(x+dx,y+dy);c.stroke();c.globalAlpha=.65;c.strokeStyle=BR[5];c.lineWidth=.8;c.beginPath();c.moveTo(x-dx*.9+.5,y-dy*.9+1.2);c.lineTo(x+dx*.9+.5,y+dy*.9+1.2);c.stroke()}c.restore()}
/* volume : dégradé dans l'axe de la lumière, un pan clair, deux pans d'ombre découpés net, arête chaude côté lanterne, froide côté lune */
function vol(c,d,T,L,o){o=o||{};const p=typeof d==='string'?P(d):d,b=o.b||bornes(d),m=o.m||min(b[2],b[3]),cx=b[0]+b[2]/2,cy=b[1]+b[3]/2,e=(abs(L[0])*b[2]+abs(L[1])*b[3])/2;
  if(o.ct!==0){c.globalAlpha=.6;tr(c,p,ENCRE,1.8);c.globalAlpha=1}
  c.save();c.clip(p);const g=c.createLinearGradient(cx+L[0]*e,cy+L[1]*e,cx-L[0]*e,cy-L[1]*e);g.addColorStop(0,T[4]);g.addColorStop(.3,T[3]);g.addColorStop(.72,T[2]);g.addColorStop(1,T[1]);c.fillStyle=g;c.fillRect(b[0]-40,b[1]-40,b[2]+80,b[3]+80);
  const pan=(k,col,al)=>{c.globalAlpha=al;c.fillStyle=col;c.fill(dec(p,L[0]*k*m,L[1]*k*m),'evenodd')};
  pan(.44,T[1],.62);pan(.2,T[0],.7);if(m>9)pan(-.13,T[4],.6);c.globalAlpha=1;
  if(T===BR&&m>=20)usure(c,b,m);
  /* un seul contour : l'arête prend le jour du côté de la lumière, la lune de l'autre ; jamais un fil clair tout autour, qui fait autocollant */
  const fil=(k,col,al)=>{c.globalAlpha=al;c.fillStyle=col;c.fill(dec(p,-L[0]*k,-L[1]*k),'evenodd')};fil(-1.1,`rgb(${LUNE})`,.3);fil((o.hl||1.2)*1.1,T[5],.8);c.restore();return p}
const rivet=(c,x,y,r,T)=>{T=T||BR;c.fillStyle='rgba(20,8,20,.62)';c.beginPath();c.arc(x+.5,y+.8,r+.5,0,TAU);c.fill();c.fillStyle=T[3];c.beginPath();c.arc(x,y,r*.92,0,TAU);c.fill();c.fillStyle=T[5];c.beginPath();c.ellipse(x-r*.3,y-r*.36,r*.42,r*.3,-.7,0,TAU);c.fill()};
/* jointure : un pli d'ombre, un fil clair dessous */
const joint=(c,d,w)=>{tr(c,d,'rgba(20,8,20,.62)',(w||2.4)*.75);c.save();c.translate(.4,1.3);tr(c,d,`rgba(${CHAUD},.38)`,.8);c.restore()};
/* patine : coulures de vert-de-gris et de rouille qui partent d'un bord */
function coulure(c,x,y,h,w,col,al){c.save();c.globalAlpha*=(al==null?.7:al)*.62;/* une tache dans le cuivre, pas un bâtonnet posé : plus large, plus courte, à bout rond et fondu */w*=1.35;h*=.72;const n=parseInt(col.slice(1),16),k=(n>>16)+','+(n>>8&255)+','+(n&255);c.fillStyle=lg(c,0,y,0,y+h,[[0,`rgba(${k},1)`],[.55,`rgba(${k},.8)`],[1,`rgba(${k},0)`]]);c.beginPath();c.moveTo(x-w,y);c.bezierCurveTo(x-w*.7,y+h*.4,x-w*.7,y+h,x-w*.1,y+h);c.bezierCurveTo(x+w*.5,y+h,x+w*.5,y+h*.35,x+w,y);c.closePath();c.fill();c.restore()}
function bernique(c,x,y,s,r){c.fillStyle='rgba(8,3,8,.6)';c.beginPath();c.ellipse(x+.8,y+s*.55,s*1.15,s*.45,0,0,TAU);c.fill();c.fillStyle='#75675e';c.beginPath();c.moveTo(x-s,y+s*.5);c.lineTo(x-s*.42,y-s*.7);c.lineTo(x+s*.42,y-s*.7);c.lineTo(x+s,y+s*.5);c.closePath();c.fill();c.fillStyle='#a4937f';c.beginPath();c.moveTo(x-s,y+s*.5);c.lineTo(x-s*.42,y-s*.7);c.lineTo(x-s*.1,y-s*.7);c.lineTo(x-s*.3,y+s*.5);c.closePath();c.fill();c.fillStyle='#17110f';c.beginPath();c.ellipse(x,y-s*.68,s*.4,s*.2,0,0,TAU);c.fill()}
const berniques=(c,x,y,rx,ry,n,seed)=>{const r=rn(seed),L=[];for(let i=0;i<n;i++)L.push([x+(r()-.5)*rx,y+(r()-.5)*ry,1.7+r()*3.2]);L.sort((a,b)=>a[1]-b[1]).forEach(q=>bernique(c,q[0],q[1],q[2]))};
/* ---- cloche galbée : surface de révolution vue d'un peu dessous. B = {R rayon à la lèvre, y0 haut, y1 lèvre, e0/e1 aplatissement des anneaux, T tons, seed, dents} ---- */
const prof=v=>{const u=min(1,v/.24);return .6*Math.sqrt(max(0,1-(1-u)*(1-u)))+.17*v+.23*v*v*v*v};
const cR=(B,v)=>B.R*(B.prof||prof)(v),cY=(B,v)=>B.y0+(B.y1-B.y0)*v,cE=(B,v)=>cR(B,v)*(B.e0+(B.e1-B.e0)*v);
const sur=(B,a,v)=>[cR(B,v)*sin(a),cY(B,v)-cE(B,v)*cos(a)];
/* lèvre ébréchée : longue et lisse, quelques éclats arrachés de largeurs inégales */
function dentsDe(B){const r=rn(B.seed*7+3),o=[[-PI/2,0]];let a=-PI/2+.1;const d=B.dent||0;while(a<PI/2-.12){if(d>0&&abs(a)<1.02&&r()<.36){const w=.13+r()*.2,h=d*(.5+r()*.7);o.push([a,0],[a+w*.18,-h*.75],[a+w*.45,-h],[a+w*.62,-h*.55],[a+w*.86,-h*.7],[a+w,0]);a+=w+.16+r()*.2}else{o.push([a,r()*.008]);a+=.06+r()*.1}}o.push([PI/2,0]);return o}
function cloche(c,B){const T=B.T,r=rn(B.seed),N=26,poly=(pts,col)=>{c.fillStyle=col;c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill()};
  const arc=(v,a,b,n)=>{const o=[];for(let i=0;i<=(n||N);i++)o.push(sur(B,a+(b-a)*i/(n||N),v));return o},H=PI/2;
  /* l'intérieur, vu sous la lèvre */
  const back=[];for(let i=0;i<=N;i++){const a=-H+PI*i/N;back.push([B.R*sin(a),B.y1+cE(B,1)*cos(a)*.86])}
  if(B.creux!==0){/* sous les éclats de la lèvre on voit la paroi, jamais le ciel */const e=arc(1,-H,H).reverse(),fond=arc(1-1.35*(B.dent||0),-H,H).reverse();c.lineWidth=1.4;c.strokeStyle='rgba(22,10,22,.6)';c.beginPath();back.concat(e).forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.stroke();poly(back.concat(fond),B.dedans||'#0a0509');if(B.creuxFn){c.save();c.beginPath();back.concat(fond).forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.clip();B.creuxFn(c,B,0);c.restore()}else
    if(B.lueur){c.save();c.beginPath();back.concat(e).forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.clip();const g=c.createRadialGradient(B.lueur[1],B.y1-4,2,B.lueur[1],B.y1,B.R*B.lueur[2]);g.addColorStop(0,`rgba(${B.lueur[0]},${B.lueur[3]})`);g.addColorStop(1,`rgba(${B.lueur[0]},0)`);c.fillStyle=g;c.fillRect(-B.R,B.y1-60,2*B.R,120);c.restore()}
    c.strokeStyle=B.bordCreux||'rgba(120,210,190,.35)';c.lineWidth=1.4;c.beginPath();back.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()}
  /* silhouette : flancs, puis lèvre ébréchée */
  const D_=dentsDe(B),S=[];for(let i=0;i<=16;i++)S.push(sur(B,-H,i/16));const lip=D_.map(([a,d])=>sur(B,a,1+d));const Sr=[];for(let i=16;i>=0;i--)Sr.push(sur(B,H,i/16));
  const sil=S.concat(lip,Sr),dome=[];for(let i=0;i<=14;i++){const a=H+PI*i/14;const q=sur(B,a,.02);dome.push([q[0],q[1]])}
  const p=new Path2D();sil.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath();c.globalAlpha=.6;c.strokeStyle=ENCRE;c.lineWidth=1.8;c.stroke(p);c.globalAlpha=1;
  const y0=B.y0-cE(B,.3),Y=st=>lg(c,0,y0,0,B.y1+4,st),box=()=>c.fillRect(-B.R-9,B.y0-B.R,2*B.R+18,B.y1-B.y0+2*B.R);
  c.save();c.clip(p);c.fillStyle=Y([[0,T[3]],[.45,T[2]],[1,T[1]]]);box();
  /* pans du métal, comme les plis de la robe : chacun file du haut vers la lèvre, dégradé de haut en bas, bord net */
  const G={vif:Y([[0,T[5]],[.3,T[4]],[.8,T[3]],[1,T[2]]]),clair:Y([[0,T[4]],[.45,T[3]],[1,T[2]]]),omb:Y([[0,T[2]],[.5,T[1]],[1,T[0]]]),nuit:Y([[0,T[1]],[.45,T[0]],[1,T[0]]])};
  const pan=(a,b,k,al,w0)=>{const A=[],Z=[],m=(a+b)/2,h=(b-a)/2;for(let i=0;i<=16;i++){const v=i/16*1.1,w=h*(w0==null?1:w0+(1-w0)*Math.pow(v/1.1,.8));A.push(sur(B,m-w,v));Z.push(sur(B,m+w,v))}c.globalAlpha=al==null?1:al;poly(A.concat(Z.reverse()),G[k]);c.globalAlpha=1};
  const j_=(r()-.5)*.12;pan(-H,-1.3,'omb',.7);pan(-1.3,-.12+j_,'clair',.92);pan(-1.0,-.52+j_,'vif',.9,.25);pan(.34+j_,H,'omb',.92);pan(.8+j_,1.4,'nuit',.8,.45);
  /* fil clair sur trois arêtes */
  const fil=(a,col,w,v0,v1)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(let i=0;i<=12;i++){const q=sur(B,a,v0+(v1-v0)*i/12);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}c.stroke()};
  fil(-.12+j_,`rgba(${CHAUD},.3)`,.8,.1,1);
  /* ombre portée du dessus */
  if(B.ao){c.fillStyle=lg(c,0,cY(B,B.ao[0]),0,cY(B,B.ao[1]),[[0,`rgba(16,6,18,${.86*(B.aoF||1)})`],[.55,`rgba(16,6,18,${.45*(B.aoF||1)})`],[1,'rgba(16,6,18,0)']]);box()}
  if(B.us)usure(c,[-B.R*.8,B.y0+(B.y1-B.y0)*.3,B.R*1.6,(B.y1-B.y0)*.66],52);
  /* rouille et vert-de-gris : peu de langues, larges, qui coulent des cordons */
  for(const v of (B.cordons||[]).concat(B.ao?[]:[.05])){for(let i=0;i<3;i++){const a=-1.1+2.1*(i+.15+.7*r())/3,q=sur(B,a,v),k=cos(a),u=(i+(v>.5?1:0))%3===1;coulure(c,q[0],q[1],(.3+.34*r())*(B.y1-B.y0),(u?.035:.05)*B.R*(1+.8*r())*k,u?VG[a<-.2?1:0]:a<.3?'#c2643f':'#5f2a2a',u?.5:.42)}}
  /* cordons : un bourrelet clair d'un côté, éteint de l'autre */
  const L=(vv,col,w,a,b)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();arc(vv,a,b).forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()},u1=1/(B.y1-B.y0),HG=(a,b,d,e)=>lg(c,-B.R,0,B.R,0,[[0,a],[.3,b],[.62,d],[1,e]]);
  for(const v of B.cordons||[]){L(v+3*u1,'rgba(20,8,20,.55)',2.6,-H,H);L(v,HG(T[3],T[4],T[2],T[1]),4.4,-H,H);L(v-1.9*u1,HG(T[4],T[5],T[3],`rgba(${LUNE},.7)`),1,-H,H)}
  /* lèvre épaisse */
  {const e=D_.map(([a,d])=>[a,1+d]),tl=(dy,col,w)=>{c.lineWidth=w;c.strokeStyle=col;c.beginPath();e.forEach(([a,v],i)=>{const q=sur(B,a,v);i?c.lineTo(q[0],q[1]-dy):c.moveTo(q[0],q[1]-dy)});c.stroke()};tl(2.4,HG(T[3],T[4],T[2],T[1]),5);tl(5.4,'rgba(20,8,20,.4)',1.2);tl(.7,HG(T[4],T[5],T[4],`rgba(${LUNE},.9)`),1.3)}
  /* arêtes : lanterne à gauche, lune à droite */
  const edge=(sd,col,w,k)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(let i=0;i<=16;i++){const q=sur(B,sd*(H-.02),i/16);i?c.lineTo(q[0]-sd*k,q[1]):c.moveTo(q[0]-sd*k,q[1])}c.stroke()};
  edge(-1,`rgba(${CHAUD},.42)`,1.3,.6);edge(1,`rgba(${LUNE},.5)`,1.5,.7);
  if(B.plus)B.plus(c,B,r,sur);c.restore();return p}
/* détail posé sur la surface qui tourne : (c, cloche, angle, hauteur, fn dans le repère du détail) */
function pose(c,B,a,v,f){a=ad(a,0);const k=cos(a);if(k<.12)return;const q=sur(B,a,v),sl=cE(B,v)*sin(a)/(cR(B,v)*k);c.save();c.translate(q[0],q[1]);c.transform(k,sl*k,0,1,0,0);const o=c.globalAlpha;if(k<.32)c.globalAlpha=o*(k-.12)/.2;f(k,a);c.restore()}
/* ---- les pièces ---- */
const SK={R:115,y0:-164,y1:-98,e0:.13,e1:.12,seed:11,T:BR,dent:.13,nd:24,cordons:[.82],ao:[.42,.74],creux:0};
const WA={R:107,y0:-190,y1:-119,e0:.16,e1:.15,seed:19,T:BR,dent:.12,nd:22,cordons:[.8],ao:[.42,.72],creux:0};
const CH={R:101,y0:-288,y1:-134,e0:.3,e1:.19,seed:27,T:BR,dent:.06,nd:20,cordons:[.3,.9],vg:6,creux:0};
const HD={R:60,y0:-84,y1:4,e0:.34,e1:.3,seed:35,T:BR,dent:.09,nd:16,cordons:[.32,.8],vg:5,dedans:'#1a0c0a',bordCreux:'rgba(255,200,130,.75)',lueur:['255,196,110',-6,1,.95]};
/* dedans de la cloche de tête, vu d'en dessous : la paroi de bronze remonte vers la couronne, seize pans de réflecteur, une lentille d'ambre en gradins sertie de fer, et l'œillet du battant. lit : 0 éteinte, 1 la lumière seule (posée par-dessus) */
function LAMPE(c,B,lit){const an=(v,k=1,dy=0)=>{const r=cR(B,v)*k;return[0,cY(B,v)+dy,r,r*.285]},el=q=>{c.beginPath();c.ellipse(q[0],q[1],q[2],q[3],0,0,TAU)},pt=(a,q)=>[q[0]+q[2]*cos(a),q[1]+q[3]*sin(a)];
  const A0=an(1),A1=an(.95,.93),A2=an(.90,.86),A3=an(.76,.74,2),L0=[0,-3,31,9.6],n=14;
  if(!lit){c.fillStyle=lg(c,-60,0,60,0,[[0,'#8d4a38'],[.35,'#6b3431'],[.7,'#3a1c26'],[1,'#22101b']]);c.fillRect(-70,-60,140,100);
    /* bourrelet intérieur, puis marche d'ombre */
    el(A1);c.fillStyle='#1a0c14';c.fill();el([A1[0],A1[1]-1.4,A1[2]-1.2,A1[3]-.6]);c.fillStyle=lg(c,-55,0,55,0,[[0,'#5d2e2e'],[1,'#2a1420']]);c.fill();el(A2);c.fillStyle='#160a12';c.fill()}
  /* pans du réflecteur : ils rayonnent de la lampe, francs, un clair sur deux */
  for(let i=0;i<n;i++){const a=i*TAU/n+.1,b=a+TAU/n,m=(a+b)/2,k=.5+.5*sin(m-.5),t=(k>.62?2:k>.25?1:0)-(i%2&&k>.25?1:0),g=.02;c.beginPath();for(const q of[pt(a+g,A2),pt(b-g,A2),pt(b-g,A3),pt(a+g,A3)])c.lineTo(q[0],q[1]);c.closePath();c.fillStyle=lit?['rgba(186,84,34,.85)','rgba(232,138,58,.92)','rgba(255,196,108,.96)'][t]:['#3a1d22','#55302b','#7a4836'][t];c.fill()}
  /* sertissure de fer */
  if(!lit){el([0,L0[1]+1.4,L0[2]+4.6,L0[3]+2.6]);c.fillStyle='#120910';c.fill();el([0,L0[1],L0[2]+3.4,L0[3]+1.7]);c.fillStyle=lg(c,-38,0,38,0,[[0,FE[4]],[.45,FE[2]],[1,FE[1]]]);c.fill()}
  /* la lentille : un verre bombé, le feu au cœur, deux gradins nets seulement */
  const G=lit?['#e07c2c','#ffc062','#fff3cf']:['#31171a','#5a2c22','#8a5230'];[[1,0],[.74,-1],[.42,-1.8]].forEach(([k,d],i)=>{el([-1.2*i,L0[1]+d,L0[2]*k,L0[3]*k]);c.fillStyle=G[i];c.fill()});
  if(lit){const g=c.createRadialGradient(-2,L0[1]-1,1,-2,L0[1]-1,44);g.addColorStop(0,'rgba(255,252,236,1)');g.addColorStop(.22,'rgba(255,240,196,.75)');g.addColorStop(.6,'rgba(255,190,96,.28)');g.addColorStop(1,'rgba(255,150,60,0)');c.fillStyle=g;c.fillRect(-70,-60,140,100);
    /* éclat du verre, et la lumière qui accroche le bord du bronze */
    c.fillStyle='rgba(255,255,246,.9)';c.beginPath();c.ellipse(-19,L0[1]-3.4,6.4,1.7,-.22,0,TAU);c.fill();
    c.strokeStyle='rgba(255,190,104,.85)';c.lineWidth=2.2;c.beginPath();c.ellipse(A0[0],A0[1]-1.4,A0[2]-3,A0[3]-1.7,0,PI*.12,PI*.88);c.stroke()}
  else{c.fillStyle='rgba(255,226,190,.35)';c.beginPath();c.ellipse(-19,L0[1]-3.4,6.4,1.7,-.22,0,TAU);c.fill();c.fillStyle=lg(c,0,-22,0,-6,[[0,'rgba(22,8,16,.92)'],[1,'rgba(22,8,16,0)']]);c.fillRect(-70,-60,140,60)}}
HD.creuxFn=LAMPE;
const EP=(T,seed)=>({R:50,y0:-64,y1:9,e0:.2,e1:.16,seed,T,dent:.13,nd:16,cordons:[.36,.8],vg:4,dedans:'#090509'});
const EN=EP(BR,43),EL=EP(BL,51);
const BT=(T,seed)=>({R:41,y0:-74,y1:-6,e0:.02,e1:-.13,seed,T,dent:.0,nd:12,cordons:[.36,.72],vg:4,creux:0,ao:[0,.34],prof:v=>.47+.1*v+.43*Math.pow(v,3)});
const BN=BT(BR,61),BF=BT(BL,67);
const HOLE='M-37 -35L-24 -27L-13 -40L1 -30L16 -40L24 -23L41 -16L31 -1L40 16L22 19L14 37L-3 25L-19 34L-26 14L-42 7L-30 -7Z';
const HOLE2='M-54 -27L-39 -28L-34 -44L-18 -34L-9 -48L4 -36L19 -45L25 -30L46 -28L40 -12L58 -3L42 6L54 21L33 22L27 37L10 30L0 42L-14 33L-33 41L-34 24L-54 20L-41 6L-57 -6L-42 -12Z';   // après la rage 2
const trou=(c,H)=>{const p=P(H);
    /* tôle arrachée : pétales retournés */
    vol(c,H,BR,LUM,{});
    tr(c,p,BR[1],13);tr(c,p,BR[3],8);c.save();c.translate(-1.6,-1.8);tr(c,p,BR[4],2.4);c.restore();c.save();c.translate(1.4,1.6);tr(c,p,ENCRE,3);c.restore();
    c.save();c.clip(p);c.fillStyle='#06222e';c.fillRect(-60,-60,120,120);const g=c.createRadialGradient(-2,0,3,-2,0,50);g.addColorStop(0,'#f4ffff');g.addColorStop(.26,'#a4f6ff');g.addColorStop(.52,'#35c3e2');g.addColorStop(.8,'#0f6d90');g.addColorStop(1,'#06303f');c.fillStyle=g;c.fillRect(-60,-60,120,120);
    tr(c,'M-2 0Q-24 8 -32 34M-2 0Q14 14 14 44M-2 0Q22 -10 34 -26M-2 0Q-18 -20 -20 -44','rgba(226,254,255,.5)',2);c.restore();
    c.save();c.clip(p);c.save();c.translate(3,4);tr(c,p,'rgba(2,14,22,.8)',9);c.restore();c.restore();tr(c,p,'#c9fbff',1.6)};
const GEAR=(()=>{let d='';const n=11;for(let i=0;i<n;i++){const a=i/n*TAU,w=TAU/n;for(const[u,r]of[[-.26,24],[-.17,31],[.17,31],[.26,24]]){const x=cos(a+u*w)*r,y=sin(a+u*w)*r;d+=(d?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}}return d+'Z'})();
const anneau=(c,T,rx,ry,w)=>{c.strokeStyle=ENCRE;c.lineWidth=w+1.3;c.beginPath();c.ellipse(0,0,rx,ry,0,0,TAU);c.stroke();c.strokeStyle=T[2];c.lineWidth=w;c.stroke();c.strokeStyle=T[4];c.lineWidth=w*.4;c.beginPath();c.ellipse(-w*.12,-w*.2,rx,ry,0,PI*.95,PI*1.65);c.stroke();c.strokeStyle='rgba(130,214,194,.6)';c.lineWidth=w*.25;c.beginPath();c.ellipse(w*.25,w*.2,rx,ry,0,-.3,PI*.4);c.stroke()};
const disque=(c,r,T,L)=>{vol(c,`M${-r} 0A${r} ${r} 0 1 0 ${r} 0A${r} ${r} 0 1 0 ${-r} 0Z`,T,L,{b:[-r,-r,2*r,2*r]});c.strokeStyle='rgba(20,8,20,.75)';c.lineWidth=2;c.beginPath();c.arc(0,0,r*.66,0,TAU);c.stroke();c.strokeStyle='rgba(243,185,133,.4)';c.lineWidth=1;c.beginPath();c.arc(.6,.8,r*.66,0,TAU);c.stroke();for(let i=0;i<6;i++){const a=i/6*TAU+.3;rivet(c,cos(a)*r*.83,sin(a)*r*.83,r*.07,T)}rivet(c,0,0,r*.3,T)};
const piston=(c,x,y0,y1,w,L)=>{vol(c,`M${x-w*.36} ${y0}H${x+w*.36}V${y1}H${x-w*.36}Z`,FE,L,{ct:2.4});const h=(y1-y0)*.58;vol(c,`M${x-w/2} ${y0}H${x+w/2}V${y0+h}H${x-w/2}Z`,BR,L,{ct:2.4});joint(c,`M${x-w/2} ${y0+h-5}H${x+w/2}`,1.6)};
/* doigt : une phalange (origine à l'articulation, vers +y) */
const phal=(c,L,T,w,l)=>{vol(c,`M${-w*.5} 0Q${-w*.58} ${-w*.5} 0 ${-w*.52}Q${w*.58} ${-w*.5} ${w*.5} 0L${w*.42} ${l}Q0 ${l+w*.42} ${-w*.42} ${l}Z`,T,L,{ct:2.6,b:[-w/2,-w/2,w,l+w*.8]});c.fillStyle='rgba(20,8,20,.7)';c.beginPath();c.arc(0,0,w*.2,0,TAU);c.fill()};
const ancreP=(c,L)=>{
  /* organeau */
  c.save();c.translate(-84,0);c.strokeStyle=ENCRE;c.lineWidth=10;c.beginPath();c.arc(0,0,17,0,TAU);c.stroke();c.strokeStyle=BR[2];c.lineWidth=8.4;c.stroke();const la=at2(L[1],L[0]);c.strokeStyle=BR[4];c.lineWidth=3;c.beginPath();c.arc(0,0,19,la-1,la+1);c.stroke();c.beginPath();c.arc(0,0,14.4,la+PI-.8,la+PI+.8);c.stroke();c.strokeStyle='rgba(130,214,194,.7)';c.lineWidth=1.6;c.beginPath();c.arc(0,0,20.4,la+PI-.8,la+PI+.9);c.stroke();c.restore();
  /* bras en croissant */
  vol(c,'M330 0C326 -36 306 -92 262 -138C238 -162 214 -178 186 -190L196 -168C220 -152 238 -130 252 -104C268 -74 276 -40 280 0C276 40 268 74 252 104C238 130 220 152 196 168L186 190C214 178 238 162 262 138C306 92 326 36 330 0Z',BR,L,{m:46,ct:3.6});
  /* les bras : le bord du dehors à l'ombre, le dos au jour, comme les cloches */c.save();c.clip(P('M330 0C326 -36 306 -92 262 -138C238 -162 214 -178 186 -190L196 -168C220 -152 238 -130 252 -104C268 -74 276 -40 280 0C276 40 268 74 252 104C238 130 220 152 196 168L186 190C214 178 238 162 262 138C306 92 326 36 330 0Z'));tr(c,'M331 0C327 -36 307 -93 263 -139C239 -163 215 -179 187 -191M331 0C327 36 307 93 263 139C239 163 215 179 187 191','rgba(27,14,25,.62)',28);tr(c,'M290 0C286 -42 268 -92 228 -140M290 0C286 42 268 92 228 140','rgba(211,154,116,.3)',7);c.restore();
  tr(c,'M314 0C308 -42 286 -96 236 -140M314 0C308 42 286 96 236 140','rgba(20,8,20,.6)',2.4);tr(c,'M317 0C311 -43 289 -98 239 -142M317 0C311 43 289 98 239 142','rgba(211,154,116,.4)',1.1);
  /* pattes : fers de lance à barbe */
  for(const s of[-1,1]){const q=(x,y)=>x+' '+y*s;vol(c,`M${q(134,-222)}L${q(176,-150)}L${q(192,-164)}L${q(206,-140)}L${q(214,-172)}L${q(236,-176)}L${q(212,-196)}L${q(222,-214)}L${q(186,-206)}Z`,BR,L,{m:44,ct:3.4});
    c.fillStyle='rgba(211,154,116,.2)';c.fill(P(`M${q(138,-220)}L${q(208,-174)}L${q(212,-194)}L${q(222,-212)}L${q(186,-205)}Z`));c.fillStyle='rgba(27,14,25,.62)';c.fill(P(`M${q(138,-220)}L${q(208,-174)}L${q(213,-171)}L${q(206,-143)}L${q(192,-166)}L${q(176,-153)}Z`));tr(c,`M${q(140,-218)}L${q(206,-176)}`,'rgba(20,8,20,.7)',2.2);tr(c,`M${q(140,-216)}L${q(208,-173)}`,'rgba(211,154,116,.6)',1.1)}
  /* diamant et verge à pans */
  vol(c,'M344 0L312 -20L282 -17L282 17L312 20Z',BR,L,{ct:3.2});
  vol(c,'M-72 -8L286 -11.5L286 11.5L-72 8Z',BR,L,{m:23,ct:3.4});c.fillStyle='rgba(27,14,25,.42)';c.fillRect(-71,1.5,356,6.8);tr(c,'M-66 -2.6L282 -3.6','rgba(20,8,20,.45)',1.6);tr(c,'M-66 -4L282 -5.4','rgba(211,154,116,.5)',1.1);
  /* frettes */
  for(const x of[-58,20,64,214,262]){vol(c,`M${x} -13H${x+12}V13H${x}Z`,FE,L,{ct:2.8});rivet(c,x+6,-6,1.8,FE);rivet(c,x+6,6,1.8,FE)}
  /* jas */
  /* fer plat de cuivre à bouts carrés : le tube gris à boules, plus jamais (Kevin, 29 déc. 2026) */vol(c,'M-45 -58L-29 -58L-25 0L-29 58L-45 58L-49 0Z',BR,L,{m:22,ct:3.4});tr(c,'M-41.5 -54L-44 0L-41.5 54','rgba(211,154,116,.5)',1.1);tr(c,'M-33 -54L-31 0L-33 54','rgba(20,8,20,.45)',1.6);for(const s of[-1,1]){c.save();c.translate(-37,s*61);vol(c,'M-12 -5L-10 -6.5H10L12 -5V5L10 6.5H-10L-12 5Z',BR,L,{m:14,ct:3});rivet(c,-5,0,1.8);rivet(c,5,0,1.8);c.restore()}joint(c,'M-49 -14H-26M-49 14H-26',2);
  /* cordage rompu, coquillages, algue morte */
  for(let i=0;i<7;i++){const x=88+i*8;tr(c,`M${x} -13Q${x+9} 0 ${x+3} 13`,ENCRE,6.4);tr(c,`M${x} -12Q${x+9} 0 ${x+3} 12`,'#6f6248',5);tr(c,`M${x-.6} -10Q${x+6} -4 ${x+5} 1`,'#a8997a',1.5)}
  berniques(c,288,-34,18,30,4,61);
  const r=rn(9);for(let i=0;i<13;i++){const s=i%2?1:-1,u=r(),x=300-90*u*u-6,y=s*(20+u*140);c.fillStyle=VG[i%3];c.globalAlpha=.5;c.beginPath();c.ellipse(x,y,3+r()*5,2+r()*3,s*.9,0,TAU);c.fill()}c.globalAlpha=1};
const aplat=(c,L,key)=>{ancreP(c,L);c.globalCompositeOperation='source-atop';c.fillStyle=SOLP[key];c.fillRect(-120,-250,490,500)};
/* l'anneau du harpon : fer rond forgé, à facettes, pris dans la douille ; à part, pour qu'un tentacule passe dedans */
const annH=(c,L)=>{c.save();c.translate(-114,0);const la=at2(L[1],L[0]);for(const[w,k]of[[8.4,ENCRE],[6,BR[2]]]){c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.arc(0,0,11.4,0,TAU);c.stroke()}c.lineCap='butt';for(const[r,w,a,k]of[[12,3.6,1.5,BR[3]],[12.8,2,1,BR[4]],[13.2,1,.6,BR[5]],[9.6,1.8,-1.3,BR[1]]]){const m=a<0?la+Math.PI:la,h=abs(a);c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.arc(0,0,a<0?13:r,m-h,m+h);c.stroke()}c.restore()};
const harponP=(c,L)=>{   /* origine à la prise, pointe vers +x */
  vol(c,'M-100 -4L92 -5L92 5L-100 4Z',['#1a1014','#33201c','#563526','#7d5236','#ab7a50','#e6bd8c'],L,{m:10,ct:3});
  for(let i=0;i<6;i++){const x=-70+i*9;tr(c,`M${x} -5.4L${x+6} 5.4`,'#2a1a16',3.4);tr(c,`M${x} -5L${x+5.4} 5`,'#8a7a5e',1.7)}
  annH(c,L);/* la douille : le bois entre dedans, deux rivets la tiennent */vol(c,'M-103 -5.6L-99 -7L-79 -7L-77 -5.6L-77 5.6L-79 7L-99 7L-103 5.6Z',BR,L,{m:14,ct:2.8});c.fillStyle='rgba(20,8,20,.5)';c.fillRect(-77,-5,3,10);for(const x of[-95,-84])rivet(c,x,0,1.8);
  vol(c,'M74 -8L104 -6L104 6L74 8Z',BR,L,{ct:3});rivet(c,82,0,2);
  vol(c,'M150 0L112 -13L100 -6L84 -25L78 -23L90 -4L90 4L78 20L84 23L100 6L112 13Z',BR,L,{m:22,ct:3.2});
  tr(c,'M147 0L98 0','rgba(20,8,20,.6)',1.8);tr(c,'M147 -.8L98 -1.8','rgba(255,222,188,.4)',1);coulure(c,96,2,9,2.4,'#d8743a',.6)};
const gantelet=(c,L,T,s)=>{   /* avant-bras : coude en 0, main vers +y */
  c.save();c.scale(s,1);
  vol(c,'M-13 6H13V40H-13Z',FE,L,{ct:3});
  vol(c,'M-17 18C-18 42 -25 60 -34 80Q0 92 34 80C25 60 18 42 17 18Q0 10 -17 18Z',T,L,{m:52,ct:3.4});
  joint(c,'M-20 38Q0 46 20 38M-27 60Q0 70 27 60');for(const x of[-14,0,14])rivet(c,x,31+abs(x)*-.1,2.4,T);
  coulure(c,-15,61,18,3,VG[2],.55);coulure(c,8,40,20,3.4,VG[0],.8);coulure(c,-4,64,14,2,'#d8743a',.5);
  /* bourrelet du poignet */
  vol(c,'M-38 76Q0 92 38 76L40 90Q0 107 -40 90Z',T,L,{m:22,ct:3.4});for(const[x,y]of[[-29,88],[-11,93.6],[10,93.8],[29,88.6]])rivet(c,x,y,2.8,T);
  c.restore();disque(c,s*21,T,L)};
/* la tranche d'une tôle arrachée : une épaisseur de cuivre à l'ombre, son arête au jour, jamais un liseré clair en zigzag (Kevin, 29 déc. 2026) */
const tranche=(c,d,T)=>{tr(c,d,ENCRE,4.4);tr(c,d,T[1],3);c.save();c.translate(-.5,-.7);tr(c,d,T[3],1.2);c.restore()};
/* gantelet perdu : l'os de fer, deux pistons, un reste de tôle déchirée au coude et le bourrelet du poignet */
const ganteletB=(c,L,T)=>{
  vol(c,'M-8 4H8V84H-8Z',FE,L,{ct:3});piston(c,-15,10,84,11,L);piston(c,15,10,84,11,L);
  c.save();const g=c.createLinearGradient(0,20,0,80);g.addColorStop(0,'rgba(40,200,232,0)');g.addColorStop(.5,'rgba(60,214,240,.42)');g.addColorStop(1,'rgba(40,200,232,0)');c.globalCompositeOperation='source-atop';c.fillStyle=g;c.fillRect(-8,14,16,70);c.restore();
  for(const y of[34,58]){vol(c,`M-21 ${y}H21V${y+7}H-21Z`,FE,L,{ct:2.6});rivet(c,-15,y+3.5,1.8,FE);rivet(c,15,y+3.5,1.8,FE)}
  /* tôle restée au coude, bord retourné */
  vol(c,'M-17 14C-18 24 -20 32 -22 44L-17 46L-14 39L-8 38L-5 29L2 27L6 31L8 40L13 41L15 32L20 29C18 24 17 18 17 14Q0 6 -17 14Z',T,L,{m:24,ct:3.2});
  tranche(c,'M-22 44L-17 46L-14 39L-8 38L-5 29L2 27L6 31L8 40L13 41L15 32L20 29',T);rivet(c,-9,22,2.3,T);
  vol(c,'M-38 76Q0 92 38 76L40 90Q0 107 -40 90Z',T,L,{m:22,ct:3.4});for(const[x,y]of[[-29,88],[-11,93.6],[10,93.8]])rivet(c,x,y,2.8,T);
  vol(c,'M-34 79L-31 66L-26 64L-23 70L-17 72L-15 82Z',T,L,{m:12,ct:2.8});tr(c,'M-34 79L-31 66L-26 64L-23 70L-17 72L-15 82',ENCRE,1.8);
  disque(c,21,T,L)};
/* cage du torse : la tôle est arrachée plus loin, les trois barreaux tiennent, tordus, rivetés au bord (le Phare les reprend autour de sa lanterne) */
const barreauxB=c=>{['M-34 -57Q-46 -14 -37 8Q-30 28 -33 57','M-5 -61Q-15 -22 -6 2Q4 24 -2 60','M24 -59Q17 -16 25 6Q34 28 29 55'].forEach(d=>{tr(c,d,ENCRE,7.6);tr(c,d,BR[1],6.4);c.save();c.translate(-1.6,0);tr(c,d,'rgba(130,240,255,.75)',1.3);c.restore();c.save();c.translate(1.9,0);tr(c,d,'rgba(120,236,255,.45)',1);c.restore()});
  for(const[x,y]of[[-34,-56],[-5,-60],[24,-58],[-33,56],[-2,58],[29,54]])rivet(c,x,y,3.4)};
/* os d'un bras arraché : court, en cuivre sombre, rompu de biais ; on voit l'épaisseur du tube et son creux (« les deux tubes gris moche », Kevin, 29 déc. 2026). e : le bord rompu, [place de -1 à 1, écart] */
const osCasse=(c,x,y0,y1,w,L,k)=>{const h=w*.46,E=[[[-1,4],[-.55,3],[-.35,-3],[.2,-5],[.5,-1],[1,-8]],[[-1,-7],[-.5,-5],[-.2,1],[.25,2],[.45,6],[1,3]]][k],b=E.map(([u,d])=>[x+u*h,y1+d]),D_=q=>q.map(([a,b],i)=>(i?'L':'M')+a.toFixed(1)+' '+b.toFixed(1)).join(''),f=[...b].reverse().map(([a,d],i)=>[x+(a-x)*.62,d-3.4-(i%2)*1.6]);
  vol(c,`M${x-h} ${y0}${D_(b).replace('M','L')}L${x+h} ${y0}Z`,BL,L,{ct:2.6});c.fillStyle=ENCRE;c.fill(P(D_([...b,...f])+'Z'));tr(c,D_(b),BR[1],2.6);c.save();c.translate(-.4,-.7);tr(c,D_(b),BR[4],1);c.restore();tr(c,`M${x-h*.5} ${y0}V${y1-9}`,'rgba(211,154,116,.35)',1.4)};
const manche=(c,L,T,l,s,os)=>{c.save();c.scale(s,1);if(os){osCasse(c,10,2,l-9,13,L,0);if(os>1)osCasse(c,-9,2,l-6,13,L,1)}else{piston(c,10,2,l-4,13,L);piston(c,-9,2,l-4,13,L)}vol(c,`M-23 -10C-29 8 -25 ${l*.4} -18 ${l*.62}Q0 ${l*.74} 18 ${l*.62}C25 ${l*.4} 28 8 22 -10Z`,T,L,{m:42,ct:3.2});joint(c,`M-24 ${l*.4}Q0 ${l*.52} 24 ${l*.4}`);rivet(c,-14,l*.3,2.6,T);rivet(c,0,l*.34,2.6,T);rivet(c,14,l*.3,2.6,T);coulure(c,-6,l*.42,14,3,VG[1],.6);c.restore()};
const paume=(c,L,T)=>{vol(c,'M-23 -20Q0 -28 23 -20L25 4Q14 14 0 13Q-14 14 -25 4Z',T,L,{ct:3.2});joint(c,'M-20 -9Q0 -15 20 -9',2);rivet(c,-10,0,2.2,T);rivet(c,9,0,2.2,T)};
/* poing refermé sur une hampe : x le long de la hampe */
const poing=(c,L,T)=>{[[-17,0],[0,1.5],[17,0]].forEach(([x,y],i)=>{vol(c,`M${x-8} ${-18+y}Q${x} ${-25+y} ${x+8} ${-18+y}L${x+8.6} ${-2+y}L${x+7.4} ${14+y}Q${x} ${21+y} ${x-7.4} ${14+y}L${x-8.6} ${-2+y}Z`,T,L,{m:17,ct:3.2});joint(c,`M${x-8} ${-2+y}Q${x} ${-6+y} ${x+8} ${-2+y}`,1.8);rivet(c,x,-13+y,1.9,T)});
  /* le pouce, en deux phalanges : sa base sort du côté de la main, il se replie par-dessus les deux premiers doigts */
  const os=(x,y,a,w,l)=>{c.save();c.translate(x,y);c.rotate(a);phal(c,[L[0]*cos(a)+L[1]*sin(a),L[1]*cos(a)-L[0]*sin(a)],T,w,l);c.restore()};
  os(-29,1,-.62,17,21);os(-16,19,-1.72,14.5,19);rivet(c,-4,17,1.7,T)};
const PIECES={
  jupeD:[[-125,-140,250,80],c=>{const e=.86*cE(SK,1);c.fillStyle=lg(c,0,SK.y1-cE(SK,1),0,SK.y1+e,[[0,'#07040c'],[.6,'#0f0a18'],[1,'#1b1426']]);c.beginPath();c.ellipse(0,SK.y1,SK.R-.5,cE(SK,1),0,PI,TAU);c.ellipse(0,SK.y1,SK.R-.5,e,0,0,PI);c.fill();
    c.save();c.clip();const g=c.createRadialGradient(-14,SK.y1-6,2,-14,SK.y1-4,78);g.addColorStop(0,'rgba(90,225,255,.34)');g.addColorStop(1,'rgba(90,225,255,0)');c.fillStyle=g;c.fillRect(-120,-140,240,80);c.restore();c.strokeStyle=`rgba(${LUNE},.5)`;c.lineWidth=1.3;c.beginPath();c.ellipse(0,SK.y1,SK.R-1,e-.6,0,.02,PI-.02);c.stroke()}],
  /* l'ombre de la cloche sur le haut des jambes, à l'intérieur de l'ouverture seulement */
  jupeO:[[-125,-140,250,80],c=>{const e=.86*cE(SK,1);c.beginPath();c.ellipse(0,SK.y1,SK.R-1,cE(SK,1)+6,0,PI,TAU);c.ellipse(0,SK.y1,SK.R-1,e,0,0,PI);c.fillStyle=lg(c,0,SK.y1-cE(SK,1),0,SK.y1+e,[[0,'rgba(9,5,15,.95)'],[.5,'rgba(9,5,15,.72)'],[1,'rgba(9,5,15,0)']]);c.fill()}],
  jupe:[[-125,-180,250,110],c=>cloche(c,SK)],taille:[[-115,-210,230,110],c=>cloche(c,WA)],
  buste:[[-110,-325,220,200],c=>cloche(c,Object.assign({plus:(c,B,r,S)=>{/* ombre de la tête et des épaules */const g=c.createRadialGradient(-36,-240,14,-36,-240,78);g.addColorStop(0,'rgba(18,7,20,.6)');g.addColorStop(.6,'rgba(18,7,20,.3)');g.addColorStop(1,'rgba(18,7,20,0)');c.fillStyle=g;c.fillRect(-120,-330,200,190);
      const h=c.createRadialGradient(92,-222,10,92,-222,58);h.addColorStop(0,'rgba(18,7,20,.75)');h.addColorStop(1,'rgba(18,7,20,0)');c.fillStyle=h;c.fillRect(20,-300,90,150)}},CH))],
  trou:[[-70,-70,140,140],c=>trou(c,HOLE)],trouB:[[-70,-70,140,140],c=>trou(c,HOLE2)],
  roue:[[-36,-36,72,72],c=>{c.fillStyle='rgba(4,26,38,.88)';const p=new Path2D(GEAR);p.arc(0,0,17,0,TAU);c.fill(p,'evenodd');tr(c,GEAR,'rgba(150,244,255,.55)',1.1);c.lineWidth=5;c.strokeStyle='rgba(4,26,38,.88)';for(let i=0;i<5;i++){const a=i/5*TAU;c.beginPath();c.moveTo(0,0);c.lineTo(cos(a)*19,sin(a)*19);c.stroke()}c.fillStyle='rgba(4,26,38,.95)';c.beginPath();c.arc(0,0,6,0,TAU);c.fill();c.fillStyle='#d6fcff';c.beginPath();c.arc(0,0,2.2,0,TAU);c.fill()}],
  barB:[[-60,-66,120,132],c=>barreauxB(c)],
  barreaux:[[-60,-66,120,132],c=>{['M-27 -44Q-36 -2 -24 44','M-4 -48Q-11 -4 -2 46','M19 -46Q12 -2 23 40'].forEach((d,i)=>{tr(c,d,ENCRE,7.6);tr(c,d,BR[1],6.4);c.save();c.translate(-1.6,0);tr(c,d,'rgba(130,240,255,.75)',1.3);c.restore();c.save();c.translate(1.9,0);tr(c,d,'rgba(120,236,255,.45)',1);c.restore()});for(const[x,y]of[[-28,-43],[-5,-46],[19,-44],[-24,42],[-2,44],[22,39]])rivet(c,x,y,3.4)}],
  teteA:[[-90,-130,180,170],c=>{c.rotate(-.3);
    /* l'anse descend d'un seul tenant jusque sous le bord du cerveau */const an=new Path2D('M-14 16V-4A14 14 0 0 1 14 -4V16');c.save();c.translate(0,-88);c.strokeStyle=ENCRE;c.lineWidth=9.6;c.stroke(an);c.strokeStyle=HD.T[2];c.lineWidth=8;c.stroke(an);c.strokeStyle=HD.T[4];c.lineWidth=2.6;c.beginPath();c.arc(-1,-5,15.6,PI*.95,PI*1.6);c.stroke();c.strokeStyle=FROID;c.lineWidth=1.8;c.beginPath();c.arc(0,-4,17,PI*1.65,PI*2.1);c.stroke();c.restore();
    cloche(c,HD);
    /* fêlure de la cloche du Phare */
    LB.fx.fente(c,LB.fx.casse([[21,-77],[25,-62],[23,-49],[28,-36],[26,-23]],5,2,31),(i,u)=>2.9*(1-u*.85),['#0d060c','#3b1c22','#c98a66'],31,1)}],
  lampe:[[-70,-40,140,80],c=>{c.rotate(-.3);const H=PI/2,q=[];for(const[a,d]of dentsDe(HD))q.push(sur(HD,a,1+d));for(let i=0;i<=26;i++){const a=H-PI*i/26;q.push([HD.R*sin(a),HD.y1+cE(HD,1)*cos(a)*.86])}c.beginPath();for(const z of q)c.lineTo(z[0],z[1]);c.closePath();c.clip();LAMPE(c,HD,1)}],
  /* le battant : tige de fer dans son œillet, bourrelet, poire ébréchée ; la lampe le cerne d'or */
  battant:[[-30,-20,60,80],(c,L)=>{c.strokeStyle=ENCRE;c.lineWidth=4.6;c.beginPath();c.ellipse(0,-7,4.4,3.4,0,0,TAU);c.stroke();c.strokeStyle=FE[3];c.lineWidth=2.6;c.stroke();vol(c,'M-2.4 -5L2.4 -5L3.4 14L-3.4 14Z',FE,L,{ct:2.4});vol(c,'M-5.6 11Q0 8.6 5.6 11L5.4 15.4Q0 17.6 -5.4 15.4Z',FE,L,{ct:2.4});vol(c,'M-5 15Q-12.5 22 -11.5 28.5Q-9.5 35 -3.4 35.6L-2.4 41L2.6 41L3.8 35.4Q9.4 34.4 11 28L6.6 26L10 22.4Q8.4 18.4 5 15Q0 17 -5 15Z',FE,L,{ct:2.6});tr(c,'M-10.4 27Q-9.6 21.4 -4.6 17','rgba(255,196,110,.85)',1.4);tr(c,'M-8.6 31Q-6 33.8 -2.6 34.2','rgba(255,196,110,.5)',1)}],
  levre:[[-90,-60,180,110],c=>{/* devant de la lèvre : berniques, coulures (passe devant la lampe) */c.rotate(-.3);berniques(c,34,-14,24,12,3,23)}],
  epN:[[-80,-100,160,140],c=>{tr(c,'M-10 -62a10 11 0 0 1 20 0',ENCRE,7.8);tr(c,'M-10 -62a10 11 0 0 1 20 0',BR[2],6.4);tr(c,'M-10 -64a10 11 0 0 1 9 -9',BR[4],2);cloche(c,EN);berniques(c,14,-52,20,9,3,41)}],
  epNf:[[-80,-100,160,140],c=>{tr(c,'M-10 -62a10 11 0 0 1 20 0',ENCRE,7.8);tr(c,'M-10 -62a10 11 0 0 1 20 0',BR[2],6.4);tr(c,'M-10 -64a10 11 0 0 1 9 -9',BR[4],2);cloche(c,Object.assign({},EN,{creux:0}));berniques(c,14,-52,20,9,3,41)}],
  epL:[[-80,-100,160,140],c=>{tr(c,'M-10 -62a10 11 0 0 1 20 0',ENCRE,7.8);tr(c,'M-10 -62a10 11 0 0 1 20 0',BL[2],6.4);cloche(c,EL)}],
  epLf:[[-80,-100,160,140],c=>{tr(c,'M-10 -62a10 11 0 0 1 20 0',ENCRE,7.8);tr(c,'M-10 -62a10 11 0 0 1 20 0',BL[2],6.4);cloche(c,Object.assign({},EL,{creux:0}))}],
  hautN:[[-50,-40,100,130],(c,L)=>manche(c,L,BR,62,1)],basN:[[-60,-40,120,170],(c,L)=>gantelet(c,L,BR,1)],basB:[[-60,-40,120,170],(c,L)=>ganteletB(c,L,BR)],
  /* ce qui tombe : la plaque de l'avant-bras, la tôle du torse */
  cPla:[[-34,-32,68,64],(c,L)=>{vol(c,'M-15 -26L-7 -19L0 -27L8 -18L16 -24C18 -6 22 8 28 20Q10 28 4 22L-3 28L-10 21L-27 19C-21 6 -17 -8 -15 -26Z',BR,L,{m:40,ct:3.4});joint(c,'M-19 -2Q0 5 19 -2');for(const x of[-10,1,11])rivet(c,x,-10,2.4,BR);coulure(c,-6,2,12,3,VG[2],.5)}],
  cTol:[[-34,-30,68,60],(c,L)=>{vol(c,'M-27 -14L-12 -24L-3 -17L12 -25L16 -11L28 -6L19 5L24 18L8 14L0 24L-10 13L-25 17L-19 2Z',BR,L,{m:34,ct:3.4});tr(c,'M-25 17L-10 13L0 24L8 14L24 18',BR[4],1.4);for(const[x,y]of[[-14,-13],[8,-14],[14,5]])rivet(c,x,y,2.6,BR)}],
  hautL:[[-50,-40,100,140],(c,L)=>manche(c,L,BL,78,.86)],basL:[[-60,-40,120,170],(c,L)=>{c.scale(1,.78);gantelet(c,L,BL,.78)}],
  paumeN:[[-40,-40,80,70],(c,L)=>paume(c,L,BR)],poingN:[[-50,-40,100,90],(c,L)=>poing(c,L,BR)],poingL:[[-50,-40,100,90],(c,L)=>{c.scale(.8,.8);poing(c,L,BL)}],paumeL:[[-40,-40,80,70],(c,L)=>{c.scale(.8,.8);paume(c,L,BL)}],
  ph1:[[-20,-20,40,60],(c,L)=>phal(c,L,BR,16,17)],ph2:[[-20,-20,40,60],(c,L)=>{vol(c,'M-7 0Q-8 -8 0 -8Q8 -8 7 0L4.6 14L0 23L-4.6 14Z',BR,L,{ct:2.6});c.fillStyle='rgba(20,8,20,.7)';c.beginPath();c.arc(0,0,3,0,TAU);c.fill()}],
  ancre:[[-110,-240,470,480],ancreP],
  /* l'ancre tient au dos : la chaîne commune (LB.chaine) fait deux tours sur la verge, sous le jas, et ses brins descendent derrière les épaules ; origine à la prise (G0), repère du buste */
  attache:[[-90,-60,150,150],c=>{const K=LB.chaine.de(BR[2],BR[4]),ux=cos(PHI),uy=sin(PHI),P=(d,e)=>[ux*d-uy*e,uy*d+ux*e],v=.62;
    /* les deux brins, tendus et parallèles, filent derrière l'épaule */
    for(const d of[-19,-6]){const A=P(d+2,8),B=[A[0]-50,A[1]+43];K.fil(c,[A,B],5,v)}
    /* les tours : maillons serrés contre la verge (demi-largeur h), de plus en plus de profil vers les bords, qui passent derrière ; l'ombre ne sort pas de la verge */
    const h=8.6,T=d=>{const L=[];for(let i=0;i<7;i++){const th=(i/6-.5)*2.7,o=h*sin(th);L.push([d+o*.3,o,max(.26,cos(th))])}return L};
    for(const d of[-19,-6]){c.save();c.beginPath();for(const q of[P(-32,-h),P(20,-h),P(20,h),P(-32,h)])c.lineTo(q[0],q[1]);c.closePath();c.clip();c.strokeStyle='rgba(10,3,10,.5)';c.lineWidth=7;c.beginPath();for(const[dd,o]of T(d)){const q=P(dd+4,o);c.lineTo(q[0],q[1])}c.stroke();c.restore();
      T(d).forEach(([dd,o,k],i)=>{const q=P(dd,o);c.save();c.translate(q[0],q[1]);c.rotate(PHI-PI/2);c.scale(k,1);K.maille(c,0,0,.3,4.6,v*(.45+.55*k),i%2);c.restore()})}}],
  /* la même en aplat : son flanc (bas, haut, arête) et son ombre, pour l'ancre couchée sur le pont */
  ancreF0:[[-110,-240,470,480],(c,L)=>aplat(c,L,'ancreF0')],ancreF1:[[-110,-240,470,480],(c,L)=>aplat(c,L,'ancreF1')],ancreF2:[[-110,-240,470,480],(c,L)=>aplat(c,L,'ancreF2')],
  harpon:[[-134,-40,304,80],harponP],anneauH:[[-134,-20,40,40],annH],
  cuisseN:[[-40,-20,80,100],(c,L)=>{piston(c,-8,-4,56,14,L);piston(c,9,-4,56,14,L);vol(c,'M-24 -8Q0 -16 24 -8L20 22Q0 32 -20 22Z',BR,L,{ct:3.2});joint(c,'M-21 12Q0 22 21 12')}],
  cuisseL:[[-40,-20,80,100],(c,L)=>{piston(c,-7,-4,56,13,L);piston(c,8,-4,56,13,L);vol(c,'M-21 -8Q0 -16 21 -8L18 22Q0 32 -18 22Z',BL,L,{ct:3.2})}],
  tibiaN:[[-60,-100,120,120],(c,L)=>{cloche(c,BN);c.save();c.translate(0,-70);disque(c,17,BR,L);c.restore()}],tibiaL:[[-60,-100,120,120],(c,L)=>{cloche(c,BF);c.save();c.translate(0,-70);disque(c,15,BL,L);c.restore()}],
  piedN:[[-80,-40,160,70],(c,L)=>{vol(c,'M-34 -20Q-44 -12 -60 -3L-62 6L-46 4L-38 12L-20 7L-4 13L14 8L30 12L40 5L54 5L52 -3Q40 -12 34 -20Q0 -30 -34 -20Z',BR,L,{m:34,ct:3.4});joint(c,'M-52 -1Q-6 -14 45 -1');for(const[x,y]of[[-38,-7],[-14,-12],[12,-12],[33,-8]])rivet(c,x,y,2.6);coulure(c,-26,-3,10,3,VG[2],.6);coulure(c,20,-4,12,3,VG[0],.8)}],
  piedL:[[-80,-40,160,70],(c,L)=>{c.scale(.9,.9);vol(c,'M-34 -20Q-44 -12 -60 -3L-62 6L-46 4L-38 12L-20 7L-4 13L14 8L30 12L40 5L54 5L52 -3Q40 -12 34 -20Q0 -30 -34 -20Z',BL,L,{m:34,ct:3.4});joint(c,'M-52 -1Q-6 -14 45 -1');for(const[x,y]of[[-38,-7],[-14,-12],[12,-12]])rivet(c,x,y,2.6,BL)}],
  moyeu:[[-80,-150,160,80],(c,L)=>{vol(c,'M-62 -128H62L52 -100Q0 -84 -52 -100Z',FE,L,{ct:3.2});for(let i=0;i<9;i++)tr(c,`M${-48+i*12} -112L${-46+i*11.4} -94`,'rgba(20,8,20,.7)',2.4)}],
  joug:[[-60,-60,130,100],(c,L)=>{vol(c,'M-46 -22Q-6 -34 30 -24L38 -2L18 16Q-14 2 -44 10Z',BR,L,{ct:3.4});joint(c,'M-38 0Q-6 -6 20 5');rivet(c,-34,-10,3);rivet(c,-10,-14,3);rivet(c,14,-10,3)}],
  lant:[[-30,-50,60,90],c=>{c.save();c.scale(.95,.95);LB.drawLantern(c,0,12,0,null,0,0);c.restore();c.globalCompositeOperation='source-atop';c.fillStyle='rgba(30,12,20,.5)';c.fillRect(-30,-50,60,90);coulure(c,-6,-6,16,3,VG[1],.7);coulure(c,5,2,14,2.4,'#b45a30',.7)}],
  /* le joug : la barre d'épaules, prise dans le haut du buste */
  barre:[[-120,-300,250,90],(c,L)=>{vol(c,'M-92 -262C-70 -282 -30 -290 4 -290C44 -290 84 -284 108 -266L112 -236C84 -248 44 -252 4 -252C-34 -252 -66 -248 -96 -234Z',BR,L,{m:44,ct:3.4});vol(c,'M-24 -292H26L30 -250H-26Z',FE,L,{ct:3});joint(c,'M34 -286Q76 -282 106 -262M-30 -287Q-66 -280 -90 -258');for(const[x,y]of[[-78,-258],[-52,-268],[46,-274],[70,-270],[94,-260],[60,-256],[90,-248]])rivet(c,x,y,3.2);coulure(c,50,-272,26,4,VG[1],.7);coulure(c,78,-268,24,4,VG[0],.8);coulure(c,64,-270,20,2,'#d8743a',.6)}],
  /* le cou : quatre anneaux de fer emboîtés, du haut du buste à la nuque de la cloche */
  anneauC:[[-34,-16,68,32],c=>{vol(c,'M-29 -7Q0 -13 29 -7L30 6Q0 13 -30 6Z',FE,LUM,{m:16,ct:3});joint(c,'M-28 0Q0 6 28 0',1.6);rivet(c,-18,1,1.8,FE);rivet(c,18,1,1.8,FE)}],
  /* le collier : un anneau de bronze où la lèvre de la tête est assise, deux pattes rivées au buste */
  collier:[[-90,-30,180,80],c=>{for(const[x,y,r]of[[-30,22,.2],[50,18,-.4]]){c.save();c.translate(x,y);c.rotate(r);vol(c,'M-9 -8H9L11 22Q0 29 -11 22Z',FE,LUM,{ct:3});rivet(c,0,15,2.8,FE);c.restore()}
    const arc=(ry,dy,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(0,5+dy,62,ry,0,.02,PI-.02);c.stroke()};c.lineCap='butt';arc(20,0,13,ENCRE);arc(20,0,11,BR[1]);arc(20,-.6,8,BR[2]);arc(20,-2.6,3,BR[3]);arc(20,3.6,1.3,`rgba(${CHAUD},.6)`);
    for(let i=0;i<7;i++){const a=.3+i*(PI-.6)/6;rivet(c,62*cos(a),5+20*sin(a),2.3)}}],
  fibule:[[-24,-16,48,32],c=>{vol(c,'M-15 -6L15 -7L16 5L-14 7Z',['#3a2018','#6b4426','#a06c34','#d9a656','#ffe7a8','#fff6d8'],LUM,{ct:2.8});rivet(c,-8,0,2,FE);rivet(c,9,-.6,2,FE)}],
  m0:[[-14,-10,28,20],c=>{c.scale(1,1);anneau(c,BR,8,5.2,3)}],m1:[[-14,-10,28,20],c=>anneau(c,BR,8.4,1.5,2.6)],
  rv:[[-6,-6,12,12],c=>rivet(c,0,0,3.1)],
  cv:[[-10,-6,20,50],c=>{coulure(c,0,-3,15,5,VG[1],.7)}],cr:[[-10,-6,20,50],c=>{coulure(c,0,-3,16,4,'#4a1f1c',.8)}],
  fuite:[[-14,-26,28,52],c=>{/* la fonte s'est fendue : lèvres, tranche, creux ; la lumière volée reste au fond (« toujours une vraie déchirure », Kevin, 29 déc. 2026) */
    const R=[[0,-21],[2.6,-13],[3.4,-6],[5,1],[3.8,8],[2.4,15],[.6,21]],L=[[-1.2,14],[-2.6,7],[-2.2,0],[-4,-6],[-2.4,-14]],Q=(k,x,y)=>{c.beginPath();R.concat(L).forEach((p,i)=>i?c.lineTo(p[0]*k+x,p[1]*(.6+.4*k)+y):c.moveTo(p[0]*k+x,p[1]*(.6+.4*k)+y));c.closePath()};
    Q(1.75,.8,1.2);c.fillStyle='rgba(16,6,14,.42)';c.fill();Q(1.3,0,0);c.fillStyle=BR[1];c.fill();Q(1.18,.5,.7);c.fillStyle=BR[4];c.fill();Q(1,0,0);c.fillStyle='#0a0810';c.fill();c.save();c.clip();const g=c.createRadialGradient(.6,4,0,.6,4,13);g.addColorStop(0,'rgba(96,214,232,.85)');g.addColorStop(.45,'rgba(28,120,148,.55)');g.addColorStop(1,'rgba(8,40,56,0)');c.fillStyle=g;c.fillRect(-14,-26,28,52);Q(1,-1.5,-1.6);c.strokeStyle='rgba(6,3,10,.8)';c.lineWidth=2.6;c.stroke();c.restore()}],
};
const GLY=['M-4 8L0 -8L4 8M-3 3H3','M-3 8V-8L4 -2L-2 1','M-4 -7L4 7M4 -7L-1 1','M-3 8V-7H3L0 -1','M0 -8L5 0L0 8L-5 0Z','M-4 7L-1 -8L2 2L5 -7','M-4 -6H4M0 -6V8M-4 3L4 1'];
GLY.forEach((d,i)=>PIECES['g'+i]=[[-10,-14,20,28],c=>{/* taillé au burin : lèvre claire en bas à droite, creux à fond de bronze sombre */c.save();c.translate(1,1.2);tr(c,d,'rgba(255,214,160,.8)',3.2);c.restore();tr(c,d,'rgba(10,3,5,.96)',3.2);c.save();c.translate(.35,.45);tr(c,d,'#4a2014',1.3);c.restore()}]);
/* ---- mémoire : ressorts, pendules, pieds, étoffe ---- */
const Z={};let last=null,DT=0;
/* ressort : pulsation w, amortissement z ; rend la valeur, garde la vitesse */
const res=(n,to,w,z,v0)=>{let q=Z[n];if(!q)q=Z[n]={x:v0==null?to:v0,v:0};let t=DT;while(t>1e-5){const h=min(t,1/120);q.v+=((to-q.x)*w*w-2*z*w*q.v)*h;q.x+=q.v*h;t-=h}return q.x};
const suit=(n,to,k)=>{let q=Z[n];if(!q)q=Z[n]={x:to};q.x+=(to-q.x)*(1-Math.exp(-DT*k));return q.x};
const oubli=()=>{for(const k in Z)delete Z[k]};
/* bras ou jambe à deux os ; côté du coude s */
/* ---- l'épaule : le bras est monté DANS sa cloche. L'axe est sous la calotte, le bras sort par l'ouverture, et la cloche tourne d'un bloc avec lui ----
   Ordre du dessin : la cloche et son creux, le haut du bras, puis la face avant de la cloche (sans creux) qui recouvre la racine du bras. */
const AXN=[104,-262],AXF=[-88,-264],LN1=86,LF1=90,EPAX=30;   /* axes des deux épaules (repère du buste), longueur du haut du bras depuis l'axe, profondeur de l'axe dans la cloche */
/* l'angle suivi sans saut, avec le léger jeu d'une pièce de métal */
function JEU(n,r){const k='tr'+n,o=Z[k]==null?r:Z[k];let u=r;while(u-o>PI)u-=TAU;while(u-o<-PI)u+=TAU;Z[k]=u;const a=res('ax'+n,u,46,.42);return u+max(-.11,min(.11,a-u))}
function EPAU(c,S,a,s,key){c.save();c.translate(S[0],S[1]);c.rotate(a);c.scale(s,s);c.translate(0,EPAX);if(key.length===3)note(c,key==='epN'?'ep1':'ep0');put(c,key);c.restore()}
/* bras mené par ses deux axes : l'épaule et le coude tournent, la main décrit un arc au lieu de couper tout droit ; il monte toujours par l'extérieur */
function AXES(S,A,B_,w,l1,l2){const d=(a,b)=>{let e=ad(a,b);if(e>2.1)e-=TAU;return e},a1=A.a1+d(B_.a1,A.a1)*w,a2=A.a2+d(B_.a2,A.a2)*w,ex=S[0]+cos(a1)*l1,ey=S[1]+sin(a1)*l1;return{a1,a2,ex,ey,hx:ex+cos(a2)*l2,hy:ey+sin(a2)*l2}}
/* le coude pend : des deux plis possibles, le plus bas ; il change de côté en passant par-dessous, sans saut. La main reste exactement où le geste la veut */
function COUDE(n,S,H,l1,l2){const A=ik(S[0],S[1],H[0],H[1],l1,l2,1),B_=ik(S[0],S[1],H[0],H[1],l1,l2,-1),e=(A.ey-B_.ey)/l1,k='cs'+n;if(Z[k]==null)Z[k]=e>.12?1:0;else if(e>.25)Z[k]=1;else if(e<.12)Z[k]=0;
  const w=suit('cd'+n,Z[k],24);if(w<.004)return B_;if(w>.996)return A;const a1=B_.a1+ad(A.a1,B_.a1)*w,ex=S[0]+cos(a1)*l1,ey=S[1]+sin(a1)*l1;return{a1,ex,ey,hx:A.hx,hy:A.hy,a2:at2(A.hy-ey,A.hx-ex)}}
/* un geste coupé par le suivant (retour encore en cours, claquement qui repart) : le bras sautait d'un demi-tour en une image. Un saut des axes, que rien n'annonce à l'image d'avant, ouvre un raccord : l'écart fond (LB.lie) */
const LN={m:{},n:0,d:0,a:null,t:-9};
function LIEN(K,S,l1){const v=[K.a1,K.a2],o=LN.a;if(o&&T_>=LN.t&&T_-LN.t<.12){const d=max(abs(ad(v[0],o[0])),abs(ad(v[1],o[1]))),saut=d>.4&&d>2.2*LN.d+.1,z=saut?LN.out:o;v[0]=z[0]+ad(v[0],z[0]);v[1]=z[1]+ad(v[1],z[1]);if(saut)LN.n++;else LN.d=d}else LN.d=0;LN.a=v;LN.t=T_;
  const q=LB.lie(LN.m,{a:v},LN.n,T_,{a:[0,0]});LN.out=q.a;if(q.a!==v){K.a1=q.a[0];K.a2=q.a[1];K.ex=S[0]+cos(K.a1)*l1;K.ey=S[1]+sin(K.a1)*l1;K.hx=K.ex+cos(K.a2)*L2;K.hy=K.ey+sin(K.a2)*L2}}
/* ce que le buste vient de tourner, rendu aux rouages */
const TOUR=(p,s)=>{const v=p*1.2-s*1.5,o=Z.tour==null?v:Z.tour;Z.tour=v;return v-o};
/* ---- le torse : une seule cloche, assez haute pour porter toute la déchirure ; la tête est tenue par un cou de fer et assise dans un collier rivé au buste ---- */
const COEUR_V=.7,TORS=.62;   /* TORS : part de la rotation du buste que suivent ses détails, tous ensemble */
const FERB=['#1c1016','#5a3026','#9a5a40','#e0a27c'];
/* la traverse rivée aux deux bords porte les axes des roues ; elle est coupée par la déchirure */
function TRAVERSE(c){c.save();c.translate(-2,2);c.rotate(at2(-26,24));const b=(y,h,col)=>{c.fillStyle=col;c.fillRect(-66,y,134,h)};b(-6.5,13,FERB[0]);b(-5,10,FERB[1]);b(-5,3,FERB[2]);c.fillStyle='rgba(130,240,255,.55)';c.fillRect(-52,3.6,104,1.4);c.restore()}
function PATTES(c,k){for(const[x,y,a]of[[-41,43*k,-.82],[42,-46*k,-.82]]){c.save();c.translate(x,y);c.rotate(a);c.scale(.86,.86);c.lineJoin='round';c.beginPath();c.moveTo(-13,-9);c.lineTo(10,-10);c.lineTo(14,-3);c.lineTo(13,8);c.lineTo(-11,9);c.lineTo(-15,1);c.closePath();c.fillStyle=FERB[1];c.strokeStyle=FERB[0];c.lineWidth=2.4;c.stroke();c.fill();c.fillStyle=FERB[2];c.beginPath();c.moveTo(-13,-9);c.lineTo(10,-10);c.lineTo(13,-4);c.lineTo(-14,-3);c.closePath();c.fill();rivet(c,-6,2.4,2.6);rivet(c,6,2.4,2.6);c.restore()}}
function MOYEU(c,k){c.save();c.scale(k,k);for(const[x,y,r,i]of[[0,0,8.5,0],[0,0,6.6,2],[.8,1,5,1]]){c.fillStyle=FERB[i];c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}c.fillStyle='#d6fcff';c.beginPath();c.arc(-1.2,-1.4,1.5,0,TAU);c.fill();c.restore()}
/* où est le cœur : un point de la surface du buste, qui tourne avec elle */
const COEUR=ps=>{const p=sur(CH,-.12-ps*TORS,COEUR_V);return[p[0]-5*sin(ps),p[1]]};
function COEURB(c,q){const n=BLC.niv()>1,H=n?HOLE2:HOLE,k=n?.78:.88;pose(c,CH,-.12-q.ps*TORS,COEUR_V,()=>{put(c,n?'trouB':'trou');c.save();c.clip(P(H));TRAVERSE(c);
    c.save();c.translate(-2,2);c.save();c.rotate(q.roue);put(c,'roue');c.restore();MOYEU(c,1);c.translate(24,-26*k);c.save();c.rotate(-q.roue*1.6);c.scale(.6,.6);put(c,'roue');c.restore();MOYEU(c,.7);c.restore();c.restore();
    PATTES(c,k);c.scale(1,k*.96);if(!RPR.cage(c,{ENCRE,BR,rivet}))put(c,n?'barB':'barreaux');AB.tripes(c,q)})}
/* sous la tête, avant elle : le cou, l'ombre qu'elle pose sur le buste, le collier qui la suit à moitié (cardan) */
function COU(c,q,n,r,sp){const D=q.B([12-12*sin(q.ps),-272]),u=r-.3,N=[n[0]+14*cos(u)+40*sin(u),n[1]+14*sin(u)-40*cos(u)],a=at2(N[1]-D[1],N[0]-D[0])+PI/2;
  for(let i=0;i<5;i++){const w=i/4;c.save();c.translate(D[0]+(N[0]-D[0])*w,D[1]+(N[1]-D[1])*w);c.rotate(sp+ad(a,sp)*.6+(u-sp)*.3*w);c.scale(1.16-.3*w,.95);put(c,'anneauC');c.restore()}
  c.save();c.translate(n[0],n[1]);c.rotate(-.3+sp+(r-sp)*.88);tache(c,'omb',10,24,62,23,.85);put(c,'collier');c.restore()}
const ik=(ax,ay,bx,by,l1,l2,s)=>{const dx=bx-ax,dy=by-ay,d=max(abs(l1-l2)+3,min(l1+l2-.3,hyp(dx,dy))),a=at2(dy,dx),k=Math.acos(max(-1,min(1,(l1*l1+d*d-l2*l2)/(2*l1*d)))),a1=a+s*k,ex=ax+cos(a1)*l1,ey=ay+sin(a1)*l1,hx=ax+cos(a)*d,hy=ay+sin(a)*d;return{a1,ex,ey,hx,hy,a2:at2(hy-ey,hx-ex)}};
/* crans du mécanisme (mêmes instants que le jeu, boucle de 4,8 s) */
const ei=k=>k*k,meca=(t,pas)=>{const u=((t%4.8)+4.8)%4.8;let v=pas[pas.length-1][1];for(const[h,w]of pas){if(u<h)break;const k=(u-h)/.14;if(k<1){v=v+(w-v)*ei(k);break}const r=u-h-.14,d=w-v;v=w+(r<.3?sin(r*42)*d*.14*(1-r/.3):0)}return v};
const claque=(t,l)=>{const u=((t%4.8)+4.8)%4.8;for(const h of l){const d=u-h-.14;if(d>=0&&d<.35)return 1-d/.35}return 0};
const MECA={tr:[[.5,-.05],[1.9,.015],[3.1,.05],[4.3,0]],bras:[[1.2,.035],[1.6,.07],[2.0,.105],[2.9,0]],br:[[1.2,-1.5],[1.6,-3],[2.0,-4.5],[2.9,1.5],[3.5,0]],ancre:[[2.9,.025],[3.8,0]],coeur:[.5,1.9,2.9,3.1,4.3]};
const CR=[.5,1.2,1.6,2,2.9,3.1,3.8,4.3];
/* ---- repères du corps ---- */
const G0=[100,-312],R0=[127,-68],PHI=at2(282,-120),SN=[96,-238],SF=[-76,-250],L1=62.6,L2=112,FL1=79,FL2=89,FHN=[-175,-123],FHR=[-150,-218],AH=2.13;
const HIP=[[-44,-116],[46,-114]],PIED=[[-50,-6],[52,6]],JL=[48,50];
const CROWN={ok:false,x:0,y:0};
/* chaîne : suite de points, maillons à plat puis de chant */
function chaine(c,f,n,s){let q=f(0);for(let i=1;i<=n;i++){const r=f(i/n);c.save();c.translate((q[0]+r[0])/2,(q[1]+r[1])/2);c.rotate(at2(r[1]-q[1],r[0]-q[0]));c.scale(s,s);put(c,i%2?'m0':'m1');c.restore();q=r}}
const bz=(p,u)=>{const v=1-u;return[0,1].map(k=>v*v*v*p[0][k]+3*v*v*u*p[1][k]+3*v*u*u*p[2][k]+u*u*u*p[3][k])};
/* ombres douces : un seul sprite */
PIECES.omb=[[-64,-64,128,128],c=>{const g=c.createRadialGradient(0,0,0,0,0,64);g.addColorStop(0,'rgba(1,4,9,1)');g.addColorStop(.5,'rgba(1,4,9,.75)');g.addColorStop(1,'rgba(1,4,9,0)');c.fillStyle=g;c.fillRect(-64,-64,128,128)}];
const lueurP=rgb=>[[-64,-64,128,128],c=>{const g=c.createRadialGradient(0,0,0,0,0,64);g.addColorStop(0,`rgba(${rgb},1)`);g.addColorStop(.35,`rgba(${rgb},.4)`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(-64,-64,128,128)}];
PIECES.lT=lueurP('96,226,255');PIECES.lA=lueurP('255,190,110');
const tache=(c,key,x,y,rx,ry,a)=>{if(a<=0)return;const s=bake(key,PIECES[key][0],PIECES[key][1],null,1),o=c.globalAlpha;c.globalAlpha=o*min(1,a);c.drawImage(s.e,x-rx,y-ry,2*rx,2*ry);c.globalAlpha=o};
const lueur=(c,key,x,y,r,a)=>{const o=c.globalCompositeOperation;c.globalCompositeOperation='screen';tache(c,key,x,y,r,r,a);c.globalCompositeOperation=o};
/* ---- étoffe du lambeau de cape : deux pans de verlet, bleu et galon du Veilleur ---- */
const CN=7;
function etoffe(c,key,A,L,w0,w1,wind,front){let q=Z[key];if(!q||q.t0==null){q=Z[key]={p:[],t0:0};for(let i=0;i<CN;i++){const x=A[0]+i*1.2,y=A[1]+i*L;q.p.push([x,y,x,y])}}
  const p=q.p,dx=A[0]-p[0][0],dy=A[1]-p[0][1],kp=abs(dx)>70?1:.55;for(const v of p){v[0]+=dx*kp;v[2]+=dx*kp;v[1]+=dy*kp;v[3]+=dy*kp}
  let t=min(.05,DT);while(t>1e-4){const h=min(t,1/60),k=h*h;for(let i=1;i<CN;i++){const v=p[i],vx=(v[0]-v[2])*.945,vy=(v[1]-v[3])*.945;v[2]=v[0];v[3]=v[1];v[0]+=vx+(wind+sin(T_*1.7-i*.8+w0)*46*(i/CN))*k*2.2;v[1]+=vy+900*k}
    if(S.cp&&S.cp.cape)for(let i=1;i<CN;i++){const v=p[i],s=22+i*2.2;if(v[1]>s){v[1]=s;v[3]=s;v[2]=v[0]-(v[0]-v[2])*.35}}
    for(let n=0;n<4;n++){p[0][0]=A[0];p[0][1]=A[1];for(let i=1;i<CN;i++){const a=p[i-1],b=p[i],ex=b[0]-a[0],ey=b[1]-a[1],d=hyp(ex,ey)||1,m=(d-L)/d*(i===1?1:.5);if(i>1){a[0]+=ex*m;a[1]+=ey*m}b[0]-=ex*m;b[1]-=ey*m}}t-=h}
  const E=[[],[]];for(let i=0;i<CN;i++){const a=p[max(0,i-1)],b=p[min(CN-1,i+1)],ex=b[0]-a[0],ey=b[1]-a[1],d=hyp(ex,ey)||1,w=w0+(w1-w0)*i/(CN-1)+sin(T_*2.3-i*1.1+w0)*1.6*i/CN;E[0].push([p[i][0]-ey/d*w*-1,p[i][1]+ex/d*w*-1]);E[1].push([p[i][0]+ey/d*w*-1,p[i][1]-ex/d*w*-1])}
  const z=CN-1,l=E[0],r=E[1],crb=(P_,m)=>{m?c.moveTo(P_[0][0],P_[0][1]):c.lineTo(P_[0][0],P_[0][1]);for(let i=1;i<P_.length-1;i++)c.quadraticCurveTo(P_[i][0],P_[i][1],(P_[i][0]+P_[i+1][0])/2,(P_[i][1]+P_[i+1][1])/2);c.lineTo(P_[P_.length-1][0],P_[P_.length-1][1])};
  const mx=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k],ux=(p[z][0]-p[z-1][0])/L,uy=(p[z][1]-p[z-1][1])/L,bas=[[0,0],[.18,-13],[.34,5],[.52,-9],[.7,9],[.86,-6],[1,-1]].map(([k,h])=>{const m=mx(l[z],r[z],k);return[m[0]+ux*h,m[1]+uy*h]});
  c.beginPath();crb(l,1);bas.forEach(q=>c.lineTo(q[0],q[1]));crb(r.slice().reverse(),0);c.closePath();c.fillStyle=front?'#212a68':'#12163c';c.fill();
  c.save();c.clip();const pli=(k,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();crb(l.map((a,i)=>mx(a,r[i],k)),1);c.stroke()};
  if(front){pli(.1,'rgba(112,130,214,.5)',5);pli(.26,'rgba(5,6,28,.42)',4);pli(.33,'rgba(126,146,228,.34)',1.8);pli(.7,'rgba(96,114,204,.38)',3.4);pli(.42,'rgba(5,6,28,.6)',5);pli(.54,'rgba(104,124,216,.5)',2.4);pli(.86,'rgba(5,6,28,.6)',7)}else{pli(.3,'rgba(92,110,196,.35)',4);pli(.75,'rgba(3,4,20,.6)',7)}
  /* galon de laiton, en partie arraché */
  c.strokeStyle='rgba(214,172,96,.9)';c.lineWidth=2;c.beginPath();bas.slice(0,5).forEach((q,i)=>i?c.lineTo(q[0]-ux*4,q[1]-uy*4):c.moveTo(q[0]-ux*4,q[1]-uy*4));c.stroke();c.restore();
  c.strokeStyle='rgba(168,184,255,.7)';c.lineWidth=1.1;c.beginPath();crb(l,1);c.stroke()}
/* algue qui pend : ruban souple */
function algue(c,x,y,l,a,s){const n=9,w=u=>s*(2.6*(1-u)+.5)*(1+.35*sin(u*15)),X=u=>x+sin(a*(1+u))*l*u*.65+s*2.6*sin(u*7+x*.1)*(1-u*.4),Y=u=>y+l*u,f=(k0,k1,col)=>{c.fillStyle=col;c.beginPath();for(let i=0;i<=n;i++){const u=i/n;i?c.lineTo(X(u)+w(u)*k0,Y(u)):c.moveTo(X(u)+w(u)*k0,Y(u))}for(let i=n;i>=0;i--){const u=i/n;c.lineTo(X(u)+w(u)*k1,Y(u))}c.closePath();c.fill()};f(-1,1,'#1f342d');f(-.7,-.05,'#3f6350')}
/* ---- pieds : plantés au sol pendant que le corps se déplace, ils font de vrais pas ---- */
function pieds(X,legs){const F=Z.F||(Z.F={x:X,p:[X+PIED[0][0],X+PIED[1][0]],s:[null,null],calme:0}),vx=DT>0?(X-F.x)/DT:0;if(abs(X-F.x)>160)F.p=[X+PIED[0][0],X+PIED[1][0]];F.x=X;
  if(legs){F.p=[X+PIED[0][0],X+PIED[1][0]];F.s=[null,null];return legs.map(l=>({dx:l.dx,dy:l.dy,r:l.r||0,tr:0}))}
  const out=[0,1].map(i=>{const but=X+PIED[i][0];let e=F.p[i]-but,ly=0,rr=0,tr=0;const s=F.s[i];
    if(s){s.t+=DT/s.d;const u=min(1,s.t),k=sm(u);F.p[i]=s.a+(but+s.av*(1-u)-s.a)*k;ly=sin(PI*u)*s.h;rr=sin(PI*u*2)*.14*s.sg;if(u>=1){F.s[i]=null;F.pose=F.pose||0;F.choc=1}}
    else{const au=F.s[1-i];if(abs(e)>30&&(!au||au.t>.55)&&(abs(e)>=abs(F.p[1-i]-(X+PIED[1-i][0]))-1||au))F.s[i]={t:0,d:abs(vx)>200?.17:.26,a:F.p[i],av:abs(vx)>200?max(-22,min(22,vx*.03)):0,h:abs(vx)>200?20:12,sg:e>0?-1:1};
      else if(abs(e)>4&&!au&&abs(vx)<30&&(F.calme+=DT)>.16){F.calme=0;F.s[i]={t:0,d:.24,a:F.p[i],av:0,h:8,sg:e>0?-1:1}}
      const M=78;if(e>M){F.p[i]=but+M;tr=1}else if(e<-M){F.p[i]=but-M;tr=1}}
    return{dx:F.p[i]-but,dy:ly,r:rr,tr}});return out}
let T_=0;
/* cinématiques : S.cp = pose demandée ; note = place exacte d'une pièce, pour qu'elle tombe de là où elle était */
const note=(c,id)=>{if(id==='ancre')RIP.MA=c.getTransform();const k=S.cp;if(!k||!k.M0)return;const m=k.M0.multiply(c.getTransform());k.N[id]={x:m.e,y:m.f,r:at2(m.b,m.a),s:hyp(m.a,m.b),m}};
/* main ouverte : paume, trois doigts à deux phalanges, pouce ; f = 0 ouverte, 1 fermée */
function mainN(c,h,a,f,bal){c.save();c.translate(h[0],h[1]);c.rotate(a);
  const doigt=(x,y,a1,a2,s)=>{c.save();c.translate(x,y);c.rotate(a1);c.scale(s,s);c.save();c.translate(0,17);c.rotate(a2);put(c,'ph2');c.restore();put(c,'ph1');c.restore()};
  doigt(-20,-2,.75-f*.5,-.5-f*.7,.92);
  put2(c,'paumeN',a);
  [[-15,8],[0,11],[15,8]].forEach(([x,y],i)=>doigt(x,y,(i-1)*-.16*(1-f)+.12+f*.5+bal*(1+i*.25),.28+f*1.35+bal*.8,1));c.restore()}
/* le corps entier ; st = état donné par le jeu */
/* ================= blessures de l'Ancien, v2 =================
   Intouchables : la cloche de tête, les trois cloches du corps, les deux cloches d'épaule et les barreaux (ils bâtissent la tour).
   Ce qui casse : les bras et les jambes. La tôle manque par un bord, on voit les pistons ; à la fin il s'appuie sur son harpon. */
const AB=(()=>{const lp=(a,b,k)=>a+(b-a)*k,H=(i,k)=>{const x=sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const n=()=>BLC.niv(),u=()=>{const b=S.ble||[],t=b[b[1]!=null?1:0];return t==null||S.cine?-1:gt-t};
const dech=(P,g,am,pas)=>{const R=[P[0]];for(let i=1;i<P.length;i++){const A=P[i-1],B=P[i],l=hyp(B[0]-A[0],B[1]-A[1])||1,m=max(1,Math.round(l/pas));for(let j=1;j<=m;j++){const v=j/m,k=j<m?(H(i*7+j,g)-.5)*am:0;R.push([lp(A[0],B[0],v)-(B[1]-A[1])/l*k,lp(A[1],B[1],v)+(B[0]-A[0])/l*k])}}return R};
const traj=(c,L)=>{c.beginPath();L.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]))},pol=(c,L,col)=>{traj(c,L);c.closePath();c.fillStyle=col;c.fill()};
/* mord(c, bord arraché, points de fermeture au dehors, dessous, tons) : enlève la tôle, peint ce qu'elle cachait, puis l'épaisseur retournée du métal */
function mord(c,B,F,dessous,T){c.save();c.globalCompositeOperation='destination-out';pol(c,[...B,...F],'#000');c.restore();
  c.save();c.globalCompositeOperation='destination-over';dessous(c);c.restore();
  c.save();c.globalCompositeOperation='source-atop';c.lineJoin='round';c.save();c.translate(1.6,3);traj(c,B);c.strokeStyle='rgba(8,3,12,.55)';c.lineWidth=9;c.stroke();c.restore();c.restore();
  c.lineJoin='round';traj(c,B);c.strokeStyle=ENCRE;c.lineWidth=5;c.stroke();c.strokeStyle=T[2];c.lineWidth=3.6;c.stroke();c.save();c.translate(-.7,-.8);c.strokeStyle=T[5];c.lineWidth=1.3;c.stroke();c.restore();
  /* languettes de tôle rabattues vers l'extérieur */
  for(let i=3;i<B.length-2;i+=5){const a=B[i-1],b=B[i+1],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],G=F[F.length>>1],d=hyp(G[0]-m[0],G[1]-m[1])||1,l=6+6*H(i,3),p=[m[0]+(G[0]-m[0])/d*l,m[1]+(G[1]-m[1])/d*l];pol(c,[[a[0]-1,a[1]],p,[b[0]+1,b[1]]],T[1]);pol(c,[[a[0]-1,a[1]],p,m],T[4])}}
const tuyau=(c,d,col,w)=>{tr(c,d,ENCRE,w+2);tr(c,d,col,w);c.save();c.translate(-w*.2,-w*.2);tr(c,d,'rgba(255,222,188,.45)',w*.28);c.restore()};
/* lueur volée au fond d'une plaie, bleue comme son cœur */
const fond=(c,x,y,r,a)=>{const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,`rgba(150,240,255,${a})`);g.addColorStop(.5,`rgba(40,190,222,${a*.45})`);g.addColorStop(1,'rgba(20,120,160,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
/* peint à part puis passe derrière ce qui est déjà là */
const sous=(c,B,fn)=>{const m=c.getTransform(),k=hyp(m.a,m.b),e=D.mk(Math.ceil(B[2]*k),Math.ceil(B[3]*k)),x=e.getContext('2d');x.setTransform(k,0,0,k,-B[0]*k,-B[1]*k);x.lineCap=x.lineJoin='round';fn(x);c.save();c.globalCompositeOperation='destination-over';c.drawImage(e,B[0],B[1],e.width/k,e.height/k);c.restore();e.width=e.height=0};
Object.assign(PIECES,{
  /* haut du bras proche : la manche est ouverte du coude à l'épaule */
  hautNc:[[-50,-40,100,130],(c,L)=>manche(c,L,BR,62,1,2)],hautBc:[[-50,-40,100,130],(c,L)=>PIECES.hautB[1](c,L,1)],
  hautB:[[-50,-40,100,130],(c,L,os)=>{manche(c,L,BR,62,1,os===1?1:0);const B=dech([[-30,12],[-17,4],[-8,14],[1,2],[10,16],[13,34],[8,52]],5,6,6);
    mord(c,B,[[8,74],[-40,74],[-40,12]],c=>{c.globalCompositeOperation='source-over';},BR);
    const g=c.globalCompositeOperation;c.globalCompositeOperation='destination-over';fond(c,-6,30,30,.5);c.globalCompositeOperation=g;c.save();traj(c,[...B,[8,74],[-40,74],[-40,12]]);c.closePath();c.clip();if(os===1){osCasse(c,-10,2,47,14,L,1);vol(c,'M-17.4 2H-2.6V24H-17.4Z',BR,L,{ct:2.4});joint(c,'M-17.4 19H-2.6',1.6);/* le tuyau de cuivre, arraché : sa bouche s'est ouverte */tuyau(c,'M-22 6C-32 16 -20 25 -23 35',BR[2],3.4);vol(c,'M-25 33L-21 33.4L-18.6 39L-21 38L-22.4 42L-24.4 38.6L-28 40Z',BR,L,{ct:1.8});c.fillStyle=ENCRE;c.fill(P('M-24.6 36.6L-21.4 36.4L-22.4 39.6Z'))}else{piston(c,-10,2,58,14,L);tuyau(c,'M-22 6C-34 22 -10 34 -22 58','#3a6f78',3.4)}c.restore()}],
  /* avant-bras lointain dénudé */
  basLB:[[-60,-40,120,170],(c,L)=>{c.scale(.78,.78);ganteletB(c,L,BL)}],
  /* tibia proche : la cloche de la jambe a perdu son devant */
  tibiaNB:[[-60,-100,120,120],(c,L)=>{cloche(c,BN);const B=dech([[-46,-30],[-28,-38],[-20,-56],[-6,-48],[4,-58],[15,-44],[13,-28],[24,-18],[20,2]],8,7,6);
    c.save();c.globalCompositeOperation='destination-out';pol(c,[...B,[14,20],[-60,20],[-60,-30]],'#000');c.restore();
    c.save();c.globalCompositeOperation='source-atop';c.lineJoin='round';traj(c,B);for(const[col,w]of[[ENCRE,11],[BR[2],8],[BR[4],4.4],[BR[5],1.8]]){c.strokeStyle=col;c.lineWidth=w;c.stroke()}c.restore();
    /* dedans : la paroi du fond, les deux vérins, un tuyau crevé ; peints à l'endroit, puis glissés dessous */
    sous(c,[-60,-100,120,120],c=>{pol(c,[[-17,-66],[17,-66],[25,-30],[32,-6],[18,0],[-14,1],[-29,-5],[-24,-30]],'#0c0610');fond(c,-6,-30,40,.7);piston(c,-9,-62,-2,13,L);piston(c,8,-62,-2,13,L);tuyau(c,'M-20 -52C-32 -36 -12 -26 -25 -6','#3a6f78',3.6)});
    c.save();c.translate(0,-70);disque(c,17,BR,L);tr(c,'M-15 -6L-5 -2L-1 5L8 7L15 12',ENCRE,3);tr(c,'M-15 -7L-5 -3L-1 4L8 6L15 11',BR[5],1);c.restore()}],
  /* genou et cuisse du premier coup : la plaque pend */
  cuisseNB:[[-40,-20,80,100],(c,L)=>{piston(c,-8,-4,56,14,L);piston(c,9,-4,56,14,L);vol(c,'M-24 -8Q0 -16 24 -8L22 9L17 13L13 8L6 9L3 18L-4 21L-8 13L-15 12L-21 17Z',BR,L,{ct:3.2});tranche(c,'M22 9L17 13L13 8L6 9L3 18L-4 21L-8 13L-15 12L-21 17',BR)}],
  /* ce qui part */
  eT1:[[-40,-34,80,68],(c,L)=>{vol(c,'M-28 -14Q-2 -26 27 -17L29 -3L22 1L25 9L15 8L9 16L-1 11L-8 18L-15 12L-25 13L-23 4Z',BR,L,{m:38,ct:3.2});joint(c,'M-26 -5Q0 -15 28 -8');for(const x of[-17,0,17])rivet(c,x,-13-3*(1-abs(x)/17),2.4,BR);coulure(c,-5,3,13,3,VG[2],.6)}],
  eT2:[[-40,-34,80,68],(c,L)=>{vol(c,'M-13 -24Q8 -22 17 -10Q22 4 17 19L10 14L6 21L0 10L-6 13L-7 3L-14 0L-9 -9Z',BR,L,{m:30,ct:3});rivet(c,2,-14,2.2,BR);rivet(c,12,-2,2.2,BR)}],
  eT3:[[-40,-34,80,68],(c,L)=>{vol(c,'M-18 -10Q0 -20 19 -12L20 0L12 2L9 11L1 5L-6 12L-10 4L-19 5Z',BL,L,{m:26,ct:3});rivet(c,-8,-9,2,BL);rivet(c,9,-10,2,BL)}],
  eGl:[[-40,-40,80,80],(c,L)=>{const p=new Path2D(GEAR);p.arc(0,0,9,0,TAU);c.save();c.translate(1.6,2.4);c.fillStyle=ENCRE;c.fill(p,'evenodd');c.restore();c.fillStyle=lg(c,-22,-22,22,22,[[0,FE[4]],[.45,FE[3]],[1,FE[1]]]);c.fill(p,'evenodd');tr(c,GEAR,FE[5],1.1);c.strokeStyle=FE[1];c.lineWidth=2;c.beginPath();c.arc(0,0,17,0,TAU);c.stroke();for(let i=0;i<5;i++){const a=i/5*TAU;rivet(c,cos(a)*13,sin(a)*13,1.7,FE)}}],
  /* ressort : fil enroulé */
  eRe:[[-14,-34,28,68],c=>{let d='M0 -30';for(let i=0;i<9;i++)d+=`Q${i%2?-14:14} ${-26+i*6} 0 ${-24+i*6}`;tuyau(c,d,FE[3],2.6)}]});
/* ---- posture ---- */
const PO=[{sp:0,ps:0,t:0,l:0,r:0,bb:0,hx:0},{sp:.06,ps:.14,t:-.17,l:-.08,r:.24,bb:9,hx:6},{sp:-.12,ps:-.16,t:-.27,l:.14,r:.3,bb:19,hx:-13}];
let R={};
function pre(st){const N=n();R={};if(!N)return;const w=u(),k=w<0||w>3?0:sin(min(1,w/.09)*PI/2)*Math.exp(-max(0,w-.14)*2.5),e=w<0?1:sm((w-.45)/1),tr_=w<0?0:Math.exp(-w*4)*sin(w*46),A=PO[N-1],B=PO[N],g=suit('blg',S.cine?0:S.threats.length?.45:1,6),q=z=>lp(A[z],B[z],e)*g;
  R={k,sp:q('sp')+.15*k+.012*tr_,ps:q('ps')-.22*k,tete:q('t')+.42*k+.05*tr_,eL:q('l')-.4*k,eN:q('r')+.5*k,batt:.9*tr_,hx:q('hx')+20*k,main:[q('hx')*1.4+30*k,q('bb')*.9-46*k]};st.bb+=q('bb')+11*k;if(k>.02)st.meca=false;st.coeur=max(st.coeur||0,k)}
/* la posture blessée s'ajoute au geste en cours ; en scène, la pose est celle de la scène */
const cp=g=>{if(!n()||R.sp==null)return g;const o=g?Object.assign({},g):{};for(const k of['sp','ps','tete','eL','eN','batt'])o[k]=(o[k]||0)+R[k];return o},hx=()=>R.hx||0,main=i=>R.main?R.main[i]:0;
const cle=k=>{const N=n();if(!N)return k;if(k==='hautN')return'hautB';if(k==='cuisseN')return'cuisseNB';if(N>1){if(k==='basL')return'basLB';if(k==='tibiaN')return'tibiaNB'}return k};
/* la bandoulière a cédé : deux bouts qui pendent et se balancent */
function chaines(c,s,q){const w=u(),f=w>=0&&w<2?Math.exp(-w*2)*sin(w*17)*.9:0,p=q.pend*1.2+f;for(const[x,y,m,a]of[[80+s,-262,9,.1],[-84+s*.6,-168,6,-.12]]){let X=x,Y=y;const P=[[X,Y]];for(let i=1;i<=m;i++){const v=PI/2+a-p*(.5+i*.12)-q.sp;X+=cos(v)*11.5;Y+=sin(v)*11.5;P.push([X,Y])}chaine(c,v=>{const j=min(m-1,Math.floor(v*m)),k=v*m-j;return[lp(P[j][0],P[j+1][0],k),lp(P[j][1],P[j+1][1],k)]},m,1.12)}}
/* le mécanisme sort de la plaie du torse : une roue pend au bout de son ressort */
function tripes(c,q){if(n()<2)return;const w=u(),f=w>=0&&w<2.5?Math.exp(-w*1.8)*sin(w*13):0,a=q.pend*1.6+f*.8,l=1+.25*f;c.save();c.translate(22,46);c.rotate(a);c.scale(1,l);c.translate(0,24);put(c,'eRe');c.restore();c.save();c.translate(22-sin(a)*52*l,46+cos(a)*52*l+14);c.rotate(a+q.roue*.5);c.scale(.72,.72);put(c,'eGl');c.restore()}
/* eau de mer qui s'échappe des tuyaux crevés : filets qui battent avec son cœur, gouttes */
function eau(c,q){const N=n();if(!N||!q.av)return;const L=[[q.av[0]-6,q.av[1]-34,-1]];if(N>1&&!S.cine)L.push([PIED[1][0]-34,-34,-1],[q.hF?q.hF[0]+6:-150,q.hF?q.hF[1]-52:-150,1]);const A=c.globalAlpha;
  for(const[x,y,s]of L){const b=.55+.45*max(0,sin(T_*3.1+x));for(let j=0;j<2;j++){c.strokeStyle=j?'rgba(214,252,246,.85)':'rgba(70,170,176,.7)';c.lineWidth=(j?1.1:3)*b+.4;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+s*16*b,y+2,x+s*(22+6*b),y+26+10*b);c.stroke()}
    c.fillStyle='#bdf4ea';for(let i=0;i<6;i++){const v=(T_*1.3+i/6)%1,X=x+s*(20+18*v+((i*7)%5)*2),Y=y+20+v*v*(-y);c.globalAlpha=A*(1-v)*.9;c.beginPath();c.ellipse(X,Y,1.5,2+v*4,0,0,TAU);c.fill()}c.globalAlpha=A}}
/* ---- le choc ---- [pièce, d'où, vitesse, tour, échelle] : repère du corps, le sol à 0 */
const JET=[null,q=>[['eT1',[q.av[0]-8,q.av[1]-30],[150,-420],5],['eT2',[q.av[0]-14,q.av[1]-60],[-90,-500],-7],['cPla',[q.av[0],q.av[1]],[230,-250],6],['eT2',[44,-92],[-190,-260],8,.8],['eT3',[q.av[0],q.av[1]-40],[60,-330],-9,.7],['eRe',[q.av[0]-6,q.av[1]-20],[-150,-380],10,.8]],
  q=>[['cTol',[-16,-226],[-240,-330],-6,1.1],['eT1',[10,-160],[-150,-440],7],['eGl',[-4,-196],[-60,-520],9],['eGl',[14,-180],[170,-430],-8,.62],['eT1',[40,-52],[-210,-230],-7,.9],['eT2',[56,-40],[190,-300],8],['eT3',[q.hF?q.hF[0]+14:-150,q.hF?q.hF[1]-60:-170],[-160,-340],-6,1.1],['eRe',[0,-176],[90,-560],11]]];
let D0=null;
function choc(c,q){const w=u(),N=n();if(w<0||w>4||!N||!q.av)return;if(!D0||D0.t!==S.ble[N-1])D0={t:S.ble[N-1],L:JET[N](q)};const G=1050,A=c.globalAlpha;
  /* rivets et gouttes de lueur */
  if(w<1.1){const o=N>1?[-10,-190]:D0.L[2][1];for(let i=0;i<30;i++){const a=H(i,3)*TAU,v=160+340*H(i,5),x=o[0]+cos(a)*v*w,y=o[1]+(sin(a)*v-140)*w+.5*G*w*w;if(y>4)continue;const z=(2+2.6*H(i,7))*(1-w/1.3);c.globalAlpha=A*(1-cl((w-.7)/.4));c.fillStyle=['#d6fcff','#cf835a','#f8cda2','#35c3e2','#675e76'][i%5];c.beginPath();c.ellipse(x,y,z*1.5,z*.7,a+w*8,0,TAU);c.fill()}c.globalAlpha=A}
  D0.L.forEach((m,i)=>{const[k,p,v,tr2,s]=[m[0],m[1],m[2],m[3],m[4]||1],sol=8+(i*7)%16,h=sol-10*s-p[1],t1=(-v[1]+Math.sqrt(v[1]*v[1]+2*G*max(1,h)))/G,vb=(v[1]+G*t1)*.3,t2=2*vb/G,al=1-cl((w-3)/.9);if(al<=0)return;let x,y,a;
    if(w<t1){x=p[0]+v[0]*w;y=p[1]+v[1]*w+.5*G*w*w;a=tr2*w}else{const z=min(w-t1,t2),r=tr2*t1,f=Math.round((r+tr2*.4*t2)/PI)*PI+(i%2?.13:-.1);x=p[0]+v[0]*t1+v[0]*.4*z;y=sol-10*s-(vb*z-.5*G*z*z);a=lp(r,f,z/t2)}
    c.save();c.globalAlpha=A*al;if(w>=t1){c.fillStyle='rgba(1,4,9,.5)';c.beginPath();c.ellipse(x,sol,24*s,4,0,0,TAU);c.fill()}c.translate(x,y);if(w>=t1+t2)c.scale(1,.62);c.rotate(a);c.scale(s,s);put(c,k);c.restore()})}
return{n,u,pre,cp,hx,main,cle,chaines,tripes,eau,choc}})();
function corps(c,st,q){
  const {bb,ps,sp,F,hx}=q;
  /* repère du buste : tourne autour des hanches */
  const px=hx,py=-124+bb,ca=cos(sp),sa=sin(sp),B=p=>{const x=p[0]-0,y=p[1]+124;return[px+x*ca-y*sa,py+x*sa+y*ca]},dansB=f=>{c.save();c.translate(px,py);c.rotate(sp);c.translate(0,124);f();c.restore()};
  const cp=cos(ps),mF=suit('mF',st.om.ep0?0:1,7),shF=B([(SF[0]+(AXF[0]-SF[0])*mF)*cp-(34-8*mF)*sin(ps),SF[1]+(AXF[1]-SF[1])*mF-4*sin(ps)]),lF=FL1+(LF1-FL1)*mF;let aF=0;
  q.B=B;
  /* ancre au dos */
  const dos=a=>{c.save();c.translate(px,py);c.rotate(sp+(st.ancre||0));c.translate(-22*sin(ps),124);c.translate(G0[0],G0[1]);c.rotate(PHI);note(c,'ancre');put2(c,'ancre',PHI);c.restore()};
  if(st.dos){dos();if(!q.cp.sangle){c.save();c.translate(px,py);c.rotate(sp);c.translate(-22*sin(ps),124);c.translate(G0[0],G0[1]);put(c,'attache');c.restore()}}
  /* jambes */
  const jambe=i=>{const f=F[i],H=[hx*.9+HIP[i][0]+4*sin(ps)*(i?1:-1),HIP[i][1]+bb],fx=PIED[i][0]+f.dx,fy=PIED[i][1]-f.dy,an=[fx+(f.dy>0?4:0),fy-20],K=ik(H[0],H[1],an[0],an[1],JL[0],JL[1],i?-1:1),n=i?'N':'L',s=i?1.1:.98;
    /* le genou : hauteur gardée si la jambe s'étire */
    const kx=K.ex,ky=K.ey,ex=hyp(an[0]-H[0],an[1]-H[1])/(JL[0]+JL[1]);
    c.save();c.translate(H[0],H[1]);c.rotate(at2(ky-H[1],kx-H[0])-PI/2);c.scale(s,max(1,ex));put(c,AB.cle('cuisse'+n));c.restore();
    c.save();c.translate(fx,fy);c.rotate(f.r);c.scale(s,s);put(c,'pied'+n);c.restore();
    c.save();c.translate(an[0],an[1]+8);c.rotate((at2(an[1]-ky,an[0]-kx)-PI/2)*(.8-.3*cl(f.dy/20)));c.scale(s,s*max(1,ex*.98));put(c,AB.cle('tibia'+n));c.restore()};
  /* les jambes sortent de l'ouverture de la cloche du corps : le creux d'abord, les jambes, l'ombre du bord, puis la cloche devant */
  const creux=key=>{c.save();c.translate(hx*.94,bb-118);c.rotate(sp*.47+q.til*.94);c.translate(0,118);put(c,key);c.restore()};
  creux('jupeD');c.save();c.translate(hx*.9,bb);put(c,'moyeu');c.restore();
  jambe(0);
  /* bras lointain : manche, avant-bras, harpon */
  let hF;{const la=q.larm,rb=st.bras||0;let t=[FHN[0]+(FHR[0]-FHN[0])*la,FHN[1]+(FHR[1]-FHN[1])*la];{const dx=t[0]+70,dy=t[1]+250,co=cos(rb),si=sin(rb);t=[-70+dx*co-dy*si+(st.fh?st.fh[0]:0),-250+dx*si+dy*co+(st.fh?st.fh[1]:0)]}t=B(t);if(la>0){const g=[FHR[0],FHR[1]+bb];t[0]+=(g[0]-t[0])*la;t[1]+=(g[1]-t[1])*la}
    if(q.cp.hF){const g=q.cp.hF,w=q.cp.wF==null?1:q.cp.wF;t[0]+=(g[0]-t[0])*w;t[1]+=(g[1]-t[1])*w}
    const K=COUDE('F',shF,t,lF,FL2);aF=JEU('F',K.a1-PI/2);if(!st.om.ep0)EPAU(c,shF,aF,1.06,'epL');hF=[K.hx,K.hy];q.hF=hF;
    if(!st.om.armUp){c.save();c.translate(shF[0],shF[1]);c.rotate(K.a1-PI/2);c.translate(0,lF-FL1);note(c,'armUp');put2(c,'hautL',K.a1-PI/2);c.restore()}
    if(!st.om.ep0)EPAU(c,shF,aF,1.06,'epLf');
    if(!st.om.armLow){c.save();c.translate(K.ex,K.ey);c.rotate(K.a2-PI/2);note(c,'armLow');put2(c,AB.cle('basL'),K.a2-PI/2);c.restore()}
    /* harpon : tenu, ou lancé ; il passe de l'un à l'autre en continu */
    if(!st.om.harp){const rb2=q.hang,h0=[hF[0]+cos(rb2)*138,hF[1]+sin(rb2)*138];let tip=h0,an=rb2,s=1,vol_=0;
      if(st.thrown){/* la pointe part de celle du harpon tenu et rattrape celle du jeu à l'arrivée : aucun saut */const t=st.thrown.tip,ty=t.y+q.bbh,d=hyp(t.x-hF[0],ty-hF[1]),u=cl(d/(700-HX-190+(st.X-700))),b=1-sm(d/90);an=st.thrown.a+ad(rb2,st.thrown.a)*b;s=1-.28*sm(u*1.3);tip=[t.x+(h0[0]-hF[0])*(1-u),ty+(h0[1]-hF[1])*(1-u)];vol_=d<2?0:1}
      const o=[tip[0]-cos(an)*150*s,tip[1]-sin(an)*150*s];q.harp={o,an,s,vol:vol_};
      if(!st.om.armLow){c.save();c.translate(hF[0],hF[1]);c.rotate(rb2);put2(c,'paumeL',rb2);c.restore()}
      const rg=[o[0]-cos(an)*108*s,o[1]-sin(an)*108*s];q.rg=rg;
      if(vol_>=.02){const h=hF,g=rg,mou=(st.G||{}).mou||0,n=max(4,Math.round(hyp(g[0]-h[0],g[1]-h[1])/11)),sag=st.chainOn?6:14+22*mou;
        chaine(c,u=>bz([h,[h[0]+(g[0]-h[0])*.33,h[1]+(g[1]-h[1])*.33+sag+sin(T_*30)*(mou?0:1.6)],[h[0]+(g[0]-h[0])*.66,h[1]+(g[1]-h[1])*.66+sag*1.2],g],u),n,.74)}
      c.save();c.translate(o[0],o[1]);c.rotate(an);c.scale(s,s);note(c,'harp');put2(c,'harpon',an);c.restore();
      if(!st.om.armLow){c.save();c.translate(hF[0],hF[1]);c.rotate(rb2);put2(c,'poingL',rb2);c.restore()}
      if(vol_<.02)chaine(c,u=>bz([rg,[rg[0]+12,rg[1]+46],[hF[0]+34,hF[1]+52+4*q.pend],[hF[0]+4,hF[1]+10]],u),11,.72)}
    else if(!st.om.armLow){c.save();c.translate(hF[0],hF[1]);c.rotate(q.hang);put2(c,'poingL',q.hang);c.restore()}
    }
  /* la plaque est rivée sur la cloche lointaine ; le tissu pend derrière le buste et la tête */
  if(!st.om.cape&&!q.cp.cape){const co=cos(aF),si=sin(aF),x=-4,y=EPAX-9,p=[shF[0]+x*co-y*si,shF[1]+x*si+y*co];if(S.cp)S.cp.N.cape={x:p[0],y:p[1]};etoffe(c,'e1',[p[0]+10,p[1]+3],14,8,12,-26-q.vx*.35,false);etoffe(c,'e0',[p[0],p[1]+2],17,11,17,-14-q.vx*.35,true);c.save();c.translate(p[0],p[1]);c.rotate(aF);put(c,'fibule');c.restore()}
  jambe(1);
  /* bassin, jupe et taille : les deux cloches tournent en sens contraire, cran par cran */
  creux('jupeO');
  const tier=(key,Bx,k,th,det)=>{c.save();c.translate(hx*k,bb);c.translate(0,-118);c.rotate(sp*k*.5+q.til*k);c.translate(0,118);put(c,key);det(th);c.restore()};
  tier('jupe',SK,.94,q.th1,th=>{for(let i=0;i<14;i++){const a=th+i/14*TAU;pose(c,SK,a,.905,()=>put(c,'rv'));if(i%5===0)pose(c,SK,a+.2,.86,()=>put(c,i%2?'cv':'cr'))}});
  tier('taille',WA,1,q.th2,th=>{for(let i=0;i<13;i++){const a=th+i/13*TAU;pose(c,WA,a,.895,()=>put(c,'rv'));if(i%5===1)pose(c,WA,a+.2,.85,()=>put(c,i%2?'cr':'cv'));if(i===4)pose(c,WA,a,.72,()=>put(c,'fuite'))}});
  dansB(()=>{
    c.save();c.translate(-5*sin(ps),0);put(c,'barre');const zb_=RIP.casse.debut(c,'b');if(zb_)c=zb_;put(c,'buste');const pt=ps*TORS;
    for(let i=0;i<14;i++){const a=i/14*TAU-pt;pose(c,CH,a,.945,()=>put(c,'rv'))}
    for(const[a,v,k]of[[-.95,.5,'cv'],[-.75,.34,'cr'],[.62,.5,'cv'],[.86,.42,'cr'],[-1.15,.72,'cr']])pose(c,CH,a-pt,v,()=>put(c,k));
    /* fuites de lueur : les jointures laissent passer la lumière volée, plus nombreuses à chaque rage */
    for(const[a,v,n]of[[-.86,.62,0],[.66,.6,0],[.98,.72,1],[-1.12,.44,1],[.3,.84,2],[-.42,.86,2]]){const al=cl(q.rage-n+1);if(al>0){const o=c.globalAlpha;c.globalAlpha=o*al;pose(c,CH,a-pt,v,()=>put(c,'fuite'));c.globalAlpha=o}}
    COEURB(c,q);if(zb_)c=RIP.casse.fin();
    /* bandoulière de l'ancre */
    if(AB.n()>1&&!q.cp.sangle)AB.chaines(c,-14*sin(ps),q);else if(!q.cp.sangle){const s=-14*sin(ps),l=q.band;chaine(c,u=>bz([[80+s,-262],[58+s,-190+l],[-6+s,-142+l],[-84+s*.6,-168]],u),14,1.12)}
    c.restore()});
  /* lanterne éteinte à la ceinture : pendule */
  if(!st.om.lant){const p=[hx+46-20*sin(ps),-124+bb];c.save();c.translate(p[0],p[1]);c.rotate(q.pend*.9);chaine(c,u=>[0,u*22],3,.62);c.translate(0,46);put(c,'lant');c.restore()}
  /* la tête : la cloche du Phare, penchée ; la lampe et le battant dessous */
  {const n=B([-34*cp-26*sin(ps),-257]),rT=sp*.6+st.hr+q.tete*.8;COU(c,q,n,rT,sp);c.save();c.translate(n[0],n[1]);c.rotate(rT);q.head=n;
    const zt_=RIP.casse.debut(c,'t');if(zt_)c=zt_;put(c,'teteA');c.save();c.rotate(-.3);for(let i=0;i<14;i++){const a=i/14*TAU+q.regard;pose(c,HD,a,.53,()=>put(c,'g'+i%7))}for(let i=0;i<10;i++)pose(c,HD,i/10*TAU+q.regard+.2,.9,()=>put(c,'rv'));c.restore();
    /* la lampe dépasse de l'ombre de la lèvre */
    if(zt_)c=RIP.casse.fin();c.save();RIP.casse.sauf(c,'t',1);c.globalAlpha*=(.72+.28*st.lit)*(q.cp.lampe==null?1:q.cp.lampe);put(c,'lampe');c.restore();
    c.save();c.rotate(-.3);c.translate(-4,2);c.rotate(q.batt);put(c,'battant');c.restore();put(c,'levre');c.restore()}
  /* arraché, le tissu tombe seul */
  if(!st.om.cape&&q.cp.cape){const p=q.cp.cape;etoffe(c,'e1',[p[0]+14,p[1]+2],14,8,12,-26-q.vx*.35,false);etoffe(c,'e0',[p[0],p[1]],17,11,17,-14-q.vx*.35,true);c.save();c.translate(p[0]+2,p[1]+1);put(c,'fibule');c.restore()}
  {const p=B([-46,-150]);algue(c,p[0]-34,p[1]+22,34,q.pend*.8-.1,1);algue(c,p[0]+120,p[1]+28,26,q.pend*.9,.8)}
}
/* bras proche, ancre en main, cloche d'épaule */
function brasN(c,st,q){const {ps,B}=q,cp=cos(ps),mN=suit('mN',st.om.ep1?0:1,7),A_=B([(SN[0]+(AXN[0]-SN[0])*mN)*cp-(30-6*mN)*sin(ps),SN[1]+(AXN[1]-SN[1])*mN+6*sin(ps)]),l1=L1+(LN1-L1)*mN;
  let H,phi=null;
  if(st.tient){H=[st.T.h[0],st.T.h[1]+st.bb0];phi=st.T.phi;const g=B(G0),u=st.T.u;H[0]+=(g[0]-G0[0])*u;H[1]+=(g[1]-G0[1]-st.bb0)*u}
  else if(st.T.poing){H=[st.T.h[0],st.T.h[1]+st.bb0]}
  else{const e=st.T.e,r=[R0[0]+q.balH[0]+34*(st.rug||0),R0[1]+q.balH[1]-84*(st.rug||0)];H=B([r[0]+(G0[0]-r[0])*e,r[1]+(G0[1]-r[1])*e])}
  const Hr=H;if(q.cp.hN){const g=q.cp.hN,w=q.cp.wN==null?1:q.cp.wN;H=[H[0]+(g[0]-H[0])*w,H[1]+(g[1]-H[1])*w]}
  /* en combat, le geste fait tourner les deux axes ; en scène, la main suit ses clés */
  const K=q.cp.hN&&!st.tient&&!S.cine?AXES(A_,ik(A_[0],A_[1],Hr[0],Hr[1],l1,L2,-1),COUDE('N',A_,q.cp.hN,l1,L2),q.cp.wN==null?1:q.cp.wN,l1,L2):COUDE('N',A_,H,l1,L2);if(!S.cine&&!st.tient)LIEN(K,A_,l1);const r1=K.a1-PI/2,r2=K.a2-PI/2;H=[K.hx,K.hy];q.H=H;q.av=[(K.ex+K.hx)/2,(K.ey+K.hy)/2];
  const aN=JEU('N',r1);if(!st.om.ep1)EPAU(c,A_,aN,1.2,'epN');c.save();c.translate(A_[0],A_[1]);c.rotate(r1);c.translate(0,l1-L1);put2(c,AB.cle('hautN'),r1);c.restore();if(!st.om.ep1)EPAU(c,A_,aN,1.2,'epNf');
  c.save();c.translate(K.ex,K.ey);c.rotate(r2);put2(c,BLC.niv()?'basB':'basN',r2);c.restore();
  const w=[K.ex+cos(K.a2)*88,K.ey+sin(K.a2)*88];
  if(st.tient){const g=[K.hx,K.hy];
    c.save();c.translate(g[0],g[1]);c.rotate(r2);put2(c,'paumeN',r2);c.restore();
    c.save();c.translate(g[0],g[1]);c.rotate(phi);put2(c,'ancre',phi);put2(c,'poingN',phi);c.restore();
    q.crown=[g[0]+cos(phi)*306,g[1]+sin(phi)*306]}
  else if(!st.om.fist){c.save();mainN(c,[w[0]+cos(K.a2)*16,w[1]+sin(K.a2)*16],r2,q.poing,q.pend*.5);c.restore()}
  /* l'anneau de chaîne au poignet (le nom effacé) */
  {const s=q.pend;chaine(c,u=>{const x=w[0]+(u-.5)*2*34*cos(r2),y=w[1]+(u-.5)*2*34*sin(r2)+sin(PI*u)*9;return[x,y]},8,.86);const e=[w[0]+34*cos(r2),w[1]+34*sin(r2)];chaine(c,u=>[e[0]+sin(s*1.4)*u*34,e[1]+u*34*cos(s)],5,.7)}}
function mem0(){LB.mem.use('ancien');if(!SPR.m.size)SPR.k=clamp(SC,1.25,2)}
LB.mem.set('ancien',{uses:['p1','menu'],legue:['p3'],free:()=>{for(const s of SPR.m.values())if(s.e)LB.mem.zero(s.e);SPR.m.clear()}});
/* cuisson d'avance, une pièce par appel (pendant l'entrée), true quand tout est prêt : aucun à-coup au premier sort */
const DEUX=['hautB','basLB','tibiaNB','cuisseNB','ancre','harpon','hautN','basN','basB','hautL','basL','paumeN','paumeL','poingN','poingL'],LISSE={omb:1,lT:1,lA:1};
function cuire(){mem0();for(const k in PIECES){const q=PIECES[k];if(!SPR.m.has(k)){bake(k,q[0],q[1],null,LISSE[k]);return}if(DEUX.includes(k)&&!SPR.m.has(k+'*')){bake(k+'*',q[0],q[1],[-LUM[0],-LUM[1]]);return}}if(!SPR.m.has('ancreSol')){cuireSol();return}return true}
/* ---- une image ---- */
function draw(st){mem0();const c=ctx,ga=c.globalAlpha;T_=st.rt;
  if(last==null||st.rt<last||st.rt-last>.4){if(last!=null)oubli();DT=0;last=st.rt}DT=clamp(st.rt-last,0,.1);last=st.rt;
  const cine=!!S.cine,om=st.omit||{},rt=st.rt;st.om=om;AB.pre(st);HOT=0;
  if(st.hot){c.filter='none';HOT=st.hot}
  /* le mécanisme : crans du jeu (tête, bras, buste, ancre, cœur) */
  const w=suit('rm',st.meca?1:0,8)*(1+DYN.k()*DYN_T.ancien.meca),rw=suit('rw',st.idle?1:0,8);
  st.hr+=meca(rt,MECA.tr)*w;const bb0=st.bb+meca(rt,MECA.br)*w;st.bras=(st.bras||0)+meca(rt,MECA.bras)*w;st.ancre=meca(rt,MECA.ancre)*w;st.coeur=max(.35*claque(rt,MECA.coeur)*w,st.flare||0);st.bb0=bb0;
  const X=st.X||0,G=st.G||{};
  /* gestes : buste qui s'arme, vrille et suit (dessin seul, les points d'impact ne bougent pas) */
  let ps=0,sp=st.lean||0;
  if(st.larm){ps-=.42*st.larm*(1-G.jet)-.34*G.jet;sp+=.09*st.larm*(1-G.jet)-.10*G.jet;ps-=.5*G.tire;sp+=.12*G.tire}
  if(!st.onBack&&!st.fistH&&!st.noAnchor){const l=max(-1,min(1,-X_(st)/175));ps+=.44*l-.3*cl(1-abs(ad(st.clap,BACK_DIR))/.9);sp-=.13*l}
  if(st.fistH){ps+=clamp((127-st.fistH[0])/127*.42,-.5,.45)}
  if(G.stomp){sp-=.05*G.stomp;ps+=.12*G.stomp}
  st.rug=suit('rug',G.roar||0,10);if(st.rug>.01){sp+=.15*st.rug;st.fh=[-44*st.rug,-56*st.rug]}
  const cp=S.cp||AB.cp(AG.corps(st))||{},vif=!cine&&!S.cp;ps+=cp.ps||0;sp+=cp.sp||0;
  const PS=res('ps',ps,vif?30:S.cp?13:9,vif?.55:.72),SPn=res('sp',sp,vif?32:S.cp?13:9,vif?.48:.62),kick=G.coup>=0?Math.exp(-7*G.coup)*sin(G.coup*26)*5:0;
  const Fx=pieds(X,st.legs),porte=Fx.reduce((a,f)=>a+f.dx,0)/2,vx=DT>0?((X-(Z.vX==null?X:Z.vX))/DT):0;Z.vX=X;const vs=suit('vs',vx+(cp.vx||0),10);
  const lev=Fx[0].dy-Fx[1].dy,hx=res('hx',(cp.hx||0)+clamp(porte*.1+(lev<0?-9:lev>0?6:0)*min(1,abs(lev)/20),-16,16)+AB.hx(),14,.7);
  const bb=bb0+(cp.bb||0)+min(12,abs(Fx[0].dx-Fx[1].dx)*.09)+abs(kick)*.7;
  const pend=res('pend',-vs*.0011-SPn*1.2+sin(rt*1.3)*.05,5.4,.09);
  const crans=(()=>{const n=Math.floor(rt/4.8),u=rt-n*4.8;let k=n*CR.length;for(const h of CR)if(u>=h)k++;return k})();if(Z.c0==null)Z.c0=crans;
  Z.vit=(Z.vit||0)+(G.roar||0)*DT*6;if(vif)Z.vit+=.55*TOUR(PS,SPn);
  const th=(crans-Z.c0)*.34*(st.meca?1:0);if(st.meca)Z.th=th;const th1=res('th1',(Z.th||0)+Z.vit,24,.34)-PS,th2=-res('th2',(Z.th||0)*.8+Z.vit,20,.3)-PS;
  const tic=Math.floor(rt/.4),roue=res('roue',(tic-(Z.t0==null?Z.t0=tic:Z.t0))*TAU/22+Z.vit*1.5,38,.42);
  const haut=st.tient||!st.onBack?cl((-150-(st.T.h[1]))/120):0;
  const q={cp,bb,bbh:0,X,ps:PS,sp:SPn,F:Fx,hx,th1,th2,roue,til:kick*.006,pend,vx:vs,rage:suit('rage',S.rageN||0,2),
    larm:suit('larm',st.larm,st.larm>=(Z.larm?Z.larm.x:0)?60:9),hang:0,
    eL:res('eL',(cp.eL||0)-.25*(st.larm||0)+SPn*.5,13,.3),eN:res('eN',(cp.eN||0)-.42*haut*(st.onBack?0:1)-(st.onBack?.18*st.T.e:0)-SPn*.6+vs*.0003,13,.32),
    tete:res('tete',(cp.tete||0)+PS*.16-SPn*.35+(G.roar||0)*.42+(G.glas||0),11,.42),regard:res('reg',-PS*1.1+meca(rt,MECA.tr)*4*w+(G.roar?0:0),13,.5),
    batt:0,band:res('band',-bb*.5+vs*.004,16,.25),balH:[res('bhx',-vs*.012+PS*-8+SPn*40+AB.main(0),7,.3),res('bhy',kick*.6-bb*.0+AB.main(1),12,.4)],poing:suit('poing',cp.main!=null?cp.main:st.T.poing||G.roar>.3?1:st.T.e>.7?.95:.38,14)};
  q.batt=res('batt',-(st.hr+q.tete)*1.4+(G.batt||0)+(cp.batt||0),11,.12);
  /* harpon tenu : pointe au sol au repos, dressé vers le Veilleur au lancer */
  q.hang=AH+(st.bras||0)*.6+(st.dth||0);{const vise=PI-.02;q.hang+=ad(vise,q.hang)*sm(q.larm)}if(cp.hang!=null)q.hang+=(cp.hang-q.hang)*(cp.wF==null?1:cp.wF);
  c.save();c.translate(0,GY);
  /* appuis */
  tache(c,'omb',-6,6,196,13,.72);Fx.forEach((f,i)=>tache(c,'omb',PIED[i][0]+f.dx,PIED[i][1]+8,i?78:64,i?11:9,.85*(1-cl(f.dy/22)*.75)));
  corps(c,st,q);
  if(st.tient&&LB.quality.level>0){/* ombre du bras et de l'ancre sur le corps */const H=q.B([20,-190]);tache(c,'omb',H[0],H[1]+20,70,60,.35)}
  brasN(c,st,q);AB.eau(c,q);AB.choc(c,q);
  /* lumières : le cœur (fixe, une copie du Lumen), la lampe */
  HOT=0;const h=q.B(COEUR(q.ps));lueur(c,'lT',h[0],h[1],150,.3);lueur(c,'lT',h[0],h[1],58,.34);lueur(c,'lA',q.head[0]-2,q.head[1]+6,58,(.3+.14*st.lit)*(cp.lampe==null?1:cp.lampe));
  if(st.coeur>0)lueur(c,'lT',h[0],h[1],50+110*st.coeur,st.coeur*.6);
  /* rouille qui tombe des jointures à chaque cran, eau de mer qui goutte des lèvres */
  if(rw>.01){const uu=((rt%4.8)+4.8)%4.8;for(const[h0,x,y]of[[.5,-34,-209],[1.2,-90,-224],[2,-90,-224],[2.9,-100,-154],[4.3,80,-130]]){const k=(uu-h0-.14)/.8;if(k>0&&k<1)for(let i=0;i<12;i++){c.fillStyle=i%3?'#a5563a':'#d98a58';c.globalAlpha=ga*(1-k)*rw;const s=1.4+(i%3)*.9,xx=x+((i*47)%150-75)*.7+sin(i*3+k*5)*5,yy=y+k*k*(110+(i*31)%120);c.fillRect(xx,yy,s*1.5,s)}}c.globalAlpha=ga}
  {const r=rn(51);c.fillStyle='#bdf4ea';for(let i=0;i<9;i++){const x=-96+r()*192,k=(rt*.42+r())%1,y0=i%2?-98:-126;c.globalAlpha=ga*.6*(1-k);c.beginPath();c.ellipse(x,y0+bb+k*k*96,1.2,2+k*4,0,0,TAU);c.fill()}c.globalAlpha=ga}
  c.restore();
  CROWN.ok=!!q.crown;if(q.crown){CROWN.x=q.crown[0];CROWN.y=q.crown[1]}
  ANCIEN.q=q}
const X_=st=>st.X-(st.X0||700);
/* ---- entrée du dessin : même contrat que l'ancien ---- */
function entree(st){
  const bhx=80+cos(ARM_BACK)*82,bhy=-202+sin(ARM_BACK)*82;
  if(st.fistH){st.T={h:st.fistH,poing:1,e:0};st.dos=!st.noAnchor}
  else if(st.onBack){const e=clamp((ARM_REST-st.armA)/(ARM_REST-ARM_BACK),0,1);st.T={h:[0,0],e:e*e*(3-2*e)};st.dos=!st.noAnchor}
  else{let u=1-clamp(abs(ad(st.clap,BACK_DIR))/.9,0,1);u=u*u*(3-2*u);st.T={h:[st.rh.x+(G0[0]-bhx)*u,st.rh.y+(G0[1]-bhy)*u],u,e:1};st.dos=false;if(!st.noAnchor){st.T.phi=st.clap-(BACK_DIR-PHI)*u;st.tient=true}}
  draw(st)}
/* ---- l'ancre seule : au sol pendant l'entrée (place), plantée derrière lui à la fin (held) ---- */
/* couchée, elle a son épaisseur : l'ombre qu'elle pose sur les planches, un flanc sombre tourné vers nous, l'arête prise par la lune, puis sa face. Le jas la cale : l'anneau est plus haut que les bras.
   v : 1 couchée, 0 dressée (l'épaisseur se referme pendant qu'il la hisse) ; SOLA : épaisseur, pente jusqu'à l'anneau, départ de la pente, ombre (décalage, force).
   Tant qu'elle ne bouge pas, l'ensemble est cuit une fois, tracé dans sa pose : écrasée depuis la pièce, ses bords seraient crénelés */
const SOLA={ep:13,cale:.03,x0:-150,omb:[8,9,.3],boite:[-190,-95,400,190]},SOLP={ancreF0:'#150a14',ancreF1:'#45202a',ancreF2:'#d08a62'};
function couchee(c,r,s,k,v,pas,pose){const A=SOLA,E=A.ep*v,sh=A.cale*v,n=Math.ceil(E/pas),a=c.globalAlpha,lit=(key,dx,dy,p)=>{c.save();c.translate(dx,dy);pose(key,x=>{x.transform(1,-p,0,1,0,p*A.x0);x.scale(1,k);x.rotate(r);x.scale(s,s);x.translate(-20+G0[0],190+G0[1]);x.rotate(PHI)},p);c.restore()};
  if(v>0){c.globalAlpha=a*A.omb[2]*v;for(const[i,j]of[[0,0],[1,.4],[.5,1],[1.6,1.1],[1,1.7]])lit('ancreF0',A.omb[0]*i,A.omb[1]*j*.8,0);c.globalAlpha=a;
    for(let i=0;i<n;i++)lit(i<n*.55?'ancreF0':'ancreF1',0,-E*i/n,sh);lit('ancreF2',0,-E+1.1,sh)}
  lit('ancre',0,-E,sh)}
/* cuite : chaque ton est tracé une fois dans la pose, puis empilé */
function cuireSol(){const S0=CINE_A.sol;return bake('ancreSol',SOLA.boite,(c,L)=>{const T={},b=SOLA.boite;couchee(c,S0.r,S0.s,S0.q,1,.4,(key,tf,p)=>{const id=key+(p?1:0);let e=T[id];
    if(!e){e=T[id]=D.mk(c.canvas.width,c.canvas.height);const x=e.getContext('2d'),K=c.canvas.width/b[2];x.setTransform(K,0,0,K,-b[0]*K,-b[1]*K);x.lineJoin='round';x.lineCap='round';tf(x);ancreP(x,L);if(SOLP[key]){x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=SOLP[key];x.fillRect(0,0,e.width,e.height)}}
    c.drawImage(e,b[0],b[1],b[2],b[3])});for(const i in T)T[i].width=T[i].height=0})}
function place(p,v){mem0();const c=ctx,S0=CINE_A.sol;c.save();c.translate(p.x,p.y);
  if(p.k===0){c.rotate((p.r-S0.r)*S0.q);im(c,cuireSol())}
  else{c.imageSmoothingQuality='high';couchee(c,p.r,p.s,p.q,v,1.3,(key,tf)=>{tf(c);put(c,key)})}
  c.restore()}
function held(x,y,a){mem0();const c=ctx;c.save();c.translate(x,y);c.rotate(a-BACK_DIR+PHI);put2(c,'ancre',a-BACK_DIR+PHI);c.restore()}
/* gestes en cours, lus dans les menaces du jeu : jet et traction du harpon, coup, cri, glas (dessin seul) */
function gestes(A){const G={jet:0,tire:0,stomp:(A.stomp||0)/46,coup:-1,roar:0,glas:0,batt:0,mou:0};
  const hp=S.threats.find(t=>t.k==='hpOut'&&gt>=t.t0&&gt<=t.ret+.05);
  if(hp){const w=hp.ti-.38;G.jet=clamp((gt-w)/.12,0,1)*(1-clamp((gt-hp.rc+.15)/.15,0,1));G.tire=clamp((gt-hp.rc+.12)/.14,0,1)*(1-clamp((gt-hp.p1)/.35,0,1));G.mou=gt>hp.ti&&gt<hp.rc-.1?1:0}
  const cb=comboAct();if(cb)for(const ti of cb.tis)if(gt>=ti)G.coup=gt-ti;
  for(const t of S.threats){if(t.k==='wave'&&gt>=t.tl&&gt<t.tl+1)G.coup=gt-t.tl;
    if(t.k==='toll'&&gt>=t.tw-.5&&gt<t.tw+1){const d=gt-t.tw;G.glas=d<0?-.3*sin(PI/2*(1+d/.5)):-.3*cos(d*9)*Math.exp(-d*3)}}
  if(gt<S.roarT+S.roarD&&gt>=S.roarT){const u=(gt-S.roarT)/S.roarD;G.roar=min(1,u*5)*min(1,(1-u)*4)}
  return G}
return{cuire,gestes,o:{cloche,vol,disque,rivet,prof,BR,BL,LUM,GLY},draw:entree,CROWN,place,held,PIECES,put,put2,memo:mem0,PHI,q:null}})();
