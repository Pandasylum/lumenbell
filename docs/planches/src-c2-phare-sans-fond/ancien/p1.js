/* ---------- l'Ancien de Rouille, redessiné (refonte de la DA, 21 déc. 2026) ----------
   Même interface que l'ancien dessin (draw, CROWN, place, bodyPose, held, SPR). Repère : x = 0 au centre du corps, y = 0 au sol, il regarde vers la gauche.
   2.5D dessiné à la main : cloches galbées dont les détails tournent autour de l'axe, bras, doigts et jambes articulés, chaînes, cape et algues qui pendent.
   Un mécanisme : il ne respire pas, il avance cran par cran. Tout est cuit une fois en pièces, puis placé (aucun calque plein, aucun flou par image). */
const AN16=(()=>{
const PI=Math.PI,TAU=PI*2,D=LB.da,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max,hyp=Math.hypot,at2=Math.atan2;
const rn=D.rn,PM=new Map(),P=d=>{let p=PM.get(d);if(!p)PM.set(d,p=new Path2D(d));return p};
const cl=v=>v<0?0:v>1?1:v,sm=v=>{v=cl(v);return v*v*(3-2*v)},ad=(a,b)=>{let d=(a-b)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return d};
/* ---- tons : du plus sombre au plus clair ; près, loin, fer ---- */
const BR=['#1b0e19','#391c28','#673131','#9b4d3a','#cf835a','#f8cda2'],BL=['#140c18','#25152a','#42242f','#643637','#8c5447','#c4927a'],FE=['#130f1b','#272138','#423a52','#675e76','#9c92a6','#ddd3dd'];
const VG=['#234f4c','#3f8175','#79bfa9'],FROID='#a6e6d2',ENCRE='#160a16',TQ='#6ff0ff';
const LUM=[-.74,-.67];
/* ---- cuisson des pièces ---- */
const SPR={on:true,m:new Map(),k:1.6};
const lg=D.lg;
function crop(e,x,bx,by,K){const W=e.width,H=e.height,d=new Uint32Array(x.getImageData(0,0,W,H).data.buffer);let x0=W,y0=H,x1=-1,y1=-1;
  for(let y=0;y<H;y++){const r=y*W;let a=-1,b=-1;for(let i=0;i<W;i++)if(d[r+i]>>>24){a=i;break}if(a<0)continue;for(let i=W-1;i>=a;i--)if(d[r+i]>>>24){b=i;break}
    if(a<x0)x0=a;if(b>x1)x1=b;if(y<y0)y0=y;y1=y}
  if(x1<0)return{e:null};const o=D.mk(x1-x0+3,y1-y0+3);o.getContext('2d').drawImage(e,1-x0,1-y0);return{e:o,x:bx+(x0-1)/K,y:by+(y0-1)/K,w:o.width/K,h:o.height/K}}
/* bake(clé, boîte, fn(c, lumière)) : une pièce dans son repère */
function bake(key,B,fn,l,k){let s=SPR.m.get(key);if(s)return s;const K=k||SPR.k,e=D.mk(Math.ceil(B[2]*K),Math.ceil(B[3]*K)),x=e.getContext('2d',{willReadFrequently:true});x.setTransform(K,0,0,K,-B[0]*K,-B[1]*K);x.lineJoin='round';x.lineCap='round';fn(x,l||LUM);x.setTransform(1,0,0,1,0,0);s=crop(e,x,B[0],B[1],K);e.width=e.height=0;SPR.m.set(key,s);return s}
let HOT=0;
const im=(c,s)=>{if(!s.e)return;c.drawImage(s.e,s.x,s.y,s.w,s.h);if(HOT>0){const o=c.globalCompositeOperation,a=c.globalAlpha;c.globalCompositeOperation='lighter';c.globalAlpha=a*HOT;c.drawImage(s.e,s.x,s.y,s.w,s.h);c.globalCompositeOperation=o;c.globalAlpha=a}};
const put=(c,key,k)=>{const q=PIECES[key];im(c,bake(key,q[0],q[1],null,k))};
/* pièce qui tourne beaucoup : deux éclairages cuits (lumière d'un côté, de l'autre), fondus selon l'angle : la lumière, elle, ne tourne pas */
const put2=(c,key,an)=>{const q=PIECES[key],w=sm(.5-.5*cos(an));if(w<.97)im(c,bake(key,q[0],q[1],LUM));if(w>.03){const a=c.globalAlpha;c.globalAlpha=a*w;im(c,bake(key+'*',q[0],q[1],[-LUM[0],-LUM[1]]));c.globalAlpha=a}};
const tr=(c,d,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.stroke(typeof d==='string'?P(d):d)};
/* ---- rendu de la Voix : de grands pans en dégradé, des plis d'ombre francs, un fil de lumière sur les arêtes ; ni contour noir, ni grain ---- */
const LUNE='166,227,204',CHAUD='255,222,188';
const dec=(p,x,y)=>{const q=new Path2D();q.rect(-900,-900,1800,1800);q.addPath(p,{a:1,b:0,c:0,d:1,e:x,f:y});return q};
/* volume : dégradé dans l'axe de la lumière, un pan clair, deux pans d'ombre découpés net, arête chaude côté lanterne, froide côté lune */
/* boîte d'un tracé, H et V compris (D.bornes les ignore : boîte vide, dégradé nul, rien de peint) */
const bornes=d=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,X=0,Y=0;const pt=()=>{x0=min(x0,X);x1=Math.max(x1,X);y0=min(y0,Y);y1=Math.max(y1,Y)};for(const m of d.matchAll(/([MLCQHVA])([^MLCQHVAZ]*)/g)){const n=(m[2].match(/-?\d*\.?\d+/g)||[]).map(Number);if(m[1]==='H'){X=n[n.length-1];pt()}else if(m[1]==='V'){Y=n[n.length-1];pt()}else if(m[1]==='A'){X=n[5];Y=n[6];pt()}else for(let i=0;i+1<n.length;i+=2){X=n[i];Y=n[i+1];pt()}}return[x0,y0,x1-x0,y1-y0]};
function vol(c,d,T,L,o){o=o||{};const p=typeof d==='string'?P(d):d,b=o.b||bornes(d),m=o.m||min(b[2],b[3]),cx=b[0]+b[2]/2,cy=b[1]+b[3]/2,e=(abs(L[0])*b[2]+abs(L[1])*b[3])/2;
  if(o.ct!==0){c.globalAlpha=.6;tr(c,p,ENCRE,1.8);c.globalAlpha=1}
  c.save();c.clip(p);const g=c.createLinearGradient(cx+L[0]*e,cy+L[1]*e,cx-L[0]*e,cy-L[1]*e);g.addColorStop(0,T[4]);g.addColorStop(.3,T[3]);g.addColorStop(.72,T[2]);g.addColorStop(1,T[1]);c.fillStyle=g;c.fillRect(b[0]-40,b[1]-40,b[2]+80,b[3]+80);
  const pan=(k,col,al)=>{c.globalAlpha=al;c.fillStyle=col;c.fill(dec(p,L[0]*k*m,L[1]*k*m),'evenodd')};
  pan(.44,T[1],.62);pan(.2,T[0],.7);if(m>9)pan(-.13,T[4],.6);c.globalAlpha=1;
  c.save();c.translate(L[0]*.9,L[1]*.9);tr(c,p,`rgba(${LUNE},.4)`,1.4);c.restore();
  c.save();c.translate(-L[0]*.7,-L[1]*.7);c.globalAlpha=.72;tr(c,p,T[5],o.hl||1.2);c.restore();c.restore();return p}
const rivet=(c,x,y,r,T)=>{T=T||BR;c.fillStyle='rgba(20,8,20,.62)';c.beginPath();c.arc(x+.5,y+.8,r+.5,0,TAU);c.fill();c.fillStyle=T[3];c.beginPath();c.arc(x,y,r*.92,0,TAU);c.fill();c.fillStyle=T[5];c.beginPath();c.ellipse(x-r*.3,y-r*.36,r*.42,r*.3,-.7,0,TAU);c.fill()};
/* jointure : un pli d'ombre, un fil clair dessous */
const joint=(c,d,w)=>{tr(c,d,'rgba(20,8,20,.62)',(w||2.4)*.75);c.save();c.translate(.4,1.3);tr(c,d,`rgba(${CHAUD},.38)`,.8);c.restore()};
/* patine : coulures de vert-de-gris et de rouille qui partent d'un bord */
function coulure(c,x,y,h,w,col,al){c.save();c.globalAlpha*=al==null?.7:al;const n=parseInt(col.slice(1),16),k=(n>>16)+','+(n>>8&255)+','+(n&255);c.fillStyle=lg(c,0,y,0,y+h,[[0,`rgba(${k},1)`],[.55,`rgba(${k},.8)`],[1,`rgba(${k},0)`]]);c.beginPath();c.moveTo(x-w,y);c.bezierCurveTo(x-w*.8,y+h*.4,x-w*.25,y+h*.6,x,y+h);c.bezierCurveTo(x+w*.25,y+h*.55,x+w*.8,y+h*.35,x+w,y);c.closePath();c.fill();c.restore()}
function bernique(c,x,y,s,r){c.fillStyle='rgba(8,3,8,.6)';c.beginPath();c.ellipse(x+.8,y+s*.55,s*1.15,s*.45,0,0,TAU);c.fill();c.fillStyle='#8f8a7a';c.beginPath();c.moveTo(x-s,y+s*.5);c.lineTo(x-s*.42,y-s*.7);c.lineTo(x+s*.42,y-s*.7);c.lineTo(x+s,y+s*.5);c.closePath();c.fill();c.fillStyle='#c9c4ae';c.beginPath();c.moveTo(x-s,y+s*.5);c.lineTo(x-s*.42,y-s*.7);c.lineTo(x-s*.1,y-s*.7);c.lineTo(x-s*.3,y+s*.5);c.closePath();c.fill();c.fillStyle='#17110f';c.beginPath();c.ellipse(x,y-s*.68,s*.4,s*.2,0,0,TAU);c.fill()}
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
  if(B.creux!==0){const e=arc(1,-H,H).reverse(),fond=VX?e:arc(1-1.35*(B.dent||0),-H,H).reverse();c.lineWidth=1.4;c.strokeStyle='rgba(22,10,22,.6)';c.beginPath();back.concat(e).forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.stroke();poly(back.concat(fond),B.dedans||'#0a0509');if(B.creuxFn&&!VX){c.save();c.beginPath();back.concat(fond).forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.clip();B.creuxFn(c,B,0);c.restore()}else
    if(B.lueur){c.save();c.beginPath();back.concat(e).forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.clip();const g=c.createRadialGradient(B.lueur[1],B.y1-4,2,B.lueur[1],B.y1,B.R*B.lueur[2]);g.addColorStop(0,`rgba(${B.lueur[0]},${B.lueur[3]})`);g.addColorStop(1,`rgba(${B.lueur[0]},0)`);c.fillStyle=g;c.fillRect(-B.R,B.y1-60,2*B.R,120);c.restore()}
    c.strokeStyle=B.bordCreux||'rgba(120,210,190,.35)';c.lineWidth=1.4;c.beginPath();back.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()}
  /* silhouette : flancs, puis lèvre ébréchée */
  const D_=dentsDe(B),S=[];for(let i=0;i<=16;i++)S.push(sur(B,-H,i/16));const lip=D_.map(([a,d])=>sur(B,a,1+d));const Sr=[];for(let i=16;i>=0;i--)Sr.push(sur(B,H,i/16));
  const sil=S.concat(lip,Sr),dome=[];for(let i=0;i<=14;i++){const a=H+PI*i/14;const q=sur(B,a,.02);dome.push([q[0],q[1]])}
  const p=new Path2D();sil.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath();c.globalAlpha=.6;c.strokeStyle=ENCRE;c.lineWidth=1.8;c.stroke(p);c.globalAlpha=1;
  const y0=B.y0-cE(B,.3),hh=B.y1-y0,Y=st=>lg(c,0,y0,0,B.y1+4,st),box=()=>c.fillRect(-B.R-9,B.y0-B.R,2*B.R+18,B.y1-B.y0+2*B.R);
  c.save();c.clip(p);c.fillStyle=Y([[0,T[3]],[.45,T[2]],[1,T[1]]]);box();
  /* pans du métal, comme les plis de la robe : chacun file du haut vers la lèvre, dégradé de haut en bas, bord net */
  const G={vif:Y([[0,T[5]],[.3,T[4]],[.8,T[3]],[1,T[2]]]),clair:Y([[0,T[4]],[.45,T[3]],[1,T[2]]]),omb:Y([[0,T[2]],[.5,T[1]],[1,T[0]]]),nuit:Y([[0,T[1]],[.45,T[0]],[1,T[0]]])};
  const pan=(a,b,k,al,w0)=>{const A=[],Z=[],m=(a+b)/2,h=(b-a)/2;for(let i=0;i<=16;i++){const v=i/16*1.1,w=h*(w0==null?1:w0+(1-w0)*Math.pow(v/1.1,.8));A.push(sur(B,m-w,v));Z.push(sur(B,m+w,v))}c.globalAlpha=al==null?1:al;poly(A.concat(Z.reverse()),G[k]);c.globalAlpha=1};
  const j_=(r()-.5)*.12;pan(-H,-1.3,'omb',.7);pan(-1.3,-.12+j_,'clair',.92);pan(-1.0,-.52+j_,'vif',.9,.25);pan(.34+j_,H,'omb',.92);pan(.8+j_,1.4,'nuit',.8,.45);
  /* fil clair sur trois arêtes */
  const fil=(a,col,w,v0,v1)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(let i=0;i<=12;i++){const q=sur(B,a,v0+(v1-v0)*i/12);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}c.stroke()};
  fil(-.12+j_,`rgba(${CHAUD},.3)`,.8,.1,1);
  /* ombre portée du dessus */
  if(B.ao){c.fillStyle=lg(c,0,cY(B,B.ao[0]),0,cY(B,B.ao[1]),[[0,'rgba(16,6,18,.86)'],[.55,'rgba(16,6,18,.45)'],[1,'rgba(16,6,18,0)']]);box()}
  /* rouille et vert-de-gris : peu de langues, larges, qui coulent des cordons */
  for(const v of (B.cordons||[]).concat(B.ao?[]:[.05])){for(let i=0;i<3;i++){const a=-1.1+2.1*(i+.15+.7*r())/3,q=sur(B,a,v),k=cos(a),u=(i+(v>.5?1:0))%3===1;coulure(c,q[0],q[1],(.3+.34*r())*(B.y1-B.y0),(u?.035:.05)*B.R*(1+.8*r())*k,u?VG[a<-.2?1:0]:a<.3?'#c2643f':'#5f2a2a',u?.5:.42)}}
  /* cordons : un bourrelet clair d'un côté, éteint de l'autre */
  const L=(vv,col,w,a,b)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();arc(vv,a,b).forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()},u1=1/(B.y1-B.y0),HG=(a,b,d,e)=>lg(c,-B.R,0,B.R,0,[[0,a],[.3,b],[.62,d],[1,e]]);
  for(const v of B.cordons||[]){L(v+3*u1,'rgba(20,8,20,.55)',2.6,-H,H);L(v,HG(T[3],T[4],T[2],T[1]),4.4,-H,H);L(v-1.9*u1,HG(T[4],T[5],T[3],`rgba(${LUNE},.7)`),1,-H,H)}
  /* lèvre épaisse */
  {const e=D_.map(([a,d])=>[a,1+d]),tl=(dy,col,w)=>{c.lineWidth=w;c.strokeStyle=col;c.beginPath();e.forEach(([a,v],i)=>{const q=sur(B,a,v);i?c.lineTo(q[0],q[1]-dy):c.moveTo(q[0],q[1]-dy)});c.stroke()};tl(2.4,HG(T[3],T[4],T[2],T[1]),5);tl(5.4,'rgba(20,8,20,.4)',1.2);tl(.7,HG(T[4],T[5],T[4],`rgba(${LUNE},.9)`),1.3)}
  /* arêtes : lanterne à gauche, lune à droite */
  const edge=(sd,col,w,k)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(let i=0;i<=16;i++){const q=sur(B,sd*(H-.02),i/16);i?c.lineTo(q[0]-sd*k,q[1]):c.moveTo(q[0]-sd*k,q[1])}c.stroke()};
  edge(-1,`rgba(${CHAUD},.42)`,1.3,.6);edge(1,`rgba(${LUNE},.9)`,1.8,.8);
  if(B.plus)B.plus(c,B,r,sur);c.restore();return p}
/* détail posé sur la surface qui tourne : (c, cloche, angle, hauteur, fn dans le repère du détail) */
function pose(c,B,a,v,f){a=ad(a,0);const k=cos(a);if(k<.12)return;const q=sur(B,a,v),sl=cE(B,v)*sin(a)/(cR(B,v)*k);c.save();c.translate(q[0],q[1]);c.transform(k,sl*k,0,1,0,0);const o=c.globalAlpha;if(k<.32)c.globalAlpha=o*(k-.12)/.2;f(k,a);c.restore()}
/* ---- les pièces ---- */
const SK={R:115,y0:-164,y1:-98,e0:.13,e1:.12,seed:11,T:BR,dent:.13,nd:24,cordons:[.82],ao:[.42,.74],creux:0};
const WA={R:107,y0:-190,y1:-126,e0:.16,e1:.15,seed:19,T:BR,dent:.12,nd:22,cordons:[.8],ao:[.42,.72],creux:0};
const CH={R:101,y0:-288,y1:-152,e0:.3,e1:.19,seed:27,T:BR,dent:.06,nd:20,cordons:[.3,.9],vg:6,creux:0};
const HD={R:60,y0:-84,y1:4,e0:.34,e1:.3,seed:35,T:['#20101b','#45222b','#7a3b34','#b25f42','#e39a68','#ffdcb0'],dent:.09,nd:16,cordons:[.32,.8],vg:5,dedans:'#1a0c0a',bordCreux:'rgba(255,200,130,.75)',lueur:['255,196,110',-6,1,.95]};
/* dedans de la cloche de tête, vu d'en dessous : la paroi de bronze remonte vers la couronne, seize pans de réflecteur, une lentille d'ambre en gradins sertie de fer, et l'œillet du battant. lit : 0 éteinte, 1 la lumière seule (posée par-dessus) */
let VX=0;/* 1 : l'ancien dessin de la tête, gardé pour comparer dans la planche */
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
const HOLE='M-37 -40L-24 -31L-13 -46L1 -34L16 -45L24 -26L41 -18L31 -1L40 18L22 22L14 42L-3 28L-19 39L-26 16L-42 8L-30 -8Z';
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
  tr(c,'M314 0C308 -42 286 -96 236 -140M314 0C308 42 286 96 236 140','rgba(20,8,20,.6)',2.4);tr(c,'M317 0C311 -43 289 -98 239 -142M317 0C311 43 289 98 239 142','rgba(243,185,133,.4)',1.1);
  /* pattes : fers de lance à barbe */
  for(const s of[-1,1]){const q=(x,y)=>x+' '+y*s;vol(c,`M${q(134,-222)}L${q(176,-150)}L${q(192,-164)}L${q(206,-140)}L${q(214,-172)}L${q(236,-176)}L${q(212,-196)}L${q(222,-214)}L${q(186,-206)}Z`,BR,L,{m:44,ct:3.4});
    tr(c,`M${q(140,-218)}L${q(206,-176)}`,'rgba(20,8,20,.7)',2.2);tr(c,`M${q(140,-216)}L${q(208,-173)}`,'rgba(255,214,168,.6)',1.1)}
  /* diamant et verge à pans */
  vol(c,'M344 0L312 -20L282 -17L282 17L312 20Z',BR,L,{ct:3.2});
  vol(c,'M-72 -8L286 -11.5L286 11.5L-72 8Z',BR,L,{m:23,ct:3.4});tr(c,'M-66 -2.6L282 -3.6','rgba(20,8,20,.45)',1.6);tr(c,'M-66 -4L282 -5.4','rgba(255,206,158,.5)',1.1);
  /* frettes */
  for(const x of[-58,20,64,214,262]){vol(c,`M${x} -13H${x+12}V13H${x}Z`,FE,L,{ct:2.8});rivet(c,x+6,-6,1.8,FE);rivet(c,x+6,6,1.8,FE)}
  /* jas */
  vol(c,'M-46 -56L-28 -56L-25 0L-28 56L-46 56L-49 0Z',FE,L,{m:22,ct:3.4});for(const s of[-1,1]){c.save();c.translate(-37,s*60);vol(c,'M-13 0A13 13 0 1 0 13 0A13 13 0 1 0 -13 0Z',BR,L,{b:[-13,-13,26,26]});c.restore()}joint(c,'M-49 -14H-26M-49 14H-26',2);
  /* cordage rompu, coquillages, algue morte */
  for(let i=0;i<7;i++){const x=88+i*8;tr(c,`M${x} -13Q${x+9} 0 ${x+3} 13`,ENCRE,6.4);tr(c,`M${x} -12Q${x+9} 0 ${x+3} 12`,'#6f6248',5);tr(c,`M${x-.6} -10Q${x+6} -4 ${x+5} 1`,'#a8997a',1.5)}
  berniques(c,288,-34,18,30,4,61);
  const r=rn(9);for(let i=0;i<13;i++){const s=i%2?1:-1,u=r(),x=300-90*u*u-6,y=s*(20+u*140);c.fillStyle=VG[i%3];c.globalAlpha=.5;c.beginPath();c.ellipse(x,y,3+r()*5,2+r()*3,s*.9,0,TAU);c.fill()}c.globalAlpha=1};
const harponP=(c,L)=>{   /* origine à la prise, pointe vers +x */
  vol(c,'M-100 -4L92 -5L92 5L-100 4Z',['#1a1014','#33201c','#563526','#7d5236','#ab7a50','#e6bd8c'],L,{m:10,ct:3});
  for(let i=0;i<6;i++){const x=-70+i*9;tr(c,`M${x} -5.4L${x+6} 5.4`,'#2a1a16',3.4);tr(c,`M${x} -5L${x+5.4} 5`,'#8a7a5e',1.7)}
  c.save();c.translate(-108,0);c.strokeStyle=ENCRE;c.lineWidth=5.4;c.beginPath();c.arc(0,0,9,0,TAU);c.stroke();c.strokeStyle=FE[3];c.lineWidth=4;c.stroke();c.strokeStyle=FE[5];c.lineWidth=1.2;const la=at2(L[1],L[0]);c.beginPath();c.arc(0,0,10,la-.9,la+.9);c.stroke();c.restore();
  vol(c,'M74 -8L104 -6L104 6L74 8Z',FE,L,{ct:3});rivet(c,82,0,2,FE);
  vol(c,'M150 0L112 -13L100 -6L84 -25L78 -23L90 -4L90 4L78 20L84 23L100 6L112 13Z',['#1a1216','#3a2a2c','#6a4a42','#a57a64','#dcb396','#fff0d8'],L,{m:22,ct:3.2});
  tr(c,'M147 0L98 0','rgba(20,8,20,.6)',1.8);tr(c,'M147 -.8L98 -1.8','rgba(255,240,216,.7)',1);coulure(c,96,2,9,2.4,'#d8743a',.6)};
const gantelet=(c,L,T,s)=>{   /* avant-bras : coude en 0, main vers +y */
  c.save();c.scale(s,1);
  vol(c,'M-13 6H13V40H-13Z',FE,L,{ct:3});
  vol(c,'M-17 18C-18 42 -25 60 -34 80Q0 92 34 80C25 60 18 42 17 18Q0 10 -17 18Z',T,L,{m:52,ct:3.4});
  joint(c,'M-20 38Q0 46 20 38M-27 60Q0 70 27 60');for(const x of[-14,0,14])rivet(c,x,31+abs(x)*-.1,2.4,T);
  coulure(c,-15,61,18,3,VG[2],.55);coulure(c,8,40,20,3.4,VG[0],.8);coulure(c,-4,64,14,2,'#d8743a',.5);
  /* bourrelet du poignet */
  vol(c,'M-38 76Q0 92 38 76L40 90Q0 107 -40 90Z',T,L,{m:22,ct:3.4});for(const[x,y]of[[-29,88],[-11,93.6],[10,93.8],[29,88.6]])rivet(c,x,y,2.8,T);
  c.restore();disque(c,s*21,T,L)};
const manche=(c,L,T,l,s)=>{c.save();c.scale(s,1);piston(c,10,2,l-4,13,L);piston(c,-9,2,l-4,13,L);vol(c,`M-23 -10C-29 8 -25 ${l*.4} -18 ${l*.62}Q0 ${l*.74} 18 ${l*.62}C25 ${l*.4} 28 8 22 -10Z`,T,L,{m:42,ct:3.2});joint(c,`M-24 ${l*.4}Q0 ${l*.52} 24 ${l*.4}`);rivet(c,-14,l*.3,2.6,T);rivet(c,0,l*.34,2.6,T);rivet(c,14,l*.3,2.6,T);coulure(c,-6,l*.42,14,3,VG[1],.6);c.restore()};
const paume=(c,L,T)=>{vol(c,'M-23 -20Q0 -28 23 -20L25 4Q14 14 0 13Q-14 14 -25 4Z',T,L,{ct:3.2});joint(c,'M-20 -9Q0 -15 20 -9',2);rivet(c,-10,0,2.2,T);rivet(c,9,0,2.2,T)};
/* poing refermé sur une hampe : x le long de la hampe */
const poing=(c,L,T)=>{[[-17,0],[0,1.5],[17,0]].forEach(([x,y],i)=>{vol(c,`M${x-8} ${-18+y}Q${x} ${-25+y} ${x+8} ${-18+y}L${x+8.6} ${-2+y}L${x+7.4} ${14+y}Q${x} ${21+y} ${x-7.4} ${14+y}L${x-8.6} ${-2+y}Z`,T,L,{m:17,ct:3.2});joint(c,`M${x-8} ${-2+y}Q${x} ${-6+y} ${x+8} ${-2+y}`,1.8);rivet(c,x,-13+y,1.9,T)});
  vol(c,'M-27 8Q-34 22 -20 27L6 27Q14 23 8 17L-12 15Z',T,L,{m:14,ct:3})};
const PIECES={
  jupeD:[[-125,-140,250,80],c=>{const e=.86*cE(SK,1);c.fillStyle=lg(c,0,SK.y1-cE(SK,1),0,SK.y1+e,[[0,'#07040c'],[.6,'#0f0a18'],[1,'#1b1426']]);c.beginPath();c.ellipse(0,SK.y1,SK.R-.5,cE(SK,1),0,PI,TAU);c.ellipse(0,SK.y1,SK.R-.5,e,0,0,PI);c.fill();
    c.save();c.clip();const g=c.createRadialGradient(-14,SK.y1-6,2,-14,SK.y1-4,78);g.addColorStop(0,'rgba(90,225,255,.34)');g.addColorStop(1,'rgba(90,225,255,0)');c.fillStyle=g;c.fillRect(-120,-140,240,80);c.restore();c.strokeStyle=`rgba(${LUNE},.5)`;c.lineWidth=1.3;c.beginPath();c.ellipse(0,SK.y1,SK.R-1,e-.6,0,.02,PI-.02);c.stroke()}],
  /* l'ombre de la cloche sur le haut des jambes, à l'intérieur de l'ouverture seulement */
  jupeO:[[-125,-140,250,80],c=>{const e=.86*cE(SK,1);c.beginPath();c.ellipse(0,SK.y1,SK.R-1,cE(SK,1)+6,0,PI,TAU);c.ellipse(0,SK.y1,SK.R-1,e,0,0,PI);c.fillStyle=lg(c,0,SK.y1-cE(SK,1),0,SK.y1+e,[[0,'rgba(9,5,15,.95)'],[.5,'rgba(9,5,15,.72)'],[1,'rgba(9,5,15,0)']]);c.fill()}],
  jupe:[[-125,-180,250,110],c=>cloche(c,SK)],taille:[[-115,-210,230,110],c=>cloche(c,WA)],
  buste:[[-110,-325,220,200],c=>cloche(c,Object.assign({plus:(c,B,r,S)=>{/* ombre de la tête et des épaules */const g=c.createRadialGradient(-36,-240,14,-36,-240,78);g.addColorStop(0,'rgba(18,7,20,.6)');g.addColorStop(.6,'rgba(18,7,20,.3)');g.addColorStop(1,'rgba(18,7,20,0)');c.fillStyle=g;c.fillRect(-120,-330,200,190);
      const h=c.createRadialGradient(92,-222,10,92,-222,58);h.addColorStop(0,'rgba(18,7,20,.75)');h.addColorStop(1,'rgba(18,7,20,0)');c.fillStyle=h;c.fillRect(20,-300,90,150)}},CH))],
  trou:[[-70,-70,140,140],c=>{const p=P(HOLE);
    /* tôle arrachée : pétales retournés */
    vol(c,'M-37 -40L-24 -31L-13 -46L1 -34L16 -45L24 -26L41 -18L31 -1L40 18L22 22L14 42L-3 28L-19 39L-26 16L-42 8L-30 -8Z',BR,LUM,{});
    tr(c,p,BR[1],13);tr(c,p,BR[3],8);c.save();c.translate(-1.6,-1.8);tr(c,p,BR[4],2.4);c.restore();c.save();c.translate(1.4,1.6);tr(c,p,ENCRE,3);c.restore();
    c.save();c.clip(p);c.fillStyle='#06222e';c.fillRect(-60,-60,120,120);const g=c.createRadialGradient(-2,0,3,-2,0,50);g.addColorStop(0,'#f4ffff');g.addColorStop(.26,'#a4f6ff');g.addColorStop(.52,'#35c3e2');g.addColorStop(.8,'#0f6d90');g.addColorStop(1,'#06303f');c.fillStyle=g;c.fillRect(-60,-60,120,120);
    tr(c,'M-2 0Q-24 8 -32 34M-2 0Q14 14 14 44M-2 0Q22 -10 34 -26M-2 0Q-18 -20 -20 -44','rgba(226,254,255,.5)',2);c.restore();
    c.save();c.clip(p);c.save();c.translate(3,4);tr(c,p,'rgba(2,14,22,.8)',9);c.restore();c.restore();tr(c,p,'#c9fbff',1.6)}],
  roue:[[-36,-36,72,72],c=>{c.fillStyle='rgba(4,26,38,.88)';const p=new Path2D(GEAR);p.arc(0,0,17,0,TAU);c.fill(p,'evenodd');tr(c,GEAR,'rgba(150,244,255,.55)',1.1);c.lineWidth=5;c.strokeStyle='rgba(4,26,38,.88)';for(let i=0;i<5;i++){const a=i/5*TAU;c.beginPath();c.moveTo(0,0);c.lineTo(cos(a)*19,sin(a)*19);c.stroke()}c.fillStyle='rgba(4,26,38,.95)';c.beginPath();c.arc(0,0,6,0,TAU);c.fill();c.fillStyle='#d6fcff';c.beginPath();c.arc(0,0,2.2,0,TAU);c.fill()}],
  barreaux:[[-60,-66,120,132],c=>{['M-27 -44Q-36 -2 -24 44','M-4 -48Q-11 -4 -2 46','M19 -46Q12 -2 23 40'].forEach((d,i)=>{tr(c,d,ENCRE,7.6);tr(c,d,BR[1],6.4);c.save();c.translate(-1.6,0);tr(c,d,'rgba(130,240,255,.75)',1.3);c.restore();c.save();c.translate(1.9,0);tr(c,d,'rgba(120,236,255,.45)',1);c.restore()});for(const[x,y]of[[-28,-43],[-5,-46],[19,-44],[-24,42],[-2,44],[22,39]])rivet(c,x,y,3.4)}],
  teteA:[[-90,-130,180,170],c=>{c.rotate(-.3);
    c.save();c.translate(0,-88);c.strokeStyle=ENCRE;c.lineWidth=9.6;c.beginPath();c.arc(0,-4,14,PI*.86,PI*2.14);c.stroke();c.strokeStyle=HD.T[2];c.lineWidth=8;c.stroke();c.strokeStyle=HD.T[4];c.lineWidth=2.6;c.beginPath();c.arc(-1,-5,15.6,PI*.95,PI*1.6);c.stroke();c.strokeStyle=FROID;c.lineWidth=1.8;c.beginPath();c.arc(0,-4,17,PI*1.65,PI*2.1);c.stroke();c.restore();
    cloche(c,HD);
    /* fêlure de la cloche du Phare */
    tr(c,'M20 -76L27 -62L19 -50L31 -34L24 -24',ENCRE,3.4);tr(c,'M21.6 -75L28.6 -62L20.8 -50L32.6 -34','rgba(255,207,151,.5)',1)}],
  teteA0:[[-90,-130,180,170],(c,L)=>{VX=1;try{PIECES.teteA[1](c,L)}finally{VX=0}}],
  lampe:[[-70,-40,140,80],c=>{c.rotate(-.3);const H=PI/2,q=[];for(const[a,d]of dentsDe(HD))q.push(sur(HD,a,1+d));for(let i=0;i<=26;i++){const a=H-PI*i/26;q.push([HD.R*sin(a),HD.y1+cE(HD,1)*cos(a)*.86])}c.beginPath();for(const z of q)c.lineTo(z[0],z[1]);c.closePath();c.clip();LAMPE(c,HD,1)}],
  lampe0:[[-70,-40,140,80],c=>{c.rotate(-.3);const p=P('M-42 3Q-10 -15 34 -3Q22 13 -6 15Q-32 13 -42 3Z');const g=c.createRadialGradient(-8,3,1,-8,3,40);g.addColorStop(0,'#fffbe6');g.addColorStop(.35,'#ffdf9a');g.addColorStop(.75,'#f0963c');g.addColorStop(1,'rgba(150,60,20,0)');c.fillStyle=g;c.fill(p)}],
  /* le battant : tige de fer dans son œillet, bourrelet, poire ébréchée ; la lampe le cerne d'or */
  battant:[[-30,-20,60,80],(c,L)=>{c.strokeStyle=ENCRE;c.lineWidth=4.6;c.beginPath();c.ellipse(0,-7,4.4,3.4,0,0,TAU);c.stroke();c.strokeStyle=FE[3];c.lineWidth=2.6;c.stroke();vol(c,'M-2.4 -5L2.4 -5L3.4 14L-3.4 14Z',FE,L,{ct:2.4});vol(c,'M-5.6 11Q0 8.6 5.6 11L5.4 15.4Q0 17.6 -5.4 15.4Z',FE,L,{ct:2.4});vol(c,'M-5 15Q-12.5 22 -11.5 28.5Q-9.5 35 -3.4 35.6L-2.4 41L2.6 41L3.8 35.4Q9.4 34.4 11 28L6.6 26L10 22.4Q8.4 18.4 5 15Q0 17 -5 15Z',FE,L,{ct:2.6});tr(c,'M-10.4 27Q-9.6 21.4 -4.6 17','rgba(255,196,110,.85)',1.4);tr(c,'M-8.6 31Q-6 33.8 -2.6 34.2','rgba(255,196,110,.5)',1)}],
  battant0:[[-30,-20,60,80],(c,L)=>{tr(c,'M0 -8L0 16',ENCRE,5.8);tr(c,'M0 -8L0 16',FE[2],4.6);vol(c,'M-9 12L-5 20L-14 24L-5 29L-4 40L1 31L11 35L6 26L13 20L5 19L4 11Z',FE,L,{ct:3})}],
  levre:[[-90,-60,180,110],c=>{/* devant de la lèvre : berniques, coulures (passe devant la lampe) */c.rotate(-.3);berniques(c,34,-14,24,12,3,23)}],
  epN:[[-80,-100,160,140],c=>{tr(c,'M-10 -62a10 11 0 0 1 20 0',ENCRE,7.8);tr(c,'M-10 -62a10 11 0 0 1 20 0',BR[2],6.4);tr(c,'M-10 -64a10 11 0 0 1 9 -9',BR[4],2);cloche(c,EN);berniques(c,14,-52,20,9,3,41)}],
  epL:[[-80,-100,160,140],c=>{tr(c,'M-10 -62a10 11 0 0 1 20 0',ENCRE,7.8);tr(c,'M-10 -62a10 11 0 0 1 20 0',BL[2],6.4);cloche(c,EL)}],
  hautN:[[-50,-40,100,130],(c,L)=>manche(c,L,BR,62,1)],basN:[[-60,-40,120,170],(c,L)=>gantelet(c,L,BR,1)],
  hautL:[[-50,-40,100,140],(c,L)=>manche(c,L,BL,78,.86)],basL:[[-60,-40,120,170],(c,L)=>{c.scale(1,.78);gantelet(c,L,BL,.78)}],
  paumeN:[[-40,-40,80,70],(c,L)=>paume(c,L,BR)],poingN:[[-50,-40,100,90],(c,L)=>poing(c,L,BR)],poingL:[[-50,-40,100,90],(c,L)=>{c.scale(.8,.8);poing(c,L,BL)}],paumeL:[[-40,-40,80,70],(c,L)=>{c.scale(.8,.8);paume(c,L,BL)}],
  ph1:[[-20,-20,40,60],(c,L)=>phal(c,L,BR,16,17)],ph2:[[-20,-20,40,60],(c,L)=>{vol(c,'M-7 0Q-8 -8 0 -8Q8 -8 7 0L4.6 14L0 23L-4.6 14Z',BR,L,{ct:2.6});c.fillStyle='rgba(20,8,20,.7)';c.beginPath();c.arc(0,0,3,0,TAU);c.fill()}],
  ancre:[[-110,-240,470,480],ancreP],harpon:[[-130,-40,300,80],harponP],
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
  fibule:[[-24,-16,48,32],c=>{vol(c,'M-15 -6L15 -7L16 5L-14 7Z',['#3a2018','#6b4426','#a06c34','#d9a656','#ffe7a8','#fff6d8'],LUM,{ct:2.8});rivet(c,-8,0,2,FE);rivet(c,9,-.6,2,FE)}],
  m0:[[-14,-10,28,20],c=>{c.scale(1,1);anneau(c,BR,8,5.2,3)}],m1:[[-14,-10,28,20],c=>anneau(c,BR,8.4,1.5,2.6)],
  rv:[[-6,-6,12,12],c=>rivet(c,0,0,3.1)],
  cv:[[-10,-6,20,50],c=>{coulure(c,0,-3,32,5,VG[1],.8);coulure(c,-1.4,-3,20,2,VG[2],.8)}],cr:[[-10,-6,20,50],c=>{coulure(c,0,-3,34,4,'#6e2f1e',.8);coulure(c,-1,-3,22,1.6,'#dd7a3e',.8)}],
  fuite:[[-22,-8,44,60],c=>{const d='M1 -2L-3 5L0 11L-5 19L-1 27L-3 38M0 11L6 16L5 23';tr(c,d,ENCRE,4.6);tr(c,d,'#1fa6c6',2.6);tr(c,'M-3 5L0 11L-5 19L-1 27','#d6fcff',1.3)}],
};
const GLY=['M-4 8L0 -8L4 8M-3 3H3','M-3 8V-8L4 -2L-2 1','M-4 -7L4 7M4 -7L-1 1','M-3 8V-7H3L0 -1','M0 -8L5 0L0 8L-5 0Z','M-4 7L-1 -8L2 2L5 -7','M-4 -6H4M0 -6V8M-4 3L4 1'];
GLY.forEach((d,i)=>PIECES['g'+i]=[[-10,-14,20,28],c=>{tr(c,d,'rgba(12,4,7,.92)',3);c.save();c.translate(.7,1.1);tr(c,d,'rgba(255,207,151,.55)',1);c.restore()}]);
