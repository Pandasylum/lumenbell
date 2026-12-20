/* ---------- Boss de la phase III : la souche du Bois-Sourd (forme I), puis le cerf de bois (forme II). Dessin seul ; planche validée par Kevin (c3-boss-p3 v7, 8 déc. 2026).
   Rendu du C1 : masses mates (plan éclairé étroit côté lune, grand plan d'ombre), touches clippées, liseré clair, une seule lumière chaude ; pièces fixes pré-rendues
   une fois (sprites), seul le vivant est dessiné à chaque image. Aucun Math.random : graines. Forme I : la souche, tête de cerf prise dans le bois, deux bras de racines (IK à deux os).
   Forme II : le cerf de bois, de trois quarts. Paliers : 2 cerf, 3 poitrail ouvert et floraison, 4 bois brisé, épines, fleurs fanées. ---------- */
const B3=(()=>{
const MOON=DEC.MOON,RIM=DEC.RIM;
const rnd=s=>{s=Math.abs(s|0)%2147483646+1;return()=>(s=(s*16807)%2147483647)/2147483647};
const cl=(v,a,b)=>v<a?a:v>b?b:v,sm=u=>{u=cl(u,0,1);return u*u*(3-2*u)},ez=u=>1-Math.pow(1-cl(u,0,1),3),ei=u=>{u=cl(u,0,1);return u*u};
const pg=(t,a,b)=>cl((t-a)/(b-a),0,1),bump=(t,a,b,c)=>t<=a||t>=c?0:t<b?sm((t-a)/(b-a)):1-sm((t-b)/(c-b));
const beat=t=>Math.pow(.5+.5*Math.sin(t*TAU/.45),3);
const L2=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)];
/* palettes : écorce (côté proche / côté loin dans la brume), os de la ramure, sève */
const BARK={sh:'#0a0b06',base:'#1f2118',lit:'#514e33',tch:'rgba(84,84,56,.3)',dk:'rgba(0,0,0,.4)'};
const BARKF={sh:'#131d17',base:'#1a261f',lit:'#2c3a30',tch:'rgba(62,82,68,.45)',dk:'rgba(0,0,0,.3)'};
const BONE={sh:'#3c3727',base:'#7f7557',lit:'#d8cda2',tch:'rgba(214,204,164,.28)',dk:'rgba(36,30,18,.4)'};
const BONEF={sh:'#343a2f',base:'#535a46',lit:'#8a8a6c',tch:'rgba(150,150,120,.3)',dk:'rgba(20,24,18,.3)'};
const VE=['#14240a','#4a6e1c','#9cc23a','#e6f8a0'],EYE=['#b9cf5a','#f4ffc4'],MOSS=['#2b3f24','#3d5630','#5a7740'];
const PET=['#cfe0b0','#e3d2c4','#b8c99a'],WILT=['#5a4630','#46382a','#6b5638'];
const AMB=['rgba(255,190,80,.5)','#ffae2a','#ffe08a','#fffbea'];

/* ---------- outils ---------- */
const TR=LB.mem.tracker();   /* calques des sprites du boss : suivis, libérés hors de la phase III (LB.mem) */
const mk=(w,h)=>{const e=TR.add(document.createElement('canvas'));e.width=w;e.height=h;return e};
function spr(x0,y0,x1,y1,paint,k){k=k||2.5;const w=x1-x0,h=y1-y0,e=mk(Math.ceil(w*k),Math.ceil(h*k)),c=e.getContext('2d');c.setTransform(k,0,0,k,-x0*k,-y0*k);paint(c);return{e,x0,y0,w,h}}
const put=(c,s)=>c.drawImage(s.e,s.x0,s.y0,s.w,s.h);
function smooth(pts){const p=new Path2D(),n=pts.length,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];const s=m(pts[n-1],pts[0]);p.moveTo(s[0],s[1]);
  for(let i=0;i<n;i++){const a=pts[i],q=m(a,pts[(i+1)%n]);p.quadraticCurveTo(a[0],a[1],q[0],q[1])}p.closePath();return p}
function polyP(pts){const p=new Path2D();pts.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath();return p}
function fillP(c,pts,col){c.fillStyle=col;c.fill(polyP(pts))}
function bzp(a,m,b,n){const P=[];for(let i=0;i<=n;i++){const u=i/n;P.push([(1-u)*(1-u)*a[0]+2*(1-u)*u*m[0]+u*u*b[0],(1-u)*(1-u)*a[1]+2*(1-u)*u*m[1]+u*u*b[1]])}return P}
/* bande effilée le long d'une polyligne (même sens de tracé partout : les unions restent pleines) */
function strip(P,w0,w1,pow){const N=P.length,A=[],B=[];for(let i=0;i<N;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(N-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,u=i/(N-1),w=(w0+(w1-w0)*Math.pow(u,pow||1))/2;
  A.push([P[i][0]-dy/l*w,P[i][1]+dx/l*w]);B.push([P[i][0]+dy/l*w,P[i][1]-dx/l*w])}return A.concat(B.reverse())}
function addPts(path,pts){pts.forEach((q,i)=>i?path.lineTo(q[0],q[1]):path.moveTo(q[0],q[1]));path.closePath()}
function brush(c,box,n,col,seed,ang,len,w){const r=rnd(seed*97+13);c.save();c.lineCap='round';c.strokeStyle=col;
  for(let i=0;i<n;i++){const x=box[0]+r()*box[2],y=box[1]+r()*box[3],L=len*(.4+r()),a=ang+(r()-.5)*.5;c.globalAlpha=.25+r()*.75;c.lineWidth=w*(.4+r());
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*L*.5+(r()-.5)*5,y+Math.sin(a)*L*.5,x+Math.cos(a)*L,y+Math.sin(a)*L);c.stroke()}c.restore()}
const nrm=v=>{const l=Math.hypot(v[0],v[1])||1;return[v[0]/l,v[1]/l]};
/* une masse du C1 : plan éclairé étroit côté lumière (l), aplat, grand plan d'ombre à l'opposé, touches clippées, liseré clair */
const LIS3={on:true,rs(){},
  cw(P){if(!LIS3.on)return P;let a=0;for(let i=0;i<P.length;i++){const q=P[i],r=P[(i+1)%P.length];a+=q[0]*r[1]-r[0]*q[1]}return a<0?P.slice().reverse():P},
  clair:{ton:[169,174,146],sh:.14,base:.25,lit:.28,rim:.15,seuil:70},
  pal(P){const K=LIS3.clair,h=s=>{const m=/^#([0-9a-f]{6})$/i.exec(s);return m?[0,2,4].map(i=>parseInt(m[1].substr(i,2),16)):null},b=h(P.base);
    if(!b||b[0]+b[1]+b[2]>3*K.seuil)return P;const mx=(s,k)=>{const v=h(s);return v?'rgb('+v.map((x,i)=>Math.round(x+(K.ton[i]-x)*k)).join(',')+')':s};
    return Object.assign({},P,{sh:mx(P.sh,K.sh),base:mx(P.base,K.base),lit:mx(P.lit,K.lit),_r:K.rim})},
  mass(c,p,box,l,P,o){o=o||{};P=LIS3.pal(P);if(P._r)o=Object.assign({},o,{ra:(o.ra||.55)+P._r});const d1=o.d1||5,d2=o.d2||30,[bx,by,bw,bh]=box,big=[bx-300,by-300,bw+600,bh+600],rw=o.rw||2.4;
    /* sans calque ni pair-impair : l'ombre est tout ce qui sort de la forme décalée (on peint l'ombre, puis le clair DANS la forme décalée),
       le liseré est tout ce qui sort de la forme décalée vers la lune (on pose le liseré sur toute la forme, puis on repeint la matière DANS la forme décalée) ;
       les découpes en règle non nulle unissent les morceaux (même sens de tracé : LIS3.cw) */
    const sh=(k)=>{const q=new Path2D();q.addPath(p,new DOMMatrix([1,0,0,1,l[0]*k,l[1]*k]));return q},S2=sh(d2),SR=sh(-rw);
    const matiere=()=>{c.fillStyle=P.sh;c.fillRect(...big);c.save();c.clip(S2);c.fillStyle=P.lit;c.fillRect(bx-4,by-4,bw+8,bh+8);
      c.save();c.translate(-l[0]*d1,-l[1]*d1);c.fillStyle=P.base;c.fill(p);c.restore();c.restore();
      if(o.brush!==false){const a=o.ang==null?-1.57:o.ang;brush(c,box,o.n||Math.round(bw*bh/200),P.tch,o.seed||1,a,o.len||18,o.w||2.4);brush(c,box,o.n2||Math.round(bw*bh/420),P.dk,(o.seed||1)+7,a,o.len||16,o.w||2.4)}
      if(o.paint)o.paint(c)};
    c.save();c.clip(p);matiere();c.fillStyle=RIM(o.ra||.55);c.fillRect(...big);c.clip(SR);matiere();c.restore()}};
function mass(c,p,box,l,P,o){if(LIS3.on)return LIS3.mass(c,p,box,l,P,o);o=o||{};const d1=o.d1||5,d2=o.d2||30,[bx,by,bw,bh]=box,big=[bx-300,by-300,bw+600,bh+600];
  c.save();c.clip(p);
  c.fillStyle=P.lit;c.fillRect(bx-4,by-4,bw+8,bh+8);
  c.save();c.translate(-l[0]*d1,-l[1]*d1);c.fillStyle=P.base;c.fill(p);c.restore();
  const q=new Path2D();q.rect(...big);q.addPath(p,new DOMMatrix([1,0,0,1,l[0]*d2,l[1]*d2]));c.fillStyle=P.sh;c.fill(q,'evenodd');
  if(o.brush!==false){const a=o.ang==null?-1.57:o.ang;brush(c,box,o.n||Math.round(bw*bh/200),P.tch,o.seed||1,a,o.len||18,o.w||2.4);brush(c,box,o.n2||Math.round(bw*bh/420),P.dk,(o.seed||1)+7,a,o.len||16,o.w||2.4)}
  if(o.paint)o.paint(c);
  const rw=o.rw||2.4,q2=new Path2D();q2.rect(...big);q2.addPath(p,new DOMMatrix([1,0,0,1,-l[0]*rw,-l[1]*rw]));c.clip(q2,'evenodd');c.strokeStyle=RIM(o.ra||.55);c.lineWidth=rw*2.4;c.stroke(p);
  c.restore()}
/* yeux du Bois-Sourd : même dessin que le regard du menu (deux feuilles vertes, cœur pâle), petite lueur seulement */
function eye(c,x,y,s,a,flip,trail){if(a<=.02)return;c.save();c.translate(x,y);c.scale(flip?-s:s,s);
  const g=c.createRadialGradient(0,0,0,0,0,18);g.addColorStop(0,'rgba(185,207,90,'+.35*a+')');g.addColorStop(1,'rgba(185,207,90,0)');c.fillStyle=g;c.fillRect(-18,-18,36,36);
  if(trail>0){c.fillStyle='rgba(185,207,90,'+.5*a*trail+')';c.beginPath();c.moveTo(6,-3);c.quadraticCurveTo(26,-10,30+trail*26,-14);c.quadraticCurveTo(24,-4,6,1);c.fill()}
  c.rotate(.16);c.globalAlpha=Math.min(1,a*1.3);c.fillStyle=EYE[0];c.beginPath();c.moveTo(-8,2);c.quadraticCurveTo(0,-7,9,-3);c.quadraticCurveTo(2,5,-8,2);c.fill();
  c.fillStyle=EYE[1];c.beginPath();c.moveTo(-4,1);c.quadraticCurveTo(0,-3.5,4.5,-2);c.quadraticCurveTo(1,2,-4,1);c.fill();c.restore()}
/* clignement irrégulier (cycle des Chapitres I et II) */
const CYC=[[5.2,1.4],[2.6,.9],[7.8,2.2],[3.4,.6],[4.4,1.8],[2.1,1.1]].map(([a,b])=>[a+b-.16,.16]),CL=CYC.reduce((s,[a,b])=>s+a+b,0);
function blink(t){t=((t%CL)+CL)%CL;for(const[on,off]of CYC){if(t<on)return 1;t-=on;if(t<off)return Math.abs(t/off*2-1);t-=off}return 1}

/* ---------- la ramure (bois de cerf) : merrain, andouillers ; grow = palier 4 (plus longue, épines) ---------- */
function antlerGeo(base,s,ax,back,len,wk,grow){const g=grow?1.22:1,segs=[],tips=[];
  const beam=bzp(base,[base[0]+s*ax*112+back*.3,base[1]-70*len*g],[base[0]+s*ax*78+back,base[1]-190*len*g],18);segs.push({P:beam,w0:13*wk,w1:3*wk});tips.push(beam[18]);
  const T=[[.12,-.2,34],[.34,.35,46],[.54,.5,42],[.72,.62,34],[.86,.75,24]];
  T.forEach(([f,ang,l],j)=>{const q=beam[Math.round(f*18)],a=-Math.PI/2+s*(j===0?1.15:-ang*.55),L=l*len*g*(j===0?1.05:1),dx=Math.cos(a)*ax,dy=Math.sin(a);
    const e=[q[0]+dx*L+back*.08,q[1]+dy*L],m=[q[0]+dx*L*.5+s*(j===0?7:-4)*ax,q[1]+dy*L*.56];const P=bzp(q,m,e,8);segs.push({P,w0:(j===0?7:6)*wk,w1:1.2*wk});tips.push(e)});
  if(grow){/* épines : courtes, sèches, alternées */
    const r=rnd(base[0]*7+s*3+11);for(let k=0;k<9;k++){const sg=segs[k%segs.length],i=2+((r()*(sg.P.length-4))|0),q=sg.P[i],nb=sg.P[i+1],dx=nb[0]-q[0],dy=nb[1]-q[1],l=Math.hypot(dx,dy)||1,sd=k%2?1:-1;
      const e=[q[0]-dy/l*sd*(12+r()*10)+dx/l*8,q[1]+dx/l*sd*(12+r()*10)+dy/l*8];segs.push({P:bzp(q,L2(q,e,.5),e,3),w0:4*wk,w1:.8*wk,thorn:1})}}
  return{segs,tips,beam}}
function antlerPath(G){const p=new Path2D();for(const sg of G.segs)addPts(p,LIS3.cw(strip(sg.P,sg.w0,sg.w1,.8)));
  /* meule (couronne) à la base */
  const b=G.beam[0];p.moveTo(b[0]+11,b[1]);p.ellipse(b[0],b[1],11,7,0,0,TAU);return p}
function antlerSprite(G,pal,l,bark){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;G.segs.forEach(s=>s.P.forEach(q=>{x0=Math.min(x0,q[0]);y0=Math.min(y0,q[1]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1])}));
  x0-=16;y0-=16;x1+=16;y1+=16;const p=antlerPath(G),b=G.beam[0];
  return spr(x0,y0,x1,y1,c=>{mass(c,p,[x0,y0,x1-x0,y1-y0],l,pal,{d1:2.6,d2:7,ang:-1.3,len:12,w:1.8,n:Math.round((x1-x0)*(y1-y0)/160),rw:1.7,ra:.6,seed:Math.round(b[0]*3+50),
    paint:c=>{/* bas du merrain encore pris dans l'écorce : bois de bois */c.fillStyle=bark.base;c.beginPath();c.ellipse(b[0],b[1]-4,22,34,0,0,TAU);c.fill();brush(c,[b[0]-22,b[1]-40,44,46],26,bark.tch,9,-1.4,12,2);
      c.strokeStyle='rgba(20,18,10,.55)';c.lineWidth=1.2;G.segs.forEach((s,i)=>{if(i%2||s.thorn)return;c.beginPath();s.P.forEach((q,j)=>{const o=Math.sin(j*1.7+i)*1.4;j?c.lineTo(q[0]+o,q[1]):c.moveTo(q[0]+o,q[1])});c.stroke()})}})})}

/* ---------- la lanterne du Lié : lanterne de Veilleur, ÉTEINTE (LORE : le héros la rallumera dans l'outro). Fer, verre sombre, aucune lueur ---------- */
function lantern(c,x,y,s,rot,o){o=o||{};c.save();c.translate(x,y);c.rotate(rot||0);c.scale(s,s);
  c.fillStyle='#2b2416';c.beginPath();c.arc(0,-24,4.5,Math.PI,0);c.lineTo(3,-21);c.lineTo(-3,-21);c.fill();c.strokeStyle='#4a3e24';c.lineWidth=1.6;c.beginPath();c.arc(0,-26,4,Math.PI,0);c.stroke();
  fillP(c,[[-13,-6],[0,-21],[13,-6]],'#3a3020');fillP(c,[[13,-6],[0,-21],[2,-6]],'#5a4a2c');
  c.fillStyle='#0a1310';c.fillRect(-10,-6,20,30);c.fillStyle='rgba(120,140,110,.16)';c.fillRect(3,-4,4,26);
  c.strokeStyle='#4e4126';c.lineWidth=2;c.strokeRect(-10,-6,20,30);c.beginPath();c.moveTo(0,-6);c.lineTo(0,24);c.stroke();
  c.fillStyle='#3a3020';c.fillRect(-12,24,24,5);c.strokeStyle=RIM(.5);c.lineWidth=1.1;c.beginPath();c.moveTo(10,-6);c.lineTo(10,24);c.moveTo(13,-6);c.lineTo(1,-20);c.stroke();
  /* mèche morte */c.strokeStyle='#1a1a12';c.lineWidth=1.4;c.beginPath();c.moveTo(0,20);c.lineTo(0,13);c.stroke();
  if(o.roots){c.strokeStyle='#14120a';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(-26,-14);c.quadraticCurveTo(-4,0,-14,30);c.moveTo(24,-18);c.quadraticCurveTo(6,6,18,34);c.moveTo(-22,12);c.quadraticCurveTo(0,4,24,14);c.stroke();
    c.strokeStyle=RIM(.25);c.lineWidth=1;c.beginPath();c.moveTo(24,-18);c.quadraticCurveTo(6,6,18,34);c.stroke()}
  c.restore()}

/* ---------- FORME II : le cerf de bois (repère du corps : origine au sol sous le ventre, x négatif = vers le Veilleur) ---------- */
const SC=.84,HSC=1.22;
const N0=[-118,-262],J=[-84,-98],HIP=[120,-200];
const LEGS={fn:{a:[-110,-200],L:[94,94],bend:1,far:0,foot:[-122,0]},ff:{a:[-86,-202],L:[92,92],bend:1,far:1,foot:[-80,-9]},
            hn:{a:[114,-218],L:[108,104],bend:-1,far:0,foot:[118,0]},hf:{a:[136,-220],L:[106,102],bend:-1,far:1,foot:[154,-9]}};
const TORSO_PTS=[[-158,-262],[-136,-302],[-98,-318],[-50,-308],[0,-298],[60,-296],[118,-296],[158,-278],[176,-242],[170,-204],[150,-182],[120,-178],[92,-186],[50,-188],[0,-180],[-50,-172],[-100,-166],[-136,-176],[-160,-204],[-170,-234]];
const NECK_PTS=[[40,-12],[24,-40],[-8,-80],[-46,-108],[-72,-118],[-98,-98],[-106,-78],[-80,-50],[-58,-20],[-42,12],[0,16]];
const SKULL_PTS=[[14,-4],[2,-16],[-22,-19],[-42,-9],[-60,10],[-76,30],[-88,46],[-90,57],[-81,63],[-64,60],[-44,50],[-24,40],[-6,32],[10,20],[17,6]];
const PLATE_PTS=[[-2,-15],[-22,-18],[-41,-9],[-59,10],[-77,32],[-89,49],[-84,52],[-68,38],[-50,24],[-32,13],[-14,3]];
let SP=null;LIS3.rs=()=>{SP=null};
const need=()=>{LB.mem.use('c3-boss');if(!SP)build()};   /* chaque accès : reconstruit si LB.mem a libéré les sprites */
LB.mem.set('c3-boss',{uses:['p3','menu'],free:()=>{SP=null;TR.free()}});
/* finition (planche c3-boss-finition) : les sprites sont retouchés DANS leur silhouette (source-atop : rien ne dépasse) :
   grand plan d'ombre, plan de lune sur l'échine, épaule et cuisse à facettes, arcade lourde, touche de lanterne. */
function over(sp,fn){const c=sp.e.getContext('2d'),k=sp.e.width/sp.w;c.save();c.setTransform(k,0,0,k,-sp.x0*k,-sp.y0*k);c.globalCompositeOperation='source-atop';c.lineCap='round';c.lineJoin='round';fn(c);c.restore()}
const gv=(c,y0,y1,a0,a1)=>{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'rgba(3,4,2,'+a0+')');g.addColorStop(1,'rgba(3,4,2,'+a1+')');return g};
const fp=(c,pts,col)=>{c.fillStyle=col;c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill()};
const ln=(c,pts,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()};
function decorate(s){
  const torso=sp=>over(sp,c=>{
    c.fillStyle=gv(c,-262,-176,0,.62);c.fillRect(-190,-262,385,115);
    fp(c,[[-150,-286],[-136,-304],[-98,-322],[-50,-312],[0,-302],[60,-300],[118,-300],[162,-282],[150,-270],[112,-284],[58,-286],[0,-287],[-50,-296],[-96,-304],[-128,-290]],'rgba(132,128,86,.4)');
    /* épaule : facette claire en haut, ombre dessous, sillon qui la détache du poitrail */
    fp(c,[[-142,-268],[-102,-300],[-64,-272],[-82,-254],[-122,-248]],'rgba(128,124,82,.3)');
    fp(c,[[-156,-224],[-132,-186],[-84,-176],[-56,-212],[-78,-198],[-118,-204]],'rgba(2,3,1,.5)');
    ln(c,[[-62,-270],[-54,-214],[-82,-176]],'rgba(2,3,1,.7)',3.4);ln(c,[[-58,-268],[-50,-214]],'rgba(110,108,72,.3)',1.3);
    /* cuisse */
    fp(c,[[72,-274],[130,-290],[166,-256],[140,-262],[98,-256]],'rgba(128,124,82,.3)');
    fp(c,[[70,-222],[92,-188],[132,-182],[164,-200],[168,-236],[140,-206],[100,-204]],'rgba(2,3,1,.5)');
    ln(c,[[70,-274],[66,-226],[92,-190]],'rgba(2,3,1,.7)',3.4);
    /* côtes de racines : arêtes claires franches entre l'épaule et la cuisse */
    for(let i=0;i<4;i++){const x=-30+i*26;ln(c,[[x+10,-290],[x-4,-250],[x+4,-212]],'rgba(2,3,1,.55)',4.2);ln(c,[[x+13,-288],[x-1,-250],[x+6,-216]],'rgba(120,118,80,.28)',1.4)}
    /* touche de la lanterne sur le poitrail, liseré de lune sur l'échine */
    ln(c,[[-168,-240],[-160,-206],[-138,-178]],FIN.WRM(.32),3);
    ln(c,[[-136,-302],[-98,-318],[-50,-308],[0,-298],[60,-296],[118,-296],[158,-278]],FIN.RIMc(.6),2.6)});
  torso(s.torso);torso(s.torsoOpen);
  over(s.neck,c=>{fp(c,[[-106,-80],[-80,-50],[-58,-20],[-42,12],[0,16],[10,40],[-120,40]],'rgba(3,4,2,.42)');
    fp(c,[[36,-14],[22,-40],[-8,-80],[-46,-108],[-70,-116],[-60,-104],[-22,-74],[6,-38],[22,-10]],'rgba(132,128,86,.34)');
    ln(c,[[40,-12],[24,-40],[-8,-80],[-46,-108],[-72,-118]],FIN.RIMc(.55),2.4);ln(c,[[-104,-84],[-80,-52],[-60,-24]],FIN.WRM(.28),2.4)});
  over(s.head,c=>{
    /* arcade lourde au-dessus de l'orbite, joue creusée, chanfrein à arête franche */
    fp(c,[[-54,2],[-40,-4],[-24,6],[-22,14],[-30,7],[-42,6],[-52,12]],'#1a1a11');ln(c,[[-54,2],[-40,-4],[-24,6]],FIN.RIMc(.5),1.3);
    fp(c,[[-46,24],[-26,22],[-14,30],[-40,46],[-62,54]],'rgba(3,4,2,.4)');
    ln(c,[[-24,-17],[-42,-8],[-60,11],[-78,33],[-89,49]],FIN.RIMc(.5),1.5);
    fp(c,[[-90,50],[-84,46],[-80,52],[-86,56]],'#050603');
    ln(c,[[-88,57],[-81,63],[-64,60]],FIN.WRM(.3),1.6)});
  over(s.stump,c=>{const BX=8,BY=-212;
    /* contreforts : un flanc dans l'ombre sur deux, pied dans le noir, couronne éclairée par la lune */
    for(let i=0;i<5;i++){const x=-112+i*56;fp(c,[[x+8,-210],[x+30,-210],[x+34+(i-2)*8,6],[x+4+(i-2)*8,6]],'rgba(3,4,2,.3)')}
    c.fillStyle=gv(c,-110,10,0,.6);c.fillRect(-245,-110,500,145);
    fp(c,[[-120,-196],[-104,-222],[-92,-210],[-80,-240],[-62,-218],[-44,-230],[-30,-210],[-14,-222],[30,-222],[44,-210],[56,-244],[70,-216],[88,-230],[100,-204],[114,-218],[118,-196],[110,-204],[98,-192],[86,-214],[70,-200],[57,-226],[45,-196],[28,-208],[-12,-208],[-30,-196],[-45,-214],[-62,-203],[-79,-222],[-90,-196],[-103,-208]],'rgba(140,136,92,.42)');
    /* la fente autour de la tête : plus profonde, bord gauche touché par la lanterne */
    ln(c,[[BX-37,-214],[BX-42,-180],[BX-32,-120],[BX-15,-95],[BX,-87]],'rgba(0,0,0,.6)',5);
    ln(c,[[-196,4],[-170,-8],[-150,-30],[-132,-72],[-125,-122]],FIN.WRM(.26),3);
    /* arcade lourde sur les orbites : le regard en V du Bois-Sourd */
    for(const g of[-1,1]){fp(c,[[BX+g*2,BY+9],[BX+g*27,BY+5],[BX+g*30,BY+15],[BX+g*24,BY+13],[BX+g*5,BY+19]],'#17170f');ln(c,[[BX+g*2,BY+9],[BX+g*27,BY+5]],FIN.RIMc(.45),1.3)}
    fp(c,[[BX-9,BY+52],[BX,BY+47],[BX+9,BY+52],[BX+6,BY+78],[BX,BY+86],[BX-6,BY+78]],'rgba(3,4,2,.3)');
    fp(c,[[BX-4,BY+80],[BX,BY+77],[BX+4,BY+80],[BX,BY+89]],'#050603')});}
function build(){LB.mem.use('c3-boss');const s={};
  const lT=nrm([.12,-1]),lN=nrm([.45,-1]),lH=nrm([.7,-.75]);
  /* torse : racines tressées en côtes, épaule et cuisse en masses, mousse sur l'échine */
  const torso=(open)=>spr(-185,-335,190,-150,c=>{const p=smooth(TORSO_PTS),box=[-172,-320,350,156];
    mass(c,p,box,lT,BARK,{d1:6,d2:40,ang:-.15,len:24,w:2.6,seed:3,ra:.6,paint:c=>{
      /* côtes de racines : sillons sombres, arête claire */
      const grain=(P,w)=>{c.strokeStyle='rgba(4,6,2,.7)';c.lineWidth=w;c.lineCap='round';c.beginPath();P.forEach((q,j)=>j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();
        c.strokeStyle='rgba(92,92,62,.5)';c.lineWidth=1.4;c.beginPath();P.forEach((q,j)=>j?c.lineTo(q[0],q[1]-w*.7):c.moveTo(q[0],q[1]-w*.7));c.stroke()};
      /* fil du bois qui suit le corps : il tourne autour de l'épaule et de la cuisse, des faisceaux de racines ceignent le ventre */
      for(let i=0;i<3;i++){const r0=30+i*16;grain(bzp([-100-r0*.2,-300+i*4],[-40+i*8,-250],[-70-i*10,-190]),3.2);grain(bzp([126-i*6,-296+i*3],[60-i*10,-246],[100+i*8,-192]),3.2)}
      for(let i=0;i<2;i++){const x=-6+i*34;grain(bzp([x+14,-294],[x-14,-246],[x+6,-196],10),5.5)}
      grain(bzp([-150,-252],[0,-236],[160,-262],14),2.4)
      /* épaule et cuisse */
      const sh=smooth([[-142,-270],[-100,-302],[-60,-270],[-54,-212],[-84,-174],[-132,-184],[-158,-226]]);mass(c,sh,[-160,-304,108,132],lT,{sh:'#13150c',base:'#23261a',lit:'#40402a',tch:BARK.tch,dk:BARK.dk},{d1:4,d2:30,seed:5,ang:-1.4,ra:.5});
      const th=smooth([[70,-276],[130,-292],[170,-252],[164,-200],[132,-182],[92,-190],[68,-226]]);mass(c,th,[66,-294,106,114],lT,{sh:'#13150c',base:'#23261a',lit:'#40402a',tch:BARK.tch,dk:BARK.dk},{d1:4,d2:34,seed:6,ang:-1.2,ra:.55});
      /* mousse en aplats sur l'échine */
      const r=rnd(41);for(let i=0;i<9;i++){const x=-96+i*25+r()*10,y=-302+Math.abs(x)*.02+(x>60?6:0),w=10+r()*12;fillP(c,[[x-w,y+2],[x-w*.5,y-3],[x+w*.4,y-2],[x+w,y+2],[x+w*.3,y+6+r()*6],[x-w*.4,y+5]],i%2?MOSS[0]:MOSS[1])}
      if(open){/* l'écorce du poitrail a éclaté : cage de racines, la sève au fond */
        const hole=polyP([[-118,-250],[-98,-270],[-74,-262],[-56,-272],[-34,-250],[-26,-222],[-36,-192],[-50,-184],[-72,-178],[-96,-184],[-112,-200],[-126,-226]]);c.fillStyle='#050803';c.fill(hole);
        c.save();c.clip(hole);c.fillStyle='#0a0e07';c.beginPath();c.ellipse(-70,-218,26,24,0,0,TAU);c.fill();
        for(let i=0;i<4;i++){const y=-250+i*18;c.strokeStyle='#241c10';c.lineWidth=6;c.beginPath();c.moveTo(-112,y+8);c.quadraticCurveTo(-72,y-6,-30,y+10);c.stroke();c.strokeStyle=RIM(.18);c.lineWidth=1.1;c.beginPath();c.moveTo(-110,y+5);c.quadraticCurveTo(-72,y-9,-32,y+7);c.stroke()}c.restore();
        c.strokeStyle=RIM(.5);c.lineWidth=2;c.stroke(hole);
        const r2=rnd(77);for(let i=0;i<8;i++){const a=i/8*TAU,x=-72+Math.cos(a)*40,y=-221+Math.sin(a)*38;fillP(c,[[x,y],[x+Math.cos(a)*10+(r2()-.5)*8,y+Math.sin(a)*10],[x+Math.cos(a+.4)*4,y+Math.sin(a+.4)*4]],'#2a2a1a')}}
    }});
    /* queue courte, en écorce */
    fillP(c,[[160,-258],[176,-262],[184,-244],[172,-236]],BARK.base);c.strokeStyle=RIM(.45);c.lineWidth=1.4;c.beginPath();c.moveTo(161,-259);c.lineTo(177,-263);c.stroke()});
  s.torso=torso(false);s.torsoOpen=torso(true);
  /* encolure : crinière de racines pendantes sous la gorge */
  s.neck=spr(-130,-140,60,50,c=>{const p=smooth(NECK_PTS);mass(c,p,[-110,-122,152,140],lN,BARK,{d1:5,d2:34,ang:-.95,len:20,w:2.4,seed:12,ra:.6});
    const r=rnd(17);for(let i=0;i<15;i++){const u=i/14,q=L2([-104,-86],[-30,18],u),L=22+r()*30+u*18;fillP(c,[[q[0]-4,q[1]-3],[q[0]+5,q[1]+2],[q[0]-6+r()*4,q[1]+L],[q[0]-9,q[1]+L*.5]],i%2?'#14160d':'#1b1d12')}});
  /* tête : crâne d'os sur la face, orbites creuses, oreilles d'écorce, barbe de radicelles */
  s.head=spr(-100,-40,56,96,c=>{
    for(const [a,b,d] of [[[6,-10],[46,-34],1],[[10,0],[48,-8],0]]){const m=[(a[0]+b[0])/2+4,(a[1]+b[1])/2-9],p=new Path2D();p.moveTo(a[0],a[1]);p.quadraticCurveTo(m[0],m[1],b[0],b[1]);p.quadraticCurveTo(m[0]+2,m[1]+16,a[0]+2,a[1]+8);p.closePath();
      mass(c,p,[a[0]-4,b[1]-6,b[0]-a[0]+10,a[1]-b[1]+20],lH,d?BARKF:BARK,{d1:2,d2:6,brush:false,rw:1.4});fillP(c,[[a[0]+6,a[1]+1],[b[0]-6,b[1]+3],[a[0]+10,a[1]+5]],'#070905')}
    const r=rnd(23);for(let i=0;i<9;i++){const u=i/8,q=L2([-74,60],[-8,34],u),Lb=12+r()*16;fillP(c,[[q[0]-3,q[1]-2],[q[0]+4,q[1]],[q[0]-2+r()*3,q[1]+Lb],[q[0]-6,q[1]+Lb*.5]],i%2?'#14160d':'#1d1f13')}
    const sk=smooth(SKULL_PTS);mass(c,sk,[-92,-22,112,88],lH,BARK,{d1:3,d2:20,seed:29,ang:-.7,len:12,w:2,ra:.6});
    const pl=smooth(PLATE_PTS);mass(c,pl,[-90,-20,90,74],lH,BONE,{d1:2.4,d2:9,seed:31,ang:-.9,len:10,w:1.6,rw:1.6,ra:.65,paint:c=>{
      c.strokeStyle='rgba(40,34,20,.6)';c.lineWidth=1.1;c.beginPath();c.moveTo(-28,-12);c.lineTo(-40,4);c.lineTo(-38,12);c.moveTo(-56,14);c.lineTo(-66,26);c.stroke()}});
    /* orbites : la proche, et la lointaine derrière l'arête du chanfrein */
    c.fillStyle='#030503';c.beginPath();c.ellipse(-36,15,11,7.5,-.55,0,TAU);c.fill();c.beginPath();c.ellipse(-49,-1,6,4,-.6,0,TAU);c.fill();
    c.fillStyle='#050704';c.beginPath();c.ellipse(-84,54,3,2.2,-.5,0,TAU);c.fill();
    c.strokeStyle='#050704';c.lineWidth=2;c.beginPath();c.moveTo(-86,61);c.quadraticCurveTo(-72,60,-58,56);c.stroke()});
  /* ramures : profil de trois quarts (cerf) et de face (souche, celle du menu sur la lune) */
  const gN=antlerGeo([-12,-12],-1,1.05,26,.88,1.45),gF=antlerGeo([6,-16],1,.72,34,.84,1.25);
  const gN2=antlerGeo([-12,-12],-1,1.05,26,.88,1.45,1),gF2=antlerGeo([6,-16],1,.72,34,.84,1.25,1);
  s.antN=antlerSprite(gN,BONE,lH,BARK);s.antF=antlerSprite(gF,BONEF,lH,BARKF);s.antN2=antlerSprite(gN2,BONE,lH,BARK);s.antF2=antlerSprite(gF2,BONEF,lH,BARKF);
  s.gN=gN;s.gF=gF;s.gN2=gN2;s.gF2=gF2;
  /* ---------- FORME I : la souche (repère : pied de la souche au sol, x 700, y 474) ---------- */
  const BX=8,BY=-212;   /* la ramure du menu : base à (708, 262) */
  const fL=antlerGeo([BX-16,BY-8],-1,1,0,1,1.25),fR=antlerGeo([BX+16,BY-8],1,1,0,1,1.25);
  s.fL=fL;s.fR=fR;const lS=nrm([.05,-1]);
  const fa=(g,sd)=>spr(sd<0?-150:-10,-430,sd<0?20:170,-180,c=>{const p=antlerPath(g);
    mass(c,p,[sd<0?-140:-10,-420,150,230],lS,BONE,{d1:2.6,d2:8,ang:-1.4,len:12,w:1.8,n:150,rw:1.7,ra:.6,seed:61+sd,paint:c=>{c.fillStyle=BARK.base;c.beginPath();c.ellipse(BX+sd*16,BY-8,20,26,0,0,TAU);c.fill()}})});
  s.frontAntL=fa(fL,-1);s.frontAntR=fa(fR,1);
  const STUMP=[[-200,6],[-172,-6],[-150,-30],[-132,-70],[-124,-120],[-122,-170],[-118,-200],[-104,-218],[-92,-206],[-80,-236],[-62,-214],[-44,-226],[-30,-206],[-14,-218],
    [30,-218],[44,-206],[56,-240],[70,-212],[88,-226],[100,-200],[114,-214],[120,-180],[124,-130],[132,-76],[150,-34],[176,-8],[206,6]];
  s.stumpPts=STUMP;
  s.stump=spr(LIS3.on?-300:-240,-260,LIS3.on?300:250,LIS3.on?40:30,c=>{const p=polyP(STUMP);mass(c,p,[-210,-245,420,255],lS,BARK,{d1:7,d2:LIS3.on?16:70,ang:-1.57,len:28,w:3,seed:71,ra:.6,paint:c=>{
      /* contreforts et fibres verticales */
      for(let i=0;i<9;i++){const x=-110+i*28,P=bzp([x+(i-4)*3,-206],[x+(i-4)*6,-100],[x+(i-4)*22,4],10);c.strokeStyle='rgba(3,5,2,.75)';c.lineWidth=4.5;c.lineCap='round';c.beginPath();P.forEach((q,j)=>j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();
        c.strokeStyle='rgba(90,90,60,.4)';c.lineWidth=1.4;c.beginPath();P.forEach((q,j)=>j?c.lineTo(q[0]+3.5,q[1]):c.moveTo(q[0]+3.5,q[1]));c.stroke()}
      /* fente d'où sort la tête */
      fillP(c,[[BX-34,-214],[BX-40,-180],[BX-30,-120],[BX-14,-96],[BX,-88],[BX+14,-96],[BX+30,-120],[BX+40,-180],[BX+34,-214]],'#040603');
      /* mousse et nœuds */
      const r=rnd(5);for(let i=0;i<12;i++){const x=-120+r()*240,y=-200+r()*30,w=8+r()*12;fillP(c,[[x-w,y],[x-w*.5,y-3],[x+w*.5,y-2.5],[x+w,y],[x+w*.2,y+4+r()*7],[x-w*.4,y+3]],i%2?MOSS[0]:MOSS[1])}
      for(const [x,y,rx] of [[-80,-60,9],[74,-110,7],[-50,-150,6]]){c.fillStyle='#050703';c.beginPath();c.ellipse(x,y,rx,rx*1.4,0,0,TAU);c.fill();c.strokeStyle=RIM(.25);c.lineWidth=1.2;c.beginPath();c.ellipse(x,y,rx+2,rx*1.4+2,0,Math.PI*1.1,Math.PI*1.9);c.stroke()}}});
    /* racines du pied, à plat sur le sol */
    for(const [x0,x1,y1,w] of [[-170,-236,22,26],[-140,-200,28,18],[180,240,20,26],[150,214,28,16],[-60,-90,24,16],[60,96,26,16]]){const P=bzp([x0,-2],[(x0+x1)/2,-4],[x1,y1],8),p=polyP(strip(P,w,2));mass(c,p,[Math.min(x0,x1)-14,-16,Math.abs(x1-x0)+28,y1+20],lS,BARK,{d1:2,d2:8,brush:false,rw:1.4,ra:.4})}
    /* tête de cerf prise dans le bois, de face : le crâne du menu (front large, chanfrein qui s'effile) */
    const sk=smooth([[BX-27,BY-4],[BX-30,BY+34],[BX-11,BY+82],[BX,BY+92],[BX+11,BY+82],[BX+30,BY+34],[BX+27,BY-4],[BX,BY-18]]);mass(c,sk,[BX-32,BY-20,64,114],lS,BARK,{d1:3,d2:12,brush:false,rw:1.6});
    const pl=smooth([[BX-22,BY-6],[BX-20,BY+28],[BX-8,BY+76],[BX,BY+84],[BX+8,BY+76],[BX+20,BY+28],[BX+22,BY-6],[BX,BY-14]]);mass(c,pl,[BX-24,BY-16,48,102],lS,BONE,{d1:2.4,d2:10,seed:81,ang:-1.5,len:10,w:1.6,rw:1.6,ra:.6,paint:c=>{c.strokeStyle='rgba(40,34,20,.6)';c.lineWidth=1.1;c.beginPath();c.moveTo(BX,BY-8);c.lineTo(BX-3,BY+40);c.lineTo(BX+2,BY+70);c.stroke()}});
    for(const g of[-1,1]){const p=new Path2D();p.moveTo(BX+g*24,BY+2);p.quadraticCurveTo(BX+g*44,BY-12,BX+g*66,BY-4);p.quadraticCurveTo(BX+g*48,BY+14,BX+g*24,BY+16);p.closePath();mass(c,p,[BX+g*24-(g<0?44:0),BY-14,44,32],lS,BARK,{d1:2,d2:6,brush:false,rw:1.3})}
    c.fillStyle='#020302';for(const g of[-1,1]){c.beginPath();c.ellipse(BX+g*14,BY+22,11,7,g*.35,0,TAU);c.fill()}
    if(LIS3.on){const E={sh:'#0b100a',base:'#182016',lit:'#2f3a29',tch:'rgba(80,96,70,.3)',dk:'rgba(0,0,0,.35)'},ST={sh:'#1a2019',base:'#2e372c',lit:'#4f5a49',tch:'rgba(120,130,110,.25)',dk:'rgba(0,0,0,.3)'};
      /* contact : le bas du tronc s'assombrit en entrant dans la terre */
      c.save();c.clip(polyP(STUMP));const gr=c.createLinearGradient(0,-60,0,8);gr.addColorStop(0,'rgba(6,10,6,0)');gr.addColorStop(1,'rgba(6,10,6,.75)');c.fillStyle=gr;c.fillRect(-260,-70,520,80);c.restore();
      /* racines qui quittent le tronc et plongent sous les dalles */
      for(const [a,m,b,w0] of [[[-176,-8],[-214,-6],[-246,12],22],[[-120,-2],[-146,4],[-164,16],18],[[-44,2],[-52,8],[-66,18],16],[[52,2],[62,8],[78,18],16],[[124,-2],[152,4],[172,16],18],[[180,-8],[220,-6],[252,12],22]]){
        const P=bzp(a,m,b,10);mass(c,polyP(LIS3.cw(strip(P,w0,4,.9))),[Math.min(a[0],b[0])-30,-30,Math.abs(b[0]-a[0])+60,60],lS,BARK,{d1:2,d2:6,brush:false,rw:1.4,ra:.45})}
}
  });
  /* le pied (dalles soulevées, terre retournée, mousse) : u = ouverture du sol (0 fermé, 1 ouvert), hw = demi-largeur du trou (celle du tronc au ras du sol) */
  if(LIS3.on){const E={sh:'#0b100a',base:'#182016',lit:'#2f3a29',tch:'rgba(80,96,70,.3)',dk:'rgba(0,0,0,.35)'},ST={sh:'#1a2019',base:'#2e372c',lit:'#4f5a49',tch:'rgba(120,130,110,.25)',dk:'rgba(0,0,0,.3)'};
    LIS3.pied=(c,u,hw)=>{const r=rnd(77),f=hw/205;
      /* fissures qui partent du trou */
      c.strokeStyle='rgba(4,6,3,.8)';c.lineCap='round';for(let i=0;i<8;i++){const sd=i%2?1:-1,x0=sd*(hw-6),L=36+r()*40,y0=6+r()*8;c.lineWidth=2.4-i*.15;c.beginPath();c.moveTo(x0,y0);c.lineTo(x0+sd*L*.5,y0+(r()-.4)*8);c.lineTo(x0+sd*L,y0+(r()-.4)*12);c.stroke()}
      /* dalles poussées : à plat dans le parvis, puis soulevées et basculées vers l'extérieur à mesure que le tronc passe */
      for(const [x,y,w,h,a] of [[-236,4,40,11,-.38],[-196,10,34,10,.22],[-150,12,30,9,-.12],[-96,14,28,8,.16],[100,14,28,8,-.18],[150,12,30,9,.14],[200,10,34,10,-.24],[240,4,40,11,.4]]){
        const X=Math.sign(x)*Math.max(Math.abs(x)*(.72+.28*u),hw+w*.3),Y=12+(y-12)*u-7*Math.sin(Math.PI*u),A=a*u+(x<0?-.5:.5)*Math.sin(Math.PI*u)*.5,k=Math.cos(A),s2=Math.sin(A);
        const q=[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(([p0,p1])=>[X+p0*k-p1*s2,Y+p0*s2+p1*k]);mass(c,polyP(q),[X-w,Y-w,2*w,2*w],lS,ST,{d1:2,d2:5,brush:false,rw:1.3,ra:.45})}
      /* terre retournée : la lèvre du trou, qui cache la coupe du tronc */
      for(let i=0;i<11;i++){const v=i/10,x=(-1+2*v)*(hw+40)+(r()-.5)*16,cx=Math.min(1,Math.abs(x)/(hw+40)),y=12-6*(1-cx),w=(26+r()*16)*(.55+.45*u),h=9+r()*4,a1=r(),a2=r(),cl=r()<.5?E.base:E.sh;
        fillP(c,[[x-w*.7,y+6],[x-w*.4,y-5-a1*6],[x+w*.3,y-6-a2*5],[x+w*.75,y+5],[x+w*.1,y+9]],cl)}
      for(let i=0;i<9;i++){const x=(-1+2*r())*hw,y=10+r()*4,w=(6+r()*9)*u,b1=r(),b2=r();if(w>1)fillP(c,[[x-w,y+2],[x-w*.5,y-3-b1*3],[x+w*.4,y-2-b2*3],[x+w,y+2],[x+w*.2,y+4],[x-w*.4,y+4]],MOSS[i%3])}};
    LIS3.hw=rise=>{if(rise>218)return 30+92*Math.max(0,(430-rise)/212);const T=[[-218,118],[-170,122],[-120,124],[-70,132],[-30,150],[-6,172],[6,200]],y=-rise;for(let i=1;i<T.length;i++)if(y<=T[i][0]){const a=T[i-1],b=T[i],q=(y-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*Math.max(0,Math.min(1,q))}return 200};
    s.pied=spr(-300,-30,300,40,c=>LIS3.pied(c,1,200))}
  decorate(s);
  {const f=s.stump,e=mk(f.e.width,f.e.height),x=e.getContext('2d');x.drawImage(f.e,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(30,48,40,.55)';x.fillRect(0,0,e.width,e.height);s.stumpFog={e,x0:f.x0,y0:f.y0,w:f.w,h:f.h}}
  SP=s}

/* ---------- jambes du cerf : deux os par jambe, genou calculé (genou avant vers l'avant, jarret vers l'arrière), sabot noué, radicelles ---------- */
function ik(A,B,L1,L2,bend){let dx=B[0]-A[0],dy=B[1]-A[1],d=Math.hypot(dx,dy)||1;const dd=Math.min(d,L1+L2-.5),a=(L1*L1-L2*L2+dd*dd)/(2*dd),h=Math.sqrt(Math.max(0,L1*L1-a*a));
  const ux=dx/d,uy=dy/d,P=[A[0]+ux*a,A[1]+uy*a];return{K:[P[0]-uy*h*bend,P[1]+ux*h*bend],F:[A[0]+ux*Math.min(d,L1+L2-.5),A[1]+uy*Math.min(d,L1+L2-.5)]}}
const LEGN=['#0c0d07','#22241a','#4c4a31'],LEGF=['#111a15','#19251e','#2b3a30'];
/* jambe du cerf : cuisse galbée, genou noué à facettes, canon sec, sabot fendu */
function leg(c,A,F,D,far,S,t){FIN.use(c);const pal=far?LEGF:LEGN,r=ik(A,[F[0],F[1]-14],D.L[0],D.L[1],D.bend),K=r.K,f=r.F,
    mid=(a,b,k)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return[(a[0]+b[0])/2-dy/l*k,(a[1]+b[1])/2+dx/l*k]};
  FIN.vl(A,mid(A,K,-7*D.bend),K,far?40:52,19,pal,{rim:far?0:.42,rw:1.5,sh:.45,li:.26,warm:far?0:.14});
  FIN.vl(K,mid(K,f,3*D.bend),f,17,11,pal,{rim:far?0:.42,rw:1.2,sh:.45,li:.3});
  FIN.poly([[K[0]-11,K[1]-6],[K[0]-2,K[1]-12],[K[0]+11,K[1]-5],[K[0]+9,K[1]+9],[K[0]-7,K[1]+10]],pal[1]);FIN.poly([[K[0]-11,K[1]-6],[K[0]-2,K[1]-12],[K[0]+11,K[1]-5],[K[0]+1,K[1]-3]],pal[2]);
  if(!far)FIN.line([[K[0]-2,K[1]-12],[K[0]+11,K[1]-5],[K[0]+9,K[1]+9]],FIN.RIMc(.4),1.2);
  /* boulet et sabot fendu */
  FIN.poly([[f[0]-8,f[1]-4],[f[0]+8,f[1]-4],[f[0]+10,f[1]+3],[f[0]-10,f[1]+3]],pal[1]);
  FIN.poly([[f[0]-9,f[1]+2],[f[0]-1,f[1]+2],[f[0]-1,f[1]+14],[f[0]-14,f[1]+14]],far?'#0d140f':'#07080a');FIN.poly([[f[0]+1,f[1]+2],[f[0]+9,f[1]+2],[f[0]+12,f[1]+14],[f[0]+1,f[1]+14]],far?'#0b110d':'#050607');
  if(!far){FIN.line([[f[0]+9,f[1]+2],[f[0]+12,f[1]+14]],FIN.RIMc(.45),1.2);FIN.line([[f[0]-9,f[1]+2],[f[0]-14,f[1]+14]],FIN.WRM(.25),1.1)}
  if(F[1]>-20&&!S.lie){const r2=rnd(Math.round(A[0]*5+90));for(let i=0;i<4;i++){const sx=f[0]+(r2()-.5)*10,ex=f[0]+(r2()-.5)*60,ey=F[1]+2+r2()*6,P=[[sx,f[1]+12],[(sx+ex)/2,ey+3],[ex,ey]];
    FIN.line(P,far?'#0d140f':'#0b0d07',2.4);if(!far)FIN.line(P.slice(1),FIN.RIMc(.18),.9);if(S.vein>0)FIN.line(P,'rgba(156,194,58,'+(.7*S.vein)+')',1)}}
  if(!far&&S.vein>.05)FIN.vein([A,mid(A,K,-2*D.bend),K,f],S.vein*.6,1.3);
  return r}

/* pose par défaut du cerf ; tout est surchargé par les scènes */
function stagPose(o){return Object.assign({x:700,y:498,sc:SC,bx:0,drop:0,pitch:0,neck:0,head:0,feet:{},pal:2,bloom:0,open:0,grow:0,eyes:1,vein:0,rage:0,jaw:0,ear:0,antN:null,lie:0,t:0,ink:0,moss:1,trail:0},o||{})}
function drawStag(c,S){need();const t=S.t;
  c.save();c.translate(S.x,S.y);c.scale(S.sc,S.sc);
  /* ombre au sol */
  c.fillStyle='rgba(0,0,0,.34)';c.beginPath();c.ellipse(10+S.bx,4,190,16,0,0,TAU);c.fill();
  const cp=Math.cos(S.pitch),sp=Math.sin(S.pitch),tb=p=>{const x=p[0]-HIP[0],y=p[1]-HIP[1];return[HIP[0]+x*cp-y*sp+S.bx,HIP[1]+x*sp+y*cp+S.drop]};
  const breathe=Math.sin(t*1.5)*1.6,foot=k=>{const f=S.feet[k]||LEGS[k].foot;return[f[0]+(S.feet[k]?0:S.bx),f[1]]};
  /* jambes du côté lointain, dans la brume */
  for(const k of['hf','ff'])leg(c,tb(LEGS[k].a),foot(k),LEGS[k],1,S,t);
  /* torse */
  c.save();c.translate(HIP[0]+S.bx,HIP[1]+S.drop);c.rotate(S.pitch);c.translate(-HIP[0],-HIP[1]);c.translate(0,-150);c.scale(1,1+breathe*.004);c.translate(0,150);
  put(c,SP.torso);if(S.open>0){c.globalAlpha=S.open;put(c,SP.torsoOpen);c.globalAlpha=1}
  bodyLive(c,S,t);
  c.restore();
  /* jambes du côté proche */
  for(const k of['hn','fn'])leg(c,tb(LEGS[k].a),foot(k),LEGS[k],0,S,t);
  /* encolure, tête, ramure */
  c.save();const n0=tb(N0);c.translate(n0[0],n0[1]+breathe*.6);c.rotate(S.pitch+S.neck);put(c,SP.neck);
  c.translate(J[0],J[1]);c.rotate(S.head+Math.sin(t*.9)*.015);c.scale(HSC,HSC);
  const G=S.grow>.5,aF=G?SP.antF2:SP.antF,aN=G?SP.antN2:SP.antN,gF=G?SP.gF2:SP.gF,gN=G?SP.gN2:SP.gN;
  put(c,aF);mossOn(c,gF,t,1,S);blooms(c,gF,t,S,1);
  put(c,SP.head);
  if(S.jaw>0){c.fillStyle='#030402';c.beginPath();c.moveTo(-86,60);c.quadraticCurveTo(-70,62+S.jaw*14,-50,56);c.quadraticCurveTo(-66,60,-86,60);c.fill()}
  const ea=S.eyes*blink(t+.7);eye(c,-36,15,1.1,ea,false,S.trail);eye(c,-49,-1,.68,ea*.85,false,S.trail*.7);
  if(!S.antN){put(c,aN);mossOn(c,gN,t,0,S);blooms(c,gN,t,S,0)}
  else{fillP(c,[[-24,-14],[-20,-30],[-14,-24],[-10,-36],[-4,-22],[0,-12]],BONE.base);c.strokeStyle=RIM(.5);c.lineWidth=1.2;c.beginPath();c.moveTo(-20,-30);c.lineTo(-14,-24);c.lineTo(-10,-36);c.stroke();c.fillStyle=BARK.base;c.beginPath();c.ellipse(-12,-12,13,8,0,0,TAU);c.fill()}
  c.restore();
  c.restore();
  /* la ramure tombée (bois brisé à la chute) : elle reste au sol */
  if(S.antN){const a=S.antN;c.save();c.translate(a.x,a.y);c.rotate(a.rot);c.scale(S.sc*HSC,S.sc*HSC);c.translate(12,12);put(c,aN);blooms(c,gN,t,S,0);c.restore()}}
/* veines de sève sur le corps : elles battent au pas de la berceuse, s'allument avec la rage ; cœur de sève au palier 4 */
const VEINS=(()=>{const r=rnd(303),V=[];for(let i=0;i<7;i++){let x=-120+r()*270,y=-290+r()*30;const P=[[x,y]];for(let k=0;k<6;k++){x+=(r()-.5)*28;y+=16+r()*12;P.push([x,y])}V.push(P)}return V})();
function bodyLive(c,S,t){const b=beat(t),vv=Math.max(S.vein,(S.pal>=3?.35:.12)+(S.pal>=4?.25:0));
  c.lineCap='round';VEINS.forEach((P,i)=>{const a=vv*(.35+.65*Math.pow(.5+.5*Math.sin(t*TAU/.45-i*.8),3));if(a<.03)return;c.strokeStyle='rgba(156,194,58,'+a+')';c.lineWidth=1.6+S.vein*1.4;c.beginPath();P.forEach((q,j)=>j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();
    if(S.vein>.3){c.strokeStyle='rgba(230,248,160,'+(a*.8)+')';c.lineWidth=.8;c.stroke()}});
  if(S.open>0&&!S.lanternGone){c.save();c.globalAlpha=S.open;lantern(c,-72,-214,1.7,.04,{roots:1});c.restore()}
  /* mousse qui pend du ventre */
  {const r=rnd(57);c.strokeStyle='#0c0e07';c.lineWidth=2.6;c.lineCap='round';for(let i=0;i<9;i++){const x=-130+i*28+r()*8,y=-172-(x>40?10:0),L=10+r()*18,sw=Math.sin(t*1.1+i)*2;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+sw,y+L*.6,x+sw*1.5+(r()-.5)*6,y+L);c.stroke()}}
  if(S.moss){const r=rnd(55);for(let i=0;i<7;i++){const x=-100+i*30+r()*10,y=-176-(x>40?8:0),L=14+r()*22,sw=Math.sin(t*1.3+i*1.7)*3;c.strokeStyle=S.pal>=4?WILT[i%3]:MOSS[i%2+1];c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+sw*.5,y+L*.5,x+sw,y+L);c.stroke()}}}
/* mousse qui pend de la ramure (comme le cerf du carton « à suivre ») */
function mossOn(c,G,t,far,S){if(!S.moss)return;const r=rnd(far?71:73);c.lineCap='round';G.tips.forEach((q,i)=>{if(i%2)return;const sg=G.segs[i]||G.segs[0],a=sg.P[Math.floor(sg.P.length*.55)],L=18+r()*26,sw=Math.sin(t*1.2+i*1.3)*4;
  c.strokeStyle=far?'rgba(62,86,52,.8)':(S.pal>=4?WILT[i%3]:MOSS[2]);c.lineWidth=1.8;c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(a[0]+sw*.4,a[1]+L*.6,a[0]+sw,a[1]+L);c.stroke()})}
/* floraison de la ramure (palier 3) ; au palier 4 les fleurs fanent */
function blooms(c,G,t,S,far){const k=S.bloom;if(k<=0)return;const r=rnd(far?11:13);
  G.tips.forEach((q,i)=>{const n=far?2:3;for(let j=0;j<n;j++){const sg=G.segs[i]||G.segs[0],idx=Math.max(1,sg.P.length-1-j*2-((r()*2)|0)),p=sg.P[Math.min(idx,sg.P.length-1)],s=(2.8+r()*2)*Math.min(1,k*1.4-r()*.3),wil=S.pal>=4?1:0;if(s<=.3)continue;
    c.save();c.translate(p[0]+(r()-.5)*6,p[1]+(r()-.5)*6);c.rotate(r()*6+Math.sin(t*1.4+i)*.1);if(far)c.globalAlpha=.7;
    for(let m=0;m<5;m++){c.fillStyle=wil?WILT[m%3]:PET[m%2];c.beginPath();c.ellipse(Math.cos(m*1.257)*s*.8,Math.sin(m*1.257)*s*.8*(wil?1.4:1),s*.75,s*.45,m*1.257,0,TAU);c.fill()}
    c.fillStyle=wil?'#2a2216':'#f2ecd2';c.beginPath();c.arc(0,0,s*.32,0,TAU);c.fill();c.restore()}})}

/* ---------- FORME I : la souche ---------- */
/* bras de racine : épaule → coude → poing (doigts de racines en éventail) */
/* deux os de longueur fixe (IK) : le coude est calculé, du côté du coude indicatif « el » ; plus d'étirement */
const ARM_L1=108,ARM_L2=132;
function armIK(sh,fi,hint){let dx=fi[0]-sh[0],dy=fi[1]-sh[1],d=Math.hypot(dx,dy)||1;const mx=ARM_L1+ARM_L2-2;if(d>mx){fi=[sh[0]+dx/d*mx,sh[1]+dy/d*mx];dx=fi[0]-sh[0];dy=fi[1]-sh[1];d=mx}
  const a=(ARM_L1*ARM_L1-ARM_L2*ARM_L2+d*d)/(2*d),h=Math.sqrt(Math.max(0,ARM_L1*ARM_L1-a*a)),ux=dx/d,uy=dy/d,P=[sh[0]+ux*a,sh[1]+uy*a];
  const e1=[P[0]-uy*h,P[1]+ux*h],e2=[P[0]+uy*h,P[1]-ux*h],d1=Math.hypot(e1[0]-hint[0],e1[1]-hint[1]),d2=Math.hypot(e2[0]-hint[0],e2[1]-hint[1]);return{el:d1<d2?e1:e2,fi}}
/* le bras d'un seul tenant : os du bras, coude, avant-bras et poing fondus en UNE masse (un seul aplat, un seul liseré, pas de jointure raccrochée) */
function limb(c,sh,el,fi,sd,P,vein,dir){const bz=(a,b,bow)=>{const m=L2(a,b,.5),dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return bzp(a,[m[0]-dy/l*bow,m[1]+dx/l*bow],b,10)},
  Q1=bz(sh,el,sd*6),Q2=bz(el,fi,-sd*5),a0=Math.atan2(dir[1],dir[0]),kn=[];
  for(let i=0;i<9;i++){const a=i/9*TAU+(sd>0?1.3:.4),q=30*(.9+.16*Math.sin(i*2.3+a));kn.push([el[0]+Math.cos(a)*q,el[1]+Math.sin(a)*q*.92])}
  const path=new Path2D();path.addPath(polyP(LIS3.cw(strip(Q1,58,40,1))));path.addPath(polyP(LIS3.cw(strip(Q2,40,24,1))));path.addPath(smooth(kn));path.ellipse(fi[0],fi[1],21,17,a0,0,TAU);
  const xs=[sh[0],el[0],fi[0]],ys=[sh[1],el[1],fi[1]],x0=Math.min(...xs)-62,y0=Math.min(...ys)-62,x1=Math.max(...xs)+62,y1=Math.max(...ys)+62;
  mass(c,path,[x0,y0,x1-x0,y1-y0],[.1,-1],P,{d1:3,d2:12,brush:false,rw:1.8,ra:.5,paint:c=>{c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=2.2;c.lineCap='round';
    for(const [Q,w0,o2] of [[Q1,58,1],[Q2,40,2]])for(let k=-1;k<=1;k+=2){c.beginPath();Q.forEach((q,j)=>{const n=Q[Math.min(Q.length-1,j+1)],m=Q[Math.max(0,j-1)],dx=n[0]-m[0],dy=n[1]-m[1],l=Math.hypot(dx,dy)||1,o=k*w0*.18*(1-j/12)+Math.sin(j*1.1+o2)*2;j?c.lineTo(q[0]-dy/l*o,q[1]+dx/l*o):c.moveTo(q[0]-dy/l*o,q[1]+dx/l*o)});c.stroke()}
    if(vein>0){c.strokeStyle='rgba(156,194,58,'+vein+')';c.lineWidth=1.6;for(const Q of [Q1,Q2]){c.beginPath();Q.forEach((q,j)=>{const o=Math.sin(j*1.3)*3;j?c.lineTo(q[0],q[1]+o):c.moveTo(q[0],q[1]+o)});c.stroke()}}}})}
function arm(c,sh,el,fi,dir,open,P,t,vein,dig){const sd=fi[0]<sh[0]?-1:1,K=armIK(sh,fi,el);el=K.el;fi=K.fi;
  /* bras : épaule (nœud, dessiné ensuite), os du bras, coude noué, avant-bras, poing */
  limb(c,sh,el,fi,sd,P,vein,dir);
  /* radicelles qui pendent du coude */
  c.strokeStyle=P.base;c.lineWidth=2.4;c.lineCap='round';for(let j=0;j<3;j++){const s0=Math.sin(t*1.3+j)*3;c.beginPath();c.moveTo(el[0]+(j-1)*8,el[1]+16);c.quadraticCurveTo(el[0]+(j-1)*9+s0,el[1]+30,el[0]+(j-1)*7+s0*1.6,el[1]+42+j*6);c.stroke()}
  /* poing : nœud et cinq doigts de racine */
  const a0=Math.atan2(dir[1],dir[0]);c.save();if(dig>0){c.beginPath();c.rect(fi[0]-120,fi[1]-200,240,200+12-dig*0);c.clip()}
  for(let j=0;j<5;j++){const a=a0+(j-2)*(.26+.16*open),L=(j===0||j===4?40:54)*(.7+.3*open),e=[fi[0]+Math.cos(a)*L,fi[1]+Math.sin(a)*L],m=[fi[0]+Math.cos(a-.25*(j-2)*.3)*L*.55,fi[1]+Math.sin(a)*L*.5-6];
    const fp=polyP(strip(bzp(fi,m,e,8),13,1.4,.9));c.fillStyle=P.base;c.fill(fp);c.strokeStyle=RIM(.35);c.lineWidth=1.1;c.stroke(fp)}
  c.restore()}
function stumpPose(o){return Object.assign({x:700,y:474,t:0,lift:0,shake:0,lean:0,rise:0,antRise:0,eyes:1,vein:0,crack:0,split:0,armL:null,armR:null,trail:0,tear:0,alpha:1},o||{})}
const CRACKS=(()=>{const r=rnd(909),C=[];for(let i=0;i<6;i++){let x=-90+i*36+r()*10,y=-200+r()*20;const P=[[x,y]];for(let k=0;k<8;k++){x+=(r()-.5)*26;y+=18+r()*10;P.push([x,y])}C.push(P)}return C})();
function drawStump(c,S){need();const t=S.t,sx=Math.sin(t*61)*S.shake,sy=Math.cos(t*47)*S.shake*.6;
  if(LIS3.on&&SP.pied&&S.split<=0&&S.rise>0){const hw=LIS3.hw(S.rise);c.save();c.translate(S.x,S.y);c.fillStyle='#050704';c.beginPath();c.ellipse(8,6,hw+8,9,0,0,TAU);c.fill();c.fillStyle='#10150d';c.beginPath();c.ellipse(8,3,hw+2,4,0,Math.PI,TAU);c.fill();c.restore()}
  c.save();c.translate(S.x+sx,S.y+sy-S.lift+S.rise);
  /* sort de terre : coupé au niveau du sol */
  if(S.rise>0){c.beginPath();c.rect(-400,-900,800,900-S.rise+8);c.clip()}
  c.rotate(S.lean);if(S.bs)c.scale(S.bs[0],S.bs[1]);   /* respiration (48-p3-fx.js stumpLife) : étirement depuis le pied */
  const sway=Math.sin(t*.7)*.012;
  /* la ramure, sur la lune (celle du menu) */
  if(!S.noAnt){c.save();c.translate(8,-212+S.antRise);c.rotate(sway);c.translate(-8,212);c.globalAlpha=S.antA==null?1:S.antA;put(c,SP.frontAntR);if(!(S.crown>0))put(c,SP.frontAntL);c.restore()}
  /* racines arrachées qui pendent quand il se soulève */
  if(S.lift>0||S.tear>0){const r=rnd(19);for(let i=0;i<10;i++){const x=-180+i*40+r()*10,L=(S.lift+8)*(1-S.tear*r()*.8)+r()*10;c.strokeStyle='#0d0f08';c.lineWidth=3+r()*3;c.beginPath();c.moveTo(x,-2);c.quadraticCurveTo(x+Math.sin(t*3+i)*4,L*.5,x+(r()-.5)*14,L);c.stroke()}}
  if(S.split<=0){if(S.crown>0){c.save();const q=new Path2D();q.rect(-400,-600,800,700);q.addPath(WEDGE);c.clip(q,'evenodd');put(c,SP.stump);c.restore();breakEdge(c)}else put(c,SP.stump);stumpLive(c,S,t);
    if(S.crown>0&&S.crownFall<1){const k=S.crownFall||0,q=ei(k);c.save();c.translate(lerp(WP[0],-250,ez(k)),lerp(WP[1],-14,q));c.rotate(lerp(0,PROT,ez(k)));c.translate(-WP[0],-WP[1]);piece(c);c.restore()}}
  else{/* la souche se fend : deux moitiés qui s'ouvrent et restent au sol */
    const k=S.split;for(const sd of[-1,1]){c.save();c.translate(sd*190,0);c.rotate(sd*k*.5);c.translate(-sd*190,0);
      c.beginPath();if(sd<0){c.moveTo(-400,60);c.lineTo(-400,-500);c.lineTo(-6,-500);c.lineTo(10,-210);c.lineTo(-8,-150);c.lineTo(12,-80);c.lineTo(-4,60)}else{c.moveTo(400,60);c.lineTo(400,-500);c.lineTo(-6,-500);c.lineTo(10,-210);c.lineTo(-8,-150);c.lineTo(12,-80);c.lineTo(-4,60)}c.closePath();c.clip();
      put(c,S.fog?SP.stumpFog:SP.stump);c.fillStyle='rgba(4,6,3,'+(.6*k)+')';c.fillRect(-14,-240,30,250);c.restore()}}
  c.restore();if(LIS3.on&&SP.pied&&S.split<=0){c.save();c.translate(S.x,S.y);if(S.rise>0){const hw=LIS3.hw(S.rise);LIS3.pied(c,Math.max(0,Math.min(1,(hw-30)/170)),hw)}else put(c,SP.pied);c.restore()}}
/* dégâts de la souche : le coin de la couronne arraché (avec le bois gauche), bois mis à nu, écorce brûlée ; épaules nouées ; épaule arrachée */
const WEDGE=polyP([[-260,-320],[2,-320],[-2,-232],[-30,-196],[-58,-166],[-100,-138],[-140,-122],[-260,-110]]),WP=[-124,-128];
const EDGE=[[-2,-232],[-30,-196],[-58,-166],[-100,-138],[-126,-126]];
function breakEdge(c){const r=rnd(515);
  /* cassure déchiquetée : dents irrégulières le long de la coupe */
  const zig=[];for(let i=0;i<EDGE.length-1;i++){const a=EDGE[i],b=EDGE[i+1];for(let k=0;k<3;k++){const u=k/3,q=L2(a,b,u),j=(r()-.3)*12;zig.push([q[0]-j*.5,q[1]-j])}}zig.push(EDGE[EDGE.length-1]);
  const lo=zig.map((q,i)=>[q[0]+10+r()*5,q[1]+16+r()*8]);
  /* écorce noircie autour de la cassure (la foudre) */
  c.fillStyle='rgba(8,7,4,.8)';EDGE.forEach((p,i)=>{c.beginPath();c.ellipse(p[0]+16,p[1]+26,24-i*2,14,-.6,0,TAU);c.fill()});
  /* bois mis à nu : masse sombre, plan clair étroit sous la coupe, fibres */
  fillP(c,zig.concat(lo.slice().reverse()),'#4a3f2a');
  fillP(c,zig.concat(zig.map(q=>[q[0]+4,q[1]+6]).reverse()),'#857350');
  c.strokeStyle='rgba(20,16,10,.8)';c.lineWidth=1.2;for(let i=1;i<zig.length-1;i+=2){const q=zig[i];c.beginPath();c.moveTo(q[0]+3,q[1]+6);c.lineTo(q[0]+9,q[1]+18);c.stroke()}
  /* quelques échardes dressées, tailles inégales */
  [[1,14],[4,22],[6,9],[9,17],[12,11]].forEach(([i,h])=>{const q=zig[i];if(!q)return;const lean=-.4-r()*.4;fillP(c,[[q[0]-4,q[1]+3],[q[0]+Math.sin(lean)*h,q[1]-Math.cos(lean)*h],[q[0]+3,q[1]+2]],'#6b5d3e');c.strokeStyle=RIM(.5);c.lineWidth=1;c.beginPath();c.moveTo(q[0]+Math.sin(lean)*h,q[1]-Math.cos(lean)*h);c.lineTo(q[0]+3,q[1]+2);c.stroke()});
  /* la sève suinte de la plaie */
  [[2,26],[5,40],[8,22],[11,34]].forEach(([i,l])=>{const q=lo[i];if(!q)return;c.strokeStyle='rgba(150,176,70,.75)';c.lineWidth=2.2;c.lineCap='round';c.beginPath();c.moveTo(q[0],q[1]);c.quadraticCurveTo(q[0]+3,q[1]+l*.5,q[0]+1,q[1]+l);c.stroke();c.fillStyle='rgba(185,207,90,.85)';c.beginPath();c.arc(q[0]+1,q[1]+l+1,2.2,0,TAU);c.fill()});
  c.strokeStyle=RIM(.55);c.lineWidth=1.4;c.beginPath();zig.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()}
function piece(c){need();/* le morceau arraché : coin de couronne et bois gauche */c.save();c.clip(WEDGE);put(c,SP.stump);c.restore();c.save();c.beginPath();c.moveTo(-8,-150);c.lineTo(-30,-262);c.lineTo(-52,-246);c.lineTo(-64,-276);c.lineTo(-96,-250);c.lineTo(-90,-150);c.closePath();c.clip();put(c,SP.frontAntL);c.restore();/* le bois s'est brisé au ras : il ne reste qu'un chicot */
  c.save();c.beginPath();EDGE.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.strokeStyle='#5a4c33';c.lineWidth=4;c.stroke();c.strokeStyle=RIM(.4);c.lineWidth=1.2;c.stroke();c.restore()}
function stumpPiece(c,x,y){need();/* le morceau au sol (repère du monde) : il y reste */c.save();c.translate(x,y);c.rotate(PROT);c.translate(-WP[0],-WP[1]);piece(c);c.restore()}
const PROT=-1.5;const SHO={L:[-118,-150],R:[122,-140]};
function shoulders(c,S){for(const k of['L','R']){const p=SHO[k],sd=k==='L'?-1:1,st=(S.sh||{})[k];if(st===0)continue;
  if(st==='torn'){/* épaule arrachée : bois blanc à vif, échardes */fillP(c,[[p[0]-sd*6,p[1]-30],[p[0]+sd*18,p[1]-22],[p[0]+sd*26,p[1]],[p[0]+sd*16,p[1]+24],[p[0]-sd*8,p[1]+28]],'#0a0806');
    c.fillStyle='#a8966a';c.beginPath();c.ellipse(p[0]+sd*10,p[1],12,22,sd*.2,0,TAU);c.fill();c.fillStyle='#6e5e3c';c.beginPath();c.ellipse(p[0]+sd*10,p[1],6,12,sd*.2,0,TAU);c.fill();
    for(let i=0;i<5;i++)fillP(c,[[p[0]+sd*12,p[1]-16+i*8],[p[0]+sd*(28+(i%2)*10),p[1]-20+i*8],[p[0]+sd*12,p[1]-12+i*8]],'#c2b083');continue}
  /* l'épaule : un nœud de racines qui sort du tronc et noue le bras */
  const n=smooth([[p[0]-sd*22,p[1]-34],[p[0]+sd*14,p[1]-40],[p[0]+sd*34,p[1]-12],[p[0]+sd*30,p[1]+22],[p[0]+sd*4,p[1]+38],[p[0]-sd*24,p[1]+20]]);
  mass(c,n,[p[0]-40,p[1]-44,80,86],[.1,-1],{sh:'#101208',base:'#20231a',lit:'#3c3c28',tch:BARK.tch,dk:BARK.dk},{d1:3,d2:18,n:30,seed:k==='L'?3:4,ang:-1.2,len:12,rw:1.8,ra:.5});
  c.strokeStyle='#0a0c06';c.lineWidth=5;c.lineCap='round';for(let i=0;i<3;i++){c.beginPath();c.moveTo(p[0]-sd*(40+i*6),p[1]-40+i*24);c.quadraticCurveTo(p[0]-sd*10,p[1]-20+i*16,p[0]+sd*16,p[1]-18+i*18);c.stroke()}
  c.strokeStyle=RIM(.3);c.lineWidth=1.2;for(let i=0;i<3;i++){c.beginPath();c.moveTo(p[0]-sd*(40+i*6),p[1]-43+i*24);c.quadraticCurveTo(p[0]-sd*10,p[1]-23+i*16,p[0]+sd*16,p[1]-21+i*18);c.stroke()}}}
function stumpLive(c,S,t){const BX=8,BY=-212;
  /* fissures de sève : la rage, puis l'arrachement */
  if(S.crack>0){c.lineCap='round';CRACKS.forEach((P,i)=>{const n=Math.max(1,Math.round(P.length*Math.max(S.crack,S.vein*.6))),a=Math.max(S.crack,S.vein)*(.55+.45*beat(t+i*.1));c.strokeStyle='rgba(156,194,58,'+a+')';c.lineWidth=2.2;c.beginPath();for(let j=0;j<n;j++)j?c.lineTo(P[j][0],P[j][1]):c.moveTo(P[j][0],P[j][1]);c.stroke();c.strokeStyle='rgba(230,248,160,'+a*.7+')';c.lineWidth=.9;c.stroke()})}
  /* veines au pied qui battent au pas de la berceuse */
  const b=beat(t);c.strokeStyle='rgba(156,194,58,'+(.1+.2*b)+')';c.lineWidth=1.4;c.beginPath();c.moveTo(-150,-4);c.quadraticCurveTo(-80,-30,-40,-12);c.moveTo(150,-4);c.quadraticCurveTo(90,-34,50,-14);c.stroke();
  const ea=S.eyes*blink(t);eye(c,BX-14,BY+22,1,ea,false,S.trail);eye(c,BX+14,BY+22,1,ea,true,S.trail)}
/* éclats d'écorce : volent puis restent au sol (sol local y) */
function chunks(c,list,t){for(const k of list){const u=t-k.t0;if(u<0)continue;const T=Math.min(u,k.land),x=k.x+k.vx*T,y=Math.min(k.gy,k.y+k.vy*T+380*T*T),rot=k.r0+k.vr*T;
  c.save();c.translate(x,y);c.rotate(u>=k.land?k.rest:rot);fillP(c,k.pts,k.col);c.strokeStyle=RIM(.3);c.lineWidth=1;c.beginPath();c.moveTo(k.pts[0][0],k.pts[0][1]);c.lineTo(k.pts[1][0],k.pts[1][1]);c.stroke();c.restore()}}
function makeChunks(seed,n,x,y,spread,gy0,t0,col){const r=rnd(seed),L=[];for(let i=0;i<n;i++){const vx=(r()-.5)*spread,vy=-120-r()*220,gy=gy0+r()*30,s=5+r()*11;
  const pts=[[-s,-s*.4],[s*.8,-s*.6],[s,s*.3],[-s*.3,s*.5]];const disc=vy*vy+4*380*(gy-y),land=(-vy+Math.sqrt(Math.max(0,disc)))/(2*380);
  L.push({x:x+(r()-.5)*40,y,vx,vy,gy,land,r0:r()*6,vr:(r()-.5)*12,rest:(r()-.5)*.6,pts,col:col||(i%3?'#1e2116':'#2c2c1d'),t0:t0+r()*.15})}return L}

return{shoulders,stumpPiece,lantern,drawStag,stagPose,drawStump,stumpPose,arm,chunks,makeChunks,eye,blink,build,BARK,BONE,VE,AMB,PET,WILT,mass,polyP,smooth,strip,bzp,fillP,rnd,beat,pg,bump,sm,ez,ei,cl,L2,SP:()=>SP,LEGS,SC,N0,J,HIP}
})();
